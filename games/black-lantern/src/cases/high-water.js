// Black Lantern · cases/high-water.js
// CASE: High Water (FILE 10), Port Gideon, Illinois, a river town under a bluff on the Illinois River in June, with the
// water running high (spec 031). Season 2, regular slot R4. An open case: the agents come with badges, as federal
// investigators reopening an accident.
// Part A (Dec 3, 2026): the card, every map (Lock and Dam 21 with its lock wall, the chamber and its stairs, the gates,
// the dam's walkway and the towboat tied up below; the control house; Main Street under the bluff with the Lock Tender,
// the bait shop, the post office, the towing office, the Varga house and the river levee; the Lock Tender inside; the
// Varga kitchen; the towboat's deck, pilothouse and galley; and, by day only, the grain terminal and its dock), the
// townsfolk on the map and in the dialog box, Big Hat's own briefing place, and stand-in scripts so every map walks.
// Part B (Dec 3, 2026): the story, written from the secret case file (games/black-lantern/story/cases/high-water.md):
// the briefing, every scene, the clues and the deduction, the two story fights, the lock's danger zone on the last night,
// the finale area (the chamber floor) and its boss, the case's items, overstepping, the debrief, and the marks it sets
// and reads. The lock chamber has two versions, full and drained: the lock's map keeps which one it shows in the shift
// store (spec 026's map states) so a save keeps it and the never-stranded check walks both, but it is the lock working,
// not a reality shift. Full by day, drained at night, set on each turn of the day.
// Art is cases/high-water-art.js (window.HWA) and its battle art cases/high-water-battle-art.js (window.HWB), loaded right
// after this file. Needs engine.js, field.js, shifts.js and creep.js first.
// The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. The lock, the control house, Main Street, the Lock Tender. The car waits for the midnight drain.',
  night1:'Night 1. The lock drains at midnight. Watch it from the wall, then see where they go. The car takes you to the motel.',
  day2:'Day 2. {n} of 3 clues. The old accident: the towing office, the towboat, the grain terminal, the Vargas.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the car waits for the crest.',
  night2:'Night 2. The crest. Get to Joe on the wall, then go down into the chamber.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · AFTERNOON','NIGHT 1 · THE DRAIN','DAY 2','NIGHT 2 · THE CREST'],
 // ---- the briefing: a picnic shelter at an empty boat ramp ----
 open1:'TUESDAY · 11:52 PM · RIVER STAGE 21.4 FT',
 open2:'A text from an unlisted number: "BOAT RAMP. MILE 151. BRING QUARTERS."',
 brief:['A picnic shelter at an empty boat ramp. One sodium light. A bait machine hums to itself. Past the ramp the river is black and moving fast.',
  ['BIG HAT','Agent {code}. Sit. Table\'s wet. Everything\'s wet.'],
  ['BIG HAT','Port Gideon, Illinois. A lock, a bar, a grain elevator, and two thousand people who\'d rather you didn\'t.'],
  ['BIG HAT','Year ago a deckhand drowned in that lock. Danny Varga. Twenty-four. Report says he was drunk.'],
  ['BIG HAT','Since May, when the lock drains at midnight, men walk up outta the chamber. Wet. Work clothes.'],
  ['BIG HAT','They walk into town and stand outside people\'s houses till mornin\'. Nobody\'s callin\' the police, \'cause what do you tell \'em.'],
  ['BIG HAT','And Danny\'s big brother sits on the lock wall every night with a deer rifle.']],
 briefMark:{kept:['BIG HAT','You still got what you kept from {c}? Bring it. Don\'t ask me why. I quit askin\' why.'],
  sunClean:['BIG HAT','Last time somethin\' was waitin\' on a crowd to finish, in {c}, you cut it short. Word gets around, down there.'],
  sunWorst:['BIG HAT','{c} went bad. Somethin\'s been feedin\' on it since. Mind your step on wet concrete.']},
 intel:[
  {id:'lock',label:'The lock',answer:['Lock and Dam 21. Built in \'38. Drains about every hour when the barges are runnin\', and they\'re always runnin\'.','Watch the walls, not the water. Look close.'],
   note:'Lock and Dam 21, built 1938. Watch the walls. (+10% Search this case.)'},
  {id:'accident',label:'The accident',answer:['Towin\' company wrote the report. Five men signed it. Company\'s insurance paid nothin\', \'cause a drunk deckhand\'s his own fault.','You like paper. Go read it.'],
   note:'The report on Danny Varga\'s death has five signatures. (+10% Bureaucracy this case.)'},
  {id:'joe',label:'Joe Varga',answer:['Joe. Welder at the grain terminal. Lives with his mama. Hasn\'t slept in a bed since May.','He ain\'t a bad man. He\'s a sad one with a rifle. Talk to him like it.'],
   note:'Joe Varga, Danny\'s brother. A sad man with a rifle. (+10% Empathy and Persuade with Joe and his mother.)'},
  {id:'hennessey',label:'The lockmaster',answer:['Pat Hennessey. Thirty years on that lock. Won\'t close it for anything, not even this.','He owes me one from the \'93 flood. He\'ll call off the local chief for you. Once.'],
   note:'Pat Hennessey, the lockmaster, owes Big Hat. He\'ll cover for one mistake.'}],
 brief2:[['BIG HAT','You\'re federal. Act like it. Badges out, and say "reopenin\' the file" like it bores you.'],
  ['BIG HAT','Find out what\'s comin\' up outta that lock, and get to Joe Varga before he does somethin\' nobody can take back.'],
  ['BIG HAT','River crests tomorrow night. Be smart, be careful, don\'t get burned.']],
 arrive:'HIGH WATER. Walk Port Gideon with A. The rental car on Main Street moves the day along. START for your notebook.',
 // ---- doors, the car and the days ----
 car:'Your rental car. River mud up to the hubcaps already.',
 carOpt:{wait1:'Wait for the lock to drain',sleep:'Call it a night',wait2:'Wait for the crest'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for dark and the lock\'s drain?',wait1Close:'The bait shop and the post office close for the night.',
 wait1:['The sun goes down behind the bluff. The floodlights come on along the lock, one after another, a little more yellow than lights ought to be.','At midnight the gates swing and the chamber starts to drain.'],
 sleepQ:'Call it a night?',sleepClose:'The lock fills again by morning.',
 sleep:['You sleep at the Riverview Motor Inn with the dam roaring through the wall. The ice machine sounds like somebody breathing.','Morning comes up grey. The gauge on the levee says the river came up another four inches.'],
 wait2Q:'Wait for the crest?',wait2Close:'The towing office and the grain terminal close, and won\'t open again by day.',
 wait2:['The grain trucks stop. The bar fills up early and quiet.','The river comes up over the bottom step of the levee. At midnight the floodlights buzz on, and the lock starts to drain.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Port Gideon\'s got more to say.',
 grainNight:'The road to the grain terminal. The gate\'s chained till morning.',
 grainShut:'The road to the grain terminal. The gate\'s chained. It won\'t open again.',
 upriver:'The road runs on up the bluff, out of town. Not yet.',
 damEnd:'The walkway ends at a locked gate to the far shore\'s gatehouse.',
 // ---- Main Street ----
 varga:'The Varga house. White siding gone grey, a porch light on in daylight.',
 post:'PORT GIDEON POST OFFICE. A flag that needs replacing.',
 postNight:'The post office. Dark.',
 towing:'GIDEON TOWING · OFFICE. A bell on the door and blinds half down.',
 towing1:'GIDEON TOWING · OFFICE. A card in the door: CLOSED FOR SAFETY MEETING · BACK TOMORROW 8 AM. The blinds move.',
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
 gauge:'A flood gauge on a post. The water\'s past the mark somebody painted last spring.',
 river:'The river. Brown, fast and full of trees.',
 tow:'A tow pushing barges upriver, slow as a glacier.',
 towNight:'A tow, its searchlight swinging along the bank.',
 steps:'Concrete steps over the levee.',
 lamp:'A street light. Mayflies by the thousand.',
 bench:'A bench facing the river. Somebody carved initials in it.',
 hydrant:'A fire hydrant, painted like a soldier.',
 // night 1 on Main Street: the crew at the doors
 n1main:['Main Street. Every porch light\'s on. Nobody\'s out.','Men in work clothes stand at the doors along the street, facing them, close enough to knock. They don\'t knock. Water runs off them onto the sidewalk.'],
 crewLook:'A man in work clothes from a long time ago, wet to the skin, facing the door. River water runs out of his sleeves. He doesn\'t turn.',
 crewDoorLook:'A man in a canvas coat and hobnail boots stands at the towing office door, wet through, facing it. A brass tag hangs on his coat by a wire.',
 crewOpt:'Read the brass tag',
 crewTake:['You lean in to read the tag. LOCK & DAM 21 · W.P.A. · 1938 · No. 7.','His head turns. Slow. Like it\'s been a long time since anybody made him look.','Another one steps out of the fog by the hydrant. Their mouths open, and river comes out.'],
 crewIntro:'The crew turns on you!',
 crewDone:['They go down on the sidewalk like wet laundry. When you look again, there\'s only a puddle and a smell like the bottom of a bait bucket.','The brass tag\'s lying in the puddle. It\'s cold enough to hurt.'],
 dannyLook:'A young man in an orange life vest stands at the door of the Lock Tender, dripping, his hands open at his sides. He\'s watching the bar through the steamed glass.',
 dannyLook2:'Danny Varga. He\'s watching the captain drink.',
 leveeCrew:'A man in a 1938 flat cap stands at the top of the levee steps, facing the towboat tied up below the lock.',
 prints:'Wet footprints on the sidewalk, bootprints and one pair of sneakers, coming up from the lock road.',
 printOpts:{examine:'Read the prints',sweep:'Follow them door to door',track:'Track them'},
 printDo:['You count trails. Five sets split off the road, each to its own door.','The towing office. The Lock Tender, where the captain drinks. Down the levee to the towboat, where his deckhand sleeps. And two up the bluff road, toward the grain foreman\'s trailer and the lockmaster\'s house.','Where each set stops, there\'s a puddle on the step, and on every doorknob, a wet handprint that never touched it.'],
 printFail:'Puddles. More puddles. You lose them in the street light\'s glare.',
 cDoors:'The drowned men walk to the doors of the five men who signed Danny Varga\'s report, and stand there till the lock fills.',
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
 boat:'The towboat, tied up below the lock. A gangway down to its deck. MISS LORRAINE on the house in tired paint.',
 ladder:'A ladder down the wall, rungs slick with river.',
 // night 1 at the lock: the drain
 n1:['The floodlights buzz. Down below, the chamber drains, the water going down the walls like a bath going out, slow, then fast.','When it\'s gone there\'s mud forty feet down, and puddles, and a smell like a basement in August.','Then something comes up the stairs.'],
 n1b:['Men. Seven of them, then one more. Canvas coats, flat caps, hobnail boots that ring on the steel. Wet to the skin. Water runs out of their sleeves and their mouths.','The last one\'s young, in an orange life vest and sneakers. He looks up at the man on the wall as he passes.','They walk off down the lock road toward town without a word, single file, the way men walk to a shift.'],
 n1H:'Drowned men walking up out of the lock',
 cDrowned:'At midnight, when the lock drains, eight drowned men walk up the chamber stairs: seven in 1938 work clothes, and Danny Varga in his life vest.',
 joeN1:[['JOE','That\'s my brother. The last one.'],['JOE','Every night since the water came up. He looks at me. Every night.'],['JOE','Go on. Follow \'em. That\'s what everybody does the first night.']],
 cameo:['At the far end of the dam walkway, past the last floodlight, somebody stands in the fog. Yellow rags, like a slicker left out in the weather. Their face is too smooth.','The tow\'s searchlight comes round. When it\'s gone past, so are they.'],
 cameoTall:['At the far end of the dam walkway, past the last floodlight, a tall man in an old coat stands with a ledger under his arm, his eyes shut, facing the lock.','The tow\'s searchlight comes round. When it\'s gone past, so is he.'],
 cameoH:'Someone at the end of the walkway',
 // the hidden hotspot (Mushrooms): under the cleat
 lineLook:['Under the cleat with the yellow rag, under the brown water: a hand in a work glove.','It\'s holding a line made fast to the cleat. Holding it like a man holds a line he was sent down to clear.','It doesn\'t let go. You watch a long time. It doesn\'t let go.'],
 lineH:'A hand under the water, holding a line',
 cLine:'Under the cleat, a drowned hand still holding a fouled line. Danny went down the ladder to clear a line. He was working, not drunk.',
 // night 2 at the lock: the crest, Joe and the danger zone
 n2:['The crest. Fog lies on the river so thick the floodlights stand in it like lit jars.','The MISS LORRAINE is tied up below the lock, one light on in her pilothouse. Somebody\'s asleep up there with the radio on.','The chamber\'s drained. The drowned stand on the walls tonight, keeping watch, and from forty feet down a voice calls names off a list.'],
 n2joe:'On the land wall, Joe Varga has his deer rifle laid across a bollard, aimed down the river at the pilothouse light.',
 n2wrong:'Every man on the walls turns your way at once. They\'ve been waiting for a head count.',
 n2ok:'You watch them a while. They walk the walls like men on a fire watch, slow, turning at the ends. There are gaps.',
 n2fail:'You try to read their rounds. Fog. Floodlight. You can\'t tell where they\'ll be.',
 n2path:'Up the grass bank, under the control house, there\'s a way to the land wall out of their light.',
 n2pathFail:'You look for a way round in the fog. Every way round is lit.',
 joeLook:'Joe Varga, the rifle across the bollard, his cheek on the stock. He hasn\'t blinked in a while.',
 joeOpts:{lean:'Talk him down',calm:'Calm him',quick:'Tell him what\'s down there',draw:'Draw on him',leave:'Leave him'},
 joeLean:['You tell him what happens after. The trial. His mama in the second row, in the cardigan. Brandt\'s lawyer saying "Varga" like it tastes bad.',['JOE','...'],'He lifts his cheek off the stock.'],
 joeCalm:['You crouch down next to him and don\'t look at the pilothouse. You ask him about Danny. Not the night. Danny.',['JOE','He could fix anything with an engine in it. Anything.'],['JOE','He was two years clean. Two years.'],'He takes his hands off the rifle to wipe his face, and doesn\'t put them back.'],
 joeQuick:['You tell him what\'s on the chamber floor. Who\'s calling names, and what for. Whose name\'s on the list, and whose isn\'t anymore.',['JOE','Danny\'s still on the clock.'],['JOE','He\'s still on the goddamn clock.'],'He puts the rifle down on the concrete. He doesn\'t look at it again.'],
 joeWith:[['JOE','I\'m comin\' down with you. Don\'t argue. He\'s my brother.']],
 joeFail:'He doesn\'t hear you. His finger\'s outside the trigger guard. For now.',
 joeDraw:['You draw and say his name the way they teach you to say it.','Up and down the levee, porch lights come on. Somebody on the bluff road is filming on a phone.','Joe lets go of the rifle. You cuff him to the bollard. He doesn\'t fight. He cries, which is worse.'],
 joeCuffed:'Joe Varga, cuffed to a bollard, looking at the chamber. He won\'t look at you.',
 joeReached:'Joe Varga, the rifle on the concrete. He\'s waiting on you.',
 joeDay2:'Joe\'s rifle is in the kitchen, in pieces. He\'s on the wall with nothing in his hands.',
 boxLine:'At the foot of the floodlight stand, chained to it, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'FLOODLIGHT',boxLook:'A floodlight on a stand, buzzing. Something chained to its foot.',boxOpen:'Open the box',
 bookLook:'A floodlight on a stand. Hung on it by a loop of string, a small book, swollen with water.',
 bookOpt:'Take the book',
 bookTake:['A time book. W.P.A. · LOCK & DAM 21 · E. CUTTER, WALKING BOSS. Seven names in pencil gone soft with water, ticked off night after night after night.','On the last page, in fresh wet pencil: VARGA, D.','And under that, RELIEF:, and five names. BRANDT. TOLLER. KASK. PRUITT. HENNESSEY.'],
 cTimebook:'Elam Cutter\'s time book: his seven drowned men, Danny Varga, and under RELIEF the five men who signed the report.',
 bookDone:'A floodlight on a stand, buzzing. A loop of string where something hung.',
 stairsN2:'The chamber stairs go down into the fog. Somebody\'s calling names down there.',
 downQ:'Go down the stairs to the chamber floor?',downOpts:['Go down','Not yet'],
 // ---- the control house ----
 console:'The control console. Levers for the gates, a row of gauges, a big red button under a cover.',
 monitors:'Camera screens: the chamber, the gates, the walkway.',
 radio:'A marine radio, turned down low. Tows calling their positions.',
 logbook:'The lock log. Every boat, every hour, in pencil.',
 logOpts:{sweep:'Go through last June',examine:'Look at the pencil close',ask:'Ask to see last June'},
 logDo:['JUNE 14. 11:44 MISS LORRAINE IN, 6 BARGES. 11:50 M/L: ALL CLEAR. 11:52 DRAIN.','Under 11:50, in a different pencil, pressed hard: "headcount 6 of 6."','Tilt it to the window and you can read what was rubbed out under it. Three words. "no headcount given."'],
 logFail:'Columns of times and boat names. Your eyes slide off them.',
 logSeen:['Ronnie Kask watches you turn the pages. He picks up the phone, and puts it down, and picks it up again.'],
 cLog:'The lock log for June 14: the all clear at 11:50, the drain at 11:52. Under "headcount 6 of 6", rubbed out, "no headcount given."',
 logNo:[['HENNESSEY','The log\'s a federal record. You want it, you write the Corps.']],
 coffee:'A coffee maker that\'s been on since the eighties.',
 chart:'A river chart on the wall, pins in it from St. Louis to Chicago.',
 windowFull:'Through the window: the chamber, full.',
 windowEmpty:'Through the window: the chamber, empty and lit like a stage.',
 locker:'A locker. Life vests, a hard hat, a coil of line.',
 // ---- the Lock Tender ----
 counter:'The bar. Dark wood, a hundred years of elbows.',
 restOpt:'Catfish and a long sit (time)',
 rest:['Dot brings catfish and hush puppies without asking. You don\'t mean to stay.','By the time the plate\'s clean the light through the steamed windows has gone a different color, and the river\'s come up an inch on the TV.'],
 backbar:'Bottles, a mirror, a jar of pickled eggs nobody touches.',
 tv:'The TV over the bar. River stages scrolling along the bottom.',
 tvNight:'The TV over the bar, on a station that\'s gone off the air.',
 pool8:'A pool table with a short cue and a long rip in the felt.',
 booth:'A booth. The vinyl\'s been patched with tape.',
 music:'A music box on the wall. Most of the songs are about rivers.',
 photos:'Photos on the wall: floods, ice jams, men with big fish. One old one, a crew in flat caps on a concrete pour.',
 photoOpts:{records:'Read the old photo',sweep:'Look at every photo'},
 photoDo:['The old photo\'s mounted on card. LOCK & DAM 21 · W.P.A. CREW · FEB. 1938. Twenty men on a concrete pour, and one in a better hat in front: E. CUTTER, WALKING BOSS.','Seven faces are circled in ink. Somebody wrote under them, long ago: COFFERDAM · MARCH 9 1938 · 4 NEVER FOUND.'],
 photoFail:'Fish. Floods. A man holding a catfish the size of a child. You don\'t find what you\'re looking for.',
 cCofferdam:'March 9, 1938: the lock\'s cofferdam broke and seven men of the W.P.A. crew drowned, among them the walking boss, Elam Cutter. Four were never found.',
 neon:'A neon sign in the window: COLD BEER.',
 darts:'A dart board. Somebody\'s face is taped over the bull.',
 // night 1: Dot, and the line
 dotLine:['Dot\'s pouring the captain\'s third. She isn\'t looking at the glass. She\'s looking at the door, where somebody\'s standing outside in the steam.',['DOT','The twin suns sink behind the lake.'],'She blinks. Tops off the glass. "Last call\'s at one. You want somethin\', hon?"'],
 // ---- the Varga kitchen ----
 photo:'A photo of a young man in a life vest, grinning on a barge. A bronze coin is taped to the corner of the frame. II YEARS.',
 vstove:'The stove. A pot of coffee kept warm all day.',
 vsink:'The sink. Two cups, rinsed and turned over.',
 vfridge:'The fridge. A church bulletin and a fish-fry flyer under magnets.',
 vtable:'The kitchen table. A stack of mail, unopened.',
 mailOpt:'Go through the mail',
 mailDo:['Bills. Sympathy cards. A seed catalog. An envelope from the county coroner, postmarked last July, never opened.','"Toxicology: blood alcohol 0.00. No drugs detected."'],
 mailFail:'Bills and seed catalogs. You put it back how it was.',
 cSober:'Danny Varga was two years sober. The coroner\'s letter, never opened: blood alcohol 0.00. The report lied.',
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
 burnOpt:'Burn the page',burnQ:'Put the page in the stove? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['The page curls yellow, then brown, then nothing. For a second the pencil line burns brighter than the paper.','Up in the control house, the radio squawks once, like somebody keyed it and thought better of it.'],
 gtable:'The galley table. A deck of cards and a cribbage board.',
 crew:'A crew list taped to the wall. VARGA, D. has a line through it in marker.',
 gtv:'A little TV bolted to the wall.',
 footlocker:'A footlocker under the bunk rail, VARGA stenciled on the lid. A padlock on it. Nobody ever sent it home.',
 lockOpts:{force:'Pry it open',fix:'Pick the lock',kept:'Try what you kept',cut:'Cut the padlock'},
 lockKept:'You\'ve had it in your pocket since {c}. You don\'t know why you try it on the padlock. It opens like it was made for it.',
 lockOpen:['Inside: work gloves, a Bible from a treatment center, two packs of gum, and a spiral notebook. Danny kept a deck log.','JUNE 14. "Stern line fouled on the wall timber again. Cap says go down and clear it. Cap\'s been at the bottle since Peoria. Gonna be a long night."','That\'s the last page.'],
 lockFail:'The padlock\'s rusted solid. Your hands come away orange.',
 lockSeen:'On the deck, Wes watches through the galley porthole, and doesn\'t say anything, which is its own kind of saying.',
 lockDone:'Danny\'s footlocker, open. Gloves and gum.',
 cWatch:'Captain Brandt was drinking on watch. He sent Danny down the ladder to clear a fouled line, then called the all clear without a head count.',
 sticks:'The steering sticks. Towboats don\'t have wheels, they have these.',
 radar:'The radar. Green sweeps over the bends of the river.',
 chair:'The pilot\'s chair, up high, cracked leather.',
 swindow:'The pilothouse windows. Barges would go out there, a quarter mile of them.',
 searchlight:'The searchlight controls.',
 charts:'River charts in a rack, worn soft at the folds. Behind them, the neck of a bottle.',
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
 // ---- the towing office (day 2, a scene at the door) ----
 tow0:'GIDEON TOWING. A front room with a bell on the door, a calendar of tugboats, and a receptionist named Crystal who has already decided about you.',
 towOpts:{paper:'Request the accident file',talk:'Talk your way to the file',creds:'Show credentials',long:'Sit there till she gives up (time)',leave:'Leave'},
 towDo:['Crystal brings a manila folder and holds onto it a second too long.','INCIDENT REPORT · M/V MISS LORRAINE · LOCK 21 · JUNE 14. "Deckhand D. Varga, suspected intoxicated, fell between barge and lock wall during lockage. Recovered 12:31."','Five signatures at the bottom. L. Brandt, Master. W. Toller, Deckhand. R. Kask, Lock Operator. G. Pruitt, Witness. P. Hennessey, Lockmaster.'],
 towLong:['You sit in the plastic chair under the tugboat calendar. Crystal answers the phone eleven times. You read the calendar through twice.','At four she brings you the folder so she can lock up. "Suspected intoxicated." Five signatures.'],
 towChief:'Crystal\'s had a call from the chief. The file\'s company property, unless you\'ve got the paperwork.',
 towFail:'Crystal says the file\'s with the insurance people in St. Louis. She says it like a door closing.',
 towDone:'You\'ve read Gideon Towing\'s file. They\'d like you to leave now.',
 cReport:'The towing company\'s report: "Deckhand D. Varga, suspected intoxicated, fell between barge and lock wall." Five signers: Brandt, Toller, Kask, Pruitt, Hennessey.',
 // ---- people ----
 folk:{crowd:'They nod and go back to watching the river.',drinker:'A man at the bar raises his glass to nobody.',crew:'A lock crewman in a hard hat. "Watch your step on the wall."',worker:'A man in a dust mask waves you off the scale.'},
 joe:{day1:[['JOE','Joe Varga. You\'re the feds.'],['JOE','Year late.']],
  n1more:[['JOE','Go on. I\'ll be here. I\'m always here.']],
  day2:[['JOE','You saw \'em. Now you know.']],
  reached:[['JOE','I took the bolt out. It\'s on the table. I don\'t trust myself with it.']]},
 joeOptN1:'Ask where they go',
 joeDoors:[['JOE','Same doors every night. The towin\' office, where they typed it up. The captain, wherever he\'s drinkin\'. Wes on the boat. Gus Pruitt\'s trailer. Pat Hennessey\'s porch.'],['JOE','Five men signed Danny was drunk. Five doors. You do the math.']],
 joeNoN1:'He keeps his eyes on the stairs. "Go on. Follow \'em."',
 // the Revenge moment (day 2, the kitchen)
 revQ:'Joe\'s at the kitchen table with a deer rifle in pieces on a towel, oiling the bolt. His mother\'s at the sink with her back to him, washing a cup that\'s already clean.',
 revOpt:'Sit down with him (time)',
 revDo:['{n} pulls out a chair and sits across from him. {n.They} {n:doesn\'t|don\'t} say anything about the rifle.',
  '{n} tells Joe about somebody, once, and what {n} wanted to do to them. In detail. Joe stops oiling.',
  '{n} tells Joe what {n.they} did instead, and what it cost, and that the cost never went away and the wanting did.',
  ['JOE','Brandt\'s gonna walk. He walked last time. He\'s gonna walk.'],'{n} says maybe. And that Danny\'s still down there either way.',
  'It takes the afternoon. Joe sets the bolt on the towel and pushes it across the table.',['JOE','Take it. I\'ll go to the wall tonight anyway. I gotta see him.']],
 hen:{first:[['HENNESSEY','Lockmaster— Tollman.'],'He stops. Rubs his eyes under his glasses.',['HENNESSEY','Hennessey. Pat Hennessey. Lockmaster. Sorry. Night shift and day shift, all summer.'],['HENNESSEY','You\'re here about the Varga boy. It\'s a closed file. But you know that.']],
  day1:[['HENNESSEY','River\'s at twenty-one feet. Corps wants me to close the lock at twenty-two.'],['HENNESSEY','I won\'t. The barges have to move.']],
  night1:[['HENNESSEY','Midnight lockage. Same as every night.'],'He doesn\'t look out the window at the chamber. He\'s very careful not to.'],
  day2:[['HENNESSEY','Noon lockage in ten minutes. You can watch if you stay out of the way.']],
  night2:[['HENNESSEY','Crest\'s tonight. The barges have to move.'],'His hand\'s on the drain lever. There\'s a page from something folded under his palm.'],
  reached:[['HENNESSEY','I\'m keepin\' my hands off the levers tonight. Whatever\'s down there can drain its own lock.']]},
 henOpts:{side:'Ask what\'s in the back of the log'},
 sideAsk:[['HENNESSEY','...How do you know about that?'],'He opens the log to the back. Folded inside the cover, a page. Not a lock form: a list of lines, like a play. One part underlined in yellow pencil. THE TOLLMAN. In the margin, in pencil: Pat.',
  ['HENNESSEY','It was in there the morning after the first night they walked. I read it every night. I don\'t know why.'],'He holds it out. His thumb won\'t come off it. Then it does.'],
 sideNo:[['HENNESSEY','There\'s nothin\' in the back of my log but the back of my log.']],
 // the Duty moment (day 2, the control house)
 dutyQ:'The noon lockage. Hennessey\'s at the console, alone. Ronnie called in sick. The tow\'s waiting, and the radio\'s asking.',
 dutyOpt:'Stand the watch with him',
 dutyDo:['{n} takes the radio. "Lock 21. Head count before we move."','The tow\'s pilot laughs, then counts. {n} writes every name in the log. Every man, by name, at every stage: in, gates shut, drain, gates open, out.','It takes forty minutes. It should take twenty. Hennessey watches {n} do it the whole way, and his hands shake on the levers.',
  ['HENNESSEY','I rubbed it out. "No headcount given." I rubbed it out and wrote six of six. To keep the Corps off Ronnie.'],['HENNESSEY','Danny didn\'t get counted. I made sure nobody\'d ever know he didn\'t get counted.'],
  'He tears the June page out of the log and gives it to {n}. Then he opens the back cover, takes out another page, and gives {n} that too, like it weighs more.'],
 brandt:{day1:[['CAPT. BRANDT','Lyle Brandt. I run the boat. You can talk to my lawyer.'],['CAPT. BRANDT','Kid was drunk. It\'s in the report. I signed it.']],
  night1:[['CAPT. BRANDT','I\'m drinkin\'. That\'s legal on land.'],'He doesn\'t look at the door. Everybody else in the bar is looking at the door.'],
  day2:[['CAPT. BRANDT','I don\'t sleep. You know that? Somebody stands outside my boat all night. Drippin\'.']],
  told:[['CAPT. BRANDT','I said it. You got it. Now leave me be.']]},
 brandtOpts:{lean:'Lean on him',read:'Read him',line:'Tell him about the hand on the line'},
 confess:[['CAPT. BRANDT','...'],['CAPT. BRANDT','I had a pint. Since Peoria. I sent him down to clear the line \'cause I didn\'t want to wait.'],['CAPT. BRANDT','I called clear. I didn\'t count. I didn\'t count my crew.'],
  ['CAPT. BRANDT','Company wanted drunk. I gave \'em drunk. Easiest thing I ever signed.'],'He says it again, slower, into your phone\'s recorder, and spells his name.'],
 confessLine:[['CAPT. BRANDT','A hand?'],'You tell him. The glove. The line, made fast. Still holding.','He sits down on the galley bench like his legs quit.',['CAPT. BRANDT','He went down to clear my line.'],['CAPT. BRANDT','I had a pint since Peoria. I called clear. I never counted.']],
 brandtNo:[['CAPT. BRANDT','My lawyer\'s name is Gary. Talk to Gary.']],
 wes:{day1:[['WES','Wes. Deckhand. Captain says I don\'t talk to you.'],'He coils a line that was already coiled.'],
  day2:[['WES','I signed it. I was nineteen and I signed it.']],told:[['WES','You gonna tell Joe it was me that said?']]},
 wesOpts:{read:'Read him',talk:'Ask about that night'},
 wesTell:[['WES','Cap had a bottle in the chart rack. Behind the charts. Everybody knew.'],['WES','Line fouled. Cap says Danny, go down. Danny goes down the ladder.'],['WES','Cap calls clear on the radio. I said "Danny\'s still down there," and Cap says "He\'s quick." And then the water started goin\'.'],['WES','I signed what they put in front of me. I didn\'t read it. I couldn\'t read it.']],
 wesNo:'He coils the line again. "Captain says I don\'t talk to you."',
 gus:{day1:[['GUS','WHAT?'],'He doesn\'t take off his ear protectors. They\'re the size of salad bowls.',['GUS','GUS PRUITT. FOREMAN. YOU\'RE IN THE TRUCK LANE.']],
  day2:[['GUS','YOU AGAIN.'],['GUS','I SIGNED A PAPER. I SIGN A LOT OF PAPERS.']],told:[['GUS','I\'M SLEEPIN\' IN THE OFFICE TONIGHT. DON\'T TELL MY WIFE.']]},
 gusOpts:{talk:'Ask about the paper he signed',read:'Read him'},
 gusTell:[['GUS','I WAS ON THE DOCK. I DIDN\'T SEE NOTHIN\'. COMPANY MAN SAID SIGN AS A WITNESS. TERMINAL\'S GOT A CONTRACT WITH THEM.'],
  'He looks round, then lifts one ear protector half an inch and says it at a normal volume.',['GUS','One of \'em stands at my trailer door every night. Wet. Like he\'s waitin\' on me to come out and take over.'],['GUS','Every one of us that signed. Joe Varga\'ll tell you. He follows \'em.']],
 gusNo:'He points at his ear protectors and shrugs, very slowly.',
 irene:{first:[['MRS. VARGA','Irene Varga. Come in, the coffee\'s on.'],'She pours you a cup without asking how you take it.',['MRS. VARGA','You\'re the federal people. Joe said. Sit, sit.']],
  more:[['MRS. VARGA','He was a good boy. He was a good man. He was both, at the end.']],
  night:[['MRS. VARGA','Joe\'s at the lock. He\'s always at the lock.'],['MRS. VARGA','I leave the porch light on. Isn\'t that stupid. I leave it on for Danny.']]},
 ireneOpt:'Ask about Danny',
 ireneTell:[['MRS. VARGA','They say he was drunk.'],['MRS. VARGA','He was two years sober. Two years. That\'s his coin on his picture. He\'d have got his third in August.'],
  'She looks at the stack of mail on the table.',['MRS. VARGA','The county sent a letter. I never opened it. I couldn\'t. You open it.'],'You open it. Toxicology. Blood alcohol 0.00.','She puts her hand over her mouth, and nods, like she\'s known the whole time.'],
 dot:{day1:[['DOT','Dot. I pour. What\'ll it be?'],'Her little round glasses are tinted the color of weak tea.',['DOT','We got Old Heron, we got beer, we got pickled eggs if you\'re feelin\' brave.']],
  day2:[['DOT','Feds two days runnin\'. Town\'s gonna talk.']],night:[['DOT','We\'re open. God knows why.']]},
 dotOpts:{talk:'Ask about the old photo',read:'Read her'},
 dotTell:[['DOT','That one? The lock crew. Dug it by hand in \'36, \'37. My granddad\'s in it, back row, the ears.'],['DOT','March of \'38 the cofferdam broke in high water. Seven of \'em drowned in the pit. The walkin\' boss with \'em, Cutter. Granddad said he went down tryin\' to count heads.'],
  ['DOT','They only got three back. Poured the wall that spring anyway.'],['DOT','Folks say the lock\'s got a crew that never clocked out. Folks say a lot.']],
 dotNo:'She wipes the bar where it\'s already clean. "Bad luck to talk about the dam crew in here, hon."',
 skeeter:{day:[['SKEETER','Skeeter. Bait, ice, tackle, gossip. Gossip\'s free.'],'Every inch of his hat is covered in fishing lures. He jingles.',['SKEETER','You\'re here about the walkers. Everybody knows. Nobody says.']],
  more:[['SKEETER','River\'s gonna crest tomorrow night. Highest since the dam crew. You know about the dam crew?']]},
 skeeterOpt:'Ask what\'s in the coffee can',skeeterCash:'Buy the can',
 shrooms:['Under the counter, a coffee can. Dried mushrooms, little brown ones.',['SKEETER','For the walleye. You chum with \'em. Don\'t eat \'em unless you wanna see the river the way the river sees you.']],
 skeeterNo:[['SKEETER','That\'s private stock, friend.']],
 ronnie:{day1:[['RONNIE','Ronnie Kask. Lock crew. I just work here.'],'He grins. It doesn\'t stay.'],day2:[['RONNIE','I drained it. You know that, right? I pushed the lever.']],night:[['RONNIE','I\'m not goin\' home. Somebody\'s on my porch.']]},
 buck:[['BUCK','Buck Lutz. Mate on the Lorraine.']],merle:[['MERLE','Merle. I\'m his brother. Don\'t ask which one\'s older.']],
 // ---- the signers' table (day 2, the Lock Tender): the human story fight ----
 signQ:['A booth in the back of the Lock Tender. Ronnie Kask and the Lutz brothers, Buck and Merle, off the MISS LORRAINE. They stand up when you come in.',
  ['BUCK','Feds. The file\'s closed. Danny drank. Everybody knows Danny drank.'],['MERLE','Go home and let a man sleep. If he can.'],'Ronnie doesn\'t stand. He\'s looking at the table.'],
 signOpts:{lean:'Lean on them',calm:'Talk to Ronnie, not them',read:'Read the room',fight:'Stand your ground',leave:'Step back outside'},
 signLean:['You tell them what lying on a federal accident report costs, by the year, and who\'s gonna run the MISS LORRAINE while they\'re in Marion.','Merle sits down. Buck looks at Merle. Buck sits down.'],
 signCalm:['You don\'t look at the Lutz brothers. You sit down across from Ronnie and ask him what he sees at night.',['RONNIE','A man on my porch. Every night. Wet.'],['RONNIE','Sit down, Buck. Sit down. They already know.'],'Buck sits down.'],
 signRead:['Nobody in this booth wants a fight. They want a reason not to be scared, and a fight\'s the only one they\'ve got.','You give them a better one. They take it.'],
 signFail:'Buck comes around the table, and his hands aren\'t open.',
 signIntro:'The signers\' table comes at you in the Lock Tender!',
 signDone:['The last of them goes out the back past the walk-in, holding his nose.','The bar\'s gone quiet. Dot sets a glass down, very carefully. By supper the whole town will know.'],
 // ---- overstepping ----
 forgive:[['HENNESSEY','(on the phone) I told the chief you\'re with me. She\'s lettin\' it go. Once.']],
 chief:['A Port Gideon police cruiser parks behind your rental car and stays there.',['CHIEF KECK','Darla Keck. Chief. Federal or not, you\'re in my town.'],'The towing office will want paperwork now, and Gus Pruitt won\'t talk to you without a reason.'],
 call:['The rental car\'s radio clicks. A voice that isn\'t the river stage.',['BIG HAT','I\'m gettin\' calls from Springfield. People in Springfield don\'t call me. Tighten it up.']],
 feds:['Three men in dark windbreakers get out of a black car in the lock lot.',['CLEAN-UP AGENT','Agents. This file is being closed. Step away from the lock.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the wet concrete. One of their radios keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The rental car\'s radio clicks. Then Big Hat, on a frequency that isn\'t the river stage.',
 bigHat0:[['BIG HAT','Crest\'s tonight. Corps says twenty-two-four.']],
 hunch:'They walk to work. They stand at doors like they\'re waiting on somebody to take over.',
 bigHatAsk:'What\'s walkin\' outta that lock, Agent?',
 bigHatOpts:['Somebody in waders, scarin\' the men who signed.','The crew that drowned building it, and Danny. They want relief, and the men who lied are on the list.','Danny Varga, come back for the men who killed him.'],
 bigHatRight:[['BIG HAT','...A shift that never ended.'],['BIG HAT','Then they\'re callin\' relief tonight. Get to Joe first, then go down there and close out the time book. Go.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','Maybe. He ain\'t alone, though. Find out who\'s down there with him.']],
 bigHatWrong:[['BIG HAT','Waders. Uh huh.'],['BIG HAT','You spent your whole day on waders? Get to that lock.']],
 // ---- the chamber floor (night 2, the finale) ----
 ch1:['The bottom of the lock. Forty feet of black wet wall on both sides, and the floodlights way up there in the fog like the moon through a bedsheet.','The lower gates weep from every seam. The mud\'s up past your ankles and it\'s cold, river-bottom cold.',
  'The crew stands in two lines in the mud, facing the gates, caps in their hands. Seven of them. Danny\'s at the end of the second line.','In front of them a big man in a better hat holds up a time book and calls names.'],
 chLate:['The crest\'s here. Water\'s coming in under the gates in sheets. They\'ve almost finished the roll.','Somebody\'s coming down the stairs behind you. Pat Hennessey, in his work jacket, a page in his hand.'],
 chH:'The crew at muster on the chamber floor',
 crewFloor:'Wet to the skin, caps in their hands, facing the gates. They answer when their names are called.',
 dannyFloor:'Danny Varga, in his life vest, in line with the rest. He\'s looking at the stairs. He\'s looking for somebody.',
 dannyOut:'Danny\'s stepped out of the line. He\'s standing by his brother.',
 joeFloor:'Joe Varga, up to his shins in the mud, looking at the end of the second line.',
 henFloor:'Pat Hennessey, at the foot of the stairs, holding a page. His lips are moving. He doesn\'t look at you.',
 gates:'The lower gates. Water spits from every seam.',
 culvert:'A culvert port in the gate, big enough to crawl into. Black water breathing in and out of it.',
 wallFloor:'The chamber wall. Forty feet straight up, slick and black.',
 puddle:'A puddle. Something in it catches the floodlight and isn\'t a coin.',
 bossQ:'The Walking Boss holds up his time book and waits for the next name.',
 bossOpts:['Go in','Not yet'],
 outQ:'Go back up the stairs?',outOpts:['Go up','Stay'],
 boss1:['He turns. Big, in a canvas coat and a better hat than the rest, a pike pole in one hand and a time book in the other. River runs off his chin.','He looks you over like a man picking a crew.',['THE WALKING BOSS','You\'re late. Fall in. Answer to your name.']],
 bossJoe:[['JOE','Danny.'],'At the end of the second line, Danny Varga looks up.',['JOE','Danny, you\'re off. Clock out. Mama\'s got the porch light on.'],'Danny steps out of the line. The water doesn\'t want to let go of his boots. He comes anyway.'],
 bossConfess:'You read Brandt\'s statement out loud, all of it, off your phone, into the chamber. "I didn\'t count my crew." The Walking Boss hears it. So does every man in line.',
 bossReached:'Way up the wall, in the control house window, Pat Hennessey stands with his hands in his pockets, nowhere near the levers.',
 bossLate:[['HENNESSEY','Fill her, Elam?'],['THE WALKING BOSS','Fill her.']],
 bossJoeGone:'Up on the wall, somebody\'s still got a rifle on a bollard.',
 bossIntro:'The Walking Boss raises his pike pole.',
 bossThin:'He\'s short a man. You can see him counting and coming up short.',
 bossStrong:'He\'s been fed. Somewhere else, somebody let a crowd like this finish what it started.',
 bossIdent:'You already know what breaks him: the true time, said out loud.',
 bossPole:'swings the pike pole at',
 rollCall:'The Walking Boss calls a name off the time book: "{t}!"',
 rollFail:'{t} answers "Here!" before {t.they} can stop {t.themself}, and stands to attention in the mud.',
 rollOk:'{t} bites it back and doesn\'t answer.',
 crewTurns:'The crew turns round in their lines and looks at you. All of them, at once.',
 bossPhase:'He kicks the gate. The culverts open, and the river comes back into the chamber round your knees.',
 bossHeal:'The water rises round him. It mends {n}.',
 bossNoHeal:'The water comes in, and he looks up for the man at the levers. Nobody\'s there.',
 flood:'The river comes in through the culverts!',
 shot:['Up on the wall, a rifle cracks. Once.','Down the river, the MISS LORRAINE\'s pilothouse light goes out.'],
 shotH:'A rifle shot from the wall',
 // ending
 end1:['The Walking Boss drops the time book in the mud. He looks at it a while. Then he takes off his hat.',['THE WALKING BOSS','Time.'],'The crew puts their caps on. They turn and walk into the gates, through them, like there\'s no steel there at all. He goes last.'],
 dawn:'The river crests at 3:10 in the morning, two inches under the Corps\' number, and starts down.',
 dawnJoe:'Joe Varga walks his mother to the lock at sunup. She brings a lawn chair. They sit on the wall a long time and nobody comes up the stairs.',
 dawnShot:'They take Joe Varga to the county in the back of the chief\'s cruiser. Lyle Brandt goes to Peoria in an ambulance. Irene Varga turns off her porch light.',
 dawnCuffed:'Joe Varga spends the night in the county lockup for pointing a rifle at a boat. His mother brings him coffee in a thermos. Nobody presses charges.',
 dawnConfess:'Lyle Brandt walks into the Corps office in Peoria with his lawyer, Gary, and a typed statement, and his license in an envelope.',
 dawnNoConfess:'Lyle Brandt takes the MISS LORRAINE upriver at first light without a deckhand. He doesn\'t look at the lock as he goes through.',
 dawnHen:'Pat Hennessey closes Lock 21 for the crest, for the first time in thirty years. On Friday he turns in his keys.',
 dawnHenNot:'Pat Hennessey runs the dawn lockage like nothing happened. He doesn\'t look out the window once.',
 dawnWorst:'Pat Hennessey isn\'t at the console at dawn. A deckhand on a southbound tow sees a man in a lockmaster\'s jacket and a life vest walking the levee downriver at sunrise, toward the next lock. Nobody stops him.',
 dawnDot:'Dot opens at eleven, same as always. She takes the old photo down off the wall and puts it in a drawer.',
 // ---- the debrief (the boat ramp again) ----
 db:{
  clean:[['BIG HAT','Lock\'s filled and stayed filled. Corps says the culverts were "obstructed." Corps can say what it likes.'],['BIG HAT','Joe Varga called me. I don\'t know how he got this number. I didn\'t ask.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','Lock\'s quiet. Town ain\'t. Half of \'em are callin\' it a flood and the other half ain\'t callin\' it anything.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You broke it. Good. Somebody had to.'],['BIG HAT','Lockmaster walked off down the levee before sunup. Corps is lookin\'. State police are lookin\'.'],['BIG HAT','They won\'t find him. Sit.']],
  wrong:['BIG HAT','Waders. You told me waders. I\'m puttin\' that on my fridge.'],
  duty:['BIG HAT','Hennessey called. Said you stood his watch with him. By the book. ...Good.'],
  revenge:['BIG HAT','Somebody mailed me a rifle bolt. No note. I know who.'],
  fought:['BIG HAT','Three river men filed a complaint for assault by federal officers in a bar. In a bar. I had to explain a bar.'],
  shot:['BIG HAT','Brandt\'ll live. Joe Varga\'ll do time. I can\'t fix that one. Nobody can.'],
  drew:['BIG HAT','Somebody filmed you drawin\' on a grievin\' man in front of his town. It\'s got nine thousand views. I watched it nine thousand times.'],
  burned:['BIG HAT','Whatever you burned in that towboat stove, don\'t tell me. I can smell it on you.'],
  late:['BIG HAT','River crested on you. Next time somethin\'s on a clock, mind the clock.'],
  debris:'Debris in the lock',debrisPass:[['BIG HAT','Drift jam in the culverts. Corps divers workin\' nights. Paper runs it under the fish fry.']],
  report:'A reopened report',reportPass:[['BIG HAT','Feds reopened the Varga file and the town\'s nerves did the rest. True, mostly. Best kind.']],
  weak:'Swamp gas off the river',weakPass:[['BIG HAT','Swamp gas. On the Illinois River. In June. Nobody in Port Gideon believes it, and nobody\'s gonna say what they do believe.']],
  safe:'Already filed: a flood',safePass:[['BIG HAT','Flood. Highest since \'38. Floods make people see things. It\'s in the paperwork.']]},
 filedSide:['BIG HAT','...A page outta a play. Yellow pencil again. I keep seein\' that pencil.'],
 filedCheck:['BIG HAT','A brass tag off a dead man\'s coat. Goes in a box. The box goes in the river. No. The box goes in another box.'],
 filedLog:['BIG HAT','Page outta a federal log. Corps\'ll want it. Corps\'ll get it, when I\'m done with it.'],
 coaster:['BIG HAT','Somebody left a coaster from that bar on my table. Warped. I\'m keepin\' it.'],
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v|t|x|c)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// lines about an agent: their name and pronoun tokens filled for that agent (spec 022)
const forM=(t,m)=>fillT(t,{n:m.name,'n@':m});
async function playM(seq,m){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],forM(l[1],m));else await say('',forM(l,m))}}
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 031, The card).
const caseCard={file:10,title:'HIGH WATER',town:'PORT GIDEON',place:'LOCK AND DAM 21 · PORT GIDEON, IL',
 hook:['Drowned men walk up out of the lock.','A brother waits for them with a rifle.'],pin:'#4fbf9f'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'drowned' in tags: the brass check, called out, Stuns it a round (once a fight). Wet through: fire does nothing extra.
const DROWN=['unnatural','drowned'];
const EN={
 // the signers' table at the Lock Tender (a human story fight, 2 skulls, 26 HP in all): each runs at half HP. Persuade's
 // Lean on them, Empathy's Calm (through Ronnie) or a hard Read stops it before it starts.
 buck:{name:'Buck Lutz',tier:'ordinary',hp:9,dex:11,hit:45,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. The MISS LORRAINE\'s mate, scared of a man on his porch. He\'ll run when it hurts.',moves:[['hit',1]],verb:'swings at',die:'goes out the back past the walk-in holding his nose',face:[10,2,20]},
 merle:{name:'Merle Lutz',tier:'ordinary',hp:9,dex:10,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Buck\'s brother. Nobody knows which one\'s older, including them.',moves:[['hit',1]],verb:'shoves',die:'sits down on the pool table and stays there',face:[10,2,20]},
 ronnie:{name:'Ronnie Kask',tier:'weak',hp:8,dex:12,hit:45,dmg:'1d4',skulls:1,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. He pushed the lever. He\'d rather you hit him than asked him.',moves:[['hit',1]],verb:'grabs at',die:'runs for the door',face:[10,2,20]},
 // the crew at the door (an unnatural story fight, 2 skulls, 24 HP): two of the 1938 crew, wet through
 crew:{name:'The drowned man',tier:'ordinary',hp:12,dex:9,hit:45,dmg:'1d4',skulls:2,tags:DROWN,resist:['bleed','poison'],weak:'time',
  weakLine:'A man who drowned in 1938 and doesn\'t know it. Fire does nothing to him; the true time, said out loud, stops him a round.',moves:[['hit',2],['san',1]],verb:'grabs at',
  sanText:'He coughs, and river comes out of him onto you. Cold.',sanHit:['0','1'],sanLabel:'River in the lungs',die:'goes down like wet laundry and is a puddle',face:[10,0,20],
  horror:{tier:'disturbing',kind:'unnatural'}},
 crew2:{name:'The drowned man',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:DROWN,resist:['bleed','poison'],weak:'time',
  weakLine:'A man who drowned in 1938 and doesn\'t know it. Fire does nothing to him; the true time, said out loud, stops him a round.',moves:[['hit',2],['san',1]],verb:'swings a shovel at',
  sanText:'He coughs, and river comes out of him onto you. Cold.',sanHit:['0','1'],sanLabel:'River in the lungs',die:'sinks down into the sidewalk and is gone',face:[10,0,20]},
 // the lock's roamers (night 2): a big deckhand of the crew guards Joe; two more the Lantern Box and the time book
 deckhand:{name:'The big drowned man',tier:'tough',hp:16,dex:9,hit:50,dmg:'1d4+1',skulls:2,tags:DROWN,resist:['shaken','bleed'],weak:'time',
  weakLine:'The biggest of the crew, a pick handle in his fists. The true time, said out loud, stops him a round.',moves:[['hit',1]],verb:'brings the pick handle down on',die:'goes over the wall into the chamber without a sound',face:[12,0,24],
  horror:{tier:'disturbing',kind:'unnatural'}},
 drownedA:{name:'The drowned man',tier:'ordinary',hp:10,dex:10,hit:45,dmg:'1d3+1',skulls:1,tags:DROWN,resist:['shaken','bleed'],weak:'time',
  weakLine:'A man who drowned in 1938 and doesn\'t know it. The true time stops him a round.',moves:[['hit',2],['san',1]],verb:'grabs at',
  sanText:'He coughs, and river comes out of him onto you.',sanHit:['0','1'],sanLabel:'River in the lungs',die:'goes down like wet laundry',face:[10,0,20]},
 drownedB:{name:'The drowned man',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:DROWN,resist:['shaken','bleed'],weak:'time',
  weakLine:'A man who drowned in 1938 and doesn\'t know it. The true time stops him a round.',moves:[['hit',2],['san',1]],verb:'swings a shovel at',
  sanText:'He stands to attention in front of you and waits to be relieved.',sanHit:['0','1'],sanLabel:'Waiting on relief',die:'walks off the wall into the fog',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Walking Boss (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: the true time (the brass check stops it a round).
 walkingboss:{name:'The Walking Boss',tier:'boss',boss:true,hp:62,dex:10,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:DROWN,resist:['stun2','poison','bleed'],weak:'time',
  weakLine:'The 1938 crew\'s foreman, still keeping the time book. Fire does nothing to wet wood; the true time, called out, stops him a round. He can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['roll',2],['crew',1],['flood',0]],verb:TEXT.bossPole,allText:TEXT.flood,sanText:TEXT.crewTurns,sanHit:['0','1'],die:'lets go of the time book',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments.
const HORRORS={
 n1:{id:'n1',tier:'severe',kind:'unnatural',all:true,subj:'deep water',label:TEXT.n1H},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH},
 line:{id:'line',tier:'unsettling',kind:'unnatural',label:TEXT.lineH},
 floor:{id:'floor',tier:'shattering',kind:'unnatural',all:true,subj:'deep water',label:TEXT.chH},
 shot:{id:'shot',tier:'severe',kind:'violence',all:true,label:TEXT.shotH}
};
// the brass check: called out, anything drowned stops a round (once a fight)
const checkUse=async m=>{const fs=aliveFoes().filter(e=>(e.tags||[]).includes('drowned'));
 if(Bt.used.check){await bsay('You called the time already. They\'re counting again.',1000);return true}
 await say('',`${m.name} holds up the brass check and calls out today\'s date and the time, loud.`,{auto:1300});
 if(!fs.length){await say('','Nobody here was drowned.',{auto:900});return true}Bt.used.check=1;for(const e of fs)await foeStatus(e,'stun');return true};
const CASE_ITEMS={
 side:{name:'The lockmaster\'s page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page of a play, a list of lines. One part is underlined in yellow pencil: THE TOLLMAN. In the margin, in pencil: Pat.'},
 check:{name:'Brass check',type:'Tool',kind:'unnatural',pin:1,desc:'LOCK & DAM 21 · W.P.A. · 1938 · No. 7. Cold. Battle: call out the true time, and every drowned enemy is Stunned a round. Once a fight.',battleUse:checkUse},
 logpage:{name:'Log page',type:'Evidence',kind:'ordinary',pin:1,passive:1,desc:'June 14 from the Lock 21 log. "no headcount given," rubbed out, and "headcount 6 of 6" over it.'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a river town
const LOOT=['booze','cigs','energy','painkillers','bandage'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['drowned','doors','report','sober','log','watch','cofferdam'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: the crest. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (afternoon), 1 night 1 (the first drain), 2 day 2 (the old accident), 3 night 2 (the crest; spec
// 031, Day and night).
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// the lock: 'a' full (by day), 'b' drained (at night, for the midnight lockage). Set only on a turn of the day.
const setLock=()=>StudioShift.set(shiftS(),'lock',isNight()?'b':'a');
const drained=()=>mapState('lock')==='b';
// overstepping (open case: Clean, Local chief, Agency call, Federal agents)
const stepIdx=()=>loadSeason().overstep|0;
const stepName=()=>stepsOf()[stepIdx()]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)>=0&&stepsOf().indexOf(n)<=stepIdx();
const chief=()=>stepAt('Local chief');
// the briefing's edges (spec 013): Search and Bureaucracy all case (rollMod), Empathy and Persuade with Joe and Irene
const joeMod=()=>intelOn('joe')?10:0;
// what the case reads from earlier cases (spec 025): what was kept in Golden Years opens Danny's footlocker; how Sunrise
// Service ended moves the boss a step
const keptBy=()=>markFrom('s2-golden-years.kept');
const sunStep=()=>hasMark('s2-sunrise-service.end-clean')?-1:hasMark('s2-sunrise-service.end-worst')?1:0;
const sideTaken=()=>!!G.flags.side;
const late=()=>clock()>=3;
const joeSafe=()=>G.flags.joe==='reached'||G.flags.joe==='cuffed';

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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const col=(x,y,h)=>Array.from({length:h},(_,i)=>x+','+(y+i));
const folk=(n,talk)=>Object.assign(n,{talk:talk||n.talk||(()=>said(TEXT.folk[n.talkAs||n.id]||TEXT.folk.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const rebuild=()=>{G.M=MAPS[G.map]()};

// ---- MAIN STREET under the bluff (50 x 24) ----
// Rows 0-2 the bluff, its trees and a strip of sky; the north side rows 3-7, doors in row 7: the Varga house, the post
// office, the towing office, the Lock Tender, Skeeter's bait shop and an empty store, then the bluff again. Row 8 the
// sidewalk, the road rows 9-11, the far sidewalk row 12, a grass strip, then the levee: its land-side slope (row 14), the
// crown path (row 15) and the riprap (row 16, blocked), and the river below. West: the road to the grain terminal (by
// day). East: the road down to the lock. Night 1: the drowned crew stand at the signers' doors.
function buildMain(){const N=isNight(),P2=ph()>=3,F=G.flags,M=blank('main','MAIN STREET',50,24,'g');M.alpha=.88;M.warm='#ffd8a0';
 block(M,0,0,50,8);lay(M,0,8,50,1,',');lay(M,0,9,50,3,'a');lay(M,0,12,50,1,',');lay(M,0,15,50,1,'e');lay(M,0,16,50,1,'z');block(M,0,16,50,1);
 water(M,0,17,50,7,'r','high','right');
 put(M,'skyline',0,0,50,3,{walk:1});
 put(M,'vargahouse',1,2,8,6,{walk:1,door:5});door(M,5,7,'varga',5,6,'up');lookAll(M,['2,7','3,7','7,7'],TEXT.varga);
 put(M,'post',10,3,6,5,{walk:1,door:13});open(M,13,7);bounceDir(M,['13,7'],N?TEXT.postNight:TEXT.post,'down');lookAll(M,['11,7','15,7'],N?TEXT.postNight:TEXT.post);
 // the towing office: day 2 a scene at its door (the accident file); day 1 closed; at night locked
 put(M,'towing',16,3,4,5,{walk:1,door:18});open(M,18,7);M.O['17,7']=look(TEXT.towing);
 if(ph()===2)M.warps['18,7']=async()=>{G.dir='down';await stepBack();await towingOffice()};
 else bounceDir(M,['18,7'],P2?TEXT.towingShut:N?TEXT.towingNight:TEXT.towing1,'down');
 put(M,'tender',20,2,9,6,{walk:1,door:24});door(M,24,7,'bar',9,8,'up');lookAll(M,['21,7','27,7'],TEXT.bar);M.O['22,7']=look(TEXT.playbill);
 put(M,'bait',29,3,6,5,{walk:1,door:31});open(M,31,7);bounceDir(M,['31,7'],N?TEXT.baitNight:TEXT.bait,'down');M.O['33,7']=look(TEXT.bait);
 put(M,'tanks',32,8,2,1);lookAll(M,['32,8','33,8'],TEXT.tanks);
 put(M,'lease',35,3,5,5,{walk:1,door:37});lookAll(M,['36,7','37,7','38,7'],TEXT.lease);
 put(M,'bluffend',40,0,10,8,{walk:1});lookAll(M,row(40,7,10),TEXT.bluff);
 put(M,'lamp',9,8);put(M,'lamp',28,8);put(M,'lamp',44,8);put(M,'lamp',16,12);put(M,'lamp',36,12);
 put(M,'hydrant',19,8);M.O['19,8']=look(TEXT.hydrant);put(M,'bench',26,13,2,1);lookAll(M,['26,13','27,13'],TEXT.bench);
 // the rental car at the curb: it moves the day on; with the chief in, her cruiser parks behind it
 put(M,'car',38,9,3,1,{tint:'#8a9aa8'});[38,39,40].forEach(x=>M.O[x+',9']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 if(F.chief){put(M,'car',42,9,3,1,{tint:'#e8e8f0',police:1});lookAll(M,row(42,9,3),'A Port Gideon police cruiser, parked close behind your car on purpose.')}
 // the levee: steps over it, a flood gauge; the river and a tow
 put(M,'levee',0,14,50,3,{walk:1,steps:[24],gauge:8});lookAll(M,row(0,16,8),TEXT.levee);M.O['8,16']=look(TEXT.gauge);M.O['24,13']=look(TEXT.steps);
 put(M,'tow',29,18,20,3,{walk:1,lash:3});lookAll(M,row(29,16,21),N?TEXT.towNight:TEXT.tow);
 lookAll(M,row(9,16,20),TEXT.river);
 // west: the grain terminal (by day); east: down to the lock
 if(N)bounceDir(M,['0,9','0,10','0,11'],P2?TEXT.grainShut:TEXT.grainNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('grain',34,11,'left');
 M.warps['49,9']=M.warps['49,10']=M.warps['49,11']=()=>goTo('lock',3,27,'up');
 const NP=[];
 if(ph()===0)NP.push({id:'skeeter',x:30,y:8,dir:'down'},{id:'f1',x:21,y:12,dir:'up',talkAs:'crowd'},{id:'f2',x:12,y:15,dir:'down',talkAs:'crowd'});
 else if(ph()===2)NP.push({id:'skeeter',x:34,y:8,dir:'left'},{id:'f2',x:30,y:15,dir:'down',talkAs:'crowd'});
 else if(ph()===1){
  // the crew at the doors: the brass-tag man at the towing office (the night 1 fight), Danny at the Lock Tender's, one
  // at the top of the levee steps facing the towboat; the wet footprints on the sidewalk (clue doors)
  if(!F.check)NP.push(folk({id:'d1',x:18,y:8,dir:'up',gate:true},crewAtDoor));
  NP.push(folk({id:'danny',x:25,y:8,dir:'up'},()=>said(has('drowned')?TEXT.dannyLook2:TEXT.dannyLook)),folk({id:'d3',x:24,y:14,dir:'down'},()=>said(TEXT.leveeCrew)));
  hotAll(M,['21,8','22,8','23,8'],printSpot())}
 else NP.push({id:'f3',x:30,y:8,dir:'down',talkAs:'drinker'});
 M.npcs=folkOf(NP);
 M.arrive=mainArrive;
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a0';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}

// ---- THE LOCK TENDER, inside (18 x 10) ----
// The back bar along the back wall, the bar with its stools, booths on the right, a pool table, the door to the street.
// Day 2: the signers' table in the back booth until it's talked down or fought.
const signersHere=()=>ph()===2&&!G.flags.signers;
function buildBar(){const N=isNight(),F=G.flags,M=room('bar','THE LOCK TENDER',18,10,'w',{warm:'#ffcc88',alpha:.64});
 put(M,'backbar',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.backbar);put(M,'bartv',4,0,3,3,{walk:1});lookAll(M,['4,2','5,2','6,2'],N?TEXT.tvNight:TEXT.tv);
 put(M,'barphotos',12,0,5,3,{walk:1});hotAll(M,row(12,2,5),photoSpot());
 put(M,'barcounter',1,4,10,1);hotAll(M,row(1,4,10),{name:'THE BAR',look:TEXT.counter,opts:()=>isNight()?[]:[{label:TEXT.restOpt,run:restBar}]});
 put(M,'pooltable',4,6,3,2);lookAll(M,row(4,6,3).concat(row(4,7,3)),TEXT.pool8);
 for(const y of[4,6]){put(M,'booth',14,y,3,1);lookAll(M,row(14,y,3),TEXT.booth)}
 put(M,'musicbox',16,8);M.O['16,8']=look(TEXT.music);put(M,'darts',12,0,1,3,{walk:1});
 door(M,9,9,'main',24,8,'down');
 const NP=[{id:'dot',x:5,y:3,dir:'down'}];
 if(ph()===0)NP.push({id:'f3',x:8,y:5,dir:'up',talkAs:'drinker'});
 else if(ph()===1)NP.push({id:'brandt',x:15,y:5,dir:'down'},{id:'f3',x:2,y:5,dir:'up',talkAs:'drinker'});
 else if(ph()===2){if(signersHere())NP.push({id:'ronnie',x:14,y:5,dir:'left',talkAs:'sign'},{id:'buck',x:15,y:5,dir:'left',talkAs:'sign'},{id:'merle',x:13,y:7,dir:'up',talkAs:'sign'});
  else if(F.signers==='talked')NP.push({id:'ronnie',x:14,y:5,dir:'left'})}
 else NP.push({id:'ronnie',x:8,y:5,dir:'up'},{id:'f3',x:15,y:7,dir:'down',talkAs:'drinker'});
 M.npcs=NP.map(n=>folk(n,n.talkAs==='sign'?signScene:TALK[n.id]));
 M.arrive=barArrive;
 return M}

// ---- THE VARGA KITCHEN (12 x 8) ----
function buildVarga(){const N=isNight(),M=room('varga','THE VARGA HOUSE',12,8,'n',{warm:'#ffe0a8',alpha:.7});
 put(M,'vstove',1,3);M.O['1,3']=look(TEXT.vstove);put(M,'vsink',2,3);M.O['2,3']=look(TEXT.vsink);put(M,'vfridge',10,3);M.O['10,3']=look(TEXT.vfridge);
 put(M,'vwin',2,0,3,3,{walk:1});lookAll(M,['2,2','3,2','4,2'],TEXT.vwindow);put(M,'vphoto',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.photo);
 put(M,'vcal',9,0,1,3,{walk:1});M.O['9,2']=look(TEXT.vcal);
 put(M,'vtable',5,4,2,1);hotAll(M,['5,4','6,4'],{name:'TABLE',look:TEXT.vtable,opts:()=>has('sober')?[]:[{use:'sweep',label:TEXT.mailOpt,ok:async()=>{await play(TEXT.mailDo);clue('sober',TEXT.cSober);checkpoint()},fail:()=>said(TEXT.mailFail)}]});
 door(M,5,7,'main',5,8,'down');
 const NP=[{id:'irene',x:N?3:7,y:N?4:5,dir:N?'up':'left'}];
 if(ph()===2)NP.push({id:'joe',x:4,y:5,dir:'right'});
 M.npcs=folkOf(NP);
 return M}

// ---- LOCK AND DAM 21 (36 x 30) ----
// The river runs down the screen. Rows 0-2 the bluffs upriver and the sky. The bank on the left (x 0-8): the control
// house (door at (3, 7)), the lot and the road down from Main Street at the bottom. The land wall (x 9-10) and the
// chamber (x 11-15, rows 6-24) between it and the guide wall (x 16-17); the upper gates' walkway across row 5, the lower
// gates' across row 25. The chamber stairs go down the land wall at x 10, rows 12-16. The dam across the river (x 18-35):
// its gate bays along row 12 and its walkway along row 13, the pool above it, the river boiling below. The mooring wall
// (row 24) runs out from the guide wall, the towboat tied up below it, a gangway down at (21, 25).
// Night 2 is the danger zone: three of the crew walk the walls (Joe on the land wall, the Lantern Box at the far
// floodlight, the time book on the guide wall), and the foot of the stairs (11, 16) goes down to the chamber floor.
const BEAT={deckhand:[[9,13],[9,14],[9,15],[9,16],[9,17],[9,18],[9,19]],drownedA:[[22,24],[23,24],[24,24],[25,24],[26,24],[27,24],[28,24]],drownedB:[[16,6],[16,7],[16,8],[16,9],[16,10],[16,11]]};
function buildLock(){const N=isNight(),D=drained(),F=G.flags,p=ph(),M=blank('lock','LOCK AND DAM 21',36,30,'g');M.alpha=.9;M.warm='#e8f0f8';M.drained=D;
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
 // rows 6-7). On night 2 the floor is the chamber map's: the foot of the stairs goes down to it.
 lay(M,11,6,5,19,'u');M.water.push([11,6,5,19,'calm','down',1]);
 if(!D)block(M,11,6,5,19);else{block(M,11,6,5,2);block(M,11,8,1,17);block(M,15,8,1,17);open(M,11,16);M.water.pop();if(p===3)block(M,12,8,3,17)}
 lookAll(M,['9,6','9,10','9,20','16,10','16,18'].concat(D?row(11,7,5).concat(col(11,8,8),col(11,17,8),col(15,8,17)):col(11,6,19).concat(col(15,6,19))),D?TEXT.chamberEmpty:TEXT.chamberFull);
 // the chamber stairs down the land wall: full, the lower steps are under water
 lay(M,10,12,1,5,'t');if(!D)block(M,10,14,1,3);M.O['10,11']=look(p===3?TEXT.stairsN2:D?TEXT.stairs:TEXT.stairsWet);
 if(p===3)M.warps['11,16']=async()=>{const r=await askNotYet(TEXT.downQ,TEXT.downOpts);if(r===0)await goTo('chamber',9,13,'up');else{G.dir='left';await stepBack()}};
 lookAll(M,row(11,26,5),TEXT.gate);lookAll(M,['11,4','12,4','13,4','14,4','15,4'],TEXT.gate);
 // floodlights on the walls (lit at night), bollards, the creep's chalk mark and rag
 put(M,'flood',9,6,1,1,{on:N});put(M,'flood',9,21,1,1,{on:N});put(M,'flood',17,8,1,1,{on:N});put(M,'flood',17,20,1,1,{on:N});put(M,'flood',31,24,1,1,{on:N});
 lookAll(M,['9,6','9,21','17,8','17,20','31,24'],TEXT.flood);
 M.O['9,15']=look(TEXT.chalk);M.O['26,24']=look(TEXT.rag);M.O['10,9']=look(TEXT.ladder);
 // the hidden hotspot (Mushrooms): under the cleat, in the water
 M.O['26,25']={hidden:'mushrooms',name:'UNDER THE CLEAT',look:readLine,used:()=>has('line')};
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
 if(p===0)NP.push({id:'hennessey',x:5,y:9,dir:'down'},{id:'f1',x:9,y:18,dir:'down',talkAs:'crew'});
 else if(p===1)NP.push({id:'joe',x:9,y:12,dir:'right'});
 else if(p===2)NP.push({id:'f1',x:17,y:22,dir:'up',talkAs:'crew'});
 else NP.push(folk({id:F.joe?'joeu':'joe',x:9,y:10,dir:'right'},joeNight2));
 M.npcs=folkOf(NP.filter(n=>!n.talk)).concat(NP.filter(n=>n.talk));
 if(p===3){
  M.roamers=[
   {id:'deckhand',types:['deckhand'],sprite:'deckhand',name:'The big drowned man',skulls:2,tags:DROWN,path:BEAT.deckhand,look:'The biggest of the crew walks the land wall with a pick handle, slow, back and forth below Joe.',guard:joeNight2,after:lockCheck},
   {id:'drownedA',types:['drownedA'],sprite:'crew',name:'The drowned man',skulls:1,tags:DROWN,path:BEAT.drownedA,look:'A drowned man walks the mooring wall to the far floodlight and back, like he\'s on a fire watch.',guard:openBox,after:lockCheck},
   {id:'drownedB',types:['drownedB'],sprite:'crew',name:'The drowned man',skulls:1,tags:DROWN,path:BEAT.drownedB,look:'A drowned man walks the guide wall under the floodlight where something hangs on a string.',guard:takeBook,after:lockCheck}];
  M.danger=true;
  M.O['31,24']={id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:lock']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:lock']};
  M.O['17,8']={name:'FLOODLIGHT',look:()=>said(has('timebook')?TEXT.bookDone:TEXT.bookLook),opts:()=>has('timebook')?[]:[{label:TEXT.bookOpt,run:takeBook}],used:()=>has('timebook')}}
 M.arrive=lockArrive;
 return M}

// ---- THE CONTROL HOUSE (14 x 9) ----
// Big windows on the back wall look down on the chamber (full or drained, as the lock is now), the console under them.
function buildControl(){const N=isNight(),D=drained(),M=room('control','CONTROL HOUSE',14,9,'v',{warm:'#e8f0e0',alpha:.68});M.drained=D;
 put(M,'cwindows',1,0,12,3,{walk:1});lookAll(M,row(1,2,12),D?TEXT.windowEmpty:TEXT.windowFull);
 put(M,'console',2,3,6,1);lookAll(M,row(2,3,6),TEXT.console);put(M,'monitors',9,3,2,1);lookAll(M,['9,3','10,3'],TEXT.monitors);
 put(M,'radio',11,3);M.O['11,3']=look(TEXT.radio);put(M,'logdesk',1,5,2,1);hotAll(M,['1,5','2,5'],logSpot());
 put(M,'coffee',12,5);M.O['12,5']=look(TEXT.coffee);put(M,'rchart',12,6,1,1);M.O['12,6']=look(TEXT.chart);put(M,'chair',5,4,1,1,{walk:0});M.O['5,4']=look('The lockmaster\'s chair. It squeaks.');
 door(M,6,8,'lock',3,8,'down');
 M.npcs=folkOf(ph()===0?[{id:'ronnie',x:9,y:5,dir:'up'}]:[{id:'hennessey',x:3,y:4,dir:'up'}]);return M}

// ---- THE TOWBOAT, its main deck (24 x 12) ----
// The house's side along the top with the galley door (8, 2) and the stairs up to the pilothouse (17, 2); the steel deck
// rows 3-8, bitts, a winch and coiled line; the rail (row 9) with the gangway up to the lock at (12, 9); the push knees
// at the bow (left); the river below.
function buildTowboat(){const N=isNight(),M=blank('towboat','THE MISS LORRAINE',24,12,'b');M.alpha=.88;M.warm='#ffe0b0';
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
// the galley: Danny's footlocker (a door the Golden Years mark can open), the stove (the page can burn here), Brandt on day 2
function buildGalley(){const M=room('galley','GALLEY',12,8,'n',{warm:'#ffe0a8',alpha:.7});
 put(M,'gstove',1,3);M.O['1,3']={name:'STOVE',look:TEXT.stove,opts:()=>holderOf('side')?[{label:TEXT.burnOpt,run:burnSide}]:[]};
 put(M,'gsink',2,3);M.O['2,3']=look(TEXT.vsink);put(M,'gfridge',10,3);M.O['10,3']=look(TEXT.vfridge);
 put(M,'gtable',4,4,3,1);lookAll(M,row(4,4,3),TEXT.gtable);put(M,'crewlist',7,0,1,3,{walk:1});M.O['7,2']=look(TEXT.crew);put(M,'gtv',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.gtv);
 put(M,'portholes',2,0,4,3,{walk:1});lookAll(M,row(2,2,4),TEXT.porthole);
 put(M,'locker',1,5);M.O['1,5']=lockerSpot();
 door(M,5,7,'towboat',8,3,'down');
 M.npcs=folkOf(ph()===2?[{id:'brandt',x:8,y:5,dir:'left'}]:ph()===1?[{id:'wes',x:3,y:5,dir:'right'}]:[]);return M}
function buildPilot(){const N=isNight(),M=room('pilothouse','PILOTHOUSE',12,7,'w',{warm:'#e0f0e8',alpha:.86});
 put(M,'pwindows',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.swindow);
 put(M,'sticks',4,3,4,1);lookAll(M,row(4,3,4),TEXT.sticks);put(M,'radar',8,3);M.O['8,3']=look(TEXT.radar);put(M,'searchctl',3,3);M.O['3,3']=look(TEXT.searchlight);
 put(M,'pchair',6,4,1,1);M.O['6,4']=look(TEXT.chair);put(M,'charts',10,4);M.O['10,4']=look(TEXT.charts);
 door(M,6,6,'towboat',17,3,'down');
 M.npcs=folkOf(ph()===0?[{id:'brandt',x:2,y:4,dir:'right'}]:ph()===3?[{id:'brandt',x:5,y:4,dir:'right',talkAs:'asleep'}]:[]);
 M.npcs.forEach(n=>{if(n.talkAs==='asleep')n.talk=()=>said('Lyle Brandt, asleep in the pilot\'s chair with his boots on and the radio talking. An empty pint on the console. He doesn\'t wake.')});
 return M}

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

// ---- THE CHAMBER FLOOR: night 2, the finale area (20 x 15). Forty feet down in the drained lock: the lower gates weeping
// across the top (rows 0-2), the black walls each side (x 0-1, 18-19), mud and puddles, the crew of 1938 in two lines
// facing the gates and the Walking Boss calling the roll in front of them. Two rows in front of him (row 6, x 8-11) and
// talking to him ask Go in / Not yet. The way back up (the stairs, x 9-10 at the bottom) is never through his spot ----
function buildChamber(){const F=G.flags,M=blank('chamber','THE CHAMBER FLOOR',20,15,'u','night');M.alpha=.74;M.warm='#e8f0f8';M.drained=true;
 block(M,0,0,20,3);put(M,'chgates',0,0,20,3,{walk:1});lookAll(M,row(2,2,16),TEXT.gates);M.O['6,2']=M.O['13,2']=look(TEXT.culvert);
 block(M,0,0,2,15);block(M,18,0,2,15);put(M,'chwalls',0,0,20,15,{walk:1});lookAll(M,col(1,3,11).concat(col(18,3,11)),TEXT.wallFloor);
 block(M,0,14,20,1);open(M,9,14);open(M,10,14);put(M,'chstairs',8,13,4,2,{walk:1});
 for(const[x,y]of[[4,4],[14,11],[6,11],[15,5]]){put(M,'puddle',x,y,2,1,{walk:1})}M.O['4,11']=look(TEXT.puddle);
 const NP=[];
 if(!F.boss){NP.push(folk({id:'walkingboss',x:10,y:4,dir:'down'},bossAsk));
  [[4,7,'d1'],[6,7,'d2'],[13,7,'d3'],[15,7,'d1'],[5,9,'d3'],[7,9,'d2'],[13,9,'d1']].forEach(([x,y,id])=>NP.push(folk({id,x,y,dir:'up'},()=>said(TEXT.crewFloor))));
  if(!F.dannyOut)NP.push(folk({id:'danny',x:15,y:9,dir:'up'},()=>said(TEXT.dannyFloor)))}
 if(F.joe==='reached'){NP.push(folk({id:'joeu',x:7,y:12,dir:'up'},()=>said(TEXT.joeFloor)));if(F.dannyOut)NP.push(folk({id:'danny',x:6,y:12,dir:'right'},()=>said(TEXT.dannyOut)))}
 if(!F.boss&&!sideTaken()&&F.lateAt)NP.push(folk({id:'hennessey',x:12,y:12,dir:'up'},()=>said(TEXT.henFloor)));
 M.npcs=NP;
 M.warps['9,14']=M.warps['10,14']=async()=>{const r=await ask('',TEXT.outQ,TEXT.outOpts);if(r===0)await goTo('lock',10,15,'up');else{G.dir='up';await stepBack()}};
 M.onStep=async()=>{if(!F.boss&&G.y===6&&G.x>=8&&G.x<=11){held=[];await bossAsk()}};
 M.arrive=chamberArrive;
 return M}

const MAPS={main:buildMain,bar:buildBar,varga:buildVarga,lock:buildLock,control:buildControl,towboat:buildTowboat,galley:buildGalley,pilothouse:buildPilot,grain:buildGrain,chamber:buildChamber};

// ================= THE LOCK'S TWO VERSIONS (the shift store, spec 026) =================
// Not a reality shift: the lock fills and drains as locks do. Declared here so a save keeps which version is showing and
// the never-stranded check walks both. The doors are the same in both, so these are all ordinary links. Hub: Main Street,
// where the car is; the chamber floor is the last goal.
const SHIFTS={states:{lock:['a','b']},hub:'main',goals:['main','chamber'],exits:{},
 links:[['main','varga'],['main','bar'],['main','grain'],['main','lock'],['lock','control'],['lock','towboat'],['towboat','galley'],['towboat','pilothouse'],['lock','chamber']]};

// ================= THE CAR AND THE DAY =================
function carOpts(){const p=ph();
 if(p===0)return[{label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'lock',9,14,'up')}];
 if(p===1)return[{label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',39,10,'up',1)}];
 if(p===2)return[{label:TEXT.carOpt.wait2,run:waitNight2}];
 return[]}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setLock();await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'lock',4,24,'up')}
// resting costs time: the soft clock (spec 031)
async function restBar(){await fade(1);await play(TEXT.rest);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the car radio as day 2 turns. Right needs (`cofferdam` or `drowned`) and (`doors` or `report`); the half
// answer needs `sober` or `watch`. A wrong answer costs time and the lock's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('cofferdam')||has('drowned'))&&(has('doors')||has('report'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&(has('sober')||has('watch'))){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE LOCK, MAIN STREET AT NIGHT =================
// night 1: the drain, the crew walking up, Joe, then the cameo (an arc touch, once; a lead's first sighting ever rolls
// 0/1). Night 2: the crest, Joe on the wall, and the danger zone read by On guard or Pathfinder.
async function lockArrive(){const F=G.flags,p=ph();
 if(p===1&&!F.n1){F.n1=1;
  await cut('n1',async()=>{await play(TEXT.n1);await play(TEXT.n1b)});
  await horror(HORRORS.n1);clue('drowned',TEXT.cDrowned);await play(TEXT.joeN1);
  if(!F.cameo){F.cameo=1;const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
   await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';if(!L.a[k]){L.a[k]=1;await horror(HORRORS.cameo,{who:[L]})}}
  checkpoint()}
 if(p===3&&!F.n2){F.n2=1;await cut('n2',()=>play(TEXT.n2));if(!joeSafe())await said(TEXT.n2joe);else if(F.joe==='reached')await said(TEXT.joeDay2);
  if(F.deduce==='wrong'){await said(TEXT.n2wrong);for(const r of G.M.roamers||[]){const s=roamSt(r);s.st='alert';s.t=0}checkpoint();return}
  const L=lead();
  if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
   if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
  else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
   await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[4,22],[5,20],[6,18],[7,16],[8,14],[8,12],[8,11]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
  checkpoint()}}
// on the walls at night the fog hides you: a Loud fight still rolls Luck, with no penalty
async function lockCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
async function mainArrive(){const F=G.flags;if(ph()===1&&!F.n1m){F.n1m=1;await cut('n1m',()=>play(TEXT.n1main));checkpoint()}}
// night 1: the wet footprints (clue doors)
function printSpot(){const O=TEXT.printOpts,got=async()=>{await play(TEXT.printDo);clue('doors',TEXT.cDoors);checkpoint()},fail=()=>said(TEXT.printFail);
 return{name:'FOOTPRINTS',look:TEXT.prints,opts:()=>has('doors')?[]:[{use:'examine',label:O.examine,ok:got,fail},{use:'sweep',label:O.sweep,ok:got,fail},{use:'track',label:O.track,ok:got,fail}],used:()=>has('doors')}}
// night 1: the man with the brass tag at the towing office's door. Reading it starts the crew's fight (2 skulls, 24 HP)
async function crewAtDoor(){const F=G.flags;if(F.check)return;
 await said(TEXT.crewDoorLook);
 const r=await choose([TEXT.crewOpt,'Leave him be'],{cancel:true,title:'THE DROWNED MAN'});if(r!==0)return;
 // no checkpoint before the fight: a game over retries from before the tag was read
 await play(TEXT.crewTake);
 const b=await battle(['crew','crew2'],{story:true,intro:TEXT.crewIntro});if(b==='lose')return gameOver();
 F.check=1;await play(TEXT.crewDone);await pickup('check');clue('cofferdam',TEXT.cCofferdam);rebuild();checkpoint();
 if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
// the hidden hotspot (Mushrooms): the hand on the line under the cleat
async function readLine(){await play(TEXT.lineLook);await horror(HORRORS.line);if(!has('line')){clue('line',TEXT.cLine);checkpoint()}}
// night 2: the Lantern Box by the far floodlight, and the time book on the guide wall (it makes Identify on the boss free)
async function openBox(){await lanternBox('lock',['firstaid','salt','roadflare'],TEXT.boxLine);rebuild()}
async function takeBook(){if(has('timebook'))return;await play(TEXT.bookTake);clue('timebook',TEXT.cTimebook);checkpoint()}
// night 2: Joe on the land wall with his rifle. Reach him (Persuade, Empathy, or no roll with the right deduction) and he
// comes down with you; draw on him (public) and he goes in cuffs; leave him and he'll fire from round 7 of the boss.
async function joeNight2(){const F=G.flags;
 if(F.joe==='cuffed')return said(TEXT.joeCuffed);
 if(F.joe==='reached'){if(!F.joeWith){F.joeWith=1;await play(TEXT.joeWith);checkpoint()}else await said(TEXT.joeReached);return}
 await said(TEXT.joeLook);
 const O=TEXT.joeOpts,ok=lines=>async()=>{F.joe='reached';await play(lines);await play(TEXT.joeWith);F.joeWith=1;rebuild();checkpoint()},fail=()=>said(TEXT.joeFail),o=[];
 if(F.deduce==='right')o.push({label:O.quick,run:ok(TEXT.joeQuick)});
 o.push({use:'lean',label:O.lean,mod:joeMod,ok:ok(TEXT.joeLean),fail},{use:'calm',label:O.calm,mod:joeMod,ok:ok(TEXT.joeCalm),fail},
  {label:O.draw,run:async()=>{F.joe='cuffed';F.drew=1;await play(TEXT.joeDraw);rebuild();checkpoint();await overstepHere('public')}});
 await hotspot({name:'JOE',opts:o},'joe2')}
// the chamber floor's first look: the crew at muster (Shattering), and the crest if it's come
async function chamberArrive(){const F=G.flags;if(F.ch)return;F.ch=1;F.lateAt=late()?1:0;
 await cut('ch',async()=>{await play(TEXT.ch1);if(!sideTaken()&&late())await play(TEXT.chLate)});
 await horror(HORRORS.floor);rebuild();checkpoint()}

// ================= THE TOWING OFFICE, THE LOG, THE FOOTLOCKER =================
// day 2: Gideon Towing's front room, a scene at its door (Local chief: the file wants credentials)
async function towingOffice(){
 const got=async lines=>{await play(lines);clue('report',TEXT.cReport);checkpoint()};
 if(has('report')){await said(TEXT.towDone);return}
 await fade(1);await said(TEXT.tow0);
 const O=TEXT.towOpts,o=[];
 if(chief()){await said(TEXT.towChief);o.push({use:'creds',label:O.creds,ok:()=>got(TEXT.towDo),fail:()=>said(TEXT.towFail)},{use:'talk',label:O.talk,mod:-10,ok:()=>got(TEXT.towDo),fail:()=>said(TEXT.towFail)})}
 else o.push({use:'paper',label:O.paper,ok:()=>got(TEXT.towDo),fail:()=>said(TEXT.towFail)},{use:'talk',label:O.talk,ok:()=>got(TEXT.towDo),fail:()=>said(TEXT.towFail)});
 o.push({label:O.long,run:async()=>{addClock();await got(TEXT.towLong)}},{label:O.leave,run:async()=>{}});
 await hotspot({name:'GIDEON TOWING',opts:o},'towing',{scene:true});
 await fade(0)}
// the lock log: day 1 Ronnie watches you go through it (seen); night 1 and day 2 Hennessey's there and it takes a talk
function logSpot(){const F=G.flags,O=TEXT.logOpts;
 const got=async seen=>{await play(TEXT.logDo);clue('log',TEXT.cLog);checkpoint();if(seen&&!F.logSeen){F.logSeen=1;await play(TEXT.logSeen);await overstepHere('seen')}};
 return{name:'LOCK LOG',look:TEXT.logbook,opts:()=>{if(has('log'))return[];
  if(ph()===0)return[{use:'sweep',label:O.sweep,ok:()=>got(1),fail:()=>said(TEXT.logFail)},{use:'examine',label:O.examine,ok:()=>got(1),fail:()=>said(TEXT.logFail)}];
  return[{use:'talk',label:O.ask,mod:joeMod,ok:()=>got(0),fail:()=>play(TEXT.logNo)}]}}}
// the Lock Tender's photo wall: the 1938 crew
function photoSpot(){const O=TEXT.photoOpts,got=async()=>{await play(TEXT.photoDo);clue('cofferdam',TEXT.cCofferdam);checkpoint()};
 return{name:'PHOTOS',look:TEXT.photos,opts:()=>has('cofferdam')?[]:[{use:'records',label:O.records,ok:got,fail:()=>said(TEXT.photoFail)},{use:'sweep',label:O.sweep,ok:got,fail:()=>said(TEXT.photoFail)}]}}
// Danny's footlocker in the galley: padlocked. Whatever was kept from Golden Years opens it with no roll (spec 025, a
// door); without it, Melee Force it (seen by Wes), Craft Fix it, or cut it quietly with bolt cutters
function lockerSpot(){const F=G.flags,O=TEXT.lockOpts;
 const opened=async()=>{F.locker=1;await play(TEXT.lockOpen);clue('watch',TEXT.cWatch);checkpoint()};
 return{name:'FOOTLOCKER',look:()=>said(F.locker?TEXT.lockDone:TEXT.footlocker),opts:()=>{if(F.locker)return[];const o=[],by=keptBy();
  if(by)o.push({label:O.kept,run:async()=>{await said(TEXT.lockKept,{c:markCaseName(by)});await opened()}});
  o.push({use:'force',label:O.force,ok:async()=>{await opened();await said(TEXT.lockSeen);await overstepHere('seen')},fail:()=>said(TEXT.lockFail)},
   {use:'fix',label:O.fix,ok:opened,fail:()=>said(TEXT.lockFail)},{item:'bolt',label:O.cut,run:opened});
  return o},used:()=>!!F.locker}}
// the page to the galley stove (a fire in the case: the side's burned mark)
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-high-water.side-burned');await play(TEXT.burnDo);checkpoint()}

// ================= DAY 2: THE SIGNERS' TABLE, THE MOMENTS =================
// the human story fight (2 skulls), stopped by Persuade's Lean on them, Empathy's Calm (talk to Ronnie) or a Read
async function barArrive(){const F=G.flags;
 if(ph()===1&&!F.dotLine){F.dotLine=1;await play(TEXT.dotLine);checkpoint()}
 if(signersHere())await signScene()}
async function signScene(){const F=G.flags;if(!signersHere())return;
 await cut('sign',()=>play(TEXT.signQ));
 const talked=async lines=>{F.signers='talked';await play(lines);rebuild();checkpoint()};
 const O=TEXT.signOpts,lose=async()=>{await said(TEXT.signFail);await fightSigners()};
 await hotspot({name:'THE SIGNERS',opts:[
  {use:'lean',label:O.lean,ok:()=>talked(TEXT.signLean),fail:lose},
  {use:'calm',label:O.calm,ok:()=>talked(TEXT.signCalm),fail:lose},
  {use:'read',label:O.read,mod:-10,ok:()=>talked(TEXT.signRead),fail:lose},
  {label:O.fight,run:fightSigners},
  {label:O.leave,run:async()=>{await goTo('main',24,8,'down')}}]},'sign',{scene:true});
 if(!F.signers&&G.map==='bar')await goTo('main',24,8,'down')}
async function fightSigners(){const F=G.flags;
 EN.buck.acts=EN.merle.acts=EN.ronnie.acts={hit:runOrHit};
 const r=await battle(['buck','merle','ronnie'],{story:true,intro:TEXT.signIntro});if(r==='lose')return gameOver();
 F.signers='fought';await play(TEXT.signDone);rebuild();checkpoint();await overstepHere('public')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}
// the Duty moment (day 2, the control house): only if the signers' table was settled by talk or never met
const dutyHere=()=>ph()===2&&G.flags.signers!=='fought'&&!G.flags.duty;
async function dutyMoment(){const F=G.flags,m=holdersOf('Duty')[0]||lead();
 F.duty=1;F.reached=1;await playM(TEXT.dutyDo,m);for(const c of holdersOf('Duty'))await motivate(c);
 clue('log',TEXT.cLog);await pickup('logpage');await takeSide();rebuild();checkpoint()}
async function takeSide(){const F=G.flags;if(F.side)return;F.side='taken';await pickup('side');checkpoint()}
// the Revenge moment (day 2, the Varga kitchen): it costs time
const revengeHere=()=>ph()===2&&!G.flags.joe;
async function revengeMoment(){const F=G.flags,m=holdersOf('Revenge')[0]||lead();
 const r=await askNotYet(TEXT.revQ,[TEXT.revOpt,'Not yet']);if(r!==0)return;
 F.revenge=1;F.joe='reached';addClock();await playM(TEXT.revDo,m);
 for(const c of holdersOf('Revenge'))await motivate(c);rebuild();checkpoint()}

// ---- the people ----
async function talkHennessey(){const F=G.flags,p=ph(),H=TEXT.hen;if(!F.reached)await trigger('liar');  // he's hiding the page: a Paranoia trigger until he's reached
 if(!F.hen1){F.hen1=1;await play(H.first)}else if(F.reached)return play(H.reached);else await play(p===0?H.day1:p===1?H.night1:p===2?H.day2:H.night2);
 if(dutyHere()&&G.map==='control'){await said(TEXT.dutyQ);const r=await choose([TEXT.dutyOpt,'Not now'],{cancel:true,title:'HENNESSEY'});if(r===0)return dutyMoment()}
 if(F.side||!has('log'))return;
 const give=async()=>{await play(TEXT.sideAsk);await takeSide()};
 await hotspot({name:'HENNESSEY',opts:[{use:'read',label:TEXT.henOpts.side,mod:-10,ok:give,fail:()=>play(TEXT.sideNo)},{use:'talk',label:TEXT.henOpts.side,mod:-10,ok:give,fail:()=>play(TEXT.sideNo)}]},'hen')}
async function talkJoe(){const F=G.flags,p=ph(),J=TEXT.joe;
 if(p===2){if(revengeHere())return revengeMoment();return play(F.joe==='reached'?J.reached:J.day2)}
 if(p===1){if(!F.joeN1){F.joeN1=1;await play(J.n1more)}else await said(TEXT.joeNoN1);
  if(has('doors'))return;
  await hotspot({name:'JOE',opts:[{use:'read',label:TEXT.joeOptN1,mod:joeMod,ok:async()=>{await play(TEXT.joeDoors);clue('doors',TEXT.cDoors);checkpoint()},fail:()=>said(TEXT.joeNoN1)}]},'joe1');return}
 await play(J.day1)}
async function talkBrandt(){const F=G.flags,p=ph(),B_=TEXT.brandt;if(!F.confess)await trigger('liar');
 if(F.confess)return play(B_.told);
 await play(p===0?B_.day1:p===1?B_.night1:B_.day2);
 if(p!==2)return;
 const done=lines=>async()=>{F.confess=1;await play(lines);checkpoint()},no=()=>play(TEXT.brandtNo),O=TEXT.brandtOpts,o=[];
 if(has('line'))o.push({label:O.line,run:done(TEXT.confessLine)});
 if(has('watch')||has('log'))o.push({use:'lean',label:O.lean,ok:done(TEXT.confess),fail:no});
 if(has('watch')||has('log')||has('sober'))o.push({use:'read',label:O.read,mod:-10,ok:done(TEXT.confess),fail:no});
 if(o.length)await hotspot({name:'CAPT. BRANDT',opts:o},'brandt')}
async function talkWes(){const F=G.flags,p=ph(),W_=TEXT.wes;
 if(has('watch'))return play(W_.told);
 await play(p===2?W_.day2:W_.day1);if(p!==2)return;
 const give=async()=>{await play(TEXT.wesTell);clue('watch',TEXT.cWatch);checkpoint()};
 await hotspot({name:'WES',opts:[{use:'read',label:TEXT.wesOpts.read,ok:give,fail:()=>said(TEXT.wesNo)},{use:'talk',label:TEXT.wesOpts.talk,ok:give,fail:()=>said(TEXT.wesNo)}]},'wes')}
async function talkGus(){const p=ph(),G_=TEXT.gus;
 if(p===2&&has('doors'))return play(G_.told);
 await play(p===2?G_.day2:G_.day1);if(p!==2)return;
 const give=async()=>{await play(TEXT.gusTell);clue('doors',TEXT.cDoors);checkpoint()},mod=()=>chief()?-10:0;
 await hotspot({name:'GUS',opts:[{use:'talk',label:TEXT.gusOpts.talk,mod,ok:give,fail:()=>said(TEXT.gusNo)},{use:'read',label:TEXT.gusOpts.read,mod,ok:give,fail:()=>said(TEXT.gusNo)}]},'gus')}
async function talkIrene(){const F=G.flags,I=TEXT.irene;
 if(isNight())return play(I.night);
 if(!F.irene1){F.irene1=1;await play(I.first)}else await play(I.more);
 if(has('sober'))return;
 await hotspot({name:'MRS. VARGA',opts:[{label:TEXT.ireneOpt,run:async()=>{await play(TEXT.ireneTell);clue('sober',TEXT.cSober);checkpoint()}}]},'irene')}
async function talkDot(){const p=ph(),D=TEXT.dot;await play(isNight()?D.night:p===2?D.day2:D.day1);
 if(has('cofferdam'))return;
 const give=async()=>{await play(TEXT.dotTell);clue('cofferdam',TEXT.cCofferdam);checkpoint()};
 await hotspot({name:'DOT',opts:[{use:'talk',label:TEXT.dotOpts.talk,ok:give,fail:()=>said(TEXT.dotNo)},{use:'read',label:TEXT.dotOpts.read,ok:give,fail:()=>said(TEXT.dotNo)}]},'dot')}
async function talkSkeeter(){const F=G.flags;await play(F.sk1?TEXT.skeeter.more:TEXT.skeeter.day);F.sk1=1;if(F.shrooms)return;
 const get=async()=>{F.shrooms=1;await play(TEXT.shrooms);await pickup('shrooms');checkpoint()};
 await hotspot({name:'SKEETER',opts:[{use:'talk',label:TEXT.skeeterOpt,ok:get,fail:()=>play(TEXT.skeeterNo)},{item:'cash',label:TEXT.skeeterCash,run:get}]},'skeeter')}
async function talkRonnie(){const p=ph(),R_=TEXT.ronnie;await play(isNight()?R_.night:p===2?R_.day2:R_.day1)}
const TALK={hennessey:talkHennessey,joe:talkJoe,brandt:talkBrandt,wes:talkWes,gus:talkGus,irene:talkIrene,dot:talkDot,skeeter:talkSkeeter,ronnie:talkRonnie,
 buck:()=>play(TEXT.buck),merle:()=>play(TEXT.merle)};

// ================= THE CHAMBER FLOOR AND THE BOSS =================
// The boss waits for you (Gameplay loop; play.md): Go in / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===6)StudioMove.place(G,G.x,7,'down')}
// The Walking Boss (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 62 HP; −8 if Brandt confessed,
// −8 if Hennessey was reached, −6 if Joe came down (Danny steps out of the line); Sunrise Service's ending moves it a step
// (6) either way. The cut never passes 40% (Combat numbers). 55% to hit; the pike pole (5), roll call (2: one agent loses
// their next turn unless they pass POW × 5), the crew turns (1: all, SAN 0/1). Phase 2 at half: +5% to hit, the river in
// through the culverts at everyone, and it mends 10 unless Brandt confessed or Hennessey was reached. From round 7, if
// Joe still has his rifle, he fires from the wall. The time book (night 2), the hand on the line (High), or the right
// deduction make Identify free.
const BOSS_HP={base:62,confess:8,reached:8,joe:6,step:6,heal:10,shotAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 const joe=F.joe==='reached',confess=!!F.confess,reached=!!F.reached;
 await cut('boss',async()=>{await play(TEXT.boss1);if(joe&&!o.noEnd){await play(TEXT.bossJoe);F.dannyOut=1}if(confess)await said(TEXT.bossConfess);if(reached)await said(TEXT.bossReached);
  if(F.lateAt&&!sideTaken())await play(TEXT.bossLate);if(!F.joe)await said(TEXT.bossJoeGone)});
 if(joe){F.dannyOut=1;rebuild()}
 checkpoint();
 const E=EN.walkingboss;
 E.moves=[['hit',5],['roll',2],['crew',1],['flood',0]];
 E.acts={hit:async e=>{await shotTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  roll:async e=>{await shotTick();await rollCall(e)},
  crew:async e=>{await shotTick();await bsay(TEXT.crewTurns,1200);await horror({spec:['0','1'],label:TEXT.crewTurns.replace(/\.$/,''),kind:'unnatural'})},
  flood:async e=>{await shotTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{flood:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(confess||reached){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=sunStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(confess?BOSS_HP.confess:0)+(reached?BOSS_HP.reached:0)+(joe?BOSS_HP.joe:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['walkingboss'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('timebook')||has('line')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:walkingboss'))G.fs.ident.push('en:walkingboss');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// roll call: one agent, POW × 5 bites it back, or they answer "Here" and lose their next turn
async function rollCall(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(fillT(TEXT.rollCall,{t:t.name,'t@':t}),1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.rollOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.rollFail,{t:t.name,'t@':t}),1300)}
// from round 7, Joe still on the wall with his rifle fires on the pilothouse (once a fight)
async function shotTick(){const F=G.flags;if(F.joe||F.brandtShot||Bt.used.shot||Bt.round<BOSS_HP.shotAt)return;
 Bt.used.shot=1;F.brandtShot=1;for(const l of TEXT.shot)await bsay(l,1300);await horror(HORRORS.shot)}
window.hwBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// An open case: the agents came with badges. A climb plays its line, then the step's scene: Chief Keck's cruiser behind
// the car (Local chief: the towing office wants credentials, Gus wants a reason), Big Hat's call (Agency call), and the
// clean-up crew at the next area change. Hennessey calls the chief off once (the lockmaster intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('hennessey')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
 await stepScene()}
async function stepScene(){
 const F=G.flags,s=stepName();
 if(s==='Local chief'&&!F.chief){F.chief=1;await play(TEXT.chief)}
 if(s==='Agency call'&&!F.call){F.call=1;await play(TEXT.call)}
 if(s==='Federal agents')F.fedsDue=1;
 checkpoint()}
async function onArea(){await feds(TEXT,play)}

// ================= ENDING =================
// worst: the crest had come (the soft clock at 3 or more when the team reached the chamber floor) and Hennessey still had
// his page. clean: the Walking Boss broken, Joe never fired, Brandt confessed, the page out of Hennessey's hands, the clock
// under 3, no agent lost this case, overstepping below Agency call. costly: any other way. (The case file says what each
// means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const brandtSaved=()=>G.flags.brandtShot?0:1;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&!sideTaken())return'worst';
 return(!F.brandtShot&&F.confess&&sideTaken()&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:brandtSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,signers:F.signers||null,duty:!!F.duty,reached:!!F.reached,revenge:!!F.revenge,confess:!!F.confess,joe:F.joe||null,shot:!!F.brandtShot,drew:!!F.drew,
   side:F.side||null,locker:!!F.locker,clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);
 if(F.brandtShot)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(F.brandtShot?TEXT.dawnShot:F.joe==='cuffed'?TEXT.dawnCuffed:TEXT.dawnJoe);
 if(!F.brandtShot)await said(F.confess?TEXT.dawnConfess:TEXT.dawnNoConfess);
 if(label==='worst')await said(TEXT.dawnWorst);else await said(F.reached||sideTaken()?TEXT.dawnHen:TEXT.dawnHenNot);
 await said(TEXT.dawnDot);
 // the People mark (spec 025): the lockmaster got out from under the page, or didn't
 setMark(sideTaken()&&label!=='worst'?'s2-high-water.saved':'s2-high-water.lost');
 G.rescued=brandtSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays at the boat ramp's picnic shelter, the briefing's place. The clues the card counts, Big Hat's lines by ending
// and about the choices, the cover stories (2 with a skill, the weak Luck one, Clean books'), and the lines after the
// case's things are bagged. Sorting the page sets its Evidence mark (debrief.js sorted).
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['drowned','doors','report','sober','log','watch','cofferdam','timebook','line'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.shot)out.push(DB.shot);if(c.duty)out.push(DB.duty);if(c.revenge)out.push(DB.revenge);if(c.drew)out.push(DB.drew);if(c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.signers==='fought')out.push(DB.fought);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Fella you zip-tied in that bar says he\'s a mate on a towboat. He says it like it should mean somethin\' to me.']],
 end:[TEXT.coaster],
 stories:[{name:DB.report,skill:'Bureaucracy',verb:'file it',pass:DB.reportPass,get mod(){return has('report')?10:0}},
  {name:DB.debris,skill:'Persuade',verb:'sell it',pass:DB.debrisPass,get mod(){return G.flags.confess?10:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{side:[TEXT.filedSide],check:[TEXT.filedCheck],logpage:[TEXT.filedLog]},
 // the page's Evidence mark, by how it was sorted (hidden or bagged; burned is set at the galley stove)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-high-water.side-hidden');else if(bagged.includes('side'))setMark('s2-high-water.side-bagged')}
};

// ================= OPENING (Big Hat's briefing at the boat ramp's picnic shelter) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const kb=keptBy(),sb=markFrom('s2-sunrise-service.end-clean')||markFrom('s2-sunrise-service.end-worst');
  if(kb)await play([TEXT.briefMark.kept],{c:markCaseName(kb)});
  else if(sb)await play([sunStep()<0?TEXT.briefMark.sunClean:TEXT.briefMark.sunWorst],{c:markCaseName(sb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.HWA.ramp});
 G.flags.ph=0;setLock();G.mode='world';goMap('main',39,10,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the briefing's edges: +10% Search (the lock) and +10% Bureaucracy (the accident) all case (field.js asks the case
// through registerCase rollMod)
const rollMod=(m,skill)=>(skill==='Search'&&intelOn('lock')?10:0)+(skill==='Bureaucracy'&&intelOn('accident')?10:0);

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (high-water-art.js) and the boss's (high-water-battle-art.js).
// sprite/spriteSize: battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets its ending, the page's fate (hidden, bagged or burned) and a People mark (the lockmaster got
// out, or didn't); reads what was kept in Golden Years (a door) and how Sunrise Service ended (the boss). It plays start
// to finish with none of them.
registerCase({id:'high-water',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.HWA&&window.HWA.ramp},
 marks:{sets:[{id:'s2-high-water.end-clean',ending:'clean'},{id:'s2-high-water.end-costly',ending:'costly'},{id:'s2-high-water.end-worst',ending:'worst'},
  's2-high-water.side-hidden','s2-high-water.side-bagged','s2-high-water.side-burned','s2-high-water.saved','s2-high-water.lost'],
  reads:['s2-golden-years.kept','s2-sunrise-service.end-clean','s2-sunrise-service.end-worst']},
 shifts:SHIFTS,
 portraits:name=>window.HWA.portraits[name]||(name==='THE WALKING BOSS'&&window.HWB?window.HWB.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.HWB?HWB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.HWB?HWB.size(k):[24,24],
 backdrop:(p,o)=>window.HWB?HWB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
