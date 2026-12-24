/* Curated Omics demonstration. All scientific claims are grounded in the
   bundled Nature paper / supplement; no repository retrieval or calculation
   has been performed. Source references are one-based PDF file pages. */
window.OMICS_DEMO = {
  version: 1,
  sourcePolicy: "Source-reported metadata. Repository access, raw files, licenses, and file formats have not been independently checked.",
  objectIds: ["pride","geo","rppa","ms","scrna","cytof","tf","kea","maxquant","tims","msquality","fdr","pseudotime","rna-velocity","dynamo","multiomics"],
  types: [
    {id:"genomics",name:"Genomics"},
    {id:"transcriptomics",name:"Transcriptomics"},
    {id:"proteomics",name:"Proteomics"},
    {id:"phosphoproteomics",name:"Phosphoproteomics"},
    {id:"metabolomics",name:"Metabolomics"},
    {id:"spatial",name:"Spatial transcriptomics & proteomics"},
    {id:"multiomics",name:"Multi-omics"}
  ],
  criteria: [
    {id:"context",label:"Biological context",weight:25},
    {id:"perturbation",label:"Research perturbation",weight:25},
    {id:"measurement",label:"Omics / measurement",weight:20},
    {id:"design",label:"Experimental conditions",weight:15},
    {id:"technical",label:"Technical data availability",weight:15}
  ],
  policy: {
    documentAnalysis: window.CSTAR_DOCUMENT_ANALYSIS_POLICY,
    role:"Specialized scientific assistant for omics datasets in systems biology.",
    pilot:{format:"cstar-bounded-pilot-v1",instructionFile:"PILOT_SEARCH_RULES_RU.md",precedence:"First live pilot MUST use the approved pilotSearch seed manifest. No general repository keyword search, additional records, raw data retrieval, or automatic scope expansion. Honor the selected Data sources and approved budget."},
    instruction:[
      "Identify the input and its provenance: publication, document fragment, protocol, metadata, or actual measurement file.",
      "Identify omics type, measurement method, biological level, repository and dataset identifier. Keep distinct datasets and experimental arms separate.",
      "Extract a dataset passport: publication, source location, biological system, perturbation, concentration, time, controls, sample design, repeats, measurement, processing, quality, data availability, file formats, normalization and limitations.",
      "Distinguish measured, processed, inferred, modeled and hypothetical values. Do not equate transcriptomic activity descriptors with directly measured phosphorylation.",
      "For discovery, combine the requested cell context, perturbation, measurement type and experimental conditions. Use verified repository identifiers and synonyms; deduplicate by dataset and version.",
      "Outside bounded pilot mode, choose appropriate repositories automatically unless Data sources specifies a manual restriction. Treat the repository scope separately from biological terms. Report actual searched sources, unavailable connectors and access limitations; do not broaden a manual scope without approval.",
      "Assess relevance and comparability separately from technical suitability. Do not merge incompatible species, cell models, exposures, units, platforms or time points. Record conflicts, unknowns, and sources.",
      "Report absent information explicitly. Do not invent accession IDs, numerical results, file formats, accessible files, or a successful search. Do not claim analysis of raw data without access and actual computation.",
      "Export a structured catalog, provenance, comparisons and limitations; only assess STV, DPD or BMRA suitability when the necessary data and assumptions have been verified."
    ],
    match:"Provisional document-level context Match is weighted over documented criteria only. Requires biological context, measurement, and at least 75% of total criterion weight. Unknown technical availability is excluded, never scored as a match. This is not a probability, quality score, or proof of usable matrices."
  },
  datasets: [
    {
      id:"pride",title:"TrkA/TrkB mass-spectrometry dataset",repository:"PRIDE",accession:"PXD028943",url:"https://www.ebi.ac.uk/pride/archive/projects/PXD028943",
      types:["proteomics","phosphoproteomics"],method:"Mass-spectrometry phosphoproteomics",level:"Cell population",models:["SH-SY5Y–TrkA","SH-SY5Y–TrkB"],perturbations:["NGF","BDNF","Gefitinib","Trametinib"],related:["pride","ms","kea","maxquant","tims","msquality","trka-cells","trkb-cells","ngf","bdnf","gefitinib","trametinib","gapdh","stv-vector","dpd-score"],
      summary:"The authors compare targeted RPPA with an unbiased MS dataspace using TrkA and TrkB perturbation conditions.",
      fields:[
        ["Biological system","Human isogenic TrkA- and TrkB-expressing cells","supp",1],
        ["Exposure","NGF / BDNF; gefitinib and trametinib separately and in combination","supp",2],
        ["Dose / time","Same conditions as RPPA are reported; sample-level dose and time metadata not independently verified","supp",1],
        ["Measured features","Approximately 5,000 reliably localized phosphosites","supp",1],
        ["Replicates","3 biological replicates, 2 technical replicates each","supp",6],
        ["Acquisition","timsTOF Pro / Evosep One; measurements across separate MS instruments","main",18],
        ["Processing","MaxQuant 2.0.1.0; relative quantitation and fold changes versus control","main",18],
        ["Quality criterion","Phosphosite localization score > 0.75; 1% identification FDR","main",18],
        ["Raw / processed data","Repository identifier reported; exact files and availability not checked","main",18],
        ["Reference tables","S6–S8 cited; underlying workbooks not included","supp",1]
      ],
      findings:[
        {label:"Measured data",text:"About 5,000 phosphosites passed the reported localization criterion. This expands the feature space beyond the targeted RPPA panel.",doc:"supp",page:1},
        {label:"Author-derived result",text:"The authors report DPD −49.7 for NGF-stimulated TrkA and +49.7 for BDNF-stimulated TrkB in the MS dataspace. These are reported calculations, not a new computation.",doc:"supp",page:2},
        {label:"Author-derived result",text:"The reported mean Bliss synergy for the gefitinib/trametinib combination is 20% ± 2% in the MS analysis. Different instruments are mentioned; the replicate design refers to the same experiment.",doc:"supp",page:7},
        {label:"Limitation",text:"The source cautions that overlap of kinase substrate motifs can lead to ambiguous enrichment assignments; the p38 result requires separate experimental validation.",doc:"supp",page:1}
      ],
      refs:[["main",18,"Data availability"],["supp",1,"MS dataset and feature selection"],["supp",6,"Replicate design"],["supp",7,"Bliss calculation"]],
      gaps:["Repository file availability / license not verified","Sample-level design and processing files not loaded","No new DPD or synergy calculations"]
    },
    {
      id:"rppa-trk",title:"TrkA/TrkB targeted RPPA measurements",repository:"Author-reported dataset",accession:null,url:null,
      types:["proteomics","phosphoproteomics"],method:"Reverse phase protein array (RPPA)",level:"Cell population",models:["SH-SY5Y–TrkA","SH-SY5Y–TrkB"],perturbations:["NGF","BDNF","Gefitinib","Trametinib"],related:["rppa","gapdh","fastgreen","trka-cells","trkb-cells","ngf","bdnf","gefitinib","trametinib","pca","stv-vector","dpd-score"],
      summary:"Targeted signalling measurements in the original neuroblastoma cell-fate experiment; distinct from the melanoma RPPA dataset.",
      fields:[
        ["Biological system","Isogenic SH-SY5Y derivatives expressing TrkA or TrkB","main",17],
        ["Exposure","NGF / BDNF and inhibitor experiments, including gefitinib and trametinib","supp",2],
        ["Measured features","Custom RPPA with 115 validated antibodies","main",17],
        ["Normalization","Computational Methods describe GAPDH and unstimulated-control normalization","main",12],
        ["Comparison","Same experimental conditions are reported for the MS follow-up","supp",1],
        ["Files / accession","Separate accession not established in the bundled article; referenced numerical workbooks not bundled","main",18]
      ],
      findings:[
        {label:"Measured data",text:"The targeted panel captures protein abundance and phosphorylation; it is not equivalent to the full MS feature list.",doc:"main",page:17},
        {label:"Author-derived result",text:"The authors describe concordance of the RPPA and MS cSTAR conclusions for the combination experiment. This is qualitative concordance, not proof that the matrices can be merged.",doc:"supp",page:2}
      ],
      refs:[["main",12,"Normalization"],["main",17,"RPPA Methods"],["supp",1,"Matched experimental conditions"],["supp",2,"Comparison with MS"]],
      gaps:["No separate verified accession","Numeric workbooks not loaded","Full sample / feature mapping and normalization compatibility unverified"]
    },
    {
      id:"geo",title:"Single-cell transcriptomics of EMT",repository:"NCBI GEO",accession:"GSE147405",url:"https://www.ncbi.nlm.nih.gov/geo/query/acc.cgi?acc=GSE147405",
      types:["transcriptomics"],method:"Single-cell RNA sequencing",level:"Single cell",models:["A549","DU145","MCF7","OVCA420"],perturbations:["TGFβ","EGF","TNFα","Kinase inhibitors"],related:["geo","scrna","tf","fdr","a549","du145","mcf7","ovca","tgfb","egf","tnf","necro5","emt-norm","bmra-method","multiomics"],
      summary:"Four cell lines exposed to distinct ligands and kinase perturbations; reanalyzed by cSTAR to compare EMT phenotypes.",
      fields:[
        ["Biological system","Four human cancer cell lines: A549, DU145, MCF7, OVCA420","main",18],
        ["Exposure","TGFβ, EGF, TNFα and kinase-inhibitor treatments","supp",2],
        ["Time","Seven-day endpoint discussed in the supplementary analysis","supp",4],
        ["Measurement","Single-cell RNA expression; not direct kinase phosphorylation","supp",7],
        ["Normalization","Seurat LogNormalize; expression-based kinase activity descriptors","supp",7],
        ["Statistics","Wilcoxon rank-sum test and FDR-adjusted p < 0.05","supp",8],
        ["Phenotype metric","DPD normalized to epithelial reference 0 and TGFβ-induced mesenchymal reference 1","supp",2],
        ["Raw / processed data","Accession reported; file format, sample sheets and availability not checked","main",18]
      ],
      findings:[
        {label:"Measured data",text:"Single-cell transcriptional responses are the measured modality; kinase activity responses are approximated from downstream gene-expression descriptors.",doc:"supp",page:7},
        {label:"Author-derived result",text:"The authors apply normalized DPD to compare ligand- and cell-dependent EMT responses across cell lines.",doc:"supp",page:2},
        {label:"Limitation",text:"The inferred kinase networks remain hypotheses; seven-day observations and the indirect descriptors limit quantitative nonlinear reconstruction.",doc:"supp",page:9}
      ],
      refs:[["main",18,"Repository accession"],["supp",2,"Cell lines and DPD normalization"],["supp",7,"Transcriptomic descriptors"],["supp",9,"Inference limits"]],
      gaps:["File inventory and individual sample annotations not checked","No actual expression matrix imported","No confirmation that direct kinase activity is available"]
    },
    {
      id:"cytobank-py2t",title:"Py2T single-cell mass cytometry of EMT",repository:"Cytobank",accession:"Project 1296",url:"https://community.cytobank.org/cytobank/experiments#project-id=1296",
      types:["proteomics","phosphoproteomics"],method:"CyTOF / single-cell mass cytometry",level:"Single cell",models:["Py2T"],perturbations:["TGFβ","Kinase inhibitors"],related:["cytof","py2t","tgfb","emt-norm","multiomics","bmra-method"],
      summary:"A distinct single-cell phosphorylation modality used to compare EMT phenotype changes with transcriptomic datasets.",
      fields:[
        ["Biological system","Py2T breast cancer cells","supp",2],
        ["Exposure","TGFβ and kinase-inhibitor conditions","supp",2],
        ["Time","Phosphorylation measurements at 7 days after perturbation","supp",4],
        ["Measurement","Single-cell mass cytometry of phosphorylation responses","supp",2],
        ["Phenotype metric","DPD normalized between epithelial and TGFβ-induced mesenchymal states","supp",2],
        ["Project / files","Project identifier reported; current access, file type and metadata unverified","main",18]
      ],
      findings:[
        {label:"Measured data",text:"Single-cell mass cytometry measures a different molecular modality from RNA sequencing.",doc:"supp",page:2},
        {label:"Author-derived result",text:"The investigators compare normalized DPD across the two measurement spaces, not raw expression and phosphorylation matrices.",doc:"supp",page:2},
        {label:"Limitation",text:"A seven-day measurement is too late to establish the early kinase dynamics required by the detailed nonlinear model.",doc:"supp",page:4}
      ],
      refs:[["main",18,"Reported project location"],["supp",2,"Cross-modality comparison"],["supp",4,"Timing limitation"]],
      gaps:["Project access and file availability unverified","No confirmed early time points","No raw mass-cytometry files loaded"]
    },
    {
      id:"sander-rppa",title:"RAF-resistant melanoma perturbation dataset",repository:"Sander Lab · Perturbation Biology",accession:null,url:"http://projects.sanderlab.org/pertbio/",
      types:["proteomics","phosphoproteomics"],method:"Reverse phase protein array (RPPA)",level:"Cell population",models:["SKMEL-133"],perturbations:["MEK inhibitors","PI3K inhibitors","AKT inhibitors","mTOR inhibitors"],related:["skmel","rppa","erk","akt","mtor","src","cdk","pkc","irs","myc","igf","stv-vector","dpd-score","bmra-method"],
      summary:"A distinct RAF inhibitor-resistant melanoma RPPA dataset, reused by the authors to analyze proliferation and apoptosis.",
      fields:[
        ["Biological system","RAF inhibitor-resistant SKMEL-133 cells","main",8],
        ["Measured features","238 proteins under 89 perturbations, as reported by the cSTAR paper","main",8],
        ["Reference states","Untreated proliferating cells versus combined MEK plus PI3K, AKT or mTOR inhibitor treatment associated with apoptosis","main",16],
        ["Network analysis","STV ranking of molecular features and a BMRA-inferred core network","main",16],
        ["Repository / files","Perturbation Biology project link in Data availability; no accession established in this audit","main",18],
        ["Exposure details","Individual doses, time points, replication and sample-level data not verified","main",8]
      ],
      findings:[
        {label:"Measured data",text:"The reported source contains 238 measured proteins across 89 perturbations in the SKMEL-133 context.",doc:"main",page:8},
        {label:"Author-derived result",text:"The authors use selected proliferating and apoptotic sample classes for STV construction and network reconstruction.",doc:"main",page:16},
        {label:"Modeled result",text:"The later predictions about inhibitor combinations and landscape trajectories are model simulations; they should not be imported as measured RPPA observations.",doc:"main",page:9}
      ],
      refs:[["main",8,"Melanoma dataset"],["main",16,"State labels and model"],["main",18,"Data availability"]],
      gaps:["Individual sample annotations and matrices not loaded","Current project access unverified","Model outputs must remain distinct from observed measurements"]
    }
  ],
  analyses:[
    {
      id:"trk-comparison",name:"TrkA/TrkB · RPPA vs MS",question:"Compare the targeted RPPA and unbiased mass-spectrometry datasets for TrkA/TrkB cell-fate perturbations.",
      datasets:["pride","rppa-trk"],tags:["SH-SY5Y–TrkA","SH-SY5Y–TrkB","Phosphoproteomics","Gefitinib","Trametinib"],
      conclusions:["The publication reports comparable experimental conditions but different molecular feature spaces. The MS experiment uses roughly 5,000 localized phosphosites, while RPPA uses 115 validated antibodies.","Published cSTAR analyses support a concordant qualitative phenotype conclusion for the combination. Feature identities, platform-specific values and sample-level metadata must be mapped before numerical integration."],
      refs:[["supp",1,"Matching conditions and measurement scale"],["supp",2,"Reported comparison"]],
      assessments:{
        pride:[{value:1,reason:"Specified isogenic TrkA/TrkB context",doc:"supp",page:1},{value:1,reason:"Includes the named inhibitors",doc:"supp",page:2},{value:1,reason:"MS phosphoproteomics is an intended modality",doc:"supp",page:1},{value:1,reason:"Matched conditions reported; replicate design described",doc:"supp",page:6},{value:null,reason:"Repository and matrix files have not been inspected"}],
        "rppa-trk":[{value:1,reason:"Corresponding TrkA/TrkB experimental context",doc:"main",page:17},{value:1,reason:"The article compares the named inhibitor treatments",doc:"supp",page:2},{value:1,reason:"RPPA is the explicit comparator",doc:"main",page:17},{value:1,reason:"Same conditions stated in the follow-up",doc:"supp",page:1},{value:null,reason:"Underlying numeric workbooks not bundled"}]
      }
    },
    {
      id:"emt-multiomics",name:"EMT · scRNA-seq & CyTOF",question:"Identify single-cell EMT datasets across the reported ligands, comparing transcriptomic and phosphorylation readouts without pooling raw measurements.",
      datasets:["geo","cytobank-py2t"],tags:["EMT","Single-cell RNA sequencing","Single-cell mass cytometry","TGFβ","EGF","TNFα"],
      conclusions:["GEO and Cytobank represent different omics spaces and cell contexts. The authors compare normalized DPD rather than pooling raw features.","The seven-day endpoint and indirect kinase activity inference constrain causal dynamic modeling; detailed nonlinear inference requires earlier measurements."],
      refs:[["supp",2,"Normalized DPD across five models"],["supp",4,"Time limitation"],["supp",9,"Inference constraints"]],
      assessments:{
        geo:[{value:1,reason:"The four requested human cell-line contexts",doc:"main",page:18},{value:1,reason:"TGFβ, EGF and TNFα conditions plus inhibitor perturbations",doc:"supp",page:2},{value:1,reason:"Single-cell transcriptomics is requested",doc:"supp",page:2},{value:1,reason:"Reported seven-day endpoint and DPD reference states",doc:"supp",page:2},{value:null,reason:"No verified expression matrix or sample manifest"}],
        "cytobank-py2t":[{value:1,reason:"Py2T is the separate mass-cytometry model requested for comparison",doc:"supp",page:2},{value:0.5,reason:"TGFβ and kinase inhibitors reported; EGF/TNFα arm not established for Py2T",doc:"supp",page:2},{value:1,reason:"Single-cell phosphorylation readout is the comparator",doc:"supp",page:2},{value:1,reason:"Seven-day endpoint and DPD normalization reported",doc:"supp",page:4},{value:null,reason:"Project access and raw files unverified"}]
      }
    },
    {
      id:"melanoma-rppa",name:"SKMEL-133 · RAF resistance",question:"Find the RPPA perturbation dataset for RAF inhibitor-resistant SKMEL-133 and distinguish measured states from modeled intervention predictions.",
      datasets:["sander-rppa"],tags:["SKMEL-133","RAF resistance","RPPA","MEK","PI3K–AKT–mTOR"],
      conclusions:["The paper describes a targeted RPPA dataset of 238 proteins and 89 perturbations in the specified melanoma line.","Untreated proliferating and combination-treated apoptotic states are the reported comparison classes. Individual condition tables and numerical matrices still require retrieval. The downstream model predictions are not additional measured experiments."],
      refs:[["main",8,"Dataset and context"],["main",16,"State classes"],["main",9,"Modeled predictions"]],
      assessments:{
        "sander-rppa":[{value:1,reason:"Exact RAF-resistant SKMEL-133 context",doc:"main",page:8},{value:1,reason:"Named MEK / PI3K / AKT / mTOR intervention classes",doc:"main",page:16},{value:1,reason:"RPPA is the requested measurement",doc:"main",page:8},{value:0.5,reason:"State classes and combinations reported; individual dose/time metadata not verified",doc:"main",page:16},{value:null,reason:"Repository availability and files not verified"}]
      }
    }
  ]
};
