// Black Lantern · cases/sunrise-service-art.js · Sunrise Service's art (spec 029 part A, Dec 3, 2026). Exposes window.SSA.
// Art for this case only (Bible, Art, Direction: one case, one set of art); never reuse it in another case.
// Generic pieces come from the Shared Shelf (engine/shelf.js: v1, the main street, houses, interiors, spring kits, the
// steeple Still Life drew first, and kits 18 and 19, which this case draws first: the church front, pews and the aisle
// runner, the pulpit, headstones, the iron gate, dogwood and redbud), painted with Black Lantern's palette. This file adds
// the case's own pieces: Little Zion's name board and its bell, the church's back wall, the other church (the same room
// older and unpainted, in pallid light), the crossroads' feed store, fire hall and café, the Moss house and the
// parsonage, the old cedar, the rooms, the townsfolk on the map and in the dialog box, Big Hat's briefing place (a shut
// fireworks stand) and the keepsake. Season 2's yellow creep goes on top from creep.js (window.BLC): early to middle
// here, middle on the far side of the door.
// Early spring in the Ozarks (spec 029, Art): grey-green hills, dogwood and redbud in bloom, red clay roads, white
// clapboard; at night, a few porch lights and the church's lit windows on the ridge. No autumn, winter or summer pieces.
//
//   SSA.paint(M)             the map's still layer -> {c, glows}; SSA.props(M) its standing pieces, sorted with people
//   SSA.folk(id, dir, idle, M)  a townsperson's map sprite -> {c, ax, ay}
//   SSA.portraits            speaker name -> (ctx, mouth) drawing the 64 x 64 talking portrait
//   SSA.fx(ctx, o)           light and air after the light pass: drifting petals by day, chimney smoke, the other church's
//                            pallid air and dust, the back door's light when it opens wrong, then the yellow creep
//   SSA.stand                Big Hat's briefing place: {back, lift, front} (engine.js bigHatScene)
//
// Sunrise Service's accent colors (spec 029, Art; Bible, Art, Palette and Season 2 look), on top of the base palette:
const SS_ACCENT={dogwood:'#f4f0e6',redbud:'#e58fc0',clay:'#a4552f',hill:'#6a7a5a',cedar:'#2e4a3e',pallid:'#e6da8c',tarnished:'#b0962e',glow:'#f4eebc',sky:'#cfe0e8',bare:'#77716a'};
window.SSA=(()=>{
const K=SHELF,T=16,S=.5,{F,shade,hsh,RGB}=K,A=SS_ACCENT,CR=window.BLC;
const ART={};
const get=(k,spec)=>ART[k]||(ART[k]=K.prop(spec(),S));
const isNight=M=>M.light==='night';
const lvl=M=>M.creep||'earlyMid';
const rgba=(h,a)=>{const[r,g,b]=RGB(h);return`rgba(${r},${g},${b},${a})`};
// the creep in the lamps and lit windows at night: the Shelf's glass and lamp colors swapped while a layer is drawn
function withCreep(M,fn){const P=K.pal();if(!isNight(M))return fn();const g0=P.glass,l0=P.light;P.glass=CR.lamp(g0,lvl(M));P.light=CR.lamp(l0,lvl(M));try{return fn()}finally{P.glass=g0;P.light=l0}}
// the other church's wood: the Shelf's wood slots swapped for bare grey boards while its pieces are made
function bare(fn){const P=K.pal(),o={wood:P.wood,woodDark:P.woodDark,cloth:P.cloth};P.wood=A.bare;P.woodDark='#4a4640';P.cloth='#6a5a3a';try{return fn()}finally{Object.assign(P,o)}}
// a soft spring sky (day) or a deep blue-black one (night)
function sky(g,x0,x1,y0,y1,N){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,N?'#0c1020':'#9ab8d4');gr.addColorStop(1,N?'#262c44':A.sky);g.fillStyle=gr;g.fillRect(x0,y0,x1-x0,y1-y0)}
// far Ozark ridges, grey-green, flecked with dogwood white and redbud pink by day
function hills(g,x0,x1,fb,N,seed=0){for(const[h0,amp,col,ncol]of[[20,6,'#8a9a84','#2a3040'],[12,4,A.hill,'#1e2432']])for(let x=x0;x<x1;x++){const h=h0+Math.sin((x+seed)/41)*amp+Math.sin((x+seed)/13)*2;F(g,x,fb-h,1,h,N?ncol:col);
  if(!N&&hsh(x,h0,711)<.05)F(g,x,fb-h+2+((hsh(x,1,712)*(h-4))|0),1,1,hsh(x,2,712)<.5?A.dogwood:A.redbud)}}

// ================= GROUND =================
const clay=(x,y)=>{const n=hsh(x>>1,y>>1,701);if(hsh(x,y,702)<.012)return'#c8b8a0';if(((x>>2)+(y>>2)*3)%13===0&&hsh(x>>2,y>>2,703)<.4)return'#8a3e22';return n<.3?'#9a4c2a':n>.85?'#b2623a':A.clay};
const GP={g:(x,y)=>K.springGrass(x,y,T,false),r:clay,z:(x,y)=>hsh(x>>1,y>>1,704)<.2?K.springGrass(x,y,T,false):shade(clay(x,y),.06),
 e:(x,y)=>K.dryDirt(x,y,T,true),a:(x,y)=>K.asphalt(x,y,T),
 ',':(x,y)=>(x%32===0||y%32===0)?'#86827a':['#a8a39a','#a29d94','#aea99f'][(hsh(x>>1,y>>1,705)*3)|0],
 n:(x,y)=>K.floor(x,y,T,'lino'),c:(x,y)=>K.floor(x,y,T,'carpet'),v:(x,y)=>K.floor(x,y,T,'tile'),w:(x,y)=>K.floor(x,y,T,'wood'),
 o:(x,y)=>{const r=(y/5)|0,off=(hsh(r,0,706)*40)|0;if(y%5===4||((x+off)%27===0))return'#33302c';if(hsh(x>>1,y,707)<.03)return'#86807a';return['#6a665e','#625e57','#706b63','#5c5852'][(hsh(((x+off)/27)|0,r,708)*4)|0]}};
const SOFT=new Set('gzr'.split(''));
const at=(M,x,y)=>{const r=M.ground[y];return r?r[x]:undefined};

// ================= THE STILL LAYER =================
const still={};
function paint(M){
 const key=M.id+M.light+M.ph+(M.pieces.some(p=>p.ajar)?'b':'a');if(still[key])return still[key];
 return withCreep(M,()=>{
 const W=M.w*T,H=M.h*T,c=K.mk(W,H),g=c.getContext('2d'),img=g.createImageData(W,H),d=img.data,glows=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const tx=(x/T)|0,ty=(y/T)|0;let ch=at(M,tx,ty);
  if(SOFT.has(ch)){const jx=Math.min(W-1,Math.max(0,x+((hsh(x>>1,y>>1,61)*5)|0)-2)),jy=Math.min(H-1,Math.max(0,y+((hsh(x>>1,y>>1,62)*5)|0)-2)),jc=at(M,(jx/T)|0,(jy/T)|0);if(SOFT.has(jc))ch=jc}
  const col=(GP[ch]||GP.g)(x,y),v=RGB(col),i=(y*W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}
 g.putImageData(img,0,0);
 // the highway's center line and edges, a curb where the concrete meets it
 for(let ty=0;ty<M.h;ty++)for(let tx=0;tx<M.w;tx++){const a=at(M,tx,ty),b=at(M,tx,ty+1);
  if(a===','&&b==='a'){F(g,tx*T,ty*T+T-2,T,1,'#c8c4bc');F(g,tx*T,ty*T+T-1,T,1,'#3a3846')}
  if(a==='a'&&b==='a'&&at(M,tx,ty+2)==='a'){for(let x=0;x<T;x++)if(((tx*T+x)>>3)%2===0)F(g,tx*T+x,ty*T+T+7,1,2,'#d6a43a')}
  if(a==='a'&&b==='e')F(g,tx*T,ty*T+T-2,T,1,'#d8d4c8')}
 // soft shadows under the standing pieces
 M.pieces.filter(p=>PROPK.has(p.k)&&!NOSHADOW.has(p.k)).forEach(p=>{const cx=(p.x+p.w/2)*T+2,cy=(p.y+p.h)*T-2,rx=Math.max(5,p.w*T*.42);
  g.fillStyle='rgba(40,40,60,.22)';g.beginPath();g.ellipse(cx,cy,rx,Math.max(2.5,rx*.28),0,0,6.283);g.fill()});
 M.pieces.filter(p=>STILL[p.k]).sort((a,b)=>(BACK.has(a.k)?-99:a.y+a.h)-(BACK.has(b.k)?-99:b.y+b.h)).forEach(p=>STILL[p.k](g,p,M,glows));
 return still[key]={c,glows}});
}
const BACK=new Set(['room','skyline','churchback']);
const pbox=p=>({x0:p.x*T,x1:(p.x+p.w)*T,y0:p.y*T,fb:(p.y+p.h)*T,w:p.w*T});
const shadowBelow=(g,x0,x1,fb)=>{g.fillStyle='rgba(30,30,50,.28)';g.fillRect(x0+3,fb,x1-x0,3);g.fillStyle='rgba(30,30,50,.14)';g.fillRect(x0+5,fb+3,x1-x0-2,2)};
function signOn(g,rect,lines,col,ink,k=1){const[x,y,w,h]=rect,inner=K.signBlank(g,x,y,w,h,col);const L=[].concat(lines),lh=6*k,top=Math.round(inner[1]+(inner[3]-L.length*lh+k)/2);
 L.forEach((t,i)=>{const tw=K.signWidth(t,k);K.signText(g,t,Math.round(inner[0]+(inner[2]-tw)/2),top+i*lh,i?shade(ink,.25):ink,k)})}
// a porch light by a door: lit at night (creep-tinted), it glows
function porchLight(g,x,y,M,glows){F(g,x,y,4,5,'#2a2030');F(g,x+1,y+1,2,3,isNight(M)?CR.lamp('#fff2b8',lvl(M)):'#d8d0a8');if(isNight(M))glows.push([x+2,y+3,T*1.2,.45])}
// a tall arched window in a wall: plain glass by day (the sky in it), lit at night (creep-tinted), or only dark
function archWin(g,x,y,w,h,mode,glows,M){const fr='#3a3036',gl=mode==='lit'?CR.lamp('#f0c870',lvl(M)):mode==='dark'?'#1a1820':'#8aa4bc';
 F(g,x-1,y+w/2,w+2,h-w/2+1,fr);g.fillStyle=fr;g.beginPath();g.arc(x+w/2,y+w/2,w/2+1,Math.PI,0);g.fill();
 F(g,x,y+w/2,w,h-w/2,gl);g.fillStyle=gl;g.beginPath();g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.fill();
 if(mode==='day'){F(g,x+1,y+w/2,1,h*.5,'#c8dcec');F(g,x,y+h*.7,w,h*.3,'#6a8a5a')}
 F(g,x+w/2-.5,y+1,1,h-1,fr);F(g,x,y+h*.45,w,1,fr);F(g,x-2,y+h,w+4,2,'#e8e2d4');
 if(mode==='lit')glows.push([x+w/2,y+h/2,T*1.1,.35])}
const STILL={
 // ---- the old ridge (part B): the hour before a sunrise the wrong color, low hills, a pale band coming up ----
 farsky(g,p,M,glows){const{x0,x1,fb}=pbox(p),cols=['#0a0c18','#141426','#2a2a34','#5a5640','#a89c68','#e6da8c'];for(let i=0;i<cols.length;i++){const a=Math.round(fb*i/cols.length),b=Math.round(fb*(i+1)/cols.length);F(g,x0,a,x1-x0,b-a,cols[i]);for(let x=x0;x<x1;x+=2)F(g,x,b-1,1,1,cols[Math.min(cols.length-1,i+1)])}
  for(let i=0;i<14;i++)F(g,x0+hsh(i,1,781)*(x1-x0),hsh(i,2,781)*fb*.35,1,1,'#6a6a7a');
  for(let x=x0;x<x1;x++){const h=6+Math.round(5*Math.sin(x*.05)+3*Math.sin(x*.13+1));F(g,x,fb-h,1,h,'#1a1e1a')}glows.push([(x0+x1)/2,fb-8,T*5,.35])},
 // the other church's vestry door (part B): narrow, grey boards; ajar on the last night, white noon light round it
 vestry(g,p,M,glows){const x=p.x*T,y=p.y*T,ajar=!!p.ajar;F(g,x+2,y-6,T-2,2*T+6,'#2a2030');F(g,x+3,y-4,T-4,2*T+4,ajar?'#5a564e':'#4a463e');F(g,x+5,y,T-8,8,'#3a3630');F(g,x+5,y+12,T-8,10,'#3a3630');F(g,x+4,y+14,2,2,'#8a8478');
  if(ajar){F(g,x+2,y-4,2,2*T+4,'#fff8e0');F(g,x+2,y+2*T-2,T-4,2,'#fff8e0');glows.push([x+4,y+T,T*1.1,.45])}},
 // ---- outdoors: the sky and the hills behind ----
 skyline(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M);sky(g,x0,x1,0,fb,N);hills(g,x0,x1,fb,N,M.w*7);
  // over the crossroads, Little Zion small on the ridge above the road, lit at night
  if(M.id==='crossroads'){const cx=19.5*T,by=fb-14;F(g,cx-9,by-8,18,9,N?'#c8c0b0':'#f0ece2');for(let i=0;i<6;i++)F(g,cx-9+i*1.5,by-8-i,18-i*3,1,N?'#3a3a48':'#6a6a74');
   F(g,cx-2,by-22,4,12,N?'#c8c0b0':'#f0ece2');for(let i=0;i<6;i++)F(g,cx-2+i*.35,by-28+i,4-i*.7,1,'#5a5a64');
   for(const dx of[-6,-2,3])F(g,cx+dx,by-6,2,4,N?CR.lamp('#f0c870',lvl(M)):'#6a7a8a');if(N)glows.push([cx,by-4,T*1.4,.4])}},
 // ---- the crossroads ----
 feed(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),dx=p.door*T+8,rt=fb-74,rb=fb-48;
  K.roof(g,x0,x1,rt,rb,'#5a5a62',T,3);K.wall(g,x0,x1,rb,fb,'batten','#8a3a2a',T);F(g,x0,rb,x1-x0,2,'rgba(20,13,22,.35)');
  signOn(g,[x0+10,rb+4,x1-x0-20,9],'TACKETT FEED & SEED','#e8e0c8','#7a2a1e');
  K.door(g,dx,fb-1.2*T,fb,'#5a3424',T,true);
  for(const wx of[x0+12,x1-30])glows.push(K.windowPane(g,wx,rb+18,16,12,T,false));if(N)glows.length-=2;
  // a loading dock with feed sacks on it, a chick-days card in the window
  F(g,x1-42,fb-8,36,8,'#6a5a4a');F(g,x1-42,fb-8,36,1,'#8a7a6a');for(let i=0;i<4;i++){F(g,x1-40+i*8,fb-15-(i%2)*3,7,7+(i%2)*3,'#d8ccaa');F(g,x1-40+i*8,fb-12-(i%2)*3,7,1,'#a8402e')}
  F(g,x0+14,rb+20,8,6,'#f4ecb0');
  CR.sign(g,'chalk',x0+4,fb-12,{shape:1});shadowBelow(g,x0,x1,fb)},                 // the creep: a chalk mark low on the boards
 firehall(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M),top=fb-66;
  K.cinderBlock(g,x0,x1,top,fb,T,{painted:'#d8d0c0',cap:true});
  signOn(g,[x0+6,top+5,x1-x0-12,15],['BELLWETHER','VOL. FIRE DEPT.'],'#a8302a','#f4ecd8');
  const bx=x0+22,bw=64,bt=fb-46;F(g,bx-2,bt-2,bw+4,48,'#4a4a52');
  if(!N){F(g,bx,bt,bw,46,'#1e1c24');F(g,bx,bt,bw,6,'#c8c0b0');for(let y=bt;y<bt+6;y+=2)F(g,bx,y,bw,1,'#a8a090');
   // the truck nose in the open bay
   F(g,bx+8,bt+12,48,32,'#c0302a');F(g,bx+8,bt+12,48,3,'#e04a3a');F(g,bx+12,bt+16,40,10,'#2a3a4a');F(g,bx+12,bt+16,40,2,'#6a8aa0');F(g,bx+10,bt+30,44,6,'#d8d4cc');for(let x=bx+12;x<bx+52;x+=3)F(g,x,bt+31,1,4,'#8a8a90');
   F(g,bx+10,bt+38,8,4,'#f4e8a0');F(g,bx+46,bt+38,8,4,'#f4e8a0');F(g,bx+26,bt+10,12,3,'#e04a3a')}
  else{for(let y=bt;y<fb;y+=4){F(g,bx,y,bw,3,'#b8b0a0');F(g,bx,y+3,bw,1,'#8a8478')}}
  glows.push(K.windowPane(g,x1-24,fb-40,14,14,T,false));if(N)glows.pop();
  CR.sign(g,'playbill',x1-22,fb-38,{w:8,h:10,glass:true});                          // the creep: a playbill in the window
  shadowBelow(g,x0,x1,fb)},
 cafe(g,p,M,glows){const{x0,x1,fb}=pbox(p),N=isNight(M);const s=K.storefront(g,x0,x1,fb-4.3*T,fb,T,{col:'#4a6a8a',door:p.door*T+8,upper:false,trim:'#e8e2d4'});
  signOn(g,s.sign,'MAYHAW CAFE','#f0e6c8','#2a4a6a');if(!N)s.glows.forEach(gl=>glows.push(gl));
  // a little porch roof on two posts; the creep's yellow ribbon tied round the right one
  K.awning(g,x0+4,x1-4,fb-1.7*T,T);F(g,x0+6,fb-1.7*T+6,2,1.7*T-6,'#e8e2d4');F(g,x1-8,fb-1.7*T+6,2,1.7*T-6,'#e8e2d4');CR.sign(g,'ribbon',x1-10,fb-18);
  shadowBelow(g,x0,x1,fb)},
 // ---- the ridge: Little Zion's front (Shelf church front, Shelf steeple) and its bell ----
 church(g,p,M,glows){const{x0,x1}=pbox(p),N=isNight(M),fb=(p.y+p.h)*T,top=fb-96;
  const cf=K.churchFront(g,x0,x1,top,fb,T,{lit:N,col:'#ece6d8',doorCol:'#7a3a2a'});cf.glows.forEach(gl=>glows.push(gl));
  const st=get('steeple',()=>K.steeple('wood')),sx=Math.round(cf.ridge[0]-st.ax),sy=Math.round(cf.ridge[1]+18-st.ay);g.drawImage(st.c,sx,sy);
  // the bell in the belfry
  const bx=cf.ridge[0],by=cf.ridge[1]+18-36;F(g,bx-3,by+1,6,5,'#8a6a2a');F(g,bx-2,by,4,1,'#8a6a2a');F(g,bx-4,by+5,8,1,'#6a4a1a');F(g,bx-2,by+1,1,4,'#c8a050');F(g,bx,by+6,1,1,'#4a3a1a');
  porchLight(g,cf.door[1]+4,fb-30,M,glows);shadowBelow(g,x0,x1,fb)},
 // ---- the graveyard: the church's back wall, the woods beyond ----
 churchback(g,p,M,glows){const W=M.w*T,N=isNight(M),{x0,x1,fb}=pbox(p);sky(g,0,W,0,3*T,N);
  for(let x=0;x<W;x++){const h=34+Math.sin(x/17)*5+Math.sin(x/5)*2;F(g,x,3*T-h+20,1,fb-(3*T-h+20),N?'#141a1c':shade(A.cedar,.12));if(hsh(x,3,713)<.05&&!N)F(g,x,3*T-h+24,1,2,A.dogwood)}
  const rb=fb-50;K.roof(g,x0,x1,4,rb,'#5a5a64',T,5);K.wall(g,x0,x1,rb,fb,'siding','#ece6d8',T);F(g,x0,rb,x1-x0,2,'rgba(20,13,22,.35)');
  for(const wx of[x0+28,x0+74,x1-58])archWin(g,wx,rb+8,10,26,N?'lit':'day',glows,M);
  const dx=17*T+8;K.door(g,dx,fb-1.1*T,fb,'#6a4a3a',T);F(g,dx-12,fb-2,24,2,'#a8a49a');F(g,dx-14,fb,28,3,'#8a867e');porchLight(g,dx+10,fb-1.4*T,M,glows);
  shadowBelow(g,x0,x1,fb)},
 stonewall(g,p,M){const top=p.y*T+3;K.stoneWall(g,0,14*T,top,T);K.stoneWall(g,16*T,M.w*T,top,T)},
 // ---- the Moss house: white frame, a porch with a swing ----
 mosshouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p),dx=p.door*T+8,eave=y0+40;
  K.roof(g,x0,x1,y0+4,eave,'#4a4e5a',T,8,true);K.wall(g,x0,x1,eave,fb,'siding','#e8e2d6',T);F(g,x0,eave,x1-x0,2,'rgba(20,13,22,.35)');
  for(const wx of[x0+14,x0+38,x1-52,x1-28]){if(Math.abs(wx+6-dx)<14)continue;glows.push(K.windowPane(g,wx,eave+12,12,16,T,true));F(g,wx-3,eave+12,2,16,'#3a5a4a');F(g,wx+13,eave+12,2,16,'#3a5a4a')}
  if(isNight(M))glows.splice(glows.length-3,3);
  K.door(g,dx,fb-1.05*T,fb,'#3a5a4a',T);K.porch(g,x0+8,x1-8,fb,T,{roof:true,stepX:dx});
  // the porch swing on its chains
  F(g,x0+20,fb-22,22,1,'#3a3030');F(g,x0+20,fb-22,1,10,'#3a3030');F(g,x0+41,fb-22,1,10,'#3a3030');F(g,x0+19,fb-12,24,3,'#e8e2d6');F(g,x0+19,fb-16,24,4,'#d8d2c6');
  porchLight(g,dx+12,fb-1.3*T,M,glows);shadowBelow(g,x0,x1,fb)},
 // ---- the parsonage: a brick ranch with shutters, by day ----
 parsonhouse(g,p,M,glows){const{x0,x1,y0,fb}=pbox(p);const r=K.ranchHouse(g,x0,x1,y0+8,y0+44,fb,T,{wall:'brick',roofCol:'#4a4a54',door:p.door*T+8,curtains:true,shutters:'#2a3a4a',doorCol:'#e8e2d4',seed:4,chim:true});
  r.glows.forEach(gl=>glows.push(gl));F(g,p.door*T-4,fb-2,24,2,'#a8a49a');shadowBelow(g,x0,x1,fb)},
 garden(g,p){const{x0,x1,y0,fb}=pbox(p);for(let y=y0+3;y<fb-2;y+=6){F(g,x0+2,y,x1-x0-4,4,'#6a4a30');F(g,x0+2,y,x1-x0-4,1,'#8a6a48');for(let x=x0+6;x<x1-4;x+=7)F(g,x,y-1,2,2,'#6a9a3a')}
  for(const[k,x]of[[0,x0+4],[1,x0+40],[2,x0+76]]){F(g,x,y0,1,7,'#8a7a5a');F(g,x+1,y0,4,3,['#c8302e','#e8c840','#3a7ac8'][k])}},
 // ---- interiors ----
 room(g,p,M,glows){const W=M.w*T,H=M.h*T,kind={vestibule:['plain','#ece6d6'],sanctuary:['plain','#ece6d6'],otherchurch:['bare',A.bare],fellowship:['plain','#d8d0b8'],churchkitchen:['plain','#e8dcc0'],mosskitchen:['plain','#d8c8a0'],study:['panel','#6a4a32'],desertroom:['plain','#e8dcc4']}[M.id]||['plain','#d8c8a8'];
  if(kind[0]==='bare'){for(let x=T;x<W-T;x++){const n=hsh(x>>2,1,721);F(g,x,0,1,3*T,x%9===0?'#3a3630':n<.3?'#625e56':n>.8?'#7a756c':A.bare)}for(let i=0;i<30;i++)F(g,T+hsh(i,1,722)*(W-2*T),hsh(i,2,722)*3*T,1,2,'#3a3630');F(g,T,3*T-3,W-2*T,3,'#3a3630')}
  else K.innerWall(g,T,W-T,0,3*T,kind[0],kind[1],T);
  F(g,0,0,T,H,'#1e1826');F(g,T-2,0,2,H-T,'#3a3046');F(g,W-T,0,T,H,'#1e1826');F(g,W-T,0,2,H-T,'#2a2236');
  F(g,0,H-T,W,T,'#1e1826');F(g,T,H-T,W-2*T,2,'#3a3046');
  for(const k of Object.keys(M.warps)){const[x,y]=k.split(',').map(Number);
   if(y===M.h-1){const c=M.id==='otherchurch'?'#4a463e':'#6a4a3a';F(g,x*T+1,H-T,T-2,T,c);F(g,x*T+3,H-T+3,T-6,T-6,shade(c,.15));for(let i=0;i<4;i++)F(g,x*T+4,H-T+5+i*2,T-8,1,shade(c,-.2))}
   else if(x===0||x===M.w-1){const sx=x===0?0:W-T;F(g,sx,y*T-14,T,T+14,'#4a3828');F(g,sx+(x===0?T-4:2),y*T-12,2,T+12,'#2a1e16')}}
  (DECOR[M.id]||(()=>{}))(g,M,glows)},
 platform(g,p,M){const{x0,x1,y0,fb}=pbox(p),c=p.old?'#6a665e':'#8a6440';F(g,x0,y0,x1-x0,fb-y0,c);for(let y=y0;y<fb;y+=5)F(g,x0,y,x1-x0,1,shade(c,-.25));F(g,x0,fb-1,x1-x0,3,shade(c,-.45));F(g,x0,fb-3,x1-x0,1,shade(c,.2))},
 runner(g,p){const{x0,x1,y0,fb}=pbox(p);K.aisleRunner(g,x0+2,x1-2,y0+2,fb,T,'#7a2a3a')},
 backdoor(g,p,M,glows){const x=p.x*T,old=!!p.old,c=old?'#5a564e':'#7a5a3e';F(g,x+1,T-2,T-2,2*T+2,'#2a2030');F(g,x+2,T,T-4,2*T,c);F(g,x+3,T+3,T-6,10,shade(c,-.2));F(g,x+3,T+16,T-6,11,shade(c,-.2));F(g,x+10,T+15,2,2,old?'#8a8478':'#d6a43a');
  if(p.ajar&&isNight(M)){F(g,x+2,3*T-2,T-4,2,A.pallid);F(g,x+T-3,T+2,1,2*T-4,rgba(A.pallid,.8));glows.push([x+8,3*T,T*.9,.4])}},
 hymnboard(g,p){const x=p.x*T+4,y=.6*T;F(g,x,y,24,30,'#5a3a24');F(g,x+2,y+2,20,26,'#3a2418');for(let i=0;i<3;i++){F(g,x+4,y+4+i*8,16,6,'#e8e2d0');K.signText(g,['214','87','306'][i],x+6,y+5+i*8,'#2a2030')}},
 poster(g,p){const x=p.x*T+4,y=.4*T;F(g,x,y,24,30,'#f4f0e0');F(g,x,y,24,1,'#c8c0a8');K.signText(g,'EGG',x+7,y+3,'#c8402e');K.signText(g,'HUNT',x+5,y+10,'#3a6ac8');for(const[a,b,c]of[[5,20,'#e58fc0'],[11,22,'#e8c840'],[17,20,'#6ac8a0']]){g.fillStyle=c;g.beginPath();g.ellipse(x+a,y+b,2.5,3.2,0,0,6.283);g.fill()}},
 cap(g,p){const x=p.x*T+3,y=.9*T;F(g,x+3,y,2,3,'#6a4a32');F(g,x,y+3,10,6,'#c8302e');F(g,x,y+3,10,1,'#e05a4a');F(g,x+6,y+8,6,2,'#a82a26');F(g,x+3,y+5,3,2,'#f4f0e6')},
 calendar(g,p){const x=p.x*T+2,y=.5*T;F(g,x,y,12,20,'#f4f0e6');F(g,x,y,12,8,'#8ab0d0');F(g,x+3,y+2,6,4,'#f4f0e6');for(let j=0;j<4;j++)for(let i=0;i<4;i++)F(g,x+1+i*3,y+10+j*2.5,2,1,'#8a8478');F(g,x+5,y-2,2,2,'#2a2030')},
 books(g,p){const x0=p.x*T,y0=.2*T;F(g,x0,y0,p.w*T,2.8*T,'#4a3424');for(let j=0;j<4;j++){F(g,x0+2,y0+3+j*11,p.w*T-4,1,'#2a1e16');for(let x=x0+3;x<x0+p.w*T-4;x+=3)F(g,x,y0+4+j*11+((hsh(x,j,731)*3)|0),2,9-((hsh(x,j,731)*3)|0),['#7a2a3a','#2a4a6a','#3a5a3a','#c8b890','#5a3a24'][(hsh(x,j,732)*5)|0])}},
 diploma(g,p){const x=p.x*T+6,y=.6*T;F(g,x,y,20,15,'#3a2418');F(g,x+2,y+2,16,11,'#f0ead8');F(g,x+5,y+4,10,1,'#3a2418');F(g,x+4,y+7,12,1,'#8a8478');F(g,x+4,y+9,9,1,'#8a8478');F(g,x+13,y+10,3,3,'#c8302e')}
};
const DECOR={
 vestibule(g,M){const W=M.w*T;
  // the double doorway into the sanctuary, open: pew backs and a window beyond
  const dx=5*T,dw=2*T;F(g,dx-3,.2*T,dw+6,2.8*T,'#5a3a24');F(g,dx,.4*T,dw,2.6*T,'#e4dccb');F(g,dx,2.2*T,dw,.8*T,'#8a6440');for(let i=0;i<3;i++)F(g,dx+2,1.4*T+i*6,dw-4,3,'#6a4a32');archWin(g,dx+12,.6*T,8,12,'day',[],M);
  F(g,dx+dw/2-1,.2*T,2,2.8*T,'#5a3a24');F(g,7.6*T,.8*T,12,14,'#e8e2d0');F(g,7.6*T+2,.8*T+2,8,1,'#8a8478');F(g,7.6*T+2,.8*T+5,8,1,'#8a8478')},
 sanctuary(g,M,glows){const N=isNight(M);for(const x of[4,9])archWin(g,x*T+3,.2*T,10,30,N?'lit':'day',glows,M);
  F(g,6.6*T,.5*T,24,8,'#e8e2d0');K.signText(g,'HE IS RISEN',6.6*T-6,.5*T+2,'#7a2a3a')},   // a banner for Easter
 otherchurch(g,M,glows){for(const x of[4,9])archWin(g,x*T+3,.2*T,10,30,'dark',glows,M);
  F(g,6.6*T,.5*T,24,8,'#d8cc9a');for(let i=0;i<4;i++)F(g,6.6*T+3+i*5,.5*T+3,3,1,'#8a7a4a')},   // a banner gone yellow, its words gone
 fellowship(g,M,glows){for(const x of[3,10])glows.push(K.windowPane(g,x*T,.3*T,1.6*T,.8*T,T,false))},
 churchkitchen(g,M,glows){glows.push(K.windowPane(g,5*T,.4*T,1.6*T,1.2*T,T,true));for(let i=0;i<5;i++)F(g,7*T+i*4,.8*T,3,10,['#c8402e','#e8c840','#3a7ac8','#6ac8a0','#e58fc0'][i])},
 mosskitchen(g,M,glows){glows.push(K.windowPane(g,2*T,.4*T,1.6*T,1.4*T,T,true));F(g,4.4*T,.6*T,12,10,'#e8e2d0');F(g,4.4*T+2,.6*T+2,8,6,'#6a8aa0')},
 study(g,M,glows){glows.push(K.windowPane(g,10*T,.4*T,1.2*T,1.6*T,T,true))},
 // the room behind the vestry door (part B): a care-home room in Saguaro Wells, Arizona, at noon. A wide window of desert:
 // a saguaro, far mountains, heat on a parking lot, a water tower with the town's initials; a pharmacy calendar
 desertroom(g,M,glows){const x=6*T,y=.3*T,w=3*T,h=2.3*T;F(g,x-2,y-2,w+4,h+4,'#8a8478');F(g,x,y,w,h,'#9ad0ec');F(g,x,y+h*.45,w,h*.55,'#e6c890');
  for(let i=0;i<w;i++){const k=Math.round(3*Math.sin(i*.12));F(g,x+i,y+h*.45-3-k,1,3+k,'#b08a6a')}
  F(g,x+6,y+h*.3,3,h*.4,'#4a7a3a');F(g,x+3,y+h*.38,3,2,'#4a7a3a');F(g,x+3,y+h*.3,2,6,'#4a7a3a');F(g,x+9,y+h*.42,3,2,'#4a7a3a');F(g,x+10,y+h*.34,2,6,'#4a7a3a');
  F(g,x+30,y+6,10,7,'#c8ccd4');F(g,x+31,y+13,1,10,'#8a8e98');F(g,x+38,y+13,1,10,'#8a8e98');K.signText(g,'SW',x+31,y+7,'#3a4a6a');
  F(g,x,y+h-6,w,6,'#5a5a62');for(let i=0;i<4;i++)F(g,x+4+i*12,y+h-4,6,1,'#e8e2d0');
  F(g,x+w/2-1,y,2,h,'#8a8478');glows.push([x+w/2,y+h/2,T*1.8,.3]);
  F(g,10*T+2,.5*T,12,20,'#f4f0e6');F(g,10*T+2,.5*T,12,8,'#5aa0a0');F(g,10*T+4,.5*T+2,8,4,'#f4f0e6');for(let j=0;j<4;j++)for(let i=0;i<4;i++)F(g,10*T+3+i*3,.5*T+10+j*2.5,2,1,'#8a8478')}
};

// ================= STANDING PIECES =================
const SPEC={
 // an eastern red cedar: a dark, dense cone, ragged at the edges, a reddish trunk
 cedar:big=>({size:[big?64:48,big?120:92,0,0],anchor:[big?32:24,big?116:88],lights:[],draw({R}){const w=big?64:48,h=big?116:88,c=A.cedar,cx=w/2;R(cx-3,h-14,6,14,'#6a3a2a');
  for(let y=2;y<h-10;y++){const t=y/(h-10),hw=Math.max(2,t*w*.46)*(.85+hsh(y,big?1:2,741)*.25);R(cx-hw,y,hw,1,hsh(y,3,741)<.1?shade(c,.25):c);R(cx,y,hw,1,shade(c,-.3))}
  for(let i=0;i<40;i++){const y=6+hsh(i,4,742)*(h-20),t=y/(h-10),x=cx-(t*w*.4)+hsh(i,5,742)*t*w*.5;R(x,y,3,2,shade(c,.18))}}}),
 piano:()=>({size:[64,52,0,0],anchor:[32,50],lights:[],draw({R}){R(2,2,60,44,'#3a2418',{sh:12});R(4,26,56,4,'#f4f0e6');for(let x=6;x<58;x+=4)R(x,26,2,2,'#1a1418');R(6,6,52,16,'#4a3022');R(20,8,24,8,'#e8e2d0');R(4,46,4,4,'#2a1810');R(56,46,4,4,'#2a1810')}}),
 // a pump organ: a tall bare cabinet with stops along the top, yellow keys, two pedals
 organ:()=>({size:[64,62,0,0],anchor:[32,60],lights:[],draw({R}){const w=A.bare;R(4,2,56,56,w,{sh:12});R(4,2,56,3,shade(w,.2));for(let x=10;x<54;x+=6)R(x,8,3,4,'#e8dca0');R(8,16,48,10,shade(w,-.25));
  R(6,30,52,4,'#d8c880');for(let x=8;x<56;x+=4)R(x,30,2,2,'#2a2620');R(16,46,12,10,shade(w,-.35));R(36,46,12,10,shade(w,-.35))}}),
 townsign:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R}){R(8,20,4,22,'#4a3424');R(84,20,4,22,'#4a3424');R(0,0,96,24,'#2e5a3a',{sh:10});R(2,2,92,20,'#3a6a4a');R(0,0,96,2,'#5a8a6a')}}),
 // Little Zion's name board on two posts (spec 034: stays case art)
 nameboard:()=>({size:[96,52,0,0],anchor:[48,50],lights:[],draw({R}){R(10,28,5,22,'#e8e2d4');R(81,28,5,22,'#d8d2c4');R(0,0,96,32,'#2e4a3a',{sh:8});R(3,3,90,26,'#f4f0e6');R(0,0,96,3,'#4a6a5a');R(42,-4,12,5,'#2e4a3a');
  for(const[x,c]of[[6,'#e58fc0'],[86,'#e58fc0']])for(let k=0;k<3;k++)R(x+k*2,40+k,3,3,c)}}),
 churchsign:()=>({size:[52,48,0,0],anchor:[14,46],lights:[],draw({R}){R(12,14,4,32,'#5a4030');R(0,2,40,14,'#f4f0e6',{sh:4});for(let i=0;i<8;i++)R(40+i,2+i,1,14-i*2,'#e8e2d6');R(0,2,40,1,'#ffffff')}}),
 guestbook:()=>({size:[28,44,0,0],anchor:[14,42],lights:[],draw({R}){R(12,14,4,26,'#5a3a24');R(6,38,16,4,'#5a3a24');R(2,6,24,8,'#6a4a32',{sh:4});R(4,4,20,4,'#f4f0e6');R(14,4,1,4,'#8a8478')}}),
 rack:()=>({size:[30,42,0,0],anchor:[15,40],lights:[],draw({R}){R(2,10,26,30,'#6a4a32',{sh:6});for(let i=0;i<3;i++){R(4,12+i*9,22,6,'#4a3424');R(6,8+i*9,18,6,'#f4f0e6');R(8,10+i*9,10,1,'#c8c0b0')}}}),
 lilies:()=>({size:[64,40,0,0],anchor:[32,38],lights:[],draw({R,E}){for(let i=0;i<4;i++){const x=4+i*15;R(x,26,12,12,i%2?'#c8a8d8':'#d8c060',{sh:4});R(x,26,12,2,'#f4ecd0');R(x+5,10,2,16,'#4f7a34');
  for(const[a,b]of[[-3,6],[3,4],[0,0]]){E(x+6+a,8+b,3,4,'#f8f6ee');R(x+6+a,10+b,1,2,'#e8c840')}R(x+1,16,4,2,'#4f7a34');R(x+7,18,4,2,'#4f7a34')}}}),
 longtable:()=>({size:[128,30,0,0],anchor:[64,28],lights:[],draw({R}){R(0,4,128,10,'#f4f0e6',{sh:10});R(0,4,128,2,'#ffffff');R(0,14,128,4,'#e8e2d4');R(4,18,3,10,'#8a8a94');R(121,18,3,10,'#8a8a94');for(let x=10;x<120;x+=26){R(x,5,10,4,'#e8e2d0');R(x+12,5,6,3,'#e58fc0')}}}),
 chair:()=>({size:[22,40,0,0],anchor:[11,38],lights:[],draw({R}){R(3,0,16,14,'#8a8a94',{sh:3});R(3,0,16,2,'#a8a8b0');R(2,16,18,5,'#9a9aa4',{sh:3});R(3,21,2,17,'#5a5a64');R(17,21,2,17,'#5a5a64')}}),
 baskets:()=>({size:[64,34,0,0],anchor:[32,32],lights:[],draw({R,E}){for(let i=0;i<3;i++){const x=4+i*20;R(x,14,16,16,'#c8a060',{sh:4});for(let y=16;y<30;y+=3)R(x,y,16,1,'#a8803a');R(x+2,4,2,12,'#a8803a');R(x+12,4,2,12,'#a8803a');R(x+2,4,12,2,'#a8803a');
  E(x+5,13,3,3,['#e58fc0','#e8c840','#6ac8a0'][i]);E(x+11,13,3,3,'#6ab0e8');R(x,12,16,2,'#8ad06a')}}}),
 urn:()=>({size:[30,48,0,0],anchor:[15,46],lights:[],draw({R,E}){R(2,30,26,16,'#6a4a32',{sh:6});R(7,4,16,26,'#b8b8c0',{sh:5});R(7,4,4,26,'#e0e0e8');E(15,4,8,3,'#8a8a94');R(13,0,4,4,'#2a2a30');R(22,20,5,3,'#2a2a30');R(9,12,12,4,'#2a2a30')}}),
 eggcounter:()=>({size:[96,44,0,0],anchor:[48,42],lights:[],draw({R,E}){R(0,12,96,6,'#e8e2d4');R(0,12,96,1,'#ffffff');R(0,18,96,24,'#b8a888',{sh:16});for(let x=8;x<92;x+=22){R(x,22,16,16,shade('#b8a888',-.2))}
  for(let t=0;t<3;t++){const x=6+t*30;E(x+10,9,12,4,'#d8d8e0');for(let i=0;i<5;i++)E(x+3+i*3.6,8+(i%2),2,1.5,'#f4ecb0')}}}),
 radio:()=>K.porchRadio(false),
 clothesline:()=>({size:[160,64,0,0],anchor:[80,62],lights:[],draw({R}){for(const x of[2,152]){R(x+2,6,4,56,'#7a7a84',{sh:1});R(x-4,6,16,3,'#7a7a84')}
  for(let i=0;i<150;i++)R(6+i,10+Math.sin(i/150*Math.PI)*6,1,1,'#3a3a40');
  const hang=(x,w,h,c)=>{const y=10+Math.sin((x-6)/150*Math.PI)*6;R(x,y,w,h,c,{sh:3});R(x,y,w,2,shade(c,.2));R(x+2,y-1,2,3,'#d8c8a0');R(x+w-4,y-1,2,3,'#d8c8a0')};
  hang(18,20,26,'#f4f0e6');hang(44,22,34,'#7a8ab8');hang(72,14,16,'#f4f0e6');hang(92,24,30,'#e58fc0');hang(122,12,14,'#3a5a8a')}}),
 // the van for the crew: plain, a hand-lettered card in the side window
 medcart:()=>({size:[24,40,0,0],anchor:[12,38],lights:[],draw({R}){R(2,4,20,30,'#d8dce4',{sh:5});R(2,4,20,2,'#ffffff');for(let i=0;i<4;i++){R(4,8+i*6,16,5,['#e8e2d0','#8ab0d0','#e8e2d0','#d88a8a'][i]);R(10,10+i*6,4,1,'#5a5a62')}R(3,34,3,4,'#3a3a44');R(18,34,3,4,'#3a3a44')}}),
 handbells:()=>({size:[64,40,0,0],anchor:[32,38],lights:[],draw({R,E}){R(0,18,64,6,'#3a2a5a',{sh:6});R(0,24,64,14,'#2a1e3e');R(2,30,3,8,'#2a2030');R(59,30,3,8,'#2a2030');
  for(let i=0;i<6;i++){const s=4+i,x=4+i*10;R(x+s/2-1,16-s*1.6,2,4,'#3a2418');E(x+s/2,18-s*.6,s/2+1,s*.7,'#d6a43a');R(x,18-s*.3,s+1,2,'#e8c860')}}}),
 dummy:()=>({size:[2,2,0,0],anchor:[1,1],lights:[],draw(){}})
};
const PROPK=new Set(['dogwood','redbud','cedar','stone','gate','lamp','car','van','pump','bench','mailbox','townsign','nameboard','churchsign','pew','oldpew','pulpit','oldpulpit','piano','organ',
 'guestbook','rack','lilies','longtable','chairs','baskets','urn','stove','sink','fridge','eggcounter','table','radio','desk','shelf','clothesline','bellrope','hooks','oillamp','hbed','medcart','handbells']);
const NOSHADOW=new Set(['dogwood','redbud','cedar','lamp','bellrope','hooks','oillamp','stone','gate']);
function props(M){
 const out=[],N=isNight(M);
 const add=(a,fx,fy,p,o={})=>{const X=Math.round(fx-a.ax),Y=Math.round(fy-a.ay);
  out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top:Y,draw:(c,ox,oy)=>c.drawImage(a.c,X+ox,Y+oy),
   lights:(a.lights||[]).map(([lx,ly,r,al])=>[X+a.sx(lx),Y+a.sy(ly),r*T,al,!!o.pool])},o.extra||{}))};
 const dyn=(p,fx,fy,top,draw,o={})=>out.push(Object.assign({tx:p.x,ty:p.y,x:fx,y:fy,top,draw,lights:o.lights||[]},o.extra||{}));
 const canopy=(a,cx,fy,p,inset=10)=>{const X=Math.round(cx-a.ax),Y=Math.round(fy-a.ay);add(a,cx,fy,p,{extra:{canopy:[X+inset,Y,a.c.width-inset*2,a.c.height-18]}})};
 withCreep(M,()=>{
 for(const p of M.pieces){if(!PROPK.has(p.k))continue;const cx=(p.x+p.w/2)*T,fy=(p.y+p.h)*T-2;
  switch(p.k){
  case'dogwood':canopy(get('dw'+(p.big?1:0)+(p.v|0),()=>K.dogwood(!!p.big,p.v|0)),cx,fy+1,p,8);break;
  case'redbud':canopy(get('rb'+(p.big?1:0)+(p.v|0),()=>K.redbud(!!p.big,p.v|0)),cx,fy+1,p,8);break;
  case'cedar':canopy(get('cedar'+(p.big?1:0),()=>SPEC.cedar(!!p.big)),cx,fy+1,p,6);break;
  case'stone':add(get('st'+p.kind+(p.v|0),()=>K.headstone(p.kind,p.v|0)),cx,fy+1,p);break;
  case'gate':add(get('gate'+(p.open?1:0),()=>K.ironGate(!!p.open)),cx,fy+2,p);break;
  case'lamp':{const a=get('lamp',()=>K.LAMP);add(a,cx,fy+1,p,{pool:true});out[out.length-1].lights.push([cx,fy-2,1.8*T,.4,true]);break}
  case'car':add(get('car'+p.tint,()=>K.sedan('side',p.tint)),cx,fy,p);break;
  case'van':{const a=get('van',()=>K.van('side','#e8e2d4'));if(!a.dressed){a.dressed=1;const g=a.c.getContext('2d'),[sx,sy,sw]=K.VAN_SIGN;K.signText(g,'FOLKWAYS',Math.round(a.sx(sx+sw/2)-K.signWidth('FOLKWAYS')/2),a.sy(sy+6),'#2a4a6a');K.signText(g,'RECORDING',Math.round(a.sx(sx+sw/2)-K.signWidth('RECORDING')/2),a.sy(sy+18),'#7a2a3a')}add(a,cx,fy,p);break}
  case'pump':add(get('pump',()=>K.gasPump('#2e6a9a')),cx,fy,p);break;
  case'bench':add(get('bench',()=>K.BENCH),cx,fy,p);break;
  case'mailbox':add(get('mail',()=>K.mailbox(false)),cx,fy,p);break;
  case'townsign':{const a=get('townsign',SPEC.townsign);if(!a.named){a.named=1;const g=a.c.getContext('2d');K.signText(g,'BELLWETHER',a.sx(48)-19,a.sy(4),'#f0ead8');K.signText(g,'POP. 300',a.sx(48)-15,a.sy(14),'#c8e0c8')}add(a,cx,fy,p);break}
  case'nameboard':{const a=get('nameboard',SPEC.nameboard);if(!a.named){a.named=1;const g=a.c.getContext('2d');K.signText(g,'LITTLE ZION',a.sx(48)-21,a.sy(6),'#2e4a3a');K.signText(g,'EST. 1888',a.sx(48)-17,a.sy(18),'#7a2a3a')}add(a,cx,fy,p);break}
  case'churchsign':{const a=get('churchsign',SPEC.churchsign);if(!a.named){a.named=1;K.signText(a.c.getContext('2d'),'ZION',a.sx(8),a.sy(6),'#2e4a3a')}add(a,p.x*T+8,fy,p);break}
  case'pew':add(get('pew',()=>K.pew(5)),cx,fy+3,p);break;
  case'oldpew':{const a=bare(()=>get('oldpew',()=>K.pew(5)));if(!a.dressed){a.dressed=1;const g=a.c.getContext('2d');for(let x=a.sx(12);x<a.sx(150);x+=a.sx(28)-a.sx(0))for(let k=0;k<3;k++)K.F(g,x+k*3,a.sy(19),2,3,k%2?'#d8c880':'#c8b060')}add(a,cx,fy+3,p);break}
  case'pulpit':add(get('pulpit',()=>K.PULPIT),cx,fy+2,p);break;
  case'oldpulpit':add(bare(()=>get('oldpulpit',()=>K.PULPIT)),cx,fy+2,p);break;
  case'piano':add(get('piano',SPEC.piano),cx,fy,p);break;
  case'organ':add(get('organ',SPEC.organ),cx,fy,p);break;
  case'guestbook':add(get('gbook',SPEC.guestbook),cx,fy,p);break;
  case'rack':add(get('rack',SPEC.rack),cx,fy,p);break;
  case'lilies':add(get('lilies',SPEC.lilies),cx,fy,p);break;
  case'longtable':add(get('ltable',SPEC.longtable),cx,fy,p);break;
  case'chairs':{const a=get('chair',SPEC.chair);for(let i=0;i<p.w;i++)add(a,p.x*T+8+i*T,fy,p);break}
  case'baskets':add(get('baskets',SPEC.baskets),cx,fy,p);break;
  case'urn':add(get('urn',SPEC.urn),cx,fy,p);break;
  case'eggcounter':add(get('eggs',SPEC.eggcounter),cx,fy,p);break;
  case'stove':add(get('stove',()=>K.kitchen('stove')),cx,fy,p);break;
  case'sink':add(get('sink',()=>K.kitchen('sink')),cx,fy,p);break;
  case'fridge':{const a=get('fridge',()=>K.kitchen('fridge'));if(!a.dressed&&M.id==='mosskitchen'){}add(a,cx,fy,p);break}
  case'table':add(get('table',()=>K.tableChairs('#e8e2d0')),cx,fy,p);break;
  case'radio':add(get('radio',SPEC.radio),cx,fy,p);break;
  case'desk':add(get('desk',()=>K.DESK),cx,fy,p);break;
  case'shelf':add(get('shelving',()=>K.shelving(true,44)),cx,fy,p);break;
  case'clothesline':add(get('clothes',SPEC.clothesline),cx,fy,p);break;
  case'hbed':add(get('hbed',()=>K.hospitalBed(true)),cx,fy,p);break;
  case'medcart':add(get('medcart',SPEC.medcart),cx,fy,p);break;
  case'handbells':add(get('handbells',SPEC.handbells),cx,fy,p);break;
  // wall fittings, drawn flat (no shadow, behind everyone)
  case'bellrope':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+8+ox,sw=Math.round(Math.sin(performance.now()/1900)*1);for(let y=0;y<2.4*T;y+=2)F(c,x+Math.round(sw*y/(2.4*T)),y+oy,2,2,'#c8b890');F(c,x-2+sw,2.4*T+oy,5,6,'#a89870');F(c,x+5,1.6*T+oy,4,3,'#5a5a64')});break;
  case'hooks':dyn(p,cx,0,0,(c,ox,oy)=>{const x=p.x*T+4+ox,y=.6*T+oy;F(c,x,y,40,3,'#6a4a32');F(c,x+2,y+3,10,26,'#5a2a4a');F(c,x+4,y+3,6,2,'#d6a43a');F(c,x+16,y+3,9,8,'#c8d8e8');F(c,x+29,y+3,9,16,'#2e5a9a');F(c,x+29,y+3,9,2,'#e8e2d0')});break;
  case'oillamp':{const lx=p.x===0?T-3:p.x*T+3,ly=p.y*T-4;dyn(p,lx,p.y*T,0,(c,ox,oy)=>{const x=lx+ox,y=ly+oy;F(c,x-2,y+6,4,2,'#3a3630');F(c,x-2,y-3,4,6,rgba(A.glow,.85));F(c,x-1,y-2,2,3,'#ffffff');F(c,x-3,y-4,6,1,'#3a3630');F(c,x-1,y-7,2,3,'#3a3630')},{lights:[[lx,ly,2.4*T,.5,true]]});break}
  }}});
 return out}

// ================= LIGHT AND AIR =================
const OUT=new Set(['crossroads','ridge','graveyard','mosslane','parsonage']);
const PETALS=Array.from({length:10},(_,i)=>({x:hsh(i,1,751),y:hsh(i,2,751),v:.2+hsh(i,3,751)*.3,ph:hsh(i,4,751)*6,c:i%3}));
function fx(ctx,o){const M=o.M,now=o.now,N=isNight(M),W=ctx.canvas.width,H=ctx.canvas.height;
 // drifting petals outdoors by day: dogwood white and redbud pink
 if(OUT.has(M.id)&&!N)for(const f of PETALS){const y=((f.y*H+now/1000*f.v*14)%(H+8))-4,x=((f.x*W+Math.sin(now/900+f.ph)*8+now/1000*5)%(W+8))-4;ctx.fillStyle=[A.dogwood,A.redbud,'#f8e8f0'][f.c];ctx.fillRect(Math.round(x),Math.round(y),2,1)}
 // chimney smoke at the Moss place
 if(M.id==='mosslane')for(let i=0;i<5;i++){const t=((now/2400)+i/5)%1,x=7*T+9*T*.75+6-o.camx+Math.sin(t*4+i)*3+t*10,y=2*T-4-o.camy-t*30;ctx.fillStyle=`rgba(${N?'90,90,110':'220,226,236'},${(.4*(1-t)).toFixed(2)})`;ctx.fillRect(Math.round(x)-2,Math.round(y),4+Math.round(t*5),3)}
 // the other church: a pallid wash over the room, dust turning in the lamplight
 if(M.id==='otherchurch'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=rgba(A.pallid,.05);ctx.fillRect(0,0,W,H);
  for(let i=0;i<16;i++){const t=((now/7000)+i/16)%1,x=(hsh(i,1,752)*M.w*T)-o.camx+Math.sin(now/1300+i)*5,y=(1-t)*M.h*T-o.camy;ctx.fillStyle=rgba(A.glow,.45*(1-Math.abs(t-.5)*2));ctx.fillRect(Math.round(x),Math.round(y),1,1)}
  ctx.globalCompositeOperation='source-over'}
 // the old ridge (part B): the pale band's light washes everything a little; the desert room is bright with noon
 if(M.id==='oldridge'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=rgba(A.pallid,.06);ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}
 if(M.id==='desertroom'){ctx.fillStyle='rgba(255,236,190,.05)';ctx.fillRect(0,0,W,H)}
 // the yellow creep (spec 034, kit 25): early to middle here, middle on the far side of the door
 CR.fx(ctx,o,lvl(M))}

// ================= TOWNSFOLK ON THE MAP =================
// The Shared Shelf's person template (shared-sprites-person-v1, method v1), at the agents' size; hair from agent-sprite.js.
// Spring clothes, church clothes on a Friday. About 1 in 3 has a weird trait (Art, Townsfolk): Miss Opal's Easter hat
// with a garden on it, Verna's hen that goes everywhere under her arm, Deacon Bell's enormous spectacles (at night, by
// the creep, they catch a pallid light: spec 034, kit 25).
const {SKIN}=window.BL;
const FOLK={
 pastor:{look:{skin:0,hair:0,hairC:3,acc:0},top:'#f4f0e6',inner:'#f4f0e6',pants:'#3a3a4a',shoes:'#2a2018',iris:'#4a7a9a',mouth:'smile',tie:'#3a4a7a'},
 darlene:{look:{skin:1,hair:1,hairC:1,acc:0},top:'#8a9ab8',coat:1,inner:'#e8e2d0',pants:'#3a3a4a',shoes:'#5a3a2a',iris:'#5a4a2a',mouth:'flat'},
 tanner:{look:{skin:1,hair:2,hairC:2,acc:0},top:'#3a6a9a',pants:'#3a4a6a',shoes:'#e8e4d8',iris:'#3a5a3a',mouth:'flat',cap:'#c8302e',s:.42},
 opal:{look:{skin:0,hair:6,hairC:6,acc:0},top:'#b88ac8',coat:1,inner:'#f4f0e6',pants:'#b88ac8',shoes:'#e8e2d4',iris:'#4a6a8a',mouth:'smile',bighat:'#f4ecd8'},
 deacon:{look:{skin:4,hair:3,hairC:5,acc:0},top:'#3a3a44',coat:1,inner:'#f4f0e6',pants:'#3a3a44',shoes:'#141018',iris:'#3a2418',mouth:'flat',specs:1},
 verna:{look:{skin:0,hair:4,hairC:5,acc:0},top:'#d8c8a8',pants:'#3a5a8a',shoes:'#4a3424',iris:'#3a5a3a',mouth:'smile',overalls:'#3a5a8a',hen:1},
 dale:{look:{skin:2,hair:0,hairC:1,acc:3},top:'#8a2a2a',pants:'#3a3a44',shoes:'#2a2018',iris:'#3a2418',mouth:'smile',cap:'#2a2a34',suspenders:'#c8302e'},
 // the town at church and at the crossroads: they don't say much in part A
 f1:{look:{skin:3,hair:4,hairC:0,acc:0},top:'#e8c840',coat:1,inner:'#f4f0e6',pants:'#3a3a44',shoes:'#2a2018',mouth:'smile'},
 f2:{look:{skin:1,hair:1,hairC:3,acc:0},top:'#e58fc0',pants:'#e58fc0',shoes:'#f4f0e6',mouth:'smile'},
 f3:{look:{skin:0,hair:0,hairC:2,acc:3},top:'#4a5a6a',coat:1,inner:'#f4f0e6',pants:'#2a2a34',shoes:'#141018',mouth:'flat',tie:'#7a2a3a'},
 f4:{look:{skin:4,hair:6,hairC:0,acc:0},top:'#6ac8a0',pants:'#3a3a44',shoes:'#2a2018',mouth:'open'},
 // part B: Caleb Moss in his church shirt; the congregation of 1911 in Sunday clothes from a long time ago, grey and
 // even; Wade Bell's men in work clothes and church shoes
 caleb:{look:{skin:0,hair:2,hairC:6,acc:0},top:'#f4f0e6',pants:'#3a3a4a',shoes:'#2a2018',iris:'#d8d4c8',mouth:'open',tie:'#7a2a3a',s:.42},
 old1:{look:{skin:0,hair:0,hairC:1,acc:0},top:'#2a2830',coat:1,inner:'#d8d0b8',pants:'#2a2830',shoes:'#141018',iris:'#a8a090',mouth:'open',tie:'#1a1a1a'},
 old2:{look:{skin:0,hair:4,hairC:1,acc:0},top:'#3a3040',pants:'#3a3040',shoes:'#141018',iris:'#a8a090',mouth:'open'},
 old3:{look:{skin:2,hair:3,hairC:0,acc:0},top:'#3a3a32',coat:1,inner:'#d8d0b8',pants:'#2a2a24',shoes:'#141018',iris:'#a8a090',mouth:'open'},
 old4:{look:{skin:0,hair:6,hairC:5,acc:0},top:'#4a3a3a',pants:'#4a3a3a',shoes:'#141018',iris:'#a8a090',mouth:'open',bonnet:'#2a2830'},
 wade:{look:{skin:0,hair:0,hairC:2,acc:0},top:'#5a7a9a',pants:'#3b4a6b',shoes:'#141018',iris:'#4a5a3a',mouth:'flat',cap:'#2e5a3e'},
 ronnie:{look:{skin:1,hair:3,hairC:1,acc:0},top:'#8a3a2e',pants:'#4a4038',shoes:'#141018',iris:'#3a2418',mouth:'flat',cap:'#c89a4a'},
 jimmy:{look:{skin:0,hair:2,hairC:3,acc:0},top:'#e8e0c8',pants:'#2a2a34',shoes:'#141018',iris:'#3a5a3a',mouth:'flat'}
};
// what the template lacks: a tie, ball caps, Miss Opal's hat, Verna's overalls and hen, Dale's suspenders, the deacon's
// spectacles (pallid glints at night)
function topper(Ad,F_,dir,N){const{R,E,C}=Ad;
 if(F_.tie&&dir==='down'){R(13,23,2,12,F_.tie);R(12,23,4,2,shade(F_.tie,-.2))}
 if(F_.suspenders&&dir!=='side'){R(9,23,2,16,F_.suspenders);R(17,23,2,16,F_.suspenders)}
 if(F_.overalls){if(dir!=='up'){R(9,28,10,12,F_.overalls,{sh:3});R(9,23,2,6,F_.overalls);R(17,23,2,6,F_.overalls);R(13,31,2,2,'#d6a43a')}R(7,38,14,4,F_.overalls)}
 if(F_.bonnet){const c=F_.bonnet;if(dir==='side')R(6,-1,16,8,c,{sh:3});else{R(5,-1,18,8,c,{sh:3});if(dir==='down'){R(4,5,2,6,c);R(22,5,2,6,c)}}}
 if(F_.cap){const c=F_.cap;if(dir==='side'){R(6,0,16,6,c,{sh:3});R(0,4,8,2,shade(c,-.3))}else if(dir==='up')R(5,0,18,7,c,{sh:3});else{R(5,0,18,6,c,{sh:3});R(7,5,14,2,shade(c,-.3))}}
 if(F_.bighat){const c=F_.bighat;E(14,4,16,4,c);R(6,-6,16,10,c,{sh:3});R(6,0,16,2,'#b88ac8');C(9,-6,2.4,'#e58fc0');C(14,-8,2.4,'#f4f0e6');C(19,-6,2.4,'#e8c840');C(12,-11,2,'#e58fc0');R(16,-12,2,3,'#4f7a34')}
 if(F_.hen&&dir!=='up'){const x=dir==='side'?2:18;E(x+4,30,5,4,'#f4ecd8');E(x+1,25,2.6,2.6,'#f4ecd8');R(x,22,2,2,'#c8302e');R(x-2,25,2,1,'#e8a830');R(x+7,28,3,4,'#d8ccb0')}
 if(F_.specs&&dir!=='up'){if(dir==='down'){for(const gx of[6,15]){C(gx+3.5,13,4.4,'#2a2030');C(gx+3.5,13,3.4,'#d8e8f0');C(gx+3.5,13.5,1.6,'#2a2030')}R(13,12,2,1,'#2a2030');if(N){R(7,10,2,2,A.pallid);R(16,10,2,2,A.pallid)}}
  else{C(8,13,4.4,'#2a2030');C(8,13,3.4,'#d8e8f0');C(7,13.5,1.6,'#2a2030');if(N)R(5,10,2,2,A.pallid)}}}
const fcache=new Map();
function folk(id,dir,idle=0,M){const N=!!M&&isNight(M)?1:0;
 const k=id+dir+idle+N;let v=fcache.get(k);if(v)return v;
 if(dir==='right'){const l=folk(id,'left',idle,M),c=K.mk(l.c.width,l.c.height),g=c.getContext('2d');g.translate(c.width,0);g.scale(-1,1);g.drawImage(l.c,0,0);v={c,ax:c.width-l.ax,ay:l.ay}}
 else{const F_=FOLK[id]||FOLK.f1,d=dir==='left'?'side':dir,L=F_.look,sk=SKIN[L.skin];
  const sp=Object.assign({skin:sk,hair:sk,hairStyle:'cropped',iris:F_.iris||'#3a2418'},F_);
  const a=K.art(40,90,6,30,F_.s||S,Ad=>{K.drawChar(Ad,sp,d,0,idle);BLA.extras(Ad,{look:L},dir,0);topper(Ad,F_,d,N)});
  v={c:a.c,ax:a.sx(14),ay:a.sy(50)}}
 fcache.set(k,v);return v;
}

// ================= PORTRAITS (64 x 64, Storybook faces, Lantern Bust box) =================
// The Asset Library's portrait kit (as in Still Life): drawn pixel by pixel in a layer, then a light rim on the lit edges
// and a dark outline. Each sits on a lit backing (Quality bar, Rim and backing). Spring and church clothes.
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
const cheeks=(L,c)=>{L.r(19,38,4,2,c);L.r(41,38,4,2,c)};
const PORT={
// Pastor Noah Judd: late twenties, sandy hair combed neat, an open, earnest face, a white shirt and a navy tie
'PASTOR JUDD':{bg:'#2e3446',f(L,t){const s='#f4cfa8',hc='#d8b25a',u='#f4f0e6';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(30,48,4,16,'#3a4a7a');L.r(29,48,6,3,sh('#3a4a7a',-20));L.r(22,48,4,2,sh(u,-30));L.r(38,48,4,2,sh(u,-30));
 ears(L,s);head(L,32,33,14,15,s);L.e(31,20,15,6,hc);L.r(17,20,4,10,hc);L.r(43,20,4,8,sh(hc,-20));L.r(22,18,16,3,sh(hc,20));L.r(36,21,6,2,hc);
 eye(L,21,29,'#4a7a9a',-1);eye(L,37,29,'#4a7a9a',1);brows(L,sh(hc,-40),25,-1);nose(L,s);cheeks(L,'#eaa58a');
 if(t)mouth(L,32,42,8,true);else{L.r(27,43,10,1,MR);L.p(26,42,MR);L.p(37,42,MR)}}},
// Darlene Moss, Caleb's mother: thirties, dark hair pulled back hard, tired eyes, a blue cardigan buttoned wrong
DARLENE:{bg:'#2a2e3a',f(L,t){const s='#e9b98f',hc='#4a2c1a',u='#8a9ab8';
 body(L,u);L.r(26,46,12,5,sh(u,-28));L.r(28,46,8,4,sh(s,-30));for(const y of[52,58])L.p(30,y,'#e8e2d0');L.p(34,55,'#e8e2d0');
 ears(L,s);head(L,32,33,14,15,s);L.e(32,21,15,6,hc);L.r(17,22,3,10,hc);L.r(44,22,3,10,sh(hc,-20));L.e(46,26,4,5,sh(hc,-10));
 eye(L,21,29,'#5a4a2a',-1);eye(L,37,29,'#5a4a2a',1);L.r(21,35,6,1,sh(s,-30));L.r(37,35,6,1,sh(s,-30));brows(L,hc,25,1);nose(L,s);
 if(t)mouth(L,32,42,6,true);else L.r(29,43,6,1,MR)}},
// Tanner Pruitt, twelve, the boy who came back: a red ball cap, a sunburned nose, a too-big church shirt
TANNER:{bg:'#2e3a32',f(L,t){const s='#f0c8a0',hc='#8a5a2b',u='#3a6a9a';
 body(L,u);L.r(26,46,12,5,'#f4f0e6');L.r(28,46,8,3,sh(s,-30));
 ears(L,s,35);head(L,32,35,13,14,s);L.r(18,24,4,6,hc);L.r(42,24,4,6,sh(hc,-20));L.e(32,22,15,7,'#c8302e');L.r(17,24,30,3,sh('#c8302e',-40));L.r(30,16,4,3,'#f4f0e6');
 eye(L,21,31,'#3a5a3a',-1);eye(L,37,31,'#3a5a3a',1);brows(L,hc,27,1);L.r(30,37,4,2,'#e07a6a');for(const[x,y]of[[24,40],[40,40],[26,41],[38,41]])L.p(x,y,sh(s,-40));
 if(t)mouth(L,32,44,5,true);else L.r(30,45,4,1,MR)}},
// Miss Opal Riggs, the church pianist: seventies, white curls under an Easter hat with a whole garden on it (her weird
// trait), a lavender suit, pearl earrings
'MISS OPAL':{bg:'#3a2e3e',f(L,t){const s='#f6d7b8',hc='#ece8de',u='#b88ac8';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(24,48,16,2,'#f4f0e6');
 ears(L,s);L.p(17,36,'#f4f0e6');L.p(47,36,'#f4f0e6');head(L,32,34,14,15,s);for(let i=0;i<6;i++)L.e(18+(i%2)*28,28+i*2.4,3,3,hc);
 L.e(32,21,26,5,'#f4ecd8');L.e(32,15,14,8,'#f4ecd8');L.r(18,18,28,3,'#b88ac8');
 for(const[x,y,c]of[[22,9,'#e58fc0'],[30,6,'#f8f6ee'],[38,9,'#e8c840'],[27,3,'#e58fc0'],[35,3,'#8ab0e8'],[44,12,'#f8f6ee'],[18,13,'#e8c840']]){L.e(x,y,3,3,c);L.p(x,y,sh(c,-50))}L.r(40,2,2,5,'#4f7a34');L.r(24,1,2,4,'#4f7a34');
 eye(L,21,30,'#4a6a8a',-1);eye(L,37,30,'#4a6a8a',1);L.r(21,37,6,1,sh(s,-24));L.r(37,37,6,1,sh(s,-24));brows(L,sh(hc,-30),26);cheeks(L,'#f0a0a8');nose(L,s,37);
 if(t)mouth(L,32,43,8,true);else{L.r(28,44,8,1,'#a83a5a');L.p(27,43,'#a83a5a');L.p(36,43,'#a83a5a')}}},
// Deacon Harlan Bell: seventies, close-cropped grey hair, a dark suit, and spectacles so thick his eyes swim behind them
// (his weird trait)
'DEACON BELL':{bg:'#2a2a34',f(L,t){const s='#8a5a3a',hc='#b8b8b8',u='#3a3a44';
 body(L,u);L.r(28,46,8,6,'#f4f0e6');L.r(30,48,4,14,'#7a2a3a');L.r(22,48,4,16,sh(u,22));L.r(38,48,4,16,sh(u,22));
 ears(L,s);head(L,32,33,15,16,s);L.e(32,20,13,5,hc);L.tex(hc,sh(hc,-30),3);
 for(const x of[24,40]){L.e(x,31,8,8,'#2a2030');L.e(x,31,7,7,'#dce8ee');L.e(x,31,4,4,WH);L.e(x+1,31,3,3,'#3a2418');L.e(x+1,31,1.5,1.5,D);L.p(x-3,28,'#ffffff');L.p(x-2,27,'#ffffff')}L.r(31,30,2,1,'#2a2030');
 L.r(17,30,3,1,'#2a2030');L.r(44,30,3,1,'#2a2030');brows(L,hc,21,0);nose(L,s,38);L.r(26,42,12,1,sh(s,-30));
 if(t)mouth(L,32,44,7,true);else L.r(28,45,8,1,MR)}},
// Verna Tackett, the feed store owner: sixties, a grey bun, overalls over a work shirt, and a white hen that rides under
// her arm everywhere (her weird trait)
VERNA:{bg:'#33302a',f(L,t){const s='#f0c8a0',hc='#9aa0a6',u='#d8c8a8',ov='#3a5a8a';
 body(L,u);L.r(20,52,24,12,ov);L.r(20,48,4,6,ov);L.r(40,48,4,6,ov);L.r(30,54,4,3,'#d6a43a');L.r(28,46,8,4,sh(s,-30));
 L.e(50,50,9,7,'#f4ecd8');L.e(52,42,4,4,'#f4ecd8');L.r(51,37,3,3,'#c8302e');L.r(56,42,3,2,'#e8a830');L.p(53,41,D);L.e(47,54,5,3,sh('#f4ecd8',-20));
 L.e(32,12,7,5,hc);ears(L,s);head(L,32,33,15,15,s);L.e(31,21,16,6,hc);L.r(16,21,3,8,hc);L.r(45,21,3,8,sh(hc,-20));
 eye(L,21,29,'#3a5a3a',-1);eye(L,37,29,'#3a5a3a',1);L.r(21,36,6,1,sh(s,-24));L.r(37,36,6,1,sh(s,-24));brows(L,sh(hc,-30),26);cheeks(L,'#e8a090');nose(L,s);
 if(t)mouth(L,32,42,8,true);else{L.r(28,43,8,1,MR);L.p(27,42,MR);L.p(36,42,MR)}}},
// Dale Fite, volunteer fireman: forties, a ball cap, a big mustache, a red shirt with suspenders
DALE:{bg:'#3a2a2a',f(L,t){const s='#c98e62',hc='#4a2c1a',u='#8a2a2a';
 body(L,u);L.r(22,48,3,16,'#c8302e');L.r(39,48,3,16,'#c8302e');L.r(28,46,8,4,sh(s,-30));
 ears(L,s);head(L,32,33,15,15,s);L.e(31,21,17,6,'#2a2a34');L.r(14,24,34,3,'#1e1e26');L.r(28,18,8,3,'#c8302e');
 eye(L,21,29,'#3a2418',-1);eye(L,37,29,'#3a2418',1);brows(L,hc,26,1);nose(L,s);L.r(24,39,16,3,hc);L.r(23,41,3,2,hc);L.r(38,41,3,2,hc);
 if(t)mouth(L,32,43,7,true);else L.r(29,44,6,1,MR)}},
// Caleb Moss: twelve, the boy at the organ: brown hair combed flat for church, a white church shirt and a maroon tie
CALEB:{bg:'#2e3040',f(L,t){const s='#f4cfa8',hc='#6a4a2a',u='#f4f0e6',ti='#7a2a3a';
 body(L,u);L.r(28,46,8,3,sh(s,-30));L.r(30,48,4,16,ti);L.r(29,48,6,3,sh(ti,-20));L.r(24,47,4,2,sh(u,-30));L.r(36,47,4,2,sh(u,-30));
 ears(L,s,35);head(L,32,35,13,14,s);L.e(32,23,14,6,hc);L.r(18,23,4,8,hc);L.r(42,23,4,8,sh(hc,-20));L.r(24,21,12,2,sh(hc,18));
 eye(L,21,31,'#4a6a8a',-1);eye(L,37,31,'#4a6a8a',1);L.r(21,38,6,1,sh(s,-26));L.r(37,38,6,1,sh(s,-26));brows(L,sh(hc,-30),27,-1);nose(L,s,38);cheeks(L,'#eaa58a');
 if(t)mouth(L,32,44,5,true);else L.r(30,45,4,1,MR)}},
// Wade Bell, the deacon's son: thirties, a green feed-store cap, a sunburned neck, stubble, a blue work shirt
'WADE BELL':{bg:'#2a3430',f(L,t){const s='#e0a878',hc='#5a3a22',u='#5a7a9a',cap='#2e5a3e';
 body(L,u);L.r(28,46,8,4,sh(s,-30));L.r(24,47,5,3,sh(u,-30));L.r(35,47,5,3,sh(u,-30));L.r(31,50,2,12,sh(u,-40));
 ears(L,s);head(L,32,33,15,15,s);L.e(31,21,17,6,cap);L.r(14,24,34,3,sh(cap,-30));L.r(27,17,10,3,sh(cap,24));L.r(17,24,3,6,hc);L.r(44,24,3,6,sh(hc,-20));
 eye(L,21,29,'#4a5a3a',-1);eye(L,37,29,'#4a5a3a',1);brows(L,hc,26,2);nose(L,s);for(const[x,y]of[[24,41],[27,43],[30,44],[34,44],[37,43],[40,41],[26,40],[38,40]])L.p(x,y,sh(s,-50));L.r(19,37,4,2,'#d8806a');L.r(41,37,4,2,'#d8806a');
 if(t)mouth(L,32,42,7,true);else L.r(28,42,8,1,MR)}}
};
const pcache={};
function portraitCanvas(name,open){const k=name+(open?1:0);if(pcache[k])return pcache[k];
 const P_=PORT[name],L=Ly(64,64),c=K.mk(64,64),g=c.getContext('2d');P_.f(L,open?1:0);
 const gr=g.createRadialGradient(22,18,4,32,32,46);gr.addColorStop(0,sh(P_.bg,34));gr.addColorStop(1,P_.bg);g.fillStyle=gr;g.fillRect(0,0,64,64);
 const o=finish(L);for(let i=0;i<o.length;i++)if(o[i]){g.fillStyle=o[i];g.fillRect(i%64,(i/64)|0,1,1)}
 return pcache[k]=c}
const portraits={};
for(const name of Object.keys(PORT))portraits[name]=(ctx,open)=>{ctx.clearRect(0,0,64,64);ctx.drawImage(portraitCanvas(name,open),0,0)};

// ================= BIG HAT'S BRIEFING PLACE: a fireworks stand shut for the season on a state-line highway (spec 029) =================
// Inside the stand at noon, shut up: plywood over the windows with daylight in the cracks, a faded banner of stars, shelves
// and crates of sparklers and rockets stacked to the roof (labels made up, no brands), one bare bulb over him keeping his
// face clear (back room layout, spec 013). Through a gap in the plywood, the highway: now and then a car's flash passes.
const stand={
 back(c,v){const{VW,VH,fy,mid,now}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // plywood walls: big sheets, their grain, the seams
  R(0,0,VW,VH,'#9a7a4e');for(let x=(mid%64+64)%64-64;x<VW;x+=64){R(x,0,1,fy,'#6a5034');for(let i=0;i<12;i++)R(x+4+hsh(i,x,801)*56,hsh(i,2,801)*fy,6+hsh(i,3,801)*10,1,'#8a6a42')}
  for(let y=40;y<fy;y+=48)R(0,y,VW,1,'#6a5034');
  // the window, boarded, daylight through the cracks; a gap where the highway shows
  const wx=mid+30,wy=fy-120,ww=88,wh=60;R(wx-3,wy-3,ww+6,wh+6,'#4a3624');R(wx,wy,ww,wh,'#b08a58');for(let i=0;i<3;i++)R(wx,wy+i*20+19,ww,1,'#fff4d0');
  R(wx+60,wy+20,14,20,'#d8e4ec');R(wx+60,wy+32,14,8,'#6a6a70');R(wx+60,wy+35,14,1,'#e8d870');const car=((now/2600)%1);if(car<.2)R(wx+60+car*70,wy+31,4,2,'#fff8d8');
  // the banner of stars, faded, one corner loose
  const by=fy-150;R(mid-110,by,150,16,'#c84a3a');R(mid-110,by,150,2,'#e86a5a');for(let x=mid-104;x<mid+34;x+=14){R(x,by+6,5,1,'#f4ecd8');R(x+2,by+4,1,5,'#f4ecd8')}R(mid+34,by+10,6,8,'#c84a3a');
  // shelves of crates on the left, labels made up
  const sx=mid-120;for(let r=0;r<3;r++){R(sx,fy-30-r*34,70,3,'#5a4028');for(let k=0;k<3;k++){const x=sx+3+k*22,y=fy-56-r*34,col=['#e8c840','#3a7ac8','#c84a3a','#6ac8a0'][(r+k)%4];R(x,y,20,26,'#c8a878');R(x+2,y+4,16,10,col);R(x+4,y+7,12,1,'#2a2030');R(x+4,y+10,8,1,'#2a2030')}}
  // a cardboard sign hung crooked: SPARKLERS, hand-lettered
  c.save();c.translate(mid+60,fy-30);c.rotate(-.06);R(-26,-14,52,14,'#e8dcc0');K.signText(c,'SPARKLERS',-19,-10,'#c8302e');c.restore();
  // the bare bulb over him
  R(mid-1,0,2,12,'#2a2030');c.fillStyle='#fff2c8';c.beginPath();c.arc(mid,15,4,0,6.283);c.fill();
  c.fillStyle='rgba(255,236,190,.1)';c.beginPath();c.moveTo(mid-10,18);c.lineTo(mid+10,18);c.lineTo(mid+70,fy);c.lineTo(mid-70,fy);c.fill();
  R(0,fy-4,VW,VH,'#5a4430')},
 lift:2,
 front(c,v){const{VW,VH,fy,mid}=v,R=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(w)),Math.max(1,Math.round(h)))};
  // the plank floor and the stand's sales counter where the desk would be, boarded down to the floor
  R(0,fy,VW,VH-fy,'#6a5034');for(let y=fy+6;y<VH;y+=7)R(0,y,VW,1,'#4a3624');
  R(mid-118,fy,236,10,'#b8946a');R(mid-118,fy,236,2,'#d8b48a');R(mid-118,fy+10,236,3,'#4a3624');
  R(mid-114,fy+13,228,VH-fy-13,'#a07a4c');for(let x=mid-114;x<mid+114;x+=12){R(x,fy+13,1,VH-fy-13,'#7a5a38')}
  // on the counter: a cash box, a coffee can of punk sticks, a bundle of sparklers, a box fan that isn't on
  R(mid+40,fy-12,30,12,'#5a6a7a');R(mid+40,fy-12,30,2,'#7a8a9a');R(mid+52,fy-8,6,3,'#c8a040');
  R(mid-74,fy-16,12,16,'#a8a8b0');R(mid-74,fy-16,12,2,'#d8d8e0');for(let i=0;i<5;i++)R(mid-72+i*2,fy-24-(i%2)*2,1,9,'#6a4a32');
  for(let i=0;i<7;i++)R(mid-46+i*2,fy-4,1,4,'#9a9aa4');R(mid-48,fy-5,16,1,'#c8302e');
  R(mid+82,fy-24,24,24,'#d8d4cc');c.fillStyle='#8a8a94';c.beginPath();c.arc(mid+94,fy-12,9,0,6.283);c.fill();R(mid+93,fy-21,2,18,'#5a5a64');R(mid+85,fy-13,18,2,'#5a5a64')},
};

return{paint,props,folk,portraits,fx,stand,FOLK,PORT,portraitCanvas};
})();

// The case board keepsake (spec 024, step 7; spec 029): the Easter sunrise service bulletin, folded once, with a dogwood
// drawn on its front.
registerKeepsake('sunrise-service',{w:24,h:30,draw(x,y){const D=PC.dark,R=(a,b,w,h,c)=>pR(a,b,w,h,c);
 kDraw(x,y,24,30,-7,()=>{kShadow(22,28,0,0);
  R(0,0,22,28,D);R(1,1,20,26,'#f4f0e6');R(1,1,20,1,'#ffffff');R(20,1,1,26,'#d8d2c4');   // the folded paper, its fold on the right
  R(3,3,16,9,'#cfe0e8');R(3,10,16,2,'#e58fc0');R(7,8,8,2,'#f4d070');R(9,7,4,1,'#f8e8a0');   // a sunrise over a ridge
  R(3,13,16,10,'#c8d8b4');const W='#ffffff',Wd='#a8a090';R(8,13,6,1,'#8aa070');R(9,14,4,3,W);R(7,16,3,4,W);R(12,16,3,4,W);R(9,19,4,3,W);R(10,13,2,1,Wd);R(6,17,1,2,Wd);R(15,17,1,2,Wd);R(10,22,2,1,Wd);   // the dogwood flower: four notched petals
  R(10,17,2,2,'#8a9a3a');R(10,18,1,1,'#c8a040');
  for(let i=0;i<3;i++)R(4,24+i*1,14-i*4,1,'#a8a090')});   // lines of print under it
 drawPin(x+11,y+1,'#e58fc0')}});
