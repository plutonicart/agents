const assert = require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),crypto=require("node:crypto");
const root=path.resolve(__dirname,"..");
global.window={};
for(const name of ["data","document-analysis-policy","search-policy","omics-data","omics-report-data"])require(path.join(root,name+".js"));
const D=window.RESEARCH_DATA,P=window.OMICS_PRESENTATION,O=window.OMICS_DEMO,A=window.CSTAR_DOCUMENT_ANALYSIS_POLICY;
const docs=new Map(D.documents.map(d=>[d.id,d]));
const cards=new Map([...D.objects,...P.evidenceCards].map(o=>[o.id,o]));
assert.equal(D.objects.length,179);assert.equal(D.steps.length,17);
assert.equal(D.documents.reduce((n,d)=>n+d.pages,0),69);
for(const d of D.documents)assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(root,d.path))).digest("hex"),d.sha256);
for(const c of [...D.objects,...D.steps,...P.evidenceCards]){
  assert.ok(c.refs.length,c.id);assert.ok(A.roles[c.sourceRole],c.id);
  for(const r of c.refs){assert.ok(docs.has(r.doc)&&r.page>=1&&r.page<=docs.get(r.doc).pages&&r.label,c.id);assert.ok(fs.existsSync(path.join(root,"assets/pages",r.doc+"-"+r.page+".webp")),c.id);}
}
const equations=D.objects.filter(c=>c.kind==="Equation");assert.equal(equations.length,43);
for(const c of equations){assert.ok(fs.existsSync(path.join(root,c.image)),c.id);const r=c.refs[0];assert.match(docs.get(r.doc).pageText[r.page-1],new RegExp("\\(\\s*"+c.equation+"\\s*\\)"),c.id);}
const items=P.groups.flatMap(g=>g.items);assert.equal(items.length,71);
const tags=items.map(o=>typeof o==="string"?cards.get(o).title:o.tag);assert.equal(new Set(tags).size,71);
assert.ok(!tags.some(x=>/epigenomics|lipidomics/i.test(x)));
for(const o of items)assert.ok(cards.get(typeof o==="string"?o:o.ref)?.refs?.length);
const modalities=P.groups.find(g=>g.id==="modality").items.map(o=>cards.get(o.ref));
assert.equal(modalities.filter(c=>c.sourceRole==="discussed").length,4);
assert.ok(!O.types.some(o=>/epigenomics|lipidomics/i.test(o.name)));
assert.equal(window.RESEARCH_SEARCH_POLICY.documentAnalysis,A);assert.equal(O.policy.documentAnalysis,A);
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");assert.ok(html.indexOf("document-analysis-policy.js")<html.indexOf("search-policy.js"));
(async()=>{
const req=await window.CSTAR_makeDocumentAnalysisRequest("omics",D.documents.slice(1),[]);
assert.equal(req.corpus.length,2);assert.ok(!req.corpus.some(d=>d.documentId==="main"));assert.equal(req.policy,A);assert.equal(req.execution,"not_connected");
console.log("PASS: 179 Research objects, 17 workflow cards, 43 equation refs/assets, 71 Omics terms, 4 discussed modalities, 69 source pages, shared request contract.");
})().catch(err=>{console.error(err);process.exit(1)});
