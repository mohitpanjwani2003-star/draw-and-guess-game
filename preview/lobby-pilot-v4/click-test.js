// Click test with a minimal DOM stub (no browser in this environment).
// Asserts the RESULT of each click, not just handler presence.
const fs = require('fs');
class El {
  constructor(tag){this.tagName=tag;this.children=[];this.style={};this.attrs={};
    this.className='';this.textContent='';this.value='';this.id='';this.parent=null;}
  set innerHTML(h){this._html=h;this.children=[];
    const spans=[...h.matchAll(/<span>([^<]*)<\/span>/g)];
    spans.forEach(m=>{const s=new El('span');s.textContent=m[1];s.parent=this;this.children.push(s);});}
  get innerHTML(){return this._html||'';}
  appendChild(c){c.parent=this;this.children.push(c);return c;}
  setAttribute(k,v){this.attrs[k]=v;} getAttribute(k){return this.attrs[k]??null;}
  addEventListener(t,f){(this._ev??={})[t]=f;}
  contains(e){return e===this||this.children.some(c=>c.contains(e));}
  closest(sel){let e=this;while(e){if(sel[0]==='.'&&e.className.split(' ').includes(sel.slice(1)))return e;e=e.parent;}return null;}
  querySelector(sel){if(sel==='span')return this.children.find(c=>c.tagName==='span')||null;return null;}
  click(){if(this.onclick)this.onclick();}
}
const byId={};
['stage','toast','rows','menu','backBtn','micBtn','deafenBtn','chatInput','chatBox',
 'chatSend','modal','inviteBtn','closeModal','copyLink','copyCode','startBtn']
 .forEach(id=>{const e=new El('div');e.id=id;byId[id]=e;});
byId.micBtn.attrs['aria-pressed']='false';byId.deafenBtn.attrs['aria-pressed']='false';
global.document={
  getElementById:id=>byId[id]||rowsAll.find(e=>e.id===id)||null,
  createElement:t=>new El(t),
  querySelector:sel=>{const m=sel.match(/^#([\w-]+) span$/);
    const host=rowsAll.find(e=>e.id===m[1]);return host?host.querySelector('span'):null;}
};
let rowsAll=[];
const origAppend=El.prototype.appendChild;
El.prototype.appendChild=function(c){rowsAll.push(c,...c.children);return origAppend.call(this,c);};
global.window={visualViewport:null};global.innerWidth=393;global.innerHeight=852;
global.addEventListener=()=>{};Object.defineProperty(global,'navigator',{value:{clipboard:{writeText:t=>{global._copied=t;return Promise.resolve();}}}});
const html=fs.readFileSync(__dirname+'/index.html','utf8');
eval(html.match(/<script>([\s\S]*)<\/script>/)[1]);

let pass=0,fail=0;
const check=(name,cond)=>{console.log((cond?'PASS':'FAIL')+' '+name);cond?pass++:fail++;};
const $=id=>document.getElementById(id);
check('5 settings rows bane',byId.rows.children.length===10);
check('Language/Word Count nahi',!html.includes('Language')&&!html.includes('Word Count'));
$('micBtn').click();check('Mic toggle on', $('micBtn').getAttribute('aria-pressed')==='true'&&byId.toast.textContent==='Mic on');
$('deafenBtn').click();check('Deafen toggle on', $('deafenBtn').getAttribute('aria-pressed')==='true');
$('backBtn').click();check('Back feedback',byId.toast.textContent==='Back (pilot)');
for(const k of ['players','drawTime','rounds','mode','hints']){
  $('label-'+k).click();
  check(k+' label tap = dropdown khula',byId.menu.style.display==='block'&&byId.menu.children.length>0);
  const opt=byId.menu.children[byId.menu.children.length-1];
  const want=opt.textContent;opt.click();
  check(k+' option select = value badla + menu band',
    document.querySelector('#val-'+k+' span').textContent===want&&byId.menu.style.display==='none');
  $('val-'+k).click();check(k+' value tap = dropdown khula',byId.menu.style.display==='block');
  $('label-'+k).click();check(k+' dobara tap = band',byId.menu.style.display==='none');
}
byId.chatInput.value='hello';$('chatSend').click();
check('Chat send = bubble aaya + input khali',
  byId.chatBox.children.length===1&&byId.chatInput.value==='');
$('inviteBtn').click();check('Invite = modal khula',byId.modal.style.display==='grid');
$('copyCode').click();check('Copy Code = clipboard 20924',global._copied==='20924');
$('copyLink').click();check('Copy Link = clipboard room link',/room=20924/.test(global._copied));
$('closeModal').click();check('Modal X = band',byId.modal.style.display==='none');
$('startBtn').click();check('START = Need 2+ players',byId.toast.textContent==='Need 2+ players');
console.log(`\n${pass} pass, ${fail} fail`);
process.exit(fail?1:0);
