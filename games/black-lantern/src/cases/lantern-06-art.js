// Black Lantern · cases/lantern-06-art.js · LANTERN 06's art (spec 027 over specs 014 and 015, part A, Dec 3, 2026).
// Exposes window.L06A. SPOILERS: art for the finale. Art for this case only (Bible, Art, Direction: one case, one set).
// Generic pieces come from the Shared Shelf (engine/shelf.js: a street light, cars, a dumpster, a counter, booths, a
// chain-link fence, floors, inner walls, asphalt, concrete, stage boards, rain), painted with Black Lantern's palette.
// Everything else is drawn here: the overpass, the shop and its rooms, the back room as a set, the grey shore, the road
// of stones, the King's hall, the townsfolk on the map and in the dialog box, Big Hat's briefing place and the keepsake.
// Season 2's yellow creep goes on top from creep.js (window.BLC) at the case's strength (always late: the finale).
// Carcosa is drawn from the Season 2 look (Art, Season 2 look; spec 034, kit 26's description) as this case's own art:
// grey water with no sky in it, black stars, two low suns, dark towers with tatters, and things from home (the shop's
// payphone in the shallows, the lot's street light half-sunk by the stage).
// Late November off I-5 in southwest Washington: rain, wet asphalt, concrete under the overpass, blackberry bramble,
// brick and plate glass, a donut on a pole.
//
//   L06A.paint(M)             the map's still layer -> {c, glows}; L06A.props(M) its standing pieces, sorted with people
//   L06A.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   L06A.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   L06A.fx(ctx, o)           after the light pass: the rain, the trucks' lights on the overpass, then the yellow creep
//   L06A.stage                Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
const L06_ACCENT={brick:'#8a4a3a',brickD:'#6a3428',glass:'#7a96aa',conc:'#9a988e',concD:'#6a6a64',bramble:'#2e4a2e',
 tarnished:'#b0962e',pallid:'#e6da8c',glow:'#f4eebc',bruise:'#120d14',grey:'#56636a',plum:'#2a2030'};
window.L06A=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=L06_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'late';
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
const sm=t=>t*t*(3-2*t);
function vn(x,y,s,seed){const gx=Math.floor(x/s),gy=Math.floor(y/s),fx=sm(x/s-gx),fy=sm(y/s-gy);
 const a=hsh(gx,gy,seed),b=hsh(gx+1,gy,seed),c=hsh(gx,gy+1,seed),d=hsh(gx+1,gy+1,seed);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
let CUR=null;
// wet asphalt: darker, with puddles that hold the sky (or the lamps at night)
function wetAsphalt(x,y){const c=K.asphalt(x,y,T),m=vn(x,y,13,6101)*.6+vn(x,y,41,6102)*.4;if(m>.8)return CUR&&isNight(CUR)?shade(c,.06):'#646c76';if(m>.77)return shade(c,-.14);return shade(c,-.06)}
function greyLake(x,y){const n=hsh(x>>3,y,6111);return(y%7===0&&n<.35)?'#5c6970':n<.04?'#525e64':A.grey}
function shingle(x,y){const n=hsh(x>>1,y>>1,6121),m=vn(x,y,9,6122);return n<.25?'#7a7a76':n<.5?'#8a8a84':n<.72?'#6a6a68':m>.7?'#9a9890':'#7e7e7a'}
// the road of stones: flat slabs, worn pale down the middle
function flags(x,y){const bx=Math.floor((x+((y>>4)%2)*8)/16),by=y>>3,n=hsh(bx,by,6131),edge=((x+((y>>4)%2)*8)%16===0)||(y%8===0);
 if(edge)return'#4a4a48';const mid=Math.abs((y%48)-24)<10;return n<.3?'#7a7872':n<.6?'#86847c':mid?'#9a978e':'#6e6c66'}
function quarry(x,y){const e=(x%8===0)||(y%8===0),n=hsh(x>>3,y>>3,6141);return e?'#6a3a2a':n<.3?'#a85a3e':n<.7?'#b0623e':'#9a5236'}
function darkLino(x,y){const n=hsh(x>>3,y>>3,6151);return(x>>3)%2===(y>>3)%2?(n<.5?'#23283c':'#262b40'):(n<.5?'#1b1f33':'#1e2236')}
function blackStone(x,y){const n=hsh(x>>2,y>>2,6161),e=(x%24===0)||(y%24===0);return e?'#0a080c':n<.3?'#1a1620':n<.7?'#201a26':'#26202c'}
function mud(x,y){const n=hsh(x>>1,y>>1,6171);return n<.3?'#4a3a2a':n<.7?'#5a4632':'#3e3024'}
const GP={a:wetAsphalt,',':(x,y)=>shade(K.concrete(x,y,T),-.06),m:mud,v:(x,y)=>K.floor(x,y,T,'lino'),q:quarry,n:darkLino,
 e:shingle,z:greyLake,r:flags,b:(x,y)=>K.stageBoards(x,y,T,{bare:1}),h:blackStone};
const SOFT=new Set(['e']);
const WET=new Set(['z']);
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+(M.set||'')+lvl(M);if(still[key])return still[key];
 return withCreep(M,()=>{CUR=M;
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.a)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // the grey lake's edge: a dark wet line, no lapping (it doesn't move)
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty);if(!WET.has(a))continue;const b=at(M,tx,ty+1);
  if(b&&!WET.has(b)){F(g,tx*T,ty*T+T-2,T,2,'#3a4248');F(g,tx*T,ty*T+T,T,1,'#4a4e50')}}
 // curbs where the sidewalk meets the lot
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#c8c4b8');F(g,tx*T,ty*T+T-1,T,1,'#2a2a30')}}
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(20,16,24,.26)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 CUR=null;return still[key]={c,glows}});
}
const BACK=new Set(['room','overpass','csky','stalls','stage','pier','fogedge','footlights','hangings','bramble']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(20,16,24,.32)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(20,16,24,.15)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect;K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(y+(h-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(x+(w-tw)/2),top+i*lh,ink,k)})}
const textC=(g,t,cx,y,col,k=1)=>K.signText(g,t,Math.round(cx-K.signWidth(t,k)/2),y,col,k);
function sun(g,x,y,r,col,glow){for(let i=4;i>0;i--){g.fillStyle=`rgba(${RGB(glow).join(',')},${.07*i})`;g.beginPath();g.arc(x,y,r+i*3,0,6.283);g.fill()}
 g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.fillStyle=glow;g.beginPath();g.arc(x-r*.3,y-r*.3,r*.45,0,6.283);g.fill()}
// a lit or dark plate-glass window: by day the grey sky in it, by night the lit shop (creep-tinted) or nothing
function plate(g,x,y,w,h,M,on,glows){const N=isNight(M);F(g,x-1,y-1,w+2,h+2,'#3a3a40');
 if(!N){F(g,x,y,w,h,A.glass);F(g,x,y,w,3,'#a8bccb');for(let i=0;i<w;i+=9)F(g,x+i+2,y+4,1,h-6,'rgba(220,232,240,.5)')}
 else{F(g,x,y,w,h,on?CR.lamp('#f0d890',lvl(M)):'#12141c');if(on)glows.push([x+w/2,y+h/2,T*1.6,.4])}
 F(g,x,y+h-3,w,3,'#2a2a30')}
const STILL={
 // ---- the I-5 overpass: the deck's edge and its underside, a guardrail on top; trucks pass in fx ----
 overpass(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);
  const sky=g.createLinearGradient(0,0,0,12);sky.addColorStop(0,N?'#0a0c16':'#8a96a0');sky.addColorStop(1,N?'#141826':'#a8b2b8');g.fillStyle=sky;g.fillRect(x0,0,x1-x0,12);
  F(g,x0,10,x1-x0,4,N?'#3a3c40':'#b8b6ac');for(let x=x0;x<x1;x+=14)F(g,x,6,2,5,N?'#3a3c40':'#8a8a84');F(g,x0,6,x1-x0,2,N?'#4a4c50':'#c8c6bc');   // the rail
  F(g,x0,14,x1-x0,10,N?'#2e3034':'#a09e94');F(g,x0,14,x1-x0,1,N?'#4a4a4e':'#c8c6bc');for(let x=x0+6;x<x1;x+=40)F(g,x,16,22,5,N?'#262830':'#8a8880');   // the deck's face
  F(g,x0,24,x1-x0,fb-24,N?'#14151a':'#4a4a4c');for(let x=x0;x<x1;x+=24)F(g,x,24,3,fb-24,N?'#101116':'#3e3e40');   // the underside, girders
  for(let x=x0+10;x<x1;x+=56)F(g,x,fb-8,1,8,'rgba(150,170,180,.5)')},   // drips
 // ---- the shop: brick below, plate glass, a flat roof with a sign on its face ----
 shop(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),on=M.ph===0;
  F(g,x0,y0+8,x1-x0,20,'#4a4440');F(g,x0,y0+8,x1-x0,2,'#6a645e');F(g,x0-2,y0+26,x1-x0+4,4,'#2a2624');   // the flat roof's parapet
  F(g,x0+2,y0+30,x1-x0-4,fb-y0-30,A.brick);for(let y=y0+32;y<fb;y+=4)for(let x=x0+2+((y/4|0)%2)*4;x<x1-2;x+=8)F(g,x,y,7,3,[A.brick,A.brickD,'#9a5444'][hsh(x,y,6201)*3|0]);
  // the sign across the face: EXIT 52 DONUTS, the S buzzing
  const sc=N?CR.lamp('#ff9a6a',lvl(M)):'#c84a2a';F(g,x0+40,y0+12,x1-x0-80,13,'#1a1418');textC(g,'EXIT 52 DONUTS',(x0+x1)/2,y0+15,sc);if(N)glows.push([(x0+x1)/2,y0+18,T*2.4,.4]);
  // plate glass along the front, the doors at tiles 8 and 17
  plate(g,x0+8,fb-62,4*T-14,40,M,on,glows);plate(g,9*T+4,fb-62,7*T-6,40,M,on,glows);
  for(const[tx,col,lab]of[[8,'#3a3a40',null],[17,'#5a5a5e','EMPLOYEES']]){const x=tx*T+1;F(g,x-1,fb-30,T,30,'#2a2a2e');F(g,x,fb-29,T-2,29,col);
   if(lab){F(g,x+2,fb-24,T-6,5,'#e8e4d8');K.signText(g,'STAFF',x+2,fb-24,'#3a3a40')}else{F(g,x+2,fb-27,T-6,14,on&&N?CR.lamp('#f0d890',lvl(M)):N?'#12141c':A.glass);F(g,x+T-6,fb-14,2,2,'#c8c8c8')}}
  if(M.ph>0){F(g,8*T+3,fb-24,10,8,'#f0ece0');K.signText(g,'GO',8*T+4,fb-23,'#c83a2a')}   // CLOSED FOR THANKSGIVING, taped in the door
  // the awning over the windows
  for(let x=x0+6;x<x1-6;x+=8){F(g,x,fb-70,8,6,(x/8|0)%2?'#c83a3a':'#f0ece0')}F(g,x0+6,fb-64,x1-x0-12,1,'#5a2a2a');
  shadowBelow(g,x0,x1,fb)},
 // ---- the lot's painted stalls ----
 stalls(g,p,M){const{x0,x1,y0,fb}=pbox(p);for(let x=x0;x<=x1;x+=3*T)K.paintLine(g,x,y0,2,fb-y0,false,'rgba(230,226,210,.55)');K.paintLine(g,x0,y0,x1-x0,2,false,'rgba(230,226,210,.4)')},
 fence(g,p){K.chainLink(g,p.x*T,(p.x+p.w)*T,p.y*T,T)},
 bramble(g,p,M){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);F(g,x0,y0,x1-x0,fb-y0,N?'#0e160e':'#1e2e1e');
  for(let i=0;i<(x1-x0)/3;i++){const x=x0+hsh(i,1,6211)*(x1-x0),y=y0+hsh(i,2,6211)*(fb-y0),c=N?'#16241a':[A.bramble,'#3a5a34','#24402a'][i%3];F(g,x-4,y-3,9,5,c);F(g,x-2,y-6,5,3,shade(c,.12));if(i%7===0)F(g,x,y-1,2,2,'#3a1a3a')}},
 bolts(g,p,M){const x=p.x*T,y=p.y*T;if(p.wall){F(g,x+4,y+2,8,10,'#7a4a3a');for(const[a,b]of[[5,3],[10,3],[5,10],[10,10]])F(g,x+a,y+b,1,1,'#2a2a2a');F(g,x+7,y+12,1,4,'#2a2a2a');return}
  F(g,x+2,y+6,12,9,'#5a5a56');for(const[a,b]of[[3,7],[12,7],[3,13],[12,13]])F(g,x+a,y+b,1,1,'#c8c8c8')},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=WALL[M.id]||['#e4dcc8','#c8bca4'];
  K.innerWall(g,T,W-T,0,3*T,kind[2]||'plain',kind[0],T);
  if(kind[1]){F(g,T,2.6*T,W-2*T,.4*T,kind[1]);F(g,T,2.6*T,W-2*T,1,shade(kind[1],.25))}
  const edge=M.carcosa?'#0a080c':'#241c22',lip=M.carcosa?'#2a2030':'#3a2e34';
  F(g,0,0,T,H,edge);F(g,T-2,0,2,H-T,lip);F(g,W-T,0,T,H,edge);F(g,W-T,0,2,H-T,lip);F(g,0,H-T,W,T,edge);F(g,T,H-T,W-2*T,2,lip);
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);if(y===M.h-1){const c=M.carcosa?'#3a3440':'#7a6a58';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 menuboard(g,p){const x=p.x*T+4,w=p.w*T-8,y=.4*T;F(g,x-1,y-1,w+2,1.9*T+2,'#5a3a24');F(g,x,y,w,1.9*T,'#1a1a1e');
  [['GLAZED','.95'],['CRULLER','1.10'],['MAPLE BAR','1.25'],['COFFEE','.80']].forEach(([t,c],i)=>{K.signText(g,t,x+4,y+2+i*7,i===1?'#e8c84a':'#f0ece0');K.signText(g,c,x+w-4-K.signWidth(c,1),y+2+i*7,'#f0ece0')})},
 urns(g,p){const x=p.x*T+4;for(let i=0;i<3;i++){const ux=x+i*13;F(g,ux,1.0*T,10,1.5*T,'#b8bcc0');F(g,ux,1.0*T,10,2,'#e8eaec');F(g,ux+2,1.0*T+4,6,6,i===1?'#c84a2a':'#3a6a3a');F(g,ux+4,2.5*T-2,2,3,'#2a2a2a')}F(g,x-2,2.5*T,40,3,'#8a8a8e')},
 swingdoor(g,p){const x=p.x*T+1,y=.6*T,w=T-2,h=2.4*T;F(g,x-1,y-1,w+2,h+1,'#3a3a40');F(g,x,y,w,h,'#9a9ea2');F(g,x+3,y+6,w-6,8,'#c8d0d4');F(g,x+3,y+6,w-6,1,'#5a5e62');F(g,x+1,y+h*.6,w-2,2,'#7a7e82')},
 walkin(g,p,M){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,y=.3*T,h=2.7*T,dx=4*T-4;F(g,x0,y,x1-x0,h,'#c8ccd0');for(let x=x0;x<x1;x+=6)F(g,x,y,1,h,'#b0b4b8');   // the box's steel skin
  if(p.open){F(g,dx,y+4,T+8,h-4,'#2a3034');F(g,dx+2,y+6,T+4,h-8,A.grey);F(g,dx+2,y+h*.58,T+4,h*.42-4,'#7a7a76');F(g,dx-6,y+4,6,h-4,'#a8acb0');F(g,dx-5,y+h*.45,3,6,'#3a3a3e')}   // open: grey water, grey shingle
  else{F(g,dx,y+4,T+8,h-4,'#b8bcc0');F(g,dx+4,y+10,T,10,'#e8f0f4');F(g,dx+5,y+11,T-2,8,'rgba(250,252,255,.8)');F(g,dx+T+2,y+h*.45,6,3,'#3a3a3e');F(g,dx+T+5,y+h*.45,2,8,'#3a3a3e')}
  F(g,dx+2,y+h-3,T+4,3,'#8a8e92')},
 backroomdoor(g,p){const x=p.x*T+1,y=.6*T,w=T-2,h=2.4*T;F(g,x-1,y-1,w+2,h+1,'#2a2030');F(g,x,y,w,h,'#5a4a56');F(g,x+2,y+3,w-4,h*.35,'#6a5a66');F(g,x+w-4,y+h*.5,2,2,'#c8b070');F(g,x,y+h-2,w,2,'rgba(240,220,150,.7)')},
 keyhook(g,p){const x=p.x*T+5,y=1.2*T;F(g,x,y,6,3,'#5a3a24');F(g,x+2,y+3,1,4,'#8a8a8e');g.strokeStyle='#8a8a8e';g.beginPath();g.arc(x+3,y+9,2.5,0,6.283);g.stroke()},
 // the corkboard: 'a' the cases in a row; 'b' and playbill pages between them, a curtain swag over it; 'c' bare
 corkboard(g,p,M,glows){const x0=p.x*T+2,x1=(p.x+p.w)*T-2,y=.3*T,h=2.2*T,st=p.set||'a';F(g,x0-2,y-2,x1-x0+4,h+4,'#5a3a1c');F(g,x0,y,x1-x0,h,'#7d6233');for(let i=0;i<60;i++)F(g,x0+hsh(i,1,6221)*(x1-x0),y+hsh(i,2,6221)*h,1,1,'#5e4a24');
  if(st!=='c'){for(let i=0;i<6;i++){const cx=x0+4+i*12,cy=y+4+(i%2)*14;F(g,cx,cy,9,11,'#e8dcc0');F(g,cx+1,cy+2,7,1,'#5a5a5a');F(g,cx+1,cy+4,5,1,'#8a8a8a');F(g,cx+4,cy-1,2,2,'#b5532e')}
   if(st==='b'){for(let i=0;i<5;i++){const cx=x0+11+i*12,cy=y+11-(i%2)*6;CR.sign(g,'playbill',cx,cy,{w:7,h:10})}
    g.strokeStyle='#b0962e';g.beginPath();g.moveTo(x0+8,y+8);for(let i=1;i<6;i++)g.lineTo(x0+8+i*12,y+8+(i%2)*14);g.stroke()}}
  else for(let i=0;i<14;i++)F(g,x0+3+hsh(i,3,6221)*(x1-x0-6),y+3+hsh(i,4,6221)*(h-6),1,1,'#2a1a10');   // pin holes
  if(st==='b'){const sx0=T,sx1=M.w*T-T;for(let x=sx0;x<sx1;x++){const k=Math.sin((x-sx0)/(sx1-sx0)*Math.PI*3),hh=4+Math.abs(k)*6;F(g,x,0,1,hh,'#6a1a22');F(g,x,hh,1,1,'#3a0a12')}F(g,sx0,0,sx1-sx0,2,'#c8a040');   // a curtain swag across the top
   glows.push([(x0+x1)/2,y+h/2,T*3,.3])}},
 filing(g,p){const x=p.x*T+4,w=p.w*T-8,y=.5*T;F(g,x,y,w,2.4*T,'#6a6a72');for(let i=0;i<3;i++){F(g,x+1,y+3+i*12,w-2,10,'#7a7a84');F(g,x+w/2-3,y+7+i*12,6,2,'#c8c8c8')}F(g,x+3,y+4,10,6,'#f0ece0')},
 hatchair(g,p){const x=p.x*T+6,y=p.y*T-4;F(g,x,y,20,12,'#3a2418');F(g,x+2,y+2,16,8,'#5a3a24')},
 footlights(g,p,M,glows){const{x0,x1,y0}=pbox(p);F(g,x0,y0+10,x1-x0,5,'#1a1418');for(let x=x0+6;x<x1;x+=14){F(g,x,y0+8,6,4,'#2a2420');F(g,x+1,y0+8,4,2,CR.lamp('#fff0c0','late'));glows.push([x+3,y0+6,T*1.3,.45])}},
 // ---- Carcosa: the sky (dim, black stars, two low suns, the far towers with tatters) ----
 csky(g,p,M,glows){const{x0,x1,fb}=pbox(p),gr=g.createLinearGradient(0,0,0,fb);gr.addColorStop(0,'#3a3440');gr.addColorStop(.7,'#5a5048');gr.addColorStop(1,'#6a5e4a');g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fb);
  for(let i=0;i<(x1-x0)/10;i++){const x=x0+hsh(i,1,6231)*(x1-x0),y=hsh(i,2,6231)*fb*.6,r=hsh(i,3,6231)<.25?2:1;F(g,x-1,y-1,r+2,r+2,'rgba(230,218,140,.12)');F(g,x,y,r,r,A.bruise)}   // black stars, a faint pallid rim round each
  const sx=(x1-x0)*.56,sy=fb-(p.low?16:22);sun(g,sx,sy,p.low?8:10,A.pallid,A.glow);sun(g,sx+60,sy+6,p.low?5:6,A.tarnished,'#d8b850');glows.push([sx,sy,T*3,.3]);
  for(let tx=20;tx<x1;tx+=70+hsh(tx,1,6232)*60){const tw=8+hsh(tx,2,6232)*12,th=(p.low?18:26)+hsh(tx,3,6232)*24,base=fb-4;F(g,tx,base-th,tw,th,A.bruise);F(g,tx+tw/2-2,base-th-7,4,7,A.bruise);
   for(let i=0;i<3;i++){const rx=tx+2+i*(tw/3),rh=6+hsh(tx,i,6233)*10;F(g,rx,base-th+4,2,rh,A.tarnished);F(g,rx+1,base-th+4+rh,1,3,'#8a7020')}}
  F(g,x0,fb-5,x1-x0,5,'#2a2a2e')},
 fogedge(g,p){const{x0,x1,y0,fb}=pbox(p);const gr=g.createLinearGradient(0,y0,0,fb);gr.addColorStop(0,'rgba(120,124,124,.2)');gr.addColorStop(1,'rgba(150,150,146,.95)');g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,fb-y0)},
 rocks(g,p){const{x0,x1,y0,fb}=pbox(p);for(let i=0;i<16;i++){const x=x0+hsh(i,1,6241)*(x1-x0),y=y0+hsh(i,2,6241)*(fb-y0);F(g,x-5,y-4,11,8,'#4a4a48');F(g,x-4,y-5,8,2,'#6a6a66')}
  const gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(150,150,146,0)');gr.addColorStop(1,'rgba(150,150,146,.9)');g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,fb-y0)},
 // the shop's payphone, standing in the grey water up to its coin slot
 cphone(g,p,M,glows){const x=p.x*T+3,y=p.y*T-14;F(g,x+4,y+14,3,14,'#3a3a40');F(g,x,y,11,16,'#5a5a62');F(g,x+1,y+1,9,3,'#c8c8c8');F(g,x+2,y+5,5,7,'#2a2a2e');for(let j=0;j<3;j++)for(let i=0;i<2;i++)F(g,x+3+i*2,y+6+j*2,1,1,'#c8c8c8');
  F(g,x+8,y+5,2,9,'#1a1a1e');F(g,x-3,y+17,17,1,'#3a4248');F(g,x-2,y+19,15,1,'rgba(58,66,72,.6)');glows.push([x+5,y+6,T,.2])},
 // the walk-in's door, standing on the shingle by itself; through its little window, the kitchen's light
 walkindoor(g,p){const x=p.x*T-2,fb=(p.y+1)*T;F(g,x-2,fb-40,T+8,40,'#3a3a3e');F(g,x,fb-38,T+4,38,'#b8bcc0');F(g,x+4,fb-32,T-4,9,'#f0e0b0');F(g,x+T,fb-22,5,3,'#3a3a3e');F(g,x-4,fb-1,T+12,2,'#4a4a48')},
 // the stage on the water: bare boards on posts, its front edge, the pier down to the road
 stage(g,p){const{x0,x1,y0,fb}=pbox(p);F(g,x0-2,y0-2,x1-x0+4,2,'#5a4a3a');F(g,x0,fb,x1-x0,6,'#3a2e24');for(let x=x0+4;x<x1;x+=22)F(g,x,fb,3,10,'#2a2018');F(g,x0-2,y0,2,fb-y0,'#4a3a2e');F(g,x1,y0,2,fb-y0,'#4a3a2e')},
 pier(g,p){const{x0,x1,y0,fb}=pbox(p);F(g,x0-2,y0,2,fb-y0,'#4a3a2e');F(g,x1,y0,2,fb-y0,'#4a3a2e');for(let y=y0+6;y<fb;y+=12){F(g,x0-4,y,3,7,'#2a2018');F(g,x1+1,y,3,7,'#2a2018')}},
 // the lot's street light, sunk to its shoulders in the grey water by the stage, still lit
 sunklamp(g,p,M,glows){const x=p.x*T+8,y=p.y*T+8;F(g,x-1,y,3,8,'#2a2a2e');F(g,x-6,y-8,13,3,'#2a2a2e');F(g,x-5,y-5,11,6,'#f8d890');F(g,x-1,y-5,2,6,'#2a2a2e');F(g,x-8,y+8,17,1,'#3a4248');glows.push([x,y-2,T*2.6,.55])},
 // the towers' gate: the north tower, with a lintel of tatters across to the south one over the road
 gate(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p);F(g,x0,y0,x1-x0,fb-y0+6,A.bruise);F(g,x0+4,y0+6,6,10,'#2a2030');F(g,x0+x1-x0-10,y0+20,4,8,'#2a2030');F(g,x0+(x1-x0)/2-3,y0-10,6,10,A.bruise);
  for(let i=0;i<9;i++){const rx=x0-2+i*6,rh=10+hsh(i,1,6251)*20;F(g,rx,fb+2,3,rh,i%2?A.tarnished:'#8a7020')}   // tatters hung over the road
  for(let i=0;i<5;i++){const rx=x0+2+i*9,rh=8+hsh(i,2,6251)*16;F(g,rx,y0+4,2,rh,A.tarnished)}},
 // the hall: hangings in tatters along the back wall, the dais
 hangings(g,p,M){const x0=p.x*T,x1=(p.x+p.w)*T;for(let x=x0;x<x1;x+=12){const h=2.2*T+hsh(x,1,6261)*.6*T;F(g,x+1,0,10,h,(x/12|0)%2?A.tarnished:'#8a7020');for(let j=0;j<3;j++)F(g,x+2+j*3,h,2,4+hsh(x,j,6262)*6,A.tarnished);F(g,x+1,0,1,h,'#5a4810')}},
 dais(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p);F(g,x0,y0+6,x1-x0,fb-y0-6,'#2a2430');F(g,x0,y0+6,x1-x0,2,'#4a4050');F(g,x0-4,fb-6,x1-x0+8,6,'#1e1a24');
  const cx=(x0+x1)/2;F(g,cx-10,y0-24,20,30,'#3a2e20');F(g,cx-8,y0-22,16,8,A.tarnished);F(g,cx-12,y0-26,24,4,'#5a4810');glows.push([cx,y0-10,T*2.2,.3])}   // the chair no one should sit in
};
// each room's walls: [color, base board, kind]
const WALL={shop:['#e8dcc0','#c83a3a','plain'],kitchen:['#e8e8e0','#8a8a84','plain'],backroom:['#2a2030','#3a2c3c','panel'],hall:['#14101a','#0a080c','plain']};
const DECOR={
 shop(g,M,glows){if(M.ph===0)for(const x of[4,10,16])glows.push([x*T,3.4*T,T*2,.3]);if(M.ph>0)for(const[x,y,s]of[[6*T,6*T,0],[13*T,1.2*T,1]])CR.sign(g,'chalk',x,y,{shape:s})},
 kitchen(g,M,glows){F(g,6*T,.6*T,3*T,4,'#8a8a8e');for(let i=0;i<4;i++)F(g,6*T+4+i*12,.6*T+4,6,6,['#b8bcc0','#c84a2a','#b8bcc0','#3a6a3a'][i])},   // a shelf of pans
 backroom(g,M,glows){const st=M.set||'a';if(st!=='b'){const on='#e8f0e0';F(g,4*T,.2*T,4*T,3,on);glows.push([6*T,.4*T,T*2,.25])}   // the tube light
  else{F(g,5*T+4,0,10,6,'#2a2a2e');F(g,5*T+2,6,14,5,'#3a3a3e');F(g,5*T+4,10,10,2,CR.lamp('#fff0c0','late'));glows.push([5.5*T,1.2*T,T*3,.4])}},   // a stage light where the tube was
 hall(g,M,glows){}
};

// ================= STANDING PIECES =================
const SPEC={
 lamp:()=>K.LAMP,stone:v=>({size:[34,48,0,0],anchor:[17,46],lights:[],draw({R,C}){const st=['#6a6a66','#7a766e','#5e5c58'][v|0];R(5,10+(v|0)*2,24,36-(v|0)*2,st,{sh:6});if(v!==1)C(17,10,12,st);R(5,10,2,34,shade(st,.2));for(let i=0;i<3;i++)R(9,18+i*6,14+(i%2)*2,1,shade(st,-.35));R(2,44,30,3,'#4a4a48')}}),
 // the overpass's concrete pillar, seven tiles tall
 pillar:()=>({size:[34,226,0,0],anchor:[17,224],lights:[],draw({R}){R(4,0,26,222,A.conc,{sh:8});R(4,0,3,222,'#b0aea4');for(let y=20;y<220;y+=40)R(4,y,26,1,A.concD);R(2,216,30,8,A.concD);R(10,96,14,10,'#e8e4d8');R(12,98,4,6,'#3a3a40');R(18,98,4,6,'#3a3a40')}}),
 hpillar:()=>({size:[30,120,0,0],anchor:[15,118],lights:[],draw({R}){R(4,0,22,116,'#1e1a24',{sh:6});R(4,0,3,116,'#2e2834');R(2,110,26,8,'#14101a');R(2,0,26,6,'#2e2834')}}),
 polesign:()=>({size:[64,200,0,0],anchor:[32,198],lights:[[32,30,2.2,.4]],draw({R,E}){R(29,60,6,138,'#5a5a5e',{sh:2});R(4,46,56,20,'#2a2224');R(6,48,52,16,'#e8dcc0');for(let i=0;i<6;i++)R(9+i*8,52,5,8,'#c83a3a');
  E(32,24,26,24,'#d89a4a');E(32,24,10,9,'#3a2a20');E(32,20,24,18,'#e8a0b8');E(32,24,10,9,'#3a2a20');for(let i=0;i<8;i++){const a=i/8*6.283;R(32+Math.cos(a)*17,20+Math.sin(a)*12,3,2,['#f0ece0','#5ac8e8','#e8c84a'][i%3])}}}),
 payphone:()=>({size:[30,92,0,0],anchor:[15,90],lights:[[15,24,1,.25]],draw({R}){R(13,50,4,40,'#3a3a40');R(2,8,26,44,'#5a5a62',{sh:4});R(4,10,22,6,'#c8c8c8');R(6,20,12,18,'#2a2a2e');for(let j=0;j<3;j++)for(let i=0;i<3;i++)R(7+i*4,22+j*5,2,2,'#c8c8c8');R(22,18,4,26,'#1a1a1e');R(20,40,8,2,'#1a1a1e')}}),
 greasebin:()=>({size:[40,40,0,0],anchor:[20,38],lights:[],draw({R}){R(2,6,36,32,'#4a5a4a',{sh:6});R(0,2,40,6,'#3a4a3a');R(16,14,8,6,'#c8c8c8')}}),
 donutcase:empty=>({size:[260,62,0,0],anchor:[130,58],lights:[],draw({R}){R(2,28,256,30,'#c8bca4',{sh:8});R(2,28,256,3,'#e8e0d0');R(2,54,256,4,'#8a7a6a');
  R(8,0,180,28,'rgba(200,220,230,.55)');R(8,0,180,2,'#e8f0f4');R(8,26,180,2,'#8a8a8e');
  if(!empty)for(let j=0;j<2;j++)for(let i=0;i<14;i++){if(hsh(i,j,6271)<.35)continue;const x=14+i*12,y=6+j*11;R(x,y,9,7,['#d89a4a','#e8a0b8','#c8803a','#f0d8a0'][(i+j)%4]);R(x+3,y+2,3,3,'#8a6a4a')}
  R(196,4,24,24,'#d8d8d0');R(198,8,20,12,'#2a2a2e');R(224,10,30,18,'#b8bcc0')}}),   // the till, a napkin box
 // a diner booth: two red vinyl benches facing across a table, by the window
 booth:()=>({size:[64,66,0,0],anchor:[32,64],lights:[],draw({R}){R(4,0,56,12,'#a82a2a',{sh:6});R(4,0,56,2,'#d84a4a');R(4,12,56,8,'#8a2222');
  R(8,22,48,16,'#e8e4d8',{sh:6});R(8,22,48,2,'#f8f4ec');R(14,24,6,5,'#d8cdb4');R(40,25,12,4,'#e8a0b8');R(30,38,4,14,'#8a8a8e');
  R(4,44,56,8,'#8a2222');R(4,50,56,14,'#a82a2a',{sh:6});R(4,50,56,2,'#d84a4a')}}),
 stool:()=>({size:[30,40,0,0],anchor:[15,38],lights:[],draw({R,E}){R(13,10,4,26,'#8a8a8e');R(6,34,18,4,'#6a6a6e');E(15,6,12,5,'#c83a3a');R(6,6,18,3,'#8a2a2a')}}),
 chairrow:()=>({size:[226,40,0,0],anchor:[113,38],lights:[],draw({R}){for(let i=0;i<7;i++){const x=4+i*32;R(x,2,22,14,'#6a4a30',{sh:4});R(x,16,22,6,'#8a6a44');R(x+1,22,2,16,'#4a3020');R(x+19,22,2,16,'#4a3020')}}}),   // chairs in a row, their backs to you, facing the kitchen
 fryer:lit=>({size:[100,58,0,0],anchor:[50,56],lights:lit?[[50,50,.8,.4]]:[],draw({R}){R(2,14,96,42,'#a8acb0',{sh:8});R(2,14,96,3,'#d0d4d8');R(8,4,38,14,'#3a3a3e');R(54,4,38,14,'#3a3a3e');R(10,6,34,10,'#6a5a2a');R(56,6,34,10,'#6a5a2a');
  R(8,24,84,14,'#8a8e92');for(let i=0;i<4;i++)R(14+i*20,28,8,6,'#2a2a2e');if(lit){R(44,48,12,4,'#3a8ae8');R(46,47,8,2,'#8ac8ff')}}}),
 rack:()=>({size:[34,100,0,0],anchor:[17,98],lights:[],draw({R}){R(2,0,3,94,'#8a8a8e');R(29,0,3,94,'#8a8a8e');for(let y=4;y<90;y+=9)R(2,y,30,2,'#b8bcc0');R(0,92,34,4,'#5a5a5e')}}),
 mixer:()=>({size:[34,70,0,0],anchor:[17,68],lights:[],draw({R,E}){R(6,60,22,8,'#7a7a7e');R(12,10,10,50,'#c8ccd0',{sh:3});R(4,4,26,14,'#c8ccd0');E(17,40,12,10,'#b8bcc0');R(16,18,2,16,'#5a5a5e')}}),
 sinks:()=>({size:[100,50,0,0],anchor:[50,48],lights:[],draw({R}){R(2,14,96,34,'#b8bcc0',{sh:6});R(2,12,96,4,'#d8dce0');for(let i=0;i<3;i++){R(8+i*31,16,26,10,'#6a7a80');R(18+i*31,2,3,12,'#8a8a8e')}}}),
 prep:()=>({size:[160,40,0,0],anchor:[80,38],lights:[],draw({R}){R(2,4,156,10,'#c8ccd0',{sh:8});R(2,4,156,2,'#e8ecf0');for(let i=0;i<5;i++)R(20+i*28,7,10,3,'rgba(240,236,224,.8)');R(6,14,4,24,'#8a8a8e');R(150,14,4,24,'#8a8a8e');R(6,30,148,2,'#8a8a8e')}}),
 coatrack:()=>({size:[30,96,0,0],anchor:[15,94],lights:[],draw({R}){R(14,6,3,84,'#5a3a24');R(6,88,18,6,'#3a2418');R(8,4,15,4,'#5a3a24');R(4,10,14,40,'#4a5a4a',{sh:4});R(6,10,10,4,'#3a4a3a')}}),
 // Big Hat's desk: the cruller box, three cups, the phone
 desk:()=>({size:[130,54,0,0],anchor:[65,52],lights:[],draw({R}){R(2,10,126,8,'#7a5234',{sh:8});R(2,10,126,2,'#9a6c44');R(4,18,122,34,'#5a3a24');R(8,22,30,26,'#4e3220');R(92,22,30,26,'#4e3220');
  R(70,0,34,10,'#e8dcc0');R(70,0,34,2,'#ff9ec8');for(let i=0;i<3;i++){R(74+i*9,3,7,4,'#d9772b')}for(let i=0;i<3;i++){R(10+i*12,0,7,10,'#d8cdb4');R(11+i*12,0,5,1,'#3a2418')}R(46,2,16,8,'#2a2a2e');R(48,0,12,3,'#3a3a3e')}}),
 // the hall's lectern: the prompt book open on it, the pale mask on its stand
 lectern:()=>({size:[64,70,0,0],anchor:[32,68],lights:[[32,10,1,.3]],draw({R,E}){R(22,24,20,40,'#2a2018',{sh:4});R(12,60,40,8,'#1e1610');R(10,14,44,12,'#3a2e20');R(14,10,16,6,'#e8dcc0');R(32,10,16,6,'#e0d4b0');R(30,10,2,6,'#8a7a6a');for(let i=0;i<3;i++)R(16,11+i*2,10,1,'#8a7a6a');
  R(50,0,2,14,'#2a2018');E(51,0,7,8,A.pallid);R(48,-2,2,2,'#2a2018');R(53,-2,2,2,'#2a2018')}}),   // a mask with no face behind it
 gatesouth:()=>({size:[96,110,0,0],anchor:[48,108],lights:[],draw({R}){R(8,0,80,106,A.bruise,{sh:12});R(40,-12,14,14,A.bruise);for(let i=0;i<5;i++)R(14+i*16,8,4,20+hsh(i,1,6281)*30,A.tarnished)}})
};
const PROPK=new Set(['pillar','polesign','payphone','streetlamp','dumpster','greasebin','car','donutcase','stool','booth','chairrow','fryer','rack','mixer','sinks','prep','coatrack','desk','stone','gatesouth','lectern']);
const NOSHADOW=new Set(['pillar','polesign','payphone','streetlamp','stone','gatesouth']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 withCreep(M,()=>{
 for(const p of M.pieces){const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  if(!PROPK.has(p.k))continue;
  switch(p.k){
  case'streetlamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});if(!N)out[out.length-1].lights=[];break}
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);if(p.cruiser){const X=Math.round(cx-10),Y=Math.round(fy-22);out.push({tx:p.x,ty:p.y,x:cx,y:fy+.5,top:Y,lights:[],draw:(c,ox,oy)=>{c.fillStyle='#c83a3a';c.fillRect(X+ox,Y+oy,8,3);c.fillStyle='#3a6ae8';c.fillRect(X+8+ox,Y+oy,8,3)}})}break;
  case'dumpster':add(get('dumpster',()=>K.dumpster(false)),cx,fy,p);break;
  case'booth':add(get('booth',SPEC.booth),cx,fy,p);break;
  case'pillar':if(M.id==='hall')add(get('hpillar',SPEC.hpillar),cx,fy+1,p);else add(get('pillar',SPEC.pillar),cx,fy+1,p);break;
  case'stone':add(get('stone'+(p.v|0),()=>SPEC.stone(p.v|0)),cx,fy+1,p);break;
  case'donutcase':add(get('donutcase'+(p.empty?1:0),()=>SPEC.donutcase(p.empty)),cx,fy,p);break;
  case'fryer':add(get('fryer'+(p.lit?1:0),()=>SPEC.fryer(p.lit)),cx,fy,p);break;
  case'payphone':add(get('payphone',SPEC.payphone),cx+4,fy+1,p);break;
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
// The lot: rain, and at night the trucks' lights crossing the overpass. The back room as a set: a stronger yellow film.
// Then the yellow creep at the case's strength. Carcosa never rains and its lake never moves.
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M);
 if(M.id==='lot'){
  if(N)for(let i=0;i<4;i++){const span=M.w*T+120,x=((now*.09*(1+i*.3)+i*300)%span)-60-o.camx,y=20-o.camy+(i%2)*3;if(i%2){ctx.fillStyle='rgba(255,60,40,.8)';ctx.fillRect(x|0,y|0,3,2);ctx.fillRect((x+30)|0,y|0,3,2)}else{ctx.fillStyle='rgba(255,250,220,.9)';ctx.fillRect(x|0,y|0,3,2);ctx.fillRect((x+5)|0,y|0,3,2)}}
  K.rain(ctx,now,{k:N?.5:.7})}
 if(M.id==='backroom'&&M.set==='b'){ctx.fillStyle='rgba(230,218,140,.08)';ctx.fillRect(0,0,ctx.canvas.width,ctx.canvas.height)}
 // the hall's floor is black stone, so the creep's film would leave the lantern's circle darker than the room round it:
 // the lantern warms its own floor there, so it still reads as the one light you carry
 if(M.id==='hall'&&N&&o.lantern>0&&typeof G!=='undefined'){const lx=G.px+8-o.camx,ly=G.py+6-o.camy,r=o.lantern,gr=ctx.createRadialGradient(lx,ly,0,lx,ly,r);
  gr.addColorStop(0,'rgba(255,226,160,.34)');gr.addColorStop(.6,'rgba(255,214,140,.16)');gr.addColorStop(1,'rgba(255,214,140,0)');
  ctx.globalCompositeOperation='lighter';ctx.fillStyle=gr;ctx.fillRect(lx-r,ly-r,r*2,r*2);ctx.globalCompositeOperation='source-over'}
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template at the agents' size; hair from agent-sprite.js. November on I-5: rain jackets, a
// trucker's flannel, a state patrol slicker, an apron. About 1 in 3 has a weird trait (Art, Townsfolk): Lupe's yellow
// pencil, Merv's sunglasses at night. In Carcosa: the masquerade's pale masks, the cast's smooth faces, the King.
const {SKIN}=window.BL;
const FOLK={
 lupe:{look:{skin:1,hair:6,hairC:5,acc:0},top:'#f0ece0',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',apron:'#e8dcc0',pencil:1},
 mateo:{look:{skin:1,hair:1,hairC:0,acc:0},top:'#3a3a40',pants:'#3a3a44',shoes:'#e8e4dc',iris:'#3a2418',mouth:'smile',apron:'#e8e4d8',cap:'#c83a3a'},
 merv:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#8a3a2a',pants:'#3a4a6a',shoes:'#4a3020',iris:'#4a5a6a',mouth:'flat',shades:1,cap:'#3a5a3a',plaid:1},
 yoakum:{look:{skin:3,hair:4,hairC:0,acc:0},top:'#3a4a3a',pants:'#2a2a34',shoes:'#1a1414',iris:'#3a2418',mouth:'flat',slicker:'#c8b830',cap:'#2a2a34'},
 f1:{look:{skin:0,hair:3,hairC:2,acc:0},top:'#3a6aa8',pants:'#4a4a54',shoes:'#e8e4dc',mouth:'smile'},
 f2:{look:{skin:2,hair:2,hairC:1,acc:0},top:'#c83a3a',pants:'#5a4a3a',shoes:'#2a2018',mouth:'smile',sweater:1},
 f3:{look:{skin:4,hair:4,hairC:0,acc:0},top:'#5ab0b0',pants:'#5ab0b0',shoes:'#e8e4dc',mouth:'flat'},
 // the masquerade: ordinary clothes from all over the country, pale masks
 m1:{look:{skin:0,hair:4,hairC:3,acc:0},top:'#2a4a7a',pants:'#3a3a44',shoes:'#2a2018',mask:1,parka:1},
 m2:{look:{skin:1,hair:6,hairC:0,acc:0},top:'#8a2a4a',pants:'#8a2a4a',shoes:'#1a1414',mask:1},
 m3:{look:{skin:2,hair:2,hairC:5,acc:0},top:'#c8902a',pants:'#3a4a5a',shoes:'#2a2018',mask:1},
 m4:{look:{skin:3,hair:0,hairC:0,acc:0},top:'#2a5a3a',pants:'#e8e4dc',shoes:'#e8e4dc',mask:1},
 // the cast: holding their sides, faces gone smooth
 s1:{look:{skin:0,hair:3,hairC:4,acc:0},top:'#6a5a4a',pants:'#3a3a44',shoes:'#2a2018',smooth:1,side:1},
 s2:{look:{skin:2,hair:5,hairC:1,acc:0},top:'#4a6a7a',pants:'#5a5a4a',shoes:'#2a2018',smooth:1,side:1},
 s3:{look:{skin:4,hair:1,hairC:0,acc:0},top:'#7a3a3a',pants:'#2a2a34',shoes:'#1a1414',smooth:1,side:1},
 king:{look:{skin:0,hair:0,hairC:5,acc:0},top:A.tarnished,pants:A.tarnished,shoes:'#3a2e14',king:1,s:.6}
};
function topper(Ad,F_,dir,N,sk){const{R,E,C}=Ad;
 if(F_.apron&&dir!=='up'){R(7,24,14,26,F_.apron);R(9,22,10,3,F_.apron)}
 if(F_.plaid)for(let y=24;y<46;y+=6)R(5,y,18,1,'#5a2418');
 if(F_.slicker){R(4,22,20,30,F_.slicker,{sh:3});R(13,22,2,30,shade(F_.slicker,-.3))}
 if(F_.sweater&&dir!=='up'){R(7,30,14,3,'#f0ece0');for(let i=0;i<3;i++)R(8+i*5,34,3,3,'#5a3a24')}
 if(F_.parka){R(3,20,22,32,F_.top,{sh:3});E(14,4,13,10,'#d8d0c0')}
 if(F_.pencil&&dir!=='up'){const x=dir==='side'?16:21;R(x,4,2,9,'#e8c84a');R(x,3,2,1,'#e88aa0');R(x,13,2,1,'#3a3a3a')}
 if(F_.shades&&dir!=='up'){if(dir==='down'){R(7,10,6,3,'#1a1a1e');R(15,10,6,3,'#1a1a1e');R(13,10,2,1,'#1a1a1e')}else R(1,10,6,3,'#1a1a1e')}
 if(F_.mask&&dir!=='up'){if(dir==='down'){E(14,11,8,9,A.pallid);R(9,9,4,2,'#2a2030');R(16,9,4,2,'#2a2030');R(12,16,4,1,'#b8ac6a')}else{E(6,11,6,9,A.pallid);R(2,9,3,2,'#2a2030')}}
 if(F_.smooth&&dir!=='up'){if(dir==='down')E(14,12,8,8,sk);else E(6,12,6,8,sk)}   // no features, just skin
 if(F_.side&&dir!=='up'){R(dir==='side'?0:20,30,7,9,'#e8dcb8');R(dir==='side'?1:21,33,5,1,'#b0962e')}
 if(F_.king){R(2,18,24,40,A.tarnished,{sh:4});for(let i=0;i<8;i++)R(1+i*3,56+(i%2)*2,3,4+(i%3)*2,i%2?'#8a7020':A.tarnished);   // the tatters, to the ground
  E(14,4,13,14,'#8a7020');R(3,0,22,8,'#8a7020');for(let i=0;i<5;i++)R(3+i*5,-4-(i%2)*3,3,6,A.tarnished);   // the hood, ragged
  if(dir!=='up'){if(dir==='down'){E(14,12,8,9,A.pallid);R(10,10,3,1,'#5a5040');R(16,10,3,1,'#5a5040')}else E(6,12,6,9,A.pallid)}}
 if(F_.cap&&!F_.king){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 // the cast from earlier agency cases dance in the hall in their own sprites (LANTERN 04's Dot, LANTERN 05's Kenzie)
 if(id==='dot'&&window.L04A)return L04A.folk('dot',dir,idle,M);if(id==='kenzie'&&window.L05A)return L05A.folk('kenzie',dir,idle,M);
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,118,8,54,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,F_.king||F_.mask||F_.smooth?0:idle);if(!F_.king)BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N,sk)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in LANTERN 05): drawn pixel by pixel in a layer, then a light rim on the lit
// edges and a dark outline, on a lit backing.
const OL='#120c1c',D='#24141e',WH='#f4efe6',MR='#5a1a22';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
function Ly(w,h){const d=new Array(w*h).fill(null);const L={w,h,d,
 g:(x,y)=>(x<0||y<0||x>=w||y>=h)?null:d[y*w+x],
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)d[y*w+x]=c},
 r(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)L.p(x+i,y+j,c)},
 e(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const a=(x+.5-cx)/rx,b=(y+.5-cy)/ry;if(a*a+b*b<=1)L.p(x,y,c)}},
 tex(from,to,k=7){for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(L.g(x,y)===from&&(x*3+y*5)%k===0)L.p(x,y,to)}};return L}
function finish(L){const{w,h,d}=L,o=d.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,v=d[i];
 if(v){if((x>0&&!L.g(x-1,y))||(y>0&&!L.g(x,y-1)))o[i]=sh(v,30)}
 else if(L.g(x-1,y)||L.g(x+1,y)||L.g(x,y-1)||L.g(x,y+1))o[i]=OL}return o}
const body=(L,c)=>{L.e(34,66,24,15,sh(c,-34));L.e(30,65,22,14,c);L.e(24,60,10,6,sh(c,18))};
const head=(L,cx,cy,rx,ry,s)=>{L.e(cx+1,cy+2,rx,ry,sh(s,-46));L.e(cx+1,cy+1,rx,ry-1,sh(s,-26));L.e(cx-1,cy,rx-1,ry-1,s);L.e(cx-5,cy-4,rx*.45,ry*.4,sh(s,14))};
function eye(L,x,y,ir,s){L.r(x+1,y,4,1,WH);L.r(x,y+1,6,5,WH);L.r(x+1,y+6,4,1,WH);
 L.r(x+1,y+1,4,5,ir);L.r(x+1,y+1,4,1,sh(ir,-45));L.r(x+2,y+2,2,3,D);L.p(x+3,y+2,'#ffffff');L.p(x+4,y+5,sh(ir,45));
 L.r(x,y-1,6,1,D);L.p(x+(s<0?-1:6),y,D);L.p(x+(s<0?-2:7),y-1,D)}
function mouth(L,cx,y,w,o){const x=cx-(w>>1);
 if(o){L.r(x+1,y,w-2,1,MR);L.r(x,y+1,w,3,MR);L.r(x+1,y+4,w-2,1,MR);L.r(x+1,y+1,w-2,1,WH);L.r(x+2,y+3,w-4,2,'#d8607a')}
 else{L.r(x+1,y+1,w-2,1,MR);L.p(x,y,MR);L.p(x+w-1,y,MR)}}
const ears=(L,s,y=33)=>{L.e(17,y,3,4,s);L.e(47,y,3,4,sh(s,-30));L.p(17,y,sh(s,-30))};
const nose=(L,s,y=36)=>{L.p(32,y,sh(s,-40));L.p(33,y+1,sh(s,-40));L.p(31,y+1,sh(s,10))};
const brows=(L,c,y=25,tilt=0)=>{L.r(21,y+tilt,6,1,c);L.r(37,y-tilt,6,1,c)};
const cheeks=(L,c)=>{L.r(19,38,4,2,c);L.r(41,38,4,2,c)};
const wrinkles=(L,s)=>{L.r(20,36,5,1,sh(s,-24));L.r(39,36,5,1,sh(s,-24));L.r(25,41,1,3,sh(s,-22));L.r(39,41,1,3,sh(s,-22));L.r(27,22,10,1,sh(s,-16))};
const shut=(L,t,w=6)=>{if(t)mouth(L,32,43,w,true);else L.r(32-(w>>1),44,w,1,MR)};
const smile=(L,t,w=8,y=43)=>{if(t)mouth(L,32,y,w,true);else{L.r(32-(w>>1),y+1,w,1,MR);L.p(31-(w>>1),y,MR);L.p(32+(w>>1),y,MR)}};
const PORT={
// Lupe: sixties, grey hair pinned up, flour on her cheek, a yellow pencil behind her ear
LUPE:{bg:'#3a2a24',f(L,t){const s='#d8a07a',hc='#a8a4a0',u='#f0ece0';
 body(L,u);L.r(20,52,24,12,'#e8dcc0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,14,15,s);L.e(32,19,16,8,hc);L.e(32,12,9,6,hc);L.tex(hc,sh(hc,-20),4);
 L.r(46,18,2,14,'#e8c84a');L.r(46,17,2,1,'#e88aa0');L.r(46,32,2,2,'#3a3a3a');   // the pencil
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);brows(L,sh(hc,-50),26);nose(L,s,38);wrinkles(L,s);L.r(40,38,4,2,'#f4f0e6');shut(L,t,8)}},
MATEO:{bg:'#2a2a30',f(L,t){const s='#c88a62',hc='#1a1212',u='#3a3a40';
 body(L,u);L.r(22,52,20,12,'#e8e4d8');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,13,15,s);L.e(32,21,15,7,'#c83a3a');L.r(18,24,30,3,sh('#c83a3a',-30));L.r(17,26,3,8,hc);L.r(44,26,3,8,hc);
 eye(L,22,31,'#3a2418',-1);eye(L,36,31,'#3a2418',1);brows(L,hc,27);nose(L,s,38);L.r(27,47,10,1,sh(s,-20));smile(L,t,8,43)}},
MERV:{bg:'#302424',f(L,t){const s='#e8b090',hc='#d8d4cc',u='#8a3a2a';
 body(L,u);for(let y=52;y<64;y+=4)L.r(10,y,44,1,'#5a2418');for(let x=14;x<52;x+=8)L.r(x,50,1,14,'#5a2418');L.r(28,46,8,3,sh(s,-30));
 ears(L,s,35);head(L,32,35,15,15,s);L.e(32,22,16,7,'#3a5a3a');L.r(14,24,36,3,sh('#3a5a3a',-30));L.r(16,27,4,6,hc);L.r(44,27,4,6,hc);
 L.r(18,29,12,6,'#1a1a1e');L.r(34,29,12,6,'#1a1a1e');L.r(30,30,4,1,'#1a1a1e');L.r(19,30,3,1,'#5a5a6a');L.r(35,30,3,1,'#5a5a6a');   // sunglasses, indoors, at night
 brows(L,hc,26);nose(L,s,39);L.r(24,42,16,3,sh(hc,-10));wrinkles(L,s);shut(L,t,6)}},
TROOPER_YOAKUM:{bg:'#24302a',f(L,t){const s='#a8704a',hc='#1a1212',u='#3a4a3a',sl='#c8b830';
 body(L,sl);L.r(30,50,4,14,sh(sl,-40));L.r(38,52,5,4,'#c8a040');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,34,14,15,s);L.e(32,21,16,7,'#2a2a34');L.r(13,24,38,3,'#1a1a24');L.r(28,17,8,4,'#c8a040');L.r(17,25,3,10,hc);L.r(44,25,3,10,hc);
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);brows(L,hc,26);nose(L,s,38);shut(L,t,6)}},
// the King: a ragged hood the color of old brass, and under it the Pallid Mask, very still, very polite
THE_KING:{bg:'#1a1420',f(L,t){const rag='#8a7020',tar='#b0962e',m='#e6da8c';
 body(L,tar);for(let i=0;i<10;i++)L.r(8+i*5,52+(i%3)*2,3,12,i%2?rag:sh(tar,-20));
 L.e(32,30,22,24,rag);L.e(32,26,19,20,sh(rag,-20));for(let i=0;i<7;i++)L.r(12+i*6,6-(i%2)*3,3,8,tar);L.tex(rag,tar,5);
 L.e(32,34,13,15,m);L.e(30,31,9,10,sh(m,14));L.r(23,30,7,2,'#5a5040');L.r(35,30,7,2,'#5a5040');L.r(31,34,2,5,sh(m,-30));
 if(t)L.r(29,43,6,2,'#5a5040');else L.r(29,44,6,1,sh(m,-40))}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
const TABS={LUPE:'LUPE',MATEO:'MATEO',MERV:'MERV','TROOPER YOAKUM':'TROOPER_YOAKUM','THE KING':'THE_KING'};
for(const tab in TABS)portraits[tab]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(TABS[tab],open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: the back room, made a stage =================
// The same back room as ever (the plum wall, the wainscot, the door with its little lit window, the corkboard off to
// his right, the desk with the cruller box), but the flickering tube is gone and a yellow stage light hangs where it
// was; a curtain swag runs across the top; the corkboard holds the season's cases with playbill pages pinned between
// them; footlights run along the front of the desk. The light is the wrong color.
const stage={
 back(c,v){const{VW,VH,dx,dy,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},r=(x,y,w,h,col)=>R(x+dx,y+dy,w,h,col);
  R(-4,-4,VW+8,VH+8,'#2a2030');for(let x=(dx%12+12)%12;x<VW;x+=12)R(x,0,1,dy+150,'#241a2a');
  R(-4,dy+112,VW+8,3,'#3a2c3c');R(-4,dy+115,VW+8,35,'#221a28');for(let x=(dx+4)%10;x<VW;x+=10)R(x,dy+115,1,35,'#1c1622');
  R(-4,dy+150,VW+8,VH,'#1b1f33');for(let y=dy+156;y<VH;y+=8)R(0,y,VW,1,'#161a2c');
  // the stage light's cone, yellow, where the tube's pool used to be
  const k=.9+.1*Math.sin(now/900);c.fillStyle=`rgba(230,218,140,${.1*k})`;c.beginPath();c.moveTo(70+dx,12+dy);c.lineTo(100+dx,12+dy);c.lineTo(170+dx,150+dy);c.lineTo(0+dx,150+dy);c.fill();
  // the door with its little lit window
  r(10,62,30,88,'#3a2a34');r(11,63,28,86,'#45333e');r(16,70,18,14,'#b0962e');r(17,71,16,12,'#e6da8c');r(24,71,1,12,'#45333e');r(34,108,3,3,'#c0c0c8');
  // the corkboard: the season's cases, playbill pages pinned between them in an order nobody chose
  r(98,58,64,44,'#5a3a1c');r(100,60,60,40,'#7d6233');for(let i=0;i<40;i++)r(100+(i*37)%60,60+(i*17)%40,1,1,'#5e4a24');
  for(let i=0;i<6;i++){const x=103+(i%3)*19,y=63+((i/3)|0)*19;r(x,y,11,13,'#e8dcc0');r(x+1,y+3,8,1,'#5a5a5a');r(x+1,y+5,6,1,'#8a8a8a');r(x+5,y-1,2,2,'#b5532e')}
  for(let i=0;i<4;i++){const x=114+(i%2)*19,y=66+((i/2)|0)*19;r(x,y,7,10,'#e6da8c');r(x,y,7,2,'#b0962e');r(x+1,y+4,5,1,'#8a7a6a');r(x+1,y+6,4,1,'#8a7a6a')}
  c.strokeStyle='#b0962e';c.lineWidth=1;c.beginPath();c.moveTo(108.5+dx,63+dy);c.lineTo(117+dx,67+dy);c.lineTo(127+dx,63+dy);c.lineTo(136+dx,67+dy);c.lineTo(146+dx,63+dy);c.stroke();
  // a curtain swag across the top, edge to edge
  for(let x=-4;x<VW+4;x++){const s=Math.sin(x/(VW/3)*Math.PI),h=6+Math.abs(s)*12;R(x,0,1,h,'#6a1a22');R(x,h,1,1,'#3a0a12')}R(-4,0,VW+8,3,'#c8a040');
  // the stage light itself, hung where the tube was
  R(dx+76,0,18,8,'#2a2a2e');R(dx+74,8,22,7,'#3a3a3e');R(dx+77,14,16,3,'#f4eebc')},
 lift:0,
 front(c,v){const{VW,VH,fy,dx,dy}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))},r=(x,y,w,h,col)=>R(x+dx,y+dy,w,h,col);
  r(20,128,130,6,'#7a5234');r(20,128,130,1,'#9a6c44');r(22,134,126,22,'#5a3a24');r(22,134,126,1,'#3e2818');r(26,138,30,14,'#4e3220');r(114,138,30,14,'#4e3220');
  r(108,118,34,10,'#e8dcc0');r(108,118,34,2,'#ff9ec8');r(107,116,36,2,'#d8c8b0');[[112,121],[121,121],[130,121]].forEach(([x,y])=>{r(x,y,7,4,'#d9772b');r(x+1,y,5,1,'#f0a860')});
  r(30,119,7,9,'#d8cdb4');r(31,119,5,1,'#3a2418');r(42,121,7,7,'#d8cdb4');r(43,121,5,1,'#3a2418');
  r(62,120,20,8,'#e6da8c');r(62,120,20,1,'#b0962e');r(64,123,12,1,'#8a7a6a');   // the envelope, OPENING NIGHT across its flap
  // footlights along the front of the desk
  R(0,dy+156,VW,6,'#1a1418');for(let x=6;x<VW;x+=22){R(x,dy+153,8,4,'#2a2420');R(x+1,dy+153,6,2,'#f4eebc');c.fillStyle='rgba(244,238,188,.12)';c.beginPath();c.arc(x+4,dy+150,14,0,6.283);c.fill()}}
};

return{paint,props,folk,portraits,fx,stage,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 1; spec 027): a payphone receiver on its coiled steel cord, black, frosted
// pale at the ear. Drawn in Season 2's look.
registerKeepsake('lantern-06',{w:22,h:24,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,22,24,-6,()=>{kShadow(20,20);
  R(3,2,6,5,D);R(4,3,4,3,'#e6da8c');R(5,6,4,10,D);R(6,7,2,8,'#2a2a2e');R(3,15,6,5,D);R(4,16,4,3,'#3a3a3e');   // the receiver
  for(let i=0;i<6;i++){R(10+i*2,17-(i%2),2,2,'#5a5a62');R(10+i*2,18-(i%2),1,1,D)}R(21,15,1,6,'#5a5a62')});   // the cord, coiled
 drawPin(x+11,y+1,'#c8a040')}});
