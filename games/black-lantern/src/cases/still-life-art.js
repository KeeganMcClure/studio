// Black Lantern · cases/still-life-art.js · Still Life's art (spec 028 part A, Dec 2, 2026). Exposes window.SLA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, the main street, houses, interiors and winter kits, and
// the winter carnival kit and steeple spec 034 draws first here: ice wall, ice arch, torch line, frozen fountain,
// steeple), painted with Black Lantern's palette. This file adds the case's own pieces: the ice palace and the carved
// figures on its steps, the booths with snow on them, the snow sculptures, the bandstand under snow, Main Street's
// fronts with French and English signs, the Thibodeau house and workshop, the Pelletier house, the shut mill and the
// frozen river, the rooms, the townsfolk on the map and in the dialog box, Big Hat's briefing place (a shut ski hill's
// ticket hut) and the keepsake. Season 2's early yellow creep goes on top from creep.js (window.BLC).
// Deep winter in a northern mill town (spec 028, Art): blue-white snow and a hard pale sky by day, dark pines, red brick;
// at night, torchlight on snow and the palace lit from inside in pallid yellow. No autumn, spring or summer Shelf pieces.
//
//   SLA.paint(M)             the map's still layer -> {c, glows}; SLA.props(M) its standing pieces, sorted with people
//   SLA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   SLA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   SLA.fx(ctx, o)           light and air after the light pass: flurries, chimney smoke, torch flames, the palace's glow,
//                            the mill floor's light shafts, then the yellow creep (BLC.fx, early)
//   SLA.FIGS                 the carved figures on the palace steps, by id: (R, E, C, ice, dark, hi) -> draws one. Part B
//                            can add to it or swap which stands where (the case's M.figures)
//   SLA.hut                  Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// Still Life's accent colors (spec 028, Art; Bible, Art, Palette and Season 2 look), on top of the base palette:
const SL_ACCENT={ice:'#8fd3ff',iceDeep:'#4f8fb8',mill:'#9a3a2a',pine:'#2e5a3e',pallid:'#e6da8c',tarnished:'#b0962e',glow:'#f4eebc',sky:'#c8dcec'};
window.SLA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=SL_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'early';
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}
// a hard pale winter sky (day) or a deep blue-black one (night), with a band of haze at the horizon
function sky(g,x0,x1,y0,y1,N){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,N?'#0e1424':'#9fb8d0');gr.addColorStop(1,N?'#2a3448':A.sky);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0)}
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};

// ================= GROUND =================
const snowC=()=>K.pal().snow||'#dfe6ee';
const GP={'*':(x,y)=>K.snow(x,y,T,false),t:(x,y)=>{if(hsh(x,y,609)<.01)return'#ffffff';const f=hsh(x>>2,y>>2,608),fp=((x>>2)*3+(y>>2)*5)%11===0&&hsh(x>>3,y>>3,610)<.45;return fp?'#bcc8d6':f<.3?'#d0d9e3':f>.85?'#e2e8f0':'#d8e0e9'},'=':(x,y)=>K.slush(x,y,T,false),
 ',':(x,y)=>{const n=hsh(x>>1,y>>1,601);return n<.1?shade(snowC(),-.05):n<.14?'#e8ecf0':K.stoneSidewalk(x,y,T,false)},
 i:(x,y)=>{const n=hsh(x>>2,y,602),c='#b8ccd8';if(hsh(x,y>>1,603)<.012)return'#e8f0f4';if(((x+y*3)>>3)%23===0&&hsh(x>>3,y>>3,604)<.5)return'#8aa0b0';return n<.3?shade(c,-.05):n>.85?'#c8dae4':c},
 n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'tile'),w:(x,y)=>K.floor(x,y,T,'wood'),
 o:(x,y)=>{const n=hsh(x>>1,y>>1,605);return n<.06?'#5a5852':(x%32===0||y%32===0)?'#565450':['#6e6c66','#686660','#74726a'][(hsh(x,y,606)*3)|0]}};
const SOFT=new Set('*t'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph;if(still[key]){M.palaceGlow=still[key].pg;return still[key]}M.palaceGlow=null;
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP['*'])(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // curbs where sidewalk meets road, a ridge of plowed snow along the road's edges
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='='){F(g,tx*T,ty*T+T-2,T,1,'#b8b4bc');F(g,tx*T,ty*T+T-1,T,1,'#3a3846')}
  if(a==='='&&b===','){F(g,tx*T,ty*T+T-1,T,1,'#3a3846')}
  if((a==='*'||a==='t')&&b==='='){for(let x=0;x<T;x+=2)F(g,tx*T+x,ty*T+T-2-((hsh(tx*T+x,ty,607)*2)|0),2,3,'#c8ccd6')}}
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(40,50,80,.22)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows,pg:M.palaceGlow}});
}
const BACK=new Set(['room','river','palace','skyline']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(40,40,70,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(40,40,70,.15)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
// snow on a flat ledge or a roof edge: a white cap with a soft lumpy top, icicles under it
function snowCap(g,x0,x1,y,o={}){const s=snowC();for(let x=x0;x<x1;x++){const h=2+((hsh(x>>1,y,611)*2)|0);F(g,x,y-h,1,h+1,hsh(x,y,612)<.1?'#ffffff':s)}F(g,x0,y+1,x1-x0,1,shade(s,-.2));if(o.ice!==false)K.icicles(g,x0+2,x1-2,y+1,T,{seed:x0+y})}
// a snowy roof: shingles peeking through a thick blanket of snow, a lit ridge and a hanging eave
function snowRoof(g,x0,x1,rt,rb,col,seed=0,chim=false){K.roof(g,x0,x1,rt,rb,col,T,seed,chim);const s=snowC(),w=x1-x0;
 for(let y=rt;y<rb-3;y++)for(let x=x0-2;x<x1+2;x++){const n=hsh(x>>1,y>>1,613+seed);if(n<.95||y<rt+3)F(g,x,y,1,1,y<rt+2?'#ffffff':n<.15?shade(s,-.08):s)}
 F(g,x0-3,rb-4,w+6,2,shade(s,-.15));K.icicles(g,x0,x1,rb-2,T,{seed,long:true})}
// a porch light by a door: lit at night (creep-tinted), it glows
function porchLight(g,x,y,M,glows){F(g,x,y,4,5,'#2a2030');F(g,x+1,y+1,2,3,isNight(M)?CR.lamp('#fff2b8',lvl(M)):'#d8d0a8');if(isNight(M))glows.push([x+2,y+3,T*1.2,.45])}
const STILL={
 // ---- the ice palace: towers at both ends, a keep in the middle with the doorway, walls between, steps in front ----
 palace(g,p,M,glows){const{x0,x1}=pbox(p),N=isNight(M),lit=N?A.pallid:null,cx=(x0+x1)/2;
  const wall=(a,b,top,fb,o={})=>K.iceWall(g,a,b,top,fb,T,Object.assign({lit,crenel:true},o));
  // the back curtain wall, the side walls, the towers, the keep (back to front)
  wall(x0+24,x1-24,30,104,{seed:1});
  wall(x0+30,cx-34,48,120,{seed:2});wall(cx+34,x1-30,48,120,{seed:3});
  for(const[a,b,s]of[[x0+6,x0+40,4],[x1-40,x1-6,5]]){wall(a,b,8,124,{seed:s});
   for(const y of[30,62])F(g,(a+b)/2-3,y,6,12,N?A.glow:'#2a4a66'),F(g,(a+b)/2-3,y,6,2,N?'#ffffff':A.iceDeep);
   F(g,(a+b)/2,-6,1,12,'#4a3a2a');F(g,(a+b)/2+1,-6,7,4,p.flag||'#c8402e');F(g,(a+b)/2+1,-2,5,1,shade(p.flag||'#c8402e',-.3))}
  wall(cx-34,cx+34,12,124,{seed:6});
  // the doorway: dark blue by day, pale and bright from inside at night
  const dw=24,dt=86;g.fillStyle=N?A.glow:'#1e3046';g.beginPath();g.moveTo(cx-dw/2,124);g.lineTo(cx-dw/2,dt+dw/2);g.arc(cx,dt+dw/2,dw/2,Math.PI,0);g.lineTo(cx+dw/2,124);g.fill();
  if(!N){F(g,cx-dw/2+2,dt+14,4,124-dt-14,'#2e4864')}else{F(g,cx-6,dt+16,12,124-dt-16,'#fffbe8')}
  F(g,cx-dw/2-2,108,dw+4,2,'#8a2a3a');F(g,cx-dw/2-3,104,2,16,'#c8a040');F(g,cx+dw/2+1,104,2,16,'#c8a040');  // the velvet rope
  // keep windows
  for(const dx of[-20,14])F(g,cx+dx,40,6,14,N?A.glow:'#2a4a66'),F(g,cx+dx,40,6,2,N?'#ffffff':A.iceDeep);
  // snow on the crenels and along the wall tops
  for(let x=x0+6;x<x1-6;x+=2)if(hsh(x,1,621)<.35)F(g,x,hsh(x,2,621)<.5?6:28,2,2,'#ffffff');
  // the steps: three tiers of packed snow and ice across the front
  for(const[y,h,inset]of[[124,6,20],[130,6,12],[136,8,4]]){F(g,x0+inset,y,x1-x0-inset*2,h,N?'#d8dcd0':'#e4ecf2');F(g,x0+inset,y,x1-x0-inset*2,1,'#ffffff');F(g,x0+inset,y+h-1,x1-x0-inset*2,1,N?'#9a9c90':'#a8b8c8')}
  M.palaceGlow=N?[[cx,100,110,.5],[x0+23,60,56,.4],[x1-23,60,56,.4],[x0+80,80,60,.3],[x1-80,80,60,.3]]:null},
 // ---- Main Street ----
 // rows 0-2: a hard pale sky, far snowy hills with pines on them, the roofs of the next street, and up the path between
 // the diner and the store, the palace's towers far off over the trees
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M);sky(g,x0,x1,0,fb,N);
  for(let x=x0;x<x1;x++){const h=14+Math.sin(x/37)*5+Math.sin(x/11)*2;F(g,x,fb-h,1,h,N?'#3a4456':'#dfe8f0');if(hsh(x>>2,1,622)<.35){const t=6+((hsh(x>>2,2,622)*6)|0);F(g,x,fb-h-t+2,1,t,N?'#1e2a2a':'#5a7a6a')}}
  const px=20*T+8;for(const[dx,w,h]of[[-14,8,22],[10,8,22],[-4,12,30]]){F(g,px+dx-w/2,fb-14-h,w,h,N?A.pallid:'#cfe8f4');F(g,px+dx-w/2,fb-14-h,w,2,N?A.glow:'#ffffff');for(let k=0;k<w;k+=3)F(g,px+dx-w/2+k,fb-16-h,2,2,N?A.pallid:'#cfe8f4')}
  if(N)M.palaceGlow=[[px,fb-30,40]];
  for(const[a,b,col]of[[x0+20,x0+150,'#5a4a4a'],[x0+380,x0+520,'#4a4a5a'],[x0+600,x1-10,'#5a4a44']]){F(g,a,fb-12,b-a,12,N?shade(col,-.4):col);F(g,a,fb-16,b-a,5,N?'#8a94a4':'#f4f8fc')}},
 hall(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),dx=p.door*T+8,cream='#e4dccc';
  const rt=fb-76,rb=fb-46,wy=fb-42;   // the roof starts level with the stores' tops; the steeple rises into the sky rows above
  snowRoof(g,x0,x1,rt,rb,'#4a4a5a',2);K.wall(g,x0,x1,rb,fb,'siding',cream,T);F(g,x0,rb,x1-x0,2,'rgba(20,13,22,.35)');
  for(const wx of[x0+12,x0+34,x1-46,x1-24]){F(g,wx-1,wy-1,14,18,'#2a2030');F(g,wx,wy,12,16,N?CR.lamp('#e7b65a',lvl(M)):'#e7b65a');F(g,wx,wy,12,3,N?'#fff2c8':'#f0d090');F(g,wx+5,wy,1,16,'#3a2830');F(g,wx,wy+8,12,1,'#3a2830');glows.push([wx+6,wy+8,T,.3])}
  K.door(g,dx-5,fb-1.05*T,fb,'#6a3a2a',T);K.door(g,dx+5,fb-1.05*T,fb,'#6a3a2a',T);
  signOn(g,[dx-38,fb-1.6*T,76,9],'SALLE PAROISSIALE','#2e3a5a','#e8e0c8');
  const st=get('steeple',()=>K.steeple('wood'));g.drawImage(st.c,Math.round((x0+x1)/2-st.ax),Math.round(rt+14-st.ay));
  snowCap(g,x0,x1,rb,{ice:true});porchLight(g,dx+14,fb-1.3*T,M,glows);shadowBelow(g,x0,x1,fb)},
 diner(g,p,M,glows){front(g,p,M,glows,'#8a5a3e',['CASSE-CROUTE','MARCOUX · DINER'],'#3a6a5a','#f0e8c8')},
 store(g,p,M,glows){const s=front(g,p,M,glows,'#7a3a2e',['MAGASIN GENERAL','GENERAL STORE'],'#e8e0c8','#2a3a5a');
  CR.sign(g,'playbill',p.x*T+10,(p.y+p.h)*T-12,{w:7,h:9,glass:true})},   // the creep: a playbill in the store window
 office(g,p,M,glows){front(g,p,M,glows,'#6a6a72',['BUREAU MUNICIPAL','TOWN OFFICE'],'#2a3a5a','#e8e0c8');
  CR.sign(g,'chalk',(p.x+p.w)*T-12,(p.y+p.h)*T-10,{shape:0})},           // the creep: a chalk mark low on the wall
 greengate(g,p,M,glows){const{x0,x1,fb}=pbox(p);
  for(const x of[x0+2,x1-14]){F(g,x,fb-44,12,44,'#8a8478');F(g,x,fb-44,12,3,'#a8a498');for(let y=fb-40;y<fb;y+=6)F(g,x,y,12,1,'#6a665e');F(g,x+9,fb-44,3,44,'#6a665e');snowCap(g,x-1,x+13,fb-44,{ice:false})}
  g.strokeStyle='#2a2030';g.lineWidth=1;g.beginPath();g.moveTo(x0+14,fb-40);g.quadraticCurveTo((x0+x1)/2,fb-30,x1-14,fb-40);g.stroke();
  signOn(g,[(x0+x1)/2-34,fb-42,68,9],"CARNAVAL D'HIVER",'#2e4a6a','#f4eebc');
  CR.sign(g,'ribbon',x1-11,fb-30)},                                          // the creep: a yellow ribbon tied on the gatepost
 lot(g,p){const{x0,x1,fb}=pbox(p);for(let i=0;i<5;i++){const x=x0+10+i*14,y=fb-12-(i%2)*10;g.fillStyle='#d8e0ea';g.beginPath();g.ellipse(x,y,10,6,0,0,6.283);g.fill();g.fillStyle='#ffffff';g.fillRect(x-6,y-5,7,2)}},
 // ---- the lane ----
 thibhouse(g,p,M,glows){house(g,p,M,glows,{col:'#8a3a2e',roof:'#3a3440',chim:true,seed:4,shutters:'#2a2a30'});
  const{x1}=pbox(p);F(g,x1-14,62,8,10,'#2a2030');},
 workshop(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),dx=p.door*T+8;
  snowRoof(g,x0,x1,y0,y0+30,'#3a3a44',7);K.wall(g,x0,x1,y0+30,fb,'batten','#6a4a32',T);
  K.door(g,dx,fb-1.2*T,fb,'#5a3a24',T,true);signOn(g,[x0+6,y0+34,x1-x0-12,9],'THIBODEAU · GLACE · ICE','#e8e0c8','#2a5a8a');
  glows.push(K.windowPane(g,x0+8,y0+48,12,12,T,false));glows.push(K.windowPane(g,x1-20,y0+48,12,12,T,false));
  porchLight(g,dx+16,fb-1.4*T,M,glows);shadowBelow(g,x0,x1,fb)},
 pellhouse(g,p,M,glows){house(g,p,M,glows,{col:'#8a9a8e',roof:'#2e3440',chim:true,seed:9,shutters:'#3a4a3a'})},
 // ---- the mill: brick front, tall arched windows boarded or dark, a smokestack, faded painted letters ----
 millfront(g,p,M,glows){const{x0,x1,fb}=pbox(p),bk=A.mill,top=24,dx=p.door*T+8;
  sky(g,x0-2*T,x1+8*T,0,top+4);
  F(g,x0,top,x1-x0,fb-top,shade(bk,-.45));
  for(let y=top;y<fb;y+=3){const row=(y/3)|0;for(let x=x0-((row%2)*3);x<x1;x+=6){const xs=Math.max(x,x0),xe=Math.min(x+5,x1);if(xe>xs)F(g,xs,y,xe-xs,2,[bk,shade(bk,-.08),shade(bk,.06),'#8a4a3a'][(hsh(x,y,631)*4)|0])}}
  // the smokestack, off the top of the map
  const sx=x1-56;F(g,sx,0,22,top,shade(bk,-.15));for(let y=0;y<top;y+=3)F(g,sx,y,22,1,shade(bk,-.35));F(g,sx+16,0,6,top,'rgba(20,13,22,.3)');M.stack=[sx+11,0];
  for(let wx=x0+10;wx<x1-14;wx+=26){if(Math.abs(wx+8-dx)<18)continue;for(const wy of[top+4,top+48]){F(g,wx-1,wy-1,18,32,shade(bk,-.5));g.fillStyle='#1e1a24';g.beginPath();g.moveTo(wx,wy+30);g.lineTo(wx,wy+8);g.arc(wx+8,wy+8,8,Math.PI,0);g.lineTo(wx+16,wy+30);g.fill();
   if(hsh(wx,wy,632)<.55){for(let y=wy+6;y<wy+30;y+=5)F(g,wx,y,16,4,hsh(wx,y,633)<.5?'#7a6a52':'#6a5a44')}else{F(g,wx+2,wy+10,5,6,'#5a6a7a');F(g,wx+9,wy+18,5,8,'#4a5a6a')}
   F(g,wx-2,wy+30,20,3,'#b8a898');snowCap(g,wx-2,wx+18,wy+30,{ice:false})}}
  // faded painted letters across the brick
  K.signText(g,'PAPETERIE · SAINT-AURELE · 1911',x0+14,top+39,'rgba(232,220,190,.55)',1);
  F(g,dx-10,fb-26,20,26,'#2a2030');F(g,dx-8,fb-24,16,24,'#5a4a3a');for(let y=fb-22;y<fb-2;y+=4)F(g,dx-8,y,16,1,'#4a3a2a');F(g,dx+4,fb-14,3,3,'#8a8478');
  F(g,x0,fb-4,x1-x0,4,'#4a3a3a');snowCap(g,x0,x1,top+2,{ice:false});shadowBelow(g,x0,x1,fb)},
 river(g,p){const{x0,x1,y0}=pbox(p);for(let x=x0;x<x1;x++){const h=3+((hsh(x>>2,1,641)*4)|0);F(g,x,y0-2,1,h,hsh(x,2,641)<.1?'#ffffff':'#e8eef4');F(g,x,y0-2+h,1,1,'#8a9aa8')}
  for(let i=0;i<12;i++){const x=x0+hsh(i,3,641)*(x1-x0);for(let k=0;k<4;k++)F(g,x+k*2,y0-6-k,1,5+k,'#6a5a3a')}},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind={workshop:['panel','#7a5a3a'],kitchen:['plain','#d8c8a0'],pelletier:['plain','#b8b8a0'],hall:['plain','#d8d4c4'],records:['panel','#6a5a48'],millin:['plain','#5a4a46'],palacein:['ice','#e6da8c']}[M.id]||['plain','#b8a888'];
  if(M.id==='millin'){for(let y=0;y<3*T;y+=3){const row=(y/3)|0;for(let x=T-((row%2)*3);x<W-T;x+=6)F(g,x,y,5,2,[A.mill,shade(A.mill,-.15),'#6a3a2e'][(hsh(x,y,651)*3)|0])}F(g,T,0,W-2*T,3*T,'rgba(10,8,18,.35)')}
  else if(kind[0]==='ice'){K.iceWall(g,T,W-T,0,3*T,T,{lit:A.pallid,seed:7});glows.push([W/2,1.5*T,W*.6,.45])}  // the palace hall (part B): block ice lit from inside
  else K.innerWall(g,T,W-T,0,3*T,kind[0],kind[1],T);
  const wc=M.id==='palacein'?['#6a7a8a','#c8dcec','#8a9aaa']:['#1e1826','#3a3046','#2a2236'];
  F(g,0,0,T,H,wc[0]);F(g,T-2,0,2,H-T,wc[1]);F(g,W-T,0,T,H,wc[0]);F(g,W-T,0,2,H-T,wc[2]);
  F(g,0,H-T,W,T,'#1e1826');F(g,T,H-T,W-2*T,2,'#3a3046');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){F(g,x*T+1,H-T,T-2,T,'#6a4a3a');F(g,x*T+3,H-T+3,T-6,T-6,'#8a5a3a');for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,'#5a3a2a')}
   else{const sx=x===0?0:W-T;F(g,sx,y*T-14,T,T+14,'#4a3828');F(g,sx+(x===0?T-4:2),y*T-12,2,T+12,'#2a1e16')}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)}
};
// a two-story New England house: a steep snowy roof, clapboard, two rows of windows with shutters, a door with a light
function house(g,p,M,glows,o){const{x0,x1,y0,fb}=pbox(p),dx=p.door*T+8,eave=y0+38;
 snowRoof(g,x0,x1,y0,eave,o.roof,o.seed,o.chim);K.wall(g,x0,x1,eave,fb,'siding',o.col,T);F(g,x0,eave,x1-x0,2,'rgba(20,13,22,.35)');
 for(let wx=x0+8;wx+12<x1-4;wx+=22){for(const wy of[eave+8,fb-34]){if(wy===fb-34&&Math.abs(wx+6-dx)<14)continue;glows.push(K.windowPane(g,wx,wy,12,14,T,true));F(g,wx-4,wy,3,14,o.shutters);F(g,wx+13,wy,3,14,o.shutters);snowCap(g,wx-2,wx+14,wy+14,{ice:false})}}
 K.door(g,dx,fb-.95*T,fb,'#3a3a4a',T);F(g,dx-10,fb-2,20,2,'#b8b0a0');porchLight(g,dx+10,fb-1.25*T,M,glows);shadowBelow(g,x0,x1,fb)}
// a storefront on Main Street with its sign in French and English, snow on the cornice and the sills
function front(g,p,M,glows,col,lines,sign,ink){const{x0,x1,fb}=pbox(p),N=isNight(M);const s=K.storefront(g,x0,x1,fb-4.5*T,fb,T,{col,door:p.door*T+8,upper:true,trim:'#e0dccc'});
 signOn(g,s.sign,lines,sign,ink);if(!N)s.glows.forEach(gl=>glows.push(gl));else glows.push(s.glows[0]);snowCap(g,x0-1,x1+1,fb-4.5*T,{ice:false});shadowBelow(g,x0,x1,fb);return s}
const DECOR={
 workshop(g,M,glows){glows.push(K.windowPane(g,9.4*T,.5*T,1.6*T,1.3*T,T,false));F(g,9.4*T+2,.5*T+2,1.6*T-4,4,'#ffffff')},
 kitchen(g,M,glows){glows.push(K.windowPane(g,2*T,.4*T,1.6*T,1.4*T,T,true));F(g,4.5*T,.5*T,18,22,'#e8e2d0');F(g,4.5*T+2,.5*T+2,14,4,'#c8402e');for(let i=0;i<4;i++)F(g,4.5*T+2,.5*T+9+i*3,14,1,'#8a8070');
  F(g,10*T,.6*T,12,12,'#f4efe6');F(g,10*T+5,.6*T+2,1,5,'#2a2030');F(g,10*T+5,.6*T+6,4,1,'#2a2030')},
 pelletier(g,M,glows){glows.push(K.windowPane(g,9*T,.4*T,1.6*T,1.4*T,T,true));F(g,2.5*T,1.4*T,20,2,'#6a4a32');F(g,2.5*T+2,1.4*T-8,6,8,'#c8b890');F(g,2.5*T+12,1.4*T-6,5,6,'#6a7a8a')},
 hall(g,M,glows){for(const x of[6,12.2])glows.push(K.windowPane(g,x*T,.4*T,1.2*T,1.8*T,T,false));F(g,8.6*T,.3*T,22,16,'#e8e0c8');F(g,8.6*T+3,.3*T+3,16,10,'#7a2a3a');F(g,8.6*T+8,.3*T+5,6,6,'#d6a43a')},
 records(g,M){F(g,7*T,.4*T,16,10,'#e8e2d0');K.signText(g,'1890',7*T+1,.4*T+2,'#2a2030')},
 millin(g,M,glows){for(const x of[3,9,15,20]){F(g,x*T,.3*T,1.4*T,1.6*T,'#1a1820');F(g,x*T+2,.3*T+2,1.4*T-4,1.6*T-4,'#5a6a7a');F(g,x*T+2,.3*T+2,1.4*T-4,4,'#8a9aaa');F(g,x*T+.7*T-1,.3*T,2,1.6*T,'#1a1820');F(g,x*T,.3*T+.8*T,1.4*T,2,'#1a1820')}}
};

// ================= STANDING PIECES =================
// the carved figures on the palace steps: each a different shape, so a player can tell one from another (spec 028, Art).
// ice: the figure's ice color, dark its shadow side, hi its glints. Drawn on a small block plinth.
const FIGS={
 fiddler(R,E,C,i,d,h){E(14,10,6,7,i);R(9,16,11,22,i,{sh:4});R(10,36,4,18,i);R(15,36,4,18,d);R(18,18,10,3,i);R(26,10,3,10,i);R(20,12,9,4,d);R(2,8,12,2,h);R(4,18,6,3,i);C(12,9,1,h)},
 skater(R,E,C,i,d,h){E(10,14,6,6,i);R(6,19,12,14,i,{sh:4});R(0,20,8,3,i);R(18,16,10,3,i);R(8,32,4,20,i);R(13,30,12,4,d);R(22,30,4,6,d);R(4,52,12,2,h);R(20,36,8,2,h);C(8,12,1,h)},
 woman(R,E,C,i,d,h){E(14,9,6,7,i);R(10,15,9,10,i,{sh:3});for(let y=25;y<54;y++){const w=10+(y-25)*.5;R(14-w/2,y,w,1,y%5?i:d)}R(20,22,8,4,d);E(24,27,6,4,i);R(21,24,6,1,h);C(12,8,1,h)},
 child(R,E,C,i,d,h){E(9,22,5,6,i);R(5,27,9,13,i,{sh:3});R(6,40,3,14,i);R(10,40,3,14,d);R(13,30,10,2,d);R(20,44,10,6,i);R(18,50,14,2,d);R(19,46,12,1,h);C(8,20,1,h)},
 dog(R,E,C,i,d,h){E(14,40,9,12,i);E(16,24,6,7,i);R(10,18,3,6,i);R(18,18,3,6,d);R(14,30,6,3,d);R(8,48,6,6,i);R(18,48,6,6,d);R(22,44,6,3,i);C(15,23,1,h);R(13,36,5,2,h)},
 // part B: the old man in a work coat, one hand up as if to knock (his face is a real face: a nick in one eyebrow), and
 // the tall blank figure in a robe that stands in his place on the last night, its face smooth
 pelletier(R,E,C,i,d,h){E(16,10,6,7,i);R(10,17,13,20,i,{sh:4});R(20,17,3,20,d);R(11,37,5,17,i);R(17,37,5,17,d);R(22,8,4,12,i);R(23,5,3,4,i);
  R(6,20,4,14,i);R(4,32,3,22,d);R(13,8,2,1,'#5a7a98');R(18,8,2,1,'#5a7a98');R(18,7,1,1,h);R(14,13,5,1,d);R(12,4,9,3,d);C(14,9,1,h)},
 blank(R,E,C,i,d,h){for(let y=16;y<54;y++){const w=8+(y-16)*.45;R(16-w/2,y,w,1,y%4?i:d)}E(16,9,6,8,'#f4eebc');E(14,7,2,3,'#ffffff');R(9,2,14,4,i);R(9,4,2,12,i);R(21,4,2,12,d);
  R(4,22,4,18,i);R(24,22,4,18,d)}
};
function figure(kind,lit){return{size:[32,62,0,0],anchor:[16,60],lights:[],draw({R,E,C}){const ice=lit?'#e8e0b8':'#cfe8f4',dark=lit?'#b8ac70':'#8ab8d4',hi='#ffffff';
 R(4,54,24,6,lit?'#d8d0a0':'#b8d4e4',{sh:6});R(4,54,24,1,hi);(FIGS[kind]||FIGS.dog)(R,E,C,ice,dark,hi)}}}
const SPEC={
 // part B: an ice bench with carved people seated on it, backs straight, facing the stage (away from us)
 icebench:n=>({size:[n*32,44,0,0],anchor:[n*16,42],lights:[],draw({R,E}){const i='#cfe8f4',d='#8ab8d4',h='#ffffff';R(0,32,n*32,10,d);R(0,32,n*32,2,h);
  for(let k=0;k<n*2-1;k++){const x=6+k*16;R(x,14,12,18,k%2?d:i);E(x+6,10,5,6,i);R(x+1,15,2,10,h);R(x+3,28,7,4,d)}}}),
 // a snowy spruce: tiers of dark green, each with snow on its upper edge
 pine:()=>({size:[44,92,0,0],anchor:[22,88],lights:[],draw({R}){const g=A.pine,s=snowC();R(19,74,6,14,'#4a3a2a');
  for(let t=0;t<5;t++){const y=8+t*14,w=10+t*7;for(let k=0;k<16;k++){const ww=w*(k/16),yy=y+k;R(22-ww,yy,ww,1,g);R(22,yy,ww,1,shade(g,-.25))}
   for(let k=0;k<6;k++){const ww=w*(k/16)*.9;R(22-ww,y+k+1,ww*1.6,1,k<3?s:shade(s,-.1))}}R(21,2,2,8,shade(g,-.2));R(20,3,4,2,s)}}),
 sculpt:k=>({size:[36,52,0,0],anchor:[18,50],lights:[],draw({R,E,C}){const s='#eef2f6',d='#b8c8d8',hi='#ffffff';R(2,44,32,6,d);R(2,44,32,2,s);
  if(k==='bear'){E(18,30,10,14,s);E(18,12,7,7,s);E(12,6,3,3,s);E(24,6,3,3,s);R(8,20,6,10,s);R(22,20,6,10,d);E(18,15,3,2,d);C(16,10,1,'#3a3a44');C(21,10,1,'#3a3a44');R(24,22,4,3,'#3a6ac8')}
  else if(k==='moose'){E(18,32,12,12,s);E(20,16,6,9,s);E(22,24,4,4,d);for(const[x,w]of[[6,10],[22,10]]){R(x,6,w,3,s);R(x,2,2,5,s);R(x+4,3,2,4,s);R(x+8,2,2,5,s)}C(18,14,1,'#3a3a44')}
  else if(k==='owl'){E(18,28,11,16,s);E(18,14,10,8,s);R(10,4,4,6,s);R(22,4,4,6,s);C(14,14,3.4,d);C(22,14,3.4,d);C(14,14,1.6,'#2a2a30');C(22,14,1.6,'#2a2a30');R(17,18,2,3,'#c8a040');for(let y=26;y<40;y+=4)R(12,y,12,1,d)}
  else{R(4,22,28,22,s,{sh:6});for(let x=4;x<32;x+=6)R(x,18,4,4,s);R(14,10,8,12,s);R(14,6,3,4,s);R(19,6,3,4,s);R(15,32,6,12,d);R(4,22,28,1,hi)}}}),
 bandstand:N=>({size:[196,176,0,0],anchor:[98,170],lights:N?[[98,110,1.2,.3]]:[],draw({R,E}){const s=snowC(),w='#e8e2d4',wd='#b8b0a0',rf='#4a5a6a';
  R(4,128,188,36,w,{sh:30});for(let x=8;x<188;x+=8){R(x,136,4,24,shade(w,-.25))}R(0,124,196,6,shade(w,.1));R(0,124,196,2,'#ffffff');
  for(const x of[12,58,104,150,180])R(x,60,6,66,w,{sh:2});R(4,104,188,4,wd);for(let x=8;x<188;x+=6)R(x,108,2,16,wd);
  for(let y=10;y<64;y++){const t=(y-10)/54,ww=20+t*176;R(98-ww/2,y,ww,1,y<14?'#ffffff':rf);R(98,y,ww/2,1,shade(rf,-.25))}
  for(let y=10;y<60;y++){const t=(y-10)/54,ww=(20+t*176)*.96;R(98-ww/2,y,ww,1,hsh(y,1,661)<.1?shade(s,-.08):s)}
  R(0,58,196,6,shade(s,-.12));for(let x=4;x<192;x+=6){const L=4+((hsh(x,2,661)*10)|0);R(x,64,2,L,'#dceaf4')}R(95,0,6,12,'#c8a040');E(98,2,4,3,'#c8a040');
  R(30,160,40,4,s);R(120,158,50,6,s)}}),
 woodstove:()=>({size:[32,48,0,0],anchor:[16,46],lights:[[16,30,1,.4]],draw({R,E}){R(4,18,24,24,'#2a2a30',{sh:6});R(2,16,28,4,'#3a3a44');R(8,24,16,12,'#1a1a20');R(10,28,12,6,'#e8742a');R(12,30,8,2,'#ffd166');R(13,0,6,18,'#2a2a30');R(6,42,4,4,'#2a2a30');R(22,42,4,4,'#2a2a30')}}),
 armchair:()=>({size:[36,44,0,0],anchor:[18,42],lights:[],draw({R}){const c='#6a4a5a';R(4,0,28,20,c,{sh:8});R(0,14,8,22,shade(c,-.1),{sh:3});R(28,14,8,22,shade(c,-.15));R(6,20,24,14,shade(c,.08),{sh:6});R(6,34,24,6,shade(c,-.3));R(6,0,16,8,'#c8b898')}}),
 radiator:()=>({size:[32,30,0,0],anchor:[16,28],lights:[],draw({R}){for(let x=2;x<30;x+=4){R(x,4,3,22,'#b8b8c0');R(x,4,1,22,'#d8d8e0')}R(0,24,32,3,'#8a8a94')}}),
 sidetable:()=>({size:[24,30,0,0],anchor:[12,28],lights:[],draw({R}){R(2,8,20,4,'#6a4a32',{sh:4});R(4,12,3,16,'#4a3424');R(17,12,3,16,'#4a3424');R(5,2,6,6,'#e8e2d0');R(14,4,6,3,'#2a2a30')}}),
 piano:()=>({size:[64,52,0,0],anchor:[32,50],lights:[],draw({R}){R(2,2,60,44,'#3a2418',{sh:12});R(4,26,56,4,'#f4f0e6');for(let x=6;x<58;x+=4)R(x,26,2,2,'#1a1418');R(6,6,52,16,'#4a3022');R(4,46,4,4,'#2a1810');R(56,46,4,4,'#2a1810')}}),
 longtable:()=>({size:[128,30,0,0],anchor:[64,28],lights:[],draw({R}){R(0,4,128,10,'#e8e2d0',{sh:10});R(0,4,128,2,'#ffffff');R(4,14,3,14,'#8a8a94');R(121,14,3,14,'#8a8a94');for(let x=10;x<120;x+=22){R(x,5,8,4,'#c8c8d0');R(x+10,5,4,3,'#a8402e')}}}),
 chair:()=>({size:[22,40,0,0],anchor:[11,38],lights:[],draw({R}){R(3,0,16,14,'#7a7a84',{sh:3});R(3,0,16,2,'#9a9aa4');R(2,16,18,5,'#8a8a94',{sh:3});R(3,21,2,17,'#4a4a54');R(17,21,2,17,'#4a4a54')}}),
 readtable:()=>({size:[64,40,0,0],anchor:[32,38],lights:[[32,6,1,.3]],draw({R}){R(0,12,64,8,'#6a4a32',{sh:12});R(4,20,4,18,'#4a3424');R(56,20,4,18,'#4a3424');R(8,6,18,6,'#5a2a2a');R(10,7,14,4,'#e8e2d0');R(30,8,14,4,'#2a3a5a');R(48,0,8,12,'#3a3a44')}}),
 machine:()=>({size:[208,60,0,0],anchor:[104,58],lights:[],draw({R,E}){R(0,40,208,16,'#3a3a44',{sh:30});for(let x=8;x<200;x+=24){E(x+8,26,10,10,'#5a5a64');E(x+8,26,7,7,'#6a6a74');E(x+6,24,3,3,'#8a8a94');R(x+7,36,2,6,'#2a2a30')}R(0,12,208,4,'#2a2a30');R(0,12,208,1,'#4a4a54');for(let x=0;x<208;x+=52)R(x,12,4,30,'#2a2a30');R(30,44,20,6,'#8a5a2a')}}),
 vat:()=>({size:[64,58,0,0],anchor:[32,56],lights:[],draw({R,E}){E(32,50,30,6,'#2a2a30');R(2,14,60,36,'#5a5a64',{sh:18});E(32,14,30,7,'#6a6a74');E(32,14,26,5,'#2a2a30');for(const y of[24,40])R(2,y,60,2,'#3a3a44')}}),
 pillar:()=>({size:[16,96,0,0],anchor:[8,94],lights:[],draw({R}){R(4,0,8,92,'#4a4a54',{sh:3});R(2,88,12,6,'#3a3a44');R(2,0,12,4,'#3a3a44')}}),
 rolls:()=>({size:[96,56,0,0],anchor:[48,54],lights:[],draw({R,E}){for(const[x,y]of[[2,26],[34,26],[66,26],[18,2],[50,2]]){R(x,y+4,28,22,'#d8ccaa',{sh:8});E(x+4,y+15,4,11,'#c8b890');E(x+4,y+15,2,3,'#6a5a44');R(x,y+4,28,2,'#e8dcc0')}}}),
 blocks:v=>({size:[v?32:64,v?40:44,0,0],anchor:[v?16:32,v?38:42],lights:[],draw({R}){const n=v?1:2;for(let r=0;r<(v?3:3);r++)for(let k=0;k<n+(r%2?0:0);k++){const x=k*32+(r%2?4:0),y=30-r*13;if(x+28>(v?32:64))continue;const c=['#bfe0f0','#a9d6ea','#cde8f4'][(k+r)%3];
  R(x+1,y,28,12,c,{sh:6});R(x+1,y,28,2,'#ffffff');R(x+4,y+4,2,2,'#e8f4fa')}}}),
 carving:()=>({size:[36,56,0,0],anchor:[18,54],lights:[],draw({R,E}){R(4,44,28,10,'#6a6a74',{sh:6});E(18,44,14,3,'#8a8a94');R(8,10,20,34,'#bfe0f0',{sh:6});R(10,4,14,8,'#bfe0f0');R(8,10,20,2,'#ffffff');R(12,20,4,10,'#9ac8e0');R(20,14,2,20,'#e8f4fa')}}),
 // a cord of split firewood between two posts, log ends out, a cap of snow on top
 woodpile:()=>({size:[64,48,0,0],anchor:[32,46],lights:[],draw({R,E}){R(2,6,4,40,'#4a3424');R(58,6,4,40,'#4a3424');R(6,10,52,34,'#3a2a1e');
  for(let y=12;y<44;y+=7)for(let x=8+((y/7|0)%2)*3;x<56;x+=7){E(x+3,y+3,3.4,3.2,'#8a6a4a');E(x+3,y+3,2,1.8,hsh(x,y,672)<.5?'#c8a878':'#b89868');R(x+3,y+3,1,1,'#8a6a4a')}
  for(let x=0;x<64;x++){const h=5+((hsh(x>>1,1,673)*3)|0);R(x,10-h,1,h,hsh(x,2,673)<.1?'#ffffff':snowC())}R(2,9,60,2,'#c8d0da')}}),
 logs:()=>({size:[128,56,0,0],anchor:[64,54],lights:[],draw({R,E}){for(let r=0;r<4;r++)for(let k=0;k<6-r;k++){const x=6+k*20+r*10,y=44-r*11;E(x+8,y+4,8,6,'#6a5038');E(x+8,y+4,5,4,'#b89a6a')}
  for(let x=4;x<124;x+=2){const h=4+((hsh(x,1,671)*5)|0);R(x,10+Math.abs(64-x)*.45-h,2,h+2,snowC())}}}),
 loader:()=>({size:[128,80,0,0],anchor:[64,78],lights:[],draw({R,E}){const r='#8a4a2a';R(10,48,70,22,r,{sh:16});R(16,30,30,20,shade(r,-.1));R(20,34,20,10,'#3a4a5a');E(26,70,10,8,'#2a2a30');E(66,70,10,8,'#2a2a30');
  for(let i=0;i<14;i++)R(56+i*4,40-i*2.4,6,4,r);R(108,6,4,22,r);R(100,26,16,4,shade(r,-.3));R(10,46,70,3,snowC());R(16,28,30,3,snowC());R(60,32,30,2,snowC())}}),
 townsign:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R}){R(8,20,4,22,'#4a3424');R(84,20,4,22,'#4a3424');R(0,0,96,24,'#2e4a3a',{sh:10});R(2,2,92,20,'#3a5a4a');R(0,0,96,2,'#5a7a6a');R(0,-2,96,3,snowC())}})
};
const PROPK=new Set(['woodpile','pine','fig','torch','booth','sculpt','bandstand','fountain','arch','lamp','car','snowbank','mailbox','bench','townsign','blocks','woodpile','logs','loader','fence',
 'saws','chisels','nbdesk','blockpile','carving','woodstove','tongs','stove','sink','fridge','table','hooks','rug','armchair','photos','clock','radiator','sidetable','notices','piano','longtable','chairs','files','shelf','readtable','bulb','machine','vat','pillar','rolls','chainhoist','stage','icebench']);
const NOSHADOW=new Set(['stage','saws','chisels','hooks','rug','photos','clock','notices','files','bulb','tongs','chainhoist','lamp','pine','arch','fig','torch','snowbank']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}))};
 const dyn=(p,fx,fy,top,draw,o={})=>out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top,draw,lights:o.lights||[]},o.extra||{}));
 const canopy=(a,cx,fy,p,inset=10)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-18]}})};
 const nk=N?'n':'d';
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'pine':canopy(get('pine',SPEC.pine),cx,fy+1,p,8);break;
  case'fig':add(get('fig'+p.fig+nk,()=>figure(p.fig,N)),cx,fy-1,p);break;
  case'torch':{const a=get('torch'+(p.lit?1:0),()=>K.torch(!!p.lit));add(a,cx,fy+1,p,{pool:!!p.lit,extra:p.lit?{flame:[cx-a.ax+a.sx(K.TORCH_TOP[0]),fy+1-a.ay+a.sy(K.TORCH_TOP[1]),p.seed|0]}:{}});out[out.length-1].lights.forEach(l=>{l[2]*=.42;l[3]*=.8});break}
  case'booth':{const a=get('booth'+p.booth+nk,()=>K.booth({cafe:'#2e5a8a',tire:'#a8402e',beignes:'#3a7a4a'}[p.booth]));
   if(!a.named){a.named=1;const g=a.c.getContext('2d');const t={cafe:'CAFE',tire:'TIRE',beignes:'BEIGNES'}[p.booth],tw=K.signWidth(t);K.signText(g,t,Math.round(a.sx(36)-tw/2),a.sy(-9),'#2a2030');
    for(let x=a.sx(4);x<a.sx(68);x++){const h=2+((hsh(x,1,681)*2)|0);F(g,x,a.sy(-14)-h,1,h,'#f4f8fc')}
    if(N){F(g,a.sx(4),a.sy(4),a.sx(68)-a.sx(4),a.sy(38)-a.sy(4),'#4a5a6a');for(let x=a.sx(6);x<a.sx(66);x+=5)F(g,x,a.sy(4),1,a.sy(38)-a.sy(4),'#3a4a5a')}}
   add(a,cx,fy,p);break}
  case'sculpt':add(get('sc'+p.sculpt,()=>SPEC.sculpt(p.sculpt)),cx,fy,p);break;
  case'bandstand':add(get('band'+nk,()=>SPEC.bandstand(N)),cx,fy+1,p);break;
  case'fountain':add(get('fountain',()=>K.FROZEN_FOUNTAIN),cx,fy,p);break;
  case'arch':add(get('arch'+nk,()=>K.iceArch(N?A.pallid:undefined)),cx,fy+1,p);break;
  case'lamp':{const a=get('lamp'+nk,()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);break}
  case'car':{const a=get('car'+p.tint+(p.cruiser?'c':'')+(p.plow?'p':''),()=>K.sedan('side',p.tint));
   if(!a.dressed){a.dressed=1;const g=a.c.getContext('2d');for(let x=a.sx(24);x<a.sx(76);x++)F(g,x,a.sy(2)+((hsh(x,1,682)*2)|0),1,2,'#f4f8fc');
    if(p.cruiser){F(g,a.sx(42),a.sy(-1),a.sx(58)-a.sx(42),2,'#c8302e');F(g,a.sx(50),a.sy(-1),a.sx(58)-a.sx(50),2,'#2a5ac8');F(g,a.sx(4),a.sy(26),a.sx(100)-a.sx(4),1,'#e8e0c8');K.signText(g,'POLICE',Math.round(a.sx(52)-K.signWidth('POLICE')/2),a.sy(29),'#e8e0c8')}
    if(p.plow){F(g,a.sx(-6),a.sy(22),3,a.sy(40)-a.sy(22),'#c8a040');F(g,a.sx(-6),a.sy(22),3,1,'#e8c860')}}
   add(a,cx,fy,p);break}
  case'snowbank':add(get('bank'+(p.len||2),()=>K.snowbank(p.len||2)),cx,fy+1,p);break;
  case'mailbox':add(get('mail',()=>K.mailbox(false)),cx,fy,p);break;
  case'bench':add(get('bench',()=>K.BENCH),cx,fy,p);break;
  case'townsign':{const a=get('townsign',SPEC.townsign);if(!a.named){a.named=1;const g=a.c.getContext('2d');K.signText(g,'SAINT-AURELE',a.sx(48)-23,a.sy(4),'#f0ead8');K.signText(g,'POP. 600',a.sx(48)-15,a.sy(14),'#c8d8c8')}add(a,cx,fy,p);break}
  case'blocks':add(get('blocks'+(p.v|0),()=>SPEC.blocks(p.v|0)),cx,fy,p);break;
  case'blockpile':add(get('blocks0',()=>SPEC.blocks(0)),cx,fy,p);break;
  case'woodpile':case'fence':add(get('wood',SPEC.woodpile),cx,fy,p);break;
  case'logs':add(get('logs',SPEC.logs),cx,fy,p);break;
  case'loader':add(get('loader',SPEC.loader),cx,fy,p);break;
  case'carving':add(get('carving',SPEC.carving),cx,fy,p);break;
  case'nbdesk':{const a=get('nbdesk',()=>K.DESK);add(a,cx,fy,p);break}
  case'woodstove':add(get('wstove',SPEC.woodstove),cx,fy,p);break;
  case'stove':add(get('stove',()=>K.kitchen('stove')),cx,fy,p);break;
  case'sink':add(get('sink',()=>K.kitchen('sink')),cx,fy,p);break;
  case'fridge':add(get('fridge',()=>K.kitchen('fridge')),cx,fy,p);break;
  case'table':add(get('table',()=>K.tableChairs('#c8d8e0')),cx,fy,p);break;
  case'armchair':add(get('armchair',SPEC.armchair),cx,fy,p);break;
  case'radiator':add(get('radiator',SPEC.radiator),cx,fy,p);break;
  case'sidetable':add(get('sidetable',SPEC.sidetable),cx,fy,p);break;
  case'piano':add(get('piano',SPEC.piano),cx,fy,p);break;
  case'longtable':add(get('ltable',SPEC.longtable),cx,fy,p);break;
  case'chairs':{const a=get('chair',SPEC.chair);for(let i=0;i<p.w;i++)add(a,p.x*T+8+i*T,fy,p);break}
  case'shelf':add(get('shelving',()=>K.shelving(true,44)),cx,fy,p);break;
  case'readtable':add(get('readtable',SPEC.readtable),cx,fy,p);break;
  case'machine':add(get('machine',SPEC.machine),cx,fy,p);break;
  case'vat':add(get('vat',SPEC.vat),cx,fy,p);break;
  case'pillar':add(get('pillar',SPEC.pillar),cx,fy,p);break;
  case'rolls':add(get('rolls',SPEC.rolls),cx,fy,p);break;
  // part B: the palace hall's stage (a low platform of block ice) and its benches, each with carved people seated on it
  case'stage':dyn(p,cx,p.y*T,0,(c,ox,oy)=>{const x=p.x*T+ox,y=p.y*T+oy,w=p.w*T,h=p.h*T;F(c,x,y+h-10,w,10,'#9ab8cc');F(c,x,y+h-10,w,2,'#ffffff');F(c,x+4,y,w-8,h-10,'#c8dcec');for(let i=0;i<w-8;i+=10)F(c,x+4+i,y+2,1,h-14,'#9ab8cc');F(c,x+4,y,w-8,2,'#ffffff')});break;
  case'icebench':{const a=get('icebench'+p.w,()=>SPEC.icebench(p.w));add(a,cx,fy,p);break}
  case'bulb':dyn(p,cx,0,0,(c,ox,oy)=>{F(c,cx+ox,oy,1,10,'#3a3834');F(c,cx-2+ox,10+oy,5,4,N?CR.lamp('#fff2c8',lvl(M)):'#fff2c8')},{lights:[[cx,28,3.4*T,.45,true]]});break;
  case'chainhoist':dyn(p,cx,fy,0,(c,ox,oy)=>{const sw=Math.round(Math.sin(performance.now()/1400)*2);for(let y=0;y<fy-10;y+=3)F(c,cx+ox+Math.round(sw*y/fy),y+oy,2,2,'#5a5a64');F(c,cx+ox+sw-3,fy-12+oy,8,6,'#3a3a44');F(c,cx+ox+sw,fy-6+oy,2,4,'#8a8a94')});break;
  // wall fittings and floor pieces, drawn flat (no shadow, behind everyone)
  case'saws':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+4+ox,y=.4*T+oy;for(let i=0;i<3;i++){const sx=x+i*18;F(c,sx+5,y,3,4,'#6a4a32');F(c,sx+3,y+4,8,30,'#a8b0b8');for(let k=0;k<30;k+=3)F(c,sx+2,y+5+k,1,2,'#6a7078');F(c,sx+3,y+4,2,30,'#c8d0d8')}});break;
  case'chisels':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+2+ox,y=.5*T+oy;F(c,x,y+18,44,3,'#6a4a32');for(let i=0;i<9;i++){F(c,x+2+i*5,y+2,2,10,'#8a5a3a');F(c,x+2+i*5,y+12,2,6+(i%3)*2,'#b8c0c8')}});break;
  case'tongs':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+ox,y=p.y*T+6+oy;F(c,x+2,y,26,2,'#3a3a44');F(c,x+2,y+5,10,2,'#5a5a64');F(c,x+10,y+3,2,6,'#5a5a64');F(c,x+14,y+6,12,3,'rgba(160,200,230,.5)')});break;
  case'hooks':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+4+ox,y=.6*T+oy;F(c,x,y,40,3,'#6a4a32');F(c,x+2,y+3,10,22,'#3a5a8a');F(c,x+16,y+3,10,18,'#6a7a3a');F(c,x+29,y+3,4,24,'#c8302e');F(c,x+33,y+3,3,10,'#e8e2d0')});break;
  case'rug':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+ox,y=p.y*T+2+oy;F(c,x,y,p.w*T,12,'#5a3a4a');F(c,x+2,y+2,p.w*T-4,8,'#8a4a4a');F(c,x+6,y+5,p.w*T-12,2,'#c8a870')});break;
  case'photos':dyn(p,cx,0,0,(c,ox,oy)=>{for(let i=0;i<6;i++){const x=p.x*T+4+(i%3)*18+ox,y=.4*T+((i/3)|0)*16+oy;F(c,x,y,13,12,'#6a4a32');F(c,x+1,y+1,11,10,['#d8d0c0','#c0c8d0','#d8c8b0'][i%3]);F(c,x+4,y+3,4,5,'#5a4a3a')}});break;
  case'clock':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+3+ox,y=.6*T+oy;F(c,x,y,10,26,'#5a3a24');F(c,x+1,y+1,8,8,'#e8e2d0');F(c,x+4,y+2,1,4,'#2a2030');F(c,x+4,y+5,3,1,'#2a2030');const sw=Math.round(Math.sin(performance.now()/500)*2);F(c,x+4+sw,y+12,2,10,'#c8a040')});break;
  case'notices':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+2+ox,y=.4*T+oy;F(c,x,y,44,30,'#8a6a42');F(c,x+2,y+2,40,26,'#c8a878');[[4,4,12,14,'#e8e4d8'],[18,3,10,12,'#f0d8d8'],[30,5,10,14,'#d8e4f0'],[8,19,14,8,'#e8e4d8'],[26,19,12,8,'#e8e8c8']].forEach(([a,b,w,h,col])=>{F(c,x+a,y+b,w,h,col);F(c,x+a+w/2,y+b,1,1,'#c8302e')})});break;
  case'files':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+ox,y=oy;for(let j=0;j<3;j++){F(c,x,y+14+j*14,p.w*T,2,'#5a4632');for(let i=0;i<p.w*T-4;i+=10){F(c,x+2+i,y+3+j*14,9,11,['#c8b890','#b8a880','#d8c8a0'][(hsh(i,j,691)*3)|0]);F(c,x+4+i,y+6+j*14,5,2,'#e8e2d0')}}});break;
  }}});
 return out}

// ================= LIGHT AND AIR =================
const OUT=new Set(['green','main','lane','mill']);
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M),W=ctx.canvas.width,H=ctx.canvas.height;
 // the palace's own light at night: a pale glow spilling onto the snow in front (pallid, this case's own light)
 if(N&&M.palaceGlow){ctx.globalCompositeOperation='lighter';M.palaceGlow.forEach(([x,y,r,a=.32])=>{const X=x-o.camx,Y=y-o.camy,gr=ctx.createRadialGradient(X,Y,0,X,Y,r);
   gr.addColorStop(0,rgba(A.pallid,a));gr.addColorStop(.5,rgba(A.pallid,a*.38));gr.addColorStop(1,'rgba(230,218,140,0)');ctx.fillStyle=gr;ctx.fillRect(X-r,Y-r,r*2,r*2)});ctx.globalCompositeOperation='source-over'}
 // torch flames, after the dark so they burn bright
 (M.props||[]).forEach(p=>{if(p.flame)K.torchFlame(ctx,p.flame[0]-o.camx,p.flame[1]-o.camy,now,p.flame[2])});
 // chimney smoke on the lane
 if(M.id==='lane')for(const[sx,sy]of[[9*T-14+4,26],[27*T-30,26]])for(let i=0;i<5;i++){const t=((now/2200)+i/5)%1,x=sx-o.camx+Math.sin(t*4+i)*3+t*10,y=sy-o.camy-t*36;ctx.fillStyle=`rgba(${N?'90,90,110':'220,226,236'},${(.45*(1-t)).toFixed(2)})`;ctx.fillRect(Math.round(x)-2,Math.round(y),4+Math.round(t*5),3)}
 // the mill floor: thin light through the high windows, and dust turning in it
 if(M.id==='millin'){ctx.globalCompositeOperation='lighter';for(const x of[3,9,15,20]){const X=x*T+11-o.camx,Y=.6*T-o.camy;ctx.fillStyle='rgba(200,210,230,.07)';ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X+22,Y);ctx.lineTo(X+70,Y+150);ctx.lineTo(X+40,Y+150);ctx.fill();
   for(let i=0;i<4;i++){const t=((now/5000)+i/4+x*.13)%1;ctx.fillStyle='rgba(230,230,240,.5)';ctx.fillRect(Math.round(X+20+t*40+Math.sin(now/900+i)*4),Math.round(Y+t*140),1,1)}}ctx.globalCompositeOperation='source-over'}
 // flurries outdoors: light by day, a little heavier at night
 if(OUT.has(M.id))K.snowfall(ctx,now,{k:N?.3:.14,wind:.2});
 // the yellow creep (spec 034, kit 25): early in this case
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// Winter coats on everyone. About 1 in 3 has a weird trait (Art, Townsfolk): Mme Ouellette's tuque with bells on it,
// Rose's coffee pot she never puts down, Armand's crow on his shoulder.
const {SKIN}=window.BL;
const FOLK={
 lucien:{look:{skin:0,hair:0,hairC:3,acc:3},top:'#a8885a',coat:1,inner:'#5a5a64',pants:'#3a3a44',shoes:'#2a2018',iris:'#4a6a8a',mouth:'flat',tuque:'#2a3a5a'},
 mireille:{look:{skin:1,hair:1,hairC:1,acc:0},top:'#3a6a5a',coat:1,inner:'#d8d0c0',pants:'#2a2a34',shoes:'#5a3a2a',iris:'#5a4a2a',mouth:'flat',tuque:'#c8402e',pom:'#f0e8d8'},
 priest:{look:{skin:1,hair:3,hairC:5,acc:1},top:'#1e1e26',coat:1,inner:'#f4f0e8',pants:'#1e1e26',shoes:'#141018',iris:'#3a2a24',mouth:'smile'},
 organizer:{look:{skin:0,hair:6,hairC:6,acc:0},top:'#6a3a7a',coat:1,inner:'#e8e2d0',pants:'#3a3a4a',shoes:'#5a3a2a',iris:'#4a6a8a',mouth:'smile',tuque:'#e8e2d0',stripe:'#c8302e',bells:1},
 rose:{look:{skin:2,hair:4,hairC:4,acc:0},top:'#8a2a3a',pants:'#3a3a44',shoes:'#e8e4d8',iris:'#3a5a3a',mouth:'smile',apron:1,pot:1},
 constable:{look:{skin:1,hair:0,hairC:1,acc:3},top:'#2a3a5a',coat:1,inner:'#2a3a5a',pants:'#2a2a34',shoes:'#141018',iris:'#3a2418',mouth:'flat',trapper:'#6a4a32'},
 armand:{look:{skin:0,hair:2,hairC:6,acc:0},top:'#8a2a2a',coat:1,inner:'#3a3a3a',pants:'#4a4a54',shoes:'#2a2018',iris:'#5a6a7a',mouth:'flat',flatcap:'#5a5a52',plaid:1,crow:1},
 // the carnival crowd and a kid: they don't talk much, but a carnival has people at it
 f1:{look:{skin:1,hair:2,hairC:2,acc:0},top:'#3a5a8a',coat:1,inner:'#e8e2d0',pants:'#3a3a44',shoes:'#2a2018',mouth:'smile',tuque:'#c8a040'},
 f2:{look:{skin:3,hair:1,hairC:0,acc:0},top:'#8a5a2a',coat:1,inner:'#d8d0c0',pants:'#2a2a34',shoes:'#e8e4d8',mouth:'open',tuque:'#3a7a5a',pom:'#f0e8d8'},
 f3:{look:{skin:0,hair:4,hairC:3,acc:1},top:'#c8402e',coat:1,inner:'#e8e2d0',pants:'#3a3a44',shoes:'#2a2018',mouth:'smile'},
 f4:{look:{skin:2,hair:0,hairC:1,acc:3},top:'#4a6a4a',coat:1,inner:'#3a3a3a',pants:'#4a4a54',shoes:'#2a2018',mouth:'flat',plaid:1,tuque:'#2a2a34'},
 k1:{look:{skin:1,hair:0,hairC:2,acc:0},top:'#2e7ac8',pants:'#2e7ac8',shoes:'#c8302e',mouth:'open',tuque:'#e8c840',pom:'#c8302e',s:.42}
};
// what the template lacks: tuques (with a pompom, a stripe or bells), the constable's trapper hat, Armand's flat cap and
// crow, Rose's apron and coffee pot, buffalo-check plaid
function topper(Ad,F_,dir){const{R,E,C}=Ad;
 if(F_.plaid){for(let y=24;y<44;y+=4)for(let x=6;x<24;x+=4)if(((x+y)>>2)%2)R(x,y,2,2,'#1a1418')}
 if(F_.apron&&dir!=='up'){R(8,28,12,18,'#f4f0e8');R(8,28,12,1,'#d8d0c0')}
 if(F_.tuque){const c=F_.tuque,cd=shade(c,-.3);if(dir==='side'){R(6,-2,16,9,c,{sh:3});R(6,5,16,2,cd)}else{R(5,-2,18,9,c,{sh:3});R(5,5,18,2,cd)}
  if(F_.stripe)R(5,1,18,2,F_.stripe);if(F_.pom)E(14,-4,3,3,F_.pom);if(F_.bells){C(8,-3,1.6,'#d6a43a');C(14,-5,1.6,'#d6a43a');C(20,-3,1.6,'#d6a43a')}}
 if(F_.trapper){const c=F_.trapper;R(5,-2,18,8,c,{sh:3});R(5,-2,18,2,shade(c,.25));if(dir!=='up'){R(3,5,4,9,c);R(21,5,4,9,shade(c,-.2))}else R(4,5,20,6,c)}
 if(F_.flatcap){const c=F_.flatcap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else{R(5,0,18,6,c,{sh:3});R(5,5,18,2,shade(c,-.3))}}
 if(F_.pot&&dir!=='up'){const x=dir==='side'?2:22;R(x,32,7,8,'#2a2a30');R(x+1,33,5,4,'#5a3a2a');R(x+7,33,2,4,'#2a2a30');R(x+1,30,5,2,'#8a8a94')}
 if(F_.crow&&dir!=='up'){const x=dir==='side'?14:20;E(x+3,16,4,3,'#141018');E(x+1,13,2.4,2.2,'#141018');R(x-2,13,2,1,'#3a3a44');R(x+6,16,3,2,'#141018');R(x+1,12,1,1,'#e8e2d0')}}
const fcache=new Map();
function folk(id,dir,idle=0,M){
 const k=id+dir+idle;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(40,90,6,30,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in Dead Air): drawn pixel by pixel in a layer, then a light rim on the lit edges and
// a dark outline. Each sits on a lit backing (Quality bar, Rim and backing). Winter clothes on all of them.
const OL='#120c1c',D='#24141e',WH='#f4efe6',MR='#5a1a22';
const sh=(h,a)=>{const n=parseInt(h.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v+a)));return'#'+[n>>16,n>>8&255,n&255].map(v=>f(v).toString(16).padStart(2,'0')).join('')};
function Ly(w,h){const d=new Array(w*h).fill(null);const L={w,h,d,
 g:(x,y)=>(x<0||y<0||x>=w||y>=h)?null:d[y*w+x],
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)d[y*w+x]=c},
 r(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)L.p(x+i,y+j,c)},
 rm(x,y,a,b,c){for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(L.g(x+i,y+j))L.p(x+i,y+j,c)},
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
const cold=(L,s)=>{L.r(19,38,4,2,sh(s,22)+'');L.r(41,38,4,2,sh(s,22));L.p(32,37,sh(s,30))};   // cold-pink cheeks and nose tip
// a knit tuque over the head: ribbed cuff, a crown, an optional pompom
const tuque=(L,c,y=22,pom)=>{L.e(32,y-6,16,11,sh(c,-30));L.e(31,y-7,15,10,c);L.r(15,y-2,34,6,sh(c,-18));for(let x=16;x<48;x+=3)L.r(x,y-2,1,6,sh(c,-40));if(pom){L.e(32,y-18,5,5,pom);L.e(31,y-19,3,3,sh(pom,20))}};
const PORT={
// Lucien Thibodeau: fifties, a weathered face, a grey-blond beard with frost in it, a navy watch cap, a canvas work coat
LUCIEN:{bg:'#2a3446',f(L,t){const s='#f0c8a0',b='#b8a878',cap='#2a3a5a',u='#a8885a';
 body(L,u);L.r(26,46,12,18,'#5a5a64');L.r(22,48,4,16,sh(u,-28));L.r(38,48,4,16,sh(u,-28));L.r(16,52,4,10,sh(u,-40));
 ears(L,s);head(L,32,33,15,15,s);L.e(32,43,13,7,b);L.e(32,45,9,5,sh(b,-20));L.r(25,39,14,2,b);L.tex(b,'#e8eef4',5);
 tuque(L,cap,24);eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);L.r(21,35,6,1,sh(s,-26));L.r(37,35,6,1,sh(s,-26));brows(L,sh(b,-20),26,1);
 nose(L,s,36);L.r(19,36,4,2,sh(s,22));L.r(41,36,4,2,sh(s,22));if(t)mouth(L,32,41,7,true);else L.r(28,42,8,1,MR)}},
// Mireille Thibodeau: nineteen, home from art school: dark hair long under a red pompom tuque, freckles, a green parka
MIREILLE:{bg:'#33303e',f(L,t){const s='#e9b98f',hc='#4a2c1a',u='#3a6a5a';
 body(L,u);L.r(26,46,12,5,sh(u,-28));L.r(28,46,8,4,sh(s,-30));L.r(30,50,2,12,'#e8e2d0');L.r(14,48,6,16,hc);L.r(44,48,6,16,sh(hc,-20));
 ears(L,s);head(L,32,33,14,15,s);L.r(17,24,3,22,hc);L.r(44,24,3,22,sh(hc,-20));tuque(L,'#c8402e',24,'#f0e8d8');
 eye(L,21,29,'#5a4a2a',-1);eye(L,37,29,'#5a4a2a',1);L.r(20,28,7,1,D);L.r(37,28,7,1,D);brows(L,hc,25,-1);
 for(const[x,y]of[[22,38],[25,39],[39,38],[42,39],[24,37],[40,37]])L.p(x,y,sh(s,-40));cold(L,s);nose(L,s);L.p(35,37,'#c8c8d0');
 if(t)mouth(L,32,42,7,true);else{L.r(28,43,8,1,MR);L.p(27,42,MR)}}},
// Father Gagnon: sixties, bald with a white fringe, round glasses, ruddy cheeks, a black parka over his collar
'FR. GAGNON':{bg:'#2e2a3a',f(L,t){const s='#f0c8a0',hc='#e8e4dc',u='#1e1e26';
 body(L,u);L.r(28,46,8,6,'#f4f0e8');L.r(30,47,4,2,'#ffffff');L.r(22,48,4,16,sh(u,22));L.r(38,48,4,16,sh(u,22));
 ears(L,s);head(L,32,32,15,16,s);L.e(26,22,6,3,sh(s,18));L.r(16,26,4,10,hc);L.r(44,26,4,10,hc);
 for(const x of[20,36]){L.e(x+4,31,5,5,'#3a3a44');L.e(x+4,31,4,4,'#e6eef4')}L.r(28,30,8,1,'#3a3a44');eye(L,21,28,'#3a2a24',-1);eye(L,37,28,'#3a2a24',1);
 brows(L,hc,24,-1);L.r(18,37,5,3,'#e08878');L.r(41,37,5,3,'#e08878');nose(L,s,36);if(t)mouth(L,32,42,8,true);else{L.r(27,43,10,1,MR);L.p(26,42,MR);L.p(37,42,MR)}}},
// Jacqueline Ouellette, the carnival organizer: sixties, white curls, a striped tuque with little bells on it (her weird
// trait), a purple coat covered in carnival buttons from years past
'MME OUELLETTE':{bg:'#3a2a3a',f(L,t){const s='#f6d7b8',hc='#ece8de',u='#6a3a7a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));for(const[x,y,c]of[[18,52,'#8fd3ff'],[24,58,'#c8402e'],[40,52,'#e8c840'],[44,58,'#3a8a5a'],[36,60,'#e8e2d0']]){L.e(x,y,3,3,c);L.p(x-1,y-1,'#ffffff')}
 ears(L,s);head(L,32,33,14,15,s);for(let i=0;i<6;i++){L.e(18+(i%2)*28,30+i*3,3,3,hc)}
 tuque(L,'#e8e2d0',24);L.r(15,18,34,3,'#c8302e');for(const x of[20,32,44]){L.e(x,10,2.5,2.5,'#d6a43a');L.p(x-1,9,'#ffe890')}
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);L.r(21,36,6,1,sh(s,-24));L.r(37,36,6,1,sh(s,-24));brows(L,sh(hc,-30),26);cold(L,s);nose(L,s);
 if(t)mouth(L,32,42,8,true);else{L.r(28,43,8,1,MR);L.p(27,42,MR);L.p(36,42,MR)}}},
// Rose Marcoux, the diner owner: forties, red hair in a bun with a pencil through it, an apron over a diner dress, and the
// coffee pot she never puts down (her weird trait)
ROSE:{bg:'#33282a',f(L,t){const s='#c98e62',hc='#b94a2c',u='#8a2a3a';
 body(L,u);L.r(20,50,24,14,'#f4f0e8');L.r(20,50,24,2,'#d8d0c0');L.r(27,44,10,8,sh(s,-30));
 L.r(44,40,14,16,'#2a2a30');L.r(46,44,10,8,'#5a3a2a');L.r(56,42,4,10,'#2a2a30');L.r(46,38,10,3,'#8a8a94');
 L.e(32,13,8,6,hc);L.r(36,6,2,12,'#e8c840');ears(L,s);head(L,32,33,15,15,s);L.e(31,21,16,6,hc);L.r(16,21,3,8,hc);L.r(45,21,3,8,sh(hc,-20));
 eye(L,21,29,'#3a5a3a',-1);eye(L,37,29,'#3a5a3a',1);L.r(21,36,6,1,sh(s,-24));L.r(37,36,6,1,sh(s,-24));brows(L,sh(hc,-30),26);
 L.r(19,38,4,2,'#d87a6a');L.r(41,38,4,2,'#d87a6a');nose(L,s);if(t)mouth(L,32,42,8,true);else{L.r(28,43,8,1,MR);L.p(27,42,MR);L.p(36,42,MR)}}},
// Constable Roy: thirties, the town's own constable: a fur trapper hat with the flaps down, a dark mustache, a navy coat
// with a badge
CONSTABLE:{bg:'#24303a',f(L,t){const s='#e9b98f',hc='#4a2c1a',u='#2a3a5a',fur='#6a4a32';
 body(L,u);L.r(26,46,12,5,sh(u,-28));L.r(40,52,6,6,'#c8a040');L.p(43,54,'#fff0a0');L.r(28,46,8,4,'#8a7a5a');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,18,17,8,fur);L.e(31,16,15,6,sh(fur,24));L.r(15,22,34,4,sh(fur,-20));L.r(14,24,6,16,fur);L.r(44,24,6,16,sh(fur,-20));L.tex(fur,sh(fur,-24),3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,26,1);cold(L,s);nose(L,s);L.r(25,39,14,3,hc);L.r(24,41,3,2,hc);L.r(37,41,3,2,hc);
 if(t)mouth(L,32,43,7,true);else L.r(29,44,6,1,MR)}},
// Armand Dubé: eighty, forty-two years at the mill: a flat cap, deep lines, a buffalo-check coat, and a crow that rides on
// his shoulder (his weird trait)
ARMAND:{bg:'#2e3328',f(L,t){const s='#f0c8a0',hc='#ece8de',u='#8a2a2a',cap='#5a5a52';
 body(L,u);for(let y=52;y<64;y+=4)for(let x=8;x<58;x+=4)if(((x+y)>>2)%2)L.rm(x,y,2,2,'#1a1418');L.r(28,46,8,4,sh(s,-30));
 L.e(52,44,7,5,'#141018');L.e(50,39,4,4,'#141018');L.r(44,39,3,2,'#3a3a44');L.p(49,38,'#e8e2d0');L.r(56,46,6,2,'#141018');L.r(51,48,1,3,'#3a3a44');
 ears(L,s);head(L,32,33,15,15,s);L.r(17,26,3,8,hc);L.r(44,26,3,8,hc);
 L.e(31,20,17,6,sh(cap,-24));L.e(30,19,16,5,cap);L.r(14,23,30,3,sh(cap,-40));L.tex(cap,sh(cap,18),4);
 eye(L,21,29,'#5a6a7a',-1);eye(L,37,29,'#5a6a7a',1);L.r(19,35,8,1,sh(s,-34));L.r(37,35,8,1,sh(s,-34));L.r(22,40,2,4,sh(s,-30));L.r(40,40,2,4,sh(s,-30));
 brows(L,hc,26,-1);nose(L,s,36);if(t)mouth(L,32,42,7,true);else L.r(28,43,8,1,MR)}},
// Mr. Pelletier, the neighbor out of the ice: eighties, bald with a white fringe, frost still in his eyebrows, blue lips,
// a grey wool blanket round his shoulders
'MR. PELLETIER':{bg:'#2a3440',f(L,t){const s='#e8c8b0',hc='#ece8de',u='#7a7a80',fr='#e6f0f8';
 body(L,u);for(let x=10;x<56;x+=6)L.r(x,54,3,1,sh(u,-30));L.r(26,46,12,6,sh(u,20));
 ears(L,s);head(L,32,33,15,16,s);L.e(26,22,6,3,sh(s,18));L.r(16,27,4,9,hc);L.r(44,27,4,9,hc);for(const[x,y]of[[19,26],[45,28],[22,40],[42,40],[18,33]])L.p(x,y,fr);
 eye(L,21,29,'#7a8a9a',-1);eye(L,37,29,'#7a8a9a',1);brows(L,fr,25,-1);L.r(19,35,8,1,sh(s,-34));L.r(37,35,8,1,sh(s,-34));
 nose(L,s,36);L.r(31,38,3,1,'#d8a0a8');
 if(t)mouth(L,32,42,7,true);else L.r(28,43,8,1,'#5a6a9a')}},
// One of Lucien's cutters: forties, a grey tuque, a frosted brown beard, a canvas coat with the collar up
CUTTER:{bg:'#2a3036',f(L,t){const s='#e9b98f',b='#8a6a4a',u='#b8985a',cap='#6a6a70';
 body(L,u);L.r(22,46,6,8,sh(u,-28));L.r(36,46,6,8,sh(u,-28));L.r(26,48,12,16,'#4a4a52');
 ears(L,s);head(L,32,33,15,15,s);L.e(32,43,13,7,b);L.e(32,45,9,5,sh(b,-20));L.r(25,39,14,2,b);L.tex(b,'#e8eef4',7);
 tuque(L,cap,24);eye(L,21,29,'#3a4a5a',-1);eye(L,37,29,'#3a4a5a',1);brows(L,sh(b,-30),26,2);nose(L,s,36);cold(L,s);
 if(t)mouth(L,32,41,7,true);else L.r(28,42,8,1,MR)}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a shut ski hill's ticket hut off a two-lane highway (spec 028, Briefing) =================
// Afternoon going grey, February. Behind him: the hut's pine-board walls, the faded price board, a trail map gone pale, and
// the window onto the slope, where the dead chairlift hangs still over the snow, its chairs swinging a little in the wind.
// Snow ticks on the glass: flakes hit, stick and slide. A space heater glows at his feet's level. In front of him, where
// the desk would be: the ticket counter with a cash box, a ticket punch, a roll of old lift tickets and a thermos. A bare
// bulb over him keeps his face clear (back room layout, spec 013).
const hut={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the pine-board walls
  R(0,0,VW,VH,'#5a4430');for(let x=(mid%12+12)%12;x<VW;x+=12){R(x,0,1,fy,'#3e2e20');R(x+1,0,1,fy,'#6a5038')}for(let i=0;i<30;i++)R(hsh(i,1,701)*VW,hsh(i,2,701)*fy,2,1,'#4a3826');
  // the window onto the slope, behind his right shoulder
  const wx=mid+26,wy=fy-118,ww=92,wh=74;R(wx-4,wy-4,ww+8,wh+8,'#2a1e16');
  const sk=c.createLinearGradient(0,wy,0,wy+wh);sk.addColorStop(0,'#9aa8b8');sk.addColorStop(1,'#d8e0e8');c.fillStyle=sk;c.fillRect(wx,wy,ww,wh);
  c.fillStyle='#e8eef4';c.beginPath();c.moveTo(wx,wy+wh);c.lineTo(wx,wy+30);c.lineTo(wx+ww,wy+52);c.lineTo(wx+ww,wy+wh);c.fill();
  for(let i=0;i<7;i++){const x=wx+6+i*12,y=wy+26+i*3.6;R(x,y-8,3,10,'#2a3a2e');R(x-2,y-4,7,6,'#2a3a2e');R(x-1,y-8,5,2,'#e8eef4')}
  // the dead chairlift: a tower, the cable, chairs hanging still and swinging a little
  R(wx+60,wy+14,3,46,'#4a4a54');R(wx+52,wy+12,20,3,'#4a4a54');c.strokeStyle='#2a2a34';c.lineWidth=1;c.beginPath();c.moveTo(wx,wy+8);c.lineTo(wx+ww,wy+20);c.moveTo(wx,wy+14);c.lineTo(wx+ww,wy+26);c.stroke();
  for(const[k,cy0]of[[.15,8],[.45,8],[.8,8]]){const x=wx+ww*k,y=wy+cy0+k*12,sw=Math.sin(now/1300+k*9)*1.5;R(x,y,1,10,'#2a2a34');R(x-5+sw,y+10,11,2,'#3a3a44');R(x-5+sw,y+6,2,6,'#3a3a44');R(x-4+sw,y+11,9,1,'#e8eef4')}
  // snow ticking on the glass: flakes hit, stick a moment, slide
  for(let i=0;i<14;i++){const t=((now/3200)+hsh(i,3,701))%1,x=wx+hsh(i,4,701)*ww,y=wy+hsh(i,5,701)*wh*.6+t*t*18;c.fillStyle=`rgba(255,255,255,${(.9*(1-t)).toFixed(2)})`;c.fillRect(Math.round(x),Math.round(y),t<.1?2:1,t<.1?2:1)}
  R(wx,wy+wh-6,ww,6,'#f4f8fc');R(wx+ww/2-1,wy,2,wh,'#2a1e16');R(wx,wy+wh/2-1,ww,2,'#2a1e16');for(let x=wx;x<wx+ww;x+=4)R(x,wy,3,2+((hsh(x,6,701)*3)|0),'#e8eef4');
  // the price board on the left: faded columns, no real prices left readable
  const bx=mid-118,by=Math.max(1,fy-124);  // never above the top edge on a short screen (272 px), so its words stay whole
  R(bx,by,70,58,'#2e3a2e');R(bx+2,by+2,66,54,'#3a4a3a');K.signText(c,'LIFT TICKETS',bx+9,by+5,'#e8e2c8');
  for(let i=0;i<5;i++){R(bx+6,by+16+i*8,32,2,'rgba(232,226,200,.45)');R(bx+48,by+16+i*8,14,2,'rgba(232,226,200,.35)')}
  // the trail map, sun-pale
  R(bx+4,by+66,44,32,'#e8e0c8');R(bx+6,by+68,40,28,'#d8e0e4');c.strokeStyle='#5a7a5a';c.beginPath();c.moveTo(bx+10,by+94);c.lineTo(bx+26,by+70);c.lineTo(bx+42,by+94);c.stroke();
  c.strokeStyle='#c8302e';c.beginPath();c.moveTo(bx+22,by+74);c.lineTo(bx+16,by+92);c.stroke();c.strokeStyle='#2a3a8a';c.beginPath();c.moveTo(bx+30,by+74);c.lineTo(bx+36,by+92);c.stroke();
  // the space heater's glow, low on the right
  R(mid+82,fy-30,24,26,'#3a3a44');for(let y=fy-26;y<fy-8;y+=4)R(mid+85,y,18,2,`rgb(255,${110+((Math.sin(now/600+y)*20)|0)},40)`);
  c.globalCompositeOperation='lighter';const hg=c.createRadialGradient(mid+94,fy-18,0,mid+94,fy-18,40);hg.addColorStop(0,'rgba(255,120,40,.22)');hg.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=hg;c.fillRect(mid+54,fy-58,80,80);c.globalCompositeOperation='source-over';
  // the bare bulb over him
  R(mid-1,0,2,12,'#2a2030');c.fillStyle='#fff2c8';c.beginPath();c.arc(mid,15,4,0,6.283);c.fill();
  c.fillStyle='rgba(255,236,190,.1)';c.beginPath();c.moveTo(mid-10,18);c.lineTo(mid+10,18);c.lineTo(mid+70,fy);c.lineTo(mid-70,fy);c.fill();
  R(0,fy-4,VW,VH,'#3a2c20')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the plank floor and the ticket counter where the desk would be, boarded down to the floor like the back room's desk
  R(0,fy,VW,VH-fy,'#4a3626');for(let y=fy+6;y<VH;y+=7)R(0,y,VW,1,'#3a2a1e');
  R(mid-118,fy,236,10,'#8a6a4a');R(mid-118,fy,236,2,'#a88a6a');R(mid-118,fy+10,236,3,'#3a2818');
  R(mid-114,fy+13,228,VH-fy-13,'#6a4e36');for(let x=mid-114;x<mid+114;x+=10){R(x,fy+13,1,VH-fy-13,'#4a3424');R(x+1,fy+13,1,VH-fy-13,'#7a5e44')}
  // on the counter: a steel cash box, a ticket punch, a roll of old lift tickets, a thermos, a pair of mittens
  R(mid+40,fy-12,34,12,'#5a6a7a');R(mid+40,fy-12,34,2,'#7a8a9a');R(mid+54,fy-8,6,3,'#c8a040');
  R(mid+82,fy-6,16,6,'#3a3a44');R(mid+88,fy-10,4,4,'#3a3a44');
  R(mid-70,fy-10,16,10,'#e8e0c8');R(mid-66,fy-8,8,6,'#d8c8a0');for(let i=0;i<4;i++)R(mid-54+i*6,fy-3,5,3,i%2?'#e85a4a':'#e8c840');
  R(mid-106,fy-26,12,26,'#3a6a5a');R(mid-106,fy-26,12,3,'#5a8a7a');R(mid-104,fy-30,8,4,'#2a2a30');
  R(mid-40,fy-5,10,5,'#c8302e');R(mid-28,fy-5,10,5,'#c8302e');R(mid-40,fy-5,10,1,'#e85a4a')},
};

return{paint,props,folk,portraits,fx,hut,FIGS,FOLK,PORT,portraitCanvas,figure};
})();

// The case board keepsake (spec 024, step 7; spec 028): a Winter Carnival button with a little ice palace printed on it,
// its pin bent.
registerKeepsake('still-life',{w:26,h:26,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,26,26,8,()=>{kShadow(24,24,0,0);
  cbDisc(12.5,12.5,12,D);cbDisc(12.5,12.5,11,'#8fd3ff');cbDisc(12.5,12.5,9,'#f4f8fc');cbDisc(10.5,10,4,'#ffffff');   // a pale button, an ice-blue rim
  const B='#2e6a9a',I='#4f8fb8';R(6,9,3,9,I);R(16,9,3,9,I);R(9,12,7,6,I);R(11,6,3,12,B);   // the little palace: two towers, the keep
  R(6,8,1,1,I);R(8,8,1,1,I);R(16,8,1,1,I);R(18,8,1,1,I);R(11,5,1,1,B);R(13,5,1,1,B);R(12,15,1,3,'#f4f8fc');R(5,18,15,1,B);
  R(5,20,15,1,'#c8302e');R(6,21,13,1,'#c8302e');   // a red ribbon band under it
  R(20,20,6,1,'#a8a8b0');R(25,17,1,4,'#a8a8b0');R(23,16,2,1,'#c8c8d0')});   // the bent pin, sticking out past the rim
 drawPin(x+22,y+2,'#8fd3ff')}});
