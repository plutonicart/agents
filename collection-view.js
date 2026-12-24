(() => {
  'use strict';
  const bundle = window.RESEARCH_DEMO_COLLECTIONS;
  const icons = {
    drug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m9 15 6-6M7 17a4.25 4.25 0 0 1-6-6l10-10a4.25 4.25 0 0 1 6 6L7 17Z" transform="translate(3 3) scale(.8)"/></svg>',
    complex: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 10.5h6M8 13.5h8"/><circle cx="6" cy="12" r="4"/><circle cx="18" cy="12" r="4"/></svg>',
    link: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M9 3h4v4M13 3 6 10M6 3H3v10h10v-3"/></svg>',
    paper: '<svg viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M3 1h8l4 4v14H3V1ZM11 1v5h4M6 10h6M6 13h6M6 16h4"/></svg>',
    chevron: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m5 3 5 5-5 5"/></svg>',
  };
  const levels = {cell_free:'Cell-free',cell_culture:'Cell culture',organoid:'Organoids',ex_vivo:'Ex vivo',animal:'Animals',human_observational:'Human observational',human_interventional:'Clinical / interventional',computational:'Computational'};
  const outcomes = {qualitative_visual:'Visual reading',assay_dependent:'Assay dependent',measured_estimate:'Measured estimate',adverse_cellular_effect:'Cellular damage',inhibitory:'Inhibitory response',not_statistically_significant:'No significant difference',combination:'Tested combination',phenotypic:'Cell phenotype',model_assumption:'Model assumption',preformed_inactive_dimer:'Preformed inactive dimer',reported_no_difference:'No reported difference',qualitative_activation_without_dimer_increase:'Activation without more dimers',construct_dependent:'Construct dependent',alternative_model:'Alternative model',conflicting_mechanistic_model:'Conflicting evidence',pathway_specific:'Pathway specific'};

  function create({escapeHtml: esc, matchAssessment, rerender, openSource, reviewRecord, getLayout, setLayout, onCommit}) {
    const views = new Map();
    const getCollection = slot => Object.hasOwn(bundle.collections,slot.collectionId) ? bundle.collections[slot.collectionId] : null;
    const score = result => {
      const value = matchAssessment(result).value;
      return value;
    };
    const bySource = (collection, id) => collection.sources.find(source => source.id === id);
    const allRecords = (collection, id) => collection.experiments.filter(record => record.source === id);
    const sourceOrder = slot => [...slot.results].sort((a,b) => Number(a.reference)-Number(b.reference) || Number(a.sourceId==="liao2024")-Number(b.sourceId==="liao2024") || (score(b)??-1)-(score(a)??-1) || Number(a.basis!=='Full text')-Number(b.basis!=='Full text'));
    function current(slot) {
      if (!views.has(slot.id)) {
        views.set(slot.id,{sourceId:null,recordId:null,conditions:new Set(),expanded:new Set(getCollection(slot)?.mode==='audit' ? slot.results.map(r=>r.sourceId) : []),matchExpanded:new Set(),level:''});
      }
      return views.get(slot.id);
    }
    function records(collection, sourceId, view) {
      return allRecords(collection,sourceId).filter(record => !view.level || record.level===view.level);
    }
    function matchBadge(result, big=false) {
      if(result.reference) return '<span class="reference-badge">Loaded reference</span>';
      const value=score(result);
      return `<span class="source-match ${big?'large':''}"><strong>${value===null?'—':value+'%'}</strong><span>Approx. Match</span></span>`;
    }
    function navigation(record, collection) {
      const source=bySource(collection,record.source);
      // Only reviewed, real document IDs may advertise a precise external jump.
      // Legacy guessed text fragments must never silently retain that promise.
      const targets=(record.view.navigation?.targets||[]).filter(target=>{
        try {
          const url=new URL(target.url);
          return target.verification?.status==='browser_verified' && ['https:','http:'].includes(url.protocol) && target.anchor && decodeURIComponent(url.hash.slice(1))===target.anchor;
        } catch {return false;}
      });
      const primary=targets[0];
      const figure=targets.find(target=>target.kind==='figure');
      return {
        url:primary?.url||source.url,
        title:primary ? `Verified ${primary.kind} location · ${primary.label}` : 'Exact location is unverified; opens the publication',
        branch:figure||primary,targets,
        figure,
      };
    }
    function sourceHtml(result, collection, view, index) {
      const source=bySource(collection,result.sourceId);
      const list=records(collection,source.id,view);
      const expanded=view.expanded.has(source.id);
      return `<article class="evidence-source ${expanded?'is-active':''} ${source.reference?'is-reference':''}">
        <div class="evidence-source-top"><button class="source-select" data-evidence-source="${esc(source.id)}" title="${expanded?'Go to this source in the evidence panel':'Double-click the card or use the arrow to expand'}"><span class="source-index">${source.reference?'R':String(index+1).padStart(2,'0')}</span><span class="source-short-title">${esc(source.view.shortTitle)}</span></button>${matchBadge(result)}<button class="icon-button source-expand" data-source-toggle="${esc(source.id)}" aria-label="${expanded?'Collapse':'Expand'} ${esc(source.view.shortTitle)}" aria-expanded="${expanded}" aria-controls="branches-${esc(source.id)}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="${expanded?'M4 13 L10 7 L16 13':'M4 7 L10 13 L16 7'}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
        <div class="source-byline">${esc(source.authors)} · ${source.year}</div>
        <div class="source-controls"><span class="access-badge ${result.basis==='Abstract'?'limited':''}">${esc(source.view.accessLabel)}</span><a class="source-outlink" href="${esc(source.url)}" target="_blank" rel="noopener" aria-label="Open ${esc(source.title)}">Original ${icons.link}</a></div>
        <div class="source-location-count">${collection.mode==='audit'?'2 passages compared':list.length+' evidence '+(list.length===1?'location':'locations')}${list.some(r=>r.discrepancy?.status==='unresolved')?'<span class="audit-tag" title="Reported values differ; the correct value is not established. Independent of relevance.">Values differ</span>':''}</div>
        <div class="evidence-branches" id="branches-${esc(source.id)}" ${expanded?'':'hidden'}>${list.map(record=>{
          const nav=navigation(record,collection),target=nav.branch;
          return `<div class="evidence-branch ${view.recordId===record.id?'is-active':''}" data-record-branch="${esc(record.id)}"><button data-evidence-record="${esc(record.id)}" title="Show conditions and outcome"><span>${esc(record.view.label)}</span><strong>${esc(record.view.name)}</strong></button><a href="${esc(target?.url||nav.url)}" target="_blank" rel="noopener" aria-label="${esc(target?'Open '+target.label+' in original source':'Open publication; exact location unverified')}" title="${esc(target?'Verified '+target.kind+' location · '+target.label:nav.title)}">${icons.link}</a></div>`;
        }).join('')}</div>
      </article>`;
    }
    function conditions(value, type) {
      if(!value) return '<span class="not-extracted">Not extracted</span>';
      let text=value.text || (value.values?value.values.join(' / '):value.value??'')+' '+(value.unit||'');
      if(value.frequency)text+=' · '+value.frequency;
      if(type==='dose'&&value.substance)text=value.substance+' · '+text;
      return esc(text.trim())+(value.meaning?`<small>${esc(value.meaning)}</small>`:'');
    }
    // Keep source precision intact. Never infer a dose or a temperature from
    // conflicting accounts, and never manufacture a target from a display label.
    function comparisonRows(issue,nav) {
      return issue.rows.map(row=>{
        const target=nav.targets.find(t=>t.anchor===row.target);
        const label=target?`<a href="${esc(target.url)}" target="_blank" rel="noopener" title="Open ${esc(target.label)} in the original article">${esc(row.at)} ${icons.link}</a>`:esc(row.at);
        return `<tr><th scope="row">${label}</th><td>${esc(row.value)}</td></tr>`;
      }).join('');
    }
    function auditPanel(issue,nav) {
      return `<div class="audit-panel">
        <table class="field-comparison"><thead><tr><th scope="col">Source location</th><th scope="col">${esc(issue.label)}</th></tr></thead><tbody>${comparisonRows(issue,nav)}</tbody></table>
        <div class="audit-note"><div><span class="audit-tag" title="The reported values differ; neither is selected as correct.">Values differ</span><strong>${esc(issue.impact)}</strong></div>
        <p>${esc(issue.description)}</p><p>${esc(issue.interpretation)}</p></div>
      </div>`;
    }
    function exposure(record,nav,review) {
      const issue=record.discrepancy;
      const duration=`<div><dt>Duration</dt><dd>${conditions(record.duration)}</dd></div>`;
      const dose=`<div><dt>Dose / concentration</dt><dd>${conditions(record.dose,'dose')}</dd></div>`;
      if(!issue)return dose+duration;
      const value=review?'See both reports above':
        `<table class="field-comparison" aria-label="${esc(issue.title)} in two passages"><tbody>${comparisonRows(issue,nav)}</tbody></table>`;
      const conflict=`<div class="disputed-field"><dt>${esc(issue.title)} <span class="audit-tag">Values differ</span></dt><dd>${value}</dd></div>`;
      return issue.field==='dose'?conflict+duration:dose+duration+conflict;
    }

    function recordHtml(record, collection, view, index) {
      const special=['not_statistically_significant','assay_dependent','conflicting_mechanistic_model','reported_no_difference','construct_dependent','adverse_cellular_effect'].includes(record.resultType);
      const nav=navigation(record,collection);
      const review=collection.mode==='audit',issue=record.discrepancy;
      return `<article class="experiment-record ${view.recordId===record.id?'is-focused':''}" id="evidence-${esc(record.id)}" tabindex="-1">
        <div class="experiment-heading"><div class="experiment-heading-title"><span>Experiment</span><h3>${esc(review?record.reviewExperiment:record.view.name)}</h3></div><div class="experiment-level-cell ${record.level==='computational'?'computational':''}"><span>Evidence level</span><strong class="evidence-level">${esc(levels[record.level]||record.level)}</strong></div></div>
        ${review?auditPanel(issue,nav):''}
        <div class="experiment-body">
          <div class="experiment-outcome ${special?'is-qualified':''}"><div class="experiment-result-main"><span class="outcome-caption">${record.level==='computational'?'Model output':'Observed result'}</span><p>${esc(record.result)}</p></div><div class="outcome-kind-cell"><span>Outcome type</span><strong class="outcome-label">${esc(outcomes[record.resultType]||record.resultType)}</strong></div></div>
          <div class="experiment-context" id="conditions-${esc(record.id)}" ${review&&!view.conditions.has(record.id)?'hidden':''}>
            <section class="experiment-setup" aria-label="Experimental conditions"><h4>Experimental conditions</h4><dl class="experiment-facts"><div><dt>Model</dt><dd>${esc(record.model)}</dd></div><div><dt>Intervention</dt><dd>${esc(record.intervention)}</dd></div></dl><dl class="experiment-exposure">${exposure(record,nav,review)}</dl></section>
            <section class="experiment-measurement" aria-label="Measurement and control"><h4>Measurement &amp; control</h4><dl class="experiment-facts"><div><dt>Design / assay</dt><dd>${esc(record.design)}</dd></div><div><dt>Endpoint</dt><dd>${esc(record.endpoint)}</dd></div><div><dt>Comparator</dt><dd>${esc(record.comparator)}</dd></div></dl></section>
          </div>
        </div>
        <div class="experiment-location">${!review?`<button class="conditions-button" data-verify="${esc(record.id)}">${icons.chevron} Review evidence</button>`:''}${review?`<button class="conditions-button" data-conditions="${esc(record.id)}" aria-controls="conditions-${esc(record.id)}" aria-expanded="${view.conditions.has(record.id)}">${icons.chevron} Experimental conditions</button>`:''}<div class="source-navigation">${record.view.page?`<button class="location-link evidence-source-button" data-evidence-page="${record.view.page}" data-location-label="${esc(record.view.label)}" title="View PDF page ${record.view.page}" aria-label="Go to source: PDF page ${record.view.page}">Go to source ${icons.link}</button>`:`<a class="location-link evidence-source-button" href="${esc(nav.url)}" target="_blank" rel="noopener" title="${esc(nav.title)}" aria-label="Go to source: ${esc(nav.title)}">Go to source ${icons.link}</a>`}${nav.figure?`<a class="location-link evidence-source-button" href="${esc(nav.figure.url)}" target="_blank" rel="noopener" title="Verified figure location · ${esc(nav.figure.label)}" aria-label="Go to Figure: ${esc(nav.figure.label)}">Go to Figure ${icons.link}</a>`:''}</div></div>
      </article>`;
    }
    function detailHtml(result,collection,view,number) {
      const source=bySource(collection,result.sourceId);
      const list=records(collection,source.id,view);
      const explained=view.matchExpanded.has(source.id);
      const matchControls=`<div class="publication-match">${matchBadge(result,true)}<button class="match-explain-toggle" data-match-source="${esc(source.id)}" aria-expanded="${explained}" aria-controls="match-${esc(source.id)}">Why this match?<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7 L10 13 L16 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>`;
      const matchDetails=`<div class="match-details" id="match-${esc(source.id)}" ${explained?'':'hidden'}><p>Curated demo · ${matchAssessment(result).weight}% of criterion weights assessed. ${esc(bundle.method.notice)}</p>${collection.mode==='audit'?`<p><strong>Source review question:</strong> ${esc(collection.query)}</p>`:''}<table><thead><tr><th>Criterion</th><th>Weight</th><th>Fit</th><th>Reason</th></tr></thead><tbody>${result.criteria.map(c=>`<tr><td>${esc(c.name)}</td><td>${c.weight}%</td><td>${c.score===null?'Unknown':Math.round(c.score*100)+'%'}</td><td>${esc(c.explanation)}${collection.mode==='audit'?`<small class="match-evidence-locator">${esc(c.evidence)}</small>`:''}</td></tr>`).join('')}</tbody></table><p class="review-basis"><strong>Review basis:</strong> ${esc(source.access)}</p></div>`;
      if(collection.mode==='audit') return `<section class="source-evidence-group audit-paper" id="source-evidence-${esc(source.id)}" aria-label="${esc(source.title)}">
        <header class="evidence-publication"><div class="publication-heading"><div class="publication-identity">
          <h2><span class="article-number">${String(number).padStart(2,'0')}.</span> ${esc(source.title)}</h2>
          <p class="publication-byline"><strong class="publication-authors">${esc(source.authors)}</strong><span>${source.year}</span><span class="publication-doi">DOI ${esc(source.doi)}</span><span>Selected full text</span></p>
        </div>${matchControls}</div>${matchDetails}</header>
        <div class="experiment-list">${list.map((record,index)=>recordHtml(record,collection,view,index)).join('')}</div>
      </section>`;
      return `<section class="source-evidence-group" id="source-evidence-${esc(source.id)}" aria-label="${esc(source.title)}">
        <header class="evidence-publication"><div class="publication-heading"><div class="publication-identity"><div class="publication-flags">${source.view.flags.map(flag=>`<span>${esc(flag)}</span>`).join('')}</div><h2><span class="article-number">${String(number).padStart(2,'0')}.</span> ${esc(source.title)}</h2><p class="publication-byline"><strong class="publication-authors">${esc(source.authors)}</strong><span>${source.year}</span><span class="publication-doi">DOI ${esc(source.doi)}</span></p><p class="publication-finding">${esc(source.view.finding)}</p></div><div class="publication-comparison"><h3>Compared with cSTAR</h3><dl>${list.map(record=>`<div><dt>${esc(record.view.name)}</dt><dd>${record.relation?`<strong>${esc(record.relation.scope)}</strong> · ${esc(record.relation.reason)}`:esc(record.comparison)}</dd></div>`).join('')}</dl></div>${matchControls}</div>
         ${matchDetails}
        </header><div class="experiment-list">${list.map((record,index)=>recordHtml(record,collection,view,index)).join('')}</div>
       </section>`;
    }
    let activeSlot=null;
    function render(slot) {
      activeSlot=slot;
      const collection=getCollection(slot),view=current(slot);
      const ordered=sourceOrder(slot).filter(r=>!r.reference && records(collection,r.sourceId,view).length);
      const found=ordered;
      const opened=ordered.filter(r=>view.expanded.has(r.sourceId));
      const recordCount=opened.reduce((sum,r)=>sum+records(collection,r.sourceId,view).length,0);
      const external=slot.results.filter(r=>!r.reference).length;
      return `<div class="results-header collection-header"><div class="collection-name"><h1>${esc(slot.name)}</h1><span class="collection-demo-label">${collection.mode==='audit'?'Source review · Demo':'Demo collection'}</span></div></div>
       <div class="evidence-layout"><div class="evidence-left-column" id="evidence-sources-panel"><aside class="panel evidence-sources" id="evidence-found-sources-panel" aria-labelledby="evidence-sources-heading"><div class="panel-heading"><h2 id="evidence-sources-heading">Sources</h2><span>${found.length} / ${external} ${collection.mode==='audit'?'reviewed':'found'}</span></div><div class="sources-tools"><label for="evidence-level-filter">Evidence level</label><select id="evidence-level-filter">${[['','All levels'],...Object.entries(levels)].map(([value,label])=>`<option value="${esc(value)}" ${view.level===value?'selected':''}>${esc(label)}</option>`).join('')}</select></div><div class="evidence-source-list scroll-area" tabindex="0" aria-label="Sources with match and evidence locations">${found.map((r,index)=>sourceHtml(r,collection,view,index)).join('')}</div><div class="sources-footnote">${collection.mode==='audit'?'Approx. Match = relevance to the BDNF review question. Values differ = reported conditions disagree. Two selected TrkB experiments; no new search.':'Approx. Match = relevance to this query.<br>Review basis and limitations are shown separately.'}</div></aside></div><div class="layout-splitter splitter-vertical evidence-splitter" data-evidence-resize role="separator" tabindex="0" aria-orientation="vertical" aria-label="Resize sources and evidence panels" aria-controls="evidence-sources-panel evidence-detail-panel" title="Drag to resize · double-click to reset"></div><section class="panel evidence-detail" id="evidence-detail-panel" aria-label="Evidence from expanded sources"><div class="panel-heading"><h2>${collection.mode==='audit'?'BDNF · Source discrepancies':'Source evidence'}</h2><span>${opened.length} ${opened.length===1?'source':'sources'} · ${recordCount} records</span></div><div class="evidence-detail-scroll scroll-area ${opened.length?'':'is-empty'}" tabindex="0" aria-label="Expanded source and experiment details">${opened.length?opened.map(result=>detailHtml(result,collection,view,found.indexOf(result)+1)).join(''):found.length?'<p class="evidence-empty">Expand a source to view its evidence.</p>':''}</div></section></div>`;
    }
    function refreshPreservingScroll() {
      const scrolls=['.evidence-source-list','.evidence-detail-scroll'].map(selector=>({selector,top:document.querySelector(selector)?.scrollTop||0}));
      rerender();
      scrolls.forEach(({selector,top})=>{const element=document.querySelector(selector);if(element)element.scrollTop=top;});
    }
    function handleClick(button,slot) {
      const collection=getCollection(slot);
      if(!collection)return false;
      const view=current(slot);
      if(button.dataset.verify){const record=collection.experiments.find(r=>r.id===button.dataset.verify);if(record)reviewRecord(record,bySource(collection,record.source));return true}
      if(button.dataset.conditions) {
        const id=button.dataset.conditions, el=document.getElementById('conditions-'+id);
        if (!el) return false;
        const show=el.hidden;
        if(show)view.conditions.add(id);else view.conditions.delete(id);
        el.hidden=!show;
        button.setAttribute('aria-expanded',String(show));
        if(show)button.closest('.experiment-record').scrollIntoView({block:'nearest'});
        return true;
      }
      if(button.dataset.matchSource){const id=button.dataset.matchSource;view.matchExpanded.has(id)?view.matchExpanded.delete(id):view.matchExpanded.add(id);refreshPreservingScroll();document.querySelector(`[data-match-source="${id}"]`)?.focus({preventScroll:true});return true;}
      if(button.dataset.evidenceSource){const id=button.dataset.evidenceSource;if(view.expanded.has(id))document.getElementById('source-evidence-'+id)?.scrollIntoView({block:'start'});return true;}
      if(button.dataset.sourceToggle){const id=button.dataset.sourceToggle;const opening=!view.expanded.has(id);opening?view.expanded.add(id):view.expanded.delete(id);view.recordId=null;refreshPreservingScroll();if(opening)document.getElementById('source-evidence-'+id)?.scrollIntoView({block:'start'});document.querySelector(`[data-source-toggle="${id}"]`)?.focus({preventScroll:true});return true;}
      if(button.dataset.evidenceRecord){const record=collection.experiments.find(r=>r.id===button.dataset.evidenceRecord);if(!record)return true;view.sourceId=record.source;view.recordId=record.id;view.expanded.add(record.source);refreshPreservingScroll();const el=document.getElementById('evidence-'+record.id);el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true});return true;}
      if(button.dataset.evidencePage){openSource({doc:'main',page:Number(button.dataset.evidencePage),label:button.dataset.locationLabel});return true;}
      return false;
    }
    function handleChange(element,slot) {
      if(element.id!=='evidence-level-filter'||!getCollection(slot))return false;
      const view=current(slot);view.level=element.value;view.recordId=null;rerender();document.getElementById('evidence-level-filter')?.focus();return true;
    }
    function markRecord(id) {
      if(!activeSlot || !getCollection(activeSlot)) return;
      current(activeSlot).recordId=id;
      document.querySelectorAll('.experiment-record').forEach(element=>element.classList.toggle('is-focused',element.id==='evidence-'+id));
      document.querySelectorAll('[data-record-branch]').forEach(element=>element.classList.toggle('is-active',element.dataset.recordBranch===id));
    }
    let drag=null;
    function resizeMetrics() {
      const element=document.querySelector('.evidence-layout');
      if(!element || innerWidth<=740)return null;
      const max=Math.min(600,element.getBoundingClientRect().width-8-320);
      return {element,min:220,max:Math.max(220,max)};
    }
    function refreshLayout() {
      const metrics=resizeMetrics();
      if(!metrics)return;
      const width=Math.min(metrics.max,Math.max(metrics.min,getLayout().evidenceSidebarWidth??310));
      metrics.element.style.setProperty('--evidence-column',width+'px');
      const handle=metrics.element.querySelector('[data-evidence-resize]');
      for(const [key,value] of Object.entries({'aria-valuenow':Math.round(width),'aria-valuemin':metrics.min,'aria-valuemax':Math.round(metrics.max),'aria-valuetext':Math.round(width)+' pixels'}))handle.setAttribute(key,value);
    }
    function setWidth(width) {setLayout({...getLayout(),evidenceSidebarWidth:width});refreshLayout();}
    function finishResize(cancel=false) {
      if(!drag)return;
      const previous=drag;drag=null;
      if(cancel)setWidth(previous.saved);
      else onCommit();
      previous.handle.classList.remove('is-dragging');
      document.body.classList.remove('resizing-columns');
      if(previous.handle.hasPointerCapture(previous.pointerId))previous.handle.releasePointerCapture(previous.pointerId);
    }
    document.addEventListener('pointerdown',event=>{
      const handle=event.target.closest('[data-evidence-resize]');
      if(handle){
        const metrics=resizeMetrics();if(!metrics||event.button!==0)return;
        event.preventDefault();handle.focus({preventScroll:true});
        drag={handle,pointerId:event.pointerId,start:event.clientX,width:document.querySelector('.evidence-sources').getBoundingClientRect().width,saved:getLayout().evidenceSidebarWidth,limits:metrics};
        handle.setPointerCapture(event.pointerId);handle.classList.add('is-dragging');document.body.classList.add('resizing-columns');return;
      }
      if(event.target.closest('#results-view'))markRecord(event.target.closest('.experiment-record')?.id.replace('evidence-','')||null);
    });
    document.addEventListener('focusin',event=>{const record=event.target.closest('.experiment-record');if(record)markRecord(record.id.replace('evidence-',''));});
    document.addEventListener('pointermove',event=>{if(drag&&event.pointerId===drag.pointerId)setWidth(Math.min(drag.limits.max,Math.max(drag.limits.min,drag.width+event.clientX-drag.start)));});
    document.addEventListener('pointerup',event=>{if(drag?.pointerId===event.pointerId)finishResize();});
    document.addEventListener('pointercancel',event=>{if(drag?.pointerId===event.pointerId)finishResize(true);});
    document.addEventListener('lostpointercapture',()=>finishResize());
    document.addEventListener('dblclick',event=>{if(event.target.closest('[data-evidence-resize]')){setWidth(null);onCommit();}});
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&drag){event.preventDefault();finishResize(true);return;}
      if(!event.target.matches('[data-evidence-resize]'))return;
      const metrics=resizeMetrics();if(!metrics||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const now=document.querySelector('.evidence-sources').getBoundingClientRect().width;
      const value=event.key==='Home'?metrics.min:event.key==='End'?metrics.max:now+(event.key==='ArrowRight'?1:-1)*(event.shiftKey?50:10);
      setWidth(Math.min(metrics.max,Math.max(metrics.min,value)));onCommit();
    });
    window.addEventListener('resize',()=>requestAnimationFrame(refreshLayout));
    window.addEventListener('blur',()=>finishResize(true));
    return {getCollection,render,handleClick,handleChange,refreshLayout,icons};
  }
  window.ResearchCollectionView={create,icons};
})();
