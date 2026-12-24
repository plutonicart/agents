const assert=require('node:assert/strict');
const store=new Map();
global.localStorage={getItem:k=>store.has(k)?store.get(k):null,setItem:(k,v)=>store.set(k,String(v))};
function element(width=0,height=0){
  const events=new Map(), properties=new Map(), classes=new Set();
  return {hidden:false,clientHeight:height,dataset:{},style:{setProperty:(k,v)=>properties.set(k,v),removeProperty:k=>properties.delete(k),getPropertyValue:k=>properties.get(k)||''},
  classList:{toggle:(k,on)=>on?classes.add(k):classes.delete(k),contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k)},
  getBoundingClientRect:()=>({width,height}),getClientRects:()=>[],setAttribute(){},getAttribute:k=>k==='aria-orientation'?'horizontal':null,querySelector:()=>element(),querySelectorAll:()=>[],
  addEventListener:(k,v)=>events.set(k,v),dispatch:(k,v)=>events.get(k)?.(v),
  focus(){},setPointerCapture(){},hasPointerCapture:()=>false,releasePointerCapture(){}};
}
const elements=new Map();
global.document={getElementById:id=>elements.get(id),createElement:()=>({getContext:()=>null}),querySelectorAll:()=>[],addEventListener(){},body:element()};
global.window={matchMedia:()=>({matches:true}),addEventListener(){},devicePixelRatio:1};
global.getComputedStyle=()=>({paddingTop:'8px',paddingBottom:'4px'});
global.requestAnimationFrame=()=>1;global.cancelAnimationFrame=()=>{};global.ResizeObserver=class{observe(){}};
require(require('node:path').resolve(__dirname,'..','layout.js'));
const L=window.ResearchWorkspaceLayout;
function controller(name,legacy) {
 const scope=Object.fromEntries(['shell','outer','workspace','middle','query','workflow','filter','actions'].map(k=>[k,name+k]));
 for(const [k,id] of Object.entries(scope))elements.set(id,element(k==='outer'?1800:k==='middle'?1450:k==='filter'?140:0,k==='shell'?900:0));
 const shell=elements.get(scope.shell),handles=['left','right','workflow','query'].map(k=>Object.assign(element(8,8),{dataset:{resize:k}}));shell.querySelectorAll=sel=>sel==='[data-resize]'?handles:[];
 elements.get(scope.actions).hidden=true;
 let layout={...L.defaults(),queryHeight:legacy};
 const c=L.create({scope,getLayout:()=>layout,setLayout:v=>layout=v,isCollapsed:()=>false,onCommit(){},onResize(){}});
 return {c,handle:handles[3],height:()=>shell.style.getPropertyValue('--query-height'),layout:()=>layout};
}
const r=controller('research',160),o=controller('omics',132);
r.c.refresh();o.c.refresh();
assert.equal(r.height(),'190px');assert.equal(o.height(),'190px');
r.handle.dispatch('keydown',{key:'ArrowUp',preventDefault(){},shiftKey:false});o.c.refresh();
assert.equal(r.height(),'200px');assert.equal(o.height(),'200px');
assert.equal(store.get('cstar-shared-query-height-v1'),'200');
o.handle.dispatch('keydown',{key:'ArrowUp',preventDefault(){},shiftKey:true});r.c.refresh();
assert.equal(r.height(),'250px');assert.equal(o.height(),'250px');
assert.equal(store.get('cstar-shared-query-height-v1'),'250');
o.handle.dispatch('pointerdown',{button:0,pointerId:1,clientY:100,preventDefault(){}});
o.handle.dispatch('pointermove',{pointerId:1,clientY:80});
o.handle.dispatch('pointercancel',{pointerId:1});r.c.refresh();
assert.equal(r.height(),'250px');assert.equal(o.height(),'250px');assert.equal(store.get('cstar-shared-query-height-v1'),'250');
o.handle.dispatch('dblclick',{preventDefault(){}});r.c.refresh();
assert.equal(r.height(),'190px');assert.equal(o.height(),'190px');
assert.equal(store.get('cstar-shared-query-height-v1'),'null');
assert.ok(L.queryComposer.emptyHint.includes('hint-plus'));
assert.ok(L.queryComposer.placeholder.includes('Edit prompt'));
console.log('PASS: shared 190px reference, two-way resize, persistent preference, cancel/restore, splitter reset and common empty-state text.');
