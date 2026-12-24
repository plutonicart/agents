/* Local PDF text and visual review. Uploaded bytes never go to an external API here. */
window.Reader=(()=>{
  let core;
  async function load(){
    if(!core)core=(async()=>{
      await new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/pdfjs.js';s.onload=ok;s.onerror=no;document.head.append(s)});
      const url=str=>URL.createObjectURL(new Blob([Uint8Array.from(atob(str),ch=>ch.charCodeAt(0))],{type:'text/javascript'}));
      const api=await import(url(window.pdfCore));
      api.GlobalWorkerOptions.workerSrc=url(window.pdfWorker);
      window.pdfCore=null;window.pdfWorker=null;
      return api;
    })();
    return core
  }
  async function read(item,update){
    const api=await load();
    if(!item.pdf){const bytes=new Uint8Array(await item.file.arrayBuffer());item.stamp=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))).map(x=>x.toString(16).padStart(2,'0')).join('');item.pdf=await api.getDocument({data:bytes,isEvalSupported:false,useSystemFonts:true,useWasm:false}).promise}
    const pages=[];
    for(let i=1;i<=item.pdf.numPages;i++){
      update(i,item.pdf.numPages);
      let text='',channel='native',flags=[];
      try{
        const page=await item.pdf.getPage(i), layer=await page.getTextContent();
        text=layer.items.map(x=>x.str+(x.hasEOL?'\n':' ')).join('').trim();
        if(!text){
          channel='unread';flags.push('No native text');
          flags.push('OCR not available in this demo');
        }else if(text.length<150)flags.push('Sparse text');
        if(/[\uFFFD\u0700-\u074f\ue000-\uf8ff]/.test(text))flags.push('Check symbols');
      }catch{channel='unread';flags.push('Page extraction failed')}
      const flat=text.replace(/\s+/g,' ');
      const heading=flat.match(/\b(Abstract|Methods|Results|Introduction|Discussion|Conclusions?|Supplementary information|References|Reporting Summary)\b/i);
      const markers=[...new Set(flat.match(/(?:Fig(?:ure)?\.?|Table|Eq(?:uation)?\.?)\s*\(?S?\d+[a-z]?/gi)||[])];
      pages.push({page:i,channel,text,flags,heading:heading?.[0]||'Page text',markers});
    }
    const terms=new Map();
    for(const p of pages){
      for(const token of new Set(p.text.match(/\b(?:[A-Z][A-Z0-9-]{2,18}|[A-Z][a-z]+[A-Z][a-zA-Z0-9-]*|[A-Z][a-z]{1,6}\d+[a-zA-Z0-9-]*)\b/g)||[])){
        if(/^(AND|THE|FOR|NOT|DOI|PDF|WITH|FROM|FIG|ABSTRACT|METHODS|NATURE|TABLE|RESULTS|THIS|USA|VOL)$/.test(token))continue;
        if(!terms.has(token))terms.set(token,[]);
        terms.get(token).push(p.page);
      }
    }
    item.report={file:item.file.name,pages,terms:[...terms].sort((a,b)=>b[1].length-a[1].length),status:'Local text index · semantic review pending'};
    return item.report
  }
  async function image(item,page,width=1100){
    const p=await item.pdf.getPage(page),base=p.getViewport({scale:1}),v=p.getViewport({scale:Math.min(width/base.width,2400/base.height)});
    const canvas=document.createElement('canvas');canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);
    await p.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;
    return canvas.toDataURL('image/png')
  }
  return {read,image}
})();
