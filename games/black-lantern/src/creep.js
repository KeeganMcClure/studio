// Black Lantern · creep.js · the yellow creep (spec 034, kit 25; Bible, Art, Season 2 look). Exposes window.BLC.
// Season 2's slow wrongness, for any Season 2 case or agency case to put on top of its own art: lamp and window light
// pulled from warm mustard toward tarnished and pallid, a faint yellow film over the scene at night, and small dressing
// pieces drawn fresh in code (my own chalk marks, a playbill, a yellow ribbon, a yellow rag). Five strengths: early,
// early to middle, middle, middle to late (added Dec 3, 2026 for Phase Four) and late; each case spec names its own. Drawn only from Chambers' public-domain book and our own
// mockup: never the Yellow Sign as anyone else drew it, nothing from later works.
// The creep sits on top of a case's light and never under the lead's lantern: the lantern's circle stays clear of the
// film, and text, the HUD, people and usable things are never hidden (the film is faint and the dressing is small).
// The low-SAN sour still goes on top of it (engine.js drawWorld).
//
//   BLC.COL                      the Season 2 look's colors: tarnished, pallid, glow (pallid glow), bruise, lake
//   BLC.level(name)              a strength's numbers: {lamp, film, pools} (name: 'early', 'earlyMid', 'middle', 'midLate', 'late')
//   BLC.lamp(hex, name)          a lamp's or a lit window's color with the creep in it (for a case's paint and props)
//   BLC.fx(ctx, o, name)         call from a case's art fx after the light pass: at night, the film (clear round the
//                                lantern) and the lamps' pools tinted; by day nothing
//   BLC.sign(g, kind, x, y, o)   draws one dressing piece straight onto a still layer or a wall, in canvas pixels:
//                                'chalk' (o.shape 0, 1 or 2), 'playbill' (o.w, o.h; in a window, o.glass), 'ribbon', 'rag'
// Needs nothing but a canvas; loaded after home.js and before the cases (index.html).
window.BLC=(()=>{
const COL={tarnished:'#b0962e',pallid:'#e6da8c',glow:'#f4eebc',bruise:'#120d14',lake:'#56636a'};
const LEVELS={early:{lamp:.38,film:.045,pools:.08},earlyMid:{lamp:.52,film:.07,pools:.11},middle:{lamp:.68,film:.1,pools:.15},midLate:{lamp:.76,film:.125,pools:.175},late:{lamp:.85,film:.15,pools:.2}};
const level=n=>LEVELS[n]||LEVELS.early;
const rgb=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]};
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>v+(B[i]-v)*t))};
const rgba=(h,a)=>{const c=rgb(h);return`rgba(${c[0]},${c[1]},${c[2]},${a})`};
// a lamp or a lit window: bright light goes pallid, dim light goes tarnished
function lamp(h,name){const k=level(name).lamp,[r,g,b]=rgb(h),bright=(r+g+b)/765;return mix(h,bright>.62?COL.pallid:COL.tarnished,k)}
// ---- the film and the pools, after the light pass ----
let buf=null;
function fx(ctx,o,name){if(!o||!o.night)return;const L=level(name),W=ctx.canvas.width,H=ctx.canvas.height;
 // each lamp's pool on the ground goes a little tarnished
 ctx.globalCompositeOperation='lighter';
 (o.pools||[]).forEach(([x,y,r])=>{const rr=(r||26)*.9;if(x+rr<0||y+rr<0||x-rr>W||y-rr>H)return;const gr=ctx.createRadialGradient(x,y,0,x,y,rr);
  gr.addColorStop(0,rgba(COL.tarnished,L.pools));gr.addColorStop(1,rgba(COL.tarnished,0));ctx.fillStyle=gr;ctx.fillRect(x-rr,y-rr,rr*2,rr*2)});
 ctx.globalCompositeOperation='source-over';
 // the film: a faint pallid haze over everything, slowly breathing, with the lantern's circle left clear
 if(!buf)buf=document.createElement('canvas');if(buf.width!==W||buf.height!==H){buf.width=W;buf.height=H}
 const b=buf.getContext('2d'),breathe=1+Math.sin((o.now||0)/2300)*.18;
 b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.fillStyle=rgba(COL.pallid,L.film*breathe);b.fillRect(0,0,W,H);
 const lr=o.lantern||0;if(lr>0&&typeof G!=='undefined'){const lx=G.px+8-o.camx,ly=G.py+6-o.camy;b.globalCompositeOperation='destination-out';
  const gr=b.createRadialGradient(lx,ly,0,lx,ly,lr);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.6,'rgba(0,0,0,.8)');gr.addColorStop(1,'rgba(0,0,0,0)');b.fillStyle=gr;b.fillRect(lx-lr,ly-lr,lr*2,lr*2);
  b.globalCompositeOperation='source-over'}
 ctx.drawImage(buf,0,0)}
// ---- the dressing ----
const R=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
// chalk: three marks of our own, a hand's width across, in old yellow chalk. 0 a broken ring with a tail, 1 a hooked
// stroke over two dots, 2 three short slants under a bar. None of them is anyone's sign.
const CHALK=[
 ['01110','10001','10000','10001','01110','00010','00001'],
 ['11110','00001','00110','01000','01000','00000','01010'],
 ['11111','00000','10010','01001','00100','10010','01001']];
function sign(g,kind,x,y,o={}){
 if(kind==='chalk'){const m=CHALK[(o.shape|0)%3],c=o.col||'#d8cc8a';m.forEach((row,j)=>[...row].forEach((v,i)=>{if(v==='1')R(g,x+i,y+j,1,1,(i+j)%3?c:rgba(c,.6))}));return}
 if(kind==='playbill'){const w=o.w||8,h=o.h||11;R(g,x-1,y-1,w+2,h+2,'#2a2030');R(g,x,y,w,h,'#e8dcb8');R(g,x,y,w,3,o.glass?COL.tarnished:COL.pallid);R(g,x+1,y+1,w-2,1,'#2a2030');
  for(let j=5;j<h-1;j+=2)R(g,x+1,y+j,w-2-((j*3)%3),1,'#8a7a6a');R(g,x+w-2,y+h-3,2,2,'#c8b888');return}
 if(kind==='ribbon'){const c=o.col||'#d8b830';R(g,x,y,5,2,c);R(g,x+2,y,1,2,'#a88a20');R(g,x+1,y+2,1,4,c);R(g,x+3,y+2,1,3,c);R(g,x,y+6,1,1,c);R(g,x+4,y+5,1,1,c);return}
 if(kind==='rag'){const c=o.col||'#c8a838';R(g,x,y,4,1,'#6a5a3a');R(g,x+1,y+1,4,3,c);R(g,x+2,y+4,2,2,c);R(g,x+2,y+1,1,4,'#a88a28');R(g,x+4,y+6,1,1,c)}}
return{COL,LEVELS,level,lamp,fx,sign,mix};
})();
