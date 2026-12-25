(() => {
  'use strict';
  const art = (s, n = 120) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" aria-hidden="true" stroke="#633c34" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${s}</svg>`;
  const path = (d,c='none',stroke='#633c34',w=5) => `<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
  const dot = (x,y,r,c='#fff',stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}"/>`;
  const rect = (x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
  const turn = (deg,svg)=>`<g transform="rotate(${deg} 60 60)">${svg}</g>`;
  const ink='#633c34', snow='#fffef6', yellow='#ffe378', rose='#ff9ca6', sky='#90dff9', mint='#89dbb3';
  const eyes = (y=62)=>dot(46,y,5,ink)+dot(74,y,5,ink)+path(`M55 ${y+6}q5 6 10 0`,'none',ink,3.5);
  const heart = path('M60 83C-8 46 48 18 60 46C72 18 128 46 60 83Z','#fc758a','#a64a54',4);
  const star = path('M51 21Q60 3 69 21L80 40L100 43Q117 45 105 58L89 74L92 98Q94 112 80 105L60 94L40 105Q26 112 28 98L31 74L15 58Q3 45 20 43L40 40Z',yellow);
  const sparkle = path('M60 7Q66 53 106 60Q66 67 60 113Q54 67 14 60Q54 53 60 7Z','#fffbd0','#e89a4d',7);
  const diaper = path('M8 31Q9 23 19 24Q60 31 101 24Q111 23 112 31L110 62Q90 60 83 88Q60 101 37 88Q30 60 10 62Z',snow)
    +path('M12 40Q60 48 108 40M15 58Q35 58 41 84M105 58Q85 58 79 84','none','#8dd7e9',4)
    +'<g transform="translate(29 30) scale(.52)">'+heart+'</g>';
  const tab = rect(12,37,96,46,'#82d6ea',14)+path('M26 50h63M26 63h52','none',snow);
  const cream = path('M11 85C4 56 41 67 33 43Q67 48 69 13C116 32 80 53 102 65Q126 95 80 100Q20 106 11 85Z',snow,'#aa7980',4)
    +path('M30 75Q76 76 79 48','none','#f2c7c2',8);
  const drop = path('M60 9C59 16 24 51 24 75C26 123 96 123 96 75C96 51 61 16 60 9Z',sky,'#4083a6',6)
    +path('M39 73Q40 63 47 57','none',snow,9);
  const flower = Array.from({length:5},(_,i)=>turn(i*72,dot(60,32,22,rose,ink))).join('')+dot(60,60,19,yellow,ink);
  const bow = path('M60 45Q-7 -6 12 62Q-5 126 60 77Q125 126 108 62Q127 -6 60 45Z','#ff8396')
    +path('M51 62L31 56M69 62L89 56','none','#c9536c',6)+rect(45,43,30,37,rose,11)+path('M23 44Q24 39 30 40','none',snow);
  const crown = path('M23 89L12 35L41 58L60 22L79 58L108 35L97 89Z',yellow)
    +rect(21,83,78,15,'#ffbb4c')+dot(12,32,8,rose,ink)+dot(60,21,8,rose,ink)+dot(108,32,8,rose,ink)+dot(60,67,9,sky,ink);
  const bandage = c=>turn(-20,rect(5,38,110,45,c,21)+rect(39,38,42,45,snow,9)
    +'<g transform="translate(36 37) scale(.4)">'+heart+'</g>'+[23,31,90,98].map(x=>dot(x,54,2,ink)+dot(x,66,2,ink)).join(''));
  const tools = {
    hand: path('M40 62V23C40 6 60 6 60 23V52C61 41 78 40 78 52C81 45 96 48 94 59C102 53 112 62 108 76L103 96Q98 110 87 111H61Q53 111 44 102L14 72C4 61 17 47 29 56Z','#fff9df')
      +path('M55 101H94','none','#ffbb77',7),
    tissue:path('M13 27L90 16Q119 65 99 103L20 107Q34 64 13 27Z',snow)
      +path('M25 35L82 26M32 96L92 93','none',sky,5)+path('M83 26Q75 45 52 65L84 54L92 79','#caeff8','none'),
    magnify:path('M70 70L103 103','none',ink,25)+path('M70 70L103 103','none','#fb9975',15)
      +dot(48,48,39,mint,ink)+dot(48,48,29,'#dbfcff','#5198ab')+path('M29 46Q29 33 45 29','none',snow,8),
    breeze:path('M61 60V107','none',ink,15)+path('M61 60V107','none','#fea559',6)
      +[rose,yellow,mint,sky].map((c,i)=>turn(i*90,path('M60 60L16 17Q78 11 60 60Z',c))).join('')+dot(60,60,10,yellow,ink),
    thermometer:turn(36,path('M50 88C23 112 83 121 70 88V26Q70 9 60 9Q50 9 50 26Z',snow)+rect(39,9,42,61,'#8de0ce',17)
      +rect(47,20,26,24,snow,6)+dot(60,56,5,ink)+path('M60 86V102','none','#f47673',8)),
    diaper, tab, powder:dot(60,70,45,'#ffd7ca',ink)+dot(60,62,46,snow,ink)
      +rect(12,44,96,36,rose,10)+path('M22 52H94','none','#ffdedb')+'<g transform="translate(30 31) scale(.5)">'+heart+'</g>',
    shower:turn(-29,path('M68 38Q88 44 88 65V108','none',ink,27)+path('M68 38Q88 44 88 65V108','none',mint,17)
      +path('M10 50C11 10 77 8 80 50Z',sky)+rect(7,44,76,14,snow)
      +path('M25 68L17 87M45 68V101M63 68L68 86','none','#369ed7',8)),
    dryer:rect(62,50,24,61,'#e86c8c')+rect(67,79,14,9,'#fff7aa',3)
      +path('M29 32L78 13C125 6 126 83 77 73L29 58Z',rose)+rect(10,25,27,40,sky)
      +dot(81,43,19,'#ffaebb',ink)+path('M73 35V51M81 33V53M89 35V51','none',ink,3.5)+path('M47 35L63 28','none',snow),
    lotion:rect(46,14,29,32,'#50c3ac')+rect(27,11,56,13,mint)+rect(23,38,74,72,snow,17)
      +rect(23,57,74,39,mint,5)+'<g transform="translate(34 50) scale(.44)">'+heart+'</g>',
    brush:turn(30,rect(46,34,28,76,rose,12)+rect(27,7,66,71,'#ffc7c6',29)
      +[31,44,57].map(y=>[45,60,75].map(x=>dot(x,y,4,'#ad644c')).join('')).join('')),
    net:path('M64 63L101 107','none',ink,18)+path('M64 63L101 107','none',yellow,9)
      +dot(46,44,38,'#e5fbff',ink)+path('M20 32L58 69M33 20L70 57M20 56L57 19M33 69L70 32','none','#87d3da',4)
      +dot(46,44,32,'none','#fc8b7f'),
    ice:path('M46 32L32 14H88L74 32Q114 46 109 82Q107 107 60 107Q13 107 11 82Q6 49 46 32Z','#95dbf9')
      +rect(34,25,52,13,sky)+[0,60,120].map(a=>`<g transform="rotate(${a} 60 72)">${path('M60 47V97','none',snow,7)}</g>`).join(''),
    ointment:turn(23,path('M28 15H92L80 87H40Z',snow)+rect(25,10,70,15,sky)+rect(41,87,38,23,sky)
      +'<g transform="translate(31 27) scale(.48)">'+flower+'</g>'),
    bow,flower,crown,pink:bandage(rose),blue:bandage(sky),gold:bandage(yellow)
  };
  const marks = {
    drop,cream,sparkle,
    mud:path('M13 65Q-1 47 19 39Q42 43 34 23C45 0 71 21 69 34Q106 9 100 48C137 91 87 75 82 92Q62 118 37 91C-4 99 1 72 13 65Z','#b67b52','#8e593d')
      +path('M37 57Q35 47 52 47','none','#edb680',8)+dot(99,98,7,'#ac704a')+dot(13,16,5,'#ac704a'),
    leaf:path('M15 89Q6 29 104 12Q102 109 15 89Z','#aade71','#517b40')
      +path('M10 103L77 41M38 77V54M49 67H71','none','#548344',6),
    bug:path('M60 50C10 -18 -15 62 52 63C122 57 114 -11 60 50Z','#d0f5fa')
      +path('M30 61L14 46M24 68H9M85 66L108 47M87 74L110 77','none',ink,6)
      +rect(21,43,77,55,'#9f7db5',28)+rect(22,39,77,49,'#dcc4ec',24)+eyes(58)
      +dot(35,66,5,rose)+dot(82,66,5,rose),
    bite:dot(60,60,54,'#fb8c80aa')+dot(60,60,34,'#fb7e75','#cd5151')+dot(50,48,11,'#ffbdaa'),
    dust:path('M19 55C1 28 24 12 40 24C42 6 75 5 79 28C99 12 119 40 103 57C125 73 104 96 90 89C85 114 63 111 55 98C25 117 16 92 23 85C4 84 1 60 19 55Z',yellow)
      +eyes(54)+dot(35,64,6,rose)+dot(85,64,6,rose),
    foam:path('M21 86C-1 80 -1 43 28 45C18 22 44 9 59 30C84 3 110 36 93 53C130 54 113 104 86 93C74 117 53 99 51 93Q20 113 21 86Z','#f7ffff','#589ac2')
      +dot(53,55,15,'#caeffe','#a5ddec')+dot(47,50,6)+dot(104,18,8,sky,'#579fb9'),
    bubble:dot(60,60,50,'#b6eeffe0','#468cb4')+path('M25 52Q28 28 55 24','none',snow,10)
      +path('M59 95Q84 93 93 76','none','#f8cef2',10)+dot(35,35,5),
    closed:tab, open:turn(-30,tab),
    curl:path('M15 90Q3 55 39 40Q57 37 64 15Q83 29 78 42Q91 40 100 29Q123 69 96 90Q65 115 15 90Z','#f5bc72')
      +path('M34 72Q60 62 63 48M60 87Q85 76 89 59','none','#d48152',7)
  };
  const picture = k=>tools[k] || marks[k] ? art(tools[k] || marks[k]) : window.itemArt(k);
  const place = (x,y,s) => `left:${x/3.6}%;top:${y/3.6}%;width:${s/3.6}%;height:${s/3.6}%`;
  const layer = (x,y,size,k,a=0)=>`<span class="cc-pic" style="${place(x,y,size)};transform:translate(-50%,-50%) rotate(${a}deg)">${picture(k)}</span>`;
  const group = (coords,k)=>coords.map(([x,y,s,a])=>layer(x,y,s,k,a)).join('');
  const marksAt = (coords,from='',to='')=>coords.map(([x,y,s,a])=>({x,y,s,a,from,to}));
  const field = (x,y,s,from='',to='')=>[{x,y,s,from,to}];

  const cup = path('M87 49Q123 39 111 69Q106 81 84 80','none',ink,15)+path('M87 49Q123 39 111 69Q106 81 84 80','none',sky,7)
    +path('M10 36H94L87 87Q85 101 72 101H32Q19 101 17 87Z','#def7ff')
    +path('M15 37H89','none','#97cfdd',7);
  tools.cup = cup;
  tools.tea = cup+path('M18 58Q29 53 45 58Q68 63 86 57L82 86Q81 95 70 95H33Q23 95 22 86Z','#ffb34d','none')
    +dot(51,72,17,yellow,'#fffce3')+path('M51 59V85M38 72H65M42 62L61 81M42 81L61 62','none',snow,2.5);
  tools.pot = path('M82 39C122 19 122 78 91 75','none',ink,14)+path('M82 39C122 19 122 78 91 75','none',mint,6)
    +path('M33 26H89L97 88Q98 104 77 104H43Q23 104 26 85L33 49L7 27Z',snow)
    +path('M35 54Q62 44 88 54L93 86Q95 100 77 100H43Q27 100 30 85Z','#ffbd67','none')
    +rect(26,14,69,14,mint)+dot(57,76,17,yellow,'#fffce3')+path('M43 76H71M57 62V90','none',snow,3);
  tools.bin = path('M15 37H105L99 96Q98 108 84 108H36Q22 108 21 96Z','#83d4c6')+rect(8,13,104,35,'#6cb5a4',15)
    +rect(19,23,82,15,'#805545')+eyes(71);
  tools.used = turn(19,path('M24 97Q18 89 23 73Q-6 56 20 37Q22 14 49 19Q69 1 85 27Q122 32 97 59Q120 91 90 96Q76 120 55 99Q35 110 24 97Z','#fff1cd')
    +path('M29 43L46 58L39 84M80 44L68 55L74 78','none','#d7ab80',6));
  tools.scent=rect(42,12,35,29,mint)+rect(26,11,46,15,rose)+rect(15,38,90,72,'#ffd3dd',31)
    +'<g transform="translate(28 42) scale(.53)">'+flower+'</g>';
  const mat = art(rect(43,7,274,346,'#bbf0db',62)+rect(52,16,256,328,'#ffdfcf',57)
    +path('M72 254Q28 199 113 169H247Q333 199 288 254Q266 286 236 245Q180 289 124 245Q94 286 72 254Z','#fff9de')
    +path('M105 229Q85 245 68 217M255 229Q275 245 292 217','none','#dda391')
    +path('M83 270Q119 198 133 189H227Q241 198 277 270L245 315Q193 291 180 297Q167 291 115 315Z',yellow)

    +[100,260].map(x=>dot(x,298,35,snow,ink)+dot(x,304,14,rose)+dot(x-13,286,5,rose)+dot(x,281,5,rose)+dot(x+13,286,5,rose)).join(''),360);
  const lens=art(dot(180,180,173,'#c0f4ec',ink)+dot(180,180,155,'#ffe8cd','#68bbb9')
    +path('M48 167C35 70 325 70 312 167C302 251 221 278 180 243C139 278 58 251 48 167Z','#ee9985')
    +[119,241].map(x=>dot(x,184,51,'#984f50','#bb635a')).join('')
    +path('M97 58Q136 33 171 34','none',snow,10)+dot(80,71,6),360);
  const trails = [
    [126,82,94,-8],[211,77,106,8],[278,98,88,13],
    [292,190,82],[191,229,73],[74,186,79,-12]
  ];
  const wet = [[100,90,42,-6],[195,108,51],[284,96,44,8],[72,190,44],[264,204,43],[145,254,42],[223,305,39]];
  const dirt = [[109,84,72,-20],[226,82,98,18],[76,184,83],[286,184,79,27]];
  const leaves=[[97,65,78,5],[241,89,82,38],[77,180,66,-50]];
  const bites=[[179,90,46],[76,185,42],[283,180,42]];
  const cheeks=[[75,185,65],[285,185,65,16],[180,97,63]];
  const curls = [[100,90,71,-18],[195,92,74],[284,96,70,8]];
  const wipes = [[131,234,53],[176,269,51],[225,235,55]];
  const tabs = [[109,239,64,-9],[251,239,64,9]];
  const cleanDiaper=layer(180,249,184,'diaper');
  const oldDiaper=cleanDiaper+layer(180,255,52,'mud');
  const bath = () => window.propArt('bath');
  const outfit = {bow:layer(252,68,105,'bow',18),flower:layer(264,80,89,'flower'),crown:layer(180,49,119,'crown',-7)};
  const games = {
    cold:()=>[
      ['코를 살펴봐요','magnify',field(183,178,84),'','sniffle'],
      ['먼지를 날려요','breeze',marksAt([[90,163,61],[142,200,68],[227,162,68],[265,202,56]],'dust'),lens,'idle','zoom'],
      ['코를 닦아요','tissue',field(191,188,68),'','sniffle'],
      ['눈물도 쓱쓱','tissue',marksAt([[112,187,43],[248,187,43]],'drop')],
      ['열을 재요','thermometer',field(175,105,84,'','thermometer'),'','idle','check'],
      ['과일차를 따라요','pot',field(180,282,150,'cup','tea')],
      ['한 모금 꿀꺽','tea',field(180,188,78),'','hungry']
    ],
    diaper:()=>[
      ['양쪽을 열어요','hand',marksAt(tabs,'closed','open'),oldDiaper],
      ['기저귀를 벗겨요','hand',field(180,251,168),oldDiaper+group(tabs,'open'),'idle','peel'],
      ['통에 쏙 버려요','diaper',field(294,242,120,'bin')],
      ['물티슈로 쓱쓱','tissue',marksAt(wipes,'mud')],
      ['휴지를 버려요','used',field(294,242,120,'bin')],
      ['보송보송 톡톡','powder',marksAt(wipes,'','foam')],
      ['기저귀를 채워요','diaper',field(180,249,184,'','diaper')],
      ['양쪽을 붙여요','hand',marksAt(tabs,'open','closed'),cleanDiaper]
    ],
    bath:()=>[
      ['나뭇잎을 떼요','hand',marksAt(leaves,'leaf'),bath()+group(dirt,'mud')],
      ['흙을 씻어요','shower',marksAt(dirt,'mud','drop'),bath()],
      ['비누로 문질러요','soap',marksAt(trails,'','foam'),bath()],
      ['거품을 헹궈요','shower',marksAt(trails,'foam'),bath(),'happy'],
      ['오리를 띄워요','duck',field(176,238,106,'','duck'),bath()],
      ['비눗방울 톡톡','hand',marksAt([[65,77,80],[167,51,63],[267,85,101],[301,201,67],[69,199,87]],'bubble'),bath()+layer(176,238,106,'duck'),'happy','float']
    ],
    salon:()=>[
      ['수건으로 톡톡','towel',marksAt(wet.slice(3),'drop'),group(wet.slice(0,3),'drop')],
      ['바람으로 말려요','dryer',marksAt(wet.slice(0,3),'drop','curl')],
      ['크림을 짜요','lotion',marksAt(cheeks,'','cream'),group(curls,'curl')],
      ['살살 펴 발라요','hand',marksAt(cheeks,'cream','sparkle'),group(curls,'curl'),'idle','spread'],
      ['머리를 빗어요','brush',marksAt(curls,'curl')],
      ['예쁘게 꾸며요',['bow','crown','flower'],field(180,72,100),'','idle','style']
    ],
    bugs:()=>[
      ['벌레를 잡아요','net',marksAt([[71,65,79],[184,47,68],[288,85,75],[64,246,77],[290,271,78]],'bug'),group(bites,'bite'),'idle','flying'],
      ['시원하게 톡톡','ice',marksAt(bites,'bite','drop')],
      ['살살 발라요','ointment',marksAt(bites,'drop','cream')],
      ['밴드를 붙여요',['pink','blue','gold'],marksAt(cheeks,'cream','pink'),'','idle','sticker'],
      ['꽃향기 솔솔','scent',marksAt([[56,55,68],[310,100,75],[53,272,80],[290,300,68]],'','flower')]
    ]
  };

  const names = {
    hand:'손가락',tissue:'휴지',magnify:'돋보기',breeze:'바람개비',thermometer:'체온계',
    pot:'과일차',tea:'찻잔',diaper:'기저귀',used:'휴지',powder:'분첩',shower:'샤워기',
    soap:'비누',duck:'오리',towel:'수건',dryer:'드라이어',lotion:'크림',brush:'빗',
    bow:'리본',crown:'왕관',flower:'꽃',net:'잠자리채',ice:'얼음주머니',ointment:'크림',
    blue:'파랑 밴드',pink:'분홍 밴드',gold:'노랑 밴드',scent:'꽃향기'
  };
  // Single taps play the tool itself. During a sweep, contact sounds sit under the moving tool.
  const toolSounds = {
    magnify:'whoosh', breeze:'blow', tissue:'wipe', thermometer:'beep', pot:'pour', tea:'sip',
    diaper:'rustle', powder:'pat', shower:'shower', soap:'bubble', duck:'splash',
    towel:'wipe', dryer:'dryer', lotion:'squeeze', brush:'brush', net:'whoosh',
    ice:'ding', ointment:'squeeze', scent:'blow'
  };
  const motionSounds = {shower:'shower', dryer:'dryer'};
  function cue(tool,goal,mode){
    if(mode==='style')return 'twinkle';
    if(mode==='sticker')return 'snap';
    if(goal.from==='bin')return 'plop';
    if(tool!=='hand')return toolSounds[tool];
    if(goal.from==='closed'||goal.from==='open')return 'velcro';
    if(goal.from==='leaf')return 'rustle';
    if(mode==='peel')return 'paper';
    if(mode==='spread')return 'wipe';
    return 'bubble';
  }
  const effect = (k) => {
    if (k==='shower' || k==='pot') return art(path('M23 2L6 49M40 7L37 61M58 4L69 53','none',k==='pot'?'#feaa37':'#53cffe',7));
    if (k==='dryer'||k==='breeze'||k==='scent') return art(path('M73 29H22Q-3 30 11 52M83 51H41Q15 51 25 71M74 72H54','none',k==='scent'?'#fb839e':snow,7));
    return '';
  };
  const grip = k=>`<span class="cc-grip cc-${k}">${picture(k)}<span>${effect(k)}</span></span>`;
  window.runCare = (id,api)=>{
    const {root,kind} = api;
    const steps=games[id]();
    const host=document.createElement('div');
    host.className='cc';
    host.dataset.id=id;
    host.innerHTML=`<div class="cc-board">
        <div class="cc-mat">${id==='diaper'?mat:''}</div>
        <div class="cc-pet">${window.friendArt(kind)}</div>
        <div class="cc-base"></div><div class="cc-targets"></div>
      </div>
      <div class="cc-dock"><div class="cc-tools"></div><div class="cc-meter"></div></div>
      <div class="cc-float"></div>`;
    root.append(host);
    const $=sel=>host.querySelector(sel);
    const board=$('.cc-board'),pet=$('.cc-pet'),base=$('.cc-base'),targets=$('.cc-targets');
    const toolsEl=$('.cc-tools'),meter=$('.cc-meter'),ghost=$('.cc-float');
    let index=0, busy=false, ended=false, pointer=null, selected='', stickers='';
    let phase, goals, manner, activeTool, customTools, lastTrail=0;
    const timers=new Set();
    const later=(cb,delay)=>{
      const t=setTimeout(()=>{timers.delete(t); if(!ended)cb();},delay);
      timers.add(t);
    };
    let endMotion, idleTimer, lastSound='', lastSoundAt=-Infinity;
    function silence(){
      clearTimeout(idleTimer);
      endMotion?.();
      endMotion=null;
    }
    function movingTool(){
      if(!motionSounds[selected]||!api.loop)return;
      if(!endMotion)endMotion=api.loop(motionSounds[selected],.64);
      clearTimeout(idleTimer);
      idleTimer=setTimeout(silence,220);
    }
    function contact(tool,goal){
      const key=endMotion ? (tool==='shower'?'splash':'rustle') : cue(tool,goal,manner);
      const now=performance.now();
      // A single fast stroke can clear several targets in one frame.
      if(lastSound===key && now-lastSoundAt<(endMotion ? 190 : 105))return;
      lastSound=key;
      lastSoundAt=now;
      if(key==='beep')later(()=>api.play(key,.75),650);
      else api.play(key,endMotion ? .55 : .86);
    }
    function size(){
      const {width:w,height:h}=host.getBoundingClientRect();
      const wide=w>=1.20*h;
      host.classList.toggle('cc-wide',wide);
      const boardSize=wide?Math.min(h*.956,w*.705):Math.min(w*.95,h*.714);
      const toolSize=wide?Math.min(w*.168,h*(customTools?.length>1 ? .253 : .31)):Math.min(h*.178,w*(customTools?.length>1 ? .244 : .303));
      host.style.setProperty('--cc-b',boardSize+'px');
      host.style.setProperty('--cc-t',toolSize+'px');
      host.style.setProperty('--cc-gap',Math.min(h*.047,w*.063)+'px');
    }
    const observer=new ResizeObserver(size);
    observer.observe(host);
    function meterDraw(){
      meter.innerHTML=steps.map((_,i)=>`<span class="${i<index?'cc-done':i===index?'cc-current':''}">${i<=index?art(star):''}</span>`).join('');
      meter.setAttribute('aria-label',`${steps.length}단계 중 ${Math.min(index+1,steps.length)}단계`);
    }
    const first=()=>goals.find(g=>!g.hit);
    function guide(){
      const node=first()?.el;
      if(!node)return;
      node.classList.add('cc-first');
      node.insertAdjacentHTML('beforeend',`<i aria-hidden="true">${art(tools.hand)}</i>`);
    }
    function start(){
      phase=steps[index];
      const [title,options,list,bg='',mood='idle',mode='']=phase;
      host.dataset.step=index;
      host.dataset.mode=manner=mode;
      customTools=Array.isArray(options)?options:[options];
      selected=customTools[0];
      size();
      api.hint(title);
      pet.dataset.mood=mood;
      base.innerHTML=bg+(id==='bugs'?stickers:'');
      targets.replaceChildren();
      goals=list.map((g,i)=>{
        const node=document.createElement('button');
        node.className='cc-target';
        node.style.cssText=place(g.x,g.y,Math.max(65,Math.min(112,g.s)))+`;--cc-delay:${-.82*i}s`;
        if(g.x>265)node.classList.add('cc-left');
        node.setAttribute('aria-label',title+' '+(i+1));
        node.innerHTML=`<span class="cc-detail" style="width:${g.s/Math.max(65,Math.min(112,g.s))*100}%;transform:rotate(${g.a||0}deg)">${g.from?picture(g.from):''}</span>`;
        targets.append(node);
        return {...g,el:node,hit:false};
      });
      toolsEl.innerHTML=customTools.map(k=>`<button class="cc-tool" data-item="${k}" aria-label="${names[k]}">${picture(k)}</button>`).join('');
      meterDraw();
      guide();
      busy=false;
    }
    function burst(x,y,k){
      const p=document.createElement('span');
      p.className='cc-pop';
      p.style.cssText=place(x,y,75);
      p.innerHTML=Array.from({length:4},(_,i)=>`<span style="--cc-x:${[-113,103,-100,117][i]}%;--cc-y:${[-104,-126,84,68][i]}%;animation-delay:${i*28}ms">${picture(i%2?'sparkle':k==='shower'?'drop':k==='scent'?'flower':k==='soap'?'bubble':'sparkle')}</span>`).join('');
      board.append(p);
      later(()=>p.remove(),700);
    }
    function hit(g,k,tapped){
      if(!g||g.hit||busy||ended)return;
      const rect=g.el.getBoundingClientRect(),b=board.getBoundingClientRect();
      const x=(rect.left+rect.width/2-b.left)*360/b.width,y=(rect.top+rect.height/2-b.top)*360/b.height;
      g.hit=true;
      g.el.remove();
      if(tapped){
        const stamp=document.createElement('span');
        stamp.className='cc-stamp';
        stamp.style.cssText=place(x,y,114);
        stamp.innerHTML=grip(k);
        board.append(stamp);
        later(()=>stamp.remove(),530);
      }
      if(manner==='style')base.innerHTML=outfit[k];
      if(manner==='peel')base.classList.add('cc-out');
      if(manner==='check')base.insertAdjacentHTML('beforeend','<span class="cc-reading"><i></i></span>');
      if(manner==='sticker'){
        const piece=layer(g.x,g.y,82,k,g.x>195?36:0);
        stickers+=piece;
        base.insertAdjacentHTML('beforeend',piece);
      }else if(g.to){
        const s=g.to==='thermometer'?116:g.to==='drop'?40:g.to==='curl'?79:g.s;
        base.insertAdjacentHTML('beforeend',layer(g.x,g.y,s,g.to,g.a||0));
      }
      if(k==='tissue' || k==='ice')pet.dataset.mood='idle';
      burst(x,y,k);
      contact(k,g);
      if(first()){
        if(!targets.querySelector('.cc-first'))guide();
        return;
      }
      busy=true;
      if(manner!=='zoom')pet.dataset.mood='happy';
      pet.classList.add('cc-wiggle');
      meter.children[index].className='cc-done';
      stop();
      later(()=>{
        pet.classList.remove('cc-wiggle');
        base.classList.remove('cc-out');
        index++;
        if(index===steps.length)api.finish();
        else start();
      },k==='thermometer'||k==='pot'||manner==='style'?1150:820);
    }
    // Use the swept path as well as the fingertip, so a fast swipe can wash several patches.
    function near(a,b,sweep){
      const dx=b.x-a.x,dy=b.y-a.y,den=dx*dx+dy*dy;
      const hits=[];
      for(const g of goals){
        if(g.hit)continue;
        const r=g.el.getBoundingClientRect();
        const x=r.left+r.width/2-a.x,y=r.top+r.height/2-a.y;
        const t=den?Math.max(0,Math.min(1,(dx*x+dy*y)/den)):0;
        const distance=Math.hypot(x-t*dx,y-t*dy);
        if(distance<=Math.max(32,r.width*(sweep ? .76 : .62)))hits.push({g,distance});
      }
      return hits.sort((a,b)=>a.distance-b.distance);
    }
    function follow(p){
      const r=host.getBoundingClientRect();
      ghost.style.left=p.x-r.left+'px';
      ghost.style.top=p.y-r.top+'px';
      const now=performance.now();
      if(now-lastTrail<50)return;
      const icon={shower:'drop',soap:'bubble',scent:'flower',powder:'foam',towel:'sparkle',tissue:'sparkle'}[selected] || (manner==='spread'?'cream':'');
      if(!icon)return;
      const b=board.getBoundingClientRect();
      const x=(p.x-b.left)*360/b.width,y=(p.y-b.top)*360/b.height;
      if(x<0||x>360||y<0||y>360)return;
      lastTrail=now;
      const trail=document.createElement('span');
      trail.className='cc-trail cc-trail-'+icon;
      trail.style.cssText=place(x+(Math.random()-.5)*26,y+(Math.random()-.5)*14,icon==='cream'?57:31);
      trail.innerHTML=picture(icon);
      board.append(trail);
      later(()=>trail.remove(),460);
    }
    function stop(){
      silence();
      if(pointer && host.hasPointerCapture(pointer.id))host.releasePointerCapture(pointer.id);
      ghost.hidden=true;
      host.classList.remove('cc-drag');
      activeTool?.classList.remove('cc-held');
      activeTool=null;
      pointer=null;
    }
    const pos=e=>({x:e.clientX,y:e.clientY});
    function down(e){
      if(ended||busy||pointer||e.button!==0)return;
      const item=e.target.closest('.cc-tool');
      if(item)selected=item.dataset.item;
      activeTool=item;
      if(item)item.classList.add('cc-held');
      host.setPointerCapture(e.pointerId);
      pointer={id:e.pointerId,start:pos(e),prev:pos(e),dragged:false};
      ghost.innerHTML=grip(selected);
      e.preventDefault();
    }
    function move(e){
      if(!pointer||e.pointerId!==pointer.id)return;
      const p=pos(e),a=pointer.prev;
      if(!pointer.dragged && Math.hypot(pointer.start.x-p.x,pointer.start.y-p.y)<7)return;
      pointer.dragged=true;
      pointer.prev=p;
      host.classList.add('cc-drag');
      ghost.hidden=false;
      follow(p);
      movingTool();
      near(a,p,true).forEach(({g})=>hit(g,selected,false));
    }
    function up(e){
      if(!pointer||e.pointerId!==pointer.id)return;
      const p=pos(e);
      if(!pointer.dragged && Math.hypot(pointer.start.x-p.x,pointer.start.y-p.y)<14){
        hit(activeTool?first():near(p,p,false)[0]?.g,selected,true);
      }else{
        near(pointer.prev,p,true).forEach(({g})=>hit(g,selected,false));
      }
      stop();
    }
    function cancel(e){if(pointer?.id===e.pointerId)stop();}
    function click(e){
      if(e.detail||busy||ended)return;
      const btn=e.target.closest('button');
      if(!btn)return;
      if(btn.dataset.item)hit(first(),btn.dataset.item,true);
      else hit(goals.find(g=>g.el===btn),selected,true);
    }
    const handlers={pointerdown:down,pointermove:move,pointerup:up,pointercancel:cancel,lostpointercapture:cancel,click};
    Object.entries(handlers).forEach(([type,fn])=>host.addEventListener(type,fn));
    ghost.hidden=true;
    start();
    return ()=>{
      ended=true;
      observer.disconnect();
      stop();
      timers.forEach(clearTimeout);
      Object.entries(handlers).forEach(([type,fn])=>host.removeEventListener(type,fn));
      host.remove();
    };
  };
})();
