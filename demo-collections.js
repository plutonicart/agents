window.RESEARCH_DEMO_COLLECTIONS = {
  "version": 3,
  "method": {
    "label": "Preliminary editorial relevance",
    "criteria": [
      {
        "name": "Object identity",
        "weight": 30
      },
      {
        "name": "Question & context",
        "weight": 30
      },
      {
        "name": "Experimental relevance",
        "weight": 25
      },
      {
        "name": "Comparison with cSTAR",
        "weight": 15
      }
    ],
    "rounding": 5,
    "notice": "Approximate relevance to this query, assessed from the bounded demo collection. Not a calibrated probability or evidence-quality score. Negative and conflicting findings can be highly relevant.",
    "sourceReviewProfile": {
      "id": "source-review-v1",
      "criteria": [
        {
          "name": "Object identity",
          "weight": 30
        },
        {
          "name": "Question & context",
          "weight": 30
        },
        {
          "name": "Experimental relevance",
          "weight": 25
        },
        {
          "name": "Comparison of source passages",
          "weight": 15
        }
      ]
    }
  },
  "collections": {
    "aktiv": {
      "schema": "cstar-demo-evidence-v1",
      "collectedAt": "2026-12-15",
      "status": "bounded demonstration subset",
      "query": "Find studies investigating AKT inhibitor IV in the context of cell-state regulation. Verify chemical identity and synonyms; distinguish isomers and combinations. Record measured outcomes, experimental conditions and source locations; compare with the loaded cSTAR sources. Demonstration subset, not an exhaustive review.",
      "scope": "Three primary publications, including loaded reference; seven selected experiment records. No completeness claim.",
      "identity": {
        "selectedName": "AKT inhibitor IV",
        "catalogue": "Merck Millipore / Calbiochem 124011",
        "cas": "681281-88-9",
        "formula": "C31H27IN4S",
        "molecularWeight": {
          "value": 614.54,
          "unit": "g/mol"
        },
        "form": "Iodide-containing ionic structure shown by manufacturer; retain counterion in identity.",
        "inchiKey": "NAYRELMNTQSBIN-UHFFFAOYSA-M",
        "synonyms": [
          {
            "name": "AKTIV",
            "source": "meinig2015",
            "locator": "Abstract; Introduction"
          },
          {
            "name": "ChemBridge 5233705",
            "source": "meinig2015",
            "locator": "Abstract; Introduction"
          },
          {
            "name": "Akt Inhibitor IV",
            "source": "supplier124011",
            "locator": "Product title; Properties"
          }
        ],
        "sourceLinks": [
          {
            "source": "cstar2022",
            "locator": "PDF p.16, Methods: Inhibitors and reagents"
          },
          {
            "source": "supplier124011",
            "locator": "About This Item; SMILES; InChI key"
          }
        ],
        "tradeNameStatus": "No medicine trade name verified in this bounded collection. Calbiochem is a supplier brand.",
        "compositionStatus": "One research compound with counterion; no multi-active medicinal formulation verified.",
        "separateEntities": [
          {
            "name": "(E)-Akt inhibitor IV / (E)-AKTIV",
            "catalogue": "MedChemExpress HY-14971",
            "relation": "Isomer-designated material; exact equivalence to 124011 unresolved",
            "source": "liao2024",
            "locator": "Methods: Protein extraction and Western blot analysis; Fig.1J"
          },
          {
            "name": "Sorafenib + (E)-AKTIV",
            "relation": "Tested combination, not a synonym or constituent of AKTIV",
            "source": "liao2024"
          },
          {
            "name": "Mito-LND",
            "relation": "Different compound in parallel treatment arms; not an AKTIV ingredient",
            "source": "liao2024"
          }
        ],
        "interpretation": "Name does not establish selective direct AKT inhibition; mitochondrial effects require consideration."
      },
      "sources": [
        {
          "id": "cstar2022",
          "title": "Control of cell state transitions",
          "authors": "Rukhlenko OS et al.",
          "year": 2022,
          "doi": "10.1038/s41586-022-05194-y",
          "url": "https://doi.org/10.1038/s41586-022-05194-y",
          "access": "Local full PDF inspected; Methods and Extended Data Fig. 1 inspected directly.",
          "role": "Loaded reference; not an independent replication",
          "view": {
            "shortTitle": "Control of cell state transitions",
            "finding": "The loaded cSTAR study provides the reference cell context and assay comparison.",
            "accessLabel": "Loaded full text",
            "flags": [
              "Loaded reference"
            ]
          },
          "reference": true
        },
        {
          "id": "meinig2015",
          "title": "Anticancer/Antiviral Agent Akt Inhibitor-IV Massively Accumulates in Mitochondria and Potently Disrupts Cellular Bioenergetics",
          "authors": "Meinig JM; Peterson BR",
          "year": 2015,
          "doi": "10.1021/cb500856c",
          "pmid": "25415586",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/",
          "access": "PubMed abstract and indexed full-text passages/Figs. 5–6; direct full-text access blocked.",
          "role": "Independent mechanistic evidence",
          "view": {
            "shortTitle": "Mitochondrial accumulation & bioenergetics",
            "finding": "Rapid mitochondrial accumulation and damage complicate attribution of the response to AKT alone.",
            "accessLabel": "Abstract + excerpts",
            "flags": [
              "Same substance",
              "Mechanistic evidence"
            ]
          },
          "reference": false
        },
        {
          "id": "liao2024",
          "title": "Mito-LND and (E)-Akt inhibitor-IV: novel compounds inducing endoplasmic reticulum stress and ROS accumulation against hepatocellular carcinoma",
          "authors": "Liao S et al.",
          "year": 2024,
          "doi": "10.1186/s12967-024-05545-5",
          "pmid": "39198815",
          "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5",
          "access": "Publisher full text; selected Methods, Results, Discussion and figure captions inspected.",
          "role": "Identity-qualified related evidence",
          "view": {
            "shortTitle": "(E)-AKTIV in resistant liver cancer",
            "finding": "Related E-form evidence is available across cells, a combination and an animal model.",
            "accessLabel": "Selected full text",
            "flags": [
              "Identity unresolved",
              "Cells + animals"
            ]
          },
          "reference": false
        },
        {
          "id": "supplier124011",
          "title": "Akt Inhibitor IV, product 124011",
          "url": "https://www.sigmaaldrich.com/US/en/product/mm/124011",
          "access": "Manufacturer product page inspected",
          "role": "Identity only; not independent efficacy evidence"
        }
      ],
      "experiments": [
        {
          "id": "C1",
          "source": "cstar2022",
          "identityRelation": "Reference reagent 124011",
          "level": "cell_culture",
          "model": "SH-SY5Y-TrkA + NGF; SH-SY5Y-TrkB + BDNF",
          "design": "Inhibitor perturbation; ATP luminescence; n=3 biological experiments",
          "intervention": "AKT inhibitor IV",
          "dose": {
            "value": 1,
            "unit": "µM"
          },
          "duration": {
            "value": 72,
            "unit": "h"
          },
          "comparator": "Growth-factor stimulation alone; DMSO normalization",
          "endpoint": "ATP luminescence as proliferation proxy",
          "result": "AKTi + GF bars are lower than GF-only bars in both contexts (visual direction only).",
          "resultType": "qualitative_visual",
          "locator": "PDF p.20, Extended Data Fig.1A and legend; identity PDF p.16",
          "missing": [
            "Exact bar values and AKTi-specific statistical comparisons not extracted"
          ],
          "comparison": "Direct reference context. ATP-dependent assay can be sensitive to altered bioenergetics; this is an interpretation informed by the independent mitochondrial study, not a reanalysis.",
          "view": {
            "name": "ATP luminescence response",
            "label": "Ext. Fig. 1A",
            "page": 20,
            "url": "sources/main.pdf#page=20",
            "linkKind": "pdf-page"
          }
        },
        {
          "id": "C2",
          "source": "cstar2022",
          "identityRelation": "Reference reagent 124011",
          "level": "cell_culture",
          "model": "Same TrkA/TrkB cultures",
          "design": "MTS proliferation assay; n=3 biological experiments",
          "intervention": "AKT inhibitor IV",
          "dose": {
            "value": 1,
            "unit": "µM"
          },
          "duration": {
            "value": 72,
            "unit": "h"
          },
          "comparator": "Growth-factor stimulation alone; DMSO normalization",
          "endpoint": "MTS signal",
          "result": "AKTi + GF bars are close to GF-only, especially TrkB (visual reading); the ATP assay shows a larger reduction.",
          "resultType": "assay_dependent",
          "locator": "PDF p.20, Extended Data Fig.1B and legend",
          "missing": [
            "Exact effect size; AKTi-specific significance"
          ],
          "comparison": "Do not infer a statistically null effect or differentiation from visual bar similarity. The paper explicitly distinguishes proliferation from cell-state displacement.",
          "view": {
            "name": "MTS assay comparison",
            "label": "Ext. Fig. 1B",
            "page": 20,
            "url": "sources/main.pdf#page=20",
            "linkKind": "pdf-page"
          }
        },
        {
          "id": "M1",
          "source": "meinig2015",
          "identityRelation": "Same named compound and CAS",
          "level": "cell_culture",
          "model": "Jurkat lymphocytes",
          "design": "Fluorescence-calibrated flow cytometry",
          "intervention": "AKTIV",
          "dose": {
            "value": 1,
            "unit": "µM"
          },
          "duration": {
            "value": 15,
            "unit": "min"
          },
          "comparator": "Rhodamine 123; concentration standards",
          "endpoint": "Estimated mitochondrial concentration",
          "result": ">250 µM mitochondrial accumulation from 1 µM external exposure.",
          "resultType": "measured_estimate",
          "locator": "Abstract; Fig.5 and accompanying Results",
          "missing": [
            "Replicate count not extracted"
          ],
          "comparison": "Different lineage; challenges target-specific interpretation, not a cSTAR replication.",
          "view": {
            "name": "Mitochondrial accumulation",
            "label": "Fig. 5",
            "page": null,
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/#fig5",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1021/cb500856c",
              "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/",
              "precision": "figure",
              "targets": [
                {
                  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/#fig5",
                  "anchor": "fig5",
                  "label": "Figure 5",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Concentrations of rhodamine 123",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Mitochondrial uptake in Jurkat cells offers an alternative explanation to consider. It does not identify the cause of the cSTAR phenotype.",
            "baseline": {
              "doc": "main",
              "page": 20,
              "label": "Proliferation assays"
            }
          }
        },
        {
          "id": "M2",
          "source": "meinig2015",
          "identityRelation": "Same named compound and CAS",
          "level": "cell_culture",
          "model": "HeLa",
          "design": "Confocal microscopy",
          "intervention": "AKTIV",
          "dose": {
            "value": 1,
            "unit": "µM"
          },
          "duration": {
            "value": 20,
            "unit": "min"
          },
          "comparator": "0.1% DMSO; H2O2 positive control",
          "endpoint": "Mitochondrial morphology",
          "result": "Rapid swelling followed by disintegration.",
          "resultType": "adverse_cellular_effect",
          "locator": "Fig.6; Results paragraph on mitochondrial morphology",
          "missing": [
            "Quantitative morphology effect size; replicate count"
          ],
          "comparison": "Morphology/energetics endpoint rather than STV/DPD.",
          "view": {
            "name": "Mitochondrial morphology",
            "label": "Fig. 6",
            "page": null,
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/#fig6",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1021/cb500856c",
              "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/",
              "precision": "figure",
              "targets": [
                {
                  "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/#fig6",
                  "anchor": "fig6",
                  "label": "Figure 6",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Confocal laser scanning micrographs of living HeLa cells",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "The HeLa images address morphology. Neither the cSTAR cell lines nor DPD were assessed.",
            "baseline": {
              "doc": "main",
              "page": 20,
              "label": "Proliferation assays"
            }
          }
        },
        {
          "id": "L1",
          "source": "liao2024",
          "identityRelation": "Unresolved E-form equivalence",
          "level": "cell_culture",
          "model": "SNU-449 WT / SR / RR",
          "design": "CCK-8",
          "intervention": "(E)-AKTIV",
          "dose": null,
          "duration": {
            "value": 48,
            "unit": "h"
          },
          "comparator": "Control",
          "endpoint": "IC50",
          "result": "IC50 in SNU-449 cells · WT 1.927 µM · SR 6.759 µM · RR 4.9 µM.",
          "resultType": "inhibitory",
          "locator": "Fig.2B; Results",
          "missing": [
            "Tested concentration series"
          ],
          "comparison": "Different lineage and material.",
          "view": {
            "name": "Cell viability & resistance",
            "label": "Fig. 2B",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-2",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/s12967-024-05545-5",
              "sourceUrl": "https://link.springer.com/article/10.1186/s12967-024-05545-5",
              "precision": "figure",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-2",
                  "anchor": "figure-2",
                  "label": "Figure 2B",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "after 48 h of incubation",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Unclear",
            "verdict": null,
            "reason": "The E-form has not been established as the reference material. IC50 values belong to the individual SNU-449 groups.",
            "baseline": {
              "doc": "main",
              "page": 20,
              "label": "Proliferation assays"
            }
          }
        },
        {
          "id": "L2",
          "source": "liao2024",
          "identityRelation": "Unresolved E-form equivalence",
          "level": "animal",
          "model": "NCG mice, orthotopic SK-Hep1-Luc; n=9/group",
          "design": "Oral gavage",
          "intervention": "(E)-AKTIV",
          "dose": {
            "value": 7.5,
            "unit": "µmol/kg"
          },
          "duration": {
            "value": 21,
            "unit": "days",
            "frequency": "daily"
          },
          "comparator": "Vehicle",
          "endpoint": "Hepatic bioluminescence",
          "result": "Lower signal; not statistically significant. Deaths: 4/9 treated, 6/9 control; causality unresolved.",
          "resultType": "not_statistically_significant",
          "locator": "Methods: Orthotopic model; Fig.7; Discussion; Fig.S2",
          "missing": [
            "Effect size; exact p-value",
            "The significance caveat is in Discussion. Separate jumps to Discussion and Fig. S2 have not been verified."
          ],
          "comparison": "Animal evidence only.",
          "view": {
            "name": "Orthotopic mouse model",
            "label": "Methods · Fig. 7",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-7",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/s12967-024-05545-5",
              "sourceUrl": "https://link.springer.com/article/10.1186/s12967-024-05545-5",
              "precision": "figure",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-7",
                  "anchor": "figure-7",
                  "label": "Figure 7G–I",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "mean bioluminescence intensity in NCG mice",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#Sec16",
                  "anchor": "Sec16",
                  "label": "Orthotopic methods",
                  "kind": "section",
                  "textQuote": {
                    "exact": "Orthotopic model",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Animal imaging cannot establish a change in the cSTAR cell state. A lower liver signal did not reach significance.",
            "baseline": {
              "doc": "main",
              "page": 20,
              "label": "Proliferation assays"
            }
          }
        },
        {
          "id": "L3",
          "source": "liao2024",
          "identityRelation": "Combination; E-form unresolved",
          "level": "cell_culture",
          "model": "SNU-449 RR",
          "design": "Combination assay",
          "intervention": "Sorafenib + (E)-AKTIV",
          "dose": null,
          "duration": {
            "value": 48,
            "unit": "h"
          },
          "comparator": "Single agents",
          "endpoint": "q interaction index",
          "result": "q=2.82; reported synergy.",
          "resultType": "combination",
          "locator": "Methods: Drug synergism; Fig.2G–I; Results",
          "missing": [
            "Exact component doses"
          ],
          "comparison": "No cSTAR DPD assessment.",
          "view": {
            "name": "Tested sorafenib combination",
            "label": "Fig. 2G–I",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-2",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/s12967-024-05545-5",
              "sourceUrl": "https://link.springer.com/article/10.1186/s12967-024-05545-5",
              "precision": "figure",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#figure-2",
                  "anchor": "figure-2",
                  "label": "Figure 2G–I",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "after combined drug treatment",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5#Sec14",
                  "anchor": "Sec14",
                  "label": "Combination methods",
                  "kind": "section",
                  "textQuote": {
                    "exact": "Drug synergism",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Combination findings do not establish an effect of AKT inhibitor IV alone.",
            "baseline": {
              "doc": "main",
              "page": 20,
              "label": "Proliferation assays"
            }
          }
        }
      ],
      "coverage": {
        "cell_culture": "Selected records",
        "animal": "E-form evidence, identity-qualified",
        "cell_free": "Not collected",
        "organoid": "Not collected",
        "ex_vivo": "Not collected",
        "human_observational": "Not collected",
        "human_interventional": "Not collected",
        "computational": "Not extracted; predictions must be separate"
      },
      "limitations": [
        "Not collected means outside this subset, not proof that evidence does not exist.",
        "No invented Match percentages; relevance scoring deferred.",
        "Read-only research checkpoint; UI and app source unchanged.",
        "Numerical values are reported values, not independently reproduced.",
        "Mechanistic comparison is interpretation, not proof of an error in cSTAR."
      ],
      "nextStep": "Design result cards around identity relation, evidence level, experiment conditions, outcome and source locator. Keep loaded reference distinct from new independent results.",
      "id": "aktiv",
      "name": "AKT inhibitor IV",
      "intro": "Mitochondrial accumulation, cell responses and identity-qualified combination evidence.",
      "identityLine": "CAS 681281-88-9 · Calbiochem 124011",
      "caution": "(E)-AKTIV is kept separate until equivalence to the reference reagent is verified."
    },
    "trkb": {
      "schema": "cstar-demo-evidence-v1",
      "collectedAt": "2026-12-15",
      "status": "bounded demonstration subset",
      "query": "Find studies investigating the selected scientific objects in the context of cell-state regulation. Examine the roles of TrkB homodimer, including their interactions and responses to perturbations. Find and report measured outcomes across cell-free assays, cell cultures, organoids, ex vivo tissues, animals and human observational/interventional studies where relevant; label computational predictions separately. Include negative, null, conflicting and adverse findings. For each experiment, record the model, design, dose/concentration and units, duration, comparator, endpoint, observed result and exact source location; mark missing data explicitly. Compare methods, experimental context and validation with the loaded cSTAR sources. Explain the evidence for relevance and any important differences.",
      "scope": "Three external primary papers plus loaded cSTAR reference; seven selected measured records and one model description.",
      "identity": {
        "selectedName": "TrkB homodimer",
        "aliases": [
          "TrkB–TrkB receptor complex",
          "TrkB receptor homodimer"
        ],
        "components": [
          {
            "name": "TrkB receptor",
            "gene": "NTRK2",
            "stoichiometry": 2
          }
        ],
        "referenceContext": "Full-length signalling receptor in BDNF-responsive SH-SY5Y-TrkB model; no exact accession/isoform assigned here.",
        "sourceLinks": [
          {
            "source": "cstar2022",
            "locator": "PDF p.14, Nonlinear model of the core signalling network and cell state transitions"
          },
          {
            "source": "shen2019",
            "locator": "Methods 2.5; Results 3.1–3.2"
          }
        ],
        "stateDimensions": [
          "Ligand-free versus BDNF-bound",
          "Inactive versus phosphorylated",
          "Plasma membrane versus endosome",
          "Endogenous receptor versus transfected/tagged construct"
        ],
        "separateEntities": [
          "BDNF homodimer is a ligand, not the TrkB receptor homodimer.",
          "TrkB–ERBB heterodimer is a different complex.",
          "Recombinant ECD fragments are not intact receptors.",
          "Truncated TrkB isoforms and deletion mutants must retain explicit construct labels."
        ],
        "limitations": "The word homodimer alone does not specify isoform, phosphorylation, ligand occupancy or cellular compartment. Gene alias is not an alias for the assembled complex."
      },
      "sources": [
        {
          "id": "cstar2022",
          "title": "Control of cell state transitions",
          "authors": "Rukhlenko OS et al.",
          "year": 2022,
          "doi": "10.1038/s41586-022-05194-y",
          "url": "https://doi.org/10.1038/s41586-022-05194-y",
          "access": "Local full PDF; selected experimental and modelling sections inspected",
          "role": "Loaded reference, not independent validation",
          "view": {
            "shortTitle": "Control of cell state transitions",
            "finding": "The reference phenotype and the modelled receptor assembly are kept separate.",
            "accessLabel": "Loaded full text",
            "flags": [
              "Loaded reference"
            ]
          },
          "reference": true
        },
        {
          "id": "shen2012",
          "title": "Brain-derived neurotrophic factor receptor TrkB exists as a preformed dimer in living cells",
          "authors": "Shen J; Maruyama IN",
          "year": 2012,
          "doi": "10.1186/1750-2187-7-2",
          "url": "https://link.springer.com/article/10.1186/1750-2187-7-2",
          "access": "Publisher full text; Figs.1,3 and Methods inspected",
          "role": "Direct dimer measurements",
          "view": {
            "shortTitle": "Preformed TrkB dimers in living cells",
            "finding": "Association was detected before ligand binding; the reporter response did not increase with BDNF.",
            "accessLabel": "Selected full text",
            "flags": [
              "Tagged receptor",
              "No-difference result"
            ]
          },
          "reference": false
        },
        {
          "id": "shen2019",
          "title": "Extracellular Juxtamembrane Motif Critical for TrkB Preformed Dimer and Activation",
          "authors": "Shen J et al.",
          "year": 2019,
          "doi": "10.3390/cells8080932",
          "url": "https://www.mdpi.com/2073-4409/8/8/932",
          "access": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
          "role": "Endogenous receptor and recombinant-domain experiments",
          "view": {
            "shortTitle": "Preformed dimers & juxtamembrane motif",
            "finding": "Dimer amount, phosphorylation and construct identity are separate measurements.",
            "accessLabel": "Selected full text",
            "flags": [
              "Endogenous neurons",
              "Cell-free fragments"
            ]
          },
          "reference": false
        },
        {
          "id": "zahavi2018",
          "title": "The receptor tyrosine kinase TrkB signals without dimerization at the plasma membrane",
          "authors": "Zahavi EE et al.",
          "year": 2018,
          "doi": "10.1126/scisignal.aao4006",
          "pmid": "29739881",
          "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/",
          "access": "PubMed abstract; publisher abstract and supplement contents. Complete methods not extracted.",
          "role": "Conflicting mechanistic evidence",
          "view": {
            "shortTitle": "Surface monomers & endosomal dimers",
            "finding": "A contrasting mechanistic account links receptor location with pathway-specific activation.",
            "accessLabel": "Abstract only",
            "flags": [
              "Conflicting evidence",
              "Compartment dependent"
            ]
          },
          "reference": false
        }
      ],
      "experiments": [
        {
          "id": "C1",
          "source": "cstar2022",
          "identityRelation": "TrkB pathway context; dimer not directly measured",
          "level": "cell_culture",
          "model": "Isogenic SH-SY5Y-TrkB",
          "design": "Ligand stimulation; phenotype observation",
          "intervention": "BDNF",
          "dose": {
            "value": 100,
            "unit": "ng/mL"
          },
          "duration": {
            "value": 72,
            "unit": "h"
          },
          "comparator": "Unstimulated cells; NGF-stimulated TrkA context",
          "endpoint": "Proliferation phenotype",
          "result": "BDNF-stimulated TrkB cells adopt the proliferation-associated state.",
          "resultType": "phenotypic",
          "locator": "PDF p.2, Fig.1b and Experimental system; PDF p.20, Extended Data Fig.1",
          "missing": [
            "Exact effect size not extracted"
          ],
          "comparison": "Reference phenotype and cell-state framework; not a direct count of receptor dimers.",
          "view": {
            "name": "BDNF-responsive phenotype",
            "label": "Fig. 1b",
            "page": 2,
            "url": "sources/main.pdf#page=2",
            "linkKind": "pdf-page"
          }
        },
        {
          "id": "C2",
          "source": "cstar2022",
          "identityRelation": "Modelled TrkB homodimer",
          "level": "computational",
          "model": "Rule-based TrkA/TrkB core network",
          "design": "Mechanistic ODE model",
          "intervention": "Modelled BDNF binding",
          "dose": null,
          "duration": {
            "value": 45,
            "unit": "min",
            "meaning": "Modelled core-network timescale"
          },
          "comparator": "No common experimental comparator for this model description",
          "endpoint": "Receptor activation and signalling dynamics",
          "result": "Ligand binding, receptor dimerization and phosphorylation are represented mechanistically. TrkB–ERBB heterodimers are also represented separately.",
          "resultType": "model_assumption",
          "locator": "PDF p.14, Nonlinear model of the core signalling network and cell state transitions",
          "missing": [
            "Dimer-specific experimental validation not extracted"
          ],
          "comparison": "Agreement with downstream signalling is not direct validation of receptor oligomerization or compartment-specific assembly.",
          "view": {
            "name": "Modelled receptor assembly",
            "label": "Model description",
            "page": 14,
            "url": "sources/main.pdf#page=14",
            "linkKind": "pdf-page"
          }
        },
        {
          "id": "S12A",
          "source": "shen2012",
          "identityRelation": "Tagged full-length receptor",
          "level": "cell_culture",
          "model": "CHO, GFP-TrkB",
          "design": "Cross-linking / immunoblot; three experiments",
          "intervention": "BDNF; BS3 cross-linking",
          "dose": {
            "value": 100,
            "unit": "ng/mL",
            "substance": "BDNF"
          },
          "duration": {
            "value": 5,
            "unit": "min"
          },
          "comparator": "No BDNF; no cross-linker",
          "endpoint": "Receptor association / phosphorylation",
          "result": "Dimers detectable without ligand; phosphorylation requires BDNF.",
          "resultType": "preformed_inactive_dimer",
          "locator": "Fig.1A,C; Methods: Chemical crosslinking",
          "missing": [
            "Quantitative dimer fraction"
          ],
          "comparison": "Sucrose blocks endocytosis; transfected system.",
          "view": {
            "name": "Ligand-free receptor association",
            "label": "Fig. 1A,C",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec2_83",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/1750-2187-7-2",
              "sourceUrl": "https://link.springer.com/article/10.1186/1750-2187-7-2",
              "precision": "section",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec2_83",
                  "anchor": "Sec2_83",
                  "label": "Crosslinking results",
                  "kind": "section",
                  "textQuote": {
                    "exact": "Preformed TrkB homodimers detected by chemical crosslinking",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#figure-1_83",
                  "anchor": "figure-1_83",
                  "label": "Figure 1",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Figure 1",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Association before stimulation and phosphorylation after BDNF were measured in CHO cells. This tests a mechanism in a different system.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "S12B",
          "source": "shen2012",
          "identityRelation": "Luciferase-tagged receptor",
          "level": "cell_culture",
          "model": "HEK293",
          "design": "Luciferase complementation; triplicate",
          "intervention": "BDNF",
          "dose": {
            "values": [
              50,
              100
            ],
            "unit": "ng/mL"
          },
          "duration": {
            "value": 10,
            "unit": "min"
          },
          "comparator": "0 ng/mL",
          "endpoint": "Complementation signal",
          "result": "BDNF and untreated signals indistinguishable.",
          "resultType": "reported_no_difference",
          "locator": "Fig.3B; Firefly LFC Methods",
          "missing": [
            "Exact p-value; temperature discrepancy: Results 37°C, Methods room temperature"
          ],
          "comparison": "No increase in this reporter does not establish absent receptor activation.",
          "view": {
            "name": "BDNF: no reporter increase",
            "label": "Fig. 3B",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/1750-2187-7-2",
              "sourceUrl": "https://link.springer.com/article/10.1186/1750-2187-7-2",
              "precision": "section",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83",
                  "anchor": "Sec4_83",
                  "label": "LFC results",
                  "kind": "section",
                  "textQuote": {
                    "exact": "10 min at 37°C",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#figure-3_83",
                  "anchor": "figure-3_83",
                  "label": "Figure 3",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Figure 3",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec11_83",
                  "anchor": "Sec11_83",
                  "label": "Methods · Firefly LFC",
                  "kind": "section",
                  "textQuote": {
                    "exact": "for 10 min at room temperature",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Publisher HTML loaded into Chromium with scripts and external resources disabled. Target heading in viewport and method text checked.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "discrepancy": {
            "field": "temperature",
            "title": "Incubation temperature",
            "label": "Temperature",
            "impact": "Temperature mismatch",
            "description": "The text for Figure 3B and the Firefly LFC method describe different temperatures for the 10-minute BDNF treatment.",
            "interpretation": "The separate sucrose protocol in Figure 3C does not resolve the temperature for Figure 3B.",
            "rows": [
              {
                "at": "Results · Fig. 3B",
                "target": "Sec4_83",
                "value": "37 °C"
              },
              {
                "at": "Methods · Firefly LFC",
                "target": "Sec11_83",
                "value": "Room temperature"
              }
            ],
            "status": "unresolved",
            "resolvedValue": null
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "A similar reporter signal does not rule out receptor activation. The two accounts of temperature differ.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "S19A",
          "source": "shen2019",
          "identityRelation": "Endogenous full-length receptor",
          "level": "cell_culture",
          "model": "Rat E18 hippocampal neurons, DIV12",
          "design": "Native PAGE / immunoblot; ≥3 repeats",
          "intervention": "BDNF",
          "dose": {
            "value": 1,
            "unit": "nM"
          },
          "duration": {
            "value": 15,
            "unit": "min"
          },
          "comparator": "Vehicle",
          "endpoint": "Dimer amount / phosphorylation",
          "result": "Dimers were detected before stimulation. After BDNF, phosphorylation increased and no change in dimer abundance was reported.",
          "resultType": "qualitative_activation_without_dimer_increase",
          "locator": "Fig.1; §3.1",
          "missing": [
            "Quantitative densitometry intentionally not performed"
          ],
          "comparison": "Primary neurons; not intact animals.",
          "view": {
            "name": "Endogenous neuronal dimers",
            "label": "Fig. 1",
            "page": null,
            "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot1-cells-08-00932",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.3390/cells8080932",
              "sourceUrl": "https://www.mdpi.com/2073-4409/8/8/932",
              "precision": "section",
              "targets": [
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot1-cells-08-00932",
                  "anchor": "sec3dot1-cells-08-00932",
                  "label": "Results §3.1",
                  "kind": "section",
                  "textQuote": {
                    "exact": "treatment with BDNF did not change the amount of TrkB dimer",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#cells-08-00932-f001",
                  "anchor": "cells-08-00932-f001",
                  "label": "Figure 1",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Figure 1.",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Dimers were present before stimulation in primary neurons. The timing of assembly in SH-SY5Y–TrkB remains open.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "S19B",
          "source": "shen2019",
          "identityRelation": "Recombinant extracellular fragments",
          "level": "cell_free",
          "model": "ECD430 versus ECD365",
          "design": "Native PAGE; ≥3 repeats",
          "intervention": "BDNF",
          "dose": null,
          "duration": {
            "text": "Overnight at 4°C"
          },
          "comparator": "No BDNF; alternate construct",
          "endpoint": "Dimerization",
          "result": "BDNF promotes ECD430 dimerization; ECD365 dimers occur without ligand.",
          "resultType": "construct_dependent",
          "locator": "Fig.2; §3.2",
          "missing": [
            "Dose conflict: Results says BDNF 1 nM, caption 0.33 µM"
          ],
          "comparison": "Fragments cannot establish intact-cell assembly.",
          "view": {
            "name": "Extracellular-domain constructs",
            "label": "Fig. 2",
            "page": null,
            "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.3390/cells8080932",
              "sourceUrl": "https://www.mdpi.com/2073-4409/8/8/932",
              "precision": "section",
              "targets": [
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932",
                  "anchor": "sec3dot2-cells-08-00932",
                  "label": "Results §3.2",
                  "kind": "section",
                  "textQuote": {
                    "exact": "BDNF (1.0 nM) overnight",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#cells-08-00932-f002",
                  "anchor": "cells-08-00932-f002",
                  "label": "Figure 2",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "BDNF (0.33 μM)",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "discrepancy": {
            "field": "dose",
            "title": "BDNF concentration",
            "label": "Concentration",
            "impact": "330× difference",
            "description": "The Results section and the Figure 2 caption report different BDNF concentrations for the extracellular fragments.",
            "interpretation": "0.33 µM equals 330 nM. The concentration used cannot be resolved from these two passages.",
            "rows": [
              {
                "at": "Results §3.2",
                "target": "sec3dot2-cells-08-00932",
                "value": "1 nM",
                "nM": 1
              },
              {
                "at": "Figure 2 caption",
                "target": "cells-08-00932-f002",
                "value": "0.33 µM",
                "nM": 330
              }
            ],
            "status": "unresolved",
            "resolvedValue": null
          },
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Recombinant fragments cannot establish assembly of an intact receptor. BDNF concentration is unresolved.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "Z18A",
          "source": "zahavi2018",
          "identityRelation": "Receptor assembly; compartment-dependent",
          "level": "cell_culture",
          "model": "Cell models; details not extracted from abstract",
          "design": "Imaging / biochemical assays",
          "intervention": "BDNF",
          "dose": null,
          "duration": null,
          "comparator": "Before/after ligand; membrane/endosome",
          "endpoint": "Oligomerization and initial activation",
          "result": "Monomeric surface signalling reported; dimers appear after internalization.",
          "resultType": "alternative_model",
          "locator": "Abstract, PMID 29739881",
          "missing": [
            "Dose",
            "Duration",
            "Constructs",
            "Replicates",
            "Figure-level extraction"
          ],
          "comparison": "Contrasts with preformed-dimer reports; methods and localization may matter.",
          "view": {
            "name": "Surface versus endosomal assembly",
            "label": "Abstract",
            "page": null,
            "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/#abstract",
            "linkKind": "abstract",
            "navigation": {
              "publicationId": "10.1126/scisignal.aao4006",
              "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/29739881/",
              "precision": "abstract",
              "targets": [
                {
                  "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/#abstract",
                  "anchor": "abstract",
                  "label": "Article abstract",
                  "kind": "abstract",
                  "textQuote": {
                    "exact": "at the plasma membrane",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "abstract",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Unclear",
            "verdict": null,
            "reason": "Surface and endosomal assembly must be compared separately. The abstract alone cannot establish equivalence of conditions.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "Z18B",
          "source": "zahavi2018",
          "identityRelation": "Functional dependence; not a selective dimer perturbation",
          "level": "cell_culture",
          "model": "Cell models; details not extracted from abstract",
          "design": "Dynamin-dependent endocytosis perturbation",
          "intervention": "Endocytosis disruption during BDNF stimulation",
          "dose": null,
          "duration": null,
          "comparator": "Endocytosis-permissive condition",
          "endpoint": "AKT versus ERK1/2 activation",
          "result": "Effective AKT activation requires endocytosis; ERK1/2 does not.",
          "resultType": "pathway_specific",
          "locator": "Abstract, PMID 29739881",
          "missing": [
            "Perturbation reagent/dose",
            "Duration",
            "Replicates",
            "Effect size"
          ],
          "comparison": "Suggests localization-dependent pathway differences; not a cSTAR replication.",
          "view": {
            "name": "AKT versus ERK1/2 response",
            "label": "Abstract",
            "page": null,
            "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/#abstract",
            "linkKind": "abstract",
            "navigation": {
              "publicationId": "10.1126/scisignal.aao4006",
              "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/29739881/",
              "precision": "abstract",
              "targets": [
                {
                  "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/#abstract",
                  "anchor": "abstract",
                  "label": "Article abstract",
                  "kind": "abstract",
                  "textQuote": {
                    "exact": "required for the effective activation of the kinase AKT",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "abstract",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "relation": {
            "scope": "Not tested",
            "verdict": null,
            "reason": "The endocytosis comparison addresses pathway activation. It does not directly test the predicted cell fate.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        }
      ],
      "coverage": {
        "cell_free": "Recombinant fragments only",
        "cell_culture": "Selected records, including primary neurons",
        "organoid": "Not collected",
        "ex_vivo": "Not collected",
        "animal": "Not collected; animal-derived cultured neurons are cell culture",
        "human_observational": "Not collected; human cell lines are not human participant studies",
        "human_interventional": "Not collected",
        "computational": "One explicitly separated reference-model record"
      },
      "limitations": [
        "Bounded subset, not a systematic or exhaustive search.",
        "No percentage Match scores assigned.",
        "No clinical efficacy or safety inference.",
        "No adverse finding selected; this does not establish absence of adverse effects.",
        "Reported no-difference results retain their assay and context; not proof of no biological effect.",
        "Direct dimer assays, signalling proxies and cell-state phenotypes must remain distinct.",
        "No new cSTAR model fitting or simulation performed.",
        "Uncollected fields are explicit; primary-paper discrepancies retained without silently resolving them."
      ],
      "nextStep": "Use evidence level, construct/state, directness of dimer evidence, conditions, outcome and source locator to design the results interface; preserve conflicting interpretations.",
      "id": "trkb",
      "name": "TrkB homodimer",
      "intro": "Receptor assembly, activation and the role of cellular location.",
      "identityLine": "TrkB × 2 · NTRK2 · BDNF-responsive complex",
      "caution": "Distinguish full-length receptors, tagged constructs and extracellular fragments."
    },
    "bdnf": {
      "id": "bdnf",
      "name": "BDNF",
      "mode": "audit",
      "schema": "cstar-demo-evidence-v1",
      "status": "Prepared source review",
      "scope": "Two selected experiments from the TrkB collection. No additional independent studies.",
      "collectedAt": "2026-12-17",
      "query": "Check the reported BDNF concentrations and incubation temperatures in two TrkB studies. Compare each result with its figure caption or method and retain both values when they disagree.",
      "identity": {
        "selectedName": "BDNF",
        "role": "Ligand used in TrkB experiments"
      },
      "sources": [
        {
          "id": "shen2019",
          "title": "Extracellular Juxtamembrane Motif Critical for TrkB Preformed Dimer and Activation",
          "authors": "Shen J et al.",
          "year": 2019,
          "doi": "10.3390/cells8080932",
          "url": "https://www.mdpi.com/2073-4409/8/8/932",
          "access": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
          "role": "Endogenous receptor and recombinant-domain experiments",
          "view": {
            "shortTitle": "BDNF concentration",
            "finding": "The Results section and the Figure 2 caption report different BDNF concentrations for the extracellular fragments.",
            "accessLabel": "Selected full text",
            "flags": [
              "BDNF",
              "Values differ"
            ]
          },
          "reference": false
        },
        {
          "id": "shen2012",
          "title": "Brain-derived neurotrophic factor receptor TrkB exists as a preformed dimer in living cells",
          "authors": "Shen J; Maruyama IN",
          "year": 2012,
          "doi": "10.1186/1750-2187-7-2",
          "url": "https://link.springer.com/article/10.1186/1750-2187-7-2",
          "access": "Publisher full text; Figs.1,3 and Methods inspected",
          "role": "Direct dimer measurements",
          "view": {
            "shortTitle": "Incubation temperature",
            "finding": "The text for Figure 3B and the Firefly LFC method describe different temperatures for the 10-minute BDNF treatment.",
            "accessLabel": "Selected full text",
            "flags": [
              "BDNF",
              "Values differ"
            ]
          },
          "reference": false
        }
      ],
      "experiments": [
        {
          "id": "S19B",
          "source": "shen2019",
          "identityRelation": "Recombinant extracellular fragments",
          "level": "cell_free",
          "model": "ECD430 versus ECD365",
          "design": "Native PAGE; ≥3 repeats",
          "intervention": "BDNF",
          "dose": null,
          "duration": {
            "text": "Overnight at 4°C"
          },
          "comparator": "No BDNF; alternate construct",
          "endpoint": "Dimerization",
          "result": "BDNF promotes ECD430 dimerization; ECD365 dimers occur without ligand.",
          "resultType": "construct_dependent",
          "locator": "Fig.2; §3.2",
          "missing": [
            "Dose conflict: Results says BDNF 1 nM, caption 0.33 µM"
          ],
          "comparison": "Fragments cannot establish intact-cell assembly.",
          "view": {
            "name": "330× difference",
            "label": "Results / Fig. 2",
            "page": null,
            "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.3390/cells8080932",
              "sourceUrl": "https://www.mdpi.com/2073-4409/8/8/932",
              "precision": "section",
              "targets": [
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932",
                  "anchor": "sec3dot2-cells-08-00932",
                  "label": "Results §3.2",
                  "kind": "section",
                  "textQuote": {
                    "exact": "BDNF (1.0 nM) overnight",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://www.mdpi.com/2073-4409/8/8/932#cells-08-00932-f002",
                  "anchor": "cells-08-00932-f002",
                  "label": "Figure 2",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "BDNF (0.33 μM)",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "discrepancy": {
            "field": "dose",
            "title": "BDNF concentration",
            "label": "Concentration",
            "impact": "330× difference",
            "description": "The Results section and the Figure 2 caption report different BDNF concentrations for the extracellular fragments.",
            "interpretation": "0.33 µM equals 330 nM. The concentration used cannot be resolved from these two passages.",
            "rows": [
              {
                "at": "Results §3.2",
                "target": "sec3dot2-cells-08-00932",
                "value": "1 nM",
                "nM": 1
              },
              {
                "at": "Figure 2 caption",
                "target": "cells-08-00932-f002",
                "value": "0.33 µM",
                "nM": 330
              }
            ],
            "status": "unresolved",
            "resolvedValue": null
          },
          "reviewExperiment": "Dimerization of TrkB extracellular fragments",
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "Recombinant fragments cannot establish assembly of an intact receptor. BDNF concentration is unresolved.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        },
        {
          "id": "S12B",
          "source": "shen2012",
          "identityRelation": "Luciferase-tagged receptor",
          "level": "cell_culture",
          "model": "HEK293",
          "design": "Luciferase complementation; triplicate",
          "intervention": "BDNF",
          "dose": {
            "values": [
              50,
              100
            ],
            "unit": "ng/mL"
          },
          "duration": {
            "value": 10,
            "unit": "min"
          },
          "comparator": "0 ng/mL",
          "endpoint": "Complementation signal",
          "result": "BDNF and untreated signals indistinguishable.",
          "resultType": "reported_no_difference",
          "locator": "Fig.3B; Firefly LFC Methods",
          "missing": [
            "Exact p-value; temperature discrepancy: Results 37°C, Methods room temperature"
          ],
          "comparison": "No increase in this reporter does not establish absent receptor activation.",
          "view": {
            "name": "Temperature mismatch",
            "label": "Results / Methods",
            "page": null,
            "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83",
            "linkKind": "html-anchor",
            "navigation": {
              "publicationId": "10.1186/1750-2187-7-2",
              "sourceUrl": "https://link.springer.com/article/10.1186/1750-2187-7-2",
              "precision": "section",
              "targets": [
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83",
                  "anchor": "Sec4_83",
                  "label": "LFC results",
                  "kind": "section",
                  "textQuote": {
                    "exact": "10 min at 37°C",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#figure-3_83",
                  "anchor": "figure-3_83",
                  "label": "Figure 3",
                  "kind": "figure",
                  "textQuote": {
                    "exact": "Figure 3",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Live browser navigation; target exists, content inspected, target scrolled into viewport after loading.",
                    "browser": "Chromium",
                    "scope": "figure",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                },
                {
                  "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec11_83",
                  "anchor": "Sec11_83",
                  "label": "Methods · Firefly LFC",
                  "kind": "section",
                  "textQuote": {
                    "exact": "for 10 min at room temperature",
                    "prefix": null,
                    "suffix": null
                  },
                  "verification": {
                    "status": "browser_verified",
                    "checkedOn": "2026-12-17",
                    "method": "Publisher HTML loaded into Chromium with scripts and external resources disabled. Target heading in viewport and method text checked.",
                    "browser": "Chromium",
                    "scope": "section",
                    "notGuaranteedAcrossBrowsersOrFuturePublisherChanges": true
                  }
                }
              ]
            }
          },
          "discrepancy": {
            "field": "temperature",
            "title": "Incubation temperature",
            "label": "Temperature",
            "impact": "Temperature mismatch",
            "description": "The text for Figure 3B and the Firefly LFC method describe different temperatures for the 10-minute BDNF treatment.",
            "interpretation": "The separate sucrose protocol in Figure 3C does not resolve the temperature for Figure 3B.",
            "rows": [
              {
                "at": "Results · Fig. 3B",
                "target": "Sec4_83",
                "value": "37 °C"
              },
              {
                "at": "Methods · Firefly LFC",
                "target": "Sec11_83",
                "value": "Room temperature"
              }
            ],
            "status": "unresolved",
            "resolvedValue": null
          },
          "reviewExperiment": "TrkB luciferase complementation in HEK293 cells",
          "relation": {
            "scope": "Related",
            "verdict": null,
            "reason": "A similar reporter signal does not rule out receptor activation. The two accounts of temperature differ.",
            "baseline": {
              "doc": "main",
              "page": 14,
              "label": "Receptor model"
            }
          }
        }
      ],
      "matchProfile": "source-review-v1"
    }
  },
  "slots": [
    {
      "id": "demo-aktiv",
      "collectionId": "aktiv",
      "name": "AKT inhibitor IV",
      "query": "Find studies investigating AKT inhibitor IV in the context of cell-state regulation. Verify chemical identity and synonyms; distinguish isomers and combinations. Record measured outcomes, experimental conditions and source locations; compare with the loaded cSTAR sources. Demonstration subset, not an exhaustive review.",
      "selected": [
        "aktiv"
      ],
      "results": [
        {
          "title": "Control of cell state transitions",
          "url": "https://doi.org/10.1038/s41586-022-05194-y",
          "authors": "Rukhlenko OS et al.",
          "year": "2022",
          "basis": "Full text",
          "searchedAt": "2026-12-15",
          "summary": "Loaded reference. AKT inhibitor IV 124011, 1 µM, 72 h: ATP and MTS proliferation proxies show different response magnitudes in TrkA/TrkB cultures (Extended Data Fig.1). Qualitative visual extraction; no digitized values or significance claim.",
          "shortlisted": false,
          "criteria": [],
          "sourceId": "cstar2022",
          "reference": true
        },
        {
          "title": "Anticancer/Antiviral Agent Akt Inhibitor-IV Massively Accumulates in Mitochondria and Potently Disrupts Cellular Bioenergetics",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/",
          "authors": "Meinig JM; Peterson BR",
          "year": "2015",
          "basis": "Abstract",
          "searchedAt": "2026-12-15",
          "summary": "Jurkat: 1 µM AKTIV, 15 min, estimated mitochondrial concentration >250 µM (Fig.5). HeLa: swelling/disintegration at 1 µM, 20 min (Fig.6). Mitochondrial effects complicate attribution to AKT alone. Abstract plus indexed full-text passages reviewed.",
          "shortlisted": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 1,
              "explanation": "Same named compound and CAS.",
              "evidence": "PubMed abstract and indexed full-text passages/Figs. 5–6; direct full-text access blocked.",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.7,
              "explanation": "Mitochondrial perturbation informs cell responses.",
              "evidence": "PubMed abstract and indexed full-text passages/Figs. 5–6; direct full-text access blocked.",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 0.9,
              "explanation": "Direct uptake and morphology measurements.",
              "evidence": "PubMed abstract and indexed full-text passages/Figs. 5–6; direct full-text access blocked.",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/"
            },
            {
              "name": "Comparison with cSTAR",
              "weight": 15,
              "score": 0.45,
              "explanation": "Different cell lineages; no STV/DPD analysis.",
              "evidence": "PubMed abstract and indexed full-text passages/Figs. 5–6; direct full-text access blocked.",
              "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4340353/"
            }
          ],
          "sourceId": "meinig2015",
          "reference": false
        },
        {
          "title": "Mito-LND and (E)-Akt inhibitor-IV: novel compounds inducing endoplasmic reticulum stress and ROS accumulation against hepatocellular carcinoma",
          "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5",
          "authors": "Liao S et al.",
          "year": "2024",
          "basis": "Full text",
          "searchedAt": "2026-12-15",
          "summary": "Identity-qualified E-form evidence (HY-14971); equivalence to 124011 unresolved. Includes cultured cells, a tested combination and mice. Keep this result separately labelled; conditions and limitations are in the structured evidence file.",
          "shortlisted": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 0.5,
              "explanation": "E-designated material; equivalence to 124011 remains unresolved.",
              "evidence": "Publisher full text; selected Methods, Results, Discussion and figure captions inspected.",
              "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.8,
              "explanation": "Cancer cell responses, resistance and perturbations.",
              "evidence": "Publisher full text; selected Methods, Results, Discussion and figure captions inspected.",
              "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 0.85,
              "explanation": "Selected cellular and animal observations.",
              "evidence": "Publisher full text; selected Methods, Results, Discussion and figure captions inspected.",
              "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5"
            },
            {
              "name": "Comparison with cSTAR",
              "weight": 15,
              "score": 0.4,
              "explanation": "Different lineage and compound designation; no DPD analysis.",
              "evidence": "Publisher full text; selected Methods, Results, Discussion and figure captions inspected.",
              "url": "https://link.springer.com/article/10.1186/s12967-024-05545-5"
            }
          ],
          "sourceId": "liao2024",
          "reference": false
        }
      ],
      "createdAt": "2026-12-15"
    },
    {
      "id": "demo-trkb",
      "collectionId": "trkb",
      "name": "TrkB homodimer",
      "query": "Find studies investigating the selected scientific objects in the context of cell-state regulation. Examine the roles of TrkB homodimer, including their interactions and responses to perturbations. Find and report measured outcomes across cell-free assays, cell cultures, organoids, ex vivo tissues, animals and human observational/interventional studies where relevant; label computational predictions separately. Include negative, null, conflicting and adverse findings. For each experiment, record the model, design, dose/concentration and units, duration, comparator, endpoint, observed result and exact source location; mark missing data explicitly. Compare methods, experimental context and validation with the loaded cSTAR sources. Explain the evidence for relevance and any important differences.",
      "selected": [
        "trkb-dimer"
      ],
      "results": [
        {
          "title": "Control of cell state transitions",
          "url": "https://doi.org/10.1038/s41586-022-05194-y",
          "authors": "Rukhlenko OS et al.",
          "year": "2022",
          "basis": "Full text",
          "searchedAt": "2026-12-15",
          "summary": "Loaded reference: BDNF-responsive SH-SY5Y-TrkB proliferation and a mechanistic dimerization model. Phenotype and model records are kept separate; receptor dimerization was not directly measured in the selected reference experiment.",
          "shortlisted": false,
          "criteria": [],
          "sourceId": "cstar2022",
          "reference": true
        },
        {
          "title": "Brain-derived neurotrophic factor receptor TrkB exists as a preformed dimer in living cells",
          "url": "https://link.springer.com/article/10.1186/1750-2187-7-2",
          "authors": "Shen J; Maruyama IN",
          "year": "2012",
          "basis": "Full text",
          "searchedAt": "2026-12-15",
          "summary": "Cross-linking and complementation support ligand-free TrkB association; BDNF activates the receptor. No BDNF-dependent increase in luciferase complementation. Tagged heterologous receptors; temperature discrepancy retained.",
          "shortlisted": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 0.9,
              "explanation": "Tagged TrkB receptor dimers studied directly.",
              "evidence": "Publisher full text; Figs.1,3 and Methods inspected",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.65,
              "explanation": "Receptor assembly and activation; not a measured cell-fate transition.",
              "evidence": "Publisher full text; Figs.1,3 and Methods inspected",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 0.9,
              "explanation": "Cross-linking and complementation measurements.",
              "evidence": "Publisher full text; Figs.1,3 and Methods inspected",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2"
            },
            {
              "name": "Comparison with cSTAR",
              "weight": 15,
              "score": 0.55,
              "explanation": "Heterologous cells and endocytosis-blocking conditions.",
              "evidence": "Publisher full text; Figs.1,3 and Methods inspected",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2"
            }
          ],
          "sourceId": "shen2012",
          "reference": false
        },
        {
          "title": "Extracellular Juxtamembrane Motif Critical for TrkB Preformed Dimer and Activation",
          "url": "https://www.mdpi.com/2073-4409/8/8/932",
          "authors": "Shen J et al.",
          "year": "2019",
          "basis": "Full text",
          "searchedAt": "2026-12-15",
          "summary": "Qualitative endogenous-neuron evidence and recombinant-domain comparisons. Dimer abundance and phosphorylation are distinct endpoints; fragment-assay dose discrepancy is retained in the detailed dataset.",
          "shortlisted": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 0.85,
              "explanation": "Endogenous receptors plus explicitly labelled ECD fragments.",
              "evidence": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
              "url": "https://www.mdpi.com/2073-4409/8/8/932"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.85,
              "explanation": "Ligand response, receptor activation and assembly.",
              "evidence": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
              "url": "https://www.mdpi.com/2073-4409/8/8/932"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 0.95,
              "explanation": "Direct biochemical measurements; qualitative limitations retained.",
              "evidence": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
              "url": "https://www.mdpi.com/2073-4409/8/8/932"
            },
            {
              "name": "Comparison with cSTAR",
              "weight": 15,
              "score": 0.6,
              "explanation": "Different neuronal context; no STV/DPD assessment.",
              "evidence": "Publisher full text; sections 3.1–3.2 and Figs.1–2 inspected",
              "url": "https://www.mdpi.com/2073-4409/8/8/932"
            }
          ],
          "sourceId": "shen2019",
          "reference": false
        },
        {
          "title": "The receptor tyrosine kinase TrkB signals without dimerization at the plasma membrane",
          "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/",
          "authors": "Zahavi EE et al.",
          "year": "2018",
          "basis": "Abstract",
          "searchedAt": "2026-12-15",
          "summary": "Conflicting account: initial surface signalling by monomers, followed by endosomal dimerization. Endocytosis dependence differs between AKT and ERK1/2. Abstract-level extraction only.",
          "shortlisted": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 0.9,
              "explanation": "TrkB oligomerization and compartment studied directly.",
              "evidence": "PubMed abstract; publisher abstract and supplement contents. Complete methods not extracted.",
              "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.85,
              "explanation": "Assembly and pathway-specific responses to endocytosis.",
              "evidence": "PubMed abstract; publisher abstract and supplement contents. Complete methods not extracted.",
              "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 0.9,
              "explanation": "Imaging and biochemical results reported in the abstract.",
              "evidence": "PubMed abstract; publisher abstract and supplement contents. Complete methods not extracted.",
              "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/"
            },
            {
              "name": "Comparison with cSTAR",
              "weight": 15,
              "score": 0.7,
              "explanation": "AKT/ERK provides a conceptual comparison; detailed conditions unextracted.",
              "evidence": "PubMed abstract; publisher abstract and supplement contents. Complete methods not extracted.",
              "url": "https://pubmed.ncbi.nlm.nih.gov/29739881/"
            }
          ],
          "sourceId": "zahavi2018",
          "reference": false
        }
      ],
      "createdAt": "2026-12-15"
    },
    {
      "id": "demo-bdnf",
      "collectionId": "bdnf",
      "name": "BDNF",
      "createdAt": "2026-12-17",
      "query": "Check the reported BDNF concentrations and incubation temperatures in two TrkB studies. Compare each result with its figure caption or method and retain both values when they disagree.",
      "selected": [
        "bdnf"
      ],
      "results": [
        {
          "sourceId": "shen2019",
          "title": "Extracellular Juxtamembrane Motif Critical for TrkB Preformed Dimer and Activation",
          "url": "https://www.mdpi.com/2073-4409/8/8/932",
          "authors": "Shen J et al.",
          "year": "2019",
          "summary": "The Results section and the Figure 2 caption report different BDNF concentrations for the extracellular fragments.",
          "basis": "Full text",
          "reference": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 1,
              "explanation": "BDNF is the explicitly named intervention in the TrkB extracellular fragment experiment.",
              "evidence": "Results §3.2; Figure 2 caption",
              "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.75,
              "explanation": "Directly addresses the concentration branch of the saved review question; does not cover the separate incubation-temperature branch.",
              "evidence": "Results §3.2; Figure 2 caption",
              "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 1,
              "explanation": "The two relevant passages report a BDNF concentration directly, with units. The reported difference does not establish which value was used.",
              "evidence": "Results §3.2; Figure 2 caption",
              "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932"
            },
            {
              "name": "Comparison of source passages",
              "weight": 15,
              "score": 1,
              "explanation": "Results §3.2 and the Figure 2 caption can be compared for the ECD fragment experiment.",
              "evidence": "Results §3.2; Figure 2 caption",
              "url": "https://www.mdpi.com/2073-4409/8/8/932#sec3dot2-cells-08-00932"
            }
          ],
          "searchedAt": "",
          "shortlisted": false,
          "matchProfile": "source-review-v1",
          "assessmentDate": "2026-12-17",
          "assessmentBasis": "Curated review of previously inspected source passages; no new search."
        },
        {
          "sourceId": "shen2012",
          "title": "Brain-derived neurotrophic factor receptor TrkB exists as a preformed dimer in living cells",
          "url": "https://link.springer.com/article/10.1186/1750-2187-7-2",
          "authors": "Shen J; Maruyama IN",
          "year": "2012",
          "summary": "The text for Figure 3B and the Firefly LFC method describe different temperatures for the 10-minute BDNF treatment.",
          "basis": "Full text",
          "reference": false,
          "criteria": [
            {
              "name": "Object identity",
              "weight": 30,
              "score": 1,
              "explanation": "BDNF is the explicitly named intervention in the TrkB luciferase complementation experiment.",
              "evidence": "Results · Fig. 3B; Methods · Firefly LFC",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83"
            },
            {
              "name": "Question & context",
              "weight": 30,
              "score": 0.75,
              "explanation": "Directly addresses the incubation-temperature branch of the saved review question; does not cover the separate concentration comparison.",
              "evidence": "Results · Fig. 3B; Methods · Firefly LFC",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83"
            },
            {
              "name": "Experimental relevance",
              "weight": 25,
              "score": 1,
              "explanation": "Results and Methods explicitly report the treatment temperature. Neither report is selected as the correct one.",
              "evidence": "Results · Fig. 3B; Methods · Firefly LFC",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83"
            },
            {
              "name": "Comparison of source passages",
              "weight": 15,
              "score": 1,
              "explanation": "The Results for Fig. 3B and the Firefly LFC method can be compared for the 10-minute treatment; Fig. 3C is a separate protocol.",
              "evidence": "Results · Fig. 3B; Methods · Firefly LFC",
              "url": "https://link.springer.com/article/10.1186/1750-2187-7-2#Sec4_83"
            }
          ],
          "searchedAt": "",
          "shortlisted": false,
          "matchProfile": "source-review-v1",
          "assessmentDate": "2026-12-17",
          "assessmentBasis": "Curated review of previously inspected source passages; no new search."
        }
      ]
    }
  ]
};
