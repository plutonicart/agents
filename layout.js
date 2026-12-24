(() => {
  'use strict';

  const defaults = () => ({leftSidebarWidth: null, rightSidebarWidth: null, workflowRatio: null, queryHeight: null, evidenceSidebarWidth: null});
  const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));
  // R079: one query-composer appearance and one shared, user-resizable
  // query-height preference. Keep all other layout settings mode-specific.
  const QUERY_HEIGHT_DEFAULT = 190;
  const QUERY_HEIGHT_KEY = 'cstar-shared-query-height-v1';
  const queryComposer = Object.freeze({
    emptyHint: '<span class="tags-empty">Use <span class="icon-button hint-plus" aria-hidden="true"><svg class="selection-plus" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-linecap="butt"><path d="M0 5H10M5 0V10" vector-effect="non-scaling-stroke"/></svg></span> on a card, or write your own prompt.</span>',
    placeholder: 'Select research steps and objects, or choose Edit prompt to ask your own question.',
  });
  let sharedQueryHeight;
  const validQueryHeight = value => typeof value === 'number' && Number.isFinite(value);
  function saveQueryHeight() {
    try { localStorage.setItem(QUERY_HEIGHT_KEY, JSON.stringify(sharedQueryHeight ?? null)); } catch {}
  }
  function setSharedQueryHeight(value, save = true) {
    sharedQueryHeight = validQueryHeight(value) ? clamp(value, 132, 1200) : null;
    if (save) saveQueryHeight();
  }
  function initializeQueryHeight(legacy) {
    if (sharedQueryHeight !== undefined) return;
    try {
      const raw = localStorage.getItem(QUERY_HEIGHT_KEY);
      if (raw !== null) {
        const value = JSON.parse(raw);
        if (value === null || validQueryHeight(value)) {
          setSharedQueryHeight(value, false);
          return;
        }
      }
    } catch {}
    // Research initializes first. Its larger existing size is preserved;
    // old smaller independently stored sizes are replaced by the reference.
    setSharedQueryHeight(validQueryHeight(legacy) && legacy >= QUERY_HEIGHT_DEFAULT ? legacy : null);
  }

  function normalize(value) {
    const result = defaults();
    if (!value || typeof value !== 'object') return result;
    for (const [key, min, max] of [
      ['leftSidebarWidth', 120, 400], ['rightSidebarWidth', 120, 400],
      ['workflowRatio', .1, .9], ['queryHeight', 132, 1200], ['evidenceSidebarWidth', 220, 600],
    ]) {
      if (typeof value[key] === 'number' && Number.isFinite(value[key])) result[key] = clamp(value[key], min, max);
    }
    return result;
  }

  function create({getLayout, setLayout, isCollapsed, onCommit, onResize, scope}) {
    initializeQueryHeight(getLayout().queryHeight);
    const ids = scope || {shell:'app-workspace',outer:'workspace-layout',workspace:'workspace',middle:'middle',query:'query-panel',workflow:'workflow-panel',filter:'kind-filter',actions:'edit-actions'};
    const shell = document.getElementById(ids.shell);
    const outer = document.getElementById(ids.outer);
    const workspace = document.getElementById(ids.workspace);
    const middle = document.getElementById(ids.middle);
    const query = document.getElementById(ids.query);
    const workflow = document.getElementById(ids.workflow);
    const handles = new Map([...shell.querySelectorAll('[data-resize]')].map(el => [el.dataset.resize, el]));
    const keys = {left: 'leftSidebarWidth', right: 'rightSidebarWidth', workflow: 'workflowRatio', query: 'queryHeight'};
    let metrics = null;
    let frame = 0;
    let drag = null;
    const textContext = document.createElement('canvas').getContext('2d');
    const textOffsets = new Map();

    function setHandle(name, now, min, max, disabled = false) {
      const handle = handles.get(name);
      handle.classList.toggle('is-disabled', disabled);
      handle.tabIndex = disabled ? -1 : 0;
      handle.setAttribute('aria-disabled', String(disabled));
      handle.setAttribute('aria-valuenow', String(Math.round(now)));
      handle.setAttribute('aria-valuemin', String(Math.round(min)));
      handle.setAttribute('aria-valuemax', String(Math.round(max)));
      handle.setAttribute('aria-valuetext', `${Math.round(now)} pixels`);
    }

    function alignHeaderControls() {
      if (!scope) {
        const back = document.getElementById('back-workspace');
        const brand = (back.hidden ? document.getElementById('home') : back).getBoundingClientRect();
        const results = document.getElementById('results-view');
        if (brand.width) {
          results.style.setProperty('--brand-width', `${brand.width}px`);
          results.style.setProperty('--results-inset', `${brand.left}px`);
        }
      }
      const filter = document.getElementById(ids.filter).getBoundingClientRect();
      const queryHeading = query.querySelector('.panel-heading');
      if (filter.width) queryHeading.style.setProperty('--edit-prompt-width', `${filter.width}px`);
    }

    function alignHeadingText() {
      if (!textContext) return;
      for (const element of (scope ? shell : document).querySelectorAll('.panel-heading h1, .panel-heading h2, .object-section-heading h3, .selection-sidebar-heading h2')) {
        if (!scope && element.closest('#omics-workspace,#omics-results-view')) continue;
        if (!element.getClientRects().length) continue;
        const style = getComputedStyle(element);
        const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        let text = element.textContent.trim();
        if (style.textTransform === 'uppercase') text = text.toUpperCase();
        if (style.textTransform === 'lowercase') text = text.toLowerCase();
        const key = `${font}:${text}`;
        let offset = textOffsets.get(key);
        if (offset === undefined) {
          textContext.font = font;
          const metrics = textContext.measureText(text);
          const values = [metrics.actualBoundingBoxAscent, metrics.actualBoundingBoxDescent, metrics.fontBoundingBoxAscent, metrics.fontBoundingBoxDescent];
          offset = values.every(Number.isFinite) ? (values[0] - values[1] - values[2] + values[3]) / 2 : 0;
          textOffsets.set(key, offset);
        }
        element.style.setProperty('--heading-optical-offset', `${offset}px`);
      }
    }

    function alignPlusMarks() {
      const density = window.devicePixelRatio || 1;
      const strokePixels = Math.max(1, Math.round(1.5 * density));
      const parity = strokePixels % 2;
      const sizePixels = Math.max(strokePixels + 2, 2 * Math.round((10 * density - parity) / 2) + parity);
      const phase = parity / 2;
      const marks = [...(scope ? shell : document).querySelectorAll('.selection-plus')].filter(el=>scope||!el.closest('#omics-workspace,#omics-results-view'));
      for (const element of marks) {
        element.style.setProperty('--plus-stroke', `${strokePixels / density}px`);
        element.style.setProperty('--plus-size', `${sizePixels / density}px`);
      }
      // Batch reads before writes. Both edges of each stroke share the physical pixel grid.
      const positions = marks.flatMap(element => {
        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return [];
        const scale = rect.width / parseFloat(getComputedStyle(element).width);
        const oldX = parseFloat(element.style.getPropertyValue('--plus-offset-x')) || 0;
        const oldY = parseFloat(element.style.getPropertyValue('--plus-offset-y')) || 0;
        const x = rect.x + rect.width / 2 - oldX * scale;
        const y = rect.y + rect.height / 2 - oldY * scale;
        return [{element, x: ((Math.round(x * density - phase) + phase) / density - x) / scale, y: ((Math.round(y * density - phase) + phase) / density - y) / scale}];
      });
      for (const {element, x, y} of positions) {
        element.style.setProperty('--plus-offset-x', `${Math.round(x * 64) / 64}px`);
        element.style.setProperty('--plus-offset-y', `${Math.round(y * 64) / 64}px`);
      }
    }

    function refresh() {
      frame = 0;
      alignHeaderControls();
      alignHeadingText();
      if (!window.matchMedia('(min-width: 741px)').matches) {
        metrics = null;
        shell.style.removeProperty('--query-height');
        alignHeaderControls();
        alignPlusMarks();
        return;
      }
      const width = outer.getBoundingClientRect().width;
      if (!width || outer.hidden || shell.hidden) { metrics = null; return; }
      const layout = getLayout();
      if (layout.queryHeight !== sharedQueryHeight) setLayout({...layout, queryHeight: sharedQueryHeight});
      const leftCollapsed = isCollapsed('steps');
      const rightCollapsed = isCollapsed('objects');
      const leftMin = leftCollapsed ? 35 : 120;
      const rightMin = rightCollapsed ? 35 : 120;
      const sideGaps = handles.get('left').getBoundingClientRect().width + handles.get('right').getBoundingClientRect().width;
      const centerMin = Math.min(560, width - sideGaps - leftMin - rightMin);
      const sideBudget = width - sideGaps - centerMin;
      const defaultSide = width <= 1100 ? 135 : width <= 1450 ? 160 : clamp(width * .13, 150, 220);
      let left = leftCollapsed ? 35 : clamp(layout.leftSidebarWidth ?? defaultSide, 120, 400);
      let right = rightCollapsed ? 35 : clamp(layout.rightSidebarWidth ?? defaultSide, 120, 400);
      if (left + right > sideBudget) {
        const excess = left + right - leftMin - rightMin;
        const room = Math.max(0, sideBudget - leftMin - rightMin);
        const factor = excess > 0 ? Math.min(1, room / excess) : 0;
        left = leftMin + (left - leftMin) * factor;
        right = rightMin + (right - rightMin) * factor;
      }
      outer.style.setProperty('--left-column', `${left}px`);
      outer.style.setProperty('--right-column', `${right}px`);

      const middleAvailable = Math.max(0, middle.getBoundingClientRect().width - 8);
      const workflowMin = Math.min(220, middleAvailable * .4);
      const objectsMin = Math.min(340, middleAvailable * .6);
      const workflowWidth = clamp((layout.workflowRatio ?? (width <= 1100 ? .275 : .325)) * middleAvailable, workflowMin, middleAvailable - objectsMin);
      middle.style.setProperty('--workflow-width', `${workflowWidth}px`);

      const shellStyle = getComputedStyle(shell);
      const rowAvailable = shell.clientHeight - parseFloat(shellStyle.paddingTop) - parseFloat(shellStyle.paddingBottom) - handles.get('query').getBoundingClientRect().height;
      const actions = document.getElementById(ids.actions);
      const extraActions = actions.hidden ? 0 : actions.getBoundingClientRect().height + 9;
      const queryMin = 132 + extraActions;
      const middleMin = 160;
      const queryHeight = clamp(sharedQueryHeight ?? QUERY_HEIGHT_DEFAULT, queryMin, rowAvailable - middleMin);
      shell.style.setProperty('--query-height', `${queryHeight}px`);
      metrics = {
        left: {value: left, min: leftMin, max: leftCollapsed ? 35 : Math.min(400, width - sideGaps - centerMin - right)},
        right: {value: right, min: rightMin, max: rightCollapsed ? 35 : Math.min(400, width - sideGaps - centerMin - left)},
        workflow: {value: workflowWidth, min: workflowMin, max: middleAvailable - objectsMin},
        query: {value: queryHeight, min: queryMin, max: rowAvailable - middleMin},
        middleAvailable,
      };
      for (const name of handles.keys()) {
        const {value, min, max} = metrics[name];
        setHandle(name, value, min, max, name === 'left' ? leftCollapsed : name === 'right' ? rightCollapsed : false);
      }
      alignHeaderControls();
      onResize();
      alignPlusMarks();
    }

    function scheduleRefresh() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }

    function update(name, value, limits = metrics?.[name]) {
      if (!metrics || !limits) return;
      const size = clamp(value, limits.min, limits.max);
      const stored = name === 'workflow' ? size / metrics.middleAvailable : size;
      if (name === 'query') setSharedQueryHeight(stored, false);
      setLayout({...getLayout(), [keys[name]]: stored});
    }

    function reset(name) {
      if (name === 'query') setSharedQueryHeight(null);
      setLayout({...getLayout(), [keys[name]]: null});
      refresh();
      onCommit();
    }

    function finish(cancel = false) {
      if (!drag) return;
      const previous = drag;
      drag = null;
      if (cancel) {
        setLayout(previous.previousLayout);
        if (previous.name === 'query') setSharedQueryHeight(previous.previousLayout.queryHeight, false);
      }
      if (previous.name === 'query') saveQueryHeight();
      previous.handle.classList.remove('is-dragging');
      document.body.classList.remove('resizing-columns', 'resizing-rows');
      if (previous.handle.hasPointerCapture(previous.pointerId)) previous.handle.releasePointerCapture(previous.pointerId);
      if (frame) { cancelAnimationFrame(frame); frame = 0; }
      refresh();
      onCommit();
    }

    for (const [name, handle] of handles) {
      const horizontal = handle.getAttribute('aria-orientation') === 'horizontal';
      const trailing = name === 'right' || name === 'query';
      const direction = trailing ? -1 : 1;
      handle.addEventListener('pointerdown', event => {
        if (event.button !== 0 || drag || !metrics || handle.classList.contains('is-disabled')) return;
        event.preventDefault();
        handle.focus({preventScroll: true});
        drag = {
          name, handle, pointerId: event.pointerId,
          start: horizontal ? event.clientY : event.clientX,
          size: metrics[name].value,
          limits: {...metrics[name]},
          previousLayout: {...getLayout()},
        };
        handle.setPointerCapture(event.pointerId);
        handle.classList.add('is-dragging');
        document.body.classList.add(horizontal ? 'resizing-rows' : 'resizing-columns');
      });
      handle.addEventListener('pointermove', event => {
        if (!drag || drag.handle !== handle || drag.pointerId !== event.pointerId) return;
        const position = horizontal ? event.clientY : event.clientX;
        update(name, drag.size + (position - drag.start) * direction, drag.limits);
        scheduleRefresh();
      });
      handle.addEventListener('pointerup', event => { if (drag?.pointerId === event.pointerId) finish(); });
      handle.addEventListener('pointercancel', event => { if (drag?.pointerId === event.pointerId) finish(true); });
      handle.addEventListener('lostpointercapture', () => finish());
      handle.addEventListener('dblclick', event => {
        if (!metrics || handle.classList.contains('is-disabled')) return;
        event.preventDefault();
        reset(name);
      });
      handle.addEventListener('keydown', event => {
        if (!metrics || handle.classList.contains('is-disabled')) return;
        const negative = horizontal ? 'ArrowUp' : 'ArrowLeft';
        const positive = horizontal ? 'ArrowDown' : 'ArrowRight';
        if (![negative, positive, 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();
        const limits = metrics[name];
        const value = event.key === 'Home' ? limits.min : event.key === 'End' ? limits.max : limits.value + (event.key === positive ? 1 : -1) * direction * (event.shiftKey ? 50 : 10);
        update(name, value);
        if (name === 'query') saveQueryHeight();
        refresh();
        onCommit();
      });
    }
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && drag) {
        event.preventDefault();
        finish(true);
      }
    });
    window.addEventListener('blur', () => finish(true));
    window.addEventListener('resize', scheduleRefresh);
    const observer = new ResizeObserver(scheduleRefresh);
    observer.observe(shell);
    observer.observe(outer);
    observer.observe(workspace);
    return {refresh, scheduleRefresh};
  }

  window.ResearchWorkspaceLayout = Object.freeze({defaults, normalize, create, queryComposer, setSharedQueryHeight});
})();
