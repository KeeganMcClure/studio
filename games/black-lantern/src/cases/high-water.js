// Black Lantern · cases/high-water.js
// CASE: High Water (FILE 10), Port Gideon, Illinois, a river town under a bluff on the Illinois River in June, with the
// water running high (spec 031). Season 2, regular slot R4. An open case: the agents come with badges, as federal
// investigators reopening an accident.
// Part A (Dec 3, 2026): the card, every map (Lock and Dam 21 with its lock wall, the chamber and its stairs, the gates,
// the dam's walkway and the towboat tied up below; the control house; Main Street under the bluff with the Lock Tender,
// the bait shop, the post office, the towing office, the Varga house and the river levee; the Lock Tender inside; the
// Varga kitchen; the towboat's deck, pilothouse and galley; and, by day only, the grain terminal and its dock), the
// townsfolk on the map and in the dialog box, Big Hat's own briefing place, and stand-in scripts so every map walks and
// every door and turn of the day goes where it should. The lock chamber has two versions, full and drained: the lock's
// map keeps which one it shows in the shift store (spec 026's map states) so a save keeps it and the never-stranded check
// walks both, but it is the lock working, not a reality shift. Stand-in: full by day, drained at night. No clues, fights
// or story yet: those are part B, written from the secret case file. The finale area is part B too.
// Art is cases/high-water-art.js (window.HWA), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. The lock, the control house, Main Street and the Lock Tender. The car on Main Street waits for dark.',
  'Night 1. The lock drains. Watch it from the wall.',
  'Day 2. The old accident: the towing office, the towboat, the grain terminal, the Vargas. The car waits for the last night.',
  'Night 2. The river\'s still rising. (The rest comes with the story.)'],
 phase:['DAY 1 · AFTERNOON','NIGHT 1','DAY 2','NIGHT 2'],
 // ---- the briefing (stand-in) ----
 open1:'TUESDAY · 11:52 PM · RIVER STAGE 21.4 FT',
 open2:'A text from an unlisted number: "BOAT RAMP. MILE 151. BRING QUARTERS."',
 brief:['A picnic shelter at an empty boat ramp. One sodium light. A bait machine hums to itself. Past the ramp the river is black and moving fast.',
  ['BIG HAT','Agent {code}. Sit. Table\'s wet. Everything\'s wet.'],
  ['BIG HAT','Port Gideon, Illinois. A lock, a bar and a grain elevator.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'lock',label:'The lock',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Lock and Dam 21.'},
  {id:'accident',label:'The accident',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the accident report.'},
  {id:'joe',label:'Joe Varga',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Joe Varga.'},
  {id:'hennessey',label:'The lockmaster',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Pat Hennessey.'}],
 brief2:[['BIG HAT','You\'re federal. Act like it. Badges out, and say "reopenin\' the file" like it bores you.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'HIGH WATER (stand-in). Walk Port Gideon with A. The car on Main Street moves the day on. START for your notebook.',
 // ---- doors, the car and the days ----
 car:'Your rental car. River mud up to the hubcaps already.',
 carOpt:{wait1:'Wait for the lock to drain',sleep:'Call it a night',wait2:'Wait for the last night'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for dark and the lock\'s drain?',wait1Close:'The bait shop and the post office close for the night.',
 wait1:['The sun goes down behind the bluff. The floodlights come on along the lock, one after another.','At midnight the gates swing and the chamber starts to drain.'],
 sleepQ:'Call it a night?',sleepClose:'The lock fills again by morning.',
 sleep:['You sleep at the river motel with the dam roaring through the wall.','Morning comes up grey. The gauge on the levee says the river came up another four inches.'],
 wait2Q:'Wait for the last night?',wait2Close:'The towing office and the grain terminal close, and won\'t open again by day.',
 wait2:['The grain trucks stop. The bar fills up early and quiet.','At midnight the floodlights buzz on, and the lock starts to drain.'],
 night2:'Stand-in: the last night comes with the story.',
 grainNight:'The road to the grain terminal. The gate\'s chained till morning.',
 grainShut:'The road to the grain terminal. The gate\'s chained. It won\'t open again.',
 upriver:'The road runs on up the bluff, out of town. Not yet.',
 damEnd:'The walkway ends at a locked gate to the far shore\'s gatehouse.',
 // ---- Main Street ----
 varga:'The Varga house. White siding gone grey, a porch light on in daylight.',
 post:'PORT GIDEON POST OFFICE. A flag that needs replacing.',
 postNight:'The post office. Dark.',
 towing:'GIDEON TOWING · OFFICE. A bell on the door and blinds half down.',
 towingNight:'The towing office. Locked, and a light on in the back.',
 towingShut:'The towing office. Dark for good.',
 bar:'THE LOCK TENDER. The windows are steamed from inside.',
 playbill:'A playbill in the bar\'s window, faded almost white. Some play nobody remembers.',
 bait:'SKEETER\'S BAIT · ICE · TACKLE. Minnows, crawlers, leeches. Open 5 AM.',
 baitNight:'The bait shop. A tank bubbles in the dark window.',
 tanks:'Minnow tanks out front, bubbling.',
 lease:'An empty storefront. FOR LEASE, and a phone number half rubbed off.',
 bluff:'The bluff. Limestone, sumac and a lot of poison ivy.',
 levee:'The levee. The river\'s halfway up the stones.',
 gauge:'A flood gauge on a post. The water\'s past the mark someone painted last spring.',
 river:'The river. Brown, fast and full of trees.',
 tow:'A tow pushing barges upriver, slow as a glacier.',
 towNight:'A tow, its searchlight swinging along the bank.',
 steps:'Concrete steps over the levee.',
 lamp:'A street light. Mayflies by the thousand.',
 bench:'A bench facing the river. Somebody carved initials in it.',
 hydrant:'A fire hydrant, painted like a soldier.',
 // ---- the lock ----
 control:'The control house. Big windows on the chamber, and a radio talking to itself inside.',
 controlSign:'LOCKMASTER. AUTHORIZED PERSONNEL ONLY.',
 chamberFull:'The lock chamber, full to the brim. Brown water, dead still.',
 chamberEmpty:'The lock chamber, drained. Forty feet down, mud and puddles, and the walls slick and black.',
 stairs:'Steel stairs going down the wall into the chamber.',
 stairsWet:'The stairs go down into the water and don\'t come up again.',
 gate:'The lock gates. Steel the size of a house, shut tight.',
 bollard:'A mooring bollard, worn shiny by the lines.',
 flood:'A floodlight on a stand, buzzing.',
 dam:'The dam. The river comes through the gates white and roaring.',
 pool:'The pool above the dam. High and moving faster than it looks.',
 tail:'Below the dam the water boils and goes on downriver.',
 rag:'A yellow rag tied to a cleat. Nobody\'s boat is tied to it.',
 chalk:'A chalk mark low on the wall. A shape you don\'t know.',
 boat:'The towboat, tied up below the lock. A gangway down to its deck.',
 ladder:'A ladder down the wall, rungs slick with river.',
 // ---- the control house ----
 console:'The control console. Levers for the gates, a row of gauges, a big red button under a cover.',
 monitors:'Camera screens: the chamber, the gates, the walkway.',
 radio:'A marine radio, turned down low. Tows calling their positions.',
 logbook:'The lock log. Every boat, every hour, in pencil.',
 coffee:'A coffee maker that\'s been on since the eighties.',
 chart:'A river chart on the wall, pins in it from St. Louis to Chicago.',
 windowFull:'Through the window: the chamber, full.',
 windowEmpty:'Through the window: the chamber, empty and lit like a stage.',
 locker:'A locker. Life vests, a hard hat, a coil of line.',
 // ---- the Lock Tender ----
 counter:'The bar. Dark wood, a hundred years of elbows.',
 backbar:'Bottles, a mirror, a jar of pickled eggs nobody touches.',
 tv:'The TV over the bar. River stages scrolling along the bottom.',
 tvNight:'The TV over the bar, on a station that\'s gone off the air.',
 pool8:'A pool table with a short cue and a long rip in the felt.',
 booth:'A booth. The vinyl\'s been patched with tape.',
 music:'A music box on the wall. Most of the songs are about rivers.',
 photos:'Photos on the wall: floods, ice jams, men with big fish.',
 neon:'A neon sign in the window: COLD BEER.',
 darts:'A dart board. Somebody\'s face is taped over the bull.',
 // ---- the Varga kitchen ----
 photo:'A photo of a young man in a life vest, grinning on a barge.',
 vstove:'The stove. A pot of coffee kept warm all day.',
 vsink:'The sink. Two cups, rinsed and turned over.',
 vfridge:'The fridge. A church bulletin and a fish-fry flyer under magnets.',
 vtable:'The kitchen table. A stack of mail, unopened.',
 vwindow:'A window over the sink, toward the river.',
 vcal:'A calendar from a marine supply. Still on last June.',
 // ---- the towboat ----
 knees:'The push knees at the bow, scarred from a thousand barges.',
 bitt:'A deck bitt with a line made fast.',
 winch:'A ratchet winch for the barge wires.',
 coil:'A coil of line, neatly flaked.',
 deckrail:'The rail. Below it the river slides by fast.',
 porthole:'A porthole. Somebody\'s bunk inside.',
 galleyDoor:'The galley door.',
 pilotStairs:'Stairs up to the pilothouse.',
 stove:'The galley stove. A pot of chili, enough for a crew.',
 gtable:'The galley table. A deck of cards and a cribbage board.',
 crew:'A crew list taped to the wall, half the names crossed out.',
 gtv:'A little TV bolted to the wall.',
 sticks:'The steering sticks. Towboats don\'t have wheels, they have these.',
 radar:'The radar. Green sweeps over the bends of the river.',
 chair:'The pilot\'s chair, up high, cracked leather.',
 swindow:'The pilothouse windows. Barges would go out there, a quarter mile of them.',
 searchlight:'The searchlight controls.',
 charts:'River charts in a rack, worn soft at the folds.',
 // ---- the grain terminal ----
 bins:'The grain bins. Concrete, a hundred feet tall, humming with dust.',
 headhouse:'The headhouse. Locked, the elevator machinery grinding inside.',
 office:'The terminal office. A sign: HARD HATS PAST THIS POINT.',
 scale:'The truck scale. A plate of steel in the gravel.',
 truck:'A grain truck waiting its turn.',
 conveyor:'The conveyor gallery, running out over the dock to the spout.',
 spout:'The loading spout, pouring corn into a barge.',
 dockedge:'The dock edge. Bollards, and a long drop to the water.',
 barge:'A barge at the dock, filling with corn.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  joe:[['JOE','Joe Varga. You\'re the feds.'],['JOE','Stand-in line.']],
  hennessey:[['HENNESSEY','Pat Hennessey. Lockmaster. Thirty years on this river.'],['HENNESSEY','Stand-in line.']],
  brandt:[['CAPT. BRANDT','Lyle Brandt. I run the boat. You can talk to my lawyer.'],['CAPT. BRANDT','Stand-in line.']],
  ronnie:[['RONNIE','Ronnie Kask. Lock crew. I just work here.'],['RONNIE','Stand-in line.']],
  dot:[['DOT','Dot. I pour. What\'ll it be?'],'Her little round glasses are tinted the color of weak tea.',['DOT','Stand-in line.']],
  irene:[['MRS. VARGA','Irene Varga. Come in, the coffee\'s on.'],['MRS. VARGA','Stand-in line.']],
  gus:[['GUS','WHAT? Gus Pruitt. Foreman.'],'He doesn\'t take off his ear protectors. They\'re the size of salad bowls.',['GUS','Stand-in line.']],
  skeeter:[['SKEETER','Skeeter. Bait, ice, tackle, gossip.'],'Every inch of his hat is covered in fishing lures. He jingles.',['SKEETER','Stand-in line.']],
  wes:[['WES','Wes. Deckhand. Captain says I don\'t talk to you.'],['WES','Stand-in line.']],
  crowd:'They nod and go back to watching the river.',
  drinker:'A man at the bar raises his glass to nobody.',
  crew:'A lock crewman in a hard hat. "Watch your step on the wall."',
  worker:'A man in a dust mask waves you off the scale.'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 031, The card).
const caseCard={file:10,title:'HIGH WATER',town:'PORT GIDEON',place:'LOCK AND DAM 21 · PORT GIDEON, IL',
 hook:['Drowned men walk up out of the lock.','A brother waits for them with a rifle.'],pin:'#4fbf9f'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (afternoon), 1 night 1 (the first drain), 2 day 2 (the old accident), 3 night 2 (spec 031, Day and
// night). Each turn waits for Go on / Not yet naming what closes; part A's stand-in is the rental car on Main Street.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';

// ================= THE LOCK, FULL AND DRAINED =================
// The lock's map has two versions: 'a' the chamber full, 'b' drained (spec 031, Part A). Its doors are the same in both;
// only the chamber floor and the stairs into it change (drained, you can walk down; full, the stairs end in the water).
// Part A's stand-in: full by day, drained at night. It only changes on a turn of the day, never on screen.
const setLock=()=>StudioShift.set(shiftS(),'lock',isNight()?'b':'a');
const drained=()=>mapState('lock')==='b';

// ================= MAPS =================
// Every map is drawn by cases/high-water-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' summer grass, 'a' asphalt, ',' concrete, 'e' gravel, 'q' a lock or
// dam wall's concrete top, 't' the chamber stairs, 'u' the chamber's floor, 'h' timber planks (a gangway), 'b' a boat's
// steel deck, 'z' riprap; water (always blocked): 'r' the river flowing right, 'o' the pool above the dam flowing down,
// 'f' fast water below the dam; inside: 'n' linoleum, 'c' carpet, 'w' wood floor, 'v' tile.
// M.water lists each water rect [x, y, w, h, kind, dir] in tiles, for the moving current and the water fog.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},water:[],light:lt||light(),ph:ph(),art:window.HWA,creep:'middle'}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
const water=(M,x,y,w,h,ch,kind,dir)=>{lay(M,x,y,w,h,ch);block(M,x,y,w,h);M.water.push([x,y,w,h,kind,dir])};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const col=(x,y,h)=>Array.from({length:h},(_,i)=>x+','+(y+i));
const folkOf=list=>list.map(n=>Object.assign(n,{talk:()=>play(TEXT.folk[n.talkAs||n.id])}));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0)}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});

// ---- MAIN STREET under the bluff (50 x 24) ----
// Rows 0-2 the bluff, its trees and a strip of sky; the north side rows 3-7, doors in row 7: the Varga house, the post
// office, the towing office, the Lock Tender, Skeeter's bait shop and an empty store, then the bluff again. Row 8 the
// sidewalk, the road rows 9-11, the far sidewalk row 12, a grass strip, then the levee: its land-side slope (row 14), the
// crown path (row 15) and the riprap (row 16, blocked), and the river below. West: the road to the grain terminal (by
// day). East: the road down to the lock.
function buildMain(){const N=isNight(),P2=ph()>=3,M=blank('main','MAIN STREET',50,24,'g');M.alpha=.88;M.warm='#ffd8a0';
 block(M,0,0,50,8);lay(M,0,8,50,1,',');lay(M,0,9,50,3,'a');lay(M,0,12,50,1,',');lay(M,0,15,50,1,'e');lay(M,0,16,50,1,'z');block(M,0,16,50,1);
 water(M,0,17,50,7,'r','high','right');
 put(M,'skyline',0,0,50,3,{walk:1});
 put(M,'vargahouse',1,2,8,6,{walk:1,door:5});door(M,5,7,'varga',5,6,'up');lookAll(M,['2,7','3,7','7,7'],TEXT.varga);
 put(M,'post',10,3,6,5,{walk:1,door:13});open(M,13,7);bounceDir(M,['13,7'],N?TEXT.postNight:TEXT.post,'down');lookAll(M,['11,7','15,7'],N?TEXT.postNight:TEXT.post);
 put(M,'towing',16,3,4,5,{walk:1,door:18});open(M,18,7);bounceDir(M,['18,7'],P2?TEXT.towingShut:N?TEXT.towingNight:TEXT.towing,'down');M.O['17,7']=look(TEXT.towing);
 put(M,'tender',20,2,9,6,{walk:1,door:24});door(M,24,7,'bar',9,8,'up');lookAll(M,['21,7','27,7'],TEXT.bar);M.O['22,7']=look(TEXT.playbill);
 put(M,'bait',29,3,6,5,{walk:1,door:31});open(M,31,7);bounceDir(M,['31,7'],N?TEXT.baitNight:TEXT.bait,'down');M.O['33,7']=look(TEXT.bait);
 put(M,'tanks',32,8,2,1);lookAll(M,['32,8','33,8'],TEXT.tanks);
 put(M,'lease',35,3,5,5,{walk:1,door:37});lookAll(M,['36,7','37,7','38,7'],TEXT.lease);
 put(M,'bluffend',40,0,10,8,{walk:1});lookAll(M,row(40,7,10),TEXT.bluff);
 put(M,'lamp',9,8);put(M,'lamp',28,8);put(M,'lamp',44,8);put(M,'lamp',16,12);put(M,'lamp',36,12);
 put(M,'hydrant',19,8);M.O['19,8']=look(TEXT.hydrant);put(M,'bench',26,13,2,1);lookAll(M,['26,13','27,13'],TEXT.bench);
 // the rental car at the curb: it moves the day on (part A's stand-in for the story's turns)
 put(M,'car',38,9,3,1,{tint:'#8a9aa8'});[38,39,40].forEach(x=>M.O[x+',9']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the levee: steps over it, a flood gauge; the river and a tow
 put(M,'levee',0,14,50,3,{walk:1,steps:[24],gauge:8});lookAll(M,row(0,16,8),TEXT.levee);M.O['8,16']=look(TEXT.gauge);M.O['24,13']=look(TEXT.steps);
 put(M,'tow',29,18,20,3,{walk:1,lash:3});lookAll(M,row(29,16,21),N?TEXT.towNight:TEXT.tow);
 lookAll(M,row(9,16,20),TEXT.river);
 // west: the grain terminal (by day); east: down to the lock
 if(N)bounceDir(M,['0,9','0,10','0,11'],P2?TEXT.grainShut:TEXT.grainNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('grain',34,11,'left');
 M.warps['49,9']=M.warps['49,10']=M.warps['49,11']=()=>goTo('lock',3,27,'up');
 const NP=[];
 if(ph()===0)NP.push({id:'skeeter',x:30,y:8,dir:'down'},{id:'f1',x:21,y:12,dir:'up',talkAs:'crowd'},{id:'f2',x:12,y:15,dir:'down',talkAs:'crowd'});
 else if(ph()===2)NP.push({id:'skeeter',x:34,y:8,dir:'left'},{id:'brandt',x:17,y:8,dir:'down'},{id:'f2',x:30,y:15,dir:'down',talkAs:'crowd'});
 else NP.push({id:'f3',x:25,y:8,dir:'down',talkAs:'drinker'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a0';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- THE LOCK TENDER, inside (18 x 10) ----
// The back bar along the back wall, the bar with its stools, booths on the right, a pool table, the door to the street.
function buildBar(){const N=isNight(),M=room('bar','THE LOCK TENDER',18,10,'w',{warm:'#ffcc88',alpha:.64});
 put(M,'backbar',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.backbar);put(M,'bartv',4,0,3,3,{walk:1});lookAll(M,['4,2','5,2','6,2'],N?TEXT.tvNight:TEXT.tv);
 put(M,'barphotos',12,0,5,3,{walk:1});lookAll(M,row(12,2,5),TEXT.photos);
 put(M,'barcounter',1,4,10,1);lookAll(M,row(1,4,10),TEXT.counter);
 put(M,'pooltable',4,6,3,2);lookAll(M,row(4,6,3).concat(row(4,7,3)),TEXT.pool8);
 for(const y of[4,6]){put(M,'booth',14,y,3,1);lookAll(M,row(14,y,3),TEXT.booth)}
 put(M,'musicbox',16,8);M.O['16,8']=look(TEXT.music);put(M,'darts',12,0,1,3,{walk:1});
 door(M,9,9,'main',24,8,'down');
 const NP=[];
 NP.push({id:'dot',x:5,y:3,dir:'down'});
 if(ph()===0)NP.push({id:'ronnie',x:3,y:5,dir:'up'},{id:'f3',x:8,y:5,dir:'up',talkAs:'drinker'});
 else if(ph()===1)NP.push({id:'brandt',x:15,y:5,dir:'down'},{id:'f3',x:2,y:5,dir:'up',talkAs:'drinker'});
 else if(ph()===2)NP.push({id:'wes',x:13,y:8,dir:'left'});
 else NP.push({id:'ronnie',x:8,y:5,dir:'up'},{id:'f3',x:15,y:7,dir:'down',talkAs:'drinker'});
 M.npcs=folkOf(NP);return M}

// ---- THE VARGA KITCHEN (12 x 8) ----
function buildVarga(){const N=isNight(),M=room('varga','THE VARGA HOUSE',12,8,'n',{warm:'#ffe0a8',alpha:.7});
 put(M,'vstove',1,3);M.O['1,3']=look(TEXT.vstove);put(M,'vsink',2,3);M.O['2,3']=look(TEXT.vsink);put(M,'vfridge',10,3);M.O['10,3']=look(TEXT.vfridge);
 put(M,'vwin',2,0,3,3,{walk:1});lookAll(M,['2,2','3,2','4,2'],TEXT.vwindow);put(M,'vphoto',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.photo);
 put(M,'vcal',9,0,1,3,{walk:1});M.O['9,2']=look(TEXT.vcal);
 put(M,'vtable',5,4,2,1);lookAll(M,['5,4','6,4'],TEXT.vtable);
 door(M,5,7,'main',5,8,'down');
 M.npcs=folkOf(N?[{id:'irene',x:3,y:4,dir:'up'}]:ph()===0?[{id:'irene',x:7,y:5,dir:'left'}]:[{id:'irene',x:7,y:5,dir:'left'},{id:'joe',x:4,y:5,dir:'right'}]);
 return M}

// ---- LOCK AND DAM 21 (36 x 30) ----
// The river runs down the screen. Rows 0-2 the bluffs upriver and the sky. The bank on the left (x 0-8): the control
// house (door at (3, 7)), the lot and the road down from Main Street at the bottom. The land wall (x 9-10) and the
// chamber (x 11-15, rows 6-24) between it and the guide wall (x 16-17); the upper gates' walkway across row 5, the lower
// gates' across row 25. The chamber stairs go down the land wall at x 10, rows 12-16. The dam across the river (x 18-35):
// its gate bays along row 12 and its walkway along row 13, the pool above it, the river boiling below. The mooring wall
// (row 24) runs out from the guide wall, the towboat tied up below it, a gangway down at (23, 25).
function buildLock(){const N=isNight(),D=drained(),M=blank('lock','LOCK AND DAM 21',36,30,'g');M.alpha=.9;M.warm='#e8f0f8';M.drained=D;
 block(M,0,0,36,3);put(M,'skyline',0,0,36,3,{walk:1});
 water(M,11,3,5,2,'o','calm','down');water(M,18,3,18,9,'o','high','down');water(M,18,12,18,1,'f','fast','down');water(M,18,14,18,10,'f','fast','down');water(M,32,24,4,1,'f','fast','down');water(M,18,25,18,5,'f','fast','down');water(M,11,26,5,4,'f','high','down');
 lay(M,0,3,9,27,'g');lay(M,1,8,8,3,',');lay(M,2,26,3,4,'a');lay(M,1,22,8,4,'a');
 // the control house, its sign and the lot
 put(M,'control',1,3,6,5,{walk:1,door:3});door(M,3,7,'control',6,7,'up');lookAll(M,['1,7','2,7','5,7'],TEXT.control);M.O['4,7']=look(TEXT.controlSign);
 put(M,'locker',7,6);M.O['7,6']=look(TEXT.locker);
 // the walls: land wall, guide wall, the gates' walkways, the dam walkway, the mooring wall
 lay(M,9,3,2,26,'q');lay(M,16,3,2,27,'q');lay(M,11,5,5,1,'q');lay(M,11,25,5,1,'q');lay(M,18,13,18,1,'q');lay(M,18,24,14,1,'q');
 put(M,'walls',9,3,9,27,{walk:1,drained:D});
 // the chamber: full, it's water to the brim; drained, a floor forty feet down you can walk on (its far wall's face is
 // rows 6-7)
 lay(M,11,6,5,19,'u');M.water.push([11,6,5,19,'calm','down',1]);
 // drained, the floor is walkable between the walls' faces (x 12-14), and the foot of the stairs (11, 16) steps onto it
 if(!D)block(M,11,6,5,19);else{block(M,11,6,5,2);block(M,11,8,1,17);block(M,15,8,1,17);open(M,11,16);M.water.pop()}
 lookAll(M,['9,6','9,10','9,20','16,10','16,18'].concat(D?row(11,7,5).concat(col(11,8,8),col(11,17,8),col(15,8,17)):col(11,6,19).concat(col(15,6,19))),D?TEXT.chamberEmpty:TEXT.chamberFull);
 // the chamber stairs down the land wall: full, the lower steps are under water
 lay(M,10,12,1,5,'t');if(!D)block(M,10,14,1,3);M.O['10,11']=look(D?TEXT.stairs:TEXT.stairsWet);
 lookAll(M,row(11,26,5),TEXT.gate);lookAll(M,['11,4','12,4','13,4','14,4','15,4'],TEXT.gate);
 // floodlights on the walls (lit at night), bollards, the creep's chalk mark and rag
 put(M,'flood',9,6,1,1,{on:N});put(M,'flood',9,21,1,1,{on:N});put(M,'flood',17,8,1,1,{on:N});put(M,'flood',17,20,1,1,{on:N});put(M,'flood',31,24,1,1,{on:N});
 lookAll(M,['9,6','9,21','17,8','17,20','31,24'],TEXT.flood);
 M.O['9,15']=look(TEXT.chalk);M.O['26,24']=look(TEXT.rag);M.O['10,9']=look(TEXT.ladder);
 // the dam: eight gate bays along row 12 (the middle two open), the walkway across row 13
 for(let i=0;i<8;i++)put(M,'damgate',18+i*2+(i>3?1:0),11,2,2,{walk:1,open:i===3||i===4});block(M,18,11,18,2);
 lookAll(M,row(18,12,18).concat(row(18,14,18)),TEXT.dam);
 bounceDir(M,['35,13'],TEXT.damEnd,'left');
 lookAll(M,['18,4','18,6','18,10'],TEXT.pool);lookAll(M,['18,15','18,17','18,23','32,24','33,24'],TEXT.tail);
 // the towboat tied up below the mooring wall, the gangway down to it
 put(M,'gangway',21,25,1,3,{walk:1});put(M,'boat',19,26,8,3,{walk:1});lay(M,21,25,1,1,'h');door(M,21,25,'towboat',12,8,'up');lookAll(M,['20,25','22,25','23,25','24,25','25,25'],TEXT.boat);
 // the road down from Main Street
 M.warps['2,29']=M.warps['3,29']=M.warps['4,29']=()=>goTo('main',48,10,'left');
 const NP=[];
 if(ph()===0)NP.push({id:'hennessey',x:5,y:9,dir:'down'},{id:'ronnie',x:16,y:14,dir:'left'},{id:'f1',x:9,y:18,dir:'down',talkAs:'crew'});
 else if(ph()===1)NP.push({id:'joe',x:9,y:12,dir:'right'},{id:'hennessey',x:3,y:9,dir:'up'});
 else if(ph()===2)NP.push({id:'hennessey',x:9,y:8,dir:'down'},{id:'f1',x:17,y:22,dir:'up',talkAs:'crew'});
 else NP.push({id:'joe',x:9,y:17,dir:'right'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE CONTROL HOUSE (14 x 9) ----
// Big windows on the back wall look down on the chamber (full or drained, as the lock is now), the console under them.
function buildControl(){const N=isNight(),D=drained(),M=room('control','CONTROL HOUSE',14,9,'v',{warm:'#e8f0e0',alpha:.68});M.drained=D;
 put(M,'cwindows',1,0,12,3,{walk:1});lookAll(M,row(1,2,12),D?TEXT.windowEmpty:TEXT.windowFull);
 put(M,'console',2,3,6,1);lookAll(M,row(2,3,6),TEXT.console);put(M,'monitors',9,3,2,1);lookAll(M,['9,3','10,3'],TEXT.monitors);
 put(M,'radio',11,3);M.O['11,3']=look(TEXT.radio);put(M,'logdesk',1,5,2,1);lookAll(M,['1,5','2,5'],TEXT.logbook);
 put(M,'coffee',12,5);M.O['12,5']=look(TEXT.coffee);put(M,'rchart',12,6,1,1);M.O['12,6']=look(TEXT.chart);put(M,'chair',5,4,1,1,{walk:0});M.O['5,4']=look('The lockmaster\'s chair. It squeaks.');
 door(M,6,8,'lock',3,8,'down');
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'ronnie',x:9,y:5,dir:'up'}]:[{id:'hennessey',x:3,y:4,dir:'up'}]);return M}

// ---- THE TOWBOAT, its main deck (24 x 12) ----
// The house's side along the top with the galley door (8, 2) and the stairs up to the pilothouse (17, 2); the steel deck
// rows 3-8, bitts, a winch and coiled line; the rail (row 9) with the gangway up to the lock at (12, 9); the push knees
// at the bow (left); the river below.
function buildTowboat(){const N=isNight(),M=blank('towboat','THE TOWBOAT',24,12,'b');M.alpha=.88;M.warm='#ffe0b0';
 block(M,0,0,24,3);put(M,'boatside',0,0,24,3,{walk:1});
 door(M,8,2,'galley',5,6,'up');M.O['7,2']=look(TEXT.galleyDoor);door(M,17,2,'pilothouse',6,5,'up');M.O['18,2']=look(TEXT.pilotStairs);
 lookAll(M,['3,2','12,2','14,2','21,2'],TEXT.porthole);
 block(M,0,3,2,7);put(M,'knees',0,3,2,7,{walk:1});lookAll(M,col(2,3,7),TEXT.knees);block(M,23,3,1,7);
 put(M,'bitt',3,4);M.O['3,4']=look(TEXT.bitt);put(M,'bitt',3,8);M.O['3,8']=look(TEXT.bitt);put(M,'bitt',21,4);M.O['21,4']=look(TEXT.bitt);put(M,'bitt',21,8);M.O['21,8']=look(TEXT.bitt);
 put(M,'winch',6,6);M.O['6,6']=look(TEXT.winch);put(M,'coil',14,7);M.O['14,7']=look(TEXT.coil);put(M,'coil',19,6);M.O['19,6']=look(TEXT.coil);
 lay(M,0,9,24,1,'b');block(M,0,9,24,1);water(M,0,10,24,2,'r','high','right');put(M,'deckrail',0,9,24,1,{walk:1});lookAll(M,row(1,9,22).filter(k=>k!=='12,9'),TEXT.deckrail);
 lay(M,12,9,1,1,'h');door(M,12,9,'lock',21,24,'up');
 put(M,'decklight',9,2,1,1,{walk:1,on:N});put(M,'decklight',16,2,1,1,{walk:1,on:N});
 M.npcs=folkOf(ph()===0?[{id:'wes',x:15,y:5,dir:'down'}]:ph()===2?[{id:'wes',x:5,y:5,dir:'right'}]:[]);
 return M}
function buildGalley(){const M=room('galley','GALLEY',12,8,'n',{warm:'#ffe0a8',alpha:.7});
 put(M,'gstove',1,3);M.O['1,3']=look(TEXT.stove);put(M,'gsink',2,3);M.O['2,3']=look(TEXT.vsink);put(M,'gfridge',10,3);M.O['10,3']=look(TEXT.vfridge);
 put(M,'gtable',4,4,3,1);lookAll(M,row(4,4,3),TEXT.gtable);put(M,'crewlist',7,0,1,3,{walk:1});M.O['7,2']=look(TEXT.crew);put(M,'gtv',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.gtv);
 put(M,'portholes',2,0,4,3,{walk:1});lookAll(M,row(2,2,4),TEXT.porthole);
 door(M,5,7,'towboat',8,3,'down');
 M.npcs=folkOf(ph()===2?[{id:'brandt',x:8,y:5,dir:'left'}]:ph()===1?[{id:'wes',x:3,y:5,dir:'right'}]:[]);return M}
function buildPilot(){const N=isNight(),M=room('pilothouse','PILOTHOUSE',12,7,'w',{warm:'#e0f0e8',alpha:.86});
 put(M,'pwindows',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.swindow);
 put(M,'sticks',4,3,4,1);lookAll(M,row(4,3,4),TEXT.sticks);put(M,'radar',8,3);M.O['8,3']=look(TEXT.radar);put(M,'searchctl',3,3);M.O['3,3']=look(TEXT.searchlight);
 put(M,'pchair',6,4,1,1);M.O['6,4']=look(TEXT.chair);put(M,'charts',10,4);M.O['10,4']=look(TEXT.charts);
 door(M,6,6,'towboat',17,3,'down');
 M.npcs=folkOf(ph()===0?[{id:'brandt',x:2,y:4,dir:'right'}]:[]);return M}

// ---- THE GRAIN TERMINAL and its dock, by day only (36 x 22) ----
// The bins (x 2-17) and the headhouse (x 18-22) along the top, the office shed (x 25-30); the gravel yard with the
// truck scale; the conveyor gallery out over the dock to the spout; the dock (rows 14-15) and a barge filling below.
function buildGrain(){const M=blank('grain','GRAIN TERMINAL',36,22,'e','day');M.alpha=.88;
 block(M,0,0,36,10);put(M,'skyline',0,0,36,3,{walk:1});
 put(M,'bins',1,0,17,10,{walk:1});lookAll(M,row(1,9,17),TEXT.bins);
 put(M,'headhouse',18,0,5,10,{walk:1});open(M,20,9);bounceDir(M,['20,9'],TEXT.headhouse,'down');lookAll(M,['18,9','22,9'],TEXT.headhouse);
 put(M,'gofice',25,5,6,5,{walk:1});open(M,27,9);bounceDir(M,['27,9'],TEXT.office,'down');lookAll(M,['26,9','29,9'],TEXT.office);
 lay(M,23,3,2,7,'e');block(M,23,3,2,7);put(M,'bluffend',31,0,5,10,{walk:1});
 lay(M,0,14,36,2,',');lay(M,3,10,8,3,',');
 put(M,'scale',4,11,6,2,{walk:1});lookAll(M,row(4,11,6),TEXT.scale);
 put(M,'gtruck',13,11,4,1);lookAll(M,row(13,11,4),TEXT.truck);
 put(M,'conveyor',20,3,10,12,{walk:1});lookAll(M,['26,12','27,12','28,13'],TEXT.conveyor);
 lay(M,0,16,36,1,',');block(M,0,16,36,1);put(M,'dock',0,14,36,3,{walk:1});lookAll(M,row(0,15,36),TEXT.dockedge);
 water(M,0,17,36,5,'r','high','right');put(M,'barges',6,18,26,2,{walk:1});lookAll(M,['29,15','30,15'],TEXT.spout);lookAll(M,row(8,15,6),TEXT.barge);
 M.warps['35,10']=M.warps['35,11']=M.warps['35,12']=M.warps['35,13']=()=>goTo('main',1,10,'right');
 bounceDir(M,['0,10','0,11','0,12','0,13'],TEXT.upriver,'right');
 M.npcs=folkOf(ph()===0?[{id:'gus',x:24,y:11,dir:'down'},{id:'f2',x:7,y:12,dir:'up',talkAs:'worker'}]:[{id:'gus',x:28,y:14,dir:'left'},{id:'f2',x:18,y:12,dir:'down',talkAs:'worker'}]);
 return M}

const MAPS={main:buildMain,bar:buildBar,varga:buildVarga,lock:buildLock,control:buildControl,towboat:buildTowboat,galley:buildGalley,pilothouse:buildPilot,grain:buildGrain};

// ================= THE LOCK'S TWO VERSIONS (the shift store, spec 026) =================
// Not a reality shift: the lock fills and drains as locks do. Declared here so a save keeps which version is showing and
// the never-stranded check walks both. The doors are the same in both, so these are all ordinary links. Hub: Main Street,
// where the car is (part A's next goal).
const SHIFTS={states:{lock:['a','b']},hub:'main',goals:['main'],exits:{},
 links:[['main','varga'],['main','bar'],['main','grain'],['main','lock'],['lock','control'],['lock','towboat'],['towboat','galley'],['towboat','pilothouse']]};

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph();
 if(p===0)return[{label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'lock',9,14,'up')}];
 if(p===1)return[{label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',39,10,'up')}];
 if(p===2)return[{label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'lock',9,20,'up')}];
 return[]}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setLock();await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing at the boat ramp's picnic shelter) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.HWA.ramp});
 G.flags.ph=0;setLock();G.mode='world';goMap('main',39,10,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'high-water',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.HWA&&window.HWA.ramp},
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,
 portraits:name=>window.HWA.portraits[name]||null,items:{},next:caseNext,loot:['painkillers','bandage','energy','coffee','cigarettes'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit.']]},
  stories:[{name:'Debris in the lock',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Debris. Good.']]},{name:'A reopened report',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','Paperwork. Good.']]}],weak:{name:'Swamp gas off the river',pass:[]}}});
})();
