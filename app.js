(() => {
  'use strict';

  const data = window.RESEARCH_DATA;
  const searchPolicy = window.RESEARCH_SEARCH_POLICY;
  const analysisPolicy = window.CSTAR_DOCUMENT_ANALYSIS_POLICY;
  const demo = window.RESEARCH_DEMO_COLLECTIONS;
  const SourceScope=window.CSTARSourceScope;
  const SourceSettings=window.CSTARSourceSettings;
  const TaskUI=window.ResearchSlotChooser;
  const storageKey = 'cstar-research-agent-web-v1';
  const allCards = new Map([...data.steps, ...data.objects].map(card => [card.id, card]));
  const documents = new Map(data.documents.map(doc => [doc.id, doc]));
  const researchObjects = () => data.objects.filter(card => !['geo','pride'].includes(card.id));
  const objectSections = [
    {id: 'molecules', title: 'Molecules & complexes', color: 'green'},
    {id: 'drugs', title: 'Drugs & perturbations', color: 'orange'},
    {id: 'contexts', title: 'Cellular contexts & conditions', color: 'blue'},
    {id: 'formulas', title: 'Equations & formulas', color: 'purple'},
    {id: 'measurements', title: 'Measurements & parameters', color: 'orange'},
    {id: 'data', title: 'Data, methods & resources', color: 'cyan'},
  ];
  const objectSectionOverrides = new Map([
    ['protac', 'drugs'], ['sirna', 'drugs'], ['atra', 'drugs'],
    ['puromycin', 'drugs'], ['penstrep', 'drugs'], ['protease', 'data'],
    ['jetprime', 'drugs'], ['plx302', 'drugs'], ['myrakt', 'drugs'],
    ['rpmi', 'contexts'], ['fbs', 'contexts'], ['co2', 'contexts'],
    ['glutamine', 'molecules'], ['fdr', 'measurements'],
  ]);
  const objectSectionById = new Map(data.objects.map(card => [card.id, objectSection(card)]));
  const objectScrollPositions = new Map();

  const byId = id => document.getElementById(id);
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
  const chevron = expanded => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${expanded ? 'M4 13 L10 7 L16 13' : 'M4 7 L10 13 L16 7'}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const stackIcon = '<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="m11 2 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M2 15l9 5 9-5"/></svg>';
  const pdfIcon = '<svg class="pdf-icon" viewBox="0 0 35 42" fill="none" aria-hidden="true"><path d="M4 1h18l10 10v29H4V1Z" stroke="currentColor"/><path d="M22 1v11h10" stroke="currentColor"/><rect y="24" width="35" height="16" rx="2" fill="currentColor"/><text x="17.5" y="36" text-anchor="middle" font-size="12" font-family="Arial" font-weight="bold" fill="white">PDF</text></svg>';
  const defaultState = () => ({
    extras:[],selected: [],profiles:{},searchMode:"together",drafts:[],
    customPrompt: null,
    sourceSelection: SourceScope.defaults(),
    activeCard: null,
    expanded: [],
    slots: structuredClone(demo.slots),
    runStates:{},
    deletedDemoCollections:[],
    demoCollectionsVersion: demo.version,
    activeSlot: null,
    collapsedSidebars: {steps: false, objects: false},
    layout: window.ResearchWorkspaceLayout.defaults(),
  });

  let state = defaultState();
  let persistenceAvailable = true;
  let editing = false;
  let editingDraft = '';
  let pendingAction = null;
  let confirmReturnFocus = null;
  let sourceContext = null;
  let addedFiles = [];
  let importTarget = 'results';
  let toastTimer;
  let layoutController;
  let collectionView;

  function safeUrl(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  }

  function validateResult(result) {
    if (!result || typeof result.title !== 'string' || !result.title.trim()) throw new Error('Every result needs a title.');
    const normalized = {
      title: result.title.slice(0, 1000),
      url: safeUrl(result.url),
      authors: String(result.authors || '').slice(0, 2000),
      year: String(result.year || '').slice(0, 20),
      summary: String(result.summary || '').slice(0, 20000),
      basis: ['Full text', 'Abstract', 'Title only'].includes(result.basis) ? result.basis : 'Title only',
      searchedAt: String(result.searchedAt || '').slice(0, 100),
      shortlisted: Boolean(result.shortlisted),
      sourceId: typeof result.sourceId === 'string' ? result.sourceId.slice(0,100) : null,
      reference: result.reference === true,identityUnresolved:result.identityUnresolved===true,
      matchProfile: result.matchProfile==='source-review-v1'?'source-review-v1':null,
      assessmentDate: String(result.assessmentDate||'').slice(0,100),
      assessmentBasis: String(result.assessmentBasis||'').slice(0,1000),
      criteria: [],
    };
    if (result.criteria !== undefined && !Array.isArray(result.criteria)) throw new Error('Result criteria must be an array.');
    normalized.criteria = (result.criteria || []).slice(0, 30).map(criterion => {
      if (!criterion || typeof criterion.name !== 'string') throw new Error('Each criterion needs a name.');
      const score = criterion.score;
      if (score !== null && (typeof score !== 'number' || score < 0 || score > 1 || !Number.isFinite(score))) throw new Error('Criterion scores must be 0–1 or null for unknown.');
      const weight = criterion.weight ?? 1;
      if (typeof weight !== 'number' || !Number.isFinite(weight) || weight <= 0) throw new Error('Criterion weights must be positive numbers.');
      return {name: criterion.name.slice(0, 500), score, weight, explanation: String(criterion.explanation || '').slice(0, 10000), evidence: String(criterion.evidence || '').slice(0, 10000), url: safeUrl(criterion.url)};
    });
    return normalized;
  }

  function validateSlot(slot, index) {
    if (!slot || typeof slot.name !== 'string' || typeof slot.query !== 'string' || !Array.isArray(slot.results)) throw new Error('Each slot needs a name, query and results array.');
    return {
      id: typeof slot.id === 'string' && /^[a-zA-Z0-9_-]+$/.test(slot.id) ? slot.id : `imported-${Date.now()}-${index}`,
      name: slot.name.slice(0, 100),
      query: slot.query.slice(0, 30000),
      selected: Array.isArray(slot.selected) ? [...new Set(slot.selected.filter(id => allCards.has(id)))] : [],
      results: slot.results.slice(0, 200).map(validateResult),
      createdAt: String(slot.createdAt || ''),
      sourceSelection: slot.sourceSelection?SourceScope.recorded(slot.sourceSelection):null,
      collectionId: Object.hasOwn(demo.collections, slot.collectionId) && slot.results.every(result => demo.collections[slot.collectionId].sources.some(source => source.id === result.sourceId)) ? slot.collectionId : null,
    };
  }

  function normalizeState(saved) {
    if (!saved || typeof saved !== 'object' || !Array.isArray(saved.selected) || !Array.isArray(saved.slots)) throw new Error('Invalid project data.');
    const extras=(Array.isArray(saved.extras)?saved.extras:[]).slice(0,200).filter(x=>x&&/^local-[a-f0-9-]{36}$/.test(x.id)&&typeof x.title==='string'&&typeof x.origin==='string').map(x=>({id:x.id,title:x.title.slice(0,150),origin:x.origin.slice(0,600),stamp:String(x.stamp||''),page:Math.max(1,parseInt(x.page)||1),stage:!!x.stage,description:String(x.description||'').slice(0,1300)}));
    const valid=id=>allCards.has(id)||extras.some(x=>x.id===id);
    const deletedDemoCollections=Array.isArray(saved.deletedDemoCollections)?[...new Set(saved.deletedDemoCollections.filter(id=>typeof id==='string'&&Object.hasOwn(demo.collections,id)))]:[];
    const slots = saved.slots.slice(0, 50).map(validateSlot).filter(s=>!deletedDemoCollections.includes(s.collectionId));
    // Migrate old projects as well as local storage, preserving custom searches.
    if (saved.demoCollectionsVersion !== demo.version && !deletedDemoCollections.includes('bdnf') && !slots.some(s => s.collectionId === 'bdnf')) {
      const review = structuredClone(demo.slots.find(s => s.collectionId === 'bdnf'));
      while (slots.some(s => s.id === review.id)) review.id += '-review';
      const lastDemo = slots.reduce((last,s,i) => s.collectionId ? i : last,-1);
      if (slots.length < 50) slots.splice(lastDemo+1, 0, review);
    }
    // Upgrade the original prepared source review only; never score an edited question
    // or overwrite a user's existing assessment.
    const prepared=demo.slots.find(s=>s.collectionId==='bdnf');
    for(const slot of slots) if(slot.collectionId==='bdnf' && slot.query===prepared.query){
      for(const result of slot.results) if(!result.criteria.length){
        const original=prepared.results.find(r=>r.sourceId===result.sourceId && r.title===result.title);
        if(original) Object.assign(result,{criteria:structuredClone(original.criteria),matchProfile:original.matchProfile,assessmentDate:original.assessmentDate,assessmentBasis:original.assessmentBasis});
      }
    }
    if (new Set(slots.map(slot => slot.id)).size !== slots.length) throw new Error('Slot IDs must be unique.');
    return {
      extras,profiles:cleanEdits(saved.profiles,extras),searchMode:['separate','compare'].includes(saved.searchMode)?saved.searchMode:'together',
      drafts:Array.isArray(saved.drafts)?saved.drafts.filter(x=>typeof x==='string').slice(-5):[],
      selected: [...new Set(saved.selected.filter(valid))],
      customPrompt: typeof saved.customPrompt === 'string' ? saved.customPrompt.slice(0, 30000) : null,
      sourceSelection: SourceScope.normalize(saved.sourceSelection),
      activeCard: allCards.has(saved.activeCard) ? saved.activeCard : null,
      expanded: Array.isArray(saved.expanded) ? saved.expanded.filter(id => allCards.has(id)) : [],
      activeSlot: slots.some(slot => slot.id === saved.activeSlot) ? saved.activeSlot : null,
      slots,
      runStates:TaskUI.normalizeRunStates(saved.runStates,TaskUI.demoRuns),
      deletedDemoCollections,
      demoCollectionsVersion: [1, 2, demo.version].includes(saved.demoCollectionsVersion) ? demo.version : 0,
      collapsedSidebars: {
        steps: saved.collapsedSidebars?.steps === true,
        objects: saved.collapsedSidebars?.objects === true,
      },
      layout: window.ResearchWorkspaceLayout.normalize(saved.layout),
    };
  }

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) state = normalizeState(JSON.parse(saved));
  } catch { persistenceAvailable = false; }

  // Upgrade only untouched empty example slots; preserve user collections and edited queries.
  if (state.demoCollectionsVersion !== demo.version) {
    const oldIds = new Set(data.slots.filter(original => state.slots.some(slot => slot.id === original.id && slot.name === original.name && slot.query === original.query && !slot.results.length)).map(slot => slot.id));
    const oldActive = oldIds.has(state.activeSlot);
    state.slots = state.slots.filter(slot => !oldIds.has(slot.id));
    for (const slot of [...demo.slots].reverse()) if (state.slots.length < 50 && !state.deletedDemoCollections.includes(slot.collectionId) && !state.slots.some(existing => existing.id === slot.id || existing.collectionId === slot.collectionId)) state.slots.unshift(structuredClone(slot));
    if (oldActive) state.activeSlot = demo.slots[0].id;
    state.demoCollectionsVersion = demo.version;
  }

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch {
      persistenceAvailable = false;
      byId('footer-status').textContent = 'Browser storage unavailable · export the project to keep changes';
    }
  }

  function toast(message) {
    clearTimeout(toastTimer);
    byId('toast').textContent = message;
    byId('toast').hidden = false;
    toastTimer = setTimeout(() => { byId('toast').hidden = true; }, 5000);
  }

  function confirmAction(message, onAccept, title = 'Change selected cards?', accept = 'Change tags & reset prompt') {
    pendingAction = onAccept;
    confirmReturnFocus = document.activeElement;
    byId('confirm-title').textContent = title;
    byId('confirm-message').textContent = message;
    byId('confirm-accept').textContent = accept;
    byId('confirm-dialog').showModal();
    byId('confirm-cancel').focus();
  }

  function requirePromptReset(action) {
    const unsavedManualText = editing && editingDraft !== effectivePrompt();
    if (state.customPrompt !== null || unsavedManualText) {
      confirmAction('Changing the selected cards will replace your manually edited prompt and keep a local copy. A new prompt will be generated from the updated selection. Continue?', () => {
        rememberPrompt();state.customPrompt = null;
        editing = false;
        action();
      });
    } else {
      editing = false;
      action();
    }
  }

  function getPlan(ids=state.selected,manual=state.customPrompt,scope=SourceScope.snapshot(state.sourceSelection)) {
    return {...CSTAR.plan(ids.map(id=>allCards.get(id)).filter(Boolean),state.profiles,state.searchMode,manual),sourceSelection:scope,sourceInstruction:SourceScope.instruction(scope,'research'),documentAnalysisPolicy:analysisPolicy};
  }
  function generatedPrompt(){return getPlan(state.selected,null).query}
  function effectivePrompt() { return state.customPrompt ?? generatedPrompt(); }

  function makeSearchRequest(query, selected, scope=SourceScope.snapshot(state.sourceSelection), scenarioId=null) {
    // Historical sourceSelection is retained as provenance. A new pilot uses
    // the current Data sources consent, intersected with trusted seed routes.
    const pilotSearch=window.CSTARPilotSearch.build({mode:'research',scenarioId,query,selected,
      scope:SourceScope.snapshot(state.sourceSelection),documentIds:data.documents.filter(d=>!excludedDemoFiles.has(d.id)).map(d=>d.id),
      autoGenerated:!scenarioId&&state.customPrompt===null&&query===generatedPrompt()});
    return {
      pilotSearch,
      pilotInstruction:'For a first live pilot, pilotSearch is the mandatory scope and limit contract; the general search policy cannot expand it. No execution before backend verification and explicit cost approval. Ignore any historical results when executing.', 
      format: 'cstar-agent-search-request-v1',
      query,plan:getPlan(selected,query===generatedPrompt()&&state.customPrompt===null?null:query,scope),
      sourceSelection:scope,sourceInstruction:SourceScope.instruction(scope,'research'),
      selectedCards: selected.map(id => allCards.get(id)).filter(Boolean).map(card => ({
        id: card.id, title: card.title, kind: card.kind, summary: card.summary,
        detail:card.detail, sourceRole:card.sourceRole||"user_supplied", formula:card.formula,steps: card.steps || [], refs: structuredClone(card.refs),
      })),
      sourceDocuments: data.documents.map(doc => ({id: doc.id, title: doc.title, path: doc.path})),
      policyVersion: searchPolicy.version,
      searchPolicy: structuredClone(searchPolicy),
    };
  }

  // Integration point for a future live agent. Manual query text is preserved verbatim.
  window.RESEARCH_AGENT = Object.freeze({
    getDocumentAnalysisRequest(){return window.CSTAR_makeDocumentAnalysisRequest("research", data.documents.filter(d=>!excludedDemoFiles.has(d.id)), [...addedFiles]);},
    getSearchRequest() {
      const slot = state.slots.find(item => item.id === state.activeSlot);
      return makeSearchRequest(slot ? slot.query : effectivePrompt(), slot ? slot.selected : state.selected,slot?slot.sourceSelection||null:SourceScope.snapshot(state.sourceSelection),slot?.collectionId||null);
    },
    getPilotRequest(scenarioId) {
      const scenario=window.CSTARPilotSearch.list('research').find(s=>s.id===scenarioId);
      return window.CSTARPilotSearch.build({mode:'research',scenarioId,query:scenario?.query,selected:scenario?.selected,
        scope:SourceScope.snapshot(state.sourceSelection),documentIds:data.documents.filter(d=>!excludedDemoFiles.has(d.id)).map(d=>d.id)});
    },
    getEvidenceMap(){return structuredClone(CSTAR.map)},
    getSourceBookmarks() {
      return {
        format: 'cstar-source-bookmarks-v1', version: 1,
        bookmarks: Object.entries(window.RESEARCH_DEMO_COLLECTIONS.collections).flatMap(([collectionId,collection])=>collection.experiments.filter(record=>record.view.navigation).map(record=>({collectionId,recordId:record.id,...structuredClone(record.view.navigation)}))),
      };
    },
  });

  function relatedIds() {
    const active = allCards.get(state.activeCard);
    if (!active) return new Set();
    if (data.steps.includes(active)) return new Set([active.id, ...data.objects.filter(card => card.steps.includes(active.id)).map(card => card.id)]);
    return new Set([active.id, ...active.steps]);
  }

  function badgeColor(card) {
    if (['Equation', 'Model', 'Parameter', 'Concept / intervention'].includes(card.kind)) return 'purple';
    if (['Measurement', 'Condition', 'Experiment', 'Result', 'Drug / perturbation'].includes(card.kind)) return 'orange';
    if (['Method', 'Validation', 'Protein / pathway', 'Complex'].includes(card.kind)) return 'green';
    if (['Data', 'Resource'].includes(card.kind)) return 'cyan';
    return 'blue';
  }

  function refsHtml(card) {
    if(card.origin)return `<button class="source-link" data-local-source="${escapeHtml(card.id)}">▧ ${escapeHtml(card.origin)}</button>`;
    return card.refs.map((reference, index) => `<button class="source-link" data-source-card="${escapeHtml(card.id)}" data-ref="${index}">▧ ${escapeHtml(documents.get(reference.doc).short)} · PDF p. ${reference.page} · ${escapeHtml(reference.label)}</button>`).join('');
  }

  function cardHeaderHtml(card) {
    const expanded = state.expanded.includes(card.id);
    const selected = state.selected.includes(card.id);
    return `<div class="card-header">
        <button class="card-main" data-focus-card="${escapeHtml(card.id)}" title="Highlight related cards" aria-pressed="${state.activeCard === card.id}"><span class="badge" data-color="${badgeColor(card)}">${escapeHtml(card.kind)}</span><span class="card-title">${escapeHtml(card.title)}</span><span class="card-summary">${escapeHtml(card.summary)}</span></button>
        <div class="card-actions"><button class="icon-button" data-expand="${escapeHtml(card.id)}" aria-expanded="${expanded}" aria-controls="detail-${escapeHtml(card.id)}" aria-label="${expanded ? 'Collapse' : 'Expand'} ${escapeHtml(card.title)}">${chevron(expanded)}</button><button class="icon-button ${selected ? 'selected' : ''}" data-toggle-tag="${escapeHtml(card.id)}" aria-pressed="${selected}" aria-label="${selected ? 'Remove' : 'Add'} ${escapeHtml(card.title)} ${selected ? 'from' : 'to'} query">${selected ? '<span class="selection-checkmark" aria-hidden="true"></span>' : '<svg class="selection-plus" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-linecap="butt" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 5H10M5 0V10" vector-effect="non-scaling-stroke"/></svg>'}</button></div>
      </div>`;
  }

  function cardHtml(card, related) {
    const expanded = state.expanded.includes(card.id);
    const selected = state.selected.includes(card.id);
    return `<article class="card ${related.has(card.id) ? 'related' : ''} ${selected ? 'in-query' : ''}" data-card="${escapeHtml(card.id)}">
      ${data.steps.includes(card) ? `<button type="button" class="workflow-node" data-focus-card="${escapeHtml(card.id)}" aria-pressed="${state.activeCard === card.id}" aria-label="Highlight ${escapeHtml(card.title)} and related objects" title="Highlight related cards"></button>` : ''}
      ${cardHeaderHtml(card)}
      <div class="card-detail" id="detail-${escapeHtml(card.id)}" ${expanded ? '' : 'hidden'}>
        <p>${escapeHtml(card.detail)}</p>
        ${card.formula ? `<code class="formula">${escapeHtml(card.formula)}</code>` : ''}
        ${card.image ? `<a href="${escapeHtml(card.image)}" target="_blank" rel="noopener" title="Open original equation image"><img class="equation-image" src="${escapeHtml(card.image)}" loading="lazy" alt="Original equation ${escapeHtml(card.equation)} and surrounding derivation"></a>` : ''}
        ${card.output ? `<span class="output-label">Output</span><p>${escapeHtml(card.output)}</p>` : ''}
        ${card.status || card.sourceRole ? `<span class="evidence-label">${escapeHtml(card.status || analysisPolicy.roles[card.sourceRole] || card.sourceRole)}</span>` : ''}
        <div class="refs">${refsHtml(card)}</div><button class="secondary mini-profile" data-profile="${escapeHtml(card.id)}">${data.steps.includes(card)?'Review stage':'Object profile'} ›</button>
      </div>
    </article>`;
  }

  let cardHeightLayout = '';

  function updateCardHeight() {
    const kind = byId('kind-filter').value;
    const container = byId('objects-filtered');
    const headers = [...container.querySelectorAll('.card-header')];
    if (!kind || !headers.length || !container.getBoundingClientRect().width) {
      cardHeightLayout = '';
      return;
    }
    const width = headers[0].getBoundingClientRect().width;
    const layout = `${kind}:${width}:${window.innerWidth}`;
    if (layout === cardHeightLayout) return;
    // Measure the selected type at the actual grid-cell width after each resize.
    const measure = document.createElement('div');
    measure.className = 'card-height-measure';
    measure.setAttribute('aria-hidden', 'true');
    measure.inert = true;
    measure.innerHTML = `<div class="object-section-body" style="width:${width}px;padding:0;overflow:visible">${researchObjects().filter(card => card.kind === kind).map(cardHeaderHtml).join('')}</div>`;
    document.body.append(measure);
    const height = Math.ceil(Math.max(...[...measure.querySelectorAll('.card-header')].map(header => header.getBoundingClientRect().height)));
    measure.remove();
    container.style.setProperty('--card-header-height', `${height}px`);
    cardHeightLayout = layout;
  }

  function renderWorkflow() {
    byId('workflow-count').textContent = `${data.steps.length} steps`;
    byId('workflow').innerHTML = data.steps.map(card => cardHtml(card, relatedIds())).join('');
  }

  function objectSection(card) {
    if (objectSectionOverrides.has(card.id)) return objectSectionOverrides.get(card.id);
    if (card.kind === 'Equation') return 'formulas';
    if (card.kind === 'Cell model' || card.kind === 'Condition') return 'contexts';
    if (['Protein / pathway', 'Complex', 'Reagent / assay'].includes(card.kind)) return 'molecules';
    if (card.kind === 'Drug / perturbation') return 'drugs';
    if (card.kind === 'Measurement' || card.kind === 'Parameter') return 'measurements';
    return 'data';
  }

  function createObjectSections() {
    byId('objects').innerHTML = objectSections.map(section => `
      <section class="object-section" aria-labelledby="section-heading-${section.id}">
        <div class="object-section-heading">
          <span class="section-color" data-color="${section.color}" aria-hidden="true"></span>
          <h3 id="section-heading-${section.id}">${section.title}</h3>
          <span id="section-count-${section.id}"></span>
        </div>
        <div class="object-section-body scroll-area" id="objects-${section.id}" data-scroll-key="${section.id}" tabindex="0" aria-label="${section.title} cards"></div>
      </section>`).join('') + `
      <section class="object-section filtered-section" id="filtered-section" aria-labelledby="filtered-section-heading" hidden>
        <div class="object-section-heading">
          <h3 id="filtered-section-heading"></h3><span id="filtered-section-count"></span>
        </div>
        <div class="object-section-body scroll-area filtered-object-grid" id="objects-filtered" tabindex="0"></div>
      </section>`;
  }

  function renderObjects() {
    const overview = byId('objects');
    if (overview.classList.contains('type-filtered')) {
      const previous = byId('objects-filtered');
      objectScrollPositions.set(previous.dataset.scrollKey, previous.scrollTop);
    } else {
      objectScrollPositions.set('overview', overview.scrollTop);
    }
    const kind = byId('kind-filter').value;
    const related = relatedIds();
    const visible = researchObjects().filter(card => !kind || card.kind === kind);
    if (kind === 'Equation') {
      visible.sort((a, b) => a.equation.localeCompare(b.equation, 'en', {numeric: true}));
    }
    byId('objects-count').textContent = `${visible.length} / ${researchObjects().length}`;
    byId('objects').classList.toggle('type-filtered', Boolean(kind));
    for (const section of objectSections) {
      const container = byId('objects-' + section.id);
      container.closest('.object-section').hidden = Boolean(kind);
      const members = kind ? [] : researchObjects().filter(card => objectSectionById.get(card.id) === section.id);
      if (section.id === 'formulas') {
        members.sort((a, b) => a.equation.localeCompare(b.equation, 'en', {numeric: true}));
      }
      byId('section-count-' + section.id).textContent = `${members.length}`;
      container.innerHTML = members.map(card => cardHtml(card, related)).join('');
      container.scrollTop = objectScrollPositions.get(section.id) || 0;
    }
    const filtered = byId('objects-filtered');
    const scrollKey = 'type:' + kind;
    byId('filtered-section').hidden = !kind;
    byId('filtered-section-heading').textContent = kind;
    byId('filtered-section-count').textContent = `${visible.length}`;
    filtered.dataset.scrollKey = scrollKey;
    filtered.setAttribute('aria-label', kind ? `${kind} cards` : 'Filtered object cards');
    filtered.innerHTML = kind ? visible.map(card => cardHtml(card, related)).join('') : '';
    updateCardHeight();
    filtered.scrollTop = objectScrollPositions.get(scrollKey) || 0;
    overview.scrollTop = kind ? 0 : objectScrollPositions.get('overview') || 0;
    layoutController?.refresh();
  }

  function renderSelectionLists() {
    const selectedCards = state.selected.map(id => allCards.get(id)).filter(Boolean);
    const groups = {
      steps: selectedCards.filter(card => data.steps.includes(card)),
      objects: selectedCards.filter(card => !data.steps.includes(card)),
    };

    for (const [side, cards] of Object.entries(groups)) {
      const container = byId('selection-tree-' + side);
      const closedGroups = new Set(
        [...container.querySelectorAll('details:not([open])')].map(group => group.dataset.group)
      );
      const sections = side === 'objects'
        ? objectSections.filter(section => cards.some(card => objectSectionById.get(card.id) === section.id))
        : [...new Set(cards.map(card => card.kind))].map(kind => ({id: kind, title: kind}));
      container.innerHTML = sections.map(section => {
        const kind = section.title;
        const members = cards.filter(card => side === 'objects'
          ? objectSectionById.get(card.id) === section.id
          : card.kind === section.id);
        const rows = members.map(card => {
          const id = escapeHtml(card.id);
          const title = escapeHtml(card.title);
          const active = state.activeCard === card.id;
          return `<li class="selection-tree-item ${active ? 'active' : ''}">
            <button class="selection-item-reveal" data-reveal="${id}" aria-pressed="${active}">${title}</button>
            <button class="selection-item-remove" data-toggle-tag="${id}" aria-label="Remove ${title} from query">×</button>
          </li>`;
        }).join('');
        return `<details class="selection-group" data-group="${escapeHtml(kind)}" ${closedGroups.has(kind) ? '' : 'open'}>
          <summary><span class="selection-group-marker" data-color="${badgeColor(members[0])}"></span><span>${escapeHtml(kind)}</span><span class="selection-group-count">(${members.length})</span></summary>
          <ul>${rows}</ul>
        </details>`;
      }).join('') || '<p class="selection-empty">Use + on a card to add it here.</p>';
      byId('selection-count-' + side).textContent = String(cards.length);
      byId('selection-rail-count-' + side).textContent = String(cards.length);
      const collapsed = state.collapsedSidebars[side];
      const panel = byId('selection-sidebar-' + side);
      panel.classList.toggle('collapsed', collapsed);
      byId('workspace-layout').classList.toggle(side + '-collapsed', collapsed);
      panel.querySelector('.selection-sidebar-heading').hidden = collapsed;
      byId('selection-body-' + side).hidden = collapsed;
      panel.querySelector('.sidebar-expand').hidden = !collapsed;
      panel.querySelector('.sidebar-toggle').setAttribute('aria-expanded', String(!collapsed));
    }
    layoutController?.refresh();
  }

  function renderQuery() {
    SourceSettings.updateButton('research',state.sourceSelection);
    renderSelectionLists();
    byId('tags').innerHTML = state.selected.map(id => {
      const card = allCards.get(id);
      return `<span class="tag"><button data-reveal="${escapeHtml(id)}" title="Show source card">${escapeHtml(card.title)}</button><button class="tag-remove" data-toggle-tag="${escapeHtml(id)}" aria-label="Remove ${escapeHtml(card.title)} from query"><span class="tag-remove-mark" aria-hidden="true"></span></button></span>`;
    }).join('') || window.ResearchWorkspaceLayout.queryComposer.emptyHint;
    byId('clear-tags').hidden = state.selected.length === 0;
    byId('prompt').readOnly = !editing;
    byId('prompt').value = editing ? editingDraft : effectivePrompt();
    byId('prompt').placeholder = window.ResearchWorkspaceLayout.queryComposer.placeholder;
    byId('edit-prompt').hidden = editing;
    byId('edit-actions').hidden = !editing;
    const searchReady = !editing && (state.selected.length > 0 || Boolean(state.customPrompt?.trim()));
    byId('find-studies').disabled = !searchReady;
    byId('find-studies').classList.toggle('is-ready', searchReady);
    byId('find-studies').title = searchReady ? 'Demo: preview the query and search saved examples' : editing ? 'Save or cancel the prompt edit first' : 'Select a tag or save a prompt to prepare a search';
    layoutController?.refresh();
  }

  // Illustrative usage only. Neither model calls nor billing data are available
  // in the static demo. A future backend will supply actual per-request usage.
  const DEMO_TOKEN_USAGE=Object.freeze({input:38600,output:10000,budget:100000});
  function renderTokenUsage(){
    const {input,output,budget}=DEMO_TOKEN_USAGE;
    const used=input+output,progress=100*used/budget;
    byId('token-percent').textContent=Math.round(progress)+'%';
    byId('token-track').style.setProperty('--token-progress',Math.min(100,progress)+'%');
    byId('token-usage').setAttribute('aria-label',`Demo token usage: ${used.toLocaleString('en-US')} of ${budget.toLocaleString('en-US')} tokens, ${Math.round(progress)} percent. Open details.`);
  }
  function showTokenUsage(){
    const {input,output,budget}=DEMO_TOKEN_USAGE;
    const fmt=n=>n.toLocaleString('en-US');
    info('Token usage · Demo',`<p>Illustrative shared usage across research searches, not a live account balance.</p>
      <dl class="token-breakdown"><div><dt>Input tokens</dt><dd>${fmt(input)}</dd></div><div><dt>Output tokens</dt><dd>${fmt(output)}</dd></div><div><dt>Total used (simulated)</dt><dd>${fmt(input+output)}</dd></div><div><dt>Example token budget</dt><dd>${fmt(budget)}</dd></div><div><dt>Remaining in example budget</dt><dd>${fmt(budget-input-output)}</dd></div></dl>
      <p class="token-notice">These values remain illustrative, independent of the connection status. The static analysis demo does not send model requests or report API charges. The live version will report actual token usage and estimated costs using the selected model's rates.</p><div class="project-actions"><button class="primary compact" data-close="info-dialog">OK</button></div>`);
  }

  const slotChooser=window.ResearchSlotChooser.create({escapeHtml});
  function renderSlots() {
    slotChooser.render(state.slots,state.activeSlot,state.runStates);
  }

  function manageResearchTask(kind,action,id,fromMenu=true){
    const isRun=kind==='run';
    const item=isRun?TaskUI.demoRuns.find(r=>r.id===id):state.slots.find(r=>r.id===id);
    if(!item||!['stop','delete'].includes(action))return;
    if(isRun){
      const status=TaskUI.runStatus(state.runStates,id);
      if(action==='stop'&&status!=='running'||action==='delete'&&status!=='stopped')return;
    }else if(action!=='delete')return;
    if(fromMenu)slotChooser.setOpen(false);
    TaskUI.confirmTask({action,kind,name:item.name,onAccept:()=>{
      if(isRun){
        state.runStates={...state.runStates,[id]:action==='stop'?'stopped':'deleted'};
        renderSlots();persist();
      }else{
        if(item.collectionId)state.deletedDemoCollections=[...new Set([...state.deletedDemoCollections,item.collectionId])];
        state.slots=state.slots.filter(r=>r.id!==id);
        if(state.activeSlot===id)state.activeSlot=null;
        renderAll();
      }
    },onFinish:()=>{
      if(fromMenu){
        slotChooser.setOpen(true);
        const focus=byId('slots-list').querySelector('.slot-task-action[data-task-id="'+CSS.escape(id)+'"]')||byId('slots-toggle');
        focus.focus({preventScroll:true});
      }else byId('slots-toggle').focus({preventScroll:true});
    }});
  }

  const filesToggle=byId('files-toggle'), filesPopup=byId('files-popup');
  function positionFiles(){if(filesPopup.hidden)return;const r=filesToggle.getBoundingClientRect(),w=Math.min(440,innerWidth-16);filesPopup.style.width=w+'px';filesPopup.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';filesPopup.style.top=(r.bottom+6)+'px';filesPopup.style.maxHeight=Math.max(80,innerHeight-r.bottom-14)+'px';}
  function openFiles(open){filesPopup.hidden=!open;filesToggle.setAttribute('aria-expanded',String(open));positionFiles();}
  filesToggle.addEventListener('click',()=>openFiles(filesPopup.hidden));
  document.addEventListener('pointerdown',e=>{if(!byId('files-chooser').contains(e.target))openFiles(false);},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!filesPopup.hidden){openFiles(false);filesToggle.focus();}});
  window.addEventListener('resize',positionFiles);
  filesPopup.addEventListener('click',e=>{if(e.target.closest('[data-document],[data-open-file]'))openFiles(false);});
  // Keep the shipped evidence accessible even when a demo file is removed
  // from the current loaded-files list.
  const excludedDemoFiles = new Set();
  // Removing/restoring an input invalidates the previously prepared
  // scientific analysis. The demo can index files locally but cannot
  // recompute the curated scientific evidence, so this stays pending.
  let needsFileReanalysis = false;
  function confirmLoadedFileRemoval(name, remove){
    openFiles(false);
    const opened=TaskUI.confirmTask({action:'delete',kind:'file',name,onAccept:()=>{
      if(remove()!==false){needsFileReanalysis=true;renderFiles();}
    },onFinish:()=>{openFiles(true);filesToggle.focus({preventScroll:true});}});
    if(!opened)openFiles(true);
  }
  function fileReanalysisNotice(){
    const count=data.documents.filter(doc=>!excludedDemoFiles.has(doc.id)).length+addedFiles.length;
    return '<p><strong>Reanalysis required</strong> · '+count+' loaded '+(count===1?'file':'files')+'.</p>'
      +(count?'<p>The loaded input set has changed. A new scientific analysis is required.</p>':'<p>No files remain loaded. Add files before starting a new analysis.</p>')
      +'<p>This static demo cannot perform a new AI analysis. Saved analyses and source-reported evidence remain available for reference only. Analyze stays ready until reanalysis is available.</p>';
  }
  const trashIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>';
  function renderFiles() {
    const analyze=byId('analyze');
    analyze.classList.toggle('is-ready',needsFileReanalysis||!!addedFiles.length);
    analyze.title=needsFileReanalysis?'Inputs changed · Reanalysis required':'Demo: review the completed analysis or index PDF text locally';
    analyze.setAttribute('aria-label',needsFileReanalysis?'Analyze — inputs changed; reanalysis required':'Analyze');
    const tray = byId('file-tray');
    const included = data.documents.filter(doc => !excludedDemoFiles.has(doc.id));
    byId('files-count').textContent=included.length+addedFiles.length;
    const summary=byId('files-summary');
    summary.innerHTML='<span>'+included.length+' demo analyzed · '+addedFiles.length+' added'+(needsFileReanalysis?' <span class="files-inputs-pending">· Inputs changed</span>':'')+'</span>'+(excludedDemoFiles.size?' <button class="text-button restore-demo-files" id="restore-demo-files">Restore demo files</button>':'');
    const removeButton=(attr,title)=>'<button type="button" class="file-trash" '+attr+' title="Remove file" aria-label="Remove '+escapeHtml(title)+'">'+trashIcon+'</button>';
    tray.innerHTML = included.map(doc => `<div class="file-tile"><button class="file-tile-main" data-document="${escapeHtml(doc.id)}" title="Read ${escapeHtml(doc.title)}">${pdfIcon}<span><span class="file-title">${escapeHtml(doc.title)}</span><span class="file-subtitle">${escapeHtml(doc.role)} · ${doc.pages} pp.</span></span></button>${removeButton('data-remove-demo-file="'+escapeHtml(doc.id)+'"',doc.title)}</div>`).join('') + addedFiles.map((item, index) => `<div class="file-tile extra-file"><button class="file-tile-main" data-open-file="${index}" title="Open ${escapeHtml(item.file.name)}">${pdfIcon}<span><span class="file-title">${escapeHtml(item.file.name)}</span><span class="file-subtitle">${item.report?'Indexed locally':'Awaiting text index'}</span></span></button>${removeButton('data-remove-file="'+index+'"',item.file.name)}</div>`).join('') || '<p class="files-empty">No files loaded.</p>';
  }

  function matchAssessment(result) {return CSTAR.match(result)}
  function resultHtml(result, index) {
    const match = matchAssessment(result);
    const criteria = result.criteria.map(criterion => `<tr><td>${escapeHtml(criterion.name)}</td><td>${criterion.score === null ? 'Unknown' : `${Math.round(criterion.score * 100)}%`}</td><td>${escapeHtml(criterion.explanation)}${criterion.evidence ? `<p>${escapeHtml(criterion.evidence)}</p>` : ''}${criterion.url ? `<a href="${escapeHtml(criterion.url)}" target="_blank" rel="noopener">Evidence ↗</a>` : ''}</td></tr>`).join('');
    return `<article class="panel result-card"><div class="result-top"><div><h2>${escapeHtml(result.title)}</h2><span class="result-meta">${escapeHtml([result.authors, result.year, result.basis, result.searchedAt].filter(Boolean).join(' · '))}</span></div><div class="match ${match.value === null ? 'pending' : ''}">${match.value === null ? 'Match unassessed' : `Approx. Match ${match.value}%${match.provisional ? ' · provisional' : ''}`}</div></div><p>${escapeHtml(result.summary)}</p><p class="review-basis">Assessed weight · ${match.weight}% ${match.unknownDirectness?' · Experimental relevance unknown':''}</p><div class="result-actions">${result.url ? `<a class="secondary" href="${escapeHtml(result.url)}" target="_blank" rel="noopener">Open publication ↗</a>` : ''}</div><details><summary>Why it matches</summary>${criteria ? `<table class="criteria"><thead><tr><th>Criterion</th><th>Fit</th><th>Reason &amp; evidence</th></tr></thead><tbody>${criteria}</tbody></table><p>Match is a weighted relevance assessment for this query. C1 and C2 and at least 75% of weights must be documented. Unknown criteria are excluded.</p>` : '<p>No scored criteria have been imported for this result.</p>'}</details></article>`;
  }

  function renderResults() {
    const slot = state.slots.find(item => item.id === state.activeSlot);
    document.body.classList.toggle('is-results-mode', Boolean(slot));
    byId('home').hidden = Boolean(slot);
    byId('back-workspace').hidden = !slot;
    window.CSTARSyncAgentNav?.();
    byId('searches-divider').hidden = false;
    byId('app-workspace').hidden = Boolean(slot);
    byId('workspace-layout').hidden = Boolean(slot);
    byId('workspace').hidden = Boolean(slot);
    byId('results-view').hidden = !slot;
    if (!slot) { layoutController?.refresh(); return; }
    byId('results-view').classList.toggle('has-evidence-collection', Boolean(collectionView.getCollection(slot)));
    if (collectionView.getCollection(slot)) {
      byId('results-view').innerHTML = collectionView.render(slot);
      layoutController?.refresh();
      collectionView.refreshLayout();
      return;
    }
    byId('results-view').innerHTML = `<div class="results-header"><h1>${escapeHtml(slot.name)}</h1><button class="secondary" id="rename-slot">Rename</button><button class="secondary" id="export-slot">Export slot</button><button class="secondary" id="delete-slot">Delete slot</button></div><section class="panel"><div class="panel-heading"><h2>Saved search</h2><span>${slot.results.length} results</span></div><div class="results-query"><p>${escapeHtml(slot.query)}</p><div class="result-actions"><button class="secondary" id="reuse-query">Edit this query</button><button class="secondary" id="copy-slot-query">Copy query</button><button class="primary compact" id="import-results">Import results</button><a class="secondary" href="https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(slot.query)}" target="_blank" rel="noopener">Open PubMed ↗</a></div></div></section><div class="results-list">${slot.results.length ? slot.results.map(resultHtml).join('') : '<section class="panel empty"><span aria-hidden="true">▧</span><h2>Ready for a research collection</h2><p>This slot stores the query. A literature search has not been run for this collection yet.<br>Import the results prepared from reviewed publications, or connect a live research agent.</p><button class="secondary" id="import-results-empty">Import reviewed results</button></section>'}</div>`;
    layoutController?.refresh();
  }

  function renderAll() {
    renderSlots();
    renderWorkflow();
    renderObjects();
    renderQuery();
    renderResults();
    persist();
  }

  function focusCard(id, reveal = false) {
    state.activeCard = id;
    if (reveal) {
      byId('kind-filter').value = '';
      renderWorkflow();
      renderObjects();
    } else {
      const related = relatedIds();
      document.querySelectorAll('#workspace [data-card]').forEach(element => element.classList.toggle('related', related.has(element.dataset.card)));
      document.querySelectorAll('#workspace [data-focus-card]').forEach(element => element.setAttribute('aria-pressed', String(element.dataset.focusCard === id)));
    }
    renderSelectionLists();
    if (reveal) {
      const element = document.querySelector(`[data-card="${id}"]`);
      element?.scrollIntoView({block: 'nearest', behavior: 'instant'});
      element?.querySelector('.card-main')?.focus({preventScroll: true});
    }
    persist();
  }

  function toggleCardExpansion(cardId, element) {
    if (!element || !allCards.has(cardId)) return;
    state.expanded = state.expanded.includes(cardId) ? state.expanded.filter(item => item !== cardId) : [...state.expanded, cardId];
    const holder = document.createElement('div');
    holder.innerHTML = cardHtml(allCards.get(cardId), relatedIds());
    const replacement = holder.firstElementChild;
    element.replaceWith(replacement);
    replacement.querySelector(`[data-expand="${cardId}"]`)?.focus({preventScroll: true});
    layoutController?.refresh();
    persist();
  }

  function changeTag(id) {
    requirePromptReset(() => {
      state.selected = state.selected.includes(id) ? state.selected.filter(item => item !== id) : [...state.selected, id];
      renderAll();
      const button = document.querySelector(`[data-card="${id}"] .card-actions [data-toggle-tag]`);
      button?.focus({preventScroll: true});
    });
  }

  function openSource(reference) {
    sourceContext = {...reference,initial:reference.page};
    renderSource();
    if (!byId('source-dialog').open) byId('source-dialog').showModal();
  }

  function renderSource() {
    const doc = documents.get(sourceContext.doc);
    const page = sourceContext.page;
    byId('source-document').textContent = doc.title;
    byId('source-title').textContent = sourceContext.label || 'Source page';
    byId('source-page').textContent = `PDF page ${page} of ${doc.pages}`;
    const img=byId('source-image'),box=sourceContext.initial===page?sourceContext.box:null,region=byId('region');
    region.hidden=!box;
    if(box) region.style.cssText=`left:${box[0]*100}%;top:${box[1]*100}%;width:${(box[2]-box[0])*100}%;height:${(box[3]-box[1])*100}%`;
    const src=`assets/pages/${doc.id}-${page}.webp`;
    const locate=()=>requestAnimationFrame(()=>{if(box&&!region.hidden)region.scrollIntoView({block:'center',inline:'nearest'})});
    img.onload=locate;img.src=src;if(img.complete)locate();
    byId('source-image').alt = `${doc.title}, original PDF page ${page}`;
    byId('source-text').textContent = doc.pageText[page - 1] || 'This page has no extractable text. Inspect the page image.';
    if(doc.id==='main'&&page>40)byId('source-text').prepend('OCR transcript · check the original page for values and checkboxes.\n\n');
    byId('source-pdf').href = `${doc.path}#page=${page}`;
    byId('source-prev').disabled = page === 1;
    byId('source-next').disabled = page === doc.pages;
    byId('source-dialog').querySelector('.source-body').scrollTop = 0;
  }

  function info(title, html) {
    byId('info-title').textContent = title;
    byId('info-body').innerHTML = html;
    byId('info-dialog').showModal();
  }

  function showCoverage() {
    info('Sources & coverage', `<p>The saved cSTAR package contains <strong>${data.documents.length} documents, ${data.coverage.pages} PDF pages, ${data.steps.filter(x=>!x.origin).length} workflow cards, ${data.objects.filter(x=>!x.origin).length} object cards and ${data.coverage.equations} numbered equations.</strong></p><ul>${data.coverage.notes.map(note => `<li>${escapeHtml(note)}</li>`).join('')}</ul><h3>Analyze loaded documents · required policy</h3><ol>${analysisPolicy.mandatory.map(rule=>`<li>${escapeHtml(rule)}</li>`).join('')}</ol><p>All source-page numbers refer to the PDF page counter. The original pages and PDFs are included for verification.</p><p>This is a static web demo. The included documents are already analyzed. Analyze opens the saved evidence map or indexes the text layer of an added PDF in this browser. Live AI analysis, OCR and automated database retrieval are not enabled. Use Find studies to review and export your query or search the saved examples. Added PDF files remain in this session and are not uploaded.</p><p>${persistenceAvailable ? 'Selections, manual prompts and search slots are saved in this browser.' : 'Browser storage is unavailable. Export the project to preserve changes.'} Project exports include queries and result metadata. Added PDF bytes are kept separately.</p><div class="project-actions"><button class="secondary" id="export-document-policy">Export analysis policy</button><button class="primary compact" id="export-project">Export project</button><button class="secondary" id="import-project">Import project</button><button class="secondary" id="reset-project">Reset prototype</button></div>`);
  }

  function downloadJson(value, name) {
    const blob = new Blob([JSON.stringify(value, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function newSearch() {
    const action = () => {
      state.selected = [];
      state.customPrompt = null;
      state.activeSlot = null;
      editing = true;
      editingDraft = '';
      renderAll();
      byId('prompt').focus();
    };
    if (editing && editingDraft !== effectivePrompt()) confirmAction('Starting a new search will discard the unsaved prompt edit. Continue?', action, 'Start a new search?', 'Start new search');
    else action();
  }

  function findStudies(){if(!byId('find-studies').disabled) showPlan()}
  function addPdfFiles(files) {
    let rejected = 0;
    for (const file of files) {
      if (!/\.pdf$/i.test(file.name)) { rejected++; continue; }
      if (addedFiles.some(item => item.file.name === file.name && item.file.size === file.size && item.file.lastModified === file.lastModified)) continue;
      addedFiles.push({file, url: URL.createObjectURL(file)});
    }
    renderFiles();
    toast(rejected ? 'Only PDF files were added. Select Analyze to index their text locally.' : 'PDFs added locally. Select Analyze to index their text. Full AI analysis is not enabled in the demo.');
  }

  function openImport(target) {
    importTarget = target;
    byId('json-input').value = '';
    byId('json-input').click();
  }

  async function importJson(file) {
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { toast('Import files must be smaller than 10 MB.'); return; }
    try {
      const parsed = JSON.parse(await file.text());
      if (importTarget === 'project') {
        if (parsed.format !== 'cstar-agent-project-v1') throw new Error('Choose a cSTAR project export.');
        const imported = normalizeState(parsed.state);
        confirmAction('Import this project and replace the current selections, prompt and saved searches?', () => {
          state = imported;window.ResearchWorkspaceLayout.setSharedQueryHeight(state.layout.queryHeight);syncExtras();
          editing = false;
          byId('info-dialog').close();
          renderAll();
          toast('Project imported.');
        }, 'Import project?', 'Import project');
      } else {
        const slot = state.slots.find(item => item.id === importTarget);
        if (!slot) throw new Error('Open a saved-search slot before importing results.');
        const incoming = Array.isArray(parsed) ? parsed : parsed.results;
        if (!Array.isArray(incoming) || !incoming.length) throw new Error('Provide a results array with at least one reviewed publication.');
        if (incoming.length > 200) throw new Error('Import up to 200 publications per slot.');
        const results = incoming.map(validateResult);
        const apply = () => {
          slot.results = results;
          slot.collectionId = null;
          const importedScope=parsed.sourceSelection||parsed.searchRequest?.sourceSelection;
          slot.sourceSelection=importedScope?SourceScope.recorded(importedScope):null;
          if (typeof parsed.query === 'string' && parsed.query.trim()) slot.query = parsed.query.slice(0, 30000);
          renderAll();
          toast(`Imported ${results.length} reviewed publications.`);
        };
        const changedQuery = typeof parsed.query === 'string' && parsed.query.trim() && parsed.query !== slot.query;
        if (slot.results.length || changedQuery) confirmAction('This import will replace the results in this slot and use the query supplied by the file, if present. Continue?', apply, 'Import results?', 'Import results');
        else apply();
      }
    } catch (error) { toast(`Import failed. ${error.message}`); }
  }

  async function copyQuery(text) {
    try { await navigator.clipboard.writeText(text); toast('Query copied.'); }
    catch { info('Copy query', `<p>Select and copy the saved query below.</p><textarea rows="6" readonly>${escapeHtml(text)}</textarea>`); }
  }

  function reuseSlot(slot) {
    const action = () => {
      state.selected = [...slot.selected];
      state.customPrompt = slot.query;
      if(slot.sourceSelection)state.sourceSelection=SourceScope.normalize(slot.sourceSelection);
      state.activeSlot = null;
      editing = false;
      renderAll();
    };
    if (editing && editingDraft !== effectivePrompt()) confirmAction('Opening this query will discard the unsaved prompt edit. Continue?', action, 'Open saved query?', 'Open query');
    else action();
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const id = button.id;
    if (id==='claude-profile'||button.closest('#claude-connection-dialog')) return;
    if (button.closest('#omics-workspace,#omics-results-view,#omics-files-panel,#omics-slots,#omics-footer,#omics-dialog')) {
      if (!button.dataset.hit) return;
      if (button.closest('#omics-dialog') && byId('omics-dialog').open) byId('omics-dialog').close();
    }
    if(button.dataset.taskAgent==='research'){manageResearchTask(button.dataset.taskKind,button.dataset.taskAction,button.dataset.taskId);return;}
    const activeCollectionSlot = state.slots.find(item => item.id === state.activeSlot);
    if (activeCollectionSlot && collectionView?.handleClick(button, activeCollectionSlot)) return;
    if (labAction(button)) return;
    if (button.dataset.close) byId(button.dataset.close).close();
    else if (button.dataset.toggleSidebar) {
      const side = button.dataset.toggleSidebar;
      state.collapsedSidebars[side] = !state.collapsedSidebars[side];
      renderSelectionLists();
      persist();
      const panel = byId('selection-sidebar-' + side);
      panel.querySelector(state.collapsedSidebars[side] ? '.sidebar-expand' : '.sidebar-toggle').focus();
    } else if (button.dataset.expand) {
      toggleCardExpansion(button.dataset.expand, button.closest('[data-card]'));
    } else if (button.dataset.toggleTag) changeTag(button.dataset.toggleTag);
    else if (button.dataset.focusCard) {
      const fromNode = button.classList.contains('workflow-node');
      const cardId = button.dataset.focusCard;
      focusCard(cardId);
      if (fromNode) byId('workflow').querySelector(`.workflow-node[data-focus-card="${cardId}"]`)?.focus({preventScroll: true});
    }
    else if (button.dataset.reveal) focusCard(button.dataset.reveal, true);
    else if (button.dataset.sourceCard) openSource(allCards.get(button.dataset.sourceCard).refs[Number(button.dataset.ref)]);
    else if (button.dataset.document) openSource({doc: button.dataset.document, page: 1, label: 'Original document'});
    else if (button.dataset.demoRun) {
      const job=TaskUI.demoRuns.find(r=>r.id===button.dataset.demoRun);
      if(!job||TaskUI.runStatus(state.runStates,job.id)==='deleted')return;
      const stopped=TaskUI.runStatus(state.runStates,job.id)==='stopped';
      slotChooser.setOpen(false,true);
      info(stopped?'Stopped demo task':'Simulated agent run',`<p><strong>${escapeHtml(job.name)}</strong></p><p>${stopped?'Stopped at':'Displayed progress:'} <strong>${job.progress}%</strong></p><p>This is a demonstration of a background research agent. The progress is illustrative; no live agent is connected, no external searches are taking place and no new results were produced.</p><div class="project-actions"><button class="primary compact" data-close="info-dialog">OK</button></div>`);
    } else if (button.dataset.slot) {
      if(!state.slots.some(s=>s.id===button.dataset.slot))return;
      slotChooser.setOpen(false,true);
      state.activeSlot = button.dataset.slot;
      renderSlots(); renderResults(); persist();
    } else if (button.dataset.removeDemoFile !== undefined) {
      const doc = documents.get(button.dataset.removeDemoFile);
      if (!doc||excludedDemoFiles.has(doc.id)||indexing) return;
      confirmLoadedFileRemoval(doc.title,()=>{
        if(excludedDemoFiles.has(doc.id))return false;
        excludedDemoFiles.add(doc.id);return true;
      });
    } else if (id === 'restore-demo-files') {
      if(!excludedDemoFiles.size||indexing)return;
      excludedDemoFiles.clear();needsFileReanalysis=true;renderFiles();filesToggle.focus();
    } else if (button.dataset.removeFile !== undefined) {
      const index = Number(button.dataset.removeFile);
      const item = addedFiles[index];
      if (!item||indexing) return;
      confirmLoadedFileRemoval(item.file.name,()=>{
        const current=addedFiles.indexOf(item);
        if(current<0)return false;
        URL.revokeObjectURL(item.url);
        addedFiles.splice(current,1);
        return true;
      });
    } else if (button.dataset.openFile !== undefined) window.open(addedFiles[Number(button.dataset.openFile)].url, '_blank', 'noopener');
    else if (button.dataset.shortlist !== undefined) {
      const slot = state.slots.find(item => item.id === state.activeSlot);
      const result = slot.results[Number(button.dataset.shortlist)];
      result.shortlisted = !result.shortlisted;
      renderResults(); persist();
    } else if (id === 'home' || id === 'back-workspace') {
      state.activeSlot = null;
      renderSlots(); renderResults(); persist();
      if (id === 'back-workspace') byId('research-agent-mode').focus({preventScroll: true});
    } else if (id === 'token-usage') showTokenUsage();
    else if (id === 'new-search') newSearch();
    else if (id === 'add-files') byId('pdf-input').click();
    else if (id === 'analyze') {
      openFiles(false);
      if(addedFiles.length)readUploads();
      else if(needsFileReanalysis)info('Input set changed',fileReanalysisNotice()+'<div class="project-actions"><button class="primary compact" data-close="info-dialog">OK</button></div>');
      else evidenceMap(true);
    } else if (id === 'research-source-scope-button') {
      SourceSettings.open('research',state.sourceSelection,value=>{state.sourceSelection=value;persist();renderQuery();},byId('research-source-scope-button'));
    } else if (id === 'edit-prompt') {
      editing = true;
      editingDraft = effectivePrompt();
      renderQuery();
      byId('prompt').focus();
    } else if (id === 'cancel-edit') { editing = false; renderQuery(); }
    else if (id === 'save-edit') {
      if (!editingDraft.trim()) { toast('Enter a prompt before saving.'); byId('prompt').focus(); return; }
      rememberPrompt();state.customPrompt = editingDraft.trim(); editing = false; renderQuery(); persist();
    } else if (id === 'clear-tags') requirePromptReset(() => { state.selected = []; renderAll(); });
    else if (id === 'find-studies') findStudies();
    else if (id === 'confirm-cancel') { pendingAction = null; byId('confirm-dialog').close(); confirmReturnFocus?.focus(); }
    else if (id === 'confirm-accept') {
      const action = pendingAction; pendingAction = null; byId('confirm-dialog').close(); action?.();
    } else if (id === 'source-prev' || id === 'source-next') {
      sourceContext.page += id === 'source-next' ? 1 : -1;
      renderSource();
    } else if (id === 'coverage-button') showCoverage();
    else if (id === 'export-document-policy') downloadJson(analysisPolicy,'cSTAR_Document_Analysis_Policy.json');
    else if (id === 'export-project') downloadJson({format: 'cstar-agent-project-v1', version: data.version, exportedAt: new Date().toISOString(), searchPolicy: structuredClone(searchPolicy), state}, 'cSTAR_Agent_Project.json');
    else if (id === 'import-project') openImport('project');
    else if (id === 'reset-project') confirmAction('Reset selected cards, manual prompts and search slots to the bundled defaults?', () => {
      state = defaultState();window.ResearchWorkspaceLayout.setSharedQueryHeight(null);syncExtras(); editing = false; byId('info-dialog').close(); renderAll(); toast('Prototype reset.');
    }, 'Reset prototype?', 'Reset prototype');
    else {
      const slot = state.slots.find(item => item.id === state.activeSlot);
      if (!slot) return;
      if (id === 'reuse-query') reuseSlot(slot);
      else if (id === 'copy-slot-query') copyQuery(slot.query);
      else if (id === 'import-results' || id === 'import-results-empty') openImport(slot.id);
      else if (id === 'export-slot') downloadJson({format: 'cstar-agent-results-v1', ...slot, searchRequest: makeSearchRequest(slot.query, slot.selected,slot.sourceSelection||null,slot.collectionId||null)}, `${slot.id}.json`);
      else if (id === 'rename-slot') {
        info('Rename saved search', `<label for="slot-name">Search name</label><input id="slot-name" value="${escapeHtml(slot.name)}" maxlength="100" style="display:block;width:100%;margin:12px 0;padding:10px;border:1px solid #aac3dd;border-radius:6px"><button class="primary compact" id="save-slot-name">Save name</button>`);
        byId('slot-name').focus();
      } else if (id === 'save-slot-name') {
        const name = byId('slot-name').value.trim();
        if (!name) { toast('Enter a search name.'); return; }
        slot.name = name; byId('info-dialog').close(); renderSlots(); renderResults(); persist();
      } else if (id === 'delete-slot') manageResearchTask('analysis','delete',slot.id,false);
    }
  });

  document.addEventListener('load', event => {
    if (event.target instanceof HTMLImageElement && event.target.closest('#workspace')) layoutController?.scheduleRefresh();
  }, true);
  document.addEventListener('dblclick', event => {
    const source = event.target.closest('.evidence-source');
    if (source && !event.target.closest('a, [data-source-toggle], .evidence-branches, input, select, textarea, summary')) {
      event.preventDefault();
      source.querySelector('[data-source-toggle]')?.click();
      return;
    }
    const card = event.target.closest('#workspace [data-card]');
    if (card && !event.target.closest('a, input, select, textarea, summary, [data-expand], [data-toggle-tag], .workflow-node, .source-link')) {
      event.preventDefault();
      toggleCardExpansion(card.dataset.card, card);
    }
  });
  byId('confirm-dialog').addEventListener('cancel', () => { pendingAction = null; });
  byId('kind-filter').addEventListener('change', renderObjects);
  document.addEventListener('change', event => {
    const slot = state.slots.find(item => item.id === state.activeSlot);
    if (slot) collectionView?.handleChange(event.target, slot);
  });
  byId('prompt').addEventListener('input', () => { if (editing) editingDraft = byId('prompt').value; });
  byId('pdf-input').addEventListener('change', event => { addPdfFiles(event.target.files); event.target.value = ''; });
  byId('json-input').addEventListener('change', event => importJson(event.target.files[0]));
  byId('files-heading').closest('.files-panel').addEventListener('dragover', event => { event.preventDefault(); });
  byId('files-heading').closest('.files-panel').addEventListener('drop', event => { event.preventDefault(); addPdfFiles(event.dataTransfer.files); });
  window.addEventListener('beforeunload', event => {
    if (editing && editingDraft !== effectivePrompt()) { event.preventDefault(); event.returnValue = ''; }
  });

  // Unified evidence, profiles, query review and local task history.
  const e=escapeHtml, lab=byId('lab'), bodyLab=byId('lab-body'), map=CSTAR.map;
  let currentPlan=null,shownReports=[],reviewId='',currentPaper=0,taskHistory=[],lastPane='';
  try{taskHistory=JSON.parse(localStorage.getItem('cstar-log-web-v1')||'[]') .filter(t=>t.kind==='Demo records').slice(0,20)}catch{}
  function logTask(task){
    taskHistory=[task,...taskHistory.filter(t=>!task.job||task.job!==t.job)].slice(0,20);
    try{localStorage.setItem('cstar-log-web-v1',JSON.stringify(taskHistory))}catch{toast('Storage full. Export the research log to keep these results.')}
  }
  function cleanEdits(dict,extras=[]){
    const out={};
    for(const [id,p] of Object.entries(dict||{})){
      if((!allCards.has(id)&&!extras.some(x=>x.id===id))||!p||typeof p!=='object')continue;
      const clean=list=>Array.isArray(list)?list.filter(t=>typeof t==='string'&&t.trim()).map(t=>t.trim().slice(0,200)).slice(0,20):[];
      out[id]={terms:clean(p.terms),exclude:clean(p.exclude),registry:String(p.registry||'').slice(0,160)}
    }return out
  }
  function rememberPrompt(){
    const prev=editing?editingDraft:state.customPrompt;
    if(prev&&prev.trim()&&state.drafts.at(-1)!==prev)state.drafts=[...state.drafts,prev].slice(-5)
  }
  function pane(title,html,kind=''){
    lastPane=kind;bodyLab.oninput=null;
    byId('lab-name').textContent=title; bodyLab.innerHTML=html;bodyLab.scrollTop=0;
    if(!lab.open)lab.showModal();
  }
  const action=(id,label,primary=false)=>`<button class="${primary?'primary compact':'secondary'}" id="${id}">${e(label)}</button>`;
  const link=(href,label)=>safeUrl(href)?`<a target="_blank" rel="noopener noreferrer" href="${e(safeUrl(href))}">${e(label)} ↗</a>`:'';
  const claimBtn=c=>`<button data-anchor="${e(c.id)}" class="lab-ref">${e(c.source.label)} ↗</button>`;
  const paths={validate:['miss','pred','image','key','protocol','reason'],dpd:['eq8','pred'],ode:['dimer','eq8'],scale:['rep','suprep'],emt:['hyp','time','eqS6'],outlook:['outlook'],system:['system','auth','last'],measure:['protocol','rep'],bmra:['hyp'],landscape:['eq8'],perturb:['pred','miss'],'eq-8':['eq8'],'eq-S6':['eqS6'],trkb:['system','dimer'],'trkb-cells':['system','miss','image'],bdnf:['system','dimer'],'trkb-dimer':['dimer'],'trkb-erbb':['dimer'],shsy5y:['auth','system'],'dpd-score':['eq8','pred','miss'],ms:['rep','suprep'],code:['code'],phenotype:['image','protocol'],erk:['pred','miss'],trametinib:['protocol'],'bmra-method':['hyp'],bionetgen:['code']};
  function evidenceMap(notice=false,step='test'){
    const stage=map.stages.find(s=>s.id===step)||map.stages[0];
    const claims=map.claims.filter(c=>c.stage===stage.id);
    pane('Evidence map',`
      <div class="lab-meta">${notice?'Demo: the included documents are already analyzed. New AI analysis is not enabled. ':''}3 PDFs · 69 pages · 66 text layers · 3 OCR pages · 18 manually checked regions</div>
      <div class="lab-row lab-tabs">${map.stages.map(s=>`<button data-path="${s.id}" aria-pressed="${s===stage}" class="secondary">${e(s.title)}</button>`).join('')}</div>
      <h3>${e(stage.question)}</h3><p>${e(stage.summary)}</p>
      ${claims.map(c=>`<article class="lab-card" id="claim-${c.id}"><div class="lab-row"><span class="lab-kind">${e(c.kind.replaceAll('_',' '))}</span><strong>${e(c.title)}</strong>${claimBtn(c)}</div><p>${e(c.text)}</p>
        ${map.issues.filter(i=>i.claim===c.id).map(i=>`<p class="lab-warn">${e(i.reason)} ${e(i.limit)}</p>`).join('')}
        ${map.edges.filter(x=>x.start===c.id).map(x=>`<button class="lab-ref" data-to-claim="${x.end}">${e(x.relation.replaceAll('_',' '))} → ${e(map.claims.find(a=>a.id===x.end).title)}</button>`).join('')}</article>`).join('')}
      <div class="lab-row">${action('export-map','Export map')}${action('open-index','Object index')}${addedFiles.length?action('read-new','Review added PDFs'):''}</div>`,'map')
  }
  function reviewRecord(record,source){
    const r=record.relation;
    pane('Review evidence',`<h3>${e(record.view.name)}</h3><p>${e(source.title)}</p>
    <div class="lab-meta">${e(source.access)}</div>
    ${r?`<article class="lab-card"><span class="lab-kind">${e(r.scope)}</span> <strong>Compared with cSTAR</strong><p>${e(r.reason)}</p><button class="lab-ref" data-evidence-base="${r.baseline.page}">cSTAR · ${e(r.baseline.label)} · p. ${r.baseline.page} ↗</button></article>`:''}
    <h4>What was reported</h4><p>${e(record.result)}</p><p>${e(record.identityRelation)} · ${e(record.locator)}</p>
    ${(record.missing||[]).map(t=>`<p class="lab-warn">${e(t)}</p>`).join('')}
    <h4>Source checks</h4>${(record.view.navigation?.targets||[]).map(t=>`<div class="lab-card">${link(t.url,t.label)} · ${e(t.verification.status.replaceAll('_',' '))} · ${e(t.verification.checkedOn)}<p>${e(t.verification.method)}</p></div>`).join('')}
    <p>These checks describe the location of the evidence. Individual claims still require scientific review.</p>`,'evidence')
  }
  function indexPane(){
    pane('Object index',`<div class="lab-row"><input id="index-filter" placeholder="Search by name, type, code or alias" aria-label="Search objects"><span id="index-size"></span></div><div id="index-list"></div>`,'index');
    const filter=()=>{
      const key=CSTAR.normalize(byId('index-filter').value);
      const items=researchObjects().filter(c=>{const p=CSTAR.profile(c,state.profiles);return CSTAR.normalize([c.title,c.kind,p.code,p.registry,...p.terms].join(' ')).includes(key)});
      byId('index-size').textContent=items.length+' objects';
      byId('index-list').innerHTML=items.map(c=>`<div class="lab-row index-row"><span class="lab-kind">${e(c.kind)}</span><button data-profile="${c.id}" class="lab-ref">${e(c.title)}</button><button class="secondary align-right" data-select-object="${c.id}">${state.selected.includes(c.id)?'Remove':'+ Add tag'}</button></div>`).join('')
    };byId('index-filter').oninput=filter;filter();byId('index-filter').focus()
  }
  function profilePane(id){
    const card=allCards.get(id);if(!card)return;
    const p=CSTAR.profile(card,state.profiles),hits=card.origin?[]:CSTAR.hits(p),anchors=map.claims.filter(c=>paths[id]?.includes(c.id));
    reviewId=id;
    const term=encodeURIComponent(p.terms[0]);
    const regs=card.kind==='Cell model'?[['Cellosaurus','https://www.cellosaurus.org/search?input=']]:card.kind==='Drug / perturbation'?[['PubChem','https://pubchem.ncbi.nlm.nih.gov/#query='],['ChEMBL','https://www.ebi.ac.uk/chembl/explore/search/']]:['Complex','Protein / pathway'].includes(card.kind)?[['UniProt','https://www.uniprot.org/uniprotkb?query='],['HGNC','https://www.genenames.org/tools/search/#!/?query=']]:[];
    pane(p.role,`<div class="lab-row"><h3>${e(card.title)}</h3><button data-select-object="${id}" class="secondary align-right">${state.selected.includes(id)?'Remove tag':'+ Add tag'}</button></div>
    <p>${e(card.detail)}</p><p class="lab-meta">${e(card.origin?"User-selected candidate · not confirmed by scientific analysis":analysisPolicy.roles[card.sourceRole]||card.status||"Source-reported")}</p><div class="lab-meta">${e(p.boundary)}</div>
    <h4>Research context</h4><div class="lab-row">${p.steps.map(s=>`<button class="lab-ref" data-profile="${e(s)}">${e(allCards.get(s)?.title)}</button>`).join('')||e(card.output||card.summary)}</div>
    <h4>Source locations</h4><div class="lab-row">${anchors.map(claimBtn).join('')}${refsHtml(card)}</div>
    <details><summary>Text matches · ${hits.length} pages · context unverified</summary>${hits.map(h=>`<div class="index-row"><button class="lab-ref" data-hit="${h.doc}:${h.page}">${e(documents.get(h.doc).short)} · p. ${h.page}</button> …${e(h.text)}…</div>`).join('')}</details>
    <h4>Search terms</h4><p>One term per line. Terms are retrieval leads. Confirm identity before treating names as equivalent.</p>
    ${p.code?`<p>${e(p.supplier)} · ${e(p.code)} · ${e(p.verifiedAliases.join(', '))} ${claimSource(p)}</p>`:''}
    <div class="lab-two"><label>Include<textarea id="inc">${e(p.terms.join('\n'))}</textarea></label><label>Exclude only if necessary<textarea id="exc">${e(p.exclude.join('\n'))}</textarea></label></div>
    <label>Registry ID and source · user note, not automatically verified<input id="reg" value="${e(p.registry)}"></label><div id="registry-hits"></div><div class="lab-row">${regs.map(([a,b])=>link(b+term,a)).join('')}</div>
    <div class="lab-row">${action('profile-save','Save terms',true)}${action('profile-reset','Reset terms')}${action('open-index','Index')}${action('to-plan','Search plan')}</div>`,'profile')
  }
  function claimSource(p){return '<button class="lab-ref" data-hit="main:'+seedPage(p)+'">Methods ↗</button>'}
  function seedPage(p){return searchPolicy.identity.verifiedSourceSeeds.find(c=>c.cardId===p.id)?.source.pdfPage||16}
  function showPlan(){
    if(editing)return toast('Save or cancel the current edit first.');
    currentPlan=getPlan();
    const p=currentPlan, n=p.branches.length;
    pane('Search plan',`<div class="lab-meta">Demo version · Live AI analysis and automated database searches are not enabled. Review the question and search terms below.</div>
    <div class="lab-card"><strong>Data sources</strong><p>${e(SourceScope.describe(p.sourceSelection))}</p><small>Change the source scope in the workspace. Loaded documents remain the comparison baseline.</small></div>
    <div class="lab-row"><strong>Selected cards</strong><select id="logic" aria-label="Relationship between tags">${[['together','Together in the same study'],['compare','Compare separately'],['separate','Independent searches']].map(([k,t])=>`<option value="${k}" ${k===p.mode?'selected':''}>${t}</option>`).join('')}</select></div>
    <div class="lab-row">${p.profiles.map(a=>`<button class="secondary" data-profile="${a.id}">${e(a.name)} · Edit</button>`).join('')||'No tags. You can also save a manual prompt.'}</div>
    ${n?`<article class="lab-card"><strong>${p.manual?'Saved manual question':'Research question'}</strong><p>${e(p.query)}</p></article>
    <h4>Proposed database queries · editable</h4>
    <p>Prepare up to three pilot branches for the future agent. Removing a context term broadens discovery only. Confirm the required conditions in the same experiment before classifying a direct answer.</p>
    ${p.branches.map((b,i)=>`<div class="branch-edit"><input class="branch-on" type="checkbox" aria-label="Include branch ${i+1} in export" ${i<3?'checked':''}><label>${e(b.role)}<textarea class="query-expr" rows="2">${e(b.text)}</textarea></label><div>${SourceScope.allows(p.sourceSelection,'pubmed')?link('https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(b.text),'PubMed'):'<span class="lab-meta">PubMed excluded</span>'}</div></div>`).join('')}
    <p>Search demo records checks selected terms against saved examples within the chosen source scope. Edited database expressions, branch selections and source scope are included in Export request. PubMed links, when allowed, open a manual search in a new tab.</p>
    <div class="lab-row">${action('run-local','Search demo records',true)}${action('save-plan','Export request')}</div>`:'<p>Use + on a card or edit your prompt to prepare a search.</p>'}
    ${state.drafts.length?`<details><summary>Previous manual prompts</summary>${state.drafts.map(d=>`<p>${e(d)}</p>`).join('')}</details>`:''}`,'plan');
    byId('logic').onchange=ev=>{state.searchMode=ev.target.value;persist();renderQuery();showPlan()};
    bodyLab.querySelectorAll('.query-expr').forEach(t=>t.oninput=()=>{const a=t.closest('.branch-edit').querySelector('a');if(a)a.href='https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(t.value)});
  }
  function chosenPlan(){
    const p=structuredClone(currentPlan);
    p.branches=p.branches.map((b,i)=>({...b,text:bodyLab.querySelectorAll('.query-expr')[i].value.trim(),enabled:bodyLab.querySelectorAll('.branch-on')[i].checked}));
    return p
  }
  function searchDemo(){
    const p=chosenPlan();
    const task={job:crypto.randomUUID(),date:new Date().toISOString(),kind:'Demo records',plan:p,items:[],log:[]};
    pane('Searching saved examples','<p id="run-state">Checking demo records…</p>','running');
    const add=(a,reason)=>{
      let found=task.items.find(x=>x.id===a.id);
      if(found){if(!found.via.includes(reason))found.via.push(reason);return}
      if(a.id==='10.1038/s41586-022-05194-y')a.reference=true;
      task.items.push({...a,via:[reason]})
    };
    {
      const terms=p.profiles.length?p.profiles.flatMap(x=>x.terms):p.query.split(/\s+/).filter(a=>a.length>3);
      for(const c of [demo.collections.aktiv,demo.collections.trkb]){
        for(const s of c.sources.filter(s=>s.view&&!s.reference&&SourceScope.allowsResearch(s,p.sourceSelection))){
          const recs=c.experiments.filter(r=>r.source===s.id),t=CSTAR.normalize([s.title,...recs.map(r=>[r.model,r.intervention,r.result,r.identityRelation])].join(' '));
          for(const term of terms)if(t.includes(CSTAR.normalize(term))||p.profiles.some(x=>x.id==='trkb-dimer')&&/trkb/.test(t)&&/dimer/.test(t)){
            add({id:s.doi,title:s.title,authors:s.authors,year:s.year,text:recs.map(r=>r.result).join(' '),url:s.url,basis:'Curated demo',slot:'demo-'+c.id,source:s.id},'Demo term scan');break
          }
        }
      }
      task.log.push({query:terms.join(' / '),count:task.items.length,status:'Saved examples only · any term · '+SourceScope.describe(p.sourceSelection)})
    }
    logTask(task);
    if(lab.open&&lastPane==='running')logDetail(0);else toast('Demo scan finished. Open Research log.')
  }
  function historyPanel(){
    pane('Research log',`<p>Demo record scans in this browser · up to 20 entries. No external searches have been run by this application.</p>
      ${taskHistory.map((a,i)=>`<article class="lab-card"><button class="lab-ref" data-log="${i}">${e(a.kind)} · ${e(a.date)}</button><p>${e(a.plan?.query||a.summary)}</p></article>`).join('')||'<div class="lab-meta">No demo scans have been run in this browser.</div>'}
      <div class="lab-row">${action('export-log','Export log')}${action('clear-log','Clear local log')}</div>`,'log')
  }
  let logIndex=0;
  function logDetail(i){
    const a=taskHistory[i];logIndex=i;
    if(!a||a.kind!=='Demo records')return historyPanel();
    pane(a.kind+' · '+a.items.length+' records',`<div class="lab-row">${action('jobs','All runs')}${action('download-run','Export run')}${action('repeat-plan','Return to plan')}</div>
    <p>${e(a.plan.query)}</p><p><strong>Source scope:</strong> ${e(SourceScope.describe(a.plan.sourceSelection))}</p><details open><summary>Query log · ${e(a.date)}</summary>${a.log.map(x=>`<div class="index-row">${e(x.query)} · <b>${e(x.status)}</b> ${x.count!=null?' / '+e(x.count)+' found':''}</div>`).join('')}</details>
    <div class="lab-meta">Saved examples only, filtered by recorded source provenance. Identity-only resources and unmapped sources have no local publication candidates. This scan does not establish literature coverage. No result here does not mean that no relevant study exists.</div>
    ${a.items.map((x,k)=>`<article class="lab-card"><div class="lab-row"><span class="lab-kind">${e(x.basis)}</span><strong>Saved example</strong></div><h3>${e(x.title)}</h3><p>${e(x.authors)} · ${e(x.year)}</p>
      ${x.text?`<details><summary>View text and search branches</summary><p>${e(x.text)}</p><p>${e(x.via.join(' • '))}</p></details>`:''}
      <div class="lab-row">${link(x.url,'Open record')}${x.slot&&state.slots.some(s=>s.id===x.slot)?`<button class="secondary" data-review-slot="${e(x.slot)}" data-sid="${e(x.source)}">Show demo evidence</button>`:''}</div></article>`).join('')}`,'run')
  }
  let indexing=false,uploadPage=1,selectedTerm='';
  async function readUploads(){
    if(indexing)return;
    indexing=true;
    pane('Analyze · Browser text index','<p>Demo: indexing native PDF text in this browser. Full AI analysis is not enabled.</p>'+(needsFileReanalysis?'<p class="lab-warn">The input set has changed. This local index does not recalculate saved scientific analyses.</p>':'')+'<p id="read-progress">Reading page text…</p>','reading');
    const failed=[];
    try{
      for(const item of [...addedFiles])if(!item.report){
        try{
          await Reader.read(item,(i,n)=>{const a=byId('read-progress');if(a)a.textContent=item.file.name+' · '+i+' / '+n})
        }catch(error){failed.push(item.file.name+' · '+error.message)}
      }
    }finally{indexing=false;renderFiles()}
    shownReports=addedFiles.filter(f=>f.report);
    if(!lab.open||lastPane!=='reading')return;
    if(shownReports.length)showUpload(0,1,'',failed.join(' • '));
    else pane('No readable PDFs','<p>'+e(failed.join(' • ')||'Add a readable PDF and try again.')+'</p>')
  }
  async function showUpload(i,num=1,term='',warning=''){
    const item=shownReports[i];if(!item)return;
    currentPaper=i;uploadPage=num;selectedTerm=term;
    const r=item.report,p=r.pages[num-1],unread=r.pages.filter(x=>x.channel==='unread').length;
    const words=term?r.terms.find(t=>t[0]===term)?.[1]:[];
    const text=term?p.text.split(term).map(e).join('<mark>'+e(term)+'</mark>'):e(p.text);
    pane('Analyze · Browser text index',`<div class="lab-row"><select id="upload-select" aria-label="Uploaded document">${shownReports.map((f,j)=>`<option value="${j}" ${j===i?'selected':''}>${e(f.file.name)}</option>`).join('')}</select>${action('export-uploads','Export index')}</div>
    ${needsFileReanalysis?'<p class="lab-warn">Inputs changed · Reanalysis required. This local index does not recalculate saved scientific analyses.</p>':''}
    ${warning?'<p class="lab-warn">'+e(warning)+'</p>':''}
    <div class="lab-meta">${r.pages.length} pages · ${unread} without text · ${r.terms.length} candidate terms. Demo: native text extraction only, not a new scientific analysis. Review headings, names and symbols before use.</div>
    ${unread?'<p class="lab-warn">OCR is not available in this web demo. Inspect scanned pages visually.</p>':''}
    <div class="lab-row"><select id="upload-page" aria-label="Page">${r.pages.map(x=>`<option value="${x.page}" ${num===x.page?'selected':''}>PDF ${x.page} · ${e(x.heading)} ${x.flags.length?'· Check':''}</option>`).join('')}</select><span class="lab-kind">${e(p.channel)}</span>${e(p.flags.join(' · '))}</div>
    <div class="lab-two"><div class="paper-preview"><img id="local-page" alt="Original PDF page ${num}"></div>
    <div class="paper-review"><h4>Candidate terms · select to locate</h4>
    <input id="term-filter" aria-label="Filter candidate terms" placeholder="Filter or enter an object name" value="${e(term)}">
    <div id="term-set" class="lab-row"></div>
    <div class="lab-row">${action('use-term','Use in search',true)}${term&&words?`<span>Pages ${words.slice(0,20).map(n=>`<button class="lab-ref" data-local-page="${n}">${n}</button>`).join(' ')}</span>`:''}</div>
    <h4>References on this page</h4><p>${e(p.markers.join(' · ')||'None detected by text scan')}</p>
    <h4>Extracted text</h4><div class="local-text">${text||'No text available. Inspect the original page.'}</div></div></div>`,'upload');
    const filter=()=>{const t=byId('term-filter').value.toLowerCase();byId('term-set').innerHTML=r.terms.filter(a=>a[0].toLowerCase().includes(t)).slice(0,18).map(([v,pp])=>`<button data-term="${e(v)}" class="secondary">${e(v)} · ${pp.length}</button>`).join('')};
    byId('term-filter').oninput=filter;filter();
    byId('upload-select').onchange=ev=>showUpload(+ev.target.value);
    byId('upload-page').onchange=ev=>showUpload(i,+ev.target.value,term);
    const img=byId('local-page');
    try{img.src=await Reader.image(item,num)}catch{img.alt='Unable to render. Open the PDF from the file tray.'}
  }
  function syncExtras(){
    for(const [id,item] of allCards)if(item.origin){allCards.delete(id);objectSectionById.delete(id)}
    data.objects=data.objects.filter(x=>!x.origin);data.steps=data.steps.filter(x=>!x.origin);
    for(const x of state.extras){
      if(allCards.has(x.id))continue;
      const item={...x,kind:x.stage?'Source review':'Local term',refs:[],steps:[],status:'User-selected candidate · Review required',sourceRole:'user_supplied',summary:x.description||x.origin,detail:x.description||'Selected from an additional source. Identity and role require review.'};
      allCards.set(item.id,item);if(x.stage)data.steps.push(item);else{data.objects.push(item);objectSectionById.set(item.id,'data')}
    }
    cardHeightLayout='';
  }
  function applyTerm(t,origin,meta={}){
    const value=t.trim().slice(0,150);if(!value)return;
    if(editing)return info('Save your prompt','<p>Save or cancel the open prompt edit before adding a term.</p>');
    let item=state.extras.find(x=>x.title===value&&x.origin===origin);
    if(!item){
      if(state.extras.length>=200)return info('Local limit','<p>Export your current project before creating more than 200 local cards.</p>');
      item={id:'local-'+crypto.randomUUID(),title:value,origin,...meta};
      state.extras.push(item);syncExtras()
    }
    if(!state.selected.includes(item.id)){
      state.selected.push(item.id);
      if(state.customPrompt){rememberPrompt();state.customPrompt+='\nInclude '+value+' and verify its role in the supplied source.'}
    }
    state.activeSlot=null;renderAll();lab.close();focusCard(item.id,true);persist();
    toast('Added to this project. Check identity before merging with an existing card.')
  }
  function labAction(b){
    const d=b.dataset;
    if(d.anchor){const c=map.claims.find(a=>a.id===d.anchor);openSource({...c.source,label:c.source.label});return true}
    if(d.toClaim){const c=map.claims.find(a=>a.id===d.toClaim);evidenceMap(false,c.stage);byId('claim-'+c.id).scrollIntoView({block:'center'});byId('claim-'+c.id).classList.add('lab-highlight');return true}
    if(d.evidenceBase){openSource({doc:'main',page:+d.evidenceBase,label:'cSTAR reference'});return true}
    if(d.hit){const [doc,p]=d.hit.split(':');openSource({doc,page:+p,label:'Review source context'});return true}
    if(d.path){evidenceMap(false,d.path);return true}
    if(d.profile){profilePane(d.profile);return true}
    if(d.selectObject){lab.close();changeTag(d.selectObject);return true}
    if(d.log!==undefined){logDetail(+d.log);return true}
    if(d.reviewSlot){
      lab.close();byId('back-workspace').click();
      document.querySelector('[data-slot="'+CSS.escape(d.reviewSlot)+'"]')?.click();
      const f=byId('evidence-level-filter');if(f){f.value='';f.dispatchEvent(new Event('change',{bubbles:true}))}
      const btn=document.querySelector('[data-source-toggle="'+CSS.escape(d.sid)+'"]');if(btn?.getAttribute('aria-expanded')==='false')btn.click();
      byId('source-evidence-'+d.sid)?.scrollIntoView({block:'start'});return true
    }
    if(d.term){const pp=shownReports[currentPaper].report.terms.find(a=>a[0]===d.term);showUpload(currentPaper,pp[1][0],d.term);return true}
    if(d.localPage){showUpload(currentPaper,+d.localPage,selectedTerm);return true}
    if(d.localSource){
      const x=allCards.get(d.localSource);
      shownReports=addedFiles.filter(f=>f.report);
      const n=shownReports.findIndex(f=>f.stamp===x.stamp&&x.stamp);
      if(n>=0&&shownReports[n].report.pages[x.page-1])showUpload(n,x.page,x.title);
      else info('Source location',`<p>${e(x.origin)}</p><p>The original file is not attached in this session. Reopen the matching PDF and run Analyze, or use Research log for saved tasks.</p>`);
      return true
    }
    switch(b.id){
      case 'open-index':case 'catalog':indexPane();break;
      case 'paths':evidenceMap();break;
      case 'export-map':downloadJson(map,'cSTAR_Evidence_Map.json');break;
      case 'profile-reset':delete state.profiles[reviewId];renderQuery();persist();profilePane(reviewId);break;
      case 'profile-save':{
        const list=id=>[...new Set(byId(id).value.split('\n').map(s=>s.trim()).filter(Boolean))];
        if(!list('inc').length){byId('inc').focus();break}
        Object.assign(state.profiles,cleanEdits({[reviewId]:{terms:list('inc'),exclude:list('exc'),registry:byId('reg').value}}));
        persist();renderQuery();profilePane(reviewId);toast('Search terms saved locally.');break
      }
      case 'plan':case 'to-plan':case 'repeat-plan':showPlan();break;
      case 'save-plan':downloadJson({...makeSearchRequest(effectivePrompt(),state.selected),plan:chosenPlan()},'Research_Request.json');break;
      case 'run-local':searchDemo();break;
      case 'jobs':historyPanel();break;
      case 'download-run':downloadJson(taskHistory[logIndex],'Search_Run.json');break;
      case 'export-log':downloadJson(taskHistory,'Research_Log.json');break;
      case 'clear-log':confirmAction('Remove the demo search history in this browser?',()=>{taskHistory=[];try{localStorage.removeItem('cstar-log-web-v1')}catch{}historyPanel()},'Clear local log?','Clear');break;
      case 'read-new':readUploads();break;
      case 'export-uploads':downloadJson(shownReports.map(item=>item.report),'PDF_Index.json');break;
      case 'use-term':{
        const file=shownReports[currentPaper],v=byId('term-filter').value.trim(),page=file.report.pages[uploadPage-1];
        if(!v||!CSTAR.normalize(page.text).includes(CSTAR.normalize(v)))return info('Check the term','<p>Select a candidate or enter a term that appears on this page.</p>');
        applyTerm(v,file.file.name+' · PDF p. '+uploadPage,{stamp:file.stamp,page:uploadPage});break
      }
      default:return false;
    }
    return true
  }
  syncExtras();
  const kinds = [...new Set(['Local term',...data.objects.map(card => card.kind)])].sort();
  byId('kind-filter').innerHTML += kinds.map(kind => `<option>${escapeHtml(kind)}</option>`).join('');
  layoutController = window.ResearchWorkspaceLayout.create({
    getLayout: () => state.layout,
    setLayout: layout => { state.layout = layout; },
    isCollapsed: side => state.collapsedSidebars[side],
    onCommit: persist,
    onResize: updateCardHeight,
  });
  collectionView = window.ResearchCollectionView.create({escapeHtml, matchAssessment, rerender: renderResults, openSource, reviewRecord, getLayout:()=>state.layout, setLayout:layout=>{state.layout=layout;}, onCommit:persist});
  renderFiles();
  renderTokenUsage();
  createObjectSections();
  renderAll();
  const cardLayoutObserver = new ResizeObserver(updateCardHeight);
  cardLayoutObserver.observe(byId('workflow'));
  cardLayoutObserver.observe(byId('objects'));
  cardLayoutObserver.observe(byId('objects-filtered'));
  document.fonts?.ready.then(() => { cardHeightLayout = ''; updateCardHeight(); layoutController?.refresh(); });
  window.CSTARResearchRefresh = () => { cardHeightLayout = ''; layoutController?.refresh(); updateCardHeight(); collectionView?.refreshLayout(); };
  if (!persistenceAvailable) byId('footer-status').textContent = 'Browser storage unavailable · export the project to keep changes';
})();
