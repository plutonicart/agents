/* Separate Omics Agent workspace, curated study analyses, local document index.
   No live network query, external API, matrix calculation or AI inference. */
(() => {
  'use strict';
  const O = window.OMICS_DEMO;
  const P = window.OMICS_PRESENTATION;
  const S = window.CSTARSourceScope;
  const SourceSettings=window.CSTARSourceSettings;
  const TaskUI=window.ResearchSlotChooser;
  const $ = id => document.getElementById(id);
  const esc = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = x => String(x??'').normalize('NFKC').toLowerCase().replace(/[-–—]/g,'-');
  const docNames = {main:'Nature 2022',supp:'Supplement',review:'Opinion 2023'};
  const docData = new Map(window.RESEARCH_DATA.documents.map(x=>[x.id,x]));
  // Copy the original scientific cards rather than modifying the Research state.
  const cards = new Map([...window.RESEARCH_DATA.objects.filter(x=>!x.origin),...P.evidenceCards].map(x=>[x.id,x]));
  const analysisPolicy = window.CSTAR_DOCUMENT_ANALYSIS_POLICY;
  const datasets = new Map(O.datasets.map(x=>[x.id,x]));
  const analyses = new Map(O.analyses.map(x=>[x.id,x]));
  // Illustrative, static tasks only. They are never executed or saved as results.
  const omicsDemoRuns=Object.freeze([
    Object.freeze({id:'akt-phosphoproteomics',name:'AKT inhibitors · phosphoproteomics',progress:68}),
    Object.freeze({id:'tgfb-single-cell',name:'TGFβ / EMT · single-cell transcriptomics',progress:34}),
  ]);

  const canonicalTerm=tag=>tag==='Single-cell RNA sequencing'?'Single-cell transcriptomics':tag==='Spatial omics'?'Spatial transcriptomics & proteomics':tag;
  const knownTags=new Set(P.groups.flatMap(g=>g.items.map(o=>typeof o==='string'?cards.get(o)?.title:o.tag).filter(Boolean)));
  const canonicalTags=tags=>[...new Set(tags.map(canonicalTerm).filter(t=>knownTags.has(t)))];
  const key = 'cstar-omics-agent-web-v1';
  const defaultState = () => ({type:'all',stages:[],tags:[],sourceSelection:S.defaults(),manual:null,report:null,searches:[],deletedAnalyses:[],runStates:{},log:[],collapsed:{steps:true,objects:true},layout:window.ResearchWorkspaceLayout.defaults(),expanded:[],focus:null});
  let state = defaultState(), mode='research', editing=false, editDraft='', busy=false;
  let added=[], excluded=new Set(), pendingSearch=null, localSerial=0;
  let needsFileReanalysis=false;
  window.OMICS_AGENT=Object.freeze({
    getDocumentAnalysisRequest(){return window.CSTAR_makeDocumentAnalysisRequest("omics",[...docData.values()].filter(d=>!excluded.has(d.id)),[...added]);},
    getSearchRequest(){
      const r=report();
      return makeOmicsRequest(r?{question:r.question,tags:r.tags||[],stages:r.stages||[],sourceSelection:r.sourceSelection||null}:{
        question:selectedPrompt(),tags:state.tags,stages:state.stages,sourceSelection:S.snapshot(state.sourceSelection)},r&&analyses.has(r.id)?r.id:null);
    },
    getPilotRequest(scenarioId){
      const scenario=window.CSTARPilotSearch.list('omics').find(s=>s.id===scenarioId);
      return window.CSTARPilotSearch.build({mode:'omics',scenarioId,query:scenario?.query,selected:scenario?.selected,stages:scenario?.stages,
        scope:S.snapshot(state.sourceSelection),documentIds:[...docData.keys()].filter(id=>!excluded.has(id))});
    }
  });
  function makeOmicsRequest(r,scenarioId=null){
    return {format:'cstar-omics-request-v1',query:r.question,tags:[...r.tags],stages:[...r.stages],
      sourceSelection:r.sourceSelection,sourceInstruction:S.instruction(r.sourceSelection,'omics'),policy:O.policy,coverage:'Curated catalog only; no live search',
      pilotInstruction:'For a first live pilot, pilotSearch is mandatory. General discovery rules do not broaden it; execute only with verified backend and approved cost.',
      pilotSearch:window.CSTARPilotSearch.build({mode:'omics',scenarioId,query:r.question,selected:r.tags,stages:r.stages,
        scope:S.snapshot(state.sourceSelection),documentIds:[...docData.keys()].filter(id=>!excluded.has(id))})};
  }
  try {
    const saved=JSON.parse(localStorage.getItem(key)||'null');
    if(saved && typeof saved==='object'){
      state.collapsed={steps:saved.collapsed?.steps!==false,objects:saved.collapsed?.objects!==false};
      state.layout=window.ResearchWorkspaceLayout.normalize(saved.layout);
      state.expanded=Array.isArray(saved.expanded)?saved.expanded.filter(id=>P.stages.some(x=>x.id===id)):[];
      state.type=P.groups.some(x=>x.id===saved.type)?saved.type:'all';
      state.stages=Array.isArray(saved.stages)?saved.stages.filter(x=>P.stages.some(y=>y.id===x)):[];
      const migrated=S.migrate(saved.sourceSelection,Array.isArray(saved.tags)?saved.tags.filter(x=>typeof x==='string').slice(0,60):[]);
      state.tags=canonicalTags(migrated.tags);
      state.sourceSelection=migrated.selection;
      state.manual=typeof saved.manual==='string'?saved.manual.slice(0,20000):null;
      state.searches=Array.isArray(saved.searches)?saved.searches.filter(x=>x&&typeof x.id==='string'&&typeof x.name==='string'&&typeof x.question==='string'&&Array.isArray(x.datasets)).slice(0,30).map(x=>({...x,datasets:x.datasets.filter(id=>datasets.has(id)),tags:Array.isArray(x.tags)?x.tags.filter(t=>typeof t==='string'):[]})):[];
      state.deletedAnalyses=Array.isArray(saved.deletedAnalyses)?[...new Set(saved.deletedAnalyses.filter(id=>analyses.has(id)))]:[];
      state.runStates=TaskUI.normalizeRunStates(saved.runStates,omicsDemoRuns);
      state.report=(analyses.has(saved.report)&&!state.deletedAnalyses.includes(saved.report))||state.searches.some(x=>x.id===saved.report)?saved.report:null;
      state.log=Array.isArray(saved.log)?saved.log.filter(x=>x&&typeof x.text==='string').slice(0,25):[];
    }
  } catch {}
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
  const availableAnalysis=id=>analyses.has(id)&&!state.deletedAnalyses.includes(id);
  const report=()=>(availableAnalysis(state.report)?analyses.get(state.report):null)||state.searches.find(x=>x.id===state.report)||null;
  const reportRefs=refs=>(refs||[]).map(([doc,page,label])=>source(doc,page,label)).join('');
  function source(doc,page,label){
    return '<button class="omics-source" type="button" data-hit="'+esc(doc+':'+page)+'" title="Open the original PDF page">'+esc(label||docNames[doc])+' · p. '+esc(page)+' ↗</button>';
  }
  function exportFile(value,name){
    const url=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function log(text){state.log=[{date:new Date().toISOString(),text},...state.log].slice(0,25);persist();}
  function showDialog(title,html){
    $('omics-dialog-title').textContent=title;$('omics-dialog-body').innerHTML=html;
    $('omics-dialog-body').scrollTop=0;
    if(!$('omics-dialog').open)$('omics-dialog').showModal();
  }
  function closeDialog(){if($('omics-dialog').open)$('omics-dialog').close();}
  function openSourceSettings(){
    SourceSettings.open('omics',state.sourceSelection,value=>{
      state.sourceSelection=value;persist();renderQuery();
    },$('omics-source-scope-button'));
  }

  const stageMap=new Map(P.stages.map(x=>[x.id,x]));
  const stageMeta={
    context:['Context','blue',['models','pathways']],
    modality:['Data','cyan',['modality','measurement']],
    perturbation:['Experiment','orange',['perturbation','quality']],
    processing:['Method','green',['measurement','processing','metrics','reagents']],
    availability:['Resource','cyan',[]],
    quality:['Validation','green',['quality','processing','metrics','reagents']]
  };
  let omicsLayout;
  const plus='<svg class="selection-plus" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-linecap="butt" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 5H10M5 0V10" vector-effect="non-scaling-stroke"/></svg>';
  const check='<span class="selection-checkmark" aria-hidden="true"></span>';
  const chevron=open=>'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="'+(open?'M4 13 10 7 16 13':'M4 7 10 13 16 7')+'"/></svg>';
  const chip=(label,id,kind)=>'<span class="tag"><button data-omics-reveal-'+kind+'="'+esc(id)+'" title="Show source card">'+esc(label)+'</button><button class="tag-remove" data-omics-'+kind+'="'+esc(id)+'" aria-label="Remove '+esc(label)+' from query"><span class="tag-remove-mark" aria-hidden="true"></span></button></span>';

  function selectedPrompt(){
    if(state.manual!==null)return state.manual;
    if(!state.tags.length&&!state.stages.length)return '';
    const selected=state.stages.map(id=>stageMap.get(id)?.query).filter(Boolean);
    const grouped=groupsWithSaved().map(g=>({title:g.title,tags:g.items.map(o=>o.tag).filter(t=>state.tags.includes(t))})).filter(g=>g.tags.length);
    const target=grouped.map(g=>g.title+': '+g.tags.join(', ')).join('; ');
    return 'Find and analyze experimental omics evidence'+(state.tags.length?' for the selected search parameters: '+target:' from the available sources')+'. '+(state.tags.length?'Interpret terms according to their roles; use methods, metrics and experimental conditions as comparability criteria, not biological entities. ':'') + (selected.length?selected.join(' '):'Extract biological context, measurement, experimental design, findings, sources and data availability.')+' Distinguish measured, author-derived, inferred and modeled results; compare compatible conditions only. Cite original sources and report unknowns.';
  }
  function renderQuery(){
    SourceSettings.updateButton('omics',state.sourceSelection);
    $('omics-tags').innerHTML=[...state.stages.map(id=>chip(stageMap.get(id).title,id,'stage')),...state.tags.map(tag=>chip(tag,tag,'tag'))].join('')||window.ResearchWorkspaceLayout.queryComposer.emptyHint;
    $('omics-clear-tags').hidden=!state.stages.length&&!state.tags.length;
    $('omics-prompt').placeholder=window.ResearchWorkspaceLayout.queryComposer.placeholder;
    $('omics-prompt').value=editing?editDraft:selectedPrompt();
    $('omics-prompt').readOnly=!editing;
    $('omics-edit-actions').hidden=!editing;
    $('omics-edit-prompt').hidden=editing;
    const searchReady=!editing&&!!selectedPrompt().trim();
    $('omics-find').disabled=!searchReady;
    $('omics-find').classList.toggle('is-ready',searchReady);
    renderSelectionLists();omicsLayout?.scheduleRefresh();
  }
  function permitQueryChange(){
    if(editing){showDialog('Save or cancel the prompt','<p>Complete the current prompt edit before changing selected terms.</p>');return false;}
    if(state.manual!==null&&!confirm('Changing selected stages or terms will reset your manually edited Omics prompt. Continue?'))return false;
    state.manual=null;return true;
  }
  function changeTag(value){
    value=canonicalTerm(value);
    if(S.sourceIdForTag(value)){openSourceSettings();return;}
    if(!knownTags.has(value))return;
    if(!permitQueryChange())return;
    state.tags=state.tags.includes(value)?state.tags.filter(x=>x!==value):[...state.tags,value];
    persist();renderWorkspace();
  }
  function changeStage(id){
    if(!stageMap.has(id)||!permitQueryChange())return;
    state.stages=state.stages.includes(id)?state.stages.filter(x=>x!==id):P.stages.filter(x=>x.id===id||state.stages.includes(x.id)).map(x=>x.id);
    persist();renderWorkspace();
  }
  function groupItem(item){
    if(typeof item==='string'){const c=cards.get(item);return c?{tag:c.title,label:c.title,ref:item}:null;}
    return {...item,label:item.label||item.tag};
  }
  function groupsWithSaved(){
    return P.groups.map(g=>({...g,items:g.items.map(groupItem).filter(o=>o&&o.ref&&cards.get(o.ref)?.refs?.length)})).filter(g=>g.items.length);
  }
  function stageRelated(id){
    if(state.focus?.kind==='stage')return state.focus.id===id;
    if(state.focus?.kind==='tag')return groupsWithSaved().some(g=>stageMeta[id][2].includes(g.id)&&g.items.some(o=>o.tag===state.focus.id));
    return false;
  }
  function renderSelectionLists(){
    const groups=groupsWithSaved();
    const stageGroups=P.stages.filter(s=>state.stages.includes(s.id)).map(s=>({title:stageMeta[s.id][0],color:stageMeta[s.id][1],members:[{id:s.id,label:s.title}],kind:'stage'}));
    const seen=new Set();
    const objectGroups=groups.map(g=>({title:g.title,color:'blue',kind:'tag',members:g.items.filter(o=>{if(!state.tags.includes(o.tag)||seen.has(o.tag))return false;seen.add(o.tag);return true;}).map(o=>({id:o.tag,label:o.label}))})).filter(g=>g.members.length);
    for(const [side,sections] of [['steps',stageGroups],['objects',objectGroups]]){
      const container=$('omics-selection-tree-'+side);
      const closed=new Set([...container.querySelectorAll('details:not([open])')].map(e=>e.dataset.group));
      const top=container.scrollTop||0;
      container.innerHTML=sections.map(g=>'<details class="selection-group" data-group="'+esc(g.title)+'" '+(closed.has(g.title)?'':'open')+'><summary><span class="selection-group-marker" data-color="'+g.color+'"></span><span>'+esc(g.title)+'</span><span class="selection-group-count">('+g.members.length+')</span></summary><ul>'+g.members.map(o=>{
        const active=state.focus?.kind===g.kind&&state.focus.id===o.id;
        return '<li class="selection-tree-item '+(active?'active':'')+'"><button class="selection-item-reveal" data-omics-reveal-'+g.kind+'="'+esc(o.id)+'" aria-pressed="'+active+'">'+esc(o.label)+'</button><button class="selection-item-remove" data-omics-'+g.kind+'="'+esc(o.id)+'" aria-label="Remove '+esc(o.label)+' from query">×</button></li>';
      }).join('')+'</ul></details>').join('')||'<p class="selection-empty">Use + on a card to add it here.</p>';
      container.scrollTop=top;
      const count=side==='steps'?state.stages.length:state.tags.length,collapsed=state.collapsed[side],panel=$('omics-selection-sidebar-'+side);
      $('omics-selection-count-'+side).textContent=String(count);
      $('omics-selection-rail-count-'+side).textContent=String(count);
      panel.classList.toggle('collapsed',collapsed);
      $('omics-workspace-layout').classList.toggle(side+'-collapsed',collapsed);
      panel.querySelector('.selection-sidebar-heading').hidden=collapsed;
      $('omics-selection-body-'+side).hidden=collapsed;
      panel.querySelector('.sidebar-expand').hidden=!collapsed;
      panel.querySelector('.sidebar-toggle').setAttribute('aria-expanded',String(!collapsed));
    }
  }
  function toggleSidebar(side){
    if(!(side in state.collapsed))return;
    state.collapsed[side]=!state.collapsed[side];persist();renderSelectionLists();omicsLayout?.refresh();
    $('omics-selection-sidebar-'+side).querySelector(state.collapsed[side]?'.sidebar-expand':'.sidebar-toggle')?.focus({preventScroll:true});
  }
  function focusStage(id,reveal=false){
    if(!stageMap.has(id))return;
    state.focus={kind:'stage',id};
    if(state.type!=='all'&&!stageMeta[id][2].includes(state.type))state.type='all';
    // Keep workflow card DOM nodes stable between the two native clicks.
    // Replacing the first click target prevents Chrome from delivering dblclick.
    renderWorkspace(true);
    if(reveal){const el=$('omics-workflow-list').querySelector('.card-main[data-omics-focus-stage="'+CSS.escape(id)+'"]');el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true});}
  }
  function focusTag(id){
    id=canonicalTerm(id);
    state.focus={kind:'tag',id};state.type='all';renderWorkspace();
    const el=$('omics-object-groups').querySelector('[data-omics-tag="'+CSS.escape(id)+'"]');el?.scrollIntoView({block:'nearest'});el?.focus({preventScroll:true});
  }
  function toggleStageExpansion(id){
    if(!stageMap.has(id))return;
    const open=!state.expanded.includes(id);
    state.expanded=open?[...state.expanded,id]:state.expanded.filter(x=>x!==id);
    const button=$('omics-workflow-list').querySelector('[data-omics-expand-stage="'+CSS.escape(id)+'"]');
    const detail=$('omics-stage-detail-'+id);
    if(button&&detail){
      detail.hidden=!open;
      button.innerHTML=chevron(open);
      button.setAttribute('aria-expanded',String(open));
      button.setAttribute('aria-label',(open?'Collapse ':'Expand ')+stageMap.get(id).title);
      button.focus({preventScroll:true});
    }else renderWorkspace();
    persist();omicsLayout?.scheduleRefresh();
  }
  function renderWorkspace(keepWorkflow=false){
    const stageList=$('omics-workflow-list'),objectList=$('omics-object-groups');
    const stageTop=stageList.scrollTop||0,objectTop=objectList.scrollTop||0;
    const active=document.activeElement,activeStage=active?.dataset?.omicsStage,activeTag=active?.dataset?.omicsTag;
    const activeExpand=active?.dataset?.omicsExpandStage,activeFocus=active?.dataset?.omicsFocusStage;
    if(!keepWorkflow)stageList.innerHTML=P.stages.map(s=>{
      const on=state.stages.includes(s.id),open=state.expanded.includes(s.id),focused=stageRelated(s.id),[label,color,related]=stageMeta[s.id];
      return '<article class="card '+(on?'in-query ':'')+(focused?'related':'')+'" data-omics-stage-card="'+esc(s.id)+'"><button type="button" class="workflow-node" data-omics-focus-stage="'+esc(s.id)+'" aria-pressed="'+(state.focus?.kind==='stage'&&state.focus.id===s.id)+'" aria-label="Highlight '+esc(s.title)+' and related objects" title="Highlight related objects"></button><div class="card-header"><button class="card-main" data-omics-focus-stage="'+esc(s.id)+'" aria-pressed="'+(state.focus?.kind==='stage'&&state.focus.id===s.id)+'"><span class="badge" data-color="'+color+'">'+label+'</span><span class="card-title">'+esc(s.title)+'</span><span class="card-summary">'+esc(s.description)+'</span></button><div class="card-actions"><button class="icon-button" data-omics-expand-stage="'+esc(s.id)+'" aria-expanded="'+open+'" aria-controls="omics-stage-detail-'+esc(s.id)+'" aria-label="'+(open?'Collapse ':'Expand ')+esc(s.title)+'">'+chevron(open)+'</button><button class="icon-button '+(on?'selected':'')+'" data-omics-stage="'+esc(s.id)+'" aria-pressed="'+on+'" aria-label="'+(on?'Remove ':'Add ')+esc(s.title)+(on?' from':' to')+' query">'+(on?check:plus)+'</button></div></div><div class="card-detail" id="omics-stage-detail-'+esc(s.id)+'" '+(open?'':'hidden')+'><p>'+esc(s.query)+'</p><span class="output-label">Related search parameters</span><p>'+esc(P.groups.filter(g=>related.includes(g.id)).map(g=>g.title).join(' · ')||'Configure repository scope in Data sources, beside Edit prompt.')+'</p></div></article>';
    }).join('');
    else {
      stageList.querySelectorAll('[data-omics-stage-card]').forEach(card=>card.classList.toggle('related',stageRelated(card.dataset.omicsStageCard)));
      stageList.querySelectorAll('[data-omics-focus-stage]').forEach(button=>button.setAttribute('aria-pressed',String(state.focus?.kind==='stage'&&state.focus.id===button.dataset.omicsFocusStage)));
    }
    const filter=$('omics-kind-filter'),groups=groupsWithSaved();
    const sectionIds=new Set(P.groupSections.flatMap(s=>s.groups));
    const extraGroups=groups.filter(g=>!sectionIds.has(g.id));
    const option=g=>'<option value="'+esc(g.id)+'">'+esc(g.title)+'</option>';
    const options='<option value="all">All types</option>'+P.groupSections.map(s=>'<optgroup label="'+esc(s.title)+'">'+groups.filter(g=>s.groups.includes(g.id)).map(option).join('')+'</optgroup>').join('')+extraGroups.map(option).join('');
    if(filter.dataset.groupSignature!==groups.map(g=>g.id).join('|')){filter.innerHTML=options;filter.dataset.groupSignature=groups.map(g=>g.id).join('|');}
    if(!groups.some(x=>x.id===state.type))state.type='all';
    filter.value=state.type;
    const visible=groups.filter(g=>state.type==='all'||g.id===state.type);
    $('omics-objects-count').textContent=visible.reduce((n,g)=>n+g.items.length,0)+' terms';
    const renderGroup=g=>'<section class="omics-object-group" data-catalog-group="'+esc(g.id)+'"><h4>'+esc(g.title)+'</h4><div class="omics-object-grid">'+g.items.map(o=>{
        const on=state.tags.includes(o.tag),related=state.focus?.kind==='stage'?stageMeta[state.focus.id][2].includes(g.id):state.focus?.kind==='tag'&&state.focus.id===o.tag;
        return '<div class="omics-choice '+(on?'is-selected ':'')+(related?'related':'')+'"><button class="omics-choice-button" data-omics-tag="'+esc(o.tag)+'" aria-pressed="'+on+'" title="'+esc((on?'Remove ':'Add ')+o.tag)+'"><span class="omics-check-circle" aria-hidden="true">'+(on?'✓':'+')+'</span><span class="omics-choice-label">'+esc(o.label)+(cards.get(o.ref)?.sourceRole==='discussed'?'<small class="omics-role-note">Discussed</small>':'')+'</span></button>'+(o.ref?'<button class="omics-object-info" data-omics-object="'+esc(o.ref)+'" data-omics-object-tag="'+esc(o.tag)+'" title="View object details" aria-label="'+esc('Details: '+o.label)+'">ⓘ</button>':'')+'</div>';
      }).join('')+'</div></section>';
    objectList.innerHTML=P.groupSections.map(s=>{
      const sectionGroups=visible.filter(g=>s.groups.includes(g.id));
      return sectionGroups.length?'<section class="omics-catalog-section" aria-label="'+esc(s.title)+'"><h3 class="omics-catalog-heading">'+esc(s.title)+'</h3>'+sectionGroups.map(renderGroup).join('')+'</section>':'';
    }).join('')+extraGroups.filter(g=>visible.includes(g)).map(renderGroup).join('');
    stageList.scrollTop=stageTop;objectList.scrollTop=objectTop;
    if(activeExpand!==undefined)stageList.querySelector('[data-omics-expand-stage="'+CSS.escape(activeExpand)+'"]')?.focus({preventScroll:true});
    else if(activeFocus!==undefined)stageList.querySelector((active.classList.contains('workflow-node')?'.workflow-node':'.card-main')+'[data-omics-focus-stage="'+CSS.escape(activeFocus)+'"]')?.focus({preventScroll:true});
    else if(activeStage!==undefined)stageList.querySelector('[data-omics-stage="'+CSS.escape(activeStage)+'"]')?.focus({preventScroll:true});
    else if(activeTag!==undefined)objectList.querySelector('[data-omics-tag="'+CSS.escape(activeTag)+'"]')?.focus({preventScroll:true});
    renderQuery();
  }
  function assessment(d,r=report()){
    const a=r?.assessments?.[d.id];if(!a)return null;
    const weight=O.criteria.reduce((s,c,i)=>s+(a[i]?.value==null?0:c.weight),0);
    const total=O.criteria.reduce((s,c,i)=>s+(a[i]?.value==null?0:c.weight*a[i].value),0);
    let value=null;
    if(weight>=75&&a[0]?.value!=null&&a[2]?.value!=null)value=Math.round(total/weight*100);
    return {value,weight,criteria:O.criteria.map((c,i)=>({...c,...a[i]}))};
  }
  function matchChip(d,r){
    const a=assessment(d,r);
    if(!a)return '';
    return '<span class="omics-match" title="Provisional document-level context Match; not proof of data availability"><strong>'+(a.value===null?'—':a.value+'%')+'</strong><small>Context match</small></span>';
  }
  function datasetDialog(id,fromScan=false){
    const d=datasets.get(id);if(!d)return;
    const r=report(),a=assessment(d,r);
    const score=a?'<section class="omics-review-block"><div class="omics-detail-row"><h3>Dataset Match</h3>'+matchChip(d,r)+'</div><p class="omics-subtle">'+a.weight+'% assessed weight. Provisional context fit; technical suitability remains unverified.</p><div class="omics-match-table">'+a.criteria.map(c=>'<div class="omics-criterion"><div><strong>'+esc(c.label)+'</strong> <span class="omics-subtle">'+c.weight+'%</span></div><span class="'+(c.value==null?'omics-unknown':c.value===1?'omics-positive':'omics-partial')+'">'+(c.value==null?'Not verified':c.value===1?'Direct':c.value===0.5?'Partial':'No match')+'</span><p>'+esc(c.reason)+(c.doc?' '+source(c.doc,c.page,'Evidence'):'')+'</p></div>').join('')+'</div></section>':'';
    const fields=d.fields.map(([label,value,doc,page])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(value)+'<div>'+source(doc,page,docNames[doc])+'</div></td></tr>').join('');
    const findings=d.findings.map(f=>'<article class="omics-finding"><strong>'+esc(f.label)+'</strong><p>'+esc(f.text)+'</p>'+source(f.doc,f.page,docNames[f.doc])+'</article>').join('');
    const related=d.related.map(id=>cards.get(id)).filter(Boolean).map(c=>'<div class="omics-related"><button class="omics-linked-object" data-omics-object="'+esc(c.id)+'">'+esc(c.title)+'</button></div>').join('');
    showDialog('Dataset passport · '+d.title,'<div class="omics-detail-title"><div class="omics-repository">'+esc(d.repository)+(d.accession?' · '+esc(d.accession):'')+'</div><p>'+esc(d.summary)+'</p><div class="omics-inline-actions">'+(d.url?'<a class="secondary" href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer" title="Reported repository; availability not independently verified">Repository ↗</a>':'')+'<button class="secondary" data-omics-export-dataset="'+esc(d.id)+'">Export passport</button>'+(fromScan?'<button class="secondary" id="omics-back-scan">Back to search review</button>':'')+'</div></div>'+
      '<section class="omics-review-block"><h3>Dataset passport</h3><table class="omics-passport"><tbody>'+fields+'</tbody></table></section>'+
      '<section class="omics-review-block"><h3>Evidence &amp; reported findings</h3>'+findings+'</section>'+score+
      '<section class="omics-review-block"><h3>Data gaps &amp; limits</h3><ul class="omics-gaps">'+d.gaps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></section>'+
      '<section class="omics-review-block"><h3>Linked scientific objects</h3><div class="omics-related-list">'+related+'</div></section>'+
      '<section class="omics-review-block"><h3>Source locations</h3><div class="omics-refs">'+reportRefs(d.refs)+'</div></section>');
  }
  const glyphs={
    overview:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h6"/>',
    biology:'<path d="M6 3c0 8 12 10 12 18M18 3C18 11 6 13 6 21M8 6h8M8 18h8M9 10h6M9 14h6"/>',
    design:'<path d="M9 3h6M10 3v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
    processing:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    findings:'<path d="M4 20h16M6 17v-6h3v6M11 17V5h3v12M16 17V9h3v8"/>',
    compare:'<path d="m3 7 9-5 9 5-9 5-9-5Zm0 5 9 5 9-5M3 17l9 5 9-5"/>',
    limits:'<path d="m12 3 10 18H2L12 3ZM12 9v5M12 17v.5"/>',
    resources:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    document:'<path d="M5 2h9l5 5v15H5V2ZM14 2v6h5M8 12h8M8 16h8"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>'
  };
  function icon(name,cls=''){return '<svg class="omics-icon '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(glyphs[name]||glyphs.overview)+'</svg>';}
  function refsHtml(refs){return '<div class="omics-inline-refs">'+(refs||[]).map(([doc,page,label])=>source(doc,page,label||docNames[doc])).join('')+'</div>';}
  function block(title,html,extra=''){return '<section class="omics-report-block '+extra+'"><h3>'+esc(title)+'</h3><div class="omics-report-block-body">'+html+'</div></section>';}
  function contextTable(rows){
    return '<table class="omics-report-table omics-context-table"><tbody>'+rows.map(([label,value,refs])=>'<tr><th scope="row">'+esc(label)+'</th><td>'+esc(value)+'</td><td class="omics-evidence-cell">'+refsHtml(refs)+'</td></tr>').join('')+'</tbody></table>';
  }
  function findingsTable(items){
    return '<div class="omics-report-findings">'+items.map((f,i)=>'<article class="omics-report-finding"><div class="omics-finding-name"><span class="omics-finding-index">'+(i+1)+'</span><div><strong>'+esc(f.title)+'</strong><span class="omics-finding-kind">'+esc(f.kind)+'</span></div></div><div class="omics-finding-text">'+esc(f.text)+'</div><div class="omics-finding-links">'+refsHtml(f.refs)+'</div></article>').join('')+'</div>';
  }
  function comparisonTable(c){
    return '<table class="omics-report-table omics-comparison-table"><thead><tr><th scope="col">Criterion</th>'+c.columns.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'<th scope="col">Evidence</th></tr></thead><tbody>'+c.rows.map(([heading,...rest])=>{const refs=rest.pop();return '<tr><th scope="row">'+esc(heading)+'</th>'+rest.map(x=>'<td>'+esc(x)+'</td>').join('')+'<td class="omics-evidence-cell">'+refsHtml(refs)+'</td></tr>';}).join('')+'</tbody></table>';
  }
  function allReferences(r){
    const byDoc=new Map();
    const add=(doc,page,label)=>{if(!docData.has(doc)||!Number.isInteger(page))return;let g=byDoc.get(doc);if(!g){g=new Map();byDoc.set(doc,g);}if(!g.has(page))g.set(page,new Set());if(label)g.get(page).add(label);};
    for(const [doc,page,label] of r.refs||[])add(doc,page,label);
    for(const id of r.datasets){const d=datasets.get(id);if(!d)continue;for(const [doc,page,label] of d.refs)add(doc,page,label);for(const [label,,doc,page] of d.fields)add(doc,page,label);for(const f of d.findings)add(f.doc,f.page,f.label);}
    const p=P.reports[r.id];
    if(p){for(const [doc,page,label] of p.keyRefs)add(doc,page,label||'Key conclusion');for(const [heading, , refs] of p.context)for(const [doc,page,label] of refs)add(doc,page,label||heading);for(const f of p.highlights)for(const [doc,page,label] of f.refs)add(doc,page,label||f.title);for(const row of p.comparison.rows)for(const [doc,page,label] of row.at(-1))add(doc,page,label||row[0]);}
    return [...byDoc].sort((a,b)=>['main','supp','review'].indexOf(a[0])-['main','supp','review'].indexOf(b[0]));
  }
  function datasetShort(d){return d.accession?d.repository+' · '+d.accession:d.id==='rppa-trk'?'RPPA · author-reported':d.id==='sander-rppa'?'Sander Lab · Perturbation Biology':d.repository;}
  function resourceContent(r){
    const docs=allReferences(r),list=r.datasets.map(id=>datasets.get(id)).filter(Boolean);
    return block('Publications',docs.length?docs.map(([doc,pages])=>'<article class="omics-resource-card"><h4>'+icon('document')+' '+esc(docData.get(doc).title)+' <span class="omics-subtle">· '+esc(docNames[doc])+'</span></h4><div class="omics-resource-pages">'+[...pages].sort((a,b)=>a[0]-b[0]).map(([page,labels])=>'<div class="omics-resource-page">'+source(doc,page,'Open source')+'<span>'+esc([...labels].join('; ')||'Original source')+'</span></div>').join('')+'</div></article>').join(''):'<p>No source records in this scan.</p>')+
      block('Datasets',(list.length?list.map(d=>'<article class="omics-resource-card"><h4>'+icon('resources')+' '+esc(datasetShort(d))+'</h4><strong>'+esc(d.title)+'</strong><p>'+esc(d.summary)+'</p><div class="omics-inline-actions"><button class="secondary" data-omics-open-dataset="'+esc(d.id)+'">Dataset passport</button>'+(d.url?'<a class="secondary" href="'+esc(d.url)+'" target="_blank" rel="noopener noreferrer">Repository ↗</a>':'')+'</div></article>').join(''):'<p>No matching records.</p>')+'<p class="omics-subtle">Data availability not verified.</p>');
  }
  let reportSection='overview',renderedReport=null;
  function renderAnalysisNav(r){
    const curated=!!P.reports[r.id];
    const sections=[...(curated?P.sections:P.sections.slice(0,1)),{id:'sources',title:'Data & sources',icon:'resources'}];
    $('omics-analysis-sections').innerHTML=sections.map(s=>'<button class="omics-analysis-nav-row" data-omics-section="'+esc(s.id)+'" aria-current="'+(s.id===reportSection?'page':'false')+'">'+icon(s.icon)+'<span>'+esc(s.id==='comparison'&&r.id==='melanoma-rppa'?'Measured vs modeled':s.title)+'</span></button>').join('');
  }
  function datasetFieldSections(list,selector){
    return list.map(d=>block(d.method,contextTable(d.fields.filter(selector).map(([label,value,doc,page])=>[label,value,[[doc,page]]])))).join('');
  }
  function overviewHtml(r,p){
    return '<div class="omics-overview-question"><strong>Research question:</strong><span>'+esc(p.question)+'</span></div><div class="omics-overview-conclusion"><strong>Key conclusion:</strong><div>'+esc(p.key)+refsHtml(p.keyRefs)+'</div></div>'+
      block('Experimental context',contextTable(p.context))+
      block('Reported findings',findingsTable(p.highlights))+
      block(p.comparison.title,comparisonTable(p.comparison))+
      block('Limitations','<ul class="omics-report-limits">'+p.limits.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
  }
  function localScanHtml(r){
    return '<div class="omics-overview-question"><strong>Search request:</strong><span>'+esc(r.question)+'</span></div><div class="omics-overview-conclusion"><strong>Search coverage:</strong><span>Source scope: '+esc(S.describe(r.sourceSelection))+'; local scan of the curated dataset catalog only. No external repository search, semantic AI analysis, or new measurements were performed.</span></div>'+
      block('Candidate evidence',r.datasets.length?r.datasets.map(id=>datasets.get(id)).filter(Boolean).map(d=>'<article class="omics-local-result"><div><h4>'+esc(d.title)+'</h4><p>'+esc(d.summary)+'</p><p class="omics-subtle">'+esc(d.method)+' · '+esc(d.models.join(', '))+'</p>'+refsHtml(d.refs)+'<button class="secondary" data-omics-open-dataset="'+esc(d.id)+'">Review dataset passport</button></div></article>').join(''):'<p>No curated records matched. This does not imply absence of studies elsewhere.</p>')+
      block('Limitations','<p>These are candidate records, not a new scientific synthesis. Their suitability and file availability remain to be verified.</p>');
  }
  function renderAnalysis(){
    const r=report();if(!r)return;
    const p=P.reports[r.id],list=r.datasets.map(id=>datasets.get(id)).filter(Boolean);
    if(renderedReport!==r.id){reportSection='overview';renderAnalysisNav(r);renderedReport=r.id;}
    $('omics-report-title').textContent=r.name;
    $('omics-report-status').textContent=p?'Curated analysis':'Local catalog scan';
    $('omics-analysis-sections').querySelectorAll('[data-omics-section]').forEach(b=>b.setAttribute('aria-current',b.dataset.omicsSection===reportSection?'page':'false'));
    let html='';
    $('omics-analysis-results-heading').textContent=reportSection==='sources'?'Data & sources':'Analysis results';
    if(reportSection==='sources')html=resourceContent(r);
    else if(!p)html=localScanHtml(r);
    else switch(reportSection){
      case 'biology':
        html=block('Biological context',contextTable(p.context))+datasetFieldSections(list,f=>/biological system|reference states/i.test(f[0]));break;
      case 'design':
        html=block('Experimental context',contextTable(p.context))+datasetFieldSections(list,f=>/exposure|dose|time|replicate|reference states|comparison/i.test(f[0]));break;
      case 'processing':
        html=datasetFieldSections(list,f=>/measured feature|measurement|acquisition|processing|normalization|quality|statistics|phenotype metric|network analysis/i.test(f[0]));break;
      case 'findings':
        html=block('Key reported findings',findingsTable(p.highlights))+list.map(d=>block(d.method,findingsTable(d.findings.map(f=>({title:f.label,kind:'Source reported',text:f.text,refs:[[f.doc,f.page]]}))))).join('');break;
      case 'comparison':
        html=block(p.comparison.title,comparisonTable(p.comparison))+block('Interpretation','<p>'+esc(p.key)+'</p>'+refsHtml(p.keyRefs));break;
      case 'limits':
        html=block('Analysis limitations','<ul class="omics-report-limits">'+p.limits.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>')+list.map(d=>block(d.method,'<ul class="omics-report-limits">'+d.gaps.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+refsHtml(d.refs))).join('');break;
      default:html=overviewHtml(r,p);
    }
    $('omics-analysis-body').innerHTML=html;
  }
  function renderSaved(){
    const list=[...O.analyses.filter(r=>availableAnalysis(r.id)).map(r=>({...r,complete:true})),...state.searches.map(r=>({...r,complete:false}))];
    const view=TaskUI.describe(list,state.report,esc,state.runStates,'omics',omicsDemoRuns);
    $('omics-slots-count').textContent=view.count;
    $('omics-slots-summary').textContent=view.summary;
    const slots=$('omics-slots-list'),scroll=slots.scrollTop;
    slots.innerHTML=view.html;slots.scrollTop=scroll;
  }
  function manageOmicsTask(kind,action,id){
    const isRun=kind==='run';
    const item=isRun?omicsDemoRuns.find(r=>r.id===id):availableAnalysis(id)?analyses.get(id):state.searches.find(r=>r.id===id);
    if(!item||!['stop','delete'].includes(action))return;
    if(isRun){
      const status=TaskUI.runStatus(state.runStates,id);
      if(action==='stop'&&status!=='running'||action==='delete'&&status!=='stopped')return;
    }else if(action!=='delete')return;
    closePopup('slots');
    TaskUI.confirmTask({action,kind,name:item.name,onAccept:()=>{
      if(isRun){
        state.runStates={...state.runStates,[id]:action==='stop'?'stopped':'deleted'};
        renderSaved();persist();
      }else{
        if(analyses.has(id))state.deletedAnalyses=[...new Set([...state.deletedAnalyses,id])];
        state.searches=state.searches.filter(r=>r.id!==id);
        if(state.report===id){state.report=null;renderedReport=null;reportSection='overview';}
        persist();render();
      }
    },onFinish:()=>{
      if(mode==='omics'){
        if($('omics-slots-popup').hidden)togglePopup('slots');
        const focus=$('omics-slots-list').querySelector('.slot-task-action[data-task-id="'+CSS.escape(id)+'"]')||$('omics-slots-toggle');
        focus.focus({preventScroll:true});
      }
    }});
  }
  function syncNav(){
    for(const kind of ['research','omics']){
      const b=$(kind+'-agent-mode'),active=mode===kind,back=active&&(kind==='research'?!$('back-workspace').hidden:!!report());
      b.setAttribute('aria-pressed',String(active));b.querySelector('.agent-back-arrow').hidden=!back;
      const label=kind==='research'?'Research Agent':'Omics Agent';
      b.title=back?'Back to '+kind+' workspace':'Open '+label;
      b.setAttribute('aria-label',back?'Back to '+kind+' workspace ('+label+')':label);
      b.classList.toggle('has-back',back);
    }
  }
  window.CSTARSyncAgentNav=syncNav;
  function syncViews(){
    const on=mode==='omics',showReport=on&&!!report();
    $('omics-workspace').hidden=!on||showReport;
    $('omics-results-view').hidden=!showReport;
    $('omics-files-panel').hidden=!on;$('omics-slots').hidden=!on;$('omics-footer').hidden=!on;
    $('files-panel').hidden=on;$('slots').hidden=on;$('research-footer').hidden=on;
    syncNav();
    if(on&&!showReport)omicsLayout?.refresh();
    if(showReport)refreshReportLayout();
  }
  function render(){renderWorkspace();renderSaved();if(report())renderAnalysis();syncViews();}
  function activateReport(id){
    if(!availableAnalysis(id)&&!state.searches.some(x=>x.id===id))return;
    state.report=id;renderedReport=null;reportSection='overview';persist();closePopup('slots');render();
    $('omics-analysis-body').scrollTop=0;$('omics-analysis-sections').scrollTop=0;
  }
  function returnToWorkspace(){
    state.report=null;renderedReport=null;reportSection='overview';persist();render();$('omics-agent-mode').focus({preventScroll:true});
  }
  function objectDialog(id,tag){
    const c=cards.get(id);if(!c)return;tag=tag||c.title;
    const related=O.datasets.filter(d=>d.related.includes(id));
    showDialog(c.title,'<p class="omics-subtle">'+esc(c.kind)+(c.sourceRole?' · '+esc(analysisPolicy.roles[c.sourceRole]||c.sourceRole):'')+'</p><p>'+esc(c.summary)+'</p><p>'+esc(c.detail||'')+'</p><div class="omics-refs">'+(c.refs||[]).map(r=>source(r.doc,r.page,r.label)).join('')+'</div><div class="omics-inline-actions"><button class="secondary" data-omics-dialog-tag="'+esc(tag)+'">'+(state.tags.includes(tag)?'Remove from query':'Add to query')+'</button></div>'+(related.length?'<h3>Linked datasets</h3>'+related.map(d=>'<button class="omics-linked-choice" data-omics-open-dataset="'+esc(d.id)+'">'+esc(d.title)+'</button>').join(''):''));
  }
  /* Separate toolbar popovers; shared token usage and account controls are handled by app.js. */
  function positionPopup(kind){
    const panel=$('omics-'+kind+'-popup');if(panel.hidden)return;
    const r=$('omics-'+kind+'-toggle').getBoundingClientRect();
    const w=Math.min(kind==='slots'?472:440,innerWidth-16);panel.style.width=w+'px';panel.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';panel.style.top=(r.bottom+6)+'px';panel.style.maxHeight=Math.max(80,innerHeight-r.bottom-14)+'px';
  }
  function closePopup(kind){const panel=$('omics-'+kind+'-popup');panel.hidden=true;$('omics-'+kind+'-toggle').setAttribute('aria-expanded','false');}
  function togglePopup(kind){
    const panel=$('omics-'+kind+'-popup'),open=panel.hidden;closePopup(kind==='files'?'slots':'files');panel.hidden=!open;$('omics-'+kind+'-toggle').setAttribute('aria-expanded',String(open));positionPopup(kind);
  }
  function closeResearchPopups(){
    for(const kind of ['files','slots']){const p=$(kind+'-popup'),b=$(kind+'-toggle');p.hidden=true;b.setAttribute('aria-expanded','false');}
  }
  function switchMode(next){
    if(next===mode){
      if(mode==='research'&&!$('back-workspace').hidden)$('back-workspace').click();
      if(mode==='omics'&&report())returnToWorkspace();
      return;
    }
    closeResearchPopups();closePopup('files');closePopup('slots');
    mode=next;const on=next==='omics';
    document.body.classList.toggle('agent-omics',on);
    if(on){renderFiles();render();}else{syncViews();requestAnimationFrame(()=>window.CSTARResearchRefresh?.());}
  }
  const docIcon='<svg class="pdf-icon" viewBox="0 0 35 42" fill="none" aria-hidden="true"><path d="M4 1h18l10 10v29H4V1Z" stroke="currentColor"/><path d="M22 1v11h10" stroke="currentColor"/><rect y="24" width="35" height="16" rx="2" fill="currentColor"/><text x="17.5" y="36" text-anchor="middle" font-size="12" font-family="Arial" font-weight="bold" fill="white">PDF</text></svg>';
  const trash='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/></svg>';
  function confirmLoadedFileRemoval(name,remove){
    closePopup('files');
    const opened=TaskUI.confirmTask({action:'delete',kind:'file',name,onAccept:()=>{
      if(remove()!==false){needsFileReanalysis=true;renderFiles();}
    },onFinish:()=>{
      if(mode==='omics'){
        if($('omics-files-popup').hidden)togglePopup('files');
        $('omics-files-toggle').focus({preventScroll:true});
      }
    }});
    if(!opened&&mode==='omics'&&$('omics-files-popup').hidden)togglePopup('files');
  }
  function fileReanalysisNotice(){
    const count=[...docData.values()].filter(d=>!excluded.has(d.id)).length+added.length;
    return '<p><strong>Reanalysis required</strong> · '+count+' loaded '+(count===1?'file':'files')+'.</p>'
      +(count?'<p>The loaded input set has changed. A new scientific analysis is required.</p>':'<p>No files remain loaded. Add files before starting a new analysis.</p>')
      +'<p>This static demo cannot perform a new AI analysis. Saved analyses and source-reported evidence remain available for reference only. Analyze stays ready until reanalysis is available.</p>';
  }
  function renderFiles(){
    const docs=[...docData.values()].filter(d=>!excluded.has(d.id));
    $('omics-files-count').textContent=docs.length+added.length;
    $('omics-files-summary').innerHTML='<span>'+docs.length+' curated reference'+(docs.length===1?'':'s')+' · '+added.length+' added'+(needsFileReanalysis?' <span class="files-inputs-pending">· Inputs changed</span>':'')+'</span>'+(excluded.size?' <button class="text-button restore-demo-files" id="omics-restore-files">Restore demo files</button>':'');
    $('omics-file-tray').innerHTML=docs.map(d=>'<div class="file-tile"><button class="file-tile-main" data-hit="'+esc(d.id+':1')+'" title="Open original reference">'+docIcon+'<span><span class="file-title">'+esc(d.title)+'</span><span class="file-subtitle">'+esc(d.role)+' · '+d.pages+' pp.</span></span></button><button class="file-trash" data-omics-remove-doc="'+esc(d.id)+'" title="Remove from Omics only" aria-label="Remove '+esc(d.title)+'">'+trash+'</button></div>').join('')+
      added.map(f=>'<div class="file-tile extra-file"><button class="file-tile-main" data-omics-upload="'+esc(f.id)+'"><span class="omics-file-icon" aria-hidden="true">▤</span><span><span class="file-title">'+esc(f.file.name)+'</span><span class="file-subtitle">'+esc(f.status)+'</span></span></button><button class="file-trash" data-omics-remove-upload="'+esc(f.id)+'" title="Remove from Omics only" aria-label="Remove '+esc(f.file.name)+'">'+trash+'</button></div>').join('')||'<p class="files-empty">No files loaded.</p>';
    const analyze=$('omics-analyze');
    analyze.classList.toggle('is-ready',needsFileReanalysis||added.some(x=>!x.report));
    analyze.title=needsFileReanalysis?'Inputs changed · Reanalysis required':'Review the curated omics analysis or index separately added materials';
    analyze.setAttribute('aria-label',needsFileReanalysis?'Analyze — inputs changed; reanalysis required':'Analyze');
    positionPopup('files');
  }
  function addFiles(files){
    let rejected=0,accepted=0;
    for(const file of files){
      if(!/\.(pdf|txt|md|csv|tsv|json)$/i.test(file.name)){rejected++;continue;}
      if(added.some(f=>f.file.name===file.name&&f.file.size===file.size&&f.file.lastModified===file.lastModified))continue;
      added.push({id:'upload-'+(++localSerial),file,status:'Awaiting local text index',report:null});accepted++;
    }
    renderFiles();
    if(accepted||rejected)log(accepted+' file(s) added to Omics only'+(rejected?'; '+rejected+' unsupported file(s) skipped':'')+'.');
    if(rejected)showDialog('File types','<p>'+rejected+' unsupported file(s) skipped. This static demo accepts PDF, TXT, MD, CSV, TSV and JSON as local text input. It does not interpret numeric measurement matrices.</p>');
  }
  const accessions=/\b(?:GSE\d+|GSM\d+|PXD\d+|SRP\d+|PRJNA\d+|E-MTAB-\d+)\b/gi;
  const omicsTerm=/\b(?:phosphoproteom\w*|proteom\w*|transcriptom\w*|genom\w*|metabolom\w*|epigenom\w*|lipidom\w*|scRNA[- ]?seq|RNA[- ]?seq|RPPA|CyTOF|mass cytometry|single.cell RNA)\b/gi;
  function indexCandidates(pages){
    const hits=[];
    for(const p of pages){
      for(const rx of [accessions,omicsTerm]){
        rx.lastIndex=0;
        for(const m of p.text.matchAll(rx)){
          if(hits.length>=100)return hits;
          const index=m.index||0;
          hits.push({term:m[0],page:p.page,excerpt:p.text.slice(Math.max(0,index-75),Math.min(p.text.length,index+m[0].length+100)).replace(/\s+/g,' '),kind:rx===accessions?'Identifier candidate':'Omics term'});
        }
      }
    }
    return hits;
  }
  function showFile(f){
    if(!f.report){showDialog(f.file.name,'<p>'+esc(f.status)+'. Select Analyze to create a local text index.</p>');return;}
    const r=f.report;
    showDialog(f.file.name,'<p class="omics-subtle">Local index only · '+r.pages+' page(s) / text block(s). '+esc(r.note)+'</p><p>Identifiers and terms are retrieval leads, not verified dataset records. No matrix processing or AI extraction was performed.</p>'+r.hits.map(h=>'<div class="omics-finding"><strong>'+esc(h.term)+' · '+esc(h.kind)+'</strong><p>'+esc(h.excerpt)+'</p><span class="omics-subtle">'+(r.isPdf?'PDF page '+h.page:'Text input')+'</span></div>').join('')+(!r.hits.length?'<p>No recognized omics terms or accessions in the scanned text.</p>':'')+'<button class="secondary" data-omics-export-upload="'+esc(f.id)+'">Export local index</button>');
  }
  async function runAnalyze(){
    if(busy)return;closePopup('files');
    if(!added.length){
      if(needsFileReanalysis){showDialog('Input set changed',fileReanalysisNotice());return;}
      const available=O.analyses.filter(r=>availableAnalysis(r.id));
      showDialog('Omics analysis · curated references','<p>The original three reference PDFs were reviewed to prepare five dataset records. These are source-reported examples; no measurement files have been retrieved.</p>'+(available.length?available.map(r=>'<button class="omics-linked-choice" data-omics-open-report="'+esc(r.id)+'"><strong>'+esc(r.name)+'</strong><span>'+r.datasets.length+' dataset '+(r.datasets.length===1?'record':'records')+'</span></button>').join(''):'<p class="omics-subtle">No curated analyses remain in your saved list. The original source documents are still available.</p>')+'<p class="omics-subtle">Add your own materials for a separate, browser-only text index.</p>');
      return;
    }
    busy=true;$('omics-analyze').disabled=true;
    showDialog('Analyze · local Omics text index',(needsFileReanalysis?'<p class="files-inputs-pending">Inputs changed · Reanalysis required. This local text index will not recalculate saved scientific analyses.</p>':'')+'<p id="omics-analysis-progress">Indexing added files locally…</p>');
    try{
      for(const f of added){
        if(f.report)continue;
        try{
          let pages=[],note='',isPdf=/\.pdf$/i.test(f.file.name);
          if(isPdf){
            const r=await Reader.read(f,(page,total)=>{const a=$('omics-analysis-progress');if(a)a.textContent=f.file.name+' · '+page+' / '+total;});
            pages=r.pages.map(p=>({page:p.page,text:p.text,channel:p.channel}));note=pages.filter(p=>p.channel==='unread').length+' unread pages; OCR unavailable.';
          }else{
            const cap=2*1024*1024;const text=await f.file.slice(0,cap).text();pages=[{page:1,text}];note=f.file.size>cap?'First 2 MiB scanned; remaining content not scanned.':'Text scanned for identifiers and terms; values not interpreted.';
          }
          f.report={file:f.file.name,pages:pages.length,isPdf,note,hits:indexCandidates(pages),status:'Local candidate index'};
          f.status='Indexed locally';
        }catch(error){f.status='Index failed · try again';}
      }
      log('Local Omics analysis: '+added.filter(x=>x.report).length+' file index(es). No external search.');
      if(mode==='omics')showDialog('Omics document analysis',(needsFileReanalysis?'<p class="files-inputs-pending">Inputs changed · Reanalysis required. Saved scientific analyses have not been recalculated.</p>':'')+'<p>Local text indexes are separate from Research Agent. Candidate identifiers are not automatically verified or merged.</p>'+added.map(f=>'<button class="omics-linked-choice" data-omics-upload="'+esc(f.id)+'"><strong>'+esc(f.file.name)+'</strong><span>'+esc(f.report?f.report.hits.length+' candidates':f.status)+'</span></button>').join(''));
    }finally{busy=false;$('omics-analyze').disabled=false;renderFiles();}
  }
  function scanCatalog(){
    const q=selectedPrompt().trim();if(!q)return;
    const tags=state.tags.slice();const leads=tags.length?tags:state.manual!==null?q.split(/\s+/).map(x=>x.replace(/[^\p{L}\p{N}\-]/gu,'')).filter(x=>x.length>3&&!/^(find|data|datasets|source|measurements|with|from|compare|experimental|omics)$/i.test(x)).slice(0,25):[];
    const sourceSelection=S.snapshot(state.sourceSelection),eligible=S.catalog(O.datasets,sourceSelection);
    const matches=eligible.map(d=>{
      const body=norm([d.title,d.repository,d.accession,d.method,d.summary,d.models.join(' '),d.perturbations.join(' '),d.types.map(t=>O.types.find(x=>x.id===t)?.name).join(' '),d.related.map(id=>cards.get(id)?.title).join(' '),d.fields.map(row=>row[1]).join(' '),d.findings.map(f=>f.text).join(' '),d.id==='geo'?'scRNA-seq single-cell RNA sequencing single-cell transcriptomics GEO':'',d.id==='cytobank-py2t'?'CyTOF mass cytometry':'',d.id==='pride'?'mass spectrometry MS':'',d.types.includes('phosphoproteomics')?'phosphoproteomics':''].join(' '));
      return {id:d.id,hits:leads.filter(t=>body.includes(norm(t)))};
    }).filter(x=>!leads.length||x.hits.length);
    pendingSearch={question:q,tags,stages:[...state.stages],sourceSelection,sourceInstruction:S.instruction(sourceSelection,'omics'),eligibleCount:eligible.length,datasets:matches.map(x=>x.id),matches};
    log('Scanned curated Omics catalog: '+matches.length+' candidate record(s) · '+S.describe(sourceSelection)+'. Not a live repository search.');
    showScanDialog();
  }
  function showScanDialog(){
    if(!pendingSearch)return;const q=pendingSearch.question,matches=pendingSearch.matches;
    showDialog('Find datasets · local demonstration','<p class="omics-subtle"><strong>Source scope:</strong> '+esc(S.describe(pendingSearch.sourceSelection))+' · '+pendingSearch.eligibleCount+' eligible catalog record(s). Only the supplied catalog is searched. Manual scope includes only datasets mapped to selected repositories; literature and custom sources have no additional local dataset records. Any selected term may retrieve a candidate; no semantic model or external search is active. Candidate relevance still requires review.</p><div class="omics-search-question">'+esc(q)+'</div>'+matches.map(x=>'<div class="omics-finding"><strong>'+esc(datasets.get(x.id).title)+'</strong><p>Matched terms: '+esc(x.hits.length?x.hits.join(', '):'No object terms selected; candidate for review')+'</p><button class="secondary" data-omics-open-dataset="'+esc(x.id)+'" data-omics-from-scan="true">Review dataset</button></div>').join('')+(!matches.length?'<p>No matching curated records. This does not imply absence of studies elsewhere.</p>':'')+'<div class="omics-inline-actions"><button class="primary compact" id="omics-save-search">Save search</button><button class="secondary" id="omics-export-query">Export request</button></div>');
  }
  function saveScan(){
    if(!pendingSearch)return;
    const id='scan-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
    state.searches=[{id,name:pendingSearch.question.length>66?pendingSearch.question.slice(0,63)+'…':pendingSearch.question,question:pendingSearch.question,tags:pendingSearch.tags,stages:pendingSearch.stages,sourceSelection:pendingSearch.sourceSelection,sourceInstruction:pendingSearch.sourceInstruction,datasets:pendingSearch.datasets},...state.searches].slice(0,30);
    closeDialog();activateReport(id);
  }
  function policyDialog(){
    showDialog('Omics analysis policy & coverage','<p>'+esc(O.policy.role)+'</p><h3>Analyze loaded documents · required</h3><ol>'+analysisPolicy.mandatory.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><h3>Find datasets · discovery policy</h3><ol>'+O.policy.instruction.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol><h3>Match criteria</h3><p>'+esc(O.policy.match)+'</p>'+O.criteria.map(c=>'<div class="omics-detail-row"><span>'+esc(c.label)+'</span><strong>'+c.weight+'%</strong></div>').join('')+'<p class="omics-subtle">5 source-reported dataset records · 3 curated analyses · 71 source-backed search parameters and six workflow stages. External retrieval, Claude and quantitative matrix processing are not connected in R075.</p><button class="secondary" id="omics-export-policy">Export policy</button>');
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;
    const d=b.dataset;
    if(d.taskAgent==='omics'){manageOmicsTask(d.taskKind,d.taskAction,d.taskId);return;}
    if(d.omicsDemoRun!==undefined){
      const job=omicsDemoRuns.find(r=>r.id===d.omicsDemoRun);
      if(!job||TaskUI.runStatus(state.runStates,job.id)==='deleted')return;
      const stopped=TaskUI.runStatus(state.runStates,job.id)==='stopped';
      closePopup('slots');
      $('omics-slots-toggle').focus({preventScroll:true});
      showDialog(stopped?'Stopped demo task':'Simulated agent run','<p><strong>'+esc(job.name)+'</strong></p><p>'+(stopped?'Stopped at:':'Displayed progress:')+' <strong>'+job.progress+'%</strong></p><p>This is a demonstration of a background Omics agent. The progress is illustrative; no live agent is connected, no external searches are taking place, and no new datasets or scientific results have been produced.</p>');
      return;
    }
    if(d.omicsToggleSidebar!==undefined){toggleSidebar(d.omicsToggleSidebar);return;}
    if(d.omicsFocusStage!==undefined){focusStage(d.omicsFocusStage);return;}
    if(d.omicsExpandStage!==undefined){toggleStageExpansion(d.omicsExpandStage);return;}
    if(d.omicsRevealStage!==undefined){focusStage(d.omicsRevealStage,true);return;}
    if(d.omicsRevealTag!==undefined){focusTag(d.omicsRevealTag);return;}
    if(d.omicsTag!==undefined){changeTag(d.omicsTag);return;}
    if(d.omicsStage!==undefined){changeStage(d.omicsStage);return;}
    if(d.omicsSection!==undefined){reportSection=d.omicsSection;renderAnalysis();$('omics-analysis-body').scrollTop=0;return;}
    if(d.omicsObject!==undefined){objectDialog(d.omicsObject,d.omicsObjectTag);return;}
    if(d.omicsReport!==undefined){activateReport(d.omicsReport);return;}
    if(d.omicsOpenReport!==undefined){closeDialog();activateReport(d.omicsOpenReport);return;}
    if(d.omicsOpenDataset!==undefined){datasetDialog(d.omicsOpenDataset,d.omicsFromScan==='true');return;}
    if(d.omicsExportDataset!==undefined){const item=datasets.get(d.omicsExportDataset);if(item)exportFile({format:'cstar-omics-dataset-v1',dataset:item,sourcePolicy:O.sourcePolicy,assessment:assessment(item)},'cSTAR_Omics_Dataset.json');return;}
    if(d.omicsDialogTag!==undefined){closeDialog();changeTag(d.omicsDialogTag);return;}
    if(d.omicsRemoveDoc!==undefined){
      const doc=docData.get(d.omicsRemoveDoc);
      if(!doc||excluded.has(doc.id)||busy)return;
      confirmLoadedFileRemoval(doc.title,()=>{
        if(excluded.has(doc.id))return false;
        excluded.add(doc.id);return true;
      });return;
    }
    if(d.omicsRemoveUpload!==undefined){
      const file=added.find(f=>f.id===d.omicsRemoveUpload);
      if(!file||busy)return;
      confirmLoadedFileRemoval(file.file.name,()=>{
        const index=added.indexOf(file);
        if(index<0)return false;
        added.splice(index,1);return true;
      });return;
    }
    if(d.omicsUpload!==undefined){const f=added.find(x=>x.id===d.omicsUpload);if(f){closePopup('files');showFile(f);}return;}
    if(d.omicsExportUpload!==undefined){const f=added.find(x=>x.id===d.omicsExportUpload);if(f?.report)exportFile(f.report,'cSTAR_Omics_Local_Index.json');return;}
    if(d.hit&&b.closest('#omics-files-popup')){closePopup('files');return;}
    if(d.hit&&b.closest('#omics-dialog')){closeDialog();return;}
    switch(b.id){
      case 'research-agent-mode':switchMode('research');break;
      case 'omics-agent-mode':switchMode('omics');break;
      case 'omics-add-files':$('omics-file-input').click();break;
      case 'omics-files-toggle':togglePopup('files');break;
      case 'omics-slots-toggle':togglePopup('slots');break;
      case 'omics-restore-files':if(excluded.size&&!busy){excluded.clear();needsFileReanalysis=true;renderFiles();}break;
      case 'omics-analyze':runAnalyze();break;
      case 'omics-dialog-close':closeDialog();break;
      case 'omics-source-scope-button':openSourceSettings();break;
      case 'omics-clear-tags':if(editing)break;if(state.manual!==null&&!confirm('Clear selected terms and the manually edited Omics prompt?'))break;state.tags=[];state.stages=[];state.manual=null;persist();render();break;
      case 'omics-edit-prompt':editing=true;editDraft=selectedPrompt();renderQuery();$('omics-prompt').focus();break;
      case 'omics-cancel-edit':editing=false;editDraft='';renderQuery();break;
      case 'omics-save-edit':if(editDraft.trim()){state.manual=editDraft.trim();editing=false;persist();renderQuery();}else showDialog('Empty prompt','<p>Enter a query before saving.</p>');break;
      case 'omics-find':scanCatalog();break;
      case 'omics-save-search':saveScan();break;
      case 'omics-back-scan':showScanDialog();break;
      case 'omics-export-query':if(pendingSearch)exportFile(makeOmicsRequest(pendingSearch),'cSTAR_Omics_Request.json');break;
      case 'omics-use-report':if(report()){if(editing)break;if(state.manual!==null&&!confirm('Replace your current Omics query with this saved analysis?'))break;const r=report();const migrated=S.migrate(r.sourceSelection,r.tags||[]);state.tags=canonicalTags(migrated.tags);if(r.sourceSelection||migrated.selection.mode==='manual')state.sourceSelection=migrated.selection;state.stages=Array.isArray(r.stages)?[...r.stages]:[];state.manual=r.question;returnToWorkspace();}break;
      case 'omics-export-report':if(report())exportFile({format:'cstar-omics-analysis-v1',analysis:report(),presentation:P.reports[report().id]||null,datasets:report().datasets.map(id=>datasets.get(id)),sourcePolicy:O.sourcePolicy,policy:O.policy,searchRequest:makeOmicsRequest({question:report().question,tags:report().tags||[],stages:report().stages||[],sourceSelection:report().sourceSelection||null},analyses.has(report().id)?report().id:null)},'cSTAR_Omics_Analysis.json');break;
      case 'omics-policy':policyDialog();break;
      case 'omics-export-policy':exportFile(O.policy,'cSTAR_Omics_Policy.json');break;
      case 'omics-log':showDialog('Omics research log',state.log.length?state.log.map(x=>'<div class="omics-finding"><span class="omics-subtle">'+esc(x.date)+'</span><p>'+esc(x.text)+'</p></div>').join('')+'<button class="secondary" id="omics-export-log">Export log</button>':'<p>No local Omics searches or document scans have been run yet.</p>');break;
      case 'omics-export-log':exportFile(state.log,'cSTAR_Omics_Log.json');break;
    }
  });
  document.addEventListener('dblclick',e=>{
    const card=e.target.closest('#omics-workflow-list [data-omics-stage-card]');
    if(!card||e.target.closest('a, input, select, textarea, summary, [data-omics-expand-stage], [data-omics-stage], .workflow-node, .source-link'))return;
    e.preventDefault();
    toggleStageExpansion(card.dataset.omicsStageCard);
  });
  document.addEventListener('pointerdown',e=>{
    for(const kind of ['slots','files']){
      const root=kind==='slots'?$('omics-slots'):$('omics-files-chooser');
      if(!root.contains(e.target))closePopup(kind);
    }
  },true);
  $('omics-slots').addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    if($('omics-slots-popup').hidden&&e.target!==$('omics-slots-toggle'))return;
    if($('omics-slots-popup').hidden)togglePopup('slots');
    const rows=Array.from($('omics-slots-list').querySelectorAll('.slot-task-main'));
    if(!rows.length)return;
    e.preventDefault();
    const i=rows.indexOf(document.activeElement?.closest('.slot-task')?.querySelector('.slot-task-main'));
    const j=e.key==='Home'?0:e.key==='End'?rows.length-1:e.key==='ArrowDown'?(i+1)%rows.length:i<=0?rows.length-1:i-1;
    rows[j].focus();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const kind of ['slots','files'])if(!$('omics-'+kind+'-popup').hidden){closePopup(kind);$('omics-'+kind+'-toggle').focus();}});
  window.addEventListener('resize',()=>{positionPopup('slots');positionPopup('files');});
  $('omics-kind-filter').addEventListener('change',()=>{state.type=$('omics-kind-filter').value;persist();renderWorkspace();});
  $('omics-prompt').addEventListener('input',()=>{if(editing)editDraft=$('omics-prompt').value;});
  $('omics-file-input').addEventListener('change',e=>{addFiles(e.target.files);e.target.value='';});
  $('omics-files-panel').addEventListener('dragover',e=>e.preventDefault());
  $('omics-files-panel').addEventListener('drop',e=>{e.preventDefault();addFiles(e.dataTransfer.files);});
  omicsLayout=window.ResearchWorkspaceLayout.create({scope:{shell:'omics-workspace',outer:'omics-workspace-layout',workspace:'omics-workbench',middle:'omics-main',query:'omics-query-panel',workflow:'omics-workflow-panel',filter:'omics-kind-filter',actions:'omics-edit-actions'},getLayout:()=>state.layout,setLayout:value=>state.layout=value,isCollapsed:side=>state.collapsed[side],onCommit:persist,onResize:()=>{}});
  const reportGrid=$('omics-results-grid'),reportHandle=$('omics-report-splitter');
  let reportDrag=null;
  function reportLimits(){
    const width=reportGrid.getBoundingClientRect().width;
    if(!$('omics-results-view').hidden&&innerWidth>740&&width){
      const min=Math.min(220,Math.max(145,width*.3)),max=Math.min(600,Math.max(min,width-328));
      const value=Math.round(Math.max(min,Math.min(max,state.layout.evidenceSidebarWidth??Math.min(350,innerWidth*.195))));
      return {min,max,value};
    }
    return null;
  }
  function refreshReportLayout(){
    const m=reportLimits();if(!m)return;
    reportGrid.style.setProperty('--omics-report-nav-width',m.value+'px');
    for(const k of ['min','max','value'])reportHandle.setAttribute('aria-value'+(k==='value'?'now':k),String(Math.round(m[k])));
    reportHandle.setAttribute('aria-valuetext',m.value+' pixels');
  }
  function resizeReport(value){
    const m=reportLimits();if(!m)return;
    state.layout.evidenceSidebarWidth=Math.max(m.min,Math.min(m.max,value));refreshReportLayout();
  }
  function finishReport(cancel=false){
    if(!reportDrag)return;
    if(cancel){state.layout.evidenceSidebarWidth=reportDrag.previous;refreshReportLayout();}
    const pointerId=reportDrag.pointerId;reportDrag=null;
    reportHandle.classList.remove('is-dragging');document.body.classList.remove('resizing-columns');
    if(reportHandle.hasPointerCapture(pointerId))reportHandle.releasePointerCapture(pointerId);
    if(!cancel)persist();
  }
  reportHandle.addEventListener('pointerdown',e=>{const m=reportLimits();if(!m||e.button!==0)return;e.preventDefault();reportDrag={pointerId:e.pointerId,x:e.clientX,value:m.value,previous:state.layout.evidenceSidebarWidth};reportHandle.setPointerCapture(e.pointerId);reportHandle.classList.add('is-dragging');document.body.classList.add('resizing-columns');});
  reportHandle.addEventListener('pointermove',e=>{if(reportDrag?.pointerId===e.pointerId)resizeReport(reportDrag.value+e.clientX-reportDrag.x);});
  reportHandle.addEventListener('pointerup',e=>{if(reportDrag?.pointerId===e.pointerId)finishReport();});
  reportHandle.addEventListener('pointercancel',e=>{if(reportDrag?.pointerId===e.pointerId)finishReport(true);});
  reportHandle.addEventListener('lostpointercapture',()=>finishReport());
  reportHandle.addEventListener('dblclick',e=>{e.preventDefault();state.layout.evidenceSidebarWidth=null;refreshReportLayout();persist();});
  reportHandle.addEventListener('keydown',e=>{const m=reportLimits();if(!m||!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();resizeReport(e.key==='Home'?m.min:e.key==='End'?m.max:m.value+(e.key==='ArrowRight'?1:-1)*(e.shiftKey?50:10));persist();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&reportDrag)finishReport(true);});
  window.addEventListener('blur',()=>finishReport(true));
  window.addEventListener('resize',refreshReportLayout);
  new ResizeObserver(refreshReportLayout).observe(reportGrid);
  renderFiles();render();
})();
