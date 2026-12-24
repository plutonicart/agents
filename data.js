window.RESEARCH_DATA = {
  "version": "1.0.0",
  "documents": [
    {
      "id": "main",
      "file": "Control of cell state transitions Compressed Nature22.pdf",
      "title": "Control of cell state transitions",
      "role": "Main article · Nature 2022",
      "short": "Nature 2022",
      "doi": "10.1038/s41586-022-05194-y",
      "path": "sources/main.pdf",
      "pages": 43,
      "pageText": [
        "Nature  |  Vol 609  |  29 September 2022  |  975\nArticle\nControl of cell state transitions\nOleksii S. Rukhlenko1, Melinda Halasz1,2,5, Nora Rauch1,5, Vadim Zhernovkov1, Thomas Prince1, \nKieran Wynne1, Stephanie Maher1, Eugene Kashdan1, Kenneth MacLeod3, Neil O. Carragher3, \nWalter Kolch1,2 & Boris N. Kholodenko1,2,4 ✉\nUnderstanding cell state transitions and purposefully controlling them is a \nlongstanding challenge in biology. Here we present cell state transition assessment \nand regulation (cSTAR), an approach for mapping cell states, modelling transitions \nbetween them and predicting targeted interventions to convert cell fate decisions. \ncSTAR uses omics data as input, classifies cell states, and develops a workflow that \ntransforms the input data into mechanistic models that identify a core signalling \nnetwork, which controls cell fate transitions by influencing whole-cell networks. By \nintegrating signalling and phenotypic data, cSTAR models how cells manoeuvre in \nWaddington’s landscape1 and make decisions about which cell fate to adopt. Notably, \ncSTAR devises interventions to control the movement of cells in Waddington’s \nlandscape. Testing cSTAR in a cellular model of differentiation and proliferation shows \na high correlation between quantitative predictions and experimental data. Applying \ncSTAR to different types of perturbation and omics datasets, including single-cell \ndata, demonstrates its flexibility and scalability and provides new biological insights. \nThe ability of cSTAR to identify targeted perturbations that interconvert cell fates will \nenable designer approaches for manipulating cellular development pathways and \nmechanistically underpinned therapeutic interventions.\nThe concept of cell states is a useful lens through which to view and under-\nstand the organization of tissues and organisms, their development, and \nresponses to exogenous and endogenous changes. Although they were \ninitially based on phenotypical descriptions, global analysis methods \ncan now connect phenotypes with underlying molecular processes. These \nmethods characterize cell states with fine molecular resolution and open \nthe door to understanding how cell states can evolve and transition into \neach other. In 1940, Waddington suggested that cells move through a \nlandscape of mountains and valleys as rolling marbles from one (meta)\nstable state to another1. This now famous model appeals through its intui-\ntive nature but leaves open why the marbles roll into certain valleys and \nwhether they can revert to an initial state. Recent efforts have applied \ncomputational models to understand cell state transitions, generated \nby stochastic molecular processes2,3, or have used lineage analysis to \ncharacterize and infer cell state transitions4. These efforts have shown that \ncell states are interconvertible and that this involves changes in dynamic \nmolecular processes, such as gene expression and signal transduction \nnetworks. However, a critical gap is the lack of a mechanistic understand-\ning of how cellular networks drive cell state transitions that would allow \nus to purposefully manipulate and control cell states.\nHere, we present cSTAR, which distinguishes cell states, quantifies their \ndetermining elements, reconstructs a mechanistic network that controls \ncell state transitions, and identifies pathway manipulations that allow us \nto convert one cell state into another. cSTAR can use different types of \nomics data, is scalable to different data sizes and is flexible in terms of \nthe granularity of the analyses. We validate cSTAR with experimental data \nand identify precision interventions for controlling cell fate decisions.\n \nConcept of cSTAR\nAs its input, cSTAR uses molecular data that contain enough informa-\ntion to distinguish different cell states. Initially, we use reverse phase \nprotein arrays (RPPA) phosphoproteomic data and subsequently \nshow that other omics data are suitable if they contain perturbations \nand reflect different cell states. cSTAR integrates the following steps \n(Fig. 1a). (1) Data clustering and construction of a hyperplane separating \nthe molecular features that characterize a cell state. We use support \nvector machines (SVMs), as they exploit high dimensional space to \nefficiently separate data by maximizing the distance between data \npoints belonging to different cell states. (2) Construction of a state \ntransition vector (STV) that, in the molecular dataspace, indicates a \npath leading from the centroid of a point cloud of one cell state to the \ncentroid of another cell state. The STV identifies the components of a \ncore signalling network that governs cell state transitions. (3) A dynamic \nphenotype descriptor (DPD) that quantifies cell phenotypic changes \nin response to a perturbation by measuring whether the perturbation \nmoves the centroid towards or away from the separating hyperplane. \n(4) A Bayesian formulation of modular response analysis5 (BMRA), \nwhich reconstructs the topology, directions and strengths of causal \nconnections between nodes of the core network created from the com-\nponents specified by the STV. The DPD is an additional node in this \ncore network representing the remainder of the global network upon \nwhich the core network acts to drive cell fate transitions. (5) A resulting \nmechanistic model based on ordinary differential equations (ODEs) \nor stochastic differential equations (SDEs) that calculates the quality \nhttps://doi.org/10.1038/s41586-022-05194-y\nReceived: 11 January 2021\nAccepted: 4 August 2022\nPublished online: 14 September 2022\n Check for updates\n1Systems Biology Ireland, School of Medicine, University College Dublin, Dublin, Ireland. 2Conway Institute of Biomolecular and Biomedical Research, University College Dublin, Dublin, Ireland. \n3Cancer Research UK Edinburgh Centre, Institute of Genetics and Cancer, The University of Edinburgh, Edinburgh, UK. 4Department of Pharmacology, Yale University School of Medicine,  \nNew Haven, USA. 5These authors contributed equally: Melinda Halasz, Nora Rauch. ✉e-mail: boris.kholodenko@ucd.ie\n",
        "976  |  Nature  |  Vol 609  |  29 September 2022\nArticle\nand quantity of changes needed to convert one cell state to another. \nThis model quantifies the forces that move a cell along Waddington’s \nlandscape and provides direct instructions for experimental perturba-\ntions that can convert one cell state into another.\nExperimental system and datasets\nTo develop cSTAR we chose an experimental system that features robust \ncell fate decisions on the basis of subtle molecular differences. The \nSH-SY5Y human neuroblastoma cell line is a well-established model for \nneuronal differentiation, neurodegeneration and therapeutic target \ndiscovery6. Expression of the TrkA or TrkB receptor tyrosine kinases \n(RTKs) specifies different cell fates. TrkA stimulates differentiation \nmarked by neurite outgrowth, whereas TrkB drives proliferation7 \n(Fig. 1b). Differentiated TrkA-expressing cells (hereafter TrkA cells) \ncontinue to proliferate, albeit more slowly than TrkB-expressing cells \n(hereafter TrkB cells) (Extended Data Fig. 1). These diverse phenotypes \ncorrelate with clinical outcomes in neuroblastoma. TrkA expression is \nassociated with good prognosis, whereas TrkB expression correlates \nwith aggressive tumour behaviour8. TrkA and TrkB activate similar \nsignalling pathways, and it is unclear how they cause these distinct \ncell fate decisions7. We stimulated isogenic SH-SY5Y cell lines stably \nexpressing TrkA or TrkB receptors with their cognate ligands and used \na custom made RPPA with 115 validated antibodies (Supplementary \nTable 1). We measured the activities of pathways involved in TrkA and \nTrkB signalling7 in untreated cells and cells treated with NGF (TrkA \na\nb\nMolecular data\ncharacterizing\na cell state  \nSTV construction\nClustering and SVM\nseparation of\ncellular states \nInferred core network\nstates \nExperimental validation of\nperturbations predicted to\nconvert cell fates\n0.5\n–0.3\n1.2\n0.4\n–1.1\n0.9\n–0.6\nC\nB\nA\nDPD\nPredictive ODE model\nHyperplane\nC\nD\nB\nA\nHigh-rank\nSTV components \nBMRA inference\nof core network \nSTV\nSignalling dynamics\nDPD (S) dynamics describes cell\nmanoeuvring in Waddington’s landscape \nTrkA + NGF\n200 µm\nTrkB + BDNF \nSH-SY5Y cells\nTrkA\nTrkB\nNGF\nBDNF\nD\ndx\ndt\n= f(x, p, t)\ndS\ndt\ndU\ndS\n=\n+\nrsj\nΣ\nj\n(\nSst.st.\nxj\nst.st. ) xj(t)\n–\n(3)\n(2)\n(1)\n(4)\n(5)\n200 µm\nFig. 1 | Overview of cSTAR and experimental system. a, The cSTAR approach \nworkflow. Clockwise from top left: (1) acquisition of omics datasets; (2) cell \nstate classification by clustering and SVM state separation; (3) the STV \nindicates a path between centroids of cell state data point clouds; (4) a core \nsignalling network of high-ranked STV components is reconstructed by BMRA \nand the DPD summarizes the cell-wide network; (5) a mechanistic model of the \ncore network and cell state transitions. x, the outputs of signalling modules;  \nS, the DPD module output; U, the potential cell state transitions interpreted as \ncell manoeuvring in Waddington’s landscape. b, SH-SY5Y cells stably \nexpressing TrkA or TrkB receptors were stimulated with 100 ng ml−1 NGF or \nBDNF, resulting in differentiation or proliferation, which were assessed 72 h \nafter stimulation.\n",
        "Nature  |  Vol 609  |  29 September 2022  |  977\nligand) or BDNF (TrkB ligand) for 10 or 45 min (Extended Data Fig. 2 and \nSupplementary Table 1). After normalization, we calculated the fold \nchanges in protein phosphorylation levels or abundances, producing \na data point for each protein. In addition, TrkA and TrkB activities were \nmeasured by western blotting (Supplementary Table 2).\nSeparating distinct physiological states\nThe individual data points for TrkA and TrkB cells can be perceived as \npoints in the molecular dataspace of 115 dimensions (corresponding to \nthe measurement of 115 protein features) that describe the cell states. \nHowever, phenotypically SH-SY5Y cells exhibit only three different \nstates, a common ‘ground’ state with no growth factor stimulation, \na differentiation state following stimulation of TrkA cells with NGF, \nand a proliferation state following stimulation of TrkB cells with \nBDNF. This suggests that distinct states might be determined by \na handful of patterns hidden in the molecular data. Consequently, \ntransitions between different cell states can be described by a few \ncritical parameters, termed order parameters for complex systems9,10. \nWhereas in physics the order parameters are found by modelling state \ntransitions11,12, no mechanistic models can determine the dynamic \nchanges in whole-cell signalling patterns distinguishing cell states13. \nTo address this gap we developed the STV, which informs us how \nsignalling data patterns of a given cell state must change to allow one \ncell state transitioning into another.\nThe first step distinguishes and separates distinct cell states in pro-\ntein phosphorylation and/or expression dataspace using machine \nlearning methods to cluster and classify signalling patterns (Extended \nData Fig. 3a and Methods). Using a SVM14, we built a hyperplane that \nmaximizes the separation between distinct phenotypic states in the \nmultidimensional RPPA dataspace. Principal component analysis \n(PCA) visualizes this hyperplane that separates TrkA and TrkB cell \nstates (Fig. 2a).\nBuilding a state transition vector\nThe second step builds a vector which connects the centroids of the \npoint clouds that represent the differentiation and proliferation \nstates. The components of this vector are the differences of fold \nchanges in the phosphorylation levels or abundances of each protein \nbetween the centroids of the TrkA and TrkB point clouds. Dividing \nthis centroid-connecting vector by its length gives the STV (Fig. 2a). \nHence, the STV is a unit length vector that characterizes each molecule’s \ncontribution to the difference between cell states and determines the \ndirection of cell state transitions (here from differentiation to prolif-\neration). The absolute values of these contributions directly rank indi-\nvidual proteins according to their importance in switching cell states. \nThus, we can identify the components of a core signalling network that \ncontrols a larger network of cellular responses (Extended Data Fig. 3b). \nIncluding more components increases the granularity but also the \nnumber of perturbations needed for subsequent network reconstruc-\ntion. Hence, the cut-off for components to include depends on the data \nand desired granularity. Importantly, cSTAR robustly separates cell \nstates and determines core network components for different types \nof noisy omics data (Supplementary Information and Supplementary \nTables  14 and 15).\nIn the TrkA/B system, the highest ranked proteins are RTKs, cytosolic \nkinases (AKT and ERK), and the ribosomal S6 protein that is phospho-\nrylated by RSK and S6K, which themselves are targets of ERK and AKT \nsignalling pathways (Supplementary Table 3). We also included the \nJNK stress kinase, because we previously showed that JNK activation \ndynamics in neuroblastoma predicts clinical response15. The ERK and \nAKT pathways are main downstream effectors of TrkA and TrkB receptor \nsignalling16. This indicates that the differential integration of ERK and \nAKT activities may be key to determining different cell fates in these \ncells. Next, we tested whether this knowledge can be used to design \ninterventions that switch cell fates.\nThe dynamic phenotype descriptor\nA logical strategy would be to perturb the STV-defined core compo-\nnents experimentally and test whether these perturbations can change \nthe cell states. The STV contains information about the contributions \nof all signalling network components measured by RPPA. Removing \nthe core components from the STV renders it a representation of \nPC1\n–5\n0\n5\n10\n15\nPC2\n−5.0\n0\n5.0\nPC3\n–50\n–40\n–30\n–20\n–10\n0\n10\n20\n30\nControl\nTrkA, 10 min NGF\nTrkA, 45 min NGF\nTrkA, centroid\nTrkB, 10 min BDNF\nTrkB, 45 min BDNF\nTrkB, centroid\nSTV\nPC1\n–4\n–2\n0\n2\n4\n6\nPC2\n–1\n0\n1\n2\n3\n4\nPC3\n–60\n–40\n–20\n0\n20\n40\n60\n80\n100\nTrkA, 45 min NGF\nTrkA, centroid\nTrkB, RSKi, 45 min BDNF\nTrkB, 45 min BDNF\nTrkB, centroid\nTrkB, RSKi, centroid\nSTV\nPerturbation\nvector\nContributes to the\nchange of phenotype\nDoes not change\nthe phenotype\na\nb\nFig. 2 | Separation of proliferation and differentiation signalling patterns \nand projection of the STV into the PCA space. a, Following growth factor \nstimulation, TrkA (blue triangles) and TrkB (red triangle) cell states were \nseparated by SVM. Large triangles are point cloud centroids. Projections of \ndata points, the separating hyperplane (grey) and the STV (dark red) are shown \nin the space of the first three principal components. b, Decomposition of a \nperturbation vector (solid black line) into a vector collinear with the STV and a \nvector perpendicular to the STV (dotted lines). TrkB cells were treated with \nBDNF and the p90RSK inhibitor BI-D1870. Green triangles, TrkB data points \nafter perturbation. RSKi, RSK inhibitor.\n",
        "978  |  Nature  |  Vol 609  |  29 September 2022\nArticle\nthe overall signalling network downstream of the core components. \nIt also eliminates potentially confounding effects resulting from the \nperturbations indirectly affecting the activity of upstream network \ncomponents through feedback loops. For instance, ERK inhibition \nabolishes negative feedbacks to TrkA- or TrkB-mediated RAS activa-\ntion, which would register as a change in ERK signalling. However, this \nis inconsequential for ERK downstream signalling, as ERK is blocked by \nthe inhibitor. Thus, this reduced STV can estimate the network effects \nand biological outcomes of experimental perturbations.\nFor each perturbation, we determine a perturbation vector that con-\nnects the centroids of the point clouds before and after the perturba-\ntion. This vector changes the phenotype when it pushes the centroid \nof the point cloud across the hyperplane that separates different cell \nstates, stabilizes a cell state when moving the centroid away from the \nseparating hyperplane, or has no effect when it moves (nearly) parallel \nto this hyperplane (Fig. 2b). The perturbation outcomes are defined \nby the DPD. Its absolute value (|S|) quantifies the distance from the \nseparating hyperplane to a point cloud centroid, and its sign indicates \nthe direction relative to the STV. Here, S is positive if the point cloud \ncentroid is on the same side of the separating plane as the prolifera-\ntion cloud, and negative at the differentiation side. Any perturbation \nthat drives the cellular response from differentiation to proliferation \nincreases S and can change its sign to positive, whereas moving from \nproliferation to differentiation decreases S and can make it negative.\nFor experimental testing we targeted core components with small \nmolecule inhibitors. The effects of the inhibitors on the DPD correlated \nwell with their experimentally observed phenotypical effects (Sup-\nplementary Table 4). As predicted, Trk and p70S6K inhibition changed \nthe DPD from positive to negative values and strongly increased dif-\nferentiation of TrkB cells. The RSK inhibitor decreased differentiation \nin TrkA cells and weakly increased differentiation in TrkB cells. These \ncorrelations show that the DPD accurately predicts which perturbations \ncan move cells into the differentiation state. However, the DPD changes \ndo not necessarily correlate with the proliferation rate (Extended Data \nFig. 1), as some inhibitors can lead to cell cycle arrest and apoptosis, \nand because proliferation and differentiation may not be mutually \nexclusive in neuroblastoma.\nNonlinear dynamic models\nIn Waddington’s terms, the DPD predicts how we can steer a marble into \na valley without revealing why that steering works. The only means to \nboth precisely predict and explain the outcome of these experimental \nmanipulations, which manoeuvre a cell through a Waddington land-\nscape, is to explicitly model the nonlinear signalling dynamics that \ndetermine cell state transitions. This mechanistic model needs to com-\nprise (1) a faithfully reconstructed topology of the core network com-\nponents deduced from the STV with interaction signs and strengths; \nand (2) a network node, which summarizes the remainder of the global \nnetwork controlled by the core network and links signalling changes \nto phenotypic changes; this node output is the DPD described above.\nReconstructing a mechanistic core network\nWe previously developed a physics-based method—modular response \nanalysis (MRA)—to exactly reconstruct and quantify causal, local con-\nnections between network nodes, including feedback loops, from \nperturbation data5,17–19. Each node is a reaction module, which can be \na single protein or gene, a pathway, or any object defined in terms of \ninput–output relations. For instance, in our core network the ERK mod-\nule is a three-tier pathway that includes all RAF, MEK and ERK isoforms. \nThe network topology is quantified by connection coefficients—also \nknown as local responses—or connection strengths20. They cannot \nbe measured directly, as perturbations propagate. MRA infers net-\nwork connections from systems-level responses at steady states or at \ntime instances when a signalling response approaches its maximum \nor minimum, because in both cases the time derivative is zero21,22. \nWhereas the overall topology does not markedly change between early \npeak and steady-state responses, the connection strengths are highly \ndynamic22,23. The original MRA requires as many perturbations as there \nare network nodes and is sensitive to noise in the data24. To overcome \nthese limitations, we developed a Bayesian MRA (BMRA) that requires \nfewer perturbations, is tolerant to noise, and allows incorporation of \nexisting knowledge as a prior network to improve inference precision25. \nEven when this information is inaccurate for half of the network edges, \nBMRA recovers a nearly perfect network topology26.\nMapping the core components specified by the STV onto known sig-\nnalling pathways, we obtained a prior topology of a core network, which \nwas identical for the TrkA- and TrkB-expressing cells (Extended Data \nFig. 4a). To reconstruct the posterior network, we used drug perturba-\ntions (Supplementary Table 4) and measured 10- and 45-min timepoints \nin TrkA and TrkB cells stimulated with NGF or BDNF. Activation of TrkA, \nTrkB, EGFR, ERBB2, AKT and ERK peaked around 10 min and attained \nsteady-state levels at around 45 min (Extended Data Fig. 4b). BMRA net-\nwork reconstruction showed that connection strengths were different \nbetween the peak and steady-state levels (Supplementary Table 5), but \na consensus network can readily be derived for each cell line (Extended \nData Fig. 5). These signalling networks feature major differences—for \ninstance, the activation of the ERBB module by strong positive feedback \nfrom RSK to ERBB in the TrkB network. The ERBB→ERK→RSK→ERBB \nloop acts as an autocatalytic amplifier of the ERBB module. The strong \nactivation of p70S6K by ERK in TrkB cells is subverted into a strong \ninhibition of ERK by p70S6K in TrkA cells. Overall, the TrkA network \nhas more inhibitory connections, whereas the TrkB network comprises \nmore stimulatory interactions and positive feedback loops.\nThe DPD describes the phenotype as summary of molecular features \nof all other components of the cell-wide network (proteins, mRNAs, and \nso on), which are outside of the core network. Using BMRA to include \nthe DPD as a node in our core network enabled us to systematically \nexamine the influence of all core network pathways on cell state tran-\nsitions alone and in combination. We determined connections to the \nDPD, as a network node or module, for each core pathway (Fig. 3a,b). \nAs the DPD links the network to cell fate decisions, a connection to \nthe DPD node indicates how a signalling change influences the phe-\nnotype. A positive connection means that the cell is pushed towards \nproliferation, whereas a negative coefficient indicates a push to dif-\nferentiation. Because the changes in the DPD are downstream of the \ncore network and therefore require more time, we assessed the DPD \nresponses after 45 min of growth factor stimulation. Measuring fold \nchanges in the outputs of signalling pathways and the DPD module, \nwe obtained the global, systems-level responses to perturbations and \ninferred the influence of each signalling pathway on the DPD and cell \nphenotype (Fig. 3c,d and Supplementary Table 5). In this analysis, the \nERK and S6K modules have positive connection coefficients to the \nDPD promoting cell proliferation in both TrkA and TrkB networks. \nHowever, the influence of the RSK and JNK modules on cell phenotypes \nis drastically different. In the TrkA network, RSK and JNK suppress \nproliferation and induce differentiation, whereas in the TrkB network \nthese pathways do not influence the DPD and the phenotype. Thus, \nERK-induced activation of JNK and RSK modules in TrkB-expressing \ncells does not suppress proliferation of these cells.\nPredicting signalling dynamics\nThe BMRA-quantified core network topologies and their inferred influ-\nences on the DPD allow us to directly derive mechanistic models for \nTrkA and TrkB cells, which predict both the dynamics of core pathway \noutputs and associated changes in cellular phenotypes (see Methods for \na detailed model description). The TrkA and TrkB core networks contain \nthe same nodes but differ in connections and their strengths (Extended \nData Fig. 5). The model predicts that these differences cause distinct \nsignalling patterns, which is supported by experimental data (Fig. 4a,b). \n",
        "Nature  |  Vol 609  |  29 September 2022  |  979\nOn the basis of the inferred activation of ERBB by TrkB and amplifying \nautocatalytic loops, ERBB→ERK→ERBB and ERBB→ERK→RSK→ERBB, \nthe model predicts higher and sustained levels of active RTKs, ERK, \nAKT, S6K and RSK in TrkB cells compared with TrkA cells (Fig. 4a,b). \nThe model also correctly predicts the responses of core network path-\nways of TrkA and TrkB cells to NGF and BDNF stimulation and their \nresponses to different drug perturbations (Extended Data Figs. 6–8). \nFor example, S6K inhibition increases ERK and AKT activation owing \nto downregulation of S6K-induced negative feedback loops, which \nare stronger in TrkA than in TrkB cells (Extended Data Fig. 6a). In both \nTrkA and TrkB cells, inhibition of Trk receptors suppresses signalling \nby all core pathways confirming that they are driven by Trk receptors \n(Extended Data Fig. 6b). Even a moderate inhibition of ERK substantially \ndownregulates phosphorylation of ERBB, AKT and their downstream \neffectors in TrkB cells, whereas these effects are minute in TrkA cells \n(Extended Data Fig. 7a). This is explained by the positive feedback from \nthe ERK module to ERBB via RSK in TrkB cells (Fig. 3a,b). Also, AKT \ninhibition suppresses core pathways in TrkB more efficiently than in \nTrkA cells owing to positive feedback from AKT to ERBB in TrkB cells \n(Extended Data Fig. 7b). Thus, self-amplifying positive feedback loops \nfrom ERK and AKT to ERBB receptors drive the sustained proliferation \nof TrkB cells.\nCell manoeuvring in Waddington’s landscape\ncSTAR integrates cell state transitions into a mechanistic model, follow-\ning both the output kinetics of the core network and cellular phenotype \nchanges. It enables us to map how a cell manoeuvres in Waddington’s \nlandscape and how external perturbations influence a cell’s journey \nin this landscape. In the molecular dataspace, centroids of data point \nclouds present population-averaged cell states and phenotypes. Before \nligand stimulations or drug perturbations, cells reside in (meta)stable \nstates. Following a perturbation, centroid movements are governed by \ntwo forces: a signalling driving force emerging from the changes in core \nnetwork activities, and a restoring force that pushes the centroid back \nto its original (meta)stable state (Extended Data Fig. 9). Only pathways \nwith non-zero connections to the DPD node generate a driving force \nthat affects the DPD (Fig. 3 and Supplementary Table 5). The restoring \nforce is a gradient force that increases in the vicinity of the stable steady \nstate but then decreases to zero at the cell state separation surface \n(Extended Data Fig. 9a). A combination of signalling and restoring \nforces determines the shape of Waddington’s landscape (Extended Data \nFig. 9c). Whereas internal or external noise can stochastically induce \nthe crossing of landscape peaks and subsequent cell fate changes, the \nsignalling force directs cell fate decisions in a controlled way. Summa-\nrizing, cSTAR can calculate the driving signalling force and predict the \ncorresponding interventions, enabling us to steer cell fate decisions \nin Waddington’s landscape (Extended Data Fig. 9).\nOur simulations show that ligand stimulation moves TrkA and \nTrkB cells from the ground state through Waddington’s landscape \nalong different trajectories towards differentiation or proliferation \n(Fig. 4c–e). These predictions are supported by experimental data \n(Fig. 4f). Calculating the DPD trajectories after inhibitor pertur-\nbations (Fig. 5a–l) showed that TrkB or S6K inhibition promotes \na\nTrkA signalling network\nTrkB signalling network\nb\nc\nd\nJNK\nERK\nTrkA\nERBB\nAKT\nRSK\nS6K\nDynamic phenotype descriptor\nJNK\nERK\nTrkB\nERBB\nAKT\nRSK\nS6K\nDynamic phenotype descriptor\nPC1\n–4\n–2\n0\n2\n4\n6\nPC2\n–1\n0\n1\n2\n3\n4\nPC3\n–60\n–40\n–20\n0\n20\n40\n60\n80\n100\nTrkA, 45 min NGF\nTrkA, centroid\nTrkB, 45 min BDNF\nTrkB, centroid\nPC1\n–4\n–2\n0\n2\n4\n6\nPC2\n–1\n0\n1\n2\n3\n4\nPC3\n–60\n–40\n–20\n0\n20\n40\n60\n80\n100\nTrkA, 45 min NGF\nTrkA, centroid\nTrkB, RSKi, 45 min BDNF\nTrkB, 45 min BDNF\nTrkB, centroid\nTrkB, RSKi, centroid\nFig. 3 | Output of the DPD module. a,b, BMRA-reconstructed topologies of the \ncore signalling networks and connections to the DPD module in TrkA (a) and \nTrkB (b) cell lines. Arrowheads indicate activation, blunt ends show inhibition \nand line widths indicate the absolute values of interaction strengths. Edges \nspecific to TrkA and TrkB are shown in blue and red, respectively. c,d, Blue, red \nand green triangles show PCA-compressed 45 min data points for TrkA cells \ntreated with NGF, TrkB cells treated with BDNF (c,d), and a combination of \nBDNF and RSK inhibitor (RSKi; d). The distances of TrkB centroids to the \nseparating hyperplane (grey) before and after perturbation are shown by black \nlines. The DPD module output is the distance of a centroid from the separation \nhyperplane determined along or opposite the STV direction taken with the plus \nsign if the centroid is located on the right side from the separation hyperplane \n(proliferation), and with the minus sign if the centroid is at the left side \n(differentiation).\n",
        "980  |  Nature  |  Vol 609  |  29 September 2022\nArticle\ndifferentiation, whereas RSK inhibition in TrkA cells interferes with \ndifferentiation. All simulations, except DPD responses to MEK inhi-\nbition in TrkB cells, were corroborated by quantifying cell differ-\nentiation by imaging. MEK inhibition features an abrupt transition \nbetween differentiation and proliferation. Thus, a small inaccuracy \nin the calculated DPD response to MEK inhibitor might have led to \nan incorrect phenotypic prediction.\nNevertheless, the model captures both direct and network-mediated \neffects of drugs on cellular phenotypes. It predicted that ramping up \nAKT activity in TrkA cells converts differentiation into proliferation \n(Fig. 5m). This was experimentally confirmed by transfecting TrkA cells \nwith constitutively active myristoylated AKT (Fig. 5n,o). Simulations \npredicted that inhibition of TrkB, AKT, S6K or RSK converts TrkB sig-\nnalling to differentiation (Fig. 5a,b,g,i), as supported by experimental \n0\n10\n20\n30\n40\nTime (min)\n0\n2\n4\n6\n8\n10\nNormalized pAKT\nAKT\nTrkA\nTrkB\n0\n10\n20\n30\n40\n0\n2\n4\n6\n8\n10\n12\n14\nNormalized ppERK\nERK\n0\n10\n20\n30\n40\n0\n0.25\n0.50\n0.75\n1.00\n1.25\n1.50\n1.75\n2.00\nNormalized pJNK\nJNK\n0\n10\n20\n30\n40\n0\n0.5\n1.0\n1.5\n2.0\n2.5\nNormalized pS6K\nS6K\n0\n10\n20\n30\n40\n0\n0.5\n1.0\n1.5\n2.0\n2.5\n3.0\nNormalized pRSK\nRSK\n0\n10\n20\n30\n40\n0\n2\n4\n6\n8\n10\n12\nNormalized pERBB\nERBB\na\n0\n20\n40\n60\n0\n2\n4\n6\n8\nNormalized pTRK\nTrkA\nTrkB\n–5.0\n–2.5\n0\n2.5\n5.0\n0\n10\n20\n30\n40\n0.08\n0.04\n0\n–0.04\n–5.0\n–2.5\n0\n2.5\n5.0\n0\n10\n20\n30\n40\n0\n0.02\n0.04\nb\nc\nd\n0\n10\n20\n30\n40\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nTrkA\nTrkB\nTrkA control\nTrkA + NGF\nTrkB control\nTrkB + BDNF\n0\n0.2\n0.4\n0.6\nPercentage of\ndifferentiated cells\n*\nP = 0.013\n*\nP = 0.03\ne\nf\n–2.5\n0\n0\n20\n–\n–2.5\n0\n10\n20\n30\nTime (min)\nTime (min)\nTime (min)\nTime (min)\nTime (min)\nTime (min)\nPotential W\nTime (min)\nDPD value (S)\nPotential W\nTime (min)\nDPD value (S)\nTime (min)\nFig. 4 | Computing signalling patterns and modelling cell manoeuvring in \nWaddington’s landscape using the DPD. a,b, Experimental data on AKT, ERK, \nJNK, S6K, RSK and ERBB (a) and Trk (b) are imposed on model-predicted time \ncourses for NGF-stimulated TrkA (blue) and BDNF-stimulated TrkB (red) cells. \nc,d, Waddington’s landscape evolution predicted by the model for TrkA (c) and \nTrkB (d) cells following ligand stimulation. The Waddington landscape \npotential W is plotted against the DPD output (S) and time (0 to 45 min). At t = 0, \ncells reside in a stable ground state (s0). Following stimulation by growth \nfactors, TrkA and TrkB cells manoeuvre to differentiation (c) and proliferation \n(d) states (model-predicted trajectories are shown by black lines).  \ne, Experimentally measured (dots) and model-predicted (solid lines) DPD \nresponses (S) to ligand stimulation in TrkA and TrkB cells. f, Percentages of \ndifferentiated TrkA and TrkB cells stimulated with growth factors for 72 h \ncompared with unstimulated controls. The decrease in differentiation of \nBNDF-stimulated TrkB cells reflects the increase in proliferation. Data are \nmean ± s.e.m. for n = 3 biologically independent experiments. The data are \nshown in Supplementary Table 13. *P < 0.05, unpaired one-sided t-test.\n",
        "Nature  |  Vol 609  |  29 September 2022  |  981\nobservations (Fig. 5d,e,j,l). Representative images of TrkA and TrkB cells \nfor all inhibitor perturbations are shown in Extended Data Figs. 10 and 11.\nUsing the model, we calculated cell state responses for drug com-\nbinations. The efficiency of a two-drug combination was assessed \nby the DPD response across a two-dimensional plane of drug doses, \nsimilar as pathway responses are assessed in pharmacology and thera-\npeutics27. The lines of constant DPD are termed Loewe isoboles. For \nnon-interacting drugs, Loewe isoboles are straight lines and for syn-\nergizing inhibitors they are concave, whereas convex isoboles indicate \nantagonism. Predictive simulations suggested that combining ERBB \n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nTrkA, no inhibitor\nTrkB, no inhibitor\nTrkA\nTrkB\nTrk inhibition\n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nAKT inhibition\n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nJNK inhibition\na\nb\nc\n0\n0.2\n0.4\n0.6\nDifferentiated\ncells (%)\n*\nP = 0.004\n0\n0.2\n0.4\n0.6\n*\nP = 0.025\n0\n0.2\n0.4\n0.6\nd\ne\nf\n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nS6K inhibition\n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nMEK inhibition\n0\n10\n20\n30\n40\nTime (min)\n–4\n–2\n0\n2\n4\n6\nDPD output S\nProliferation\nDifferentiation\nRSK inhibition\ng\nh\ni\n0\n0.2\n0.4\n0.6\nDifferentiated\ncells (%)\n*\nP = 0.005\n0\n0.2\n0.4\n0.6\n0\n0.2\n0.4\n0.6\n*\nP = 0.05\n*\nP = 0.026\nj\nk\nl\n0\n10\n20\n30\n40\nTime (min)\n–5.0\n–2.5\n0\n2.5\n5.0\n7.5\nDPD output S\nProliferation\nDifferentiation\nTrkA + myrAKT + NGF\nTrkA + NGF\nm\nn\no\nTrkA + NGF\nTrkA + NGF\n+ Trki\nTrkB + BDNF\nTrkB + BDNF\n+ Trki\nTrkA + NGF\nTrkA + NGF\n+ AKTi\nTrkB + BDNF\nTrkB + BDNF\n+ AKTi\nTrkA + NGF\nTrkA + NGF\n+ JNKi\nTrkB + BDNF\nTrkB + BDNF\n+ JNKi\nDifferentiated\ncells (%)\nDifferentiated\ncells (%)\nTrkA, no inhibitor\nTrkB, no inhibitor\nTrkA\nTrkB\nTrkA + NGF\nTrkA + NGF\n+ S6Ki\nTrkB + BDNF\nTrkB + BDNF\n+ S6Ki\nTrkA + NGF\nTrkA + NGF\n+ MEKi\nTrkB + BDNF\nTrkB + BDNF\n+ MEKi\nTrkA + NGF\nTrkA + NGF\n+ RSKi\nTrkB + BDNF\nTrkB + BDNF\n+ RSKi\nDifferentiated\ncells (%)\nDifferentiated\ncells (%)\nTrkA + myrAKT\nTrkA + myrAKT + NGF\n400 μm\n400 μm\n400 μm\n400 μm\nFig. 5 | Model-predicted DPD values and quantification of phenotypic \nresponses of TrkA and TrkB cells to different inhibitors. a–c,g–i, Model- \npredicted time courses (lines) and experimentally measured (dots) DPD \nresponses of TrkA (blue) and TrkB (red) cells to treatment with inhibitors of  \nTrk (a), AKT (b), JNK (c), S6K (g), MEK (h) and RSK (i). (Inhibitor concentrations \nare provided in Extended Data Figs. 6–8). d–f,j–l, Percentages of differentiated \nTrkA and TrkB cells quantified using live-cell imaging. Cells were treated  \nwith inhibitors of Trk (d), AKT (e) and JNK (f), S6K (j), MEK (k) and RSK (l).  \nm, Simulated DPD time course of the response of NGF-stimulated TrkA cells  \nto a tenfold increase in AKT activity predicts persistent proliferation (solid \nline), whereas simulated DPD time course of NGF-stimulated control cells \npredicts differentiation (dashed line). n,o, Live-cell images of TrkA cells \ntransfected with myristoylated AKT with (o) or without (n) NGF stimulation for \n72 h. Representative images of three biological replicates are shown. Images in  \n(n,o) confirm the predictions of the model (m). Data are mean ± s.e.m. of n = 3 \nbiologically independent experiments. *P < 0.05, unpaired one-sided t-test.\n",
        "982  |  Nature  |  Vol 609  |  29 September 2022\nArticle\nand MEK inhibition synergizes to change the DPD and induce differen-\ntiation in TrkB cells (Fig. 6a) without affecting cell states in TrkA cells \n(Extended Data Fig. 12a). Experimentally, combination treatment with \ngefitinib (ERBB inhibitor) and trametinib (MEK inhibitor) markedly \ninduced TrkB cell differentiation, despite individual treatments at \ndouble doses being ineffective (Fig. 6b and Extended Data Fig. 13). This \ncombination of inhibitors synergistically induced FAK phosphoryla-\ntion (Fig. 6c), which is a well-established differentiation marker28. As \npredicted by the model, TrkA cell states were not affected (Extended \nData Fig. 12b,c).\ncSTAR flexibility and scalability\nNext, we tested cSTAR’s performance with data of different types and \nscales. Using the same conditions as in the RPPA dataset, we acquired \nquantitative phosphoproteomics mass spectrometry datasets for TrkA \nand TrkB cells (Supplementary Table 6). Calculating the STV and DPD \nchanges for cell-wide signalling pattern of around 5,000 phospho-\nrylation sites (Supplementary Tables 7 and 8) resulted in similar core \nnetwork components (Extended Data Fig. 15) and a key prediction \nof synergy between ERBB and MEK inhibitors in inducing TrkB cell \ndifferentiation without affecting the TrkA cell phenotype (Fig. 6d and \nSupplementary Information), which was experimentally validated. \nThus, cSTAR produces robust and reproducible results even when the \ninput data differ vastly in scale and bias.\nRAF inhibitor-resistant melanoma\nTo map mechanisms of drug resistance, we applied cSTAR to an exten-\nsive RPPA dataset of 238 proteins measured under 89 perturbations of \nRAF inhibitor-resistant SKMEL-133 cells29. As different phenotypic states \nwe selected proliferation (untreated cells) and apoptosis induced by \ncombination treatment with MEK plus PI3K, AKT or mTOR inhibitors \n(Extended Data Fig. 16). The STV ranked the MEK–ERK, AKT, mTOR–\nS6K, SRC, CDK4/6, PKC and IRS modules as the components of a core \nnetwork that controlled these states (Supplementary Table 9 and \nMethods). Next, we applied BMRA to single-drug perturbation data, \ninferring the core network circuitry and its connections to the DPD \nmodule (Fig. 7a and Supplementary Table 10). The reconstructed net-\nwork included known signalling routes, including the IRS-mediated \nactivation of the ERK and AKT modules, AKT activation of mTOR, \nCDK4/6 activation by ERK and mTOR, and negative feedback from \n0\n1\n2\n3\n4\n5\n6\nERBBi/Kd\n0\n0.2\n0.4\n0.6\n0.8\n1.0\n1.2\nMEKi/Kd\n–3\n–2\n–1\n0\n1\n2\n3\n4\n5\n6\nDPD output value S\n0\n0.2\n0.4\nDifferentiated cells (%)\n*\nP = 0.0024\nP = 0.016\nP = 0.011\na\nb\nTrkA, control\nTrkA, 0.5 μM TRAM\nTrkA, 2.5 μM GEF\nTrkA, 0.25 μM TRAM\n+ 1.25 μM GEF\nTrkB, control\nTrkB, 0.5 μM TRAM\nTrkB, 2.5 μM GEF\nTrkB, 0.25 μM TRAM\n+ 1.25 μM GEF\n–60\n–40\n–20\n0\n20\n40\n60\nDPD output (S)\nV5 (TrkA/B)\npFAK (Y397)\ntFAK\npTrkA/B\nGAPDH\nBDNF (100 ng ml–1) \n−\n+\n+\n+\n+\n+\n+\n+\nTrametinib (μM)\n−\n0.2\n−\n−\n0.05 0.1\n−\n0.1\nGeﬁtinib (μM)\n−\n2.5\n5\n2.5 1.25\n−\n−\n−\nc\nd\nControl\n(TrkB + BDNF)\n0.2 μM TRAM\n2.5 μM GEF\n0.1 μM TRAM\n+ 1.25 μM GEF\nFig. 6 | Inhibition of ERBB and ERK modules synergistically induces \ndifferentiation of TrkB-expressing cells. a, Model-predicted DPD  \nresponses of TrkB cells to ERBB and MEK inhibitors applied separately and in \ncombinations are shown in a 2D plane of the drug doses at 45 min following \nBDNF stimulation. Constant DPD lines, Loewe isoboles, show the borders \nbetween the differently coloured areas. Concave isoboles demonstrate \nsynergy. Kd, dissociation constant. b, Percentages of differentiated TrkB cells \ncorroborate the model-predicted synergy between ERBB and MEK inhibitors in \ninducing TrkB cell differentiation. Data are mean ± s.e.m. of n = 3 biologically \nindependent experiments. *P < 0.05, unpaired one-sided t-test. c, Responses of \nFAK phosphorylation (cell differentiation marker28) to gefitinib (2.5 and 5 μM), \ntrametinib (0.1 and 0.2 μM) and combined (2.5 μM gefitinib and 0.05 μM \ntrametinib, and 1.25 gefitinib and 0.1 μM trametinib) at 72 h. Gel source data are \nshown in Supplementary Fig. 1. Representative blot of three biological \nreplicates is shown. d, ERBB and MEK inhibitors synergistically induce Trk \nB cell differentiation. The DPD values calculated are calculated using \nphosphoproteomics data from mass spectrometry for TrkA and TrkB cells \ntreated with trametinib (0.5 μM), gefitinib (2.5 μM) and combined (0.25 μM \ntrametinib and 1.25 μM gefitinib) after 45 min of stimulation. Data are \nmean ± s.e.m. of n = 3 biologically independent samples examined over 2 \nindependent experiments. The dashed, red bar shows the expected DPD value \nfor the Bliss independence of a combination treatment of TrkB cells with \ntrametinib and gefitinib.\n",
        "Nature  |  Vol 609  |  29 September 2022  |  983\nmTOR to IRS26. However, BMRA also uncovered activating connec-\ntions from PKC to AKT, mTOR, SRC and CDK4/6, a negative connection \nfrom PKC to IRS, and CDK4/6-induced positive and negative feedback \nloops to the AKT and SRC modules (Fig. 7a). On the basis of their direct \nconnections to the DPD, mTOR and PKC drive proliferation, whereas \nthe phenotypical effect of other nodes is indirect. For instance, ERK \nactivates mTOR through SRC and CDK4/6 to stimulate proliferation, \npartially counteracted by CDK4/6-mediated feedback inhibition of ERK. \nAlthough SRC directly inhibits the DPD, it stimulates proliferation on \nthe systems level by activating mTOR.\nMYC inhibition synergizes with BRAF or MEK inhibition to suppress \nproliferation and induce apoptosis29. Thus, we added MYC to our core \nnetwork and re-inferred network connections. This extended network \nwas very similar to the original network except that CDK inhibited SRC \nnot directly, but via MYC (Fig. 7b and Supplementary Table 10). The \nequivalence of these networks illustrates that BMRA allows zooming \nin or out on the inferred connections by adding nodes of interest or \ndeleting unimportant nodes5.\nInformed by the BMRA network reconstruction, we built a nonlin-\near dynamical model of SKMEL-133 cell signalling and phenotypic \na\nb\nSRC\nERK\nIRS\nPKC\nAKT\nCDK\nmTOR\nDynamic phenotype descriptor\nSRC\nERK\nIRS\nPKC\nAKT\nCDK\nmTOR\nDynamic phenotype descriptor\nMYC\n0\n2\n4\n6\n8\n10\nERKi/Kd\n0\n2\n4\n6\n8\n10\nMYCi/Kd\n−10\n−8\n−6\n−4\n−2\n0\n2\n4\n6\n8\n10\nDPD output (S)\n0\n2\n4\n6\n8\n10\nPI3K/AKT inhibitor/Kd\n0\n2\n4\n6\n8\n10\nIGF1R/INSR inhibitor/Kd\n−10\n−8\n−6\n−4\n−2\n0\n2\n4\n6\n8\n10\nDPD output (S)\nc\nd\n–10 –5\n0\n5\n10\n0\n2\n4 6\n8\n0.06\n0.08\n0.10\n–10 –5\n0\n5\n10\n0\n2\n4 6\n8\n0.06\n0.08\n0.10\n–10 –5\n0\n5\n10\n0\n2\n4\n6\n8\n0.06\n0.08\n0.10\ne\nf\ng\nMYC is added to a core network\n0 –5\n0\n2\n4 6\n0 –5\n0\n2\n4 6\n0 –5\n0\n2\n4\n6\nDPD output (S)\nTime (h)\nPotential W\nDPD output (S)\nTime (h)\nPotential W\nPotential W\nTime (h)\nDPD output (S)\nFig. 7 | cSTAR analysis of RAF inhibitor-resistant SKMEL-133 cells.  \na,b, Inferred topologies of a core signalling network that lacks (a) or includes \n(b) MYC. Arrowheads indicate activation, blunt ends show inhibition and line \nwidths indicate the absolute values of interaction strengths. c,d, Model- \npredicted steady-state DPD responses to MYC and MEK inhibitors (c) and \ninsulin and IGF1R (insulin/IGF1R) inhibitors with PI3K and AKT (PI3K/AKT) \ninhibitors (d) are shown by Loewe isoboles. Synergy is more pronounced in d. \ne–g, Model-predicted SKMEL-133 cell manoeuvring (black lines) in \nWaddington’s landscape following inhibitor treatments. The Waddington \nlandscape potential (W) plotted against the DPD (S) and time. At t = 0, cells \nreside in a highly proliferating state (high positive values of DPD). PI3K/AKT \nand insulin/IGF1R inhibitors were added at t = 30 min at the 3Kd and 4Kd doses. \ne,f, When the inhibitors were applied separately, the decreasing DPD values \nremain in the proliferation region (positive DPD values). g, Treated with a \ncombination of inhibitors in twice lower doses (1.5Kd for PI3K/AKT inhibition \nand 2Kd for insulin/IGF1 inhibition), the cells manoeuvre to the apoptotic state \nmanifested by negative DPD values. A threshold-like switch to negative DPD \n(black arrow) is a switch from proliferation to apoptosis.\n",
        "984  |  Nature  |  Vol 609  |  29 September 2022\nArticle\nbehaviour. Because cSTAR enables building models of different granu-\nlarities, we tested the effects of including or omitting MYC. Adding MYC \nonly changed parameters of modules directly interacting with MYC \nwithout changing any model predictions. Thus, the ODE description of \neach network module can be extended to include additional mechanis-\ntic knowledge (see Methods for successive steps of model refinement).\nThe model predicted that an mTOR inhibitor was the most efficient \nsingle drug to induce apoptosis in SKMEL-133 cells, whereas PI3K–AKT \ninhibition was less effective (Extended Data Fig. 17a). This differen-\ntial sensitivity is explained by the double-positive feedback between \nCDK4/6 and mTOR (Fig. 7a,b), which greatly increases the stimulation \nof proliferation by mTOR and CDK4/6. PKC inhibition also markedly \nreduced proliferation, as PKC directly influences the DPD, whereas inhi-\nbition of other nodes, including MEK–ERK signalling, was less effective.\nThe cSTAR model recapitulated the results by Korkut et al.29, includ-\ning the synergy between MEK and MYC inhibitors (Fig. 7c). Further-\nmore, the model predicted that combining inhibition of insulin–IGF1R \nand PI3K–AKT enhances synergy (see Fig. 7d). This result is supported \nby calculating the Talalay–Chou combination index (CI) (Methods) and \nsimulating SKMEL-133 cell manoeuvring in Waddington’s landscape \nfollowing inhibitor treatments. Inhibitors of PI3K–AKT or insulin–IGF1R \ngiven separately do not switch the DPD to the negative, apoptotic region \n(Fig. 7e,f). However, given in combination at half their respective doses, \nthey shift the DPD to apoptosis (Fig. 7g). We also found that combining \nMEK–ERK and PI3K–AKT inhibitors was highly synergistic30 (Extended \nData Fig. 17b). This example shows that cSTAR is a powerful tool to \nanalyse drug responses and predict synergistic combinations.\nEpithelial–mesenchymal transition\ncSTAR quantifies phenotypic changes via the DPD, opening the possibil-\nity of integrating different omics datasets by comparing the normalized \nDPD changes following perturbations. Testing this, we applied cSTAR \nto two datasets that analysed the suppression of epithelial–mesenchy-\nmal transition (EMT) by kinase inhibitors. One study used single-cell \nRNA sequencing (scRNA-seq) of four cancer cell lines stimulated with \nthree different ligands, TGFβ, EGF and TNF31. The other used single-cell \nresolution mass cytometry of phosphoproteomic responses in Py2T \nbreast cancer cells stimulated with TGFβ32.\nThe results of the cSTAR analysis (Extended Data Fig. 18 and Sup-\nplementary Information) correspond well to the original phenom-\nenological observations and conclusions drawn in the original \nstudies31,32 (Extended Data Fig. 19 and Supplementary Table  11). They \nshow that cSTAR correctly captures the relationships between pheno-\ntypical and underlying molecular states. Moreover, cSTAR adds new \ninsights. Of note, the DPD analysis of scRNA-seq data demonstrated \nthat at single-cell resolution the observed partial EMT states comprise \na continuum of intermediate states between fully epithelial and fully \nmesenchymal states (Extended Data Figs. 20 and 21). To underpin these \nstates with mechanistic interpretations, which was previously not pos-\nsible, we applied BMRA to reconstruct the twelve signalling networks \n(four cell lines and three ligands), underlying these phenotypes in each \ncell type under each condition. These networks show how differential \nnetwork topologies and connection strengths cause cell-type- and \nstimulation-specific responses (Supplementary Table  12). These recon-\nstructions of different network topologies will help designing the most \ninformative experiments to disentangle the relationships between \nthese multiple EMT states.\nDiscussion\nA major challenge for modern biologists is the interpretation of the \nvast amount of different data types that are generated. There is a need \nfor tools that can progress accurate classifications into an actionable \nand causal analysis of cell states, enabling us to control transitions \nbetween them. cSTAR bridges the current gap between classification \nand mechanistic understanding of cell states and produces actionable \npredictions. This is enabled by three key features.\nFirst, the SVM accurately determines the maximal margin hyper-\nplane14 that separates different cell states in the dataspace, whereas \nthe STV identifies the molecular network components that control \ncell state transitions. Generally, several sequential or alternative cell \ntransitions between several state states are possible. The STV can be \nbuilt between any of two selected states, pointing to the overall change \nin the molecular features required for the transition between these two \nstates. However, biologically not all transitions are possible, and this \nis an exciting topic for further cSTAR applications.\nSecond, the DPD enables us to connect phenotypical to molecu-\nlar changes and the movement in Waddington’s landscape. The idea \nbehind the DPD is based on two pillars: (1) non-equilibrium thermody-\nnamics suggests that different physicochemical systems can behave \nsimilarly in the vicinity of a critical state, and the system dynamics \ncan be parametrized by the distance to the critical point9, and (2) our \nresults suggest that not only is the binary SVM classification informa-\ntive, but the distance to the separating hyperplane also determines \nwhen the variety of small quantitative changes in the signalling pat-\nterns can result in the qualitative change in the cell state. This dis-\ntance is determined by the absolute DPD value as a key parameter that \ndescribes the dynamics of cell state transitions. The DPD connects \nsignalling dynamics to the intuitively attractive picture of Wadding-\nton’s landscape. Despite many attempts to quantify cell movements \nin Waddington’s landscape, cell state transitions were never linked to \nexternal cues and downstream signalling networks that drive these \ntransitions3. Integrating biochemistry and physics, cSTAR determines \nhow multiple pathway activities dynamically control cell state transi-\ntions in an evolving Waddington’s landscape, making cell fate decisions \ntractable and manipulatable.\nThird, the BRMA-guided network reconstruction enables a full \nmechanistic understanding and dynamic response analysis of the bio-\nlogical system. Notably, core network circuitries differ substantially \nin different cell lines, isogenic cells and even within the same cell line \nstimulated with different ligands. The inferred networks and resulting \nmechanistic models are used for identifying mechanisms of biological \ndecision making and designing targeted interventions that eliminate \nan undesired phenotype—for example, drug resistance.\nOur application examples show that cSTAR can utilize and integrate \ndiverse omics data including targeted and unbiased data of different \nscales as well as single-cell data. This universality and scalability dis-\ntinguishes cSTAR from other approaches that are more specialized \nin terms of input data, such as approaches relying on mRNA veloc-\nity input33,34. In summary, cSTAR offers a cell-specific, mechanistic \napproach to describe, understand and purposefully manipulate cell \nfate decisions. As such it has numerous applications across biology that \ngo beyond the use for interconverting proliferation and differentiation \nshown here as examples.\nOnline content\nAny methods, additional references, Nature Research reporting summa-\nries, source data, extended data, supplementary information, acknowl-\nedgements, peer review information; details of author contributions \nand competing interests; and statements of data and code availability \nare available at https://doi.org/10.1038/s41586-022-05194-y.\n1.\t\nWaddington, C. H. Organisers and Genes (Univ. Press, 1940).\n2.\t\nBrackston, R. D., Lakatos, E. & Stumpf, M. P. H. Transition state characteristics during cell \ndifferentiation. PLoS Comput. Biol. 14, e1006405 (2018).\n3.\t\nWang, J., Zhang, K., Xu, L. & Wang, E. Quantifying the Waddington landscape and \nbiological paths for development and differentiation. Proc. Natl Acad. Sci. USA 108, \n8257–8262 (2011).\n4.\t\nHormoz, S. et al. Inferring cell-state transition dynamics from lineage trees and endpoint \nsingle-cell measurements. Cell Syst. 3, 419–433.e418 (2016).\n",
        "Nature  |  Vol 609  |  29 September 2022  |  985\n5.\t\nKholodenko, B. N. et al. Untangling the wires: a strategy to trace functional interactions in \nsignaling and gene networks. Proc. Natl Acad. Sci. USA 99, 12841 (2002).\n6.\t\nXicoy, H., Wieringa, B. & Martens, G. J. The SH-SY5Y cell line in Parkinson's disease \nresearch: a systematic review. Mol. Neurodegener. 12, 10 (2017).\n7.\t\nSchramm, A. et al. Biological effects of TrkA and TrkB receptor signaling in neuroblastoma. \nCancer Lett. 228, 143–153 (2005).\n8.\t\nAygun, N. Biological and genetic features of neuroblastoma and their clinical importance. \nCurr. Pediatr. Rev. 14, 73–90 (2018).\n9.\t\nHaken, H. Synergetics: Introduction and Advanced Topics (Springer, 2004).\n10.\t\nRickles, D., Hawe, P. & Shiell, A. A simple guide to chaos and complexity. J. Epidemiol. \nCommun. Health 61, 933 (2007).\n11.\t\nSethna, J. P. Statistical Mechanics: Entropy, Order Parameters, and Complexity (Oxford \nUniv. Press, 2006).\n12.\t\nAron, C. & Chamon, C. Landau theory for non-equilibrium steady states. SciPost Phys. 8, \n074 (2020).\n13.\t\nNeedham, E. J., Parker, B. L., Burykin, T., James, D. E. & Humphrey, S. J. Illuminating the \ndark phosphoproteome. Sci. Signal. 12, eaau8645 (2019).\n14.\t\nCortes, C. & Vapnik, V. Support-vector networks. Mach. Learn. 20, 273–297 (1995).\n15.\t\nFey, D. et al. Signaling pathway models as biomarkers: patient-specific simulations  \nof JNK activity predict the survival of neuroblastoma patients. Sci. Signal. 8, ra130  \n(2015).\n16.\t\nVaishnavi, A., Le, A. T. & Doebele, R. C. TRKing down an old oncogene in a new era of \ntargeted therapy. Cancer Discov. 5, 25 (2015).\n17.\t\nde la Fuente, A., Brazhnik, P. & Mendes, P. Linking the genes: inferring quantitative gene \nnetworks from microarray data. Trends Genet. 18, 395–398 (2002).\n18.\t\nYalamanchili, N. et al. Quantifying gene network connectivity in silico: scalability and \naccuracy of a modular approach. Syst. Biol. 153, 236–246 (2006).\n19.\t\nBastiaens, P. et al. Silence on the relevant literature and errors in implementation. Nat. \nBiotechnol. 33, 336–339 (2015).\n20.\t Kholodenko, B. N., Hoek, J. B., Westerhoff, H. V. & Brown, G. C. Quantification of \ninformation transfer via cellular signal transduction pathways. FEBS Lett. 414, 430–434 \n(1997).\n21.\t\nKholodenko, B. N. & Kholodov, L. E. Individualization and optimization of dosings of \npharmacological preparations; principle of maximum in the analysis of pharmacological \nresponse. Pharm. Chem. J. 14, 287–291 (1980).\n22.\t Santos, S. D., Verveer, P. J. & Bastiaens, P. I. Growth factor-induced MAPK network topology \nshapes Erk response determining PC-12 cell fate. Nat. Cell Biol. 9, 324–330 (2007).\n23.\t Sontag, E., Kiyatkin, A. & Kholodenko, B. N. Inferring dynamic architecture of cellular \nnetworks using time series of gene expression, protein and metabolite data. \nBioinformatics 20, 1877–1886 (2004).\n24.\t Thomaseth, C. et al. Impact of measurement noise, experimental design, and estimation \nmethods on modular response analysis based network reconstruction. Sci. Rep. 8, 16217 \n(2018).\n25.\t Santra, T., Rukhlenko, O., Zhernovkov, V. & Kholodenko, B. N. Reconstructing static and \ndynamic models of signaling pathways using modular response analysis. Curr. Opin. \nSyst. Biol. 9, 11–21 (2018).\n26.\t Halasz, M., Kholodenko, B. N., Kolch, W. & Santra, T. Integrating network reconstruction \nwith mechanistic modeling to predict cancer therapies. Sci. Signal. 9, ra114 (2016).\n27.\t\nGreco, W. R., Bravo, G. & Parsons, J. C. The search for synergy: a critical review from a \nresponse surface perspective. Pharm. Rev. 47, 331 (1995).\n28.\t Dwane, S., Durack, E. & Kiely, P. A. Optimising parameters for the differentiation of \nSH-SY5Y cells to study cell adhesion and cell migration. BMC Res. Notes 6, 366 (2013).\n29.\t Korkut, A. et al. Perturbation biology nominates upstream-downstream drug \ncombinations in RAF inhibitor resistant melanoma cells. eLife 4, e04640 (2015).\n30.\t Xing, F. et al. Concurrent loss of the PTEN and RB1 tumor suppressors attenuates RAF \ndependence in melanomas harboring (V600E)BRAF. Oncogene 31, 446–457 (2012).\n31.\t\nCook, D. P. & Vanderhyden, B. C. Context specificity of the EMT transcriptional response. \nNat. Commun. 11, 2142 (2020).\n32.\t Chen, W. S. et al. Uncovering axes of variation among single-cell cancer specimens. Nat. \nMethods 17, 302–310 (2020).\n33.\t Qiu, X. et al. Mapping transcriptomic vector fields of single cells. Cell 185, 690–711.e645 \n(2022).\n34.\t Lange, M. et al. CellRank for directed single-cell fate mapping. Nat. Methods 19, 159–170 \n(2022).\nPublisher’s note Springer Nature remains neutral with regard to jurisdictional claims in \npublished maps and institutional affiliations.\nSpringer Nature or its licensor holds exclusive rights to this article under a publishing \nagreement with the author(s) or other rightsholder(s); author self-archiving of the accepted \nmanuscript version of this article is solely governed by the terms of such publishing \nagreement and applicable law.\n© The Author(s), under exclusive licence to Springer Nature Limited 2022\n",
        "Article\nMethods\nComputational methods\nRPPA and western blot data. Each analyte measurement was first \nnormalized by the GAPDH level, and then on the value of the same \nanalyte in the absence of inhibitors and ligand stimulation to obtain \nfold changes (Supplementary Tables 1 and 2).\nData clustering and PCA. To cluster RPPA signalling patterns two \ndifferent unsupervised machine learning methods, Ward’s hierarchi-\ncal clustering and the K-means clustering, were used. These methods \ngenerated identical results and determined two distinct sets of data \npoints that corresponded to two different cell states, NGF-stimulated \nTrkA differentiation state and BDNF-stimulated TrkB proliferation state \n(Extended Data Figs. 2 and 3a).\nThe Pandas Python library was used for RPPA data analysis and \nmanipulation. For PCA compression and K-means data clustering we \nused the scikit-learn Python library35. Crucially, PCA was used solely \nfor visualization purposes, while all cluster analysis, the SVM, STV and \nDPD calculations were performed in the original dataspace. R base \nfunctions. The pheatmap R package were used for Ward’s hierarchical \nclustering and building a heatmap.\nSeparation of distinct physiological states using SVMs. Following \nstimulation with growth factors or drug perturbations, the fold changes \nin phosphorylation levels or protein abundances were depicted in a \nmolecular dataspace with the Cartesian coordinates. The SVM with a \nlinear kernel from the scikit-learn Python library was applied to build \na maximum margin hyperplane that distinguishes different cell states \nin the molecular dataspace.\nThe SVM maximizes the separating margin using the data points that \nare closer to the hyperplane and are termed the support vectors. The \nseparating hyperplane is defined as,\nx n\nh\n( , ) =\n(1)\nHere, x is a radius vector from the origin of the coordinates to any \npoint on the separating hyperplane, n is the vector of unit length that \nis orthogonal to the separating hyperplane, and h is a constant.\nDerivation of the STV. Let A be the centroid of a cloud of points Ai \n(i = 1, 2 …) that corresponds to state 1, and B be the centroid of the point \ncloud Bi corresponding to state 2. A STV from state 1 to state 2 is defined \nas a vector s of unit length that has the same direction as the vector AB \nconnecting the centroids A and B,\ns\nAB AB\n=\n/|\n|\n(2)\nHere and below, two sequential capital bold letters denote a vector \nspanning from the point corresponding to the first letter and ending at \nthe point corresponding to the second letter. Equation (2) shows that the \nSTV is initially built in the full molecular dataspace of 115 dimensions.\nRanking each network protein by its contribution to the STV. The \nvector s determined by equation (2) in the Cartesian coordinates has \nthe components sk (k = 1,..., N). Each STV component sk corresponds to \nan analyte k, measured by an antibody detecting a specific phospho-\nrylation site on a protein or the abundance of a specific protein. The \nabsolute value |sk| determines the STV rank of the analyte k informing \nus about its importance for the switching of cell states. These STV ranks \nfor all analytes are presented in Supplementary Table 3. The highest \nranked proteins and some of their immediate effectors were selected \nas core signalling network components.\nDerivation of perturbation vectors. For a correct interpretation of \nperturbation data using the STV, we have to exclude the analytes that \ncomposed the modules of our core signalling network. Accordingly, \nthe dimensionality of the molecular dataspace where the STV and per-\nturbation vectors are calculated is reduced from 115 to 70.\nLet A, with the radius vector xA be the centroid of the point cloud Ai, \ncorresponding to the unperturbed state 1. Let Apert with the radius vec-\ntor x Apert be the centroid of the point cloud (Ai\npert), corresponding to \nthe perturbed state 1. Then the perturbation vector is defined as,\nx\nx\nAA\nP\n−\n=\n=\n(3)\nA\nA\npert\npert\nDistance from a data point to the separating plane along the STV. \nStarting from a data point A in the molecular dataspace we build a vec-\ntor AAs, which is parallel or antiparallel to the STV (s) and crosses the \nseparating hyperplane at a point As. Thus, we have,\nS\n=\n⋅\n(4)\ns\nAA\ns\nIf the vector AAs has the same direction as the STV, the value of S is \npositive, while S is negative if the vector AAs has the opposite direction \nto the STV. In either scenario, the length (|S|) of the vector AAs is the \ndistance from the separating hyperplane to the point A along the STV.\nThe vectors \nAs\nx\n and xA connecting the origin of the coordinates and \nthe points As and A, respectively, are related by the following equation,\nS\n=\n+\n⋅\n(5)\nA\nA\ns\nx\nx\ns\nUsing equations (1, 4 and 5), we obtain,\nS\nS\nh\n(\n, ) = ((\n+\n⋅), ) = (\n, ) + ( , ) =\n(6)\nA\nA\nA\ns\nx\nn\nx\ns\nn\nx\nn\ns n\nEquation (6) allows us to calculate the distance |S| from a point A in \nthe molecular dataspace to the separating hyperplane between two \ndifferent cell states, as follows\nx\nn\ns n\n∣∣\n∣\n∣\nS\nh\n= ( −(\n, ))/( , )\n(7)\nA\nIf s = n then |S| is the shortest distance to the separating hyperplane. \nIf s ≠ n then |S| is larger than the shortest distance to the hyperplane, \nbecause vectors s and n have unit lengths. If point A is a centroid of \na point cloud that corresponds to a distinguishable cell state, then \nequation (7) determines the distance of this centroid to the separat-\ning hyperplane.\nCalculation of the DPD module output using experimental data. \nIn the molecular dataspace, we consider the STV as a vector s of unit \nlength directed from a centroid of a differentiation TrkA point cloud \nto a centroid of a proliferation TrkB point cloud. We now define the \noutput of the DPD module as the S value,\nx\nn\ns n\nS\nh\n= ( −(\n, ))/( , )\n(8)\nA\nThe direction of the vector n, which is orthogonal to the separating \nhyperplane, points from the TrkB cloud to the TrkA cloud. In this case, \nthe DPD value S is positive for proliferation TrkB points and negative \nfor differentiation TrkA points. The DPD values for TrkA and TrkB cells \nafter growth factor stimulations and inhibitor treatments are given in \nSupplementary Table 4.\nNotably, the results of our analyses of all datasets presented in this \nwork will practically be the same, if we define STV as the normal vector \nof the separating hyperplane (n), rather than the vector (s) connect-\ning the centroids of two different cell states. Thus, both n and s can be \ndefined as STV depending on the situation or preference.\nCalculations of the DPD changes upon perturbations. Using the STV \n(s), a perturbation vector (P) and the unit length vector (n) orthogonal \nto the separating hyperplane, we can calculate how the DPD changes \n",
        "following each perturbation by inhibitors. The DPD values, determined \nfor the centroids of unperturbed (A) and perturbed (Apert) states, S and \nSpert, respectively, are the following (see equation (8)),\nS\nh\n= ( −(\n, ))/( , )\n(9)\nA\nx\nn\ns n\nS\nh\n= ( −(\n, ))/( , )\n(10)\nA\npert\npert\nx\nn\ns n\nUsing equations (3, 9 and 10), the change in the DPD upon a perturba-\ntion is expressed as follows,\nS\nS\nS\nΔ =\n−\n= (\n−\n, )/( , ) = −( , )/( , )\n(11)\nA\nA\npert\npert\nx\nx\nn\ns n\nP n\ns n\nFrom equation (11) it follows that if s = n, then \nP n\nS\nΔ = −( , ).\nBMRA network inference. To reconstruct the topology and strengths \nof causal connections of the core network, including the influence of \neach pathway module on the DPD module, we have used a modified \nversion of BMRA. A family of MRA methods, including BMRA26, allows \nboth (1) predicting systems-level network responses to different per-\nturbations and (2) reconstructing the topology and strengths of causal \nnetwork connections based on experimentally measured responses to \nperturbations19,25,36.\nEach core network module has a single quantitative output xi, termed \ncommunicating species in the MRA framework. The temporal dynam-\nics of the module outputs is given by a system of ordinary differential \nequations (ODE),\np\nx\nt\nf x\nx\ni\nn\nd\nd\n=\n( , …,\n,\n),\n= 1, …,\n(12)\ni\ni\nn\n1\nHere the functions fi describe how the rate of change of independent \nvariables xi depends on the activities of other network modules. The \nparameters pi ∈ Ρ represent kinetic constants and any external or inter-\nnal conditions, such as the conserved moieties and external concentra-\ntions that are maintained constant.\nFor each network module xi, the connection coefficient rij quantifies \nthe fractional change (Δxi/xi) in its output brought about by a change \nin the output of another module (Δxj/xj), while keeping the remaining \nnodes (xk, k ≠ i,j) unchanged to prevent the spread of this perturbation \nover the network5,20.\nr\nx\nx\nx\nk\ni j\n= ∂log /∂log\n;\n= const ( ≠, )\n(13)\nij\ni\nj\nk\nPositive and negative rij quantify direct activation and inhibition, \nrespectively, whereas zero values show that there are no direct con-\nnections. The coefficients rij are expressed in terms of the elements \nof the Jacobian matrix (∂fi/∂xj) of the ODE system at the steady state \n(st.st.), as follows5,\n\n\n\n\n\n\n\n\nr\nx\nx\nx\nx\nx\nx\nx\nx\ni j\nn\n= ∂log\n∂log\n= ∂\n∂\n= −\n, = 1, …\n(14)\nij\ni\nj\ni\nj\nj\ni\nf x\nx\nx\nf x\nx\nx\nj\ni\n∂(\n, …,\n,\n)\n∂\n∂(\n, …,\n,\n)\n∂\nst.st.\ni\nn\nj\ni\nn\ni\n1\n1\np\np\nThe connection coefficients cannot be directly measured and are \ninferred using the systems-level, global network responses to perturba-\ntions. Following a change (Δpj) in a parameter (pj) that affects node j, \nthe global response (Rij) to this perturbation is determined as,\nR\nd\nx\nd\np\n=\nlog\nlog\n(15)\nij\ni\nj\nst.st.\nTo infer the connection coefficients rij based on the experimentally \nmeasured, global responses Rij, the entire network is initially divided \ninto n subnetworks, each containing only edges directed to a particular \nnode (i). To determine the connection coefficients for all xk (k ≠ i), n − 1 \nindependent parameters pj (j = 1,…, n − 1) must be perturbed, neither \nof which can directly influence node i, whereas any other node k (k ≠ i) \nis affected by at least one of these parameters pj. Formally, for each \nxi (i = 1, …, n), we choose a subset Ρi of n − 1 parameters pj known to \nhave the property that the function fi for node i in equation (12) does \nnot explicitly depend upon pj, whereas each of the remaining nodes \nk (k ≠ i) is perturbed by at least one pj ∈ ΡI. This condition is described \nas follows,\nf x\nx\np\nk\ni\nf\nx\nx\np\np\n∂( , …,\n,\n)\n∂\n= 0, if\n≠, then\n∂\n( , …,\n,\n)\n∂\n≠0 at least for one\n(16)\ni\nn\nj\nk\nn\nj\nj\n1\n1\np\np\nTaken into consideration that rii = −1 (equation (14)), all connections \nto the node i can be found by solving the following system of linear \nequations,\np\n∑\nR\nr R\nf x\nx\np\ni\nn j\nn\n=\n,\n∂( , …,\n,\n)\n∂\n= 0,\n= 1, …,\n; = 1, …,\n−1;\n(17)\nij\nk\nk i\nn\nik\nkj\ni\nn\nj\n=1, ≠\n1\nRepeating this procedure for all n subnetworks, the entire network \nis reconstructed.\nThis standard MRA procedure fails, if the data are too noisy or some \nmodule responses were not detected24. BMRA overcomes these limita-\ntions by explicitly incorporating noise in equation (17)26\n∑\nA r R\nR\n+ ϵ =\n(18)\nk\nk i\nn\nik ik\nkj\nij\nij\n=1, ≠\nHere, Aik are the elements of the adjacency matrix, which are equal \nto 1 if the connection coefficient rik is non-zero, or equal to 0 otherwise; \nεij are the error variables assumed to be independently and identically \ndistributed Gaussian random variables with the 0 mean and the vari-\nance σ2, that is, \nN\nσ\nϵ\n(0,\n)\nik\n2\n∼\n. The error variance (σ2) is assumed to be \na random variable with the inverse Gamma distribution, that is, \n∼\nσ\na b\nIG( , )\n2\n, where a and b are the location and scale parameters. Fol-\nlowing common practice we chose a = 1, b = 1. Further, for brevity we \nrefer to this distribution P(σ2).\nBMRA uses prior knowledge that is formulated in the form of the \nprior probability distributions. Based on the existing knowledge16,37 \nwe derived the reference network Ai\nA\n= {\n}\nik\n0\n0 . The prior distribution \nP(\n))\nAi , Ai\nA\n= {\n}\nik , has the maximum at the reference network Ai\n0  \nand penalizes for the deviation from this network as follows, \nA\nA\nA\ni\ni\ni\nP\nψ d\n(\n) ∝exp(−\n⋅\n(\n,\n)),\nH\n0\n where d (\n,\n)\nH\n0\nA\nA\ni\ni  is the Hamming distance \nbetween the network Ai and the reference network \n0\nAi , ψ is a constant. \nThe prior distribution of ri is dependent on Ai, and σ2 is denoted by \nP( |\n, σ )\n2\nr A\ni\ni\n. If there is no direct connection from xj to xi, that is, Aij = 0, \nthe corresponding connection strength (rij) is assumed to have 0 value \nwith probability 1, whereas the connection strengths representing \ndirect interactions (\nr\nA\nj\ni\n= {\n:\n= 1, ≠}\nij\nij\nri\n) are assumed to have a Gaussian \nprior P\n0\n( |\n)\n( ,\n),\n∼N\nr A\nV\ni\ni\ni  where \nc\nλI\nV\nR R\n= σ ( * * +\n)\ni\ni\ni\nT\n2\n. Here, Ri\n* is the glo­\nbal response matrix of the nodes (n j\ni\n, ≠\nj\n) which directly regulate ni \n(that is, n j\ni A\n, ≠:\n= 1\nj\nij\n), c is the proportionality constant, which is also \nknown as the Zellner’s constant. As previously described26,38, we chose \nc\nN\n=\np\ni , where N p\ni  is the number of perturbations other than those \ndirectly affecting node xi, and λ = 0.2.\nBayesian statistics is applied to update prior estimates of the binary \nvector Ai = {Aik}, k = 1,…, n, and the vector of connection coefficients \nri = {rik}, k = 1,…, n, to obtain posterior estimates of these variables \nusing the experimental data, that is, the global response matrix R = Rik \n(equation (15)),\n",
        "Article\nr A\nr A\nr A\nA\ni\ni\ni\ni\ni\ni\ni\nP\nR\nP R\nP\nP\nP\nP R\n( ,\n, σ | ) =\n( | ,\n, σ ) ( |\n, σ ) (\n) (σ )\n( )\n(19)\n2\n2\n2\n2\nHere, \nr A\ni\ni\nP R\n( | ,\n, σ )\n2  is the likelihood function of the global response \nmatrix R, given a connection coefficient vector ri and a binary vector \nAi. P( |\n, σ )\n2\nr A\ni\ni\n and P(\n)\nAi  are the prior distributions of ri and Ai, respec-\ntively. The denominator P(R) is defined as follows,\n∭\nP R\nP R\nP\nP\nP\n( ) =\n( | ,\n, σ ) ( |\n, σ ) (\n) (σ )d d\ndσ\n(20)\n2\n2\n2\n2\nr A\nr A\nA\nr A\ni\ni\ni\ni\ni\ni\ni\nA key to BMRA is that the likelihood function for the observed \nglobal response matrix R is derived from the MRA equations (equa-\ntions (17–19)),\nP R\nI\n( | ,\n, σ ) =\n(\n|\n, σ )\n(21)\n2\n2\nr A\nR R r\ni\ni\ni\ni\n*T\nN\nHere, \nR\nk\ni\n= {\n,\n≠}\nik\nRi\n is the global response of node xi to perturbations \nthat do not directly affect xi, Ri\n*T is the global response matrix of the \nnodes (x j\ni\n, ≠\nj\n) which directly regulate node xi (that is, x j\ni A\n, ≠:\n= 1\nj\nij\n, \nand r\nr\nA\nj\ni\n= {\n:\n= 1, ≠}\nij\nij\n. \n∣\nN R R r\ni\ni\n*T\nI\n(\n, σ )\n2  designates the normal distribu-\ntion for Ri where the mean equals R r\ni\n*T  and the variance is σ I\n2 .\nThe denominator in equation (19) that normalizes the probability \nP\nR\n( ,\n, σ | )\n2\nr A\ni\ni\n cannot be obtained analytically. Therefore, its posterior \ndistributions were estimated using a Markov chain Monte Carlo sam-\npling algorithm. The posterior probability of Ai provides a quantitative \nmeasure of how well a certain configuration of Ai is supported by both \nprior knowledge and experimental data.\nThe values and confidence intervals for the corresponding connec-\ntion coefficients are obtained from the posterior probability of ri. To \nincrease the accuracy of the method, we have modified the previously \npublished algorithm26 and applied Occam’s razor approach by calculat-\ning the mean and s.d. of ri using not the entire posterior distribution \nof ri, but only a part that has the highest posterior likelihood (5,000 \nnetworks from 200,000 sample networks).\nPreparation of the RPPA perturbation dataset for the BMRA network \ninference. Supplementary Table 5 presents a list of analytes that are \noutputs of signalling modules (TRK, ERBB, ERK, AKT, JNK, S6K and \nRSK) of our core network. The output of the DPD module is determined \nusing equations (8–11) in the 70-dimensional molecular dataspace. To \ncalculate the global response coefficients for the signalling modules, xi, \nwe used central fractional differences to approximate the logarithmic \nderivatives,\nR\nx\nx\nx\nx\n= 2\n−\n+\n(22)\nij\ni\ni\ni\ni\n1\n0\n1\n0\nHere xi0 and xi1 are the ith module outputs before and after a pertur-\nbation to the parameter pj. Because the sign of the DPD value (S) could \nchange for large perturbations, we used either left or right fractional \ndifferences,\nR\nS\nS\nS\n=\n−\n(23)\nSj\n1\n0\n0\nA feature of the BMRA formalism is that it can infer the network \ntopology without the need to perturb all modules. In a core network \nwe have not perturbed a module consisting of the ERBB family of RTKs, \nwhich can crosstalk with Trk receptors either directly or through down-\nstream signalling pathways and feedback loops. The output of this \nadditional RTK module (termed ERBB) is determined as the sum of \nEGFR and ERBB2 phosphorylation, measured with the corresponding \nantibody that does not distinguish between these two ERBB family \nreceptors. Having determined the global response coefficients of all \nmodules using equations (22 and 23), BMRA inferred the connection \nstrengths and confidence intervals that are given in Supplementary \nTable 5.\nNonlinear model of the core signalling network and cell state transi-\ntions. Using the quantified core network topologies and the inferred \npathway influences on the DPD, a nonlinear ODE model was built for \nTrkA and TrkB cells using the rule-based approach39. The signalling \nvariables are the protein phosphorylation levels normalized by the \nprotein abundances, and the phenotypic variable is the output of the \nDPD module (equation (8)). Below we describe the fundamentals of \nthe model.\nThe activation of Trk and ERBB receptors by ligand binding and \ndimerization is modelled mechanistically. Briefly, NGF/BDNF binding to \nTrkA/TrkB is followed by receptor dimerization and phosphorylation, \nwhereas a basal rate of ERBB dimerization is maintained by diverse \ngrowth factors present in serum. The homodimerization of TrkA, TrkB \nand ERBB, and heterodimerization of TrkB and ERBB40,41 is modelled \nusing the thermodynamic approach developed previously42. The bind-\ning of the first and second molecules of the ligand and the subsequent \nhomo- and heterodimerization of RTKs satisfy ‘detailed balance’ con-\nstraints43,44. These thermodynamic restrictions require the product of \nthe equilibrium dissociation constants (Kd) along a cycle to be equal to 1, \nas at equilibrium the net flux through any cycle vanishes, since the \noverall free energy change is zero. Because ligand binding facilitates \nthe RTK dimerization, following the thermodynamic approach42, we \nintroduce three thermodynamic factors, describing how the Kd values \nof homo- and heterodimerization of RTKs change upon ligand binding. \nWhen Trk receptor inhibitor is added, an inhibitor-free protomer can \nstill cross-phosphorylate the other protomer in a dimer.\nThe core network dynamics was modelled up to 45 min, and therefore \nthe total moieties of ERK, AKT, JNK, S6K and RSK were assumed to be \nconserved. However, internalization of RTKs that is occurring on this \ntimescale is included in the model. Following internalization some \nreceptor molecules are subsequently degraded, whereas the others are \nrecycled back to the membrane. The disappearance of RTKs from the \nplasma membrane depends on the dimer composition. In the model \nthe rate of internalization of TrkB-ERBB heterodimers is slower than the \ninternalization rate of TrkA and TrkB homodimers, based on the litera-\nture45,46. The BMRA-inferred connections show that there are multiple \nfeedback loops to the ERBB module from downstream kinase modules \n(Supplementary Table 5). The influence of these feedbacks on the ERBB \nmodule activity is modelled as hyperbolic multipliers that modify the \nrate of activating ERBB phosphorylation, defined as follows47,\nα\nγ\nY K\nY K\n=\n1 +\n⋅\n/\n1 +\n/\n(24)\nY\nX\nY\nX\na\nY\nX\na\nY\nX\nHere Ya is an active form of protein Y that influences protein X. The \ncoefficient γY\nX > 1 indicates activation; γY\nX< 1 inhibition; and γY\nX = 1 \ndenotes the absence of regulatory interactions, in which case the \nmodifying multiplier αY\nX equals 1. KY\nX is the activation or inhibition \nconstant.\nThe RTK dephosphorylation is catalysed by phosphatases. The activa-\ntion and deactivation dynamics of the downstream signalling modules \nis modelled using Michaelis–Menten kinetics and the hyperbolic mul-\ntipliers that account for signalling crosstalk between the pathways.\nThe BMRA network reconstruction constrains parameters of the \ndynamical model by maximum likelihood values of the inferred connec-\ntion strengths (Supplementary Table 5). In particular, only interactions \nbetween modules, where the connection coefficients have statistically \nsignificant non-zero values, are included in the model. Additional con-\nstraints on the parameter values occur, because the inferred connection \ncoefficients are normalized Jacobian elements5, which are functions of \nthe model parameters (equation (14) and the next section).\n",
        "DPD time trajectories. The model includes the DPD module whose \noutput summarizes the contributions of all individual proteins (minus \nthe core network constituents) to the global network responses. This \nmodule describes cell-wide signalling, and the DPD output (S) is defined \nby equation (8). The DPD maps the network-wide changes, which occur \nin the multidimensional molecular dataspace upon perturbations, into \na one-dimensional (S) space. Our model allows to determine the dynam-\nics of S following any drug perturbation to core network pathways. If \nthe data point clouds before and after a particular perturbation are \nmeasured by experiments, S\nΔ  is calculated using equation (11), which \ncan be used to test the model.\nThe DPD trajectory is a one-dimensional, time-dependent trajec-\ntory of a cell manoeuvring in Waddington’s landscape governed by a \nsignalling driving force and a restoring force. The signalling driving \nforce, σ(t), is determined by the outputs of signalling modules of a \ncore network and their connection coefficients to the DPD module,\n\n\n\n\n\n\n∑\nσ t\nr\nS\nx\nx t\n( ) =\n( )\n(25)\nj\nSj\nj\nj\nst.st.\nst.st\nHere, xj(t) are the outputs of signalling modules, rsj are the corre-\nsponding BMRA-inferred connection coefficients to the DPD (see Sup-\nplementary Table 5), and sst.st and x j\nst.st are the initial steady-state values \nof S and xj before perturbations.\nThe restoring force f(S) is a gradient force given by the derivative of \nthe potential (U), as follows\nf S\nU\nS\n( ) = −d\nd\n(26)\nThe potential (U) has three minimums. These minimums correspond \nto three stable steady states, S0, S1 and S2. There are two unstable steady \nstates at the borders between the basins of attraction of two neighbour-\ning steady states (Extended Data Fig. 9).\nAssuming the quadratic potential U in the vicinity of each stable state, \nwhich is widely used in physics48, the restoring force f(S) is modelled \nusing a piece-wise linear approximation. This force f(S) is set to zero \nat the borders between the basins of attraction, and f(S) reaches its \nmaximum at the half distance between the border and the stable steady \nstate (equation (27) and Extended Data Fig. 9a).\nf S\nα\nS\nS\nS\nS\nS\nα\nS\nS\nS\nS\nS\nS\nS\nS\nα S\nS\nS\nS\nS\nS\nS\nS\nα S\nS\nS\nS\nS\nS\nS\nα S\nS\nS\nS\nS\nS\nS\nS\nα S\nS\nS\nS\nS\nS\nS\nS\nα S\nS\nS\nS\nS\n( ) =\n−\n( −\n),\n< 3\n+\n4\n−\n+\n2\n,\n3\n+\n4\n<\n< 2\n+ 2\n4\n−\n+\n2\n,\n2\n+ 2\n4\n<\n< 3\n+\n4\n−\n( −\n), 3\n+\n4\n<\n< 3\n+\n4\n−\n+\n2\n,\n3\n+\n4\n<\n< 2\n+ 2\n4\n−\n+\n2\n,\n2\n+ 2\n4\n<\n< 3\n+\n4\n−\n( −\n),\n> 3\n+\n4\n(27)\n0\n0\n0\n1\n0\n0\n1\n0\n1\n1\n0\n1\n0\n1\n0\n1\n1\n0\n1\n1\n1\n0\n1\n2\n1\n2\n1\n1\n2\n2\n1\n2\n2\n1\n1\n2\n2\n1\n2\n2\n2\n1\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\nThe DPD trajectory is calculated, as follows,\nS\nt\nf S\nσ t\nd\nd =\n( ) +\n( )\n(28)\nThis equation allows for an interpretation of a cell progressing \nthrough the molecular dataspace as a particle that moves in the gradient \nforce field and the field of external forces exerted by responses of core \nsignalling pathways,\n\n\n\n\n\n\n∑\nS\nt\nU\nS\nr\nS\nx\nx t\nd\nd = −d\nd\n+\n( )\n(29)\nj\nSj\nj\nj\nst.st.\nst.st\nThis gradient force field and the field of external forces shape the \nevolving Waddington’s landscape (W), as follows,\n\n\n\n\n\n\n∑\nW\nU\nr\nS\nx\nx t\nS t\n=\n−\n( ) ⋅( )\n(30)\nj\nSj\nj\nj\nst.st.\nst.st\nIn the vicinity of the steady state S\nS\nS S\n∈{\n,\n,\n}\ni\n0\n1\n2 , the solution of equa-\ntion (28) is expressed analytically as follows,\n∫\n∑\nS t\nS\nr\nS\nx\nx τ\ne\nτ\n( ) =\n+ e\n( )\nd\n(31)\ni\nαt\nt\nj\nSj\nj\nj\nατ\n−\n0\nst.st.\nst.st\n\n\n\n\n\n\n\n\n\n\n\n\nHere α\nα\nα α\n∈{\n,\n,\n}\n0\n1\n2  is the slope parameter defined in equation (27). \nEquation (31) illustrates the system has a characteristic memory time, \n∼\nt\nα\n1/\nm\n. At timescales much smaller than the memory time, t\ntm\n≪\n, the \nentire change in S is determined by the time integral over the signalling \ndriving force.\nRefining parameters of the dynamic model. To decrease the number \nof parameters to fit, the concentrations of different protein forms and \nthe parameters with the concentration dimensionality, such as, the \nMichaelis constants, were normalized by the conserved total protein \nconcentrations. Only time was left as dimensional variable (measured \nin seconds) to readily interpret model simulations.\nTo refine the parameters of pathway interactions of our core network \ninferred by BMRA, the data were split into a training set and a validation \nset. The training set included the time course of TrkA and TrkB phospho-\nrylation measured by western blot and 10 min RPPA data for the remain-\ning signalling modules. The model-generated time courses were fitted \nto these training set data with the objective function defined as the sum \nof squares of deviations. A feature of our parameter refinement is that \nin addition to the training dataset, we constrained the parameters using \nthe BMRA inferred connection coefficients within their confidence \nintervals. Implicit constraints on the parameter values occur, because \nthe connection coefficients defined in equation (14) must be within \nthe confidence intervals of the BMRA inferred connections. Then, we \nused a unique feature of the pyBioNetFit software, which allows adding \nparameter constraints in the forms of inequalities to the parameter fit-\nting process49. A combination of scatter search and simplex methods \nand pyBioNetFit software were used to fit the model simulations to the \ntraining dataset. Scatter search with a population size 20 was used to \nobtain the initial parameter set, and the simplex algorithm was used \nfor the local refinement of the initial set. The validation set consisted of \n45 min RPPA data for signalling modules of the core network. Fig. 4a,b \nand Extended Data Figs. 6–8 show the simulated time courses with the \nexperimental data points imposed on the model predictions.\nEquation (28) determines the DPD dynamics when a cell’s progres-\nsion through the molecular dataspace is directed by the signalling \ndriving force and the restoring force. For the signalling driving force \nwe fit the coefficients, \n\n\n\n\n\n\nβ\nr\n=\nj\nSj\nS\nx\nst.st.\nj\nst.st\n, in the ranges constrained by the \nconfidence intervals of the BMRA-inferred connection coefficients (rSj), \nwhile the signalling module outputs (xj) are calculated by the model. \nFor the restoring force, equation (27), slope parameters {α0, α1, α2} \nand stable steady state positions {S0, S1, S2} were fitted.\nModel simulations. In total, the rule-based nonlinear model of the \ncore signalling network and cell state transitions consists of 82 species \nand 405 reactions. The SBML files of the TrkA and TrkB models with all \n",
        "Article\nequations and parameters can be found at https://github.com/OleksiiR/\ncSTAR_Nature. The simulations of the models were run using the Bio-\nNetGen software39, which used the CVODE routine from the SUNDIALS \nsoftware package for solving ODEs. The Matplotlib Python package was \nused for plotting experimental and modelling results.\nSTV analysis and core network reconstruction using RAF inhibitor- \nresistant melanoma datasets. To build STV and separating hyperplane \nwe labelled samples from non-treated melanoma SKMEL-133 cells as \nproliferation state, and samples from cells treated with a combination \nof MEK and PI3K, AKT or mTOR inhibitors, which stopped prolifera-\ntion and induced apoptosis, as non-proliferating, apoptotic state. \nWe also tested that the STV that was built using a subset of data points \nfrom non-proliferating, apoptotic state, which corresponded to any \nof these drug combinations, did not change the composition of a core \nnetwork and yielded similar DPD values for two cell states and the rest \nof inhibitor perturbations.\nThe STV ranking for the SKMEL-133 cells is presented in Supplemen-\ntary Table 9, sheet ‘full_STV’. The top STV components include IRS, the \nPI3K–AKT–mTOR and ERK signalling modules and their downstream \ntargets, such as the cell cycle proteins, RB, CycB1 and CycD. Based on \nthis ranking, the core network contains ERK, AKT, mTOR, SRC, CDK4/6, \nPKC, IRS and DPD modules. To analyse and predict the effects of inhibi-\ntor perturbations, the core components were removed from the STV. \nSupplementary Table 9, sheet ‘reduced_STV’ presents the ranking of \ncomponents for the reduced STV.\nNext, we inferred the connections between core network signalling \nproteins and their influence on the DPD phenotypic module using \nBMRA. The global response coefficients were calculated using equa-\ntions (22 and 23). The BMRA code was run twice, for the network without \nand with MYC module. The matrices of the prior and posterior networks \nare presented in Supplementary Table 10.\nBuilding a nonlinear model of RAF inhibitor-resistant melanoma. \nA nonlinear dynamic model was derived based on the quantified core \nsignalling network topology and signalling connections to the DPD \nmodule, using a rule-based approach39. As in the model of neuroblas-\ntoma SH-SY5Y cells, the concentrations of active and inactive protein \nforms were normalized by the protein abundances. The phenotypic \nvariable S represents the output of the DPD module.\nFirst, a coarse-grained model was built solely based on the inferred \ncore network connections that did not include the MYC module (Fig. 7a \nand Supplementary Table 10, sheet ‘noMYC’). In this model, core net-\nwork proteins had only two, active and inactive, states, and all path-\nway cross-talks were described by hyperbolic multipliers (given in \nequation (24)). The only exception was IRS, which had two groups of \nphosphorylation sites, activating and inhibitory. Accordingly, negative \nfeedback connections to the IRS module were described through IRS \nphosphorylation on inhibitory sites by Michaelis–Menten equations. \nThis phosphorylation resulted in enhanced IRS degradation, which \ncorrelated with the original data50,51. Therefore, the model also included \nthe IRS synthesis and degradation. Next, we added the MYC module to \nthis model based on the corresponding inferred network (Fig. 7b and \nSupplementary Table 10, sheet ‘withMYC’). These simplified models \nwere named ‘SKMEL-133-1.bngl’ and ‘SKMEL-133-2.bngl’, respectively.\nFurther model refinement included a more mechanistic description \nof IRS activation by insulin and IGF1 receptors and the CDK module. \nTo account for the measured changes in the cyclin D abundance, we \nincorporated its synthesis and degradation and CDK4/6 activation by \nbinding cyclin D. To describe IRS activation, we introduced IGF1 and \nInsulin receptors into the model. This model was named ‘SKMEL-133-3.\nbngl’. Although this model can be further mechanistically detailed by \nincorporating the previously developed models of IRS1–ERK–AKT \ninterplay through the GAB scaffold52 and RAF dimerization53, this was \nnot required to describe the data obtained in the original publication29. \nWe used the ‘SKMEL-133-3.bngl’ model to generate predictions pre-\nsented in the Results.\nModel parameters were refined by dividing the data29 into a train-\ning set that included only single-drug perturbations data and a vali-\ndation set consisting of perturbations by drug combinations. The \nmodel-generated dose responses were fitted to these training set data \nwith the objective function defined as the sum of squares of deviations. \nSimilarly as above, we constrained the parameters using the BMRA \ninferred connection coefficients within their confidence intervals, and \nused the pyBioNetFit software, which allows adding parameter con-\nstraints in the forms of inequalities to the parameter fitting process49. \nA combination of scatter search and simplex methods in pyBioNetFit \nsoftware were used to fit the model simulations to the training dataset. \nScatter search with a population size 12 and 50 iterations was used to \nobtain the initial parameter set, and the simplex algorithm was used for \nthe local refinement of the initial set. Extended Data Fig. 15a shows the \nsimulated dose responses with the experimental data points imposed \non the model predictions.\nEstimating synergy strength for drug combinations from model \npredicted DPD responses. Simulations of the developed nonlinear \ndynamic model allowed predicting DPD responses to different inhibi-\ntors and their combinations. To estimate the synergy strength to move \nthe DPD towards apoptotic cell states we used Loewe isoboles (Fig. 7c,d \nand Extended Data Fig. 15b) and the CI27,54. These criteria require much \nmore data points than Bliss independence criterion, and thus were ap-\nplied only to computational data, which unlike experimental data can \nbe generated for large numbers of different doses.\nLet ICZ1 and ICZ2 be the concentrations of inhibitors 1 and 2 that \nproduce the same effect (Z) given separately. Here, Z is an arbitrary \ninhibition level, which can be, for example, 10, 20, 30, 50, 70 or 90%. \nLet I1 and I2 be the concentrations of inhibitors 1 and 2 that produce the \neffect Z given in a combination. The CI is defined as,\nI\nI\nCI = ICZ + ICZ\n(32)\n1\n1\n2\n2\nFor any particular drug combination and a dose ratio, the CI defined \nin equation (32) allows detecting whether the Loewe isoboles are con-\ncave or convex, corresponding to either synergy or antagonism, respec-\ntively. The CI indicates synergy54 when CI < 1 and antagonism when \nCI > 1. Because the CI is a function of inhibitor doses and effects, we \nhave determined the minimal value of CI across dose-response plane. \nThis minimal CI value corresponds to the optimal ratio of drugs in a \ncombination. It determines the maximal synergy strength that can be \npotentially achieved for a specific drug combination. These minimal CI \nlevels were 0.48 for a combination of MEK and MYC inhibitors, and 0.4 \nfor a combination of PI3K and AKT, and insulin and IGF1R inhibitors, \ndemonstrating the higher synergy strength for a combination of PI3K \nand AKT, and insulin and IGF1R inhibitors.\nInhibitors and reagents\nAs there are no highly selective TrkA and TrkB inhibitors available, we \nused SP600125 (Selleckchem, S1460), which inhibits both TrkA and \nTrkB55. Because SP600125 also inhibits the c-Jun N-terminal Kinase \n(JNK)56, we used JNK-IN-8 (Selleckchem, S4901), which targets JNK \nbut not the Trk receptors57, to dissect the effect of the JNK inhibition. \nAKT was blocked by the AKT inhibitor IV (Merck Millipore, 124011). \nTo inhibit p70S6 kinase, which phosphorylates the ribosomal RPS6 \nprotein, we used LY2584702 (Selleckchem, S7698). To perturb the \nERK pathway, we used the MEK inhibitor Trametinib (Selleckchem, \nGSK1120212, S2673), which inhibits the kinase that activates ERK, \nand BI-D1870 (Selleckchem, S2843), which inhibits p90RSK, a kinase \ndownstream of ERK. To inhibit ERBB module we used Gefitinib (Sell-\neckchem, ZD-1839, S1025).\n",
        "Antibodies. Antibodies against phospho-TrkATyr674/675/TrkBTyr706/707 \n(4621), total TrkA (2505), total TrkB (4603), phospho-FAKTyr397(8556), \ntotal GAPDH (2118), as well as anti-rabbit (7074) and anti-mouse (7076) \nIgG HRP-linked antibodies were from Cell Signaling Technology. \nAntibodies against phospho-ERK1/2 (8159) and total ERK1/2 (5670) \nwere from Sigma-Aldrich. Antibody against total FAK (sc-558) was from \nSanta Cruz. Mouse monoclonal anti-V5-HRP (R961-25) was from Life \nTechnologies.\nPlasmids. To generate the pLX302/NTRK1 and pLX302/NTRK2 ex-\npression vectors, pENTR223 entry vectors containing the NTRK1 or \nNTRK2 ORF (Addgene #23891 and #23883, respectively) were used \nfor LR recombination reaction together with the pLX302 destination \nvector (Addgene #25896) according to the manufacturer’s instructions \n(Gateway Cloning system, Life Technologies). The myristoylated AKT \nplasmid, Myr–AKT1, was described previously15.\nGeneration of isogenic cell lines. The SH-SY5Y neuroblastoma cell line \nwas a gift from F. Westermann. F. Westermann obtained these cells from \nDSMZ. The cells were validated using STR profiling. These cells have no \nMYCN gene amplification and only 19 mutations according to the CCLE \nand COSMIC databases, and they are genetically stable in culture6,58. \nThe cells were cultured in RPMI 1640 (Gibco) supplemented with 10% \nFBS (Gibco), 2 mM l-glutamine (Gibco), and 1% penicillin-streptomycin \n(Gibco) under standard tissue culture conditions (5% CO2). The cells \nwere regularly tested for mycoplasma.\nTo generate the SH-SY5Y/pLX302/NTRK1 (‘SY5Y-TrkA’) and SH-SY5Y/\npLX302/NTRK2 (‘SY5Y-TrkB’) cell lines, stably expressing TrkA or TrkB, \nrespectively, the expression vectors were transfected into SH-SY5Y cells \nusing the JetPrime transfection reagent as instructed by the manufac-\nturer (Polypus). Puromycin (Sigma-Aldrich) selection (2 μg ml−1) was \ninitiated 48 h after transfection and continued for 2 weeks with culture \nmedia refreshed in every two days. TrkA/B expression was confirmed \nby western blotting.\nStimulation of TrkA and TrkB-expressing SH-SY5Y cells was carried \nout 30 min following inhibitor addition, using 100 ng ml−1 recombinant \nNGF (450-01) and BDNF (450-02), respectively (both from Peprotech).\nTrkA and TrkB receptors activate very similar signalling pathways, \nwhich include PLCγ, ERK and AKT as main effectors, and it is unclear \nwhat particular changes in signalling and expression patterns cause \ndistinct TrkA and TrkB cell fate decisions7. Therefore, SH-SY5Y cells \nare an ideal system to test cSTAR.\nImaging experiments and drug interaction calculations. Differ-\nentiation was assessed visually at 72 h following treatment, using the \nEVOS FL Imaging System (Life Technologies). Cells with neurites >2 \ncell body diameters were scored as differentiated. For each treatment \ncondition three biological replicates were used to quantify percentage \nof differentiated cells. Supplementary Table 13 represents the total \nnumber of cells and the number of differentiated cells for each image. \nStatistically significant differences were determined using unpaired \none-tailed t-test.\nThe phenotypic effect of drugs was assessed using the changes in \nthe percentage of differentiated cells calculated from imaging experi-\nments. For each drug (Trametinib, Gefitinib or their combination), the \ndrug-induced differentiation effect (Y) was defined as follows,\nY\nP\nP\nP\nP\n= 1 −\n−\n−\n(33)\ndrug\nB\nA\nB\nHere, Pdrug is the percentage of differentiated TrkB cells stimulated \nwith BDNF and treated with the drug, PA is the percentage of differen-\ntiated TrkA cells stimulated with NGF, and it is always greater than PB, \nwhich is the percentage of differentiated TrkB cells stimulated with \nBDNF. Equation (33) shows that Y is 1 if the drug has no effect, Y is 0 \nif the drug drives TrkB cell differentiation to the same percentage as \nobserved for TrkA cells, and Y is between 0 and 1 for a partial induc-\ntion of TrkB cell differentiation by the drug. The definition of the drug \neffect by equation (33) allows us to calculate the Bliss synergy score for \na combination of drugs 1 and 2 using equation (4) in the Supplemen-\ntary Information. The calculated synergy score between Gefitinib and \nTrametinib is 51 ± 7%, demonstrating high synergy59.\nWestern blotting. Cells were lysed in ice-cold 10 mM Tris-HCl pH 7.5, \n150 mM NaCl, 0.5% (v/v) NP-40 (Calbiochem), complemented with \nCOMPLETE Mini protease and PhosSTOP phosphatase inhibitor \ncocktails (Roche). Lysates were cleared by centrifugation at 10,000g \nfor 10 min at 4 °C and adjusted to equal protein concentrations fol-\nlowing protein quantification using the Pierce BCA Protein Assay Kit \n(Thermo Scientific). SDS–PAGE (10% PAA) and western blotting were \nperformed using the Mini Protean Tetra system (Bio-Rad). Protein \nbands were visualized using the enhanced chemiluminescence system \n(GE Healthcare) by the ChemoStar Imager (INTAS Science Imaging \nInstruments GmbH). Blots were quantified using the ImageJ software.\nProliferation assays. To assess cellular proliferation and viability, we \nused two different assays and compared their results. For the first as-\nsay, 20,000 cells per well were seeded into Nunc F96 MicroWell White \nPolystyrene Plates (Thermo Scientific 136101). Cell Proliferation was \nassessed at 72 h post treatment, using the CellTiter-Glo Luminescent \nCell Viability Assay (Promega), according to manufacturer’s instruc-\ntions, and the SpectraMax M3 Microplate Reader (Molecular Devices). \nFor the second assay, cells were plated at 20,000 cells per well into \n96-well F-bottom tissue culture plates (Greiner, 655180). Proliferation \nand viability of inhibitor- and control-treated cells was assayed after \n72 h by CellTiter 96 Aqueous One Solution Cell Proliferation Assay \n(MTS; Promega) according to manufacturer’s instructions. In both \ncases, three biological replicates were performed for each condition, \nthe results represent the mean ± s.d. of triplicate samples, expressed \nas a percentage of control.\nReverse phase protein array. We used a custom made RPPA with 115 \nvalidated antibodies (Supplementary Table 1) to measure the activities \nof signalling pathways involved in TrkA/B signalling7, including MAPK \n(RAS-ERK, JNK, p38), PI3K (AKT, mTORC1/2), JAK–STAT, PLCγ–PKC, \nTGFβ–SMAD, WNT, cAMP, cell cycle (CDK1, cyclins, RB, p53, p21WAF), \napoptosis (BAX, BCL2, BCLx, caspase 3), transcription factor (MYC, \nNFκB, JUN), and tyrosine kinase (SRC, EGFR, PDGFR, IGFR) pathways. \nThese antibodies detect phosphorylation sites that change protein \nactivities, or protein abundances.\nRPPA analysis was carried out using established protocols for \nnitrocellulose-based arrays60. In brief, cell lysates were prepared in \n1% Triton X-100, 50 mM HEPES (pH 7.4), 150 mM sodium chloride, 1.5 \nmM magnesium chloride, 1 mM EGTA, 100 mM sodium fluoride, 10 \nmM sodium pyrophosphate, 1 mM sodium vanadate, 10% glycerol, \nsupplemented with COMPLETE Mini protease and PhosSTOP phos-\nphatase inhibitor cocktails (Roche). After clearing by centrifugation at \n13,300 rpm for 10 min at 4 °C the protein concentration was determined \nusing the Coomassie Plus Protein Assay (ThermoFisher Scientific). Pro-\ntein concentrations were adjusted to a final concentration of 1mg ml−1 \nfollowed by denaturation upon addition of 4× sample buffer containing \n10% β-mercaptoethanol and heating to 95°C for 5 min. A 4-step dilution \nseries of each sample was prepared in PBS with 10% glycerol giving final \nconcentrations of 0.75, 0.375, 0.1875 and 0.09375 mg ml−1. Samples \nwere printed onto nitrocellulose-coated slides (Grace Bio-Labs) across \nmultiple sub-array areas under conditions of constant 70% humidity \nusing an Aushon 2470 array platform (Quanterix). Printed slides were \nblocked using SuperBlock (TBS) blocking buffer (ThermoFisher Sci-\nentific) and each sub-array was separately incubated with validated \n",
        "Article\nprimary antibodies (all diluted 1:250 in SuperBlock). Bound antibodies \nwere detected by incubation with anti-rabbit or anti-mouse DyLight \n800-conjugated secondary antibodies (New England BioLabs). Slide \nimages were acquired using an InnoScan 710-IR scanner (Innopsys) with \nlaser power and gain settings optimized for highest readout without \nsaturation of the fluorescence signal. The relative fluorescence intensity \nof each array feature was quantified using Mapix software (Innopsys).\nThe linear fit of the dilution series of each sample was verified for \neach primary antibody and the median relative fluorescence intensity \nfrom the dilution series was calculated to represent relative abundances \nof total proteins and posttranslational epitopes across the sample set. \nFinally, signal intensities for each sample were normalized to total \nprotein loading on the array slides by using the signal readout from a \nfast-green (total protein) stained array.\nSample preparation for mass spectrometry experiments. Cells \nwere resuspended in 100 µl of ice-cold 8M urea/50 mM Tris-HCL \npH 8.0, supplemented with phosphatase and protease inhibitors \n(Roche). Each sample was sonicated (Syclon Ultrasonic Homogenizer) \nfor 2 × 9 seconds at a power setting of 15% to disrupt the cell pellet. \nThe protein samples were normalized to 550 µg. Each sample was \nreduced by adding 8mM dithiothreitol (DTT) and mixing (thermo-\nmixer 1,200 rpm, 30 °C) for 60 min and subsequently carboxylated \nby adding 20 mM iodoacetamide and mixing (thermomixer 1,200 \nrpm, 30 °C) for 30 min in the dark. The solution was diluted with \n50 mM Tris-HCL pH 8.0 to bring the urea concentration down to \n2M. Sequencing Grade Modified Trypsin (Promega V5111) was re-\nsuspended in 50 mM Tris-HCL at a concentration of 0.5 µg µl−1 and \nadded to each solution. The samples were digested overnight (1:100 \nenzyme to protein ratio) with gentle shaking (thermomixer 850 rpm, \n37 °C). The digestion was terminated by adding formic acid to 1% final \nconcentration and cleaned up using c18 (HyperSep SpinTip P-20, \nBioBasic C18, Thermo Scientific).\nPhosphopeptide enrichment was carried out with TiO2 (Titansphere \nPhos-TiO Bulk 10 µm, (GL Sciences) using an adapted method previously \ndescribed61. In summary, each sample was incubated with TiO2 beads \nfor 30 min by rotation in 80% acetonitrile, 6% trifluoroacetic acid, 5 mM \nmonopotassium phosphate, 20 mg ml−1 2,5- dihydroxybenzoic acid, \nthis step was carried out twice. The beads were washed 5 times in 80% \nacetonitrile/1% trifluoroacetic acid, before elution of the phosphopep-\ntides with 50% acetonitrile, 7% ammonium hydroxide. The two eluents \nfrom each sample were then pooled and dried down.\nLC-MS/MS method. Samples were run on a Bruker timsTof Pro mass \nspectrometer connected to a Evosep One liquid chromatography sys-\ntem. Tryptic peptides were resuspended in 0.1% formic acid and each \nsample was loaded on to an Evosep tip. The Evosep tips were placed in \nposition on the Evosep One in a 96-tip box. The autosampler picks up \neach tip, elutes and separates the peptides using a set chromatography \nmethod (30 samples a day) The mass spectrometer was operated in \npositive ion mode with a capillary voltage of 1,500 V, dry gas flow of \n3 l min−1 and a dry temperature of 180 °C. All data were acquired with \nthe instrument operating in trapped ion mobility spectrometry (TIMS) \nmode. Trapped ions were selected for ms/ms using parallel accumula-\ntion serial fragmentation (PASEF). A scan range of (100–1,700 m/z) \nwas performed at a rate of 5 PASEF MS/MS frames to 1 MS scan with a \ncycle time of 1.03 s. Due to a breakdown of an MS instrument, sample \nreplicates were analysed on another MS instrument using identical \nconditions.\nAnalysis of mass spectrometry data. The mass spectrometer raw \ndata was searched against the Homo sapiens subset of the Uniprot \nSwissprot database (reviewed) using the search engine Maxquant (re-\nlease 2.0.1.0) In brief, specific parameters were used (Type: TIMS DDA, \nVariable mods; Phospho (STY)).\nEach peptide used for protein identification met specific Maxquant \nparameters, i.e., only peptide scores that corresponded to a false dis-\ncovery rate (FDR) of 0.01 were accepted from the Maxquant database \nsearch. Phospho (STY)Site intensities with localization scores >0.75 \nwere used for relative quantitation.\nReporting summary\nFurther information on research design is available in the Nature \nResearch Reporting Summary linked to this article.\nData availability\nMass spectrometry proteomics data have been uploaded to the PRIDE \ndatabase (accession number PXD028943). The RPPA data for SKMEL-\n133 cell line29 are available at http://projects.sanderlab.org/pertbio/. \nThe scRNA-seq data for EMT in A549, DU145, MCF7 and OVCA420 \ncell lines31 are available at the NCBI Gene Expression Omnibus under \naccession GSE147405. The CYTOF data for EMT in Py2T cell line32 are \navailable at https://community.cytobank.org/cytobank/experiment\ns#project-id=1296.\nCode availability\nAll codes for the data analysis, network reconstruction and modelling \nare available at https://github.com/OleksiiR/cSTAR_Nature.\n \n35.\t Pedregosa, F. et al. Scikit-learn: machine learning in Python. J. Mach. Learn. Res. 12,  \n2825–2830 (2011).\n36.\t Kholodenko, B. N., Rauch, N., Kolch, W. & Rukhlenko, O. S. A systematic analysis of \nsignaling reactivation and drug resistance. Cell Rep. 35, 109157 (2021).\n37.\t\nKanehisa, M., Goto, S., Furumichi, M., Tanabe, M. & Hirakawa, M. KEGG for representation \nand analysis of molecular networks involving diseases and drugs. Nucleic Acids Res. 38, \nD355–D360 (2010).\n38.\t Santra, T., Kolch, W. & Kholodenko, B. N. Integrating Bayesian variable selection with \nmodular response analysis to infer biochemical network topology. BMC Syst. Biol. 7, 57 \n(2013).\n39.\t Blinov, M. L., Faeder, J. R., Goldstein, B. & Hlavacek, W. S. BioNetGen: software for \nrule-based modeling of signal transduction based on the interactions of molecular \ndomains. Bioinformatics 20, 3289–3291 (2004).\n40.\t Choy, C. et al. Cooperation of neurotrophin receptor TrkB and Her2 in breast cancer cells \nfacilitates brain metastases. Breast Cancer Res. 19, 51 (2017).\n41.\t\nKennedy, S. P. et al. Targeting promiscuous heterodimerization overcomes innate \nresistance to ERBB2 dimerization inhibitors in breast cancer. Breast Cancer Res. 21, 43 \n(2019).\n42.\t Kholodenko, B. N. Drug resistance resulting from kinase dimerization is rationalized by \nthermodynamic factors describing allosteric inhibitor effects. Cell Rep. 12, 1939–1949 \n(2015).\n43.\t Kholodenko, B. N., Demin, O. V., Moehren, G. & Hoek, J. B. Quantification of short term \nsignaling by the epidermal growth factor receptor. J. Biol. Chem. 274, 30169–30181 (1999).\n44.\t Ederer, M. & Gilles, E. D. Thermodynamically feasible kinetic models of reaction networks. \nBiophys. J. 92, 1846–1857 (2007).\n45.\t Bertelsen, V. & Stang, E. The mysterious ways of ErbB2/HER2 trafficking. Membranes 4, \n424–446 (2014).\n46.\t Jeong, J. et al. PMCA2 regulates HER2 protein kinase localization and signaling and \npromotes HER2-mediated breast cancer. Proc. Natl Acad. Sci. USA 113, E282 (2016).\n47.\t\nTsyganov, M. A., Kolch, W. & Kholodenko, B. N. The topology design principles that \ndetermine the spatiotemporal dynamics of G-protein cascades. Mol. Biosyst. 8, 730–743 \n(2012).\n48.\t Landau, L. D. & Lifshitz, E. M. in Statistical Physics 3rd edn (eds Landau, L. D. & Lifshitz,  \nE. M.) 446–516 (Butterworth–Heinemann, 1980).\n49.\t Mitra, E. D. et al. PyBioNetFit and the biological property specification language. iScience \n19, 1012–1036 (2019).\n50.\t Pederson, T. M., Kramer, D. L. & Rondinone, C. M. Serine/threonine phosphorylation of \nIRS-1 triggers its degradation. Diabetes 50, 24 (2001).\n51.\t\nYoneyama, Y. et al. Serine phosphorylation by mTORC1 promotes IRS-1 degradation \nthrough SCFβ–TRCP E3 ubiquitin ligase. iScience 5, 1–18 (2018).\n52.\t Borisov, N. et al. Systems-level interactions between insulin–EGF networks amplify \nmitogenic signaling. Mol. Syst. Biol. 5, 256 (2009).\n53.\t Rukhlenko, O. S. et al. Dissecting RAF inhibitor resistance by structure-based modeling \nreveals ways to overcome oncogenic RAS signaling. Cell Syst. 7, 161–179.e114 (2018).\n54.\t Chou, T. C. Drug combination studies and their synergy quantification using the  \nChou–Talalay method. Cancer Res. 70, 440–446 (2010).\n55.\t Jung, E. J. & Kim, D. R. Control of TrkA-induced cell death by JNK activation and \ndifferential expression of TrkA upon DNA damage. Mol. Cells 30, 121–125 (2010).\n56.\t Bennett, B. L. et al. SP600125, an anthrapyrazolone inhibitor of Jun N-terminal kinase. \nProc. Natl Acad. Sci, USA 98, 13681 (2001).\n57.\t\nZhang, T. et al. Discovery of potent and selective covalent inhibitors of JNK. Chem. Biol. \n19, 140–154 (2012).\n",
        "58.\t Krishna, A. et al. Systems genomics evaluation of the SH-SY5Y neuroblastoma cell line as \na model for Parkinson's disease. BMC Genomics 15, 1154 (2014).\n59.\t Holbeck, S. L. et al. The National Cancer Institute ALMANAC: a comprehensive screening \nresource for the detection of anticancer drug pairs with enhanced therapeutic activity. \nCancer Res. 77, 3564 (2017).\n60.\t Macleod, K. G., Serrels, B. & Carragher, N. O. Reverse phase protein arrays and drug \ndiscovery. Methods Mol. Biol. 1647, 153–169 (2017).\n61.\t\nKelstrup, C. D. et al. Performance evaluation of the Q exactive HF-X for shotgun \nproteomics. J. Proteome Res. 17, 727–738 (2018).\n62.\t Szklarczyk, D. et al. STRING v11: protein–protein association networks with increased \ncoverage, supporting functional discovery in genome-wide experimental datasets. \nNucleic Acids Res. 47, D607–D613 (2019).\n63.\t Kuznetsov, Y. Elements of Applied Bifurcation Theory (Springer, 2013).\nAcknowledgements This work was supported by NIH/NCI grant R01CA244660, CRUK/Brain \nTumour Charity grant C42454/A28596, EU NanoCommons grant 731032, IRC grant \nGOIPG/2020/1361 and Science Foundation Ireland grants 14/IA/2395 and 18/SPP/3522, the \nlatter together with the Children's Health Foundation. We thank T. Santra for advising on \nBayesian statistics, P. Cotter for IT assistance and C. Sander, B. Bodenmiller and S. \nKrishnaswamy for providing raw RPPA and CYTOF data.\nAuthor contributions B.N.K., O.S.R. and W.K. conceived the study. M.H. generated a biological \nmodel of TrkA- and TrkB-expressing cell lines, which specify different cell fate decisions. N.R., \nM.H., S.M., K.W., K.M. and N.O.C. performed experiments and primary RPPA data analysis. V.Z. \nperformed clustering analysis of RPPA data and kinase enrichment analysis of scRNA-seq data. \nB.N.K. and O.S.R. derived equations and developed the mathematical approach. E.K. analysed \nthe robustness of the results with respect to noise. O.S.R. and T.P. carried out numerical \ncalculations. B.N.K., O.S.R. and W.K. wrote the manuscript. All authors read and approved the \nfinal version of the manuscript.\nCompeting interests A patent application (no. UK2107576.7) related to this work has been \nfiled, with O.S.R., V.Z., W.K. and B.N.K. named as inventors. All other authors declare no \ncompeting interests.\nAdditional information\nSupplementary information The online version contains supplementary material available at \nhttps://doi.org/10.1038/s41586-022-05194-y.\nCorrespondence and requests for materials should be addressed to Boris N. Kholodenko.\nPeer review information Nature thanks Dongya Jia, Michael Stumpf and the other, anonymous, \nreviewer(s) for their contribution to the peer review of this work.\nReprints and permissions information is available at http://www.nature.com/reprints.\n",
        "Article\nExtended Data Fig. 1 | Proliferation responses of SH-SY5Y-TrkA and \nSH-SY5Y-TrkB cells to NGF, BDNF, and kinase inhibitors. Proliferation of \nNGF-stimulated TrkA cells and BDNF-stimulated TrkB cells treated with \ndifferent inhibitors was measured using the (A) ATP luminescence and (B)  \nMTS assays following 72 h after treatment. Concentrations of inhibitors: TRKi \n(SP600125) – 5 μM, AKTi (AKT inhibitor IV) – 1 μM, JNKi (JNK-IN-8) – 1 μM, S6Ki \n(LY2584702) – 1 μM, MEKi (Trametinib) – 0.5 μM, RSKi (BI-D1870) – 1 μM. Data \nare presented as mean values +/− SEM for n = 3 biologically independent \nexperiments.\n",
        "Extended Data Fig. 2 | RPPA phosphoproteomics data. Heatmap of RPPA data obtained at 10 and 45 min stimulation of TrkA and TrkB cells with 100 ng/ml NGF \nand BDNF (the time and replicate numbers are indicated at the bottom, the proteins on the side). The data were clustered using Ward hierarchical clustering.\n",
        "Article\nExtended Data Fig. 3 | PCA compression of RPPA data and selection of core \nnetwork components. (A) PCA compressed RPPA data for TrkA and TrkB cells \nare plotted in the space of the first two principal components that are \nnormalized by the data variance captured by these components. Following \nNGF or BDNF stimulation (100 ng/ml) the data points measured by RPPA were \nclustered in a 115-dimensional molecular dataspace using K-means clustering \n(K = 2). All data points from NGF-stimulated TrkA cells constitute a single \ncluster shown in blue, and all data points from BDNF-stimulated TrkB cells form \na cluster shown in red. Unstimulated control cells are shown in black. (B) High \nranked STV components determine the components of a core signaling \nnetwork. The changes in individual protein activities or abundances between \nthe centroids of the data point clouds that characterize two different cells \nstates were projected onto the STV to determine protein ranks. Resulting high \nrank proteins constitute the nodes of a core signaling network.\n",
        "Extended Data Fig. 4 | Literature-based prior network and signaling \nresponses to ligand stimulation. (A) Prior topology of core network \nconnections based on the existing knowledge16,37,62. (B) Time courses of Trk and \nERK activation (measured with phosphospecific antibodies, pTrk and ppERK) \nin TrkA and TrkB cells after stimulation with 100 ng/ml NGF or BDNF, \nrespectively. GAPDH staining was used as loading control. For gel source data, \nsee Supplementary Fig. 1. Representative blot of 3 biological replicates is \nshown.\n",
        "Article\nExtended Data Fig. 5 | Reconstruction of core signaling networks by BMRA. \nInferred topologies of TrkA (A) and TrkB (B) core signaling networks. Edges \nthat are specific to TrkA and TrkB are shown in blue and red, respectively. \nArrowheads indicate activation, blunt ends indicate inhibition. Line widths \nindicate the absolute values of interaction strengths.\n",
        "Extended Data Fig. 6 | Model predicted time courses of responses to \np70S6K and Trk inhibitors. Experimental data (dots) are imposed on model \npredicted time course of signaling responses of TrkA and TrkB cells treated \nwith (A) S6K inhibitor (LY2584702, 1 μM) or (B) Trk inhibitor (SP600125, 5 μM) \nand stimulated with 100 ng/ml NGF and BDNF, respectively. Dashed lines are \nthe time courses in the absence of inhibitor. TrkA, blue; TrkB, red. Data are \npresented as mean values +/− SEM for n = 3 biologically independent \nexperiments.\n",
        "Article\nExtended Data Fig. 7 | Model predicted time courses of responses to MEK \nand AKT inhibitors. Experimental data are imposed on model predicted time \ncourses of signaling responses of TrkA and TrkB cells treated with (A) MEK \ninhibitor (Trametinib, 0.5 μM) or (B) AKT inhibitor (AKT inhibitor IV, 1 μM) and \nstimulated with 100 ng/ml NGF and BDNF, respectively. Dashed lines show  \nthe time courses in the absence of inhibitor. TrkA, blue; TrkB, red. Data are \npresented as mean values +/− SEM for n = 3 biologically independent \nexperiments.\n",
        "Extended Data Fig. 8 | Model predicted time courses of responses to JNK \nand RSK inhibitors. Experimental data are imposed on model predicted \ntime-courses of signaling responses of TrkA (blue) and TrkB (red) cells treated \nwith (A) JNK inhibitor (1 μM) or (B) RSK inhibitor (1 μM) and stimulated with \n100 ng/ml NGF and BDNF, respectively. Dashed lines show the time courses in \nthe absence of inhibitor. TrkA, blue; TrkB, red. Data are presented as mean \nvalues +/− SEM for n = 3 biologically independent experiments.\n",
        "Article\nExtended Data Fig. 9 | (A) The restoring force f(S) is plotted versus the DPD \noutput S. (B) Waddington’s landscape in the absence of the signaling driving \nforce. The basins of attraction for differentiation and proliferation are colored \nblue and red, respectively. (C) Schematic diagram of the generation of cell fate \ndecisions by the driving signaling force, which drives cell state changes, and \nthe restoring force, which stabilizes a given cell state.\n",
        "Extended Data Fig. 10 | Live cell images of TrkA cells stimulated with NGF and treated with inhibitors. Inhibitor concentrations are given in the legend to \nExtended Data Figs. 6–8. Representative images of 3 biological replicates are shown.\n",
        "Article\nExtended Data Fig. 11 | Live cell images of TrkB cells stimulated with BDNF and treated with inhibitors. Inhibitor concentrations are given in the legend to \nExtended Data Figs. 6–8. Representative images of 3 biological replicates are shown.\n",
        "Extended Data Fig. 12 | Model predicted outcomes of TrkA cell inhibitor \ntreatments are corroborated by cell images. (A) Model predicted DPD \nresponses of TrkA cells to ERBB and MEK inhibitors are shown at 45 min 100 ng/\nml NGF stimulation by Loewe isoboles. The ERBB inhibitor applied alone has a \nnegligible effect. (B) The percentages of differentiated TrkA cells show that a \ncombination of ERBB (Gefitinib, GEF) and MEK inhibitors (Trametinib, TRAM) \ndoes not change the cell state, as correctly predicted by the model. Data are \npresented as mean values +/- SEM for n = 3 biologically independent \nexperiments. (C) Live cell images of NGF-stimulated TrkA cells treated with \n2.5 μM Gefitinib, 0.2 μM Trametinib and a combination of 1.25 μM Gefitinib  \nand 0.1 μM Trametinib taken at 72 h. Representative images of 3 biological \nreplicates are shown.\n",
        "Article\nExtended Data Fig. 13 | Model predicted outcomes of TrkB cell inhibitor \ntreatments are corroborated by cell images. Live cell images of BDNF- \nstimulated TrkB cells treated with 2.5 μM Gefitinib, 0.2 μM Trametinib and  \na combination of 1.2 μM Gefitinib and 0.1 μM Trametinib at 72 h. Representative \nimages of 3 biological replicates are shown.\n",
        "Extended Data Fig. 14 | Inhibition of p38 does not change the percentage of differentiated TrkA and TrkB cells. Live cell images of NGF-stimulated TrkA  \n(A) cells and BDNF-stimulated TrkB (B) cells treated with 10 μM p38 inhibitor SB203580 for 72 h. Representative images of 3 biological replicates are shown.\n",
        "Article\nExtended Data Fig. 15 | Separation of MS phosphoproteomic patterns of \nTrkA and TrkB cell states and the STV projection into the PCA space. \nFollowing GF stimulation, TrkA (blue) and TrkB (red) states were separated  \nby a SVM. Projections of data points, the separating hyperplane (grey) and the \nSTV (dark red) are shown in the space of the first three principal components. \nThe text in red indicates the kinases that phosphorylate the top STV \ncomponents.\n",
        "Extended Data Fig. 16 | Separation of apoptotic and proliferation states of \nSKMEL-133 cells and a projection into the PCA space. SVM separation of \nphosphoproteomic patterns of proliferation states in growing SKMEL-133 cells \nand apoptotic states after treatment with a combination of PI3K/AKT/mTOR \nand MEK inhibitors. The data are taken from Korkut et al.29. Projections of the \nseparated data points, the separating hyperplane (black) and the STV (dark \nred) are shown in the space of the first two principal components.\n",
        "Article\nExtended Data Fig. 17 | Model calculated and experimentally determined \nDPD responses of SKMEL-133 cells to different inhibitors. (A) The \nexperimentally measured DPD values (dots) are calculated based on the data \nfrom the reference Korkut et al.29. Model-predicted (blue curves) DPD responses \nto many inhibitors exhibit abrupt DPD decreases at certain inhibitor doses \ncaused by the loss of stability of a proliferation state and the induction of \napoptosis in a threshold manner. Mathematically, an abrupt DPD decrease \nrelates to a saddle-node bifurcation63 (a fold catastrophe) that occurs when a \nstable steady-state solution corresponding to a proliferation state disappears. \nData are presented as mean values +/− SEM for n = 3 biologically independent \nexperiments. (B) Synergy between MEK/ERK and PI3K/AKT inhibitors is \ndemonstrated by concave Loewe isoboles.\n",
        "Extended Data Fig. 18 | Separation of scRNAseq transcriptomic patterns of \nepithelial and mesenchymal states and projections into the PCA states. \nSingle cell RNAseq data31 were separated by SVM in untreated (blue) and \ntreated with TGFβ (red) A549 (A), DU145 (B), MCF7 (C) and OVCA420 (D) cells. \nProjections of data points, the separating hyperplane (grey) and the STV (dark \nred) are shown in the space of the first three principal components.\n",
        "Article\nExtended Data Fig. 19 | DPD responses of Py2T, A549, DU145, MCF7 and \nOVCA420 cell lines to specific inhibitors of different signaling modules. \nThe cell lines, ligands and inhibited modules are indicated on the horizontal \nand vertical axes. The normalized DPD value 1 corresponds to fully \nmesenchymal state, and normalized DPD value 0 corresponds to fully epithelial \nstate.\n",
        "Extended Data Fig. 20 | Single-cell DPD distributions for A549, DU145, MCF7, OVCA420 cells. Left panels show single-cell DPD distributions for cells \nstimulated with TGFβ, EGF or TNF for 7 days. Right panels show single-cell DPD distributions for TGFβ-stimulated cells treated with RIPK1 inhibitor for 7 days.\n",
        "Article\nExtended Data Fig. 21 | Single-cell DPD distribution for Py2T cells treated \nwith TGFβ for 7 days.\n",
        "nature portfolio Corresponding author(s): Boris N. Kholodenko Last updated by author(s): Mar 15, 2022 Reporting Summary Nature Portfolio wishes to improve the reproducibility of the work that we publish. This form provides structure for consistency and transparency in reporting. For further information on Nature Portfolio policies, see our Editorial Policies and the Editorial Policy Checklist. Statistics For all statistical analyses, confirm that the following items are present in the figure legend, table legend, main text, or Methods section. Q fe} 3 ah = 3 o Q The exact sample size (n) for each experimental group/condition, given as a discrete number and unit of measurement x Xl A statement on whether measurements were taken from distinct samples or whether the same sample was measured repeatedly The statistical test(s) used AND whether they are one- or two-sided Only common tests should be described solely by name; describe more complex techniques in the Methods section. x] A description of all covariates tested A description of any assumptions or corrections, such as tests of normality and adjustment for multiple comparisons A full description of the statistical parameters including central tendency (e.g. means) or other basic estimates (e.g. regression coefficient) AND variation (e.g. standard deviation) or associated estimates of uncertainty (e.g. confidence intervals) x For null hypothesis testing, the test statistic (e.g. F, t, r) with confidence intervals, effect sizes, degrees of freedom and P value noted Give P values as exact values whenever suitable. x! For Bayesian analysis, information on the choice of priors and Markov chain Monte Carlo settings For hierarchical and complex designs, identification of the appropriate level for tests and full reporting of outcomes XMOO OORNoOOUs x Ud LOX Estimates of effect sizes (e.g. Cohen's d, Pearson's r), indicating how they were calculated Our web collection on statistics for biologists contains articles on many of the points above. Software and code Policy information about availability of computer code Data collection — The following software packages and libraries were used for the data processing: ImageJ (v. 1.51), LibreOffice Calc (v. 7.1.4.2), Matlab (R2020b), BioNetGen (v. 2.5.1), pyBioNetFit (v.1.1.2), R packages: Pheatmap, Seurat; Python packages: pandas, scikit-learn, scipy, numpy, matplotlib. Data analysis All codes for the data analysis, network reconstruction and modeling are available at https://github.com/OleksiiR/cSTAR_Nature. For manuscripts utilizing custom algorithms or software that are central to the research but not yet described in published literature, software must be made available to editors and reviewers. We strongly encourage code deposition in a community repository (e.g. GitHub). See the Nature Portfolio guidelines for submitting code & software for further information Data Policy information about availability of data All manuscripts must include a data availability statement. This statement should provide the following information, where applicable: - Accession codes, unique identifiers, or web links for publicly available datasets - A description of any restrictions on data availability - For clinical datasets or third party data, please ensure that the statement adheres to our policy MS proteomics data are uploaded to the PRIDE database (accession number PXD028943). The RPPA data for SKMEL-133 cell line29 are available at http:// projects.sanderlab.org/pertbio/. The scRNAseq data for EMT in A549, DU145, MCF7 and OVCA420 cell lines31 are available at the NCBI Gene Expression Omnibus (the accession number GSE147405). The CYTOF data for EMT in Py2T cell line32 is available at https://community.cytobank.org/cytobank/experiments#project- id=1296. s c o me) {e) = oh oe = o ne) ie) =. =) a Wn S = 3 o S <",
        "Field-specific reporting Please select the one below that is the best fit for your research. If you are not sure, read the appropriate sections before making your selection. Life sciences [_] Behavioural & social sciences [_] Ecological, evolutionary & environmental sciences For a reference copy of the document with all sections, see nature.com/documents/nr-reporting-summary-flat.pdf Life sciences study design All studies must disclose on these points even when the disclosure is negative. Sample size All experiments were done in 3 biological replicates, in mass spec experiments each biological replicate was done in 2 technical replicates. We have chosen 3 biological replicates, because 3 is a minimal number of replicates which allows calculation of SEM values and applying t-test. s c o me) {e) = oh oe = o ne) ie) =. =) a Wn S = 3 o S < Data exclusions No data exclusions. Replication Each experiment was performed in 3 biological replicates, all attempts of data replication were successful. Randomization | Current work does not involve animal experiments, patient dervied samples, clinilcal trials or any other experiments which might require randomization Blinding Current work does not involve animal experiments, patient dervied samples, clinilcal trials or any other experiments which might require blinding Reporting for specific materials, systems and methods We require information from authors about some types of materials, experimental systems and methods used in many studies. Here, indicate whether each material, system or method listed is relevant to your study. If you are not sure if a list item applies to your research, read the appropriate section before selecting a response. Materials & experimental systems Methods Involved in the study n/a | Involved in the study x Antibodies x im ChIP-seq x Eukaryotic cell lines x im Flow cytometry LE] Palaeontology and archaeology Xx im MRI-based neuroimaging CL] Animals and other organisms LC] Human research participants im Clinical data CL] Dual use research of concern XXRRMOOS Antibodies Antibodies used Antibodies against phospho-TrkATyr674/675/TrkBTyr706/707 798 (#4621), total TrkA (#2505), total TrkB (#4603), phospho- FAKY397(#8556), and total GAPDH (#2118) were from Cell Signaling Technology, all used at 1:1000 dilution. Anti-rabbit (#7074) and anti-mouse (#7076) IgG HRP—linked antibodies from Cell Signaling Technology were used at 1:5000 dilution. Antibodies against phospho-ERK1/2 (#8159) and total ERK1/2 (#5670) were from Sigma- Aldrich, both diluted 1:5000. Antibody against total FAK (sc-558, 1:500) was from Santa Cruz. Mouse monoclonal anti-V5-HRP (R961-25, 1:5000) was from Life Technologies. All antibodies used in RPPA experiments are listed in Supplementary Table $1. Validation N/A Eukaryotic cell lines Policy information about cell lines Cell line source(s) The SH-SYSY neuroblastoma cell line was a generous gift from Dr Frank Westermann (DKFZ, Heidelberg), who purchased them from DSMZ. Authentication The cells were authenticacted by Dr Frank Westermann (DKFZ, Heidelberg) by STR profiling. Mycoplasma contamination All cell lines used were mycoplasma negative.",
        "Commonly misidentified lines None (See ICLAC register) 5 » a c o me) {e) + — o = o ne) e) = =) to) Nn c 2 3 a 5 <"
      ],
      "sha256": "86dda44a1917968ae58fb7a2c3e57e4f911ee8c8cbb60067a434339832d65f77"
    },
    {
      "id": "supp",
      "file": "Supplement Nature.pdf",
      "title": "Supplementary information",
      "role": "Methods & supplementary analysis",
      "short": "Supplement",
      "doi": "10.1038/s41586-022-05194-y",
      "path": "sources/supp.pdf",
      "pages": 15,
      "pageText": [
        "1 \n \nControl of cell state transitions \n1 \nOleksii S. Rukhlenko1, Melinda Halasz1&, Nora Rauch1&, Vadim Zhernovkov1, Thomas Prince1, \n2 \nKieran Wynne1, Stephanie Maher1, Eugene Kashdan1, Kenneth MacLeod3, Neil O. Carragher3, \n3 \nWalter Kolch1,2 and Boris N. Kholodenko1,2,4,* \n4 \n1Systems Biology Ireland, School of Medicine, University College Dublin, Belfield, Dublin 4, \n5 \nIreland \n6 \n2Conway Institute of Biomolecular and Biomedical Research, University College Dublin, Belfield, \n7 \nDublin 4, Ireland  \n8 \n3Cancer Research UK Edinburgh Centre, Institute of Genetics and Molecular Medicine, The \n9 \nUniversity of Edinburgh, Edinburgh, UK. \n10 \n4Department of Pharmacology, Yale University School of Medicine, New Haven, USA \n11 \n& Equal contribution.  \n12 \n*Corresponding author. Email: boris.kholodenko@ucd.ie \n13 \n \n14 \nSupplementary Information \n15 \nTesting cSTAR predictions using unbiased mass spectrometry (MS) acquired datasets.  \n16 \nThe reverse phase protein array (RPPA) dataset contains a limited number of protein features \n17 \nselected based on prior knowledge and detected by validated antibodies. MS based \n18 \nphosphoproteomics allows for the unbiased acquisition of much greater amounts of data \n19 \ncharacterizing cell states. Importantly, most of the phosphosites detected by MS have no known \n20 \nfunctions and thus also add potentially uninformative data to the analysis. Therefore, we tested \n21 \ncSTAR with MS data to assess how well it scales and copes with a background of uninformative \n22 \ndata.  Using the same conditions as in the RPPA dataset, we acquired quantitative MS datasets for \n23 \nTrkA and TrkB cells. Ca. 5000 phosphosites were reliably detected (localization score > 0.75, Table \n24 \nS6), and fold changes relative to control were calculated (Methods). Similar as for the RPPA dataset, \n25 \nthe SVM separated data points corresponding to a NGF-stimulated TrkA differentiation state and a \n26 \nBDNF-stimulated TrkB proliferation state in the MS dataspace (Extended Data Fig. 15 and Table S7, \n27 \nthe sheet “confusion_matrix”). To capture core network components controlling cell fate outcomes, \n28 \nwe built the STV in a ca. 5000-dimensional space (Table S7). After selecting the top STV \n29 \ncontributors, we applied Kinase Enrichment Analysis (KEA) in order to find kinase-phosphosite \n30 \nrelationships. We used the latest edition of KEA (KEA-2018), which is publicly available as a part of \n31 \nthe X2K project (https://maayanlab.cloud/X2K/). The Fisher exact test was used to compute kinase \n32 \nenrichment p-values1. By selecting over-represented kinases, we identified components of a core \n33 \nsignaling network (and Table S8). Most of these components match the kinases found by the STV \n34 \nranking of RPPA data, but additionally, p38 and cell cycle kinases, CDK1, CDK4 and CK2α were \n35 \nfound. These kinases were not included in the RPPA, and it is not surprising that the much larger MS \n36 \ndataset identified additional core network components. However, our experiments showed that the \n37 \ninhibition of p38 does not change the percentage of differentiated TrkA and TrkB cells (Extended \n38 \nData Figs. 14A and 14B). This conflicting result is likely due to the similarity between the p38 and \n39 \nERK phosphorylation site motifs, which cannot be confidently distinguished, likely leading to a \n40 \nspurious representation of p38 in the kinase enrichment analysis.  The cell cycle kinases, CDK1, \n41 \n",
        "2 \n \nCDK4 and CK2α, are regulated by upstream signaling kinases, which are already present in our core \n42 \nnetwork. Because cSTAR analyses the responses of both core and global network components, it is \n43 \nreasonable to include CDK1, CDK4 and CK2α in the DPD module that describes cell cycle and other \n44 \ncell machinery modules. After removing the core network components (12 phosphosites) from the \n45 \nSTV, we calculated the DPD that represents the overall signaling network downstream of the core \n46 \ncomponents. The calculated DPD values were -49.7 and +49.7 (in arbitrary distance units in the \n47 \nspace of ~5000 phosphosites) for TrkA and TrkB cells stimulated with NGF and BDNF, \n48 \nrespectively. \n49 \nA key prediction of our dynamic model was the synergy between inhibitors of the ERBB family and \n50 \nthe ERK pathway in inducing differentiation of TrkB cells. To test this prediction on MS data, we \n51 \ncalculated the changes in the DPD for Gefitinib and Trametinib given separately or in combination \n52 \nwith a half dose of each inhibitor. The inhibitor combination decreases the TrkB DPD values more \n53 \neffectively than each inhibitor on its own, thereby driving TrkB cells into the differentiation \n54 \nphenotype, whereas this combination does not change the DPD of TrkA cells (Fig. 6D). Applying the \n55 \nBliss synergy score to the DPD changes showed statistically significant synergy between Gefitinib \n56 \nand Trametinib for both datasets of TrkB samples that were analyzed on different MS machines \n57 \n(Fig. 6D and Supplementary Experimental Procedures). Thus, the DPD changes, which were \n58 \ncalculated for the whole cell signaling pattern of ca. 5000 phosphosites, suggest that Trametinib and \n59 \nGefitinib selectively and synergistically induce differentiation in TrkB cells without affecting the \n60 \nstate of TrkA cells. These results confirm the conclusions of the RPPA analysis. We conclude that (i) \n61 \ncSTAR is a robust and scalable method, which can handle much bigger, global omics type datasets \n62 \nof different nature; and that (ii) cSTAR can extract salient information out of large unbiased data sets \n63 \nwhere much of the information is not associated with the specific biological changes. Thus, cSTAR \n64 \ngives robust and reproducible results even when the input data differ vastly in scale and bias.   \n65 \n \n66 \nApplying cSTAR to Epithelial-Mesenchymal Transition (EMT).  \n67 \ncSTAR quantifies cell phenotypic changes by the DPD. This opens the possibility to integrate \n68 \ndifferent omics datasets by comparing the normalized DPD changes in response to perturbations. To \n69 \ntest this, we applied cSTAR to two datasets that analyzed the suppression of EMT by kinase \n70 \ninhibitors. One used single-cell RNA sequencing (scRNA-seq) of four cancer cell lines (A549, \n71 \nDU145, MCF7 and OVCA420), each stimulated with three different ligands, TGFβ, EGF and \n72 \nTNFα2. The other study used single-cell resolution mass cytometry of phosphoproteomic responses \n73 \nin Py2T breast cancer cells stimulated with TGFβ3. TGFβ led to robust EMT in all cancer cell lines \n74 \nfully converting epithelial into mesenchymal states within 7 days2,3. For each cell line, we \n75 \ndistinguished epithelial and TGFβ-induced mesenchymal states using the SVM, built the STV, and \n76 \ncalculated the DPD for control and drug-treated conditions (Extended Data Figs. 18 and 19). To \n77 \ncompare phenotype changes across five different cell lines and two different omics dataspaces, we \n78 \nnormalized the DPD to 1 for TGFβ-induced mesenchymal states and to 0 for control epithelial states. \n79 \nUsing the normalized DPD values, we were able to quantitate and compare the extent of EMT for \n80 \neach ligand as compared to TGFβ-induced EMT, and the potency of each drug to suppress EMT in \n81 \ndifferent cell lines and in individual cells (Extended Data Fig. 19 and Table S11). Below, we \n82 \nillustrate the conclusions drawn from this analysis.  \n83 \nCompared to TGFβ, treatment with EGF or TNFα results in a weaker induction or even the absence \n84 \nof EMT, as was also observed by Cook and Vanderhyden based on the expression of EMT hallmark \n85 \n",
        "3 \n \ngenes2. Both EGF and TNFα induce broad single-cell DPD distributions with the medians closer to \n86 \nthe epithelial state in all cells except MCF7, in contrast to a narrow DPD peak induced by TGFβ \n87 \n(Extended Data Fig. 20). Only Py2T cells stimulated with TGFβ show broad single-cell distributions \n88 \ndetected by mass cytometry (Extended Data Fig. 21). TGFβ receptor (TGFβR) inhibitors efficiently \n89 \nsuppress EMT across all cell lines and ligands, suggesting a key role of the TGFβ/SMAD pathway in \n90 \nEMT induction, which is in line with the findings of the original publications2,3 (Extended Data \n91 \nFig. 19). After TGFβR inhibitors, the next most potent EMT inhibitor is Necrostatin-5, a drug that \n92 \ninhibits Receptor-Interacting Serine/Threonine-Protein Kinase 1 (RIPK1), which is a regulator of \n93 \nTNFα-mediated apoptosis, necroptosis and inflammatory pathways. Necrostatin-5 fully suppresses \n94 \nthe partial EMT induced by EGF or TNFα and partially reduces TGFβ-induced EMT (Extended Data \n95 \nFig. 19). Single-cell DPD data in cell lines treated with TGFβ plus Necrostatin-5 show broad \n96 \ndistributions with the median centered between epithelial and mesenchymal states (Extended Data \n97 \nFigs. 20B, 20D, 20F, 20H). This spread of the DPD values suggests that cells can adopt a continuum \n98 \nof states between the epithelial and mesenchymal states, which can be described as hybrid \n99 \nepithelial/mesenchymal phenotypes. A recent study distinguished six distinct populations of tumor \n100 \ncells in a mouse model of skin squamous cell carcinoma, which were interpreted as successive \n101 \nhybrid epithelial/mesenchymal states4. The broad single-cell DPD distributions that we found would \n102 \nemerge if discrete local minima of Waddington’s landscape between fully epithelial and \n103 \nmesenchymal states are shallow, resulting in a stochastic blurring of discrete states and allowing \n104 \ncells to cross over between valleys as they maneuver through the landscape (see below “The impact \n105 \nof noise on cell fate decisions” for details). This bridges two concepts of continuum and discrete \n106 \nhybrid epithelial/mesenchymal states. \n107 \nAs RIPK1 also can activate the NF-kB pathway5, one may expect that IKK inhibitors have similar \n108 \neffects as Necrostatin-5. Indeed, IKK inhibition substantially suppresses EMT in TGFβ stimulated \n109 \nPy2T and A549 cells but not in other cell lines (Extended Data Fig. 19). Among all cell lines, TGFβ-\n110 \ninduced EMT in DU145 cells is most resistant to suppression. In these cells, only TGFβR and RIPK1 \n111 \ninhibition leads to strong suppression of TGFβ-induced EMT, while its slight suppression is \n112 \nobserved following the inhibition of RTKs, IKK, Aurora-A kinases (Extended Data Fig. 19). These \n113 \nobservations are in line with the findings of both original publications2,3. \n114 \nIn general, kinase inhibitor effects on EMT are cell line specific, as we observed for responses to \n115 \nEGF and TNFα. Simultaneous inhibition of multiple RTKs (VGFR/PDGFR/FGFR) strongly \n116 \nsuppresses EMT in Py2T and A549 cells induced by TGFβ, but weakly inhibits EMT in DU145, \n117 \nMCF7 and OVCA420 cell lines (Extended Data Fig. 19). This suggests that positive autocrine or \n118 \nparacrine signaling loops acting via different RTKs are important drivers of EMT in some cell lines, \n119 \nbut not in others. Inhibition of individual RTKs, such as EGFR, PDGFR, FGFR or VEGFR, does not \n120 \nefficiently suppress EMT in any cell line except Py2T. MEK inhibition suppresses EMT in TGFβ-\n121 \ntreated A549, MCF7 and Py2T cells, but not in DU145 and OVCA420 cells, also supporting the \n122 \nconclusions of the original publications2,3. Inhibition of the p38, PI3K/mTOR, JAK, JNK and ROCK \n123 \nkinases do not markedly suppress EMT in any cell line except Py2T2,3. \n124 \nThe DPD values identify differential, activating or inhibiting, drug effects on EMT depending on the \n125 \ncell and stimulation context, which remained undetected in the original analyses2,3. Whereas A549 \n126 \ncells do not undergo EMT following EGF stimulation, the concomitant inhibition of the PI3K/mTOR \n127 \npathway induces EMT in these cells, as well as in MCF7, DU145 and OVCA420 cells, and in TNFα-\n128 \n",
        "4 \n \ntreated DU145 and OVCA420 cells. By contrast, PI3K/mTOR inhibition moderately suppresses \n129 \nTGFβ-induced EMT in these cells (Extended Data Fig. 19). MEK inhibitors partially suppress EMT \n130 \nin TGFβ-stimulated A549 cells, while promoting EMT in response to TNFα. Likewise, PKC \n131 \ninhibition suppresses TGFβ-induced EMT to different extents, strongly in Py2T, weakly in A549, \n132 \nMCF7 and OVCA420, and very weakly in DU145. However, in EGF-treated A549, DU145 and \n133 \nMCF7, and in TNFα-treated DU145 and OVCA420, PKC inhibition promotes EMT. Inhibition of \n134 \nAurora-A kinase moderately suppresses EMT in TGFβ-treated A549 and DU145, but promotes EMT \n135 \nin MCF7 cells treated with either EGF or TNFα. Inhibition of GSK3β weakly suppresses EMT in \n136 \nTGFβ-treated A549 and OVCA420, and promotes EMT in MCF7 cells treated with either EGF or \n137 \nTNFα.  \n138 \nIn summary, our results correspond well to the original phenomenological observations and \n139 \nconclusions drawn from the experiments in these papers2,3, showing that cSTAR correctly captures \n140 \nthe relationships between phenotypical and underlying molecular states. Moreover, cSTAR adds new \n141 \ninsights to the original conclusions. For instance, the DPD analysis demonstrates that the observed \n142 \npartial EMT states comprise a continuum of intermediate states between fully epithelial and fully \n143 \nmesenchymal states.  \n144 \n \n145 \nInference of signaling networks driving epithelial-mesenchymal transition (EMT) \n146 \nTo underpin different cell states with mechanistic interpretations, which was previously not possible, \n147 \nwe applied BMRA to reconstruct the kinase signaling networks underlying these phenotypes under \n148 \neach treatment condition. To enable kinase network reconstructions, the changes in the kinase \n149 \nactivities must be measured at a time where the phosphorylation dynamics can be causally connected \n150 \nto the subsequent changes in the cell phenotype. In the CYTOF experiments3, phosphorylation \n151 \nresponses were measured at 7 days after inhibitor perturbations despite that they may occur within \n152 \nminutes following these inhibitor treatments. This is a too long gap following causative changes in \n153 \nthe signaling dynamics. For instance, phospho-SMAD2/3, which are bona fide downstream effectors \n154 \nof TGFβR and well-known promoters of EMT, were downregulated in TGFβ-treated cells relative to \n155 \ncontrol, whereas the inhibition of TGFβR resulted in upregulation of phospho-SMAD2/3 up to their \n156 \ncontrol levels. These surprising observations can be explained by a faster degradation of active forms \n157 \nof SMAD transcription factors6,7, yet we cannot determine the activities of TGFβR and other kinases, \n158 \nwhich might affect EMT, at the earlier time points.  \n159 \nAlthough the single cell RNAseq datasets were also measured at 7 days after perturbations, the \n160 \nensuing transcriptional responses develop at later times than the more immediate phosphorylation \n161 \nresponses. However, the causal kinase network inference by BMRA requires the data on kinase \n162 \nactivity responses, rather than transcriptomics responses to kinase inhibitors. Therefore, we first \n163 \nextrapolated the changes in the kinase activities based on the expression of downstream \n164 \ntranscriptional targets of these kinases and the signaling pathways responsible for regulating the \n165 \ntranscriptional targets. These extrapolated values allowed us to calculate the global response \n166 \ncoefficients for each pathway inhibited by a specific kinase inhibitor in the dataset. These \n167 \ncoefficients, together with the DPD changes, served as an input for BMRA network inference \n168 \n(Supplementary Experimental Procedures).  \n169 \n",
        "5 \n \nKinase networks reconstructed by BMRA (Table S12) demonstrate that network wiring changes not \n170 \nonly between different cell line but also in response to ligands that activate different RTKs8. \n171 \nHowever, due to the overlap between transcriptional downstream targets of different kinases, the \n172 \ncalculated global response coefficients are not completely independent. As a result, the inferred \n173 \nmatrices of the connection coefficients are denser than the matrices inferred for directly measured \n174 \nprotein responses (cf., Table S12 with Tables S5 and S10). Yet, these networks help us understand \n175 \nthe mechanistic regulation of the EMT induction for each kinase, showing whether it directly \n176 \nchanges the DPD, driving EMT through its own transcriptional response, or engages other network \n177 \nmodules by activating or inhibiting their kinase components. The immediate effects of each signaling \n178 \nnode on DPD can be seen by the last row of the connection (ݎ) matrix presenting the signaling \n179 \npathway connections to the DPD module. The network-mediated effects of signaling nodes on the \n180 \nDPD are given (as the first, linear approximation) by the last row of the inverse connection matrix \n181 \n(ݎିଵ). Both matrices are presented in Table S12. \n182 \nBecause TGFβR and RIPK1 inhibitors were the most potent drugs to suppress EMT, we investigated \n183 \nthe molecular mechanisms how the TGFβR and RIPK1 pathways drive EMT. The reconstructed \n184 \nnetworks demonstrate that the TGFβR pathway directly changes the DPD in TGFβ-stimulated A549 \n185 \nand OVCA420 cells. In DU145 cells and MCF7 cells, the TGFβR pathway drives EMT indirectly by \n186 \nactivating the PI3K/mTOR and JNK modules and the MEK/ERK and RIPK1 modules, respectively \n187 \n(Table S12). Of note, even in A549 and OVCA420 cells, mutual cooperation of the TGFβR module \n188 \nwith other kinase modules is important. For instance, in these cell lines GSK3β, in addition to its \n189 \ndirect positive effect on the DPD and hence pro-EMT effects, activates the TGFβR pathway, \n190 \nexplaining why the GSK3β inhibition substantially but not fully suppresses both TGFβR/SMAD \n191 \nsignaling and EMT2. The inferred network connections show that like the TGFβR pathway, the \n192 \nRIPK1 module directly induces EMT in TGFβ-stimulated A549 and OVCA420 cells, and this \n193 \ninduction cannot be explained by RIPK1 crosstalk with the NFkB/IKK, TNFα or ERK pathways \n194 \n(Table S12). Moreover, while in A549 and OVCA420 cells a direct, strong connection from RIPK1 \n195 \nto the DPD module is observed only upon TGFβ stimulation, in MCF7 cells the RIPK1 module is a \n196 \nkey direct driver of EMT regardless of the stimulating ligand. This explains why the partial EMT \n197 \ninduced by EGF and TNFα in MCF7 cells is completely abrogated by RIPK1 inhibition2. \n198 \nSignaling by EGFR, VGFR, PDGFR and FGFR affects EMT only via crosstalk with the TGFβR and \n199 \nthe activation of downstream kinase pathways, because these RTKs lack direct connections to the \n200 \nDPD module. For instance, in EGF-stimulated DU145 cells, a partial EMT is mediated by EGFR-\n201 \ndriven activation of VGFR, PDGFR and FGFR, which activate TGFβR. This cross-activation can be \n202 \nexplained by autocrine or paracrine feedback loops, or via receptor heterodimerization in the cell \n203 \nmembrane. A partial EMT induction in EGF-stimulated DU145 cells is counteracted by the PKC \n204 \npathway, which is activated by PI3K/mTOR signaling. This explains why the inhibition of either of \n205 \nthese two pathways can promote EMT. \n206 \nThe partial EMT in EGF-stimulated MCF7 cells is mainly driven by RIPK1 signaling, activated via \n207 \nthe MEK/ERK pathway. Here TGFβR and other RTKs contribute to MEK/ERK activation via \n208 \nmutual positive connections. Thus, the inhibition of RTKs, MEK/ERK or RIPK1 results in a similar, \n209 \nalmost complete suppression of EGF-driven partial EMT, as observed in the original publication2. At \n210 \nthe same time, the PI3K/mTOR, PKC and GSK3β modules negatively influence the DPD, thereby \n211 \n",
        "6 \n \ndirectly suppressing EMT, whereas Aurora-A inhibits the main EMT driver, RIPK1. Not \n212 \nsurprisingly, the inhibition of these signaling pathways promotes EMT in EGF-stimulated MCF7 \n213 \ncells, as the DPD changes caused by these inhibitors demonstrate. \n214 \nIn TNFα-stimulated MCF7 cells, TGFβR and RTKs contribute to a partial EMT via the MAPK \n215 \nmodules (MEK/ERK and JNK) that activate RIPK1 (Table S12). Here, the EMT induction is limited \n216 \nby GSK3β, which directly negatively affects the DPD, and Aurora-A, which inhibits RIPK1. \n217 \nAccordingly, the inhibition of GSK3β and Aurora-A promotes EMT in TNFα-stimulated MCF7 \n218 \ncells. \n219 \nWe conclude that a partial EMT is generated by the intricate balance between EMT promoting and \n220 \nEMT suppressing signals. Depending on the cell line and ligand, well-studied signaling pathways, \n221 \nsuch as the MEK/ERK, PI3K/mTOR, PKC, GSK3β, Aurora-A and other pathways, can promote or \n222 \nsuppress EMT. Reconstructed network connections, including connections to the DPD module, \n223 \nunderpin the roles of these pathways in the EMT induction or suppression with mechanistic \n224 \nexplanations. While the role of the MEK/ERK, PKC, GSK3β and Aurora-A pathways is \n225 \nimpressively cell-specific, PI3K/mTOR signaling tends to promote TGFβ-induced EMT and \n226 \nsuppress EMT in response to EGF or TNFα stimulation in all cell lines. However, the magnitude of \n227 \nthese effects depends on the cell line (Table S12). \n228 \nIn summary, twelve BMRA-reconstructed networks indicate how differential network topologies and \n229 \nconnection strengths cause cell type and stimulation-specific responses. Yet, these networks, which \n230 \nreveal the mechanistic meaning of the DPD calculations, can only be considered as hypotheses \n231 \n(Table S12). A detailed experimental validation is part of future work. The mechanistic, predictive \n232 \nsimulations enabled by our reconstructed networks provide valuable suggestions for designing the \n233 \nmost informative experiments to disentangle the relationships between these multiple EMT states. \n234 \n \n235 \nSupplementary Experimental Procedures \n236 \nTesting cSTAR predictions using unbiased mass spectrometry (MS) acquired datasets \n237 \nThe \ndata \nwere \nanalyzed \nusing \nthe \npython \nscripts \nprovided \nat \n238 \nhttps://github.com/OleksiiR/cSTAR_Nature. 3 biological replicates were done in 2 technical \n239 \nreplicates each. The STV ranking, kinase enrichment analysis results and calculated DPD values for \n240 \nperturbations are presented in Tables S7 and S8.  \n241 \nTo determine synergy between Trametinib and Gefitinib we have used the Bliss independence \n242 \ncriterion. The drug independence means that the relative effect of a drug is independent of the \n243 \npresence of the other drug9. The effect of a combination of two independent drugs is additive9, and \n244 \nthe Bliss synergy score equals zero10.  \n245 \nLet ܦܲܦௗ be the DPD value for the differentiation state of NGF-stimulated TrkA cells, ܦܲܦ௣ be the \n246 \nDPD value for proliferation state for BDNF-stimulated TrkB cells, and ܦܲܦௗ௥௨௚ be the DPD value \n247 \nfor BDNF-stimulated TrkB cells treated with a specific drug or a drug combination. Then, the \n248 \ninduction of differentiation by a drug for TrkB cells is described by the effect value, ܻ, as follows,  \n249 \nܻ= ܦܲܦௗ௥௨௚−ܦܲܦௗ\nܦܲܦ௣−ܦܲܦௗ\n \n(S1)\n. \n",
        "7 \n \nܻ is 1 if drug has no effect, ܻ is 0 for a complete switch to a differentiation state, and ܻ is between 0 \n250 \nand 1 for a partial increase in the number of differentiated cells. According to the Bliss criterion, if \n251 \nthe drug 1 produces effect ܻଵ and drug 2 produces effect ܻଶ, and drugs 1 and 2 act independently, i.e. \n252 \nthere is neither synergy no antagonism between them, the effect of their combination will be the \n253 \nfollowing, \n254 \nܻ௖௢௠௕\n௜௡ௗ\n= ܻଵ⋅ܻଶ \n(S2)\n. \nIn our experiments, we combined Trametinib and Gefitinib at twice lower doses than the doses of \n255 \nthese drugs given separately. Then, if Trametinib and Gefitinib would be merely additive, the effect \n256 \n்ܻ௥ାீ௘௙ of a combination would be the following,  \n257 \n்ܻ௥ାீ௘௙\n௜௡ௗ\n= ඥ்ܻ௥⋅ඥܻீ௘௙ \n(S3)\n. \nHere ்ܻ௥ and ܻீ௘௙ are the phenotypic effects of Trametinib and Gefitinib given in twice larger doses \n258 \non their own. The Bliss synergy score10 was defined as follows,  \n259 \nܵܿ݋ݎ݁= ்ܻ௥ାீ௘௙\n௜௡ௗ\n−்ܻ௥ାீ௘௙\n௢௕௦\n= ඥ்ܻ௥⋅ඥܻீ௘௙−்ܻ௥ାீ௘௙\n௢௕௦\n \n(S4)\n. \nHere ்ܻ௥ାீ௘௙\n௢௕௦\n is the observed effect of a combination. The synergy scores calculated for each \n260 \nreplicate are presented in Table S7 and demonstrated statistically significant synergy between \n261 \nGefitinib and Trametinib for both datasets of TrkB samples that were analyzed on separate MS \n262 \nmachines. The average Bliss synergy score was equal to 20% ± 2%). \n263 \n \n264 \nCalculating global response coefficients from single cell RNAseq data \n265 \nThe BMRA algorithm takes as an input the global response coefficients, ܴ௜௝, calculated from \n266 \nexperimental data as follows11 \n267 \nܴ௜௝=\nݔ௝\n௜−ݔ଴\n௜\nݔ௔௩\n௜\n \n(S5). \nHere ݔ଴\n௜ is the activity of ݅-th module before perturbation, ݔ௝\n௜ is the activity of ݅-th module after ݆-th \n268 \nperturbation, and ݔ௔௩\n௜ is a value of the ݅-th module activity within an interval [ݔ଴\n௜, ݔ௝\n௜] (cf. Eq. 22 in \n269 \nMaterials and Methods). Because ܴ௜௝ are defined as dimensionless ratios, the activity of a kinase \n270 \nmodule can be estimated using any value that is proportional to the module activity. Because only \n271 \ntranscriptional responses to kinase inhibitors have been measured in the original publication2, we \n272 \nhave to extrapolate the changes in the kinase activities using measured scRNAseq data. For this \n273 \nestimation, we need to determine immediate downstream transcriptional targets of these kinases. \n274 \nBelow we present an algorithm of finding kinase activity descriptors and calculating the global \n275 \nresponse coefficients based on the available transcriptomics data. It consists of the following 6 steps.  \n276 \nFirst, single cell RNAseq data were normalized using the standard LogNormalize method from the \n277 \nSeurat R package12. Briefly, the LogNormalize command (i) normalizes the expression of a \n278 \nparticular mRNA by the total mRNA expression level in this cell, (ii) multiplies this by a scale factor \n279 \n10,000, (iii) adds 1, and (iv) log-transforms the result. Next, we obtain the population average values \n280 \n",
        "8 \n \nfor each mRNA and each condition and using log-transforms obtain the log-fold changes with \n281 \nrespect to no-treatment control.  \n282 \nSecond, for each cell line and each ligand we determined differentially expressed genes (DEGs) for \n283 \npairs of the control state and a state resulting from a specific kinase inhibitor perturbation using the \n284 \nnon-parametric Wilcoxon rank sum test from the Seurat R package and cut-off criteria of a FDR \n285 \ncorrected p value < 0.05. Then, we determined overrepresented transcription factors (TFs) using the \n286 \nTF enrichment analysis (TFEA) method and ChEA & ENCODE consensus database13.  \n287 \nThird, using the interaction proteomics databases BioGRID, IntAct,MINT, ppid14,15 we found the \n288 \nproteins known to physically interact with these TFs and termed these proteins interactors. Then, we \n289 \nenriched each list of overrepresented transcription factors by adding corresponding interactors.  \n290 \nFourth, using the kinome database KEA16, for each perturbed kinase we determined its substrates \n291 \nthat are present in the corresponding list of overrepresented TFs and their interactors1. For each \n292 \nkinase, we called this list of kinase targets a preliminary activity descriptor list for the given kinase.  \n293 \nFifth, for each cell line (A549, DU145, MCF7 and OVCA420), a ligand (TGFβ, EGF and TNFα) and \n294 \na drug perturbation, we calculated the global response coefficients for each gene in the preliminary \n295 \nactivity descriptor of each perturbed kinase using the following expression,  \n296 \nܴ௜௝\n௞=\nݕ௝\n௞−ݕ଴\n௞\n൫หݕ௝\n௞ห, หݕ଴\n௞ห൯  \n(S6). \nHere ܴ௜௝\n௞ is a global response coefficient for ݇-th gene in the preliminary activity descriptor of ݅-th \n297 \nkinase upon ݆-th perturbation, ݕ଴\n௞ is the expression level of ݇-th gene before perturbation, ݕ௝\n௞ is the \n298 \nexpression level of this gene after ݆-th perturbation. This expression is only a first-order \n299 \napproximation, but it gives robust estimates for ܴ௜௝ when ݕ௝\n௜ or ݕ଴\n௜ are small values.  \n300 \nNext, for every cell line and each perturbed kinase (݅), we analyzed the signs of ܴ௜௟\n௞ for each ݇-th \n301 \ngene across different ligands for a perturbation (݈) that inhibited this ݅-th kinase (one or two \n302 \ninhibitors were used for the suppression of the same kinase, therefore the index ݈ has one or two \n303 \nvalues here). A negative sign shows the reduced ݇-th gene expression by the ݅-th kinase inhibition \n304 \nwith its inhibitor ݈, and a positive sign shows that the ݇-th gene expression was facilitated by the \n305 \ninhibitor. If ܴ௜௟\n௞ does not change its sign for cell stimulation with different ligands, this gene remains \n306 \nin the activity descriptor list of ݅-th kinase, but if ܴ௜௟\n௞ changes the sign, this gene is excluded from the \n307 \nlist. The resulting gene list is our final activity descriptor list of ݅-th kinase. If the global response \n308 \ncoefficient ܴ௜௟\n௞ is positive for a given kinase ݅, the inhibitor of this kinase (݈), and a specific ݇-th gene \n309 \nin this list, this means that the expression of the ݇-th gene is activated upon the inhibition of this \n310 \nkinase, i.e. its expression level negatively correlates with this kinase activity. Therefore, we change \n311 \nthe sign of ܴ௜௟\n௞ for this gene to ensure the positive correlation with the kinase activity.  \n312 \nSixth and finally, we calculated the average value of transcriptomic responses over all genes from the \n313 \nkinase activity descriptor list for each kinase ݅ and each inhibitor ݆, as follows, \n314 \nܴ௜௝= 1\nܰ⋅෍ߜ௜\n௞ܴ௜௝\n௞\nே\n௞ୀଵ\n \n(S7). \n",
        "9 \n \nHere, ܴ௜௝ are global response coefficient of the activity of ݅-th kinase to ݆-th perturbation estimated \n315 \nusing the transcriptional response; ߜ௜\n௞= 1 if ݇-th gene is suppressed when kinase ݅ is inhibited, and \n316 \nߜ௜\n௞= −1 if ݇-th gene is activated when kinase ݅ is inhibited. Although upon an arbitrary perturbation \n317 \n݆ the terms, ߜ௜\n௞ܴ௜௝\n௞, can be negative or positive, upon a direct inhibition of ݅-th kinase by its inhibitor \n318 \n(݈), the estimated global response coefficient ܴ௜௟ of the kinase ݅ activity is negative (we assume that \n319 \nthe inhibitors used in the original publication2 do not paradoxically activate their primary kinase \n320 \ntargets1).  \n321 \nUsing this algorithm, we calculated the global response coefficients for all kinases perturbed by \n322 \ninhibitors in the original publication2. The global responses of the DPD module to each inhibitor \n323 \nperturbation were calculated as previously described. The python code generating global response \n324 \nmatrices for the scRNA data is available at https://github.com/OleksiiR/cSTAR_Nature. Finally, we \n325 \napplied BMRA to the approximated global responses to find cell- and ligand-specific connections in \n326 \nthe regulatory network, which includes both kinases and the DPD module.  \n327 \n \n328 \nPredicting systemic responses to perturbations using linear approximation \n329 \nTo derive mechanistic systems of nonlinear ODEs that can simulate the dynamics of these 12 kinase \n330 \nnetworks and the movement of the cell states through a Waddington landscape would require \n331 \nmeasurements of the kinase activities at earlier timepoints after perturbation than 7 days. This gap is \n332 \ntoo long to infer a full nonlinear dynamic system that causally connects the molecular perturbation to \n333 \nthe phenotypical outcomes. Also, the estimates of the global kinase responses to inhibitors from \n334 \ncRNAseq responses2 involve several approximative steps, and therefore the inference of the \n335 \nconnections strengths and the normalized Jacobian elements, which are needed to build mechanistic \n336 \nmodels, is qualitative rather than quantitative. However, the MRA framework allows making \n337 \nqualitative predictions of systems responses to perturbations using a linear approximation17,18. Given \n338 \nthe vector ݎூ describes the local perturbations to signaling nodes (such as a receptor or a cytoplasmic \n339 \nkinase to an inhibitor), and ݎ is the matrix of connection coefficients (aka the local response matrix), \n340 \nthen the vector of the global responses ܴூ can be obtained using the following expression18 \n341 \nܴூ= −ݎିଵ⋅ݎூ \n(S8). \nThus, for the first order estimate of how specific perturbation propagates through the network and \n342 \nchanges cellular phenotype, we must calculate the inverse connection matrix ݎ. Table S12 contains \n343 \n−ݎିଵ matrices for all 12 conditions, in which single cell RNAseq data were acquired. Each ݆-th \n344 \ncolumn (−(ݎିଵ))௝ of this matrix contains the vector of system responses of all signaling nodes to a \n345 \nperturbation of node ݆. For example, the first column in matrices inferred for TGFβ-stimulated cells \n346 \nquantifies the response of each node to the activation of TGFβR (approximated as the percentage \n347 \nchange in the node brought about by 1% activation of TGFβR). To obtain system responses to the \n348 \ninhibition of a signaling node, the elements of this matrix must be multiplied by −1  (accordingly, \n349 \nthe first column of (ݎିଵ)௝ quantifies the systems response to the inhibition of TGFβR). Likewise, to \n350 \nestimate the responses of all nodes to MEK inhibition, the MEK/ERK column of −ݎିଵ must be \n351 \nmultiplied by −1. The last row of each of twelve −ݎିଵ matrices contains the DPD responses, \n352 \nthereby giving the phenotypic responses to a stimulation of the corresponding signaling module. For \n353 \n",
        "10 \n \nexample, we can see that regardless of a specific cell line and a ligand, the DPD response to small \n354 \nchanges in the TGFβR activity is positive under all conditions, meaning that TGFβR signaling node \n355 \npositively contributes to EMT, even if the direct connection from TGFβR to DPD module is \n356 \nnegligible.   \n357 \nIn summary, even when a precise nonlinear model that would quantitatively predict signaling and \n358 \nphenotypic effects of every perturbation and every combination of perturbations cannot be built, \n359 \nMRA allows qualitative estimations of these effects (Eq. S8) as a linear, first-order approximation.  \n360 \n \n361 \nThe impact of noise on cell fate decisions \n362 \nIn the main text we have not considered the impact of noise on our nonlinear dynamical models of \n363 \nSH-SY5Y-TrkA/B and SKMEL-133 cells, because these models are developed based on the RPPA \n364 \ndata, which represent the population averages, rather than single cell values. Yet, cSTAR allows to \n365 \nconsider stochastic features intrinsic to cell fate decision processes. Here, we show how cSTAR can \n366 \nbe applied to single cell signaling data and account for the impact of noise on cell fate outcomes.  \n367 \ncSTAR conceptually divides cell signaling patterns into two unequal parts: a mechanistically \n368 \ndescribed core network and the cell-wide signaling network, described using a distinct DPD module. \n369 \nA cell maneuvering through Waddington’s landscape is described by the changes in the DPD, which \n370 \nis driven by core network signaling (signaling driving force) and a phenomenological quadratic \n371 \npotential that creates the gradient force field (restoring force). To analyze the impact of noise on cell-\n372 \nwide signaling and cell fate decision, we introduce probabilistic terms in an equation describing the \n373 \nevolution of DPD values (Eqs. 28 and 29), making it the Langevin equation for describing single-cell \n374 \nbehavior or the Fokker-Planck equation for describing the population dynamics. Under general \n375 \nassumptions about noise in cell signaling, the stochastic differential equation governing DPD (ܵ) \n376 \ndynamics reads (cf. Eqns. 29 and 30), \n377 \n݀ܵ= −ܹ݀(ܵ, ݔԦ, ݐ)\n݀ܵ\n݀ݐ+ ߪ⋅݀ܤ \n(S9). \nWhere ܤ denotes a Wiener process, ݔԦ = (ݔ௜) is a vector of the activities of core network \n378 \ncomponents, ܹ is a Waddington’s landscape potential defined in Eqn. 30, and ߪ is the noise \n379 \nquantity19.  \n380 \nSince for every fixed time point, the ܹ݀(ܵ, ݔԦ, ݐ)/݀ܵ term consists of linear with respect to ܵ terms \n381 \n(see Eqns. 25-30), the Freidlin-Wentzell theorem20 readily gives an analytical estimate for the \n382 \nprobability of a stochastic escape from a local ܹ minimum for each time point.  \n383 \nIn addition, Eq. S9 allows us to estimate the width of the DPD distribution in the vicinity of a local \n384 \nminimum of ܹ. Because ܹ∼\nଵ\nଶߙ(ܵ−ܵ଴)ଶ+ ݋((ܵ−ܵ଴)ଶ), where ܵ଴ is the local minimum of ܹ, \n385 \nfrom Eq. S9 it follows that the width (߂ܵ଴) of the DPD distribution in the vicinity of ܵ଴ is  \n386 \n߂ܵ଴≈ߪ/√2ߙ \n(S10). \nConsequently, if the local minimum of ܹ is shallow, i.e. ߙ is small, the distribution of DPD is wide, \n387 \nexplaining how a discrete number of stable steady cell states (that are local W minima) results in a \n388 \nwide spectrum of single cell states. If a core network consists of kinases, as in our work, the noise in \n389 \n",
        "11 \n \nthe chemical reactions comprising the network can be neglected because of large protein numbers, \n390 \nalthough there is cell-to-cell variability in the protein abundances considered as the initial conditions. \n391 \nConsequently, only the DPD dynamics is described by a stochastic differential equation (or a partial \n392 \ndifferential equation, if the population cell behavior is studied), while the rest of the model consists \n393 \nof deterministic ODEs.  \n394 \n \n395 \nRobustness of the SVM classification and the STV ranking of analytes to noise \n396 \nIn this section we explored robustness of (i) the classification of cellular states by SVM with linear \n397 \nkernel and (ii) the STV ranking of analytes to noise. We used our own data (RPPA proteomics for \n398 \nSH-SY5Y-TrkA/B cells) and publicly available datasets that include both RPPA data (SKMEL-133 \n399 \ncells21) and single cell RNAseq transcriptomics2. The accuracy of the SVM classification and the \n400 \nselection of top-ranking analytes was studied using a k-fold cross validation (with k=5 or k=10 \n401 \ndepending on the number of samples)22.  \n402 \nWe first added random noise to datasets labelled SKMEL-133 (16 samples, 235 analytes) and \n403 \nTrkA/B (24 samples and 117 analytes) to investigate how various noise levels affect the accuracy of \n404 \nthe method. The magnitude of noise was a certain percentage (݊௥) of the measured value for each \n405 \nanalyte, so that signal to noise ratio was equal to 1/݊௥. We considered both a full dataset and a \n406 \nreduced dataset obtained by removing core network components (16 samples and 179 analytes and \n407 \n24 samples and 70 analytes, respectively). In these four cases, the value of each measured analyte ݔ \n408 \nwas modified by the adding a uniformly distributed random value within a range between −݊௥ݔ and \n409 \n݊௥ݔ where ݊௥ is a positive number between 0 and 1. To test SVM robustness on the RPPA datasets \n410 \nwe used 5-times repeated 5-fold cross validation. The results show that a SVM with a linear kernel is \n411 \nhighly robust to noise, although results become slightly less accurate on reduced datasets (Table \n412 \nS14). A main effect of the added noise is increasing variance in the datapoint distances to the \n413 \nseparation plane, but since the classification is binary, its accuracy is robust with respect to random \n414 \nmovement of data points in the clouds corresponding to different states. Because the number of \n415 \nmeasured samples was typically low (<10 for each condition) whereas the number of analytes was \n416 \nhigh (> 100) for population averaged RPPA data (a condition aka “High Dimension Low Sample \n417 \nSize (HDLSS)”23), there is a risk of model over-fitting that can explain very high SVM robustness to \n418 \nnoise. Single cell RNAseq data are free from the over-fitting problem due to the greater number of \n419 \ndatapoints. It allowed us to designate a subset of the data for additional validation to confirm the \n420 \nreliability of our modelling approach as presented next.  \n421 \nThe second set of tests was carried out on the single cell RNAseq data2. The large number of samples \n422 \nfor each cell line allowed us to subdivide the entire dataset into 75% and 25% randomly selected \n423 \nparts. We applied cross validation procedure for a 75% part, while a 25% part was used for \n424 \nindependent validation using a single cross validation run. Thus, we obtained two different estimates \n425 \nof classification accuracy. The noise was added to every analyte ݔ as a uniformly distributed random \n426 \nvector with values within ሾ(ݔ) −(ݔ) , (ݔ) −(ݔ) ሿ interval. The datasets are abbreviated as A549 \n427 \n(12,924 genes, 494 datapoints for no treatment, epithelial state and 88 datapoints for TGF-\n428 \nstimulation, mesenchymal state), DU145 (13,016 genes, 344 datapoints for epithelial state and 304 \n429 \ndatapoints for mesenchymal state), MCF7 (13,370 genes, 274 datapoints for epithelial state and 132 \n430 \ndatapoints for mesenchymal state) and OVCA420 (13,057 genes, 145 datapoints for epithelial state \n431 \n",
        "12 \n \nand 10 points for mesenchymal state). The results are presented in Table S15 and Supplementary \n432 \nFig. 2. Although the OVCA420 dataset was ill-balanced, (93.5% of datapoints for epithelial state and \n433 \n6.5% of datapoints for mesenchymal state), due to the large number of analytes and a good \n434 \nseparation of classes, the SVM with linear kernel showed its robustness to noise (Table S15). \n435 \n \n436 \n \n437 \nSupplementary Figure 2. Accuracy of classification of scRNAseq data with added artificial \n438 \nnoise tested using 10-fold cross validation. Data are taken from Ref.62. Dots correspond to the \n439 \nclassification accuracy calculated for each fold cross validation. The box plot summarizes the \n440 \nindividual experiments by showing the median (bold horizontal line) and the distance between the \n441 \nthird (upper box bound, Q3) and the first (lower box bound, Q1) quartiles. The inter-quartile range is \n442 \ndefined as IQR=Q3-Q1. The ends of the whiskers correspond to Q1 - 1.5*IQR and Q3 + 1.5*IQR.  \n443 \n(A) – A549 cells, (B) – DU145 cells, (C) – MCF7 cells, (D) – OVCA420 cells. \n444 \n \n445 \nSummarizing, when applied to the original data, SVMs completely separated population averaged \n446 \nRPPA data achieving a higher than 90% accuracy of cell state separation for each cell line. Added \n447 \nnoise moderately decreased the SVM accuracy of classification of single cell RNAseq data but, \n448 \nsurprisingly, only very high level of noise (noise to signal ratio greater than 0.5) resulted in \n449 \nseparation errors for population averaged RPPA data.  \n450 \nAfter showing that the cell state separation is robust, we asked whether the STV ranking that \n451 \nidentifies core molecule species is robust to noise. To answer this question, we analysed an extreme \n452 \n",
        "13 \n \ncase of very noisy data with the added 50% noise (SNR = 2). Within the same k-cross validation \n453 \nprocedure, we built the STVs for the original RPPA and single cell RNAseq transcriptomics data and \n454 \nthe computationally obtained very noisy data (SNR = 2, Table S15). We observed that the highly \n455 \nranked STV components that defined core network modules were largely conserved between the \n456 \noriginal and noisy RPPA data. As expected, the ranking of analytes which are outside of the core \n457 \nnetwork changed more substantially, but these changes did not alter the cell state classification \n458 \ndetermined by the DPD. For single cell RNAseq data we found that many analytes had very \n459 \ncomparable contributions to STV, while the exact rank of each gene is determined less accurately \n460 \nthan for RPPA data. However, the top 100 components essentially overlap between the original and \n461 \nnoisy datasets, and the top 1000 components were determined even more robustly. \n462 \nIn summary, the results suggest that cSTAR is robust to noise originating from different types of \n463 \nomics data. \n464 \n \n465 \n \n \n466 \n",
        "14 \n \nReferences \n467 \n1 \nLachmann, A. & Ma'ayan, A. KEA: kinase enrichment analysis. Bioinformatics 25, 684-686, \n468 \ndoi:10.1093/bioinformatics/btp026 (2009). \n469 \n2 \nCook, D. P. & Vanderhyden, B. C. Context specificity of the EMT transcriptional response. \n470 \nNature Communications 11, 2142, doi:10.1038/s41467-020-16066-2 (2020). \n471 \n3 \nChen, W. S. et al. Uncovering axes of variation among single-cell cancer specimens. Nature \n472 \nMethods 17, 302-310, doi:10.1038/s41592-019-0689-z (2020). \n473 \n4 \nPastushenko, I. et al. Identification of the tumour transition states occurring during EMT. Nature \n474 \n556, 463-468, doi:10.1038/s41586-018-0040-3 (2018). \n475 \n5 \nAng, R. L., Chan, M. & Ting, A. T. Ripoptocide – A Spark for Inflammation. Frontiers in Cell \n476 \nand Developmental Biology 7, 163 (2019). \n477 \n6 \nXu, L. Regulation of Smad activities. Biochimica et Biophysica Acta (BBA) - Gene Structure \n478 \nand Expression 1759, 503-513, doi:https://doi.org/10.1016/j.bbaexp.2006.11.001 (2006). \n479 \n7 \nIzzi, L. & Attisano, L. Regulation of the TGFβ signalling pathway by ubiquitin-mediated \n480 \ndegradation. Oncogene 23, 2071-2078, doi:10.1038/sj.onc.1207412 (2004). \n481 \n8 \nSantos, S. D., Verveer, P. J. & Bastiaens, P. I. Growth factor-induced MAPK network topology \n482 \nshapes Erk response determining PC-12 cell fate. Nat Cell Biol 9, 324-330 (2007). \n483 \n9 \nGreco, W. R., Bravo, G. & Parsons, J. C. The search for synergy: a critical review from a \n484 \nresponse surface perspective. Pharmacological Reviews 47, 331 (1995). \n485 \n10 Holbeck, S. L. et al. The National Cancer Institute ALMANAC: A Comprehensive Screening \n486 \nResource for the Detection of Anticancer Drug Pairs with Enhanced Therapeutic Activity. \n487 \nCancer Research 77, 3564, doi:10.1158/0008-5472.CAN-17-0489 (2017). \n488 \n11 Kholodenko, B. N. et al. Untangling the wires: A strategy to trace functional interactions in \n489 \nsignaling and gene networks. Proceedings of the National Academy of Sciences 99, 12841, \n490 \ndoi:10.1073/pnas.192442699 (2002). \n491 \n12 Hao, Y. et al. Integrated analysis of multimodal single-cell data. Cell 184, 3573-3587.e3529, \n492 \ndoi:https://doi.org/10.1016/j.cell.2021.04.048 (2021). \n493 \n13 Lachmann, A. et al. ChEA: transcription factor regulation inferred from integrating genome-\n494 \nwide ChIP-X experiments. Bioinformatics 26, 2438-2444, doi:10.1093/bioinformatics/btq466 \n495 \n(2010). \n496 \n14 Stelzl, U. et al. A Human Protein-Protein Interaction Network: A Resource for Annotating the \n497 \nProteome. Cell 122, 957-968, doi:10.1016/j.cell.2005.08.029 (2005). \n498 \n15 Berger, S. I., Posner, J. M. & Ma'ayan, A. Genes2Networks: connecting lists of gene symbols \n499 \nusing mammalian protein interactions databases. BMC Bioinformatics 8, 372, doi:10.1186/1471-\n500 \n2105-8-372 (2007). \n501 \n16 Kuleshov, M. V. et al. KEA3: improved kinase enrichment analysis via data integration. Nucleic \n502 \nAcids Research 49, W304-W316, doi:10.1093/nar/gkab359 (2021). \n503 \n17 Bruggeman, F. J., Westerhoff, H. V., Hoek, J. B. & Kholodenko, B. N. Modular Response \n504 \nAnalysis of Cellular Regulatory Networks. Journal of Theoretical Biology 218, 507-520, \n505 \ndoi:https://doi.org/10.1006/jtbi.2002.3096 (2002). \n506 \n18 Kholodenko, B. N., Rauch, N., Kolch, W. & Rukhlenko, O. S. A systematic analysis of \n507 \nsignaling \nreactivation \nand \ndrug \nresistance. \nCell \nReports \n35, \n109157, \n508 \ndoi:https://doi.org/10.1016/j.celrep.2021.109157 (2021). \n509 \n19 Brackston, R. D., Lakatos, E. & Stumpf, M. P. H. Transition state characteristics during cell \n510 \ndifferentiation. PLoS Comput Biol 14, e1006405, doi:10.1371/journal.pcbi.1006405 (2018). \n511 \n20 Freidlin, M. I., Szucs, J. & Wentzell, A. D. Random Perturbations of Dynamical Systems.  \n512 \n(Springer New York, 2012). \n513 \n21 Korkut, A. et al. Perturbation biology nominates upstream-downstream drug combinations in \n514 \nRAF inhibitor resistant melanoma cells. Elife 4, doi:10.7554/eLife.04640 (2015). \n515 \n",
        "15 \n \n22 Berrar, D. in Encyclopedia of Bioinformatics and Computational Biology   (eds Shoba \n516 \nRanganathan, Michael Gribskov, Kenta Nakai, & Christian Schönbach)  542-545 (Academic \n517 \nPress, 2019). \n518 \n23 Hall, P., Marron, J. S. & Neeman, A. Geometric representation of high dimension, low sample \n519 \nsize data. Journal of the Royal Statistical Society: Series B (Statistical Methodology) 67, 427-\n520 \n444, doi:https://doi.org/10.1111/j.1467-9868.2005.00510.x (2005). \n521 \n \n522 \n"
      ],
      "sha256": "23192e3f3b4c61177ace0b8f281b498bca179bbfa31b06ab8542a36a551557df"
    },
    {
      "id": "review",
      "file": "Reversing pathological cell states TCB2023.pdf",
      "title": "Reversing pathological cell states",
      "role": "Opinion · Trends in Cell Biology 2023",
      "short": "Opinion 2023",
      "doi": "10.1016/j.tcb.2023.04.004",
      "path": "sources/review.pdf",
      "pages": 11,
      "pageText": [
        "Opinion\nReversing pathological cell states: the road less\ntravelled can extend the therapeutic horizon\nBoris N. Kholodenko\n,1,2,3,* Walter Kolch,1,2 and Oleksii S. Rukhlenko1\nAcquisition of omics data advances at a formidable pace. Yet, our ability to utilize\nthese data to control cell phenotypes and design interventions that reverse path-\nological states lags behind. Here, we posit that cell states are determined by core\nnetworks that control cell-wide networks. To steer cell fate decisions, core net-\nworks connecting genotype to phenotype must be reconstructed and under-\nstood. A recent method, cell state transition assessment and regulation\n(cSTAR), applies perturbation biology to quantify causal connections and mech-\nanistically models how core networks inﬂuence cell phenotypes. cSTAR models\nare akin to digital cell twins enabling us to purposefully convert pathological\nstates back to physiologically normal states. While this capability has a range\nof applications, here we discuss reverting oncogenic transformation.\nGo beyond genomics and gene expression snapshots\nGenetic determination, long at the heart of thinking about cellular and organismal behavior, has\nhad resounding successes in explaining single gene disorders and Mendelian disease correla-\ntions. Progress in sequencing technologies and proteomics has allowed us to accurately detect\ncell mutations, alternatively spliced genes, and gene expression variation. Yet, prediction of the\nphenotypic behavior of a cell from the genotype remains elusive. Given genomic data, it is difﬁcult\nto predict how mutations or other variations in the genetic background affect responses to exter-\nnal cues and the outcomes of drug treatments that affect signaling proteins. The reason is that\ngenomics has a blind spot. It does not see the important intermediaries between the cell’s geno-\ntype and phenotype (the activation patterns of signal transduction networks, which are the dy-\nnamic control and communication systems in a cell) [1–4]. Here, we suggest a new approach\nto treat diseases and ﬁnd new drug targets, which from the outset considers network context\n(i.e., the complex interactions between genes and their products that ultimately specify the bio-\nlogical outcomes). We posit that such an approach could broaden the scope of potential drug tar-\ngets to gene products that are not mutated or otherwise genetically affected, but are essential for\ndisease processes by supporting functions that enable cells to tolerate mutated, overexpressed,\nand underexpressed gene products.\nDynamically changing network connections generate cell fate decisions\nThe ﬁrst insights into a connection between dynamic signaling responses and cell fate decisions\ncame in the 1990s and were related to the activation patterns of single proteins, such as ERK and\np53, a view that has persisted for a long time [5–8]. Recent progress in multiplexed imaging tech-\nniques has enabled us to link signaling response patterns of multiple proteins to cell fate decisions\n[9–11]. These signaling patterns are determined by the dynamic, causal connections between\ncellular network components (see Glossary) [12–17]. Depending on the environmental cues, ge-\nnetic backgrounds, and cell states, both the connections and their strengths can change.\nDetermining the local, causal connections is more difﬁcult than it might seem at ﬁrst glance,\nbecause any change in a single node immediately propagates through the entire network.\nHighlights\nThe ability to determine cell states is\nessential for understanding cell fate\ndecisions.\nRecent methods, such as pseudotime\nand RNA velocity, allow mapping cell\ntranscriptome states, yet thorough un-\nderstanding and purposeful manipula-\ntion of cell state transitions and fate\ndecisions are lacking.\nA cell state transition assessment and\nregulation (cSTAR) approach determines\na core regulatory network that controls\ncell-wide network and ‘computes’ cell\nfate decision.\nPerturbation data are crucial to infer\ncausal connections of core networks.\nBased on precise reconstruction of core\nnetworks, cSTAR can steer cell fate deci-\nsions that can help to reverse pathologi-\ncal cell states.\n1Systems Biology Ireland, School of\nMedicine and Medical Science,\nUniversity College Dublin, Dublin, Ireland\n2Conway Institute of Biomolecular &\nBiomedical Research, University College\nDublin, Dublin, Ireland\n3Department of Pharmacology, Yale\nUniversity School of Medicine,\nNew Haven, CT, USA\n*Correspondence:\nboris.kholodenko@ucd.ie\n(B.N. Kholodenko).\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\nhttps://doi.org/10.1016/j.tcb.2023.04.004\n913\n© 2023 Elsevier Ltd. All rights reserved.\nTrends in\nCell Biology\n",
        "Therefore, only global, system responses can be experimentally measured following a perturba-\ntion that affects one or more network nodes. Although direct protein–protein interactions can be\ndetected with current techniques, the data cannot tell the biological function of these interactions\nand determine how these interactions shape the network activity patterns. The direction and\nstrength of connections between network nodes is often not quantiﬁable from experimental\ndata, such as protein interaction data.\nSeveral approaches, collectively known as modular response analysis (MRA) (Box 1), reveal the\nquantitative network topology of local, causal connections between nodes. The nodes can\nbe single molecular components, as well as network modules, which are entire pathways or\ngroups of genes that together perform one or several identiﬁable tasks. A key to the inference\nof causal connections is measuring the global responses of the network components to sys-\ntematic perturbations by small molecule inhibitors, environmental cues, or siRNA [18].\nUnderstanding cell state transitions\nThe advent of single-cell (sc)RNA-seq has led to approaches to uncover cell trajectories that map\nsuccessive cell states using a pseudotime technique. Different computational techniques permit\nthe pseudotemporal ordering of cell trajectories (e.g., during epithelial–mesenchymal transition,\ncell differentiation, or tumor progression) using static snapshots of scRNA-seq data taken as\npart of a time series [19–21]. Similar analysis can also be applied to cross-sectional bulk or\nscRNA-seq data obtained for patient populations by mapping these data on to one-\ndimensional pseudotime [22]. Yet, pseudotime is not real time, it only groups gene expression\npatterns that are similar to each other in a sequential order and cannot always correctly resolve\nthe directionality and reversibility of time-dependent events [23,24]. Also, pseudotime does not\nprovide insight into mechanisms of cell fate decisions. This creates a challenge for the analysis\nBox 1. Modular response analysis (MRA) in a nutshell\nMRA is a method for the precise quantiﬁcation of local, causal connections. A natural way to quantify a direct connection\nfrom node B to node A is to consider the fractional change in the output of A (concentration or activity) brought about by a\n1% change in the output of B, while keeping the activities of all other nodes frozen to prevent the propagation of the change\nin B. This deﬁnition of the local connection coefﬁcient from B to A in a network of N nodes is intrinsically linked to the Ja-\ncobian matrix of N differential equations that govern the time course of the activities of all network nodes [18,42]. In real\nlife, any change in B propagates not only to node A but also to other nodes, directly or indirectly. The local, direct effects of\nB on the other nodes is challenging to measure. From the change in node A upon a perturbation to B, it is erroneous to\nconclude that there is a causal, direct connection between B and A, because this change can be caused by the changes\nin other nodes, different from B.\nFor a network of N nodes, MRA demonstrates that the measurements of global, systems level changes following N per-\nturbations allow us to reveal the precise values of all network connections, including feedback loops [64–66]. Mathemat-\nically, the vector that contains all connection coefﬁcients to each node (A) is calculated as the vector that is orthogonal to N\n– 1 vectors of global network responses to perturbations, none of which directly affects node A [42,67]. Repeating this cal-\nculation for each network node completely restores all network connection coefﬁcients. Importantly, MRA allows integra-\ntion of multiple data types, as its inputs are dimensionless fractional changes, allowing reconstruction of causal network\nconnections using different perturbation data (e.g., [41,64,68,69]).\nClassic deterministic MRA is sensitive to biological and measurement noise and requires N perturbations for a network of N\nnodes, which make the reconstruction of quantitative topologies of genome-wide networks impractical. A Bayesian MRA\nformulation (BMRA) is robust to noise, does not require perturbation of all network nodes and, critically, uses the existing\nknowledge as a prior distribution of the probabilities of network connections (Figure I) [18]. The prior network can be taken\nfrom existing databases, such as KEGG [70], String [71], or Reactome [72]. Computational experiments show that even\nwhen the prior information is inaccurate for half of the network edges, BMRA infers a nearly perfect network topology\n[13]. BMRA and other statistical MRA reformulations can handle networks of several hundred nodes [66]. Because net-\nwork connections are quantiﬁed in terms of the elements of the Jacobian matrix of the underlying dynamical system, quan-\ntitative BMRA reconstruction of network topology helps us to create a mechanistic dynamical model of the network and\ndetermine the conﬁdence intervals for model parameters [13].\nTrends in Cell Biology\n914\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\nGlossary\nBayesian MRA: Bayesian statistical\nreformulation of exact MRA equations\nthat incorporates noise and does not\nrequire a complete set of perturbations.\nIt combines both the existing knowledge\nas a prior distribution and the likelihood\nfunction to calculate the posterior\ndistribution of network connections and\ntheir strengths.\nDynamic phenotype descriptor\n(DPD): quantiﬁes cell phenotype using a\nscore that is related to the distance from\na current cell state to the state\nseparating surface.\nDynamo: computational framework to\nconstruct transcriptomic vector ﬁeld that\ngoverns cell trajectories by determining\ngenome-wide absolute rates of tran-\nscription, splicing, and degradation from\nsingle-cell data based on metabolic\nlabeling of newly synthesized RNA at a\nfew time points.\nGlobal responses: changes in mode\nactivities following the network relaxation\nafter perturbations to one or more\nnodes.\nJacobian matrix: matrix of partial\nderivatives of the vector function of the\ndynamical system that describes the\nnetwork behavior.\nLikelihood function for BMRA:\nprobability distribution of global\nresponses as a function of the\ndistribution of causal connections taken\nfrom MRA equations.\nLocal, causal connections: direct\nconnections between modules that are\nnot mediated by other modules, aka\nlocal responses. These are the edges of\na directed network graph and their\nweights are connection coefﬁcients or\nstrengths that can be negative (inhibition)\nor positive (activation).\nModular response analysis (MRA): a\nfamily of methods based on exact\nequations to quantify unknown, causal\nconnections between network nodes (a\nnode is a module consisting of a single\nor a group of molecules), using pertur-\nbation data.\nPROTAC: proteolysis-targeting\nchimeras; artiﬁcial proteins consisting of\na targeting unit that binds to the target\nand a unit that recruits an E3 ubiquitin\nligase, which marks the target for deg-\nradation by the proteasome. In\ncontrast to conventional inhibitors,\nPROTACs lead to the removal of the\ntarget protein by inducing its\ndegradation.\n",
        "of time-resolved phenomena, for instance, for a cell progressing through different differentiation\nstates or for disease progression in a patient.\nTo address these limitations, an elegant approach was developed that determines RNA velocity\n(i.e., the time derivative of the mRNA abundance) using a mature mRNA and its unspliced\nPerturbation data Prior network topology\nNet\nP(Net)\nPrior distribution\nLikelihood \nfunction (MRA)\nBayes’ rule\nNet\nP(Net|D)\nPosterior distribution\nof connection strengths\nInferred network\nResults\n0.5\n-0.3\n0.4\n-1.1\n-0.1\n-0.2\nTrends\nTrends in\nin Cell Biology\nCell Biology\nFigure I. A diagram of the Bayesian modular response analysis (BMRA) pipeline. BMRA uses the two following\ninputs: (i) measured responses to perturbations; and (ii) a prior network, derived from the existing knowledge if it is\navailable, or a non-informative prior network (generated by the equal probability distribution for the presence or absence\nof a connection when the prior knowledge does not exist). In contrast to the deterministic MRA, BMRA allows\nreconstruction of networks using the datasets in which not all nodes are directly perturbed. MRA equations serve as\nthe likelihood function for BMRA. Prior network connections and experimental data are fed to the Bayes rule to\ngenerate a posterior distribution of network connections and their strengths.\nTrends in Cell Biology\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n915\nPseudotime: positioning of cells along\ncell trajectories based on the single-cell\ngene expression proﬁles measured by\nscRNA-seq. It quantiﬁes the progression\nof the underlying biological processes\nthat change the cell transcriptome.\nQuantitative network topology:\nmatrix of connection coefﬁcients\nobtained by MRA, which is the Jacobian\nmatrix normalized by the diagonal ele-\nments.\nRNA velocity: method to determine the\ntime derivative of the mRNA abundance\nfrom a snapshot of single-cell RNA-seq,\nusing a mature mRNA and its unspliced\nprecursors.\nState transition vector (STV): a\nvector of unit length, which determines\nthe motion in the molecular dataspace\nthat crosses the state separating surface\nand converts a given cell state to a\ndistinct state.\nWaddington’s landscape: a\nqualitative biological model where cells\nmove through a landscape of mountains\nand valleys as rolling marbles from one\n(semi)stable state to another during the\ndevelopmental process.\n",
        "precursors [25]. Quantifying gene transcript velocities allows a glimpse into the future (i.e., the\npredicted future pattern of gene expression for the next cell state). However, the implementation\nof this new concept assumed the splicing rate constant to be constant and identical for all genes.\nYet this central assumption is often violated [26–28]. Importantly, gene interaction dynamics de-\ntermined by causal network connections could not be reconstructed from scaled RNA velocity\nestimations.\nSubsequently, a computational framework termed ‘Dynamo’ was developed, which infers\ngenome-wide absolute rates of transcription, splicing, and degradation [23]. It uses metabolic la-\nbeling of newly synthesized RNA to determine the amounts of unlabeled and labeled, unspliced,\nand mature RNA in single cells [29] and estimates kinetic rate constants and RNA velocities using\nlinear differential equation models [28]. Importantly, this method reconstructs the RNA velocity\nvector ﬁeld, which is the governing multivariate function that deﬁnes the dynamical system de-\nscribing the temporal evolution of gene expression in single cells. Dynamo assumes that all cell\nstates are reﬂected in the transcriptome and these states are attractors (i.e., stable steady-\nstate dynamic regimes), determined by the reconstructed RNA velocity vector ﬁelds [23]. In the\nsimplest case, cell states are steady-state points in the transcriptomics space where the amounts\nof all RNA forms do not change. Accordingly, state transitions are determined by the cell trajec-\ntories starting at one steady-state point and ending at the other. Dynamo also attempts to predict\nthe cell trajectories during state transitions, using the so-called least action path. In essence, this\nis a path that minimizes a necessary deviation from the RNA vector ﬁeld to enable a cell to traverse\nfrom one state to the other [23].\nThe RNA velocity methods [25–27] and the subsequently developed approaches [23,30] need\nconventional or metabolically labeled scRNA data to infer the cell trajectories and map cell states\nin the transcriptomics space. However, in medicine and pharmacology, most actionable targets\nare proteins, such as kinases, and neither of these transcriptomic approaches can predict how\nsignaling networks respond to drugs and overcome network-encoded drug resistance, which\nunfortunately is a major cause of cancer deaths. Although disease biomarkers are often gene mu-\ntations, more than 80% of FDA-approved drugs target proteins [31]. From transcriptomics re-\nsponses it is often impossible to understand a drug’s mode of action and predict the optimal\ndrug combinations to overcome resistance, even knowing the transcriptomic vector ﬁelds. There-\nfore, a critical gap is the remaining lack of a mechanistic understanding of how protein networks\ndrive cell state transitions that would allow us to purposefully manipulate and control cell states.\nTo bridge this gap, we need to apply systematic perturbations and measure proteomic re-\nsponses to uncover and reconstruct core networks controlling cell-wide network responses\nand cell fate decisions.\nSystematic perturbations pave the way to understand cell fate decisions\nDeﬁning phenotypical cell states by molecular features and processes that cause them is a grand\nchallenge for modern biology. The popular view that cell fate decisions are driven by master reg-\nulators is giving way to a more nuanced understanding of cell states, resulting from emergent dy-\nnamic properties of biological networks rather than single molecules [32,33]. Technological\nadvances in global and multiplexed analyses now allow us to scrutinize these concepts. The ex-\npression of genes, proteins, and metabolites can now be measured and quantiﬁed on a global\nscale, including changes in post-translational protein modiﬁcations, such as phosphorylation,\nacetylation, and ubiquitination. We are also making strides in correlating morphological and phe-\nnotypical features on large scales and can even predict gene expression changes based on cell\nmorphology and vice versa [34–36]. Other new additions to our technological arsenal are single-\ncell omics technologies that can routinely assess gene expression in single cells, with methods for\nTrends in Cell Biology\n916\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n",
        "single-cell proteomics and metabolomics being developed [37,38]. Combining single-cell omics\nwith imaging adds spatial resolution with several platforms for spatial transcriptomics and prote-\nomics available [39,40]. These technologies open an unprecedented view of the molecular work-\nings of a cell, but we still struggle to causally and mechanistically connect them with phenotypical\nchanges and cell fates.\nDistinct activation patterns of the cell-wide network are caused by different connections and their\nstrengths that promote different cell states and phenotypes. To permit insightful analysis and\nmechanistically tractable interventions, we must ﬁnd the minimal control circuitry; in other\nwords the core network that causes the characteristic changes that deﬁne a cell state. We\nposit that such core networks exist and are much smaller than the cell state speciﬁc networks\nwhich they control. A logical strategy is to determine the components and causal connections\nof core networks that control cell state transitions. Snapshots of the activities/expression levels\nof genes and proteins for different cell states can help us partially answer this question, ﬁnding\nonly the components of core controlling networks (Figure 1). Core network components are\nthe genes, proteins, and pathways that make the biggest contributions to the transition between\ncell states. These components are determined by a state transition vector (STV) that is built\nusing a quantitative approach known as cell state transition assessment and regulation\n(cSTAR, Box 2) [41]. The remainder of the global network that characterizes a cell state is included\nas an additional node into the core network. Conveniently, this node summarizes the molecular\ncharacteristics of a cell state and, therefore, serves as a cell phenotype marker, termed a\ndynamic phenotype descriptor (DPD).\nCausal connections of the core network, including direct control of the DPD node by biochemical\nmodules, are identiﬁed using perturbations (Box 1). The view that systematic perturbations are\nnecessary to infer biological functions and understand cellular network is not new [42]. Molinelli\net al. [43] coined the term ‘perturbation biology’ and used systematic drug perturbations together\nwith measurements of molecular and phenotypic responses in order to construct and parame-\ntrize a computational model of signaling pathways in a BRAF-mutant melanoma cell line. A nov-\nelty of cSTAR is its use of perturbation biology to: (i) identify and precisely quantify causal\nconnections that determine core control network, (ii) use them to construct a core network\nmodel, and (iii) exactly quantify how this core network inﬂuences the cell phenotype by measuring\nthe connection signs and strengths to the DPD module [41]. As a result, the cSTAR-\nreconstructed control networks differ dramatically from gene regulatory networks (GRNs) ob-\ntained by bioinformatics methods, such as random forests (GENIE3) and mutual information\n(ARACNE), that build associative, correlative GRNs [44–46]. Computationally, cSTAR exploits a\nBayesian MRA formulation (BMRA) that provides the conﬁdence intervals for causal connec-\ntions and their strengths [13,18]. The inference of causal connections starting at biochemical\ncore network modules and ending at the cell phenotypic module opens the possibility to predict\nhow the changes in external cues and signaling modules affect the cell phenotype [41]. Impor-\ntantly, cSTAR is generic and in principle can work with any type of data that is deep enough to\ndistinguish different cell states.\nPurposeful manipulation of cell state transitions and fates\nUnderstanding genetic and epigenetic interactions is key to describe cell state transitions [23,47].\nHowever, many of these processes are governed by upstream core controlling networks, which\nreceive a plethora of external cues, including pharmacological interventions. The only means to\nprecisely predict and explain the external cue effects and the outcomes of experimental manipu-\nlations is to explicitly model the nonlinear signaling dynamics that change the cell phenotype and\ndetermine cell state transitions.\nTrends in Cell Biology\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n917\n",
        "In physics, particle movement is determined by the free energy landscape. In biology, cell state\nchanges during the development or pharmacological perturbations are described using the met-\naphor of a cell maneuvering in Waddington’s landscape. Catastrophe theory, dynamical sys-\ntems analysis, and other theoretical approaches have been applied to explain cell differentiation\nthrough the lens of this metaphor [17,48], but the corresponding landscape models have been\nbased on modeling the activities of a few genes or proteins rather than cell-wide networks. The\nmolecular state of a cell is given by a point in the multidimensional space of molecular features,\nsuch as (phospho)protein concentrations or gene expression levels. In the transcriptomics data\nOmics data (features) \ncharacterizing different \ncell state states\nC\nD\nB\nA\nTop contributors to the STV\ncomprise core network\n0.5\n-0.3\n1.2\n0.4\n-1.1\n0.9\n-0.6\nC\nD\nB\nA\nDPD\nInferring the core \nnetwork using \nBMRA\nThe DPD (dynamic \nphenotype descriptor) \nrepresents the rest of the \nnetwork which links \nmolecular features to the cell \nphenotypes \nPredictive model to control cells moving in Waddington’s landscape\nConstructing a state transition \nvector in the (multi)omics space \nthat connects molecular \nfeatures with changes \nof cell states\nExperimental validation of\nperturbations predicted to \nconvert cell fates\nClassifying and separating \nthese cell states by ML\nSeparating \nhyperplane\nSTV\nCore\nnetwork\nPerturbing constituents of \nthe core network and \nmeasuring omics \nresponses\nTrends\nTrends in\nin Cell Biology\nCell Biology\nFigure 1. Cell state transition assessment and regulation (cSTAR) pipeline helps us deliberately convert cell states. cSTAR uses omics data as the input and\nmachine learning (ML) to classify distinct cell state and phenotypes. It constructs the state transition vector (STV) in the molecular feature space that indicates a path\nbetween distinct cell states, followed by the selection of high-ranked STV contributors, which determine components of a core network controlling state transitions.\nSystematic perturbations and omics data on perturbation responses are used to infer directions and strengths of causal connections of the core network (including\nfeedback loops) by Bayesian modular response analysis (BMRA). Incorporation of the dynamic phenotype descriptor (DPD) module summarizes the cell-wide network\nand links molecular features to the cell phenotypes. Network reconstruction is followed by a mechanistic model of the core network and cell state transitions. This\nmodel predicts cell responses to small molecule therapeutics and transitions between cell states in Waddington’s landscape, which must be validated experimentally.\nTrends in Cell Biology\n918\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n",
        "space, scRNA-seq-based approaches can obtain trajectories of cell movements in\nWaddington’s landscape using the RNA velocity vector ﬁeld [23,24]. However, the complex\nand dynamic behavior of signaling networks that control cell fate decisions is impossible to recon-\nstruct from these data. Therefore, one cannot precisely determine and purposefully control a\ncell’s movements in Waddington’s landscape by targeted interference (e.g., via small molecules\nor biologicals). New approaches are needed that can utilize the plethora of omics data produced\nnowadays to infer actionable therapeutic interventions by meaningfully reducing the dimensional-\nity of a cell’s possible movements in this landscape. The cSTAR approach uses a handful of the\nDPD coordinates to precisely map how a cell maneuvers in Waddington’s landscape and how\nexternal perturbations can manipulate this landscape and the cell’s journey. Thereby, cSTAR dra-\nmatically reduces the dimensionality of transcriptomics and other omics dataspaces using the\nBox 2. Linking the cell phenotype to molecular features using cSTAR\nAll concentrations/activities of cellular molecules, measured by omics technologies and termed molecular features, are\nperceived as points in a multidimensional space (a snapshot of the cell’s molecular machinery). Machine learning tech-\nniques can distinguish between distinct cell states in a highly multidimensional omics space [73]. In quantitative terms, dis-\ntinct cell states are local minima, which are attractors of a dynamical system that describes cell maneuvering in\nWaddington’s landscape [17,48]. The cSTAR approach uses support vector machines (SVMs) to construct separating\nsurfaces between distinct cell states in the omics space [41]. For SVM with linear kernels, these surfaces are hyperplanes\nthat maximize the distance between data points belonging to different cell states. Depending on the number of states there\ncan be one or more separating hyperplanes. A cell that progresses from one state to another can take different routes,\ndepending on the external and internal cues, but any possible route must cross the separating hyperplane. cSTAR selects\nthe shortest route and builds a state transition vector (STV). In the omics dataspace, the STV indicates a path leading from\nthe centroid of a point cloud of one cell state to the centroid of another cell state, or can also be deﬁned as the vector nor-\nmal to the separating hyperplane. Each STV component determines the contribution of the corresponding omics feature to\nthe difference between cell states. A key advantage is that the absolute values of the STV components directly rank indi-\nvidual genes or proteins according to their importance in switching cell states. Thus, high-ranked STV components deter-\nmine components of a core subnetwork that controls cell state transitions via the cell-wide network [41].\ncSTAR quantiﬁes the cell phenotypic state using the DPD that represents the remainder of the cell-wide network upon\nwhich the core network acts to drive cell state transitions. The DPD is determined in the omics space as the Euclidean dis-\ntance from a current cell state to a state separating surface along the STV. The cSTAR/BMRA framework allows the inclu-\nsion of any functional object deﬁned in terms of input–output relations in a network, and we incorporate the DPD in a core\nnetwork [41]. Most importantly, experimental perturbations to biochemical modules of the core network allow us to deter-\nmine direct effects of the changes in the pathway activities on cell phenotype deﬁned by the DPD score.\nCritically, multiple omics datasets, such as MS (phospho)proteomics, reverse protein arrays, single-cell resolution mass\ncytometry, and single-cell and bulk RNA-seq are readily integrated into cSTAR by comparing the normalized DPD changes\nfollowing perturbations. For instance, proteomics and transcriptomics data of a variety of cell lines and individual cells sets\nwere integrated in order to quantitate the extent (full or partial) of epithelial to mesenchymal transition (EMT), and the po-\ntency of different drugs to suppress EMT were predicted for different cellular context [41].\nFor a cell passing through several phenotypic states, as in the development of fully differentiated blood cells from hema-\ntopoietic stem cells, there are several STV vectors and DPD scores that quantify directions of transitions between the dif-\nferent states. In such cases, a core network combines the highest rank components of each STV and several DPD nodes\nthat score different cell phenotypes.\nComputational models allow us to calculate the changes in the DPD scores upon environmental or experimental perturba-\ntions and predict how cells traverse through Waddington’s landscape. These models are based on the acquired omics\ndata and quantiﬁed core network topology (Box 1). Following a perturbation, a cell’s movement in Waddington’s land-\nscape is governed by two forces that usually counteract each other. One is a driving, signaling force that emerges from\nthe changes in core network activities, and the other is a restoring, gradient force that pushes the cell back to its original\n(meta)stable state, provided the deviation from this original state has not been too large (see Figure 1 in the main text). The\npathways with non-zero connections to the DPD node generate a signaling driving force that affects and changes the DPD\nscore. This force is calculated using the BMRA inferred pathway inﬂuence on the DPD node. The gradient force is deter-\nmined by the derivative of the restoring potential with respect to the DPD. The restoring, gradient force initially increases\nwith the distance from the stable steady state in the DPD space but then decreases to zero at the cell state separation\nsurface.\nTrends in Cell Biology\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n919\n",
        "DPD scores. Figure 2 illustrates how core network components determine the cell fate decisions\nin Waddington’s landscape (Box 2).\nCan cell oncogenic transformation be reversed?\nCancer is perceived as a genetic disease because cancer patients have oncogenic driver muta-\ntions, gene fusions, or chromosome aberrations. The dependence of cancer cells on mutated pro-\nteins, dubbed oncogene addiction, is the rationale to target mutated or ampliﬁed oncoproteins for\ncancer treatment. Yet, a surprisingly large number of oncogenic mutations are detected in normal\nCan be reconstructed using\npseudotime methods\nCan be reconstructed\nusing cSTAR\nTrends\nTrends in\nin Cell Biology\nCell Biology\nFigure 2. Signaling networks shape the landscape of cell fate decisions. A now famous model of Waddington’s\nlandscape describes cell state changes by cell movement in a landscape of mountains and valleys, in which different valley\ncorresponds to different cell fate decisions [63]. Pseudotime methods allow identiﬁcation of the cell’s trajectory at the\nlandscape, and RNA velocity methods allow reconstruction of the landscape in the transcriptomics space. The advantage\nof cell state transition assessment and regulation (cSTAR) is that it reconstructs both the cell trajectory and Waddington’s\nlandscape, but also connects it to the dynamics of signaling networks (shown as connected nodes shaping cell fate\ndecisions). Not only does cSTAR helps us understand cell state transitions but it allows this process to be steered in the\ndesired direction.\nTrends in Cell Biology\n920\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n",
        "tissue cells and the number of mutations increases with age [49–52]. This suggests that merely the\npresence of oncogenic mutations does not automatically cause cancer. The oncogenic cell state is\nconditional and depends not only on mutations but also on the inter- and intracellular molecular\nproﬁles and the environment. Multiple observations indicate that in some circumstances, the phe-\nnotypes and omics proﬁles of clinical grade cancer cells can be spontaneously reverted to normal,\npresenting tumor reversions [53]. We posit that the therapeutic target of killing all tumor cells can be\nextended by the goal of reverting the tumor phenotype, similar to that pursued by differentiation\ntherapy in cancer [54–58].\nOnly the concerted action of multiple proteins can revert cancer, yet cell- and patient-speciﬁc mo-\nlecular pathways of tumor reversion are not established. This, in particular, limits differentiation\ntherapies of leukemias. Proof of principle differentiation treatment by all-trans retinoid acid\n(ATRA) and arsenic trioxide has been successfully applied in the clinic for acute promyeloid leuke-\nmia (APML) and neuroblastoma [59,60]. APML is characterized by translocations of the retinoic\nacid receptor gene (RARA), generating fusion oncoproteins that exert a dominant negative effect\non wild type RARA function and block myeloid differentiation at the promyelocytic stage. Neuro-\nblastoma has no alterations in RARA, but entails a differentiation block of peripheral sympathetic\nneurons, which can be counteracted with ATRA treatment. This is successfully used in the main-\ntenance therapy of high-risk neuroblastoma [60]. While these treatments provide proof of princi-\nple that malignant transformation can be reversed, methods to systematically discover molecular\ntargets that can mediate such reversion are lacking.\nAn in-depth cSTAR analysis has helped in the discovery of speciﬁc molecular targets to control\nand revert oncogenic transformation. The STVs based on multiomics data from oncogenic and\nphysiological cell states indicate a path to normalize molecular proﬁles and determine compo-\nnents of core networks controlling cell transformation (Box 2). The STV contains a ranked list of\nmolecules that need to be perturbed in order to change cell states. Such perturbations can be\nany interventions that change the concentration or activity of the molecules in question, such\nas drugs, siRNA, or PROTACs. The effect of the interventions cannot be predicted from the\nSTV alone, but have to be experimentally tested. However, these tests can be used as perturba-\ntion data. In our experience a handful of perturbations targeting the highest ranked ﬁve to ten mol-\necules is sufﬁcient to reconstruct the core network or at least calculate the DPD. The core\nnetwork has signed and weighted edges allowing the researcher to choose the most effective tar-\ngets via sensitivity analysis of the core network. If the perturbations are insufﬁcient to reconstruct\nthe full core network, the DPD informs us of the qualitative and quantitative effects of a perturba-\ntion (i.e., towards which cell state the inhibition or activation of a molecule will push the biological\nsystem). This information enables us to select and validate the most promising targets within the\nsame experimental framework and even without detailed prior knowledge about the network to-\npology. Thus, interventions to purposefully manipulate cell states can be systematically designed\nwith modest experimental and computational investments. These properties distinguish cSTAR\nfrom other elegant mechanistic methods to infer targets, such as the methods developed by\nMochizuki’s group, which require a detailed prior knowledge of the network [61]. In cSTAR the\nreconstruction of causal connections of core networks and the inﬂuence of the changes in molec-\nular pathways on cell phenotype given by connection to the DPD module leads to a mechanistic\nmodel that can describe nonlinear network dynamics and cell phenotypes, thereby creating a dig-\nital twin of a living cell [41]. This dynamical model (digital cell twin) predicts how cells maneuver in\nWaddington’s landscape following purposeful manipulations and environmental perturbations. It\nwill help us to deliberately direct cells from oncogenic states to physiologically normal states,\nreverting oncogenic transformations. The ability of cSTAR to identify molecular targets for the re-\nversion of oncogenic transformation, as well as their network context, offers two methods of\nTrends in Cell Biology\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n921\n",
        "pharmacological intervention. One is to directly inhibit the molecules that maintain the oncogenic\nstate, or to activate the molecules that promote the differentiated state. As these principles are\ncomplementary, they should result in synergistic actions. The second way is to exploit the net-\nwork context. If a target is not directly druggable, its effects on the network still could be curtailed\nor controlled by inhibiting another molecule that mediates these effects. This strategy broadens\nthe target space and makes it more likely that appropriate drugs are available. The vast majority\nof signaling networks derailed in cancer comprise protein kinases and the number of potent inhib-\nitors is steeply increasing. Imatinib, the ﬁrst kinase inhibitor in oncology, was approved for clinical\nuse 20 years ago. Now, there are 87 approved kinase inhibitors targeting 45 kinases and inhibi-\ntors against another 110 kinases are under development [62]. Thus, an increasing number of in-\nterventions becomes feasible.\nConcluding remarks\nNew approaches to understand core networks that control the cell phenotype, and to construct\nmechanistic models of cell state transitions, will create digital twins of living cells. These digital\ntwins will allow designer approaches to manipulate cellular pathways and purposefully direct cell\ntraverse through Waddington’s landscape to desired cell states. Digital cell twins will open new av-\nenues in medicine and pharmacology, where precise therapeutic treatments will be underpinned\nby personalized mechanistic models. Manipulation of tumor reversion pathways based on these\nmechanistic models will create new cancer treatments (see Outstanding questions).\nAcknowledgments\nThis work was supported by NIH/NCI grant R01CA244660 and Science Foundation Ireland grants 18/RI/5702 and 18/SPP/\n3522, the latter together with the Children's Health Foundation.\nDeclaration of interests\nPatent application (No. UK2107576.7) related to this work was ﬁled by the authors.\nReferences\n1. Li, P. and Elowitz, M.B. (2019) Communication codes in develop-\nmental signaling pathways. Development 146, dev170977\n2. Aghakhani, S. et al. (2022) Metabolic reprogramming in rheuma-\ntoid arthritis synovial ﬁbroblasts: a hybrid modeling approach.\nPLoS Comput. Biol. 18, e1010408\n3. Montagud, A. et al. (2022) Patient-speciﬁc Boolean models of sig-\nnalling networks guide personalised treatments. eLife 11, e72626\n4. Zañudo, J.G.T. et al. (2018) Discrete dynamic network modeling\nof oncogenic signaling: mechanistic insights for personalized\ntreatment of cancer. Curr. Opin. Syst. Biol. 9, 1–10\n5. Traverse, S. et al. (1992) Sustained activation of the mitogen-\nactivated protein (MAP) kinase cascade may be required for differ-\nentiation of PC12 cells. Comparison of the effects of nerve growth\nfactor and epidermal growth factor. Biochem. J. 288, 351–355\n6. Hafner, A. et al. (2019) The multiple mechanisms that regulate\np53 activity and cell fate. Nat. Rev. Mol. Cell Biol. 20, 199–210\n7. Patel, A.L. and Shvartsman, S.Y. (2018) Outstanding questions\nin developmental ERK signaling. Development 145, dev143818\n8. Jeknić, S. et al. (2019) Techniques for studying decoding of\nsingle cell dynamics. Front. Immunol. 10, 755\n9. Kuchenov, D. et al. (2016) High-content imaging platform for pro-\nﬁling intracellular signaling network activity in living cells. Cell\nChem. Biol. 23, 1550–1559\n10. Hanson, R.L. and Batchelor, E. (2022) Coordination of MAPK\nand p53 dynamics in the cellular responses to DNA damage\nand oxidative stress. Mol. Syst. Biol. 18, e11401\n11. Peterson, A.F. et al. (2022) Systematic analysis of the MAPK sig-\nnaling network reveals MAP3K-driven control of cell fate. Cell\nSyst. 13, 885–894\n12. Nakakuki, T. et al. (2010) Ligand-speciﬁc c-Fos expression\nemerges from the spatiotemporal control of ErbB network\ndynamics. Cell 141, 884–896\n13. Halasz, M. et al. (2016) Integrating network reconstruction with\nmechanistic modeling to predict cancer therapies. Sci. Signal.\n9, ra114\n14. Mojtahedi, M. et al. (2016) Cell fate decision as high-dimensional\ncritical state transition. PLoS Biol. 14, e2000640\n15. Mochizuki, A. et al. (2013) Dynamics and control at feedback vertex\nsets. II: a faithful monitor to determine the diversity of molecular ac-\ntivities in regulatory networks. J. Theor. Biol. 335, 130–146\n16. Sahoo, S. et al. (2021) Immunosuppressive traits of the hybrid\nepithelial/mesenchymal phenotype. Front. Immunol. 12, 797261\n17. Brackston, R.D. et al. (2018) Transition state characteristics dur-\ning cell differentiation. PLoS Comput. Biol. 14, e1006405\n18. Santra, T. et al. (2018) Reconstructing static and dynamic\nmodels of signaling pathways using modular response analysis.\nCurr. Opin. Syst. Biol. 9, 11–21\n19. Trapnell, C. et al. (2014) The dynamics and regulators of cell fate\ndecisions are revealed by pseudotemporal ordering of single\ncells. Nat. Biotechnol. 32, 381–386\n20. Cook, D.P. and Vanderhyden, B.C. (2020) Context speciﬁcity of\nthe EMT transcriptional response. Nat. Commun. 11, 2142\n21. Pandey, K. and Zafar, H. (2022) Inference of cell state transitions\nand cell fate plasticity from single-cell with MARGARET. Nucleic\nAcids Res. 50, e86\n22. Campbell, K.R. and Yau, C. (2018) Uncovering pseudotemporal\ntrajectories with covariates from single cell and bulk expression\ndata. Nat. Commun. 9, 2442\n23. Qiu, X. et al. (2022) Mapping transcriptomic vector ﬁelds of single\ncells. Cell 185, 690–711\n24. Gorin, G. et al. (2022) RNA velocity unraveled. PLoS Comput.\nBiol. 18, e1010492\n25. La Manno, G. et al. (2018) RNA velocity of single cells. Nature\n560, 494–498\nTrends in Cell Biology\n922\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\nOutstanding questions\nHow can we best combine machine\nlearning/artiﬁcial intelligence analysis\nof\nomics\ndata\nwith\nmechanistic,\nstructure-based\nmodeling\nof\ncell\nsystems?\nHow can we derive a detailed and\nmechanistic\nunderstanding\nof\ninteractions of pathologically changed\ncells with multiple cell types in tissue?\nCan we develop drug targets that\naccount\nfor\nthe\nwider\nbiological\nnetwork context?\nCan we manage cancer like a chronic\ndisease by controlling cell states of\ncancer, immune, and other host cells?\n",
        "26. Bergen, V. et al. (2020) Generalizing RNA velocity to transient cell\nstates through dynamical modeling. Nat. Biotechnol. 38,\n1408–1414\n27. Bergen, V. et al. (2021) RNA velocity—current challenges and fu-\nture perspectives. Mol. Syst. Biol. 17, e10282\n28. Qiu, Q. et al. (2020) Massively parallel and time-resolved RNA\nsequencing in single cells with scNT-seq. Nat. Methods 17,\n991–1001\n29. Battich, N. et al. (2020) Sequencing metabolically labeled tran-\nscripts in single cells reveals mRNA turnover strategies. Science\n367, 1151–1156\n30. Lange, M. et al. (2022) CellRank for directed single-cell fate\nmapping. Nat. Methods 19, 159–170\n31. Santos, R. et al. (2017) A comprehensive map of molecular drug\ntargets. Nat. Rev. Drug Discov. 16, 19–34\n32. Kolch, W. et al. (2015) The dynamic control of signal transduction\nnetworks in cancer cells. Nat. Rev. Cancer 15, 515–527\n33. Davis, T.L. and Rebay, I. (2017) Master regulators in development:\nviews from the Drosophila retinal determination and mammalian\npluripotency gene networks. Dev. Biol. 421, 93–107\n34. Cutiongco, M.F.A. et al. (2020) Predicting gene expression using\nmorphological cell responses to nanotopography. Nat. Commun.\n11, 1384\n35. Way, G.P. et al. (2022) Morphology and gene expression proﬁling\nprovide complementary information for mapping cell state. Cell\nSyst. 13, 911–923\n36. Haghighi, M. et al. (2022) High-dimensional gene expression and\nmorphology proﬁles of cells across 28,000 genetic and chemical\nperturbations. Nat. Methods 19, 1550–1557\n37. Stein, C.M. et al. (2021) Single-cell omics: overview, analysis, and\napplication in biomedical science. J. Cell. Biochem. 122,\n1571–1578\n38. Nam, A.S. et al. (2021) Integrating genetic and non-genetic de-\nterminants of cancer evolution by single-cell multi-omics. Nat.\nRev. Genet. 22, 3–18\n39. Wang, N. et al. (2021) Spatial transcriptomics and proteomics\ntechnologies for deconvoluting the tumor microenvironment.\nBiotechnol. J. 16, 2100041\n40. Longo, S.K. et al. (2021) Integrating single-cell and spatial tran-\nscriptomics to elucidate intercellular tissue dynamics. Nat. Rev.\nGenet. 22, 627–644\n41. Rukhlenko, O.S. et al. (2022) Control of cell state transitions. Nature\n609, 975–985\n42. Kholodenko, B.N. et al. (2002) Untangling the wires: a strategy to\ntrace functional interactions in signaling and gene networks.\nProc. Natl. Acad. Sci. 99, 12841\n43. Molinelli, E.J. et al. (2013) Perturbation biology: inferring signaling\nnetworks in cellular systems. PLoS Comput. Biol. 9, e1003290\n44. Marbach, D. et al. (2012) Wisdom of crowds for robust gene\nnetwork inference. Nat. Methods 9, 796–804\n45. Moerman, T. et al. (2019) GRNBoost2 and Arboreto: efﬁcient and\nscalable inference of gene regulatory networks. Bioinformatics 35,\n2159–2161\n46. Hillerton, T. et al. (2022) Fast and accurate gene regulatory network\ninference by normalized least squares regression. Bioinformatics\n38, 2263–2268\n47. Balsalobre, A. and Drouin, J. (2022) Pioneer factors as master\nregulators of the epigenome and cell fate. Nat. Rev. Mol. Cell\nBiol. 23, 449–464\n48. Sáez, M. et al. (2022) Dynamical landscapes of cell fate decisions.\nInterface Focus 12, 20220002\n49. Moore, L. et al. (2020) The mutational landscape of normal\nhuman endometrial epithelium. Nature 580, 640–646\n50. Ganz, J. et al. (2022) Rates and patterns of clonal oncogenic mu-\ntations in the normal human brain. Cancer Discov. 12, 172–185\n51. Fiala, C. and Diamandis, E.P. (2020) Mutations in normal tissues—\nsome diagnostic and clinical implications. BMC Med. 18, 283\n52. Yokoyama, A. et al. (2019) Age-related remodelling of oesopha-\ngeal epithelia by mutated cancer drivers. Nature 565, 312–317\n53. Lebedev, T.D. et al. (2019) Two receptors, two isoforms, two cancers:\ncomprehensive analysis of KIT and TrkA expression in neuroblastoma\nand acute myeloid leukemia. Front. Oncol. 9, 1046\n54. Tripathi, A. et al. (2021) Tumor reversion: a dream or a reality.\nBiomark. Res. 9, 31\n55. Telerman, A. and Amson, R. (2009) The molecular programme of\ntumour reversion: the steps beyond malignant transformation.\nNat. Rev. Cancer 9, 206–216\n56. Tang, Y. et al. (2021) Induced lineage promiscuity undermines\nthe efﬁciency of all-trans-retinoid-acid-induced differentiation of\nacute myeloid leukemia. iScience 24, 102410\n57. Stubbins, R.J. and Karsan, A. (2021) Differentiation therapy for\nmyeloid malignancies: beyond cytotoxicity. Blood Cancer J. 11,\n193\n58. Shin, D. and Cho, K.-H. (2023) Critical transition and reversion of\ntumorigenesis. Exp. Mol. Med. Published online April 3, 2023.\nhttps://doi.org/10.1038/s12276-023-00969-3 Published online\nApril 3, 2023\n59. Miguel, A.S. and Eva, B. (2021) History of acute promyelocytic\nleukemia. Clin. Hematol. Int. 3, 142–152\n60. Masetti, R. et al. (2012) Retinoids in pediatric onco-hematology:\nthe model of acute promyelocytic leukemia and neuroblastoma.\nAdv. Ther. 29, 747–762\n61. Kobayashi, K. et al. (2018) Controlling cell fate speciﬁcation sys-\ntem by key genes determined from network structure. iScience\n4, 281–293\n62. Attwood, M.M. et al. (2021) Trends in kinase drug discovery:\ntargets, indications and inhibitor design. Nat. Rev. Drug Discov.\n20, 839–861\n63. Waddington, C.H. (1940) Organisers and Genes, The University\nPress\n64. Lill, D. et al. (2019) Mapping connections in signaling networks\nwith ambiguous modularity. NPJ Syst. Biol. Appl. 5, 19\n65. Sarmah, D. et al. (2022) Network inference from perturbation\ntime course data. NPJ Syst. Biol. Appl. 8, 42\n66. Mekedem, M. et al. (2021) Application of modular response anal-\nysis to medium- to large-size biological systems. PLoS Comput.\nBiol. 18, e1009312\n67. Kholodenko, B.N. and Sontag, E.D. (2002) Determination of\nfunctional network structure from local parameter dependence\ndata. arXiv Published online May 2, 2002. https://doi.org/10.\n48550/arXiv.physics/0205003\n68. Kholodenko, B.N. et al. (1997) Quantiﬁcation of information\ntransfer via cellular signal transduction pathways. FEBS Lett.\n414, 430–434\n69. Bastiaens, P. et al. (2015) Silence on the relevant literature and\nerrors in implementation. Nat. Biotechnol. 33, 336–339\n70. Kanehisa, M. (2019) Toward understanding the origin and evolu-\ntion of cellular organisms. Protein Sci. 28, 1947–1951\n71. Szklarczyk, D. et al. (2021) The STRING database in 2021: cus-\ntomizable protein–protein networks, and functional characteriza-\ntion of user-uploaded gene/measurement sets. Nucleic Acids\nRes. 49, D605–D612\n72. Gillespie, M. et al. (2022) The reactome pathway knowledgebase\n2022. Nucleic Acids Res. 50, D687–D692\n73. Oller-Moreno, S. et al. (2021) Algorithmic advances in machine learning\nfor single-cell expression analysis. Curr. Opin. Syst. Biol. 25, 27–33\nTrends in Cell Biology\nTrends in Cell Biology, November 2023, Vol. 33, No. 11\n923\n"
      ],
      "sha256": "c0bc8e219984e7d5faedac4e35c42eb32e7266a4e32aa342680743d9350432b6"
    }
  ],
  "steps": [
    {
      "id": "question",
      "title": "What controls cell fate decisions?",
      "kind": "Question",
      "summary": "Connect molecular changes to interventions that can redirect a cell state.",
      "detail": "The authors ask how cell-wide molecular measurements can reveal the smaller control network governing transitions, and how targeted perturbations can steer those transitions.",
      "output": "A workflow linking omics, causal network inference and experimental validation.",
      "refs": [
        {
          "doc": "main",
          "page": 1,
          "label": "Abstract & concept"
        },
        {
          "doc": "review",
          "page": 1,
          "label": "Motivation"
        }
      ],
      "status": "Research question",
      "sourceRole": "described"
    },
    {
      "id": "system",
      "title": "Define the experimental states",
      "kind": "Context",
      "summary": "Compare differentiation and proliferation in isogenic SH-SY5Y cells.",
      "detail": "TrkA-expressing cells stimulated with NGF and TrkB-expressing cells stimulated with BDNF activate similar pathways but favour different phenotypes. Unstimulated cells provide a ground-state context. Differentiated cells can still proliferate.",
      "output": "Defined conditions, molecular measurements and phenotypic reference states.",
      "refs": [
        {
          "doc": "main",
          "page": 2,
          "label": "Experimental system · Fig. 1"
        },
        {
          "doc": "main",
          "page": 17,
          "label": "Cell culture & imaging"
        }
      ],
      "status": "Experimental design",
      "sourceRole": "experimental_used"
    },
    {
      "id": "measure",
      "title": "Measure and normalize molecular features",
      "kind": "Data",
      "summary": "Use RPPA, receptor western blots and independent phenotypic imaging.",
      "detail": "A custom RPPA uses 115 validated antibodies. RPPA and western blot analytes are normalized to GAPDH and then to unstimulated, inhibitor-free controls. Signalling is sampled at 10 and 45 minutes. Morphological differentiation is assessed at 72 hours.",
      "output": "Dimensionless feature vectors and independent phenotype readouts.",
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "Experimental datasets"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "Computational methods"
        },
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA & imaging"
        }
      ],
      "status": "Measured",
      "sourceRole": "experimental_used"
    },
    {
      "id": "classify",
      "title": "Separate the cell states",
      "kind": "Method",
      "summary": "Build a maximum-margin hyperplane in the original molecular dataspace.",
      "detail": "Ward hierarchical clustering and K-means identify state groups. A linear-kernel SVM separates them. PCA is used for visualization, while classification, STV and DPD calculations remain in the original feature space.",
      "output": "A separating hyperplane with normal n and offset h.",
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "State separation"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "Clustering & Eq. 1"
        }
      ],
      "status": "Method",
      "sourceRole": "described"
    },
    {
      "id": "stv",
      "title": "Rank the state-changing features",
      "kind": "Method",
      "summary": "Connect state centroids with a unit-length state transition vector.",
      "detail": "The STV joins the differentiation and proliferation centroids. Absolute component magnitudes rank analytes. High-ranking features and selected immediate effectors define core modules. JNK is additionally included using earlier biological evidence.",
      "output": "A ranked molecular feature list and a core-network candidate set.",
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "Building the STV"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "Eq. 2"
        }
      ],
      "status": "Method",
      "sourceRole": "author_derived"
    },
    {
      "id": "dpd",
      "title": "Quantify state changes",
      "kind": "Measurement",
      "summary": "Use a signed distance along the STV as the dynamic phenotype descriptor.",
      "detail": "Remove core-network analytes and recalculate in the reduced dataspace. For the RPPA example this reduces 115 dimensions to 70. DPD S measures distance to the separating plane along the STV. In the chosen TrkA/B convention, positive S denotes the proliferation side and negative S the differentiation side.",
      "output": "DPD values and perturbation-induced changes ΔS.",
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Dynamic phenotype descriptor"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "Eqs. 3–8"
        },
        {
          "doc": "main",
          "page": 13,
          "label": "Eqs. 9–11"
        }
      ],
      "status": "Method",
      "sourceRole": "author_derived"
    },
    {
      "id": "perturb",
      "title": "Perturb the core network",
      "kind": "Experiment",
      "summary": "Apply kinase inhibitors and measure propagated network responses.",
      "detail": "Drug interventions and the changes in module activities provide global response coefficients. Signalling responses are measured around peak and steady-state time points. The DPD is assessed after 45 minutes. Drug specificity and indirect effects are part of the interpretation.",
      "output": "A global response matrix for network reconstruction.",
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Perturbations & responses"
        },
        {
          "doc": "main",
          "page": 14,
          "label": "Eqs. 22–23"
        },
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors"
        }
      ],
      "status": "Measured",
      "sourceRole": "experimental_used"
    },
    {
      "id": "bmra",
      "title": "Infer a causal core network",
      "kind": "Model",
      "summary": "Use Bayesian modular response analysis to infer directed connections.",
      "detail": "BMRA combines a prior topology, perturbation data and MRA equations. Posterior distributions describe edge existence and connection strengths. TrkA and TrkB share core nodes but differ in wiring and strengths. DPD is included as an output module linking signalling to phenotype.",
      "output": "Signed, weighted connections with uncertainty and phenotype links.",
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Core network reconstruction"
        },
        {
          "doc": "main",
          "page": 13,
          "label": "Eqs. 12–18"
        },
        {
          "doc": "main",
          "page": 14,
          "label": "Eqs. 19–23"
        }
      ],
      "status": "Inferred",
      "sourceRole": "author_derived"
    },
    {
      "id": "ode",
      "title": "Construct and validate the dynamic model",
      "kind": "Model",
      "summary": "Turn inferred connections into a nonlinear model of signalling and DPD.",
      "detail": "Receptor ligand binding, dimerization, phosphorylation and trafficking are mechanistic. Downstream modules use Michaelis–Menten kinetics and regulatory multipliers. The reported TrkA/B model contains 82 species and 405 reactions. Training uses receptor time courses and 10-minute RPPA, with 45-minute RPPA used for validation.",
      "output": "Time-dependent predictions constrained by BMRA connection intervals.",
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Nonlinear model"
        },
        {
          "doc": "main",
          "page": 15,
          "label": "Parameter fitting & simulations"
        },
        {
          "doc": "main",
          "page": 16,
          "label": "BioNetGen / CVODE"
        }
      ],
      "status": "Modelled",
      "sourceRole": "described"
    },
    {
      "id": "landscape",
      "title": "Model movement through the landscape",
      "kind": "Model",
      "summary": "Combine signalling drive and a restoring force to calculate S(t).",
      "detail": "The DPD equation combines a driving force from core pathways with a restoring gradient force. Their combination generates the evolving landscape W. Three stable reference states are represented by a piecewise restoring potential in this example.",
      "output": "Predicted DPD trajectories and responses to intervention.",
      "refs": [
        {
          "doc": "main",
          "page": 5,
          "label": "Waddington landscape"
        },
        {
          "doc": "main",
          "page": 15,
          "label": "Eqs. 25–31"
        }
      ],
      "status": "Modelled",
      "sourceRole": "modeled"
    },
    {
      "id": "validate",
      "title": "Test the predicted phenotype changes",
      "kind": "Validation",
      "summary": "Compare predictions with cell imaging and a targeted AKT intervention.",
      "detail": "Imaging supports multiple predicted inhibitor responses. Constitutively active myristoylated AKT shifts TrkA cells towards proliferation. The authors report a mismatch for MEK inhibition in TrkB cells near an abrupt transition, which must remain visible alongside supported predictions.",
      "output": "Experimental support with a documented prediction discrepancy.",
      "refs": [
        {
          "doc": "main",
          "page": 6,
          "label": "Validation & MEK discrepancy"
        },
        {
          "doc": "main",
          "page": 7,
          "label": "Fig. 5"
        },
        {
          "doc": "main",
          "page": 17,
          "label": "Imaging protocol"
        }
      ],
      "status": "Experimentally tested",
      "sourceRole": "experimental_used"
    },
    {
      "id": "synergy",
      "title": "Identify selective drug combinations",
      "kind": "Result",
      "summary": "Combine gefitinib and trametinib to induce TrkB-cell differentiation.",
      "detail": "The model predicts synergy of ERBB and MEK inhibition. The combination is tested by imaging, FAK phosphorylation and independent MS phosphoproteomics. The reported Bliss scores differ by readout and must retain their context.",
      "output": "Evidence for a context-specific combination effect.",
      "refs": [
        {
          "doc": "main",
          "page": 8,
          "label": "Fig. 6 & combination result"
        },
        {
          "doc": "main",
          "page": 17,
          "label": "Imaging Bliss score"
        },
        {
          "doc": "supp",
          "page": 2,
          "label": "MS confirmation"
        },
        {
          "doc": "supp",
          "page": 7,
          "label": "MS Bliss score"
        }
      ],
      "status": "Experimentally tested",
      "sourceRole": "experimental_used"
    },
    {
      "id": "scale",
      "title": "Test scalability with unbiased phosphoproteomics",
      "kind": "Validation",
      "summary": "Repeat the analysis in a dataspace of roughly 5,000 phosphosites.",
      "detail": "MS data recover similar core components and the combination effect. Kinase enrichment flags additional candidates. p38 inhibition does not change differentiation, and the supplement discusses motif overlap as a possible source of a misleading enrichment signal.",
      "output": "Cross-assay support and a documented candidate-selection limitation.",
      "refs": [
        {
          "doc": "supp",
          "page": 1,
          "label": "MS & kinase enrichment"
        },
        {
          "doc": "supp",
          "page": 2,
          "label": "MS DPD and synergy"
        },
        {
          "doc": "main",
          "page": 34,
          "label": "Extended Data Fig. 15"
        }
      ],
      "status": "Measured & analysed",
      "sourceRole": "experimental_used"
    },
    {
      "id": "melanoma",
      "title": "Extend to RAF-resistant melanoma",
      "kind": "Application",
      "summary": "Analyse proliferation and apoptosis in SKMEL-133 cells.",
      "detail": "A published RPPA dataset covers 238 proteins and 89 perturbations. cSTAR reconstructs a context-specific core network, explores MYC inclusion, and predicts synergistic drug combinations. Single-drug data train the model and combination data form the validation set.",
      "output": "A melanoma-specific model with predicted combination responses.",
      "refs": [
        {
          "doc": "main",
          "page": 8,
          "label": "Melanoma application"
        },
        {
          "doc": "main",
          "page": 9,
          "label": "Fig. 7"
        },
        {
          "doc": "main",
          "page": 16,
          "label": "Model construction"
        }
      ],
      "status": "Reanalysis & prediction",
      "sourceRole": "reused_dataset"
    },
    {
      "id": "emt",
      "title": "Analyse epithelial–mesenchymal transitions",
      "kind": "Application",
      "summary": "Compare five cell models and derive context-dependent DPD responses.",
      "detail": "scRNA-seq from A549, DU145, MCF7 and OVCA420 and mass cytometry from Py2T are analysed. DPD is normalized to epithelial 0 and TGFβ-induced mesenchymal 1. Twelve kinase networks use approximated transcription-derived responses. The supplement explicitly treats these networks as hypotheses awaiting detailed validation.",
      "output": "Cross-context phenotype comparison and exploratory network hypotheses.",
      "refs": [
        {
          "doc": "main",
          "page": 10,
          "label": "EMT application"
        },
        {
          "doc": "supp",
          "page": 2,
          "label": "Five models"
        },
        {
          "doc": "supp",
          "page": 4,
          "label": "Timing & inference limits"
        },
        {
          "doc": "supp",
          "page": 6,
          "label": "Network validation status"
        }
      ],
      "status": "Hypothesis-generating",
      "sourceRole": "hypothesis"
    },
    {
      "id": "noise",
      "title": "Assess uncertainty and robustness",
      "kind": "Validation",
      "summary": "Test classifier stability and describe stochastic cell-state variation.",
      "detail": "The supplement tests added noise using repeated cross-validation and independent held-out scRNA-seq samples. It also extends DPD dynamics with a Wiener process. Shallow landscape minima yield broader state distributions. Stability of classification does not establish causal validity of every inferred edge.",
      "output": "Robustness checks, noise model and limits of interpretation.",
      "refs": [
        {
          "doc": "supp",
          "page": 10,
          "label": "Stochastic dynamics"
        },
        {
          "doc": "supp",
          "page": 11,
          "label": "Noise tests"
        },
        {
          "doc": "supp",
          "page": 12,
          "label": "Cross-validation"
        },
        {
          "doc": "supp",
          "page": 13,
          "label": "STV ranking"
        }
      ],
      "status": "Sensitivity analysis",
      "sourceRole": "modeled"
    },
    {
      "id": "outlook",
      "title": "Explore reversal of pathological states",
      "kind": "Outlook",
      "summary": "Use causal control networks to investigate routes towards physiological states.",
      "detail": "The 2023 opinion discusses targeted inhibition, activation and network-mediated interventions, including siRNA and PROTACs. It frames digital cell twins and tumour reversion as a research direction, with tissue interactions and personalized mechanistic models among the open questions.",
      "output": "A broader research programme and open questions for future work.",
      "refs": [
        {
          "doc": "review",
          "page": 7,
          "label": "Box 2"
        },
        {
          "doc": "review",
          "page": 9,
          "label": "Oncogenic transformation"
        },
        {
          "doc": "review",
          "page": 10,
          "label": "Outlook & open questions"
        }
      ],
      "status": "Opinion & future work",
      "sourceRole": "hypothesis"
    }
  ],
  "objects": [
    {
      "id": "shsy5y",
      "title": "SH-SY5Y",
      "kind": "Cell model",
      "summary": "Human neuroblastoma model for contrasting cell fates.",
      "detail": "Isogenic derivatives stably express TrkA or TrkB. The cell line is STR-validated; these experiments use the context described in Methods.",
      "steps": [
        "system",
        "measure",
        "classify",
        "stv",
        "dpd",
        "perturb",
        "bmra",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 2,
          "label": "Experimental system",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "dpd-score",
      "title": "DPD score · S",
      "kind": "Measurement",
      "summary": "Signed distance to a state-separating hyperplane along the STV.",
      "detail": "In the TrkA/B orientation S > 0 is the proliferation side, S < 0 is the differentiation side. It is not a universal probability or a direct proliferation-rate measurement. Core-network analytes are removed before calculation.",
      "steps": [
        "dpd",
        "perturb",
        "bmra",
        "landscape",
        "validate",
        "synergy",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Eq. 8",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "trka",
      "title": "TrkA / NTRK1",
      "kind": "Protein / pathway",
      "summary": "NGF-responsive receptor in the differentiation model.",
      "detail": "TrkA expression vectors and stimulation protocols are specified in Methods.",
      "steps": [
        "system",
        "stv",
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "trkb",
      "title": "TrkB / NTRK2",
      "kind": "Protein / pathway",
      "summary": "BDNF-responsive receptor in the proliferation model.",
      "detail": "TrkB and ERBB signalling form positive feedback circuitry in the inferred network.",
      "steps": [
        "system",
        "stv",
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "ngf",
      "title": "NGF",
      "kind": "Protein / pathway",
      "summary": "Cognate ligand used to stimulate TrkA cells.",
      "detail": "Used at 100 ng ml⁻¹ in the SH-SY5Y experiment.",
      "steps": [
        "system",
        "measure",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "bdnf",
      "title": "BDNF",
      "kind": "Protein / pathway",
      "summary": "Cognate ligand used to stimulate TrkB cells.",
      "detail": "Used at 100 ng ml⁻¹ in the SH-SY5Y experiment.",
      "steps": [
        "system",
        "measure",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rppa",
      "title": "RPPA phosphoproteomics",
      "kind": "Data",
      "summary": "Targeted molecular measurements with 115 validated antibodies.",
      "detail": "Phosphorylation sites and protein abundances characterize signalling states. Core analytes are excluded before the reduced-space DPD calculation.",
      "steps": [
        "measure",
        "classify",
        "stv",
        "dpd",
        "perturb",
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Reverse phase protein array",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "stv-vector",
      "title": "State transition vector · s",
      "kind": "Measurement",
      "summary": "Unit vector connecting the centroids of two state clouds.",
      "detail": "Absolute components rank molecular features. The authors also discuss using a hyperplane normal as an alternative STV convention. This ranking alone does not determine the effect of an intervention.",
      "steps": [
        "stv",
        "dpd",
        "scale",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 1,
          "label": "STV definition and workflow",
          "role": "author_derived"
        },
        {
          "doc": "main",
          "page": 3,
          "label": "Building a state transition vector",
          "role": "author_derived"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "STV calculation and equations",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "eq-8",
      "title": "Eq. 8 · Dynamic phenotype descriptor",
      "kind": "Equation",
      "summary": "S = (h − (x_A,n)) / (s,n)",
      "detail": "S is the signed DPD; preserve the normal/STV orientation specified by the authors.",
      "steps": [
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 8",
          "role": "described"
        }
      ],
      "formula": "S = (h − (x_A,n)) / (s,n)",
      "equation": "8",
      "image": "assets/equations/main-8.png",
      "symbols": "S is the signed DPD; preserve the normal/STV orientation specified by the authors.",
      "sourceRole": "described"
    },
    {
      "id": "eq-2",
      "title": "Eq. 2 · Unit state transition vector",
      "kind": "Equation",
      "summary": "s = AB / |AB|",
      "detail": "A and B are the centroids of two state clouds; s has unit length.",
      "steps": [
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 2",
          "role": "described"
        }
      ],
      "formula": "s = AB / |AB|",
      "equation": "2",
      "image": "assets/equations/main-2.png",
      "symbols": "A and B are the centroids of two state clouds; s has unit length.",
      "sourceRole": "described"
    },
    {
      "id": "trka-cells",
      "title": "SH-SY5Y–TrkA",
      "kind": "Cell model",
      "summary": "NGF-stimulated cells favour neuronal differentiation.",
      "detail": "Differentiated cells can continue proliferating more slowly. This phenotype must not be equated with complete cessation of proliferation.",
      "steps": [
        "system",
        "dpd",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 2,
          "label": "TrkA phenotype",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "trkb-cells",
      "title": "SH-SY5Y–TrkB",
      "kind": "Cell model",
      "summary": "BDNF-stimulated cells favour proliferation.",
      "detail": "The TrkB context has more positive feedback and sustained signalling than TrkA in the inferred networks.",
      "steps": [
        "system",
        "dpd",
        "bmra",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "TrkB network",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "skmel",
      "title": "SKMEL-133",
      "kind": "Cell model",
      "summary": "RAF inhibitor-resistant melanoma model.",
      "detail": "A reanalysed RPPA dataset measures 238 proteins under 89 perturbations. State comparisons are proliferation versus combination-induced apoptosis.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 8,
          "label": "RAF-resistant melanoma",
          "role": "reused_dataset"
        }
      ],
      "sourceRole": "reused_dataset"
    },
    {
      "id": "a549",
      "title": "A549",
      "kind": "Cell model",
      "summary": "One of four human cell lines in the EMT scRNA-seq analysis.",
      "detail": "Analysed under TGFβ, EGF and TNFα stimulation. The response to a kinase inhibitor depends on the ligand and cellular context.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "EMT datasets",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "du145",
      "title": "DU145",
      "kind": "Cell model",
      "summary": "EMT scRNA-seq context with comparatively resistant TGFβ-induced EMT.",
      "detail": "TGFβR and RIPK1 inhibition strongly suppress the TGFβ-induced state in this analysis.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "EMT response patterns",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "mcf7",
      "title": "MCF7",
      "kind": "Cell model",
      "summary": "EMT scRNA-seq context with ligand-dependent network responses.",
      "detail": "The supplement discusses opposing pathway roles in TGFβ-, EGF- and TNFα-stimulated cells.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 5,
          "label": "MCF7 network interpretation",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "ovca",
      "title": "OVCA420",
      "kind": "Cell model",
      "summary": "EMT scRNA-seq context.",
      "detail": "The cross-validation subset is strongly class-imbalanced. Preserve the context when evaluating classifier robustness.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 12,
          "label": "Cross-validation limits",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "py2t",
      "title": "Py2T",
      "kind": "Cell model",
      "summary": "Breast cancer cell model studied by single-cell mass cytometry.",
      "detail": "TGFβ induces EMT; the analysis uses normalized DPD for comparison with scRNA-seq contexts.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "Mass cytometry",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "ms",
      "title": "MS phosphoproteomics",
      "kind": "Data",
      "summary": "Unbiased measurements of about 5,000 phosphosites.",
      "detail": "Sites with localization score above 0.75 enter relative quantitation. The supplement reports three biological replicates with two technical replicates.",
      "steps": [
        "measure",
        "scale",
        "synergy"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 1,
          "label": "MS dataset",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "scrna",
      "title": "Single-cell RNA sequencing",
      "kind": "Data",
      "summary": "Transcriptomic EMT responses in four human cell lines.",
      "detail": "Kinase activities are approximated from downstream transcriptional descriptors before BMRA; this carries limitations beyond direct phosphoprotein measurements.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Transcriptomic response inference",
          "role": "reused_dataset"
        }
      ],
      "sourceRole": "reused_dataset"
    },
    {
      "id": "cytof",
      "title": "Single-cell mass cytometry",
      "kind": "Data",
      "summary": "Phosphoproteomic EMT responses in Py2T cells.",
      "detail": "Seven-day measurements are too late to directly reconstruct early kinase activity responses required for a detailed nonlinear model.",
      "steps": [
        "emt"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 4,
          "label": "Timing limitation",
          "role": "reused_dataset"
        }
      ],
      "sourceRole": "reused_dataset"
    },
    {
      "id": "hyperplane",
      "title": "SVM separating hyperplane",
      "kind": "Measurement",
      "summary": "Maximum-margin boundary between reference cell states.",
      "detail": "Defined by (x,n) = h, with unit normal n. PCA plots visualize the boundary but calculations use the original dataspace.",
      "steps": [
        "classify",
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Eq. 1",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "global",
      "title": "Global response matrix · R",
      "kind": "Measurement",
      "summary": "Measured network-wide responses to perturbations.",
      "detail": "Signalling responses use central fractional differences; the sign-changing DPD uses a one-sided relative difference.",
      "steps": [
        "perturb",
        "bmra",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Eqs. 22–23",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "local",
      "title": "Connection coefficients · rᵢⱼ",
      "kind": "Parameter",
      "summary": "Signed and weighted direct connections between modules.",
      "detail": "Coefficients are normalized Jacobian elements. Their signs quantify local activation or inhibition while other nodes are held fixed in the definition.",
      "steps": [
        "bmra",
        "ode",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Eqs. 13–14",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "adjacency",
      "title": "Adjacency matrix · A",
      "kind": "Parameter",
      "summary": "Binary indicator of network edges in BMRA.",
      "detail": "Aᵢⱼ is one for an existing connection and zero otherwise. BMRA estimates posterior edge probabilities and strengths.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Eq. 18 & priors",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "prior",
      "title": "Prior network topology",
      "kind": "Data",
      "summary": "Existing pathway knowledge used to guide BMRA.",
      "detail": "The prior TrkA/B topology is shared, while inferred posterior networks differ. Prior confidence and perturbation evidence jointly shape the inference.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Prior and posterior networks",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "landscape-w",
      "title": "Waddington potential · W",
      "kind": "Parameter",
      "summary": "Evolving landscape generated by restoring and signalling forces.",
      "detail": "The landscape is constructed from a phenotype coordinate and a mechanistic signalling drive; it is context- and time-dependent.",
      "steps": [
        "landscape",
        "noise",
        "outlook"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Eq. 30",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "potential-u",
      "title": "Restoring potential · U",
      "kind": "Parameter",
      "summary": "Reference potential with three stable states in the TrkA/B example.",
      "detail": "The derivative gives a piecewise restoring force. Minima and slope parameters are fitted for this model.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Eqs. 26–27",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "phenotype",
      "title": "Differentiated-cell fraction",
      "kind": "Measurement",
      "summary": "Cells with neurites longer than two cell-body diameters.",
      "detail": "Scored by imaging 72 hours after treatment, with three biological replicates. This is separate from molecular DPD and viability readouts.",
      "steps": [
        "measure",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Imaging experiments",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "viability",
      "title": "CellTiter-Glo / MTS viability",
      "kind": "Measurement",
      "summary": "Two assays compare proliferation and viability at 72 hours.",
      "detail": "Assays use three biological replicates and normalize results to control. DPD does not necessarily track the proliferation rate.",
      "steps": [
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Proliferation assays",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "10min",
      "title": "10-minute signalling measurement",
      "kind": "Condition",
      "summary": "Near-peak signalling response used for inference and model training.",
      "detail": "Trk receptors and several downstream pathways peak around this time. Dynamic connection strengths can differ at 45 minutes.",
      "steps": [
        "measure",
        "perturb",
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Peak responses",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "45min",
      "title": "45-minute signalling measurement",
      "kind": "Condition",
      "summary": "Steady-state-related measurement and DPD response time.",
      "detail": "The model is validated against 45-minute RPPA data. The signalling model considers receptor internalization during this window.",
      "steps": [
        "measure",
        "dpd",
        "perturb",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Training and validation",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "72h",
      "title": "72-hour imaging endpoint",
      "kind": "Condition",
      "summary": "Morphological differentiation and viability assessment.",
      "detail": "This endpoint is temporally separate from early signalling measurements at 10 and 45 minutes.",
      "steps": [
        "measure",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Imaging & proliferation",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "ligand-dose",
      "title": "NGF / BDNF · 100 ng ml⁻¹",
      "kind": "Condition",
      "summary": "Ligand stimulation for the TrkA/B experiment.",
      "detail": "NGF stimulates TrkA and BDNF stimulates TrkB. Inhibitors are added 30 minutes before ligand stimulation.",
      "steps": [
        "system",
        "measure",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Stimulation protocol",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "emt-norm",
      "title": "Normalized EMT DPD · 0 to 1",
      "kind": "Measurement",
      "summary": "Epithelial reference 0 and TGFβ-induced mesenchymal reference 1.",
      "detail": "This normalization enables comparisons across five cell models and two omics dataspaces. It differs from the signed raw DPD convention.",
      "steps": [
        "emt"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "EMT normalization",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "bliss",
      "title": "Bliss synergy score",
      "kind": "Measurement",
      "summary": "Difference between independent and observed combination effects.",
      "detail": "Imaging reports 51 ± 7%; MS reports an average of 20 ± 2%. Different assays and normalization conventions must stay attached to each number.",
      "steps": [
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Imaging score",
          "role": "author_derived"
        },
        {
          "doc": "supp",
          "page": 7,
          "label": "MS score · 20 ± 2%",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "ci",
      "title": "Combination index · CI",
      "kind": "Measurement",
      "summary": "Loewe-style index for simulated combination effects.",
      "detail": "CI < 1 denotes synergy and CI > 1 antagonism. Reported minimum values are specific to the melanoma simulations and dose-effect plane.",
      "steps": [
        "melanoma",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 10,
          "label": "Predicted combination effects",
          "role": "modeled"
        },
        {
          "doc": "main",
          "page": 16,
          "label": "CI definition and Eq. 32",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "model-size",
      "title": "TrkA/B model · 82 species / 405 reactions",
      "kind": "Model",
      "summary": "Rule-based nonlinear model reported in Methods.",
      "detail": "SBML and BioNetGen model files are referenced in the author repository. This interface currently presents the paper analysis.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Model simulations",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "pride",
      "title": "PRIDE · PXD028943",
      "kind": "Resource",
      "summary": "Public accession for the study mass-spectrometry data.",
      "detail": "The paper lists this identifier in its Data availability statement.",
      "steps": [
        "scale",
        "measure"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Data availability",
          "role": "referenced_resource"
        }
      ],
      "sourceRole": "referenced_resource"
    },
    {
      "id": "geo",
      "title": "GEO · GSE147405",
      "kind": "Resource",
      "summary": "Public scRNA-seq accession used for EMT reanalysis.",
      "detail": "Data for A549, DU145, MCF7 and OVCA420 are referenced here by the authors.",
      "steps": [
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Data availability",
          "role": "referenced_resource"
        }
      ],
      "sourceRole": "referenced_resource"
    },
    {
      "id": "code",
      "title": "cSTAR_Nature repository",
      "kind": "Resource",
      "summary": "Author analysis, network reconstruction and modelling code.",
      "detail": "The Methods reference SBML, BioNetGen files and analysis scripts. Repository contents have not been bundled into this interface.",
      "steps": [
        "classify",
        "dpd",
        "bmra",
        "ode",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Code availability",
          "role": "referenced_resource"
        }
      ],
      "sourceRole": "referenced_resource"
    },
    {
      "id": "missing-tables",
      "title": "Referenced supplementary tables",
      "kind": "Resource",
      "summary": "Referenced numerical workbooks are separate from these three PDFs.",
      "detail": "The supplied supplement is narrative text with equations and figures. It cites the tables but does not contain all underlying tables as downloadable data. Numerical reconstruction requires the separate workbooks and model files.",
      "steps": [
        "measure",
        "stv",
        "bmra",
        "ode",
        "scale",
        "emt"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 1,
          "label": "Referenced phosphoproteomics tables",
          "role": "referenced_resource"
        },
        {
          "doc": "supp",
          "page": 5,
          "label": "Referenced network tables",
          "role": "referenced_resource"
        },
        {
          "doc": "supp",
          "page": 12,
          "label": "Table S15 noise analysis",
          "role": "referenced_resource"
        },
        {
          "doc": "main",
          "page": 18,
          "label": "Data and code availability",
          "role": "referenced_resource"
        }
      ],
      "sourceRole": "referenced_resource"
    },
    {
      "id": "erbb",
      "title": "ERBB module",
      "kind": "Protein / pathway",
      "summary": "Receptor module measured using EGFR and ERBB2 phosphorylation.",
      "detail": "The shared antibody cannot distinguish the two receptors. The module output is the sum of their phosphorylation signals.",
      "steps": [
        "stv",
        "bmra",
        "ode",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "egfr",
      "title": "EGFR",
      "kind": "Protein / pathway",
      "summary": "ERBB-family receptor contributing to the ERBB module.",
      "detail": "Measured together with ERBB2 in the RPPA module output.",
      "steps": [
        "bmra",
        "ode",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "erbb2",
      "title": "ERBB2 / HER2",
      "kind": "Protein / pathway",
      "summary": "ERBB-family receptor included in receptor signalling.",
      "detail": "Receptor dimerization and trafficking contribute to the mechanistic model.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "akt",
      "title": "AKT",
      "kind": "Protein / pathway",
      "summary": "Core kinase module and experimental cell-fate control point.",
      "detail": "Constitutively active myristoylated AKT is used to test a predicted change in TrkA phenotype.",
      "steps": [
        "stv",
        "bmra",
        "ode",
        "validate",
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 6,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "erk",
      "title": "MEK–ERK module",
      "kind": "Protein / pathway",
      "summary": "Core signalling pathway represented as a network module.",
      "detail": "The ERK module includes the three-tier RAF, MEK and ERK pathway in the coarse-grained network description.",
      "steps": [
        "stv",
        "bmra",
        "ode",
        "synergy",
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "jnk",
      "title": "JNK",
      "kind": "Protein / pathway",
      "summary": "Stress kinase included in the neuroblastoma core network.",
      "detail": "Included using earlier evidence on activation dynamics; its phenotype connection differs between TrkA and TrkB.",
      "steps": [
        "stv",
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "s6k",
      "title": "p70S6K",
      "kind": "Protein / pathway",
      "summary": "Core kinase module targeted by LY2584702.",
      "detail": "Its signalling and phenotype roles differ across receptor contexts; feedback to ERK is important in the TrkA model.",
      "steps": [
        "stv",
        "perturb",
        "bmra",
        "ode",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rsk",
      "title": "p90RSK",
      "kind": "Protein / pathway",
      "summary": "ERK-downstream kinase targeted by BI-D1870.",
      "detail": "RSK-to-ERBB feedback is part of the TrkB amplification circuit.",
      "steps": [
        "stv",
        "perturb",
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 4,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rps6",
      "title": "Ribosomal S6 / RPS6",
      "kind": "Protein / pathway",
      "summary": "Phosphorylation readout downstream of RSK and S6K.",
      "detail": "Features among high-ranking phosphoprotein signals in the TrkA/B analysis.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "fak",
      "title": "FAK · pTyr397",
      "kind": "Protein / pathway",
      "summary": "Differentiation-associated marker used in combination validation.",
      "detail": "Gefitinib plus trametinib synergistically induces FAK phosphorylation in the reported experiment.",
      "steps": [
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 8,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "gapdh",
      "title": "GAPDH",
      "kind": "Protein / pathway",
      "summary": "Reference analyte in RPPA and western blot normalization.",
      "detail": "Computational Methods describe normalization to GAPDH followed by comparison to unstimulated control.",
      "steps": [
        "measure"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Molecular context",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "myc",
      "title": "MYC",
      "kind": "Protein / pathway",
      "summary": "Optional module in the melanoma core network.",
      "detail": "Adding MYC changes local mechanistic detail while preserving the reported model predictions.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 9,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "irs",
      "title": "IRS",
      "kind": "Protein / pathway",
      "summary": "Melanoma module with activating and inhibitory phosphorylation sites.",
      "detail": "The detailed model includes IRS synthesis and degradation, and activation via insulin and IGF1 receptors.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "mtor",
      "title": "mTOR",
      "kind": "Protein / pathway",
      "summary": "Melanoma core-network module.",
      "detail": "The model links mTOR and CDK4/6 through positive feedback and predicts strong phenotype effects of mTOR inhibition.",
      "steps": [
        "melanoma",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 10,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "src",
      "title": "SRC",
      "kind": "Protein / pathway",
      "summary": "Melanoma core module with local and indirect phenotype effects.",
      "detail": "The paper distinguishes a direct negative DPD connection from indirect proliferation stimulation through mTOR.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 9,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "cdk",
      "title": "CDK4/6 · cyclin D",
      "kind": "Protein / pathway",
      "summary": "Cell-cycle module detailed in the melanoma model.",
      "detail": "The refined model includes cyclin D synthesis and degradation and activation by binding cyclin D.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "pkc",
      "title": "PKC",
      "kind": "Protein / pathway",
      "summary": "Core pathway with context-dependent phenotype effects.",
      "detail": "The paper reports melanoma connections and the supplement discusses cell- and ligand-specific EMT roles.",
      "steps": [
        "melanoma",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 9,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "igf",
      "title": "Insulin / IGF1 receptors",
      "kind": "Protein / pathway",
      "summary": "Upstream receptors introduced in a refined melanoma model.",
      "detail": "Combined insulin–IGF1R and PI3K–AKT inhibition is predicted to drive the melanoma DPD towards apoptosis.",
      "steps": [
        "melanoma"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "pi3k",
      "title": "PI3K–AKT pathway",
      "kind": "Protein / pathway",
      "summary": "Perturbation axis in melanoma and EMT analyses.",
      "detail": "The role of inhibition depends on the model, phenotype and stimulation context.",
      "steps": [
        "melanoma",
        "emt"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 8,
          "label": "Molecular context",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "trka-dimer",
      "title": "TrkA homodimer",
      "kind": "Complex",
      "summary": "Receptor dimer in the mechanistic ligand-binding model.",
      "detail": "Ligand binding, dimerization and phosphorylation satisfy thermodynamic constraints.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Receptor model",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "trkb-dimer",
      "title": "TrkB homodimer",
      "kind": "Complex",
      "summary": "Receptor dimer in the BDNF-responsive model.",
      "detail": "Internalization and recycling depend on receptor dimer composition.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Receptor model",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "erbb-dimer",
      "title": "ERBB homodimer",
      "kind": "Complex",
      "summary": "ERBB receptor dimer represented in the model.",
      "detail": "A basal dimerization rate is maintained by serum growth factors.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Receptor model",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "trkb-erbb",
      "title": "TrkB–ERBB heterodimer",
      "kind": "Complex",
      "summary": "Heterodimer represented in the mechanistic model.",
      "detail": "Modelled with slower internalization than TrkA and TrkB homodimers, based on the literature cited by the authors.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Receptor model",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "trametinib",
      "title": "Trametinib",
      "kind": "Drug / perturbation",
      "summary": "MEK inhibition",
      "detail": "GSK1120212; used to perturb the ERK pathway and in combination with gefitinib.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "gefitinib",
      "title": "Gefitinib",
      "kind": "Drug / perturbation",
      "summary": "ERBB-module inhibition",
      "detail": "ZD-1839; paired with trametinib for differentiation experiments.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "sp600125",
      "title": "SP600125",
      "kind": "Drug / perturbation",
      "summary": "TrkA / TrkB and JNK inhibition",
      "detail": "The authors explicitly discuss its JNK activity and use JNK-IN-8 to help dissect this effect.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "jnkin8",
      "title": "JNK-IN-8",
      "kind": "Drug / perturbation",
      "summary": "JNK inhibition",
      "detail": "Used to dissect JNK effects without targeting the Trk receptors in this experiment.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "aktiv",
      "title": "AKT inhibitor IV",
      "kind": "Drug / perturbation",
      "summary": "AKT inhibition",
      "detail": "Reagent listed as Merck Millipore 124011.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "ly2584702",
      "title": "LY2584702",
      "kind": "Drug / perturbation",
      "summary": "p70S6K inhibition",
      "detail": "Reagent listed as Selleckchem S7698.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "bid1870",
      "title": "BI-D1870",
      "kind": "Drug / perturbation",
      "summary": "p90RSK inhibition",
      "detail": "Reagent listed as Selleckchem S2843.",
      "steps": [
        "perturb",
        "ode",
        "validate",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Inhibitors and reagents",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "tgfb",
      "title": "TGFβ",
      "kind": "Protein / pathway",
      "summary": "Ligand used to induce a mesenchymal reference state.",
      "detail": "TGFβ-treated reference DPD is normalized to one for cross-model EMT comparisons.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "egf",
      "title": "EGF",
      "kind": "Protein / pathway",
      "summary": "Ligand in the EMT single-cell dataset.",
      "detail": "The phenotype response varies with cell line and kinase inhibition.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "tnf",
      "title": "TNFα",
      "kind": "Protein / pathway",
      "summary": "Ligand in the EMT single-cell dataset.",
      "detail": "Used alongside TGFβ and EGF to study context-dependent EMT networks.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 2,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "ripk1",
      "title": "RIPK1",
      "kind": "Protein / pathway",
      "summary": "Kinase with a prominent inferred EMT role.",
      "detail": "Necrostatin-5 responses and reconstructed kinase networks are discussed in the supplement.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "necro5",
      "title": "Necrostatin-5",
      "kind": "Drug / perturbation",
      "summary": "RIPK1 inhibitor analysed in the EMT dataset.",
      "detail": "It suppresses partial EMT induced by EGF or TNFα and partially reduces TGFβ-induced EMT in the reported analysis.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "tgfbr",
      "title": "TGFβR / SMAD pathway",
      "kind": "Protein / pathway",
      "summary": "Pathway associated with EMT induction.",
      "detail": "Seven-day phospho-SMAD2/3 responses illustrate why late measurements can complicate early-causal interpretation.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 4,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "gsk3",
      "title": "GSK3β",
      "kind": "Protein / pathway",
      "summary": "Kinase with cell- and ligand-dependent EMT roles.",
      "detail": "Inhibition can suppress or promote EMT depending on context.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 4,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "aurora",
      "title": "Aurora-A",
      "kind": "Protein / pathway",
      "summary": "Kinase with context-specific EMT connections.",
      "detail": "Discussed as part of the exploratory twelve-network reconstruction.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 4,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "p38",
      "title": "p38",
      "kind": "Protein / pathway",
      "summary": "Candidate kinase from MS enrichment with negative phenotype validation.",
      "detail": "Inhibition does not change TrkA/B differentiation; overlapping phosphorylation motifs with ERK are discussed as a possible explanation.",
      "steps": [
        "scale"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 1,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "ikk",
      "title": "IKK / NFκB",
      "kind": "Protein / pathway",
      "summary": "Inflammatory signalling axis examined in EMT perturbations.",
      "detail": "IKK inhibitor effects differ across cell lines and stimulating ligands.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "jak",
      "title": "JAK",
      "kind": "Protein / pathway",
      "summary": "Kinase family included in EMT inhibitor comparisons.",
      "detail": "Its inhibition does not markedly suppress EMT in most compared cell lines except Py2T.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rock",
      "title": "ROCK",
      "kind": "Protein / pathway",
      "summary": "Kinase family included in EMT inhibitor comparisons.",
      "detail": "Responses are reported with cellular and ligand context.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rtks",
      "title": "VEGFR / PDGFR / FGFR",
      "kind": "Protein / pathway",
      "summary": "Receptor kinase group discussed in the EMT analysis.",
      "detail": "Multiple-RTK inhibition and inferred crosstalk are examined; the supplement prints VGFR in some passages.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 3,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "kea",
      "title": "Kinase enrichment analysis",
      "kind": "Method",
      "summary": "Maps ranked phosphosites to candidate upstream kinases.",
      "detail": "Enrichment can be ambiguous when kinase substrate motifs overlap.",
      "steps": [
        "scale"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 1,
          "label": "Supplementary analysis",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "tf",
      "title": "Transcriptional activity descriptors",
      "kind": "Data",
      "summary": "Downstream gene sets used to approximate kinase activity.",
      "detail": "The six-step method uses differential expression, transcription-factor enrichment, interactors, kinase substrates and sign consistency.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Kinase activity descriptors",
          "role": "author_derived"
        },
        {
          "doc": "supp",
          "page": 8,
          "label": "Transcription-factor enrichment and steps",
          "role": "author_derived"
        }
      ],
      "sourceRole": "author_derived"
    },
    {
      "id": "noise-sigma",
      "title": "Noise amplitude · σ",
      "kind": "Parameter",
      "summary": "Noise quantity in the stochastic DPD extension.",
      "detail": "The same Greek symbol is used for other quantities elsewhere. Here it multiplies the Wiener increment in Eq. S9.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 10,
          "label": "Supplementary analysis",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "wiener",
      "title": "Wiener process · B",
      "kind": "Parameter",
      "summary": "Random process in the stochastic DPD equation.",
      "detail": "This extension describes single-cell variability and population dynamics.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 10,
          "label": "Supplementary analysis",
          "role": "modeled"
        }
      ],
      "sourceRole": "modeled"
    },
    {
      "id": "fdr",
      "title": "FDR-adjusted p < 0.05",
      "kind": "Condition",
      "summary": "Differential-expression threshold for kinase activity descriptors.",
      "detail": "Wilcoxon rank sum testing is performed with Seurat.",
      "steps": [
        "emt",
        "noise"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 8,
          "label": "Supplementary analysis",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "svm",
      "title": "Linear SVM",
      "kind": "Method",
      "summary": "Maximum-margin cell-state classifier.",
      "detail": "Fitted in the original molecular feature space; its separating normal and offset feed the DPD calculation.",
      "steps": [
        "classify",
        "stv",
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Computational Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "pca",
      "title": "Principal component analysis",
      "kind": "Method",
      "summary": "Low-dimensional visualization of molecular measurements.",
      "detail": "The authors explicitly retain original-dimensional data for classification, STV and DPD calculations.",
      "steps": [
        "classify",
        "stv",
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 3,
          "label": "PCA visualization",
          "role": "described"
        },
        {
          "doc": "main",
          "page": 12,
          "label": "Data clustering and PCA",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "bmra-method",
      "title": "Bayesian modular response analysis",
      "kind": "Method",
      "summary": "Inference of local connections from global perturbation responses.",
      "detail": "MCMC estimates posterior edge probabilities and strengths; reported coefficient estimates use 5,000 high-likelihood networks from 200,000 samples.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Computational Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "bionetgen",
      "title": "BioNetGen / CVODE",
      "kind": "Method",
      "summary": "Rule-based model simulation and ODE integration.",
      "detail": "The paper uses BioNetGen and the SUNDIALS CVODE routine for the reported simulations.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "CVODE / BioNetGen model integration (continued from previous page)",
          "role": "described"
        },
        {
          "doc": "main",
          "page": 15,
          "label": "Dynamic model software",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "pybionetfit",
      "title": "pyBioNetFit",
      "kind": "Method",
      "summary": "Parameter fitting with inequality constraints.",
      "detail": "BMRA confidence intervals constrain model parameters; scatter search and simplex refine the fit.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Computational Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "protac",
      "title": "PROTACs",
      "kind": "Concept / intervention",
      "summary": "Potential intervention modality discussed in the opinion.",
      "detail": "The review describes induced degradation as a route to perturb network components. This is an outlook example.",
      "steps": [
        "outlook"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 2,
          "label": "Opinion and outlook",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "sirna",
      "title": "siRNA perturbations",
      "kind": "Concept / intervention",
      "summary": "Potential modality for perturbing molecular activities.",
      "detail": "The opinion includes siRNA alongside drugs and PROTACs when discussing target validation.",
      "steps": [
        "outlook"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 9,
          "label": "Opinion and outlook",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "atra",
      "title": "ATRA / differentiation therapy",
      "kind": "Concept / intervention",
      "summary": "Example motivating the tumour-reversion discussion.",
      "detail": "The opinion discusses retinoic-acid-based differentiation therapy as background motivation. It is separate from the TrkA/B experiments.",
      "steps": [
        "outlook"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 9,
          "label": "Opinion and outlook",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "digital-twin",
      "title": "Digital cell twin",
      "kind": "Concept / intervention",
      "summary": "Mechanistic model proposed to guide state-changing interventions.",
      "detail": "The opinion frames personalized mechanistic models and tumour reversion as a research programme with open questions.",
      "steps": [
        "outlook"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 10,
          "label": "Opinion and outlook",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "eq-1",
      "title": "Eq. 1 · Separating hyperplane",
      "kind": "Equation",
      "summary": "(x, n) = h",
      "detail": "x is a molecular data vector; n is the unit normal; h is the plane offset.",
      "steps": [
        "classify"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 1",
          "role": "described"
        }
      ],
      "formula": "(x, n) = h",
      "equation": "1",
      "image": "assets/equations/main-1.png",
      "symbols": "x is a molecular data vector; n is the unit normal; h is the plane offset.",
      "sourceRole": "described"
    },
    {
      "id": "eq-3",
      "title": "Eq. 3 · Perturbation vector",
      "kind": "Equation",
      "summary": "P = x_Apert − x_A",
      "detail": "x_A and x_Apert are centroid positions before and after the perturbation.",
      "steps": [
        "dpd",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 3",
          "role": "described"
        }
      ],
      "formula": "P = x_Apert − x_A",
      "equation": "3",
      "image": "assets/equations/main-3.png",
      "symbols": "x_A and x_Apert are centroid positions before and after the perturbation.",
      "sourceRole": "described"
    },
    {
      "id": "eq-4",
      "title": "Eq. 4 · STV-aligned displacement",
      "kind": "Equation",
      "summary": "AA_s = S · s",
      "detail": "A_s is the intersection with the separating hyperplane; the source defines a signed scalar S.",
      "steps": [
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 4",
          "role": "described"
        }
      ],
      "formula": "AA_s = S · s",
      "equation": "4",
      "image": "assets/equations/main-4.png",
      "symbols": "A_s is the intersection with the separating hyperplane; the source defines a signed scalar S.",
      "sourceRole": "described"
    },
    {
      "id": "eq-5",
      "title": "Eq. 5 · Hyperplane intersection",
      "kind": "Equation",
      "summary": "x_As = x_A + S · s",
      "detail": "Relates the original centroid and its intersection along the STV.",
      "steps": [
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 5",
          "role": "described"
        }
      ],
      "formula": "x_As = x_A + S · s",
      "equation": "5",
      "image": "assets/equations/main-5.png",
      "symbols": "Relates the original centroid and its intersection along the STV.",
      "sourceRole": "described"
    },
    {
      "id": "eq-6",
      "title": "Eq. 6 · Intersection constraint",
      "kind": "Equation",
      "summary": "(x_A + S · s, n) = h",
      "detail": "Apply the separating-plane definition at the intersection.",
      "steps": [
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 6",
          "role": "described"
        }
      ],
      "formula": "(x_A + S · s, n) = h",
      "equation": "6",
      "image": "assets/equations/main-6.png",
      "symbols": "Apply the separating-plane definition at the intersection.",
      "sourceRole": "described"
    },
    {
      "id": "eq-7",
      "title": "Eq. 7 · Distance magnitude along the STV",
      "kind": "Equation",
      "summary": "|S| = |(h − (x_A,n)) / (s,n)|",
      "detail": "Distance along s equals the shortest normal distance only when s and n align.",
      "steps": [
        "dpd"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 12,
          "label": "Equation 7",
          "role": "described"
        }
      ],
      "formula": "|S| = |(h − (x_A,n)) / (s,n)|",
      "equation": "7",
      "image": "assets/equations/main-7.png",
      "symbols": "Distance along s equals the shortest normal distance only when s and n align.",
      "sourceRole": "described"
    },
    {
      "id": "eq-9",
      "title": "Eq. 9 · Unperturbed DPD",
      "kind": "Equation",
      "summary": "S = (h − (x_A,n)) / (s,n)",
      "detail": "Before-perturbation value used to derive ΔS.",
      "steps": [
        "dpd",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 9",
          "role": "described"
        }
      ],
      "formula": "S = (h − (x_A,n)) / (s,n)",
      "equation": "9",
      "image": "assets/equations/main-9.png",
      "symbols": "Before-perturbation value used to derive ΔS.",
      "sourceRole": "described"
    },
    {
      "id": "eq-10",
      "title": "Eq. 10 · Perturbed DPD",
      "kind": "Equation",
      "summary": "S_pert = (h − (x_Apert,n)) / (s,n)",
      "detail": "After-perturbation value in the same coordinate system.",
      "steps": [
        "dpd",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 10",
          "role": "described"
        }
      ],
      "formula": "S_pert = (h − (x_Apert,n)) / (s,n)",
      "equation": "10",
      "image": "assets/equations/main-10.png",
      "symbols": "After-perturbation value in the same coordinate system.",
      "sourceRole": "described"
    },
    {
      "id": "eq-11",
      "title": "Eq. 11 · Change in DPD",
      "kind": "Equation",
      "summary": "ΔS = −(P,n) / (s,n)",
      "detail": "P is the perturbation vector; use the same plane and direction conventions.",
      "steps": [
        "dpd",
        "perturb"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 11",
          "role": "described"
        }
      ],
      "formula": "ΔS = −(P,n) / (s,n)",
      "equation": "11",
      "image": "assets/equations/main-11.png",
      "symbols": "P is the perturbation vector; use the same plane and direction conventions.",
      "sourceRole": "described"
    },
    {
      "id": "eq-12",
      "title": "Eq. 12 · Module-output dynamics",
      "kind": "Equation",
      "summary": "dxᵢ/dt = fᵢ(x₁,…,xₙ,p)",
      "detail": "xᵢ is the output of a communicating module; p contains kinetic constants and conditions.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 12",
          "role": "described"
        }
      ],
      "formula": "dxᵢ/dt = fᵢ(x₁,…,xₙ,p)",
      "equation": "12",
      "image": "assets/equations/main-12.png",
      "symbols": "xᵢ is the output of a communicating module; p contains kinetic constants and conditions.",
      "sourceRole": "described"
    },
    {
      "id": "eq-13",
      "title": "Eq. 13 · Local connection definition",
      "kind": "Equation",
      "summary": "rᵢⱼ = ∂log xᵢ / ∂log xⱼ",
      "detail": "Other module outputs x_k are held fixed to isolate the direct connection.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 13",
          "role": "described"
        }
      ],
      "formula": "rᵢⱼ = ∂log xᵢ / ∂log xⱼ",
      "equation": "13",
      "image": "assets/equations/main-13.png",
      "symbols": "Other module outputs x_k are held fixed to isolate the direct connection.",
      "sourceRole": "described"
    },
    {
      "id": "eq-14",
      "title": "Eq. 14 · Connections and the Jacobian",
      "kind": "Equation",
      "summary": "Connections and the Jacobian",
      "detail": "Normalized Jacobian expression evaluated at steady state; the source also defines rᵢᵢ = −1.",
      "steps": [
        "bmra",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 14",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "14",
      "image": "assets/equations/main-14.png",
      "symbols": "Normalized Jacobian expression evaluated at steady state; the source also defines rᵢᵢ = −1.",
      "sourceRole": "described"
    },
    {
      "id": "eq-15",
      "title": "Eq. 15 · Global response definition",
      "kind": "Equation",
      "summary": "Rᵢⱼ = d log xᵢ / d log pⱼ",
      "detail": "Total response at steady state following a parameter perturbation.",
      "steps": [
        "perturb",
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 15",
          "role": "described"
        }
      ],
      "formula": "Rᵢⱼ = d log xᵢ / d log pⱼ",
      "equation": "15",
      "image": "assets/equations/main-15.png",
      "symbols": "Total response at steady state following a parameter perturbation.",
      "sourceRole": "described"
    },
    {
      "id": "eq-16",
      "title": "Eq. 16 · Perturbation eligibility conditions",
      "kind": "Equation",
      "summary": "Perturbation eligibility conditions",
      "detail": "Conditions on parameters chosen for reconstructing incoming connections to a module.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 16",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "16",
      "image": "assets/equations/main-16.png",
      "symbols": "Conditions on parameters chosen for reconstructing incoming connections to a module.",
      "sourceRole": "described"
    },
    {
      "id": "eq-17",
      "title": "Eq. 17 · Deterministic MRA equations",
      "kind": "Equation",
      "summary": "Deterministic MRA equations",
      "detail": "Solve the incoming-connection system for each subnetwork under the eligible perturbations.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 17",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "17",
      "image": "assets/equations/main-17.png",
      "symbols": "Solve the incoming-connection system for each subnetwork under the eligible perturbations.",
      "sourceRole": "described"
    },
    {
      "id": "eq-18",
      "title": "Eq. 18 · MRA with edge selection and noise",
      "kind": "Equation",
      "summary": "MRA with edge selection and noise",
      "detail": "Aᵢₖ is adjacency, rᵢₖ is a connection coefficient, and ε is Gaussian error.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 13,
          "label": "Equation 18",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "18",
      "image": "assets/equations/main-18.png",
      "symbols": "Aᵢₖ is adjacency, rᵢₖ is a connection coefficient, and ε is Gaussian error.",
      "sourceRole": "described"
    },
    {
      "id": "eq-19",
      "title": "Eq. 19 · BMRA posterior",
      "kind": "Equation",
      "summary": "BMRA posterior",
      "detail": "Bayesian update for connection strengths, edge indicators and error variance.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 19",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "19",
      "image": "assets/equations/main-19.png",
      "symbols": "Bayesian update for connection strengths, edge indicators and error variance.",
      "sourceRole": "described"
    },
    {
      "id": "eq-20",
      "title": "Eq. 20 · Posterior normalization",
      "kind": "Equation",
      "summary": "Posterior normalization",
      "detail": "Integrates the likelihood and priors over parameters and network structure.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 20",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "20",
      "image": "assets/equations/main-20.png",
      "symbols": "Integrates the likelihood and priors over parameters and network structure.",
      "sourceRole": "described"
    },
    {
      "id": "eq-21",
      "title": "Eq. 21 · BMRA likelihood",
      "kind": "Equation",
      "summary": "BMRA likelihood",
      "detail": "Likelihood derives from MRA equations and a Gaussian model of response errors.",
      "steps": [
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 21",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "21",
      "image": "assets/equations/main-21.png",
      "symbols": "Likelihood derives from MRA equations and a Gaussian model of response errors.",
      "sourceRole": "described"
    },
    {
      "id": "eq-22",
      "title": "Eq. 22 · Central fractional response",
      "kind": "Equation",
      "summary": "Rᵢⱼ = 2(xᵢ¹ − xᵢ⁰) / (xᵢ¹ + xᵢ⁰)",
      "detail": "xᵢ⁰ and xᵢ¹ are module outputs before and after perturbation; result is dimensionless.",
      "steps": [
        "perturb",
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 22",
          "role": "described"
        }
      ],
      "formula": "Rᵢⱼ = 2(xᵢ¹ − xᵢ⁰) / (xᵢ¹ + xᵢ⁰)",
      "equation": "22",
      "image": "assets/equations/main-22.png",
      "symbols": "xᵢ⁰ and xᵢ¹ are module outputs before and after perturbation; result is dimensionless.",
      "sourceRole": "described"
    },
    {
      "id": "eq-23",
      "title": "Eq. 23 · DPD fractional response",
      "kind": "Equation",
      "summary": "R_Sj = (S¹ − S⁰) / S⁰",
      "detail": "A one-sided fractional difference is used because S can change sign.",
      "steps": [
        "perturb",
        "bmra"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 23",
          "role": "described"
        }
      ],
      "formula": "R_Sj = (S¹ − S⁰) / S⁰",
      "equation": "23",
      "image": "assets/equations/main-23.png",
      "symbols": "A one-sided fractional difference is used because S can change sign.",
      "sourceRole": "described"
    },
    {
      "id": "eq-24",
      "title": "Eq. 24 · Regulatory multiplier",
      "kind": "Equation",
      "summary": "Regulatory multiplier",
      "detail": "Active protein Y modifies X through a hyperbolic multiplier with γ and K. γ > 1 activates; γ < 1 inhibits.",
      "steps": [
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 14,
          "label": "Equation 24",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "24",
      "image": "assets/equations/main-24.png",
      "symbols": "Active protein Y modifies X through a hyperbolic multiplier with γ and K. γ > 1 activates; γ < 1 inhibits.",
      "sourceRole": "described"
    },
    {
      "id": "eq-25",
      "title": "Eq. 25 · Signalling driving force",
      "kind": "Equation",
      "summary": "Signalling driving force",
      "detail": "A weighted sum of core pathway outputs; weights depend on BMRA phenotype connections and initial steady-state values.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 25",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "25",
      "image": "assets/equations/main-25.png",
      "symbols": "A weighted sum of core pathway outputs; weights depend on BMRA phenotype connections and initial steady-state values.",
      "sourceRole": "described"
    },
    {
      "id": "eq-26",
      "title": "Eq. 26 · Restoring force",
      "kind": "Equation",
      "summary": "f(S) = −dU/dS",
      "detail": "U is the restoring potential and S the DPD coordinate.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 26",
          "role": "described"
        }
      ],
      "formula": "f(S) = −dU/dS",
      "equation": "26",
      "image": "assets/equations/main-26.png",
      "symbols": "U is the restoring potential and S the DPD coordinate.",
      "sourceRole": "described"
    },
    {
      "id": "eq-27",
      "title": "Eq. 27 · Piecewise restoring force",
      "kind": "Equation",
      "summary": "Piecewise restoring force",
      "detail": "Defines slopes around stable states S₀, S₁ and S₂ and behaviour near basin boundaries.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 27",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "27",
      "image": "assets/equations/main-27.png",
      "symbols": "Defines slopes around stable states S₀, S₁ and S₂ and behaviour near basin boundaries.",
      "sourceRole": "described"
    },
    {
      "id": "eq-28",
      "title": "Eq. 28 · DPD dynamics",
      "kind": "Equation",
      "summary": "dS/dt = f(S) + σ(t)",
      "detail": "σ(t) is the signalling drive in this equation; it differs from the noise amplitude in Eq. S9.",
      "steps": [
        "landscape",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 28",
          "role": "described"
        }
      ],
      "formula": "dS/dt = f(S) + σ(t)",
      "equation": "28",
      "image": "assets/equations/main-28.png",
      "symbols": "σ(t) is the signalling drive in this equation; it differs from the noise amplitude in Eq. S9.",
      "sourceRole": "described"
    },
    {
      "id": "eq-29",
      "title": "Eq. 29 · DPD dynamics with pathway drive",
      "kind": "Equation",
      "summary": "DPD dynamics with pathway drive",
      "detail": "Expands the driving force into individual core-network contributions.",
      "steps": [
        "landscape",
        "ode"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 29",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "29",
      "image": "assets/equations/main-29.png",
      "symbols": "Expands the driving force into individual core-network contributions.",
      "sourceRole": "described"
    },
    {
      "id": "eq-30",
      "title": "Eq. 30 · Evolving Waddington potential",
      "kind": "Equation",
      "summary": "Evolving Waddington potential",
      "detail": "W combines U with the time-dependent signalling term.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 30",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "30",
      "image": "assets/equations/main-30.png",
      "symbols": "W combines U with the time-dependent signalling term.",
      "sourceRole": "described"
    },
    {
      "id": "eq-31",
      "title": "Eq. 31 · Local analytical DPD solution",
      "kind": "Equation",
      "summary": "Local analytical DPD solution",
      "detail": "Near a stable state, a weighted integral of past drive determines S(t); memory time is approximately 1/α.",
      "steps": [
        "landscape"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 15,
          "label": "Equation 31",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "31",
      "image": "assets/equations/main-31.png",
      "symbols": "Near a stable state, a weighted integral of past drive determines S(t); memory time is approximately 1/α.",
      "sourceRole": "described"
    },
    {
      "id": "eq-32",
      "title": "Eq. 32 · Drug combination index",
      "kind": "Equation",
      "summary": "CI = I₁/ICZ₁ + I₂/ICZ₂",
      "detail": "I₁ and I₂ are combination doses giving effect Z; ICZ values are single-drug doses giving the same effect.",
      "steps": [
        "melanoma",
        "synergy"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 16,
          "label": "Equation 32",
          "role": "described"
        }
      ],
      "formula": "CI = I₁/ICZ₁ + I₂/ICZ₂",
      "equation": "32",
      "image": "assets/equations/main-32.png",
      "symbols": "I₁ and I₂ are combination doses giving effect Z; ICZ values are single-drug doses giving the same effect.",
      "sourceRole": "described"
    },
    {
      "id": "eq-33",
      "title": "Eq. 33 · Imaging-derived drug effect",
      "kind": "Equation",
      "summary": "Y = 1 − (P_drug − P_B) / (P_A − P_B)",
      "detail": "P values are differentiated-cell fractions; Y=1 denotes no induced differentiation and Y=0 the TrkA-reference effect.",
      "steps": [
        "synergy",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Equation 33",
          "role": "described"
        }
      ],
      "formula": "Y = 1 − (P_drug − P_B) / (P_A − P_B)",
      "equation": "33",
      "image": "assets/equations/main-33.png",
      "symbols": "P values are differentiated-cell fractions; Y=1 denotes no induced differentiation and Y=0 the TrkA-reference effect.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S1",
      "title": "Eq. S1 · DPD-normalized drug effect",
      "kind": "Equation",
      "summary": "Y = (DPD_drug − DPD_d) / (DPD_p − DPD_d)",
      "detail": "DPD_d and DPD_p are differentiation and proliferation references; Y=1 means no effect.",
      "steps": [
        "synergy"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 6,
          "label": "Equation S1",
          "role": "described"
        }
      ],
      "formula": "Y = (DPD_drug − DPD_d) / (DPD_p − DPD_d)",
      "equation": "S1",
      "image": "assets/equations/supp-S1.png",
      "symbols": "DPD_d and DPD_p are differentiation and proliferation references; Y=1 means no effect.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S2",
      "title": "Eq. S2 · Bliss independence",
      "kind": "Equation",
      "summary": "Y_combⁱⁿᵈ = Y₁ · Y₂",
      "detail": "Independent residual effects multiply under the authors’ effect convention.",
      "steps": [
        "synergy"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Equation S2",
          "role": "described"
        }
      ],
      "formula": "Y_combⁱⁿᵈ = Y₁ · Y₂",
      "equation": "S2",
      "image": "assets/equations/supp-S2.png",
      "symbols": "Independent residual effects multiply under the authors’ effect convention.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S3",
      "title": "Eq. S3 · Half-dose combination reference",
      "kind": "Equation",
      "summary": "Half-dose combination reference",
      "detail": "The paper uses square-root factors to compare half-dose combination effects with the larger single-drug doses.",
      "steps": [
        "synergy"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Equation S3",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S3",
      "image": "assets/equations/supp-S3.png",
      "symbols": "The paper uses square-root factors to compare half-dose combination effects with the larger single-drug doses.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S4",
      "title": "Eq. S4 · MS Bliss synergy score",
      "kind": "Equation",
      "summary": "MS Bliss synergy score",
      "detail": "Independent expected effect minus observed effect, with the half-dose convention in this experiment.",
      "steps": [
        "synergy"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Equation S4",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S4",
      "image": "assets/equations/supp-S4.png",
      "symbols": "Independent expected effect minus observed effect, with the half-dose convention in this experiment.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S5",
      "title": "Eq. S5 · Global response from module activity",
      "kind": "Equation",
      "summary": "Global response from module activity",
      "detail": "Dimensionless response with a representative activity denominator between the pre- and post-perturbation values.",
      "steps": [
        "emt",
        "bmra"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 7,
          "label": "Equation S5",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S5",
      "image": "assets/equations/supp-S5.png",
      "symbols": "Dimensionless response with a representative activity denominator between the pre- and post-perturbation values.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S6",
      "title": "Eq. S6 · Gene-level activity-descriptor response",
      "kind": "Equation",
      "summary": "Gene-level activity-descriptor response",
      "detail": "Preserved as a source image because denominator typography is ambiguous in extracted PDF text; inspect the original before implementation.",
      "steps": [
        "emt"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 8,
          "label": "Equation S6",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S6",
      "image": "assets/equations/supp-S6.png",
      "symbols": "Preserved as a source image because denominator typography is ambiguous in extracted PDF text; inspect the original before implementation.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S7",
      "title": "Eq. S7 · Kinase-level response aggregation",
      "kind": "Equation",
      "summary": "Kinase-level response aggregation",
      "detail": "Average signed gene responses across the final activity-descriptor list.",
      "steps": [
        "emt",
        "bmra"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 8,
          "label": "Equation S7",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S7",
      "image": "assets/equations/supp-S7.png",
      "symbols": "Average signed gene responses across the final activity-descriptor list.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S8",
      "title": "Eq. S8 · Linear network perturbation response",
      "kind": "Equation",
      "summary": "R_I = −r⁻¹ · r_I",
      "detail": "First-order approximation using the inverse local-connection matrix, without a full nonlinear dynamic model.",
      "steps": [
        "emt"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 9,
          "label": "Equation S8",
          "role": "described"
        }
      ],
      "formula": "R_I = −r⁻¹ · r_I",
      "equation": "S8",
      "image": "assets/equations/supp-S8.png",
      "symbols": "First-order approximation using the inverse local-connection matrix, without a full nonlinear dynamic model.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S9",
      "title": "Eq. S9 · Stochastic DPD evolution",
      "kind": "Equation",
      "summary": "Stochastic DPD evolution",
      "detail": "W is the landscape potential, B a Wiener process and σ the noise amplitude.",
      "steps": [
        "noise",
        "landscape"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 10,
          "label": "Equation S9",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S9",
      "image": "assets/equations/supp-S9.png",
      "symbols": "W is the landscape potential, B a Wiener process and σ the noise amplitude.",
      "sourceRole": "described"
    },
    {
      "id": "eq-S10",
      "title": "Eq. S10 · State distribution width",
      "kind": "Equation",
      "summary": "State distribution width",
      "detail": "The width around a local minimum depends on noise amplitude and local curvature; see the original notation.",
      "steps": [
        "noise",
        "landscape"
      ],
      "refs": [
        {
          "doc": "supp",
          "page": 10,
          "label": "Equation S10",
          "role": "described"
        }
      ],
      "formula": null,
      "equation": "S10",
      "image": "assets/equations/supp-S10.png",
      "symbols": "The width around a local minimum depends on noise amplitude and local curvature; see the original notation.",
      "sourceRole": "described"
    },
    {
      "id": "plcg",
      "title": "PLCγ",
      "kind": "Protein / pathway",
      "summary": "One of the main Trk receptor downstream effectors.",
      "detail": "Listed with ERK and AKT in the experimental rationale.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "stat",
      "title": "JAK–STAT",
      "kind": "Protein / pathway",
      "summary": "Signalling axis included in the targeted RPPA panel.",
      "detail": "The panel covers pathway phosphorylation and protein abundance readouts.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "wnt",
      "title": "WNT pathway",
      "kind": "Protein / pathway",
      "summary": "Signalling axis covered by the RPPA panel.",
      "detail": "Individual antibody data are referenced in separate Supplementary Table 1.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "camp",
      "title": "cAMP pathway",
      "kind": "Protein / pathway",
      "summary": "Signalling axis included in the RPPA measurements.",
      "detail": "The published Methods list this among the interrogated pathways.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "cellcycle",
      "title": "CDK1 / cyclins / RB / p53 / p21WAF",
      "kind": "Protein / pathway",
      "summary": "Cell-cycle features listed in the RPPA panel.",
      "detail": "These features help characterize molecular cell states; full antibody measurements require Supplementary Table 1.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "apoptosis",
      "title": "BAX / BCL2 / BCLx / caspase 3",
      "kind": "Protein / pathway",
      "summary": "Apoptosis-associated features in the RPPA panel.",
      "detail": "The article lists these features under apoptosis readouts.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "transcription",
      "title": "MYC / NFκB / JUN",
      "kind": "Protein / pathway",
      "summary": "Transcription-associated proteins measured by RPPA.",
      "detail": "The panel detects selected phosphorylation sites and abundances.",
      "steps": [
        "measure",
        "stv"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "RPPA coverage",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "rpmi",
      "title": "RPMI 1640",
      "kind": "Reagent / condition",
      "summary": "Culture medium for SH-SY5Y cells.",
      "detail": "Supplemented with 10% FBS, 2 mM L-glutamine and 1% penicillin–streptomycin.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "fbs",
      "title": "FBS · 10%",
      "kind": "Reagent / condition",
      "summary": "Culture supplement.",
      "detail": "FBS (serum culture supplement; 10%) is reported in the cell culture Methods. The receptor model also represents basal ERBB dimerization maintained by serum growth factors.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "FBS in cell culture Methods",
          "role": "experimental_used"
        },
        {
          "doc": "main",
          "page": 14,
          "label": "Serum-supported basal ERBB dimerization",
          "role": "modeled"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "glutamine",
      "title": "L-glutamine · 2 mM",
      "kind": "Reagent / condition",
      "summary": "Supplement in the SH-SY5Y culture medium.",
      "detail": "Reported under Generation of isogenic cell lines.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "penstrep",
      "title": "Penicillin–streptomycin · 1%",
      "kind": "Reagent / condition",
      "summary": "Antibiotic culture supplement.",
      "detail": "Used under standard tissue culture conditions with 5% CO₂.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "puromycin",
      "title": "Puromycin · 2 μg ml⁻¹",
      "kind": "Reagent / condition",
      "summary": "Selection of stably transfected receptor-expressing cells.",
      "detail": "Selection starts 48 hours after transfection and continues for two weeks.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "jetprime",
      "title": "JetPrime transfection reagent",
      "kind": "Reagent / condition",
      "summary": "Reagent for introducing the receptor expression constructs.",
      "detail": "Used according to the manufacturer protocol cited in the Methods.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "plx302",
      "title": "pLX302 / NTRK1 and pLX302 / NTRK2",
      "kind": "Reagent / condition",
      "summary": "Expression constructs for the isogenic model.",
      "detail": "Built by Gateway recombination; Trk receptor expression was confirmed by western blot.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "myrakt",
      "title": "Myr–AKT1 construct",
      "kind": "Reagent / condition",
      "summary": "Constitutively active myristoylated AKT intervention.",
      "detail": "Used in the experimental test of a model-predicted phenotype change.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "co2",
      "title": "Culture atmosphere · 5% CO₂",
      "kind": "Reagent / condition",
      "summary": "Condition reported for cell culture.",
      "detail": "The Methods describe regular testing for mycoplasma.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "wb-antibodies",
      "title": "Phospho-Trk / phospho-ERK / phospho-FAK antibodies",
      "kind": "Reagent / condition",
      "summary": "Antibody reagents specified in Methods.",
      "detail": "Phospho-TrkA Tyr674/675 / TrkB Tyr706/707 and phospho-FAK Tyr397 are explicitly listed, along with total-protein and loading controls.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "protease",
      "title": "Protease / phosphatase inhibitor cocktails",
      "kind": "Reagent / condition",
      "summary": "Reagents used during lysate preparation.",
      "detail": "COMPLETE Mini and PhosSTOP are listed for sample preservation.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "superblock",
      "title": "SuperBlock (TBS)",
      "kind": "Reagent / condition",
      "summary": "Blocking buffer for printed protein arrays.",
      "detail": "Primary antibodies are incubated at 1:250 in SuperBlock.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 17,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "fastgreen",
      "title": "Fast-green total-protein stain",
      "kind": "Reagent / condition",
      "summary": "Loading normalization readout for RPPA array slides.",
      "detail": "Reported in the experimental RPPA protocol; computational Methods also describe GAPDH and unstimulated-control normalization.",
      "steps": [
        "system",
        "measure",
        "validate"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Experimental Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "urea",
      "title": "Urea · 8 M",
      "kind": "Reagent / assay",
      "summary": "Initial mass-spectrometry sample preparation reagent.",
      "detail": "Samples are diluted to 2 M urea before digestion.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "tris",
      "title": "Tris-HCl buffer",
      "kind": "Reagent / assay",
      "summary": "Lysis and sample-preparation buffer.",
      "detail": "MS preparation uses 50 mM Tris-HCl at pH 8.0; western blot preparation has a separate buffer.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "dtt",
      "title": "Dithiothreitol · 8 mM",
      "kind": "Reagent / assay",
      "summary": "Reducing reagent for MS sample preparation.",
      "detail": "Samples are incubated for 60 minutes at 30 °C.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "iodo",
      "title": "Iodoacetamide · 20 mM",
      "kind": "Reagent / assay",
      "summary": "MS sample alkylation reagent.",
      "detail": "Incubation for 30 minutes at 30 °C in the dark is reported.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "trypsin",
      "title": "Sequencing Grade Modified Trypsin",
      "kind": "Reagent / assay",
      "summary": "Protease used for peptide digestion.",
      "detail": "Digestion is performed overnight at 37 °C at a 1:100 enzyme-to-protein ratio.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "formic",
      "title": "Formic acid",
      "kind": "Reagent / assay",
      "summary": "Reagent used to terminate digestion and resuspend peptides.",
      "detail": "Digestion is terminated at 1% final concentration; MS resuspension uses 0.1% formic acid.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "tio2",
      "title": "TiO₂ beads",
      "kind": "Reagent / assay",
      "summary": "Phosphopeptide enrichment material.",
      "detail": "Titansphere Phos-Ti beads are used in two enrichment incubations.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "acn",
      "title": "Acetonitrile",
      "kind": "Reagent / assay",
      "summary": "Solvent for phosphopeptide enrichment and elution.",
      "detail": "Enrichment uses 80% acetonitrile; elution uses 50% acetonitrile with ammonium hydroxide.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "tfa",
      "title": "Trifluoroacetic acid",
      "kind": "Reagent / assay",
      "summary": "Reagent in the phosphopeptide enrichment protocol.",
      "detail": "The source specifies 6% during enrichment and 1% during washes.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "dhba",
      "title": "2,5-dihydroxybenzoic acid",
      "kind": "Reagent / assay",
      "summary": "MS enrichment reagent.",
      "detail": "Used at 20 mg ml⁻¹ in the TiO₂ enrichment incubation.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "khp",
      "title": "Monopotassium phosphate · 5 mM",
      "kind": "Reagent / assay",
      "summary": "Reagent in the enrichment incubation.",
      "detail": "Reported with acetonitrile, trifluoroacetic acid and dihydroxybenzoic acid.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "nh4oh",
      "title": "Ammonium hydroxide · 7%",
      "kind": "Reagent / assay",
      "summary": "Elution reagent for phosphopeptides.",
      "detail": "Used with 50% acetonitrile; eluents are then pooled and dried.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "experimental_used"
        }
      ],
      "sourceRole": "experimental_used"
    },
    {
      "id": "maxquant",
      "title": "MaxQuant · 2.0.1.0",
      "kind": "Method",
      "summary": "Software used to search the MS data.",
      "detail": "The Methods specify the reviewed Homo sapiens UniProt Swiss-Prot subset and a 0.01 false-discovery threshold.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "tims",
      "title": "timsTOF Pro / Evosep One",
      "kind": "Method",
      "summary": "Mass-spectrometry and liquid-chromatography instrumentation.",
      "detail": "Data acquisition uses TIMS and PASEF. Replicates were run on another instrument after an instrument breakdown.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "msquality",
      "title": "Phosphosite localization > 0.75",
      "kind": "Method",
      "summary": "Site-selection condition for relative MS quantitation.",
      "detail": "Peptide identifications also use a false-discovery rate of 0.01.",
      "steps": [
        "measure",
        "scale"
      ],
      "refs": [
        {
          "doc": "main",
          "page": 18,
          "label": "Mass spectrometry Methods",
          "role": "described"
        }
      ],
      "sourceRole": "described"
    },
    {
      "id": "pseudotime",
      "title": "Pseudotime",
      "kind": "Method",
      "summary": "Orders transcriptomic profiles along inferred trajectories.",
      "detail": "The opinion discusses directionality, reversibility and mechanistic limits when interpreting this ordering.",
      "steps": [
        "outlook",
        "emt"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 2,
          "label": "Methods discussed in the opinion",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "rna-velocity",
      "title": "RNA velocity",
      "kind": "Method",
      "summary": "Estimates time derivatives of mRNA abundance.",
      "detail": "The review discusses assumptions about splicing kinetics and limits for reconstructing protein signalling.",
      "steps": [
        "outlook",
        "emt"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 3,
          "label": "Methods discussed in the opinion",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "dynamo",
      "title": "Dynamo",
      "kind": "Method",
      "summary": "Transcriptomic vector-field framework discussed in the opinion.",
      "detail": "Uses metabolically labelled single-cell RNA data to infer rates and cell-state trajectories.",
      "steps": [
        "outlook",
        "emt"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 4,
          "label": "Methods discussed in the opinion",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    },
    {
      "id": "multiomics",
      "title": "Multiomics integration",
      "kind": "Method",
      "summary": "Comparison of normalized phenotype responses across data types.",
      "detail": "The opinion discusses combining proteomics, mass cytometry and transcriptomics through normalized DPD.",
      "steps": [
        "outlook",
        "emt"
      ],
      "refs": [
        {
          "doc": "review",
          "page": 6,
          "label": "State transition vectors in multiomics space",
          "role": "discussed"
        },
        {
          "doc": "review",
          "page": 7,
          "label": "Comparison across omics datasets",
          "role": "discussed"
        }
      ],
      "sourceRole": "discussed"
    }
  ],
  "coverage": {
    "equations": 43,
    "documents": 3,
    "pages": 69,
    "notes": [
      "R075: closed-corpus catalog audit. Source-supported entries only; source roles distinguish experimental evidence, reported models, author-derived values and discussion. External search terms are not extracted facts.",
      "The analysis is prepared from the three supplied PDFs and saved for this demonstration.",
      "Supplementary Tables S1–S15, source datasets and executable model files are referenced by the papers and are not included in the supplied PDF package.",
      "Equation images retain the original notation. Eq. S6 requires visual verification before numerical implementation.",
      "The 2023 paper is an opinion. Its tumour-reversion proposals are labelled as outlook.",
      "The twelve transcript-derived EMT networks are labelled as hypotheses, as stated by the supplement.",
      "PDF pages 41–43 of the main article were recovered by OCR. Check the images for checkboxes and numbers. Highlighted paths cover 18 selected passages."
    ]
  },
  "slots": [
    {
      "id": "cell-model",
      "name": "Cell Model",
      "selected": [
        "shsy5y",
        "question"
      ],
      "query": "Find studies of molecular mechanisms and targeted perturbations that redirect cell fate in SH-SY5Y neuroblastoma cells. Compare experimental contexts and validation with the loaded cSTAR study.",
      "results": []
    },
    {
      "id": "dpd-results",
      "name": "DPD score",
      "selected": [
        "dpd-score",
        "dpd"
      ],
      "query": "Find studies using a dynamic phenotype descriptor or comparable quantitative measures that connect molecular perturbations to cell-state transitions. Compare their definitions, data requirements and experimental validation with cSTAR.",
      "results": []
    }
  ]
};
