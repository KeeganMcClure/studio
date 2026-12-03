// Black Lantern · cases/ghost-light.js
// CASE: Ghost Light (FILE 12), Ashby, a hill town of brick and maples in Pennsylvania, in October, around Ashby College and
// its Whitlow Theater (spec 033). Season 2, regular slot R6. A quiet case: the agents come as alumni back to donate to the
// theater.
// Part A (Dec 3, 2026): the card, every map (the quad with the chapel, the library steps, the coffee shop and the admin
// building; the Whitlow Theater's house and stage with its ghost light, the green room, the costume shop and the booth;
// Hale Hall, the cast's dorm, with its hallway and four students' rooms, each with an everyday and a changed state; Ashby's
// Main Street with the used bookstore, the diner and the inn; the college archives and the donor family's parlor, by day),
// the townsfolk on the map and in the dialog box, Big Hat's own briefing place, and stand-in scripts so every map walks
// and every door and turn of the day goes where it should.
// The changed rooms (spec 026, tool 1) work with stand-in triggers: from night 1, the four rooms are in their changed
// state at night and back to everyday by day. Each room keeps its one door in the same place in both states, and it always
// leads back to the hallway. No clues, fights or story yet: those are part B, written from the secret case file, which
// also sets the rooms' real triggers and names any changed rooms in the theater. The finale area is part B too.
// Art is cases/ghost-light-art.js (window.GLA), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. The quad, the theater, the coffee shop, the cast. The inn on Main Street moves the day on.',
  'Night 1. The late rehearsal, then Hale Hall.',
  'Day 2. The trunk\'s trail: the college archives, the bookstore, the Brandt house. The inn waits for opening night.',
  'Night 2. Opening night. (The rest comes with the story.)'],
 phase:['DAY 1 · WEDNESDAY','NIGHT 1 · LATE REHEARSAL','DAY 2 · THURSDAY','NIGHT 2 · OPENING NIGHT'],
 // ---- the briefing (stand-in) ----
 open1:'TUESDAY · 11:15 PM · ROUTE 9',
 open2:'A text from an unlisted number: "THE STARLITE. BOOTH. TAKE THE FIRE STAIRS."',
 brief:['A single-screen movie house on a two-lane highway, shut for years. Up the fire stairs, in the projection booth, one bulb burns over a dead projector.',
  ['BIG HAT','Agent {code}. Mind the film cans. Some of \'em are older than me.'],
  ['BIG HAT','Ashby, Pennsylvania. A college play. Its cast is wakin\' up somewhere other than their beds.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'play',label:'The play',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the play.'},
  {id:'nora',label:'Nora Pike',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Nora Pike.'},
  {id:'simon',label:'The director',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the director.'},
  {id:'rooms',label:'The dorm rooms',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the dorm rooms.'}],
 brief2:[['BIG HAT','You\'re alumni. Generous ones. Clap at the right parts.'],['BIG HAT','Be smart, be careful, and don\'t take a bow.']],
 arrive:'GHOST LIGHT (stand-in). Walk Ashby with A. The inn on Main Street moves the day on. START for your notebook.',
 // ---- the inn, the car and the days ----
 inn:'THE ASHBY INN. A porch with rocking chairs, a pumpkin on every step. Your rooms are upstairs.',
 innOpt:{rehearse:'Go to the late rehearsal',sleep:'Call it a night',wait2:'Wait for opening night'},
 car:'Your rental car. Maple leaves stuck under the wipers.',
 carOpt:{brandt:'Drive to the Brandt house'},
 turnOpts:['Go on','Not yet'],
 rehearseQ:'Go to the late rehearsal?',rehearseClose:'The college archives and the bookstore close for the night.',
 rehearse:['The sun goes down behind the chapel spire. Every lamp on the quad comes on.','The Whitlow\'s doors are propped open with a sandbag.'],
 sleepQ:'Call it a night?',sleepClose:'The rehearsal is over, and Hale Hall\'s night with it.',
 sleep:['You sleep at the Ashby Inn under a quilt that smells of cedar.','Morning comes up cold and gold. Frost on the car.'],
 wait2Q:'Wait for opening night?',wait2Close:'The college archives and the bookstore close, and won\'t open again by day.',
 wait2:['By dusk there\'s a line outside the Whitlow, scarves and thermoses and parents with cameras.','Inside, somebody switches off the ghost light.'],
 night2:'Stand-in: opening night comes with the story.',
 brandtGo:'You drive out past the orchards to the Brandt house.',
 brandtBack:'You drive back into Ashby.',
 road:'The two-lane out of Ashby, under the maples. Not yet.',
 // ---- the quad ----
 whitlow:'THE WHITLOW THEATER. A marquee with half its bulbs out: FALL PLAY · OPENS FRIDAY.',
 chapel:'The college chapel. Red brick, a white spire, the doors shut.',
 chapelShut:'Locked. A notice on the door: EVENSONG SUNDAY.',
 library:'The library. Three stories of brick and tall windows.',
 libShut:'The library\'s closed. A light on in the basement, then not.',
 libSteps:'The library steps. Students sit here in the sun with their coffee.',
 hale:'HALE HALL. A dorm. Somebody\'s guitar through an open window.',
 coffee:'THE BELFRY · COFFEE. Steam on the window, and every table taken.',
 coffeeShut:'The Belfry\'s full. Every table, every outlet. Maybe later.',
 coffeeNight:'The Belfry\'s closed. Chairs up on the tables.',
 admin:'Old Main. The college offices. The dean\'s window is on the second floor.',
 adminShut:'Locked for the day. A sign: VISITORS PLEASE CHECK IN WITH SECURITY.',
 maple:'A sugar maple, red all the way through.',
 lamp:'A lamp post. Its glass is the color of weak tea.',
 bench:'A bench with a brass plaque: CLASS OF 1962.',
 sundial:'A sundial on a stone post. It says the wrong time, but in Latin.',
 gate:'The college gate. Brick posts, an iron arch, ASHBY COLLEGE in letters.',
 wall:'A low brick wall around the quad. Leaves banked up against it.',
 chalk:'Chalk on the path: an arrow to a party, a heart, and a mark in yellow chalk you don\'t know.',
 street:'Main Street, past the wall.',
 // ---- the Whitlow Theater ----
 stageL:'Stage left. The way to the green room.',
 stageR:'Stage right. The way to the costume shop.',
 ghost:'The ghost light. A bare bulb in a cage, left burning so nobody falls into the pit in the dark.',
 ghostDay:'The ghost light, switched off and pushed upstage for the day.',
 ghostNight:'The ghost light. Its bulb has gone a pale, sick yellow.',
 seats:'Rows of red velvet seats. Somebody\'s left a program on one.',
 backWall:'The back wall of the stage. Brick, painted black, chalked with old cue marks.',
 travel:'The traveler curtain, drawn open.',
 flyrail:'The fly rail. Ropes tied off in a row, each one tagged.',
 leg:'A black masking leg.',
 smTable:'The stage manager\'s table. A lamp, a headset, and the script in a binder: typed pages, no name on the cover.',
 apron:'The edge of the stage. Footlights all along it.',
 lobby:'The lobby doors.',
 boothDoor:'A door marked BOOTH. Stairs up.',
 // ---- green room, costume shop, booth ----
 mirror:'The makeup mirror, ringed with bulbs. Two are out. Somebody wrote BREAK A LEG in eyeliner.',
 gCouch:'A couch that\'s seen forty years of nerves.',
 gCoffee:'A coffee maker and a stack of paper cups. The pot\'s burned.',
 gBoard:'The callboard. The sign-in sheet, a rehearsal schedule, and OPENING FRIDAY circled three times.',
 gFridge:'A mini fridge. Somebody\'s labeled every yogurt.',
 rack:'A rack of costumes, all tagged by actor.',
 rackScarf:'A rack of costumes. A yellow scarf hangs off the end of it, tagged with no name.',
 form:'A dress form in a half-finished gown. Pins down one seam.',
 sewing:'The sewing table. A machine, a pincushion, a tape measure.',
 trunk:'The donated trunk. Old leather, brass corners, a family\'s initials worn off the lid.',
 hats:'Shelves of hats and boxes of shoes.',
 board:'The light board. Rows of faders, a little lamp on a gooseneck.',
 sound:'The sound desk.',
 port:'The port window, looking down over the house to the stage.',
 portNight:'The port window. Down there, only the ghost light.',
 // ---- Hale Hall ----
 doorRoom:'A dorm room door with a whiteboard on it.',
 fire:'The fire door. ALARM WILL SOUND.',
 notices:'The bulletin board. Flyers for a cappella auditions, a lost cat, a ride share to Philly.',
 fountain:'A drinking fountain. It works if you hold the button just right.',
 recycle:'Recycling bins, mostly pizza boxes.',
 lounge:'A lounge chair, worn through on one arm.',
 hallWin:'A window on the quad.',
 changedLine:'Light under the door, the wrong color.',
 // everyday rooms
 bed:'A narrow dorm bed, the blanket kicked off.',
 desk:'A desk. A laptop, a lamp, a mug of pens.',
 dWin:'A window over the quad.',
 minifridge:'A mini fridge with a microwave on top.',
 posters:'Posters, held up with tape.',
 noraWall:'Sticky notes all over the wall, each one a line of dialogue, in her handwriting.',
 plants:'Plants on every surface, and a string of fairy lights.',
 guitar:'A guitar with a missing string.',
 beanbag:'A beanbag chair, deflated.',
 laundry:'A laundry basket, overflowing.',
 // changed rooms: stand-ins (part B describes them from the case file)
 cDoor:'The door you came in by. On this side it\'s carved, and very old.',
 dais:'A dais of three steps, and on it the back of a tall chair. Nobody is in it.',
 drapes:'Heavy drapes, floor to ceiling. Behind them, more drapes.',
 candles:'A candelabra. The flames don\'t move.',
 portraits:'Portraits in gilt frames, all down the wall. The faces are too pale to make out.',
 runner:'A long runner down the middle of the floor.',
 mirrorC:'A tall mirror in a gilt frame. The room in it is empty, and you aren\'t in it either. No: there you are.',
 chairs:'Gilt chairs along the wall, waiting for a dance.',
 chandelier:'A chandelier hangs low, every candle lit.',
 stair:'A grand stair going up. It ends in the ceiling.',
 tapestry:'A tapestry, too faded to tell what it was of.',
 bust:'A marble bust on a plinth. Its face has been worn smooth.',
 // ---- Main Street ----
 books:'FINCH BOOKS · USED & RARE. A cat asleep in the window.',
 booksShut:'Closed. The cat watches you through the glass.',
 diner:'THE MAPLE DINER. Pie under glass domes on the counter.',
 dinerIn:'The diner\'s busy. A waitress waves you toward a booth with no table. Maybe later.',
 laundromat:'A laundromat. Every dryer turning.',
 laundShut:'Locked. A dryer\'s still turning in the dark.',
 post:'The post office. A flag out front.',
 postShut:'Closed. Hours on the door.',
 townSign:'A wooden sign: ASHBY · FOUNDED 1790 · HOME OF ASHBY COLLEGE.',
 // ---- bookstore ----
 bShelves:'Shelves to the ceiling, sorted by somebody with their own ideas.',
 bStack:'A stack of books on the floor, taller than it should be able to stand.',
 bCounter:'The counter. A brass register, a bell, a bowl of bookmarks.',
 bChair:'A reading chair with a dent in it the shape of the owner.',
 bLadder:'A rolling ladder on a rail.',
 bRare:'A glass case: RARE · PLEASE ASK. Old play scripts, theater programs, a prompt book.',
 // ---- archives ----
 aShelf:'Metal shelves of grey archive boxes, each labeled by year.',
 aBoxes:'Archive boxes: THEATER DEPT. 1950-1975.',
 aTable:'A reading table under a green lamp. White cotton gloves in a box.',
 aCards:'The card catalog. Its drawers stick.',
 aFilm:'A microfilm reader. Old yearbooks, the label says.',
 aFlat:'Flat files of posters and drawings.',
 // ---- the Brandt house ----
 pFire:'The fireplace. A clock on the mantel, stopped.',
 pPiano:'An upright piano under a shawl. Photos along the top of it.',
 pSofa:'A sofa with lace on its arms.',
 pChair:'An armchair.',
 pPhotos:'Family photos going back a long way. Weddings, a graduation, a cast photo from a school play.',
 pWin:'A window with lace curtains. Orchards outside, going gold.',
 pRug:'A worn rug.',
 pFront:'The front door. Your car is in the drive.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  nora:[['NORA','Nora. Nora Pike. Sorry, I\'m running my lines.'],['NORA','Stand-in line.']],
  simon:[['SIMON','Simon Reyes. I direct. You\'re the donors? Thank you for coming.'],['SIMON','Stand-in line.']],
  rosa:[['ROSA','Rosa, stage manager. Please don\'t touch the props table.'],'Her headset stays on even when she talks to you.',['ROSA','Stand-in line.']],
  dev:[['DEV','Dev Anand. I play the guard. I have four lines and I\'ve nailed all of them.'],['DEV','Stand-in line.']],
  maddie:[['MADDIE','Maddie Quinn. I\'m a lady-in-waiting. Mostly I wait.'],['MADDIE','Stand-in line.']],
  jonah:[['JONAH','Jonah. Jonah Abernathy. Lights and also a messenger.'],['JONAH','Stand-in line.']],
  voss:[['DEAN VOSS','Harriet Voss, dean of students. Our donors are always welcome.'],'Her glasses are very large and very round.',['DEAN VOSS','Stand-in line.']],
  kowalski:[['KOWALSKI','Officer Kowalski, campus security. You checked in?'],'A ring of keys the size of a hubcap hangs off his belt.',['KOWALSKI','Stand-in line.']],
  ezra:[['EZRA','Ezra Finch. Used and rare. Mind the stack.'],'A grey cat rides on his shoulder, and looks at you instead of him.',['EZRA','Stand-in line.']],
  lydia:[['LYDIA','Lydia Brandt. You\'re from the college? Come in, I\'ve put the kettle on.'],['LYDIA','Stand-in line.']],
  odell:[['MRS. ODELL','Bev Odell. It\'s my inn. Breakfast is at seven and it is not optional.'],'Her hair is piled up so high it nearly brushes the porch light.',['MRS. ODELL','Stand-in line.']],
  grace:[['GRACE','Grace Oyelaran, college archivist. Sign the book, gloves on.'],['GRACE','Stand-in line.']],
  student:'A student with a backpack and a coffee. "Sorry. Sorry. Late."',
  barista:'A barista on a smoke break. "We\'re slammed. Midterms."',
  crowd:'People in good coats, headed for the theater. "I hear it\'s strange."',
  tech:'A student tech in black. "Don\'t touch anything. Please."',
  patron:'Somebody in a booth, reading the paper.'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 033, The card).
const caseCard={file:12,title:'GHOST LIGHT',town:'ASHBY',place:'FALL PLAY · ASHBY COLLEGE, PA',
 hook:['The fall play has no author\'s name.','Its lead answers to her role now.'],pin:'#9a4fd0'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Wednesday afternoon), 1 night 1 (the late rehearsal and the dorm), 2 day 2 (Thursday, the trunk's
// trail), 3 night 2 (opening night) (spec 033, Day and night). Each turn waits for Go on / Not yet naming what closes;
// part A's stand-in is the door of the Ashby Inn on Main Street.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// The rooms' stand-in trigger (part B sets the real ones): from night 1, each of the four rooms is changed (state 'b') at
// night and everyday ('a') by day. Set only on a turn of the day, while the rooms are off screen (spec 026).
const ROOMS=['r201','r202','r203','r204'];
const setRooms=()=>{const S=shiftS();ROOMS.forEach(r=>StudioShift.set(S,r,isNight()?'b':'a'))};
const changed=id=>mapState(id)==='b';

// ================= MAPS =================
// Every map is drawn by cases/ghost-light-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' grass under the maples, ',' brick paving, 's' a stone sidewalk,
// 'a' asphalt; inside: 'b' stage boards, 't' the stage steps, 'h' the house's carpet, 'r' the aisle runner, 'w' wood
// floor, 'n' linoleum, 'c' carpet, 'd' the dorm hall's carpet, 'q' concrete, and in the changed rooms 'm' marble and
// 'z' parquet.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.GLA,creep:'late'}}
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
// the shift exits (spec 026): the doors whose way can change
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);M.warps[k]=f});
const maples=(M,list)=>list.forEach(([x,y],i)=>{put(M,'maple',x,y,1,1,{v:(x*3+y)%3});M.O[x+','+y]=look(TEXT.maple)});
const lamps=(M,list)=>list.forEach(([x,y])=>{put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)});
const benches=(M,list)=>list.forEach(([x,y])=>{put(M,'bench',x,y,2,1);lookAll(M,row(x,y,2),TEXT.bench)});
// a building on an outdoor map: its piece, its front row looks, and the door tile left open (it bounces unless warped)
function building(M,k,x,y,w,h,dx,text,o={}){put(M,k,x,y,w,h,Object.assign({walk:1,door:dx},o));block(M,x,y,w,h);lookAll(M,row(x,y+h-1,w),text);return{dx,dy:y+h-1}}

// ---- THE QUAD (44 x 34) ----
// Rows 0-1 the sky over the far maples; the north row of buildings (rows 2-9, doors on row 9): the Whitlow Theater, the
// chapel, the library with its steps, Hale Hall. The upper path (rows 12-13), the lawn with maples, benches and the
// sundial plaza; the middle row (rows 18-25, doors on row 25): the Belfry coffee shop and Old Main; the lower path (rows
// 27-28); a low brick wall (row 31) with the college gate (x 20-23) out to Main Street (the street beyond, rows 32-33).
function buildQuad(){const N=isNight(),day=!N,M=blank('quad','THE QUAD · ASHBY COLLEGE',44,34,'g');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,44,10);put(M,'skyline',0,0,44,2,{walk:1});
 // paths: the upper path, the walk down the middle to the gate, a plaza round the sundial, the lower path, door paths
 lay(M,0,12,44,2,',');lay(M,21,14,2,18,',');lay(M,17,16,10,4,',');lay(M,0,27,44,2,',');
 lay(M,5,10,2,2,',');lay(M,16,10,1,2,',');lay(M,24,11,6,1,',');lay(M,38,10,2,2,',');lay(M,5,26,1,1,',');lay(M,34,26,1,1,',');
 // the north row
 building(M,'whitlow',1,2,10,8,5,TEXT.whitlow);door(M,5,9,'theater',10,18,'up');door(M,6,9,'theater',11,18,'up');
 building(M,'chapel',13,2,7,8,16,TEXT.chapel);open(M,16,9);bounceDir(M,['16,9'],TEXT.chapelShut,'down');
 building(M,'hall',22,2,10,8,26,TEXT.library,{stories:3,lib:1,door2:1});
 if(day){door(M,26,9,'archives',7,8,'up');door(M,27,9,'archives',8,8,'up')}else{open(M,26,9);open(M,27,9);bounceDir(M,['26,9','27,9'],TEXT.libShut,'down')}
 put(M,'libsteps',24,10,6,1,{walk:1});lookAll(M,row(24,10,6),TEXT.libSteps);lay(M,24,10,6,1,',');
 building(M,'hall',34,2,10,8,38,TEXT.hale,{stories:3,dorm:1,door2:1});door(M,38,9,'hale',11,7,'up');door(M,39,9,'hale',12,7,'up');
 // the middle row: the Belfry and Old Main
 building(M,'coffee',2,19,6,7,5,TEXT.coffee);open(M,5,25);bounceDir(M,['5,25'],N?TEXT.coffeeNight:TEXT.coffeeShut,'down');
 building(M,'hall',28,18,12,8,34,TEXT.admin,{stories:2,admin:1});open(M,34,25);bounceDir(M,['34,25'],TEXT.adminShut,'down');
 // the sundial, the maples, lamps and benches
 put(M,'sundial',19,17);M.O['19,17']=look(TEXT.sundial);
 maples(M,[[2,15],[9,16],[14,15],[30,15],[36,16],[41,15],[11,22],[16,23],[25,22],[42,22],[3,30],[10,29],[16,30],[28,29],[35,30],[41,29]]);
 lamps(M,[[4,14],[19,14],[25,14],[40,14],[20,26],[23,26],[8,29],[36,29]]);
 benches(M,[[11,14],[31,14],[13,29],[30,29]]);
 // the chalk on the paths (the creep's), the wall and the gate, the street beyond
 lookAll(M,['8,12','9,12','21,22','22,22','33,27','34,27'],TEXT.chalk);
 put(M,'lowwall',0,31,44,1,{walk:1,gap:[20,23]});block(M,0,31,20,1);block(M,24,31,20,1);lookAll(M,row(0,31,20).concat(row(24,31,20)),TEXT.wall);
 lay(M,0,32,44,2,'a');block(M,0,32,20,2);block(M,24,32,20,2);lay(M,20,31,4,3,',');M.O['19,31']=M.O['24,31']=look(TEXT.gate);
 for(const x of[20,21,22,23])M.warps[x+',33']=()=>goTo('main',1,12,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'voss',x:33,y:26,dir:'down'},{id:'kowalski',x:23,y:30,dir:'up'},{id:'f1',x:10,y:13,dir:'right',talkAs:'student'},{id:'f2',x:6,y:26,dir:'down',talkAs:'barista'});
 else if(ph()===1)NP.push({id:'kowalski',x:22,y:20,dir:'down'});
 else if(ph()===2)NP.push({id:'voss',x:35,y:27,dir:'left'},{id:'kowalski',x:19,y:13,dir:'down'},{id:'f1',x:30,y:13,dir:'left',talkAs:'student'});
 else NP.push({id:'kowalski',x:7,y:11,dir:'down'},{id:'f1',x:8,y:13,dir:'up',talkAs:'crowd'},{id:'f2',x:12,y:13,dir:'up',talkAs:'crowd'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor,changed:o.changed});return M}

// ---- THE WHITLOW THEATER (22 x 20): the stage and the house ----
// The stage (rows 3-9) under its back wall (rows 0-2: brick painted black, the traveler drawn open, the stage-left door
// to the green room at x 2 and the stage-right door to the costume shop at x 19); the fly rail down the left wing, black
// legs at x 4 and x 17, the ghost light center stage, the stage manager's table downstage right. The apron (row 10) with
// steps down at x 3 and x 18; the house (rows 11-18): a cross aisle, five rows of seats either side of the center aisle,
// the back aisle; the bottom wall's lobby doors (x 10-11) out to the quad and the booth door (x 2).
function buildTheater(){const N=isNight(),M=blank('theater','THE WHITLOW THEATER',22,20,'h');M.alpha=N?.62:.8;M.warm='#fff0c8';
 block(M,0,0,22,3);block(M,0,0,1,20);block(M,21,0,1,20);block(M,0,19,22,1);
 put(M,'stagewall',0,0,22,3,{walk:1});lookAll(M,row(5,2,12),TEXT.backWall);lookAll(M,['3,2','18,2'],TEXT.travel);
 lay(M,1,3,20,7,'b');
 block(M,1,10,20,1);put(M,'apron',1,10,20,1,{walk:1});lookAll(M,row(4,10,14),TEXT.apron);lay(M,3,10,1,1,'t');lay(M,18,10,1,1,'t');
 lay(M,1,11,20,1,'r');lay(M,10,12,2,5,'r');lay(M,1,12,1,5,'r');lay(M,20,12,1,5,'r');lay(M,1,17,20,2,'r');
 for(let y=12;y<=16;y++){put(M,'seats',2,y,8,1,{aisle:'right'});put(M,'seats',12,y,8,1,{aisle:'left'});lookAll(M,row(2,y,8).concat(row(12,y,8)),TEXT.seats)}
 door(M,2,2,'greenroom',7,7,'up');M.O['1,3']=look(TEXT.stageL);door(M,19,2,'costume',7,7,'up');M.O['20,3']=look(TEXT.stageR);
 put(M,'flyrail',1,3,1,4);lookAll(M,['1,3','1,4','1,5','1,6'],TEXT.flyrail);
 put(M,'leg',4,3,1,3);put(M,'leg',17,3,1,3);lookAll(M,['4,3','4,4','4,5','17,3','17,4','17,5'],TEXT.leg);
 put(M,'ghostlight',10,5,1,1,{lit:N});M.O['10,5']=look(N?(ph()===3?TEXT.ghostNight:TEXT.ghost):TEXT.ghostDay);
 put(M,'smtable',14,8,2,1);lookAll(M,['14,8','15,8'],TEXT.smTable);
 door(M,10,19,'quad',5,10,'down');door(M,11,19,'quad',6,10,'down');lookAll(M,['9,18','12,18'],TEXT.lobby);
 door(M,2,19,'booth',6,5,'up');M.O['3,18']=look(TEXT.boothDoor);
 const NP=[];
 if(ph()===0)NP.push({id:'simon',x:10,y:8,dir:'down'},{id:'nora',x:8,y:6,dir:'right'},{id:'rosa',x:15,y:9,dir:'up'},{id:'jonah',x:5,y:7,dir:'right'});
 else if(ph()===1)NP.push({id:'simon',x:10,y:11,dir:'up'},{id:'nora',x:9,y:7,dir:'down'},{id:'rosa',x:15,y:9,dir:'up'});
 else if(ph()===2)NP.push({id:'rosa',x:15,y:9,dir:'up'},{id:'simon',x:6,y:8,dir:'right'});
 else NP.push({id:'rosa',x:15,y:9,dir:'up'},{id:'f1',x:10,y:15,dir:'up',talkAs:'crowd'},{id:'f2',x:11,y:17,dir:'up',talkAs:'crowd'});
 M.npcs=folkOf(NP);return M}
// ---- THE GREEN ROOM (14 x 9), off stage left ----
function buildGreen(){const M=room('greenroom','GREEN ROOM',14,9,'w',{alpha:.72});
 put(M,'mirrorwall',2,0,6,3,{walk:1});put(M,'mcounter',2,3,6,1);lookAll(M,row(2,3,6).concat(row(2,2,6)),TEXT.mirror);
 put(M,'callboard',9,0,3,3,{walk:1});lookAll(M,row(9,2,3),TEXT.gBoard);
 put(M,'coffeepot',12,3);M.O['12,3']=look(TEXT.gCoffee);put(M,'minifridge',1,5);M.O['1,5']=look(TEXT.gFridge);
 put(M,'couch',8,6,3,1);lookAll(M,row(8,6,3),TEXT.gCouch);put(M,'rug',3,5,4,2,{walk:1});
 door(M,7,8,'theater',2,3,'down');
 const NP=ph()===0||ph()===1?[{id:'dev',x:4,y:5,dir:'down'},{id:'maddie',x:10,y:4,dir:'left'}]:ph()===2?[{id:'jonah',x:6,y:5,dir:'up'}]:
  [{id:'dev',x:4,y:5,dir:'down'},{id:'maddie',x:10,y:4,dir:'left'},{id:'jonah',x:6,y:6,dir:'up'},{id:'nora',x:3,y:4,dir:'up'}];
 M.npcs=folkOf(NP);return M}
// ---- THE COSTUME SHOP (14 x 9), off stage right: racks, dress forms, the sewing table and the donated trunk ----
function buildCostume(){const M=room('costume','COSTUME SHOP',14,9,'n',{alpha:.74});
 put(M,'hatshelf',1,0,5,3,{walk:1});lookAll(M,row(1,2,5),TEXT.hats);
 put(M,'rack',1,4,4,1,{v:0});put(M,'rack',1,6,4,1,{v:1,scarf:1});lookAll(M,row(1,4,4),TEXT.rack);lookAll(M,row(1,6,4),TEXT.rackScarf);
 put(M,'form',8,3);put(M,'form',10,3,1,1,{v:1});lookAll(M,['8,3','10,3'],TEXT.form);
 put(M,'sewing',7,6,3,1);lookAll(M,row(7,6,3),TEXT.sewing);
 put(M,'trunk',11,6,2,1);lookAll(M,['11,6','12,6'],TEXT.trunk);
 put(M,'costwin',7,0,5,3,{walk:1});
 door(M,7,8,'theater',19,3,'down');
 M.npcs=folkOf(ph()===2?[{id:'maddie',x:5,y:5,dir:'left'}]:[]);return M}
// ---- THE BOOTH (12 x 7), up the stairs at the back of the house ----
function buildBooth(){const M=room('booth','THE BOOTH',12,7,'n',{alpha:.6});
 put(M,'port',2,0,8,3,{walk:1});lookAll(M,row(2,2,8),isNight()?TEXT.portNight:TEXT.port);
 put(M,'lightboard',2,3,3,1);lookAll(M,row(2,3,3),TEXT.board);put(M,'sounddesk',7,3,3,1);lookAll(M,row(7,3,3),TEXT.sound);
 door(M,6,6,'theater',2,18,'up');
 M.npcs=folkOf(ph()===0||ph()===3?[{id:'f3',x:5,y:4,dir:'up',talkAs:'tech'}]:[]);return M}

// ---- HALE HALL, the second-floor hallway (24 x 9) ----
// Four rooms' number doors in the back wall (201 at x 3, 202 at 8, 203 at 13, 204 at 18), bulletin boards between, the
// fire door at x 22; the stairs down to the front doors (x 11-12) in the bottom wall. At night a changed room's door shows
// a line of the wrong light under it.
const ROOMX={r201:3,r202:8,r203:13,r204:18};
function buildHale(){const M=room('hale','HALE HALL · SECOND FLOOR',24,9,'d',{alpha:.7,warm:'#f4ecc8'});
 for(const[r,x]of Object.entries(ROOMX)){put(M,'numdoor',x,0,1,3,{walk:1,num:r.slice(1),changed:changed(r)});door(M,x,2,r,6,6,'up');lookAll(M,[(x-1)+',2',(x+1)+',2'],changed(r)?TEXT.changedLine:TEXT.doorRoom)}
 put(M,'notices',5,0,2,3,{walk:1,seed:1});put(M,'notices',15,0,2,3,{walk:1,seed:2});lookAll(M,['5,2','6,2','15,2','16,2'],TEXT.notices);
 put(M,'hallwin',10,0,2,3,{walk:1});lookAll(M,['10,2','11,2'],TEXT.hallWin);
 put(M,'firedoor',22,0,1,3,{walk:1});open(M,22,2);bounceDir(M,['22,2'],TEXT.fire,'down');
 put(M,'fountain',20,3);M.O['20,3']=look(TEXT.fountain);put(M,'recycle',1,3);M.O['1,3']=look(TEXT.recycle);put(M,'lounge',21,6);M.O['21,6']=look(TEXT.lounge);
 door(M,11,8,'quad',38,10,'down');door(M,12,8,'quad',39,10,'down');
 M.npcs=folkOf(ph()===0?[{id:'f1',x:16,y:5,dir:'left',talkAs:'student'}]:ph()===1?[{id:'jonah',x:16,y:5,dir:'left'}]:[]);
 return M}
// ---- THE FOUR ROOMS (12 x 8 each) ----
// Everyday (state 'a'): a dorm room with a bed, a desk, the window, its owner's things. Changed (state 'b', part A's
// stand-ins until the case file says what each becomes): somewhere grander and older in pallid light, its floor marble
// or parquet, the dorm's door the same door in the same place (6, 7), always back to the hallway. Never a lake, twin
// suns, black stars or Carcosa (spec 033, Must stay true).
const OWNER={r201:'nora',r202:'maddie',r203:'dev',r204:'jonah'};
function buildRoom(id){const B=changed(id),kind={r201:'throne',r202:'gallery',r203:'ballroom',r204:'stair'}[id];
 const M=room(id,B?'ROOM '+id.slice(1)+'?':'ROOM '+id.slice(1),12,8,B?(id==='r201'||id==='r203'?'m':'z'):'c',{alpha:B?.42:.7,warm:B?'#f4eebc':'#ffe0b0',changed:B?kind:null});
 if(!B){
  put(M,'bed',1,3,2,2,{v:id});lookAll(M,['1,3','2,3','1,4','2,4'],TEXT.bed);put(M,'desk',8,3,2,1,{v:id});lookAll(M,['8,3','9,3'],TEXT.desk);
  put(M,'dwin',4,0,3,3,{walk:1});lookAll(M,row(4,2,3),TEXT.dWin);put(M,'minifridge',10,5);M.O['10,5']=look(TEXT.minifridge);
  if(id==='r201'){put(M,'notewall',7,0,3,3,{walk:1});lookAll(M,row(7,2,3),TEXT.noraWall)}
  else if(id==='r202'){put(M,'lights',7,0,4,3,{walk:1});lookAll(M,row(7,2,3),TEXT.plants);put(M,'plant',3,6);M.O['3,6']=look(TEXT.plants)}
  else if(id==='r203'){put(M,'posterwall',7,0,3,3,{walk:1});lookAll(M,row(7,2,3),TEXT.posters);put(M,'guitar',3,6);M.O['3,6']=look(TEXT.guitar);put(M,'beanbag',8,6);M.O['8,6']=look(TEXT.beanbag)}
  else{put(M,'posterwall',7,0,3,3,{walk:1,v:1});lookAll(M,row(7,2,3),TEXT.posters);put(M,'laundry',3,6);M.O['3,6']=look(TEXT.laundry)}}
 else if(kind==='throne'){put(M,'drapes',1,0,3,3,{walk:1});put(M,'drapes',8,0,3,3,{walk:1,v:1});lookAll(M,row(1,2,3).concat(row(8,2,3)),TEXT.drapes);
  put(M,'dais',4,3,4,2);lookAll(M,row(4,3,4).concat(row(4,4,4)),TEXT.dais);put(M,'candela',1,4);put(M,'candela',10,4);lookAll(M,['1,4','10,4'],TEXT.candles)}
 else if(kind==='gallery'){put(M,'portraits',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.portraits);put(M,'runner',2,3,8,4,{walk:1});lookAll(M,['1,5','10,5'],TEXT.runner);}
 else if(kind==='ballroom'){put(M,'tallmirror',1,0,3,3,{walk:1});put(M,'tallmirror',8,0,3,3,{walk:1});lookAll(M,row(1,2,3).concat(row(8,2,3)),TEXT.mirrorC);
  put(M,'chandelier',5,0,2,3,{walk:1});lookAll(M,['5,2','6,2'],TEXT.chandelier);put(M,'giltchairs',1,6,3,1);put(M,'giltchairs',8,6,3,1);lookAll(M,row(1,6,3).concat(row(8,6,3)),TEXT.chairs)}
 else{put(M,'grandstair',4,0,4,3,{walk:1});lookAll(M,row(4,2,4),TEXT.stair);block(M,4,3,4,1);put(M,'stairfoot',4,3,4,1,{walk:1});
  put(M,'tapestry',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.tapestry);put(M,'bust',9,4);M.O['9,4']=look(TEXT.bust);put(M,'candela',2,5);M.O['2,5']=look(TEXT.candles)}
 shiftExits(M,id);if(B)lookAll(M,['5,7','7,7'],TEXT.cDoor);
 const who=OWNER[id],NP=[];
 if(!B&&ph()===2&&(id==='r201'||id==='r203'))NP.push({id:who,x:id==='r201'?4:5,y:5,dir:'down'});
 M.npcs=folkOf(NP);return M}

// ---- MAIN STREET (44 x 22) ----
// Rows 0-2 the sky over the ridge; the north row (rows 3-9, doors on row 9): Finch Books, the Maple Diner, a laundromat,
// the Ashby Inn (rows 2-9: its door is where the day moves on) and the post office; the sidewalk (row 10), the street
// (rows 11-14) with the rental car, the far sidewalk (row 15), the green with maples, benches and the town sign (rows
// 16-21). West: back up to the college gate. East: the road out of town.
function buildMain(){const N=isNight(),M=blank('main','MAIN STREET · ASHBY',44,22,'g');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,44,10);put(M,'skyline',0,0,44,2,{walk:1,ridge:1});
 lay(M,0,10,44,1,'s');lay(M,0,11,44,4,'a');lay(M,0,15,44,1,'s');
 building(M,'shop',1,3,7,7,5,TEXT.books,{shop:'books'});if(N){open(M,5,9);bounceDir(M,['5,9'],TEXT.booksShut,'down')}else door(M,5,9,'bookstore',7,8,'up');
 building(M,'shop',9,3,7,7,12,TEXT.diner,{shop:'diner'});open(M,12,9);bounceDir(M,['12,9'],TEXT.dinerIn,'down');
 building(M,'shop',17,3,5,7,19,TEXT.laundromat,{shop:'laund'});open(M,19,9);bounceDir(M,['19,9'],N?TEXT.laundShut:TEXT.laundromat,'down');
 building(M,'inn',24,2,10,8,28,TEXT.inn);[27,28,29].forEach(x=>M.O[x+',9']={id:'inn',name:'INN',look:TEXT.inn,opts:()=>innOpts()});
 building(M,'shop',36,3,7,7,39,TEXT.post,{shop:'post'});open(M,39,9);bounceDir(M,['39,9'],TEXT.postShut,'down');
 put(M,'car',18,14,3,1,{tint:'#4a5a7a'});[18,19,20].forEach(x=>M.O[x+',14']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 lamps(M,[[8,10],[23,10],[35,10],[4,15],[14,15],[25,15],[34,15]]);
 put(M,'townsign',2,17,3,1);lookAll(M,row(2,17,3),TEXT.townSign);
 maples(M,[[8,17],[13,19],[22,18],[29,17],[37,19],[41,17],[1,20]]);benches(M,[[16,17],[32,18]]);
 for(const y of[11,12,13,14])M.warps['0,'+y]=()=>goTo('quad',21,30,'up');
 bounceDir(M,['43,11','43,12','43,13','43,14'],TEXT.road,'left');
 const NP=[];
 if(ph()===0||ph()===2)NP.push({id:'odell',x:31,y:10,dir:'down'},{id:'f2',x:14,y:10,dir:'down',talkAs:'patron'});
 else if(ph()===1)NP.push({id:'f2',x:13,y:10,dir:'right',talkAs:'patron'});
 else NP.push({id:'odell',x:31,y:10,dir:'down'});
 M.npcs=folkOf(NP);return M}
// ---- FINCH BOOKS (16 x 10), by day ----
function buildBooks(){const M=room('bookstore','FINCH BOOKS',16,10,'w',{alpha:.72,light:'day'});
 put(M,'bookwall',1,0,6,3,{walk:1});put(M,'bookwall',9,0,6,3,{walk:1,v:1});lookAll(M,row(1,2,6).concat(row(9,2,6)),TEXT.bShelves);
 put(M,'ladder',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.bLadder);
 put(M,'stack',2,5,3,1);put(M,'stack',2,7,3,1,{v:1});lookAll(M,row(2,5,3).concat(row(2,7,3)),TEXT.bStack);
 put(M,'bcounter',10,6,3,1);lookAll(M,row(10,6,3),TEXT.bCounter);put(M,'rarecase',13,3,2,1);lookAll(M,['13,3','14,3'],TEXT.bRare);
 put(M,'readchair',7,4);M.O['7,4']=look(TEXT.bChair);put(M,'tallstack',14,7);M.O['14,7']=look(TEXT.bStack);
 door(M,7,9,'main',5,10,'down');
 M.npcs=folkOf([{id:'ezra',x:11,y:5,dir:'down'}]);return M}
// ---- THE COLLEGE ARCHIVES, the library's basement (16 x 10), by day ----
function buildArchives(){const M=room('archives','COLLEGE ARCHIVES',16,10,'q',{alpha:.78,light:'day'});
 put(M,'boxwall',1,0,14,3,{walk:1});lookAll(M,row(1,2,14),TEXT.aShelf);
 put(M,'shelfrow',2,5,4,1);put(M,'shelfrow',10,5,4,1,{v:1});lookAll(M,row(2,5,4).concat(row(10,5,4)),TEXT.aBoxes);
 put(M,'rtable',6,7,4,1);lookAll(M,row(6,7,4),TEXT.aTable);put(M,'cards',1,3);M.O['1,3']=look(TEXT.aCards);put(M,'film',14,3);M.O['14,3']=look(TEXT.aFilm);
 put(M,'flatfile',12,7,2,1);lookAll(M,['12,7','13,7'],TEXT.aFlat);
 door(M,7,9,'quad',26,10,'down');
 M.npcs=folkOf([{id:'grace',x:8,y:4,dir:'down'}]);return M}
// ---- THE BRANDT HOUSE, the parlor (16 x 10), by day, out past the orchards ----
function buildDonor(){const M=room('donor','THE BRANDT HOUSE',16,10,'w',{alpha:.72,light:'day'});
 put(M,'fireplace',6,0,4,3,{walk:1});lookAll(M,row(6,2,4),TEXT.pFire);put(M,'pphotos',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.pPhotos);
 put(M,'pwin',11,0,4,3,{walk:1});lookAll(M,row(11,2,4),TEXT.pWin);
 put(M,'piano',1,4,2,1);lookAll(M,['1,4','2,4'],TEXT.pPiano);put(M,'rug',5,4,6,3,{walk:1});
 put(M,'psofa',6,7,3,1);lookAll(M,row(6,7,3),TEXT.pSofa);put(M,'armchair',4,5);put(M,'armchair',11,5,1,1,{v:1});lookAll(M,['4,5','11,5'],TEXT.pChair);
 open(M,7,9);M.warps['7,9']=async()=>{await said(TEXT.brandtBack);await goTo('main',19,15,'up')};M.O['8,8']=look(TEXT.pFront);
 M.npcs=folkOf([{id:'lydia',x:9,y:5,dir:'down'}]);return M}

const MAPS={quad:buildQuad,theater:buildTheater,greenroom:buildGreen,costume:buildCostume,booth:buildBooth,hale:buildHale,
 r201:()=>buildRoom('r201'),r202:()=>buildRoom('r202'),r203:()=>buildRoom('r203'),r204:()=>buildRoom('r204'),
 main:buildMain,bookstore:buildBooks,archives:buildArchives,donor:buildDonor};

// ================= THE CHANGED ROOMS (spec 026) =================
// Each of the four rooms has an everyday state ('a') and a changed one ('b'). Its door is the same door in both, and
// always leads back to the hallway outside it. Hub: Main Street, where the inn is (part A's next goal).
const SHIFTS={states:{},hub:'main',goals:['main'],
 links:[['main','quad'],['quad','theater'],['theater','greenroom'],['theater','costume'],['theater','booth'],['quad','hale'],
  ['quad','archives'],['main','bookstore'],['main','donor']],
 exits:{}};
ROOMS.forEach(r=>{SHIFTS.states[r]=['a','b'];SHIFTS.exits[r]={'6,7':{to:'hale',x:ROOMX[r],y:3,dir:'down'}};SHIFTS.links.push(['hale',r])});

// ================= STAND-IN SCRIPTS =================
function innOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.innOpt.rehearse,run:()=>turn(TEXT.rehearseQ,TEXT.rehearseClose,TEXT.rehearse,1,'theater',10,18,'up')});
 if(p===1)o.push({label:TEXT.innOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',28,10,'down')});
 if(p===2)o.push({label:TEXT.innOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'quad',21,30,'up')});
 return o}
function carOpts(){const o=[];
 if(!isNight())o.push({label:TEXT.carOpt.brandt,run:async()=>{await said(TEXT.brandtGo);await goTo('donor',7,8,'up');return true}});
 return o}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setRooms();await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing in a shut movie house's projection booth) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.GLA.booth});
 G.flags.ph=0;setRooms();G.mode='world';goMap('main',19,15,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'ghost-light',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.GLA&&window.GLA.booth},
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,
 portraits:name=>window.GLA.portraits[name]||null,items:{},next:caseNext,loot:['coffee','bandage','painkillers','energy','roadflare'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit. Mind the film cans.']]},
  stories:[{name:'A gas leak in the dorm',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Gas leak. Good.']]},{name:'A fire-code closure',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','Paperwork. Good.']]}],weak:{name:'Stage fright',pass:[]}}});
})();
