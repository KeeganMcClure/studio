// Black Lantern · cases/lantern-06.js
// CASE: LANTERN 06, Season 2's finale (spec 027 over specs 014 and 015, with spec 015's finale table unchanged). SPOILERS
// for the case live in story/cases/lantern-06.md only.
// Part A (Dec 3, 2026): the card, every map with its afternoon, evening and midnight light, the townsfolk on the map and
// in the dialog box, Big Hat's own briefing place, the keepsake, and stand-in scripts so every map walks and every door
// and turn of the day goes where it should. The shifts it uses (a changed room, a wrong door, a loop, a scene out of
// order and garble; lost time belongs to an ending) work with stand-in triggers, declared in the SHIFTS table so the
// never-stranded walk checks every state. Clues, fights, the boss, marks and endings are part B.
// Art is cases/lantern-06-art.js (window.L06A), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking,
// {g:['WHO', 'line']} a line that types garbled and settles (spec 026, garble).
// {code} and {first} are the lead's; pronouns about an agent use the tokens ({first.they}), never a fixed he or she.
// Part A's lines are stand-ins.
const TEXT={
 next:['The afternoon. The shop, the kitchen, the back room and the lot. The car waits for dark.',
  'The evening. The shop\'s shut and the back room isn\'t right. The car waits for midnight.',
  'Midnight. (The rest comes with the story.)'],
 phase:['WEDNESDAY · 3:40 PM','WEDNESDAY · 9:00 PM','MIDNIGHT'],
 // ---- the briefing (stand-in) ----
 open1:'WEDNESDAY · 3:40 PM · 46°F · RAIN',
 open2:'The back room of a donut shop off I-5. You know this room. The light in it is the wrong color.',
 brief:['The tube light\'s gone. Something yellow hangs from the ceiling where it was, and hums.',
  ['BIG HAT','Agent {code}. Sit. Not that chair. That one\'s been moved.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 intel:[
  {id:'envelope',label:'The envelope',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the envelope.'},
  {id:'shop',label:'The shop',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the shop.'},
  {id:'board',label:'The board',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the board.'},
  {id:'light',label:'The light',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the light.'}],
 // out of order (spec 026, tool 4): a moment from the end, shown now. The Log stamps it ??:?? until it happens.
 early:['Big Hat\'s mouth keeps moving, but the sound has gone somewhere else.','For a second you\'re standing in a long black hall. Someone in a pale mask is very close.',
  ['???','You, sir, should unmask.'],{g:['???','I wear no mask.']},'Then it\'s the back room again, and Big Hat is waiting for an answer to a question you didn\'t hear.'],
 brief2:[['BIG HAT','Lock up behind Lupe. Then we\'ll see who comes to the door.'],['BIG HAT','Be smart, be careful. It\'s our house.']],
 arrive:'LANTERN 06 (stand-in). Walk the shop and the lot with A. The car in the lot moves the time on. START for your notebook.',
 // ---- the car and the times ----
 car:'Your car, nose in under the overpass. Rain ticking on the roof.',
 carOpt:{dark:'Wait for dark',midnight:'Wait for midnight'},
 turnOpts:['Go on','Not yet'],
 darkQ:'Wait for dark?',darkClose:'Lupe, Mateo and the customers go home.',
 dark:['Lupe turns the sign: CLOSED FOR THANKSGIVING · GO HOME. She hands Big Hat the keys without a word.','The rain keeps on. The trucks on the overpass thin out. Nobody comes back.'],
 midQ:'Wait for midnight?',midClose:'Nothing closes. Nothing\'s open.',
 mid:['At five to twelve the street light at the edge of the lot goes out, and the payphone on the wall stops humming.','In the kitchen something heavy unlatches.'],
 midnight:'Stand-in: midnight comes with the story.',
 west:'The frontage road, back to the on-ramp. Not tonight.',
 east:'The frontage road goes on under the overpass to the boat ramp. Not tonight.',
 // ---- the lot ----
 overpass:'I-5 overhead. Trucks going home for the holiday, one after another, very loud and very far up.',
 pillar:'A concrete pillar holding up the interstate. Somebody painted a number on it years ago: 52.',
 shopFront:'EXIT 52 DONUTS · OPEN 24 HOURS. Brick and glass, a donut on a pole sign. You\'ve walked through that door a hundred times.',
 shopShut:'A sign taped inside the glass: CLOSED FOR THANKSGIVING · GO HOME.',
 staff:'A steel door: EMPLOYEES ONLY. The lock\'s been painted over so many times it barely turns.',
 sign:'The pole sign: a donut the size of a tractor tire. The S in DONUTS buzzes.',
 payphone:'A payphone on the shop wall. Nobody\'s used it since phones got small. It\'s warm.',
 phoneGone:'Where the payphone was: four bolt holes in the brick and a cut cord hanging.',
 streetlamp:'A street light at the edge of the lot. It\'s lit, in the middle of the afternoon.',
 streetlampN:'The street light at the edge of the lot. It\'s the only one on the frontage road that works.',
 lampGone:'Where the street light stood: a square of wet concrete and four bolts.',
 dumpster:'A dumpster. Day-old crullers in a clear bag on top, for whoever needs them. Someone always does.',
 grease:'A grease bin, padlocked. It smells exactly like the shop.',
 fence:'A chain-link fence with blackberry bramble pushing through it.',
 stalls:'Parking stalls, the paint mostly gone.',
 cruiser:'A state patrol car, engine running, wipers going.',
 // ---- the shop ----
 sMenu:'The menu board: GLAZED · CAKE · CRULLER · MAPLE BAR · COFFEE. The prices haven\'t changed since you started coming here.',
 sUrns:'Coffee urns, three of them. One\'s always empty and one\'s always decaf.',
 sCase:'The donut case. In the afternoon it\'s half full. By evening it\'s wiped clean.',
 sStool:'A counter stool, red vinyl, split and taped.',
 sBooth:'A booth by the window. Rain on the glass.',
 sRows:'Chairs set out in rows, facing the kitchen door. Facing the back room. Like for an audience.',
 sSwing:'The swing door to the kitchen.',
 sLost:'A cardboard box behind the counter: LOST & FOUND. Gloves, a thermos, one baby shoe.',
 // ---- the kitchen ----
 kFryer:'The fryer. Two deep wells of oil, cold now, with a lid over each.',
 kFryerOn:'The fryer. Lupe left the pilot lit. The oil ticks.',
 kRack:'A proofing rack on wheels, empty trays all the way up.',
 kMixer:'A floor mixer with a hook in it as long as your arm.',
 kSink:'Three sinks: wash, rinse, sanitize. A sign above them says so.',
 kTable:'A steel prep table, floury, scraped clean.',
 kKeys:'A hook by the back door with an empty key ring on it.',
 walkShut:'The walk-in freezer. A steel door with a lever handle. Frost on the little window from the inside.',
 walkOpen:'The walk-in freezer. The lever\'s up. The cold coming out of it smells of a lake.',
 walkTry:'You pull the lever. Inside: shelves of frozen dough, a thermometer, frost. Just a freezer.',
 kBackroom:'The door to the back room. A strip of light under it.',
 // ---- the back room ----
 bDesk:'Big Hat\'s desk. A box of crullers, three styrofoam cups, a phone.',
 bDeskPhone:'The desk phone. Stand-in: Big Hat\'s lines come with the story.',
 bCork:'Big Hat\'s corkboard. Every case you worked this year, pinned up in a row.',
 bCorkSet:'Big Hat\'s corkboard. Every case you worked this year, and between them pages from a playbill, in an order you didn\'t pin them in.',
 bCorkBare:'Big Hat\'s corkboard. Bare cork, and a lot of little holes.',
 bRack:'A coat rack. One coat on it, and it isn\'t his.',
 bFile:'A filing cabinet with a donut-shop napkin taped to the top drawer: DON\'T.',
 bTube:'The tube light, flickering the way it always has.',
 bLights:'Footlights. A row of them along the floor, warm on your shins.',
 strikeOpt:'Strike the set (stand-in)',
 struck:'You pull every page down. The light goes white again. It\'s a back room.',
 // ---- the grey shore ----
 cLake:'Grey water to the edge of everything. It\'s very still, and the sky isn\'t in it.',
 cSuns:'Two suns, low, the way you remember them.',
 cTowers:'Towers on the far shore, dark, with rags hanging from them.',
 cStone:'An old stone with a name cut in it. Not one you know.',
 cDoor:'The walk-in\'s door, standing on the shingle by itself. Through its little window: the kitchen, and the light from home.',
 cPhone:'The payphone from the shop wall, standing in the grey water up to its coin slot. It\'s ringing.',
 phoneOpt:'Answer it (stand-in)',
 phoneAnswer:'You lift the receiver. Someone who loves you says your name. Your real one. The shingle holds still.',
 shoreIn:'The step past the walk-in is shingle, grey, and the air is the wrong temperature. Two suns stand over a grey lake.',
 loopLap:'The walk-in\'s door, standing on the shingle. Again. You walked east the whole way.',
 loopBreak:'The shingle runs on east and doesn\'t turn back. Ahead, a road made of stones.',
 // ---- the road of stones ----
 rStone:'A stone with a name cut in it.',
 rRoad:'Flat grey stones, laid end to end, worn in the middle like a church step.',
 rStage:'A stage on the water: bare boards on posts. Nobody on it.',
 rLamp:'The street light from the lot, sunk to its shoulders in the grey water beside the stage. Still lit. The only warm thing here.',
 lampOpt:'Light the lantern from it (stand-in)',
 lampLit:'Your lantern takes the light. It burns the color of home.',
 rGate:'A gate between two towers, black, tall as the overpass. Rags of yellow hang across it and stir with no wind.',
 rBack:'The road runs back west to the grey shore.',
 // ---- the hall ----
 hFloor:'Black stone, swept for a dance.',
 hHang:'Hangings, tattered, the color of old brass.',
 hPillar:'A pillar. It goes up out of the light.',
 hDais:'A dais at the top of the hall, and a chair on it no one should sit in.',
 hLectern:'A lectern with a prompt book open on it, and beside the book a pale mask on a stand.',
 hDoor:'The way you came in. The road is out there.',
 hSettle:'This is the hall. You\'ve been here before, this afternoon, for a second.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  lupe:[['LUPE','Lupe. I own the place. Thirty-one years and I never once closed. Tonight I\'m closing.'],'There\'s a yellow pencil behind her ear.',['LUPE','Stand-in line.']],
  mateo:[['MATEO','I\'m Mateo. I do the fryer. You want the last maple bar, it\'s yours, I\'m not taking it home.'],['MATEO','Stand-in line.']],
  merv:[['MERV','Merv. Every Wednesday, twenty years. Coffee black, one cruller, don\'t talk to me till it\'s gone.'],'He\'s wearing sunglasses. It\'s pouring.',['MERV','Stand-in line.']],
  yoakum:[['TROOPER YOAKUM','Trooper Yoakum. Coffee to go and then twelve hours of people drivin\' to their mothers\'.'],['TROOPER YOAKUM','Stand-in line.']],
  king:[['THE KING','Stand-in line. The host\'s lines come with the story.']],
  family:'A family in a booth with a pie in a carrier. "It\'s for my mother. She hates pie."',
  sweater:'A man in a reindeer sweater with two dozen to go. "Office party. On a holiday. Don\'t ask."',
  scrubs:'A woman in scrubs going off shift, eating a glazed with her eyes shut.',
  dancer:'Someone dancing in a pale mask, slow, to music you can\'t hear. They don\'t see you.',
  cast:'Someone standing very still with a page in their hand. One line on it is underlined in yellow pencil. Their face won\'t stay in focus.'
 }
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 015, Card; spec 009, step 4): LANTERN 06, the finale. The board adds SEASON FINALE · and
// the gold edge, since the season data marks it the finale.
const caseCard={file:6,title:'STRIKE',town:'COLE CREEK',place:'EXIT 52 DONUTS · COLE CREEK, WA',
 hook:['Opening night. The address is ours.','Somebody\'s been building a set all season.'],pin:'#7a1a18'};

// ================= THE TIMES =================
// G.flags.ph: 0 the afternoon, 1 the evening, 2 midnight. Part A's stand-in turns are at the team's car in the lot.
const ph=()=>G.flags.ph|0;
const light=()=>ph()===0?'day':'night';
// The creep (spec 027: at least as far along as the most-crept regular case closed before it): the finale is the last
// case of the season, so it's always the strongest.
const CREEP='late';

// ================= MAPS =================
// Every map is drawn by cases/lantern-06-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'a' asphalt, ',' concrete, 'm' muddy verge, 'v' the shop's lino,
// 'q' the kitchen's red quarry tile, 'n' the back room's old dark lino; in Carcosa: 'e' grey shingle, 'z' the grey lake,
// 'r' the road's flat stones, 'b' stage boards, 'h' the hall's black stone.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.L06A,creep:CREEP}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
function folkOf(list){return list.map(n=>Object.assign(n,{talk:n.talk||(()=>play(TEXT.folk[n.talkAs||n.id]))}))}
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0)}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
// the shift exits (spec 026) from the SHIFTS table, so the never-stranded walk checks exactly what the map does
const shiftExits=(M,name,keys,only)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{if(keys&&!keys.includes(k))return;const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=only?async()=>{if(G.dir===only)await f()}:f});
// Carcosa's maps: always night, the NIGHT tag reads ??? (Art, Season 2 look; spec 034, kit 26)
const carcosa=M=>{M.nightTag=BLS.MAPHUD.unknown;M.carcosa=1;M.alpha=.58;M.warm='#f4eebc';return M};

// ---- EXIT 52 DONUTS, the lot (36 x 24) ----
// Rows 0-2 the I-5 overpass's deck, with its pillars at x 1 and 33 (rows 3-9); the shop (x 4-19, rows 4-10) with its
// front door at (8, 10) and the EMPLOYEES door at (17, 10); the payphone on the wall at (20, 10); the alley east of the
// shop (the dumpster and the grease bin); the sidewalk (11); the lot (12-20) with its stalls, the street light at
// (25, 12) and the team's car; a chain-link fence and blackberries (21-23). West and east: the frontage road (not yet).
function buildLot(){const P=ph(),M=blank('lot','EXIT 52 DONUTS',36,24,'a');M.alpha=.84;M.warm='#ffd8a0';M.rain=1;
 block(M,0,0,36,3);put(M,'overpass',0,0,36,3,{walk:1});lookAll(M,row(0,3,36),TEXT.overpass);
 lay(M,2,3,32,1,',');
 for(const x of[1,33]){put(M,'pillar',x,3,1,7);M.O[(x+1)+','+5]=M.O[(x-1)+','+5]=look(TEXT.pillar)}
 put(M,'shop',4,4,16,7);lookAll(M,row(4,11,16),P===0?TEXT.shopFront:TEXT.shopShut);
 door(M,8,10,'shop',10,10,'up');door(M,17,10,'kitchen',14,8,'up');M.O['17,11']=look(TEXT.staff);
 lay(M,3,11,19,1,',');
 put(M,'polesign',2,10,1,1);M.O['2,11']=M.O['3,10']=look(TEXT.sign);
 // the payphone and the street light: from home. At midnight both are gone (they're in Carcosa)
 if(P<2){put(M,'payphone',20,10);M.O['20,11']=M.O['21,10']=look(TEXT.payphone);put(M,'streetlamp',25,12);M.O['25,13']=M.O['24,12']=M.O['26,12']=look(P===0?TEXT.streetlamp:TEXT.streetlampN)}
 else{put(M,'bolts',20,10,1,1,{walk:1,wall:1});M.O['20,11']=M.O['21,10']=look(TEXT.phoneGone);put(M,'bolts',25,12,1,1,{walk:1});M.O['25,13']=M.O['24,12']=M.O['26,12']=look(TEXT.lampGone)}
 // the alley: the dumpster and the grease bin against the overpass's retaining wall
 put(M,'dumpster',23,5,2,1);lookAll(M,['23,5','24,5','23,6','24,6'],TEXT.dumpster);put(M,'greasebin',27,5);M.O['27,6']=look(TEXT.grease);
 put(M,'stalls',8,14,24,3,{walk:1});
 // the fence and the bramble along the bottom
 put(M,'fence',0,21,36,1);block(M,0,21,36,3);put(M,'bramble',0,22,36,2,{walk:1});lookAll(M,row(0,20,36),TEXT.fence);
 // the team's car: it moves the time on (part A's stand-in for the story's turns)
 put(M,'car',28,15,3,1,{tint:'#4a5a6a'});[28,29,30].forEach(x=>M.O[x+',15']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the frontage road, west and east: not tonight
 bounceDir(M,['0,12','0,13','0,14','0,15','0,16','0,17','0,18','0,19','0,20'],TEXT.west,'right');
 bounceDir(M,['35,12','35,13','35,14','35,15','35,16','35,17','35,18','35,19','35,20'],TEXT.east,'left');
 const NP=[];
 if(P===0){put(M,'car',12,17,3,1,{tint:'#e8e4dc',cruiser:1});lookAll(M,row(12,17,3),TEXT.cruiser);
  NP.push({id:'yoakum',x:15,y:16,dir:'left'},{id:'f2',x:6,y:13,dir:'down',talkAs:'sweater'})}
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- EXIT 52 DONUTS, front of house (20 x 12) ----
// The menu board and the urns on the back wall, the swing door to the kitchen at (16, 2); the counter with the donut
// case and its stools; booths on the right; the front door at (10, 11). Evening and midnight: chairs in rows on the left.
function buildShop(){const P=ph(),M=room('shop','EXIT 52 DONUTS',20,12,'v',{alpha:P?.66:.8,warm:'#fff0c8'});
 put(M,'menuboard',1,0,7,3,{walk:1});lookAll(M,row(1,2,7),TEXT.sMenu);put(M,'urns',9,0,3,3,{walk:1});lookAll(M,row(9,2,3),TEXT.sUrns);
 put(M,'swingdoor',16,0,1,3,{walk:1});door(M,16,2,'kitchen',3,8,'up');M.O['15,2']=M.O['17,2']=look(TEXT.sSwing);
 put(M,'donutcase',1,4,8,1,{empty:P>0});lookAll(M,row(1,4,8),TEXT.sCase);M.O['9,4']=look(TEXT.sLost);
 for(const x of[2,4,6,8]){put(M,'stool',x,5);M.O[x+',5']=look(TEXT.sStool)}
 for(const[x,y]of[[12,4],[16,4],[12,7],[16,7]]){put(M,'booth',x,y,2,2);lookAll(M,row(x,y,2).concat(row(x,y+1,2)),TEXT.sBooth)}
 if(P>0)for(const y of[7,9]){put(M,'chairrow',1,y,7,1);lookAll(M,row(1,y,7),TEXT.sRows)}
 door(M,10,11,'lot',8,11,'down');
 const NP=[];
 if(P===0)NP.push({id:'lupe',x:5,y:3,dir:'down'},{id:'merv',x:4,y:6,dir:'up'},{id:'f1',x:14,y:6,dir:'up',talkAs:'family'},{id:'f3',x:18,y:9,dir:'left',talkAs:'scrubs'});
 M.npcs=folkOf(NP);return M}

// ---- THE KITCHEN (18 x 10) ----
// The walk-in freezer in the back wall: its door at (4, 2) is the wrong door (spec 026, tool 2): in state 'a' only a
// freezer; in state 'b' (midnight) it opens onto the grey shore, two-way. The door to the back room at (13, 2). The fryer,
// the proofing rack, the mixer, the sinks and the prep table. Bottom: the swing door to the shop at (3, 9) and the
// EMPLOYEES door out to the lot at (14, 9).
function buildKitchen(){const P=ph(),M=room('kitchen','THE KITCHEN',18,10,'q',{alpha:.74,warm:'#f0f0e0'}),B=mapState('kitchen')==='b';
 put(M,'walkin',2,0,5,3,{walk:1,open:B});M.O['3,2']=M.O['5,2']=look(B?TEXT.walkOpen:TEXT.walkShut);open(M,4,2);
 if(B)shiftExits(M,'kitchen');else M.warps['4,2']=async()=>{await said(TEXT.walkTry);G.dir='down';await stepBack()};
 put(M,'backroomdoor',13,0,1,3,{walk:1});door(M,13,2,'backroom',6,8,'up');M.O['12,2']=M.O['14,2']=look(TEXT.kBackroom);
 put(M,'keyhook',16,0,1,3,{walk:1});M.O['16,2']=look(TEXT.kKeys);
 put(M,'fryer',8,3,3,1,{lit:P===0});lookAll(M,row(8,3,3),P===0?TEXT.kFryerOn:TEXT.kFryer);
 put(M,'rack',1,4,1,2);lookAll(M,['1,4','1,5','2,4','2,5'],TEXT.kRack);
 put(M,'mixer',11,3);M.O['11,3']=look(TEXT.kMixer);
 put(M,'sinks',14,4,3,1);lookAll(M,row(14,4,3),TEXT.kSink);
 put(M,'prep',6,6,5,1);lookAll(M,row(6,6,5),TEXT.kTable);
 door(M,3,9,'shop',16,3,'down');door(M,14,9,'lot',17,11,'down');
 M.npcs=folkOf(P===0?[{id:'mateo',x:9,y:4,dir:'down'}]:[]);
 return M}

// ---- THE BACK ROOM (14 x 10) ----
// Big Hat's back room (the bible's: the desk, the cruller box, the corkboard, the flickering tube). A changed room (spec
// 026, tool 1): 'a' as ever; 'b' a set (footlights, a curtain swag, yellow light, playbill pages between the cases on
// the cork), from the evening; 'c' struck (bare cork, the light white again).
function buildBackroom(){const st=mapState('backroom'),M=room('backroom','THE BACK ROOM',14,10,'n',{alpha:st==='b'?.6:.78,warm:st==='b'?'#f4e4a0':'#e0f0e8'});M.set=st;
 put(M,'corkboard',6,0,5,3,{walk:1,set:st});lookAll(M,row(6,2,5),st==='b'?TEXT.bCorkSet:st==='c'?TEXT.bCorkBare:TEXT.bCork);
 if(st==='b')M.O['8,2']={id:'cork',name:'CORKBOARD',look:TEXT.bCorkSet,opts:()=>[{label:TEXT.strikeOpt,run:async()=>{await shiftMap('backroom','c',TEXT.struck);return true}}]};
 put(M,'filing',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.bFile);put(M,'coatrack',2,3);M.O['2,3']=look(TEXT.bRack);
 put(M,'desk',5,4,4,1);lookAll(M,row(5,4,4),TEXT.bDesk);M.O['8,4']={id:'deskphone',name:'PHONE',look:TEXT.bDeskPhone};
 put(M,'hatchair',6,3,2,1,{walk:1});
 if(st==='b'){put(M,'footlights',1,6,12,1,{walk:1});lookAll(M,row(1,6,12),TEXT.bLights)}
 door(M,6,9,'kitchen',13,3,'down');
 return M}

// ---- THE GREY SHORE (36 x 16), midnight only, through the walk-in ----
// Rows 0-4 the sky, the two suns and the far shore's towers (never walkable); the grey lake (5-9) with the payphone from
// the shop standing in the shallows at (17, 9); the shingle (10-13) with stones; fog (14-15). The walk-in's door stands
// at (4, 13): the way home. Walking east onto x 33 is the loop (spec 026, tool 3) back to the walk-in's door until it
// breaks; then it's the way on to the road of stones.
function buildShore(){const M=carcosa(blank('shore','THE GREY SHORE',36,16,'e','night'));
 M.water=[[0,5,36,5]];
 block(M,0,0,36,5);put(M,'csky',0,0,36,5,{walk:1});
 lay(M,0,5,36,5,'z');block(M,0,5,36,5);lookAll(M,row(0,9,36),TEXT.cLake);lookAll(M,['20,9','21,9'],TEXT.cSuns);lookAll(M,['3,9','30,9'],TEXT.cTowers);
 put(M,'cphone',17,9,1,1,{walk:1});M.O['17,9']={id:'cphone',name:'PAYPHONE',look:TEXT.cPhone,opts:()=>!StudioShift.broken(shiftS(),'shore')?[{label:TEXT.phoneOpt,run:async()=>{breakLoop('shore');await said(TEXT.phoneAnswer);return true}}]:[]};
 for(const[x,y,v]of[[9,11,0],[13,12,1],[22,10,2],[26,12,0],[29,11,1]]){put(M,'stone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.cStone)}
 block(M,34,10,2,4);put(M,'rocks',34,10,2,4,{walk:1});
 put(M,'fogedge',0,14,36,2,{walk:1});block(M,0,14,36,2);
 put(M,'walkindoor',4,13,1,1,{walk:1});open(M,4,13);M.O['3,13']=M.O['5,13']=look(TEXT.cDoor);shiftExits(M,'shore',['4,13']);
 if(StudioShift.broken(shiftS(),'shore'))shiftExits(M,'shore',['33,10','33,11','33,12','33,13']);
 else shiftExits(M,'shore',['33,10','33,11','33,12','33,13'],'right');
 M.npcs=folkOf([{id:'s2',x:24,y:10,dir:'up',talkAs:'cast'}]);
 return M}

// ---- THE ROAD OF STONES (40 x 18), midnight only ----
// Rows 0-3 the sky; the grey lake (4-9) with the stage on the water (x 15-22, rows 5-7) and its pier (x 18-19, rows 8-9)
// down to the road, and the street light from the lot half-sunk at (23, 6); the road (10-12) east from the shore; stones
// with names on the shingle (13-15); fog (16-17). East: the towers' gate (x 36-38) and the way into the hall at x 39.
function buildRoad(){const M=carcosa(blank('road','THE ROAD OF STONES',40,18,'e','night'));
 M.water=[[0,4,40,6]];
 block(M,0,0,40,4);put(M,'csky',0,0,40,4,{walk:1,low:1});
 lay(M,0,4,40,6,'z');block(M,0,4,40,6);lookAll(M,row(0,9,18).concat(row(20,9,16)),TEXT.cLake);
 lay(M,0,10,39,3,'r');
 // the stage on the water and its pier
 lay(M,15,5,8,3,'b');lay(M,18,8,2,2,'b');put(M,'stage',15,5,8,3,{walk:1});put(M,'pier',18,8,2,2,{walk:1});
 lookAll(M,row(15,4,8),TEXT.rStage);
 put(M,'sunklamp',23,6,1,1);M.O['23,6']={id:'sunklamp',name:'LAMP',look:TEXT.rLamp,opts:()=>G.flags.lit?[]:[{label:TEXT.lampOpt,run:async()=>{G.flags.lit=1;await said(TEXT.lampLit);checkpoint();return true}}]};
 // stones with names, on the shingle below the road
 for(const[x,y,v]of[[3,14,0],[7,13,1],[11,15,2],[16,14,0],[22,13,2],[26,15,1],[30,14,0],[34,13,1]]){put(M,'stone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.rStone)}
 put(M,'fogedge',0,16,40,2,{walk:1});block(M,0,16,40,2);
 // the towers' gate: two towers either side of the road, tatters hung across between them
 put(M,'gate',36,2,3,8);put(M,'gatesouth',36,13,3,3);lookAll(M,['35,10','35,12','36,10','36,12','37,10','37,12'],TEXT.rGate);
 lay(M,36,10,4,3,'r');shiftExits(M,'road',['39,10','39,11','39,12']);
 block(M,39,13,1,3);
 shiftExits(M,'road',['0,10','0,11','0,12']);
 M.npcs=folkOf([{id:'s1',x:10,y:11,dir:'right',talkAs:'cast'}]);
 return M}

// ---- THE KING'S HALL (24 x 18), midnight only ----
// The back wall's hangings (rows 0-2); the dais at the top (x 9-14, rows 3-4) and the King in front of it; pillars down
// both sides; the masquerade on the floor; the lectern with the prompt book and the mask at (11, 10); the way out to
// the road at (12, 17).
function buildHall(){const M=carcosa(room('hall','THE KING\'S HALL',24,18,'h',{light:'night'}));M.creep=CREEP;
 put(M,'hangings',1,0,22,3,{walk:1});lookAll(M,row(1,2,22),TEXT.hHang);
 put(M,'dais',9,3,6,2);lookAll(M,row(9,3,6).concat(row(9,4,6)),TEXT.hDais);
 for(const y of[5,9,13])for(const x of[3,20]){put(M,'pillar',x,y);M.O[x+','+y]=look(TEXT.hPillar)}
 put(M,'lectern',11,10,2,1);lookAll(M,['11,10','12,10'],TEXT.hLectern);
 shiftExits(M,'hall',['12,17']);M.O['11,16']=M.O['13,16']=look(TEXT.hDoor);
 M.npcs=folkOf([{id:'king',x:12,y:5,dir:'down'},
  {id:'m1',x:6,y:7,dir:'right',talkAs:'dancer'},{id:'m2',x:7,y:8,dir:'left',talkAs:'dancer'},{id:'m3',x:16,y:12,dir:'right',talkAs:'dancer'},{id:'m4',x:17,y:11,dir:'left',talkAs:'dancer'},
  {id:'s3',x:6,y:14,dir:'up',talkAs:'cast'}]);
 return M}

const MAPS={lot:buildLot,shop:buildShop,kitchen:buildKitchen,backroom:buildBackroom,shore:buildShore,road:buildRoad,hall:buildHall};

// ================= SHIFTS (spec 026) =================
// Changed room: the back room ('a' as ever, 'b' a set from the evening, 'c' struck). Wrong door: the walk-in ('a' a
// freezer and never taken; 'b' midnight: onto the grey shore, two-way). Loop: the shore's east end ('shore'): back to
// the walk-in's door until it breaks (the payphone, a stand-in, or lap 3), then on to the road. Out of order: the
// briefing's early scene ('curtain'), settled in the hall. Garble: low SAN on area changes, and the gate into the hall.
// Lost time is the worst ending's (part B). Hub: the shop, a known area in every state.
const LOOP={loop:'shore',to:'shore',x:5,dir:'right',notice:'loop',lapLine:TEXT.loopLap,breakLine:TEXT.loopBreak};
const loopAt=y=>Object.assign({},LOOP,{y,out:{to:'road',x:1,y:Math.min(12,y),dir:'right'}});
const SHIFTS={states:{backroom:['a','b','c'],kitchen:['a','b']},hub:'shop',goals:['shop'],garble:true,
 links:[['lot','shop'],['lot','kitchen'],['shop','kitchen'],['kitchen','backroom']],
 exits:{
  kitchen:{'4,2':{to:'kitchen',x:4,y:3,dir:'down',states:{b:{to:'shore',x:4,y:12,dir:'up',wrong:true,notice:'shore',line:TEXT.shoreIn}}}},
  shore:{'4,13':{back:true,to:'kitchen',x:4,y:3,dir:'down'},'33,10':loopAt(10),'33,11':loopAt(11),'33,12':loopAt(12),'33,13':loopAt(13)},
  road:{'0,10':{to:'shore',x:32,y:10,dir:'left'},'0,11':{to:'shore',x:32,y:11,dir:'left'},'0,12':{to:'shore',x:32,y:12,dir:'left'},
   '39,10':{to:'hall',x:12,y:16,dir:'up',garble:true},'39,11':{to:'hall',x:12,y:16,dir:'up',garble:true},'39,12':{to:'hall',x:12,y:16,dir:'up',garble:true}},
  hall:{'12,17':{to:'road',x:37,y:11,dir:'left'}}}};
// on each area change: the set's first sight, and the early scene settling when its real moment's place is reached
async function onArea(){
 if(G.map==='backroom'&&mapState('backroom')==='b')await noticeShift('set');
 if(G.map==='hall'&&StudioShift.isEarly(shiftS(),'curtain')){settleScene('curtain',TEXT.phase[2]);await said(TEXT.hSettle)}}

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.dark,run:()=>turn(TEXT.darkQ,TEXT.darkClose,TEXT.dark,1,'lot',29,16,'down')});
 if(p===1)o.push({label:TEXT.carOpt.midnight,run:()=>turn(TEXT.midQ,TEXT.midClose,TEXT.mid,2,'lot',29,16,'down')});
 return o}
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;const S=shiftS();
 if(p===1&&StudioShift.state(S,'backroom')==='a')StudioShift.set(S,'backroom','b');  // the evening: the back room's a set (changed off screen, while you wait at the car)
 if(p===2)StudioShift.set(S,'kitchen','b');  // midnight: the walk-in opens on the grey shore
 await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===2)await said(TEXT.midnight);return true}

// ================= OPENING (stand-in briefing in the back room, made a stage) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await earlyScene('curtain',()=>play(TEXT.early));
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L06A.stage});
 G.flags.ph=0;G.mode='world';goMap('lot',29,16,'down');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// The finale (spec 009, step 4; spec 015): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines,
// and marks it the finale. Closing it never raises closed (case-board.js). Part A has no ending yet: the Dev map menu's
// Dev: finish case closes it through the real debrief, as a stand-in. Marks (spec 025, step 7): empty until part B;
// partB tells the build check.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'lantern-06',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:{},
 get place(){return window.L06A&&L06A.stage},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,onArea,
 portraits:name=>window.L06A.portraits[name]||null,items:{},next:caseNext,loot:['coffee','painkillers','bandage','roadflare','firstaid'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Have a cruller.']]},
  stories:[{name:'A grease fire',skill:'Craft',verb:'explain it',pass:[['BIG HAT','Grease fire. Good.']]},{name:'A private party',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Party. Good.']]}],weak:{name:'Kids',pass:[]}}});
})();
