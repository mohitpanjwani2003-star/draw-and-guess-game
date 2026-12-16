/* Paint World UI, BUILD943. Only actual reference slices or native controls
   are visible. The BUILD938 engine DOM is inert, kept for API compatibility. */
(()=>{'use strict';
window.PW_UI_BUILD='20261216-970';
if(!window.pw943Ready())return;
const D=document,A='assets/pw941/',B='assets/pw943/',C='assets/pw945/',E='assets/pw946/',F='assets/pw947/',G='assets/pw948/',H='assets/pw949/',J='assets/pw951/',K='assets/pw953/',L='assets/pw955/',M='assets/pw956/',N='assets/pw957/',P='assets/pw958/',Q='assets/pw959/',art=window.PW_ART,el=id=>D.getElementById(id);
const freshAssets=new Set([
 'home-pc-play','home-pc-howto','home-pc-record','home-pc-options',
 'play-close','play-quick','play-friend','friend-close','friend-create','friend-join',
 'join-back','join-close','join-join','howto-close','lobby-pc-start','lobby-pc-invite',
 'lobby-phone-start','lobby-phone-invite','lobby-phone-setting0','lobby-phone-setting1','drawing-pc-invite',
 'winner-again','winner-home','drawing-pc-like','drawing-pc-dislike',
 'invite-close','profile-close','record-close','options-close','identity-close'
]);
const seamAssets=new Set(['home-pc','home-phone','winner'].flatMap(k=>(k==='winner'?['back','mic','deafen','again','home']:['play','howto','record','options']).map(b=>k+'-'+b)).concat(['play-close','play-quick','play-friend','friend-close','friend-create','friend-join','invite-close']));
const revisedAssets=new Set(["friend-close", "friend-create", "friend-join", "home-pc-howto", "home-pc-options", "home-pc-play", "home-pc-record", "howto-close", "options-close", "options-photo", "options-random", "play-close", "play-friend", "play-quick", "record-close"]);
const originalAssetNames=new Set(["options-photo.png", "options-random.png", "join-foreground.png", "home-phone-foreground.png", "home-phone-scene.png", "friend-back.png", "play-close.png", "friend-close.png", "join-close.png", "home-tablet-play.png", "options-close.png", "home-tablet-scene.png", "record-close.png", "howto-foreground.png", "join-back.png", "friend-join.png", "friend-create.png", "home-tablet-record.png", "friend-foreground.png", "record-foreground.png", "home-phone-record.png", "options-foreground.png", "home-phone-howto.png", "play-friend.png", "home-tablet-foreground.png", "play-foreground.png", "join-join.png", "home-phone-options.png", "home-tablet-howto.png", "play-quick.png", "howto-close.png", "home-phone-play.png", "home-tablet-options.png"]);
const asset=(name)=>originalAssetNames.has(name)?'assets/pw964/'+name:(name==='choose-plate.png'?M:name==='drawing-pc-invite.png'?L:revisedAssets.has(name.replace(/\.png$/,''))?F:seamAssets.has(name.replace(/\.png$/,''))?E:freshAssets.has(name.replace(/\.png$/,''))?C:
 (name.startsWith('choose-pc-')||name==='drawing-pc-plate.png'||name==='drawing-timer-skin.png'||name==='drawing-hint-skin.png')?B:A)+name;
const repairedPopupPlates=new Set(['play','friend','howto','record','options']);
const foregrounds=new Set(['home-pc','home-phone','play','friend','join','howto','record','options','profile','invite','winner','winner-pc','drawing-pc','choose-pc','connecting']);
const qa=!!window.__dgTestMode;
const app=D.createElement('div');app.id='pw-app';if(qa)app.classList.add('qa');
const nav=D.createElement('nav');nav.id='pw-qa';nav.setAttribute('aria-label','Preview frame navigation');nav.hidden=!qa;nav.dataset.build='20261216-970';if(qa){const v=D.createElement('span');v.textContent='BUILD970';nav.append(v)}
const views=['home','play','friend','join','howto','record','options','identity','lobby','solo','choose','drawing','guessing','winner','invite','profile'];
for(const v of views){const b=D.createElement('button');b.type='button';b.textContent=v==='solo'?'Solo lobby':v[0].toUpperCase()+v.slice(1);if(v===window.__dgTestMode)b.setAttribute('aria-current','page');b.onclick=()=>{const u=new URL(location.href);u.search='';u.searchParams.set('test',v);location.href=u};nav.append(b)}
app.append(nav);const frame=D.createElement('div');frame.id='pw-frame';app.append(frame);const backdrop=D.createElement('canvas');backdrop.id='pw-backdrop';backdrop.setAttribute('aria-hidden','true');frame.append(backdrop);const stage=D.createElement('main');stage.id='pw-stage';stage.dataset.ready='false';stage.inert=true;frame.append(stage);D.body.append(app);const stamp=D.createElement('span');stamp.id='pw-build';stamp.textContent='BUILD970';stamp.setAttribute('aria-label','Loaded build 970');D.body.append(stamp);
let current='',sig={},nodes={},model=null,kind='',lastRoom='',lastPhase='',updateQueued=false;
let transitionFrame=null,transitionBackdrop=null,transitionFit=null;
let backdropKey='',backdropJob=0,backdropPending=Promise.resolve(false),paintGeneration=0,paintStarted=false;const backgrounds={};
// BUILD970: a successfully loaded image is valid even if WebKit's optional
// decode() rejects. Cache failures are not permanent, and a retry uses a
// fresh URL. The very same successful URL is installed on the real controls.
// D26: startup art is in the same document. No separate CDN/cache request
// is necessary for the real Home plate or its four actual artwork buttons.
const bootArt=window.PW_BOOT_ART||{},embeddedPaths=new Map();
for(const p of Object.keys(bootArt))if(!embeddedPaths.has(bootArt[p]))embeddedPaths.set(bootArt[p],p);
const assetsRoot=new URL('assets/',D.baseURI).pathname;
function networkVersioned(u){
 if(typeof u!=='string'||u.startsWith('data:')||u.startsWith('blob:'))return u;
 const x=new URL(u,D.baseURI);
 if(x.origin===location.origin&&x.pathname.startsWith(assetsRoot)){
  x.searchParams.set('v',window.BUILD_VERSION);x.searchParams.set('rev',window.PW_BOOT_REVISION||'D25-D26-r2');return x.href;
 }
 return u;
}
function versioned(u){
 if(typeof u!=='string'||u.startsWith('data:')||u.startsWith('blob:'))return u;
 const x=new URL(u,D.baseURI);
 if(x.origin===location.origin&&x.pathname.startsWith(assetsRoot)){
  const p='assets/'+x.pathname.slice(assetsRoot.length);
  if(bootArt[p])return bootArt[p];
 }
 return networkVersioned(u);
}
function imageAttempt(url){
 return new Promise(resolve=>{
  const i=new Image();let done=false;
  const complete=ok=>{if(done)return;done=true;clearTimeout(timer);i.onload=i.onerror=null;resolve(ok&&i.naturalWidth>0?i:null)};
  const timer=setTimeout(()=>complete(false),11000);
  i.onload=()=>complete(true);i.onerror=()=>complete(false);i.src=url;
  if(i.complete&&i.naturalWidth)complete(true);
 });
}
let artNonce=0;
function loaded(url){
 const source=versioned(url),embedded=embeddedPaths.get(source);
 const key=embedded||new URL(source,D.baseURI).href;
 if(backgrounds[key])return backgrounds[key];
 const job=(async()=>{
  if(embedded){const i=await imageAttempt(source);if(i)return i;}
  // The original PNG/WebP is also available for an older decoder.
  const normal=embedded?networkVersioned(embedded):source;
  if(normal.startsWith('data:')||normal.startsWith('blob:'))return imageAttempt(normal);
  for(let attempt=0;attempt<3;attempt++){
   const u=new URL(normal,D.baseURI);
   if(attempt)u.searchParams.set('_pwAsset',Date.now()+'-'+(++artNonce));
   const i=await imageAttempt(u.href);
   if(i)return i;
  }
  return null;
 })();
 backgrounds[key]=job;
 job.then(i=>{if(!i&&backgrounds[key]===job)delete backgrounds[key]});
 return job;
}
function settleElement(i,url){
 return new Promise(resolve=>{
  let done=false;
  const finish=ok=>{if(done)return;done=true;clearTimeout(timer);i.removeEventListener('load',onload);i.removeEventListener('error',onerror);resolve(ok&&i.naturalWidth>0)};
  const onload=()=>finish(true),onerror=()=>finish(false);
  const timer=setTimeout(()=>finish(false),11000);
  i.addEventListener('load',onload);i.addEventListener('error',onerror);
  if(i.src!==url||!i.naturalWidth)i.src=url;
  if(i.complete&&i.naturalWidth)finish(true);
 });
}
async function repairElement(i){
 if(i.complete&&i.naturalWidth)return true;
 const original=i.src;
 const art=await loaded(original);
 if(!art)return false;
 if(await settleElement(i,art.src))return true;
 // A previously failed DOM request may still have a cached error entry.
 const fallback=embeddedPaths.get(art.src);
 if(art.src.startsWith('data:')&&!fallback)return false;
 const fresh=new URL(fallback?networkVersioned(fallback):art.src,D.baseURI);fresh.searchParams.set('_pwAsset',Date.now()+'-'+(++artNonce));
 return settleElement(i,fresh.href);
}
// A frozen frame is decorative only: no duplicate ids, focus, handlers or input.
// Outside click dismisses home/auxiliary popups only. No overlay or extra click target.
const outsideKinds=new Set(['play','friend','join','howto','record','options','invite','profile']);
let popupFootprint=null;
function preparePopupFootprint(){
 popupFootprint=null;if(!outsideKinds.has(kind))return;
 const im=stage.querySelector('.pw-plate');if(!im||!im.complete||!im.naturalWidth)return;
 try{
  const c=D.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
  const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);
  const a=ctx.getImageData(0,0,c.width,c.height).data,rows=[];
  for(let y=0;y<c.height;y++){let left=c.width,right=-1;
   for(let x=0;x<c.width;x++)if(a[(y*c.width+x)*4+3]>24){left=Math.min(left,x);right=x}
   rows.push([left,right]);}
  popupFootprint={w:c.width,h:c.height,rows};c.width=0;c.height=0;
 }catch(e){/* same-origin art expected; rectangle fallback is safe */}
}
function insidePopup(e){
 const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 if(x<0||y<0||x>=r.width||y>=r.height)return false;
 if(!popupFootprint)return true;
 const p=popupFootprint,iy=Math.min(p.h-1,Math.max(0,Math.floor(y/r.height*p.h))),ix=x/r.width*p.w;
 // Small tolerance for antialiased rim; transparent holes inside span are panel.
 return p.rows.slice(Math.max(0,iy-3),iy+4).some(([l,h])=>h>=l&&ix>=l-5&&ix<=h+5);
}
frame.addEventListener('click',e=>{
 if(stage.inert||stage.dataset.ready!=='true'||!outsideKinds.has(kind)||e.defaultPrevented)return;
 if(e.target.closest?.('button,input,textarea,select,label,[contenteditable],a,.pw-placed'))return;
 if(insidePopup(e))return;
 const close=nodes.close;if(close&&close.isConnected&&!close.disabled)close.click();
});
function freezePreviousFrame(){
 if(transitionFrame||stage.dataset.ready!=='true')return;
 const old=stage.cloneNode(true);old.id='pw-transition-frame';old.inert=true;
 old.setAttribute('aria-hidden','true');old.tabIndex=-1;
 old.querySelectorAll('[id]').forEach(n=>{if(n.id==='board')n.dataset.frozenBoard='true';n.removeAttribute('id')});
 for(const n of old.querySelectorAll('button,input,textarea,select,a,[tabindex]'))n.tabIndex=-1;
 const controls=[...stage.querySelectorAll('input,textarea,select')];
 [...old.querySelectorAll('input,textarea,select')].forEach((n,i)=>{const a=controls[i];n.value=a.value;if(n.type==='checkbox')n.checked=a.checked});
 const canvases=[...stage.querySelectorAll('canvas')];
 [...old.querySelectorAll('canvas')].forEach((n,i)=>{const a=canvases[i];n.width=a.width;n.height=a.height;try{n.getContext('2d').drawImage(a,0,0)}catch(e){console.warn('Could not retain canvas picture',e)}});
 transitionBackdrop=D.createElement('canvas');transitionBackdrop.id='pw-transition-backdrop';transitionBackdrop.setAttribute('aria-hidden','true');
 transitionBackdrop.width=backdrop.width;transitionBackdrop.height=backdrop.height;
 try{transitionBackdrop.getContext('2d').drawImage(backdrop,0,0)}catch(e){console.warn('Could not retain scene picture',e)}
 frame.append(transitionBackdrop,old);transitionFrame=old;
 transitionFit={model,kind};
 const originalScrollable=[...stage.querySelectorAll('.pw-chat-area,.pw-player-area,.pw-rest,textarea')];
 [...old.querySelectorAll('.pw-chat-area,.pw-player-area,.pw-rest,textarea')].forEach((n,i)=>{n.scrollTop=originalScrollable[i].scrollTop;n.scrollLeft=originalScrollable[i].scrollLeft});
}
// The same coordinate transform applies to art and its real controls, including
// a frozen transition. Only a full-frame illustration may stretch; game and
// panel geometry (including the board and gesture coordinates) stays uniform.
const portraitBounds={
 'lobby-phone':[18,18,486,1120],drawing:[25,14,481,886],
 choose:[0,20,498,880],winner:[0,20,506,889]
};
// BUILD970 — D25: fit the whole popup, including its art, feet, and
// actual interactive controls. No width-only scaling, overflow workaround,
// independent art scaling, cropping, or distortion.
const popupKinds965=new Set(['play','friend','join','howto','record','options','invite','profile','identity','connecting']);
function popupBounds965(m,k){
 // Six original menu plates fit the entire logical image, including the
 // restored character bottom and the visible lower Back control.
 if(k==='invite'||k==='profile'){
  // Large transparent padding is harmless; on portrait retain readable
  // control sizes by fitting the measured opaque envelope AND all controls.
  const b=k==='invite'?(m.h===936?[21,47,688,896]:[21,231,688,1080]):[49,113,656,1171];
  let l=b[0],t=b[1],r=b[2],d=b[3];
  for(const [x,y,w,h] of [...Object.values(m.buttons||{}),...Object.values(m.areas||{})]){
   l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x+w);d=Math.max(d,y+h);
  }
  // Only transparent padding can be outside the frame.
  const pad=8;
  l=Math.max(0,l-pad);t=Math.max(0,t-pad);r=Math.min(m.w,r+pad);d=Math.min(m.h,d+pad);
  return [l,t,r,d];
 }
 return [0,0,m.w,m.h];
}
function placeStage(node,m,k,r){
 const w=Math.max(1,r.width),h=Math.max(1,r.height);
 node.style.width=m.w+'px';node.style.height=m.h+'px';
 node.style.transformOrigin='0 0';
 if(k==='home-phone'||k==='home-tablet'){
  const f=Math.min(w/m.w,h/m.h);
  node.style.left=((w-m.w*f)/2)+'px';node.style.top=((h-m.h*f)/2)+'px';
  node.style.transform='scale('+f+')';node.style.maskImage='none';node.style.webkitMaskImage='none';
  for(const button of node.querySelectorAll('[data-control]')){
    const q=m.buttons[button.dataset.control];if(q)button.style.top=q[1]+'px';
  }
  node.dataset.scale=f;return f;
 }
 if(popupKinds965.has(k)){
  const [l,t,r,b]=popupBounds965(m,k),cw=r-l,ch=b-t;
  // Use actual measured frame width and height, also updated by visualViewport.
  // Clamp inset for very short windows; keep a useful, centered uniform fit.
  const inset=Math.min(16,Math.max(4,Math.min(w,h)*.035));
  const f=Math.min(Math.max(1,w-inset*2)/cw,Math.max(1,h-inset*2)/ch);
  node.style.left=((w-cw*f)/2-l*f)+'px';
  node.style.top=((h-ch*f)/2-t*f)+'px';
  node.style.transform='scale('+f+')';
  node.dataset.scale=f;node.dataset.popupFit='contain';
  return f;
 }
 delete node.dataset.popupFit;
 const safe=k==='home-pc'&&tabletPortrait()?Math.round(w*.09):k==='home-pc'&&wide()?34:(k.startsWith('home')||k.startsWith('lobby'))&&wide()?22:wide()?12:6;
 const q=!wide()&&portraitBounds[k]?portraitBounds[k]:[0,0,m.w,m.h];
 const f=Math.max(.01,Math.min(Math.max(1,w-2*safe)/(q[2]-q[0]),Math.max(1,h-2*safe)/(q[3]-q[1])));
 const lift=k==='home-pc'&&wide()?Math.min(14,safe/2):0;
 node.style.left=(w/2)+'px';node.style.top=(h/2-lift)+'px';
 node.style.transform='translate('+(-(q[0]+q[2])/2*f)+'px,'+(-(q[1]+q[3])/2*f)+'px) scale('+f+')';
 node.dataset.scale=f;return f;
}
function fitFrozen(r){
 if(!transitionFrame||!transitionFit)return;
 placeStage(transitionFrame,transitionFit.model,transitionFit.kind,r);
}
function releaseFrozen(){
 transitionFrame?.remove();transitionBackdrop?.remove();transitionFrame=transitionBackdrop=transitionFit=null;
}
function backdropFallback(bg,token){
 if(token!==backdropJob||!bg)return false;
 // Only on canvas allocation/readback failure. The original plate and all
 // controls still render; no glass or blocking overlay is introduced.
 frame.style.backgroundImage='url("'+bg.src+'")';
 frame.style.backgroundSize='cover';frame.style.backgroundPosition='center';
 backdrop.style.visibility='hidden';stage.dataset.backdropMode='css-recovery';
 return true;
}
function backdropCanvasReady(){
 frame.style.backgroundImage='';backdrop.style.visibility='';
 stage.dataset.backdropMode='canvas';
}
function backdropPaint(w,h,f){
 const key=kind+'|'+w+'|'+h+'|'+f;if(key===backdropKey)return backdropPending;
 backdropKey=key;const token=++backdropJob;
 // Home's opaque portrait is already the sole full-bleed scene. No unrelated
 // backdrop may peek round it. Use the original central cloud/island scene for
 // portrait panels so their own illustrated mascots do not overlap twin figures.
 if(kind==='home-phone'||kind==='home-tablet'){
  const k=kind;
  backdropPending=Promise.all([loaded('assets/pw964/'+k+'-scene.png'),loaded('assets/bg-islands-169.webp')]).then(([fg,bg])=>{
   if(token!==backdropJob||!fg||!bg)return false;
   try{
   const W=Math.max(1,Math.round(w)),H=Math.max(1,Math.round(h)),z=Math.min(W/fg.width,H/fg.height);
   const dw=Math.max(1,Math.round(fg.width*z)),dh=Math.max(1,Math.round(fg.height*z)),x=Math.round((W-dw)/2),y=Math.round((H-dh)/2);
   backdrop.width=W;backdrop.height=H;const c=backdrop.getContext('2d',{willReadFrequently:true});
   const a=Math.max(W/bg.width,H/bg.height);c.drawImage(bg,(W-bg.width*a)/2,(H-bg.height*a)/2,bg.width*a,bg.height*a);
   // Single scene composite: match the original image boundary exactly and
   // blend smoothly OUTWARD into real Paint World sky/cloud pixels. No repeated
   // border rows, mirrored wallpaper, blur filter or stretched character/button.
   const clean=c.getImageData(0,0,W,H).data;
   c.drawImage(fg,x,y,dw,dh);
   const pixels=c.getImageData(0,0,W,H),d=pixels.data;
   for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++){
    const ix=Math.max(x,Math.min(x+dw-1,xx)),iy=Math.max(y,Math.min(y+dh-1,yy));
    if(xx===ix&&yy===iy)continue;
    const span=yy<y?y:yy>=y+dh?H-y-dh:xx<x?x:W-x-dw;
    const dist=Math.max(Math.abs(xx-ix),Math.abs(yy-iy));
    const t=Math.min(1,Math.max(0,(dist-1)/Math.max(1,span)));const alpha=1-t*t*(3-2*t);
    const to=(yy*W+xx)*4;
    // Match low-frequency boundary color, but preserve the real backdrop's
    // texture. As distance grows, average a wider neighbourhood so original
    // high-frequency edge detail cannot turn into a streak.
    const radius=Math.min(48,Math.floor(dist*.9)),step=Math.max(1,Math.floor(radius/5));
    const horizontalBand=yy!==iy;const diff=[0,0,0];let n=0;
    for(let q=-radius;q<=radius;q+=step){
     const sx=horizontalBand?Math.max(x,Math.min(x+dw-1,ix+q)):ix;
     const sy=horizontalBand?iy:Math.max(y,Math.min(y+dh-1,iy+q));
     const f=(sy*W+sx)*4;
     for(let j=0;j<3;j++)diff[j]+=d[f+j]-clean[f+j];n++;
    }
    for(let j=0;j<3;j++)d[to+j]=Math.max(0,Math.min(255,Math.round(clean[to+j]+diff[j]/n*alpha)));

   }
   c.putImageData(pixels,0,0);backdropCanvasReady();return true;
   }catch(e){console.warn('D26: Canvas backdrop unavailable, retaining original scene',e);return backdropFallback(bg,token)}
  });return backdropPending;
 }
 const ratio=w/h,scene=!wide()?'169':ratio>1.95?'wide':ratio>1.35?'169':ratio>1.08?'43':ratio>.85?'square':ratio>.65?'tablet':ratio>.49?'tall':'xtall';
 // No reflected pixels, no edge strips. The PC lobby uses the clean scene
 // as its only background. Other full-photo plates keep FIT rather than cropping controls.
 // One continuous, aspect-preserving scene for every screen; no solid side strips.
 backdropPending=loaded(versioned('assets/bg-islands-'+scene+'.webp')).then(bg=>{
  if(token!==backdropJob)return false;
  if(!bg)return false;
  try{
  const d=Math.min(1,1920/Math.max(w,h)),W=Math.max(1,Math.round(w*d)),H=Math.max(1,Math.round(h*d));
  backdrop.width=W;backdrop.height=H;const c=backdrop.getContext('2d');
  c.fillStyle='#a7d1ea';c.fillRect(0,0,W,H);
  if(!bg)return false;
  const z=Math.max(W/bg.width,H/bg.height);
  // Preserve the bottom of the original scene on landscape canvas crops.
  const dy=wide()&&kind.startsWith('home')||wide()&&kind.startsWith('lobby')?H-bg.height*z:(H-bg.height*z)/2;
  c.drawImage(bg,(W-bg.width*z)/2,dy,bg.width*z,bg.height*z);backdropCanvasReady();return true;
  }catch(e){return backdropFallback(bg,token)}
 });return backdropPending;
}
function pcLobbySkin(){
 // Only the original header/settings/header strips are painted, not the
 // 1920x945 composite whose central rectangle contains baked seam strips.
 for(const [key,[sx,sy,sw,sh,x,y,z]] of Object.entries(model.pieces)){
  if(key==='playersTitle'||key==='chatTitle')continue;
  if(key==='settings'){const i=D.createElement('img');i.className='pw-pc-skin pw-pc-settings-art';i.alt='';i.src=versioned(N+'room-settings-foreground.png');px(i,[x,y,sw*z,sh*z]);continue;}
  const e=D.createElement('div');e.className='pw-pc-skin pw-pc-'+key;
  e.setAttribute('aria-hidden','true');
  e.style.backgroundImage='url('+versioned(A+'lobby-pc-plate.png')+')';
  e.style.backgroundSize=(1920*z)+'px '+(945*z)+'px';
  e.style.backgroundPosition=(-sx*z)+'px '+(-sy*z)+'px';
  px(e,[x,y,sw*z,sh*z]);
 }
 for(const [key,r] of (model.cards||[['players',[818,175,350,234]],['chat',[818,405,350,219]]])){
  const e=D.createElement('div');e.className='pw-pc-card';
  e.setAttribute('aria-hidden','true');e.style.backgroundImage='url('+versioned(model.cardArt?.[key]||N+'lobby-pc-'+key+'-frame.png')+')';px(e,r);stage.prepend(e);
 }
}

const show=id=>el(id)&&!el(id).classList.contains('hidden');
const click=id=>{const a=el(id);if(a&&!a.disabled){a.click();update()}};
const setInput=(id,value,event='input')=>{const a=el(id);if(!a)return;if(a.type==='checkbox')a.checked=!!value;else a.value=String(value);a.dispatchEvent(new Event(event,{bubbles:true}));};
const px=(e,r)=>{e.classList.add('pw-placed');Object.assign(e.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'});stage.append(e);return e};
const area=(key,cls,tag='div',r)=>{const e=D.createElement(tag);e.className=cls;e.dataset.area=key;nodes[key]=e;return px(e,r||model.areas[key])};
function slice(key,label,fn,caption='',r,src){const e=D.createElement('button');e.type='button';e.className='pw-art-button';e.setAttribute('aria-label',label);e.dataset.control=key;
const im=D.createElement('img');im.src=versioned(src||asset(kind+'-'+key+'.png'));im.alt='';im.draggable=false;e.append(im);if(caption){const t=D.createElement('span');t.className='pw-caption';t.textContent=caption;t.style.fontSize=Math.min((r||model.buttons[key])[3]*.44,(r||model.buttons[key])[2]*.20)+'px';e.append(t);e.caption=t}e.onclick=()=>{fn?.();update()};nodes[key]=e;return px(e,r||model.buttons[key])}
const artBtn=(key,label,id)=>slice(key,label,()=>click(id),'',undefined,
 kind==='lobby-phone'&&['start','invite'].includes(key)?asset('lobby-pc-'+key+'.png'):undefined);
function plain(key,label,fn,r,teal=false){const b=area(key,'pw-pill'+(teal?' teal':''),'button',r);b.type='button';b.textContent=label;b.onclick=()=>{fn();update()};b.setAttribute('aria-label',label);return b}
function picture(key,avatarData,r){const b=area(key,'pw-avatar','div',r);setAvatar(b,avatarData);return b}
function setAvatar(e,a){let v=cleanAvatar(a||avatar);let src=v.photo||'assets/avatar-'+v.style+'.webp';if(e.dataset.src===src)return;e.dataset.src=src;const img=D.createElement('img');img.src=src;img.alt='';e.replaceChildren(img)}
function output(key,value,r,white=false,fs){const e=area(key,'pw-number'+(white?' pw-white':''),'output',r);e.textContent=value;e.style.fontSize=(fs||Math.min((r||model.areas[key])[3]*.8,34))+'px';return e}
function input(key,label,id,r){const e=area(key,'pw-form','div',r),i=D.createElement('input');i.className='pw-input';i.type='text';i.setAttribute('aria-label',label);i.placeholder=label;i.maxLength=id==='joinCodeInput'?500: id==='guessInput'?60:24;i.value=el(id)?.value||'';i.autocomplete='off';i.style.fontSize=Math.max(12,Math.min((r||model.areas[key])[3]*.40,kind==='lobby-pc'?16:19))+'px';i.oninput=ev=>{if(ev.isComposing&&id==='settingsNameInput')return;setInput(id,i.value);if(key==='name')fitNameInput(i)};i.onchange=()=>{setInput(id,i.value,'change');if(key==='name')fitNameInput(i)};e.append(i);nodes[key]=i;return i}
function send(){const i=nodes.input;if(!i||!i.value.trim())return;if(window.PW_GAME.submit(i.value)){i.value='';el('guessInput').value='';}update()}
function header(){for(const [k,id,n]of [['back','backBtn','Back'],['mic','micBtn','Microphone'],['deafen','deafenBtn','Deafen']])if(model.buttons[k]){const src=kind==='winner-pc'?asset('choose-pc-'+k+'.png'):undefined;slice(k,n,k==='back'?()=>PW_GAME.leave():()=>click(id),'',model.buttons[k],src)}}
const keys=[['setMaxPlayers','Players','maxPlayers'],['setDrawTime','Draw Time','drawTime'],['setRounds','Rounds','rounds'],['setGameMode','Game Mode','gameMode'],['setHints','Hints','hints']];
let settingMenu=null;
function closeSetting(returnFocus=false){if(!settingMenu)return;const {button,menu}=settingMenu;settingMenu=null;menu.remove();button.setAttribute('aria-expanded','false');if(returnFocus&&button.isConnected)button.focus();}
function openSetting(i,button){
 if(button.disabled)return;if(settingMenu?.button===button){closeSetting(true);return}closeSetting();
 const [id,label,k]=keys[i],r=model.buttons['setting'+i],scale=+stage.dataset.scale||1;
 const menu=D.createElement('div');menu.className='pw-setting-menu';menu.id='pw-setting-menu';menu.setAttribute('role','listbox');menu.setAttribute('aria-label',label+' options');
 const [bx,by,bw,bh]=model.menuBounds||[50,270,404,385];
 const pad=8,width=Math.min(bw-pad*2,Math.max(r[2],220,160/scale));
 const limit=bh-pad*2,row=Math.ceil(Math.max(34,40/scale));
 const visible=Math.max(1,Math.min(el(id).options.length,Math.floor((limit-26+4)/(row+4))));
 const height=26+visible*row+Math.max(0,visible-1)*4;
 const x=Math.max(bx+pad,Math.min(bx+bw-width-pad,r[0]+r[2]-width));
 const y=Math.max(by+pad,Math.min(by+bh-height-pad,r[1]));
 Object.assign(menu.style,{left:x+'px',top:y+'px',width:width+'px',maxHeight:height+'px',fontSize:Math.max(21,15/scale)+'px'});
 for(const o of el(id).options){const b=D.createElement('button');b.type='button';b.setAttribute('role','option');b.setAttribute('aria-selected',String(o.value===button.dataset.value));b.textContent=o.value;b.dataset.value=o.value;b.style.height=row+'px';b.style.minHeight=row+'px';
 b.onclick=()=>{if(isHost&&!isMirrorTab&&roomConfirmed){setInput(id,o.value,'change');closeSetting(true);update()}};menu.append(b)}
 stage.append(menu);settingMenu={button,menu};button.setAttribute('aria-expanded','true');button.setAttribute('aria-controls',menu.id);
 menu.addEventListener('keydown',e=>{const opts=[...menu.children],j=opts.indexOf(D.activeElement);let n;if(e.key==='Escape'){e.preventDefault();closeSetting(true);return}if(e.key==='ArrowDown')n=Math.min(opts.length-1,j+1);else if(e.key==='ArrowUp')n=Math.max(0,j-1);else if(e.key==='Home')n=0;else if(e.key==='End')n=opts.length-1;else return;e.preventDefault();opts[n].focus({preventScroll:true});opts[n].scrollIntoView({block:'nearest',inline:'nearest'})});
 menu.scrollTop=0;menu.firstElementChild?.focus({preventScroll:true});
}
D.addEventListener('pointerdown',e=>{if(settingMenu&&!settingMenu.menu.contains(e.target)&&!settingMenu.button.contains(e.target))closeSetting()});
function settings(){for(let i=0;i<5;i++){const [id,label,key]=keys[i],e=area('setting'+i,'pw-value','button',model.buttons['setting'+i]);e.type='button';e.dataset.control='setting'+i;e.style.backgroundImage='url('+A+kind+'-setting'+i+'.png)';e.style.fontSize=Math.min(model.buttons['setting'+i][3]*.48,model.buttons['setting'+i][2]*.19)+'px';e.setAttribute('aria-label',label);e.setAttribute('aria-haspopup','listbox');e.setAttribute('aria-expanded','false');e.dataset.value=String(state?.settings?.[key]??el(id).value);e.textContent=e.dataset.value;e.onclick=()=>openSetting(i,e);e.addEventListener('keydown',ev=>{if(ev.key==='ArrowDown'){ev.preventDefault();openSetting(i,e)}if(ev.key==='Escape')closeSetting(true)})}}

function players(){area('players','pw-player-area')}
const placeholderMeasure=D.createElement('canvas').getContext('2d');
// D34: derive message/guess wording from the same phase and drawer id as scoring.
// Already-correct guessers and the drawer can still chat; don't clear entered text.
function pwGuessInputMode(){
 return !!(kind.startsWith('drawing')&&state?.phase==='drawing'&&state.drawerId&&state.drawerId!==myId&&!(state.guessed||[]).includes(myId));
}
function pwInputLabel(){return pwGuessInputMode()?'Type your guess…':'Type a message…'}
function fitChatPlaceholder(){
 if(!kind.startsWith('lobby')&&!kind.startsWith('drawing'))return;
 const i=nodes.input;if(!i)return;
 const guessing=pwGuessInputMode();const label=pwInputLabel();
 i.setAttribute('aria-label',label);if(!i.clientWidth){i.placeholder=label;return;}
 const factor=+stage.dataset.scale||1;const st=getComputedStyle(i),avail=Math.max(0,i.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight)-8);
 const phrases=guessing?['Type your guess…','Your guess…','Guess…']:['Type a message…','Message…','Chat…'];
 const min=Math.max(kind==='lobby-pc'?20:13,11/factor),max=Math.max(min,kind==='lobby-pc'?23:16);
 const measure=(text,size)=>{placeholderMeasure.font='600 '+size+'px FredokaPW, system-ui, sans-serif';return placeholderMeasure.measureText(text).width};
 let selected=phrases.find(t=>measure(t,min)<=avail)||phrases.at(-1);
 let size=Math.max(10,Math.min(max,i.clientHeight*.49));while(size>10&&measure(selected,size)>avail)size-=.5;
 i.style.fontSize=size+'px';i.placeholder=selected;
 if(nodes.send)nodes.send.setAttribute('aria-label',guessing?'Send guess':'Send message');
}
function chat(){area('chat','pw-chat-area');const i=input('input',pwInputLabel(),'guessInput');i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();send()}});slice('send',pwGuessInputMode()?'Send guess':'Send message',send)}
const nameMeasure=D.createElement('canvas').getContext('2d');
function fitNameText(text,width,hi,lo){
 let size=hi;
 if(!nameMeasure)return {size:lo,fits:false};
 while(size>lo){nameMeasure.font='700 '+size+'px FredokaPW, system-ui, sans-serif';if(nameMeasure.measureText(text).width<=width)break;size-=.5}
 nameMeasure.font='700 '+size+'px FredokaPW, system-ui, sans-serif';
 return {size,fits:nameMeasure.measureText(text).width<=width};
}
const recordFields=[['games','recGames'],['wins','recWins'],['likes','recLikes'],['dislikes','recDislikes']];
function syncRecordValues(force=false){
 if(kind!=='record')return;
 for(const [key,id] of recordFields){
  const n=nodes[key],source=el(id);if(!n||!source)continue;
  const value=source.textContent||'0';
  if(!force&&n.dataset.recordValue===value)continue;
  n.dataset.recordValue=value;n.textContent=value;n.title=value;
  const available=model.areas[key][2]-4;
  n.style.fontSize=fitNameText(value,available-4,33,12).size+'px';
 }
}
function fitNameInput(i){
 if(!i||i.tagName!=='INPUT'||!i.isConnected||!i.clientWidth)return;
 const st=getComputedStyle(i),available=Math.max(1,i.clientWidth-parseFloat(st.paddingLeft)-parseFloat(st.paddingRight)-4);
 const r=fitNameText(i.value||i.placeholder,available,24,10);
 i.style.fontSize=r.size+'px';i.title=i.value;
}
function commitOptionsName(i){
 if(!i)return;
 if(!(typeof isMirrorTab!=='undefined'&&isMirrorTab&&inRoom)){
  const clean=i.value.replace(/[\u200B-\u200D\uFEFF\u00AD]/g,'').trim().slice(0,24);
  if(clean&&clean!==myName)setUsername(clean,false);
 }
 // Engine is authoritative for display. Do not invent the old truncated suffix.
 i.value=myName||'';el('settingsNameInput').value=i.value;fitNameInput(i);
}
function bindOptionsName(i){
 i.autocomplete='nickname';i.maxLength=24;i.enterKeyHint='done';
 i.setAttribute('aria-description','Edit your full username, up to 24 characters. Press Enter or leave the field to save.');
 i.addEventListener('focus',()=>i.select());
 i.addEventListener('blur',()=>commitOptionsName(i));
 i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing&&e.keyCode!==229){e.preventDefault();commitOptionsName(i);i.blur();}});
 i.addEventListener('compositionend',()=>{setInput('settingsNameInput',i.value);fitNameInput(i)});
}
function fitPlayerNames(force=false){
 if(!nodes.players)return;
 for(const label of nodes.players.querySelectorAll('.pw-player-label')){
  const n=label.querySelector('.pw-player-name'),you=label.querySelector('.pw-player-you');
  const avail=label.clientWidth-2;if(!n||avail<=0)continue;
  const combined=n.textContent+(you?' (You)':'');
  const key=avail+'|'+combined;if(!force&&label.dataset.fitKey===key)continue;label.dataset.fitKey=key;
  const hi=kind==='lobby-pc'?(nodes.players.classList.contains('pw-player-compact')?19:22):kind==='lobby-phone'?16:17;
  const preferred=Math.min(hi,14),r=fitNameText(combined,avail,hi,preferred);
  const nameOnly=fitNameText(n.textContent,avail,hi,12);
  label.style.fontSize=(r.fits?r.size:Math.max(12,nameOnly.size))+'px';
  label.style.whiteSpace=r.fits?'nowrap':'normal';
  // Use browser measurement as final authority: never force an overflowing line.
  if(label.scrollWidth>label.clientWidth+1)label.style.whiteSpace='normal';
 }
}
function playerList(){
 if(!nodes.players)return;
 const raw=(state?.players||[]).filter(p=>p&&(p.connected!==false||(kind.startsWith('drawing')&&(state.order||[]).includes(p.id))));
 const ids=new Set(),codes=new Set(), ps=raw.filter(p=>{const k=normalizeShortCode(p.friendCode)||'';if(ids.has(p.id)||(k&&codes.has(k)))return false;ids.add(p.id);if(k)codes.add(k);return true});
 const next=JSON.stringify(ps.map(p=>[p.id,p.name,p.score,p.host,p.avatar,p.mic,p.deafened,p.id===myId,p.connected]));
 if(sig.players===next)return;sig.players=next;
 const box=nodes.players;const oldScroll=box.scrollTop;box.dataset.count=String(ps.length);box.classList.toggle('pw-player-compact',kind==='lobby-pc'&&ps.length>=3);box.replaceChildren();
 for(const p of ps){const b=D.createElement('button');b.type='button';b.className='pw-player';b.setAttribute('aria-label','View '+p.name);const av=D.createElement('span');av.className='pw-player-avatar';setAvatar(av,p.avatar);const v=D.createElement('span');v.className='pw-player-info';const line=D.createElement('span');line.className='pw-player-name-row';if(p.host){const crown=D.createElement('span');crown.className='pw-host-crown';crown.textContent='👑';crown.setAttribute('aria-label','Host');line.append(crown)}const name=D.createElement('span');name.className='pw-player-name';name.textContent=String(p.name||'');name.title=name.textContent;const label=D.createElement('span');label.className='pw-player-label';label.append(name);line.append(label);v.append(line);if(p.id===myId){const you=D.createElement('small');you.className='pw-player-you';you.textContent='(You)';label.append(D.createTextNode(' '),you);b.setAttribute('aria-label','View '+p.name+' (You)')}if(p.connected===false){const status=D.createElement('small');status.className='pw-player-reconnect';status.textContent='Reconnecting…';v.append(status)}if(kind.startsWith('drawing')){const score=D.createElement('small');score.className='pw-player-score';score.textContent=((p.score||0)+(state?.phase==='drawing'?(state.turnPoints?.[p.id]||0):0))+' pts';v.append(score)}b.append(av,v);b.onclick=()=>{openProfile(p);update()};box.append(b)}
 box.scrollTop=oldScroll;
}
function chatList(){
 if(!nodes.chat)return;
 const messages=[...el('chatBox').children].slice(-100).map(x=>x.textContent.trim()).filter(Boolean);
 const k=JSON.stringify(messages);if(sig.chat===k)return;sig.chat=k;
 const box=nodes.chat,pinned=box.scrollHeight-box.scrollTop-box.clientHeight<25,old=box.scrollTop;
 box.style.setProperty('--pw-chat-tail','0px');box.style.setProperty('--pw-chat-tail-display','none');
 box.replaceChildren(...messages.map(x=>{const n=D.createElement('span');n.className='pw-message';n.textContent=x;return n}));
 if(!pinned){box.scrollTop=Math.min(old,Math.max(0,box.scrollHeight-box.clientHeight));return;}
 const items=[...box.children];if(!items.length||box.scrollHeight<=box.clientHeight){box.scrollTop=0;return;}
 // The stage is scaled: derive positions in the scroll box's own logical pixels,
 // not screen pixels or offsetParent coordinates. Align the oldest fully visible
 // message when following latest; preserve explicitly scrolled-up history.
 const rect=box.getBoundingClientRect(),sc=rect.height/(box.offsetHeight||1);
 if(!Number.isFinite(sc)||sc<=0){box.scrollTop=box.scrollHeight;return;}
 const style=getComputedStyle(box),pt=parseFloat(style.paddingTop)||0,pb=parseFloat(style.paddingBottom)||0;
 const top=e=>(e.getBoundingClientRect().top-rect.top)/sc+box.scrollTop-box.clientTop;
 const bottom=e=>top(e)+e.getBoundingClientRect().height/sc;
 const end=bottom(items.at(-1)),usable=box.clientHeight-pt-pb;
 const first=items.find(n=>end-top(n)<=usable+.25);
 if(!first){box.scrollTop=box.scrollHeight;return;} // oversized single message can scroll
 const target=Math.max(0,Math.round(top(first)-pt));
 const extra=Math.max(0,target-(box.scrollHeight-box.clientHeight));
 if(extra>0){box.style.setProperty('--pw-chat-tail',Math.ceil(extra+2)+'px');box.style.setProperty('--pw-chat-tail-display','block');}
 box.scrollTop=target;

}
function fit(){
 if(!model)return;
 const vv=window.visualViewport;
 const vh=vv&&Number.isFinite(vv.height)&&vv.height>0&&vv.scale<=1.05?Math.min(innerHeight,vv.height):innerHeight;
 app.style.height=vh+'px';
 const r=frame.getBoundingClientRect(),old=stage.style.transform;
 const f=placeStage(stage,model,kind,r);
 if(old!==stage.style.transform)try{boardRect=null}catch(e){}
 fitFrozen(r);backdropPaint(r.width,r.height,f);
}
 
// BUILD970: a portrait tablet has room for the existing transparent wide Home
// artwork; the compact lobby retains its phone geometry but not its baked sky.
// Use actual layout viewport (not device type / UA).
function tabletPortrait(){const w=document.documentElement.clientWidth||innerWidth,h=document.documentElement.clientHeight||innerHeight;return !wide()&&w>=600&&w/h>=0.60}
function wide(){const w=document.documentElement.clientWidth||innerWidth,h=document.documentElement.clientHeight||innerHeight;return w>=h*1.05}
// D27: select three columns only on a sufficiently wide layout viewport.
function desktopLobbyThree(){return wide()&&(document.documentElement.clientWidth||innerWidth)>=1024}
function getKind(){
 if(inRoom&&roomConfirmed&&state?.phase==='podium')return wide()?'winner-pc':'winner';
 if(show('identityModal'))return 'identity';
 if(show('inviteModal'))return 'invite';
 if(show('profileModal'))return 'profile';
 // D28: the real Quick Play search must never leave an apparently idle Home.
 // Keep the same painted Connecting view through unconfirmed Quick Play
 // join/create, with the existing engine cancellation assigned to its control.
 if(quickPlaySearching||(quickPlayJoining&&inRoom&&!roomConfirmed))return 'connecting';
 if(currentScreen==='settings')return 'options';
 if(currentScreen==='home'){
  if(show('playPanel'))return playView==='friend'?'friend':playView==='join'?'join':'play';
  if(show('howtoCard'))return 'howto';
  if(show('recordPanel'))return 'record';
  return wide()||innerWidth/Math.max(1,window.visualViewport?.height||innerHeight)>.83?'home-pc':(innerWidth/Math.max(1,window.visualViewport?.height||innerHeight) >=.47?'home-tablet':'home-phone')
 }
 if(!state||!roomConfirmed&&inRoom&&!isHost)return 'connecting';
 if(state.phase==='lobby')return wide()?'lobby-pc':'lobby-phone';
 if(state.phase==='choosing')return wide()?'choose-pc':'choose';
 if(state.phase==='podium')return wide()?'winner-pc':'winner';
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
// D32: read the existing engine clock, including host/guest ticks and reconnect fallback.
function syncChooseClock(){
 if(!kind.startsWith('choose')||state?.phase!=='choosing'||!nodes.chooseTimer)return;
 const live=String(el('timerText')?.textContent||'').trim();
 const time=/^\d{2,}:\d{2}$/.test(live)?live:fmtTimer(state.timeLeft);
 const text='Time: '+time;
 if(nodes.chooseTimer.textContent!==text)nodes.chooseTimer.textContent=text;
}
function syncChooseWaiting(){
 if(!kind.startsWith('choose')||state?.phase!=='choosing'||(state?.drawerId===myId&&!isMirrorTab))return;
 const t=nodes.waiting?.isConnected?nodes.waiting:area('waiting','pw-status pw-waiting','div',model.areas.waiting);
 if(!t.hasAttribute('role')){t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.setAttribute('aria-atomic','true');}
 const message=isMirrorTab&&state?.drawerId===myId?'Choose a word in your other tab':'Waiting for the drawer to choose a word…';
 if(t.textContent!==message)t.textContent=message;
 if(t.hidden)t.hidden=false;
}
function build(k){closeSetting();freezePreviousFrame();paintGeneration++;paintStarted=false;stage.dataset.ready='false';stage.inert=true;current=k;kind=k;stage.dataset.kind=k;stage.dataset.build='20261216-970';stage.dataset.viewport=wide()?'landscape':'portrait';stage.dataset.tablet=String(tabletPortrait());sig={};nodes={};
 if(board.parentElement===stage||stage.contains(board))el('canvasWrap').prepend(board);
 stage.replaceChildren();model=k==='lobby-pc'&&desktopLobbyThree()?art['lobby-pc-three']:(art[k]||art.profile);
 if(k==='lobby-pc')stage.dataset.lobbyLayout=desktopLobbyThree()?'three-columns':'stacked';else delete stage.dataset.lobbyLayout;
 if(k==='identity')model=art.identity||art.profile;if(k==='connecting'&&wide())model=art['connecting-pc'];
 if(k==='invite'&&wide()){
  const shift=o=>Object.fromEntries(Object.entries(o).map(([key,r])=>[key,[r[0],r[1]-184,r[2],r[3]]]));
  model={...model,h:936,buttons:shift(model.buttons),areas:shift(model.areas)};
 }
 let img=D.createElement('img');img.className='pw-plate';img.alt='';let plateSrc=foregrounds.has(k)?(['drawing-pc','howto','options','winner-pc'].includes(k)?Q:['join','play','friend'].includes(k)?P:['invite','record'].includes(k)?N:['choose-pc','connecting'].includes(k)?M:k==='winner'?L:k==='home-pc'?F:['home-phone','winner'].includes(k)?E:C)+(k==='invite'&&wide()?'invite-pc':k)+'-foreground.png':asset((k==='connecting'?'lobby-phone':art[k]?k:'profile')+'-plate.png');if(['home-phone','home-tablet','play','friend','join','howto','record','options'].includes(k))plateSrc='assets/pw964/'+k+'-foreground.png';if(repairedPopupPlates.has(k))plateSrc='assets/pw965/'+k+'-foreground.png';if(['lobby-phone','drawing'].includes(k))plateSrc='assets/pw960/'+(k==='drawing'?'drawing':'lobby')+'-tablet-foreground.png';if(k!=='lobby-pc')img.src=versioned(plateSrc);if(k==='lobby-pc')pcLobbySkin();else if(k==='connecting'&&model.areas.plate)px(img,model.areas.plate);else stage.append(img);
 if(k.startsWith('home')){artBtn('play','PLAY','playBtn');artBtn('howto','How to Play','howtoBtn');artBtn('record','Your Record','homeRecordBtn');artBtn('options','Options','optionsBtn')}
 else if(k==='play'){artBtn('close','Close','playPanelClose');artBtn('quick','Quick Play','quickMatchBtn');artBtn('friend','Play with Friend','playWithFriendBtn')}
 else if(k==='friend'){artBtn('close','Close','playPanelClose');artBtn('create','Create Invite','createInviteBtn');artBtn('join','Join Friend','joinFriendBtn');artBtn('back','Back','playBackArrow');slice('backbottom','Back to Play',()=>click('playBackArrow'),'Back',model.buttons.backbottom,'assets/pw965/friend-back-bottom.png')}
 else if(k==='join'){artBtn('close','Close','playPanelClose');artBtn('back','Back','playBackArrow');artBtn('join','Join room','joinRoomBtn');const i=input('input','Enter room code','joinCodeInput');i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing)click('joinRoomBtn')})}
 else if(k==='howto'){artBtn('close','Close','howtoClose')}
 else if(k==='record'){artBtn('close','Close','recordClose');for(const [a,id] of recordFields)output(a,el(id).textContent,null,true,25);syncRecordValues(true)}
 else if(k==='options'){
  slice('close','Close Options',()=>{commitOptionsName(nodes.name);click('optionsClose')});artBtn('random','Random avatar','avatarRandom2');slice('photo','Choose photo',()=>el('avatarPhotoInput').click());picture('avatar',avatar);bindOptionsName(input('name','Your username','settingsNameInput'));
  for(const [a,id,type]of [['music','musicInput','range'],['sound','volumeInput','range'],['mute','muteInput','checkbox'],['voice','voiceAnnounceInput','checkbox']]){const e=area(a,type==='range'?'pw-range':'pw-switch','input');e.type=type;e.setAttribute('aria-label',a);if(type==='range'){e.min=0;e.max=100;e.step=5;e.value=el(id).value}else e.checked=el(id).checked;e.oninput=()=>{setInput(id,type==='range'?e.value:e.checked);setInput(id,type==='range'?e.value:e.checked,'change')}}
 }
 else if(k==='identity'){
  slice('close','Cancel',()=>click('identityClose'),'',model.buttons.close,A+'identity-close.png');picture('avatar',avatar);input('name','Your username','nameInput');slice('random','Random avatar',()=>click('avatarRandom'));slice('photo','Photo',()=>el('avatarPhotoInput').click());slice('save','Save username',()=>click('saveUsernameBtn'),'Save',model.buttons.save,A+'lobby-phone-setting0.png');output('title','Username',model.areas.title,true,40);const t=area('status','pw-status','div',model.areas.status);t.textContent='Choose your name and avatar';nodes.name.addEventListener('keydown',e=>{if(e.key==='Enter')click('saveUsernameBtn')})
 }
 else if(k.startsWith('lobby')){
  header();const code=area('roomCode','pw-room-code','output');code.hidden=true;settings();players();chat();artBtn('invite','Invite friends','copyInviteBtn');artBtn('start','Start Game','startGameBtn');const status=area('startStatus','pw-start-status','div',model.areas.startStatus||[27,1092,446,28]);status.setAttribute('role','status');
 }
 else if(k==='connecting'){
  const t=area('status','pw-connecting-status','div');t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.textContent=quickPlaySearching?'Finding a game…':'Connecting to room…';
  slice('back','Cancel',()=>{
   if(quickPlaySearching){if(typeof _qpCancel==='function')_qpCancel();update();}
   else if(inRoom&&!roomConfirmed)click('joiningCancelBtn');
  },'Cancel',model.buttons.back,C+'lobby-phone-setting1.png');
 }
 else if(k.startsWith('choose')){
  header();const clock=area('chooseTimer','pw-choose-clock','output');clock.setAttribute('role','timer');clock.setAttribute('aria-live','off');syncChooseClock();
  const drawer=state?.drawerId===myId&&!isMirrorTab;
  if(drawer){slice('refresh','Refresh words',()=>PW_GAME.refresh());for(let i=0;i<3;i++)slice('word'+i,'Word '+(i+1),()=>PW_GAME.choose(state?.choices?.[i]),'…')}
  else {syncChooseWaiting();}
 }
 else if(k.startsWith('drawing')){
  header();const wrap=area('board','pw-board');wrap.append(board);board.classList.remove('hidden');board.removeAttribute('style');if(board.width!==800||board.height!==600){board.width=800;board.height=600;redrawAll()}else if(!drawing)redrawAll();for(const k of ['timer','hint']){const im=area(k+'skin','pw-timer-skin','img',model.areas[k+'Skin']);im.src=asset('drawing-'+k+'-skin.png');im.alt=''}output('timer','80',null,true,kind==='drawing-pc'?18:28);output('hint','—',null,true,kind==='drawing-pc'?18:25);
  players();chat();
  if(pwDrawerRole()){if(kind==='drawing-pc'){area('pcToolSurface','pw-status','div',[270,352,363,69]);}drawTools()}
  else{if(kind==='drawing'){area('unusedPalette','pw-status','div',[65,516,377,78]);area('unusedTools','pw-status','div',[64,599,382,58]);}if(kind==='drawing-pc'){artBtn('like','Like','rateUpBtn');artBtn('dislike','Dislike','rateDownBtn')}else{slice('like','Like',()=>click('rateUpBtn'),'', [65,599,182,57],asset('drawing-pc-like.png'));slice('dislike','Dislike',()=>click('rateDownBtn'),'', [258,599,182,57],asset('drawing-pc-dislike.png'))}}
  if(state?.phase==='turnEnd'){const t=area('roundEnd','pw-status','div',kind==='drawing-pc'?[340,160,220,72]:[100,300,306,94]);t.textContent='Round complete! '+(state.lastWord||'')}
 }
 else if(k.startsWith('winner')){header();for(let i=1;i<=3;i++){
  const n=area('top'+i,'pw-podium');let a=D.createElement('div');a.className='pw-avatar';let name=D.createElement('strong');let score=D.createElement('span');
  if(k==='winner-pc'){const medal=D.createElement('img');medal.className='pw-rank-art pw-rank-medal';medal.src=versioned(N+'winner-medal'+i+'.png');medal.alt='Rank '+i;const base=D.createElement('img');base.className='pw-rank-art pw-rank-base';base.src=versioned(N+'winner-base'+i+'.png');base.alt='';const info=D.createElement('div');info.className='pw-rank-info';info.append(a,name,score);n.append(medal,info,base)}
  else n.append(a,name,score);
  n.face=a;n.nameBox=name;n.scoreBox=score;n.dataset.rank=i
 }area('rest','pw-rest');const winnerBtn=key=>k==='winner-pc'?asset('winner-'+key+'.png'):undefined;
 slice('again','Play Again',()=>{if(isHost&&state?.phase==='podium')backToLobby()},'',model.buttons.again,winnerBtn('again'));slice('home','Home',()=>PW_GAME.leave(),'',model.buttons.home,winnerBtn('home'))}
 else if(k==='invite'){artBtn('close','Close Invite','inviteClose');slice('copylink','Copy Link',()=>click('inviteCopyLinkBtn'),'Copy Link',model.buttons.copylink,C+'lobby-phone-setting1.png');slice('copycode','Copy Code',()=>click('inviteCopyCodeBtn'),'Copy Code',model.buttons.copycode,C+'lobby-phone-setting0.png');output('code',el('inviteRoomCode').textContent,null,false,86);const root=area('link','pw-form pw-invite-linkbox');const i=D.createElement('textarea');i.readOnly=true;i.rows=4;i.wrap='soft';i.autocomplete='off';i.spellcheck=false;i.className='pw-input pw-invite-url';i.setAttribute('aria-label','Full room invite link');root.append(i);nodes.link=i;syncInviteLink();i.addEventListener('focus',()=>i.select());D.fonts?.ready.then(()=>{if(i.isConnected)fitInviteUrl(i)});}
 else if(k==='profile'){artBtn('close','Close','profileClose');artBtn('close2','Close','profileClose');artBtn('kick','Kick player','profileKick');picture('avatar',profilePlayer?.avatar||avatar);output('name',profilePlayer?.name||'',null,false,48);for(const a of ['games','wins','likes','dislikes'])output(a,'0',null,true,46)}
 backdropKey='';fit();
}
// Read the engine's actual invite value. Never reconstruct the link from the
// browser location, shorten its value, or substitute a hard-coded version.
// Size the actual read-only textarea, not a fake shortened value. For standard
// branch and commit-pinned room URLs all rows fit. An exceptionally long URL
// remains selectable and scrollable instead of being cut or changed.
function fitInviteUrl(i){
 if(!i||!i.isConnected)return;
 for(let size=25;size>=20;size--){
  i.style.fontSize=size+'px';
  if(i.scrollHeight<=i.clientHeight+1)break;
 }
 i.scrollTop=0;i.scrollLeft=0;
}
function syncInviteLink(){
 const value=el('inviteModalLink').value||'';
 if(nodes.link.value!==value){nodes.link.value=value;nodes.link.title=value;fitInviteUrl(nodes.link);}
}
function sync(){
 if(kind==='connecting'&&nodes.status){
  const text=quickPlaySearching?'Finding a game…':'Connecting to room…';
  if(nodes.status.textContent!==text)nodes.status.textContent=text;
 }
 if(kind.startsWith('lobby')){
 const code=String(roomCode||'');const label=nodes.roomCode;
 if(label){const visible=!!roomConfirmed&&isShortCode(code);label.hidden=!visible;const text=visible?'Room: '+code:'';if(label.textContent!==text)label.textContent=text;}
 for(let i=0;i<5;i++){const x=nodes['setting'+i],[id,,k]=keys[i];if(x){x.dataset.value=String(state?.settings?.[k]??el(id).value);x.textContent=x.dataset.value;x.disabled=!isHost||isMirrorTab||!roomConfirmed;if(x.disabled&&settingMenu?.button===x)closeSetting()}}
 const count=(state?.players||[]).filter(p=>p.connected!==false).length;nodes.start.disabled=!isHost||isMirrorTab||!roomConfirmed||count<2;const status=nodes.startStatus;const statusText=!roomConfirmed?'Connecting to room':count<2?'Need 2+ players':!isHost?'Waiting for host':'';if(status.textContent!==statusText)status.textContent=statusText;nodes.start.setAttribute('aria-label',statusText||'Start Game');}
 if(nodes.players)playerList();if(nodes.chat)chatList();
 if(nodes.mic)nodes.mic.setAttribute('aria-pressed',String(!!micOn));if(nodes.deafen)nodes.deafen.setAttribute('aria-pressed',String(!!deafened));
 if(kind.startsWith('choose')){syncChooseClock();syncChooseWaiting();}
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
 if(kind==='record')syncRecordValues();
 if(kind==='options'||kind==='identity')setAvatar(nodes.avatar,avatar);
 if(kind==='options'&&nodes.name&&D.activeElement!==nodes.name&&nodes.name.value!==myName){nodes.name.value=myName||'';fitNameInput(nodes.name);}
 if(kind==='invite'){nodes.code.textContent=el('inviteRoomCode').textContent;syncInviteLink();for(const [k,id]of [['copylink','inviteCopyLinkBtn'],['copycode','inviteCopyCodeBtn']]){let b=nodes[k];if(el(id).textContent.includes('Copied!')){b.setAttribute('aria-label','Copied!');b.caption.textContent='Copied!';b.dataset.copied='true'}else{const label=k==='copylink'?'Copy Link':'Copy Code';b.setAttribute('aria-label',label);b.caption.textContent=label;delete b.dataset.copied}}}
 if(kind==='profile'&&profilePlayer){const p=profilePlayer,r=p.id===myId?myRecord():p;nodes.name.textContent=p.name;for(const a of ['games','wins','likes','dislikes'])nodes[a].textContent=r[a]??'—';nodes.kick.disabled=!isHost||p.host||p.id===myId}
 if(kind.startsWith('winner')){
  const raw=state?.podiumSnapshot||state?.players||[],seen=new Set(),sorted=raw.filter(p=>{let k=p.friendCode||p.id;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));
  for(let i=1;i<=3;i++){const n=nodes['top'+i],p=sorted[i-1];n.hidden=!p;if(kind==='winner-pc'){const r=(sorted.length===2?model.twoPlayers:sorted.length===1?model.onePlayer:model.areas)['top'+i];if(r)Object.assign(n.style,{left:r[0]+'px',top:r[1]+'px',width:r[2]+'px',height:r[3]+'px'})}if(p){setAvatar(n.face,p.avatar||state?.players?.find(x=>x.id===p.id)?.avatar||{style:p.style||0,photo:p.photo||''});n.nameBox.textContent=p.name;n.nameBox.style.fontSize=(kind==='winner-pc'?Math.min(22,Math.max(15,260/Math.max(6,p.name.length))):Math.min(24,Math.max(13,155/Math.max(6,p.name.length))))+'px';n.scoreBox.textContent=p.score+' pts'}}
  nodes.rest.textContent=sorted.slice(3).map((p,i)=>(i+4)+'. '+p.name+' '+p.score+' pts').join(' · ');nodes.again.disabled=!isHost;nodes.again.setAttribute('aria-label',isHost?'Play Again':'Waiting for host');
 }
}

function stageArtworkReady(){
 if(paintStarted)return;paintStarted=true;
 const gen=paintGeneration;
 const images=[...stage.querySelectorAll('.pw-plate,.pw-art-button img,.pw-pc-settings-art,.pw-rank-art,.pw-timer-skin')].filter(i=>i.src);
 const surfaces=[];
 for(const e of stage.querySelectorAll('.pw-pc-skin,.pw-pc-card,.pw-value')){
  const raw=e.style.backgroundImage||'';
  const m=raw.match(/^url\(["']?(.*?)["']?\)$/);if(m)surfaces.push([e,m[1]]);
 }
 const retry=()=>{
  if(gen!==paintGeneration)return;
  paintStarted=false;backdropKey='';fit();stageArtworkReady();
 };
 const work=(async()=>{
  const list=await Promise.all([...images.map(repairElement),...surfaces.map(async([e,url])=>{
   const i=await loaded(url);if(!i)return false;
   if(gen===paintGeneration&&e.isConnected)e.style.backgroundImage='url("'+i.src+'")';
   return true;
  })]);
  let p=backdropPending,bg=await p;
  while(p!==backdropPending){p=backdropPending;bg=await p}
  return bg&&list.every(Boolean);
 })();
 work.then(ok=>{
  if(gen!==paintGeneration)return;
  if(!ok){window.pw943Block('Some artwork could not be downloaded.',retry);return}
  fit();fitPlayerNames(true);if(nodes.name)fitNameInput(nodes.name);preparePopupFootprint();
  stage.dataset.ready='true';stage.inert=false;releaseFrozen();window.pw962FinishBoot();
  // BUILD970: warm only the next likely phase's main plate, without delaying current controls.
  const next=kind.startsWith('home')?['play','howto','record','options'].map(k=>'assets/pw965/'+k+'-foreground.png'):
    kind==='play'?['assets/pw965/friend-foreground.png']:
    kind==='friend'?['assets/pw964/join-foreground.png']:kind.startsWith('lobby')?[wide()?M+'choose-pc-foreground.png':M+'choose-plate.png',N+(wide()?'invite-pc':'invite')+'-foreground.png']:
    kind.startsWith('choose')?[wide()?Q+'drawing-pc-foreground.png':'assets/pw960/drawing-tablet-foreground.png']:
    kind.startsWith('drawing')?(wide()?[Q+'winner-pc-foreground.png',...Array.from({length:3},(_,i)=>[N+'winner-medal'+(i+1)+'.png',N+'winner-base'+(i+1)+'.png']).flat()]:[L+'winner-foreground.png']):[];
  for(const path of next)loaded(versioned(path)).catch(()=>{});
  if(kind.startsWith('lobby')||kind.startsWith('choose')){
   const dk=wide()?'drawing-pc':'drawing';
   const paths=[wide()?Q+'drawing-pc-foreground.png':'assets/pw960/drawing-tablet-foreground.png',
    ...['back','mic','deafen','send'].map(x=>asset(dk+'-'+x+'.png')),
    ...(wide()?['like','dislike'].map(x=>asset(dk+'-'+x+'.png')):[A+'drawing-pc-like.png',A+'drawing-pc-dislike.png']),
    ...Array.from({length:10},(_,i)=>A+'drawing-color'+i+'.png'),
    ...['brush','fill','eraser','undo','clear'].map(x=>A+'drawing-'+x+'.png')];
   for(const path of paths)loaded(versioned(path)).catch(()=>{});
   for(const key of ['timer','hint'])loaded(asset('drawing-'+key+'-skin.png')).catch(()=>{});
  }
 }).catch(err=>{if(gen===paintGeneration)window.pw943Block('Paint World could not finish loading.',retry)});
}
D.fonts?.ready.then(()=>{fitPlayerNames(true);if(nodes.name)fitNameInput(nodes.name);syncRecordValues(true)});
let updateFrame=0,layoutRetryPending=false;
function updateNow(){updateQueued=false;updateFrame=0;if(layoutRetryPending)return;try{const k=getKind(),phase=state?.phase||'',room=roomCode||'',variant=k.startsWith('drawing')?String(pwDrawerRole())+'|'+phase+'|'+pwTurnKey():k.startsWith('choose')?String(state?.drawerId===myId&&!isMirrorTab):'';const key=k+'|'+variant+'|'+room+'|'+(wide()?'wide':tabletPortrait()?'tablet':'portrait')+(k==='lobby-pc'?(desktopLobbyThree()?'|three':'|stacked'):'');if(key!==lastRoom||phase!==lastPhase){lastRoom=key;lastPhase=phase;build(k)}sync();fit();fitPlayerNames();if(nodes.name&&nodes.name.dataset.fitted!=='yes'){fitNameInput(nodes.name);nodes.name.dataset.fitted='yes'}if(nodes.input)fitChatPlaceholder();stageArtworkReady()}catch(err){
 console.error('Paint World UI',err);
 if(stage.dataset.ready!=='true'&&!layoutRetryPending){
  layoutRetryPending=true;window.pw943Block('Initial layout: '+String(err.message||err),()=>{
   layoutRetryPending=false;lastRoom='';lastPhase='';paintStarted=false;backdropKey='';update();
  });
 }
}}
function update(){if(updateQueued)return;updateQueued=true;updateFrame=requestAnimationFrame(updateNow)}
function flushVisible(){if(D.visibilityState!=='visible')return;if(updateFrame)cancelAnimationFrame(updateFrame);updateNow()}
window.addEventListener('resize',()=>{closeSetting();fit();update()});window.visualViewport?.addEventListener('resize',()=>{fit();update()});
D.addEventListener('visibilitychange',flushVisible);window.addEventListener('focus',flushVisible);window.addEventListener('pageshow',flushVisible);
setInterval(update,120);update();
window.PW_UI_COMPLETE=window.PW_UI_BUILD;
})();
