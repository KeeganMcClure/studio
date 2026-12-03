// Black Lantern · cases/lantern-05.js
// CASE: LANTERN 05, Season 2's second agency case (specs 027, 014 and 015). SPOILERS for the case live in
// story/cases/lantern-05.md only.
// Part A (Dec 3, 2026): the card, every map with its day, night and last-evening light, the townsfolk on the map and in
// the dialog box, Big Hat's own briefing place, the keepsake, and the maps' walking and doors.
// Part B (Dec 3, 2026): the story, written from the secret case file: the briefing and its four topics, every scene and
// line, the clues and the deduction, the shifts' real triggers, two story fights, the danger zone on the last evening,
// the finale area and its boss, the case's items, overstepping, the endings, the debrief, and the marks it sets and reads
// (every closed Season 2 regular case and LANTERN 04; anything missing counts as nothing happened).
// Art is cases/lantern-05-art.js (window.L05A, the maps and people) and cases/lantern-05-battle-art.js (window.L05B, the
// enemies and the battle backdrops), loaded right after this file. Needs engine.js, field.js, battle.js, season.js,
// shifts.js and creep.js first. The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {code} and {first} are the lead's; {n} is an agent's name with pronoun tokens ({n.their}), never a fixed he or she
// (spec 022). {c}, {x}, {t} and the other one-letter keys are filled by the script.
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. The bait shop, the supper club, the church, the beach. The car waits for evening.',
  night1:'Night 1. Sundog Days: the street dance and the bonfire. The car takes you back to the cabin.',
  late:'Night 1, 4:00 AM. The car takes you back to the cabin.',
  day2:'Day 2. {n} of 3 clues. The ice house, the shore road, the church. The car waits for the sundog.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the car waits for the sundog.',
  sundog:'The sundog. Find Kenzie. Then the end of the town dock, where the town is waiting.',
  shore:'The sundog. The ice house\'s back door is open.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · AFTERNOON','NIGHT 1 · SUNDOG DAYS','DAY 2','SUNDOG'],
 late:'NIGHT 1 · 4:00 AM',
 // ---- the briefing: a public boat launch on another lake, at dusk ----
 open1:'WEDNESDAY · 8:40 PM · 74°F · MOSQUITOES',
 open2:'A public boat launch on a lake in Michigan. Not the lake. Big Hat\'s truck is backed down to the water with nothing on the trailer.',
 brief:['A lawn chair at the top of a boat ramp. A cooler for a desk. The sun going down the ordinary way, one of it.',
  ['BIG HAT','Agent {code}. Grab a bucket. Sit.'],
  ['BIG HAT','Weather service called. Weather service don\'t call.'],
  ['BIG HAT','Satellites keep seein\' two suns over one lake up the road. Halley Point. Same week every July.'],
  ['BIG HAT','A real sundog\'s two little bright spots either side of the sun. This ain\'t that. This is a whole second sun, and it\'s lyin\'.']],
 briefMark:['BIG HAT','After {c}, I don\'t take two of anything at face value. Two suns least of all.'],
 intel:[
  {id:'sky',label:'The sky',answer:['Weather lady\'s up there with a camera. Satellites keep seein\' two suns over one lake. Same week every year.','Her name\'s Nandakumar. I told her you were comin\'. She sounded relieved.'],
   note:'Priya Nandakumar, the weather service, expects you. Her photos need no roll.'},
  {id:'town',label:'The town',answer:['Four hundred people in January. Four thousand in July. Nobody\'s drowned since 1896.','You know how many lakes can say that? None. Ask the lady who runs the festival. She\'ll tell you the minute the sun goes down.'],
   note:'Marjorie Halley-Brandt has the sundog\'s time to the minute. (+10% to anything said at the end of the dock at the sundog.)'},
  {id:'custom',label:'The custom',answer:['Somebody in the county paper said a girl was "goin\' out for the evening" Friday. Said it like a weddin\'.','Find the girl before Friday. Find out where she\'s goin\'.'],
   note:'"Going out for the evening": a girl, Friday. (+10% to reaching Kenzie.)'},
  {id:'lake',label:'The lake',answer:['Deep. Cold. Glacier dug it. Locals don\'t swim past the dock.','If somethin\' on that water is lyin\', it\'s lyin\' about where the light comes from. Light\'s only got so many places to come from.'],
   note:'Lake Halley: deep and cold. Mind where the light comes from. (+10% to breaking the second sun.)'}],
 brief2:[['BIG HAT','You\'re tourists. Buy a T-shirt. Eat the pie.'],['BIG HAT','Find out what that town does every July. Then see it don\'t do it this year.'],['BIG HAT','Be smart, be careful. Don\'t go in past the dock.']],
 arrive:'LANTERN 05. Walk Halley Point with A. The car by the cabins moves the day on. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car, parked crooked by Cabin 6. A Sundog Days flyer under the wiper.',
 carOpt:{wait1:'Wait for the street dance',sleep:'Call it a night',wait2:'Wait for the sundog',rest:'Sit on the cabin porch (time)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for the street dance?',wait1Close:'The church and the ice house close for the night.',
 wait1:['The sun goes down behind the far pines, slow, the way it does in July. One of it.','Down Lake Street, somebody tests a microphone. A polka band starts before it\'s ready. Somebody lights the bonfire.'],
 sleepQ:'Call it a night?',sleepClose:'The street dance ends and the bonfire burns down.',
 sleep:['You sleep what\'s left of the night in Cabin 6. The lake laps under the window.','You don\'t dream. In the morning, there\'s grey sand in the sheets.'],
 sleepWaltz:'From down Lake Street the band starts the last waltz, slow, with a lot of water in it.',
 wait2Q:'Wait for the sundog?',wait2Close:'The church and the bait shop close, and won\'t open again by day.',
 wait2:['The whole town comes down to the beach in lawn chairs, like it\'s the Fourth. Nobody talks much.','The sun gets low over the lake. Then, beside it, low and small and the wrong color, there\'s a second one.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. The town has more to say.',
 rest:['You sit on the cabin porch with a pop and watch the lake do nothing.','When you look up, the light\'s moved halfway across the water.'],
 sundogH:'Two suns',
 sundog1:[['MARJORIE','Has anybody seen Kenzie? Her sash is on a lawn chair. It\'s nearly time.'],'Nobody has. Down the beach, the pastor is standing at the foot of the dock with his hands folded, looking at the water.'],
 highway:'The county road to the highway. Not yet.',
 roadEast:'The shore road goes on round the lake, eleven miles, to the highway. Not yet.',
 // ---- night 1: the last waltz, and the lost time (spec 026, tool 5) ----
 lost:['Midnight. The band starts the last waltz, slow, with a lot of water in it.','Somebody you don\'t know takes your hand. You let them.'],
 lost4am:'The end of the town dock. 4:00 AM. Your shoes are wet to the ankle. You don\'t remember the waltz ending.',
 lostH:'Lost time',
 sandFind:['There\'s sand in your shoes. Grey, fine and cold. Not from the beach. Not from any beach you know.'],
 cSand:'After the street dance, four hours gone and grey sand in your shoes, from no beach in Michigan.',
 wendellDock:[['WENDELL','You went out a little ways. Everybody does, first year.'],['WENDELL','Not all the way. To the knees. You came back. That\'s good.'],'He looks past you, down the dock, toward the beach.',['WENDELL','Oh. Oh, they\'ve come to see you off.']],
 wendellAfter:[['WENDELL','Go on and sleep. Nobody goes out but on the sundog. Those three just get lonesome.']],
 under:['Three people come down the dock from the beach in their good summer clothes: a straw hat, a church dress, a cardigan buttoned wrong. Wet to the knee. Smiling.',
  ['STRAW HAT','Come on out. Just for the evening. It doesn\'t hurt.'],['CHURCH DRESS','We all went. We all came back. Look at us.']],
 underOpts:{talk:'Tell them it\'s morning',read:'Ask his name',fight:'Stand your ground'},
 underTalk:['You tell them the dance is over, it\'s four in the morning, and there\'s a pie social tomorrow.','They look at each other and laugh, embarrassed, like people who stayed too late, and go back up the dock in their wet shoes.'],
 underRead:['You ask the straw hat his name. Not the part. His name.','He has to think a long time. "Leonard," he says at last, surprised. Then the three of them go home.'],
 underFail:'They take your arms, gentle and very strong, and walk you toward the end of the dock.',
 underIntro:'The understudies want you on the water!',
 underWin:['They sit down on the wet planks and look at their hands like they\'ve just woken up.','By the time you help them up, the sky is going grey in the east. One sun. Just the one.'],
 // ---- Halley Point ----
 lakeLook:'Lake Halley. Deep, cold and grey even in July. The far shore is all pines.',
 lakeTwo:'Two suns, low over the lake. The bigger one is the right color. The smaller one is not.',
 lakeOne:'One sun, going down behind the pines the ordinary way.',
 dock:'The town dock. Old planks, new nails.',
 dockLamp:'An iron lamp at the end of the dock, older than the town. It hums.',
 launch:'The public boat launch. A sign: NO WAKE PAST THE DOCK.',
 beach:'The town beach. Sand that came in on a truck.',
 bonfire:'A bonfire pit ringed with stones, ready for Sundog Days.',
 bonfireLit:'The Sundog Days bonfire, taller than a person. Kids throw pine cones in it.',
 bonfireAsh:'The bonfire, down to coals. Somebody\'s flip-flop in the ash.',
 bonfireSpot:'BONFIRE',
 icehouse:'THE ICE HOUSE · 1891. Grey boards, a sagging roof, a museum card in the window.',
 icehouseNight:'Going into a museum after hours',
 bait:'TOLLIVER\'S BAIT & TACKLE. LIVE BAIT · LICENSES · ICE. A plywood fish on the roof.',
 baitShut:'The bait shop\'s dark. A sign in the window: GONE OUT.',
 supper:'THE LAKEVIEW SUPPER CLUB · SINCE 1946. A relish tray on every table, they say.',
 church:'HALLEY POINT CHAPEL. White clapboard, a steeple, a board out front: ALL WELCOME · SUNDOG DAYS PIE SOCIAL SAT.',
 churchShut:'Locked. The pastor\'s car isn\'t in the lot.',
 cabin:'One of the Sunset Cabins. Knotty pine and a screen door.',
 cabinShut:'Somebody else\'s cabin. A towel on the line, a radio playing the ball game.',
 cabinsSign:'SUNSET CABINS · OFFICE IN BACK · NO FISH CLEANING IN CABINS.',
 lamp:'A street light. Moths.',
 tree:'A big white pine. Sap on the bark.',
 picnic:'A picnic table carved with forty years of initials.',
 graves:'A little churchyard. Halleys, mostly.',
 banner:'A banner across the boardwalk: SUNDOG DAYS · 130 YEARS OF LUCK.',
 boxSpot:'UNDER THE DOCK',boxOpen:'Reach under the dock',
 boxLook:'Something is lashed to a piling under the dock, just above the waterline.',
 boxLine:'Lashed to a piling under the town dock: a tackle box, a lantern stenciled on the lid.',
 // ---- the bait shop ----
 bRods:'A rack of rods for rent. A sign: YOU BREAK IT YOU BOUGHT IT.',
 bLures:'A wall of lures, every color, hooks like little question marks.',
 bNeon:'A neon sign: BAIT. The A is out.',
 bPhotos:'A board of photos: big pike, big walleye, a girl holding up a bass bigger than her arm.',
 bCounter:'The counter. A cash register, a jar of jerky, a phone, a radio set to the weather.',
 bTanks:'Minnow tanks, bubbling. Hundreds of minnows all facing the same way.',
 bCooler:'A cooler: NIGHTCRAWLERS $3.',
 bShelf:'Shelves of line, hooks, sinkers, bug spray, sunscreen.',
 counterSpot:'COUNTER',
 phoneRing:'The bait shop\'s phone is ringing. Kenzie looks at it, then at you.',
 sideSweep:['Under the twenties in the cash drawer, folded small: a page torn out of a play. A list of parts.','One is underlined in yellow pencil, twice: CASSILDA. Beside it, in a square, careful hand: me?'],
 sideGot:'A page out of a play, CASSILDA underlined in yellow pencil.',
 sideFail:'Ones, fives, a fishing license, a rubber band. Nothing.',
 burnOpt:'Burn the page',burnQ:'Put the page in the bonfire? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['The page goes up all at once, the yellow pencil last, a thin line of light.','Down the beach, somebody\'s radio loses its station for a second and finds it again.'],
 // ---- the supper club ----
 sWindows:'Big windows on the lake. The water\'s very still.',
 sBar:'The bar. Brandy old fashioneds, sweet, with an orange slice. A stack of Sundog Days programs by the register.',
 sBand:'A little bandstand with an accordion on a chair.',
 sTable:'A table with a relish tray: carrot sticks, radishes, olives, cheese spread.',
 sStacked:'Chairs up on the tables. Somebody\'s mopping around the dance floor at four in the morning like that\'s normal.',
 progOpt:'Take a program',progGot:'A Sundog Days program. On the back, the words to the town song, so everybody can sing along at the bonfire.',
 queensLook:'A wall of framed photos, one a year: SUNDOG QUEEN 1897, SUNDOG QUEEN 1898... The last frame is hung and empty.',
 queensShut:'A tablecloth is pinned over the photo wall now. Dodie won\'t look at you.',
 queensSpot:'SUNDOG QUEENS',
 queensSweep:['One photo a year, back to 1897. A girl, a boy, a man in a straw hat, an old woman with a cane. Every one taken in the morning, on the beach, in the sash.','Every one of them has dry hair. Every one of them is looking past the camera, at the lake.','Last year\'s is Bev Tolliver, in a pale shawl. This year\'s frame is already hung. It\'s empty. The brass plate under it says KENZIE.'],
 queensRec:['The plates under the frames: SUNDOG QUEEN 1897, 1898, 1899... The dates on the backs of the prints are all the morning after the sundog.','A few of the names are on headstones in the churchyard. None of the dates match.','Last year\'s: BEV TOLLIVER. This year\'s frame is hung and empty. Its plate already reads KENZIE.'],
 queensFail:'A lot of old photos of people in sashes. You can\'t see what they add up to.',
 queensDot:'In the back of last year\'s photo, at the edge of the crowd: a woman in a dispatcher\'s headset, looking at the lake. She wasn\'t there when you walked in.',
 cQueens:'The Sundog Queen wall: a photo a year since 1897, each taken the morning after the sundog, each queen dry-haired and looking at the lake. Bev Tolliver\'s is last year\'s. Kenzie\'s frame is hung already, empty.',
 queensH:'An empty frame with a name on it',
 // ---- the church ----
 chWindow:'A round window with one sun in it, in yellow glass.',
 chPulpit:'The pulpit.',
 chPews:'Pews, worn pale where people sit.',
 chStudy:'The door to the pastor\'s study. It\'s shut.',
 chHymns:'A hymn board: 312, 47, 598.',
 chOrgan:'A little pipe organ, its pipes painted gold.',
 regSpot:'REGISTER',
 regLocked:'A glass case on a stand, locked. Inside, an old register, open to a page of names in pencil.',
 regOpenLook:'The register, its glass case standing open.',
 regKept:'The lock on the glass case is old and simple. The key you kept from {c} shouldn\'t fit it. It turns anyway.',
 pickOpt:'Pick the lock',
 pickDo:['The lock\'s older than the church. It gives with a click that sounds louder than it is.'],
 pickFail:'The pick slips. The lock\'s older than it looks.',
 regSweep:['Names in pencil, one a year, back to 1896. Beside each, in the same pencil, the same words: went out for the evening.','Last year: Beverly Tolliver. Under this year, nothing yet. The pencil lies in the gutter of the book, sharpened.'],
 regRec:['The register runs back to 1891. Births, marriages, burials in ink. And every July since 1896, one name in pencil, with no birth or burial: went out for the evening.','Last year: Beverly Tolliver. This year\'s line is empty.'],
 regFail:'Old handwriting, a lot of it. You can\'t see what it\'s telling you.',
 regCast:'Halfway down a page from {y}, in pencil: {who}. Went out for the evening. You know that name from {c}. Nobody there ever said they\'d been to Michigan.',
 cRegister:'The church register: one name in pencil every July since 1896, each marked "went out for the evening." Last year, Beverly Tolliver.',
 pellOpt:'Read the first page',
 pellRead:['The first page: the town\'s first marriages and baptisms, in brown ink. At the top, the founder\'s signature.','Not Josiah Halley. The first time he signed it, before he caught himself: Josiah Amos Pell. Then a line through it, and HALLEY written over the top.'],
 pellTall:'Under Pell\'s name, in the same brown ink, a second signature, very tall and very neat. You\'ve seen that hand before, in a ledger.',
 pellFail:'Brown ink, crossed out, very old. You can\'t make it out.',
 cPell:'On the register\'s first page the founder signed his real name once, before he was Halley: Josiah Amos Pell.',
 // ---- the ice house ----
 iSaws:'Ice saws and ice tongs on the wall, long as oars.',
 iBlocks:'Old ice blocks packed in sawdust. Cold comes off them like off an open fridge. In July.',
 iSled:'An ice sled with iron runners.',
 iCard:'A museum card: THE HALLEY POINT ICE HOUSE. ICE WAS CUT FROM THE LAKE EACH WINTER FROM 1891 TO 1950.',
 iBoat:'An old rowboat on sawhorses. A tackle box under the seat.',
 boatSpot:'ROWBOAT',boatOpt:'Look in the tackle box',
 boatWendell:[['WENDELL','That\'s my old flare gun. Take it. Never once needed it on this lake.'],['WENDELL','Maybe you\'ll need it on another one.']],
 boatAlone:'In the tackle box under the rowboat\'s seat: an orange flare pistol and two shells, wrapped in a bread bag.',
 backShut:'The back door, onto the lake. Nailed shut. There\'s wet grey sand on the floor in front of it.',
 backOpen:'The back door, onto the lake. The nails are on the floor. Cold air comes under it.',
 backWait:'The back door\'s nails are on the floor, but it won\'t give. Down at the dock, the whole town is waiting. Whatever happens tonight starts there.',
 iceSpot:'BACK DOOR',
 iceSweep:['Grey sand in front of the nailed door, wet, in a little fan, like it came in under it with a wave.','It\'s not beach sand. It\'s fine and grey and cold, and there\'s no salt in it. There\'s no shore in Michigan with sand like this.'],
 iceSample:['You chip a corner off an ice block. Lake ice, cut by hand, sawdust stuck in it.','The museum card says the last ice was cut in 1950. This block has a date scratched in it: JULY 1896. It\'s July. It isn\'t melting.'],
 iceFail:'Sawdust and cold. You\'re missing something.',
 cIce:'Wet grey sand under the ice house\'s nailed-shut back door, from no shore in Michigan. The ice under the sawdust is dated July 1896, and it isn\'t melting.',
 sideShut:'A narrow side door by the museum card, painted shut.',
 sideOpenLook:'A narrow side door by the museum card, standing open. Past it, where the lake should be: birches, and the shore road, and the Point beyond.',
 sideIn:'A door left open in {c} opens here too. You step through onto the shore road, past the birches.',
 // ---- the shore road and the Point ----
 rCottage:'A cottage with a screened porch. A loon on the mailbox.',
 rMailbox:'A row of mailboxes, names painted on. One has a loon on it.',
 rBirch:'Birches, close together. White bark, black eyes.',
 rRail:'A guardrail between the road and the rocks.',
 rRocks:'Rocks, and the lake slapping at them.',
 monument:'A granite monument: JOSIAH HALLEY · 1841–1903 · HE GAVE US THE LAKE.',
 bench:'A bench facing the lake. A plaque: FOR THE LUCKY ONES.',
 path:'A narrow path through the birches by the loon mailbox, the kind kids make.',
 pathSpot:'PATH',
 pathJory:'Take the kids\' path',
 pathOpts:{sweep:'Look for a way through',track:'Find where the kids go',climb:'Push through the birches'},
 pathDone:'The path comes out on the road past the birches. Behind you, the road looks like a road again.',
 pathFail:'Birches, and more birches, and the road again.',
 loopLap:'The boat launch. Again. You walked east the whole way.',
 loopBreak:'The birches thin out and the Point is right there, granite and pines. The road holds still behind you.',
 tatQ:['Something comes up out of the lake onto the rocks below the guardrail: yellow rags, soaked, the size of a heron, folding and unfolding.','Then another. They come over the rail like somebody called them.'],
 tatIntro:'The tatterlings come over the rail!',
 tatWin:['They come apart into wet yellow cloth on the asphalt. When you look again, the cloth is gone, and there\'s a wet patch shaped like nothing.'],
 // ---- the grey shore ----
 cLake:'Grey water to the edge of everything. It\'s very still, and the sky isn\'t in it.',
 cSuns:'Two suns, low. Neither one is setting.',
 cSunsOne:'One sun, low and pale. Where the other one was, a dark place on the water.',
 cTowers:'Towers on the far shore, dark, with rags hanging from them.',
 cLamp:'The iron lamp from the end of the town dock, sunk to its shoulders in the water. Still lit. Its hood throws the light out across the water, toward the smaller sun.',
 cLampOut:'The iron lamp from the end of the town dock, its hood turned down into the water.',
 lampSpot:'LAMP',
 lampOpts:{turn:'Turn the lamp\'s hood',fire:'Fire the flare pistol at the small sun'},
 lampTurn:['You wade out to your shins and get a shoulder against the lamp post and turn its hood, rusted, a quarter turn, then another, until the light points down into the water and not out across it.','The smaller sun shivers on the lake like a dropped coin, and goes out.'],
 lampFire:['The flare goes up red, arcs, and comes down into the smaller sun\'s reflection, and the reflection breaks like ice.','It doesn\'t come back.'],
 lampFail:'The hood\'s rusted solid. It won\'t move for you.',
 fireFail:'The flare goes wide and fizzles on the grey water. The small sun doesn\'t notice.',
 cStone:'An old stone with a name cut in it. Not one you know.',
 cStoneLead:'An old stone with a name cut in it, fresh, the edges still sharp: {first}.',
 cDoor:'The ice house\'s back door, standing on the shingle by itself. Through it, sawdust and the smell of home.',
 shoreIn:'The step past the door is shingle, grey, and the air is the wrong temperature. Two suns stand over a grey lake. Down the shingle, a stone has your name on it.',
 kenzieShore:[['KENZIE','I\'m staying by the door. I\'m staying right by the door.']],
 pallidLook:'Someone in summer clothes gone grey walks the shingle, slow, wet to the waist. Where a face should be, there\'s nothing. Just smooth.',
 // ---- the custom: the end of the town dock at the sundog ----
 dockNoK:'The town\'s on the beach, waiting. Marjorie\'s holding the sash. Nobody\'s found Kenzie. Start it without her?',
 dock1:['The end of the dock. The iron lamp is humming. Two suns sit on the water, close enough to touch.','Behind you, the whole town has gone quiet in its lawn chairs.',['MARJORIE','It\'s time. Somebody goes out for the evening. Somebody always goes.']],
 dockK:'Kenzie stands behind you with a fistful of the back of your jacket.',
 dockAsk:'What happens tonight?',
 dockOpts:{stand:'Let it stand',walk:'One of us goes instead',name:'Say the founder\'s real name'},
 standQ:'Let the town have its evening? Someone will walk into the lake.',
 dockStand:['Kenzie lets go of your jacket.',['KENZIE','It\'s okay. Mom said it doesn\'t hurt.'],'She walks past you to the end of the dock in her shorts and her bait shop T-shirt, and steps off, and doesn\'t go under.','She walks out on the lake, up to the knees, then the waist, toward the second sun. Then there\'s just the lake.'],
 dockStandHid:['Nobody fetches her. A long while after, Kenzie comes down off the shore road by herself, in her sash, and walks past you all without looking.','She steps off the end of the dock and doesn\'t go under. She walks out on the water toward the second sun. Then there\'s just the lake.'],
 standH:'She walked into the lake',
 walkWho:'WHO GOES OUT?',
 walkQ:'{n} goes out on the water instead, for the evening. Go on?',
 walkGo:['{n} takes off {n.their} shoes and lines them up on the dock.','Then {n.they} {n:steps|step} off the end, and {n:doesn\'t|don\'t} go under.'],
 walkBack:['The second sun has hardly moved. {n} comes back up the ladder at the end of the dock, dry to the hair, holding {n.their} shoes.','{n} knows how the last scene ends now. It\'s on {n.their} face. {n.They} won\'t say it out loud. Not here.'],
 walkKenzie:['KENZIE','...Thank you. Thank you. Thank you.'],
 walkH:'Out on the water',
 nameQ:'You stand at the end of the dock and say it to the lake, loud, the way you\'d call somebody in for supper.',
 nameOk:['"Josiah Amos Pell."','The lake goes flat. Not still. Flat, like a sheet pulled tight.','The second sun flickers, the way a bulb does, and goes out. Just the one sun now, going down orange behind the pines, the ordinary way.','On the beach, the pastor sits down in the sand and puts his face in his hands.',['MARJORIE','...What did you do? What did you do to the luck?']],
 nameFail:['The name comes out wrong: too quiet, a syllable dropped. The lake doesn\'t hear it.'],
 doorBang:'Behind you, up the shore, the ice house\'s back door bangs open, though nobody\'s inside it.',
 // ---- Kenzie on the Point ----
 kPoint:['Kenzie\'s sitting on the bench at the Point with her knees up, as far from the water as the Point goes. She\'s been crying.',['KENZIE','I\'m not going. You can\'t make me.']],
 kOpts:{read:'Tell her you\'re not from here',talk:'Tell her nobody\'s going out tonight'},
 kQ:'If she won\'t hear it this time, she\'ll stop listening. Try?',
 kOk:[['KENZIE','...You mean it?'],'She wipes her face on the back of her wrist.',['KENZIE','Okay. But I\'m staying with you. Not with them. With you.']],
 kFail1:[['KENZIE','That\'s what they all say. Leave me alone.']],
 kFail2:[['KENZIE','Go away. I mean it. Go away.'],'She pulls her knees up tighter and won\'t look at you again.'],
 kHid:[['KENZIE','Go away.']],
 // ---- people ----
 crowd:'They nod, polite, and go back to their afternoon.',
 tourist:'A man in a bucket hat with a funnel cake. "Is it always this nice?"',
 fisher:'A woman fishing off the dock. "Nothin\' biting. Never does, Sundog week."',
 teen:'A teenager in a Sundog Days T-shirt. "You\'re not from here, huh."',
 summer:'An old summer person in a folding chair. "Fifty-one years we\'ve come up. Never a bad week."',
 dancer:'Someone dancing in the street with their eyes closed, very happy.',
 watcher:'Someone on the beach in a lawn chair, facing the lake. They don\'t look away from it.',
 kenzie:{day:[['KENZIE','Kenzie. I work here. You need minnows or what?'],'She has a Sundog Days sash stuffed in her back pocket like a rag.',['KENZIE','Don\'t ask about the sash.']],
  night:[['KENZIE','Mom\'s at the dance. Somebody has to sell crawlers to drunks.']],
  told:[['KENZIE','Don\'t tell my mom I said anything. Please.']],
  no:[['KENZIE','You want minnows or not?']]},
 kenzieOpts:{read:'Ask about the sash',talk:'Ask what she\'s doing Friday'},
 kenzieClue:[['KENZIE','...It\'s my year. That\'s all. Somebody goes out every year. This year it\'s me.'],['KENZIE','Mom says it doesn\'t hurt. Mom went out last year. Mom came back.'],'She looks toward the back of the shop, where her mother is humming.',['KENZIE','She came back wrong. I\'m not going. Friday I\'m going somewhere they won\'t look.']],
 cKenzie:'Kenzie Tolliver, sixteen, knows she\'s "going out for the evening" Friday. Her mother told her it doesn\'t hurt. She\'s planning to run.',
 bev:{meet:[['BEV','Bev Tolliver. Bait, licenses, ice.'],'She\'s wearing a pale shawl. It\'s eighty degrees.',['BEV','My Camilla will ring you up.'],'Kenzie, at the minnow tanks, goes very still.'],
  day:[['BEV','Back again.'],'She\'s humming something slow, with a lot of water in it.'],
  told:[['BEV','Along the shore the cloud waves break...'],'She hums the rest, and doesn\'t look at you.'],
  no:[['BEV','Can I help you find something?']]},
 bevH:'"My Camilla"',
 bevOpts:{read:'Watch how she talks to Kenzie',paper:'Look at her receipts'},
 bevRead:['She never says Kenzie\'s name. Not once. "My Camilla." "My girl." "The child."','When Kenzie drops a net, Bev looks at her like she\'s across a lake.'],
 bevPaper:['Last June\'s receipts in the drawer: a quick, square hand. KENZIE on the bait orders.','Since last July: a long looping hand, slanting the wrong way, like somebody taught to write in another century.'],
 cBev:'Since last July Bev Tolliver writes in a hand that isn\'t hers, and she calls her daughter nothing but "my Camilla."',
 pastor:{day:[['PASTOR SANDVIK','Arne Sandvik. Pastor here thirty years.'],'His glasses catch the light like two small suns.',['PASTOR SANDVIK','The case? Church records. Births, marriages. Nothing a tourist needs.']],
  told:[['PASTOR SANDVIK','I\'ll be on the beach Friday. I always am. I\'ve never once looked away.']],
  sundog:[['PASTOR SANDVIK','I\'m here. I\'m always here.']],
  no:[['PASTOR SANDVIK','Not today. Come to the pie social.']]},
 pastorOpts:{read:'Ask what he writes in it',talk:'Ask him to open it'},
 faith:['He takes a long time. Then he lifts a key on a shoelace from around his neck.',['PASTOR SANDVIK','Thirty years I\'ve written in this book. Thirty names. I never once said what it was.'],'He opens the case. His hands shake a little.',['PASTOR SANDVIK','Going out for the evening.'],
  ['PASTOR SANDVIK','That\'s what we call it. They walk into the lake on the sundog, and in the morning they come back, and they\'re somebody else. And I write it down, and we say the fish were good this year.'],['PASTOR SANDVIK','God forgive me. I said it.']],
 dodie:{day:[['DODIE','Dodie Marchetti. This is my place. Sit anywhere but the window, those are reserved.'],'Her corsage is the size of a cabbage.',['DODIE','The Queens? I knew every one since 1960. Lovely girls. Lovely boys too, some years.'],['DODIE','What became of them? They moved away. Everybody moves away.']],
  night:[['DODIE','Last waltz at midnight. Then everybody goes down to look at the lake. Don\'t ask me why. Tradition.']],
  shut:[['DODIE','Marjorie says you\'re upsetting people. I don\'t want upset people in my place.']]},
 wendell:{day:[['WENDELL','Wendell Furst. I keep the ice house. Somebody has to.'],'He\'s wearing hip waders. There\'s no water anywhere near.',['WENDELL','I went out in sixty-one. Came back knowing all the words to something. Never found out what.'],'When he shakes your hand, his is very cold.'],
  told:[['WENDELL','That back door\'s been nailed shut since before I was born. Don\'t mind the sand.']]},
 marjorie:{day:[['MARJORIE','Marjorie Halley-Brandt. I chair Sundog Days. My great-great-grandfather founded this town.'],['MARJORIE','A hundred and thirty years and nobody\'s drowned. Not one. You know how many lakes can say that?']],
  intel:[['MARJORIE','The sundog? Eight fifty-one Friday evening. On the dot. Every year.']],
  night:[['MARJORIE','Isn\'t it wonderful? Isn\'t everybody happy?']],
  day2:[['MARJORIE','The Queen gets crowned Saturday morning, on the beach. It\'s the sweetest thing.']],
  noticed:[['MARJORIE','I hear you\'ve been asking about our Queens. They\'re not a tourist attraction.']]},
 marjProg:'She presses a Sundog Days program into your hands.',
 priya:{day:[['PRIYA','Priya Nandakumar, weather service. Don\'t touch the tripod.'],['PRIYA','Satellites log a second sun over this lake every July. I\'m here to tell them it\'s a sundog so they\'ll stop emailing me.']],
  told:[['PRIYA','I\'m putting "ice crystals" in the report. Don\'t look at me like that.']],
  sundog:[['PRIYA','Eight fifty-one. There it is. There\'s no ring. There is no ring.']]},
 priyaOpts:{sample:'Look at her photos',crack:'Run her data',free:'Ask about the second sun'},
 halo:['She shows you last July on her laptop. A sundog sits on a halo, a ring round the sun with bright spots on it. You can see where they should be.','There\'s no ring. Just a second sun, low and small and a little the wrong color, sitting on the lake.',['PRIYA','It isn\'t refracting. It\'s reflecting. Off the water. From below the horizon.'],['PRIYA','From a sun that isn\'t in our sky. I\'m not putting that in the report.']],
 haloFail:[['PRIYA','It\'s complicated. It\'s fine. It\'s ice crystals.']],
 cHalo:'Priya\'s photos: the second sun over Lake Halley has no halo ring. It isn\'t a sundog. It\'s a reflection off the water of a sun that isn\'t in our sky.',
 rask:{day:[['DEPUTY RASK','Deputy Rask. Festival duty. Keep it under the speed limit, it\'s a nice town.'],['DEPUTY RASK','Nobody drowns here. I looked it up. County\'s got a lake two miles over, three a summer. Here, nobody. Weird, right?']],
  night:[['DEPUTY RASK','Everybody\'s happy. I\'ve never seen a street dance where nobody fights. It\'s kind of creepy.']],
  chief:[['DEPUTY RASK','I\'m watching you. Politely.']]},
 jory:{day:[['JORY','Nightcrawlers. Three bucks. They\'re fresh, I dug \'em.'],['JORY','Mrs. Tolliver went out last year. I saw. She walked right off the end of the dock in her good dress. Nobody stopped her.'],['JORY','In the morning she was on the beach, and she wasn\'t even wet.']],
  sundog:[['JORY','Kenzie\'s hiding. I know where. Out the shore road, on the Point. There\'s a kids\' path through the birches by the loon mailbox. Grown-ups never find it.'],['JORY','Don\'t tell. ...Okay, tell, if it\'s you.']],
  told:[['JORY','Go get her before they do.']]},
 dotPhone:['The bait shop\'s phone rings. Kenzie answers, frowns, and holds it out to you.',['KENZIE','It\'s for you. Some lady. Says she\'s from Records?'],['DOT','It\'s Dot. Big Hat said where you were. Listen.'],['DOT','That song. Cassilda\'s. I heard it down the line every night in Antler Flats, a hundred times.'],['DOT','She can\'t finish it if somebody sings it wrong. It throws her right off. Sing it wrong, hon.']],
 // ---- the deduction (the bait shop's phone, Big Hat, day 2) ----
 bigHat0:[['BIG HAT','It\'s me. You\'re on a bait shop phone, so talk like you\'re buyin\' crawlers.']],
 hunch:'Nobody in this town drowns. They go out, and they come back. Ask what it is that comes back.',
 bigHatAsk:'Who walks into that lake, Agent?',
 bigHatOpts:['Whoever the town picks. They\'re sacrificing them.','Understudies. They go out to learn a part, and come back wearing it.','The sky\'s lying. Follow the second sun.'],
 bigHatRight:[['BIG HAT','...Understudies.'],['BIG HAT','Then the girl ain\'t goin\' out. You see to it.']],
 bigHatHalf:[['BIG HAT','The sky. Sure. Then find where it\'s lyin\' from and put a hole in it.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatWrong:[['BIG HAT','Then why do they come back?'],'He lets you think about it. Then he hangs up.','By evening it\'s gone round the supper club that the tourists think the town drowns people. Dodie has pinned a tablecloth over the photo wall.'],
 phoneCar:['Kenzie jogs over from the bait shop in her flip-flops.',['KENZIE','Phone. Some guy in a hat. Says he\'s your uncle.']],
 // ---- the boss: Cassilda on the grey shore ----
 bossQ:'At the water\'s edge, with her back to you, a woman in a pale gown is singing.',
 bossOpts:['Go on','Not yet'],
 boss1:['She turns. Bev Tolliver\'s face, pale as the shawl, looking past you, across the water.',['CASSILDA','Along the shore the cloud waves break, the twin suns sink behind the lake...'],['CASSILDA','You\'re late for the second act. Never mind. There are parts enough for everyone.']],
 bossKenzie:'Kenzie is at your shoulder, shaking. She hasn\'t said anything yet.',
 bossSun:'Only one sun stands over the grey lake now. Where the other was, a dark place on the water.',
 bossIntro:'Cassilda sings!',
 bossThin:'She drops a line. Somewhere, scenes she should know were never played.',
 bossStrong:'She\'s word-perfect. Somewhere, scenes were played all the way to the end.',
 bossIdent:'You already know: she can\'t finish the song if somebody sings it wrong.',
 song:'She sings, and the grey water comes up the shingle to listen.',
 songLabel:'Cassilda\'s song',
 songStep:'{t} takes a step toward the water without meaning to, and loses the next turn getting back.',
 camilla:'"My Camilla," she says, and holds out her hand.',
 camillaK:'She holds out her hand to Kenzie. "My Camilla." Kenzie backs into you and stays there.',
 camillaFail:'{t} almost takes the hand. {t.They} {t:shakes|shake} all over.',
 camillaOk:'{t} keeps {t.their} hands at {t.their} sides.',
 sunHeal:'The smaller sun burns brighter on the water, and the color comes back into her face. She mends {h}.',
 bossPhase:'The shawl slips. Under it the gown is yellow at the hem, and the yellow is climbing.',
 kenzieCall:['Kenzie pushes past you onto the shingle, right up to her.',['KENZIE','Mom. Bev. Beverly Ann Tolliver. You sell bait. You hate this song.'],'Cassilda stops singing in the middle of a word. Something in Bev\'s face looks out, for a second, at Kenzie.'],
 kenzieHit:'It costs her {h}. The song is gone for a round.',
 kenzieFamily:'Mom. Bev.',
 flareUse:'{n} aims the flare pistol at the smaller sun\'s reflection on the water.',
 flareOk:'The flare goes in like a stone through ice. The small sun breaks and stays broken. She cries out. {h} damage, and nothing mends her now.',
 flareFail:'The flare goes wide and fizzles on the grey water.',
 flareDone:'The small sun is already out.',
 flareNone:'There\'s no false sun here to shoot at.',
 adlib:'{n} sings it back to her, wrong: the wrong words, the wrong tune, the camp song about the moose.',
 adlibFree:'{n} reads a page from another town out loud, a part nobody wrote for this shore, and none of it is her song.',
 adlibOk:'She loses the line. She stands there with her mouth open, waiting for a cue.',
 adlibFail:'She sings right over {n.them} and finishes it.',
 adlibDone:'She\'s listening for it now. It won\'t work twice.',
 adlibNone:'Nothing here is singing.',
 // ---- endings ----
 end1:['Cassilda sinks down on the shingle in a heap of pale cloth, the song gone out of her like air.','The grey water pulls back off the stones. The door behind you, the ice house\'s, is the only warm thing for miles.'],
 endClean:['Kenzie kneels by her and says it again, quieter. "Mom."','"...Kenz?" says Bev, in her own voice. "Kenz, why are we at the lake?"','You get them both through the door.'],
 endCostly:['When you turn her over, there\'s nobody in the pale cloth. Just the shawl, wet, and grey sand.','Out on the water, a long way off, someone in a pale gown is walking toward the towers, and doesn\'t look back.'],
 endWorst:['When you turn her over, there\'s nobody in the pale cloth.','Out on the water, a long way off, two people are walking toward the towers side by side. The shorter one has a braid. Neither looks back.'],
 reveal:['Dawn. The pastor meets you at the church door with the register under his arm. He hasn\'t slept.',['PASTOR SANDVIK','I need you to see something. I didn\'t write it.'],'He opens it to the last page. Under this year, where a name should go, in yellow pencil, in no hand he knows:','OPENING NIGHT · THE AUDIENCE AT HOME.',['PASTOR SANDVIK','At home.'],'He says it like a man who\'s lived in a small town all his life and knows exactly what that means. You don\'t. Not yet.'],
 revealH:'The last page',
 dawn:{clean:['On the town beach at dawn, Bev Tolliver sits in the sand in a soaked bait shop sweatshirt with a blanket round her, asking everyone what day it is.','Kenzie sits next to her and doesn\'t let go of her sleeve.'],
  costly:['At dawn the bait shop has a hand-lettered sign in the window: CLOSED TILL FURTHER NOTICE. Kenzie\'s aunt is driving up from Grand Rapids.','On the town beach, the pale shawl is drying on the lifeguard chair. Nobody will touch it.'],
  worst:['At dawn the Sundog Queen is crowned on the beach, the way she is every year.','Kenzie Tolliver stands in the sash with her hair dry, smiling at the camera, looking past it at the lake. Her mother isn\'t anywhere.']},
 dawnBroken:'Over the lake this morning, one sun. Priya packs up her tripod and says the satellites have stopped logging anything.',
 dawnWalked:'{n} sits at the end of the dock a long time, holding {n.their} shoes, and doesn\'t say anything.',
 // ---- overstepping ----
 noticed:['Marjorie stops waving when she sees you coming.','Word\'s around the supper club: the tourists in Cabin 6 are asking about the Queens.'],
 chief:['Deputy Rask leans on your rental car with his arms folded, aviators on.',['DEPUTY RASK','Folks say you\'re botherin\' the Tollivers. Folks say somebody picked a lock in a church.'],['DEPUTY RASK','I don\'t know what that\'s about and I don\'t want to. Enjoy the pie.']],
 call:['Through the bait shop window, the phone rings. Kenzie holds it out the door to you on its long cord.',['BIG HAT','I\'m gettin\' calls from Lansing. People in Lansing don\'t call me. Tighten it up.']],
 feds:['A black car with Virginia plates noses down Lake Street through the bunting. Three men in dark suits get out and don\'t look at the lake.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the water.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the boardwalk. One of their radios keeps asking for a status, then stops asking.'],
 // ---- the debrief (the boat launch again) ----
 db:{
  clean:[['BIG HAT','Mother and daughter, both in the car to the hospital in Petoskey, arguin\' about who\'s drivin\'. Good.'],['BIG HAT','{x} clues outta {t}. Sit. Have a pop.']],
  costly:[['BIG HAT','Girl\'s safe. Her mom ain\'t comin\' back. County\'s callin\' it a boatin\' accident. Nobody found a boat.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','They crowned her. Took her picture. Hung it on the wall.'],['BIG HAT','Sit.']],
  home:['BIG HAT','"The audience at home."'],
  home2:['BIG HAT','At home. Whose?'],
  walked:'{n}. You went out on that water. Don\'t tell me what you saw. Write it down, seal it, give it to me. Not now. When it\'s time.',
  broken:['BIG HAT','Weather service called again. Second sun\'s gone. They said thank you. Weather service don\'t say thank you.'],
  wrong:['BIG HAT','Sacrifice. You told me sacrifice. They come back, Agent. That\'s the whole trouble.'],
  burned:['BIG HAT','Somethin\' went up in that bonfire that made the whole beach go quiet. Don\'t tell me.'],
  faith:['BIG HAT','The pastor wrote me. Six pages. I read every one.'],
  fought:['BIG HAT','Three old folks woke up with bruises on the town dock and no idea why. Don\'t do that again.'],
  drown:'A drowning scare at the festival',drownPass:[['BIG HAT','Drownin\' scare. Somebody saw somebody go in past the dock. Turned out fine. Turns out fine every year up there.']],
  weather:'A weather service survey',weatherPass:[['BIG HAT','Weather survey. Ice crystals. The weather lady signed it herself. Nobody reads past "ice crystals."']],
  weak:'Swamp gas',weakPass:[['BIG HAT','Swamp gas. Over a lake. Nobody blinked.']],
  easy:'Tourists, done and gone',easyPass:[['BIG HAT','Couple tourists. Ate the pie, bought the T-shirt, went home. Nobody looked twice.']],
  safe:'Already filed: a boating accident',safePass:[['BIG HAT','Boatin\' accident. Happens every summer somewhere.']]},
 filedSide:['BIG HAT','A page out of a play with her name underlined. In a bait shop. That goes in a box, and the box goes somewhere I don\'t know about.'],
 shake:['BIG HAT','Grab another pop outta the cooler. Mind the leech.'],
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v|t|x|c|y|h|who)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// lines about an agent: their name and pronoun tokens filled for that agent (spec 022)
const forM=(t,m)=>fillT(t,{n:m.name,'n@':m});
const playM=async(seq,m)=>{for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],forM(l[1],m));else await say('',forM(l,m))}};
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 014, Card; spec 027, The card): LANTERN 05, the black folder. The board adds AGENCY CASE ·.
const caseCard={file:5,title:'SUNDOG',town:'HALLEY POINT',place:'HALLEY POINT, MI',
 hook:['Two suns over a lake, every July.','Somebody always goes out for the evening.'],pin:'#7a1a18'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'scripted': playing a part; an ad-lib (the program) stuns them a round.
const EN={
 // the understudies (night 1, the town dock at 4 AM; a human story fight, 2 skulls, 27 HP in all). Talking first stops it.
 under1:{name:'Straw hat',tier:'weak',hp:9,dex:9,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, an old walker still in the part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'takes hold of',die:'sits down on the planks and takes off the hat',face:[10,2,20]},
 under2:{name:'Church dress',tier:'weak',hp:9,dex:10,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, an old walker still in the part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'pulls at',die:'stops and asks what time it is',face:[10,2,20]},
 under3:{name:'Cardigan',tier:'weak',hp:9,dex:11,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, an old walker still in the part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'shoves',die:'lets go and sits down, blinking',face:[10,2,20]},
 // the tatterlings (the last evening, the shore road; an unnatural story fight, 2 skulls, 26 HP)
 tatter:{name:'Tatterling',tier:'tough',hp:15,dex:13,hit:50,dmg:'1d4+1',skulls:2,tags:['unnatural','burns'],resist:['poison','bleed'],weak:'fire',
  weakLine:'Wet yellow rags up out of the lake, quick on its feet. Fire takes it fast, wet or not. Nothing in it bleeds.',moves:[['hit',2],['bleed',1]],verb:'lashes',die:'comes apart into wet yellow cloth',face:[12,2,24],
  horror:{tier:'unsettling',kind:'unnatural'}},
 tatter2:{name:'Small tatterling',tier:'weak',hp:11,dex:14,hit:45,dmg:'1d3',skulls:2,tags:['unnatural','burns'],resist:['poison','bleed'],weak:'fire',
  weakLine:'A smaller one, all rag and neck. Fire takes it fast.',moves:[['hit',1]],verb:'snaps at',die:'slumps into a wet rag',face:[10,0,20]},
 // the danger zone (the grey shore): understudies who never came back
 pallid:{name:'Pallid walker',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d3+1',skulls:1,tags:['unnatural','scripted','burns'],resist:['bleed'],weak:'fire',
  weakLine:'Somebody who went out for the evening and never came back. Fire takes it; an ad-lib throws it.',moves:[['hit',1]],verb:'reaches for',die:'lies down on the shingle and is only grey cloth',face:[10,2,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: Cassilda (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices and the season's marks. Weakness: an ad-lib (the program).
 sundogqueen:{name:'Cassilda',tier:'boss',boss:true,hp:60,dex:12,hit:55,dmg:'1d4+2',skulls:3,tags:['unnatural','scripted'],resist:['stun2','poison'],weak:'adlib',
  weakLine:'Someone wearing a part. She can\'t finish the song if somebody sings it wrong: an ad-lib stops her a round. She can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',2],['bleed',2],['song',2],['camilla',1],['sun',1]],verb:'reaches for',die:'sinks down in a heap of pale cloth',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind; once per case each (SAN loss table). Net budget 6–10 with the two motivation moments.
const HORRORS={
 bev:{id:'bevcamilla',tier:'unsettling',kind:'unnatural',all:true,label:TEXT.bevH},
 queens:{id:'queens',tier:'unsettling',kind:'helplessness',all:true,label:TEXT.queensH},
 lost:{id:'losttime',tier:'unsettling',kind:'unnatural',all:true,label:TEXT.lostH},
 suns:{id:'twosuns',tier:'disturbing',kind:'unnatural',all:true,label:TEXT.sundogH},
 stand:{id:'stand',tier:'disturbing',kind:'helplessness',all:true,label:TEXT.standH},
 reveal:{id:'lastpage',tier:'unsettling',kind:'unnatural',all:true,label:TEXT.revealH}
};
// the program's back page: an ad-lib in battle. Persuade or Empathy, whichever is better; once a fight. On anything
// scripted it stops it a round. Each hidden side from an earlier case is one more, with no roll, in the boss fight (at
// most two in the case).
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
// the flare pistol: in the boss fight, Firearms at the false sun's reflection (the second weakening, if it isn't done)
const flareUse=async m=>{
 const B=Bt.en.find(e=>e.t==='sundogqueen'&&!e.dead);if(!B){await bsay(TEXT.flareNone,900);return false}
 if(G.flags.sun){await bsay(TEXT.flareDone,900);return false}
 await bsay(forM(TEXT.flareUse,m),1100);const o=SR.pct(chanceOf(m,'Firearms',sunMod()));bres('FIREARMS',o);
 if(!o.ok){tried(m,'Firearms');await bsay(TEXT.flareFail,1000);return true}
 G.flags.sun='flare';const h=Math.max(0,Math.min(BOSS_HP.sun,cutLeft()));Bt.cut=(Bt.cut|0)+h;
 await bsay(fill(TEXT.flareOk,{h}),1400);if(h)await hurtFoe(B,h,m);return true};
const CASE_ITEMS={
 program:{name:'Sundog Days program',type:'Tool',kind:'ordinary',pin:1,desc:'The festival program. On the back, the words to the town song. Battle: an ad-lib, Persuade or Empathy: anything playing a part stops a round. Once a fight.',battleUse:adlibUse},
 flarepistol:{name:'Flare pistol',type:'Tool',kind:'ordinary',pin:1,desc:'An orange flare pistol and two shells from Wendell\'s old rowboat. Battle: fire it at a false sun\'s reflection (Firearms).',battleUse:flareUse},
 side:{name:'Cassilda\'s page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page out of a play, a list of parts. CASSILDA is underlined in yellow pencil, twice. Beside it, in a square hand: me?'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a lake town in July
const LOOT=['coffee','energy','bandage','painkillers','roadflare'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['queens','register','bev','halo','ice','kenzie'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;

// ================= WHAT THE SEASON LEFT (spec 025; spec 027: every closed regular case) =================
// Each closed Season 2 regular case's ending moves the boss (clean −4, worst +4; −8 to +4 in all), and each worst one
// puts its cast person in the register; each hidden side is a free ad-lib in the boss fight (at most two); a door left
// open in either wrong-door case opens the ice house's side door onto the shore road past the loop; a kept item from
// either Evidence case opens the register's case with no roll (the register starts found). LANTERN 04: Dot home phones
// in (Identify free); Dot cast shows up on the Queens wall. Season 1's finale worst signs the register's first page.
const S2_REG=['still-life','sunrise-service','golden-years','high-water','phase-four','ghost-light'];
const PLACE=['sunrise-service','phase-four'],KEPT=['golden-years','ghost-light'];
const ENDS=['clean','costly','worst'];
const CAST={'still-life':['MIREILLE THIBODEAU',1931],'sunrise-service':['NOAH JUDD',1958],'golden-years':['LORRAINE TIBBS',1944],
 'high-water':['PAT HENNESSEY',1977],'phase-four':['PATTY DOBBS',1989],'ghost-light':['ROSA DELGADO',2003]};
const endOf=id=>{for(const e of ENDS)if(hasMark(`s2-${id}.end-${e}`))return e;return null};
const endStep=()=>{let d=0;S2_REG.forEach(id=>{const e=endOf(id);if(e==='clean')d-=4;else if(e==='worst')d+=4});return Math.max(-8,Math.min(4,d))};
const hiddenSides=()=>S2_REG.filter(id=>hasMark(`s2-${id}.side-hidden`)).length;
const doorOpen=()=>PLACE.map(id=>`s2-${id}.door-open`).find(k=>hasMark(k))||null;
const keptFrom=()=>KEPT.map(id=>`s2-${id}.kept`).find(k=>hasMark(k))||null;
const S1=()=>(loadSeason().past||[]).find(x=>x&&x.season===1)||null;
const s1End=()=>{const p=S1();return p&&p.finale||'clean'};
const closedRegular=()=>{const s=loadSeason();return S2_REG.filter(id=>s.cases[id]&&s.cases[id].state==='closed').sort((a,b)=>(s.cases[a].at|0)-(s.cases[b].at|0))};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1, 2 day 2, 3 the sundog (the last evening, dusk light). G.flags.late: night 1 after
// the lost time (4 AM). Each turn waits for Go on / Not yet naming what closes.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1;
const light=()=>ph()===1?'night':ph()===3?'dusk':'day';
// overstepping: which step the case is on (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013) and the case's own: reaching Kenzie, the name at the dock, the false sun
const kMod=()=>(intelOn('custom')?10:0)+(G.flags.deduce==='right'?10:0)+(has('kenzie')?10:0);
const nameMod=()=>(intelOn('town')?10:0)+(G.flags.faith?10:0);
const sunMod=()=>(intelOn('lake')?10:0)+(G.flags.deduce==='half'?10:0);
const kenzieWith=()=>G.flags.kenzie==='with'&&G.flags.lake!=='custom';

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
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),late:!!G.flags.late,art:window.L05A,creep:creepLevel(),
  oneSun:G.flags.lake==='broken',sunOut:!!G.flags.sun}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>said(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.talkAs]||TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const rebuild=()=>{G.M=MAPS[G.map]()};
// the shift exits (spec 026) from the SHIFTS table, so the never-stranded walk checks exactly what the map does
const shiftExits=(M,name,keys,only)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{if(keys&&!keys.includes(k))return;const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=only?async()=>{if(G.dir===only)await f()}:f});

// ---- HALLEY POINT (48 x 32) ----
// Rows 0-2 the far shore's pines; the lake (3-9) with the town dock (x 22-24) and the boat launch (x 38-39); the ice
// house on the shore at the west end; the beach (10-11) with the bonfire pit; the boardwalk (12); Lake Street (13-15);
// the sidewalk (16); the south side (17-23): the bait shop, the supper club, the church, the Sunset Cabins; grass, pines,
// picnic tables and the churchyard below; a treeline (30-31). West: the county road. East: the shore road.
// At the sundog, walking out to the end of the dock (rows 4-6) is the custom.
function buildTown(){const N=isNight(),F=G.flags,P=ph(),M=blank('town','HALLEY POINT',48,32,'g');M.alpha=.86;M.warm='#ffd8a0';
 M.water=[[0,3,48,7]];
 const lakeT=P===3?(F.lake==='broken'?TEXT.lakeOne:TEXT.lakeTwo):TEXT.lakeLook;
 block(M,0,0,48,3);put(M,'skyline',0,0,48,3,{walk:1});
 lay(M,0,3,48,7,'u');block(M,0,3,48,7);lookAll(M,row(0,9,48),lakeT);
 lay(M,0,10,48,2,'s');lay(M,0,12,48,1,'o');lay(M,0,13,48,3,'a');lay(M,0,16,48,1,',');
 // the town dock and its lamp; the Lantern Box under it; the boat launch
 lay(M,22,4,3,6,'o');put(M,'dock',22,4,3,6,{walk:1});put(M,'docklamp',24,4);M.O['24,4']=M.O['24,5']=look(TEXT.dockLamp);M.O['23,3']=M.O['22,3']=look(lakeT);
 M.O['21,7']={id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:dock']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:dock']};
 lay(M,38,7,2,3,',');put(M,'launch',38,7,2,3,{walk:1});M.O['38,6']=M.O['39,6']=look(TEXT.launch);put(M,'nowake',40,9);M.O['40,9']=look(TEXT.launch);
 // the ice house on the shore
 put(M,'icehouse',1,4,9,7);lookAll(M,row(1,10,9),TEXT.icehouse);door(M,5,10,'icehouse',8,8,'up');
 // the beach: the bonfire (lit on night 1 and at the sundog), the boardwalk's banner and string lights
 const lit=P===1&&!F.late||P===3;
 put(M,'bonfire',30,10,2,1,{lit,ash:P===1&&F.late||P===2});hotAll(M,['30,10','31,10'],bonfireSpot(lit));
 put(M,'bunting',10,12,28,1,{walk:1,lit:N||P===3});put(M,'banner',14,10,2,1);M.O['14,10']=M.O['15,10']=look(TEXT.banner);
 // the south side
 put(M,'bait',1,17,9,7);lookAll(M,row(1,23,9),TEXT.bait);
 if(P===3||P===1&&F.late){open(M,5,23);bounceDir(M,['5,23'],TEXT.baitShut,'down')}else door(M,5,23,'bait',8,8,'up');
 put(M,'supper',11,17,11,7);lookAll(M,row(11,23,11),TEXT.supper);door(M,16,23,'supper',10,10,'up');
 put(M,'church',23,17,11,7);lookAll(M,row(23,23,11),TEXT.church);
 if(P===1||P===3){open(M,28,23);bounceDir(M,['28,23'],TEXT.churchShut,'down')}else door(M,28,23,'church',9,12,'up');
 [[35,18,0],[41,18,1]].forEach(([x,y,v])=>{put(M,'cabin',x,y,5,5,{v});lookAll(M,row(x,22,5),TEXT.cabin);open(M,x+2,22);bounceDir(M,[(x+2)+',22'],TEXT.cabinShut,'down')});
 put(M,'cabinsign',34,22);M.O['34,22']=look(TEXT.cabinsSign);
 // street lights, pines, picnic tables, the churchyard
 for(const[x,y]of[[10,16],[22,16],[33,16],[46,16],[2,12],[36,12]]){put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)}
 for(const[x,y]of[[3,27],[9,25],[20,28],[34,26],[40,28],[45,25],[14,26]]){put(M,'pine',x,y);M.O[x+','+y]=look(TEXT.tree)}
 for(const[x,y]of[[6,27],[17,26]]){put(M,'picnic',x,y,2,1);lookAll(M,row(x,y,2),TEXT.picnic)}
 for(const[x,y,v]of[[25,26,0],[27,26,1],[29,26,2],[31,26,3],[26,28,1],[30,28,0]]){put(M,'headstone',x,y,1,1,{v});M.O[x+','+y]=look(TEXT.graves)}
 put(M,'treeline',0,30,48,2,{walk:1});block(M,0,30,48,2);
 // the rental car by the cabins: it moves the day on
 put(M,'car',40,15,3,1,{tint:'#8a5a5a'});[40,41,42].forEach(x=>M.O[x+',15']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // west: the county road (not yet); east: the shore road
 bounceDir(M,['0,13','0,14','0,15'],TEXT.highway,'right');
 M.warps['47,13']=M.warps['47,14']=M.warps['47,15']=()=>goTo('shoreroad',1,10,'right');
 const NP=[];
 if(P===0)NP.push({id:'marjorie',x:14,y:16,dir:'down'},{id:'jory',x:20,y:12,dir:'down'},{id:'priya',x:34,y:11,dir:'up'},{id:'rask',x:44,y:16,dir:'left'},
  {id:'f1',x:27,y:11,dir:'left',talkAs:'tourist'},{id:'f2',x:23,y:6,dir:'up',talkAs:'fisher'});
 else if(P===1&&!F.late)NP.push({id:'marjorie',x:18,y:16,dir:'down'},{id:'rask',x:26,y:14,dir:'down'},
  {id:'d1',x:28,y:11,dir:'right',talkAs:'dancer'},{id:'d2',x:33,y:11,dir:'left',talkAs:'dancer'},{id:'d3',x:29,y:12,dir:'up',talkAs:'dancer'},{id:'d4',x:32,y:12,dir:'up',talkAs:'dancer'},{id:'f3',x:20,y:14,dir:'right',talkAs:'teen'});
 else if(P===1)NP.push({id:'wendell',x:22,y:5,dir:'right',talkAs:'wendellLate'});
 else if(P===2)NP.push({id:'priya',x:34,y:11,dir:'up'},{id:'jory',x:21,y:14,dir:'right'},{id:'marjorie',x:27,y:24,dir:'down'},{id:'f2',x:23,y:6,dir:'up',talkAs:'fisher'},{id:'f4',x:12,y:11,dir:'up',talkAs:'summer'});
 else{NP.push({id:'marjorie',x:22,y:10,dir:'up'},{id:'pastor',x:24,y:10,dir:'up'},{id:'priya',x:34,y:11,dir:'up'},
  {id:'f1',x:27,y:11,dir:'up',talkAs:'watcher'},{id:'f3',x:29,y:10,dir:'up',talkAs:'watcher'},{id:'f4',x:12,y:11,dir:'up',talkAs:'watcher'},{id:'jory',x:18,y:10,dir:'up'});
  if(kenzieWith())NP.push({id:'kenzie',x:21,y:11,dir:'up',talkAs:'kenzieWith'})}
 M.npcs=folkOf(NP);
 // the sundog: the end of the dock is the custom
 if(P===3)M.onStep=async()=>{if(!F.lake&&G.x>=22&&G.x<=24&&G.y<=6){held=[];await dockScene()}};
 M.arrive=townArrive;
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- TOLLIVER'S BAIT & TACKLE (16 x 10) ----
function buildBait(){const M=room('bait','TOLLIVER\'S BAIT & TACKLE',16,10,'v',{alpha:.7,warm:'#e8f0e0'});
 put(M,'rodrack',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.bRods);put(M,'lurewall',5,0,4,3,{walk:1});lookAll(M,row(5,2,4),TEXT.bLures);
 put(M,'baitneon',10,0,2,3,{walk:1});lookAll(M,row(10,2,2),TEXT.bNeon);put(M,'photoboard',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.bPhotos);
 put(M,'baitcounter',2,4,6,1);hotAll(M,row(2,4,6),counterSpot());
 put(M,'tanks',11,4,4,1);lookAll(M,row(11,4,4),TEXT.bTanks);put(M,'cooler',12,7,2,1);lookAll(M,row(12,7,2),TEXT.bCooler);
 put(M,'shelves',1,6,2,1);lookAll(M,['1,6','2,6'],TEXT.bShelf);
 door(M,8,9,'town',5,24,'down');
 const P=ph(),NP=[];
 if(P===0)NP.push({id:'bev',x:4,y:3,dir:'down'},{id:'kenzie',x:9,y:5,dir:'left'});
 else if(P===1)NP.push({id:'kenzie',x:9,y:5,dir:'left'});
 else NP.push({id:'bev',x:4,y:3,dir:'down'},{id:'kenzie',x:10,y:6,dir:'up'},{id:'jory',x:6,y:7,dir:'up',talkAs:'joryShop'});
 M.npcs=folkOf(NP);M.arrive=baitArrive;return M}

// ---- THE LAKEVIEW SUPPER CLUB (20 x 12) ----
// Night 1 before 4 AM: the street dance spills inside; stepping onto the dance floor when the band plays the last waltz
// is the lost time (spec 026, tool 5).
function buildSupper(){const N=isNight(),late=!!G.flags.late,M=room('supper','THE LAKEVIEW SUPPER CLUB',20,12,'c',{alpha:N?.62:.78,warm:'#ffd8a0'});
 put(M,'lakewin',1,0,9,3,{walk:1});lookAll(M,row(1,2,9),TEXT.sWindows);put(M,'queenwall',11,0,8,3,{walk:1});hotAll(M,row(11,2,8),queensSpot());
 put(M,'bar',1,4,6,1);hotAll(M,row(1,4,6),barSpot());put(M,'bandstand',14,3,5,2,{band:N&&!late});lookAll(M,row(14,5,5).concat(['13,3','13,4']),TEXT.sBand);
 put(M,'dancefloor',11,6,7,4,{walk:1});
 for(const[x,y]of[[2,7],[5,7],[2,9],[5,9]]){put(M,'supptable',x,y,2,1,{stacked:late});lookAll(M,row(x,y,2),late?TEXT.sStacked:TEXT.sTable)}
 door(M,10,11,'town',16,24,'down');
 const NP=[];
 if(N&&!late){NP.push({id:'dodie',x:8,y:5,dir:'down'},{id:'d1',x:12,y:7,dir:'right',talkAs:'dancer'},{id:'d2',x:13,y:7,dir:'left',talkAs:'dancer'},{id:'d3',x:16,y:8,dir:'right',talkAs:'dancer'},{id:'d4',x:17,y:8,dir:'left',talkAs:'dancer'});
  for(const k of ['14,7','15,7','14,8','15,8','12,9','13,9','14,9','15,9','16,9'])M.warps[k]=()=>loseTheNight()}
 else if(N)NP.push({id:'dodie',x:8,y:5,dir:'down'});
 else NP.push({id:'dodie',x:8,y:5,dir:'down'},{id:'f4',x:3,y:8,dir:'up',talkAs:'summer'});
 M.npcs=folkOf(NP);return M}

// ---- HALLEY POINT CHAPEL (18 x 14) ----
function buildChurch(){const M=room('church','HALLEY POINT CHAPEL',18,14,'w',{alpha:.72,warm:'#fff0c8'});
 put(M,'organ',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.chOrgan);put(M,'sunwindow',7,0,4,3,{walk:1});lookAll(M,row(7,2,4),TEXT.chWindow);
 put(M,'hymnboard',5,0,1,3,{walk:1});M.O['5,2']=look(TEXT.chHymns);put(M,'studydoor',14,0,2,3,{walk:1});lookAll(M,['14,2','15,2'],TEXT.chStudy);
 put(M,'pulpit',8,3,2,1);lookAll(M,['8,3','9,3'],TEXT.chPulpit);
 put(M,'runner',8,4,2,9,{walk:1});
 for(const y of[6,8,10]){put(M,'pew',2,y,5,1);lookAll(M,row(2,y,5),TEXT.chPews);put(M,'pew',11,y,5,1);lookAll(M,row(11,y,5),TEXT.chPews)}
 put(M,'regcase',14,4);M.O['14,4']=regSpot();
 door(M,9,13,'town',28,24,'down');
 M.npcs=folkOf(ph()===1||ph()===3?[]:[{id:'pastor',x:12,y:4,dir:'down'}]);
 M.arrive=churchArrive;
 return M}

// ---- THE ICE HOUSE (16 x 10) ----
// Its back door, in the back wall at (8, 0-2), is the wrong door (spec 026, tool 2): nailed shut in state 'a'; in state
// 'b' (the sundog) its nails are out, and once the custom is settled at the dock it opens onto the grey shore, two-way.
// A side door at (10, 0-2) is painted shut; at the sundog, a door left open in an earlier case opens it onto the shore
// road past the loop.
function buildIcehouse(){const F=G.flags,M=room('icehouse','THE ICE HOUSE',16,10,'d',{alpha:.7,warm:'#e0e8f0'}),B=mapState('icehouse')==='b';
 put(M,'toolwall',1,0,5,3,{walk:1});lookAll(M,row(1,2,5),TEXT.iSaws);put(M,'museumcard',11,0,3,3,{walk:1});lookAll(M,row(11,2,3),TEXT.iCard);
 put(M,'backdoor',8,0,1,3,{walk:1,open:B&&!!F.lake});hotAll(M,['7,2','9,2'],iceSpot(B));open(M,8,2);
 if(B&&F.lake)shiftExits(M,'icehouse');else bounceDir(M,['8,2'],B?TEXT.backWait:TEXT.backShut,'down');
 const side=B&&doorOpen();put(M,'sidedoor',10,0,1,3,{walk:1,open:!!side});M.O['10,3']=look(side?TEXT.sideOpenLook:TEXT.sideShut);
 if(side){open(M,10,2);M.warps['10,2']=async()=>{await fade(1);goMap('shoreroad',26,10,'right');checkpoint();await fade(0);await said(TEXT.sideIn,{c:markCaseName(markFrom(side))})}}
 put(M,'iceblocks',2,4,4,2);hotAll(M,row(2,4,4).concat(row(2,5,4)),blocksSpot());put(M,'iceblocks',11,4,3,2,{v:1});hotAll(M,row(11,4,3).concat(row(11,5,3)),blocksSpot());
 put(M,'rowboat',2,7,4,1);hotAll(M,row(2,7,4),boatSpot());put(M,'icesled',12,7,2,1);lookAll(M,row(12,7,2),TEXT.iSled);
 door(M,8,9,'town',5,11,'down');
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'wendell',x:9,y:5,dir:'down'}]:[]);
 M.arrive=iceArrive;
 return M}

// ---- THE SHORE ROAD (40 x 20) ----
// Rows 0-2 the far shore; the lake (3-7); the rocks and the guardrail (8); the road (9-11) east from town; cottages,
// mailboxes and birches south of it. The birches close in at x 20-27, and at the sundog (state 'b') stepping east onto
// x 24 is the loop (spec 026, tool 3) back to the town's boat launch. Past it, the Point: granite out into the lake,
// the founder's monument and a bench. East: the road goes on round the lake (not yet). At the sundog the tatterlings
// come over the rail between the cottages and the birches.
function buildShoreroad(){const F=G.flags,P=ph(),M=blank('shoreroad','THE SHORE ROAD',40,20,'n');M.alpha=.9;M.warm='#ffd8a0';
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
 // the kids' path through the birches: one way out of the loop
 M.O['21,12']=pathSpot();
 // the loop: only at the sundog, only walking east, until it breaks
 if(mapState('shoreroad')==='b'&&!StudioShift.broken(shiftS(),'shore'))shiftExits(M,'shoreroad',['24,9','24,10','24,11'],'right');
 M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('town',46,14,'left');
 bounceDir(M,['39,9','39,10','39,11'],TEXT.roadEast,'left');
 const NP=[];
 if(P===0)NP.push({id:'f1',x:7,y:11,dir:'right',talkAs:'tourist'});
 else if(P===2)NP.push({id:'rask',x:14,y:10,dir:'left'},{id:'f4',x:30,y:7,dir:'up',talkAs:'summer'});
 else if(P===3&&F.kenzie!=='with'&&F.kenzie!=='walked'&&F.lake!=='custom')NP.push({id:'kenzie',x:30,y:6,dir:'down',talkAs:'kenziePoint'});
 M.npcs=folkOf(NP);
 if(P===3)M.onStep=async()=>{if(!F.tat&&G.x>=9&&G.x<=16&&G.y>=9&&G.y<=11){held=[];await tatFight()}};
 return M}

// ---- THE GREY SHORE (32 x 16), the sundog only, through the ice house's back door ----
// Rows 0-4 the sky, the two suns and the far shore's towers (never walkable); the grey lake (5-9) with the town dock's
// lamp half-sunk in it; the shingle (10-13) with the stones; fog (14-15). The ice house's back door stands at (6, 13):
// the way home. The NIGHT tag reads ??? here (Art, Season 2 look). A danger zone: two pallid walkers guard the lamp and
// the stone with the lead's name. Cassilda sings at the water's edge (18, 10); the row in front of her asks Go on /
// Not yet, and the way home is reached without crossing it.
const BEAT={lamp:[[22,10],[23,10],[24,10],[25,10],[26,10],[26,11],[25,11],[24,11],[23,11],[22,11]],stone:[[10,12],[11,12],[12,12],[13,12],[14,12],[15,12]]};
function buildShore(){const F=G.flags,M=blank('shore','THE GREY SHORE',32,16,'e','night');M.alpha=.58;M.warm='#f4eebc';M.creep='late';M.nightTag=BLS.MAPHUD.unknown;M.lantern=1;
 M.water=[[0,5,32,5]];
 block(M,0,0,32,5);put(M,'csky',0,0,32,5,{walk:1});
 lay(M,0,5,32,5,'z');block(M,0,5,32,5);lookAll(M,row(0,9,32),TEXT.cLake);lookAll(M,['14,9','15,9'],F.sun?TEXT.cSunsOne:TEXT.cSuns);lookAll(M,['3,9','4,9','27,9','28,9'],TEXT.cTowers);
 put(M,'sunklamp',21,7,1,1,{walk:1,down:!!F.sun});hotAll(M,['20,9','21,9','22,9'],lampSpot());
 const lead0=G.active&&party.length?lead():null;
 for(const[x,y,v]of[[3,11,0],[9,10,1],[13,11,2],[25,12,1],[28,10,0],[17,13,2]]){const own=x===13;put(M,'stone',x,y,1,1,{v,own,name:own&&lead0?lead0.name.toUpperCase():''});M.O[x+','+y]=look(own?TEXT.cStoneLead:TEXT.cStone)}
 put(M,'fogedge',0,14,32,2,{walk:1});block(M,0,14,32,2);
 put(M,'homedoor',6,13,1,1,{walk:1});open(M,6,13);M.O['5,13']=M.O['7,13']=look(TEXT.cDoor);shiftExits(M,'shore');
 const NP=[];
 if(!F.boss)NP.push({id:'cassilda',x:18,y:10,dir:'up',talkAs:'cassilda'});
 if(kenzieWith())NP.push({id:'kenzie',x:7,y:12,dir:'up',talkAs:'kenzieShore'});
 M.npcs=folkOf(NP);
 if(!F.boss){
  M.onStep=async()=>{if(!F.boss&&G.y===11&&G.x>=16&&G.x<=20&&!roamers().some(r=>{const s=roamSt(r);return roamLive(r,s)&&s.w.x===G.x&&s.w.y===G.y})){held=[];await bossAsk()}};
  M.roamers=[
   {id:'pallidLamp',types:['pallid'],sprite:'pallid',name:'Pallid walker',skulls:1,tags:['unnatural','scripted'],path:BEAT.lamp,look:TEXT.pallidLook,guard:lampFree},
   {id:'pallidStone',types:['pallid'],sprite:'pallid',name:'Pallid walker',skulls:1,tags:['unnatural','scripted'],path:BEAT.stone,look:TEXT.pallidLook,guard:null}];
  M.danger=true}
 return M}

const MAPS={town:buildTown,bait:buildBait,supper:buildSupper,church:buildChurch,icehouse:buildIcehouse,shoreroad:buildShoreroad,shore:buildShore};

// ================= SHIFTS (spec 026) =================
// Wrong door: the ice house's back door ('a' nailed shut and never taken; 'b' the sundog: onto the grey shore, two-way,
// once the custom is settled). Loop: the shore road's birches at the sundog ('b'): east onto x 24 lands at the town's
// boat launch; it breaks by the kids' path, the ice house's side door (with a door left open in an earlier case), or on
// lap 3, and then lets you through to the Point. Lost time: night 1, the last waltz (the supper club's dance floor, the
// bonfire, or calling it a night first), to 4 AM on the town dock; it closes nothing. Both map states change at the
// turn into the sundog, while you wait at the car, never on screen. Hub: Halley Point, where the car is.
const LOOP={loop:'shore',to:'town',x:38,y:11,dir:'down',notice:'loop',lapLine:TEXT.loopLap,breakLine:TEXT.loopBreak};
const SHIFTS={states:{icehouse:['a','b'],shoreroad:['a','b']},hub:'town',goals:['town','shore'],
 links:[['town','bait'],['town','supper'],['town','church'],['town','icehouse'],['town','shoreroad']],
 exits:{
  icehouse:{'8,2':{to:'icehouse',x:8,y:3,dir:'down',states:{b:{to:'shore',x:6,y:12,dir:'up',wrong:true,notice:'shore',tier:'severe',line:TEXT.shoreIn}}}},
  shore:{'6,13':{back:true,to:'icehouse',x:8,y:3,dir:'down'}},
  shoreroad:{'24,9':Object.assign({out:{to:'shoreroad',x:25,y:9,dir:'right'}},LOOP),'24,10':Object.assign({out:{to:'shoreroad',x:25,y:10,dir:'right'}},LOOP),
   '24,11':Object.assign({out:{to:'shoreroad',x:25,y:11,dir:'right'}},LOOP)}}};
// lost time: the last waltz; the screen cuts and it's 4 AM on the town dock. Nothing has closed. Then the sand, Wendell,
// and the understudies come down the dock.
async function loseTheNight(){const F=G.flags;if(F.late||ph()!==1)return;held=[];
 await play(TEXT.lost);
 await lostTime(async()=>{F.late=1;goMap('town',23,5,'up');banner(TEXT.late)},TEXT.lost4am);
 await horror(HORRORS.lost);
 await play(TEXT.sandFind);clue('sand',TEXT.cSand);checkpoint();
 await play(TEXT.wendellDock);
 await underFight()}
async function underFight(){const F=G.flags;if(F.under)return;
 // the three walk down the dock while it plays, and go home after
 const U=folkOf([{id:'f1',x:22,y:7,dir:'up',talkAs:'crowd'},{id:'f3',x:23,y:7,dir:'up',talkAs:'crowd'},{id:'f4',x:24,y:7,dir:'up',talkAs:'crowd'}]);
 if(G.map==='town')G.M.npcs.push(...U);
 await cut('under',()=>play(TEXT.under));
 const O=TEXT.underOpts,done=async lines=>{F.under='talked';await play(lines);checkpoint()};
 const fight=async()=>{const r=await battle(['under1','under2','under3'],{story:true,intro:TEXT.underIntro});if(r==='lose')return gameOver();F.under='fought';await play(TEXT.underWin);checkpoint()};
 await hotspot({name:'THE UNDERSTUDIES',opts:[
  {use:'talk',label:O.talk,ok:()=>done(TEXT.underTalk),fail:async()=>{await said(TEXT.underFail);await fight()}},
  {use:'read',label:O.read,ok:()=>done(TEXT.underRead),fail:async()=>{await said(TEXT.underFail);await fight()}},
  {label:O.fight,run:fight}]},'under',{scene:true});
 if(!F.under)await fight();
 if(G.map==='town')G.M.npcs=G.M.npcs.filter(n=>!U.includes(n))}

// ================= THE CAR AND THE DAY =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'town',43,15,'left')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:sleepNight});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:waitSundog});
 if(p===0||p===2)o.push({label:TEXT.carOpt.rest,run:restCar});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;G.flags.late=0;
 if(p===3){const S=shiftS();StudioShift.set(S,'icehouse','b');StudioShift.set(S,'shoreroad','b')}  // the sundog: changed off screen, while you wait at the car
 await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1)await trigger('night');
 if(p===3){await horror(HORRORS.suns);await play(TEXT.sundog1);checkpoint()}
 return true}
// calling it a night before the last waltz: the waltz comes to you, and the lost time with it
async function sleepNight(){const F=G.flags;
 if(!F.late){const r=await askNotYet(TEXT.sleepQ+' '+TEXT.sleepClose,TEXT.turnOpts);if(r!==0)return;await said(TEXT.sleepWaltz);await loseTheNight();return}
 await turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',43,15,'left',1)}
async function waitSundog(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce){await play(TEXT.phoneCar);await bigHatCall()}
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'town',43,15,'left')}
async function restCar(){await fade(1);await play(TEXT.rest);await rest(.3);checkpoint();await fade(0)}

// ================= HALLEY POINT =================
async function townArrive(){}
async function openBox(){await lanternBox('dock',['firstaid','roadflare','bandage'],TEXT.boxLine);rebuild()}
// the bonfire: burn the side; on night 1 the band starts the last waltz while you're there
function bonfireSpot(lit){const F=G.flags,P=ph();return{name:TEXT.bonfireSpot,look:async()=>{await said(lit?TEXT.bonfireLit:P===1||P===2?TEXT.bonfireAsh:TEXT.bonfire);if(P===1&&!F.late)await loseTheNight()},
 opts:()=>lit&&holderOf('side')?[{label:TEXT.burnOpt,run:async()=>{await burnSide();if(ph()===1&&!G.flags.late)await loseTheNight()}}]:[]}}
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';await play(TEXT.burnDo);checkpoint()}

// ================= THE BAIT SHOP =================
// day 2: Dot phones in, if she came home from LANTERN 04 (she knows the song: Identify is free)
async function baitArrive(){const F=G.flags;if(ph()===2&&!F.dotTip&&hasMark('s2-lantern-04.dot-home')){F.dotTip=1;await play(TEXT.dotPhone);checkpoint()}}
// the counter: the side in the cash drawer (Search), Bev's receipts (Bureaucracy, the bev clue), and Big Hat's call on
// the phone on day 2 once there's enough to go on
function counterSpot(){const F=G.flags;return{name:TEXT.counterSpot,look:()=>said(ph()===2&&!F.deduce&&gateClues()>=3?TEXT.phoneRing:TEXT.bCounter),opts:()=>{const o=[];
 if(ph()===2&&!F.deduce&&gateClues()>=3)o.push({label:'Answer the phone',run:bigHatCall});
 if(!F.side)o.push({use:'sweep',label:'Look in the cash drawer',ok:async()=>{F.side='taken';await play(TEXT.sideSweep);await said(TEXT.sideGot);await pickup('side');checkpoint()},fail:()=>said(TEXT.sideFail)});
 if(!has('bev')&&ph()!==1)o.push({use:'paper',label:TEXT.bevOpts.paper,ok:()=>bevClue(TEXT.bevPaper),fail:()=>play(TEXT.bev.no)});
 return o}}}
async function bevClue(lines){await play(lines);clue('bev',TEXT.cBev);checkpoint()}
async function talkBev(){const F=G.flags,T=TEXT.bev;
 if(!F.bevMet){F.bevMet=1;await play(T.meet);await horror(HORRORS.bev);checkpoint()}
 else await play(has('bev')?T.told:T.day);
 if(has('bev'))return;
 await hotspot({name:'BEV',opts:[{use:'read',label:TEXT.bevOpts.read,ok:()=>bevClue(TEXT.bevRead),fail:()=>play(T.no)},
  {use:'paper',label:TEXT.bevOpts.paper,ok:()=>bevClue(TEXT.bevPaper),fail:()=>play(T.no)}]},'bev')}
async function talkKenzie(){const F=G.flags,T=TEXT.kenzie;
 if(has('kenzie'))return play(T.told);
 await play(ph()===1?T.night:T.day);
 const m=()=>(intelOn('custom')?10:0);
 await hotspot({name:'KENZIE',opts:[{use:'read',label:TEXT.kenzieOpts.read,mod:m,ok:kenzieClue,fail:()=>play(T.no)},
  {use:'talk',label:TEXT.kenzieOpts.talk,mod:m,ok:kenzieClue,fail:()=>play(T.no)}]},'kenzie')}
async function kenzieClue(){await play(TEXT.kenzieClue);clue('kenzie',TEXT.cKenzie);checkpoint()}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the bait shop's phone on day 2. Right needs `queens` or `register`, and `bev`; the half answer needs
// `halo`. A wrong answer covers the Queens wall (and its clue, if it isn't found), never progress.
async function bigHatCall(){const F=G.flags;if(F.deduce)return;
 await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('queens')||has('register'))&&has('bev');
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('halo')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0){F.deduce='wrong';F.wallShut=1;await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE SUPPER CLUB =================
function queensSpot(){const F=G.flags;return{name:TEXT.queensSpot,look:()=>said(F.wallShut?TEXT.queensShut:TEXT.queensLook),opts:()=>F.wallShut||has('queens')?[]:[
 {use:'sweep',label:'Look at the photos',ok:()=>findQueens(TEXT.queensSweep),fail:()=>said(TEXT.queensFail)},
 {use:'records',label:'Read the plates',ok:()=>findQueens(TEXT.queensRec),fail:()=>said(TEXT.queensFail)}]}}
async function findQueens(lines){await play(lines);if(hasMark('s2-lantern-04.dot-cast'))await said(TEXT.queensDot);clue('queens',TEXT.cQueens);await horror(HORRORS.queens);checkpoint()}
function barSpot(){return{name:'BAR',look:TEXT.sBar,opts:()=>holderOf('program')?[]:[{label:TEXT.progOpt,run:async()=>{await said(TEXT.progGot);await pickup('program');checkpoint()}}]}}

// ================= THE CHURCH =================
// The register's case: the pastor opens it (the Faith moment), a kept key from an earlier case opens it (the register
// starts found), or Craft picks it (seen). Open, it reads (the register clue), and its first page reads (pell).
function regSpot(){const F=G.flags;return{name:TEXT.regSpot,look:()=>said(F.caseOpen?TEXT.regOpenLook:TEXT.regLocked),opts:()=>{const o=[];
 if(!F.caseOpen)o.push({use:'fix',label:TEXT.pickOpt,ok:async()=>{F.caseOpen='picked';await play(TEXT.pickDo);checkpoint();await overstepHere('seen')},fail:()=>said(TEXT.pickFail)});
 else{if(!has('register'))o.push({use:'sweep',label:'Read the names',ok:()=>findRegister(TEXT.regSweep),fail:()=>said(TEXT.regFail)},{use:'records',label:'Read the register',ok:()=>findRegister(TEXT.regRec),fail:()=>said(TEXT.regFail)});
  else if(!has('pell'))o.push({use:'records',label:TEXT.pellOpt,ok:findPell,fail:()=>said(TEXT.pellFail)})}
 return o}}}
// a kept key from an earlier case: said once, the first time in
async function churchArrive(){const F=G.flags;if(F.caseOpen==='kept'&&!F.keptSaid){F.keptSaid=1;await said(TEXT.regKept,{c:markCaseName(markFrom(keptFrom()))});await regExtras();checkpoint()}}
async function findRegister(lines){await play(lines);await regExtras();clue('register',TEXT.cRegister);checkpoint()}
// what the season left in the register: each worst case's cast person, years before they were born
async function regExtras(){const F=G.flags;if(F.regX)return;F.regX=1;
 for(const id of closedRegular())if(endOf(id)==='worst'){const[who,y]=CAST[id];await said(TEXT.regCast,{who,y,c:markCaseName(id)})}}
async function findPell(){await regExtras();await play(TEXT.pellRead);if(s1End()==='worst')await said(TEXT.pellTall);clue('pell',TEXT.cPell);checkpoint()}
async function talkPastor(){const F=G.flags,T=TEXT.pastor;
 if(ph()===3)return play(T.sundog);
 if(F.faith)return play(T.told);
 await play(T.day);
 const m=()=>(has('queens')||has('bev')?10:0)-(noticed()?10:0);
 await hotspot({name:'PASTOR SANDVIK',opts:[{use:'read',label:TEXT.pastorOpts.read,mod:m,ok:pastorOpens,fail:()=>play(T.no)},
  {use:'talk',label:TEXT.pastorOpts.talk,mod:()=>m()-10,ok:pastorOpens,fail:()=>play(T.no)}]},'pastor')}
// the Faith moment: he opens the register's case himself and says it out loud for the first time
async function pastorOpens(){const F=G.flags;F.faith=1;if(!F.caseOpen)F.caseOpen='pastor';await play(TEXT.faith);
 for(const c of holdersOf('Faith'))await motivate(c);
 if(!has('register')){await regExtras();clue('register',TEXT.cRegister)}checkpoint()}

// ================= THE ICE HOUSE =================
// after hours (night 1) going in is unseen: a Luck roll, once
async function iceArrive(){const F=G.flags;if(ph()===1&&!F.iceNight){F.iceNight=1;await overstepHere(null)}}
function iceSpot(B){return{name:TEXT.iceSpot,look:()=>said(B?(G.flags.lake?TEXT.backOpen:TEXT.backWait):TEXT.backShut),opts:()=>has('ice')?[]:[
 {use:'sweep',label:'Look at the sand',ok:()=>findIce(TEXT.iceSweep),fail:()=>said(TEXT.iceFail)},
 {use:'sample',label:'Sample the ice',ok:()=>findIce(TEXT.iceSample),fail:()=>said(TEXT.iceFail)}]}}
function blocksSpot(){return{name:'ICE',look:TEXT.iBlocks,opts:()=>has('ice')?[]:[{use:'sample',label:'Sample the ice',ok:()=>findIce(TEXT.iceSample),fail:()=>said(TEXT.iceFail)}]}}
async function findIce(lines){await play(lines);clue('ice',TEXT.cIce);checkpoint()}
function boatSpot(){const F=G.flags;return{name:TEXT.boatSpot,look:TEXT.iBoat,opts:()=>F.flare?[]:[{label:TEXT.boatOpt,run:async()=>{F.flare=1;
 if(ph()===0||ph()===2)await play(TEXT.boatWendell);else await said(TEXT.boatAlone);await pickup('flarepistol');checkpoint()}}]}}

// ================= THE SHORE ROAD AND THE POINT =================
// the kids' path: free with Jory's tip; otherwise Search, Survival or Athletics
function pathSpot(){const F=G.flags;return{name:TEXT.pathSpot,look:TEXT.path,opts:()=>{if(ph()!==3||StudioShift.broken(shiftS(),'shore'))return[];
 const ok=async()=>{breakLoop('shore');await said(TEXT.pathDone);await fade(1);goMap('shoreroad',26,10,'right');checkpoint();await fade(0)},no=()=>said(TEXT.pathFail);
 if(F.jory)return[{label:TEXT.pathJory,run:ok}];
 return[{use:'sweep',label:TEXT.pathOpts.sweep,ok,fail:no},{use:'track',label:TEXT.pathOpts.track,ok,fail:no},{use:'climb',label:TEXT.pathOpts.climb,ok,fail:no}]}}}
async function tatFight(){const F=G.flags;if(F.tat)return;
 await cut('tat',()=>play(TEXT.tatQ));
 const r=await battle(['tatter','tatter2'],{story:true,intro:TEXT.tatIntro});if(r==='lose')return gameOver();
 F.tat=1;await play(TEXT.tatWin);checkpoint()}
// Kenzie on the Point: the Family moment starts here. Two failures and she stops listening (never a dead end).
async function talkKenziePoint(){const F=G.flags;
 if(F.kenzie==='hid')return play(TEXT.kHid);
 await play(TEXT.kPoint);
 if((F.kTries|0)>=1){const r=await askNotYet(TEXT.kQ,TEXT.turnOpts);if(r!==0)return}
 const no=async()=>{F.kTries=(F.kTries|0)+1;if(F.kTries>=2){F.kenzie='hid';await play(TEXT.kFail2)}else await play(TEXT.kFail1);checkpoint()};
 await hotspot({name:'KENZIE',opts:[{use:'read',label:TEXT.kOpts.read,mod:kMod,ok:kenzieComes,fail:no},{use:'talk',label:TEXT.kOpts.talk,mod:kMod,ok:kenzieComes,fail:no}]},'kpoint',{scene:true})}
async function kenzieComes(){const F=G.flags;F.kenzie='with';await play(TEXT.kOk);rebuild();checkpoint();await overstepHere('seen')}

// ================= THE CUSTOM (the end of the town dock, at the sundog) =================
// Never a dead end: let it stand (Kenzie walks), an agent walks instead, or say the founder's real name (needs pell;
// History, +10 with the pastor's word or the town intel). Whichever, the ice house's back door opens.
async function dockScene(){const F=G.flags;if(F.lake)return;
 const kw=F.kenzie==='with';
 if(!kw){const r=await askNotYet(TEXT.dockNoK,TEXT.turnOpts);if(r!==0){StudioMove.place(G,G.x,7,'down');return}}
 await cut('dock',()=>play(TEXT.dock1));if(kw)await said(TEXT.dockK);
 let nameTried=false;
 for(;;){const O=TEXT.dockOpts,opts=[O.stand,O.walk];if(has('pell')&&!nameTried)opts.push(O.name);
  const r=await ask('',TEXT.dockAsk,opts,{sel:0});
  if(r===0){const q=await askNotYet(TEXT.standQ,TEXT.turnOpts);if(q!==0)continue;await letStand(kw);break}
  if(r===1){if(await agentWalks())break;continue}
  if(r===2){nameTried=true;await said(TEXT.nameQ);const L=bestOf('History'),o=SR.pct(chanceOf(L,'History',nameMod()));
   await say('',(L!==lead()?L.name+': ':'')+resultLine('THE NAME · HISTORY',o),{auto:1300});
   if(o.ok){F.lake='broken';setMark('s2-lantern-05.lake-broken');await play(TEXT.nameOk);break}
   tried(L,'History');await play(TEXT.nameFail);continue}}
 rebuild();checkpoint();await said(TEXT.doorBang)}
const bestOf=sk=>live().reduce((b,m)=>chanceOf(m,sk)>chanceOf(b,sk)?m:b,lead());
async function letStand(kw){const F=G.flags;F.lake='custom';F.kenzie='walked';setMark('s2-lantern-05.lake-custom');
 await play(kw?TEXT.dockStand:TEXT.dockStandHid);await horror(HORRORS.stand)}
// an agent goes out on the water for the evening: lost time, a Severe unnatural horror for that agent; they come back
// before the second sun sets (the case file says what it means for them)
async function agentWalks(){const F=G.flags,L=live();
 const i=await choose(L.map(m=>({label:m.name})),{cancel:true,title:TEXT.walkWho});if(i<0)return false;const m=L[i];
 const q=await askNotYet(forM(TEXT.walkQ,m),TEXT.turnOpts);if(q!==0)return false;
 F.lake='walked';F.walker=m.a.id;setMark('s2-lantern-05.lake-walked');
 await playM(TEXT.walkGo,m);
 await lostTime(async()=>{},null);
 await playM(TEXT.walkBack,m);
 await horror({id:'walk',tier:'severe',kind:'unnatural',label:TEXT.walkH},{who:[m]});
 if(F.kenzie==='with')await play([TEXT.walkKenzie]);
 return true}

// ================= THE GREY SHORE =================
// the half-sunk lamp: turn its hood (Science) or fire the flare pistol (Firearms) at the small sun: the second weakening
function lampSpot(){const F=G.flags;return{name:TEXT.lampSpot,look:()=>said(F.sun?TEXT.cLampOut:TEXT.cLamp),opts:()=>F.sun||F.boss?[]:[
 {use:'sample',label:TEXT.lampOpts.turn,mod:sunMod,ok:()=>breakSun('hood',TEXT.lampTurn),fail:()=>said(TEXT.lampFail)},
 {item:'flarepistol',label:TEXT.lampOpts.fire,run:async m=>{const o=SR.pct(chanceOf(m,'Firearms',sunMod()));await say('',resultLine('FLARE PISTOL · FIREARMS',o),{auto:1300});
  if(o.ok)await breakSun('flare',TEXT.lampFire);else{tried(m,'Firearms');await said(TEXT.fireFail);pickupQuiet('flarepistol')}}}]}}
// a missed shot on the map keeps the pistol (it has two shells)
function pickupQuiet(k){const m=lead();if(m&&gearOf(m).it.length<8)gearOf(m).it.push(newItem(k));else G.fs.pack.push(newItem(k))}
async function breakSun(how,lines){const F=G.flags;if(F.sun)return;F.sun=how;await play(lines);rebuild();checkpoint()}
async function lampFree(){await breakSun('hood',TEXT.lampTurn)}  // a ghost past its walker turns the hood with no roll

// ================= THE BOSS: CASSILDA =================
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===11)StudioMove.place(G,G.x,12,'down')}
// Cassilda (Bosses; Combat numbers, the case boss row; tuned Dec 3, 2026 with tools/boss-sim.js). 60 HP; the false sun
// broken before the fight −10 (and no heal); the season's endings move her (−4 per clean, +4 per worst, −8 to +4);
// Kenzie's call at half HP costs her 12 and stops the song a round; the flare pistol in the fight breaks the false sun
// for 10. Every cut together never passes 40% (Combat numbers). Moves: a reach (2), the shawl (Bleeding, 2), the song
// (2: all roll SAN 0/1 and the lowest-SAN agent loses a turn), "my Camilla" (1: Kenzie if she's there, which wastes it;
// else one agent, an account first at −20, SAN roll or Shaken), the false sun (1: heals 6 while it burns). Phase 2 at
// half: +5% to hit, one more song and one more sun. Identify is free with the right deduction or Dot's call.
const BOSS_HP={base:60,sun:10,kenzie:12,heal:6};
const cap=()=>Math.floor(BOSS_HP.base*.4);
const cutLeft=()=>Math.max(0,cap()-(Bt&&Bt.cut|0));
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(kenzieWith())await said(TEXT.bossKenzie);if(F.sun)await said(TEXT.bossSun)});
 checkpoint();
 const E=EN.sundogqueen,sun0=!!F.sun,kz=kenzieWith();
 E.moves=[['hit',2],['bleed',2],['song',2],['camilla',1],['sun',1]];
 E.acts={
  song:async e=>{await bsay(TEXT.song,1100);await horror({spec:['0','1'],label:TEXT.songLabel,kind:'unnatural'});
   const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out);if(!ts.length)return;const t=ts.reduce((a,b)=>b.san<a.san?b:a);t.skip=1;await bsay(fillT(TEXT.songStep,{t:t.name,'t@':t}),1200)},
  camilla:async e=>{if(kz){await bsay(TEXT.camillaK,1300);return}await bsay(TEXT.camilla,1000);
   const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out);if(!ts.length)return;const acc=ts.filter(m=>m.a.account),pool=acc.length?acc:ts,t=pool[rnd(pool.length)];
   const x=SR.pct(Math.max(1,t.san-(t.a.account?20:0)));if(x.ok){await bsay(fillT(TEXT.camillaOk,{t:t.name,'t@':t}),1000);return}
   await bsay(fillT(TEXT.camillaFail,{t:t.name,'t@':t}),1200);await addStatus(t,'shaken',{noShrug:true})},
  sun:async e=>{if(G.flags.sun||e.hp>=e.mhp){const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg);return}
   const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;floatOn(e,'+'+h,PC.green);await bsay(fill(TEXT.sunHeal,{h}),1300)}};
 E.phase2={at:.5,hit:5,moves:{song:1},line:TEXT.bossPhase,on:async e=>{if(!kz||F.called)return;F.called=1;
  for(const l of TEXT.kenzieCall)await bsay(Array.isArray(l)?l[0]+': '+l[1]:l,1500);
  const h=Math.min(BOSS_HP.kenzie,cutLeft());Bt.cut=(Bt.cut|0)+h;if(h){await bsay(fill(TEXT.kenzieHit,{h}),1200);await hurtFoe(e,h,null)}
  if(!e.dead){e.stun=Math.max(e.stun,1)}}};
 // with Kenzie there, one big blow in the first phase stops at half, so her call always comes (battle.js only starts
 // phase 2 on a hit that leaves the boss standing)
 E.onHurt=kz?(e,d)=>Bt.phase===1&&!F.called?Math.min(d,Math.max(0,e.hp-Math.floor(e.mhp*.5))):d:null;
 const step=endStep(),start=Math.min(cap(),(sun0?BOSS_HP.sun:0)-step),hp=BOSS_HP.base-Math.max(start,-cap());
 const r=await battle(['sundogqueen'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  Bt.cut=Math.max(0,start);
  if(step<0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(F.deduce==='right'||F.dotTip){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:sundogqueen'))G.fs.ident.push('en:sundogqueen');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;rebuild();await ending();
}
window.l05Boss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ---- the people ----
const say2=k=>async()=>{const T=TEXT[k];await play(isNight()&&T.night?T.night:ph()===2&&T.day2?T.day2:ph()===3&&T.sundog?T.sundog:T.day)};
async function talkMarjorie(){const F=G.flags,T=TEXT.marjorie,p=ph();
 if(p===3)return play(TEXT.sundog1[0]);
 if(noticed()&&!F.marjN){F.marjN=1;return play(T.noticed)}
 await play(p===1?T.night:p===2?T.day2:T.day);
 if(p!==1&&!holderOf('program')){await said(TEXT.marjProg);await pickup('program')}
 if(intelOn('town')&&!F.marjI){F.marjI=1;await play(T.intel)}
 checkpoint()}
async function talkPriya(){const F=G.flags,T=TEXT.priya;
 if(ph()===3)return play(T.sundog);
 if(has('halo'))return play(T.told);
 await play(T.day);
 const got=async()=>{await play(TEXT.halo);clue('halo',TEXT.cHalo);checkpoint()};
 if(intelOn('sky'))return hotspot({name:'PRIYA',opts:[{label:TEXT.priyaOpts.free,run:got}]},'priya');
 await hotspot({name:'PRIYA',opts:[{use:'sample',label:TEXT.priyaOpts.sample,ok:got,fail:()=>play(TEXT.haloFail)},{use:'crack',label:TEXT.priyaOpts.crack,ok:got,fail:()=>play(TEXT.haloFail)}]},'priya')}
async function talkJory(){const F=G.flags,T=TEXT.jory;
 if(ph()===3){if(F.jory)return play(T.told);F.jory=1;await play(T.sundog);checkpoint();return}
 await play(T.day)}
async function talkWendell(){const F=G.flags;if(F.wendell)return play(TEXT.wendell.told);F.wendell=1;await play(TEXT.wendell.day);checkpoint()}
async function talkDodie(){const T=TEXT.dodie;if(G.flags.wallShut)return play(T.shut);await play(isNight()?T.night:T.day)}
async function talkRask(){const T=TEXT.rask;if(stepAt('Local chief'))return play(T.chief);await play(isNight()?T.night:T.day)}
async function talkCassilda(){await bossAsk()}
const TALK={kenzie:talkKenzie,bev:talkBev,pastor:talkPastor,marjorie:talkMarjorie,priya:talkPriya,jory:talkJory,joryShop:()=>play(TEXT.jory.day),
 wendell:talkWendell,wendellLate:()=>play(TEXT.wendellAfter),dodie:talkDodie,rask:talkRask,cassilda:talkCassilda,
 kenziePoint:talkKenziePoint,kenzieShore:()=>play(TEXT.kenzieShore),kenzieWith:()=>play(TEXT.kenzieShore),
 tourist:()=>said(TEXT.tourist),fisher:()=>said(TEXT.fisher),teen:()=>said(TEXT.teen),summer:()=>said(TEXT.summer),dancer:()=>said(TEXT.dancer),watcher:()=>said(TEXT.watcher)};

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents came as tourists. A climb plays its line, then the step's scene: Noticed (Marjorie cools,
// the pastor is harder to reach), Local chief (Deputy Rask), Big Hat's call (Agency call), and the clean-up crew at the
// next area change.
async function overstepHere(seen){if(!(await overstep(seen)))return;await stepScene()}
async function stepScene(){
 const F=G.flags,s=stepName();
 if(s==='Noticed'&&!F.noticed){F.noticed=1;await play(TEXT.noticed)}
 if(s==='Local chief'&&!F.chief){F.chief=1;await play(TEXT.chief)}
 if(s==='Agency call'&&!F.call){F.call=1;await play(TEXT.call)}
 if(s==='Federal agents')F.fedsDue=1;
 checkpoint()}
async function onArea(){if(G.flags.boss)return;await feds(TEXT,play)}

// ================= ENDING =================
// worst: the custom stood (Kenzie walked). clean: Kenzie safe with the team and her call in the fight. costly: Cassilda
// beaten with Kenzie not there to call her mother back. (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
function endingLabel(){const F=G.flags;return F.lake==='custom'?'worst':F.called&&F.kenzie==='with'?'clean':'costly'}
const walkerOf=id=>party.find(m=>m.a.id===id)||null;
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:label==='clean'?2:label==='costly'?1:0,overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,lake:F.lake||null,kenzie:F.kenzie||null,sun:F.sun||null,called:!!F.called,faith:!!F.faith,under:F.under||null,side:F.side||null,dot:!!F.dotTip},
  arc:{lake:F.lake||null,walker:F.lake==='walked'?F.walker||null:null},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);
 await play(label==='clean'?TEXT.endClean:label==='costly'?TEXT.endCostly:TEXT.endWorst);
 if(label==='clean')for(const c of holdersOf('Family'))await motivate(c);
 if(label==='worst')await trigger('death');
 // the agent who went out on the water: the case file says what follows
 const w=F.lake==='walked'&&walkerOf(F.walker);if(w)w.a.account=true;
 await fade(1);G.mode='scene';await fade(0);
 await play(TEXT.reveal);await horror(HORRORS.reveal);
 await play(TEXT.dawn[label]);
 if(F.lake==='broken')await said(TEXT.dawnBroken);
 if(w)await said(forM(TEXT.dawnWalked,w));
 G.rescued=label==='clean'?2:label==='costly'?1:0;
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays at the boat launch, the briefing's place. The clues the card counts, the two Tollivers, Big Hat's lines by
// ending and about the choices, the last page (every ending), the cover stories (2 with a skill, the weak Luck one, the
// easy one for a quiet case still Clean, Clean books'), and the line after Cassilda's page is bagged.
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['queens','register','bev','halo','ice','kenzie','sand','pell'],victims:2,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},a=F.arc||{},out=[];
  if(a.walker){const m=walkerOf(a.walker);if(m)out.push(['BIG HAT',forM(DB.walked,m)])}
  if(a.lake==='broken')out.push(DB.broken);if(c.faith)out.push(DB.faith);if(c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.under==='fought')out.push(DB.fought);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Fella you zip-tied on that dock woke up and asked his wife why his good shoes were wet. She didn\'t know either.']],
 end:[DB.home,DB.home2,TEXT.shake],
 stories:[{name:DB.drown,skill:'Persuade',verb:'sell it',pass:DB.drownPass,get mod(){return G.flags.under==='talked'?10:0}},
  {name:DB.weather,skill:'Science',verb:'explain it',pass:DB.weatherPass,get mod(){return has('halo')?10:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{side:[TEXT.filedSide]}
};

// ================= OPENING (Big Hat's briefing at a boat launch at dusk) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case (spec 025, step 5; spec 027, Briefing)
  const first=closedRegular()[0];if(first)await play([TEXT.briefMark],{c:markCaseName(first)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L05A.launch});
 const F=G.flags;F.ph=0;F.late=0;
 // what earlier cases left: a kept key opens the register's case (the register starts found, with its red thread)
 const k=keptFrom();if(k){F.caseOpen='kept';clueFromMark(k,'register',TEXT.cRegister)}
 G.mode='world';goMap('town',43,15,'left');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return F.late?N.late:N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return F.lake?N.shore:N.sundog};

// ================= ON THE CASE BOARD =================
// An agency case (spec 009, step 3): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines.
// Closing it never raises closed (case-board.js). portraits: the townsfolk's faces, the boss's among them
// (lantern-05-art.js). sprite/spriteSize: battle sprites (lantern-05-battle-art.js; the clean-up agent is SHB's).
// Marks (spec 025; spec 027): sets one by the custom's choice, and reads every Season 2 regular case's ending and hidden
// side, the two Place slots, the two Evidence slots and LANTERN 04's. It plays start to finish with none of them.
const READS=[].concat(...S2_REG.map(id=>ENDS.map(e=>`s2-${id}.end-${e}`).concat([`s2-${id}.side-hidden`])),
 ...PLACE.map(id=>`s2-${id}.door-open`),...KEPT.map(id=>`s2-${id}.kept`),['s2-lantern-04.dot-home','s2-lantern-04.dot-cast']);
registerCase({id:'lantern-05',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,
 get place(){return window.L05A&&L05A.launch},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[{id:'s2-lantern-05.lake-custom'},{id:'s2-lantern-05.lake-walked'},{id:'s2-lantern-05.lake-broken'}],reads:READS},
 shifts:SHIFTS,quiet:true,onArea,
 portraits:name=>window.L05A.portraits[name]||null,
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.L05B?L05B.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.L05B?L05B.size(k):[24,24],
 backdrop:(p,o)=>window.L05B?L05B.backdrop(p,Object.assign({},o,{sunOut:!!G.flags.sun})):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
