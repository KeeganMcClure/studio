// Black Lantern · cases/lantern-05-art.js · LANTERN 05's art (spec 027 over spec 014, part A, Dec 3, 2026). Exposes window.L05A.
// SPOILERS: art for an agency case. Art for this case only (Bible, Art, Direction: one case, one set of art).
// Generic pieces come from the Shared Shelf (engine/shelf.js: street lights, a church front and steeple, pews, a
// pulpit, headstones, a guardrail, mailboxes, a bench, shelving, a counter, tables, a car, floors, walls, asphalt,
// concrete, planks, grass), painted with Black Lantern's palette. Everything else is drawn here: the lake, the town's
// buildings, the rooms, the grey shore, the townsfolk on the map and in the dialog box, Big Hat's briefing place and the
// keepsake. Season 2's yellow creep goes on top from creep.js (window.BLC) at the strength the case picks (M.creep).
// The grey shore is drawn from the Season 2 look (Art, Season 2 look; spec 034, kit 26's description) as this case's own
// art: grey water with no sky in it, black stars, two low suns, dark towers with tatters, and the town dock's lamp.
// July on a cold northern lake: white pines, birches, grey-blue water, white clapboard, sun on sand; at night the
// street dance's string lights and a bonfire; at the last evening, a low orange sun with a second one beside it.
//
//   L05A.paint(M)             the map's still layer -> {c, glows}; L05A.props(M) its standing pieces, sorted with people
//   L05A.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   L05A.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   L05A.fx(ctx, o)           after the light pass: the lake's glints (never on the grey shore), then the yellow creep
//   L05A.launch               Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
const L05_ACCENT={lake:'#4a6e80',lakeD:'#3a5a6c',sand:'#d8c8a0',pine:'#2e4a36',pineD:'#1e3226',birch:'#ece8e0',clap:'#ece6d8',
 sky:'#a8c8e0',skyTop:'#6a98c0',dusk:'#e8905a',duskTop:'#5a4a6a',granite:'#a89890',
 tarnished:'#b0962e',pallid:'#e6da8c',glow:'#f4eebc',bruise:'#120d14',grey:'#56636a'};
window.L05A=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=L05_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const isDusk=M=>M.light==='dusk';
const lvl=M=>M.creep||'midLate';
const lit=(M,h)=>isNight(M)?CR.lamp(h,lvl(M)):h;
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
const sm=t=>t*t*(3-2*t);
function vn(x,y,s,seed){const gx=Math.floor(x/s),gy=Math.floor(y/s),fx=sm(x/s-gx),fy=sm(y/s-gy);
 const a=hsh(gx,gy,seed),b=hsh(gx+1,gy,seed),c=hsh(gx,gy+1,seed),d=hsh(gx+1,gy+1,seed);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
let CUR=null;  // the map being painted (the lake's color follows its light)
// the lake: cold grey-blue, long low ripples; darker at night; at the last evening, warm on top
function lake(x,y){const N=CUR&&isNight(CUR),D=CUR&&isDusk(CUR),base=N?'#16202c':D?'#5a5a72':A.lake;
 const w=Math.sin(y*.55+Math.sin(x*.045)*1.8)+Math.sin(x*.02-y*.3)*.6;
 const n=hsh(x>>2,y,5101);if(w>1.25&&n<.6)return shade(base,N?.12:.14);if(w<-1.2)return shade(base,-.1);return n<.06?shade(base,-.06):base}
// the grey lake: flat, with no sky in it (Season 2 look)
function greyLake(x,y){const n=hsh(x>>3,y,5111);return(y%7===0&&n<.35)?'#5c6970':n<.04?'#525e64':A.grey}
function shingle(x,y){const n=hsh(x>>1,y>>1,5121),m=vn(x,y,9,5122);return n<.25?'#7a7a76':n<.5?'#8a8a84':n<.72?'#6a6a68':m>.7?'#9a9890':'#7e7e7a'}
function sand(x,y){const n=hsh(x>>1,y>>1,5131);return n<.2?'#ccbc94':n<.7?A.sand:n<.92?'#e2d4b0':'#b8a882'}
function granite(x,y){const n=hsh(x>>1,y>>1,5141),m=vn(x,y,12,5142);const b=m>.6?'#b4a49c':m<.3?'#968880':A.granite;return n<.1?'#5a4e4a':n<.2?'#d8ccc4':b}
function needles(x,y){const n=hsh(x>>1,y>>1,5151),m=vn(x,y,18,5152);if(m>.68)return n<.5?'#5a7a48':'#4a6a3e';return n<.3?'#8a7450':n<.75?'#7a6444':'#6a5638'}
function sawdust(x,y){const n=hsh(x>>1,y>>1,5161);return n<.2?'#b8985e':n<.75?'#c8a870':'#d8bc88'}
const GP={u:lake,z:greyLake,e:shingle,s:sand,r:granite,n:needles,d:sawdust,g:(x,y)=>K.summerGrass(x,y,T,false),a:(x,y)=>K.asphalt(x,y,T),
 ',':(x,y)=>K.concrete(x,y,T),o:(x,y)=>K.boardwalk(x,y,T),w:(x,y)=>K.floor(x,y,T,'wood'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'lino')};
const SOFT=new Set('sgnre'.split(''));
const WET=new Set(['u','z']);
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const own=M.pieces.find(p=>p.own),key=M.id+M.light+M.ph+(M.late?'L':'')+lvl(M)+M.pieces.filter(p=>p.open).map(p=>p.k[0]).join('')+(M.oneSun?'1':'')+(M.sunOut?'x':'')+(own?own.name:'');if(still[key])return still[key];
 return withCreep(M,()=>{CUR=M;
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.g)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // where water meets land: a lighter lapping line on the lake, a dark wet line on the grey shore (it doesn't lap)
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty);if(!WET.has(a))continue;const grey=a==='z';
  const b=at(M,tx,ty+1),l=at(M,tx-1,ty),r=at(M,tx+1,ty);
  if(b&&!WET.has(b)){F(g,tx*T,ty*T+T-2,T,2,grey?'#3a4248':'rgba(236,240,240,.55)');F(g,tx*T,ty*T+T,T,1,grey?'#4a4e50':'rgba(90,80,60,.35)')}
  if(l&&!WET.has(l)&&ty>2)F(g,tx*T,ty*T,1,T,grey?'#3a4248':'rgba(236,240,240,.4)');if(r&&!WET.has(r)&&ty>2)F(g,tx*T+T-1,ty*T,1,T,grey?'#3a4248':'rgba(236,240,240,.4)')}
 // curbs where the sidewalk meets the street
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if((a===','||a==='o')&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#d0ccc0');F(g,tx*T,ty*T+T-1,T,1,'#3a3640')}
  if(a==='a'&&b===','){F(g,tx*T,ty*T+T-1,T,1,'#3a3640');F(g,tx*T,ty*T+T,T,1,'#d0ccc0')}}
 if(M.id==='town'||M.id==='shoreroad'){const y0=(M.id==='town'?14:10)*T+7;for(let x=0;x<W;x+=24)F(g,x,y0,12,2,'#d8c060')}
 // the last evening: the two suns' long reflections down the lake (the smaller one's is thinner, and it shivers)
 if(isDusk(M)&&M.water)for(const[wx,wy,ww,wh]of M.water){for(const[sx,k,col]of[[W*.58,1,'#f8d090'],[W*.58+34,.5,A.pallid]].slice(0,M.oneSun?1:2))for(let y=wy*T+2;y<(wy+wh)*T;y+=2){const w=(6+((y-wy*T)/(wh*T))*14)*k,jx=(hsh(y,sx|0,5171)-.5)*w;F(g,Math.round(sx+jx-w/2),y,Math.round(w*(.4+hsh(y,1,5172)*.6)),1,col)}}
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(30,24,30,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 CUR=null;return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','csky','dock','launch','point','dancefloor','runner','fogedge','bunting','treeline']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,20,24,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,20,24,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect;K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(y+(h-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(x+(w-tw)/2),top+i*lh,ink,k)})}
const textC=(g,t,cx,y,col,k=1)=>K.signText(g,t,Math.round(cx-K.signWidth(t,k)/2),y,col,k);
// clapboard: horizontal boards with a dark lap line
function clap(g,x0,x1,y0,y1,col){F(g,x0,y0,x1-x0,y1-y0,col);for(let y=y0+3;y<y1;y+=4)F(g,x0,y,x1-x0,1,shade(col,-.16))}
// weathered vertical boards
function boards(g,x0,x1,y0,y1,col){F(g,x0,y0,x1-x0,y1-y0,col);for(let x=x0;x<x1;x+=5){F(g,x,y0,1,y1-y0,shade(col,-.25));if(hsh(x,1,5181)<.4)F(g,x+2,y0+hsh(x,2,5181)*(y1-y0),1,6,shade(col,-.15))}}
function win(g,x,y,w,h,M,on,glows,o={}){const N=isNight(M);F(g,x-1,y-1,w+2,h+2,o.frame||A.clap);
 F(g,x,y,w,h,N?(on?CR.lamp('#f0d890',lvl(M)):'#141822'):isDusk(M)?'#c8906a':'#7a96aa');if(!N){F(g,x,y,w,2,'#a8c0d0');F(g,x+1,y+2,2,h-3,'#9ab4c6')}
 F(g,x,y+Math.round(h/2),w,1,o.frame||A.clap);if(N&&on)glows.push([x+w/2,y+h/2,T*1.2,.4])}
function fdoor(g,x,fb,w,h,col,M,glows,on){F(g,x-1,fb-h-1,w+2,h+1,A.clap);F(g,x,fb-h,w,h,col);F(g,x+2,fb-h+3,w-4,h*.4,isNight(M)?(on?CR.lamp('#f0d890',lvl(M)):'#141822'):'#7a96aa');F(g,x+w-4,fb-h*.45,2,2,'#c8b070');if(isNight(M)&&on)glows.push([x+w/2,fb-h/2,T,.35])}
// a low sun with a soft glow (the real one gets the halo ring a sundog sits on; the other has none)
function sun(g,x,y,r,col,glow,ring){for(let i=4;i>0;i--){g.fillStyle=`rgba(${RGB(glow).join(',')},${.07*i})`;g.beginPath();g.arc(x,y,r+i*3,0,6.283);g.fill()}
 g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,6.283);g.fill();g.fillStyle=glow;g.beginPath();g.arc(x-r*.3,y-r*.3,r*.45,0,6.283);g.fill();
 if(ring){g.strokeStyle='rgba(248,224,170,.35)';g.beginPath();g.arc(x,y,ring,0,6.283);g.stroke()}}
const STILL={
 // ---- the sky, the far shore's pines; at the last evening, the low sun and the one beside it ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M),D=isDusk(M),gr=g.createLinearGradient(0,0,0,fb);
  gr.addColorStop(0,N?'#0a0c1a':D?A.duskTop:A.skyTop);gr.addColorStop(1,N?'#1a1e2c':D?A.dusk:A.sky);g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fb);
  if(N)for(let i=0;i<(x1-x0)/6;i++)F(g,x0+hsh(i,1,5191)*(x1-x0),hsh(i,2,5191)*fb*.6,1,1,hsh(i,3,5191)<.2?A.pallid:'#c8ccd8');
  else if(!D)for(let i=0;i<5;i++){const y=4+hsh(i,1,5192)*fb*.3,x=x0+hsh(i,2,5192)*(x1-x0);F(g,x,y,40+hsh(i,3,5192)*50,3,'rgba(250,250,250,.7)');F(g,x+10,y-2,22,2,'rgba(250,250,250,.6)')}
  if(D&&!p.far){const sx=M.w*T*.58,sy=fb-14;sun(g,sx,sy,7,'#f8d090','#fff0c0',22);if(!M.oneSun)sun(g,sx+34,sy+2,4,A.pallid,A.tarnished,0)}  // the second one sits off the ring
  // the far shore: a band of pines, then the water line
  for(let x=x0;x<x1;x+=3){const h=10+hsh(x>>2,1,5193)*9+Math.sin(x/53)*3;F(g,x,fb-h,3,h,N?'#0a0e10':D?'#3a2a3a':A.pine);F(g,x+1,fb-h-2,1,2,N?'#0a0e10':D?'#3a2a3a':A.pine)}
  F(g,x0,fb-2,x1-x0,2,N?'#101820':D?'#4a3a48':A.pineD)},
 // ---- the town dock: plank deck (ground), its edge boards and pilings in the water ----
 dock(g,p,M){const{x0,x1,y0,fb}=pbox(p);F(g,x0-2,y0,2,fb-y0,'#5a4430');F(g,x1,y0,2,fb-y0,'#5a4430');F(g,x0-2,y0,x1-x0+4,2,'#6a5036');
  for(let y=y0+4;y<fb;y+=24){F(g,x0-4,y,3,8,'#3a2a1e');F(g,x1+1,y,3,8,'#3a2a1e')}g.fillStyle='rgba(10,20,30,.25)';g.fillRect(x1+2,y0+2,4,fb-y0-2)},
 launch(g,p,M){const{x0,x1,y0,fb}=pbox(p);for(let y=y0;y<fb;y++){const k=(y-y0)/(fb-y0);F(g,x0,y,x1-x0,1,k<.4?`rgba(74,110,128,${.7-k})`:'rgba(0,0,0,0)')}for(let y=y0+6;y<fb;y+=5)F(g,x0+2,y,x1-x0-4,1,'rgba(40,40,40,.25)')},
 // ---- the old ice house: weathered grey boards, a sagging roof, a loft hatch, a sign ----
 icehouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+22,mid=(x0+x1)/2;
  for(let y=y0;y<top;y++){const k=(y-y0)/(top-y0),sag=Math.sin((y-y0)/3)*0;const half=(x1-x0)/2*(.35+.65*k)+4;F(g,mid-half,y,half*2,1,(y%3)?'#4a4a50':'#3a3a40');F(g,mid-half,y,3,1,'#5a5a60')}
  boards(g,x0+4,x1-4,top,fb,N?'#6a6a68':'#9a948a');F(g,x0+2,top,x1-x0-4,3,'#5a5a5a');
  F(g,mid-12,top+6,24,18,'#3a3634');F(g,mid-10,top+8,20,14,N?'#14161c':'#5a5048');F(g,mid,top+8,1,14,'#3a3634');   // the loft hatch
  signOn(g,[mid-30,top+28,60,13],['ICE HOUSE','1891'],'#e8e0c8','#3a3a40');
  win(g,x0+16,fb-34,12,12,M,false,glows,{frame:'#c8c0b0'});win(g,x1-28,fb-34,12,12,M,false,glows,{frame:'#c8c0b0'});
  fdoor(g,5*T+1,fb,14,24,'#6a5a48',M,glows,false);
  for(let x=x0+6;x<x1-6;x+=18)F(g,x,fb-2,3,4,'#3a2a1e');shadowBelow(g,x0,x1,fb)},
 // ---- the bonfire pit (lit and ash are props; the ring of stones is here) ----
 bonfire(g,p){const cx=(p.x+1)*T,cy=(p.y+1)*T-5;for(let i=0;i<12;i++){const a=i/12*6.283;F(g,cx+Math.cos(a)*13-2,cy+Math.sin(a)*5-1,4,3,i%2?'#8a8a84':'#6a6a66')}F(g,cx-10,cy-3,20,6,'#2a2420')},
 // ---- bunting and string lights along the boardwalk, on little poles ----
 bunting(g,p,M,glows){const x0=p.x*T,x1=(p.x+p.w)*T,y=p.y*T-6,N=isNight(M),on=!!p.lit;
  for(let x=x0;x<=x1;x+=64){F(g,x,y-14,2,20,'#e8e4d8');F(g,x,y+6,2,2,'#6a5a48')}
  const cols=['#d84a3a','#e8c84a','#3a6aa8','#f0ece0','#4a8a4a'];
  for(let x=x0;x<x1;x+=64)for(let i=0;i<8;i++){const t=i/8,xx=x+t*64,yy=y-12+Math.sin(t*Math.PI)*6;
   if(i%2===0){g.fillStyle=cols[(i/2+x/64|0)%5];g.beginPath();g.moveTo(xx,yy);g.lineTo(xx+6,yy);g.lineTo(xx+3,yy+6);g.fill()}
   else{F(g,xx+2,yy+1,2,2,on?(N?CR.lamp('#fff0c0',lvl(M)):'#fff4d0'):'#8a8478');if(on&&N&&i%4===1)glows.push([xx+3,yy+2,T*.9,.32])}
   F(g,xx,yy,8,1,'#3a3a40')}},
 banner(g,p){const x0=p.x*T+3,x1=(p.x+p.w)*T-3,fb=(p.y+1)*T;F(g,x0,fb-30,2,30,'#6a5a48');F(g,x1-2,fb-30,2,30,'#6a5a48');
  signOn(g,[x0-8,fb-32,x1-x0+16,13],['SUNDOG DAYS','130 YEARS'],'#e8c84a','#5a2a1a')},
 // ---- Tolliver's Bait & Tackle: blue clapboard, a plywood fish on the roof ----
 bait(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+30,on=N&&M.ph===1;
  F(g,x0+2,top-6,x1-x0-4,7,'#3a4a5a');clap(g,x0+4,x1-4,top+1,fb,'#5a8aa0');
  signOn(g,[x0+12,top+6,x1-x0-24,14],['TOLLIVER\'S','BAIT & TACKLE'],'#f0ece0','#2a4a6a');
  win(g,x0+12,fb-32,22,16,M,on,glows,{frame:'#f0ece0'});win(g,x1-34,fb-32,22,16,M,on,glows,{frame:'#f0ece0'});
  fdoor(g,5*T+1,fb,14,24,'#2a4a6a',M,glows,on);
  // the fish on the roof: a walleye in plywood, eye and all
  const fx=x0+28,fy=y0+6;F(g,fx,fy+4,40,12,'#c8a040');F(g,fx+4,fy+2,30,2,'#c8a040');F(g,fx+40,fy,8,20,'#a88030');F(g,fx+6,fy+6,3,3,'#f4f0e6');F(g,fx+7,fy+7,1,1,'#1a1414');F(g,fx+10,fy+14,24,2,'#e8e0c8');F(g,fx+20,fy+16,1,10,'#5a4a3a');
  shadowBelow(g,x0,x1,fb)},
 // ---- the Lakeview Supper Club: fieldstone and dark wood, a sign on the roof ----
 supper(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+34,on=N;
  F(g,x0,top-8,x1-x0,9,'#3a2a24');F(g,x0+2,top+1,x1-x0-4,fb-top-1,'#6a4a36');for(let y=top+30;y<fb;y+=5)for(let x=x0+2+((y/5|0)%2)*5;x<x1-2;x+=10)F(g,x,y,9,4,['#8a8278','#7a726a','#9a9288'][hsh(x,y,5201)*3|0]);
  const sc=on?CR.lamp('#ff8a5a',lvl(M)):'#c8402a';F(g,x0+18,y0+8,x1-x0-36,16,'#2a1a1a');textC(g,'LAKEVIEW',(x0+x1)/2,y0+10,sc);textC(g,'SUPPER CLUB',(x0+x1)/2,y0+17,on?CR.lamp('#f0e0a0',lvl(M)):'#e8d8a0');if(on)glows.push([(x0+x1)/2,y0+16,T*2,.4]);
  for(const wx of[x0+12,x0+44,x1-72,x1-40])win(g,wx,top+8,24,16,M,on,glows,{frame:'#3a2a24'});
  F(g,16*T-12,fb-34,40,6,'#8a2a2a');fdoor(g,16*T+1,fb,14,26,'#3a2418',M,glows,on);
  shadowBelow(g,x0,x1,fb)},
 // ---- Halley Point Lutheran: the Shelf's church front and wood steeple ----
 church(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+40;
  const cf=K.churchFront(g,x0+14,x1-14,top,fb,T,{lit:N&&false,col:A.clap,doorCol:'#4a3a5a'});cf.glows.forEach(gl=>glows.push(gl));
  const st=get('steeple',()=>K.steeple('wood')),sx=Math.round(cf.ridge[0]-st.ax),sy=Math.round(cf.ridge[1]+18-st.ay);g.drawImage(st.c,sx,sy);
  signOn(g,[x0+2,fb-22,26,16],['ALL','WELCOME'],'#2a3a5a','#f0ece0');F(g,x0+14,fb-6,2,6,'#3a3a40');
  shadowBelow(g,x0+14,x1-14,fb)},
 // ---- a Sunset Cabin: knotty pine logs, a green roof, a screen door, a number ----
 cabin(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+28,col=['#a8784a','#9a6a40'][p.v|0];
  for(let y=y0+6;y<top;y++){const k=(y-y0-6)/(top-y0-6),half=(x1-x0)/2*(.2+.8*k)+4,mid=(x0+x1)/2;F(g,mid-half,y,half*2,1,(y%3)?'#3a5a3a':'#2e4a2e')}
  F(g,x0+4,top,x1-x0-8,fb-top,col);for(let y=top+3;y<fb;y+=4){F(g,x0+4,y,x1-x0-8,1,shade(col,-.28));F(g,x0+2,y-1,3,3,shade(col,.12));F(g,x1-5,y-1,3,3,shade(col,.12))}
  win(g,x0+10,top+10,12,10,M,N&&p.v===1,glows,{frame:'#e8e0d0'});const dx=x0+2*T+1;fdoor(g,dx,fb,14,24,'#6a5a48',M,glows,N&&p.v===1);
  for(let y=fb-22;y<fb-2;y+=2)F(g,dx+2,y,10,1,'rgba(40,40,40,.35)');   // the screen
  F(g,x1-20,top+6,10,8,'#f0ece0');K.signText(g,String(6+(p.v|0)),x1-17,top+8,'#3a3a40');shadowBelow(g,x0,x1,fb)},
 cabinsign(g,p){const x=p.x*T+8,fb=(p.y+1)*T;F(g,x,fb-22,2,22,'#5a4a3a');signOn(g,[x-20,fb-28,42,14],['SUNSET','CABINS'],'#e8c84a','#5a2a1a')},
 // the birch stand's near edge: ferns, brush and young birches no taller than a person, so the road stays clear
 birches(g,p,M){const x0=p.x*T,x1=(p.x+p.w)*T,y0=p.y*T,N=isNight(M);
  for(let i=0;i<90;i++){const x=x0+hsh(i,1,5243)*(x1-x0),y=y0+4+hsh(i,2,5243)*3.6*T,c=N?'#1a2a1a':['#4a7a3a','#5a8a42','#3e6a34'][i%3];F(g,x-4,y-2,9,4,c);F(g,x-2,y-5,5,3,shade(c,.12));F(g,x+3,y-3,3,2,shade(c,-.1))}
  for(let i=0;i<12;i++){const x=x0+8+hsh(i,3,5243)*(x1-x0-16),y=y0+2.4*T+hsh(i,4,5243)*1.4*T;F(g,x,y-20,2,20,A.birch);F(g,x,y-14,2,1,'#2a2a2a');F(g,x-5,y-28,12,9,N?'#1e301e':'#6a9a4a');F(g,x-3,y-31,7,4,N?'#1e301e':'#8ab86a')}},
 nowake(g,p){const x=p.x*T+6,fb=(p.y+1)*T-2;F(g,x,fb-18,2,18,'#8a8a90');signOn(g,[x-12,fb-24,26,12],['NO','WAKE'],'#f0ece0','#c83a2a')},
 treeline(g,p,M){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);F(g,x0,y0+10,x1-x0,fb-y0-10,N?'#0e1610':A.pineD);for(let x=x0;x<x1;x+=7){const h=14+hsh(x,1,5211)*12;for(let j=0;j<h;j+=3){const w=Math.max(1,(h-j)*.5);F(g,x+4-w,y0+10-h+j+12,w*2,3,N?'#101a12':j%6?A.pine:shade(A.pine,.1))}}},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=WALL[M.id]||['#e4dcc8','#c8bca4'];
  K.innerWall(g,T,W-T,0,3*T,kind[2]||'plain',kind[0],T);
  if(kind[1]){F(g,T,2.6*T,W-2*T,.4*T,kind[1]);F(g,T,2.6*T,W-2*T,1,shade(kind[1],.25))}
  F(g,0,0,T,H,'#241c22');F(g,T-2,0,2,H-T,'#3a2e34');F(g,W-T,0,T,H,'#241c22');F(g,W-T,0,2,H-T,'#3a2e34');F(g,0,H-T,W,T,'#241c22');F(g,T,H-T,W-2*T,2,'#3a2e34');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);if(y===M.h-1){const c='#7a6a58';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 rodrack(g,p){const x=p.x*T+4,w=p.w*T-8;F(g,x,.6*T,w,3,'#6a4a30');F(g,x,2.4*T,w,3,'#6a4a30');for(let i=0;i<7;i++){const rx=x+3+i*6;F(g,rx,.4*T,1,2.2*T,['#3a3a40','#8a2a2a','#2a4a6a'][i%3]);F(g,rx-1,1.9*T,3,4,'#2a2a2a')}},
 lurewall(g,p){const x=p.x*T+4,w=p.w*T-8,y=.4*T;F(g,x,y,w,2*T,'#c8b088');for(let j=0;j<4;j++)for(let i=0;i<9;i++){const lx=x+3+i*6.6,ly=y+4+j*7;F(g,lx,ly,1,2,'#8a8a90');F(g,lx-1,ly+2,3,3,['#e84a3a','#e8c84a','#4ac84a','#f0ece0','#3a8ae8','#e86ac8'][(i+j*2)%6]);F(g,lx,ly+5,1,1,'#5a5a5a')}},
 baitneon(g,p,M,glows){const x=p.x*T+6,y=.7*T;F(g,x-2,y-2,p.w*T-8,16,'#1a1a1e');K.signText(g,'B',x,y+2,'#ff6a5a',2);K.signText(g,'A',x+8,y+2,'#5a2a2a',2);K.signText(g,'IT',x+16,y+2,'#ff6a5a',1);glows.push([x+10,y+6,T,.25])},
 photoboard(g,p){const x=p.x*T+3,y=.5*T,w=p.w*T-6;F(g,x,y,w,1.7*T,'#5a3a24');F(g,x+2,y+2,w-4,1.7*T-4,'#b8905a');[[3,3],[16,4],[30,3],[6,15],[22,14]].forEach(([a,b],i)=>{F(g,x+a,y+b,11,9,'#f0ece0');F(g,x+a+1,y+b+1,9,6,['#6a8a9a','#7a9a6a','#8a9aaa'][i%3]);F(g,x+a+2,y+b+4,6,2,'#c8a040')})},
 lakewin(g,p,M){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,y=.4*T,h=1.9*T,N=isNight(M);F(g,x0-2,y-2,x1-x0+4,h+4,'#3a2a24');
  for(let i=0;i<3;i++){const wx=x0+i*(x1-x0)/3+2,ww=(x1-x0)/3-4;const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,N?'#0a0e18':M.light==='dusk'?'#e8905a':'#a8c8e0');gr.addColorStop(.5,N?'#121826':M.light==='dusk'?'#7a5a6a':'#6a8aa0');gr.addColorStop(.52,N?'#0e141e':'#4a6e80');gr.addColorStop(1,N?'#0a0e14':'#3a5a6c');g.fillStyle=gr;g.fillRect(wx,y,ww,h);
   F(g,wx,y+h*.5-3,ww,3,N?'#0a0e10':A.pine)}},
 // the Sundog Queen wall: one small frame a year, many rows; the last frame hung and empty
 queenwall(g,p){const x0=p.x*T+3,x1=(p.x+p.w)*T-3,y=.25*T;F(g,x0,y,x1-x0,2.5*T,'#7a5a3a');K.signText(g,'SUNDOG QUEENS',x0+4,y+2,'#e8d890');
  let n=0;for(let j=0;j<5;j++)for(let x=x0+3;x<x1-7;x+=8){const yy=y+10+j*6;F(g,x,yy,6,5,'#c8a040');if(j===4&&x+16>x1-7){F(g,x+1,yy+1,4,3,'#2a2020');n++;continue}F(g,x+1,yy+1,4,3,['#8a7a6a','#a8987a','#6a5a4a','#9a8a7a'][(x+j)%4]);F(g,x+2,yy+1,2,1,'#3a2a20')}},
 dancefloor(g,p){const{x0,x1,y0,fb}=pbox(p);for(let y=y0;y<fb;y+=8)for(let x=x0;x<x1;x+=8)F(g,x,y,8,8,((x+y)/8)%2?'#3a2a22':'#c8b898');g.strokeStyle='#6a5030';g.strokeRect(x0+.5,y0+.5,x1-x0-1,fb-y0-1)},
 sunwindow(g,p,M){const cx=(p.x+p.w/2)*T,cy=1.4*T,N=isNight(M);g.fillStyle='#5a4a3a';g.beginPath();g.arc(cx,cy,17,0,6.283);g.fill();g.fillStyle=N?'#2a2a3a':'#c8d8e8';g.beginPath();g.arc(cx,cy,15,0,6.283);g.fill();
  g.fillStyle=N?'#5a4a20':'#e8c84a';g.beginPath();g.arc(cx,cy,6,0,6.283);g.fill();for(let i=0;i<12;i++){const a=i/12*6.283;F(g,cx+Math.cos(a)*10-1,cy+Math.sin(a)*10-1,2,2,N?'#5a4a20':'#e8c84a')}
  for(let i=0;i<4;i++){const a=i/4*6.283+.4;g.strokeStyle='#5a4a3a';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*15,cy+Math.sin(a)*15);g.stroke()}},
 organ(g,p){const x=p.x*T+4,w=p.w*T-8;for(let i=0;i<8;i++){const h=14+Math.abs(3.5-i)*5;F(g,x+i*5,2.2*T-h,4,h,'#c8a040');F(g,x+i*5,2.2*T-h,1,h,'#e8d070')}F(g,x-2,2.2*T,w+4,.8*T,'#5a3a24')},
 hymnboard(g,p){const x=p.x*T+2,y=.6*T;F(g,x,y,12,24,'#5a3a24');['312','47','598'].forEach((t,i)=>K.signText(g,t,x+1,y+3+i*7,'#f0ece0'))},
 studydoor(g,p){const x=p.x*T+6,w=p.w*T-12;F(g,x-1,.4*T-1,w+2,2.6*T+1,'#3a2a20');F(g,x,.4*T,w,2.6*T,'#7a5a3a');F(g,x+3,.6*T,w-6,T,'#6a4a30');F(g,x+w-5,1.8*T,2,2,'#c8a040')},
 runner(g,p){const{x0,x1,y0,fb}=pbox(p);K.aisleRunner(g,x0+2,x1-2,y0+2,fb,T,'#7a2a3a')},
 toolwall(g,p){const x=p.x*T+4,w=p.w*T-8;F(g,x,.5*T,w,2*T,'#5a5048');for(let i=0;i<3;i++){const sx=x+4+i*12;F(g,sx,.7*T,2,1.7*T,'#8a8a90');for(let j=0;j<8;j++)F(g,sx+2,.7*T+j*3+1,2,1,'#6a6a70');F(g,sx-2,.6*T,6,3,'#6a4a30')}
  for(let i=0;i<2;i++){const tx=x+44+i*12;g.strokeStyle='#4a4a50';g.beginPath();g.arc(tx,1.4*T,6,.3,2.8);g.stroke();F(g,tx-1,.6*T,2,10,'#4a4a50')}},
 museumcard(g,p){const x=p.x*T+6,y=.7*T;signOn(g,[x,y,p.w*T-12,22],['THE ICE','HOUSE','1891-1950'],'#f0ece0','#3a3a40')},
 backdoor(g,p,M){const x=p.x*T,y=.5*T,h=2.5*T;F(g,x-2,y-2,T+4,h+2,'#3a3634');
  if(p.open){F(g,x,y,T,h,'#2a3034');F(g,x+2,y+2,T-4,h-2,'#56636a');F(g,x+2,y+h*.55,T-4,h*.45-2,'#7a7a76');F(g,x,y,3,h,'#6a6a68')}   // open: grey, and grey shingle beyond it
  else{boards(g,x,x+T,y,y+h,'#7a7470');for(const yy of[y+6,y+h-10]){F(g,x-3,yy,T+6,3,'#5a5048');F(g,x+2,yy+1,1,1,'#2a2a2a');F(g,x+T-3,yy+1,1,1,'#2a2a2a')}}
  F(g,x-4,3*T-3,T+8,3,'rgba(110,112,110,.6)')},   // grey sand in front of it
 sidedoor(g,p){const x=p.x*T+2,y=.8*T,w=T-4,h=2.2*T;F(g,x-2,y-2,w+4,h+2,'#3a3634');
  if(p.open){F(g,x,y,w,h,'#8ab0c8');F(g,x,y+h*.6,w,h*.4,'#4a6a3a');for(let i=0;i<3;i++)F(g,x+2+i*4,y+4,2,h*.6,'#f0ece0');F(g,x+2+1*4,y+10,2,1,'#2a2a2a');F(g,x,y,2,h,'#6a6a68')}
  else{F(g,x,y,w,h,'#8a8478');F(g,x+2,y+3,w-4,h*.4,'#9a948a');F(g,x+2,y+h*.5+2,w-4,h*.4,'#9a948a');F(g,x+w-4,y+h*.5,2,2,'#4a4440');F(g,x-1,y+h*.3,w+2,1,'rgba(200,196,180,.6)')}},
 // ---- the shore road and the Point ----
 guardrail(g,p){K.guardrail(g,p.x*T,(p.x+p.w)*T,p.y*T+3,T,{ends:'r'})},
 point(g,p,M){const{x0,x1,y0,fb}=pbox(p);for(let i=0;i<14;i++){const x=x0+hsh(i,1,5221)*(x1-x0),y=y0+hsh(i,2,5221)*(fb-y0);g.fillStyle='rgba(60,50,46,.35)';g.beginPath();g.ellipse(x,y,6+hsh(i,3,5221)*8,3,0,0,6.283);g.fill()}},
 cottage(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+24,col=['#f0ece0','#d8e0d8'][p.v|0];
  for(let y=y0+2;y<top;y++){const k=(y-y0-2)/(top-y0-2),half=(x1-x0)/2*(.25+.75*k)+4,mid=(x0+x1)/2;F(g,mid-half,y,half*2,1,(y%3)?'#5a4a4a':'#4a3a3a')}
  clap(g,x0+4,x1-4,top,fb,col);F(g,x0+6,fb-24,x1-x0-12,22,'rgba(60,70,70,.35)');for(let x=x0+6;x<x1-6;x+=12)F(g,x,fb-26,2,26,'#e8e4d8');F(g,x0+6,fb-26,x1-x0-12,2,'#e8e4d8');
  win(g,x0+14,top+6,12,10,M,N&&p.v===0,glows,{frame:'#5a6a5a'});win(g,x1-26,top+6,12,10,M,false,glows,{frame:'#5a6a5a'});shadowBelow(g,x0,x1,fb)},
 // ---- the grey shore: a dim sky, black stars, two low suns, the far shore's towers with tatters ----
 csky(g,p,M,glows){const{x0,x1,fb}=pbox(p),gr=g.createLinearGradient(0,0,0,fb);gr.addColorStop(0,'#3a3440');gr.addColorStop(.7,'#5a5048');gr.addColorStop(1,'#6a5e4a');g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fb);
  for(let i=0;i<46;i++){const x=x0+hsh(i,1,5231)*(x1-x0),y=hsh(i,2,5231)*fb*.62,r=hsh(i,3,5231)<.25?2:1;F(g,x-1,y-1,r+2,r+2,'rgba(230,218,140,.12)');F(g,x,y,r,r,A.bruise)}   // black stars, a faint pallid rim round each
  const sx=(x1-x0)*.42,sy=fb-22;sun(g,sx,sy,10,A.pallid,A.glow,0);if(!M.sunOut)sun(g,sx+70,sy+8,6,A.tarnished,'#d8b850',0);else{g.fillStyle='rgba(30,28,34,.55)';g.beginPath();g.ellipse(sx+70,fb-6,12,2,0,0,6.283);g.fill()}glows.push([sx,sy,T*3,.3]);
  // the far shore: dark towers, tatters hanging from them, never walkable
  for(const[tx,tw,th]of[[30,14,40],[60,10,28],[150,18,52],[190,8,30],[300,16,44],[330,10,26],[420,12,36],[470,20,50]]){if(tx>x1)continue;const base=fb-4;F(g,tx,base-th,tw,th,A.bruise);F(g,tx+tw/2-2,base-th-8,4,8,A.bruise);F(g,tx+2,base-th+6,2,3,'#3a2a30');
   for(let i=0;i<3;i++){const rx=tx+2+i*(tw/3),rh=8+hsh(tx,i,5232)*12;F(g,rx,base-th+4,2,rh,A.tarnished);F(g,rx+1,base-th+4+rh,1,3,'#8a7020')}}
  F(g,x0,fb-5,x1-x0,5,'#2a2a2e')},
 fogedge(g,p){const{x0,x1,y0,fb}=pbox(p);const gr=g.createLinearGradient(0,y0,0,fb);gr.addColorStop(0,'rgba(120,124,124,.2)');gr.addColorStop(1,'rgba(150,150,146,.95)');g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,fb-y0)},
 // the town dock's iron lamp, sunk to its shoulders in the grey water, still lit
 sunklamp(g,p,M,glows){const x=p.x*T+8,y=p.y*T+6;F(g,x-1,y,3,12,'#2a2a2e');if(p.down){F(g,x-6,y+2,13,3,'#2a2a2e');F(g,x-5,y+5,11,4,'#4a4a3e');F(g,x-8,y+12,17,1,'#3a4248');glows.push([x,y+8,T*1.4,.25]);return}F(g,x-6,y-8,13,3,'#2a2a2e');F(g,x-5,y-5,11,6,CR.lamp('#f0d890','late'));F(g,x-4,y-5,1,6,'#2a2a2e');F(g,x+3,y-5,1,6,'#2a2a2e');F(g,x-2,y-11,5,3,'#2a2a2e');
  F(g,x-8,y+12,17,1,'#3a4248');glows.push([x,y-2,T*2.4,.5])},
 // the ice house's back door standing on the shingle by itself; through it, sawdust and a warm light
 homedoor(g,p){const x=p.x*T,fb=(p.y+1)*T;F(g,x-2,fb-38,T+4,38,'#3a3634');F(g,x,fb-36,T,36,'#c8a870');F(g,x+2,fb-34,T-4,20,'#e8d0a0');F(g,x,fb-36,4,36,'#7a7470');F(g,x+T-3,fb-36,3,36,'#5a5450')}
};
// each room's walls: [color, base board, kind]
const WALL={bait:['#d8d0b8','#5a7a8a','panel'],supper:['#8a5a3a','#3a2418','panel'],church:['#f0ece0','#8a6a4a'],icehouse:['#8a847a','#5a5048','panel']};
const DECOR={
 supper(g,M,glows){if(isNight(M))for(const x of[4,10,16])glows.push([x*T,4*T,T*2.2,.35])},
 church(g,M,glows){glows.push([9*T,1.4*T,T*2.5,.35])},
 icehouse(g,M,glows){F(g,8*T-3,.2*T,1,.4*T,'#2a2a2a')}
};

// ================= STANDING PIECES =================
const SPEC={
 lamp:()=>K.LAMP,pine:()=>pineSpec(),picnic:()=>({size:[64,40,0,0],anchor:[32,38],lights:[],draw({R}){R(4,8,56,6,'#8a6a44',{sh:6});R(2,18,60,4,'#7a5a3a');R(2,26,60,4,'#7a5a3a');R(10,14,4,24,'#5a4030');R(50,14,4,24,'#5a4030')}}),
 baitcounter:()=>K.counter(6),bar:()=>K.counter(6),shelves:()=>K.shelving(true,52),supptable:()=>K.tableChairs('#f0ece0'),pulpit:()=>K.PULPIT,pew:()=>K.pew(5),bench:()=>K.BENCH,
 tanks:()=>({size:[128,50,0,0],anchor:[64,48],lights:[[64,14,1.4,.3]],draw({R}){R(2,22,124,26,'#5a5a60',{sh:6});for(let i=0;i<4;i++){const x=4+i*31;R(x,2,29,22,'rgba(120,170,180,.7)');R(x,2,29,2,'#c8d8e0');for(let j=0;j<6;j++)R(x+4+j*4,10+(j%3)*3,3,1,'#c8c8b0')}}}),
 cooler:()=>({size:[64,34,0,0],anchor:[32,32],lights:[],draw({R}){R(4,6,56,26,'#e8e4d8',{sh:6});R(4,6,56,6,'#3a6aa8');R(24,2,16,4,'#c8c8c8');R(10,16,30,8,'#f0ece0');R(12,18,26,1,'#c83a2a')}}),
 regcase:()=>({size:[30,58,0,0],anchor:[15,56],lights:[[15,16,.8,.3]],draw({R}){R(4,30,22,26,'#5a3a24',{sh:4});R(2,8,26,22,'rgba(200,220,230,.5)');R(2,6,26,2,'#c8a040');R(6,16,18,10,'#f0e8d0');R(14,16,1,10,'#8a7a6a');for(let i=0;i<4;i++)R(7,18+i*2,6,1,'#8a8a8a')}}),
 // museum ice: three courses of cut blocks, cold blue-white, sawdust packed in the seams and spilling at the foot
 iceblocks:v=>({size:[v?96:128,64,0,0],anchor:[v?48:64,62],lights:[],draw({R}){const w=v?96:128,n=v?3:4;
  for(let j=0;j<3;j++){const y=4+j*18,off=(j%2)*8;for(let i=0;i<n;i++){const x=2+i*30+off-(j%2?4:0);if(x+28>w-1)continue;
   R(x,y,28,17,j===0?'#d8ecf2':'#b8d4de',{sh:4});R(x,y,28,2,'#f4fbfc');R(x+3,y+4,1,9,'#e8f6fa');R(x+16,y+6,6,1,'#9ab8c4');R(x,y+16,28,1,'#c8a870')}}
  for(let i=0;i<10;i++)R(2+i*(w-8)/10,58,6,3,'#c8a870')}}),
 rowboat:()=>({size:[128,40,0,0],anchor:[64,38],lights:[],draw({R,E}){R(14,26,6,12,'#6a5030');R(108,26,6,12,'#6a5030');E(64,18,60,10,'#3a5a4a');E(64,15,56,7,'#c8c0b0');R(40,10,6,8,'#6a5030');R(80,10,6,8,'#6a5030');R(60,12,14,6,'#2a2a2e')}}),
 icesled:()=>({size:[64,30,0,0],anchor:[32,28],lights:[],draw({R}){R(4,6,56,8,'#7a5a3a',{sh:6});R(2,20,60,3,'#4a4a50');R(10,14,3,8,'#5a4030');R(50,14,3,8,'#5a4030');R(58,8,4,14,'#4a4a50')}}),
 mailboxes:()=>({size:[64,40,0,0],anchor:[32,38],lights:[],draw({R}){R(30,16,4,22,'#5a4a3a');R(4,12,56,4,'#6a5a48');for(let i=0;i<3;i++){R(6+i*18,2,14,10,['#3a3a40','#c83a2a','#f0ece0'][i],{sh:3});R(8+i*18,5,6,1,'#c8a040')}}}),
 birch:()=>birchSpec(0),
 monument:()=>({size:[40,96,0,0],anchor:[20,94],lights:[],draw({R}){R(4,80,32,14,'#8a8078',{sh:6});R(10,20,20,62,'#a89c94',{sh:6});R(13,8,14,14,'#a89c94',{sh:4});R(16,0,8,9,'#b4a8a0');for(let i=0;i<4;i++)R(13,34+i*6,14,1,'#6a5e58')}}),
 docklamp:()=>({size:[24,110,0,0],anchor:[12,108],lights:[[12,12,1.6,.45]],draw({R}){R(10,24,4,84,'#2a2a2e');R(6,100,12,8,'#2a2a2e');R(2,8,20,4,'#2a2a2e');R(4,12,16,12,'#f0d890');R(5,12,1,12,'#2a2a2e');R(18,12,1,12,'#2a2a2e');R(8,2,8,6,'#2a2a2e')}}),
 bandstand:()=>({size:[160,70,0,0],anchor:[80,68],lights:[],draw({R}){R(2,40,156,28,'#7a5a3a',{sh:10});R(2,40,156,3,'#a8885a');R(20,14,26,28,'#3a2a2a');R(28,20,10,14,'#c83a2a');for(let i=0;i<5;i++)R(24+i*4,22,2,8,'#f0ece0');R(110,10,4,32,'#8a8a90');R(104,8,16,6,'#2a2a2e')}}),
 stone:v=>({size:[34,48,0,0],anchor:[17,46],lights:[],draw({R,C}){const st=['#6a6a66','#7a766e','#5e5c58'][v|0];R(5,10+(v|0)*2,24,36-(v|0)*2,st,{sh:6});if(v!==1)C(17,10,12,st);R(5,10,2,34,shade(st,.2));for(let i=0;i<3;i++)R(9,18+i*6,14+(i%2)*2,1,shade(st,-.35));R(2,44,30,3,'#4a4a48')}}),
 nowake:()=>null
};
function pineSpec(){return{size:[60,130,0,0],anchor:[30,126],lights:[],draw({R}){R(27,96,6,30,'#5a4030',{sh:2});for(let j=0;j<8;j++){const w=8+j*3.4,y=6+j*12;R(30-w,y,w*2,12,j%2?A.pine:shade(A.pine,.12),{sh:w*.4});R(30-w,y+10,w*2,2,A.pineD)}R(28,0,4,8,A.pine)}}}
function birchSpec(v){return{size:[40,120,0,0],anchor:[20,118],lights:[],draw({R,E}){R(17,30,5,88,A.birch,{sh:2});for(let i=0;i<7;i++)R(17+(i%2)*2,40+i*11,3,2,'#2a2a2a');E(20,22,16,16,'#6a9a4a');E(12,30,9,8,'#5a8a3a');E(28,28,10,9,'#7aa85a');E(20,12,9,8,'#8ab86a')}}}
const PROPK=new Set(['lamp','docklamp','pine','picnic','headstone','car','baitcounter','bar','shelves','supptable','pulpit','pew','bench','tanks','cooler','regcase','iceblocks','rowboat','icesled','mailboxes','birch','birches','monument','bandstand','stone','bonfirefx']);
const NOSHADOW=new Set(['lamp','docklamp','pine','birch','birches','stone']);
const HS=['round','flat','old','round'];
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 withCreep(M,()=>{
 for(const p of M.pieces){const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  if(p.k==='bonfire'){if(p.lit){const a=get('fire',fireSpec);add(a,cx,fy+1,p,{pool:true})}continue}
  if(p.k==='stone'&&p.own){add(ownStone(p.name,p.v|0),cx,fy+1,p);continue}
  // the birch stand: the tall ones stand back from the road (rows from j 7), so they never cover anyone on it
  if(p.k==='birches'){for(let j=7;j<p.h*2;j++)for(let i=0;i<p.w;i++){if(hsh(i,j,5241)<.45)continue;const x=(p.x+i+.5+(hsh(i,j,5242)-.5)*.6)*T,y=(p.y+j/2+.5)*T;add(get('birch'+(j%2),()=>birchSpec(j%2)),x,y,p,{extra:{canopy:[x-10,y-58,20,40]}})}continue}
  if(!PROPK.has(p.k))continue;
  switch(p.k){
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});if(N)out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);else out[out.length-1].lights=[];break}
  case'docklamp':{const a=get('docklamp',SPEC.docklamp);add(a,cx,fy+1,p,{pool:true});if(!N)out[out.length-1].lights=[];break}
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'headstone':add(get('hs'+p.v,()=>K.headstone(HS[p.v|0],p.v|0)),cx,fy+1,p);break;
  case'iceblocks':add(get('ice'+(p.v|0),()=>SPEC.iceblocks(p.v|0)),cx,fy,p);break;
  case'stone':add(get('stone'+(p.v|0),()=>SPEC.stone(p.v|0)),cx,fy+1,p);break;
  case'pine':{const a=get('pine',SPEC.pine);add(a,cx,fy+1,p,{extra:{canopy:[cx-14,fy-60,28,46]}});break}
  case'birch':{const a=get('birch0',SPEC.birch);add(a,cx,fy+1,p,{extra:{canopy:[cx-10,fy-58,20,40]}});break}
  case'pew':add(get('pew',SPEC.pew),cx,fy+3,p);break;
  case'pulpit':add(get('pulpit',SPEC.pulpit),cx,fy+2,p);break;
  case'supptable':{const a=get('supptable',SPEC.supptable);add(a,cx,fy,p);if(p.stacked){const b=get('chairsup',chairsUp);add(b,cx,fy-10,p)}break}
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}
// the bonfire, lit: logs and a tall flame (its light is a pool, so the lantern-dark sand round it shows)
function fireSpec(){return{size:[64,90,0,0],anchor:[32,86],lights:[[32,50,2.6,.55]],draw({R,E}){for(let i=0;i<6;i++)R(8+i*8,74-(i%2)*4,30,6,'#5a3a24',{sh:4});E(32,56,20,26,'#d9772b');E(32,60,14,18,'#f0b040');E(32,64,7,10,'#fff0c0');E(26,40,5,10,'#d9772b');E(38,36,4,9,'#e8902a')}}}
function chairsUp(){return{size:[52,30,0,0],anchor:[26,28],lights:[],draw({R}){R(4,2,16,3,'#6a4a30');R(32,2,16,3,'#6a4a30');R(6,5,2,12,'#6a4a30');R(18,5,2,12,'#6a4a30');R(34,5,2,12,'#6a4a30');R(46,5,2,12,'#6a4a30')}}}
// the stone with the lead's field name, cut fresh (drawn per name)
const stoneCache={};
function ownStone(name,v){const k=name+v;if(stoneCache[k])return stoneCache[k];const base=K.prop(SPEC.stone(v),S),c=K.mk(base.c.width,base.c.height),g=c.getContext('2d');g.drawImage(base.c,0,0);
 const t=String(name||'').slice(0,4),w=K.signWidth(t,1);F(g,Math.round(c.width/2-w/2)-1,Math.round(c.height*.38)-1,w+1,7,'#4a4a46');K.signText(g,t,Math.round(c.width/2-w/2),Math.round(c.height*.38),'#d8d4c8',1);
 return stoneCache[k]=Object.assign({},base,{c})}

// ================= LIGHT AND AIR =================
// The lake's glints drift slowly; the grey lake never moves (it has no sky in it). Then the yellow creep at the case's
// strength.
function fx(ctx,o){const M=o.M,now=o.now;
 if(M.water&&M.id!=='shore'){const N=isNight(M);for(const[wx,wy,ww,wh]of M.water){for(let i=0;i<26;i++){const x=wx*T+((hsh(i,1,5251)*ww*T+now*.006*(1+hsh(i,2,5251)))%(ww*T))-o.camx,y=(wy+.4+hsh(i,3,5251)*(wh-.6))*T-o.camy;
  if(x<-8||y<-4||x>ctx.canvas.width||y>ctx.canvas.height)continue;const a=(Math.sin(now/700+i)+1)/2;ctx.fillStyle=N?`rgba(200,210,230,${.15*a})`:`rgba(255,255,255,${.4*a})`;ctx.fillRect(x|0,y|0,4,1)}}}
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template at the agents' size; hair from agent-sprite.js. July at a northern lake: T-shirts,
// a festival sash, a weather-service polo, a deputy's tan. About 1 in 3 has a weird trait (Art, Townsfolk): the
// pastor's thick glasses, Dodie's cabbage-sized corsage, Wendell's hip waders.
const {SKIN}=window.BL;
const FOLK={
 kenzie:{look:{skin:0,hair:5,hairC:4,acc:0},top:'#3a6aa8',pants:'#4a5a7a',shoes:'#e8e4dc',iris:'#4a6a8a',mouth:'flat',braid:'#a86a3a',s:.46},
 bev:{look:{skin:0,hair:4,hairC:4,acc:0},top:'#5a8a6a',pants:'#3a3a44',shoes:'#4a3020',iris:'#4a6a8a',mouth:'flat',shawl:'#ece4cc'},
 cassilda:{look:{skin:0,hair:4,hairC:4,acc:0},top:'#e8e0c8',pants:'#e8e0c8',shoes:'#e8e0c8',iris:'#4a6a8a',mouth:'flat',shawl:'#f4eebc',gown:1},
 pastor:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#2a2a34',pants:'#2a2a34',shoes:'#1a1414',iris:'#4a5a6a',mouth:'flat',collar:1,glasses:1},
 dodie:{look:{skin:1,hair:6,hairC:5,acc:0},top:'#8a2a4a',pants:'#2a2a34',shoes:'#1a1414',iris:'#3a2418',mouth:'smile',corsage:1},
 wendell:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#8a5a4a',pants:'#3a4a5a',shoes:'#2a3a2a',iris:'#5a6a7a',mouth:'smile',waders:'#3a5a3a'},
 marjorie:{look:{skin:0,hair:6,hairC:2,acc:0},top:'#f0ece0',pants:'#3a5a8a',shoes:'#e8e4dc',iris:'#3a6a5a',mouth:'smile',sash:'#e8c84a'},
 priya:{look:{skin:3,hair:4,hairC:0,acc:0},top:'#3a6a8a',pants:'#5a5a4a',shoes:'#4a3020',iris:'#3a2418',mouth:'flat',sunhat:'#d8c890'},
 rask:{look:{skin:0,hair:2,hairC:2,acc:0},top:'#b89a6a',pants:'#5a4a3a',shoes:'#2a2018',iris:'#4a6a8a',mouth:'flat',aviators:1,cap:'#5a4a30'},
 jory:{look:{skin:4,hair:2,hairC:0,acc:0},top:'#e8602a',pants:'#5a6a8a',shoes:'#e8e4dc',iris:'#3a2418',mouth:'smile',s:.36,cap:'#2a5a8a'},
 f1:{look:{skin:0,hair:3,hairC:2,acc:0},top:'#f0d8a0',pants:'#8a7a5a',shoes:'#e8e4dc',mouth:'smile',bucket:'#d8d0b0'},
 f2:{look:{skin:1,hair:6,hairC:3,acc:0},top:'#5a7a5a',pants:'#3a3a44',shoes:'#4a3020',mouth:'flat',cap:'#c83a2a'},
 f3:{look:{skin:2,hair:1,hairC:0,acc:0},top:'#e8c84a',pants:'#3a3a44',shoes:'#e8e4dc',mouth:'smile'},
 f4:{look:{skin:0,hair:3,hairC:6,acc:1},top:'#c8d8e8',pants:'#d8d0b8',shoes:'#e8e4dc',mouth:'flat'},
 // the street dance: summer clothes, eyes shut, happy
 d1:{look:{skin:0,hair:4,hairC:3,acc:0},top:'#d84a6a',pants:'#3a3a44',shoes:'#e8e4dc',mouth:'smile'},
 d2:{look:{skin:1,hair:2,hairC:1,acc:0},top:'#4a8aa8',pants:'#d8d0b8',shoes:'#4a3020',mouth:'smile'},
 d3:{look:{skin:3,hair:6,hairC:0,acc:0},top:'#e8e4d8',pants:'#3a5a8a',shoes:'#2a2018',mouth:'smile'},
 d4:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#8aa85a',pants:'#5a4a3a',shoes:'#2a2018',mouth:'smile'}
};
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.gown){R(6,34,16,16,F_.top);R(5,48,18,4,F_.top);for(let i=0;i<6;i++)R(5+i*3,51+(i%2),2,3,i%2?A.tarnished:'#8a7020')}   // a pale gown to the ground, its hem in yellow tatters
 if(F_.shawl&&dir!=='up'){R(5,22,18,5,F_.shawl);R(5,26,4,8,F_.shawl);R(19,26,4,8,F_.shawl)}else if(F_.shawl)R(5,22,18,12,F_.shawl);
 if(F_.braid&&dir!=='down'){const x=dir==='side'?18:13;R(x,8,3,18,F_.braid);R(x,25,3,2,'#e8c84a')}
 if(F_.collar&&dir!=='up')R(12,22,4,2,'#f4f0e6');
 if(F_.glasses&&dir!=='up'){const g=N?CR.lamp('#f4eebc','late'):'#f4eebc';if(dir==='down'){C(10,11,3,'#2a2a2a');C(18,11,3,'#2a2a2a');C(10,11,2,g);C(18,11,2,g);R(12,11,4,1,'#2a2a2a')}else{C(4,11,3,'#2a2a2a');C(4,11,2,g)}}   // thick glasses that catch the light
 if(F_.corsage&&dir!=='up'){const x=dir==='side'?6:17;C(x,26,5,'#f0a0b8');C(x-2,24,3,'#e8708a');C(x+2,28,3,'#f8c8d8');R(x-1,30,4,4,'#4a8a4a')}
 if(F_.waders){const c=F_.waders;R(6,32,16,22,c);R(8,24,2,10,c);R(18,24,2,10,c);R(6,32,16,2,shade(c,.2))}
 if(F_.sash&&dir!=='up'){for(let i=0;i<14;i++)R(7+i,23+i*.9,3,3,F_.sash);R(16,34,5,5,'#c83a2a')}
 if(F_.sunhat){const c=F_.sunhat;E(14,3,14,4,c);R(7,-2,14,6,c);R(7,2,14,1,'#5a4a3a')}
 if(F_.bucket){const c=F_.bucket;E(14,3,12,3,c);R(7,-3,14,7,c)}
 if(F_.aviators&&dir!=='up'){if(dir==='down'){R(7,10,6,3,'#c8c8d0');R(15,10,6,3,'#c8c8d0');R(13,10,2,1,'#5a5a5a')}else R(1,10,6,3,'#c8c8d0')}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,108,8,44,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in LANTERN 04): drawn pixel by pixel in a layer, then a light rim on the lit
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
const freckles=(L,s)=>{for(let i=0;i<10;i++)L.p(20+hsh(i,1,5261)*24,35+hsh(i,2,5261)*5,sh(s,-34))};
const wrinkles=(L,s)=>{L.r(20,36,5,1,sh(s,-24));L.r(39,36,5,1,sh(s,-24));L.r(25,41,1,3,sh(s,-22));L.r(39,41,1,3,sh(s,-22));L.r(27,22,10,1,sh(s,-16))};
const shut=(L,t,w=6)=>{if(t)mouth(L,32,43,w,true);else L.r(32-(w>>1),44,w,1,MR)};
const smile=(L,t,w=8,y=43)=>{if(t)mouth(L,32,y,w,true);else{L.r(32-(w>>1),y+1,w,1,MR);L.p(31-(w>>1),y,MR);L.p(32+(w>>1),y,MR)}};
// Bev's face, shared by her own portrait and the role she's wearing
function bevFace(L,t,role){const s='#f0c0a4',hc=role?'#b89a6a':'#8a5a32';
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,16,7,hc);L.r(16,21,4,14,hc);L.r(44,21,4,14,sh(hc,-20));L.tex(hc,sh(hc,-16),5);
 if(role){eye(L,21,29,'#8a9aa0',-1);eye(L,37,29,'#8a9aa0',1);L.r(22,30,4,1,'#8a9aa0');L.r(38,30,4,1,'#8a9aa0')}   // looking past you, toward the water
 else{eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1)}
 brows(L,sh(hc,-30),25);nose(L,s);cheeks(L,role?sh(s,-6):'#e8a0a0');wrinkles(L,s)}
const PORT={
// Kenzie: sixteen, sunburnt nose, a long braid over one shoulder, a bait shop T-shirt
KENZIE:{bg:'#2a3a4a',f(L,t){const s='#f4c4a4',hc='#a86a3a',u='#3a6aa8';
 body(L,u);K.signText&&0;L.r(24,54,16,2,'#f0ece0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,16,7,hc);L.r(16,20,4,10,hc);L.r(44,20,4,10,hc);L.r(44,30,5,22,hc);for(let y=32;y<52;y+=4)L.r(44,y,5,1,sh(hc,-30));L.tex(hc,sh(hc,18),5);
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);brows(L,sh(hc,-40),25);nose(L,s);L.r(30,35,4,2,'#e8907a');freckles(L,s);cheeks(L,'#f0909a');shut(L,t,6)}},
BEV:{bg:'#2a3a30',f(L,t){const u='#5a8a6a';body(L,u);L.r(14,50,36,6,'#ece4cc');L.r(28,46,8,3,'#c89878');bevFace(L,t,false);shut(L,t,6)}},
// the role Bev is wearing: the same face, paler, a pale gown, a shawl the color of the second sun
CASSILDA:{bg:'#3a3440',f(L,t){const u='#e8e0c8';body(L,u);L.r(12,48,40,8,'#f4eebc');L.r(14,56,6,8,'#b0962e');L.r(44,56,6,8,'#b0962e');L.r(28,46,8,3,'#d8b8a0');bevFace(L,t,true);if(t)mouth(L,32,43,6,true);else L.r(29,44,6,1,MR)}},
PASTOR_SANDVIK:{bg:'#2a2a34',f(L,t){const s='#f0c8b0',hc='#d8d8d4',u='#2a2a34';
 body(L,u);L.r(28,46,8,6,'#f4f0e6');L.r(30,46,4,6,'#2a2a34');L.r(28,46,8,2,sh(s,-30));
 ears(L,s);head(L,32,34,14,15,s);L.r(17,24,4,8,hc);L.r(43,24,4,8,hc);L.e(32,21,12,4,sh(s,-8));L.tex(hc,sh(hc,-20),3);
 eye(L,21,30,'#4a5a6a',-1);eye(L,37,30,'#4a5a6a',1);
 for(const x of[24,40]){L.e(x,33,7,6,'#2a2a2a');L.e(x,33,6,5,null)}L.r(29,32,6,1,'#2a2a2a');   // thick round frames
 L.r(19,30,4,2,'#f4eebc');L.r(35,30,4,2,'#f4eebc');   // and the light caught in them
 brows(L,hc,25);nose(L,s,38);wrinkles(L,s);shut(L,t,6)}},
DODIE:{bg:'#3a2430',f(L,t){const s='#e8b898',hc='#3a2a2a',u='#8a2a4a';
 body(L,u);L.r(28,46,8,3,sh(s,-30));L.e(46,52,8,7,'#f0a0b8');L.e(42,50,4,4,'#e8708a');L.e(50,55,4,4,'#f8c8d8');L.r(44,58,6,4,'#4a8a4a');   // the corsage
 ears(L,s);head(L,32,34,14,15,s);L.e(32,18,17,10,hc);L.e(32,12,12,6,hc);L.tex(hc,sh(hc,26),4);
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);L.r(19,28,10,1,'#c83a6a');L.r(35,28,10,1,'#c83a6a');brows(L,hc,26);nose(L,s,38);cheeks(L,'#f08090');wrinkles(L,s);
 if(t)mouth(L,32,44,8,true);else{L.r(28,45,8,1,'#a82a4a');L.p(27,44,'#a82a4a');L.p(36,44,'#a82a4a')}}},
WENDELL:{bg:'#2a3a3a',f(L,t){const s='#e8b8a0',hc='#e8e4dc',u='#8a5a4a',w='#3a5a3a';
 body(L,u);L.r(16,52,32,12,w);L.r(20,46,3,8,w);L.r(41,46,3,8,w);L.r(28,46,8,3,sh(s,-30));   // the waders' bib and straps
 ears(L,s,34);head(L,32,34,15,15,s);L.r(17,26,4,6,hc);L.r(43,26,4,6,hc);L.e(32,21,13,4,sh(s,-10));
 eye(L,21,30,'#5a6a7a',-1);eye(L,37,30,'#5a6a7a',1);brows(L,hc,26,-1);nose(L,s,38);wrinkles(L,s);L.r(19,40,4,1,sh(s,-28));L.r(41,40,4,1,sh(s,-28));smile(L,t,8,44)}},
MARJORIE:{bg:'#2a3040',f(L,t){const s='#f0c8b0',hc='#d8c8a0',u='#f0ece0';
 body(L,u);for(let i=0;i<20;i++)L.r(14+i,50+i*.6,4,4,'#e8c84a');L.e(44,58,5,5,'#c83a2a');L.e(44,58,2,2,'#e8c84a');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,17,8,hc);L.e(18,30,4,6,hc);L.e(46,30,4,6,hc);L.tex(hc,sh(hc,18),4);
 eye(L,21,29,'#3a6a5a',-1);eye(L,37,29,'#3a6a5a',1);brows(L,sh(hc,-50),25);nose(L,s);cheeks(L,'#f0a0a8');wrinkles(L,s);smile(L,t,10)}},
PRIYA:{bg:'#24303a',f(L,t){const s='#b07a56',hc='#1a1414',u='#3a6a8a',hat='#d8c890';
 body(L,u);L.r(18,48,2,16,'#2a2a2e');L.r(26,52,12,8,'#2a2a2e');L.e(32,56,3,3,'#6a8aa8');L.r(28,46,8,3,sh(s,-30));   // the camera on its strap
 ears(L,s);head(L,32,34,14,15,s);L.r(17,24,4,14,hc);L.r(43,24,4,14,hc);L.e(32,17,24,5,hat);L.e(32,13,13,6,hat);L.r(19,15,26,2,'#5a4a3a');
 eye(L,21,30,'#3a2418',-1);eye(L,37,30,'#3a2418',1);brows(L,hc,26);nose(L,s,38);cheeks(L,sh(s,16));shut(L,t,6)}},
DEPUTY_RASK:{bg:'#302a24',f(L,t){const s='#f0b090',hc='#c89a5a',u='#b89a6a',cap='#5a4a30';
 body(L,u);L.r(36,52,5,4,'#c8a040');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,16,7,cap);L.r(13,23,38,3,sh(cap,-24));L.r(28,16,8,4,'#c8a040');
 L.r(18,28,12,6,'#c8c8d0');L.r(34,28,12,6,'#c8c8d0');L.r(19,29,4,2,'#f0f0f4');L.r(35,29,4,2,'#f0f0f4');L.r(30,29,4,1,'#5a5a5a');   // mirrored aviators
 brows(L,hc,25);nose(L,s,37);L.r(28,35,8,2,'#f08a7a');shut(L,t,8)}},
JORY:{bg:'#3a3024',f(L,t){const s='#6a4028',hc='#1a1212',u='#e8602a',cap='#2a5a8a';
 body(L,u);L.r(28,48,8,4,sh(s,-20));
 ears(L,s,36);head(L,32,36,13,14,s);L.e(32,22,15,7,cap);L.r(30,26,22,3,sh(cap,-20));L.r(18,28,3,6,hc);L.r(43,28,3,6,hc);
 eye(L,22,33,'#3a2418',-1);eye(L,36,33,'#3a2418',1);brows(L,hc,29);nose(L,s,40);cheeks(L,sh(s,18));smile(L,t,6,45)}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
const TABS={KENZIE:'KENZIE',BEV:'BEV',CASSILDA:'CASSILDA','PASTOR SANDVIK':'PASTOR_SANDVIK',DODIE:'DODIE',WENDELL:'WENDELL',MARJORIE:'MARJORIE',PRIYA:'PRIYA','DEPUTY RASK':'DEPUTY_RASK',JORY:'JORY'};
for(const tab in TABS)portraits[tab]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(TABS[tab],open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a public boat launch on another lake, at dusk =================
// He sits in a lawn chair at the top of the ramp, a cooler for a desk (back room layout, spec 013). Behind him: the
// lake going orange, the far shore's pines, one sun going down the ordinary way, the launch's dock, his pickup with an
// empty boat trailer, a NO WAKE buoy. On the cooler in front of him: a thermos, a bug spray can, a folded county paper.
const launch={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const hy=fy-60,gr=c.createLinearGradient(0,0,0,hy);gr.addColorStop(0,'#3a3a5a');gr.addColorStop(.6,'#c8786a');gr.addColorStop(1,'#f0b070');c.fillStyle=gr;c.fillRect(0,0,VW,hy);
  // one sun, going down the ordinary way, and its one reflection
  const sx=VW*.68,sy=hy-10;c.fillStyle='rgba(255,220,150,.25)';c.beginPath();c.arc(sx,sy,18,0,6.283);c.fill();c.fillStyle='#ffd890';c.beginPath();c.arc(sx,sy,9,0,6.283);c.fill();
  for(let x=0;x<VW;x+=3){const h=8+hsh(x>>2,1,5271)*8;R(x,hy-h,3,h,'#2a2a3a')}
  const lg=c.createLinearGradient(0,hy,0,fy);lg.addColorStop(0,'#c88a6a');lg.addColorStop(1,'#4a4a5a');c.fillStyle=lg;c.fillRect(0,hy,VW,fy-hy);
  for(let y=hy+2;y<fy;y+=3){const w=4+(y-hy)*.25;R(sx-w/2+(hsh(y,1,5272)-.5)*w,y,w*(.5+hsh(y,2,5272)*.5),1,'#ffd890')}
  for(let i=0;i<8;i++){const y=hy+6+i*6,x=((hsh(i,1,5273)*VW+now*.01)%VW);R(x,y,14,1,'rgba(255,240,220,.25)')}
  // the launch's dock going out on the left; the buoy
  R(0,fy-34,mid-80,6,'#6a5036');for(let x=4;x<mid-80;x+=22)R(x,fy-28,3,14,'#3a2a1e');R(VW-60,hy+20,8,6,'#f0ece0');R(VW-60,hy+22,8,2,'#e8602a');
  // his pickup and the empty trailer at the right, the light going
  R(VW-140,fy-46,70,22,'#5a3a2a');R(VW-130,fy-60,34,16,'#5a3a2a');R(VW-126,fy-57,26,10,'#2a3040');R(VW-70,fy-34,60,4,'#3a3a40');R(VW-70,fy-30,4,10,'#3a3a40');R(VW-20,fy-30,4,10,'#3a3a40');
  for(const x of[VW-124,VW-84])R(x,fy-26,12,12,'#1a1a1e');
  // mosquitoes
  for(let i=0;i<6;i++){const x=mid-60+Math.sin(now/300+i*2)*40+i*20,y=fy-90+Math.cos(now/240+i)*16;R(x,y,1,1,'#1a1a1e')}
  R(0,fy-4,VW,VH,'#6a6a62')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the ramp's concrete, grooved, running down toward the water behind him
  R(0,fy,VW,VH-fy,'#9a968a');for(let y=fy+4;y<VH;y+=5)R(0,y,VW,1,'#8a8678');
  // the cooler for a desk, its lid where the desk's edge would be
  R(mid-110,fy,220,12,'#e8e4d8');R(mid-110,fy,220,3,'#3a6aa8');R(mid-110,fy+12,220,4,'#c8c4b8');R(mid-100,fy+16,200,VH-fy-16,'#e8e4d8');R(mid-20,fy+4,40,4,'#c8c8c8');
  // a thermos, a can of bug spray, a folded county paper
  R(mid+54,fy-20,10,20,'#3a5a4a');R(mid+54,fy-22,10,3,'#c8c8d0');R(mid+30,fy-14,6,14,'#e8c84a');R(mid+30,fy-16,6,2,'#c8c8d0');
  R(mid-74,fy-5,30,6,'#f0ece0');R(mid-72,fy-4,12,1,'#5a5a5a');R(mid-72,fy-2,20,1,'#8a8a8a')}
};

return{paint,props,folk,portraits,fx,launch,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 1; spec 027): a tin pin-back button from the festival, a yellow sun with a
// small bright spot either side of it, gone a little sallow, on a scrap of ribbon.
registerKeepsake('lantern-05',{w:22,h:24,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,22,24,7,()=>{kShadow(20,20);
  R(6,16,4,8,'#3a6aa8');R(12,16,4,7,'#3a6aa8');R(6,23,1,1,'#2a4a7a');R(15,22,1,1,'#2a4a7a');   // the ribbon tails
  for(let j=0;j<18;j++){const w=Math.round(Math.sqrt(Math.max(0,81-(j-8.5)**2))*2);R(11-w/2,j,w,1,D);if(w>2)R(12-w/2,j,w-2,1,j<3?'#e8dca0':'#d8cc8a')}   // the tin disc
  R(8,6,6,6,'#c8a838');R(9,5,4,8,'#c8a838');R(7,7,8,4,'#c8a838');R(9,7,2,2,'#e8d878');   // the sun
  R(3,8,2,2,'#e8e0b0');R(17,8,2,2,'#e8e0b0');R(4,13,14,1,'#b8a868')});
 drawPin(x+11,y+1,'#c8a040')}});
