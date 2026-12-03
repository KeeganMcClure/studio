// Black Lantern · cases/sunrise-service.js
// CASE: Sunrise Service (FILE 08), Bellwether, Arkansas, a hill town of three hundred the week before Easter (spec 029).
// Season 2, regular slot R2. A quiet case: the agents come as a gospel-music researcher and crew recording old hymns.
// Part A (Dec 3, 2026): the card, every map (the crossroads, Little Zion on the ridge with its vestibule, sanctuary,
// fellowship hall and church kitchen, the graveyard behind it, the Moss place and its kitchen, the parsonage and the
// pastor's study by day, and the other church behind the sanctuary's back door, by night), the townsfolk on the map and in
// the dialog box, Big Hat's own briefing place, and stand-in scripts so every map walks and every door and turn of the day
// goes where it should. The back door is a wrong door (spec 026) with a stand-in trigger: by day it opens on the
// graveyard, at night on the other church, and going back through it always returns you. No clues, fights or story yet:
// those are part B, written from the secret case file, which also sets the door's real triggers. The finale area is part
// B too.
// Art is cases/sunrise-service-art.js (window.SSA), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. Walk Bellwether. When you\'re ready, wait in the van for the Good Friday service.',
  'Night 1. The Good Friday evening service at Little Zion.',
  'Day 2. The parsonage, the graveyard and the church kitchen. The van waits for the last night.',
  'Night 2. Saturday night into Easter morning. (The rest comes with the story.)'],
 phase:['DAY 1 · GOOD FRIDAY','NIGHT 1 · GOOD FRIDAY','DAY 2 · HOLY SATURDAY','NIGHT 2 · EASTER EVE'],
 // ---- the briefing (stand-in) ----
 open1:'GOOD FRIDAY · 11:40 AM · 64°F',
 open2:'A text from an unlisted number: "HWY 62. STATE LINE. THE FIREWORKS STAND."',
 brief:['A fireworks stand shut for the season, plywood over the windows. One bulb. Crates of sparklers stacked to the roof.',
  ['BIG HAT','Agent {code}. Sit on a crate. Don\'t smoke.'],
  ['BIG HAT','Bellwether, Arkansas. Three hundred people and a church on a hill. A boy\'s missin\'.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'church',label:'The church',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Little Zion.'},
  {id:'door',label:'The door',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the back door.'},
  {id:'mother',label:'The mother',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Caleb\'s mother.'},
  {id:'town',label:'The town',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the town.'}],
 brief2:[['BIG HAT','You go in recordin\' hymns for the state. Folks love bein\' recorded.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'SUNRISE SERVICE (stand-in). Walk Bellwether with A. Wait in the van to move on. START for your notebook.',
 // ---- doors, the van and the days ----
 shutNight:'Dark inside. Locked for the night.',
 feedShut:'TACKETT FEED & SEED. Closed. A hand-lettered card: BACK MONDAY · HAPPY EASTER.',
 parsonNight:'The road to the parsonage. The pastor\'s house is dark. Come back by day.',
 county:'The road runs on toward the county line. Not yet.',
 van:'The van. Recording gear in the back, a microphone stand rattling against the window.',
 vanOpt:{wait1:'Wait for the evening service',sleep:'Call it a night',wait2:'Wait for Saturday night'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait in the van for the Good Friday service?',wait1Close:'The feed store and the café close for the night.',
 wait1:['The sun goes down behind the ridge. The redbuds go grey.','Up on the hill, every window in Little Zion lights at once.'],
 sleepQ:'Call it a night?',sleepClose:'The evening service ends.',
 sleep:['You sleep at a motor court two towns over. Whippoorwills all night.','Saturday comes up warm and green.'],
 wait2Q:'Wait for Saturday night?',wait2Close:'The county records office and the parsonage close, and won\'t open again by day.',
 wait2:['The crossroads empties early. Everybody\'s saving themselves for sunrise.','Up on the ridge, the church is lit. No cars outside it.'],
 night2:'Stand-in: the last night comes with the story.',
 // ---- the crossroads ----
 feedSign:'TACKETT FEED & SEED. Chick days, the sign says. Peeping from somewhere inside.',
 fireHall:'BELLWETHER VOLUNTEER FIRE DEPT. The truck\'s washed for the Easter parade.',
 truck:'The fire truck. Older than the man who drives it, and shinier.',
 cafe:'MAYHAW CAFÉ. Pie in the window. A bell over the door.',
 cafeNight:'MAYHAW CAFÉ. Chairs up on the tables.',
 pump:'One gas pump, the numbers rolled by hand. A paper sign: CASH ONLY · PAY INSIDE.',
 townSign:'BELLWETHER · POP. 300.',
 churchSign:'A hand-painted arrow: LITTLE ZION · UP THE HILL · ALL WELCOME.',
 bench:'A bench with a plaque for somebody\'s mama.',
 mailbox:'A mailbox, its flag down.',
 // ---- the ridge ----
 nameBoard:'LITTLE ZION. A name board on two posts, fresh-painted for Easter.',
 church:'Little Zion. White frame, one steeple, a bell in it.',
 churchNight:'Little Zion, every window lit.',
 lot:'The gravel lot. Tire ruts, a dropped bulletin.',
 pickup:'A car, keys in it. Nobody here locks anything.',
 // ---- the church inside ----
 bellRope:'The bell rope, tied off on its cleat.',
 guestBook:'A guest book on a stand. Names going back to fall, in pencil and pen.',
 bulletins:'A rack of bulletins for Easter. Not printed yet. A stack of blank ones.',
 hooks:'Coat hooks. A rain bonnet, a choir robe, a boy\'s windbreaker.',
 lilies:'Easter lilies in foil-wrapped pots, lined up on the floor.',
 pew:'A pew. Hymnals in the rack.',
 pulpit:'The pulpit. A Bible open on it, a ribbon to mark the place.',
 piano:'The piano. The pedal squeaks.',
 hymnBoard:'The hymn board. The numbers from last Sunday.',
 window:'A tall window. Plain glass, the hills in it.',
 backDoor:'The back door.',
 // ---- the other church (stand-ins, plain) ----
 oldPew:'A bench of grey boards. Hymnals in the rack, yellow at the edges.',
 oldPulpit:'A pulpit of bare boards.',
 organ:'A pump organ. The keys are yellow.',
 oldLamp:'An oil lamp on the wall. Its light is pale.',
 oldWindow:'A tall window. Only dark in it.',
 frontShut:'The doors at the far end won\'t open.',
 // ---- the fellowship hall and kitchen ----
 longTable:'Folding tables, set for Sunday dinner.',
 chairs:'Folding chairs.',
 eggPoster:'A poster in crayon: EGG HUNT · SAT 2 PM · ALL KIDS.',
 baskets:'Egg-hunt baskets, stacked.',
 urn:'A coffee urn the size of a child.',
 stove:'The stove. Two pots going.',
 sink:'The sink. Dyed eggs drying on a towel beside it.',
 fridge:'The fridge. A sign-up sheet for Easter dinner.',
 eggs:'A counter covered in deviled eggs, under plastic wrap.',
 // ---- the Moss place ----
 mossHouse:'The Moss house. White frame, a porch with a swing.',
 clothes:'A clothesline. Church clothes drying.',
 mossTruck:'A car with a dent in the trunk.',
 mossTable:'The kitchen table. Three chairs, one pushed in neat.',
 mossFridge:'The fridge. A boy\'s drawing of a church, a picture of a baseball team.',
 cap:'A boy\'s ball cap on a hook by the door.',
 calendar:'A church calendar, open to April.',
 radio:'A radio on the counter, turned down low.',
 // ---- the parsonage ----
 parsonage:'The parsonage. Brick, neat, the lawn mown in stripes.',
 garden:'A vegetable garden, just planted. Little flags on sticks.',
 parsonCar:'A sedan, clean as a whistle.',
 books:'Shelves of books. Commentaries, hymnals, a few paperbacks.',
 desk:'The pastor\'s desk. A sermon in longhand.',
 diploma:'A framed diploma from a Bible college.',
 // ---- trees ----
 dogwood:'A dogwood, white with bloom.',
 redbud:'A redbud, pink all the way down its branches.',
 cedar:'An old cedar, dark and thick.',
 grave:'A headstone.',
 graveOld:'An old headstone, the name worn off.',
 wall:'A low stone wall.',
 gate:'The graveyard gate. It squeals.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  pastor:[['PASTOR JUDD','Noah Judd. I\'m the pastor here.'],['PASTOR JUDD','Stand-in line.']],
  darlene:[['DARLENE','Darlene Moss.'],'She doesn\'t sit down.',['DARLENE','Stand-in line.']],
  tanner:[['TANNER','...'],'He won\'t look up from his shoes.',['TANNER','Stand-in line.']],
  opal:[['MISS OPAL','Opal Riggs. I play.'],'The flowers on her hat nod when she does.',['MISS OPAL','Stand-in line.']],
  deacon:[['DEACON BELL','Harlan Bell. Deacon, forty years.'],['DEACON BELL','Stand-in line.']],
  verna:[['VERNA','Verna Tackett. Feed store\'s mine.'],'The hen under her arm looks you over.',['VERNA','Chicks are a dollar. Hen\'s not for sale.']],
  dale:[['DALE','Dale Fite. Volunteer fire.'],['DALE','Parade\'s Sunday after service. Truck\'s the whole parade.']],
  crowd:'They nod at you, polite, and wait for you to move on.',
  service:'They\'re singing. They don\'t stop for you.'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 029, The card).
const caseCard={file:8,title:'SUNRISE SERVICE',town:'BELLWETHER',place:'EASTER WEEK · BELLWETHER, AR',
 hook:['A church door opens on another church.','A boy is still singing on the far side.'],pin:'#e58fc0'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Good Friday), 1 night 1 (the evening service), 2 day 2 (Holy Saturday), 3 night 2 (Easter eve;
// spec 029, Day and night). Each turn waits for Go on / Not yet naming what closes; part A's stand-in is the crew's van.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// The back door's stand-in trigger (part B sets the real ones): at night it opens on the other church (map state 'b'),
// by day on the graveyard. Set only on a turn of the day, while the sanctuary is off screen (spec 026, Changed room).
const setDoor=()=>StudioShift.set(shiftS(),'sanctuary',isNight()?'b':'a');

// ================= MAPS =================
// Every map is drawn by cases/sunrise-service-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' spring grass, 'r' red clay road, 'z' a clay path worn in the grass,
// 'e' gravel, 'a' asphalt, ',' concrete, 'w' wood floor, 'n' linoleum, 'v' tile, 'o' the other church's bare grey boards.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.SSA,creep:'earlyMid'}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folkOf=list=>list.map(n=>Object.assign(n,{talk:()=>play(TEXT.folk[n.talkAs||n.id])}));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0)}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const trees=(M,k,list)=>list.forEach(([x,y,big])=>{put(M,k,x,y,1,1,{big:!!big,v:(x+y)%3});M.O[x+','+y]=look(TEXT[k])});
// the shift exits (spec 026): the doors whose way can change, plus the graveyard's, so the never-stranded walk is exact
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);M.warps[k]=f});

// ---- THE CROSSROADS: the feed store, the ridge road up to Little Zion, the fire hall, the café and its pump (40 x 22) ----
// Rows 0-2 the hills behind, with the church small on the ridge; the north side rows 3-7, doors in row 7; the concrete
// apron row 8, the highway rows 9-11, the gravel shoulder row 12; grass below. The ridge road runs up between the feed
// store and the fire hall (x 18-20). West: the parsonage road (by day). East: the lane to the Moss place.
function buildCrossroads(){const N=isNight(),M=blank('crossroads','BELLWETHER',40,22,'g');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,40,8);lay(M,0,8,40,1,',');lay(M,0,9,40,3,'a');lay(M,0,12,40,1,'e');
 put(M,'skyline',0,0,40,3,{walk:1});
 put(M,'feed',1,3,10,5,{walk:1,door:5});M.O['5,7']=look(TEXT.feedSign);M.O['3,7']=M.O['8,7']=look(TEXT.feedSign);
 put(M,'firehall',22,3,9,5,{walk:1});lookAll(M,row(22,7,9),TEXT.fireHall);M.O['25,7']=M.O['26,7']=M.O['27,7']=look(N?TEXT.fireHall:TEXT.truck);
 put(M,'cafe',32,3,8,5,{walk:1,door:35});M.O['35,7']=M.O['33,7']=look(N?TEXT.cafeNight:TEXT.cafe);
 // the ridge road up the hill
 lay(M,18,0,3,8,'r');put(M,'ridgeroad',18,0,3,8,{walk:1});
 M.warps['18,0']=M.warps['19,0']=M.warps['20,0']=()=>goTo('ridge',14,20,'up');
 put(M,'churchsign',16,7);M.O['16,7']=look(TEXT.churchSign);
 trees(M,'redbud',[[12,6],[15,5,1]]);trees(M,'dogwood',[[11,4],[14,3]]);
 put(M,'pump',38,8);M.O['38,8']=look(TEXT.pump);
 put(M,'lamp',21,8);put(M,'lamp',10,12);put(M,'lamp',30,12);
 // the crew's van on the shoulder, and a parked pickup by day
 put(M,'van',13,12,3,1);[13,14,15].forEach(x=>M.O[x+',12']={id:'van',name:'VAN',look:TEXT.van,opts:()=>vanOpts()});
 if(!N){put(M,'car',33,12,3,1,{tint:'#5a6a7a',pickup:1});lookAll(M,row(33,12,3),TEXT.pickup)}
 // south side: the town sign, a bench, a mailbox, trees in bloom
 put(M,'townsign',4,14,3,1);lookAll(M,row(4,14,3),TEXT.townSign);put(M,'bench',22,14,2,1);lookAll(M,['22,14','23,14'],TEXT.bench);
 put(M,'mailbox',27,13);M.O['27,13']=look(TEXT.mailbox);
 trees(M,'dogwood',[[1,17,1],[10,19],[17,16,1],[26,19],[37,16,1]]);trees(M,'redbud',[[7,16],[14,20],[21,18,1],[31,17],[34,20]]);
 // west: the parsonage road (day only); east: the lane to the Moss place
 if(N)bounceDir(M,['0,9','0,10','0,11'],TEXT.parsonNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('parsonage',24,10,'left');
 M.warps['39,9']=M.warps['39,10']=M.warps['39,11']=()=>goTo('mosslane',1,11,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'verna',x:6,y:8,dir:'down'},{id:'dale',x:26,y:8,dir:'down'},{id:'f1',x:34,y:8,dir:'left',talkAs:'crowd'},{id:'tanner',x:9,y:13,dir:'up'});
 else if(ph()===2)NP.push({id:'verna',x:7,y:8,dir:'down'},{id:'dale',x:28,y:8,dir:'left'},{id:'f2',x:36,y:8,dir:'down',talkAs:'crowd'});
 else if(ph()===1)NP.push({id:'dale',x:24,y:8,dir:'down'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE RIDGE: Little Zion's front, its gravel lot, the road down, the path round to the graveyard (30 x 22) ----
// The church stands on rows 1-9 (x 9-20), its steeple rising into the sky rows, the double doors at x 14-15, row 9.
function buildRidge(){const N=isNight(),M=blank('ridge','LITTLE ZION',30,22,'g');M.alpha=.88;M.warm='#ffd08a';
 put(M,'church',9,0,12,10,{walk:1});block(M,9,0,12,10);door(M,14,9,'vestibule',5,6,'up');door(M,15,9,'vestibule',6,6,'up');
 lookAll(M,['11,9','12,9','17,9','18,9'],N?TEXT.churchNight:TEXT.church);
 lay(M,4,10,22,5,'e');lay(M,14,15,2,7,'r');lay(M,21,6,9,4,'z');lay(M,21,10,4,1,'z');
 put(M,'nameboard',5,11,3,1);lookAll(M,row(5,11,3),TEXT.nameBoard);
 put(M,'lamp',8,10);
 if(!N){put(M,'car',20,12,3,1,{tint:'#8a3a2e',pickup:1});lookAll(M,row(20,12,3),TEXT.pickup)}
 trees(M,'dogwood',[[3,4,1],[25,2,1],[1,12],[27,13,1],[4,19],[24,18]]);trees(M,'redbud',[[6,2],[22,3],[8,17,1],[20,19,1],[11,20],[18,16]]);
 put(M,'cedar',27,5);M.O['27,5']=look(TEXT.cedar);
 // the road down to the crossroads; the path east round to the graveyard
 M.warps['14,21']=M.warps['15,21']=()=>goTo('crossroads',19,1,'down');
 M.warps['29,7']=M.warps['29,8']=()=>goTo('graveyard',1,8,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'deacon',x:17,y:11,dir:'down'});
 else if(ph()===1)NP.push({id:'f3',x:12,y:11,dir:'up',talkAs:'service'},{id:'f4',x:18,y:12,dir:'up',talkAs:'service'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE GRAVEYARD behind Little Zion: the church's back wall and back door across the top, headstones old and new, an
// old cedar, a low stone wall along the bottom with its iron gate, and a footpath down to the crossroads (30 x 20) ----
// Old stones lie toward the church, new ones toward the gate.
const GRAVES=[[3,6,'old'],[6,5,'old'],[9,7,'cross'],[12,6,'old'],[21,6,'old'],[24,7,'round'],[27,6,'old'],
 [4,9,'round'],[7,10,'cross'],[10,10,'round'],[19,9,'round'],[22,10,'flat'],[26,10,'round'],
 [3,13,'flat'],[6,13,'round'],[10,13,'flat'],[19,13,'round'],[22,13,'flat'],[25,13,'cross'],[28,13,'flat']];
function buildGraveyard(){const N=isNight(),M=blank('graveyard','THE GRAVEYARD',30,20,'g');M.alpha=.88;M.warm='#ffd08a';
 put(M,'churchback',9,0,12,5,{walk:1});block(M,0,0,30,5);
 lay(M,0,7,3,3,'z');lay(M,3,8,13,1,'z');lay(M,14,5,2,13,'z');lay(M,16,5,2,1,'z');lay(M,14,17,2,3,'z');
 GRAVES.forEach(([x,y,k],i)=>{put(M,'stone',x,y,1,1,{kind:k,v:i%3});M.O[x+','+y]=look(k==='old'?TEXT.graveOld:TEXT.grave)});
 put(M,'cedar',23,3,1,1,{big:1});M.O['23,4']=look(TEXT.cedar);
 trees(M,'dogwood',[[1,3],[28,4,1]]);trees(M,'redbud',[[2,16],[27,16,1]]);
 // the low wall along row 17, the gate in it, stone corners at the ends
 put(M,'stonewall',0,17,30,1);lookAll(M,row(0,17,30),TEXT.wall);
 put(M,'gate',14,17,2,1,{walk:1,open:!N});block(M,14,17,2,1);open(M,14,17);open(M,15,17);M.O['13,17']=M.O['16,17']=look(TEXT.gate);
 // the back door (17, 4) and the footpath down (through the gate) are shift exits; the side path west goes back to the ridge
 shiftExits(M,'graveyard');
 M.warps['0,7']=M.warps['0,8']=M.warps['0,9']=()=>goTo('ridge',28,8,'left');
 M.npcs=folkOf(ph()===2?[{id:'deacon',x:11,y:11,dir:'left'}]:[]);
 return M}

// ---- interiors: the back wall three tiles tall, the door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.86;M.warm='#ffd08a';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}
function buildVestibule(){const M=room('vestibule','VESTIBULE',12,8,'w');
 open(M,5,2);open(M,6,2);M.warps['5,2']=M.warps['6,2']=()=>goTo('sanctuary',7,12,'up');
 open(M,0,5);M.warps['0,5']=()=>goTo('fellowship',14,5,'left');M.O['0,4']=look('Stairs down to the fellowship hall.');
 put(M,'bellrope',9,0,1,3,{walk:1});M.O['9,2']=look(TEXT.bellRope);
 put(M,'hooks',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.hooks);
 put(M,'guestbook',8,4);M.O['8,4']=look(TEXT.guestBook);put(M,'rack',3,4);M.O['3,4']=look(TEXT.bulletins);
 put(M,'lilies',9,6,2,1);lookAll(M,['9,6','10,6'],TEXT.lilies);
 door(M,5,7,'ridge',14,10,'down');door(M,6,7,'ridge',15,10,'down');return M}
// the sanctuary and the other church share one layout (spec 029, Art: the same building older): the platform and the
// pulpit at the top, the back door at (14, 2), two banks of pews either side of the aisle, the doors to the vestibule below
const PEWS=[6,8,10];
function pews(M,k,t){for(const y of PEWS){put(M,k,2,y,5,1);put(M,k,9,y,5,1);lookAll(M,row(2,y,5).concat(row(9,y,5)),t)}}
function buildSanctuary(){const N=isNight(),M=room('sanctuary','SANCTUARY',16,14,'w',{alpha:.84});
 put(M,'platform',3,3,10,2,{walk:1});
 put(M,'pulpit',7,3,2,1);lookAll(M,['7,3','8,3'],TEXT.pulpit);put(M,'piano',3,3,2,1);lookAll(M,['3,3','4,3'],TEXT.piano);
 put(M,'hymnboard',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.hymnBoard);
 lookAll(M,['4,2','9,2'],TEXT.window);
 pews(M,'pew',TEXT.pew);put(M,'runner',7,5,2,8,{walk:1});
 // the back door: a wrong door (spec 026). Its way depends on the map's state (setDoor above)
 put(M,'backdoor',14,0,1,3,{walk:1,ajar:mapState('sanctuary')==='b'});shiftExits(M,'sanctuary');M.O['14,2']=look(TEXT.backDoor);
 door(M,7,13,'vestibule',5,3,'down');door(M,8,13,'vestibule',6,3,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'pastor',x:9,y:5,dir:'down'},{id:'opal',x:3,y:5,dir:'up'});
 else if(ph()===1)NP.push({id:'pastor',x:6,y:4,dir:'down'},{id:'opal',x:5,y:4,dir:'left'},{id:'darlene',x:3,y:7,dir:'up'},{id:'deacon',x:14,y:11,dir:'left'},
  {id:'f1',x:11,y:7,dir:'up',talkAs:'service'},{id:'f2',x:5,y:9,dir:'up',talkAs:'service'},{id:'f3',x:12,y:9,dir:'up',talkAs:'service'},{id:'f4',x:2,y:11,dir:'up',talkAs:'service'},{id:'tanner',x:10,y:11,dir:'up'});
 M.npcs=folkOf(NP);
 return M}
// ---- THE OTHER CHURCH: the sanctuary's layout, older and unpainted, in pallid light; night only. Reached only through the
// back door, and left the same way (its own doors won't open) ----
function buildOther(){const M=room('otherchurch','THE OTHER CHURCH',16,14,'o',{alpha:.8,light:'night',creep:'middle'});
 put(M,'platform',3,3,10,2,{walk:1,old:1});
 put(M,'oldpulpit',7,3,2,1);lookAll(M,['7,3','8,3'],TEXT.oldPulpit);put(M,'organ',3,3,2,1);lookAll(M,['3,3','4,3'],TEXT.organ);
 [[0,6],[15,6],[0,10],[15,10]].forEach(([x,y])=>put(M,'oillamp',x,y,1,1,{walk:1}));lookAll(M,['4,2','9,2'],TEXT.oldWindow);
 M.O['0,6']=M.O['15,6']=M.O['0,10']=M.O['15,10']=look(TEXT.oldLamp);
 pews(M,'oldpew',TEXT.oldPew);
 put(M,'backdoor',14,0,1,3,{walk:1,old:1});shiftExits(M,'otherchurch');M.O['14,2']=look(TEXT.backDoor);
 open(M,7,13);open(M,8,13);bounceDir(M,['7,13','8,13'],TEXT.frontShut,'up');
 return M}
function buildFellowship(){const M=room('fellowship','FELLOWSHIP HALL',16,10,'n',{alpha:.84});
 open(M,15,5);M.warps['15,5']=()=>goTo('vestibule',1,5,'right');M.O['15,4']=look('Stairs up to the vestibule.');
 open(M,0,5);M.warps['0,5']=()=>goTo('churchkitchen',8,5,'left');M.O['0,4']=look('The kitchen door, propped open with a brick.');
 put(M,'longtable',3,5,4,1);lookAll(M,row(3,5,4),TEXT.longTable);put(M,'longtable',9,5,4,1);lookAll(M,row(9,5,4),TEXT.longTable);
 put(M,'chairs',3,7,4,1);put(M,'chairs',9,7,4,1);lookAll(M,row(3,7,4).concat(row(9,7,4)),TEXT.chairs);
 put(M,'poster',6,0,2,3,{walk:1});lookAll(M,['6,2','7,2'],TEXT.eggPoster);put(M,'baskets',12,3,2,1);lookAll(M,['12,3','13,3'],TEXT.baskets);
 put(M,'urn',2,3);M.O['2,3']=look(TEXT.urn);
 M.npcs=folkOf(ph()===2?[{id:'f1',x:8,y:6,dir:'down',talkAs:'crowd'}]:[]);return M}
function buildChurchKitchen(){const M=room('churchkitchen','CHURCH KITCHEN',10,8,'v');
 open(M,9,5);M.warps['9,5']=()=>goTo('fellowship',1,5,'right');
 put(M,'stove',1,3);M.O['1,3']=look(TEXT.stove);put(M,'sink',2,3);M.O['2,3']=look(TEXT.sink);put(M,'fridge',8,3);M.O['8,3']=look(TEXT.fridge);
 put(M,'eggcounter',3,5,3,1);lookAll(M,row(3,5,3),TEXT.eggs);put(M,'urn',4,3);M.O['4,3']=look(TEXT.urn);
 M.npcs=folkOf(ph()===2?[{id:'opal',x:6,y:4,dir:'left'},{id:'f2',x:2,y:6,dir:'up',talkAs:'crowd'}]:[]);return M}

// ---- THE MOSS PLACE: the house with its porch, the yard and clothesline, the lane (28 x 18) ----
function buildMossLane(){const N=isNight(),M=blank('mosslane','MOSS PLACE',28,18,'g');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,28,2);put(M,'skyline',0,0,28,2,{walk:1});
 put(M,'mosshouse',7,2,9,7,{walk:1,door:11});block(M,7,2,9,7);door(M,11,8,'mosskitchen',5,6,'up');M.O['9,8']=M.O['14,8']=look(TEXT.mossHouse);
 lay(M,0,11,28,2,'r');lay(M,11,9,1,2,'z');lay(M,17,7,3,4,'r');
 put(M,'car',17,8,3,1,{tint:'#3a5a7a',pickup:1});lookAll(M,row(17,8,3),TEXT.mossTruck);
 put(M,'clothesline',20,5,5,1);lookAll(M,row(20,5,5),TEXT.clothes);
 put(M,'mailbox',13,10);M.O['13,10']=look(TEXT.mailbox);
 trees(M,'redbud',[[4,5,1],[26,8],[2,15],[19,16,1]]);trees(M,'dogwood',[[23,2,1],[1,9],[9,15],[25,15,1]]);
 M.warps['0,11']=M.warps['0,12']=()=>goTo('crossroads',38,10,'left');
 bounceDir(M,['27,11','27,12'],TEXT.county,'left');
 M.npcs=folkOf(ph()===0?[{id:'darlene',x:12,y:9,dir:'down'}]:[]);
 return M}
function buildMossKitchen(){const M=room('mosskitchen','MOSS KITCHEN',12,8,'n');
 put(M,'stove',1,3);M.O['1,3']=look(TEXT.stove);put(M,'sink',2,3);M.O['2,3']=look(TEXT.sink);put(M,'fridge',10,3);M.O['10,3']=look(TEXT.mossFridge);
 put(M,'table',4,4,3,1);lookAll(M,row(4,4,3),TEXT.mossTable);put(M,'cap',8,0,1,3,{walk:1});M.O['8,2']=look(TEXT.cap);
 put(M,'calendar',6,0,1,3,{walk:1});M.O['6,2']=look(TEXT.calendar);put(M,'radio',3,3);M.O['3,3']=look(TEXT.radio);
 M.npcs=folkOf(ph()===2?[{id:'darlene',x:8,y:5,dir:'left'}]:[]);
 door(M,5,7,'mosslane',11,9,'down');return M}

// ---- THE PARSONAGE, by day only: a brick house, a new garden, the road back east (26 x 16) ----
function buildParsonage(){const M=blank('parsonage','THE PARSONAGE',26,16,'g','day');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,26,2);put(M,'skyline',0,0,26,2,{walk:1});
 put(M,'parsonhouse',5,2,11,6,{walk:1,door:10});block(M,5,2,11,6);door(M,10,7,'study',5,6,'up');M.O['7,7']=M.O['13,7']=look(TEXT.parsonage);
 lay(M,10,8,1,2,'z');lay(M,0,10,26,2,'r');lay(M,17,6,3,4,'e');
 put(M,'car',17,7,3,1,{tint:'#d8d4c8'});lookAll(M,row(17,7,3),TEXT.parsonCar);
 put(M,'garden',2,13,6,2);lookAll(M,row(2,13,6).concat(row(2,14,6)),TEXT.garden);put(M,'mailbox',12,9);M.O['12,9']=look(TEXT.mailbox);
 trees(M,'dogwood',[[2,4,1],[21,3,1],[11,14],[23,13]]);trees(M,'redbud',[[18,14,1],[24,7]]);
 M.warps['25,10']=M.warps['25,11']=()=>goTo('crossroads',1,10,'right');
 bounceDir(M,['0,10','0,11'],TEXT.county,'right');
 return M}
function buildStudy(){const M=room('study','PASTOR\'S STUDY',12,8,'w',{light:'day'});
 put(M,'books',1,0,4,3,{walk:1});lookAll(M,row(1,2,4),TEXT.books);put(M,'diploma',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.diploma);
 put(M,'desk',7,4,2,1);lookAll(M,['7,4','8,4'],TEXT.desk);put(M,'shelf',1,5,2,1);lookAll(M,['1,5','2,5'],TEXT.books);
 M.npcs=folkOf(ph()===2?[{id:'pastor',x:9,y:5,dir:'left'}]:[]);
 door(M,5,7,'parsonage',10,8,'down');return M}
const MAPS={crossroads:buildCrossroads,ridge:buildRidge,graveyard:buildGraveyard,vestibule:buildVestibule,sanctuary:buildSanctuary,otherchurch:buildOther,
 fellowship:buildFellowship,churchkitchen:buildChurchKitchen,mosslane:buildMossLane,mosskitchen:buildMossKitchen,parsonage:buildParsonage,study:buildStudy};

// ================= THE WRONG DOOR (spec 026) =================
// The sanctuary's back door: state 'a' (by day) onto the graveyard, state 'b' (at night) onto the other church. The other
// church's back door is the way back: through it you come out where you went in. The graveyard's back door and its gate
// are listed too (plain one-way exits), so the never-stranded check walks the real map. Hub: the crossroads, where the
// van is (part A's next goal).
const SHIFTS={states:{sanctuary:['a','b']},hub:'crossroads',goals:['crossroads'],
 links:[['crossroads','ridge'],['ridge','vestibule'],['vestibule','sanctuary'],['vestibule','fellowship'],['fellowship','churchkitchen'],['ridge','graveyard'],
  ['crossroads','mosslane'],['mosslane','mosskitchen'],['crossroads','parsonage'],['parsonage','study']],
 exits:{
  sanctuary:{'14,2':{to:'graveyard',x:17,y:5,dir:'down',states:{b:{to:'otherchurch',x:14,y:3,dir:'down',wrong:true}}}},
  otherchurch:{'14,2':{back:true,to:'sanctuary',x:14,y:3,dir:'down'}},
  graveyard:{'17,4':{to:'sanctuary',x:14,y:3,dir:'down'},'14,19':{to:'crossroads',x:19,y:1,dir:'down'},'15,19':{to:'crossroads',x:20,y:1,dir:'down'}}}};

// ================= STAND-IN SCRIPTS =================
function vanOpts(){const p=ph();
 if(p===0)return[{label:TEXT.vanOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'ridge',15,12,'up')}];
 if(p===1)return[{label:TEXT.vanOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'crossroads',14,13,'up')}];
 if(p===2)return[{label:TEXT.vanOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'ridge',15,12,'up')}];
 return[]}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setDoor();await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing in the shut fireworks stand) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.SSA.stand});
 G.flags.ph=0;setDoor();G.mode='world';goMap('crossroads',14,13,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'sunrise-service',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.SSA&&window.SSA.stand},
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,
 portraits:name=>window.SSA.portraits[name]||null,items:{},next:caseNext,loot:['energy','cigarettes','roadflare','painkillers','coffee'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit.']]},
  stories:[{name:'Gas leak in the church',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','A gas leak. Good.']]},{name:'Old wiring',skill:'History',verb:'dig it up',pass:[['BIG HAT','Old wiring. Good.']]}],weak:{name:'Kids on a dare',pass:[]}}});
})();
