// Black Lantern · cases/phase-four-battle-art.js · Phase Four's battle art (spec 032 part B, Dec 3, 2026).
// Made the way Golden Years' is (cases/golden-years-battle-art.js, GYB): big head-on battle sprites with the light rim,
// both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only; it
// goes to the Asset Library's Phase Four page. Exposes window.PFB.
//   PFB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: brent, duane, luis (the trailer), chain1, chain2 (the chainmen), claimant, chainman, rodman (Phase 4's
//      roamers), agent, agent2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   PFB.size(key) -> [w, h]   PFB.portrait(ctx, open) draws THE LAND AGENT's face   PFB.mapSprite(blink) -> {c, ax, ay}
//   PFB.backdrop(place, {w, h, light, low, feet}) -> 'phase4' (the site, by day or night), 'lot1' (the bare lot behind
//      the lit house); any other place gets Brightwater's streets ('streets')
window.PFB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',PAL='#e6da8c',PALE='#ece6d6',PALED='#c8c0ae',TARN='#b8963a',RUST='#8a4a2a';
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
function eye(L,x,y,ir){L.r(x,y,4,4,W);L.r(x+1,y+1,2,3,ir);L.p(x+1,y+2,D);L.p(x+2,y+1,'#ffffff');L.r(x,y-1,4,1,D)}
// a face that isn't one: smooth and pale like candle wax, no eyes, only the shape of kind
function waxFace(L,cx,cy,rx,ry,smile=1){L.e(cx,cy,rx,ry,PALE);L.e(cx+rx*.35,cy+1,rx*.6,ry*.9,PALED);L.e(cx-2,cy-3,rx*.5,ry*.4,'#f8f4ea');
 L.r(cx-5,cy-2,3,1,PALED);L.r(cx+2,cy-2,3,1,PALED);if(smile){L.r(cx-5,cy+4,11,1,'#a83a4a');L.p(cx-6,cy+3,'#a83a4a');L.p(cx+6,cy+3,'#a83a4a')}}
// a chain: links every 3 px along a line
function chain(L,x0,y0,x1,y1,c=RUST){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i+=3){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;L.r(x,y,2,2,c);L.p(x+1,y,sh(c,40))}}

// ================= THE ENEMIES =================
// Brent's men at the trailer: Brent Sayer in a company polo and very clean boots, Duane the framer with his framing
// hammer, Luis with a pry bar. People, and they look it.
function man(o){return{w:46,h:o.h||72,f(L,f){const s=o.sk,t=o.top,p=o.pants;
 L.r(14,46,7,24,p);L.r(25,46,7,24,sh(p,-24));L.r(12,68,10,4,o.boots||'#2a2018');L.r(24,68,10,4,o.boots||'#2a2018');
 L.r(9,22,28,26,t);L.r(31,22,6,26,sh(t,-28));L.r(5,24+f,6,20,t);L.r(35,24-f,6,20,sh(t,-28));L.r(5,44+f,6,5,s);L.r(35,44-f,6,5,sh(s,-20));
 L.r(19,18,8,5,sh(s,-20));L.e(23,11,10,11,s);L.e(27,12,6,10,sh(s,-16));L.e(19,7,4,3,sh(s,14));
 eye(L,16,9,o.iris);eye(L,25,9,o.iris);o.extra(L,f,s,t)}}}
const brent=man({sk:'#f0c0a0',top:'#2a4a5a',pants:'#c8b898',boots:'#e8dcc0',iris:'#4a6a8a',extra(L,f){L.e(23,2,11,4,'#8a6a3a');L.r(14,1,18,3,'#a8884a');
 L.r(16,16,14,1,MR);L.r(17,17,12,2,W);L.r(26,26,5,3,'#e8e4d8');L.r(35,40-f,8,3,'#1a1a20');L.r(41,36-f,3,6,'#3a3a40')}});   // grin, polo logo, phone in hand
const duane=man({sk:'#d89870',top:'#8a7a5a',pants:'#3a4a5a',iris:'#3a2418',extra(L,f,s){L.e(23,3,11,4,'#e8c84a');L.r(12,5,22,2,sh('#e8c84a',-30));L.r(17,15,12,2,'#5a3a24');L.r(19,17,8,1,MR);
 L.r(9,22,28,10,'#e8f040');L.r(9,28,28,2,'#c8c8d0');L.line(38,46-f,44,26-f,'#6a4a2a',3);L.r(40,22-f,9,5,'#7a7a84')}});   // hard hat, vest, framing hammer
const luis=man({sk:'#c98e62',top:'#5a6a4a',pants:'#4a4a54',iris:'#3a2418',h:70,extra(L,f){L.e(23,3,11,4,'#2a2a30');L.r(17,16,12,1,MR);
 L.line(38,46-f,46,22-f,'#5a5a64',2);L.r(44,20-f,4,3,'#5a5a64')}});   // a ball cap, a pry bar
// the chainmen: two surveyors out of 1895 in long dusters and flat hats, a sixty-six-foot chain between them, faces wax
function surveyor(o){return{w:50,h:78,f(L,f){const c=o.coat,cd=sh(c,-30);
 L.r(15,52,7,22,'#3a3036');L.r(26,52,7,22,'#2a2026');L.r(13,72,10,6,'#1a1418');L.r(25,72,10,6,'#1a1418');
 L.r(10,22,28,40,c);L.r(32,22,6,40,cd);L.r(12,58,10,8,c);L.r(28,58,10,8,cd);L.r(21,22,5,14,'#d8d0b8');
 L.r(5,24,6,24,c);L.r(37,24,6,24,cd);L.r(4,46+f,7,5,PALED);L.r(37,46-f,7,5,PALED);
 waxFace(L,24,12,9,10,0);L.e(24,3,15,3,o.hat);L.r(15,-2,18,6,o.hat);L.r(15,2,18,1,sh(o.hat,-30));o.extra&&o.extra(L,f)}}}
const chain1=surveyor({coat:'#7a6a4a',hat:'#4a3a2a',extra(L,f){chain(L,40,50-f,50,60);chain(L,0,60,8,50+f);L.r(40,44-f,4,8,RUST)}});
const chain2=surveyor({coat:'#6a5a46',hat:'#3a3028',extra(L,f){chain(L,0,58,8,50+f);L.r(40,42-f,3,14,'#c8c8d0');L.r(39,54-f,5,2,'#c8c8d0');L.r(28,32,7,9,'#f0e8d0');L.r(29,34,5,1,'#5a5048')}});   // a survey pin, a field book in his pocket
const chainman=surveyor({coat:'#5a5040',hat:'#2e2a26',extra(L,f){chain(L,40,26,46,50-f);chain(L,46,50-f,40,74)}});   // the chain over his shoulder
// the claimant: a buyer from 1896 in his good dust coat with a deed in his hand, looking for his lot
const claimant={w:52,h:80,f(L,f){const c='#4a4038',cd=sh(c,-24);
 L.r(16,52,8,24,'#2a2026');L.r(28,52,8,24,'#221a20');L.r(14,74,11,6,'#1a1418');L.r(27,74,11,6,'#1a1418');
 L.r(10,22,32,40,c);L.r(36,22,6,40,cd);L.r(22,22,8,16,'#e8e2d4');L.r(25,24,2,14,MR);
 L.r(4,24,7,24,c);L.r(41,24,7,24,cd);L.r(2,46,8,5,PALED);
 L.r(38,34-f,12,16,'#f0e8d0');L.r(40,37-f,8,1,'#5a5048');L.r(40,40-f,6,1,'#5a5048');L.r(40,44-f,8,1,'#5a5048');L.p(46,47-f,'#a83a4a');   // the deed, held out
 waxFace(L,26,12,10,11);L.e(26,2,17,3,'#2e2a26');L.r(16,-4,20,7,'#2e2a26');L.r(16,1,20,2,TARN)}};
// the rodman: thin, a striped survey rod held straight up, waiting for a signal from nobody
const rodman={w:42,h:86,f(L,f){const c='#6a6050',cd=sh(c,-26);
 L.r(14,56,6,24,'#3a3036');L.r(22,56,6,24,'#2a2026');L.r(12,78,9,8,'#1a1418');L.r(21,78,9,8,'#1a1418');
 L.r(10,28,20,30,c);L.r(25,28,5,30,cd);L.r(6,30,5,22,c);L.r(4,50,6,5,PALED);
 for(let y=0;y<84;y+=8)L.r(34,y-f,4,8,(y/8)%2?'#c83a2e':'#f4f0e6');L.r(30,40-f,5,5,PALED);
 waxFace(L,20,18,8,10,0);L.r(14,24,12,1,'#a83a4a');L.e(20,9,12,3,'#3a3028');L.r(12,4,16,6,'#3a3028')}};
// the Land Agent: a tall man in a long dust coat and a high-crowned hat, a chain over one shoulder, a folded deed in his
// hand, a face pale and smooth and kind. Phase 2: the coat open on its yellow lining, the deed unrolled to a plat.
const agent={w:76,h:136,f(L,f,ph2){const s='#4a4034',sd='#342c24',lin=TARN;
 L.r(24,90,11,42,'#2a2026');L.r(40,90,11,42,'#221a20');L.r(21,130,15,6,'#120e14');L.r(39,130,15,6,'#120e14');
 L.r(16,34,44,64,s);L.r(50,34,10,64,sd);L.r(12,90,12,16,s);L.r(52,90,12,16,sd);L.line(30,34,38,64,'#5a5044',2);L.line(46,34,38,64,'#241c16',2);L.r(34,34,8,24,'#e8e2d4');L.r(37,36,2,22,MR);
 L.r(8,38,9,44,s);L.r(59,38,9,44,sd);L.r(7,80,10,7,PALED);L.r(59,80,10,7,PALED);
 chain(L,22,34,12,90);chain(L,12,90,30,128);
 if(ph2){L.r(18,58,10,30,lin);L.r(52,48,6,40,lin);for(let i=0;i<8;i++)L.p(19+i,58+i*3,sh(lin,-30));
  L.r(56,60-f,20,26,'#f0e8d0');for(let j=0;j<4;j++)for(let i=0;i<4;i++)L.r(58+i*4,62+j*6-f,3,4,i===0&&j===0?'#a83a4a':'#d8ccb0');L.r(56,72-f,20,1,'#6a8aa8')}   // the plat unrolled, a lake in blue pencil
 else{L.r(60,66-f,10,14,'#f0e8d0');L.r(62,69-f,6,1,'#5a5048');L.r(62,72-f,5,1,'#5a5048');L.r(62,76-f,6,1,'#a83a4a')}   // the deed, folded
 L.r(33,28,10,7,PALED);L.e(38,16,13,16,PALE);L.e(43,17,8,14,PALED);L.e(33,10,6,6,'#f8f4ea');L.r(31,14,4,1,PALED);L.r(42,14,4,1,PALED);
 const w=ph2?20:12;L.r(38-(w>>1),23,w,2,'#a83a4a');L.p(38-(w>>1)-1,22,'#a83a4a');L.p(38+(w>>1),22,'#a83a4a');if(ph2)L.r(38-(w>>1)+2,25,w-4,1,'#6a1a2a');
 L.e(38,3,22,4,'#2e2620');L.r(26,-10,24,13,'#2e2620');L.r(26,0,24,2,ph2?lin:'#5a4a3a');
 if(f)L.p(38,8,'#ffffff')}};
const B={brent,duane,luis,chain1,chain2,claimant,chainman,rodman,agent};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. Brent's men are people and bleed. The old town's people go to dust and rust:
// pixels go pale, then go, and they lean; the Land Agent's coat tears to the yellow and the wax face cracks.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c',DUST='#c8b890';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 flake(L,amt,sd,c=DUST){for(let y=0;y<L.h;y++)for(let x=-L.ox;x<L.w+L.ox;x++){if(!L.g(x,y))continue;const k=hsh(x,y,sd);if(k<amt*.5)L.p(x,y,null);else if(k<amt)L.p(x,y,c)}},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,24,32,4,4,3);Wk.drip(L,23,35,7);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,24,32,6,6,3);Wk.drip(L,21,38,9);Wk.drip(L,27,38,12);Wk.stain(L,20,12,3,2,2);Wk.lean(L,-3,8,40)}};
const old=(L,s,cx,h,sd)=>{Wk.flake(L,s>1?.18:.08,sd,s>1?RUST:DUST);if(s>1){Wk.bite(L,cx+10,h*.45,5,7,sd);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5)};
const WOUND={brent:person,duane:person,luis:person,chain1:(L,s)=>old(L,s,24,78,2),chain2:(L,s)=>old(L,s,24,78,5),chainman:(L,s)=>old(L,s,24,78,3),claimant:(L,s)=>old(L,s,26,80,7),rodman:(L,s)=>old(L,s,20,86,8),
 agent(L,s){blob(L,30,66,6,9,4,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});L.line(34,6,40,26,'#8a8270');if(s>1){blob(L,50,76,8,12,6,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});Wk.bite(L,44,10,4,6,3);Wk.flake(L,.08,5);Wk.lean(L,4,10,96)}else Wk.lean(L,2,10,64)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// The wax face under a high-crowned hat, a kind painted smile, the dust coat's collar. Open: the smile doesn't move; a
// dark line opens under it.
function portraitLayer(open){const L=Ly(64,64);
 L.e(32,64,30,14,'#4a4034');L.e(30,62,26,12,'#5a5044');L.r(28,50,8,14,'#e8e2d4');L.r(31,52,2,12,MR);for(let i=0;i<8;i++)L.r(46+i*2,50+i,2,2,RUST);
 L.e(32,32,17,21,PALE);L.e(38,34,10,18,PALED);L.e(26,24,6,7,'#f8f4ea');
 L.r(23,29,6,1,PALED);L.r(36,29,6,1,PALED);
 L.r(21,40,22,2,'#a83a4a');L.p(20,39,'#a83a4a');L.p(43,39,'#a83a4a');if(open){L.r(24,43,16,2,'#2a2030');L.r(26,45,12,1,'#4a3a40')}
 L.e(32,13,28,4,'#2e2620');L.r(17,-2,30,15,'#2e2620');L.r(17,9,30,2,TARN);
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#5a4a30');g.addColorStop(1,'#1a140e');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(244,226,150,.14)';x.fillRect(0,0,64,10);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: Phase 4 ('phase4': bare frames against the smoke, the trailer, survey flags; by day orange,
// by night black with the one lit house), Lot 1 ('lot1': the back of the lit house, bare dirt, the transit) and
// Brightwater's streets ('streets', anywhere else: tract houses, sod, a staked tree). Low SAN shrinks the lights.
const BDC={};
function backdrop(place,o){const k=BDRAW[place]?place:'streets',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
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
// a house in bare framing, head-on: studs and a roof's trusses
function frameAt(K,x,base,w,h,c){const R=K.R;R(x,base-2,w,2,c);R(x,base-h,w,2,c);for(let i=0;i<=w;i+=6)R(x+i,base-h,1,h,c);for(let i=0;i<w/2;i+=3){R(x+i,base-h-i*.6,2,1,c);R(x+w-i,base-h-i*.6,2,1,c)}}
// survey flags along the ground
function flagRow(K,y,W_,c){for(let x=6;x<W_;x+=22){K.R(x,y-10,1,10,'#8a7a6a');K.R(x+1,y-10,5,3,c)}}
const BDRAW={
phase4(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 K.bands(0,base,nt?['#0c0a14','#141018','#1e1418','#2a1a1a']:['#a85a3a','#c0703e','#d88a4a','#e0a060'],W_);
 for(let x=0;x<W_;x++){const h=12+Math.sin(x/37)*5+Math.sin(x/13)*2;R(x,base-h,1,h,nt?'#1a1416':'#8a6a4a')}
 for(const[x,w,h]of[[W_*.04,70,40],[W_*.42,64,36]])frameAt(K,x,base,w,h,nt?'#5a4a3a':'#d8c098');
 // the lit house at the cul-de-sac's head, at night only
 if(nt){const hx=W_*.72;R(hx,base-44,72,44,'#d8c8a8');R(hx-4,base-52,80,10,'#4a3a3a');for(const wx of[hx+8,hx+30,hx+52]){R(wx,base-36,14,14,'#f0e4a0');K.pool(wx+7,base-29,16,14,'#fff0b0',low?.2:.35,3)}R(hx+30,base-18,12,18,'#f0e4a0')}
 else{R(W_*.74,base-30,40,22,'#e4e0d4');R(W_*.74,base-32,40,3,'#a8a49a');R(W_*.74+26,base-22,10,8,'#8aa4b4')}   // the trailer
 K.bands(hz+1,H,nt?['#2a2018','#2e2219','#32261c']:['#b8986e','#b09068','#a88a62'],W_);flagRow(K,hz+14,W_,'#ff6fa0');
 for(let i=0;i<40;i++){const x=K.hash(i,71)*W_|0,y=Math.round(hz+3+K.hash(i,72)*(H-hz-6));R(x,y,2,1,nt?'#3a2a1e':'#98784e')}
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,110*k,(H-hz)*.6*k,'#fff0b0',.14,4)}},
lot1(K,W_,H,hz,o){const R=K.R,low=o.low,base=hz-2;
 K.bands(0,base,['#0a0810','#120e14','#1a1418'],W_);
 // the back of the lit house across the whole back: a stage flat, every window lit pallid
 R(0,base-58,W_,58,'#d8c8a8');R(0,base-62,W_,6,'#3a2e2e');for(let y=base-56;y<base;y+=3)R(0,y,W_,1,'#ccbc9c');
 for(let wx=10;wx<W_-20;wx+=44){R(wx,base-48,18,18,'#f0e4a0');R(wx+9,base-48,1,18,'#e8e0d0');K.pool(wx+9,base-40,22,18,'#fff0b0',low?.2:.38,3)}
 const dx=W_/2-8;R(dx,base-30,16,30,'#e8e0d0');R(dx+3,base-26,10,8,'#f0e4a0');K.pool(dx+8,base,26,10,'#fff0b0',.3,3);
 // the transit on its tripod at the right, aimed at the house
 const tx=W_*.84;R(tx-4,hz-24,10,6,'#6a8a6a');for(const d of[-6,0,6])K.line(tx,hz-18,tx+d,hz+8,'#7a5a3a');
 K.bands(hz+1,H,['#2a2018','#2e2219','#32261c'],W_);flagRow(K,hz+10,W_,'#ff6fa0');
 for(let i=0;i<40;i++){const x=K.hash(i,81)*W_|0,y=Math.round(hz+3+K.hash(i,82)*(H-hz-6));R(x,y,2,1,'#3a2a1e')}
 const k=low?.65:1;K.pool(W_/2,hz,120*k,(H-hz)*.5*k,'#fff0b0',.16,4)},
streets(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 K.bands(0,base,nt?['#0c0a14','#141018','#1e1418','#2a1a1a']:['#a85a3a','#c0703e','#d88a4a','#e0a060'],W_);
 [[-10,92,'#d8c8a8'],[90,84,'#b8b0a0'],[182,W_-170,'#a8a8a4']].forEach(([x,w,c],i)=>{const top=base-44,bc=nt?sh(c,-110):c;R(x,top,w,base-top,bc);
  for(let j=0;j<w/2;j+=2)R(x+j,top-j*.45,w-j*2,1,nt?'#2a2024':'#8a6a5a');
  R(x+w-36,base-20,30,20,nt?sh(c,-90):sh(c,-20));for(const wx of[x+10]){R(wx,top+10,16,12,'#2a2030');R(wx+1,top+11,14,10,nt?'#e6da8c':'#8aa4b4');if(nt)K.pool(wx+8,top+16,12,10,'#fff0b0',.3,2)}});
 K.bands(hz+1,H,nt?['#1e2a18','#22301a','#26341c']:['#5e8a34','#66923a','#6e9a40'],W_);
 for(let i=0;i<50;i++){const x=K.hash(i,91)*W_|0,y=Math.round(hz+3+K.hash(i,92)*(H-hz-6));R(x,y,1,2,nt?'#2a3a20':'#4e7a2a')}
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#ffcf80',.2,5)}}
};

const SZ=k=>{const A=B[k==='agent2'?'agent':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean or a spill isn't cut
// off; drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='agent2',base=ph2?'agent':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss on Lot 1, before the fight: its battle sprite at a little over a townsperson's height
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('agent',0,0),k=52/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=52;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:50,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
