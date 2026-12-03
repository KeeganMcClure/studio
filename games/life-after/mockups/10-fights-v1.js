// 10 fights on the map, v1 (Dec 2, 2026), finished quality: spec 003 parts 1 to 8. There is no battle screen; the fight
// happens on the street, turn by turn (bible, Combat). Drawn on the game's own town art (assets/look.js, town-art.js,
// item-art.js and src/town.js, seed 7, the houses), so it matches what's built. Two frames, drawFights(cv, 'day' | 'night'):
//   day    a fight: your swing's noise ring, each zombie's next step marked, the aware mark, faint sight cones,
//          your weapon on a tab under the top bar, and the bottom box (target, weapon, wear, chance to hit).
//   night  sneaking: hold B, a ring of 1, short sight cones, a zombie with its back to you (a sure, quiet kill).
// Marks for threats are red, usable things stay cyan, noise is pale. Design reference only; the game never loads it.
(function(){
const T=16,P=LA.P,R=LA.R,px=LA.px;
const THREAT='#e0503a',THREAT_D='#8a2a1e',NOISE='#e8dcc0';
let WORLD=null;function world(){if(!WORLD){const w=LAT.make(7,'standard');WORLD={S:w.houses,gr:LA.townGround(w.houses)};}return WORLD;}
function flip(c){const [m,g]=LA.mk(c.width,c.height);g.translate(c.width,0);g.scale(-1,1);g.drawImage(c,0,0);return m;}
function lying(c){const [m,g]=LA.mk(c.height,c.width);g.translate(c.height,0);g.rotate(Math.PI/2);g.drawImage(c,0,0);return m;}

// the dead, built from parts: who they were shows in the clothes (bible, Art; mockup 06's four)
const DEAD={
  mail:{kind:'zom',skin:P.zom,top:P.mail,legs:P.navy,shorts:1,bag:1,gore:'light'},
  farmer:{kind:'zom',skin:P.zom,top:P.red,overalls:1,legs:P.over,cap:P.cap,arm:'noR',gore:'heavy'},
  kid:{kind:'zom',skin:P.zom,top:['#e8d070','#d0b048','#a88a34','#7a6426'],legs:['#4a4a50','#3a3a40','#2a2a30','#1e1e22'],shorts:1,hair:P.hairD,short:1,lean:-1},
  nurse:{kind:'zom',skin:P.zom,top:['#e8e8e0','#c8ccc4','#a8aca4','#7e827c'],legs:['#e8e8e0','#c8ccc4','#a8aca4','#7e827c'],hair:P.hairD,hairStyle:'long',gore:'heavy',lean:0},
  trucker:{kind:'zom',skin:P.zom,top:['#7a5a8a','#5e4470','#46325a','#322440'],legs:P.jeans,cap:['#c8503a','#a8402e','#863224','#5e221a'],gore:'light'}
};
function dead(k,face){const o=Object.assign({face:face==='left'?'right':face},DEAD[k]);const c=LA.person(o);return face==='left'?flip(c):c;}
function survivor(face){const j=LAD.JOBS.filter(j=>j.id==='cop')[0],t=LAD.TEMPLATES.filter(t=>t.name==='Ray')[0];
  const d=LA.dress(t.looks,j.outfit);const c=LA.person(Object.assign({face:face==='left'?'right':face},d));return {c:face==='left'?flip(c):c,d};}

// ---------- marks drawn on the map ----------
// the next step: red corners on the tile it steps to, and a small chevron pointing the way it comes
function nextStep(g,x,y,dx,dy,a){g.globalAlpha=a==null?1:a;
  const c=THREAT;[[0,0,1,1],[T-4,0,-1,1],[0,T-4,1,-1],[T-4,T-4,-1,-1]].forEach(([u,v,sx,sy])=>{const X=x+u+(sx<0?3:0),Y=y+v+(sy<0?3:0);
    R(g,'rgba(10,12,14,.55)',X+1,Y+1,sx>0?4:-4+1,1);R(g,c,X,Y,sx>0?4:-3,1);R(g,c,X,Y,1,sy>0?4:-3);});
  // chevron in the middle, pointing along the move
  const mx=x+8,my=y+8;g.fillStyle=c;
  for(let i=0;i<3;i++){const s=i-1;if(dy){px(g,c,mx+s*2,my+(dy>0?-s*s+1:s*s-1)-1);px(g,c,mx+s*2+1,my+(dy>0?-s*s+1:s*s-1)-1);}
    else{px(g,c,mx+(dx>0?-s*s+1:s*s-1)-1,my+s*2);px(g,c,mx+(dx>0?-s*s+1:s*s-1)-1,my+s*2+1);}}
  g.globalAlpha=1;}
// aware: a small red tag with ! over the head
function aware(g,x,y){R(g,'rgba(10,12,14,.5)',x+1,y+1,7,9);R(g,THREAT,x,y,7,9);R(g,THREAT_D,x,y+8,7,1);R(g,'#f4e8d0',x+3,y+2,1,4);R(g,'#f4e8d0',x+3,y+7,1,1);
  px(g,THREAT,x+3,y+9);}
// sight cone: 90 degrees, faint, red-tinted (spec 003, 7)
function cone(g,cx,cy,ang,tiles,a){const r=tiles*T;g.save();
  const gr=g.createRadialGradient(cx,cy,4,cx,cy,r);gr.addColorStop(0,'rgba(224,80,58,'+(.2*a)+')');gr.addColorStop(1,'rgba(224,80,58,'+(.04*a)+')');
  g.fillStyle=gr;g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,r,ang-Math.PI/4,ang+Math.PI/4);g.closePath();g.fill();
  g.strokeStyle='rgba(224,80,58,'+(.45*a)+')';g.lineWidth=1;g.setLineDash([2,3]);g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(ang-Math.PI/4)*r,cy+Math.sin(ang-Math.PI/4)*r);
  g.moveTo(cx,cy);g.lineTo(cx+Math.cos(ang+Math.PI/4)*r,cy+Math.sin(ang+Math.PI/4)*r);g.stroke();g.setLineDash([]);g.restore();}
// the noise ring: pale dashes at the ring's edge in tiles, and a faint wash inside (the game has no sound)
function ring(g,cx,cy,tiles,a){const r=(tiles+.5)*T;g.save();g.globalAlpha=a==null?1:a;
  g.fillStyle='rgba(232,220,192,.07)';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
  const n=Math.max(12,Math.round(r*2*Math.PI/7));for(let i=0;i<n;i++){const t=i/n*Math.PI*2,x=cx+Math.cos(t)*r,y=cy+Math.sin(t)*r*.92;
    R(g,'rgba(10,12,14,.45)',x,y+1,3,1);R(g,NOISE,x-1,y,3,1);}
  const r2=r-5;for(let i=0;i<n;i+=2){const t=(i+.5)/n*Math.PI*2;px(g,'rgba(232,220,192,.55)',cx+Math.cos(t)*r2,cy+Math.sin(t)*r2*.92);}
  g.restore();}
// the bat in your hands, raised over the right shoulder
function bat(g,x,y){const c=['#d8b07a','#b88a54','#8a6438','#5e4426'];for(let i=0;i<10;i++){const X=x-Math.round(i*.45),Y=y-i;R(g,i>5?c[1]:c[2],X,Y,2,1);px(g,c[0],X,Y);}R(g,c[3],x,y+1,2,1);}
function machete(g,x,y){R(g,'#3a2a20',x,y,2,3);for(let i=0;i<8;i++){px(g,'#d8dcd4',x-Math.round(i*.5),y-1-i);px(g,'#7e827a',x+1-Math.round(i*.5),y-1-i);}}

// ---------- the bottom box: what you're about to do, before you do it ----------
function wearMarks(g,x,y,n,of){for(let i=0;i<of;i++){const on=i<n,low=n<=1;R(g,on?(low?THREAT:P.warm):'#2a3234',x+i*5,y,3,6);if(on)R(g,'rgba(255,255,255,.3)',x+i*5,y,3,1);}}
function bottom(g,W,H,o){
  const h=62,x0=3,y0=H-h-3,w=W-6;
  R(g,'rgba(0,0,0,.4)',x0+2,y0+2,w,h);R(g,P.card,x0,y0,w,h);R(g,P.line,x0,y0,w,1);R(g,P.line,x0,y0,1,h);R(g,'#4e5854',x0,y0+h-1,w,1);R(g,'#4e5854',x0+w-1,y0,1,h);
  // the target, in a small frame
  R(g,'#4e5854',x0+4,y0+4,26,34);R(g,'#22302e',x0+5,y0+5,24,32);R(g,'#2e3e3c',x0+5,y0+27,24,10);g.drawImage(o.sprite,x0+8,y0+5);
  g.textBaseline='top';g.font='8px "Press Start 2P"';g.fillStyle=o.kill?P.warm:THREAT;g.fillText(o.name,x0+36,y0+6);
  g.font='12px VT323';g.fillStyle=P.text;g.fillText(o.sub,x0+36,y0+14);
  // your weapon: its icon, name and wear
  const wy=y0+28;R(g,'#22302e',x0+35,wy-1,22,22);LAIC.draw(g,o.weapon,x0+36,wy);
  g.font='16px VT323';g.fillStyle=P.text;g.fillText(o.wname,x0+61,wy-3);wearMarks(g,x0+61,wy+13,o.wear,4);
  g.font='12px VT323';g.fillStyle=P.text;g.fillText(o.noise,x0+84,wy+10);
  // the chance, big, on the right
  const cx=x0+w-62;R(g,'#4e5854',cx-4,y0+5,1,42);
  g.font='14px "Press Start 2P"';g.fillStyle=o.kill?P.warm:P.text;const ch=o.chance;g.fillText(ch,cx+(60-g.measureText(ch).width)/2,y0+12);
  g.font='16px VT323';g.fillStyle=P.text;const lb=o.chanceLabel;g.fillText(lb,cx+(60-g.measureText(lb).width)/2,y0+30);
  // the buttons for this moment
  R(g,'#1c2224',x0+1,y0+h-12,w-2,11);g.font='12px VT323';g.fillStyle='#c8ccc0';const kh=o.keys;g.fillText(kh,x0+(w-g.measureText(kh).width)/2,y0+h-12);
}
// tabs under the top bar: the place, then what's in your hand (only in fights) or the mode you're in
function tabs(g,top,list){let x=3;g.font='12px VT323';g.textBaseline='top';
  list.forEach(t=>{const tw=g.measureText(t.text).width+8+(t.icon?16:0)+(t.wear?22:0);R(g,'#14181a',x,top+1,tw,12);R(g,t.edge||'#4e5854',x,top+12,tw,1);
    let tx=x+4;if(t.icon){g.save();g.beginPath();g.rect(tx-2,top+1,16,12);g.clip();g.drawImage(LAIC.get(t.icon),0,0,20,20,tx-2,top+1,14,14);g.restore();tx+=16;}
    g.fillStyle=t.col||P.text;g.fillText(t.text,tx,top+1);tx+=g.measureText(t.text).width+4;if(t.wear)wearMarks(g,tx,top+4,t.wear,4);x+=tw+2;});}

function scene(g,W,H,night){
  const {S,gr}=world(),cx=38,cy=32,mapTop=58,mapBot=H-62,ox=Math.round(W/2-(cx*T+8)),oy=Math.round((mapTop+mapBot)/2-(cy*T+8));
  g.drawImage(gr,ox,oy);
  return {S,ox,oy,props:S.props.filter(q=>!LA.townFlat[q.k])};
}
function drawList(g,base,actors,night){
  const {S,ox,oy,props}=base,list=[];
  props.forEach(q=>list.push({y:q.y*T+T,f:()=>LA.townProp(g,S,q,ox+q.x*T,oy+q.y*T+T,0,{season:'Fall',night})}));
  actors.forEach(a=>list.push({y:a.y*T+T+.5,f:()=>{const sx=ox+a.x*T-1,sy=oy+a.y*T-14;LA.shadow(g,sx+9,sy+28,6,.38);g.drawImage(a.c,sx,sy);if(a.after)a.after(sx,sy);}}));
  list.sort((a,b)=>a.y-b.y).forEach(e=>e.f());
}
const C=(b,x,y)=>[b.ox+x*T+8,b.oy+y*T+8];

function day(g,W,H){
  const b=scene(g,W,H,false),me=survivor('right');
  // the one you dropped a turn ago lies in the road, with its blood
  const [lx,ly]=C(b,37,35);g.fillStyle='rgba(122,30,26,.75)';g.beginPath();g.ellipse(lx+4,ly+4,11,4,0,0,7);g.fill();g.fillStyle='rgba(74,18,16,.8)';g.beginPath();g.ellipse(lx+1,ly+4,5,2,0,0,7);g.fill();
  g.drawImage(lying(dead('nurse','down')),lx-14,ly-8);
  // sight cones first, under everyone (faint; 6 tiles by day)
  cone(g,...C(b,38,33),Math.PI,6,.9);cone(g,...C(b,34,29),0.75,6,.7);cone(g,...C(b,42,29),Math.PI*0.75,6,.7);
  // your swing's ring: a low swing is 3 tiles. Both zombies inside it turned toward you
  ring(g,...C(b,37,33),3);
  // next steps
  nextStep(g,b.ox+35*T,b.oy+29*T,1,0);nextStep(g,b.ox+41*T,b.oy+29*T,-1,0);
  drawList(g,b,[
    {x:37,y:33,c:me.c,after:(sx,sy)=>bat(g,sx+3,sy+17)},
    {x:38,y:33,c:dead('mail','left'),after:(sx,sy)=>aware(g,sx+5,sy-8)},
    {x:34,y:29,c:dead('kid','right'),after:(sx,sy)=>aware(g,sx+6,sy-5)},
    {x:42,y:29,c:dead('farmer','left'),after:(sx,sy)=>aware(g,sx+5,sy-8)},
  ],false);
  // the picked target gets a red bracket (cyan would mean usable)
  const [tx,ty]=C(b,38,33);g.strokeStyle=THREAT;g.lineWidth=1;g.strokeRect(tx-9.5,ty-22.5,19,30);
  hudAndTabs(g,W,{clock:'2:15 PM',san:72,food:61,hp:54,rest:70,mood:'hurt'},[{text:'THE HOUSES'},{text:'SLUGGER BAT',icon:'bat',col:P.warm,wear:3}]);
  bottom(g,W,H,{sprite:dead('mail','left'),name:'SHAMBLER',sub:'Mail carrier · next to you',weapon:'bat',wname:'Slugger bat',wear:3,noise:'· ring 3',chance:'75%',chanceLabel:'to hit',keys:'A swing    B+dir run    L bag'});
}

function night(g,W,H){
  const b=scene(g,W,H,true),me=survivor('right');
  drawList(g,b,[
    {x:37,y:32,c:me.c,after:(sx,sy)=>machete(g,sx+3,sy+18)},
    {x:38,y:32,c:dead('trucker','right')},
    {x:34,y:29,c:dead('mail','right')},
    {x:42,y:29,c:dead('farmer','left')},
  ],true);
  // night: dark but readable, your own few tiles lit (no flashlight: it would be seen from 10 tiles)
  const [mx,my]=C(b,37,32);
  StudioLight.night(g,{dark:'#0c101a',alpha:.8,warm:'#8a7a5a',pools:[[mx,my-4,4.5*T]]});
  // drawn over the dark so they stay readable: cones (3 tiles at night), your ring, the marks
  cone(g,...C(b,38,32),0,3,1);cone(g,...C(b,34,29),0.3,3,1);cone(g,...C(b,42,29),Math.PI,3,1);
  ring(g,mx,my,1,.95);
  nextStep(g,b.ox+41*T,b.oy+29*T,-1,0,.95);
  // the one you're behind: picked, unaware (no mark), its back to you
  const [tx,ty]=C(b,38,32);g.strokeStyle=P.warm;g.lineWidth=1;g.strokeRect(tx-9.5,ty-22.5,19,30);
  hudAndTabs(g,W,{clock:'11:40 PM',san:58,food:48,hp:80,rest:44,mood:'ok'},[{text:'THE HOUSES'},{text:'MACHETE',icon:'machete',col:P.warm,wear:4},{text:'SNEAKING',col:P.text,edge:'#9aa094'}]);
  bottom(g,W,H,{sprite:dead('trucker','right'),name:'SHAMBLER',sub:'Trucker · hasn\'t seen you',weapon:'machete',wname:'Machete',wear:4,noise:'· ring 2',chance:'100%',chanceLabel:'sure kill',kill:1,keys:'A strike    Hold B sneak'});
}

function hudAndTabs(g,W,n,tl){
  const me=survivor('down'),pt=LA.portrait(Object.assign({mood:n.mood},me.d));
  const hh=LA.hud(g,W,{portrait:pt,food:n.food,hp:n.hp,rest:n.rest,san:n.san,day:3,clock:n.clock,season:'FALL',seasonCol:'#c87a3a'});
  tabs(g,hh,tl);
}

window.drawFights=function(cv,page){
  const W=cv.width,H=cv.height,g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.textBaseline='top';
  R(g,'#0c0e10',0,0,W,H);
  (page==='night'?night:day)(g,W,H);
};
})();
