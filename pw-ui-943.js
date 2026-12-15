/* Paint World UI, BUILD943. Only actual reference slices or native controls
   are visible. The BUILD938 engine DOM is inert, kept for API compatibility. */
(()=>{'use strict';
window.PW_UI_BUILD='20261215-943';
if(!window.pw943Ready())return;
const D=document,A='assets/pw941/',B='assets/pw943/',art=window.PW_ART,el=id=>D.getElementById(id);
const asset=(name)=>((name.startsWith('choose-pc-')||name==='drawing-pc-plate.png'||name==='drawing-timer-skin.png'||name==='drawing-hint-skin.png')?B:A)+name;
const qa=!!window.__dgTestMode;
const app=D.createElement('div');app.id='pw-app';if(qa)app.classList.add('qa');
const nav=D.createElement('nav');nav.id='pw-qa';nav.setAttribute('aria-label','Preview frame navigation');nav.hidden=!qa;nav.dataset.build='20261215-943';if(qa){const v=D.createElement('span');v.textContent='BUILD943';nav.append(v)}
const views=['home','play','friend','join','howto','record','options','identity','lobby','solo','choose','drawing','guessing','winner','invite','profile'];
for(const v of views){const b=D.createElement('button');b.type='button';b.textContent=v==='solo'?'Solo lobby':v[0].toUpperCase()+v.slice(1);if(v===window.__dgTestMode)b.setAttribute('aria-current','page');b.onclick=()=>{const u=new URL(location.href);u.search='';u.searchParams.set('test',v);location.href=u};nav.append(b)}
app.append(nav);const frame=D.createElement('div');frame.id='pw-frame';app.append(frame);const backdrop=D.createElement('canvas');backdrop.id='pw-backdrop';backdrop.setAttribute('aria-hidden','true');frame.append(backdrop);const stage=D.createElement('main');stage.id='pw-stage';frame.append(stage);D.body.append(app);const stamp=D.createElement('span');stamp.id='pw-build';stamp.textContent='BUILD943';stamp.setAttribute('aria-label','Loaded build 943');D.body.append(stamp);
let current='',sig={},nodes={},model=null,kind='',lastRoom='',lastPhase='',updateQueued=false;
let backdropKey='',backdropJob=0;const backgrounds={};
function loaded(url){if(!backgrounds[url])backgrounds[url]=new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src=url});return backgrounds[url]}
function backdropPaint(w,h,f){
 const key=kind+'|'+w+'|'+h+'|'+f;if(key===backdropKey)return;backdropKey=key;const token=++backdropJob;
 const ratio=w/h,scene=ratio>1.95?'wide':ratio>1.35?'169':ratio>1.08?'43':ratio>.85?'square':ratio>.65?'tablet':ratio>.49?'tall':'xtall';
 const plate=stage.querySelector('.pw-plate');const url=plate?.src;
 Promise.all([loaded('assets/bg-islands-'+scene+'.webp'),url?loaded(url):Promise.resolve(null)]).then(([bg,skin])=>{
  if(token!==backdropJob)return;
  // Existing clean art is used only outside the complete, aspect-preserved reference stage.
  // A narrow edge blend uses existing boundary pixels, not a stretched whole photograph.
  const d=Math.min(1,1350/Math.max(w,h)),W=Math.max(1,Math.round(w*d)),H=Math.max(1,Math.round(h*d));
  backdrop.width=W;backdrop.height=H;const c=backdrop.getContext('2d');c.fillStyle='#a7d1ea';c.fillRect(0,0,W,H);
  if(bg){const scale=Math.max(W/bg.width,H/bg.height);c.drawImage(bg,(W-bg.width*scale)/2,(H-bg.height*scale)/2,bg.width*scale,bg.height*scale)}
  if(!skin)return;
  const sw=model.w*f*d,sh=model.h*f*d,x=(W-sw)/2,y=(H-sh)/2,edge=Math.min(52,Math.max(10,Math.round(Math.min(W,H)*.08)));
  // match the reference boundary exactly and fade reflected edge pixels into continuous scene.
  const drawEdge=(sx,sy,ssw,ssh,dx,dy,dw,dh,axis,reverse)=>{
   if(dw<=0||dh<=0)return;const layer=D.createElement('canvas');layer.width=Math.max(1,Math.ceil(dw));layer.height=Math.max(1,Math.ceil(dh));const lc=layer.getContext('2d');
   lc.save();if(axis==='x'){lc.translate(layer.width,0);lc.scale(-1,1)}else{lc.translate(0,layer.height);lc.scale(1,-1)}
   lc.drawImage(skin,sx,sy,ssw,ssh,0,0,layer.width,layer.height);lc.restore();
   lc.globalCompositeOperation='destination-in';const g=axis==='x'?lc.createLinearGradient(0,0,layer.width,0):lc.createLinearGradient(0,0,0,layer.height);g.addColorStop(0,reverse?'rgba(0,0,0,1)':'rgba(0,0,0,0)');g.addColorStop(1,reverse?'rgba(0,0,0,0)':'rgba(0,0,0,1)');lc.fillStyle=g;lc.fillRect(0,0,layer.width,layer.height);c.drawImage(layer,dx,dy,dw,dh);
  };
  const ex=Math.min(edge,x),ey=Math.min(edge,y),srcX=Math.max(1,ex/(f*d)),srcY=Math.max(1,ey/(f*d));
  if(ex>0.5){drawEdge(0,0,srcX,skin.height,x-ex,y,ex,sh,'x',false);drawEdge(skin.width-srcX,0,srcX,skin.height,x+sw,y,ex,sh,'x',true)}
  if(ey>0.5){drawEdge(0,0,skin.width,srcY,x,y-ey,sw,ey,'y',false);drawEdge(0,skin.height-srcY,skin.width,srcY,x,y+sh,sw,ey,'y',true)}
 });
}

const show=id=>el(id)&&!el(id).classList.contains('hidden');
const click=id=>{const a=el(id);if(a&&!a.disabled){a.click();update()}};
const setInput=(id,value,event='input')=>{const a=el(id);if(!a)return;if(a.type==='checkbox')a.checked=!!value;else a.value=String(value);a.dispatchEvent(new Event(event,{bubbles:true}));};
const px=(e,r)=>{e.classList.add('pw-placed');Object.assign(e.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});stage.append(e);return e};
const area=(key,cls,tag='div',r)=>{const e=D.createElement(tag);e.className=cls;e.dataset.area=key;nodes[key]=e;return px(e,r||model.areas[key])};
function slice(key,label,fn,caption='',r,src){const e=D.createElement('button');e.type='button';e.className='pw-art-button';e.setAttribute('aria-label',label);e.dataset.control=key;
const im=D.createElement('img');im.src=src||asset(kind+'-'+key+'.png');im.alt='';im.draggable=false;e.append(im);if(caption){const t=D.createElement('span');t.className='pw-caption';t.textContent=caption;t.style.fontSize=Math.min((r||model.buttons[key])[3]*.44,(r||model.buttons[key])[2]*.20)+'px';e.append(t);e.caption=t}e.onclick=()=>{fn?.();update()};nodes[key]=e;return px(e,r||model.buttons[key])}
const artBtn=(key,label,id)=>slice(key,label,()=>click(id));
function plain(key,label,fn,r,teal=false){const b=area(key,'pw-pill'+(teal?' teal':''),'button',r);b.type='button';b.textContent=label;b.onclick=()=>{fn();update()};b.setAttribute('aria-label',label);return b}
function picture(key,avatarData,r){const b=area(key,'pw-avatar','div',r);setAvatar(b,avatarData);return b}
function setAvatar(e,a){let v=cleanAvatar(a||avatar);let src=v.photo||'assets/avatar-'+v.style+'.webp';if(e.dataset.src===src)return;e.dataset.src=src;const img=D.createElement('img');img.src=src;img.alt='';e.replaceChildren(img)}
function output(key,value,r,white=false,fs){const e=area(key,'pw-number'+(white?' pw-white':''),'output',r);e.textContent=value;e.style.fontSize=(fs||Math.min((r||model.areas[key])[3]*.8,34))+'px';return e}
function input(key,label,id,r){const e=area(key,'pw-form','div',r),i=D.createElement('input');i.className='pw-input';i.type='text';i.setAttribute('aria-label',label);i.placeholder=label;i.maxLength=id==='joinCodeInput'?500: id==='guessInput'?60:16;i.value=el(id)?.value||'';i.autocomplete='off';i.style.fontSize=Math.max(12,Math.min((r||model.areas[key])[3]*.40,kind==='lobby-pc'?16:19))+'px';i.oninput=()=>setInput(id,i.value);i.onchange=()=>setInput(id,i.value,'change');e.append(i);nodes[key]=i;return i}
function send(){const i=nodes.input;if(!i||!i.value.trim())return;if(window.PW_GAME.submit(i.value)){i.value='';el('guessInput').value='';}update()}
function header(){for(const [k,id,n]of [['back','backBtn','Back'],['mic','micBtn','Microphone'],['deafen','deafenBtn','Deafen']])if(model.buttons[k]){if(k==='back')slice(k,n,()=>PW_GAME.leave());else artBtn(k,n,id)}}
const keys=[['setMaxPlayers','Players','maxPlayers'],['setDrawTime','Draw Time','drawTime'],['setRounds','Rounds','rounds'],['setGameMode','Game Mode','gameMode'],['setHints','Hints','hints']];
let settingMenu=null;
function closeSetting(returnFocus=false){if(!settingMenu)return;const {button,menu}=settingMenu;settingMenu=null;menu.remove();button.setAttribute('aria-expanded','false');if(returnFocus&&button.isConnected)button.focus();}
function openSetting(i,button){
 if(button.disabled)return;if(settingMenu?.button===button){closeSetting(true);return}closeSetting();
 const [id,label,k]=keys[i],r=model.buttons['setting'+i],scale=+stage.dataset.scale||1;
 const menu=D.createElement('div');menu.className='pw-setting-menu';menu.id='pw-setting-menu';menu.setAttribute('role','listbox');menu.setAttribute('aria-label',label+' options');
 const width=Math.min(model.w-16,Math.max(r[2],170,170/scale)),height=Math.min(model.h*.56,440/scale);
 const x=kind==='lobby-pc'?Math.min(model.w-width-8,r[0]+r[2]+10):Math.max(8,Math.min(model.w-width-8,r[0]+r[2]-width));
 const y=Math.max(8,Math.min(model.h-height-8,r[1]));
 Object.assign(menu.style,{left:x+'px',top:y+'px',width:width+'px',maxHeight:height+'px',fontSize:Math.max(18,14/scale)+'px'});
 let active;for(const o of el(id).options){const b=D.createElement('button');b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',String(o.value===button.dataset.value));b.textContent=o.value;b.dataset.value=o.value;b.style.minHeight=Math.max(34,37/scale)+'px';
 b.onclick=()=>{if(isHost&&!isMirrorTab&&roomConfirmed){setInput(id,o.value,'change');closeSetting(true);update()}};menu.append(b);if(o.value===button.dataset.value)active=b}
 stage.append(menu);settingMenu={button,menu};button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls',menu.id);
 menu.addEventListener('keydown',e=>{const opts=[...menu.children],j=opts.indexOf(D.activeElement);let n;if(e.key==='Escape'){e.preventDefault();closeSetting(true);return}if(e.key==='ArrowDown')n=Math.min(opts.length-1,j+1);else if(e.key==='ArrowUp')n=Math.max(0,j-1);else if(e.key==='Home')n=0;else if(e.key==='End')n=opts.length-1;else return;e.preventDefault();opts[n].focus()});
 (active||menu.firstElementChild)?.focus({preventScroll:true});active?.scrollIntoView({block:'nearest'});
}
D.addEventListener('pointerdown',e=>{if(settingMenu&&!settingMenu.menu.contains(e.target)&&!settingMenu.button.contains(e.target))closeSetting()});
function settings(){for(let i=0;i<5;i++){const [id,label,key]=keys[i],e=area('setting'+i,'pw-value','button',model.buttons['setting'+i]);e.type='button';e.dataset.control='setting'+i;e.style.backgroundImage='url('+A+kind+'-setting'+i+'.png)';e.style.fontSize=Math.min(model.buttons['setting'+i][3]*.48,model.buttons['setting'+i][2]*.19)+'px';e.setAttribute('aria-label',label);e.setAttribute('aria-haspopup','listbox');e.setAttribute('aria-expanded','false');e.dataset.value=String(state?.settings?.[key]??el(id).value);e.textContent=e.dataset.value;e.onclick=()=>openSetting(i,e);e.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'){ev.preventDefault();openSetting(i,e)}if(ev.key==='Escape')closeSetting(true)})}}

function players(){area('players','pw-player-area')}
const placeholderMeasure=D.createElement('canvas').getContext('2d');
function fitChatPlaceholder(){
 const i=nodes.input;if(!i||!i.clientWidth)return;
 const factor=+stage.dataset.scale||1;const st=getComputedStyle(i),avail=Math.max(0,i.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight)-8);
 const drawingView=kind.startsWith('drawing'),drawer=drawingView&&pwDrawerRole();
 const phrases=drawingView&&!drawer?['Type your guess…','Your guess…','Guess…']:['Type a message…','Message…','Chat…'];
 const min=Math.max(13,11/factor),max=Math.max(min,16);
 const measure=(text,size)=>{placeholderMeasure.font='600 '+size+'px FredokaPW, system-ui, sans-serif';return placeholderMeasure.measureText(text).width};
 let selected=phrases.find(t=>measure(t,min)<=avail)||phrases.at(-1);
 let size=Math.max(10,Math.min(max,i.clientHeight*.49));while(size>10&&measure(selected,size)>avail)size-=.5;
 i.style.fontSize=size+'px';i.placeholder=selected;
}
function chat(){area('chat','pw-chat-area');const i=input('input',kind.startsWith('drawing')?'Type your guess...':'Type a message...','guessInput');i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}});slice('send','Send message',send)}
function playerList(){
 if(!nodes.players)return;
 const raw=(state?.players||[]).filter(p=>p&&(p.connected!==false||(kind.startsWith('drawing')&&(state.order||[]).includes(p.id))));
 const ids=new Set(),codes=new Set(), ps=raw.filter(p=>{const k=normalizeShortCode(p.friendCode)||'';if(ids.has(p.id)||(k&&codes.has(k)))return false;ids.add(p.id);if(k)codes.add(k);return true});
 const next=JSON.stringify(ps.map(p=>[p.id,p.name,p.score,p.host,p.avatar,p.mic,p.deafened,p.id===myId,p.connected]));
 if(sig.players===next)return;sig.players=next;
 const box=nodes.players;const oldScroll=box.scrollTop;box.replaceChildren();
 for(const p of ps){const b=D.createElement('button');b.type='button';b.className='pw-player';b.setAttribute('aria-label','View '+p.name);const av=D.createElement('span');av.className='pw-player-avatar';setAvatar(av,p.avatar);const v=D.createElement('span');v.className='pw-player-info';const line=D.createElement('span');line.className='pw-player-name-row';if(p.host){const crown=D.createElement('span');crown.className='pw-host-crown';crown.textContent='👑';crown.setAttribute('aria-label','Host');line.append(crown)}const name=D.createElement('span');name.className='pw-player-name';name.textContent=p.name+(p.id===myId?' (You)':'');line.append(name);v.append(line);if(p.connected===false){const status=D.createElement('small');status.className='pw-player-reconnect';status.textContent='Reconnecting…';v.append(status)}if(kind.startsWith('drawing')){const score=D.createElement('small');score.className='pw-player-score';score.textContent=((p.score||0)+(state?.phase==='drawing'?(state.turnPoints?.[p.id]||0):0))+' pts';v.append(score)}b.append(av,v);b.onclick=()=>{openProfile(p);update()};box.append(b)}
 box.scrollTop=oldScroll;
}
function chatList(){if(!nodes.chat)return;const cb=el('chatBox');const messages=[...cb.children].slice(-100).map(x=>x.textContent.trim()).filter(Boolean);const k=JSON.stringify(messages);if(sig.chat===k)return;sig.chat=k;let b=nodes.chat;const pinned=b.scrollHeight-b.scrollTop-b.clientHeight<25;const old=b.scrollTop;b.replaceChildren(...messages.map(x=>{let n=D.createElement('span');n.className='pw-message';n.textContent=x;return n}));b.scrollTop=pinned?b.scrollHeight:old}
function fit(){if(!model)return;const vv=window.visualViewport;const vh=vv&&vv.height<innerHeight-40?vv.height:innerHeight;app.style.height=vh+'px';const r=frame.getBoundingClientRect();let f=Math.min(r.width/model.w,r.height/model.h);const transform='translate(-50%,-50%) scale('+Math.max(.01,f)+')';if(stage.style.transform!==transform||stage.style.width!==model.w+'px'||stage.style.height!==model.h+'px'){stage.style.width=model.w+'px';stage.style.height=model.h+'px';stage.style.transform=transform;stage.dataset.scale=f;try{boardRect=null}catch(e){}}backdropPaint(r.width,r.height,f)}

function wide(){const w=document.documentElement.clientWidth||innerWidth,h=document.documentElement.clientHeight||innerHeight;return w>=h*1.05}
function getKind(){
 if(inRoom&&roomConfirmed&&state?.phase==='podium')return 'winner';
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
 if(!state||!roomConfirmed&&inRoom&&!isHost)return 'connecting';
 if(state.phase==='lobby')return wide()?'lobby-pc':'lobby-phone';
 if(state.phase==='choosing')return wide()?'choose-pc':'choose';
 if(state.phase==='podium')return 'winner';
 return wide()&&art['drawing-pc']?'drawing-pc':'drawing';
}
function drawTools(){
 const col=['#ff0000','#ff7f00','#ffff00','#00c000','#00b0f0','#0040ff','#8000ff','#ff00bf','#a0522d','#000000'];
 if(kind==='drawing-pc'){
  const b=model.areas.pcTools;const w=b[2]/10;
  for(let i=0;i<10;i++){const size=Math.min(w-3,21);slice('color'+i,'Color '+col[i],()=>{colour=col[i];update()},'',[b[0]+i*w+(w-size)/2,b[1],size,size],A+'drawing-color'+i+'.png')}
  for(let i=0;i<5;i++){const key=['brush','fill','eraser','undo','clear'][i];slice(key,key,()=>key==='undo'||key==='clear'?click(key+'Btn'):PW_GAME.setTool(key),'', [b[0]+i*b[2]/5+(b[2]/5-39)/2,b[1]+39,39,29],A+'drawing-'+key+'.png')}
 }else{
  for(let i=0;i<10;i++)slice('color'+i,'Color '+col[i],()=>{colour=col[i];update()});
  for(const k of ['brush','fill','eraser','undo','clear'])slice(k,k,()=>k==='undo'||k==='clear'?click(k+'Btn'):PW_GAME.setTool(k));
 }
 const sizeRect=kind==='drawing'?[89,565,240,27]:model.areas.brushsize;const r=area('brushsize','pw-range','input',sizeRect);r.type='range';r.min=2;r.max=24;r.step=2;r.value=brushSize;r.setAttribute('aria-label','Brush size');r.oninput=()=>{brushSize=+r.value};
 nodes.colors=col;
}
function build(k){closeSetting();current=k;kind=k;stage.dataset.kind=k;stage.dataset.build='20261215-943';stage.dataset.viewport=wide()?'landscape':'portrait';sig={};nodes={};
 if(board.parentElement===stage||stage.contains(board))el('canvasWrap').prepend(board);
 stage.replaceChildren();model=art[k]||art.profile;
 if(k==='identity')model=art.identity||art.profile;if(k==='connecting')model=art['lobby-phone'];
 let img=D.createElement('img');img.className='pw-plate';img.alt='';img.src=asset((k==='connecting'?'lobby-phone':art[k]?k:'profile')+'-plate.png');stage.append(img);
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
 else if(k.startsWith('choose')){
  header();const drawer=state?.drawerId===myId&&!isMirrorTab;
  if(drawer){slice('refresh','Refresh words',()=>PW_GAME.refresh());for(let i=0;i<3;i++)slice('word'+i,'Word '+(i+1),()=>PW_GAME.choose(state?.choices?.[i]),'…')}
  else {if(k==='choose')area('refreshCover','pw-status','div',model.buttons.refresh);const t=area('waiting','pw-status pw-waiting','div',model.areas.waiting);t.textContent=(state?.players.find(p=>p.id===state.drawerId)?.name||'Drawer')+' is choosing a word…';}
 }
 else if(k.startsWith('drawing')){
  header();const wrap=area('board','pw-board');wrap.append(board);board.classList.remove('hidden');board.removeAttribute('style');if(board.width!==800||board.height!==600){board.width=800;board.height=600;redrawAll()}else if(!drawing)redrawAll();for(const k of ['timer','hint']){const im=area(k+'skin','pw-timer-skin','img',model.areas[k+'Skin']);im.src=asset('drawing-'+k+'-skin.png');im.alt=''}output('timer','80',null,true,kind==='drawing-pc'?18:28);output('hint','—',null,true,kind==='drawing-pc'?18:25);
  players();chat();
  if(kind==='drawing-pc'){artBtn('invite','Invite friends','copyInviteBtn')}
  if(pwDrawerRole()){if(kind==='drawing-pc'){area('pcToolSurface','pw-status','div',[270,352,363,69]);}drawTools();if(kind==='drawing')slice('invite','Invite friends',()=>click('copyInviteBtn'),'', [350,561,93,35],A+'lobby-phone-invite.png')}
  else{if(kind==='drawing'){area('unusedPalette','pw-status','div',[65,516,377,78]);area('unusedTools','pw-status','div',[64,599,382,58]);}if(kind==='drawing-pc'){artBtn('like','Like','rateUpBtn');artBtn('dislike','Dislike','rateDownBtn')}else{slice('like','Like',()=>click('rateUpBtn'),'', [65,599,182,57],A+'drawing-pc-like.png');slice('dislike','Dislike',()=>click('rateDownBtn'),'', [258,599,182,57],A+'drawing-pc-dislike.png');slice('invite','Invite friends',()=>click('copyInviteBtn'),'', [270,555,169,42],A+'lobby-phone-invite.png')}}
  if(state?.phase==='turnEnd'){const t=area('roundEnd','pw-status','div',kind==='drawing-pc'?[340,160,220,72]:[100,300,306,94]);t.textContent='Round complete! '+(state.lastWord||'')}
 }
 else if(k==='winner'){header();for(let i=1;i<=3;i++){const n=area('top'+i,'pw-podium');let a=D.createElement('div');a.className='pw-avatar';let name=D.createElement('strong');let score=D.createElement('span');n.append(a,name,score);n.face=a;n.nameBox=name;n.scoreBox=score;n.dataset.rank=i}area('rest','pw-rest');slice('again','Play Again',()=>{if(isHost&&state?.phase==='podium')backToLobby()});slice('home','Home',()=>PW_GAME.leave())}
 else if(k==='invite'){artBtn('close','Close Invite','inviteClose');artBtn('copylink','Copy Link','inviteCopyLinkBtn');artBtn('copycode','Copy Code','inviteCopyCodeBtn');output('code',el('inviteRoomCode').textContent,null,false,86);const root=area('link','pw-form');const i=D.createElement('input');i.readOnly=true;i.className='pw-input';i.value=el('inviteModalLink').value;i.setAttribute('aria-label','Room invite link');i.style.fontSize='22px';i.onfocus=()=>i.select();root.append(i);nodes.link=i}
 else if(k==='profile'){artBtn('close','Close','profileClose');artBtn('close2','Close','profileClose');artBtn('kick','Kick player','profileKick');picture('avatar',profilePlayer?.avatar||avatar);output('name',profilePlayer?.name||'',null,false,48);for(const a of ['games','wins','likes','dislikes'])output(a,'0',null,true,46)}
 backdropKey='';fit();
}
function sync(){if(kind.startsWith('lobby')){for(let i=0;i<5;i++){const x=nodes['setting'+i],[id,,k]=keys[i];if(x){x.dataset.value=String(state?.settings?.[k]??el(id).value);x.textContent=x.dataset.value;x.disabled=!isHost||isMirrorTab||!roomConfirmed;if(x.disabled&&settingMenu?.button===x)closeSetting()}}
 const count=(state?.players||[]).filter(p=>p.connected!==false).length;nodes.start.disabled=!isHost||isMirrorTab||!roomConfirmed||count<2;let status=nodes.start.querySelector('.pw-start-status');if(!status){status=D.createElement('span');status.className='pw-start-status';nodes.start.append(status)}status.textContent=count<2?'Need 2+ players':!isHost?'Waiting for host':'';nodes.start.setAttribute('aria-label',!isHost?'Waiting for host':count<2?'Need 2+ players':!roomConfirmed?'Connecting to room':'Start Game');}
 if(nodes.players)playerList();if(nodes.chat)chatList();
 if(nodes.mic)nodes.mic.setAttribute('aria-pressed',String(!!micOn));if(nodes.deafen)nodes.deafen.setAttribute('aria-pressed',String(!!deafened));
 if(kind.startsWith('choose')&&nodes.word0){const words=Array.isArray(state?.choices)?state.choices:[];for(let i=0;i<3;i++){let b=nodes['word'+i];b.caption.textContent=words[i]||'…';b.disabled=!words[i];b.setAttribute('aria-label',words[i]||'Waiting for word');b.caption.style.fontSize=Math.min(kind==='choose-pc'?25:38,(model.buttons['word'+i][2]*1.62)/Math.max(8,words[i]?.length||8))+'px'}nodes.refresh.disabled=!!state.wordRefreshUsed}
 if(kind.startsWith('drawing')){
  nodes.timer.textContent=el('timerText').textContent;
  const isDrawer=state?.drawerId===myId&&!isMirrorTab;
  // Read the engine's already-masked DOM, not the host's secret word on a guesser view.
  const hinted=el('hintText'),groups=[...hinted.querySelectorAll('.hint-word')];
  const masked=groups.length?groups.map(g=>[...g.querySelectorAll('.hint-char')].map(c=>c.textContent).join('\u2009')).join('  '):hinted.textContent;
  const hint=isDrawer?(state.word||'—'):(masked||'—');
  nodes.hint.textContent=hint;let fs=kind==='drawing-pc'?18:25;const maxW=model.areas.hint[2]-8;
  placeholderMeasure.font='700 '+fs+'px FredokaPW, system-ui, sans-serif';
  while(fs>7&&placeholderMeasure.measureText(hint).width>maxW){fs-=.5;placeholderMeasure.font='700 '+fs+'px FredokaPW, system-ui, sans-serif'}
  nodes.hint.style.fontSize=fs+'px';
  if(nodes.colors)for(let i=0;i<nodes.colors.length;i++)nodes['color'+i].setAttribute('aria-pressed',String(colour===nodes.colors[i]));
  if(nodes.brush)for(const k of ['brush','fill','eraser'])nodes[k].setAttribute('aria-pressed',String(tool===k));
  if(nodes.input){nodes.input.disabled=!roomConfirmed||!inRoom;fitChatPlaceholder()}
 }
 if(kind==='record')for(const [a,id]of [['games','recGames'],['wins','recWins'],['likes','recLikes'],['dislikes','recDislikes']])nodes[a].textContent=el(id).textContent;
 if(kind==='options'||kind==='identity')setAvatar(nodes.avatar,avatar);
 if(kind==='invite'){nodes.code.textContent=el('inviteRoomCode').textContent;nodes.link.value=el('inviteModalLink').value;for(const [k,id]of [['copylink','inviteCopyLinkBtn'],['copycode','inviteCopyCodeBtn']]){let b=nodes[k];if(el(id).textContent.includes('Copied!')){b.setAttribute('aria-label','Copied!');b.dataset.copied='true'}else{b.setAttribute('aria-label',k==='copylink'?'Copy Link':'Copy Code');delete b.dataset.copied}}}
 if(kind==='profile'&&profilePlayer){const p=profilePlayer,r=p.id===myId?myRecord():p;nodes.name.textContent=p.name;for(const a of ['games','wins','likes','dislikes'])nodes[a].textContent=r[a]??'—';nodes.kick.disabled=!isHost||p.host||p.id===myId}
 if(kind==='winner'){
  const raw=state?.podiumSnapshot||state?.players||[],seen=new Set(),sorted=raw.filter(p=>{let k=p.friendCode||p.id;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  for(let i=1;i<=3;i++){const n=nodes['top'+i],p=sorted[i-1];n.hidden=!p;if(p){setAvatar(n.face,p.avatar||state.players.find(x=>x.id===p.id)?.avatar||{style:p.style||0,photo:p.photo||''});n.nameBox.textContent=p.name;n.nameBox.style.fontSize=Math.min(24,Math.max(13,155/Math.max(6,p.name.length)))+'px';n.scoreBox.textContent=p.score+' pts'}}
  nodes.rest.textContent=sorted.slice(3).map((p,i)=>(i+4)+'. '+p.name+' '+p.score+' pts').join(' · ');nodes.again.disabled=!isHost;nodes.again.setAttribute('aria-label',isHost?'Play Again':'Waiting for host');
 }
}
function update(){if(updateQueued)return;updateQueued=true;requestAnimationFrame(()=>{updateQueued=false;try{const k=getKind(),phase=state?.phase||'',room=roomCode||'',variant=k.startsWith('drawing')?String(pwDrawerRole())+'|'+phase+'|'+pwTurnKey():k.startsWith('choose')?String(state?.drawerId===myId&&!isMirrorTab):'';const key=k+'|'+variant+'|'+room;if(key!==lastRoom||phase!==lastPhase){lastRoom=key;lastPhase=phase;build(k)}sync();fit();if(nodes.input)fitChatPlaceholder()}catch(err){console.error('Paint World UI',err)}})}
window.addEventListener('resize',()=>{closeSetting();update()});window.visualViewport?.addEventListener('resize',update);
setInterval(update,120);update();
})();
