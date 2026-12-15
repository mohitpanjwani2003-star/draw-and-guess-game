/* Paint World UI, BUILD939. Only actual reference slices or native controls
   are visible. The BUILD938 engine DOM is inert, kept for API compatibility. */
(()=>{'use strict';
const D=document,A='assets/pw939/',art=window.PW_ART,el=id=>D.getElementById(id);
const qa=!!window.__dgTestMode;
const app=D.createElement('div');app.id='pw-app';if(qa)app.classList.add('qa');
const nav=D.createElement('nav');nav.id='pw-qa';nav.setAttribute('aria-label','Mock frame navigation');nav.hidden=!qa;
const views=['home','play','friend','join','howto','record','options','identity','lobby','solo','choose','drawing','guessing','winner','invite','profile'];
for(const v of views){const b=D.createElement('button');b.type='button';b.textContent=v==='solo'?'Solo lobby':v[0].toUpperCase()+v.slice(1);if(v===window.__dgTestMode)b.setAttribute('aria-current','page');b.onclick=()=>{const u=new URL(location.href);u.search='';u.searchParams.set('test',v);location.href=u};nav.append(b)}
app.append(nav);const frame=D.createElement('div');frame.id='pw-frame';app.append(frame);const stage=D.createElement('main');stage.id='pw-stage';frame.append(stage);D.body.append(app);
let current='',sig={},nodes={},model=null,kind='',lastRoom='',lastPhase='',updateQueued=false;
const show=id=>el(id)&&!el(id).classList.contains('hidden');
const click=id=>{const a=el(id);if(a&&!a.disabled){a.click();update()}};
const setInput=(id,value,event='input')=>{const a=el(id);if(!a)return;if(a.type==='checkbox')a.checked=!!value;else a.value=String(value);a.dispatchEvent(new Event(event,{bubbles:true}));};
const px=(e,r)=>{e.classList.add('pw-placed');Object.assign(e.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});stage.append(e);return e};
const area=(key,cls,tag='div',r)=>{const e=D.createElement(tag);e.className=cls;e.dataset.area=key;nodes[key]=e;return px(e,r||model.areas[key])};
function slice(key,label,fn,caption='',r,src){const e=D.createElement('button');e.type='button';e.className='pw-art-button';e.setAttribute('aria-label',label);e.dataset.control=key;
const im=D.createElement('img');im.src=src||A+kind+'-'+key+'.png';im.alt='';im.draggable=false;e.append(im);if(caption){const t=D.createElement('span');t.className='pw-caption';t.textContent=caption;t.style.fontSize=Math.min((r||model.buttons[key])[3]*.44,(r||model.buttons[key])[2]*.20)+'px';e.append(t);e.caption=t}e.onclick=()=>{fn?.();update()};nodes[key]=e;return px(e,r||model.buttons[key])}
const artBtn=(key,label,id)=>slice(key,label,()=>click(id));
function plain(key,label,fn,r,teal=false){const b=area(key,'pw-pill'+(teal?' teal':''),'button',r);b.type='button';b.textContent=label;b.onclick=()=>{fn();update()};b.setAttribute('aria-label',label);return b}
function picture(key,avatarData,r){const b=area(key,'pw-avatar','div',r);setAvatar(b,avatarData);return b}
function setAvatar(e,a){let v=cleanAvatar(a||avatar);let src=v.photo||'assets/avatar-'+v.style+'.webp';if(e.dataset.src===src)return;e.dataset.src=src;const img=D.createElement('img');img.src=src;img.alt='';e.replaceChildren(img)}
function output(key,value,r,white=false,fs){const e=area(key,'pw-number'+(white?' pw-white':''),'output',r);e.textContent=value;e.style.fontSize=(fs||Math.min((r||model.areas[key])[3]*.8,34))+'px';return e}
function input(key,label,id,r){const e=area(key,'pw-form','div',r),i=D.createElement('input');i.className='pw-input';i.type='text';i.setAttribute('aria-label',label);i.placeholder=label;i.maxLength=id==='joinCodeInput'?500: id==='guessInput'?60:16;i.value=el(id)?.value||'';i.autocomplete='off';i.style.fontSize=Math.max(12,Math.min((r||model.areas[key])[3]*.52,24))+'px';i.oninput=()=>setInput(id,i.value);i.onchange=()=>setInput(id,i.value,'change');e.append(i);nodes[key]=i;return i}
function send(){const i=nodes.input;if(!i||!i.value.trim())return;el('guessInput').value=i.value;el('guessForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}));if(!el('guessInput').value)i.value='';update()}
function header(){for(const [k,id,n]of [['back','backBtn','Back'],['mic','micBtn','Microphone'],['deafen','deafenBtn','Deafen']])if(model.buttons[k])artBtn(k,n,id)}
const keys=[['setMaxPlayers','Players','maxPlayers'],['setDrawTime','Draw Time','drawTime'],['setRounds','Rounds','rounds'],['setGameMode','Game Mode','gameMode'],['setHints','Hints','hints']];
function settings(){for(let i=0;i<5;i++){const [id,label,key]=keys[i],e=area('setting'+i,'pw-value','select',model.buttons['setting'+i]);e.style.backgroundImage='url('+A+kind+'-setting'+i+'.png)';e.style.fontSize=Math.min(model.buttons['setting'+i][3]*.48,model.buttons['setting'+i][2]*.19)+'px';e.setAttribute('aria-label',label);for(const o of el(id).options){const op=D.createElement('option');op.value=o.value;op.textContent=o.value;e.append(op)}e.value=String(state?.settings?.[key]??el(id).value);e.onchange=()=>{if(isHost&&!isMirrorTab){setInput(id,e.value,'change');update()}}}}
function players(){area('players','pw-player-area')}
function chat(){area('chat','pw-chat-area');const i=input('input',kind.startsWith('drawing')?'Type your guess...':'Type a message...','guessInput');i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}});slice('send','Send message',send)}
function playerList(){
 if(!nodes.players)return;
 const raw=(state?.players||[]).filter(p=>p&&p.connected!==false&&!(kind.startsWith('drawing')&&state.drawerId===myId&&p.id===myId));
 const ids=new Set(),codes=new Set(), ps=raw.filter(p=>{const k=p.friendCode||'';if(ids.has(p.id)||(k&&codes.has(k)))return false;ids.add(p.id);if(k)codes.add(k);return true});
 const next=JSON.stringify(ps.map(p=>[p.id,p.name,p.score,p.host,p.avatar,p.mic,p.deafened,p.id===myId]));
 if(sig.players===next)return;sig.players=next;
 const box=nodes.players;const oldScroll=box.scrollTop;box.replaceChildren();
 for(const p of ps){const b=D.createElement('button');b.type='button';b.className='pw-player';b.setAttribute('aria-label','View '+p.name);const av=D.createElement('span');av.className='pw-player-avatar';setAvatar(av,p.avatar);const v=D.createElement('span');v.className='pw-player-info';v.textContent=(p.host?'👑 ':'')+p.name+(p.id===myId?' (You)':'');if(kind.startsWith('drawing')){const score=D.createElement('small');score.className='pw-player-score';score.textContent=(p.score||0)+' pts';v.append(score)}b.append(av,v);b.onclick=()=>{openProfile(p);update()};box.append(b)}
 box.scrollTop=oldScroll;
}
function chatList(){if(!nodes.chat)return;const cb=el('chatBox');const messages=[...cb.children].slice(-100).map(x=>x.textContent.trim()).filter(Boolean);const k=JSON.stringify(messages);if(sig.chat===k)return;sig.chat=k;let b=nodes.chat;const pinned=b.scrollHeight-b.scrollTop-b.clientHeight<25;const old=b.scrollTop;b.replaceChildren(...messages.map(x=>{let n=D.createElement('span');n.className='pw-message';n.textContent=x;return n}));b.scrollTop=pinned?b.scrollHeight:old}
function fit(){if(!model)return;const r=frame.getBoundingClientRect();let f=Math.min(r.width/model.w,r.height/model.h);stage.style.width=model.w+'px';stage.style.height=model.h+'px';stage.style.transform='translate(-50%,-50%) scale('+Math.max(.01,f)+')';stage.dataset.scale=f;try{boardRect=null}catch(e){}}
function wide(){const r=frame.getBoundingClientRect();return r.width>=r.height*1.05}
function getKind(){
 if(show('identityModal'))return 'identity';
 if(show('inviteModal'))return 'invite';
 if(show('profileModal'))return 'profile';
 if(currentScreen==='settings')return 'options';
 if(currentScreen==='home'){
  if(show('playPanel'))return playView==='friend'?'friend':playView==='join'?'join':'play';
  if(show('howtoCard'))return 'howto';
  if(show('recordPanel'))return 'record';
  return wide()?'home-pc':'home-phone'
 }
 if(!state)return 'connecting';
 if(state.phase==='lobby')return wide()?'lobby-pc':'lobby-phone';
 if(state.phase==='choosing')return 'choose';
 if(state.phase==='podium')return 'winner';
 return wide()&&art['drawing-pc']?'drawing-pc':'drawing';
}
function drawTools(){
 const col=['#ff0000','#ff7f00','#ffff00','#00c000','#00b0f0','#0040ff','#8000ff','#ff00bf','#a0522d','#000000'];
 if(kind==='drawing-pc'){
  const b=model.areas.pcTools;const w=b[2]/10;
  for(let i=0;i<10;i++)slice('color'+i,'Color '+col[i],()=>{colour=col[i];update()},'',[b[0]+i*w,b[1],w,26],A+'drawing-color'+i+'.png');
  for(let i=0;i<5;i++){const key=['brush','fill','eraser','undo','clear'][i];slice(key,key,()=>key==='undo'||key==='clear'?click(key+'Btn'):D.querySelector('[data-tool="'+key+'"]').click(),'', [b[0]+i*b[2]/5,b[1]+28,b[2]/5,40],A+'drawing-'+key+'.png')}
 }else{
  for(let i=0;i<10;i++)slice('color'+i,'Color '+col[i],()=>{colour=col[i];update()});
  for(const k of ['brush','fill','eraser','undo','clear'])slice(k,k,()=>k==='undo'||k==='clear'?click(k+'Btn'):D.querySelector('[data-tool="'+k+'"]').click());
 }
 const sizeRect=kind==='drawing'?[89,565,250,27]:model.areas.brushsize;const r=area('brushsize','pw-range','input',sizeRect);r.type='range';r.min=2;r.max=24;r.step=2;r.value=brushSize;r.setAttribute('aria-label','Brush size');r.oninput=()=>{brushSize=+r.value};
 nodes.colors=col;
}
function build(k){current=k;kind=k;stage.dataset.kind=k;sig={};nodes={};
 if(board.parentElement===stage||stage.contains(board))el('canvasWrap').prepend(board);
 stage.replaceChildren();model=art[k]||art.profile;
 if(k==='identity')model=art.identity||art.profile;if(k==='connecting')model=art['lobby-phone'];
 let img=D.createElement('img');img.className='pw-plate';img.alt='';img.src=A+(k==='connecting'?'lobby-phone':art[k]?k:'profile')+'-plate.png';stage.append(img);
 if(k.startsWith('home')){artBtn('play','PLAY','playBtn');artBtn('howto','How to Play','howtoBtn');artBtn('record','Your Record','homeRecordBtn');artBtn('options','Options','optionsBtn')}
 else if(k==='play'){artBtn('close','Close','playPanelClose');artBtn('quick','Quick Play','quickMatchBtn');artBtn('friend','Play with Friend','playWithFriendBtn')}
 else if(k==='friend'){artBtn('close','Close','playPanelClose');artBtn('create','Create Invite','createInviteBtn');artBtn('join','Join Friend','joinFriendBtn');slice('back','Back',()=>click('playBackArrow'),'',model.areas.back,A+'join-back.png')}
 else if(k==='join'){artBtn('close','Close','playPanelClose');artBtn('back','Back','playBackArrow');artBtn('join','Join room','joinRoomBtn');const i=input('input','Room code or link','joinCodeInput');i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)click('joinRoomBtn')})}
 else if(k==='howto'){artBtn('close','Close','howtoClose')}
 else if(k==='record'){artBtn('close','Close','recordClose');for(const [a,id] of [['games','recGames'],['wins','recWins'],['likes','recLikes'],['dislikes','recDislikes']])output(a,el(id).textContent,null,true,29)}
 else if(k==='options'){
  artBtn('close','Close Options','optionsClose');artBtn('random','Random avatar','avatarRandom2');slice('photo','Choose photo',()=>el('avatarPhotoInput').click());picture('avatar',avatar);input('name','Your username','settingsNameInput');
  for(const [a,id,type]of [['music','musicInput','range'],['sound','volumeInput','range'],['mute','muteInput','checkbox'],['voice','voiceAnnounceInput','checkbox']]){const e=area(a,type==='range'?'pw-range':'pw-switch','input');e.type=type;e.setAttribute('aria-label',a);if(type==='range'){e.min=0;e.max=100;e.step=5;e.value=el(id).value}else e.checked=el(id).checked;e.oninput=()=>{setInput(id,type==='range'?e.value:e.checked);setInput(id,type==='range'?e.value:e.checked,'change')}}
 }
 else if(k==='identity'){
  slice('close','Cancel',()=>click('identityClose'),'',model.buttons.close,A+'identity-close.png');picture('avatar',avatar);input('name','Your username','nameInput');slice('random','Random avatar',()=>click('avatarRandom'));slice('photo','Photo',()=>el('avatarPhotoInput').click());slice('save','Save username',()=>click('saveUsernameBtn'),'Save',model.buttons.save,A+'lobby-phone-setting0.png');output('title','Username',model.areas.title,true,40);const t=area('status','pw-status','div',model.areas.status);t.textContent='Choose your name and avatar';nodes.name.addEventListener('keydown',e=>{if(e.key==='Enter')click('saveUsernameBtn')})
 }
 else if(k.startsWith('lobby')){
  header();settings();players();chat();artBtn('invite','Invite friends','copyInviteBtn');artBtn('start','Start Game','startGameBtn');
 }
 else if(k==='connecting'){
  // no baked controls on a connecting screen: use a separate clean card
  stage.replaceChildren();const t=area('status','pw-status','div',[45,420,414,230]);t.textContent='Connecting to room…';plain('back','Cancel',()=>click('joiningCancelBtn'),[150,670,200,55]);
 }
 else if(k==='choose'){
  header();const drawer=state?.drawerId===myId&&!isMirrorTab;
  if(drawer){slice('refresh','Refresh words',()=>D.querySelector('#overlay .refresh-words-btn')?.click());for(let i=0;i<3;i++)slice('word'+i,'Word '+(i+1),()=>D.querySelectorAll('#overlay .word-choices button')[i]?.click(),'…')}
  else {area('refreshCover','pw-status','div',model.buttons.refresh);const t=area('waiting','pw-status','div',[65,357,381,424]);t.textContent=(state?.players.find(p=>p.id===state.drawerId)?.name||'Drawer')+' is choosing a word';}
 }
 else if(k.startsWith('drawing')){
  header();const wrap=area('board','pw-board');wrap.append(board);board.classList.remove('hidden');if(kind==='drawing-pc'){for(const k of ['timer','hint']){const im=area(k+'skin','pw-timer-skin','img',k==='timer'?[617,25,102,67]:[720,25,147,67]);im.src=A+'drawing-'+k+'-skin.png';im.alt=''}}output('timer','80',null,true,kind==='drawing-pc'?24:28);output('hint','—',null,true,kind==='drawing-pc'?21:25);
  players();chat();
  if(kind==='drawing-pc'){artBtn('invite','Invite friends','copyInviteBtn')}
  if(canDraw()){if(kind==='drawing-pc'){area('pcToolSurface','pw-status','div',[270,352,363,78]);}drawTools();if(kind==='drawing')slice('invite','Invite friends',()=>click('copyInviteBtn'),'', [350,561,93,35],A+'lobby-phone-invite.png')}
  else{if(kind==='drawing'){area('unusedPalette','pw-status','div',[65,516,377,78]);area('unusedTools','pw-status','div',[64,599,382,58]);}if(kind==='drawing-pc'){artBtn('like','Like','rateUpBtn');artBtn('dislike','Dislike','rateDownBtn')}else{slice('like','Like',()=>click('rateUpBtn'),'', [65,599,182,57],A+'drawing-pc-like.png');slice('dislike','Dislike',()=>click('rateDownBtn'),'', [258,599,182,57],A+'drawing-pc-dislike.png');slice('invite','Invite friends',()=>click('copyInviteBtn'),'', [270,555,169,42],A+'lobby-phone-invite.png')}}
  if(state?.phase==='turnEnd'){const t=area('roundEnd','pw-status','div',kind==='drawing-pc'?[340,160,220,72]:[100,300,306,94]);t.textContent='Round complete! '+(state.lastWord||'')}
 }
 else if(k==='winner'){header();for(let i=1;i<=3;i++){const n=area('top'+i,'pw-podium');let a=D.createElement('div');a.className='pw-avatar';let name=D.createElement('strong');let score=D.createElement('span');n.append(a,name,score);n.face=a;n.nameBox=name;n.scoreBox=score;n.dataset.rank=i}area('rest','pw-rest');artBtn('again','Play Again','victoryAgainBtn');artBtn('home','Home','victoryHomeBtn')}
 else if(k==='invite'){artBtn('close','Close Invite','inviteClose');artBtn('copylink','Copy Link','inviteCopyLinkBtn');artBtn('copycode','Copy Code','inviteCopyCodeBtn');output('code',el('inviteRoomCode').textContent,null,false,86);const root=area('link','pw-form');const i=D.createElement('input');i.readOnly=true;i.className='pw-input';i.value=el('inviteModalLink').value;i.setAttribute('aria-label','Room invite link');i.style.fontSize='22px';i.onfocus=()=>i.select();root.append(i);nodes.link=i}
 else if(k==='profile'){artBtn('close','Close','profileClose');artBtn('close2','Close','profileClose');artBtn('kick','Kick player','profileKick');picture('avatar',profilePlayer?.avatar||avatar);output('name',profilePlayer?.name||'',null,false,48);for(const a of ['games','wins','likes','dislikes'])output(a,'0',null,true,46)}
 fit();
}
function sync(){if(kind.startsWith('lobby')){for(let i=0;i<5;i++){const x=nodes['setting'+i],[id,,k]=keys[i];if(x&&D.activeElement!==x)x.value=String(state?.settings?.[k]??el(id).value);if(x)x.disabled=!isHost||isMirrorTab||!roomConfirmed}
 const count=(state?.players||[]).filter(p=>p.connected!==false).length;nodes.start.disabled=!isHost||isMirrorTab||!roomConfirmed||count<2;nodes.start.setAttribute('aria-label',!isHost?'Waiting for host':count<2?'Need 2+ players':'Start Game');}
 if(nodes.players)playerList();if(nodes.chat)chatList();
 if(nodes.mic)nodes.mic.setAttribute('aria-pressed',String(!!micOn));if(nodes.deafen)nodes.deafen.setAttribute('aria-pressed',String(!!deafened));
 if(kind==='choose'&&nodes.word0){const words=[...D.querySelectorAll('#overlay .word-choices button')].map(b=>b.textContent);for(let i=0;i<3;i++){let b=nodes['word'+i];b.caption.textContent=words[i]||'…';b.disabled=!words[i];b.setAttribute('aria-label',words[i]||'Waiting for word');b.caption.style.fontSize=(words[i]?.length>18?30:38)+'px'}nodes.refresh.disabled=!!state.wordRefreshUsed}
 if(kind.startsWith('drawing')){
  nodes.timer.textContent=el('timerText').textContent;
  const isDrawer=state?.drawerId===myId&&!isMirrorTab;nodes.hint.textContent=isDrawer?(state.word||'—'):(el('hintText').textContent||'—');nodes.hint.style.fontSize=Math.min(kind==='drawing-pc'?21:25,(kind==='drawing-pc'?125:155)/Math.max(3,nodes.hint.textContent.length)*1.7)+'px';
  if(nodes.colors)for(let i=0;i<nodes.colors.length;i++)nodes['color'+i].setAttribute('aria-pressed',String(colour===nodes.colors[i]));
  if(nodes.brush)for(const k of ['brush','fill','eraser'])nodes[k].setAttribute('aria-pressed',String(tool===k));
  if(nodes.input){nodes.input.disabled=!!el('guessInput').disabled;nodes.input.placeholder=isDrawer?'Type a message...':'Type your guess...'}
 }
 if(kind==='record')for(const [a,id]of [['games','recGames'],['wins','recWins'],['likes','recLikes'],['dislikes','recDislikes']])nodes[a].textContent=el(id).textContent;
 if(kind==='options'||kind==='identity')setAvatar(nodes.avatar,avatar);
 if(kind==='invite'){nodes.code.textContent=el('inviteRoomCode').textContent;nodes.link.value=el('inviteModalLink').value;for(const [k,id]of [['copylink','inviteCopyLinkBtn'],['copycode','inviteCopyCodeBtn']]){let b=nodes[k];if(el(id).textContent.includes('Copied!'))b.setAttribute('aria-label','Copied!');else b.setAttribute('aria-label',k==='copylink'?'Copy Link':'Copy Code')}}
 if(kind==='profile'&&profilePlayer){const p=profilePlayer,r=p.id===myId?myRecord():p;nodes.name.textContent=p.name;for(const a of ['games','wins','likes','dislikes'])nodes[a].textContent=r[a]??'—';nodes.kick.disabled=!isHost||p.host||p.id===myId}
 if(kind==='winner'){
  const raw=state?.podiumSnapshot||state?.players||[],seen=new Set(),sorted=raw.filter(p=>{let k=p.friendCode||p.id;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  for(let i=1;i<=3;i++){const n=nodes['top'+i],p=sorted[i-1];n.hidden=!p;if(p){setAvatar(n.face,p.avatar||state.players.find(x=>x.id===p.id)?.avatar||{style:p.style||0,photo:p.photo||''});n.nameBox.textContent=p.name;n.nameBox.style.fontSize=Math.min(24,Math.max(13,155/Math.max(6,p.name.length)))+'px';n.scoreBox.textContent=p.score+' pts'}}
  nodes.rest.textContent=sorted.slice(3).map((p,i)=>(i+4)+'. '+p.name+' '+p.score+' pts').join(' · ');nodes.again.disabled=!isHost;
 }
}
function update(){if(updateQueued)return;updateQueued=true;requestAnimationFrame(()=>{updateQueued=false;try{const k=getKind(),phase=state?.phase||'',room=roomCode||'',variant=k.startsWith('drawing')?String(canDraw())+'|'+phase:k==='choose'?String(state?.drawerId===myId&&!isMirrorTab):'';const key=k+'|'+variant;if(key!==lastRoom||phase!==lastPhase){lastRoom=key;lastPhase=phase;build(k)}sync();fit()}catch(err){console.error('Paint World UI',err)}})}
window.addEventListener('resize',update);window.visualViewport?.addEventListener('resize',update);
setInterval(update,120);update();
})();
