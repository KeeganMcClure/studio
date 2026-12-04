// Black Lantern · cases/ghost-light-art.js · Ghost Light's art (spec 033 part A, Dec 3, 2026). Exposes window.GLA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, autumn trees and falling leaves, street light, sidewalk,
// grass, walls, windows, doors, storefronts, interiors, the brick steeple, and kit 24, which this case draws first: the
// brick hall, the stage and its apron, the curtain and legs, the ghost light, theater seats and the dorm hallway's
// pieces), painted with Black Lantern's palette. This file adds the case's own pieces: the Whitlow Theater's front and
// marquee, the chapel, the college gate, the Belfry and Main Street's signs, the inn, the theater's back wall and fly rail,
// the stage manager's table and the script on it, the donated trunk, the costume shop, the booth, the four dorm rooms in
// their everyday and changed states, the bookstore, the archives, the Brandt parlor, the townsfolk on the map and in the
// dialog box, Big Hat's briefing place (the projection booth of a shut movie house on a two-lane highway) and the
// keepsake. Season 2's yellow creep goes on top from creep.js (window.BLC) at late strength (spec 033: plain to see).
// October on a small campus (spec 033, Art): brick and white trim, maples in red and gold, leaves on the paths; at night
// lamplit paths, lit dorm windows and the ghost light. The changed rooms are grander and older, in pallid light, and
// never show a lake, twin suns, black stars or Carcosa (spec 033, Must stay true). No winter, spring or summer pieces.
//
//   GLA.paint(M)             the map's still layer -> {c, glows}; GLA.props(M) its standing pieces, sorted with people
//   GLA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   GLA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   GLA.fx(ctx, o)           after the light pass: falling leaves outdoors, then the yellow creep
//   GLA.booth                Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// Ghost Light's accent colors (spec 033, Art: maple red, brick, ghost-light white, velvet plum), on top of the base palette
// and the Season 2 tarnished and pallid:
const GL_ACCENT={maple:'#c8402a',gold:'#e0a030',brick:'#8a3c24',ghost:'#f4f0e0',plum:'#9a4fd0',velvet:'#7a2a4a',trim:'#f0ebe0',
 sky:'#a8c4d8',skyLow:'#f0d8a8',pallid:'#e6da8c',tarnished:'#b0962e',slate:'#4a4650',black:'#1a161c'};
window.GLA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=GL_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'late';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}

// ================= GROUND =================
const LEAF=()=>K.autumn.LEAF();
const withLeaves=(c,x,y,d)=>{const l=K.autumn.leafLitter(x,y,T,d);return l||c};
// brick paving: a basket weave of red brick, worn in the middle
function brickPave(x,y){const bx=x>>2,by=y>>3,cell=((x>>3)+(y>>3))%2,n=hsh(x>>1,y>>1,1201);
 const joint=cell?(x%8===0||y%4===0):(y%8===0||x%4===0);if(joint)return'#5a3428';
 const b=['#9a4a32','#8a4230','#a85a3a','#7a3a2a'][(hsh(cell?bx:x>>3,cell?y>>3:by,1202)*4)|0];return n<.05?shade(b,.15):n>.96?shade(b,-.15):b}
function marble(x,y){const s=16,ck=(((x/s)|0)+((y/s)|0))%2,c=ck?'#e8e2d0':'#3a3238',n=hsh(x>>1,y>>1,1211);
 if(x%s===0||y%s===0)return'#8a8070';const vein=Math.abs(Math.sin((x+y*.7)/9+hsh((x/s)|0,(y/s)|0,1212)*6))<.06;return vein?shade(c,ck?-.12:.18):n<.04?shade(c,.08):c}
function parquet(x,y){const s=8,bx=(x/s)|0,by=(y/s)|0,h=(bx+by)%2,n=hsh(x>>1,y>>1,1221);
 if(h?(y%s===0||x%2===0&&hsh(bx,by,1222)<0):(x%s===0))return'#3a2418';if((h?x%s:y%s)===0)return'#4a2c1c';
 const c=h?'#8a5a32':'#7a4a2a';return n<.05?shade(c,.14):n>.95?shade(c,-.14):c}
const GP={g:(x,y)=>withLeaves(K.grass(x,y,T),x,y,.045),',':(x,y)=>withLeaves(brickPave(x,y),x,y,.012),s:(x,y)=>withLeaves(K.stoneSidewalk(x,y,T,true),x,y,.015),
 a:(x,y)=>withLeaves(K.asphalt(x,y,T),x,y,.008),b:(x,y)=>K.stageBoards(x,y,T),t:(x,y)=>(y%8<2?'#4a3a3a':K.stageBoards(x,y,T,{bare:true})),
 h:(x,y)=>{const n=hsh(x>>1,y>>1,1231),c=A.velvet;return n<.06?shade(c,-.25):(x+y)%6===0?shade(c,-.18):shade(c,-.1)},
 r:(x,y)=>{const ex=x%16;return ex<1||ex>14?'#c8a040':hsh(x>>1,y>>1,1232)<.06?shade('#8a2a3a',.12):'#8a2a3a'},
 w:(x,y)=>K.floor(x,y,T,'wood'),n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),d:(x,y)=>K.dormCarpet(x,y,T),q:(x,y)=>K.concrete(x,y,T),
 m:marble,z:parquet};
const SOFT=new Set(['g']);
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+(M.pieces.find(p=>p.k==='room')||{}).changed+M.pieces.map(p=>(p.open?'o':'')+(p.list?'l':'')+(p.shut?'s':'')).join('');if(still[key])return still[key];
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.g)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // stone curbs where a sidewalk meets the street; a soft edge where a path meets the lawn
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a==='s'&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#c8c0b0');F(g,tx*T,ty*T+T-1,T,1,'#3a3640')}
  if(a==='a'&&b==='s'){F(g,tx*T,ty*T+T-1,T,1,'#3a3640');F(g,tx*T,ty*T+T,T,1,'#c8c0b0')}
  if(a==='g'&&b===',')F(g,tx*T,ty*T+T-1,T,1,'rgba(40,30,20,.3)')}
 if(M.id==='main')for(let x=0;x<M.w*T;x+=24)F(g,x,12.95*T,12,2,'#e0c848');
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(30,20,24,.24)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 // the creep's chalk on the quad's paths
 if(M.id==='quad')for(const[x,y,s]of[[8,12,0],[21,22,1],[33,27,2]])CR.sign(g,'chalk',x*T+5,y*T+5,{shape:s});
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','stagewall','lowwall','arch']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,20,24,.3)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,20,24,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
const centerText=(g,t,cx,y,col,k=1)=>K.signText(g,t,Math.round(cx-K.signWidth(t,k)/2),y,col,k);
// a far line of maples against the sky, red and gold, for the top of an outdoor map
function treeline(g,x0,x1,fb,N,seed){for(let x=x0;x<x1;x+=6){const h=10+hsh(x,seed,1241)*12,c=N?['#1e1820','#241a20','#1a1620'][(hsh(x,1,1242)*3)|0]:[A.maple,A.gold,'#a8502a','#d8782a'][(hsh(x,2,1243)*4)|0];
  g.fillStyle=c;g.beginPath();g.ellipse(x+3,fb-h*.5,7,h*.6,0,0,6.283);g.fill()}}
// a dorm or house window seen from inside: an October sky over a maple by day, dark with a lamp-lit window across at night
function inWin(g,x,y,w,h,M,o={}){const N=isNight(M);F(g,x-2,y-2,w+4,h+4,o.frame||'#f0ece0');
 if(N){F(g,x,y,w,h,'#0e0c16');F(g,x+w*.6,y+h*.5,4,5,CR.lamp('#ffd8a0','late'))}
 else{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,A.sky);gr.addColorStop(1,A.skyLow);g.fillStyle=gr;g.fillRect(x,y,w,h);
  const tx=x+w*.28,r=Math.min(w,h)*.2;F(g,tx-1,y+h*.72,3,h*.28,'#4a3424');for(const[dx,dy,c]of[[-r*.7,.62,A.maple],[r*.7,.6,A.gold],[0,.45,A.maple],[0,.7,'#d8782a']]){g.fillStyle=c;g.beginPath();g.arc(tx+dx,y+h*dy,r,0,6.283);g.fill()}g.restore()}
 F(g,x+w/2,y,1,h,o.frame||'#f0ece0');F(g,x,y+h/2,w,1,o.frame||'#f0ece0');F(g,x-3,y+h+1,w+6,2,'#e0d8c8');
 if(o.lace)for(let i=0;i<w;i+=3)F(g,x+i,y,1,h*.3,'rgba(255,255,255,.5)')}
// a door in the back wall: frame, slab, knob; the case paints a label over it when it has one
function wallDoor(g,x,w,M,col,o={}){const y=.55*T,h=3*T-y;F(g,x-2,y-2,w+4,h+2,o.frame||'#2a2226');F(g,x,y,w,h,col);F(g,x,y,w,2,shade(col,.2));
 F(g,x+3,y+5,w-6,h*.36,shade(col,-.08));F(g,x+3,y+h*.5,w-6,h*.4,shade(col,-.08));F(g,x+w-5,y+h*.52,2,2,'#c8b070');F(g,x-2,3*T-1,w+4,1,'#2a2026')}
// a candle's flame, pallid (the changed rooms)
const flame=(g,x,y)=>{F(g,x,y-3,2,3,A.pallid);F(g,x,y-4,1,1,'#fff8d8');F(g,x,y,2,4,'#e8e0c8')};

const STILL={
 // ---- outdoors ----
 skyline(g,p,M){const{x0,x1,fb}=pbox(p),N=isNight(M),gr=g.createLinearGradient(0,0,0,fb);
  if(N){gr.addColorStop(0,'#0c0e1c');gr.addColorStop(1,'#1e2034')}else{gr.addColorStop(0,A.sky);gr.addColorStop(1,A.skyLow)}g.fillStyle=gr;g.fillRect(x0,0,x1-x0,fb+T);
  // behind the buildings: a second, nearer line of maples, so the gaps between them read as trees, not sky
  treeline(g,x0,x1,fb+T*2.4,N,p.ridge?5:4);treeline(g,x0,x1,fb+T*3.6,N,p.ridge?7:6);
  if(p.ridge){g.fillStyle=N?'#16141e':'#7a6a5a';g.beginPath();g.moveTo(x0,fb);for(let x=x0;x<=x1;x+=8)g.lineTo(x,fb-T*.9-Math.sin(x/70)*6-Math.sin(x/23)*3);g.lineTo(x1,fb);g.fill()}
  treeline(g,x0,x1,fb+T*1.1,N,p.ridge?2:1)},
 // the Whitlow Theater: brick, a marquee over the doors with bulbs round it, a blade sign, poster cases with playbills
 whitlow(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),w=x1-x0;
  K.brickHall(g,x0+2,x1-2,y0+4,fb,T,{stories:2,door:false,seed:3,dark:N,lit:N?.25:0});
  // the doors: two pairs of glass doors at x 5-6, the lobby lit behind them
  const dx=(p.door)*T;F(g,dx-4,fb-1.3*T,2*T+8,1.3*T,'#2a1e1c');for(const k of[0,1]){const ex=dx+k*T;F(g,ex,fb-1.15*T,T-2,1.15*T,'#3a2a26');F(g,ex+2,fb-1.1*T,T-6,.9*T,N?CR.lamp('#ffe0a0','late'):'#c8b898');F(g,ex+T*.5,fb-.6*T,2,2,'#c8a040')}
  if(N)glows.push([dx+T,fb-.6*T,1.6*T,.45]);
  // the marquee: a deep box over the doors, bulbs round its edges, black letters on white
  const mx0=x0+1.5*T,mx1=x1-1.5*T,my=fb-2.6*T;F(g,mx0-3,my-3,mx1-mx0+6,1.25*T+6,'#2a1e1c');F(g,mx0,my,mx1-mx0,1.25*T,'#f4f0e6');F(g,mx0,my+1.25*T,mx1-mx0,4,'#8a2a3a');
  centerText(g,'FALL PLAY',(mx0+mx1)/2,my+3,'#1a161c');centerText(g,'OPENS FRIDAY',(mx0+mx1)/2,my+11,'#1a161c');
  for(let x=mx0-2;x<=mx1+2;x+=4){const out=hsh(x,1,1251)<.4,on=N&&!out;for(const y of[my-3,my+1.25*T+5]){F(g,x,y,2,2,on?CR.lamp('#fff2c0','late'):'#8a8070')}}
  if(N)glows.push([(mx0+mx1)/2,my+T*.6,2.6*T,.35]);
  // the blade sign: WHITLOW down a tall narrow sign at the left corner
  const bx=x0+T*.4,by=y0+1.4*T;F(g,bx-2,by-2,16,4.4*T+4,'#2a1e1c');F(g,bx,by,12,4.4*T,'#8a2a3a');[...'WHITLOW'].forEach((ch,i)=>K.signText(g,ch,bx+5,by+4+i*9,N?CR.lamp('#fff2c0','late'):'#f4f0e6'));
  if(N)glows.push([bx+6,by+2*T,1.4*T,.3]);
  // poster cases either side of the doors, each with a playbill (the creep's)
  for(const px of[x0+2.2*T,x1-3.4*T]){F(g,px-2,fb-1.25*T-2,T+4,1.15*T+2,'#2a1e1c');F(g,px,fb-1.25*T,T,1.15*T,N?'#2a2430':'#c8c0b0');CR.sign(g,'playbill',px+3,fb-1.18*T,{w:10,h:14,glass:true})}
  shadowBelow(g,x0+2,x1-2,fb)},
 // the chapel: a brick nave end-on, a gable with a round window, a tall arched window, arched doors, the brick steeple
 chapel(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),cx=(x0+x1)/2,top=fb-5.2*T,gt=top-1.3*T;
  const st=get('steeple',()=>K.steeple('brick'));g.drawImage(st.c,Math.round(cx-st.ax),Math.round(gt+T*.6-st.ay));
  K.wall(g,x0+T*.6,x1-T*.6,top,fb,'brick','#8a3c24',T);
  for(let y=0;y<1.3*T;y++){const hw=Math.round((x1-x0-1.2*T)/2*(y/(1.3*T)));F(g,cx-hw,gt+y,2*hw,1,y<2?A.trim:'#8a3c24');if(y%3===0)F(g,cx-hw,gt+y,2*hw,1,'#7a3420')}
  for(let y=0;y<1.3*T;y++){const hw=Math.round((x1-x0-1.2*T)/2*(y/(1.3*T)))+2;F(g,cx-hw-1,gt+y,3,1,A.trim);F(g,cx+hw-2,gt+y,3,1,A.trim)}
  g.fillStyle=A.trim;g.beginPath();g.arc(cx,gt+.85*T,6,0,6.283);g.fill();g.fillStyle=N?CR.lamp('#e8c870','late'):'#5a6a7a';g.beginPath();g.arc(cx,gt+.85*T,4,0,6.283);g.fill();
  const ww=.7*T,wy=top+.5*T,wh=2*T;F(g,cx-ww/2-2,wy-2,ww+4,wh+2,A.trim);F(g,cx-ww/2,wy+3,ww,wh-3,N?CR.lamp('#d8b060','late'):'#4a5a6a');g.fillStyle=N?CR.lamp('#d8b060','late'):'#4a5a6a';g.beginPath();g.arc(cx,wy+4,ww/2,Math.PI,0);g.fill();
  F(g,cx-.5,wy,1,wh,A.trim);F(g,cx-ww/2,wy+wh*.55,ww,1,A.trim);if(N)glows.push([cx,wy+wh/2,1.4*T,.3]);
  const dw=1.1*T,dt=fb-1.4*T;F(g,cx-dw/2-3,dt-3,dw+6,1.4*T+3,A.trim);F(g,cx-dw/2,dt+4,dw,1.4*T-4,'#5a2a1a');g.fillStyle='#5a2a1a';g.beginPath();g.arc(cx,dt+5,dw/2,Math.PI,0);g.fill();F(g,cx-.5,dt,1,1.4*T,'#3a1a10');F(g,cx-4,dt+.8*T,2,2,'#c8a040');F(g,cx+2,dt+.8*T,2,2,'#c8a040');
  shadowBelow(g,x0+T*.6,x1-T*.6,fb)},
 // a college hall from kit 24: the library, Hale Hall or Old Main, each with its name carved over the door
 hall(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),dx=(p.door+(p.door2?1:.5))*T;
  const r=K.brickHall(g,x0+2,x1-2,y0+(p.stories===2?T*1.6:T*.2),fb,T,{stories:p.stories,door:dx,seed:p.x,dark:N,lit:N?(p.dorm?.65:p.lib?.2:.1):0});
  r.glows.forEach(gl=>glows.push(N?[gl[0],gl[1],gl[2]*1.5,Math.min(.6,gl[3]*1.7)]:[gl[0],gl[1],gl[2],.1]));
  const name=p.lib?'LIBRARY':p.dorm?'HALE HALL':'OLD MAIN',sw=K.signWidth(name)+8,sy=r.eave+5;F(g,dx-sw/2,sy-1,sw,8,A.trim);centerText(g,name,dx,sy+1,'#4a3a3a');
  if(p.admin){// a cupola with a clock on Old Main's roof
   const cx=(x0+x1)/2,cy=y0+T*1.6;F(g,cx-10,cy-14,20,16,A.trim);F(g,cx-12,cy-17,24,4,'#4a4650');for(let i=0;i<8;i++)F(g,cx-1-i,cy-26+i*1.2,2+i*2,1.2,'#4a4650');
   g.fillStyle='#f4f0e6';g.beginPath();g.arc(cx,cy-6,5,0,6.283);g.fill();F(g,cx,cy-9,1,4,'#1a161c');F(g,cx,cy-6,3,1,'#1a161c')}
  if(p.dorm&&!N){// a pennant and a towel hung out of two windows
   F(g,x0+2.4*T,y0+2.9*T,8,4,'#c83a2e');F(g,x1-3*T,y0+4.4*T,6,7,'#3a7ac8')}
  shadowBelow(g,x0+2,x1-2,fb)},
 libsteps(g,p){const{x0,x1,y0}=pbox(p);for(let i=0;i<3;i++){F(g,x0-i*2,y0+i*5,x1-x0+i*4,5,shade('#b8b0a0',-i*.08));F(g,x0-i*2,y0+i*5,x1-x0+i*4,1,'#e0d8c8')}
  F(g,x0+4,y0-4,2,18,'#2a2a30');F(g,x1-6,y0-4,2,18,'#2a2a30');F(g,x0+4,y0-4,10,2,'#2a2a30');F(g,x1-14,y0-4,10,2,'#2a2a30')},
 // the Belfry: a brick storefront with its sign, steam on the glass, a playbill taped in the window
 coffee(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);const r=K.storefront(g,x0+2,x1-2,y0+T*1.2,fb,T,{door:(p.door+.5)*T,upper:true,col:'#9a4a32'});
  r.glows.forEach(gl=>glows.push(N?[gl[0],gl[1],gl[2]*1.5,Math.min(.6,gl[3]*1.7)]:[gl[0],gl[1],gl[2],.12]));signOn(g,r.sign,['THE BELFRY','COFFEE'],'#2a3a2a','#f0e0b0');
  CR.sign(g,'playbill',x0+T*.6,fb-.85*T,{w:8,h:11,glass:true});for(let i=0;i<6;i++)F(g,x1-1.6*T+i*3,fb-.8*T+(i%2)*2,2,6,'rgba(255,255,255,.18)');
  shadowBelow(g,x0+2,x1-2,fb)},
 // Main Street's storefronts, each with its own sign; the diner with an awning
 shop(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M),k=p.shop,col={books:'#7a3a2a',diner:'#8a4a32',laund:'#9a5a3a',post:'#7a4a3a'}[k];
  const r=K.storefront(g,x0+2,x1-2,y0+T*1.6,fb,T,{door:(p.door+.5)*T,upper:true,col});
  const on=N?(k==='diner'||k==='laund'):1;r.glows.forEach(gl=>glows.push(N?(on?[gl[0],gl[1],gl[2]*1.5,Math.min(.6,gl[3]*1.7)]:[gl[0],gl[1],gl[2],0]):[gl[0],gl[1],gl[2],.1]));
  if(N&&!on){for(const[a,b,w,h]of[[x0+2+3,fb-.95*T,(x1-x0)/2-12,.72*T]])F(g,a,b,w,h,'rgba(10,8,16,.55)')}
  const words={books:['FINCH BOOKS','USED & RARE'],diner:['MAPLE DINER'],laund:['LAUNDROMAT'],post:['POST OFFICE']}[k],sc={books:'#2a3a4a',diner:'#f4f0e6',laund:'#3a6a8a',post:'#2a3a5a'}[k],ink={books:'#e8d8a8',diner:'#8a2a2a',laund:'#f4f0e6',post:'#f4f0e6'}[k];
  signOn(g,r.sign,words,sc,ink);
  if(k==='diner')K.awning(g,x0+4,x1-4,fb-1.35*T,T);
  if(k==='books'){F(g,x0+T*.8,fb-.45*T,8,4,'#7a7a80');F(g,x0+T*.8+1,fb-.55*T,3,2,'#7a7a80')}   // the cat in the window
  if(k==='post'){F(g,x1-T*.6,y0+T*.4,1,2.2*T,'#c8c8d0');F(g,x1-T*.6+1,y0+T*.4,10,6,'#c83a2e');F(g,x1-T*.6+1,y0+T*.4,4,3,'#2a3a6a')}
  shadowBelow(g,x0+2,x1-2,fb)},
 // the Ashby Inn: three stories of brick, a white porch across the front with rocking chairs, a hanging sign
 inn(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),N=isNight(M);const r=K.brickHall(g,x0+2,x1-2,y0+T*.3,fb,T,{stories:3,door:(p.door+.5)*T,single:true,seed:9,dark:N,lit:N?.55:0,col:'#9a5038'});
  r.glows.forEach(gl=>glows.push(N?[gl[0],gl[1],gl[2]*1.5,Math.min(.6,gl[3]*1.7)]:[gl[0],gl[1],gl[2],.1]));
  const pt=fb-1.7*T;F(g,x0+4,pt,x1-x0-8,5,A.trim);F(g,x0+4,pt+5,x1-x0-8,1,'#8a8070');for(let x=x0+6;x<x1-6;x+=1.4*T)F(g,x,pt+6,3,1.7*T-6,A.trim);
  for(let x=x0+6;x<x1-6;x+=3)F(g,x,fb-.55*T,1,.5*T,A.trim);F(g,x0+4,fb-.6*T,x1-x0-8,2,A.trim);
  for(const cx of[x0+2*T,x1-3*T]){F(g,cx,fb-.9*T,8,2,'#5a3a24');F(g,cx,fb-.9*T,2,10,'#5a3a24');F(g,cx+6,fb-.9*T,2,10,'#5a3a24');F(g,cx-1,fb-2,10,1,'#5a3a24')}
  for(const px of[x0+1.2*T,x1-1.6*T]){F(g,px,fb-.4*T,8,6,'#d9772b');F(g,px+3,fb-.4*T-2,2,2,'#4a5a2c')}
  const sx=x1-2.2*T,sy=pt-1.1*T;F(g,sx-2,sy-4,30,2,'#2a2026');F(g,sx+2,sy-2,1,4,'#2a2026');F(g,sx+22,sy-2,1,4,'#2a2026');signOn(g,[sx,sy+2,26,14],['ASHBY','INN'],'#2a3a2a','#e8d8a8');
  if(N)glows.push([(p.door+.5)*T,fb-1.2*T,1.6*T,.4]);shadowBelow(g,x0+2,x1-2,fb)},
 // the low brick wall round the quad, its coping, the college gate: two brick posts and an iron arch with the name
 lowwall(g,p,M,glows){const y=p.y*T,[g0,g1]=p.gap,N=isNight(M);for(const[a,b]of[[0,g0*T],[(g1+1)*T,p.w*T]]){K.wall(g,a,b,y+4,y+T,'brick','#8a3c24',T);F(g,a,y+2,b-a,3,'#c8c0b0');F(g,a,y+2,b-a,1,'#e8e0d0')}
  for(const px of[(g0-1)*T+2,(g1+1)*T+2]){K.wall(g,px,px+T-4,y-1.4*T,y+T,'brick','#8a3c24',T);F(g,px-2,y-1.4*T-3,T,4,'#c8c0b0');
   if(N){F(g,px+4,y-1.4*T-9,4,6,CR.lamp('#fff2c8','late'));glows.push([px+6,y-1.4*T-6,1.3*T,.4])}else F(g,px+4,y-1.4*T-9,4,6,'#d8d0b0')}
  const ax0=g0*T-2,ax1=(g1+1)*T+2;g.strokeStyle='#1e1a20';g.lineWidth=2;g.beginPath();g.moveTo(ax0,y-1.2*T);g.quadraticCurveTo((ax0+ax1)/2,y-2.4*T,ax1,y-1.2*T);g.stroke();g.lineWidth=1;
  const nw=K.signWidth('ASHBY COLLEGE')+6,ncx=(ax0+ax1)/2;F(g,ncx-nw/2,y-2.05*T,nw,9,'#1e1a20');centerText(g,'ASHBY COLLEGE',ncx,y-2.05*T+2,'#e8d8a8');for(let x=ax0+6;x<ax1-4;x+=6)F(g,x,y-1.5*T+Math.abs(x-(ax0+ax1)/2)*.08,1,.3*T,'#1e1a20')},
 townsign(g,p){const x0=p.x*T,fb=(p.y+1)*T;for(const x of[x0+6,x0+40])F(g,x,fb-16,3,16,'#5a3a24');signOn(g,[x0+2,fb-30,44,18],['ASHBY','FOUNDED 1790'],'#2a4a3a','#e8d8a8')},
 // ---- the Whitlow Theater, inside ----
 // the stage's back wall: brick painted black with old cue marks, the traveler curtain drawn open, the two stage doors
 stagewall(g,p,M,glows){const W=M.w*T,N=isNight(M);F(g,0,0,W,3*T,'#1a161c');for(let y=2;y<3*T;y+=4)for(let x=((y/4)%2)*5;x<W;x+=10)F(g,x,y,9,3,hsh(x,y,1261)<.5?'#221c24':'#1e1a20');
  for(const[x,y]of[[6*T,1.6*T],[9*T,2.1*T],[13*T,1.5*T],[15*T,2.3*T]]){F(g,x,y,6,1,'#c8c0b0');F(g,x+2,y-2,1,5,'#c8c0b0')}
  K.curtain(g,4*T,18*T,0,3*T,T,{open:p.shut?0:1,col:A.velvet});
  if(p.shut){F(g,10*T,3*T-2,2*T,2,CR.COL.pallid);glows.push([11*T,3*T-2,1.6*T,.45]);F(g,11*T-1,.7*T,2,2.2*T,'rgba(236,230,176,.35)')}
  for(const[x,name]of[[2,'GREEN ROOM'],[19,'COSTUMES']]){wallDoor(g,x*T+1,T-2,M,'#3a3036');F(g,x*T-2,.1*T,T+4,6,'#2a2026')}
  F(g,0,0,T,M.h*T,'#141016');F(g,(M.w-1)*T,0,T,M.h*T,'#141016');F(g,0,(M.h-1)*T,W,T,'#141016');
  // the house's bottom wall: the lobby doors' exit signs and the booth's stair door
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);if(y===M.h-1){F(g,x*T+1,y*T,T-2,T,'#3a2a2e');F(g,x*T+3,y*T+3,T-6,T-6,'#4a3a3e');F(g,x*T+4,y*T+1,8,3,N?'#4ae87a':'#2a8a4a')}}},
 apron(g,p,M,glows){const y=p.y*T,N=isNight(M);K.stageApron(g,T,21*T,y,T,{lit:false,h:T});
  for(const sx of[3,18]){for(let i=0;i<3;i++){F(g,sx*T+1,y+i*5,T-2,5,shade('#5a4a40',-i*.12));F(g,sx*T+1,y+i*5,T-2,1,'#8a7a6a')}}},
 flyrail(g,p){const x=p.x*T,y0=2.4*T,y1=(p.y+p.h)*T;F(g,x+1,y0,3,y1-y0,'#3a3036');for(let i=0;i<5;i++){const rx=x+5+i*2;F(g,rx,0,1,y1-6,'#c8b890');F(g,rx-1,y1-10+(i%2)*3,3,4,'#8a7a5a')}
  F(g,x+2,y1-4,12,3,'#5a4a3a');for(let i=0;i<5;i++)F(g,x+4+i*2,y1-6,1,4,'#e8d8a8')},
 leg(g,p){K.curtainLeg(g,p.x*T+4,p.x*T+12,2.2*T,(p.y+p.h)*T,T)},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind=wallKind(M),ch=p.changed;
  if(ch){changedWall(g,M,ch,glows)}else{K.innerWall(g,T,W-T,0,3*T,'plain',kind[0],T);if(kind[1]){F(g,T,2.6*T,W-2*T,.4*T,kind[1]);F(g,T,2.6*T,W-2*T,1,shade(kind[1],.25))}}
  const edge=ch?'#1a1418':'#2a1e22',lip=ch?'#4a3a2a':'#4a3a3a';
  F(g,0,0,T,H,edge);F(g,T-2,0,2,H-T,lip);F(g,W-T,0,T,H,edge);F(g,W-T,0,2,H-T,shade(lip,-.2));F(g,0,H-T,W,T,edge);F(g,T,H-T,W-2*T,2,lip);
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){if(ch){F(g,x*T-4,H-T,T+8,T,'#3a2418');F(g,x*T-2,H-T+2,T+4,T-2,'#5a3a22');F(g,x*T+T/2-1,H-T+2,2,T-2,'#3a2418');F(g,x*T,H-T+4,3,3,'#c8a040');F(g,x*T+T-3,H-T+4,3,3,'#c8a040')}
    else{const c='#8a7a64';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 // ---- wall pieces (drawn on the back wall) ----
 mirrorwall(g,p,M,glows){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,y=.5*T,h=1.8*T;F(g,x0-3,y-3,x1-x0+6,h+6,'#e8e0d0');F(g,x0,y,x1-x0,h,'#8a98a8');F(g,x0+4,y+3,(x1-x0)*.3,h-6,'#a8b8c8');
  for(let x=x0-1;x<x1;x+=7){const out=hsh(x,1,1271)<.15;F(g,x,y-3,3,3,out?'#8a8070':'#fff4d0');F(g,x,y+h,3,3,out?'#8a8070':'#fff4d0')}glows.push([(x0+x1)/2,y+h/2,2.4*T,.35]);
  K.signText(g,'BREAK A LEG',x0+8,y+h*.4,'#2a1418')},
 callboard(g,p){K.bulletinBoard(g,p.x*T+4,.5*T,p.w*T-8,1.7*T,T,{seed:7})},
 notices(g,p){K.bulletinBoard(g,p.x*T+3,.6*T,p.w*T-6,1.5*T,T,{seed:p.seed|0})},
 hatshelf(g,p){const x0=p.x*T+2,x1=(p.x+p.w)*T-2;for(const sy of[1.1*T,2.2*T]){F(g,x0,sy,x1-x0,2,'#6a4a32');for(let x=x0+3;x<x1-8;x+=11){const c=['#2a2a30','#8a2a3a','#c8b890','#3a5a3a'][(hsh(x,sy,1272)*4)|0];F(g,x,sy-5,9,5,c);F(g,x-2,sy-1,13,1,c)}}},
 costwin(g,p,M){inWin(g,p.x*T+8,.5*T,p.w*T-16,1.5*T,M,{})},
 port(g,p,M,glows){const x0=p.x*T+6,x1=(p.x+p.w)*T-6,y=.5*T,h=1.6*T,N=isNight(M);F(g,x0-3,y-3,x1-x0+6,h+6,'#2a2a30');F(g,x0,y,x1-x0,h,N?'#08060c':'#2a2230');
  // the house below, rows of seat backs, and the stage at the far end
  for(let j=0;j<4;j++)for(let x=x0+2;x<x1-2;x+=4)F(g,x,y+h-6-j*5,3,3,N?'#1a1018':shade(A.velvet,-.1));F(g,x0+8,y+3,x1-x0-16,8,N?'#0e0a10':'#4a3a30');
  if(N){const gx=(x0+x1)/2;F(g,gx-1,y+5,2,3,CR.lamp('#fff8e0','late'));glows.push([gx,y+6,.9*T,.45])}else F(g,x0+10,y+4,x1-x0-20,6,'#c8a878');
  F(g,(x0+x1)/2,y,2,h,'#2a2a30')},
 numdoor(g,p,M,glows){const cx=p.x*T+T/2,N=isNight(M),gl=K.numberDoor(g,cx,.55*T,3*T,'#8a6a4a',p.num,T,{lit:true});if(gl)glows.push(gl);
  F(g,cx-5,.95*T+8,10,7,'#f4f4f0');F(g,cx-4,.95*T+10,6,1,'#3a6ac8');F(g,cx-4,.95*T+12,4,1,'#c83a2e');
  if(p.changed&&N){F(g,cx-T/2+2,3*T-2,T-4,2,CR.COL.pallid);glows.push([cx,3*T,1.1*T,.4])}},
 hallwin(g,p,M){inWin(g,p.x*T+5,.5*T,p.w*T-10,1.6*T,M,{})},
 firedoor(g,p,M,glows){const cx=p.x*T+T/2,gl=K.fireDoor(g,cx,.7*T,3*T,T,{});glows.push(gl);K.signText(g,'EXIT',cx-7,.7*T-4,'#f4f0e6')},
 dwin(g,p,M){inWin(g,p.x*T+6,.5*T,p.w*T-12,1.5*T,M,{})},
 notewall(g,p){const x0=p.x*T+3;for(let i=0;i<22;i++){const x=x0+hsh(i,1,1281)*(p.w*T-10),y=.4*T+hsh(i,2,1281)*1.9*T;F(g,x,y,6,5,['#f0e070','#f0a0c0','#a0e0f0','#c0f0a0'][i%4]);F(g,x+1,y+2,4,1,'rgba(40,30,30,.5)')}},
 lights(g,p,M,glows){const x0=p.x*T+4,x1=(p.x+p.w)*T-4,N=isNight(M);F(g,x0,1.6*T,x1-x0,3,'#6a4a32');for(let x=x0+2;x<x1-6;x+=9){F(g,x,1.6*T-7,6,7,'#c86a3a');F(g,x+1,1.6*T-12,4,6,'#4a7a3a');F(g,x-1,1.6*T-10,2,3,'#5a8a4a')}
  for(let x=x0;x<x1;x+=5){const y=.5*T+Math.sin((x-x0)/9)*3+3;F(g,x,y,2,2,N?'#fff0a0':'#e8d890');if(N&&x%15===0)glows.push([x,y,.5*T,.25])}},
 posterwall(g,p){const x0=p.x*T+4;const pc=p.v?[['#2a2a4a','#c83a2e'],['#e8d8a8','#2a2a2a']]:[['#1a1a2a','#e8a030'],['#3a6a3a','#f0e8d0']];
  pc.forEach(([b,f],i)=>{const x=x0+i*20,y=.5*T+i*5;F(g,x,y,16,22,b);F(g,x+3,y+4,10,8,f);F(g,x+3,y+15,10,1,f);F(g,x+3,y+18,7,1,f);F(g,x+1,y,2,2,'#e8e0c8')})},
 drapes(g,p,M){const x0=p.x*T+2,x1=(p.x+p.w)*T-2;for(let x=x0;x<x1;x++){const f=Math.sin((x-x0)*.7+(p.v|0));F(g,x,0,1,3*T,f>.5?'#6a2a4a':f<-.5?'#2a0e1e':'#4a1a34')}F(g,x0,0,x1-x0,4,'#8a6a2a');F(g,x0,2.7*T,x1-x0,2,'#8a6a2a')},
 portraits(g,p,M,glows){const x0=p.x*T+4;for(let i=0;i<5;i++){const x=x0+i*31,y=.35*T+(i%2)*4,w=20,h=26;F(g,x-3,y-3,w+6,h+6,'#a8802a');F(g,x-1,y-1,w+2,h+2,'#6a4a14');F(g,x,y,w,h,'#2a2028');
   g.fillStyle='#d8d0c0';g.beginPath();g.ellipse(x+w/2,y+h*.42,5,6.5,0,0,6.283);g.fill();F(g,x+w/2-7,y+h*.68,14,h*.32,'#3a2a34');F(g,x+3,y+2,w-6,3,'rgba(255,255,255,.08)')}
  for(let i=0;i<4;i++)glows.push([x0+i*31+26,.6*T,1.1*T,.25])},
 tallmirror(g,p,M,glows){const x=p.x*T+8,w=p.w*T-16,y=.2*T,h=2.6*T;F(g,x-4,y-4,w+8,h+6,'#b8902a');F(g,x-2,y-2,w+4,h+2,'#6a4a14');F(g,x,y,w,h,'#4a5260');F(g,x+3,y+4,w*.25,h-10,'#6a7480');F(g,x+w*.5,y+6,2,h-14,'#5a6470');
  g.fillStyle='#b8902a';g.beginPath();g.arc(x+w/2,y-3,6,Math.PI,0);g.fill()},
 chandelier(g,p,M,glows){const cx=(p.x+p.w/2)*T,y=1.3*T;F(g,cx-.5,0,1,y-6,'#8a6a2a');g.strokeStyle='#a8802a';g.beginPath();g.ellipse(cx,y,14,4,0,0,6.283);g.stroke();g.beginPath();g.ellipse(cx,y-5,8,2.5,0,0,6.283);g.stroke();
  for(let i=0;i<7;i++){const a=i/7*6.283,x=cx+Math.cos(a)*14,yy=y+Math.sin(a)*4;flame(g,Math.round(x),Math.round(yy)-1)}for(let i=0;i<14;i++)F(g,cx-12+i*2,y+4+(i%3)*2,1,3,'rgba(240,230,200,.7)');glows.push([cx,y,3*T,.55])},
 grandstair(g,p,M,glows){const x0=p.x*T,x1=(p.x+p.w)*T;for(let i=0;i<9;i++){const y=3*T-i*5,ins=i*2;F(g,x0+ins,y-5,x1-x0-ins*2,5,shade('#d8d0c0',-i*.05));F(g,x0+ins,y-5,x1-x0-ins*2,1,'#f0ece0')}
  F(g,x0+20,0,x1-x0-40,3*T-45,'#1a1418');for(const x of[x0+1,x1-5])F(g,x,.2*T,4,2.8*T,'#5a3a22');for(const x of[x0+2,x1-4])F(g,x,.6*T,2,2.4*T,'#c8a040')},
 stairfoot(g,p){const x0=p.x*T,x1=(p.x+p.w)*T,y=p.y*T;for(let i=0;i<3;i++){F(g,x0-i*3,y+i*5,x1-x0+i*6,5,shade('#d8d0c0',-.06*i));F(g,x0-i*3,y+i*5,x1-x0+i*6,1,'#f4f0e6')}F(g,x0+6,y,x1-x0-12,15,'rgba(120,30,50,.55)');
  if(p.list){F(g,x0+22,y+4,12,9,'#f4f0e6');for(let i=0;i<4;i++)F(g,x0+24,y+6+i*2,7-(i%2)*2,1,'#5a5a60');F(g,x0+33,y+5,1,8,'#c8c0b0')}},
 tapestry(g,p){const x=p.x*T+6,w=p.w*T-12,y=.3*T,h=2.4*T;F(g,x-2,y-3,w+4,3,'#8a6a2a');F(g,x,y,w,h,'#4a2a3a');
  for(let j=0;j<h;j+=6)for(let i=0;i<w;i+=6)F(g,x+i+(j/6%2)*3,y+j+2,3,3,hsh(i,j,1291)<.5?'#6a4a3a':'#5a3a40');F(g,x+3,y+3,w-6,h-6,'rgba(200,180,120,.08)');for(let i=0;i<w;i+=3)F(g,x+i,y+h,1,4,'#8a6a2a')},
 runner(g,p){const x0=p.x*T+6,x1=(p.x+p.w)*T-6,y0=p.y*T+4,y1=(p.y+p.h)*T-4;F(g,x0,y0,x1-x0,y1-y0,'#5a1a2a');F(g,x0+3,y0+3,x1-x0-6,y1-y0-6,'#7a2a3a');g.strokeStyle='#a8802a';g.strokeRect(x0+5.5,y0+5.5,x1-x0-11,y1-y0-11)},
 rug(g,p){const{x0,x1,y0,fb}=pbox(p),c=M_RUG[p.y%3];F(g,x0+3,y0+3,x1-x0-6,fb-y0-6,c);F(g,x0+6,y0+6,x1-x0-12,fb-y0-12,shade(c,.12));g.strokeStyle=shade(c,-.25);g.strokeRect(x0+8.5,y0+8.5,x1-x0-17,fb-y0-17)},
 bookwall(g,p){const x0=p.x*T+2,x1=(p.x+p.w)*T-2;F(g,x0-2,.2*T,x1-x0+4,2.8*T,'#4a2e1e');for(const sy of[.95*T,1.75*T,2.55*T]){F(g,x0,sy,x1-x0,2,'#6a4a32');for(let x=x0+1;x<x1-3;x+=3+((hsh(x,sy,1301)*2)|0)){const h=8+((hsh(x,sy,1302)*4)|0);F(g,x,sy-h,3,h,['#6a2a2a','#2a4a3a','#3a3a5a','#8a6a3a','#c8b890','#5a3a2a'][(hsh(x,sy,1303)*6)|0])}}},
 ladder(g,p){const x=p.x*T+8;F(g,x,.1*T,2,2.9*T,'#8a6a42');F(g,x+12,.1*T,2,2.9*T,'#8a6a42');for(let y=.4*T;y<3*T;y+=7)F(g,x,y,14,2,'#a88a5a');F(g,p.x*T-8,.15*T,p.w*T+16,2,'#c8a040')},
 boxwall(g,p){const x0=p.x*T,x1=(p.x+p.w)*T;for(const sy of[1*T,1.9*T,2.8*T]){F(g,x0,sy,x1-x0,2,'#8a8a90');for(let x=x0+2;x<x1-10;x+=12){F(g,x,sy-11,11,11,'#a8a098');F(g,x+2,sy-8,7,3,'#f4f0e6')}}for(let x=x0;x<x1;x+=4*T)F(g,x,.3*T,2,2.6*T,'#6a6a70')},
 fireplace(g,p,M,glows){const x0=p.x*T+4,x1=(p.x+p.w)*T-4;F(g,x0,.9*T,x1-x0,2.1*T,'#8a3c24');for(let y=.9*T;y<3*T;y+=4)F(g,x0,y,x1-x0,1,'#6a2a18');F(g,x0-4,.8*T,x1-x0+8,5,'#f0ebe0');
  F(g,x0+12,1.6*T,x1-x0-24,1.4*T,'#1a1210');F(g,x0+16,2.6*T,x1-x0-32,5,'#5a3a2a');F(g,(x0+x1)/2-6,.8*T-12,12,12,'#5a3a24');g.fillStyle='#f4f0e6';g.beginPath();g.arc((x0+x1)/2,.8*T-6,4,0,6.283);g.fill()},
 pphotos(g,p){const x0=p.x*T+4;for(let i=0;i<5;i++){const x=x0+(i%3)*14,y=.5*T+((i/3)|0)*15;F(g,x,y,11,12,'#5a3a24');F(g,x+1,y+1,9,10,i===4?'#c8b898':'#d8d0c0');F(g,x+3,y+3,5,5,'#8a7a6a')}},
 pwin(g,p,M){inWin(g,p.x*T+6,.5*T,p.w*T-12,1.6*T,M,{lace:1})},
 // ---- part B ----
 // the booth's old built-in cabinet: dark oak, a brass plate, shut; open, a dust shape where a binder sat
 cabinet(g,p){const x=p.x*T+1,y=.3*T,w=T-2,h=2.7*T;F(g,x-1,y-1,w+2,h+2,'#1a1210');F(g,x,y,w,h,'#4a2e1e');F(g,x+2,y+3,w-4,h*.42,'#5a3a24');F(g,x+2,y+h*.5,w-4,h*.42,'#5a3a24');
  F(g,x+4,y+h*.46,6,3,'#c8a040');if(p.open){F(g,x+2,y+3,w-4,h-6,'#120c0c');F(g,x+4,y+h*.6,w-8,8,'#2a2020');F(g,x+w-3,y+2,4,h-4,'#5a3a24')}else F(g,x+w-5,y+h*.5-2,2,4,'#c8a040')},
 // the court's arch: pale stone round a dark way through
 arch(g,p,M,glows){const x0=p.x*T,x1=(p.x+p.w)*T,cx=(x0+x1)/2;F(g,x0,0,x1-x0,3*T,'#d8d0c0');for(let y=0;y<3*T;y+=8)F(g,x0,y,x1-x0,1,'#c0b8a8');
  g.fillStyle='#0c080e';g.beginPath();g.moveTo(x0+10,3*T);g.lineTo(x0+10,1.4*T);g.quadraticCurveTo(cx,-.2*T,x1-10,1.4*T);g.lineTo(x1-10,3*T);g.fill();
  F(g,x0-2,0,x1-x0+4,5,'#f0ece0');F(g,x0,3*T-5,x1-x0,5,'#c8c0ae');glows.push([cx,2.4*T,1.6*T,.2])},
 // the footlights along the court's edge, and past them the Whitlow's dark seats you came in by
 footlights(g,p,M,glows){const x0=p.x*T,x1=(p.x+p.w)*T,y=p.y*T;F(g,x0,y,x1-x0,6,'#3a2a2a');F(g,x0,y,x1-x0,1,'#c8a040');
  for(let x=x0+8;x<x1-6;x+=16){F(g,x,y+1,6,3,'#f4eebc');glows.push([x+3,y,1.1*T,.28])}
  F(g,x0,y+6,x1-x0,p.h*T-6,'#0c080e');// the seat backs: rounded, with gaps, fading into the dark further out
  for(let j=0;j<3;j++){const yy=y+10+j*7,c=shade('#4a1624',-j*.25);for(let x=x0+4+(j%2)*8;x<x1-12;x+=16){F(g,x+1,yy,8,1,c);F(g,x,yy+1,10,5,c);F(g,x+2,yy+1,6,1,shade(c,.25))}}
  g.fillStyle='rgba(12,8,14,.45)';g.fillRect(x0,y+20,x1-x0,p.h*T-20)},
 // the stage-left wing in the court's left wall: a black masking leg, and past it the plain dusty Whitlow
 wing(g,p){const x=p.x*T,y0=p.y*T,y1=(p.y+p.h)*T;F(g,x,y0-4,T,y1-y0+4,'#3a3036');F(g,x+2,y0,T-4,y1-y0,'#5a4a40');for(let y=y0+2;y<y1;y+=4)F(g,x+3,y,T-6,1,'#4a3a32');F(g,x+T-3,y0-4,3,y1-y0+4,'#141016')},
 // Room 204's new door in the right wall: hollow-core, fresh paint, a builder's sticker
 newdoor(g,p){const x=p.x*T,y0=p.y*T-6,h=p.h*T+4;F(g,x,y0-2,T,h+2,'#3a2a24');F(g,x+2,y0,T-3,h,'#e8e4dc');F(g,x+3,y0+3,T-6,h*.4,'#f4f0ea');F(g,x+3,y0+h*.5,T-6,h*.4,'#f4f0ea');
  F(g,x+4,y0+h*.48,3,3,'#c8c8d0');F(g,x+6,y0+8,6,4,'#e8c84a');F(g,x+7,y0+9,4,1,'#3a3a40');for(let i=0;i<4;i++)F(g,x+2+(i%2)*6,y0-6-i*4,3,3,'rgba(120,120,130,.35)')}
};
const M_RUG=['#8a4a3a','#6a5a7a','#7a5a3a'];
// each room's walls: [color, base board]
function wallKind(M){return{greenroom:['#4a5a4a','#2a3a2a'],costume:['#e8e0d0','#a8988a'],booth:['#3a3a40','#2a2a30'],hale:['#e8e0c8','#8a7a6a'],
 r201:['#d8d8e0','#a8a0a0'],r202:['#e8d8c8','#a89888'],r203:['#c8d0d8','#8a909a'],r204:['#e0e0d0','#9a9a8a'],
 bookstore:['#d8c8a8','#6a4a32'],archives:['#c8ccc4','#7a7a74'],donor:['#c8b8a0','#6a4a32']}[M.id]||['#e4dcc8','#c8bca4']}
// a changed room's back wall (and the court's): grander and older, in pallid light
function changedWall(g,M,ch,glows){const W=M.w*T,col={throne:'#3a1e2a',gallery:'#2e2a22',ballroom:'#3a3420',stair:'#2a2228',court:'#2a2030'}[ch];
 F(g,T,0,W-2*T,3*T,col);for(let x=T;x<W-T;x+=2*T){F(g,x,0,4,3*T,shade(col,.18));F(g,x+1,0,1,3*T,shade(col,.3))}
 F(g,T,0,W-2*T,5,'#8a6a2a');F(g,T,5,W-2*T,2,'#4a3a14');F(g,T,2.75*T,W-2*T,4,'#8a6a2a');
 for(let x=1.6*T;x<W-T;x+=3.2*T)glows.push([x,1.4*T,1.6*T,.3])}
const DECOR={
 greenroom(g){F(g,13*T,.8*T,8,10,'#f4f0e6')},
 booth(g){K.signText(g,'QUIET',.4*T+12,.15*T,'#e8e4d8')},
 hale(g){K.signText(g,'2ND FLOOR',T+4,4,'#4a3a3a')},
 archives(g){F(g,6*T,.15*T,4*T,8,'#2a2a30');K.signText(g,'ARCHIVES',6*T+16,.15*T+2,'#e8e4d8')}
};

// ================= STANDING PIECES =================
const R_=(c)=>c;
const SPEC={
 lamp:()=>K.LAMP,bench:()=>K.BENCH,
 sundial:()=>({size:[28,40,0,0],anchor:[14,38],lights:[],draw({R,E}){R(9,14,10,24,'#a8a090',{sh:3});R(7,34,14,4,'#8a8478');E(14,13,11,4,'#8a7a5a');E(14,12,10,3,'#c8a050');R(13,4,2,9,'#6a5a3a');R(14,6,4,1,'#6a5a3a')}}),
 // the green room
 mcounter:()=>({size:[192,30,0,0],anchor:[96,28],lights:[],draw({R}){R(2,2,188,8,'#e8e0d0',{sh:10});R(2,10,188,16,'#5a4a3a');for(let i=0;i<6;i++){R(10+i*31,4,8,4,['#c83a2e','#e8c84a','#f4f0e6','#3a6ac8','#e8a0b8','#5a3a2a'][i]);R(20+i*31,5,5,2,'#2a2a30')}}}),
 coffeepot:()=>({size:[30,46,0,0],anchor:[15,44],lights:[[15,14,.8,.3]],draw({R}){R(3,18,24,26,'#6a6a70',{sh:4});R(5,4,18,14,'#2a2a30');R(7,10,10,7,'#6a3a1a');R(18,12,8,4,'#e8e4dc');R(6,14,6,1,'#c83a2e')}}),
 minifridge:()=>({size:[30,44,0,0],anchor:[15,42],lights:[],draw({R}){R(3,14,24,28,'#e8e4dc',{sh:5});R(23,22,2,8,'#8a8a90');R(3,2,24,12,'#2a2a30');R(5,4,14,8,'#1a1a20');R(21,5,4,6,'#8a8a90')}}),
 couch:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){const c='#6a5a3a';R(2,2,92,18,c,{sh:8});R(2,18,92,12,shade(c,.12));R(0,10,8,24,shade(c,-.1));R(88,10,8,24,shade(c,-.1));R(40,20,20,10,shade(c,-.2));R(14,6,12,10,'#8a2a3a');R(6,30,4,8,'#3a3028');R(86,30,4,8,'#3a3028')}}),
 // the costume shop
 rack:(v,scarf)=>({size:[128,62,0,0],anchor:[64,60],lights:[],draw({R}){R(2,4,124,3,'#a8a8b0');R(2,4,3,52,'#8a8a90');R(123,4,3,52,'#8a8a90');R(0,54,10,3,'#5a5a60');R(118,54,10,3,'#5a5a60');
  const cols=v?['#2a2a4a','#6a2a2a','#c8b890','#3a4a3a','#8a6a8a']:['#7a2a4a','#e8e0d0','#2a3a5a','#a8802a','#4a2a2a'];for(let i=0;i<12;i++){const x=8+i*9.5,c=cols[i%5];R(x+3,6,2,3,'#c8c8d0');R(x,9,9,30+(i%3)*5,c,{sh:3});R(x,9,9,2,shade(c,.2))}
  if(scarf){const sc=CR.COL.tarnished;R(112,8,6,30,'#d8b030');R(114,8,2,30,sc);R(110,36,4,6,'#d8b030');R(116,38,3,5,sc)}}}),
 form:(v)=>({size:[30,62,0,0],anchor:[15,60],lights:[],draw({R,E}){const c=v?'#e8dcc0':'#7a2a4a';R(13,40,4,16,'#5a3a24');R(7,56,16,3,'#5a3a24');E(15,8,8,6,'#c8b898');R(8,10,14,20,'#c8b898');E(15,32,10,10,c);R(6,30,18,8,c,{sh:4});R(9,16,12,14,c);for(let y=14;y<34;y+=3)R(20,y,1,1,'#e8e4dc')}}),
 sewing:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R}){R(2,10,92,8,'#c8a878',{sh:8});R(4,18,4,24,'#6a4a32');R(88,18,4,24,'#6a4a32');R(14,0,24,12,'#2a2a30');R(14,0,6,10,'#2a2a30');R(32,6,4,4,'#c8c8d0');R(56,6,8,6,'#c83a2e');R(70,8,18,4,'#e8d8a8')}}),
 // the donated trunk: old leather, brass corners, straps, the initials worn off the lid (case art)
 trunk:()=>({size:[64,42,0,0],anchor:[32,40],lights:[],draw({R}){const l='#6a3a22';R(2,8,60,32,l,{sh:10});R(2,6,60,6,shade(l,.15));R(2,6,60,1,shade(l,.35));for(const x of[14,46])R(x,6,4,34,'#3a2014');
  for(const[x,y]of[[2,6],[56,6],[2,34],[56,34]])R(x,y,6,6,'#c8a040');R(29,14,6,6,'#c8a040');R(31,16,2,3,'#3a2014');R(22,9,20,2,shade(l,-.08))}}),
 // the booth
 lightboard:()=>({size:[96,40,0,0],anchor:[48,38],lights:[[80,6,.7,.3]],draw({R}){R(2,10,92,12,'#2a2a30',{sh:6});R(4,22,88,16,'#3a3a40');for(let i=0;i<14;i++){R(8+i*6,12,2,8,'#5a5a60');R(7+i*6,13+(i*5)%6,4,2,'#e8e4dc')}R(78,0,2,10,'#5a5a60');R(74,0,10,3,'#e8c84a')}}),
 sounddesk:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){R(2,12,92,10,'#3a3a40',{sh:6});R(4,22,88,16,'#2a2a30');for(let i=0;i<10;i++){R(8+i*8,14,3,6,'#5a5a60');R(8+i*8,15+(i*3)%4,3,2,'#c83a2e')}R(70,2,20,10,'#1a1a20');R(72,4,16,6,'#3a8a5a')}}),
 // Hale Hall
 fountain:()=>({size:[28,44,0,0],anchor:[14,42],lights:[],draw({R}){R(4,12,20,30,'#c8c8d0',{sh:5});R(2,10,24,6,'#e0e0e8');R(10,12,8,3,'#8a8a90');R(18,6,4,4,'#8a8a90')}}),
 recycle:()=>({size:[30,40,0,0],anchor:[15,38],lights:[],draw({R}){R(3,8,24,30,'#3a6ac8',{sh:5});R(1,6,28,4,'#4a7ad8');R(6,12,18,10,'#c8a070');R(8,14,14,2,'#e8e0d0')}}),
 lounge:()=>K.armchair('#5a6a4a'),
 // the everyday dorm rooms
 bed:(v)=>({size:[64,62,0,0],anchor:[32,60],lights:[],draw({R,E}){const q={r201:'#5a5a7a',r202:'#c86a8a',r203:'#3a6a5a',r204:'#8a6a3a'}[v]||'#5a5a7a';R(2,0,60,8,'#8a8a90',{sh:4});R(2,8,60,50,'#f0ece0');R(4,10,26,10,'#f8f4ec');
  R(2,22,60,36,q,{sh:10});R(2,22,60,3,shade(q,.25));R(38,22,24,20,shade(q,.12));for(let y=30;y<56;y+=7)R(2,y,36,1,shade(q,-.15));if(v==='r201')for(let i=0;i<4;i++)R(8+i*12,14+(i%2)*4,9,6,'#f4f4f0');}}),
 desk:(v)=>({size:[64,54,0,0],anchor:[32,50],lights:[[50,10,1.1,.4]],draw({R,E}){const w='#a8885a';R(2,16,60,6,shade(w,.1));R(2,22,60,14,w,{sh:8});R(2,36,4,14,'#5a4a3a');R(58,36,4,14,'#5a4a3a');
  R(10,8,18,10,'#2a2a30');R(12,10,14,6,'#5a8ac8');R(8,17,22,2,'#3a3a40');R(48,6,2,10,'#2a2a30');E(49,5,6,3,'#e8c84a');R(34,12,6,6,'#c83a2e');if(v==='r201')R(34,14,10,4,'#f4f0e6')}}),
 plant:()=>({size:[24,40,0,0],anchor:[12,38],lights:[],draw({R,C}){R(6,26,12,12,'#c86a3a',{sh:3});C(12,18,8,'#3a7a3a');C(8,12,5,'#4a8a4a');C(16,10,5,'#2a6a2a')}}),
 guitar:()=>({size:[24,56,0,0],anchor:[12,54],lights:[],draw({R,E}){R(10,2,4,26,'#3a2a1a');R(8,0,8,4,'#2a1a10');E(12,40,10,12,'#c87a3a');E(12,32,7,7,'#c87a3a');E(12,38,3,3,'#2a1a10');R(11,4,1,44,'#e8e4dc')}}),
 beanbag:()=>({size:[40,30,0,0],anchor:[20,28],lights:[],draw({E}){E(20,18,18,10,'#c83a2e');E(16,14,10,5,'#e85a4a')}}),
 laundry:()=>({size:[32,34,0,0],anchor:[16,32],lights:[],draw({R}){R(4,14,24,18,'#e8e4dc',{sh:4});for(let i=0;i<6;i++)R(2+i*4,6+(i%3)*3,6,9,['#3a5a8a','#c83a2e','#e8e0d0','#2a2a30','#8a6a3a','#5a8a5a'][i])}}),
 // the changed rooms (stand-ins)
 dais:()=>({size:[128,70,0,0],anchor:[64,66],lights:[],draw({R}){for(let i=0;i<3;i++)R(2+i*8,40+i*8,124-i*16,8,shade('#5a1a2a',-i*.1),{sh:10});R(2,40,124,2,'#a8802a');
  R(48,0,32,40,'#3a1a14',{sh:8});R(44,0,40,6,'#a8802a');R(52,8,24,30,'#6a1a3a');R(46,-2,6,6,'#c8a040');R(76,-2,6,6,'#c8a040');R(44,34,40,8,'#4a2418')}}),
 candela:()=>({size:[24,74,0,0],anchor:[12,72],lights:[[12,6,2,.5]],draw({R}){R(11,16,2,52,'#a8802a');R(6,66,12,4,'#a8802a');R(4,14,16,2,'#a8802a');for(const x of[4,11,18]){R(x,8,2,6,'#f0ece0');R(x,3,2,5,A.pallid);R(x,2,1,1,'#fff8d8')}}}),
 giltchairs:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R}){for(let i=0;i<3;i++){const x=6+i*30;R(x,0,20,20,'#a8802a',{sh:4});R(x+3,3,14,14,'#7a2a3a');R(x,20,20,6,'#c8a040');R(x+1,26,3,16,'#a8802a');R(x+16,26,3,16,'#a8802a')}}}),
 bust:()=>({size:[28,66,0,0],anchor:[14,64],lights:[],draw({R,E}){R(6,30,16,34,'#d8d0c0',{sh:4});R(4,28,20,4,'#e8e0d0');E(14,12,8,10,'#e8e0d0');R(8,20,12,8,'#e0d8c8')}}),
 // the bookstore
 stack:(v)=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R}){for(let s=0;s<3;s++){const n=4+((s+v*2)%3)*2;for(let i=0;i<n;i++){const c=['#6a2a2a','#2a4a3a','#3a3a5a','#8a6a3a','#c8b890'][(i+s+v)%5];R(6+s*30+(i%2)*2,38-i*5,24-(i%3)*2,5,c,{sh:3})}}}}),
 tallstack:()=>({size:[30,70,0,0],anchor:[15,68],lights:[],draw({R}){for(let i=0;i<12;i++){const c=['#6a2a2a','#2a4a3a','#3a3a5a','#8a6a3a','#c8b890'][i%5];R(3+((i*7)%5)-2,62-i*5,24-(i%3)*2,5,c,{sh:3})}}}),
 bcounter:()=>({size:[96,48,0,0],anchor:[48,46],lights:[],draw({R}){R(2,10,92,8,'#8a6a42',{sh:8});R(2,18,92,26,'#5a3a24');for(let x=8;x<90;x+=20)R(x,22,14,18,'#4a2e1c');R(60,0,20,12,'#c8a040');R(62,2,16,4,'#2a2a30');R(20,6,8,4,'#c8a040')}}),
 rarecase:()=>({size:[64,50,0,0],anchor:[32,48],lights:[],draw({R}){R(2,20,60,28,'#5a3a24',{sh:8});R(2,4,60,18,'rgba(200,220,230,.4)');R(2,4,60,2,'#8a6a42');for(let i=0;i<5;i++)R(6+i*11,12,9,8,['#e8dcc0','#8a2a3a','#c8b890','#2a3a5a','#e8dcc0'][i])}}),
 readchair:()=>K.armchair('#7a3a2a'),
 // the archives
 shelfrow:(v)=>({size:[128,56,0,0],anchor:[64,54],lights:[],draw({R}){R(2,0,124,4,'#8a8a90');for(const y of[16,32,48])R(2,y,124,3,'#8a8a90');R(2,0,3,54,'#6a6a70');R(123,0,3,54,'#6a6a70');
  for(const y of[4,20,36])for(let x=6;x<118;x+=14){R(x,y,12,12,'#b8b0a0',{sh:3});R(x+2,y+3,8,3,'#f4f0e6')}}}),
 rtable:()=>({size:[128,44,0,0],anchor:[64,42],lights:[[96,4,1.4,.45]],draw({R,E}){R(2,10,124,8,'#8a6a42',{sh:10});R(4,18,4,24,'#5a3a24');R(120,18,4,24,'#5a3a24');R(30,6,20,6,'#f4f0e6');R(54,8,14,4,'#e8e0d0');
  R(95,0,2,10,'#c8a040');E(96,0,8,4,'#2a6a3a');R(92,8,10,2,'#c8a040')}}),
 cards:()=>({size:[32,54,0,0],anchor:[16,52],lights:[],draw({R}){R(3,6,26,46,'#8a6a42',{sh:5});for(let j=0;j<5;j++)for(let i=0;i<2;i++){R(5+i*12,8+j*9,10,7,'#a8885a');R(9+i*12,11+j*9,2,1,'#c8a040')}}}),
 film:()=>({size:[32,56,0,0],anchor:[16,54],lights:[[16,16,1,.3]],draw({R}){R(4,30,24,24,'#5a5a50',{sh:4});R(2,4,28,26,'#8a8a78');R(5,7,22,18,'#2a3a3a');R(7,10,18,12,'#8aa8a8')}}),
 flatfile:()=>({size:[64,40,0,0],anchor:[32,38],lights:[],draw({R}){R(2,4,60,34,'#6a7a6a',{sh:6});for(let j=0;j<4;j++){R(4,6+j*8,56,7,'#7a8a7a');R(26,8+j*8,12,2,'#c8c8d0')}}}),
 // the Brandt parlor
 piano:()=>({size:[64,56,0,0],anchor:[32,54],lights:[],draw({R}){R(2,4,60,40,'#3a1e14',{sh:8});R(2,28,60,6,'#f4f0e6');for(let x=4;x<60;x+=4)R(x,28,1,6,'#2a1a14');R(6,0,52,6,'#8a6a8a');for(let i=0;i<4;i++)R(8+i*13,-6,8,8,'#c8b898');R(4,44,4,10,'#2a1410');R(56,44,4,10,'#2a1410')}}),
 psofa:()=>({size:[96,40,0,0],anchor:[48,38],lights:[],draw({R}){const c='#6a3a4a';R(2,2,92,18,c,{sh:8});R(2,18,92,12,shade(c,.12));R(0,10,8,24,shade(c,-.1));R(88,10,8,24,shade(c,-.1));R(0,8,8,5,'#f4f0e6');R(88,8,8,5,'#f4f0e6');R(6,30,4,8,'#3a2018');R(86,30,4,8,'#3a2018')}}),
 armchair:(v)=>K.armchair(v?'#4a5a3a':'#6a3a4a'),
 // the theater: the stage manager's table with the prompt book (the script: typed, unsigned, no words drawn), a lamp, a headset
 smtable:()=>({size:[64,44,0,0],anchor:[32,42],lights:[[50,4,1.2,.4]],draw({R,E}){R(2,12,60,6,'#3a3a40',{sh:8});R(4,18,3,24,'#2a2a30');R(57,18,3,24,'#2a2a30');
  R(10,6,20,8,'#1a1a20');R(11,6,18,1,'#3a3a40');R(13,8,15,5,'#f4f0e6');for(let y=9;y<13;y+=1.5)R(15,y,10,.5,'#8a8a90');R(10,7,2,6,'#c8c8d0');
  R(50,0,2,12,'#2a2a30');E(50,0,5,3,'#e8c84a');E(38,12,5,3,'#2a2a30');R(36,10,1,3,'#2a2a30');R(40,10,1,3,'#2a2a30')}}),
 car:(t)=>K.sedan('side',t),
 // ---- part B ----
 // a bare dress form, its gown on the floor
 formbare:()=>({size:[30,62,0,0],anchor:[15,60],lights:[],draw({R,E}){R(13,40,4,16,'#5a3a24');R(7,56,16,3,'#5a3a24');E(15,8,8,6,'#c8b898');R(8,10,14,30,'#c8b898');E(15,32,9,8,'#c8b898');E(22,58,10,3,'#e8dcc0')}}),
 // the court: the hooded prompt box, a pale column, a pair of sneakers with the laces tied
 promptbox:()=>({size:[64,40,0,0],anchor:[32,38],lights:[[32,24,1.1,.3]],draw({R,E}){R(4,18,56,20,'#3a2a34',{sh:8});E(32,18,28,14,'#3a2a34');E(32,20,22,9,'#120c10');R(10,18,44,10,'#120c10');R(20,22,24,6,'#f0e8d0');R(31,22,2,6,'#8a7a6a');R(4,36,56,2,'#c8a040')}}),
 column:()=>({size:[30,92,0,0],anchor:[15,90],lights:[],draw({R}){R(5,8,20,78,'#e8e2d0',{sh:6});R(18,8,7,78,'#c8c0ae');R(2,4,26,6,'#f4f0e6');R(2,84,26,6,'#d8d0c0');for(let x=8;x<20;x+=4)R(x,12,1,70,'#d8d0c0')}}),
 sneakers:()=>({size:[30,14,0,0],anchor:[15,12],lights:[],draw({R}){for(const x of[3,16]){R(x,4,11,7,'#e8e4dc',{sh:2});R(x,9,11,2,'#c8c0b0');R(x+2,3,5,3,'#3a6ac8');R(x+3,4,3,1,'#f4f4f0')}}}),
 // the Lantern Box under a seat in the back row
 lbox:()=>({size:[24,16,0,0],anchor:[12,14],lights:[],draw({R}){R(3,5,18,9,'#1a1a20',{sh:3});R(3,5,18,2,'#2a2a30');R(10,7,4,5,'#c8a040');R(11,6,2,1,'#c8a040')}})
};
const PROPK=new Set(['maple','lamp','bench','car','sundial','seats','ghostlight','smtable','mcounter','coffeepot','minifridge','couch','rack','form','sewing','trunk','lightboard','sounddesk','fountain','recycle','lounge',
 'bed','desk','plant','guitar','beanbag','laundry','dais','candela','giltchairs','bust','stack','tallstack','bcounter','rarecase','readchair','shelfrow','rtable','cards','film','flatfile','piano','psofa','armchair',
 'promptbox','column','sneakers','lbox']);
const NOSHADOW=new Set(['lamp','seats','candela','sneakers','lbox']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}));return[X,Y]};
 const canopy=(a,cx,fy,p,inset=10)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-20]}})};
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'lamp':{const a=get('lamp'+(N?1:0),()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});if(N)out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);else out[out.length-1].lights=[];break}
  case'maple':canopy(get('maple'+p.v,()=>K.autumn.tree(p.v)),cx,fy+1,p);break;
  case'car':add(get('car'+p.tint,()=>SPEC.car(p.tint)),cx,fy,p);break;
  case'seats':add(get('seats'+p.w+p.aisle,()=>K.theaterSeats(p.w,'back',{aisle:p.aisle,col:'#8a2a3a'})),cx,fy+1,p);if(!N)out[out.length-1].lights=[];break;
  case'ghostlight':{const a=get('ghost'+(p.lit?1:0),()=>K.ghostLight(!!p.lit));add(a,cx,fy,p);if(!p.lit)out[out.length-1].lights=[];break}
  case'rack':add(get('rack'+(p.v|0)+(p.scarf?1:0),()=>SPEC.rack(p.v|0,!!p.scarf)),cx,fy,p);break;
  case'form':add(p.bare?get('formbare',SPEC.formbare):get('form'+(p.v|0),()=>SPEC.form(p.v|0)),cx,fy,p);break;
  case'bed':add(get('bed'+p.v,()=>SPEC.bed(p.v)),cx,fy,p);break;
  case'desk':{add(get('desk'+p.v,()=>SPEC.desk(p.v)),cx,fy,p);if(!N)out[out.length-1].lights=[];break}
  case'stack':add(get('stack'+(p.v|0),()=>SPEC.stack(p.v|0)),cx,fy,p);break;
  case'shelfrow':add(get('shelfrow',()=>SPEC.shelfrow(0)),cx,fy,p);break;
  case'armchair':add(get('armchair'+(p.v|0),()=>SPEC.armchair(p.v|0)),cx,fy,p);break;
  default:if(SPEC[p.k])add(get(p.k,SPEC[p.k]),cx,fy,p);
  }}});
 return out}

// ================= LIGHT AND AIR =================
// Falling leaves over the quad and Main Street, by day and by night (fewer and darker at night); then the yellow creep.
function fx(ctx,o){const M=o.M,N=isNight(M);
 if(M.id==='quad'||M.id==='main'){if(N){ctx.globalAlpha=.45;K.autumn.fallingLeaves(ctx,o.now,.5);ctx.globalAlpha=1}else K.autumn.fallingLeaves(ctx,o.now,.5)}
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// October on campus: sweaters, a corduroy jacket, hoodies, a security uniform, a cardigan. About 1 in 3 has a weird trait
// (Art, Townsfolk): Dean Voss's huge round glasses (at night, by the creep, they catch a pallid light: spec 034, kit 25),
// Officer Kowalski's ring of keys the size of a hubcap, Ezra's cat riding on his shoulder, Mrs. Odell's towering hair.
const {SKIN}=window.BL;
const FOLK={
 nora:{look:{skin:0,hair:1,hairC:1,acc:0},top:'#5a5a6a',coat:1,inner:'#e8e0d0',pants:'#2a2a34',shoes:'#e8e4dc',iris:'#4a6a5a',mouth:'flat'},
 simon:{look:{skin:2,hair:0,hairC:1,acc:3},top:'#8a6a42',coat:1,inner:'#e8e0d0',pants:'#3a3a44',shoes:'#3a2a1a',iris:'#3a2418',mouth:'flat'},
 rosa:{look:{skin:3,hair:4,hairC:0,acc:0},top:'#1a1a20',pants:'#1a1a20',shoes:'#1a1a20',iris:'#3a2418',mouth:'flat',headset:1},
 dev:{look:{skin:3,hair:0,hairC:0,acc:0},top:'#3a6a8a',pants:'#3a3a44',shoes:'#e8e4dc',iris:'#3a2418',mouth:'smile',hood:1},
 maddie:{look:{skin:0,hair:1,hairC:4,acc:0},top:'#c86a3a',pants:'#3a4a6a',shoes:'#5a3a2a',iris:'#4a7a5a',mouth:'smile'},
 jonah:{look:{skin:1,hair:6,hairC:2,acc:1},top:'#4a6a3a',pants:'#5a5040',shoes:'#3a2a1a',iris:'#5a4a3a',mouth:'flat',beanie:'#c8a040'},
 voss:{look:{skin:1,hair:4,hairC:5,acc:0},top:'#2a3a5a',coat:1,inner:'#f0ebe0',pants:'#2a2a34',shoes:'#1a1414',iris:'#3a4a6a',mouth:'flat',bigglasses:1},
 kowalski:{look:{skin:0,hair:2,hairC:3,acc:0},top:'#3a4a6a',pants:'#2a2a34',shoes:'#1a1414',iris:'#4a6a8a',mouth:'flat',cap:'#2a3a5a',keys:1},
 ezra:{look:{skin:4,hair:6,hairC:5,acc:1},top:'#6a5a3a',coat:1,inner:'#c8b898',pants:'#3a3a3a',shoes:'#3a2a1a',iris:'#3a2418',mouth:'smile',cat:1},
 lydia:{look:{skin:0,hair:4,hairC:3,acc:0},top:'#8a6a8a',coat:1,inner:'#f0e8d8',pants:'#4a4038',shoes:'#3a2a1a',iris:'#5a7a8a',mouth:'flat'},
 odell:{look:{skin:1,hair:2,hairC:4,acc:0},top:'#c84a5a',pants:'#3a3a44',shoes:'#3a2a1a',iris:'#4a6a4a',mouth:'grin',beehive:'#b8502a'},
 grace:{look:{skin:5,hair:0,hairC:0,acc:1},top:'#3a5a4a',coat:1,inner:'#e8e0d0',pants:'#2a2a34',shoes:'#2a2018',iris:'#3a2418',mouth:'flat',gloves:1},
 // students, baristas, the opening-night crowd and a tech, who don't say much in part A
 f1:{look:{skin:2,hair:0,hairC:0,acc:0},top:'#8a2a3a',pants:'#3a3a44',shoes:'#e8e4dc',mouth:'flat',backpack:'#3a5a8a'},
 f2:{look:{skin:0,hair:4,hairC:2,acc:0},top:'#c8a070',coat:1,inner:'#e8e0d0',pants:'#4a5a6a',shoes:'#5a4a3a',mouth:'smile',scarf:'#3a6a5a'},
 f3:{look:{skin:4,hair:1,hairC:0,acc:0},top:'#1a1a20',pants:'#1a1a20',shoes:'#1a1a20',mouth:'flat',headset:1},
 // part B: Nora in a pale gown from the costume shop, barefoot; the Brandts in their parlor
 noraC:{look:{skin:0,hair:1,hairC:1,acc:0},top:'#e8dcc0',pants:'#e8dcc0',shoes:'#f0c8a8',iris:'#4a6a5a',mouth:'flat'},
 carl:{look:{skin:0,hair:2,hairC:5,acc:0},top:'#6a5a3a',coat:1,inner:'#c8b890',pants:'#3a3a44',shoes:'#2a2018',iris:'#4a6a8a',mouth:'flat'},
 wade:{look:{skin:1,hair:0,hairC:3,acc:0},top:'#8a2a2a',pants:'#4a5a7a',shoes:'#e8e4dc',iris:'#4a6a8a',mouth:'flat'},
 lonnie:{look:{skin:2,hair:0,hairC:2,acc:0},top:'#5a6a5a',pants:'#5a6a5a',shoes:'#3a2a1a',iris:'#3a2418',mouth:'flat',cap:'#c8a040'}
};
// what the template lacks: a headset, a hood, a beanie, huge round glasses, a security cap and a ring of keys, a cat on the
// shoulder, a beehive, white cotton gloves, a backpack, a scarf
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.backpack&&dir==='up')R(8,24,12,14,F_.backpack,{sh:3});else if(F_.backpack&&dir!=='down')R(18,24,5,12,F_.backpack);
 if(F_.scarf&&dir!=='up'){R(8,22,12,4,F_.scarf);if(dir==='down')R(16,26,3,8,F_.scarf)}
 if(F_.hood){if(dir==='up')R(7,20,14,6,shade(F_.top,-.2));else R(8,22,12,3,shade(F_.top,-.25))}
 if(F_.gloves&&dir!=='up'){R(3,37,4,3,'#f4f4f0');R(21,37,4,3,'#f4f4f0')}
 if(F_.keys&&dir!=='up'){const x=dir==='down'?20:8;C(x+2,38,5,'#c8c8d0');C(x+2,38,3.5,F_.pants);for(let i=0;i<6;i++)R(x-2+i*1.5,41+(i%2),1,4,'#e8e4dc')}
 if(F_.bigglasses&&dir!=='up'){const gl=N?A.pallid:'#d8e8f0',fr='#2a2030';if(dir==='down'){for(const cx of[9,19]){C(cx,13,5.5,fr);C(cx,13,4,gl);C(cx,13,1.5,'#2a2030')}R(13,12,2,1,fr)}else{C(6,13,5,fr);C(6,13,3.6,gl);C(6,13,1.4,'#2a2030')}}
 if(F_.headset){if(dir==='down'){R(4,4,20,2,'#2a2a30');R(3,9,3,6,'#2a2a30');R(22,9,3,6,'#2a2a30');R(6,15,6,1,'#2a2a30');R(12,15,2,2,'#2a2a30')}else if(dir==='up')R(4,4,20,2,'#2a2a30');else{R(9,2,12,2,'#2a2a30');R(12,9,4,6,'#2a2a30');R(6,15,7,1,'#2a2a30')}}
 if(F_.beanie){const c=F_.beanie;if(dir==='side'){R(6,-1,17,8,c,{sh:3});R(6,6,17,2,shade(c,-.25))}else{R(5,-1,18,8,c,{sh:3});R(5,6,18,2,shade(c,-.25))}C(14,-2,2.5,shade(c,.3))}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3));R(12,1,4,3,'#c8a040')}}
 if(F_.beehive){const c=F_.beehive;E(14,-4,10,10,c);E(14,-10,7,6,shade(c,.12));E(12,-8,3,3,shade(c,.25));if(dir!=='up'){R(4,4,3,8,c);R(21,4,3,8,shade(c,-.2))}}
 if(F_.cat){const c='#8a8a90',x=dir==='side'?14:dir==='down'?17:3;if(dir!=='up'){E(x+4,22,6,4,c);C(x+8,18,4,c);R(x+5,13,2,3,c);R(x+10,13,2,3,c);R(x+6,17,1,1,'#e8c84a');R(x+9,17,1,1,'#e8c84a');R(x-2,22,3,8,c)}else{E(x+4,22,6,4,c);C(x+1,18,4,c)}}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(44,124,8,60,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in High Water and Phase Four): drawn pixel by pixel in a layer, then a light rim on
// the lit edges and a dark outline. Each sits on a lit backing (Quality bar, Rim and backing).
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
const stubble=(L,c,n=18,seed=981)=>{for(let i=0;i<n;i++)L.p(22+hsh(i,1,seed)*20,39+hsh(i,2,seed)*8,c)};
const shut=(L,t,w=6)=>{if(t)mouth(L,32,43,w,true);else L.r(32-(w>>1),44,w,1,MR)};
const glasses=(L,c,y=28)=>{for(const x of[20,36]){L.r(x,y,8,1,c);L.r(x,y+7,8,1,c);L.r(x,y,1,8,c);L.r(x+7,y,1,8,c)}L.r(28,y+2,8,1,c)};
const PORT={
// Nora Pike: eighteen, the lead; long brown hair pulled back loose, a grey cardigan, shadows under her eyes (she has
// stopped sleeping)
NORA:{bg:'#2a2636',f(L,t){const s='#f0c8a8',hc='#5a3a24',u='#6a6a7a';
 body(L,u);L.r(26,46,12,6,'#e8e0d0');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,16,7,hc);L.r(15,21,5,24,hc);L.r(44,21,5,24,sh(hc,-20));L.e(46,44,4,6,sh(hc,-20));L.tex(hc,sh(hc,-18),5);
 eye(L,21,29,'#4a6a5a',-1);eye(L,37,29,'#4a6a5a',1);L.r(21,36,6,1,'#b89890');L.r(37,36,6,1,'#b89890');L.r(22,37,4,1,'#c8a8a0');L.r(38,37,4,1,'#c8a8a0');
 brows(L,sh(hc,-30),25,1);nose(L,s);shut(L,t,6)}},
// Simon Reyes, the adjunct director: forties, a short dark beard going grey, a corduroy jacket, a director's tired squint
SIMON:{bg:'#302820',f(L,t){const s='#c89070',hc='#2a1e18',u='#8a6a42';
 body(L,u);L.r(26,46,12,6,'#e8e0d0');L.r(28,46,8,3,sh(s,-30));for(let y=50;y<64;y+=3)L.r(20,y,8,1,sh(u,-18));
 ears(L,s);head(L,32,33,15,15,s);L.e(32,20,15,6,hc);L.r(17,20,3,8,hc);L.r(44,20,3,8,hc);L.r(25,21,4,2,'#8a8a8a');L.tex(hc,sh(hc,22),4);
 L.e(32,44,11,6,hc);L.r(24,40,16,3,hc);L.p(28,45,'#8a8a8a');L.p(35,46,'#8a8a8a');L.p(31,48,'#8a8a8a');
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25,1);nose(L,s);wrinkles(L,s);if(t)mouth(L,32,42,6,true);else L.r(29,43,6,1,MR)}},
// Rosa Delgado, the stage manager: twenties, black clothes, her hair in a knot, a headset she never takes off
ROSA:{bg:'#26262e',f(L,t){const s='#a87050',hc='#1a1212',u='#1a1a20';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.e(32,11,7,5,hc);L.r(17,21,3,8,hc);L.r(44,21,3,8,hc);L.tex(hc,sh(hc,22),4);
 L.r(14,16,36,3,'#2a2a30');L.r(12,28,5,10,'#2a2a30');L.r(47,28,5,10,'#2a2a30');L.r(16,38,10,2,'#2a2a30');L.r(25,38,4,3,'#2a2a30');
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25,-1);nose(L,s);shut(L,t,6)}},
// Dev Anand, a cast member: twenty, a blue hoodie, an easy grin
DEV:{bg:'#24303a',f(L,t){const s='#9a6040',hc='#141010',u='#3a6a8a';
 body(L,u);L.r(22,46,20,6,sh(u,-20));L.r(26,50,1,8,'#e8e4dc');L.r(37,50,1,8,'#e8e4dc');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,16,7,hc);L.r(17,20,3,7,hc);L.r(44,20,3,7,hc);L.tex(hc,sh(hc,22),3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,25);nose(L,s);cheeks(L,sh(s,14));
 if(t)mouth(L,32,42,8,true);else{L.r(28,43,8,1,MR);L.p(27,42,MR);L.p(36,42,MR)}}},
// Maddie Quinn, a cast member: nineteen, long red hair, freckles, a rust sweater
MADDIE:{bg:'#3a2a24',f(L,t){const s='#f4d0b0',hc='#b8502a',u='#c86a3a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,17,8,hc);L.r(14,21,6,28,hc);L.r(44,21,6,28,sh(hc,-20));L.tex(hc,sh(hc,22),5);
 eye(L,21,29,'#4a7a5a',-1);eye(L,37,29,'#4a7a5a',1);brows(L,sh(hc,-30),25);nose(L,s);cheeks(L,'#f0a090');
 for(let i=0;i<12;i++)L.p(21+hsh(i,5,1311)*22,35+hsh(i,6,1311)*5,'#c8805a');
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,MR);L.p(27,43,MR);L.p(36,43,MR)}}},
// Jonah Abernathy, a cast member and the light board's other hand: twenty, curly brown hair under a mustard beanie,
// wire glasses
JONAH:{bg:'#2a302a',f(L,t){const s='#e8b898',hc='#6a4a2a',u='#4a6a3a',bn='#c8a040';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);for(const[x,y]of[[18,24],[46,24],[17,30],[47,30]])L.e(x,y,4,4,hc);L.e(32,18,17,10,bn);L.r(15,22,34,4,sh(bn,-24));L.tex(bn,sh(bn,-20),3);L.e(32,8,4,3,sh(bn,20));
 eye(L,21,29,'#5a4a3a',-1);eye(L,37,29,'#5a4a3a',1);glasses(L,'#8a7a5a');brows(L,hc,26);nose(L,s);shut(L,t,6)}},
// Harriet Voss, dean of students: sixties, a grey bob, a navy suit, and very large, very round glasses (her weird trait)
'DEAN VOSS':{bg:'#262a36',f(L,t){const s='#f0c8b0',hc='#b8b8c0',u='#2a3a5a';
 body(L,u);L.r(26,46,12,8,'#f0ebe0');L.r(28,46,8,3,sh(s,-30));L.e(40,54,3,3,'#c8a040');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,22,18,9,hc);L.r(14,22,6,16,hc);L.r(44,22,6,16,sh(hc,-18));L.tex(hc,'#d8d8e0',3);
 for(const cx of[24,40]){L.e(cx,32,9,9,'#2a2030');L.e(cx,32,7.5,7.5,'#d8e8f0')}L.r(31,31,2,2,'#2a2030');
 eye(L,21,29,'#3a4a6a',-1);eye(L,37,29,'#3a4a6a',1);brows(L,sh(hc,-50),21);nose(L,s,39);wrinkles(L,s);if(t)mouth(L,32,44,6,true);else L.r(29,45,6,1,MR)}},
// Officer Kowalski, campus security: fifties, a blond buzz cut under a navy cap, a mustache, a jaw like a cinder block
KOWALSKI:{bg:'#24283a',f(L,t){const s='#f0b898',u='#3a4a6a',cap='#2a3a5a';
 body(L,u);L.r(26,46,12,5,sh(u,20));L.r(28,46,8,3,sh(s,-30));L.r(38,52,6,5,'#c8a040');
 ears(L,s);head(L,32,34,16,15,s);L.e(32,20,17,7,cap);L.r(13,23,38,3,sh(cap,-24));L.r(29,15,6,5,'#c8a040');
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);brows(L,'#c8a860',27,-1);nose(L,s,37);L.r(24,40,16,3,'#c8a860');wrinkles(L,s);
 if(t)mouth(L,32,44,8,true);else L.r(28,44,8,1,MR)}},
// Ezra Finch, the bookseller: seventies, white curls, a tweed jacket, half-moon glasses, a grey cat on his shoulder that
// looks at you (his weird trait)
EZRA:{bg:'#2e2a22',f(L,t){const s='#7a4a2c',hc='#e8e4dc',u='#6a5a3a',cat='#8a8a90';
 body(L,u);L.r(26,46,12,6,'#c8b898');L.r(28,46,8,3,sh(s,-20));
 L.e(50,46,10,8,cat);L.e(52,38,7,6,cat);L.r(47,30,3,5,cat);L.r(55,30,3,5,cat);L.p(50,37,'#e8c84a');L.p(54,37,'#e8c84a');L.p(52,40,'#e8a0a0');L.tex(cat,sh(cat,-20),4);
 ears(L,s);head(L,30,33,14,15,s);for(const[x,y]of[[18,22],[24,18],[32,17],[40,19],[45,24],[16,28],[46,29]])L.e(x,y,4,4,hc);
 eye(L,19,30,'#3a2418',-1);eye(L,35,30,'#3a2418',1);L.r(18,33,8,1,'#c8a040');L.r(34,33,8,1,'#c8a040');L.r(26,33,8,1,'#c8a040');brows(L,hc,27);nose(L,s,38);wrinkles(L,s);
 if(t)mouth(L,30,43,6,true);else{L.r(27,44,6,1,MR);L.p(26,43,MR);L.p(33,43,MR)}}},
// Lydia Brandt, the donor family's daughter: fifties, blond going grey, a lavender cardigan, pearls, polite and wary
LYDIA:{bg:'#2e2836',f(L,t){const s='#f4d0b8',hc='#d8c090',u='#8a6a8a';
 body(L,u);L.r(26,46,12,6,'#f0e8d8');for(let x=25;x<40;x+=2)L.p(x,52+((x-25)%4?0:1),'#f4f4f0');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,16,8,hc);L.r(15,21,5,16,hc);L.r(44,21,5,16,sh(hc,-20));L.tex(hc,'#c8c0b8',4);
 eye(L,21,29,'#5a7a8a',-1);eye(L,37,29,'#5a7a8a',1);brows(L,sh(hc,-50),25);nose(L,s);wrinkles(L,s);shut(L,t,6)}},
// Bev Odell, who keeps the inn: sixties, red hair piled up in a towering beehive (her weird trait), a red cardigan, a grin
'MRS. ODELL':{bg:'#3a2428',f(L,t){const s='#f0c0a0',hc='#b8502a',u='#c84a5a';
 body(L,u);L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,38,13,13,s);L.e(32,16,16,16,hc);L.e(32,4,11,8,sh(hc,10));L.e(28,8,4,4,sh(hc,26));L.r(17,26,4,10,hc);L.r(43,26,4,10,sh(hc,-18));L.tex(hc,sh(hc,-18),4);
 eye(L,22,35,'#4a6a4a',-1);eye(L,36,35,'#4a6a4a',1);brows(L,sh(hc,-30),31);nose(L,s,41);cheeks(L,'#f0908a');
 if(t)mouth(L,32,46,10,true);else{L.r(26,47,12,2,WH);L.r(26,46,12,1,MR);L.r(26,49,12,1,MR)}}},
// Grace Oyelaran, the college archivist: fifties, close-cropped grey hair, tortoiseshell glasses, a green cardigan
GRACE:{bg:'#24302a',f(L,t){const s='#4e2f1f',hc='#a8a8a8',u='#3a5a4a';
 body(L,u);L.r(26,46,12,6,'#e8e0d0');L.r(28,46,8,3,sh(s,-10));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,15,6,hc);L.r(17,20,3,6,hc);L.r(44,20,3,6,hc);L.tex(hc,'#c8c8c8',3);
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);glasses(L,'#6a3a1a');brows(L,hc,25);nose(L,s);shut(L,t,6)}},
// Carl Brandt, Lydia's brother: sixties, big, grey hair cut short, a canvas barn coat with a corduroy collar
CARL:{bg:'#2e2a22',f(L,t){const s='#ecc0a0',hc='#9aa0a6',u='#6a5a3a';
 body(L,u);L.r(22,46,20,6,'#8a6a3a');L.r(28,46,8,3,sh(s,-30));
 ears(L,s);head(L,32,33,16,16,s);L.e(32,19,16,6,hc);L.r(16,19,3,8,hc);L.r(45,19,3,8,hc);L.tex(hc,sh(hc,20),4);
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);brows(L,sh(hc,-30),26,-1);nose(L,s,37);wrinkles(L,s);cheeks(L,'#e0907a');
 if(t)mouth(L,32,43,8,true);else L.r(28,44,8,1,MR)}},
// Wade, the younger man with the ball bat in the Brandt parlor: a red flannel shirt, a blond crew cut, stubble
WADE:{bg:'#302424',f(L,t){const s='#e9b98f',hc='#d8b25a',u='#8a2a2a';
 body(L,u);for(let x=18;x<46;x+=6)L.r(x,50,1,14,sh(u,-24));L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(32,20,15,5,hc);L.r(18,20,3,5,hc);L.r(43,20,3,5,hc);L.tex(hc,sh(hc,-20),3);
 eye(L,21,29,'#4a6a8a',-1);eye(L,37,29,'#4a6a8a',1);brows(L,sh(hc,-40),25,-1);nose(L,s);stubble(L,sh(hc,-30),14);
 if(t)mouth(L,32,42,6,true);else L.r(29,43,6,1,MR)}},
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a shut movie house's projection booth (spec 033) =================
// He sits at the rewind bench (back room layout, spec 013). Behind him the booth: painted cinder block, the dead projector
// on its pedestal with its two big reels, a stack of film cans, a bare bulb on a cord, and the port window looking out
// over the dark auditorium to a screen with nothing on it, far off.
const booth={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  R(0,0,VW,fy,'#3a3438');for(let y=0;y<fy;y+=10)for(let x=(y/10%2)*12;x<VW;x+=24){R(x,y,23,9,'#423c40');R(x,y,23,1,'#4a4448')}
  // the port window: the auditorium in the dark, rows of seat backs catching a little light, the blank screen far off
  const wx=mid+52,wy=30,ww=62,wh=44;R(wx-5,wy-5,ww+10,wh+10,'#1e1a1e');R(wx,wy,ww,wh,'#08060a');R(wx+12,wy+6,38,16,'#2a2830');R(wx+13,wy+7,36,14,'#3a3840');
  for(let j=0;j<4;j++)for(let x=wx+4+(j%2)*3;x<wx+ww-4;x+=6)R(x,wy+wh-6-j*5,4,3,'#1e141a');R(wx+ww/2-1,wy,2,wh,'#1e1a1e');
  // the bare bulb on its cord, swaying a little
  const bx=mid+48+Math.sin(now/1300)*2;R(bx,0,1,24,'#1a1418');R(bx-3,22,7,5,'#5a5a60');c.fillStyle=CR.lamp('#fff4d0','middle');c.beginPath();c.arc(bx,30,4,0,6.283);c.fill();
  c.fillStyle='rgba(255,240,200,.07)';c.beginPath();c.arc(bx,30,60,0,6.283);c.fill();
  // the dead projector: a pedestal, the lamp house, the lens toward the port, two big reels
  const px=mid-118;R(px+26,fy-70,22,70,'#2a2a30');R(px+10,fy-6,54,6,'#1e1e22');R(px,fy-110,70,40,'#3a4a42');R(px+2,fy-108,66,4,'#4a5a52');R(px+66,fy-96,16,10,'#2a2a30');R(px+80,fy-94,6,6,'#5a6a7a');
  for(const[cx,cy]of[[px+16,fy-130],[px+54,fy-128]]){c.fillStyle='#5a5a60';c.beginPath();c.arc(cx,cy,20,0,6.283);c.fill();c.fillStyle='#2a2a30';c.beginPath();c.arc(cx,cy,16,0,6.283);c.fill();c.fillStyle='#5a5a60';c.beginPath();c.arc(cx,cy,4,0,6.283);c.fill();for(let i=0;i<3;i++){const a=i*2.09;R(cx+Math.cos(a)*9-1,cy+Math.sin(a)*9-1,3,3,'#5a5a60')}}
  // film cans stacked by the wall
  const fx=mid+76;for(let i=0;i<5;i++){const y=fy-8-i*8,x=fx+(i%2)*2;R(x,y,30,7,'#8a8a90');R(x,y,30,1,'#b8b8c0');R(x+10,y+2,10,3,'#c8b898')}
  R(0,fy-4,VW,VH,'#2a2426')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the concrete floor, then the rewind bench where the desk would be: a reel on its spindle, a splicer, a can lid
  R(0,fy,VW,VH-fy,'#4a4446');for(let i=0;i<60;i++)R(hsh(i,8,1321)*VW,fy+hsh(i,9,1321)*(VH-fy),2,1,'#3a3436');
  R(mid-120,fy,240,12,'#5a4a3a');R(mid-120,fy,240,2,'#7a6a5a');R(mid-120,fy+12,240,3,'#2a2018');R(mid-6,fy+15,12,VH-fy-15,'#3a3436');
  c.fillStyle='#8a8a90';c.beginPath();c.arc(mid-80,fy-8,12,0,6.283);c.fill();c.fillStyle='#3a3a40';c.beginPath();c.arc(mid-80,fy-8,9,0,6.283);c.fill();R(mid-81,fy-9,3,3,'#c8c8d0');
  R(mid+56,fy-8,26,8,'#6a6a70');R(mid+60,fy-10,18,2,'#c8c8d0');R(mid+90,fy-3,22,3,'#8a8a90')}
};

return{paint,props,folk,portraits,fx,booth,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 7; spec 033): the fall play's printed program, folded once, cream paper with a
// velvet plum band and the theater's name, and on the cover no author's name at all, only a blank line where one goes.
registerKeepsake('ghost-light',{w:22,h:28,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,22,28,5,()=>{kShadow(22,28);
  R(0,1,21,27,D);R(1,2,19,25,'#efe6cf');R(1,2,19,6,'#9a4fd0');R(1,7,19,1,'#6a2a8a');R(19,2,1,25,'#d8cca8');
  // two little rows of letter marks in the band (the theater's name, too small to read), a mask shape, the blank byline
  for(let i=0;i<7;i++)R(3+i*2,4,1,2,'#f4ecd8');R(9,11,4,4,'#2a2030');R(10,12,1,1,'#efe6cf');R(12,12,1,1,'#efe6cf');R(10,14,3,1,'#efe6cf');
  for(let j=0;j<2;j++)R(4,18+j*2,13-j*4,1,'#8a7a6a');R(5,24,11,1,'#c8b898');
  R(1,27,19,1,'#c8b898')});
 drawPin(x+10,y+1,'#9a4fd0')}});
