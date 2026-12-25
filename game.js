(() => {
'use strict';
const $=id=>document.getElementById(id);
const game=$('game'), tray=$('tray'), friend=$('friend'), pet=$('pet'), speech=document.querySelector('.speech');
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
const things={tissue:'휴지',water:'물',blanket:'이불',soup:'죽',apple:'사과',milk:'우유',duck:'오리',soap:'비누',towel:'수건',book:'그림책',bear:'곰 인형',moon:'달 조명'};
const scenes=[
 {title:'감기 돌보기',color:'#ffe39e',keys:['tissue','water','blanket'],ask:['코를 닦아 줘!','물 한 모금 줘!','이불 덮어 줘!'],moods:['sniffle','idle','sleepy'],end:'이제 포근해!'},
 {title:'밥 먹기',color:'#ffc1ae',keys:['soup','apple','milk'],ask:['죽 먹고 싶어!','사과 줄래?','우유도 줘!'],moods:['hungry','hungry','idle'],end:'배가 불러!'},
 {title:'목욕하기',color:'#ade5f4',keys:['duck','soap','towel'],ask:['오리랑 놀자!','거품을 내 줘!','닦아 줘!'],moods:['idle','idle','happy'],end:'보송보송해!'},
 {title:'잠자기',color:'#dfd1ff',keys:['book','bear','moon'],ask:['책 읽어 줘!','곰 인형 줘!','불을 꺼 줘!'],moods:['idle','sleepy','sleepy'],end:'잘 자, 쿨쿨…'}
];
let kind='cat', scene=0, step=0, order=[], busy=false, drag=null, sound=true, timers=[], cheerTimer;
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
 if(!sound||!context) return;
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
}
$('sound').onclick=()=>{
 sound=!sound; soundButton();
 try{localStorage.setItem('podo-sound',sound?'on':'off')}catch{}
 if(sound)play('pop');else context?.suspend().catch(()=>{});
};
audioSetup();soundButton();
$('home').innerHTML=icon('home');$('close').innerHTML=icon('close');
const after=(ms,f)=>timers.push(setTimeout(f,ms));
function say(art,text){speech.innerHTML=art+'<span>'+text+'</span>'}
function hearts(){
 $('hearts').innerHTML=[0,1,2].map(i=>icon(i<step?'heart':'empty',i===step-1?'fill':'')).join('');
 $('hearts').setAttribute('aria-label','하트 3개 중 '+step+'개');
}
function sparkle(bubbles=false){
 $('particles').innerHTML=Array.from({length:7},(_,i)=>
 '<i class="'+(bubbles?'bubble':'')+'" style="left:'+[-1,9,78,90,73,2,87][i]+'%;top:'+ [49,30,33,59,80,79,49][i]+'%;--x:'+(i%2?30:-30)+'%;animation-delay:'+i*.06+'s">'+(bubbles?'':icon('heart'))+'</i>').join('');
}
function foamPlay(){
 const box=$('bubbles');
 box.replaceChildren();
 if(scene!==2||step!==2)return;
 for(const [x,y] of [[2,22],[76,11],[82,57]]){
   const bubble=document.createElement('button');
   bubble.className='soap-bubble';
   bubble.style.left=x+'%';bubble.style.top=y+'%';
   bubble.setAttribute('aria-label','비눗방울 터뜨리기');
   bubble.onclick=()=>{
     play('pop');bubble.remove();
     if(!box.childElementCount){sparkle(true);nudge()}
   };
   box.appendChild(bubble);
 }
}
function showOutfit(){
 $('outfit').innerHTML=scene===1?propArt('bib'):scene===2&&step<3?propArt('bath'):(scene===0&&step===3||scene===3)?propArt('blanket'):'';
 $('extra').innerHTML=scene===2&&step===2?propArt('foam'):'';
 if((scene===2&&step>0&&step<3)||(scene===3&&step>=2)){
  $('extra').innerHTML+='<span style="position:absolute;left:7%;top:64%;width:26%;height:26%">'+itemArt(scene===2?'duck':'bear')+'</span>';
 }
}
function mood(m){pet.dataset.mood=m}
function render(){
 const s=scenes[scene],done=step===3;
 game.dataset.scene=scene; game.dataset.done=done;
 foamPlay();
 hearts();showOutfit();mood(done?(scene===3?'asleep':'happy'):s.moods[step]);
 if(done){
   say(icon('heart'),s.end);
   try{localStorage.setItem('podo-'+kind+'-'+scene,'yes')}catch{}
   tray.innerHTML='<button class="next" id="again">'+icon('replay')+'한 번 더</button><button class="next primary" id="next">'+(scene===3?'놀이 고르기':'다음 놀이')+icon(scene===3?'home':'next')+'</button>';
   $('again').onclick=()=>{play('pop');begin(scene)};
   $('next').onclick=()=>scene===3?openMenu():(play('pop'),begin(scene+1));
   return;
 }
 const goal=s.keys[step];
 say(itemArt(goal),s.ask[step]);
 tray.innerHTML=order.map(key=>{
   const used=s.keys.indexOf(key)<step;
   return '<button class="tool '+(used?'used':key===goal?'target':'')+'" data-key="'+key+'" aria-label="'+things[key]+(used?' 완료':'')+'">'+itemArt(key)+'<span>'+things[key]+'</span>'+(key===goal?icon('hand','hand'):'')+'</button>'
 }).join('');
}
function resetDrag(){
 if(!drag)return;
 drag.button.classList.remove('dragging');drag.ghost?.remove();drag=null;
}
function begin(index){
 timers.forEach(clearTimeout);timers=[];clearTimeout(cheerTimer);resetDrag();
 scene=index;step=0;busy=false;
 pet.className='';pet.innerHTML=friendArt(kind);
 $('extra').innerHTML=$('action').innerHTML=$('particles').innerHTML='';
 order=scenes[scene].keys.slice();
 if(scene!==0||game.dataset.scene!==undefined){
  for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 }
 render();
}
function nudge(){
 const target=tray.querySelector('.target');
 if(!target)return;
 target.classList.remove('nudge');void target.offsetWidth;target.classList.add('nudge');
}
function use(key){
 if(busy||step===3||!$('chooser').hidden)return;
 const s=scenes[scene];
 if(key!==s.keys[step]){play('pop');nudge();return}
 busy=true;clearTimeout(cheerTimer);play('double');
 $('bubbles').replaceChildren();
 tray.querySelector('.hand')?.remove();
 $('action').innerHTML='<span class="object '+key+'">'+(key==='tissue'?propArt('wipe'):itemArt(key))+'</span>';
 const feedback={tissue:'쓱쓱!',water:'꿀꺽꿀꺽!',blanket:'포근해!',apple:'아삭아삭!',soup:'냠냠!',milk:'꿀꺽!',soap:'보글보글!',duck:'꽥꽥!',towel:'뽀송뽀송!',bear:'꼬옥!',moon:'쿨쿨…',book:'재밌다!'};
 say(icon('heart'),feedback[key]);
 after(500,()=>{
  step++;hearts();showOutfit();
  if(key==='moon')game.dataset.done=true;
  mood(key==='moon'?'asleep':'happy');
  pet.className='joy';sparkle(scene===2&&step<3);
  if(step===3)play('shine');
 });
 after(1450,()=>{
  pet.className='';$('action').innerHTML='';busy=false;render();
 });
}
speech.onclick=()=>{
 if(step<3)use(scenes[scene].keys[step]);
 else friend.click();
};
friend.onclick=()=>{
 if(busy)return;
 play('pop');sparkle(scene===2&&step<3);nudge();
 if(step===3&&scene===3)return;
 clearTimeout(cheerTimer);mood('happy');pet.className='joy';
 cheerTimer=setTimeout(()=>{pet.className='';mood(scenes[scene].moods[step]||'happy')},750);
};
tray.addEventListener('pointerdown',e=>{
 const button=e.target.closest('.tool');
 if(!button||busy||drag||!e.isPrimary||e.button!==0)return;
 e.preventDefault();button.setPointerCapture(e.pointerId);
 drag={button,id:e.pointerId,x:e.clientX,y:e.clientY,key:button.dataset.key};
});
tray.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return;
 if(!drag.ghost&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>10){
   const ghost=document.createElement('div');
   ghost.className='ghost';ghost.innerHTML=itemArt(drag.key);
   drag.size=drag.button.offsetWidth*.93;ghost.style.width=ghost.style.height=drag.size+'px';
   document.body.appendChild(ghost);drag.ghost=ghost;drag.button.classList.add('dragging');
 }
 if(drag.ghost){
   drag.ghost.style.left=(e.clientX-drag.size*.5)+'px';drag.ghost.style.top=(e.clientY-drag.size*.78)+'px';
 }
});
tray.addEventListener('pointerup',e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const {key,ghost,y,button}=drag;
 const r=button.getBoundingClientRect();
 resetDrag();
 if(!ghost||e.clientY<y-25||e.clientX>=r.left-15&&e.clientX<=r.right+15)use(key);
 else nudge();
});
for(const event of ['lostpointercapture','pointercancel'])tray.addEventListener(event,e=>{if(drag?.id===e.pointerId)resetDrag()});
tray.addEventListener('click',e=>{
 const b=e.target.closest('.tool');
 if(e.detail===0&&b)use(b.dataset.key);
});
let chosen;
function choose(k){
 chosen=k;
 for(const b of $('friends').children)b.setAttribute('aria-pressed',String(b.dataset.kind===chosen));
 for(const b of $('scenes').children){
   const i=Number(b.dataset.index);
   let earned=false;
   try{earned=localStorage.getItem('podo-'+chosen+'-'+i)==='yes'}catch{}
   b.classList.toggle('earned',earned);
   b.setAttribute('aria-label',scenes[i].title+(earned?' 하트 받음':''));
 }
}
function openMenu(){
 resetDrag();play('pop');
 $('chooser').hidden=false;game.inert=true;
 $('friends').innerHTML=Object.keys(names).map(k=>'<button class="animal" data-kind="'+k+'">'+friendArt(k)+names[k]+'</button>').join('');
 $('scenes').innerHTML=scenes.map((s,i)=>'<button class="scene" data-index="'+i+'" style="--color:'+s.color+'">'+itemArt(s.keys[i===2?1:i===3?2:0])+s.title+'</button>').join('');
 choose(kind);$('close').focus({preventScroll:true});
}
function closeMenu(){
 $('chooser').hidden=true;game.inert=false;$('home').focus({preventScroll:true});
}
$('friends').onclick=e=>{const b=e.target.closest('button');if(b){play('pop');choose(b.dataset.kind)}};
$('scenes').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 play('double');kind=chosen;closeMenu();begin(Number(b.dataset.index));
};
$('home').onclick=openMenu;$('close').onclick=closeMenu;
$('chooser').onclick=e=>{if(e.target===$('chooser'))closeMenu()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('chooser').hidden)closeMenu()});
window.addEventListener('blur',resetDrag);
function fit(){
 const r=$('safe').getBoundingClientRect();
 game.style.setProperty('--u',Math.min(r.height*.01,r.width*.0142)+'px');
 const wide=r.width>r.height&&r.height<=520, slim=r.width/r.height<.6;
 const base=wide ? .675 : slim ? .68 : .69;
 game.style.setProperty('--base',base*100+'%');
 game.style.setProperty('--foot',r.y+r.height*base+'px');
 game.style.setProperty('--s',Math.min(r.height*(wide ? .48 : slim ? .427 : .44),r.width*.84)+'px');
 game.style.setProperty('--b',Math.max(46,Math.min(r.height*.085,r.width*.148,85))+'px');
}
window.addEventListener('resize',()=>{resetDrag();fit()});
if('ResizeObserver' in window)new ResizeObserver(fit).observe($('safe'));
fit();begin(0);
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)&&!window.podoAudio){
 navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
})();
