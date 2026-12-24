/* Browser-only showcase of saved searches and two simulated agent runs. */
(() => {
  'use strict';
  const demoRuns = Object.freeze([
    Object.freeze({id:'workflow-measure',name:'Measure and normalize molecular features',progress:72}),
    Object.freeze({id:'combined-trkb',name:'TrkB homodimer + BDNF + SH-SY5Y',progress:38}),
  ]);
  const check = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3.3 8.3 3.1 3.1 6.3-6.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const stopIcon='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="3" y="3" width="10" height="10" rx="1" fill="currentColor"/></svg>';
  const trashIcon='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.5 5.5h13M7.5 5.5V3h5v2.5M5 5.5l.8 11h8.4l.8-11M8.2 8.5v5M11.8 8.5v5"/></svg>';
  function normalizeRunStates(value,runs){
    return Object.fromEntries(runs.filter(r=>['stopped','deleted'].includes(value?.[r.id])).map(r=>[r.id,value[r.id]]));
  }
  const runStatus=(states,id)=>states?.[id]||'running';
  const visibleRuns=(runs,states)=>runs.filter(r=>runStatus(states,r.id)!=='deleted');
  function row({id,name,status,progress=0,active=false,agent='research',kind='analysis',savedLabel='Saved'},esc){
    const isRun=kind==='run',isRunning=status==='running',isStopped=status==='stopped',complete=status==='complete';
    const action=isRunning?'stop':'delete';
    const label=isRunning?'Stop agent':isStopped?'Delete stopped task':'Delete analysis';
    const mainAttr=isRun?(agent==='omics'?'data-omics-demo-run':'data-demo-run'):(agent==='omics'?'data-omics-report':'data-slot');
    const mainLabel=isRun?' aria-label="'+esc(name+' · '+(isStopped?'stopped at ':'simulated agent progress ')+progress+'%')+'"':' aria-pressed="'+active+'"';
    const state=complete?check+'<span>Complete</span>':isRunning?'<strong>'+progress+'%</strong><small>Demo run</small>':isStopped?'<strong class="slot-stopped-label">Stopped</strong><small>'+progress+'% · Demo</small>':'<span>'+esc(savedLabel)+'</span>';
    return '<div class="slot-task is-'+status+(active?' is-current':'')+'" style="--task-progress:'+(complete?100:Math.max(0,Math.min(100,Number(progress)||0)))+'%"><button type="button" class="slot-task-main" '+mainAttr+'="'+esc(id)+'"'+mainLabel+'><span class="slot-task-title">'+esc(name)+'</span><span class="slot-task-state">'+state+'</span></button><button type="button" class="slot-task-action is-'+action+'" data-task-agent="'+agent+'" data-task-action="'+action+'" data-task-kind="'+kind+'" data-task-id="'+esc(id)+'" title="'+label+'" aria-label="'+esc(label+': '+name)+'">'+(isRunning?stopIcon:trashIcon)+'</button></div>';
  }
  function describe(slots,active,esc,states={},agent='research',runs=demoRuns){
    const completed=slots.filter(s=>s.complete??Boolean(s.collectionId||s.results?.length)).length;
    const saved=slots.length-completed,visible=visibleRuns(runs,states),running=visible.filter(r=>runStatus(states,r.id)==='running').length,stopped=visible.length-running;
    const summary=completed+' complete · '+running+' running (demo)'+(stopped?' · '+stopped+' stopped':'')+(saved?' · '+saved+(agent==='omics'?' saved scans':' saved'):'');
    const real=slots.map(s=>row({id:s.id,name:s.name,status:(s.complete??Boolean(s.collectionId||s.results?.length))?'complete':'saved',active:s.id===active,agent,savedLabel:agent==='omics'?'Saved scan':'Saved'},esc));
    const tasks=visible.map(r=>row({id:r.id,name:r.name,status:runStatus(states,r.id),progress:r.progress,agent,kind:'run'},esc));
    return {count:slots.length+visible.length,summary,html:real.concat(tasks).join('')||'<p class="slots-empty">No saved analyses or demo tasks.</p>'};
  }

  // A single destructive-action dialog for both workspaces.
  const dialog=document.getElementById('task-action-dialog');
  let pending=null;
  function confirmTask({action,kind,name,onAccept,onFinish}){
    if(dialog.open)return false;
    const stop=action==='stop',task=kind==='run',file=kind==='file';
    pending={onAccept,onFinish,accepted:false};
    document.getElementById('task-action-title').textContent=file?'Remove file?':stop?'Stop agent?':task?'Delete stopped task?':'Delete analysis?';
    document.getElementById('task-action-name').textContent=name;
    document.getElementById('task-action-message').textContent=file?'This removes the file from this agent’s loaded inputs only. The input set will change and a new analysis will be required. Saved demo results and original source files are not deleted or recalculated automatically.':stop?'This stops the simulated task at its current progress. No live agent is connected and no partial scientific result will be created.':task?'This removes the stopped demo task from your saved list. Loaded files and other analyses will not be affected.':'This removes the saved analysis and its result records from this workspace. Loaded documents and original source references are not deleted.';
    document.getElementById('task-action-accept-label').textContent=file?'Remove file':stop?'Stop agent':'Delete';
    dialog.showModal();
    document.getElementById('task-action-cancel').focus({preventScroll:true});
    return true;
  }
  dialog.addEventListener('click',e=>{
    e.stopPropagation();
    const id=e.target.closest('button')?.id;
    if(id==='task-action-cancel'){dialog.close();return;}
    if(id==='task-action-accept'&&pending&&!pending.accepted){
      pending.accepted=true;
      try{pending.onAccept();}finally{dialog.close();}
    }
  });
  dialog.addEventListener('close',()=>{const result=pending;pending=null;result?.onFinish?.(result.accepted);});

  function create({escapeHtml}){
    const root=document.getElementById('slots');
    const toggle=document.getElementById('slots-toggle');
    const panel=document.getElementById('slots-popup');
    const list=document.getElementById('slots-list');
    const count=document.getElementById('slots-count');
    const summary=document.getElementById('slots-summary');

    function position(){
      if(panel.hidden)return;
      const rect=toggle.getBoundingClientRect();
      if(rect.bottom<0||rect.top>=window.innerHeight){setOpen(false);return;}
      const margin=8;
      const width=Math.min(472,window.innerWidth-2*margin);
      const left=Math.max(margin,Math.min(rect.left,window.innerWidth-width-margin));
      const top=Math.max(margin,rect.bottom+6);
      panel.style.width=width+'px';
      panel.style.left=left+'px';
      panel.style.top=top+'px';
      panel.style.maxHeight=Math.max(80,window.innerHeight-top-margin)+'px';
    }
    function setOpen(open,restoreFocus=false){
      panel.hidden=!open;
      toggle.setAttribute('aria-expanded',String(open));
      if(open)position();
      else if(restoreFocus)toggle.focus({preventScroll:true});
    }
    function render(slots,active,states){
      const view=describe(slots,active,escapeHtml,states);
      count.textContent=view.count;
      summary.textContent=view.summary;
      const scroll=list.scrollTop;
      list.innerHTML=view.html;
      list.scrollTop=scroll;
      if(!panel.hidden)position();
    }
    toggle.addEventListener('click',event=>{
      event.stopPropagation();
      setOpen(panel.hidden);
    });
    document.addEventListener('pointerdown',event=>{
      if(!panel.hidden&&!root.contains(event.target))setOpen(false);
    },true);
    document.addEventListener('focusin',event=>{
      if(!panel.hidden&&!root.contains(event.target))setOpen(false);
    });
    root.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&!panel.hidden){event.preventDefault();event.stopPropagation();setOpen(false,true);return;}
      if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
      if(panel.hidden&&event.target!==toggle)return;
      if(panel.hidden)setOpen(true);
      const rows=Array.from(list.querySelectorAll('.slot-task-main'));
      if(!rows.length)return;
      event.preventDefault();
      const i=rows.indexOf(document.activeElement?.closest('.slot-task')?.querySelector('.slot-task-main'));
      const j=event.key==='Home'?0:event.key==='End'?rows.length-1:event.key==='ArrowDown'?(i+1)%rows.length:i<=0?rows.length-1:i-1;
      rows[j].focus();
    });
    window.addEventListener('resize',position);
    window.addEventListener('scroll',position,{passive:true});
    return {render,setOpen};
  }
  window.ResearchSlotChooser={create,describe,demoRuns,normalizeRunStates,runStatus,visibleRuns,confirmTask};
})();
