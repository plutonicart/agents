/* Research Agent · local evidence, query planning and Match. */
window.CSTAR = (() => {
  'use strict';
  const data=window.RESEARCH_DATA, map=window.EVIDENCE_MAP, policy=window.RESEARCH_SEARCH_POLICY;
  const vocab={
    'trkb-dimer':['TrkB homodimer','TrkB dimer','TrkB dimerization','TrkB dimerisation','TrkB oligomerization'],
    'trka-dimer':['TrkA homodimer','TrkA dimerization'],'trkb-erbb':['TrkB-ERBB','TrkB ERBB heterodimer'],
    'trkb-cells':['SH-SY5Y-TrkB','SH-SY5Y TrkB'],'trka-cells':['SH-SY5Y-TrkA','SH-SY5Y TrkA'],
    trkb:['TrkB','NTRK2'],trka:['TrkA','NTRK1'],bdnf:['BDNF','brain-derived neurotrophic factor'],
    aktiv:['AKT inhibitor IV','Akt inhibitor-IV','AKTIV'], 'dpd-score':['dynamic phenotype descriptor','cSTAR DPD'],
    'stv-vector':['state transition vector','cSTAR STV'], 'bmra-method':['Bayesian modular response analysis','BMRA'],
    rppa:['reverse phase protein array','RPPA'],shsy5y:['SH-SY5Y'],ngf:['NGF','nerve growth factor'],
    'phenotype':['cell differentiation','neurite outgrowth'], 'viability':['CellTiter-Glo','MTS assay'],
    scrna:['single-cell RNA sequencing','scRNA-seq'],svm:['support vector machine','linear SVM'],emt:['epithelial mesenchymal transition','EMT'],
    bmra:['Bayesian modular response analysis','BMRA'],ode:['cell state transitions','mechanistic model'],stv:['state transition vector'],
    dpd:['dynamic phenotype descriptor','cSTAR'],validate:['cell fate','phenotype prediction'],synergy:['drug synergy','drug combination'],
    question:['cell fate','cell state transitions'],system:['cell differentiation','cell proliferation'],measure:['phosphoproteomics','cell state'],
    classify:['cell state classification'],perturb:['network perturbation'],landscape:['Waddington landscape'],scale:['phosphoproteomics'],
    melanoma:['melanoma resistance'],noise:['cell state variability'],outlook:['cell state reversion']
  };
  const boundaries={trkb:'NTRK2 is a gene-level search lead. Keep isoforms, constructs and assembled complexes distinct.',
    'trkb-dimer':'Two TrkB subunits. Separate fragments, TrkB–ERBB, ligand dimers and intact TrkB. Distinguish surface and endosomal assembly.',
    bdnf:'Ligand. Do not equate ligand and receptor dimers. Compare concentration, time and temperature across text, captions and methods.',
    aktiv:'Check Merck Millipore 124011 against the source. Keep (E)-AKTIV unresolved unless equivalence is documented.',
    'dpd-score':'Keep signed DPD, normalized EMT DPD, proliferation and differentiation distinct.',
    'trkb-cells':'Require the TrkB-expressing derivative for a direct answer. Parent cells and primary neurons are separate contexts.',
    'eq-S6':'The denominator requires visual review. Do not use as a numerical expression.'};
  const roles={'Drug / perturbation':'Intervention','Protein / pathway':'Molecular context',Complex:'Assembly',Measurement:'Readout','Cell model':'Experimental system',Equation:'Mathematical definition',Parameter:'Parameter',Condition:'Condition',Method:'Method',Data:'Data source',Resource:'Resource'};
  const normalize=s=>String(s).normalize('NFKC').replace(/[‐‑–—−]/g,'-').replace(/-\s+(?=[a-z])/g,'').replace(/\s+/g,' ').toLowerCase();
  const corpus=data.documents.flatMap(d=>d.pageText.map((text,i)=>({doc:d.id,page:i+1,text:normalize(text)})));
  const seed=id=>policy.identity.verifiedSourceSeeds.find(s=>s.cardId===id);
  function profile(c,edits={}){
    const s=seed(c.id), eq=c.kind==='Equation', step=data.steps.includes(c);
    let primary=c.title.split(' · ')[0].replace(/\s+module$/,'');
    if(c.origin)primary=c.title;if(eq)primary=c.title.split(' · ').slice(1).join(' ')||c.summary;
    const def=vocab[c.id]||[primary,...(s?.verifiedAliases||[])];
    const terms=edits[c.id]?.terms?.length?edits[c.id].terms:def;
    return {id:c.id,name:c.title,role:step?'Research question':roles[c.kind]||c.kind,terms,
      exclude:edits[c.id]?.exclude||[],registry:edits[c.id]?.registry||'',userEdited:!!edits[c.id],supplier:s?.supplier,code:s?.catalogNumber,verifiedAliases:s?.verifiedAliases||[],
      boundary:boundaries[c.id]||(eq?'Search by method, variables and assumptions. Equation numbers are local.':c.kind==='Drug / perturbation'?'Separate the substance, its components, forms and tested combinations.':'Check identity in context before merging.'),
      steps:c.steps||[],refs:c.refs||[],note:c.detail||c.summary};
  }
  function hits(p){
    let out=[];
    const regex=p.terms.filter(t=>t.length>=3).map(t=>new RegExp('(?:^|[^a-z0-9])('+normalize(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^a-z0-9])'));
    for(const page of corpus){
      if(page.doc==='main'&&[11,19].includes(page.page)||page.doc==='supp'&&page.page>=14||page.doc==='review'&&page.page===11)continue;
      for(const rx of regex){const m=rx.exec(page.text);if(m){out.push({...page,text:page.text.slice(Math.max(0,m.index-40),m.index+80),term:m[1]});break}}
    }
    return out;
  }
  function plan(cards,edits={},mode='together',manual=null){
    const profiles=cards.map(c=>profile(c,edits)), ids=cards.map(c=>c.id), has=x=>ids.includes(x);
    const drugs=cards.filter(c=>c.kind==='Drug / perturbation'), models=cards.filter(c=>c.kind==='Cell model');
    const order=cards.map((c,i)=>({c,p:profiles[i]}));
    const clauses=[];
    if(has('trkb-dimer'))clauses.push('What evidence establishes TrkB homodimers before and after '+(has('bdnf')?'BDNF':'ligand')+' stimulation? Distinguish dimer abundance from receptor phosphorylation and report localisation.');
    if(has('bdnf'))clauses.push('Check BDNF concentration, time and temperature against results, methods and figure captions. Preserve unresolved differences.');
    if(has('dpd-score')||has('dpd'))clauses.push('Compare DPD definitions, direction, normalization and independent phenotypic validation.');
    if(drugs.length>1)clauses.push(mode==='compare'?'Compare individual treatment arms, preferring head-to-head evidence.':mode==='separate'?'Review each substance independently.':'Require tested co-administration for a direct answer on the combination. Report single agents separately.');
    if(drugs.length)clauses.push('Resolve identity, tested forms, supplier codes and components. Separate unresolved materials and combinations.');
    if(models.length)clauses.push('Check the specified cell system in Methods. List different models separately.');
    for(const {c,p} of order){
      if(data.steps.includes(c))clauses.push(c.summary);
      if(c.kind==='Equation')clauses.push('Compare '+p.terms[0]+' by purpose, definitions and assumptions across notations. '+c.summary);
      if(boundaries[c.id]&&!['bdnf','trkb-dimer','dpd-score'].includes(c.id))clauses.push(boundaries[c.id]);
    }
    const label=profiles.map(p=>p.name).join(mode==='compare'?' vs ':mode==='separate'?'; ':' + ');
    const generated=cards.length?['Review '+label+'.',...clauses,'Report observed outcomes, null and conflicting evidence, controls, units and limitations. Cite exact source locations. Compare with cSTAR where applicable.'].join(' '):'';
    const query=manual??generated;
    const branches=[],seen=new Set();
    function add(role,text,needed=[]){text=text.trim();if(!text||seen.has(text))return;seen.add(text);branches.push({role,text,required:needed})}
    const quote=s=>'"'+s.replace(/["\r\n]/g,' ').trim()+'"';
    function term(p){let t=p.terms.map(quote);return (t.length>1?'('+t.join(' OR ')+')':t[0])+(p.exclude.length?' NOT ('+p.exclude.map(quote).join(' OR ')+')':'')}
    if(manual!==null)add('Manual query',query);
    if(mode!=='separate'&&profiles.length>1)add(mode==='compare'?'Comparison':'Combined',profiles.map(term).join(' AND '),ids);
    if(has('trkb-dimer'))add('Assembly mechanisms','(TrkB OR NTRK2) AND (dimer* OR oligomeri*)'+(has('bdnf')?' AND BDNF':''),['trkb-dimer']);
    if(has('aktiv'))add('Material identity','"AKT inhibitor IV" AND (124011 OR Millipore)',['aktiv']);
    const relaxed=order.filter(x=>x.c.kind!=='Cell model'&&!data.steps.includes(x.c));
    if(mode!=='separate'&&relaxed.length>=2&&relaxed.length<cards.length)add('Check context in full text',relaxed.map(x=>term(x.p)).join(' AND '),ids);
    for(const p of profiles)add(p.role+' · '+p.name,term(p),[p.id]);
    return {format:'cstar-plan-v2',mode,query,manual:manual!==null,profiles,branches,requirements:clauses,levels:policy.evidenceLevels,coverage:'Proposed queries. No search implied.'};
  }
  function match(result){
    const weights=[30,30,25,15],names=['object identity','question','experimental','comparison'];
    const c=names.map((n,i)=>result.criteria.find(x=>x.name.trim().toLowerCase().startsWith(n)||x.name.toUpperCase()==='C'+(i+1)));
    const values=c.map((x,i)=>{
      if(!x||!x.explanation?.trim()||!x.evidence?.trim()||!Number.isFinite(x.score)||x.score<0||x.score>1||Math.abs(x.score*20-Math.round(x.score*20))>1e-6)return null;
      return i===0&&result.identityUnresolved?Math.min(.5,x.score):x.score
    });
    const weight=values.reduce((t,v,i)=>t+(v===null?0:weights[i]),0);
    const valid=!result.reference&&result.basis!=='Title only'&&values[0]!==null&&values[1]!==null&&weight>=75;
    const raw=valid?values.reduce((t,v,i)=>t+Math.round((v||0)*20)*weights[i],0)*5/weight:null;
    return {weight,raw,value:valid?5*Math.floor(raw/5+.50000000001):null,provisional:weight<100||result.basis!=='Full text',unknownDirectness:values[2]===null,values};
  }
  return {profile,plan,match,hits,map,normalize};
})();
