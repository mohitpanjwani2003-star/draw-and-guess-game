/* BUILD933 lobby adapter: pilot v4/v5 Paint World stage (design freeze)
   ko asal app.js game logic se jodta hai. Har photo button asal handler
   bulata hai — settings select change (host broadcast sync), chat
   guessForm submit, START startGameBtn, back/mic/deafen topnav button,
   Invite openInviteModal. Purani lobby.css load nahi hoti, stage
   #screen-game ke bahar hai isliye BUILD902 hide-rule ispar lagta hi nahi. */
(function(){
"use strict";
var SETTINGS=[
 {key:"players",file:"players",label:"Players",sel:"setMaxPlayers",stateKey:"maxPlayers",ly:560,vy:547},
 {key:"drawTime",file:"drawtime",label:"Draw Time",sel:"setDrawTime",stateKey:"drawTime",ly:679,vy:666},
 {key:"rounds",file:"rounds",label:"Rounds",sel:"setRounds",stateKey:"rounds",ly:873,vy:861},
 {key:"mode",file:"mode",label:"Game Mode",sel:"setGameMode",stateKey:"gameMode",ly:983,vy:969},
 {key:"hints",file:"hints",label:"Hints",sel:"setHints",stateKey:"hints",ly:1192,vy:1179}];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* Pure helpers — node test inhi ko assert karta hai. */
function settingOptions(selectEl){
  if(!selectEl||!selectEl.options)return[];
  return Array.prototype.map.call(selectEl.options,function(o){return o.value});
}
function canEditSettings(host,mirror){return !!host&&!mirror}
/* Dropdown option select: asal select value badlo + change event,
   app.js host handler broadcast sync karta hai. Test isi ko assert
   karta hai ki value asal me badli aur event gaya. */
function applySetting(sel,value,EventCtor){
  if(!sel)return false;
  sel.value=value;
  var E=EventCtor||(typeof Event!=="undefined"?Event:null);
  if(E&&sel.dispatchEvent)
    sel.dispatchEvent(new E("change",{bubbles:true}));
  return sel.value===value;
}
function startLabel(host,mirror,count){
  if(host)return count<2?"Need 2+ players":"Start game";
  return mirror?"Start game":"Waiting for host";
}
/* BUILD936 duplicate row band: ek player ek row. Same id dobara aaye
   (mirror/rejoin state) to pehli entry hi rahe, purani row render
   innerHTML saaf karke hi banti hai. */
function dedupePlayers(list){
  var seen={},out=[];
  (list||[]).forEach(function(p){
    if(!p||p.connected===false)return;
    /* BUILD938 identity teeno key: friendCode+legacyCode+sessionId.
       Override guest (legacy=creator) host row me merge, Host+You
       duplicate band. Host row pehle rakho. */
    var keys=[p.friendCode,p.legacyCode,p.sessionId,p.id].filter(Boolean);
    var dup=keys.some(function(k){return seen[k]});
    if(dup){
      var keep=out.find(function(q){return [q.friendCode,q.legacyCode,q.sessionId,q.id].filter(Boolean).some(function(k){return keys.includes(k)})});
      if(keep&&p.host&&!keep.host){out[out.indexOf(keep)]=p;keys.forEach(function(k){seen[k]=1})}
      return;
    }
    keys.forEach(function(k){seen[k]=1});out.push(p);
  });
  return out;
}
if(typeof module!=="undefined"&&module.exports){
  module.exports={SETTINGS:SETTINGS,esc:esc,settingOptions:settingOptions,
    canEditSettings:canEditSettings,startLabel:startLabel,
    applySetting:applySetting,dedupePlayers:dedupePlayers};
  return;
}
var root=document.getElementById("pwLobby");
if(!root)return;
var A="assets/lobby-pw/";
root.innerHTML=
 '<div id="pwBgCover"></div><div id="pwStage">'+
 '<img class="pw-art" id="pwBgMaster" src="'+A+'bg-master.webp" style="left:0;top:0" alt="">'+
 '<img class="pw-art" src="'+A+'header.webp" style="left:50px;top:50px;width:905px;height:200px" alt="">'+
 '<button id="pwBack" style="left:88px;top:102px;width:104px;height:110px" aria-label="Back"><img src="'+A+'btn-back.webp" alt=""></button>'+
 '<button id="pwMic" style="left:722px;top:102px;width:104px;height:110px" aria-pressed="false" aria-label="Mic"><img src="'+A+'btn-mic.webp" alt=""></button>'+
 '<button id="pwDeafen" style="left:828px;top:102px;width:104px;height:110px" aria-pressed="false" aria-label="Deafen"><img src="'+A+'btn-deafen.webp" alt=""></button>'+
 '<img class="pw-art" src="'+A+'settings-panel.webp" style="left:58px;top:398px;width:894px;height:950px" alt="">'+
 '<div id="pwRows"></div>'+
 '<img class="pw-art pw-players-panel" src="'+A+'players-panel.webp" style="left:58px;top:1338px;width:444px;height:594px" alt="">'+
 '<div id="pwPlayers"></div>'+
 '<img class="pw-art pw-chat-panel" src="'+A+'chat-panel.webp" style="left:502px;top:1338px;width:450px;height:474px" alt="">'+
 '<div id="pwChatBox" role="log" aria-live="polite" aria-label="Chat"></div>'+
 '<input id="pwChatInput" style="left:535px;top:1688px;width:272px;height:92px" maxlength="60" placeholder="Type a message..." aria-label="Type a message" autocomplete="off" enterkeyhint="send">'+
 '<button id="pwChatSend" style="left:812px;top:1688px;width:86px;height:94px" aria-label="Send"><img src="'+A+'btn-send.webp" alt=""></button>'+
 '<button id="pwStart" style="left:42px;top:1930px;width:918px;height:250px" aria-label="Start game"><img src="'+A+'start.webp" alt=""></button>'+
 '<button id="pwInvite" style="left:538px;top:1805px;width:350px;height:153px" aria-label="Invite"><img src="'+A+'invite.webp" alt=""></button>'+
 '<img class="pw-art" src="'+A+'pencil.webp" style="left:82px;top:228px;width:203px;height:247px" alt="">'+
 '<img class="pw-art" src="'+A+'brushchar.webp" style="left:752px;top:228px;width:193px;height:227px" alt="">'+
 '</div>';
var stage=document.getElementById("pwStage");
function fit(){
  var vv=window.visualViewport;
  var w=vv?vv.width:innerWidth,h=vv?vv.height:innerHeight;
  var s=Math.min(w/1008,h/2240);
  stage.style.transform="translate(-50%,-50%) scale("+s+")";
}
addEventListener("resize",fit);
if(window.visualViewport)visualViewport.addEventListener("resize",fit);
fit();
function $(id){return document.getElementById(id)}
function realClick(id){var b=$(id);if(b)b.click()}
$("pwBack").onclick=function(){realClick("backBtn")};
$("pwMic").onclick=function(){realClick("micBtn")};
$("pwDeafen").onclick=function(){realClick("deafenBtn")};
/* BUILD935: purana inviteModal DOM purani CSS ke ::before/glass se
   kabhi saaf nahi hua. Apna pw modal, inline !important, copy asal
   purane copy button se hi hota hai. */
var pwInv=document.createElement("div");pwInv.id="pwInviteModal";
pwInv.innerHTML='<div id="pwInvCard"><button id="pwInvX" aria-label="Close">×</button>'+
 '<h3>Invite to this room</h3><p>Room code</p><div id="pwInvCode"></div>'+
 '<input id="pwInvLink" type="text" readonly aria-label="Room invite link">'+
 '<button id="pwInvCopyLink">Copy room link</button>'+
 '<button id="pwInvCopyCode">Copy room code</button></div>';
document.body.appendChild(pwInv);
impAll(pwInv,{position:"fixed",inset:"0",display:"none","align-items":"center",
 "justify-content":"center",background:"rgba(38,50,74,.48)",padding:"20px",
 "box-sizing":"border-box","z-index":"1300"});
impAll(pwInv.firstChild,{background:"#fff6e8","background-image":"none",
 border:"5px solid #fff","border-radius":"44px",color:"#26324a",
 "text-align":"center",padding:"40px 32px 32px",width:"min(92vw,420px)",
 "box-sizing":"border-box",position:"relative",
 "box-shadow":"0 32px 72px rgba(43,110,163,.4)"});
impAll(pwInv.querySelector("h3"),{color:"#8b6fe8","font-size":"27px",
 margin:"0 0 10px",padding:"0 40px"});
impAll(pwInv.querySelector("p"),{color:"#7a6a55","font-weight":"700",margin:"0"});
impAll($("pwInvCode"),{"font-size":"56px","font-weight":"700",color:"#f56fa1",
 "line-height":"1.15","letter-spacing":".08em"});
impAll($("pwInvLink"),{width:"100%","box-sizing":"border-box",
 border:"3px solid #f0dfc2","border-radius":"24px",background:"#fffaf0",
 padding:"13px 16px","font-size":"14px",color:"#26324a","text-align":"center",
 margin:"14px 0 4px"});
[["pwInvCopyLink","#0f766e"],["pwInvCopyCode","#db2777"]].forEach(function(x){
  impAll($(x[0]),{display:"block",width:"100%",margin:"14px 0 0",border:"0",
   "border-radius":"44px",color:"#fff","font-size":"20px","font-weight":"700",
   padding:"16px",cursor:"pointer",background:x[1],"background-image":"none"});
  $(x[0]).onclick=function(){
    realClick(x[0]==="pwInvCopyLink"?"inviteCopyLinkBtn":"inviteCopyCodeBtn");
    var b=$(x[0]),t=b.textContent;b.textContent="✓ Copied!";
    setTimeout(function(){b.textContent=t},1600);
  };
});
impAll($("pwInvX"),{position:"absolute",top:"12px",right:"12px",width:"44px",
 height:"44px","border-radius":"50%",border:"4px solid #fff",
 background:"#e63946","background-image":"none",color:"#fff",
 "font-size":"22px",cursor:"pointer","line-height":"1","z-index":"6"});
function closePwInvite(){imp(pwInv,"display","none")}
$("pwInvX").onclick=closePwInvite;
pwInv.addEventListener("click",function(e){if(e.target===pwInv)closePwInvite()});
/* BUILD936 in-game Invite bhi pw modal hi: purana openInviteModal
   wrap karo taaki lobby, game-top, copyInviteBtn — har jagah se
   cream pw modal khule, glass kabhi nahi. */
function showPwInvite(){
  var old=$("inviteModal");
  if(old&&!old.classList.contains("hidden")){
    $("pwInvCode").textContent=$("inviteRoomCode").textContent;
    $("pwInvLink").value=$("inviteModalLink").value;
    old.classList.add("hidden");
    imp(pwInv,"display","flex");
    return true;
  }
  return false;
}
if(typeof openInviteModal==="function"&&!openInviteModal.__pwWrapped){
  var _origOpenInvite=openInviteModal;
  var _wrappedOpenInvite=function(){
    _origOpenInvite();showPwInvite();fixToast();
  };
  _wrappedOpenInvite.__pwWrapped=true;
  window.openInviteModal=_wrappedOpenInvite;
}
$("pwInvite").onclick=function(){
  if(typeof openInviteModal==="function")openInviteModal();
};
/* Toast inline !important: purani CSS ka bada kata oval band. */
function fixToast(){
  var t=$("toast");if(!t)return;
  impAll(t,{position:"fixed",left:"50%",top:"calc(env(safe-area-inset-top) + 12px)",
   bottom:"auto",transform:"translateX(-50%)","z-index":"1400",
   width:"fit-content","max-width":"min(88vw,420px)",height:"auto",
   "max-height":"none",overflow:"visible",background:"#f56fa1",
   "background-image":"none",color:"#fff",border:"3px solid #fff",
   "border-radius":"999px",padding:"10px 22px","font-size":"15px",
   "line-height":"1.3","font-weight":"700","text-align":"center",
   "white-space":"normal","pointer-events":"none","box-sizing":"border-box"});
  if(!t.classList.contains("hidden"))imp(t,"display","block");
}
fixToast();
$("pwStart").onclick=function(){
  var b=$("startGameBtn");
  if(typeof isMirrorTab!=="undefined"&&isMirrorTab&&!isHost&&typeof _mirrorReclaim==="function"){
    window._pendingStartAfterReclaim=Date.now();_mirrorReclaim(true);
    if(typeof toast==="function")toast("Taking over as host — game will start automatically");
    return;
  } /* BUILD938 mirror creator START Waiting par atka na rahe, reclaim+auto start */
  if(b&&!b.disabled){b.click();return}
  if(typeof toast==="function")
    toast(isHost?"At least 2 players needed — share the link!":
      "Waiting for host to start…");
};
/* Chat: asal guessForm submit — host tak sync app.js khud karta hai. */
function sendChat(){
  var inp=$("pwChatInput"),v=inp.value.trim();if(!v)return;
  var gi=$("guessInput"),gf=$("guessForm");
  if(!gi||!gf)return;
  gi.value=v;
  gf.dispatchEvent(new Event("submit",{bubbles:true,cancelable:true}));
  if(!gi.value)inp.value="";
}
$("pwChatSend").onclick=sendChat;
$("pwChatInput").addEventListener("keydown",function(e){
  if(e.key==="Enter")sendChat();
});
/* Settings rows: label+value dono tap = menu (host), guest read-only. */
var rows=$("pwRows"),openKey=null,valSpans={};
/* BUILD935: menu stage ke andar tha — stage transform scale aur
   #pwLobby overflow ke kaaran asal browser me patli kati strip banta
   tha, sirf position:static se nahi sudhra. Ab menu root par fixed,
   har style inline !important, purani CSS jeet hi nahi sakti. */
var menu=document.createElement("div");menu.id="pwMenu";menu.className="pw-menu";
root.appendChild(menu);
function imp(el,prop,val){el.style.setProperty(prop,val,"important")}
function impAll(el,map){for(var k in map)imp(el,k,map[k])}
SETTINGS.forEach(function(s){
  var l=document.createElement("button");
  l.setAttribute("aria-label",s.label);
  l.style.cssText="left:140px;top:"+s.ly+"px;width:337px;height:95px";
  l.innerHTML='<img src="'+A+"label-"+s.file+'.webp" alt="">';
  var v=document.createElement("button");v.className="pw-value";
  v.setAttribute("aria-label",s.label+" value");
  v.style.cssText="left:572px;top:"+s.vy+"px;width:298px;height:"+
    (s.key==="mode"?108:110)+"px";
  v.innerHTML='<img src="'+A+"value-"+s.file+'.webp" alt=""><span></span>';
  valSpans[s.key]=v.querySelector("span");
  l.onclick=function(){openMenu(s,l)};
  v.onclick=function(){openMenu(s,v)};
  rows.appendChild(l);rows.appendChild(v);
});
function openMenu(s,anchor){
  if(!canEditSettings(typeof isHost!=="undefined"&&isHost,
      typeof isMirrorTab!=="undefined"&&isMirrorTab)){
    if(typeof toast==="function")toast("Host will change the settings");
    return;
  }
  if(openKey===s.key){imp(menu,"display","none");openKey=null;return}
  openKey=s.key;menu.innerHTML="";
  var sel=$(s.sel),cur=sel?sel.value:"";
  settingOptions(sel).forEach(function(o){
    var b=document.createElement("button");b.textContent=o;
    impAll(b,{position:"static",display:"block",width:"100%",
      "min-height":"48px",height:"auto",padding:"10px 14px",
      "box-sizing":"border-box","font-size":"19px","font-weight":"700",
      "border-radius":"16px","text-align":"center",color:"#26324a",
      background:o===cur?"#f56fa1":"transparent",border:"0",cursor:"pointer"});
    if(o===cur)imp(b,"color","#fff");
    b.onclick=function(ev){
      ev.stopPropagation();
      applySetting(sel,o);
      imp(menu,"display","none");openKey=null;sync();
    };
    menu.appendChild(b);
  });
  var r=anchor?anchor.getBoundingClientRect():null;
  var mw=190,mh=Math.min(menu.children.length*50+20,innerHeight*0.62);
  var left=r?Math.max(8,Math.min(r.right-mw,innerWidth-mw-8)):innerWidth-mw-8;
  var top=r?r.bottom+6:80;
  if(top+mh>innerHeight-8)top=Math.max(8,(r?r.top:80)-mh-6);
  impAll(menu,{position:"fixed",display:"block",left:left+"px",top:top+"px",
    width:mw+"px","max-height":mh+"px","overflow-y":"auto","overflow-x":"hidden",
    background:"#fffaf0",border:"4px solid #fff","border-radius":"24px",
    "box-shadow":"0 18px 44px rgba(43,110,163,.4)",padding:"10px",
    "box-sizing":"border-box","z-index":"1200"});
  var selBtn=null;
  Array.prototype.forEach.call(menu.children,function(b){
    if(b.textContent===cur)selBtn=b});
  if(selBtn)menu.scrollTop=Math.max(0,selBtn.offsetTop-90);
}
stage.addEventListener("click",function(e){
  if(!menu.contains(e.target)&&!e.target.closest("#pwRows")){
    imp(menu,"display","none");openKey=null;
  }
});
/* Chat mirror: asal #chatBox ke message pw bubbles me. */
var pwChat=$("pwChatBox"),chatSig="";
function syncChat(){
  var box=$("chatBox");if(!box)return;
  var msgs=Array.prototype.slice.call(box.children,-30);
  var sig=msgs.map(function(m){return m.className+"|"+m.textContent}).join("~");
  if(sig===chatSig)return;chatSig=sig;
  pwChat.innerHTML="";
  msgs.forEach(function(m){
    var d=document.createElement("div");
    var mine=typeof myName!=="undefined"&&myName&&
      m.textContent.indexOf(myName+":")===0;
    d.className="pw-bubble"+(mine?" me":
      (/system|join|leave|correct|winner/.test(m.className)?" sys":""));
    d.textContent=m.textContent;
    pwChat.appendChild(d);
  });
  pwChat.scrollTop=pwChat.scrollHeight;
}
/* Players: asal naam/avatar, crown sirf host, Host text nahi. */
var pwPlayers=$("pwPlayers"),playerSig="";
function syncPlayers(s){
  var list=dedupePlayers(s.players||[]);
  var sig=JSON.stringify(list.map(function(p){
    return[p.id,p.name,p.host,p.avatar&&p.avatar.photo?p.avatar.photo.length:0,
      p.avatar&&p.avatar.style]}))+myId;
  if(sig===playerSig)return;playerSig=sig;
  pwPlayers.className=list.length>2?"many":"";
  pwPlayers.innerHTML="";
  list.slice(0,8).forEach(function(p){
    var row=document.createElement("button");row.className="pw-prow";
    row.setAttribute("aria-label","View "+p.name);
    var av=typeof avatarSVG==="function"?avatarSVG(p.avatar,0,true,p.id):"";
    row.innerHTML='<span class="pw-pavatar">'+av+"</span>"+
      '<span class="pw-pname">'+esc(p.name)+"</span>"+
      (p.host?'<span class="pw-crown" aria-label="Host">👑</span>':"")+
      ((p.id===myId||(p.host&&(isHost||(typeof isMirrorTab!=="undefined"&&isMirrorTab))))?'<span class="pw-you">You</span>':""); /* BUILD938 crown+You ek hi row, myId drift par bhi */
    row.onclick=function(){
      if(typeof openProfile==="function")openProfile(p);
    };
    pwPlayers.appendChild(row);
  });
}
function sync(){
  var inLobby=typeof state!=="undefined"&&state&&state.phase==="lobby"&&
    document.body.classList.contains("in-game-screen");
  root.hidden=!inLobby;
  document.body.classList.toggle("pw-lobby",!!inLobby);
  if(!inLobby){imp(menu,"display","none");openKey=null;return}
  SETTINGS.forEach(function(s){
    var sel=$(s.sel);
    var val=state.settings?state.settings[s.stateKey]:(sel?sel.value:"");
    if(valSpans[s.key].textContent!==String(val))
      valSpans[s.key].textContent=String(val);
  });
  syncPlayers(state);
  syncChat();
  $("pwMic").setAttribute("aria-pressed",
    String(typeof micOn!=="undefined"&&!!micOn));
  $("pwDeafen").setAttribute("aria-pressed",
    String(typeof deafened!=="undefined"&&!!deafened));
  var count=dedupePlayers(state.players||[]).length;
  $("pwStart").setAttribute("aria-label",
    startLabel(isHost,typeof isMirrorTab!=="undefined"&&isMirrorTab,count));
}
setInterval(function(){sync();fixToast()},250);
sync();
window.__pwLobby={sync:sync,sendChat:sendChat,openMenu:openMenu};
})();
