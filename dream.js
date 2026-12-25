(() => {
'use strict';
const toys=['star','heart','sky','fish','duck','tree','train','bear'];
const songPics=['moon','bear','heart','sky'];
const colors=['#b8a5ff','#ff9998','#83d3d5','#ffda74'];
const svg=body=>'<svg viewBox="0 0 120 120" stroke="#663b35" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">'+body+'</svg>';
const brush=svg('<path fill="#fff" d="M10 34H54V62H10Z"/><path d="M21 38v17m10-17v17m10-17v17" stroke="#78cbc1"/><rect x="7" y="57" width="105" height="18" rx="9" fill="#ffb454"/><path d="M66 66h35" stroke="#fff2ad"/>');
const paste=svg('<path fill="#fef9de" d="M32 10h56L81 90H39Z"/><path fill="#7ed4d1" d="M34 30h52l-4 36H38Z"/><rect x="45" y="90" width="30" height="20" rx="6" fill="#ff8f89"/><path fill="#fff" d="M44 50q15-22 32 0-14 18-32 0"/>');
const crystal=svg('<path fill="#ffde67" d="M14 38 35 13h50l21 25-46 68Z"/><path d="M14 38h92M46 15 36 38l24 68 24-68-10-23"/><path d="M49 28h18" stroke="#fff" stroke-width="7"/>');
function mobile(placed){
 return '<div class="dr-mobile"><div class="dr-arch"></div>'+placed.map((v,i)=>'<div class="dr-string" style="left:'+ [14,50,86][i]+'%"><i>'+ (v[0]?toy(v[0]):'')+'</i><i>'+(v[1]?toy(v[1]):'')+'</i></div>').join('')+'</div>';
}
window.runDream=(id,{root,kind,play,finish,hint,save,read,tune})=>{
 const q=s=>root.querySelector(s);
 const qa=s=>[...root.querySelectorAll(s)];
 const timers=[];
 let locked=false,count=0,gesture=null,stage=0,action,move;
 const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
 // One contact per stroke even when the finger crosses several teeth or stars at once.
 let lastKey='',lastAt=-Infinity;
 function sound(key,level=.8){
   const now=performance.now();
   if(key===lastKey&&now-lastAt<105)return;
   lastKey=key;lastAt=now;
   play(key,level);
 }
 root.classList.add('dr');
 root.innerHTML='<div class="dr-table"></div><div class="dr-dock"></div>';
 const table=q('.dr-table'),dock=q('.dr-dock');
 const kid=(mood,body='')=>'<div class="dr-kid" data-mood="'+mood+'">'+friendArt(kind)+body+'</div>';
 function button(value,art,label=''){
   return '<button type="button" data-do="'+value+'" aria-label="'+(label||value)+'">'+art+(label?'<span>'+label+'</span>':'')+'</button>';
 }
 function setup(text,markup,choices,handle,drag){
   locked=false;count=0;action=handle;move=drag;gesture=null;
   root.dataset.step=++stage;hint(text);table.innerHTML=markup;dock.innerHTML=choices;
 }
 function celebrate(text,fn,delay=750){
   if(locked)return;
   locked=true;hint(text);
   later(delay,fn);
 }
 function pulse(el){
   if(el&&el.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
    el.animate([{scale:'1'},{scale:'1.12'},{scale:'1'}],{duration:340});
 }
 function touch(e){
   const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-do]');
   return target&&root.contains(target)?target.dataset.do:null;
 }
 root.onpointerdown=e=>{
  if(locked||!e.isPrimary||gesture)return;
  const value=touch(e);
  gesture={x:e.clientX,y:e.clientY,value,id:e.pointerId,last:null};
  root.setPointerCapture(e.pointerId);
  if(move)move(e,gesture,true);
 };
 root.onpointermove=e=>{
  if(!gesture||locked||gesture.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)>8)gesture.moved=true;
  if(move)move(e,gesture,false);
 };
 root.onpointerup=e=>{
  if(!gesture||gesture.id!==e.pointerId)return;
  const g=gesture;gesture=null;
  q('.dr-floating')?.remove();
  if(locked||g.consumed)return;
  const target=touch(e);
  const v=g.value||target;
  if(v)action(v,target,g);
 };
 root.onlostpointercapture=root.onpointercancel=()=>{gesture=null;q('.dr-floating')?.remove()};
 root.onclick=e=>{const t=e.target.closest('[data-do]');if(!locked&&e.detail===0&&t)action(t.dataset.do,null,{})};
 function float(e,g,art){
   if(!g.moved)return;
   let f=q('.dr-floating');
   if(!f){f=document.createElement('div');f.className='dr-floating';f.innerHTML=art;root.appendChild(f)}
   const r=root.getBoundingClientRect();f.style.left=e.clientX-r.left+'px';f.style.top=e.clientY-r.top+'px';
 }
 function hang(){
   const placed=Array.from({length:3},()=>['','']);
   let select=-1;
   const available=()=>qa('.dr-string i').findIndex(el=>!el.innerHTML);
   function draw(){
     table.innerHTML=mobile(placed);
     qa('.dr-string i').forEach((el,n)=>{
       el.dataset.do='slot'+n;
       el.classList.toggle('chosen',n===(select<0?available():select));
     });
   }
   function place(v,dest){
     if(v.startsWith('slot')){select=Number(v.slice(4));sound('click',.6);draw();return}
     if(!toys.includes(v))return;
     const slot=dest?.startsWith('slot')?Number(dest.slice(4)):select<0?available():select;
     if(slot<0)return;
     placed[Math.floor(slot/2)][slot%2]=v;select=-1;draw();pulse(qa('.dr-string i')[slot]);
     sound('ding',.68);
     if(available()<0){
       save(kind+'-decor',JSON.stringify(placed));
       later(550,()=>sound('twinkle',.65));
       table.classList.add('dr-swing');celebrate('살랑살랑, 예쁘다!',finish,1650);
     }
   }
   setup('모빌에 달아 줘!', '',toys.map(k=>button(k,toy(k))).join(''),place,(e,g)=>{if(toys.includes(g.value))float(e,g,toy(g.value))});
   dock.classList.add('dr-many');draw();
 }
 function light(){
   const stand='<div class="dr-stand"><div class="dr-cord"></div><div class="dr-shade"></div><div class="dr-base">'+[0,1,2].map(n=>button('socket'+n,'')).join('')+'</div></div>';
   const shade=i=>toy('lamp').replaceAll('#ceb9ff',colors[i]);
   setup('갓을 골라 줘!',stand,colors.map((_,i)=>button(String(i),shade(i))).join(''),v=>{
     if(isNaN(Number(v)))return;
     sound('snap');
     const selected=+v;save(kind+'-light',String(selected));
     setup('반짝 보석 세 개!',stand,[0,1,2].map((n)=>button('gem'+n,crystal.replace('#ffde67',colors[n+1]))).join(''),(v,dest)=>{
       const free=qa('.dr-base button:not(.full)');
       const n=v.startsWith('gem')?+v.slice(-1):+q('.dr-dock button:not(.full)').dataset.do.slice(-1);
       const gem=q('[data-do="gem'+n+'"]');
       if(!gem||gem.classList.contains('full'))return;
       const matched=free.find(b=>b.dataset.do===(dest||v))||free[0];
       gem.classList.add('full');matched.classList.add('full');matched.innerHTML=gem.innerHTML;pulse(matched);
       sound('twinkle',.7);
       if(++count===3){
        const cord=q('.dr-cord');
        const plug=svg('<rect x="21" y="20" width="78" height="80" rx="24" fill="#fff9c9"/><path d="M58 31 86 56 58 86 33 56Z" fill="#eb9662"/><path d="M40 35h2m35 45h2" stroke="#fff" stroke-width="6"/>');
        table.insertAdjacentHTML('beforeend','<div class="dr-port" data-do="port">'+plug+'</div>');
        dock.innerHTML=button('plug',crystal,'별 전지');
        hint('전지를 끼워 줘!');
        move=(e,g)=>{if(g.value==='plug')float(e,g,crystal)};
        action=value=>{
          if(value!=='plug'&&value!=='port')return;
          sound('snap');
          const port=q('.dr-port');
          port.insertAdjacentHTML('beforeend',crystal);pulse(port);
          hint('줄을 당겨서 켜 봐!');
          dock.innerHTML=button('switch',toy('star'),'반짝');
          cord.dataset.do='switch';cord.classList.add('ready');
          action=k=>{
            if(k!=='switch')return;
            sound('switch');
            q('.dr-stand').classList.add('lit');
            celebrate('별빛이 켜졌어!',finish,1200);
          };
          move=(e,g)=>{if(g.value==='switch'&&e.clientY>g.y+26)action('switch')};
        };
       }
     },(e,g)=>{if(g.value?.startsWith('gem'))float(e,g,crystal)});
     q('.dr-shade').style.setProperty('--shade',colors[selected]);q('.dr-shade').innerHTML=toy('star');
   },(e,g)=>{if(g.value!==null&&!isNaN(Number(g.value)))float(e,g,shade(+g.value))});
 }
 function bedtime(){
   const lamp=toy('lamp').replaceAll('#ceb9ff',colors[+read(kind+'-light')]||colors[0]);
   let ornaments=[['star','sky'],['heart','bear'],['duck','star']];
   try{const a=JSON.parse(read(kind+'-decor'));if(Array.isArray(a)&&a.length===3&&a.every(row=>Array.isArray(row)&&row.length===2&&row.every(k=>toys.includes(k))))ornaments=a}catch{}
   const room='<div class="dr-bed">'+mobile(ornaments)+kid('sleepy')+'<i class="dr-light">'+lamp+'</i></div>';
   setup('인형을 골라 줘!',room,['bear','duck','fish'].map(k=>button(k,toy(k))).join(''),v=>{
    sound('pat',.65);
    const chosen=toy(v);
    setup('이불을 덮어 줘!',room,button('blanket',toy('blanket'),'포근하게'),()=>{
      sound('rustle',.64);
      q('.dr-kid').insertAdjacentHTML('beforeend',propArt('blanket'));
      q('.dr-kid').append(q('.dr-cuddle'));
      hint('노래를 골라 줘!');
      dock.innerHTML=songPics.map((k,i)=>button(String(i),toy(k))).join('');
      let chosenSong=-1;
      action=v=>{
        if(v==='sleep'){
          if(chosenSong<0)return;
          sound('switch',.52);
          q('.dr-bed').classList.add('dim');hint('세 번 토닥토닥!');
          q('.dr-kid').dataset.do='pat';
          dock.innerHTML=button('pat',toy('heart'),'토닥토닥');
          action=w=>{
           if(w!=='pat')return;
           sound('pat',.56);
           pulse(q('.dr-cuddle'));q('.dr-bed').insertAdjacentHTML('beforeend','<i class="dr-z" style="left:'+(52+count*12)+'%;top:'+(35-count*7)+'%">Z</i>');
           if(++count>=3){
             q('.dr-kid').dataset.mood='asleep';
             later(360,()=>sound('yawn',.6));
             celebrate('새근새근, 잘 자!',finish,2400);
           }
          };
          return;
        }
        if(!songPics[+v])return;
        chosenSong=+v;tune(chosenSong);
        qa('.dr-dock button').forEach(b=>b.classList.toggle('selected',b.dataset.do===v));
        hint('조명을 꺼 줘!');
        q('.dr-light').dataset.do='sleep';q('.dr-light').classList.add('ready');
        if(!q('.dr-dock [data-do="sleep"]'))dock.insertAdjacentHTML('beforeend',button('sleep',toy('moon'),'쿨쿨'));
      };
      move=null;
    },(e,g)=>{if(g.value==='blanket')float(e,g,toy('blanket'))});
    q('.dr-kid').insertAdjacentHTML('beforeend','<div class="dr-cuddle">'+chosen+'</div>');
   });
 }
 function teeth(){
   const closeup='<div class="dr-mouth"><div class="dr-tongue"></div>'+Array.from({length:8},(_,i)=>'<button aria-label="이 닦기" class="dr-tooth" data-do="t'+i+'" style="left:'+(8+i%4*21)+'%;'+(i<4?'top':'bottom')+':5%"><i style="background:'+colors[i%4]+'"></i></button>').join('')+'</div>';
   let pasteCount=0;
   setup('치약을 꾹 짜 줘!','<div class="dr-brush">'+brush+'<i></i></div>',button('paste',paste,'치약'),v=>{
     if(v!=='paste')return;
     sound('squeeze');
     q('.dr-brush i').style.width=++pasteCount*14+'%';pulse(q('.dr-dock button'));
     if(pasteCount===2)celebrate('입을 아~',clean);
   });
   function clean(){
    function scrub(v){
      let t=v==='brush'?q('.dr-tooth:not(.clean)'):q('[data-do="'+v+'"]');
      if(!t||!t.classList.contains('dr-tooth')||t.classList.contains('clean'))return;
      t.classList.add('clean');t.innerHTML=toy('star');sound('brush',.72);pulse(t);
      if(++count===8)celebrate('반짝반짝!',rinse);
    }
    setup('이를 쓱쓱 닦아 줘!',closeup,button('brush',brush,'쓱쓱'),scrub,(e,g)=>{
      const k=touch(e);
      if(k?.startsWith('t')&&g.last!==k){g.last=k;g.consumed=true;scrub(k)}
      float(e,g,brush);
    });
   }
   function rinse(){
    setup('물을 한 모금!',kid('hungry')+'<div class="dr-sink"></div>',button('water',toy('water'),'물'),()=>{
      sound('sip');
      hint('볼을 문질러 줘!');
      const face=q('.dr-kid');
      face.dataset.mood='idle';face.dataset.do='gargle';
      face.insertAdjacentHTML('beforeend','<i class="dr-cheek left"></i><i class="dr-cheek right"></i>');
      dock.innerHTML=button('gargle',toy('soap'),'오글오글');
      function gargle(){
       if(count>=4)return;
       pulse(qa('.dr-cheek')[count++%2]);sound('bubble');
       if(count===4){
        move=null;hint('세면대에 퉤!');
        q('.dr-sink').dataset.do='spit';dock.innerHTML=button('spit',toy('water'),'퉤!');
        action=v=>{if(v!=='spit')return;sound('splash');qa('.dr-cheek').forEach(i=>i.remove());face.dataset.mood='happy';face.insertAdjacentHTML('beforeend','<i class="dr-stream"></i>');celebrate('깨끗해졌어!',finish,1200)};
       }
      }
      action=gargle;move=(e,g)=>{if(g.moved&&Math.abs(e.clientX-(g.prev||g.x))>28){g.prev=e.clientX;g.consumed=true;gargle()}};
    });
   }
 }
 function story(){
   let vehicle='sky';
   const scenes=[
    ['별이 길을 잃었어!','구름을 걷어 줘!', ['star','star','star']],
    ['별을 집에 데려다줄까?','무엇을 타고 갈까?', ['train','sky','fish']],
    ['하늘로, 더 높이!','별을 따라가 봐!', ['star','star','star']],
    ['다시 빛나는 밤하늘','친구들과 인사해!', ['heart','heart','heart']]
   ];
   function page(i){
    if(i)sound('paper',.6);
    const [line,request,arr]=scenes[i];
    const coords=[[[20,24],[50,37],[80,22]],[[20,38],[50,31],[80,38]],[[36,57],[57,38],[80,17]],[[20,30],[50,24],[80,30]]][i];
    const scene='<div class="dr-page p'+i+'">'+(i<3?kid('idle'):'')+(i===2?'<i class="dr-ride">'+toy(vehicle)+'</i>':'')+
       arr.map((k,n)=>'<button data-do="p'+n+'" aria-label="그림 '+(n+1)+'" style="left:'+coords[n][0]+'%;top:'+coords[n][1]+'%">'+(i===3?friendArt(['bunny','cat','pup'][n]):toy(k))+(i===0?'<i class="dr-cloud"></i>':'')+'</button>').join('')+'<strong>'+line+'</strong></div>';
    function visit(v){
     const b=q('.dr-page [data-do="'+v+'"]');
     if(!b||b.classList.contains('found'))return;
     b.classList.add('found');pulse(b);sound(['whoosh','boing','twinkle','pat'][i],.72);
     if(i===1){vehicle=arr[+v.slice(1)];b.classList.add('chosen')}
     if(i===2){const ride=q('.dr-ride');ride.style.left=b.style.left;ride.style.top=b.style.top}
     if(i===3){b.dataset.mood='happy';b.insertAdjacentHTML('beforeend',toy('heart'))}
     if(++count===3||i===1)celebrate(['찾았다!','출발!','거의 다 왔어!','고마워, 친구야!'][i],()=>i===3?finish():page(i+1),1150);
    }
    setup(request,scene,'<div class="dr-pages">'+scenes.map((_,n)=>n===i?'●':'○').join(' ')+'</div>',visit,(e,g)=>{
      const target=touch(e);if(g.moved&&target&&i!==1){g.consumed=true;visit(target)}
    });
   }
   page(0);
 }
 ({teeth,bed:bedtime,lamp:light,story,mobile:hang})[id]();
 return ()=>{timers.forEach(clearTimeout);gesture=null};
};
})();
