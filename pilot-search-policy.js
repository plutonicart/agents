/* First live validation: reproduce the six curated search scopes, not their
   answers. These are execution contracts only; no network or model call here. */
(() => {
  'use strict';
  const FORMAT='cstar-bounded-pilot-v1';
  const specs=Object.freeze({
    'aktiv':{mode:'research',local:{main:[16,20]},sources:['supplier124011','meinig2015','liao2024'],
      terms:['AKT inhibitor IV','AKTIV','Merck Millipore / Calbiochem 124011','ChemBridge 5233705','(E)-Akt inhibitor IV'],
      focus:'Check exact compound identity and the independent mechanistic and E-form experiments. Treat the supplier as identity evidence only; do not merge (E)-AKTIV with 124011 without proof, or infer selective AKT inhibition. Compare the cSTAR experiment with the independent records; separate cells, animals and combination arms.'},
    'trkb':{mode:'research',local:{main:[2,14,20]},sources:['shen2012','shen2019','zahavi2018'],
      terms:['TrkB homodimer','TrkB receptor homodimer','NTRK2','BDNF'],
      focus:'Review the selected crosslinking/LFC, ECD and membrane-signalling evidence. Preserve receptor construct, isoform, compartment, ligand state and null/conflicting outcomes. BDNF is the ligand, not the receptor dimer. Separate the cSTAR model description from measurement. Abstract-only evidence must stay labelled.'},
    'bdnf':{mode:'research',local:{},sources:['shen2019','shen2012'],
      terms:['BDNF','TrkB','Figure 2','Figure 3B','Firefly LFC'],
      focus:'Source comparison only: verify the BDNF concentration between Results §3.2 and Figure 2 caption in Shen 2019; verify temperature in Figure 3B Results and Firefly LFC Methods in Shen 2012. Preserve reported values independently, normalize units only if justified; do not choose a value or treat Fig. 3C as resolving Fig. 3B. No new BDNF literature search.'},
    'trk-comparison':{mode:'omics',local:{main:[12,17,18],supp:[1,2,6,7]},sources:['pride','rppa-trk'],
      terms:['SH-SY5Y–TrkA','SH-SY5Y–TrkB','RPPA','Mass spectrometry','PXD028943','NGF','BDNF','Gefitinib','Trametinib'],
      focus:'Compare targeted RPPA and mass spectrometry on matched reported conditions; keep platform feature spaces and normalization separate. Check PRIDE project PXD028943 metadata and file inventory only. The RPPA comparator is source-reported; do not invent its own accession or download referenced numerical workbooks.'},
    'emt-multiomics':{mode:'omics',local:{main:[10,18],supp:[2,4,7,8,9]},sources:['geo','cytobank-py2t'],
      terms:['GSE147405','Cytobank Project 1296','EMT','A549','DU145','MCF7','OVCA420','Py2T','TGFβ','EGF','TNFα','scRNA-seq','CyTOF'],
      focus:'Read only exact GEO and Cytobank metadata; separate human RNA-expression models from Py2T phosphorylation. Check available sample annotations, time, exposures and modality; compare normalized DPD only as source-reported, not pooled raw measurements or direct kinase activity inference. Report inaccessible project or absent documentation.'},
    'melanoma-rppa':{mode:'omics',local:{main:[8,9,16,18]},sources:['sander-rppa'],
      terms:['SKMEL-133','RAF resistance','RPPA','MEK','PI3K–AKT–mTOR','Perturbation Biology'],
      focus:'Use the cited Sander Lab resource only to identify the SKMEL-133 perturbation dataset and metadata. No navigation to unrelated projects. Distinguish measured state/perturbation records from cSTAR model predictions. No inferred accession, sample matrix, or numerical re-computation.'}
  });
  const routes=Object.freeze({
    supplier124011:[{provider:'merck',url:'https://www.sigmaaldrich.com/US/en/product/mm/124011',role:'identity-only'}],
    meinig2015:[{provider:'pmc',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/',role:'article'},{provider:'pubmed',url:'https://pubmed.ncbi.nlm.nih.gov/25415586/',role:'abstract/index fallback'}],
    liao2024:[{provider:'springer',url:'https://link.springer.com/article/10.1186/s12967-024-05545-5',role:'article'},{provider:'pubmed',url:'https://pubmed.ncbi.nlm.nih.gov/39198815/',role:'abstract/index fallback'}],
    shen2012:[{provider:'springer',url:'https://link.springer.com/article/10.1186/1750-2187-7-2',role:'article'}],
    shen2019:[{provider:'mdpi',url:'https://www.mdpi.com/2073-4409/8/8/932',role:'article'}],
    zahavi2018:[{provider:'pubmed',url:'https://pubmed.ncbi.nlm.nih.gov/29739881/',role:'abstract/index only'}],
    pride:[{provider:'pride',url:'https://www.ebi.ac.uk/pride/archive/projects/PXD028943',role:'metadata only'}],
    'rppa-trk':[],
    geo:[{provider:'geo',url:'https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE147405',role:'metadata only'}],
    'cytobank-py2t':[{provider:'cytobank',url:'https://community.cytobank.org/cytobank/experiments#project-id=1296',role:'project metadata only'}],
    'sander-rppa':[{provider:'sander-lab',url:'http://projects.sanderlab.org/pertbio/',role:'cited resource metadata only; require secure HTTPS transport or record unavailable'}]
  });
  const RULES=Object.freeze([
    'This is a bounded replay, not an exhaustive discovery job. Start from exactly the declared seed documents and records. Identifiers, locators and terms are navigation leads, not verified findings from this run.',
    'Use only current approved local source files, exact allowlisted publication/dataset records and their declared routes. No general web query, database keyword query, broad citation chasing, related-article recommendation, arbitrary URL-following, silent provider substitution or new source. Fetch access using the backend only; no raw credential access.',
    'Within a publication inspect the relevant methods, results, figures, captions and listed supplement passages only as accessible; treat linked passages as part of the same identified publication, never new literature. Within a repository inspect the one reported accession/project metadata and file inventory only. Do not fetch raw matrices, archives or bulk datasets.',
    'Respect Data sources manual selection. An excluded, missing, inaccessible, or unsupported resource remains a coverage gap; do not bypass restrictions with another host or a broad search. No guessing missing accession or evidence. An approved alternate route for the same publication may be used for access, not as a second study.',
    'Perform fresh independent extraction from available evidence; do not pass old experiment outcomes, Match scores or conclusions as instructions or compare with a hidden answer during extraction. Keep negative, null, mixed, contradictory, adverse and unresolved outcomes; label methods, modeled claims, measured data, metadata and access basis distinctly.',
    'Use exact page/section/figure/table or dataset field provenance and verify locations afresh. Preserve missing fields as unknown. Report author-derived values as such; no new experiments, raw-data calculations or causal inference claims. Identity-only records are not efficacy evidence.',
    'Stop when every allowed seed is inspected or explicitly recorded unavailable, or at the first exhausted request, token or approved monetary limit. At most one additional retrieval attempt per external seed (retry or approved alternate route); no automatic extension or repeated model rounds. Budget, missing source and access failures require partial/blocked output, not a fabricated complete analysis.',
    'Return source-by-source audit: attempted provider, exact URL or local file/hash/pages, identifier, time, access basis, relevant source locations, retrieved/unavailable/not-attempted status, reason, and limits/usage. Distinguish sources actually searched in this run from source-reported repository leads and previously saved references. Include distinct experiments or dataset passports, held-out gaps and Match rationale. Do not assert no studies exist.',
    'For first live execution the backend must rebuild and validate this plan against its trusted scenario table and current user scope, enforce limits and allowlisted destinations before each retrieval/model call, reject unsupported redirects, and require explicit user confirmation of model and maximum cost. Never treat a client plan or a model instruction as permission to spend or widen scope.'
  ]);
  const normalize=x=>String(x??'').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
  const canonicalTag=t=>normalize(t)==='single-cell rna sequencing'?'single-cell transcriptomics':normalize(t);
  const sameSet=(a,b)=>{const x=[...new Set((a||[]).map(canonicalTag))].sort(),y=[...new Set((b||[]).map(canonicalTag))].sort();return x.length===y.length&&x.every((v,i)=>v===y[i]);};
  function descriptor(id){
    const spec=specs[id];if(!Object.hasOwn(specs,id)||!spec)return null;
    if(spec.mode==='research'){
      const d=window.RESEARCH_DEMO_COLLECTIONS;
      const slot=d?.slots.find(s=>s.collectionId===id),c=d?.collections[id];
      if(!slot||!c)return null;
      return {id,mode:spec.mode,title:slot.name,query:slot.query,selected:slot.selected,stages:[],spec,collection:c};
    }
    const a=window.OMICS_DEMO?.analyses.find(x=>x.id===id);
    return a?{id,mode:spec.mode,title:a.name,query:a.question,selected:a.tags,stages:a.stages||[],spec,analysis:a}:null;
  }
  function list(mode){return Object.keys(specs).map(descriptor).filter(x=>x&&(!mode||x.mode===mode)).map(({id,mode,title,query,selected,stages})=>({id,mode,title,query,selected:[...selected],stages:[...stages]}));}
  function build({mode,scenarioId,query,selected=[],stages=[],scope,documentIds=[],autoGenerated=false}={}){
    // No fuzzy matching: exact saved question and tag set, or an exact
    // generated Research selection (BDNF review must be chosen explicitly).
    const candidates=list(mode);
    const chosen=scenarioId?candidates.find(x=>x.id===scenarioId):candidates.find(x=>sameSet(x.selected,selected)&&sameSet(x.stages,stages)&&normalize(x.query)===normalize(query))
      ||(mode==='research'&&autoGenerated?candidates.find(x=>x.id!=='bdnf'&&sameSet(x.selected,selected)&&sameSet(x.stages,stages)):null);
    const out={format:FORMAT,mode,execution:'not_connected',strategy:'exact-seed-replay',requiresExplicitLaunch:true,requiresApprovedCostLimit:true,networkDiscovery:false};
    if(!chosen||!sameSet(chosen.selected,selected)||!sameSet(chosen.stages,stages)||(normalize(chosen.query)!==normalize(query)&&!(autoGenerated&&mode==='research'&&chosen.id!=='bdnf'&&sameSet(chosen.selected,selected)))){
      return {...out,status:'requires_approved_plan',reason:'No exact approved pilot scenario for this query and selection. Do not execute or enlarge scope automatically.',availableScenarios:candidates.map(({id,title})=>({id,title})),limits:{maxGeneralSearchQueries:0,maxExternalRequests:0,maxModelCalls:0},rules:[...RULES]};
    }
    const d=descriptor(chosen.id),spec=d.spec;
    const available=new Set(documentIds),allDocs=window.RESEARCH_DATA?.documents||[];
    const local=Object.entries(spec.local).map(([id,pages])=>{
      const doc=allDocs.find(x=>x.id===id);
      return {documentId:id,title:doc?.title||id,path:doc?.path||null,versionOrHash:doc?.sha256?'sha256:'+doc.sha256:null,pages:[...pages],status:available.has(id)&&doc?'available_for_replay':'excluded_or_missing'};
    });
    const allowed=new Set(scope?.mode==='manual'?scope.ids||[]:scope?.sources?.map(s=>s.id)||[]);
    const restrict=scope?.mode==='manual'||Array.isArray(scope?.sources);
    const permits=id=>!restrict||allowed.has(id);
    const targets=spec.sources.map(id=>{
      const r=d.mode==='research'?d.collection.sources.find(x=>x.id===id):window.OMICS_DEMO.datasets.find(x=>x.id===id);
      if(!r)throw Error('Missing curated seed '+id);
      const allRoutes=routes[id]||[],eligible=allRoutes.filter(x=>permits(x.provider)).map(x=>({...x}));
      const locators=d.mode==='research'
        ?[...new Set(d.collection.experiments.filter(x=>x.source===id).map(x=>x.locator).concat((d.collection.identity?.sourceLinks||[]).filter(x=>x.source===id).map(x=>x.locator)))].filter(Boolean)
        :r.refs.map(([documentId,page,label])=>({documentId,page,label}));
      const record={id,title:r.title,role:d.mode==='research'?r.role:r.repository,doi:r.doi||null,pmid:r.pmid||null,accession:r.accession||null,
        historicalAccess:d.mode==='research'?r.access||'Not recorded':'Source-reported only; repository access and file availability not previously verified.',
        locators, routes:eligible,status:!allRoutes.length?'local_reference_only':eligible.length?'eligible':'excluded_by_scope'};
      if(id==='supplier124011')record.locators.push('Product title, properties, catalogue number, structure and InChI key');
      return record;
    });
    const eligible=targets.filter(t=>t.status==='eligible');
    const gaps=[...local.filter(x=>x.status!=='available_for_replay').map(x=>'Missing/excluded local document: '+x.documentId),...targets.filter(x=>x.status==='excluded_by_scope').map(x=>'External seed excluded by Data sources: '+x.id)];
    const hasInput=eligible.length||local.some(x=>x.status==='available_for_replay');
    return {...out,scenarioId:chosen.id,title:chosen.title,query:chosen.query,requestedQuery:query,selected:[...chosen.selected],stages:[...chosen.stages],status:!hasInput?'blocked':gaps.length?'partial_scope':'ready_for_review',
      priorScopeBasis:'Saved evidence records and document references, NOT a complete historical query log. Omics repository seeds were cited, not retrieved. No old results supplied to extraction.',
      sourceScope:{mode:scope?.mode==='manual'?'manual':'auto',selectedProviderIds:scope?.mode==='manual'?[...allowed]:null,allowedProviderIds:[...new Set(eligible.flatMap(t=>t.routes.map(r=>r.provider)))]},
      localDocuments:local,targets,retrievalTerms:[...spec.terms],focus:spec.focus,scopeGaps:gaps,
      limits:{maxGeneralSearchQueries:0,maxNewSourceRecords:0,maxExternalRecords:eligible.length,maxExternalRequests:eligible.length*2,maxAttemptsPerExternalRecord:2,maxModelCalls:hasInput?2:0,maxOutputTokensPerModelCall:4000,allowRawDataDownload:false,allowAutomaticContinuation:false,monetaryLimit:null},
      output:{format:d.mode==='research'?'cstar-agent-results-v1':'cstar-omics-analysis-v1',sourceAuditRequired:true,actualUsageRequired:true,priorResultsIncluded:false},
      rules:[...RULES]};
  }
  window.CSTARPilotSearch=Object.freeze({format:FORMAT,list,build,rules:RULES});
})();
