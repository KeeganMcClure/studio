// Black Lantern · cases/golden-years-battle-art.js · Golden Years' battle art (spec 030 part B, Dec 3, 2026).
// Made the way Still Life's is (cases/still-life-battle-art.js, SLB): big head-on battle sprites with the light rim, both
// damage steps for every enemy (Art, Townsfolk and monsters, Wounded enemies), the case's painted battle backdrops
// (Combat, Basics, Backgrounds) and the boss's 64 x 64 talking portrait. All drawn in code. Art for this case only; it
// goes to the Asset Library's Golden Years page. Exposes window.GYB.
//   GYB.sprite(key, frame, step) -> cached canvas; frame 0/1 is the idle; step 0 unhurt, 1 at half HP, 2 at a quarter.
//      key: lusk, boyd, rudy (the office), pass1, pass2 (the depot's travelers), stray (the hall's stranger), porter, marm, host (the hall's roamers),
//      visitor, visitor2 (the boss's second phase). The clean-up agent is Still Harvest's (SHB).
//   GYB.size(key) -> [w, h]   GYB.portrait(ctx, open) draws THE VISITOR's face   GYB.mapSprite(blink) -> {c, ax, ay}
//   GYB.backdrop(place, {w, h, light, low, feet}) -> 'office', 'hall', 'r106' (the depot), 'yard'; any other place
//      gets Saguaro Wells' strip ('town')
window.GYB=(()=>{
const OL='#120c1c',D='#24141e',W='#f4efe6',MR='#5a1a22',PAL='#e6da8c',PALE='#ece6d6',PALED='#c8c0ae',TARN='#b8963a';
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
// a face that isn't one: smooth and pale like soap, two dots for eyes and a painted smile
function soapFace(L,cx,cy,rx,ry,smile=1){L.e(cx,cy,rx,ry,PALE);L.e(cx+rx*.35,cy+1,rx*.6,ry*.9,PALED);L.e(cx-2,cy-3,rx*.5,ry*.4,'#f8f4ea');
 L.p(cx-4,cy-2,D);L.p(cx+3,cy-2,D);if(smile){L.r(cx-5,cy+4,11,1,'#a83a4a');L.p(cx-6,cy+3,'#a83a4a');L.p(cx+6,cy+3,'#a83a4a')}}

// ================= THE ENEMIES =================
// Lusk's men in the office: Dwayne Lusk with a putter and too many teeth, Boyd the ex-deputy with his baton, Rudy from
// maintenance with a pipe wrench. People, and they look it.
function man(o){return{w:46,h:o.h||72,f(L,f){const s=o.sk,t=o.top,p=o.pants,y0=72-(o.h||72);
 L.r(14,46+y0*0,7,24,p);L.r(25,46,7,24,sh(p,-24));L.r(12,68,10,4,'#2a2018');L.r(24,68,10,4,'#2a2018');
 L.r(9,22,28,26,t);L.r(31,22,6,26,sh(t,-28));L.r(5,24+f,6,20,t);L.r(35,24-f,6,20,sh(t,-28));L.r(5,44+f,6,5,s);L.r(35,44-f,6,5,sh(s,-20));
 L.r(19,18,8,5,sh(s,-20));L.e(23,11,10,11,s);L.e(27,12,6,10,sh(s,-16));L.e(19,7,4,3,sh(s,14));
 eye(L,16,9,o.iris);eye(L,25,9,o.iris);o.extra(L,f,s,t)}}}
const lusk=man({sk:'#d89868',top:'#f4f0e6',pants:'#c8b890',iris:'#4a7a9a',extra(L,f,s){L.e(23,2,11,4,'#d8b25a');L.r(13,1,20,3,'#e8c870');
 L.r(14,15,18,5,MR);L.r(15,15,16,3,W);for(let x=15;x<31;x+=2)L.p(x,16,'#d8d4cc');           // the grin
 L.line(40,48-f,44,70,'#c8c8d0',2);L.r(42,68,6,3,'#c8c8d0');L.r(5,40,6,2,'#e8c84a')}});
const boyd=man({sk:'#e0a882',top:'#2a2a34',pants:'#5a5a64',iris:'#4a5a6a',extra(L,f,s){L.r(13,0,20,4,'#8a8a8a');L.r(16,16,14,1,MR);L.r(14,17,18,3,sh(s,-12));
 L.r(28,28,6,8,'#c8a040');L.r(9,46,28,3,'#1a1a20');L.line(38,44-f,44,24-f,'#14141a',3)}});       // a badge, a belt, the baton
const rudy=man({sk:'#c98e62',top:'#8a7a5a',pants:'#3a4a5a',iris:'#3a2418',h:70,extra(L,f,s){L.e(23,3,11,4,'#c83a2e');L.r(23,4,12,3,sh('#c83a2e',-30));L.r(17,15,12,2,'#1b1414');L.r(19,17,8,1,MR);
 L.r(10,28,8,4,'#f4f0e6');L.line(38,46-f,44,26-f,'#7a7a84',3);L.r(41,22-f,7,5,'#7a7a84')}});      // a name patch, the pipe wrench
// the depot's travelers: two passengers out of 1961 in good coats and hats, tickets in their hands, faces like soap
function passenger(o){return{w:44,h:76,f(L,f){const c=o.coat,cd=sh(c,-30);
 L.r(14,50,6,24,'#3a3036');L.r(24,50,6,24,'#2a2026');L.r(12,72,9,4,'#1a1418');L.r(23,72,9,4,'#1a1418');
 if(o.skirt){L.r(10,46,24,14,cd)}L.r(9,22,26,30,c);L.r(29,22,6,30,cd);L.r(20,22,4,20,o.inner);
 L.r(5,24,6,22,c);L.r(33,24,6,22,cd);L.r(4,44+f,7,5,PALED);L.r(33,44-f,7,5,PALED);L.r(33,40-f,8,4,'#f4ecd8');     // a ticket in one hand
 soapFace(L,22,12,9,10,0);
 if(o.skirt){L.e(22,3,13,3,o.hat);L.r(14,0,16,4,o.hat);L.r(28,1,4,2,'#c83a2e')}else{L.e(22,4,14,3,o.hat);L.r(13,-2,18,7,o.hat);L.r(13,3,18,2,sh(o.hat,-30))}
 if(o.watch)L.r(4,40+f,5,3,TARN)}}}
const pass1=passenger({coat:'#4a4a3a',inner:'#e8e0d0',hat:'#5a4a3a'}),pass2=passenger({coat:'#6a4a5a',inner:'#e8c0c8',hat:'#3a3036',skirt:1,watch:1});
// the stranger on the hall: a traveler in a heavy grey-blue wool coat, wrong for the desert
const stray=passenger({coat:'#3e4a5a',inner:'#d8d0c0',hat:'#24242c'});
// the hall's roamers: a depot porter pushing an empty luggage cart, a schoolmistress with a ruler, a variety-show host
const porter={w:60,h:74,f(L,f){const r='#8a2a2a';
 L.r(40,40,18,4,'#8a8a94');L.r(40,44,2,26,'#8a8a94');L.r(56,44,2,26,'#8a8a94');L.e(42,70,3,3,'#2a2a30');L.e(56,70,3,3,'#2a2a30');L.r(40,64,18,2,'#6a6a74');   // the cart
 L.r(12,48,7,24,'#2a2a34');L.r(22,48,7,24,'#1e1e26');L.r(10,70,10,4,'#1a1418');L.r(21,70,10,4,'#1a1418');
 L.r(8,22,26,28,r);L.r(28,22,6,28,sh(r,-30));for(let y=26;y<46;y+=5)L.p(21,y,TARN);L.r(32,28,10,6,r);L.r(40,36+f,4,6,PALED);L.r(4,26,6,20,r);
 soapFace(L,21,12,9,10);L.r(11,0,20,6,'#c83a2e');L.r(10,5,22,2,'#1a1418');L.r(17,1,8,3,TARN)}};
const marm={w:40,h:80,f(L,f){const g='#5a5a64',gd=sh(g,-26);
 L.r(10,34,22,40,g);L.r(26,34,6,40,gd);L.r(12,74,7,6,'#1a1418');L.r(22,74,7,6,'#1a1418');L.r(10,22,22,14,g);L.r(18,22,6,4,'#f4f0e6');
 L.r(4,24,6,22,g);L.r(32,24,6,20,gd);L.r(4,46,6,5,PALED);L.line(34,44-f,38,14-f,'#c8a040',2);for(let y=18;y<44;y+=4)L.p(37,y-f,'#3a3036');   // the ruler
 soapFace(L,21,12,8,10,0);L.r(17,15,9,1,'#a83a4a');L.e(21,3,10,4,'#6a6a6a');L.e(21,-1,5,4,'#6a6a6a');for(const x of[14,24])L.r(x,9,6,4,'#3a3036');L.r(20,10,2,1,'#3a3036')}};   // a bun, wire glasses
const host={w:48,h:74,f(L,f){const o='#d8742a',od=sh(o,-30);
 L.r(14,48,7,24,od);L.r(25,48,7,24,sh(od,-14));L.r(12,70,10,4,'#2a1a12');L.r(24,70,10,4,'#2a1a12');
 L.r(9,22,28,28,o);L.r(31,22,6,28,od);L.line(14,22,20,36,'#f4e0a0',2);L.line(32,22,26,36,'#f4e0a0',2);L.r(20,22,6,14,'#f4f0e6');L.r(21,24,4,3,'#3a2a5a');
 L.r(4,24,6,22,o);L.r(36,22-f,6,14,od);L.r(36,14-f,6,5,PALED);L.r(38,4-f,3,10,'#2a2a30');L.e(39,3-f,3,3,'#8a8a94');     // the microphone, held up
 soapFace(L,22,12,9,10);L.e(22,2,10,3,'#3a2414');L.r(13,0,18,4,'#3a2414');L.p(16,14,'#ffffff')}};
// the Visitor: a tall man in a Sunday suit too heavy for May, hat in his hands, a pallid mask with a painted kind smile.
// Phase 2: the hat on, the smile wider, the suit's yellow lining showing through tears.
const visitor={w:72,h:132,f(L,f,ph2){const s='#2e2a34',sd='#1e1a24',lin=TARN;
 L.r(22,84,11,44,s);L.r(38,84,11,44,sd);L.r(19,126,15,6,'#120e14');L.r(37,126,15,6,'#120e14');
 L.r(16,34,40,54,s);L.r(46,34,10,54,sd);L.line(30,34,36,60,'#4a4452',2);L.line(42,34,36,60,'#18141e',2);L.r(33,34,6,22,'#e8e2d4');L.r(35,36,2,20,'#5a1a22');
 L.r(8,38,9,40,s);L.r(55,38,9,40,sd);L.r(7,76,10,7,PALED);L.r(55,76,10,7,PALED);
 if(ph2){L.r(18,56,8,14,lin);L.r(48,44,6,20,lin);L.r(24,80,6,8,lin);for(let i=0;i<6;i++)L.p(19+i,56+i*2,sh(lin,-30))}
 else{L.e(36,82,16,4,'#3a3440');L.e(36,80,10,6,'#2e2a34');L.r(26,80,20,2,'#5a1a22')}            // his hat, held in front of him
 L.r(31,28,10,7,PALED);L.e(36,16,13,16,PALE);L.e(41,17,8,14,PALED);L.e(31,10,6,6,'#f8f4ea');
 L.r(29,13,4,2,D);L.r(40,13,4,2,D);L.p(30,12,'#ffffff');L.p(41,12,'#ffffff');
 const w=ph2?20:14;L.r(36-(w>>1),23,w,2,'#a83a4a');L.p(36-(w>>1)-1,22,'#a83a4a');L.p(36+(w>>1),22,'#a83a4a');if(ph2)L.r(36-(w>>1)+2,25,w-4,1,'#6a1a2a');
 if(ph2){L.e(36,2,20,4,'#2e2a34');L.r(25,-6,22,9,'#2e2a34');L.r(25,1,22,2,lin)}else{L.e(36,2,13,4,'#4a3a2a');L.r(23,0,26,3,'#4a3a2a')}   // hat on; or combed hair
 if(f)L.p(36,8,'#ffffff')}};
const B={lusk,boyd,rudy,pass1,pass2,stray,porter,marm,host,visitor};

// ================= WOUNDED ENEMIES (Art, Wounded enemies) =================
// Two steps: at half HP and at a quarter. Lusk's men are people and bleed. Anything out of the past rooms flakes like
// old paint and goes see-through at the edges; the Visitor's suit tears to the yellow and the mask cracks.
const WPAD=8,BLOOD='#6e121c',BLOODW='#a8202c';
const inBlob=(x,y,cx,cy,rx,ry,sd)=>{const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry,t=Math.atan2(b,a),r=1+.22*Math.sin(5*t+sd)+.12*Math.sin(9*t+sd*2.3);return a*a+b*b<=r*r};
const blob=(L,cx,cy,rx,ry,sd,fn)=>{for(let y=Math.floor(cy-ry*1.4);y<=cy+ry*1.4;y++)for(let x=Math.floor(cx-rx*1.4);x<=cx+rx*1.4;x++)if(inBlob(x,y,cx,cy,rx,ry,sd))fn(x,y)};
const Wk={
 bite(L,cx,cy,rx,ry,sd=1){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,null)})},
 stain(L,cx,cy,rx,ry,sd=3){blob(L,cx,cy,rx,ry,sd,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOOD)});blob(L,cx-rx*.15,cy-ry*.2,rx*.5,ry*.5,sd+1,(x,y)=>{if(L.g(x,y))L.p(x,y,BLOODW)})},
 drip(L,x,y,n,c=BLOOD){for(let j=0;j<n;j++)for(const i of[0,1])if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
 // flaking: pixels at random go pale, then go
 flake(L,amt,sd){for(let y=0;y<L.h;y++)for(let x=-L.ox;x<L.w+L.ox;x++){if(!L.g(x,y))continue;const k=hsh(x,y,sd);if(k<amt*.5)L.p(x,y,null);else if(k<amt)L.p(x,y,PAL)}},
 lean(L,dx,y0,y1){const W_=L.W,d=L.d;for(let y=0;y<y1;y++){const s=Math.round(dx*Math.min(1,(y1-y)/Math.max(1,y1-y0)));if(!s)continue;const row=d.slice(y*W_,y*W_+W_);for(let x=0;x<W_;x++){const sx=x-s;d[y*W_+x]=sx>=0&&sx<W_?row[sx]:null}}},
 cut(L,x,y,w,h){for(let j=0;j<h;j++)for(let i=0;i<w;i++)L.p(x+i,y+j,null)}
};
const person=(L,s)=>{if(s===1){Wk.stain(L,24,32,4,4,3);Wk.drip(L,23,35,7);Wk.lean(L,-1,8,24)}
 else{Wk.stain(L,24,32,6,6,3);Wk.drip(L,21,38,9);Wk.drip(L,27,38,12);Wk.stain(L,20,12,3,2,2);Wk.lean(L,-3,8,40)}};
const past=(L,s,cx,h,sd)=>{Wk.flake(L,s>1?.16:.07,sd);if(s>1){Wk.bite(L,cx+10,h*.4,5,7,sd);Wk.lean(L,3,4,h*.7)}else Wk.lean(L,1,4,h*.5)};
const WOUND={lusk:person,boyd:person,rudy:person,pass1:(L,s)=>past(L,s,22,76,2),pass2:(L,s)=>past(L,s,22,76,5),stray:(L,s)=>past(L,s,22,76,3),porter:(L,s)=>past(L,s,21,74,7),marm:(L,s)=>past(L,s,21,80,8),host:(L,s)=>past(L,s,22,74,9),
 visitor(L,s,f,ph2){blob(L,30,60,6,8,4,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});L.line(32,6,38,26,'#8a8270');if(s>1){blob(L,48,70,8,12,6,(x,y)=>{if(L.g(x,y))L.p(x,y,TARN)});Wk.bite(L,40,10,4,6,3);Wk.flake(L,.08,5);Wk.lean(L,4,10,90)}else Wk.lean(L,2,10,60)}
};

// ================= THE BOSS'S PORTRAIT (it talks) =================
// The pallid mask under a Sunday hat, a kind painted smile. Open: the smile doesn't move; a dark line opens under it.
function portraitLayer(open){const L=Ly(64,64);
 L.e(32,64,30,14,'#2e2a34');L.e(30,62,26,12,'#3a3440');L.r(28,50,8,14,'#e8e2d4');L.r(31,52,2,12,'#5a1a22');
 L.e(32,32,17,21,PALE);L.e(38,34,10,18,PALED);L.e(26,24,6,7,'#f8f4ea');
 L.r(23,29,6,2,D);L.r(36,29,6,2,D);L.p(24,28,'#ffffff');L.p(37,28,'#ffffff');
 L.r(21,40,22,2,'#a83a4a');L.p(20,39,'#a83a4a');L.p(43,39,'#a83a4a');if(open){L.r(24,43,16,2,'#2a2030');L.r(26,45,12,1,'#4a3a40')}
 L.e(32,12,26,4,'#2e2a34');L.r(16,0,32,12,'#2e2a34');L.r(16,9,32,2,TARN);
 return L}
const pc={};
function portrait(ctx,open){const k=open?1:0;if(!pc[k]){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');
  const g=x.createRadialGradient(22,18,4,32,32,46);g.addColorStop(0,'#5a4a30');g.addColorStop(1,'#1a140e');x.fillStyle=g;x.fillRect(0,0,64,64);
  x.fillStyle='rgba(244,226,150,.14)';x.fillRect(0,0,64,10);blit(x,portraitLayer(k));pc[k]=c}
 ctx.clearRect(0,0,64,64);ctx.drawImage(pc[k],0,0)}

// ================= BATTLE BACKDROPS (Combat, Basics, Backgrounds) =================
// Head-on at battle scale: Lusk's office ('office': paneling, the blinds, the golf trophy), the hall at night ('hall':
// doors with the wrong light under them, the handrail, the night lights), the depot ('r106': the departures board, the
// station clock, terrazzo), the yard ('yard': a 1955 afternoon, the windmill, the house's back, the stock tank) and the
// strip ('town', anywhere else). Low SAN shrinks the lights; battle.js lays the sour over it.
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
office(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#6a4a32');for(let x=0;x<W_;x+=10){R(x,0,1,hz,'#4a3424');R(x+5,0,1,hz,'#7a5a3e')}
 const bx=W_*.55;R(bx,8,64,34,'#3a3036');R(bx+2,10,60,30,'#e8dcb0');for(let y=10;y<40;y+=3)R(bx+2,y,60,1,'#c8b890');K.pool(bx+32,25,40,26,'#fff0c0',low?.18:.3,3);
 R(W_*.14,10,26,20,'#3a2a1a');R(W_*.14+2,12,22,16,'#f0ead8');R(W_*.3,hz-30,8,6,'#c8a040');R(W_*.3+2,hz-24,4,10,'#c8a040');R(W_*.28,hz-14,12,4,'#5a3a24');
 R(W_*.06,hz-40,30,40,'#8a8a94');for(let j=0;j<4;j++)R(W_*.06+2,hz-37+j*10,26,8,'#9a9aa4');
 K.bands(hz+1,H,['#6a5a4a','#705f4e','#766552'],W_);for(let i=0;i<30;i++){const x=K.hash(i,31)*W_|0,y=Math.round(hz+3+K.hash(i,32)*(H-hz-6));R(x,y,3,1,'#5a4a3a')}},
hall(K,W_,H,hz,o){const R=K.R,low=o.low,cols=['#ffe2a8','#e0f0ff','#ffb060',null];
 R(0,0,W_,hz,'#3a4440');R(0,hz*.55,W_,hz*.45,'#2e3834');
 for(let i=0;i<4;i++){const x=W_*.08+i*W_*.24;R(x,hz-46,30,46,'#5a4a3a');R(x+2,hz-44,26,44,'#6a5a48');R(x+22,hz-24,3,3,'#c8c8d0');
  const c=cols[i];if(c){R(x,hz-2,30,2,c);K.pool(x+15,hz,low?14:22,6,c,.5,3)}}
 R(0,hz-22,W_,3,'#9ab0b4');for(const x of[W_*.2,W_*.7]){R(x,hz-14,4,3,'#c8d8c0');K.pool(x+2,hz-12,12,8,'#e4f4e0',.3,2)}
 K.bands(hz+1,H,['#4a544e','#4e5852','#525c56'],W_);for(let i=0;i<30;i++){const x=K.hash(i,41)*W_|0,y=Math.round(hz+3+K.hash(i,42)*(H-hz-6));R(x,y,4,1,'#5e6a62')}
 const k=low?.65:1;K.pool(W_/2,H+4,110*k,(H-hz)*.6*k,'#e4f4e0',.12,4)},
r106(K,W_,H,hz,o){const R=K.R,low=o.low;
 R(0,0,W_,hz,'#d0d8cc');R(0,hz*.6,W_,hz*.4,'#8a9a8a');
 const dx=W_*.1;R(dx,6,80,36,'#14121a');for(let i=0;i<4;i++)R(dx+4,10+i*8,60-i*6,4,i===2?'#e8e0c8':'#c8a040');
 const cx=W_*.62;K.ell(cx,22,16,16,'#3a3036');K.ell(cx,22,13,13,'#f4f0e0');R(cx,12,1,10,'#2a2430');R(cx-6,22,6,1,'#2a2430');
 R(W_*.8,hz-40,40,40,'#6a4a2a');for(let gx=W_*.8;gx<W_*.8+40;gx+=4)R(gx,hz-36,1,20,'#b8903a');K.pool(W_*.8+20,hz-26,24,20,'#f0e0a0',low?.2:.35,3);
 K.bands(hz+1,H,['#e0d8c8','#d8d0c0','#e6dece'],W_);for(let i=0;i<60;i++){const x=K.hash(i,51)*W_|0,y=Math.round(hz+3+K.hash(i,52)*(H-hz-6));R(x,y,1,1,['#6a6a7a','#b85a3a','#4a6a5a'][i%3])}},
yard(K,W_,H,hz,o){const R=K.R,low=o.low,base=hz-6;
 K.bands(0,base,['#e8a060','#eeb070','#f2c080','#f4d090','#f6dca0'],W_);
 for(let x=0;x<W_;x++){const h=8+Math.sin(x/23)*4+Math.sin(x/9)*2;R(x,base-h,1,h,'#a87a6a')}
 // the back of the house on the left with its screen door lit; the windmill on the right, not turning
 R(0,base-50,W_*.36,50,'#f0ead8');for(let y=base-50;y<base;y+=3)R(0,y,W_*.36,1,'#d8d0c0');R(-4,base-60,W_*.36+8,10,'#7a5a4a');
 R(W_*.2,base-34,16,34,'#5a4a3a');R(W_*.2+2,base-32,12,32,'#ffe2a8');K.pool(W_*.2+8,base-14,18,16,'#ffe2a8',.35,3);
 const wx=W_*.78;for(let y=base-70;y<base;y++){const t=(y-base+70)/70;R(wx-3-t*10,y,1,1,'#6a6a72');R(wx+3+t*10,y,1,1,'#6a6a72')}
 for(let i=0;i<12;i++){const a=i/12*6.283;K.line(wx,base-74,wx+Math.cos(a)*16,base-74+Math.sin(a)*16,i%2?'#a8a8b0':'#d8d8e0')}R(wx+2,base-77,16,4,'#c8c8d0');
 // the stock tank low in the middle, grey water that doesn't reflect the sky
 R(W_*.42,hz-12,W_*.22,12,'#a8b0b4');R(W_*.42,hz-12,W_*.22,3,'#5e646a');
 K.bands(hz+1,H,['#c8a878','#c0a070','#b89868'],W_);for(let i=0;i<50;i++){const x=K.hash(i,61)*W_|0,y=Math.round(hz+3+K.hash(i,62)*(H-hz-6));R(x,y,2,1,'#a08058')}
 const k=low?.65:1;K.pool(W_/2,-10,W_*.6*k,hz*.9*k,'#ffd890',.18,4)},
town(K,W_,H,hz,o){const R=K.R,nt=o.light!=='day',low=o.low,base=hz-4;
 K.bands(0,base,nt?['#0a0c1c','#141430','#1e1c3a','#2a2440']:['#bcd4e0','#cadcde','#dce4dc','#f4ecd8'],W_);
 for(let x=0;x<W_;x++){const h=14+Math.sin(x/31)*6+Math.sin(x/11)*3;R(x,base-h,1,h,nt?'#241e34':'#a88a8a')}
 [[-6,88,'#d6bf98'],[90,80,'#b45f3a'],[176,W_-170,'#d6bf98']].forEach(([x,w,c])=>{const top=base-40,bc=nt?sh(c,-100):c;R(x,top,w,base-top,bc);R(x-2,top-3,w+4,4,nt?sh('#b45f3a',-90):'#b45f3a');
  for(const wx of[x+10,x+w-30]){R(wx,top+12,18,14,'#2a2030');R(wx+1,top+13,16,12,nt?'#e7c65a':'#8aa8bc');if(nt)K.pool(wx+9,top+19,12,10,'#ffcf80',.3,2)}});
 K.bands(hz+1,H,nt?['#2a2834','#2e2c38','#32303c']:['#9a948c','#a29c94','#aaa49c'],W_);
 if(nt){const k=low?.65:1;K.pool(W_/2,H+4,118*k,(H-hz)*.7*k,'#ffcf80',.2,5)}}
};
BDRAW.r104=BDRAW.yard;   // a fight that starts from Edna's kitchen looks out on the yard

const SZ=k=>{const A=B[k==='visitor2'?'visitor':k];return A?[A.w,A.h]:[16,16]};
const cache=new Map();
// step: 0 unhurt, 1 at half HP, 2 at a quarter. A wounded sprite is 8 px wider each side so a lean or a spill isn't cut
// off; drawn centred, so it stays put, and the same height, so the feet stay on the ground.
function sprite(k,frame,step){step=step|0;const ph2=k==='visitor2',base=ph2?'visitor':k,key=k+(frame?1:0)+':'+step;let c=cache.get(key);if(c)return c;const A=B[base];if(!A)return null;
 const L=Ly(A.w,A.h,step?WPAD:0);A.f(L,frame?1:0,ph2);if(step){Wk.cut(L,-WPAD,0,WPAD,A.h);Wk.cut(L,A.w,0,WPAD,A.h);if(WOUND[base])WOUND[base](L,step,frame?1:0,ph2)}
 c=document.createElement('canvas');c.width=L.W;c.height=A.h;blit(c.getContext('2d'),L);cache.set(key,c);return c}
// the boss in the yard, before the fight: its battle sprite at a little over a townsperson's height
let mapC=null;
function mapSprite(){if(!mapC){const s=sprite('visitor',0,0),k=50/s.height,c=document.createElement('canvas');c.width=Math.round(s.width*k);c.height=50;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(s,0,0,c.width,c.height);mapC={c,ax:Math.round(c.width/2),ay:48,noShadow:false}}
 return mapC}
return{B,sprite,size:SZ,portrait,backdrop,mapSprite};
})();
