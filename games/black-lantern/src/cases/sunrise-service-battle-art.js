// Black Lantern · cases/sunrise-service-battle-art.js · Sunrise Service's battle art (spec 029 part B, Dec 3, 2026).
// Made the way Still Life's is (cases/still-life-battle-art.js, SLB): big head-on battle sprites with the light rim, both
// damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only; it
// goes to the Asset Library's Sunrise Service page. Exposes window.SSB.
//   SSB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: wade, ronnie, jimmy (Wade Bell's men), usher, usher2, pewusher (the ushers), headusher, widow, precentor,
//      precentor2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   SSB.size(key) -> [w, h]   SSB.portrait(ctx, open) draws THE PRECENTOR's face   SSB.mapSprite(blink) -> {c, ax, ay}
//   SSB.backdrop(place, {w, h, light, low, feet}) -> 'church' (the vestibule, sanctuary, fellowship hall and kitchen),
//      'otherchurch' (the other church and the room behind its vestry door), 'oldridge'; anywhere else in Bellwether gets
//      the ridge road in spring ('town')
window.SSB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',PAL='#e6da8c',GLOW='#f4eebc',COAT='#1c1a22',COATD='#0e0c14',ASH='#8a8478',BOARD='#8a8478',BOARDD='#6a645a';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
const hsh=(a,b,c=0)=>{let n=Math.imul(a|0,374761393)+Math.imul(b|0,668265263)+Math.imul(c|0,1442695041);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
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
// an usher's eye: a pale, even, unblinking dot in a sunken socket
function deadEye(L,x,y){L.r(x,y,4,3,'#3a3430');L.r(x+1,y+1,2,1,PAL)}

// ================= THE ENEMIES =================
// Wade Bell's men: work clothes and church shoes, the Saturday before Easter. The one wrong detail is that they're in a
// church vestibule at all, and they know it.
const MEN={wade:{sk:'#e0a882',shirt:'#5a7a9a',pants:'#3b4a6b',cap:'#2e5a3e',big:1,prop:'fists'},
 ronnie:{sk:'#c98a62',shirt:'#8a3a2e',pants:'#4a4038',cap:'#c89a4a',prop:'none'},
 jimmy:{sk:'#e6c0a0',shirt:'#e8e0c8',pants:'#2a2a34',cap:null,short:1,prop:'none'}};
function man(o){return{w:46,h:o.short?68:72,f(L,f){const sk=o.sk,j=o.shirt,jd=sh(j,-30),pn=o.pants,y0=o.short?-4:0;
 L.r(12,66+y0,9,5,'#1a1410');L.r(24,66+y0,9,5,'#1a1410');L.r(12,66+y0,9,1,'#4a3a30');L.r(24,66+y0,9,1,'#4a3a30');   // church shoes, shined
 L.r(13,44+y0,8,22,pn);L.r(24,44+y0,8,22,sh(pn,-22));L.r(12,43+y0,21,2,'#3a2a1e');L.r(21,43+y0,3,2,'#c8a040');   // belt and buckle
 L.r(o.big?8:10,20+y0,o.big?30:26,24,j);L.r(31,20+y0,o.big?7:5,24,jd);for(let y=22;y<42;y+=4)L.r(22,y+y0,1,1,'#f4efe6');L.r(17,20+y0,12,3,sh(j,18));   // shirt, collar
 L.r(3,22+f+y0,7,16,j);L.r(3,37+f+y0,7,6,sk);L.r(36,21-f+y0,7,16,jd);L.r(36,36-f+y0,7,6,sk);
 if(o.prop==='fists'){L.r(2,40+f+y0,9,6,sk);L.r(35,39-f+y0,9,6,sh(sk,-12))}
 L.r(19,15+y0,8,6,sh(sk,-25));L.e(23,10+y0,8,9,sh(sk,-28));L.e(22,9+y0,7,8,sk);eye(L,17,8+y0,'#4a5a3a');eye(L,24,8+y0,'#4a5a3a');L.r(19,15+y0,7,1,MR);
 L.r(16,6+y0,6,1,'#3a2a1e');L.r(24,6+y0,6,1,'#3a2a1e');
 if(o.cap){L.e(22,2+y0,9,4,o.cap);L.r(13,4+y0,19,2,sh(o.cap,-30));L.r(24,5+y0,12,2,sh(o.cap,-20))}else{L.e(22,1+y0,8,4,'#8a5a32');L.r(15,1+y0,3,5,'#8a5a32')}}}}
// the ushers of 1911: tall men in black frock coats, white gloves gone yellow, long-handled collection plates. Their faces
// are grey and even, like a photograph left in a drawer, and their eyes don't blink. Ash comes off them when they move.
function usher(o){return{w:48,h:o.tall?84:78,f(L,f){const y0=o.tall?0:-6,sk='#a8a094',gl=o.tall?'#d8c87a':'#e6dcae',plate='#a88a3a';
 L.r(13,72+y0,8,6,'#0a0a0e');L.r(25,72+y0,8,6,'#0a0a0e');L.r(14,50+y0,7,23,'#18161c');L.r(25,50+y0,7,23,'#121016');
 // the frock coat: long tails, a row of buttons, a high white collar
 for(let y=22;y<70;y++){const ww=24+Math.max(0,(y-46)*.3);L.r(23-ww/2,y+y0,ww,1,y%9?COAT:COATD)}L.r(29,22+y0,6,46,COATD);
 for(let y=26;y<46;y+=5)L.r(22,y+y0,2,2,'#3a3a44');L.r(18,18+y0,10,4,'#e8e0c8');L.r(22,21+y0,2,3,'#1a1a1a');
 // one arm holds the plate out on its long handle
 L.r(5,24+f+y0,7,18,COAT);L.r(5,41+f+y0,6,4,gl);L.line(8,44+f+y0,2,4+f+y0,'#5a3a24',2);L.e(4,2+f+y0,7,3,plate);L.e(4,1+f+y0,5,2,'#d8b85a');L.r(1,1+f+y0,6,1,'#3a1a1a');
 L.r(35,24-f+y0,7,22,COATD);L.r(35,45-f+y0,6,4,gl);
 L.r(19,13+y0,8,6,sh(sk,-25));L.e(23,8+y0,8,9,sh(sk,-20));L.e(22,7+y0,7,8,sk);deadEye(L,17,6+y0);deadEye(L,24,6+y0);L.r(19,13+y0,7,1,'#5a544c');
 L.e(22,0+y0,8,3,'#3a3430');
 if(o.tall){L.r(15,-1+y0,15,2,'#0e0c14');L.r(17,-12+y0,11,11,'#18161c');L.r(17,-3+y0,11,1,'#3a3a44')}  // the head usher's tall hat
 for(let i=0;i<8;i++){const x=(hsh(i,o.tall?3:4,f)*44)|0,y=(hsh(i,7,f)*(o.tall?80:72))|0;if(!L.g(x,y+y0))L.p(x,y+y0,'#5a5650')}   // ash in the air
 L.tex(COAT,'#24222a',9)}}}
// the widow: mourning black to the floor, a veil, a hymnal held to her chest with both hands
const widow={w:44,h:76,f(L,f){const b='#16141a',bd='#0c0a10',sk='#b0a89a';
 for(let y=22;y<76;y++){const ww=16+(y-22)*.42;L.r(22-ww/2+(f&&y>64?1:0),y,ww,1,y%7?b:bd)}L.r(14,20,16,10,b);
 L.r(14,26,16,14,'#3a2a1e');L.r(15,27,14,12,'#5a3a24');L.r(21,27,2,12,'#c8a040');   // the hymnal
 L.r(10,28,6,10,b);L.r(28,28,6,10,bd);L.r(12,36,5,4,'#e6dcae');L.r(27,36,5,4,'#e6dcae');
 L.r(18,14,8,6,sh(sk,-25));L.e(22,9,7,8,sk);deadEye(L,17,7);deadEye(L,23,7);
 for(let y=-2;y<22;y++)for(let x=11;x<34;x++){const a=(x-22)/11,c=(y-8)/12;if(a*a+c*c<=1&&(x+y)%2===0&&L.g(x,y)!=='#5a3a24')L.p(x,y,'#2a2830')}   // the veil
 L.e(22,-1,9,4,b);L.r(12,0,20,2,bd);if(f)L.r(20,16,4,1,'#3a3430')}};
// the boss: the Precentor. A singing master in a black frock coat, taller than the doors, a tuning fork in one long
// hand and the other beating time. A kind, very tired face, spectacles, white hair. Phase 2: the coat hangs open and
// inside, in the dark, rows of small faces like pews, all singing.
const precentor={w:84,h:128,f(L,f,ph2){const t=f?1:0,sk='#d8ccb4',skd='#b0a48c',hair='#e8e4dc';
 L.r(30,118,10,8,'#0a0a0e');L.r(46,118,10,8,'#0a0a0e');L.r(31,86,9,34,'#16141a');L.r(46,86,9,34,'#100e14');
 for(let y=34;y<120;y++){const ww=30+Math.max(0,(y-70)*.55);for(let x=Math.round(43-ww/2);x<43+ww/2;x++)L.p(x,y,((x+Math.round(y*.1))%9<1)?COATD:COAT)}
 if(ph2){// the coat open: rows of small pale faces in the dark, each with a round singing mouth
  L.r(30,42,26,64,'#06060a');for(let r=0;r<6;r++)for(let i=0;i<4;i++){const x=32+i*6+(r%2?3:0),y=46+r*10;if(x>52)continue;L.e(x,y,2,2.5,'#c8c0a8');L.p(x,y+1,'#1a1418');L.p(x-1,y-1,'#3a3430');L.p(x+1,y-1,'#3a3430')}
  L.r(26,40,5,70,COATD);L.r(55,40,5,70,COATD)}
 else{for(let y=40;y<80;y+=6)L.r(42,y,2,2,'#3a3a44')}
 L.r(32,30,22,8,COAT);L.r(36,28,14,4,'#e8e0c8');L.r(41,31,4,4,'#1a1a1a');   // shoulders, the white stock
 // the left hand beats time; the right holds up the tuning fork
 L.line(32,36,14,58-t*3,COAT,6);L.r(9,56-t*3,9,7,sk);for(let i=0;i<4;i++)L.r(9+i*2,63-t*3,1,4,skd);
 L.line(54,36,70,22+t,COATD,6);L.r(68,16+t,8,8,sk);L.r(70,0+t,2,17,'#c8ccd4');L.r(74,0+t,2,17,'#c8ccd4');L.r(70,15+t,6,2,'#a8b0b8');L.r(72,17+t,2,6,'#a8b0b8');
 if(f){L.p(78,2,GLOW);L.p(80,6,GLOW);L.p(66,4,GLOW)}   // the fork rings
 // the face: long, lined, kind, tired; spectacles; white hair to the collar
 L.r(38,22,10,8,skd);L.e(43,14,10,13,skd);L.e(42,13,9,12,sk);L.r(37,24,10,1,'#8a6a5a');L.r(35,16,3,1,skd);L.r(47,16,3,1,skd);
 L.r(35,10,6,5,'#c8ccd4');L.r(44,10,6,5,'#c8ccd4');L.r(36,11,4,3,'#e8ecf0');L.r(45,11,4,3,'#e8ecf0');L.r(41,11,3,1,'#c8ccd4');
 L.r(37,12,2,2,'#3a3430');L.r(46,12,2,2,'#3a3430');L.r(35,8,6,1,hair);L.r(44,8,6,1,hair);
 L.e(42,3,11,5,hair);L.r(31,3,4,20,hair);L.r(50,3,4,20,sh(hair,-20));
 if(ph2){L.r(38,22,9,3,'#1a1418');L.r(39,23,7,1,'#3a2a2a')}   // singing too, now
 for(let i=0;i<10;i++){const x=(hsh(i,11,f)*82)|0,y=(hsh(i,12,f)*124)|0;if(!L.g(x,y))L.p(x,y,'#5a5650')}}};
const B={wade:man(MEN.wade),ronnie:man(MEN.ronnie),jimmy:man(MEN.jimmy),usher:usher({}),headusher:usher({tall:1}),widow,precentor};
const ALIAS={usher2:'usher',pewusher:'usher',precentor2:'precentor'};

// ================= WOUNDED ENEMIES (Art, Townsfolk and monsters, Wounded enemies) =================
// Two steps: at half HP and at a quarter. Wade's men are people: a bloody nose, then worse, and they lean away. The
// ushers and the widow are old ash and cloth: they char at the edges, then pieces fall away and they lean. The
// Precentor's coat burns at the hem and one arm goes; the time he beats starts to slip.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 // char: a burned edge, ember dots in it
 char(L,cx,cy,rx,ry,sd){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,hsh(x,y,sd)<.12?'#ff9a3c':'#2a1a14')})},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)},
 ash(L,cx,rx){const y=L.h-1;L.e(cx,y,rx,2,ASH);L.e(cx-2,y,rx*.6,1,'#b0a898')}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,23,14,2,2,3);Wk.drip(L,22,15,5);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,23,14,3,2,3);Wk.drip(L,22,16,10);Wk.stain(L,27,30,4,4,2);Wk.drip(L,27,34,8);Wk.lean(L,-3,8,40)}};
const burnt=(L,s,cx,h,sd)=>{Wk.char(L,cx+8,h*.6,5,6,sd);if(s>1){Wk.char(L,cx-8,h*.3,5,5,sd+2);Wk.bite(L,cx+10,h*.75,6,8,sd);Wk.bite(L,cx-12,h*.4,4,5,sd+1);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5);Wk.ash(L,cx,s>1?16:10)};
const WOUND={wade:person,ronnie:person,jimmy:person,
 usher:(L,s)=>burnt(L,s,23,78,2),headusher:(L,s)=>burnt(L,s,23,84,5),widow:(L,s)=>burnt(L,s,22,76,8),
 precentor(L,s){Wk.char(L,30,110,10,8,3);Wk.char(L,56,104,8,8,6);if(s>1){Wk.cut(L,4,50,22,24);Wk.bite(L,43,122,22,6,2);Wk.char(L,36,70,8,10,9);Wk.lean(L,4,10,80)}else Wk.lean(L,2,10,50);Wk.ash(L,43,s>1?30:20)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// A long, lined, kind face, white hair, spectacles that catch a pale light. Open: his mouth opens round, to give the line.
function portraitLayer(open){const L=Ly(64,64),sk='#d8ccb4',skd='#b0a48c',hair='#e8e4dc';
 L.e(32,64,30,14,COAT);L.r(24,52,16,8,'#e8e0c8');L.r(30,56,4,6,'#1a1a1a');
 L.e(32,30,19,24,hair);L.e(32,32,15,20,skd);L.e(31,31,14,19,sk);
 L.r(18,24,11,8,'#c8ccd4');L.r(35,24,11,8,'#c8ccd4');L.r(19,25,9,6,'#e8ecf0');L.r(36,25,9,6,'#e8ecf0');L.r(29,26,6,1,'#c8ccd4');
 L.r(22,27,3,3,'#3a3430');L.r(39,27,3,3,'#3a3430');L.r(20,21,8,1,hair);L.r(36,21,8,1,hair);
 L.r(30,32,3,8,skd);L.r(20,36,2,6,skd);L.r(42,36,2,6,skd);
 if(open){L.e(31,44,4,4,'#1a1418');L.e(31,45,2,2,'#3a2a2a')}else L.r(26,44,11,1,'#8a6a5a');
 L.r(21,18,4,1,skd);L.r(38,18,4,1,skd);
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#4a4632');g.addColorStop(1,'#0e0c10');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(230,218,140,.14)';x.fillRect(0,0,64,10);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: Little Zion inside ('church': white board walls, tall plain windows, a pew back, the hymn
// board), the other church ('otherchurch': the same room older, grey boards, oil lamps with a pale light, full benches
// with their backs to us), the old ridge ('oldridge': plank benches in the grass facing east, a congregation standing,
// the pale band over the hills) and the ridge road in spring ('town', for anywhere else). Low SAN shrinks the lights.
const BDC={};
const MAPOF={vestibule:'church',sanctuary:'church',fellowship:'church',churchkitchen:'church',otherchurch:'otherchurch',desertroom:'otherchurch',oldridge:'oldridge'};
function backdrop(place,o){const k=BDRAW[place]?place:MAPOF[place]||'town',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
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
function boards(K,W_,H,hz,c,cd){K.bands(hz+1,H,[c,sh(c,6),sh(c,12)],W_);for(let y=hz+4;y<H;y+=5)K.R(0,y,W_,1,cd);for(let i=0;i<30;i++){const x=K.hash(i,61)*W_|0,y=Math.round(hz+3+K.hash(i,62)*(H-hz-6));K.R(x,y,6,1,cd)}}
function pewBacks(K,W_,hz,c,cd,folk){for(let r=0;r<2;r++){const y=hz-12+r*8;K.R(0,y,W_*.44,6,r?c:cd);K.R(W_*.56,y,W_*.44,6,r?c:cd);
 if(folk)for(let x=6+r*5;x<W_;x+=16){if(Math.abs(x-W_/2)<W_*.07)continue;K.R(x,y-10,8,10,['#2a2230','#3a2a2a','#22262e'][(x/16|0)%3]);K.ell(x+4,y-13,4,4,'#3a3430')}}}
const BDRAW={
church(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low;
 R(0,0,W_,hz,nt?'#c8c0a8':'#ece6d8');for(let y=0;y<hz;y+=4)R(0,y,W_,1,nt?'#b0a890':'#d8d2c4');
 // tall plain windows: hills and redbuds by day, dark at night
 for(const x of[W_*.1,W_*.38,W_*.66]){R(x,6,22,hz-22,'#5a4a3a');R(x+2,8,18,hz-26,nt?'#1a2238':'#a4c4dc');if(!nt){R(x+2,hz-26,18,6,'#5a8a4a');R(x+4,hz-30,4,4,'#e58fc0')}R(x+10,8,2,hz-26,'#5a4a3a')}
 R(W_*.86,8,18,24,'#5a4030');for(let i=0;i<3;i++)R(W_*.86+3,12+i*7,12,5,'#f4efe6');   // the hymn board
 pewBacks(K,W_,hz,'#7a5a3a','#6a4a2e',false);R(0,hz-2,W_,2,'#5a4030');
 boards(K,W_,H,hz,'#9a7a52','#8a6a44');R(W_*.44,hz+1,W_*.12,H-hz,'#8a2a2e');   // the red runner down the aisle
 const k=low?.65:1;K.pool(W_/2,-6,W_*.5*k,hz*.8*k,nt?'#ffd08a':'#fff8e0',.2,4)},
otherchurch(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,BOARD);for(let x=0;x<W_;x+=7)R(x,0,1,hz,BOARDD);
 for(const x of[W_*.12,W_*.42,W_*.72]){R(x,6,22,hz-22,'#4a443c');R(x+2,8,18,hz-26,'#0a0a10');R(x+10,8,2,hz-26,'#4a443c')}
 // oil lamps between the windows, their light pale and too even
 for(const x of[W_*.3,W_*.6,W_*.9]){R(x,18,4,8,'#3a3430');R(x-1,12,6,7,GLOW);K.pool(x+2,16,low?14:22,low?12:18,PAL,.45,3)}
 pewBacks(K,W_,hz,'#6a645a','#5a544a',true);R(0,hz-2,W_,2,'#4a443c');
 boards(K,W_,H,hz,'#7a7468','#6a645a');
 const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.6*k,PAL,.2,5)},
oldridge(K,W_,H,hz,o){const R=K.R,low=o.low,base=hz-4;
 // the sky before a sunrise that is the wrong color: dark above, a pale band coming up over the hills
 K.bands(0,base,['#0a0c18','#141426','#2a2a34','#5a5640','#a89c68','#e6da8c'],W_);
 for(let i=0;i<20;i++){const x=K.hash(i,71)*W_|0,y=K.hash(i,72)*(base*.4)|0;R(x,y,1,1,'#5a5a6a')}
 for(let x=0;x<W_;x++){const h=8+Math.round(6*Math.sin(x*.04)+4*Math.sin(x*.11+1));R(x,base-h,1,h,'#1a1e1a')}
 K.pool(W_/2,base,W_*.6,22,GLOW,low?.3:.5,4);
 // the congregation standing among plank benches, facing away toward the hills
 for(let x=4;x<W_;x+=11){const y=hz-14+((x*7)%5);R(x,y,8,14,['#2a2230','#3a2a2a','#22262e','#3a3a2a'][(x/11|0)%4]);K.ell(x+4,y-3,3.5,3.5,'#3a3430');if((x/11|0)%3===0)R(x,y-7,8,2,'#2a2230')}
 R(W_*.42,hz-20,W_*.16,20,'#6a645a');R(W_*.42,hz-20,W_*.16,2,'#8a8478');   // the plank lectern
 K.bands(hz+1,H,['#2e3a2a','#34402e','#3a4632'],W_);for(let i=0;i<50;i++){const x=K.hash(i,73)*W_|0,y=Math.round(hz+3+K.hash(i,74)*(H-hz-6));R(x,y,1,2,'#4a5a3a')}
 R(W_*.08,hz+6,W_*.3,4,'#6a645a');R(W_*.62,hz+6,W_*.3,4,'#6a645a');
 const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.6*k,PAL,.22,5)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 if(nt){K.bands(0,base,['#060a18','#0a1024','#10182e','#182238','#222c40'],W_);for(let i=0;i<40;i++){const x=K.hash(i,3)*W_|0,y=K.hash(i,4)*(base*.7)|0;R(x,y,1,1,i%4?'#3a4a6a':'#d8e0f0')}}
 else K.bands(0,base,['#8fb8dc','#a4c6e2','#b8d4ea','#cce0f0','#dceaf4'],W_);
 // the green hills, the white church small on the ridge, redbuds and dogwoods in bloom
 for(let x=0;x<W_;x++){const h=22+Math.round(8*Math.sin(x*.03)+5*Math.sin(x*.09+2));R(x,base-h,1,h,nt?'#16221a':'#5a8a4a')}
 const cx=W_*.62;R(cx,base-34,14,12,nt?'#c8c0a8':'#f4efe6');R(cx+5,base-44,4,10,nt?'#c8c0a8':'#f4efe6');R(cx+6,base-48,2,4,nt?'#c8c0a8':'#f4efe6');if(nt){R(cx+3,base-30,3,4,'#ffd08a');R(cx+8,base-30,3,4,'#ffd08a')}
 for(let i=0;i<7;i++){const x=K.hash(i,81)*W_|0,c=i%2?(nt?'#4a2a3a':'#e58fc0'):(nt?'#5a5a5a':'#f4f0f0');K.ell(x,base-8,9,7,c);R(x-1,base-2,2,6,'#3a2a1e')}
 K.bands(hz+1,H,nt?['#3a2a22','#40302a','#463430']:['#b8603a','#c06a40','#c87448'],W_);for(let i=0;i<40;i++){const x=K.hash(i,21)*W_|0,y=Math.round(hz+3+K.hash(i,22)*(H-hz-6));R(x,y,3,1,nt?'#2a1e18':'#a0502e')}
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#ffcf80',.2,5)}}
};

const SZ=k=>{const A=B[ALIAS[k]||k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
function sprite(k,frame,step){step=step|0;const ph2=k==='precentor2',base=ALIAS[k]||k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss on the old ridge's map, before the fight: its battle sprite at a little over a townsperson's height
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('precentor',0,0),k=46/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=46;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:44,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
