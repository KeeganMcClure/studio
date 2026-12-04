// 12 attack on the hideout, v1 (Dec 3, 2026), finished quality: spec 004 parts 5 and 6. The same house as mockup 11
// (18 Birch St, seed 7), drawn with 11's own art through window.LAH, and the dead from mockup 10.
// Three frames, drawAttack(cv, 'woken' | 'fight' | 'morning'):
//   woken    2:14 AM. The can alarm on the front door rattles and wakes you. Three dead are at the door. One free turn to set up.
//   fight    turn 3. You hit through the boarded kitchen window. Each board shows its health. The twist this time:
//            the front door's board gives way early. Four choices, one greyed out because every way out is boarded.
//   morning  dawn after. What it cost, board by board, and the big moment it adds to your story.
// Design reference only; the game never loads it.
(function(){
const T=16,P=LA.P,R=LA.R,px=LA.px,K=P.kraft,INK=P.marker,RED=P.markR,PAPER='#ece6d8',PAPERD='#d2ccbe';
const THREAT='#e0503a',THREAT_D='#8a2a20',WOOD=['#9a7448','#84603a','#6a4a2e','#4e3622'],NAIL='#d8dcd4';
const H_=window.LAH;
function flip(c){const [m,g]=LA.mk(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return m;}
function lying(c){const [m,g]=LA.mk(c.height,c.width);g.translate(c.height,0);g.rotate(Math.PI/2);g.drawImage(c,0,0);return m;}
const DEAD={
  mail:{kind:'zom',skin:P.zom,top:P.mail,legs:P.navy,shorts:1,bag:1,gore:'light'},
  farmer:{kind:'zom',skin:P.zom,top:P.red,overalls:1,legs:P.over,cap:P.cap,arm:'noR',gore:'heavy'},
  nurse:{kind:'zom',skin:P.zom,top:['#e8e8e0','#c8ccc4','#a8aca4','#7e827c'],legs:['#e8e8e0','#c8ccc4','#a8aca4','#7e827c'],hair:P.hairD,hairStyle:'long',gore:'heavy',lean:0},
  trucker:{kind:'zom',skin:P.zom,top:['#7a5a8a','#5e4470','#46325a','#322440'],legs:P.jeans,cap:['#c8503a','#a8402e','#863224','#5e221a'],gore:'light'},
  neighbor:{kind:'zom',skin:P.zom,top:['#8aa0b4','#728aa0','#5a7088','#42546a'],legs:['#5a5048','#4a423a','#3a342e','#2a2622'],hair:['#c8c0b0','#a8a090','#888070','#686050'],gore:'light'}
};
function dead(k,face){const o=Object.assign({face:face==='left'?'right':face},DEAD[k]);const c=LA.person(o);return face==='left'?flip(c):c;}
function nailbat(g,x,y){const c=['#d8b07a','#b88a54','#8a6438','#5e4426'];for(let i=0;i<11;i++){const X=x-Math.round(i*.45),Y=y-i;R(g,i>5?c[1]:c[2],X,Y,2,1);px(g,c[0],X,Y);if(i>5&&i%2)px(g,NAIL,X+2,Y);}R(g,c[3],x,y+1,2,1);}

// ---------- the house at night, under attack ----------
// the front door's board: two planks across the doorway. Health shows as cracks, then a split.
function doorBoard(g,X,Y,hp){
  if(hp<=0){// broken: one plank hangs from a nail, the other lies on the floor
    for(let i=0;i<14;i++){R(g,WOOD[1],X+1+i,Y+2+Math.round(i*.6),1,3);px(g,WOOD[0],X+1+i,Y+2+Math.round(i*.6));}px(g,NAIL,X+2,Y+2);
    R(g,WOOD[2],X-2,Y-6,13,3);R(g,WOOD[0],X-2,Y-6,13,1);return;}
  [3,9].forEach((y,k)=>{R(g,WOOD[1],X-2,Y+y,T+4,4);R(g,WOOD[0],X-2,Y+y,T+4,1);R(g,WOOD[3],X-2,Y+y+3,T+4,1);px(g,NAIL,X-1,Y+y+1);px(g,NAIL,X+T,Y+y+1);});
  if(hp<=20){R(g,'#2a1e14',X+6,Y+3,1,4);px(g,'#2a1e14',X+7,Y+5);R(g,'#2a1e14',X+9,Y+9,1,4);px(g,'#2a1e14',X+8,Y+10);}
  if(hp<=10){R(g,'#1a120c',X+5,Y+4,3,2);R(g,'#1a120c',X+9,Y+10,2,2);}}
// rattling cans: the can alarm with motion ticks either side
function rattle(g,X,Y){H_.canAlarm(g,X,Y);[[0,4],[16,4]].forEach(([dx,dy])=>{R(g,P.warm,X+dx-2,Y+dy,2,1);R(g,P.warm,X+dx-3,Y+dy+3,2,1);});
  R(g,P.warm,X+18,Y+4,2,1);R(g,P.warm,X+19,Y+7,2,1);}
// the yard under the front wall: dark grass, a stone path to the door, a step
function yard(g,top,W,h,lit){const y=top;R(g,lit?'#3e4a36':'#1a221c',0,y,W,h);
  for(let i=0;i<60;i++){const x=(i*37)%W,yy=y+3+((i*13)%Math.max(4,h-4));px(g,lit?'#56664a':'#26302a',x,yy);px(g,lit?'#56664a':'#26302a',x+1,yy-1);}
  const {p}=H_.home(),ex=p.inside.exit.x*T;R(g,lit?'#8a8478':'#3a3a38',ex+1,y,14,4);R(g,lit?'#6a645a':'#2a2a28',ex+1,y+3,14,1);
  for(let k=0;k<3;k++){R(g,lit?'#7a766c':'#2e2e2c',ex+3+(k%2)*4,y+7+k*7,8,4);}}
// the kitchen window mid-attack: the middle plank is knocked loose and hangs from one nail. A face fills the gap
// and an arm reaches through. Top and bottom planks hold.
function face(g,x,y,k){const Z=P.zom;R(g,Z[2],x,y,11,10);R(g,Z[1],x+1,y,9,9);R(g,Z[0],x+2,y,6,2);R(g,'#2e2a26',x,y-2,11,3);
  R(g,'#1a1412',x+2,y+3,3,2);R(g,'#1a1412',x+6,y+3,3,2);px(g,'#e0503a',x+3,y+3);px(g,'#e0503a',x+7,y+3);
  R(g,'#2a1210',x+3,y+7,5,2);px(g,'#d8d0b8',x+4,y+7);px(g,'#d8d0b8',x+6,y+7);R(g,'#7a1e1a',x+1,y+5,1,3);if(k)R(g,'#7a1e1a',x+8,y+1,2,2);}
function brokenBoard(g,wx,dawn){g.save();g.beginPath();g.rect(wx+1,4,25,18);g.clip();R(g,dawn?'#8a9cb8':'#141a26',wx,3,28,20);
  if(dawn){R(g,'#c8a8a0',wx,14,28,8);R(g,'#3a4438',wx,19,28,3);}else{face(g,wx+5,10,1);face(g,wx+15,9,0);}g.restore();
  H_.plank(g,wx-3,4,32,.03);H_.plank(g,wx-3,18,32,-.03);
  // the loose middle plank, hanging from its left nail
  for(let i=0;i<20;i++){const yy=10+Math.round(i*.55);R(g,'#84603a',wx-3+i,yy,1,4);px(g,'#9a7448',wx-3+i,yy);px(g,'#4e3622',wx-3+i,yy+4);}px(g,NAIL,wx-2,11);
  if(dawn)return;
  // an arm through the gap, grey and reaching for the room
  const Z=P.zom;for(let i=0;i<9;i++){R(g,Z[1],wx+20-i,13+i,3,2);px(g,Z[3],wx+20-i,15+i);}
  R(g,Z[0],wx+10,21,4,3);for(let f=0;f<3;f++)R(g,Z[2],wx+10+f+(f>1?1:0),24,1,2);px(g,'#7a1e1a',wx+15,17);}
// red count badge: how many are pushing at an opening
function count(g,x,y,n){R(g,'rgba(8,10,12,.85)',x,y,13,11);R(g,THREAT,x,y+10,13,1);g.font='8px "Press Start 2P"';g.textBaseline='top';g.fillStyle=THREAT;g.fillText(String(n),x+3,y+2);}
// a board's health tag: a short bar and the number, red when low
function tag(g,x,y,hp,label){const low=hp<=10,w=label?46:34;R(g,'rgba(8,10,12,.85)',x,y,w,11);R(g,low?THREAT:'#4e5854',x,y+10,w,1);
  R(g,'#2a3234',x+3,y+4,14,3);R(g,low?THREAT:P.warm,x+3,y+4,Math.round(14*Math.max(0,hp)/40),3);
  g.font='8px "Press Start 2P"';g.textBaseline='top';g.fillStyle=low?THREAT:P.text;g.fillText(String(hp),x+20,y+2);}
function nightHouse(g,top,o){const {p,wins}=H_.home();g.drawImage(H_.interior(),0,top);
  const at=(fn,...a)=>{g.save();g.translate(0,top);fn(g,...a);g.restore();};
  if(o.faces||o.dawn)at(brokenBoard,wins[0],!!o.dawn);else at(H_.boardUp,wins[0]);
  at(H_.boardUp,wins[1]);at(H_.blackout,wins[1]);
  at(H_.workbench,1*T,4*T);at(H_.crate,6*T,4*T);at(H_.stove,6*T,8*T,true);
  const ex=p.inside.exit;at(doorBoard,ex.x*T,ex.y*T,o.door);
  if(o.rattle)at(rattle,ex.x*T,(ex.y-1)*T+10);else at(H_.canAlarm,ex.x*T,(ex.y-1)*T+10);
  at(H_.canAlarm,7*T,7*T);
  return {p,wins,ex};}
function actor(g,c,X,Y){LA.shadow(g,X+9,Y+28,6,.38);g.drawImage(c,X,Y);}
function marks(g,x,y){// red corners: something is pushing here
  const c=THREAT;[[0,0,1,1],[T-4,0,-1,1],[0,T-4,1,-1],[T-4,T-4,-1,-1]].forEach(([u,v,sx,sy])=>{const X=x+u+(sx<0?3:0),Y=y+v+(sy<0?3:0);
    R(g,c,X,Y,sx>0?4:-3,1);R(g,c,X,Y,1,sy>0?4:-3);});}
function aware(g,x,y){R(g,'rgba(10,12,14,.5)',x+1,y+1,7,9);R(g,THREAT,x,y,7,9);R(g,THREAT_D,x,y+8,7,1);R(g,'#f4e8d0',x+3,y+2,1,4);R(g,'#f4e8d0',x+3,y+7,1,1);px(g,THREAT,x+3,y+9);}

// the strip under the top bar in an attack: the turn and how many are left, red-edged
function attackTabs(g,top,list){let x=3;g.font='12px VT323';g.textBaseline='top';
  list.forEach(t=>{const tw=g.measureText(t.text).width+8;R(g,'#14181a',x,top+1,tw,12);R(g,t.edge||'#4e5854',x,top+12,tw,1);g.fillStyle=t.col||P.text;g.fillText(t.text,x+4,top+1);x+=tw+2;});}
function hud(g,W,o){const s=H_.survivor('down'),pt=LA.portrait(Object.assign({mood:o.mood||'ok'},s.d));
  return LA.hud(g,W,{portrait:pt,food:o.food,hp:o.hp,rest:o.rest,san:o.san,day:o.day||3,clock:o.clock,season:'FALL',seasonCol:'#c87a3a'});}
function me(g,top,x,y,face){const s=H_.survivor(face),sx=x*T-1,sy=top+y*T-14;actor(g,s.c,sx,sy);return [sx,sy];}
function cardText(g,t,x,y,col,f){g.font=f||'16px VT323';g.fillStyle=col||INK;g.fillText(t,x,y);return g.measureText(t).width;}
function geom(H){const top=58,houseH=160,yardH=26,boxTop=Math.min(H-13-2-96,top+houseH+yardH);return {top,houseH,yardH,boxTop};}

// ---------- 1. woken ----------
function woken(g,W,H){
  const {top}=geom(H);
  yard(g,top+160,W,40,false);
  const {ex}=nightHouse(g,top,{door:40,rattle:true});
  me(g,top,11,3,'down');
  StudioLight.night(g,{dark:'#0c101a',alpha:.82,warm:'#8a6a4a',pools:[[11*T+8,top+3*T+4,2.6*T],[6*T+8,top+8*T+6,2.2*T]]});
  H_.stove(g,6*T,top+8*T,true);
  // the dead at the front door, dim in the dark but marked
  marks(g,ex.x*T,top+(ex.y-1)*T);rattle(g,ex.x*T,top+(ex.y-1)*T+10);count(g,ex.x*T+18,top+(ex.y-1)*T+2,3);
  R(g,'#0c0e10',0,0,W,top);hud(g,W,{clock:'2:14 AM',food:64,hp:78,rest:44,san:58,mood:'scared'});
  attackTabs(g,top-14,[{text:'WOKEN',col:THREAT,edge:THREAT},{text:'3 at the front door'}]);
  // the card: what woke you, and your one free turn
  const ph=86,py=H-13-ph-2;LA.cardboard(g,4,py,W-8,ph);LA.tape(g,W-30,py-2,20,5);
  g.textBaseline='top';cardText(g,'WOKEN',12,py+7,RED,'8px "Press Start 2P"');
  g.font='16px VT323';const t='2:14 AM';cardText(g,t,W-12-g.measureText(t).width,py+3);
  cardText(g,'Cans rattle on the front door.',12,py+17);
  cardText(g,'Three dead at the boards.',12,py+31);
  R(g,K[2],12,py+46,W-24,1);
  cardText(g,'SET UP',12,py+52,RED,'8px "Press Start 2P"');g.font='16px VT323';const f='One free turn first.';cardText(g,f,64,py+47);
  let bx=12;const by=py+ph-19;bx+=H_.button(g,bx,by,'GRAB THE BAT',true)+10;H_.button(g,bx,by,'MOVE',false);
  H_.help(g,W,H,'Left/Right pick   A do it');
}

// ---------- 2. the fight ----------
function fight(g,W,H){
  const {top}=geom(H);
  yard(g,top+160,W,40,false);
  const {wins,ex}=nightHouse(g,top,{door:10,faces:true});
  const kx=(wins[0]/T|0)+1;const [sx,sy]=me(g,top,kx,3,'up');nailbat(g,sx+15,sy+12);
  StudioLight.night(g,{dark:'#0c101a',alpha:.74,warm:'#8a6a4a',pools:[[kx*T+8,top+3*T,3*T],[6*T+8,top+8*T+6,2.2*T],[wins[0]+13,top+12,1.6*T]]});
  H_.stove(g,6*T,top+8*T,true);
  // the hit landing: a bright chip of splinters at the planks, and the dead at the door
  [[wins[0]+8,top+12],[wins[0]+11,top+9],[wins[0]+15,top+14],[wins[0]+6,top+16]].forEach(([x,y])=>{R(g,'#f0d8a0',x,y,2,1);});
  const zs=[['trucker',ex.x,10],['neighbor',ex.x+1,10]];g.globalAlpha=.78;zs.forEach(([k,x,y])=>actor(g,dead(k,'up'),x*T-1,top+y*T-14));g.globalAlpha=1;
  marks(g,ex.x*T,top+(ex.y-1)*T);count(g,wins[0]-16,top+15,2);
  // board health beside each opening: kitchen window, bedroom window, front door
  tag(g,wins[0]-36,top+3,25);tag(g,wins[1]+28,top+3,40);tag(g,ex.x*T+18,top+(ex.y-1)*T+2,10);
  R(g,'#0c0e10',0,0,W,top);hud(g,W,{clock:'2:31 AM',food:64,hp:66,rest:44,san:55,mood:'scared'});
  attackTabs(g,top-14,[{text:'ATTACK · TURN 3',col:THREAT,edge:THREAT},{text:'4 left'},{text:'NAIL BAT',col:P.warm}]);
  // the twist, labelled ALERT on screen (Keegan, Dec 3), across the top of the house for the turn it happens
  const ty=top+5*T;R(g,'rgba(60,12,10,.94)',0,ty,W,16);R(g,THREAT,0,ty,W,1);R(g,THREAT,0,ty+15,W,1);
  g.font='8px "Press Start 2P"';g.fillStyle=THREAT;g.fillText('ALERT',6,ty+5);g.font='16px VT323';g.fillStyle='#f4e8d0';g.fillText('Door board gives way early.',50,ty+1);
  // the choices, 2 by 2, so the house stays in view
  const h=62,x0=3,y0=H-h-3,w=W-6;
  R(g,'rgba(0,0,0,.4)',x0+2,y0+2,w,h);R(g,P.card,x0,y0,w,h);R(g,P.line,x0,y0,w,1);R(g,P.line,x0,y0,1,h);R(g,'#4e5854',x0,y0+h-1,w,1);R(g,'#4e5854',x0+w-1,y0,1,h);
  const cells=[['HIT THROUGH','Can\'t hit back','75%',1,1],['FIX BOARD','Door, 1 nail, +15','',1,0],['FALL BACK','To the bedroom','',1,0],['SLIP OUT','All boarded','',0,0]];
  const cw=(w-9)/2;cells.forEach(([a,b,c,ok,on],i)=>{const x=x0+3+(i%2)*(cw+3),y=y0+3+((i/2)|0)*24;
    R(g,on?'#22302e':'#1a2022',x,y,cw,22);if(on){g.strokeStyle=P.cyan;g.lineWidth=2;g.strokeRect(x,y,cw,22);}
    g.font='8px "Press Start 2P"';g.fillStyle=ok?(on?P.warm:P.text):'#5e6662';g.fillText(a,x+4,y+3);
    g.font='12px VT323';g.fillStyle=ok?'#c8ccc0':'#5e6662';g.fillText(b,x+4,y+10);
    if(c){g.font='8px "Press Start 2P"';g.fillStyle=P.warm;g.fillText(c,x+cw-4-g.measureText(c).width,y+12);}});
  R(g,'#1c2224',x0+1,y0+h-12,w-2,11);g.font='12px VT323';g.fillStyle='#c8ccc0';const kh='D-pad pick   A do it   B look around';g.fillText(kh,x0+(w-g.measureText(kh).width)/2,y0+h-12);
}

// ---------- 3. morning ----------
function morning(g,W,H){
  const {top}=geom(H);
  yard(g,top+160,W,40,true);
  const {wins,ex}=nightHouse(g,top,{door:0,dawn:true});
  // blood at the door and under the kitchen window, the dead where they fell
  const blood=(x,y,rx,ry)=>{g.fillStyle='rgba(122,30,26,.75)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.fillStyle='rgba(74,18,16,.8)';g.beginPath();g.ellipse(x-2,y,rx/2,ry/2,0,0,7);g.fill();};
  blood(ex.x*T+8,top+ex.y*T-4,9,4);blood(ex.x*T+20,top+10*T+8,10,4);
  g.drawImage(lying(dead('neighbor','down')),ex.x*T-8,top+(ex.y-1)*T-2);
  g.drawImage(lying(dead('trucker','down')),ex.x*T+14,top+10*T);
  g.drawImage(lying(dead('nurse','down')),ex.x*T-30,top+10*T+4);
  me(g,top,ex.x+1,7,'down');
  // dawn: a cold blue wash, the stove out
  R(g,'rgba(60,80,120,.22)',0,top,W,200);
  R(g,'#0c0e10',0,0,W,top);hud(g,W,{clock:'6:30 AM',day:4,food:56,hp:66,rest:58,san:52,mood:'tired'});
  attackTabs(g,top-14,[{text:'18 BIRCH ST',col:P.warm,edge:P.warm},{text:'HIDEOUT'}]);
  // the report: short, and only what changed, so the broken door stays in view above it
  const ph=86,py=H-13-ph-2;LA.cardboard(g,4,py,W-8,ph);LA.tape(g,W-30,py-2,20,5);
  g.textBaseline='top';cardText(g,'HELD',12,py+6,INK,'16px "Press Start 2P"');
  g.font='16px VT323';const t='Day 4 · 6:30 AM';cardText(g,t,W-12-g.measureText(t).width,py+4);
  cardText(g,'5 dead. One hit, -12 HP.',12,py+22);
  [['Front door','broken',0],['Kitchen window','25 of 40',25]].forEach(([a,b,hp],i)=>{const y=py+37+i*14;cardText(g,a,12,y);R(g,K[2],110,y+7,40,4);R(g,INK,110,y+7,Math.round(40*hp/40),4);cardText(g,b,156,y,hp<=0?RED:INK);});
  R(g,'#e2c48e',10,py+ph-17,W-20,14);R(g,K[3],10,py+ph-4,W-20,1);g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('NEW',16,py+ph-13);
  g.font='16px VT323';g.fillStyle=INK;g.fillText('First attack held.',46,py+ph-18);
  H_.help(g,W,H,'A okay   then fix the door');
}

window.drawAttack=function(cv,page){
  const W=cv.width,H=cv.height,g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.textBaseline='top';
  R(g,'#0c0e10',0,0,W,H);({woken,fight,morning}[page]||fight)(g,W,H);};
})();
