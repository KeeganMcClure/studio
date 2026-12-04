// Black Lantern · cases/high-water-battle-art.js · High Water's battle art (spec 031 part B, Dec 3, 2026).
// Made the way Sunrise Service's is (cases/sunrise-service-battle-art.js, SSB): big head-on battle sprites with the light
// rim, both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle
// backdrops (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case
// only; it goes to the Asset Library's High Water page. Exposes window.HWB.
//   HWB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: buck, merle, ronnie (the signers' table), crew, crew2, drownedA, drownedB (the drowned crew of 1938), deckhand
//      (the big one), walkingboss, walkingboss2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   HWB.size(key) -> [w, h]   HWB.portrait(ctx, open) draws THE WALKING BOSS's face
//   HWB.backdrop(place, {w, h, light, low, feet}) -> 'bar' (the Lock Tender), 'street' (Main Street), 'lock' (the lock
//      walls), 'chamber' (the chamber floor); anywhere else in Port Gideon gets the levee and the river ('town')
window.HWB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',PAL='#e6da8c',WET='#8aa4b0',WETL='#b8d0d8',RIVER='#5a6a58',MUD='#4a3e2e';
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
// a drowned man's eye: clouded, the color of river water, no shine
function wetEye(L,x,y){L.r(x,y,4,3,'#3a4040');L.r(x+1,y+1,2,1,'#a8b8b0')}
// river running off something: streaks down its edges and drips under it
function runoff(L,w,h,seed,n=10){for(let i=0;i<n;i++){const x=(hsh(i,1,seed)*w)|0;let y=(hsh(i,2,seed)*h*.7)|0;for(let j=0;j<6;j++,y++)if(L.g(x,y))L.p(x,y,j%2?WET:WETL)}
 for(let i=0;i<6;i++){const x=(hsh(i,5,seed)*w)|0,y=h-4-((hsh(i,6,seed)*6)|0);if(!L.g(x,y))L.p(x,y,WETL)}}

// ================= THE ENEMIES =================
// The signers' table: two mates off the MISS LORRAINE and the lock hand. Work clothes, a knit cap in June, a life vest.
const MEN={buck:{sk:'#e0a882',shirt:'#4a5a6a',pants:'#3a3a44',hat:'knit',hatC:'#6a2a2a',beard:'#6a4a30',big:1},
 merle:{sk:'#dca07c',shirt:'#6a5a4a',pants:'#3a3a44',hat:'cap',hatC:'#4a5a3a',beard:'#6a4a30'},
 ronnie:{sk:'#c98a62',shirt:'#5a7a9a',pants:'#3a4a5a',hat:'hard',hatC:'#f0ece0',vest:'#e86a2a',short:1}};
function man(o){return{w:46,h:o.short?68:72,f(L,f){const sk=o.sk,j=o.shirt,jd=sh(j,-30),pn=o.pants,y0=o.short?-4:0;
 L.r(12,66+y0,9,5,'#3a2a1e');L.r(24,66+y0,9,5,'#3a2a1e');L.r(12,66+y0,9,1,'#5a4a3a');L.r(24,66+y0,9,1,'#5a4a3a');   // work boots
 L.r(13,44+y0,8,22,pn);L.r(24,44+y0,8,22,sh(pn,-22));L.r(12,43+y0,21,2,'#3a2a1e');
 L.r(o.big?8:10,20+y0,o.big?30:26,24,j);L.r(31,20+y0,o.big?7:5,24,jd);L.r(17,20+y0,12,3,sh(j,18));
 if(o.vest){L.r(11,21+y0,8,22,o.vest);L.r(27,21+y0,8,22,sh(o.vest,-20));L.r(11,31+y0,24,2,'#e8e4d8')}
 L.r(3,22+f+y0,7,16,j);L.r(3,37+f+y0,7,6,sk);L.r(36,21-f+y0,7,16,jd);L.r(36,36-f+y0,7,6,sk);
 L.r(2,40+f+y0,9,6,sk);L.r(35,39-f+y0,9,6,sh(sk,-12));   // fists
 L.r(19,15+y0,8,6,sh(sk,-25));L.e(23,10+y0,8,9,sh(sk,-28));L.e(22,9+y0,7,8,sk);eye(L,17,8+y0,'#4a5a6a');eye(L,24,8+y0,'#4a5a6a');L.r(19,15+y0,7,1,MR);
 L.r(16,6+y0,6,1,'#3a2a1e');L.r(24,6+y0,6,1,'#3a2a1e');
 if(o.beard){L.e(22,15+y0,8,4,o.beard);L.r(19,15+y0,7,1,MR)}
 const c=o.hatC;if(o.hat==='knit'){L.e(22,3+y0,9,5,c);L.r(13,4+y0,19,3,sh(c,-25));for(let x=14;x<32;x+=3)L.p(x,5+y0,sh(c,20))}
 else if(o.hat==='hard'){L.e(22,3+y0,10,5,c);L.r(11,5+y0,23,2,sh(c,-30));L.r(18,-1+y0,8,2,sh(c,15))}
 else{L.e(22,2+y0,9,4,c);L.r(13,4+y0,19,2,sh(c,-30));L.r(24,5+y0,12,2,sh(c,-20))}}}}
// the drowned crew of 1938: canvas coats, flat caps, hobnail boots, wet to the skin, grey-green faces, river running out
// of their sleeves and their open mouths. One holds a shovel; the big one a pick handle.
function crewMan(o){return{w:o.big?56:48,h:o.big?84:76,f(L,f){const bx=o.big?5:0,sk='#a8b0a0',skd='#86907e',coat=o.coat,cd=sh(coat,-26),y0=o.big?0:-8;
 L.r(13+bx,78+y0,9,6,'#1e1a16');L.r(26+bx,78+y0,9,6,'#1e1a16');for(const x of[14,17,20,27,30,33])L.p(x+bx,83+y0,'#8a8a90');   // hobnails
 L.r(14+bx,54+y0,8,25,'#3a3a32');L.r(26+bx,54+y0,8,25,'#2e2e28');L.r(14+bx,60+y0,8,1,WET);
 // the coat, long and heavy with water, hanging straight down
 for(let y=22;y<62;y++){const ww=(o.big?32:26)+Math.max(0,(y-46)*.15);L.r(24+bx-ww/2,y+y0,ww,1,y%8?coat:cd)}L.r(30+bx,24+y0,6,36,cd);
 for(let y=28;y<52;y+=7)L.r(23+bx,y+y0,2,2,'#5a5040');
 if(o.tag)L.r(16+bx,30+y0,4,4,'#c8a040');   // a brass tag on a wire
 // arms: one hangs, dripping; the other holds the tool
 L.r(5+bx,24+f+y0,7,22,coat);L.r(5+bx,45+f+y0,6,5,sk);L.r(7+bx,50+f+y0,1,4,WETL);L.r(9+bx,51+f+y0,1,3,WET);
 L.r(36+bx,23-f+y0,7,20,cd);L.r(36+bx,42-f+y0,6,5,sk);
 if(o.tool==='shovel'){L.line(40+bx,8-f+y0,40+bx,66-f+y0,'#5a4028',2);L.r(36+bx,64-f+y0,10,12,'#5a646c');L.r(36+bx,64-f+y0,10,2,'#7a848c')}
 if(o.tool==='pick'){L.line(46+bx,6-f+y0,38+bx,52-f+y0,'#6a4a2a',3);L.r(40+bx,4-f+y0,12,3,'#4a4a50')}
 // the face: grey-green and slack, eyes clouded, the mouth hanging open and river coming out of it
 L.r(19+bx,15+y0,10,6,skd);L.e(24+bx,10+y0,8,9,skd);L.e(23+bx,9+y0,7,8,sk);wetEye(L,18+bx,8+y0);wetEye(L,25+bx,8+y0);
 L.e(23+bx,16+y0,2.5,2,'#1a1e1c');L.r(22+bx,18+y0,2,10+f,RIVER);L.r(22+bx,18+y0,1,10+f,sh(RIVER,20));
 // a flat cap, wet through
 L.e(23+bx,2+y0,9,4,o.cap);L.r(14+bx,4+y0,19,2,sh(o.cap,-30));L.r(26+bx,5+y0,10,2,sh(o.cap,-20));
 runoff(L,48+bx*2,84+y0,o.seed,12);L.tex(coat,sh(coat,10),11)}}}
// the boss: the Walking Boss. The 1938 crew's foreman, a head taller than any of them, in a long canvas coat and a better
// hat, a pike pole in one fist and the time book held up in the other. River runs off his chin. Phase 2: the culverts are
// open behind him and the water stands round his knees, and he's calling the roll with his mouth full of it.
const boss={w:84,h:128,f(L,f,ph2){const t=f?1:0,sk='#a8ae9e',skd='#868c7c',coat='#5a5240',cd='#3e3828';
 L.r(28,118,12,8,'#1e1a16');L.r(46,118,12,8,'#1e1a16');L.r(30,86,10,34,'#2e2c26');L.r(46,86,10,34,'#26241e');
 for(let y=34;y<114;y++){const ww=32+Math.max(0,(y-70)*.35);for(let x=Math.round(43-ww/2);x<43+ww/2;x++)L.p(x,y,((x+Math.round(y*.12))%10<1)?cd:coat)}
 for(let y=42;y<90;y+=8)L.r(42,y,2,2,'#2a2418');L.r(36,34,14,5,'#7a705a');
 // the left fist holds up the time book, open; the right the pike pole, its hook up
 L.line(30,38,16,24-t,cd,7);L.r(10,10-t,14,16,'#2a2418');L.r(11,11-t,12,14,'#d8d0b0');L.r(17,11-t,1,14,'#8a8068');for(let i=0;i<5;i++)L.r(12,13+i*2-t,4,1,'#6a6050');L.r(18,22-t,4,1,'#3a3a3a');
 L.r(12,24-t,9,6,sk);
 L.line(56,38,66,56+t,cd,7);L.r(62,54+t,9,7,sk);L.line(68,0,66,126,'#5a4028',3);L.r(64,0,8,3,'#4a4a50');L.r(70,2,3,8,'#4a4a50');L.p(72,10,'#4a4a50');
 // the face: big, square, slack; clouded eyes; the mouth open on the name, river running out
 L.r(37,22,12,10,skd);L.e(43,14,11,13,skd);L.e(42,13,10,12,sk);wetEye(L,35,11);wetEye(L,45,11);L.r(34,9,7,1,'#4a4e44');L.r(44,9,7,1,'#4a4e44');
 L.e(42,22,3.5,2.5,'#1a1e1c');L.r(41,24,3,10+t,RIVER);L.r(41,24,1,10+t,sh(RIVER,20));
 // the better hat: a fedora gone soft with water
 L.e(42,4,15,4,'#3a3428');L.r(32,-3,20,8,'#3a3428');L.r(32,2,20,2,'#1e1a14');L.r(34,-3,16,1,sh('#3a3428',15));
 if(ph2){// the river up round his knees, foam at the line, and more of it pouring off him
  for(let x=2;x<82;x++){const top=98+Math.round(2*Math.sin(x*.35)+Math.abs(x-42)*.08),edge=Math.abs(x-42)>34;for(let y=top;y<128;y++){if(edge&&hsh(x,y,79)<.5)continue;if(hsh(x,y,77)<.94)L.p(x,y,y<top+2?(hsh(x,y,78)<.5?WETL:'#e8f0f0'):((y+(x>>2))%5?RIVER:sh(RIVER,-12)))}}
  L.e(42,22,4.5,3.5,'#1a1e1c')}
 runoff(L,84,ph2?98:128,5+t,20);L.tex(coat,sh(coat,10),11)}};
const B={buck:man(MEN.buck),merle:man(MEN.merle),ronnie:man(MEN.ronnie),
 crew:crewMan({coat:'#6a604a',cap:'#4a4a40',seed:11,tag:1}),crew2:crewMan({coat:'#5a5848',cap:'#3a3a34',seed:12,tool:'shovel'}),
 deckhand:crewMan({coat:'#4a5048',cap:'#5a5444',seed:13,tool:'pick',big:1}),walkingboss:boss};
const ALIAS={drownedA:'crew',drownedB:'crew2',walkingboss2:'walkingboss'};

// ================= WOUNDED ENEMIES (Art, Townsfolk and monsters, Wounded enemies) =================
// Two steps: at half HP and at a quarter. The river men are people: a bloody nose, then worse, and they lean away. The
// drowned don't bleed: they come apart like something left too long in the river, pieces gone and mud showing through,
// and they lean. The Walking Boss loses the hat brim and a coat tail, then his pole arm goes slack and the book sags.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 // rot: river mud showing through, a pale edge round it
 rot(L,cx,cy,rx,ry,sd){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,hsh(x,y,sd)<.15?WETL:MUD)})},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)},
 puddle(L,cx,rx){const y=L.h-1;L.e(cx,y,rx,2,RIVER);L.e(cx-2,y,rx*.6,1,WET)}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,23,14,2,2,3);Wk.drip(L,22,15,5);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,23,14,3,2,3);Wk.drip(L,22,16,10);Wk.stain(L,27,30,4,4,2);Wk.drip(L,27,34,8);Wk.lean(L,-3,8,40)}};
const drowned=(L,s,cx,h,sd)=>{Wk.rot(L,cx+8,h*.5,5,6,sd);if(s>1){Wk.rot(L,cx-8,h*.3,5,5,sd+2);Wk.bite(L,cx+10,h*.7,6,8,sd);Wk.bite(L,cx-12,h*.45,4,5,sd+1);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5);Wk.puddle(L,cx,s>1?16:10)};
const WOUND={buck:person,merle:person,ronnie:person,
 crew:(L,s)=>drowned(L,s,24,68,2),crew2:(L,s)=>drowned(L,s,24,68,5),deckhand:(L,s)=>drowned(L,s,29,84,8),
 walkingboss(L,s){Wk.bite(L,32,2,6,4,3);Wk.rot(L,30,104,10,8,3);Wk.rot(L,56,96,8,8,6);if(s>1){Wk.bite(L,24,112,10,8,2);Wk.rot(L,42,64,8,10,9);Wk.lean(L,4,10,80)}else Wk.lean(L,2,10,50);Wk.puddle(L,43,s>1?30:20)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// A big square face gone grey-green, clouded eyes, the soft wet hat. Open: his mouth opens on a name, and river comes out.
function portraitLayer(open){const L=Ly(64,64),sk='#a8ae9e',skd='#868c7c';
 L.e(32,64,30,14,'#5a5240');L.r(26,52,12,8,'#7a705a');
 L.e(32,34,17,21,skd);L.e(31,33,16,20,sk);
 L.r(19,28,8,6,'#3a4040');L.r(37,28,8,6,'#3a4040');L.r(21,30,4,2,'#a8b8b0');L.r(39,30,4,2,'#a8b8b0');L.r(18,25,10,1,'#4a4e44');L.r(36,25,10,1,'#4a4e44');
 L.r(30,34,3,8,skd);L.r(18,38,2,6,skd);L.r(44,38,2,6,skd);
 if(open){L.e(31,46,5,4,'#1a1e1c');L.r(29,48,5,12,RIVER);L.r(29,48,2,12,sh(RIVER,20))}else{L.r(25,46,13,1,'#4a4e44');L.r(30,47,2,8,WET)}
 L.e(32,14,24,5,'#3a3428');L.r(14,4,36,10,'#3a3428');L.r(14,12,36,3,'#1e1a14');L.r(16,4,32,1,sh('#3a3428',15));
 for(let i=0;i<8;i++){const x=10+((hsh(i,1,41)*44)|0),y=16+((hsh(i,2,41)*40)|0);if(L.g(x,y))L.r(x,y,1,3,WETL)}
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,14,4,32,32,46);g.addColorStop(0,'#3a4a44');g.addColorStop(1,'#0a0e10');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(230,218,140,.12)';x.fillRect(0,0,64,8);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the Lock Tender inside ('bar': dark panelling, the back bar's bottles and mirror, the neon in
// the steamed window), Main Street at night ('street': the brick fronts and their porch lights, the bluff behind), the lock
// walls ('lock': floodlights in the fog, the far wall across the drained chamber), the chamber floor ('chamber': the
// weeping gates, the black walls going up into the fog, the mud) and the levee and the river ('town', anywhere else). Low
// SAN shrinks the lights.
const BDC={};
const MAPOF={bar:'bar',main:'street',lock:'lock',chamber:'chamber'};
function backdrop(place,o){const k=BDRAW[place]?place:MAPOF[place]||'town',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
 const c=document.createElement('canvas');c.width=o.w;c.height=o.h;const g=c.getContext('2d');
 const hz=Math.round(Math.max(30,Math.min(o.feet-12,o.h*.44)));
 f(bdKit(g),o.w,o.h,hz,o);BDC[key]=c;return c}
function bdKit(g){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
 const K={g,R,hash:(a,b=0)=>hsh(a,b,9),
  bands(y0,y1,cols,W_){const n=cols.length,hh=(y1-y0)/n;for(let i=0;i<n;i++){const a=Math.round(y0+i*hh),b=Math.round(y0+(i+1)*hh);R(0,a,W_,b-a,cols[i]);
   if(i<n-1)for(let x=0;x<W_;x++){if((x&1)===0)R(x,b-1,1,1,cols[i+1]);if((x&3)===1)R(x,b-2,1,1,cols[i+1])}}},
  ell(cx,cy,rx,ry,c){for(let y=-Math.ceil(ry);y<=Math.ceil(ry);y++){const q=1-(y/ry)**2;if(q<0)continue;const hw=rx*Math.sqrt(q);R(cx-hw,cy+y,hw*2,1,c)}},
  pool(cx,cy,rx,ry,c,a,steps=4){g.globalCompositeOperation='lighter';g.globalAlpha=a/steps;for(let i=0;i<steps;i++){const k=1-i/steps;K.ell(cx,cy,rx*k,ry*k,c)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}};
 return K}
const fog=(K,W_,y0,y1,c,a)=>{K.g.globalAlpha=a;for(let i=0;i<14;i++){const x=K.hash(i,91)*W_,y=y0+K.hash(i,92)*(y1-y0);K.ell(x,y,30+K.hash(i,93)*40,4+K.hash(i,94)*5,c)}K.g.globalAlpha=1};
// a floodlight on a pole, its light gone a little yellow (the creep)
const flood=(K,x,y,low)=>{K.R(x,y,2,40,'#3a3e44');K.R(x-5,y-4,12,6,'#4a4e54');K.R(x-4,y+1,10,2,PAL);K.pool(x+1,y+6,low?16:26,low?12:20,'#f4eebc',.45,3)};
const BDRAW={
bar(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#3a2418');for(let x=0;x<W_;x+=18){R(x,0,1,hz,'#2a180e');R(x+2,6,14,hz-14,'#42281a')}
 // the back bar: bottles on shelves, the mirror, the TV up in the corner
 R(W_*.08,8,W_*.5,hz-22,'#1a1210');R(W_*.1,12,W_*.46,hz-34,'#4a5458');for(let s=0;s<2;s++)for(let x=W_*.1;x<W_*.56;x+=6)R(x,hz-20+s*-9,4,8,['#3a7a3a','#8a4a1e','#c8b070','#5a3a6a'][((x/6)|0+s)%4]);
 R(W_*.64,6,30,20,'#1a1a1e');R(W_*.64+2,8,26,16,'#3a4a5a');for(let i=0;i<20;i++)R(W_*.64+3+K.hash(i,31)*24,9+K.hash(i,32)*14,1,1,'#c8c8d0');
 // the steamed window, the neon in it
 R(W_*.78,10,W_*.18,hz-24,'#5a5a60');R(W_*.79,12,W_*.16,hz-28,'#2a2c34');R(W_*.81,18,W_*.12,3,'#e85a4a');R(W_*.81,24,W_*.12,3,'#e85a4a');K.pool(W_*.87,22,low?14:22,12,'#e85a4a',.35,3);
 R(0,hz-6,W_,6,'#5a3420');R(0,hz-6,W_,1,'#7a5030');   // the bar top
 K.bands(hz+1,H,['#4a3020','#523624','#5a3c28'],W_);for(let y=hz+4;y<H;y+=6)R(0,y,W_,1,'#3a2418');
 const k=low?.65:1;K.pool(W_/2,-4,W_*.45*k,hz*.7*k,'#ffcc88',.25,4)},
street(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-2;
 K.bands(0,base,nt?['#080a18','#0c1020','#121828','#1a2030']:['#8fb0c8','#a4c0d4','#b8cedc'],W_);
 for(let x=0;x<W_;x++){const h=34+Math.round(6*Math.sin(x*.04)+3*Math.sin(x*.13));R(x,base-h-8,1,h,nt?'#121a16':'#6a8a5a')}   // the bluff behind the roofs
 const fronts=[['#7a4a3a',44],['#d4ccb4',30],['#7a4a3a',52],['#9ab8a0',34],['#7a4a3a',40]];let x=0;
 for(const[c,w]of fronts){const h=hz-6-(w%3)*4;R(x,base-h+6,w,h,nt?sh(c,-60):c);R(x,base-h+4,w,3,nt?'#2a2420':'#5a5048');
  for(let wx=x+5;wx<x+w-8;wx+=13){const lit=nt&&K.hash(wx,1)<.45;R(wx,base-h+14,8,10,nt?(lit?'#d8c880':'#16182a'):'#a0b8c8');if(lit)K.pool(wx+4,base-h+19,8,6,'#f0d890',.25,2)}
  if(nt){R(x+w/2,base-12,3,3,'#f4eebc');K.pool(x+w/2+1,base-10,10,8,'#f4eebc',.3,2)}x+=w+2;if(x>W_)break}
 K.bands(hz+1,H,nt?['#26262e','#2c2c34','#32323a']:['#6a6a70','#74747a','#7e7e84'],W_);for(let x2=0;x2<W_;x2+=16)R(x2,hz+(H-hz)*.5,8,2,'#c8a83a');
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#f4eebc',.2,5)}},
lock(K,W_,H,hz,o){const R=K.R,low=o.low;
 // fog and night over the river; the far lock wall across the drained chamber, its edge lit; floodlights on poles
 K.bands(0,hz,['#0a0e16','#10161e','#182028','#20282e'],W_);fog(K,W_,4,hz-10,'#5a6470',.35);
 R(0,hz-22,W_,22,'#2a3036');R(0,hz-22,W_,2,'#6a747c');for(let x=0;x<W_;x+=9)R(x,hz-14,1,14,'#20262c');
 for(const x of[W_*.18,W_*.56,W_*.88])flood(K,x,hz-62,low);
 K.bands(hz+1,H,['#5a5a58','#626260','#6a6a68'],W_);for(let x=0;x<W_;x+=32)R(x,hz+1,1,H-hz,'#4a4a48');R(0,hz+1,W_,2,'#2a2a2a');
 for(let i=0;i<10;i++)R(K.hash(i,51)*W_,hz+6+K.hash(i,52)*(H-hz-10),10,2,'#3e4448');   // wet patches
 fog(K,W_,hz+4,H,'#7a8490',.18);
 const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.6*k,'#f4eebc',.18,5)},
chamber(K,W_,H,hz,o){const R=K.R,low=o.low;
 // the gates across the back, water spitting from every seam; the walls going up into the fog; the mud floor
 K.bands(0,hz*.3,['#141a20','#1a2026'],W_);fog(K,W_,0,hz*.3,'#8a949c',.3);
 R(0,hz*.3,W_,hz*.7,'#2a3238');R(W_/2-1,hz*.3,2,hz*.7,'#12161a');for(let x=8;x<W_;x+=22){R(x,hz*.3,2,hz*.7,'#3a444c')}
 for(let y=hz*.3+8;y<hz;y+=11)R(0,y,W_,2,'#3a444c');
 for(let i=0;i<34;i++){const x=K.hash(i,61)*W_,y=hz*.3+K.hash(i,62)*(hz*.65);R(x,y,1,3+K.hash(i,63)*6,'#8aa4b0')}
 for(const cx of[W_*.26,W_*.74]){R(cx-12,hz-18,24,14,'#0a0c10');R(cx-13,hz-19,26,2,'#4a545c')}
 R(0,0,10,H,'#1c2228');R(W_-10,0,10,H,'#1c2228');
 K.bands(hz+1,H,['#3a3226','#40382a','#463c2e'],W_);for(let i=0;i<14;i++){const x=K.hash(i,71)*W_,y=hz+5+K.hash(i,72)*(H-hz-8);K.ell(x,y,10+K.hash(i,73)*10,2,'#1a2a30');R(x-3,y-1,4,1,'#5a7078')}
 const k=low?.65:1;K.pool(W_/2,-10,W_*.55*k,hz*.9*k,'#f4eebc',.22,4)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 if(nt){K.bands(0,base,['#060a18','#0a1024','#10182e','#182238'],W_);for(let i=0;i<30;i++){const x=K.hash(i,3)*W_|0,y=K.hash(i,4)*(base*.6)|0;R(x,y,1,1,i%4?'#3a4a6a':'#d8e0f0')}}
 else K.bands(0,base,['#8fb0c8','#a4c0d4','#b8cedc','#cce0ea'],W_);
 // the bluffs over the far bank, the grain bins small upriver, the brown river high and fast
 for(let x=0;x<W_;x++){const h=22+Math.round(8*Math.sin(x*.03)+5*Math.sin(x*.09+2));R(x,base-h,1,h,nt?'#121a16':'#6a8a5a')}
 const bx=W_*.7;for(let i=0;i<4;i++)R(bx+i*9,base-40,8,30,nt?'#3a3e40':'#c8c4b8');
 R(0,base-6,W_,10,nt?'#2a2a22':'#7a6a4a');
 K.bands(base+4,hz+1,nt?['#1a2028','#20262c']:['#7a6a4a','#8a7a58'],W_);
 K.bands(hz+1,H,nt?['#3a3428','#40382c','#463e30']:['#8a8270','#928a78','#9a927e'],W_);for(let i=0;i<40;i++){const x=K.hash(i,21)*W_|0,y=Math.round(hz+3+K.hash(i,22)*(H-hz-6));R(x,y,3,1,nt?'#2a2620':'#7a7260')}
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#f4eebc',.2,5)}}
};

const SZ=k=>{const A=B[ALIAS[k]||k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
function sprite(k,frame,step){step=step|0;const ph2=k==='walkingboss2',base=ALIAS[k]||k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
return{B,sprite,size:SZ,portrait,backdrop};
})();
