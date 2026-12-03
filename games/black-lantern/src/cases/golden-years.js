// Black Lantern · cases/golden-years.js
// CASE: Golden Years (FILE 09), Saguaro Wells, Arizona, a desert retirement town in late May (spec 030).
// Season 2, regular slot R3. A quiet case: the agents pose as a family touring Desert Rose Care Center for a parent.
// Part A (Dec 3, 2026): the card, every map (Saguaro Wells' strip with the pharmacy, the diner, the golf-cart dealer, the
// motel and Desert Rose's front; Desert Rose's lobby and front desk, the owner's office and the dining room; the
// memory-care hall with its eight residents' rooms, the nurses' station and the TV lounge; the courtyard with its dry
// fountain; and, by day only, the west side street with Edna's daughter's house and Ruben's apartment block, and their
// rooms), the townsfolk and residents on the map and in the dialog box, Big Hat's own briefing place, and stand-in
// scripts so every map walks and every door and turn of the day goes where it should. Four rooms on the hall are changed
// rooms (spec 026, tool 1): each has its everyday state 'a' and its past-room state 'b'. Stand-in triggers: room 104 is
// in its past state from the start, and the other three change at night and come back by day. No clues, fights or story
// yet: those are part B, written from the secret case file, which also sets the rooms' real triggers. The finale area
// is part B too.
// Art is cases/golden-years-art.js (window.GYA), loaded right after this file. Needs engine.js, field.js, shifts.js and
// creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. Take the tour of Desert Rose. When you\'re ready, wait at the motel for Ruben\'s shift.',
  'Night 1. Ruben\'s shift. He lets you onto the hall.',
  'Day 2. The office, the families and the town. The car waits at the motel for the last night.',
  'Night 2. Saturday night on the hall. (The rest comes with the story.)'],
 phase:['DAY 1 · FRIDAY','NIGHT 1 · FRIDAY','DAY 2 · SATURDAY','NIGHT 2 · SATURDAY'],
 // ---- the briefing (stand-in) ----
 open1:'THURSDAY · 7:48 PM · 101°F',
 open2:'A text from an unlisted number: "HWY 85. MILE 41. THE DATE SHAKE STAND."',
 brief:['A date-shake stand shut for the night, its sign hand-painted. A cooler hums. The town\'s lights are a long way off.',
  ['BIG HAT','Agent {code}. Pull up a crate. Shake\'s on me if the cooler\'s still cold.'],
  ['BIG HAT','Saguaro Wells, Arizona. Golf carts and stucco. A care home on the edge of it.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'home',label:'Desert Rose',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Desert Rose Care Center.'},
  {id:'rooms',label:'The rooms',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the hall.'},
  {id:'edna',label:'Edna',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Edna Faye Collins.'},
  {id:'aide',label:'The night aide',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: Ruben Ochoa.'}],
 brief2:[['BIG HAT','You\'re a family shoppin\' for a home for Mama. Look sad and ask about the pudding.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'GOLDEN YEARS (stand-in). Walk Saguaro Wells with A. The car at the motel moves the day on. START for your notebook.',
 // ---- doors, the car and the days ----
 shutNight:'Dark inside. Locked for the night.',
 officeNight:'The office door. Locked, and the blinds are down.',
 westNight:'The road to the west side. Nobody you need is up this late. Come back by day.',
 desert:'The road runs out into the desert. Nothing out there but heat. Not yet.',
 westEnd:'The street dead-ends in a wash. Not that way.',
 car:'The rental car. The seats are hot enough to cook on.',
 carOpt:{wait1:'Wait for Ruben\'s shift',sleep:'Call it a night',wait2:'Wait for Saturday night'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait at the motel for Ruben\'s shift?',wait1Close:'The pharmacy, the diner and the cart dealer close for the night.',
 wait1:['The sun goes down red behind the mountains. The heat doesn\'t go anywhere.','At eleven, Ruben texts: SIDE DOOR. NOW.'],
 sleepQ:'Call it a night?',sleepClose:'Ruben\'s shift ends.',
 sleep:['You sleep at the Desert Star with the air conditioner rattling like a tin can.','Saturday comes up white and hot.'],
 wait2Q:'Wait for Saturday night?',wait2Close:'The front office and the pharmacy close, and won\'t open again by day.',
 wait2:['The golf carts go home. The sprinklers come on along the course.','At eleven, Desert Rose is dark except for the hall.'],
 night2:'Stand-in: the last night comes with the story.',
 // ---- Saguaro Wells ----
 drug:'SAGUARO DRUG. Prescriptions, ice cream and orthopedic shoes.',
 drugNight:'SAGUARO DRUG. A light on in the back.',
 diner:'CHOLLA DINER. The early-bird special starts at three-thirty.',
 dinerNight:'CHOLLA DINER. Chairs up on the tables.',
 carts:'FAIRWAY CARTS. New, used, and custom paint jobs.',
 cartsNight:'FAIRWAY CARTS. The carts are chained up for the night.',
 cart:'A golf cart on the lot. A price on the windshield in grease pencil.',
 motel:'DESERT STAR MOTEL. Color TV, pool, weekly rates.',
 motelDoor:'Your room. The air conditioner drips on the step.',
 motelRoom:'Somebody else\'s room. A TV going behind the curtain.',
 poleSign:'DESERT STAR MOTEL. Half the star\'s bulbs are out.',
 rose:'DESERT ROSE CARE CENTER. One story, stucco, built around a courtyard.',
 roseSign:'A sign on a stone base: DESERT ROSE CARE CENTER · A CARING COMMUNITY.',
 roseNight:'DESERT ROSE. The front is dark. A light in the side door.',
 townSign:'SAGUARO WELLS · WHERE LIFE IS A HOLE IN ONE.',
 busBench:'A bus bench. The ad on its back has been painted over.',
 green:'The golf course. Somebody\'s watering the fairway in May.',
 flag:'A flag on the green. Number 9.',
 trap:'A sand trap, raked smooth.',
 saguaro:'A saguaro, taller than a house and older than the town.',
 paloverde:'A palo verde. Green all the way out to the bark.',
 pot:'A potted cactus. Somebody put a little hat on it.',
 lamp:'A street light. Moths around it.',
 // ---- Desert Rose: lobby ----
 frontDesk:'The front desk. A sign-in book, a bell, a vase of silk roses.',
 activities:'ACTIVITIES: BINGO TUES · CHAIR YOGA WED · SING-ALONG FRI · MOVIE SUN.',
 painting:'A painting of the desert at sunset. The yellow in it has gone sickly, like an old bruise.',
 birdcage:'A canary in a cage. It doesn\'t sing.',
 ficus:'A silk ficus. Dusty.',
 cooler:'A water cooler. Paper cones.',
 couch:'A couch nobody sits on.',
 lobbyChair:'A padded chair by the window.',
 hallDoor:'Double doors to the memory-care hall. A keypad beside them.',
 // ---- the office ----
 ownerDesk:'The owner\'s desk. Everything on it lined up square.',
 files:'Filing cabinets. Locked.',
 safe:'A small safe under the window.',
 license:'A state license in a frame.',
 trophy:'A golf trophy. Second place.',
 blinds:'Blinds, shut.',
 // ---- the dining room ----
 diningTable:'A table set for four. Sippy cups and cloth napkins.',
 hatch:'The kitchen hatch. Something with gravy.',
 mealCart:'A meal cart. Trays under covers.',
 bingo:'A bingo board. B-4 is stuck lit.',
 // ---- the hall ----
 station:'The nurses\' station. A call board, a monitor, a coffee mug that says WORLD\'S OKAYEST NURSE.',
 placard:'A name plate beside the door.',
 memBox:'A memory box by the door: photos, a ribbon, a little shoe.',
 drawings:'Residents\' drawings taped up. Every sun is colored the same yellow.',
 tv:'The lounge TV. A game show nobody\'s winning.',
 tvNight:'The lounge TV. The screen is pale and empty.',
 afghan:'An armchair with a yellow afghan folded over it.',
 armchair:'An armchair, worn in the shape of one person.',
 sideTable:'A side table. A lamp, large-print magazines.',
 nightLight:'A night light low on the wall.',
 courtDoor:'The glass door to the courtyard.',
 // ---- the residents' rooms ----
 hbed:'A hospital bed, made tight.',
 dresser:'A dresser. Framed photos, a hairbrush, a pill organizer.',
 roomWindow:'A window onto the courtyard. Blinds half down.',
 photos:'Photos on the wall. Weddings, babies, a dog.',
 recliner:'A recliner by the window.',
 // ---- the past rooms (stand-ins, plain) ----
 range:'A range with chrome trim. A kettle on the back burner, cold.',
 icebox:'A round-shouldered refrigerator. It hums.',
 dinette:'A dinette set, red vinyl and chrome. Two places set.',
 cookieJar:'A cookie jar shaped like a hen.',
 kitchenClock:'A starburst clock. It says ten past four.',
 sink50:'A deep sink. A dish rag folded over the edge.',
 calendar50:'A calendar from a feed store. The year is 1955.',
 chalkboard:'A chalkboard. Sums, and the alphabet in a neat hand.',
 schoolDesk:'A school desk with an inkwell.',
 teacherDesk:'The teacher\'s desk. An apple on it.',
 globe:'A globe. Some of the countries aren\'t there anymore.',
 flag48:'A flag on a pole. Count the stars.',
 stove:'A pot-belly stove. Cold.',
 ticket:'A ticket window with a brass grille. Nobody behind it.',
 departures:'A board of departures. TUCSON, EL PASO, PHOENIX, BARSTOW.',
 depotClock:'A big station clock. The second hand doesn\'t move.',
 depotBench:'A long wooden bench, polished by waiting.',
 lockers:'Coin lockers. One key missing.',
 suitcase:'A suitcase with a tag on the handle. No name on the tag.',
 console:'A console TV. A variety show, the color too orange.',
 couch70:'A plaid couch with plastic on the cushions.',
 lavaLamp:'A lava lamp, slow and yellow.',
 owl:'A macramé owl on the wall.',
 hifi:'A hi-fi cabinet. A record waiting on the turntable.',
 // ---- the west side ----
 joyceHouse:'A stucco house with a clay tile roof. Rock garden, no lawn.',
 joyceCar:'A sedan with a sunshade in the windshield.',
 apts:'PALO VERDE APARTMENTS. Two stories, a pool that\'s been drained.',
 aptDoor:'An apartment door. A wreath of plastic chilies.',
 rubenDoor:'Apartment 3. A welcome mat and a pair of work shoes.',
 mailbox:'A mailbox.',
 wash:'A dry wash at the end of the street.',
 // ---- the west side rooms ----
 sofa:'A sofa with an afghan on the back.',
 joyceTV:'A TV, turned off. A remote taped so the buttons can\'t be pushed by mistake.',
 boxes:'Cardboard boxes, taped shut, a name on each in marker.',
 joycePhotos:'Family photos up the wall, oldest at the top.',
 mattress:'A bed, made. Military corners.',
 kitchenette:'A kitchenette. Two of everything.',
 scrubs:'Scrubs on a hook, washed and folded over.',
 ac:'A window air conditioner, rattling.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  ruben:[['RUBEN','Ruben. Ruben Ochoa. I\'m on nights.'],['RUBEN','Stand-in line.']],
  lusk:[['MR. LUSK','Dwayne Lusk. I own this place. Welcome to the family!'],'His smile is very white and very wide.',['MR. LUSK','Stand-in line.']],
  kemp:[['NURSE KEMP','Dottie Kemp, day nurse. Visitors sign in at the desk.'],['NURSE KEMP','Stand-in line.']],
  crystal:[['CRYSTAL','Hi! Welcome to Desert Rose! I\'m Crystal!'],'Her glasses have more rhinestones than a rodeo.',['CRYSTAL','Stand-in line.']],
  joyce:[['JOYCE','Joyce Pell. Edna\'s my mother.'],['JOYCE','Stand-in line.']],
  walt:[['MR. ABERNATHY','Walt Abernathy. Navy. Don\'t call me sir, I worked for a living.'],['MR. ABERNATHY','Stand-in line.']],
  inez:[['MRS. DUARTE','Inez Duarte. You have a kind face. Sit.'],['MRS. DUARTE','Stand-in line.']],
  hap:[['HAP','Hap Sorensen. You play? Tee time\'s at seven.'],['HAP','Stand-in line.']],
  lorraine:[['MISS TIBBS','Lorraine Tibbs. Miss Saguaro County, 1952.'],'She adjusts her tiara. She means it.',['MISS TIBBS','Stand-in line.']],
  earl:[['MR. BANKS','Earl Banks. Pleased to meet you.'],['MR. BANKS','Stand-in line.']],
  soto:[['MR. SOTO','Ray Soto. I fill the prescriptions for half this town.'],['MR. SOTO','Stand-in line.']],
  bonnie:[['BONNIE','Hon, you look like you need pie.'],['BONNIE','Stand-in line.']],
  clint:[['CLINT','Clint Varner, Fairway Carts!'],'His hat is wider than his cart.',['CLINT','Stand-in line.']],
  crowd:'They nod, polite, and go back to their afternoon.',
  resident:'A resident in a cardigan smiles at you, and you smile back.',
  aide:'An aide with a meal cart. "Excuse me, coming through."'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 030, The card).
const caseCard={file:9,title:'GOLDEN YEARS',town:'SAGUARO WELLS',place:'CARE HOME · SAGUARO WELLS, AZ',
 hook:['The rooms on the hall change at night.','Edna went into hers and never came out.'],pin:'#e8a07a'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Friday afternoon), 1 night 1 (Ruben's shift), 2 day 2 (Saturday), 3 night 2 (spec 030, Day and
// night). Each turn waits for Go on / Not yet naming what closes; part A's stand-in is the rental car at the motel.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';

// ================= THE ROOMS ON THE HALL (spec 026, Changed room) =================
// Eight residents' rooms, 101 to 108, along the hall's back wall. Four are changed rooms, each with a past-room state
// 'b' drawn to fit the same room: 102 a schoolroom, 104 a 1950s kitchen, 106 a bus station, 107 a 1970s den. Part A's
// stand-in triggers: 104 is in its past state from the start (spec 030), and the other three are past rooms at night and
// everyday rooms by day. They change only on a turn of the day, while the party is at the motel, so never on screen.
const ROOMS=[101,102,103,104,105,106,107,108];
const DOORX={101:2,102:6,103:10,104:14,105:24,106:28,107:32,108:36};  // each room's door on the hall's back wall
const PAST={102:'school',104:'kitchen',106:'depot',107:'den'};
const SHIFTED=Object.keys(PAST).map(Number);
const setRooms=()=>{const S=shiftS();SHIFTED.forEach(n=>StudioShift.set(S,'r'+n,n===104||isNight()?'b':'a'))};

// ================= MAPS =================
// Every map is drawn by cases/golden-years-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'e' desert gravel, 'd' bare desert dirt, 'a' asphalt, ',' concrete,
// 'm' golf-course grass, 'n' linoleum, 'c' carpet, 'v' tile, 'w' wood floor; the past rooms: 'q' a 1950s checker floor,
// 'h' a schoolroom's oiled boards, 't' a bus station's terrazzo, 's' 1970s shag carpet.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.GYA,creep:'middle'}}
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
const plants=(M,k,list,t,o={})=>list.forEach(([x,y,a,v])=>{put(M,k,x,y,1,1,Object.assign({a:a|0,v:v|0},o));M.O[x+','+y]=look(t||TEXT[k])});
// the shift exits (spec 026): the changed rooms' doors, so the never-stranded walk is exact
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);M.warps[k]=f});

// ---- SAGUARO WELLS: the strip (56 x 22) ----
// Rows 0-2 the mountains and the sky; the north side rows 3-7, doors in row 7: Saguaro Drug, the Cholla Diner, Fairway
// Carts, the Desert Star Motel and Desert Rose at the east end. Row 8 the sidewalk (the motel's lot in front of it), the
// road rows 9-11, the far sidewalk row 12; desert landscaping below, and the golf course along the bottom.
// West: the road to the west side (by day). East: the desert.
function buildTown(){const N=isNight(),M=blank('town','SAGUARO WELLS',56,22,'e');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,56,8);lay(M,0,8,56,1,',');lay(M,29,8,12,1,'a');lay(M,0,9,56,3,'a');lay(M,0,12,56,1,',');lay(M,0,17,56,5,'m');
 put(M,'skyline',0,0,56,3,{walk:1});
 put(M,'drug',1,3,8,5,{walk:1,door:5});open(M,5,7);bounceDir(M,['5,7'],N?TEXT.drugNight:TEXT.drug,'down');lookAll(M,['2,7','3,7','7,7'],N?TEXT.drugNight:TEXT.drug);
 put(M,'diner',10,3,8,5,{walk:1,door:14});open(M,14,7);bounceDir(M,['14,7'],N?TEXT.dinerNight:TEXT.diner,'down');lookAll(M,['11,7','12,7','16,7'],N?TEXT.dinerNight:TEXT.diner);
 put(M,'carts',19,3,9,5,{walk:1,door:25});open(M,25,7);bounceDir(M,['25,7'],N?TEXT.cartsNight:TEXT.carts,'down');lookAll(M,['20,7','21,7','22,7','27,7'],N?TEXT.cartsNight:TEXT.carts);
 put(M,'cart',20,8,2,1,{tint:'#e8e2d4'});put(M,'cart',23,8,2,1,{tint:'#5a8aa0'});lookAll(M,['20,8','21,8','23,8','24,8'],N?TEXT.cartsNight:TEXT.cart);
 put(M,'motel',29,3,12,5,{walk:1});lookAll(M,['29,7','30,7'],TEXT.motel);
 [[32,2],[34,3],[36,4],[38,5],[40,6]].forEach(([x,n])=>M.O[x+',7']=look(TEXT.motelRoom));M.O['33,7']=look(TEXT.motelDoor);
 put(M,'polesign',28,8);M.O['28,8']=look(TEXT.poleSign);
 // the rental car on the motel's lot: it moves the day on (part A's stand-in for the story's turns)
 put(M,'car',33,8,3,1,{tint:'#c8c4bc'});[33,34,35].forEach(x=>M.O[x+',8']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // Desert Rose's front: stucco with a clay tile edge, a portico over the front door
 put(M,'rose',42,3,14,5,{walk:1,door:48});door(M,48,7,'lobby',10,10,'up');door(M,49,7,'lobby',11,10,'up');lookAll(M,['43,7','44,7','53,7','54,7'],N?TEXT.roseNight:TEXT.rose);
 put(M,'rosesign',44,8,3,1);lookAll(M,row(44,8,3),TEXT.roseSign);
 put(M,'lamp',9,8);put(M,'lamp',41,8);put(M,'lamp',18,12);put(M,'lamp',40,12);
 // the south side: the town sign, a bus bench, desert landscaping; the golf course with its flag and a sand trap
 put(M,'townsign',3,13,3,1);lookAll(M,row(3,13,3),TEXT.townSign);put(M,'bench',24,13,2,1);lookAll(M,['24,13','25,13'],TEXT.busBench);
 plants(M,'saguaro',[[8,14,3,0],[29,15,1,1],[46,14,3,2],[53,15,1,0]]);plants(M,'paloverde',[[15,15,1,0],[35,14,0,1],[50,16,1,2]]);
 plants(M,'pot',[[47,8],[51,8]]);
 put(M,'trap',20,19,4,2);lookAll(M,row(20,19,4).concat(row(20,20,4)),TEXT.trap);put(M,'flag',33,19);M.O['33,19']=look(TEXT.flag);
 put(M,'cart',42,18,2,1,{tint:'#e8e2d4'});lookAll(M,['42,18','43,18'],TEXT.cart);
 // west: the road to the west side (by day); east: the desert
 if(N)bounceDir(M,['0,9','0,10','0,11'],TEXT.westNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('westside',32,11,'left');
 bounceDir(M,['55,9','55,10','55,11'],TEXT.desert,'left');
 const NP=[];
 if(ph()===0)NP.push({id:'soto',x:4,y:8,dir:'down'},{id:'bonnie',x:13,y:8,dir:'down'},{id:'clint',x:26,y:8,dir:'left'},{id:'hap',x:44,y:18,dir:'left'},{id:'f1',x:37,y:12,dir:'down',talkAs:'crowd'});
 else if(ph()===2)NP.push({id:'soto',x:6,y:8,dir:'down'},{id:'clint',x:22,y:9,dir:'up'},{id:'f2',x:16,y:12,dir:'down',talkAs:'crowd'},{id:'bonnie',x:15,y:8,dir:'left'});
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom or side wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a0';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- DESERT ROSE: the lobby and the front desk (22 x 12) ----
// The double doors to the memory-care hall in the back wall (x 10-11), the owner's office off the left wall, the dining
// room off the right, the front doors to the street in the bottom wall.
function buildLobby(){const N=isNight(),M=room('lobby','DESERT ROSE',22,12,'v',{warm:'#e8f0d8'});
 open(M,10,2);open(M,11,2);M.warps['10,2']=()=>goTo('hall',19,7,'up');M.warps['11,2']=()=>goTo('hall',20,7,'up');put(M,'halldoors',10,0,2,3,{walk:1});M.O['9,2']=M.O['12,2']=look(TEXT.hallDoor);
 open(M,0,7);if(N)bounceDir(M,['0,7'],TEXT.officeNight,'right');else M.warps['0,7']=()=>goTo('office',10,5,'left');M.O['0,6']=look('The office door. A brass plate: D. LUSK, ADMINISTRATOR.');
 open(M,21,7);M.warps['21,7']=()=>goTo('dining',1,5,'right');M.O['21,6']=look('The dining room.');
 put(M,'frontdesk',2,4,5,1);lookAll(M,row(2,4,5),TEXT.frontDesk);
 put(M,'activities',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.activities);
 put(M,'painting',14,0,3,3,{walk:1});lookAll(M,row(14,2,3),TEXT.painting);
 put(M,'birdcage',19,3);M.O['19,3']=look(TEXT.birdcage);put(M,'ficus',20,3);M.O['20,3']=look(TEXT.ficus);put(M,'cooler',1,8);M.O['1,8']=look(TEXT.cooler);
 put(M,'sofa',13,6,3,1);lookAll(M,row(13,6,3),TEXT.couch);put(M,'chair',12,8,1,1,{col:'#8a6a7a'});put(M,'chair',16,8,1,1,{col:'#8a6a7a'});lookAll(M,['12,8','16,8'],TEXT.lobbyChair);
 put(M,'sidetable',14,8);M.O['14,8']=look(TEXT.sideTable);
 door(M,10,11,'town',48,8,'down');door(M,11,11,'town',49,8,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'crystal',x:4,y:3,dir:'down'},{id:'inez',x:15,y:7,dir:'up'});
 else if(ph()===2)NP.push({id:'crystal',x:4,y:3,dir:'down'},{id:'f2',x:8,y:8,dir:'left',talkAs:'crowd'});
 else NP.push({id:'ruben',x:9,y:4,dir:'down'});
 M.npcs=folkOf(NP);return M}
// ---- the owner's office, by day (12 x 8) ----
function buildOffice(){const M=room('office','THE OFFICE',12,8,'c',{light:'day'});
 open(M,11,5);M.warps['11,5']=()=>goTo('lobby',1,7,'right');
 put(M,'desk',5,4,2,1);lookAll(M,['5,4','6,4'],TEXT.ownerDesk);put(M,'files',1,3,2,1);lookAll(M,['1,3','2,3'],TEXT.files);
 put(M,'safe',9,3);M.O['9,3']=look(TEXT.safe);put(M,'license',4,0,2,3,{walk:1});lookAll(M,['4,2','5,2'],TEXT.license);
 put(M,'blinds',7,0,3,3,{walk:1});lookAll(M,['7,2','8,2','9,2'],TEXT.blinds);put(M,'trophy',1,6);M.O['1,6']=look(TEXT.trophy);
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'lusk',x:6,y:3,dir:'down'}]:[]);return M}
// ---- the dining room (18 x 10) ----
function buildDining(){const N=isNight(),M=room('dining','DINING ROOM',18,10,'n',{warm:'#e8f0d8'});
 open(M,0,5);M.warps['0,5']=()=>goTo('lobby',20,7,'left');
 put(M,'hatch',6,0,4,3,{walk:1});lookAll(M,row(6,2,4),TEXT.hatch);put(M,'bingo',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.bingo);
 for(const[x,y]of[[2,4],[7,4],[12,4],[2,7],[7,7],[12,7]]){put(M,'dtable',x,y,2,1);lookAll(M,[x+','+y,(x+1)+','+y],TEXT.diningTable)}
 put(M,'mealcart',16,3);M.O['16,3']=look(TEXT.mealCart);
 const NP=[];
 if(ph()===0)NP.push({id:'hap',x:4,y:5,dir:'down'},{id:'lorraine',x:11,y:6,dir:'right'},{id:'f3',x:15,y:5,dir:'left',talkAs:'aide'});
 else if(ph()===2)NP.push({id:'walt',x:4,y:6,dir:'up'},{id:'inez',x:9,y:5,dir:'down'},{id:'earl',x:14,y:6,dir:'left'},{id:'hap',x:6,y:8,dir:'up'},{id:'f3',x:15,y:4,dir:'down',talkAs:'aide'});
 M.npcs=folkOf(NP);return M}

// ---- THE MEMORY-CARE HALL (44 x 9) ----
// Eight residents' rooms along the back wall (DOORX), the nurses' station between 104 and 105, the TV lounge at the east
// end, the lobby doors in the bottom wall (x 19-20), the courtyard's glass door in the west wall. Handrails along it.
function buildHall(){const N=isNight(),M=room('hall','MEMORY CARE',44,9,'n',{alpha:N?.8:.84,warm:'#d8f0d0'});
 ROOMS.forEach(n=>{const x=DOORX[n];open(M,x,2);M.warps[x+',2']=()=>goTo('r'+n,5,6,'up');M.O[(x+1)+',2']=look(TEXT.placard);
  if(x>2)M.O[(x-1)+',2']=look(n%2?TEXT.memBox:TEXT.drawings)});
 put(M,'station',17,3,5,1);lookAll(M,row(17,3,5),TEXT.station);
 put(M,'walltv',39,0,2,3,{walk:1});lookAll(M,['39,2','40,2'],N?TEXT.tvNight:TEXT.tv);
 put(M,'armchair',38,5,1,1,{back:1,col:'#7a8a6a'});put(M,'armchair',40,5,1,1,{back:1,col:'#8a6a7a',afghan:1});put(M,'armchair',42,5,1,1,{back:1,col:'#6a7a8a'});
 M.O['38,5']=M.O['42,5']=look(TEXT.armchair);M.O['40,5']=look(TEXT.afghan);put(M,'sidetable',42,3);M.O['42,3']=look(TEXT.sideTable);
 open(M,0,5);M.warps['0,5']=()=>goTo('courtyard',11,4,'down');M.O['0,4']=look(TEXT.courtDoor);
 door(M,19,8,'lobby',10,3,'down');door(M,20,8,'lobby',11,3,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'kemp',x:16,y:4,dir:'down'},{id:'walt',x:39,y:6,dir:'up'},{id:'lorraine',x:8,y:5,dir:'left'});
 else if(ph()===1)NP.push({id:'ruben',x:22,y:4,dir:'down'},{id:'earl',x:41,y:6,dir:'up'});
 else if(ph()===2)NP.push({id:'kemp',x:22,y:4,dir:'left'});
 else NP.push({id:'ruben',x:18,y:6,dir:'down'});
 M.npcs=folkOf(NP);return M}

// ---- THE RESIDENTS' ROOMS (12 x 8 each). The door to the hall at (5, 7) ----
// Everyday state: a hospital bed, a dresser of photos, a recliner by the window, each with its own quilt and things.
// Past-room state ('b', four rooms only): the same room, its door in the same place, filled with another decade.
const OWN={101:{quilt:'#c8a0b8',who:'inez'},102:{quilt:'#8aa0c8',books:1},103:{quilt:'#a8b88a',who:'earl'},104:{quilt:'#e8c890'},
 105:{quilt:'#c8b8e0'},106:{quilt:'#b89878',case:1},107:{quilt:'#d89070',records:1},108:{quilt:'#90b0b0'}};
function buildRoom(n){const id='r'+n,past=PAST[n]&&mapState(id)==='b'?PAST[n]:null,N=isNight();
 const floor=past?{kitchen:'q',school:'h',depot:'t',den:'s'}[past]:'n';
 // a past room keeps its own decade's light: warm in the kitchen and the den, pale in the schoolroom, cool in the depot
 const warm=past?{kitchen:'#ffe2a8',school:'#f4ecd0',depot:'#e0ecf0',den:'#ffb868'}[past]:'#d8f0d0';
 const M=room(id,'ROOM '+n,12,8,floor,{alpha:past?.68:.84,warm});M.past=past;M.num=n;M.own=OWN[n]||{};
 if(SHIFTED.includes(n))shiftExits(M,id);else door(M,5,7,'hall',DOORX[n],3,'down');
 if(!past){
  put(M,'hbed',2,3,2,2,{quilt:M.own.quilt});lookAll(M,['2,3','3,3','2,4','3,4'],TEXT.hbed);
  put(M,'dresser',8,3,2,1);lookAll(M,['8,3','9,3'],TEXT.dresser);put(M,'recliner',9,5,1,1,{col:M.own.quilt});M.O['9,5']=look(TEXT.recliner);
  put(M,'roomwin',6,0,3,3,{walk:1});lookAll(M,['6,2','7,2','8,2'],TEXT.roomWindow);put(M,'photos',1,0,3,3,{walk:1});lookAll(M,['1,2','3,2'],TEXT.photos);
  if(M.own.books){put(M,'bookstack',10,3);M.O['10,3']=look('A stack of library books, large print.')}
  if(M.own.case){put(M,'suitcase',10,3);M.O['10,3']=look('A packed suitcase by the dresser, as if somebody\'s going somewhere.')}
  if(M.own.records){put(M,'recordplayer',10,3);M.O['10,3']=look('A record player. Somebody\'s favorites in a stack.')}
  const w=M.own.who;M.npcs=folkOf(w&&!N?[{id:w,x:7,y:5,dir:'down'}]:[]);
 }else if(past==='kitchen'){
  put(M,'cabinets',1,0,6,3,{walk:1});put(M,'range50',1,3);M.O['1,3']=look(TEXT.range);put(M,'sink50',3,3);M.O['3,3']=look(TEXT.sink50);
  put(M,'icebox',10,3);M.O['10,3']=look(TEXT.icebox);put(M,'dinette',5,4,2,1);lookAll(M,['5,4','6,4'],TEXT.dinette);
  put(M,'cookiejar',4,3);M.O['4,3']=look(TEXT.cookieJar);put(M,'win50',7,0,3,3,{walk:1});lookAll(M,['7,2','8,2','9,2'],'A window with gingham curtains. Bright afternoon outside, whatever time it is.');
  put(M,'clock50',10,0,1,3,{walk:1});M.O['10,2']=look(TEXT.kitchenClock);put(M,'cal50',1,5);M.O['1,5']=look(TEXT.calendar50);
 }else if(past==='school'){
  put(M,'chalkboard',2,0,7,3,{walk:1});lookAll(M,row(2,2,7),TEXT.chalkboard);put(M,'flagpole',10,3);M.O['10,3']=look(TEXT.flag48);
  put(M,'teacherdesk',8,3,2,1);lookAll(M,['8,3','9,3'],TEXT.teacherDesk);put(M,'globe',1,3);M.O['1,3']=look(TEXT.globe);
  for(const[x,y]of[[2,5],[3,5],[7,5],[8,5],[2,6],[8,6]]){put(M,'schooldesk',x,y);M.O[x+','+y]=look(TEXT.schoolDesk)}
  put(M,'potstove',10,5);M.O['10,5']=look(TEXT.stove);
 }else if(past==='depot'){
  put(M,'departures',1,0,4,3,{walk:1});lookAll(M,row(1,2,4),TEXT.departures);put(M,'ticketwin',6,0,3,3,{walk:1});lookAll(M,row(6,2,3),TEXT.ticket);
  put(M,'depotclock',9,0,2,3,{walk:1});lookAll(M,['9,2','10,2'],TEXT.depotClock);
  put(M,'depotbench',1,4,3,1);put(M,'depotbench',7,4,3,1);lookAll(M,row(1,4,3).concat(row(7,4,3)),TEXT.depotBench);
  put(M,'lockers',10,5,1,2);lookAll(M,['10,5','10,6'],TEXT.lockers);put(M,'suitcase',3,6);M.O['3,6']=look(TEXT.suitcase);
 }else if(past==='den'){
  put(M,'console',7,3,2,1);lookAll(M,['7,3','8,3'],TEXT.console);put(M,'couch70',2,5,3,1);lookAll(M,row(2,5,3),TEXT.couch70);
  put(M,'lavalamp',1,3);M.O['1,3']=look(TEXT.lavaLamp);put(M,'owl',4,0,1,3,{walk:1});M.O['4,2']=look(TEXT.owl);put(M,'hifi',10,3);M.O['10,3']=look(TEXT.hifi);
  put(M,'denwin',8,0,3,3,{walk:1});lookAll(M,['8,2','9,2','10,2'],'A window with orange drapes, drawn.');put(M,'recliner',9,5,1,1,{col:'#8a6a3a'});M.O['9,5']=look(TEXT.recliner);
 }
 return M}

// ---- THE COURTYARD (24 x 16): the building's back wall and the glass door at the top, the dry fountain in the middle,
// gravel and concrete paths, benches under a shade sail, potted cactus, a palo verde; the wings close it on both sides ----
function buildCourtyard(){const N=isNight(),M=blank('courtyard','THE COURTYARD',24,16,'e');M.alpha=.9;M.warm='#d8f0d0';
 block(M,0,0,24,4);block(M,0,0,1,16);block(M,23,0,1,16);block(M,0,15,24,1);put(M,'courtback',0,0,24,4,{walk:1});
 open(M,11,3);open(M,12,3);M.warps['11,3']=M.warps['12,3']=()=>goTo('hall',1,5,'right');
 lay(M,11,4,2,2,',');lay(M,8,6,8,6,',');lay(M,1,9,7,1,',');lay(M,16,9,7,1,',');
 put(M,'fountain',10,7,4,3);lookAll(M,row(10,7,4).concat(row(10,8,4),row(10,9,4)),'The fountain. Dry, a rim of old water stains, pennies gone green at the bottom.');
 put(M,'sail',2,5,5,4,{walk:1});put(M,'bench',2,8,2,1);put(M,'bench',5,8,2,1);lookAll(M,['2,8','3,8','5,8','6,8'],'A bench under the shade sail.');
 put(M,'bench',17,12,2,1);put(M,'bench',17,6,2,1);lookAll(M,['17,12','18,12','17,6','18,6'],'A bench, too hot to sit on until sundown.');
 plants(M,'pot',[[8,4],[15,4],[7,12],[16,13],[21,4]],TEXT.pot);
 plants(M,'paloverde',[[20,11,1,0]]);plants(M,'saguaro',[[3,12,3,1],[21,8,1,2]]);
 put(M,'walllamp',13,0,1,4,{walk:1});
 M.npcs=folkOf(ph()===0?[{id:'earl',x:4,y:9,dir:'down'},{id:'f2',x:15,y:11,dir:'left',talkAs:'resident'}]:ph()===2?[{id:'lorraine',x:13,y:11,dir:'up'},{id:'joyce',x:6,y:10,dir:'up'}]:[]);
 return M}

// ---- THE WEST SIDE, by day only (34 x 18): Edna's daughter's house and the Palo Verde Apartments, Ruben's among them ----
function buildWestside(){const M=blank('westside','WEST SIDE',34,18,'e','day');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,34,8);put(M,'skyline',0,0,34,2,{walk:1});
 put(M,'joycehouse',2,2,11,6,{walk:1,door:7});door(M,7,7,'joyceroom',5,6,'up');lookAll(M,['4,7','10,7'],TEXT.joyceHouse);
 put(M,'car',13,7,3,1,{tint:'#8a2e2e'});lookAll(M,row(13,7,3),TEXT.joyceCar);
 put(M,'apts',17,0,16,8,{walk:1});door(M,25,7,'rubenapt',5,6,'up');M.O['25,7']=look(TEXT.rubenDoor);lookAll(M,['19,7','22,7','28,7'],TEXT.aptDoor);lookAll(M,['31,7','18,7'],TEXT.apts);
 lay(M,0,10,34,1,',');lay(M,0,11,34,2,'a');lay(M,0,13,34,1,',');lay(M,6,8,3,2,',');lay(M,24,8,3,2,',');
 put(M,'mailbox',9,9);M.O['9,9']=look(TEXT.mailbox);
 plants(M,'saguaro',[[3,8,1,0],[12,9,3,1],[4,15,3,2],[27,16,1,0]]);plants(M,'paloverde',[[16,15,1,1],[31,14,0,0]]);plants(M,'pot',[[21,9]],TEXT.pot);
 M.warps['33,11']=M.warps['33,12']=()=>goTo('town',1,10,'right');bounceDir(M,['0,11','0,12'],TEXT.westEnd,'right');
 M.npcs=folkOf(ph()===2?[{id:'f1',x:20,y:10,dir:'down',talkAs:'crowd'}]:[]);return M}
function buildJoyceRoom(){const M=room('joyceroom','JOYCE\'S HOUSE',12,8,'c',{light:'day'});
 put(M,'sofa',2,4,3,1,{col:'#8a7a6a'});lookAll(M,row(2,4,3),TEXT.sofa);put(M,'walltv',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.joyceTV);
 put(M,'recliner',9,5,1,1,{col:'#6a7a5a'});M.O['9,5']=look(TEXT.recliner);put(M,'boxes',1,6);put(M,'boxes',10,3);lookAll(M,['1,6','10,3'],TEXT.boxes);
 put(M,'photos',2,0,4,3,{walk:1});lookAll(M,row(2,2,4),TEXT.joycePhotos);put(M,'sidetable',6,4);M.O['6,4']=look(TEXT.sideTable);
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'joyce',x:5,y:5,dir:'down'}]:[]);
 door(M,5,7,'westside',7,8,'down');return M}
function buildRubenApt(){const M=room('rubenapt','APARTMENT 3',10,8,'n',{light:'day'});
 put(M,'bed',1,3,2,1);lookAll(M,['1,3','2,3'],TEXT.mattress);put(M,'stove',6,3);put(M,'sink',7,3);put(M,'fridge',8,3);lookAll(M,['6,3','7,3','8,3'],TEXT.kitchenette);
 put(M,'table',5,5,2,1);lookAll(M,['5,5','6,5'],'A table for two. One chair has a coat on it.');put(M,'scrubs',4,0,1,3,{walk:1});M.O['4,2']=look(TEXT.scrubs);
 put(M,'acwin',1,0,3,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.ac);
 M.npcs=folkOf(ph()===2?[{id:'ruben',x:3,y:5,dir:'down'}]:[]);
 door(M,5,7,'westside',25,8,'down');return M}
const MAPS={town:buildTown,lobby:buildLobby,office:buildOffice,dining:buildDining,hall:buildHall,courtyard:buildCourtyard,
 westside:buildWestside,joyceroom:buildJoyceRoom,rubenapt:buildRubenApt};
ROOMS.forEach(n=>MAPS['r'+n]=()=>buildRoom(n));

// ================= THE CHANGED ROOMS (spec 026) =================
// Each changed room's door leads back to the hall in both states (the room changes, never the way out), so a shifted
// room can't strand the party. The plain rooms and every other door are ordinary links. Hub: the town, where the car is
// (part A's next goal).
const SHIFTS={states:{},hub:'town',goals:['town'],
 links:[['town','lobby'],['lobby','office'],['lobby','dining'],['lobby','hall'],['hall','courtyard'],['town','westside'],['westside','joyceroom'],['westside','rubenapt']]
  .concat(ROOMS.filter(n=>!PAST[n]).map(n=>['hall','r'+n])),
 exits:{}};
SHIFTED.forEach(n=>{SHIFTS.states['r'+n]=['a','b'];SHIFTS.exits['r'+n]={'5,7':{to:'hall',x:DOORX[n],y:3,dir:'down'}};
 SHIFTS.links.push(['hall','r'+n])});

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph();
 if(p===0)return[{label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'lobby',10,9,'up')}];
 if(p===1)return[{label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',34,12,'up')}];
 if(p===2)return[{label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'lobby',10,9,'up')}];
 return[]}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setRooms();await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing at the shut date-shake stand) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.GYA.stand});
 G.flags.ph=0;setRooms();G.mode='world';goMap('town',34,12,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'golden-years',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.GYA&&window.GYA.stand},
 marks:{sets:[],reads:[],partB:true},shifts:SHIFTS,quiet:true,
 portraits:name=>window.GYA.portraits[name]||null,items:{},next:caseNext,loot:['painkillers','bandage','energy','coffee','cigarettes'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit.']]},
  stories:[{name:'Mold in the walls',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','Mold. Good.']]},{name:'A state audit',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','An audit. Good.']]}],weak:{name:'Swamp cooler fumes',pass:[]}}});
})();
