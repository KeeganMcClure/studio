// Black Lantern · cases/lantern-04.js
// CASE: LANTERN 04, Season 2's first agency case (specs 027, 014 and 015). SPOILERS for the case live in
// story/cases/lantern-04.md only.
// Part A (Dec 3, 2026): the card, every map with its day and night, the townsfolk on the map and in the dialog box, Big
// Hat's own briefing place, the keepsake, and stand-in scripts so every map walks and every door and turn of the day goes
// where it should. The shifts it uses (garble, out of order, changed room) work with stand-in triggers, declared in the
// SHIFTS table so the never-stranded walk checks every state. Clues, fights, the boss, marks and endings are part B.
// Art is cases/lantern-04-art.js (window.L04A), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking,
// {g:['WHO', 'line']} a line that types garbled and settles (spec 026, garble). Part A's lines are stand-ins.
const TEXT={
 next:['Day 1. Main Street, the courthouse, the café. The car waits for evening.',
  'Night 1. The night shift in dispatch.',
  'Day 2. The town by daylight, and the road out to the reservoir. The car waits for the last night.',
  'Night 2. The courthouse after dark. (The rest comes with the story.)'],
 phase:['DAY 1 · AFTERNOON','NIGHT 1','DAY 2','NIGHT 2'],
 // ---- the briefing (stand-in) ----
 open1:'TUESDAY · 6:05 AM · WIND 40 MPH, GUSTS TO 60',
 open2:'A rest area on the interstate. Big Hat\'s truck is the only one in the lot.',
 brief:['A picnic shelter at a rest area, the sun just up. The wind is trying to take the roof off.',
  ['BIG HAT','Agent {code}. Sit. Hold your hat.'],
  ['BIG HAT','Antler Flats, Wyoming. Nineteen hundred people and a grain elevator.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 intel:[
  {id:'photo',label:'The photo',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the photo.'},
  {id:'dot',label:'Dot',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Dot.'},
  {id:'town',label:'The town',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the town.'},
  {id:'phones',label:'The phones',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the phones.'}],
 brief2:[['BIG HAT','Go find out who pinned it. Then bring {first.them} the answer.'],['BIG HAT','Be smart, be careful. Don\'t blow away.']],
 arrive:'LANTERN 04 (stand-in). Walk Antler Flats with A. The car on Main Street moves the day on. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car. Mud to the door handles.',
 carOpt:{wait1:'Wait for the night shift',sleep:'Call it a night',wait2:'Wait for the last night'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for the night shift?',wait1Close:'The county offices close for the night.',
 wait1:['The wind drops at sundown, the way it does in March, then comes back harder.','At six, a county car pulls in behind the courthouse.'],
 sleepQ:'Call it a night?',sleepClose:'The night shift is over.',
 sleep:['You sleep at the Pronghorn Motor Inn. The wind leans on the window all night.','At 2 AM the bars let out and the street goes quiet all at once.'],
 wait2Q:'Wait for the last night?',wait2Close:'The courthouse offices and the café close, and won\'t open again by day.',
 wait2:['The café turns its sign. The co-op\'s elevator light comes on.','Down the street, the courthouse basement window is lit.'],
 night2:'Stand-in: the last night comes with the story.',
 highway:'The highway east. Not yet.',
 roadWest:'The county road goes on west forty miles to nothing. Not yet.',
 // ---- Main Street ----
 courthouse:'SAGE COUNTY COURTHOUSE. Brick, a white cupola, a flag straight out in the wind.',
 cafe:'THE BLUEBIRD CAFÉ. A pie in the window, a sign: OPEN 6 TO 9.',
 cafeShut:'The café\'s dark. CLOSED, the sign says, turned a little crooked.',
 bar:'THE ANTLER. Neon in the window, mostly working.',
 barShut:'Locked. A sign: OPEN 4 PM.',
 barNight:'Locked now. Somebody inside is sweeping.',
 coop:'SAGE COUNTY GRAIN CO-OP. The elevator is the tallest thing for sixty miles.',
 coopShut:'The co-op office. Nobody answers. A scale ticket blows across the step.',
 payphone:'A pay phone on the café wall. It still takes quarters.',
 school:'ANTLER FLATS HIGH SCHOOL · HOME OF THE PRONGHORNS.',
 schoolNight:'The school. The gym\'s side door is propped open with a cinder block.',
 trailerCourt:'A sign: SAGEBRUSH TRAILER COURT · NO DOGS · SLOW. Somebody tied a yellow ribbon to it.',
 trailer:'A trailer. Skirting, a satellite dish, a wind chime going crazy.',
 trailerShut:'Nobody answers.',
 camillaTrailer:'A trailer with a mat that says ROSS on it. Geraniums in coffee cans, frozen.',
 propane:'A propane tank. Somebody painted a smiley face on it, years ago.',
 clothes:'A clothesline. Sheets snapping straight out, and one yellow rag.',
 dumpster:'A dumpster with the lid chained down against the wind.',
 lamp:'A street light. It hums.',
 snowbank:'Old snow, grey with road grit, melting into the gutter.',
 tree:'A cottonwood, bare. The wind has it bent one way for good.',
 fence:'A barbed-wire fence. A tumbleweed caught on every third post.',
 flag:'The flagpole. The rope rings against it all day.',
 chalk:'Chalk on the courthouse step. Hopscotch, and a mark in yellow chalk you don\'t know.',
 mud:'Mud. Real mud, the kind that keeps your shoe.',
 // ---- the café ----
 cCounter:'The counter. Coffee rings, a sugar shaker, a bell.',
 cPie:'The pie case. Sour cream raisin, apple, something called a Basque cake.',
 cBooth:'A red vinyl booth with a strip of tape over a split.',
 cMenu:'The menu board: CHICKEN FRIED STEAK, ALL DAY. EGGS ANY WAY.',
 cPhone:'The café\'s phone on the wall, a long cord.',
 cKitchen:'The pass-through window to the kitchen. Something on the griddle.',
 // ---- the courthouse ----
 portraitsA:'Four portraits of the county\'s founders. Four stern men with big beards.',
 portraitsB:'The four portraits. The faces have moved one frame along, and the last one is a young woman in a 1950s collar.',
 clerkCounter:'The clerk\'s counter. Stacks of records, the paper very white.',
 copier:'A copier, warm. It smells like toner.',
 bulletin:'A bulletin board: a quilt raffle, a lost dog, a 4-H sale. A flyer for a dance with no date.',
 hallFlag:'The state flag and the county seal.',
 bench:'A long wooden bench, polished by a century of waiting.',
 stairsDown:'Stairs down. A sign: DISPATCH · AUTHORIZED.',
 // ---- dispatch ----
 console:'The dispatch console: a radio, two screens, the 911 phone with its red light.',
 countyMap:'A county map. Pins in it, most of them years old.',
 coffee:'A coffee maker on a filing cabinet. The pot\'s always half full.',
 logbook:'The call log, a fat binder. Calls in pen, in neat handwriting.',
 steel:'A steel door. SWITCHBOARD · NO ENTRY. It\'s cold to touch.',
 steelShut:'The steel door won\'t open. Behind it, very faintly, something clicks.',
 steelQ:'Open the steel door?',steelClose:'Beyond it is somewhere you can\'t walk back out of easily. (Stand-in.)',
 clock:'A wall clock. It ticks loud enough to count.',
 stairsUp:'Stairs back up to the hall.',
 // ---- the switchboard room ----
 board:'An old cord switchboard, the whole wall of it. Every jack lit.',
 cords:'Phone cord, coiled and coiled, warm like something asleep.',
 rag:'A yellow rag on a hook.',
 sheet:'Something taped inside the board\'s panel. (Stand-in.)',
 // ---- the gym ----
 bleachers:'The bleachers. GO PRONGHORNS painted on the top row.',
 scoreboard:'The scoreboard. HOME 0, GUEST 0, and the clock stopped at 2:00.',
 stage:'The stage. A velvet curtain the school couldn\'t afford.',
 floorDay:'The floor shines. Swept very clean.',
 banner:'A banner: STATE 1987. And felt pennants all along the wall.',
 hoop:'A basketball hoop, its net torn.',
 // ---- the trailer ----
 tStove:'A two-burner stove. A kettle.',
 tSink:'A sink. One cup, one plate, one fork.',
 tFridge:'The fridge, covered in photos: a girl in a Pronghorns sweatshirt, a prom, a graduation. All on the same white paper.',
 tCouch:'A couch with a crocheted throw.',
 tScanner:'A police scanner on the table, turned low. It mutters.',
 tBed:'A bed, made very neatly.',
 tWindow:'A window. Sagebrush, and the wind.',
 // ---- the reservoir road ----
 sage:'Sagebrush, and the smell of it when the wind breaks a branch.',
 marker:'A mile marker: 7.',
 guard:'A cattle guard, rattling under nothing.',
 ramp:'A boat ramp, concrete, going down into dry mud.',
 basin:'The reservoir. Dry since 2002. Cracked mud as far as the far bank.',
 buoy:'A buoy lying on its side in the dirt: NO WAKE.',
 embank:'The dam\'s embankment, riprap and dead grass.',
 lakeSign:'A sign: SAGE RESERVOIR · BOAT LAUNCH. Bullet holes in the B.',
 // ---- out of order (stand-in): a call that comes in before its moment ----
 earlyCall:['The 911 line lights.',['CAMILLA','Sage County 911, what\'s your emergency?'],
  'A woman\'s voice, calm: "The lake\'s in the wrong place. It\'s up by the road. I can see the water from my car."','The line goes dead.'],
 settleCall:'The wind drops. For one second you could swear you hear water lapping, close to the road.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  dot:[{g:['CAMILLA','I\'m Camilla. Camilla Ross. Night dispatch.']},['CAMILLA','Stand-in line.']],
  brodie:[['SHERIFF BRODIE','Hank Brodie. Sheriff. You\'re not from here.'],['SHERIFF BRODIE','Stand-in line.']],
  marla:[['MARLA','Marla Voss, county clerk. Records are public. Mostly.'],'She wipes her black fingertips on a rag. It doesn\'t help.',['MARLA','Stand-in line.']],
  ruthie:[['RUTHIE','Ruthie. Thirty-one years on that console.'],'Her beehive doesn\'t move when she turns her head.',['RUTHIE','Stand-in line.']],
  wes:[['WES','Coffee\'s free if you don\'t complain about it.'],['WES','Stand-in line.']],
  tammy:[['TAMMY','Sit anywhere. Not that booth, it\'s Lyle\'s.'],['TAMMY','Stand-in line.']],
  lyle:[['LYLE','Lyle. Co-op.'],'He doesn\'t take the earmuffs off to talk.',['LYLE','Stand-in line.']],
  earl:[['EARL','Earl. I do the floors.'],'His key ring clanks like a tambourine.',['EARL','Stand-in line.']],
  brynn:[['BRYNN','I\'m Brynn. I\'m eleven.'],['BRYNN','Stand-in line.']],
  shirley:[['SHIRLEY','Shirley. I run the court. This is Deputy.'],'The ferret on her shoulder looks at {first} like {first.they} owe it money.',['SHIRLEY','Stand-in line.']],
  hand:'A ranch hand, chewing a toothpick, watching the weather like it owes him money.',
  oldman:'An old man at the counter. "Wind\'ll quit in June."',
  student:'A kid in a letter jacket. "You lost?"',
  dancer:'Someone in a pallid mask. They don\'t turn their head.',
  tatters:'Nobody there. Just the wind in the sheets.'
 }
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 014, Card; spec 027, The card): LANTERN 04, the black folder. The board adds AGENCY CASE ·.
const caseCard={file:4,title:'CALLBACK',town:'ANTLER FLATS',place:'ANTLER FLATS, WY',
 hook:['A photo nobody pinned.','She\'s been gone since February.'],pin:'#7a1a18'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1, 2 day 2, 3 night 2. Part A's stand-in turns are at the rental car.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';

// The creep (spec 027: at least as far along as the most-crept regular case closed before it). Each Season 2 regular
// case's strength from its spec; this case sits one step past the most-crept one closed, and never below middle.
const CREEP=['early','earlyMid','middle','midLate','late'];
const CASE_CREEP={'still-life':0,'sunrise-service':1,'golden-years':2,'high-water':2,'phase-four':3,'ghost-light':4};
function creepLevel(){let top=-1;try{const s=loadSeason();for(const id in CASE_CREEP)if(s.cases&&s.cases[id]&&s.cases[id].state==='closed')top=Math.max(top,CASE_CREEP[id])}catch(e){}
 return CREEP[Math.max(2,Math.min(4,top+1))]}

// ================= MAPS =================
// Every map is drawn by cases/lantern-04-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'm' thaw mud and dead grass, 'g' wet brown grass, 'a' asphalt,
// ',' concrete, 'v' gravel, 'h' sagebrush flats, 'b' the dry reservoir's cracked mud, 'r' the county road's gravel;
// inside: 'n' linoleum, 'e' marble, 'c' carpet tile, 'w' gym floor, 'q' bare concrete.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.L04A,creep:creepLevel()}}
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

// ---- MAIN STREET (48 x 32) ----
// Rows 0-2 the plains and a snowy ridge; the north side (rows 3-9): the courthouse, the café, the Antler, the co-op's
// elevator; the sidewalk (10), Main Street (11-13), the sidewalk (14). South: the high school and its lot (x 1-15), a
// walk down at x 16-17, the trailer court's drive (x 18-19) and lane (rows 20-21) with four trailers on its north side;
// the field south of the lane; the fence (29) and the plains (30-31). West: the county road to the reservoir.
function buildTown(){const N=isNight(),M=blank('town','MAIN STREET',48,32,'m');M.alpha=.9;M.warm='#ffd8a0';
 block(M,0,0,48,3);put(M,'skyline',0,0,48,3,{walk:1});
 lay(M,0,10,48,1,',');lay(M,0,11,48,3,'a');lay(M,0,14,48,1,',');lay(M,0,15,18,1,'g');
 // the north side
 put(M,'courthouse',1,3,15,7);lookAll(M,row(1,9,15),TEXT.courthouse);door(M,8,9,'courthouse',10,10,'up');
 M.O['6,9']=look(TEXT.chalk);
 put(M,'cafe',17,3,8,7);lookAll(M,row(17,9,8),N&&ph()===3?TEXT.cafeShut:TEXT.cafe);
 if(ph()===3){open(M,20,9);bounceDir(M,['20,9'],TEXT.cafeShut,'down')}else door(M,20,9,'cafe',8,8,'up');
 M.O['23,9']=look(TEXT.payphone);
 put(M,'bar',26,3,6,7);lookAll(M,row(26,9,6),TEXT.bar);open(M,28,9);bounceDir(M,['28,9'],N?TEXT.barNight:TEXT.barShut,'down');
 put(M,'coop',33,3,14,7);lookAll(M,row(33,9,14),TEXT.coop);open(M,37,9);bounceDir(M,['37,9'],TEXT.coopShut,'down');
 // street lights, old snow, the flagpole, bare cottonwoods
 for(const[x,y]of[[16,10],[32,10],[11,14],[26,14],[44,14]]){put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)}
 for(const[x,y,w]of[[3,14,2],[40,10,2],[30,14,2]]){put(M,'snowbank',x,y,w,1);lookAll(M,row(x,y,w),TEXT.snowbank)}
 // the high school, its lot and the flagpole
 put(M,'school',1,16,15,7);lookAll(M,row(1,22,15),N?TEXT.schoolNight:TEXT.school);door(M,8,22,'gym',10,10,'up');
 lay(M,1,23,15,4,'a');put(M,'flagpole',13,23);M.O['13,23']=look(TEXT.flag);
 lay(M,16,15,2,12,',');
 // the trailer court
 lay(M,18,15,2,7,'v');lay(M,18,20,29,2,'v');
 [21,27,33,39].forEach((x,i)=>{put(M,'trailer',x,16,5,4,{v:i,own:i===2});lookAll(M,row(x,19,5),i===2?TEXT.camillaTrailer:TEXT.trailer);
  if(i===2)door(M,x+2,19,'trailer',7,6,'up');else{open(M,x+2,19);bounceDir(M,[(x+2)+',19'],TEXT.trailerShut,'down')}});
 put(M,'courtsign',20,22);M.O['20,22']=look(TEXT.trailerCourt);
 for(const x of[24,30]){put(M,'propane',x,23,2,1);lookAll(M,row(x,23,2),TEXT.propane)}
 put(M,'clothesline',35,25,4,1);lookAll(M,row(35,25,4),TEXT.clothes);
 put(M,'dumpster',42,23,2,1);lookAll(M,row(42,23,2),TEXT.dumpster);
 for(const[x,y]of[[3,27],[19,26],[27,27],[45,26],[46,15]]){put(M,'cottonwood',x,y);M.O[x+','+y]=look(TEXT.tree)}
 put(M,'fence',0,29,48,1,{walk:1});block(M,0,29,48,3);lookAll(M,row(0,29,48),TEXT.fence);
 // the rental car on Main Street: it moves the day on (part A's stand-in for the story's turns)
 put(M,'car',22,13,3,1,{tint:'#7a8a6a'});[22,23,24].forEach(x=>M.O[x+',13']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // west: the county road to the reservoir; east: the highway (not yet)
 M.warps['0,11']=M.warps['0,12']=M.warps['0,13']=()=>goTo('reservoir',38,12,'left');
 bounceDir(M,['47,11','47,12','47,13'],TEXT.highway,'left');
 const NP=[];
 if(ph()===0)NP.push({id:'brodie',x:10,y:10,dir:'down'},{id:'shirley',x:31,y:21,dir:'left'},{id:'f1',x:30,y:10,dir:'down',talkAs:'hand'},{id:'f3',x:12,y:24,dir:'right',talkAs:'student'});
 else if(ph()===1)NP.push({id:'brodie',x:12,y:12,dir:'left'},{id:'tatters',x:46,y:21,dir:'left',talkAs:'tatters'});
 else if(ph()===2)NP.push({id:'lyle',x:38,y:10,dir:'down'},{id:'shirley',x:24,y:21,dir:'down'},{id:'brynn',x:15,y:14,dir:'right'},{id:'f1',x:4,y:12,dir:'right',talkAs:'hand'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- THE BLUEBIRD CAFÉ (16 x 10) ----
function buildCafe(){const M=room('cafe','THE BLUEBIRD CAFÉ',16,10,'n',{alpha:.72,warm:'#ffe0b0'});
 put(M,'menuboard',2,0,5,3,{walk:1});lookAll(M,row(2,2,5),TEXT.cMenu);put(M,'passthru',8,0,3,3,{walk:1});lookAll(M,row(8,2,3),TEXT.cKitchen);
 put(M,'wallphone',13,0,1,3,{walk:1});M.O['13,2']=look(TEXT.cPhone);
 put(M,'counter',1,4,8,1);lookAll(M,row(1,4,8),TEXT.cCounter);put(M,'piecase',9,4,1,1);M.O['9,4']=look(TEXT.cPie);
 put(M,'stools',1,5,8,1,{walk:1});
 for(const y of[3,6]){put(M,'booth',11,y,4,2);lookAll(M,row(11,y,4).concat(row(11,y+1,4)),TEXT.cBooth)}
 door(M,8,9,'town',20,10,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'wes',x:10,y:3,dir:'down'},{id:'tammy',x:12,y:5,dir:'left'},{id:'f2',x:4,y:5,dir:'up',talkAs:'oldman'});
 else if(ph()===1)NP.push({id:'tammy',x:10,y:5,dir:'down'});
 else NP.push({id:'wes',x:10,y:3,dir:'down'},{id:'brynn',x:13,y:5,dir:'left'},{id:'lyle',x:3,y:5,dir:'up'});
 M.npcs=folkOf(NP);return M}

// ---- THE COURTHOUSE HALL (20 x 12) ----
// The four portraits on the back wall are the changed room (spec 026, tool 1): state 'a' and 'b'. The stairs down to
// dispatch at (16-17, 2); the front door (10, 11).
function buildCourthouse(){const M=room('courthouse','THE COURTHOUSE',20,12,'e',{alpha:.76,warm:'#ffe4b8'}),B=mapState('courthouse')==='b';
 put(M,'bulletin',1,0,2,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.bulletin);
 put(M,'portraits',4,0,11,3,{walk:1,changed:B});lookAll(M,row(4,2,11),B?TEXT.portraitsB:TEXT.portraitsA);
 put(M,'stairsdown',16,0,2,3,{walk:1});door(M,16,2,'dispatch',8,8,'up');door(M,17,2,'dispatch',8,8,'up');M.O['15,2']=M.O['18,2']=look(TEXT.stairsDown);
 put(M,'clerkcounter',2,6,6,1);lookAll(M,row(2,6,6),TEXT.clerkCounter);put(M,'copier',1,4);M.O['1,4']=look(TEXT.copier);
 put(M,'hallbench',12,7,4,1);lookAll(M,row(12,7,4),TEXT.bench);put(M,'flagstand',18,4);M.O['18,4']=look(TEXT.hallFlag);
 // leaving by the front door: the portraits change while you're out (stand-in trigger; part B sets the real one)
 open(M,10,11);M.warps['10,11']=async()=>{StudioShift.set(shiftS(),'courthouse',B?'a':'b');await goTo('town',8,10,'down')};
 M.npcs=folkOf(isNight()?[]:[{id:'marla',x:8,y:5,dir:'down'}]);
 return M}

// ---- DISPATCH (16 x 10), the courthouse basement ----
function buildDispatch(){const N=isNight(),M=room('dispatch','DISPATCH',16,10,'c',{alpha:N?.62:.8,warm:'#e8f0ff'});
 put(M,'countymap',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.countyMap);put(M,'wallclock',5,0,1,3,{walk:1});M.O['5,2']=look(TEXT.clock);
 put(M,'console',4,3,8,1);lookAll(M,row(4,3,8),TEXT.console);
 put(M,'logtable',1,5,2,1);lookAll(M,['1,5','2,5'],TEXT.logbook);put(M,'coffeepot',14,4);M.O['14,4']=look(TEXT.coffee);
 put(M,'steeldoor',13,0,1,3,{walk:1,ajar:ph()===3});M.O['12,2']=M.O['14,2']=look(TEXT.steel);open(M,13,2);
 M.warps['13,2']=async()=>{if(ph()!==3){await said(TEXT.steelShut);G.dir='down';await stepBack();return}
  const r=await askNotYet(TEXT.steelQ+' '+TEXT.steelClose,TEXT.turnOpts);if(r!==0){G.dir='down';await stepBack();return}
  await goTo('switchboard',7,8,'up')};
 door(M,8,9,'courthouse',16,3,'down');
 const dot={id:'dot',x:7,y:4,dir:'up',talk:async()=>{
  // out of order (spec 026, tool 4), a stand-in: on night 1 the lake call comes in before its moment
  if(ph()===1&&!StudioShift.isEarly(shiftS(),'lakecall')&&!StudioShift.settled(shiftS(),'lakecall')){await earlyScene('lakecall',()=>play(TEXT.earlyCall));return}
  await play(TEXT.folk.dot)}};
 M.npcs=folkOf(N?[dot]:[{id:'ruthie',x:7,y:4,dir:'up'}]);
 return M}

// ---- THE SWITCHBOARD ROOM (14 x 10), night 2 only, behind dispatch's steel door ----
function buildSwitchboard(){const M=room('switchboard','THE SWITCHBOARD ROOM',14,10,'q',{alpha:.5,warm:'#fff0c0',light:'night',creep:'late'});
 put(M,'switchboard',1,0,10,3,{walk:1});lookAll(M,row(1,2,10).filter(k=>k!=='6,2'),TEXT.board);M.O['6,2']=look(TEXT.sheet);
 put(M,'raghook',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.rag);
 put(M,'cords',2,5,2,2,{v:0});put(M,'cords',10,4,2,2,{v:1});put(M,'cords',5,7,2,1,{v:2});
 lookAll(M,['2,5','3,5','2,6','3,6','10,4','11,4','10,5','11,5','5,7','6,7'],TEXT.cords);
 door(M,7,9,'dispatch',13,3,'down');
 return M}

// ---- THE GYM (20 x 12) ----
function buildGym(){const N=isNight(),M=room('gym','THE GYM',20,12,'w',{alpha:N?.6:.8,warm:'#f0f0d8'});
 put(M,'bleachers',1,0,11,3,{walk:1});lookAll(M,row(1,2,11),TEXT.bleachers);put(M,'scoreboard',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.scoreboard);
 put(M,'stage',15,0,4,5);lookAll(M,row(15,5,4).concat(['14,3','14,4']),TEXT.stage);
 put(M,'hoop',1,5,1,1);M.O['1,5']=look(TEXT.hoop);put(M,'courtlines',1,3,14,8,{walk:1});
 door(M,10,11,'town',8,23,'down');
 const NP=[];
 if(!N)NP.push({id:'earl',x:4,y:8,dir:'right'},{id:'f3',x:12,y:7,dir:'left',talkAs:'student'});
 else NP.push({id:'d1',x:5,y:5,dir:'down',talkAs:'dancer',mask:1},{id:'d2',x:8,y:6,dir:'left',talkAs:'dancer',mask:1},{id:'d3',x:11,y:5,dir:'down',talkAs:'dancer',mask:1},{id:'d4',x:7,y:8,dir:'up',talkAs:'dancer',mask:1},{id:'d5',x:12,y:8,dir:'left',talkAs:'dancer',mask:1});
 M.npcs=folkOf(NP);return M}

// ---- CAMILLA'S TRAILER (14 x 8) ----
function buildTrailer(){const M=room('trailer','CAMILLA\'S TRAILER',14,8,'n',{alpha:.7,warm:'#ffe0b0'});
 put(M,'twin',1,0,2,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.tWindow);
 put(M,'kstove',3,3);M.O['3,3']=look(TEXT.tStove);put(M,'ksink',4,3);M.O['4,3']=look(TEXT.tSink);put(M,'tfridge',5,3);M.O['5,3']=look(TEXT.tFridge);
 put(M,'scantable',3,5,2,1);lookAll(M,['3,5','4,5'],TEXT.tScanner);put(M,'couch',7,3,3,1);lookAll(M,row(7,3,3),TEXT.tCouch);
 put(M,'tbed',10,3,3,2);lookAll(M,['10,3','11,3','12,3','10,4','11,4','12,4'],TEXT.tBed);
 door(M,7,7,'town',35,20,'down');
 M.npcs=folkOf(isNight()?[]:[{id:'dot',x:6,y:5,dir:'down'}]);
 return M}

// ---- THE RESERVOIR ROAD (40 x 24) ----
// Rows 0-2 the sky and a far ridge; sagebrush flats (3-10) with a fence and a mile marker; the county road (11-13) east
// back to town; the embankment (14) with the boat ramp at x 18-19; the dry reservoir (15-21); the far bank (22-23).
function buildReservoir(){const N=isNight(),M=blank('reservoir','THE RESERVOIR ROAD',40,24,'h');M.alpha=.96;M.warm='#ffd8a0';
 block(M,0,0,40,3);put(M,'skyline',0,0,40,3,{walk:1,far:1});
 lay(M,0,11,40,3,'r');put(M,'wirefence',0,10,40,1,{walk:1});lookAll(M,row(0,10,40),TEXT.fence);block(M,0,10,40,1);open(M,22,10);M.O['30,10']=look(TEXT.guard);
 put(M,'milemarker',10,14);M.O['10,14']=look(TEXT.marker);put(M,'cattleguard',30,11,1,3,{walk:1});
 put(M,'embank',0,14,40,1,{walk:1});block(M,0,14,10,1);block(M,11,14,7,1);block(M,20,14,20,1);lookAll(M,row(0,14,40).filter(k=>k!=='18,14'&&k!=='19,14'),TEXT.embank);
 lay(M,18,14,2,3,',');put(M,'ramp',18,14,2,3,{walk:1});M.O['17,14']=M.O['20,14']=look(TEXT.ramp);
 lay(M,0,15,40,7,'b');lay(M,18,15,2,2,',');put(M,'basin',0,15,40,9,{walk:1});block(M,0,22,40,2);lookAll(M,row(0,22,40),TEXT.basin);
 put(M,'buoy',25,18);M.O['25,18']=look(TEXT.buoy);put(M,'lakesign',21,14);M.O['21,14']=look(TEXT.lakeSign);
 for(const[x,y]of[[3,5],[8,7],[15,4],[27,6],[34,8],[5,9],[36,4]]){put(M,'sagebush',x,y);M.O[x+','+y]=look(TEXT.sage)}
 lookAll(M,row(0,2,40),TEXT.sage);
 M.warps['39,11']=M.warps['39,12']=M.warps['39,13']=()=>goTo('town',1,12,'right');
 bounceDir(M,['0,11','0,12','0,13'],TEXT.roadWest,'right');
 M.npcs=folkOf(ph()===2?[{id:'f1',x:14,y:9,dir:'down',talkAs:'hand'}]:[]);
 return M}

const MAPS={town:buildTown,cafe:buildCafe,courthouse:buildCourthouse,dispatch:buildDispatch,switchboard:buildSwitchboard,
 gym:buildGym,trailer:buildTrailer,reservoir:buildReservoir};

// ================= SHIFTS (spec 026) =================
// Changed room: the courthouse's portraits ('a', 'b'). Garble: Camilla's own name, and the lead card at low SAN
// (garble:true). Out of order: the lake call (earlyScene 'lakecall' on night 1, settled at the reservoir from day 2).
// No wrong doors or loops: every map links back to Main Street by an ordinary door. Hub: Main Street, where the car is.
const SHIFTS={states:{courthouse:['a','b']},hub:'town',goals:['town'],garble:true,exits:{},
 links:[['town','cafe'],['town','courthouse'],['courthouse','dispatch'],['dispatch','switchboard'],['town','gym'],['town','trailer'],['town','reservoir']]};
// the out-of-order call's real moment (stand-in): the reservoir, from day 2
async function onArea(){if(G.map==='reservoir'&&ph()>=2&&StudioShift.isEarly(shiftS(),'lakecall')){settleScene('lakecall',TEXT.phase[ph()]);await said(TEXT.settleCall)}}

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'town',23,12,'up')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',23,12,'up')});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'town',23,12,'up')});
 return o}
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing at a rest area at dawn) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L04A.restarea});
 G.flags.ph=0;G.mode='world';goMap('town',23,12,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// An agency case (spec 009, step 3): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines.
// Closing it never raises closed (case-board.js). Part A has no ending yet: the Dev map menu's Dev: finish case closes it
// through the real debrief, as a stand-in. Marks (spec 025, step 7): empty until part B; partB tells the build check.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'lantern-04',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:{},
 get place(){return window.L04A&&L04A.restarea},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,onArea,
 portraits:name=>window.L04A.portraits[name]||null,items:{},next:caseNext,loot:['coffee','energy','bandage','painkillers','roadflare'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Hold your hat.']]},
  stories:[{name:'A gas leak',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Gas. Good.']]},{name:'A records audit',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','Paperwork. Good.']]}],weak:{name:'Wind damage',pass:[]}}});
})();
