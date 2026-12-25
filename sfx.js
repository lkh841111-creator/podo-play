(() => {
'use strict';
// Sample offsets and frame counts in effects.wav (24 kHz, 16-bit mono PCM).
const cues={
 shower:[0, 47040],
 dryer:[48240, 34334],
 wipe:[83774, 9654],
 brush:[94628, 13060],
 splash:[108888, 11376],
 pour:[121464, 38640],
 sip:[161304, 14921],
 bubble:[177425, 3814],
 squeeze:[182439, 8976],
 snap:[192615, 4556],
 beep:[198371, 16709],
 pat:[216280, 6000],
 twinkle:[223480, 27317],
 whoosh:[251997, 17113],
 paper:[270310, 15069],
 velcro:[286579, 17192],
 switch:[304971, 3364],
 yawn:[309535, 25920],
 blend:[336655, 59196],
 ding:[397051, 15740],
 chop:[413991, 4996],
 stir:[420187, 15054],
 plop:[436441, 3854],
 blow:[441495, 19048],
 munch:[461743, 7026],
 drink:[469969, 17505],
 rustle:[488674, 18095],
 click:[507969, 3016],
 crunch:[512185, 15713],
 shake:[529098, 20571],
 boil:[550869, 61066],
 grate:[613135, 27259],
 peel:[641594, 17258],
 sprinkle:[660052, 10087],
 boing:[671339, 7735],
 reel:[680274, 14722],
 whistle:[696196, 10677],
 train:[708073, 24744],
 horn:[734017, 10769],
 candy:[745986, 11533],
 wind:[758719, 20891],
 balloon:[780810, 4025],
 star:[786035, 7749],
 success:[794984, 40378],
 tab:[836562, 2655],
 home:[840417, 10779],
 start:[852396, 4346],
 clock:[857942, 7535]
};
const rate=24000;
const sustained=new Set(['shower','dryer','pour','blend','boil','train']);
window.createEffects=(ctx,enabled)=>{
 const last=new Map(), active=new Set(), loops=new Map();
 const file='assets/effects.wav';
 let bank, pending, epoch=0;
 const direct=!ctx&&!window.podoAudio;
 const audible=()=>enabled()&&!document.hidden;
 function load(){
  if(!pending)pending=(async()=>{
   const bytes=window.podoAudio
    ? Uint8Array.from(atob(window.podoAudio.effects),x=>x.charCodeAt(0)).buffer
    : await (await fetch(file)).arrayBuffer();
   bank=ctx?await new Promise((ok,fail)=>ctx.decodeAudioData(bytes,ok,fail)):bytes;
  })().catch(()=>{pending=null});
  return pending;
 }
 if(direct)bank=true;else load();
 // HTML audio fallback. Seek before starting and use the media clock to
 // bound each cue, including after buffering or seeking.
 function playRegion(voice,at,duration,volume){
  const {node,repeat}=voice;
  node.volume=volume;
  function check(){
   if(!active.has(voice))return;
   const left=at+duration-node.currentTime;
   if(left<.012){
    if(!repeat){stop(voice);return}
    node.currentTime=at;
   }
   voice.timer=setTimeout(check,Math.min(65,Math.max(12,left*800)));
  }
  node.onerror=()=>stop(voice);
  node.onloadedmetadata=()=>{
   if(!active.has(voice))return;
   node.currentTime=at;
   node.play().then(check).catch(()=>stop(voice));
  };
  node.src=direct?file:'data:audio/wav;base64,'+window.podoAudio.effects;
  node.load();
 }
 function stop(voice,fade=.025){
  if(!active.delete(voice))return;
  const {node,gain}=voice;
  if(!gain){
   clearTimeout(voice.timer);node.onloadedmetadata=null;node.onerror=null;
   node.pause();node.removeAttribute('src');node.load();return;
  }
  if(!fade||ctx.state!=='running'){node.stop();return}
  const now=ctx.currentTime,vol=gain.gain.value;
  gain.gain.cancelScheduledValues(now);
  gain.gain.setValueAtTime(vol,now);
  gain.gain.linearRampToValueAtTime(0,now+fade);
  node.stop(now+fade+.005);
 }
 function start(key,level,repeat){
  if(!bank||!audible())return;
  const [offset,length]=cues[key],at=offset/rate,span=length/rate;
  const rolling=sustained.has(key),short=!repeat&&rolling;
  const duration=short?Math.min(.68,span):span;
  const volume=Math.min(1,level*(repeat ? .54:.62));
  if(!repeat){
   for(const v of active)if(!v.repeat&&v.key===key)stop(v);
   const shots=[...active].filter(v=>!v.repeat);
   if(shots.length>=3)stop(shots[0]);
  }
  const node=ctx?ctx.createBufferSource():new Audio();
  const gain=ctx?.createGain(),voice={node,gain,key,repeat};
  active.add(voice);
  if(!ctx){
   playRegion(voice,at,duration,volume);
   return voice;
  }
  node.loop=repeat;
  node.onended=()=>{active.delete(voice);node.disconnect();gain.disconnect()};
  node.buffer=bank;
  const speed=repeat||key==='beep'||key==='success'?1:.965+Math.random()*.07;
  node.playbackRate.value=speed;
  node.connect(gain);gain.connect(ctx.destination);
  const now=ctx.currentTime;
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(volume,now+(rolling ? .035:.001));
  if(repeat){
   node.loopStart=at;node.loopEnd=at+span;
   node.start(now,at);
  }else{
   const end=now+duration/speed;
   gain.gain.setValueAtTime(volume,end-(short ? .12:.006));
   gain.gain.linearRampToValueAtTime(0,end);
   node.start(now,at,duration);
  }
  return voice;
 }
 function play(key,level=1){
  if(!audible()||!cues[key])return;
  const t=performance.now(),id=epoch;
  if(t-(last.get(key)??-Infinity)<105)return;
  last.set(key,t);
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{});
  if(bank)start(key,level,false);
  else load().then(()=>{
   if(epoch===id&&last.get(key)===t&&performance.now()-t<350)start(key,level,false);
  });
 }
 function wake(){
  if(!audible())return;
  for(const [key,item] of loops){
   if(!active.has(item.voice))item.voice=start(key,item.level,true);
  }
 }
 function loop(key,level=1){
  if(!cues[key])return ()=>{};
  loops.get(key)?.end();
  const item={level,end(){
   if(loops.get(key)!==item)return;
   loops.delete(key);
   if(item.voice)stop(item.voice,.055);
  }};
  loops.set(key,item);
  if(bank)wake();else load().then(wake);
  return item.end;
 }
 function pause(reset=false){
  epoch++;last.clear();
  if(reset)loops.clear();
  for(const voice of active)stop(voice,reset ? .035:0);
 }
 return {play,loop,reset:()=>pause(true),pause:()=>pause(),wake};
};
})();
