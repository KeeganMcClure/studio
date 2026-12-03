// Black Lantern · cases/still-life-battle-art.js · Still Life's battle art (spec 028 part B, Dec 2, 2026).
// Made the way Dead Air's is (cases/dead-air-battle-art.js, DAB): big head-on battle sprites with the light rim, both
// damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only; it
// goes to the Asset Library's Still Life page. Exposes window.SLB.
//   SLB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: cutter, cutter2, cutter3 (the ice crew), oldman, oldwoman (the old guests), snowbear, fiddler, skater (the
//      green's roamers), guest, guest2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   SLB.size(key) -> [w, h]   SLB.portrait(ctx, open) draws THE GUEST's face   SLB.mapSprite(blink) -> {c, ax, ay}
//   SLB.backdrop(place, {w, h, light, low, feet}) -> 'green', 'workshop', 'millin', 'palacein'; any other place in
//      Saint-Aurèle gets the snowy street ('town')
window.SLB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',ICE='#cfe8f4',ICED='#8ab8d4',ICEDD='#5a88a8',PAL='#e6da8c',GLOW='#f4eebc',BRICK='#9a3a2a',PINE='#2e5a3e';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const hsh=(a,b,c=0)=>{let n=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,1442695041);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
// a pixel layer w × h in drawing coordinates; ox adds room either side (a wounded sprite leans and spills past its box)
function Ly(w,h,ox=0){const WW=w+2*ox,d=new Array(WW*h).fill(null);const L={w,h,d,W:WW,ox,
 g:(x,y)=>{x=Math.round(x)+ox;y=Math.round(y);return(x<0||y<0||x>=WW||y>=h)?null:d[y*WW+x]},
 p(x,y,c){x=Math.round(x)+ox;y=Math.round(y);if(x>=0&&y>=0&&x<WW&&y<h)d[y*WW+x]=c},
 r(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)L.p(x+i,y+j,c)},
 e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)L.p(x,y,c)}},
 line(x0,y0,x1,y1,c,w=1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);L.r(x,y,w,w,c)}},
 tex(from,to,m=7){for(let y=0;y<h;y++)for(let x=-ox;x<w+ox;x++)if(L.g(x,y)===from&&(x*3+y*5)%m===0)L.p(x,y,to)}};return L}
function finish(L){const w=L.W,{h,d}=L,o=d.slice(),G=(x,y)=>(x<0||y<0||x>=w||y>=h)?null:d[y*w+x];for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,v=d[i];
 if(v){if((x>0&&!G(x-1,y))||(y>0&&!G(x,y-1)))o[i]=sh(v,30)}
 else if(G(x-1,y)||G(x+1,y)||G(x,y-1)||G(x,y+1))o[i]=OL}return o}
function blit(c,L,ox=0,oy=0){const o=finish(L),w=L.W;for(let i=0;i<o.length;i++)if(o[i]){c.fillStyle=o[i];c.fillRect(ox+i%w,oy+(i/w|0),1,1)}}
function eye(L,x,y,ir){L.r(x,y,4,4,W);L.r(x+1,y+1,2,3,ir);L.p(x+1,y+2,D);L.p(x+2,y+1,'#ffffff');L.r(x,y-1,4,1,D)}
// ice: anything drawn in ICE gets glints and cracks of light, the shadow side bluer; a carved eye is a dull hollow
function iceUp(L,sd){for(let y=0;y<L.h;y++)for(let x=-L.ox;x<L.w+L.ox;x++){const v=L.g(x,y);if(v!==ICE)continue;const k=hsh(x,y,sd);
 if(k<.04)L.p(x,y,'#ffffff');else if(k<.09)L.p(x,y,'#e8f6fc');else if(x>L.w*.62&&k<.5)L.p(x,y,ICED)}}
function iceEye(L,x,y){L.r(x,y,3,3,ICEDD);L.p(x+1,y+1,'#3a5a78');L.p(x,y,'#ffffff')}

// ================= THE ENEMIES =================
// Lucien's crew: three ice cutters in canvas coats and wool, each with a tool of the trade. The one wrong detail: frost
// on every one of them, in their eyebrows and on their knuckles, as if they'd been standing in the cold too long.
const CREW={cutter:{sk:'#e0a882',coat:'#8a6a3a',pants:'#3b4a6b',hat:'#c8302e',prop:'pike'},
 cutter2:{sk:'#c98a62',coat:'#4a5a3a',pants:'#4a4038',hat:'#2e4a6a',prop:'tongs'},
 cutter3:{sk:'#e6c0a0',coat:'#3a3a54',pants:'#2a2a34',hat:'#e8e0c8',prop:'pick',short:1}};
function cutter(o){return{w:46,h:o.short?68:72,f(L,f){const sk=o.sk,j=o.coat,jd=sh(j,-30),pn=o.pants,y0=o.short?-4:0;
 L.r(12,64+y0,9,7,'#3a2a1e');L.r(24,64+y0,9,7,'#3a2a1e');L.r(11,69+y0,11,2,'#2a1a10');L.r(23,69+y0,11,2,'#2a1a10');
 L.r(13,44+y0,8,21,pn);L.r(24,44+y0,8,21,sh(pn,-22));
 L.r(9,20+y0,28,26,j);L.r(31,20+y0,6,26,jd);L.r(22,22+y0,2,22,jd);L.tex(j,sh(j,-14),6);for(const yy of[28,36])L.r(18,yy+y0,4,3,sh(j,-40));
 // arms and the tool
 L.r(3,22+f+y0,7,18,j);L.r(3,39+f+y0,7,5,sk);L.r(36,21-f+y0,7,18,jd);L.r(36,38-f+y0,7,5,sk);L.p(4,42+f+y0,'#ffffff');L.p(38,41-f+y0,'#ffffff');
 if(o.prop==='pike'){L.line(39,44-f+y0,42,0-f+y0,'#7a5a3a',2);L.line(42,2-f+y0,46,-2-f+y0,'#8a8e98',1);L.r(41,0-f+y0,3,3,'#a8b0b8')}
 if(o.prop==='tongs'){L.line(5,42+f+y0,0,58+f+y0,'#5a5e68',2);L.line(8,42+f+y0,12,58+f+y0,'#5a5e68',2);L.line(0,58+f+y0,4,60+f+y0,'#8a8e98');L.line(12,58+f+y0,8,60+f+y0,'#8a8e98')}
 if(o.prop==='pick'){L.line(38,42-f+y0,44,26-f+y0,'#6a4a32',2);L.line(43,27-f+y0,46,20-f+y0,'#a8b0b8')}
 // the head: wind-red cheeks, frost in the brows, a wool tuque
 L.r(19,15+y0,8,6,sh(sk,-25));L.e(23,10+y0,8,9,sh(sk,-28));L.e(22,9+y0,7,8,sk);L.r(16,12+y0,3,2,'#e07a6a');L.r(26,12+y0,3,2,'#e07a6a');
 eye(L,17,8+y0,'#4a6a8a');eye(L,24,8+y0,'#4a6a8a');L.r(16,6+y0,6,1,'#e8f4fc');L.r(24,6+y0,6,1,'#e8f4fc');L.r(19,15+y0,7,1,MR);
 L.e(22,2+y0,9,5,o.hat);L.r(13,4+y0,19,3,sh(o.hat,-30));L.e(22,-3+y0,3,3,'#f4efe6')}}}
// the old guests: a couple in 1951 dance clothes, clear ice all the way through, holding one hand up for the other
function oldGuest(w){return{w:46,h:76,f(L,f){const b=w?ICE:ICE,d=ICED;
 if(w){for(let y=34;y<74;y++){const ww=12+(y-34)*.42;L.r(23-ww/2+(f&&y>60?1:0),y,ww,1,y%6?b:d)}L.r(15,20,16,16,b);L.e(23,26,9,5,b)}  // a full skirt, a fitted top
 else{L.r(14,44,8,30,b);L.r(24,44,8,30,d);L.r(11,20,24,26,b);L.r(21,20,4,20,'#e8f6fc');L.r(20,22,6,3,d)}   // a suit and a bow tie
 L.r(3,22-f,8,18,b);L.r(3,10-f,6,12,b);L.r(35,24+f,8,18,d);   // one hand raised for a partner who isn't there
 L.r(19,14,8,6,d);L.e(23,9,8,9,b);iceEye(L,18,7);iceEye(L,25,7);L.r(20,14,6,1,ICEDD);
 if(w){L.e(23,2,10,5,b);L.r(13,2,4,10,b);L.r(29,2,4,10,b)}else{L.r(15,0,16,4,d);L.r(14,3,18,2,b)}
 // inside the ice: a dark shape you don't want to look at, and frost-white at the edges
 L.e(23,34,5,10,'#a8c8dc');L.e(23,10,3,4,'#a8c8dc');iceUp(L,w?11:12)}}}
// a figure off the palace steps, walking: the fiddler and the skater, bigger than they were, still clear ice
const fiddler={w:46,h:74,f(L,f){const b=ICE,d=ICED;L.r(14,46,7,26,b);L.r(24,46,7,26,d);L.r(11,20,24,28,b);L.r(30,20,5,28,d);
 L.r(32,18-f,12,4,b);L.r(40,8-f,4,12,b);L.r(30,10-f,12,6,d);L.line(2,8+f,20,24+f,'#ffffff');L.r(3,22+f,8,14,b);   // the fiddle under the chin, the bow
 L.r(19,14,8,7,d);L.e(23,9,8,9,b);iceEye(L,18,7);iceEye(L,25,7);L.r(20,14,6,1,ICEDD);L.r(15,0,16,4,d);iceUp(L,13)}};
const skater={w:50,h:70,f(L,f){const b=ICE,d=ICED;L.r(14,40,6,26,b);L.line(24,42,40,56-f,b,6);L.r(10,66,14,2,'#ffffff');L.r(36,58-f,12,2,'#ffffff');   // one leg out behind
 L.r(11,18,22,24,b);L.r(28,18,5,24,d);L.line(12,22,0,30+f,b,5);L.line(32,20,48,16-f,d,5);L.r(14,10,18,6,'#e8f6fc');   // arms out, a long scarf
 L.r(18,13,8,6,d);L.e(22,8,8,8,b);iceEye(L,17,6);iceEye(L,24,6);iceUp(L,14)}};
// the snow bear: the 1st-prize sculpture off its spot, on its hind legs, packed snow on chicken wire showing through
const snowbear={w:62,h:84,f(L,f){const s='#eef2f6',d='#b8c8d8';L.e(31,58,22,24,s);L.e(38,58,14,22,d);L.e(31,58,20,22,s);L.r(16,74,12,10,s);L.r(34,74,12,10,d);
 L.e(31,24,14,13,s);L.e(20,13,5,5,s);L.e(42,13,5,5,d);L.e(31,30,7,5,'#dde6ee');L.r(29,27,4,3,'#3a3a44');L.p(25,22,'#2a2a30');L.p(36,22,'#2a2a30');
 L.e(8,40-f,7,14,s);L.e(54,40+f,7,14,d);for(let i=0;i<4;i++){L.r(3+i*2,52-f,1,3,'#8a8e98');L.r(52+i*2,52+f,1,3,'#8a8e98')}
 for(let i=0;i<5;i++)L.line(18+i*6,46,22+i*6,70,'#9aa4b0');   // chicken wire under the snow
 L.r(4,46-f,8,4,'#2a5ac8');L.r(7,50-f,2,6,'#2a5ac8');L.tex(s,'#ffffff',13)}};
// the boss: the Guest. Taller than the stage lights, robed in ice cut so fine it hangs like cloth, a smooth pale oval
// for a face and long patient hands. Phase 2: it has lifted the face away in one hand, and the same face is under it.
const guest={w:88,h:128,f(L,f,ph2){const b=ICE,d=ICED,t=f?1:0,face=PAL,fd=sh(PAL,-40);
 // the robe: a long bell, pleats as darker stripes, frost at the hem
 for(let y=40;y<126;y++){const ww=26+(y-40)*.5;for(let x=Math.round(44-ww/2);x<44+ww/2;x++)L.p(x,y,((x+Math.round(y*.08))%7<2)?d:b)}
 for(let x=10;x<80;x+=3)L.r(x,122+(x%2),2,4,'#ffffff');
 L.r(28,28,32,16,b);L.e(44,34,18,8,b);L.r(40,30,8,8,'#e8f6fc');   // shoulders, a high collar
 // the hands: long, open, one held out to you
 L.line(28,36,12,70+t,b,6);L.r(6,70+t,10,10,b);for(let i=0;i<4;i++)L.r(6+i*3,80+t,2,6,b);
 L.line(60,36,76,56-t,d,6);L.r(74,52-t,10,8,d);for(let i=0;i<4;i++)L.r(74+i*3,47-t,2,6,d);
 // the face: smooth, pallid, a slight shine, no features at all
 if(!ph2){L.e(44,16,11,14,face);L.e(41,12,5,6,sh(PAL,20));L.r(36,28,16,2,fd)}
 else{L.e(44,16,11,14,face);L.e(41,12,5,6,sh(PAL,20));L.r(36,28,16,2,fd);   // the same face under the face
  L.e(82,62-t,8,10,face);L.e(80,59-t,3,4,sh(PAL,20));   // the lifted one in its hand
  for(let i=0;i<6;i++)L.r(14+i*12,44+((i*5)%9),3,3,'#ffffff')}   // shards in the air
 L.e(44,4,13,5,b);L.r(31,4,4,20,b);L.r(53,4,4,20,d);   // a hood of ice
 iceUp(L,15)}};
const B={cutter:cutter(CREW.cutter),cutter2:cutter(CREW.cutter2),cutter3:cutter(CREW.cutter3),oldman:oldGuest(0),oldwoman:oldGuest(1),fiddler,skater,snowbear,guest};

// ================= WOUNDED ENEMIES (Art, Townsfolk and monsters, Wounded enemies) =================
// Two steps: at half HP and at a quarter. The crew are people and bleed. Everything made of ice cracks, then a piece
// falls away and it leans; the snow bear slumps and the chicken wire shows. The Guest's robe shatters at the hem and
// one arm is gone.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 // a crack through ice: a jagged dark line with a bright edge
 crack(L,x,y,len,sd){let cx=x;for(let j=0;j<len;j++){cx+=Math.round((hsh(j,sd,7)-.5)*3);if(L.g(cx,y+j)){L.p(cx,y+j,ICEDD);if(L.g(cx+1,y+j))L.p(cx+1,y+j,'#ffffff')}}},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)},
 // slush at the feet: a melt puddle
 slush(L,cx,rx){const y=L.h-1;L.e(cx,y,rx,2,'#a8c0d0');L.e(cx-2,y,rx*.6,1,'#d8e8f0')}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,25,33,4,4,3);Wk.drip(L,24,36,7);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,25,33,6,6,3);Wk.drip(L,22,38,9);Wk.drip(L,28,38,12);Wk.stain(L,21,14,3,2,2);Wk.lean(L,-3,8,40)}};
const iceHurt=(L,s,cx,h,sd)=>{Wk.crack(L,cx-4,4,h*.5,sd);if(s>1){Wk.crack(L,cx+6,h*.3,h*.5,sd+3);Wk.bite(L,cx+12,h*.35,6,8,sd);Wk.bite(L,cx-14,h*.15,4,5,sd+1);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5);Wk.slush(L,cx,s>1?16:10)};
const WOUND={cutter:person,cutter2:person,cutter3:person,
 oldman:(L,s)=>iceHurt(L,s,23,76,2),oldwoman:(L,s)=>iceHurt(L,s,23,76,5),fiddler:(L,s)=>iceHurt(L,s,23,74,8),skater:(L,s)=>iceHurt(L,s,22,70,9),
 snowbear(L,s){Wk.bite(L,46,30,s>1?9:5,s>1?8:5,2);if(s>1){Wk.bite(L,10,40,8,12,3);Wk.lean(L,4,6,60);for(let i=0;i<4;i++)L.line(40+i*4,26,44+i*4,40,'#8a8e98')}else Wk.lean(L,2,6,40);Wk.slush(L,31,s>1?26:16)},
 guest(L,s,f,ph2){Wk.crack(L,40,6,60,3);Wk.crack(L,52,40,70,6);if(s>1){Wk.cut(L,60,30,30,40);Wk.bite(L,44,122,30,8,2);Wk.crack(L,34,20,90,9);Wk.lean(L,4,10,80)}else Wk.lean(L,2,10,50);Wk.slush(L,44,s>1?34:22)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// A smooth pallid oval in a hood of ice. Open: a thin dark line opens across it where a mouth would be, and that's all.
function portraitLayer(open){const L=Ly(64,64);
 L.e(32,62,30,14,ICED);L.e(30,60,26,12,ICE);L.e(32,30,20,26,ICE);L.e(32,32,15,20,ICED);
 L.e(32,32,13,18,PAL);L.e(28,26,5,7,sh(PAL,22));L.r(22,48,20,2,sh(PAL,-40));
 if(open){L.r(24,38,16,2,'#2a2030');L.r(26,40,12,1,'#4a3a40')}
 for(let i=0;i<14;i++){const x=(hsh(i,2,5)*60)|0,y=(hsh(i,3,5)*60)|0;if(L.g(x,y)===ICE)L.p(x,y,'#ffffff')}
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#3a4250');g.addColorStop(1,'#0e1018');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(244,238,188,.14)';x.fillRect(0,0,64,10);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the green ('green': the palace far off, lit pale at night, torches, the snow underfoot), the
// workshop ('workshop': saws on pegs, block ice, the woodstove), the mill floor ('millin': brick, high windows, the vat),
// the palace hall ('palacein': ice walls lit from inside, the benches of carved people, the stage) and the snowy street
// ('town', for anywhere else). Low SAN shrinks the lights; battle.js lays the sour over it.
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
function sky(K,W_,base,nt){if(nt){K.bands(0,base,['#060a18','#0a1024','#10182e','#182238','#222c40'],W_);for(let i=0;i<40;i++){const x=K.hash(i,3)*W_|0,y=K.hash(i,4)*(base*.7)|0;K.R(x,y,1,1,i%4?'#3a4a6a':'#d8e0f0')}}
 else K.bands(0,base,['#8fb0cc','#a4c0d8','#b8cede','#c8dcec','#d8e6f0'],W_)}
function pinesRow(K,W_,base,nt){for(let x=-6;x<W_;x+=14){const h=26+((x*7)%13);for(let k=0;k<h;k++){const w=Math.round(k*.35)+1;K.R(x+7-w,base-h+k,w*2,1,nt?'#0e1a16':PINE)}for(let k=2;k<h;k+=6)K.R(x+7-Math.round(k*.35),base-h+k,Math.round(k*.35)*2,1,nt?'#4a5a6a':'#eef4f8')}}
function snowGround(K,W_,H,hz,nt){K.R(0,hz-1,W_,2,nt?'#3a4458':'#c8d4e0');K.bands(hz+1,H,nt?['#2a3246','#2e374c','#323c52']:['#dfe6ee','#e6ecf2','#edf1f6'],W_);
 for(let i=0;i<40;i++){const x=K.hash(i,21)*W_|0,y=Math.round(hz+3+K.hash(i,22)*(H-hz-6));K.R(x,y,3,1,nt?'#3c4660':'#c8d2de')}}
const BDRAW={
green(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;sky(K,W_,base,nt);pinesRow(K,W_,base,nt);
 // the ice palace far off: towers and a keep in pale block ice, lit from inside at night
 const cx=W_/2,pw=Math.min(150,W_*.62),top=Math.max(4,base-60),ic=nt?'#d8d0a0':'#cfe4f0',id=nt?'#a89c68':'#9ac0d8';
 R(cx-pw/2,top+20,pw,base-top-20,ic);for(let y=top+22;y<base;y+=5)for(let x=cx-pw/2+((y/5)%2?0:5);x<cx+pw/2;x+=10)R(x,y,1,4,id);
 for(const tx of[cx-pw/2,cx+pw/2-18,cx-12]){R(tx,top+(tx===cx-12?0:8),tx===cx-12?24:18,base-top,ic);for(let k=0;k<4;k++)R(tx+k*6,top-3+(tx===cx-12?0:8),4,3,ic)}
 R(cx-7,base-22,14,22,nt?GLOW:'#2e4864');if(nt)K.pool(cx,base-20,low?40:60,low?20:30,PAL,.5,4);
 // torches either side
 for(const tx of[W_*.15,W_*.85]){R(tx,hz-30,2,30,'#5a3a24');R(tx-2,hz-36,6,6,nt?'#ffb040':'#c8a060');if(nt)K.pool(tx+1,hz-33,low?10:16,low?10:16,'#ffb040',.5,3)}
 snowGround(K,W_,H,hz,nt);if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,PAL,.2,5)}},
workshop(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#5a4230');for(let x=0;x<W_;x+=9)R(x,0,1,hz,'#4a3424');
 // saws on pegs, chisels in a rack, a window full of snow
 for(let i=0;i<3;i++){const x=10+i*20;R(x+4,8,3,4,'#6a4a32');R(x+2,12,8,Math.min(40,hz-20),'#a8b0b8');for(let k=0;k<36;k+=3)R(x+1,13+k,1,2,'#6a7078')}
 R(W_*.4,14,50,3,'#6a4a32');for(let i=0;i<9;i++){R(W_*.4+3+i*5,4,2,10,'#8a5a3a');R(W_*.4+3+i*5,17,2,8,'#b8c0c8')}
 const wx=W_*.75;R(wx,8,40,30,'#2a2030');R(wx+2,10,36,26,'#c8dcec');R(wx+2,10,36,4,'#ffffff');R(wx+19,10,2,26,'#2a2030');
 // block ice stacked along the wall, the woodstove glowing
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)R(6+i*16+(j%2)*8,hz-14-j*10,15,9,['#9ab8cc','#b8d0e0','#a8c4d8'][(i+j)%3]);
 R(W_-46,hz-30,26,30,'#2a2a30');R(W_-42,hz-20,18,10,'#ff9a3c');K.pool(W_-33,hz-15,low?18:26,low?12:18,'#ff9a3c',.45,3);R(W_-38,0,6,hz-30,'#3a3a40');
 K.bands(hz+1,H,['#6a6a70','#707076','#76767c'],W_);for(let i=0;i<30;i++){const x=K.hash(i,31)*W_|0,y=Math.round(hz+3+K.hash(i,32)*(H-hz-6));R(x,y,4,1,'#8aa4b8')}
 const k=low?.65:1;K.pool(W_/2,-6,W_*.5*k,hz*.8*k,'#fff2c8',.16,4)},
millin(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,BRICK);for(let y=0;y<hz;y+=4)for(let x=(y/4)%2?0:6;x<W_;x+=12)R(x,y,11,3,(x+y)%3?sh(BRICK,-14):sh(BRICK,8));
 for(const x of[W_*.12,W_*.42,W_*.72]){R(x,6,26,30,'#1a1820');R(x+2,8,22,26,'#5a6a7a');R(x+12,8,2,26,'#1a1820');R(x+2,20,22,2,'#1a1820');K.pool(x+13,40,20,40,'#c8d4e4',.12,3)}
 // the pulp vat: an iron lip, grey still water inside, too still
 R(W_*.55,hz-26,70,26,'#3a3a44');R(W_*.55+3,hz-26,64,6,'#7a8a96');R(W_*.55+3,hz-22,64,3,'#a8b4bc');
 R(W_*.1,hz-18,40,18,'#4a4a54');for(let x=W_*.1;x<W_*.1+40;x+=8)R(x,hz-18,3,18,'#2a2a30');
 K.bands(hz+1,H,['#4a4846','#504e4c','#565452'],W_);for(let i=0;i<30;i++){const x=K.hash(i,41)*W_|0,y=Math.round(hz+3+K.hash(i,42)*(H-hz-6));R(x,y,3,1,'#6a7a86')}
 const k=low?.65:1;K.pool(W_*.5,hz*.4,W_*.6*k,hz*.7*k,'#c8d4e4',.1,4)},
palacein(K,W_,H,hz,o){const R=K.R,low=o.low;
 // ice walls lit from inside: courses of block, every one glowing pale
 R(0,0,W_,hz,'#b8ac70');for(let y=0;y<hz;y+=8)for(let x=(y/8)%2?0:8;x<W_;x+=16){R(x,y,15,7,['#e6da8c','#d8cc80','#f0e6a8'][((x+y)/8|0)%3]);R(x,y,15,1,'#fffbe0')}
 K.pool(W_/2,hz*.4,W_*.6,hz*.6,GLOW,low?.25:.4,4);
 // the stage at the back and a row of carved people seated on a bench, facing it, backs to us
 R(W_*.2,hz-22,W_*.6,10,'#d8e8f0');R(W_*.2,hz-22,W_*.6,2,'#ffffff');
 for(let i=0;i<9;i++){const x=W_*.08+i*(W_*.1);R(x,hz-14,14,14,ICE);K.ell(x+7,hz-18,5,5,ICE);R(x+11,hz-14,3,14,ICED)}
 R(0,hz-4,W_,4,'#9ab8cc');
 K.bands(hz+1,H,['#a8c4d4','#b4ccda','#c0d6e2'],W_);for(let i=0;i<40;i++){const x=K.hash(i,51)*W_|0,y=Math.round(hz+3+K.hash(i,52)*(H-hz-6));R(x,y,2,1,'#ffffff')}
 const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.6*k,PAL,.18,5)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;sky(K,W_,base,nt);
 // clapboard houses with snowy roofs and lit windows, pines between
 pinesRow(K,W_,base,nt);
 [[-10,90,'#c8d8e0'],[96,84,'#e8dcc0'],[190,W_-180,'#a8402e']].forEach(([x,w,c])=>{const top=base-44,bc=nt?sh(c,-90):c;R(x,top,w,base-top,bc);for(let y=top+3;y<base;y+=3)R(x,y,w,1,sh(bc,-14));
  for(let k=0;k<14;k++)R(x-4+k,top-k,w+8-k*2,1,nt?'#c8d0dc':'#ffffff');
  for(const wx of[x+12,x+w-28]){R(wx,top+12,14,14,'#2a2030');R(wx+1,top+13,12,12,nt?'#e7c65a':'#7a9ab8');if(nt)K.pool(wx+7,top+19,12,10,'#ffcf80',.35,2)}});
 snowGround(K,W_,H,hz,nt);if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#ffcf80',.2,5)}}
};

const SZ=k=>{const A=B[k==='guest2'?'guest':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean or a spill isn't cut
// off; drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='guest2',base=ph2?'guest':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss on the palace hall's map, before the fight: its battle sprite at a little over a townsperson's height
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('guest',0,0),k=46/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=46;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:44,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
