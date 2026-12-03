// Black Lantern · cases/lantern-05.js
// CASE: LANTERN 05, Season 2's second agency case (specs 027, 014 and 015). SPOILERS for the case live in
// story/cases/lantern-05.md only.
// Part A (Dec 3, 2026): the card, every map with its day, night and last-evening light, the townsfolk on the map and in
// the dialog box, Big Hat's own briefing place, the keepsake, and stand-in scripts so every map walks and every door and
// turn of the day goes where it should. The shifts it uses (a wrong door, lost time, a loop) work with stand-in
// triggers, declared in the SHIFTS table so the never-stranded walk checks every state. Clues, fights, the boss, marks
// and endings are part B.
// Art is cases/lantern-05-art.js (window.L05A), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {code} and {first} are the lead's; pronouns about an agent use the tokens ({first.they}), never a fixed he or she.
// Part A's lines are stand-ins.
const TEXT={
 next:['Day 1. Lake Street, the bait shop, the supper club, the church. The car waits for evening.',
  'Night 1. Sundog Days: the street dance and the bonfire.',
  'Day 2. The town by daylight, the ice house, and the shore road out to the Point. The car waits for the sundog.',
  'The sundog. (The rest comes with the story.)'],
 phase:['DAY 1 · AFTERNOON','NIGHT 1 · SUNDOG DAYS','DAY 2','SUNDOG'],
 late:'NIGHT 1 · 4:00 AM',
 // ---- the briefing (stand-in) ----
 open1:'WEDNESDAY · 8:40 PM · 74°F · MOSQUITOES',
 open2:'A public boat launch on a lake in Michigan. Not the lake. Big Hat\'s truck is backed down to the water with nothing on the trailer.',
 brief:['A lawn chair at the top of a boat ramp. A cooler for a desk. The sun going down the ordinary way, one of it.',
  ['BIG HAT','Agent {code}. Grab a bucket. Sit.'],
  ['BIG HAT','Halley Point. Up the road a piece. Four hundred people in January.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 intel:[
  {id:'sky',label:'The sky',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the sky.'},
  {id:'town',label:'The town',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the town.'},
  {id:'custom',label:'The custom',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the custom.'},
  {id:'lake',label:'The lake',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the lake.'}],
 brief2:[['BIG HAT','Go see which sun\'s lyin\'. Then tell {first.them} I said so.'],['BIG HAT','Be smart, be careful. Don\'t go in past the dock.']],
 arrive:'LANTERN 05 (stand-in). Walk Halley Point with A. The car by the cabins moves the day on. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car, parked crooked by Cabin 6. A Sundog Days flyer under the wiper.',
 carOpt:{wait1:'Wait for the street dance',sleep:'Call it a night',wait2:'Wait for the sundog'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for the street dance?',wait1Close:'The church and the ice house close for the night.',
 wait1:['The sun goes down behind the far pines, slow, the way it does in July.','Down Lake Street, somebody tests a microphone. A polka band starts before it\'s ready.'],
 sleepQ:'Call it a night?',sleepClose:'The street dance ends and the bonfire burns down.',
 sleep:['You sleep in Cabin 6. The lake laps all night under the window.','At some point you dream you\'re standing at the end of a dock. Then it\'s morning.'],
 wait2Q:'Wait for the sundog?',wait2Close:'The church, the bait shop and the ice house close, and won\'t open again by day.',
 wait2:['The whole town comes down to the beach in lawn chairs, like it\'s the Fourth.','The sun gets low over the lake. A ring of light stands round it. Then there are two.'],
 sundog:'Stand-in: the sundog evening comes with the story.',
 highway:'The county road to the highway. Not yet.',
 roadEast:'The shore road goes on round the lake, eleven miles, to the highway. Not yet.',
 lost:['The band starts the last waltz. Somebody takes your hand.'],
 lost4am:'The end of the town dock. 4:00 AM. Your shoes are wet to the ankle, and there\'s grey sand in them. You don\'t remember the waltz ending.',
 // ---- Halley Point ----
 lakeLook:'Lake Halley. Deep, cold and grey even in July. The far shore is all pines.',
 lakeTwo:'Two suns, low over the lake. The bigger one is the right color. The smaller one is not.',
 dock:'The town dock. Old planks, new nails.',
 dockLamp:'An iron lamp at the end of the dock, older than the town. It hums.',
 launch:'The public boat launch. A sign: NO WAKE PAST THE DOCK.',
 beach:'The town beach. Sand that came in on a truck.',
 bonfire:'A bonfire pit ringed with stones, ready for Sundog Days.',
 bonfireLit:'The Sundog Days bonfire, taller than a person. Kids throw pine cones in it.',
 bonfireAsh:'The bonfire, down to coals. Somebody\'s flip-flop in the ash.',
 icehouse:'THE ICE HOUSE · 1891. Grey boards, a sagging roof, a museum card in the window.',
 bait:'TOLLIVER\'S BAIT & TACKLE. LIVE BAIT · LICENSES · ICE. A plywood fish on the roof.',
 baitShut:'The bait shop\'s dark. A sign in the window: GONE OUT.',
 supper:'THE LAKEVIEW SUPPER CLUB · SINCE 1946. A relish tray on every table, they say.',
 church:'HALLEY POINT LUTHERAN. White clapboard, a steeple, a board out front: ALL WELCOME · SUNDOG DAYS PIE SOCIAL SAT.',
 churchShut:'Locked for the night. The pastor\'s car isn\'t in the lot.',
 cabin:'One of the Sunset Cabins. Knotty pine and a screen door.',
 cabinShut:'Somebody else\'s cabin. A towel on the line, a radio playing the ball game.',
 cabinsSign:'SUNSET CABINS · OFFICE IN BACK · NO FISH CLEANING IN CABINS.',
 lamp:'A street light. Moths.',
 tree:'A big white pine. Sap on the bark.',
 picnic:'A picnic table carved with forty years of initials.',
 graves:'A little churchyard. Halleys, mostly.',
 banner:'A banner across the boardwalk: SUNDOG DAYS · 130 YEARS OF LUCK.',
 bunting:'Bunting and string lights along the boardwalk.',
 // ---- the bait shop ----
 bRods:'A rack of rods for rent. A sign: YOU BREAK IT YOU BOUGHT IT.',
 bLures:'A wall of lures, every color, hooks like little question marks.',
 bNeon:'A neon sign: BAIT. The A is out.',
 bPhotos:'A board of photos: big pike, big walleye, a girl holding up a bass bigger than her arm.',
 bCounter:'The counter. A cash register, a jar of jerky, a radio set to the weather.',
 bTanks:'Minnow tanks, bubbling. Hundreds of minnows all facing the same way.',
 bCooler:'A cooler: NIGHTCRAWLERS $3.',
 bShelf:'Shelves of line, hooks, sinkers, bug spray, sunscreen.',
 // ---- the supper club ----
 sWindows:'Big windows on the lake. The water\'s very still.',
 sQueens:'A wall of framed photos, one a year: SUNDOG QUEEN 1897, SUNDOG QUEEN 1898... The last frame is hung and empty.',
 sBar:'The bar. Brandy old fashioneds, sweet, with an orange slice.',
 sBand:'A little bandstand with an accordion on a chair.',
 sFloor:'A dance floor about the size of a living room.',
 sTable:'A table with a relish tray: carrot sticks, radishes, olives, cheese spread.',
 sBooth:'A booth with a view of the lake.',
 sStacked:'Chairs up on the tables. Somebody\'s mopping around the dance floor at four in the morning like that\'s normal.',
 // ---- the church ----
 chWindow:'A round window with one sun in it, in yellow glass.',
 chPulpit:'The pulpit.',
 chPews:'Pews, worn pale where people sit.',
 chReg:'A glass case on a stand, locked. Inside, an old register, open to a page of names in pencil.',
 chStudy:'The door to the pastor\'s study. It\'s shut.',
 chHymns:'A hymn board: 312, 47, 598.',
 chOrgan:'A little pipe organ, its pipes painted gold.',
 // ---- the ice house ----
 iSaws:'Ice saws and ice tongs on the wall, long as oars.',
 iBlocks:'Old ice blocks packed in sawdust. Cold comes off them like off an open fridge. In July.',
 iSled:'An ice sled with iron runners.',
 iCard:'A museum card: THE HALLEY POINT ICE HOUSE. ICE WAS CUT FROM THE LAKE EACH WINTER FROM 1891 TO 1950.',
 iBoat:'An old rowboat on sawhorses. A tackle box under the seat.',
 backShut:'The back door, onto the lake. Nailed shut. There\'s wet grey sand on the floor in front of it.',
 backOpen:'The back door, onto the lake. The nails are on the floor. Cold air comes under it.',
 // ---- the shore road and the Point ----
 rCottage:'A cottage with a screened porch. A loon on the mailbox.',
 rMailbox:'A row of mailboxes, names painted on.',
 rBirch:'Birches, close together. White bark, black eyes.',
 rRail:'A guardrail between the road and the rocks.',
 rRocks:'Rocks, and the lake slapping at them.',
 monument:'A granite monument: JOSIAH HALLEY · 1841–1903 · HE GAVE US THE LAKE.',
 bench:'A bench facing the lake. A plaque: FOR THE LUCKY ONES.',
 path:'A narrow path through the birches, the kind kids make.',
 pathOpt:'Follow the path (stand-in)',
 pathDone:'The path comes out on the road past the birches. Behind you, the road looks like a road again.',
 loopLap:'The boat launch. Again. You walked east the whole way.',
 loopBreak:'The birches thin out and the Point is right there, granite and pines. The road holds still behind you.',
 // ---- the grey shore ----
 cLake:'Grey water to the edge of everything. It\'s very still, and the sky isn\'t in it.',
 cSuns:'Two suns, low. Neither one is setting.',
 cTowers:'Towers on the far shore, dark, with rags hanging from them.',
 cLamp:'The iron lamp from the end of the town dock, sunk to its shoulders in the water. Still lit.',
 cStone:'An old stone with a name cut in it. Not one you know.',
 cStoneLead:'An old stone with a name cut in it, fresh, the edges still sharp: {first}.',
 cDoor:'The ice house\'s back door, standing on the shingle by itself. Through it, sawdust and the smell of home.',
 shoreIn:'The step past the door is shingle, grey, and the air is the wrong temperature. Two suns stand over a grey lake.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  kenzie:[['KENZIE','Kenzie. I work here. You need minnows or what?'],['KENZIE','Stand-in line.']],
  bev:[['BEV','Bev Tolliver. Bait, licenses, ice. My Kenzie\'ll ring you up.'],'She\'s wearing a pale shawl. It\'s eighty degrees.',['BEV','Stand-in line.']],
  cassilda:[['CASSILDA','Stand-in line. The song comes with the story.']],
  pastor:[['PASTOR SANDVIK','Arne Sandvik. Pastor here thirty years.'],'His glasses catch the light like two small suns.',['PASTOR SANDVIK','Stand-in line.']],
  dodie:[['DODIE','Dodie Marchetti. This is my place. Sit anywhere but the window, those are reserved.'],'Her corsage is the size of a cabbage.',['DODIE','Stand-in line.']],
  wendell:[['WENDELL','Wendell Furst. I keep the ice house. Somebody has to.'],'He\'s wearing hip waders. There\'s no water anywhere near.',['WENDELL','Stand-in line.']],
  wendellDock:[['WENDELL','You went out a little ways, {first}. Everybody does, first year.'],['WENDELL','Stand-in line.']],
  marjorie:[['MARJORIE','Marjorie Halley-Brandt. Sundog Days chair. My great-great-grandfather founded this town.'],['MARJORIE','Stand-in line.']],
  priya:[['PRIYA','Priya Nandakumar, weather service. Don\'t touch the tripod.'],['PRIYA','Stand-in line.']],
  rask:[['DEPUTY RASK','Deputy Rask. Festival duty. Keep it under the speed limit, it\'s a nice town.'],['DEPUTY RASK','Stand-in line.']],
  jory:[['JORY','Nightcrawlers. Three bucks. They\'re fresh, I dug \'em.'],['JORY','Stand-in line.']],
  tourist:'A man in a bucket hat with a funnel cake. "Is it always this nice?"',
  fisher:'A woman fishing off the dock. "Nothin\' biting. Never does, Sundog week."',
  teen:'A teenager in a Sundog Days T-shirt. "You\'re not from here, huh."',
  summer:'An old summer person in a folding chair. "Fifty-one years we\'ve come up. Never a bad week."',
  dancer:'Someone dancing in the street with their eyes closed, very happy.',
  watcher:'Someone on the beach in a lawn chair, facing the lake. They don\'t look away from it.'
 }
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 014, Card; spec 027, The card): LANTERN 05, the black folder. The board adds AGENCY CASE ·.
const caseCard={file:5,title:'SUNDOG',town:'HALLEY POINT',place:'HALLEY POINT, MI',
 hook:['Two suns over a lake, every July.','Somebody always goes out for the evening.'],pin:'#7a1a18'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1, 2 day 2, 3 the sundog (the last evening, dusk light). G.flags.late: night 1 after
// the lost time (4 AM). Part A's stand-in turns are at the rental car by the cabins.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1;
const light=()=>ph()===1?'night':ph()===3?'dusk':'day';

// The creep (spec 027: at least as far along as the most-crept regular case closed before it). Each Season 2 regular
// case's strength from its spec; this case sits one step past the most-crept one closed, and never below middle to late.
const CREEP=['early','earlyMid','middle','midLate','late'];
const CASE_CREEP={'still-life':0,'sunrise-service':1,'golden-years':2,'high-water':2,'phase-four':3,'ghost-light':4};
function creepLevel(){let top=-1;try{const s=loadSeason();for(const id in CASE_CREEP)if(s.cases&&s.cases[id]&&s.cases[id].state==='closed')top=Math.max(top,CASE_CREEP[id])}catch(e){}
 return CREEP[Math.max(3,Math.min(4,top+1))]}

// ================= MAPS =================
// Every map is drawn by cases/lantern-05-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'u' the lake, 's' beach sand, 'g' summer grass, 'a' asphalt,
// ',' concrete, 'o' dock and boardwalk planks, 'r' granite on the Point, 'n' pine needles; inside: 'w' wood floor,
// 'c' carpet, 'v' linoleum, 'd' sawdust; on the grey shore: 'e' grey shingle, 'z' the grey lake.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),late:!!G.flags.late,art:window.L05A,creep:creepLevel()}}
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

// ---- HALLEY POINT (48 x 32) ----
// Rows 0-2 the far shore's pines; the lake (3-9) with the town dock (x 22-24) and the boat launch (x 38-39); the ice
// house on the shore at the west end; the beach (10-11) with the bonfire pit; the boardwalk (12); Lake Street (13-15);
// the sidewalk (16); the south side (17-23): the bait shop, the supper club, the church, the Sunset Cabins; grass, pines,
// picnic tables and the churchyard below; a treeline (30-31). West: the county road. East: the shore road.
function buildTown(){const N=isNight(),P=ph(),M=blank('town','HALLEY POINT',48,32,'g');M.alpha=.86;M.warm='#ffd8a0';
 M.water=[[0,3,48,7]];
 block(M,0,0,48,3);put(M,'skyline',0,0,48,3,{walk:1});
 lay(M,0,3,48,7,'u');block(M,0,3,48,7);lookAll(M,row(0,9,48),P===3?TEXT.lakeTwo:TEXT.lakeLook);
 lay(M,0,10,48,2,'s');lay(M,0,12,48,1,'o');lay(M,0,13,48,3,'a');lay(M,0,16,48,1,',');
 // the town dock and its lamp; the boat launch
 lay(M,22,4,3,6,'o');put(M,'dock',22,4,3,6,{walk:1});put(M,'docklamp',24,4);M.O['24,4']=M.O['24,5']=look(TEXT.dockLamp);M.O['23,3']=M.O['22,3']=look(P===3?TEXT.lakeTwo:TEXT.lakeLook);
 lay(M,38,7,2,3,',');put(M,'launch',38,7,2,3,{walk:1});M.O['38,6']=M.O['39,6']=look(TEXT.launch);put(M,'nowake',40,9);M.O['40,9']=look(TEXT.launch);
 // the ice house on the shore
 put(M,'icehouse',1,4,9,7);lookAll(M,row(1,10,9),TEXT.icehouse);door(M,5,10,'icehouse',8,8,'up');
 // the beach: the bonfire pit, the boardwalk's banner and string lights
 put(M,'bonfire',30,10,2,1,{lit:P===1&&!G.flags.late,ash:P===1&&G.flags.late||P===2});lookAll(M,['30,10','31,10'],P===1?(G.flags.late?TEXT.bonfireAsh:TEXT.bonfireLit):P===2?TEXT.bonfireAsh:TEXT.bonfire);
 put(M,'bunting',10,12,28,1,{walk:1,lit:N||P===3});put(M,'banner',14,10,2,1);M.O['14,10']=M.O['15,10']=look(TEXT.banner);
 // the south side
 put(M,'bait',1,17,9,7);lookAll(M,row(1,23,9),TEXT.bait);
 if(P===3){open(M,5,23);bounceDir(M,['5,23'],TEXT.baitShut,'down')}else door(M,5,23,'bait',8,8,'up');
 put(M,'supper',11,17,11,7);lookAll(M,row(11,23,11),TEXT.supper);door(M,16,23,'supper',10,10,'up');
 put(M,'church',23,17,11,7);lookAll(M,row(23,23,11),TEXT.church);
 if(P===1){open(M,28,23);bounceDir(M,['28,23'],TEXT.churchShut,'down')}else door(M,28,23,'church',9,12,'up');
 [[35,18,0],[41,18,1]].forEach(([x,y,v])=>{put(M,'cabin',x,y,5,5,{v});lookAll(M,row(x,22,5),TEXT.cabin);open(M,x+2,22);bounceDir(M,[(x+2)+',22'],TEXT.cabinShut,'down')});
 put(M,'cabinsign',34,22);M.O['34,22']=look(TEXT.cabinsSign);
 // street lights, pines, picnic tables, the churchyard
 for(const[x,y]of[[10,16],[22,16],[33,16],[46,16],[2,12],[36,12]]){put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)}
 for(const[x,y]of[[3,27],[9,25],[20,28],[34,26],[40,28],[45,25],[14,26]]){put(M,'pine',x,y);M.O[x+','+y]=look(TEXT.tree)}
 for(const[x,y]of[[6,27],[17,26]]){put(M,'picnic',x,y,2,1);lookAll(M,row(x,y,2),TEXT.picnic)}
 for(const[x,y,v]of[[25,26,0],[27,26,1],[29,26,2],[31,26,3],[26,28,1],[30,28,0]]){put(M,'headstone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.graves)}
 put(M,'treeline',0,30,48,2,{walk:1});block(M,0,30,48,2);
 // the rental car by the cabins: it moves the day on (part A's stand-in for the story's turns)
 put(M,'car',40,15,3,1,{tint:'#8a5a5a'});[40,41,42].forEach(x=>M.O[x+',15']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // west: the county road (not yet); east: the shore road
 bounceDir(M,['0,13','0,14','0,15'],TEXT.highway,'right');
 M.warps['47,13']=M.warps['47,14']=M.warps['47,15']=()=>goTo('shoreroad',1,10,'right');
 const NP=[];
 if(P===0)NP.push({id:'marjorie',x:14,y:16,dir:'down'},{id:'jory',x:20,y:12,dir:'down'},{id:'priya',x:34,y:11,dir:'up'},{id:'rask',x:44,y:16,dir:'left'},
  {id:'f1',x:27,y:11,dir:'left',talkAs:'tourist'},{id:'f2',x:23,y:6,dir:'up',talkAs:'fisher'});
 else if(P===1&&!G.flags.late)NP.push({id:'marjorie',x:18,y:16,dir:'down'},{id:'rask',x:26,y:14,dir:'down'},
  {id:'d1',x:28,y:11,dir:'right',talkAs:'dancer'},{id:'d2',x:33,y:11,dir:'left',talkAs:'dancer'},{id:'d3',x:29,y:12,dir:'up',talkAs:'dancer'},{id:'d4',x:32,y:12,dir:'up',talkAs:'dancer'},{id:'f3',x:20,y:14,dir:'right',talkAs:'teen'});
 else if(P===1)NP.push({id:'wendell',x:22,y:5,dir:'right',talkAs:'wendellDock'});
 else if(P===2)NP.push({id:'priya',x:34,y:11,dir:'up'},{id:'jory',x:21,y:14,dir:'right'},{id:'marjorie',x:27,y:24,dir:'down'},{id:'f2',x:23,y:6,dir:'up',talkAs:'fisher'},{id:'f4',x:12,y:11,dir:'up',talkAs:'summer'});
 else NP.push({id:'marjorie',x:22,y:10,dir:'up'},{id:'pastor',x:24,y:10,dir:'up'},{id:'priya',x:34,y:11,dir:'up'},
  {id:'f1',x:27,y:11,dir:'up',talkAs:'watcher'},{id:'f3',x:29,y:10,dir:'up',talkAs:'watcher'},{id:'f4',x:12,y:11,dir:'up',talkAs:'watcher'},{id:'jory',x:18,y:10,dir:'up',talkAs:'watcher'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- TOLLIVER'S BAIT & TACKLE (16 x 10) ----
function buildBait(){const M=room('bait','TOLLIVER\'S BAIT & TACKLE',16,10,'v',{alpha:.7,warm:'#e8f0e0'});
 put(M,'rodrack',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.bRods);put(M,'lurewall',5,0,4,3,{walk:1});lookAll(M,row(5,2,4),TEXT.bLures);
 put(M,'baitneon',10,0,2,3,{walk:1});lookAll(M,row(10,2,2),TEXT.bNeon);put(M,'photoboard',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.bPhotos);
 put(M,'baitcounter',2,4,6,1);lookAll(M,row(2,4,6),TEXT.bCounter);
 put(M,'tanks',11,4,4,1);lookAll(M,row(11,4,4),TEXT.bTanks);put(M,'cooler',12,7,2,1);lookAll(M,row(12,7,2),TEXT.bCooler);
 put(M,'shelves',1,6,2,1);lookAll(M,['1,6','2,6'],TEXT.bShelf);
 door(M,8,9,'town',5,24,'down');
 const P=ph(),NP=[];
 if(P===0)NP.push({id:'bev',x:4,y:3,dir:'down'},{id:'kenzie',x:9,y:5,dir:'left'});
 else if(P===1)NP.push({id:'kenzie',x:9,y:5,dir:'left'});
 else NP.push({id:'bev',x:4,y:3,dir:'down'},{id:'kenzie',x:10,y:6,dir:'up'},{id:'jory',x:6,y:7,dir:'up'});
 M.npcs=folkOf(NP);return M}

// ---- THE LAKEVIEW SUPPER CLUB (20 x 12) ----
// Night 1 before 4 AM: the street dance spills inside; stepping onto the dance floor is the lost time (spec 026, tool 5;
// a stand-in trigger: part B ties it to the last waltz).
function buildSupper(){const N=isNight(),late=!!G.flags.late,M=room('supper','THE LAKEVIEW SUPPER CLUB',20,12,'c',{alpha:N?.62:.78,warm:'#ffd8a0'});
 put(M,'lakewin',1,0,9,3,{walk:1});lookAll(M,row(1,2,9),TEXT.sWindows);put(M,'queenwall',11,0,8,3,{walk:1});lookAll(M,row(11,2,8),TEXT.sQueens);
 put(M,'bar',1,4,6,1);lookAll(M,row(1,4,6),TEXT.sBar);put(M,'bandstand',14,3,5,2,{band:N&&!late});lookAll(M,row(14,5,5).concat(['13,3','13,4']),TEXT.sBand);
 put(M,'dancefloor',11,6,7,4,{walk:1});
 for(const[x,y]of[[2,7],[5,7],[2,9],[5,9]]){put(M,'supptable',x,y,2,1,{stacked:late});lookAll(M,row(x,y,2),late?TEXT.sStacked:TEXT.sTable)}
 door(M,10,11,'town',16,24,'down');
 const NP=[];
 if(N&&!late){NP.push({id:'dodie',x:8,y:5,dir:'down'},{id:'d1',x:12,y:7,dir:'right',talkAs:'dancer'},{id:'d2',x:13,y:7,dir:'left',talkAs:'dancer'},{id:'d3',x:16,y:8,dir:'right',talkAs:'dancer'},{id:'d4',x:17,y:8,dir:'left',talkAs:'dancer'});
  // lost time (stand-in): any step onto the open middle of the dance floor
  for(const k of ['14,7','15,7','14,8','15,8','12,9','13,9','14,9','15,9','16,9'])M.warps[k]=()=>loseTheNight()}
 else if(N)NP.push({id:'dodie',x:8,y:5,dir:'down'});
 else NP.push({id:'dodie',x:8,y:5,dir:'down'},{id:'f4',x:3,y:8,dir:'up',talkAs:'summer'});
 M.npcs=folkOf(NP);return M}

// ---- HALLEY POINT LUTHERAN (18 x 14) ----
function buildChurch(){const M=room('church','HALLEY POINT LUTHERAN',18,14,'w',{alpha:.72,warm:'#fff0c8'});
 put(M,'organ',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.chOrgan);put(M,'sunwindow',7,0,4,3,{walk:1});lookAll(M,row(7,2,4),TEXT.chWindow);
 put(M,'hymnboard',5,0,1,3,{walk:1});M.O['5,2']=look(TEXT.chHymns);put(M,'studydoor',14,0,2,3,{walk:1});lookAll(M,['14,2','15,2'],TEXT.chStudy);
 put(M,'pulpit',8,3,2,1);lookAll(M,['8,3','9,3'],TEXT.chPulpit);
 put(M,'runner',8,4,2,9,{walk:1});
 for(const y of[6,8,10]){put(M,'pew',2,y,5,1);lookAll(M,row(2,y,5),TEXT.chPews);put(M,'pew',11,y,5,1);lookAll(M,row(11,y,5),TEXT.chPews)}
 put(M,'regcase',14,4);M.O['14,4']=look(TEXT.chReg);
 door(M,9,13,'town',28,24,'down');
 M.npcs=folkOf(ph()===1?[]:[{id:'pastor',x:12,y:4,dir:'down'}]);
 return M}

// ---- THE ICE HOUSE (16 x 10) ----
// Its back door, in the back wall at (8, 0-2), is the wrong door (spec 026, tool 2): nailed shut in state 'a'; in state
// 'b' (the sundog) it opens onto the grey shore, two-way.
function buildIcehouse(){const M=room('icehouse','THE ICE HOUSE',16,10,'d',{alpha:.7,warm:'#e0e8f0'}),B=mapState('icehouse')==='b';
 put(M,'toolwall',1,0,5,3,{walk:1});lookAll(M,row(1,2,5),TEXT.iSaws);put(M,'museumcard',11,0,3,3,{walk:1});lookAll(M,row(11,2,3),TEXT.iCard);
 put(M,'backdoor',8,0,1,3,{walk:1,open:B});M.O['7,2']=M.O['9,2']=look(B?TEXT.backOpen:TEXT.backShut);open(M,8,2);
 if(B)shiftExits(M,'icehouse');else bounceDir(M,['8,2'],TEXT.backShut,'down');
 put(M,'iceblocks',2,4,4,2);lookAll(M,row(2,4,4).concat(row(2,5,4)),TEXT.iBlocks);put(M,'iceblocks',11,4,3,2,{v:1});lookAll(M,row(11,4,3).concat(row(11,5,3)),TEXT.iBlocks);
 put(M,'rowboat',2,7,4,1);lookAll(M,row(2,7,4),TEXT.iBoat);put(M,'icesled',12,7,2,1);lookAll(M,row(12,7,2),TEXT.iSled);
 door(M,8,9,'town',5,11,'down');
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'wendell',x:9,y:5,dir:'down'}]:[]);
 return M}

// ---- THE SHORE ROAD (40 x 20) ----
// Rows 0-2 the far shore; the lake (3-7); the rocks and the guardrail (8); the road (9-11) east from town; cottages,
// mailboxes and birches south of it. The birches close in at x 20-27, and at the sundog (state 'b') stepping east onto
// x 24 is the loop (spec 026, tool 3) back to the town's boat launch. Past it, the Point: granite out into the lake,
// the founder's monument and a bench. East: the road goes on round the lake (not yet).
function buildShoreroad(){const P=ph(),M=blank('shoreroad','THE SHORE ROAD',40,20,'n');M.alpha=.9;M.warm='#ffd8a0';
 M.water=[[0,3,40,5]];
 block(M,0,0,40,3);put(M,'skyline',0,0,40,3,{walk:1,far:1});
 lay(M,0,3,40,5,'u');block(M,0,3,40,5);
 lay(M,0,8,40,1,'s');put(M,'guardrail',0,8,26,1,{walk:1});block(M,0,8,26,1);lookAll(M,row(0,8,26),TEXT.rRail);
 lay(M,0,9,40,3,'a');
 // the Point: granite out into the lake
 lay(M,27,4,12,5,'r');lay(M,26,8,14,1,'r');lay(M,28,12,12,8,'r');
 put(M,'point',27,4,12,5,{walk:1});
 put(M,'monument',33,5);M.O['33,6']=M.O['32,5']=M.O['34,5']=look(TEXT.monument);put(M,'bench',29,7,2,1);lookAll(M,['29,7','30,7'],TEXT.bench);
 lookAll(M,row(27,3,12).concat(['26,4','26,5','26,6','26,7','39,4','39,5','39,6','39,7']),TEXT.rRocks);
 // cottages and mailboxes
 [[2,13,0],[10,13,1]].forEach(([x,y,v])=>{put(M,'cottage',x,y,6,5,{v});lookAll(M,row(x,17,6),TEXT.rCottage)});
 for(const x of[4,12]){put(M,'mailboxes',x,12,2,1);lookAll(M,row(x,12,2),TEXT.rMailbox)}
 // the birches: a thick stand south of the road from x 18 to 27, so the road is the only way east
 put(M,'birches',18,12,10,8);block(M,18,12,10,8);lookAll(M,row(18,12,10),TEXT.rBirch);
 for(const[x,y]of[[0,16],[16,16],[17,18],[1,19],[8,19]]){put(M,'birch',x,y);M.O[x+','+y]=look(TEXT.rBirch)}
 put(M,'pine',38,14);put(M,'pine',30,17);M.O['38,14']=M.O['30,17']=look(TEXT.tree);
 // the kids' path through the birches (part A's stand-in way out of the loop)
 M.O['21,12']={id:'path',name:'PATH',look:TEXT.path,opts:()=>P===3&&!StudioShift.broken(shiftS(),'shore')?[{label:TEXT.pathOpt,run:async()=>{breakLoop('shore');await said(TEXT.pathDone);goMap(G.map,G.x,G.y,G.dir,{restore:true});return true}}]:[]};
 // the loop: only at the sundog, only walking east, until it breaks
 if(mapState('shoreroad')==='b'&&!StudioShift.broken(shiftS(),'shore'))shiftExits(M,'shoreroad',['24,9','24,10','24,11'],'right');
 M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('town',46,14,'left');
 bounceDir(M,['39,9','39,10','39,11'],TEXT.roadEast,'left');
 const NP=[];
 if(P===0)NP.push({id:'f1',x:7,y:11,dir:'right',talkAs:'tourist'});
 else if(P===2)NP.push({id:'rask',x:14,y:10,dir:'left'},{id:'f4',x:30,y:7,dir:'up',talkAs:'summer'});
 else if(P===3)NP.push({id:'kenzie',x:33,y:8,dir:'left'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE GREY SHORE (32 x 16), the sundog only, through the ice house's back door ----
// Rows 0-4 the sky, the two suns and the far shore's towers (never walkable); the grey lake (5-9) with the town dock's
// lamp half-sunk in it; the shingle (10-13) with the stones; fog (14-15). The ice house's back door stands at (6, 13):
// the way home. The NIGHT tag reads ??? here (Art, Season 2 look).
function buildShore(){const M=blank('shore','THE GREY SHORE',32,16,'e','night');M.alpha=.58;M.warm='#f4eebc';M.creep='late';M.nightTag=BLS.MAPHUD.unknown;M.lantern=1;
 M.water=[[0,5,32,5]];
 block(M,0,0,32,5);put(M,'csky',0,0,32,5,{walk:1});
 lay(M,0,5,32,5,'z');block(M,0,5,32,5);lookAll(M,row(0,9,32),TEXT.cLake);lookAll(M,['14,9','15,9'],TEXT.cSuns);lookAll(M,['3,9','4,9','27,9','28,9'],TEXT.cTowers);
 put(M,'sunklamp',21,7,1,1,{walk:1});lookAll(M,['20,9','21,9','22,9'],TEXT.cLamp);
 const lead0=G.active&&party.length?lead():null;
 for(const[x,y,v]of[[3,11,0],[9,10,1],[13,11,2],[25,12,1],[28,10,0],[17,13,2]]){const own=x===13;put(M,'stone',x,y,1,1,{v,own,name:own&&lead0?lead0.name.toUpperCase():''});M.O[x+','+y]=look(own?TEXT.cStoneLead:TEXT.cStone)}
 put(M,'fogedge',0,14,32,2,{walk:1});block(M,0,14,32,2);
 put(M,'homedoor',6,13,1,1,{walk:1});open(M,6,13);M.O['5,13']=M.O['7,13']=look(TEXT.cDoor);shiftExits(M,'shore');
 M.npcs=folkOf([{id:'cassilda',x:18,y:10,dir:'up'}]);
 return M}

const MAPS={town:buildTown,bait:buildBait,supper:buildSupper,church:buildChurch,icehouse:buildIcehouse,shoreroad:buildShoreroad,shore:buildShore};

// ================= SHIFTS (spec 026) =================
// Wrong door: the ice house's back door ('a' nailed shut and never taken; 'b' the sundog: onto the grey shore, two-way).
// Loop: the shore road's birches at the sundog ('b'): east onto x 24 lands at the town's boat launch; it breaks by the
// kids' path (stand-in) or on lap 3, and then lets you through to the Point. Lost time: night 1, the dance floor (a
// stand-in), to 4 AM on the town dock; it closes nothing. Hub: Halley Point, where the car is.
const LOOP={loop:'shore',to:'town',x:38,y:11,dir:'down',notice:'loop',lapLine:TEXT.loopLap,breakLine:TEXT.loopBreak};
const SHIFTS={states:{icehouse:['a','b'],shoreroad:['a','b']},hub:'town',goals:['town'],
 links:[['town','bait'],['town','supper'],['town','church'],['town','icehouse'],['town','shoreroad']],
 exits:{
  icehouse:{'8,2':{to:'icehouse',x:8,y:3,dir:'down',states:{b:{to:'shore',x:6,y:12,dir:'up',wrong:true,notice:'shore',tier:'severe',line:TEXT.shoreIn}}}},
  shore:{'6,13':{back:true,to:'icehouse',x:8,y:3,dir:'down'}},
  shoreroad:{'24,9':Object.assign({out:{to:'shoreroad',x:25,y:9,dir:'right'}},LOOP),'24,10':Object.assign({out:{to:'shoreroad',x:25,y:10,dir:'right'}},LOOP),
   '24,11':Object.assign({out:{to:'shoreroad',x:25,y:11,dir:'right'}},LOOP)}}};
// lost time (stand-in): the screen cuts and it's 4 AM on the town dock. Nothing has closed.
async function loseTheNight(){if(G.flags.late||ph()!==1)return;await play(TEXT.lost);
 await lostTime(async()=>{G.flags.late=1;goMap('town',23,5,'up');banner(TEXT.late)},TEXT.lost4am)}

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'town',41,14,'down')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',41,14,'down')});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'town',41,14,'down')});
 return o}
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;G.flags.late=0;
 if(p===3){const S=shiftS();StudioShift.set(S,'icehouse','b');StudioShift.set(S,'shoreroad','b')}  // the sundog: changed off screen, while you wait at the car
 await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.sundog);return true}

// ================= OPENING (stand-in briefing at a boat launch at dusk) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L05A.launch});
 G.flags.ph=0;G.flags.late=0;G.mode='world';goMap('town',41,14,'down');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>ph()===1&&G.flags.late?TEXT.next[1]+' '+TEXT.late+'.':TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// An agency case (spec 009, step 3): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines.
// Closing it never raises closed (case-board.js). Part A has no ending yet: the Dev map menu's Dev: finish case closes it
// through the real debrief, as a stand-in. Marks (spec 025, step 7): empty until part B; partB tells the build check.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'lantern-05',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:{},
 get place(){return window.L05A&&L05A.launch},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,
 portraits:name=>window.L05A.portraits[name]||null,items:{},next:caseNext,loot:['coffee','energy','bandage','painkillers','roadflare'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Grab a bucket.']]},
  stories:[{name:'A weather survey',skill:'Science',verb:'explain it',pass:[['BIG HAT','Weather. Good.']]},{name:'A boating accident',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Boats. Good.']]}],weak:{name:'Swamp gas',pass:[]}}});
})();
