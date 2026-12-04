// Black Lantern · cases/high-water-art.js · High Water's art (spec 031 part A, Dec 3, 2026). Exposes window.HWA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, the main street, houses and cars, interiors, and kit 22,
// which this case draws first: river water, its bank and current, the levee and riprap, the lock wall and chamber (full
// or drained), the dam gate bay, the towboat, the barge and the fog that lies on water), painted with Black Lantern's
// palette. This file adds the case's own pieces: Main Street's fronts (the Varga house, the post office, the towing
// office, the Lock Tender, Skeeter's bait shop, an empty store), the bluff, Lock and Dam 21's walls, stairs and control
// house, the towboat's deck and rooms, the grain terminal and its dock, the rooms inside, the townsfolk on the map and in
// the dialog box, Big Hat's briefing place (a picnic shelter at an empty boat ramp at night) and the keepsake. Season 2's
// yellow creep goes on top from creep.js (window.BLC), at middle strength (spec 031).
// June on a river in flood (spec 031, Art): green bluffs, brown water up the riprap, floodlights on wet concrete at night,
// and a faint film over the water after dark.
//
//   HWA.paint(M)             the map's still layer -> {c, glows}; HWA.props(M) its standing pieces, sorted with people
//   HWA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   HWA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   HWA.fx(ctx, o)           light and air after the light pass: the moving current, the fog on the water at night (never
//                            over a boat, the bank or anyone on it), a towboat's searchlight sweeping, then the yellow creep
//   HWA.ramp                 Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// High Water's accent colors (spec 031, Art: river brown, lock-concrete grey, floodlight white going pallid, bluff green;
// Bible, Art, Palette and Season 2 look), on top of the base palette:
const HW_ACCENT={river:'#6b5a3c',conc:'#9a968a',bluff:'#4e6e48',bluffFar:'#7a927a',lime:'#c8bea4',sky:'#dfe4dc',skyTop:'#a8bccc',
 steel:'#4a5a66',hull:'#3a4450',rust:'#8a4a2a',safety:'#e8a030',pallid:'#e6da8c',tarnished:'#b0962e',glow:'#f4eebc'};
window.HWA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=HW_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'middle';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
const conc=(x,y)=>(x%32===0||y%32===0)?'#8a867c':['#b4b0a4','#aeaa9e','#b8b4a8'][(hsh(x>>1,y>>1,905)*3)|0];
const grate=(x,y)=>(x%4===0||y%4===0)?'#2a3038':(hsh(x>>2,y>>2,906)<.1?'#5a646c':'#4a545c');
const deck=(x,y)=>{if(x%48===0||y%32===0)return'#3a2e2a';const n=hsh(x>>1,y>>1,907);return((x>>1)+(y>>1))%5===0&&n<.5?'#7a6258':n<.06?'#4e3e38':'#6a5248'};
const planks=(x,y)=>{const r=(y/4)|0,off=(hsh(r,0,908)*40)|0;if(y%4===3||((x+off)%31===0))return'#3a2a1a';return['#7a6248','#6e5840','#84694e'][(hsh(((x+off)/31)|0,r,909)*3)|0]};
const GP={g:(x,y)=>K.summerGrass(x,y,T,false),a:(x,y)=>K.asphalt(x,y,T),',':conc,e:(x,y)=>K.gravel(x,y,T,'#a89c88'),q:(x,y)=>K.concrete(x,y,T),
 t:grate,u:(x,y)=>K.mud(x,y,T,true),h:planks,b:deck,z:(x,y)=>K.riprap(x,y,T),
 r:(x,y)=>K.river(x,y,T,{kind:'high',dir:'right'}),o:(x,y)=>K.river(x,y,T,{kind:'high',dir:'down'}),f:(x,y)=>K.river(x,y,T,{kind:'fast',dir:'down'}),
 n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'tile'),w:(x,y)=>K.floor(x,y,T,'wood')};
const SOFT=new Set('ge'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+(M.drained?'d':'');if(still[key])return still[key];
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.g)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // curbs where a sidewalk meets the road; the road's center line, one row for the whole road
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#d0ccc0');F(g,tx*T,ty*T+T-1,T,1,'#2e2c34')}
  if(a==='a'&&b===','){F(g,tx*T,ty*T+T-1,T,1,'#2e2c34');F(g,tx*T,ty*T+T,T,1,'#d0ccc0')}}
 const starts={};for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++)if(at(M,tx,ty)==='a'&&at(M,tx,ty+1)==='a'&&at(M,tx,ty+2)==='a'&&at(M,tx,ty-1)!=='a')starts[ty]=(starts[ty]|0)+1;
 const cl=Object.keys(starts).sort((p,q)=>starts[q]-starts[p])[0];
 if(cl!==undefined){const ty=+cl;for(let tx=0;tx<M.w;tx++)if(at(M,tx,ty+1)==='a'&&at(M,tx,ty+2)==='a')for(let x=0;x<T;x++)if(((tx*T+x)>>3)%2===0)F(g,tx*T+x,ty*T+T+7,1,2,'#e8c84a')}
 // the water's edge wherever land meets the river (a mud lip, a wet band and broken foam)
 for(const[x,y,w,h]of M.water){const up=at(M,x,y-1);if(up&&!'rofu'.includes(up)&&up!=='q'&&up!=='z')K.riverBank(g,x*T,y*T,(x+w)*T,(y+h)*T,T,{side:'top'})}
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(30,26,34,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','boatside','chwalls','chgates']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,24,40,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,24,40,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
// a shop window: glass with a reflection by day; at night dark, or lit (creep-tinted) when lit is true; steam fogs it
function shopWin(g,x,y,w,h,M,glows,lit,steam){const N=isNight(M),gl=N?(lit?CR.lamp('#f0d890',lvl(M)):'#16182a'):'#7a96a8';
 F(g,x-1,y-1,w+2,h+2,'#2e2830');F(g,x,y,w,h,gl);if(!N){F(g,x+2,y+2,2,h-4,'#c0d4e0');F(g,x,y+h*.6,w,h*.4,'#5e7a8c')}else if(lit)glows.push([x+w/2,y+h/2,T*1.1,.35]);
 if(steam){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'rgba(240,236,224,.5)');gr.addColorStop(1,'rgba(240,236,224,.12)');g.fillStyle=gr;g.fillRect(x,y,w,h);for(let i=0;i<w;i+=5)if(hsh(i,y,911)<.4)F(g,x+i,y+h*.5,1,h*.4,'rgba(255,255,255,.25)')}
 F(g,x-2,y+h+1,w+4,2,'#a8a498')}
function blindWin(g,x,y,w,h,M,glows,lit){const N=isNight(M);F(g,x-1,y-1,w+2,h+2,'#4a4038');F(g,x,y,w,h,N?(lit?CR.lamp('#f0d890',lvl(M)):'#1a1a28'):'#a0b8c8');
 for(let yy=y;yy<y+h*.6;yy+=2)F(g,x,yy,w,1,N?(lit?'#c8b070':'#2a2834'):'#e4ded0');F(g,x-2,y+h,w+4,2,'#e0d8c8');if(N&&lit)glows.push([x+w/2,y+h/2,T,.3])}
function wallLight(g,x,y,M,glows,on){F(g,x,y,4,6,'#2a2030');F(g,x+1,y+1,2,4,isNight(M)||on?CR.lamp('#fff2c8',isNight(M)?lvl(M):'early'):'#d8d0b0');if(isNight(M))glows.push([x+2,y+4,T*1.3,.45])}
// the bluffs: rounded tree crowns in two or three bands, limestone showing through
function bluffs(g,x0,x1,fb,h0,N,seed=0){for(const[hh,amp,col,ncol,f,s]of[[h0,8,A.bluffFar,'#141c20',41,931],[h0*.72,7,A.bluff,'#0e1418',17,932],[h0*.42,5,shade(A.bluff,-.12),'#0a1012',9,933]])
 for(let x=x0;x<x1;x++){const k=x+seed,h=Math.max(2,hh+Math.sin(k/f)*amp+Math.sin(k/(f*.37))*3+Math.abs(Math.sin(k/5))*2.4);F(g,x,fb-h,1,h,N?ncol:col);
  if(!N){if(hsh(x>>1,(fb-h)>>2,s)<.35)F(g,x,fb-h,1,2,shade(col,.18));if(hsh(x>>2,s,934)<.06)F(g,x,fb-h+4,1,Math.min(6,h-4),A.lime)}}}
function sky(g,x0,x1,y0,y1,N){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,N?'#080a18':A.skyTop);gr.addColorStop(1,N?'#1c1e30':A.sky);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0);
 if(N)for(let i=0;i<(x1-x0)/7;i++)if(hsh(i,1,935)<.5)F(g,x0+hsh(i,2,935)*(x1-x0),y0+hsh(i,3,935)*(y1-y0)*.6,1,1,hsh(i,4,935)<.2?A.pallid:'#c0c4d4')}
// a limestone bluff face: layered strata, cracks, sumac and ivy, trees along the top
function bluffFace(g,x0,x1,fb,N){const top=0;for(let y=top;y<fb;y++)for(let x=x0;x<x1;x+=2){const band=((y+((x*.15)|0))/5)|0,n=hsh(x>>1,y,941),c=[A.lime,shade(A.lime,-.08),shade(A.lime,-.16),shade(A.lime,.05)][band%4];
  F(g,x,y,2,1,N?shade(c,-.62):(n<.04?shade(c,-.3):c))}
 for(let i=0;i<(x1-x0)/10;i++){const x=x0+hsh(i,5,942)*(x1-x0),y=hsh(i,6,942)*fb;F(g,x,y,1,8+hsh(i,7,942)*14,N?'#14141c':shade(A.lime,-.42))}
 for(let i=0;i<(x1-x0)/6;i++){const x=x0+hsh(i,8,943)*(x1-x0),y=12+hsh(i,9,943)*(fb-20),r=3+hsh(i,10,943)*5,c=hsh(i,11,943)<.25?'#a84a2a':A.bluff;g.fillStyle=N?shade(c,-.7):c;g.beginPath();g.ellipse(x,y,r,r*.7,0,0,6.283);g.fill()}
 bluffs(g,x0,x1,20,18,N,x0);F(g,x0,fb-3,x1-x0,3,'rgba(20,16,20,.35)')}
const STILL={
 // ---- outdoors: the sky and the bluffs ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);sky(g,x0,x1,0,fb,N);bluffs(g,x0,x1,fb,M.id==='main'?40:M.id==='lock'?24:30,N,M.w*7);
  // the water tower up on the bluff over town
  if(M.id==='main'){const wx=31*T;F(g,wx,fb-34,1,18,N?'#10141a':'#7a8a84');F(g,wx+10,fb-34,1,18,N?'#10141a':'#7a8a84');F(g,wx-3,fb-44,16,10,N?'#141a22':'#9aa8a4');F(g,wx-3,fb-44,16,2,N?'#1c242c':'#b8c4c0')}},
 bluffend(g,p,M){const{x0,x1,fb}=pbox(p);bluffFace(g,x0,x1,fb,isNight(M))},
 // ---- Main Street's north side ----
 vargahouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),dx=p.door*T+8;
  const r=K.ranchHouse(g,x0+6,x1-6,y0+2,y0+30,fb,T,{col:'#c4c4b8',roofCol:'#4a4a54',door:dx,curtains:true,seed:3,doorCol:'#5a3a2a'});
  if(N)r.glows.slice(0,1).forEach(gl=>glows.push(gl));
  K.porch(g,x0+10,x1-10,fb,T,{roof:true,stepX:dx});
  // the porch light, on in daylight too
  F(g,dx+12,fb-30,4,5,'#2a2030');F(g,dx+13,fb-29,2,3,CR.lamp('#fff2c8',N?lvl(M):'early'));glows.push([dx+14,fb-27,T*1.2,N?.45:.15]);
  shadowBelow(g,x0+6,x1-6,fb)},
 post(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-70;K.wall(g,x0,x1,top,fb,'brick','#7a4a3a',T);F(g,x0-2,top-3,x1-x0+4,5,'#d8d0c0');F(g,x0-2,top+2,x1-x0+4,1,'#6a6058');
  signOn(g,[x0+8,top+8,x1-x0-16,10],'POST OFFICE','#e8e4d8','#2a3a6a');
  shopWin(g,x0+6,fb-30,18,20,M,glows,false);shopWin(g,x1-24,fb-30,18,20,M,glows,false);
  const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#2a3a5a',T);F(g,dx-4,fb-1.1*T+3,8,8,N?'#16182a':'#a0b8c8');
  // the flag on its pole, faded
  F(g,x0+4,top-30,2,30,'#c8c8d0');F(g,x0+6,top-30,14,9,'#e8e0d8');for(let j=0;j<4;j++)F(g,x0+6,top-30+j*2,14,1,'#b8564a');F(g,x0+6,top-30,6,5,'#3a4a6a');
  shadowBelow(g,x0,x1,fb)},
 towing(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-62;K.wall(g,x0,x1,top,fb,'siding','#d4ccb4',T);F(g,x0-2,top-4,x1-x0+4,5,'#5a5048');
  signOn(g,[x0+4,top+6,x1-x0-8,15],['GIDEON','TOWING'],'#f0ead8','#2a4a5a');
  blindWin(g,x0+4,fb-30,16,16,M,glows,N&&M.ph<3);const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#3a4a5a',T);F(g,dx+5,fb-1.1*T+2,2,3,'#c8a040');   // a bell over the door
  shadowBelow(g,x0,x1,fb)},
 tender(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+6;K.wall(g,x0,x1,top,fb,'brick','#7a4a3a',T);
  F(g,x0-3,top-4,x1-x0+6,6,'#5a3a2a');F(g,x0-3,top-4,x1-x0+6,1,'#8a6a4a');for(let x=x0;x<x1;x+=6)F(g,x,top+2,3,2,'#4a2a1e');
  // upstairs: rooms over the bar, one lit at night
  for(let i=0;i<5;i++){const wx=x0+10+i*26;shopWin(g,wx,top+12,12,16,M,glows,N&&i===3);F(g,wx-1,top+11,14,2,'#d8d0c0')}
  signOn(g,[x0+18,top+36,x1-x0-36,11],'THE LOCK TENDER','#2a3a2e','#e8d8a0');
  // the bar's windows, steamed up, the neon sign in the right one; the creep's playbill taped in the left one
  shopWin(g,x0+8,fb-30,48,22,M,glows,N,true);shopWin(g,x1-56,fb-30,48,22,M,glows,N,true);
  const on=true,neon=CR.lamp('#e85a4a',N?lvl(M):'early');K.neonText(g,'COLD',x1-44,fb-27,neon,on);K.neonText(g,'BEER',x1-44,fb-20,shade(neon,.1),on);if(N)glows.push([x1-36,fb-22,T*1.4,.45]);
  CR.sign(g,'playbill',x0+34,fb-28,{w:8,h:11,glass:true});
  const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#4a2a1e',T);wallLight(g,dx+11,fb-28,M,glows);shadowBelow(g,x0,x1,fb)},
 bait(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-60;K.wall(g,x0,x1,top,fb,'siding','#9ab8a0',T);F(g,x0-2,top-4,x1-x0+4,5,'#4a5a4a');
  // the hand-painted sign, a little crooked
  F(g,x0+4,top+4,x1-x0-8,15,'#f0e8d0');F(g,x0+4,top+18,x1-x0-8,1,'#8a8070');K.signText(g,"SKEETER'S",x0+8,top+6,'#2a5a3a');K.signText(g,'BAIT · ICE',x0+8,top+12,'#c84a3a');
  shopWin(g,x0+4,fb-30,24,18,M,glows,false);
  if(N){F(g,x0+10,fb-22,12,8,'#1a3a4a');F(g,x0+12,fb-20,1,1,'#6ac8d8');F(g,x0+16,fb-18,1,1,'#6ac8d8')}   // a tank bubbling in the dark window
  F(g,x0+6,fb-28,20,4,'#c84a3a');K.signText(g,'LIVE',x0+9,fb-28,'#f0e8d0');
  const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#6a4a2a',T);F(g,dx-8,fb-1.1*T+2,17,7,'#f0e8d0');K.signText(g,'OPEN',dx-7,fb-1.1*T+3,N?'#6a6a6a':'#c84a3a');
  shadowBelow(g,x0,x1,fb)},
 lease(g,p,M,glows){const{x0,x1,fb}=pbox(p),top=fb-62;K.wall(g,x0,x1,top,fb,'brick','#7a4a3a',T);F(g,x0-2,top-3,x1-x0+4,5,'#a8a090');
  F(g,x0+6,top+8,x1-x0-12,9,'#6a5a4a');for(let x=x0+8;x<x1-8;x+=7)F(g,x,top+11,4,3,'#8a7a6a');                                    // a ghost of an old sign, painted out
  for(const wx of[x0+5,x1-31]){F(g,wx-1,fb-31,28,22,'#2e2830');F(g,wx,fb-30,26,20,'#d8d4c8');for(let i=0;i<26;i+=3)F(g,wx+i,fb-30+(i%5),2,20-(i%5),'#e8e4d8')}   // whitewashed windows
  F(g,x0+9,fb-26,18,10,'#f4f0e0');K.signText(g,'FOR',x0+12,fb-25,'#c83a2e');K.signText(g,'LEASE',x0+8,fb-19,'#c83a2e');
  K.door(g,p.door*T+8,fb-1.1*T,fb,'#5a5048',T);shadowBelow(g,x0,x1,fb)},
 // ---- the levee: its land-side slope, the crown path, the riprap face, steps and a flood gauge ----
 levee(g,p){K.levee(g,p.x*T,(p.x+p.w)*T,p.y*T,T,{steps:(p.steps||[]).map(x=>x*T),gauge:p.gauge==null?null:p.gauge*T+6})},
 // ---- Lock and Dam 21: the walls, the chamber, the stairs, the gates and the dam's walkway ----
 walls(g,p,M){const D=M.drained,N=isNight(M);
  K.lockChamber(g,11*T,6*T,16*T,25*T,T,{full:!D,ladders:[9*T,19*T],depth:1.6*T});
  // the land wall and the guide wall; the upper and lower gates' walkways across the chamber's ends
  K.lockWall(g,9*T,3*T,11*T,30*T,T,{edge:'right',ladders:[9*T+4,21*T]});K.lockWall(g,16*T,3*T,18*T,30*T,T,{edge:['left','right'],bollards:[[17*T,7*T],[17*T,16*T],[17*T,22*T]]});
  for(const gy of[5,25]){K.lockWall(g,11*T,gy*T,16*T,(gy+1)*T,T,{edge:gy===5?'bottom':'top'});
   // the miter gates' steel leaves, shut in a shallow V, and their handrails
   const ey=gy===5?(gy+1)*T:gy*T;for(let x=11*T;x<16*T;x++){const v=Math.round(Math.abs(x-13.5*T)*.12);F(g,x,gy===5?ey-3+v-v:ey,1,3,'#3e4a54')}
   for(let x=11*T;x<16*T;x+=6)F(g,x,gy*T+2,1,4,'#c8c4b8');F(g,11*T,gy*T+2,5*T,1,'#e8e4d8')}
  // the dam's walkway (row 13) with railings both sides; the mooring wall (row 24) and its cleats
  K.lockWall(g,18*T,13*T,36*T,14*T,T,{edge:['top','bottom']});for(let x=18*T;x<36*T;x+=8){F(g,x,13*T-2,1,4,'#c8c4b8');F(g,x,14*T-3,1,4,'#c8c4b8')}F(g,18*T,13*T-2,18*T,1,'#e8e4d8');F(g,18*T,14*T-3,18*T,1,'#e8e4d8');
  K.lockWall(g,18*T,24*T,32*T,25*T,T,{edge:'bottom',bollards:[[20*T,24.5*T],[29*T,24.5*T]]});
  F(g,32*T-2,24*T,2,T,'rgba(20,16,24,.4)');
  // the cleat with the creep's yellow rag tied to it (nobody's boat)
  F(g,26*T+3,24*T+9,10,2,'#5a646c');F(g,26*T+5,24*T+7,6,6,'#4a545c');CR.sign(g,'rag',26*T+6,24*T+8);
  // the chamber stairs down the land wall: steel treads; full, the water over the lower ones
  for(let y=12*T;y<17*T;y+=3){const t=(y-12*T)/(5*T);F(g,10*T+2,y,T-4,2,shade('#6a747c',-t*.5));F(g,10*T+2,y+2,T-4,1,'#22262c')}
  F(g,10*T+1,12*T,1,5*T,'#c8c4b8');F(g,11*T-2,12*T,1,5*T,'#c8c4b8');
  if(!D){for(let y=14*T;y<17*T;y++)for(let x=10*T+2;x<11*T-1;x++)if(hsh(x,y,951)<.8)F(g,x,y,1,1,K.river(x,y,T,{kind:'calm',dir:'down'}));F(g,10*T+2,14*T,T-3,1,'#c8bca0')}
  else{F(g,11*T,16*T,T,T,'#4a545c');for(let y=16*T;y<17*T;y+=3)F(g,11*T+1,y,T-2,1,'#6a747c');F(g,11*T,17*T-1,T,1,'#22262c')}   // the landing at the foot of the stairs
  // the creep's chalk mark, low on the land wall by the stairs
  CR.sign(g,'chalk',9*T+3,15*T+5,{shape:1,col:'#d8cc8a'});
  // the water above the upper gates and below the lower gates is walled in: dark lines on the walls' faces
  F(g,11*T,5*T-1,5*T,1,'rgba(10,8,14,.45)');F(g,11*T,26*T,5*T,2,'rgba(10,8,14,.45)')},
 // ---- the chamber floor (night 2): forty feet down in the drained lock ----
 // the lower gates across the top: two steel leaves meeting in a shallow V, water spitting from every seam, two culverts
 chgates(g,p,M,glows){const W=M.w*T,H=3*T;F(g,0,0,W,H,'#2a3238');
  for(let x=0;x<W;x++){const v=Math.round(Math.abs(x-W/2)*.06);F(g,x,H-6-v,1,6+v,'#1a2026')}
  for(let x=2*T;x<W-2*T;x+=24){F(g,x,4,2,H-10,'#3a444c');F(g,x+2,4,1,H-10,'#4a545c')}
  for(let y=8;y<H-8;y+=12)F(g,2*T,y,W-4*T,2,'#3a444c');F(g,W/2-1,0,2,H,'#12161a');
  for(const cx of[6.5*T,13.5*T]){F(g,cx-10,H-20,20,14,'#0a0c10');F(g,cx-11,H-21,22,2,'#4a545c');for(let i=0;i<6;i++)F(g,cx-9+i*3,H-19,1,12,'#22282e')}
  for(let i=0;i<40;i++){const x=2*T+hsh(i,1,961)*(W-4*T),y=6+hsh(i,2,961)*(H-14);F(g,x,y,1,3+hsh(i,3,961)*6,'#8aa4b0')}
  F(g,0,H-2,W,2,'#c8d4d8');glows.push([W/2,T,T*5,.3])},
 // the black walls each side, slick and streaked; ladders
 chwalls(g,p,M,glows){const H=M.h*T,W=M.w*T;for(const x0 of[0,W-2*T]){F(g,x0,3*T,2*T,H-3*T,'#1c2228');
   for(let y=3*T;y<H;y+=2)for(let x=x0;x<x0+2*T;x+=2)if(hsh(x,y,962)<.12)F(g,x,y,1,2+((hsh(x,y,963)*4)|0),'#2e3a40');
   for(let y=3*T;y<H;y+=T*2)F(g,x0,y,2*T,1,'#12161a');F(g,x0===0?2*T-2:x0,3*T,2,H-3*T,'#3a464c')}
  for(const[x,y]of[[T-5,4*T],[W-T-5,7*T]]){F(g,x,y,1,5*T,'#6a747c');F(g,x+9,y,1,5*T,'#6a747c');for(let j=0;j<5*T;j+=6)F(g,x,y+j,10,1,'#8a949c')}
  glows.push([W/2,H*.45,T*6,.2])},
 // the steel stairs at the bottom, going back up the land wall
 chstairs(g,p,M){const x0=p.x*T,y0=p.y*T,w=p.w*T,h=p.h*T;F(g,x0,y0,w,h,'#22262c');for(let y=y0;y<y0+h;y+=4){F(g,x0+T,y,2*T,2,'#5a646c');F(g,x0+T,y+2,2*T,1,'#1a1e22')}
  F(g,x0+T-1,y0,1,h,'#c8c4b8');F(g,x0+3*T,y0,1,h,'#c8c4b8')},
 // puddles in the mud catching the floodlight
 puddle(g,p,M){const x0=p.x*T,y0=p.y*T,w=p.w*T;g.fillStyle='#1a2a30';g.beginPath();g.ellipse(x0+w/2,y0+8,w*.45,5,0,0,6.283);g.fill();
  F(g,x0+w/2-6,y0+6,8,1,'#8aa0a8');F(g,x0+w/2+2,y0+9,4,1,'#5a7078')},
 // the control house: concrete block, a flat roof with an antenna, big windows on the chamber side
 control(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-58;K.cinderBlock(g,x0,x1,top,fb,T,{painted:'#c8c4b4'});
  F(g,x0-3,top-7,x1-x0+6,7,'#7a7a80');F(g,x0-3,top-7,x1-x0+6,1,'#9a9aa0');F(g,x0-3,top-1,x1-x0+6,1,'#3a3a40');
  F(g,x1-16,top-40,1,33,'#6a6a70');for(let i=0;i<4;i++)F(g,x1-19+i,top-36+i*8,7-i*2,1,'#6a6a70');F(g,x1-16,top-42,1,2,N?'#e85a4a':'#8a3a3a');
  for(const wx of[x0+6,x0+58])shopWin(g,wx,fb-36,30,18,M,glows,N);
  signOn(g,[x0+30,top+4,46,8],'LOCKMASTER','#f0ead8','#2a4a6a');
  const dx=p.door*T+8;K.door(g,dx,fb-1.1*T,fb,'#3a5a6a',T);wallLight(g,dx+10,fb-28,M,glows);shadowBelow(g,x0,x1,fb)},
 // ---- the towboat's main deck ----
 boatside(g,p,M,glows){const W=M.w*T,N=isNight(M),HS='#d8d4c8';
  F(g,0,0,W,6,'#3a4450');for(let x=0;x<W;x+=6)F(g,x,6,1,6,'#c8c4b8');F(g,0,6,W,1,'#e8e4d8');               // the upper deck's edge and rail
  F(g,0,12,W,3*T-12,HS);F(g,0,12,W,2,shade(HS,.2));for(let y=16;y<3*T;y+=8)F(g,0,y,W,1,shade(HS,-.06));F(g,0,3*T-3,W,3,'#8a8478');
  for(const x of[3,12,14,21]){const cx=x*T+8;g.fillStyle='#5a5a60';g.beginPath();g.arc(cx,1.7*T,6,0,6.283);g.fill();g.fillStyle=N?CR.lamp('#f0d890',lvl(M)):'#7a96a8';g.beginPath();g.arc(cx,1.7*T,4,0,6.283);g.fill();if(N&&x===14)glows.push([cx,1.7*T,T,.3])}
  // the galley door (open), the stairs up to the pilothouse, a life ring and an extinguisher
  F(g,8*T,1.1*T-2,T,1.9*T+2,'#3a4450');F(g,8*T+2,1.1*T,T-4,1.9*T,N?'#2a2418':'#4a4038');F(g,8*T+2,1.1*T,T-4,6,N?CR.lamp('#f0d890',lvl(M)):'#6a5a48');
  K.metalStairs(g,17*T,0,3*T,T,{col:'#4a5a66'});
  g.fillStyle='#e85a3a';g.beginPath();g.arc(5*T+8,1.5*T,7,0,6.283);g.fill();g.fillStyle=HS;g.beginPath();g.arc(5*T+8,1.5*T,3,0,6.283);g.fill();for(const a of[0,1.57,3.14,4.71])F(g,5*T+8+Math.cos(a)*5-1,1.5*T+Math.sin(a)*5-1,3,3,'#f0ece4');
  F(g,20*T+4,1.4*T,5,11,'#c83a2e');F(g,20*T+5,1.4*T-2,3,2,'#2a2030')},
 gangway(g,p){const x=p.x*T+3,y0=p.y*T,y1=(p.y+p.h)*T;F(g,x-1,y0,12,y1-y0,'rgba(10,8,14,.35)');for(let y=y0;y<y1;y+=3){F(g,x,y,10,2,'#7a6248');F(g,x,y+2,10,1,'#3a2a1a')}F(g,x-1,y0,1,y1-y0,'#c8c4b8');F(g,x+10,y0,1,y1-y0,'#c8c4b8');for(let y=y0;y<y1;y+=8){F(g,x-1,y-3,1,3,'#c8c4b8');F(g,x+10,y-3,1,3,'#c8c4b8')}},
 decklight(g,p,M,glows){wallLight(g,p.x*T+6,1.2*T,M,glows)},
 knees(g,p){const x0=p.x*T,y0=p.y*T,h=p.h*T;F(g,x0,y0,2*T,h,'#3a4450');for(const y of[y0+.6*T,y0+h-2*T]){F(g,x0,y,2*T-2,1.4*T,'#5a646e');F(g,x0,y,4,1.4*T,'#6a4a32');F(g,x0+4,y,1,1.4*T,'#2a2018')}
  F(g,2*T-2,y0,2,h,'#22282e');for(let y=y0;y<y0+h;y+=10)F(g,x0+6,y,2*T-10,1,'#323a44')},
 deckrail(g,p,M){const y=p.y*T,W=M.w*T;F(g,0,y,W,6,'#5a5048');F(g,0,y+6,W,T-6,'#3a4450');for(let x=4;x<W;x+=18){g.fillStyle='#22282e';g.beginPath();g.arc(x+6,y+11,4,0,6.283);g.fill()}
  for(let x=0;x<W;x+=8)if(x<12*T-2||x>13*T+2)F(g,x,y-8,1,8,'#c8c4b8');F(g,0,y-8,12*T-2,1,'#e8e4d8');F(g,13*T+2,y-8,W-13*T-2,1,'#e8e4d8');
  F(g,23*T,3*T,2,6*T,'#c8c4b8');F(g,12*T,y,T,T,'#7a6248');for(let yy=y;yy<y+T;yy+=3)F(g,12*T,yy,T,1,'#4a3a2a');F(g,12*T,y,1,T,'#c8c4b8');F(g,13*T-1,y,1,T,'#c8c4b8')},   // the gangway
 // ---- the grain terminal ----
 bins(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M),c='#c0b8a8';for(let bx=x0;bx<x1-8;bx+=38){for(let i=0;i<38;i++){const t=i/38,k=Math.sin(t*Math.PI);F(g,bx+i,22,1,fb-22,shade(c,-.32+k*.36))}
   F(g,bx,18,38,6,shade(c,.12));F(g,bx+4,14,30,4,shade(c,.2));for(let y=40;y<fb;y+=26)F(g,bx,y,38,1,shade(c,-.25));F(g,bx+37,22,1,fb-22,'#4a4438')}
  F(g,x0,12,x1-x0,3,'#6a6a70');for(let x=x0;x<x1;x+=6)F(g,x,6,1,6,'#6a6a70');F(g,x0,6,x1-x0,1,'#8a8a90');                          // the catwalk over the tops
  for(let i=0;i<3;i++){const bx=x0+20+i*114;F(g,bx,fb-22,12,22,'#4a4a50');F(g,bx+1,fb-21,10,20,'#5a5a60')}
  if(N)for(let i=0;i<4;i++)F(g,x0+30+i*70,10,2,2,CR.lamp('#e8403a',lvl(M)));F(g,x0,fb-4,x1-x0,4,'rgba(20,16,20,.3)')},
 headhouse(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M);K.wall(g,x0,x1,2,fb,'panel','#a8a498',T);F(g,x0-2,0,x1-x0+4,4,'#6a6a70');
  for(let y=12;y<fb-30;y+=22)for(const wx of[x0+8,x0+44])shopWin(g,wx,y,10,10,M,glows,N&&y<40);
  F(g,x0+28,6,10,fb-6,'#8a8478');F(g,x0+29,6,2,fb-6,'#a8a498');                                                                       // the leg's casing
  K.door(g,p.x*T+2.5*T,fb-1.1*T,fb,'#5a5a60',T,true);shadowBelow(g,x0,x1,fb)},
 gofice(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-48;F(g,x0,top,x1-x0,fb-top,'#8a9aa4');for(let x=x0;x<x1;x+=4){F(g,x,top,1,fb-top,'#a8b8c0');F(g,x+3,top,1,fb-top,'#6a7a84')}
  F(g,x0-3,top-5,x1-x0+6,5,'#5a646c');signOn(g,[x0+6,top+4,32,8],'OFFICE','#f4f0e0','#2a3a4a');
  F(g,x0+44,top+4,40,14,'#e8c84a');K.signText(g,'HARD HATS',x0+46,top+5,'#2a2030');K.signText(g,'PAST HERE',x0+46,top+11,'#2a2030');
  blindWin(g,x0+8,fb-30,20,14,M,glows,false);K.door(g,p.door*T+8,fb-1.1*T,fb,'#3a4a5a',T);
  K.chainLink(g,23*T,25*T,fb-.85*T,T,{post:1});shadowBelow(g,x0,x1,fb)},
 scale(g,p){const{x0,x1,y0,fb}=pbox(p);F(g,x0,y0+2,x1-x0,fb-y0-4,'#5a5a60');F(g,x0+2,y0+4,x1-x0-4,fb-y0-8,'#6a6a70');for(let x=x0+4;x<x1-4;x+=12)F(g,x,y0+4,1,fb-y0-8,'#4a4a50');
  for(let x=x0;x<x1;x+=8)F(g,x,y0+2,4,2,'#e8c84a');for(let x=x0;x<x1;x+=8)F(g,x+4,fb-4,4,2,'#e8c84a')},
 dock(g,p,M){const y=p.y*T,W=M.w*T,fy=(p.y+p.h)*T;F(g,0,fy-T,W,6,'#7a7a72');F(g,0,fy-T,W,1,'#b8b4a8');F(g,0,fy-T+6,W,T-6,'#4a4a48');for(let x=0;x<W;x+=40)F(g,x,fy-T+6,6,T-6,'#2a2a2a');
  for(let x=24;x<W;x+=96){F(g,x-3,fy-T-4,8,6,'#3a4450');F(g,x-2,fy-T-6,6,3,'#5a646e')}for(let x=0;x<W;x+=4)if(hsh(x,y,961)<.3)F(g,x,y+2+((x*7)%20),2,1,'#e8d070')},   // a spill of corn
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=wallKind(M);
  if(kind[0]==='panel')K.paneling(g,T,W-T,0,3*T,kind[1],T);else K.innerWall(g,T,W-T,0,3*T,'plain',kind[1],T);
  if(kind[2]){F(g,T,2*T,W-2*T,T,kind[2]);F(g,T,2*T,W-2*T,1,shade(kind[2],.25));for(let x=T;x<W-T;x+=6)F(g,x,2*T+2,1,T-4,shade(kind[2],-.2))}
  F(g,0,0,T,H,'#1e1826');F(g,T-2,0,2,H-T,'#3a3046');F(g,W-T,0,T,H,'#1e1826');F(g,W-T,0,2,H-T,'#2a2236');
  F(g,0,H-T,W,T,'#1e1826');F(g,T,H-T,W-2*T,2,'#3a3046');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){const c='#7a6a5a';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 // ---- wall pieces (drawn on the back wall) ----
 backbar(g,p,M){const x0=p.x*T,x1=(p.x+p.w)*T;F(g,x0,.3*T,x1-x0,2.3*T,'#3a2416');F(g,x0+4,.5*T,x1-x0-8,1.1*T,'#7a8a8a');F(g,x0+6,.55*T,6,1*T,'#9aaaa8');   // the mirror
  for(const sy of[1.7*T,2.3*T]){F(g,x0,sy,x1-x0,2,'#5a3a24');for(let x=x0+4;x<x1-4;x+=5){const c=['#3a6a3a','#8a5a2a','#c8b070','#4a3a5a','#e8e0d0','#6a2a2a'][(hsh(x,sy,971)*6)|0];F(g,x,sy-8+(x%3),3,8-(x%3),c);F(g,x+1,sy-10+(x%3),1,2,c)}}
  F(g,x1-26,1.2*T,10,8,'#e8e0c8');for(let i=0;i<4;i++)g.fillStyle='#f4f0e0',g.beginPath(),g.arc(x1-23+i*2,1.2*T+4,2,0,6.283),g.fill()},  // the jar of pickled eggs
 bartv(g,p,M,glows){const x=p.x*T+8,y=.2*T,N=isNight(M);F(g,x+14,0,2,y,'#3a3a40');F(g,x,y,32,22,'#2a2a30');F(g,x+2,y+2,28,18,N?'#8a8a7a':'#5a7aa0');
  if(N){for(let i=0;i<60;i++)F(g,x+2+hsh(i,1,972)*27,y+2+hsh(i,2,972)*17,1,1,hsh(i,3,972)<.5?'#d8d4c0':'#4a4a44');glows.push([x+16,y+11,T*1.1,.3])}       // a station gone off the air: snow
  else{F(g,x+2,y+14,28,6,'#2a3a5a');for(let i=0;i<6;i++)F(g,x+4+i*4,y+16,2,1,'#e8e0c8');F(g,x+6,y+5,10,7,'#8ab0c8')}},
 barphotos(g,p){const x0=p.x*T+18;for(let i=0;i<5;i++){const x=x0+i*11,y=.5*T+(i%2)*10;F(g,x,y,9,11,'#3a2a1a');F(g,x+1,y+1,7,9,['#a8a090','#8a9aa0','#9a9078','#b0a898','#7a8a80'][i]);F(g,x+2,y+5,5,2,'#5a5048')}},
 darts(g,p){const cx=p.x*T+8,cy=1.1*T;for(const[r,c]of[[8,'#2a2a2a'],[7,'#e8dcc0'],[5,'#2a6a3a'],[3,'#c83a2e'],[1,'#2a2a2a']]){g.fillStyle=c;g.beginPath();g.arc(cx,cy,r,0,6.283);g.fill()}F(g,cx-3,cy-2,6,4,'#f4f0e0')},
 vwin(g,p,M,glows){const x=p.x*T+6,y=.4*T,w=p.w*T-12,h=1.6*T,N=isNight(M);F(g,x-2,y-2,w+4,h+4,'#f0ece0');F(g,x,y,w,h,N?'#141828':'#b8d0dc');if(!N){F(g,x,y+h*.6,w,h*.4,'#7a8a6a');F(g,x,y+h*.75,w,h*.25,A.river)}
  F(g,x+w/2,y,1,h,'#f0ece0');F(g,x,y+h/2,w,1,'#f0ece0');for(const s of[0,1])F(g,s?x+w-6:x-4,y-3,10,h+6,'#c8a8a0');F(g,x-6,y-5,w+12,3,'#a88880')},
 vphoto(g,p){const x=p.x*T+4,y=.5*T;F(g,x,y,22,18,'#8a6a2a');F(g,x+2,y+2,18,14,'#a8b8c0');F(g,x+2,y+11,18,5,'#8a4a2a');F(g,x+8,y+4,5,5,'#d8a880');F(g,x+7,y+9,7,6,'#e8a030')},   // a young man in a life vest on a barge
 vcal(g,p){const x=p.x*T+2,y=.6*T;F(g,x,y,12,18,'#f4f0e0');F(g,x,y,12,7,'#3a6a8a');F(g,x+2,y+2,8,3,'#8ab0c8');for(let j=0;j<3;j++)for(let i=0;i<4;i++)F(g,x+1+i*3,y+9+j*3,2,1,'#8a8478')},
 cwindows(g,p,M,glows){const x0=p.x*T+2,x1=(p.x+p.w)*T-2,y=.3*T,h=2.2*T,N=isNight(M),D=M.drained;
  // the chamber seen from above through the glass: full, brown water to the walls; drained, the pit lit like a stage
  F(g,x0,y,x1-x0,h,N?'#0c0e18':'#a8bccc');F(g,x0,y+h*.3,x1-x0,h*.7,A.conc);
  const cx0=x0+40,cx1=x1-40;if(D){F(g,cx0,y+h*.3,cx1-cx0,h*.7,N?'#1a1814':'#3a3226');F(g,cx0+8,y+h*.75,cx1-cx0-16,h*.25,N?CR.lamp('#d8c890',lvl(M)):'#5a4a34');if(N)glows.push([(cx0+cx1)/2,y+h*.8,T*2,.35])}
  else{F(g,cx0,y+h*.3,cx1-cx0,h*.7,N?'#20201a':A.river);for(let i=0;i<20;i++)F(g,cx0+hsh(i,1,973)*(cx1-cx0-6),y+h*.35+hsh(i,2,973)*h*.6,5,1,N?'#3a3a30':'#8a7a5a')}
  for(let x=x0;x<=x1;x+=Math.round((x1-x0)/4))F(g,x-1,y-2,3,h+4,'#3a4450');F(g,x0-2,y-2,x1-x0+4,3,'#3a4450');F(g,x0-2,y+h,x1-x0+4,4,'#5a646e')},
 portholes(g,p,M){for(let i=0;i<p.w;i++){const cx=p.x*T+i*T+8,cy=1.3*T;g.fillStyle='#8a8478';g.beginPath();g.arc(cx,cy,6,0,6.283);g.fill();g.fillStyle=isNight(M)?'#141828':'#8ab0c8';g.beginPath();g.arc(cx,cy,4,0,6.283);g.fill();F(g,cx-2,cy-2,1,2,'#d8e8f0')}},
 crewlist(g,p){const x=p.x*T+2,y=.7*T;F(g,x,y,12,16,'#f4f0e0');for(let i=0;i<6;i++){F(g,x+2,y+2+i*2,8-(i%3),1,'#5a5048');if(i%2)F(g,x+1,y+2+i*2,10,1,'#c83a2e')}},
 gtv(g,p,M,glows){const gl=K.wallTV(g,p.x*T+4,.6*T,T,{on:true});if(gl)glows.push(gl)},
 pwindows(g,p,M,glows){const x0=p.x*T,x1=(p.x+p.w)*T,y=.2*T,h=2.3*T,N=isNight(M);F(g,x0,y,x1-x0,h,N?'#080a14':A.sky);
  if(!N){bluffs(g,x0,x1,y+h*.55,10,false,13);F(g,x0,y+h*.55,x1-x0,h*.45,A.river);for(let x=x0+20;x<x1-20;x+=34){F(g,x,y+h*.62,30,6,A.rust);F(g,x,y+h*.62,30,1,shade(A.rust,.3))}}   // barges strung out ahead
  else{F(g,x0,y+h*.55,x1-x0,h*.45,'#0e1018');for(let i=0;i<8;i++)F(g,x0+hsh(i,1,974)*(x1-x0),y+h*.5,1,1,CR.lamp('#f0d890',lvl(M)))}
  for(let x=x0;x<=x1;x+=32)F(g,x-1,y-2,3,h+4,'#2a3038');F(g,x0,y-2,x1-x0,3,'#2a3038');F(g,x0,y+h,x1-x0,4,'#4a3a2a')}
};
// each room's walls: [kind, color, wainscot]
function wallKind(M){return{bar:['panel','#4a3020'],varga:['plain','#e4dcc0','#a89878'],control:['plain','#c8ccc4','#8a9a94'],galley:['plain','#e8e4d8','#a8a8a0'],pilothouse:['panel','#6a4a30']}[M.id]||['plain','#dcd6c4','#c0b8a8']}
const DECOR={
 bar(g,M,glows){if(isNight(M))for(const x of[3,9,14])glows.push([x*T,1*T,T*1.4,.3])},
 control(g,M,glows){F(g,12.6*T,.6*T,10,12,'#f4f0e0');F(g,12.6*T+1,.6*T+1,8,3,'#3a6a8a');for(let i=0;i<3;i++)F(g,12.6*T+1,.6*T+6+i*2,7,1,'#8a8478')},   // a tide of paperwork pinned up
 varga(){},galley(){},pilothouse(){}
};

// ================= STANDING PIECES =================
const SPEC={
 // a street lamp, and a floodlight on a stand (the Shelf's work light; on at night)
 flood:on=>K.workLight(on),
 // minnow tanks on the sidewalk: two blue tubs, bubbling
 tanks:()=>({size:[64,36,0,0],anchor:[32,34],lights:[],draw({R,E}){for(const x of[2,34]){R(x,8,28,24,'#3a7ac8',{sh:6});R(x,8,28,3,'#6aa0e0');R(x+2,11,24,4,'#2a4a5a');for(let i=0;i<5;i++)E(x+5+i*4,12+(i%2),1,1,'#c8e8f0');R(x+12,2,2,8,'#5a5a60')}R(30,30,6,4,'#5a5a60')}}),
 // a mooring bitt on a deck, a ratchet winch, a coil of line
 bitt:()=>({size:[24,24,0,0],anchor:[12,22],lights:[],draw({R}){R(2,16,20,6,'#3a4450');for(const x of[4,14]){R(x,4,6,14,'#4a5a66',{sh:2});R(x,2,6,3,'#6a7a86')}R(2,8,20,3,'#c8b890');R(2,13,20,2,'#a89870')}}),
 winch:()=>({size:[36,28,0,0],anchor:[18,26],lights:[],draw({R,C}){R(2,18,32,8,'#3a4450');C(12,13,8,'#c83a2e');C(12,13,4,'#8a2a1e');R(20,8,4,14,'#4a5a66');R(22,2,12,4,'#5a646e');for(let i=0;i<5;i++)R(6+i*2,6+i,2,2,'#c8c8d0')}}),
 coil:()=>({size:[28,16,0,0],anchor:[14,14],lights:[],draw({E}){for(let i=0;i<4;i++)E(14,9,12-i*2.6,6-i*1.3,i%2?'#a89870':'#c8b890');E(14,9,2,1,'#3a3028')}}),
 locker:()=>({size:[24,48,0,0],anchor:[12,46],lights:[],draw({R}){R(2,2,20,44,'#5a6a7a',{sh:5});R(2,2,20,2,'#7a8a9a');for(let y=6;y<16;y+=3)R(5,y,10,1,'#3a4a5a');R(16,22,2,6,'#c8c8d0');R(4,40,16,6,'#e8a030')}}),
 // the Lock Tender's things
 pooltable:()=>({size:[96,52,0,0],anchor:[48,50],lights:[],draw({R,C}){R(2,4,92,34,'#5a3a24',{sh:10});R(8,8,80,26,'#2a6a4a');R(8,8,80,2,'#3a8a5a');R(20,18,30,1,'#c8c4a8');R(54,20,26,1,'#1a4a32');   // the rip in the felt
  for(const[x,y]of[[8,8],[48,7],[87,8],[8,33],[48,34],[87,33]])C(x,y,2.4,'#14121a');C(30,22,2,'#f4f0e0');C(64,16,2,'#c83a2e');C(70,26,2,'#e8c84a');R(6,38,6,12,'#3a2416');R(84,38,6,12,'#3a2416')}}),
 musicbox:()=>({size:[30,58,0,0],anchor:[15,56],lights:[[15,18,1.2,.45]],draw({R,E}){R(2,14,26,42,'#6a3a24',{sh:6});E(15,14,13,10,'#8a4a2a');E(15,15,10,8,'#e8b060');R(5,26,20,12,'#2a2030');for(let i=0;i<4;i++)R(7+i*5,28,3,8,['#c83a2e','#e8c84a','#3a7ac8','#3a8a4a'][i]);R(4,44,22,2,'#c8a040')}}),
 barcounter:()=>K.counter(10),
 // a bar booth: a high-backed bench in patched red vinyl and its table
 booth:()=>({size:[96,46,0,0],anchor:[48,44],lights:[],draw({R}){const v='#7a2a2a';R(2,0,92,20,v,{sh:10});for(let x=10;x<92;x+=16)R(x,2,1,16,shade(v,-.25));R(30,6,10,4,'#c8c4b0');R(2,0,92,2,shade(v,.25));
  R(12,20,72,10,'#5a3a24',{sh:8});R(12,20,72,2,'#7a5a3a');R(44,30,8,12,'#3a2416');R(36,40,24,3,'#3a2416');R(20,16,8,4,'#e8c84a');R(60,15,5,5,'#c8d8e0')}}),
 // the Varga kitchen and the galley: the Shelf's kitchen and table
 vstove:()=>K.kitchen('stove'),vsink:()=>K.kitchen('sink'),vfridge:()=>K.kitchen('fridge'),vtable:()=>K.tableChairs('#e8e0d0'),
 gstove:()=>K.kitchen('stove'),gsink:()=>K.kitchen('sink'),gfridge:()=>K.kitchen('fridge'),gtable:()=>K.tableChairs('#c8c4b8'),
 // the control house: the console under the windows, camera screens, the radio, the log desk, the coffee maker, a chart
 console:()=>({size:[192,46,0,0],anchor:[96,44],lights:[[30,10,1,.3],[160,10,1,.3]],draw({R,C}){R(2,8,188,34,'#6a747c',{sh:20});R(2,6,188,4,'#8a949c');R(2,40,188,4,'#3a4450');
  for(let i=0;i<8;i++){const x=14+i*22;R(x,14,12,10,'#e8e4d8');C(x+6,19,4,'#f4f0e6');R(x+6,16,1,4,'#2a2030');R(x+2,28,8,8,i===5?'#c83a2e':'#3a4a5a');R(x+5,22,2,8,'#c8c8d0')}
  R(176,20,10,10,'#c83a2e');R(174,18,14,3,'rgba(200,220,230,.7)')}}),          // the big red button under its cover
 monitors:()=>({size:[64,60,0,0],anchor:[32,58],lights:[[32,18,1.2,.35]],draw({R}){R(4,40,56,18,'#4a545c',{sh:8});for(const x of[4,34]){R(x,6,28,24,'#2a2a30');R(x+2,8,24,20,'#3a5a5a');R(x+2,22,24,6,'#2a4040');R(x+6,12,14,8,'#5a7a7a')}R(30,30,4,10,'#2a2a30')}}),
 radio:()=>({size:[30,40,0,0],anchor:[15,38],lights:[],draw({R}){R(2,18,26,20,'#5a646c',{sh:6});R(4,20,22,8,'#2a2a30');R(6,22,12,3,'#6ac87a');R(20,22,4,4,'#c8c8d0');R(10,2,2,16,'#3a3a40');R(4,30,6,4,'#2a2a30')}}),
 logdesk:()=>K.DESK,
 coffee:()=>({size:[24,44,0,0],anchor:[12,42],lights:[],draw({R}){R(2,24,20,18,'#6a5a4a',{sh:4});R(4,8,16,16,'#2a2a30');R(6,14,10,10,'#5a3a1e');R(6,14,10,2,'#c8c8d0');R(17,10,2,2,'#e85a3a')}}),
 rchart:()=>({size:[32,40,0,0],anchor:[16,38],lights:[],draw({R}){R(2,14,28,24,'#6a7480',{sh:6});for(let j=0;j<3;j++){R(4,17+j*7,24,5,'#7a8490');R(13,19+j*7,6,1,'#c8c8d0')}R(0,8,32,7,'#f0ead8');R(12,8,5,7,A.river);for(const[x,y]of[[6,10],[24,12]])R(x,y,2,2,'#c83a2e')}}),   // a chart cabinet, the river chart open on top
 chair:()=>({size:[24,36,0,0],anchor:[12,34],lights:[],draw({R}){R(4,2,16,16,'#2a2a30',{sh:4});R(2,18,20,6,'#3a3a40');R(11,24,2,8,'#5a5a60');R(4,32,16,2,'#5a5a60')}}),
 // the pilothouse
 sticks:()=>({size:[128,44,0,0],anchor:[64,42],lights:[[64,12,1.2,.3]],draw({R}){R(2,10,124,32,'#4a3a2a',{sh:16});R(2,8,124,4,'#6a5a48');for(const x of[46,74]){R(x,0,4,12,'#c8c8d0');R(x-2,-2,8,4,'#c83a2e')}for(let i=0;i<6;i++)R(10+i*6,14,4,4,['#6ac87a','#e8c84a','#c83a2e'][i%3]);R(96,14,22,10,'#2a3a3a')}}),
 radar:()=>({size:[30,46,0,0],anchor:[15,44],lights:[[15,14,1,.4]],draw({R,C}){R(2,22,26,22,'#4a545c',{sh:6});R(2,0,26,24,'#2a2a30');C(15,12,10,'#0a2a1a');C(15,12,9,'#103a22');R(15,4,1,8,'#6ae87a');for(const[x,y]of[[10,9],[19,14],[12,16]])R(x,y,1,1,'#8af09a')}}),
 searchctl:()=>({size:[22,40,0,0],anchor:[11,38],lights:[],draw({R}){R(4,10,14,28,'#4a545c',{sh:4});R(8,0,2,12,'#c8c8d0');R(6,-2,6,3,'#2a2a30');R(6,16,10,6,'#2a2a30')}}),
 pchair:()=>({size:[30,54,0,0],anchor:[15,52],lights:[],draw({R}){R(4,0,22,24,'#4a2a1a',{sh:5});R(6,2,4,20,'#6a3a24');R(2,24,26,8,'#5a3220');R(13,32,4,16,'#5a5a60');R(4,48,22,4,'#5a5a60')}}),
 charts:()=>({size:[30,50,0,0],anchor:[15,48],lights:[],draw({R}){R(2,10,26,38,'#6a4a32',{sh:5});for(let i=0;i<6;i++)R(4+i*4,2+(i%3),3,30,['#f0ead8','#e8e0c8','#d8ccb0'][i%3])}}),
 // the grain terminal: a grain truck side on (cab to the left), the conveyor gallery out to the loading spout
 gtruck:()=>({size:[132,56,0,0],anchor:[66,52],lights:[],draw({R,C}){R(2,8,30,34,'#c83a2e',{sh:8});R(6,12,18,12,'#8ab0c8');R(2,36,30,4,'#8a2a1e');
  R(34,4,94,36,'#c8c0a8',{sh:20});R(34,4,94,2,'#e8e0c8');for(let x=40;x<126;x+=12)R(x,6,1,32,'#a8a088');R(34,40,96,4,'#3a3a40');for(const x of[16,62,82,112]){C(x,46,7,'#22222a');C(x,46,3,'#8a8a90')}}}),
 conveyor:()=>({size:[330,390,0,0],anchor:[165,386],lights:[],draw({R}){const c='#a8a498',cd='#6a6a70';
  // a long covered gallery stepping down from the headhouse's top (left) to the spout tower on the dock (right)
  for(let i=0;i<240;i+=2){const x=10+i,y=20+i*.95;R(x,y,20,22,c);R(x,y,20,2,shade(c,.2));R(x,y+20,20,2,cd)}
  for(const x of[90,170])R(x,100+(x-90)*.95,6,286-(x-90)*.95,cd,{sh:2});
  R(250,240,40,30,c,{sh:10});R(250,240,40,3,shade(c,.2));R(266,270,8,80,cd,{sh:3});R(264,350,12,8,'#4a4a50');R(268,358,4,28,'#e8c84a')}}),   // the spout, corn pouring
 lamp:()=>K.LAMP,bench:()=>K.BENCH,hydrant:()=>K.hydrant('#c83a2e')
};
const PROPK=new Set(['lamp','car','bench','hydrant','tanks','flood','damgate','boat','tow','barges','bitt','winch','coil','locker','pooltable','musicbox','barcounter','booth',
 'vstove','vsink','vfridge','vtable','gstove','gsink','gfridge','gtable','console','monitors','radio','logdesk','coffee','rchart','chair','sticks','radar','searchctl','pchair','charts','gtruck','conveyor']);
const NOSHADOW=new Set(['lamp','flood','damgate','boat','tow','barges','conveyor','bitt','coil']);
function props(M){
 const out=[],N=isNight(M);M.occl=[];M.beam=null;M.fogClear=[];
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 const canopy=(a,cx,fy,p,inset=10)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-18]}})};
 // a piece on the water hides the moving current and the fog under it
 const occl=(a,X,Y)=>M.occl.push([X,Y,a.c.width,a.c.height]);
 withCreep(M,()=>{
 for(const p of M.pieces){if(p.k==='gangway'){M.occl.push([p.x*T,p.y*T,p.w*T,p.h*T]);M.fogClear.push([(p.x+.5)*T,(p.y+1)*T,1.6*T])}if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);break}
  case'flood':{const a=get('flood'+(p.on?1:0),()=>SPEC.flood(!!p.on));add(a,cx,fy+1,p,{pool:true});break}
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'damgate':{const a=get('dam'+(p.open?1:0)+(N?1:0),()=>K.damGate(!!p.open,N));const[X,Y]=add(a,cx,fy,p);occl(a,X,Y);break}
  case'boat':{const a=get('boat'+(N?1:0),()=>K.towboat({col:A.hull,lit:N}));const[X,Y]=add(a,cx,fy+10,p);occl(a,X,Y);break}
  case'tow':{// a tow on the river: two barges lashed ahead, the towboat pushing; its searchlight on at night
   const b=get('bargeC',()=>K.barge({covered:true,lash:'right'})),b2=get('bargeL',()=>K.barge({covered:true,lash:'both'}));
   let x=p.x*T;for(const bb of[b2,b]){const[X,Y]=add(bb,x+bb.c.width/2,fy,p);occl(bb,X,Y);x+=bb.c.width-4}
   const t=get('tow'+(N?1:0),()=>K.towboat({col:A.hull,lit:N,search:N}));const[X,Y]=add(t,x+t.ax-2,fy+4,p);occl(t,X,Y);
   if(N&&t.meta&&t.meta.beam)M.beam=[X+t.sx(t.meta.beam[0]),Y+t.sy(t.meta.beam[1])];break}
  case'barges':{// barges at the grain dock: the one under the spout open and filling with corn
   for(let i=0;i<4;i++){const bb=get('bg'+i,()=>K.barge(i===3?{loaded:true,lash:'left',col:A.rust}:i===2?{covered:true,lash:'both'}:{loaded:true,covered:true,lash:i?'both':'right',col:i?A.rust:null}));
    const[X,Y]=add(bb,p.x*T+bb.c.width/2+i*(bb.c.width-4),fy,p);occl(bb,X,Y)}break}
  case'conveyor':canopy(get('conveyor',SPEC.conveyor),cx,fy,p,6);break;
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
// the water's rects in canvas pixels, by kind, for the moving current and the fog
function waterRects(M,camx,camy){return M.water.map(([x,y,w,h,kind,dir])=>({r:[x*T-camx,y*T-camy,w*T,h*T],kind,dir}))}
function clipOut(ctx,M,camx,camy){const W=ctx.canvas.width,H=ctx.canvas.height;ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);
 for(const[x,y,w,h]of M.occl||[])ctx.rect(x-camx,y-camy,w,h);ctx.clip('evenodd')}
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M),camx=o.camx||0,camy=o.camy||0;
 if(!M.props)props(M);
 const ws=waterRects(M,camx,camy);
 // the current: foam dashes sliding with the flow (never across a hull: the boats and barges are cut out)
 clipOut(ctx,M,camx,camy);
 for(const w of ws)K.riverFlow(ctx,[w.r],now,{kind:w.kind,dir:w.dir,k:N?(w.kind==='fast'?0:.3):(w.kind==='fast'?.45:1)});
 ctx.restore();
 // at night: low fog on the water only, with a faint pallid film in it (the creep); it stays off the bank, the walls
 // and anyone on them, and is thin enough that a boat on the water still reads through it
 if(N){const fogCol=CR.mix('#6a7280','#e6da8c',.18);K.waterFog(ctx,ws.map(w=>w.r),now,{heavy:M.ph>=3,ox:camx,oy:camy,col:fogCol,clear:(M.fogClear||[]).map(([x,y,r])=>[x-camx,y-camy,r])})}
 // a towboat's searchlight sweeping the bank: a pale cone that only brightens what it passes over
 if(N&&M.beam){const[bx,by]=[M.beam[0]-camx,M.beam[1]-camy],sw=Math.sin(now/2600),tx=bx-90+sw*160,ty=by-70+Math.cos(now/2600)*10;
  ctx.globalCompositeOperation='lighter';const gr=ctx.createLinearGradient(bx,by,tx,ty);gr.addColorStop(0,rgba(CR.lamp('#fff4d0',lvl(M)),.16));gr.addColorStop(1,rgba(CR.lamp('#fff4d0',lvl(M)),0));
  ctx.fillStyle=gr;ctx.beginPath();ctx.moveTo(bx,by);const nx=-(ty-by),ny=tx-bx,l=Math.hypot(nx,ny)||1;ctx.lineTo(tx+nx/l*14,ty+ny/l*14);ctx.lineTo(tx-nx/l*14,ty-ny/l*14);ctx.closePath();ctx.fill();
  ctx.globalCompositeOperation='source-over'}
 // the yellow creep (spec 034, kit 25): middle
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// June river-town clothes: work shirts, life vests and hard hats on the lock and the boats. About 1 in 3 has a weird
// trait (Art, Townsfolk): Dot's little round glasses tinted like weak tea (at night, by the creep, they catch a pallid
// light: spec 034, kit 25), Gus's orange ear protectors the size of salad bowls, Skeeter's hat and vest hung all over with
// fishing lures. Joe carries his rifle at night.
const {SKIN}=window.BL;
const FOLK={
 joe:{look:{skin:0,hair:0,hairC:1,acc:1},top:'#5a6a4a',coat:1,inner:'#8a7a5a',pants:'#3a4a5a',shoes:'#4a3a2a',iris:'#4a5a6a',mouth:'flat',rifle:1},
 joeu:{look:{skin:0,hair:0,hairC:1,acc:1},top:'#5a6a4a',coat:1,inner:'#8a7a5a',pants:'#3a4a5a',shoes:'#4a3a2a',iris:'#4a5a6a',mouth:'flat'},   // part B: Joe with the rifle put down
 hennessey:{look:{skin:1,hair:3,hairC:6,acc:1},top:'#2a3a5a',coat:1,inner:'#c8c8c0',pants:'#3a3a44',shoes:'#2a2018',iris:'#4a6a8a',mouth:'flat',cap:'#2a3a5a'},
 brandt:{look:{skin:0,hair:2,hairC:5,acc:2},top:'#3a3a44',coat:1,inner:'#c8c0b0',pants:'#2a2a34',shoes:'#2a2018',iris:'#3a4a5a',mouth:'flat',cap:'#f0ece0',beard:'#8a8070'},
 ronnie:{look:{skin:3,hair:1,hairC:0,acc:0},top:'#5a7a9a',pants:'#3a4a5a',shoes:'#5a4a3a',iris:'#3a2418',mouth:'smile',vest:'#e86a2a',hardhat:'#f0ece0'},
 dot:{look:{skin:0,hair:6,hairC:3,acc:0},top:'#7a3a4a',pants:'#2a2a34',shoes:'#2a2018',iris:'#5a4a3a',mouth:'flat',apron:'#2a2a30',tint:1},
 irene:{look:{skin:0,hair:4,hairC:6,acc:0},top:'#8a9ab0',coat:1,inner:'#e8e2d0',pants:'#5a5a6a',shoes:'#6a5a4a',iris:'#4a5a6a',mouth:'flat',s:.47},
 gus:{look:{skin:1,hair:0,hairC:2,acc:1},top:'#5a5a64',pants:'#3a4a5a',shoes:'#5a4a3a',iris:'#3a4a5a',mouth:'flat',hivis:'#d8e83a',muffs:'#e86a2a',hardhat:'#e8c84a'},
 skeeter:{look:{skin:0,hair:3,hairC:4,acc:2},top:'#6a7a4a',pants:'#5a5040',shoes:'#3a3028',iris:'#4a6a4a',mouth:'grin',vest:'#8a7a4a',bucket:'#6a7a4a',lures:1},
 wes:{look:{skin:2,hair:1,hairC:0,acc:0},top:'#3a3a44',pants:'#4a4a54',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',vest:'#e86a2a',knit:'#2a3a5a'},
 // lock crew, grain workers and the bar's regulars who don't say much in part A
 f1:{look:{skin:4,hair:2,hairC:0,acc:0},top:'#5a6a7a',pants:'#3a3a44',shoes:'#4a3a2a',mouth:'flat',vest:'#e86a2a',hardhat:'#f0ece0'},
 f2:{look:{skin:1,hair:1,hairC:2,acc:0},top:'#8a5a3a',pants:'#3a4a5a',shoes:'#4a3a2a',mouth:'flat',hivis:'#d8e83a',mask:1},
 f3:{look:{skin:0,hair:3,hairC:5,acc:1},top:'#6a4a3a',coat:1,inner:'#c8b898',pants:'#3a3a44',shoes:'#2a2018',mouth:'flat',cap:'#3a5a3a'},
 // part B: the signers' table's two mates off the towboat
 buck:{look:{skin:0,hair:1,hairC:5,acc:0},top:'#4a5a6a',pants:'#3a3a44',shoes:'#2a2018',iris:'#4a5a6a',mouth:'flat',knit:'#6a2a2a',beard:'#6a4a30'},
 merle:{look:{skin:0,hair:2,hairC:5,acc:0},top:'#6a5a4a',pants:'#3a3a44',shoes:'#2a2018',iris:'#4a5a6a',mouth:'flat',cap:'#4a5a3a',beard:'#6a4a30'},
 // part B: the drowned. Grey-wet skin, river running off them (wet); the 1938 crew in flat caps and canvas coats, Danny in
 // his life vest; the Walking Boss a size bigger, in a better hat
 danny:{look:{skin:0,hair:1,hairC:1,acc:0},skin:'#b8bcb0',top:'#5a6a7a',pants:'#3a4a5a',shoes:'#c8c8d0',iris:'#2a3038',mouth:'flat',vest:'#c86a3a',wet:1},
 d1:{look:{skin:0,hair:0,hairC:0,acc:0},skin:'#a8b0a4',top:'#6a604a',coat:1,inner:'#8a8068',pants:'#3a3a34',shoes:'#2a2420',iris:'#2a3038',mouth:'flat',cap:'#4a4a40',wet:1},
 d2:{look:{skin:1,hair:0,hairC:0,acc:0},skin:'#b0b4a6',top:'#5a5848',coat:1,inner:'#7a7460',pants:'#34342e',shoes:'#2a2420',iris:'#2a3038',mouth:'flat',cap:'#3a3a34',wet:1},
 d3:{look:{skin:0,hair:0,hairC:0,acc:0},skin:'#a4aca2',top:'#4a5048',coat:1,inner:'#8a8470',pants:'#2e302a',shoes:'#2a2420',iris:'#2a3038',mouth:'flat',cap:'#5a5444',wet:1},
 walkingboss:{look:{skin:0,hair:0,hairC:0,acc:0},skin:'#a8aea0',top:'#5a5240',coat:1,inner:'#7a705a',pants:'#2e2c26',shoes:'#2a2420',iris:'#c8c49a',mouth:'flat',fedora:'#3a3428',wet:1,s:.6}
};
// what the template lacks: caps, a captain's cap, hard hats, a knit cap, a bucket hat hung with lures, ear protectors,
// life vests, hi-vis vests, an apron, a dust mask, a beard, Dot's tinted glasses, Joe's rifle
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.vest&&dir!=='up'){R(7,23,5,15,F_.vest,{sh:2});R(16,23,5,15,F_.vest,{sh:2});if(dir==='down'){R(7,30,14,1,shade(F_.vest,-.3));R(12,26,4,1,'#e8e4d8')}}
 if(F_.vest&&dir==='up')R(7,23,14,15,F_.vest,{sh:3});
 if(F_.hivis){R(7,23,14,14,F_.hivis,{sh:3});R(7,30,14,2,'#c8c8d0');if(dir!=='side'){R(9,23,2,14,'#c8c8d0');R(17,23,2,14,'#c8c8d0')}}
 if(F_.apron&&dir!=='up'){R(8,28,12,12,F_.apron,{sh:3});R(8,28,12,1,shade(F_.apron,.3))}
 if(F_.beard&&dir!=='up'){if(dir==='down')R(8,15,12,7,F_.beard);else R(2,15,8,7,F_.beard)}
 if(F_.mask&&dir!=='up'){if(dir==='down')R(10,16,8,3,'#e8e4dc');else R(3,16,5,3,'#e8e4dc')}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}
  if(F_.beard){R(dir==='side'?8:7,4,dir==='side'?12:14,2,'#2a2a34');if(dir==='down')R(12,1,4,2,'#c8a040')}}            // the captain's cap: a black band and a little gold badge
 if(F_.hardhat){const c=F_.hardhat;E(14,4,12,5,c);R(2,6,24,2,shade(c,-.2));R(8,0,12,2,shade(c,.2))}
 if(F_.knit){R(5,-1,18,7,F_.knit,{sh:3});for(let x=6;x<22;x+=3)R(x,4,1,2,shade(F_.knit,.25))}
 if(F_.bucket){E(14,4,14,4,F_.bucket);R(6,-4,16,8,F_.bucket,{sh:3});const L=['#c83a2e','#e8c84a','#3a7ac8','#e8e4d8','#3aa85a'];for(let i=0;i<6;i++){const x=dir==='side'?2+i*3.5:2+i*4.4;R(x,3+(i%2)*2,2,2,L[i%5]);R(x+.5,5+(i%2)*2,1,2,'#c8c8d0')}}
 if(F_.lures&&dir!=='up'){const L=['#c83a2e','#e8c84a','#3a7ac8','#e8e4d8'];for(let i=0;i<5;i++)R(8+(i%3)*4+(i>2?2:0),25+((i/3)|0)*7,2,3,L[i%4])}
 if(F_.muffs){const c=F_.muffs;if(dir==='side'){C(12,11,5,c);C(12,11,2.5,shade(c,-.3))}else{C(3,11,5,c);C(25,11,5,c);if(dir==='down'){C(3,11,2.5,shade(c,-.3));C(25,11,2.5,shade(c,-.3))}}R(4,0,20,2,'#3a3a40')}
 if(F_.tint&&dir!=='up'){const gl='#a87a3a';if(dir==='down'){for(const gx of[7,16]){C(gx+2.5,12,3,'#5a4a3a');C(gx+2.5,12,2.2,gl);if(N)R(gx+1,11,2,2,A.pallid)}R(12,12,4,1,'#5a4a3a')}else{C(5,12,3,'#5a4a3a');C(5,12,2.2,gl);if(N)R(4,11,2,2,A.pallid)}}
 if(F_.fedora){const c=F_.fedora;E(14,5,15,4,c);R(6,-3,16,9,c,{sh:3});R(6,3,16,2,shade(c,-.35))}
 // the drowned: river running off them, a darker wet sheen down the front, drips at the cuffs and hem
 if(F_.wet){R(6,24,1,14,'#8aa0a8');R(21,24,1,14,'#8aa0a8');for(const[x,y]of[[8,40],[13,44],[19,41],[5,34],[22,35]])R(x,y,1,2,'#9ab4c0');if(dir!=='up')R(11,20,6,1,'#8aa0a8')}
 if(F_.rifle&&N){if(dir==='side'){R(-2,28,26,2,'#2a2a30');R(14,28,10,3,'#6a4a2a');R(18,30,5,4,'#6a4a2a')}else if(dir==='down'){R(2,30,24,2,'#2a2a30');R(16,29,10,4,'#6a4a2a')}else{R(18,4,2,30,'#2a2a30');R(17,24,4,12,'#6a4a2a')}}}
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
// The Asset Library's portrait kit (as in Golden Years): drawn pixel by pixel in a layer, then a light rim on the lit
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
const stubble=(L,c,n=18,seed=981)=>{for(let i=0;i<n;i++)L.p(22+hsh(i,1,seed)*20,39+hsh(i,2,seed)*8,c)};
const shut=(L,t,w=6)=>{if(t)mouth(L,32,43,w,true);else L.r(32-(w>>1),44,w,1,MR)};
const PORT={
// Joe Varga, Danny's older brother: late thirties, a hunting jacket over a work shirt, a hard square jaw, hair cut short,
// stubble, eyes that don't blink much
JOE:{bg:'#26302a',f(L,t){const s='#e8b890',hc='#4a3424',u='#5a6a4a';
 body(L,u);L.r(26,46,12,6,'#8a7a5a');L.r(28,46,8,4,sh(s,-30));L.r(22,50,4,14,sh(u,-24));L.r(38,50,4,14,sh(u,-24));
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,15,5,hc);L.r(17,20,3,6,hc);L.r(44,20,3,6,sh(hc,-20));
 eye(L,21,29,'#4a5a6a',-1);eye(L,37,29,'#4a5a6a',1);brows(L,sh(hc,-20),25,1);nose(L,s);stubble(L,sh(hc,10),26);L.r(20,40,24,1,sh(s,-20));
 shut(L,t,6)}},
// Pat Hennessey, the lockmaster: sixties, a navy work jacket and cap, a grey walrus mustache, reading glasses pushed up
HENNESSEY:{bg:'#26303e',f(L,t){const s='#f0c0a0',hc='#a8a8a8',u='#2a3a5a',cap='#2a3a5a';
 body(L,u);L.r(26,46,12,6,'#c8c8c0');L.r(28,46,8,3,sh(s,-30));L.r(40,52,8,4,'#e8c84a');
 ears(L,s);head(L,32,33,14,15,s);L.r(17,24,4,6,hc);L.r(43,24,4,6,hc);L.e(32,20,16,7,cap);L.r(14,23,36,3,sh(cap,-24));L.r(28,15,8,4,'#c8c8d0');
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);brows(L,hc,26);nose(L,s,37);wrinkles(L,s);cheeks(L,'#e8907a');
 L.r(23,40,18,4,hc);L.r(22,43,4,2,hc);L.r(38,43,4,2,hc);if(t)L.r(27,44,10,2,MR)}},
// Lyle Brandt, the towboat captain: fifties, a white captain's cap, a close grey beard, a dark windbreaker, a hard look
'CAPT. BRANDT':{bg:'#2a2e3a',f(L,t){const s='#e0a882',hc='#8a8070',u='#3a3a44';
 body(L,u);L.r(26,46,12,6,'#c8c0b0');L.r(28,46,8,3,sh(s,-30));L.r(30,48,4,14,'#2a2a30');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,19,17,7,'#f0ece0');L.r(14,21,36,4,'#2a2a34');L.r(12,24,40,2,'#2a2a34');L.r(29,16,6,4,'#c8a040');
 eye(L,21,29,'#3a4a5a',-1);eye(L,37,29,'#3a4a5a',1);brows(L,sh(hc,-30),25,1);nose(L,s);
 L.e(32,44,13,7,hc);L.tex(hc,sh(hc,-25),3);L.r(19,36,4,6,hc);L.r(41,36,4,6,hc);if(t)mouth(L,32,43,6,true);else L.r(29,43,6,1,MR)}},
// Ronnie Kask, the lock crewman: twenties, an orange life vest, a white hard hat, a sunburn, an easy grin
RONNIE:{bg:'#2a3a3a',f(L,t){const s='#8a5a3c',u='#5a7a9a',v='#e86a2a';
 body(L,u);L.r(14,50,14,14,v);L.r(36,50,14,14,v);L.r(14,56,14,2,'#e8e4d8');L.r(36,56,14,2,'#e8e4d8');L.r(28,46,8,4,sh(s,-20));
 ears(L,s);head(L,32,34,14,15,s);L.e(32,21,17,8,'#f0ece0');L.r(12,25,40,3,sh('#f0ece0',-30));L.r(30,14,4,8,sh('#f0ece0',-14));
 eye(L,21,31,'#3a2418',-1);eye(L,37,31,'#3a2418',1);brows(L,'#1a1414',27);nose(L,s,38);cheeks(L,sh(s,20));
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
// Dot, the bartender: fifties, grey-blond hair in a high knot, little round glasses tinted like weak tea (her weird trait),
// a dark apron over a wine-colored shirt
DOT:{bg:'#3a2a2a',f(L,t){const s='#f0c8a8',hc='#c8b898',u='#7a3a4a';
 body(L,u);L.r(22,50,20,14,'#2a2a30');L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.e(34,11,7,6,hc);L.r(17,21,3,8,hc);L.r(44,21,3,8,sh(hc,-20));L.tex(hc,sh(hc,-20),4);
 for(const x of[24,40]){L.e(x,32,5,5,'#5a4a3a');L.e(x,32,4,4,'#a87a3a');L.r(x-2,31,2,2,sh('#a87a3a',40))}L.r(29,31,6,1,'#5a4a3a');
 brows(L,sh(hc,-40),25);nose(L,s,37);wrinkles(L,s);shut(L,t,6)}},
// Irene Varga, Danny's and Joe's mother: late sixties, short grey hair, a blue cardigan, a small gold cross, tired eyes
'MRS. VARGA':{bg:'#2a2e3a',f(L,t){const s='#f0c8a8',hc='#b8b8c0',u='#8a9ab0';
 body(L,u);L.r(26,46,12,6,'#e8e2d0');L.r(28,46,8,3,sh(s,-30));L.r(31,51,2,5,'#c8a040');L.r(29,52,6,1,'#c8a040');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,16,8,hc);L.r(16,22,4,10,hc);L.r(44,22,4,10,sh(hc,-20));L.tex(hc,sh(hc,-20),5);
 eye(L,21,29,'#4a5a6a',-1);eye(L,37,29,'#4a5a6a',1);L.r(21,36,6,1,sh(s,-34));L.r(37,36,6,1,sh(s,-34));brows(L,sh(hc,-50),25,1);nose(L,s);wrinkles(L,s);
 shut(L,t,6)}},
// Gus Pruitt, the grain foreman: fifties, a big face red from the dust, a yellow hard hat, a hi-vis vest, and orange ear
// protectors the size of salad bowls he never takes off (his weird trait)
GUS:{bg:'#3a3426',f(L,t){const s='#e8a888',u='#5a5a64';
 body(L,'#d8e83a');L.r(26,46,12,6,u);L.r(22,52,20,3,'#c8c8d0');L.r(28,46,8,3,sh(s,-30));
 head(L,32,34,15,15,s);L.e(32,21,17,8,'#e8c84a');L.r(12,25,40,3,sh('#e8c84a',-30));
 L.r(13,10,38,3,'#3a3a40');for(const x of[13,51]){L.e(x,33,7,9,'#e86a2a');L.e(x,33,4,6,sh('#e86a2a',-40))}
 eye(L,22,31,'#3a4a5a',-1);eye(L,36,31,'#3a4a5a',1);brows(L,'#5a3a2a',27,-1);nose(L,s,38);cheeks(L,'#e07a6a');stubble(L,'#8a5a4a',14);
 if(t)mouth(L,32,43,10,true);else L.r(27,44,10,1,MR)}},
// Skeeter, the bait man: seventies, a bucket hat and vest hung all over with fishing lures (his weird trait), a white
// stubble, a gap-toothed grin
SKEETER:{bg:'#2a3426',f(L,t){const s='#e0a878',u='#8a7a4a',hat='#6a7a4a';
 body(L,u);L.r(26,46,12,6,'#6a7a4a');L.r(28,46,8,3,sh(s,-30));const LU=['#c83a2e','#e8c84a','#3a7ac8','#e8e4d8','#3aa85a'];for(let i=0;i<7;i++){L.r(14+i*5,51+(i%2)*4,3,4,LU[i%5]);L.p(15+i*5,55+(i%2)*4,'#c8c8d0')}
 ears(L,s,35);head(L,32,35,14,14,s);L.e(32,22,22,5,hat);L.r(18,10,28,13,hat);L.tex(hat,sh(hat,-20),4);for(let i=0;i<8;i++){L.r(12+i*5,23+(i%2)*2,3,3,LU[i%5]);L.p(13+i*5,26+(i%2)*2,'#c8c8d0')}
 eye(L,21,31,'#4a6a4a',-1);eye(L,37,31,'#4a6a4a',1);brows(L,'#e8e4dc',28);nose(L,s,38);wrinkles(L,s);stubble(L,'#e8e4dc',20);
 if(t)mouth(L,32,43,10,true);else{L.r(26,44,12,2,MR);L.r(27,44,10,1,WH);L.p(30,44,MR)}}},
// Wes, a deckhand on the towboat: nineteen, a navy knit cap, an orange life vest, a wary look
WES:{bg:'#26303a',f(L,t){const s='#c98e62',u='#3a3a44',v='#e86a2a';
 body(L,u);L.r(14,50,14,14,v);L.r(36,50,14,14,v);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,34,14,15,s);L.e(32,21,16,9,'#2a3a5a');L.r(16,22,32,5,'#2a3a5a');for(let x=17;x<47;x+=3)L.r(x,23,1,4,'#3a4a6a');
 eye(L,21,31,'#3a2418',-1);eye(L,37,31,'#3a2418',1);brows(L,'#1a1414',27,1);nose(L,s,38);shut(L,t,6)}},
// Buck, one of the men at the signing: fifties, a red knit cap, a brown beard going grey, a grey work jacket
BUCK:{bg:'#2a2e36',f(L,t){const s='#f0c8a8',hc='#9aa0a6',u='#4a5a6a',cap='#6a2a2a',bd='#6a4a30';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,17,8,cap);L.r(14,22,36,4,sh(cap,-24));L.tex(cap,sh(cap,-18),3);
 eye(L,21,29,'#4a5a6a',-1);eye(L,37,29,'#4a5a6a',1);brows(L,hc,25,1);nose(L,s);wrinkles(L,s);
 L.e(32,44,12,6,bd);L.r(22,39,20,3,bd);L.tex(bd,hc,4);if(t)mouth(L,32,42,6,true);else L.r(29,42,6,1,MR)}},
// Merle, one of the men at the signing: sixties, a green ball cap, a short beard, a brown canvas jacket
MERLE:{bg:'#2a3028',f(L,t){const s='#ecc0a0',hc='#9aa0a6',u='#6a5a4a',cap='#4a5a3a',bd='#6a4a30';
 body(L,u);L.r(26,46,12,5,sh(u,20));L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,15,15,s);L.r(17,24,3,6,hc);L.r(44,24,3,6,hc);L.e(32,20,17,7,cap);L.r(13,23,38,3,sh(cap,-24));
 eye(L,21,30,'#4a5a6a',-1);eye(L,37,30,'#4a5a6a',1);brows(L,hc,26,-1);nose(L,s,37);wrinkles(L,s);
 L.e(32,45,10,5,bd);L.r(24,40,16,3,bd);L.tex(bd,sh(bd,-20),3);if(t)mouth(L,32,43,6,true);else L.r(29,43,6,1,MR)}},
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a picnic shelter at an empty boat ramp at night (spec 031) =================
// He sits at a picnic table under the shelter's roof (back room layout, spec 013), one sodium light hung under the roof
// over him keeping his face clear. Behind him the concrete ramp runs down into the river, black and moving, the far bank's
// few lights on the water. To one side a bait vending machine hums: its lit panel flickers now and then.
const ramp={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  R(0,0,VW,fy,'#06070e');for(let i=0;i<24;i++)R(hsh(i,1,991)*VW,hsh(i,2,991)*fy*.35,1,1,'#b8bcd0');
  // the far bank: a low black line of trees, a few lights on it and their streaks on the water
  const wb=fy-72;for(let x=0;x<VW;x++){const h=10+Math.sin(x/23)*4+Math.sin(x/7)*1.5;R(x,wb-h,1,h,'#0c1014')}
  R(0,wb,VW,fy-wb,'#0a0c12');for(let i=0;i<70;i++){const y=wb+4+hsh(i,3,992)*(fy-wb-8),x=((hsh(i,4,992)*VW+now*.02*(1+hsh(i,5,992)))%VW);R(x,y,4+hsh(i,6,992)*6,1,'#1a2028')}
  for(let i=0;i<5;i++){const x=hsh(i,7,993)*VW,col=CR.lamp('#f0c070','middle');R(x,wb-6,1,1,col);for(let j=0;j<6;j++)if(Math.sin(now/400+i+j)>-.3)R(x-1+(j%2),wb+3+j*4,3,1,rgba(col,.4-j*.05))}
  // the ramp: concrete running down into the water, grooved
  c.fillStyle='#3a3834';c.beginPath();c.moveTo(mid-40,fy);c.lineTo(mid+40,fy);c.lineTo(mid+26,wb+20);c.lineTo(mid-26,wb+20);c.fill();for(let y=wb+24;y<fy;y+=5)R(mid-30-(y-wb)*.18,y,60+(y-wb)*.36,1,'#2a2824');
  // the shelter: two posts each side, the roof's underside across the top, the sodium light hung over him
  const top=fy-150;R(0,top-14,VW,16,'#2a2420');R(0,top,VW,4,'#1a1614');for(let x=2;x<VW;x+=14)R(x,top-12,2,12,'#3a322c');
  for(const x of[4,VW-12])R(x,top,8,fy-top,'#3a3028');
  const sod='#f0a040';R(mid-1,top+2,2,10,'#1a1614');R(mid-6,top+12,12,4,'#2a2420');c.fillStyle=sod;c.beginPath();c.arc(mid,top+17,4,0,6.283);c.fill();
  c.fillStyle='rgba(240,160,64,.12)';c.beginPath();c.moveTo(mid-10,top+20);c.lineTo(mid+10,top+20);c.lineTo(mid+90,fy);c.lineTo(mid-90,fy);c.fill();
  // the bait machine to the right: a tall cabinet, its lit panel humming
  const bx=VW-58,on=(Math.floor(now/120)%17)>1;R(bx,fy-96,44,96,'#2a5a6a');R(bx,fy-96,44,3,'#4a7a8a');R(bx+4,fy-90,36,40,on?'#c8e0d8':'#5a7a78');
  for(let j=0;j<3;j++)for(let i=0;i<3;i++)R(bx+7+i*11,fy-86+j*12,8,8,on?['#c83a2e','#e8c84a','#5a3a2a'][(i+j)%3]:'#3a4a4a');
  R(bx+8,fy-44,28,8,'#1a1a20');K.signText(c,'LIVE BAIT',bx+5,fy-30,'#e8e4d8');R(bx+34,fy-20,4,8,'#c8c8d0');
  if(on){c.fillStyle='rgba(200,230,220,.08)';c.fillRect(bx-20,fy-100,84,110)}
  R(0,fy-4,VW,VH,'#2a2622')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the concrete pad, and the picnic table where the desk would be: weathered planks, carved initials
  R(0,fy,VW,VH-fy,'#4a4640');for(let i=0;i<80;i++)R(hsh(i,8,994)*VW,fy+hsh(i,9,994)*(VH-fy),2,1,i%3?'#5a5650':'#3a3632');
  R(mid-120,fy,240,12,'#6a5a44');for(let x=mid-120;x<mid+120;x+=24)R(x,fy,1,12,'#4a3e30');R(mid-120,fy,240,2,'#8a7a60');R(mid-120,fy+12,240,3,'#3a3028');
  R(mid-110,fy+15,8,VH-fy-15,'#4a3e30');R(mid+102,fy+15,8,VH-fy-15,'#4a3e30');R(mid-60,fy+4,10,1,'#3a3028');R(mid-58,fy+6,6,1,'#3a3028');
  // on the table: a stack of quarters, a paper cup of coffee, a bait-shop styrofoam cup with its lid on
  for(let i=0;i<6;i++)R(mid-70,fy-2-i*2,10,2,i%2?'#c8c8d0':'#a8a8b0');
  R(mid+46,fy-16,12,16,'#f0ece0');R(mid+44,fy-17,16,2,'#e8e4d8');R(mid+70,fy-12,14,12,'#e8e8f0');R(mid+69,fy-14,16,3,'#c8c8d0')}
};

return{paint,props,folk,portraits,fx,ramp,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 7; spec 031): a cardboard coaster from the Lock Tender, warped from a wet glass,
// a ring stain on it.
registerKeepsake('high-water',{w:24,h:24,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,24,24,6,()=>{kShadow(22,22,0,0);
  // a round coaster, a little out of round where it swelled
  const row=[[7,9],[4,15],[3,17],[2,19],[1,20],[1,21],[1,21],[0,22],[0,22],[0,22],[0,22],[0,22],[0,22],[0,22],[1,21],[1,21],[1,20],[2,19],[3,17],[4,15],[7,9]];
  row.forEach(([a,w],j)=>{R(a,j,w,1,D);if(w>2)R(a+1,j,w-2,1,j<10?'#e8dcc0':'#e0d2b4')});
  R(4,4,14,1,'#2a4a3a');R(3,16,16,1,'#2a4a3a');                                     // a printed ring round the edge
  R(6,7,10,1,'#2a4a3a');R(5,9,12,2,'#7a2a2a');R(7,12,8,1,'#2a4a3a');               // the bar's name, too small to read
  R(9,3,5,1,'#c8b08a');R(14,14,4,3,'rgba(150,110,60,.35)');                        // where it warped and a water stain
  for(const[a,b]of[[5,6],[16,6],[4,10],[17,11],[6,15],[15,15],[10,17]])R(a,b,1,1,'rgba(120,80,40,.5)')});   // the glass's ring
 drawPin(x+11,y+1,'#4fbf9f')}});
