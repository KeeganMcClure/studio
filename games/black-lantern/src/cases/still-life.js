// Black Lantern · cases/still-life.js
// CASE: Still Life (FILE 07), Saint-Aurèle, Maine, a mill town of six hundred snowed in for its Winter Carnival (spec 028).
// Season 2, regular slot R1.
// Part A (Dec 2, 2026): the card, every map (the town green with the ice palace by day and by torchlight, Main Street, the
// Thibodeau house and workshop and Mr. Pelletier's house next door, the shut paper mill by the frozen river by day, and
// the rooms: the workshop, the kitchen, Mr. Pelletier's front room, the parish hall and its records room, the mill floor),
// the townsfolk on the map and in the dialog box, Big Hat's own briefing place, and stand-in scripts so every map walks
// and every door and turn of the day goes where it should. No clues, fights or story yet: those are part B, written from
// the secret case file. The finale area is part B too.
// Art is cases/still-life-art.js (window.SLA), loaded right after this file. Needs engine.js, field.js and creep.js first.
// The whole file sits in one function so its names never meet another case's (every case loads as a plain script).
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// Part A's lines are stand-ins, kept plain; part B rewrites them from the case file in Keegan's voice.
const TEXT={
 next:['Day 1. Walk Saint-Aurèle. When you\'re ready, wait in the cruiser for the torchlight.',
  'Night 1. The torchlight evening on the green.',
  'Day 2. Main Street, the parish hall, the mill and the lane. The cruiser waits for the last night.',
  'Night 2. The carnival\'s last night. (The rest comes with the story.)'],
 phase:['DAY 1 · AFTERNOON','NIGHT 1 · TORCHLIGHT','DAY 2 · SATURDAY','NIGHT 2 · LAST NIGHT'],
 // ---- the briefing (stand-in) ----
 open1:'FRIDAY · 1:05 PM · 9°F',
 open2:'A text from an unlisted number: "ROUTE 11. THE OLD SKI HILL. TICKET HUT."',
 brief:['The ticket hut of a ski hill that shut years ago. Snow ticks on the window. Outside, the chairlift hangs dead over the slope.',
  ['BIG HAT','Agent {code}. Sit. Heater works if you kick it.'],
  ['BIG HAT','Saint-Aurèle, Maine. Winter Carnival. State police got a call, and now you\'re the state police.'],
  ['BIG HAT','Stand-in briefin\'. The real one comes with the story.']],
 // Big Hat's four topics (spec 013); the case file writes their real answers and edges in part B
 intel:[
  {id:'palace',label:'The palace',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the ice palace.'},
  {id:'family',label:'The family',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the family that carves it.'},
  {id:'caller',label:'The caller',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: who called it in.'},
  {id:'town',label:'The town',answer:['Stand-in. The real answer comes with the story.'],note:'Stand-in note: the town.'}],
 brief2:[['BIG HAT','You go in as state police. Small town. They\'ll see the cruiser before they see you.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'STILL LIFE (stand-in). Walk Saint-Aurèle with A. Wait in the cruiser to move on. START for your notebook.',
 // ---- doors, the cruiser and the days ----
 shutNight:'Dark inside. Locked for the night.',
 hallShut:'The parish hall. Locked till morning.',
 millNight:'The mill road. Unplowed past the bridge after dark. Come back by day.',
 lane:'The road runs on toward the county line. Not yet.',
 river:'The river, frozen white bank to bank.',
 car:'The cruiser. State police markings, a crust of snow on the light bar.',
 carOpt:{wait1:'Wait for the torchlight',sleep:'Call it a night',wait2:'Wait for the last night'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait in the cruiser for the torchlight?',wait1Close:'The shops on Main Street close for the night.',
 wait1:['The sun goes down behind the mill at four-thirty. The cold comes up out of the snow.','Up on the green, somebody lights the first torch.'],
 sleepQ:'Call it a night?',sleepClose:'The torchlight evening ends.',
 sleep:['You sleep at the motor inn on Route 11, under three blankets.','Saturday comes up bright and hard. The snow squeaks.'],
 wait2Q:'Wait for the carnival\'s last night?',wait2Close:'The shut mill and the parish hall\'s records room close for good.',
 wait2:['Main Street empties out toward the green.','The palace lights come on all at once.'],
 night2:'Stand-in: the last night comes with the story.',
 // ---- the green ----
 palaceDoor:'The palace doorway. A velvet rope across it and a hand-lettered sign: DO NOT CLIMB · NE PAS GRIMPER.',
 palace:'The ice palace. Block ice, cut from the river and stacked higher than the parish hall.',
 palaceNight:'The ice palace, lit from inside. The light comes through the blocks pale and even.',
 fountain:'The town fountain, frozen solid. The water stopped mid-spill.',
 torch:'A carnival torch on a post, rope wound round it for a grip.',
 booth:{cafe:'CAFÉ. Coffee in paper cups, a dollar.',tire:'TIRE SUR LA NEIGE. Hot maple poured on snow and rolled on a stick.',beignes:'BEIGNES. Doughnuts, sugared, still warm.'},
 boothShut:'Shut for the night, a tarp tied over the counter.',
 sculpt:{bear:'A snow bear on its hind legs. A blue ribbon on its paw: 1st.',moose:'A snow moose, its antlers built on chicken wire.',owl:'A snow owl, eyes pressed in with two dark stones.',castle:'A small snow castle. A child built it, and a better child fixed it.'},
 bandstand:'The bandstand, roofed in snow. Nobody\'s played in it since August.',
 figure:'A carved ice figure on the palace steps.',
 figs:{fiddler:'A fiddler mid-tune, carved in ice.',skater:'A skater mid-glide, carved in ice.',woman:'A woman with a basket on her arm, carved in ice.',child:'A child with a sled rope, carved in ice.',dog:'A sitting dog, carved in ice.'},
 arch:'An ice arch over the path in from Main Street.',
 pine:'A spruce, heavy with snow.',
 // ---- Main Street ----
 hallSign:'SALLE PAROISSIALE · PARISH HALL.',
 diner:'CASSE-CROÛTE MARCOUX · DINER. Every booth full, windows fogged.',
 store:'MAGASIN GÉNÉRAL BEAULIEU · GENERAL STORE. Wool socks, rock salt, shotgun shells, maple candy.',
 office:'BUREAU MUNICIPAL · TOWN OFFICE. Closed for the carnival.',
 townSign:'SAINT-AURÈLE · POP. 600 · BIENVENUE · WELCOME.',
 bench:'A bench, buried to the seat.',
 mailbox:'A mailbox with a cap of snow.',
 // ---- the lane ----
 thibHouse:'The Thibodeau house. Smoke from the chimney.',
 shopSign:'THIBODEAU · GLACE · ICE. Hand-painted on the workshop door.',
 pellHouse:'The Pelletier house. Shoveled walk, long ago.',
 blocks:'Block ice, stacked like bricks, each one cut clean.',
 woodpile:'Split firewood under a cap of snow. Enough to last till spring.',
 truck:'A pickup with a plow blade, salt-white to the doors.',
 // ---- the mill ----
 millSign:'Faded letters on the brick: PAPETERIE · SAINT-AURÈLE · 1911.',
 millDoor:'The mill\'s side door. The padlock\'s been cut a long time ago.',
 logs:'Pulp logs under the snow, never sawn.',
 loader:'A log loader rusted solid, snow on its boom.',
 // ---- people (stand-ins: plain small talk) ----
 folk:{
  lucien:[['LUCIEN','Lucien Thibodeau.'],'He doesn\'t put the chisel down.',['LUCIEN','Stand-in line.']],
  mireille:[['MIREILLE','Mireille. I\'m home from school for the carnival.'],['MIREILLE','Stand-in line.']],
  priest:[['FR. GAGNON','Father Gagnon. Bienvenue.'],['FR. GAGNON','The hall\'s warm, if you need warm.']],
  organizer:[['MME OUELLETTE','Jacqueline Ouellette, carnival committee. Thirty-one years.'],'The bells on her hat ring every time she nods.',['MME OUELLETTE','Torchlight\'s at five. Don\'t be late.']],
  rose:[['ROSE','Rose Marcoux. The diner\'s mine.'],['ROSE','Coffee\'s on. It\'s always on.']],
  constable:[['CONSTABLE','Constable Roy. Town\'s, not state\'s.'],['CONSTABLE','Plow comes through at six. Park off the street.']],
  armand:[['ARMAND','Armand Dubé. Forty-two years in that mill.'],'A crow sits on his shoulder like it pays rent.',['ARMAND','She\'s been shut since \'98. Still smells like pulp.']],
  crowd:'Busy with a paper cup of something hot. They nod at you.',
  skaters:'They\'re arguing about whose turn it is to pull the sled.'
 },
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 028, The card). No accent on the card: the pixel font may not draw it.
const caseCard={file:7,title:'STILL LIFE',town:'SAINT-AURELE',place:'WINTER CARNIVAL · SAINT-AURELE, ME',
 hook:['The ice palace figures look alive.','One of them has a neighbor\'s face.'],pin:'#8fd3ff'};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1 (the torchlight evening), 2 day 2, 3 night 2 (the last night; spec 028, Day and night).
// Each turn waits for Go on / Not yet naming what closes (Turning the day); part A's stand-in is the cruiser.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';

// ================= MAPS =================
// Every map is drawn by cases/still-life-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): '*' snow, 't' trodden snow, ',' shoveled sidewalk, '=' road slush,
// 'i' river ice, 'n' linoleum, 'w' wood floor, 'v' tile, 'o' concrete, 'c' carpet.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.SLA,lines:[],creep:'early'}}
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
// a door that only opens by day (night: locked)
const dayDoor=(M,x,y,to,tx,ty,shutText)=>{if(isNight()){open(M,x,y);M.warps[x+','+y]=async()=>{await said(shutText||TEXT.shutNight);G.dir='down';await stepBack()}}else door(M,x,y,to,tx,ty,'up')};
const pines=(M,list)=>list.forEach(([x,y])=>{put(M,'pine',x,y);M.O[x+','+y]=look(TEXT.pine)});

// ---- THE TOWN GREEN: the ice palace across the top, the frozen fountain in the middle (34 x 26) ----
// The palace stands on rows 0-7 with its steps on row 8, where the carved figures stand. The path comes up from Main Street
// through the ice arch (row 23) to the fountain, torches along it. Booths on the west side, the snow sculptures and the
// bandstand on the east. The figures are SLA.FIGS ids, so part B can change or swap any of them.
const FIGURES=[{x:11,f:'fiddler'},{x:13,f:'skater'},{x:21,f:'woman'},{x:23,f:'child'},{x:15,f:'dog'}];
function buildGreen(){const N=isNight(),M=blank('green','THE TOWN GREEN',34,26,'*');M.alpha=.86;M.warm='#ffcf80';
 // the palace and its steps
 put(M,'palace',9,0,16,9,{walk:1});block(M,9,0,16,8);lookAll(M,row(9,8,16),N?TEXT.palaceNight:TEXT.palace);
 lay(M,10,8,14,1,'t');M.O['17,8']=look(TEXT.palaceDoor);
 M.figures=FIGURES.map(f=>Object.assign({},f));
 M.figures.forEach(f=>{put(M,'fig',f.x,8,1,1,{fig:f.f});M.O[f.x+',9']=look(TEXT.figs[f.f]||TEXT.figure)});
 // the path in, the plaza round the fountain
 lay(M,16,9,3,17,'t');lay(M,11,11,12,6,'t');lay(M,9,9,16,2,'t');
 put(M,'fountain',15,13,3,2);lookAll(M,row(15,15,3).concat(['14,13','14,14','18,13','18,14']),TEXT.fountain);
 put(M,'arch',16,23,3,1,{walk:1});block(M,16,23);block(M,18,23);lookAll(M,['15,23','19,23'],TEXT.arch);
 [[15,18],[19,18],[15,21],[19,21],[10,10],[24,10],[11,16],[22,16]].forEach(([x,y],i)=>{put(M,'torch',x,y,1,1,{lit:N,seed:i});M.O[x+','+y]=look(TEXT.torch)});
 // the booths, west
 [['cafe',2,11],['tire',2,15],['beignes',2,19]].forEach(([b,x,y])=>{put(M,'booth',x,y,3,1,{booth:b});lookAll(M,row(x,y+1,3),N?TEXT.boothShut:TEXT.booth[b])});
 lay(M,5,11,6,11,'t');
 // the snow sculptures and the bandstand, east
 [['bear',26,11],['moose',28,11],['owl',30,11],['castle',32,11]].forEach(([s,x,y])=>{put(M,'sculpt',x,y,1,1,{sculpt:s});M.O[x+','+(y+1)]=look(TEXT.sculpt[s])});
 put(M,'bandstand',25,16,6,4);lookAll(M,row(25,20,6),TEXT.bandstand);
 pines(M,[[0,1],[2,3],[0,6],[31,1],[33,3],[32,6],[1,23],[4,24],[29,23],[32,24],[7,1],[27,2]]);
 put(M,'snowbank',8,24,4,1,{len:2});put(M,'snowbank',22,24,4,1,{len:2});
 put(M,'lamp',14,22);put(M,'lamp',20,22);
 // the way back to Main Street
 M.warps['16,25']=M.warps['17,25']=M.warps['18,25']=()=>goTo('main',20,8,'down');
 // people
 const NP=[];
 if(ph()===0)NP.push({id:'lucien',x:19,y:9,dir:'up'},{id:'organizer',x:20,y:13,dir:'down'},{id:'f1',x:6,y:12,dir:'left',talkAs:'crowd'},{id:'f2',x:6,y:16,dir:'left',talkAs:'crowd'},{id:'k1',x:27,y:14,dir:'down',talkAs:'skaters'});
 else if(ph()===1)NP.push({id:'organizer',x:17,y:17,dir:'down'},{id:'priest',x:13,y:12,dir:'down'},{id:'armand',x:22,y:14,dir:'left'},{id:'rose',x:6,y:12,dir:'left'},
  {id:'f1',x:12,y:15,dir:'up',talkAs:'crowd'},{id:'f2',x:21,y:12,dir:'up',talkAs:'crowd'},{id:'f3',x:14,y:10,dir:'up',talkAs:'crowd'},{id:'f4',x:20,y:10,dir:'up',talkAs:'crowd'},{id:'k1',x:27,y:14,dir:'down',talkAs:'skaters'});
 else if(ph()===2)NP.push({id:'organizer',x:20,y:13,dir:'down'},{id:'f3',x:6,y:16,dir:'left',talkAs:'crowd'},{id:'f4',x:24,y:13,dir:'up',talkAs:'crowd'});
 M.npcs=folkOf(NP);
 return M}

// ---- MAIN STREET: the parish hall, the diner, the path up to the green, the general store and the town office (44 x 21) ----
// Rows 0-2 the sky and roofs behind; the north side rows 3-7, doors in row 7; sidewalk row 8, the road rows 9-11,
// sidewalk row 12; snowy lots below. West: the mill
// road (by day). East: the lane to the Thibodeau house.
const STORES=[{k:'hall',x:1,w:10,door:6},{k:'diner',x:12,w:6,door:15},{k:'store',x:23,w:7,door:26},{k:'office',x:31,w:7,door:34}];
function buildMain(){const N=isNight(),M=blank('main','MAIN STREET',44,21,'*');M.alpha=.88;M.warm='#ffcf80';
 block(M,0,0,44,8);lay(M,0,8,44,1,',');lay(M,0,9,44,3,'=');lay(M,0,12,44,1,',');
 put(M,'skyline',0,0,44,3,{walk:1});
 for(const s of STORES)put(M,s.k,s.x,3,s.w,5,{walk:1,door:s.door});
 dayDoor(M,6,7,'hall',7,7,TEXT.hallShut);M.O['3,7']=look(TEXT.hallSign);
 M.O['15,7']=look(TEXT.diner);M.O['26,7']=look(TEXT.store);M.O['34,7']=look(TEXT.office);
 // the path up to the green between the diner and the store
 lay(M,19,0,3,8,'t');put(M,'greengate',18,3,5,5,{walk:1});block(M,18,0,1,8);block(M,22,0,1,8);open(M,19,2);open(M,20,2);open(M,21,2);
 for(let y=3;y<8;y++)for(const x of[19,20,21])open(M,x,y);
 M.warps['19,2']=M.warps['20,2']=M.warps['21,2']=()=>goTo('green',17,24,'up');
 put(M,'lot',39,3,5,5,{walk:1});
 // street lights, the cruiser, a parked car
 [[9,8],[24,8],[38,8],[4,12],[17,12],[31,12]].forEach(([x,y])=>put(M,'lamp',x,y));
 put(M,'car',22,11,3,1,{tint:'#2e4a6a',cruiser:1});[22,23,24].forEach(x=>M.O[x+',11']={id:'car',name:'CRUISER',look:TEXT.car,opts:()=>carOpts()});
 if(!N){put(M,'car',11,11,3,1,{tint:'#8a3a2e'});lookAll(M,row(11,11,3),TEXT.truck)}
 // south side: snowbanks, a bench, the town sign, pines
 put(M,'snowbank',0,13,4,1,{len:2});put(M,'snowbank',26,13,4,1,{len:2});put(M,'snowbank',40,13,4,1,{len:2});
 put(M,'townsign',9,14,3,1);lookAll(M,row(9,14,3),TEXT.townSign);put(M,'bench',19,14,2,1);lookAll(M,['19,14','20,14'],TEXT.bench);
 put(M,'mailbox',35,13);M.O['35,13']=look(TEXT.mailbox);
 pines(M,[[2,16],[6,18],[14,17],[23,18],[28,16],[33,18],[38,16],[42,18],[11,19],[18,19]]);
 // west: the mill road (day only); east: the lane
 if(N)bounceDir(M,['0,9','0,10','0,11'],TEXT.millNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('mill',32,10,'left');
 M.warps['43,9']=M.warps['43,10']=M.warps['43,11']=()=>goTo('lane',1,13,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'constable',x:33,y:8,dir:'down'},{id:'rose',x:14,y:8,dir:'down'},{id:'priest',x:4,y:8,dir:'down'});
 else if(ph()===2)NP.push({id:'constable',x:25,y:12,dir:'up'},{id:'rose',x:14,y:8,dir:'down'},{id:'f2',x:29,y:8,dir:'left',talkAs:'crowd'});
 else NP.push({id:'constable',x:25,y:12,dir:'up'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE LANE: the Thibodeau house and workshop, Mr. Pelletier's house next door, the road below (30 x 20) ----
function buildLane(){const N=isNight(),M=blank('lane','RUE DES ÉRABLES',30,20,'*');M.alpha=.86;M.warm='#ffcf80';
 lay(M,0,13,30,2,'=');lay(M,0,9,30,4,'t');
 put(M,'thibhouse',2,2,8,7,{walk:1,door:6});block(M,2,2,8,7);door(M,6,8,'kitchen',5,6,'up');M.O['4,8']=look(TEXT.thibHouse);
 put(M,'workshop',11,3,6,6,{walk:1,door:14});block(M,11,3,6,6);door(M,14,8,'workshop',7,7,'up');M.O['12,8']=look(TEXT.shopSign);
 put(M,'pellhouse',20,2,7,7,{walk:1,door:23});block(M,20,2,7,7);dayDoor(M,23,8,'pelletier',5,6);M.O['25,8']=look(TEXT.pellHouse);
 put(M,'blocks',11,10,2,1);lookAll(M,['11,10','12,10'],TEXT.blocks);put(M,'blocks',17,9,1,1,{v:1});M.O['17,9']=look(TEXT.blocks);
 put(M,'car',2,11,3,1,{tint:'#7a2a24',plow:1});lookAll(M,row(2,11,3),TEXT.truck);
 put(M,'woodpile',18,10,2,1);lookAll(M,['18,11','19,11'],TEXT.woodpile);
 put(M,'mailbox',8,12);M.O['8,12']=look(TEXT.mailbox);put(M,'mailbox',25,12);M.O['25,12']=look(TEXT.mailbox);
 put(M,'lamp',19,12);put(M,'snowbank',13,12,4,1,{len:2});
 pines(M,[[0,1],[0,5],[10,1],[18,1],[28,1],[28,5],[1,16],[6,17],[12,16],[20,17],[26,16],[3,19],[16,19],[23,19],[29,18]]);
 M.warps['0,13']=M.warps['0,14']=()=>goTo('main',42,10,'left');
 bounceDir(M,['29,13','29,14'],TEXT.lane,'left');
 const NP=[];if(ph()===2)NP.push({id:'mireille',x:9,y:10,dir:'down'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE MILL: the shut paper mill's brick front, its smokestack, the frozen river below (34 x 22), by day only ----
function buildMill(){const M=blank('mill','THE MILL',34,22,'t','day');M.alpha=.86;M.warm='#ffcf80';
 block(M,0,0,34,7);put(M,'millfront',2,0,24,7,{walk:1,door:14});door(M,14,6,'millin',12,12,'up');M.O['10,6']=M.O['18,6']=look(TEXT.millSign);
 lay(M,0,7,34,8,'t');lay(M,26,0,8,7,'*');lay(M,0,15,34,1,'*');
 put(M,'logs',3,9,4,2);lookAll(M,row(3,11,4),TEXT.logs);put(M,'loader',22,9,4,2);lookAll(M,row(22,11,4),TEXT.loader);
 put(M,'snowbank',8,13,4,1,{len:2});put(M,'snowbank',28,7,4,1,{len:2});
 // the frozen river along the bottom
 lay(M,0,16,34,6,'i');block(M,0,16,34,6);put(M,'river',0,16,34,6,{walk:1});lookAll(M,row(0,15,34),TEXT.river);
 pines(M,[[27,1],[30,3],[32,1],[1,13],[31,13]]);
 // east: back up the road to Main Street
 lay(M,33,9,1,3,'=');M.warps['33,9']=M.warps['33,10']=M.warps['33,11']=()=>goTo('main',1,10,'right');
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'armand',x:9,y:9,dir:'down'}]:[]);
 return M}

// ---- interiors: the back wall three tiles tall, the door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.86;M.warm='#ffcf80';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}
function buildWorkshop(){const M=room('workshop','THIBODEAU WORKSHOP',14,9,'o');
 put(M,'saws',1,0,4,3,{walk:1});lookAll(M,row(1,3,4),'Ice saws on pegs, long as a man, teeth like a shark\'s.');
 put(M,'chisels',6,0,3,3,{walk:1});lookAll(M,row(6,3,3),'Chisels and ice picks in a rack, every one sharp and oiled.');
 put(M,'nbdesk',10,3,2,1);lookAll(M,['10,3','11,3'],'A worktable under a hanging lamp. Sketches of the palace pinned above it.');
 put(M,'blockpile',1,5,3,1);lookAll(M,row(1,5,3),TEXT.blocks);put(M,'carving',7,5,1,1);M.O['7,5']=look('A block of ice on a turntable, roughed out. Not anything yet.');
 put(M,'woodstove',12,5);M.O['12,5']=look('A woodstove, ticking. Just enough heat to work in, not enough to melt.');
 put(M,'tongs',4,7,2,1);put(M,'bulb',10,0,1,1,{walk:1});lookAll(M,['4,7','5,7'],'Ice tongs and a pike pole, wet on the floor.');
 M.npcs=folkOf(ph()===2||ph()===1?[{id:'lucien',x:8,y:5,dir:'left'}]:[]);
 door(M,7,8,'lane',14,9,'down');return M}
function buildKitchen(){const M=room('kitchen','THIBODEAU KITCHEN',12,8,'v');
 put(M,'stove',1,3);M.O['1,3']=look('A stove with a pot of soup going, lid rattling.');put(M,'sink',2,3);M.O['2,3']=look('The sink. A window over it, frosted at the corners.');
 put(M,'fridge',10,3);M.O['10,3']=look('The fridge. Carnival schedules under magnets, years of them.');
 put(M,'table',4,4,3,1);lookAll(M,row(4,4,3),'The kitchen table, oilcloth, four chairs. One chair has a coat on it.');
 put(M,'hooks',7,0,3,3,{walk:1});lookAll(M,row(7,3,3),'Coat hooks. Snowsuits, a red scarf, a carnival lanyard.');
 put(M,'rug',4,6,3,1,{walk:1});put(M,'bulb',6,0,1,1,{walk:1});
 M.npcs=folkOf(ph()===2?[]:[{id:'mireille',x:7,y:5,dir:'down'}]);
 door(M,5,7,'lane',6,9,'down');return M}
function buildPelletier(){const M=room('pelletier','PELLETIER HOUSE',12,8,'w');
 put(M,'armchair',2,4);M.O['2,4']=look('An armchair with a blanket over the back, turned toward the window.');put(M,'woodstove',9,3);M.O['9,3']=look('A woodstove. Cold.');
 put(M,'photos',4,0,4,3,{walk:1});lookAll(M,row(4,3,4),'Photos on the wall. A mill crew, a wedding, a dog in a hat.');
 put(M,'clock',1,0,1,3,{walk:1});M.O['1,3']=look('A clock on the wall, ticking loud in the quiet.');put(M,'radiator',10,5);M.O['10,5']=look('A radiator, painted silver a few too many times.');
 put(M,'rug',4,5,3,1,{walk:1});put(M,'sidetable',4,4);M.O['4,4']=look('A side table. Reading glasses, a TV guide, a mug.');
 door(M,5,7,'lane',23,9,'down');return M}
function buildHall(){const M=room('hall','SALLE PAROISSIALE',15,9,'w',{alpha:.82});
 put(M,'notices',2,0,3,3,{walk:1});lookAll(M,row(2,3,3),'A notice board. Bingo, the carnival schedule, a lost mitten found.');
 put(M,'piano',10,3,2,1);lookAll(M,['10,3','11,3'],'An upright piano, out of tune since before you were born.');
 put(M,'longtable',3,5,4,1);lookAll(M,row(3,5,4),'Folding tables set for the carnival supper.');put(M,'chairs',9,6,3,1);lookAll(M,row(9,6,3),'Folding chairs.');
 open(M,14,5);M.warps['14,5']=()=>goTo('records',1,5,'right');M.O['13,4']=look('A side door marked ARCHIVES · RECORDS.');
 M.npcs=folkOf(ph()===2?[{id:'priest',x:6,y:4,dir:'down'}]:[]);
 door(M,7,8,'main',6,8,'down');return M}
function buildRecords(){const M=room('records','PARISH RECORDS',10,8,'o',{alpha:.8});
 put(M,'files',1,0,8,3,{walk:1});lookAll(M,row(1,3,8),'Ledger boxes floor to ceiling, labeled by year in a careful hand.');
 put(M,'shelf',6,5,3,1);lookAll(M,row(6,5,3),'A shelf of bound registers, baptisms to burials.');
 put(M,'readtable',2,5,2,1);lookAll(M,['2,5','3,5'],'A reading table and one hard chair.');put(M,'bulb',5,0,1,1,{walk:1});
 open(M,0,5);M.warps['0,5']=()=>goTo('hall',13,5,'left');return M}
function buildMillIn(){const M=room('millin','THE MILL FLOOR',24,14,'o',{alpha:.82,light:'night'});
 put(M,'machine',2,4,13,2);lookAll(M,row(2,6,13),'The paper machine. A row of iron rollers longer than a house, still.');
 put(M,'vat',17,4,2,2);lookAll(M,['17,6','18,6'],'A pulp vat. Frozen grey at the bottom.');put(M,'vat',20,4,2,2);lookAll(M,['20,6','21,6'],'A pulp vat. Empty.');
 [[5,9],[11,9],[17,9]].forEach(([x,y])=>{put(M,'pillar',x,y);M.O[x+','+y]=look('An iron column. Somebody carved initials in the paint.')});
 put(M,'rolls',1,10,3,2);lookAll(M,['1,9','2,9','3,9'],'Paper rolls, never shipped, gone yellow at the edges.');
 put(M,'chainhoist',20,9,1,1);M.O['20,9']=look('A chain hoist hanging from the beam, swaying a little.');
 door(M,12,13,'mill',14,7,'down');return M}
const MAPS={green:buildGreen,main:buildMain,lane:buildLane,mill:buildMill,workshop:buildWorkshop,kitchen:buildKitchen,pelletier:buildPelletier,hall:buildHall,records:buildRecords,millin:buildMillIn};

// ================= STAND-IN SCRIPTS =================
function carOpts(){const p=ph();
 if(p===0)return[{label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'green',17,20,'up')}];
 if(p===1)return[{label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',23,10,'down')}];
 if(p===2)return[{label:TEXT.carOpt.wait2,run:()=>turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'green',17,20,'up')}];
 return[]}
// the stand-ins for the story's turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;await play(lines);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===3)await said(TEXT.night2);return true}

// ================= OPENING (stand-in briefing in the ski hill's ticket hut) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.SLA.hut});
 G.flags.ph=0;G.mode='world';goMap('main',23,10,'down');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
const caseNext=()=>TEXT.next[ph()]||'';

// ================= ON THE CASE BOARD =================
// Part A has no ending yet: the Dev map menu's Dev: finish case closes it through the real debrief, as a stand-in.
// Marks (spec 025, step 7): its sets and reads stay empty until part B writes them from the case file; until then
// partB tells the build check (season.js) not to count it as a regular case that reads too few.
const facts=l=>({label:l,clues:[],saved:0,overstep:(stepsOf()[loadSeason().overstep|0]||'Clean'),san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),items:[],choices:{},tried:[],lost:[]});
registerCase({id:'still-life',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.SLA&&window.SLA.hut},
 marks:{sets:[],reads:[],partB:true},
 portraits:name=>window.SLA.portraits[name]||null,items:{},next:caseNext,loot:['energy','cigarettes','roadflare','painkillers','coffee'],
 label:()=>'clean',facts,
 debrief:{clues:[],lines:{clean:[['BIG HAT','Stand-in debrief. The real one comes with the story. Sit.']]},
  stories:[{name:'Carnival prank',skill:'Persuade',verb:'sell it',pass:[['BIG HAT','A carnival prank. Good.']]},{name:'Gas leak',skill:'Bureaucracy',verb:'file it',pass:[['BIG HAT','A gas leak. Good.']]}],weak:{name:'Kids from the next town',pass:[]}}});
})();
