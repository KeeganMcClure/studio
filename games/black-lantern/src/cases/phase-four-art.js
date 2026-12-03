// Black Lantern · cases/phase-four-art.js · Phase Four's art (spec 032 part A, Dec 3, 2026). Exposes window.PFA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, houses and cars, interiors, and kit 23, which this case
// draws first: fresh sod and the dry hills, the tract house in four floor plans, the staked young tree, a house in framing
// at three stages, building-site props, the mailbox kiosk, survey flags, and wildfire smoke haze), painted with Black
// Lantern's palette. This file adds the case's own pieces: the Brightwater Meadows entry sign, the model home with its
// sales office in the garage, the Phase 4 billboard, the cul-de-sacs, the construction trailer, the finished house on
// Phase 4 (night only), the rooms inside, the wrong doors on their walls, the townsfolk on the map and in the dialog box,
// Big Hat's briefing place (a display motorhome on an RV dealership lot after hours) and the keepsake. Season 2's yellow
// creep goes on top from creep.js (window.BLC), between middle and late strength (spec 032: middle to late).
// Part B (Dec 3, 2026) adds the rest of the case's places and props: the back lot, the neighbors' extra rooms, the far
// wrong-door place, the house's back-wall pieces, more townsfolk faces, and a variant key (M.v) on the still-layer cache.
// Its battle sprites live in cases/phase-four-battle-art.js (window.PFB).
// Late August under wildfire smoke (spec 032, Art): smoke-orange light, new sod green against dry brown hills, stucco
// beige and greige houses all alike, survey-flag pink on the bare lots.
//
//   PFA.paint(M)             the map's still layer -> {c, glows}; PFA.props(M) its standing pieces, sorted with people
//   PFA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   PFA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   PFA.fx(ctx, o)           light and air after the light pass: the smoke haze outdoors (clear round the party, the
//                            people and the lamps' pools), then the yellow creep
//   PFA.rv                   Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// Phase Four's accent colors (spec 032, Art: smoke orange, sod green, stucco beige, survey-flag pink), on top of the base
// palette:
const PF_ACCENT={smoke:'#d98a4a',sod:'#5e8a34',stucco:'#d8c8a8',greige:'#b8b0a0',grey:'#a8a8a4',flag:'#ff6fa0',
 sky:'#e0a060',skyTop:'#a85a3a',pallid:'#e6da8c',tarnished:'#b0962e',dirt:'#a88a68',pond:'#4a6a4a',vinyl:'#e8e0cc'};
window.PFA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=PF_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'midLate';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
const conc=(x,y)=>(x%32===0||y%32===0)?'#9a968c':['#c4c0b4','#bebaae','#c8c4b8'][(hsh(x>>1,y>>1,1105)*3)|0];
const GP={g:(x,y)=>K.sod(x,y,T,{dry:hsh(x>>5,y>>4,1101)<.07}),a:(x,y)=>K.asphalt(x,y,T),',':conc,d:(x,y)=>K.dryDirt(x,y,T),r:(x,y)=>K.dirtRoad(x,y,T),
 h:(x,y)=>K.dryHill(x,y,T),p:(x,y)=>{const n=hsh(x>>1,y>>1,1102);return n<.06?'#7a9a6a':n<.5?A.pond:shade(A.pond,-.08)},q:(x,y)=>K.concrete(x,y,T),
 n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'tile'),w:(x,y)=>K.floor(x,y,T,'wood')};
const SOFT=new Set('gdh'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+(M.v||'');if(still[key])return still[key];   // M.v: a map's own variant (a door shut)
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.g)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // curbs where a sidewalk or a lawn meets the road; the road's center line on the long streets
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if((a===','||a==='g')&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#dcd8cc');F(g,tx*T,ty*T+T-1,T,1,'#3a3640')}
  if(a==='a'&&(b===','||b==='g')){F(g,tx*T,ty*T+T-1,T,1,'#3a3640');F(g,tx*T,ty*T+T,T,1,'#dcd8cc')}
  if(a===','&&b==='r'){F(g,tx*T,ty*T+T-2,T,2,'#d8d4c8');F(g,tx*T,ty*T+T,T,1,'rgba(60,40,30,.4)')}
  if(a==='r'&&b===','){F(g,tx*T,ty*T+T-1,T,1,'rgba(60,40,30,.4)');F(g,tx*T,ty*T+T,T,2,'#d8d4c8')}}
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(40,26,24,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','bulb','dirtbulb','pond']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(40,24,24,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(40,24,24,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
// a vinyl privacy fence, side on, in a gap between houses
function sideFence(g,x0,x1,fb){const h=.85*T;F(g,x0,fb-h,x1-x0,h,A.vinyl);F(g,x0,fb-h,x1-x0,2,shade(A.vinyl,.2));for(let x=x0;x<x1;x+=6)F(g,x,fb-h,1,h,shade(A.vinyl,-.14));F(g,x0,fb-2,x1-x0,2,'rgba(40,24,24,.25)')}
// the house colors down a street: beige, greige, a grey (spec 032: stucco beige; houses all alike)
const HCOL=[A.stucco,A.greige,A.grey];
// a window seen from inside: smoke-orange sky by day over the next house's wall; dark at night
function inWin(g,x,y,w,h,M,o={}){const N=isNight(M);F(g,x-2,y-2,w+4,h+4,'#f0ece0');
 if(N){F(g,x,y,w,h,o.lit?CR.lamp('#f0e0a0','late'):'#0e0c16');if(o.next)F(g,x+w*.55,y+h*.3,w*.45,h*.7,'#16141c')}
 else{const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,A.skyTop);gr.addColorStop(1,A.sky);g.fillStyle=gr;g.fillRect(x,y,w,h);
  if(o.next){F(g,x+w*.5,y+h*.25,w*.5,h*.75,shade(A.greige,-.05));for(let yy=y+h*.25;yy<y+h;yy+=3)F(g,x+w*.5,yy,w*.5,1,shade(A.greige,-.15))}
  if(o.dirt){F(g,x,y+h*.7,w,h*.3,A.dirt);for(let i=0;i<w;i+=5)F(g,x+i,y+h*.68,2,2,'#7a6a50')}}
 F(g,x+w/2,y,1,h,'#f0ece0');for(let yy=y;yy<y+h*.35;yy+=2)F(g,x,yy,w,1,N?'#2a2632':'#ece6d8');F(g,x-3,y+h+1,w+6,2,'#e0d8c8')}
// a door in the back wall: frame, slab, knob. ajar: a dark gap down one side (at night a thin bright line under it)
function wallDoor(g,x,w,M,col,o={}){const y=.55*T,h=3*T-y,N=isNight(M);F(g,x-2,y-2,w+4,h+2,'#f4f0e6');F(g,x,y,w,h,col);F(g,x,y,w,2,shade(col,.2));
 if(o.bifold){F(g,x+w/2,y,1,h,shade(col,-.3));F(g,x+w/4,y,1,h,shade(col,-.15));F(g,x+3*w/4,y,1,h,shade(col,-.15))}
 else{F(g,x+3,y+5,w-6,h*.36,shade(col,-.06));F(g,x+3,y+h*.5,w-6,h*.4,shade(col,-.06));F(g,x+w-5,y+h*.52,2,2,'#c8b070')}
 if(o.ajar){F(g,x+w-3,y,3,h,'#08060c');if(N){F(g,x,3*T-2,w,2,CR.lamp('#fff4d0','late'));F(g,x+w-2,y,1,h,CR.lamp('#fff4d0','late'))}}
 F(g,x-2,3*T-1,w+4,1,'#3a3046')}
const STILL={
 // ---- outdoors: the smoky sky, the dry hills, the back fences ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);K.smokeSky(g,x0,x1,0,fb,{sun:[x0+(x1-x0)*.72,fb*.32],night:N});
  K.hills(g,x0,x1,fb,T,{h:1.2*T,far:N?'#1a1418':shade(A.smoke,.1),seed:M.w});if(N){g.fillStyle='rgba(10,8,16,.55)';g.fillRect(x0,fb-1.4*T,x1-x0,1.4*T)}
  // a power line along the hills
  for(let x=x0+30;x<x1;x+=110){F(g,x,fb-1.4*T,1,1.2*T,N?'#141018':'#5a4038');F(g,x-4,fb-1.3*T,9,1,N?'#141018':'#5a4038')}
  if(M.id==='streets')sideFence(g,x0,x1,3*T+.9*T)},
 // a tract house from kit 23; p.plan, p.col; at night some lit, the Okafors' always, every porch light on (pallid)
 house(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),lit=N&&(p.own||hsh(p.x,p.y,1111)<.5);
  const r=K.tractHouse(g,x0+2,x1-2,y0+2,fb,T,p.plan,{col:HCOL[p.col|0],lit,dark:N&&!lit,porch:true,seed:p.x});
  r.glows.forEach(gl=>glows.push(N?gl:[gl[0],gl[1],gl[2],.12]));
  sideFence(g,x1-1,x1+T+1,fb-T*.2);
  if(p.garageUp){const[a,b]=r.garage;F(g,a,fb-1.3*T,b-a,1.3*T,N?'#1a1414':'#3a3030');F(g,a,fb-1.3*T,b-a,4,'#e8e4d8');F(g,a+6,fb-.9*T,12,.9*T,'#8a7a6a');F(g,b-18,fb-.5*T,10,.5*T,'#5a6a7a');if(N)glows.push([(a+b)/2,fb-.6*T,T*1.4,.45])}
  if(p.chalk){const gx=x0+(p.plan===1||p.plan===3?0:4*T);CR.sign(g,'chalk',gx+2*T+3,fb+1.2*T,{shape:2,col:'#d8cc8a'});
   // the rest of the chalk: a hopscotch, a sun and a house with too many windows
   for(let i=0;i<4;i++){g.strokeStyle='rgba(240,236,228,.7)';g.strokeRect(gx+T*.3,fb+T*.2+i*7,7,7)}
   g.strokeStyle='rgba(240,200,120,.75)';g.beginPath();g.arc(gx+1.4*T,fb+.6*T,4,0,6.283);g.stroke();
   F(g,gx+.9*T,fb+1.25*T,14,9,'rgba(230,226,220,.6)');for(let j=0;j<3;j++)for(let i=0;i<4;i++)F(g,gx+.9*T+2+i*3,fb+1.25*T+2+j*3,1,1,'#5a5048')}
  shadowBelow(g,x0+2,x1-2,fb)},
 // the model home: a tract house dressed up, its garage made the sales office (a glass front where the garage door was)
 model(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);
  const r=K.tractHouse(g,x0+2,x1-2,y0+2,fb,T,3,{col:A.stucco,porch:N,dark:N,seed:7,doorCol:'#4a5a6a'});if(N)r.glows.forEach(gl=>glows.push(gl));
  const[a,b]=r.garage;F(g,a-1,fb-1.25*T-1,b-a+2,1.25*T+1,'#3a3a40');F(g,a,fb-1.25*T,b-a,1.25*T,N?'#141420':'#8aa4b4');
  if(!N){F(g,a+2,fb-1.2*T,3,1.1*T,'#c8dce8');F(g,a,fb-.5*T,b-a,.5*T,'#6a8494')}for(let x=a;x<b;x+=Math.round((b-a)/3))F(g,x,fb-1.25*T,1,1.25*T,'#3a3a40');
  signOn(g,[a+2,fb-1.95*T,b-a-4,9],'SALES','#f4f0e6','#2a4a5a');
  shadowBelow(g,x0+2,x1-2,fb)},
 // the cul-de-sac at the end of Larkspur Lane: the corners lawn, a curb round the bulb
 bulb(g,p){const{x0,x1,y0,fb}=pbox(p),cx=(x0+x1)/2,cy=(y0+fb)/2,r=(x1-x0)/2;
  for(let y=y0;y<fb;y++)for(let x=x0;x<x1;x++){const dd=Math.hypot(x+.5-cx,y+.5-cy);if(x>cx&&dd>r)F(g,x,y,1,1,K.sod(x,y,T));else if(x>cx&&dd>r-2)F(g,x,y,1,1,dd>r-1?'#dcd8cc':'#3a3640')}
  g.fillStyle='rgba(60,52,48,.5)';g.beginPath();g.ellipse(cx+4,cy,r*.3,r*.3,0,0,6.283);g.fill()},
 // the retention pond: green water edged with riprap, a fountain in the middle, a NO SWIMMING sign
 pond(g,p,M){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);F(g,x0,y0,x1-x0,3,'#8a8478');for(let x=x0;x<x1;x+=4)F(g,x,y0+2,3,2,hsh(x,y0,1121)<.5?'#a8a498':'#6a6458');
  for(let y=y0;y<fb;y+=4){F(g,x1-3,y,3,3,'#8a8478')}
  const fx=(x0+x1)/2,fy=(y0+fb)/2+4;g.fillStyle='rgba(220,236,230,.6)';g.beginPath();g.ellipse(fx,fy,10,3,0,0,6.283);g.fill();for(let i=0;i<7;i++)F(g,fx-6+i*2,fy-10+Math.abs(3-i)*2,1,10-Math.abs(3-i)*2,'rgba(230,240,240,.7)');
  for(let i=0;i<14;i++)F(g,x0+6+hsh(i,1,1122)*(x1-x0-16),y0+8+hsh(i,2,1122)*(fb-y0-14),4,1,N?'#2a3a3a':'#8aaa8a');
  signOn(g,[x0+6,y0+6,50,13],['NO SWIMMING','NO FISHING'],'#f4f0e6','#8a2a2a');
  // the corners rounded off with sod, so it reads as a pond and not a pool
  const rr=14;for(const[cx,cy,sx,sy]of[[x0+rr,y0+rr,-1,-1],[x1-rr,y0+rr,1,-1],[x0+rr,fb-rr,-1,1],[x1-rr,fb-rr,1,1]])
   for(let y=0;y<rr;y++)for(let x=0;x<rr;x++){const px=cx+sx*(x+1)-(sx>0?1:0),py=cy+sy*(y+1)-(sy>0?1:0),dd=Math.hypot(x+.5,y+.5);if(dd>rr)F(g,px,py,1,1,K.sod(px,py,T));else if(dd>rr-3)F(g,px,py,1,1,hsh(px,py,1125)<.5?'#a8a498':'#7a7468')}
  for(let x=x0+rr;x<x1-rr;x+=4)F(g,x,fb-3,3,3,hsh(x,fb,1126)<.5?'#a8a498':'#7a7468');for(let y=y0+rr;y<fb-rr;y+=4)F(g,x0,y,3,3,'#8a8478')},
 // the entrance sign: a fake stone wall, the name in bronze letters, two little lamps on it
 entry(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+6;
  for(let y=top;y<fb-2;y+=5)for(let x=x0+((y/5)%2?0:6);x<x1;x+=12){F(g,x,y,11,4,['#b8a888','#a89878','#c4b494'][(hsh(x,y,1123)*3)|0]);F(g,x,y+4,12,1,'#7a6a58')}
  F(g,x0-2,top-4,x1-x0+4,5,'#d8ccb0');F(g,x0-2,top,x1-x0+4,1,'#8a7a64');
  K.signText(g,'BRIGHTWATER',Math.round((x0+x1)/2-K.signWidth('BRIGHTWATER',1)/2),top+4,'#6a4a24');K.signText(g,'MEADOWS',Math.round((x0+x1)/2-K.signWidth('MEADOWS',1)/2),top+11,'#6a4a24');
  for(const lx of[x0+4,x1-8]){F(g,lx,top-10,4,6,'#2a2420');F(g,lx+1,top-9,2,4,N?CR.lamp('#fff2c8',lvl(M)):'#d8d0b0');if(N)glows.push([lx+2,top-6,T*1.2,.4])}
  // marigolds along the foot, a little scorched
  for(let x=x0;x<x1;x+=4)F(g,x,fb-3,3,3,hsh(x,fb,1124)<.3?'#8a5a2a':'#e8902a');shadowBelow(g,x0,x1,fb)},
 // the Phase 4 billboard on two posts
 p4sign(g,p,M){const{x0,x1,y0,fb}=pbox(p);for(const x of[x0+14,x1-18])F(g,x,y0+14,4,fb-y0-14,'#5a4a3a');
  signOn(g,[x0+4,y0-6,x1-x0-8,24],['PHASE 4','COMING SOON','FROM THE LOW 400S'],'#f4f0e6','#3a5a3a');F(g,x0+4,y0+18,x1-x0-8,2,A.flag);shadowBelow(g,x0+10,x1-10,fb)},
 // the sales sign on the model's lawn (a look-alike builder), with the creep's yellow ribbon tied to its post
 modelsign(g,p){const x=p.x*T+8,fb=(p.y+1)*T;F(g,x-1,fb-22,3,22,'#f4f0e6');
  signOn(g,[x-19,fb-21,40,13],['MERIDALE','HOMES'],'#2a4a5a','#f4f0e6');F(g,x-17,fb-7,36,1,'#ff8a3d');CR.sign(g,'ribbon',x+1,fb-6)},
 streetsign(g,p){const x=p.x*T+8,fb=(p.y+1)*T;F(g,x,fb-28,2,28,'#8a8a90');F(g,x-10,fb-30,22,5,'#2a6a3a');F(g,x-4,fb-24,10,5,'#2a6a3a');for(let i=0;i<5;i++){F(g,x-8+i*4,fb-29,2,2,'#e8e4d8');if(i<2)F(g,x-2+i*4,fb-23,2,2,'#e8e4d8')}},
 roadsign(g,p){STILL.streetsign(g,p)},
 // ---- Phase 4 ----
 dirtbulb(g,p){const{x0,x1,y0,fb}=pbox(p),cx=(x0+x1)/2,cy=(y0+fb)/2;g.strokeStyle='rgba(90,64,44,.45)';for(const r of[30,44]){g.beginPath();g.ellipse(cx,cy,r,r*.8,0,0,6.283);g.stroke()}},
 frame(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);K.framing(g,x0+4,x1-4,fb-7*T+4,fb,T,p.stage,{dark:N,seed:p.seed|0});shadowBelow(g,x0+4,x1-4,fb)},
 // the finished house on Phase 4, at night: sod rolled out to its lot lines, every light on, the curtains open
 p4house(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p);for(let y=fb;y<fb+T;y++)for(let x=x0;x<x1;x++)if(!((x>=x0+5*T)&&(x<x0+6*T)))F(g,x,y,1,1,shade(K.sod(x,y,T),-.25));
  const r=K.tractHouse(g,x0+2,x1-2,y0+2,fb,T,1,{col:A.stucco,lit:true,porch:true,seed:99});r.glows.forEach(([a,b,rr,al])=>glows.push([a,b,rr*1.3,Math.min(.6,al*1.6)]));
  // the walk to the door, poured and swept
  F(g,x0+5*T+2,fb,T-4,T,'#d0ccc0');shadowBelow(g,x0+2,x1-2,fb)},
 rug(g,p){const{x0,x1,y0,fb}=pbox(p),c=p.y>4?'#8a6a5a':'#a8988a';F(g,x0+3,y0+3,x1-x0-6,fb-y0-6,c);F(g,x0+6,y0+6,x1-x0-12,fb-y0-12,shade(c,.12));g.strokeStyle=shade(c,-.25);g.strokeRect(x0+8.5,y0+8.5,x1-x0-17,fb-y0-17)},
 hchairs(g,p){for(let i=0;i<p.w;i++){const x=p.x*T+i*T+3;F(g,x,p.y*T+2,10,12,'#6a4a32');F(g,x+2,p.y*T+4,6,8,'#f4ecd0')}},
 glowpool(g,p,M,glows){glows.push([(p.x+.5)*T,(p.y+.3)*T,T*2.2,.5])},
 emptylot(g,p){const{x0,x1,y0,fb}=pbox(p);K.surveyRow(g,x0+4,x1-4,y0+T,T,{faded:false});K.surveyRow(g,x0+4,x1-4,fb-T*.8,T,{tall:true});
  for(const x of[x0+4,x1-6])K.surveyFlag(g,x,y0+3*T,T,{});F(g,x0+2.5*T,y0+2.2*T,22,14,'#e8e4d8');F(g,x0+2.5*T+10,y0+2.2*T+14,2,10,'#8a6a4a');K.signText(g,'SOLD',x0+2.5*T+3,y0+2.2*T+4,'#c83a2e')},
 // the construction trailer: a white box on blocks, a window unit, steps up to its door, the hard-hat sign
 trailer(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+6,bot=fb-6;F(g,x0+2,top,x1-x0-4,bot-top,'#e4e0d4');for(let x=x0+2;x<x1-2;x+=4)F(g,x,top,1,bot-top,'#cac6ba');
  F(g,x0,top-3,x1-x0,4,'#a8a49a');F(g,x0+2,bot,x1-x0-4,2,'#5a564e');for(const x of[x0+8,x1-16,(x0+x1)/2-4])F(g,x,bot+2,8,4,'#8a8478');
  for(const wx of[x0+10,x1-30]){F(g,wx-1,top+8,22,12,'#5a5a60');F(g,wx,top+9,20,10,N?'#141420':'#8aa4b4')}
  const dx=p.x*T+3*T+8;F(g,dx-7,top+6,14,bot-top-6,'#c8c4b8');F(g,dx-6,top+7,12,bot-top-7,'#a8a49a');F(g,dx+3,top+24,2,2,'#5a5a60');
  for(let i=0;i<3;i++)F(g,dx-8,bot+i*2,16,2,shade('#8a8478',-i*.1));
  F(g,dx+10,top+8,26,12,'#e8c84a');K.signText(g,'HARD',dx+12,top+9,'#2a2030');K.signText(g,'HATS',dx+12,top+14,'#2a2030');
  if(N){F(g,dx-2,top+2,4,3,CR.lamp('#fff2c8',lvl(M)));glows.push([dx,top+4,T*1.3,.4])}shadowBelow(g,x0,x1,fb)},
 fence(g,p){K.safetyFence(g,p.x*T,(p.x+p.w)*T,p.y*T+3,T,{})},
 flags(g,p){if(p.col){for(let y=p.y;y<p.y+p.h;y+=2)K.surveyFlag(g,p.x*T+8,(y+1)*T-3,T,{seed:y});return}K.surveyRow(g,p.x*T+6,(p.x+p.w)*T-6,(p.y+1)*T-3,T,{faded:p.y>12,seed:p.y})},
 // ---- part B: Phase 4's raw heap against the fence, the old stone by the curb ----
 // the heap: raw dirt and roots bulldozed against the fence, a dead tree's limbs, a fence picket, a grey board face down
 heap(g,p,M){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),cx=(x0+x1)/2,top=y0+6;
  for(let y=top;y<fb;y++){const t=(y-top)/(fb-top),hw=(x1-x0)/2*(.45+.55*Math.sqrt(t));for(let x=Math.round(cx-hw);x<cx+hw;x++)F(g,x,y,1,1,shade(K.dryDirt(x,y,T),-.08-(1-t)*.1+(hsh(x,y,1161)<.2?-.1:0)))}
  for(let i=0;i<9;i++){const x=x0+10+hsh(i,1,1162)*(x1-x0-20),y=top+8+hsh(i,2,1162)*(fb-top-14);F(g,x,y,5+((i*3)%5),1,'#5a4030');F(g,x+2,y-2,1,3,'#5a4030')}   // roots
  g.strokeStyle='#6a5a4a';g.lineWidth=2;g.beginPath();g.moveTo(cx-20,top+12);g.lineTo(cx-34,top-6);g.moveTo(cx-28,top+2);g.lineTo(cx-22,top-10);g.moveTo(cx+6,top+8);g.lineTo(cx+22,top-4);g.stroke();g.lineWidth=1;   // the cottonwood's dead limbs
  F(g,cx+12,top+14,3,14,'#d8d0c0');F(g,cx+12,top+12,3,2,'#c8c0b0');F(g,cx-6,fb-12,18,6,'#8a8478');F(g,cx-6,fb-12,18,1,'#a8a498');   // a picket, the board face down
  if(N)F(g,cx-6,fb-12,18,6,'rgba(10,8,16,.3)');shadowBelow(g,x0+8,x1-8,fb)},
 // the 1895 townsite monument: a squared grey stone set flush by the curb, fresh orange survey paint on its top
 monument(g,p){const x=p.x*T+3,y=p.y*T+5;F(g,x,y,10,9,'#8a8a84');F(g,x,y,10,2,'#a8a8a0');F(g,x+9,y+2,1,7,'#6a6a64');F(g,x+2,y,6,2,'#ff7a2a');F(g,x+3,y+4,4,1,'#5a5a54');F(g,x+3,y+6,4,1,'#5a5a54');F(g,x-1,y+9,12,2,'rgba(40,24,24,.3)')},
 // ---- part B: the house on Phase 4's other doors; Lot 1; a room in Ashby ----
 // the back door: on the last night a pallid square of light in its window and under it
 backdoor(g,p,M){wallDoor(g,p.x*T+1,T-2,M,'#e8e0d0');const x=p.x*T+4,y=.9*T;F(g,x,y,T-8,10,p.lit?'#d8cc8a':'#0e0c16');if(p.lit)F(g,p.x*T+1,3*T-2,T-2,2,CR.lamp('#fff4d0','late'))},
 // the door that wasn't there: dark old wood, a brass knob; open, a cold blue gap and wet leaves blown under it
 adoor(g,p,M){const x=p.x*T+1;wallDoor(g,x,T-2,M,'#4a3022');F(g,x+2,.55*T+4,T-6,1,'#5e3e2c');
  if(p.ajar){F(g,x+T-5,.55*T,3,3*T-.55*T,'#1a2a3a');F(g,x,3*T-2,T-2,2,'#8aa8c8');for(const[a,b,c]of[[x-2,3*T+1,'#c8502a'],[x+5,3*T+3,'#e8b030'],[x+10,3*T,'#a83a24']])F(g,a,b,3,2,c)}},
 // Lot 1: the back of the house across the top, a stage flat: every window lit, the back door home
 p4back(g,p,M,glows){const W=p.w*T,H=p.h*T,L=CR.lamp('#fff4d0','late');F(g,0,0,W,H,A.stucco);for(let y=0;y<H;y+=3)F(g,0,y,W,1,shade(A.stucco,-.05));
  F(g,0,0,W,10,'#1a1418');F(g,0,10,W,3,'#5a4a42');   // the eave against the night
  for(const tx of[2,6,12,16]){const x=tx*T,y=1.2*T;F(g,x-2,y-2,T*1.6+4,T*1.3+4,'#f0ece0');F(g,x,y,T*1.6,T*1.3,L);F(g,x+T*.8,y,1,T*1.3,'#f0ece0');glows.push([x+T*.8,y+T*.7,T*2.2,.5])}
  const dx=9*T;F(g,dx-2,1.4*T,T+4,2.6*T,'#f0ece0');F(g,dx,1.5*T,T,2.5*T,'#e8e0d0');F(g,dx+3,1.8*T,T-6,10,L);F(g,dx+T-5,2.8*T,2,2,'#c8b070');glows.push([dx+T/2,3.6*T,T*1.8,.45]);
  F(g,0,H-2,W,2,'rgba(40,24,24,.4)')},
 // the cottonwood's stump, torn out and set back in its hole
 stump(g,p){const x=p.x*T+4,y=p.y*T+2;F(g,x,y+4,22,10,'#6a5a48');F(g,x+2,y+2,18,4,'#8a7a60');for(let i=0;i<4;i++)F(g,x+4+i*4,y+3,1,2,'#5a4a38');
  g.strokeStyle='#5a4030';g.beginPath();g.moveTo(x,y+12);g.lineTo(x-8,y+15);g.moveTo(x+22,y+11);g.lineTo(x+30,y+14);g.moveTo(x+10,y+14);g.lineTo(x+8,y+18);g.stroke()},
 // the dugout: a hole in the dirt, rotten boards for a roof, a rusted stovepipe
 dugout(g,p,M){const{x0,x1,y0,fb}=pbox(p);F(g,x0+4,y0+6,x1-x0-8,fb-y0-10,'#2a1e18');F(g,x0+6,y0+8,x1-x0-12,fb-y0-14,'#120c0a');
  for(let i=0;i<4;i++){const x=x0+6+i*10;F(g,x,y0+4+(i%2)*2,8,3,'#6a5a48');F(g,x,y0+4+(i%2)*2,8,1,'#8a7a60')}F(g,x1-12,y0-4,3,12,'#7a4a2a');F(g,x0+2,fb-4,x1-x0-4,2,'rgba(40,24,24,.3)')},
 dwin(g,p,M){const x=p.x*T+6,y=.5*T,w=p.w*T-12,h=1.6*T;F(g,x-2,y-2,w+4,h+4,'#e8e0d0');F(g,x,y,w,h,'#1a2232');for(let i=0;i<14;i++)F(g,x+hsh(i,1,1171)*w,y+hsh(i,2,1171)*h,1,3,'#5a6a8a');
  for(const[a,b,c]of[[x+4,y+6,'#c8502a'],[x+w-10,y+14,'#e8b030'],[x+w/2,y+3,'#a83a24']])F(g,a,b,4,3,c);F(g,x+w/2,y,1,h,'#e8e0d0')},   // rain, maple leaves on the glass
 dposters(g,p){const x=p.x*T+4;F(g,x,.4*T,20,26,'#2a2a3a');F(g,x+3,.4*T+4,14,10,'#8a2a3a');F(g,x+3,.4*T+16,14,2,'#e8e0d0');F(g,x+26,.6*T,16,20,'#e8dcc0');F(g,x+28,.6*T+3,12,8,'#3a6a8a')},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=wallKind(M);
  K.innerWall(g,T,W-T,0,3*T,'plain',kind[0],T);
  if(kind[1]){F(g,T,2.6*T,W-2*T,.4*T,kind[1]);F(g,T,2.6*T,W-2*T,1,shade(kind[1],.25))}
  F(g,0,0,T,H,'#2a1e22');F(g,T-2,0,2,H-T,'#4a3a3a');F(g,W-T,0,T,H,'#2a1e22');F(g,W-T,0,2,H-T,'#3a2c30');
  F(g,0,H-T,W,T,'#2a1e22');F(g,T,H-T,W-2*T,2,'#4a3a3a');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){const c='#8a7a64';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}
  if(M.id==='lindgren'){const x=5*T;F(g,x,H-T,3*T,T,'#c8c4b8');for(let yy=H-T;yy<H;yy+=3)F(g,x,yy,3*T,1,'#a8a49a')}   // the garage door, up
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 // ---- wall pieces (drawn on the back wall) ----
 pantry(g,p,M){wallDoor(g,p.x*T+1,T-2,M,'#f0ece0')},
 hallcloset(g,p,M){wallDoor(g,p.x*T+1,T-2,M,'#e8e0d0')},
 doorin(g,p,M){F(g,p.x*T-2,2.4*T,T+4,.6*T,'#8a8478');wallDoor(g,p.x*T+1,T-2,M,'#d8d4c8');F(g,p.x*T+3,1*T,T-6,6,'#8aa4b4')},   // two steps up, a little window
 closet(g,p,M){wallDoor(g,p.x*T+2,p.w*T-4,M,'#f4f0e6',{bifold:1,ajar:p.ajar})},
 hcloset(g,p,M){wallDoor(g,p.x*T+1,T-2,M,'#f4f0e6',{ajar:1})},
 gdoor(g,p,M){wallDoor(g,p.x*T+1,T-2,M,'#d8d4c8')},
 okwin(g,p,M){inWin(g,p.x*T+6,.5*T,p.w*T-12,1.5*T,M,{dirt:1})},
 cwin(g,p,M){inWin(g,p.x*T+6,.5*T,p.w*T-12,1.5*T,M,{next:1})},
 adawin(g,p,M){inWin(g,p.x*T+6,.5*T,p.w*T-12,1.5*T,M,{dirt:1})},
 mwin(g,p,M){inWin(g,p.x*T+4,.4*T,p.w*T-8,1.8*T,M,{})},
 hwin(g,p,M){const x=p.x*T+6,y=.5*T,w=p.w*T-12,h=1.5*T;F(g,x-2,y-2,w+4,h+4,'#f0ece0');F(g,x,y,w,h,'#06050a');F(g,x+w/2,y,1,h,'#f0ece0');
  for(let i=0;i<3;i++)F(g,x+4+i*8,y+h*.5,1,h*.5,'#1a1418');F(g,x+2,y+h*.5,w-4,1,'#1a1418');for(const s of[0,1])F(g,s?x+w-3:x-4,y-3,7,h+6,'#e8e0d0')},
 tvwall(g,p,M,glows){const gl=K.wallTV(g,p.x*T+(p.small?2:8),.7*T,T,{on:true});if(gl)glows.push(gl);
  if(!p.small){const x=p.x*T+8,y=.7*T;F(g,x+4,y+4,10,6,'#c83a2e');F(g,x+8,y+5,4,3,'#e8a030')}},   // the wildfire map on the news
 stairsup(g,p){const x0=p.x*T,x1=(p.x+p.w)*T;for(let i=0;i<6;i++){const y=2.8*T-i*7;F(g,x0+2,y,x1-x0-4,7,shade('#c8b090',-i*.06));F(g,x0+2,y,x1-x0-4,1,'#e8d8b8')}F(g,x0,0,2,3*T,'#8a6a4a');F(g,x1-2,.2*T,2,2.8*T,'#8a6a4a')},
 mstairs(g,p){STILL.stairsup(g,p);const x0=p.x*T,x1=(p.x+p.w)*T;for(const x of[x0+3,x1-5])F(g,x,1.9*T,2,1*T,'#c8a040');g.strokeStyle='#8a2a3a';g.lineWidth=2;g.beginPath();g.moveTo(x0+4,2*T);g.quadraticCurveTo((x0+x1)/2,2.3*T,x1-4,2*T);g.stroke();g.lineWidth=1},
 poster(g,p){const x=p.x*T+4,y=.6*T;F(g,x,y,p.w*T-8,1.4*T,'#e8dcc0');F(g,x+2,y+2,p.w*T-12,1.4*T-4,'#8ab0c8');F(g,x+2,y+14,p.w*T-12,1.4*T-16,'#7a9a5a');for(const hx of[x+5,x+15]){F(g,hx,y+9,8,4,'#6a3a24');F(g,hx+6,y+6,3,4,'#6a3a24');F(g,hx+1,y+13,1,3,'#6a3a24');F(g,hx+6,y+13,1,3,'#6a3a24')}},
 chimes(g,p){const x=p.x*T+12;F(g,x-6,.4*T,14,2,'#8a6a4a');for(let i=0;i<5;i++)F(g,x-5+i*3,.4*T+2,1,8+i%3*3,'#c8c8d0')},
 pegboard(g,p){const x0=p.x*T+2,x1=(p.x+p.w)*T-2,y=.4*T,h=1.6*T;F(g,x0,y,x1-x0,h,'#c8a878');for(let yy=y+3;yy<y+h;yy+=4)for(let xx=x0+3;xx<x1;xx+=4)F(g,xx,yy,1,1,'#8a6a48');
  const tools=[[6,4,3,14,'#c83a2e'],[14,4,10,3,'#5a5a60'],[28,6,3,12,'#e8c84a'],[36,4,8,8,'#5a5a60'],[50,5,2,14,'#3a7ac8']];tools.forEach(([x,yy,w,hh,c],i)=>{F(g,x0+x-1,y+yy-1,w+2,hh+2,'#2a2a2a');F(g,x0+x,y+yy,w,hh,i===3?'#c8a878':c)});
  g.strokeStyle='#2a2a2a';g.strokeRect(x0+36.5,y+3.5,9,9)},   // one outline empty
 dsigns(g,p){const x0=p.x*T+4;[['GATHER',0],['HOME',1],['BLESSED',2],['WELCOME',3]].forEach(([t,i])=>{const x=x0+(i%2)*38,y=.4*T+((i/2)|0)*14,w=K.signWidth(t,1)+6;F(g,x,y,w,10,i%2?'#e8e0d0':'#5a4a3a');K.signText(g,t,x+3,y+2,i%2?'#3a3028':'#f0e8d8')})},
 mart(g,p){const x=p.x*T+3,y=.6*T,w=p.w*T-6;F(g,x,y,w,1.3*T,'#2a2420');F(g,x+2,y+2,w-4,1.3*T-4,'#f4f0e6');K.signText(g,'LIVE',x+4,y+4,'#5a4a3a');K.signText(g,'LOVE',x+4,y+10,'#5a4a3a');F(g,x+4,y+16,w-8,1,'#b8a888')},
 photos(g,p){const x0=p.x*T+8;for(let i=0;i<5;i++){const x=x0+i*14,y=.5*T+(i%2)*8;F(g,x,y,11,13,'#3a2a1a');F(g,x+1,y+1,9,11,'#f0ece0');F(g,x+3,y+4,5,5,'#ece8de')}},   // the photos too pale to make out
 plat(g,p){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,y=.3*T,h=2.1*T;F(g,x0-2,y-2,x1-x0+4,h+4,'#4a4a50');F(g,x0,y,x1-x0,h,'#f4f0e6');
  for(let j=0;j<4;j++)for(let i=0;i<10;i++){const lx=x0+4+i*((x1-x0-8)/10),ly=y+4+j*(h-8)/4,ph4=i>=7;F(g,lx,ly,(x1-x0-8)/10-2,(h-8)/4-2,ph4?'#f4f0e6':['#d8e8c8','#e8dcc0','#d0dce8'][j%3]);
   if(ph4){g.strokeStyle='#9a968c';g.strokeRect(lx+.5,ly+.5,(x1-x0-8)/10-3,(h-8)/4-3)}else if(hsh(i,j,1131)<.8)F(g,lx+2,ly+2,4,3,'#c83a2e')}
  F(g,x0+4,y+h/2,x1-x0-8,2,'#a8a49a')},
 samples(g,p){const x=p.x*T+4,y=.5*T;F(g,x,y,p.w*T-8,1.6*T,'#f4f0e6');['#c8c0b0','#b8ac98','#d8d0c0','#c8b89c'].forEach((c,i)=>F(g,x+3+(i%2)*12,y+4+((i/2)|0)*12,10,10,c))},
 platbooks(g,p){const x0=p.x*T+2,x1=(p.x+p.w)*T-2;for(const sy of[.9*T,1.7*T,2.5*T]){F(g,x0,sy,x1-x0,2,'#5a3a24');for(let x=x0+2;x<x1-2;x+=5){const c=['#3a4a6a','#6a2a2a','#2a4a3a','#5a4a3a','#4a3a5a'][(hsh(x,sy,1132)*5)|0];F(g,x,sy-11,4,11,c);F(g,x+1,sy-8,2,1,'#c8a040')}}},
 seal(g,p){const cx=p.x*T+10,cy=1.2*T;g.fillStyle='#c8a040';g.beginPath();g.arc(cx,cy,9,0,6.283);g.fill();g.fillStyle='#2a3a6a';g.beginPath();g.arc(cx,cy,7,0,6.283);g.fill();F(g,cx-3,cy-2,6,4,'#e8e4d8');
  F(g,cx+14,.4*T,1,2.4*T,'#c8a040');F(g,cx+15,.4*T,14,10,'#2a3a6a');F(g,cx+19,.4*T+3,6,4,'#c8a040')}
};
// each room's walls: [color, base board]
function wallKind(M){return{okafor:['#ece4d0','#d8ccb4'],adaroom:['#c8d8e0','#f0ece0'],castillo:['#e4dcc4','#c8b898'],lindgren:['#c8c8c0','#8a8a84'],dobbs:['#e8dcc8','#c8b898'],
 model:['#e4dccc','#f4f0e6'],sales:['#ece8de','#a8a49a'],records:['#d8dcd0','#8a9a84'],p4house:['#f4ecd0','#f8f4e8'],ashby:['#c8c0b0','#8a6a4a']}[M.id]||['#e4dcc8','#c8bca4']}
const DECOR={
 // night: the lamps on in the house on Phase 4 (very bright, very pallid)
 p4house(g,M,glows){for(const x of[4,9,14])glows.push([x*T,1.2*T,T*1.8,.5])},
 // a room in Ashby: the door in the left wall back to the house, lit yellow-white; the whiteboard on the hall door
 ashby(g,M,glows){F(g,0,4*T-2,T,T+2,'#f0e8d0');F(g,2,4*T,T-2,T,CR.lamp('#fff4d0','late'));glows.push([T,4.5*T,T*1.8,.45]);
  F(g,6*T-2,(M.h-1)*T-2,T+4,2,'#e8e4d8');F(g,6*T+3,(M.h-1)*T+3,10,6,'#f4f0e6');K.signText(g,'204',6*T+4,(M.h-1)*T+4,'#3a3a6a')},
 records(g){F(g,11*T,.5*T,4*T,10,'#2a2a30');K.signText(g,'RECORDER',11*T+6,.5*T+2,'#e8e4d8')},
 okafor(g,M){F(g,6*T+3,1.6*T,9,6,'#f4f0e6');F(g,6*T+4,1.6*T+1,3,3,'#e8c84a')}   // a drawing stuck to the wall over the fridge
};

// ================= STANDING PIECES =================
const SPEC={
 stree:(v,dry)=>K.stakedTree(v,dry),
 // a car nosed into a driveway (from the front), the rental car (from the side)
 // the model home's flags on poles, snapping in the hot wind
 flagpole:()=>({size:[24,92,0,0],anchor:[4,90],lights:[],draw({R}){R(2,4,3,86,'#e8e4dc');for(let i=0;i<5;i++)R(5+i*3,6+(i%2)*2,3,18-(i%2)*2,i%2?A.flag:'#f4f0e6')}}),
 kiosk:()=>K.MAILKIOSK,
 lamp:()=>K.LAMP,bench:()=>K.BENCH,
 // kitchens and tables, the Shelf's
 kstove:()=>K.kitchen('stove'),ksink:()=>K.kitchen('sink'),kfridge:()=>K.kitchen('fridge'),
 table:()=>K.tableChairs('#c8a878'),
 // moving boxes: a stack, taped, written on in marker
 boxes:v=>({size:[32,40,0,0],anchor:[16,38],lights:[],draw({R}){const c='#c8a070';const n=1+(v%3);for(let i=0;i<n;i++){const y=26-i*12,x=2+(i%2)*2;R(x,y,26,12,shade(c,-i*.06),{sh:3});R(x+11,y,4,12,'#d8c8a8');R(x+3,y+4,7,1,'#2a2030');R(x+17,y+6,6,1,'#2a2030')}}}),
 sofa:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){const c='#8a8478';R(2,2,92,18,c,{sh:8});R(2,18,92,12,shade(c,.12));R(0,10,8,24,shade(c,-.1));R(88,10,8,24,shade(c,-.1));for(const x of[34,62])R(x,18,1,12,shade(c,-.25));R(14,6,12,10,'#c8a878');R(70,6,12,10,'#5a7a8a');R(6,30,4,8,'#3a3028');R(86,30,4,8,'#3a3028')}}),
 msofa:()=>({size:[128,62,0,0],anchor:[64,60],lights:[],draw({R}){const c='#d8d0c0';R(2,2,124,22,c,{sh:10});R(2,22,124,14,shade(c,.1));R(88,22,38,34,shade(c,.06),{sh:6});R(0,12,8,26,shade(c,-.1));
  for(const x of[44,86])R(x,22,1,14,shade(c,-.2));R(16,6,14,12,'#8a9aa0');R(40,6,14,12,'#c8b898');R(96,30,22,6,'#a89880');R(96,36,16,4,'#a89880')}}),   // the throw folded into a triangle
 armchair:()=>K.armchair('#8a6a8a'),
 bed:()=>({size:[64,62,0,0],anchor:[32,60],lights:[],draw({R,E}){R(2,0,60,10,'#f0ece0',{sh:4});R(2,10,60,48,'#e8a0b8',{sh:10});R(2,10,60,14,'#f4f0e6');E(32,16,10,6,'#f8f4ec');
  R(26,6,12,10,'#8a6a4a');R(28,2,4,5,'#8a6a4a');R(34,10,2,6,'#5a4030');for(let y=28;y<56;y+=7)R(2,y,60,1,shade('#e8a0b8',-.15))}}),   // a stuffed horse on the pillow
 adadesk:()=>({size:[64,48,0,0],anchor:[32,46],lights:[],draw({R}){R(2,10,60,8,'#f4f0e6',{sh:4});R(4,18,4,28,'#d8d0c0');R(56,18,4,28,'#d8d0c0');
  for(let i=0;i<6;i++){const x=6+i*9,y=2+(i%2)*3;R(x,y+4,10,8,'#fbf8f0');R(x+2,y+7,5,4,'#c8a878');R(x+3,y+5,3,2,'#c83a2e');R(x+2,y+8,1,1,'#3a6aa8');R(x+5,y+8,1,1,'#3a6aa8')}}}),   // drawings of houses
 dollhouse:()=>({size:[36,44,0,0],anchor:[18,42],lights:[],draw({R}){const c='#d8c8a8';R(4,12,28,30,c,{sh:4});for(let y=0;y<12;y+=2)R(4+(12-y),y,28-(12-y)*2,2,'#7a7068');
  for(const[x,y]of[[7,16],[15,16],[23,16],[7,26],[23,26]])R(x,y,6,6,'#e8c84a');R(15,30,6,12,'#6a4a3a')}}),
 gcar:()=>K.sedan('front','#3a4a6a'),
 workbench:()=>({size:[128,40,0,0],anchor:[64,38],lights:[],draw({R}){R(2,4,124,8,'#8a6a48',{sh:6});R(2,12,124,4,'#6a5038');for(const x of[6,118])R(x,16,4,22,'#5a4030');R(20,0,12,6,'#c83a2e');R(90,0,18,4,'#5a5a60');R(50,20,60,14,'#4a4a50')}}),
 gfridge:()=>K.kitchen('fridge'),
 mower:()=>({size:[36,34,0,0],anchor:[18,32],lights:[],draw({R,C}){R(4,14,28,12,'#c83a2e',{sh:4});R(6,10,24,4,'#2a2a30');R(10,0,2,12,'#8a8a90');R(10,0,16,2,'#8a8a90');for(const x of[8,28])C(x,28,4,'#2a2a30')}}),
 island:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R,C}){R(2,4,92,10,'#e8e4dc',{sh:8});R(4,14,88,28,'#5a6a7a');for(const x of[30,62])R(x,16,1,24,'#4a5a6a');
  R(36,-2,24,8,'#f4f0e6');for(let i=0;i<5;i++)C(40+i*4,-2+(i%2),3,'#f0d040')}}),   // the bowl of plastic lemons
 sdesk:()=>({size:[96,46,0,0],anchor:[48,44],lights:[[78,8,1,.3]],draw({R}){R(2,10,92,10,'#e8e4dc',{sh:8});R(4,20,88,24,'#4a5a6a');R(36,2,24,8,'#c8a040');R(40,4,16,4,'#2a2030');R(10,4,14,6,'#f4f0e6');R(74,0,10,10,'#2a2a30')}}),
 cookies:()=>({size:[30,44,0,0],anchor:[15,42],lights:[],draw({R,E}){R(4,16,22,26,'#8a6a4a',{sh:4});E(15,12,12,4,'#f4f0e6');for(let i=0;i<4;i++)E(9+i*4,10,2,2,'#c8904a');R(6,2,6,10,'#5a5a60');R(18,6,6,6,'rgba(220,230,240,.5)')}}),
 smodel:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){R(2,14,92,24,'#6a5a4a',{sh:6});R(4,4,88,14,'rgba(200,220,230,.55)');R(6,8,84,8,'#7a9a5a');
  for(let i=0;i<14;i++)R(8+i*6,9+(i%2)*3,3,3,i%4?'#e8e0d0':'#3a6a3a');R(6,12,84,1,'#5a5a60')}}),
 brochures:()=>({size:[28,50,0,0],anchor:[14,48],lights:[],draw({R}){R(4,6,20,40,'#5a5a60',{sh:4});for(let j=0;j<4;j++)R(6,8+j*9,16,7,['#e8dcc0','#c8d8e0','#d8e8c8','#e8d0c8'][j])}}),
 rcounter:()=>K.counter(7),
 flatfiles:()=>({size:[64,50,0,0],anchor:[32,48],lights:[],draw({R}){R(2,4,60,44,'#6a7a6a',{sh:6});for(let j=0;j<5;j++){R(4,6+j*8,56,7,'#7a8a7a');R(26,8+j*8,12,2,'#c8c8d0')}}}),
 fiche:()=>({size:[32,56,0,0],anchor:[16,54],lights:[[16,16,1,.3]],draw({R}){R(4,30,24,24,'#5a5a50',{sh:4});R(2,4,28,26,'#8a8a78');R(5,7,22,18,'#3a4a3a');R(7,10,18,12,'#6a8a6a')}}),
 terminal:()=>({size:[32,56,0,0],anchor:[16,54],lights:[[16,16,1,.3]],draw({R}){R(4,30,24,24,'#5a5a60',{sh:4});R(4,6,24,20,'#c8c4b0');R(7,9,18,13,'#0a1a0a');for(let i=0;i<3;i++)R(9,11+i*3,10-i*2,1,'#4ae84a');R(6,26,20,4,'#a8a490')}}),
 rbench:()=>K.BENCH,
 // Phase 4's site
 john:()=>K.portaJohn(),lumber:v=>K.lumber(v),saw:sign=>K.sawhorse(sign),
 dumpster:()=>({size:[68,40,0,0],anchor:[34,38],lights:[],draw({R}){R(2,10,64,28,'#3a5a7a',{sh:8});R(0,8,68,4,'#4a6a8a');for(let i=0;i<8;i++)R(6+i*7,2+(i%3)*2,5,8,['#e8e4d8','#c8a878','#d8d4c8'][i%3]);R(10,16,1,20,'#2a4a6a');R(56,16,1,20,'#2a4a6a')}}),
 // the house on Phase 4: the dinner table set for five, steam off the dishes; a lamp; the chairs
 // book: a book bound in yellow cloth by the father's plate (part B)
 dinner:book=>({size:[160,40,0,0],anchor:[80,38],lights:[],draw({R,E}){R(2,6,156,14,'#f8f4ec',{sh:12});R(2,20,156,4,'#e8e0d0');for(const x of[8,148])R(x,24,4,14,'#6a4a32');
  for(let i=0;i<5;i++){const x=18+i*30;E(x,12,8,4,'#ffffff');E(x,12,5,2.5,['#c8904a','#e8c84a','#8a5a3a','#d8a070','#c8904a'][i]);R(x+10,8,1,8,'#c8c8d0')}
  E(80,4,10,4,'#e8e0d0');for(const x of[72,80,88])R(x,-8,1,10,'rgba(255,255,255,.4)');
  if(book){R(56,7,12,9,'#c8a838',{sh:2});R(56,7,12,1,'#e8d070');R(57,15,11,1,'#8a6a1e');R(56,8,1,8,'#a88a28')}}}),
 // a room in Ashby: a dorm bed, the blanket kicked off; a desk with a laptop asleep; a laundry pile
 dbed:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){R(2,8,92,22,'#5a6a8a',{sh:8});R(2,4,20,26,'#e8e4d8');R(60,14,34,16,'#3a4a6a');R(4,30,4,8,'#4a3a2a');R(88,30,4,8,'#4a3a2a')}}),
 ddesk:()=>({size:[64,44,0,0],anchor:[32,42],lights:[[20,6,1,.25]],draw({R}){R(2,12,60,8,'#8a6a4a',{sh:4});R(4,20,4,22,'#6a5038');R(56,20,4,22,'#6a5038');R(10,2,22,10,'#2a2a30');R(12,4,18,6,'#1a2a4a');R(44,4,6,8,'#c8c0b0');for(let i=0;i<3;i++)R(45+i*2,0,1,5,['#c83a2e','#3a6aa8','#2a2a30'][i])}}),
 laundry:()=>({size:[30,24,0,0],anchor:[15,22],lights:[],draw({R}){R(2,10,26,12,'#7a8a9a',{sh:3});R(6,6,12,8,'#8a2a3a');R(16,8,10,6,'#e8e0d0');R(4,16,8,4,'#3a4a3a')}}),
 // Lot 1: a surveyor's transit on a wooden tripod, brass gone green, aimed at the house
 transit:()=>({size:[28,56,0,0],anchor:[14,54],lights:[[14,30,3,.5]],draw({R}){R(10,6,10,6,'#6a8a6a',{sh:2});R(8,7,4,3,'#4a6a4a');R(13,2,4,4,'#7a9a7a');R(13,12,4,4,'#5a4a3a');
  for(const[x,dx]of[[13,-1],[15,0],[17,1]])for(let y=16;y<54;y++)R(x+Math.round(dx*(y-16)/4),y,1,1,'#7a5a3a')}}),
 hchair:()=>({size:[28,46,0,0],anchor:[14,44],lights:[],draw({R}){R(4,0,20,22,'#6a4a32',{sh:4});R(6,4,16,14,'#f4ecd0');R(2,22,24,6,'#6a4a32');R(4,28,3,16,'#5a3a24');R(21,28,3,16,'#5a3a24')}}),
 hlamp:()=>({size:[24,70,0,0],anchor:[12,68],lights:[[12,14,2.2,.55]],draw({R,E}){R(4,4,16,16,'#f8f0c8');R(4,4,16,2,'#ffffff');R(11,20,2,44,'#c8a040');E(12,66,8,3,'#c8a040')}})
};
const PROPK=new Set(['p4house','stree','carF','car','flagpole','kiosk','lamp','bench','kstove','ksink','kfridge','table','boxes','sofa','msofa','armchair','bed','adadesk','dollhouse','gcar','workbench','gfridge','mower',
 'island','sdesk','cookies','smodel','brochures','rcounter','flatfiles','fiche','terminal','rbench','john','lumber','saw','dumpster','dinner','hchair','hlamp','dbed','ddesk','laundry','transit']);
const NOSHADOW=new Set(['lamp','flagpole','p4house']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 const canopy=(a,cx,fy,p,inset=6)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-14]}})};
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});if(N)out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);else out[out.length-1].lights=[];break}
  case'stree':canopy(get('stree'+p.v+(p.dry?1:0),()=>SPEC.stree(p.v,!!p.dry)),cx,fy+1,p);break;
  case'carF':add(get('carF'+p.tint,()=>K.sedan('front',p.tint)),cx,fy+1,p);break;
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'boxes':add(get('boxes'+p.v,()=>SPEC.boxes(p.v|0)),cx,fy,p);break;
  case'lumber':add(get('lumber'+p.v,()=>SPEC.lumber(p.v|0)),cx,fy,p);break;
  case'saw':add(get('saw'+(p.sign?1:0),()=>SPEC.saw(!!p.sign)),cx,fy,p);break;
  case'hlamp':{const a=get('hlamp',SPEC.hlamp);add(a,cx,fy,p);break}
  case'dinner':add(get('dinner'+(p.book?1:0),()=>SPEC.dinner(!!p.book)),cx,fy,p);break;
  case'p4house':{// every light on: its windows and porch cut the dark like lamps do
   if(N)out.push({tx:p.x,ty:p.y,x:cx,y:fy,top:fy,draw:()=>{},lights:[[(p.x+1.5)*T,(p.y+3)*T,2*T,.5,true],[(p.x+4)*T,(p.y+3)*T,2*T,.5,true],[(p.x+6.5)*T,(p.y+3)*T,2*T,.5,true],[(p.x+5.5)*T,(p.y+6)*T,2*T,.5,true]]});break}
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
// The smoke haze (kit 23) outdoors: thick toward the top of the screen (the far side of the map), clear round the lead,
// the townsfolk and the lamps' pools, so it never hides the ground under the party, anyone in it, or a usable thing near
// them. Indoors no haze: only the creep's film at night. Then the yellow creep.
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M),camx=o.camx||0,camy=o.camy||0;
 if(M.id==='streets'||M.id==='phase4'){
  const clear=[];if(typeof G!=='undefined')clear.push([G.px+8-camx,G.py+4-camy,58]);
  (M.npcs||[]).forEach(n=>clear.push([n.x*T+8-camx,n.y*T+2-camy,22]));
  const lamps=N?(o.pools||[]).map(([x,y,r])=>[x,y,Math.max(24,r||0)]):null;if(N)lamps.forEach(([x,y])=>clear.push([x,y,20]));
  K.smokeHaze(ctx,now,{night:N,heavy:M.ph>=2,clear,lamps,ox:camx,oy:camy,col:A.smoke,top:.48})}
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// Late-summer suburb clothes: polos, a blazer and lanyard, a hi-vis vest and hard hat on the site. About 1 in 3 has a weird
// trait (Art, Townsfolk): Courtney's grin a little too wide, Wade's mirrored sunglasses (at night, by the creep, they catch
// a pallid light: spec 034, kit 25), Lorraine's bun full of pencils.
const {SKIN}=window.BL;
const FOLK={
 ada:{look:{skin:4,hair:6,hairC:0,acc:0},top:'#e8a0b8',pants:'#5a6a8a',shoes:'#e8e4dc',iris:'#3a2418',mouth:'flat',s:.36,puffs:'#1a1212'},
 rachel:{look:{skin:1,hair:4,hairC:3,acc:0},top:'#5a8a8a',coat:1,inner:'#f0ece0',pants:'#3a3a44',shoes:'#e8e4dc',iris:'#4a6a7a',mouth:'flat'},
 emeka:{look:{skin:4,hair:0,hairC:0,acc:1},top:'#3a4a6a',pants:'#5a5a64',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',glasses:1},
 courtney:{look:{skin:0,hair:5,hairC:3,acc:0},top:'#c84a5a',coat:1,inner:'#f4f0e6',pants:'#2a2a34',shoes:'#2a2018',iris:'#4a7aa8',mouth:'grin',lanyard:'#3a6aa8',wide:1},
 wade:{look:{skin:0,hair:2,hairC:2,acc:1},top:'#6a7a8a',pants:'#5a5040',shoes:'#5a4a3a',iris:'#3a4a5a',mouth:'flat',hivis:'#e8f040',hardhat:'#f0ece0',shades:1},
 gary:{look:{skin:0,hair:3,hairC:6,acc:2},top:'#3a6a4a',pants:'#c8b898',shoes:'#e8e4dc',iris:'#4a6a8a',mouth:'smile',cap:'#2a3a5a'},
 marisol:{look:{skin:2,hair:6,hairC:0,acc:0},top:'#e8c84a',pants:'#3a4a5a',shoes:'#5a4a3a',iris:'#3a2418',mouth:'smile',apron:'#f4f0e6'},
 patty:{look:{skin:0,hair:4,hairC:4,acc:0},top:'#c86a9a',pants:'#e8e4dc',shoes:'#e8e4dc',iris:'#5a7a5a',mouth:'grin',tote:'#5a8aa8'},
 lorraine:{look:{skin:3,hair:6,hairC:5,acc:0},top:'#6a5a7a',coat:1,inner:'#e8e2d0',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',pencils:1,s:.47},
 mason:{look:{skin:1,hair:1,hairC:2,acc:0},top:'#3a8ac8',pants:'#5a5a64',shoes:'#c83a2e',iris:'#4a5a6a',mouth:'smile',s:.4,helmet:'#e85a3a'},
 // neighbors, joggers, buyers, framers and patrons who don't say much in part A
 f1:{look:{skin:0,hair:2,hairC:1,acc:0},top:'#8a9aa8',pants:'#3a3a44',shoes:'#e8e4dc',mouth:'flat',mask:1},
 f2:{look:{skin:2,hair:4,hairC:0,acc:0},top:'#c8a070',pants:'#4a5a6a',shoes:'#5a4a3a',mouth:'smile'},
 f3:{look:{skin:1,hair:0,hairC:5,acc:1},top:'#7a5a3a',pants:'#3a4a5a',shoes:'#4a3a2a',mouth:'flat',hivis:'#e8f040',hardhat:'#e8c84a'},
 // part B: the family at the table in the house on Phase 4, in their 1896 Sunday best, faces smooth and pale as candle
 // wax with no eyes (pallid); and Brent Sayer, Meridale's VP, in a company polo and very clean boots
 mercy:{look:{skin:0,hair:4,hairC:2,acc:0},top:'#4a4a5a',pants:'#4a4a5a',shoes:'#2a2018',mouth:'flat',apron:'#f4f0e6',pallid:1,s:.5},
 amos:{look:{skin:0,hair:0,hairC:2,acc:0},top:'#2e2a34',coat:1,inner:'#e8e2d4',pants:'#2e2a34',shoes:'#1a1418',mouth:'flat',pallid:1,beard:'#5a3a24'},
 ruth:{look:{skin:0,hair:6,hairC:5,acc:0},top:'#1e1a22',coat:1,inner:'#1e1a22',pants:'#1e1a22',shoes:'#1a1418',mouth:'flat',pallid:1,s:.44},
 thomas:{look:{skin:0,hair:1,hairC:2,acc:0},top:'#5a4a3a',pants:'#3a3036',shoes:'#2a2018',mouth:'flat',pallid:1,s:.4},
 brent:{look:{skin:0,hair:2,hairC:3,acc:0},top:'#2a4a5a',pants:'#c8b898',shoes:'#e8dcc0',iris:'#4a6a8a',mouth:'grin'}
};
// what the template lacks: a cap, a hard hat, a bike helmet, a hi-vis vest, an apron, a dust mask, glasses, mirrored
// sunglasses, a lanyard, a tote bag with a small dog in it, a bun full of pencils, Ada's hair puffs, a too-wide grin
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.hivis){R(7,23,14,14,F_.hivis,{sh:3});R(7,30,14,2,'#c8c8d0');if(dir!=='side'){R(9,23,2,14,'#c8c8d0');R(17,23,2,14,'#c8c8d0')}}
 if(F_.apron&&dir!=='up'){R(8,26,12,14,F_.apron,{sh:3});R(8,26,12,1,shade(F_.apron,-.2))}
 if(F_.lanyard&&dir==='down'){R(10,23,1,8,F_.lanyard);R(17,23,1,8,F_.lanyard);R(12,30,5,6,'#f4f0e6')}
 if(F_.mask&&dir!=='up'){if(dir==='down')R(10,16,8,3,'#e8e4dc');else R(3,16,5,3,'#e8e4dc')}
 if(F_.glasses&&dir!=='up'){if(dir==='down'){R(8,11,5,3,'#2a2a30');R(15,11,5,3,'#2a2a30');R(9,12,3,1,'#c8d8e0');R(16,12,3,1,'#c8d8e0')}else{R(2,11,5,3,'#2a2a30');R(3,12,3,1,'#c8d8e0')}}
 if(F_.shades&&dir!=='up'){const gl=N?A.pallid:'#c8d8e8';if(dir==='down'){R(7,11,14,4,'#1a1a20');R(8,12,4,2,gl);R(16,12,4,2,gl)}else{R(1,11,7,4,'#1a1a20');R(2,12,4,2,gl)}}
 if(F_.wide&&dir==='down'){R(9,17,10,2,'#ffffff');R(8,16,1,2,'#5a1a22');R(19,16,1,2,'#5a1a22')}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}}
 if(F_.hardhat){const c=F_.hardhat;E(14,4,12,5,c);R(2,6,24,2,shade(c,-.2));R(8,0,12,2,shade(c,.2))}
 if(F_.helmet){const c=F_.helmet;E(14,4,11,6,c);for(let x=8;x<20;x+=4)R(x,0,2,4,shade(c,-.25))}
 if(F_.puffs){C(4,4,4,F_.puffs);C(24,4,4,F_.puffs);R(12,0,4,2,'#e8a0b8')}
 if(F_.pencils){E(14,-2,6,5,'#2a1a14');const P_=['#e8c84a','#e8c84a','#c83a2e','#e8c84a','#3a7ac8'];for(let i=0;i<5;i++)R(8+i*3,-9+(i%2)*2,1,8,P_[i])}
 // the Vales: a smooth pallid face with no eyes over the template's, a painted kind smile; Amos's beard below it
 if(F_.pallid&&dir!=='up'){const P1='#ece6d6',P2='#c8c0ae';if(dir==='down'){R(6,8,16,12,P1);R(16,9,6,11,P2);R(8,8,6,3,'#f8f4ea');if(F_.beard)R(8,17,12,6,F_.beard);R(10,16,8,1,'#a83a4a')}
  else{R(4,8,11,12,P1);R(11,9,4,11,P2);if(F_.beard)R(5,17,8,6,F_.beard);R(5,16,4,1,'#a83a4a')}}
 if(F_.tote&&dir!=='up'){const x=dir==='side'?14:20;R(x,26,9,10,F_.tote,{sh:2});R(x+1,22,1,5,shade(F_.tote,-.3));R(x+7,22,1,5,shade(F_.tote,-.3));E(x+4,24,3.5,3,'#e8c890');R(x+2,22,1,2,'#c8a070');R(x+6,22,1,2,'#c8a070');R(x+3,24,1,1,'#1a1414');R(x+5,24,1,1,'#1a1414')}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,108,8,44,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in High Water): drawn pixel by pixel in a layer, then a light rim on the lit edges
// and a dark outline. Each sits on a lit backing (Quality bar, Rim and backing).
const OL='#120c1c',D='#24141e',WH='#f4efe6',MR='#5a1a22';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
function Ly(w,h){const d=new Array(w*h).fill(null);const L={w,h,d,
 g:(x,y)=>(x<0||y<0||x>=w||y>=h)?null:d[y*w+x],
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)d[y*w+x]=c},
 r(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)L.p(x+i,y+j,c)},
 e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)L.p(x,y,c)}},
 tex(from,to,k=7){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(L.g(x,y)===from&&(x*3+y*5)%k===0)L.p(x,y,to)}};return L}
function finish(L){const{w,h,d}=L,o=d.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,v=d[i];
 if(v){if((x>0&&!L.g(x-1,y))||(y>0&&!L.g(x,y-1)))o[i]=sh(v,30)}
 else if(L.g(x-1,y)||L.g(x+1,y)||L.g(x,y-1)||L.g(x,y+1))o[i]=OL}return o}
const body=(L,c)=>{L.e(34,66,24,15,sh(c,-34));L.e(30,65,22,14,c);L.e(24,60,10,6,sh(c,18))};
const head=(L,cx,cy,rx,ry,s)=>{L.e(cx+1,cy+2,rx,ry,sh(s,-46));L.e(cx+1,cy+1,rx,ry-1,sh(s,-26));L.e(cx-1,cy,rx-1,ry-1,s);L.e(cx-5,cy-4,rx*.45,ry*.4,sh(s,14))};
function eye(L,x,y,ir,s){L.r(x+1,y,4,1,WH);L.r(x,y+1,6,5,WH);L.r(x+1,y+6,4,1,WH);
 L.r(x+1,y+1,4,5,ir);L.r(x+1,y+1,4,1,sh(ir,-45));L.r(x+2,y+2,2,3,D);L.p(x+3,y+2,'#ffffff');L.p(x+4,y+5,sh(ir,45));
 L.r(x,y-1,6,1,D);L.p(x+(s<0?-1:6),y,D);L.p(x+(s<0?-2:7),y-1,D)}
function mouth(L,cx,y,w,o){const x=cx-(w>>1);
 if(o){L.r(x+1,y,w-2,1,MR);L.r(x,y+1,w,3,MR);L.r(x+1,y+4,w-2,1,MR);L.r(x+1,y+1,w-2,1,WH);L.r(x+2,y+3,w-4,2,'#d8607a')}
 else{L.r(x+1,y+1,w-2,1,MR);L.p(x,y,MR);L.p(x+w-1,y,MR)}}
const ears=(L,s,y=33)=>{L.e(17,y,3,4,s);L.e(47,y,3,4,sh(s,-30));L.p(17,y,sh(s,-30))};
const nose=(L,s,y=36)=>{L.p(32,y,sh(s,-40));L.p(33,y+1,sh(s,-40));L.p(31,y+1,sh(s,10))};
const brows=(L,c,y=25,tilt=0)=>{L.r(21,y+tilt,6,1,c);L.r(37,y-tilt,6,1,c)};
const cheeks=(L,c)=>{L.r(19,38,4,2,c);L.r(41,38,4,2,c)};
const wrinkles=(L,s)=>{L.r(20,36,5,1,sh(s,-24));L.r(39,36,5,1,sh(s,-24));L.r(25,41,1,3,sh(s,-22));L.r(39,41,1,3,sh(s,-22));L.r(27,22,10,1,sh(s,-16))};
const stubble=(L,c,n=18,seed=981)=>{for(let i=0;i<n;i++)L.p(22+hsh(i,1,seed)*20,39+hsh(i,2,seed)*8,c)};
const shut=(L,t,w=6)=>{if(t)mouth(L,32,43,w,true);else L.r(32-(w>>1),44,w,1,MR)};
const PORT={
// Ada Okafor: nine, two hair puffs with pink ties, a pink T-shirt, a steady look that doesn't blink enough
ADA:{bg:'#3a2a3a',f(L,t){const s='#7a4a30',hc='#1a1212',u='#e8a0b8';
 body(L,u);L.r(28,48,8,4,sh(s,-20));
 ears(L,s,36);head(L,32,36,13,14,s);L.e(32,24,14,6,hc);L.e(17,18,7,7,hc);L.e(47,18,7,7,hc);L.tex(hc,sh(hc,18),4);L.r(21,22,3,2,u);L.r(41,22,3,2,u);
 eye(L,22,33,'#3a2418',-1);eye(L,36,33,'#3a2418',1);brows(L,hc,29);nose(L,s,40);cheeks(L,sh(s,18));
 if(t)mouth(L,32,45,6,true);else L.r(30,46,4,1,MR)}},
// Rachel Okafor, Ada's mother: late thirties, auburn hair in a clip, a teal cardigan, tired and polite
RACHEL:{bg:'#26323a',f(L,t){const s='#f0c0a0',hc='#8a4a2a',u='#5a8a8a';
 body(L,u);L.r(26,46,12,6,'#f0ece0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,16,7,hc);L.r(16,21,4,14,hc);L.r(44,21,4,14,sh(hc,-20));L.e(38,12,6,4,hc);L.r(34,12,8,2,'#c8a040');L.tex(hc,sh(hc,-18),5);
 eye(L,21,29,'#4a6a7a',-1);eye(L,37,29,'#4a6a7a',1);L.r(21,36,6,1,sh(s,-30));L.r(37,36,6,1,sh(s,-30));brows(L,sh(hc,-30),25,1);nose(L,s);shut(L,t,6)}},
// Emeka Okafor, Ada's father: forty, close-cropped hair, wire glasses, a navy polo, a jaw held tight
EMEKA:{bg:'#24283a',f(L,t){const s='#5a3424',hc='#141010',u='#3a4a6a';
 body(L,u);L.r(26,46,12,5,shade(u,.2));L.r(28,46,8,3,sh(s,-20));
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,15,5,hc);L.r(17,20,3,6,hc);L.r(44,20,3,6,hc);L.tex(hc,sh(hc,22),3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);for(const x of[20,36]){L.r(x,28,8,1,'#c8c8d0');L.r(x,35,8,1,'#c8c8d0');L.r(x,28,1,8,'#c8c8d0');L.r(x+7,28,1,8,'#c8c8d0')}L.r(28,30,8,1,'#c8c8d0');
 brows(L,hc,25,-1);nose(L,s);stubble(L,sh(hc,20),12);shut(L,t,6)}},
// Courtney, the sales agent: thirties, blond blowout, a red blazer and a lanyard, and a smile a little too wide that
// stays on a little too long (her weird trait)
COURTNEY:{bg:'#3a2a30',f(L,t){const s='#f4c8a8',hc='#e8c878',u='#c84a5a';
 body(L,u);L.r(26,46,12,8,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));L.r(25,48,1,12,'#3a6aa8');L.r(38,48,1,12,'#3a6aa8');L.r(28,56,9,7,'#f4f0e6');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,17,8,hc);L.r(15,21,5,18,hc);L.r(44,21,5,18,sh(hc,-20));L.e(16,38,4,4,hc);L.e(48,38,4,4,sh(hc,-20));L.tex(hc,sh(hc,22),5);
 eye(L,21,29,'#4a7aa8',-1);eye(L,37,29,'#4a7aa8',1);brows(L,sh(hc,-50),24);nose(L,s);cheeks(L,'#f0a0a0');
 // the smile: corner to corner, teeth showing even shut
 L.r(20,42,24,1,MR);L.r(21,43,22,2,WH);L.r(22,45,20,1,MR);L.p(19,41,MR);L.p(44,41,MR);if(t){L.r(22,45,20,2,'#d8607a');L.r(22,47,20,1,MR)}}},
// Wade Hollis, the site manager: fifties, sunburned, a white hard hat, a hi-vis vest, mirrored sunglasses he never takes off
// (his weird trait: they show the sky, not you)
WADE:{bg:'#3a3024',f(L,t){const s='#d89070',u='#6a7a8a';
 body(L,'#e8f040');L.r(26,46,12,6,u);L.r(22,52,20,3,'#c8c8d0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,15,15,s);L.e(32,21,17,8,'#f0ece0');L.r(12,25,40,3,sh('#f0ece0',-30));L.r(30,14,4,8,sh('#f0ece0',-14));
 L.r(18,30,12,7,'#1a1a20');L.r(34,30,12,7,'#1a1a20');L.r(29,31,6,1,'#1a1a20');for(const x of[19,35]){L.r(x,31,10,2,A.smoke);L.r(x,33,10,2,A.sky);L.r(x,35,10,1,'#8a6a4a')}
 brows(L,'#8a6a4a',28,-1);nose(L,s,39);stubble(L,'#a88a6a',16);wrinkles(L,s);if(t)mouth(L,32,43,8,true);else L.r(28,45,8,1,MR)}},
// Gary Lindgren, a neighbor: sixties, a navy cap, a white mustache, a green polo, a retiree's friendly squint
GARY:{bg:'#26302a',f(L,t){const s='#f0c0a0',hc='#e8e4dc',u='#3a6a4a',cap='#2a3a5a';
 body(L,u);L.r(26,46,12,5,shade(u,.2));L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.r(17,25,4,6,hc);L.r(43,25,4,6,hc);L.e(32,20,16,7,cap);L.r(14,23,36,3,sh(cap,-24));
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);L.r(21,30,6,1,sh(s,-20));L.r(37,30,6,1,sh(s,-20));brows(L,hc,26);nose(L,s,37);wrinkles(L,s);cheeks(L,'#e8907a');
 L.r(24,40,16,3,hc);if(t)mouth(L,32,44,8,true);else L.r(28,44,8,1,MR)}},
// Marisol Castillo, a neighbor: forties, dark hair pulled back, gold hoops, a yellow blouse, an apron, warm
MARISOL:{bg:'#3a3024',f(L,t){const s='#c8906a',hc='#1a1414',u='#e8c84a';
 body(L,u);L.r(22,50,20,14,'#f4f0e6');L.r(28,46,8,4,sh(s,-30));
 ears(L,s);L.e(16,38,2,3,'#c8a040');L.e(48,38,2,3,'#c8a040');head(L,32,33,14,15,s);L.e(32,20,15,6,hc);L.r(17,21,3,8,hc);L.r(44,21,3,8,hc);L.e(32,12,7,5,hc);L.tex(hc,sh(hc,22),5);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25);nose(L,s);cheeks(L,sh(s,16));
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
// Patty Dobbs, HOA social committee: fifties, a frosted bob, pink, cheerful at full volume; the little dog's ears in the
// corner (it rides in her tote)
PATTY:{bg:'#3a2634',f(L,t){const s='#f4c8b0',hc='#d8c0a0',u='#c86a9a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.e(52,56,9,8,'#e8c890');L.e(48,50,3,4,'#c8a070');L.e(56,50,3,4,'#c8a070');L.p(50,55,'#1a1414');L.p(54,55,'#1a1414');L.p(52,58,'#1a1414');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,18,9,hc);L.r(14,22,6,16,hc);L.r(44,22,6,16,sh(hc,-18));L.tex(hc,'#f0e4d0',3);
 eye(L,21,29,'#5a7a5a',-1);eye(L,37,29,'#5a7a5a',1);brows(L,sh(hc,-50),24);nose(L,s);cheeks(L,'#f08aa0');
 if(t)mouth(L,32,43,10,true);else{L.r(27,44,10,1,MR);L.p(26,43,MR);L.p(37,43,MR)}}},
// Lorraine Pike, the county recorder's clerk: sixties, a grey bun stuck full of pencils (her weird trait), half-moon
// glasses on a chain, a purple cardigan
LORRAINE:{bg:'#2a2a36',f(L,t){const s='#e8b898',hc='#a8a8b0',u='#6a5a7a';
 body(L,u);L.r(26,46,12,6,'#e8e2d0');L.r(28,46,8,3,sh(s,-30));
 const PC_=['#e8c84a','#e8c84a','#c83a2e','#e8c84a','#3a7ac8','#e8c84a','#5a8a3a'];for(let i=0;i<7;i++){const x=22+i*3;L.r(x,2+(i%3),2,12,PC_[i]);L.p(x,2+(i%3),'#2a2030')}
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.e(32,12,8,6,hc);L.r(17,21,3,8,hc);L.r(44,21,3,8,sh(hc,-20));L.tex(hc,sh(hc,-20),4);
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);L.r(20,34,8,1,'#c8a040');L.r(36,34,8,1,'#c8a040');L.r(28,34,8,1,'#c8a040');L.r(17,35,1,10,'#c8a040');L.r(46,35,1,10,'#c8a040');
 brows(L,sh(hc,-40),26);nose(L,s,38);wrinkles(L,s);shut(L,t,6)}},
// Mason, a kid on a bike: ten, a red bike helmet, a blue T-shirt, a gap in his teeth
MASON:{bg:'#26303a',f(L,t){const s='#f0c0a0',hc='#8a5a2a',u='#3a8ac8',hm='#e85a3a';
 body(L,u);L.r(28,48,8,4,sh(s,-30));
 ears(L,s,36);head(L,32,36,13,14,s);L.e(32,22,17,10,hm);L.r(15,26,34,3,sh(hm,-30));for(let x=22;x<44;x+=6)L.r(x,13,3,8,sh(hm,-24));L.r(18,28,6,3,hc);
 eye(L,22,33,'#4a5a6a',-1);eye(L,36,33,'#4a5a6a',1);brows(L,hc,30);nose(L,s,40);cheeks(L,'#f0a090');for(let i=0;i<8;i++)L.p(21+hsh(i,3,1141)*22,37+hsh(i,4,1141)*4,'#c8805a');
 if(t)mouth(L,32,45,8,true);else{L.r(28,46,8,2,MR);L.r(29,46,6,1,WH);L.p(32,46,MR)}}},
// part B. Mrs. Vale: a tall woman in an 1896 dress with a high collar and an apron, brown hair pulled back hard, and a
// face smooth and pale as candle wax: no eyes, no nose, only the shape of kind and a painted smile. Talking, the smile
// doesn't move; a dark line opens under it.
'MRS. VALE':{bg:'#3a3424',f(L,t){const s='#ece6d6',sd='#c8c0ae',hc='#5a3a24',u='#4a4a5a';
 body(L,u);L.r(22,50,20,14,'#f4f0e6');L.r(26,44,12,7,u);L.r(28,44,8,2,'#e8e2d4');
 L.e(33,34,14,16,sd);L.e(31,33,13,15,s);L.e(26,26,5,5,'#f8f4ea');L.e(32,20,15,6,hc);L.r(17,20,3,10,hc);L.r(44,20,3,10,sh(hc,-20));L.e(32,12,7,5,hc);L.tex(hc,sh(hc,-18),4);
 L.r(23,30,6,1,sd);L.r(36,30,6,1,sd);   // where eyes would be, only a shadow
 L.r(24,40,16,2,'#a83a4a');L.p(23,39,'#a83a4a');L.p(40,39,'#a83a4a');if(t){L.r(26,43,12,2,'#2a2030')}}},
// Brent Sayer, Meridale's VP of land: forties, gelled hair, a company polo with a little logo, a grin that wants to sell
BRENT:{bg:'#24303a',f(L,t){const s='#f0c0a0',hc='#8a6a3a',u='#2a4a5a';
 body(L,u);L.r(26,46,12,5,shade(u,.2));L.r(28,46,8,3,sh(s,-30));L.r(38,54,6,4,'#e8e4d8');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,15,6,hc);L.r(18,20,3,6,hc);L.r(43,20,3,6,hc);L.r(22,16,16,3,sh(hc,26));L.tex(hc,sh(hc,22),5);
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);brows(L,sh(hc,-40),25,-1);nose(L,s);
 L.r(24,42,16,1,MR);L.r(25,43,14,2,WH);L.p(23,41,MR);L.p(40,41,MR);if(t)L.r(25,45,14,2,'#d8607a')}},
// Amos Vale, at the head of the table: a dark Sunday coat, a beard, the same smooth wax face as Mrs. Vale
AMOS:{bg:'#3a3424',f(L,t){const s='#ece6d6',sd='#c8c0ae',hc='#5a3a24',u='#2e2a34';
 body(L,u);L.r(26,46,12,6,'#e8e2d4');L.r(30,48,4,8,'#1a1418');
 L.e(33,34,14,16,sd);L.e(31,33,13,15,s);L.e(26,26,5,5,'#f8f4ea');L.e(32,19,15,5,hc);L.r(17,19,3,8,hc);L.r(44,19,3,8,sh(hc,-20));L.tex(hc,sh(hc,-18),4);
 L.r(23,30,6,1,sd);L.r(36,30,6,1,sd);
 L.e(32,45,11,6,hc);L.r(22,41,20,2,hc);L.tex(hc,sh(hc,-18),3);
 L.r(25,39,14,2,'#a83a4a');if(t)L.r(27,42,10,2,'#2a2030')}},
// Ruth Vale, the elder girl: a black dress, two braids, the family's smooth wax face
RUTH:{bg:'#3a3424',f(L,t){const s='#ece6d6',sd='#c8c0ae',hc='#8a8478',u='#1e1a22';
 body(L,u);L.r(27,46,10,4,'#2a2430');
 L.e(33,35,12,14,sd);L.e(31,34,11,13,s);L.e(27,28,4,4,'#f8f4ea');L.e(32,23,13,6,hc);L.r(18,23,4,14,hc);L.r(42,23,4,14,sh(hc,-20));L.e(20,40,3,5,hc);L.e(44,40,3,5,sh(hc,-20));L.tex(hc,sh(hc,-18),4);
 L.r(24,32,5,1,sd);L.r(35,32,5,1,sd);
 L.r(26,41,12,2,'#a83a4a');L.p(25,40,'#a83a4a');L.p(38,40,'#a83a4a');if(t)L.r(28,44,8,2,'#2a2030')}},
// Thomas Vale, the boy: a brown jacket, short hair, the family's smooth wax face
THOMAS:{bg:'#3a3424',f(L,t){const s='#ece6d6',sd='#c8c0ae',hc='#5a3a24',u='#5a4a3a';
 body(L,u);L.r(27,46,10,4,'#e8e2d4');
 L.e(33,35,12,14,sd);L.e(31,34,11,13,s);L.e(27,28,4,4,'#f8f4ea');L.e(32,23,13,6,hc);L.r(19,23,3,6,hc);L.r(42,23,3,6,sh(hc,-20));L.tex(hc,sh(hc,-18),3);
 L.r(24,32,5,1,sd);L.r(35,32,5,1,sd);
 L.r(26,41,12,2,'#a83a4a');L.p(25,40,'#a83a4a');L.p(38,40,'#a83a4a');if(t)L.r(28,44,8,2,'#2a2030')}},
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a display motorhome on an RV lot after hours (spec 032) =================
// He sits at the motorhome's dinette (back room layout, spec 013), the seats still in their plastic. Behind him the big
// windshield: the dealership lot under a smoke-orange night sky, rows of motorhomes, balloons tied to the mirrors, a light
// pole going pallid. The cab's two captain's chairs face the glass; a price sheet hangs from the mirror.
const rv={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the motorhome's inside: beige walls, a ceiling, wood cabinets overhead
  R(0,0,VW,fy,'#d8ccb0');R(0,0,VW,14,'#e8e0cc');for(let x=0;x<VW;x+=40){R(x,14,38,22,'#8a6a48');R(x+2,16,34,18,'#9a7a56');R(x+17,30,4,2,'#c8a040')}
  // the windshield: wide, rounded at the corners, the lot outside
  const wx=16,wy=42,ww=VW-32,wh=fy-78;R(wx-6,wy-6,ww+12,wh+12,'#2a2420');
  const gr=c.createLinearGradient(0,wy,0,wy+wh);gr.addColorStop(0,'#2a1410');gr.addColorStop(.6,'#8a3a1e');gr.addColorStop(1,'#d8783a');c.fillStyle=gr;c.fillRect(wx,wy,ww,wh);
  // the smoke: soft bands drifting across the glow
  for(let i=0;i<9;i++){const y=wy+8+hsh(i,1,1151)*wh*.6,x=((hsh(i,2,1151)*ww+now*.006*(1+hsh(i,3,1151)))%(ww+80))-40;c.fillStyle='rgba(60,30,24,.25)';c.fillRect(wx+Math.max(0,x),y,Math.min(80,ww-Math.max(0,x)),3)}
  // the lot: rows of motorhomes in silhouette, balloons on their mirrors, a light pole
  const ly=wy+wh-26;for(let i=0;i<6;i++){const x=wx+6+i*((ww-12)/6),w=(ww-12)/6-8;R(x,ly-16,w,20,'#2a1e1c');R(x,ly-16,w,2,'#4a3430');R(x+4,ly-10,w*.4,5,'#3a2a28');
   const bc=['#e85a4a','#e8c84a','#3a8ac8','#f4f0e6'][i%4];R(x+w-2,ly-22,1,8,'#1a1414');c.fillStyle=bc;c.beginPath();c.arc(x+w-1,ly-25+Math.sin(now/700+i)*1.2,3,0,6.283);c.fill()}
  R(wx,ly+4,ww,wh-(ly+4-wy),'#3a2a24');for(let x=wx;x<wx+ww;x+=24)R(x,ly+10,12,1,'#e8e4d8');
  const px=wx+ww*.7;R(px,wy+10,2,ly-wy-8,'#1a1414');R(px-8,wy+8,18,4,'#1a1414');const lc=CR.lamp('#fff2c8','midLate');R(px-6,wy+12,14,2,lc);
  c.fillStyle=rgba(lc,.1);c.beginPath();c.moveTo(px-6,wy+14);c.lineTo(px+8,wy+14);c.lineTo(px+40,ly+4);c.lineTo(px-38,ly+4);c.fill();
  // the windshield's frame, the dash below it with a price sheet hung from the mirror
  R(wx+ww/2-1,wy,2,wh,'#2a2420');R(wx,wy+wh,ww,24,'#4a4038');R(wx,wy+wh,ww,2,'#6a5a4a');R(mid-6,wy-4,12,6,'#1a1414');R(mid-1,wy+2,1,10,'#c8c8d0');
  const sx=wx+ww-34;R(sx+6,wy,1,8,'#c8c8d0');R(sx,wy+8,14,18,'#f4f0e6');R(sx+2,wy+10,10,3,'#c83a2e');for(let j=0;j<3;j++)R(sx+2,wy+16+j*3,10-(j%2)*3,1,'#5a5048');   // the price sheet on a string
  // the two cab chairs' headrests at the foot of the glass, in plastic
  for(const x of[wx+12,wx+ww-44]){R(x,wy+wh-14,32,24,'#8a7a68');R(x+3,wy+wh-11,26,18,'#9a8a76');R(x+6,wy+wh-10,4,14,'rgba(255,255,255,.4)')}
  // the dinette's bench back behind him, still in its plastic: tan cushions, a shine on the wrap
  R(mid-74,fy-46,148,46,'#8a6a4a');R(mid-70,fy-42,140,38,'#b08a62');for(const x of[mid-24,mid+24])R(x,fy-42,1,38,'#8a6a4a');
  for(const x of[mid-62,mid-8,mid+40])R(x,fy-40,3,32,'rgba(255,255,255,.38)');R(mid-70,fy-42,140,2,'rgba(255,255,255,.45)');
  R(0,fy-4,VW,VH,'#6a5a4a')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the carpet, then the dinette table where the desk would be: wood-look laminate, a price tag on a string
  R(0,fy,VW,VH-fy,'#7a6a58');for(let i=0;i<80;i++)R(hsh(i,8,1152)*VW,fy+hsh(i,9,1152)*(VH-fy),2,1,i%3?'#8a7a66':'#6a5a48');
  R(mid-120,fy,240,12,'#a8885a');for(let x=mid-120;x<mid+120;x+=30)R(x,fy,1,12,'#8a6a44');R(mid-120,fy,240,2,'#c8a878');R(mid-120,fy+12,240,3,'#5a4430');
  R(mid-6,fy+15,12,VH-fy-15,'#c8c8d0');
  // on the table: a brochure fanned out, a dealership mug, a little tented sign
  R(mid-80,fy-4,30,4,'#f4f0e6');R(mid-78,fy-6,26,2,'#3a6aa8');R(mid+50,fy-14,12,14,'#f4f0e6');R(mid+52,fy-12,8,3,'#c83a2e');R(mid+62,fy-10,3,6,'#f4f0e6');
  R(mid+80,fy-10,20,10,'#f4f0e6');R(mid+82,fy-8,16,2,'#2a2030');R(mid+82,fy-4,12,1,'#8a8478')}
};

return{paint,props,folk,portraits,fx,rv,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 7; spec 032): a pink survey flag on a wire stake, its plastic faded by the sun.
registerKeepsake('phase-four',{w:24,h:24,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,24,24,-8,()=>{kShadow(14,20,5,3);
  // the wire stake, a little bent near the top
  for(let j=4;j<23;j++)R(7+((j<9)?(9-j)>>2:0),j,1,1,j>20?'#8a7a6a':'#9a9aa0');R(6,22,3,1,'#6a5a48');
  // the flag: faded pink plastic, folded once, darker where the fold kept it from the sun
  R(8,3,13,9,D);R(9,4,11,7,'#f0a8c0');R(9,4,11,1,'#f8c8d8');R(14,4,1,7,'#e090a8');R(15,5,5,5,'#f4b8cc');R(9,9,5,2,'#e898b4');
  R(19,10,2,2,'#f0a8c0');R(18,11,1,1,D);for(const[a,b]of[[11,6],[17,7],[12,9]])R(a,b,1,1,'#f8d8e4')});
 drawPin(x+5,y+1,'#ff8a3d')}});
