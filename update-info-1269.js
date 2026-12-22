/* GitHub Pages update checks. Leave active multiplayer sessions intact. */
(()=>{
 if(!/^https?:$/.test(location.protocol))return;
 const current=window.BUILD_VERSION;
 let retryAt=0,pending='',checking=false,moving=false;
 function newer(v){
  const parse=x=>/^(\d{8})-(\d+)$/.exec(x||'');
  const a=parse(v),b=parse(current);
  return !!(a&&b&&(+a[1]>+b[1]||a[1]===b[1]&&+a[2]>+b[2]));
 }
 function safe(){return document.visibilityState==="visible"}
 async function apply(){
  if(!pending||moving||!safe()||Date.now()<retryAt)return;retryAt=Date.now()+8000;
  const version=pending;
  moving=true;
  try{
   const url=new URL(location.href);
   url.searchParams.set('v',version);
   url.searchParams.set('_u',Date.now());
   // A CDN may expose the new manifest before the new document.
   const response=await fetch(url,{cache:'no-store'});
   if(response.ok&&(await response.text()).includes("window.BUILD_VERSION='"+version+"'")&&safe()){
    location.replace(url.href);return;
   }
  }catch{}
  moving=false;
 }
 async function check(){
  if(checking||moving||document.visibilityState==='hidden')return;
  checking=true;
  const ctrl=new AbortController(),stop=setTimeout(()=>ctrl.abort(),6500);
  try{
   const r=await fetch('version.json?ts='+Date.now(),{cache:'no-store',signal:ctrl.signal});
   if(r.ok){const {version}=await r.json();pending=newer(version)?version:''}
  }catch{}finally{clearTimeout(stop);checking=false}
  apply()
 }
 addEventListener('pageshow',check);addEventListener('online',check);
 addEventListener('focus',check);document.addEventListener('visibilitychange',check);
 setInterval(check,15000);setInterval(apply,1200);
})();
