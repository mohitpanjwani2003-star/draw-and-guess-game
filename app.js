"use strict";
/* Draw & Guess — original vanilla JS game. PeerJS for data + WebRTC voice. */
const $ = id => document.getElementById(id);
const WORDS = ["apple","banana","cat","dog","fish","bird","house","tree","sun","moon","star","car","bus","train","boat","plane","bicycle","ball","kite","book","pen","cup","hat","shoe","chair","table","bed","door","key","clock","phone","camera","guitar","piano","drum","cake","pizza","burger","ice cream","egg","milk","bread","cheese","flower","grass","leaf","rain","snow","cloud","rainbow","mountain","river","beach","island","bridge","castle","king","queen","crown","robot","rocket","planet","elephant","lion","tiger","monkey","rabbit","turtle","snake","frog","butterfly","bee","spider","snowman","umbrella","glasses","watch","bag","box","gift","balloon","candle","ladder","hammer","scissors","toothbrush","soap","towel","mirror","window","garden","school","hospital","market","village","cricket","football","tennis","swimming","dancing","singing","sleeping","running","fishing","camping","birthday","wedding","festival","winter","summer","morning","night","happy","angry","surprised","hungry","thirsty","hot dog","teddy bear","paper plane","traffic light","iceberg","volcano","waterfall","lighthouse","hot air balloon"];
const COLORS = ["#000000","#ffffff","#808080","#c0c0c0","#ff0000","#ff7f00","#ffd23f","#00a651","#00b0f0","#0047ab","#7b2d8b","#ff69b4","#8b4513","#f1c27d","#006400","#40e0d0"];
const BRUSHES = [2,5,10,18,30];
const SKINS = ["#ffd9b3","#f1c27d","#e0ac69","#c68642","#8d5524","#ffe0e6","#c3f0ca","#bde0fe"];
const BGS = ["#ebf4ff","#fff5eb","#f0fff4","#fff0f6","#faf5ff","#fffff0","#e6fffa","#ffe4e1"];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s).trim().toLowerCase().replace(/\s+/g," ");
const hostPeerId = code => "mohit-draw-guess-" + code.toLowerCase();
const randomCode = () => Array.from({length:5},()=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join("");

/* ---------- Avatar (original SVG) ---------- */
let avatar = {skin:0,eyes:0,mouth:0,hat:0,bg:0};
try { avatar = Object.assign(avatar, JSON.parse(localStorage.getItem("dg_avatar")||"{}")); } catch(e){}
function avatarSVG(av){
  const skin=SKINS[av.skin%SKINS.length], bg=BGS[av.bg%BGS.length];
  let eyes="";
  if(av.eyes%4===0) eyes='<circle cx="38" cy="46" r="4.5" fill="#222"/><circle cx="62" cy="46" r="4.5" fill="#222"/>';
  else if(av.eyes%4===1) eyes='<path d="M31 47 Q38 39 45 47" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M55 47 Q62 39 69 47" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  else if(av.eyes%4===2) eyes='<circle cx="38" cy="46" r="4.5" fill="#222"/><path d="M55 46 L69 46" stroke="#222" stroke-width="3.5" stroke-linecap="round"/>';
  else eyes='<path d="M38 39 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5-2.4 -4.5 2.4 .9-5 -3.6-3.5 5-.7z" fill="#f6ad55"/><path d="M62 39 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5-2.4 -4.5 2.4 .9-5 -3.6-3.5 5-.7z" fill="#f6ad55"/>';
  let mouth="";
  if(av.mouth%4===0) mouth='<path d="M36 64 Q50 77 64 64" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  else if(av.mouth%4===1) mouth='<ellipse cx="50" cy="68" rx="9" ry="7" fill="#7b341e"/><ellipse cx="50" cy="71" rx="6" ry="3.5" fill="#fc8181"/>';
  else if(av.mouth%4===2) mouth='<path d="M35 62 h30 v6 a15 9 0 0 1 -30 0z" fill="#fff" stroke="#222" stroke-width="2.5"/><path d="M42 62 v8 M50 62 v10 M58 62 v8" stroke="#cbd5e0" stroke-width="2"/>';
  else mouth='<path d="M50 64 q-6 7 -13 2 M50 64 q6 7 13 2" stroke="#222" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
  let hat="";
  if(av.hat%5===1) hat='<path d="M24 34 a26 20 0 0 1 52 0z" fill="#e53e3e"/><rect x="18" y="32" width="64" height="7" rx="3.5" fill="#c53030"/>';
  else if(av.hat%5===2) hat='<path d="M28 32 l4-16 11 10 7-15 7 15 11-10 4 16z" fill="#ffd23f" stroke="#d69e2e" stroke-width="2"/>';
  else if(av.hat%5===3) hat='<path d="M50 2 L66 34 H34z" fill="#805ad5"/><circle cx="50" cy="5" r="6" fill="#ff69b4"/><circle cx="47" cy="22" r="3" fill="#ffd23f"/><circle cx="55" cy="29" r="3" fill="#48bb78"/>';
  else if(av.hat%5===4) hat='<path d="M22 52 a28 28 0 0 1 56 0" stroke="#2d3748" stroke-width="6" fill="none"/><rect x="15" y="48" width="13" height="22" rx="6" fill="#2d3748"/><rect x="72" y="48" width="13" height="22" rx="6" fill="#2d3748"/>';
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="100" fill="${bg}"/><circle cx="50" cy="54" r="31" fill="${skin}"/><circle cx="33" cy="58" r="5" fill="#feb2b2" opacity=".65"/><circle cx="67" cy="58" r="5" fill="#feb2b2" opacity=".65"/>${eyes}${mouth}${hat}</svg>`;
}
function saveProfile(){
  localStorage.setItem("dg_name", $("nameInput").value.trim());
  localStorage.setItem("dg_avatar", JSON.stringify(avatar));
}
function renderAvatarPreview(){ $("avatarPreview").innerHTML = avatarSVG(avatar); }
document.querySelectorAll("[data-av]").forEach(btn => btn.addEventListener("click", () => {
  const k = btn.dataset.av, max = {skin:SKINS.length,eyes:4,mouth:4,hat:5,bg:BGS.length}[k];
  avatar[k] = (avatar[k]+1) % max; renderAvatarPreview(); saveProfile(); playSound("click");
}));
$("randomAvatarBtn").addEventListener("click", () => {
  avatar = {skin:Math.floor(Math.random()*SKINS.length),eyes:Math.floor(Math.random()*4),mouth:Math.floor(Math.random()*4),hat:Math.floor(Math.random()*5),bg:Math.floor(Math.random()*BGS.length)};
  renderAvatarPreview(); saveProfile(); playSound("click");
});
$("nameInput").value = localStorage.getItem("dg_name") || "";
$("nameInput").addEventListener("input", saveProfile);
renderAvatarPreview();

/* ---------- Original WebAudio sounds ---------- */
let audioCtx = null, soundOn = localStorage.getItem("dg_sound") !== "off";
function tone(freq, dur=0.14, type="sine", delay=0, vol=0.16){
  if(!soundOn) return;
  try{
    audioCtx = audioCtx || new (window.AudioContext||window.webkitAudioContext)();
    const t = audioCtx.currentTime + delay, o = audioCtx.createOscillator(), g = audioCtx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t+dur);
    o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t+dur+0.02);
  }catch(e){}
}
function playSound(kind){
  if(kind==="click") tone(660,.07,"triangle");
  else if(kind==="join"){ tone(523,.12,"triangle"); tone(784,.14,"triangle",.1); }
  else if(kind==="correct"){ tone(659,.12,"triangle"); tone(880,.12,"triangle",.1); tone(1318,.2,"triangle",.2); }
  else if(kind==="start"){ tone(440,.13,"square",0,.08); tone(660,.13,"square",.13,.08); tone(880,.2,"square",.26,.08); }
  else if(kind==="end"){ tone(880,.14,"triangle"); tone(660,.14,"triangle",.14); tone(440,.24,"triangle",.28); }
  else if(kind==="tick") tone(1050,.06,"square",0,.06);
  else if(kind==="close") tone(520,.1,"sine",0,.1);
}
function updateSoundBtn(){ $("soundBtn").textContent = soundOn ? "🔊" : "🔇"; }
$("soundBtn").addEventListener("click", () => { soundOn=!soundOn; localStorage.setItem("dg_sound", soundOn?"on":"off"); updateSoundBtn(); playSound("click"); });
updateSoundBtn();

/* ---------- Game state ---------- */
let peer=null, isHost=false, myId=null, roomCode="", hostConn=null;
const guestConns = new Map();       // host: peerId -> data connection
let state = null;                    // last broadcast state (all clients)
let myChoices = null, myWord = "";
let lastPhase = "", lastTurnId = -1, lastTickSec = -1;

/* Host-only */
let secretWord="", choices=[], turnIndex=0, turnId=0, timerInt=null, phaseEndsAt=0;
let revealed=new Set(), revealOrder=[], correctSet=new Set(), strokes=[], turnScores={};

function freshState(){
  return {phase:"lobby", players:[], round:1, rounds:3, drawTime:80, drawerId:null,
          hint:"", timeLeft:0, turnId:0, lastWord:"", turnScores:{}, hostId:null};
}
function myName(){ return $("nameInput").value.trim(); }
function playerById(id){ return state && state.players.find(p=>p.id===id); }
function isDrawer(){ return state && state.drawerId===myId; }

function setStatus(msg){ $("homeStatus").textContent = msg || ""; }
function showGame(){
  $("homeScreen").classList.add("hidden");
  $("gameScreen").classList.remove("hidden");
  $("roomCodeLabel").textContent = roomCode;
  const link = location.origin + location.pathname + "?room=" + roomCode;
  $("shareLink").value = link;
  try{ history.replaceState(null,"","?room="+roomCode); }catch(e){}
}
$("copyLinkBtn").addEventListener("click", async () => {
  const link = $("shareLink").value;
  try{ await navigator.clipboard.writeText(link); $("copyLinkBtn").textContent="✅ Copied!"; }
  catch(e){ $("shareLink").select(); document.execCommand("copy"); $("copyLinkBtn").textContent="✅ Copied!"; }
  setTimeout(()=>$("copyLinkBtn").textContent="📋 Copy link",1600); playSound("click");
});
$("leaveBtn").addEventListener("click", () => { try{peer&&peer.destroy();}catch(e){} location.href = location.pathname; });

/* ---------- Networking ---------- */
function sendToHost(msg){
  if(isHost) handleMessage(myId, msg);
  else if(hostConn && hostConn.open) hostConn.send(msg);
}
function broadcast(msg, exceptId){
  guestConns.forEach((conn,id)=>{ if(id!==exceptId && conn.open) conn.send(msg); });
}
function broadcastState(){
  if(!isHost) return;
  broadcast({type:"state", state});
  renderState();
}
function setupPeerEvents(){
  peer.on("call", call => {           // incoming voice
    call.answer(micStream || undefined);
    attachVoice(call);
  });
  peer.on("error", err => {
    if(err.type==="unavailable-id" && isHost){ createRoom(true); }
    else if(!state) setStatus("Connection error: " + err.type + ". Try again.");
    else addChat({kind:"system", text:"Connection note: " + err.type});
  });
  peer.on("disconnected", () => { try{ peer.reconnect(); }catch(e){} });
}
function createRoom(retry){
  if(!myName()){ setStatus("Pehle apna name likho."); $("nameInput").focus(); return; }
  saveProfile(); setStatus(retry ? "Room code taken, trying another…" : "Creating room…");
  roomCode = randomCode(); isHost = true;
  if(peer) try{peer.destroy();}catch(e){}
  peer = new Peer(hostPeerId(roomCode));
  setupPeerEvents();
  peer.on("open", id => {
    myId = id; state = freshState(); state.hostId = id;
    state.players = [{id, name:myName(), avatar:{...avatar}, score:0, mic:false, correct:false, host:true}];
    showGame(); renderState();
    addChat({kind:"system", text:"Room created! Link copy karke doston ko bhejo."});
    playSound("join");
  });
  peer.on("connection", conn => {
    guestConns.set(conn.peer, conn);
    conn.on("data", msg => handleMessage(conn.peer, msg));
    conn.on("close", () => removePlayer(conn.peer));
    conn.on("error", () => removePlayer(conn.peer));
  });
}
function joinRoom(code){
  code = (code||"").trim().toUpperCase();
  if(!myName()){ setStatus("Pehle apna name likho, phir Join dabao."); $("nameInput").focus(); return; }
  if(code.length!==5){ setStatus("5-letter room code likho."); return; }
  saveProfile(); setStatus("Joining room " + code + "…");
  roomCode = code; isHost = false;
  if(peer) try{peer.destroy();}catch(e){}
  peer = new Peer();
  setupPeerEvents();
  let joined=false;
  peer.on("open", id => {
    myId = id;
    hostConn = peer.connect(hostPeerId(code), {reliable:true});
    hostConn.on("open", () => { joined=true; hostConn.send({type:"join", name:myName(), avatar:{...avatar}}); });
    hostConn.on("data", msg => handleHostMessage(msg));
    hostConn.on("close", () => addChat({kind:"system", text:"Host disconnected. Room band ho gaya."}));
    setTimeout(()=>{ if(!joined && !state) setStatus("Room nahi mila. Code check karo, host online hai?"); }, 9000);
  });
}
$("createBtn").addEventListener("click", () => createRoom(false));
$("joinBtn").addEventListener("click", () => joinRoom($("joinCodeInput").value));
$("joinCodeInput").addEventListener("keydown", e => { if(e.key==="Enter") joinRoom($("joinCodeInput").value); });

function handleHostMessage(msg){   // guest receives from host
  if(msg.type==="state"){ state = msg.state; if(!document.querySelector("#gameScreen:not(.hidden)")) showGame(); renderState(); }
  else if(msg.type==="chat") addChat(msg.chat);
  else if(msg.type==="choices"){ myChoices = msg.choices; renderOverlay(); }
  else if(msg.type==="yourWord"){ myWord = msg.word; renderState(); }
  else if(msg.type==="strokeStart") applyStrokeStart(msg.stroke);
  else if(msg.type==="strokePoints") applyStrokePoints(msg.id, msg.points);
  else if(msg.type==="canvasSync") syncCanvas(msg.strokes);
  else if(msg.type==="sound") playSound(msg.kind);
}

/* ---------- Host logic (authoritative) ---------- */
function hostChat(chat, onlyTo){
  if(onlyTo){ if(onlyTo===myId) addChat(chat); else { const c=guestConns.get(onlyTo); if(c&&c.open) c.send({type:"chat",chat}); } return; }
  addChat(chat); broadcast({type:"chat",chat});
}
function hostSound(kind){ playSound(kind); broadcast({type:"sound",kind}); }

function handleMessage(senderId, msg){   // host receives (incl. own via sendToHost)
  if(!isHost || !msg || !msg.type) return;
  if(msg.type==="join"){
    const conn = guestConns.get(senderId);
    if(!state.players.find(p=>p.id===senderId)){
      state.players.push({id:senderId, name:String(msg.name||"Player").slice(0,16), avatar:msg.avatar||{skin:0,eyes:0,mouth:0,hat:0,bg:0}, score:0, mic:false, correct:false, host:false});
      hostChat({kind:"system", text:(msg.name||"Player") + " joined the room 👋"});
      hostSound("join");
    }
    broadcastState();
    const c = guestConns.get(senderId);
    if(c && c.open) c.send({type:"canvasSync", strokes});
    return;
  }
  // register guest connection on first non-join too (join handled above needs conn stored first)
  const player = playerById(senderId);
  if(!player) return;

  if(msg.type==="settings" && senderId===myId){
    state.rounds = Math.min(5,Math.max(1,parseInt(msg.rounds)||3));
    state.drawTime = Math.min(120,Math.max(30,parseInt(msg.drawTime)||80));
    broadcastState();
  }
  else if(msg.type==="start" && senderId===myId && (state.phase==="lobby"||state.phase==="podium")){
    if(state.players.length<2) return;
    state.players.forEach(p=>{p.score=0;p.correct=false;});
    state.round=1; turnIndex=0;
    hostChat({kind:"system", text:"Game start! 🎨"});
    startTurn();
  }
  else if(msg.type==="chooseWord" && state.phase==="choosing" && senderId===state.drawerId){
    if(choices.includes(msg.word)) beginDrawing(msg.word);
  }
  else if(msg.type==="chat") processChat(senderId, String(msg.text||"").slice(0,80));
  else if(msg.type==="mic"){
    player.mic = !!msg.on; broadcastState();
  }
  else if(["strokeStart","strokePoints","undo","clear","fill"].includes(msg.type)){
    if(state.phase!=="drawing" || senderId!==state.drawerId) return;
    if(msg.type==="strokeStart"){ strokes.push(msg.stroke); broadcast({type:"strokeStart",stroke:msg.stroke}, senderId); }
    else if(msg.type==="strokePoints"){
      const s = strokes.find(x=>x.id===msg.id); if(s) s.points.push(...msg.points);
      broadcast({type:"strokePoints",id:msg.id,points:msg.points}, senderId);
    }
    else if(msg.type==="undo"){ strokes.pop(); broadcast({type:"canvasSync",strokes}, senderId); if(senderId!==myId) syncCanvas(strokes); }
    else if(msg.type==="clear"){ strokes=[]; broadcast({type:"canvasSync",strokes}, senderId); if(senderId!==myId) syncCanvas(strokes); }
    else if(msg.type==="fill"){ strokes.push({id:msg.id,type:"fill",color:msg.color,points:[]}); broadcast({type:"strokeStart",stroke:strokes[strokes.length-1]}, senderId); }
  }
}
function removePlayer(id){
  if(!isHost || !state) return;
  const idx = state.players.findIndex(p=>p.id===id);
  if(idx<0) return;
  const [gone] = state.players.splice(idx,1);
  guestConns.delete(id); closeVoice(id);
  hostChat({kind:"system", text:gone.name + " left the room"});
  if(state.phase!=="lobby" && state.phase!=="podium"){
    if(state.players.length<2){ stopTimer(); state.phase="lobby"; state.drawerId=null; hostChat({kind:"system",text:"Players kam ho gaye, game lobby me wapas."}); }
    else if(state.drawerId===id){ endTurn(true); return; }
    else if(idx<turnIndex) turnIndex--;
  }
  broadcastState();
}

function pickChoices(){
  const pool=[...WORDS], out=[];
  while(out.length<3){ out.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]); }
  return out;
}
function hintString(){
  return secretWord.split("").map((ch,i)=> ch===" " ? "  " : (revealed.has(i) ? ch.toUpperCase() : "_")).join(" ");
}
function startTurn(){
  if(state.players.length<2){ state.phase="lobby"; broadcastState(); return; }
  turnIndex = ((turnIndex % state.players.length) + state.players.length) % state.players.length;
  turnId++; state.turnId=turnId;
  state.drawerId = state.players[turnIndex].id;
  state.phase="choosing"; state.timeLeft=15; state.hint=""; state.lastWord="";
  state.players.forEach(p=>p.correct=false);
  correctSet=new Set(); strokes=[]; turnScores={}; secretWord=""; choices=pickChoices();
  syncCanvas([]);
  const drawer = state.players[turnIndex];
  hostChat({kind:"system", text:"Round "+state.round+" — "+drawer.name+" is choosing a word ✏️"});
  if(state.drawerId===myId){ myChoices=choices; }
  else { const c=guestConns.get(state.drawerId); if(c&&c.open) c.send({type:"choices",choices}); }
  phaseEndsAt = Date.now()+15000;
  broadcastState(); startTimer();
}
function beginDrawing(word){
  secretWord=word; state.phase="drawing"; state.timeLeft=state.drawTime;
  revealed=new Set();
  revealOrder = word.split("").map((ch,i)=>ch===" "?-1:i).filter(i=>i>=0).sort(()=>Math.random()-0.5);
  state.hint=hintString();
  if(state.drawerId===myId) myWord=word;
  else { const c=guestConns.get(state.drawerId); if(c&&c.open) c.send({type:"yourWord",word}); }
  phaseEndsAt = Date.now()+state.drawTime*1000;
  hostSound("start"); broadcastState(); startTimer();
}
function endTurn(drawerLeft){
  stopTimer();
  state.phase="turnEnd"; state.timeLeft=5;
  state.lastWord = secretWord || (choices[0]||"");
  state.turnScores = {...turnScores};
  state.hint = state.lastWord.toUpperCase().split("").join(" ");
  hostChat({kind:"system", text:"Word tha: "+state.lastWord.toUpperCase()});
  hostSound("end"); broadcastState();
  phaseEndsAt = Date.now()+5000;
  startTimer();   // timer auto-advances to next drawer — no host restart needed
}
function nextTurn(){
  turnIndex++;
  if(turnIndex>=state.players.length){
    turnIndex=0; state.round++;
    if(state.round>state.rounds){
      state.phase="podium"; state.drawerId=null; state.timeLeft=0; state.hint="Game over!";
      hostSound("correct"); broadcastState(); return;
    }
  }
  startTurn();
}
function startTimer(){
  stopTimer();
  timerInt=setInterval(()=>{
    const left=Math.max(0,Math.ceil((phaseEndsAt-Date.now())/1000));
    let changed = left!==state.timeLeft;
    state.timeLeft=left;
    if(state.phase==="drawing"){
      const total=state.drawTime, elapsed=total-left;
      const maxReveal=Math.max(0,Math.floor(revealOrder.length/3));
      const shouldReveal=Math.min(maxReveal, Math.floor(elapsed/(total/(maxReveal+1))));
      while(revealed.size<shouldReveal){ revealed.add(revealOrder[revealed.size]); changed=true; }
      const h=hintString(); if(h!==state.hint){ state.hint=h; changed=true; }
    }
    if(changed) broadcastState();
    if(left<=0){
      stopTimer();
      if(state.phase==="choosing") beginDrawing(choices[0]);
      else if(state.phase==="drawing") endTurn(false);
      else if(state.phase==="turnEnd") nextTurn();   // auto-rotate
    }
  },250);
}
function stopTimer(){ if(timerInt){ clearInterval(timerInt); timerInt=null; } }

function levenshtein(a,b){
  const m=a.length,n=b.length,d=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++) d[0][j]=j;
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++)
    d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));
  return d[m][n];
}
function processChat(senderId, text){
  const player=playerById(senderId); if(!player || !text.trim()) return;
  const guess=norm(text);
  if(state.phase==="drawing" && secretWord){
    if(senderId===state.drawerId){
      if(guess.includes(norm(secretWord))){ hostChat({kind:"close",text:"Drawer word nahi bata sakta! 🤫"}, senderId); return; }
    } else if(!correctSet.has(senderId)){
      if(guess===norm(secretWord)){
        correctSet.add(senderId); player.correct=true;
        const pts=100+Math.round(200*state.timeLeft/state.drawTime);
        player.score+=pts; turnScores[senderId]=(turnScores[senderId]||0)+pts;
        const drawer=playerById(state.drawerId);
        if(drawer){ drawer.score+=50; turnScores[drawer.id]=(turnScores[drawer.id]||0)+50; }
        hostChat({kind:"correct", text:player.name+" guessed the word! +"+pts+" 🎉"});
        hostSound("correct"); broadcastState();
        if(correctSet.size>=state.players.length-1) setTimeout(()=>{ if(state.phase==="drawing") endTurn(false); },800);
        return;
      }
      if(Math.abs(guess.length-norm(secretWord).length)<=1 && levenshtein(guess,norm(secretWord))===1){
        hostChat({kind:"chat", who:player.name, text});
        hostChat({kind:"close", text:"'"+text+"' is close! 🔥"}, senderId);
        if(senderId===myId) playSound("close");
        return;
      }
    }
  }
  hostChat({kind:"chat", who:player.name, text});
}

/* ---------- Rendering ---------- */
function sortedPlayers(){ return [...state.players].sort((a,b)=>b.score-a.score); }
function renderState(){
  if(!state) return;
  // player list (rank order, like skribbl side list)
  const ranked=sortedPlayers();
  $("playerList").innerHTML = ranked.map((p,i)=>{
    const badges = (p.id===state.drawerId?"✏️":"") + (p.correct?"✅":"") + (p.host?"👑":"") + (p.mic?"🎤":"🔇");
    return `<li class="${p.id===state.drawerId?"drawer":""} ${p.correct?"correct":""} ${p.id===myId?"me":""}">
      <div class="p-avatar">${avatarSVG(p.avatar||avatar)}</div>
      <div class="p-main"><div class="p-name">#${i+1} ${esc(p.name)}${p.id===myId?" (you)":""}</div>
      <div class="p-score">${p.score} points</div></div>
      <div class="p-badges">${badges}</div></li>`;
  }).join("");

  $("timerLabel").textContent = state.phase==="lobby"||state.phase==="podium" ? "--" : state.timeLeft;
  $("timerBox").classList.toggle("low", state.phase==="drawing" && state.timeLeft<=10 && state.timeLeft>0);
  if(state.phase==="drawing" && state.timeLeft<=5 && state.timeLeft>0 && state.timeLeft!==lastTickSec){ lastTickSec=state.timeLeft; playSound("tick"); }
  $("roundLabel").textContent = state.phase==="lobby" ? "Lobby" : "Round "+Math.min(state.round,state.rounds)+" / "+state.rounds;

  const drawer=playerById(state.drawerId);
  if(state.phase==="lobby") $("hintLabel").textContent="Share the link to invite friends";
  else if(state.phase==="choosing") $("hintLabel").textContent = isDrawer() ? "Choose a word!" : (drawer?drawer.name:"")+" is choosing…";
  else if(state.phase==="drawing") $("hintLabel").textContent = isDrawer() ? "Draw: "+(myWord||"").toUpperCase() : state.hint;
  else if(state.phase==="turnEnd") $("hintLabel").textContent="Word: "+(state.lastWord||"").toUpperCase();
  else if(state.phase==="podium") $("hintLabel").textContent="🏆 Game Over";

  // lobby settings / start
  const inLobby = state.phase==="lobby" || state.phase==="podium";
  $("lobbySettings").classList.toggle("hidden", !inLobby);
  $("roundsSelect").value=String(state.rounds); $("drawTimeSelect").value=String(state.drawTime);
  $("roundsSelect").disabled=!isHost; $("drawTimeSelect").disabled=!isHost;
  const startBtn=$("startBtn");
  startBtn.classList.toggle("hidden", !isHost);
  startBtn.disabled = state.players.length<2;
  startBtn.textContent = state.phase==="podium" ? "Play Again" : "Start Game";
  $("lobbyHint").textContent = isHost
    ? (state.players.length<2 ? "Waiting for players… (2+ needed)" : "Ready! Start dabao 🎮")
    : "Host ke start karne ka wait karo…";

  // tools only for drawer while drawing
  $("tools").classList.toggle("hidden", !(state.phase==="drawing" && isDrawer()));

  if(state.turnId!==lastTurnId){ lastTurnId=state.turnId; if(!isDrawer()){ myWord=""; myChoices=null; } syncCanvas([]); }
  if(typeof micOn!=="undefined" && micOn) callEveryone(); // call late joiners too
  if(state.phase!==lastPhase){ lastPhase=state.phase; }
  renderOverlay();
}
function renderOverlay(){
  const ov=$("overlay"); if(!state){ ov.classList.add("hidden"); return; }
  if(state.phase==="choosing"){
    ov.classList.remove("hidden");
    if(isDrawer() && myChoices){
      ov.innerHTML="<h2>Choose a word to draw</h2><div class='word-choices'>"+
        myChoices.map(w=>`<button data-word="${esc(w)}">${esc(w)}</button>`).join("")+"</div>";
      ov.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{ playSound("click"); sendToHost({type:"chooseWord",word:b.dataset.word}); }));
    } else {
      const d=playerById(state.drawerId);
      ov.innerHTML="<h2>✏️ "+esc(d?d.name:"")+" is choosing a word…</h2>";
    }
  } else if(state.phase==="turnEnd"){
    ov.classList.remove("hidden");
    const rows=sortedPlayers().map((p,i)=>{
      const gain=state.turnScores[p.id]||0;
      return `<div>#${i+1} ${esc(p.name)} — ${p.score} pts ${gain?"<span style='color:#68d391'>(+"+gain+")</span>":""}</div>`;
    }).join("");
    ov.innerHTML="<h2>Word tha: "+esc((state.lastWord||"").toUpperCase())+"</h2><div class='podium'>"+rows+"</div><div>Next player drawing karega…</div>";
  } else if(state.phase==="podium"){
    ov.classList.remove("hidden");
    const ranked=sortedPlayers(), medals=["🥇","🥈","🥉"];
    const rows=ranked.map((p,i)=>`<div>${medals[i]||"⭐"} #${i+1} ${esc(p.name)} — ${p.score} pts</div>`).join("");
    ov.innerHTML="<h2>🏆 "+esc(ranked[0]?ranked[0].name:"")+" wins!</h2><div class='podium'>"+rows+"</div>"+
      (isHost?"<button class='big-btn green' id='againBtn'>Play Again</button>":"<div>Host Play Again dabayega…</div>");
    const again=$("againBtn"); if(again) again.addEventListener("click",()=>sendToHost({type:"start"}));
  } else ov.classList.add("hidden");
}
function addChat(chat){
  const log=$("chatLog"), div=document.createElement("div");
  div.className="chat-msg "+(chat.kind==="chat"?"":chat.kind);
  div.innerHTML = chat.kind==="chat" ? `<span class="who">${esc(chat.who)}:</span> ${esc(chat.text)}` : esc(chat.text);
  log.appendChild(div);
  while(log.children.length>120) log.removeChild(log.firstChild);
  log.scrollTop=log.scrollHeight;
}
$("chatForm").addEventListener("submit", e=>{
  e.preventDefault();
  const text=$("chatInput").value.trim(); if(!text) return;
  $("chatInput").value="";
  sendToHost({type:"chat", text});
});
$("startBtn").addEventListener("click", ()=>{ playSound("click"); sendToHost({type:"start"}); });
function sendSettings(){ if(isHost) sendToHost({type:"settings", rounds:$("roundsSelect").value, drawTime:$("drawTimeSelect").value}); }
$("roundsSelect").addEventListener("change", sendSettings);
$("drawTimeSelect").addEventListener("change", sendSettings);

/* ---------- Canvas & tools ---------- */
const canvas=$("board"), ctx=canvas.getContext("2d");
let curColor="#000000", curSize=5, erasing=false, drawing=false, curStroke=null, pendingPoints=[], flushTimer=null;
const localStrokes=new Map(); let localOrder=[];

function clearCanvasWhite(){ ctx.fillStyle="#ffffff"; ctx.fillRect(0,0,canvas.width,canvas.height); }
clearCanvasWhite();
function drawSegment(stroke, from, to){
  ctx.strokeStyle = stroke.tool==="eraser" ? "#ffffff" : stroke.color;
  ctx.lineWidth = stroke.size; ctx.lineCap="round"; ctx.lineJoin="round";
  ctx.beginPath();
  ctx.moveTo(from[0]*canvas.width, from[1]*canvas.height);
  ctx.lineTo(to[0]*canvas.width, to[1]*canvas.height);
  ctx.stroke();
}
function renderStrokeFull(stroke){
  if(stroke.type==="fill"){ ctx.fillStyle=stroke.color; ctx.fillRect(0,0,canvas.width,canvas.height); return; }
  const pts=stroke.points||[];
  if(pts.length===1) drawSegment(stroke, pts[0], [pts[0][0]+0.0001, pts[0][1]]);
  for(let i=1;i<pts.length;i++) drawSegment(stroke, pts[i-1], pts[i]);
}
function syncCanvas(list){
  localStrokes.clear(); localOrder=[];
  clearCanvasWhite();
  (list||[]).forEach(s=>{ localStrokes.set(s.id,s); localOrder.push(s.id); renderStrokeFull(s); });
}
function applyStrokeStart(stroke){
  localStrokes.set(stroke.id, stroke); localOrder.push(stroke.id); renderStrokeFull(stroke);
}
function applyStrokePoints(id, points){
  const s=localStrokes.get(id); if(!s) return;
  let prev=s.points[s.points.length-1];
  points.forEach(p=>{ if(prev) drawSegment(s,prev,p); s.points.push(p); prev=p; });
}
function canvasPoint(e){
  const r=canvas.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
  return [Math.min(1,Math.max(0,x)), Math.min(1,Math.max(0,y))];
}
function flushPoints(){
  if(curStroke && pendingPoints.length){
    sendToHost({type:"strokePoints", id:curStroke.id, points:pendingPoints});
    pendingPoints=[];
  }
}
canvas.addEventListener("pointerdown", e=>{
  if(!state || state.phase!=="drawing" || !isDrawer()) return;
  e.preventDefault(); canvas.setPointerCapture(e.pointerId);
  drawing=true;
  curStroke={id:Date.now()+"-"+Math.random().toString(36).slice(2,7), type:"stroke",
             tool:erasing?"eraser":"pen", color:curColor, size:curSize, points:[canvasPoint(e)]};
  localStrokes.set(curStroke.id,curStroke); localOrder.push(curStroke.id);
  renderStrokeFull(curStroke);
  sendToHost({type:"strokeStart", stroke:curStroke});
});
canvas.addEventListener("pointermove", e=>{
  if(!drawing || !curStroke) return;
  const p=canvasPoint(e), prev=curStroke.points[curStroke.points.length-1];
  if(Math.hypot(p[0]-prev[0],p[1]-prev[1])<0.0015) return;
  drawSegment(curStroke,prev,p); curStroke.points.push(p); pendingPoints.push(p);
  if(!flushTimer) flushTimer=setTimeout(()=>{ flushTimer=null; flushPoints(); },40); // batched sync = no lag feel
});
function endStroke(){ if(drawing){ flushPoints(); } drawing=false; curStroke=null; }
canvas.addEventListener("pointerup", endStroke);
canvas.addEventListener("pointercancel", endStroke);

/* palette + brushes */
COLORS.forEach(c=>{
  const b=document.createElement("button");
  b.className="swatch"+(c===curColor?" selected":""); b.style.background=c; b.title=c;
  b.addEventListener("click",()=>{ curColor=c; erasing=false; $("eraserBtn").classList.remove("selected");
    document.querySelectorAll(".swatch").forEach(s=>s.classList.toggle("selected",s===b)); playSound("click"); });
  $("colorPalette").appendChild(b);
});
BRUSHES.forEach(sz=>{
  const b=document.createElement("button");
  b.className="brush-btn"+(sz===curSize?" selected":""); b.title="Brush "+sz;
  b.innerHTML=`<span style="width:${Math.min(30,sz)}px;height:${Math.min(30,sz)}px"></span>`;
  b.addEventListener("click",()=>{ curSize=sz;
    document.querySelectorAll(".brush-btn").forEach(x=>x.classList.toggle("selected",x===b)); playSound("click"); });
  $("brushSizes").appendChild(b);
});
$("eraserBtn").addEventListener("click",()=>{ erasing=!erasing; $("eraserBtn").classList.toggle("selected",erasing); });
$("fillBtn").addEventListener("click",()=>{
  if(!isDrawer()) return;
  const s={id:Date.now()+"-fill",type:"fill",color:curColor,points:[]};
  localStrokes.set(s.id,s); localOrder.push(s.id); renderStrokeFull(s);
  sendToHost({type:"fill", id:s.id, color:curColor});
});
$("clearBtn").addEventListener("click",()=>{ if(!isDrawer()) return; syncCanvas([]); sendToHost({type:"clear"}); });
$("undoBtn").addEventListener("click",()=>{
  if(!isDrawer()) return;
  const lastId=localOrder[localOrder.length-1]; if(!lastId) return;
  const remaining=localOrder.slice(0,-1).map(id=>localStrokes.get(id));
  syncCanvas(remaining); sendToHost({type:"undo"});
});

/* ---------- Voice chat (real talk, WebRTC mesh via PeerJS) ---------- */
let micStream=null, micOn=false;
const voiceCalls=new Map(), voiceAudios=new Map();
function attachVoice(call){
  voiceCalls.set(call.peer, call);
  call.on("stream", stream=>{
    let audio=voiceAudios.get(call.peer);
    if(!audio){ audio=document.createElement("audio"); audio.autoplay=true; audio.playsInline=true; document.body.appendChild(audio); voiceAudios.set(call.peer,audio); }
    audio.srcObject=stream; audio.play().catch(()=>{});
  });
  call.on("close", ()=>closeVoice(call.peer));
  call.on("error", ()=>closeVoice(call.peer));
}
function closeVoice(peerId){
  const call=voiceCalls.get(peerId); if(call){ try{call.close();}catch(e){} voiceCalls.delete(peerId); }
  const audio=voiceAudios.get(peerId); if(audio){ audio.srcObject=null; audio.remove(); voiceAudios.delete(peerId); }
}
function callEveryone(){
  if(!micStream || !state) return;
  state.players.forEach(p=>{
    if(p.id!==myId && !voiceCalls.has(p.id)){
      try{ attachVoice(peer.call(p.id, micStream)); }catch(e){}
    }
  });
}
function updateMicBtn(){
  const b=$("micBtn");
  b.textContent = micOn ? "🎤 Mic ON" : "🎤 Mic OFF";
  b.classList.toggle("mic-on", micOn); b.classList.toggle("mic-off", !micOn);
}
$("micBtn").addEventListener("click", async ()=>{
  if(!micStream){
    try{
      micStream = await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}, video:false});
    }catch(e){
      addChat({kind:"system", text:"Mic permission nahi mili — game bina mic ke chalega. Browser settings me mic allow karo."});
      return;
    }
    micOn=true; callEveryone();
    addChat({kind:"system", text:"Mic ON 🎤 Ab tum sabse baat kar sakte ho."});
  } else {
    micOn=!micOn;
    micStream.getAudioTracks().forEach(t=>t.enabled=micOn);
    if(micOn) callEveryone();
  }
  updateMicBtn(); sendToHost({type:"mic", on:micOn}); playSound("click");
});
updateMicBtn();

/* ---------- Init from share link ---------- */
(function init(){
  const room=new URLSearchParams(location.search).get("room");
  if(room){
    $("joinCodeInput").value=room.toUpperCase().slice(0,5);
    if(myName()) setTimeout(()=>joinRoom(room), 350);   // opening the link joins the room
    else { setStatus("Name likho aur Join dabao — room "+room.toUpperCase()+" me jaoge."); $("nameInput").focus(); }
  }
})();

/* ---------- Friends + presence (device-local, no account server) ----------
   Username/avatar/friend code/friends persist in localStorage on this
   device/browser only. Online = friend's game page is currently open
   (PeerJS presence). True cross-device accounts would need a backend. */
function makeFriendCode(){
  return "DG-" + Array.from({length:6},()=>"ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random()*31)]).join("");
}
let myFriendCode = localStorage.getItem("dg_friend_id");
if(!myFriendCode){ myFriendCode = makeFriendCode(); localStorage.setItem("dg_friend_id", myFriendCode); }
$("myFriendCode").textContent = myFriendCode;
const presencePeerId = code => "mohit-draw-guess-user-" + code.replace(/^DG-/i,"").toLowerCase();
function normaliseFriendCode(raw){
  const c = String(raw||"").trim().toUpperCase().replace(/\s+/g,"");
  const body = c.startsWith("DG-") ? c.slice(3) : c;
  return /^[A-Z0-9]{6}$/.test(body) ? "DG-"+body : null;
}
let friends = [];
try{ friends = JSON.parse(localStorage.getItem("dg_friends")||"[]"); }catch(e){ friends=[]; }
const friendStatus = {};   // code -> "online" | "offline" | "checking"
function saveFriends(){ localStorage.setItem("dg_friends", JSON.stringify(friends)); }
function renderFriends(){
  const ul=$("friendsList");
  if(!friends.length){ ul.innerHTML='<li class="empty">No friends yet — unka friend code add karo</li>'; return; }
  ul.innerHTML = friends.map(f=>{
    const st=friendStatus[f.code]||"offline";
    return `<li><span class="dot ${st}"></span>
      <div class="f-main"><div class="f-name">${esc(f.name||f.code)}</div>
      <div class="f-code">${esc(f.code)} · ${st}</div></div>
      <button class="mini-btn" data-invite="${esc(f.code)}">Invite</button>
      <button class="mini-btn danger" data-remove="${esc(f.code)}" title="Remove friend">✕</button></li>`;
  }).join("");
  ul.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{
    friends=friends.filter(f=>f.code!==b.dataset.remove); saveFriends(); renderFriends();
  }));
  ul.querySelectorAll("[data-invite]").forEach(b=>b.addEventListener("click",()=>inviteFriend(b.dataset.invite)));
}
$("copyFriendCodeBtn").addEventListener("click", async ()=>{
  try{ await navigator.clipboard.writeText(myFriendCode); $("copyFriendCodeBtn").textContent="✅ Copied!"; }
  catch(e){ $("copyFriendCodeBtn").textContent=myFriendCode; }
  setTimeout(()=>$("copyFriendCodeBtn").textContent="📋 Copy",1600);
});
$("addFriendBtn").addEventListener("click", ()=>{
  const code=normaliseFriendCode($("friendCodeInput").value);
  if(!code){ setStatus("Sahi friend code likho, jaise DG-ABC123"); return; }
  if(code===myFriendCode){ setStatus("Ye tumhara khud ka code hai 😄"); return; }
  if(friends.find(f=>f.code===code)){ setStatus("Ye friend pehle se list me hai."); return; }
  friends.push({code, name:$("friendNameInput").value.trim().slice(0,16)});
  saveFriends(); renderFriends();
  $("friendCodeInput").value=""; $("friendNameInput").value=""; setStatus("");
  checkFriend(code); playSound("join");
});
async function inviteFriend(code){
  const f=friends.find(x=>x.code===code);
  if(!state){                       // create a room, then copy its link
    if(!myName()){ setStatus("Pehle apna name likho, phir Invite dabao."); $("nameInput").focus(); return; }
    createRoom(false);
  }
  const link = location.origin + location.pathname + "?room=" + roomCode;
  try{ await navigator.clipboard.writeText(link); }catch(e){}
  addChat({kind:"system", text:"Invite link copy ho gaya — "+(f&&f.name?f.name:code)+" ko bhej do: "+link});
}
let presencePeer=null, presenceReady=false;
const pendingChecks=new Map();      // targetPeerId -> friend code
function initPresence(){
  try{ presencePeer=new Peer(presencePeerId(myFriendCode)); }catch(e){ return; }
  presencePeer.on("open", ()=>{ presenceReady=true; checkAllFriends(); });
  presencePeer.on("connection", conn=>{ conn.on("open",()=>setTimeout(()=>{try{conn.close();}catch(e){}},300)); });
  presencePeer.on("error", err=>{
    if(err.type==="peer-unavailable" && err.message){
      // message contains the unreachable peer id
      pendingChecks.forEach((code,targetId)=>{
        if(err.message.includes(targetId)){ friendStatus[code]="offline"; pendingChecks.delete(targetId); renderFriends(); }
      });
    }
    // unavailable-id: another tab of same user is already present — fine.
  });
  presencePeer.on("disconnected", ()=>{ try{presencePeer.reconnect();}catch(e){} });
}
function checkFriend(code){
  if(!presencePeer || !presenceReady){ friendStatus[code]="offline"; renderFriends(); return; }
  friendStatus[code]="checking"; renderFriends();
  const targetId=presencePeerId(code);
  pendingChecks.set(targetId, code);
  let done=false;
  const finish=online=>{ if(done) return; done=true; pendingChecks.delete(targetId);
    friendStatus[code]=online?"online":"offline"; renderFriends(); };
  try{
    const conn=presencePeer.connect(targetId,{reliable:true});
    conn.on("open", ()=>{ finish(true); setTimeout(()=>{try{conn.close();}catch(e){}},300); });
    conn.on("error", ()=>finish(false));
    setTimeout(()=>finish(false), 4500);
  }catch(e){ finish(false); }
}
function checkAllFriends(){ friends.forEach(f=>checkFriend(f.code)); }
$("refreshFriendsBtn").addEventListener("click", ()=>{ checkAllFriends(); playSound("click"); });
renderFriends();
initPresence();
setInterval(checkAllFriends, 30000);
