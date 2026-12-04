// 13 death screen, v1 (Dec 3, 2026), finished quality: spec 004 part 9. The run is over and la.run is already gone.
// A ruled notebook sheet (the Notebook's, mockup 09) taped to the cardboard surface (05), with the survivor's photo taped on.
// The life story in the survivor's marker: name, job, want, how long they lasted, how they died; then the big moments,
// the seed and the preset, and three rows: New world, Same seed, Best runs.
// drawDeath(cv, 'long' | 'short'): a 6-day life with a full page, and a life that ended before the first morning.
// Design reference only; the game never loads it.
(function(){
const {P,R,px}=LA;
const K=P.kraft,INK=P.marker,RED=P.markR,PAPER='#ece6d8',PAPERD='#d2ccbe',RULE='#b8c4cc',MARGIN='#d89a8a',GREY='#6e6a62';
function cardboard(g,x,y,w,h){R(g,'rgba(0,0,0,.4)',x+2,y+2,w,h);R(g,K[1],x,y,w,h);
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=K[0];g.beginPath();g.ellipse(x+w*.32,y+h*.3,w*.34,h*.32,0,0,7);g.fill();g.restore();
  R(g,K[2],x,y,w,2);R(g,K[2],x,y,2,h);R(g,K[3],x,y+h-2,w,2);R(g,K[3],x+w-2,y,2,h);
  for(let i=x+3;i<x+w-3;i+=4){px(g,K[3],i,y+1);px(g,K[0],i+1,y);px(g,K[0],i+2,y);}}
function tape(g,x,y,w,h){R(g,P.tape[1],x,y,w,h);R(g,P.tape[0],x,y,w,1);R(g,P.tape[2],x,y+h-1,w,1);for(let i=x;i<x+w;i+=3)px(g,P.tape[2],i,y+h);}
function sheet(g,x,y,w,h,lh){R(g,'rgba(30,20,10,.45)',x+3,y+3,w,h);R(g,PAPER,x,y,w,h);R(g,PAPERD,x,y+h-1,w,1);R(g,PAPERD,x+w-1,y,1,h);
  for(let ly=y+20;ly<y+h-4;ly+=lh)R(g,RULE,x+2,ly,w-4,1);R(g,MARGIN,x+22,y+2,1,h-4);
  for(let hx=x+10;hx<x+w-6;hx+=14){R(g,K[1],hx,y,5,3);R(g,PAPERD,hx,y+3,5,1);}}
// the photo: the portrait from the builder, faded like an old print, in a white border, taped at the top
// the head and shoulders only (48 x 50 of the 64 x 64 portrait), so the story keeps a full line beside it
function photo(g,x,y,t){const j=LAD.JOBS.filter(j=>j.id===t.job)[0],d=LA.dress(t.looks,j.outfit),pt=LA.portrait(Object.assign({mood:'ok'},d));
  const w=56,h=64;R(g,'rgba(30,20,10,.45)',x+3,y+3,w,h);R(g,'#f4f0e6',x,y,w,h);R(g,'#d8d2c4',x,y+h-1,w,1);R(g,'#d8d2c4',x+w-1,y,1,h);
  g.drawImage(pt,8,6,48,50,x+4,y+4,48,50);
  R(g,'rgba(232,210,170,.22)',x+4,y+4,48,50);// faded like an old print
  tape(g,x+15,y-3,26,6);return j;}
const RUNS={
  long:{t:'Luis',lasted:'Lasted 6 days, 14 hours.',how:['Killed by the dead','in the Starlite Motor Inn.'],
    best:'2nd best run on Standard.',moments:[['DAY 1','First kill.'],['DAY 1','Claimed 18 Birch St.'],['DAY 3','First attack held.'],['DAY 5','Found a keepsake.'],['DAY 6','Scavenging reached 3.']],
    seed:'Seed 7 · Standard · Fall',on:0},
  short:{t:'Kevin',lasted:'Lasted 19 hours.',how:['Bitten, and turned','before morning.'],
    best:'',moments:[],seed:'Seed 41 · Harsh · Winter',on:1}
};
function button(g,x,y,w,t,on){g.font='16px VT323';R(g,'rgba(60,40,20,.35)',x+1,y+1,w,17);R(g,on?'#e2c48e':K[0],x,y,w,17);R(g,K[3],x,y+16,w,1);
  if(on){g.strokeStyle=P.cyan;g.lineWidth=2;g.strokeRect(x-1,y-1,w+2,19);}g.fillStyle=INK;g.fillText(t,x+(w-g.measureText(t).width)/2,y+1);}

function page(g,W,H,r){
  R(g,'#0c0e10',0,0,W,H);
  const lh=14,bt=H-13-24,top=4;cardboard(g,4,top,W-8,bt-top-4);
  const sx=10,sy=top+6,sw=W-20,sh=bt-top-36;sheet(g,sx,sy,sw,sh,lh);tape(g,sx+sw/2-60,sy-3,22,6);
  const t=LAD.TEMPLATES.filter(t=>t.name===r.t)[0],j=photo(g,sx+sw-62,sy+8,t),wt=LAD.want(t.want);
  g.textBaseline='top';const tx=sx+28;
  // on the rules: name, job, want
  g.font='16px "Press Start 2P"';g.fillStyle=INK;g.fillText(r.t.toUpperCase(),tx,sy+8);
  g.font='16px VT323';g.fillStyle=INK;
  const line=n=>sy+20+n*lh-13;
  // on a short screen the two blank lines go, so the whole story still fits
  const gap=(sh-24)/lh>=15?1:0;
  g.fillText(j.name+'.',tx,line(2));g.fillText('Want: '+wt.name+'.',tx,line(3));
  // how long, and how it ended
  g.fillStyle=RED;g.fillText(r.lasted,tx,line(4+gap));g.fillStyle=INK;r.how.forEach((s,i)=>g.fillText(s,tx,line(5+gap+i)));
  // big moments
  const my=line(7+2*gap)+3;g.font='8px "Press Start 2P"';g.fillStyle=RED;g.fillText('BIG MOMENTS',tx,my);
  if(r.moments.length){r.moments.forEach(([d,s],i)=>{const y=line(8+2*gap+i);R(g,INK,sx+12,y+6,6,2);g.font='12px VT323';g.fillStyle=GREY;g.fillText(d,tx,y+2);g.font='16px VT323';g.fillStyle=INK;g.fillText(s,tx+34,y);});}
  else{g.font='16px VT323';g.fillStyle=GREY;g.fillText('None. It was a short one.',tx,line(8+2*gap));}
  if(r.best){const by=line(8+2*gap+r.moments.length);g.font='12px VT323';g.fillStyle=RED;g.fillText(r.best,tx,by+2);}
  // the seed and preset under the sheet, on the cardboard
  g.font='16px VT323';g.fillStyle=INK;const sd=r.seed;g.fillText(sd,(W-g.measureText(sd).width)/2,sy+sh+5);
  // rows
  const bw=(W-8-2*6)/3|0;['New world','Same seed','Best runs'].forEach((t,i)=>button(g,4+i*(bw+6),bt,bw,t,i===r.on));
  R(g,'#101416',0,H-13,W,13);g.font='12px VT323';g.fillStyle='#c8ccc0';const kh='Left/Right pick   A go';g.fillText(kh,(W-g.measureText(kh).width)/2,H-13);
}
window.drawDeath=function(cv,which){const W=cv.width,H=cv.height,g=cv.getContext('2d');g.imageSmoothingEnabled=false;g.textBaseline='top';page(g,W,H,RUNS[which]||RUNS.long);};
})();
