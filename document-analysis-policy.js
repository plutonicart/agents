/* Shared, mandatory policy for the future Claude document-analysis endpoint.
   This is a contract, not an AI executor. Separate from external discovery. */
window.CSTAR_DOCUMENT_ANALYSIS_POLICY = Object.freeze({
  id: "cstar-closed-corpus-extraction",
  version: "1.0.0",
  appliesTo: ["research", "omics"],
  operation: "analyze_loaded_documents",
  discoveryOperation: "find_studies",
  corpus: "Only the files currently selected under Loaded files, identified by stable IDs and versions or hashes.",
  mandatory: [
    "Analyze means closed-corpus extraction. Read all accessible pages of the currently loaded documents, including methods, captions, figures, tables and supplementary material. Never prefill from a generic scientific taxonomy, model knowledge, previous analyses, search results or external databases.",
    "Publish a card only when the loaded source explicitly uses, reuses, defines, models, derives, or substantively discusses the named entity, modality, method, parameter or finding. A bibliography entry, incidental keyword or plausible related concept alone is insufficient. Omit unsupported terms and empty groups. Do not infer an omics modality from a related biological word.",
    "For every card, workflow step and substantive claim, supply at least one verified evidence reference: current document ID, 1-based physical PDF page (or exact non-PDF location), section, figure/table/equation when applicable, and a short supporting excerpt or faithful evidence description. Verify that the referenced page actually supports the statement, not just the term. Never fabricate citations.",
    "Classify each evidence item by its actual role and keep roles separate: experimental_used, reused_dataset, author_derived, modeled, described, discussed, hypothesis, referenced_resource. A discussion, review example, model, simulation or inferred network is not an experiment or a direct measurement. A referenced dataset is not a retrieved dataset. A reviewed method is not a method used by the current authors unless the source establishes that.",
    "Research mode: extract actual question, workflow, biological entities, complexes, drugs, reagents, experimental conditions, analytical methods, results, models and numbered equations. Retain source notation, units, variables and equation numbers; distinguish measured values, computed values, predictions and future research. Do not complete missing equations or model assumptions. Preserve original figure/equation images if extraction is unreliable.",
    "Omics mode: extract only supported omics types, biological systems, measured features, interventions, platforms, processing, quality metrics and dataset provenance. Mark merely discussed modalities and methods as Discussed, never as measured datasets. Distinguish gene-expression descriptors from measured kinase phosphorylation. Do not treat repositories as biological entities or modalities.",
    "Normalize spelling, case and typography and deduplicate only demonstrably identical concepts. Keep source wording and evidence. Do not invent synonyms, drug aliases, targets, identifiers, concentrations, doses, model identities, timings or assay types. Preserve different molecular forms, cell contexts and experimental arms. Unknown fields remain unknown; absence is not a negative result.",
    "External references and repository identifiers explicitly reported in the corpus may be recorded as referenced resources only. Do not imply external file access or query results. External discovery is a separate, explicitly initiated Find studies operation, governed by user-selected Data sources and search policy; its findings and user-entered terms must not populate the extracted document catalog automatically.",
    "For each current input file, record readable and unreadable pages, OCR/figure limitations and unresolved ambiguities. If evidence cannot be checked, withhold the candidate from the confirmed catalog; do not mark analysis Complete when required source coverage remains incomplete.",
    "When Loaded files change, invalidate the current extraction and require a fresh analysis. Revalidate each card against the new corpus; remove entities with no remaining evidence. Never reuse stale cards from removed documents. Keep saved analyses as dated, versioned snapshots, not current findings.",
    "Before returning output, validate document membership, location, explicit evidence, classification, source-faithful wording, deduplication and absence of speculative cards. Reject unsupported entries rather than filling the UI. Report missing data and limitations; no claim of raw-data processing, calculations or experiments without actual execution."
  ],
  roles: {
    experimental_used: "Used in source-reported experiments",
    reused_dataset: "Previously generated data reused by the authors",
    author_derived: "Author-derived metric or analysis",
    modeled: "Model / simulation reported by the authors",
    described: "Source-reported entity, question or method; not necessarily measured",
    discussed: "Discussed in the source; not demonstrated in its experiments",
    hypothesis: "Hypothesis or proposed future work",
    referenced_resource: "Resource cited by the source; retrieval not established"
  },
  outputContract: {
    format: "cstar-document-analysis-v1",
    required: ["mode","corpus","coverage","workflow","objects","datasets","limitations","status"],
    corpusEntry: ["documentId","filename","versionOrHash","pageCount"],
    coverageEntry: ["documentId","checkedLocations","unreadableLocations","limitations"],
    cardRequired: ["id","title","kind","sourceWording","summary","sourceRole","refs"],
    refRequired: ["documentId","location","evidence","role"],
    pdfLocation: {page:"1-based physical PDF page",section:"when available",figureTableEquation:"when applicable"},
    statuses: ["complete","partial","failed"],
    acceptance: "No confirmed card or scientific claim without verified evidence in this exact input corpus; no external or manually entered search leads may be counted as extracted."
  }
});

// Request manifest only. A future adapter must transfer the actual selected file
// bytes separately; it must not treat a filename as document content.
window.CSTAR_makeDocumentAnalysisRequest = async function(mode, bundled, uploaded) {
  const corpus = bundled.map(d=>({
    documentId:d.id, filename:d.file, versionOrHash:"sha256:"+d.sha256,
    pageCount:d.pages, path:d.path, inputKind:"bundled_pdf"
  }));
  for (const [index,item] of uploaded.entries()) {
    const file=item.file;
    let version = "local:"+file.name+":"+file.size+":"+file.lastModified;
    if(globalThis.crypto?.subtle){
      const hash=await crypto.subtle.digest("SHA-256",await file.arrayBuffer());
      version="sha256:"+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");
    }
    corpus.push({documentId:item.id||"upload-"+(index+1),filename:file.name,versionOrHash:version,
      pageCount:Array.isArray(item.report?.pages)?item.report.pages.length:item.report?.isPdf?item.report.pages:null,
      inputKind:"local_upload",bytesRequired:true});
  }
  return {format:"cstar-document-analysis-request-v1",operation:"analyze_loaded_documents",mode,corpus,
    policy:window.CSTAR_DOCUMENT_ANALYSIS_POLICY,execution:"not_connected",
    note:"Provide actual file bytes for every manifest entry to the analysis endpoint. No external discovery or data retrieval is authorized by this request."};
};
