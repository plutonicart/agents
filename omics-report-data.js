/* R052: presentation and query structure for the curated R051 evidence.
   All report-level facts derive from the same five source-reported records.
   No repository retrieval or new biological calculations. */
window.OMICS_PRESENTATION = {
  evidenceCards: [
  {
    "id": "omics-phosphoproteomics",
    "title": "Phosphoproteomics",
    "kind": "Omics type",
    "sourceRole": "experimental_used",
    "summary": "Phosphoprotein and phosphosite measurements are used in cSTAR.",
    "detail": "The RPPA phosphoproteomic input and unbiased mass-spectrometry comparison are explicitly described; these modalities are distinct.",
    "refs": [
      {
        "doc": "main",
        "page": 1,
        "label": "Concept of cSTAR: RPPA phosphoproteomic data",
        "role": "experimental_used"
      },
      {
        "doc": "supp",
        "page": 1,
        "label": "MS phosphoproteomics",
        "role": "experimental_used"
      }
    ]
  },
  {
    "id": "omics-proteomics",
    "title": "Proteomics",
    "kind": "Omics type",
    "sourceRole": "experimental_used",
    "summary": "Protein-level molecular measurements are part of the reported workflow.",
    "detail": "The targeted RPPA protein panel and MS phosphoproteomics are reported protein-level measurements; this does not establish a separate whole-proteome dataset.",
    "refs": [
      {
        "doc": "main",
        "page": 17,
        "label": "RPPA protein / phosphoprotein antibody panel",
        "role": "experimental_used"
      },
      {
        "doc": "review",
        "page": 7,
        "label": "MS (phospho)proteomics and reverse protein arrays",
        "role": "experimental_used"
      }
    ]
  },
  {
    "id": "omics-transcriptomics",
    "title": "Transcriptomics",
    "kind": "Omics type",
    "sourceRole": "reused_dataset",
    "summary": "Single-cell expression data are analyzed in the EMT application.",
    "detail": "Expression-derived descriptors support the EMT network analysis; these are not direct phosphorylation readouts.",
    "refs": [
      {
        "doc": "main",
        "page": 10,
        "label": "EMT scRNA-seq application",
        "role": "reused_dataset"
      },
      {
        "doc": "supp",
        "page": 7,
        "label": "Transcriptomic kinase descriptors",
        "role": "reused_dataset"
      }
    ]
  },
  {
    "id": "omics-genomics",
    "title": "Genomics",
    "kind": "Omics type",
    "sourceRole": "discussed",
    "summary": "The opinion discusses the limitations of genomics alone.",
    "detail": "The authors argue for incorporating intermediate molecular processes. No new genomics experiment or dataset is established by this discussion.",
    "refs": [
      {
        "doc": "review",
        "page": 1,
        "label": "Go beyond genomics and gene expression snapshots",
        "role": "discussed"
      }
    ]
  },
  {
    "id": "omics-metabolomics",
    "title": "Metabolomics",
    "kind": "Omics type",
    "sourceRole": "discussed",
    "summary": "Single-cell metabolomics is discussed as an emerging method.",
    "detail": "The opinion mentions developing single-cell metabolomics methods, not a metabolomic dataset analyzed here.",
    "refs": [
      {
        "doc": "review",
        "page": 5,
        "label": "Emerging single-cell omics",
        "role": "discussed"
      }
    ]
  },
  {
    "id": "omics-spatial",
    "title": "Spatial transcriptomics & proteomics",
    "kind": "Omics type",
    "sourceRole": "discussed",
    "summary": "Spatial transcriptomics and proteomics platforms are discussed.",
    "detail": "The opinion describes adding spatial resolution via imaging and omics platforms. No independent spatial omics experiment is reported here.",
    "refs": [
      {
        "doc": "review",
        "page": 5,
        "label": "Spatial transcriptomics and proteomics platforms",
        "role": "discussed"
      }
    ]
  },
  {
    "id": "omics-multiomics",
    "title": "Multi-omics",
    "kind": "Omics type",
    "sourceRole": "discussed",
    "summary": "The opinion discusses multiomics data spaces and cross-modality comparison.",
    "detail": "The authors discuss comparing different omics spaces via normalized phenotypic descriptors; the term does not assert a separately measured multi-omics matrix.",
    "refs": [
      {
        "doc": "review",
        "page": 6,
        "label": "State transition vector in (multi)omics space",
        "role": "discussed"
      },
      {
        "doc": "review",
        "page": 7,
        "label": "Comparison across omics data types",
        "role": "discussed"
      }
    ]
  },
  {
    "id": "omics-mek-inhibitors",
    "title": "MEK inhibitors",
    "kind": "Perturbation",
    "sourceRole": "reused_dataset",
    "summary": "Inhibitor class reported for the melanoma perturbation dataset.",
    "detail": "The SKMEL-133 analysis describes MEK inhibition combined with PI3K, AKT or mTOR inhibition to define apoptotic reference states. Class-level reporting is not a verified list of distinct compounds.",
    "refs": [
      {
        "doc": "main",
        "page": 16,
        "label": "SKMEL-133 reference states and interventions",
        "role": "reused_dataset"
      }
    ]
  },
  {
    "id": "omics-pi3k-inhibitors",
    "title": "PI3K inhibitors",
    "kind": "Perturbation",
    "sourceRole": "reused_dataset",
    "summary": "Inhibitor class reported for the melanoma perturbation dataset.",
    "detail": "The SKMEL-133 analysis describes MEK inhibition combined with PI3K, AKT or mTOR inhibition to define apoptotic reference states. Class-level reporting is not a verified list of distinct compounds.",
    "refs": [
      {
        "doc": "main",
        "page": 16,
        "label": "SKMEL-133 reference states and interventions",
        "role": "reused_dataset"
      }
    ]
  },
  {
    "id": "omics-akt-inhibitors",
    "title": "AKT inhibitors",
    "kind": "Perturbation",
    "sourceRole": "reused_dataset",
    "summary": "Inhibitor class reported for the melanoma perturbation dataset.",
    "detail": "The SKMEL-133 analysis describes MEK inhibition combined with PI3K, AKT or mTOR inhibition to define apoptotic reference states. Class-level reporting is not a verified list of distinct compounds.",
    "refs": [
      {
        "doc": "main",
        "page": 16,
        "label": "SKMEL-133 reference states and interventions",
        "role": "reused_dataset"
      }
    ]
  },
  {
    "id": "omics-mtor-inhibitors",
    "title": "mTOR inhibitors",
    "kind": "Perturbation",
    "sourceRole": "reused_dataset",
    "summary": "Inhibitor class reported for the melanoma perturbation dataset.",
    "detail": "The SKMEL-133 analysis describes MEK inhibition combined with PI3K, AKT or mTOR inhibition to define apoptotic reference states. Class-level reporting is not a verified list of distinct compounds.",
    "refs": [
      {
        "doc": "main",
        "page": 16,
        "label": "SKMEL-133 reference states and interventions",
        "role": "reused_dataset"
      }
    ]
  },
  {
    "id": "omics-bio-reps",
    "title": "Biological replicates",
    "kind": "Experimental design",
    "sourceRole": "experimental_used",
    "summary": "Replication of the reported MS experiment.",
    "detail": "The supplement reports three biological replicates with two technical replicates each. This is specific to the source-reported experiment.",
    "refs": [
      {
        "doc": "supp",
        "page": 6,
        "label": "MS replicate design",
        "role": "experimental_used"
      }
    ]
  },
  {
    "id": "omics-tech-reps",
    "title": "Technical replicates",
    "kind": "Experimental design",
    "sourceRole": "experimental_used",
    "summary": "Technical replication of the reported MS experiment.",
    "detail": "The supplement reports two technical replicates per biological replicate.",
    "refs": [
      {
        "doc": "supp",
        "page": 6,
        "label": "MS replicate design",
        "role": "experimental_used"
      }
    ]
  }
],
  stages: [
    {id:"context",title:"Biological context",description:"Cell model, phenotype and experimental system.",query:"Identify the biological system, cell models, species, phenotype and reference states."},
    {id:"modality",title:"Omics modality",description:"What is measured and at what biological level.",query:"Identify each omics modality, measured features and cell or population level."},
    {id:"perturbation",title:"Perturbation & conditions",description:"Interventions, treatment conditions, dose and time.",query:"Extract perturbation, dose, time points, controls and experimental design; retain unknowns."},
    {id:"processing",title:"Measurement & processing",description:"Assay, platform, processing and normalization.",query:"Extract assay, platform, processing pipeline, normalization and unit definitions."},
    {id:"availability",title:"Data availability",description:"Publications, repository, accessions and files.",query:"Locate original source pages, repository identifiers, file availability and sample metadata."},
    {id:"quality",title:"Comparability & quality",description:"Replication, quality control and cross-study limits.",query:"Compare compatible conditions only; document replication, QC, limitations and whether conclusions are measured, derived or modeled."}
  ],
  // The catalog distinguishes biological entities from the ways they are studied.
  groupSections: [
    {id:"biological",title:"Biological entities",groups:["models","pathways","perturbation","reagents"]},
    {id:"analytical",title:"Experimental & analytical parameters",groups:["modality","measurement","processing","metrics","quality"]}
  ],
  groups: [
    {id:"models",title:"Biological models",items:["trka-cells","trkb-cells","py2t","skmel","a549","du145","mcf7","ovca","shsy5y"]},
    {id:"pathways",title:"Proteins & pathways",items:["trka","trkb","erk","akt","mtor","pi3k","p38","egfr","src","cdk","pkc","irs","myc","igf"]},
    {id:"perturbation",title:"Perturbations",items:["ngf","bdnf","gefitinib","trametinib","tgfb","egf","tnf","necro5",{tag:"MEK inhibitors",ref:"omics-mek-inhibitors"},{tag:"PI3K inhibitors",ref:"omics-pi3k-inhibitors"},{tag:"AKT inhibitors",ref:"omics-akt-inhibitors"},{tag:"mTOR inhibitors",ref:"omics-mtor-inhibitors"}]},
    {id:"reagents",title:"Reagents & reference proteins",items:["gapdh","fastgreen"]},
    {id:"modality",title:"Omics types",items:[{tag:"Phosphoproteomics",ref:"omics-phosphoproteomics"},{tag:"Proteomics",ref:"omics-proteomics"},{tag:"Transcriptomics",ref:"omics-transcriptomics"},{tag:"Single-cell transcriptomics",ref:"scrna"},{tag:"Genomics",ref:"omics-genomics"},{tag:"Metabolomics",ref:"omics-metabolomics"},{tag:"Spatial transcriptomics & proteomics",ref:"omics-spatial"},{tag:"Multi-omics",ref:"omics-multiomics"}]},
    {id:"measurement",title:"Measurement & platforms",items:[{tag:"RPPA",ref:"rppa"},{tag:"Mass spectrometry",ref:"ms"},{tag:"CyTOF",ref:"cytof"},{tag:"scRNA-seq",ref:"scrna"},"tims"]},
    {id:"processing",title:"Processing & analysis",items:["maxquant","kea","pseudotime","rna-velocity","dynamo","multiomics","pca","bmra-method"]},
    {id:"metrics",title:"Metrics & descriptors",items:["tf","stv-vector","dpd-score","emt-norm","bliss"]},
    {id:"quality",title:"Conditions & quality",items:["msquality","fdr","10min","45min","72h","ligand-dose",{tag:"Biological replicates",ref:"omics-bio-reps"},{tag:"Technical replicates",ref:"omics-tech-reps"}]}
  ],
  sections:[
    {id:"overview",title:"Overview",icon:"overview"},
    {id:"biology",title:"Biological context",icon:"biology"},
    {id:"design",title:"Experimental design",icon:"design"},
    {id:"processing",title:"Measurement & processing",icon:"processing"},
    {id:"findings",title:"Reported findings",icon:"findings"},
    {id:"comparison",title:"Cross-platform comparison",icon:"compare"},
    {id:"limits",title:"Limitations",icon:"limits"}
  ],
  reports:{
    "trk-comparison":{
      question:"Do targeted RPPA and mass-spectrometry profiles support the same cSTAR conclusions for TrkA/TrkB cell-fate perturbations?",
      key:"The authors report concordant qualitative phenotype conclusions despite different molecular feature spaces. Numerical integration requires sample and feature mapping.",
      keyRefs:[["supp",1],["supp",2]],
      context:[
        ["Cell models","SH-SY5Y–TrkA and SH-SY5Y–TrkB isogenic cell populations",[["main",17],["supp",1]]],
        ["Perturbations","NGF, BDNF, gefitinib, trametinib; inhibitors separately and in combination",[["supp",2]]],
        ["Experimental conditions","The authors report matching experimental conditions for the RPPA and MS comparison.",[["supp",1]]]
      ],
      highlights:[
        {title:"Molecular coverage",kind:"Measured features",text:"RPPA: 115 validated antibodies. MS: approximately 5,000 localized phosphosites.",refs:[["main",17],["supp",1]]},
        {title:"Cell-state response (MS)",kind:"Author-derived metric",text:"Reported DPD −49.7 for NGF-stimulated TrkA and +49.7 for BDNF-stimulated TrkB.",refs:[["supp",2]]},
        {title:"Combination response",kind:"Author-derived result",text:"Reported mean Bliss synergy 20% ± 2% for gefitinib + trametinib in the MS analysis.",refs:[["supp",7]]}
      ],
      comparison:{title:"Cross-platform comparison",columns:["RPPA","Mass spectrometry"],rows:[
        ["Feature space","Targeted panel: 115 validated antibodies","~5,000 localized phosphosites",[["main",17],["supp",1]]],
        ["Normalization / processing","GAPDH and unstimulated control","MaxQuant 2.0.1.0; relative quantitation / fold changes",[["main",12],["main",18]]],
        ["Experimental fit","Matched conditions reported","Same conditions reported; sample-level mapping unverified",[["supp",1],["supp",6]]],
        ["Data readiness","Separate accession not established; numerical workbooks not included","PXD028943 reported; individual files unverified",[["main",18]]]
      ]},
      limits:[
        "The matrices and sample-level metadata are not loaded; feature equivalence and normalization compatibility must be established before numerical integration.",
        "The reported concordance is qualitative. No new DPD or synergy computation was performed.",
        "Overlapping kinase-substrate motifs may make enrichment assignments ambiguous; the p38 result requires separate validation."
      ]
    },
    "emt-multiomics":{
      question:"Can transcriptomic and phosphorylation readouts support a cross-modality comparison of EMT responses without pooling raw molecular features?",
      key:"The authors compare normalized DPD across separate omics spaces and cell contexts. Indirect kinase activity descriptors and the seven-day endpoint limit quantitative dynamic inference.",
      keyRefs:[["supp",2],["supp",4],["supp",9]],
      context:[
        ["Cell models","A549, DU145, MCF7 and OVCA420 (scRNA-seq); Py2T (CyTOF). These are distinct biological contexts.",[["main",18],["supp",2]]],
        ["Perturbations","TGFβ, EGF, TNFα and kinase-inhibitor conditions in the transcriptomic study; TGFβ and kinase inhibitors in Py2T.",[["supp",2]]],
        ["Endpoint","Seven-day observations discussed for the phenotype and phosphorylation comparison.",[["supp",4]]]
      ],
      highlights:[
        {title:"Molecular readouts",kind:"Measured data",text:"Single-cell RNA expression and single-cell mass cytometry of phosphorylation are distinct measurement modalities; gene expression is not direct kinase phosphorylation.",refs:[["supp",2],["supp",7]]},
        {title:"EMT phenotype comparison",kind:"Author-derived metric",text:"Normalized DPD uses epithelial reference 0 and TGFβ-induced mesenchymal reference 1; the authors compare ligand- and cell-dependent responses.",refs:[["supp",2]]},
        {title:"Kinase-network descriptors",kind:"Inferred result",text:"Kinase activity in the transcriptomic analysis is approximated using downstream gene-expression descriptors; inferred networks remain hypotheses.",refs:[["supp",7],["supp",9]]}
      ],
      comparison:{title:"Cross-platform comparison",columns:["scRNA-seq","CyTOF"],rows:[
        ["Cell context","A549, DU145, MCF7, OVCA420","Py2T",[["main",18],["supp",2]]],
        ["Measured readout","Single-cell RNA expression","Single-cell phosphorylation responses",[["supp",2],["supp",7]]],
        ["Phenotype metric","Normalized EMT DPD; epithelial 0, mesenchymal 1","Normalized EMT DPD between reference states",[["supp",2]]],
        ["Interpretation","Kinase descriptors inferred from gene expression","Different molecular modality; raw values not directly comparable",[["supp",7],["supp",2]]],
        ["Data readiness","GSE147405 reported; expression matrix and sample sheet not loaded","Cytobank Project 1296 reported; files not loaded",[["main",18]]]
      ]},
      limits:[
        "Different cellular contexts and modalities must remain distinct. The authors compare normalized phenotype descriptors rather than merging molecular measurements.",
        "The seven-day endpoint and indirect activity descriptors limit identification of early nonlinear kinase dynamics.",
        "Raw expression and mass-cytometry matrices, file lists and sample-level metadata are not independently verified."
      ]
    },
    "melanoma-rppa":{
      question:"What does the RAF-resistant SKMEL-133 RPPA perturbation study report about reference cell states, and which subsequent results are model predictions?",
      key:"The source reports 238 proteins and 89 perturbations. The authors use proliferating and apoptotic sample classes for cSTAR network analysis; later inhibitor and landscape predictions are simulations, not additional measurements.",
      keyRefs:[["main",8],["main",16],["main",9]],
      context:[
        ["Cell model","RAF inhibitor-resistant SKMEL-133 melanoma cells.",[["main",8]]],
        ["Perturbations","MEK, PI3K, AKT and mTOR inhibitor intervention classes.",[["main",16]]],
        ["Reference states","Untreated proliferating cells versus combined MEK plus PI3K, AKT or mTOR inhibitor treatment associated with apoptosis.",[["main",16]]]
      ],
      highlights:[
        {title:"Perturbation coverage",kind:"Measured data",text:"238 measured proteins across 89 perturbations in the SKMEL-133 context.",refs:[["main",8]]},
        {title:"State transition and core network",kind:"Author-derived result",text:"Selected proliferating and apoptotic sample classes support STV construction, feature ranking and BMRA-inferred network reconstruction.",refs:[["main",16]]},
        {title:"Predicted interventions",kind:"Modeled result",text:"Subsequent predictions of inhibitor combinations and landscape trajectories come from model simulations, not additional RPPA observations.",refs:[["main",9]]}
      ],
      comparison:{title:"Measured evidence vs model output",columns:["Source measurements","Derived or modeled results"],rows:[
        ["Evidence basis","RPPA: 238 proteins, 89 perturbations","STV ranking and BMRA-inferred network",[["main",8],["main",16]]],
        ["Cell-state comparison","Proliferating versus apoptosis-associated classes","State transition and network inference",[["main",16]]],
        ["Predicted interventions","Not additional measured RPPA observations","Simulated inhibitor combinations and landscape trajectories",[["main",9]]],
        ["Data readiness","Perturbation Biology project reported; matrices and sample table not loaded","Reproduction requires verified inputs, model assumptions and execution",[["main",18],["main",16]]]
      ]},
      limits:[
        "Individual concentrations, time points, replicates and sample annotations are not verified; the numeric matrices are not loaded.",
        "STV and BMRA are author-derived analyses. Model predictions must not be presented as additional measured observations.",
        "The current availability of the Perturbation Biology project and its files has not been independently checked."
      ]
    }
  }
};
