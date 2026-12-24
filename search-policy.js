window.RESEARCH_SEARCH_POLICY = {
  "id": "cstar-drug-and-experimental-evidence",
  "version": "1.3.0-web",
  "instructionFile": "README.md",
  "appliesTo": "Drug-related research questions, including manually written queries; extract experimental outcomes wherever relevant.",
  "executionStatus": "R085 Web demo. Saved collections and browser-only PDF text indexing. No live AI or automatic database retrieval.",
  "identity": {
    "expandVerifiedSynonyms": true,
    "includeTradeNamesAndResearchCodes": true,
    "verifyAgainstPrimarySourcesOrRegistries": true,
    "keepCatalogNumbersSupplierScoped": true,
    "preserveSaltIsomerAndFormulationDifferences": true,
    "requireIdentitySource": true,
    "unresolvedIdentity": "Keep separate and report ambiguity; do not merge on name resemblance.",
    "verifiedSourceSeeds": [
      {
        "cardId": "trametinib",
        "name": "Trametinib",
        "verifiedAliases": [
          "GSK1120212"
        ],
        "supplier": "Selleckchem",
        "catalogNumber": "S2673",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "gefitinib",
        "name": "Gefitinib",
        "verifiedAliases": [
          "ZD-1839"
        ],
        "supplier": "Selleckchem",
        "catalogNumber": "S1025",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "sp600125",
        "name": "SP600125",
        "verifiedAliases": [],
        "supplier": "Selleckchem",
        "catalogNumber": "S1460",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "jnkin8",
        "name": "JNK-IN-8",
        "verifiedAliases": [],
        "supplier": "Selleckchem",
        "catalogNumber": "S4901",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "aktiv",
        "name": "AKT inhibitor IV",
        "verifiedAliases": [],
        "supplier": "Merck Millipore",
        "catalogNumber": "124011",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "ly2584702",
        "name": "LY2584702",
        "verifiedAliases": [],
        "supplier": "Selleckchem",
        "catalogNumber": "S7698",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      },
      {
        "cardId": "bid1870",
        "name": "BI-D1870",
        "verifiedAliases": [],
        "supplier": "Selleckchem",
        "catalogNumber": "S2843",
        "source": {
          "documentId": "main",
          "path": "sources/main.pdf",
          "pdfPage": 16,
          "section": "Methods / Inhibitors and reagents"
        }
      }
    ]
  },
  "searchBranches": {
    "sameSubstance": true,
    "activeIngredientsIndividually": true,
    "exactCombinations": true,
    "componentCombinations": "Search relevant reported combinations; do not assume all possible mixtures were tested.",
    "excipients": "Search only when relevant to the question; label their role separately.",
    "metabolites": "Keep separate from ingredients and parent substances.",
    "structuralAnalogs": {
      "enabledByDefault": false,
      "label": "Structural relationship / hypothesis",
      "requireVerifiedStructure": true
    }
  },
  "matchRelations": [
    "same_substance",
    "separate_ingredient",
    "tested_combination",
    "related_chemical_form",
    "structural_analog",
    "unresolved"
  ],
  "evidenceLevels": [
    "cell_free",
    "cell_culture",
    "organoid",
    "ex_vivo",
    "animal",
    "human_observational",
    "human_interventional",
    "computational"
  ],
  "evidenceRules": {
    "searchAcrossLevels": true,
    "treatComputationalAsExperimental": false,
    "classifyEachExperimentSeparately": true,
    "retainOutcomes": [
      "positive",
      "negative",
      "no_detected_effect",
      "mixed",
      "inconclusive",
      "adverse_effects"
    ],
    "includeContradictoryStudies": true,
    "includeTrialRegistryResultsWhenAvailable": true,
    "trialWithoutPostedResults": "Report study status and unavailable results; never infer an outcome.",
    "missingFields": null,
    "neverTransferEffectsBetweenLevelsOrComponents": true
  },
  "extraction": {
    "forEachExperiment": [
      "reported_substance_and_identity",
      "match_relation",
      "evidence_level",
      "model_species_or_population",
      "disease_or_cell_state",
      "study_design_and_sample_size",
      "dose_or_concentration_with_units",
      "route_or_exposure_method",
      "duration_and_timepoints",
      "comparator",
      "measured_endpoint",
      "result_with_units_and_uncertainty_if_reported",
      "adverse_findings",
      "source_location",
      "access_basis",
      "limitations"
    ],
    "sourceLocation": [
      "publication_or_trial_id",
      "url",
      "section",
      "pdf_page_or_figure_or_table",
      "text_quote",
      "verified_bookmark_targets",
      "bookmark_verification_status_and_date"
    ],
    "sourceAccess": [
      "Full text",
      "Abstract",
      "Title only"
    ]
  },
  "resultContract": {
    "format": "cstar-agent-results-v1",
    "summary": "Describe what was tested and found; keep different experimental levels and conditions identifiable.",
    "criteria": "Use separate evidence entries for distinct experiments or claims; record context, outcomes, missing fields and exact source locations in explanation/evidence.",
    "identityEvidence": "Explain each drug-match relationship in criteria; identify the source that confirms synonyms or ingredient composition.",
    "matchMeaning": "Relevance to the query, not efficacy, clinical benefit or certainty of evidence.",
    "titleOnly": "Do not infer doses, results or study level from a title. Leave match unassessed.",
    "sourceReviewMatch": "For a saved source-comparison question, use the source-review-v1 profile in MATCH_RULES_RU.md: C4 = Comparison of source passages (15%). The other weights and minimum assessment requirements are unchanged. Report Values differ separately, preserve unresolved values and never penalize relevance solely for disagreement."
  },
  "searchAudit": {
    "deduplicateBy": [
      "DOI",
      "PMID",
      "trial_registration_id",
      "verified_publication_identity"
    ],
    "retainDistinctExperiments": true,
    "record": [
      "search_date",
      "sources_searched",
      "search_terms_and_aliases",
      "access_limits",
      "coverage_gaps"
    ],
    "absenceOfResults": "No relevant results found in searched sources; never claim that no studies exist."
  },
  "prompt": {
    "drugRelevantStepIds": [
      "perturb",
      "validate",
      "synergy",
      "melanoma",
      "emt",
      "outlook"
    ],
    "drugExpansion": "For drugs, resolve the exact substances and verified synonyms, trade names and research codes; search individual active ingredients and tested combinations. Distinguish the same substance, a component, a combination and a structural analog, with sources for identity. Do not equate salts, isomers or formulations without verification.",
    "experimentalEvidence": "Find and report measured outcomes across cell-free assays, cell cultures, organoids, ex vivo tissues, animals and human observational/interventional studies where relevant; label computational predictions separately. Include negative, null, conflicting and adverse findings. For each experiment, record the model, design, dose/concentration and units, duration, comparator, endpoint, observed result and exact source location; mark missing data explicitly."
  },
  "agentInstructions": [
    "Read the user query and selected research context. Apply the drug rules when the question concerns drugs, including in manually written queries. In bounded pilot mode, use only pilotSearch targets; all broader discovery branches are disabled.",
    "Resolve identities before expanding search terms. Confirm synonyms and ingredient roles with a primary source or chemical/drug registry. Preserve ambiguous matches.",
    "Search the same substance, individual active components and relevant combinations as separate branches. Use structural similarity only as an explicitly requested, separately labelled extension.",
    "Search all relevant experimental levels. Read available methods and results; an overview, title or mere mention of a molecule is not experimental evidence.",
    "Extract each experiment with its conditions, outcome and exact source. Preserve negative, null, adverse, mixed and contradictory results.",
    "Keep cellular, animal and human evidence distinct. Never attribute a component result to a combination or a structural-analog result to the original substance.",
    "Deduplicate publications by stable identifiers while keeping distinct experiments. Label evidence access, missing values and retrieval gaps.",
    "Create separate verifiable source bookmarks for each experiment or claim. Follow sourceBookmarks: inspect real HTML IDs or PDF locations, retain text/context, open and verify the actual target after loading. Never fabricate anchors or call an article-start link a precise location. Return a cstar-source-bookmarks-v1 companion, marking unverified/unavailable targets honestly.",
    "Return the existing cstar-agent-results-v1 summary and criteria fields with explicit identity and experimental evidence. Match scores describe relevance only."
  ],
  "sourceBookmarks": {
    "instructionFile": "SOURCE_BOOKMARKS_INSTRUCTIONS_RU.md",
    "companionFormat": "cstar-source-bookmarks-v1",
    "requirePerExperiment": true,
    "requirePerClaimWhenLocationsDiffer": true,
    "priority": [
      "verified_internal_document_annotation",
      "verified_html_id",
      "browser_verified_text_fragment_with_html_anchor_fallback",
      "verified_pdf_page"
    ],
    "requiredFields": [
      "publication_id",
      "document_version_or_hash_when_available",
      "source_url",
      "target_url",
      "target_kind",
      "section_or_figure_or_table_or_pdf_page",
      "text_quote_exact_and_disambiguating_context",
      "verification_status",
      "verification_date",
      "verification_method"
    ],
    "verification": [
      "Confirm publication identity and the precise claim in the actual source, not a search snippet.",
      "Never invent HTML IDs, figure URLs, paragraph numbers or PDF pages. Inspect the document structure.",
      "Open each target URL and wait for redirects, dynamic content and scrolling to settle. Confirm the target exists, is visible in the viewport, and contains or locates the supporting evidence. HTTP 200 and a fragment string are insufficient.",
      "For PDF, distinguish one-based file page from printed page; retain a normalized bounding box and text quote when available. Page-only links must be labelled page-only.",
      "Preserve separate bookmarks for methods, results, figures and supplements when needed. A figure caption may not establish every numerical claim.",
      "If the target cannot be checked, store unverified or unavailable plus the reason; never report verified by inference."
    ],
    "statuses": [
      "browser_verified",
      "document_verified_only",
      "unverified",
      "unavailable"
    ],
    "fallback": "Never silently replace a failed precise link with the article start. Label an abstract or publication fallback accurately. Where legally available, offer a versioned internal source with exact text/area highlight.",
    "uiLabels": "Use uniform visible labels Go to source and, when a verified figure target exists, Go to Figure. Preserve actual target scope (abstract, section, figure, PDF page or unverified publication fallback) in the tooltip and accessible name. Uniform wording must never turn an unverified target into a verified one.",
    "prototypeSupport": "R040 Web supports curated source targets, document regions and local evidence verification. External bookmarks require a fresh inspection before being labelled verified."
  },
  "pilot": {
    "format": "cstar-bounded-pilot-v1",
    "instructionFile": "PILOT_SEARCH_RULES_RU.md",
    "explicitSubmit": true,
    "maxGeneralSearchQueries": 0,
    "maxNewSourceRecords": 0,
    "precedence": "First live pilot MUST use the approved per-scenario pilotSearch manifest. No arbitrary search, new sources or automatic widening by the general policy. Unknown scenario requires an approved plan; honor manual Data sources and verified spending limits.",
    "execution": "Contract only. No live provider requests in this web build."
  },
  "review": {
    "relationship": [
      "Direct",
      "Related",
      "Not tested",
      "Unclear"
    ],
    "verdictWhenDirect": [
      "Supports",
      "Conflicts with",
      "Inconclusive"
    ],
    "compareAt": "claim",
    "relevanceAt": "publication",
    "missing": "unknown"
  }
};

// Rules for Analyze, distinct from external Find studies.
window.RESEARCH_SEARCH_POLICY.documentAnalysis = window.CSTAR_DOCUMENT_ANALYSIS_POLICY;
