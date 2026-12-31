// Black Lantern · cases/phase-four.js
// CASE: Phase Four (FILE 11), Brightwater Meadows, a new subdivision on old ranch land outside Boise, Idaho, in late
// August under wildfire smoke (spec 032). Season 2, regular slot R5. A quiet case: the agents come as buyers touring the
// model home.
// Part A (Dec 3, 2026): the card, every map (Brightwater's streets with Phases 1 to 3, the entrance sign, the retention
// pond and the mailbox kiosk; the model home and its sales office in the garage, by day; the Okafor house and Ada's room;
// three neighbors' houses, the Castillos' kitchen, the Lindgrens' garage and the Dobbses' living room; Phase 4's dirt
// cul-de-sac with its framed houses and construction trailer; the house on Phase 4, by night, reached only through the
// doors; and the county records office, by day), the townsfolk on the map and in the dialog box, and Big Hat's own
// briefing place.
// Part B (Dec 3, 2026): the story, written from the secret case file (games/black-lantern/story/cases/phase-four.md):
// the briefing, every scene, the clues and the deduction, the wrong doors' real triggers and the door the case leaves
// behind, the two story fights, Phase 4's danger zone on the last night, the finale area and its boss, the case's items,
// overstepping, the debrief, and the marks it sets and reads.
// Art is cases/phase-four-art.js (window.PFA) and its battle art cases/phase-four-battle-art.js (window.PFB), loaded right
// after this file. Needs engine.js, field.js, shifts.js and creep.js first. The whole file sits in one function so its
// names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. Tour the model home, meet the Okafors, walk Brightwater. The car on Meadowlark Way waits for evening.',
  night1:'Night 1. The Okafor house after dark. Mind Ada\'s closet. The car calls it a night.',
  day2:'Day 2. {n} of 3 clues. The county records, the sales office, Phase 4 by daylight.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the car waits for the last night.',
  night2:'Night 2. Every door in Brightwater goes one place tonight. Ada\'s at that table.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · THURSDAY','NIGHT 1 · THURSDAY','DAY 2 · FRIDAY','NIGHT 2 · FRIDAY'],
 // ---- the briefing: a display motorhome on an RV lot after hours ----
 open1:'THURSDAY · 9:40 AM · AIR QUALITY: UNHEALTHY',
 open2:'A text from an unlisted number: "RV LOT. EXIT 44. THE ONE WITH THE BALLOONS."',
 brief:['An RV dealership off the interstate, not open yet. Balloons tied to every mirror. Inside the biggest motorhome on the lot, the seats are still in plastic.',
  ['BIG HAT','Agent {code}. Sit. Don\'t peel the plastic. They count.'],
  ['BIG HAT','Brightwater Meadows, Idaho. New houses on old ranch land. Four floor plans, nine hundred families, one HOA.'],
  ['BIG HAT','Folks open a pantry and come out in a neighbor\'s kitchen. Fella went out his garage and came in through the next man\'s.'],
  ['BIG HAT','Little girl named Ada Okafor, nine, goes in her closet and comes out in a house on Phase 4. Phase 4 is dirt. There ain\'t a house on it.'],
  ['BIG HAT','There\'s a family out there waitin\' supper on her. She calls the lady Mom.']],
 briefMark:{gyClean:['BIG HAT','You cut that thing off short in {c}. Whatever\'s walkin\' this one might\'ve heard.'],
  gyWorst:['BIG HAT','{c} went bad. Things like that eat. This one might be fat. Mind yourself.'],
  hwSaved:['BIG HAT','Somebody you got out of {c} called me last night. Dreamed about streets laid out in the dirt by a lake that ain\'t there. Said a name. I wrote it down.'],
  hwLost:['BIG HAT','Somebody you didn\'t get out of {c} has been makin\' phone calls. To Brightwater. Mind the mother.']},
 intel:[
  {id:'doors',label:'The doors',answer:['Every house out there is one of four plans. Same door, same place, every house.','When a door goes wrong, look where it goes. It ain\'t random. Nothin\'s random that bad.'],
   note:'Four floor plans. A wrong door goes somewhere on purpose. (+10% Search this case.)'},
  {id:'ada',label:'Ada',answer:['Nine. New school. Folks fightin\' about money, from the sound of it.','Kids that age tell you everything if you don\'t ask. Don\'t ask. Listen.'],
   note:'Ada Okafor, nine. Listen more than you ask. (+10% Empathy with Ada and her mother.)'},
  {id:'builder',label:'The builder',answer:['Meridale Homes. Sales office says it\'s a settlin\' issue.','Settlin\' don\'t open a door on another man\'s kitchen. Look at their paper. And the county\'s.'],
   note:'Meridale Homes says the doors are settling. Look at their paper, and the county\'s. (+10% Bureaucracy this case.)'},
  {id:'phase4',label:'Phase 4',answer:['Fella called a state hotline five times this week and hung up four. Fifth time he got me.','Didn\'t give a name. Works out on that site. He\'ll stick his neck out for you once.'],
   note:'Somebody on the Phase 4 site called it in. He\'ll cover for one mistake.'}],
 brief2:[['BIG HAT','You\'re buyers. Smile at the granite. Ask about the HOA.'],
  ['BIG HAT','Shut the doors. Keep that girl on this side of \'em. And get the truth about Phase 4 out of the builder while you\'re there.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'PHASE FOUR. Walk Brightwater with A. Phase 4 is east, where the road turns to dirt. The car on Meadowlark Way moves the day along. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car. A film of ash on the windshield already.',
 carOpt:{wait1:'Wait for evening at the Okafors\'',sleep:'Call it a night',wait2:'Wait for the last night',county:'Drive to the county records office',rest:'Sit in the car with the air on (time)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for evening at the Okafors\'?',wait1Close:'The model home and the sales office close for the night.',
 wait1:['The sun goes down red behind the smoke. Every porch light in Brightwater comes on at once, the same pale light.','Rachel Okafor asked you to dinner. She set two extra places.'],
 sleepQ:'Call it a night?',sleepClose:'The Okafors\' night is over.',
 sleep:['You sleep at a motel by the interstate. The air conditioner smells like a campfire.','Morning comes up orange. Ash on the car again.'],
 sleepLate:'Ada came back through her closet at four in the morning. Rachel found her asleep on the floor of it, smelling of pot roast.',
 wait2Q:'Wait for the last night?',wait2Close:'The county records office and the sales office close, and won\'t open again by day.',
 wait2:['The sprinklers come on all over Brightwater at dusk, all at the same moment.','Out on Phase 4, one house is lit. Every window.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Brightwater has more to say.',
 rest:['You sit in the rental with the engine running and the air on high. The smoke goes by outside like weather.','When you look up, the shadows have moved across the street.'],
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
 pondEdge:'The pond\'s edge. The sod\'s soaked from the sprinklers, and something pale is coming up in it.',
 pondShroom:['Little white mushrooms in the wet sod, in a ring. You pick a handful.'],
 pondHigh:['The pond doesn\'t stop. It goes on past the berm, past the hills, flat and grey to the edge of the smoke. A lake.','On the far shore, towers. A city. It was always going to be there.','On the near bank, close enough to hit with a stone, a tall man in a long coat bends to a surveyor\'s transit on three legs, and sights on you through it.','He straightens up. He writes something down.'],
 cAgent:'At the pond, High: a lake that isn\'t there, a city on its far shore, and a tall man at a transit on the near bank, surveying you.',
 agentH:'A man with a transit',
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
 okTable:'The dining table. A stack of mortgage papers under a fruit bowl. The top one says FINAL NOTICE in red, and somebody turned it face down.',
 okSofa:'A new sofa, still smelling of the store.',
 okTV:'The TV. A wildfire map on the news, red creeping in from the west.',
 okWindow:'A window on the backyard. A fence, dirt, and one young tree.',
 okStove:'The stove. Something in a pot, keeping warm.',
 okSink:'The sink.',
 okFridge:'The fridge. A school calendar, a dentist\'s card, a drawing of a house with every window lit.',
 adaBed:'Ada\'s bed. A stuffed horse sitting on the pillow, facing the closet.',
 adaBedEmpty:'Ada\'s bed, the covers thrown back. The stuffed horse is face down on the floor by the closet.',
 adaBedNone:'Ada\'s bed, the covers thrown back.',
 horseOpt:'Take her horse',horseDo:'A stuffed horse, one ear chewed soft. It smells like her shampoo. You tuck it under your arm.',
 adaDesk:'A little desk covered in drawings. Houses, mostly. Lots of windows.',
 adaWindow:'Ada\'s window. Smoke, and the dirt where Phase 4 begins.',
 closet:'Ada\'s closet. Clothes, a sleeping bag, shoes in a row.',
 closetNight:'Ada\'s closet. The bifold door\'s open a crack, and there\'s light under it, too bright and too yellow, and the smell of pot roast.',
 dollhouse:'A dollhouse. Two stories, a garage, beige. Every light in it is painted on.',
 adaPoster:'A poster of horses.',
 drawSweep:['Under the horse drawings, a stack she keeps face down. The same house in every one: a finished house on a dirt street, every window yellow.','Inside it, a table with five chairs. A tall pale lady with no face drawn in, just a smile. Over her, in purple marker: MOM.','The last one is Ada at the table. Her chair has a name on it. She spelled it carefully: HATTIE.'],
 cAda:'Ada\'s been going through her closet into a finished house on Phase 4 since August. A family waits supper for her there. She calls the woman Mom.',
 drawH:'MOM, in purple marker',
 // ---- the neighbors ----
 cKitchen:'The Castillos\' kitchen. Everything matches.',
 cTable:'The kitchen table. A pie on a cooling rack.',
 cFridge:'The fridge. A HOA newsletter under a magnet.',
 cWindow:'A window over the sink. The house next door, close enough to touch.',
 gCar:'Gary Lindgren\'s car. Waxed.',
 gBench:'A workbench. Every tool on its outline on the pegboard.',
 gPeg:'A pegboard, every tool hung on its painted outline. The hammer\'s outline is empty.',
 gFridge:'A garage fridge. Beer and bait.',
 gMower:'A lawn mower, cleaner than most kitchens.',
 gDoorIn:'The door into the house. Two steps up.',
 dSofa:'A sofa with throw pillows nobody\'s allowed to throw.',
 dChair:'An armchair. A cat-hair roller on the arm.',
 dSigns:'Signs on the wall: GATHER. HOME. BLESSED. Another: WELCOME, NEIGHBOR.',
 dCloset:'The hall closet.',
 dTV:'The TV, muted. A home show.',
 // caught coming out of somebody's pantry
 caught:{castillo:[['MARISOL','...Ay. You came out of my pantry.']],lindgren:[['GARY','Whoa. Whoa! That\'s my house door. Where\'d you come from?']],dobbs:[['PATTY','Oh! Oh my GOD. Pumpkin, don\'t bark. Who are you people?']]},
 caughtOpt:'"They\'re all the same house!"',caughtOk:'They laugh, a little too long. Everybody in Brightwater\'s been turned around this summer.',caughtFail:'They don\'t laugh. They get their phone out. By supper the HOA group text knows your faces.',
 okCaught:[['RACHEL','...It does that.'],'She doesn\'t look up from the dishes.'],
 // ---- the model home and the sales office ----
 mSofa:'A sectional nobody has ever sat on. A throw blanket folded into a triangle.',
 mIsland:'The kitchen island. A bowl of plastic lemons.',
 mStairs:'The staircase. A velvet rope across it: MODEL · PLEASE DON\'T GO UP.',
 mArt:'A framed print: LIVE · LOVE · BRIGHTWATER.',
 mDoor:'The door to the garage.',
 mWindow:'A big window, the blinds tilted just so.',
 sDesk:'The sales desk. A bowl of mints, a laptop, and a nameplate: COURTNEY VANCE · NEW HOME SPECIALIST.',
 sPlat:'The plat map. Phases 1 to 3 colored in, Phase 4 in pencil. Little SOLD stickers on most of the Phase 4 lots.',
 sSamples:'A board of finish samples: GREIGE, MUSHROOM, OYSTER, OATMEAL.',
 sCookies:'Free cookies, and coffee in a pump thermos.',
 sModel:'A scale model of Brightwater under plexiglass. Tiny trees, tiny cars. Phase 4 is tiny houses too, all finished.',
 sRack:'A rack of brochures: THE ASPEN, THE BIRCH, THE CEDAR, THE DOGWOOD.',
 sDoor:'The door into the model home.',
 laptopCrack:['Her password is on a sticky note under the mint bowl. Of course it is.','A spreadsheet: PH4 DEPOSITS. Thirty-one names, fifteen thousand each. And an email from B. Sayer, forwarded to the whole sales team in June: "County denied PH4 final. Water. KEEP SELLING. Do not discuss with buyers."'],
 // ---- Phase 4 ----
 frame:'A house in bare framing. You can see straight through it.',
 frameNight:'A house in bare framing, black against the smoke.',
 wrap:'A house in white wrap. Window holes, no windows.',
 slab:'A slab. Pipes sticking up where a kitchen will be.',
 lot:'A lot of bare dirt at the head of the cul-de-sac. Survey flags, and a stake sign: SOLD.',
 p4house:'A house. Finished. Lawn, porch, curtains, and every light on.',
 p4door:'The front door is locked. Through the glass, a hall, and dinner on a table.',
 p4doorOpen:'The front door stands open. Warm light and the smell of supper come out onto the dirt.',
 trailer:'The construction trailer. HARD HATS REQUIRED.',
 trailerShut:'The construction trailer. A padlock on the door.',
 trailerDay:'Locked. The site manager\'s in and out. Mostly out.',
 trailerIn:'The trailer, empty. Brent left his coffee. Plans on the table, a filing box, a desk.',
 john:'A portable toilet. No.',
 lumberT:'A stack of lumber, banded, waiting.',
 sawT:'A sawhorse with a sign: NO TRESPASSING · SITE UNDER VIDEO.',
 fence:'Orange safety fence, sagging between its posts.',
 dumpsterT:'A dumpster full of offcuts and drywall scraps.',
 flags:'Survey flags in a row, marking where somebody\'s lot will be.',
 roadSign:'A brand new street sign on a dirt street: SAGE HEN COURT.',
 hillsT:'The hills. Brown and dry, smoke lying in the low places.',
 back:'The dirt road back to the finished streets.',
 heap:'A raw heap of dirt and roots pushed up against the orange fence. Bulldozer tracks. A dead tree\'s limbs stick out of it.',
 heapSweep:['You dig with your hands where the dirt\'s loosest. Roots, a fence picket, wire.','Then a board, grey and split, with letters burned into it: VALE · 1897 · WAITING ON THE TOWN.','Under it, something wrapped in what used to be a quilt. You stop digging.'],
 heapExam:['The bulldozer pushed from the head of the cul-de-sac to here. A cottonwood, the stump torn out by the roots. Pickets from a little fence. A grave board, face down.','And bone, old and brown, in the dirt at the bottom of the cut. More than one person.'],
 cGraves:'A fenced pioneer grave stood under a cottonwood at the head of Sage Hen Court: VALE · 1897. Meridale bulldozed it into the south berm in April and told nobody.',
 gravesH:'VALE · 1897',
 monument:'A squared grey stone set flush in the dirt by the curb, older than everything around it. Fresh orange paint on its top.',
 monumentDone:'The old stone. H · L1 B1 · 1895. The paint\'s been scraped off.',
 monSweep:['You scrape the survey paint off with a key. Under it, chiseled deep: H · L1 B1 · 1895.','Lot one, block one. Somebody set this stone a hundred and thirty years ago, and somebody this spring set a whole street on it.'],
 monRead:['A townsite monument. Real ones were cut like this in the 1890s: the town\'s letter, the lot and block, the year.','H. A town nobody\'s heard of. Lot one, block one: the first lot it ever sold.'],
 cMonument:'An 1895 townsite monument at the head of Sage Hen Court: H · L1 B1 · 1895. Meridale\'s survey crew set Phase 4 on it. Something walks the lot lines at night.',
 chainLook:'Out in the dark between the frames, two men in long dusters walk apart with a chain stretched between them, slow, measuring.',
 chainIntro:'The chainmen turn around. They\'ve measured you!',
 chainDone:['They fall apart along the chain, link by link, into dust and rusted iron. The chain lies in the dirt, sixty-six feet of it, pointing at the house.'],
 // ---- the trailer and Brent's men (day 2) ----
 trailerQ:['The trailer door bangs open. A man in a Meridale polo and very clean boots comes down the steps, a framer on either side of him.',['BRENT','Brent Sayer, Meridale Homes. Courtney says you\'re buyers. Buyers don\'t walk a closed site.'],['BRENT','You\'re from the county. Or you\'re from a lawyer. Either way, you\'re trespassing. Duane.']],
 trailerOpts:{lean:'Lean on them',calm:'Talk to Brent, not them',read:'Read the room',badge:'Show a badge',fight:'Stand your ground',leave:'Back off'},
 trailerLean:['You tell Duane what a site gets like when a state archaeologist shows up and everybody on it gets deposed.','Duane looks at Brent. Luis puts the pry bar down.',['DUANE','I\'m on lunch, Brent.']],
 trailerCalm:['You don\'t look at the framers. You look at Brent and ask him how much he\'s got riding on Phase 4.','He laughs. Then he doesn\'t. He looks at the dirt street like it owes him money.',['BRENT','...Go on, guys. It\'s fine.'],['BRENT','I\'ve got a call with the bank.'],'He gets in his truck and drives off with the trailer door open.'],
 trailerRead:['Nobody here wants this. Duane\'s got a kid starting kindergarten. Luis has been paid late twice.','You give them a reason to go. They take it. Brent goes too, on his phone, very fast.'],
 trailerBadge:['You show Brent a badge. Not a real one. Real enough.','He gets very polite. The framers leave without being asked.',['BRENT','...I\'ll be at the sales office.'],'By supper the whole site knows the government\'s on Phase 4.'],
 trailerFail:'Duane hefts his framing hammer. That\'s that.',
 trailerIntro:'Brent\'s men come at you!',
 trailerDone:['Brent\'s truck is gone in a cloud of dust before Luis hits the ground. Duane sits in the dirt holding his wrist.','Up on the hill, a framer on a roof has his phone out.'],
 trailerOpt:{sweep:'Go through the filing box',paper:'Read the desk papers'},
 trailerSweep:['A work order in the filing box, from April. SAGE HEN CT · CLEAR & GRUB · REMOVE TREE, FENCE, MARKER. NO PHOTOS. NO CREW. Signed: R. Meridale.','Stapled to it, a printout from the state: REPORTING HUMAN REMAINS ON PRIVATE LAND. Somebody circled "stop work" and wrote "NO" next to it.'],
 trailerPaper:['A letter from the county on the desk, from June, coffee rings on it. PHASE 4 FINAL PLAT · DENIED. Insufficient water right for forty-one additional lots.','Under it, a deposit ledger. Phase 4 lots, sold since June. Eleven of them.'],
 // ---- the house on Phase 4 ----
 hTable:'A dinner table, set. Five places. Steam off the dishes.',
 hTableBook:'A dinner table, set. Five places. Steam off the dishes. By the father\'s plate, a book bound in yellow cloth.',
 hChair:'A chair pulled out, waiting. Somebody carved a name into its back: HATTIE.',
 hStove:'The stove. Everything on it is ready.',
 hSink:'The sink. Clean.',
 hFridge:'The fridge. Nothing on it at all.',
 hPhotos:'Frames on the wall. The photos in them are too pale to make out.',
 hWindow:'A window. Outside, only the dark and the bare frames.',
 hCloset:'The closet door you came in by.',
 hFront:'The front door. It won\'t open.',
 hFrontOpen:'The front door, open on the dirt street and the dark.',
 hLamp:'A lamp. The light is very bright and very yellow-white.',
 hBible:'A lamp table. A family Bible, heavy as a brick, with a ribbon in it.',
 hBack:'The back door. Through its window, bare dirt, survey flags, and a man standing very still at the far corner of the lot.',
 hBackShut:'The back door. It doesn\'t open. Through the window, only dark.',
 photoSweep:['You lean close to the frames. Tintypes. A family in their Sunday best, stiff as boards.','A man with a beard, a woman with her hair pulled back, a boy, an old woman in black. A space where a girl should stand: the plate\'s been scraped, just her.','On the back of one, in pencil: AMOS, MERCY, THOMAS, MOTHER RUTH, HATTIE · OHIO · 1896 · BEFORE THE TOWN.'],
 bibleRead:['The family register in the front of the Bible. VALE. Births in Ohio, back to 1801.','Deaths, in two different hands. Hattie Vale, aged nine years, of the diphtheria, at Mountain Home, Sept. 30, 1896. "Two days short."','Then, in pencil, shaky: Ruth. Thomas. Amos. January 1897. The last line isn\'t finished. "Waiting on the'],
 cVales:'The family at the table are the Vales, who bought Lot 1 in 1896 and died on it in January 1897 waiting for a town that was never built. Their Hattie, nine, died on the way. They still set her place.',
 kitchenExam:['The counter\'s got a chip in the corner shaped like Idaho. You\'ve seen that chip. It\'s Marisol Castillo\'s counter.','On the stove, a pie with five slices cut. Gary Lindgren\'s hammer is on the windowsill. The sofa in the next room is the Okafors\', store tags and all.'],
 kitchenSweep:['Nothing in this kitchen came with it. The mixer\'s got a CASTILLO label maker sticker. A hammer on the sill has LINDGREN on the handle in marker.','This house doesn\'t have rooms. It has everybody else\'s.'],
 cRooms:'The odd doors are the door in the same place in the same floor plan. The house on Phase 4 has no rooms of its own: its kitchen is the Castillos\', its sofa the Okafors\', Gary\'s hammer is on its sill.',
 bookOpt:'Take the book without reading it',
 bookDo:['You close it without looking. You look. One line, before you can stop yourself. Something about a lake, and the shadows lengthening.','You put it under your arm. Folded in the back: a prospectus. HALI · A CITY ON THE LAKE · LOTS FROM $40.','Amos Vale watches you take it. He doesn\'t stop you. He looks almost relieved.'],
 bookH:'One line of the play',
 bookGone:'The table, five places. Where the book was, a clean square on the cloth.',
 burnOpt:'Burn the book',burnQ:'Put the book on the burner and turn it up? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['It doesn\'t burn like paper. It burns like a town going up, block by block, street by street, until it\'s only the plat.','Then it\'s ash. The burner goes out on its own.','At the table, Mercy Vale bows her head, like grace.'],
 // ---- the Vales ----
 n1house:['The house is warm and bright and smells like pot roast. Every lamp is on.','At the table sit a bearded man, an old woman in black and a boy, very straight, very still, napkins in their collars. Their faces are smooth and pale as candle wax. No eyes. Just the shape of kind.','At the end of the table, swinging her feet, Ada Okafor is telling them about her school.'],
 n1house2:['A tall woman in a long dress and an apron comes from the kitchen with a gravy boat. Her face is smooth too. She smiles with the whole shape of it.',['MRS. VALE','Oh. Company. Sit, sit. There\'s plenty.'],['MRS. VALE','We\'re only waiting on Hattie to sit down.']],
 n1H:'A family at a table, waiting',
 n2house:['The house again, warmer, brighter. The table\'s pulled out further. A sixth chair has come from somewhere.','Ada sits at the end beside the empty chair with HATTIE carved in its back, in a nightgown that isn\'t hers.','Mrs. Vale stands behind her with both hands on her shoulders.'],
 n2late:['The house again, warmer, brighter.','Ada sits in the chair with HATTIE carved in its back. Her plate is empty. She\'s eaten.','She looks up at you, polite, the way you\'d look at a stranger at church.',['ADA','Mama, who are these people?'],['MRS. VALE','Company, Hattie. Mind your manners.']],
 mercy:{n1:[['MRS. VALE','We came all the way from Ohio. Did you know? Amos sold the farm.'],['MRS. VALE','The company said the town would be up by spring. We only had to wait.']],
  told:[['MRS. VALE','We waited. Didn\'t we wait. I set her place every night.']],
  n2:[['MRS. VALE','She\'s nearly ready to sit down. Then we can all stop waiting.']],
  n2back:[['MRS. VALE','She isn\'t Hattie, is she.'],'She looks at the empty chair a long time.',['MRS. VALE','No. Hattie\'s at Mountain Home. I knew that. I knew that all along.']],
  late:[['MRS. VALE','Hush now. We\'re a family.']]},
 mercyOpt:'Ask her about Hattie',
 mercyRead:[['MRS. VALE','Hattie was nine. Same as this one. She took sick on the train, at the end, and we had to leave her at Mountain Home.'],['MRS. VALE','Two days short.'],
  ['MRS. VALE','Then we came up on the bench and there was no town. Only stakes and a man with a chain, telling us next season.'],['MRS. VALE','We dug in. We waited. It was so cold.'],['MRS. VALE','...Then a man in a yellow coat came and said it was built. Said we\'d closed. And here\'s our house.']],
 mercyNo:[['MRS. VALE','Sit, dear. You\'re letting the heat out.']],
 vale:{amos:[['AMOS','...'],'He looks at the door, and back at his plate.'],thomas:[['THOMAS','Is it spring yet?']],ruth:[['RUTH','Hush, child. Eat.']]},
 // Ada in the house
 adaN1:[['ADA','Oh. Hi. You\'re the people from the model home.'],['ADA','This is my other house. They\'re nice. They don\'t fight.'],['ADA','Is it bedtime? Mom says it\'s not bedtime.']],
 adaN1Opt:'Tell her it\'s bedtime',
 adaN1Go:[['MRS. VALE','...It is late. Go on up, Hattie.'],['ADA','I\'m ADA.'],['MRS. VALE','Tomorrow, then. We\'ll keep your place.'],'Ada slides down off her chair and goes to the closet door and through it, home, as easy as going upstairs.'],
 adaN2:[['ADA','Shh. We\'re about to say grace.'],'She won\'t look at you. She\'s looking at Mrs. Vale.'],
 adaOpts:{rachel:'Let Rachel call her',horse:'Give her the horse',word:'Tell her what\'s true',call:'Say her name',read:'Ask about her other house',talk:'Talk her home',sit:'Sit down to supper (time)'},
 adaRachel:['Rachel Okafor comes through the closet door behind you in her bathrobe and stands in the warm yellow room and doesn\'t scream.',['RACHEL','Ada. Baby. Come home. Your dad\'s making pancakes. At midnight. He doesn\'t even know how.'],['ADA','...Daddy can\'t make pancakes.'],['RACHEL','No. He really can\'t.'],'Ada gets down and goes to her mother and puts her face in the bathrobe.'],
 adaHorse:['You hold out the stuffed horse. One ear chewed soft.',['ADA','...Biscuit. Why\'d you bring Biscuit here?'],'She takes it. She smells it. It smells like her own pillow, her own shampoo, her own room.',['ADA','I want to go home.']],
 adaWord:['You crouch down and tell her the truth. Hattie was a real girl, and she died a long time ago on a train, and her mom never stopped setting her place.',['ADA','...So I\'m not Hattie.'],['ADA','I knew that. I just liked it here.'],'She gets down.'],
 adaCall:['You say her name. Ada Okafor. Not the way you\'d say it to a witness. The way you\'d call a kid in from the yard.',['ADA','...What.'],'She looks at the closet door. Home\'s right there.'],
 adaSlow:['You pull out a chair and sit down to supper with the Vales. Pot roast. It tastes like nothing, like the idea of pot roast.','Mrs. Vale is so happy to have company she forgets to watch Ada. You finish your plate. You say it was delicious. Then you say it\'s past the girl\'s bedtime.',['MRS. VALE','...It is. Go on up, dear.']],
 adaGo:'Ada goes to the closet door and through it, home.',
 adaNo:'She doesn\'t hear you. She\'s watching Mrs. Vale.',
 adaHattie:[['ADA','I\'m Hattie. I\'m nine. We came from Ohio.']],
 // ---- the place door (night 2) and the room in Ashby ----
 adoorLook:'A door in the back wall that wasn\'t there last night. Dark wood, a brass knob. Cold air comes under it, and the smell of wet leaves.',
 adoorShut:'The door, shut fast. No air comes under it now.',
 adoorOpts:{fix:'Shut it and wedge it',ward:'Seal it',force:'Force it shut'},
 adoorDo:'It pulls against you like a door in a wind, and you hear rain on the other side. Then it\'s shut, and the cold\'s gone.',
 adoorFail:'It pulls back. The leaves keep coming under it.',
 adoorBounce:'The door\'s shut. It stays shut.',
 ashArrive:['A dorm room. Rain on the window, and maple leaves stuck to the glass, red and yellow. October, somewhere. It was August a second ago.','Posters, a laundry pile, a mini fridge humming. A whiteboard on the door: 204.'],
 ashWin:'Rain on the window. Through it, wet brick, a lamp-lit walk, and maples. A college. Not anywhere near Idaho.',
 ashBed:'A narrow dorm bed, the blanket kicked off. Still warm.',
 ashPoster:'Posters, held up with tape. A play, opening soon. You don\'t read the title.',
 ashLaundry:'A laundry pile, and a sweatshirt: ASHBY COLLEGE THEATER.',
 ashDoor:'The room\'s own door. Through it, voices in a hallway, running lines. It won\'t open from this side.',
 ashBack:'The door you came through. Yellow light and the smell of supper on the other side.',
 ashDesk:'A desk, a laptop asleep, a coffee mug full of pens.',
 ashDeskSweep:'In the desk drawer: a first-aid kit somebody\'s mom packed, and an energy drink.',
 // ---- Lot 1 (night 2, the finale) ----
 lot1a:['You step out the back door onto bare graded dirt. No lawn back here. The house stops at its back wall like a stage flat.','Survey flags mark the lot lines in the dark, pink and pale. Past them, the frames of Phase 4, and past those, nothing.'],
 lot1b:['By the stump of a cottonwood, a hole in the ground. Rotten boards. A dugout, dug by hand a long time ago and opened again this spring by a machine.','At the far corner of the lot, a tall man in a long dust coat stands at a transit on three legs, his eye to it, sighting on the house. A chain hangs over his shoulder.','He straightens. His face is smooth and pallid, and kind, and empty.'],
 lot1H:'Lot one, block one',
 stump:'A cottonwood stump, torn out by the roots and set back in the hole like somebody was sorry.',
 dugout:'The dugout. A hole in the dirt, a few rotten boards for a roof, a rusted stovepipe. Four people waited in there all winter.',
 transit:'A surveyor\'s transit on a wooden tripod, brass gone green. It\'s aimed at the house.',
 lotFlags:'Survey flags in a row along the lot line.',
 houseBack:'The back of the house. Every window lit. The back door, home.',
 bossQ:'The tall man takes a folded paper from his coat. "Lot one, block one," he says, very kindly. "We close tonight."',
 bossOpts:['Go on','Not yet'],
 boss1:['He unfolds the paper. A deed. The ink on it is wet.',['THE LAND AGENT','The company keeps its promises. A town on a lake. A lot for every family. A place at the table.'],['THE LAND AGENT','It only takes time. Sign here.']],
 bossAda:'Inside, through the lit window, Ada hasn\'t moved from the table.',
 bossReported:'Somewhere down the dirt street, a truck with a state seal on the door is parked with its lights off. The Land Agent glances at it like a man hearing his name.',
 bossBook:'He pats his coat for the prospectus, like a salesman, and doesn\'t find it.',
 bossIntro:'The Land Agent comes to close!',
 bossThin:'The deed\'s got holes in it. Somebody filed against him.',
 bossStrong:'He\'s been fed. Somewhere else, somebody let something like him close.',
 bossIdent:'You already know what it fears: fire, and the county\'s say-so that this town was never here.',
 bossHit:'lashes the chain at',
 sign:'"Sign here," it says, and holds out a pen.',
 signFail:'{t} takes the pen and signs, neatly, and can\'t remember why {t.they} would stop.',
 signOk:'{t} doesn\'t take the pen.',
 lotblock:'"Lot one, block one. Sold."',
 bossPhase:'He unrolls the plat. The house behind you goes to bare framing in the wind, studs and smoke, every room open.',
 bossHeal:'The deed\'s ink runs back into its lines. It mends {n}.',
 bossNoHeal:'The ink tries to run back, and can\'t. The paper\'s been filed against.',
 frames:'The wind comes through the frames, full of smoke and grit!',
 closes:'He snaps the deed shut. Inside the house, Mrs. Vale pulls out the chair with HATTIE on it, and Ada sits down.',
 closesH:'Ada sat down',
 // ending
 end1:['The Land Agent comes apart like a plat in the rain: the lines run, the lots run together, and there\'s nothing on the paper but dirt.','The transit tips over. The chain is rust. Behind you the house goes out, window by window, and then there\'s no house, only the dark and the smoke, and you\'re standing on Lot 1 in bare dirt with survey flags round your ankles.'],
 dawn:'Saturday morning. The sun comes up red through the smoke. The sprinklers come on all over Brightwater, a little out of time with each other.',
 dawnAda:'Ada Okafor wakes up in her own bed with a stuffed horse under her chin, and asks if it\'s pancakes.',
 dawnAdaLost:'They find Ada at sunup asleep in the dirt on Lot 1, in a nightgown nobody\'s seen before. For a week she answers to Hattie. Then one morning at breakfast she doesn\'t.',
 dawnWorst:'They find Ada at sunup asleep in the dirt on Lot 1, in a nightgown nobody\'s seen before. She answers to Hattie. She asks where Ohio is. Rachel says she\'ll come back. Rachel says it every day.',
 dawnFamily:'Emeka puts the FINAL NOTICE in the recycling, face down, and sits on the stairs with his wife until the kid wakes up.',
 dawnReported:'A state archaeologist\'s truck is parked on Sage Hen Court by nine. Wade Hollis stands at the berm with his hat in his hands. By fall the Vales are under a stone in the county cemetery, all five names on it, Hattie\'s too.',
 dawnNoReport:'Wade Hollis stands at the berm by himself at dawn, a long time. Then he gets in his truck.',
 dawnDenied:'By Monday the state attorney general has Meridale\'s Phase 4 ledger. Phase 4\'s sales are frozen and the deposits go back. The billboard comes down. Lot 1 stays dirt.',
 dawnNoDenied:'By Monday the Phase 4 billboard says FINAL LOTS. Courtney sells two more.',
 dawnMason:'Mason rides his bike down Larkspur Lane past every house, ringing the bell, like he\'s counting them.',
 dawnPatty:{clean:'Patty Dobbs comes over at eight to say the block party\'s cancelled, at full volume, as herself. Pumpkin barks at you the whole time.',
  costly:'Patty Dobbs puts out the name tags for the block party. One of them is blank. She keeps setting it out, and nobody takes it.',
  worst:'Before dawn, a doorbell camera on Larkspur Lane catches Patty Dobbs walking east down the dirt road into Phase 4, the dog in her tote, in her best dress. Nobody sees her again.'},
 // ---- night 2 on Phase 4 (the danger zone) ----
 n2arrive:['Phase 4 at night. No streetlights out here. The frames stand in the smoke like ribs.','Out among them, things in long coats walk the lot lines, slow, each one looking for something it paid for.','At the head of the cul-de-sac the house is lit, and its front door stands open.'],
 n2wrong:'Every one of them turns your way at once. They\'ve been expecting you.',
 n2ok:'You watch them a while. They walk the same lines, back and forth, like they\'re pacing off a lot. There are gaps.',
 n2fail:'You try to read their rounds. They don\'t keep rounds you can read.',
 n2path:'The curb\'s in shadow along the north lots. You can get to the house that way.',
 n2pathFail:'You look for a way along the curbs. It\'s all in the open.',
 masonLook:'Mason, in his bike helmet, crouched behind a sawhorse. "I came to find Ada," he whispers. "There\'s men."',
 masonDo:['You take his hand. He lets you. You walk him back up the dirt road to the finished streets, past the last frame.','His mom\'s on the porch in her robe. She doesn\'t ask. She just grabs him.'],
 boxLine:'Under the tarp on the lumber, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'LUMBER',boxLook:'A stack of lumber under a tarp. Something tucked under the tarp\'s edge.',boxOpen:'Look under the tarp',
 // ---- night 1 at the Okafors' ----
 okN1:['Dinner at the Okafors\'. Takeout on real plates. Rachel talks a lot. Emeka doesn\'t.','Ada eats three bites and asks to be excused. Nobody argues. She goes upstairs.','The second she\'s gone, Rachel says something about the mortgage. Emeka says something back. Then they\'re both in the kitchen with the door almost shut.'],
 okN2:['The Okafor house. Every light on. Emeka is on the phone with somebody who isn\'t helping.',['RACHEL','She went up at dusk. I was right there. I heard the closet.'],['RACHEL','It opens for her. It won\'t open for me.']],
 okN2Fam:['RACHEL','...It\'ll open for you. Then I\'m coming with you. Don\'t argue with me.'],
 adaGoneN1:['Ada\'s room. The bed\'s thrown back. Ada isn\'t in it.','The closet\'s open a crack, and the light under it is warm and yellow and much too bright.'],
 // ---- people ----
 crowd:'They nod, polite, and go back to their afternoon.',
 neighbor:'A neighbor waves, and keeps waving after you\'ve passed.',
 jogger:'A jogger in a mask goes by without slowing down.',
 buyer:'A couple touring the model. "Do you think it comes with the lemons?"',
 worker:'A framer in a hard hat. "Site\'s closed to the public, friend."',
 patron:'A man with a roll of maps under his arm. He doesn\'t look up.',
 duane:[['DUANE','Brent\'s in a mood. Don\'t make it worse.']],
 ada:{day1:[['ADA','I\'m Ada. I\'m nine. That\'s our house. The one with the chalk.'],'She looks at you the way kids look at grown-ups who might be useful.'],
  day2:[['ADA','I\'m drawing.'],'She covers the page with her arm.'],
  told:[['ADA','Don\'t tell my mom about my other house. She\'ll be sad.']],
  home:[['ADA','I\'m going to sleep in my own bed. With Biscuit.']]},
 adaOpt:'Ask her about her drawings',
 adaRead:[['ADA','...It\'s my other house. On the new street. You go in my closet and it\'s there.'],['ADA','They have dinner every night. Everybody sits down. Nobody fights.'],['ADA','The lady\'s really nice. She says I\'m nearly ready to sit down.'],['ADA','I call her Mom. Is that bad?']],
 adaNo:[['ADA','I\'m not supposed to talk to strangers.']],
 rachel:{day1:[['RACHEL','Rachel Okafor. You\'re the ones from the... sorry, who are you again?'],'Her smile is very tired.'],
  day2:[['RACHEL','You came back. Nobody comes back.']],
  told:[['RACHEL','I keep thinking I\'m going to open that closet and it\'ll just be shoes.']],
  lost:[['RACHEL','Somebody called the house last night at three. A woman. She said Ada had a lovely part.'],['RACHEL','I don\'t know you. I\'m not talking about my daughter to people I don\'t know.']]},
 rachelOpt:'Ask her about Ada',
 rachelTell:[['RACHEL','...She goes in her closet. I know how that sounds.'],['RACHEL','Since the first week of August. She goes in, and the door won\'t open for me, and an hour later she comes out smelling like somebody else\'s supper.'],['RACHEL','She says there\'s a house on Phase 4 with a family in it who wait dinner for her. She calls the woman Mom.'],['RACHEL','She calls her Mom.']],
 rachelOpts:{read:'Listen',talk:'Ask gently',who:'Tell her who you really are'},
 rachelWho:'You tell her you\'re not buyers. You tell her what you are, near enough. She sits down hard on a moving box.',
 emeka:{day1:[['EMEKA','Emeka Okafor.'],'He doesn\'t offer his hand.',['EMEKA','You\'re buying? Don\'t. Ask her about the cracks in the drywall. Ask her what "settling" means.']],
  n1:[['EMEKA','We bought at the top. Five-point-nine percent. And now the doors don\'t go where they go.'],['EMEKA','I want out of this house. I want out of this mortgage. I want my daughter to stop going into her closet.']],
  day2:[['EMEKA','I called Meridale four times. Courtney said "settling" four times.']],
  n2:[['EMEKA','I called the sheriff. He laughed. I called Meridale. Nobody picks up after five.']]},
 // the Family moment (night 1, the Okafor kitchen)
 famOpt:'Send them both up to her',
 famQ:'{n} looks at the half-shut kitchen door, and at Ada\'s light upstairs. It\'ll take the evening.',
 famDo:['{n} goes up first and sits on the stairs with Ada for a while, not saying much. Then {n.they} {n:goes|go} down to the kitchen.','{n} tells Rachel and Emeka about a fight {n.their} own family had once, about money, the worst one, and how it came out. {n.They} {n:doesn\'t|don\'t} dress it up.','Emeka listens with his arms folded. Then he unfolds them.',['RACHEL','...She heard all that. Didn\'t she.'],'They go up to her together. Through the floor you hear the three of them laughing about something stupid.',['RACHEL','(later) Whatever\'s out there, if she goes again, I\'m going with you. I\'m her mom.']],
 courtney:{day1:[['COURTNEY','Hiiii! Welcome to Brightwater! I\'m Courtney!'],'Her smile goes on a little longer than smiles do.',['COURTNEY','You\'re going to LOVE Phase 4. Low four hundreds, cul-de-sac lots, a park coming. Lot one\'s already sold, sorry!']],
  day2:[['COURTNEY','It\'s our Phase 4 sales event! Cookies! Lot reservations, fully refundable!'],'She says "fully refundable" twice, quietly, to herself.'],
  noticed:[['COURTNEY','I\'m going to need you to step outside. Brent says.']],
  told:[['COURTNEY','I just want to sell houses. People are supposed to live in houses.']]},
 courtneyOpt:'Ask what\'s wrong',
 courtneyRead:[['COURTNEY','...Nothing\'s wrong! Everything\'s great!'],'Her smile holds. Her eyes don\'t.',['COURTNEY','The county denied Phase 4 in June. Water. There\'s not enough water.'],['COURTNEY','Brent said keep selling. Eleven lots since June. Fifteen thousand each, fully refundable. There\'s no money to refund it with.'],['COURTNEY','I have this dream where I\'m closing on Lot 1. Every night. And the man across the table doesn\'t have a face.']],
 courtneyNo:[['COURTNEY','Everything\'s great! Have a cookie!']],
 cDenied:'The county denied Phase 4\'s final plat in June: not enough water. Meridale is still selling its lots on deposit, and can\'t refund them.',
 wade:{day1:[['WADE','Wade Hollis. Site manager. You can\'t be out here.'],'His mirrored sunglasses show the orange sky, not you.',['WADE','This was my family\'s ranch. Hundred and nine years. Now it\'s lots.']],
  day2:[['WADE','You again.'],'He looks at the head of the cul-de-sac and away from it.'],
  told:[['WADE','I did it at five in the morning so nobody\'d see. I saw.']],
  done:[['WADE','State\'s coming. I said my name and everything.']],
  chief:[['WADE','Deputy says I\'m not to talk to you. I don\'t much want to anyway.']]},
 wadeOpts:{read:'Ask about the head of the cul-de-sac',lean:'Lean on him about it',call:'Tell him to call it in'},
 wadeGraves:[['WADE','...There was a cottonwood. At the head of Sage Hen. My great-granddad buried a family under it in 1910. Found them in a dugout. Homesteaders.'],['WADE','Little fence round it. A board. We kept the fence up a hundred years.'],
  ['WADE','Meridale bought the ranch. Survey crew set the lots off some old stones out there. Lot 1 landed right on top of them.'],['WADE','Report a grave, you get a state archaeologist and a stop-work. A year, maybe. Roy Meridale said clear it.'],['WADE','So I cleared it. Pushed it all in the south berm. Then I called a hotline and hung up four times.']],
 wadeNo:[['WADE','I don\'t know what you\'re talking about. Get off my site.']],
 wadeCall:['Wade takes out his phone. He looks at it a long time.',['WADE','...Yeah. This is Wade Hollis, Meridale Homes, Phase 4, Brightwater. I need to report human remains.'],'He gives his name twice and spells it.'],
 wadeCallNo:[['WADE','I can\'t. I\'ll lose everything. I\'ve already lost everything. I still can\'t.']],
 // the Find the truth moment (day 2, Phase 4, with Wade)
 truthOpt:'Dig it out with him, and get it on the record',
 truthQ:'{n} looks at the berm, and at Wade. Digging it out by hand will take the afternoon.',
 truthDo:['{n} gets two shovels out of the trailer and hands Wade one. {n.They} {n:doesn\'t|don\'t} say anything about it.','They dig in the berm in the heat and the smoke for three hours. Roots. Pickets. Wire.','Then the board. VALE · 1897 · WAITING ON THE TOWN. Wade sits down in the dirt with it across his knees.',['WADE','My great-granddad burned those letters in. With a running iron.'],'{n} hands Wade {n.their} phone, already dialing. Wade takes it.'],
 gary:{day:[['GARY','Gary Lindgren. You\'re new. Everybody\'s new.'],['GARY','Somebody\'s been in my garage. My hammer\'s gone off the pegboard. I keep a clean pegboard.']],
  night:[['GARY','Taking the bins out. Thursday. Smells like a campfire out here, doesn\'t it.']],
  told:[['GARY','You find my hammer, I want it back.']]},
 garyLine:[['GARY','I wear no mask.'],'He\'s pulling his dust mask down to talk. He stops with it under his chin.',['GARY','...I mean, I do. Obviously. Where\'d that come from. It\'s the smoke.']],
 garyOpt:'Ask about the door into his house',
 garyRooms:[['GARY','...Wednesday I went in the house through this door. Came out of Patty Dobbs\'s hall closet. In my socks.'],['GARY','It\'s always that door. And the Castillos\' pantry. And the Okafors\'. Same door, same spot, every house. They\'re all the same house, you know. Four plans.'],['GARY','And at night, I don\'t open that door at night. At night it goes somewhere with the lights on.']],
 garyNo:[['GARY','It\'s settling. That\'s what Courtney says. Settling.']],
 marisol:{day:[['MARISOL','Marisol Castillo. Come in, come in. Shoes off.'],['MARISOL','Sorry, it\'s a mess. It\'s not a mess. I clean when I\'m nervous.']],
  night:[['MARISOL','I don\'t open the pantry after dark. I keep the flour in the garage now.']],
  told:[['MARISOL','I made another pie. I locked it in the car.']]},
 marisolOpt:'Ask about the pantry',
 marisolRooms:[['MARISOL','Last week I made a pie, peach. I put it on the rack to cool. I went to get the kids, I came back, it was gone.'],['MARISOL','Wednesday morning it was back on the rack. Five slices cut out of it. Neat. Like for a family.'],['MARISOL','And the pantry door. In the day it goes to the Lindgrens\'. At night, Rafa opened it and it was somebody\'s kitchen with every light on. My kitchen. My chip in the counter. Not my house.']],
 marisolNo:[['MARISOL','Ay, no, it\'s nothing. Coffee?']],
 patty:{day1:[['PATTY','Patty Dobbs! HOA social committee. And this is Pumpkin.'],'A very small dog looks up at you from her tote bag.',['PATTY','Block party Saturday! Name tags! Potluck! No store-bought!']],
  day2:[['PATTY','Camilla. So nice to meet you.'],'She stops. She touches her hair, like it might have moved.',['PATTY','...Patty. Patty Dobbs. HOA. I don\'t know a Camilla. Isn\'t that a pretty name?']],
  again:[['PATTY','Block party! Saturday!']],
  night:[['PATTY','Oh! It\'s you! Pumpkin, it\'s the buyers! Do you want a seltzer?']]},
 pageSee:['There\'s a page sticking out of her tote, under the dog. She smooths it flat on her knee, over and over.',['PATTY','It\'s a part! I found it on the berm walking Pumpkin. I did community theater in Twin Falls, you know.']],
 pageOpt:'Ask about the page',pageDenied:'Tell her Meridale\'s selling lots it can\'t build',
 pageRead:[['PATTY','...I don\'t want it, really. It gives me the funniest dreams.'],'She holds it out to you, and lets go of it a second late.'],
 pageTalk:[['PATTY','A pageant? For the HOA? Well. Then I\'ll need to be free for it, won\'t I.'],'She gives you the page so she can write it in her planner.'],
 pageGive:[['PATTY','They WHAT? They\'re selling Phase 4 with NO WATER? Oh, the HOA is going to hear about this.'],'She forgets she\'s holding the page and shoves it at you with everything else in her hand.',['PATTY','Evidence! Take it! I\'m calling a special meeting.']],
 pageNo:[['PATTY','No, no. It\'s mine. They said I\'d be wonderful.']],
 pageGot:'A page torn out of a play: a list of parts. One is underlined in yellow pencil, twice.',
 burnSideOpt:'Burn the torn page',burnSideQ:'Put Patty\'s page on the burner? Once it\'s gone, it\'s gone.',
 burnSideDo:['The page curls. The yellow pencil goes last, a line of light, then nothing.','Somewhere outside, a small dog barks once, very far away.'],
 mason:{day:[['MASON','I\'m Mason. I\'m not allowed past the cones.'],['MASON','Ada\'s my friend. She says she has another house. She\'s lying. Probably.']]},
 masonOpt:'Ask about the pond',masonOpt2:'Walk him home',
 masonShroom:[['MASON','The little white ones? By the pond after the sprinklers. Patty says they\'re poison.'],['MASON','I ate one. I saw a lake. A big one. There was a man.'],'He hands you a fistful wrapped in a juice box straw wrapper.'],
 masonNo:[['MASON','I\'m not allowed to talk about the pond.']],
 lorraine:{day:[['LORRAINE','Lorraine Pike. County Recorder\'s office. Sign in.'],'She takes a pencil out of her bun. There are at least a dozen more in there.'],
  told:[['LORRAINE','Fifty cents a page. Exact change.']],
  chief:[['LORRAINE','Deputy Kovacs says you\'re to show me paper. I like paper.']]},
 lorOpts:{plat:'Ask about the land under Phase 4',talk:'Ask what\'s the oldest thing on file',denied:'Ask about Phase 4\'s final plat',copy:'Ask for a certified copy of the vacation'},
 lorPlat:[['LORRAINE','Phase 4? Oh, now that\'s a fun one.'],'She pulls a plat book from 1895 off the shelf without looking, like it\'s the one she pulls most.',['LORRAINE','The Townsite of Hali. Recorded October 1895. Forty blocks round a lake. Lots sold by mail all over the East.'],
  ['LORRAINE','Never built. No lake, no town. County vacated the plat in 1902 for taxes. And here\'s the funny part. Lay Meridale\'s Phase 4 over it.'],'She does. The streets line up exactly.',['LORRAINE','Sage Hen Court, lot one, block one. Sold 1896 to an Amos Vale, of Ohio. Paid in full.']],
 lorDenied:[['LORRAINE','Phase 4 final plat. Denied, June twelfth. Not enough water right on that bench for forty-one more houses.'],['LORRAINE','It\'s public record. Anybody could look. Nobody looks.'],['LORRAINE','Meridale\'s still got a billboard up, I notice.']],
 lorCopy:['LORRAINE','Certified copy, Order of Vacation, Townsite of Hali, 1902. That\'s a dollar. Exact change.'],
 lorNo:[['LORRAINE','I\'m going to need a request form. In triplicate.']],
 vacationDo:'You pay a dollar. She stamps it twice. ORDER OF VACATION · TOWNSITE OF HALI · 1902. It\'s warm from the copier.',
 rBooksSweep:['The oldest plat book on the shelf, 1895. A townsite: HALI. Forty blocks round a lake that\'s drawn in blue pencil.','You lay it next to the Phase 4 plan in the flat files. The streets line up exactly. Sage Hen Court\'s head is Lot 1, Block 1. In the margin: SOLD · A. VALE · OHIO · 1896.'],
 rFilesSweep:['In the bottom drawer of the flat files, Meridale\'s Phase 4 survey. "Control: original 1895 monuments, recovered." They set the new street on the old town.','The old town: the Townsite of Hali, 1895, never built, vacated 1902. Lot 1, Block 1: sold to an A. Vale, 1896.'],
 rLong:['You read every plat book on the shelf, every deed index, every page of 1895 and 1896. The clock over the counter goes around twice.','The Townsite of Hali, 1895. Never built. Vacated 1902. Phase 4 laid right over it. Lot 1, Block 1, sold to Amos Vale of Ohio.'],
 cPlat:'Phase 4\'s streets lie exactly on the 1895 Townsite of Hali, sold by mail and never built, vacated in 1902. Sage Hen Court\'s head is Lot 1, Block 1, sold in 1896 to Amos Vale of Ohio.',
 termCrack:['The public terminal\'s "staff only" menu has no password. LAND USE · PENDING · PHASE 4, BRIGHTWATER: DENIED 6/12. Reason: water right.','A note in the file: "Applicant advised. Applicant continuing to advertise. Refer?" Nobody referred it.'],
 rCounter:'The counter. A bell, a sign-in sheet, a pen on a bead chain.',
 rFiles:'Flat files of plat maps, wide drawers that squeal.',
 rBooks:'Plat books on the shelves, going back to the 1890s.',
 rFiche:'A microfiche reader. It hums like it\'s thinking about it.',
 rTerm:'A public terminal. LAND RECORDS SEARCH, in green letters.',
 rBench:'A bench. A woman asleep at the end of it.',
 rFlag:'A state flag and a county seal on the wall.',
 // the cameo (day 2, the sales office crowd)
 cameo:['The Phase 4 sales event. Couples, cookies, a balloon arch. At the back by the brochure rack, someone stands in yellow rags, like a costume left out in the sun. Their face is too smooth.','A couple with a stroller steps between you. When they\'ve passed, so have they.'],
 cameoTall:['The Phase 4 sales event. Couples, cookies, a balloon arch. At the back by the brochure rack, a tall man in an old coat stands with a ledger under his arm, eyes closed.','A couple with a stroller steps between you. When they\'ve passed, so has he.'],
 cameoH:'Someone by the brochure rack',
 // overstepping
 forgive:[['WADE','(on the phone) I told the crew you were with the county. They\'re letting it go. Once.']],
 noticed:['Courtney at the sales office stops smiling when she sees you. Then she starts again, harder.','The HOA group text lights up: strangers asking questions about Phase 4.'],
 chief:['A white Sage County pickup parks behind the rental car and stays there.',['DEPUTY KOVACS','Darla Kovacs, Sage County Sheriff. You folks shopping for a house?'],['DEPUTY KOVACS','People out here put everything they have into these houses. Have a nice visit.'],'Lorraine at the county wants paper now. Courtney won\'t talk. Wade only talks to a hard push.'],
 call:['Your phone rings. It isn\'t a number.',['BIG HAT','I\'m gettin\' calls from Boise. People in Boise don\'t call me. Tighten it up.']],
 feds:['Three men in dark suits get out of a black car by the Brightwater Meadows sign, in the smoke, without masks.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the subdivision.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the fresh sod. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The car phone rings. It\'s not a number.',
 bigHat0:[['BIG HAT','Last night. Tell me what you got.']],
 hunch:'The house isn\'t new. It\'s old. It\'s been waiting on that lot a long time, and the people in it have been waiting longer.',
 bigHatAsk:'What\'s in that house, Agent?',
 bigHatOpts:['A family\'s squatting out there and luring the girl. Call the sheriff.','A family that bought that lot in 1896 and died on it waiting for the town. They want their girl at the table. The builder dug them up.','Meridale\'s selling lots it can\'t build. That\'s what this is.'],
 bigHatRight:[['BIG HAT','...Waitin\' on a town.'],['BIG HAT','Then somethin\' came to sell \'em one. You get that girl home before she sits down. And whatever\'s sellin\', you tell it the county already said no.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','They are. Fifteen grand a lot. That\'s a crime. That ain\'t what\'s in the house, though.']],
 bigHatWrong:[['BIG HAT','Squatters. Uh huh.'],['BIG HAT','You spent your whole day on squatters? Get back out there.']],
 // ---- the debrief (the motorhome again) ----
 db:{
  clean:[['BIG HAT','Ada Okafor had pancakes this mornin\'. Burnt. Her daddy made \'em.'],['BIG HAT','{x} clues outta {t}. Sit. Mind the plastic.']],
  costly:[['BIG HAT','Lot 1\'s dirt again. That\'s somethin\'. It ain\'t everything.'],['BIG HAT','{v} outta {n} came home off that lot.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You stopped it. She\'d already sat down.'],['BIG HAT','Her mama sets the table for three every night and the girl sets it for five. Sit.']],
  wrong:['BIG HAT','Squatters. You told me squatters. I\'m puttin\' that on my fridge.'],
  reported:['BIG HAT','State archaeologist called me. Don\'t know how she got the number. Said a man named Hollis spelled his name twice.'],
  family:['BIG HAT','Mother of that girl called the hotline. Said thank you. Said she doesn\'t know for what. Said her husband can\'t make pancakes.'],
  fought:['BIG HAT','Fella named Duane filed a complaint. Says buyers jumped him on a job site. Paper ran it under the HOA minutes.'],
  badge:['BIG HAT','Badge. You showed a badge. To a land developer. He\'s gonna put it in his memoir.'],
  mason:['BIG HAT','Some kid sent me a drawin\'. A man in a long coat and a lake. Sign on the back says THANK YOU in crayon. Don\'t know how he got the address either.'],
  burned:['BIG HAT','Whatever you burned on that stove, don\'t tell me. I can smell it on you.'],
  late:['BIG HAT','Next time a kid\'s on a clock, mind the clock.'],
  stop:'A state stop-work order',stopPass:[['BIG HAT','Pioneer burial on Phase 4. State shut it down. Anybody seen out there that night was a trespasser on a closed site. Archaeologist wrote it up herself.']],
  settle:'Foundation settling',settlePass:[['BIG HAT','Settlin\'. Doors stickin\', doors swingin\', families spooked. Meridale\'s payin\' for repairs and keepin\' quiet. They like quiet.']],
  weak:'Smoke inhalation',weakPass:[['BIG HAT','Smoke inhalation. Half of Idaho\'s seein\' things this month. Nobody blinked.']],
  easy:'Buyers who walked',easyPass:[['BIG HAT','Buyers toured, asked a lotta questions, walked. Happens every day. Courtney cried a little.']],
  safe:'Already filed: a kid sleepwalking',safePass:[['BIG HAT','Kid sleepwalks. Ends up on a buildin\' site. Happens. That\'s what the HOA says.']]},
 filed:['BIG HAT','That book goes in a box. The box goes somewhere with no lake.'],
 filedSide:['BIG HAT','A page outta a play. Somebody underlined somebody. That goes in a box too.'],
 filedVacation:['BIG HAT','...Keep the county paper. Frame it. Best thing you brought me all year.'],
 coffee:['BIG HAT','Coffee. From the dealership. It\'s terrible. Drink it.'],
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v|t|x|b|c)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// lines about an agent: their name and pronoun tokens filled for that agent (spec 022)
const forM=(t,m)=>fillT(t,{n:m.name,'n@':m});
async function playM(seq,m){for(const l of [].concat(seq)){if(Array.isArray(l))await say(l[0],forM(l[1],m));else await say('',forM(l,m))}}
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 032, The card).
const caseCard={file:11,title:'PHASE FOUR',town:'BRIGHTWATER',place:'NEW HOMES · BRIGHTWATER MEADOWS, ID',
 hook:['The doors open onto the wrong houses.','Ada\'s opens onto a street not built yet.'],pin:'#ff8a3d'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'townsite' in tags: things of the old town on the bench; the Order of Vacation bites them (2d4, and it stops a round).
const TOWN_T=['unnatural','burns','townsite'];
const EN={
 // Brent's men at the trailer (a human story fight, 2 skulls, 31 HP in all): Brent and Luis run at half HP. Persuade's
 // Lean on them, or Empathy, stops it before it starts; so does a badge (public).
 brent:{name:'Brent',tier:'weak',hp:9,dex:10,hit:40,dmg:'1d3',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. A VP in clean boots. He\'ll run for his truck the second it hurts.',moves:[['hit',1]],verb:'shoves',die:'runs for his truck',face:[10,2,20]},
 duane:{name:'Duane',tier:'ordinary',hp:12,dex:9,hit:50,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',
  weakLine:'Human. A framer with a framing hammer. A flashbang or a badge stops him for a second.',moves:[['hit',1]],verb:'swings a framing hammer at',die:'sits down in the dirt, holding his wrist',face:[10,2,20]},
 luis:{name:'Luis',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Paid late twice this summer. He\'ll run first chance.',moves:[['hit',1]],verb:'swings a pry bar at',die:'drops the pry bar and backs off',face:[10,2,20]},
 // the chainmen (an unnatural story fight, 2 skulls, 24 HP): two surveyors with a chain between them, Phase 4 at night
 chain1:{name:'The chainman',tier:'ordinary',hp:12,dex:9,hit:45,dmg:'1d4',skulls:2,tags:TOWN_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'Out of 1895, measuring. Fire takes it fast, and so does the county\'s word that the town was never here. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'lashes the chain at',
  sanText:'"Sixty-six feet," they say together, without mouths.',sanHit:['0','1'],die:'falls apart along the chain, link by link',face:[10,0,20],
  horror:{tier:'severe',kind:'unnatural'}},
 chain2:{name:'The chainman',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:TOWN_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'Out of 1895, measuring. Fire takes it fast, and so does the county\'s word that the town was never here. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'drives a survey pin into',
  sanText:'It writes your height in a little book.',sanHit:['0','1'],die:'goes to dust in its duster',face:[10,0,20]},
 // Phase 4's roamers (night 2): the claimant guards Mason, the chainman the Lantern Box, the rodman the berm
 claimant:{name:'The claimant',tier:'tough',hp:16,dex:8,hit:50,dmg:'1d4+1',skulls:2,tags:TOWN_T,resist:['shaken'],weak:'fire',
  weakLine:'A buyer from 1896 with a deed in his hand, looking for his lot. Fire and the Order of Vacation take it fast.',moves:[['hit',1]],verb:'shakes the deed at',die:'folds up like a bad title',face:[12,0,24],
  horror:{tier:'disturbing',kind:'unnatural'}},
 chainman:{name:'The chainman',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:TOWN_T,resist:['shaken'],weak:'fire',
  weakLine:'A surveyor\'s chainman out of 1895. Fire and the Order of Vacation take it fast.',moves:[['hit',2],['san',1]],verb:'lashes the chain at',
  sanText:'"Lot nine," it says, measuring you.',sanHit:['0','1'],die:'goes to rust',face:[10,0,20]},
 rodman:{name:'The rodman',tier:'ordinary',hp:10,dex:13,hit:45,dmg:'1d3+1',skulls:1,tags:TOWN_T,resist:['shaken'],weak:'fire',
  weakLine:'A survey rodman with a striped rod, holding it straight for a transit that isn\'t there. Fire and the Order of Vacation take it fast.',moves:[['hit',1]],verb:'swings the rod at',die:'falls over like a dropped stake',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Land Agent (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: fire (burns) and the Order of Vacation (townsite).
 agent:{name:'The Land Agent',tier:'boss',boss:true,hp:62,dex:9,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:['unnatural','burns','townsite'],resist:['stun2','poison','bleed'],weak:'fire',
  weakLine:'A dust coat lined with yellow, with something wearing it. Fire does double, and the Order of Vacation bites and stops it a round. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['sign',2],['lot',1]],verb:TEXT.bossHit,allText:TEXT.frames,sanText:TEXT.lotblock,sanHit:['0','1'],die:'runs like a plat in the rain',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments.
const HORRORS={
 draw:{id:'draw',tier:'unsettling',kind:'unnatural',label:TEXT.drawH},
 table:{id:'table',tier:'unsettling',kind:'unnatural',label:TEXT.n1H},
 book:{id:'book',tier:'disturbing',kind:'unnatural',label:TEXT.bookH,text:1},
 graves:{id:'graves',tier:'unsettling',kind:'helplessness',label:TEXT.gravesH},
 agent:{id:'agentHigh',tier:'unsettling',kind:'unnatural',label:TEXT.agentH},
 lot:{id:'lot1',tier:'shattering',kind:'unnatural',all:true,subj:'dark',label:TEXT.lot1H},
 closes:{id:'closes',tier:'severe',kind:'helplessness',all:true,label:TEXT.closesH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH}
};
// the Order of Vacation: on anything of the old town, 2d4 and it stops a round
const vacationUse=async m=>{const t=await uiTarget(m,{foes:true,info:e=>e.name});if(!t)return false;
 await say('',`${m.name} holds up the county\'s Order of Vacation, stamped twice.`,{auto:900});
 if(!(t.tags||[]).includes('townsite')){await bsay(`${t.name} doesn't care what the county says.`,900);return true}
 const h=roll(2,4);await bsay(`The town was never here. ${t.name} flinches like a struck stake. ${h} damage.`,1000);await hurtFoe(t,h,m);if(!t.dead)await foeStatus(t,'stun');return true};
const CASE_ITEMS={
 play:{name:'The play',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A play bound in yellow cloth, off the Vales\' table. Folded in the back, a prospectus: HALI · A CITY ON THE LAKE.'},
 side:{name:'The torn page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page torn out of a play, a list of parts. One is underlined in yellow pencil, twice. In the margin, in a round hand: P.D.'},
 vacation:{name:'Order of Vacation',noun:'the Order of Vacation',type:'Tool',kind:'ordinary',pin:1,desc:'A certified county copy: the Townsite of Hali, vacated 1902. Battle: on anything of the old town, 2d4 and it stops a round. No roll.',battleUse:vacationUse},
 horse:{name:'Biscuit',noun:'Biscuit',type:'Tool',kind:'ordinary',pin:1,passive:1,desc:'Ada\'s stuffed horse, one ear chewed soft. It smells like her own pillow.'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a new subdivision and a building site
const LOOT=['energy','bandage','painkillers','coffee','roadflare'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['ada','plat','graves','denied','vales','rooms'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: each night Ada stays longer. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};
const late=()=>clock()>=3;

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (afternoon), 1 night 1 (at the Okafors'), 2 day 2 (the paper trail), 3 night 2 (spec 032, Day and
// night). Each turn waits for Go on / Not yet naming what closes.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// overstepping: which step the case is on (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const chief=()=>!!G.flags.chief;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013): Search and Bureaucracy all case (rollMod), Empathy with Ada and Rachel
const adaMod=()=>intelOn('ada')?10:0;
// what the case reads from earlier cases (spec 025; the secret case file says what each one is)
const gyStep=()=>hasMark('s2-golden-years.end-clean')?-1:hasMark('s2-golden-years.end-worst')?1:0;
const hwLost=()=>!hasMark('s2-high-water.saved')&&hasMark('s2-high-water.lost');
const bookOut=()=>!!G.flags.bookOut;
// The wrong doors' real triggers (the case file): by day the odd doors go round the ring; at night every one of them,
// and Ada's closet, opens into the house on Phase 4. Set only on a turn of the day, while the rooms are off screen.
const RING=['okafor','castillo','lindgren','dobbs'];
const setDoors=()=>{const S=shiftS(),st=isNight()?'b':'a';RING.concat('adaroom').forEach(m=>StudioShift.set(S,m,st))};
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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>play(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.talkAs]||TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
// a house's own front door: coming in the ordinary way forgets any wrong-door way back into it, so its odd door leads on
const frontDoor=(M,x,y,to,tx,ty,dir='up')=>{open(M,x,y);M.warps[x+','+y]=()=>{delete shiftS().back[to];return goTo(to,tx,ty,dir)}};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const rebuild=()=>{G.M=MAPS[G.map]()};
// the shift exits (spec 026): the doors whose way can change, and the new place's arrival plays too
const shiftExits=(M,name,keys)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{if(keys&&!keys.includes(k))return;const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=async()=>{const m0=G.map;await f();if(G.map!==m0&&G.M.arrive)await G.M.arrive()}});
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
function buildStreets(){const N=isNight(),F=G.flags,M=blank('streets','BRIGHTWATER MEADOWS',52,40,'g');M.alpha=.9;M.warm='#ffd0a0';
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
 // the rental car on Meadowlark Way: it moves the day on
 put(M,'car',14,28,3,1,{tint:'#8a9aa8'});[14,15,16].forEach(x=>M.O[x+',28']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the common: the entrance sign, the pond, the kiosk, a bench, the Phase 4 billboard; the berm
 put(M,'entry',1,30,7,2);lookAll(M,row(1,30,7),TEXT.entry);
 lay(M,1,32,11,4,'p');block(M,1,32,11,4);put(M,'pond',1,32,11,4,{walk:1});lookAll(M,row(1,32,11),TEXT.pond);
 // the pond's east edge: the wet sod (Mushrooms), and, while the lead is High, the hidden hotspot (the case file)
 M.O['12,33']=pondSpot();hotAll(M,['11,33','11,34','11,35'],{hidden:'mushrooms',name:'THE POND',look:readPond,used:()=>has('agent')});
 put(M,'kiosk',17,30,2,1);lookAll(M,['17,30','18,30'],TEXT.kiosk);put(M,'bench',22,30,2,1);lookAll(M,['22,30','23,30'],TEXT.bench);
 put(M,'p4sign',44,30,6,2);lookAll(M,row(44,30,6),TEXT.p4sign);
 lookAll(M,row(0,36,52),TEXT.berm);M.O['47,27']=look(TEXT.dirtRoad);
 // west: the interstate (not yet); east: on to Phase 4
 bounceDir(M,['0,26','0,27','0,28'],TEXT.highway,'right');
 M.warps['51,26']=M.warps['51,27']=M.warps['51,28']=()=>goTo('phase4',1,14,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'ada',x:O.g0+1,y:10,dir:'down'},{id:'patty',x:19,y:30,dir:'left'},{id:'mason',x:30,y:24,dir:'down'},{id:'f1',x:40,y:13,dir:'left',talkAs:'jogger'},{id:'f2',x:5,y:25,dir:'right',talkAs:'neighbor'});
 else if(ph()===2)NP.push({id:'emeka',x:O.dx,y:10,dir:'down'},{id:'patty',x:21,y:29,dir:'down'},{id:'mason',x:26,y:24,dir:'left'},{id:'f2',x:12,y:13,dir:'down',talkAs:'neighbor'});
 else if(ph()===1)NP.push({id:'gary',x:L.g0+2,y:10,dir:'down'});
 M.npcs=folkOf(NP);
 return M}
function pondSpot(){const F=G.flags;return{name:'WET SOD',look:TEXT.pondEdge,opts:()=>F.pondShroom?[]:[
 {use:'sweep',label:'Look in the wet sod',ok:async()=>{F.pondShroom=1;await play(TEXT.pondShroom);await pickup('shrooms');checkpoint()},fail:()=>said('Sod, worms, a golf ball. Nothing you want.')}],used:()=>!!F.pondShroom}}
async function readPond(){await play(TEXT.pondHigh);await horror(HORRORS.agent);if(!has('agent')){clue('agent',TEXT.cAgent);checkpoint()}}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}
// a neighbor's house, come into through a wrong door with the owner home: once per house, they see you
async function neighborArrive(){const F=G.flags,S=shiftS(),m=G.map,b=S.back[m];if(!b||F['caught:'+m])return;
 const home={castillo:true,lindgren:!isNight(),dobbs:isNight(),okafor:!isNight()}[m];if(!home)return;F['caught:'+m]=1;
 if(m==='okafor'){await play(TEXT.okCaught);checkpoint();return}
 await play(TEXT.caught[m]);
 await hotspot({name:'',opts:[{use:'talk',label:TEXT.caughtOpt,mod:20,ok:()=>said(TEXT.caughtOk),fail:async()=>{await said(TEXT.caughtFail);await overstepHere('seen')}}]},'caught:'+m,{scene:true});
 checkpoint()}

// ---- THE OKAFOR HOUSE, downstairs (18 x 10) ----
// The kitchen on the left with the pantry door in the back wall (4, 2), the dining table, moving boxes, the living room
// on the right with the TV and the stairs up (15-16, 2), the front door (9, 9).
function buildOkafor(){const M=room('okafor','THE OKAFOR HOUSE',18,10,'w',{alpha:.7,warm:'#ffe0b0'});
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
 M.npcs=folkOf(NP);M.arrive=okaforArrive;return M}
// ---- ADA'S ROOM, upstairs (12 x 8) ----
// Her bed, a desk of drawings, a dollhouse, the window, the closet's bifold door in the back wall (5-6, 2), the stairs
// down (6, 7). At night (state 'b') the closet opens into the house on Phase 4.
function buildAdaRoom(){const F=G.flags,M=room('adaroom','ADA\'S ROOM',12,8,'c',{alpha:.66,warm:'#ffe0b0'});
 const B=closetOpen(),here=adaHome();
 put(M,'bed',1,3,2,2,{horse:!F.horse});hotAll(M,['1,3','2,3','1,4','2,4'],bedSpot());put(M,'adadesk',9,3,2,1);hotAll(M,['9,3','10,3'],deskSpot());
 put(M,'dollhouse',9,6);M.O['9,6']=look(TEXT.dollhouse);
 put(M,'adawin',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.adaWindow);put(M,'poster',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.adaPoster);
 put(M,'closet',5,0,2,3,{walk:1,ajar:B});if(B)shiftExits(M,'adaroom');else lookAll(M,['5,2','6,2'],TEXT.closet);M.O['4,2']=M.O['7,2']=look(B?TEXT.closetNight:TEXT.closet);
 door(M,6,7,'okafor',15,3,'down');
 M.npcs=folkOf(here?[{id:'ada',x:isNight()?3:9,y:isNight()?5:4,dir:'up'}]:[]);
 M.arrive=adaRoomArrive;
 return M}
// where Ada is: by day in her room on day 2; at night home only once she's been brought back
const adaHome=()=>{const F=G.flags,p=ph();if(p===2)return true;if(p===1)return!!F.adaN1;if(p===3)return!!F.adaBack&&!F.adaLost;return false};
function bedSpot(){const F=G.flags;return{name:'BED',look:()=>said(isNight()&&!adaHome()?(F.horse?TEXT.adaBedNone:TEXT.adaBedEmpty):TEXT.adaBed),
 opts:()=>isNight()&&!adaHome()&&!F.horse?[{label:TEXT.horseOpt,run:async()=>{F.horse=1;await said(TEXT.horseDo);await pickup('horse');rebuild();checkpoint()}}]:[],used:()=>!!F.horse}}
function deskSpot(){return{name:'DESK',look:TEXT.adaDesk,opts:()=>has('ada')&&G.flags.drawn?[]:[
 {use:'sweep',label:'Look through the drawings',ok:findDrawings,fail:()=>said('Horses. Houses. A dog with six legs. Nothing.')}]}}
async function findDrawings(){G.flags.drawn=1;await play(TEXT.drawSweep);await horror(HORRORS.draw);clue('ada',TEXT.cAda);checkpoint()}

// ---- THE NEIGHBORS ----
// The Castillos' kitchen (14 x 8): the pantry door (10, 2) is their odd door.
function buildCastillo(){const M=room('castillo','THE CASTILLO HOUSE',14,8,'v',{alpha:.72});
 put(M,'kstove',1,3);M.O['1,3']=look(TEXT.cKitchen);put(M,'ksink',2,3);M.O['2,3']=look(TEXT.cKitchen);put(M,'kfridge',12,3);M.O['12,3']=look(TEXT.cFridge);
 put(M,'cwin',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.cWindow);put(M,'pantry',10,0,1,3,{walk:1});shiftExits(M,'castillo');M.O['9,2']=look(TEXT.pantry);
 put(M,'table',5,4,2,1,{top:'#e8e0d0'});lookAll(M,['5,4','6,4'],TEXT.cTable);put(M,'chimes',7,0,2,3,{walk:1});
 door(M,6,7,'streets',5,9,'down');
 M.npcs=folkOf([{id:'marisol',x:isNight()?9:4,y:5,dir:isNight()?'left':'right'}]);M.arrive=neighborArrive;return M}
// The Lindgrens' garage (14 x 9): Gary's car, his workbench and pegboard, the door into the house (11, 2) is the odd
// door; the garage door is the bottom wall (x 5-7) back to the street.
function buildLindgren(){const M=room('lindgren','THE LINDGREN GARAGE',14,9,'q',{alpha:.78,warm:'#f0f0d8'});
 put(M,'gcar',1,4,3,2);lookAll(M,['1,4','2,4','3,4','1,5','2,5','3,5'],TEXT.gCar);
 put(M,'pegboard',5,0,4,3,{walk:1});lookAll(M,row(5,2,4),TEXT.gPeg);put(M,'workbench',5,3,4,1);lookAll(M,row(5,3,4),TEXT.gBench);
 put(M,'gfridge',12,3);M.O['12,3']=look(TEXT.gFridge);put(M,'mower',12,6);M.O['12,6']=look(TEXT.gMower);
 put(M,'doorin',11,0,1,3,{walk:1});shiftExits(M,'lindgren');M.O['10,2']=look(TEXT.gDoorIn);
 for(const x of[5,6,7])door(M,x,8,'streets',x-5+37,9,'down');
 M.npcs=folkOf(isNight()?[]:[{id:'gary',x:8,y:5,dir:'left'}]);M.arrive=neighborArrive;return M}
// The Dobbses' living room (14 x 8): the hall closet (3, 2) is their odd door.
function buildDobbs(){const M=room('dobbs','THE DOBBS HOUSE',14,8,'c',{alpha:.72});
 put(M,'hallcloset',3,0,1,3,{walk:1});shiftExits(M,'dobbs');M.O['2,2']=look(TEXT.dCloset);
 put(M,'dsigns',6,0,5,3,{walk:1});lookAll(M,row(6,2,5),TEXT.dSigns);put(M,'tvwall',11,0,2,3,{walk:1,small:1});lookAll(M,['11,2','12,2'],TEXT.dTV);
 put(M,'sofa',5,5,3,1);lookAll(M,row(5,5,3),TEXT.dSofa);put(M,'armchair',10,5);M.O['10,5']=look(TEXT.dChair);put(M,'rug',4,4,6,2,{walk:1});
 door(M,7,7,'streets',16,23,'down');
 M.npcs=folkOf(isNight()&&!pattyGone()?[{id:'patty',x:9,y:5,dir:'left'}]:[]);M.arrive=neighborArrive;return M}
const pattyGone=()=>false;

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
 put(M,'sdesk',4,4,3,1);hotAll(M,row(4,4,3),salesDeskSpot());put(M,'cookies',11,5);M.O['11,5']=look(TEXT.sCookies);
 put(M,'smodel',1,6,3,1);lookAll(M,row(1,6,3),TEXT.sModel);put(M,'brochures',12,7);M.O['12,7']=look(TEXT.sRack);
 put(M,'gdoor',12,0,1,3,{walk:1});door(M,12,2,'model',1,3,'down');M.O['11,2']=look(TEXT.sDoor);
 for(const x of[6,7])door(M,x,8,'streets',x-4,23,'down');
 const NP=[{id:'courtney',x:5,y:3,dir:'down'}];if(ph()===0)NP.push({id:'emeka',x:5,y:6,dir:'up'});
 if(ph()===2)NP.push({id:'f1',x:9,y:6,dir:'left',talkAs:'buyer'},{id:'f2',x:10,y:5,dir:'left',talkAs:'buyer'});
 M.npcs=folkOf(NP);M.arrive=salesArrive;return M}
function salesDeskSpot(){return{name:'SALES DESK',look:TEXT.sDesk,opts:()=>has('denied')||ph()!==2?[]:[
 {use:'crack',label:'Get into her laptop',ok:()=>findDenied(TEXT.laptopCrack),fail:()=>said('Wrong password. Courtney looks over. You smile at the granite.')}]}}
async function salesArrive(){const F=G.flags;if(ph()!==2||F.cameo)return;F.cameo=1;
 const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
 await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';
 if(!L.a[k]){L.a[k]=1;await horror(tall?Object.assign({},HORRORS.cameo,{id:'cameo:tall'}):HORRORS.cameo,{who:[L]})}checkpoint()}

// ---- THE COUNTY RECORDS OFFICE (16 x 10), by day, in town ----
function buildRecords(){const M=room('records','COUNTY RECORDS',16,10,'v',{alpha:.78,light:'day'});
 put(M,'platbooks',1,0,6,3,{walk:1});hotAll(M,row(1,2,6),platBooksSpot());put(M,'seal',8,0,2,3,{walk:1});lookAll(M,['8,2','9,2'],TEXT.rFlag);
 put(M,'rcounter',4,5,7,1);hotAll(M,row(4,5,7),counterSpot());
 put(M,'flatfiles',1,4,2,2);hotAll(M,['1,4','2,4','1,5','2,5'],flatFilesSpot());put(M,'fiche',12,3);M.O['12,3']=look(TEXT.rFiche);put(M,'terminal',14,3);M.O['14,3']=terminalSpot();
 put(M,'rbench',11,8,3,1,{walk:0});lookAll(M,row(11,8,3),TEXT.rBench);
 door(M,7,9,'streets',15,29,'down');
 M.npcs=folkOf([{id:'lorraine',x:7,y:4,dir:'down'},{id:'f3',x:13,y:6,dir:'up',talkAs:'patron'}]);return M}
function platBooksSpot(){return{name:'PLAT BOOKS',look:TEXT.rBooks,opts:()=>has('plat')?[]:[
 {use:'records',label:'Dig through the oldest',ok:()=>findPlat(TEXT.rBooksSweep),fail:()=>said('Lots and blocks and dead men\'s names. It doesn\'t add up for you.')}]}}
function flatFilesSpot(){return{name:'FLAT FILES',look:TEXT.rFiles,opts:()=>has('plat')?[]:[
 {use:'sweep',label:'Go through the drawers',ok:()=>findPlat(TEXT.rFilesSweep),fail:()=>said('Drawer after drawer of Phase 1. The drawers squeal at you.')}]}}
function counterSpot(){return{name:'COUNTER',look:TEXT.rCounter,opts:()=>has('plat')?[]:[{label:'Read every plat book (time)',run:async()=>{addClock();await findPlat(TEXT.rLong)}}]}}
function terminalSpot(){return{name:'TERMINAL',look:TEXT.rTerm,opts:()=>has('denied')?[]:[
 {use:'crack',label:'Get into the staff menu',ok:()=>findDenied(TEXT.termCrack),fail:()=>said('ACCESS DENIED, in green. Lorraine clears her throat.')}]}}
async function findPlat(lines){await play(lines);clue('plat',TEXT.cPlat);checkpoint()}
async function findDenied(lines){await play(lines);clue('denied',TEXT.cDenied);checkpoint()}

// ---- PHASE 4 (44 x 30) ----
// Rows 0-2 the sky and hills. The dirt road in from the west (rows 13-15) with new curbs (rows 12 and 16), ending in a
// dirt cul-de-sac (x 35-43, rows 10-18). North of it: a slab, two houses in framing, one in house wrap, and at the
// cul-de-sac's head the lot (x 35-42, rows 3-9) where, at night, the finished house stands with every light on. South:
// the construction trailer, a portable toilet, lumber, a dumpster, sawhorses, a slab and a frame; the raw heap against the
// fence (the berm, 22-25, 25); the 1895 stone by the curb (42, 11); survey flags along the lot lines; orange safety fence
// and the dry hills (rows 27-29). Night 2 is the danger zone (spec 032, Danger zones).
const BEAT={claimant:[[5,23],[6,23],[7,23],[8,23],[9,23],[10,23],[11,23],[12,23],[13,23]],chainman:[[11,22],[12,22],[13,22],[14,22],[15,22],[16,22]],
 rodman:[[19,23],[20,23],[21,23],[22,23],[23,23],[24,23],[25,23],[26,23],[27,23]]};
function buildPhase4(){const N=isNight(),F=G.flags,p=ph(),M=blank('phase4','PHASE 4',44,30,'d');M.alpha=.94;M.warm='#ffd8a0';
 block(M,0,0,44,3);put(M,'skyline',0,0,44,3,{walk:1});lay(M,0,27,44,3,'h');block(M,0,27,44,3);
 lay(M,0,12,36,1,',');lay(M,0,16,36,1,',');lay(M,0,13,36,3,'r');lay(M,35,10,9,9,'r');put(M,'dirtbulb',35,10,9,9,{walk:1});
 // the north lots
 const lots=[[1,'slab'],[9,'frame'],[17,'wrap'],[25,'frame']];
 lots.forEach(([x,st],i)=>{put(M,'frame',x,st==='slab'?8:4,7,st==='slab'?3:7,{stage:st,seed:i});lookAll(M,row(x,10,7),TEXT[st==='frame'&&N?'frameNight':st])});
 // the lot at the cul-de-sac's head: bare by day; at night the finished house, its front door open on the last night
 if(N){put(M,'p4house',35,3,8,7);lookAll(M,row(35,9,8).filter(k=>k!=='40,9'),TEXT.p4house);open(M,40,9);put(M,'glowpool',40,10,1,1,{walk:1});
  if(p===3)M.warps['40,9']=()=>goTo('p4house',9,8,'up');else bounceDir(M,['40,9'],TEXT.p4door,'down');M.O['39,9']=look(p===3?TEXT.p4doorOpen:TEXT.p4door)}
 else{put(M,'emptylot',35,4,8,6,{walk:1});block(M,35,4,8,5);lookAll(M,row(35,8,8),TEXT.lot)}
 // the old stone by the curb
 put(M,'monument',42,11);M.O['42,11']=monumentSpot();
 // the south side: the trailer and the site
 put(M,'trailer',2,18,7,3);open(M,5,20);M.warps['5,20']=trailerDoor;lookAll(M,['3,20','4,20','6,20','7,20'],N?TEXT.trailerShut:TEXT.trailer);
 put(M,'john',10,19);M.O['10,19']=look(TEXT.john);
 put(M,'lumber',13,19,2,1,{v:0});put(M,'lumber',13,21,2,1,{v:1});lookAll(M,['13,19','14,19'],TEXT.lumberT);
 if(p===3)hotAll(M,['13,21','14,21'],{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:p4']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:p4']});
 else lookAll(M,['13,21','14,21'],TEXT.lumberT);
 put(M,'dumpster',17,19,2,1);lookAll(M,['17,19','18,19'],TEXT.dumpsterT);
 put(M,'saw',21,17,1,1,{sign:1});M.O['21,17']=look(TEXT.sawT);put(M,'saw',3,23);M.O['3,23']=look(TEXT.sawT);
 put(M,'frame',26,18,7,3,{stage:'slab',seed:5});lookAll(M,row(26,20,7),TEXT.slab);
 put(M,'frame',34,20,7,7,{stage:'frame',seed:6});lookAll(M,row(34,26,7),N?TEXT.frameNight:TEXT.frame);
 put(M,'fence',0,26,34,1,{walk:1});lookAll(M,row(0,26,34),TEXT.fence);block(M,0,26,34,1);
 // the raw heap against the fence: what was cleared off Lot 1 in April
 put(M,'heap',21,24,5,2);hotAll(M,row(21,25,5).concat(row(21,24,5)),heapSpot());
 put(M,'flags',0,11,35,1,{walk:1,row:1});put(M,'flags',0,17,26,1,{walk:1,row:1});lookAll(M,['8,11','16,11','24,11','4,17','12,17'],TEXT.flags);
 put(M,'roadsign',34,12);M.O['34,12']=look(TEXT.roadSign);put(M,'roadsign',8,16,1,1,{walk:0});M.O['8,16']=look(TEXT.roadSign);
 lookAll(M,row(0,27,44),TEXT.hillsT);block(M,41,20,3,7);
 M.warps['0,13']=M.warps['0,14']=M.warps['0,15']=()=>goTo('streets',50,27,'left');M.O['1,13']=look(TEXT.back);
 const NP=[];
 if(p===0)NP.push({id:'wade',x:6,y:21,dir:'down'},{id:'f3',x:12,y:11,dir:'up',talkAs:'worker'});
 else if(p===2){NP.push({id:'wade',x:30,y:14,dir:'left'},{id:'mason',x:2,y:12,dir:'right'});
  if(!F.trailer)NP.push({id:'brent',x:4,y:21,dir:'down'},{id:'f3',x:7,y:21,dir:'down',talkAs:'duane'});else NP.push({id:'f3',x:22,y:19,dir:'down',talkAs:'worker'})}
 else if(p===3&&!F.mason)NP.push({id:'mason',x:8,y:24,dir:'up',talkAs:'masonN'});
 M.npcs=folkOf(NP);
 if(p===3){
  M.roamers=[
   {id:'claimant',types:['claimant'],sprite:'claimant',name:'The claimant',skulls:2,tags:TOWN_T,path:BEAT.claimant,look:'A man in a long dust coat walks a line back and forth past the sawhorse, a paper in his hand, reading it, looking up, reading it. His face is smooth and pale. Mason\'s right behind that sawhorse.',guard:walkMason,after:p4Check},
   {id:'chainman',types:['chainman'],sprite:'chainman',name:'The chainman',skulls:1,tags:TOWN_T,path:BEAT.chainman,look:'A man in a duster walks back and forth by the lumber with a chain over his shoulder, counting links out loud with no mouth.',guard:openBox,after:p4Check},
   {id:'rodman',types:['rodman'],sprite:'rodman',name:'The rodman',skulls:1,tags:TOWN_T,path:BEAT.rodman,look:'A thin man walks the fence line holding a striped survey rod straight up, stopping, holding it, waiting for a signal from nobody.',guard:null,after:p4Check}];
  M.danger=true}
 M.arrive=phase4Arrive;
 return M}
function monumentSpot(){const F=G.flags;return{name:'OLD STONE',look:()=>said(has('monument')?TEXT.monumentDone:TEXT.monument),opts:()=>has('monument')||!isNight()?[]:[
 {use:'sweep',label:'Scrape the paint off',ok:()=>readMonument(TEXT.monSweep),fail:()=>said('Paint and dirt. You can\'t make it out in the dark.')},
 {use:'records',label:'Read what kind of stone it is',ok:()=>readMonument(TEXT.monRead),fail:()=>said('A survey stone. Old. That\'s all you\'ve got.')}]}}
// no checkpoint between the clue and the chainmen: a lost fight goes back to before the stone, so the fight comes again
async function readMonument(lines){const F=G.flags;await play(lines);clue('monument',TEXT.cMonument);
 if(F.chain){checkpoint();return}await said(TEXT.chainLook);
 const r=await battle(['chain1','chain2'],{story:true,intro:TEXT.chainIntro});if(r==='lose')return gameOver();
 F.chain=1;await play(TEXT.chainDone);rebuild();checkpoint()}
function heapSpot(){return{name:'THE HEAP',look:TEXT.heap,opts:()=>has('graves')?[]:[
 {use:'sweep',label:'Dig where it\'s loose',ok:()=>findGraves(TEXT.heapSweep),fail:()=>said('Roots and dirt. The heap slides back into your hole.')},
 {use:'examine',label:'Read the cut',ok:()=>findGraves(TEXT.heapExam),fail:()=>said('Bulldozer tracks. Dirt. You can\'t read it.')}]}}
async function findGraves(lines){await play(lines);await horror(HORRORS.graves);clue('graves',TEXT.cGraves);checkpoint()}
// the trailer's door: Brent's scene on day 2, then its papers; locked otherwise
async function trailerDoor(){const F=G.flags,p=ph();
 if(p===2&&!F.trailer){G.dir='down';await stepBack();return trailerScene()}
 if(p===2&&F.trailer){G.dir='down';await stepBack();return hotspot(trailerSpot(),'trailer')}
 await said(isNight()?TEXT.trailerShut:TEXT.trailerDay);G.dir='down';await stepBack()}
function trailerSpot(){const O=TEXT.trailerOpt;return{name:'TRAILER',look:TEXT.trailerIn,opts:()=>{const o=[];
 if(!has('graves'))o.push({use:'sweep',label:O.sweep,ok:()=>findGraves(TEXT.trailerSweep),fail:()=>said('Invoices, change orders, a calendar of trucks. Nothing.')});
 if(!has('denied'))o.push({use:'paper',label:O.paper,ok:()=>findDenied(TEXT.trailerPaper),fail:()=>said('Permits, inspections, bids. Built so nobody reads it.')});
 return o}}}
async function trailerScene(){const F=G.flags;
 await cut('trailer',()=>play(TEXT.trailerQ));
 const talked=async(lines,how)=>{F.trailer=how||'talked';await play(lines);rebuild();checkpoint()};
 const O=TEXT.trailerOpts;
 await hotspot({name:'BRENT',opts:[
  {use:'lean',label:O.lean,ok:()=>talked(TEXT.trailerLean),fail:async()=>{await said(TEXT.trailerFail);await fightTrailer()}},
  {use:'calm',label:O.calm,ok:()=>talked(TEXT.trailerCalm),fail:async()=>{await said(TEXT.trailerFail);await fightTrailer()}},
  {use:'read',label:O.read,mod:-10,ok:()=>talked(TEXT.trailerRead),fail:async()=>{await said(TEXT.trailerFail);await fightTrailer()}},
  {label:O.badge,run:async()=>{await talked(TEXT.trailerBadge,'badge');await overstepHere('public')}},
  {label:O.fight,run:fightTrailer},
  {label:O.leave,run:async()=>{}}]},'trailerq',{scene:true})}
async function fightTrailer(){const F=G.flags;
 EN.brent.acts=EN.luis.acts={hit:runOrHit};
 const r=await battle(['duane','brent','luis'],{story:true,intro:TEXT.trailerIntro});if(r==='lose')return gameOver();
 F.trailer='fought';await play(TEXT.trailerDone);rebuild();checkpoint();await overstepHere('seen')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}
// night 2: the danger zone, with On guard or Pathfinder
async function phase4Arrive(){const F=G.flags;if(ph()!==3||F.n2p4)return;F.n2p4=1;
 await cut('n2p4',()=>play(TEXT.n2arrive));
 if(F.deduce==='wrong'){await said(TEXT.n2wrong);checkpoint();return}
 const L=lead();
 if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
  if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
 else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
  await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[2,12],[8,12],[14,12],[20,12],[26,12],[32,12],[36,11],[38,11],[40,10]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
 checkpoint()}
// anything on Phase 4 at night is unseen: a Loud fight still rolls Luck, with no penalty
async function p4Check(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
async function openBox(){await lanternBox('p4',['firstaid','roadflare','molotov'],TEXT.boxLine);rebuild()}
async function walkMason(){const F=G.flags;if(F.mason)return;F.mason=1;await play(TEXT.masonDo);rebuild();checkpoint()}

// ---- THE HOUSE ON PHASE 4, inside (18 x 10), night only ----
// Reached through Ada's closet, or at night through any of the odd doors; you arrive at its own closet door (14, 2), the
// way back to wherever you came in. The Vales at the table, Ada at its end by Hattie's chair. On the last night its front
// door (9, 9) opens onto Phase 4, its back door (5, 2) onto Lot 1, and a door that wasn't there (16, 2) onto a room in
// Ashby (the door this case leaves behind).
function buildP4House(){const F=G.flags,p=ph(),M=room('p4house','THE HOUSE ON PHASE 4',18,10,'w',{alpha:.32,warm:'#fff4d0',light:'night',creep:'late'});
 put(M,'kstove',1,3);M.O['1,3']=stoveSpot();put(M,'ksink',2,3);M.O['2,3']=look(TEXT.hSink);put(M,'kfridge',4,3);M.O['4,3']=look(TEXT.hFridge);
 put(M,'dinner',6,5,5,1,{book:!bookOut()});hotAll(M,row(6,5,5),tableSpot());put(M,'hchairs',6,4,5,1,{walk:1});put(M,'hchair',11,6);M.O['11,6']=look(TEXT.hChair);
 put(M,'photos',6,0,5,3,{walk:1});hotAll(M,row(6,2,5),photosSpot());put(M,'hwin',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.hWindow);
 put(M,'hlamp',15,6);M.O['15,6']=look(TEXT.hLamp);put(M,'hlamp',1,7);M.O['1,7']=bibleSpot();
 put(M,'hcloset',14,0,1,3,{walk:1,ajar:1});shiftExits(M,'p4house',['14,2']);M.O['13,2']=M.O['15,2']=look(TEXT.hCloset);
 // the back door onto Lot 1: the last night only
 put(M,'backdoor',5,0,1,3,{walk:1,lit:p===3});open(M,5,2);
 if(p===3)M.warps['5,2']=()=>goTo('lot1',9,4,'down');else M.warps['5,2']=async()=>{await said(TEXT.hBackShut);G.dir='down';await stepBack()};
 // the door that wasn't there (the last night): onto a room in Ashby, unless it's been shut
 if(p===3){put(M,'adoor',16,0,1,3,{walk:1,ajar:F.adoor!=='shut'});shiftExits(M,'p4house',['16,2']);
  if(F.adoor==='shut'){M.warps['16,2']=async()=>{await said(TEXT.adoorBounce);G.dir='down';await stepBack()}}
  M.O['15,2']=M.O['16,2']=adoorSpot();M.v=F.adoor||''}
 open(M,9,9);if(p===3)M.warps['9,9']=()=>goTo('phase4',40,10,'down');else bounceDir(M,['9,9'],TEXT.hFront,'up');M.O['8,9']=M.O['10,9']=look(p===3?TEXT.hFrontOpen:TEXT.hFront);
 // the Vales at the table; Ada at its end while she's here
 const NP=[{id:'mercy',x:5,y:5,dir:'right'},{id:'amos',x:7,y:4,dir:'down'},{id:'ruth',x:8,y:4,dir:'down'},{id:'thomas',x:9,y:4,dir:'down'}];
 if(adaInHouse())NP.push({id:'ada',x:11,y:5,dir:'left',talkAs:'adaH'});
 M.npcs=folkOf(NP);M.arrive=houseArrive;
 return M}
const adaInHouse=()=>{const F=G.flags,p=ph();if(p===1)return!F.adaN1;if(p===3)return!F.adaBack||!!F.adaLost;return false};
function stoveSpot(){return{name:'STOVE',look:TEXT.hStove,opts:()=>{const o=[];
 if(!has('rooms'))o.push({use:'examine',label:'Look at the kitchen',ok:()=>findRooms(TEXT.kitchenExam),fail:()=>said('A kitchen. A nice one. You can\'t say what\'s wrong with it.')},
  {use:'sweep',label:'Go through the drawers',ok:()=>findRooms(TEXT.kitchenSweep),fail:()=>said('Spoons. A whisk. Nothing.')});
 if(holderOf('play'))o.push({label:TEXT.burnOpt,run:burnBook});
 if(holderOf('side'))o.push({label:TEXT.burnSideOpt,run:burnSide});
 return o}}}
async function findRooms(lines){await play(lines);clue('rooms',TEXT.cRooms);checkpoint()}
function tableSpot(){const F=G.flags;return{name:'TABLE',look:()=>said(bookOut()?TEXT.bookGone:TEXT.hTableBook),opts:()=>bookOut()?[]:[{label:TEXT.bookOpt,run:takeBook}],used:()=>bookOut()}}
async function takeBook(){const F=G.flags;if(F.bookOut)return;F.bookOut='taken';await play(TEXT.bookDo);await horror(HORRORS.book);await pickup('play');rebuild();checkpoint()}
async function burnBook(){const h=holderOf('play');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.bookOut='burned';await play(TEXT.burnDo);checkpoint()}
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnSideQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-phase-four.side-burned');await play(TEXT.burnSideDo);checkpoint()}
function photosSpot(){return{name:'PHOTOGRAPHS',look:TEXT.hPhotos,opts:()=>has('vales')?[]:[
 {use:'sweep',label:'Look closer',ok:()=>findVales(TEXT.photoSweep),fail:()=>said('Pale faces in old frames. You can\'t make them out.')}]}}
function bibleSpot(){return{name:'LAMP TABLE',look:TEXT.hBible,opts:()=>has('vales')?[]:[
 {use:'records',label:'Read the family register',ok:()=>findVales(TEXT.bibleRead),fail:()=>said('Old ink, old names. The hands run together.')}]}}
async function findVales(lines){await play(lines);clue('vales',TEXT.cVales);checkpoint()}
// the place door (the last night): shut it (Craft, Occult or Melee) or leave it
function adoorSpot(){const F=G.flags,O=TEXT.adoorOpts;
 return{name:'DOOR',look:()=>said(F.adoor==='shut'?TEXT.adoorShut:TEXT.adoorLook),opts:()=>F.adoor==='shut'?[]:[
  {use:'fix',label:O.fix,ok:shutAdoor,fail:()=>said(TEXT.adoorFail)},{use:'ward',label:O.ward,ok:shutAdoor,fail:()=>said(TEXT.adoorFail)},{use:'force',label:O.force,ok:shutAdoor,fail:()=>said(TEXT.adoorFail)}]}}
async function shutAdoor(){G.flags.adoor='shut';await said(TEXT.adoorDo);rebuild();checkpoint()}
// the house's first look each night; on the last night, if it's late and the play's still on the table, Ada's sat down
async function houseArrive(){const F=G.flags,p=ph();
 if(p===1&&!F.h1){F.h1=1;await cut('house1',async()=>{await play(TEXT.n1house);await play(TEXT.n1house2)});await horror(HORRORS.table);await noticeShift('doors','disturbing');checkpoint()}
 else if(p===1)await noticeShift('doors','disturbing');
 if(p===3&&!F.h2){F.h2=1;F.lateAt=late()?1:0;
  if(F.lateAt&&!bookOut()&&!F.adaBack){F.adaLost=F.lostAtHouse=1}
  rebuild();
  await cut('house2',()=>play(F.adaLost?TEXT.n2late:F.adaBack?TEXT.n2house.slice(0,1):TEXT.n2house));
  if(!F.h1)await horror(HORRORS.table);await noticeShift('doors','disturbing');checkpoint()}}
// ---- A ROOM IN ASHBY (12 x 8), behind the door that wasn't there: the door you came through (left wall) always takes
// you back; its own door to the hall won't open ----
function buildAshby(){const F=G.flags,M=room('ashby','A ROOM IN ASHBY',12,8,'c',{light:'night',creep:'middle',alpha:.6,warm:'#f0e0c0'});
 shiftExits(M,'ashby');M.O['0,3']=M.O['0,5']=look(TEXT.ashBack);
 put(M,'dbed',8,3,3,2);lookAll(M,['8,3','9,3','10,3','8,4','9,4','10,4'],TEXT.ashBed);
 put(M,'dwin',4,0,3,3,{walk:1});lookAll(M,row(4,2,3),TEXT.ashWin);put(M,'dposters',8,0,3,3,{walk:1});lookAll(M,row(8,2,3),TEXT.ashPoster);
 put(M,'ddesk',1,3,2,1);hotAll(M,['1,3','2,3'],{name:'DESK',look:()=>said(G.fs.used['opt:ashdesk']?TEXT.ashDesk:TEXT.ashDesk),opts:[{use:'sweep',label:'Look in the drawer',once:'ashdesk',ok:async()=>{await said(TEXT.ashDeskSweep);await pickup('firstaid');await pickup('energy');checkpoint()},fail:()=>said('Pens, a charger, a script with lines highlighted. Nothing you need.')}]});
 put(M,'laundry',3,6);M.O['3,6']=look(TEXT.ashLaundry);
 open(M,6,7);bounceDir(M,['6,7'],TEXT.ashDoor,'up');
 M.arrive=async()=>{if(!F.ash){F.ash=1;await play(TEXT.ashArrive);checkpoint()}};
 return M}

// ---- LOT 1, BLOCK 1: night 2, the finale area (20 x 14) ----
// The house's back wall across the top with its back door (9, 3), the way home; bare graded dirt to the lot lines, survey
// flags, the cottonwood's stump and the opened dugout lower left; the Land Agent at his transit at the far right corner.
// Two rows in front of him (row 9, x 14-18) and talking to him ask Go on / Not yet. The way back and everything else on
// the lot are reached without crossing that row.
function buildLot1(){const F=G.flags,M=blank('lot1','LOT 1, BLOCK 1',20,14,'d','night');M.alpha=.84;M.warm='#ffe0a0';M.creep='late';
 block(M,0,0,20,4);put(M,'p4back',0,0,20,4,{walk:1});lookAll(M,['6,3','7,3','11,3','12,3'],TEXT.houseBack);
 open(M,9,3);M.warps['9,3']=()=>goTo('p4house',5,3,'down');
 block(M,0,0,1,14);block(M,19,0,1,14);block(M,0,13,20,1);lay(M,0,12,20,2,'h');block(M,0,12,20,2);
 put(M,'flags',1,11,18,1,{walk:1,row:1});lookAll(M,row(1,12,18),TEXT.lotFlags);put(M,'flags',1,4,1,7,{walk:1,col:1});
 put(M,'stump',3,6,2,1);lookAll(M,['3,6','4,6'],TEXT.stump);
 put(M,'dugout',2,8,3,2);lookAll(M,row(2,8,3).concat(row(2,9,3)),TEXT.dugout);
 put(M,'transit',16,5);M.O['16,5']=look(TEXT.transit);
 const NP=[];if(!F.boss)NP.push({id:'agent',x:16,y:7,dir:'down'});
 M.npcs=NP.map(n=>folk(n,bossAsk));
 M.art=Object.assign(Object.create(window.PFA),{folk:(id,dir,bl,MM)=>id==='agent'&&window.PFB?PFB.mapSprite(bl):PFA.folk(id,dir,bl,MM)});
 M.onStep=async()=>{if(!F.boss&&G.y===9&&G.x>=14&&G.x<=18){held=[];await bossAsk()}};
 M.arrive=lotArrive;
 return M}

const MAPS={streets:buildStreets,okafor:buildOkafor,adaroom:buildAdaRoom,castillo:buildCastillo,lindgren:buildLindgren,dobbs:buildDobbs,
 model:buildModel,sales:buildSales,records:buildRecords,phase4:buildPhase4,p4house:buildP4House,ashby:buildAshby,lot1:buildLot1};

// ================= THE WRONG DOORS (spec 026) =================
// By day (state 'a') each odd door opens onto the next house round: the Okafors' pantry onto the Castillos' pantry,
// theirs onto the Lindgrens' door into the house, that onto the Dobbses' hall closet, and that onto the Okafors' pantry.
// At night (state 'b') every one of them, and Ada's closet, opens into the house on Phase 4. Each is marked back: if you
// came in through it, it returns you where you came in (two-way); come in by the front door and it leads on. The house's
// closet door is the way back to wherever you came in by. On the last night its door onto a room in Ashby is a wrong
// door too, two-way. Hub: the streets, where the car is; goals: the streets and Lot 1 (the last night's goal).
const INTO_HOUSE={to:'p4house',x:14,y:3,dir:'down',wrong:true};
const SHIFTS={states:{okafor:['a','b'],castillo:['a','b'],lindgren:['a','b'],dobbs:['a','b'],adaroom:['a','b']},hub:'streets',goals:['streets','lot1'],
 links:[['streets','okafor'],['okafor','adaroom'],['streets','castillo'],['streets','lindgren'],['streets','dobbs'],
  ['streets','model'],['streets','sales'],['model','sales'],['streets','phase4'],['streets','records'],['p4house','lot1']],
 exits:{
  okafor:{'4,2':{back:true,to:'castillo',x:10,y:3,dir:'down',wrong:true,notice:'doors',states:{b:INTO_HOUSE}}},
  castillo:{'10,2':{back:true,to:'lindgren',x:11,y:3,dir:'down',wrong:true,notice:'doors',states:{b:INTO_HOUSE}}},
  lindgren:{'11,2':{back:true,to:'dobbs',x:3,y:3,dir:'down',wrong:true,notice:'doors',states:{b:INTO_HOUSE}}},
  dobbs:{'3,2':{back:true,to:'okafor',x:4,y:3,dir:'down',wrong:true,notice:'doors',states:{b:INTO_HOUSE}}},
  adaroom:{'5,2':{to:'adaroom',x:5,y:3,dir:'down',states:{b:INTO_HOUSE}},'6,2':{to:'adaroom',x:6,y:3,dir:'down',states:{b:INTO_HOUSE}}},
  p4house:{'14,2':{back:true,to:'adaroom',x:5,y:3,dir:'down'},'16,2':{to:'ashby',x:1,y:4,dir:'right',wrong:true}},
  ashby:{'0,4':{back:true,to:'p4house',x:16,y:3,dir:'down'}}}};

// ================= THE CAR AND THE DAY =================
function carOpts(){const p=ph(),o=[];
 if(p===0||p===2)o.push({label:TEXT.carOpt.county,run:async()=>{await said(TEXT.countyGo);await goTo('records',7,8,'up');return true}});
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'okafor',9,7,'up')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:sleepNight1});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:waitNight2});
 if(p===0||p===2)o.push({label:TEXT.carOpt.rest,run:restCar});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal,after){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setDoors();await play(lines);if(after)await after();if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
// night 1 ends: if Ada was left in the house, she stayed longer (the clock)
async function sleepNight1(){const F=G.flags;
 return turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'streets',15,29,'up',1,async()=>{if(!F.adaN1){F.adaN1=1;F.leftN1=1;addClock();await said(TEXT.sleepLate)}})}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'streets',15,29,'up')}
// resting costs time: the soft clock (spec 032)
async function restCar(){await fade(1);await play(TEXT.rest);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the car phone as day 2 turns. Right needs (`vales` or `plat`) and (`graves` or `ada`); the half answer needs
// `denied`. A wrong answer costs time and Phase 4's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('vales')||has('plat'))&&(has('graves')||has('ada'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('denied')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE OKAFORS =================
async function okaforArrive(){const F=G.flags;
 if(ph()===1&&!F.okN1){F.okN1=1;await cut('okN1',()=>play(TEXT.okN1));checkpoint()}
 if(ph()===3&&!F.okN2){F.okN2=1;await cut('okN2',async()=>{await play(TEXT.okN2);if(F.family&&!F.adaBack)await play([TEXT.okN2Fam])});checkpoint()}
 await neighborArrive()}
async function adaRoomArrive(){const F=G.flags;if(ph()===1&&!F.adaN1&&!F.gone1){F.gone1=1;await play(TEXT.adaGoneN1);checkpoint()}}
async function talkRachel(){const F=G.flags,R=TEXT.rachel,p=ph();
 if(p===1)return play([['RACHEL','I\'m sorry. We\'re... it\'s been a summer.']]);
 if(p===3)return play(TEXT.okN2.slice(1));
 if(has('ada'))return play(R.told);
 if(!hwLost()){await play(p===0?R.day1:R.day2);return tellAda()}
 await play(R.lost);const O=TEXT.rachelOpts;
 await hotspot({name:'RACHEL',opts:[{use:'read',label:O.read,mod:adaMod,ok:tellAda,fail:()=>play([R.lost[1]])},{use:'talk',label:O.talk,mod:adaMod,ok:tellAda,fail:()=>play([R.lost[1]])},
  {label:O.who,run:async()=>{await said(TEXT.rachelWho);await overstepHere('seen');await tellAda()}}]},'rachel')}
async function tellAda(){await play(TEXT.rachelTell);clue('ada',TEXT.cAda);checkpoint()}
async function talkEmeka(){const F=G.flags,E=TEXT.emeka,p=ph();
 if(p===0)return play(E.day1);if(p===2)return play(E.day2);if(p===3)return play(E.n2);
 await play(E.n1);
 // the Family moment (night 1): once Ada's home again, send her parents up to her. It takes the evening (the clock).
 if(F.family||!F.adaN1||!holdersOf('Family').length)return;
 await hotspot({name:'EMEKA',opts:[{label:TEXT.famOpt,run:familyMoment}]},'fam')}
async function familyMoment(){const F=G.flags;if(F.family)return;const m=holdersOf('Family')[0]||lead();
 const r=await askNotYet(forM(TEXT.famQ,m),TEXT.turnOpts);if(r!==0)return;
 F.family=1;addClock();await fade(1);await playM(TEXT.famDo,m);for(const c of holdersOf('Family'))await motivate(c);checkpoint();await fade(0)}
async function talkAda(){const F=G.flags,A=TEXT.ada,p=ph();
 if(isNight())return play(A.home);
 if(has('ada'))return play(A.told);
 await play(p===0?A.day1:A.day2);
 const got=async()=>{await play(TEXT.adaRead);clue('ada',TEXT.cAda);checkpoint()};
 await hotspot({name:'ADA',opts:[{use:'read',label:TEXT.adaOpt,mod:adaMod,ok:got,fail:()=>play(TEXT.adaNo)},{use:'talk',label:TEXT.adaOpt,mod:()=>adaMod()-10,ok:got,fail:()=>play(TEXT.adaNo)}]},'ada')}

// ================= THE VALES AND ADA IN THE HOUSE =================
async function talkMercy(){const F=G.flags,V=TEXT.mercy,p=ph();
 if(p===3&&F.adaLost)return play(V.late);
 if(p===3&&F.adaBack){if(!F.mercyBack){F.mercyBack=1;return play(V.n2back)}return play(V.told)}
 await play(p===3?V.n2:has('vales')?V.told:V.n1);if(has('vales'))return;
 await hotspot({name:'MRS. VALE',opts:[{use:'read',label:TEXT.mercyOpt,ok:async()=>{await play(TEXT.mercyRead);clue('vales',TEXT.cVales);checkpoint()},fail:()=>play(TEXT.mercyNo)}]},'mercy')}
async function talkAdaHouse(){const F=G.flags,p=ph();
 if(p===1){await play(TEXT.adaN1);return hotspot({name:'ADA',opts:[{label:TEXT.adaN1Opt,run:async()=>{F.adaN1=1;await play(TEXT.adaN1Go);rebuild();checkpoint()}}]},'adaN1')}
 if(F.adaLost)return play(TEXT.adaHattie);
 if(F.adaBack)return;
 await play(TEXT.adaN2);const O=TEXT.adaOpts;
 await hotspot({name:'ADA',opts:()=>{const o=[];
  if(F.family)o.push({label:O.rachel,run:()=>reachAda(TEXT.adaRachel)});
  if(holderOf('horse'))o.push({label:O.horse,run:()=>reachAda(TEXT.adaHorse)});
  if(F.deduce==='right')o.push({label:O.word,run:()=>reachAda(TEXT.adaWord)});
  if(!o.length)o.push({use:'calm',label:O.call,mod:adaMod,ok:()=>reachAda(TEXT.adaCall),fail:()=>said(TEXT.adaNo)},
   {use:'read',label:O.read,mod:()=>adaMod()-10,ok:()=>reachAda(TEXT.adaCall),fail:()=>said(TEXT.adaNo)},
   {use:'talk',label:O.talk,mod:adaMod,ok:()=>reachAda(TEXT.adaCall),fail:()=>said(TEXT.adaNo)});
  o.push({label:O.sit,run:async()=>{addClock();await reachAda(TEXT.adaSlow)}});
  return o}},'adaN2')}
async function reachAda(lines){const F=G.flags;if(F.adaBack||F.adaLost)return;F.adaBack=1;await play(lines);await said(TEXT.adaGo);rebuild();checkpoint()}

// ================= THE PEOPLE =================
async function talkCourtney(){const F=G.flags,C=TEXT.courtney,p=ph();if(!has('denied'))await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(chief()||(noticed()&&p===2&&!has('denied')&&F.courtneyShut))return play(C.noticed);
 if(has('denied'))return play(p===0?C.day1:C.told);
 await play(p===0?C.day1:C.day2);if(p!==2)return;
 if(noticed())F.courtneyShut=1;
 await hotspot({name:'COURTNEY',opts:[{use:'read',label:TEXT.courtneyOpt,ok:async()=>{await play(TEXT.courtneyRead);clue('denied',TEXT.cDenied);checkpoint()},fail:()=>play(TEXT.courtneyNo)}]},'courtney')}
async function talkWade(){const F=G.flags,W=TEXT.wade,p=ph();if(!has('graves'))await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(p===0)return play(W.day1);
 if(F.reported)return play(W.done);
 if(chief()&&!has('graves')){await play(W.chief);return hotspot({name:'WADE',opts:[{use:'lean',label:TEXT.wadeOpts.lean,ok:wadeGraves,fail:()=>play(TEXT.wadeNo)}]},'wade')}
 await play(has('graves')?W.told:W.day2);
 const O=TEXT.wadeOpts;
 await hotspot({name:'WADE',opts:()=>{const o=[];
  if(!has('graves'))o.push({use:'read',label:O.read,ok:wadeGraves,fail:()=>play(TEXT.wadeNo)},{use:'lean',label:O.lean,ok:wadeGraves,fail:()=>play(TEXT.wadeNo)});
  else{if(holdersOf('Find the truth').length)o.push({label:TEXT.truthOpt,run:truthMoment});
   o.push({use:'calm',label:O.call,ok:()=>report(TEXT.wadeCall),fail:()=>play(TEXT.wadeCallNo)},{use:'lean',label:O.call,ok:()=>report(TEXT.wadeCall),fail:()=>play(TEXT.wadeCallNo)})}
  return o}},'wade')}
async function wadeGraves(){await play(TEXT.wadeGraves);await horror(HORRORS.graves);clue('graves',TEXT.cGraves);checkpoint()}
async function report(lines){const F=G.flags;if(F.reported)return;F.reported=1;await play(lines);checkpoint()}
// the Find the truth moment (day 2): dig the graves out with Wade and get it on the record. It takes the afternoon.
async function truthMoment(){const F=G.flags;if(F.reported)return;const m=holdersOf('Find the truth')[0]||lead();
 const r=await askNotYet(forM(TEXT.truthQ,m),TEXT.turnOpts);if(r!==0)return;
 F.reported=1;addClock();await fade(1);await playM(TEXT.truthDo,m);await play(TEXT.wadeCall.slice(1));for(const c of holdersOf('Find the truth'))await motivate(c);checkpoint();await fade(0)}
async function talkGary(){const F=G.flags,Gy=TEXT.gary;
 if(isNight())return play(Gy.night);
 if(ph()===2&&!F.garyLine){F.garyLine=1;await play(TEXT.garyLine)}else await play(has('rooms')?Gy.told:Gy.day);
 if(has('rooms'))return;const got=async()=>{await play(TEXT.garyRooms);clue('rooms',TEXT.cRooms);checkpoint()};
 await hotspot({name:'GARY',opts:[{use:'read',label:TEXT.garyOpt,ok:got,fail:()=>play(TEXT.garyNo)},{use:'talk',label:TEXT.garyOpt,ok:got,fail:()=>play(TEXT.garyNo)}]},'gary')}
async function talkMarisol(){const Mr=TEXT.marisol;await play(has('rooms')?Mr.told:isNight()?Mr.night:Mr.day);
 if(has('rooms'))return;const got=async()=>{await play(TEXT.marisolRooms);clue('rooms',TEXT.cRooms);checkpoint()};
 await hotspot({name:'MARISOL',opts:[{use:'read',label:TEXT.marisolOpt,ok:got,fail:()=>play(TEXT.marisolNo)},{use:'talk',label:TEXT.marisolOpt,ok:got,fail:()=>play(TEXT.marisolNo)}]},'marisol')}
// Patty: her name slipping once on day 2, and the page in her tote
async function talkPatty(){const F=G.flags,P=TEXT.patty;
 if(isNight())await play(P.night);else if(ph()===2&&!F.pattyName){F.pattyName=1;await play(P.day2)}else if(!F.patty1){F.patty1=1;await play(P.day1)}else await play(P.again);
 if(F.side)return;
 await play(TEXT.pageSee);
 const take=async lines=>{F.side='taken';await play(lines);await said(TEXT.pageGot);await pickup('side');checkpoint()};
 await hotspot({name:'PATTY',opts:()=>F.side?[]:(has('denied')?[{label:TEXT.pageDenied,run:()=>take(TEXT.pageGive)}]:[]).concat([
  {use:'read',label:TEXT.pageOpt,ok:()=>take(TEXT.pageRead),fail:()=>play(TEXT.pageNo)},
  {use:'talk',label:TEXT.pageOpt,ok:()=>take(TEXT.pageTalk),fail:()=>play(TEXT.pageNo)}])},'patty')}
async function talkMason(){const F=G.flags;await play(TEXT.mason.day);if(F.masonShroom)return;
 const get=async()=>{F.masonShroom=1;await play(TEXT.masonShroom);await pickup('shrooms');checkpoint()};
 await hotspot({name:'MASON',opts:[{use:'talk',label:TEXT.masonOpt,ok:get,fail:()=>play(TEXT.masonNo)},{item:'cash',label:'Pay him for some',run:get}]},'mason')}
async function talkMasonN(){await said(TEXT.masonLook);await hotspot({name:'MASON',opts:[{label:TEXT.masonOpt2,run:walkMason}]},'masonN')}
async function talkLorraine(){const F=G.flags,L=TEXT.lorraine,O=TEXT.lorOpts;
 await play(chief()?L.chief:has('plat')&&has('denied')&&F.vacation?L.told:L.day);
 await hotspot({name:'LORRAINE',opts:()=>{const o=[];
  if(!has('plat')){o.push({use:'paper',label:O.plat,ok:()=>findPlat(TEXT.lorPlat),fail:()=>play(TEXT.lorNo)});if(!chief())o.push({use:'talk',label:O.talk,ok:()=>findPlat(TEXT.lorPlat),fail:()=>play(TEXT.lorNo)})}
  if(!has('denied'))o.push({use:'paper',label:O.denied,ok:()=>findDenied(TEXT.lorDenied),fail:()=>play(TEXT.lorNo)});
  if(has('plat')&&!F.vacation)o.push({label:O.copy,run:async()=>{F.vacation=1;await play([TEXT.lorCopy]);await said(TEXT.vacationDo);await pickup('vacation');checkpoint()}});
  return o}},'lorraine')}
const valeTalk=k=>()=>play(TEXT.vale[k]);
const TALK={ada:talkAda,adaH:talkAdaHouse,rachel:talkRachel,emeka:talkEmeka,courtney:talkCourtney,wade:talkWade,gary:talkGary,marisol:talkMarisol,patty:talkPatty,
 mason:talkMason,masonN:talkMasonN,lorraine:talkLorraine,mercy:talkMercy,amos:valeTalk('amos'),ruth:valeTalk('ruth'),thomas:valeTalk('thomas'),
 brent:()=>trailerScene(),duane:()=>play(TEXT.duane)};

// ================= LOT 1 AND THE BOSS =================
async function lotArrive(){const F=G.flags;if(F.lot)return;F.lot=1;
 await cut('lot1',async()=>{await play(TEXT.lot1a);await play(TEXT.lot1b)});
 await horror(HORRORS.lot);checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===9)StudioMove.place(G,G.x,10,'down')}
// The Land Agent (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 62 HP; −7 if the graves are on the
// record, −7 if the play is out of the house, −6 if Ada is home; how Golden Years ended moves it a step (6) either way.
// The cut never passes 40% (Combat numbers). 55% to hit; the chain (5), sign here (2: one agent loses their next turn
// unless they pass POW × 5), lot and block (1: all, SAN 0/1). Phase 2 at half: +5% to hit, the frames at everyone, and it
// heals 10 unless the graves are reported or the play is gone. From round 7, Ada still in the house sits down. The
// monument, the pond High, or the right deduction make Identify free.
const BOSS_HP={base:62,reported:7,book:7,ada:6,step:6,heal:10,closeAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(!F.adaBack&&!F.adaLost)await said(TEXT.bossAda);if(F.reported)await said(TEXT.bossReported);if(bookOut())await said(TEXT.bossBook)});
 checkpoint();
 const E=EN.agent,reported=!!F.reported,book=bookOut(),ada=!!F.adaBack&&!F.adaLost;
 E.moves=[['hit',5],['sign',2],['lot',1]];
 E.acts={hit:async e=>{await closeTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  sign:async e=>{await closeTick();await signHere(e)},
  lot:async e=>{await closeTick();await bsay(TEXT.lotblock,1200);await horror({spec:['0','1'],label:'Lot and block',kind:'unnatural'})},
  frames:async e=>{await closeTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{frames:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(reported||book){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=gyStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(reported?BOSS_HP.reported:0)+(book?BOSS_HP.book:0)+(ada?BOSS_HP.ada:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['agent'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('monument')||has('agent')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:agent'))G.fs.ident.push('en:agent');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// sign here: one agent, POW × 5 shakes it off, or they lose their next turn
async function signHere(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(TEXT.sign,1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.signOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.signFail,{t:t.name,'t@':t}),1300)}
// from round 7, Ada still in the house sits down in Hattie's chair (once a fight)
async function closeTick(){const F=G.flags;if(F.adaBack||F.adaLost||Bt.used.closes||Bt.round<BOSS_HP.closeAt)return;
 Bt.used.closes=1;F.adaLost=1;await bsay(TEXT.closes,1600);await horror(HORRORS.closes)}
window.pfBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents came as buyers. A climb plays its line, then the step's scene: Noticed (Courtney clams up, the
// HOA's group text), Local chief (Deputy Kovacs; Lorraine wants paper, Courtney won't talk, Wade only to a Lean), Big
// Hat's call (Agency call), and the clean-up crew at the next area change. Wade covers for the first climb once (the
// Phase 4 intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('phase4')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
 await stepScene()}
async function stepScene(){
 const F=G.flags,s=stepName();
 if(s==='Noticed'&&!F.noticed){F.noticed=1;await play(TEXT.noticed)}
 if(s==='Local chief'&&!F.chief){F.chief=1;await play(TEXT.chief)}
 if(s==='Agency call'&&!F.call){F.call=1;await play(TEXT.call)}
 if(s==='Federal agents')F.fedsDue=1;
 checkpoint()}
async function onArea(){await feds(TEXT,play)}

// ================= ENDING =================
// worst: the clock was at 3 or more when the team came into the house on the last night and the play was still on the
// table: Ada had sat down before they got there. clean: the Land Agent broken, Ada home, the play out of the house, the
// builder's lie and the graves found, the clock under 3, no agent lost this case, overstepping below Agency call. costly:
// any other way. (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const adaSaved=()=>G.flags.adaBack&&!G.flags.adaLost?1:0;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&F.lostAtHouse)return'worst';
 return(adaSaved()&&bookOut()&&has('denied')&&has('graves')&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:adaSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,trailer:F.trailer||null,reported:!!F.reported,family:!!F.family,book:F.bookOut||null,side:F.side||null,mason:!!F.mason,
   door:F.adoor==='shut'?'shut':'open',ada:F.adaBack&&!F.adaLost?'back':F.adaLost?'lost':null,clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);if(F.adaLost)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(label==='worst'?TEXT.dawnWorst:adaSaved()?TEXT.dawnAda:TEXT.dawnAdaLost);
 if(F.family)await said(TEXT.dawnFamily);
 await said(F.reported?TEXT.dawnReported:TEXT.dawnNoReport);
 await said(has('denied')?TEXT.dawnDenied:TEXT.dawnNoDenied);
 if(F.mason)await said(TEXT.dawnMason);
 await said(TEXT.dawnPatty[label]);
 // the slot mark (spec 025): the door onto the room in Ashby, shut or left open
 setMark(F.adoor==='shut'?'s2-phase-four.door-shut':'s2-phase-four.door-open');
 G.rescued=adaSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays in the motorhome, the briefing's place. The clues the card counts, Ada, Big Hat's lines by ending and about
// the choices, the cover stories (2 with a skill, the weak Luck one, the easy one for a quiet case still Clean, Clean
// books'), and the lines after the play, the page and the county's paper are bagged. Sorting the page sets its mark.
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['ada','plat','graves','denied','vales','rooms','monument','agent'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.family)out.push(DB.family);if(c.reported)out.push(DB.reported);if(c.mason)out.push(DB.mason);if(c.book==='burned'||c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.trailer==='fought')out.push(DB.fought);if(c.trailer==='badge')out.push(DB.badge);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Framer you zip-tied says he\'s suin\'. Says it\'s his wrist. Says it was his good wrist.']],
 end:[TEXT.coffee],
 stories:[{name:DB.stop,skill:'Bureaucracy',verb:'paper it',pass:DB.stopPass,get mod(){return(has('graves')?10:0)+(G.flags.reported?10:0)}},
  {name:DB.settle,skill:'Persuade',verb:'sell it',pass:DB.settlePass,get mod(){return has('denied')?20:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{play:[TEXT.filed],side:[TEXT.filedSide],vacation:[TEXT.filedVacation]},
 // the page's mark, by how it was sorted (burned is set at the stove)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-phase-four.side-hidden');else if(bagged.includes('side'))setMark('s2-phase-four.side-bagged')}
};

// ================= OPENING (Big Hat's briefing in a display motorhome on an RV lot) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const gb=markFrom('s2-golden-years.end-clean')||markFrom('s2-golden-years.end-worst'),hb=markFrom('s2-high-water.saved')||markFrom('s2-high-water.lost');
  if(gb)await play([gyStep()<0?TEXT.briefMark.gyClean:TEXT.briefMark.gyWorst],{c:markCaseName(gb)});
  else if(hb)await play([hwLost()?TEXT.briefMark.hwLost:TEXT.briefMark.hwSaved],{c:markCaseName(hb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.PFA.rv});
 G.flags.ph=0;setDoors();G.mode='world';goMap('streets',15,29,'up');
 // a mark from an earlier case: the plat starts found, with its red thread (the case file)
 clueFromMark('s2-high-water.saved','plat',TEXT.cPlat);
 checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the briefing edges: +10% Search (the doors) and +10% Bureaucracy (the builder) all case
const rollMod=(m,skill)=>(skill==='Search'&&intelOn('doors')?10:0)+(skill==='Bureaucracy'&&intelOn('builder')?10:0);

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (phase-four-art.js) and the boss's (phase-four-battle-art.js). sprite/spriteSize:
// battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets three (its ending, the page, and the slot mark) and reads two earlier cases' marks; the secret
// case file says what each one is. It plays start to finish with none of them.
registerCase({id:'phase-four',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.PFA&&window.PFA.rv},
 marks:{sets:[{id:'s2-phase-four.end-clean',ending:'clean'},{id:'s2-phase-four.end-costly',ending:'costly'},{id:'s2-phase-four.end-worst',ending:'worst'},
  's2-phase-four.side-hidden','s2-phase-four.side-bagged','s2-phase-four.side-burned','s2-phase-four.door-open','s2-phase-four.door-shut'],
  reads:['s2-high-water.saved','s2-high-water.lost','s2-golden-years.end-clean','s2-golden-years.end-worst']},
 shifts:SHIFTS,quiet:true,
 portraits:name=>window.PFA.portraits[name]||(name==='THE LAND AGENT'&&window.PFB?window.PFB.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.PFB?PFB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.PFB?PFB.size(k):[24,24],
 backdrop:(p,o)=>window.PFB?PFB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
