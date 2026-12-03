// Black Lantern · cases/lantern-04-art.js · LANTERN 04's art (spec 027 over spec 014, part A, Dec 3, 2026). Exposes window.L04A.
// SPOILERS: art for an agency case. Art for this case only (Bible, Art, Direction: one case, one set of art).
// Generic pieces come from the Shared Shelf (engine/shelf.js: street lights, snowbanks, cars, kitchens, counters, a bed,
// floors, walls, asphalt, gravel, concrete), painted with Black Lantern's palette. Everything else is drawn here: the
// town's buildings, the trailers, the rooms, the townsfolk on the map and in the dialog box, Big Hat's briefing place and
// the keepsake. Season 2's yellow creep goes on top from creep.js (window.BLC) at the strength the case picks (M.creep).
// High plains in March: thaw mud and dead brown grass, grey old snow in the ditches, a big pale windy sky, red brick
// and white trim; at night, a few street lights, the courthouse basement window, and wind.
//
//   L04A.paint(M)             the map's still layer -> {c, glows}; L04A.props(M) its standing pieces, sorted with people
//   L04A.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   L04A.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   L04A.fx(ctx, o)           after the light pass: blowing grit outdoors, then the yellow creep
//   L04A.restarea             Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
const L04_ACCENT={brick:'#9a4a36',trim:'#ece4d0',mud:'#6a5440',grass:'#8a7a50',snow:'#d8dce0',sky:'#b8c8d4',skyTop:'#8aa0b4',
 sage:'#7a8a6a',cream:'#e8e0c8',pallid:'#e6da8c',tarnished:'#b0962e',green:'#2e5a3a',gold:'#c8a040'};
window.L04A=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=L04_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'middle';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
const lit=(M,h)=>isNight(M)?CR.lamp(h,lvl(M)):h;
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
// 'm' thaw: dead grass, mud and old snow in patches; 'h' sagebrush flats; 'b' the dry reservoir's cracked mud
// smooth value noise (0..1) on an s-pixel grid, so patches have soft round edges instead of square blocks
const sm=t=>t*t*(3-2*t);
function vn(x,y,s,seed){const gx=Math.floor(x/s),gy=Math.floor(y/s),fx=sm(x/s-gx),fy=sm(y/s-gy);
 const a=hsh(gx,gy,seed),b=hsh(gx+1,gy,seed),c=hsh(gx,gy+1,seed),d=hsh(gx+1,gy+1,seed);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy}
function thaw(x,y){const n=vn(x,y,20,4101)*.75+vn(x,y,7,4103)*.25,m=hsh(x>>1,y>>1,4102);
 if(n>.74)return m<.6?A.snow:shade(A.snow,-.1);if(n>.7)return shade(A.snow,-.22);
 if(n<.3)return m<.3?shade(A.mud,.1):m<.7?A.mud:shade(A.mud,-.1);if(n<.33)return shade(A.mud,.18);
 return m<.18?shade(A.grass,.14):m<.5?A.grass:m<.8?shade(A.grass,-.08):'#6e6040'}
function sageFlat(x,y){const m=hsh(x>>1,y>>1,4112);if(vn(x,y,26,4113)*.8+vn(x,y,6,4114)*.2>.8)return m<.6?A.snow:shade(A.snow,-.1);
 const n=vn(x,y,6,4111);
 return n>.68?(m<.5?A.sage:shade(A.sage,-.12)):m<.4?'#a89a78':m<.8?'#9a8c6a':'#b4a684'}
// dry mud: jittered cells about 14 px across, a dark crack where two cells meet
function cracked(x,y){const C=14,gx=Math.floor(x/C),gy=Math.floor(y/C);let d1=1e9,d2=1e9,id=0;
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const cx=gx+i,cy=gy+j,px=(cx+.15+hsh(cx,cy,4122)*.7)*C,py=(cy+.15+hsh(cx,cy,4123)*.7)*C,d=Math.hypot(x-px,y-py);
  if(d<d1){d2=d1;d1=d;id=hsh(cx,cy,4124)}else if(d<d2)d2=d}
 if(d2-d1<1.2)return'#6a5a48';const n=hsh(x>>1,y>>1,4121),base=id<.33?'#b8a688':id<.66?'#ae9e80':'#c0b090';return n<.15?shade(base,-.06):base}
function marble(x,y){if(x%32===0||y%32===0)return'#a8a49a';const n=hsh(x>>2,y>>2,4131);return((x>>5)+(y>>5))%2?(n<.1?'#c8c4b8':'#dcd8cc'):(n<.1?'#7a6a5a':'#8a7a68')}
const GP={m:thaw,g:(x,y)=>hsh(x>>1,y>>1,4141)<.5?A.grass:shade(A.grass,-.1),a:(x,y)=>K.asphalt(x,y,T),',':(x,y)=>K.concrete(x,y,T),
 v:(x,y)=>K.gravel(x,y,T,'#a89c88'),h:sageFlat,b:cracked,r:(x,y)=>K.dirtRoad(x,y,T),n:(x,y)=>K.floor(x,y,T,'lino'),e:marble,
 c:(x,y)=>K.floor(x,y,T,'carpet'),w:(x,y)=>K.floor(x,y,T,'wood'),q:(x,y)=>K.concrete(x,y,T)};
const SOFT=new Set('mhgb'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+lvl(M)+(M.pieces.find(p=>p.changed)?'b':'');if(still[key])return still[key];
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.m)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // curbs where the sidewalk meets the street; Main Street's centre line, faded; mud tracked onto the asphalt
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#d0ccc0');F(g,tx*T,ty*T+T-1,T,1,'#3a3640')}
  if(a==='a'&&b===','){F(g,tx*T,ty*T+T-1,T,1,'#3a3640');F(g,tx*T,ty*T+T,T,1,'#d0ccc0')}}
 if(M.id==='town'){for(let x=0;x<M.w*T;x+=24)F(g,x,12*T+7,12,2,'#c8b050');for(let i=0;i<40;i++)F(g,hsh(i,1,4151)*W,11*T+hsh(i,2,4151)*3*T,6,2,'rgba(90,70,50,.45)')}
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(30,24,30,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','basin','embank','courtlines','wirefence','cattleguard','ramp']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,20,24,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,20,24,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect;K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(y+(h-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(x+(w-tw)/2),top+i*lh,ink,k)})}
const textC=(g,t,cx,y,col,k=1)=>K.signText(g,t,Math.round(cx-K.signWidth(t,k)/2),y,col,k);
// brick wall: running bond
function brick(g,x0,x1,y0,y1,col){F(g,x0,y0,x1-x0,y1-y0,shade(col,-.4));for(let y=y0;y<y1;y+=4){const r=((y-y0)/4)|0;for(let x=x0-(r%2)*4;x<x1;x+=8){const a=Math.max(x,x0),b=Math.min(x+7,x1);if(b>a)F(g,a,y,b-a,3,[col,shade(col,-.08),shade(col,.06)][(hsh(x,y,4161)*3)|0])}}}
// a window: frame, glass (lit at night if on), sash bar
function win(g,x,y,w,h,M,on,glows,o={}){const N=isNight(M);F(g,x-1,y-1,w+2,h+2,o.frame||A.trim);
 F(g,x,y,w,h,N?(on?CR.lamp('#f0d890',lvl(M)):'#141822'):'#7a96aa');if(!N){F(g,x,y,w,2,'#a8c0d0');F(g,x+1,y+2,2,h-3,'#9ab4c6')}
 F(g,x,y+Math.round(h/2),w,1,o.frame||A.trim);if(N&&on)glows.push([x+w/2,y+h/2,T*1.2,.4])}
// a door on a facade
function fdoor(g,x,fb,w,h,col,M,glows,on){F(g,x-1,fb-h-1,w+2,h+1,A.trim);F(g,x,fb-h,w,h,col);F(g,x+2,fb-h+3,w-4,h*.4,isNight(M)?(on?CR.lamp('#f0d890',lvl(M)):'#141822'):'#7a96aa');F(g,x+w-4,fb-h*.45,2,2,'#c8b070');if(isNight(M)&&on)glows.push([x+w/2,fb-h/2,T,.35])}
const STILL={
 // ---- the big sky, a snow-streaked ridge, the plains ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M),gr=g.createLinearGradient(0,0,0,fb);
  gr.addColorStop(0,N?'#0a0c1a':A.skyTop);gr.addColorStop(1,N?'#1a1c2a':A.sky);g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fb);
  if(N)for(let i=0;i<(x1-x0)/6;i++)F(g,x0+hsh(i,1,4171)*(x1-x0),hsh(i,2,4171)*fb*.6,1,1,hsh(i,3,4171)<.2?'#e6da8c':'#c8ccd8');
  else for(let i=0;i<6;i++){const y=6+hsh(i,1,4172)*fb*.4,x=x0+hsh(i,2,4172)*(x1-x0);F(g,x,y,60+hsh(i,3,4172)*80,2,'rgba(240,244,248,.55)');F(g,x+20,y+2,40,1,'rgba(240,244,248,.35)')}  // wind-torn cloud
  // the far ridge with snow on its shoulders, then the flat
  for(let x=x0;x<x1;x++){const h=10+Math.sin(x/37+p.w)*4+Math.sin(x/11)*2+hsh(x>>3,1,4173)*2,top=fb-h-6;F(g,x,top,1,h,N?'#161826':'#7a8494');if(Math.sin(x/37+p.w)>.3&&!N)F(g,x,top,1,2,'#e8ecf0')}
  F(g,x0,fb-6,x1-x0,6,N?'#141418':'#8a7a5a');for(let x=x0;x<x1;x+=7)F(g,x,fb-6,3,1,N?'#202024':'#a89a70');
  if(!p.far)for(let x=x0+40;x<x1;x+=130){F(g,x,fb-22,1,18,N?'#0e0e14':'#4a4440');F(g,x-5,fb-21,11,1,N?'#0e0e14':'#4a4440')}},  // power poles
 // ---- the courthouse: red brick, two floors, a white portico and cupola, the basement windows at the foot ----
 courthouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+14,mid=x0+7.5*T;
  // the cupola over the roof, reaching into the sky
  F(g,mid-12,y0-26,24,20,A.trim);F(g,mid-14,y0-8,28,4,shade(A.trim,-.2));F(g,mid-8,y0-22,5,10,N?'#141822':'#5a7088');F(g,mid+3,y0-22,5,10,N?'#141822':'#5a7088');
  F(g,mid-10,y0-32,20,6,'#6a7a6a');F(g,mid-1,y0-44,2,12,'#3a3a40');F(g,mid-5,y0-41,10,1,'#3a3a40');
  F(g,x0+2,top-6,x1-x0-4,8,'#5a4a44');F(g,x0,top,x1-x0,4,A.trim);brick(g,x0+2,x1-2,top+4,fb,A.brick);
  textC(g,'SAGE COUNTY COURTHOUSE',mid,top-5,A.trim);
  for(let i=0;i<6;i++){const wx=x0+10+i*(i<3?34:34)+(i>=3?48:0);win(g,wx,top+12,12,16,M,N&&i===1,glows);win(g,wx,top+44,12,16,M,false,glows)}
  // the basement windows at the foot: dispatch's is lit all night
  for(let i=0;i<4;i++){const wx=x0+18+i*58;F(g,wx,fb-10,16,6,'#2a2a30');F(g,wx+1,fb-9,14,4,N&&i===3?CR.lamp('#e8f0d0',lvl(M)):'#3a4450');if(N&&i===3)glows.push([wx+8,fb-6,T*1.4,.45])}
  // the portico: four white columns, a pediment, steps
  F(g,mid-34,top+2,68,6,A.trim);for(let i=0;i<4;i++)F(g,mid-30+i*18,top+8,6,fb-top-14,'#f4f0e4');for(let i=0;i<4;i++)F(g,mid-30+i*18+4,top+8,2,fb-top-14,'#d8d0c0');
  fdoor(g,mid-8,fb-6,16,26,'#5a3a28',M,glows,false);for(let i=0;i<3;i++)F(g,mid-26+i*2,fb-6+i*2,52-i*4,2,shade('#c8c4b8',-i*.08));
  CR.sign(g,'chalk',mid-22,fb-4,{shape:1,col:'#d8cc8a'});
  shadowBelow(g,x0,x1,fb)},
 // ---- the Bluebird Café: a brick storefront, a blue sign, a pie in the window, a pay phone on the wall ----
 cafe(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),on=N&&M.ph===1,top=y0+20;
  K.storefront(g,x0+2,x1-2,top,fb,T,{col:'#a8886a',door:x0+3.5*T+2});
  signOn(g,[x0+10,top+8,x1-x0-20,13],['BLUEBIRD','CAFE'],'#3a6aa8','#f4f0e6');
  F(g,x0+12,fb-34,26,20,on||!N?lit(M,'#f0e0b0'):'#141822');F(g,x0+20,fb-20,10,4,'#c88a4a');if(on)glows.push([x0+25,fb-24,T*1.3,.45]);
  // the pay phone on the right of the door
  const px=x0+6*T+2;F(g,px,fb-28,10,18,'#8a8a90');F(g,px+2,fb-26,6,5,'#2a2a30');F(g,px+1,fb-19,8,6,'#5a5a60');F(g,px+3,fb-18,1,8,'#1a1a20');
  shadowBelow(g,x0,x1,fb)},
 // ---- the Antler: a bar with a neon sign and a playbill in the window ----
 bar(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+28;
  K.storefront(g,x0+2,x1-2,top,fb,T,{col:'#6a5a50',door:x0+2*T+2});
  const neon=N&&M.ph===1?'#ff6a5a':N?'#5a2a2a':'#a87a70';textC(g,'ANTLER',(x0+x1)/2,top+9,neon);if(N&&M.ph===1)glows.push([(x0+x1)/2,top+10,T*1.6,.4]);
  F(g,x1-30,fb-30,20,16,N?'#141420':'#5a6a7a');CR.sign(g,'playbill',x1-24,fb-28,{w:8,h:11,glass:true});shadowBelow(g,x0,x1,fb)},
 // ---- the grain co-op: a concrete elevator, tall, with its head house, and the scale office at its foot ----
 coop(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),c=N?'#5a5a60':'#c8c4b8',cd=shade(c,-.2);
  for(let i=0;i<4;i++){const sx=x0+30+i*36;F(g,sx,y0-30,34,fb-y0+10,i%2?c:shade(c,.05));F(g,sx+28,y0-30,6,fb-y0+10,cd);for(let y=y0-26;y<fb-20;y+=10)F(g,sx,y,34,1,cd)}
  F(g,x0+58,y0-44,90,16,c);F(g,x0+58,y0-44,90,2,shade(c,.2));F(g,x0+70,y0-40,6,6,N?CR.lamp('#f0e0a0',lvl(M)):'#3a4450');if(N)glows.push([x0+73,y0-37,T*2,.35]);
  textC(g,'SAGE CO-OP',x0+102,y0-40,N?'#8a2a2a':'#a83a2e');
  // the scale office: a little frame shed with a door and a window
  const ox=x0+3*T;F(g,ox,fb-34,56,34,'#c8b898');F(g,ox-2,fb-38,60,5,'#6a5a4a');fdoor(g,ox+16,fb,14,24,'#5a6a7a',M,glows,false);win(g,ox+38,fb-28,12,10,M,false,glows);
  F(g,ox+60,fb-8,60,8,'#8a8478');for(let x=ox+62;x<ox+118;x+=10)F(g,x,fb-8,1,8,'#5a5650');  // the truck scale
  shadowBelow(g,x0,x1,fb)},
 // ---- the high school: long, low, tan brick, PRONGHORNS over the doors ----
 school(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),top=y0+30;
  F(g,x0,top-4,x1-x0,6,'#5a5048');brick(g,x0+2,x1-2,top+2,fb,'#b89a70');
  for(let i=0;i<8;i++){const wx=x0+10+i*28;if(i===1||Math.abs(wx-(x0+8*T))<20)continue;win(g,wx,top+14,18,14,M,false,glows,{frame:'#e8e0d0'})}
  signOn(g,[x0+20,top-2,x1-x0-40,10],'ANTLER FLATS HIGH SCHOOL','#2e5a3a','#e8d890');
  // the doors, propped open at night with a cinder block
  const dx=x0+8*T;F(g,dx-14,fb-28,28,28,'#3a3a44');F(g,dx-12,fb-26,11,24,N?'#0c0c12':'#7a96aa');F(g,dx+1,fb-26,11,24,N?'#0c0c12':'#7a96aa');
  if(N){F(g,dx-14,fb-28,12,28,'#1a1a20');F(g,dx-12,fb-5,6,4,'#8a8a88');glows.push([dx,fb-10,T*1.1,.3])}
  // the pronghorn on the wall, painted by a long-ago art class
  const hx=x0+40,hy=top+12;F(g,hx,hy,16,10,'#c8904a');F(g,hx+2,hy+10,12,4,'#f4ecd8');F(g,hx+3,hy-8,2,8,'#2a2020');F(g,hx+11,hy-8,2,8,'#2a2020');F(g,hx+1,hy-9,3,2,'#2a2020');F(g,hx+12,hy-9,3,2,'#2a2020');F(g,hx+4,hy+3,2,2,'#1a1414');F(g,hx+10,hy+3,2,2,'#1a1414');
  shadowBelow(g,x0,x1,fb)},
 // ---- a single-wide trailer, end on; Camilla's has geraniums in coffee cans and a mat ----
 trailer(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),body=['#e8e4d8','#d8d0bc','#e4dcc8','#c8d0d0'][p.v|0],top=y0+18;
  F(g,x0+2,top,x1-x0-4,fb-top-6,body);F(g,x0+2,top,x1-x0-4,3,shade(body,.12));F(g,x0+2,top+14,x1-x0-4,4,['#3a6a8a','#8a3a2e','#4a6a3a','#6a5a3a'][p.v|0]);
  F(g,x0,top-3,x1-x0,4,'#8a8a8a');for(let x=x0+2;x<x1-2;x+=4)F(g,x,fb-6,1,6,'#a89a84');F(g,x0+2,fb-6,x1-x0-4,1,'#6a5a48');  // skirting
  win(g,x0+8,top+22,14,10,M,N&&(p.own||p.v===0),glows,{frame:'#c8c4b8'});win(g,x1-22,top+22,14,10,M,N&&p.v===3,glows,{frame:'#c8c4b8'});
  const dx=x0+2*T+1;fdoor(g,dx,fb-6,14,26,shade(body,-.15),M,glows,N&&p.own);for(let i=0;i<2;i++)F(g,dx-2,fb-6+i*3,18,3,shade('#8a8478',-i*.1));
  F(g,x1-14,top-12,8,8,'#c8c8c8');F(g,x1-11,top-4,2,4,'#8a8a8a');   // the dish
  if(p.own){for(const cx of[dx-10,dx+18]){F(g,cx,fb-12,6,7,'#a83a2e');F(g,cx+1,fb-16,4,4,'#4a6a3a');F(g,cx+2,fb-17,2,2,'#c83a4a')}F(g,dx,fb,14,3,'#5a4a3a');K.signText(g,'ROSS',dx+1,fb,'#c8b898')}
  else for(let i=0;i<3;i++)F(g,x0+8+i*3,top+3,1,6+i,'#c8c8d0');   // a wind chime
  shadowBelow(g,x0,x1,fb)},
 // ---- the trailer court's sign, a yellow ribbon on its post (the creep) ----
 courtsign(g,p){const x=p.x*T+8,fb=(p.y+1)*T;F(g,x,fb-24,2,24,'#6a5a48');signOn(g,[x-20,fb-26,42,14],['SAGEBRUSH','TRAILER CT'],'#e8e0c8','#5a3a24');CR.sign(g,'ribbon',x+2,fb-10)},
 // ---- barbed wire on cedar posts, a tumbleweed caught here and there ----
 fence(g,p,M){const x0=p.x*T,x1=(p.x+p.w)*T,fb=(p.y+1)*T-4;for(let x=x0+4;x<x1;x+=24){F(g,x,fb-14,3,14,'#6a5440');if(hsh(x,1,4181)<.3){g.strokeStyle='#a8906a';g.beginPath();g.arc(x+8,fb-5,5,0,6.283);g.stroke();g.beginPath();g.arc(x+8,fb-5,3,0,6.283);g.stroke()}}
  for(const y of[fb-12,fb-7])F(g,x0,y,x1-x0,1,isNight(M)?'#4a4a50':'#8a8a90')},
 wirefence(g,p,M){STILL.fence(g,p,M)},
 // ---- the reservoir road: the embankment, the boat ramp, the dry basin, the cattle guard ----
 embank(g,p){const{x0,x1,y0}=pbox(p);for(let x=x0;x<x1;x+=4)for(let y=y0;y<y0+T;y+=4)F(g,x,y,4,4,hsh(x,y,4191)<.5?'#8a8478':'#6a6458');F(g,x0,y0,x1-x0,2,'#a89a7a')},
 ramp(g,p){const{x0,x1,y0,fb}=pbox(p);F(g,x0,y0,x1-x0,fb-y0,'#c8c4b8');for(let y=y0;y<fb;y+=4)F(g,x0,y,x1-x0,1,'#a8a49a');F(g,x0,fb-6,x1-x0,6,'rgba(106,90,72,.5)')},
 basin(g,p,M){const{x0,x1,y0}=pbox(p);F(g,x0,y0,x1-x0,3,'rgba(80,64,48,.5)');for(let i=0;i<4;i++)F(g,x0,y0+10+i*22,x1-x0,1,'rgba(240,236,228,.25)');  // old waterlines
  F(g,x0,(p.y+7)*T,x1-x0,2*T,isNight(M)?'#1a1a1c':'#8a7a62')},
 cattleguard(g,p){const x=p.x*T,y0=p.y*T,y1=(p.y+p.h)*T;F(g,x-4,y0,T+8,y1-y0,'#2a2420');for(let y=y0+2;y<y1;y+=4)F(g,x-4,y,T+8,2,'#8a8a90')},
 lakesign(g,p){const x=p.x*T+8,fb=(p.y+1)*T;F(g,x,fb-22,2,22,'#5a4a3a');signOn(g,[x-24,fb-26,50,13],['SAGE RES','BOAT LAUNCH'],'#4a6a8a','#f0ece0');for(const[a,b]of[[x-6,fb-20],[x+7,fb-18]])F(g,a,b,2,2,'#1a1414')},
 // ---- rooms ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=WALL[M.id]||['#e4dcc8','#c8bca4'];
  K.innerWall(g,T,W-T,0,3*T,kind[2]||'plain',kind[0],T);
  if(kind[1]){F(g,T,2.6*T,W-2*T,.4*T,kind[1]);F(g,T,2.6*T,W-2*T,1,shade(kind[1],.25))}
  F(g,0,0,T,H,'#241c22');F(g,T-2,0,2,H-T,'#3a2e34');F(g,W-T,0,T,H,'#241c22');F(g,W-T,0,2,H-T,'#3a2e34');F(g,0,H-T,W,T,'#241c22');F(g,T,H-T,W-2*T,2,'#3a2e34');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);if(y===M.h-1){const c='#7a6a58';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 // ---- wall pieces ----
 menuboard(g,p){const x=p.x*T+4,y=.4*T,w=p.w*T-8;F(g,x,y,w,1.6*T,'#2a2420');F(g,x+2,y+2,w-4,1.6*T-4,'#1a2a22');['CHKN FRD STK','EGGS ANY WAY','PIE','COFFEE 1.00'].forEach((t,i)=>K.signText(g,t,x+5,y+4+i*6,'#e8e4d0'))},
 passthru(g,p){const x=p.x*T+4,y=.8*T,w=p.w*T-8;F(g,x-2,y-2,w+4,1.2*T+4,'#c8b898');F(g,x,y,w,1.2*T,'#3a2e28');F(g,x+4,y+8,10,4,'#e8e4d8');F(g,x+18,y+6,8,6,'#c8904a');F(g,x,y+1.2*T-3,w,3,'#e8e0d0')},
 wallphone(g,p){const x=p.x*T+4,y=1*T;F(g,x,y,8,14,'#e8dcc0');F(g,x+1,y+1,6,4,'#c8b898');for(let i=0;i<12;i++)F(g,x+3+Math.sin(i)*2,y+14+i*2,1,2,'#3a3a40')},
 bulletin(g,p){const x=p.x*T+3,y=.5*T,w=p.w*T-6;F(g,x,y,w,1.6*T,'#5a3a24');F(g,x+2,y+2,w-4,1.6*T-4,'#b8905a');[[3,4,'#f0ece0'],[12,3,'#e8d890'],[4,14,'#f4c8c8'],[14,15,'#f0ece0']].forEach(([a,b,c])=>F(g,x+a,y+b,8,9,c))},
 // the four county portraits: state 'a' four founders, state 'b' the faces moved one frame along and a young woman last
 portraits(g,p,M){const x0=p.x*T+6;const faces=p.changed?[1,2,3,4]:[0,1,2,3];
  faces.forEach((f,i)=>{const x=x0+i*42,y=.35*T;F(g,x,y,30,36,'#8a6a2a');F(g,x+2,y+2,26,32,'#c8a040');F(g,x+4,y+4,22,28,'#3a2e28');
   const s=f===4?'#e8c4a8':'#d8b090';F(g,x+8,y+20,14,12,f===4?'#3a4a6a':'#2a2420');F(g,x+10,y+9,10,12,s);
   if(f===4){F(g,x+9,y+6,12,5,'#3a2418');F(g,x+8,y+9,3,8,'#3a2418');F(g,x+19,y+9,3,8,'#3a2418');F(g,x+12,y+20,6,3,'#f0ece0')}  // a 1950s collar
   else{F(g,x+9,y+6,12,4,['#5a5a5a','#8a8a88','#3a2a20','#c8c8c4'][f]);F(g,x+10,y+16,10,6,['#5a5a5a','#8a8a88','#3a2a20','#c8c8c4'][f])}   // beards
   F(g,x+12,y+12,2,1,'#1a1414');F(g,x+16,y+12,2,1,'#1a1414');F(g,x+8,y+34,14,2,'#c8a040')})},
 stairsdown(g,p){const x0=p.x*T,x1=(p.x+p.w)*T;F(g,x0,.3*T,x1-x0,2.7*T,'#2a2228');for(let i=0;i<5;i++){const y=.6*T+i*8;F(g,x0+3+i,y,x1-x0-6-i*2,6,shade('#8a7a68',-i*.12))}F(g,x0,0,2,3*T,'#c8a040');F(g,x1-2,0,2,3*T,'#c8a040');
  signOn(g,[x0+4,.1*T,x1-x0-8,8],'911','#f0ece0','#8a2a2a')},
 countymap(g,p){const x=p.x*T+4,y=.4*T,w=p.w*T-8;F(g,x,y,w,1.8*T,'#f0ece0');for(let i=0;i<5;i++)F(g,x+4+i*8,y+4,1,1.8*T-8,'#c8c0b0');F(g,x+6,y+10,w-14,12,'#d8d0a8');for(let i=0;i<7;i++)F(g,x+4+hsh(i,1,4201)*(w-8),y+4+hsh(i,2,4201)*20,2,2,i%3?'#c83a2e':'#3a6aa8')},
 wallclock(g,p){const cx=p.x*T+8,cy=1*T;g.fillStyle='#f4f0e6';g.beginPath();g.arc(cx,cy,6,0,6.283);g.fill();g.strokeStyle='#2a2a30';g.stroke();F(g,cx,cy-4,1,4,'#2a2a30');F(g,cx,cy,3,1,'#2a2a30')},
 steeldoor(g,p,M){const x=p.x*T,y=.5*T,h=2.5*T;F(g,x-2,y-2,T+4,h+2,'#4a4a50');F(g,x,y,T,h,'#7a7e84');F(g,x+2,y+3,T-4,h-6,'#8a8e94');F(g,x+T-4,y+h*.5,3,4,'#3a3a40');
  if(p.ajar){F(g,x+T-3,y,3,h,'#08060c');F(g,x,3*T-2,T,2,CR.lamp('#fff2c0','late'))}signOn(g,[x-10,y+4,T+20,13],['SWITCH','NO ENTRY'],'#f0e04a','#2a2020')},  // the gap first, so the sign stays readable over it
 switchboard(g,p,M,glows){const x0=p.x*T+2,x1=(p.x+p.w)*T-2,y=.2*T,h=2.8*T;F(g,x0,y,x1-x0,h,'#3a2a20');F(g,x0+2,y+2,x1-x0-4,h*.6,'#1a1410');
  for(let r=0;r<5;r++)for(let x=x0+6;x<x1-6;x+=6){const on=hsh(x,r,4211)<.85;F(g,x,y+6+r*6,2,2,on?CR.lamp('#f0e080','late'):'#3a3028')}
  F(g,x0+2,y+h*.62,x1-x0-4,h*.38,'#5a4030');for(let i=0;i<18;i++){const x=x0+8+hsh(i,1,4212)*(x1-x0-16);g.strokeStyle=['#2a2a2a','#5a2a2a','#2a2a4a'][i%3];g.beginPath();g.moveTo(x,y+h*.66);g.quadraticCurveTo(x+(hsh(i,2,4212)-.5)*40,y+h+12,x+(hsh(i,3,4212)-.5)*60,y+h*.66);g.stroke()}
  F(g,x0+5*T-8,y+h*.65,14,8,'#e8e0c8');F(g,x0+5*T-6,y+h*.65+2,10,1,'#8a7a6a');F(g,x0+5*T-6,y+h*.65+4,6,1,'#b0962e');   // something taped inside
  glows.push([(x0+x1)/2,y+h*.3,T*4,.35])},
 raghook(g,p){const x=p.x*T+10,y=.6*T;F(g,x,y,4,3,'#5a5a60');CR.sign(g,'rag',x-1,y+3,{col:'#c8a838'});F(g,x+1,y+8,6,10,'#c8a838');F(g,x+2,y+18,3,6,'#b0962e');F(g,x+5,y+16,2,5,'#a88a28')},
 bleachers(g,p,M){const x0=p.x*T+2,x1=(p.x+p.w)*T-2;for(let i=0;i<5;i++){const y=.3*T+i*8;F(g,x0,y,x1-x0,6,shade('#a88a5a',-i*.05));F(g,x0,y+6,x1-x0,2,'#5a4a3a')}
  textC(g,'GO PRONGHORNS',(x0+x1)/2,.3*T+1,'#2e5a3a');
  // the pennants along the top of the wall, felt, green and gold
  for(let x=x0+6;x<x1-10;x+=22){g.fillStyle=hsh(x,1,4221)<.5?A.green:'#a88a30';g.beginPath();g.moveTo(x,2);g.lineTo(x+16,5);g.lineTo(x,8);g.fill()}},
 scoreboard(g,p,M,glows){const x=p.x*T+4,y=.3*T,w=p.w*T-8;F(g,x,y,w,1.8*T,'#1a1a1e');K.signText(g,'HOME',x+3,y+3,'#e8e4d8');K.signText(g,'GUEST',x+w-22,y+3,'#e8e4d8');
  const c=isNight(M)?'#5a2a20':'#e84a3a';K.signText(g,'0',x+8,y+12,c,2);K.signText(g,'0',x+w-14,y+12,c,2);K.signText(g,'2:00',x+w/2-8,y+22,c)},
 stage(g,p,M){const{x0,x1,fb}=pbox(p);F(g,x0,0,x1-x0,fb,'#5a1a22');for(let x=x0;x<x1;x+=6)F(g,x,0,2,fb-14,'#4a121a');F(g,x0,fb-14,x1-x0,14,'#8a6a44');F(g,x0,fb-14,x1-x0,2,'#a8885a');F(g,x0,fb-4,x1-x0,4,'#3a2a1a')},
 courtlines(g,p,M){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,y0=p.y*T+4,y1=(p.y+p.h)*T-4,c='rgba(240,236,228,.6)';
  g.strokeStyle=c;g.strokeRect(x0+.5,y0+.5,x1-x0,y1-y0);F(g,(x0+x1)/2,y0,1,y1-y0,c);g.beginPath();g.arc((x0+x1)/2,(y0+y1)/2,18,0,6.283);g.stroke();
  F(g,(x0+x1)/2-8,(y0+y1)/2-6,16,12,'rgba(46,90,58,.5)')},
 twin(g,p,M){const x=p.x*T+6,y=.6*T,w=p.w*T-12,h=1.3*T;F(g,x-2,y-2,w+4,h+4,'#e8e4d8');F(g,x,y,w,h,isNight(M)?'#0c0e16':'#a8b8c4');if(!isNight(M)){F(g,x,y+h-6,w,6,'#9a8c6a');F(g,x+4,y+h-9,3,4,A.sage)}F(g,x+w/2,y,1,h,'#e8e4d8')},
 stools(g,p){for(let i=0;i<p.w;i+=2){const x=p.x*T+i*T+8,y=p.y*T+4;F(g,x-4,y,9,4,'#c83a3a');F(g,x-4,y,9,1,'#e86a5a');F(g,x,y+4,1,8,'#a8a8b0')}}
};
// each room's walls: [color, base board, kind]
const WALL={cafe:['#e8d8b8','#8a5a3a'],courthouse:['#e4dcc8','#6a4a32','panel'],dispatch:['#c8ccc4','#6a6e70'],switchboard:['#6a6458','#3a3430'],
 gym:['#d8d0b8','#2e5a3a'],trailer:['#c8b898','#8a6a4a','panel']};
const DECOR={
 // a calendar from the feed store in the café; the switchboard room's one bare bulb; the gym's lights
 cafe(g){const x=11*T,y=.6*T;F(g,x,y,18,22,'#f4f0e6');F(g,x+2,y+2,14,8,'#5a8a3a');for(let j=0;j<3;j++)F(g,x+2,y+13+j*3,14,1,'#a8a49a')},
 switchboard(g,M,glows){F(g,7*T,0,1,.8*T,'#2a2a2a');F(g,7*T-2,.8*T,5,5,CR.lamp('#fff4c8','late'));glows.push([7*T,1*T,T*3,.5])},
 gym(g,M,glows){if(!isNight(M))return;for(const x of[5,10,15])glows.push([x*T,6*T,T*2.6,.35])},
 dispatch(g,M,glows){glows.push([8*T,3*T,T*3,.45])}
};

// ================= STANDING PIECES =================
const SPEC={
 lamp:()=>K.LAMP,snowbank:w=>K.snowbank(w),dumpster:()=>K.dumpster(false,'#3a5a4a'),
 kstove:()=>K.kitchen('stove'),ksink:()=>K.kitchen('sink'),tfridge:()=>K.kitchen('fridge'),tbed:()=>K.BED,
 counter:()=>K.counter(8),clerkcounter:()=>({size:[192,56,0,0],anchor:[96,54],lights:[],draw({R}){R(2,14,188,10,'#a87a4a',{sh:8});R(2,14,188,2,'#c89a62');R(4,24,184,30,'#7a5434');
  for(let i=0;i<6;i++)R(10+i*30,28,24,22,'#6a4a2e');for(const[x,n]of[[22,4],[70,6],[132,3]])for(let i=0;i<n;i++)R(x+(i%2),12-i*2,22,2,i%2?'#e8e4d8':'#f4f0e6');
  R(104,4,24,10,'#2a4a8a');R(105,5,22,8,'#f0ece0');R(160,8,10,4,'#c8a040');R(163,6,4,2,'#e8c860');R(164,4,2,2,'#2a2a30')}}),milemarker:()=>K.mileMarker(7),
 flagpole:()=>({size:[24,110,0,0],anchor:[4,108],lights:[],draw({R}){R(2,2,3,106,'#d8d8dc');R(5,4,18,4,'#3a4a8a');R(5,8,18,4,'#f4f0e6');R(5,12,18,4,'#a83a2e');R(5,4,7,6,'#3a4a8a')}}),
 propane:()=>({size:[64,34,0,0],anchor:[32,32],lights:[],draw({R,E}){E(10,14,8,12,'#e8e4d8');E(54,14,8,12,'#d8d4c8');R(10,2,44,24,'#e8e4d8',{sh:6});R(28,0,8,4,'#8a8a90');R(14,26,4,6,'#6a6a70');R(46,26,4,6,'#6a6a70');R(26,10,2,2,'#2a2a30');R(36,10,2,2,'#2a2a30');R(27,15,10,1,'#2a2a30')}}),
 clothesline:()=>({size:[128,60,0,0],anchor:[64,58],lights:[],draw({R}){R(4,6,3,52,'#8a8a90');R(120,6,3,52,'#8a8a90');R(4,8,119,1,'#c8c8d0');
  R(14,9,26,22,'#e8e4f0',{sh:4});R(46,9,30,18,'#c8d8e8',{sh:4});R(84,9,8,10,'#c8a838');R(85,19,4,6,'#c8a838');R(98,9,16,14,'#f0c8c8',{sh:3})}}),
 cottonwood:()=>({size:[64,120,0,0],anchor:[30,118],lights:[],draw({R}){R(26,40,8,78,'#5a4a3e',{sh:3});
  for(const[x,y,w,dx]of[[30,44,2,20],[30,30,2,26],[30,58,2,-22],[30,20,2,8],[30,70,2,18]]){const n=Math.abs(dx);for(let i=0;i<n;i++)R(x+Math.sign(dx)*i,y-i*.6,w,2,'#6a5a4c')}
  R(46,14,10,1,'#6a5a4c');R(8,22,10,1,'#6a5a4c');R(50,6,6,1,'#6a5a4c');R(20,8,8,1,'#6a5a4c')}}),
 piecase:()=>({size:[30,52,0,0],anchor:[15,50],lights:[[15,20,1,.3]],draw({R,E}){R(2,26,26,24,'#8a6a4a',{sh:4});R(2,6,26,20,'rgba(220,232,240,.55)');R(2,4,26,2,'#c8c8d0');E(15,14,9,3,'#d89a5a');E(15,22,9,3,'#f0e0b0')}}),
 booth:()=>({size:[128,60,0,0],anchor:[64,58],lights:[],draw({R}){R(2,0,124,14,'#b83a3a',{sh:6});R(2,40,124,16,'#b83a3a',{sh:6});R(12,16,104,22,'#e8e0d0');R(12,16,104,3,'#f4f0e6');R(60,38,8,18,'#8a8a90');R(40,18,10,6,'#f4f0e6');R(80,18,8,8,'#6a3a2a')}}),
 copier:()=>({size:[32,52,0,0],anchor:[16,50],lights:[[24,12,.8,.3]],draw({R}){R(2,10,28,40,'#d8d4c8',{sh:6});R(2,6,28,6,'#a8a49a');R(4,22,24,4,'#8a8478');R(22,12,4,2,'#4ae84a');R(6,1,18,6,'#f4f4f0')}}),
 hallbench:()=>({size:[128,34,0,0],anchor:[64,32],lights:[],draw({R}){R(2,0,124,10,'#6a4a32',{sh:8});R(2,12,124,8,'#8a6a44',{sh:8});R(6,20,6,12,'#5a3a24');R(116,20,6,12,'#5a3a24');R(62,20,6,12,'#5a3a24')}}),
 flagstand:()=>({size:[30,100,0,0],anchor:[12,98],lights:[],draw({R}){R(10,4,3,90,'#c8a040');R(13,8,16,24,'#2a3a8a');R(17,14,8,8,'#f4f0e6');R(6,92,12,6,'#5a4a3a')}}),
 // the dispatch console: a long desk, two screens, a radio stack, the 911 phone with its red light
 console:()=>({size:[256,60,0,0],anchor:[128,58],lights:[[60,10,1.6,.4],[150,10,1.6,.4]],draw({R}){R(2,30,252,12,'#8a8a84',{sh:10});R(4,42,248,16,'#5a5e60');
  for(const x of[40,130]){R(x,0,44,30,'#2a2a30');R(x+3,3,38,22,'#1a3a4a');for(let i=0;i<5;i++)R(x+6,6+i*4,20+(i*7)%14,1,'#6ae8a8')}
  R(186,4,46,26,'#3a3a40');for(let i=0;i<4;i++){R(190,8+i*5,30,3,'#2a2a30');R(222,8+i*5,4,3,i===0?'#e84a3a':'#4ae84a')}R(10,22,22,8,'#2a2a30');R(14,18,14,4,'#3a3a40');R(28,22,3,3,'#e8302a')}}),
 logtable:()=>({size:[64,44,0,0],anchor:[32,42],lights:[],draw({R}){R(2,10,60,8,'#8a7a68',{sh:6});R(6,18,4,24,'#5a4a3a');R(54,18,4,24,'#5a4a3a');R(12,2,24,10,'#2a4a8a');R(13,3,22,8,'#f0ece0');R(40,4,14,6,'#f0ece0')}}),
 coffeepot:()=>({size:[30,60,0,0],anchor:[15,58],lights:[[14,16,.6,.4]],draw({R}){R(2,24,26,34,'#7a7e84',{sh:5});R(6,4,18,20,'#2a2a30');R(8,12,12,10,'rgba(200,220,230,.4)');R(9,17,10,5,'#4a2a1a');R(20,6,3,2,'#e8302a')}}),
 cords:v=>({size:[64,v===2?34:62,0,0],anchor:[32,v===2?32:60],lights:[],draw({R,E}){const h=v===2?32:58;E(32,h-14,28,14,'#2a2a2a');E(30,h-18,22,10,'#3a3a3a');
  for(let i=0;i<10;i++){const y=h-28+i*2.4;R(6+(i%3)*4,y,52-(i%3)*8,1,['#1a1a1a','#4a2a2a','#2a2a3a'][i%3])}E(32,h-24,16,6,'#2a2a2a');R(20,h-30,24,1,'#5a2a2a')}}),
 hoop:()=>({size:[36,110,0,0],anchor:[18,108],lights:[],draw({R}){R(16,30,4,78,'#5a5a60');R(2,0,32,24,'#f0ece0',{sh:4});R(10,8,16,10,'#e84a3a');R(12,10,12,6,'#f0ece0');R(8,24,20,3,'#e8602a');for(let i=0;i<4;i++)R(10+i*5,27,1,8,'#e8e4d8')}}),
 scantable:()=>({size:[64,48,0,0],anchor:[32,46],lights:[[42,10,.8,.35]],draw({R}){R(2,14,60,8,'#c8a878',{sh:6});R(6,22,4,24,'#8a6a48');R(54,22,4,24,'#8a6a48');R(30,2,26,14,'#2a2a30');R(33,5,16,5,'#4ae84a');R(52,4,2,10,'#8a8a90');R(8,8,16,8,'#f0ece0');R(9,9,14,1,'#b0962e')}}),
 couch:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){const c='#8a6a4a';R(2,2,92,18,c,{sh:8});R(2,18,92,12,shade(c,.12));R(0,10,8,24,shade(c,-.1));R(88,10,8,24,shade(c,-.1));for(let i=0;i<10;i++)R(20+i*6,4,4,14,i%2?'#c8a040':'#a83a2e')}}),
 sagebush:()=>({size:[36,24,0,0],anchor:[18,22],lights:[],draw({E}){E(18,14,16,8,'#6a7a5a');E(12,10,8,6,'#8a9a7a');E(24,11,9,6,'#7a8a6a');E(18,8,6,4,'#9aaa8a')}}),
 buoy:()=>({size:[40,22,0,0],anchor:[20,20],lights:[],draw({R,E}){E(20,12,18,7,'#e8e4d8');R(6,8,28,4,'#e8602a');R(14,12,12,2,'#2a2a30')}})
};
const PROPK=new Set(['lamp','snowbank','dumpster','kstove','ksink','tfridge','tbed','counter','clerkcounter','milemarker','flagpole','propane','clothesline','cottonwood','piecase','booth','copier','hallbench','flagstand','console','logtable','coffeepot','cords','hoop','scantable','couch','sagebush','buoy','car']);
const NOSHADOW=new Set(['lamp','flagpole','cottonwood','clothesline','sagebush']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});if(N)out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);else out[out.length-1].lights=[];break}
  case'snowbank':add(get('snowbank'+p.w,()=>SPEC.snowbank(p.w)),cx,fy+1,p);break;
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'cords':add(get('cords'+p.v,()=>SPEC.cords(p.v|0)),cx,fy,p);break;
  case'console':{const a=get('console',SPEC.console);add(a,cx,fy,p);if(!N)out[out.length-1].lights=[];break}
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
// The wind: thin streaks of grit and old snow blowing west to east outdoors, faint, never thick enough to hide anyone.
// Then the yellow creep at the case's strength.
function fx(ctx,o){const M=o.M,now=o.now,W=ctx.canvas.width,H=ctx.canvas.height;
 if(M.id==='town'||M.id==='reservoir'){const N=isNight(M);ctx.fillStyle=N?'rgba(200,200,210,.18)':'rgba(240,236,224,.32)';
  for(let i=0;i<22;i++){const sp=.12+hsh(i,1,4231)*.18,len=6+hsh(i,2,4231)*10,x=((hsh(i,3,4231)*W+now*sp)%(W+40))-20,y=(hsh(i,4,4231)*H+Math.sin(now/600+i)*3)|0;ctx.fillRect(x|0,y,len|0,1)}}
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template at the agents' size; hair from agent-sprite.js. March on the plains: sheepskin,
// work-jacket brown, fleece, a letter jacket. About 1 in 3 has a weird trait (Art, Townsfolk): Brodie's push-broom
// mustache, Marla's eyeshade, Ruthie's beehive, Lyle's earmuffs, Earl's key ring, Shirley's ferret.
const {SKIN}=window.BL;
const FOLK={
 dot:{look:{skin:0,hair:4,hairC:2,acc:0},top:'#5a7a8a',coat:1,inner:'#f0ece0',pants:'#3a3a44',shoes:'#2a2018',iris:'#5a6a4a',mouth:'flat',headset:1},
 brodie:{look:{skin:0,hair:2,hairC:5,acc:0},top:'#8a6a44',coat:1,inner:'#c8b898',pants:'#4a4a3a',shoes:'#4a3020',iris:'#4a5a6a',mouth:'flat',stache:'#c8c4bc',cap:'#5a4a30',fleece:1},
 marla:{look:{skin:3,hair:6,hairC:1,acc:0},top:'#6a4a6a',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',eyeshade:'#3a8a5a'},
 ruthie:{look:{skin:0,hair:6,hairC:3,acc:0},top:'#c8a0a8',coat:1,inner:'#f0ece0',pants:'#4a4a5a',shoes:'#2a2018',iris:'#4a6a7a',mouth:'smile',beehive:'#a85a3a',s:.47},
 wes:{look:{skin:1,hair:3,hairC:6,acc:0},top:'#f0ece0',pants:'#3a4a5a',shoes:'#2a2018',iris:'#4a6a8a',mouth:'smile',apron:'#f4f0e6'},
 tammy:{look:{skin:1,hair:5,hairC:3,acc:0},top:'#3a6aa8',pants:'#2a2a34',shoes:'#e8e4dc',iris:'#4a6a8a',mouth:'smile',apron:'#f4f0e6'},
 lyle:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#8a5a2a',pants:'#3a4a5a',shoes:'#4a3020',iris:'#3a4a5a',mouth:'flat',earmuffs:'#c83a3a'},
 earl:{look:{skin:2,hair:0,hairC:5,acc:0},top:'#4a5a6a',pants:'#4a4a4a',shoes:'#2a2018',iris:'#3a2418',mouth:'smile',keys:1},
 brynn:{look:{skin:4,hair:6,hairC:0,acc:0},top:'#c84a8a',coat:1,inner:'#f0ece0',pants:'#5a6a8a',shoes:'#e8e4dc',iris:'#3a2418',mouth:'flat',s:.37},
 shirley:{look:{skin:0,hair:4,hairC:4,acc:0},top:'#5a8a6a',pants:'#5a4a3a',shoes:'#4a3020',iris:'#5a7a5a',mouth:'grin',ferret:1},
 f1:{look:{skin:0,hair:2,hairC:2,acc:0},top:'#8a6a3a',pants:'#3a4a6a',shoes:'#4a3020',mouth:'flat',cap:'#2a2a2a'},
 f2:{look:{skin:1,hair:3,hairC:6,acc:1},top:'#6a6a7a',pants:'#3a3a44',shoes:'#2a2018',mouth:'flat'},
 f3:{look:{skin:2,hair:1,hairC:0,acc:0},top:A.green,pants:'#3a3a44',shoes:'#e8e4dc',mouth:'smile',letter:1},
 // the masquerade: townsfolk in pallid masks (part A shows them standing in their places)
 d1:{look:{skin:0,hair:4,hairC:3,acc:0},top:'#5a4a6a',pants:'#2a2a34',shoes:'#2a2018',mouth:'flat',pmask:1},
 d2:{look:{skin:1,hair:2,hairC:1,acc:0},top:'#8a6a44',pants:'#3a4a5a',shoes:'#4a3020',mouth:'flat',pmask:1},
 d3:{look:{skin:3,hair:6,hairC:0,acc:0},top:'#a83a3a',pants:'#2a2a34',shoes:'#2a2018',mouth:'flat',pmask:1},
 d4:{look:{skin:0,hair:0,hairC:5,acc:0},top:'#3a5a4a',pants:'#4a4a4a',shoes:'#2a2018',mouth:'flat',pmask:1},
 d5:{look:{skin:2,hair:5,hairC:3,acc:0},top:'#6a7a8a',pants:'#2a2a34',shoes:'#2a2018',mouth:'flat',pmask:1}
};
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.fleece&&dir!=='up'){R(7,22,14,3,'#f0e8d8');}
 if(F_.apron&&dir!=='up'){R(8,26,12,14,F_.apron,{sh:3});R(8,26,12,1,shade(F_.apron,-.2))}
 if(F_.letter&&dir!=='up'){R(6,23,3,14,'#e8d890');R(19,23,3,14,'#e8d890');if(dir==='down')R(9,27,4,5,'#e8d890')}
 if(F_.stache&&dir!=='up'){if(dir==='down')R(8,15,12,3,F_.stache);else R(1,15,7,3,F_.stache)}
 if(F_.eyeshade){const c=F_.eyeshade;if(dir==='side')R(0,7,12,3,c);else if(dir==='down')R(5,6,18,4,'rgba(58,138,90,.85)');else R(5,6,18,2,'#2a2a2a')}
 if(F_.beehive){const c=F_.beehive;E(14,-6,9,11,c);E(14,-2,10,7,shade(c,-.15));E(12,-10,4,4,shade(c,.15))}
 if(F_.earmuffs){const c=F_.earmuffs;R(5,1,18,2,'#2a2a2a');if(dir==='side')C(12,9,4,c);else{C(4,10,4,c);C(24,10,4,c)}}
 if(F_.keys&&dir!=='up'){const x=dir==='side'?14:20;g2(Ad,x,32)}
 if(F_.headset){R(5,1,18,2,'#2a2a30');if(dir==='side'){C(12,10,3,'#2a2a30');R(4,12,8,1,'#2a2a30')}else if(dir==='down'){C(4,10,3,'#2a2a30');C(24,10,3,'#2a2a30');R(6,14,6,1,'#2a2a30');R(11,14,2,2,'#4a4a50')}else{C(4,10,3,'#2a2a30');C(24,10,3,'#2a2a30')}}
 if(F_.ferret&&dir!=='up'){const x=dir==='side'?12:18;R(x,18,10,4,'#e8dcc8');R(x+7,16,5,4,'#e8dcc8');R(x+9,17,1,1,'#1a1414');R(x+8,15,1,1,'#c8a8a0');R(x-3,20,4,2,'#c8b8a0')}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}}
 if(F_.pmask&&dir!=='up'){const m=N?'#fbf6e6':'#f4eedc',o='#5a5040';if(dir==='down'){E(14,11,10,11,o);E(14,11,9,10,m);R(8,9,4,3,'#0c0a0a');R(16,9,4,3,'#0c0a0a');R(11,17,6,1,'#9a907a')}else{E(6,11,7,10,o);E(6,11,6,9,m);R(2,9,3,3,'#0c0a0a')}}}
function g2(Ad,x,y){const{R}=Ad;for(let i=0;i<10;i++){const a=i/10*6.283;R(x+Math.cos(a)*4,y+Math.sin(a)*4,1,2,i%2?'#c8c8d0':'#c8a040')}R(x-1,y-6,2,3,'#8a8a90')}
// the cameo: a figure in yellow tatters with too smooth a face (night 1, at the far end of the trailer court's lane)
function tattersSprite(dir){const a=K.art(44,108,8,44,S,({R,E})=>{
 for(let i=0;i<7;i++){const w=20-i*1.4;R(14-w/2+(i%2),8+i*7,w,8,i%2?A.tarnished:'#a88a28')}
 for(let i=0;i<6;i++)R(4+i*4,50+(i%3)*3,3,10+(i%2)*4,i%2?A.tarnished:'#8a7020');
 E(14,4,7,8,'#e8e4d8');if(dir!=='up'){R(10,3,8,1,'#d8d0c0');}R(6,-2,16,4,A.tarnished)});return{c:a.c,ax:a.sx(14),ay:a.sy(60)}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(id==='tatters')v=tattersSprite(dir==='left'||dir==='right'?'side':dir);
 else if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,108,8,44,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in High Water and Phase Four): drawn pixel by pixel in a layer, then a light rim
// on the lit edges and a dark outline, on a lit backing.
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
const PORT={
// "Camilla Ross" at the night desk: late thirties, brown hair in a low ponytail, a dispatcher's headset, a grey-blue
// cardigan, a look that's very sure of itself and very slightly not there
CAMILLA:{bg:'#26303a',f(L,t){const s='#f0c4a4',hc='#6a4a2e',u='#5a7a8a';
 body(L,u);L.r(26,46,12,6,'#f0ece0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,16,7,hc);L.r(16,21,4,12,hc);L.r(44,21,4,12,sh(hc,-20));L.tex(hc,sh(hc,-16),5);
 L.r(14,16,36,3,'#2a2a30');L.e(16,32,4,5,'#2a2a30');L.e(48,32,4,5,'#2a2a30');L.r(18,38,10,2,'#2a2a30');L.r(27,38,3,3,'#4a4a50');   // the headset
 eye(L,21,29,'#5a6a4a',-1);eye(L,37,29,'#5a6a4a',1);brows(L,sh(hc,-30),25);nose(L,s);cheeks(L,'#e8a8a0');shut(L,t,6)}},
SHERIFF_BRODIE:{bg:'#302a24',f(L,t){const s='#e0a888',hc='#c8c4bc',u='#8a6a44',cap='#5a4a30';
 body(L,u);L.r(22,48,20,6,'#f0e8d8');L.r(28,46,8,3,sh(s,-30));L.r(36,52,5,4,'#c8a040');
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,16,7,cap);L.r(13,23,38,3,sh(cap,-24));L.r(28,16,8,4,'#c8a040');
 eye(L,21,29,'#4a5a6a',-1);eye(L,37,29,'#4a5a6a',1);brows(L,hc,25,-1);nose(L,s,37);wrinkles(L,s);
 L.r(20,39,24,4,hc);L.r(18,41,4,3,hc);L.r(42,41,4,3,hc);L.tex(hc,sh(hc,-30),3);if(t)mouth(L,32,44,8,true)}},   // the push-broom mustache hides his mouth
MARLA:{bg:'#28322a',f(L,t){const s='#a87858',hc='#1a1414',u='#6a4a6a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,15,6,hc);L.r(17,22,3,10,hc);L.r(44,22,3,10,hc);L.tex(hc,sh(hc,22),5);
 L.e(32,22,19,4,'#3a8a5a');L.r(14,22,36,2,sh('#3a8a5a',-20));L.r(14,18,36,3,'#2a2a2a');   // the green eyeshade
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,26);nose(L,s);
 L.r(10,56,6,6,s);L.r(10,55,6,2,'#1a1414');L.r(48,56,6,6,s);L.r(48,55,6,2,'#1a1414');shut(L,t,6)}},   // ink-black fingertips
RUTHIE:{bg:'#3a2a30',f(L,t){const s='#f0c8b0',hc='#a85a3a',u='#c8a0a8';
 body(L,u);L.r(26,46,12,6,'#f0ece0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,36,13,14,s);L.e(32,14,15,15,hc);L.e(32,22,15,7,hc);L.e(28,6,5,4,sh(hc,18));L.tex(hc,sh(hc,-18),4);   // the beehive
 eye(L,22,32,'#4a6a7a',-1);eye(L,36,32,'#4a6a7a',1);L.r(21,31,7,1,'#3a6aa8');L.r(35,31,7,1,'#3a6aa8');brows(L,sh(hc,-40),28);nose(L,s,39);wrinkles(L,s);cheeks(L,'#f0a0a8');
 if(t)mouth(L,32,46,8,true);else{L.r(28,47,8,1,MR);L.p(27,46,MR);L.p(36,46,MR)}}},
WES:{bg:'#302a24',f(L,t){const s='#f0c0a0',hc='#e8e4dc',u='#f0ece0';
 body(L,u);L.r(22,50,20,14,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,15,15,s);L.r(17,24,4,8,hc);L.r(43,24,4,8,hc);L.e(32,19,13,4,sh(s,-10));
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);brows(L,hc,25);nose(L,s,37);wrinkles(L,s);cheeks(L,'#e8907a');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
TAMMY:{bg:'#26303a',f(L,t){const s='#f4c8a8',hc='#d8b060',u='#3a6aa8';
 body(L,u);L.r(22,52,20,12,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,16,7,hc);L.r(16,20,4,10,hc);L.r(44,20,4,10,hc);L.e(48,30,4,10,hc);L.tex(hc,sh(hc,20),5);
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);brows(L,sh(hc,-50),25);nose(L,s);cheeks(L,'#f0a0a0');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
LYLE:{bg:'#2a2a30',f(L,t){const s='#e0a888',hc='#5a5048',u='#8a5a2a';
 body(L,u);L.r(26,46,12,5,shade(u,.2));L.r(28,46,8,3,sh(s,-30));
 head(L,32,33,15,15,s);L.e(32,20,15,5,hc);L.r(14,16,36,3,'#2a2a2a');L.e(15,32,6,7,'#c83a3a');L.e(49,32,6,7,sh('#c83a3a',-30));L.tex('#c83a3a',sh('#c83a3a',24),3);   // the earmuffs
 eye(L,21,29,'#3a4a5a',-1);eye(L,37,29,'#3a4a5a',1);brows(L,hc,25,-1);nose(L,s);for(let i=0;i<14;i++)L.p(22+hsh(i,1,4241)*20,39+hsh(i,2,4241)*8,sh(hc,10));shut(L,t,6)}},
EARL:{bg:'#28302a',f(L,t){const s='#b88060',hc='#8a8a88',u='#4a5a6a';
 body(L,u);L.r(26,46,12,5,shade(u,.2));L.r(28,46,8,3,sh(s,-30));L.e(48,58,7,7,'#c8a040');L.e(48,58,5,5,u);for(let i=0;i<8;i++)L.r(44+(i%4)*3,60+((i/4)|0)*3,1,4,i%2?'#c8c8d0':'#c8a040');   // the key ring
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,15,5,hc);L.tex(hc,sh(hc,-24),3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25);nose(L,s,37);wrinkles(L,s);L.r(24,40,16,2,hc);
 if(t)mouth(L,32,44,8,true);else{L.r(28,45,8,1,MR);L.p(27,44,MR);L.p(36,44,MR)}}},
BRYNN:{bg:'#3a2a3a',f(L,t){const s='#6a4028',hc='#1a1212',u='#c84a8a';
 body(L,u);L.r(26,48,12,6,'#f0ece0');L.r(28,48,8,4,sh(s,-20));
 ears(L,s,36);head(L,32,36,13,14,s);L.e(32,24,15,7,hc);L.r(17,24,3,16,hc);L.r(44,24,3,16,hc);L.r(20,24,24,3,hc);L.tex(hc,sh(hc,18),4);
 eye(L,22,33,'#3a2418',-1);eye(L,36,33,'#3a2418',1);brows(L,hc,29);nose(L,s,40);cheeks(L,sh(s,18));
 if(t)mouth(L,32,45,6,true);else L.r(30,46,4,1,MR)}},
SHIRLEY:{bg:'#28302a',f(L,t){const s='#f0c0a8',hc='#c8b8a8',u='#5a8a6a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.e(50,48,10,5,'#e8dcc8');L.e(56,42,5,4,'#e8dcc8');L.p(58,41,'#1a1414');L.p(60,43,'#c8a8a0');L.e(42,52,4,2,'#c8b8a0');   // the ferret
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,17,8,hc);L.r(15,22,5,12,hc);L.r(44,22,5,12,sh(hc,-18));L.tex(hc,'#e8e0d8',3);
 eye(L,21,29,'#5a7a5a',-1);eye(L,37,29,'#5a7a5a',1);brows(L,sh(hc,-50),24);nose(L,s);wrinkles(L,s);cheeks(L,'#f08aa0');
 if(t)mouth(L,32,43,10,true);else{L.r(27,44,10,1,MR);L.p(26,43,MR);L.p(37,43,MR)}}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
const TABS={CAMILLA:'CAMILLA',DOT:'CAMILLA','SHERIFF BRODIE':'SHERIFF_BRODIE',MARLA:'MARLA',RUTHIE:'RUTHIE',WES:'WES',TAMMY:'TAMMY',LYLE:'LYLE',EARL:'EARL',BRYNN:'BRYNN',SHIRLEY:'SHIRLEY'};
for(const tab in TABS)portraits[tab]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(TABS[tab],open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a rest area on the interstate at dawn =================
// He sits at a concrete picnic table under the rest area's shelter (back room layout, spec 013). Behind him: the
// shelter's posts and roof, the vending machines with the wind shoving at them, a snow fence, the plains going pink,
// the interstate's trucks going by small. On the table in front of him, a photo in a sandwich bag.
const restarea={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  const gr=c.createLinearGradient(0,0,0,fy);gr.addColorStop(0,'#2a3048');gr.addColorStop(.55,'#8a6a7a');gr.addColorStop(1,'#e8a87a');c.fillStyle=gr;c.fillRect(0,0,VW,fy);
  // clouds torn by the wind, moving
  for(let i=0;i<6;i++){const y=14+hsh(i,1,4251)*fy*.35,w=50+hsh(i,2,4251)*60,x=((hsh(i,3,4251)*VW+now*.02*(1+hsh(i,4,4251)))%(VW+w))-w;R(x,y,w,3,'rgba(240,200,190,.4)');R(x+12,y+3,w*.6,2,'rgba(240,200,190,.25)')}
  // the plains and the interstate far off, a truck's lights crawling along it
  const hy=fy-56;R(0,hy,VW,fy-hy,'#6a5a5a');for(let x=0;x<VW;x+=4)R(x,hy-1-Math.sin(x/40)*2,4,2,'#5a4a50');R(0,hy+14,VW,3,'#3a3438');
  const tx=((now*.03)%(VW+40))-20;R(tx,hy+11,8,3,'#2a2428');R(tx+8,hy+12,2,2,'#f0e0a0');
  // the snow fence, slatted, leaning with the wind
  for(let x=0;x<VW;x+=5)R(x,hy+20,3,14,'#4a3a34');R(0,hy+22,VW,1,'#3a2e2a');R(0,hy+30,VW,1,'#3a2e2a');
  // the vending machines at the left, lit, one flickering
  for(const[x,i]of[[14,0],[46,1]]){R(x,hy-30,28,64,'#3a3a44');const on=i===0||Math.floor(now/400)%7;R(x+3,hy-26,22,40,on?CR.lamp('#e8f0f0','middle'):'#2a2a30');for(let j=0;j<5;j++)R(x+5,hy-22+j*7,18,4,['#c83a2e','#3a6aa8','#e8c84a','#4a8a4a','#e8e4d8'][(j+i)%5])}
  // the shelter: two steel posts and the roof's edge across the top
  R(0,0,VW,18,'#4a4448');R(0,14,VW,4,'#2a2428');for(const x of[mid-120,mid+114])R(x,18,6,fy-18,'#5a5458');
  // a trash can chained to the post, a sign: NO OVERNIGHT CAMPING
  R(mid+86,fy-40,22,30,'#3a5a4a');R(mid+84,fy-42,26,4,'#2a4a3a');R(mid+104,fy-34,8,1,'#8a8a90');
  R(VW-70,hy-24,48,16,'#2a5a3a');R(VW-68,hy-22,44,12,'#2a5a3a');
  R(VW-48,hy-8,2,30,'#5a5a60');R(VW-64,hy-20,36,1,'#e8e4d8');R(VW-64,hy-16,28,1,'#e8e4d8');R(VW-64,hy-12,32,1,'#e8e4d8');
  R(0,fy-4,VW,VH,'#5a5450')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  R(0,fy,VW,VH-fy,'#8a8478');for(let i=0;i<70;i++)R(hsh(i,8,4252)*VW,fy+hsh(i,9,4252)*(VH-fy),2,1,i%3?'#9a9488':'#6a6458');
  // the concrete picnic table, its edge where the desk would be
  R(mid-120,fy,240,12,'#b8b4a8');R(mid-120,fy,240,2,'#d8d4c8');R(mid-120,fy+12,240,3,'#6a6458');for(let x=mid-120;x<mid+120;x+=40)R(x,fy+2,1,10,'#9a968a');
  R(mid-90,fy+15,10,VH-fy-15,'#a8a49a');R(mid+80,fy+15,10,VH-fy-15,'#a8a49a');
  // the photo in a sandwich bag, a thermos, his keys; the bag's corner lifts in the wind
  const lift=Math.sin(now/300)>.6?1:0;R(mid-70,fy-8,26,10,'rgba(230,240,250,.55)');R(mid-68,fy-7,22,8,'#e8e4d8');R(mid-66,fy-6,8,6,'#8a7a6a');R(mid-57,fy-6,9,2,'#5a6a7a');R(mid-46,fy-9-lift,3,2,'rgba(230,240,250,.6)');
  R(mid+56,fy-20,10,20,'#3a5a4a');R(mid+56,fy-22,10,3,'#c8c8d0');R(mid+30,fy-4,8,3,'#c8c8d0')}
};

return{paint,props,folk,portraits,fx,restarea,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 1; spec 027): a small felt pennant, green with a gold border gone a little
// sallow, a pronghorn's head cut from felt on it.
registerKeepsake('lantern-04',{w:24,h:20,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,24,20,-6,()=>{kShadow(24,18);
  for(let j=0;j<16;j++){const w=Math.max(1,23-Math.round(Math.abs(j-7.5)*2.9));R(0,1+j,w,1,D);if(w>2)R(1,1+j,w-2,1,j===0||j===15?'#b8a040':'#2e5a3a')}
  R(0,1,2,16,'#b8a040');   // the felt's sewn edge
  R(5,6,6,4,'#d8b878');R(6,10,4,2,'#f0e4c8');R(6,3,1,3,'#2a2020');R(9,3,1,3,'#2a2020');R(7,7,1,1,'#1a1414');R(9,7,1,1,'#1a1414')});
 drawPin(x+2,y+1,'#c8a040')}});
