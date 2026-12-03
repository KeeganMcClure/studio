// Black Lantern · cases/phase-four.js
// CASE: Phase Four (FILE 11), Brightwater Meadows, a new subdivision on old ranch land outside Boise, Idaho, in late
// August under wildfire smoke (spec 032). Season 2, regular slot R5. A quiet case: the agents come as buyers touring the
// model home.
// Part A (Dec 3, 2026): the card, every map (Brightwater's streets with Phases 1 to 3, the entrance sign, the retention
// pond and the mailbox kiosk; the model home and its sales office in the garage, by day; the Okafor house and Ada's room;
// three neighbors' houses, the Castillos' kitchen, the Lindgrens' garage and the Dobbses' living room; Phase 4's dirt
// cul-de-sac with its framed houses and construction trailer; the house on Phase 4, by night, reached only through Ada's
// closet; and the county records office, by day), the townsfolk on the map and in the dialog box, Big Hat's own briefing
// place, and stand-in scripts so every map walks and every door and turn of the day goes where it should.
// The wrong doors (spec 026) work with stand-in triggers: from day 1 each neighbor's odd door (the Okafors' pantry, the
// Castillos' pantry, the Lindgrens' door into the house, the Dobbses' hall closet) opens onto the next house round, and
// from night 1 Ada's closet opens onto the house on Phase 4. Going back through any of them returns you where you came in.
// No clues, fights or story yet: those are part B, written from the secret case file, which also sets the doors' real
// triggers. The finale area is part B too.
// Art is cases/phase-four-art.js (window.PFA), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. The model home, the sales office, Brightwater\'s streets and the Okafors. The car waits for evening.',
  'Night 1. The Okafor house after dark.',
  'Day 2. The paper trail: the county records office, the sales office, Phase 4 by daylight. The car waits for the last night.',
  'Night 2. Brightwater after dark. (The rest comes with the story.)'],
 phase:['DAY 1 · AFTERNOON','NIGHT 1','DAY 2','NIGHT 2'],
 // ---- the briefing (stand-in) ----
 open1:'THURSDAY · 9:40 PM · AIR QUALITY: UNHEALTHY',
 open2:'A text from an unlisted number: "RV LOT. EXIT 44. THE ONE WITH THE BALLOONS."',
 brief:['An RV dealership off the interstate, closed for the night. Balloons tied to every mirror. Inside the biggest motorhome on the lot, the seats are still in plastic.',
  ['BIG HAT','Agent {code}. Sit. Don\'t peel the plastic. They count.'],
  ['BIG HAT','Brightwater Meadows, Idaho. New houses. Folks openin\' doors and comin\' out the wrong ones.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'doors',label:'The doors',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the doors.'},
  {id:'ada',label:'Ada',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Ada Okafor.'},
  {id:'builder',label:'The builder',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the builder.'},
  {id:'phase4',label:'Phase 4',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Phase 4.'}],
 brief2:[['BIG HAT','You\'re buyers. Smile at the granite. Ask about the HOA.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'PHASE FOUR (stand-in). Walk Brightwater with A. The car on Meadowlark Way moves the day on. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car. A film of ash on the windshield already.',
 carOpt:{wait1:'Wait for evening at the Okafors\'',sleep:'Call it a night',wait2:'Wait for the last night',county:'Drive to the county records office'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for evening at the Okafors\'?',wait1Close:'The model home and the sales office close for the night.',
 wait1:['The sun goes down red behind the smoke. Every porch light in Brightwater comes on at once.','The Okafors set two extra places for dinner.'],
 sleepQ:'Call it a night?',sleepClose:'The Okafors\' night is over.',
 sleep:['You sleep at a motel by the interstate. The air conditioner smells like a campfire.','Morning comes up orange. Ash on the car again.'],
 wait2Q:'Wait for the last night?',wait2Close:'The county records office and the builder\'s sales office close, and won\'t open again by day.',
 wait2:['The sprinklers come on all over Brightwater at dusk, all at the same moment.','On Phase 4, one house is lit.'],
 night2:'Stand-in: the last night comes with the story.',
 countyGo:'You drive into town, to the county building.',
 highway:'The road out to the interstate. Not yet.',
 // ---- Brightwater's streets ----
 house:'A two-story house. Beige, or grey. Like the one next door.',
 houseShut:'Nobody answers. A doorbell camera watches you with its little red light.',
 houseNight:'Nobody answers. The porch light hums.',
 garage:'A garage door. Shut.',
 okaforHouse:'The Okafor house. Moving boxes flattened by the recycling bin.',
 castilloHouse:'The Castillo house. Wind chimes that aren\'t moving.',
 lindgrenHouse:'The Lindgren house. The garage door\'s up, and a radio\'s playing in there.',
 dobbsHouse:'The Dobbs house. A wreath on the door, and it isn\'t a holiday.',
 model:'THE ASPEN · MODEL HOME. Flags on poles snapping in the hot wind.',
 modelShut:'MODEL HOME. Closed. Hours 10 to 6, the sign says.',
 sales:'SALES OFFICE. The garage of the model home, with a glass door where the garage door should be.',
 salesShut:'The sales office. Dark. A cookie plate on the desk, covered in plastic wrap.',
 modelSign:'A sales sign on the lawn: MERIDALE HOMES · NOW SELLING PHASE 4. Somebody tied a yellow ribbon to the post.',
 entry:'BRIGHTWATER MEADOWS. Letters on a fake stone wall, and a fountain that runs whether anybody\'s looking or not.',
 pond:'The retention pond. Green water, a fountain in the middle, a sign: NO SWIMMING · NO FISHING.',
 kiosk:'The mailbox kiosk. Forty little doors, all the same.',
 p4sign:'A billboard: PHASE 4 · COMING SOON · FROM THE LOW 400s.',
 streetSign:'A street sign: MEADOWLARK WAY and LARKSPUR LANE.',
 tree:'A young tree tied to two stakes. It isn\'t sure about this.',
 lamp:'A street light. The bulb\'s orange in the smoke.',
 bench:'A bench with a plaque: DONATED BY THE BRIGHTWATER HOA.',
 berm:'A berm of dry grass, and past it, the hills. Brown all the way to the smoke.',
 chalk:'Chalk on the driveway. A hopscotch, a sun, a house with too many windows. And a mark in yellow chalk you don\'t know.',
 drive:'A car in the driveway. A sunshade in the windshield.',
 dirtRoad:'The road goes on east from here as dirt.',
 // ---- the Okafor house and Ada's room ----
 pantry:'The pantry door.',
 stairs:'Stairs up.',
 okBoxes:'Moving boxes. KITCHEN, BOOKS, ADA\'S THINGS.',
 okTable:'The dining table. A stack of mortgage papers under a fruit bowl.',
 okSofa:'A new sofa, still smelling of the store.',
 okTV:'The TV. A wildfire map on the news, red creeping in from the west.',
 okWindow:'A window on the backyard. A fence, dirt, and one young tree.',
 okStove:'The stove. Something in a pot, keeping warm.',
 okSink:'The sink.',
 okFridge:'The fridge. A school calendar, a dentist\'s card, a drawing of a house.',
 adaBed:'Ada\'s bed. A stuffed horse sitting on the pillow, facing the closet.',
 adaDesk:'A little desk covered in drawings. Houses, mostly. Lots of windows.',
 adaWindow:'Ada\'s window. Smoke, and the dirt where Phase 4 begins.',
 closet:'Ada\'s closet. Clothes, a sleeping bag, shoes in a row.',
 closetNight:'Ada\'s closet. The bifold door\'s open a crack, and there\'s light under it.',
 dollhouse:'A dollhouse. Two stories, a garage, beige. Every light in it is painted on.',
 adaPoster:'A poster of horses.',
 // ---- the neighbors ----
 cKitchen:'The Castillos\' kitchen. Everything matches.',
 cTable:'The kitchen table. A pie on a cooling rack.',
 cFridge:'The fridge. A HOA newsletter under a magnet.',
 cWindow:'A window over the sink. The house next door, close enough to touch.',
 gCar:'Gary Lindgren\'s car. Waxed.',
 gBench:'A workbench. Every tool on its outline on the pegboard.',
 gPeg:'A pegboard, every tool hung on its painted outline. One outline is empty.',
 gFridge:'A garage fridge. Beer and bait.',
 gMower:'A lawn mower, cleaner than most kitchens.',
 gDoorIn:'The door into the house. Two steps up.',
 dSofa:'A sofa with throw pillows nobody\'s allowed to throw.',
 dChair:'An armchair. A cat-hair roller on the arm.',
 dSigns:'Signs on the wall: GATHER. HOME. BLESSED. Another: WELCOME, NEIGHBOR.',
 dCloset:'The hall closet.',
 dTV:'The TV, muted. A home show.',
 // ---- the model home and the sales office ----
 mSofa:'A sectional nobody has ever sat on. A throw blanket folded into a triangle.',
 mIsland:'The kitchen island. A bowl of plastic lemons.',
 mStairs:'The staircase. A velvet rope across it: MODEL · PLEASE DON\'T GO UP.',
 mArt:'A framed print: LIVE · LOVE · BRIGHTWATER.',
 mDoor:'The door to the garage.',
 mWindow:'A big window, the blinds tilted just so.',
 sDesk:'The sales desk. A bowl of mints and a nameplate.',
 sPlat:'The plat map. Phases 1 to 3 colored in, Phase 4 in pencil. Little SOLD stickers on most of the lots.',
 sSamples:'A board of finish samples: GREIGE, MUSHROOM, OYSTER, OATMEAL.',
 sCookies:'Free cookies, and coffee in a pump thermos.',
 sModel:'A scale model of Brightwater under plexiglass. Tiny trees, tiny cars.',
 sRack:'A rack of brochures: THE ASPEN, THE BIRCH, THE CEDAR, THE DOGWOOD.',
 sDoor:'The door into the model home.',
 // ---- Phase 4 ----
 frame:'A house in bare framing. You can see straight through it.',
 frameNight:'A house in bare framing, black against the smoke.',
 wrap:'A house in white wrap. Window holes, no windows.',
 slab:'A slab. Pipes sticking up where a kitchen will be.',
 lot:'A lot of bare dirt. Survey flags, and a stake sign: SOLD.',
 p4house:'A house. Finished. Lawn, porch, curtains, and every light on.',
 p4door:'The front door is locked. Through the glass, a hall, and dinner on a table.',
 trailer:'The construction trailer. HARD HATS REQUIRED.',
 trailerShut:'The construction trailer. A padlock on the door.',
 trailerDay:'Locked. The site manager\'s in and out. Mostly out.',
 john:'A portable toilet. No.',
 lumberT:'A stack of lumber, banded, waiting.',
 sawT:'A sawhorse with a sign: NO TRESPASSING · SITE UNDER VIDEO.',
 fence:'Orange safety fence, sagging between its posts.',
 dumpsterT:'A dumpster full of offcuts and drywall scraps.',
 flags:'Survey flags in a row, marking where somebody\'s lot will be.',
 roadSign:'A brand new street sign on a dirt street: SAGE HEN COURT.',
 hillsT:'The hills. Brown and dry, smoke lying in the low places.',
 back:'The dirt road back to the finished streets.',
 // ---- the house on Phase 4 ----
 hTable:'A dinner table, set. Five places. Steam off the dishes.',
 hChair:'A chair pulled out, waiting.',
 hStove:'The stove. Everything on it is ready.',
 hSink:'The sink. Clean.',
 hFridge:'The fridge. Nothing on it at all.',
 hPhotos:'Frames on the wall. The photos in them are too pale to make out.',
 hWindow:'A window. Outside, only the dark and the bare frames.',
 hCloset:'The closet door you came in by.',
 hFront:'The front door. It won\'t open.',
 hLamp:'A lamp. The light is very bright and very yellow-white.',
 // ---- the county records office ----
 rCounter:'The counter. A bell, a sign-in sheet, a pen on a bead chain.',
 rFiles:'Flat files of plat maps, wide drawers that squeal.',
 rBooks:'Plat books on the shelves, going back to the 1890s.',
 rFiche:'A microfiche reader. It hums like it\'s thinking about it.',
 rTerm:'A public terminal. LAND RECORDS SEARCH, in green letters.',
 rBench:'A bench. A woman asleep at the end of it.',
 rFlag:'A state flag and a county seal on the wall.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  ada:[['ADA','I\'m Ada. I\'m nine.'],['ADA','Stand-in line.']],
  rachel:[['RACHEL','Rachel Okafor. You\'re the ones from the... sorry, who are you again?'],['RACHEL','Stand-in line.']],
  emeka:[['EMEKA','Emeka Okafor.'],'He doesn\'t offer his hand.',['EMEKA','Stand-in line.']],
  courtney:[['COURTNEY','Hiiii! Welcome to Brightwater! I\'m Courtney!'],'Her smile goes on a little longer than smiles do.',['COURTNEY','Stand-in line.']],
  wade:[['WADE','Wade Hollis. Site manager. You can\'t be out here.'],['WADE','Stand-in line.']],
  gary:[['GARY','Gary Lindgren. You\'re new. Everybody\'s new.'],['GARY','Stand-in line.']],
  marisol:[['MARISOL','Marisol Castillo. Come in, come in. Shoes off.'],['MARISOL','Stand-in line.']],
  patty:[['PATTY','Patty Dobbs! HOA social committee. And this is Pumpkin.'],'A very small dog looks up at you from her tote bag.',['PATTY','Stand-in line.']],
  lorraine:[['LORRAINE','Lorraine Pike. County Recorder\'s office. Sign in.'],'She takes a pencil out of her bun. There are at least a dozen more in there.',['LORRAINE','Stand-in line.']],
  mason:[['MASON','I\'m Mason. I\'m not allowed past the cones.'],['MASON','Stand-in line.']],
  neighbor:'A neighbor waves, and keeps waving after you\'ve passed.',
  jogger:'A jogger in a mask goes by without slowing down.',
  buyer:'A couple touring the model. "Do you think it comes with the lemons?"',
  worker:'A framer in a hard hat. "Site\'s closed to the public, friend."',
  patron:'A man with a roll of maps under his arm. He doesn\'t look up.'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 032, The card).
const caseCard={file:11,title:'PHASE FOUR',town:'BRIGHTWATER',place:'NEW HOMES · BRIGHTWATER MEADOWS, ID',
 hook:['The doors open onto the wrong houses.','Ada\'s opens onto a street not built yet.'],pin:'#ff8a3d'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (afternoon), 1 night 1 (at the Okafors'), 2 day 2 (the paper trail), 3 night 2 (spec 032, Day and
// night). Each turn waits for Go on / Not yet naming what closes; part A's stand-in is the rental car on Meadowlark Way.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// Ada's closet's stand-in trigger (part B sets the real ones): from night 1, at night it opens onto the house on Phase 4
// (map state 'b'); by day it's a closet. Set only on a turn of the day, while her room is off screen (spec 026).
const setDoors=()=>StudioShift.set(shiftS(),'adaroom',isNight()?'b':'a');
const closetOpen=()=>mapState('adaroom')==='b';

// ================= MAPS =================
// Every map is drawn by cases/phase-four-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' fresh sod, 'a' asphalt, ',' concrete (sidewalks, driveways, curbs),
// 'd' graded dirt, 'r' a packed dirt road, 'h' the dry hillside, 'p' the retention pond (always blocked); inside: 'n'
// linoleum, 'c' carpet, 'w' wood floor, 'v' tile, 'q' a garage's concrete.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.PFA,creep:'midLate'}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folkOf=list=>list.map(n=>Object.assign(n,{talk:()=>play(TEXT.folk[n.talkAs||n.id])}));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
// a house's own front door: coming in the ordinary way forgets any wrong-door way back into it, so its odd door leads on
const frontDoor=(M,x,y,to,tx,ty,dir='up')=>{open(M,x,y);M.warps[x+','+y]=()=>{delete shiftS().back[to];return goTo(to,tx,ty,dir)}};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0)}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
// the shift exits (spec 026): the doors whose way can change
const shiftExits=(M,name,keys)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{if(keys&&!keys.includes(k))return;const[x,y]=k.split(',').map(Number);open(M,x,y);M.warps[k]=f});
const trees=(M,list)=>list.forEach(([x,y],i)=>{put(M,'stree',x,y,1,1,{v:(x+y)%3,dry:i%4===3});M.O[x+','+y]=look(TEXT.tree)});

// ---- a tract house on Brightwater's streets (spec 034 kit 23: four floor plans) ----
// x, y: the piece's top left, 7 tiles wide and 7 tall, so its door is on row y + 6. Plans 1 and 3 have the garage on the
// left (door x + 4, garage x to x + 2), plans 0 and 2 on the right (door x + 2, garage x + 4 to x + 6).
function house(M,x,y,plan,o={}){const w=o.w||7,gl=plan===1||plan===3,dx=x+(gl?4:2),g0=x+(gl?0:4),dy=y+6;
 put(M,'house',x,y,w,7,Object.assign({walk:1,plan,door:dx-x,g0:g0-x},o));
 lookAll(M,row(x,dy,w),o.look||TEXT.house);lookAll(M,row(g0,dy,3),TEXT.garage);
 // the driveway under the garage and a path from the door down to the sidewalk
 lay(M,g0,dy+1,3,2,',');lay(M,dx,dy+1,1,2,',');
 if(!o.own){open(M,dx,dy);bounceDir(M,[dx+','+dy],isNight()?TEXT.houseNight:TEXT.houseShut,'down')}
 return{dx,dy,g0}}

// ---- BRIGHTWATER'S STREETS: Phases 1 to 3 (52 x 40) ----
// Rows 0-2 the smoky sky and the dry hills; the north row of houses (rows 2-8, doors on row 8) on Larkspur Lane, its
// yards and driveways (rows 9-10), the sidewalk (11), the lane (12-14) ending east in a cul-de-sac, the far sidewalk
// (15); the south row of houses (rows 16-22, doors on row 22), the model home first, its sales office in the garage; a
// connector street at x 9-11; their yards (23-24), the sidewalk (25), Meadowlark Way (26-28) across the whole map, the
// sidewalk (29); the common (rows 30-35): the entrance sign, the retention pond, the mailbox kiosk; the berm (36-39).
// West: the road out to the interstate. East: Meadowlark Way goes on as dirt to Phase 4.
function buildStreets(){const N=isNight(),M=blank('streets','BRIGHTWATER MEADOWS',52,40,'g');M.alpha=.9;M.warm='#ffd0a0';
 block(M,0,0,52,9);block(M,0,16,52,7);block(M,0,36,52,4);lay(M,0,36,52,4,'h');block(M,0,36,52,4);
 lay(M,0,11,48,1,',');lay(M,1,12,46,3,'a');lay(M,0,15,44,1,',');
 lay(M,9,15,3,11,'a');lay(M,0,25,52,1,',');lay(M,0,26,48,3,'a');lay(M,48,26,4,3,'r');lay(M,0,29,48,1,',');
 // the cul-de-sac at the east end of Larkspur Lane (the art rounds it)
 lay(M,44,10,7,7,'a');put(M,'bulb',44,10,7,7,{walk:1});
 put(M,'skyline',0,0,52,3,{walk:1});
 // the north row: the Castillos, a house, the Okafors, a house, the Lindgrens
 const C=house(M,1,2,1,{col:0,own:1,look:TEXT.castilloHouse});frontDoor(M,C.dx,C.dy,'castillo',6,6,'up');
 house(M,9,2,0,{col:1});
 const O=house(M,17,2,2,{col:0,own:1,look:TEXT.okaforHouse,chalk:1});frontDoor(M,O.dx,O.dy,'okafor',9,8,'up');
 house(M,25,2,3,{col:1});
 const L=house(M,33,2,0,{col:2,own:1,look:TEXT.lindgrenHouse,garageUp:1});open(M,L.dx,L.dy);bounceDir(M,[L.dx+','+L.dy],TEXT.houseShut,'down');
 for(const x of[L.g0,L.g0+1,L.g0+2])frontDoor(M,x,L.dy,'lindgren',x-L.g0+5,7,'up');
 // the south row: the model home and its sales office, the Dobbses, three houses
 put(M,'model',1,16,8,7,{walk:1,door:5});lookAll(M,row(1,22,8),TEXT.model);
 if(N){open(M,6,22);open(M,2,22);open(M,3,22);bounceDir(M,['6,22'],TEXT.modelShut,'down');bounceDir(M,['2,22','3,22'],TEXT.salesShut,'down')}
 else{door(M,6,22,'model',9,8,'up');door(M,2,22,'sales',6,7,'up');door(M,3,22,'sales',7,7,'up')}
 M.O['1,22']=M.O['4,22']=look(TEXT.sales);lay(M,1,23,3,2,',');lay(M,6,23,1,2,',');
 put(M,'modelsign',8,24);M.O['8,24']=look(TEXT.modelSign);put(M,'flagpole',4,23);put(M,'flagpole',7,23);
 const D=house(M,12,16,3,{col:1,own:1,look:TEXT.dobbsHouse});frontDoor(M,D.dx,D.dy,'dobbs',7,6,'up');
 house(M,20,16,1,{col:0});house(M,28,16,2,{col:1});house(M,36,16,0,{col:0});
 // cars in a few driveways, the creep's chalk on the Okafors' driveway
 put(M,'carF',25,9,2,1,{tint:'#5a6a7a'});lookAll(M,row(25,9,2),TEXT.drive);put(M,'carF',13,23,2,1,{tint:'#8a3a2e'});lookAll(M,row(13,23,2),TEXT.drive);put(M,'carF',33,23,2,1,{tint:'#d8d4c8'});lookAll(M,row(33,23,2),TEXT.drive);
 lookAll(M,row(O.g0,9,3).concat(row(O.g0,10,3)),TEXT.chalk);
 // young trees on stakes in the yards and along the common
 trees(M,[[7,9],[9,10],[17,10],[30,9],[33,10],[42,9],[19,24],[23,23],[27,24],[31,23],[39,24],[44,23],[20,31],[25,33],[30,31],[35,33],[13,33],[42,33]]);
 // street lights at the gaps between houses, a street sign at the corner
 for(const[x,y]of[[8,11],[24,11],[40,11],[19,25],[35,25],[44,25],[16,29],[32,29]]){put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)}
 put(M,'streetsign',12,25);M.O['12,25']=look(TEXT.streetSign);
 // the rental car on Meadowlark Way: it moves the day on (part A's stand-in for the story's turns)
 put(M,'car',14,28,3,1,{tint:'#8a9aa8'});[14,15,16].forEach(x=>M.O[x+',28']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the common: the entrance sign, the pond, the kiosk, a bench, the Phase 4 billboard; the berm
 put(M,'entry',1,30,7,2);lookAll(M,row(1,30,7),TEXT.entry);
 lay(M,1,32,11,4,'p');block(M,1,32,11,4);put(M,'pond',1,32,11,4,{walk:1});lookAll(M,row(1,32,11).concat(row(12,33,1)),TEXT.pond);
 put(M,'kiosk',17,30,2,1);lookAll(M,['17,30','18,30'],TEXT.kiosk);put(M,'bench',22,30,2,1);lookAll(M,['22,30','23,30'],TEXT.bench);
 put(M,'p4sign',44,30,6,2);lookAll(M,row(44,30,6),TEXT.p4sign);
 lookAll(M,row(0,36,52),TEXT.berm);M.O['47,27']=look(TEXT.dirtRoad);
 // west: the interstate (not yet); east: on to Phase 4
 bounceDir(M,['0,26','0,27','0,28'],TEXT.highway,'right');
 M.warps['51,26']=M.warps['51,27']=M.warps['51,28']=()=>goTo('phase4',1,14,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'ada',x:O.g0+1,y:10,dir:'down'},{id:'patty',x:19,y:30,dir:'left'},{id:'mason',x:30,y:24,dir:'down'},{id:'f1',x:40,y:13,dir:'left',talkAs:'jogger'},{id:'f2',x:5,y:25,dir:'right',talkAs:'neighbor'});
 else if(ph()===2)NP.push({id:'emeka',x:O.dx,y:10,dir:'down'},{id:'patty',x:21,y:29,dir:'down'},{id:'mason',x:26,y:24,dir:'left'},{id:'f2',x:12,y:13,dir:'down',talkAs:'neighbor'});
 else NP.push({id:'gary',x:L.g0+2,y:10,dir:'down'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- THE OKAFOR HOUSE, downstairs (18 x 10) ----
// The kitchen on the left with the pantry door in the back wall (4, 2), the dining table, moving boxes, the living room
// on the right with the TV and the stairs up (15-16, 2), the front door (9, 9).
function buildOkafor(){const N=isNight(),M=room('okafor','THE OKAFOR HOUSE',18,10,'w',{alpha:.7,warm:'#ffe0b0'});
 put(M,'kstove',1,3);M.O['1,3']=look(TEXT.okStove);put(M,'ksink',2,3);M.O['2,3']=look(TEXT.okSink);put(M,'kfridge',6,3);M.O['6,3']=look(TEXT.okFridge);
 put(M,'pantry',4,0,1,3,{walk:1});shiftExits(M,'okafor');M.O['3,2']=look(TEXT.pantry);
 put(M,'okwin',8,0,3,3,{walk:1});lookAll(M,row(8,2,3),TEXT.okWindow);
 put(M,'table',4,5,2,1);lookAll(M,['4,5','5,5'],TEXT.okTable);
 put(M,'boxes',8,3,1,1,{v:2});put(M,'boxes',9,3,1,1,{v:1});put(M,'boxes',1,7,1,1,{v:0});lookAll(M,['8,3','9,3','1,7'],TEXT.okBoxes);
 put(M,'tvwall',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.okTV);put(M,'sofa',12,6,3,1);lookAll(M,row(12,6,3),TEXT.okSofa);put(M,'rug',11,4,5,2,{walk:1});
 put(M,'stairsup',15,0,2,3,{walk:1});door(M,15,2,'adaroom',6,6,'up');door(M,16,2,'adaroom',6,6,'up');M.O['14,2']=look(TEXT.stairs);
 door(M,9,9,'streets',19,9,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'rachel',x:3,y:4,dir:'down'});
 else if(ph()===1)NP.push({id:'rachel',x:6,y:5,dir:'left'},{id:'emeka',x:13,y:5,dir:'down'});
 else if(ph()===2)NP.push({id:'rachel',x:3,y:4,dir:'down'});
 else NP.push({id:'rachel',x:13,y:5,dir:'down'},{id:'emeka',x:7,y:7,dir:'up'});
 M.npcs=folkOf(NP);return M}
// ---- ADA'S ROOM, upstairs (12 x 8) ----
// Her bed, a desk of drawings, a dollhouse, the window, the closet's bifold door in the back wall (5-6, 2), the stairs
// down (6, 7). At night (state 'b') the closet is a wrong door onto the house on Phase 4.
function buildAdaRoom(){const M=room('adaroom','ADA\'S ROOM',12,8,'c',{alpha:.66,warm:'#ffe0b0'});
 const B=closetOpen();
 put(M,'bed',1,3,2,2);lookAll(M,['1,3','2,3','1,4','2,4'],TEXT.adaBed);put(M,'adadesk',9,3,2,1);lookAll(M,['9,3','10,3'],TEXT.adaDesk);
 put(M,'dollhouse',9,6);M.O['9,6']=look(TEXT.dollhouse);
 put(M,'adawin',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.adaWindow);put(M,'poster',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.adaPoster);
 put(M,'closet',5,0,2,3,{walk:1,ajar:B});if(B)shiftExits(M,'adaroom');else lookAll(M,['5,2','6,2'],TEXT.closet);M.O['4,2']=M.O['7,2']=look(B?TEXT.closetNight:TEXT.closet);
 door(M,6,7,'okafor',15,3,'down');
 M.npcs=folkOf(ph()===1||ph()===3?[{id:'ada',x:3,y:5,dir:'up'}]:ph()===2?[{id:'ada',x:9,y:4,dir:'up'}]:[]);
 return M}

// ---- THE NEIGHBORS ----
// The Castillos' kitchen (14 x 8): the pantry door (10, 2) is their odd door.
function buildCastillo(){const M=room('castillo','THE CASTILLO HOUSE',14,8,'v',{alpha:.72});
 put(M,'kstove',1,3);M.O['1,3']=look(TEXT.cKitchen);put(M,'ksink',2,3);M.O['2,3']=look(TEXT.cKitchen);put(M,'kfridge',12,3);M.O['12,3']=look(TEXT.cFridge);
 put(M,'cwin',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.cWindow);put(M,'pantry',10,0,1,3,{walk:1});shiftExits(M,'castillo');M.O['9,2']=look(TEXT.pantry);
 put(M,'table',5,4,2,1,{top:'#e8e0d0'});lookAll(M,['5,4','6,4'],TEXT.cTable);put(M,'chimes',7,0,2,3,{walk:1});
 door(M,6,7,'streets',5,9,'down');
 M.npcs=folkOf([{id:'marisol',x:isNight()?9:4,y:5,dir:isNight()?'left':'right'}]);return M}
// The Lindgrens' garage (14 x 9): Gary's car, his workbench and pegboard, the door into the house (11, 2) is the odd
// door; the garage door is the bottom wall (x 5-7) back to the street.
function buildLindgren(){const M=room('lindgren','THE LINDGREN GARAGE',14,9,'q',{alpha:.78,warm:'#f0f0d8'});
 put(M,'gcar',1,4,3,2);lookAll(M,['1,4','2,4','3,4','1,5','2,5','3,5'],TEXT.gCar);
 put(M,'pegboard',5,0,4,3,{walk:1});lookAll(M,row(5,2,4),TEXT.gPeg);put(M,'workbench',5,3,4,1);lookAll(M,row(5,3,4),TEXT.gBench);
 put(M,'gfridge',12,3);M.O['12,3']=look(TEXT.gFridge);put(M,'mower',12,6);M.O['12,6']=look(TEXT.gMower);
 put(M,'doorin',11,0,1,3,{walk:1});shiftExits(M,'lindgren');M.O['10,2']=look(TEXT.gDoorIn);
 for(const x of[5,6,7])door(M,x,8,'streets',x-5+37,9,'down');
 M.npcs=folkOf(isNight()?[]:[{id:'gary',x:8,y:5,dir:'left'}]);return M}
// The Dobbses' living room (14 x 8): the hall closet (3, 2) is their odd door.
function buildDobbs(){const M=room('dobbs','THE DOBBS HOUSE',14,8,'c',{alpha:.72});
 put(M,'hallcloset',3,0,1,3,{walk:1});shiftExits(M,'dobbs');M.O['2,2']=look(TEXT.dCloset);
 put(M,'dsigns',6,0,5,3,{walk:1});lookAll(M,row(6,2,5),TEXT.dSigns);put(M,'tvwall',11,0,2,3,{walk:1,small:1});lookAll(M,['11,2','12,2'],TEXT.dTV);
 put(M,'sofa',5,5,3,1);lookAll(M,row(5,5,3),TEXT.dSofa);put(M,'armchair',10,5);M.O['10,5']=look(TEXT.dChair);put(M,'rug',4,4,6,2,{walk:1});
 door(M,7,7,'streets',16,23,'down');
 M.npcs=folkOf(isNight()?[{id:'patty',x:9,y:5,dir:'left'}]:[]);return M}

// ---- THE MODEL HOME, staged (18 x 10), by day ----
function buildModel(){const M=room('model','THE ASPEN · MODEL',18,10,'w',{alpha:.7,light:'day'});
 put(M,'msofa',3,5,4,2);lookAll(M,row(3,5,4).concat(row(3,6,4)),TEXT.mSofa);put(M,'rug',2,4,6,4,{walk:1});
 put(M,'island',10,4,3,1);lookAll(M,row(10,4,3),TEXT.mIsland);put(M,'kstove',13,3);put(M,'ksink',14,3);put(M,'kfridge',16,3);lookAll(M,['13,3','14,3','16,3'],TEXT.mIsland);
 put(M,'mstairs',6,0,3,3,{walk:1});lookAll(M,row(6,2,3),TEXT.mStairs);put(M,'mart',3,0,2,3,{walk:1});lookAll(M,['3,2','4,2'],TEXT.mArt);
 put(M,'mwin',10,0,4,3,{walk:1});lookAll(M,row(10,2,4),TEXT.mWindow);
 put(M,'gdoor',1,0,1,3,{walk:1});door(M,1,2,'sales',12,3,'down');M.O['2,2']=look(TEXT.mDoor);
 door(M,9,9,'streets',6,23,'down');
 M.npcs=folkOf([{id:'f1',x:11,y:6,dir:'up',talkAs:'buyer'},{id:'f2',x:12,y:6,dir:'up',talkAs:'buyer'}]);return M}
// ---- THE SALES OFFICE, the model home's garage (14 x 9), by day ----
function buildSales(){const M=room('sales','SALES OFFICE',14,9,'n',{alpha:.72,light:'day'});
 put(M,'plat',2,0,6,3,{walk:1});lookAll(M,row(2,2,6),TEXT.sPlat);put(M,'samples',9,0,2,3,{walk:1});lookAll(M,['9,2','10,2'],TEXT.sSamples);
 put(M,'sdesk',4,4,3,1);lookAll(M,row(4,4,3),TEXT.sDesk);put(M,'cookies',11,5);M.O['11,5']=look(TEXT.sCookies);
 put(M,'smodel',1,6,3,1);lookAll(M,row(1,6,3),TEXT.sModel);put(M,'brochures',12,7);M.O['12,7']=look(TEXT.sRack);
 put(M,'gdoor',12,0,1,3,{walk:1});door(M,12,2,'model',1,3,'down');M.O['11,2']=look(TEXT.sDoor);
 for(const x of[6,7])door(M,x,8,'streets',x-4,23,'down');
 const NP=[{id:'courtney',x:5,y:3,dir:'down'}];if(ph()===0)NP.push({id:'emeka',x:5,y:6,dir:'up'});
 M.npcs=folkOf(NP);return M}

// ---- THE COUNTY RECORDS OFFICE (16 x 10), by day, in town ----
function buildRecords(){const M=room('records','COUNTY RECORDS',16,10,'v',{alpha:.78,light:'day'});
 put(M,'platbooks',1,0,6,3,{walk:1});lookAll(M,row(1,2,6),TEXT.rBooks);put(M,'seal',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.rFlag);
 put(M,'rcounter',4,5,7,1);lookAll(M,row(4,5,7),TEXT.rCounter);
 put(M,'flatfiles',1,4,2,2);lookAll(M,['1,4','2,4','1,5','2,5'],TEXT.rFiles);put(M,'fiche',12,3);M.O['12,3']=look(TEXT.rFiche);put(M,'terminal',14,3);M.O['14,3']=look(TEXT.rTerm);
 put(M,'rbench',11,8,3,1,{walk:0});lookAll(M,row(11,8,3),TEXT.rBench);
 door(M,7,9,'streets',15,29,'down');
 M.npcs=folkOf([{id:'lorraine',x:7,y:4,dir:'down'},{id:'f3',x:13,y:6,dir:'up',talkAs:'patron'}]);return M}

// ---- PHASE 4 (44 x 30) ----
// Rows 0-2 the sky and hills. The dirt road in from the west (rows 13-15) with new curbs (rows 12 and 16), ending in a
// dirt cul-de-sac (x 35-43, rows 10-18). North of it: a slab, two houses in framing, one in house wrap, and at the
// cul-de-sac's head the lot (x 35-42, rows 3-9) where, at night, the finished house stands with every light on. South:
// the construction trailer, a portable toilet, lumber, a dumpster, sawhorses, a slab and a frame; survey flags along the
// lot lines; orange safety fence and the dry hills (rows 27-29).
function buildPhase4(){const N=isNight(),M=blank('phase4','PHASE 4',44,30,'d');M.alpha=.94;M.warm='#ffd8a0';
 block(M,0,0,44,3);put(M,'skyline',0,0,44,3,{walk:1});lay(M,0,27,44,3,'h');block(M,0,27,44,3);
 lay(M,0,12,36,1,',');lay(M,0,16,36,1,',');lay(M,0,13,36,3,'r');lay(M,35,10,9,9,'r');put(M,'dirtbulb',35,10,9,9,{walk:1});
 // the north lots
 const lots=[[1,'slab'],[9,'frame'],[17,'wrap'],[25,'frame']];
 lots.forEach(([x,st],i)=>{put(M,'frame',x,st==='slab'?8:4,7,st==='slab'?3:7,{stage:st,seed:i});lookAll(M,row(x,10,7),TEXT[st==='frame'&&N?'frameNight':st])});
 // the lot at the cul-de-sac's head: bare by day; at night the finished house
 if(N){put(M,'p4house',35,3,8,7);lookAll(M,row(35,9,8).filter(k=>k!=='40,9'),TEXT.p4house);open(M,40,9);bounceDir(M,['40,9'],TEXT.p4door,'down');put(M,'glowpool',40,10,1,1,{walk:1})}
 else{put(M,'emptylot',35,4,8,6,{walk:1});block(M,35,4,8,5);lookAll(M,row(35,8,8),TEXT.lot)}
 // the south side: the trailer and the site
 put(M,'trailer',2,18,7,3);open(M,5,20);bounceDir(M,['5,20'],N?TEXT.trailerShut:TEXT.trailerDay,'down');lookAll(M,['3,20','4,20','6,20','7,20'],N?TEXT.trailerShut:TEXT.trailer);
 put(M,'john',10,19);M.O['10,19']=look(TEXT.john);
 put(M,'lumber',13,19,2,1,{v:0});put(M,'lumber',13,21,2,1,{v:1});lookAll(M,['13,19','14,19','13,21','14,21'],TEXT.lumberT);
 put(M,'dumpster',17,19,2,1);lookAll(M,['17,19','18,19'],TEXT.dumpsterT);
 put(M,'saw',21,17,1,1,{sign:1});M.O['21,17']=look(TEXT.sawT);put(M,'saw',3,23);M.O['3,23']=look(TEXT.sawT);
 put(M,'frame',26,18,7,3,{stage:'slab',seed:5});lookAll(M,row(26,20,7),TEXT.slab);
 put(M,'frame',34,20,7,7,{stage:'frame',seed:6});lookAll(M,row(34,26,7),N?TEXT.frameNight:TEXT.frame);
 put(M,'fence',0,26,34,1,{walk:1});lookAll(M,row(0,26,34),TEXT.fence);block(M,0,26,34,1);
 put(M,'flags',0,11,35,1,{walk:1,row:1});put(M,'flags',0,17,26,1,{walk:1,row:1});lookAll(M,['8,11','16,11','24,11','4,17','12,17'],TEXT.flags);
 put(M,'roadsign',34,12);M.O['34,12']=look(TEXT.roadSign);put(M,'roadsign',8,16,1,1,{walk:0});M.O['8,16']=look(TEXT.roadSign);
 lookAll(M,row(0,27,44),TEXT.hillsT);block(M,41,20,3,7);
 M.warps['0,13']=M.warps['0,14']=M.warps['0,15']=()=>goTo('streets',50,27,'left');M.O['1,13']=look(TEXT.back);
 M.npcs=folkOf(ph()===0?[{id:'wade',x:6,y:21,dir:'down'},{id:'f3',x:12,y:11,dir:'up',talkAs:'worker'}]:ph()===2?[{id:'wade',x:30,y:14,dir:'left'},{id:'f3',x:22,y:19,dir:'down',talkAs:'worker'},{id:'mason',x:2,y:12,dir:'right'}]:[]);
 return M}

// ---- THE HOUSE ON PHASE 4, inside (18 x 10), night only ----
// Reached only through Ada's closet; you arrive at its own closet door (14, 2), the way back. Its front door (9, 9) won't
// open. A dinner table set for five, every light on.
function buildP4House(){const M=room('p4house','THE HOUSE ON PHASE 4',18,10,'w',{alpha:.32,warm:'#fff4d0',light:'night',creep:'late'});
 put(M,'kstove',1,3);M.O['1,3']=look(TEXT.hStove);put(M,'ksink',2,3);M.O['2,3']=look(TEXT.hSink);put(M,'kfridge',4,3);M.O['4,3']=look(TEXT.hFridge);
 put(M,'dinner',6,5,5,1);lookAll(M,row(6,5,5),TEXT.hTable);put(M,'hchairs',6,4,5,1,{walk:1});put(M,'hchair',11,6);M.O['11,6']=look(TEXT.hChair);
 put(M,'photos',6,0,5,3,{walk:1});lookAll(M,row(6,2,5),TEXT.hPhotos);put(M,'hwin',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.hWindow);
 put(M,'hlamp',15,6);M.O['15,6']=look(TEXT.hLamp);put(M,'hlamp',1,7);M.O['1,7']=look(TEXT.hLamp);
 put(M,'hcloset',14,0,1,3,{walk:1,ajar:1});shiftExits(M,'p4house');M.O['13,2']=M.O['15,2']=look(TEXT.hCloset);
 open(M,9,9);bounceDir(M,['9,9'],TEXT.hFront,'up');
 return M}

const MAPS={streets:buildStreets,okafor:buildOkafor,adaroom:buildAdaRoom,castillo:buildCastillo,lindgren:buildLindgren,dobbs:buildDobbs,
 model:buildModel,sales:buildSales,records:buildRecords,phase4:buildPhase4,p4house:buildP4House};

// ================= THE WRONG DOORS (spec 026) =================
// From day 1, each neighbor's odd door opens onto the next house round: the Okafors' pantry onto the Castillos' pantry,
// theirs onto the Lindgrens' door into the house, that onto the Dobbses' hall closet, and that onto the Okafors' pantry.
// Each is marked back: if you came in through it, it returns you where you came in (two-way); come in by the front door
// and it leads on round. From night 1 (state 'b'), Ada's closet opens onto the house on Phase 4, whose closet door is the
// way back. Hub: the streets, where the car is (part A's next goal).
const SHIFTS={states:{adaroom:['a','b']},hub:'streets',goals:['streets'],
 links:[['streets','okafor'],['okafor','adaroom'],['streets','castillo'],['streets','lindgren'],['streets','dobbs'],
  ['streets','model'],['streets','sales'],['model','sales'],['streets','phase4'],['streets','records']],
 exits:{
  okafor:{'4,2':{back:true,to:'castillo',x:10,y:3,dir:'down',wrong:true}},
  castillo:{'10,2':{back:true,to:'lindgren',x:11,y:3,dir:'down',wrong:true}},
  lindgren:{'11,2':{back:true,to:'dobbs',x:3,y:3,dir:'down',wrong:true}},
  dobbs:{'3,2':{back:true,to:'okafor',x:4,y:3,dir:'down',wrong:true}},
  adaroom:{'5,2':{to:'adaroom',x:5,y:3,dir:'down',states:{b:{to:'p4house',x:14,y:3,dir:'down',wrong:true}}},
   '6,2':{to:'adaroom',x:6,y:3,dir:'down',states:{b:{to:'p4house',x:14,y:3,dir:'down',wrong:true}}}},
  p4house:{'14,2':{back:true,to:'adaroom',x:5,y:3,dir:'down'}}}};

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph(),o=[];
 if(p===0||p===2)o.push({label:TEXT.carOpt.county,run:async()=>{await said(TEXT.countyGo);await goTo('records',7,8,'up');return true}});
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'okafor',9,7,'up')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'streets',15,29,'up')});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'streets',15,29,'up')});
 return o}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setDoors();await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing in a display motorhome on an RV lot) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.PFA.rv});
 G.flags.ph=0;setDoors();G.mode='world';goMap('streets',15,29,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'phase-four',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.PFA&&window.PFA.rv},
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,
 portraits:name=>window.PFA.portraits[name]||null,items:{},next:caseNext,loot:['energy','bandage','painkillers','coffee','roadflare'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit. Mind the plastic.']]},
  stories:[{name:'Settling foundations',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Settlin\'. Good.']]},{name:'A permit dispute',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','Paperwork. Good.']]}],weak:{name:'Smoke inhalation',pass:[]}}});
})();
