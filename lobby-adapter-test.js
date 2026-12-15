/* BUILD933 lobby adapter test: pure helpers + wiring + asset check.
   Asal 2-player sync parent cloud browser do context se karega. */
"use strict";
const fs=require("fs"),path=require("path");
const root=path.join(__dirname);
const ad=require(path.join(root,"lobby-adapter.js"));
let pass=0,fail=0;
function ok(name,cond){if(cond){pass++;console.log("PASS",name)}
  else{fail++;console.log("FAIL",name)}}
/* 5 settings hi, Language/Word Count nahi */
ok("5 settings",ad.SETTINGS.length===5);
ok("settings keys",ad.SETTINGS.map(s=>s.key).join(",")==="players,drawTime,rounds,mode,hints");
ok("select ids asal app.js wale",
  ad.SETTINGS.map(s=>s.sel).join(",")==="setMaxPlayers,setDrawTime,setRounds,setGameMode,setHints");
/* guest read-only, host edit */
ok("host edit",ad.canEditSettings(true,false)===true);
ok("guest read-only",ad.canEditSettings(false,false)===false);
ok("mirror read-only",ad.canEditSettings(true,true)===false);
/* START label asal state */
ok("solo host need 2+",ad.startLabel(true,false,1)==="Need 2+ players");
ok("host 2 player start",ad.startLabel(true,false,2)==="Start game");
ok("guest waiting",ad.startLabel(false,false,2)==="Waiting for host");
/* options asal select se */
const fakeSel={options:[{value:"2"},{value:"3"},{value:"8"}]};
ok("options from select",ad.settingOptions(fakeSel).join(",")==="2,3,8");
ok("options missing select",ad.settingOptions(null).length===0);

/* Asal dropdown option + default index.html se naap ke (andaza nahi):
   Players 2-8 default 8, Draw Time default 80, Rounds 1-10 default 3,
   Game Mode default Medium, Hints 0-5 default 2. Adapter menu inhi
   select se banta hai, isliye miss/extra option mumkin nahi. */
const indexHtml=fs.readFileSync(path.join(root,"index.html"),"utf8");
function selOpts(id){
  const m=indexHtml.match(new RegExp('<select id="'+id+'">([\\s\\S]*?)</select>'));
  if(!m)return{opts:[],def:null};
  const opts=[...m[1].matchAll(/<option( selected)?>([^<]+)<\/option>/g)];
  return{opts:opts.map(o=>o[2]),
    def:(opts.find(o=>o[1])||[])[2]||null};
}
const EXPECT={
  setMaxPlayers:{opts:"2,3,4,5,6,7,8",def:"8"},
  setDrawTime:{opts:"15,30,45,60,80,90,120,150,180,240",def:"80"},
  setRounds:{opts:"1,2,3,4,5,6,7,8,9,10",def:"3"},
  setGameMode:{opts:"Easy,Medium,Hard",def:"Medium"},
  setHints:{opts:"0,1,2,3,4,5",def:"2"}};
for(const s of ad.SETTINGS){
  const got=selOpts(s.sel),exp=EXPECT[s.sel];
  ok(s.label+" options "+exp.opts,got.opts.join(",")===exp.opts);
  ok(s.label+" default "+exp.def,got.def===exp.def);
}
/* naam escape (XSS nahi) */
ok("esc",ad.esc('<b>"x"</b>')==="&lt;b&gt;&quot;x&quot;&lt;/b&gt;");
/* wiring: adapter asal handler bulata hai, photo-only nahi */
const src=fs.readFileSync(path.join(root,"lobby-adapter.js"),"utf8");
for(const [name,needle] of [
  ["back asal backBtn",'realClick("backBtn")'],
  ["mic asal micBtn",'realClick("micBtn")'],
  ["deafen asal deafenBtn",'realClick("deafenBtn")'],
  ["invite asal openInviteModal","openInviteModal()"],
  ["start asal startGameBtn",'$("startGameBtn")'],
  ["chat asal guessForm submit",'new Event("submit"'],
  ["settings asal change broadcast",'new E("change"'],
  ["players asal avatarSVG","avatarSVG(p.avatar"],
  ["crown sirf host","p.host?"],
])ok(name,src.includes(needle));
ok("Done button nahi",!/Done/.test(src));
/* index wiring: purani lobby.css gayi, pw css+adapter+stage hai */
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
ok("lobby.css load nahi",!html.includes("lobby.css"));
ok("lobby-pw.css load",html.includes("lobby-pw.css"));
ok("adapter load app.js ke baad",
  html.indexOf("app.js")<html.indexOf("lobby-adapter.js"));
ok("pwLobby stage div",html.includes('id="pwLobby"'));
ok("invite modal asal IDs",html.includes('id="inviteCopyLinkBtn"')&&
  html.includes('id="inviteCopyCodeBtn"')&&html.includes('id="inviteRoomCode"'));
ok("username modal asal IDs",html.includes('id="identityModal"')&&
  html.includes('id="nameInput"'));
/* modal theme: glass blur nahi, Paint World rang */
const css=fs.readFileSync(path.join(root,"lobby-pw.css"),"utf8");
ok("invite Paint World cream",css.includes("#inviteModal .modal-card")&&
  css.includes("#fff6e8"));
ok("modal glass blur band",css.includes("backdrop-filter:none"));
ok("username Paint World",css.includes("#identityModal .modal-card"));
ok("copy link teal / code pink",css.includes("#inviteCopyLinkBtn")&&
  css.includes("#1fbdb4")&&css.includes("#f56fa1"));
/* missing asset zero: adapter+css ke har assets/lobby-pw file exist */
const refs=new Set();
for(const m of (src+css).matchAll(/assets\/lobby-pw\/([A-Za-z0-9_.-]+)/g))
  refs.add(m[1]);
for(const s of ad.SETTINGS){refs.add("label-"+s.file+".webp");
  refs.add("value-"+s.file+".webp")}
let missing=[];
for(const r of refs)
  if(!fs.existsSync(path.join(root,"assets/lobby-pw",r)))missing.push(r);
ok("missing asset zero ("+refs.size+" check)",missing.length===0);
if(missing.length)console.log("missing:",missing.join(","));
for(const bg of ["lobby-pw/bg-master.webp"])
  ok("bg "+bg,fs.existsSync(path.join(root,"assets",bg)));
/* ---- 8 defect fix assert (browser fail list 15 Dec raat) ---- */
/* 1 dropdown: menu button static (absolute strip band) + value badle */
ok("1 menu button static specificity",css.includes("#pwStage .pw-menu button{position:static"));
ok("1 menu width/height",css.includes("width:340px")&&css.includes("max-height:760px"));
let evts=[];
const fakeEvent=class{constructor(t,o){this.type=t;this.bubbles=o&&o.bubbles}};
const fakeSel2={value:"8",dispatchEvent(e){evts.push(e.type);return true}};
ok("1 value badli 8->4",ad.applySetting(fakeSel2,"4",fakeEvent)===true&&fakeSel2.value==="4");
ok("1 change event gaya",evts.join(",")==="change");
ok("1 applySetting wiring",src.includes("applySetting(sel,o)"));
/* 2 Invite modal Paint World !important, title kata nahi */
ok("2 invite card cream important",css.includes("html body #inviteModal .modal-card")&&css.includes("background:#fff6e8!important"));
ok("2 invite title padding close se alag",css.includes("padding:0 44px!important"));
ok("2 invite close andar",css.includes("top:12px!important;right:12px!important"));
/* 3 background seam sync */
ok("3 bg cover master sync",css.includes("bg-master.webp")&&css.includes("filter:none"));
ok("3 stage shadow seam band",css.includes("box-shadow:none}")&&!css.includes("180px 90px"));
/* 4 player row: relative, baked avatar dhaka, naam flex */
ok("4 prow relative specificity",css.includes("#pwStage .pw-prow{")&&css.includes("position:relative;width:100%"));
ok("4 baked avatar opaque plate",css.includes("background:#fdf3e3;border-radius:36px"));
ok("4 naam flex min-width 0",css.includes(".pw-pname{flex:1 1 auto;min-width:0"));
/* 5 chat heading neeche bubbles */
ok("5 chat box heading se neeche",css.includes("top:1504px")&&css.includes(".pw-chat-panel"));
/* 6 toast chhota andar */
ok("6 toast max-width chhota",css.includes("max-width:min(88vw,420px)!important"));
ok("6 toast top andar",css.includes("top:calc(env(safe-area-inset-top) + 12px)!important"));
/* 7 stray Invite leak band */
ok("7 copyInviteBtn loading/home band drawing chhod",css.includes("html body:not(.in-drawing):not(.in-turnend) #copyInviteBtn{display:none!important"));
/* 8 username Paint World, button stretched nahi */
ok("8 identity card cream important",css.includes("html body #identityModal .modal-card"));
ok("8 big-btn width pakki",css.includes("html body #identityModal .big-btn{")&&css.includes("width:100%!important"));
ok("8 droplet band",css.includes("#identityModal .big-btn::before")&&css.includes("display:none!important;content:none!important"));
ok("8 avatar button flex",css.includes("#identityModal .avatar-controls button{"));

/* ---- BUILD935 browser dobara fail fix assert ---- */
ok("935 menu stage ke bahar root par",src.includes('root.appendChild(menu)')&&!src.includes('class="pw-menu" id='));
ok("935 menu fixed inline important",src.includes('position:"fixed",display:"block"')&&src.includes('setProperty(prop,val,"important")'));
ok("935 menu height overflow pakka",src.includes('"max-height":mh+"px"')&&src.includes('"overflow-y":"auto"'));
ok("935 menu option height 48",src.includes('"min-height":"48px"'));
ok("935 menu anchor rect se jagah",src.includes("getBoundingClientRect()"));
ok("935 pw invite modal alag DOM",src.includes('pwInv.id="pwInviteModal"')&&src.includes('document.body.appendChild(pwInv)'));
ok("935 pw modal purana modal chhupaye",src.includes('old.classList.add("hidden")'));
ok("935 pw copy asal button se",src.includes('"inviteCopyLinkBtn"')&&src.includes('"inviteCopyCodeBtn"'));
ok("935 modal ::before drip band",css.includes("#inviteModal .modal-card::before")&&css.includes("display:none!important;content:none!important;background:none!important"));
ok("935 toast inline important",src.includes("function fixToast()")&&src.includes('"max-width":"min(88vw,420px)"'));
ok("935 avatar static single frame",src.includes("avatarSVG(p.avatar,0,true,p.id)"));
ok("935 player plate chaudi naam 27px",css.includes("left:70px;top:1466px;width:428px")&&css.includes("font-size:27px"));
ok("938 version 938",html.includes("20261215-938")&&!html.includes("20261215-937"));
/* CSS rule order: lobby-pw style.css ke baad load hoti hai */
ok("935 css order style ke baad",html.indexOf("style.css")<html.indexOf("lobby-pw.css"));
/* ---- BUILD936 browser fail fix assert ---- */
const dup=ad.dedupePlayers([{id:"a",name:"GuestTwo"},{id:"b",name:"GuestReal"},{id:"a",name:"GuestTwo"},{id:"b",name:"GuestReal"},{id:"c",name:"Off",connected:false}]);
ok("936 duplicate row ek baar",dup.map(p=>p.name).join(",")==="GuestTwo,GuestReal");
ok("936 dedupe syncPlayers me",src.includes("var list=dedupePlayers(s.players||[])"));
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
ok("936 app.js sorted dedupe",app.includes("q.sessionId===p.sessionId"));
ok("936 seam blur band poora bg",css.includes("#pwLobby{background:url(assets/lobby-pw/bg-master.webp)")&&!css.includes("blur(28px)"));
ok("936 naam chhota avatar gol",css.includes("font-size:27px")&&css.includes("width:58px;height:58px;aspect-ratio:1"));
ok("936 in-game invite wrap pw modal",src.includes("window.openInviteModal=_wrappedOpenInvite")&&src.includes("__pwWrapped"));
ok("936 copy rang gehra",src.includes('"#0f766e"')&&src.includes('"#db2777"')&&css.includes("background:#0f766e!important"));
ok("936 toast width max-content",css.includes("width:max-content!important"));
ok("936 drawing toolbar apni jagah",css.includes("top:54.5%!important")&&css.includes("max-height:15%!important"));
ok("936 palette swatch gol height band",css.includes("height:92%!important;width:auto!important")&&css.includes("aspect-ratio:1!important;border-radius:50%!important"));
ok("936 guess bar neeche slot",css.includes("var(--stageH)*.878")&&css.includes("width:calc(var(--stageW)*.40)!important"));
ok("936 drawing avatar gol",css.includes("object-fit:cover!important"));
ok("936 landscape toolbar guess",css.includes("top:67.5%!important")&&css.includes("var(--stageH)*.705"));

/* ---- BUILD937 P0/P1 browser fail fix assert ---- */
const dup2=ad.dedupePlayers([{id:"a",name:"Mohit",friendCode:"ABC12"},{id:"b",name:"Mohit",friendCode:"ABC12"},{id:"c",name:"Guest",friendCode:"XYZ99"}]);
ok("937 same identity ek row friendCode",dup2.length===2&&dup2[0].id==="a");
ok("937 stroke window move fallback",app.includes("addEventListener('pointermove',_boardMove)"));
ok("937 stroke capture throw guard",app.includes("try{board.setPointerCapture(e.pointerId)}catch"));
ok("937 stroke NaN guard",app.includes("!isFinite(a.x)"));
ok("937 word hide guesser s.word ignore",app.includes("if(!showAll&&s.phase==='drawing')")&&app.includes("s.hintParts.map(x=>group(x.chars,x.count))"));
ok("937 canvas pointer pakka",css.includes("#board,html body.in-turnend #board{pointer-events:auto!important"));
ok("937 seam ek bg dono context",css.includes("#pwLobby,#pwBgCover{background:url(assets/lobby-pw/bg-master.webp)"));
ok("937 toolbar neeche swatch gol",css.includes("top:54.5%!important;height:14.5%!important")&&css.includes("max-height:calc(var(--stageW)*.064)!important"));
ok("937 guess bar neeche kata nahi",css.includes("var(--stageH)*.875")&&css.includes("box-sizing:border-box!important;z-index:35!important"));
ok("937 avatar gol barabar",css.includes("width:calc(var(--stageW)*.07)!important;height:calc(var(--stageW)*.07)!important"));
ok("937 invite copy gehra",css.includes("#copyInviteBtn,html body #copyRoomLinkBtn{background:#0f766e!important"));
ok("937 players row box andar",css.includes("#pwStage .pw-prow{flex:1 1 0!important;min-height:0!important"));

/* ---- BUILD938 identity/stroke/seam fix assert ---- */
const dup3=ad.dedupePlayers([{id:"h",name:"Mohit",friendCode:"11111",host:true},{id:"g",name:"Mohit",friendCode:"22222",legacyCode:"11111"},{id:"x",name:"Guest",friendCode:"33333"}]);
ok("938 override guest host row me merge ek row",dup3.length===2&&dup3[0].host===true);
const dup4=ad.dedupePlayers([{id:"g",name:"Mohit",friendCode:"22222",legacyCode:"11111"},{id:"h",name:"Mohit",friendCode:"11111",host:true}]);
ok("938 host row pehle na ho to bhi host keep",dup4.length===1&&dup4[0].id==="h");
ok("938 own-room override legacy asli UID",app.includes("roomCode===roomCodeForUid(friendCode)?friendCode:undefined"));
ok("938 own-room already-open reclaim override nahi",app.includes("apna room: random override identity se duplicate"));
ok("938 drawer identity key check",app.includes("function _isMyDrawerRow")&&app.includes("_isMyDrawerRow(state)"));
ok("938 stroke wrap fallback rate-box guard",app.includes("$('canvasWrap').addEventListener('pointerdown',_boardDown)")&&app.includes("closest('.rate-box')"));
ok("938 rate-box drawer display important band",app.includes("setProperty('display'")&&app.includes("!_isMyDrawerRow(s)"));
ok("938 word choices DOM saaf drawing",app.includes("s.phase==='drawing'&&ov.innerHTML"));
ok("938 crown You ek row",src.includes("p.host&&(isHost||"));
ok("938 mirror START reclaim",src.includes("_mirrorReclaim(true)")&&src.includes("_pendingStartAfterReclaim"));
ok("938 seam master bg drawing",css.includes("html body.in-drawing,html body.in-choosing")&&css.includes("bg-master.webp) center/cover no-repeat #56a9e6!important"));
ok("938 toolbar header se door",css.includes("top:53.8%!important;height:14%!important"));
ok("938 guess bar neeche poora",css.includes("var(--stageH)*.888")&&css.includes("var(--stageW)*.425"));
ok("938 avatar gol min barabar",css.includes("min-width:calc(var(--stageW)*.075)!important"));
ok("938 duplicate invite room-box band",css.includes("#copyRoomLinkBtn,html body.in-choosing #copyRoomLinkBtn"));

console.log("\n"+pass+" pass, "+fail+" fail");
process.exit(fail?1:0);
