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
if(typeof module!=="undefined"&&module.exports){
  module.exports={SETTINGS:SETTINGS,esc:esc,settingOptions:settingOptions,
    canEditSettings:canEditSettings,startLabel:startLabel,
    applySetting:applySetting};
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
 '<div id="pwRows"></div><div class="pw-menu" id="pwMenu"></div>'+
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
$("pwInvite").onclick=function(){
  if(typeof openInviteModal==="function")openInviteModal();
};
$("pwStart").onclick=function(){
  var b=$("startGameBtn");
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
var rows=$("pwRows"),menu=$("pwMenu"),openKey=null,valSpans={};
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
  l.onclick=function(){openMenu(s)};
  v.onclick=function(){openMenu(s)};
  rows.appendChild(l);rows.appendChild(v);
});
function openMenu(s){
  if(!canEditSettings(typeof isHost!=="undefined"&&isHost,
      typeof isMirrorTab!=="undefined"&&isMirrorTab)){
    if(typeof toast==="function")toast("Host will change the settings");
    return;
  }
  if(openKey===s.key){menu.style.display="none";openKey=null;return}
  openKey=s.key;menu.innerHTML="";
  var sel=$(s.sel),cur=sel?sel.value:"";
  settingOptions(sel).forEach(function(o){
    var b=document.createElement("button");b.textContent=o;
    if(o===cur)b.className="sel";
    b.onclick=function(){
      applySetting(sel,o);
      menu.style.display="none";openKey=null;sync();
    };
    menu.appendChild(b);
  });
  menu.style.left="560px";
  menu.style.top=Math.min(s.vy+118,2240-90-menu.children.length*86)+"px";
  menu.style.display="block";
  /* Lambi list (Draw Time/Rounds 10 option) me chuna hua option
     scroll karke dikhao, warna menu aadha khali lagta hai. */
  var selBtn=menu.querySelector(".sel");
  if(selBtn)menu.scrollTop=Math.max(0,selBtn.offsetTop-160);
}
stage.addEventListener("click",function(e){
  if(!menu.contains(e.target)&&!e.target.closest("#pwRows")){
    menu.style.display="none";openKey=null;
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
  var list=(s.players||[]).filter(function(p){return p.connected!==false});
  var sig=JSON.stringify(list.map(function(p){
    return[p.id,p.name,p.host,p.avatar&&p.avatar.photo?p.avatar.photo.length:0,
      p.avatar&&p.avatar.style]}))+myId;
  if(sig===playerSig)return;playerSig=sig;
  pwPlayers.className=list.length>2?"many":"";
  pwPlayers.innerHTML="";
  list.slice(0,8).forEach(function(p){
    var row=document.createElement("button");row.className="pw-prow";
    row.setAttribute("aria-label","View "+p.name);
    var av=typeof avatarSVG==="function"?avatarSVG(p.avatar,0,false,p.id):"";
    row.innerHTML='<span class="pw-pavatar">'+av+"</span>"+
      '<span class="pw-pname">'+esc(p.name)+"</span>"+
      (p.host?'<span class="pw-crown" aria-label="Host">👑</span>':"")+
      (p.id===myId?'<span class="pw-you">You</span>':"");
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
  if(!inLobby){menu.style.display="none";openKey=null;return}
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
  var count=(state.players||[]).filter(function(p){
    return p.connected!==false}).length;
  $("pwStart").setAttribute("aria-label",
    startLabel(isHost,typeof isMirrorTab!=="undefined"&&isMirrorTab,count));
}
setInterval(sync,250);
sync();
window.__pwLobby={sync:sync,sendChat:sendChat,openMenu:openMenu};
})();
