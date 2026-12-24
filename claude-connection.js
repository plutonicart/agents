/* Shared connection state for both agents. This module never sees an API key
   or calls Anthropic directly. A verified status is supplied by the backend. */
(() => {
  'use strict';
  const FORMAT = 'cstar-claude-connection-v1';
  const ACCOUNT_FORMAT = 'cstar-claude-account-v1';
  const MAX_VERIFICATION_AGE = 5 * 60 * 1000;
  const labels = Object.freeze({
    disconnected: 'Not connected',
    connecting: 'Connecting',
    connected: 'Connected',
    error: 'Connection error'
  });

  function eligibleEndpoint(value, pageURL) {
    if (typeof value !== 'string' || !value.trim()) return null;
    try {
      const page = new URL(pageURL), url = new URL(value, page);
      const local = ['localhost','127.0.0.1','[::1]'].includes(url.hostname);
      if (url.origin !== page.origin || url.username || url.password || url.search || url.hash) return null;
      if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) return null;
      return url.href;
    } catch { return null; }
  }

  function create({endpoint, dispatch, now = Date.now, schedule = setTimeout, unschedule = clearTimeout, onChange = () => {}}) {
    const configured = Boolean(endpoint && typeof dispatch === 'function');
    let expiry = null;
    let state = {
      status:'disconnected', operation:null, setupRequired:false,
      message: configured
        ? 'Check or establish the Claude connection for both agents.'
        : 'No backend is configured. Connect with API to review setup requirements.',
      verifiedAt:null, model:null
    };
    const snapshot = () => Object.freeze({...state, configured, label: state.status==='connecting'
      ? (state.operation==='disconnect'?'Disconnecting':['status','verify'].includes(state.operation)?'Checking connection':'Connecting')
      : labels[state.status]});
    function set(next) {
      if (expiry!==null) { unschedule(expiry); expiry=null; }
      state = {...state, ...next};
      if (state.status==='connected') {
        expiry=schedule(() => {
          expiry=null;
          set({status:'disconnected',operation:null,verifiedAt:null,model:null,
            message:'Connection verification has expired. Check the connection again.',setupRequired:false});
        }, Math.max(0,MAX_VERIFICATION_AGE-(now()-state.verifiedAt)));
      }
      onChange(snapshot());
    }
    function unconfigured() {
      set({status:'disconnected',operation:null,setupRequired:true,verifiedAt:null,model:null,
        message:'Setup required. An authenticated cSTAR backend must be configured before this application can connect to Claude. Create an appropriate API credential in Claude Console and store it on that backend, not in this website.'});
    }
    function accept(value, action) {
      if (!value || value.format!==FORMAT || value.provider!=='anthropic') throw new Error('Invalid connection response');
      if (value.status==='connected') {
        if (action==='disconnect') throw new Error('Disconnect not confirmed');
        const verifiedAt = typeof value.verifiedAt==='string' ? Date.parse(value.verifiedAt) : NaN;
        if (value.verified!==true || !Number.isFinite(verifiedAt) || verifiedAt>now()+10000 || now()-verifiedAt>=MAX_VERIFICATION_AGE) {
          throw new Error('No current successful verification');
        }
        const model=typeof value.model==='string'?value.model.slice(0,100):null;
        set({status:'connected',operation:null,setupRequired:false,verifiedAt,model,
          message:'Claude connectivity has been verified for both agents. The current demo still runs its saved analyses and does not send documents or prompts to Claude.'});
        return;
      }
      if (value.status==='disconnected' && value.verified===false) {
        set({status:'disconnected',operation:null,setupRequired: value.setupRequired===true,verifiedAt:null,model:null,
          message:action==='disconnect'?'Disconnected for both agents. Saved analyses and inputs are unchanged.'
            :value.setupRequired===true?'The backend requires configuration before Claude can be connected.'
            :'Claude is not connected. Select Connect with API to establish the connection.'});
        return;
      }
      throw new Error('Connection not verified');
    }
    async function run(action) {
      if (state.status==='connecting') return snapshot();
      if (!configured) {
        if (action==='connect') unconfigured();
        return snapshot();
      }
      set({status:'connecting',operation:action,setupRequired:false,verifiedAt:null,model:null,
        message:action==='disconnect'?'Ending the shared connection…':'Waiting for the backend to verify Claude connectivity…'});
      try {
        const response=await dispatch(action,endpoint);
        accept(response, action);
      } catch {
        set({status:'error',operation:null,setupRequired:false,verifiedAt:null,model:null,
          message:'The backend could not confirm the requested connection state. Check its configuration and try again. No verified connection is shown.'});
      }
      return snapshot();
    }
    return Object.freeze({getState:snapshot,status:()=>run('status'),check:()=>run('verify'),connect:()=>run('connect'),disconnect:()=>run('disconnect')});
  }

  async function request(action, endpoint, format = FORMAT) {
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try {
      const status=action==='status';
      const response=await fetch(endpoint,{
        method:status?'GET':'POST',
        credentials:'same-origin',
        cache:'no-store',
        redirect:'error',
        signal:controller.signal,
        headers:status?{'Accept':'application/json'}:{'Accept':'application/json','Content-Type':'application/json'},
        ...(status?{}:{body:JSON.stringify({format,action})})
      });
      if (!response.ok || !(response.headers.get('content-type')||'').includes('application/json')) throw new Error('Connection service unavailable');
      return await response.json();
    } finally { clearTimeout(timeout); }
  }
  // Account identity is deliberately separate from API verification.
  function createAccount({endpoint, dispatch, onChange = () => {}}) {
    const configured = Boolean(endpoint && typeof dispatch === 'function');
    let state = {status:'signed-out', name:null, message:configured
      ? 'Sign in with Claude to identify yourself in cSTAR. This does not grant API access.'
      : 'cSTAR sign-in requires a registered Claude OAuth app and backend. You can open your personal account now, but this demo cannot verify your sign-in.'};
    const labels = {'signed-out':'Not signed in', 'checking':'Checking sign-in', 'signed-in':'Signed in', 'error':'Sign-in error'};
    const snapshot = () => Object.freeze({...state, configured, label:labels[state.status]});
    function set(next){state={...state,...next};onChange(snapshot());}
    async function run(action) {
      if(!configured || state.status==='checking') return snapshot();
      set({status:'checking',name:null,message:action==='signout'?'Signing out of cSTAR…':'Checking account identity…'});
      try {
        const value = await dispatch(action, endpoint, ACCOUNT_FORMAT);
        if (!value || value.format!==ACCOUNT_FORMAT || value.provider!=='anthropic') throw Error('Invalid account response');
        if(value.status==='signed-in' && value.authenticated===true && action!=='signout'){
          const name=typeof value.name==='string'?value.name.trim().slice(0,120):null;
          set({status:'signed-in',name,message:'Your identity is verified in cSTAR. Agent access and billing are configured separately.'});
        } else if(value.status==='signed-out' && value.authenticated===false){
          set({status:'signed-out',name:null,message:action==='signout'?'Signed out of cSTAR. Your Claude account and saved analyses are unchanged.':'Sign in with Claude to identify yourself in cSTAR. This does not grant API access.'});
        } else throw Error('Account state not confirmed');
      } catch {
        set({status:'error',name:null,message:'cSTAR could not confirm your account state. Check sign-in again. No verified identity is shown.'});
      }
      return snapshot();
    }
    return Object.freeze({getState:snapshot,status:()=>run('status'),signout:()=>run('signout')});
  }
  window.CSTARClaudeConnection = Object.freeze({create,createAccount,eligibleEndpoint,format:FORMAT,accountFormat:ACCOUNT_FORMAT});

  const byId=id=>document.getElementById(id);
  const profile=byId('claude-profile'), dialog=byId('claude-connection-dialog');
  if (!profile || !dialog) return;
  const statusLabel=byId('claude-connection-status'), connect=byId('claude-connect'), check=byId('claude-check'), disconnect=byId('claude-disconnect');
  const confirmBox=byId('claude-disconnect-confirm'), confirmDisconnect=byId('claude-confirm-disconnect'), cancelDisconnect=byId('claude-cancel-disconnect');
  const detail=byId('claude-connection-note');
  const modelRow=byId('claude-connection-model-row'), modelField=byId('claude-connection-model');
  const close=byId('claude-connection-close'), cancel=byId('claude-connection-cancel');
  const config=window.CSTAR_CLAUDE_CONNECTION_CONFIG||{};
  const endpoint=eligibleEndpoint(config.endpoint,window.location.href);
  const accountEndpoint=eligibleEndpoint(config.accountEndpoint,window.location.href);
  const signInPath=eligibleEndpoint(config.accountSignInPath,window.location.href);
  const accountLabel=byId('claude-account-status'), accountNote=byId('claude-account-note');
  const accountName=byId('claude-account-name'), accountNameRow=byId('claude-account-name-row');
  const signIn=byId('claude-account-signin'), accountRefresh=byId('claude-account-refresh'), accountSignout=byId('claude-account-signout');
  const accountConfirm=byId('claude-account-confirm'), accountKeep=byId('claude-account-keep'), accountConfirmSignout=byId('claude-account-confirm-signout');
  let apiLabel='Not connected', identityLabel='Not signed in';
  function paintProfile(){
    profile.title='Claude account · '+identityLabel+'; agent · '+apiLabel;
    profile.setAttribute('aria-label','Claude account: '+identityLabel+'; Agent connection: '+apiLabel);
  }
  function paintAccount(s){
    identityLabel=s.label;
    profile.dataset.accountStatus=s.status;
    paintProfile();
    accountLabel.textContent=s.label;accountLabel.parentElement.dataset.accountStatus=s.status;
    accountNote.textContent=s.message;
    accountNameRow.hidden=s.status!=='signed-in'||!s.name;accountName.textContent=s.name||'';
    const pending=s.status==='checking', signedIn=s.status==='signed-in';
    signIn.hidden=!(accountEndpoint&&signInPath&&!signedIn&&!pending);
    if(signInPath)signIn.href=signInPath;
    accountRefresh.hidden=!s.configured;accountRefresh.disabled=pending;
    accountSignout.hidden=!signedIn;accountSignout.disabled=pending;
    accountConfirm.hidden=true;
  }
  function paint(s) {
    profile.dataset.connectionStatus=s.status;
    apiLabel=s.label;paintProfile();
    statusLabel.parentElement.dataset.connectionStatus=s.status;
    statusLabel.textContent=s.label;
    detail.textContent=s.message;
    const pending=s.status==='connecting', connected=s.status==='connected';
    connect.hidden=connected;
    connect.disabled=pending;
    connect.textContent=pending?s.label+'…':s.status==='error'?'Retry connection':'Connect with API';
    check.hidden=!(connected||(s.status==='error'&&s.configured));check.disabled=pending;
    disconnect.hidden=!connected;disconnect.disabled=pending;
    confirmBox.hidden=true;
    modelRow.hidden=!connected||!s.model;
    modelField.textContent=s.model||'';
    cancel.textContent='Close';
    if (!pending && dialog.open && document.activeElement===document.body) {
      (connected?check:connect).focus({preventScroll:true});
    }
  }
  const connection=create({endpoint,dispatch:request,onChange:paint});
  const account=createAccount({endpoint:accountEndpoint,dispatch:request,onChange:paintAccount});
  // The only integration-facing states are those verified by the controller.
  window.CSTAR_CLAUDE_CONNECTION = Object.freeze({
    getState:connection.getState,status:connection.status,check:connection.check
  });
  paint(connection.getState());
  paintAccount(account.getState());
  profile.addEventListener('click',()=>{
    if(!dialog.open){dialog.showModal();close.focus({preventScroll:true});}
    if(endpoint)connection.status();
    if(accountEndpoint)account.status();
  });
  function closeDialog(){if(dialog.open)dialog.close();}
  close.addEventListener('click',closeDialog);
  cancel.addEventListener('click',closeDialog);
  dialog.addEventListener('close',()=>{confirmBox.hidden=true;accountConfirm.hidden=true;profile.focus({preventScroll:true});});
  connect.addEventListener('click',()=>connection.connect());
  check.addEventListener('click',()=>connection.check());
  disconnect.addEventListener('click',()=>{
    confirmBox.hidden=false;confirmDisconnect.focus({preventScroll:true});
  });
  cancelDisconnect.addEventListener('click',()=>{confirmBox.hidden=true;disconnect.focus({preventScroll:true});});
  confirmDisconnect.addEventListener('click',()=>{close.focus({preventScroll:true});connection.disconnect();});
  accountRefresh.addEventListener('click',()=>account.status());
  accountSignout.addEventListener('click',()=>{accountConfirm.hidden=false;accountConfirmSignout.focus({preventScroll:true});});
  accountKeep.addEventListener('click',()=>{accountConfirm.hidden=true;accountSignout.focus({preventScroll:true});});
  accountConfirmSignout.addEventListener('click',async()=>{close.focus({preventScroll:true});await account.signout();if(endpoint)await connection.status();});
  // User starts official OAuth in a separate tab. On return, ask our own backend
  // for the session state; visiting Claude alone never authenticates cSTAR.
  window.addEventListener('focus',()=>{if(dialog.open&&accountEndpoint)account.status();});
  if(endpoint)connection.status();
  if(accountEndpoint)account.status();
})();
