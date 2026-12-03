// Black Lantern · cases/lantern-06-battle-art.js · LANTERN 06's battle art (spec 027 part B, Dec 3, 2026).
// Made the way LANTERN 05's is (cases/lantern-05-battle-art.js, L05B): big head-on battle sprites with the light rim,
// both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies) and the case's painted battle
// backdrops (Combat, Basics, Backgrounds), drawn in Season 2's look. All drawn in code. Art for this case only. The
// boss talks with the face cases/lantern-06-art.js already draws for the map. Exposes window.L06B.
//   L06B.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: stagehand (the evening's story fight), tickettaker (the road's), drifter (the roamers), kingyellow,
//      kingyellow2 (the boss and his second phase). The clean-up agent is Still Harvest's (SHB).
//   L06B.size(key) -> [w, h]
//   L06B.backdrop(place, {w, h, light, low, feet}) -> 'shop' (the shop, the kitchen, the back room), 'road' (the grey
//      shore and the road of stones), 'hall'; any other place gets the lot under the overpass ('lot')
window.L06B=(()=>{
const OL='#120c1c',D='#24141e',TARN='#b0962e',TARND='#8a7020',PALL='#e6da8c',MASK='#ece6d0',BLK='#22202a';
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
// a strip of cloth with a torn hem, lit on one edge
function rag(L,x,y,w,h,c,sd){L.r(x,y,w,h,c);L.r(x+w-2,y,2,h,sh(c,-34));for(let i=0;i<w;i++)if(hsh(i,sd,6311)<.55)L.r(x+i,y+h,1,1+(hsh(i,sd,6312)*4|0),i%2?c:sh(c,-24))}
// a pale mask: smooth, two dark eye slits, no mouth
function mask(L,cx,cy,rx,ry,o={}){L.e(cx,cy,rx,ry,MASK);L.e(cx+rx*.35,cy+1,rx*.6,ry*.85,sh(MASK,-16));
 L.r(cx-rx*.6,cy-ry*.2,rx*.45,1.5,o.eye||'#2a2630');L.r(cx+rx*.15,cy-ry*.2,rx*.45,1.5,o.eye||'#2a2630');if(o.smile)L.r(cx-2,cy+ry*.45,5,1,sh(MASK,-50))}

// ================= THE ENEMIES =================
// A stagehand: black work clothes, gloves, a yellow rag knotted over where the face should be, a folding chair in hand
const stagehand={w:48,h:76,f(L,f){const c=BLK,cd=sh(c,-12);
 L.r(14,50,7,24,c);L.r(25,50,7,24,cd);L.r(12,72,10,4,'#141218');L.r(24,72,10,4,'#141218');
 L.r(10,22,26,30,c);L.r(30,22,6,30,cd);L.r(12,46,22,3,'#3a3640');L.p(22,47,'#8a8a8a');       // a tool belt
 L.r(5,24,6,20,c);L.r(35,24,6,20,cd);L.r(4,42,7,5,'#3a3a3a');L.r(35,42,7,5,'#3a3a3a');           // gloves
 // the folding chair, held out to you
 L.r(38,30-f,10,2,'#8a8a90');L.line(38,32-f,40,52-f,'#6a6a70',1);L.line(47,32-f,45,52-f,'#6a6a70',1);L.r(38,40-f,10,2,'#8a8a90');
 L.r(18,18,10,5,c);L.e(23,10,9,10,PALL);L.e(26,11,6,9,sh(PALL,-30));                          // the rag face
 for(let i=0;i<4;i++)L.line(18+i*3,4+i,22+i*3,18,TARND,1);L.r(13,8,3,4,TARN);L.r(12,12,2,5,TARND)}};  // its folds and the knot
// a ticket taker: tall, livery gone to tatters, a lantern that gives no light, a face that is a ticket stub's blank
const tickettaker={w:50,h:96,f(L,f){const c='#4a2a3a',cd=sh(c,-24);
 L.r(16,62,7,30,'#2a2028');L.r(27,62,7,30,'#221a22');L.r(14,90,10,6,'#141218');L.r(26,90,10,6,'#141218');
 L.r(11,26,28,40,c);L.r(33,26,6,40,cd);for(let y=30;y<60;y+=6){L.p(24,y,TARN);L.p(26,y,TARN)}          // the coat, two rows of brass buttons
 for(let i=0;i<7;i++)rag(L,11+i*4,60,4,6+(hsh(i,2,6321)*6|0),i%2?c:cd,i);                                // the hem in tatters
 L.r(6,28,6,26,c);L.r(38,28,6,22,cd);L.r(5,52,6,5,'#c8b8a8');L.r(38,48,6,5,'#c8b8a8');
 L.line(41,52,41,60+f,'#3a3a40',1);L.r(37,60+f,9,12,'#3a3a40');L.r(39,62+f,5,8,'#1a1820');                 // the dark lantern
 L.r(20,20,10,6,sh(c,-30));L.e(25,12,9,11,'#d8d0bc');L.r(19,10,12,1,'#a8a090');L.r(19,14,12,1,'#a8a090');  // the blank face, ruled like a stub
 L.r(14,0,22,6,c);L.r(12,5,26,2,TARND)}};                                                                  // the cap
// a drifting dancer: someone from the masquerade in a parka and a pale mask, arms up for a partner who isn't there
const drifter={w:46,h:78,f(L,f){const c='#5a6a7a',cd=sh(c,-26);
 L.r(14,52,7,22,'#3a3a48');L.r(25,52,7,22,'#30303c');L.r(12,72,10,4,'#2a2420');L.r(24,72,10,4,'#2a2420');
 L.r(8,22,30,34,c);L.r(32,22,6,34,cd);L.r(21,24,2,30,'#8a8a90');                                          // the parka, its zip
 L.line(10,26,2,10-f*2,c,5);L.line(36,26,44,12+f*2,cd,5);L.r(0,6-f*2,6,5,'#e8d8c8');L.r(41,8+f*2,6,5,'#e8d8c8');  // arms up
 L.e(23,16,10,7,'#7a8a9a');L.e(23,11,8,9,'#d8c8b8');mask(L,23,11,7,8);L.e(23,2,9,4,'#4a3a2a')}};
// the boss: the King in Yellow. A tall host in tatters the color of old brass, a hood, a pale mask, one hand out as if to
// show you to your seat. Second phase: the tatters rise like wings, black stars come out round him, and the mask is a
// face: the eye slits open.
const kingyellow={w:84,h:132,f(L,f,ph2){
 // the tatters to the ground, wider at the hem
 for(let y=40;y<128;y++){const k=(y-40)/88,half=12+k*(ph2?30:22);L.r(42-half,y,half*2,1,TARN);L.r(42+half-7,y,7,1,TARND)}
 for(let i=0;i<18;i++){const x=6+i*4.2,h=4+(hsh(i,1,6331)*10|0);L.r(x,126-(ph2?4:0),3,h,i%2?TARN:TARND)}
 for(let i=0;i<9;i++)L.line(20+i*5,48,16+i*6,120,i%2?TARND:sh(TARN,14),1);                               // folds
 if(ph2)for(let s=-1;s<=1;s+=2)for(let i=0;i<6;i++){const x0=42+s*14,x1=42+s*(30+i*3),y1=10+i*12-f*2;L.line(x0,40+i*4,x1,y1,i%2?TARN:PALL,3);rag(L,x1-2,y1,5,6,TARND,i+s)}  // the tatters, rising
 // the hand out: show you to your seat
 L.r(10,58-f,24,6,TARN);L.r(4,58-f,8,6,'#e8dcc0');L.r(56,56,10,20,TARND);
 // the hood, ragged, and the mask
 L.e(42,22,17,20,TARND);for(let i=0;i<6;i++)L.r(26+i*6,0-(i%2)*3,4,8,TARN);L.e(42,26,13,15,'#1a141a');
 mask(L,42,26,10,12,ph2?{eye:'#f4eebc',smile:1}:{});
 if(ph2){L.r(36,24,4,1,'#120c1c');L.r(45,24,4,1,'#120c1c')}}};                                              // the slits open: it's a face
const B={stagehand,tickettaker,drifter,kingyellow};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. Cloth tears and hangs, the body leans; the King's tatters come apart.
const WPAD=8;
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 tear(L,cx,cy,rx,ry,sd,c){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,c)})},
 hang(L,x,y,n,c){for(let j=0;j<n;j++)L.p(x+((j>>1)&1),y+j,(j&1)?c:sh(c,-30))},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)}
};
const person=(cx,cy)=>(L,s)=>{Wk.tear(L,cx,cy,s>1?5:3,s>1?4:3,2,D);Wk.hang(L,cx,cy+3,s>1?8:4,TARN);if(s>1){Wk.tear(L,cx+8,cy+10,3,3,5,D);Wk.lean(L,-3,8,cy+10)}else Wk.lean(L,-1,8,cy)};
const WOUND={stagehand:person(20,34),tickettaker:person(22,40),drifter:person(20,34),
 kingyellow(L,s){Wk.bite(L,30,90,5,7,4);Wk.hang(L,28,96,10,TARN);
  if(s>1){Wk.bite(L,56,104,6,8,6);Wk.hang(L,56,110,12,PALL);Wk.tear(L,38,32,3,2,7,'#5a4a30');Wk.lean(L,4,10,100)}else Wk.lean(L,2,10,60)}
};

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the shop ('shop': the counter, the menu board, the swing door, chairs in rows), the lot under
// the overpass ('lot': the deck overhead, rain, the street light), the grey shore and road ('road': black stars, two low
// suns, the towers, the stage on the water and the sunk street light) and the King's hall ('hall': black stone, pillars,
// the dais, brass-colored hangings). Low SAN shrinks the lights; battle.js lays the sour over it.
const BDC={};
const PLACE={shop:'shop',kitchen:'shop',backroom:'shop',lot:'lot',shore:'road',road:'road',hall:'hall'};
function backdrop(place,o){const k=PLACE[place]||'lot',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
 const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const g=c.getContext('2d');
 const hz=Math.round(Math.max(30,Math.min(o.feet-12,o.h*.44)));
 f(bdKit(g),o.w,o.h,hz,o);BDC[key]=c;return c}
function bdKit(g){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const K={g,R,hash:(a,b=0)=>hsh(a,b,9),
  bands(y0,y1,cols,W_){const n=cols.length,hh=(y1-y0)/n;for(let i=0;i<n;i++){const a=Math.round(y0+i*hh),b=Math.round(y0+(i+1)*hh);R(0,a,W_,b-a,cols[i]);
   if(i<n-1)for(let x=0;x<W_;x++){if((x&1)===0)R(x,b-1,1,1,cols[i+1]);if((x&3)===1)R(x,b-2,1,1,cols[i+1])}}},
  ell(cx,cy,rx,ry,c){for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++){const q=1-(y/ry)**2;if(q<0)continue;const hw=rx*Math.sqrt(q);R(cx-hw,cy+y,hw*2,1,c)}},
  pool(cx,cy,rx,ry,c,a,steps=4){g.globalCompositeOperation='lighter';g.globalAlpha=a/steps;for(let i=0;i<steps;i++){const k=1-i/steps;K.ell(cx,cy,rx*k,ry*k,c)}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
  sun(x,y,r,c,glow,a){K.pool(x,y,r*3,r*3,glow,a,4);K.ell(x,y,r,r,c);K.ell(x-r*.3,y-r*.3,r*.45,r*.45,sh(c,30))},
  stars(n,hz,W_){for(let i=0;i<n;i++){const x=K.hash(i,91)*W_,y=K.hash(i,92)*hz*.6,r=K.hash(i,93)<.25?2:1;R(x-1,y-1,r+2,r+2,'rgba(230,218,140,.14)');R(x,y,r,r,'#120d14')}}};
 return K}
const BDRAW={
shop(K,W_,H,hz,o){const R=K.R,low=o.low;
 K.bands(0,hz,['#c8b890','#d0c098','#d8c8a0'],W_);                                                         // the back wall, nicotine cream
 R(W_*.08,hz*.18,W_*.36,hz*.42,'#2a2420');for(let i=0;i<5;i++)R(W_*.1,hz*.24+i*hz*.07,W_*.22,2,'#e8e0c8');  // the menu board
 R(W_*.5,hz*.3,10,hz*.7,'#a8a8b0');R(W_*.5+14,hz*.3,10,hz*.7,'#a8a8b0');                                        // the urns
 R(W_*.76,hz*.1,W_*.14,hz*.9,'#8a6a48');R(W_*.76+3,hz*.3,W_*.14-6,6,'#c8d8e0');                               // the swing door
 R(0,hz-18,W_,18,'#b8463a');R(0,hz-18,W_,2,'#e8e0d0');                                                      // the counter
 R(0,hz,W_,H-hz,'#d8d0c0');for(let y=hz;y<H;y+=8)for(let x=((y/8)&1)*8;x<W_;x+=16)R(x,y,8,8,'#b8b0a0');       // lino squares
 for(let i=0;i<6;i++){const x=10+i*(W_-20)/5;R(x,hz+10,10,2,'#6a6a70');R(x,hz+2,2,8,'#6a6a70');R(x+8,hz+2,2,8,'#6a6a70')}   // chairs in a row
 K.pool(W_*.5,hz*.1,90,40,'#f4eebc',low?.12:.24,4);K.pool(W_/2,H+4,110,(H-hz)*.6,'#fff0c8',.08,4)},
lot(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz*.35,'#2a2a30');R(0,hz*.35,W_,4,'#3a3a40');                                                     // the overpass deck
 K.bands(hz*.35+4,hz,['#1a1e2a','#222634','#2a2e3a'],W_);
 R(W_*.08,hz*.35,10,hz*.65,'#4a4a50');R(W_*.88,hz*.35,10,hz*.65,'#4a4a50');                                // pillars
 R(W_*.3,hz*.45,W_*.38,hz*.55,'#5a3a2e');R(W_*.34,hz*.55,W_*.12,hz*.3,'#f0d890');R(W_*.52,hz*.55,W_*.12,hz*.3,'#f0d890');  // the shop's lit windows
 const lx=W_*.78;R(lx,hz-46,3,46,'#2a2a2e');R(lx-6,hz-52,15,6,'#2a2a2e');R(lx-5,hz-50,13,4,'#f0d890');K.pool(lx+1,hz-48,26,22,'#f0d890',low?.2:.35,4);  // the street light
 K.bands(hz,H,['#2a2a30','#303036','#36363c'],W_);for(let x=0;x<W_;x+=30)R(x,hz+(H-hz)*.5,14,1,'#c8c8b0');
 for(let i=0;i<60;i++)R(K.hash(i,5)*W_,K.hash(i,6)*H,1,3,'rgba(200,210,230,.3)');                           // rain
 K.pool(W_/2,H+4,110,(H-hz)*.6,'#f0d890',.08,4)},
road(K,W_,H,hz,o){const R=K.R,low=o.low;
 K.bands(0,hz,['#2e2a36','#3a3440','#4a4248','#5a5048'],W_);K.stars(40,hz,W_);
 K.sun(W_*.36,hz-16,9,PALL,'#f4eebc',low?.12:.22);K.sun(W_*.36+56,hz-10,5,TARN,'#d8b850',.18);
 for(const[tx,tw,th]of[[.04,10,30],[.66,14,40],[.92,10,32]]){const x=tx*W_,b=hz-2;R(x,b-th,tw,th,'#120d14');for(let i=0;i<2;i++)R(x+2+i*(tw/2),b-th+3,2,6+K.hash(x|0,i)*10,TARN)}
 K.bands(hz,hz+(H-hz)*.4,['#4a5258','#4e565c','#52585e'],W_);
 const sy=hz+(H-hz)*.12;R(W_*.18,sy-8,W_*.3,4,'#6a5a48');for(let i=0;i<4;i++)R(W_*.2+i*W_*.08,sy-4,2,8,'#4a3a30');   // the stage on the water
 const ly=hz+(H-hz)*.2;R(W_*.62,ly-18,2,18,'#2a2a2e');R(W_*.62-5,ly-24,12,6,'#2a2a2e');R(W_*.62-4,ly-22,10,4,'#f0d890');K.pool(W_*.62+1,ly-20,14,10,'#f0d890',low?.2:.35,3);
 K.bands(hz+(H-hz)*.4,H,['#6a6660','#74706a','#7e7a72'],W_);
 for(let y=hz+(H-hz)*.44;y<H;y+=7)for(let x=((y/7)&1)*12;x<W_;x+=24)R(x,y,22,6,'#8a867e');                    // the flat stones
 K.pool(W_/2,H+4,110,(H-hz)*.6,'#f4eebc',.08,4)},
hall(K,W_,H,hz,o){const R=K.R,low=o.low;
 K.bands(0,hz,['#0e0a12','#141018','#1a141e'],W_);K.stars(24,hz,W_);
 for(let i=0;i<9;i++){const x=i*W_/8-6,h=hz*(.5+K.hash(i,7)*.3);R(x,0,12,h,i%2?TARND:'#6a5418');for(let j=0;j<3;j++)R(x+j*4,h,3,3+K.hash(i,j)*6,TARND)}   // the hangings
 for(const px of[.1,.9]){const x=px*W_-6;R(x,0,12,hz,'#2a2430');R(x+8,0,4,hz,'#1a1420')}                       // pillars
 R(W_*.32,hz-14,W_*.36,14,'#2a2430');R(W_*.32,hz-14,W_*.36,2,TARND);R(W_*.46,hz-30,W_*.08,16,'#3a3040');           // the dais and its chair
 K.bands(hz,H,['#1a161e','#201a24','#261e2a'],W_);for(let y=hz+6;y<H;y+=10)R(0,y,W_,1,'#120e16');
 for(let i=0;i<8;i++){const x=K.hash(i,11)*W_,y=hz+6+K.hash(i,12)*(H-hz)*.3;R(x,y-10,4,10,'#3a3440');R(x,y-14,4,4,MASK)}   // dancers far off
 K.pool(W_/2,hz-20,80,40,'#f4eebc',low?.1:.18,4);K.pool(W_/2,H+4,110,(H-hz)*.6,'#f4eebc',.06,4)}
};

const SZ=k=>{const A=B[k==='kingyellow2'?'kingyellow':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean isn't cut off.
function sprite(k,frame,step){step=step|0;const ph2=k==='kingyellow2',base=ph2?'kingyellow':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
return{B,sprite,size:SZ,backdrop};
})();
