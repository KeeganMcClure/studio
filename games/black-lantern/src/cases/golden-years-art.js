// Black Lantern · cases/golden-years-art.js · Golden Years' art (spec 030 part A, Dec 3, 2026). Exposes window.GYA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, the main street, houses and cars, interiors, the clinic
// kit's hospital bed, and kits 20 and 21, which this case draws first: desert gravel and its edging, saguaro, palo verde,
// stucco, the golf cart, the hall handrail, the nurses' station and the TV lounge set), painted with Black Lantern's
// palette. This file adds the case's own pieces: Desert Rose's front, its sign and its rooms, the courtyard's dry
// fountain and shade sail, the strip's pharmacy, diner, cart dealer and motel, the west side's house and apartments, the
// four past rooms (a 1950s kitchen, a schoolroom, a bus station, a 1970s den), the residents' things, the townsfolk on the
// map and in the dialog box, Big Hat's briefing place (a date-shake stand at dusk) and the keepsake. Season 2's yellow
// creep goes on top from creep.js (window.BLC), at middle strength (spec 030).
// Late spring in the desert (spec 030, Art): a white-hot sky by day, stucco in sand and terracotta, gravel yards, saguaro
// and palo verde; at night buzzing lights, a dark courtyard, and on the hall a different light under each changed door.
// No autumn or winter pieces.
//
//   GYA.paint(M)             the map's still layer -> {c, glows}; GYA.props(M) its standing pieces, sorted with people
//   GYA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   GYA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   GYA.fx(ctx, o)           light and air after the light pass: heat shimmer outdoors by day, the hall's fluorescent hum,
//                            the past rooms' creep at the edges, then the yellow creep
//   GYA.stand                Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// Golden Years' accent colors (spec 030, Art: desert rose, terracotta, saguaro green, night-light fluorescent green-white;
// Bible, Art, Palette and Season 2 look), on top of the base palette:
const GY_ACCENT={rose:'#e8a07a',terracotta:'#b45f3a',saguaro:'#5e7a4c',fluor:'#e4f4e0',sand:'#d6bf98',adobe:'#c89a72',sky:'#f4ecd8',skyTop:'#bcd4e0',
 mountain:'#9a7a86',mountainFar:'#c4a8a8',pallid:'#e6da8c',tarnished:'#b0962e',glow:'#f4eebc',mint:'#a8d8c0'};
window.GYA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=GY_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'middle';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}
// the sky: white-hot by day, deep blue-black with stars at night; far mountains in two ranges
function sky(g,x0,x1,y0,y1,N){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,N?'#0a0c1c':A.skyTop);gr.addColorStop(1,N?'#2a2440':A.sky);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);
 if(N)for(let i=0;i<(x1-x0)/6;i++)if(hsh(i,1,801)<.5)F(g,x0+hsh(i,2,801)*(x1-x0),y0+hsh(i,3,801)*(y1-y0)*.7,1,1,hsh(i,4,801)<.2?A.pallid:'#c8c8d8')}
function mountains(g,x0,x1,fb,N,seed=0){for(const[h0,amp,col,ncol,f]of[[30,10,A.mountainFar,'#241e34',53],[18,7,A.mountain,'#18142a',23]])for(let x=x0;x<x1;x++){
  const h=h0+Math.sin((x+seed)/f)*amp+Math.sin((x+seed)/(f*.31))*3+Math.abs(Math.sin((x+seed)/7))*2;F(g,x,fb-h,1,h,N?ncol:col);if(!N&&hsh(x,h0,802)<.08)F(g,x,fb-h,1,2,shade(col,.2))}}

// ================= GROUND =================
const conc=(x,y)=>(x%32===0||y%32===0)?'#a8a094':['#cec6b6','#c8c0b0','#d4ccbc'][(hsh(x>>1,y>>1,805)*3)|0];
const GP={e:(x,y)=>K.gravel(x,y,T),d:(x,y)=>K.dryDirt(x,y,T,false),a:(x,y)=>K.asphalt(x,y,T),',':conc,m:(x,y)=>K.summerGrass(x,y,T,false),
 n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'tile'),w:(x,y)=>K.floor(x,y,T,'wood'),
 // the past rooms' floors: a 1950s checker, a schoolroom's oiled boards, a bus station's terrazzo, 1970s shag
 q:(x,y)=>{const c=(((x>>3)+(y>>3))&1);if(x%8===0||y%8===0)return c?'#d8d0c0':'#2a2a30';return c?(hsh(x>>1,y>>1,806)<.1?'#e8e0d0':'#f0ead8'):(hsh(x>>1,y>>1,807)<.1?'#3a3a44':'#30303a')},
 h:(x,y)=>{const r=(y/4)|0,off=(hsh(r,0,808)*40)|0;if(y%4===3||((x+off)%31===0))return'#3a2414';return['#7a4a2a','#6e4226','#84522e'][(hsh(((x+off)/31)|0,r,809)*3)|0]},
 t:(x,y)=>{if(x%32===0||y%32===0)return'#a88a4a';const n=hsh(x,y,810);return n<.05?'#6a6a7a':n<.09?'#b85a3a':n<.12?'#4a6a5a':['#e0d8c8','#d8d0c0','#e6dece'][(hsh(x>>1,y>>1,811)*3)|0]},
 s:(x,y)=>{const n=hsh(x,y,812),m=hsh(x>>1,y>>2,813);return n<.18?'#7a3a14':m<.3?'#c86a24':m>.8?'#e08a3a':'#b45a1e'}};
const SOFT=new Set('edm'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function stateKey(M){if(M.id==='hall')return[102,104,106,107].map(n=>mapState('r'+n)).join('');return M.past||''}
function paint(M){
 const key=M.id+M.light+M.ph+stateKey(M);if(still[key])return still[key];
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.e)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // the road's center line and curbs; the concrete paths' edging round the gravel
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#e0d8c8');F(g,tx*T,ty*T+T-1,T,1,'#3a3846')}
  if(a==='a'&&b===','){F(g,tx*T,ty*T+T-1,T,1,'#3a3846');F(g,tx*T,ty*T+T,T,1,'#e0d8c8')}
  }
 // the center line: one row for the whole road (where most columns' road starts), so it never steps
 const starts={};for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++)if(at(M,tx,ty)==='a'&&at(M,tx,ty+1)==='a'&&at(M,tx,ty+2)==='a'&&at(M,tx,ty-1)!=='a')starts[ty]=(starts[ty]|0)+1;
 const cl=Object.keys(starts).sort((p,q)=>starts[q]-starts[p])[0];
 if(cl!==undefined){const ty=+cl;for(let tx=0;tx<M.w;tx++)if(at(M,tx,ty+1)==='a')for(let x=0;x<T;x++)if(((tx*T+x)>>3)%2===0)F(g,tx*T+x,ty*T+T+7,1,2,'#e8c84a')}
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(40,30,40,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','courtback','farmback','fence']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,24,40,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,24,40,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
// a shop window in a stucco wall: glass with a reflection by day; at night dark, or lit (creep-tinted) when lit is true
function shopWin(g,x,y,w,h,M,glows,lit){const N=isNight(M),gl=N?(lit?CR.lamp('#f0d890',lvl(M)):'#1a1a28'):'#8aa8bc';
 F(g,x-1,y-1,w+2,h+2,'#3a3036');F(g,x,y,w,h,gl);if(!N){F(g,x+2,y+2,2,h-4,'#c8dcec');F(g,x,y+h*.6,w,h*.4,'#6a8aa0')}else if(lit)glows.push([x+w/2,y+h/2,T*1.1,.35]);
 F(g,x-2,y+h+1,w+4,2,shade(A.sand,.2))}
// a window with blinds: slats, half down by day; lit behind them at night when lit
function blindWin(g,x,y,w,h,M,glows,lit){const N=isNight(M);F(g,x-1,y-1,w+2,h+2,'#5a4a42');F(g,x,y,w,h,N?(lit?CR.lamp('#f0d890',lvl(M)):'#1c1a28'):'#a8c4d4');
 for(let yy=y;yy<y+h*.6;yy+=2)F(g,x,yy,w,1,N?(lit?'#c8b070':'#2a2834'):'#e8e2d4');F(g,x-2,y+h,w+4,2,'#e8e0d0');if(N&&lit)glows.push([x+w/2,y+h/2,T,.3])}
// a wall light by a door: lit at night (creep-tinted), it glows
function wallLight(g,x,y,M,glows){F(g,x,y,4,6,'#2a2030');F(g,x+1,y+1,2,4,isNight(M)?CR.lamp('#fff2c8',lvl(M)):'#d8d0b0');if(isNight(M))glows.push([x+2,y+4,T*1.3,.45])}
const STILL={
 // ---- outdoors: the sky and the mountains ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);sky(g,x0,x1,0,fb,N);mountains(g,x0,x1,fb,N,M.w*5);
  // a water tower far off, and the sun's glare low in the west by day
  if(M.id==='town'){const wx=24*T;F(g,wx,fb-30,1,20,N?'#14101e':'#8a7a86');F(g,wx+10,fb-30,1,20,N?'#14101e':'#8a7a86');F(g,wx-3,fb-40,16,10,N?'#1a1428':'#a08c96');F(g,wx-3,fb-40,16,2,N?'#241e34':'#b8a4ac')}},
 // ---- Saguaro Wells' north side ----
 drug(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-66,s=K.stucco(g,x0,x1,top,fb,T,{seed:1});
  signOn(g,[x0+8,s.face+5,x1-x0-16,10],'SAGUARO DRUG','#f4ecd8','#2a6a8a');
  shopWin(g,x0+6,fb-28,30,20,M,glows,false);shopWin(g,x1-42,fb-28,30,20,M,glows,true);
  const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#3a6a8a',T);F(g,dx-4,fb-1.1*T+4,8,8,N?'#1a1a28':'#a8c4d4');
  // a blade sign with Rx on it, off the corner
  F(g,x1-6,s.face+4,2,20,'#3a3036');F(g,x1-4,s.face+6,12,14,'#f4ecd8');K.signText(g,'RX',x1-1,s.face+10,'#c83a2e');
  CR.sign(g,'playbill',x0+10,fb-26,{w:7,h:9,glass:true});shadowBelow(g,x0,x1,fb)},           // the creep: a playbill taped in the window
 diner(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-62,s=K.stucco(g,x0,x1,top,fb,T,{col:A.terracotta,seed:2});
  signOn(g,[x0+10,s.face+4,x1-x0-20,10],'CHOLLA DINER','#e8f0e8','#3a7a5a');
  for(let i=0;i<3;i++)shopWin(g,x0+6+i*22,fb-30,18,16,M,glows,false);
  K.awning(g,x0+4,x1-4,fb-35,T);const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#6a3a2a',T);
  F(g,x0+30,fb-26,12,6,N?'#3a3036':'#f4ecd8');K.signText(g,'PIE',x0+31,fb-25,N?'#3a3036':'#c83a2e');shadowBelow(g,x0,x1,fb)},
 carts(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-64,s=K.stucco(g,x0,x1,top,fb,T,{seed:3});
  signOn(g,[x0+10,s.face+4,x1-x0-20,10],'FAIRWAY CARTS','#2e6a3a','#f4ecd8');
  // a showroom window with a cart inside it
  const wx=x0+8,wy=fb-34,ww=72,wh=26;F(g,wx-1,wy-1,ww+2,wh+2,'#3a3036');F(g,wx,wy,ww,wh,N?'#1a1a28':'#8aa8bc');
  if(!N){const a=get('cartwin',()=>K.golfCart('side','#c83a2e'));g.drawImage(a.c,Math.round(wx+16),Math.round(wy+wh-a.c.height+3));F(g,wx+3,wy+2,2,wh-4,'#c8dcec')}
  F(g,wx,wy+wh,ww,2,shade(A.sand,.2));const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#2e6a3a',T);
  // pennant flags strung across the top
  for(let x=x0+4;x<x1-4;x+=6){const y=s.face+18+Math.sin((x-x0)/(x1-x0)*Math.PI)*-3;F(g,x,y,4,1,'#3a3036');F(g,x+1,y+1,3,3,['#c83a2e','#e8c84a','#3a7ac8','#f4ecd8'][((x-x0)/6|0)%4])}
  shadowBelow(g,x0,x1,fb)},
 motel(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-56,s=K.stucco(g,x0,x1,top,fb,T,{edge:'tile',seed:4});
  // the office at the west end, then the rooms: numbered doors, a window and an air conditioner each
  F(g,x0+4,fb-30,22,18,N?CR.lamp('#f0d890',lvl(M)):'#8aa8bc');F(g,x0+3,fb-31,24,1,'#3a3036');signOn(g,[x0+4,s.face+3,24,8],'OFFICE','#f4ecd8','#2a4a6a');if(N)glows.push([x0+15,fb-20,T*1.2,.4]);
  [[31,1],[33,2],[35,3],[37,4],[39,5]].forEach(([tx,n])=>{const cx=tx*T+8;const gl=K.numberDoor(g,cx,fb-1.15*T,fb,n===2?'#3a6a8a':'#7a5a3a',n,T,{lit:N});if(gl)glows.push(gl);
   K.windowAC(g,cx+10,fb-1.2*T,T,{drip:n%2===1})});
  signOn(g,[x0+60,s.face+2,x1-x0-70,8],'DESERT STAR MOTEL','#f4ecd8','#c83a2e');
  CR.sign(g,'rag',x1-12,fb-12);shadowBelow(g,x0,x1,fb)},                                          // the creep: a yellow rag on a rail
 rose(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-62,s=K.stucco(g,x0,x1,top,fb,T,{edge:'tile',seed:5});
  for(const wx of[x0+10,x0+34,x1-74,x1-50,x1-26])blindWin(g,wx,fb-36,16,16,M,glows,false);
  // the portico: a flat roof on two square posts over the glass front doors
  const dx=p.door*T+16,pw=52;F(g,dx-pw/2,fb-48,pw,8,shade(A.sand,.08));F(g,dx-pw/2,fb-48,pw,2,shade(A.sand,.3));F(g,dx-pw/2,fb-40,pw,2,'rgba(30,20,30,.35)');
  for(const px of[dx-pw/2+2,dx+pw/2-8]){F(g,px,fb-40,6,40,shade(A.sand,.12));F(g,px+4,fb-40,2,40,shade(A.sand,-.18))}
  F(g,dx-16,fb-34,32,34,'#3a3036');for(const gx of[dx-15,dx+1]){F(g,gx,fb-33,14,33,N?'#202838':'#90b0c0');if(!N)F(g,gx+2,fb-31,2,20,'#c8dcec');F(g,gx+(gx<dx?11:1),fb-18,2,4,'#c8c0b0')}
  signOn(g,[dx-24,fb-47,48,6],'DESERT ROSE','#f4ecd8','#a8503a');
  wallLight(g,dx-22,fb-30,M,glows);wallLight(g,dx+18,fb-30,M,glows);
  // desert roses in pots either side of the doors
  for(const rx of[dx-30,dx+24]){F(g,rx,fb-8,8,8,A.terracotta);F(g,rx,fb-8,8,1,shade(A.terracotta,.3));for(let i=0;i<5;i++)F(g,rx+hsh(i,rx,821)*7,fb-13+hsh(i,2,821)*4,2,2,i%2?'#e88aa0':A.saguaro)}
  CR.sign(g,'ribbon',x0+60,fb-28);shadowBelow(g,x0,x1,fb)},                                         // the creep: a yellow ribbon on a downspout
 trap(g,p){const{x0,x1,y0,fb}=pbox(p),cx=(x0+x1)/2,cy=(y0+fb)/2;g.fillStyle='#c8b890';g.beginPath();g.ellipse(cx,cy,(x1-x0)/2,(fb-y0)/2-2,0,0,6.283);g.fill();
  g.fillStyle='#e0d4b0';g.beginPath();g.ellipse(cx-3,cy-1,(x1-x0)/2-4,(fb-y0)/2-5,0,0,6.283);g.fill();for(let x=x0+8;x<x1-8;x+=3)F(g,x,cy-4+((x*7)%9),2,1,'#c8b890')},
 // ---- the courtyard: Desert Rose's back wall, its glass door, the two wings and the low wall ----
 courtback(g,p,M,glows){const W=M.w*T,H=M.h*T,N=isNight(M);const s=K.stucco(g,0,W,0,4*T,T,{edge:'tile',seed:6});
  for(const wx of[2,5,8,15,18,21])blindWin(g,wx*T+1,1.6*T,14,16,M,glows,N&&wx===18);
  // the glass door to the hall
  const dx=11*T;F(g,dx-2,2*T,2*T+4,2*T,'#3a3036');for(const gx of[dx,dx+T])F(g,gx+1,2*T+1,T-2,2*T-1,N?'#202838':'#90b0c0');F(g,dx+T-1,2*T,2,2*T,'#3a3036');
  // the wings: stucco end walls down both sides, and a low wall along the bottom
  for(const sx of[0,W-T]){F(g,sx,4*T,T,H-4*T,shade(A.sand,-.08));for(let y=4*T;y<H;y+=4)F(g,sx+(sx?0:T-2),y,2,2,shade(A.sand,-.25));F(g,sx+(sx?0:T-3),4*T,3,H-4*T,'rgba(30,20,30,.25)')}
  F(g,0,H-T,W,T,shade(A.sand,-.12));F(g,0,H-T,W,2,shade(A.sand,.2));for(let x=0;x<W;x+=8)F(g,x,H-T+4,1,T-4,shade(A.sand,-.25));
  CR.sign(g,'chalk',3*T,3.3*T,{shape:2,col:'#d8c47a'})},                                          // the creep: a chalk mark low on the wall
 // ---- the yard (part B): the back of a 1955 farmhouse at four in the afternoon, and a rail fence round the yard ----
 farmback(g,p,M,glows){const W=M.w*T,fb=4*T;
  const gr=g.createLinearGradient(0,0,0,fb);gr.addColorStop(0,'#e8b070');gr.addColorStop(1,'#f4d8a0');g.fillStyle=gr;g.fillRect(0,0,W,fb);
  mountains(g,0,W,fb-28,false,77);
  // the house: a shingled roof, white clapboard, two windows with gingham curtains, the kitchen's screen door at x 9
  const x0=4*T,x1=16*T,eave=fb-44;K.roof(g,x0,x1,eave-14,eave,'#7a5a4a',T,4,true);
  F(g,x0,eave,x1-x0,fb-eave,'#f0ead8');for(let y=eave;y<fb;y+=3){F(g,x0,y,x1-x0,1,'#fffaf0');F(g,x0,y+2,x1-x0,1,'#c8c0b0')}
  F(g,x0,eave,1,fb-eave,'#3a3036');F(g,x1-1,eave,1,fb-eave,'#3a3036');
  for(const wx of[x0+14,x1-38]){F(g,wx-1,eave+8,26,20,'#3a3036');F(g,wx,eave+9,24,18,'#8ab0c8');F(g,wx+11,eave+9,1,18,'#f0ead8');
   for(let yy=eave+9;yy<eave+27;yy++){F(g,wx,yy,5,1,((yy>>1)&1)?'#e85a5a':'#f4f0e0');F(g,wx+19,yy,5,1,((yy>>1)&1)?'#e85a5a':'#f4f0e0')}}
  const dx=9*T;F(g,dx-1,fb-34,T+2,34,'#5a4a3a');F(g,dx+1,fb-32,T-2,32,'#ffe2a8');for(let yy=fb-32;yy<fb;yy+=2)F(g,dx+1,yy,T-2,1,'rgba(90,80,70,.35)');
  for(let xx=dx+1;xx<dx+T-1;xx+=2)F(g,xx,fb-32,1,32,'rgba(90,80,70,.25)');F(g,dx+1,fb-18,T-2,2,'#5a4a3a');F(g,dx+T-4,fb-17,2,2,'#c8c8d0');glows.push([dx+8,fb-14,T*1.2,.35]);
  F(g,dx-4,fb-2,T+8,2,'#8a7a6a');   // the back step
  // a rain barrel by the corner, a washtub on a nail
  F(g,x1-14,fb-16,10,16,'#6a4a2a');F(g,x1-14,fb-12,10,1,'#3a3036');F(g,x1-14,fb-5,10,1,'#3a3036');F(g,x0+46,eave+12,10,6,'#a8a8b0');
  CR.sign(g,'rag',x0+6,fb-14)},                                                                      // the creep: a yellow rag on the line hook
 fence(g,p,M){const W=M.w*T,H=M.h*T,w='#8a6a4a',wd='#5a4232';
  // posts and two rails down both sides and along the bottom, round the yard
  for(let y=4*T;y<H;y+=T){for(const sx of[4,W-12]){F(g,sx,y,4,T,w);F(g,sx+3,y,1,T,wd)}}
  for(const sx of[0,W-T])for(const ry of[.3,.7])for(let y=4*T;y<H;y+=1)if((y%T)<T-2)F(g,sx+(sx?2:6),y,8,1,(y%4)?w:wd);
  for(let x=0;x<W;x+=T){F(g,x+6,H-T,4,T,w);F(g,x+9,H-T,1,T,wd)}for(const ry of[4,10])F(g,0,H-T+ry,W,2,w);F(g,0,H-T+6,W,1,wd)},
 // ---- the west side: Edna's daughter's house, the Palo Verde Apartments ----
 joycehouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),eave=y0+30;K.roof(g,x0,x1,y0+4,eave,A.terracotta,T,3);
  const s=K.stucco(g,x0,x1,eave,fb,T,{seed:7});for(const wx of[x0+12,x0+40,x1-56,x1-30])if(Math.abs(wx+8-(p.door*T+8))>16)blindWin(g,wx,eave+16,16,16,M,glows,false);
  K.door(g,p.door*T+8,fb-1.1*T,fb,'#6a3a2a',T);wallLight(g,p.door*T+18,fb-26,M,glows);
  // a carport's shade on the right, a rock border along the front
  F(g,x1-4,eave+6,4,fb-eave-6,'#8a6a52');for(let x=x0;x<x1;x+=5)F(g,x,fb-3,4,3,['#a89888','#8a7a6a','#b8a898'][(x>>2)%3]);shadowBelow(g,x0,x1,fb)},
 apts(g,p,M,glows){const{x0,x1,fb}=pbox(p),mid=fb-2.6*T,top=fb-7.6*T;
  K.stucco(g,x0,x1,top,mid,T,{seed:8});K.stucco(g,x0,x1,mid,fb,T,{edge:'tile',seed:9});
  signOn(g,[x0+20,top+6,96,9],'PALO VERDE APTS','#f4ecd8','#3a6a4a');
  // upstairs doors along the walkway, downstairs doors on the ground; Ruben's is 3
  const deck=mid-2*T;[[19,5],[22,6],[25,7],[28,8]].forEach(([tx,n])=>K.numberDoor(g,tx*T+8,deck-1.15*T,deck,'#7a5a3a',n,T,{lamp:false}));
  [[19,1],[22,2],[25,3],[28,4]].forEach(([tx,n])=>{const gl=K.numberDoor(g,tx*T+8,fb-1.15*T,fb,n===3?'#3a5a7a':'#7a5a3a',n,T,{lit:false});if(gl)glows.push(gl)});
  K.walkway(g,x0+.6*T,x1-1.6*T,mid-2*T,fb,T,{post:3});K.metalStairs(g,x1-1.5*T,mid-T,fb,T);
  // the plastic chili wreath on 1, and a drained pool's corner showing past the end
  F(g,19*T+2,fb-1.1*T+2,4,4,'#c83a2e');F(g,19*T+3,fb-1.1*T+3,2,2,'#2e6a3a');shadowBelow(g,x0,x1,fb)},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=wallKind(M);
  if(kind[0]==='panel')K.paneling(g,T,W-T,0,3*T,kind[1],T);else K.innerWall(g,T,W-T,0,3*T,'plain',kind[1],T);
  if(kind[2]){F(g,T,2*T,W-2*T,T,kind[2]);F(g,T,2*T,W-2*T,1,shade(kind[2],.25));for(let x=T;x<W-T;x+=6)F(g,x,2*T+2,1,T-4,shade(kind[2],-.2))}   // a wainscot
  F(g,0,0,T,H,'#1e1826');F(g,T-2,0,2,H-T,'#3a3046');F(g,W-T,0,T,H,'#1e1826');F(g,W-T,0,2,H-T,'#2a2236');
  F(g,0,H-T,W,T,'#1e1826');F(g,T,H-T,W-2*T,2,'#3a3046');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){const c='#7a6a5a';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}
   else if(x===0||x===M.w-1){const sx=x===0?0:W-T;F(g,sx,y*T-14,T,T+14,'#5a4a3a');F(g,sx+(x===0?T-4:2),y*T-12,2,T+12,'#2a1e16')}}
  (DECOR[M.past||M.id]||DECOR[M.id.startsWith('r1')?'resident':'']||(()=>{}))(g,M,glows)},
 // ---- wall pieces (drawn on the back wall) ----
 halldoors(g,p,M){const x=p.x*T,y=.75*T;F(g,x-2,y-2,2*T+4,2.5*T+2,'#4a3a32');for(const dx of[0,T]){F(g,x+dx+1,y,T-2,2.5*T,'#c8b898');F(g,x+dx+3,y+4,T-6,12,'#90b0c0');F(g,x+dx+(dx?2:T-4),y+20,2,6,'#8a8a94')}
  F(g,x+2*T+4,y+16,6,9,'#3a3a44');for(let i=0;i<3;i++)F(g,x+2*T+5+(i%2)*2,y+18+i*2,1,1,'#c8c8d0');F(g,x+2*T+5,y+17,4,1,isNight(M)?'#4ac84a':'#c83a2e');
  K.signText(g,'MEMORY CARE',x+T-22,y-9,'#5a4a3a')},
 activities(g,p){const x=p.x*T+2,y=.4*T;F(g,x,y,44,30,'#8a6a4a');F(g,x+2,y+2,40,26,'#d8c8a0');K.signText(g,'BINGO',x+4,y+4,'#c83a2e');K.signText(g,'YOGA',x+4,y+11,'#3a6a8a');K.signText(g,'SING',x+4,y+18,'#3a7a4a');
  for(const[a,b,c]of[[28,4,'#e8a07a'],[32,13,'#f4ecb0'],[26,18,'#a8c8e8']])F(g,x+a,y+b,10,8,c)},
 painting(g,p){const x=p.x*T+4,y=.35*T,w=40,h=26;F(g,x-3,y-3,w+6,h+6,'#8a6a2a');F(g,x-2,y-2,w+4,h+4,'#b0962e');
  // a desert sunset gone sickly: its yellows are the creep's tarnished and pallid
  const gr=(yy,c)=>F(g,x,y+yy,w,h-yy,c);gr(0,'#c8b060');gr(5,A.pallid);gr(10,'#d8b050');gr(15,A.tarnished);gr(19,'#8a6a3a');
  for(let i=0;i<w;i++){const hh=3+Math.sin(i/5)*2;F(g,x+i,y+19-hh,1,hh,'#6a5a3a')}F(g,x+28,y+9,4,10,'#5a6a3a');F(g,x+26,y+12,2,4,'#5a6a3a');F(g,x+32,y+11,2,4,'#5a6a3a')},
 walltv(g,p,M,glows){const gl=K.wallTV(g,p.x*T+2,.6*T,T,{on:true});if(gl)glows.push(gl)},
 blinds(g,p,M,glows){blindWin(g,p.x*T+4,.4*T,p.w*T-8,1.8*T,M,glows,false)},
 license(g,p){const x=p.x*T+4,y=.6*T;F(g,x,y,24,18,'#3a2a1a');F(g,x+2,y+2,20,14,'#f0ead8');F(g,x+4,y+4,16,1,'#3a2a1a');for(let i=0;i<3;i++)F(g,x+4,y+7+i*2,12-i*3,1,'#8a8478');F(g,x+16,y+11,4,4,'#c8a040')},
 hatch(g,p){const x=p.x*T+4,y=.5*T,w=p.w*T-8;F(g,x-2,y-2,w+4,30,'#8a7a6a');F(g,x,y,w,26,'#2a2430');F(g,x,y+20,w,6,'#c8c0b0');F(g,x,y+19,w,1,'#e8e0d0');
  for(let i=0;i<3;i++){F(g,x+6+i*16,y+14,12,5,'#d8d8e0');F(g,x+7+i*16,y+12,10,2,'#b8b8c0')}},
 bingo(g,p,M){const x=p.x*T+4,y=.75*T;F(g,x,y,40,28,'#2a2430');for(let j=0;j<4;j++)for(let i=0;i<8;i++)F(g,x+3+i*4.6,y+4+j*6,3,4,(i===1&&j===0)?'#e8c84a':'#4a4450');K.signText(g,'BINGO',x+10,y-6,'#7a2a3a')},
 roomwin(g,p,M,glows){blindWin(g,p.x*T+4,.4*T,p.w*T-8,1.8*T,M,glows,false)},
 photos(g,p,M){const x0=p.x*T+2;for(let i=0;i<p.w+1;i++){const x=x0+i*13,y=.5*T+(i%2)*9;F(g,x,y,10,12,'#5a4a3a');F(g,x+1,y+1,8,10,['#c8b8a0','#a8b8c8','#d8c0a0','#b8c8a8'][(i+M.w)%4]);F(g,x+3,y+3,4,4,'#8a6a5a')}},
 scrubs(g,p){const x=p.x*T+3,y=.5*T;F(g,x+4,y,2,3,'#5a5a64');F(g,x,y+3,10,18,'#3a5a8a');F(g,x,y+3,10,2,'#5a7aaa');F(g,x+2,y+12,6,1,'#2a4a6a')},
 acwin(g,p,M,glows){shopWin(g,p.x*T+4,.4*T,p.w*T-8,1.6*T,M,glows,false);K.windowAC(g,p.x*T+10,1.2*T,T,{drip:true})},
 walllamp(g,p,M,glows){wallLight(g,p.x*T+6,2.4*T,M,glows)},
 // the past rooms' walls
 cabinets(g,p){const x0=p.x*T,x1=(p.x+p.w)*T;F(g,x0,.2*T,x1-x0,1.2*T,'#f4f0e0');for(let x=x0;x<x1;x+=T){F(g,x,.2*T,1,1.2*T,'#c8c0b0');F(g,x+T-4,.9*T,2,2,'#c8c8d0')}F(g,x0,1.4*T,x1-x0,2,'#c8c0b0');
  F(g,x0,2.2*T,x1-x0,.8*T,'#e85a5a');for(let x=x0;x<x1;x+=4)for(let y=2.2*T;y<3*T;y+=4)if(((x+y)>>2)&1)F(g,x,y,4,4,'#f4f0e0')},   // red and white checked tile behind the counter
 win50(g,p,M,glows){const x=p.x*T+6,y=.4*T,w=p.w*T-12,h=1.7*T;F(g,x-2,y-2,w+4,h+4,'#f4f0e0');F(g,x,y,w,h,'#b8e0f8');F(g,x,y+h*.7,w,h*.3,'#8ac87a');F(g,x+w/2,y,1,h,'#f4f0e0');
  for(const s of[0,1]){const cx=s?x+w-8:x-4;for(let yy=y-3;yy<y+h+2;yy++)F(g,cx,yy,12,1,((yy>>1)&1)?'#e85a5a':'#f4f0e0')}F(g,x-6,y-4,w+12,3,'#e85a5a');if(isNight(M))glows.push([x+w/2,y+h/2,T*1.2,.4])},
 clock50(g,p){const cx=p.x*T+8,cy=1.1*T;for(let i=0;i<12;i++){const a=i/12*6.283;F(g,cx+Math.cos(a)*8,cy+Math.sin(a)*8,2,2,'#c8a040')}F(g,cx-4,cy-4,8,8,'#f4f0e0');F(g,cx,cy-3,1,3,'#2a2430');F(g,cx,cy,3,1,'#2a2430')},
 cal50(g,p){const x=p.x*T+2,y=.6*T;F(g,x,y,12,18,'#f4f0e0');F(g,x,y,12,7,'#d8a040');F(g,x+2,y+2,8,3,'#6a8a4a');for(let j=0;j<3;j++)for(let i=0;i<4;i++)F(g,x+1+i*3,y+9+j*3,2,1,'#8a8478')},
 chalkboard(g,p){const x=p.x*T+2,y=.3*T,w=p.w*T-4,h=1.9*T;F(g,x-3,y-3,w+6,h+6,'#6a4a2a');F(g,x,y,w,h,'#2e3e34');F(g,x,y+h,w,3,'#8a6a42');F(g,x+10,y+h,6,2,'#f4f0e0');
  // the alphabet in a neat hand along the top, and sums below it
  K.signText(g,'ABCDEFGHIJKLMNOPQRSTUVWXYZ',x+3,y+3,'#c8d0c4');chalkSum(g,'12+7=19',x+8,y+13);chalkSum(g,'34-16=18',x+8,y+21);F(g,x+62,y+13,16,12,'#2e3e34');for(let i=0;i<5;i++)F(g,x+64+i*3,y+15,1,8,'#c8d0c4')},
 departures(g,p){const x=p.x*T+3,y=.3*T,w=p.w*T-6;F(g,x-2,y-2,w+4,38,'#3a3036');F(g,x,y,w,34,'#14121a');K.signText(g,'DEPARTURES',x+12,y+2,'#e8c84a');
  ['TUCSON 9 40','EL PASO 11 05','PHOENIX 1 15','BARSTOW 4 50'].forEach((t,i)=>K.signText(g,t,x+3,y+9+i*6,i===2?'#e8e0c8':'#c8c0a8'))},
 ticketwin(g,p,M,glows){const x=p.x*T+4,y=.75*T,w=p.w*T-8;F(g,x-3,y-10,w+6,2.25*T+10,'#6a4a2a');F(g,x,y,w,1.5*T,isNight(M)?'#c8c4a0':'#d8d4b8');for(let gx=x;gx<x+w;gx+=4)F(g,gx,y,1,1.5*T,'#b8903a');F(g,x,y+1.5*T,w,6,'#8a6a42');K.signText(g,'TICKETS',Math.round(x+(w-K.signWidth('TICKETS'))/2),y-8,'#f4e8c0');
  if(isNight(M))glows.push([x+w/2,y+T,T*1.4,.4])},
 depotclock(g,p){const cx=p.x*T+T,cy=1.1*T;g.fillStyle='#3a3036';g.beginPath();g.arc(cx,cy,11,0,6.283);g.fill();g.fillStyle='#f4f0e0';g.beginPath();g.arc(cx,cy,9,0,6.283);g.fill();
  for(let i=0;i<12;i++){const a=i/12*6.283;F(g,cx+Math.cos(a)*7,cy+Math.sin(a)*7,1,1,'#2a2430')}F(g,cx,cy-6,1,6,'#2a2430');F(g,cx-4,cy,4,1,'#2a2430')},
 owl(g,p){const x=p.x*T+3,y=.4*T,b='#a8703a',l='#c8924a';F(g,x,y,14,2,'#6a4a2a');F(g,x+6,y+2,1,3,l);           // a macrame owl on a stick: brown cord, wooden-bead eyes
  F(g,x+2,y+5,10,13,b);F(g,x+1,y+7,1,9,l);F(g,x+12,y+7,1,9,l);F(g,x+2,y+4,2,2,b);F(g,x+10,y+4,2,2,b);
  for(const ex of[x+3,x+8]){F(g,ex,y+7,4,4,'#e8c84a');F(g,ex+1,y+8,2,2,'#4a2a12')}F(g,x+6,y+11,2,2,'#e8904a');
  for(let i=0;i<5;i++)F(g,x+3+i*2,y+14,1,2,shade(b,-.25));for(let i=0;i<6;i++)F(g,x+2+i*2,y+18,1,3+(i%2)*2,l)},
 denwin(g,p,M,glows){const x=p.x*T+4,y=.4*T,w=p.w*T-8,h=1.8*T;F(g,x,y,w,h,isNight(M)?'#2a1a10':'#c8a868');for(const s of[0,1])F(g,s?x+w-12:x,y-2,12,h+4,'#c8641e');F(g,x+10,y-2,w-20,h+4,'#b85a1a');for(let xx=x;xx<x+w;xx+=3)F(g,xx,y-2,1,h+4,'#a04a14')}
};
// a sum on the chalkboard: digits from the sign font, + and = drawn by hand (the font has neither)
function chalkSum(g,t,x,y){const c='#e8ece4';for(const ch of t){if(ch==='+'){F(g,x+1,y+2,3,1,c);F(g,x+2,y+1,1,3,c);x+=6}else if(ch==='='){F(g,x+1,y+1,3,1,c);F(g,x+1,y+3,3,1,c);x+=6}
 else if(ch==='-'){F(g,x+1,y+2,3,1,c);x+=6}else{K.signText(g,ch,x,y,c);x+=4}}}
// each room's walls: [kind, color, wainscot]
function wallKind(M){if(M.past)return{kitchen:['plain',A.mint],school:['plain','#e0d8bc','#7a5a3a'],depot:['plain','#d0d8cc','#8a9a8a'],den:['panel','#7a5232']}[M.past];
 return{lobby:['plain','#e4d6bc','#b8a088'],office:['panel','#6a4a32'],dining:['plain','#e8dcc0','#a8b8a0'],hall:['plain','#dcd4bc','#b8c0b0'],joyceroom:['plain','#e4d4b4'],rubenapt:['plain','#c8c8b8']}[M.id]||['plain','#dcd6c4','#c0b8a8']}
const DECOR={
 hall(g,M,glows){const W=M.w*T,N=isNight(M),DX={101:2,102:6,103:10,104:14,105:24,106:28,107:32,108:36},PASTC={102:'#f4ecd0',104:'#ffe2a8',106:'#e0f0ff',107:'#ffb060'};
  K.handrail(g,T,W-T,2.15*T,T,{gaps:Object.values(DX).map(x=>[x*T-3,x*T+T+3]).concat([[17*T,22*T],[38.6*T,41.4*T]]),bumper:'#9ab0b4'});
  for(const[n,x]of Object.entries(DX)){const cx=x*T+8,st=PASTC[n]&&mapState('r'+n)==='b';
   K.numberDoor(g,cx,3*T-1.55*T,3*T,'#a88a68',n,T,{lamp:false});
   // a name plate beside the door, and every other door a memory box or the residents' drawings
   F(g,cx+11,1.5*T,8,4,'#f4f0e0');F(g,cx+12,1.5*T+1,6,1,'#5a4a3a');F(g,cx+12,1.5*T+3,4,1,'#8a8478');
   if(x>2){if(n%2){F(g,cx-21,1.1*T,10,12,'#6a4a32');F(g,cx-20,1.1*T+1,8,10,'#2a2430');F(g,cx-19,1.1*T+2,3,4,'#d8c8a8');F(g,cx-15,1.1*T+5,2,5,'#c83a2e');F(g,cx-19,1.1*T+7,3,3,'#e8e0d0')}
    else{for(let i=0;i<2;i++){const px=cx-22+i*7,py=1.0*T+i*3;F(g,px,py,6,8,'#f4f0e0');g.fillStyle=A.pallid;g.beginPath();g.arc(px+3,py+3,2,0,6.283);g.fill();F(g,px+1,py+6,4,1,'#5a8a4a')}}}   // every sun drawn the same yellow
   // the light under the door: a changed room shows its own decade's color at night
   if(N){const c=st?CR.lamp(PASTC[n],'early'):null;if(c){F(g,cx-6,3*T-1,12,2,c);glows.push([cx,3*T+2,T*1.1,.5])}}}
  // night lights low on the wall, fluorescent green-white
  for(const x of[4,12,26,34]){F(g,x*T+6,2.55*T,4,3,'#5a5a64');F(g,x*T+7,2.55*T+1,2,1,N?A.fluor:'#c8d0c8');if(N)glows.push([x*T+8,2.8*T,T*.9,.35])}
  // ceiling panels' glow down the corridor at night
  if(N)for(let x=3;x<42;x+=8)glows.push([x*T,4.5*T,T*1.6,.25])},
 lobby(g,M,glows){K.windowPane(g,18*T,.4*T,1.6*T,1.1*T,T,true);if(isNight(M))glows.push([20*T,1*T,T*1.2,.3])},
 office(g,M){F(g,1.5*T,.6*T,24,20,'#3a2a1a');F(g,1.5*T+2,.6*T+2,20,16,'#c8b898');F(g,1.5*T+6,.6*T+5,12,10,'#8a6a5a')},   // a portrait of the owner with a golf club
 dining(g,M,glows){for(const x of[2,15])glows.push(K.windowPane(g,x*T,.4*T,1.4*T,1*T,T,true))},
 resident(g,M,glows){F(g,10.2*T,.5*T,10,8,'#f4f0e0');F(g,10.2*T+1,.5*T+1,8,2,'#c83a2e');F(g,10.2*T+1,.5*T+4,6,1,'#8a8478')},   // a menu taped up: WED · MEATLOAF
 joyceroom(g,M,glows){glows.push(K.windowPane(g,9.6*T,.4*T,1.4*T,1.4*T,T,true))},
 rubenapt(){},
 kitchen(g,M,glows){const W=M.w*T,x=W-T,y=5*T-14,op=M.screen==='open';   // the screen door: shut, a dark yard through the mesh; open, the afternoon
  F(g,x,y,T,T+14,'#5a4a3a');F(g,x+2,y+2,T-4,T+12,op?'#ffd890':'#c8b890');for(let yy=y+2;yy<y+T+14;yy+=2)F(g,x+2,yy,T-4,1,'rgba(70,60,50,.3)');
  F(g,x+2,y+14,T-4,2,'#5a4a3a');F(g,x+3,y+15,2,2,'#c8c8d0');if(op){F(g,x-2,y+T+12,4,2,'#ffe2a8');glows.push([x+4,y+18,T*1.6,.55])}},
 school(g,M,glows){F(g,10.3*T,.3*T,4,1.6*T,'#8a8478');
  if(M.cloak){const y=5*T-14;F(g,0,y,T,T+14,'#4a3a2a');F(g,2,y+2,T-4,T+12,'#2a2a30');F(g,3,y+4,4,T,'#5a6a7a');F(g,8,y+6,4,T-2,'#6a5a4a');   // the cloakroom door: coats on hooks, the street past them
   F(g,2,y+T+8,T-4,4,'#c8c4bc');glows.push([T*.6,y+T,T*1.2,.3])}},depot(){},den(){}
};

// ================= STANDING PIECES =================
const SPEC={
 // the dry fountain in the courtyard (spec 034: stays case art): a round tiled basin, a fluted column, a bowl on top,
 // all dry, a rim of old water stains, pennies gone green on the bottom
 fountain:()=>({size:[128,84,0,0],anchor:[64,78],lights:[],draw({R,E,C}){const st='#d8c4a0',sd='#a8906a',tile='#3a7a8a';
  E(64,70,60,12,sd);R(4,56,120,14,st,{sh:20});E(64,56,60,12,shade(st,.15));E(64,57,54,9,'#b8a888');E(64,58,50,7,'#a89878');
  for(let x=10;x<120;x+=6)R(x,62,4,4,(x/6|0)%2?tile:'#e8dcc0');E(54,57,26,3,'#c0b090');for(const[x,y]of[[40,58],[70,60],[88,57],[56,61]])C(x,y,1.4,'#5a8a6a');
  R(56,22,16,36,st,{sh:5});for(let x=58;x<70;x+=3)R(x,22,1,36,sd);E(64,24,26,7,sd);E(64,22,26,6,st);E(64,22,22,4,'#b8a888');
  R(60,6,8,16,st,{sh:3});C(64,6,5,shade(st,.15));R(40,24,48,2,'#8a7a5a');R(62,22,1,30,'rgba(90,70,50,.4)')}}),
 // the shade sail: a triangle of canvas on three posts (drawn as a canopy, see-through when the lead walks under)
 sail:()=>({size:[160,116,0,0],anchor:[80,112],lights:[],draw({R}){const c='#e8dcc0',cd='#c8bca0';
  for(const x of[4,150]){R(x,10,4,102,'#5a5a64',{sh:1})}R(76,0,4,112,'#5a5a64');
  for(let y=8;y<44;y++){const t=(y-8)/36,x0=6+t*0,x1=152-t*70;R(x0+t*68,y,x1-x0-t*68,1,y%6===0?cd:c)}R(6,8,146,2,shade(c,.2))}}),
 // a potted prickly pear in a clay pot
 pot:()=>({size:[28,40,0,0],anchor:[14,38],lights:[],draw({R,E}){const t=A.terracotta,g=A.saguaro;R(5,24,18,14,t,{sh:5});R(3,22,22,4,shade(t,.2));
  for(const[x,y,rx,ry]of[[14,14,6,8],[8,8,5,6],[20,6,5,6],[14,2,4,5]]){E(x,y,rx,ry,g);E(x-1,y-1,rx*.5,ry*.5,shade(g,.25));R(x-1,y-ry,1,1,'#f4ecd8');R(x+2,y,1,1,'#f4ecd8')}R(18,1,3,3,'#e8a07a')}}),
 rosesign:()=>({size:[132,48,0,0],anchor:[66,46],lights:[],draw({R,E}){R(6,30,120,16,'#a8907a',{sh:16});for(let x=8;x<124;x+=10)R(x,32+(x%3),8,5,'#b8a08a');R(4,28,124,3,'#c8b8a0');
  R(6,2,120,28,'#f4ecd8',{sh:10});R(6,2,120,2,'#ffffff');R(6,28,120,2,'#c8b8a0');
  E(20,12,5,5,A.rose);E(18,10,3,3,shade(A.rose,.3));R(19,16,2,8,A.saguaro);R(15,19,4,2,A.saguaro)}}),
 townsign:()=>({size:[124,50,0,0],anchor:[62,48],lights:[],draw({R}){R(10,22,5,26,'#6a4a32');R(109,22,5,26,'#6a4a32');R(0,0,124,26,'#2e5a3a',{sh:10});R(2,2,120,22,'#3a6a4a');R(0,0,124,2,'#5a8a6a')}}),
 flag:()=>({size:[24,60,0,0],anchor:[6,58],lights:[],draw({R,E}){E(6,56,6,2,'#3a3036');R(5,4,2,52,'#e8e0d0');R(7,4,14,9,'#e8c84a',{sh:3});R(7,4,14,1,shade('#e8c84a',.3))}}),
 frontdesk:()=>({size:[160,56,0,0],anchor:[80,52],lights:[],draw({R,E}){R(0,18,160,6,'#e8dcc8');R(0,18,160,1,'#ffffff');R(4,24,152,28,'#a87a5a',{sh:24});for(let x=36;x<156;x+=32)R(x,26,1,24,'#7a5a3a');R(2,50,156,2,'#4a3424');
  R(4,10,40,8,'#d8d0c0');R(6,12,18,4,'#f4f0e0');R(60,12,6,6,'#c8a040');E(63,12,3,1.5,'#e8c060');                   // the sign-in book, the bell
  R(120,2,6,16,'#c8d8e8');for(const[x,y]of[[118,0],[124,-2],[126,3]])E(x,y,3,3,'#c84a5a');R(122,0,1,4,'#4a6a3a')}}),   // silk roses in a vase
 birdcage:()=>({size:[24,62,0,0],anchor:[12,60],lights:[],draw({R,E}){R(11,26,2,32,'#3a3036');R(5,56,14,4,'#3a3036');for(let x=2;x<23;x+=3)R(x,6,1,20,'#c8a040');E(12,6,11,4,'#c8a040');R(2,25,21,2,'#c8a040');
  E(12,18,3,2.4,'#e8d040');R(14,17,2,1,'#e8a040');R(12,16,1,1,'#2a2430')}}),                                                      // the canary, quiet
 ficus:()=>({size:[32,62,0,0],anchor:[16,60],lights:[],draw({R,C}){R(8,48,16,12,'#8a7a6a',{sh:4});R(15,26,2,22,'#6a4a32');for(let i=0;i<26;i++)C(6+hsh(i,1,831)*20,4+hsh(i,2,831)*28,3,i%3?'#5a7a4a':'#6a8a5a')}}),
 cooler:()=>({size:[22,54,0,0],anchor:[11,52],lights:[],draw({R,E}){R(3,22,16,30,'#e8e4dc',{sh:5});R(5,0,12,20,'#a8c8e0');R(5,0,12,3,'#c8e0f0');R(7,26,3,3,'#3a6ac8');R(12,26,3,3,'#c83a2e');R(1,36,4,8,'#f4f0e0')}}),
 sofa:()=>({size:[96,42,0,0],anchor:[48,40],lights:[],draw({R}){const c='#8a9a9a';R(4,2,88,18,c,{sh:20});R(4,2,88,2,shade(c,.25));R(2,18,92,12,shade(c,.15),{sh:20});for(const x of[34,62])R(x,20,1,10,shade(c,-.25));
  R(0,8,8,26,shade(c,-.1));R(88,8,8,26,shade(c,-.25));R(4,30,88,4,shade(c,-.35));R(6,34,3,6,'#3a281e');R(87,34,3,6,'#3a281e');R(20,4,14,10,'#e8a07a')}}),
 files:()=>({size:[64,62,0,0],anchor:[32,60],lights:[],draw({R}){for(const x of[2,34]){R(x,4,28,56,'#8a8a94',{sh:6});for(let j=0;j<4;j++){R(x+2,8+j*13,24,11,'#9a9aa4');R(x+11,12+j*13,6,2,'#c8c8d0')}R(x+20,2,4,3,'#c8a040')}}}),
 safe:()=>({size:[30,34,0,0],anchor:[15,32],lights:[],draw({R,C}){R(1,2,28,30,'#3a3a44',{sh:6});R(1,2,28,2,'#5a5a64');C(12,16,5,'#8a8a94');C(12,16,2,'#3a3a44');R(20,14,6,2,'#c8c8d0')}}),
 trophy:()=>({size:[22,40,0,0],anchor:[11,38],lights:[],draw({R,E}){R(4,32,14,6,'#5a3a24');R(9,20,4,12,'#c8a040');E(11,14,7,6,'#c8a040');E(10,12,3,3,'#e8d070');R(5,0,2,12,'#e8e0d0');R(5,2,8,1,'#e8e0d0')}}),
 mealcart:()=>({size:[30,56,0,0],anchor:[15,54],lights:[],draw({R}){R(2,4,26,46,'#b8b8c0',{sh:6});for(let j=0;j<5;j++){R(4,8+j*8,22,5,'#e8e4dc');R(10,6+j*8,10,3,'#c8c8d0')}R(4,50,4,4,'#2a2430');R(22,50,4,4,'#2a2430')}}),
 dresser:()=>({size:[64,46,0,0],anchor:[32,44],lights:[],draw({R}){const w='#8a6a4a';R(2,14,60,30,w,{sh:10});for(let j=0;j<3;j++){R(4,17+j*9,56,7,shade(w,.1));R(28,20+j*9,8,1,'#c8a040')}
  R(6,4,10,10,'#5a4a3a');R(7,5,8,8,'#c8b8a0');R(20,2,8,12,'#5a4a3a');R(21,3,6,10,'#a8b8c8');R(40,8,14,6,'#7a8aa8');for(let i=0;i<7;i++)R(41+i*2,9,1,4,['#c83a2e','#e8c84a','#3a7ac8'][i%3])}}),
 bookstack:()=>({size:[22,30,0,0],anchor:[11,28],lights:[],draw({R}){for(let i=0;i<5;i++)R(2+(i%2),24-i*5,18-(i%3),5,['#7a2a3a','#2a4a6a','#3a5a3a','#c8b890','#5a3a24'][i],{sh:3})}}),
 suitcase:()=>({size:[30,30,0,0],anchor:[15,28],lights:[],draw({R}){R(2,8,26,20,'#8a5a3a',{sh:6});R(2,8,26,2,'#a87a5a');R(10,4,10,5,'#3a2a1a');R(12,5,6,3,'#8a5a3a');R(4,16,22,1,'#5a3a24');R(22,12,6,8,'#e8dcc0')}}),
 recordplayer:()=>({size:[32,40,0,0],anchor:[16,38],lights:[],draw({R,E}){R(2,20,28,18,'#6a4a32',{sh:6});R(2,12,28,8,'#4a3424');E(14,16,9,3,'#14121a');E(14,16,2,1,'#c83a2e');R(24,13,2,6,'#c8c8d0');for(let i=0;i<4;i++)R(4,24+i*3,10,2,['#c83a2e','#3a7ac8','#e8c84a','#2a2430'][i])}}),
 // the 1950s kitchen
 range50:()=>({size:[34,50,0,0],anchor:[17,48],lights:[],draw({R,E}){const w='#f4f0e0';R(1,12,32,36,w,{sh:6});R(1,4,32,8,'#e8e4d8');R(1,4,32,1,'#c8c8d0');for(let x=4;x<30;x+=7)E(x+3,8,2,1,'#c8c8d0');
  R(1,10,32,2,'#c8c8d0');R(5,20,24,16,'#c8c8d0');R(7,22,20,12,'#3a3a44');R(1,44,32,4,'#c8c8d0');E(24,10,5,3,'#e85a5a');R(24,5,2,3,'#3a3036');E(24,7,4,3,'#e85a5a')}}),   // a red kettle
 sink50:()=>({size:[36,46,0,0],anchor:[18,44],lights:[],draw({R}){R(0,14,36,30,'#f4f0e0',{sh:6});R(0,12,36,4,'#e8e4d8');R(6,13,24,3,'#a8b8c0');R(16,4,3,9,'#c8c8d0');R(16,4,8,2,'#c8c8d0');R(2,18,15,22,'#e85a5a');R(19,18,15,22,'#e85a5a');R(30,14,4,6,'#e8dcc0')}}),
 icebox:()=>({size:[34,68,0,0],anchor:[17,66],lights:[],draw({R,E}){const w='#f0ecdc';R(2,8,30,56,w,{sh:7});E(17,8,15,7,w);E(14,6,8,3,shade(w,.25));R(2,30,30,1,'#c8c4b8');R(26,14,3,10,'#c8c8d0');R(26,36,3,12,'#c8c8d0');R(4,62,26,4,'#3a3036');
  R(8,40,6,6,'#e8c84a');R(16,44,5,5,'#7ac8e8')}}),                                                                                            // a drawing and a magnet
 dinette:()=>({size:[70,46,0,0],anchor:[35,44],lights:[],draw({R}){R(8,12,54,6,'#e8e0d0');R(8,12,54,1,'#ffffff');R(8,18,54,2,'#c8c8d0');R(33,20,4,20,'#c8c8d0');R(24,38,22,3,'#c8c8d0');
  for(const x of[0,60]){R(x,6,10,14,'#d84a4a',{sh:3});R(x,20,10,6,'#e85a5a');R(x+1,26,2,14,'#c8c8d0');R(x+7,26,2,14,'#c8c8d0')}R(18,8,10,4,'#f4f0e0');R(42,8,10,4,'#f4f0e0');R(30,4,8,8,'#a8d8c0')}}),
 cookiejar:()=>({size:[22,30,0,0],anchor:[11,28],lights:[],draw({R,E}){R(0,20,22,8,'#f4f0e0');E(11,14,7,8,'#f4f0e0');E(10,12,3,3,'#ffffff');R(9,4,4,4,'#e85a5a');R(16,12,4,2,'#e8a040');R(8,12,2,2,'#2a2430')}}),
 // the schoolroom
 schooldesk:()=>({size:[30,40,0,0],anchor:[15,38],lights:[],draw({R}){R(2,10,26,8,'#8a5a32',{sh:6});R(2,10,26,1,'#a87a52');R(18,12,3,3,'#2a2430');R(4,18,3,18,'#3a3036');R(23,18,3,18,'#3a3036');R(4,24,22,2,'#3a3036');R(6,0,18,10,'#7a4a2a',{sh:4})}}),
 teacherdesk:()=>({size:[64,48,0,0],anchor:[32,46],lights:[],draw({R,C}){R(2,14,60,32,'#7a4a2a',{sh:12});R(2,14,60,2,'#9a6a42');R(6,20,20,24,'#6a3a22');R(40,8,14,6,'#e8e0d0');C(14,10,4,'#c83a2e');R(14,5,1,3,'#4a6a2a');R(28,10,8,4,'#3a5a3a')}}),
 globe:()=>({size:[24,52,0,0],anchor:[12,50],lights:[],draw({R,C}){R(10,30,4,18,'#6a4a32');R(4,46,16,4,'#6a4a32');C(12,16,10,'#6a9ac8');C(10,13,4,'#8aba6a');C(15,20,3,'#8aba6a');C(8,20,2,'#d8c070');R(1,15,22,1,'#c8a040')}}),
 flagpole:()=>({size:[30,70,0,0],anchor:[6,68],lights:[],draw({R}){R(5,4,2,62,'#c8a040');R(2,64,8,4,'#6a4a32');R(7,6,22,14,'#f4f0e0');for(let j=0;j<7;j++)R(7,6+j*2,22,1,j%2?'#f4f0e0':'#c83a2e');R(7,6,10,8,'#2a3a7a');for(let i=0;i<6;i++)R(8+(i%3)*3,7+((i/3)|0)*3,1,1,'#f4f0e0')}}),
 potstove:()=>({size:[28,56,0,0],anchor:[14,54],lights:[],draw({R,E}){E(14,34,10,14,'#2a2a30');E(12,30,4,8,'#4a4a54');R(10,4,6,20,'#2a2a30');R(4,46,20,6,'#2a2a30');R(12,36,6,4,'#5a3a2a')}}),
 // the bus station
 depotbench:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){const w='#8a5a32';R(2,4,92,14,w,{sh:20});for(let y=6;y<18;y+=4)R(2,y,92,1,shade(w,-.2));R(0,18,96,6,shade(w,.15),{sh:20});
  for(const x of[0,30,62,92])R(x,8,4,20,'#5a5a64');R(4,24,88,2,'#3a281e');R(4,32,4,6,'#3a281e');R(88,32,4,6,'#3a281e')}}),
 lockers:()=>({size:[30,72,0,0],anchor:[15,70],lights:[],draw({R}){R(1,2,28,68,'#7a8a8a',{sh:6});for(let j=0;j<4;j++){R(3,4+j*16,24,14,'#8a9a9a');R(20,9+j*16,3,4,j===2?'#3a3036':'#c8a040')}}}),
 // the 1970s den
 console:()=>({size:[70,48,0,0],anchor:[35,46],lights:[[24,20,1.3,.45]],draw({R}){R(0,12,70,30,'#7a4a22',{sh:12});R(0,12,70,2,'#9a6a3a');R(4,16,40,24,'#2a2430');R(6,18,36,20,'#e8904a');R(6,18,36,6,'#f0b060');R(14,26,8,10,'#c85a2a');R(28,24,10,12,'#a83a1a');
  for(let y=16;y<40;y+=3)R(48,y,18,2,'#5a3a1a');R(4,42,4,4,'#3a281e');R(62,42,4,4,'#3a281e')}}),
 couch70:()=>({size:[96,42,0,0],anchor:[48,40],lights:[],draw({R}){const a='#a86a2a',b='#6a4a1a',c='#d8a050';R(4,2,88,18,a,{sh:20});for(let x=4;x<92;x+=8)R(x,2,2,18,b);for(let y=4;y<20;y+=6)R(4,y,88,1,c);
  R(2,18,92,12,shade(a,.1),{sh:20});for(let x=2;x<94;x+=8)R(x,18,2,12,b);R(2,19,92,1,'rgba(255,255,255,.5)');R(0,8,8,26,b);R(88,8,8,26,b);R(4,30,88,4,'#3a281e')}}),
 lavalamp:()=>({size:[22,52,0,0],anchor:[11,50],lights:[[11,20,1.1,.4]],draw({R,E}){R(2,36,18,14,'#6a4a2a',{sh:4});R(6,30,10,6,'#c8a040');E(11,20,5,12,'#d86a2a');E(10,14,3,4,'#e8c84a');E(12,24,2,3,'#e8c84a');R(8,6,6,4,'#c8a040')}}),
 hifi:()=>({size:[34,40,0,0],anchor:[17,38],lights:[],draw({R,E}){R(1,12,32,26,'#6a3a1a',{sh:6});R(1,10,32,3,'#8a5a2a');E(14,8,10,3,'#2a2430');E(14,8,2,1,'#e8c84a');for(let y=16;y<36;y+=3)R(4,y,26,2,'#4a2a12')}}),
 // the yard (part B): the stock tank, the windmill, the clothesline
 tank:()=>({size:[132,64,0,0],anchor:[66,60],lights:[],draw({R,E}){const st='#a8b0b4',sd='#7a8488';E(66,44,64,16,sd);R(2,22,128,22,st,{sh:30});
  E(66,22,64,16,'#c8d0d4');E(66,22,59,13,'#5e646a');E(66,22,56,11,'#6a7076');for(let x=8;x<126;x+=10)R(x,26,1,18,shade(st,-.2));R(2,32,128,2,shade(st,.2))}}),   // grey water that doesn't reflect
 windmill:()=>({size:[60,140,0,0],anchor:[30,136],lights:[],draw({R}){const m='#6a6a72';
  for(let y=30;y<134;y++){const t=(y-30)/104,hw=4+t*20;R(30-hw,y,2,1,m);R(28+hw,y,2,1,m)}for(let y=44;y<134;y+=18){const t=(y-30)/104,hw=4+t*20;R(30-hw,y,hw*2+2,1,shade(m,-.2))}
  R(26,22,10,8,'#7a7a82');R(36,24,16,3,'#8a8a92');R(48,18,8,14,'#c8c8d0');   // the head and the still tail vane
  for(let i=0;i<12;i++){const a=i/12*6.283,c=Math.cos(a),s=Math.sin(a);for(let r=4;r<22;r++)R(22+c*r,24+s*r,2,1,i%2?'#a8a8b0':'#d8d8e0')}R(20,22,4,4,'#3a3036')}}),
 clothesline:()=>({size:[80,58,0,0],anchor:[40,54],lights:[],draw({R}){R(2,6,3,48,'#6a4a2a');R(75,6,3,48,'#6a4a2a');R(0,6,8,2,'#6a4a2a');R(72,6,8,2,'#6a4a2a');R(4,9,72,1,'#e8e0d0');
  R(10,10,22,26,'#f4f0e6',{sh:3});R(10,10,22,1,'#ffffff');R(36,10,18,22,'#f4ecd8',{sh:3});R(58,10,8,10,'#4a6a9a');R(58,20,3,8,'#4a6a9a');R(63,20,3,8,'#4a6a9a');R(59,12,1,4,'#e8c84a')}}),   // sheets, and a little boy's overalls
 slippers:()=>({size:[24,12,0,0],anchor:[12,10],lights:[],draw({R}){R(2,4,8,5,'#f4e8f0');R(13,3,8,5,'#f4e8f0');R(3,5,6,1,'#e8a8b8');R(14,4,6,1,'#e8a8b8')}}),   // a pair of house slippers
 // the west side's rooms and the town's carts
 bed:()=>K.BED,stove:()=>K.kitchen('stove'),sink:()=>K.kitchen('sink'),fridge:()=>K.kitchen('fridge'),table:()=>K.tableChairs('#e8e0d0'),
 dtable:()=>K.tableChairs('#f4f0e0'),desk:()=>K.DESK,bench:()=>K.BENCH,mailbox:()=>K.mailbox(false),sidetable:()=>K.SIDE_TABLE
};
const PROPK=new Set(['saguaro','paloverde','pot','lamp','car','cart','bench','townsign','rosesign','polesign','flag','frontdesk','birdcage','ficus','cooler','sofa','chair','sidetable','desk','files','safe','trophy',
 'dtable','mealcart','station','armchair','hbed','dresser','recliner','bookstack','suitcase','recordplayer','range50','sink50','icebox','dinette','cookiejar','schooldesk','teacherdesk','globe','flagpole',
 'potstove','depotbench','lockers','console','couch70','lavalamp','hifi','mailbox','boxes','bed','stove','sink','fridge','table','fountain','sail','tank','windmill','clothesline','slippers']);
const NOSHADOW=new Set(['saguaro','paloverde','lamp','sail','flag','polesign','windmill','clothesline','slippers']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}))};
 const canopy=(a,cx,fy,p,inset=10)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-18]}})};
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'saguaro':canopy(get('sg'+p.a+p.v,()=>K.saguaro(p.a||1,p.v|0)),cx,fy+1,p,8);break;
  case'paloverde':canopy(get('pv'+p.a+p.v,()=>K.paloVerde(!!p.a,p.v|0)),cx,fy+1,p,8);break;
  case'sail':canopy(get('sail',SPEC.sail),cx,fy,p,4);break;
  case'windmill':canopy(get('windmill',SPEC.windmill),cx,fy,p,10);break;
  case'clothesline':canopy(get('clothesline',SPEC.clothesline),cx,fy,p,4);break;
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);break}
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'cart':add(get('cart'+p.tint,()=>K.golfCart('side',p.tint)),cx,fy,p);break;
  case'polesign':{const sp=K.poleSign(100,48,'#2a4a7a'),a=get('pole',()=>sp);if(!a.named){a.named=1;const g=a.c.getContext('2d'),[fx0,fy0,fw]=sp.face,mx=a.sx(fx0+fw/2),ty=a.sy(fy0);
    [['DESERT STAR','#c83a2e',2],['MOTEL','#2a4a7a',9],['VACANCY','#3a8a4a',16]].forEach(([t,c,dy])=>K.signText(g,t,Math.round(mx-K.signWidth(t)/2),ty+dy,c))}
   add(a,p.x*T+8,fy,p);break}
  case'townsign':{const a=get('townsign',SPEC.townsign);if(!a.named){a.named=1;const g=a.c.getContext('2d');const mx=a.sx(62),ty=a.sy(2);K.signText(g,'SAGUARO WELLS',mx-(K.signWidth('SAGUARO WELLS')>>1),ty+1,'#f0ead8');K.signText(g,'POP. 4200',mx-(K.signWidth('POP. 4200')>>1),ty+7,'#c8e0c8')}add(a,cx,fy,p);break}
  case'rosesign':{const a=get('rosesign',SPEC.rosesign);if(!a.named){a.named=1;const g=a.c.getContext('2d');const mx=a.sx(72),ty=a.sy(2);K.signText(g,'DESERT ROSE',mx-(K.signWidth('DESERT ROSE')>>1),ty+2,'#a8503a');K.signText(g,'CARE CENTER',mx-(K.signWidth('CARE CENTER')>>1),ty+8,'#5a6a4a')}add(a,cx,fy,p);break}
  case'chair':add(get('chair'+p.col,()=>K.armchair(p.col,false)),cx,fy,p);break;
  case'armchair':{const a=get('arm'+p.col+(p.back?1:0),()=>K.armchair(p.col,!!p.back));add(a,cx,fy,p);if(p.afghan){const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);
    out.push({tx:p.x,ty:p.y,x:cx,y:fy+.1,top:Y,lights:[],draw:(c,ox,oy)=>{F(c,X+3+ox,Y+2+oy,12,5,'#d8b830');for(let i=0;i<4;i++)F(c,X+4+i*3+ox,Y+7+oy,1,2,'#d8b830');F(c,X+3+ox,Y+3+oy,12,1,'#b0962e')}})}break}   // the creep: a yellow afghan
  case'recliner':add(get('rec'+p.col,()=>K.armchair(p.col,false)),cx,fy,p);break;
  case'station':{const calls=N?[2,5]:[5];add(get('station'+calls.join(''),()=>K.nurseStation(4,calls)),cx,fy+2,p);break}
  case'hbed':{const a=get('hbed',()=>K.hospitalBed(false));add(a,cx,fy+2,p);const X=Math.round(cx-a.ax),Y=Math.round(fy+2-a.ay);
   out.push({tx:p.x,ty:p.y,x:cx,y:fy+2.1,top:Y,lights:[],draw:(c,ox,oy)=>{F(c,X+5+ox,Y+16+oy,a.c.width-10,10,p.quilt);F(c,X+5+ox,Y+16+oy,a.c.width-10,1,shade(p.quilt,.25));for(let i=0;i<4;i++)F(c,X+7+i*5+ox,Y+19+oy,2,2,shade(p.quilt,-.2))}});break}   // the resident's own quilt
  case'boxes':add(get('boxes'+(p.x%3),()=>K.boxes(p.x%3)),cx,fy,p);break;
  case'fountain':add(get('fountain',SPEC.fountain),cx,fy,p);break;
  case'dinette':{const a=get('dinette',SPEC.dinette);add(a,cx,fy,p);if(p.book){const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);   // part B: a yellow book face down on the table, a card for a bookmark
    out.push({tx:p.x,ty:p.y,x:cx,y:fy+.1,top:Y,lights:[],draw:(c,ox,oy)=>{F(c,X+14+ox,Y+3+oy,7,4,A.tarnished||'#b8963a');F(c,X+14+ox,Y+3+oy,7,1,'#e8d070');F(c,X+19+ox,Y+1+oy,2,3,'#f4f0e0')}})}break}
  case'console':add(get('console',SPEC.console),cx,fy,p);break;
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
const OUT=new Set(['town','courtyard','westside','yard']);
const DECADE={kitchen:'#ffe2a8',school:'#f4ecd0',depot:'#d8ecf8',den:'#ffb060',yard:'#ffc890'};
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M),W=ctx.canvas.width,H=ctx.canvas.height;
 // the afternoon heat over the gravel and the road
 if(OUT.has(M.id)&&!N)K.heat(ctx,now,.55);
 // the hall at night: the fluorescent light hums, a faint green-white flicker
 if(M.id==='hall'&&N){const f=.03+.02*Math.sin(now/53)*Math.sin(now/211);ctx.fillStyle=rgba(A.fluor,Math.max(0,f));ctx.fillRect(0,0,W,H)}
 // a past room: its own decade's light, and the creep at the edges (a pallid fringe that breathes)
 if(M.past){ctx.globalCompositeOperation='lighter';ctx.fillStyle=rgba(DECADE[M.past],.05);ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
  const b=.16+.05*Math.sin(now/1700),X=-Math.round(o.camx||0),Y=-Math.round(o.camy||0),RW=M.w*T,RH=M.h*T,e=Math.min(RW,RH)*.2;ctx.save();ctx.beginPath();ctx.rect(X,Y,RW,RH);ctx.clip();
  for(const[x,y,w,h,gx0,gy0,gx1,gy1]of[[X,Y,RW,e,0,Y,0,Y+e],[X,Y+RH-e,RW,e,0,Y+RH,0,Y+RH-e],[X,Y,e,RH,X,0,X+e,0],[X+RW-e,Y,e,RH,X+RW,0,X+RW-e,0]]){
   const gr=ctx.createLinearGradient(gx0,gy0,gx1,gy1);gr.addColorStop(0,rgba(A.pallid,b));gr.addColorStop(1,rgba(A.pallid,0));ctx.fillStyle=gr;ctx.fillRect(x,y,w,h)}ctx.restore()}
 // the yellow creep (spec 034, kit 25): middle
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// Late-May desert clothes; scrubs on the staff. About 1 in 3 has a weird trait (Art, Townsfolk): Mr. Lusk's enormous
// grin, Crystal's rhinestone glasses (at night, by the creep, they catch a pallid light: spec 034, kit 25), Miss Tibbs'
// tiara and pageant sash, Clint's ten-gallon hat. The residents are people first: Mr. Abernathy's walker and Navy cap,
// Hap's golf visor, Mrs. Duarte's shawl, Mr. Banks' bow tie.
const {SKIN}=window.BL;
const FOLK={
 ruben:{look:{skin:2,hair:2,hairC:0,acc:0},top:'#2a3a5a',pants:'#2a3a5a',shoes:'#e8e4d8',iris:'#3a2418',mouth:'flat',lanyard:'#3a7ac8'},
 lusk:{look:{skin:1,hair:0,hairC:3,acc:0},top:'#f4f0e6',pants:'#c8b890',shoes:'#e8e4d8',iris:'#4a7a9a',mouth:'grin',watch:1},
 kemp:{look:{skin:0,hair:4,hairC:5,acc:1},top:'#7a5a9a',pants:'#7a5a9a',shoes:'#f4f0e6',iris:'#4a6a8a',mouth:'flat'},
 crystal:{look:{skin:0,hair:1,hairC:4,acc:0},top:'#e8a07a',pants:'#3a3a4a',shoes:'#c83a5a',iris:'#3a5a3a',mouth:'smile',gems:1},
 joyce:{look:{skin:0,hair:2,hairC:5,acc:0},top:'#7a8aa8',coat:1,inner:'#e8e2d0',pants:'#5a5a6a',shoes:'#6a5a4a',iris:'#5a6a7a',mouth:'flat'},
 walt:{look:{skin:0,hair:3,hairC:6,acc:1},top:'#8a8a7a',coat:1,inner:'#e8e2d0',pants:'#5a5a64',shoes:'#2a2018',iris:'#4a6a8a',mouth:'flat',cap:'#2a3a5a',walker:1,s:.48},
 inez:{look:{skin:2,hair:4,hairC:6,acc:0},top:'#5a3a5a',pants:'#3a2a3a',shoes:'#2a2018',iris:'#3a2418',mouth:'smile',shawl:'#c84a5a',pearls:1,s:.46},
 hap:{look:{skin:0,hair:3,hairC:6,acc:0},top:'#e8c8d8',pants:'#5a7a5a',shoes:'#f4f0e6',iris:'#4a7a9a',mouth:'smile',visor:'#f4f0e6',suspenders:'#3a5a8a'},
 lorraine:{look:{skin:0,hair:6,hairC:6,acc:0},top:'#c8a8d8',pants:'#c8a8d8',shoes:'#f4f0e6',iris:'#4a6a8a',mouth:'smile',tiara:1,sash:'#f4f0e6',s:.46},
 earl:{look:{skin:4,hair:3,hairC:5,acc:0},top:'#d8c8a0',coat:1,inner:'#f4f0e6',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'smile',bowtie:'#c83a2e'},
 soto:{look:{skin:2,hair:0,hairC:5,acc:1},top:'#f4f4f0',coat:1,inner:'#5a7aa8',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',tie:'#3a4a7a'},
 bonnie:{look:{skin:1,hair:1,hairC:4,acc:0},top:'#e85a6a',pants:'#3a3a44',shoes:'#f4f0e6',iris:'#3a5a3a',mouth:'smile',apron:'#f4f0e6'},
 clint:{look:{skin:1,hair:0,hairC:1,acc:3},top:'#c84a3a',pants:'#3a4a6a',shoes:'#6a4a2a',iris:'#3a2418',mouth:'grin',tengallon:'#e8dcc0'},
 // visitors, staff and residents who don't say much in part A
 f1:{look:{skin:3,hair:4,hairC:0,acc:0},top:'#5a9aa8',pants:'#e8dcc0',shoes:'#f4f0e6',mouth:'smile',visor:'#e8a07a'},
 f2:{look:{skin:0,hair:6,hairC:5,acc:1},top:'#a8c8a0',coat:1,inner:'#f4f0e6',pants:'#6a6a74',shoes:'#e8e4d8',mouth:'smile',s:.46},
 f3:{look:{skin:4,hair:2,hairC:0,acc:0},top:'#5a8a7a',pants:'#5a8a7a',shoes:'#f4f0e6',mouth:'flat'},
 // part B: Edna in her housecoat and slippers; Lusk's security man Boyd and his maintenance man Rudy
 edna:{look:{skin:0,hair:4,hairC:6,acc:0},top:'#e8a8b8',pants:'#e8a8b8',shoes:'#f4e8f0',iris:'#5a6a7a',mouth:'flat',apron:'#f4f0e6',s:.46},
 boyd:{look:{skin:1,hair:0,hairC:5,acc:0},top:'#2a2a34',pants:'#5a5a64',shoes:'#2a2018',iris:'#4a5a6a',mouth:'flat',lanyard:'#c8a040'},
 rudy:{look:{skin:2,hair:2,hairC:0,acc:0},top:'#8a7a5a',pants:'#3a4a5a',shoes:'#4a3a2a',iris:'#3a2418',mouth:'flat',cap:'#c83a2e'}
};
// what the template lacks: lanyards, caps and visors, the hats, the tiara and sash, the walker, the shawl and pearls, the
// bow tie, an apron, a gold watch, the rhinestone glasses (pallid glints at night)
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.lanyard&&dir==='down'){R(11,23,1,9,F_.lanyard);R(16,23,1,9,F_.lanyard);R(12,31,4,4,'#f4f0e6');R(12,31,4,1,F_.lanyard)}
 if(F_.tie&&dir==='down'){R(13,23,2,12,F_.tie)}
 if(F_.bowtie&&dir==='down'){R(10,22,8,3,F_.bowtie);R(13,22,2,3,shade(F_.bowtie,-.3))}
 if(F_.suspenders&&dir!=='side'){R(9,23,2,16,F_.suspenders);R(17,23,2,16,F_.suspenders)}
 if(F_.apron&&dir!=='up'){R(8,30,12,10,F_.apron,{sh:3});R(8,30,12,1,shade(F_.apron,-.2))}
 if(F_.sash&&dir!=='up'){for(let i=0;i<12;i++)R(dir==='side'?9+i*.6:7+i,23+i*1.2,3,3,F_.sash);R(15,35,3,3,'#e8c84a')}
 if(F_.shawl){R(4,22,20,8,F_.shawl,{sh:4});R(4,22,20,1,shade(F_.shawl,.25));if(dir==='down'){R(12,28,4,6,F_.shawl);for(let i=0;i<5;i++)R(5+i*4,30,1,2,shade(F_.shawl,-.3))}}
 if(F_.pearls&&dir==='down')for(let i=0;i<5;i++)C(10+i*2,23+(i%4?1:0),.9,'#f4f0e6');
 if(F_.watch&&dir!=='up')R(dir==='side'?13:3,36,4,2,'#e8c84a');
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3));R(12,1,4,2,'#e8c84a')}}
 if(F_.visor){const c=F_.visor;if(dir==='side'){R(6,3,16,2,c);R(0,4,8,2,c)}else if(dir==='up')R(5,3,18,2,c);else{R(5,3,18,2,c);R(7,5,14,2,shade(c,-.2))}}
 if(F_.tengallon){const c=F_.tengallon;E(14,4,22,4,c);E(14,5,20,2,shade(c,-.2));R(6,-8,16,12,c,{sh:4});R(6,1,16,2,'#6a4a2a');R(10,-8,8,2,shade(c,-.15))}
 if(F_.tiara&&dir!=='side'){R(8,1,12,2,'#e8c84a');for(const[x,h]of[[9,2],[13,4],[17,2]])R(x,1-h,2,h,'#e8c84a');C(14,-2,1,'#e8a0c8')}
 if(F_.gems&&dir!=='up'){if(dir==='down'){for(const gx of[6,15]){R(gx,10,8,6,'#c83a8a');R(gx+1,11,6,4,'#d8e8f0');R(gx+3,12,2,2,'#2a2030');R(gx-1,9,2,2,'#f4f0e6');R(gx+7,9,2,2,'#f4f0e6')}R(13,12,2,1,'#c83a8a');
   if(N){R(7,10,2,2,A.pallid);R(16,10,2,2,A.pallid)}}else{R(4,10,8,6,'#c83a8a');R(5,11,6,4,'#d8e8f0');R(6,12,2,2,'#2a2030');R(3,9,2,2,'#f4f0e6');if(N)R(5,10,2,2,A.pallid)}}
 if(F_.walker&&dir!=='up'){const x=dir==='side'?-2:2;R(x,30,1,20,'#c8c8d0');R(x+24,30,1,20,'#c8c8d0');R(x,30,25,1,'#c8c8d0');R(x,40,25,1,'#a8a8b0');R(x-1,48,3,2,'#c8e8a8');R(x+23,48,3,2,'#c8e8a8')}}   // tennis balls on its feet
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,96,8,32,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in Sunrise Service): drawn pixel by pixel in a layer, then a light rim on the lit
// edges and a dark outline. Each sits on a lit backing (Quality bar, Rim and backing).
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
const specs=(L,c,y=29)=>{for(const x of[20,36]){L.r(x,y-1,9,1,c);L.r(x,y+7,9,1,c);L.r(x,y,1,7,c);L.r(x+8,y,1,7,c)}L.r(29,y+1,7,1,c)};
const PORT={
// Ruben Ochoa, the night aide: forties, short black hair going grey at the temples, tired kind eyes, navy scrubs, a
// lanyard with his badge
RUBEN:{bg:'#26303e',f(L,t){const s='#c98e62',hc='#1b1414',u='#2a3a5a';
 body(L,u);L.r(26,46,12,6,sh(u,-20));L.r(28,46,8,4,sh(s,-30));L.r(23,48,2,14,'#3a7ac8');L.r(39,48,2,14,'#3a7ac8');L.r(36,58,7,8,'#f4f0e6');L.r(37,60,5,2,'#3a7ac8');
 ears(L,s);head(L,32,33,14,15,s);L.e(31,21,15,6,hc);L.r(17,21,4,8,hc);L.r(43,21,4,8,sh(hc,10));L.r(17,24,3,4,'#9aa0a6');L.r(44,24,3,4,'#9aa0a6');
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);L.r(21,36,6,1,sh(s,-30));L.r(37,36,6,1,sh(s,-30));brows(L,hc,25,1);nose(L,s);L.r(26,40,12,2,sh(hc,40));
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
// Dwayne Lusk, the owner: fifties, a deep golf tan, blond hair sprayed in place, a white polo, and a grin with far too
// many very white teeth (his weird trait)
'MR. LUSK':{bg:'#3a3026',f(L,t){const s='#d89868',hc='#d8b25a',u='#f4f0e6';
 body(L,u);L.r(26,46,12,5,sh(u,-20));L.r(28,46,8,6,sh(s,-20));L.r(30,48,4,6,u);L.p(31,49,'#c8c8d0');L.p(31,52,'#c8c8d0');
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,16,7,hc);L.r(16,20,4,8,hc);L.r(44,20,4,6,sh(hc,-20));L.r(24,16,18,3,sh(hc,30));
 eye(L,21,28,'#4a7a9a',-1);eye(L,37,28,'#4a7a9a',1);brows(L,sh(hc,-50),24,-1);nose(L,s,35);cheeks(L,'#e07860');
 L.r(20,39,24,6,MR);L.r(21,39,22,4,WH);for(let x=22;x<43;x+=2)L.p(x,40,'#d8d4cc');L.r(22,43,20,1,'#d8607a');if(t)L.r(22,44,20,2,MR)}},
// Dottie Kemp, the day nurse: late fifties, grey-blond hair in a bun, reading glasses on a chain, lavender scrubs
'NURSE KEMP':{bg:'#2e2a3a',f(L,t){const s='#f2cfae',hc='#b8b0a0',u='#7a5a9a';
 body(L,u);L.r(26,46,12,6,sh(u,-24));L.r(28,46,8,4,sh(s,-30));for(let i=0;i<10;i++)L.p(20+i*2.4,46+Math.sin(i/3)*3,'#c8a040');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.e(32,13,6,5,hc);L.r(17,21,3,8,hc);L.r(44,21,3,8,sh(hc,-20));
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);specs(L,'#6a5a7a',30);brows(L,sh(hc,-40),26);nose(L,s,37);wrinkles(L,s);
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
// Crystal Haney, the front-desk manager: thirties, red hair teased high, a coral blouse, and cat-eye glasses so covered
// in rhinestones they sparkle (her weird trait)
CRYSTAL:{bg:'#3a2a30',f(L,t){const s='#f6d7b8',hc='#b94a2c',u='#e8a07a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(24,48,16,2,sh(u,24));
 ears(L,s);L.p(17,37,'#e8c84a');L.p(47,37,'#e8c84a');head(L,32,34,14,15,s);L.e(32,18,18,10,hc);L.r(15,20,5,16,hc);L.r(44,20,5,16,sh(hc,-20));L.e(30,12,10,5,sh(hc,20));
 for(const x of[19,35]){L.r(x,28,11,8,'#c83a8a');L.r(x+1,29,9,6,'#d8e8f0');L.r(x+9,26,3,3,'#c83a8a')}for(const[x,y]of[[19,28],[23,27],[29,28],[35,28],[39,27],[45,28],[21,35],[41,35]])L.p(x,y,'#ffffff');
 L.r(22,30,4,4,'#3a5a3a');L.r(38,30,4,4,'#3a5a3a');L.p(23,30,'#ffffff');L.p(39,30,'#ffffff');L.r(30,31,5,1,'#c83a8a');nose(L,s,38);cheeks(L,'#f0a0a8');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,'#c83a5a');L.p(27,43,'#c83a5a');L.p(36,43,'#c83a5a')}}},
// Joyce Pell, Edna's daughter: sixties, short silver hair, a blue cardigan, worn out with worry
JOYCE:{bg:'#2a2e3a',f(L,t){const s='#f0c8a8',hc='#b8b8c0',u='#7a8aa8';
 body(L,u);L.r(26,46,12,6,'#e8e2d0');L.r(28,46,8,3,sh(s,-30));for(const y of[52,57])L.p(30,y,'#e8e2d0');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,16,8,hc);L.r(16,22,4,10,hc);L.r(44,22,4,10,sh(hc,-20));L.tex(hc,sh(hc,-20),5);
 eye(L,21,29,'#5a6a7a',-1);eye(L,37,29,'#5a6a7a',1);L.r(21,36,6,1,sh(s,-34));L.r(37,36,6,1,sh(s,-34));brows(L,sh(hc,-50),25,1);nose(L,s);wrinkles(L,s);
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
// Walt Abernathy, a resident: ninety, a Navy veteran's cap, white stubble, big ears, a grey cardigan
'MR. ABERNATHY':{bg:'#283040',f(L,t){const s='#f0c8a8',u='#8a8a7a',cap='#2a3a5a';
 body(L,u);L.r(26,46,12,6,'#e8e2d0');L.r(28,46,8,3,sh(s,-30));for(const y of[52,58])L.p(30,y,'#c8c0b0');
 L.e(16,34,4,6,s);L.e(48,34,4,6,sh(s,-30));head(L,32,34,14,15,s);L.r(17,28,4,4,'#ece8de');L.r(43,28,4,4,'#ece8de');
 L.e(32,20,16,8,cap);L.r(14,24,36,3,sh(cap,-20));L.r(26,15,12,4,'#e8c84a');L.r(28,16,8,2,cap);
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);brows(L,'#ece8de',27,0);nose(L,s,37);wrinkles(L,s);L.tex(s,sh(s,-10),4);
 for(let i=0;i<14;i++)L.p(23+hsh(i,1,841)*18,40+hsh(i,2,841)*6,'#e8e4dc');
 if(t)mouth(L,32,44,6,true);else L.r(29,45,6,1,MR)}},
// Inez Duarte, a resident: eighties, silver hair in a bun, pearls, a red shawl, a gracious smile
'MRS. DUARTE':{bg:'#3a2a34',f(L,t){const s='#c98e62',hc='#ece8de',u='#5a3a5a';
 body(L,'#c84a5a');L.r(24,46,16,6,u);for(let i=0;i<7;i++)L.e(25+i*2.4,47+(i%6?1:0),1,1,'#f4f0e6');
 ears(L,s);L.e(17,38,1,1,'#f4f0e6');L.e(47,38,1,1,'#f4f0e6');head(L,32,33,14,15,s);L.e(32,20,15,6,hc);L.e(32,12,7,5,hc);L.r(17,20,3,8,hc);L.r(44,20,3,8,sh(hc,-20));
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,sh(hc,-40),25);nose(L,s);wrinkles(L,s);cheeks(L,'#d8806a');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,'#a83a4a');L.p(27,43,'#a83a4a');L.p(36,43,'#a83a4a')}}},
// Hap Sorensen, a resident: late eighties, a white golf visor, a pink polo, a sunburned nose, always ready to tee off
HAP:{bg:'#2a3a2e',f(L,t){const s='#f4c8a0',u='#e8c8d8';
 body(L,u);L.r(28,46,8,5,sh(s,-20));L.r(30,48,4,5,u);L.r(22,48,3,16,'#3a5a8a');L.r(39,48,3,16,'#3a5a8a');
 ears(L,s);head(L,32,34,14,15,s);L.r(17,24,4,6,'#ece8de');L.r(43,24,4,6,'#ece8de');L.r(18,20,28,4,'#f4f0e6');L.r(14,24,30,3,'#e8e2d4');L.r(14,26,30,1,sh('#e8e2d4',-30));
 eye(L,21,30,'#4a7a9a',-1);eye(L,37,30,'#4a7a9a',1);brows(L,'#ece8de',27);L.r(30,36,4,3,'#e88a7a');wrinkles(L,s);cheeks(L,'#e8907a');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
// Lorraine Tibbs, a resident: ninety-one, white curls, a tiara and a pageant sash she wears every day (her weird trait)
'MISS TIBBS':{bg:'#3a2e3e',f(L,t){const s='#f6d7b8',hc='#f4f0ea',u='#c8a8d8';
 body(L,u);for(let i=0;i<18;i++)L.r(22+i,46+i*.9,4,3,'#f4f0e6');L.r(30,54,4,4,'#e8c84a');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,14,15,s);for(let i=0;i<8;i++)L.e(18+(i%4)*9,22+((i/4)|0)*4,4,4,hc);L.e(14+3,30,3,4,hc);L.e(47,30,3,4,hc);
 L.r(20,15,24,3,'#e8c84a');for(const[x,h]of[[22,3],[27,5],[32,8],[37,5],[42,3]])L.r(x-1,15-h,2,h,'#e8c84a');L.e(32,8,2,2,'#e8a0c8');L.p(27,11,'#a8d8f0');L.p(37,11,'#a8d8f0');
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);brows(L,sh(hc,-40),26);nose(L,s,37);wrinkles(L,s);cheeks(L,'#f0a0b0');
 if(t)mouth(L,32,44,8,true);else{L.r(28,45,8,1,'#c83a5a');L.p(27,44,'#c83a5a');L.p(36,44,'#c83a5a')}}},
// Earl Banks, a resident: mid-eighties, a neat grey mustache, a red bow tie, a tan sport coat, a harmonica in the pocket
'MR. BANKS':{bg:'#2e2a26',f(L,t){const s='#7a4a2c',hc='#9aa0a6',u='#d8c8a0';
 body(L,u);L.r(26,46,12,8,'#f4f0e6');L.r(26,46,12,4,'#c83a2e');L.r(30,46,4,4,sh('#c83a2e',-30));L.r(40,54,8,3,'#c8c8d0');
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,13,5,hc);L.tex(hc,sh(hc,-30),3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25,0);nose(L,s);wrinkles(L,s);L.r(25,40,14,2,hc);
 if(t)mouth(L,32,43,7,true);else L.r(28,44,8,1,MR)}},
// Ray Soto, the pharmacist: sixties, salt-and-pepper hair, wire glasses, a white coat over a blue shirt and tie
'MR. SOTO':{bg:'#26343a',f(L,t){const s='#c98e62',hc='#5a5a5a',u='#f4f4f0';
 body(L,u);L.r(26,46,12,6,'#5a7aa8');L.r(30,48,4,12,'#3a4a7a');L.r(22,48,3,16,sh(u,-30));L.r(39,48,3,16,sh(u,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.tex(hc,'#b8b8b8',3);L.r(17,21,3,8,hc);L.r(44,21,3,8,hc);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);specs(L,'#c8a040',29);brows(L,hc,25);nose(L,s,37);
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
// Bonnie, the diner's waitress: forties, red hair under a scarf, a pencil behind her ear, a pink uniform
BONNIE:{bg:'#3a2a2e',f(L,t){const s='#f0c8a0',hc='#b94a2c',u='#e85a6a';
 body(L,u);L.r(26,46,12,5,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);L.r(46,26,8,2,'#e8c84a');L.r(52,25,2,2,'#2a2430');head(L,32,33,14,15,s);L.e(32,21,16,8,hc);L.r(16,22,4,12,hc);L.r(44,22,4,12,sh(hc,-20));L.r(18,17,28,4,'#f4f0e6');L.r(18,17,28,1,'#e85a6a');
 eye(L,21,29,'#3a5a3a',-1);eye(L,37,29,'#3a5a3a',1);brows(L,sh(hc,-40),25);nose(L,s);cheeks(L,'#f0a0a0');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,'#c83a4a');L.p(27,43,'#c83a4a');L.p(36,43,'#c83a4a')}}},
// Clint Varner, the golf-cart dealer: fifties, a goatee, a red western shirt, and a ten-gallon hat far too big for him
// (his weird trait)
// part B: Edna Collins, eighty-eight: thin white hair, a pink housecoat with a lace collar, eyes on something far off
EDNA:{bg:'#3a2e2a',f(L,t){const s='#f2d0b4',hc='#f0ece4',u='#e8a8b8';
 body(L,u);L.r(24,46,16,4,'#f4f0e6');for(let i=0;i<8;i++)L.p(24+i*2,50,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,13,15,s);L.e(32,21,15,6,hc);L.tex(hc,sh(hc,-20),4);L.r(18,21,3,10,hc);L.r(43,21,3,10,sh(hc,-20));
 eye(L,21,30,'#7a8a9a',-1);eye(L,37,30,'#7a8a9a',1);brows(L,sh(hc,-40),26,1);nose(L,s,37);wrinkles(L,s);L.tex(s,sh(s,-12),5);
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
// Boyd Haskins, Lusk's security man: sixties, an ex-deputy's flat-top gone grey, a heavy jaw, a black polo
BOYD:{bg:'#24262e',f(L,t){const s='#e0a882',hc='#8a8a8a',u='#2a2a34';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(36,52,8,4,'#c8a040');
 ears(L,s);head(L,32,34,15,15,s);L.r(18,18,28,6,hc);L.tex(hc,'#a8a8a8',3);
 eye(L,21,30,'#4a5a6a',-1);eye(L,37,30,'#4a5a6a',1);brows(L,sh(hc,-40),26,-1);nose(L,s,37);L.r(19,42,26,4,sh(s,-12));
 if(t)mouth(L,32,43,6,true);else L.r(28,44,8,1,MR)}},
// Rudy Pino, the maintenance man: thirties, a red ball cap, a moustache, a work shirt with his name on it
RUDY:{bg:'#2e2a24',f(L,t){const s='#c98e62',hc='#1b1414',u='#8a7a5a',cap='#c83a2e';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(36,52,10,4,'#f4f0e6');L.r(37,53,8,1,'#3a4a7a');
 ears(L,s);head(L,32,34,14,15,s);L.e(32,20,16,7,cap);L.r(16,24,32,3,sh(cap,-30));L.r(17,24,4,6,hc);L.r(43,24,4,6,hc);
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);brows(L,hc,27);nose(L,s,37);L.r(26,40,12,2,hc);
 if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
CLINT:{bg:'#3a3026',f(L,t){const s='#e0a878',hc='#4a2c1a',u='#c84a3a',hat='#e8dcc0';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(20,50,8,3,'#f4f0e6');L.r(36,50,8,3,'#f4f0e6');
 ears(L,s,35);head(L,32,36,14,14,s);L.e(32,22,31,5,hat);L.r(18,6,28,16,hat);L.r(18,18,28,3,'#6a4a2a');L.r(28,6,8,3,sh(hat,-25));L.r(20,6,4,16,sh(hat,20));
 eye(L,21,32,'#3a2418',-1);eye(L,37,32,'#3a2418',1);brows(L,hc,28);nose(L,s,39);L.r(28,46,8,4,hc);L.r(26,42,12,2,hc);
 if(t)mouth(L,32,44,10,true);else{L.r(26,44,12,2,MR);L.r(27,44,10,1,WH)}}},
// Chief Dale Pruitt, Saguaro Wells PD: fifties, a straw cowboy hat, mirrored sunglasses, a grey mustache, a tan uniform
// shirt with a star
'CHIEF PRUITT':{bg:'#3a3026',f(L,t){const s='#d89a6a',hc='#a8a49a',u='#c8b088',hat='#e0c890';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(22,48,4,16,sh(u,-28));L.r(38,48,4,16,sh(u,-28));L.e(42,54,3,3,'#e8c84a');L.p(42,54,'#fff0a0');
 ears(L,s,35);head(L,32,36,14,14,s);L.e(32,22,30,5,hat);L.r(19,8,26,14,hat);L.r(19,18,26,3,'#6a4a2a');L.r(29,8,6,3,sh(hat,-25));
 L.r(19,30,11,5,'#3a4a5a');L.r(34,30,11,5,'#3a4a5a');L.r(30,31,4,1,'#3a4a5a');L.r(20,31,4,1,'#c8d8e8');L.r(35,31,4,1,'#c8d8e8');
 brows(L,hc,28);nose(L,s,38);L.r(25,41,14,3,hc);L.r(24,43,3,2,hc);L.r(37,43,3,2,hc);
 if(t)mouth(L,32,45,7,true);else L.r(29,46,6,1,MR)}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a date-shake stand shut for the night on a desert highway at dusk (spec 030) =================
// He sits at the stand's serving window, shut: a plank shack painted pink and white, its hand-painted sign (made-up words,
// no brands), the shutter down behind him, one bulb over him keeping his face clear (back room layout, spec 013). To the
// sides, the dusk: an orange and violet sky, saguaros black against it, and the town's lights far off across the flats. A
// cooler on the counter hums: its lid shivers now and then.
const stand={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const gr=c.createLinearGradient(0,0,0,fy);gr.addColorStop(0,'#2a2048');gr.addColorStop(.45,'#7a4a6a');gr.addColorStop(.8,'#e0865a');gr.addColorStop(1,'#f4c07a');c.fillStyle=gr;c.fillRect(0,0,VW,fy);
  for(let i=0;i<14;i++)R(hsh(i,1,851)*VW,hsh(i,2,851)*fy*.3,1,1,'#e8e0f0');
  for(let x=0;x<VW;x++){const h=14+Math.sin(x/37)*6+Math.sin(x/11)*2;R(x,fy-40-h,1,h,'#5a3a5a')}R(0,fy-40,VW,40,'#3a2838');
  for(let i=0;i<30;i++){const x=((hsh(i,3,852)*VW*1.2)|0)%VW,tw=(Math.sin(now/600+i)>.7)?'#fff4c8':'#f0c878';R(x,fy-38+hsh(i,4,852)*6,1,1,tw)}   // the town's lights far off
  // saguaros black against the sky, either side
  for(const[sx,hh]of[[mid-150,70],[mid+128,58],[mid-118,40]]){R(sx,fy-hh,8,hh,'#1e1420');R(sx+1,fy-hh-2,6,2,'#1e1420');R(sx+8,fy-hh*.6,8,4,'#1e1420');R(sx+12,fy-hh*.8,4,hh*.2,'#1e1420');R(sx-6,fy-hh*.45,6,4,'#1e1420');R(sx-6,fy-hh*.65,4,hh*.2,'#1e1420')}
  // the stand: plank walls painted pink and white, the shutter down, the sign over it
  const sx0=mid-96,sx1=mid+96,top=fy-130;R(sx0,top,sx1-sx0,fy-top,'#e8b0a0');for(let y=top;y<fy;y+=6)R(sx0,y,sx1-sx0,1,'#c88a80');R(sx0,top,4,fy-top,'#f4f0e6');R(sx1-4,top,4,fy-top,'#f4f0e6');
  R(sx0-8,top-8,sx1-sx0+16,10,'#f4f0e6');R(sx0-8,top+1,sx1-sx0+16,2,'#c8b8a8');
  const wx=mid-70,wy=top+40,ww=140,wh=74;R(wx-4,wy-4,ww+8,wh+8,'#f4f0e6');R(wx,wy,ww,wh,'#a8a0a0');for(let y=wy;y<wy+wh;y+=5){R(wx,y,ww,1,'#8a8288');R(wx,y+1,ww,1,'#c0b8b8')}
  const sy=Math.max(top+10,1);  // the sign never rides above the top edge on a short screen (272 px), so its words stay whole
  R(mid-82,sy,164,24,'#f4ecd8');R(mid-82,sy,164,2,'#ffffff');R(mid-82,sy+22,164,2,'#c8b8a0');
  c.save();c.translate(mid,sy+6);K.signText(c,'DATE SHAKES',-43,0,'#c84a6a',2);c.restore();K.signText(c,'ICE COLD · NEXT 40 MILES',mid-46,sy+18,'#6a4a3a');
  // the bare bulb over him
  R(mid-1,top+2,2,10,'#2a2030');c.fillStyle='#fff2c8';c.beginPath();c.arc(mid,top+15,4,0,6.283);c.fill();
  c.fillStyle='rgba(255,236,190,.1)';c.beginPath();c.moveTo(mid-10,top+18);c.lineTo(mid+10,top+18);c.lineTo(mid+70,fy);c.lineTo(mid-70,fy);c.fill();
  R(0,fy-4,VW,VH,'#4a3434')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the gravel lot, and the stand's serving counter where the desk would be
  R(0,fy,VW,VH-fy,'#8a6a5a');for(let i=0;i<120;i++)R(hsh(i,5,853)*VW,fy+hsh(i,6,853)*(VH-fy),2,1,i%3?'#a8887a':'#6a4a3a');
  R(mid-118,fy,236,10,'#f4f0e6');R(mid-118,fy,236,2,'#ffffff');R(mid-118,fy+10,236,3,'#a88a80');
  R(mid-114,fy+13,228,VH-fy-13,'#e8b0a0');for(let x=mid-114;x<mid+114;x+=12)R(x,fy+13,1,VH-fy-13,'#c88a80');
  // on the counter: the cooler that hums (its lid shivers), a cup of straws, a stack of paper cups
  const hum=(Math.floor(now/90)%11)<2?1:0;R(mid+40,fy-20,40,20,'#e8e8f0');R(mid+40,fy-20,40,3,'#ffffff');R(mid+40,fy-23-hum,40,4,'#3a7ac8');R(mid+44,fy-14,8,4,'#c8c8d0');
  R(mid-74,fy-18,12,18,'#c84a6a');for(let i=0;i<5;i++)R(mid-72+i*2,fy-26-(i%2)*2,1,10,['#f4f0e6','#e8c84a','#3a7ac8'][i%3]);
  for(let i=0;i<5;i++)R(mid-50,fy-6-i*3,12,3,i%2?'#f4f0e6':'#e8e2d4')},
};

return{paint,props,folk,portraits,fx,stand,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 7; spec 030): a handwritten recipe card from a 1950s kitchen, one corner scorched.
registerKeepsake('golden-years',{w:28,h:20,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,28,20,5,()=>{kShadow(26,18,0,0);
  R(0,0,26,18,D);R(1,1,24,16,'#f4ecd4');R(1,1,24,1,'#ffffff');R(1,4,24,1,'#d86a6a');            // an index card, the red rule at the top
  for(let i=0;i<4;i++)R(1,7+i*3,24,1,'#b8c8d8');                                                  // the blue lines
  // a hand's writing: the title on the top line, then the method in loops and dashes
  const ink='#3a3a6a';R(3,2,3,1,ink);R(7,2,1,1,ink);R(9,2,4,1,ink);R(14,2,2,1,ink);
  [[3,6,6],[10,6,4],[3,9,9],[13,9,3],[3,12,4],[8,12,7],[3,15,5]].forEach(([a,b,w])=>{R(a,b,w,1,ink);R(a+1,b-1,1,1,ink)});
  R(16,10,3,3,'rgba(200,150,80,.45)');                                                           // a grease spot
  R(20,13,5,4,'#c89a5a');R(21,12,4,1,'#c89a5a');R(22,14,3,3,'#6a3a1a');R(23,13,2,1,'#6a3a1a');R(24,15,1,2,D);R(23,16,2,1,D)});   // the scorched corner
 drawPin(x+13,y+1,'#e8a07a')}});
