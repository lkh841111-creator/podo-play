(() => {
'use strict';
const PI=Math.PI, TAU=PI*2, {sin,cos,min,max,abs,hypot}=Math;
const clamp=(v,a,b)=>max(a,min(b,v));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t);
const other=['cat','pup','bunny'];
const rules={
 fish:[4,'물고기를 톡!','낚싯줄 던지기'],
 forest:[5,'별 쪽으로 톡!','기차 선로 바꾸기'],
 pool:[5,'과일을 모아 봐!','과일과 친구에게 가기'],
 candy:[5,'톡! 뛰어 봐!','젤리까지 점프'],
 hide:[3,'친구에게 물방울!','수풀 살펴보기'],
 sky:[5,'풍선을 톡톡!','풍선으로 날아가기']
};
const paths=new Map();
const ink='#633c34', cream='#fffceb', green='#267451';
const badge='<svg viewBox="0 0 32 32" stroke-width="2" stroke-linejoin="round"><path d="M13 5q3-6 6 0l2.5 5 6 1q6 1 2 5l-5 5 1 6q1 5-4 3L16 27l-6 3q-5 2-4-3l1-6-5-5q-4-4 2-5l6-1Z"/></svg>';
const clock='<svg viewBox="0 0 32 32" stroke="#674235" stroke-width="2.6" stroke-linecap="round"><circle cx="16" cy="16" r="13" fill="#8de2d7"/><circle cx="16" cy="16" r="10" fill="#fffef1" stroke="none"/><path fill="none" d="M16 8v9l5 2"/></svg>';
const sprites={};
function prepare(){
 if(sprites.cat)return;
 for(const animal of other){
   for(const happy of [false,true]){
     const image=new Image();
     image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(friendArt(animal)
       .replace('<svg ','<svg width="420" height="420" data-mood="'+(happy?'happy':'idle')+'" '));
     sprites[animal+(happy?'Joy':'')]=image;
   }
 }
}
window.runExplore=function(id,api){
 const {root,kind,play,finish,hint}=api;
 const [total,instruction,label]=rules[id];
 const timed=api.timed===true;
 const companions=other.filter(k=>k!==kind);
 prepare();
 const board=document.createElement('div');
 board.className='xp-board';board.dataset.activity=id;board.dataset.count=0;
 board.innerHTML='<canvas aria-hidden="true"></canvas><button class="xp-goal" aria-label="'+label+'"></button><div class="xp-hud"><div role="status" class="xp-meter" aria-label="별 0개">'+badge.repeat(total)+'</div><div class="xp-clock">'+clock+'<span>0:00</span></div></div>';
 root.appendChild(board);
 const canvas=board.firstChild,ctx=canvas.getContext('2d',{alpha:false});
 const goal=board.querySelector('.xp-goal'),meter=board.querySelector('.xp-meter'),time=board.querySelector('.xp-clock span');
 const tally=document.createElement('span');
 let score=0,elapsed=0,roundAt=Infinity;
 if(timed){
   board.dataset.timed='true';
   time.textContent='1:00';tally.className='xp-tally';tally.textContent='0';
   meter.append(tally);
 }
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let w=430,h=430,px=1,scale=1,t=0,dt=0,last=0,count=0,done=false,disposed=false,frameId=0,lastTouch=-5;
 let guide=null,pointer=null,stopAt=Infinity,happyTo=0,action=null;
 const particles=[];
 // Keep drag events, rows of collectibles and repeated taps from layering sounds.
 const sounded=new Map();
 function cue(name,volume=1,interval=.16){
   if(disposed||done||document.hidden||t-(sounded.get(name)??-10)<interval)return;
   sounded.set(name,t);
   play(name,volume);
 }
 const prize={fish:'star',forest:'star',pool:'ding',candy:'candy',hide:'splash',sky:'twinkle'}[id];
 let stopWheels=null;
 function wheels(moving){
   if(moving&&!document.hidden&&!done&&!disposed){
     if(!stopWheels&&api.loop)stopWheels=api.loop('train',.52);
   }else if(stopWheels){
     stopWheels();stopWheels=null;
   }
 }
 hint(instruction);
 function resize(){
   const width=board.clientWidth,height=board.clientHeight;
   if(!width||!height)return;
   scale=min(width,height)/430;w=width/scale;h=height/scale;
   px=min(2,window.devicePixelRatio||1,2100/max(width,height));
   canvas.width=Math.round(width*px);canvas.height=Math.round(height*px);
   ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
   ctx.lineCap='round';ctx.lineJoin='round';
 }
 // Drawing helpers use a 430-unit short edge. Gameplay coordinates survive a rotation.
 function place(x,y,s,draw,angle=0,sy=s){
   ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(s,sy);draw();ctx.restore();
 }
 function paint(fill,stroke,weight,path){
   if(fill){ctx.fillStyle=fill;path?ctx.fill(path):ctx.fill()}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=weight;path?ctx.stroke(path):ctx.stroke()}
 }
 function shape(d,fill,stroke,weight=3){
   if(!paths.has(d))paths.set(d,new Path2D(d));
   paint(fill,stroke,weight,paths.get(d));
 }
 function oval(x,y,rx,ry,color,stroke,width=3,angle=0){
   ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,TAU);paint(color,stroke,width);
 }
 function dot(x,y,r,color,stroke,width){oval(x,y,r,r,color,stroke,width)}
 function rect(x,y,a,b,color){ctx.fillStyle=color;ctx.fillRect(x,y,a,b)}
 function box(x,y,a,b,r,color,stroke,width=3){
   r=min(r,b/2,a/2);ctx.beginPath();ctx.moveTo(x+r,y);
   ctx.arcTo(x+a,y,x+a,y+b,r);ctx.arcTo(x+a,y+b,x,y+b,r);
   ctx.arcTo(x,y+b,x,y,r);ctx.arcTo(x,y,x+a,y,r);ctx.closePath();paint(color,stroke,width);
 }
 function line(x,y,X,Y,color,width=3){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);paint(null,color,width);
 }
 function curve(x,y,cx,cy,X,Y,color,width=3){
   ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(cx,cy,X,Y);paint(null,color,width);
 }
 function gradient(y,Y,...colors){
   const g=ctx.createLinearGradient(0,y,0,Y);colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g;
 }
 function friend(key,x,y,size,rot=0,happy=t<happyTo){
   const pic=sprites[key+(happy?'Joy':'')];
   if(pic?.naturalWidth)place(x,y,1,()=>ctx.drawImage(pic,-size/2,-size/2,size,size),rot);
 }
 function smile(x,y,r){
   dot(x-r,y,2.7,ink);dot(x+r,y,2.7,ink);curve(x-4,y+4,x,y+10,x+4,y+4,ink,2.3);
   oval(x-r-4,y+5,4,2,'#ff9094');oval(x+r+4,y+5,4,2,'#ff9094');
 }
 function star(x,y,size,angle=0){
   place(x,y,size/60,()=>{
     shape('M-5-24Q0-34 5-24L11-13 24-11Q34-9 27-1L17 8 19 21Q21 31 11 26L0 20-11 26Q-21 31-19 21L-17 8-27-1Q-34-9-24-11L-11-13Z','#ffda31','#aa6020',3);
     shape('M-22-6L-9-8Q-7-8-3-18',null,'#fff7b5',4);
     smile(0,1,8);
   },angle);
 }
 function flash(x,y,r,color='#fffdea'){
   place(x,y,r/10,()=>shape('M0-13Q1-1 10 0Q1 1 0 13Q-1 1-10 0Q-1-1 0-13Z',color));
 }
 function burst(x,y,color='#fff5a2'){
   for(let i=0;i<(calm?4:10);i++)particles.push({x:x/w,y:y/h,t,angle:i*2.4,color:i%2?color:'#fffefa',radius:40+11*(i%4)});
 }
 function win(x,y){
   if(count>=total)return;
   burst(x,y);happyTo=t+.84;
   meter.children[count++].classList.add('xp-earned');
   score++;board.dataset.count=score;
   meter.setAttribute('aria-label','별 '+score+'개');
   if(count===total)wheels(false);
   cue(prize,.86);
   if(timed){
     tally.textContent=score;
     if(count===total){roundAt=t+.55;goal.disabled=true}
     return;
   }
   // The shared completion overlay supplies the final success sound.
   if(count===total){hint('참 잘했어!');stopAt=t+1.15;goal.disabled=true}
 }
 function marker(x,y,r=36){guide={x,y,r}}
 function cues(){
   for(let i=particles.length-1;i>=0;i--){
     const a=particles[i],age=(t-a.t)/.86;
     if(age>=1){particles.splice(i,1);continue}
     const s=Math.sqrt(age)*a.radius;
     flash(a.x*w+cos(a.angle)*s,a.y*h+sin(a.angle)*s-age*30,13*(1-age),a.color);
   }
   if(!guide||count===total)return;
   const {x,y,r}=guide;
   goal.style.left=x*scale+'px';goal.style.top=y*scale+'px';
   goal.style.width=goal.style.height=(2*r*scale)+'px';
   if(t-lastTouch<2.6||t<.45)return;
   const side=x>w-r-60?-1:1,down=y>h-r-42?-1:1;
   const offset=calm?0:6*sin(t*4);
   oval(x,y,r+offset/2,r+offset/2,null,'#fffef4c0',3);
   place(x+side*(r*.75+offset),y+down*(r*.8+offset),side*.83,()=>{
     shape('M-5 21L-21 4Q-27-4-18-6Q-15-6-9 0L-12-22Q-13-32-4-31Q0-31 1-24L3-10Q8-16 14-9Q21-13 24-6Q34-8 34 3L30 21Z','#fffdf2',ink,3);
     box(-6,18,37,10,4,'#ff976f',ink,3);
   },side*down*(-.24),.83*down);
 }
 function cloud(x,y,s,dark=false){
   place(x,y,s,()=>{
     shape('M-54 15C-76 12-76-20-48-21C-37-60 16-57 23-24C44-34 55-21 55-12C82-11 76 17 54 17Z',dark?'#8885c3':'#fffef3',dark?'#555588':null,4);
     shape('M-69-2Q-55 12-34 5Q-18 17 2 6Q20 16 38 5Q63 9 71 0Q69 16 51 16L-49 16Q-65 16-69-2',dark?'#6e6aa7':'#d6f3f6');
     if(dark){smile(0,-9,15);for(let i=-1;i<=1;i++)line(i*23,26,i*23-5,36,'#4f9cd5',6)}
   });
 }
 function sky(color='#81dbfe',end='#fffbd0',height=h){
   rect(0,0,w,height,gradient(0,height,color,end));
   const x=w*.76,y=height*.39;
   place(x,y,.88,()=>{
     for(let i=0;i<10;i++){const a=i*TAU/10;line(41*cos(a),41*sin(a),49*cos(a),49*sin(a),'#ffbb4d',6)}
     dot(0,0,33,'#ffdb4e','#ffac49',3);smile(0,-1,10);
   });
   for(let i=0;i<w/300+1;i++){
     const cx=(i*295+110-t*(calm?2:10)+100+w*1000)%(w+220)-100;
     cloud(cx,height*(.36+.21*(i%2)),.45+.2*(i%3));
   }
 }
 function flower(x,y,s,c='#fffada'){
   place(x,y,s,()=>{
     for(let i=0;i<5;i++)dot(7*sin(i*TAU/5),-7*cos(i*TAU/5),5,c);
     dot(0,0,5,'#ffb83b');
   });
 }
 function woods(edge,scroll=0){
   sky('#7edbfa','#efffd3',edge);
   for(let j=0;j<2;j++){
     for(let i=-1;i<w/195+2;i++){
       const x=i*195+(j?115:0)-(scroll*(j?.35:.15))%195;
       oval(x,edge+11,145,(j?45:77)+18*cos(i*5),j?'#83cd72':'#b4e9a4');
     }
   }
   for(let i=-1;i<w/235+2;i++){
     const x=i*235+37-scroll%235;
     place(x,edge-3,min(1.5,edge/205)*(.84+.09*sin(i)),()=>{
       shape('M-17 6Q-6-48-13-99H15Q8-36 22 6Z','#dc9655','#a06139',3);
       line(-2,-10,-4,-50,'#bb7841',4);
       shape('M-9-73C-34-50-79-68-69-97Q-90-131-47-149C-39-188 28-192 42-155Q75-151 67-116C89-80 45-44 13-70Z','#55b97b','#338f66',4);
       shape('M-67-104Q-48-81-24-98Q-4-74 22-101Q45-74 68-116C70-150 42-151 42-154C30-189-39-188-46-149Q-80-138-67-104','#7ad97e');
       oval(-20,-156,18,8,'#acf292',null,0,-.5);
       dot(-35,-118,8,'#ff8172');dot(28,-135,8,'#ff8172');dot(35,-90,7,'#ff8172');
     });
   }
   rect(0,edge,w,h-edge,gradient(edge,h,'#c9ed80','#77d087'));
   for(let i=0;i<w/110+2;i++){
     const x=i*110-scroll*1.55%110;
     flower(x,edge+13,.72,i%2?'#fffdee':'#ff91a5');
     line(x+40,edge+12,x+36,edge+7,'#67bb65',3);line(x+40,edge+12,x+45,edge+5,'#67bb65',3);
   }
 }

 function waterRipples(y){
   for(let i=0;i<28;i++){
     const X=((i*129.2+t*11)%(w+90))-50,Y=y+(h-y)*((i*.627)%1);
     line(X,Y,X+14+10*sin(i),Y,'#ffffff77',3);
     if(i%3===0)line(X+17,Y+8,X+37,Y+8,'#ffffff55',3);
   }
 }
 function drawFish(x,y,i,facing,sz=1){
   const col=['#ff9154','#ba97f9','#ff799a','#ffe066'][i],shade=['#ee5d40','#8476dd','#ef4f7d','#ffab28'][i];
   place(x,y,sz*facing,()=>{
     place(-25,0,1,()=>shape('M6 0Q-24-32-24-13Q-19 0-24 13Q-26 32 6 0',shade,ink,3),sin(10*t)*.22);
     shape('M-16-14Q-10-35 8-22L14-11Z',shade,ink,3);
     oval(3,0,32,22,col,ink,3);
     shape('M-9-19Q-19 0-10 19M3-20Q-5 0 4 20',null,cream,6);
     shape('M-8 4Q-24-6-21 7Q-17 16-8 9',shade,ink,2);
     dot(18,-3,8,'#fff');dot(19,-3,4.8,ink);dot(20,-5,1.8,'white');
     curve(22,7,27,11,31,6,ink,2);oval(12,6,5,3,'#ff8080');
   },sin(4*t+i)*.08,sz);
 }
 const fish=[0,1,2,3].map(i=>({i,phase:i*2.1,gone:false}));
 let cast=null;
 function pond(){
   const edge=.305*h,s=min(1.17,h/570),dock=w*.32,tipX=dock+99*s,tipY=edge-85*s;
   sky('#8fe1ff','#fff5d4',edge);
   for(let i=0;i<w/155+2;i++)oval(i*155,edge-20,110,38+18*sin(i),'#83d998');
   rect(0,edge-24,w,25,'#c5ec84');
   rect(0,edge,w,h,gradient(edge,h,'#65efdc','#42cbee','#4a94dd'));
   line(0,edge,w,edge,'#fffbdf',6);waterRipples(edge+12);
   for(let i=0;i<3;i++){
     const x=w-20-i*31;
     curve(x,edge,x-4,edge-30,x-9,edge-46,green,5);
     line(x-10,edge-56,x-9,edge-43,'#ac5f37',9);
     oval(x+4,edge-14,6,20,'#51bb72',null,0,.41);
   }
   for(const [x,y] of [[w-32,edge+25],[27,h-29],[w-43,h-34]]){
     oval(x,y+5,40,13,'#27878d');oval(x,y,40,13,'#87d96d','#40a869',2);
     for(let j=-1;j<=1;j++)oval(x+12*j,y-9,7,14,'#ffc1de','#e37aa2',1.6,j*.7);
     dot(x,y-6,6,'#ffdb66');
   }
   const len=dock+49*s;
   box(len-24,edge-5,13,39,5,'#af633b','#803f2a',2);
   for(let j=0;j<2;j++)box(-14,edge-11+j*14,len+14,14,5,'#f9b464','#975332',2.5);
   for(let j=0;j<4;j++)line(len*.23*j,edge-6,len*.23*j+17,edge-6,'#ffe6a4',3);
   friend(kind,dock-18*s,edge-63*s+2*sin(t*2),134*s);
   const rodY=tipY-(cast?sin(clamp((t-cast.at)/.86,0,1)*PI)*15:0);
   curve(dock+2,edge-19*s,dock+56*s,tipY-55*s,tipX,rodY,ink,7);
   curve(dock+2,edge-19*s,dock+56*s,tipY-55*s,tipX,rodY,'#ffca6c',3);
   dot(dock+18*s,edge-51*s,10,'#ff8266',ink,3);
   const size=min(1.2,h/490);
   for(const f of fish){
     if(f.gone)continue;
     const a=f.phase+t*.69;
     f.x=w*.5+(w*.5-67)*sin(a);f.y=h*(.404+f.i*.156)+5*sin(2*a);
     f.facing=cos(a)>0?1:-1;
     if(!cast&&!guide)marker(f.x,f.y,44);
     if(cast?.f===f&&t-cast.at>=.35)continue;
     drawFish(f.x,f.y,f.i,f.facing,size);
     for(let j=0;j<2;j++){
       const p=(t+j*.5)%1;
       dot(f.x+34*f.facing*size,f.y-p*31,p*4,'#ffffff44','#ffffffb0',1);
     }
   }
   let x=tipX+9*sin(t*2),y=edge+31+4*sin(t*3),reel;
   if(cast){
     const age=t-cast.at,f=cast.f,tx=f?.x??cast.x*w,ty=f?.y??cast.y*h;
     const a=age<.35?smooth(age/.35):1-smooth(min(1,(age-.35)/.55));
     x=mix(x,tx,a);y=mix(y,ty,a)-sin(a*PI)*40;
     if(age>=.35&&!cast.wet){cast.wet=true;cue('splash',.73)}
     if(age>=.50&&!cast.winding){cast.winding=true;cue('reel',.65)}
     if(age>.35&&f)reel=f;
     if(age>.91){
       if(f){f.gone=true;win(x,y)}else burst(x,y,'#8affff');
       cast=null;
     }
   }
   curve(tipX,rodY,(x+tipX)/2+12,(rodY+y)/2,x,y,'#356677',3);
   curve(tipX,rodY,(x+tipX)/2+12,(rodY+y)/2,x,y,'white',1.5);
   dot(x,y,10,'#ff5d56',ink,2);line(x-7,y+2,x+7,y+2,'#fff',5);
   if(reel)drawFish(x,y+14,reel.i,reel.facing,size);
   action=(X,Y)=>{
     if(cast)return;
     const dist=f=>hypot(f.x-X,f.y-Y);
     const f=fish.filter(f=>!f.gone).sort((a,b)=>dist(a)-dist(b))[0];
     cast={at:t,x:X/w,y:Y/h,f:f&&(dist(f)<max(67,42/scale)||abs(Y-f.y)<h*.072)?f:null};
     cue('whoosh',.73);
   };
 }
 let rail=1,track=1,distance=.76,scroll=0,lastStar=-5,bump=0;
 const routes=[0,1,0,0,1];
 function spider(x,y){
   place(x,y,.86,()=>{
     for(const side of [-1,1])for(let i=0;i<3;i++){
       curve(side*12,-6+7*i,side*42,-23+i*9,side*(44-i*3),-3+i*10+sin(t*8)*3,'#624787',4);
     }
     oval(0,0,28,24,'#896dc2','#513978',3);oval(-7,-15,9,4,'#baa7f5');
     for(const a of [-10,10]){dot(a,-2,8,'white');dot(a-1,-2,4,'#47304e')}
     curve(-5,9,0,13,5,9,'#423052',2.3);
   },sin(t*3)*.06);
 }
 function locomotive(x,y,s){
   place(x,y,s,()=>{
     for(let i=0;i<3;i++){
       const u=(t*.86+i*.333)%1;
       dot(47-u*44,-64-u*55,5+u*12,'#fffdf2a1');
     }
     friend(kind,-22,-66+2*sin(t*8),97);
     box(35,-72,20,50,4,'#ee7857',ink);box(30,-77,31,13,5,'#ffd057',ink);
     box(-5,-52,70,44,14,'#46c7c8',ink);
     line(23,-47,23,-23,'#ffe89f',6);line(3,-41,13,-41,'#b0fcf6',4);
     box(-66,-49,75,36,8,'#ff8266',ink);
     box(-73,-28,152,15,7,'#ffcc5f',ink);
     dot(65,-37,10,'#fff198',ink);
     star(-27,-38,29);
     for(const a of [-48,-7,42]){
       dot(a,-8,17,'#536389',ink,3);
       place(a,-8,1,()=>{line(0,-12,0,12,'#bdd4f2',3);line(-12,0,12,0,'#bdd4f2',3)},scroll/17);
       dot(a,-8,7,'#ffed8e',ink,2);
     }
   },sin(t*8)*.012);
 }
 function forest(){
   const y=i=>h*(.57+i*.31),s=min(1.15,h/560),x=w*.212;
   const target=routes[count],right=rail===target;
   track=mix(track,rail,1-Math.exp(-dt*9));
   const stop=.212+128*s/w,waiting=distance<=stop+.002&&!right;
   wheels(!waiting&&count<total);
   if(!waiting){
     const travel=dt*(right?.275:.168);
     scroll+=w*travel;distance-=travel;
   }
   woods(.35*h,scroll*.53);
   for(let i=-1;i<2+w/123;i++){
     const X=i*123-scroll%123,Y=h*(i%2?.695:.96);
     oval(X+7,Y,10,4,'#55b872',null,1,-.5);
     oval(X-7,Y,10,4,'#55b872',null,1,.5);
     flower(X,Y-7,.76,i%3?'#fff8b5':'#ffb6ba');
     line(X+51,Y+12,X+55,Y+6,'#5dbc70',3);
     line(X+51,Y+12,X+46,Y+8,'#5dbc70',3);
   }
   for(let j=0;j<2;j++){
     const base=y(j);
     line(0,base,w,base,'#bf94504d',42);
     for(let i=-1;i<w/38+2;i++)box(i*38-scroll%38,base-17,14,34,4,'#c58858','#976244',2);
     for(const k of [-9,9]){line(0,base+k,w,base+k,'#795e55',7);line(0,base+k-1,w,base+k-1,'#e1dad4',3)}
   }
   if(count<total){
     const xx=distance*w,yy=y(target)-34*s;
     if(!right||distance>stop+.02)marker(xx,yy,39);
     line(xx,y(1-target)-97*s,xx,y(1-target)-39*s,'#fffbedcf',2);
     spider(xx,y(1-target)-40*s+sin(t*3)*6);
     dot(xx,yy,36+sin(t*4)*3,'#fffec869');star(xx,yy,60,sin(t*4)*.16);
     if(waiting){
       if(!bump){cue('whistle',.62,2);bump=t}
       const dir=target===1?1:-1;
       place(x,h*.69+6*sin(t*5),dir,()=>shape('M-10-22H10V2H25L0 27-25 2H-10Z','#fff8c2','#93612e',3));
     }
     if(right&&distance<=.212+44*s/w){
       win(xx,yy);lastStar=t;bump=0;distance=.93;
     }
   }
   locomotive(x,y(track)-5*(t-lastStar<.6?sin((t-lastStar)*PI/.6):0),s);
   action=(X,Y)=>{
     const next=Y<h*.655?0:1;
     const chosen=abs(X-x)<64*s&&abs(Y-y(track)+30*s)<53*s?1-rail:next;
     if(chosen!==rail){bump=0;cue('snap',.7);rail=chosen}
     else cue('pat',.54,.55);
   };
 }

 let px0=.5,py0=.64,aimX=.5,aimY=.64,lock=null,speed=0,motion=0;
 function glide(radius){
   const length=hypot((aimX-px0)*w,(aimY-py0)*h);
   const delta=min(1,dt*max(310,hypot(w,h)*.72)/max(.1,length));
   px0=clamp(mix(px0,aimX,delta),radius/w,1-radius/w);
   py0=clamp(mix(py0,aimY,delta),max(.13,radius/h),1-radius/h);
   motion=mix(motion,clamp((aimX-px0)*7,-1,1),dt*9);
   speed=mix(speed,min(1,length/40),dt*9);
 }
 function fruit(x,y,i){
   place(x,y,1,()=>{
     if(i%3===0){
       shape('M0-17C-28-31-36-3-20 18Q-13 28 0 23Q13 28 20 18C36-3 28-31 0-17Z','#fa6763',ink);
       line(0,-16,4,-28,ink,4);oval(11,-26,10,5,'#7ed962',green,2,-.5);
       curve(-17,1,-18,-7,-11,-10,'#ffcbc3',4);
     }else if(i%3===1){
       dot(0,0,25,'#ffae34','#984d24',3);
       oval(-9,-11,8,4,'#ffe48a',null,0,-.6);oval(-7,-25,11,6,'#6acc69',green,2,.3);
       dot(15,10,2,'#db7526');dot(10,15,2,'#db7526');
     }else{
       shape('M0 26Q-26 14-25-10C-23-26 23-26 25-10Q26 14 0 26Z','#ff6683',ink);
       shape('M0-19Q-16-32-22-17L-10-14-18-6Q-5-6 0-12Q9-5 18-6L12-14 21-19Q7-30 0-19Z','#72ce76',green,2);
       for(const a of [-14,0,14])dot(a,1,2,'#fff3aa');
       dot(6,13,2,'#fff3aa');dot(-6,13,2,'#fff3aa');
     }
   },sin(i+t*2)*.12);
 }
 function floatie(a,x,y,s,c,lean=0,joy=false){
   place(x,y,s,()=>{
     oval(0,19,55,23,'#187f9f55');oval(0,15,53,20,null,'#fffefa99',4);
     oval(0,3,49,22,c,ink,3);friend(a,0,-20,89,lean,joy);
     shape('M-48 0Q0 32 48 0C58 37-58 37-48 0Z',c,ink,3);
     shape('M-39 12Q-26 19-16 19M22 17L30 15',null,'#fff7ce',5);
   });
 }
 const fruitPlaces=[[.25,.33],[.54,.25],[.75,.43],[.77,.76],[.24,.81]];
 const goodies=fruitPlaces.map(([u,v],i)=>({u,v,i}));
 const buoys=[{u:.23,v:.53,type:'magnet'},{u:.78,v:.61,type:'big'}];
 const pals=[{u:.82,v:.24},{u:.15,v:.72}];
 let attract=0,big=0;
 function pool(){
   rect(0,0,w,h,'#ffcf8c');
   for(let x=0;x<w;x+=53)line(x,0,x,h,'#fff1bc',3);
   box(9,11,w-18,h-18,42,'#269fbf','#166885',3);
   box(9,6,w-18,h-21,42,'#ecfffb','#267da1',3);
   box(20,17,w-40,h-43,32,gradient(0,h,'#90f4f2','#50cfed'),'#26b8d1',4);
   ctx.save();ctx.clip();
   for(let x=34;x<w;x+=64)line(x,0,x,h,'#ffffff33',2);
   for(let y=30;y<h;y+=64)line(0,y,w,y,'#ffffff33',2);
   dot(w*.5,h*.54,98,null,'#ffffff52',5);waterRipples(0);ctx.restore();
   for(const f of goodies){
     f.x=f.u*w+sin(t*.66+f.i)*15;f.y=f.v*h+cos(t+f.i)*9;
   }
   if(lock&&!lock.gone){aimX=lock.x/w;aimY=lock.y/h}
   glide(69);
   const x=px0*w,y=py0*h,large=big>t;
   for(const b of buoys){
     if(b.gone)continue;
     b.x=b.u*w;b.y=b.v*h+5*sin(t*2);
     place(b.x,b.y,1,()=>{
       dot(0,0,29,'#fffded','#f0a735',3);
       if(b.type==='magnet'){
         shape('M-13-15V3C-13 21 13 21 13 3V-15',null,ink,13);
         shape('M-13-15V3C-13 21 13 21 13 3V-15',null,'#ff647c',9);
         line(-13,-15,-13,-10,'#7be7ff',9);line(13,-15,13,-10,'#7be7ff',9);
       }else{
         shape('M-17 0L-7-13V-5H5V-13L17 0 5 13V5H-7V13Z','#61c890','#327753',2);
       }
     },-.45);
     if(hypot(b.x-x,b.y-y)<53){
       b.gone=true;if(b.type==='big')big=t+6;else attract=t+6;
       burst(x,y);cue(b.type==='big'?'boing':'twinkle',.8);lock=null;
     }
   }
   if(t<attract||large){
     dot(x,y,large?87:116,'#fffebb43','#fffde4',3);
     for(let k=0;k<5;k++)flash(x+cos(k*1.26+t)*88,y+sin(k*1.26+t)*88,8);
   }
   for(const f of goodies){
     if(f.gone)continue;
     const d=hypot(x-f.x,y-f.y);
     if(t<attract&&d<185){f.u=mix(f.u,px0,dt*3.6);f.v=mix(f.v,py0,dt*3.6)}
     if(d<(large?86:54)){f.gone=true;if(lock===f)lock=null;win(f.x,f.y);continue}
     oval(f.x,f.y+13,25,11,'#1ab2cd77');fruit(f.x,f.y,f.i);
     if(!guide&&!lock)marker(f.x,f.y,33);
   }
   for(let i=0;i<pals.length;i++){
     const a=pals[i],X=w*(.5+.31*cos(t*.73+PI*i)),Y=h*(.55-.25*cos(t*.95+PI*i));
     a.u=mix(a.u,X/w,dt*1.6);a.v=mix(a.v,Y/h,dt*1.6);
     const vx=a.u*w-x,vy=a.v*h-y,d=max(1,hypot(vx,vy));
     if(d<(large?113:87)){
       a.u=clamp(a.u+vx/d*dt*165/w,52/w,1-52/w);a.v=clamp(a.v+vy/d*dt*165/h,75/h,1-54/h);
       if(!a.met||a.met<t-1.3){
         a.met=t;burst(a.u*w,a.v*h,'#7fffff');
         if(count<total&&lastTouch>0&&t-lastTouch<3)cue('horn',.54,1.5);
       }
     }
     floatie(companions[i],a.u*w,a.v*h,.86,i?'#b79ce8':'#84da84',sin(t*2+i)*.09,t-a.met<.8);
   }
   if(speed>.2)for(let i=0;i<5;i++){
     const k=(t*2+i/5)%1;
     dot(x-motion*k*55+16*sin(i*5),y+18+k*19,7*(1-k),'#ffffff88');
   }
   floatie(kind,x,y+sin(t*4)*2,large?1.49:1.13,'#ff955b',motion*.18,t<happyTo);
   action=(X,Y)=>{
     if(hypot(X-x,Y-y)>54)cue('bubble',.61,.85);
     aimX=X/w;aimY=Y/h;
     lock=[...goodies,...buoys].filter(a=>!a.gone).sort((a,b)=>hypot(a.x-X,a.y-Y)-hypot(b.x-X,b.y-Y))[0];
     if(lock&&hypot(lock.x-X,lock.y-Y)>53)lock=null;
   };
 }
 let jump=-9,jumpScale=1,run=.8,jellyAt=0,jumpStart=.8;
 const heights=[.58,.45,.56,.4,.5];
 function candy(){
   const base=.8*h,heroX=w*.218,s=min(1.4,h/470),goalY=heights[count]??.5;
   const a=clamp((t-jump)/1.22,0,1),wave=4*a*(1-a),onGround=a>=1;
   if(onGround&&t-dt<jump+1.22&&count<total)cue('pat',.57);
   const waiting=run<=.218+70*s/w&&onGround;
   if(!waiting)scroll+=dt*w*.23;
   rect(0,0,w,h,gradient(0,h,'#ffd1d7','#ffefc6','#fff6da'));
   for(let i=0;i<w/94+3;i++){
     const x=i*94-scroll*.22%94,y=h*(.16+.12*(i%2));
     if(i%3===0)cloud(x,y,.56);
     else {
       place(x,y,.77,()=>{
         shape('M0 0L-28-13V13ZM0 0L28-13V13Z','#ffb5ba','#d57b89',2);
         dot(0,0,15,'#fffad7','#d48b61',2);
         shape('M-12-6Q-3-2-4 12M0-13Q10-6 9 10',null,'#ff9da7',5);
       },.38*sin(t+i));
     }
     flash(x+45,y-13,9);
   }
   const cx=w*.66,cy=h*.58;
   for(let i=0;i<5;i++){
     ctx.beginPath();ctx.arc(cx,cy,158-i*14,PI,TAU);paint(null,['#ff9d99','#ffc169','#fff598','#83dccc','#a2baf2'][i],15);
   }
   cloud(cx-140,cy,.65);cloud(cx+140,cy,.62);
   for(let i=0;i<w/140+3;i++){
     const x=i*140-scroll*.4%140,y=h*(.71+.045*sin(i*4));
     oval(x,y+42,121,79,i%2?'#a3e3ca':'#a1d8ed');
     oval(x+3,y-22,42,13,'#fffdf1');
   }
   for(let i=0;i<w/232+2;i++){
     const x=i*232+30-scroll*.78%232,y=base-97-30*sin(i);
     line(x,y,x,base,'#c77472',12);line(x,y,x,base,'#fffaf1',7);
     dot(x,y,36,'#ff9bb1','#d07390',3);
     place(x,y,1,()=>shape('M0 0C-3-13 16-13 16 1S-7 25-20 6S-9-32 10-29Q23-27 29-16',null,'#fff7de',8),scroll/210);
   }
   rect(0,base,w,h-base,'#ffca72');
   for(let i=0;i<w/47+5;i++){
     const x=i*47-scroll%47;
     line(x,base,x-110,base+110,'#f8a654',4);line(x-110,base,x,base+110,'#f8a654',4);
   }
   for(let i=0;i<w/52+2;i++){
     const x=i*52-scroll%52;
     box(x-4,base-6,58,32+12*sin(i*4),15,'#ff88a3','#bd5874',3);
   }
   line(0,base,w,base,'#ff88a3',23);line(0,base-7,w,base-7,'#fff4da',9);
   const hy=base-53*s-(base-53*s-h*jumpScale)*wave;
   if(count<total){
     if(!onGround&&count===jellyAt)run=mix(jumpStart,.218,min(1,a*2));
     else if(!waiting&&onGround)run-=dt*.225;
     const x=w*run,y=goalY*h+sin(t*3)*4;
     if(onGround){
       marker(x,y,39);
       for(let i=1;i<=5;i++){
         const u=i/6;
         dot(mix(heroX,x,u),mix(hy,y,u)-sin(u*PI)*31,4,'#fffdf1','#e4a271',1);
       }
     }
     place(x,y,1+.05*sin(t*4),()=>{
       shape('M-29 10L-25-10C-22-34 22-34 25-10L29 10Q30 24 12 21Q0 27-12 21Q-30 24-29 10Z',['#ff6b9c','#a692f7','#78e090','#ff9c49','#e673ba'][count],ink);
       curve(-18,-7,-17,-15,-9,-17,'#fff5eb',5);smile(0,1,9);
     });
     if(a>=.41&&a<.9&&jellyAt===count)win(x,y),run=.93;
   }
   oval(heroX,base-4,49*s*(1-wave*.35),8,'#b95c514c');
   if(onGround&&!waiting){
     for(const side of [-1,1])oval(heroX+side*(25+sin(t*10)*14)*s,base-6*s,17*s,8*s,'#ff9276',ink,2,side*.22);
   }
   friend(kind,heroX,hy-(waiting?0:abs(sin(t*9))*9),113*s,sin(t*10)*.09,t<happyTo||!onGround);
   action=()=>{
     if(!onGround)return;
     jump=t;jumpStart=run;jumpScale=goalY;jellyAt=count;cue('boing',.85);
   };
 }

 const bushes=Array.from({length:6},(_,n)=>({n}));
 let shot=null,peek=-1,nextPeek=.1,old=-1;
 function shrub(x,y,s,k){
   place(x,y,s,()=>{
     oval(0,6,61,11,'#2d79384a');
     shape('M-57 6C-72-5-64-33-42-31C-43-54-9-62 4-42C17-59 42-54 45-32C65-35 72-5 58 6Z','#49b66d',green,3);
     shape('M-60-11Q-57-28-40-26Q-34-56-2-38Q-31-42-32-18Q-45-23-60-11M6-40Q25-56 39-31Q21-41 6-25Z','#86e082');
     shape('M-36-4Q-39-19-22-12Q-22-31-4-17Q-17-17-17-5Z','#2c9e64');
     flower(-39,-23,.74,k%2?'#ffb4bc':'#fff5d2');flower(30,-11,.58,k%2?'#fff8d1':'#fac9f1');
     oval(46,-20,7,3,'#95e887',null,0,-.61);
   });
 }
 function bubble(x,y,r){
   dot(x,y,r,'#79e7ffd6','#137eab',2);
   oval(x-r*.32,y-r*.46,.34*r,.16*r,'#fff',null,0,-.6);oval(x+r*.5,y+r*.4,r*.13,r*.12,'#fff');
 }
 function hide(){
   const s=min(1.36,w/455,h/550),home=h-53*s;
   woods(h*.27);
   rect(0,h*.78,w,h*.22,'#ffd688');line(0,h*.78,w,h*.78,'#fffac8',8);
   if(t>=nextPeek&&!shot&&count<total){
     const choices=bushes.filter(b=>!b.done&&b.n!==peek&&b.n!==old);
     old=peek;peek=choices[Math.floor(Math.random()*choices.length)].n;
     cue('rustle',.6);
     nextPeek=t+4.4;
   }
   for(const b of bushes){
     const row=Math.floor(b.n/3),x=w*(.176+.324*(b.n%3)),y=h*(.48+.26*row);
     const rise=clamp((t-(nextPeek-4.4))/.38,0,1);
     const shown=peek===b.n&&!b.done;
     b.x=x;b.y=y-64*s;
     if(shown||b.done){
       const key=b.kind||companions[count%2];
       const head=b.done?y-47*s:y-55*s*smooth(rise)+sin(t*4)*4;
       ctx.save();ctx.beginPath();ctx.rect(x-60*s,y-123*s,120*s,115*s);ctx.clip();
       friend(key,x,head,100*s,sin(t*2+b.n)*.09,b.done);ctx.restore();
       if(shown&&!shot)marker(x,b.y,44*s);
     }
     shrub(x+(t-b.shake<.42?sin(t*37)*6:0),y,s,b.n);
     if(b.done)star(x,y-13*s,31*s);
   }
   const startX=w*.5+37*s;
   oval(w*.5,home+27*s,62*s,12*s,'#e8a662');
   friend(kind,w*.5-13*s,home-10*s,106*s);
   place(startX,home,1,()=>{
     box(-22,-23,44,35,12,'#ff986d',ink);
     oval(0,-17,22,12,'#ffd651',ink);oval(0,-17,14,8,'#3ca8cf',ink,2);
     bubble(-5,-22+3*sin(t*3),8);
   });
   if(shot){
     const a=clamp((t-shot.t)/.48,0,1);
     for(let j=0;j<4;j++){
       const u=max(0,a-j*.1);
       bubble(mix(startX,shot.x*w,u),mix(home,shot.y*h,u)-51*sin(u*PI),19-j*5);
     }
     if(a===1){
       const b=bushes[peek];
       if(b&&shot.hit){
         b.done=true;b.kind=companions[count%2];win(b.x,b.y);old=peek;peek=-1;nextPeek=t+.36;
       }else{
         burst(shot.x*w,shot.y*h,'#94f5ff');cue('plop',.7);
         for(const b of bushes)if(hypot(b.x-shot.x*w,b.y-shot.y*h)<105)b.shake=t;
       }
       shot=null;
     }
   }
   action=(X,Y)=>{
     if(shot)return;
     const b=bushes[peek];
     const hit=!!b&&abs(X-b.x)<max(64*s,38/scale)&&abs(Y-b.y)<max(74*s,42/scale);
     shot={x:hit?b.x/w:X/w,y:hit?b.y/h:Y/h,t,hit};cue('bubble',.76);
   };
 }
 const gifts=[[.21,.27],[.8,.36],[.19,.63],[.77,.76],[.5,.25]].map(([u,v],i)=>({u,v,i}));
 let puff=0,avoid=0;
 function balloon(x,y,c,s=1){
   place(x,y,s,()=>{
     curve(0,29,sin(t*4)*15,39,0,53,'#8c654f',2.5);
     shape('M-6 32L0 17 6 32Z',c,ink,2);
     shape('M0 27C-39 10-34-37 0-37S39 10 0 27Z',c,ink);
     shape('M-18-8Q-18-20-7-24',null,'#fffbef',5);
     oval(14,5,5,11,'#ffffff40',null,1,.56);
   });
 }
 function present(x,y){
   place(x,y,1,()=>{
     shape('M0-12Q-35-9-19-25Q-9-34 0-12Q16-36 22-21Q27-8 0-12Z','#ff9487',ink,2.5);
     box(-23,-13,46,38,5,'#ffdb5c',ink);box(-27,-17,54,13,4,'#ffb043',ink);
     box(-6,-16,12,40,2,'#ff6c75','#a84848',1.5);
   },.12*sin(t*5));
   for(let i=0;i<4;i++)flash(x+cos(i*1.57+t)*37,y+sin(i*1.57+t)*36,6+sin(i+t*4)*3);
 }
 function flight(){
   sky('#75c5fc','#f9e0f6');
   for(let i=0;i<5;i++){
     ctx.beginPath();ctx.arc(w*.52,h*.92,245-i*14,PI,TAU);paint(null,['#ffb0b8','#ffcb92','#ffeaac','#a8f4db','#99dafc'][i],15);
   }
   for(let i=0;i<w/125+2;i++){
     cloud(i*125-t*12%125,h-3+sin(i+t)*12,1.4);
   }
   const stormX=w*(.45+.22*sin(t*.64)),stormY=h*(.46+.08*cos(t*.71));
   const cloudy=t>=puff;
   if(cloudy)cloud(stormX,stormY,.75,true);
   for(const g of gifts){
     if(g.gone)continue;
     g.x=g.u*w+sin(t*.9+g.i*1.6)*22;
     g.y=g.v*h+cos(t*1.25+g.i)*14;
   }
   if(lock&&!lock.gone){aimX=lock.x/w;aimY=lock.y/h}
   glide(58);
   const x=px0*w,y=py0*h;
   if(cloudy&&lastTouch>0&&hypot(x-stormX,y-stormY)<62){
     burst(stormX,stormY,'#bcaedb');puff=t+3.6;avoid=t+.5;
     px0+=x<stormX?-.044:.044;cue('whoosh',.73);
   }
   const s=min(1,h/540);
   place(x,y,s,()=>{
     for(const a of [-1,1]){
       line(20*a,12,29*a,-55,'#8d6041',2);
       balloon(29*a,-71,a===1?'#69ddc3':'#ff9282',.9);
     }
     balloon(0,-84,'#ffe073',.99);
     friend(kind,0,-7,90);
     shape('M-37 6H37L30 43Q0 56-30 43Z','#d69054',ink);
     box(-41,2,82,15,7,'#ffcc75',ink,3);
     star(0,26,28);
   },motion*.15+(t<avoid?.15*sin(t*30):0));
   for(const g of gifts){
     if(g.gone)continue;
     const xx=g.x,yy=g.y,d=hypot(x-xx,y-yy);
     if(g.opened===undefined){
       balloon(xx,yy,['#f987aa','#8d90fa','#ffb548','#6bdb84','#ee82dc'][g.i],1.14);
       star(xx,yy-4,27);
       if(d<43&&t>.8&&lastTouch>0){g.opened=t;cue('balloon',.84);burst(xx,yy);lock=g}
     }else{
       if(g.i%2)star(xx,yy,58,t*.18);else present(xx,yy);
       if(d<66&&t-g.opened>.37){g.gone=true;if(lock===g)lock=null;win(xx,yy);continue}
     }
     if(!guide&&!lock)marker(xx,yy,39);
   }
   action=(X,Y)=>{
     aimX=X/w;aimY=Y/h;
     const closest=gifts.filter(g=>!g.gone).sort((a,b)=>hypot(a.x-X,a.y-Y)-hypot(b.x-X,b.y-Y))[0];
     if(closest&&hypot(closest.x-X,closest.y-Y)<max(54,40/scale)){
       if(closest.opened===undefined){closest.opened=t;cue('balloon',.84);burst(closest.x,closest.y)}
       lock=closest;
     }else{
       lock=null;
       if(hypot(X-x,Y-y)>70)cue('wind',.52,1.6);
     }
   };
 }

 const draw={fish:pond,forest,pool,candy,hide,sky:flight}[id];
 function nextRound(){
   count=0;roundAt=Infinity;goal.disabled=false;lastTouch=-5;
   for(const icon of meter.querySelectorAll('svg'))icon.classList.remove('xp-earned');
   if(id==='fish'){
     cast=null;
     for(const f of fish){f.gone=false;f.phase+=.45}
   }else if(id==='forest'){
     distance=.89;rail=1;track=1;bump=0;
   }else if(id==='pool'||id==='sky'){
     px0=aimX=.5;py0=aimY=.64;speed=motion=0;lock=null;
     if(id==='pool'){
       for(const f of goodies){[f.u,f.v]=fruitPlaces[f.i];f.gone=false}
       for(const b of buoys)b.gone=false;
       attract=big=0;
     }else{
       for(const g of gifts){g.opened=undefined;g.gone=false}
       puff=t+1;avoid=0;
     }
   }else if(id==='candy'){
     jump=-9;run=.88;jellyAt=0;
   }else if(id==='hide'){
     for(const b of bushes){b.done=false;b.kind=null}
     peek=old=-1;nextPeek=t;shot=null;
   }
 }
 function endChallenge(){
   done=true;wheels(false);goal.disabled=true;time.textContent='0:00';
   const stars=1+Number(score>=total)+Number(score>=2*total);
   hint('참 잘했어!');
   rect(0,0,w,h,'#65446238');
   place(w*.5,h*.5,1,()=>{
     box(-156,-80,312,160,38,'#fffbe6','#925331',4);
     for(let i=0;i<stars;i++){
       const dx=i-(stars-1)/2;
       star(dx*86,-26+abs(dx)*14,94-abs(dx)*25,dx*.19);
     }
     ctx.textAlign='center';ctx.fillStyle=ink;ctx.font='30px Jua,sans-serif';
     ctx.fillText('1분 동안 별 '+score+'개',0,55);
   });
   finish({score,stars});
 }
 function visibility(){
   // Ignore the gap between the last visible frame and resuming the game.
   last=0;pointer=null;
   if(document.hidden)wheels(false);
 }
 function tick(now){
   if(disposed||done)return;
   if(document.hidden){last=0;frameId=requestAnimationFrame(tick);return}
   if(timed){
     if(last)elapsed+=max(0,(now-last)/1000);
     if(elapsed>=60){endChallenge();return}
     if(t>=roundAt)nextRound();
   }
   dt=last?clamp((now-last)/1000,0,.06):0;last=now;t+=dt;
   guide=null;draw();cues();
   const seconds=timed?Math.ceil(60-elapsed):Math.floor(min(t,stopAt-1.15)),readout=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
   if(time.textContent!==readout)time.textContent=readout;
   if(t>stopAt-1.15){
     const k=clamp((t-stopAt+1.15)*3,0,1);
     rect(0,0,w,h,'#65446238');
     place(w*.5,h*.5,.72+k*.28,()=>{
       box(-156,-80,312,160,38,'#fffbe6','#925331',4);
       for(let i=-1;i<=1;i++)star(i*85,-25+i*i*16,i?65:94,i*.23);
       ctx.textAlign='center';ctx.fillStyle=ink;ctx.font='30px Jua,sans-serif';
       ctx.fillText('별 '+count+'개    '+readout,0,55);
     });
   }
   if(t>=stopAt){done=true;finish();return}
   frameId=requestAnimationFrame(tick);
 }
 function point(e){
   if(!action||count>=total||disposed||done)return;
   const r=canvas.getBoundingClientRect();
   lastTouch=t;action((e.clientX-r.left)*w/r.width,(e.clientY-r.top)*h/r.height);
 }
 function down(e){
   if(pointer!==null||e.button!==0||count>=total||done)return;
   e.preventDefault();pointer=e.pointerId;
   board.setPointerCapture(e.pointerId);
   if(id!=='fish')point(e);
 }
 function move(e){
   if(e.pointerId===pointer&&(id==='pool'||id==='sky'))point(e);
 }
 function up(e){
   if(pointer!==e.pointerId)return;
   pointer=null;
   if(id==='fish'&&e.type==='pointerup')point(e);
 }
 board.addEventListener('pointerdown',down);
 board.addEventListener('pointermove',move);
 for(const type of ['pointerup','pointercancel','lostpointercapture'])board.addEventListener(type,up);
 goal.addEventListener('click',e=>{
   if(e.detail===0&&guide&&action&&count<total&&!done){lastTouch=t;action(guide.x,guide.y)}
 });
 const observer=window.ResizeObserver?new ResizeObserver(resize):null;
 observer?.observe(board);
 document.addEventListener('visibilitychange',visibility);
 window.addEventListener('resize',resize);
 resize();frameId=requestAnimationFrame(tick);
 return ()=>{
   disposed=true;wheels(false);cancelAnimationFrame(frameId);observer?.disconnect();
   document.removeEventListener('visibilitychange',visibility);
   window.removeEventListener('resize',resize);board.remove();
 };
};
})();
