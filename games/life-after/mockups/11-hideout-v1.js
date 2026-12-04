// 11 the hideout, v1 (Dec 2, 2026), finished quality: spec 004 parts 1 to 4 and 8. Drawn on the game's own art
// (assets/look.js, town-art.js, item-art.js and src/town.js, seed 7: 18 Birch St in the houses) so it matches what's built.
// Three frames, drawHideout(cv, 'build' | 'sleep' | 'crate'):
//   build  inside your claimed home at dusk: a boarded kitchen window, a workbench, a crate, a wood stove and a can alarm on
//          the front door. You stand at the bedroom window (edged in cyan: you can build here) with the Build list open.
//   sleep  the same house at night, both windows boarded and the bedroom's blacked out; Start → Sleep, pick the hours.
//   crate  A on the crate: its 12 slots on the cardboard, L/R to your bag, the picked thing's card (a box of nails).
// New art here (the builds and the nails icon) is drawn in this file. Design reference only; the game never loads it.
(function(){
const T=16,P=LA.P,R=LA.R,px=LA.px,K=P.kraft,INK=P.marker,RED=P.markR,PAPER='#ece6d8',PAPERD='#d2ccbe';
const WOOD=['#9a7448','#84603a','#6a4a2e','#4e3622'],IRON=['#5e605c','#464844','#34362f','#22241f'],NAIL='#d8dcd4';
function hsh(x,y,k){let h=(x*73856093)^(y*19349663)^((k||0)*83492791);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0);}
let W0=null;function home(){if(!W0){const w=LAT.make(7,'standard'),S=w.houses,p=S.places.filter(p=>p.kind==='home')[0];
  const h0=hsh(p.door.x,p.door.y,11),wins=[];for(let i=0;i<Math.max(1,Math.floor(p.inside.W/6));i++){const wx=(2+i*6+(h0>>i)%3)*T+2;if(wx<=(p.inside.W-2)*T)wins.push(wx);}
  W0={S,p,map:LA.insideMap(S,p),wins};}return W0;}
function survivor(face){const j=LAD.JOBS.filter(j=>j.id==='construction')[0]||LAD.JOBS[0],t=LAD.TEMPLATES.filter(t=>t.job===(j.id))[0]||LAD.TEMPLATES[0];
  const d=LA.dress(t.looks,j.outfit);return {c:LA.person(Object.assign({face},d)),d,t};}

// ---------- the builds (new art) ----------
function plank(g,x,y,w,tilt){for(let i=0;i<w;i++){const yy=y+Math.round(i*tilt);R(g,WOOD[1],x+i,yy,1,4);px(g,WOOD[0],x+i,yy);px(g,WOOD[3],x+i,yy+4);}
  // grain and two nail heads
  for(let i=4;i<w-4;i+=7)px(g,WOOD[2],x+i,y+Math.round(i*tilt)+2);px(g,NAIL,x+2,y+Math.round(2*tilt)+1);px(g,NAIL,x+w-3,y+Math.round((w-3)*tilt)+1);}
function boardUp(g,wx){plank(g,wx-3,5,32,.06);plank(g,wx-3,11,32,-.05);plank(g,wx-3,17,32,.04);R(g,'rgba(10,12,14,.25)',wx-2,22,32,2);}
function blackout(g,wx){// a dark blanket nailed over the window, sagging between the nails
  for(let x=0;x<30;x++){const sag=Math.round(Math.sin(x/29*Math.PI)*2);R(g,'#2e3446',wx-2+x,3+sag*0,1,20+sag);px(g,'#3e4660',wx-2+x,3);}
  for(let x=2;x<28;x+=6)R(g,'#262a3a',wx-2+x,6,1,16);R(g,'#4a5270',wx-2,3,30,1);[0,14,29].forEach(x=>px(g,NAIL,wx-2+x,4));}
function canAlarm(g,X,Y){// a cord across the doorway with tin cans on it
  g.strokeStyle='#c8b890';g.lineWidth=1;g.beginPath();g.moveTo(X+1,Y+3.5);g.quadraticCurveTo(X+8,Y+7,X+15,Y+3.5);g.stroke();
  [[3,4],[7,6],[11,5]].forEach(([x,y])=>{R(g,'#9aa0a0',X+x,Y+y,3,5);px(g,'#e0e4e0',X+x,Y+y);R(g,'#5e6464',X+x+2,Y+y,1,5);R(g,'#c8503a',X+x,Y+y+2,3,1);});}
function workbench(g,X,Y){// 2 tiles wide: a heavy top, a vise, tools hung behind, a shelf under
  LA.shadow(g,X+18,Y+15,15,.3);R(g,WOOD[0],X+1,Y+1,30,4);R(g,WOOD[1],X+1,Y+5,30,3);R(g,WOOD[3],X+1,Y+8,30,1);
  R(g,WOOD[2],X+2,Y+9,3,7);R(g,WOOD[2],X+27,Y+9,3,7);R(g,WOOD[3],X+5,Y+12,22,2);R(g,WOOD[2],X+5,Y+11,22,1);
  R(g,IRON[1],X+24,Y-2,6,4);R(g,IRON[0],X+24,Y-2,6,1);R(g,IRON[2],X+26,Y+2,2,3); // vise
  R(g,'#8a6a48',X+5,Y-1,8,2);R(g,IRON[1],X+12,Y-2,3,4); // hammer on top
  for(let i=0;i<7;i++)px(g,'#b8bcb4',X+16+i,Y+i%2);R(g,WOOD[1],X+15,Y-1,2,3); // saw
  R(g,'#c8b070',X+7,Y+12,5,2);R(g,'#9a9e96',X+15,Y+12,4,2);}
function crate(g,X,Y,open){LA.shadow(g,X+9,Y+15,8,.3);
  R(g,WOOD[0],X+1,Y+1,14,4);for(let i=0;i<14;i+=5)R(g,WOOD[1],X+1+i,Y+1,1,4);
  R(g,WOOD[1],X+1,Y+5,14,10);R(g,WOOD[2],X+1,Y+9,14,1);R(g,WOOD[2],X+1,Y+13,14,1);R(g,WOOD[3],X+1,Y+14,14,1);R(g,WOOD[3],X+14,Y+5,1,10);
  R(g,WOOD[0],X+1,Y+5,1,10);px(g,NAIL,X+2,Y+6);px(g,NAIL,X+13,Y+6);px(g,NAIL,X+2,Y+11);px(g,NAIL,X+13,Y+11);}
function stove(g,X,Y,lit){// a squat iron wood stove with a pipe to the ceiling
  LA.shadow(g,X+8,Y+15,7,.32);R(g,IRON[2],X+7,Y-26,3,26);R(g,IRON[1],X+7,Y-26,1,26);R(g,IRON[3],X+6,Y-12,5,2);
  R(g,IRON[1],X+2,Y+2,12,10);R(g,IRON[0],X+2,Y+2,12,2);R(g,IRON[3],X+13,Y+2,1,10);R(g,IRON[2],X+3,Y+12,2,3);R(g,IRON[2],X+11,Y+12,2,3);
  R(g,IRON[3],X+4,Y+5,8,5);if(lit){R(g,'#e8803a',X+5,Y+6,6,1);R(g,'#ffb43a',X+5,Y+8,6,1);px(g,'#ffe080',X+7,Y+8);}else{R(g,'#2a2824',X+5,Y+6,6,3);}}
// a cyan edge: usable here (bible, Art)
function usable(g,x,y,w,h,a){g.strokeStyle='rgba(63,240,232,'+(a||.85)+')';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1);}
// the nails icon, 20 x 20, in the item icons' style: a little kraft box with a red label, three nails beside it
function nailsIcon(g,x,y){
  R(g,'rgba(10,12,14,.3)',x+3,y+16,15,2);R(g,K[0],x+3,y+6,11,10);R(g,K[1],x+3,y+9,11,7);R(g,K[3],x+13,y+6,1,10);R(g,K[3],x+3,y+15,11,1);
  R(g,K[0],x+2,y+4,13,2);R(g,'#e8d4a4',x+2,y+4,13,1);R(g,'#c8503a',x+5,y+9,7,4);R(g,'#f0e6d0',x+6,y+10,5,1);R(g,'#f0e6d0',x+6,y+12,3,1);
  [[15,7],[17,10],[15,13]].forEach(([a,b])=>{R(g,'#9aa0a0',x+a,y+b,1,5);R(g,NAIL,x+a-1,y+b,3,1);px(g,'#5e6464',x+a,y+b+4);});
  for(let i=4;i<13;i+=2)px(g,'#b8bcb4',x+i,y+5);}
function icon(g,id,x,y){if(id==='nails')nailsIcon(g,x,y);else LAIC.draw(g,id,x,y);}

// ---------- the house with its builds ----------
// ---------- the inside of the house, finished (Keegan, Dec 2: "you can do better inside the house") ----------
// Drawn from the place's own layout (rooms, walls, doors, furniture spots from src/town.js) so any home can use it.
// Back walls are seen face on with paper, a rail, trim and things hung on them; inside walls are solid caps from above;
// floors are wood, lino, carpet or tile by room; every piece of furniture has a lit top, a shaded front and a hard
// shadow to the lower right; the dusk sun comes through the windows as warm patches on the floor. Lived in, then left.
const IN={
  plank:['#b08a60','#9a7650','#82623f','#634a30'], lino:['#e0d8b8','#c8c09e','#a8b494','#8a9878'],
  carpetA:['#7e8e8c','#6e7e7c','#5e6c6a','#4a5654'], carpetB:['#9a7e86','#866c74','#725a62','#5a4650'],
  tile:['#e4e4dc','#cfd0c8','#b4b8b0','#8e928a'], cap:['#b8b0a0','#a09888','#847c6e','#4a463e'],
  paper:{kitchen:['#d8cca0','#c4b88c','#a89c74','#7e745a'],living:['#a8b094','#949c80','#7a826a','#5c6450'],
         bedroom:['#b4a4b0','#9e8e9a','#847480','#625662'],bath:['#a8c0c4','#94acb0','#7a9296','#5c7074']},
  white:['#f0ece2','#d8d4c8','#b4b0a4','#86847a'], wood:['#a87c50','#8e663e','#724f30','#523822'],
  dark:['#5a4a3e','#463a30','#342a22','#221a14'], fab:['#7e9070','#6a7c5e','#56664c','#3e4a38']
};
function rect3(g,x,y,w,h,r,front){// a box seen from above-front: lit top, shaded front, deep outline right and bottom
  R(g,r[0],x,y,w,h-front);R(g,r[1],x,y+h-front,w,front);R(g,r[2],x,y+h-front,w,1);R(g,r[3],x+w-1,y,1,h);R(g,r[3],x,y+h-1,w,1);R(g,'rgba(255,255,255,.18)',x,y,w,1);}
function dropShadow(g,x,y,w,h){R(g,'rgba(20,14,10,.28)',x+2,y+2,w,h);}
function interior(){const {p,wins}=home();if(p._fine)return p._fine;
  const ins=p.inside,F=LAT.F,Wd=ins.W,Hd=ins.H,[c,g]=LA.mk(Wd*T,Hd*T),at=(x,y)=>x<0||y<0||x>=Wd||y>=Hd?-1:ins.t[y*Wd+x];
  const roomAt=(x,y)=>ins.rooms.filter(r=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h)[0];
  const typeOf=t=>t==='kitchen'?'kitchen':t==='bath'?'bath':t==='living'?'living':'bedroom';
  R(g,'#1e1c18',0,0,Wd*T,Hd*T);
  // floors
  for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const X=x*T,Y=y*T,cd=at(x,y);if(cd===F.WALL||cd===F.BACK)continue;
    const r=roomAt(x,y),k=r?r.type:'hall',h=hsh(x,y,5);
    if(k==='kitchen'){for(let a=0;a<2;a++)for(let b=0;b<2;b++)R(g,(a+b)%2?IN.lino[2]:IN.lino[0],X+a*8,Y+b*8,8,8);R(g,IN.lino[1],X,Y+15,T,1);R(g,IN.lino[1],X+15,Y,1,T);if(h%7===0)R(g,'rgba(90,70,40,.18)',X+3,Y+5,6,3);}
    else if(k==='bath'){R(g,IN.tile[0],X,Y,T,T);for(let i=0;i<T;i+=5){R(g,IN.tile[2],X+i,Y,1,T);R(g,IN.tile[2],X,Y+i,T,1);}R(g,IN.tile[1],X+1,Y+1,3,3);}
    else if(k==='bedroom'){const C=r.x>7&&r.y<5?IN.carpetA:IN.carpetB;R(g,C[1],X,Y,T,T);if((x+y)%2===0){px(g,C[0],X+3,Y+4);px(g,C[0],X+11,Y+12);}else{px(g,C[2],X+7,Y+8);}if(h%9===0)R(g,C[0],X+2,Y+9,7,2);}
    else{const P2=IN.plank;R(g,P2[1],X,Y,T,T);for(let r2=0;r2<T;r2+=4){R(g,P2[2],X,Y+r2+3,T,1);const sx=(x*7+(y*4+r2)*5)%16;R(g,P2[3],X+sx,Y+r2,1,3);if(((x+r2)*3+y)%5===0)R(g,P2[0],X+(sx+4)%12,Y+r2+1,5,1);}}
  }
  // back walls seen face on (rows 0 to 1 at the top, one row above each lower room)
  for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){if(at(x,y)!==F.BACK)continue;const two=y<2;if(two&&y===1)continue;
    const below=roomAt(x,y+(two?2:1)),pp=IN.paper[below?typeOf(below.type):'living'],X=x*T,fy=two?0:y*T,fh=two?32:16;
    R(g,pp[1],X,fy,T,fh);
    // paper pattern: small diamonds in the kitchen, stripes in the living room, sprigs in bedrooms, tile in the bath
    const t=below?typeOf(below.type):'living';
    if(t==='living')for(let i=X+(x%2)*4;i<X+T;i+=8)R(g,pp[2],i,fy+3,2,fh-8);
    else if(t==='kitchen')for(let j=fy+4;j<fy+fh-8;j+=6)for(let i=X+((j/6)%2)*3;i<X+T;i+=6)px(g,pp[2],i,j);
    else if(t==='bath'){for(let j=fy+fh-14;j<fy+fh-3;j+=4)R(g,pp[0],X,j,T,1);}
    else for(let j=fy+5;j<fy+fh-8;j+=7)for(let i=X+((j/7)%2)*4+1;i<X+T;i+=8){px(g,pp[2],i,j);px(g,pp[2],i+1,j+1);}
    R(g,pp[0],X,fy,T,2);if(two)R(g,'#6a5a40',X,fy+fh-12,T,2);R(g,IN.wood[2],X,fy+fh-4,T,3);R(g,IN.wood[1],X,fy+fh-4,T,1);R(g,'rgba(20,14,10,.35)',X,fy+fh,T,2);
    if(!two){R(g,IN.cap[3],X,fy-4,T,4);R(g,IN.cap[1],X,fy-3,T,2);R(g,IN.cap[0],X,fy-3,T,1);}
  }
  // inside walls from above: solid caps with a lit edge
  for(let y=0;y<Hd;y++)for(let x=0;x<Wd;x++){const cd=at(x,y),X=x*T,Y=y*T;
    if(cd===F.WALL){if(x===0||x===Wd-1||y===Hd-1){R(g,'#2a2824',X,Y,T,T);R(g,IN.cap[3],X+(x===0?T-3:0),Y,3,T);continue;}
      R(g,IN.cap[3],X+2,Y,12,T);R(g,IN.cap[1],X+3,Y,10,T);R(g,IN.cap[0],X+3,Y,3,T);R(g,IN.cap[2],X+11,Y,2,T);R(g,'rgba(20,14,10,.3)',X+14,Y,2,T);}
    if(cd===F.IDOOR){const vert=at(x,y-1)===F.WALL||at(x,y+1)===F.WALL||at(x,y-1)===F.BACK;
      if(vert){R(g,IN.plank[2],X+3,Y,10,T);R(g,IN.cap[3],X+2,Y,12,2);R(g,IN.cap[0],X+3,Y,10,1);R(g,IN.cap[3],X+2,Y+T-2,12,2);R(g,IN.wood[2],X+3,Y+7,10,2);}
      else{R(g,IN.wood[2],X+2,Y+T-3,12,2);}}
    if(cd===F.EXIT){R(g,'#2a2824',X,Y,T,T);R(g,IN.wood[1],X+2,Y,12,3);R(g,'#e0c890',X+3,Y+3,10,13);R(g,'rgba(232,200,140,.25)',X+3,Y-10,10,10);R(g,IN.wood[3],X+2,Y+3,1,13);R(g,IN.wood[3],X+13,Y+3,1,13);}
  }
  // windows: frame, dusk sky, curtains, a sill; the low sun falls through them onto the floor
  wins.forEach((wx,i)=>{R(g,IN.wood[3],wx-1,3,28,20);R(g,IN.white[1],wx,4,26,18);
    for(let j=0;j<14;j++)R(g,j<5?'#e8a868':j<9?'#c88a78':'#8a7088',wx+2,6+j,22,1);
    R(g,'#3e3a4a',wx+2,15,22,5);for(let k=0;k<22;k+=5)R(g,'#2e2a38',wx+2+k,13+(k%3),3,7);
    R(g,IN.white[2],wx+12,6,2,14);R(g,IN.white[2],wx+2,12,22,1);
    R(g,IN.white[0],wx-2,21,30,2);R(g,IN.white[3],wx-2,23,30,1);
    const cu=i?['#c8a0a8','#a88088','#86646c']:['#d8c890','#bca870','#9a8a58'];
    R(g,cu[0],wx-3,2,5,19);R(g,cu[1],wx+1,3,1,18);R(g,cu[0],wx+24,2,5,17);R(g,cu[2],wx+27,3,1,16);R(g,IN.dark[1],wx-4,2,36,1);
    g.fillStyle='rgba(255,200,130,.16)';g.beginPath();g.moveTo(wx+2,33);g.lineTo(wx+24,33);g.lineTo(wx+46,76);g.lineTo(wx+24,76);g.fill();});
  // furniture
  const draw={
    fridge:(X,Y)=>{dropShadow(g,X+1,Y-6,14,22);rect3(g,X+1,Y-8,14,23,IN.white,15);R(g,IN.white[2],X+1,Y+1,14,1);R(g,IN.white[3],X+12,Y-4,1,4);R(g,IN.white[3],X+12,Y+4,1,6);
      R(g,'#e8e0c8',X+3,Y+3,6,7);R(g,'#c8503a',X+4,Y+5,2,2);R(g,'#4e7aa0',X+6,Y+6,2,3);R(g,'#e8c860',X+4,Y-5,2,2);R(g,'#4e9a6a',X+7,Y-4,2,2);},
    stove:(X,Y)=>{dropShadow(g,X+1,Y,14,15);rect3(g,X+1,Y-2,14,17,IN.white,10);[[3,0],[9,0],[3,4],[9,4]].forEach(([a,b])=>{R(g,'#3a3a38',X+a,Y-1+b,4,3);px(g,'#6a6a64',X+a+1,Y+b);});
      R(g,'#2a2a28',X+3,Y+8,10,5);R(g,'#5a5e60',X+4,Y+9,4,2);R(g,IN.white[3],X+3,Y+6,10,1);R(g,'#8a3a2a',X+5,Y-2,6,1);},
    counter:(X,Y,w)=>{dropShadow(g,X,Y,w*T,15);R(g,'#c8c4b4',X,Y-1,w*T,4);R(g,'#e0dccc',X,Y-1,w*T,1);rect3(g,X,Y+3,w*T,12,IN.wood,12);
      for(let i=0;i<w*2;i++){R(g,IN.wood[2],X+i*8,Y+3,1,11);R(g,'#d8c890',X+i*8+5,Y+6,2,1);}
      R(g,'#c8503a',X+3,Y-4,4,5);R(g,'#e8e0c8',X+3,Y-3,4,1);R(g,'#8a9a9a',X+9,Y-3,3,4);R(g,IN.wood[0],X+16,Y-2,9,3);R(g,IN.wood[2],X+16,Y+1,9,1);},
    wallcab:(X,Y,w)=>{rect3(g,X,Y+3,w*T,11,IN.wood,11);for(let i=0;i<w*2;i++){R(g,IN.wood[2],X+i*8,Y+3,1,10);R(g,'#d8c890',X+i*8+5,Y+9,2,1);}
      R(g,IN.dark[2],X+8,Y+4,7,9);R(g,IN.wood[1],X+15,Y+4,2,10);R(g,'#e8e0c8',X+9,Y+8,2,4);},
    pantry:(X,Y)=>{dropShadow(g,X+1,Y-6,14,21);rect3(g,X+1,Y-8,14,23,IN.wood,22);R(g,IN.dark[2],X+3,Y-6,10,19);
      for(let j=0;j<3;j++){R(g,IN.wood[0],X+3,Y-2+j*6,10,1);}R(g,'#c8503a',X+4,Y-5,2,3);R(g,'#e8d070',X+9,Y+6,2,2);R(g,IN.wood[1],X+13,Y-6,3,19);},
    table:(X,Y,w)=>{dropShadow(g,X+1,Y+1,w*T-2,12);rect3(g,X+1,Y-1,w*T-2,10,IN.wood,3);R(g,IN.wood[3],X+3,Y+9,2,5);R(g,IN.wood[3],X+w*T-5,Y+9,2,5);
      R(g,'#e8e4d8',X+6,Y+1,6,4);R(g,'#c8c4b4',X+6,Y+5,6,1);R(g,'#f0ece2',X+17,Y,8,6);R(g,'#6a6a64',X+18,Y+1,6,1);R(g,'#6a6a64',X+18,Y+3,4,1);
      // a chair pushed back, and one knocked over
      rect3(g,X-6,Y,6,9,IN.wood,3);R(g,IN.wood[2],X-6,Y-4,1,5);R(g,IN.wood[2],X+w*T+2,Y+8,9,4);R(g,IN.wood[3],X+w*T+2,Y+12,9,1);R(g,IN.wood[2],X+w*T+10,Y+5,2,7);},
    bed:(X,Y,w,h)=>{const W2=w*T,H2=h*T;dropShadow(g,X+1,Y,W2-2,H2-2);rect3(g,X+1,Y-4,W2-2,6,IN.wood,3);
      const bl=X>8*T&&Y<5*T?['#7e9aa0','#6a868c','#567276','#3e5458']:['#a87a8a','#926676','#7a5262','#5a3a48'];
      R(g,'#e8e4d8',X+2,Y+2,W2-4,H2-3);R(g,'#f4f0e8',X+4,Y+3,W2-8,6);R(g,'#c8c4b4',X+4,Y+8,W2-8,1);
      R(g,bl[1],X+2,Y+11,W2-4,H2-12);R(g,bl[0],X+2,Y+11,W2-4,3);R(g,bl[2],X+2,Y+H2-3,W2-4,2);R(g,bl[3],X+W2-3,Y+11,1,H2-12);
      for(let i=X+6;i<X+W2-4;i+=7)R(g,bl[2],i,Y+15,1,H2-18);R(g,bl[0],X+5,Y+18,9,2);R(g,bl[0],X+W2-12,Y+12,8,2);},
    stand:(X,Y)=>{dropShadow(g,X+2,Y+2,12,12);rect3(g,X+2,Y,12,13,IN.wood,6);R(g,'#d8c890',X+7,Y+9,2,1);R(g,'#3a3a38',X+4,Y+1,4,3);R(g,'#e85a3a',X+5,Y+2,2,1);
      R(g,'#e8dcb0',X+8,Y-6,6,5);R(g,'#c8bc90',X+8,Y-2,6,1);R(g,'#9a8a6a',X+10,Y-1,2,2);},
    closet:(X,Y,w)=>{rect3(g,X,Y+1,w*T,15,IN.wood,15);R(g,IN.wood[2],X+w*T/2,Y+2,1,13);R(g,IN.dark[2],X+w*T/2+1,Y+2,w*T/2-3,13);
      R(g,'#5a7a9a',X+w*T/2+2,Y+3,3,9);R(g,'#c8503a',X+w*T/2+6,Y+3,3,8);R(g,'#d8d4c8',X+w*T/2+10,Y+3,3,10);R(g,'#d8c890',X+w*T/2-3,Y+8,1,2);},
    dresser:(X,Y)=>{rect3(g,X+1,Y+2,14,14,IN.wood,14);for(let j=0;j<3;j++){R(g,IN.wood[2],X+1,Y+6+j*4,14,1);R(g,'#d8c890',X+7,Y+4+j*4,2,1);}},
    lamp:(X,Y)=>{LA.shadow(g,X+9,Y+14,5,.25);R(g,'#4a4038',X+7,Y+2,2,12);R(g,'#3a322a',X+5,Y+13,6,2);R(g,'#e8dcb0',X+4,Y-4,8,6);R(g,'#c8bc90',X+4,Y+1,8,1);R(g,'#fff0c8',X+5,Y-3,3,1);},
    couch:(X,Y,w)=>{const C=IN.fab,W2=w*T;dropShadow(g,X+1,Y+2,W2-2,13);R(g,C[2],X+1,Y-2,W2-2,6);R(g,C[1],X+1,Y-2,W2-2,2);
      rect3(g,X+1,Y+4,W2-2,10,C,4);for(let i=1;i<3;i++)R(g,C[2],X+i*W2/3,Y+4,1,6);rect3(g,X,Y,4,14,C,4);rect3(g,X+W2-4,Y,4,14,C,4);
      R(g,'#c8a060',X+W2-16,Y+3,9,6);R(g,'#a8803e',X+W2-16,Y+8,9,1);R(g,'#e8d090',X+W2-15,Y+4,2,4);},
    tv:(X,Y)=>{dropShadow(g,X+1,Y,14,15);rect3(g,X+1,Y+6,14,9,IN.wood,5);rect3(g,X+2,Y-6,12,12,IN.dark,3);R(g,'#2a3434',X+3,Y-5,9,7);R(g,'#4a5a5a',X+4,Y-4,3,2);
      R(g,'#8a8a84',X+12,Y-4,1,1);R(g,'#8a8a84',X+12,Y-2,1,1);R(g,'#6a6a64',X+5,Y-10,1,4);R(g,'#6a6a64',X+10,Y-11,1,5);},
    rug:(X,Y,w,h)=>{const W2=w*T,H2=h*T;R(g,'#8a3a2a',X+1,Y+2,W2-2,H2-4);R(g,'#c89a50',X+3,Y+4,W2-6,H2-8);R(g,'#8a3a2a',X+5,Y+6,W2-10,H2-12);
      for(let i=X+8;i<X+W2-8;i+=6)for(let j=Y+9;j<Y+H2-8;j+=6){R(g,'#c89a50',i,j,2,2);px(g,'#3e4a6a',i+3,j+3);}
      for(let i=X+1;i<X+W2-1;i+=2){px(g,'#e8d8b0',i,Y+1);px(g,'#e8d8b0',i,Y+H2-2);}R(g,'#c89a50',X+W2-14,Y+H2-8,8,3);},
    medcab:(X,Y)=>{R(g,IN.white[1],X+3,Y+2,10,11);R(g,'#a8c0c8',X+4,Y+3,8,8);R(g,'#e0eef0',X+5,Y+4,2,3);R(g,IN.white[3],X+3,Y+12,10,1);},
    toilet:(X,Y)=>{dropShadow(g,X+3,Y+1,10,13);rect3(g,X+4,Y-2,8,6,IN.white,2);g.fillStyle=IN.white[0];g.beginPath();g.ellipse(X+8,Y+9,5,5,0,0,7);g.fill();g.fillStyle=IN.white[2];g.beginPath();g.ellipse(X+8,Y+9,3,3,0,0,7);g.fill();R(g,'#9ab0b8',X+7,Y+9,2,2);},
  };
  ins.furn.forEach(f=>{const fn=draw[f.k];if(fn)fn(f.x*T,f.y*T,f.w,f.h);});
  // a bathtub along the bath's far wall
  const bath=ins.rooms.filter(r=>r.type==='bath')[0];if(bath){const X=(bath.x+bath.w-1)*T,Y=(bath.y+1)*T;dropShadow(g,X+1,Y,14,30);rect3(g,X+1,Y-2,14,32,IN.white,3);R(g,'#c8d8dc',X+3,Y,10,27);R(g,'#a8bcc0',X+3,Y,10,2);R(g,'#8a8a84',X+7,Y,2,2);}
  // things on the walls: family photos and a stopped clock in the living room, a calendar in the kitchen
  const liv=ins.rooms.filter(r=>r.type==='living')[0];if(liv){const fy=(liv.y-1)*T;[[liv.x*T+20,fy+2,7,8],[liv.x*T+30,fy+3,6,6],[liv.x*T+60,fy+3,8,6]].forEach(([x,y,w,h])=>{R(g,IN.wood[3],x,y,w,h);R(g,'#c8b89a',x+1,y+1,w-2,h-2);R(g,'#7a6a5a',x+2,y+2,w-4,h-4);});
    g.fillStyle=IN.white[0];g.beginPath();g.arc(liv.x*T+48,fy+7,4,0,7);g.fill();R(g,'#2a2a28',liv.x*T+48,fy+4,1,3);R(g,'#2a2a28',liv.x*T+48,fy+7,3,1);}
  const kit=ins.rooms.filter(r=>r.type==='kitchen')[0];if(kit){const x=kit.x*T+2,y=10;R(g,'#f0ece2',x,y,8,10);R(g,'#c8503a',x,y,8,3);for(let j=0;j<3;j++)for(let i=0;i<3;i++)px(g,'#8a8a84',x+1+i*2,y+4+j*2);R(g,'#c8503a',x+5,y+6,2,2);}
  // left behind: mail inside the front door, shoes, a coat on the floor, a laundry basket, a dead plant
  const ex=ins.exit;if(ex){const X=ex.x*T,Y=(ex.y-1)*T;R(g,'#e8e4d8',X+2,Y+8,6,4);R(g,'#d8d0b8',X+6,Y+10,6,4);R(g,'#c8503a',X+8,Y+11,2,1);R(g,'#f0ece2',X-3,Y+12,5,3);
    R(g,'#3a3a40',X+14,Y+10,4,2);R(g,'#3a3a40',X+15,Y+13,4,2);}
  if(liv){const X=(liv.x+liv.w-1)*T,Y=(liv.y)*T;R(g,'#8a6a48',X+5,Y+3,8,9);R(g,'#6a4e34',X+5,Y+11,8,1);R(g,'#5a4a2e',X+8,Y-1,1,4);R(g,'#7a6a3a',X+6,Y,2,1);R(g,'#7a6a3a',X+9,Y-2,2,1);}
  const bed2=ins.rooms.filter(r=>r.type==='bedroom'&&r.y>4)[0];if(bed2){const X=bed2.x*T,Y=(bed2.y+2)*T;R(g,'#5a7a9a',X+2,Y+6,9,4);R(g,'#46647e',X+2,Y+9,9,1);R(g,'#d8d4c8',X+4,Y+4,5,3);}
  p._fine=c;return c;}

function house(g,top,night,stage){const {p,wins}=home();g.drawImage(interior(),0,top);
  const at=(fn,...a)=>{g.save();g.translate(0,top);fn(g,...a);g.restore();};
  at(boardUp,wins[0]);
  if(stage==='sleep'){at(boardUp,wins[1]);at(blackout,wins[1]);}
  at(workbench,1*T,4*T);at(crate,6*T,4*T);at(stove,6*T,8*T,night);at(canAlarm,p.inside.exit.x*T,p.inside.exit.y*T);at(canAlarm,7*T,7*T);
  return {p,wins};}
function me(g,top,x,y,face){const s=survivor(face);const sx=x*T-1,sy=top+y*T-14;LA.shadow(g,sx+9,sy+28,6,.38);g.drawImage(s.c,sx,sy);return s;}
function hudTabs(g,W,o){const s=survivor('down'),pt=LA.portrait(Object.assign({mood:o.mood||'ok'},s.d));
  const hh=LA.hud(g,W,{portrait:pt,food:o.food,hp:o.hp,rest:o.rest,san:o.san,day:3,clock:o.clock,season:'FALL',seasonCol:'#c87a3a'});
  // the place tab carries the home mark once it's your hideout
  g.font='12px VT323';g.textBaseline='top';const t='18 BIRCH ST',tw=g.measureText(t).width+20;R(g,'#14181a',3,hh+1,tw,12);R(g,P.warm,3,hh+12,tw,1);
  const hx=7,hy=hh+3;R(g,P.warm,hx+1,hy+4,7,5);for(let i=0;i<5;i++)R(g,P.warm,hx+4-i,hy+i,1+i*2,1);R(g,'#14181a',hx+4,hy+6,2,3);
  g.fillStyle=P.warm;g.fillText(t,19,hh+1);
  g.fillStyle=P.text;g.fillText('HIDEOUT',tw+8,hh+1);return hh+14;}

function chips(g,x,y,parts){let cx=x;parts.forEach(p=>{const tool=p[1]==='tool',have=tool?p[2]>0:p[2]>=p[1];
  const t=tool?p[0]:p[0]+' '+Math.min(p[2],p[1])+'/'+p[1];g.font='12px VT323';const cw=g.measureText(t).width+14;
  R(g,have?'#e2c48e':'#e8cfc4',cx,y,cw,13);R(g,have?K[2]:RED,cx,y+12,cw,1);
  if(have){R(g,INK,cx+3,y+7,2,1);R(g,INK,cx+4,y+8,1,1);R(g,INK,cx+5,y+4,1,4);R(g,INK,cx+6,y+3,1,2);}
  else{g.strokeStyle=RED;g.lineWidth=1;g.beginPath();g.moveTo(cx+2.5,y+3.5);g.lineTo(cx+7.5,y+8.5);g.moveTo(cx+7.5,y+3.5);g.lineTo(cx+2.5,y+8.5);g.stroke();}
  g.fillStyle=have?INK:RED;g.fillText(t,cx+10,y);cx+=cw+4;});}
function button(g,x,y,t,on){g.font='8px "Press Start 2P"';const w=g.measureText(t).width+14;R(g,'rgba(60,40,20,.35)',x+1,y+1,w,15);R(g,'#e2c48e',x,y,w,15);R(g,K[3],x,y+14,w,1);
  if(on){g.strokeStyle=P.cyan;g.lineWidth=2;g.strokeRect(x-1,y-1,w+2,17);}g.fillStyle=INK;g.fillText(t,x+7,y+4);return w;}
function help(g,W,H,t){R(g,'#101416',0,H-13,W,13);g.font='12px VT323';g.fillStyle='#c8ccc0';g.fillText(t,(W-g.measureText(t).width)/2,H-13);}

function build(g,W,H){
  const top=hudTabs(g,W,{clock:'6:40 PM',food:58,hp:76,rest:52,san:64});
  const {wins}=house(g,top,false,'build');
  // dusk through the windows: a warm low light on the floor, and the room a touch dim
  R(g,'rgba(40,30,40,.18)',0,top,W,160);
  me(g,top,(wins[1]/T|0)+1,2,'up');
  usable(g,wins[1]-3,top+2,32,22);
  // the Build list (Start → Build, or A at a wall, window or floor tile in your hideout)
  const ph=112,py=H-13-ph-2;LA.cardboard(g,4,py,W-8,ph);LA.tape(g,W-30,py-2,20,5);
  g.textBaseline='top';g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('BUILD HERE',12,py+7);
  g.font='16px VT323';g.fillStyle=INK;const wh='Bedroom window';g.fillText(wh,W-12-g.measureText(wh).width,py+5);
  // a build you can make: white, with Make
  let x=10,y=py+20,w=W-20,h=64;R(g,'rgba(60,40,20,.35)',x+2,y+2,w,h);R(g,PAPER,x,y,w,h);R(g,PAPERD,x,y+h-1,w,1);R(g,PAPERD,x+w-1,y,1,h);
  g.strokeStyle=P.cyan;g.lineWidth=2;g.strokeRect(x-1,y-1,w+2,h+2);R(g,P.cyan,x-6,y+5,3,7);px(g,P.cyan,x-3,y+8);
  g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('BOARD-UP',x+6,y+5);g.font='12px VT323';g.fillStyle=INK;const k1='30 min · workbench';g.fillText(k1,x+w-6-g.measureText(k1).width,y+3);
  chips(g,x+6,y+16,[['Scrap wood',2,3],['Nails',4,9],['Hammer','tool',1]]);
  g.font='16px VT323';g.fillStyle=INK;g.fillText('Blocks this window: 40 health.',x+6,y+28);
  const bw=button(g,x+6,y+h-19,'MAKE',true);g.font='12px VT323';g.fillStyle=INK;g.fillText('Uses 2 scrap wood, 4 nails',x+6+bw+8,y+h-17);
  // the next one, which you can't make yet: kraft, what's missing in red
  y+=h+6;h=py+ph-y-3;R(g,'rgba(60,40,20,.35)',x+2,y+2,w,h);R(g,K[0],x,y,w,h);R(g,K[2],x,y+h-1,w,1);
  g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('BLACKOUT COVERS',x+6,y+4);g.font='12px VT323';g.fillStyle=INK;const k2='30 min';g.fillText(k2,x+w-6-g.measureText(k2).width,y+2);
  if(h>24)chips(g,x+6,y+15,[['Rags',2,0],['Nails',4,9]]);
  help(g,W,H,'Up/Down pick   A make   B back');
}

function sleep(g,W,H){
  const top=58;
  const {wins}=house(g,top,true,'sleep');
  const s=me(g,top,11,4,'down');
  // night inside: your few tiles and the stove's glow. The boarded, blacked-out windows let nothing out.
  StudioLight.night(g,{dark:'#0c101a',alpha:.8,warm:'#8a6a4a',pools:[[11*T+8,top+4*T+4,3.5*T],[6*T+8,top+8*T+6,2.6*T]]});
  stove(g,6*T,top+8*T,true);
  R(g,'#0c0e10',0,0,W,top);hudTabs(g,W,{clock:'10:30 PM',food:70,hp:78,rest:31,san:60,mood:'tired'});
  // the Sleep card (Start → Sleep)
  const ph=112,py=H-13-ph-2;LA.cardboard(g,4,py,W-8,ph);LA.tape(g,W-30,py-2,20,5);
  g.textBaseline='top';g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('SLEEP',12,py+7);
  g.font='16px VT323';g.fillStyle=INK;const wh='In your hideout';g.fillText(wh,W-12-g.measureText(wh).width,py+2);
  // hours: a row of 10 pips, 8 picked; the number big in the middle
  const hrs=8,cy=py+23;g.font='16px "Press Start 2P"';const t=hrs+' HOURS';const tw=g.measureText(t).width;
  g.fillStyle=INK;g.fillText(t,(W-tw)/2,cy);g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('◀',(W-tw)/2-18,cy+4);g.fillText('▶',(W+tw)/2+10,cy+4);
  const pw=17,px0=(W-10*pw)/2;for(let i=0;i<10;i++){const on=i<hrs;R(g,on?INK:K[2],px0+i*pw,cy+21,pw-4,5);if(i===7)R(g,RED,px0+i*pw,cy+27,pw-4,2);}
  g.font='16px VT323';const l1='Full rest. Wake at 6:30 AM.';g.fillStyle=INK;g.fillText(l1,(W-g.measureText(l1).width)/2,cy+31);
  g.font='16px VT323';const l2='Can alarm on the front door.';g.fillText(l2,(W-g.measureText(l2).width)/2,cy+47);
  const b1=g.measureText('x').width;let bx=W/2-60;const w1=button(g,bx,py+ph-20,'SLEEP',true);button(g,bx+w1+12,py+ph-20,'NOT YET',false);
  help(g,W,H,'Left/Right hours   A sleep   B back');
}

function crateScreen(g,W,H){
  R(g,'#101416',0,0,W,H);
  // the header: the crate and your bag as pages, like the Bag's (mockup 07)
  R(g,P.card,0,0,W,20);R(g,'#4e5854',0,20,W,1);g.textBaseline='top';g.font='8px "Press Start 2P"';g.fillStyle=P.dim;g.fillText('<L',4,6);g.fillText('R>',W-20,6);
  const tabs=[['CRATE',1],['BAG',0]];let tw=0;tabs.forEach(([t])=>tw+=g.measureText(t).width+16);let tx=Math.round((W-tw+6)/2);
  tabs.forEach(([t,o])=>{const w=Math.round(g.measureText(t).width)+10;R(g,o?P.cardHi:P.card,tx,3,w,15);if(o)R(g,P.cyan,tx,16,w,2);g.fillStyle=o?P.warm:P.dim;g.fillText(t,tx+5,7);tx+=w+6;});
  g.font='12px VT323';g.fillStyle='#c8ccc0';const cl='Clock stopped · Day 3 · 7:05 PM';g.fillText(cl,(W-g.measureText(cl).width)/2,23);
  // the crate's 12 slots
  const py=39,s=30,gap=4,gx=10,ph=20+3*(s+gap)+6;LA.cardboard(g,4,py,W-8,ph);LA.tape(g,W-30,py-2,20,5);
  g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('STORAGE CRATE',gx,py+8);
  const items=[['beans',4],['water',3],['wood',3],['nails',9],['bandage',2],['rags',1],['whiskey',1],['ducttape',1],['cans',3],null,null,null];
  items.forEach((it,i)=>{const x=gx+(i%4)*(s+gap),y=py+22+((i/4)|0)*(s+gap);
    R(g,'rgba(60,40,20,.35)',x+1,y+1,s,s);R(g,it?'#e2c48e':K[2],x,y,s,s);R(g,K[3],x,y+s-1,s,1);R(g,K[3],x+s-1,y,1,s);R(g,K[0],x,y,s,1);R(g,K[0],x,y,1,s);
    if(!it){for(let k=x+3;k<x+s-3;k+=3){px(g,K[3],k,y+3);px(g,K[3],k,y+s-4);}return;}
    icon(g,it[0],x+5,y+3);if(it[1]>1){g.font='12px VT323';g.fillStyle=INK;const t='x'+it[1];g.fillText(t,x+s-g.measureText(t).width-2,y+s-11);}
    if(i===3){g.strokeStyle=P.cyan;g.lineWidth=2;g.strokeRect(x-1,y-1,s+2,s+2);}});
  // right column: how full it is, and your bag's room, so you know before you move things
  const rx=gx+4*(s+gap)+6;g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('ROOM',rx,py+8);
  g.font='16px VT323';g.fillStyle=INK;[['Crate','9 of 12'],['Your bag','7 of 10']].forEach(([a,b],k)=>{g.fillText(a,rx,py+20+k*34);g.fillText(b,rx,py+33+k*34);});
  // the picked thing's card
  const cy=py+ph+6,ch=H-16-cy;LA.cardboard(g,4,cy,W-8,ch);
  nailsIcon(g,10,cy+4);g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('NAILS',32,cy+7);
  g.font='16px VT323';g.fillStyle=INK;g.fillText('Part · 1 slot · 9 here',32,cy+15);
  g.font='16px VT323';LA.wrap(g,'A nail bat takes 4. Each build that needs nails takes 4, and fixing a board takes 1.',W-28).slice(0,Math.max(1,Math.floor((ch-50)/13))).forEach((t,k)=>g.fillText(t,12,cy+28+k*13));
  let bx=12;const by=cy+ch-22;bx+=button(g,bx,by,'TO BAG',true)+10;button(g,bx,by,'DROP',false);
  help(g,W,H,'A use   B back   L/R page');
}

// shared with mockup 12 (the attack), which draws on the same house
window.LAH={home,interior,survivor,plank,boardUp,blackout,canAlarm,workbench,crate,stove,usable,icon,hudTabs,button,help,me};
window.drawHideout=function(cv,page){
  const W=cv.width,H=cv.height,g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.textBaseline='top';
  R(g,'#0c0e10',0,0,W,H);
  ({build,sleep,crate:crateScreen}[page]||build)(g,W,H);
};
})();
