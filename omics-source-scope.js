/* Shared catalog and independent agent scopes. Local demo provenance only.
   No live connections or network requests. */
(() => {
  'use strict';
  const groups=Object.freeze([
    Object.freeze({id:'literature',title:'Publications & literature'}),
    Object.freeze({id:'identity',title:'Biological & chemical databases'}),
    Object.freeze({id:'omics',title:'Omics repositories'})
  ]);
  const item=(id,name,group,url,status,researchIds=[],datasetIds=[])=>Object.freeze({id,name,group,url,status,researchIds:Object.freeze(researchIds),datasetIds:Object.freeze(datasetIds)});
  const base=Object.freeze([
    item('pubmed','PubMed','literature','https://pubmed.ncbi.nlm.nih.gov/','Demo evidence / index',['meinig2015','liao2024','zahavi2018']),
    item('pmc','PubMed Central','literature','https://pmc.ncbi.nlm.nih.gov/','Demo evidence',['meinig2015']),
    item('epmc','Europe PMC','literature','https://europepmc.org/','Planned'),
    item('springer','Springer Nature / BMC','literature','https://link.springer.com/','Demo evidence',['liao2024','shen2012']),
    item('mdpi','MDPI','literature','https://www.mdpi.com/','Demo evidence',['shen2019']),
    item('nature','Nature','literature','https://www.nature.com/','Loaded reference'),
    item('science-signaling','Science Signaling','literature','https://www.science.org/journal/signaling','Partial evidence',['zahavi2018']),
    item('trials','ClinicalTrials.gov','literature','https://clinicaltrials.gov/','Planned'),
    item('pubchem','PubChem','identity','https://pubchem.ncbi.nlm.nih.gov/','Manual link'),
    item('chembl','ChEMBL','identity','https://www.ebi.ac.uk/chembl/','Manual link'),
    item('uniprot','UniProt','identity','https://www.uniprot.org/','Manual link'),
    item('cellosaurus','Cellosaurus','identity','https://www.cellosaurus.org/','Manual link'),
    item('merck','Merck / Sigma-Aldrich','identity','https://www.sigmaaldrich.com/','Identity evidence'),
    item('geo','GEO','omics','https://www.ncbi.nlm.nih.gov/geo/','Dataset reference',[],['geo']),
    item('pride','PRIDE','omics','https://www.ebi.ac.uk/pride/','Dataset reference',[],['pride']),
    item('cytobank','Cytobank','omics','https://community.cytobank.org/','Dataset reference',[],['cytobank-py2t']),
    item('sander-lab','Sander Lab','omics','http://projects.sanderlab.org/pertbio/','Dataset reference',[],['sander-rppa'])
  ]);
  const storageKey='cstar-custom-sources-v1';
  const clean=x=>String(x??'').trim().normalize('NFKC').toLowerCase();
  const validGroup=id=>groups.some(g=>g.id===id);
  function safeUrl(raw){
    try{
      const u=new URL(String(raw).trim());
      if(!['https:','http:'].includes(u.protocol)||!u.hostname||u.username||u.password||u.href.length>2048)return null;
      return u.href;
    }catch{return null;}
  }
  function cleanCustom(records){
    const out=[],ids=new Set(),urls=new Set(base.map(x=>clean(x.url))),names=new Set(base.map(x=>clean(x.name)));
    for(const x of (Array.isArray(records)?records:[]).slice(0,300)){
      if(!x||!/^custom-[a-zA-Z0-9-]{1,80}$/.test(x.id)||!validGroup(x.group))continue;
      const name=String(x.name??'').trim().slice(0,100),url=safeUrl(x.url);
      if(!name||!url||ids.has(x.id)||urls.has(clean(url))||names.has(clean(name)))continue;
      ids.add(x.id);urls.add(clean(url));names.add(clean(name));
      out.push({id:x.id,name,group:x.group,url,status:'Custom source',custom:true});
      if(out.length>=100)break;
    }
    return out;
  }
  let custom=[];
  try{custom=cleanCustom(JSON.parse(localStorage.getItem(storageKey)||'[]'));}catch{}
  const metadata=({id,name,group,url,custom})=>({id,name,group,url,custom:!!custom});
  function optionsFor(value){
    return [...base,...cleanCustom([...custom,...(Array.isArray(value?.customSources)?value.customSources:[]),...(Array.isArray(value?.sources)?value.sources.filter(x=>x?.custom):[])])];
  }
  function createCustom(draft,name,url,group){
    name=String(name??'').trim();
    url=safeUrl(url);
    if(!name||name.length>100)throw Error('Enter a source name (up to 100 characters).');
    if(!url)throw Error('Enter a valid http:// or https:// URL without credentials.');
    if(!validGroup(group))throw Error('Choose a source category.');
    const list=optionsFor(draft);
    if(list.filter(x=>x.custom).length>=100)throw Error('The local custom catalog is limited to 100 sources.');
    if(list.some(x=>clean(x.name)===clean(name)||clean(x.url)===clean(url)))throw Error('This source name or URL is already in the catalog.');
    const id='custom-'+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2));
    return {id,name,group,url,custom:true,status:'Custom source'};
  }
  function commitCustom(value){
    const next=optionsFor(value).filter(x=>x.custom);
    try{localStorage.setItem(storageKey,JSON.stringify(next));}catch{/* remains available in this session and the scope export */}
    custom=next;return custom.map(metadata);
  }
  function normalize(value){
    const available=optionsFor(value),mode=value?.mode==='manual'?'manual':'auto';
    // Old automatic settings contained only four repository IDs.
    const all=available.map(x=>x.id);
    const ids=mode==='auto'?all:all.filter(id=>Array.isArray(value?.ids)&&value.ids.includes(id));
    return {version:2,mode,ids,customSources:available.filter(x=>x.custom).map(metadata)};
  }
  const defaults=()=>normalize(null);
  const repoOptions=base.filter(x=>x.group==='omics');
  const aliases=new Map(repoOptions.map(x=>[clean(x.name),x.id]));
  aliases.set('ncbi geo','geo');aliases.set('sander lab · perturbation biology','sander-lab');
  const sourceIdForTag=tag=>aliases.get(clean(tag))||null;
  function migrate(settings,tags){
    const legacy=[...new Set(tags.map(sourceIdForTag).filter(Boolean))];
    return {selection:settings?normalize(settings):legacy.length?normalize({mode:'manual',ids:legacy}):defaults(),tags:tags.filter(t=>!sourceIdForTag(t))};
  }
  function snapshot(value){
    const s=normalize(value),chosen=optionsFor(s).filter(x=>s.mode==='auto'||s.ids.includes(x.id));
    return {version:2,mode:s.mode,ids:s.mode==='manual'?[...s.ids]:[],sources:chosen.map(metadata)};
  }
  function recorded(value){
    if(!value||!['auto','manual'].includes(value.mode))return null;
    const available=optionsFor(value);
    const ids=Array.isArray(value.ids)?value.ids:[];
    const recordedIds=Array.isArray(value.sources)?new Set(value.sources.map(x=>x?.id)):null;
    const list=available.filter(x=>value.mode==='manual'?ids.includes(x.id):(!recordedIds||recordedIds.has(x.id)));
    return {version:2,mode:value.mode,ids:value.mode==='manual'?list.map(x=>x.id):[],sources:list.map(metadata)};
  }
  function describe(scope){
    if(!scope)return 'Not recorded (earlier analysis)';
    if(scope.mode!=='manual')return 'Automatic · relevant sources';
    const list=Array.isArray(scope.sources)?scope.sources:optionsFor(scope);
    const names=list.filter(x=>scope.ids?.includes(x.id)).map(x=>x.name);
    return 'Manual · '+(names.length?names.join(', '):'no approved external sources');
  }
  function instruction(scope,agent='research'){
    if(!scope)return 'Historical analysis: external search scope was not recorded. Do not infer a past search.';
    const list=(Array.isArray(scope.sources)?scope.sources:optionsFor(scope)).filter(x=>scope.mode!=='manual'||scope.ids?.includes(x.id));
    const named=list.map(x=>x.name+' ('+x.url+')').join('; ');
    const rule=scope.mode==='manual'?'Restrict external discovery to the selected sources: '+(named||'none')+'. Do not broaden discovery without approval.':'Select relevant sources from this catalog automatically: '+named+'.';
    return rule+' Uploaded and bundled documents remain the comparison baseline. Use primary evidence links for verification, distinguish identity-only resources from experimental evidence, and report which sources were actually searched, unavailable sources and verified identifiers. '+(agent==='omics'?'Match repository selection to modality and experimental context. ':'')+'Custom URLs are configured leads only; validate access and suitability before use.';
  }
  function allows(scope,id){return !scope||scope.mode!=='manual'||scope.ids?.includes(id);}
  function catalog(records,scope){
    if(!scope||scope.mode!=='manual')return records.slice();
    const ids=new Set(base.filter(x=>allows(scope,x.id)).flatMap(x=>x.datasetIds));
    return records.filter(x=>ids.has(x.id));
  }
  function allowsResearch(source,scope){
    return !scope||scope.mode!=='manual'||base.some(x=>allows(scope,x.id)&&x.researchIds.includes(source.id));
  }
  const api=Object.freeze({groups,options:base,optionsFor,createCustom,commitCustom,defaults,normalize,sourceIdForTag,migrate,snapshot,recorded,describe,instruction,allows,catalog,allowsResearch});
  window.CSTARSourceScope=api;window.CSTAROmicsSources=api;
})();
