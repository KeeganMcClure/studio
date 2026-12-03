// Black Lantern · cases/ghost-light-battle-art.js · Ghost Light's battle art (spec 033 part B, Dec 3, 2026).
// Made the way Golden Years' is (cases/golden-years-battle-art.js, GYB): big head-on battle sprites with the light rim,
// both damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only; it
// goes to the Asset Library's Ghost Light page. Exposes window.GLB.
//   GLB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: carl, wade, lonnie (the Brandt parlor), under1, under2 (the costume shop), usher, page, herald (the house on
//      opening night), neighbor, chamberlain, chamberlain2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   GLB.size(key) -> [w, h]   GLB.portrait(ctx, open) draws THE CHAMBERLAIN's face   GLB.mapSprite(blink) -> {c, ax, ay}
//   GLB.backdrop(place, {w, h, light, low, feet}) -> 'donor' (the parlor), 'costume', 'theater' (the house), 'court';
//      any other place gets the quad ('quad')
window.GLB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',PAL='#e6da8c',PALE='#ece6d6',PALED='#c8c0ae',TARN='#b8963a',VEL='#7a2a4a',GOLD='#c8a040';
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
// a face that isn't one: smooth and pale like candle wax, two dots for eyes, sometimes a painted smile, sometimes nothing
function waxFace(L,cx,cy,rx,ry,smile=1){L.e(cx,cy,rx,ry,PALE);L.e(cx+rx*.35,cy+1,rx*.6,ry*.9,PALED);L.e(cx-2,cy-3,rx*.5,ry*.4,'#f8f4ea');
 L.p(cx-4,cy-2,D);L.p(cx+3,cy-2,D);if(smile){L.r(cx-5,cy+4,11,1,'#a83a4a');L.p(cx-6,cy+3,'#a83a4a');L.p(cx+6,cy+3,'#a83a4a')}}

// ================= THE ENEMIES =================
// The Brandts in their parlor: Carl in a barn coat with the fire poker, his son Wade with a ball bat, Lonnie the hired man
// in coveralls with a feed scoop. People, and they look it.
function man(o){return{w:46,h:o.h||72,f(L,f){const s=o.sk,t=o.top,p=o.pants;
 L.r(14,46,7,24,p);L.r(25,46,7,24,sh(p,-24));L.r(12,68,10,4,'#2a2018');L.r(24,68,10,4,'#2a2018');
 L.r(9,22,28,26,t);L.r(31,22,6,26,sh(t,-28));L.r(5,24+f,6,20,t);L.r(35,24-f,6,20,sh(t,-28));L.r(5,44+f,6,5,s);L.r(35,44-f,6,5,sh(s,-20));
 L.r(19,18,8,5,sh(s,-20));L.e(23,11,10,11,s);L.e(27,12,6,10,sh(s,-16));L.e(19,7,4,3,sh(s,14));
 eye(L,16,9,o.iris);eye(L,25,9,o.iris);o.extra(L,f,s,t)}}}
const carl=man({sk:'#d89070',top:'#6a5a3a',pants:'#3a3a44',iris:'#4a6a8a',h:72,extra(L,f,s,t){L.e(23,2,11,4,'#8a8a8a');L.r(13,0,20,4,'#9a9a9a');
 L.r(16,16,14,1,MR);L.r(14,17,18,3,sh(s,-12));L.r(9,22,28,4,'#8a6a3a');L.r(20,26,6,20,'#c8b890');           // a barn coat's corduroy collar, a flannel shirt
 L.line(40,48-f,44,16-f,'#3a3a40',2);L.r(42,14-f,5,3,'#3a3a40');L.p(46,12-f,'#3a3a40')}});                     // the poker
const wade=man({sk:'#e0a882',top:'#8a2a2a',pants:'#4a5a7a',iris:'#4a6a8a',h:74,extra(L,f,s){L.e(23,2,11,4,'#6a4a2a');L.r(12,0,22,4,'#6a4a2a');
 L.r(17,15,12,2,'#1b1414');L.r(9,22,28,3,'#f4f0e6');L.r(20,28,6,6,'#f4f0e6');                                    // a varsity jacket's white trim, a letter
 L.line(38,46-f,46,14-f,'#c89a5a',3);L.r(44,10-f,5,6,'#c89a5a')}});                                              // the ball bat
const lonnie=man({sk:'#c98e62',top:'#5a6a5a',pants:'#5a6a5a',iris:'#3a2418',h:70,extra(L,f,s){L.e(23,3,11,4,'#c8a040');L.r(13,1,20,4,'#c8a040');L.r(10,5,26,2,sh('#c8a040',-40));
 L.r(17,15,12,2,'#1b1414');L.r(19,17,8,1,MR);L.r(14,22,4,26,'#4a5a4a');L.r(28,22,4,26,'#4a5a4a');                // coverall straps
 L.r(36,40-f,10,8,'#8a8a94');L.r(38,38-f,6,3,'#6a6a74')}});                                                       // the feed scoop
// The understudies: two costumes off the dress forms with nobody in them. A 1953 gown (under1) and a court coat (under2),
// holding their shape round no one. No head, no hands, no feet: the collar's empty.
const under1={w:46,h:78,f(L,f){const c='#e8dcc0',cd=sh(c,-34);
 for(let y=34;y<74;y++){const w=10+(y-34)*.42;L.r(23-w,y,w*2,1,y%6<1?cd:c)}L.r(23-27,74,54,2,cd);                    // the skirt, floating an inch off the floor
 L.r(13,14,20,22,c);L.r(27,14,6,22,cd);L.e(23,14,10,3,sh(c,-50));L.e(23,13,7,2,'#140e14');                     // the bodice and the empty neckline
 L.r(6,16+f,7,22,c);L.r(33,16-f,7,22,cd);L.r(6,36+f,7,3,sh(c,-20));L.r(33,36-f,7,3,sh(c,-40));L.e(9,39+f,2,1,'#140e14');L.e(36,39-f,2,1,'#140e14');
 for(let y=18;y<34;y+=3)L.p(33,y,'#c8c8d0');L.r(20,6,6,6,null)}};                                                 // pins down a seam
const under2={w:46,h:78,f(L,f){const c='#3a3a6a',cd=sh(c,-24);
 L.r(10,16,26,46,c);L.r(30,16,6,46,cd);L.r(10,58,26,4,GOLD);for(let y=20;y<56;y+=6){L.p(22,y,GOLD);L.p(24,y,GOLD)}   // a frock coat, gold buttons, nobody in it
 L.r(16,62,6,12,'#2a2a3a');L.r(25,62,6,12,'#22222e');L.e(19,74,4,1,'#140e14');L.e(28,74,4,1,'#140e14');             // breeches, hollow
 L.e(23,15,11,4,'#f4f0e6');L.e(23,15,7,2,'#140e14');                                                              // the jabot and the empty collar
 L.r(4,18-f,7,26,c);L.r(35,18+f,7,26,cd);L.r(3,42-f,9,4,'#f4f0e6');L.r(34,42+f,9,4,'#f4f0e6');L.e(7,46-f,2,1,'#140e14');L.e(38,46+f,2,1,'#140e14')}};
// the house's roamers: an usher in court livery with a program in each hand, a page too tall for his clothes with an
// unlit taper, a herald in a tabard with a staff. Out of the play: faces like candle wax.
const usher={w:48,h:78,f(L,f){const c=VEL,cd=sh(c,-30);
 L.r(14,50,7,24,'#1e1a24');L.r(25,50,7,24,'#16121c');L.r(12,72,10,4,'#120e14');L.r(24,72,10,4,'#120e14');
 L.r(9,22,28,30,c);L.r(31,22,6,30,cd);L.r(9,22,3,30,GOLD);L.r(34,22,3,30,GOLD);for(let y=26;y<48;y+=5)L.r(21,y,4,2,GOLD);
 L.r(4,24,6,20,c);L.r(36,24,6,20,cd);L.r(1,40+f,10,8,'#f4ecd8');L.r(2,41+f,8,1,VEL);L.r(36,40-f,10,8,'#f4ecd8');L.r(37,41-f,8,1,VEL);   // programs
 waxFace(L,23,12,9,10);L.r(13,0,20,5,VEL);L.r(12,4,22,2,GOLD)}};
const page={w:40,h:84,f(L,f){const c='#3a5a4a',cd=sh(c,-30);
 L.r(13,52,5,28,'#e8e0d0');L.r(21,52,5,28,'#d8d0c0');L.r(11,78,8,6,'#2a2018');L.r(20,78,8,6,'#2a2018');   // white stockings, too long
 L.r(9,24,22,30,c);L.r(25,24,6,30,cd);for(let y=28;y<52;y+=4)L.r(9,y,22,1,shade2(c));L.e(20,24,11,3,'#f4f0e6');
 L.r(4,26,6,18,c);L.r(30,26,6,18,cd);L.r(4,42,6,4,PALED);L.r(30,42,6,4,PALED);
 L.line(33,44,36,4-f,'#f0ece0',2);L.r(35,2-f,3,3,'#3a3036');                                               // the unlit taper
 waxFace(L,20,13,8,11,0);L.e(20,4,10,5,'#5a4a2a');L.r(11,4,18,3,'#5a4a2a')}};
function shade2(c){return sh(c,-14)}
const herald={w:52,h:80,f(L,f){const c='#c83a2e',cd=sh(c,-30);
 L.r(16,52,7,24,'#2a2a3a');L.r(27,52,7,24,'#22222e');L.r(14,74,10,6,'#120e14');L.r(26,74,10,6,'#120e14');
 L.r(11,22,28,32,'#3a3a4a');L.r(15,22,20,34,c);L.r(15,22,10,34,sh(c,8));L.r(15,22,20,2,GOLD);L.r(15,54,20,2,GOLD);  // a tabard, quartered
 L.r(15,38,10,16,GOLD);L.r(25,22,10,16,GOLD);
 L.r(6,24,6,22,'#3a3a4a');L.r(38,24,6,22,'#2e2e3e');L.r(6,44,6,4,PALED);L.r(38,44,6,4,PALED);
 L.line(44,78,44,4+f*2,'#6a4a2a',2);L.r(42,2+f*2,6,4,GOLD);                                                   // the staff, knocking
 waxFace(L,25,12,9,10,0);L.r(24,16,2,2,'#2a2030');L.e(25,3,12,4,'#2a2a3a');L.r(14,0,22,5,'#2a2a3a');L.r(30,-2,6,4,'#f4f0e6')}};
// the neighbor: somebody with a housewarming basket and a smooth, polite face. Smoke comes off it. Not out of the play.
const neighbor={w:48,h:74,f(L,f){const c='#6a7a8a',cd=sh(c,-30);
 L.r(14,48,7,24,'#3a3a44');L.r(25,48,7,24,'#2e2e38');L.r(12,70,10,4,'#2a2018');L.r(24,70,10,4,'#2a2018');
 L.r(9,22,28,28,c);L.r(31,22,6,28,cd);L.r(20,22,6,10,'#f4f0e6');
 L.r(4,24,6,20,c);L.r(36,24,6,16,cd);L.r(30,38+f,16,10,'#a8784a');L.r(30,38+f,16,2,'#c8985a');L.line(32,38+f,38,30+f,'#8a5a3a');L.line(44,38+f,38,30+f,'#8a5a3a');   // the basket
 L.r(33,36+f,4,3,'#c83a2e');L.r(39,35+f,4,4,'#e8d8a8');
 waxFace(L,23,12,9,10,0);L.e(23,2,10,4,'#5a4a3a');L.r(13,1,20,4,'#5a4a3a');
 for(let i=0;i<7;i++){const x=10+hsh(i,f,71)*28,y=2+hsh(i,3,72)*20;L.p(x,y-6,'#8a8a90');L.p(x+1,y-8,'#a8a8b0')}}};
// The Chamberlain: very tall, in a long court coat, holding a prompt book open on one hand. A smooth pale mask with no mouth.
// Phase 2: the book at the last page of Act One, the coat's yellow lining showing through long tears, the mask cracked.
const chamberlain={w:76,h:138,f(L,f,ph2){const s='#2a2230',sd='#1a1420',lin=TARN;
 L.r(24,96,11,38,'#1a1420');L.r(40,96,11,38,'#140e18');L.r(21,132,15,6,'#0e0a10');L.r(39,132,15,6,'#0e0a10');
 for(let y=32;y<112;y++){const w=18+(y-32)*.16;L.r(38-w,y,w*2,1,y>100?sd:s)}L.r(38,32,20,80,sd);                 // the coat, flaring to the knee
 L.r(30,32,16,10,'#f4f0e6');L.e(38,36,10,4,'#e8e2d4');for(let y=46;y<96;y+=7){L.p(36,y,GOLD);L.p(40,y,GOLD)}
 if(ph2){L.r(20,60,7,30,lin);L.r(50,50,8,40,lin);L.r(30,100,10,12,lin);for(let i=0;i<8;i++){L.p(21+(i%2),60+i*4,sh(lin,-40));L.p(51+(i%2),50+i*5,sh(lin,-40))}}
 else{L.r(18,104,6,8,lin);L.r(52,106,5,6,lin)}                                                                     // the lining, a glimpse at the hem
 L.r(10,36,10,44,s);L.r(56,36,10,40,sd);L.r(8,76,12,8,PALED);L.r(4,84,10,3,PALED);                                    // a long hand, the fingers
 const bx=52,by=66-f;L.r(bx,by,22,16,'#4a2a1a');L.r(bx+2,by+2,9,12,'#f0e8d0');L.r(bx+12,by+2,8,12,'#f0e8d0');L.r(bx+11,by,1,16,'#2a1a10');   // the book, open
 for(let j=0;j<5;j++){L.r(bx+3,by+4+j*2,6,1,'#8a7a6a');L.r(bx+13,by+4+j*2,6,1,ph2?lin:'#8a7a6a')}L.r(56,76,10,6,PALED);
 L.r(33,24,10,9,PALED);L.e(38,13,13,15,PALE);L.e(43,14,8,13,PALED);L.e(33,7,6,6,'#f8f4ea');                          // the mask: no mouth at all
 L.r(31,11,4,2,D);L.r(42,11,4,2,D);L.p(32,10,'#ffffff');L.p(43,10,'#ffffff');
 if(ph2){L.line(38,0,34,24,'#8a8270');L.line(36,12,44,20,'#8a8270');L.r(30,9,6,1,lin);L.r(41,9,6,1,lin)}
 L.e(38,-1,14,4,s);L.r(26,-2,24,4,s);if(f)L.p(38,6,'#ffffff')}};
const B={carl,wade,lonnie,under1,under2,usher,page,herald,neighbor,chamberlain};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. The Brandts are people and bleed. Anything out of the play tears at the seams
// and the stuffing (pale and yellow) shows; the neighbor flakes to ash; the Chamberlain's coat tears to the yellow.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 flake(L,amt,sd,col=PAL){for(let y=0;y<L.h;y++)for(let x=-L.ox;x<L.w+L.ox;x++){if(!L.g(x,y))continue;const k=hsh(x,y,sd);if(k<amt*.5)L.p(x,y,null);else if(k<amt)L.p(x,y,col)}},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)},
 seam(L,x0,y0,x1,y1){L.line(x0,y0,x1,y1,'#f4ecd8',2);L.line(x0+1,y0,x1+1,y1,TARN)}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,24,32,4,4,3);Wk.drip(L,23,35,7);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,24,32,6,6,3);Wk.drip(L,21,38,9);Wk.drip(L,27,38,12);Wk.stain(L,20,12,3,2,2);Wk.lean(L,-3,8,40)}};
const staged=(L,s,cx,h,sd)=>{Wk.seam(L,cx-6,h*.3,cx+2,h*.55);if(s>1){Wk.seam(L,cx+4,h*.4,cx+10,h*.7);Wk.flake(L,.1,sd,'#f4ecd8');Wk.bite(L,cx+8,h*.5,4,6,sd);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5)};
const WOUND={carl:person,wade:person,lonnie:person,
 under1:(L,s)=>staged(L,s,23,78,2),under2:(L,s)=>staged(L,s,23,78,5),usher:(L,s)=>staged(L,s,23,78,3),page:(L,s)=>staged(L,s,20,84,7),herald:(L,s)=>staged(L,s,25,80,8),
 neighbor(L,s){Wk.flake(L,s>1?.2:.09,6,'#4a4a50');if(s>1){Wk.bite(L,30,30,5,7,4);Wk.lean(L,3,4,50)}else Wk.lean(L,1,4,40)},
 chamberlain(L,s){blob(L,26,70,6,10,4,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});L.line(36,2,40,22,'#8a8270');if(s>1){blob(L,48,80,8,14,6,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});Wk.bite(L,44,8,4,6,3);Wk.flake(L,.08,5);Wk.lean(L,4,10,100)}else Wk.lean(L,2,10,70)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// The smooth pale mask with no mouth, under a court hat, the coat's white stock. Open: no mouth opens. A thin crack does.
function portraitLayer(open){const L=Ly(64,64);
 L.e(32,64,30,14,'#2a2230');L.e(30,62,26,12,'#3a3040');L.e(32,52,10,5,'#f4f0e6');L.r(28,50,8,8,'#e8e2d4');
 L.e(32,30,17,21,PALE);L.e(38,32,10,18,PALED);L.e(26,22,6,7,'#f8f4ea');
 L.r(23,27,6,2,D);L.r(36,27,6,2,D);L.p(24,26,'#ffffff');L.p(37,26,'#ffffff');
 if(open){L.line(30,36,33,46,'#8a8270');L.line(33,46,31,50,'#8a8270');L.p(32,41,TARN)}
 L.e(32,10,26,4,'#2a2230');L.r(14,0,36,10,'#2a2230');L.r(14,8,36,2,TARN);
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#4a3a4a');g.addColorStop(1,'#140e14');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(244,226,150,.12)';x.fillRect(0,0,64,10);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: the Brandt parlor ('donor': wallpaper, the mantel and its stopped clock, lace at the window),
// the costume shop ('costume': racks, hat shelves, fluorescent tubes), the Whitlow's house ('theater': the stage and the
// ghost light behind, red velvet seats), the court ('court': pale columns, drapes, candles that don't move, the arch, a
// marble floor; no lake, no twin suns, no black stars) and the quad ('quad', anywhere else). Low SAN shrinks the lights;
// battle.js lays the sour over it.
const BDC={};
function backdrop(place,o){const k=BDRAW[place]?place:'quad',f=BDRAW[k];const key=[k,o.light,o.low?1:0,o.w,o.h,o.feet].join('|');if(BDC[key])return BDC[key];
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
const flameAt=(K,x,y,low)=>{K.R(x,y,2,5,'#f0ece0');K.R(x,y-4,2,4,'#ece6b0');K.R(x,y-5,1,1,'#fff8d8');K.pool(x+1,y-3,low?6:10,low?5:8,'#f4eebc',.35,2)};
const BDRAW={
donor(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#c8b8a0');for(let x=0;x<W_;x+=12)for(let y=4;y<hz;y+=12)R(x+(y/12%2)*6,y,3,4,'#b0a088');R(0,hz-10,W_,10,'#6a4a32');R(0,hz-11,W_,1,'#8a6a42');
 const fx=W_*.36;R(fx,hz-46,70,46,'#8a3c24');for(let y=hz-46;y<hz;y+=4)R(fx,y,70,1,'#6a2a18');R(fx-6,hz-50,82,5,'#f0ebe0');R(fx+16,hz-30,38,30,'#1a1210');
 K.pool(fx+35,hz-12,low?16:26,12,'#ff9a4a',.45,3);for(let i=0;i<5;i++)R(fx+22+i*6,hz-8-(i%2)*4,3,6,i%2?'#e8702a':'#f4b04a');
 R(fx+29,hz-64,12,12,'#5a3a24');K.ell(fx+35,hz-58,4,4,'#f4f0e6');                                                 // the clock, stopped
 R(W_*.06,8,44,40,'#f0ece0');R(W_*.06+3,11,38,34,'#8aa0a8');for(let x=W_*.06+3;x<W_*.06+41;x+=4)R(x,11,1,34,'rgba(244,240,230,.6)');
 R(W_*.78,hz-34,36,34,'#3a1e14');R(W_*.78,hz-14,36,4,'#f4f0e6');for(let i=0;i<3;i++)R(W_*.78+4+i*11,hz-42,8,8,'#c8b898');
 K.bands(hz+1,H,['#7a5a3a','#80603e','#866642'],W_);K.ell(W_/2,hz+(H-hz)*.55,W_*.32,(H-hz)*.3,'#8a4a3a');K.ell(W_/2,hz+(H-hz)*.55,W_*.26,(H-hz)*.22,'#9a5a46')},
costume(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#e8e0d0');R(0,hz-8,W_,8,'#a8988a');
 for(const x of[W_*.2,W_*.6])R(x,4,60,3,'#f8f8f0');if(!low)K.pool(W_/2,6,W_*.5,20,'#f4f8ff',.18,3);
 for(const[x0,cols]of[[W_*.04,['#7a2a4a','#e8e0d0','#2a3a5a','#a8802a']],[W_*.6,['#2a2a4a','#6a2a2a','#c8b890','#3a4a3a']]]){R(x0,hz-50,W_*.34,3,'#a8a8b0');
  for(let i=0;i<10;i++)R(x0+4+i*W_*.032,hz-47,W_*.028,30+(i%3)*6,cols[i%4])}
 for(let i=0;i<6;i++){const x=W_*.42+i*9;R(x,10,8,5,['#2a2a30','#8a2a3a','#c8b890'][i%3])}R(W_*.4,15,60,2,'#6a4a32');
 K.bands(hz+1,H,['#c8c0b4','#c0b8ac','#b8b0a4'],W_);for(let x=0;x<W_;x+=14)R(x,hz+1,1,H-hz,'#b0a89c')},
theater(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#0e0a10');
 // the stage far off, the traveler shut with light behind it, the ghost light in its cage
 const sy=hz-34;R(W_*.12,sy,W_*.76,22,'#1a141c');R(W_*.12,sy+22,W_*.76,4,'#5a4a40');
 for(let x=W_*.12;x<W_*.88;x+=3)R(x,sy,2,22,(x/3|0)%2?VEL:sh(VEL,-20));R(W_*.48,sy+2,W_*.04,20,'#e6dcaa');K.pool(W_*.5,sy+12,W_*.08,16,'#ece6b0',low?.15:.28,3);
 R(W_*.5,sy+6,1,16,'#3a3036');R(W_*.5-2,sy+2,5,5,'#ece6b0');K.pool(W_*.5,sy+4,14,10,'#f4eebc',.4,3);
 // rows of red velvet seat backs coming toward you
 for(let j=0;j<4;j++){const y=hz-10+j*0+(-j*6),c=sh('#8a2a3a',-j*10);for(let x=-4+(j%2)*7;x<W_;x+=14){R(x,y,11,8,c);R(x,y,11,1,sh(c,22))}}
 K.bands(hz+1,H,['#5a1a2a','#561828','#521626'],W_);for(let x=W_*.46;x<W_*.54;x++)R(x,hz+1,1,H-hz,'#6a2a3a')},
court(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#2a2030');for(let x=0;x<W_;x+=3)R(x,0,2,hz*.7,(x/3|0)%3===0?'#3a1e2a':'#2e1a26');                     // drapes the color of an old bruise
 // the arch in the middle, dark beyond, the hooded prompt box at its foot
 const ax=W_/2;R(ax-36,6,72,hz-6,'#d8d0c0');K.ell(ax,26,30,22,'#0c080e');R(ax-30,26,60,hz-26,'#0c080e');R(ax-14,hz-16,28,16,'#3a2a34');K.ell(ax,hz-16,14,8,'#3a2a34');
 // pale columns, smooth as candle wax
 for(const x of[W_*.12,W_*.3,W_*.7,W_*.88]){R(x-7,4,14,hz-4,'#e8e2d0');R(x+2,4,5,hz-4,'#c8c0ae');R(x-9,4,18,4,'#f4f0e6');R(x-9,hz-6,18,6,'#d8d0c0')}
 // candles that don't move
 for(const x of[W_*.21,W_*.79]){R(x-6,hz-30,12,2,GOLD);R(x-1,hz-28,2,28,GOLD);for(const dx of[-6,0,5])flameAt(K,x+dx,hz-38,low)}
 // the marble floor in great squares
 const fl=H-hz;for(let j=0;j<4;j++)for(let i=0;i<W_/24+1;i++){const y0=hz+1+Math.round(fl*j/4),y1=hz+1+Math.round(fl*(j+1)/4);R(i*24-(j%2)*12,y0,24,y1-y0,((i+j)%2)?'#3a3238':'#e8e2d0')}
 K.pool(W_/2,hz+8,W_*.4,14,'#f4eebc',low?.08:.14,3)},
quad(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 K.bands(0,base,nt?['#0a0c1c','#141430','#1e1c3a','#2a2440']:['#a8c8e0','#bcd4e0','#d4dcd8','#f0e4c8'],W_);
 for(let x=0;x<W_;x++){const h=16+Math.sin(x/19)*5+Math.sin(x/7)*3;R(x,base-h,1,h,nt?'#1e1820':['#c8402a','#e0a030','#a8502a'][(x/9|0)%3])}
 [[-6,90,'#8a3c24'],[100,70,'#9a4630'],[186,W_-180,'#8a3c24']].forEach(([x,w,c])=>{const top=base-44,bc=nt?sh(c,-80):c;R(x,top,w,base-top,bc);R(x-2,top-3,w+4,4,nt?'#2a2026':'#f0ebe0');
  for(const wx of[x+10,x+w-28]){R(wx,top+10,16,18,'#2a2030');R(wx+1,top+11,14,16,nt?'#e7c65a':'#8aa8bc');if(nt)K.pool(wx+8,top+19,10,10,'#ffcf80',.28,2)}});
 K.bands(hz+1,H,nt?['#2a2228','#2e262c','#322a30']:['#9a5a3a','#a2623e','#aa6a44'],W_);for(let i=0;i<40;i++){const x=K.hash(i,71)*W_|0,y=Math.round(hz+3+K.hash(i,72)*(H-hz-6));R(x,y,2,2,nt?'#4a2a20':['#c8402a','#e0a030'][i%2])}
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#ffcf80',.18,5)}}
};
BDRAW.booth=BDRAW.theater;BDRAW.greenroom=BDRAW.costume;BDRAW.main=BDRAW.quad;

const SZ=k=>{const A=B[k==='chamberlain2'?'chamberlain':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean or a spill isn't cut
// off; drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='chamberlain2',base=ph2?'chamberlain':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss at the arch, before the fight: its battle sprite a head taller than a townsperson
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('chamberlain',0,0),k=54/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=54;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:52,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
