// Black Lantern · cases/lantern-05-battle-art.js · LANTERN 05's battle art (spec 027 part B, Dec 3, 2026).
// Made the way LANTERN 04's is (cases/lantern-04-battle-art.js, L04B): big head-on battle sprites with the light rim,
// both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies) and the case's painted battle
// backdrops (Combat, Basics, Backgrounds), drawn in Season 2's look. All drawn in code. Art for this case only. The
// boss talks with the face cases/lantern-05-art.js already draws for the map. Exposes window.L05B.
//   L05B.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: under1, under2, under3 (the first story fight), tatter, tatter2 (the second), pallid (the roamers),
//      sundogqueen, sundogqueen2 (the boss and her second phase). The clean-up agent is Still Harvest's (SHB).
//   L05B.size(key) -> [w, h]
//   L05B.backdrop(place, {w, h, light, low, feet}) -> 'shore', 'shoreroad'; any other place gets the town's lake and
//      dock ('town'), by its light
window.L05B=(()=>{
const OL='#120c1c',D='#24141e',TARN='#b0962e',TARND='#8a7020',PALL='#e6da8c',GOWN='#e8e0c8',GOWND='#c8c0a8',SKIN='#f0c0a4',WET='#3a4a56';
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
// a face: pale, eyes looking past you at the water, a small smile that doesn't move
function face(L,cx,cy,s,o={}){L.e(cx,cy,8,10,s);L.e(cx+3,cy+1,5,8,sh(s,-14));
 if(o.smooth){L.e(cx-1,cy-2,5,4,sh(s,12));return}           // a face gone smooth: nothing on it
 L.r(cx-5,cy-2,3,1,'#5a6a74');L.r(cx+2,cy-2,3,1,'#5a6a74');L.p(cx-4,cy-2,'#d8e0e8');L.p(cx+3,cy-2,'#d8e0e8');
 L.p(cx,cy+2,sh(s,-40));L.r(cx-2,cy+5,5,1,'#8a4a4a');L.p(cx-3,cy+4,'#8a4a4a');L.p(cx+3,cy+4,'#8a4a4a')}
// wet to the knee: the lower legs and hem a darker, greyer cloth, and a drip or two
function wet(L,x,y,w,h,base){for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=L.g(x+i,y+j);if(v&&v!==OL)L.p(x+i,y+j,sh(base,-40))}for(let i=0;i<3;i++)L.r(x+3+i*(w/3|0),y+h,1,2,'#6a8aa0')}
// a yellow rag: a strip with a torn hem, lit on one edge
function rag(L,x,y,w,h,c,sd){L.r(x,y,w,h,c);L.r(x+w-2,y,2,h,sh(c,-34));for(let i=0;i<w;i++)if(hsh(i,sd,5311)<.55)L.r(x+i,y+h,1,1+(hsh(i,sd,5312)*4|0),i%2?c:sh(c,-24))}

// ================= THE ENEMIES =================
// The understudies on the town dock at 4 AM: old walkers in their good summer clothes, wet to the knee, arms out to
// walk you to the end of the dock.
function under(o){return{w:46,h:o.h||74,f(L,f){const y0=74-(o.h||74),c=o.top,cd=sh(c,-30);
 L.r(14,48-y0,6,24,o.legs);L.r(25,48-y0,6,24,sh(o.legs,-18));L.r(12,72-y0,9,2+y0,'#2a2018');L.r(24,72-y0,9,2+y0,'#2a2018');
 if(o.dress){L.r(9,40,28,22,c);L.r(31,40,6,22,cd)}
 L.r(9,22,28,o.dress?20:28,c);L.r(31,22,6,o.dress?20:28,cd);if(o.cardigan){L.r(20,22,6,26,o.inner);for(let y=26;y<46;y+=5)L.p(o.wrong&&y>36?25:21,y,'#e8e0c8')}
 L.r(4,24+f,6,16,c);L.r(36,24-f,6,16,cd);L.r(2,38+f,6,5,SKIN);L.r(38,36-f,6,5,SKIN);        // hands out, gentle
 wet(L,12,o.dress?54:56,22,o.dress?18:16,o.dress?c:o.legs);
 L.r(19,18,8,5,sh(SKIN,-8));face(L,23,10,'#ecd8c8');
 if(o.hat){L.e(23,2,14,3,'#e8d89a');L.r(15,-2,16,4,'#e8d89a');L.r(15,0,16,1,'#8a2a2a')}else L.e(23,1,10,4,o.hair);
 if(o.dress)L.r(20,24,6,3,'#f0ece0')}}}
const under1=under({top:'#c8d8e8',legs:'#c8b898',hat:1});
const under2=under({top:'#6a8ab0',legs:'#ece4d0',dress:1,hair:'#d8d4cc',h:72});
const under3=under({top:'#8aa070',legs:'#3a3a44',inner:'#f0ece0',cardigan:1,wrong:1,hair:'#a8a4a0'});
// a tatterling: yellow rags up out of the lake, the size of a heron, folding and unfolding; wet, quick, and it burns
function tatterOf(o){return{w:o.w,h:o.h,f(L,f){const k=o.h/64;
 L.line(o.w*.38,o.h-1,o.w*.42,o.h*.62,TARND,2);L.line(o.w*.58,o.h-1,o.w*.54,o.h*.62,TARND,2);                   // legs like sticks of wet cloth
 for(let i=0;i<5;i++)rag(L,o.w*.18+i*o.w*.11,o.h*.34+(i%2)*3,Math.max(4,o.w*.14),o.h*.3,i%2?PALL:TARN,i+o.w);   // the body, rag over rag
 L.line(o.w*.6,o.h*.36,o.w*.74,o.h*.16-f*2*k,TARN,3);L.line(o.w*.74,o.h*.16-f*2*k,o.w*.66,o.h*.04-f*2*k,PALL,3);  // the neck, folding
 L.r(o.w*.6,o.h*.02-f*2*k,6,3,TARND);L.p(o.w*.64,o.h*.03-f*2*k,'#1a1418');
 rag(L,o.w*.04,o.h*.36-f,o.w*.2,o.h*.12,TARN,7);rag(L,o.w*.78,o.h*.4+f,o.w*.2,o.h*.1,PALL,9);                     // a wing of rag either side
 for(let i=0;i<4;i++)L.r(o.w*.3+i*o.w*.12,o.h*.7,1,2,'#6a8aa0')}}}                                                      // lake water running off
const tatter=tatterOf({w:60,h:64}),tatter2=tatterOf({w:46,h:50});
// a pallid walker on the grey shore: an understudy who never came back, in greyed summer clothes, the face gone smooth
const pallid={w:44,h:76,f(L,f){const c='#a8aca8',cd=sh(c,-30);
 L.r(13,50,7,24,'#8a8e8a');L.r(24,50,7,24,'#7a7e7a');L.r(11,72,10,4,'#4a4a48');L.r(23,72,10,4,'#4a4a48');
 L.r(8,22,28,30,c);L.r(30,22,6,30,cd);L.r(19,22,6,10,'#d8d8d0');
 L.r(4,26,6,22,c);L.r(34,26,6,22,cd);L.r(4,46+f,6,5,'#d8d4cc');L.r(34,46-f,6,5,'#d8d4cc');
 wet(L,8,44,28,30,c);L.r(18,18,8,5,'#d0ccc4');face(L,22,10,'#e4e0d8',{smooth:1});L.e(22,1,9,3,'#8a8a86')}};
// the boss. A pale gown to the shingle, a shawl the color of the second sun, her own face
// gone pale, looking past you at the water, hair loose. Second phase: the shawl slips and the yellow climbs the gown.
const sundogqueen={w:72,h:128,f(L,f,ph2){const g=GOWN,gd=GOWND;
 // the gown, wide to the ground, a train of tatters
 for(let y=46;y<124;y++){const k=(y-46)/78,half=12+k*20;L.r(36-half,y,half*2,1,g);L.r(36+half-6,y,6,1,gd)}
 for(let i=0;i<14;i++){const x=6+i*4.4,h=3+(hsh(i,1,5321)*6|0);L.r(x,122,3,h,i%2?TARN:TARND)}             // the hem in yellow tatters
 const climb=ph2?54:8;for(let y=124-climb;y<124;y++)for(let x=0;x<72;x++){const v=L.g(x,y);if(v===g&&hsh(x,y,5322)<(y-(124-climb))/climb*.9)L.p(x,y,hsh(x,y,5323)<.5?TARN:PALL)}  // the yellow, climbing
 // arms: one held out for Camilla, one at her throat
 L.r(10,50-f,22,6,g);L.r(4,50-f,8,6,SKIN);L.r(46,48,10,18,gd);L.r(42,46,8,6,SKIN);
 // the shawl: draped (phase 1), slipped to one arm (phase 2)
 if(!ph2){L.r(18,40,36,12,PALL);L.r(14,48,10,26,PALL);L.r(48,48,10,26,sh(PALL,-30));for(let i=0;i<8;i++)L.r(14+i*1.2,74+(i%3),1,3,TARN)}
 else{L.r(46,46,14,40,PALL);L.r(54,46,6,40,sh(PALL,-30));for(let i=0;i<6;i++)L.r(46+i*2,86+(i%2),1,4,TARN)}
 L.r(30,32,12,10,sh(SKIN,-10));
 // her face (Bev's), pale, looking past you; the hair loose and greying
 L.e(36,22,13,15,'#ecd0bc');L.e(40,24,9,12,sh('#ecd0bc',-14));
 L.r(28,20,5,2,'#8a9aa0');L.r(39,20,5,2,'#8a9aa0');L.p(29,20,'#e0e8ec');L.p(40,20,'#e0e8ec');L.r(27,17,6,1,'#7a5a3a');L.r(39,17,6,1,'#7a5a3a');
 L.p(36,25,sh('#ecd0bc',-40));if(f)L.r(32,30,8,3,'#8a3a4a');else L.r(32,31,8,1,'#8a3a4a');                 // singing
 const hair=ph2?'#c8b080':'#9a7a52';L.e(36,8,15,8,hair);L.r(21,8,6,30+(ph2?6:0),hair);L.r(45,8,6,30+(ph2?6:0),sh(hair,-22));
 if(ph2)for(let i=0;i<5;i++)L.line(22+i*7,4,18+i*9,-4-((i+f)%2)*3,hair,2);                                          // her hair lifting, like underwater
 for(let i=0;i<6;i++)L.p(24+i*4,10+(i%2),sh(hair,26))}};
const B={under1,under2,under3,tatter,tatter2,pallid,sundogqueen};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. People sag and their wet clothes tear; rags come apart into loose strips;
// the boss's gown tears and the yellow shows through.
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
const person=(L,s)=>{Wk.tear(L,20,34,s>1?5:3,s>1?4:3,2,D);if(s>1){Wk.tear(L,28,44,3,3,5,D);Wk.lean(L,-3,8,44)}else Wk.lean(L,-1,8,26)};
const ragged=(L,s,cx,cy)=>{Wk.bite(L,cx,cy,s>1?6:4,s>1?5:3,3);Wk.hang(L,cx-2,cy+4,s>1?10:6,TARN);if(s>1){Wk.bite(L,cx+10,cy-8,4,3,5);Wk.hang(L,cx+8,cy-4,8,PALL);Wk.lean(L,3,4,40)}};
const WOUND={under1:person,under2:person,under3:person,pallid:person,tatter:(L,s)=>ragged(L,s,26,30),tatter2:(L,s)=>ragged(L,s,20,24),
 sundogqueen(L,s,f,ph2){Wk.tear(L,26,84,5,7,4,TARN);Wk.hang(L,24,90,10,TARN);
  if(s>1){Wk.tear(L,46,100,6,8,6,TARND);Wk.hang(L,46,106,12,PALL);Wk.tear(L,30,60,4,5,7,TARN);Wk.lean(L,4,10,96)}else Wk.lean(L,2,10,60)}
};

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the grey shore ('shore': no sky in the water, black stars, two low suns, the far towers,
// the half-sunk lamp), the shore road at the last evening ('shoreroad': birches, the guardrail, the lake with two
// suns) and the town's lake and dock ('town', anywhere else: the dock's iron lamp; day, dusk or 4 AM by the light).
// Low SAN shrinks the lights; battle.js lays the sour over it. A broken false sun (o.sunOut) takes the small one away.
const BDC={};
function backdrop(place,o){const k=BDRAW[place]?place:'town',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet,o.sunOut?1:0].join('|');if(BDC[key])return BDC[key];
 const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const g=c.getContext('2d');
 const hz=Math.round(Math.max(30,Math.min(o.feet-12,o.h*.44)));
 f(bdKit(g),o.w,o.h,hz,o);BDC[key]=c;return c}
function bdKit(g){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const K={g,R,hash:(a,b=0)=>hsh(a,b,9),
  bands(y0,y1,cols,W_){const n=cols.length,hh=(y1-y0)/n;for(let i=0;i<n;i++){const a=Math.round(y0+i*hh),b=Math.round(y0+(i+1)*hh);R(0,a,W_,b-a,cols[i]);
   if(i<n-1)for(let x=0;x<W_;x++){if((x&1)===0)R(x,b-1,1,1,cols[i+1]);if((x&3)===1)R(x,b-2,1,1,cols[i+1])}}},
  ell(cx,cy,rx,ry,c){for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++){const q=1-(y/ry)**2;if(q<0)continue;const hw=rx*Math.sqrt(q);R(cx-hw,cy+y,hw*2,1,c)}},
  line(x0,y0,x1,y1,c,w=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,w,w,c)},
  pool(cx,cy,rx,ry,c,a,steps=4){g.globalCompositeOperation='lighter';g.globalAlpha=a/steps;for(let i=0;i<steps;i++){const k=1-i/steps;K.ell(cx,cy,rx*k,ry*k,c)}g.globalAlpha=1;g.globalCompositeOperation='source-over'},
  sun(x,y,r,c,glow,a){K.pool(x,y,r*3,r*3,glow,a,4);K.ell(x,y,r,r,c);K.ell(x-r*.3,y-r*.3,r*.45,r*.45,sh(c,30))}};
 return K}
const BDRAW={
shore(K,W_,H,hz,o){const R=K.R,low=o.low;
 K.bands(0,hz,['#2e2a36','#3a3440','#4a4248','#5a5048'],W_);
 for(let i=0;i<40;i++){const x=K.hash(i,91)*W_,y=K.hash(i,92)*hz*.6,r=K.hash(i,93)<.25?2:1;R(x-1,y-1,r+2,r+2,'rgba(230,218,140,.14)');R(x,y,r,r,'#120d14')}   // black stars
 K.sun(W_*.4,hz-16,9,PALL,'#f4eebc',low?.12:.22);if(!o.sunOut)K.sun(W_*.4+56,hz-10,5,TARN,'#d8b850',.18);
 for(const[tx,tw,th]of[[.04,10,30],[.16,8,20],[.66,14,40],[.8,7,22],[.92,10,32]]){const x=tx*W_,b=hz-2;R(x,b-th,tw,th,'#120d14');R(x+tw/2-1,b-th-6,3,6,'#120d14');
  for(let i=0;i<2;i++){const rh=6+K.hash(x|0,i)*10;R(x+2+i*(tw/2),b-th+3,2,rh,TARN)}}                                        // the far towers with their tatters
 R(0,hz-2,W_,2,'#2a2a2e');
 K.bands(hz,hz+(H-hz)*.42,['#4a5258','#4e565c','#52585e'],W_);                                                                 // the grey lake: flat, no sky in it
 const ly=hz+(H-hz)*.2;R(W_*.78,ly-18,2,18,'#2a2a2e');R(W_*.78-5,ly-24,12,6,'#2a2a2e');R(W_*.78-4,ly-22,10,4,'#f0d890');K.pool(W_*.78+1,ly-20,14,10,'#f0d890',low?.2:.35,3);  // the half-sunk lamp
 K.bands(hz+(H-hz)*.42,H,['#5e6266','#686c6e','#727474'],W_);
 for(let i=0;i<60;i++){const x=K.hash(i,94)*W_|0,y=Math.round(hz+(H-hz)*.45+K.hash(i,95)*(H-hz)*.55);R(x,y,2+(K.hash(i,96)*3|0),1,K.hash(i,97)<.5?'#4a4e52':'#8a8c8a')}   // shingle
 R(0,hz+(H-hz)*.42,W_,1,'#3a4248');
 const k=low?.65:1;K.pool(W_/2,H+4,110*k,(H-hz)*.6*k,'#f4eebc',.08,4)},
shoreroad(K,W_,H,hz,o){const R=K.R,low=o.low;
 K.bands(0,hz*.7,['#4a3a5a','#6a4a5a','#a86a5a','#e8905a'],W_);
 K.sun(W_*.55,hz*.62,8,'#f8d090','#fff0c0',low?.15:.28);if(!o.sunOut)K.sun(W_*.55+40,hz*.66,4,PALL,TARN,.2);
 R(0,hz*.7,W_,hz*.3,'#5a5a72');for(let y=hz*.72;y<hz;y+=3)R(W_*.55-6+(K.hash(y|0,1)-.5)*10,y,12,1,'#f8d090');                    // the lake, the sun's long reflection
 for(let x=0;x<W_;x+=3){const h=6+K.hash(x>>2,2)*6;R(x,hz*.7-h,3,h,'#3a2a3a')}                                                     // the far pines
 R(0,hz-8,W_,3,'#c8c8cc');for(let x=6;x<W_;x+=22)R(x,hz-8,2,8,'#8a8a90');                                                         // the guardrail
 for(let i=0;i<9;i++){const x=(i*W_/8+K.hash(i,3)*20)|0,h=hz+10+K.hash(i,4)*20;R(x,0,5,h,'#ece8e0');for(let y=10;y<h;y+=9)R(x+1,y,3,2,'#2a2a2a');R(x-8,h-20,6,2,'#ece8e0')}  // birches, black eyes
 K.bands(hz,H,['#4a4a52','#525258','#5a5a60'],W_);for(let x=0;x<W_;x+=24)R(x,hz+(H-hz)*.5,12,1,'#d8c060');
 const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#f8d090',.12,5)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light==='night',dk=o.light==='dusk',low=o.low;
 K.bands(0,hz*.66,nt?['#0a0c1a','#10142a','#1a1e2c']:dk?['#5a4a6a','#a86a5a','#e8905a']:['#6a98c0','#8ab0d0','#a8c8e0'],W_);
 if(nt)for(let i=0;i<30;i++)R(K.hash(i,5)*W_,K.hash(i,6)*hz*.5,1,1,K.hash(i,7)<.2?PALL:'#c8ccd8');
 if(dk){K.sun(W_*.4,hz*.6,8,'#f8d090','#fff0c0',.25);if(!o.sunOut)K.sun(W_*.4+40,hz*.62,4,PALL,TARN,.2)}
 for(let x=0;x<W_;x+=3){const h=8+K.hash(x>>2,8)*8;R(x,hz*.66-h,3,h,nt?'#0a0e10':dk?'#3a2a3a':'#2e4a36')}
 K.bands(hz*.66,hz,nt?['#16202c','#1a2430']:dk?['#5a5a72','#62627a']:['#4a6e80','#527686'],W_);
 const lx=W_*.72;R(lx,hz-56,3,56,'#2a2a2e');R(lx-6,hz-62,15,6,'#2a2a2e');R(lx-5,hz-60,13,4,nt?'#f0d890':'#c8c0a0');if(nt)K.pool(lx+1,hz-58,26,22,'#f0d890',low?.2:.35,4);  // the dock's iron lamp
 K.bands(hz,H,['#7a6a58','#84745e','#8e7e66'],W_);for(let y=hz+4;y<H;y+=7)R(0,y,W_,1,'#5a4a3a');for(let x=0;x<W_;x+=40)R(x,hz,1,H-hz,'#5a4a3a');   // the dock's planks
 const k=low?.65:1;if(nt)K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#f0d890',.14,5)}
};
BDRAW.icehouse=BDRAW.town;

const SZ=k=>{const A=B[k==='sundogqueen2'?'sundogqueen':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean isn't cut off;
// drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='sundogqueen2',base=ph2?'sundogqueen':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
return{B,sprite,size:SZ,backdrop};
})();
