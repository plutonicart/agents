# Research Agent cSTAR — R085 Web demo

Static browser prototype for demonstrating the workflow and curated evidence collections. No installation, build system, account, API key, Python server or external service is required.

## Demonstration
- The header token budget shows illustrative aggregate usage (48,600 of 100,000 tokens); click the meter for input/output breakdown. Nothing is billed and no live account usage is retrieved. Actual usage and estimated cost must be supplied by the future backend.
- Open Saved searches to see three completed collections (AKT inhibitor IV, TrkB homodimer and BDNF) and two illustrative background jobs. The 72% and 38% fills are static demo values; selecting a demo job opens a simulation notice and does not launch a search.
- Research workflow, object index, editable terms, prompt and exportable search plan.
- Evidence map, verified source targets, figures, original reference pages, and the reference PDFs.
- BDNF source review: Approx. Match is query relevance, independent of Values differ. Both reported values remain visible.
- Analyze opens the completed evidence map. A newly selected PDF can be indexed locally using its native text layer; this is not AI analysis. OCR of new scanned pages is unavailable.
- Find studies opens a reviewable search plan. Search demo records scans the saved examples only. Manual links to publishers, databases and registries open on user request. No automated external database requests are made.
- Browser storage keeps the selections and demo history on the current origin; use the project and request export functions to keep your work.

## Deploy
Extract the contents of the archive to the folder served by GitHub Pages. Keep index.html, .nojekyll, the JavaScript and CSS files, and assets/, sources/ and vendor/ together. Publish that directory as a static site. All app-relative assets work under a repository subpath. No Windows launcher, model adapter, backend code, build command or secret configuration is included.

## Source material
The package retains the supplied reference publications and page images because the evidence viewer demonstrates precise source locations. Copyright notices in the reference papers remain in place. Permission to redistribute the full references and their reproduced pages on a public website has not been verified. Confirm permission before making the deployment public, or publish a version without those materials. The included PDF.js library has its own license in vendor/PDFJS_LICENSE.txt.

The closed-corpus policy and bounded pilot specifications are included. A live API backend is intentionally not included in this web package.

R042: compact unlabeled demo token meter; balanced match button; cache-versioned assets.

R043: unified 32px toolbar controls and centered demo token percentage.

R045: centered wordmark, lighter token fill and equal toolbar gaps.

R046: three equal toolbar groups, baseline-aligned wordmark and removable loaded-file rows. Removing a bundled demo PDF from the current list does not delete the built-in evidence; Restore demo files brings it back.

R047: equal-width Add files/Analyze controls; equal-width Loaded files/Saved searches/token meter; uniform toolbar gaps and centered labels and counts.

R048: subpixel optical centering of Analyze and both count labels; unchanged control dimensions.

R049: optical vertical centering of Research workflow and workflow step count (1.5px upward); header geometry unchanged.

R050: selected flat instrument-toolbar design with line icons, subtle vertical separators, a slimmer centered percentage meter, and the original rounded-rectangle Analyze action. Existing widths, compact 40px desktop header height, and all interactions retained.

R051: two independent workspaces in one interface. Research Agent retains the existing research workflow and three saved collections (plus two demo jobs). Omics Agent has its own files, query, local search history and three curated collections: TrkA/TrkB RPPA–MS, EMT scRNA-seq–CyTOF, and SKMEL-133 Perturbation Biology. The omics repository identifiers (GEO and PRIDE) now appear in the Omics catalog rather than the Research object index; original source references and scientific method objects are preserved. Five source-reported dataset records include passports, source links, findings, uncertainty, linked objects and provisional document-level context Match with auditable criterion weights. Match is not a data quality score or proof of compatibility.
- Each mode can retain its own added files during the browser session. Omics accepts PDF text layers and small text/CSV/TSV/JSON/MD documents for local candidate term/accession indexing only. No raw omics data files were retrieved, no measurement matrices were processed, and no new biological calculations or Claude calls were performed.
- Saved Omics searches and selections are stored separately from Research on the current origin; downloadable JSON exports contain their policy and evidence.
- The one token meter remains illustrative and shared. No API keys, backend, live repository search or account integration are included.

R052: Omics results redesigned as full structured scientific reports rather than a dataset catalog. The workspace provides six selectable search stages, grouped source-linked objects, group filtering and editable prompt; selections and local file indexes are independent of Research Agent. The three curated saved analyses now open a separate two-column results screen, with a consistent section navigator, research question, key conclusion, experimental context, reported findings with exact source links, comparison tables and limitations. The Data & sources tree in the left navigator is collapsed by default; publications have correctly grouped PDF page links and datasets open their original detailed passports and reported repository links. A saved local catalog scan is clearly distinguished from a curated analysis. The active mode button contains the back arrow only in that mode's results view; inactive modes preserve their own current screen, and cSTAR remains in a fixed position. R051's existing scientific records, original PDFs, page images, and Research Agent collections are preserved. No new numeric matrices or live external results were downloaded, no new biological calculations were performed, and no AI account or repository APIs are connected. Token usage is still illustrative.

R053: The Omics workflow now uses the same timeline cards, expand/selection controls and collapsed selected-step/object rails as Research Agent. The independent Omics layout persists resizable side columns, center split and query height. Saved reports use a resizable two-column view with flat section navigation; Data & sources opens the right panel with publications, page links, dataset passports and repository links. The active mode's Back action uses a thin separated arrow segment; the shared token indicator and Research scientific content are unchanged.

R054: Both saved-analysis modes share the compact unframed collection title bar. The title and status use the same typography and spacing; the header minimum height is 24 px rather than 30 px (Research) or 38 px (Omics). The Omics header no longer displays Use query or Export analysis. All source data and report navigation are preserved.

R055: The mode switch has two identical flexible button tracks with a separate centered 1 px divider. Both internal back-arrow segments and their divider lines are offset 2 px to the right.

R056: Omics saved searches use the same Complete styling as Research Agent and include two separately labeled, illustrative background tasks (68% and 34%). Their status and click-through dialogs explicitly identify them as static demo runs; no new scientific results or live search are implied.

R057: The Omics object-type filter now shares the Research filter focus style, removing the external focus ring and shadow while preserving the original field border and native option list.

R058: Research Agent and Omics Agent now share the same 26 px panel headings, 20 px type filters (10 px font, one common viewport-responsive width up to 140 px), counters, header text, Edit prompt button and responsive header rules. The two mode-specific counters and titles remain semantically independent.

R059: Experimental context, Reported findings and comparison blocks use one shared 21% label-column width in side-by-side layouts. The white content starts on the same vertical line; finding text uses the same horizontal padding as table text. The narrow stacked layout is preserved.

R060: Repository scope moved out of the scientific object catalog into the Omics Data sources button beside Edit prompt. Automatic is the default and searches the complete local catalog; Manual restricts the demo catalog to the chosen GEO, PRIDE, Cytobank and Sander Lab records. The author-reported dataset with no assigned repository remains discoverable in Automatic. Selection is persisted independently of tags and prompt; saved scans and exported requests carry a scope snapshot. Previous repository tags migrate to Manual selection. No external connector has been added; the UI explicitly shows Not connected.

R061: The Omics catalog separates Biological entities from Experimental & analytical parameters. Reagents/reference proteins and derived metrics have dedicated groups. Single-cell transcriptomics is the modality; scRNA-seq remains a measurement method. Legacy selected tags are migrated, and generated queries carry group labels to distinguish scientific roles. Repositories remain separate in Data sources. All 73 catalog terms, curated analyses and Research Agent behavior are preserved.

R062: The two Omics catalog sections now use the same enclosed, rounded report-block style and blue header gradient as Reported findings. Data sources and its compact scope badge use explicit centered line heights with optical alignment. No catalog terms, query logic or research data changed.

R063: Optical alignment of the Data sources label corrected by +2px based on the supplied R062 screenshot. The centered Auto badge and overall button geometry are unchanged.

R064: Both agents use the same Data sources catalog with independent Automatic / Manual selection and shared custom source entries. The 17 built-in sources are organized as Publications & literature, Biological & chemical databases, and Omics repositories. Row status labels describe recorded demo provenance, manual links, or planned access, not connectivity. Add a custom public URL, choose its category, and Apply; Cancel discards changes. Custom sources are stored in the browser and included in request snapshots. Select all / Clear all help configure manual scope. Both exported requests contain sourceSelection and sourceInstruction. Research local demo scans filter publication candidates by recorded source provenance; Omics local scans filter by mapped dataset repositories. Unmapped and custom sources cannot produce new local records. Loaded documents and curated reports remain available regardless of scope. The previous preferred-database selector in Research Search plan was removed to prevent contradictory instructions. No live retrieval, API, credentials, or Claude connection is configured.

R065: The modal close controls now use centered SVG icons instead of text glyphs. Data sources buttons use symmetric flex alignment, with the Apply label optically raised 2 px based on the R064 screenshot. Static controls suppress text carets; custom source fields retain normal text editing. Opening Data sources focuses the selected mode and resets its scroll position to the top. No source-selection or scientific behavior changed.

R066: Both Saved searches menus now use separate, optically centered action buttons on the right of each row. Running demo tasks have a red square Stop agent control; stopping freezes the illustrative percentage and switches the task to Stopped. Completed analyses, saved scans and stopped tasks have a trash control. Both actions use the same named warning dialog with Cancel and a red confirmation button. Running tasks cannot be deleted until stopped. Counts, progress/status and active report navigation update immediately; cancellation changes nothing. Demo task states and local deletions persist separately in both agents. Removing a curated analysis hides it from the saved list and analysis entry points without modifying the bundled source documents, original evidence or demo search corpus. There are no live agent processes to terminate in this static build.

R067: Omics workflow cards now expand and collapse on a double-click on their main card surface, matching Research. The workflow DOM remains stable during focus highlighting so the browser can deliver a native double-click. Chevron, quick-add and timeline-circle actions remain independent; expansion is persisted and maintains accessible state.

R068: applied the approved blue Research / lavender Omics toolbar distinction with the same mode switch geometry and a matching bottom accent. The shared token meter and Analyze styles retain their original semantics. A compact Claude account entry point follows the meter in both modes. Its status dialog explicitly identifies the static demo as not connected; opening Claude in a separate tab does not authenticate or connect this application. Live integration requires a backend.

R069: implemented the selected six-module toolbar (navigation, add files, loaded files, analyze, saved searches, token usage/account). The previous between-control dividers are removed while the mode switch keeps its central divider. Both agent modes share the same 32px frames, 28px controls and weighted grid; Research frames use light blue and Omics frames use light lavender. The green Analyze states, saved searches, popovers, inputs and shared Claude status dialog remain unchanged.

R070: merged Add files, Loaded files and Analyze into one uninterrupted toolbar module in both modes. Analyze occupies the right-hand cell with a borderless green fill meeting the outer panel edge; the rest of the group keeps its mode tint. The desktop toolbar height has been reduced exactly 10%, from 40px to 36px, with 28px module frames and 24px controls. Redundant inner outlines were removed from the mode switch, profile button and saved-search toggle; keyboard focus remains visible. Mode switching, file and search popovers, analysis actions, account status and the scientific data are unchanged.

R071: relocated Add files from the main toolbar to a full-width button in the permanent footer of each agent's Loaded files popup. Only the file list scrolls; the add button remains visible with large lists or an empty list. The existing IDs and native file-selection handlers are unchanged (Research: PDF; Omics: supported text file types), so uploads stay in their respective agent. Loaded files and Analyze share a two-cell panel; the four toolbar frames are now separated by a 12px desktop gap while the toolbar stays 36px tall.

R072: filled the entire interior of Saved searches and Loaded files when hovered or expanded, removing the inset unaffiliated margins. The Add files text is centered independently of its leading plus by a symmetrical three-track grid; the icon and text use the screenshot-derived 1px downward optical correction. Analyze is visually a standalone, green, single-outline button, separated from Loaded files by 5px within the same logical group; the 12px gaps between unrelated groups and 36px toolbar height remain unchanged. No scientific data or application behavior changed.

R073: removed the enclosing navigation/wordmark frame and the segmented-switch separator. cSTAR now stands alone as a left-aligned wordmark. Research Agent and Omics Agent are two independent equal-width buttons, each with a single outline, 28px height and 5px corner radius matching Analyze. Inactive buttons use a light neutral fill; the active button and toolbar keep the approved blue/lavender mode theme. Mode-specific back arrows, focus, other toolbar groups and functional behavior remain unchanged.

R074: file removal in either mode now uses the same named destructive-action confirmation with Cancel and a red Remove file button. Confirmation removes the selected file only from that agent's current session, not the original bundled reference or saved results; cancellation leaves all inputs and readiness unchanged. Removing or restoring a file flags the input set as changed, updates the file-list summary, and activates the green Analyze button even when no uploaded files remain. Since the static demo cannot recalculate scientific analyses, Analyze reports that reanalysis is required and remains ready; any supported local text indexing remains available and is clearly labeled as distinct from scientific reanalysis. The independent flags are session-only, like the loaded-file lists.

## R075 — Closed-corpus document analysis
The Research and Omics catalogs are audited against the 69 supplied PDF pages. Omics contains 71 source-backed parameters; unsupported generic modalities were removed. Discussed modalities/methods are distinguished from measured data. See DOCUMENT_SOURCE_AUDIT_RU.md and DOCUMENT_ANALYSIS_RULES_RU.md. Both agents expose getDocumentAnalysisRequest() and share document-analysis-policy.js. The future adapter must pass only the current input files and apply the mandatory rule contract. External Find studies is a separate operation. No live Claude integration is claimed.

## R076 — Toolbar order and spacing
The full-width toolbar now follows the reference: agent modes, Saved searches, Loaded files, Analyze, token usage and Claude account. The two large flexible gaps isolate Saved searches; Loaded files and Analyze have nearly equal widths with a 5px gap. DOM order follows the visible control order and both modes share the layout. At smaller widths, controls flow onto compact rows in the same order. No scientific data, analysis policy, or handlers have changed.

## R077 — Equal toolbar buttons and separators
Research Agent, Omics Agent, Saved searches, Loaded files and Analyze use the same responsive outer width in both modes. Two 1px theme-colored separator rules sit precisely at the centers of the flexible desktop whitespace tracks. Compact layouts retain equal button widths and omit the desktop-only separators when the toolbar wraps. Scientific data, source policies and action handlers are unchanged.

## R078 — Equal horizontal gaps
The established 5px gap between the mode buttons now also separates Loaded files, Analyze, and the token/account panel. On a single-row toolbar the two equal flexible spacer tracks center Saved searches exactly between the two divider rules. Shared mode styling, control heights, action handlers, scientific data and source policies are unchanged.

## R079 — Matched search-query composers
Both agents share the Research reference empty-state hint, icon, prompt placeholder, layout, clear/edit states, and search-action dimensions. Both workspace layouts now use one persisted, resizable query-height preference (190px reference default; a larger previously stored Research size is retained). Resetting the query splitter restores the common default. Query contents, analytical rules, selected cards, source scope, and saved results remain independent.

## R080 — Claude connection control
A single four-state status badge overlays the existing profile icon; both agent modes share the connection dialog and controller. The native modal exposes Connect Claude, Check connection and confirmed Disconnect, without navigating away. The static configuration has no backend, so it remains honestly Not connected and shows setup requirements. The same-origin authenticated endpoint contract, verification rules and security boundaries are in CLAUDE_CONNECTION.md. No live model or analysis execution is enabled; saved scientific data and the R079 layout remain unchanged.

## R081 — Personal Claude account and API connection
The shared modal now separates personal identity (sign-in) from execution connectivity (Claude API). Open Claude account and Open Claude Console are explicit links to the official services; the modal stays in cSTAR. A configurable official OAuth start route and an independent account-session endpoint support future verified sign-in / sign-out; they are not registered or deployed in this archive. Account identity uses a blue status, while the toolbar dot remains exclusively the verified API state. Both services remain unconfigured in this static build. See CLAUDE_CONNECTION.md. No live execution, paid usage, scientific data or query logic changes.

## R082 — Six bounded first-run search scenarios
The first live pilot now has an explicit per-scenario contract in `pilot-search-policy.js`, an inspectable default snapshot in `pilot-scenarios.json`, and the full Russian procedure in `PILOT_SEARCH_RULES_RU.md`. Three Research and three Omics cases use exact curated seed records and local source page ranges, not broad internet searches. Historical access and Omics repository references are labelled separately. The current Data sources setting can narrow a pilot; changed queries need a new approved plan. Both integration APIs expose `getPilotRequest(id)`, and request exports carry the mandatory `pilotSearch` contract. The first run requires explicit backend-verified access and monetary budget, with zero new sources, no raw downloads, and bounded attempts/model calls. No backend has been connected or live run performed; the scientific catalog, saved results, closed-corpus Analyze rules, and interface layout are unchanged.

## R085 — GitHub Pages presentation release
Repackaged the last complete R082 static prototype (rather than the empty R083–R084 local pilot). Preserved all six curated saved analyses, source-linked catalogs, both agent layouts, source settings, bounded-search exports and demo controls. Cache-busted the entry-point assets to R085. No live model invocation, credentials or backend. ZIP root contains index.html and .nojekyll directly. The three reference PDFs, page images and extracted text are retained as in the supplied archive; confirm public redistribution rights before uploading.

Validation: JavaScript syntax, four automated regression suites, source PDF hashes, page/figure assets, and static HTTP relative paths. No full interactive browser run in this environment.
