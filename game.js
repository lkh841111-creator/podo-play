(() => {
'use strict';
const $=id=>document.getElementById(id);
const game=$('game');
const icons={
 home:'<path fill="#ffbf76" d="M17 44h66v39q0 7-8 7H25q-8 0-8-7Z"/><path fill="#ff8271" d="M6 45 44 11q6-5 12 0l38 34q6 7-6 13L50 26 12 58Q0 53 6 45Z"/><path fill="#fff8db" d="M38 90V68a12 12 0 0 1 24 0V90Z"/>',
 sound:'<path d="M12 34h14l22-19q7-5 7 4v62q0 9-7 4L26 66H12q-5 0-5-6V40q0-6 5-6Z" fill="#ffca4f"/><path d="M28 35v30" stroke="#d0883e"/><path d="M69 33q15 17 0 34M80 18q29 32 0 64" stroke-width="8"/>',
 mute:'<path d="M12 34h14l22-19q7-5 7 4v62q0 9-7 4L26 66H12q-5 0-5-6V40q0-6 5-6Z" fill="#ddd1be"/><path d="m69 37 24 26m0-26L69 63" stroke="#e96552" stroke-width="9"/>',
 close:'<path d="M22 22l56 56M78 22 22 78" stroke-width="14"/>',
 heart:'<path d="M50 91C34 78 4 58 4 32 4 6 36 0 50 23 64 0 96 6 96 32 96 58 66 78 50 91Z" fill="#ff757a" stroke="#bd5052"/><path d="M18 34q0-11 11-12" stroke="#ffddd0" stroke-width="8"/>',
 empty:'<path d="M50 91C34 78 4 58 4 32 4 6 36 0 50 23 64 0 96 6 96 32 96 58 66 78 50 91Z" fill="#efd7bd" stroke="#ce9a76"/>',
 hand:'<path fill="#fffdf4" stroke="#784735" d="M32 79 10 56C0 43 14 36 23 44l9 8V15q1-17 16-8l2 28q7-11 16 0 10-5 14 5 12-2 13 11l-3 19-10 19H41Z"/><rect x="37" y="79" width="48" height="16" rx="8" fill="#ff987c"/>',
 next:'<path fill="#fff9df" d="M10 40h45V18q1-11 9-3l30 31q4 4 0 9L64 86q-9 8-9-4V62H10Z"/>',
 replay:'<path d="M25 28a36 36 0 1 1-8 38" stroke-width="12"/><path d="M10 9v35h35Z" fill="#633c34"/>'
};
const icon=(name,cls='')=>'<svg aria-hidden="true" class="'+cls+'" viewBox="0 0 100 100" stroke="#633c34" fill="none" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
const names={cat:'모모',bunny:'라라',pup:'두부'};
let sound=true;
const clips={};
let context;
function audioSetup(){
 if(context) return;
 try{
  context=new (window.AudioContext||window.webkitAudioContext)();
  for(const name of ['pop','double','shine']){
    const decode=b=>context.decodeAudioData(b,buf=>{clips[name]=buf},()=>{});
    if(window.podoAudio) decode(Uint8Array.from(atob(window.podoAudio[name]),x=>x.charCodeAt(0)).buffer);
    else fetch('assets/'+name+'.wav').then(r=>r.arrayBuffer()).then(decode).catch(()=>{});
  }
 }catch{}
}
function play(name){
 if(!sound||document.hidden) return;
 if(!context){
  const fx=clips[name]??=podoPlayer(name,name==='shine' ? .17 : .45);
  fx.currentTime=0;fx.play().catch(()=>{});
  return;
 }
 if(context.state!=='running') context.resume().catch(()=>{});
 if(!clips[name]) return;
 const src=context.createBufferSource(), volume=context.createGain();
 src.buffer=clips[name]; volume.gain.value=name==='shine' ? .17 : .45;
 src.connect(volume);volume.connect(context.destination);src.start();
}
try{sound=localStorage.getItem('podo-sound')!=='off'}catch{}
function soundButton(){
 $('sound').innerHTML=icon(sound?'sound':'mute');
 $('sound').setAttribute('aria-pressed',String(sound));
 $('sound').setAttribute('aria-label',sound?'전체 소리 끄기':'전체 소리 켜기');
}
function setSound(value){
 sound=value; soundButton();
 try{localStorage.setItem('podo-sound',sound?'on':'off')}catch{}
 if(sound)play('pop');
 else{haltMusic();pauseAudio()}
 music.masterChanged();
}
audioSetup();soundButton();
const music=createMusic(context,()=>sound,()=>setSound(true));
$('sound').onclick=()=>setSound(!sound);

const rooms=[
 ['돌보기','heart','#ffa89c',{cold:'감기 돌보기',diaper:'기저귀 갈기',bath:'거품 목욕',salon:'뽀송 미용실',bugs:'벌레 잡기',teeth:'치카치카'}],
 ['요리','soup','#ffda74',{milk:'우유 타기',banana:'바나나 퓨레',sticks:'과자 굽기',juice:'생과일주스',yogurt:'과일 요거트',porridge:'사과죽'}],
 ['놀이터','sky','#91dfc7',{fish:'물고기 낚시',forest:'숲속 기차',pool:'빙글 범퍼카',candy:'과자 나라',hide:'물놀이',sky:'풍선 여행'}],
 ['꿈나라','moon','#cbb6ff',{mobile:'모빌 꾸미기',lamp:'별빛 스탠드',story:'별빛 동화',bed:'자장자장'}]
];
const all=rooms.flatMap(r=>Object.keys(r[3]));
const titles=Object.assign({},...rooms.map(r=>r[3]));
const field=$('playfield'),overlay=$('overlay'),lobby=$('lobby');
let kind='cat',tab=0,active='',dispose,session=0,finished=false,track,timed=false;
const read=k=>{try{return localStorage.getItem('podo2-'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('podo2-'+k,v)}catch{}};
if(Object.keys(names).includes(read('pal')))kind=read('pal');
function haltMusic(){tunePending++;if(track){try{context?track.stop():track.pause()}catch{}track=null}}
let tunePending=0;
async function tune(i){
 haltMusic();
 const t=tunePending,s=session;
 music.scene(null);
 if(!sound||document.hidden)return;
 const name='dream'+i;
 if(!context){track=podoPlayer(name,.65);track.play().catch(()=>{});return}
 if(context.state!=='running')context.resume().catch(()=>{});
 try{
 if(!clips[name]){
  const buff=window.podoAudio?Uint8Array.from(atob(window.podoAudio[name]),c=>c.charCodeAt(0)).buffer:await (await fetch('assets/'+name+'.wav')).arrayBuffer();
  clips[name]=await new Promise((ok,fail)=>context.decodeAudioData(buff,ok,fail));
 }
 if(!sound||s!==session||t!==tunePending)return;
 track=context.createBufferSource();track.buffer=clips[name];
 const gain=context.createGain();gain.gain.value=.65;track.connect(gain);gain.connect(context.destination);track.start(context.currentTime+.14);
 }catch{if(s===session&&t===tunePending)music.scene('bed')}
}
const owned=id=>read(kind+'-'+id)==='1';
const on=(el,fn)=>el.addEventListener('click',e=>{
 const b=e.target.closest('button');if(b){play('pop');fn(b)}
});
function showMenu(){
 music.scene('lobby');
 game.dataset.mode='menu';game.dataset.scene=tab;
 $('hint').innerHTML='<span>토닥토닥</span> <small>놀이방</small>';
 if(tab===2){
   $('hint').innerHTML='<span id="modes"><button aria-pressed="'+!timed+'">자유 놀이</button><button aria-pressed="'+timed+'">1분 도전</button></span>';
   $('modes').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{timed=!!i;play('pop');showMenu()});
 }
 $('home').innerHTML=toy('star')+'<b>'+all.filter(owned).length+'</b>';
 $('home').setAttribute('aria-label','별 스티커 모음');
 $('pals').innerHTML=Object.keys(names).map(k=>'<button data-pal="'+k+'" aria-pressed="'+(kind===k)+'" data-mood="'+(kind===k?'happy':'idle')+'">'+friendArt(k)+'<span>'+names[k]+'</span></button>').join('');
 $('tabs').innerHTML=rooms.map(([title,key,color],i)=>'<button style="--t:'+color+'" aria-pressed="'+(i===tab)+'" data-tab="'+i+'">'+toy(key)+'<span>'+title+'</span></button>').join('');
 $('shelf').style.setProperty('--t',rooms[tab][2]);
 $('games').dataset.count=Object.keys(rooms[tab][3]).length;
 $('games').innerHTML=Object.entries(rooms[tab][3]).map(([id,title])=>'<button data-game="'+id+'">'+toy(id)+'<span>'+title+'</span>'+(owned(id)?'<i>'+toy('star')+'</i>':'')+'</button>').join('');
}
function close(){
 overlay.hidden=true;overlay.replaceChildren();$('safe').inert=false;
}
function modal(body){
 overlay.innerHTML='<div class="popbox">'+body+'</div>';
 $('safe').inert=true;overlay.hidden=false;
 overlay.querySelector('button')?.focus({preventScroll:true});
}
function album(){
 modal('<button id="back" aria-label="돌아가기">'+icon('close')+'</button><h2>'+names[kind]+'의 별 스티커 '+all.filter(owned).length+' / '+all.length+'</h2><div id="stickers">'+all.map(id=>'<button aria-label="'+titles[id]+'" data-entry="'+id+'" class="'+(owned(id)?'got':'')+'">'+toy(id)+'</button>').join('')+'</div>');
 $('back').onclick=close;
 on($('stickers'),b=>start(b.dataset.entry));
}
function reset(){
 ++session;haltMusic();close();
 if(typeof dispose==='function')dispose();
 dispose=null;field.replaceChildren();active='';finished=false;
}
function home(){
 reset();lobby.hidden=false;field.hidden=true;showMenu();
}
function finish(id,result){
 if(finished)return;
 finished=true;save(kind+'-'+id,'1');play('shine');
 const next=all[(all.indexOf(id)+1)%all.length];
 const scored=Number.isFinite(result?.score);
 const record=kind+'-score-'+id;
 if(scored)save(record,String(Math.max(+read(record)||0,result.score)));
 const s=session;
 setTimeout(()=>{
  if(s!==session)return;
  modal('<div class="prize" data-mood="happy">'+friendArt(kind)+toy('star')+'</div><h2>'+titles[id]+' 성공!</h2><div id="rewards"><button id="again">'+icon('replay')+'다시</button><button id="next">'+toy(next)+'<span>'+titles[next]+'</span>'+icon('next')+'</button><button id="leave">'+icon('home')+'놀이방</button></div>');
  $('again').onclick=()=>start(id);$('next').onclick=()=>start(next);$('leave').onclick=home;
  if(scored){
    overlay.querySelector('h2').textContent='★'.repeat(result.stars)+'  '+result.score+'점 · 최고 '+read(record)+'점';
  }
  if(tab===1){
    $('next').insertAdjacentHTML('beforebegin','<button id="brushNow">'+toy('tooth')+'양치</button>');
    $('brushNow').onclick=()=>start('teeth');
  }
 },650);
}
function start(id){
 reset();active=id;tab=rooms.findIndex(r=>id in r[3]);
 music.scene(id);
 lobby.hidden=true;field.hidden=false;
 game.dataset.mode='play';game.dataset.scene=id==='bath'?2:tab===1?1:tab===3?3:0;
 $('home').innerHTML=icon('home');$('home').setAttribute('aria-label','놀이방으로');
 $('hint').textContent=titles[id];
 const root=document.createElement('div');root.className='stage';root.dataset.play=id;field.appendChild(root);
 const s=session;
 const runner=id==='teeth'?runDream:[window.runCare,window.runKitchen,window.runExplore,window.runDream][tab];
 dispose=runner(id,{root,kind,play,tune,save,read,timed:tab===2&&timed,
  hint:text=>{if(s===session)$('hint').textContent=text},
  finish:result=>{if(s===session)finish(id,result)}
 });
}
on($('pals'),b=>{kind=b.dataset.pal;save('pal',kind);showMenu()});
on($('tabs'),b=>{tab=Number(b.dataset.tab);showMenu()});
on($('games'),b=>start(b.dataset.game));
$('home').onclick=()=>{play('pop');if(active)home();else album()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')active?home():close()});
function wake(){
 if(sound&&!document.hidden){context?.resume().catch(()=>{});music.wake()}
}
function pauseAudio(){
 music.pause();
 if(context)context.suspend().catch(()=>{});
 else{
  Object.values(clips).forEach(clip=>clip.pause());
  track?.pause();
 }
}
window.addEventListener('pagehide',pauseAudio);
window.addEventListener('pageshow',wake);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAudio();else wake()});
function fit(){
 const r=$('safe').getBoundingClientRect();
 game.style.setProperty('--u',Math.min(r.height*.01,r.width*.015)+'px');
 game.style.setProperty('--s',Math.min(r.height*.44,r.width*.84)+'px');
 game.style.setProperty('--b',Math.max(44,Math.min(r.height*.085,r.width*.14,78))+'px');
}
window.addEventListener('resize',fit);
if('ResizeObserver' in window)new ResizeObserver(fit).observe($('safe'));
fit();home();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&!window.podoAudio){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
}
})();
