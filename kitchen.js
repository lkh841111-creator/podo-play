(() => {
'use strict';
// Small, reusable drawings for the worktop, tray and feeding scene.
const ink='#663d34', white='#fffdf1', yellow='#ffdb65', sky='#9fe6f4', pink='#ff8a84', mint='#70d9bf';
const svg=(parts,box='0 0 300 300',cls='')=>`<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="${box}" fill="none" stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${parts}</svg>`;
const path=(d,f='none',s=ink,w=5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const mark=(d,s=white,w=6)=>path(d,'none',s,w);
const fill=(d,f)=>path(d,f,'none');
const rect=(x,y,w,h,r,f,s=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${s}"/>`;
const dot=(x,y,r,f,s='none',ry=r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}" stroke="${s}"/>`;
const group=(a,t='',c='')=>`<g transform="${t}" class="${c}">${a}</g>`;
const put=(a,x,y,s=1,r=0)=>group(a,`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const list=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const star=path('M-5-20Q0-29 5-20L10-11L21-9Q29-7 23 0L15 8L17 19Q19 27 10 23L0 18L-10 23Q-19 27-17 19L-15 8L-23 0Q-29-7-21-9L-10-11Z',yellow,ink,3.5);
const heart=(f=pink)=>path('M0-11C-22-40-48-8 0 23C48-8 22-40 0-11Z',f,ink,3.5);
const face=dot(-14,0,4,ink)+dot(14,0,4,ink)+mark('M-5 4Q0 11 5 4',ink,3)+dot(-23,7,6,'#ffa598','none',3)+dot(23,7,6,'#ffa598','none',3);
const shelf=svg(rect(2,155,286,22,11,'#f8bb7d','#a96748')+rect(25,62,96,92,18,'#fff9e9','#996343')+rect(19,49,108,31,12,pink,'#996343')+put(heart(),73,116,.85)+path('M161 96L174 154H243L255 96Z',mint,'#996343')+path('M208 95Q126 38 147 19Q161 2 197 62Q182 1 211 3Q242 4 219 62Q257 8 276 29Q292 46 208 95','#87c873','#628154')+rect(153,83,111,25,10,'#ffe198','#996343'),'0 0 300 188','kc-shelf');
const hand=svg(path('M23 84L7 55Q3 40 15 43L27 54V16Q28 1 42 8Q46 10 46 34Q54 24 62 34Q74 28 80 40Q94 36 92 57L83 84Z',white)+rect(20,78,66,17,8,'#ff907b'),'0 0 100 100');
const fruit={
 berry:path('M-40-16C-37-43 37-43 40-16Q39 21 8 40Q0 46-8 40Q-39 21-40-16Z','#ff6765')+path('M-25-26Q-43-44-10-36Q0-59 10-36Q45-44 25-26L8-24Q0-5-8-24Z','#92c957',ink,4)+mark('M-23-5v2M0-4v2M23-5v2M-11 12v2M11 12v2M0 27v1','#ffefa4',4),
 kiwi:dot(0,0,43,'#bd8a53',ink)+dot(0,0,37,'#abda62')+dot(0,0,14,'#fff7c2')+list(10,i=>put(dot(0,22,2.5,ink,'none',4),0,0,1,i*36)),
 orange:dot(0,3,42,'#ffae45',ink)+mark('M-29-6Q-27-15-18-21','#ffe3ab',7)+path('M-4-34Q12-58 37-42Q18-20-4-34Z','#94ca63')+mark('M18 11v1M28 5v1M26 18v1','#dd782e',4),
 blue:dot(0,0,32,'#9989da',ink)+dot(-10,-13,6,'#e2d9ff')+put(star.replace(yellow,'#6252a6'),8,6,.53),
 hearts:heart(), stars:star
};
const drinks={berry:'#ff8e99',kiwi:'#b9df6e',orange:'#ffb951'};
const spoon=(f)=>rect(0,-10,135,20,10,pink)+dot(0,0,40,'#c9f0f3',ink,21)+dot(0,-6,33,f,'none',18)+mark('M-20-11Q-16-17-6-17',white,4);
const scoop=path('M-53-13Q-41-57-3-41Q17-49 47-13Z','#fff2c9')+rect(15,-12,95,22,10,'#70cfce')+path('M-54-12H50L40 27Q34 39 25 39H-29Q-42 39-44 25Z','#79dfd0')+mark('M-37 0L-34 15');
const top=path('M-47-7Q-46-27-26-33Q-15-36-15-50C-15-75 15-75 15-50Q15-36 26-33Q46-27 47-7Z','#ffcc85')+mark('M-5-47V-52','#fff6d1',5)+rect(-63,-10,126,36,15,mint)+mark('M-44 2H-25M-10 2H-6');
const knife=path('M13 3L39 29L15 56Q-24 79-86-44Q-92-71-68-59Z','#c7edf5')+mark('M-60-33L-19 1')+path('M-3 11L18-9L90 56Q106 80 80 85Q66 87 53 69Z',pink)+dot(23,17,5,white);
const jug=mark('M50-33Q111-46 90 9Q84 34 34 40',ink,25)+mark('M50-33Q111-46 90 9Q84 34 34 40',mint,15)+path('M-77-65H44Q62-65 62-47L56 34Q53 63 35 63H-36Q-60 63-59 40L-56-42Z','#ecfaff')+fill('M-54-12Q-35-23-8-12Q20-1 57-14L52 37Q50 59 34 59H-37Q-57 59-55 36Z',sky)+mark('M-38-35V26')+mark('M27-38H45M32-16H44M27 6H43M32 28H41',ink,4);
const yoghurt=path('M-67-36L-50 42Q-48 57-35 57H35Q48 57 50 42L67-36Z','#afa1ed')+dot(0,-35,70,white,ink,21)+put(heart('#fff4d7'),0,19)+mark('M-47-38Q-27-47-3-44','#efd6af',4);
const piece=dot(0,0,24,'#fff5bd','#b87844')+list(3,i=>put(dot(0,-8,3,'#da954e'),0,0,1,i*120));
const stick=(baked=true)=>rect(-15,-65,30,130,11,baked?'#ffb85b':'#ffebae')+mark('M-6-52V40','#fff0af',5)+list(4,i=>dot(6,-42+i*27,3,baked?'#d2823c':'#ddb269'));
const power=dot(0,0,45,pink,ink)+dot(0,-4,38,'#ffaea2')+mark('M-14-15A21 21 0 1 0 14-15M0-26V-5',white,8);
const board=rect(7,64,286,200,36,'#d09551')+rect(7,53,286,197,36,'#ffdc97')+rect(22,68,256,167,25,'none','#efae68')+mark('M47 89H111M188 218H249','#fff0c9',5);
const glass=(color,level)=>path('M65 83H235L215 252Q213 271 192 271H108Q87 271 85 252Z','#def8fc')+
 (level?fill(`M${89-17*level} ${251-156*level}q30-8 59 0t${63+34*level} 0L211 251Q209 267 192 267H108Q91 267 89 251Z`,color):'')+rect(59,71,182,25,12,white)+mark('M90 115L100 208')+put(face,150,186,1.5);
const bottle=(amount,level,cap,mixed)=>path('M99 69H201V99Q227 110 227 141V248Q227 276 201 276H99Q73 276 73 248V141Q73 110 99 99Z','#e8faff')+
 (level?fill(`M77 ${252-level*123}q32-10 73 0t73 0V248Q223 272 201 272H99Q77 272 77 248Z`,mixed?'#fff3c7':'#a3e6f8'):'')+
 (amount&&!mixed?fill(`M77 245Q140 ${246-amount*48} 223 245Q223 272 201 272H99Q77 272 77 245`,'#ffe09a'):'')+
 mark('M93 142V221M93 240V246')+mark('M187 132H211M199 155H211M187 178H211M199 201H211M187 225H211',ink,4)+put(star,137,181,1.22)+
 (cap?put(top,150,75):rect(90,64,120,21,9,'#bce8eb'));
const blender=(f,water,level)=>mark('M213 75Q282 71 258 135L212 158',ink,27)+mark('M213 75Q282 71 258 135L212 158',mint,17)+path('M51 58H224L207 204H94L76 86Z','#ddfaff')+
 (water?fill(`M${91-level*6} ${170-water*58}q25-7 62 0t56 0L204 201H97Z`,level?drinks[f]:sky):'')+
 (level<1&&f?list(3,i=>put(fruit[f],115+i*35,i===1?141:174,.51-level*.36,i*63)):'')+
 mark('M99 89L109 145')+path('M93 205H207Q229 205 231 257Q233 277 213 277H87Q67 277 69 257Q71 205 93 205Z',pink)+put(power,150,240,.64)+
 (water>=1?rect(48,36,183,32,15,mint)+rect(115,18,63,20,10,yellow):'');
const bowl=(f,y,swirl,toppings)=>path('M19 152C24 322 276 322 281 152Z',mint)+dot(150,152,131,white,ink,79)+dot(150,153,119,y?'#fff3e2':'#f4d9b7','none',66)+
 (f?list(5,i=>put(fruit[f],[87,129,168,206,155][i],[163,128,175,135,111][i],(.6-y*.17-swirl*.19),65*i)):'')+
 (swirl?mark('M96 146C130 97 242 131 214 165C187 201 107 171 136 150Q144 141 168 153',drinks[f],5+swirl*10):'')+
 toppings.map((t,i)=>put(fruit[t],[101,153,210][i],[136,176,133][i],.78,i*10)).join('')+put(face,150,248,1.5)+mark('M51 201Q59 217 75 228');
const jar=(amount,level)=>rect(49,69,202,202,43,'#ddf7f7')+rect(45,55,210,33,13,mint)+
 (level?rect(57,238-110*level,186,24+110*level,23,'#ffe37d','none'):'')+
 list(amount,i=>put(piece,[93,141,197,126,169][i],[235,222,231,178,167][i],1-level*.95,i*30))+mark('M71 119V190M71 210v8')+put(face,150,120,1.35);
const oven=level=>rect(8,52,284,214,32,pink)+rect(23,67,254,137,20,'#78494a')+rect(34,77,232,113,14,level?'#ed904e':'#a86e54','none')+list(4,i=>put(stick(i<Math.round(level*4)),69+i*54,135,.78))+mark('M39 185H260','#ffddd2',9)+rect(35,224,128,20,10,white)+rect(36,225,Math.max(9,126*level),18,10,mint,'none')+put(power,229,235,.51)+
 (level?group(mark('M87 42q10-9 0-20M147 42q10-9 0-20M207 42q10-9 0-20','#d28056',6),'','kc-steam'):'');
const bibs=['#ffdb67','#ff8b90','#8fcbff'];
const bib=i=>window.propArt('bib').replaceAll('#ffdb67',bibs[i]).replaceAll('#ffb94c',['#ffb94c','#ec717c','#76a2ef'][i]).replace('#ff9080',['#ff9080','#fff5ad','#fbf3b2'][i]);
fruit.carrot=path('M-28-20Q-27-37-1-35Q34-34 27-12L6 39Q0 48-6 40Z','#ff9749')+path('M-3-30Q-30-52-6-47Q2-63 9-48Q30-53 10-29Z','#88ce66',ink,4)+mark('M-20-9H-5M5 6H17M-11 17H0','#cf6b3a',4);
fruit.leaf=path('M0 37C-50 26-42-14-28-13C-36-48 7-54 16-27C45-36 55 20 0 37Z','#75c680')+mark('M0 45L4-26M2 14L23-6M3 0L-16-11','#daef8e',5);
const banana=n=>!n?path('M105 245C188 134 125 71 111 42L104 22Q120 14 137 16L145 34C234 85 239 210 114 256Z','#ffdc52')+fill('M140 235Q213 172 174 60Q258 180 140 235Z','#ffb842')+path('M105 235L83 253L98 268L121 249Z','#99613c')+mark('M105 22L137 15',ink,9)+mark('M142 62Q166 91 164 131','#fff4b0',10)+dot(164,148,5,'#fff4b0'):
 path('M95 245C71 228 177 167 121 65Q112 44 129 36Q159 22 178 47C229 111 208 233 116 250Q104 252 95 245Z','#fff3b7')+mark('M162 60Q204 134 150 206','#f7d68b',9)+
 (n<3?path('M95 245Q141 211 152 159Q192 142 211 114Q217 225 116 252Z','#ffc441')+path('M110 243L87 257L98 269L119 250Z','#99552d'):'')+
 (n<2?path('M152 163Q158 93 117 47L112 18L141 16L143 34Q205 71 209 127Q184 161 152 163Z',yellow):path('M152 159Q99 150 67 207Q43 234 26 210Q48 107 152 159Z',yellow))+
 (n<3?path('M176 165Q243 172 244 228Q247 249 272 234Q269 123 176 165Z','#ffca4b'):'');
const cut=(n,dough)=>board+(dough?list(n,i=>put(stick(false),69+i*54,151,1.19))+rect(51+n*54,74,198-n*54,154,15,'#ffebae')+list(4,i=>dot(230,99+i*33,4,'#ddb269'))+mark(`M${63+n*54} 91v101`,white,5):
 (n<4?rect(32,115,215-n*54,69,30,'#fff5ba')+dot(217-n*54,149,27,'#fff9ca','#ce934e',33)+put(piece,217-n*54,149,.92):'')+list(n===4?5:n,i=>put(piece,250-i*50,140+(i%2)*30,1,-24)))+
 (n<(dough?3:4)?mark(dough?`M${96+54*n} 80v144`:`M${204-52*n} 92v118`,'#ae6b43',4).replace('<path','<path stroke-dasharray="6 12"'):'');
const fruits=['berry','kiwi','orange'];
const apple=path('M0-29C-46-54-55 11-29 35Q-15 48 0 41Q20 48 31 33C50 13 47-53 0-29Z','#ff7666')+
 mark('M0-26Q2-45-8-50',ink,6)+path('M0-34Q2-56 26-52Q26-30 0-34Z','#9fd95a',ink,3)+mark('M-29-1Q-28-15-20-17',white,6);
const breeze=mark('M-51-20H34Q54-20 54-38Q54-55 34-49M-67 0H52M-45 20H18Q40 20 40 39Q40 58 20 50','#5ab7d4',12);
const washing=p=>dot(150,198,132,'#7bd7ee',ink,69)+dot(150,182,132,'#cef6ff',ink,65)+put(apple,148,139,2.04,8)+
 list(6,i=>put(dot(0,0,9,'#b0efff','#66b3cc')+dot(-3,-3,3,white),[61,78,42,245,214,255][i],[128,82,175,154,78,99][i],i%2?1.44:1.06))+
 list(6-Math.round(6*p),i=>dot([192,121,109,134,191,174][i],[156,172,119,195,112,183][i],8+(i%3)*3,'#c06945'))+
 (p===1?put(star,214,83,.86)+put(star,88,152,.5):'');
const grate=p=>rect(28,163,245,106,38,'#9bdacb')+rect(55,47,190,181,21,'#dff4fe')+
 list(20,i=>mark(`M${77+i%5*33} ${81+Math.floor(i/5)*32}q10-13 19 0`,'#749aa6',6))+
 put(apple,131+23*Math.cos(p*10),95+p*69,1.54-p*.84,p*23)+
 list(Math.ceil(p*16),i=>dot(64+(i%8)*25,242-Math.floor(i/8)*13,14,'#ffe4a0','none',11));
const rice=(p,heat=0)=>mark('M14 151H286',ink,28)+mark('M14 151H286',pink,18)+
 path('M41 120H259L250 226Q247 263 213 263H87Q53 263 50 226Z','#ff9387')+
 dot(150,126,109,'#fff4da',ink,58)+dot(150,130,99,p?'#ffe5aa':'#fffcf0','none',47)+
 list(14,i=>put(dot(0,0,6,i%2?'#ffd375':'#fffaf1','none',3.6),84+i%7*21,118+27*Math.floor(i/7),1.36,i*31))+
 (p?mark('M90 131C90 95 213 93 214 129S120 161 129 126Q132 115 168 124','#f6b758',9*p):'')+
 put(face,150,217,1.6)+mark('M64 179L67 214')+list(heat,i=>put(group(mark('M0 0Q-10-10 0-22T0-42','#b47654',6),'','kc-steam'),100+i*50,68));
const names={berry:'딸기',kiwi:'키위',orange:'귤',carrot:'당근',leaf:'시금치',blue:'블루베리',stars:'별',hearts:'하트',0:'노란 턱받이',1:'분홍 턱받이',2:'파란 턱받이'};
const steps={
 porridge:[['wash','사과를 씻어요',3,'rub'],['grate','사과를 갈아요',4,'rub'],['rice','쌀죽을 저어요',4,'rub'],['cool','후후 식혀요',3]],
 milk:[['powder','분유 두 스푼',2],['water','물을 따라요',3,'hold'],['cap','꼭지를 쏙',1],['shake','흔들어 줘요',4,'rub']],
 banana:[['peel','아래로 쓱쓱',3,'rub'],['slice','바나나 썰기',4,'rub'],['drop','병에 쏙쏙',3],['mash','꾹꾹 으깨요',4,'rub']],
 sticks:[['cut','반죽을 잘라요',3,'rub'],['load','오븐에 넣어요',1],['bake','꾹 눌러 구워요',4,'hold']],
 juice:[['fruit','과일을 골라요',1,fruits],['veggie','채소도 쏙',1,['carrot','leaf']],['water','물을 따라요',3,'hold'],['mix','꾹 눌러 갈아요',4,'hold'],['pour','컵에 쪼르르',3,'hold']],
 yogurt:[['fruit','과일을 골라요',1,fruits],['yog','요거트 넣기',1],['stir','빙글빙글 섞어요',4,'rub'],['transfer','그릇에 담아요',1],['top','예쁘게 꾸며요',3,['stars','hearts','blue']]]
};
const dish=(f,toppings)=>bowl(f,1,1,toppings).replace(mint,'#ffb3b2').replace(put(face,150,248,1.5),list(3,i=>put(heart('#ffffcf'),106+i*44,i===1?249:242,.52)));
window.runKitchen=(id,api)=>{
 const {root,kind}=api;
 const bites=id==='sticks'?4:3;
 const plan=[...steps[id],['bib','턱받이 골라요',1,['0','1','2']],['feed','아~ 한 입!',bites]];
 const kc=document.createElement('div');
 kc.className='kc';kc.dataset.id=id;
 kc.innerHTML=shelf+shelf+'<div class="kc-stage"><button class="kc-main"></button></div><div class="kc-rack"></div>';
 root.append(kc);
 const main=kc.querySelector('.kc-main'), rack=kc.querySelector('.kc-rack');
 const toppings=[], timers=new Set();
 let step=0,n=0,f='',veg='',bibIndex=0,locked=false,pointer=null,disposed=false;
 let action,title,total,mode;
 const juiceColor=()=>veg==='leaf'?'#9bd977':veg==='carrot'?'#ffac60':drinks[f];
 const scene=()=>{
  const p=n/total;
  switch(action){
   case 'wash':return washing(p);
   case 'grate':return grate(p);
   case 'rice':return rice(p,Math.ceil(3*p))+(n?'':put(apple,151,128,.7));
   case 'cool':return rice(1,3-n);
   case 'powder':return bottle(n,0);
   case 'water':return id==='milk'?bottle(2,p):blender(f,p,0)+put(fruit[veg],145,125,.73,35);
   case 'cap':return bottle(2,1,n);
   case 'shake':return bottle(2,1,true,p===1).replace('#a3e6f8',['#a3e6f8','#cce8e2','#ebf4d7','#fff4d2'][n]);
   case 'peel':return banana(n);
   case 'slice':return cut(n,false);
   case 'drop':return jar([0,2,4,5][n],0);
   case 'mash':return jar(5,p);
   case 'cut':return cut(n,true);
   case 'load':return n?oven(0):rect(17,62,266,191,30,'#8189ad')+rect(28,75,244,162,23,'#fff9da')+list(4,i=>put(stick(false),72+52*i,155,1.05));
   case 'bake':return oven(p);
   case 'fruit':return id==='juice'?blender(f,0,0):bowl(f,0,0,[]);
   case 'veggie':return blender(f,0,0)+(veg?put(fruit[veg],145,125,.73,35):'');
   case 'mix':return blender(f,1,p).replace(drinks[f],juiceColor())+(p<1?put(fruit[veg],145,126,.74*(1-p),30+180*p):'');
   case 'pour':return glass(juiceColor(),p);
   case 'yog':return bowl(f,p,0,[]);
   case 'stir':return bowl(f,1,p,[]);
   case 'transfer':return n?dish(f,[]):bowl('',0,0,[]).replace(mint,'#ffb3b2');
   case 'top':return dish(f,toppings);
  }
 };
 const food=left=>{
  if(id==='milk')return bottle(0,left,true,true);
  if(id==='juice')return glass(juiceColor(),left);
  if(id==='sticks')return dot(150,154,143,white,ink,99)+dot(150,154,122,'#f9ddb1','none',80)+list(Math.round(left*4),i=>put(stick(),78+48*i,150,1.04,15));
  if(id==='banana')return jar(0,left);
  if(id==='porridge')return left?bowl('',1,0,[]).replace('#fff3e2','#ffedae')+list(Math.round(left*12),i=>dot(85+(i%4)*39,130+Math.floor(i/4)*26,10,i%2?white:'#fdb95a','none',6)):bowl('',0,0,[]);
  return left?dish(f,toppings.slice(0,Math.round(left*3))):bowl('',0,0,[]).replace(mint,'#ffb3b2');
 };
 const tool=key=>{
  if(action==='bib')return bib(+key).replace('0 0 360 360','96 206 168 155');
  if(action==='feed')return svg(food(1-n/bites));
  if(action==='shake')return svg(scene());
  if(action==='wash')return svg(put(jug,134,150,1.42,-20));
  if(action==='grate')return svg(put(apple,150,155,2.52));
  if(action==='rice')return svg(put(spoon('#ffdc95'),79,196,1.54,-38));
  if(action==='cool')return svg(put(breeze,158,147,1.78));
  if(action==='transfer')return svg(bowl(f,1,1,[]));
  if(action==='pour')return svg(blender(f,1,1).replace(drinks[f],juiceColor()));
  const art={powder:put(scoop,112,151,1.54,-22),water:put(jug,139,154,1.43),cap:put(top,150,193,2),peel:banana(0),
   slice:put(knife,150,130,1.4),cut:put(knife,150,130,1.4),drop:list(3,i=>put(piece,106+58*i,i===1?110:175,1.72)),mash:put(spoon('#fff1b4'),86,198,1.67,-39),
   load:oven(0),bake:put(power,150,150,2.55),mix:put(power,150,150,2.55),yog:put(yoghurt,150,150,1.8),stir:put(spoon('#ffeed6'),89,198,1.65,-39)};
  return svg(art[action]||put(fruit[key],150,150,action==='top'?4:2.72));
 };
 const effect=key=>{
  if(action==='powder')return group(put(scoop,149,47,.9,-17),'','kc-pour')+group(list(8,i=>dot(135+i%3*12,74+i*9,5,'#ffe49d')),'','kc-fall');
  if(action==='water'||action==='pour'||action==='yog'||action==='transfer'){
   const color=action==='water'?sky:action==='pour'?juiceColor():'#fff2df';
   return group(mark('M182 42Q146 45 145 138',color,16)+put(action==='yog'?yoghurt:jug.replace(sky,color),224,32,.69,-39),'','kc-pour');
  }
  if(action==='cut'||action==='slice')return group(put(knife,action==='cut'?90+54*(n-1):194-52*(n-1),128,.95,43),'','kc-chop');
  if(action==='wash')return group(list(9,i=>dot(82+i%3*69,57+i*13,7,sky,'#5eb1e3',10)),'','kc-fall');
  if(action==='cool')return group(put(breeze,150,87,1.06),'','kc-wind');
  if(action==='stir'||action==='rice')return group(put(spoon('#fcf4dc'),154,action==='rice'?123:163,.93,-44),'','kc-swirl');
  if(action==='mash')return group(put(spoon(yellow),138,185,1,-58),'','kc-chop');
  if(action==='drop'||fruit[key])return group(put(fruit[key]||piece,151,105,1),'','kc-fall');
  return '';
 };
 const mouthful=()=>{
  if(id==='milk')return put(bottle(0,1,true,true),122,242,.53,-67);
  if(id==='juice')return put(glass(juiceColor(),1),52,129,.57,-14);
  if(id==='sticks')return put(stick(),183,197,.8,-47);
  return put(spoon(id==='yogurt'?'#ffe6d5':'#ffde75'),154,168,.95,25)+(id==='yogurt'?put(fruit[toppings[3-n]],154,154,.37):'');
 };
 function resize(){
  const w=kc.clientWidth,h=kc.clientHeight,wide=w/h>1.12;
  kc.toggleAttribute('data-wide',wide);
  const size=wide?Math.min(.51*w,.87*h):Math.min(.91*w,.628*h);
  const q=wide?Math.min(w*.151,h*.394):Math.min(w*.274,h*.258);
  kc.style.setProperty('--k',size+'px');
  kc.style.setProperty('--q',(Array.isArray(mode)?q:Math.min(wide?.25*w:.66*w,wide?.48*h:.267*h))+'px');
 }
 function draw(key){
  const active=key!==undefined,feeder=action==='bib'||action==='feed';
  if(feeder){
   const happy=active&&action==='feed';
   main.innerHTML=`<span class="kc-body${happy?' kc-chew':''}" data-mood="${happy?'happy':action==='bib'?'idle':'hungry'}"><span>${window.friendArt(kind)}</span><span>${action==='feed'||n?bib(bibIndex):''}</span></span>`+
    (happy?'<span class="kc-eat">'+svg(mouthful())+'</span><span class="kc-heart">'+svg(put(heart(),252,72,1.2,12)+put(heart(),74,90,.85,-19))+'</span>':'');
  }else{
   const cls=active?({mix:'kc-vibrate',grate:'kc-vibrate',shake:'kc-rock',mash:'kc-squish',peel:'kc-rock',bake:'kc-vibrate'}[action]||''):'';
   main.innerHTML='<span class="'+cls+'">'+svg(scene()+(active?effect(key):''))+'</span>';
  }
  if(total>1)main.insertAdjacentHTML('beforeend','<span class="kc-counter" style="display:flex;inset:auto 0 -5%">'+list(total,i=>'<i class="'+(i<n?'is-on':'')+'"></i>')+'</span>');
  kc.dataset.count=n;
 }
 function start(){
  [action,title,total,mode]=plan[step];
  n=0;locked=false;
  Object.assign(kc.dataset,{step:action,lock:'0',amount:total});
  api.hint(title);main.setAttribute('aria-label',title);
  resize();draw();
  rack.innerHTML=(Array.isArray(mode)?mode:['one']).map((k,i)=>`<button class="kc-pick" data-key="${k}" aria-label="${names[k]||title}">${tool(k)}${i?'':'<span>'+hand+'</span>'}</button>`).join('');
 }
 function later(ms,cb){
  const t=setTimeout(()=>{timers.delete(t);if(!disposed)cb()},ms);
  timers.add(t);
 }
 // A held button advances every 360 ms. Keep a single stream alive between
 // advances, including the last short pour or spin after a quick tap.
 let stopFlow=null,flowSerial=0;
 function endFlow(){
  ++flowSerial;
  if(stopFlow){stopFlow();stopFlow=null}
 }
 function flow(name,volume,tail){
  if(!api.loop){api.play(name,volume);return}
  const ticket=++flowSerial;
  if(!stopFlow)stopFlow=api.loop(name,volume);
  later(tail,()=>{if(flowSerial===ticket)endFlow()});
 }
 // Offset one-shot sounds to the frame where the object makes contact.
 const cues={
  wash:['splash',55,.8],grate:['grate',0,.75],rice:['stir',0,.78],cool:['blow',0,.78],
  powder:['sprinkle',85,.85],cap:['snap',0,.82],shake:['shake',0,.8],
  peel:['peel',0,.86],slice:['chop',115,.84],cut:['chop',115,.84],
  drop:['plop',155,.84],mash:['squeeze',105,.82],load:['click',0,.87],
  fruit:['plop',140,.83],veggie:['plop',140,.83],stir:['stir',0,.84],
  yog:['plop',115,.83],transfer:['plop',115,.83],top:['twinkle',145,.74],
  bib:['rustle',0,.86],
  feed:[({milk:'drink',juice:'drink',sticks:'crunch'})[id]||'munch',295,.92]
 };
 let lastCue=-Infinity;
 function soundAction(done){
  if(action==='water'||action==='pour')return flow('pour',.81,445);
  if(action==='mix')return flow('blend',.72,410);
  if(action==='bake'){
   if(!pointer?.ovenStarted){
    api.play('click',.76);
    if(pointer)pointer.ovenStarted=true;
   }
   if(done)later(280,()=>api.play('ding',.88));
   return;
  }
  if(action==='rice')flow('boil',.5,470);
  const [name,delay,level]=cues[action],frame=n,which=step;
  const strike=()=>{
   // A fast swipe may pass through several steps in a single animation.
   const now=performance.now();
   if(step!==which||frame!==n||(mode==='rub'&&now-lastCue<145))return;
   lastCue=now;
   api.play(name,level);
  };
  if(delay)later(delay,strike);else strike();
 }
 function release(){
  if(!pointer)return;
  const p=pointer; pointer=null;
  p.ghost?.remove();p.node.classList.remove('kc-grab');
  if(kc.hasPointerCapture(p.id))kc.releasePointerCapture(p.id);
 }
 function hit(key){
  if(locked||disposed)return;
  if(action==='fruit')f=key;
  if(action==='veggie')veg=key;
  if(action==='top')toppings.push(key);
  if(action==='bib')bibIndex=+key;
  n++;draw(key);
  if(action==='feed')rack.querySelector('button').innerHTML=tool('one')+(n<bites?'<span>'+hand+'</span>':'');
  const done=n===total;
  soundAction(done);
  if(done||action==='feed'){
   locked=true;kc.dataset.lock=1;release();
   later(action==='feed'?840:done&&['shake','bake','pour','top','mash'].includes(action)?960:570,()=>{
    if(!done){locked=false;kc.dataset.lock=0;draw();return}
    if(++step===plan.length){api.hint('잘 먹었어요!');api.finish()}
    else start();
   });
  }
 }
 function down(e){
  const node=e.target.closest('button');
  if(!node||locked||pointer||e.button!==0)return;
  const key=node.dataset.key||(Array.isArray(mode)?mode[n%mode.length]:'one');
  pointer={node,id:e.pointerId,key,x:e.clientX,y:e.clientY,distance:0,used:false};
  kc.setPointerCapture(e.pointerId);
  node.classList.add('kc-grab');
  if(mode==='hold'){
   const p=pointer;
   const press=()=>{if(pointer!==p)return;p.used=true;hit(key);if(pointer===p)later(360,press)};
   press();
  }
 }
 function move(e){
  const p=pointer;
  if(!p||e.pointerId!==p.id||mode==='hold')return;
  const box=kc.getBoundingClientRect(), span=Math.min(box.width,box.height);
  p.distance+=Math.hypot(p.x-e.clientX,p.y-e.clientY);
  p.x=e.clientX;p.y=e.clientY;
  if(p.distance>7&&!p.ghost&&!['peel','shake'].includes(action)){
   p.ghost=document.createElement('div');p.ghost.className='kc-ghost';
   p.ghost.innerHTML=action==='feed'&&['banana','yogurt','sticks','porridge'].includes(id)?svg(id==='sticks'?put(stick(),150,150,1.7,-43):put(spoon(id==='yogurt'?'#ffede1':yellow),69,122,1.55,22)):tool(p.key);
   kc.append(p.ghost);
  }
  if(p.ghost){
   p.ghost.style.left=(p.x-box.x)+'px';p.ghost.style.top=(p.y-box.y)+'px';
  }
  if(mode==='rub'&&p.distance>span*.19){
   p.distance=0;p.used=true;hit(p.key);
  }
 }
 function up(e){
  if(!pointer||pointer.id!==e.pointerId)return;
  const p=pointer;release();if(!p.used)hit(p.key);
 }
 kc.addEventListener('pointerdown',down);kc.addEventListener('pointermove',move);
 kc.addEventListener('pointerup',up);kc.addEventListener('pointercancel',()=>{endFlow();release()});
 kc.addEventListener('lostpointercapture',e=>{if(pointer?.id===e.pointerId)release()});
 kc.addEventListener('click',e=>{if(e.detail===0&&e.target.closest('button'))hit(e.target.closest('button').dataset.key||(Array.isArray(mode)?mode[0]:'one'))});
 const observer=new ResizeObserver(resize);observer.observe(kc);
 start();
 return ()=>{disposed=true;endFlow();release();observer.disconnect();timers.forEach(clearTimeout);timers.clear();kc.remove()};
};
})();
