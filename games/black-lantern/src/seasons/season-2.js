// Black Lantern · seasons/season-2.js
// Season 2's data (spec 009, step 1; spec 027): its regular cases in queue order, then its agency cases ({id, at, finale}:
// the number of closed regular cases that unlocks each, and which is the finale) and Big Hat's lines for each unlock and
// the season's end, by how the finale ends. Set up the same way as seasons/season-1.js, from the secret arc in story/.
// Every case listed here is built. A case listed that isn't built simply doesn't pin, and an agency case that isn't
// built never unlocks (season.js checks the case exists).
// Season 2's board set (spec 024, step 8; spec 034 kit 27): the yellow creep's sallow cork and paper, brass pins, the
// season pieces in order (a ticket stub, the playbill's Act I page, a yellow tatter, the Act II page, a length of yellow
// thread, a page with its act torn off), the tatter stirring and the light dimming, the board acting wrong, and Big
// Hat's notes. Signs and words are drawn fresh, from Chambers' play only.
const S2_BOARD=(()=>{
 const D=PC.dark,R=(x,y,w,h,c)=>pR(x,y,w,h,c),T=BLS.BOARD.s2Pieces,BRASS='#b0962e',INK='#120d14',PALE='#e6da8c',SALLOW='#cdbd6a';
 const pin=(x,y)=>drawPin(x,y,BRASS);
 const ticket={id:'ticket',w:32,h:20,draw(x,y,now,turn){kDraw(x,y,32,20,11+turn,()=>{kShadow(32,20);R(0,1,32,18,D);R(1,2,30,16,SALLOW);R(1,2,30,1,PALE);
  for(let i=0;i<8;i++)R(22,3+i*2,1,1,'#7d6233');  // the perforation, and the stub past it
  pT(T.admit[0],3,2,INK,10);pT(T.admit[1],6,10,INK,10);R(25,6,4,8,BRASS);R(26,7,2,6,'#7a5a14')});pin(x+27,y+1)}};  // pinned through the stub
 const bill=(id,act,torn)=>{const h=torn?34:44;return{id,w:40,h,draw(x,y,now,turn){kDraw(x,y,40,h,(torn?3:-5)+turn,()=>{kShadow(40,h);
  R(0,0,40,h-3,D);R(1,1,38,h-5,PALE);R(1,1,38,3,SALLOW);
  const z=T.bill.some(l=>pW(l,10)>=36)?9:10;for(const [j,l] of T.bill.entries())pT(l,20-Math.round(pW(l,z)/2),7+j*8,INK,z);  // a title too wide for the paper drops a size, both lines alikeR(5,25,30,1,BRASS);
  if(act)pT(act,20-Math.round(pW(act,10)/2),27,'#7a5a14',10);
  for(let i=0;i<10;i++){const k=(i*5+(torn?2:0))%3;R(1+i*4,h-4,4,k+1,PALE);R(1+i*4,h-4+k+1,4,1,D)}  // the torn bottom edge
  R(1,h-5,1,1,'#b8a95e');R(37,8,1,6,'#d8cc7e')});pin(x+19,y+1)}}};
 const tatter={id:'tatter',w:14,h:32,draw(x,y,now,turn,i){const k=(Math.floor(now/300)+(i|0)*11)%23,st=k===0?1:k===1?2:k===2?1:0;  // it stirs with no draft
  kDraw(x,y,14,32,4+turn,()=>{[[0,0,10],[1,5,9],[0,10,8],[2,15,7],[1,20,6],[3,25,4]].forEach(([a,b,w],j)=>{const o=j>1?st*(j-1)/2|0:0;R(a+o,b,w,5,BRASS);R(a+o+w-2,b,2,5,'#7d6a1e')});
   R(2+st,28,2,4,BRASS);R(6+st,27,2,3,'#7d6a1e');R(2,1,2,14,'#cdb24a')});pin(x+5,y+1)}};
 const thread={id:'thread',w:24,h:14,draw(x,y,now,turn){kDraw(x,y,24,14,-4+turn,()=>{
  [[2,3],[3,3],[4,4],[5,5],[6,6],[7,6],[8,7],[9,8],[10,8],[11,8],[12,7],[13,6],[14,6],[15,7],[16,8],[17,9],[18,10],[19,10],[20,9],[21,8],[21,7],[20,6],[19,6],[18,7]].forEach(([a,b])=>{R(a,b+1,1,1,'rgba(18,14,24,.45)');R(a,b,1,1,PALE)});
  R(5,5,1,1,BRASS);R(12,7,1,1,BRASS);R(19,10,1,1,BRASS)});pin(x+2,y+3)}};  // pinned at one end, the rest loose
 return{pieces:[ticket,bill('bill1',T.act1),tatter,bill('bill2',T.act2),thread,bill('bill3',null,true)],notes:BLS.BOARD.seasonNotes[2],wrong:true,dim:true,
  colors:{frame:'#2b2014',frameLo:'#1a130b',cork:'#7d6233',corkLo:'#5a4522',dots:['#5e4a24','#9a7c42','#6a5228'],paper:PALE,paperShut:'#cdbd7a',
   file:'#7a6a3a',town:'#7a5a14',sticky:SALLOW,stickyInk:'#2b2014',pinShut:BRASS,ring:'rgba(176,150,46,.5)',ringLo:'rgba(176,150,46,.22)',trim:BRASS,head:PALE}}})();
registerSeason({n:2,board:S2_BOARD,
 regular:['still-life','sunrise-service','golden-years','high-water','phase-four','ghost-light'],
 agency:[{id:'lantern-04',at:2},{id:'lantern-05',at:4},{id:'lantern-06',at:6,finale:true}],
 text:{unlock:{'lantern-04':['Somebody pinned a picture on my board.','I want to know who. Then I want to know how she\'s in it.'],
  'lantern-05':['Weather service called. Weather service don\'t call.','Two suns over a lake in Michigan. Every July. One of \'em\'s lyin\'.'],
  'lantern-06':['No folder this time. It came in on its own.','It\'s got our address on it. Says opening night.']},end:{
  clean:['Season\'s over. Go home.','Cork\'s bare. I took every pin out myself and counted \'em. Counted \'em twice.','Couple dozen people woke up this mornin\' in their own beds and cried about it and don\'t know why.','...Next year somethin\' wet. I can feel it in my knee.'],
  costly:['Season\'s over. Go home.','Somebody\'s standin\' on a beach that ain\'t anywhere, holdin\' a door shut with their whole self.','I put their name on the plaque. Spelled it right. Checked it three times.','...Next year, I\'m gonna ask what\'s on the other side of all that water. I\'m gonna ask polite.'],
  worst:['Season\'s over. I think.','Woke up in my own chair with a pie in my lap. Pumpkin. I don\'t eat pumpkin.','Board\'s full again. I didn\'t pin it. You didn\'t pin it.','...Tide\'s comin\' in somewhere. I can hear it from here.']}},
 // every mark in the season (spec 025, step 7): each case's part B adds its own marks here as it's built. {id, by} is a
 // mark a case not built yet will set (a built case reads it ahead of time; season.js seasonMarkProblems)
 marks:['s2-still-life.end-clean','s2-still-life.end-costly','s2-still-life.end-worst',
  's2-still-life.side-hidden','s2-still-life.side-bagged','s2-still-life.side-burned','s2-still-life.saved','s2-still-life.lost',
  's2-sunrise-service.end-clean','s2-sunrise-service.end-costly','s2-sunrise-service.end-worst',
  's2-sunrise-service.side-hidden','s2-sunrise-service.side-bagged','s2-sunrise-service.side-burned','s2-sunrise-service.door-open','s2-sunrise-service.door-shut',
  's2-golden-years.end-clean','s2-golden-years.end-costly','s2-golden-years.end-worst',
  's2-golden-years.side-hidden','s2-golden-years.side-bagged','s2-golden-years.side-burned','s2-golden-years.kept',
  's2-high-water.end-clean','s2-high-water.end-costly','s2-high-water.end-worst',
  's2-high-water.side-hidden','s2-high-water.side-bagged','s2-high-water.side-burned','s2-high-water.saved','s2-high-water.lost',
  's2-phase-four.end-clean','s2-phase-four.end-costly','s2-phase-four.end-worst',
  's2-phase-four.side-hidden','s2-phase-four.side-bagged','s2-phase-four.side-burned','s2-phase-four.door-open','s2-phase-four.door-shut',
  's2-ghost-light.end-clean','s2-ghost-light.end-costly','s2-ghost-light.end-worst',
  's2-ghost-light.side-hidden','s2-ghost-light.side-bagged','s2-ghost-light.side-burned','s2-ghost-light.kept',
  's2-lantern-04.dot-home','s2-lantern-04.dot-forgot','s2-lantern-04.dot-cast',
  's2-lantern-05.lake-custom','s2-lantern-05.lake-walked','s2-lantern-05.lake-broken']
});
