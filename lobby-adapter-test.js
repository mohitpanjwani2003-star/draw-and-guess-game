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
  ["settings asal change broadcast",'new Event("change"'],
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
console.log("\n"+pass+" pass, "+fail+" fail");
process.exit(fail?1:0);
