// Black Lantern · seasons/season-1.js
// Season 1's data (spec 009, step 1): its regular cases in queue order, then its agency cases ({id, at, finale}: the
// number of closed regular cases that unlocks each, and which is the finale) and Big Hat's lines for each unlock and the
// season's end. A case listed here that isn't built yet simply doesn't pin.
// Agency cases are built as cases/lantern-nn.js like any case (specs 014, 015). One that isn't built yet never
// unlocks (season.js checks the case exists). Big Hat's unlock lines come with each agency case's part B (LANTERN 01's are in, Nov 23, 2026) and the
// season-end lines with the finale's. Moved here from the retired private repo on Nov 23, 2026 (Keegan's call).
// Season 1's board set (spec 024, step 7): today's colors, its six season pieces in the order they go up (one per
// closed case, starting over with each piece turned a little), and Big Hat's notes (strings.js). Motion: the leaves stir
// now and then and the paper lantern's glow breathes, in steps of 300 ms or slower (studio-bible/art-style.md, Animation).
// Acting wrong: off. Each piece draws in its own w × h box at x, y, lit from the top left.
const S1_BOARD=(()=>{
 const D=PC.dark,R=(x,y,w,h,c)=>pR(x,y,w,h,c);
 const lantern={id:'lantern',w:16,h:22,draw(x,y,now,turn){const lv=[0,1,2,3,4,4,3,2,1,0][Math.floor(now/400)%10];
  cx.fillStyle=`rgba(255,190,90,${(.10+lv*.035).toFixed(3)})`;cx.beginPath();cx.arc(x+8,y+12,13,0,Math.PI*2);cx.fill();  // the warm glow on the cork
  kDraw(x,y,16,22,5+turn,()=>{kShadow(14,17,1,3);R(5,0,6,3,D);R(6,1,4,1,'#5a4a3a');R(1,3,14,17,D);
   R(2,4,12,15,'#c8602a');R(2,4,4,15,'#e0843a');R(3,5,2,13,'#f0a050');R(12,4,2,15,'#9a4420');  // paper, lit from the left
   R(2,8,12,1,'#8a3c1a');R(2,13,12,1,'#8a3c1a');  // the ribs
   cx.globalAlpha=.55+lv*.1;R(6,9,4,4,'#ffe08a');R(7,10,2,2,'#fff6c8');cx.globalAlpha=1;  // the candle inside, breathing
   R(5,20,6,2,D);R(6,20,4,1,'#5a4a3a')});drawPin(x+7,y+1,PC.rust)}};
 const leaf=(x,y,deg,c,h,v)=>kDraw(x,y,10,16,deg,()=>{[[4,0,2],[2,2,6],[1,4,8],[0,6,10],[1,8,8],[2,10,6],[4,12,2]].forEach(([a,b,w])=>R(a,b,w,2,c));
  R(2,4,3,2,h);R(1,6,3,2,h);R(5,1,1,15,v);R(3,6,2,1,v);R(6,8,2,1,v)});
 const leaves={id:'leaves',w:20,h:22,draw(x,y,now,turn,i){const k=(Math.floor(now/300)+(i|0)*7)%20,st=k===0?3:k===1?-2:k===2?1:0;  // a stir now and then
  leaf(x+1,y+5,-25+turn+st,'#8a3a1e','#b5532e','#5a2414');leaf(x+8,y+1,20+turn-st,'#b5532e','#e08a3a','#7a2e18')}};
 const polaroid={id:'polaroid',w:22,h:26,draw(x,y,now,turn){kDraw(x,y,22,26,-9+turn,()=>{kShadow(22,26);R(0,0,22,26,D);R(1,1,20,24,'#ece4d0');R(1,1,20,1,'#f8f2e4');R(1,23,20,2,'#d6ccb4');
  R(3,3,16,15,'#1b1f33');R(3,3,16,4,'#2a3048');R(3,13,16,5,'#121a16');
  [[4,8],[7,6],[10,9],[13,5],[16,8]].forEach(([a,b])=>{R(a,b,2,18-b,'#0a100c');R(a-1,b+2,4,2,'#0a100c');R(a-1,b+5,4,2,'#0a100c')});
  R(15,4,1,1,'#e8dcc0')});drawPin(x+10,y+1,PC.mus)}};  // a dark treeline, one pale light in it
 const napkin={id:'napkin',w:22,h:18,draw(x,y,now,turn){kDraw(x,y,22,18,7+turn,()=>{kShadow(22,18);R(0,0,22,18,'#b8ae98');R(1,1,20,16,'#f2ecdc');R(1,1,20,1,'#fffaf0');
  for(let i=0;i<5;i++)R(1+i*4,16,3,1,'#d8cfba');R(11,1,1,16,'#e0d8c4');  // the fold and the crinkle
  cx.strokeStyle='#c0603a';cx.lineWidth=2;cx.beginPath();cx.arc(6,7,3.5,0,Math.PI*2);cx.stroke();R(5,6,2,2,'#f2ecdc');  // the shop's donut, printed
  R(11,5,8,1,'#c0603a');R(11,8,6,1,'#c0603a');
  cx.strokeStyle='rgba(122,74,38,.45)';cx.lineWidth=1.5;cx.beginPath();cx.arc(15,12,4,.2,Math.PI*1.6);cx.stroke()});drawPin(x+10,y+1,'#9a92c8')}};  // a coffee ring
 const roadmap={id:'roadmap',w:24,h:18,draw(x,y,now,turn){kDraw(x,y,24,18,-6+turn,()=>{kShadow(24,18);R(0,0,24,18,'#8a8a6a');R(1,1,22,16,'#e4e0c0');R(1,1,11,16,'#eeead0');R(12,1,1,16,'#b8b490');  // folded once
  R(2,6,20,1,'#c03a2a');R(9,1,1,16,'#c03a2a');R(14,2,1,14,'#3a5a9a');R(15,11,7,1,'#3a5a9a');R(3,12,6,4,'#a8c08a');R(17,3,5,3,'#8ab0c8');
  R(19,13,2,2,D);R(22,0,2,2,'#7d5a30');R(0,15,3,3,'#7d5a30')});drawPin(x+6,y+1,'#3fa8a0')}};  // a torn corner and a ringed town
 const candle={id:'candle',w:10,h:20,draw(x,y,now,turn){kDraw(x,y,10,20,3+turn,()=>{R(1,18,9,2,'rgba(18,14,24,.45)');R(0,17,10,2,'#d8ceb4');R(1,16,3,2,'#e8e0cc');  // the wax that ran onto the cork
  R(2,6,6,12,D);R(3,7,4,10,'#e8e0cc');R(3,7,1,10,'#fbf6e8');R(6,7,1,10,'#bcb29a');R(2,9,1,4,'#e8e0cc');R(7,11,1,3,'#e8e0cc');
  R(4,3,1,4,'#2a2220');R(5,2,1,2,'#3a3230');R(4,6,2,1,'#5a4a3a')})}};  // burned down, the wick black
 return{pieces:[lantern,leaves,polaroid,napkin,roadmap,candle],notes:BLS.BOARD.seasonNotes[1],wrong:false}})();
registerSeason({n:1,board:S1_BOARD,
 regular:['still-harvest','good-manners','lot-83','lost-hour','tracking','dead-air'],
 agency:[{id:'lantern-01',at:2},{id:'lantern-02',at:4},{id:'lantern-03',at:6,finale:true}],
 text:{unlock:{'lantern-01':['Sit.','Not a town this time. This one\'s ours.'],'lantern-02':['Got a letter. Addressed to us. By name.','Nobody outside this outfit knows our name.'],
  'lantern-03':['No folder this time.','Somebody upstairs took the folders. I got the address anyway.']},end:{
  clean:['Season\'s over. Go home.','Upstairs reinstated me. Nobody upstairs can tell me who suspended me in the first place.','A lot of people got let go last night. They\'re all walkin\' around this mornin\' a little lighter and they don\'t know why.','...Next season I\'m puttin\' a new photo on the board. Don\'t ask me whose.'],
  costly:['Season\'s over. Go home.','There\'s a box in a vault in Suitland with a lantern on the lid, and upstairs has a meetin\' about it every Tuesday.','I been to three. Nobody says what\'s in it. Everybody whispers.','...Next season, we find out who he was collectin\' for. I got a feelin\' it ain\'t gonna be polite.'],
  worst:['Season\'s over. I don\'t care. Go home.','He\'s out there with half a book and all the time in the world.','Every signature you hear about, every miracle on the local news. That\'s him. That\'s us, next season.','...Get some sleep. I ain\'t gonna.']}}
});
