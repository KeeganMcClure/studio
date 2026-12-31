// Black Lantern · cases/lantern-06.js
// CASE: LANTERN 06, Season 2's finale (spec 027 over specs 014 and 015, with spec 015's finale table unchanged). SPOILERS
// for the case live in story/cases/lantern-06.md only.
// Part A (Dec 3, 2026): the card, every map with its afternoon, evening and midnight light, the townsfolk on the map and
// in the dialog box, Big Hat's own briefing place, the keepsake, and the maps' walking and doors.
// Part B (Dec 3, 2026): the story, written from the secret case file: the briefing and its four topics, every scene and
// line, the clues and the deduction, the shifts' real triggers (all six tools), three story fights, the danger zone at
// midnight, the finale boss, the case's items, overstepping, the endings, the debrief, and the marks it reads (every
// closed Season 2 regular case, LANTERN 04 and LANTERN 05; anything missing counts as nothing happened). It sets none.
// Every fight here rolls lasting injuries at +2 (battle.js reads isFinaleCase); the season end screen follows its home
// phase (season.js).
// Art is cases/lantern-06-art.js (window.L06A, the maps and people) and cases/lantern-06-battle-art.js (window.L06B, the
// enemies and the battle backdrops), loaded right after this file. Needs engine.js, field.js, battle.js, season.js,
// shifts.js and creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking,
// {g:['WHO', 'line']} a line that types garbled and settles (spec 026, garble).
// {code} and {first} are the lead's; {n} is an agent's name with pronoun tokens ({n.their}), {b} a Bond's ({b.they}),
// never a fixed he or she (spec 022). {c}, {x}, {t} and the other one-letter keys are filled by the script.
const TEXT={
 next:{aft:'The afternoon. {n} of 3 clues. The shop, the kitchen, the back room and the lot. The car waits for dark.',
  eve:'The evening. {n} of 3 clues. The shop\'s shut and the back room isn\'t right. The car waits for midnight.',
  eveOk:'The evening. Enough to go on. Whatever needs doing in this house, do it before the car waits for midnight.',
  mid:'Midnight. The walk-in\'s open.',
  hall:'The hall. The host is waiting on his dais.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['WEDNESDAY · 3:40 PM','WEDNESDAY · 9:00 PM','MIDNIGHT'],
 // ---- the briefing: the back room, made a stage ----
 open1:'WEDNESDAY · 3:40 PM · 46°F · RAIN',
 open2:'The back room of a donut shop off I-5. You know this room. The light in it is the wrong color.',
 brief:['The tube light\'s gone. Something yellow hangs from the ceiling where it was, and hums.',
  ['BIG HAT','Agent {code}. Sit. Not that chair. That one\'s been moved.'],
  ['BIG HAT','No folder this time. It came in on its own. Through the mail slot, with the crullers.'],
  'He slides an envelope across the desk. No stamp. No postmark. The shop\'s address in yellow pencil, and across the flap: OPENING NIGHT.',
  ['BIG HAT','Our address. This address. Nobody knows this address but Lupe and the health inspector.']],
 briefS1:{clean:[['BIG HAT','Thirty-one years. Lupe never once asked me what I do back here. And now this.'],'He says it like a man whose house got egged.'],
  costly:['A Lantern Box sits on the desk beside the crullers, the seal still on it.',['BIG HAT','Came straight from the Tuesday meetin\'. Upstairs said bring it. Upstairs don\'t say why.']],
  worst:['Three styrofoam cups on the desk, all full, all cold.',['BIG HAT','Ain\'t slept since spring. Don\'t start.']]},
 briefBoxKit:'In {n}\'s kit, the sealed box from last season is warm, like something asleep against {n.their} hip.',
 briefBoxGive:[['BIG HAT','And take that box with you. Upstairs wanted it here tonight. I want it where I can\'t see it.']],
 briefMark:['BIG HAT','Since {c}, I\'ve had a feelin\' somebody was watchin\' us work. Turns out they were takin\' notes.'],
 intel:[
  {id:'envelope',label:'The envelope',answer:['Came in on its own. No stamp. Our address. In pencil.','Same pencil as every page you\'ve brought me this year. Same paper, too. I had it looked at.'],
   note:'The envelope came in on its own, in the season\'s yellow pencil. Reading it needs no roll.'},
  {id:'shop',label:'The shop',answer:['Lupe\'s closin\' for the holiday. First time in thirty-one years. She give me the keys.','If somethin\' in this house needs fixin\' or breakin\', the keys\'ll do it. The fryer\'s older than you are.'],
   note:'Lupe\'s keys from the start: the walk-in, the alley, the fryer\'s gas. (+10% to anything you do with the fryer.)'},
  {id:'board',label:'The board',answer:['Somebody\'s been pinnin\' things on my cork all year. I quit takin\' \'em down in August.','Pages. Outta some play. They go up between the cases when I ain\'t lookin\'. I counted once. I stopped countin\'.'],
   note:'Big Hat\'s corkboard: pages from a play between the cases, pinned by nobody. Reading it needs no roll.'},
  {id:'light',label:'The light',answer:['Street light out front\'s been on all day. County says it ain\'t there.','Took it out in \'98, they said. I\'m lookin\' at it. It\'s lookin\' back.'],
   note:'The street light in the lot that the county says isn\'t there. (+10% to anything you light from it.)'}],
 // out of order (spec 026, tool 4): a moment from the end, shown now. The Log stamps it ??:?? until it happens.
 early:['Big Hat\'s mouth keeps moving, but the sound has gone somewhere else.','For a second you\'re standing in a long black hall. Someone in a pale mask is very close.',
  ['???','You, sir, should unmask.'],{g:['???','I wear no mask.']},'Then it\'s the back room again, and Big Hat is waiting for an answer to a question you didn\'t hear.'],
 earlyH:'A scene that hasn\'t happened yet',
 brief2:[['BIG HAT','Lupe locks up at nine. After that it\'s ours. It\'s always been ours.'],['BIG HAT','Find out what opens tonight, and where. Then shut it.'],['BIG HAT','Be smart, be careful. It\'s our house.']],
 arrive:'LANTERN 06. Walk the shop and the lot with A. The car in the lot moves the time on. START for your notebook.',
 // ---- the car and the times ----
 car:'Your car, nose in under the overpass. Rain ticking on the roof.',
 carOpt:{dark:'Wait for dark',midnight:'Wait for midnight',rest:'Sit in the car (time)'},
 turnOpts:['Go on','Not yet'],
 darkQ:'Wait for dark?',darkClose:'Lupe, Mateo and the customers go home.',
 dark:['Lupe turns the sign: CLOSED FOR THANKSGIVING · GO HOME. She hangs the keys on the hook by the back door, looks at the kitchen a long time, and goes.','The rain keeps on. The trucks on the overpass thin out. Nobody comes back.'],
 midQ:'Wait for midnight?',midClose:'Whatever\'s pinned on Big Hat\'s board stays pinned after midnight.',
 mid:['At five to twelve the street light at the edge of the lot goes out, and the payphone on the wall stops humming.','In the kitchen something heavy unlatches.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. The house has more to say.',
 rest:['You sit in the car with the heater on and watch the rain run down the windshield.','When you look up, the light\'s moved on.'],
 knock:[['BIG HAT','Roll the window down.'],'Big Hat is standing at the driver\'s side in the rain, hat dripping. He\'s been across the frontage road in his truck all evening, watching his own shop.'],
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
 lampSpot:'STREET LIGHT',
 lampOpts:{analyze:'Look at the light',paper:'Ask the county'},
 lampSci:['The bulb\'s an old mercury lamp, the kind nobody\'s made in twenty years. It\'s on. There\'s no meter, no timer, no photocell.','You follow the cable down. It goes into the concrete, and the concrete is newer than the pole.'],
 lampRec:['The county roads office keeps a man on the phone the day before Thanksgiving. He finds it in four minutes.','Pole 52-11, frontage road, Cole Creek exit. Removed, 1998. "There\'s nothing there," he says. "Is somebody saying there\'s something there?"'],
 lampFail:'A street light. It hums. That\'s all it tells you.',
 cLamp:'The street light in the lot has been lit all day with nothing feeding it. The county took it out in 1998. It\'s been waiting to go somewhere.',
 dumpster:'A dumpster. Day-old crullers in a clear bag on top, for whoever needs them. Someone always does.',
 grease:'A grease bin, padlocked. It smells exactly like the shop.',
 fence:'A chain-link fence with blackberry bramble pushing through it.',
 cruiser:'A state patrol car, engine running, wipers going.',
 // ---- the shop ----
 sMenu:'The menu board: GLAZED · CAKE · CRULLER · MAPLE BAR · COFFEE. The prices haven\'t changed since you started coming here.',
 sUrns:'Coffee urns, three of them. One\'s always empty and one\'s always decaf.',
 sCase:'The donut case. In the afternoon it\'s half full. By evening it\'s wiped clean.',
 sStool:'A counter stool, red vinyl, split and taped.',
 sBooth:'A booth by the window. Rain on the glass.',
 sRows:'Chairs set out in rows, facing the kitchen door. Facing the back room. Like for an audience.',
 sRowsDown:'The chairs, fallen in on themselves in their rows, legs every which way.',
 sSwing:'The swing door to the kitchen.',
 sLost:'A cardboard box behind the counter: LOST & FOUND. Gloves, a thermos, one baby shoe.',
 sLostKept:'A cardboard box behind the counter: LOST & FOUND. Gloves, a thermos, one baby shoe. And on top, {i} you kept from {c}. You didn\'t leave it here.',
 rowsH:'Chairs set out for an audience',
 // ---- the kitchen ----
 kFryer:'The fryer. Two deep wells of oil, cold now, with a lid over each.',
 kFryerOn:'The fryer. Lupe left the pilot lit. The oil ticks.',
 kFryerOut:'The fryer, its oil black and still. It smells like the end of a long shift.',
 fryerSpot:'FRYER',
 burnOpts:{fix:'Light it without the pilot',sample:'Get the oil hot enough'},
 burnLocked:'The gas cock has a little padlock on it, the kind Lupe keeps the keys to.',
 burnNoPages:'You\'d need something to burn.',
 burnDo:['You feed the pages in a few at a time. They don\'t float. They go under the oil like they\'re glad to.','Then they catch, all at once, and the yellow pencil burns last, a thin line of light in each one.','The smoke goes up the hood and doesn\'t smell like paper. It smells like a theater after the house lights come up.'],
 burnFail:'The burner coughs and won\'t catch. The pages in your hand are warm.',
 struckLine:'Somewhere behind the kitchen wall, a lot of little pins hit the floor at once.',
 kRack:'A proofing rack on wheels, empty trays all the way up.',
 kMixer:'A floor mixer with a hook in it as long as your arm.',
 kSink:'Three sinks: wash, rinse, sanitize. A sign above them says so.',
 kTable:'A steel prep table, floury, scraped clean.',
 kKeys:'A hook by the back door with an empty key ring on it.',
 kKeysOn:'A hook by the back door. Lupe\'s keys hang on it, a ring of them with a plastic donut on the fob.',
 keysOpt:'Take Lupe\'s keys',
 walkShut:'The walk-in freezer. A steel door with a lever handle. Frost on the little window from the inside.',
 walkOpen:'The walk-in freezer. The lever\'s up. The cold coming out of it smells of a lake.',
 walkTry:'You pull the lever. Inside: shelves of frozen dough, a thermometer, frost. Just a freezer.',
 walkSpot:'WALK-IN',
 walkOpts:{sweep:'Look inside',sample:'Check the frost'},
 walkSweep:['The frost on the inside of the door lies in long waves, like a shoreline drawn by somebody who\'d only heard about one.','In the floor drain: grey shingle, a handful, wet. There\'s no gravel anywhere in this kitchen.'],
 walkSample:['The thermometer reads four below. You put your hand on the dough. It\'s soft. Nothing in here is frozen.','The frost tastes of nothing. Not water. Not salt. Nothing at all.'],
 walkFail:'Frozen dough, a thermometer, frost. You\'re missing something.',
 cFreezer:'The walk-in: frost in waves like a shoreline, grey shingle in the floor drain, and nothing in it frozen at four below.',
 kBackroom:'The door to the back room. A strip of light under it.',
 kitchenNight:'Going into a closed shop after the owner locks up',
 // ---- the back room ----
 bDesk:'Big Hat\'s desk. A box of crullers, three styrofoam cups, a phone.',
 bDeskDot:'Big Hat\'s desk. A box of crullers, three cups, a phone. Propped against the phone: a Thanksgiving card, a turkey made of a hand, postmarked Delaware. Inside, in a hand that\'s trying: "To the man in the hat. I don\'t remember you. Thank you anyway. D."',
 deskSpot:'DESK',
 envOpts:{paper:'Read the envelope',sweep:'Go through it'},
 envPaper:['No stamp. No postmark. The shop\'s address in yellow pencil, a little too careful, like somebody copying letters they can\'t read.','The paper inside is the same stock as every side this season turned up. You\'d know it in the dark now.'],
 envSweep:['Inside: a playbill, folded once. THE KING IN YELLOW · A PLAY IN TWO ACTS · ACT II: AT HOME.','Under CAST, nothing. Under AUDIENCE, your field names. All of them. Spelled right.'],
 envFail:'An envelope with a playbill in it. You can\'t make it add up.',
 envFree:['You don\'t need to be told what the paper is. You\'ve been finding it all year.','A playbill, folded once: THE KING IN YELLOW · A PLAY IN TWO ACTS · ACT II: AT HOME. Under AUDIENCE, your field names, spelled right.'],
 cEnvelope:'The envelope came in on its own: no stamp, the shop\'s address in the season\'s yellow pencil. Inside, a playbill: ACT II: AT HOME. Under AUDIENCE, the team.',
 boxSpot:'UNDER THE DESK',boxOpen:'Look under the desk',
 boxLook:'Something\'s shoved under Big Hat\'s desk, behind the wastebasket.',
 boxLine:'Under the desk: a fishing tackle box with a lantern stenciled on the lid. His own.',
 bCork:'Big Hat\'s corkboard. Every case you worked this year, pinned up in a row. The gaps between them look saved for something.',
 bCorkSet:'Big Hat\'s corkboard. Every case you worked this year, and between them pages from a playbill, in an order you didn\'t pin them in.',
 bCorkBare:'Big Hat\'s corkboard. Bare cork, and a lot of little holes.',
 corkSpot:'CORKBOARD',
 corkOpts:{sweep:'Read the board',identify:'Read the pages',tear:'Tear down the pages',free:'Read the board'},
 corkSweep:['The cases, every one you closed this year. Between them, playbill pages, a scene to a page.','They\'re not in the order you worked them. They\'re in the order the play runs. Scene one, scene two. It\'s been a set all season, and you\'ve been dressing it.'],
 corkOcc:['The pages are a play\'s scenes, each with its town in the margin in yellow pencil. Act I, all of it, played out in places you\'ve been.','The last page on the board says ACT II. It\'s pinned over this room\'s door.'],
 corkFail:'Cases and paper. You can\'t see the order in it.',
 corkBareRead:['Under the cork, where it\'s pulled away from the frame, the wood backing is written on. This shop\'s address, in yellow pencil.','It\'s old. Years old. The pencil\'s gone grey in the grain.'],
 cBoard:'Every Season 2 case is on Big Hat\'s corkboard, and the play\'s pages are pinned between them in the order the play runs. The board has been the set.',
 corkA:'You look closer. Nothing yet. Just the gaps, and a feeling about them.',
 tearDo:['You pull the pages down, every one, with the pins still in them. Your hands come away yellow.','The light over the desk flickers, like it\'s waiting for its cue.'],
 tearMid:'The pages won\'t come off now. The pins have gone into the cork like roots. It\'s part of the set.',
 bRack:'A coat rack. One coat on it, and it isn\'t his.',
 bFile:'A filing cabinet with a donut-shop napkin taped to the top drawer: DON\'T.',
 bLights:'Footlights. A row of them along the floor, warm on your shins.',
 struck:'You come back to the back room and it\'s a back room. Bare cork. The tube light, flickering the way it always has.',
 // ---- the deduction (Big Hat, the desk phone, the evening) ----
 phoneRing:'The desk phone is ringing. It\'s the line from the truck across the road.',
 bigHat0:[['BIG HAT','It\'s me. I\'m in the truck across the road, watchin\' my own shop. Feels about as good as it sounds.']],
 hunch:'The address is yours. The audience is you. Ask what kind of play happens to the people watching it.',
 bigHatAsk:'What\'s opening night, Agent?',
 bigHatOpts:['The end of the world. They\'re bringing it here.','Act II. It happens to the audience, and the audience lives here. This room\'s the stage.','The light. Whatever\'s coming needs a light from here.'],
 bigHatRight:[['BIG HAT','...This room.'],['BIG HAT','Then we tear down the set. My cork, my pins. Every page off it, and into somethin\' hot.']],
 bigHatHalf:[['BIG HAT','The light. Sure. Then whatever needs it, take it from \'em first.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatWrong:[['BIG HAT','World\'s been endin\' since I was born. It\'s slow.'],'He hangs up. Out in the shop, something heavy shifts, and a lot of chairs scrape at once.'],
 // ---- the stagehands (the evening, the shop) ----
 handsQ:['Three figures in black work clothes are setting the shop\'s chairs out in rows, quick and quiet, the way a crew does between shows.','Where their faces should be, yellow rags, knotted at the back. One of them looks up at you and points at a chair. Front row.'],
 handsEarly:['Out in the shop the scraping stops. Then the back room door opens, and three figures in black work clothes come in carrying chairs.','Their faces are yellow rags. They\'ve come to set this room too.'],
 handsIntro:'The stagehands strike!',
 handsWin:['They fold up like the chairs, all angles, and then there\'s just black cloth on the lino and three yellow rags.','When you pick up a rag, it\'s only a rag. It smells of greasepaint.'],
 rowsFall:'The chairs in the shop fall in on themselves in their rows, one after another, like a crowd fainting.',
 // ---- the grey shore ----
 cLake:'Grey water to the edge of everything. It\'s very still, and the sky isn\'t in it.',
 cSuns:'Two suns, low, the way you remember them.',
 cTowers:'Towers on the far shore, dark, with rags hanging from them.',
 cStone:'An old stone with a name cut in it. Not one you know.',
 cDoor:'The walk-in\'s door, standing on the shingle by itself. Through its little window: the kitchen, and the light from home.',
 cPhone:'The payphone from the shop wall, standing in the grey water up to its coin slot. It\'s ringing.',
 cPhoneDone:'The payphone from the shop wall, standing in the grey water. Quiet now.',
 phoneSpot:'PAYPHONE',
 phoneAns:'{n} answers',
 phoneCall:['{n} wades out and lifts the receiver. It\'s {b}, on a line from home, saying {n.their} name. {n.Their} real one.','{n} says it back. The shingle under {n.their} feet holds still.'],
 phoneHat:['{n} wades out and lifts the receiver. Big Hat, from a truck on a frontage road a long way off: "{f}. It\'s you. Answer to it."','{n} does. The shingle holds still.'],
 phoneLead:'It rings again, for the next of you, and the shingle runs east and doesn\'t turn back.',
 phoneLeadNote:'Whatever\'s waiting down this shore has one less hold on {n}. {n.They} can feel it.',
 phoneAgain:'The payphone is quiet for {n}. Somebody already said {n.their} name.',
 shoreIn:'The step past the walk-in is shingle, grey, and the air is the wrong temperature. Two suns stand over a grey lake. Down the shore, a payphone is ringing.',
 loopLap:'The walk-in\'s door, standing on the shingle. Again. You walked east the whole way.',
 loopBreak:'The shingle runs on east and doesn\'t turn back. Ahead, a road made of stones.',
 waterSpot:'WATERLINE',
 waterLook:'The waterline. Footprints in the shallows, going east, all of them. None on the shingle.',
 waterOpts:{track:'Follow the footprints',climb:'Walk the shallows'},
 waterOk:'You walk where the cast walked, in the grey water to the ankle, and the shore lets you go east.',
 waterFail:'You lose the footprints. The shingle, and the walk-in\'s door, again.',
 castLook:'Someone standing very still with a page in their hand. One line on it is underlined in yellow pencil. Their face won\'t stay in focus.',
 castTalk:[['???','I know my line. I just don\'t know my name. Isn\'t that funny?']],
 // ---- the road of stones ----
 rStone:'A stone with a name cut in it.',
 rStoneDoor:'Among the stones, a door standing on its own, frame and all. You know it. You walked through it in {c}.',
 rRoad:'Flat grey stones, laid end to end, worn in the middle like a church step.',
 rStage:'A stage on the water: bare boards on posts. Nobody on it.',
 rLamp:'The street light from the lot, sunk to its shoulders in the grey water beside the stage. Still lit. The only warm thing here.',
 rLampLit:'The street light from the lot, sunk to its shoulders in the grey water. Your lantern burns the same color.',
 sunkSpot:'STREET LIGHT',
 sunkOpt:'Light your lantern from it',sunkClimb:'Climb up to the housing',
 lampLit:['You reach up into the lamp\'s housing with the lantern\'s wick, and it takes the light like a kid taking a hand.','The flame burns the color of the lot on a wet night. The color of home. It doesn\'t flicker here.'],
 lampMiss:'The housing\'s too hot and too high. The wick won\'t take.',
 rGate:'A gate between two towers, black, tall as the overpass. Rags of yellow hang across it and stir with no wind.',
 ticketsQ:['Two tall figures step onto the road from between the stones, in livery gone to tatters, each with a lantern that gives no light.',['TICKET TAKER','Tickets.'],['TICKET TAKER','The house is nearly full. Tickets, please.']],
 ticketOpts:{talk:'"We\'re the audience."',fight:'Push past them'},
 ticketTalk:'One of them reads your faces like a ticket stub, bows from the waist, and steps back off the road. The other doesn\'t move.',
 ticketFail:'They look at each other. "No ticket," says one, gently, and they close in.',
 ticketsIntro:'The ticket takers want to see your tickets!',
 ticketsWin:['They fold down onto the stones like dropped coats. Their lanterns roll away and go out, though they were never lit.'],
 driftLook:'Someone in a pale mask and a parka drifts along the boards, dancing to music you can\'t hear. They\'ve left the party, and they\'re looking for a partner.',
 // ---- the hall ----
 hFloor:'Black stone, swept for a dance.',
 hHang:'Hangings, tattered, the color of old brass.',
 hPillar:'A pillar. It goes up out of the light.',
 hDais:'A dais at the top of the hall, and a chair on it no one should sit in.',
 hLectern:'A lectern with a prompt book open on it, and beside the book a pale mask on a stand.',
 hLecternDone:'A lectern, and a pale mask on a stand.',
 hDoor:'The way you came in. The road is out there.',
 hSettle:'This is the hall. You\'ve been here before, this afternoon, for a second.',
 hall1:['The hall is long and black, and full of people dancing. Ordinary people in their own clothes, a parka, a lineman\'s jacket, a church dress, all in pale masks.','There\'s no music. They dance to it anyway. At the top of the hall, on a dais, someone in tatters the color of old brass sits very still and watches you come in.'],
 masqH:'The masquerade',
 hallWorst:'Among the dancers you know a coat, a walk. It\'s {who}, from {c}, under a pale mask, dancing.',
 hallKenzie:'Among the dancers, a girl in a bait shop T-shirt with her braid down her back. Kenzie. She doesn\'t look your way.',
 hallDot:'Near the lectern, a woman in a dispatcher\'s headset waits for her cue. Dot Ferrell. Her mask is in her hand.',
 hallChorus:'The dancers move in two long lines, the chorus, all the way up to the dais.',
 hallNoChorus:'There are fewer dancers than there are places for them. Gaps in the lines, like an understudy didn\'t show.',
 roleOffer:['A dancer stops in front of {n} and holds out a page. One line on it is underlined in yellow pencil, and the role beside it has nobody\'s name.','It\'s a part from {c}. Nobody played it to the end. Somebody has to.'],
 roleWho:'WHO TAKES IT?',
 roleTake:'{n} takes it',
 roleSaved:'From the back of the hall, someone calls {n}\'s name, {n.their} real one. {w}, from {c}, standing among the audience in a coat {w2} wore the day you got {w2} out. {n} answers to it, and the page goes to nobody.',
 roleCast:'{n} reads the line. It fits {n.their} mouth like a borrowed coat.',
 roleShook:'{n}\'s name won\'t hold still. For the rest of the scene, people keep calling {n.them} something else.',
 roleHeld:'{n} hands the page back. {n.They} {n:keeps|keep} {n.their} own name.',
 roleH:'An empty role',
 roleRedeem:'{n} takes the page so nobody else has to. It costs. It\'s worth it.',
 savedW:{'still-life':['Mireille','she'],'high-water':['Pat Hennessey','he']},
 // the protect-the-innocent moment: a cast stranger at the back of the hall
 strangerLook:'A man in a nurse\'s scrubs stands very still at the back of the hall with a page in his hand. His face won\'t stay in focus.',
 strangerQ:['He says his line very quietly, over and over. It isn\'t working. He\'s been here a long time.'],
 strangerOpts:{read:'Say his name for him',talk:'Tell him the show\'s over'},
 strangerGo:'Whoever goes to him has to cross the dancers. They\'ll try to give you a part. Go?',
 strangerOk:[['???','...Raymond. It\'s Raymond.'],'He lets go of the page. It falls and doesn\'t land. He takes your arm like a man on ice and doesn\'t let go.'],
 strangerFail:'He looks through you and says his line again.',
 strangerWith:[['RAYMOND','I\'m with you. I\'m not letting go of this sleeve.']],
 // the lectern: the prompt book, and Season 1's box
 cueOpts:{identify:'Read the prompt book',records:'Find the cue'},
 cueRead:['The prompt book is the play, both acts, in a stage manager\'s hand, with every cue marked in yellow pencil.','The last line is his. The cue for it is the unmasking: "You, sir, should unmask." "I wear no mask." After that, the scene can only end one way.','Unless somebody in it says what the script can\'t hold. The margin says so, in a smaller, frightened hand.'],
 cueFail:'Pages and pages of a play. The words slide when you look straight at them.',
 cCue:'The prompt book: the King\'s last line is cued from the unmasking. Answer it with anything the script can\'t hold, and the scene breaks.',
 boxAsk:['From the dais, very polite, the host speaks for the first time.',['THE KING','You have something of mine. A collector. He was very good at his work.'],['THE KING','Give him back, and I\'ll find him a part. There is always a part.']],
 boxOpts:['Open the box and hand him over','Keep it shut'],
 boxQ:'Open the sealed box here? Whatever\'s in it won\'t go back in.',
 boxOpenDo:['You break the seal. The lid comes up on its own.','A tall, polite man unfolds out of a box too small for him, smoothing his coat. He has half a ledger under his arm.',['THE ALMONER','Ah. The second act. I did wonder.'],'He walks to the lectern, puts on the pale mask without being asked, and goes to stand by the dais. Every page of the half ledger goes with him.'],
 boxAccounts:'Something lets go of {n}. A line {n.they} {n:has|have} been hearing in the shower all year goes quiet.',
 boxShut:'You keep the lid down. The host inclines his head, as if you\'ve chosen a seat.',
 // ---- the unmasking and the boss: the King in Yellow ----
 bossQ:'At the foot of the dais, the dancers part. The host is waiting.',
 bossOpts:['Go on','Not yet'],
 unmask1:['The music you can\'t hear stops. Every dancer in the hall turns toward the dais.'],
 unmaskCamillaDot:['CAMILLA','You, sir, should unmask.'],
 unmaskCamilla:['A DANCER','You, sir, should unmask.'],
 unmaskTo:'She says it to {n}. {n} is standing in the Stranger\'s place, and the mask is on {n.their} face, and {n.they} didn\'t put it there.',
 unmaskLead:'She says it to you. The host holds out the pale mask from the lectern, offering it, as if to say: your line.',
 unmaskLine:'Everyone is waiting for the answer. You know the answer. It\'s on the tip of your tongue: "I wear no mask."',
 unmaskOpts:['Tell the truth: "We work here. This is our break room."','A kindness: "You look tired. Sit down."','A joke: "Is there a two-drink minimum?"','A refusal: "No."','Say the line'],
 unmaskSaid:['"I wear no mask."','The host stands. The hall breathes out. The scene goes on, one line nearer its end.',['THE KING','Then the play may go on to its last line.']],
 unmaskOpts2:['Tell the truth: "We work here. This is our break room."','A kindness: "You look tired. Sit down."','A joke: "Is there a two-drink minimum?"','A refusal: "No."','Let it play'],
 letQ:'Let the scene play to its end? The host gets his last line.',
 broke:['Nobody in the hall knows what comes next. It isn\'t in the book.','The mask on the stand cracks across, quietly. The host rises from his chair, and the tatters rise with him.',['THE KING','How rude.']],
 bossIntro:'The King in Yellow comes down from the dais!',
 bossThin:'Scenes are missing from his play. He has to improvise, and it shows.',
 bossStrong:'His play is word-perfect. Every scene was played to its end.',
 bossIdent:'You already know: fire takes him on the tatters, and an ad-lib throws him off his script.',
 bossDot:'In your ear, as if down a phone line: Dot\'s voice. "His cue\'s the mask, hon. Don\'t give it to him." He loses his place.',
 bossWalker:'{n} knows how this scene ends. {n.They} {n:says|say} the last line before he can, wrong, on purpose, and he flinches.',
 bossLit:'The lantern in {n}\'s hand burns the color of home. He won\'t look at it.',
 cast:'The host turns to {t}, kindly. "You. You\'d be wonderful."',
 castOk:'{t} keeps {t.their} own name.',
 castFail:'{t} starts to say a line {t.they} never learned, and loses the next turn getting {t.their} own name back.',
 castSpared:'He looks for an empty part to give and finds the Almoner standing in it, mask on. He frowns.',
 castPhone:'The host reaches for {t} and finds nothing to hold. Somebody already called {t.them} home.',
 song:'He sings a few bars of something old, with a lot of water in it.',
 songLabel:'His song',
 burn:'The lantern\'s light catches his tatters. {h} more.',
 phase2:'The tatters rise. The black stars come out over the hall. And the pale mask, it turns out, is not a mask.',
 phaseH:'The mask that isn\'t a mask',
 lash:'The tatters lash out across the floor.',
 adlib:'{n} reads the playbill out loud, wrong: the cast list in the wrong order, the ads at the back, the bit about no flash photography.',
 adlibFree:'{n} reads a page from another town out loud, a part nobody wrote for this hall, and none of it is his.',
 adlibOk:'He loses the line. He stands there, waiting for a cue that doesn\'t come.',
 adlibFail:'He talks right over {n.them}, kindly, and goes on.',
 adlibDone:'He\'s listening for it now. It won\'t work twice.',
 adlibNone:'Nothing here is following a script.',
 // ---- endings ----
 end1:['He sinks down on the steps of his dais in a heap of brass-colored rags. The last line is right there, on his lips. He doesn\'t say it.'],
 endClean:['The hall folds like scenery. The pillars fall flat, painted on the back. The grey lake rolls up like a backdrop.','You\'re standing in the back room with the lantern still lit, in front of a bare corkboard. The tube light flickers the way it always has.','Somewhere, a couple dozen people sit up in their own beds with their own names. Mostly.'],
 endCostly:['He\'s beaten, but the play isn\'t. Its pages are still pinned somewhere, or the light it needed is still burning in the wrong place. It wants its roles filled, so it can stay shut.','Somebody has to stay on this shore and hold his last line unsaid.'],
 stayQ:'WHO STAYS?',
 stayDot:'Dot',stayAlm:'The Almoner',stayStranger:'One of the cast',stayAgent:'{n} stays',
 stayAgentQ:'{n} stays on the grey shore for good, holding the door shut. {n.They} won\'t come back. Go on?',
 stayDotDo:['The payphone on the shore rings once. Dot, from Records: "I\'m comin\' in, hon. Somebody has to keep the line."','She comes through the walk-in in her headset, kisses the top of Big Hat\'s chair on the way, and walks down to the water. She doesn\'t look back. She waves.'],
 stayAlmDo:['The Almoner takes off his hat. "I always did prefer the back of the house," he says, and goes down to the water with his half ledger, and every name in it goes with him.'],
 stayStrangerDo:['One of the cast, a stranger whose face never stayed in focus, walks down to the water with a page in hand and sits on a stone with no name on it.','"I know this one," they say. It\'s a kindness. It isn\'t one you can repay.'],
 stayAgentDo:['{n} hands {n.their} badge to {f} and walks down to the grey water.','"Somebody\'s got to hold the door," {n} says, and sits down on a stone with {n.their} own name cut in it, fresh, and doesn\'t look back.'],
 endWorst:['"I wear no mask," you hear yourself say, and the host says his last line, the one the play was for.','The curtain comes down.'],
 worstWake:'Thanksgiving morning. You wake in the back room, in the chairs, with your coats on. You don\'t remember the night. The corkboard is full of cases. Nobody here pinned them.',
 dawn:{clean:['Thanksgiving morning. Rain. Lupe comes in at six to turn the fryer on, because she forgot it was a holiday, and finds you all asleep in a booth.','"You look like hell," she says, and makes coffee, and doesn\'t ask.'],
  costly:['Thanksgiving morning. Rain. Lupe comes in at six because she forgot it was a holiday, and finds you in a booth not talking.','She makes coffee. She puts down one more cup than there are of you, and then takes it away again, and doesn\'t ask.'],
  worst:['Lupe comes in at six because she forgot it was a holiday. She finds the chairs out in rows, facing the back room, and sits down in the front row, and waits.']},
 dawnStranger:'In the booth by the window, a man in a nurse\'s scrubs sleeps with his head on his arms. When he wakes he knows his name. He asks for a ride to his sister\'s.',
 // ---- the people ----
 lupe:{day:[['LUPE','Lupe. I own the place. Thirty-one years and I never once closed. Tonight I\'m closing.'],'There\'s a yellow pencil behind her ear.',['LUPE','Your boss is in the back. He\'s always in the back.']],
  told:[['LUPE','Go home after. All of you. It\'s a holiday.']],
  noticed:[['LUPE','I don\'t ask what you people do back there. I never asked. Don\'t make me start today.']]},
 lupeOpts:{read:'Watch how she looks at the back room',talk:'Ask why she\'s closing'},
 lupeClue:[['LUPE','...You want to know? For a month now, I come in at five, the chairs are out.'],['LUPE','In rows. Facing the back. Facing his door. Like for a show.'],['LUPE','I put them back. Next morning, the same. Mateo says I\'m tired. I\'m not tired. I\'m closing.'],'She touches the pencil behind her ear, and frowns at it.',['LUPE','This isn\'t mine. I don\'t use pencils. I found it in my hair.']],
 cLupe:'For a month Lupe has found the shop\'s chairs set out in rows every morning, facing the back room, like for an audience. The yellow pencil behind her ear isn\'t hers.',
 cPencil:'A yellow pencil, sharpened at both ends, from behind Lupe\'s ear. The season\'s small sign, in your own shop.',
 lupeKeys:[['LUPE','Here. He\'ll want these back. The little one\'s the fryer gas. Don\'t burn my place down.']],
 lupeNo:[['LUPE','I have to wipe down the case. Ask me later.']],
 mateo:{day:[['MATEO','I\'m Mateo. I do the fryer. You want the last maple bar, it\'s yours, I\'m not taking it home.'],['MATEO','Place hums at night now. Like a fridge, but there\'s no fridge. Tía says I\'m imagining it.']],
  told:[['MATEO','The pilot\'s finicky. If it goes out you gotta light it by hand, or crank the oil way up. Nobody but me can do it.']]},
 merv:{day:[['MERV','Merv. Every Wednesday, twenty years. Coffee black, one cruller, don\'t talk to me till it\'s gone.'],'He\'s wearing sunglasses. It\'s pouring.'],
  told:[['MERV','You see one on your way home, you don\'t read it. That\'s all I\'m sayin\'.']],
  no:[['MERV','Cruller ain\'t gone yet.']]},
 mervOpts:{talk:'Wait for the cruller to be gone',read:'Ask about the sunglasses'},
 mervClue:[['MERV','...All right. Every truck stop on I-5, Redding to Bellingham. A playbill in the window, this month. Same one.'],['MERV','Yellow paper. A play. Two acts. Nobody I asked put it there.'],['MERV','And tonight, comin\' up on this exit, the sign didn\'t say Cole Creek.'],'He takes off the sunglasses. His eyes are fine. He puts them back on.',['MERV','I ain\'t sayin\' what it said. You\'ll see it or you won\'t.']],
 cMerv:'Merv: every truck stop on I-5 from Redding to Bellingham has had the same playbill in the window this month. Tonight the exit sign for Cole Creek read a word he won\'t say.',
 yoakum:{day:[['TROOPER YOAKUM','Trooper Yoakum. Coffee to go and then twelve hours of people drivin\' to their mothers\'.'],['TROOPER YOAKUM','Quiet exit, this one. Nobody gets off at Cole Creek on purpose.']],
  chief:[['TROOPER YOAKUM','Folks, I don\'t know what you do in Lupe\'s back room and I like it that way. Keep it that way.']]},
 family:'A family in a booth with a pie in a carrier. "It\'s for my mother. She hates pie."',
 sweater:'A man in a reindeer sweater with two dozen to go. "Office party. On a holiday. Don\'t ask."',
 scrubs:'A woman in scrubs going off shift, eating a glazed with her eyes shut.',
 dancer:'Someone dancing in a pale mask, slow, to music you can\'t hear. They don\'t see you.',
 dotCast:[['CAMILLA','Not now, hon. I\'m on soon.'],'She looks at you like she almost knows you.'],
 kenzieCast:'Kenzie dances with her eyes shut. When you say her name she smiles, but not at you.',
 king:[['THE KING','Welcome. Find your seats. We\'re nearly at the end.']],
 // ---- Dot at midnight (LANTERN 04's marks) ----
 dotCall:['In the back room the desk phone rings, and rings, and you go.',['DOT','It\'s Dot. From Records. I\'m at my desk. I never once worked a holiday till this one.'],['DOT','Big Hat said you\'d be at the shop. Listen, hon. I know that play. I was in it.'],['DOT','His cue\'s the mask. When they say "unmask", don\'t you say the next line. Say anything else.'],['DOT','And he can\'t stand a light from home. Bring him one.']],
 // ---- overstepping ----
 noticed:['Lupe watches you go into the back room and doesn\'t say anything. That\'s worse.'],
 chief:['Trooper Yoakum\'s cruiser rolls back into the lot, slow, wipers going.',['TROOPER YOAKUM','Got a call about a grease fire. In a closed shop. On a holiday.'],['TROOPER YOAKUM','I\'m gonna drive around the block. When I come back, I want to smell donuts.']],
 call:['The desk phone rings in the back room.',['BIG HAT','I\'m gettin\' calls from Olympia about my own shop. Tighten it up.']],
 feds:['A black car with Virginia plates noses into the lot under the overpass. Three men in dark suits get out and don\'t look at the shop.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the building.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the wet asphalt. One of their radios keeps asking for a status, then stops asking.'],
 // ---- the debrief (the back room) ----
 db:{
  clean:[['BIG HAT','Couple dozen folks across the country woke up this mornin\' knowin\' their own names. Most of \'em cried. None of \'em know why.'],['BIG HAT','{x} clues outta {t}. Sit. Have a cruller. It\'s a holiday.']],
  costly:[['BIG HAT','It\'s shut. It\'s shut \'cause somebody\'s holdin\' it shut.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','I don\'t remember last night. You don\'t remember last night. Board\'s full.'],['BIG HAT','Sit. Just... sit.']],
  struck:['BIG HAT','My cork\'s bare. I\'m gonna leave it bare a while.'],
  lit:['BIG HAT','You walked a light from my lot into that place. Street light\'s back on the pole this mornin\'. County still says it ain\'t there.'],
  stranger:['BIG HAT','The fella in the scrubs. Raymond. Drove him to his sister\'s myself. She screamed. The good kind.'],
  almoner:['BIG HAT','You give him back. I don\'t want to know how. Upstairs called. Upstairs said "oh."'],
  wrong:['BIG HAT','End of the world. You told me end of the world. It was a lot smaller than that, and a lot worse.'],
  rows:['BIG HAT','Lupe\'s chairs. Somebody busted every one of \'em. I\'m payin\' for the chairs.'],
  grease:'A grease fire in a closed shop',greasePass:[['BIG HAT','Grease fire. Old fryer, holiday, nobody hurt. Lupe\'s insurance man nodded the whole time.']],
  party:'A private party, after hours',partyPass:[['BIG HAT','Private party. Staff only. Things got broke. Things get broke at parties.']],
  weak:'Kids',weakPass:[['BIG HAT','Kids. On a holiday. Nobody blinked.']],
  easy:'Nothing happened. We were closed.',easyPass:[['BIG HAT','Closed for Thanksgivin\'. Sign\'s right there on the door. Nothin\' to see.']],
  safe:'Already filed: a gas leak',safePass:[['BIG HAT','Gas leak. Shop\'s old. Everybody went home.']]},
 home:[['BIG HAT','Somethin\' in there offered me a mask, too. Told him I already got a hat.'],['BIG HAT','That\'s the season.'],['BIG HAT','Go home. I mean it this time. Home.']],
 filedBill:['BIG HAT','The playbill goes in a box, and the box goes in a hole, and the hole gets a lid.'],
 filedBook:['BIG HAT','The book. Whole play, both acts. That one I\'m burnin\' myself. Don\'t watch.'],
 shake:['BIG HAT','Happy Thanksgivin\'. Take a cruller for the road.'],
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v|t|x|c|y|h|i|who|f)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// lines about an agent: their name and pronoun tokens filled for that agent (spec 022)
const forM=(t,m,o={})=>fillT(t,Object.assign({n:m.name,'n@':m.a},o));
const playM=async(seq,m,o)=>{for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],forM(l[1],m,o));else await say('',forM(l,m,o))}};
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 015, Card; spec 009, step 4): LANTERN 06, the finale. The board adds SEASON FINALE · and
// the gold edge, since the season data marks it the finale.
const caseCard={file:6,title:'STRIKE',town:'COLE CREEK',place:'EXIT 52 DONUTS · COLE CREEK, WA',
 hook:['Opening night. The address is ours.','Somebody\'s been building a set all season.'],pin:'#7a1a18'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// The boss is at the Season finale boss row (70–80 HP, 55–65%). Every fight here rolls lasting injuries at +2.
// 'scripted': playing a part; an ad-lib (the playbill) stops it a round.
const EN={
 // the stagehands (the evening, the shop; an unnatural story fight, 2 skulls, 30 HP in all)
 stagehand:{name:'Stagehand',tier:'ordinary',hp:10,dex:12,hit:50,dmg:'1d3+1',skulls:2,tags:['unnatural','burns','scripted'],resist:['poison'],weak:'fire',
  weakLine:'Black work clothes and a yellow rag for a face, quick between scenes. Fire takes it double; an ad-lib leaves it waiting for a cue.',moves:[['hit',1]],verb:'swings a chair at',die:'folds up like a chair',face:[10,2,20]},
 // the ticket takers (midnight, the road of stones; an unnatural story fight, 2 skulls, 28 HP; one bows out to "we're the audience")
 tickettaker:{name:'Ticket taker',tier:'tough',hp:14,dex:11,hit:50,dmg:'1d4',skulls:2,tags:['unnatural','burns','scripted'],resist:['poison','bleed'],weak:'fire',
  weakLine:'Tall, in livery gone to tatters, with a lantern that gives no light. Fire takes it double. Nothing in it bleeds.',moves:[['hit',2],['bleed',1]],verb:'clips',die:'folds down onto the stones like a dropped coat',face:[12,2,22],
  horror:{tier:'unsettling',kind:'unnatural'}},
 // the danger zone (the road by the pier): dancers who've left the masquerade
 drifter:{name:'Drifting dancer',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d3+1',skulls:1,tags:['unnatural','scripted','burns'],resist:['bleed'],weak:'fire',
  weakLine:'Someone from the masquerade, looking for a partner. Fire takes it; an ad-lib throws it.',moves:[['hit',1]],verb:'takes hold of',die:'sits down on the boards and takes off the mask; there\'s nobody under it',face:[10,2,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the King in Yellow (Season finale boss row; tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2
 // and HP are set per run in bossFight() from the case's choices and the season's marks. Weakness: fire, a light from home.
 kingyellow:{name:'The King in Yellow',tier:'boss',boss:true,hp:78,dex:13,hit:60,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:['unnatural','burns','scripted'],resist:['stun2','poison'],weak:'fire',
  weakLine:'A host in tatters. Fire on the tatters does double, and a light from home burns him. An ad-lib throws him off his script a round; he can\'t be stopped two turns running.',glow:true,face:[30,4,26],
  moves:[['hit',3],['cast',2],['song',1]],verb:'reaches for',die:'sinks down on the steps of his dais',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind; once per case each (SAN loss table). Net budget 6–10 with the two motivation moments.
const HORRORS={
 early:{id:'early',tier:'unsettling',kind:'unnatural',all:true,label:TEXT.earlyH},
 rows:{id:'rows',tier:'unsettling',kind:'helplessness',all:true,label:TEXT.rowsH},
 masq:{id:'masq',tier:'disturbing',kind:'unnatural',all:true,label:TEXT.masqH},
 mask:{id:'nomask',tier:'severe',kind:'unnatural',label:TEXT.phaseH}
};
// the playbill: an ad-lib in battle. Persuade or Empathy, whichever is better; once a fight. On anything scripted it
// stops it a round. Each hidden side from an earlier case is one more, with no roll, in the boss fight (at most two).
const adlibUse=async m=>{
 const fs=aliveFoes().filter(e=>(e.tags||[]).includes('scripted'));if(!fs.length){await bsay(TEXT.adlibNone,900);return true}
 const free=Bt.boss&&(G.flags.freeAdlibs|0)<Math.min(2,hiddenSides());
 if(!free&&Bt.used.adlib){await bsay(TEXT.adlibDone,1000);return true}
 const t=fs.length>1?await uiTarget(m,{foes:true}):fs[0];if(!t)return false;if(!(t.tags||[]).includes('scripted')){await bsay(TEXT.adlibNone,900);return true}
 if(free){G.flags.freeAdlibs=(G.flags.freeAdlibs|0)+1;await bsay(forM(TEXT.adlibFree,m),1400);await bsay(TEXT.adlibOk,900);await foeStatus(t,'stun');return true}
 Bt.used.adlib=1;
 const sk=chanceOf(m,'Persuade')>=chanceOf(m,'Empathy')?'Persuade':'Empathy',o=SR.pct(chanceOf(m,sk));
 await bsay(forM(TEXT.adlib,m),1200);bres(sk.toUpperCase(),o);
 if(!o.ok){tried(m,sk);await bsay(forM(TEXT.adlibFail,m),1000);return true}
 await bsay(TEXT.adlibOk,900);await foeStatus(t,'stun');return true};
const CASE_ITEMS={
 playbill:{name:'The playbill',type:'Evidence',kind:'unnatural',pin:1,desc:'THE KING IN YELLOW · A PLAY IN TWO ACTS · ACT II: AT HOME. Your field names under AUDIENCE. Battle: read it aloud, wrong (Persuade or Empathy): anything playing a part stops a round. Once a fight.',battleUse:adlibUse},
 lupekeys:{name:'Lupe\'s keys',type:'Tool',kind:'ordinary',pin:1,passive:1,desc:'A ring of keys with a plastic donut on the fob: the walk-in, the alley, and a little one for the fryer\'s gas.'},
 promptbook:{name:'The prompt book',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'The whole play, both acts, every cue marked in yellow pencil. The last line is cued from the unmasking.'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a donut shop off the interstate
const LOOT=['coffee','painkillers','bandage','roadflare','firstaid'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['envelope','board','lupe','lamp','freezer','merv'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
const hasKeys=()=>!!holderOf('lupekeys')||(G.fs.pack||[]).some(it=>it.k==='lupekeys');

// ================= WHAT THE SEASON LEFT (spec 025; spec 027: every closed regular case; the finale reads the most) =====
// Each closed Season 2 regular case's ending: clean −4 HP to the boss, worst +4 (at most a step either way: −8 to +8)
// and its cast person dances in the hall, costly leaves an empty role offered to one agent crossing the hall. Each side:
// burned −2, bagged +2 (pinned on the corkboard: striking the set cancels it), hidden one free ad-lib in the boss fight
// (at most two). The two People marks: that person calls an agent's real name in the hall (sheds one casting). The
// Place and Evidence slot marks: one line each. LANTERN 04: Dot home phones the shop at midnight (Identify free, and
// her cue −6); Dot cast plays Camilla; Dot forgot leaves a card on the desk. LANTERN 05: the walker knows the last line
// (−6, if in the party); the custom broken leaves the hall no chorus (the song lands on one agent); the custom stood
// puts Kenzie in the hall. Season 1's finale: Big Hat's state and the sealed box.
const S2_REG=['still-life','sunrise-service','golden-years','high-water','phase-four','ghost-light'];
const PEOPLE=['still-life','high-water'],PLACE=['sunrise-service','phase-four'],KEPT=['golden-years','ghost-light'];
const ENDS=['clean','costly','worst'],SIDES=['hidden','bagged','burned'];
const CAST={'still-life':'Mireille Thibodeau','sunrise-service':'Noah Judd','golden-years':'Lorraine Tibbs','high-water':'Pat Hennessey','phase-four':'Patty Dobbs','ghost-light':'Rosa Delgado'};
const KEPT_ITEM={'golden-years':'the Desert Rose master key','ghost-light':'Walter\'s booth key'};
const endOf=id=>{for(const e of ENDS)if(hasMark(`s2-${id}.end-${e}`))return e;return null};
const endStep=()=>{let d=0;S2_REG.forEach(id=>{const e=endOf(id);if(e==='clean')d-=4;else if(e==='worst')d+=4});return Math.max(-8,Math.min(8,d))};
const sideCount=k=>S2_REG.filter(id=>hasMark(`s2-${id}.side-${k}`)).length;
const hiddenSides=()=>sideCount('hidden');
const closedRegular=()=>{const s=loadSeason();return S2_REG.filter(id=>s.cases[id]&&s.cases[id].state==='closed').sort((a,b)=>(s.cases[a].at|0)-(s.cases[b].at|0))};
const S1=()=>(loadSeason().past||[]).find(x=>x&&x.season===1)||null;
const s1End=()=>{const p=S1();return p&&p.finale||'clean'};
const kitBox=()=>party.find(m=>gearOf(m).it.some(it=>it.k==='boxed'))||null;
const boxHere=()=>!!kitBox()||(G.fs.pack||[]).some(it=>it.k==='boxed');
const l05=()=>{const e=loadSeason().cases['lantern-05'];return e&&e.state==='closed'&&e.facts&&e.facts.arc||{}};
const walker=()=>{if(!hasMark('s2-lantern-05.lake-walked'))return null;const id=l05().walker;return id&&live().find(m=>m.a.id===id)||null};
// the Stranger: whoever the King cast hardest: an account agent, else the agent who walked at LANTERN 05, else nobody
// an account, or an agent marked by a personal arc for this finale (home.js readPast), until the accounts clear
const acctOf=m=>!!(m.a.account||readPast(m.a)&&!G.flags.acctClear);
const stranger=()=>live().find(acctOf)||walker()||null;

// ================= THE TIMES =================
// G.flags.ph: 0 the afternoon, 1 the evening, 2 midnight. Each turn is at the team's car in the lot, with Go on / Not yet
// naming what closes.
const ph=()=>G.flags.ph|0;
const light=()=>ph()===0?'day':'night';
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013) and the case's own: burning the pages in the fryer, lighting the lantern
const burnMod=()=>(intelOn('shop')?10:0)+(G.flags.deduce==='right'?10:0);
const lightMod=()=>(intelOn('light')?10:0)+(G.flags.deduce==='half'?10:0);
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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>said(TEXT[n.talkAs||n.id]||TEXT.dancer))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.talkAs]||TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const rebuild=()=>{G.M=MAPS[G.map]()};
// the shift exits (spec 026) from the SHIFTS table, so the never-stranded walk checks exactly what the map does
const shiftExits=(M,name,keys,only)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{if(keys&&!keys.includes(k))return;const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=only?async()=>{if(G.dir===only)await f()}:f});
// Carcosa's maps: always night, the NIGHT tag reads ??? (Art, Season 2 look; spec 034, kit 26)
const carcosa=M=>{M.nightTag=BLS.MAPHUD.unknown;M.carcosa=1;M.alpha=.58;M.warm='#f4eebc';M.lantern=!!G.flags.lit;return M};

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
 if(P<2){put(M,'payphone',20,10);M.O['20,11']=M.O['21,10']=look(TEXT.payphone);put(M,'streetlamp',25,12);hotAll(M,['25,13','24,12','26,12'],lampSpot())}
 else{put(M,'bolts',20,10,1,1,{walk:1,wall:1});M.O['20,11']=M.O['21,10']=look(TEXT.phoneGone);put(M,'bolts',25,12,1,1,{walk:1});M.O['25,13']=M.O['24,12']=M.O['26,12']=look(TEXT.lampGone)}
 // the alley: the dumpster and the grease bin against the overpass's retaining wall
 put(M,'dumpster',23,5,2,1);lookAll(M,['23,5','24,5','23,6','24,6'],TEXT.dumpster);put(M,'greasebin',27,5);M.O['27,6']=look(TEXT.grease);
 put(M,'stalls',8,14,24,3,{walk:1});
 // the fence and the bramble along the bottom
 put(M,'fence',0,21,36,1);block(M,0,21,36,3);put(M,'bramble',0,22,36,2,{walk:1});lookAll(M,row(0,20,36),TEXT.fence);
 // the team's car: it moves the time on
 put(M,'car',28,15,3,1,{tint:'#4a5a6a'});[28,29,30].forEach(x=>M.O[x+',15']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the frontage road, west and east: not tonight
 bounceDir(M,['0,12','0,13','0,14','0,15','0,16','0,17','0,18','0,19','0,20'],TEXT.west,'right');
 bounceDir(M,['35,12','35,13','35,14','35,15','35,16','35,17','35,18','35,19','35,20'],TEXT.east,'left');
 const NP=[];
 if(P===0){put(M,'car',12,17,3,1,{tint:'#e8e4dc',cruiser:1});lookAll(M,row(12,17,3),TEXT.cruiser);
  NP.push({id:'yoakum',x:15,y:16,dir:'left'},{id:'f2',x:6,y:13,dir:'down',talkAs:'sweater'})}
 else if(P===1&&stepAt('Local chief')){put(M,'car',12,17,3,1,{tint:'#e8e4dc',cruiser:1});lookAll(M,row(12,17,3),TEXT.cruiser);NP.push({id:'yoakum',x:15,y:16,dir:'left'})}
 M.npcs=folkOf(NP);
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- EXIT 52 DONUTS, front of house (20 x 12) ----
// The menu board and the urns on the back wall, the swing door to the kitchen at (16, 2); the counter with the donut
// case and its stools; booths on the right; the front door at (10, 11). Evening and midnight: chairs in rows on the left.
function buildShop(){const P=ph(),F=G.flags,M=room('shop','EXIT 52 DONUTS',20,12,'v',{alpha:P?.66:.8,warm:'#fff0c8'});
 put(M,'menuboard',1,0,7,3,{walk:1});lookAll(M,row(1,2,7),TEXT.sMenu);put(M,'urns',9,0,3,3,{walk:1});lookAll(M,row(9,2,3),TEXT.sUrns);
 put(M,'swingdoor',16,0,1,3,{walk:1});door(M,16,2,'kitchen',3,8,'up');M.O['15,2']=M.O['17,2']=look(TEXT.sSwing);
 put(M,'donutcase',1,4,8,1,{empty:P>0});lookAll(M,row(1,4,8),TEXT.sCase);M.O['9,4']=lostSpot();
 for(const x of[2,4,6,8]){put(M,'stool',x,5);M.O[x+',5']=look(TEXT.sStool)}
 for(const[x,y]of[[12,4],[16,4],[12,7],[16,7]]){put(M,'booth',x,y,2,2);lookAll(M,row(x,y,2).concat(row(x,y+1,2)),TEXT.sBooth)}
 if(P>0)for(const y of[7,9]){put(M,'chairrow',1,y,7,1,{down:!!F.rowsDown});lookAll(M,row(1,y,7),F.rowsDown?TEXT.sRowsDown:TEXT.sRows)}
 door(M,10,11,'lot',8,11,'down');
 const NP=[];
 if(P===0)NP.push({id:'lupe',x:5,y:3,dir:'down'},{id:'merv',x:4,y:6,dir:'up'},{id:'f1',x:14,y:6,dir:'up',talkAs:'family'},{id:'f3',x:18,y:9,dir:'left',talkAs:'scrubs'});
 M.npcs=folkOf(NP);M.arrive=shopArrive;return M}

// ---- THE KITCHEN (18 x 10) ----
// The walk-in freezer in the back wall: its door at (4, 2) is the wrong door (spec 026, tool 2): in state 'a' only a
// freezer; in state 'b' (midnight) it opens onto the grey shore, two-way. The door to the back room at (13, 2). The fryer
// (where the pages burn), the proofing rack, the mixer, the sinks, the prep table and the key hook. Bottom: the swing
// door to the shop at (3, 9) and the EMPLOYEES door out to the lot at (14, 9).
function buildKitchen(){const P=ph(),F=G.flags,M=room('kitchen','THE KITCHEN',18,10,'q',{alpha:.74,warm:'#f0f0e0'}),B=mapState('kitchen')==='b';
 put(M,'walkin',2,0,5,3,{walk:1,open:B});hotAll(M,['3,2','5,2'],walkSpot(B));open(M,4,2);
 if(B)shiftExits(M,'kitchen');else M.warps['4,2']=async()=>{await said(TEXT.walkTry);G.dir='down';await stepBack()};
 put(M,'backroomdoor',13,0,1,3,{walk:1});door(M,13,2,'backroom',6,8,'up');M.O['12,2']=M.O['14,2']=look(TEXT.kBackroom);
 put(M,'keyhook',16,0,1,3,{walk:1});M.O['16,2']=keySpot();
 put(M,'fryer',8,3,3,1,{lit:P===0||F.struck});hotAll(M,row(8,3,3).concat(row(8,4,3)),fryerSpot());
 put(M,'rack',1,4,1,2);lookAll(M,['1,4','1,5','2,4','2,5'],TEXT.kRack);
 put(M,'mixer',11,3);M.O['11,3']=look(TEXT.kMixer);
 put(M,'sinks',14,4,3,1);lookAll(M,row(14,4,3),TEXT.kSink);
 put(M,'prep',6,6,5,1);lookAll(M,row(6,6,5),TEXT.kTable);
 door(M,3,9,'shop',16,3,'down');door(M,14,9,'lot',17,11,'down');
 M.npcs=folkOf(P===0?[{id:'mateo',x:9,y:5,dir:'up'}]:[]);
 M.arrive=kitchenArrive;
 return M}

// ---- THE BACK ROOM (14 x 10) ----
// Big Hat's back room (the bible's: the desk, the cruller box, the corkboard, the flickering tube). A changed room (spec
// 026, tool 1): 'a' as ever; 'b' a set (footlights, a curtain swag, yellow light, playbill pages between the cases on
// the cork), from the evening; 'c' struck (bare cork, the light white again).
function buildBackroom(){const st=mapState('backroom'),M=room('backroom','THE BACK ROOM',14,10,'n',{alpha:st==='b'?.6:.78,warm:st==='b'?'#f4e4a0':'#e0f0e8'});M.set=st;
 put(M,'corkboard',6,0,5,3,{walk:1,set:st});hotAll(M,row(6,2,5),corkSpot(st));
 put(M,'filing',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.bFile);put(M,'coatrack',2,3);M.O['2,3']=look(TEXT.bRack);
 put(M,'desk',5,4,4,1);hotAll(M,row(5,4,3),deskSpot());M.O['8,4']=phoneSpot();
 hotAll(M,row(5,5,4),boxSpot());
 put(M,'hatchair',6,3,2,1,{walk:1});
 if(st==='b'){put(M,'footlights',1,6,12,1,{walk:1});lookAll(M,row(1,6,12),TEXT.bLights)}
 door(M,6,9,'kitchen',13,3,'down');
 return M}

// ---- THE GREY SHORE (36 x 16), midnight only, through the walk-in ----
// Rows 0-4 the sky, the two suns and the far shore's towers (never walkable); the grey lake (5-9) with the payphone from
// the shop standing in the shallows at (17, 9); the shingle (10-13) with stones; fog (14-15). The walk-in's door stands
// at (4, 13): the way home. Walking east onto x 33 is the loop (spec 026, tool 3) back to the walk-in's door until it
// breaks (the payphone, the waterline, or lap 3); then it's the way on to the road of stones.
function buildShore(){const M=carcosa(blank('shore','THE GREY SHORE',36,16,'e','night'));
 M.water=[[0,5,36,5]];
 block(M,0,0,36,5);put(M,'csky',0,0,36,5,{walk:1});
 lay(M,0,5,36,5,'z');block(M,0,5,36,5);lookAll(M,row(0,9,36),TEXT.cLake);lookAll(M,['20,9','21,9'],TEXT.cSuns);lookAll(M,['3,9','30,9'],TEXT.cTowers);
 hotAll(M,['10,9','11,9','12,9','13,9'],waterSpot());
 put(M,'cphone',17,9,1,1,{walk:1});hotAll(M,['16,9','17,9','18,9'],payphoneSpot());
 for(const[x,y,v]of[[9,11,0],[13,12,1],[22,10,2],[26,12,0],[29,11,1]]){put(M,'stone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.cStone)}
 block(M,34,10,2,4);put(M,'rocks',34,10,2,4,{walk:1});
 put(M,'fogedge',0,14,36,2,{walk:1});block(M,0,14,36,2);
 put(M,'walkindoor',4,13,1,1,{walk:1});open(M,4,13);M.O['3,13']=M.O['5,13']=look(TEXT.cDoor);shiftExits(M,'shore',['4,13']);
 if(StudioShift.broken(shiftS(),'shore'))shiftExits(M,'shore',['33,10','33,11','33,12','33,13']);
 else shiftExits(M,'shore',['33,10','33,11','33,12','33,13'],'right');
 M.npcs=folkOf([{id:'s2',x:24,y:11,dir:'up',talkAs:'cast'}]);
 return M}

// ---- THE ROAD OF STONES (40 x 18), midnight only ----
// Rows 0-3 the sky; the grey lake (4-9) with the stage on the water (x 15-22, rows 5-7) and its pier (x 18-19, rows 8-9)
// down to the road, and the street light from the lot half-sunk at (23, 6); the road (10-12) east from the shore; stones
// with names on the shingle (13-15); fog (16-17). East: the towers' gate (x 36-38) and the way into the hall at x 39.
// The ticket takers stop you on the road before the pier; two drifting dancers walk the pier and the stage (a danger zone).
const BEAT={pier:[[18,9],[18,8],[19,8],[19,9]],stage:[[16,6],[17,6],[18,6],[19,6],[20,6],[20,5],[19,5],[18,5],[17,5],[16,5]]};
function buildRoad(){const F=G.flags,M=carcosa(blank('road','THE ROAD OF STONES',40,18,'e','night'));
 M.water=[[0,4,40,6]];
 block(M,0,0,40,4);put(M,'csky',0,0,40,4,{walk:1,low:1});
 lay(M,0,4,40,6,'z');block(M,0,4,40,6);lookAll(M,row(0,9,18).concat(row(20,9,16)),TEXT.cLake);
 lay(M,0,10,39,3,'r');
 // the stage on the water and its pier
 lay(M,15,5,8,3,'b');lay(M,18,8,2,2,'b');put(M,'stage',15,5,8,3,{walk:1});put(M,'pier',18,8,2,2,{walk:1});
 lookAll(M,row(15,4,8),TEXT.rStage);
 put(M,'sunklamp',23,6,1,1);hotAll(M,['23,6','23,5','23,7'],sunkSpot());
 // stones with names, on the shingle below the road; a door from an earlier case among them
 const dr=PLACE.find(id=>hasMark(`s2-${id}.door-open`)||hasMark(`s2-${id}.door-shut`));
 for(const[x,y,v]of[[3,14,0],[7,13,1],[11,15,2],[16,14,0],[22,13,2],[26,15,1],[30,14,0],[34,13,1]]){put(M,'stone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.rStone)}
 if(dr)M.O['26,15']=look(fill(TEXT.rStoneDoor,{c:markCaseName(dr)}));
 put(M,'fogedge',0,16,40,2,{walk:1});block(M,0,16,40,2);
 // the towers' gate: two towers either side of the road, tatters hung across between them
 put(M,'gate',36,2,3,8);put(M,'gatesouth',36,13,3,3);lookAll(M,['35,10','35,12','36,10','36,12','37,10','37,12'],TEXT.rGate);
 lay(M,36,10,4,3,'r');shiftExits(M,'road',['39,10','39,11','39,12']);
 block(M,39,13,1,3);
 shiftExits(M,'road',['0,10','0,11','0,12']);
 M.npcs=folkOf([{id:'s1',x:5,y:13,dir:'up',talkAs:'cast'}]);
 M.onStep=async()=>{if(!F.tickets&&G.x>=12&&G.x<=14&&G.y>=10&&G.y<=12){held=[];await ticketsFight()}};
 if(!F.boss){
  M.roamers=[
   {id:'driftPier',types:['drifter'],sprite:'drifter',name:'Drifting dancer',skulls:1,tags:['unnatural','scripted'],path:BEAT.pier,look:TEXT.driftLook,guard:lampFree},
   {id:'driftStage',types:['drifter'],sprite:'drifter',name:'Drifting dancer',skulls:1,tags:['unnatural','scripted'],path:BEAT.stage,look:TEXT.driftLook,guard:null}];
  M.danger=true}
 return M}

// ---- THE KING'S HALL (24 x 18), midnight only ----
// The back wall's hangings (rows 0-2); the dais at the top (x 9-14, rows 3-4) and the King in front of it; pillars down
// both sides; the masquerade on the floor; the lectern with the prompt book and the mask at (11, 10); the way out to
// the road at (12, 17). Stepping up to row 7 in front of the dais asks Go on / Not yet: the boss waits for you.
function buildHall(){const F=G.flags,M=carcosa(room('hall','THE KING\'S HALL',24,18,'h',{light:'night'}));M.creep=CREEP;
 put(M,'hangings',1,0,22,3,{walk:1});lookAll(M,row(1,2,22),TEXT.hHang);
 put(M,'dais',9,3,6,2);lookAll(M,row(9,3,6).concat(row(9,4,6)),TEXT.hDais);
 for(const y of[5,9,13])for(const x of[3,20]){put(M,'pillar',x,y);M.O[x+','+y]=look(TEXT.hPillar)}
 put(M,'lectern',11,10,2,1,{bare:!!F.book});hotAll(M,['11,10','12,10','11,11','12,11'],lecternSpot());
 shiftExits(M,'hall',['12,17']);M.O['11,16']=M.O['13,16']=look(TEXT.hDoor);
 const NP=[];if(!F.boss)NP.push({id:'king',x:12,y:5,dir:'down'});
 NP.push(hasMark('s2-lantern-04.dot-cast')?{id:'dot',x:9,y:9,dir:'right',talkAs:'dotCast'}:{id:'m1',x:6,y:7,dir:'right',talkAs:'dancer'},{id:'m2',x:7,y:8,dir:'left',talkAs:'dancer'},
  hasMark('s2-lantern-05.lake-custom')?{id:'kenzie',x:16,y:12,dir:'right',talkAs:'kenzieCast'}:{id:'m3',x:16,y:12,dir:'right',talkAs:'dancer'},{id:'m4',x:17,y:11,dir:'left',talkAs:'dancer'});
 if(!F.stranger)NP.push({id:'s3',x:6,y:14,dir:'up',talkAs:'strangerTalk'});
 M.npcs=folkOf(NP);
 if(!F.boss)M.onStep=async()=>{if(!F.boss&&G.y<=7&&G.x>=9&&G.x<=15){held=[];await bossAsk()}};
 return M}

const MAPS={lot:buildLot,shop:buildShop,kitchen:buildKitchen,backroom:buildBackroom,shore:buildShore,road:buildRoad,hall:buildHall};

// ================= SHIFTS (spec 026) =================
// Changed room: the back room ('a' as ever, 'b' a set from the evening, 'c' struck). Wrong door: the walk-in ('a' a
// freezer and never taken; 'b' midnight: onto the grey shore, two-way). Loop: the shore's east end ('shore'): back to
// the walk-in's door until it breaks (the lead answers the payphone, the waterline, or lap 3), then on to the road. Out
// of order: the briefing's early scene ('curtain'), settled in the hall. Garble: low SAN on area changes, the gate into
// the hall, and a casting moment. Lost time: the worst ending. Hub: the shop, a known area in every state.
const LOOP={loop:'shore',to:'shore',x:5,dir:'right',notice:'loop',lapLine:TEXT.loopLap,breakLine:TEXT.loopBreak};
const loopAt=y=>Object.assign({},LOOP,{y,out:{to:'road',x:1,y:Math.min(12,y),dir:'right'}});
const SHIFTS={states:{backroom:['a','b','c'],kitchen:['a','b']},hub:'shop',goals:['shop','hall'],garble:true,
 links:[['lot','shop'],['lot','kitchen'],['shop','kitchen'],['kitchen','backroom']],
 exits:{
  kitchen:{'4,2':{to:'kitchen',x:4,y:3,dir:'down',states:{b:{to:'shore',x:4,y:12,dir:'up',wrong:true,notice:'shore',line:TEXT.shoreIn}}}},
  shore:{'4,13':{back:true,to:'kitchen',x:4,y:3,dir:'down'},'33,10':loopAt(10),'33,11':loopAt(11),'33,12':loopAt(12),'33,13':loopAt(13)},
  road:{'0,10':{to:'shore',x:32,y:10,dir:'left'},'0,11':{to:'shore',x:32,y:11,dir:'left'},'0,12':{to:'shore',x:32,y:12,dir:'left'},
   '39,10':{to:'hall',x:12,y:16,dir:'up',garble:true},'39,11':{to:'hall',x:12,y:16,dir:'up',garble:true},'39,12':{to:'hall',x:12,y:16,dir:'up',garble:true}},
  hall:{'12,17':{to:'road',x:37,y:11,dir:'left'}}}};
// on each area change: the set's first sight, the hall's first crossing, and the clean-up crew
async function onArea(){
 if(G.map==='backroom'&&mapState('backroom')==='b')await noticeShift('set');
 if(G.map==='hall')await hallEnter();
 if(!G.flags.boss)await feds(TEXT,play)}

// ================= THE CAR AND THE TIME =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.dark,run:()=>turn(TEXT.darkQ,TEXT.darkClose,TEXT.dark,1)});
 if(p===1)o.push({label:TEXT.carOpt.midnight,run:waitMidnight});
 if(p<2)o.push({label:TEXT.carOpt.rest,run:restCar});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;const S=shiftS();
 if(p===1&&StudioShift.state(S,'backroom')==='a')StudioShift.set(S,'backroom','b');  // the evening: the back room's a set (changed off screen, while you wait at the car)
 if(p===2)StudioShift.set(S,'kitchen','b');  // midnight: the walk-in opens on the grey shore
 await play(lines);goMap('lot',29,16,'down');banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1)await trigger('night');
 if(p===2&&hasMark('s2-lantern-04.dot-home')&&!G.flags.dotCall){G.flags.dotCall=1;await play(TEXT.dotCall);checkpoint()}
 return true}
async function waitMidnight(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce){await play(TEXT.knock);await bigHatCall()}
 await turn(TEXT.midQ,TEXT.midClose,TEXT.mid,2)}
async function restCar(){await fade(1);await play(TEXT.rest);await rest(.3);checkpoint();await fade(0)}

// ================= THE LOT =================
function lampSpot(){return{name:TEXT.lampSpot,look:ph()===0?TEXT.streetlamp:TEXT.streetlampN,opts:()=>has('lamp')?[]:[
 {use:'sample',label:TEXT.lampOpts.analyze,ok:()=>findLamp(TEXT.lampSci),fail:()=>said(TEXT.lampFail)},
 {use:'paper',label:TEXT.lampOpts.paper,ok:()=>findLamp(TEXT.lampRec),fail:()=>said(TEXT.lampFail)}]}}
async function findLamp(lines){await play(lines);clue('lamp',TEXT.cLamp);checkpoint()}

// ================= THE SHOP =================
// the evening: the chairs in rows, then the stagehands setting them
async function shopArrive(){const F=G.flags;if(ph()<1)return;
 if(!F.rowsSeen){F.rowsSeen=1;await horror(HORRORS.rows);checkpoint()}
 if(ph()===1&&!F.hands)await handsFight(TEXT.handsQ)}
async function handsFight(lines){const F=G.flags;if(F.hands)return;
 await cut('hands'+(lines===TEXT.handsEarly?'2':''),()=>play(lines));
 const r=await battle(['stagehand','stagehand','stagehand'],{story:true,intro:TEXT.handsIntro});if(r==='lose')return gameOver();
 F.hands=1;await play(TEXT.handsWin);checkpoint()}
// the lost and found: a kept item from an earlier case is on top (one line; spec 025's Evidence slot marks)
function lostSpot(){return{name:'LOST & FOUND',look:()=>{const k=KEPT.find(id=>hasMark(`s2-${id}.kept`));return k?said(TEXT.sLostKept,{i:KEPT_ITEM[k],c:markCaseName(k)}):said(TEXT.sLost)}}}

// ================= THE KITCHEN =================
// after Lupe locks up, going in is unseen: a Luck roll, once
async function kitchenArrive(){const F=G.flags;if(ph()>=1&&!F.kitchenN){F.kitchenN=1;await overstepHere(null)}}
function keySpot(){return{name:'KEY HOOK',look:()=>said(!hasKeys()&&ph()>=1?TEXT.kKeysOn:TEXT.kKeys),opts:()=>!hasKeys()&&ph()>=1?[{label:TEXT.keysOpt,run:async()=>{await pickup('lupekeys');checkpoint()}}]:[]}}
function walkSpot(B){return{name:TEXT.walkSpot,look:B?TEXT.walkOpen:TEXT.walkShut,opts:()=>has('freezer')?[]:[
 {use:'sweep',label:TEXT.walkOpts.sweep,ok:()=>findFreezer(TEXT.walkSweep),fail:()=>said(TEXT.walkFail)},
 {use:'sample',label:TEXT.walkOpts.sample,ok:()=>findFreezer(TEXT.walkSample),fail:()=>said(TEXT.walkFail)}]}}
async function findFreezer(lines){await play(lines);clue('freezer',TEXT.cFreezer);checkpoint()}
// the fryer: burn the season's pages (the first weakening, strike the set). Craft or Science; needs Lupe's keys for
// the gas; +10 the right deduction, +10 the shop topic. A grease fire in a closed shop is seen.
function fryerSpot(){const F=G.flags;return{name:TEXT.fryerSpot,look:F.struck?TEXT.kFryerOut:ph()===0?TEXT.kFryerOn:TEXT.kFryer,opts:()=>{
 if(F.struck||!F.pages||ph()!==1)return[];
 if(!hasKeys())return[{label:TEXT.burnOpts.fix,run:()=>said(TEXT.burnLocked)}];
 return[{use:'fix',label:TEXT.burnOpts.fix,mod:burnMod,ok:strike,fail:()=>said(TEXT.burnFail)},{use:'sample',label:TEXT.burnOpts.sample,mod:burnMod,ok:strike,fail:()=>said(TEXT.burnFail)}]}}}
async function strike(){const F=G.flags;F.struck=1;await play(TEXT.burnDo);await shiftMap('backroom','c');await said(TEXT.struckLine);rebuild();checkpoint();await overstepHere('seen')}

// ================= THE BACK ROOM =================
function deskSpot(){return{name:TEXT.deskSpot,look:()=>said(hasMark('s2-lantern-04.dot-forgot')?TEXT.bDeskDot:TEXT.bDesk),opts:()=>{const o=[];
 if(!has('envelope')){
  if(intelOn('envelope'))o.push({label:TEXT.envOpts.paper,run:()=>findEnvelope(TEXT.envFree)});
  else o.push({use:'paper',label:TEXT.envOpts.paper,ok:()=>findEnvelope(TEXT.envPaper.concat(TEXT.envSweep.slice(0,1))),fail:()=>said(TEXT.envFail)},
   {use:'sweep',label:TEXT.envOpts.sweep,ok:()=>findEnvelope(TEXT.envSweep),fail:()=>said(TEXT.envFail)})}
 return o}}}
async function findEnvelope(lines){await play(lines);clue('envelope',TEXT.cEnvelope);if(!holderOf('playbill'))await pickup('playbill');checkpoint()}
// the Lantern Box: Big Hat's own, under his desk
function boxSpot(){return{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:desk']?[]:[{label:TEXT.boxOpen,run:async()=>{await lanternBox('desk',['firstaid','roadflare','painkillers'],TEXT.boxLine)}}],used:()=>!!G.fs.used['box:desk']}}
// the corkboard: the board clue (the evening's set, or the struck backing), and tearing the pages down (before midnight)
function corkSpot(st){const F=G.flags;return{name:TEXT.corkSpot,look:()=>said(st==='b'?TEXT.bCorkSet:st==='c'?TEXT.bCorkBare:TEXT.bCork),opts:()=>{const o=[];
 if(st==='a'&&!has('board'))o.push({label:TEXT.corkOpts.free,run:()=>said(TEXT.corkA)});
 if(st==='c'&&!has('board'))o.push({label:TEXT.corkOpts.free,run:()=>findBoard(TEXT.corkBareRead)});
 if(st==='b'&&!has('board')){
  if(intelOn('board'))o.push({label:TEXT.corkOpts.free,run:()=>findBoard(TEXT.corkSweep)});
  else o.push({use:'sweep',label:TEXT.corkOpts.sweep,ok:()=>findBoard(TEXT.corkSweep),fail:()=>said(TEXT.corkFail)},{use:'identify',label:TEXT.corkOpts.identify,ok:()=>findBoard(TEXT.corkOcc),fail:()=>said(TEXT.corkFail)})}
 if(st==='b'&&!F.pages)o.push({label:TEXT.corkOpts.tear,run:async()=>{if(ph()>=2)return said(TEXT.tearMid);F.pages=1;await play(TEXT.tearDo);checkpoint()}});
 return o}}}
async function findBoard(lines){await play(lines);clue('board',TEXT.cBoard);checkpoint()}
// the desk phone: Big Hat's call (the deduction) in the evening once there's enough to go on; the overstepping call
function phoneSpot(){const F=G.flags;return{name:'PHONE',look:()=>said(ph()===1&&!F.deduce&&gateClues()>=3?TEXT.phoneRing:TEXT.bDesk),opts:()=>ph()===1&&!F.deduce&&gateClues()>=3?[{label:'Answer the phone',run:bigHatCall}]:[]}}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat from his truck across the road, on the desk phone in the evening (or at the car window before midnight).
// Right needs envelope and board; the half answer needs lamp. A wrong answer brings the stagehands early, never
// progress lost.
async function bigHatCall(){const F=G.flags;if(F.deduce)return;
 await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>has('envelope')&&has('board');
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('lamp')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0){F.deduce='wrong';await play(TEXT.bigHatWrong);F.rowsDown=1;if(G.map==='shop')rebuild();await said(TEXT.rowsFall);if(!F.hands)await handsFight(TEXT.handsEarly)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE GREY SHORE =================
// the payphone in the shallows rings once for each agent: their Bond, calling them by their real name. Answering
// clears Shaken (the Bond loses 1, never below 1, like Leaning). The lead answering is the second weakening (−8, and
// his casting has no hold on them), and it breaks the loop. Nobody's Bond: Big Hat calls instead.
function payphoneSpot(){const F=G.flags;return{name:TEXT.phoneSpot,look:()=>said(live().every(m=>(F.rang||[]).includes(m.a.id))?TEXT.cPhoneDone:TEXT.cPhone),opts:()=>{
 const L=lead();if(!L||(F.rang||[]).includes(L.a.id))return[];return[{label:forM(TEXT.phoneAns,L),run:()=>answerPhone(L)}]}}}
async function answerPhone(m){const F=G.flags;F.rang=(F.rang||[]).concat([m.a.id]);
 const bs=(m.a.bonds||[]).map((b,j)=>[b,j]).filter(([b])=>b&&b.name);const x=bs.find(([b,j])=>bondNow(m.a,j)>1)||bs[0];
 if(x){await playM(TEXT.phoneCall,m,{b:x[0].name,'b@':x[0]});if(bondNow(m.a,x[1])>1){m.a.bondDmg=m.a.bondDmg||[];m.a.bondDmg[x[1]]=(m.a.bondDmg[x[1]]|0)+1}}
 else await playM(TEXT.phoneHat,m,{f:String(m.a.name||m.name).split(' ')[0]});
 clearStatus(m,'shaken');
 if(!F.phoneLead){F.phoneLead=m.a.id;breakLoop('shore');rebuild();await said(forM(TEXT.phoneLeadNote,m));await said(TEXT.phoneLead)}
 checkpoint()}
function waterSpot(){return{name:TEXT.waterSpot,look:TEXT.waterLook,opts:()=>StudioShift.broken(shiftS(),'shore')?[]:[
 {use:'track',label:TEXT.waterOpts.track,ok:waterOk,fail:()=>said(TEXT.waterFail)},{use:'climb',label:TEXT.waterOpts.climb,ok:waterOk,fail:()=>said(TEXT.waterFail)}]}}
async function waterOk(){breakLoop('shore');rebuild();await said(TEXT.waterOk);checkpoint()}

// ================= THE ROAD OF STONES =================
async function ticketsFight(){const F=G.flags;if(F.tickets)return;
 await cut('tickets',()=>play(TEXT.ticketsQ));
 const fight=async one=>{const r=await battle(one?['tickettaker']:['tickettaker','tickettaker'],{story:true,intro:TEXT.ticketsIntro});if(r==='lose')return gameOver();F.tickets=1;await play(TEXT.ticketsWin);checkpoint()};
 let done=false;
 await hotspot({name:'TICKET TAKERS',opts:[
  {use:'talk',label:TEXT.ticketOpts.talk,ok:async()=>{done=true;await said(TEXT.ticketTalk);await fight(true)},fail:async()=>{done=true;await said(TEXT.ticketFail);await fight(false)}},
  {label:TEXT.ticketOpts.fight,run:async()=>{done=true;await fight(false)}}]},'tickets',{scene:true});
 if(!done&&!F.tickets)await fight(false)}
// the street light from home, half-sunk by the stage: light the lead's lantern (Craft; +10 the half deduction, +10 the
// light topic; or Athletics, up the half-sunk pole, so every team template can reach it). The third weakening: the lantern burns him, and −10.
function sunkSpot(){const F=G.flags;return{name:TEXT.sunkSpot,look:()=>said(F.lit?TEXT.rLampLit:TEXT.rLamp),opts:()=>F.lit||F.boss?[]:[
 {use:'fix',label:TEXT.sunkOpt,mod:lightMod,ok:lightIt,fail:()=>said(TEXT.lampMiss)},{use:'climb',label:TEXT.sunkClimb,mod:lightMod,ok:lightIt,fail:()=>said(TEXT.lampMiss)}]}}
async function lightIt(){const F=G.flags;if(F.lit)return;F.lit=1;F.litBy=lead().a.id;await play(TEXT.lampLit);rebuild();checkpoint()}
async function lampFree(){await lightIt()}  // a ghost past the pier's dancer lights it with no roll

// ================= THE HALL =================
// The first crossing: the early scene settles, the masquerade (with each worst case's cast person, Kenzie, Dot), and
// each costly case's empty role offered to one agent, accounts first (Disturbing, Severe for an account; a fail is
// Shaken and a garbled name). A saved person from an earlier case calls an agent's real name and sheds one; anyone
// may take a role in someone else's place (the Redemption moment).
async function hallEnter(){const F=G.flags;
 if(StudioShift.isEarly(shiftS(),'curtain')){settleScene('curtain',TEXT.phase[2]);await said(TEXT.hSettle)}
 if(F.hall)return;F.hall=1;
 await cut('hall',()=>play(TEXT.hall1));
 const worst=closedRegular().filter(id=>endOf(id)==='worst');for(const id of worst)await said(TEXT.hallWorst,{who:CAST[id],c:markCaseName(id)});
 if(hasMark('s2-lantern-05.lake-custom'))await said(TEXT.hallKenzie);
 if(hasMark('s2-lantern-04.dot-cast'))await said(TEXT.hallDot);
 await said(hasMark('s2-lantern-05.lake-broken')?TEXT.hallNoChorus:TEXT.hallChorus);
 if(worst.length||hasMark('s2-lantern-05.lake-custom')||hasMark('s2-lantern-04.dot-cast'))await horror(HORRORS.masq);  // a face you know under a mask
 checkpoint();
 const saved=PEOPLE.filter(id=>hasMark(`s2-${id}.saved`));
 const costly=closedRegular().filter(id=>endOf(id)==='costly');
 const offered=[];
 for(const id of costly){const L=live().filter(m=>m.san>0);if(!L.length)break;
  const fresh=L.filter(m=>!offered.includes(m)),pool=fresh.length?fresh:L,acc=pool.filter(acctOf),m=(acc.length?acc:pool)[0];offered.push(m);
  await playM(TEXT.roleOffer,m,{c:markCaseName(id)});
  // anyone may step in for them (the Redemption moment)
  let who=m;if(L.length>1){const rows=[forM(TEXT.roleTake,m)].concat(L.filter(x=>x!==m).map(x=>forM(TEXT.roleTake,x)));
   const i=await choose(rows,{title:TEXT.roleWho});if(i>0)who=L.filter(x=>x!==m)[i-1]}
  if(saved.length){const sid=saved.shift(),[w,pr]=TEXT.savedW[sid];await say('',fillT(TEXT.roleSaved,{n:who.name,'n@':who.a,w,w2:pr==='she'?'her':'him',c:markCaseName(sid)}));continue}
  await castingMoment(who,'role:'+id,TEXT.roleH);
  if(who!==m&&(who.a.motives||[]).includes('Redemption')){await say('',forM(TEXT.roleRedeem,who));await motivate(who);who.wp=Math.min(who.mwp,who.wp+roll(1,4))}}
 checkpoint()}
// a casting moment, on the map: an unnatural horror for that agent (Severe for an account); failing it (losing more than
// a pass costs) is Shaken and a garbled name for the scene
async function castingMoment(m,id,label){const tier=acctOf(m)?'severe':'disturbing',s0=m.san;
 await playM(TEXT.roleCast,m);
 await horror({id,tier,kind:'unnatural',label},{who:[m]});
 const lost=s0-m.san,failed=tier==='severe'?lost>1:lost>0;
 if(failed&&!m.gone){await addStatus(m,'shaken',{noShrug:true});if(m===lead())garbleLead(900);await sayGarbled('',forM(TEXT.roleShook,m))}
 else if(!m.gone)await say('',forM(TEXT.roleHeld,m))}
// the cast stranger at the back of the hall (Protect the innocent): whoever goes takes the casting roll on the way
async function talkStranger(){const F=G.flags;if(F.stranger)return play(TEXT.strangerWith);
 await said(TEXT.strangerLook);await play(TEXT.strangerQ);
 const r=await askNotYet(TEXT.strangerGo,TEXT.turnOpts);if(r!==0)return;
 const ok=async()=>{F.stranger=1;await play(TEXT.strangerOk);for(const c of holdersOf('Protect the innocent'))await motivate(c);rebuild();checkpoint()};
 const go=async(f)=>{const L=lead();await castingMoment(L,'stranger',TEXT.roleH);if(!L.gone)await f()};
 await hotspot({name:'THE STRANGER',opts:[{use:'read',label:TEXT.strangerOpts.read,ok:()=>go(ok),fail:()=>go(()=>said(TEXT.strangerFail))},
  {use:'talk',label:TEXT.strangerOpts.talk,ok:()=>go(ok),fail:()=>go(()=>said(TEXT.strangerFail))}]},'stranger')}
// the lectern: the prompt book (the cue clue, Occult or History), and Season 1's box, if it's here
function lecternSpot(){const F=G.flags;return{name:'LECTERN',look:()=>said(F.book?TEXT.hLecternDone:TEXT.hLectern),opts:()=>{const o=[];
 if(boxHere()&&!F.boxAsked)o.push({label:'The sealed box',run:boxScene});
 if(!has('cue'))o.push({use:'identify',label:TEXT.cueOpts.identify,ok:findCue,fail:()=>said(TEXT.cueFail)},{use:'records',label:TEXT.cueOpts.records,ok:findCue,fail:()=>said(TEXT.cueFail)});
 return o}}}
async function findCue(){const F=G.flags;await play(TEXT.cueRead);clue('cue',TEXT.cCue);F.book=1;await pickup('promptbook');rebuild();checkpoint()}
// Season 1's sealed box: hand the collector back, and every account goes with his half ledger
async function boxScene(){const F=G.flags;if(F.boxAsked)return;
 await play(TEXT.boxAsk);
 const r=await ask('',TEXT.boxQ,TEXT.boxOpts,{sel:1});F.boxAsked=1;
 if(r!==0){await said(TEXT.boxShut);checkpoint();return}
 F.almoner=1;
 const h=kitBox();if(h){const g=gearOf(h).it,i=g.findIndex(it=>it.k==='boxed');if(i>=0)g.splice(i,1)}G.fs.pack=(G.fs.pack||[]).filter(it=>it.k!=='boxed');
 await play(TEXT.boxOpenDo);
 for(const m of live())if(acctOf(m)){await say('',forM(TEXT.boxAccounts,m))}
 clearAccounts();checkpoint()}
function clearAccounts(){G.flags.acctClear=1;live().forEach(m=>{m.a.account=false});const R=B.S.roster||[];R.forEach(a=>{if(a)a.account=false});store.set(B.key('roster'),R)}

// ================= THE BOSS: THE KING IN YELLOW =================
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return unmasking();
 if(G.y<=7)StudioMove.place(G,G.x,8,'down')}
// The unmasking: Camilla (Dot if she was cast, else a dancer) says the line to the Stranger (an account agent, else
// the agent who walked at LANTERN 05, else the lead is offered the mask). Any of four answers the script can't hold
// breaks the scene and starts the fight; saying the line is +6 HP and the scene goes on; letting it play to its end is
// the worst ending (Go on / Not yet).
async function unmasking(){const F=G.flags;
 await play(TEXT.unmask1);
 await play([hasMark('s2-lantern-04.dot-cast')?TEXT.unmaskCamillaDot:TEXT.unmaskCamilla]);
 const st=stranger();if(st)await say('',forM(TEXT.unmaskTo,st));else await said(TEXT.unmaskLead);
 await said(TEXT.unmaskLine);
 for(;;){const said2=!!F.saidLine,opts=said2?TEXT.unmaskOpts2:TEXT.unmaskOpts;
  const r=await ask('',TEXT.unmaskLine,opts,{sel:0});
  if(r<4){await play(TEXT.broke);break}
  if(!said2){F.saidLine=1;await play(TEXT.unmaskSaid);checkpoint();continue}
  const q=await askNotYet(TEXT.letQ,TEXT.turnOpts);if(q!==0)continue;
  F.encore=1;F.boss=1;checkpoint();return ending()}
 return bossFight()}
// The King in Yellow (Bosses; Combat numbers, Season finale boss row; tuned Dec 3, 2026 with tools/boss-sim.js). 78 HP.
// Weakenings: the set struck −12 (and phase 2 loses its second reach), the lead answered the phone −8 (his casting has
// no hold on them), the lantern lit −10 (and it burns him +2 on each hit by whoever holds it), Dot's cue −6, the walker's
// last line −6; the season's cut: the endings −8 to +8 (clean −4 each, worst +4), sides burned −2 and bagged +2 each
// (bagged ones come down with the struck set); saying the line +6. All the weakening together never passes 31 (40%);
// all the strengthening never passes 14. Phase 1, a polite host: a reach (3), the casting (2: one agent, accounts first,
// SAN roll or lose the next turn, Shaken), the song (1: all roll SAN 0/1, one agent if the custom was broken). Phase 2
// at half: the mask that isn't a mask (Severe, once), +5% to hit, one more reach unless the set was struck, the tatters
// lash (2: all 1d3, Bleeding). Identify is free with the right deduction or Dot's call. Hidden sides are free ad-libs.
const BOSS={base:78,struck:12,phone:8,lit:10,dot:6,walker:6,said:6,side:2,max:31,maxUp:14,burn:2};
function bossCut(){const F=G.flags,parts=[];let cut=0;
 if(F.struck)cut+=BOSS.struck;if(F.phoneLead&&live().some(m=>m.a.id===F.phoneLead))cut+=BOSS.phone;if(F.lit)cut+=BOSS.lit;
 if(hasMark('s2-lantern-04.dot-home'))cut+=BOSS.dot;if(walker())cut+=BOSS.walker;
 cut-=endStep();cut+=BOSS.side*sideCount('burned');if(!F.struck)cut-=BOSS.side*sideCount('bagged');if(F.saidLine)cut-=BOSS.said;
 return Math.max(-BOSS.maxUp,Math.min(BOSS.max,cut))}
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 checkpoint();
 const E=EN.kingyellow,lit=F.lit&&live().find(m=>m.a.id===F.litBy),wk=walker(),broken=hasMark('s2-lantern-05.lake-broken');
 E.moves=[['hit',3],['cast',2],['song',1]];
 E.acts={
  cast:async e=>{const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out);if(!ts.length)return;
   if(F.almoner&&!Bt.used.spared){Bt.used.spared=1;await bsay(TEXT.castSpared,1300);return}
   const acc=ts.filter(acctOf),pool=acc.length?acc:ts,t=pool[rnd(pool.length)];
   await bsay(fillT(TEXT.cast,{t:t.name,'t@':t.a}),1100);
   if(F.phoneLead===t.a.id){await bsay(fillT(TEXT.castPhone,{t:t.name,'t@':t.a}),1200);return}
   const x=SR.pct(Math.max(1,t.san-(acctOf(t)?20:0)));if(x.ok){await bsay(fillT(TEXT.castOk,{t:t.name,'t@':t.a}),1000);return}
   t.skip=1;await bsay(fillT(TEXT.castFail,{t:t.name,'t@':t.a}),1300);await addStatus(t,'shaken',{noShrug:true});if(t===lead())garbleLead(900)},
  song:async e=>{await bsay(TEXT.song,1100);const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out);if(!ts.length)return;
   await horror({spec:['0','1'],label:TEXT.songLabel,kind:'unnatural'},broken?{who:[ts[rnd(ts.length)]]}:{})},
  lash:async e=>{await bsay(TEXT.lash,1000);for(const m of targetsOf(e,true))await foeHits(e,m,'1d3',{bleed:true})}};
 E.phase2={at:.5,hit:5,moves:{hit:F.struck?0:1,lash:2},line:TEXT.phase2,on:async e=>{await horror(Object.assign({},HORRORS.mask,{all:true}))}};
 E.onHurt=lit?(e,d,src)=>{if(src&&src===lit&&d>0&&!e.dead){Bt.burnt=(Bt.burnt|0)+1;return d+BOSS.burn}return d}:null;
 const cut=bossCut(),hp=BOSS.base-cut;
 const r=await battle(['kingyellow'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cut>0)await say('',TEXT.bossThin,{auto:1500});else if(cut<0)await say('',TEXT.bossStrong,{auto:1500});
  if(hasMark('s2-lantern-04.dot-home'))await say('',TEXT.bossDot,{auto:1600});
  if(wk)await say('',forM(TEXT.bossWalker,wk),{auto:1600});
  if(lit)await say('',forM(TEXT.bossLit,lit),{auto:1400});
  if(F.deduce==='right'||hasMark('s2-lantern-04.dot-home')){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:kingyellow'))G.fs.ident.push('en:kingyellow');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;checkpoint();await ending();
}
window.l06Boss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ---- the people ----
async function talkLupe(){const F=G.flags,T=TEXT.lupe;
 if(noticed()&&!F.lupeN){F.lupeN=1;return play(T.noticed)}
 if(has('lupe')){await play(T.told);return giveKeys()}
 await play(T.day);
 const got=async()=>{await play(TEXT.lupeClue);clue('lupe',TEXT.cLupe);clue('pencil',TEXT.cPencil);checkpoint();await giveKeys()};
 await hotspot({name:'LUPE',opts:[{use:'read',label:TEXT.lupeOpts.read,ok:got,fail:()=>play(TEXT.lupeNo)},{use:'talk',label:TEXT.lupeOpts.talk,ok:got,fail:()=>play(TEXT.lupeNo)}]},'lupe')}
async function giveKeys(){if(hasKeys())return;await play(TEXT.lupeKeys);await pickup('lupekeys');checkpoint()}
async function talkMerv(){const T=TEXT.merv;if(has('merv'))return play(T.told);await trigger('liar');await play(T.day);  // a Paranoia trigger (and Read the room) until it's out
 const got=async()=>{await play(TEXT.mervClue);clue('merv',TEXT.cMerv);checkpoint()};
 await hotspot({name:'MERV',opts:[{use:'talk',label:TEXT.mervOpts.talk,ok:got,fail:()=>play(T.no)},{use:'read',label:TEXT.mervOpts.read,ok:got,fail:()=>play(T.no)}]},'merv')}
async function talkMateo(){const F=G.flags;if(F.mateo)return play(TEXT.mateo.told);F.mateo=1;await play(TEXT.mateo.day);await play(TEXT.mateo.told);checkpoint()}
async function talkYoakum(){await play(stepAt('Local chief')?TEXT.yoakum.chief:TEXT.yoakum.day)}
const TALK={lupe:talkLupe,merv:talkMerv,mateo:talkMateo,yoakum:talkYoakum,king:()=>bossAsk(),strangerTalk:talkStranger,
 dotCast:()=>play(TEXT.dotCast),kenzieCast:()=>said(TEXT.kenzieCast),cast:async()=>{await said(TEXT.castLook);await play(TEXT.castTalk)},
 family:()=>said(TEXT.family),sweater:()=>said(TEXT.sweater),scrubs:()=>said(TEXT.scrubs),dancer:()=>said(TEXT.dancer)};

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: it's Big Hat's own shop. A climb plays its line, then the step's scene: Noticed (Lupe goes quiet),
// Local chief (Trooper Yoakum), Big Hat's call (Agency call), and the clean-up crew at the next area change.
async function overstepHere(seen){if(!(await overstep(seen)))return;await stepScene()}
async function stepScene(){
 const F=G.flags,s=stepName();
 if(s==='Noticed'&&!F.noticed){F.noticed=1;await play(TEXT.noticed)}
 if(s==='Local chief'&&!F.chief){F.chief=1;await play(TEXT.chief)}
 if(s==='Agency call'&&!F.call){F.call=1;await play(TEXT.call)}
 if(s==='Federal agents')F.fedsDue=1;
 checkpoint()}

// ================= ENDING =================
// clean (Strike): the King beaten with the set struck and the lantern lit; every account clears. costly (Understudy):
// beaten without both; someone stays on the shore: Dot (if she came home), the Almoner (if the box was opened), one of
// the cast (always there), or an agent who volunteers (lost for good; Go on / Not yet). worst (Encore): the scene let
// play to its end; lost time, and Thanksgiving morning in the back room. (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
function endingLabel(){const F=G.flags;return F.encore?'worst':F.struck&&F.lit?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:F.stranger?1:0,overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,struck:!!F.struck,lit:!!F.lit,phone:!!F.phoneLead,stranger:!!F.stranger,almoner:!!F.almoner,said:!!F.saidLine,stays:F.stays||null,rows:!!F.rowsDown},
  arc:{finale:label,stays:F.stays||null},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 if(label==='worst'){await play(TEXT.endWorst);
  await lostTime(async()=>{StudioShift.set(shiftS(),'backroom','a');goMap('backroom',6,6,'up')},TEXT.worstWake);await trigger('death')}
 else{await play(TEXT.end1);
  if(label==='clean'){await play(TEXT.endClean);clearAccounts()}
  else{await play(TEXT.endCostly);await whoStays();if(F.almoner)clearAccounts()}}
 checkpoint();
 await fade(1);G.mode='scene';await fade(0);
 await play(TEXT.dawn[label]);
 if(F.stranger&&label!=='worst')await said(TEXT.dawnStranger);
 G.rescued=F.stranger?1:0;
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js); then the home phase and the season's end (season.js)
}
// costly: nobody is forced; there's always one of the cast. The cursor starts on them.
async function whoStays(){const F=G.flags;
 for(;;){const rows=[],acts=[];
  if(hasMark('s2-lantern-04.dot-home')){rows.push(TEXT.stayDot);acts.push(async()=>{F.stays='dot';await play(TEXT.stayDotDo);return true})}
  if(F.almoner){rows.push(TEXT.stayAlm);acts.push(async()=>{F.stays='almoner';await play(TEXT.stayAlmDo);return true})}
  const si=rows.length;rows.push(TEXT.stayStranger);acts.push(async()=>{F.stays='cast';await play(TEXT.stayStrangerDo);return true});
  const L=live();if(L.length>1)L.forEach(m=>{rows.push(forM(TEXT.stayAgent,m));acts.push(async()=>{
   const q=await askNotYet(forM(TEXT.stayAgentQ,m),TEXT.turnOpts);if(q!==0)return false;
   F.stays='agent';const other=L.find(x=>x!==m);await playM(TEXT.stayAgentDo,m,{f:other.name});
   if((m.a.motives||[]).includes('Redemption'))await motivate(m);
   await loseAgent(m,'Stayed for the second act.');return true})});
  const i=await ask('',TEXT.stayQ,rows,{sel:si});
  if(await acts[i]())return}}

// ================= THE DEBRIEF (spec 007) =================
// It plays in the back room, the briefing's place. The clues the card counts, the stranger walked out, Big Hat's lines by
// ending and about the choices, the cover stories (2 with a skill, the weak Luck one, the easy one for a quiet case still
// Clean, Clean books'), and the lines after the playbill or the prompt book is bagged. The finale's debrief skips the
// shared off-the-books question (debrief.js). After the home phase, the season end screen (season.js).
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['envelope','board','lupe','lamp','freezer','merv','cue','pencil'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];
  if(c.struck)out.push(DB.struck);if(c.lit)out.push(DB.lit);if(c.stranger)out.push(DB.stranger);if(c.almoner)out.push(DB.almoner);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.rows)out.push(DB.rows);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 end:TEXT.home.concat([TEXT.shake]),
 stories:[{name:DB.grease,skill:'Craft',verb:'explain it',pass:DB.greasePass,get mod(){return G.flags.struck?10:0}},
  {name:DB.party,skill:'Persuade',verb:'sell it',pass:DB.partyPass}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{playbill:[TEXT.filedBill],promptbook:[TEXT.filedBook]}
};

// ================= OPENING (Big Hat's briefing in the back room, made a stage) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 const s1=s1End(),kb=kitBox();
 // the early scene checkpoints inside the briefing (shifts.js), so the save already points at this case's lot
 G.flags.ph=0;G.map='lot';G.x=29;G.y=16;G.dir='down';
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // Big Hat by Season 1's ending; the sealed box, if it's in someone's kit
  await play(TEXT.briefS1[s1]||TEXT.briefS1.clean);
  if(kb)await say('',forM(TEXT.briefBoxKit,kb));
  // one line naming an earlier closed case (spec 025, step 5; spec 027, Briefing)
  const first=closedRegular()[0];if(first)await play([TEXT.briefMark],{c:markCaseName(first)});
  await twoQuestions(TEXT.intel);
  await earlyScene('curtain',async()=>{await play(TEXT.early);await horror(HORRORS.early)});
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L06A.stage});
 const F=G.flags;F.ph=0;
 G.mode='world';goMap('lot',29,16,'down');checkpoint();await fade(0);
 if(intelOn('shop')&&!hasKeys())await pickup('lupekeys');
 if(s1==='costly'&&!kb&&!boxHere()){await play(TEXT.briefBoxGive);await pickup('boxed')}
 checkpoint();
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.aft.replace('{n}',n);
 if(p===1)return n<3?N.eve.replace('{n}',n):N.eveOk;
 return G.map==='hall'?N.hall:N.mid};

// ================= ON THE CASE BOARD =================
// The finale (spec 009, step 4; spec 015): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines,
// and marks it the finale. Closing it never raises closed (case-board.js); the season end screen plays after its home
// phase (season.js). portraits: the townsfolk's faces and the King's (lantern-06-art.js), Dot's (LANTERN 04's) and
// Kenzie's (LANTERN 05's). sprite/spriteSize: battle sprites (lantern-06-battle-art.js; the clean-up agent is SHB's).
// Marks (spec 025; spec 027): sets none; reads every Season 2 regular case's ending and side, the two People marks, the
// Place and Evidence slot marks, and LANTERN 04's and LANTERN 05's. It plays start to finish with none of them.
const READS=[].concat(...S2_REG.map(id=>ENDS.map(e=>`s2-${id}.end-${e}`).concat(SIDES.map(k=>`s2-${id}.side-${k}`))),
 ...PEOPLE.map(id=>`s2-${id}.saved`),...PLACE.map(id=>[`s2-${id}.door-open`,`s2-${id}.door-shut`]),...KEPT.map(id=>`s2-${id}.kept`),
 ['s2-lantern-04.dot-home','s2-lantern-04.dot-cast','s2-lantern-04.dot-forgot','s2-lantern-05.lake-custom','s2-lantern-05.lake-walked','s2-lantern-05.lake-broken']);
registerCase({id:'lantern-06',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,
 get place(){return window.L06A&&L06A.stage},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[],reads:READS},shifts:SHIFTS,quiet:true,onArea,
 portraits:name=>window.L06A.portraits[name]||((name==='CAMILLA'||name==='DOT')&&window.L04A?L04A.portraits[name]:null)||(name==='KENZIE'&&window.L05A?L05A.portraits.KENZIE:null)||null,
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.L06B?L06B.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.L06B?L06B.size(k):[24,24],
 backdrop:(p,o)=>window.L06B?L06B.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
