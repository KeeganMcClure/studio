// Black Lantern · cases/lantern-04-battle-art.js · LANTERN 04's battle art (spec 027 part B, Dec 3, 2026).
// Made the way Golden Years' is (cases/golden-years-battle-art.js, GYB): big head-on battle sprites with the light rim,
// both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only.
// Exposes window.L04B.
//   L04B.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: mask1, mask2, mask3 (the gym), knot, cord (the lane), walker (Main Street), prompter, prompter2 (its second
//      phase). The clean-up agent is Still Harvest's (SHB).
//   L04B.size(key) -> [w, h]   L04B.portrait(ctx, open) draws THE PROMPTER's face   L04B.mapSprite(blink) -> {c, ax, ay}
//   L04B.backdrop(place, {w, h, light, low, feet}) -> 'gym', 'switchboard', 'dispatch'; any other place gets Main
//      Street at night ('town')
window.L04B=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',PALE='#ece6d6',PALED='#c8c0ae',TARN='#b8963a',RAG='#d8b84a',RAGD='#a8882e',CORD='#3a3a44',CORDL='#5a5a68',CORDH='#7a7a8a';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const hsh=(a,b,c=0)=>{let n=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,1442695041);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
function Ly(w,h,ox=0){const WW=w+2*ox,d=new Array(WW*h).fill(null);const L={w,h,d,W:WW,ox,
 g:(x,y)=>{x=Math.round(x)+ox;y=Math.round(y);return(x<0||y<0||x>=WW||y>=h)?null:d[y*WW+x]},
 p(x,y,c){x=Math.round(x)+ox;y=Math.round(y);if(x>=0&&y>=0&&x<WW&&y<h)d[y*WW+x]=c},
 r(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)L.p(x+i,y+j,c)},
 e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)L.p(x,y,c)}},
 line(x0,y0,x1,y1,c,w=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);L.r(x,y,w,w,c)}}};return L}
function finish(L){const w=L.W,{h,d}=L,o=d.slice(),G=(x,y)=>(x<0||y<0||x>=w||y>=h)?null:d[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,v=d[i];
 if(v){if((x>0&&!G(x-1,y))||(y>0&&!G(x,y-1)))o[i]=sh(v,30)}
 else if(G(x-1,y)||G(x+1,y)||G(x,y-1)||G(x,y+1))o[i]=OL}return o}
function blit(c,L,ox=0,oy=0){const o=finish(L),w=L.W;for(let i=0;i<o.length;i++)if(o[i]){c.fillStyle=o[i];c.fillRect(ox+i%w,oy+(i/w|0),1,1)}}
// a pallid mask: smooth, a little too big for the face, two dark slits and no mouth
function mask(L,cx,cy,rx,ry){L.e(cx,cy,rx,ry,PALE);L.e(cx+rx*.35,cy+1,rx*.6,ry*.9,PALED);L.e(cx-2,cy-3,rx*.45,ry*.35,'#f8f4ea');
 L.r(cx-rx*.6,cy-2,4,1,D);L.r(cx+rx*.6-4,cy-2,4,1,D);L.p(cx,cy+ry*.55,PALED)}
// coiled phone cord: a run of loops along a path (a list of points), dark with a lit edge on each turn
function coil(L,pts,r=2,c=CORD){for(let i=0;i<pts.length-1;i++){const[x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);
 for(let j=0;j<=n;j+=1){const x=x0+(x1-x0)*j/n,y=y0+(y1-y0)*j/n,k=(i*7+j)%4;L.e(x,y,r,r,k===0?CORDH:k===1?CORDL:c)}}}
// an old desk-phone receiver
function receiver(L,x,y,c='#2a2a30'){L.r(x,y,4,12,c);L.r(x-2,y-3,8,4,c);L.r(x-2,y+11,8,4,c);L.r(x-1,y-2,6,1,sh(c,30))}

// ================= THE ENEMIES =================
// The chorus in the gym: townsfolk in their good coats and pallid masks, mid-dance, arms out.
function dancer(o){return{w:46,h:o.h||74,f(L,f){const c=o.coat,cd=sh(c,-30),y0=74-(o.h||74);
 L.r(14,50-y0,6,24,o.legs);L.r(25,50-y0,6,24,sh(o.legs,-18));L.r(12,72-y0,9,2+y0,'#1a1418');L.r(24,72-y0,9,2+y0,'#1a1418');
 if(o.skirt)L.r(10,44,26,16,cd);
 L.r(9,22,28,28,c);L.r(31,22,6,28,cd);L.r(20,22,6,14,o.inner);
 L.r(2,22-f,8,6,c);L.r(36,22+f,8,6,cd);L.r(0,20-f,4,5,PALED);L.r(42,20+f,4,5,PALED);     // arms out, mid-turn
 L.r(19,18,8,5,'#d8b090');mask(L,23,11,9,11);
 L.e(23,2,10,4,o.hair);L.r(14,1,18,4,o.hair);if(o.bow)L.r(30,2,4,3,'#c83a2e');if(o.tie)L.r(22,24,2,10,'#7a1a22')}}}
const mask1=dancer({coat:'#4a5a6a',inner:'#e8e0d0',legs:'#2a2a34',hair:'#5a3a24',tie:1});
const mask2=dancer({coat:'#7a4a5a',inner:'#f0d8c8',legs:'#3a2a34',hair:'#c8a060',skirt:1,bow:1,h:72});
const mask3=dancer({coat:'#5a5a3a',inner:'#e8e4d8',legs:'#2a2a24',hair:'#8a8a8a',tie:1});
// the walkers on Main Street: somebody walking home from the gym, a barn coat over the good clothes, the mask still on
const walker={w:48,h:76,f(L,f){const c='#8a6a3a',cd=sh(c,-30);
 L.r(14,52,7,22,'#3a4a5a');L.r(25,52,7,22,'#2e3a4a');L.r(12,72,10,4,'#3a2414');L.r(24,72,10,4,'#3a2414');
 L.r(8,22,30,32,c);L.r(32,22,6,32,cd);L.r(8,22,30,5,'#d8c8a8');L.r(21,27,4,24,cd);for(let y=30;y<50;y+=6)L.p(19,y,TARN);
 L.r(4,26,6,24,c);L.r(36,26,6,24,cd);L.r(4,48+f,6,5,PALED);L.r(36,48-f,6,5,PALED);
 L.r(19,18,8,5,'#c89878');mask(L,23,11,9,11);L.e(23,2,11,4,'#4a3a2a');L.r(12,3,22,2,'#3a2a1a')}};
// the lane's cords: phone cord off the poles, knotted into something the size of a dog, a receiver for a head
const knot={w:64,h:52,f(L,f){
 coil(L,[[8,46],[14,38],[24,34],[38,34],[50,38],[56,46]],3);coil(L,[[14,38],[10,48]],2);coil(L,[[50,38],[54,48]],2);
 coil(L,[[16,36],[22,26],[34,24],[46,28],[50,36]],3);coil(L,[[22,30],[30,20],[40,22],[44,32]],3);
 coil(L,[[44,28],[52,20],[56,12]],2);receiver(L,54,2-f,'#1e1e24');                         // its head
 coil(L,[[20,34],[10,26],[4,18-f]],2);L.r(2,16-f,4,3,'#c8c8d0')}};                              // a tail with a jack on it
const cord={w:34,h:56,f(L,f){
 coil(L,[[16,54],[12,46],[18,38],[14,30],[20,22],[16,14]],2);receiver(L,14+f,0);L.r(12,54,10,2,'#2a2a30')}};
// the Prompter: phone cord coiled into the shape of a man, a yellow rag on a hook for a face, a headset for a mouth.
// Phase 2: the rag lifts off its hook, and under it is more cord.
const prompter={w:72,h:128,f(L,f,ph2){
 // legs and body, coil on coil
 coil(L,[[26,126],[26,104],[28,86]],4);coil(L,[[46,126],[46,104],[44,86]],4);
 for(let y=40;y<90;y+=7)coil(L,[[18+((y/7)&1)*2,y],[54-((y/7)&1)*2,y]],4);
 coil(L,[[18,42],[10,60],[8,82+f]],3);coil(L,[[54,42],[62,60],[64,82-f]],3);
 L.r(4,82+f,8,4,CORDL);L.r(60,82-f,8,4,CORDL);                                                 // hands, unwound to loose ends
 coil(L,[[36,40],[36,30]],4);
 // the head: a ball of cord
 for(let r=14;r>2;r-=4)L.e(36,18,r,r+2,r%8?CORD:CORDL);for(let i=0;i<10;i++){const a=i/10*6.283;L.p(36+Math.cos(a)*12,18+Math.sin(a)*14,CORDH)}
 // the headset, its mic across where a mouth would be
 L.r(20,6,32,3,'#2a2a30');L.r(18,10,5,10,'#2a2a30');L.r(49,10,5,10,'#2a2a30');L.line(21,20,32,28,'#2a2a30',2);L.r(31,27,6,3,'#4a4a54');
 if(!ph2){L.r(34,-1,4,4,TARN);                                                                  // the hook
  L.r(26,2,20,22,RAG);L.r(40,2,6,22,RAGD);for(let y=24;y<34;y++)for(let x=26;x<46;x++)if(hsh(x,y,3)<.55-(y-24)*.05)L.p(x,y,(x>40)?RAGD:RAG);   // the rag, its hem torn
  L.line(30,6,30,20,RAGD);L.line(36,4,38,22,sh(RAG,16))}
 else{L.r(34,-1,4,4,TARN);L.r(46,0,14,10,RAG);L.r(54,0,6,10,RAGD);                            // the rag lifted off, caught on the hook's side
  for(let i=0;i<6;i++)L.p(32+i*2,16,'#e8d890');for(let i=0;i<4;i++)L.p(33+i*2,18,'#e8d890')}      // pinpoints in the cord, lit like jacks
 if(f)L.p(36,ph2?14:8,'#ffffff')}};
const B={mask1,mask2,mask3,walker,knot,cord,prompter};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. The dancers and walkers are people: the mask cracks and they sag. Cord
// unwinds: gaps open in the coils and loose ends hang. The Prompter's rag tears.
const WPAD=8;
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 crack(L,x,y,n,sd){let cx=x,cy=y;for(let i=0;i<n;i++){if(L.g(cx,cy))L.p(cx,cy,D);cy++;cx+=hsh(i,sd)<.5?-1:1}},
 hang(L,x,y,n){for(let j=0;j<n;j++)L.p(x+((j>>1)&1),y+j,(j&1)?CORDL:CORD)},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)}
};
const person=(L,s)=>{Wk.crack(L,21,4,s>1?14:8,2);if(s>1){Wk.crack(L,26,6,10,5);Wk.bite(L,30,8,3,3,4);Wk.lean(L,-3,8,44)}else Wk.lean(L,-1,8,26)};
const unwind=(L,s,cx,cy,sd)=>{Wk.bite(L,cx,cy,s>1?6:4,s>1?5:3,sd);Wk.hang(L,cx-2,cy+4,s>1?10:6);if(s>1){Wk.bite(L,cx+12,cy-8,4,3,sd+2);Wk.hang(L,cx+10,cy-4,8);Wk.lean(L,3,4,40)}};
const WOUND={mask1:person,mask2:person,mask3:person,walker:person,knot:(L,s)=>unwind(L,s,30,34,3),cord:(L,s)=>unwind(L,s,16,34,5),
 prompter(L,s,f,ph2){Wk.bite(L,24,60,5,6,4);Wk.hang(L,22,64,12);if(!ph2)Wk.bite(L,40,26,3,4,2);
  if(s>1){Wk.bite(L,48,78,6,8,6);Wk.hang(L,48,84,14);if(!ph2)Wk.bite(L,30,20,3,5,7);Wk.lean(L,4,10,90)}else Wk.lean(L,2,10,60)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// The ball of cord, the headset, the yellow rag hung over where a face should be. Open: the mic's light comes on and
// the rag stirs.
function portraitLayer(open){const L=Ly(64,64);
 for(let y=50;y<64;y+=5)coil(L,[[6,y],[58,y]],3);
 for(let r=22;r>2;r-=5)L.e(32,30,r,r+2,r%10?CORD:CORDL);for(let i=0;i<16;i++){const a=i/16*6.283;L.p(32+Math.cos(a)*19,30+Math.sin(a)*21,CORDH)}
 L.r(10,10,44,4,'#2a2a30');L.r(8,14,7,16,'#2a2a30');L.r(49,14,7,16,'#2a2a30');L.line(12,30,28,44,'#2a2a30',3);L.r(27,42,10,4,open?'#e8d890':'#4a4a54');
 L.r(30,4,4,5,TARN);
 const sw=open?1:0;L.r(20+sw,8,24,28,RAG);L.r(36+sw,8,8,28,RAGD);for(let y=36;y<44;y++)for(let x=20;x<44;x++)if(hsh(x,y,open?5:3)<.6-(y-36)*.07)L.p(x+sw,y,x>36?RAGD:RAG);
 L.line(26+sw,12,26+sw,32,RAGD);L.line(32,10,33+sw,34,sh(RAG,16));
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#4a4030');g.addColorStop(1,'#100c0a');x.fillStyle=g;x.fillRect(0,0,64,64);
  for(let i=0;i<20;i++){x.fillStyle=i%3?'rgba(232,216,144,.5)':'rgba(255,240,180,.8)';x.fillRect(2+(i*7)%60,2+((i*11)%10),1,1)}  // the lit jacks behind it
  blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the gym at night ('gym': the bleachers, the exit signs, the stopped scoreboard), the
// switchboard room ('switchboard': the lit board end to end, cords on the floor), dispatch ('dispatch': the console's
// screens, the steel door) and Main Street at night ('town', anywhere else: the storefronts, the grain elevator, a
// street light). Low SAN shrinks the lights; battle.js lays the sour over it.
const BDC={};
function backdrop(place,o){const k=BDRAW[place]?place:'town',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
 const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const g=c.getContext('2d');
 const hz=Math.round(Math.max(30,Math.min(o.feet-12,o.h*.44)));
 f(bdKit(g),o.w,o.h,hz,o);BDC[key]=c;return c}
function bdKit(g){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const K={g,R,hash:(a,b=0)=>hsh(a,b,9),
  bands(y0,y1,cols,W_){const n=cols.length,hh=(y1-y0)/n;for(let i=0;i<n;i++){const a=Math.round(y0+i*hh),b=Math.round(y0+(i+1)*hh);R(0,a,W_,b-a,cols[i]);
   if(i<n-1)for(let x=0;x<W_;x++){if((x&1)===0)R(x,b-1,1,1,cols[i+1]);if((x&3)===1)R(x,b-2,1,1,cols[i+1])}}},
  ell(cx,cy,rx,ry,c){for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++){const q=1-(y/ry)**2;if(q<0)continue;const hw=rx*Math.sqrt(q);R(cx-hw,cy+y,hw*2,1,c)}},
  line(x0,y0,x1,y1,c,w=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,w,c)},
  pool(cx,cy,rx,ry,c,a,steps=4){g.globalCompositeOperation='lighter';g.globalAlpha=a/steps;for(let i=0;i<steps;i++){const k=1-i/steps;K.ell(cx,cy,rx*k,ry*k,c)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
 return K}
const BDRAW={
gym(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#2a2a34');for(let x=0;x<W_;x+=16)R(x,0,1,hz*.5,'#22222c');
 for(let i=0;i<5;i++){const y=hz-8-i*7;R(0,y,W_*.62,6,'#6a4a2a');R(0,y,W_*.62,1,'#8a6a3a')}                  // the bleachers
 R(W_*.04,hz-44,W_*.4,5,'#7a1a22');                                                                         // GO PRONGHORNS, too dark to read
 const sx=W_*.7;R(sx,8,56,26,'#14121a');R(sx+4,12,14,8,'#c83a2e');R(sx+38,12,14,8,'#c83a2e');R(sx+22,24,12,6,'#e8c84a');
 for(const x of[W_*.08,W_*.9]){R(x-8,4,16,6,'#1a3a1a');R(x-6,5,12,4,'#4ac84a');K.pool(x,8,low?12:20,10,'#6af06a',.35,3)}  // the exit signs
 K.bands(hz+1,H,['#a87a4a','#b0824e','#b88a54'],W_);for(let x=0;x<W_;x+=20)R(x,hz+1,1,H-hz,'#9a6e40');
 R(0,hz+(H-hz)*.45,W_,1,'#e8e0c8');K.ell(W_/2,hz+(H-hz)*.45,40,10,'rgba(0,0,0,0)');
 const k=low?.6:1;K.pool(W_/2,H+4,110*k,(H-hz)*.6*k,'#d8e8d0',.1,4)},
switchboard(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#2a2420');R(0,4,W_,hz-8,'#3a2e22');
 for(let y=8;y<hz-10;y+=6)for(let x=4;x<W_-4;x+=6){const h=K.hash(x,y);R(x,y,3,3,'#14100c');R(x+1,y+1,1,1,h<.8?'#f0d870':'#fff4c0')}
 K.pool(W_/2,hz*.5,W_*.6,hz*.6,'#f0d870',low?.12:.22,4);
 R(0,hz-6,W_,6,'#4a3a2a');
 K.bands(hz+1,H,['#4a4844','#504e4a','#56544e'],W_);
 for(let i=0;i<14;i++){const x0=K.hash(i,71)*W_,y0=hz+4+K.hash(i,72)*(H-hz-8),x1=x0+(K.hash(i,73)-.5)*80,y1=y0+(K.hash(i,74)-.5)*20;K.line(x0,y0,x1,y1,'#2a2a30',2)}
 K.pool(W_/2,H+4,110,(H-hz)*.6,'#f0d870',.08,4)},
dispatch(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#5a6470');R(0,hz*.6,W_,hz*.4,'#4a5460');
 R(W_*.2,hz-24,W_*.5,24,'#3a3a44');for(const x of[W_*.26,W_*.48]){R(x,hz-40,36,24,'#14121a');R(x+2,hz-38,32,20,'#3a6a8a');K.pool(x+18,hz-28,22,14,'#a8d8f0',.25,2)}
 R(W_*.62,hz-20,6,6,'#c83a2e');K.pool(W_*.62+3,hz-17,8,6,'#ff6a5a',.4,2);
 R(W_*.84,hz-50,26,50,'#7a7a84');R(W_*.84+2,hz-48,22,48,'#8a8a94');R(W_*.84+18,hz-26,3,4,'#3a3a44');
 K.bands(hz+1,H,['#4a4a5a','#4e4e5e','#525262'],W_);for(let i=0;i<40;i++){const x=K.hash(i,81)*W_|0,y=Math.round(hz+3+K.hash(i,82)*(H-hz-6));R(x,y,2,1,'#5a5a6a')}
 const k=low?.6:1;K.pool(W_/2,-6,W_*.5*k,hz*.8*k,'#e8f0ff',.14,4)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 K.bands(0,base,nt?['#080a18','#10122a','#1a1a34','#24203a']:['#a8bccc','#bccad4','#d0d8d8','#e8e4d8'],W_);
 for(let x=0;x<W_;x++){const h=6+Math.sin(x/41)*3;R(x,base-h,1,h,nt?'#1a1828':'#8a8a8a')}
 const ex=W_*.82;R(ex,base-74,26,74,nt?'#3a3a40':'#b8b0a0');R(ex+26,base-48,16,48,nt?'#2e2e34':'#a8a090');R(ex+4,base-80,18,6,nt?'#2a2a30':'#989080');   // the grain elevator
 if(nt){R(ex+11,base-70,3,3,'#e8d070');K.pool(ex+12,base-68,8,6,'#e8d070',.4,2)}
 [[-4,70,'#8a4a3a'],[66,60,'#c8b890'],[126,64,'#6a5a4a']].forEach(([x,w,c])=>{const top=base-38,bc=nt?sh(c,-90):c;R(x,top,w,base-top,bc);R(x-2,top-3,w+4,4,nt?sh(c,-110):sh(c,-30));
  for(const wx of[x+8,x+w-26]){R(wx,top+12,18,14,'#2a2030');R(wx+1,top+13,16,12,nt?'#d8b84a':'#8aa8bc');if(nt)K.pool(wx+9,top+19,12,10,'#e8c870',.25,2)}});
 const lx=W_*.6;R(lx,base-46,2,46,'#3a3a40');R(lx-6,base-48,10,3,'#3a3a40');if(nt)K.pool(lx-1,base-30,28,30,'#e8d890',low?.16:.28,4);  // a street light
 K.bands(hz+1,H,nt?['#26242c','#2a2830','#2e2c34']:['#7a7470','#827c78','#8a8480'],W_);
 for(let x=0;x<W_;x+=24)R(x,hz+(H-hz)*.5,12,1,nt?'#8a7a4a':'#d8c870');
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#e8d890',.16,5)}}
};
BDRAW.reservoir=BDRAW.town;BDRAW.trailer=BDRAW.town;BDRAW.cafe=BDRAW.town;BDRAW.courthouse=BDRAW.dispatch;

const SZ=k=>{const A=B[k==='prompter2'?'prompter':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean or a spill isn't cut
// off; drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='prompter2',base=ph2?'prompter':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss at the switchboard, before the fight: its battle sprite at a little over a townsperson's height
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('prompter',0,0),k=48/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:46,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
