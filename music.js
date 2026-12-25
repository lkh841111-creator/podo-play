(() => {
'use strict';
// One prerecorded theme per activity. The first touch unlocks audio on iOS.
const themes={
 lobby:0,cold:1,bath:2,juice:3,sticks:4,fish:5,forest:6,sky:7,bed:8,
 diaper:9,salon:10,bugs:11,teeth:12,milk:13,banana:14,yogurt:15,
 porridge:16,pool:17,candy:18,hide:19,mobile:20,lamp:21,story:22
};
window.podoPlayer=(name,volume,loop=false)=>{
 const type=loop?'mpeg':'wav';
 const url=window.podoAudio?'data:audio/'+type+';base64,'+window.podoAudio[name]:'assets/'+name+(loop?'.mp3':'.wav');
 const audio=new Audio(url);
 audio.loop=loop;audio.volume=volume;
 return audio;
};
window.createMusic=(ctx,master,unmute)=>{
 const button=document.getElementById('music'), cache=new Map();
 let enabled=true,unlocked=false,wanted='lobby',current=null,loading=null,revision=0;
 try{enabled=localStorage.getItem('podo-music')!=='off'}catch{}
 const allowed=()=>enabled&&master();
 function paint(){
  const on=allowed();
  button.setAttribute('aria-pressed',String(on));
  button.setAttribute('aria-label',on?'배경음악 끄기':'배경음악 켜기');
  button.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true" fill="'+(on?'#62c9ba':'#dfd4bf')+'" stroke="#673d34" stroke-width="3.8" stroke-linejoin="round"><path d="M18 39V14L55 6V43C55 55 33 57 33 46C33 39 40 36 48 37V21L25 26V47C25 58 4 63 4 51C4 44 10 40 18 39Z"/>'+(on?'':'<path d="M8 7L56 57" stroke="#fff9ed" stroke-width="12" stroke-linecap="round"/><path d="M8 7L56 57" stroke="#e66251" stroke-width="6" stroke-linecap="round"/>')+'</svg>';
 }
 function retire(seconds){
  if(!current)return;
  const {source,gain}=current;
  current=null;
  if(!gain){source.pause();return}
  if(!master()){source.stop();return}
  const now=ctx.currentTime,level=gain.gain.value;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(level,now);
  gain.gain.linearRampToValueAtTime(0,now+seconds);
  source.stop(now+seconds+.01);
 }
 async function load(n){
  if(cache.has(n))return cache.get(n);
  const name='bgm'+n;
  const pending=(async()=>{
   let data;
   if(window.podoAudio)data=Uint8Array.from(atob(window.podoAudio[name]),c=>c.charCodeAt(0)).buffer;
   else{
    const r=await fetch('assets/'+name+'.mp3');
    if(!r.ok)throw Error('Missing room music');
    data=await r.arrayBuffer();
   }
   return new Promise((ok,fail)=>ctx.decodeAudioData(data,ok,fail));
  })();
  cache.set(n,pending);
  // Bound decoded audio memory even when visiting every game in succession.
  while(cache.size>3)cache.delete(cache.keys().next().value);
  try{return await pending}catch(error){cache.delete(n);throw error}
 }
 async function sync(){
  if(!unlocked||!allowed()||document.hidden||!wanted){
   revision++;loading=null;
   retire(wanted===null ? .12 : .22);
   return;
  }
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});
  if(wanted===current?.name||wanted===loading)return;
  const id=++revision,name=wanted;
  loading=name;
  retire(.5);
  try{
   if(!ctx){
    const source=podoPlayer('bgm'+themes[name],.32,true);
    current={source,name};
    await source.play();
    return;
   }
   const buffer=await load(themes[name]);
   if(revision!==id||!allowed()||document.hidden)return;
   const source=ctx.createBufferSource(),gain=ctx.createGain();
   source.buffer=buffer;source.loop=true;
   source.connect(gain);gain.connect(ctx.destination);
   source.onended=()=>{source.disconnect();gain.disconnect()};
   const now=ctx.currentTime;
   gain.gain.setValueAtTime(0,now);
   gain.gain.linearRampToValueAtTime(.32,now+.58);
   current={source,gain,name};source.start();
  }catch{if(id===revision)current=null}
  finally{if(id===revision)loading=null}
 }
 function unlock(e){
  if(e.target.closest?.('#music,#sound'))return;
  unlocked=true;sync();
 }
 for(const type of ['pointerup','click','keydown'])document.addEventListener(type,unlock,true);
 button.onclick=()=>{
  unlocked=true;
  enabled=!allowed();
  if(enabled&&!master())unmute();
  try{localStorage.setItem('podo-music',enabled?'on':'off')}catch{}
  paint();sync();
 };
 paint();
 return {
  scene(name){wanted=name;sync()},
  masterChanged(){unlocked=true;paint();sync()},
  pause(){if(!ctx){revision++;loading=null;retire(0)}},
  wake(){if(unlocked)sync()}
 };
};
})();
