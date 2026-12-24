/* Single shared settings dialog; each agent owns its selected scope. */
(() => {
  'use strict';
  const S=window.CSTARSourceScope;
  const $=id=>document.getElementById(id);
  const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dialog=$('data-sources-dialog');
  let session=null;
  function updateButton(prefix,value){
    const scope=S.snapshot(value),button=$(prefix+'-source-scope-button');
    $(prefix+'-source-scope-label').textContent=scope.mode==='auto'?'Auto':'Manual ('+scope.ids.length+')';
    button.title='Data sources: '+S.describe(scope);
    button.setAttribute('aria-label','Configure data sources: '+S.describe(scope));
  }
  function renderGroups(){
    if(!session)return;
    const d=session.draft,auto=d.mode==='auto',list=S.optionsFor(d);
    $('data-sources-catalog').innerHTML=S.groups.map(g=>'<fieldset class="omics-source-setting-list"><legend>'+esc(g.title)+'</legend>'+list.filter(x=>x.group===g.id).map(x=>'<label class="omics-source-setting-row" title="'+esc(x.url)+'"><input type="checkbox" data-source-choice="'+esc(x.id)+'" '+(auto||d.ids.includes(x.id)?'checked ':'')+(auto?'disabled':'')+'><span class="omics-source-setting-name">'+esc(x.name)+'</span><span class="omics-connection-status">'+esc(x.status)+'</span></label>').join('')+'</fieldset>').join('');
    updateControls();
  }
  function updateControls(){
    if(!session)return;
    const d=session.draft,auto=d.mode==='auto';
    for(const r of dialog.querySelectorAll('[data-source-mode]'))r.checked=r.dataset.sourceMode===d.mode;
    for(const b of dialog.querySelectorAll('[data-source-choice]')){b.disabled=auto;b.checked=auto||d.ids.includes(b.dataset.sourceChoice);}
    $('data-sources-apply').disabled=!auto&&!d.ids.length;
    $('data-sources-select-all').disabled=auto;
    $('data-sources-clear-all').disabled=auto;
    $('data-sources-hint').textContent=auto?'The agent will select relevant resources automatically. The local demo scans its complete saved catalog.':d.ids.length?d.ids.length+' selected · External discovery restricted to this scope. The local scan includes only mapped saved records.':'Select at least one source, or switch to Automatic.';
  }
  function close(){if(dialog.open)dialog.close();}
  function open(agent,value,onApply,trigger){
    if(dialog.open)return;
    const draft=S.normalize(value);
    session={agent,draft,onApply,trigger};
    $('data-sources-agent').textContent=agent==='omics'?'Omics Agent':'Research Agent';
    $('data-sources-custom-form').reset();
    $('data-sources-custom-form').hidden=true;
    $('data-sources-custom-toggle').setAttribute('aria-expanded','false');
    $('data-sources-custom-error').textContent='';
    $('data-sources-custom-group').value=agent==='omics'?'omics':'literature';
    renderGroups();
    dialog.showModal();
    dialog.querySelector('[data-source-mode="'+draft.mode+'"]')?.focus({preventScroll:true});
    $('data-sources-scroll').scrollTop=0;
  }
  dialog.addEventListener('change',e=>{
    e.stopPropagation();
    if(!session)return;
    const el=e.target,d=session.draft;
    if(el.dataset.sourceMode&&el.checked&&['manual','auto'].includes(el.dataset.sourceMode)){
      d.mode=el.dataset.sourceMode;updateControls();
    }else if(el.dataset.sourceChoice&&d.mode==='manual'&&S.optionsFor(d).some(x=>x.id===el.dataset.sourceChoice)){
      const id=el.dataset.sourceChoice;
      d.ids=el.checked?[...new Set([...d.ids,id])]:d.ids.filter(x=>x!==id);updateControls();
    }
  });
  dialog.addEventListener('click',e=>{
    // Avoid dispatching settings buttons into the agent-specific document handlers.
    e.stopPropagation();
    if(!session)return;
    const b=e.target.closest('button');
    if(!b)return;
    if(b.id==='data-sources-close'||b.id==='data-sources-cancel'){close();return;}
    if(session.draft.mode==='manual'&&b.id==='data-sources-select-all'){
      session.draft.ids=S.optionsFor(session.draft).map(x=>x.id);updateControls();
    }
    if(session.draft.mode==='manual'&&b.id==='data-sources-clear-all'){
      session.draft.ids=[];updateControls();
    }
    if(b.id==='data-sources-custom-toggle'){
      const f=$('data-sources-custom-form');f.hidden=!f.hidden;
      b.setAttribute('aria-expanded',String(!f.hidden));
      if(!f.hidden)$('data-sources-custom-name').focus();
    }
    if(b.id==='data-sources-apply'){
      if(session.draft.mode==='manual'&&!session.draft.ids.length)return;
      const {draft,onApply}=session;
      S.commitCustom(draft);
      onApply(S.normalize(draft));close();
    }
  });
  $('data-sources-custom-form').addEventListener('submit',e=>{
    e.preventDefault();e.stopPropagation();
    if(!session)return;
    try{
      const d=session.draft;
      const x=S.createCustom(d,$('data-sources-custom-name').value,$('data-sources-custom-url').value,$('data-sources-custom-group').value);
      d.customSources=[...d.customSources,x];d.ids=[...new Set([...d.ids,x.id])];
      $('data-sources-custom-name').value='';$('data-sources-custom-url').value='';
      $('data-sources-custom-error').textContent='';$('data-sources-custom-form').hidden=true;
      $('data-sources-custom-toggle').setAttribute('aria-expanded','false');
      renderGroups();$('data-sources-custom-toggle').focus();
    }catch(err){$('data-sources-custom-error').textContent=err.message;}
  });
  dialog.addEventListener('close',()=>{const trigger=session?.trigger;session=null;trigger?.focus({preventScroll:true});});
  window.CSTARSourceSettings=Object.freeze({open,updateButton});
})();
