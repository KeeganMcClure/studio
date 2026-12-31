// Black Lantern · cases/golden-years.js
// CASE: Golden Years (FILE 09), Saguaro Wells, Arizona, a desert retirement town in late May (spec 030).
// Season 2, regular slot R3. A quiet case: the agents pose as a family touring Desert Rose Care Center for a parent.
// Part A (Dec 3, 2026): the card, every map (Saguaro Wells' strip with the pharmacy, the diner, the golf-cart dealer, the
// motel and Desert Rose's front; Desert Rose's lobby and front desk, the owner's office and the dining room; the
// memory-care hall with its eight residents' rooms, the nurses' station and the TV lounge; the courtyard with its dry
// fountain; and, by day only, the west side street with Edna's daughter's house and Ruben's apartment block, and their
// rooms), the townsfolk and residents on the map and in the dialog box, and Big Hat's own briefing place. Four rooms on
// the hall are changed rooms (spec 026, tool 1): each has its everyday state 'a' and its past-room state 'b'.
// Part B (Dec 3, 2026): the story, written from the secret case file (games/black-lantern/story/cases/golden-years.md):
// the briefing, every scene, the clues and the deduction, the rooms' real triggers and the wrong door, the two story
// fights, the hall's danger zone on the last night, the finale area and its boss, the case's items, overstepping, the
// debrief, and the marks it sets and reads.
// Art is cases/golden-years-art.js (window.GYA) and its battle art cases/golden-years-battle-art.js (window.GYB), loaded
// right after this file. Needs engine.js, field.js, shifts.js and creep.js first. The whole file sits in one function so
// its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. Take the tour of Desert Rose, and see the town. The car at the motel waits for Ruben\'s shift.',
  night1:'Night 1. Ruben\'s shift. The hall is yours till morning. The car takes you back to the motel.',
  day2:'Day 2. {n} of 3 clues. The office, Edna\'s daughter, Ruben\'s place, the pharmacy.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the car at the motel waits for Saturday night.',
  night2:'Night 2. Saturday night on the hall. Edna\'s kitchen has a back door now.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · FRIDAY','NIGHT 1 · FRIDAY','DAY 2 · SATURDAY','NIGHT 2 · SATURDAY'],
 // ---- the briefing: a date-shake stand shut for the night ----
 open1:'THURSDAY · 7:48 PM · 101°F',
 open2:'A text from an unlisted number: "HWY 85. MILE 41. THE DATE SHAKE STAND."',
 brief:['A date-shake stand shut for the night, its sign hand-painted. A cooler hums. The town\'s lights are a long way off.',
  ['BIG HAT','Agent {code}. Pull up a crate. Shake\'s on me if the cooler\'s still cold.'],
  ['BIG HAT','Saguaro Wells, Arizona. Golf carts and stucco. Four thousand people and every one of \'em retired from somethin\'.'],
  ['BIG HAT','Care home on the edge of town. Desert Rose. Memory care. The rooms on the hall change at night.'],
  ['BIG HAT','Staff open a door at two in the mornin\' and there\'s a kitchen behind it. Or a schoolroom. By breakfast it\'s a room again.'],
  ['BIG HAT','Last week a lady named Edna Collins went into her room and didn\'t come out. Eighty-eight. Her room\'s still a kitchen.']],
 briefMark:{slClean:['BIG HAT','You cut that thing short in {c}. Whatever\'s on this hall might\'ve heard about it.'],
  slWorst:['BIG HAT','{c} went bad. Somethin\'s been feedin\' on it since. Mind yourself.'],
  ssOpen:['BIG HAT','That door you left open in {c}? I think I know where it comes out. Mind the schoolroom.'],
  ssShut:['BIG HAT','That door you shut in {c}? Somethin\'s been leanin\' on the other side of it ever since. Mind the schoolroom.']},
 intel:[
  {id:'home',label:'Desert Rose',answer:['Thirty-two beds. Owner\'s a Dwayne Lusk. State\'s inspectors come Monday about his billin\'.','Look at his paper while you\'re in there. Paper don\'t lie. People lie on it, but it don\'t.'],
   note:'Desert Rose and its owner, Dwayne Lusk. The state inspects Monday. (+10% Bureaucracy this case.)'},
  {id:'rooms',label:'The rooms',answer:['Four of \'em change. Not every night at first. Every night now.','Look at what\'s in \'em. Somebody put every one of those things there, once.'],
   note:'Four rooms on the hall change at night. Look hard at what\'s in them. (+10% Search this case.)'},
  {id:'edna',label:'Edna',answer:['Edna Faye Collins. Born in Ajo. Raised two kids, buried one. Daughter\'s a Joyce, lives in town.','She don\'t know what year it is most days. Talk to her like she does.'],
   note:'Edna Faye Collins, 88. Her daughter Joyce lives in town. (+10% Empathy with Edna and Joyce.)'},
  {id:'aide',label:'The night aide',answer:['Fella who called it in works nights. Ruben Ochoa. Called a state hotline, got switched to a number he didn\'t dial. Got me.','He\'s scared and he\'s hidin\' somethin\'. He\'ll stick his neck out for you once.'],
   note:'Ruben Ochoa, the night aide, called you. He\'ll cover for one mistake.'}],
 brief2:[['BIG HAT','You\'re a family shoppin\' for a home for Mama. Look sad and ask about the puddin\'.'],
  ['BIG HAT','Find Edna. Stop whatever\'s doin\' the rooms. Look at the books while you\'re there.'],
  ['BIG HAT','Inspectors come Monday and shut the place down. After that, nobody\'s gettin\' in that hall.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'GOLDEN YEARS. Walk Saguaro Wells with A. Desert Rose is at the east end. The car at the motel moves the day along. START for your notebook.',
 // ---- doors, the car and the days ----
 shutNight:'Dark inside. Locked for the night.',
 officeNight:'The office door. Locked, and the blinds are down.',
 westNight:'The road to the west side. Nobody you need is up this late. Come back by day.',
 westGone:'The road to the west side. Joyce\'s lights are off. Ruben\'s at work. Not tonight.',
 desert:'The road runs out into the desert. Nothing out there but heat. Not yet.',
 westEnd:'The street dead-ends in a wash. Not that way.',
 car:'The rental car. The seats are hot enough to cook on.',
 carOpt:{wait1:'Wait for Ruben\'s shift',sleep:'Call it a night',wait2:'Wait for Saturday night',rest:'Sit by the motel pool (time)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait at the motel for Ruben\'s shift?',wait1Close:'The pharmacy, the diner and the cart dealer close for the night.',
 wait1:['The sun goes down red behind the mountains. The heat doesn\'t go anywhere.','At eleven, Ruben texts: SIDE DOOR. NOW. PLEASE.'],
 sleepQ:'Call it a night?',sleepClose:'Ruben\'s shift ends, and the hall goes back to the day staff.',
 sleep:['You sleep at the Desert Star with the air conditioner rattling like a can of nails.','Saturday comes up white and hot.'],
 wait2Q:'Wait for Saturday night?',wait2Close:'The front office and the pharmacy close, and won\'t open again by day.',
 wait2:['The golf carts go home. The sprinklers come on along the course.','At eleven, Desert Rose is dark except for the hall.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Desert Rose has more to say.',
 rest:['The motel pool\'s the color of mouthwash. You put your feet in it and close your eyes for a second.','When you open them the shade\'s moved all the way across the deck.'],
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
 flag:'The ninth green\'s flag. The grass around the cup is the only green thing for a mile.',
 flagShroom:'Little white mushrooms in the wet grass by the cup, in a ring.',
 trap:'A sand trap, raked smooth.',
 saguaro:'A saguaro, taller than a house and older than the town.',
 paloverde:'A palo verde. Green all the way out to the bark.',
 pot:'A potted cactus. Somebody put a little hat on it.',
 lamp:'A street light. Moths around it.',
 // ---- Desert Rose: lobby ----
 frontDesk:'The front desk. A sign-in book, a bell, a vase of silk roses.',
 frontDeskNight:'The sign-in book, open. Every night this month, at 4:09 AM: VISITOR · 104. The handwriting leans the wrong way.',
 activities:'ACTIVITIES: BINGO TUES · CHAIR YOGA WED · SING-ALONG FRI · MOVIE SUN.',
 painting:'A painting of the desert at sunset. The yellow in it has gone sickly, like an old bruise.',
 birdcage:'A canary in a cage. It doesn\'t sing.',
 birdcageNight:'The canary\'s awake, on the floor of its cage, looking at the hall doors.',
 ficus:'A silk ficus. Dusty.',
 cooler:'A water cooler. Paper cones.',
 couch:'A couch nobody sits on.',
 lobbyChair:'A padded chair by the window.',
 hallDoor:'Double doors to the memory-care hall. A keypad beside them.',
 // ---- the office ----
 ownerDesk:'The owner\'s desk. Everything on it lined up square. A laptop with a golf course for a screen saver.',
 files:'Filing cabinets. RESIDENTS · BILLING · STATE.',
 safe:'A small safe under the window. You\'ve got what you need without it.',
 safeOpen:'The safe\'s standing open. Lusk cleaned out the cash on his way out. On a hook inside: the building\'s master key, on a brass tag.',
 safeEmpty:'The safe, standing open and empty.',
 keyOpt:'Take the master key',keyDo:'You take the master key. DESERT ROSE · MASTER on the tag. It opens every door in the building that has a lock.',
 // room 102 when the door from another case was shut: sealed, and the roll book pushed out under the door
 sealed102:['Room 102\'s door won\'t open. It isn\'t locked. Something\'s leaning on the other side.','Low down, behind it: scratching. Slow. Like fingernails on a slate.'],
 under102:'Room 102\'s door, shut tight. Somebody pushed a roll book out under it, from inside. The scratching stops while you look at it.',
 // room 102 when the door from another case was left open: the cloakroom door, and what came through
 cloakQ:'The schoolroom\'s cloakroom door stands open. There was never a cloakroom. Through it: the sidewalk in front of Desert Rose.',
 cloakDo:'You step through the coats. Wool, damp, smelling of somewhere colder. Then pavement.',
 strayLook:'Someone in a coat too heavy for Arizona walks the west end of the hall, trying each door like it\'s the wrong one. Its face is smooth. It came in through 102.',
 license:'A state license in a frame. It runs out in June.',
 trophy:'A golf trophy. SECOND PLACE · SAGUARO WELLS MEMBER-GUEST · 2019.',
 blinds:'Blinds, shut.',
 lusky:'Mr. Lusk is right there. You can\'t go through his desk with him watching you.',
 // ---- the dining room ----
 diningTable:'A table set for four. Sippy cups and cloth napkins.',
 hatch:'The kitchen hatch. Something with gravy.',
 mealCart:'A meal cart. Trays under covers.',
 bingo:'A bingo board. B-4 is stuck lit.',
 // ---- the hall ----
 station:'The nurses\' station. A call board, a monitor, a coffee mug that says WORLD\'S OKAYEST NURSE.',
 stationNight:'The nurses\' station. The night log\'s open on the counter. The call board\'s dark.',
 placard:'A name plate beside the door.',
 placards:{101:'101 · INEZ DUARTE',102:'102 · ADELA PRICE',103:'103 · EARL BANKS',104:'104 · EDNA COLLINS',105:'105 · HAP SORENSEN',106:'106 · HARLAN MOODY',107:'107 · WALT ABERNATHY',108:'108 · LORRAINE TIBBS'},
 memBox:'A memory box by the door: photos, a ribbon, a little shoe.',
 drawings:'Residents\' drawings taped up. Every sun is colored the same yellow.',
 tv:'The lounge TV. A game show nobody\'s winning.',
 tvNight:'The lounge TV. The screen is pale and empty.',
 afghan:'An armchair with a yellow afghan folded over it.',
 armchair:'An armchair, worn in the shape of one person.',
 sideTable:'A side table. A lamp, large-print magazines.',
 courtDoor:'The glass door to the courtyard.',
 // ---- the residents' rooms ----
 hbed:'A hospital bed, made tight.',
 dresser:'A dresser. Framed photos, a hairbrush, a pill organizer.',
 roomWindow:'A window onto the courtyard. Blinds half down.',
 photos:'Photos on the wall. Weddings, babies, a dog.',
 recliner:'A recliner by the window.',
 bed104:'Edna\'s bed, made tight. Nobody\'s slept in it in a week.',
 books102:'A stack of library books, large print. The due date stamped inside is in February.',
 case106:'A packed suitcase by the dresser, as if somebody\'s going somewhere.',
 // ---- the past rooms ----
 range:'A range with chrome trim. Something in the oven. The kitchen smells like peaches.',
 icebox:'A round-shouldered refrigerator. It hums. On the door, a child\'s drawing of a windmill.',
 dinette:'A dinette set, red vinyl and chrome. Two places set. One is a booster seat.',
 cookieJar:'A cookie jar shaped like a hen.',
 kitchenClock:'A starburst clock. Ten past four. The second hand moves, and the minute hand doesn\'t.',
 sink50:'A deep sink. A dish rag folded over the edge, still wet.',
 calendar50:'A calendar from a feed store in Ajo. MAY 1955. Tuesday the 17th is circled.',
 win50:'A window with gingham curtains. Bright afternoon outside, whatever time it is.',
 screen:'A screen door. Through the mesh: a dirt yard, a windmill, a stock tank, and the light of four in the afternoon.',
 screenShut:'The screen door won\'t open. The latch isn\'t hooked. It just won\'t.',
 screenOpen:'The screen door\'s standing open an inch. Warm air comes through it. It smells like dust and peaches.',
 chalkboard:'A chalkboard. Sums, and the alphabet in a neat hand.',
 schoolDesk:'A school desk with an inkwell.',
 teacherDesk:'The teacher\'s desk. An apple, a roll book, a ruler.',
 globe:'A globe. Some of the countries aren\'t there anymore.',
 flag48:'A flag on a pole. Count the stars.',
 stove:'A pot-belly stove. Cold.',
 ticket:'A ticket window with a brass grille. Nobody behind it.',
 departures:'A board of departures. TUCSON, EL PASO, PHOENIX, BARSTOW.',
 depotClock:'A big station clock. The second hand doesn\'t move.',
 depotBench:'A long wooden bench, polished by waiting.',
 depotBench2:'Two travelers on the bench in good hats, tickets in their laps. Their faces are smooth and pale, like soap. They\'re very patient.',
 lockers:'Coin lockers. One key missing.',
 suitcase:'A suitcase with a tag on the handle: H. MOODY · EL PASO.',
 suitcaseDone:'The suitcase, open. A shirt, a razor, a ticket nobody used.',
 console:'A console TV. A variety show, the color too orange.',
 consoleEmpty:'A console TV. On it, an empty stage and a microphone stand. The host\'s gone for a walk.',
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
 rubenAway:'Apartment 3. Nobody answers. Ruben sleeps days, or doesn\'t.',
 mailbox:'A mailbox.',
 wash:'A dry wash at the end of the street.',
 sofa:'A sofa with an afghan on the back.',
 joyceTV:'A TV, turned off. A remote taped so the buttons can\'t be pushed by mistake.',
 boxes:'Cardboard boxes, taped shut, EDNA on each in marker. Joyce has been packing her mother\'s things since Tuesday.',
 joycePhotos:'Family photos up the wall, oldest at the top. At the very top, a little boy in a cowboy hat.',
 mattress:'A bed, made. Military corners.',
 kitchenette:'A kitchenette. Two of everything.',
 scrubs:'Scrubs on a hook, washed and folded over.',
 ac:'A window air conditioner, rattling.',
 rubenTable:'A table for two. One chair has a coat on it.',
 rubenBox:'A shoebox on the table, lid off. A ring, an earring, a harmonica, a rhinestone pin. Little things.',
 // ---- the courtyard ----
 fountain:'The fountain. Dry, a rim of old water stains, pennies gone green at the bottom.',
 fountainHigh:['The fountain\'s full. Grey water to the rim, still as a table. It doesn\'t reflect the sky. It doesn\'t reflect you.','Under it, a man in a Sunday suit lies on his back with his hat on his chest, looking up. He has a kind face. It\'s painted on.','He sees you. He smiles wider.'],
 cVisitor:'Under the courtyard fountain, High: grey water and a man in a Sunday hat with a painted-on face, waiting. Whatever he is, he came to visit.',
 visitorH:'Something under the water',
 // ---- the yard (night 2, the finale) ----
 yard1:['You step out of Edna\'s kitchen into the afternoon.','A dirt yard. A clothesline, sheets dead still. A windmill that isn\'t turning. Heat, and the smell of peaches. It\'s May 17, 1955. It\'s ten past four.'],
 yard2:['By the windmill, a tall man in a Sunday suit stands with his hat in his hands. He\'s been waiting a long time and he doesn\'t mind.','His face is pale and smooth and painted with a kind smile. It isn\'t a face.'],
 yardEdna:['Down by the stock tank, in a housecoat and slippers, an old woman stands at the edge of the water, looking in. Edna.'],
 yardLate:['Down by the stock tank, a pair of house slippers sit side by side at the edge of the water.','The water\'s grey and still and doesn\'t reflect anything.'],
 yardH:'It\'s 1955 out here',
 tank:'The stock tank. Galvanized steel, full to the brim. The water\'s grey and doesn\'t move, and it doesn\'t reflect the sky.',
 tankLate:'The stock tank. A pair of slippers at the edge. The water\'s grey and still.',
 windmill:'A windmill on a steel tower. Not a breath of wind.',
 clothesline:'A clothesline. Sheets and a little boy\'s overalls, dry as paper.',
 truck:'A 1950s pickup, two-tone, the keys in it.',
 houseBack:'The back of the Collins house. White clapboard, the screen door to the kitchen.',
 outQ:'Go back into the kitchen?',outOpts:['Go in','Stay'],
 edna:{first:[['EDNA','Shh. I\'ve got to get the pie out. And then I\'ve got to get Bobby.'],['EDNA','He\'s just out back. He\'s always just out back.']],
  back:'She\'s gone back inside, into her kitchen. You can hear the oven door.'},
 ednaOpts:{ring:'Give her the ring',word:'Tell her what\'s true',call:'Call her back',read:'Ask her about the pie',talk:'Talk her inside',sit:'Sit with her a while (time)'},
 ednaRing:['You hold out the ring. Plain gold, worn thin on one side.',['EDNA','...Del\'s ring. Where did you find that? I looked all over.'],'She puts it on. She looks at her hand for a long time. Then at the water.',['EDNA','Bobby\'s not out here, is he.'],['EDNA','No. No, he\'s not. I\'m eighty-eight.']],
 ednaWord:['You tell her the truth, the way Joyce told you to. Bobby\'s gone. It was a long time ago. Joyce is waiting for her.',['EDNA','Joyce? Joyce is a baby.'],['EDNA','...No. Joyce is sixty-four. She had her hip done.'],'She steps back from the water.'],
 ednaCall:['You say her name. Not the way you\'d say it to a patient. The way her husband would have.',['EDNA','...Del?'],'She turns around. She looks at the house, and the kitchen door, and you.',['EDNA','I left the oven on.']],
 ednaSlow:['You don\'t know what to say, so you don\'t say anything. You stand beside her at the water a long time.','After a while she takes your arm, the way you\'d take an usher\'s.',['EDNA','It\'s hot. Let\'s go in.']],
 ednaGo:'Edna walks back up the yard to the screen door without looking back, and goes inside to her kitchen.',
 ednaNo:'She doesn\'t hear you. She\'s listening to the water.',
 // the boss
 bossQ:'The man by the windmill turns his hat in his hands. "Visiting hours," he says, very kindly.',
 bossOpts:['Go on','Not yet'],
 boss1:['He puts out his hand to shake. His suit is good wool, too heavy for May. Its lining is yellow, and torn.',['THE VISITOR','In my Father\'s house are many rooms.'],['THE VISITOR','I\'ve got one for each of you. Just as you left it. Just before.']],
 bossEdna:'Behind you, down by the tank, Edna hasn\'t moved.',
 bossReturned:'Somewhere back in Desert Rose, an old man is asleep with his ring on. The Visitor looks toward the house like he heard a door shut.',
 bossBook:'He pats his jacket, like a man feeling for his ticket, and doesn\'t find it.',
 bossIntro:'The Visitor comes to call!',
 bossThin:'He\'s not all here. Somebody closed a door on him.',
 bossStrong:'He\'s been fed. Somewhere else, somebody let something like him finish.',
 bossIdent:'You already know what it fears: fire, and anything that says the time is up.',
 bossHand:'shakes hands with',
 visit:'"It\'s visiting hours," it says, and pulls out a chair.',
 visitFail:'{t} sits down in a chair from a long time ago, and can\'t think why {t.they} would get up.',
 visitOk:'{t} doesn\'t sit.',
 rooms:'"In my Father\'s house are many rooms."',
 bossPhase:'It puts its hat on. The smile painted on its face is wider than it was.',
 bossHeal:'The yellow lining knits. It mends {n}.',
 bossNoHeal:'The yellow lining tries to knit, and can\'t. Nobody\'s reading to it anymore.',
 screenBang:'Every screen door on the house bangs at once!',
 calls:'It turns toward the tank and calls, gently, the way you\'d call a child in for supper. Edna takes a step into the water.',
 callsH:'Edna went into the water',
 // ending
 end1:['The Visitor comes apart like a man stepping off a bus: one moment there, then the stop is empty.','The windmill turns. Once. Wind. Then the light goes out of the afternoon all at once, and it\'s dark, and you\'re standing in Room 104 on the linoleum.'],
 dawn:'Sunday morning. Sprinklers on the golf course. Desert Rose smells like coffee and scrambled eggs.',
 dawnEdna:'Edna Collins is in her own bed in Room 104, a hospital bed, made with hospital corners. She\'s asking for Joyce. Joyce is already in the parking lot.',
 dawnEdnaLost:'Room 104 is a room again, the bed made tight. Edna isn\'t in it. Nobody will ever find her, and Joyce will ask every day.',
 dawnWorst:'Room 104 is a room again. On the floor by the bed, a pair of house slippers, wet.',
 dawnRuben:'Ruben finishes his shift. He clocks out at seven, like always, and sits in his car in the lot for an hour before he drives home.',
 dawnRubenGone:'Ruben doesn\'t come in Sunday night. His apartment\'s empty by Tuesday. He leaves the welcome mat.',
 // Miss Tibbs at dawn, by the ending
 dawnTibbs:{clean:'Miss Tibbs comes down to breakfast in her tiara, and tells the aide her whole name, Lorraine Annette Tibbs, and that she\'d like her eggs scrambled.',
  costly:'Miss Tibbs is herself at breakfast. She keeps looking at the empty chair across from her, like somebody\'s late for a fitting.',
  worst:'Miss Tibbs signs herself out at sunrise. Crystal says she walked out the front door in her tiara and turned toward the desert, like somebody had called her name. Nobody\'s seen her since.'},
 dawnLedger:'The state\'s inspectors come Monday with Lusk\'s second set of books already on their desk. They put Desert Rose in receivership. Nurse Kemp runs the place now. Nobody gets moved.',
 dawnNoLedger:'The state\'s inspectors come Monday and shut Desert Rose down. The residents go to homes in Phoenix and Yuma on a bus.',
 dawnInez:'Mrs. Duarte sleeps till nine and tells everyone at breakfast she dreamed she took a bus to Nogales and a nice young person brought her home.',
 // ---- night 2 on the hall (the danger zone) ----
 n2arrive:['Every light on the hall is out but the night lights. Every door has a different light under it.','Something pushes a luggage cart past the lounge, slow. A ruler taps on a door frame. Down at the end, the lounge TV is on, and the stage on it is empty.','Mrs. Duarte\'s door is open. She isn\'t in her bed.'],
 n2wrong:'Every one of them turns your way at once. They\'ve been expecting you.',
 n2ok:'You watch them a while. They walk the same lines, back and forth, like staff on a shift. There are gaps.',
 n2fail:'You try to read their rounds. They don\'t keep rounds you can read.',
 n2path:'The handrail\'s in shadow along the north wall. You can get to Edna\'s door that way.',
 n2pathFail:'You look for a way along the wall. It\'s all in the light.',
 inezLook:'Mrs. Duarte in her nightgown at Room 106\'s door, a handbag on her arm. "I\'m going to catch the bus to Nogales," she tells the door.',
 inezDo:['You take her arm. She lets you. "Is it the bus?" she says. "No, ma\'am. It\'s bedtime."','You walk her back to 101 and tuck the sheet up. She\'s asleep before you let go of her hand.'],
 boxLine:'In the linen cart, under the towels, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'LINEN CART',boxLook:'A linen cart left in the hall. Something under the towels.',boxOpen:'Look under the towels',
 // ---- night 1 on the hall ----
 rubenN1:[['RUBEN','You came. Okay. Okay.'],'He\'s in navy scrubs with a lanyard full of keys, and he\'s sweating, and it isn\'t the heat.',['RUBEN','Nobody comes on the hall at night but me. Not Dottie, not Mr. Lusk. You\'ll see why.'],['RUBEN','Come on. Before four.']],
 hallN1:['The hall at night. Night lights low on the wall, green-white. The lounge TV on with nobody watching.','Under four of the doors, the light\'s wrong. Gold under one. Blue under another. Under 104, the light of an afternoon.'],
 // ---- people ----
 crowd:'They nod, polite, and go back to their afternoon.',
 resident:'A resident in a cardigan smiles at you, and you smile back.',
 aide:'An aide with a meal cart. "Excuse me, coming through."',
 ruben:{n1:[['RUBEN','The call lights go at 4:09. All of them. Every night. Even the ones that shouldn\'t.']],
  n1told:[['RUBEN','I should\'ve called somebody a month ago. I should\'ve called somebody two years ago.']],
  day2:[['RUBEN','You found me. Okay. Come in. Don\'t look at the place.']],
  day2told:[['RUBEN','I can\'t sleep days anymore. I keep hearing the call board.']],
  done:[['RUBEN','I gave it all back. All of it but one. That one\'s yours to give.']],
  n2:[['RUBEN','Saturday. If it\'s tonight, it\'s tonight.'],['RUBEN','I\'ll be right here. I\'m not going on that hall. I\'m sorry. I can\'t.']]},
 rubOpts:{read:'Ask what he\'s not saying',talk:'Ask about the book',box:'Ask about the shoebox'},
 rubBook:[['RUBEN','...Mr. Moody had a book in his suitcase. 106. When he passed in January I took it. I thought it was worth something.'],['RUBEN','The pawnshop in Tucson read one page and gave it back. Wouldn\'t even look at me.'],
  ['RUBEN','So I read it to them. At night. The first part, about the queen and the ball. They loved it. They slept like babies.'],['RUBEN','Then Edna took it off my cart. She read the rest of it. All night. With the lamp on.'],['RUBEN','The rooms started the next night.']],
 cBook:'The play: a book bound in yellow, out of Mr. Moody\'s suitcase. Ruben read its first act to the hall at night. Edna took it and read the rest. The rooms started the next night.',
 rubNo:'He looks at the floor. "I called you. Isn\'t that enough?"',
 rubShoe:['RUBEN','That\'s... I take things. From them. Two years. Little things. I pawned what I could and I couldn\'t sell the rest.'],
 rubShoe2:['RUBEN','Mr. Abernathy\'s Navy ring. Lorraine\'s crown pin. Earl\'s harmonica. Edna\'s wedding ring. Every one of them\'s still looking for it.'],
 drawerSweep:['In the nightstand drawer, under a Bible, a spiral notebook. Ruben\'s handwriting: dates, and what he read to the hall each night.','"ACT ONE, scene two. Edna asked for it again." Then, three weeks ago: "Book gone off my cart. Edna?" Then nothing.'],
 // the Redemption moment (day 2, Ruben's apartment)
 redOpt:'Take it back to them, with him',
 redQ:'{n} looks at the shoebox, and at Ruben. Giving it all back will take the afternoon.',
 redDo:['{n} sits down across from Ruben and tells him about the worst thing {n.they} ever did. {n.They} {n:doesn\'t|don\'t} dress it up.','Ruben listens. Then he puts the lid on the shoebox and stands up.',
  'At lunch in the Desert Rose dining room, you go table to table with him.','Walt Abernathy gets his ring and puts it on and doesn\'t say anything for a long time. Lorraine Tibbs pins her crown back on and kisses Ruben on both cheeks.',
  'Earl Banks plays one bar on his harmonica, badly, and laughs till he cries.',['RUBEN','...One more.'],'He gives you Edna\'s wedding ring. Plain gold, worn thin on one side.',['RUBEN','You give it to her. I can\'t. Not out there.']],
 // the Money moment (day 1, the office)
 monOpt:'Take the envelope',monNo:'Say you\'ll think about it',
 monSlide:'Mr. Lusk slides an envelope across the desk. A golf ball is printed on it.',
 monQ:'First month back. Cash. For families who sign this week. That\'s between us.',
 monDo:['{n} picks up the envelope. It\'s thick. Twenties.','{n} puts it in {n.their} pocket like {n.they} {n:does|do} this every day. Mr. Lusk\'s grin gets even wider.',['MR. LUSK','Welcome to the family.']],
 monLeave:[['MR. LUSK','You think about it. Offer\'s good through Sunday. After Sunday... well. After Sunday.']],
 lusk:{day1:[['MR. LUSK','Dwayne Lusk. I own this place. Welcome to the family!'],'His smile is very white and very wide. There are too many teeth in it.',['MR. LUSK','Mama\'s going to love it here. Pudding every night. We\'ve got a canary.']],
  pitched:[['MR. LUSK','Mama\'s going to love it here.']],
  day2:[['MR. LUSK','Folks. I\'ve got a tee time.']]},
 officeQ:['Mr. Lusk\'s not alone. A big man in a polo with SECURITY on the pocket stands by the files. A maintenance man with a pipe wrench leans in the doorway behind you.',['MR. LUSK','Crystal says y\'all were on the hall last night. Crystal says she can\'t find your mama in any database.'],['MR. LUSK','So who are you? The state? Because the state\'s not till Monday. Boyd.']],
 officeOpts:{lean:'Lean on them',calm:'Talk to Lusk, not them',read:'Read the room',badge:'Show a badge',fight:'Stand your ground',leave:'Step back out'},
 officeLean:['You tell Boyd what it\'s like to lose your pension over a man who bills the state for dead people.','Boyd looks at Lusk. Rudy puts the wrench down.',['BOYD','I\'m going to lunch, Dwayne.']],
 officeCalm:['You don\'t look at the big man. You look at Lusk and ask him how long he\'s been scared about Monday.','He opens his mouth. Shuts it. The grin goes away a tooth at a time.',['MR. LUSK','...Go on, Boyd. Rudy. It\'s fine.'],['MR. LUSK','I\'ve got a tee time.'],'He takes his putter and leaves you in his office.'],
 officeRead:['Nobody in here wants this. Boyd\'s got a bad knee and Rudy\'s got a kid at the high school.','You give them a reason to go. They take it. Lusk goes with them, to his tee time.'],
 officeBadge:['You put a badge on his desk. Not a real one. Real enough.','Lusk sits down very slowly. Boyd and Rudy leave without being asked.',['MR. LUSK','...I\'ll be at the club.'],'By supper the whole strip will know the government\'s at Desert Rose.'],
 officeFail:'Boyd takes his baton off his belt. That\'s that.',
 officeIntro:'Lusk\'s men come at you!',
 officeDone:['Lusk is out the side door, running for his golf cart. Boyd\'s on the floor holding his knee.','Out in the lobby, Crystal is on the phone already.'],
 officeAfter:'The office, empty. Lusk\'s putter is gone. So is Lusk.',
 crystal:{day1:[['CRYSTAL','Hi! Welcome to Desert Rose! I\'m Crystal!'],'Her glasses have more rhinestones than a rodeo.',['CRYSTAL','Sign in, sign in! Mr. Lusk does the tour himself. He\'s in his office.']],
  day2:[['CRYSTAL','Back again! Did Mama decide? We\'ve only got two beds left.'],['CRYSTAL','Well. Technically four. Two are at the hospital.']],
  noticed:[['CRYSTAL','I\'m going to need you to sign in. Both books. And I\'m going to need to see some ID.']]},
 kemp:{day1:[['NURSE KEMP','Dottie Kemp, day nurse. Visitors stay out of the residents\' rooms.'],'She\'s watching the hall the way a lifeguard watches a pool.',['NURSE KEMP','You can look at the lounge. The lounge is lovely.']],
  day2:[['NURSE KEMP','You\'re the family. The one Crystal\'s worried about.'],'She doesn\'t sound worried. She sounds tired.',['NURSE KEMP','Thirty-one years nursing. I write everything down. That\'s what you do.']],
  told:[['NURSE KEMP','I wrote it all down. Somebody had to.']]},
 kempOpt:'Ask what she\'s been writing down',
 kempChart:[['NURSE KEMP','...Four rooms. 102, 104, 106, 107. For a month, the night aide\'s been writing "resident says went home" on every one.'],['NURSE KEMP','And at 4:09 AM every call light on the hall goes on. Every one.'],['NURSE KEMP','Including 102 and 106. Adela Price and Harlan Moody.'],'She looks at you over her glasses.',['NURSE KEMP','Mr. Lusk says they\'re at the hospital.']],
 kempNo:[['NURSE KEMP','I\'m not allowed to discuss residents with visitors.']],
 kempDoor:[['NURSE KEMP','Not that one, hon. That room\'s closed.']],
 kempDoorOpts:{sneak:'Wait till she\'s not looking',talk:'Say you\'re Edna\'s family',read:'Ask her what\'s in there',leave:'Come back tonight'},
 kempOk:[['NURSE KEMP','...Five minutes. Don\'t touch the oven.'],'She doesn\'t say why. She doesn\'t seem to think she has to.'],
 kempCaught:'Nurse Kemp turns around while you\'ve got your hand on the knob. She doesn\'t say anything. She writes something down.',
 sneakIn:'She turns to answer a call light. You go in.',
 joyce:{first:[['JOYCE','Joyce Pell. Edna\'s my mother.'],'She\'s got packing tape in one hand. She hasn\'t put it down since Tuesday.',['JOYCE','Mr. Lusk says she wandered off. A woman with a walker doesn\'t wander off a locked hall.']],
  again:[['JOYCE','They haven\'t called. Nobody calls.']],
  told:[['JOYCE','If you find her, tell her what I told you. She\'ll listen to that.']],
  chief:[['JOYCE','(through the door) Chief Pruitt says I\'m not to talk to you people.']]},
 joyOpts:{read:'Ask about her mother',talk:'Ask what her mother says at night'},
 joyBobby:[['JOYCE','Every night for a year she says the same thing. "I\'ve got to get the pie out and go get Bobby."'],['JOYCE','Bobby was my brother. I never met him. He was four.'],
  ['JOYCE','May 17, 1955. Out at the place in Ajo. She took a pie out of the oven at ten past four and went out back to call him in, and he was in the stock tank.'],['JOYCE','She\'s been taking that pie out for seventy years.'],
  ['JOYCE','...If you find her out there, wherever out there is, you tell her. Bobby\'s gone and Joyce is waiting. She\'ll hear that. She always heard that.']],
 joyNo:[['JOYCE','I\'m sorry. I don\'t know you. I\'m tired of people I don\'t know.']],
 cBobby:'Edna\'s son Bobby, four, drowned in the stock tank behind the house in Ajo on May 17, 1955, at ten past four, while she took a pie out of the oven.',
 boxSweep:['In the bottom box, wrapped in a dish towel: a funeral card. ROBERT DELANO COLLINS · 1951–1955 · SUFFER THE LITTLE CHILDREN.','Folded with it, a clipping from the Ajo paper. BOY, 4, DROWNS IN STOCK TANK. Tuesday afternoon, about ten past four.'],
 inez:{first:[['MRS. DUARTE','Inez Duarte. You have a kind face. Sit.'],['MRS. DUARTE','They tell me I don\'t remember. I remember everything. I just remember it all at once.']],
  again:[['MRS. DUARTE','Sit, sit. Have a cookie. They\'re terrible.']],
  told:[['MRS. DUARTE','We had cake for Adela. Lemon. She hated lemon.']]},
 inezOpt:'Ask about the empty rooms',
 inezGhosts:[['MRS. DUARTE','102 and 106? Adela and Harlan. Adela passed in February. Harlan in January, in his sleep, the lucky dog.'],['MRS. DUARTE','Nobody says so. They still make the beds. They still bring their trays and take them back full.'],['MRS. DUARTE','I asked the girl at the desk. She said they\'re at the hospital. I said, which hospital, the one in the sky?']],
 inezNo:[['MRS. DUARTE','Oh, honey, I don\'t gossip. Have a cookie.']],
 cGhosts:'Adela Price (102) died in February and Harlan Moody (106) in January. Their rooms are made up, their trays still come, and their rooms still change at night. Desert Rose says they\'re at the hospital.',
 rollSweep:['The roll book on the teacher\'s desk. MRS. A. PRICE · GRADE 3 · 1958. Thirty names in a careful hand.','Tucked in the back, a funeral program, printed last February. ADELA RUTH PRICE · 1931–2026 · BELOVED TEACHER.'],
 rollRecords:['The roll book on the teacher\'s desk. MRS. A. PRICE · GRADE 3 · 1958. Attendance, every day, in ink.','The last page is dated this February. Every name is marked absent. In the teacher\'s box, in the same hand: PASSED.'],
 cMoody:'Mr. Moody\'s suitcase, packed since 1961: an El Paso ticket he never used, and a newsstand receipt from the Tucson depot for one book. The passengers stood up when you opened it.',
 caseSweep:['Under a pressed shirt and a razor: a bus ticket, TUCSON TO EL PASO, March 1961, never punched.','And a receipt from the depot newsstand, the same day. ONE BOOK. 35¢. In pencil on the back: "Don\'t read the second part."'],
 caseExam:['The tag\'s been retied a hundred times. The clasps are worn bright. Somebody opened this suitcase every day for sixty years, and never took anything out.','In the lid pocket: a ticket, TUCSON TO EL PASO, 1961, never punched, and a receipt from the depot newsstand. ONE BOOK. 35¢.'],
 passIntro:'The passengers stand up. Their boarding call!',
 passDone:['They come apart on the terrazzo like wet newspaper. Two hats roll under the bench.','The depot clock\'s second hand moves. Once.'],
 walt:{day:[['MR. ABERNATHY','Walt Abernathy. Navy. Don\'t call me sir, I worked for a living.'],['MR. ABERNATHY','Somebody stole my ring. Nobody believes me. I believe me.']],
  den:[['MR. ABERNATHY','Hey! You kids want a beer? Don\'t tell your mother.'],'He\'s in a recliner in front of the console TV, younger than he was this afternoon. Not by a lot. By about fifty years.',['MR. ABERNATHY','Shh. Shh. The Carol Show\'s on.']],
  ring:[['MR. ABERNATHY','Got my ring back. Didn\'t ask how. Didn\'t want to know.']]},
 earl:{day:[['MR. BANKS','Earl Banks. Pleased to meet you.'],['MR. BANKS','I had a harmonica. Played it at my own wedding. Somebody walked off with it.']],
  night:[['MR. BANKS','Can\'t sleep. Never could, past four.'],['MR. BANKS','You hear that? Like a bus pulling in. Brakes. Every night.']],
  ring:[['MR. BANKS','Got it back! Listen. Listen.'],'He plays three notes. They\'re all wrong. He\'s delighted.']},
 lorraine:{day:[['MISS TIBBS','Lorraine Tibbs. Miss Saguaro County, 1952.'],'She adjusts her tiara. She means it.',['MISS TIBBS','I lost my pin. My crown pin. You can\'t be Miss anything without your pin.']],
  day2:[['MISS TIBBS','Cassilda. Pleased to meet you.'],'She stops. She touches her tiara, like it might have moved.',['MISS TIBBS','...Lorraine. Lorraine Tibbs. I don\'t know a Cassilda. Isn\'t that a pretty name?']],
  ring:[['MISS TIBBS','Ruben found my pin! Isn\'t he a doll? I\'ve always said he\'s a doll.']]},
 hap:{day1:[['HAP','Hap Sorensen. I live at Desert Rose. Don\'t tell \'em I\'m out here.'],'He\'s on the ninth green in a golf cart with a visor and no permission.',['HAP','Clint sold me the cart. Kemp thinks I\'m at chair yoga.']],
  day2:[['HAP','Shh. Chair yoga. I\'m at chair yoga.']]},
 hapLine:[['HAP','Along the shore the cloud waves break, the twin suns sink behind the lake.'],'He lines up a putt on the carpet. There\'s no ball.',['HAP','...Huh. Where\'d that come from? Chair yoga.']],
 hapOpt:'Ask about the ninth green',
 // Miss Tibbs's page
 pageSee:['She has a folded page in her lap. She smooths it flat with both hands, over and over.',['MISS TIBBS','It\'s my part. They gave me a part. I haven\'t had a part since 1952.']],
 pageOpt:'Ask about the page',pagePin:'Ask for the page',
 pageRead:[['MISS TIBBS','...I don\'t want it, really. I just didn\'t want to be rude.'],'She holds it out to you, and lets go of it a second late.'],
 pageTalk:[['MISS TIBBS','A pageant? This year? Well. Then I\'ll need to be free for it, won\'t I.'],'She gives you the page so she can fix her hair.'],
 pageGive:[['MISS TIBBS','I\'ve got my pin back. I don\'t need a part. You take it, honey.']],
 pageNo:[['MISS TIBBS','No, no. It\'s mine. They said I\'d be wonderful.']],
 pageGot:'A page torn out of a play: a list of parts. One is underlined in yellow pencil, twice.',
 burnSideOpt:'Burn the torn page',burnSideQ:'Put Miss Tibbs\'s page in the oven? Once it\'s gone, it\'s gone.',
 burnSideDo:['The page curls. The yellow pencil goes last, a line of light, then nothing.','Somewhere down the hall, very faintly, somebody laughs like a girl.'],
 // the cameo (day 2, the dining room at lunch)
 cameo:['At the back of the dining room, past the last table, someone stands by the kitchen hatch in yellow rags, like a costume left out in the sun. Their face is too smooth.','A cart of lunch trays rolls between you. When it\'s gone, so are they.'],
 cameoTall:['At the back of the dining room, past the last table, a tall man in an old coat stands by the kitchen hatch, a ledger under his arm, eyes closed.','A cart of lunch trays rolls between you. When it\'s gone, so is he.'],
 cameoH:'Someone by the kitchen hatch',
 hapShroom:[['HAP','Ha! You\'ve got the look. The little white ones come up on nine after the sprinklers.'],['HAP','I ate some in \'71. Saw God. God was a Pontiac.'],'He hands you a fistful wrapped in a scorecard.'],
 hapNo:[['HAP','Mushrooms? At my age? I\'m on eleven medications.']],
 soto:{day:[['MR. SOTO','Ray Soto. I fill the prescriptions for half this town.'],['MR. SOTO','The other half drives to Tucson because I won\'t let them have the brand name.']],
  chief:[['MR. SOTO','Chief Pruitt was in. I don\'t talk about customers without paper.']]},
 sotoOpt:'Ask about Desert Rose\'s prescriptions',sotoKit:'Buy a first-aid kit',
 sotoLedger:[['MR. SOTO','...Desert Rose picks up for all thirty-two beds, every month. Like clockwork.'],['MR. SOTO','Adela Price\'s heart pills. Harlan Moody\'s blood thinner. I went to both funerals.'],['MR. SOTO','I wrote to the state in March. That\'s why they\'re coming Monday. You didn\'t hear that from me.']],
 sotoNo:[['MR. SOTO','I don\'t talk about my customers.']],
 sotoKitDo:'Mr. Soto rings up a first-aid kit. "Thirty-four ninety-nine. Don\'t get hurt in my town."',
 cLedger:'Dwayne Lusk bills the state for Adela Price and Harlan Moody, both dead this winter, and for Edna since she vanished. He picks up their prescriptions. He told nobody.',
 filesPaper:['BILLING, 2026. Thirty-two beds billed every month. Two of them have death certificates in a separate folder, filed under PENDING.','Edna Collins: billed this week. Her incident report\'s in the shredder bin, in strips.'],
 laptopCrack:['His password is the name of his golf course with a 1 on the end.','A spreadsheet called BEDS. Thirty-two rows. Two of them are grey. One turned grey on Tuesday. All thirty-two are billed.'],
 filesLong:['You read every page of 2026 billing, the residents\' files and the state letters. The light through the blinds moves across the carpet.','Adela Price and Harlan Moody: billed every month since they died. Edna Collins: billed this week. The incident report on her is in the shredder bin, in strips.'],
 bonnie:{day:[['BONNIE','Hon, you look like you need pie.'],['BONNIE','The peach is good. The peach is always good. Somebody from Desert Rose orders a whole one every Friday. Never picks it up.']]},
 clint:{day:[['CLINT','Clint Varner, Fairway Carts!'],'His hat is wider than his cart.',['CLINT','Sold Hap Sorensen a cart with a top speed of eleven. He had it doing nineteen in a week. Man\'s a menace.']]},
 // the kitchen (104)
 kitchenSweep:['On the dinette: a pair of reading glasses, a hospital wristband cut off with kitchen scissors. COLLINS, EDNA F · 104.','Flour on the linoleum, and slipper prints through it, going one way: to the screen door.'],
 kitchenExam:['The oven\'s on low. Inside, a peach pie, the crust just gone gold. It\'s warm. It\'s been warm for a week.','Slipper prints in spilled flour, the left one dragging a little, the way a hip drags. To the screen door. None coming back.'],
 cKitchen:'Edna was in her kitchen this week: her glasses, her wristband, slipper prints in flour to the screen door, none coming back. The calendar says May 17, 1955. The clock says ten past four.',
 pieH:'The pie is still warm',
 timerOpt:'Take the kitchen timer',timerDo:'A kitchen timer shaped like a tomato, wound to nothing. You put it in your pocket. It\'s warm.',
 bookLook:'On the dinette, face down and open, a book bound in yellow cloth. A recipe card for a bookmark.',
 bookOpt:'Take it without reading',
 bookDo:['You close it without looking. You look. One line, before you can stop yourself. Something about black stars.','You put it under your arm. It\'s heavier than a book that size should be. The recipe card falls out: PEACH PIE, in a round hand, one corner scorched.'],
 bookH:'One line of the book',
 bookGone:'The dinette. Two places set. One is a booster seat. Where the book was, a clean square in the dust.',
 burnOpt:'Burn the book',burnQ:'Put the book in Edna\'s oven and turn it all the way up? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['You put the book in on top of the pie and turn the dial as far as it goes.','It doesn\'t burn like paper. It burns like something that wants to finish its sentence. Then it doesn\'t.','The kitchen clock\'s minute hand moves. Ten past four. Eleven past.'],
 // overstepping
 forgive:[['RUBEN','(on the phone) I told Dottie you were with me. She\'s letting it go. Once.']],
 noticed:['Crystal at the front desk stops smiling when she sees you. She picks up the phone and doesn\'t dial it.','Word\'s around the strip: strangers asking questions at Desert Rose.'],
 chief:['A golf cart with a light bar pulls up behind the rental car and stays there.',['CHIEF PRUITT','Dale Pruitt, Saguaro Wells PD. Y\'all touring the care home?'],['CHIEF PRUITT','Folks here are old. They scare easy. I don\'t. Have a nice visit.'],'Joyce stops answering her door. Mr. Soto wants paper.'],
 call:['The motel phone rings. It\'s not the front desk.',['BIG HAT','I\'m gettin\' calls from Phoenix. People in Phoenix don\'t call me. Tighten it up.']],
 feds:['Three men in dark suits too heavy for Arizona get out of a black car by the Desert Rose sign.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the building.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the hot asphalt. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The motel phone rings. It\'s not the front desk.',
 bigHat0:[['BIG HAT','Saturday night. Inspectors come Monday. Tell me what you got.']],
 hunch:'The rooms aren\'t random. Each one\'s somebody\'s, from a long time ago. And Edna\'s is the day something happened.',
 bigHatAsk:'What\'s happening on that hall, Agent?',
 bigHatOpts:['Somebody\'s drugging the residents and moving furniture.','The rooms go back to where they live in their heads. Edna went back to the day her boy died.','Dwayne Lusk did something to Edna and covered it up.'],
 bigHatRight:[['BIG HAT','...The day her boy died.'],['BIG HAT','Then she\'s standin\' at the edge of it, waitin\' for four o\'clock. You go get her. You talk to her like it\'s now. Fire if anything gets between you.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','He did somethin\'. Lot of somethin\'. That ain\'t where Edna is, though.']],
 bigHatWrong:[['BIG HAT','Movin\' furniture. Uh huh.'],['BIG HAT','You spent your whole day on furniture? Get back on that hall.']],
 // ---- the debrief (the date-shake stand again) ----
 db:{
  clean:[['BIG HAT','Edna Collins had scrambled eggs this mornin\' and told the nurse her daughter\'s a good girl. Her daughter heard.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','State\'s got Desert Rose now. Paper says "staffing failure." Paper\'s not wrong.'],['BIG HAT','{v} outta {n} came back off that hall.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You stopped it. It was already done with her.'],['BIG HAT','Daughter came in Sunday with a box of her mama\'s things. Nobody to give \'em to.'],['BIG HAT','Sit.']],
  wrong:['BIG HAT','Furniture. You told me furniture. I\'m puttin\' that on my fridge.'],
  returned:['BIG HAT','Fella called the hotline again. Said thank you. Said he gave it all back. I don\'t know what "it" is. Don\'t tell me.'],
  fought:['BIG HAT','Man named Boyd Haskins filed a complaint. Says a family beat him up at a nursin\' home. Paper ran it under the golf scores.'],
  badge:['BIG HAT','Badge. You showed a badge. In a town of four thousand. They\'re still talkin\' about it at the diner.'],
  inez:['BIG HAT','Some lady in a nightgown sent me a thank-you card. No return address. Lemon cake on the front.'],
  burned:['BIG HAT','Whatever you burned in that oven, don\'t tell me. I can smell it on you.'],
  late:['BIG HAT','Next time somethin\'s on a clock, mind the clock.'],
  envelope:['BIG HAT','Two thousand dollars in twenties. In an envelope with a golf ball on it. Hand it over. ...Thank you.'],
  audit:'A state audit',auditPass:[['BIG HAT','State audit. Inspectors write it up as a staffin\' failure. Nobody reads past page four.']],
  gas:'A carbon-monoxide leak',gasPass:[['BIG HAT','Bad heater on the hall. Old folks confused. One wandered, came back. Fire marshal\'s satisfied. Fire marshal\'s always satisfied.']],
  weak:'Swamp cooler fumes',weakPass:[['BIG HAT','Swamp cooler fumes. Half the town\'s got a swamp cooler. Half the town\'s squintin\' at theirs now.']],
  easy:'A family complaint',easyPass:[['BIG HAT','Family toured the place, complained about the night staff, left. Happens every day. Nobody looked twice.']],
  safe:'Already filed: she wandered off and came back',safePass:[['BIG HAT','Old lady wandered. Came back. That\'s what the town says about every one of \'em.']]},
 filed:['BIG HAT','That book goes in a box. The box goes in a lake. Not a stock tank. A lake.'],
 filedEnv:['BIG HAT','...And the money goes to the state. With a note.'],
 filedSide:['BIG HAT','A page outta a play. Somebody underlined somebody. That goes in a box too.'],
 shake:['BIG HAT','Date shake. Made it myself. It\'s terrible. Drink it.'],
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

// The case board card (spec 030, The card).
const caseCard={file:9,title:'GOLDEN YEARS',town:'SAGUARO WELLS',place:'CARE HOME · SAGUARO WELLS, AZ',
 hook:['The rooms on the hall change at night.','Edna went into hers and never came out.'],pin:'#e8a07a'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'past' in tags: things out of the changed rooms; the kitchen timer bites them (2d4, and it stops a round).
const PAST_T=['unnatural','burns','past'];
const EN={
 // Lusk's men in the office (a human story fight, 2 skulls, 29 HP in all): Lusk and Rudy run at half HP. Persuade's
 // Lean on them, or Empathy, stops it before it starts; so does a badge (public).
 lusk:{name:'Mr. Lusk',tier:'weak',hp:8,dex:10,hit:40,dmg:'1d3',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Owns the place. He\'ll run for his golf cart the second it hurts.',moves:[['hit',1]],verb:'swings a putter at',die:'runs out the side door for his golf cart',face:[10,2,20]},
 boyd:{name:'Boyd',tier:'ordinary',hp:12,dex:9,hit:50,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',
  weakLine:'Human. Ex-deputy, bad knee. A flashbang or a badge stops him for a second.',moves:[['hit',1]],verb:'swings a baton at',die:'sits down hard, holding his knee',face:[10,2,20]},
 rudy:{name:'Rudy',tier:'ordinary',hp:9,dex:11,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Maintenance. Paid by the hour. He\'ll run first chance.',moves:[['hit',1]],verb:'swings a pipe wrench at',die:'drops the wrench and backs out the door',face:[10,2,20]},
 // the passengers (an unnatural story fight, 2 skulls, 24 HP): two travelers off the depot bench in Room 106
 pass1:{name:'The passenger',tier:'ordinary',hp:12,dex:9,hit:45,dmg:'1d4',skulls:2,tags:PAST_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'Out of 1961, and not all the way here. Fire takes it fast, and anything that says time\'s up. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'takes the arm of',
  sanText:'"Now boarding," they say together, without mouths.',sanHit:['0','1'],die:'comes apart like wet newspaper',face:[10,0,20],
  horror:{tier:'disturbing',kind:'unnatural'}},
 pass2:{name:'The passenger',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:PAST_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'Out of 1961, and not all the way here. Fire takes it fast, and anything that says time\'s up. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'punches the ticket of',
  sanText:'She checks her watch. It has no hands.',sanHit:['0','1'],die:'comes apart, and her hat rolls under the bench',face:[10,0,20]},
 // the hall's roamers (night 2): the porter guards Mrs. Duarte, the schoolmistress the Lantern Box, the host the station
 porter:{name:'The porter',tier:'tough',hp:16,dex:8,hit:50,dmg:'1d4+1',skulls:2,tags:PAST_T,resist:['shaken'],weak:'fire',
  weakLine:'A depot porter out of Room 106, pushing nothing on a luggage cart. Fire and the kitchen timer take it fast.',moves:[['hit',1]],verb:'rams the luggage cart into',die:'folds up like a timetable',face:[12,0,24],
  horror:{tier:'unsettling',kind:'unnatural'}},
 marm:{name:'The schoolmistress',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:PAST_T,resist:['shaken'],weak:'fire',
  weakLine:'A teacher out of Room 102, ruler in hand. Fire and the kitchen timer take it fast.',moves:[['hit',2],['san',1]],verb:'cracks the ruler across',
  sanText:'"Eyes front," it says. Your eyes go front.',sanHit:['0','1'],die:'chalks out like a wiped board',face:[10,0,20]},
 host:{name:'The host',tier:'ordinary',hp:10,dex:13,hit:45,dmg:'1d3+1',skulls:1,tags:PAST_T,resist:['shaken'],weak:'fire',
  weakLine:'The variety-show host out of Room 107\'s TV, still smiling for the camera. Fire and the kitchen timer take it fast.',moves:[['hit',1]],verb:'swings the microphone at',die:'goes to static',face:[10,0,20]},
 // the stranger (night 2, only with one earlier case's mark)
 stray:{name:'The stranger',tier:'ordinary',hp:11,dex:10,hit:45,dmg:'1d4',skulls:1,tags:['unnatural','burns'],resist:['bleed'],weak:'fire',
  weakLine:'Not from here. Fire takes it fast. The kitchen timer means nothing to it: it isn\'t from the past, just from somewhere else.',moves:[['hit',2],['san',1]],verb:'takes the sleeve of',
  sanText:'"Is this the way back?" it asks, very politely.',sanHit:['0','1'],die:'comes apart like wet wool',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Visitor (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: fire (burns) and the kitchen timer (past).
 visitor:{name:'The Visitor',tier:'boss',boss:true,hp:62,dex:9,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:['unnatural','burns','past'],resist:['stun2','poison','bleed'],weak:'fire',
  weakLine:'A Sunday suit with something wearing it. Fire does double, and the kitchen timer bites and stops it a round. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['visit',2],['rooms',1]],verb:TEXT.bossHand,allText:TEXT.screenBang,sanText:TEXT.rooms,sanHit:['0','1'],die:'steps off the bus',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments.
const HORRORS={
 pie:{id:'pie',tier:'unsettling',kind:'unnatural',label:TEXT.pieH},
 lights:{id:'lights',tier:'unsettling',kind:'helplessness',label:'Every call light at 4:09'},
 book:{id:'book',tier:'disturbing',kind:'unnatural',label:TEXT.bookH,text:1},
 visitor:{id:'visitorHigh',tier:'unsettling',kind:'unnatural',subj:'water',label:TEXT.visitorH},
 yard:{id:'yard',tier:'shattering',kind:'unnatural',all:true,subj:'water',label:TEXT.yardH},
 calls:{id:'calls',tier:'severe',kind:'helplessness',all:true,label:TEXT.callsH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH}
};
// the kitchen timer: on anything out of the past, 2d4 and it stops a round
const timerUse=async m=>{const t=await uiTarget(m,{foes:true,info:e=>e.name});if(!t)return false;
 await say('',`${m.name} winds the kitchen timer all the way and holds it up. It rings.`,{auto:900});
 if(!(t.tags||[]).includes('past')){await bsay(`${t.name} doesn't care what time it is.`,900);return true}
 const h=roll(2,4);await bsay(`Time's up. ${t.name} flinches like a struck bell. ${h} damage.`,1000);await hurtFoe(t,h,m);if(!t.dead)await foeStatus(t,'stun');return true};
const CASE_ITEMS={
 play:{name:'The yellow book',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A play bound in yellow cloth, out of Harlan Moody\'s suitcase. Heavier than it should be. Don\'t read the second part.'},
 envelope:{name:'Lusk\'s envelope',noun:'Lusk\'s envelope',type:'Evidence',kind:'ordinary',pin:1,passive:1,desc:'Two thousand dollars in twenties, in an envelope with a golf ball printed on it. "First month back."'},
 side:{name:'The torn page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page torn out of a play, a list of parts. One is underlined in yellow pencil, twice. In the margin, in a careful old hand: L.T.'},
 masterkey:{name:'Master key',type:'Tool',kind:'ordinary',pin:1,passive:1,desc:'Desert Rose\'s master key on a brass tag, out of Mr. Lusk\'s safe. It opens every door in the building that has a lock.'},
 timer:{name:'Kitchen timer',type:'Tool',kind:'unnatural',pin:1,desc:'A tomato-shaped kitchen timer out of a 1955 kitchen. Battle: on anything from the past, 2d4 and it stops a round. No roll.',battleUse:timerUse}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a care home and a desert town
const LOOT=['painkillers','bandage','energy','cigs','salts'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['kitchen','chart','ledger','book','bobby','ghosts'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: the inspectors come Monday. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};
const late=()=>clock()>=3;

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Friday afternoon), 1 night 1 (Ruben's shift), 2 day 2 (Saturday), 3 night 2 (spec 030, Day and
// night). Each turn waits for Go on / Not yet naming what closes.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// overstepping: which step the case is on (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const chief=()=>!!G.flags.chief;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013): Bureaucracy and Search all case (rollMod), Empathy with Edna and Joyce
const ednaMod=()=>intelOn('edna')?10:0;
// what the case reads from earlier cases (spec 025; the secret case file says what each one is)
const slStep=()=>hasMark('s2-still-life.end-clean')?-1:hasMark('s2-still-life.end-worst')?1:0;
const ssOpen=()=>hasMark('s2-sunrise-service.door-open');
const ssShut=()=>!ssOpen()&&hasMark('s2-sunrise-service.door-shut');
const bookOut=()=>!!G.flags.bookOut;

// ================= THE ROOMS ON THE HALL (spec 026, Changed room) =================
// Eight residents' rooms, 101 to 108, along the hall's back wall. Four are changed rooms, each with a past-room state
// 'b' drawn to fit the same room: 102 a schoolroom, 104 a 1950s kitchen, 106 a bus station, 107 a 1970s den. The case
// file's triggers: 104 is its past state the whole case; 102, 106 and 107 are their past state at night and everyday
// rooms by day (102 can start changed from an earlier case's mark). They change only on a turn of the day,
// while the party is at the motel, so never on screen.
const ROOMS=[101,102,103,104,105,106,107,108];
const DOORX={101:2,102:6,103:10,104:14,105:24,106:28,107:32,108:36};  // each room's door on the hall's back wall
const PAST={102:'school',104:'kitchen',106:'depot',107:'den'};
const SHIFTED=Object.keys(PAST).map(Number);
const setRooms=()=>{const S=shiftS();SHIFTED.forEach(n=>StudioShift.set(S,'r'+n,n===104||isNight()||(n===102&&(ssOpen()||ssShut()))?'b':'a'))};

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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>play(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.talkAs]||TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const plants=(M,k,list,t,o={})=>list.forEach(([x,y,a,v])=>{put(M,k,x,y,1,1,Object.assign({a:a|0,v:v|0},o));M.O[x+','+y]=look(t||TEXT[k])});
const rebuild=()=>{G.M=MAPS[G.map]()};
// the shift exits (spec 026): the changed rooms' doors and the wrong door, so the never-stranded walk is exact
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=async()=>{const m0=G.map;await f();if(G.map!==m0&&G.M.arrive)await G.M.arrive()}});   // the new place's arrival (the yard's first look) plays too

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
 // the rental car on the motel's lot: it moves the day on
 put(M,'car',33,8,3,1,{tint:'#c8c4bc'});[33,34,35].forEach(x=>M.O[x+',8']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // Desert Rose's front: stucco with a clay tile edge, a portico over the front door
 put(M,'rose',42,3,14,5,{walk:1,door:48});door(M,48,7,'lobby',10,10,'up');door(M,49,7,'lobby',11,10,'up');lookAll(M,['43,7','44,7','53,7','54,7'],N?TEXT.roseNight:TEXT.rose);
 put(M,'rosesign',44,8,3,1);lookAll(M,row(44,8,3),TEXT.roseSign);
 put(M,'lamp',9,8);put(M,'lamp',41,8);put(M,'lamp',18,12);put(M,'lamp',40,12);
 // the pharmacy's counter, by day: Mr. Soto at his door
 // the south side: the town sign, a bus bench, desert landscaping; the golf course with its flag and a sand trap
 put(M,'townsign',3,13,3,1);lookAll(M,row(3,13,3),TEXT.townSign);put(M,'bench',24,13,2,1);lookAll(M,['24,13','25,13'],TEXT.busBench);
 plants(M,'saguaro',[[8,14,3,0],[29,15,1,1],[46,14,3,2],[53,15,1,0]]);plants(M,'paloverde',[[15,15,1,0],[35,14,0,1],[50,16,1,2]]);
 plants(M,'pot',[[47,8],[51,8]]);
 put(M,'trap',20,19,4,2);lookAll(M,row(20,19,4).concat(row(20,20,4)),TEXT.trap);put(M,'flag',33,19);
 M.O['33,19']={name:'NINTH GREEN',look:()=>said(N?TEXT.flag:(tripping(lead())?TEXT.flagShroom:TEXT.flag)),opts:()=>N?[]:[{use:'sweep',label:'Search the green',once:'green',ok:async()=>{await said(TEXT.flagShroom);await pickup('shrooms');checkpoint()},fail:()=>said('Wet grass and a lost ball. You\'re missing something.')}]};
 put(M,'cart',42,18,2,1,{tint:'#e8e2d4'});lookAll(M,['42,18','43,18'],TEXT.cart);
 // west: the road to the west side (by day); east: the desert
 if(N)bounceDir(M,['0,9','0,10','0,11'],ph()===3?TEXT.westGone:TEXT.westNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('westside',32,11,'left');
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
 put(M,'frontdesk',2,4,5,1);lookAll(M,row(2,4,5),N?TEXT.frontDeskNight:TEXT.frontDesk);
 put(M,'activities',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.activities);
 put(M,'painting',14,0,3,3,{walk:1});lookAll(M,row(14,2,3),TEXT.painting);
 put(M,'birdcage',19,3);M.O['19,3']=look(N?TEXT.birdcageNight:TEXT.birdcage);put(M,'ficus',20,3);M.O['20,3']=look(TEXT.ficus);put(M,'cooler',1,8);M.O['1,8']=look(TEXT.cooler);
 put(M,'sofa',13,6,3,1);lookAll(M,row(13,6,3),TEXT.couch);put(M,'chair',12,8,1,1,{col:'#8a6a7a'});put(M,'chair',16,8,1,1,{col:'#8a6a7a'});lookAll(M,['12,8','16,8'],TEXT.lobbyChair);
 put(M,'sidetable',14,8);M.O['14,8']=look(TEXT.sideTable);
 door(M,10,11,'town',48,8,'down');door(M,11,11,'town',49,8,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'crystal',x:4,y:3,dir:'down'},{id:'inez',x:15,y:7,dir:'up'});
 else if(ph()===2)NP.push({id:'crystal',x:4,y:3,dir:'down'},{id:'f2',x:8,y:8,dir:'left',talkAs:'crowd'});
 else NP.push({id:'ruben',x:9,y:4,dir:'down'});
 M.npcs=folkOf(NP);M.arrive=lobbyArrive;return M}
// ---- the owner's office, by day (12 x 8) ----
function buildOffice(){const F=G.flags,M=room('office','THE OFFICE',12,8,'c',{light:'day'});
 open(M,11,5);M.warps['11,5']=()=>goTo('lobby',1,7,'right');
 put(M,'desk',5,4,2,1);hotAll(M,['5,4','6,4'],deskSpot());put(M,'files',1,3,2,1);hotAll(M,['1,3','2,3'],filesSpot());
 put(M,'safe',9,3);M.O['9,3']=safeSpot();put(M,'license',4,0,2,3,{walk:1});lookAll(M,['4,2','5,2'],TEXT.license);
 put(M,'blinds',7,0,3,3,{walk:1});lookAll(M,['7,2','8,2','9,2'],TEXT.blinds);put(M,'trophy',1,6);M.O['1,6']=look(TEXT.trophy);
 const NP=[];
 if(ph()===0)NP.push({id:'lusk',x:6,y:3,dir:'down'});
 else if(ph()===2&&!F.office)NP.push({id:'lusk',x:6,y:3,dir:'down'},{id:'boyd',x:3,y:5,dir:'right',talkAs:'boydT'},{id:'rudy',x:9,y:6,dir:'left',talkAs:'rudyT'});
 M.npcs=folkOf(NP);M.arrive=officeArrive;return M}
// ---- the dining room (18 x 10) ----
function buildDining(){const M=room('dining','DINING ROOM',18,10,'n',{warm:'#e8f0d8'});
 open(M,0,5);M.warps['0,5']=()=>goTo('lobby',20,7,'left');
 put(M,'hatch',6,0,4,3,{walk:1});lookAll(M,row(6,2,4),TEXT.hatch);put(M,'bingo',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.bingo);
 for(const[x,y]of[[2,4],[7,4],[12,4],[2,7],[7,7],[12,7]]){put(M,'dtable',x,y,2,1);lookAll(M,[x+','+y,(x+1)+','+y],TEXT.diningTable)}
 put(M,'mealcart',16,3);M.O['16,3']=look(TEXT.mealCart);
 const NP=[];
 if(ph()===0)NP.push({id:'lorraine',x:11,y:6,dir:'right'},{id:'f3',x:15,y:5,dir:'left',talkAs:'aide'});
 else if(ph()===2)NP.push({id:'walt',x:4,y:6,dir:'up'},{id:'inez',x:9,y:5,dir:'down'},{id:'earl',x:14,y:6,dir:'left'},{id:'hap',x:6,y:8,dir:'up'},{id:'f3',x:15,y:4,dir:'down',talkAs:'aide'});
 M.npcs=folkOf(NP);M.arrive=diningArrive;return M}
// the cameo (once, day 2 at lunch): the lead's first sighting ever rolls 0/1. After Season 1 ended worst, the tall man.
async function diningArrive(){const F=G.flags;if(ph()!==2||F.cameo)return;F.cameo=1;
 const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
 await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';
 if(!L.a[k]){L.a[k]=1;await horror(tall?Object.assign({},HORRORS.cameo,{id:'cameo:tall'}):HORRORS.cameo,{who:[L]})}checkpoint()}

// ---- THE MEMORY-CARE HALL (44 x 9) ----
// Eight residents' rooms along the back wall (DOORX), the nurses' station between 104 and 105, the TV lounge at the east
// end, the lobby doors in the bottom wall (x 19-20), the courtyard's glass door in the west wall. Handrails along it.
// Night 2 is the danger zone: three things out of the changed rooms walk it (spec 030, Danger zones).
const BEAT={stray:[[2,7],[3,7],[4,7],[5,7],[6,7],[7,7],[8,7],[9,7]],marm:[[5,5],[6,5],[7,5],[8,5],[9,5],[10,5],[11,5]],host:[[16,5],[17,5],[18,5],[19,5],[20,5],[21,5],[22,5]],porter:[[24,4],[25,4],[26,4],[27,4],[28,4],[29,4],[30,4],[31,4],[32,4]]};
function buildHall(){const N=isNight(),F=G.flags,p=ph(),M=room('hall','MEMORY CARE',44,9,'n',{alpha:N?.8:.84,warm:'#d8f0d0'});
 ROOMS.forEach(n=>{const x=DOORX[n];open(M,x,2);M.warps[x+',2']=n===104&&!isNight()&&!F.kempOk?()=>kempDoor():()=>goTo('r'+n,5,6,'up');M.O[(x+1)+',2']=look(TEXT.placards[n]);
  if(x>2)M.O[(x-1)+',2']=look(n%2?TEXT.memBox:TEXT.drawings)});
 // Room 102 sealed by an earlier case's mark: it won't open, and the roll book is under the door
 if(ssShut()){const x=DOORX[102];M.warps[x+',2']=async()=>{await play(TEXT.sealed102);G.dir='down';await stepBack()};M.O[x+',2']=Object.assign(rollSpot(),{name:'UNDER 102\'S DOOR',look:TEXT.under102})}
 put(M,'station',17,3,5,1);hotAll(M,row(17,3,5),stationSpot());
 put(M,'walltv',39,0,2,3,{walk:1});lookAll(M,['39,2','40,2'],N?TEXT.tvNight:TEXT.tv);
 put(M,'armchair',38,5,1,1,{back:1,col:'#7a8a6a'});put(M,'armchair',40,5,1,1,{back:1,col:'#8a6a7a',afghan:1});put(M,'armchair',42,5,1,1,{back:1,col:'#6a7a8a'});
 M.O['38,5']=M.O['42,5']=look(TEXT.armchair);M.O['40,5']=look(TEXT.afghan);put(M,'sidetable',42,3);M.O['42,3']=look(TEXT.sideTable);
 open(M,0,5);M.warps['0,5']=()=>goTo('courtyard',11,4,'down');M.O['0,4']=look(TEXT.courtDoor);
 door(M,19,8,'lobby',10,3,'down');door(M,20,8,'lobby',11,3,'down');
 const NP=[];
 if(p===0)NP.push({id:'kemp',x:16,y:4,dir:'down'},{id:'walt',x:39,y:6,dir:'up'},{id:'lorraine',x:8,y:5,dir:'left'});
 else if(p===1)NP.push({id:'ruben',x:22,y:4,dir:'down'},{id:'earl',x:41,y:6,dir:'up'});
 else if(p===2)NP.push({id:'kemp',x:22,y:4,dir:'left'});
 else if(!F.inez)NP.push({id:'inez',x:27,y:3,dir:'up',talkAs:'inezN'});
 M.npcs=folkOf(NP);
 if(p===3){
  put(M,'mealcart',8,6);hotAll(M,['8,6'],{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:hall']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:hall']});
  M.roamers=[
   {id:'porter',types:['porter'],sprite:'porter',name:'The porter',skulls:2,tags:PAST_T,path:BEAT.porter,look:'A depot porter in a red cap pushes an empty luggage cart up and down past 106. His face is smooth and pale. He\'s smiling at Mrs. Duarte.',guard:walkInez,after:hallCheck},
   {id:'marm',types:['marm'],sprite:'marm',name:'The schoolmistress',skulls:1,tags:PAST_T,path:BEAT.marm,look:'A tall woman in a grey dress walks the end of the hall, tapping a ruler on each door frame as she passes. Counting heads.',guard:openBox,after:hallCheck},
   {id:'host',types:['host'],sprite:'host',name:'The host',skulls:1,tags:PAST_T,path:BEAT.host,look:'A man in a wide-lapelled orange suit walks in front of the nurses\' station with a microphone, smiling at a camera that isn\'t there.',guard:async()=>{if(!has('chart'))await readChart()},after:hallCheck}];
  if(ssOpen())M.roamers.push({id:'stray',types:['stray'],sprite:'stray',name:'The stranger',skulls:1,tags:['unnatural','burns'],path:BEAT.stray,look:TEXT.strayLook,guard:null,after:hallCheck});
  M.danger=true}
 M.arrive=hallArrive;
 return M}

// ---- THE RESIDENTS' ROOMS (12 x 8 each). The door to the hall at (5, 7) ----
// Everyday state: a hospital bed, a dresser of photos, a recliner by the window, each with its own quilt and things.
// Past-room state ('b', four rooms only): the same room, its door in the same place, filled with another decade. The
// kitchen's screen door (its right wall, 11, 5) is the case's wrong door: on night 2 it opens into the yard.
const OWN={101:{quilt:'#c8a0b8',who:'inez'},102:{quilt:'#8aa0c8',books:1},103:{quilt:'#a8b88a',who:'earl'},104:{quilt:'#e8c890'},
 105:{quilt:'#c8b8e0'},106:{quilt:'#b89878',case:1},107:{quilt:'#d89070',records:1,who:'walt'},108:{quilt:'#90b0b0',who:'lorraine'}};
function buildRoom(n){const id='r'+n,past=PAST[n]&&mapState(id)==='b'?PAST[n]:null,N=isNight(),F=G.flags;
 const floor=past?{kitchen:'q',school:'h',depot:'t',den:'s'}[past]:'n';
 // a past room keeps its own decade's light: warm in the kitchen and the den, pale in the schoolroom, cool in the depot
 const warm=past?{kitchen:'#ffe2a8',school:'#f4ecd0',depot:'#e0ecf0',den:'#ffb868'}[past]:'#d8f0d0';
 const M=room(id,'ROOM '+n,12,8,floor,{alpha:past?.68:.84,warm});M.past=past;M.num=n;M.own=OWN[n]||{};M.bg=past?id:'hall';
 if(SHIFTED.includes(n))shiftExits(M,id);else door(M,5,7,'hall',DOORX[n],3,'down');
 if(!past){
  put(M,'hbed',2,3,2,2,{quilt:M.own.quilt});lookAll(M,['2,3','3,3','2,4','3,4'],n===104?TEXT.bed104:TEXT.hbed);
  put(M,'dresser',8,3,2,1);lookAll(M,['8,3','9,3'],TEXT.dresser);put(M,'recliner',9,5,1,1,{col:M.own.quilt});M.O['9,5']=look(TEXT.recliner);
  put(M,'roomwin',6,0,3,3,{walk:1});lookAll(M,['6,2','7,2','8,2'],TEXT.roomWindow);put(M,'photos',1,0,3,3,{walk:1});lookAll(M,['1,2','3,2'],TEXT.photos);
  if(M.own.books){put(M,'bookstack',10,3);M.O['10,3']=look(TEXT.books102)}
  if(M.own.case){put(M,'suitcase',10,3);M.O['10,3']=look(TEXT.case106)}
  if(M.own.records){put(M,'recordplayer',10,3);M.O['10,3']=look('A record player. Somebody\'s favorites in a stack.')}
  const w=M.own.who;M.npcs=folkOf(w&&!N&&!(w==='inez'&&ph()===3)?[{id:w,x:7,y:5,dir:'down'}]:[]);
 }else if(past==='kitchen'){
  put(M,'cabinets',1,0,6,3,{walk:1});put(M,'range50',1,3);M.O['1,3']=rangeSpot();put(M,'sink50',3,3);M.O['3,3']=look(TEXT.sink50);
  put(M,'icebox',10,3);M.O['10,3']=look(TEXT.icebox);put(M,'dinette',5,4,2,1,{book:!F.bookOut});hotAll(M,['5,4','6,4'],dinetteSpot());
  put(M,'cookiejar',4,3);M.O['4,3']=look(TEXT.cookieJar);put(M,'win50',7,0,3,3,{walk:1});lookAll(M,['7,2','8,2','9,2'],TEXT.win50);
  put(M,'clock50',10,0,1,3,{walk:1});M.O['10,2']=look(TEXT.kitchenClock);put(M,'cal50',1,5);M.O['1,5']=look(TEXT.calendar50);
  // the screen door: it won't open until the last night (the case's wrong door)
  M.screen=ph()===3?'open':'shut';M.O['10,5']=look(ph()===3?TEXT.screenOpen:TEXT.screen);
  if(ph()!==3)M.warps['11,5']=async()=>{await said(TEXT.screenShut);G.dir='left';await stepBack()};
 }else if(past==='school'){
  put(M,'chalkboard',2,0,7,3,{walk:1});lookAll(M,row(2,2,7),TEXT.chalkboard);put(M,'flagpole',10,3);M.O['10,3']=look(TEXT.flag48);
  put(M,'teacherdesk',8,3,2,1);hotAll(M,['8,3','9,3'],rollSpot());put(M,'globe',1,3);M.O['1,3']=look(TEXT.globe);
  for(const[x,y]of[[2,5],[3,5],[7,5],[8,5],[2,6],[8,6]]){put(M,'schooldesk',x,y);M.O[x+','+y]=look(TEXT.schoolDesk)}
  put(M,'potstove',10,5);M.O['10,5']=look(TEXT.stove);
  // with an earlier case's mark: a cloakroom door in the left wall, out to the street
  if(ssOpen()){M.cloak=1;open(M,0,5);M.warps['0,5']=async()=>{await play([TEXT.cloakQ,TEXT.cloakDo]);await goTo('town',50,8,'down')}}
 }else if(past==='depot'){
  put(M,'departures',1,0,4,3,{walk:1});lookAll(M,row(1,2,4),TEXT.departures);put(M,'ticketwin',6,0,3,3,{walk:1});lookAll(M,row(6,2,3),TEXT.ticket);
  put(M,'depotclock',9,0,2,3,{walk:1});lookAll(M,['9,2','10,2'],TEXT.depotClock);
  put(M,'depotbench',1,4,3,1,{riders:!F.pass});put(M,'depotbench',7,4,3,1);lookAll(M,row(1,4,3),F.pass?TEXT.depotBench:TEXT.depotBench2);lookAll(M,row(7,4,3),TEXT.depotBench);
  put(M,'lockers',10,5,1,2);lookAll(M,['10,5','10,6'],TEXT.lockers);put(M,'suitcase',3,6);M.O['3,6']=suitcaseSpot();
 }else if(past==='den'){
  put(M,'console',7,3,2,1);lookAll(M,['7,3','8,3'],ph()===3?TEXT.consoleEmpty:TEXT.console);put(M,'couch70',2,5,3,1);lookAll(M,row(2,5,3),TEXT.couch70);
  put(M,'lavalamp',1,3);M.O['1,3']=look(TEXT.lavaLamp);put(M,'owl',4,0,1,3,{walk:1});M.O['4,2']=look(TEXT.owl);put(M,'hifi',10,3);M.O['10,3']=look(TEXT.hifi);
  put(M,'denwin',8,0,3,3,{walk:1});lookAll(M,['8,2','9,2','10,2'],'A window with orange drapes, drawn.');put(M,'recliner',9,5,1,1,{col:'#8a6a3a'});M.O['9,5']=look(TEXT.recliner);
  M.npcs=folkOf(ph()===1?[{id:'walt',x:6,y:5,dir:'down',talkAs:'waltDen'}]:[]);
 }
 M.arrive=roomArrive;
 return M}

// ---- THE COURTYARD (24 x 16): the building's back wall and the glass door at the top, the dry fountain in the middle,
// gravel and concrete paths, benches under a shade sail, potted cactus, a palo verde; the wings close it on both sides ----
function buildCourtyard(){const N=isNight(),M=blank('courtyard','THE COURTYARD',24,16,'e');M.alpha=.9;M.warm='#d8f0d0';
 block(M,0,0,24,4);block(M,0,0,1,16);block(M,23,0,1,16);block(M,0,15,24,1);put(M,'courtback',0,0,24,4,{walk:1});
 open(M,11,3);open(M,12,3);M.warps['11,3']=M.warps['12,3']=()=>goTo('hall',1,5,'right');
 lay(M,11,4,2,2,',');lay(M,8,6,8,6,',');lay(M,1,9,7,1,',');lay(M,16,9,7,1,',');
 put(M,'fountain',10,7,4,3);lookAll(M,row(10,7,4).concat(row(10,8,4)),TEXT.fountain);
 // the hidden hotspot (Mushrooms): the fountain's front, seen from below, while the lead is High
 hotAll(M,row(10,9,4),{hidden:'mushrooms',name:'THE FOUNTAIN',look:readFountain,used:()=>has('visitor')});
 put(M,'sail',2,5,5,4,{walk:1});put(M,'bench',2,8,2,1);put(M,'bench',5,8,2,1);lookAll(M,['2,8','3,8','5,8','6,8'],'A bench under the shade sail.');
 put(M,'bench',17,12,2,1);put(M,'bench',17,6,2,1);lookAll(M,['17,12','18,12','17,6','18,6'],N?'A bench, still warm from the day.':'A bench, too hot to sit on until sundown.');
 plants(M,'pot',[[8,4],[15,4],[7,12],[16,13],[21,4]],TEXT.pot);
 plants(M,'paloverde',[[20,11,1,0]]);plants(M,'saguaro',[[3,12,3,1],[21,8,1,2]]);
 put(M,'walllamp',13,0,1,4,{walk:1});
 M.npcs=folkOf(ph()===0?[{id:'earl',x:4,y:9,dir:'down'},{id:'f2',x:15,y:11,dir:'left',talkAs:'resident'}]:ph()===2?[{id:'lorraine',x:13,y:11,dir:'up'}]:[]);
 return M}

// ---- THE WEST SIDE, by day only (34 x 18): Edna's daughter's house and the Palo Verde Apartments, Ruben's among them ----
function buildWestside(){const M=blank('westside','WEST SIDE',34,18,'e','day');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,34,8);put(M,'skyline',0,0,34,2,{walk:1});
 put(M,'joycehouse',2,2,11,6,{walk:1,door:7});open(M,7,7);M.warps['7,7']=joyceDoor;lookAll(M,['4,7','10,7'],TEXT.joyceHouse);
 put(M,'car',13,7,3,1,{tint:'#8a2e2e'});lookAll(M,row(13,7,3),TEXT.joyceCar);
 put(M,'apts',17,0,16,8,{walk:1});if(ph()===2)door(M,25,7,'rubenapt',5,6,'up');else{open(M,25,7);M.warps['25,7']=async()=>{await said(TEXT.rubenAway);G.dir='down';await stepBack()}}
 lookAll(M,['19,7','22,7','28,7'],TEXT.aptDoor);lookAll(M,['31,7','18,7'],TEXT.apts);M.O['24,7']=look(TEXT.rubenDoor);
 lay(M,0,10,34,1,',');lay(M,0,11,34,2,'a');lay(M,0,13,34,1,',');lay(M,6,8,3,2,',');lay(M,24,8,3,2,',');
 put(M,'mailbox',9,9);M.O['9,9']=look(TEXT.mailbox);
 plants(M,'saguaro',[[3,8,1,0],[12,9,3,1],[4,15,3,2],[27,16,1,0]]);plants(M,'paloverde',[[16,15,1,1],[31,14,0,0]]);plants(M,'pot',[[21,9]],TEXT.pot);
 M.warps['33,11']=M.warps['33,12']=()=>goTo('town',1,10,'right');bounceDir(M,['0,11','0,12'],TEXT.westEnd,'right');
 M.npcs=folkOf(ph()===2?[{id:'f1',x:20,y:10,dir:'down',talkAs:'crowd'}]:[]);return M}
function buildJoyceRoom(){const M=room('joyceroom','JOYCE\'S HOUSE',12,8,'c',{light:'day'});
 put(M,'sofa',2,4,3,1,{col:'#8a7a6a'});lookAll(M,row(2,4,3),TEXT.sofa);put(M,'walltv',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.joyceTV);
 put(M,'recliner',9,5,1,1,{col:'#6a7a5a'});M.O['9,5']=look(TEXT.recliner);put(M,'boxes',1,6);put(M,'boxes',10,3);hotAll(M,['1,6','10,3'],boxesSpot());
 put(M,'photos',2,0,4,3,{walk:1});lookAll(M,row(2,2,4),TEXT.joycePhotos);put(M,'sidetable',6,4);M.O['6,4']=look(TEXT.sideTable);
 M.npcs=folkOf(ph()===0||ph()===2?[{id:'joyce',x:5,y:5,dir:'down'}]:[]);
 door(M,5,7,'westside',7,8,'down');return M}
function buildRubenApt(){const M=room('rubenapt','APARTMENT 3',10,8,'n',{light:'day'});
 put(M,'bed',1,3,2,1);lookAll(M,['1,3','2,3'],TEXT.mattress);put(M,'stove',6,3);put(M,'sink',7,3);put(M,'fridge',8,3);lookAll(M,['6,3','7,3','8,3'],TEXT.kitchenette);
 put(M,'table',5,5,2,1);hotAll(M,['5,5','6,5'],shoeboxSpot());put(M,'scrubs',4,0,1,3,{walk:1});M.O['4,2']=look(TEXT.scrubs);
 put(M,'acwin',1,0,3,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.ac);
 put(M,'sidetable',3,3);M.O['3,3']=drawerSpot();
 M.npcs=folkOf(ph()===2&&!G.flags.returned?[{id:'ruben',x:3,y:5,dir:'down'}]:[]);
 door(M,5,7,'westside',25,8,'down');return M}

// ---- THE YARD: night 2, the finale area (20 x 14). The Collins place, May 17, 1955, ten past four and staying there.
// The back of the farmhouse across the top with the kitchen's screen door (9, 3), the way back; the stock tank lower
// left, where Edna stands; the windmill to the right, where the Visitor waits. Two rows in front of it (row 9, x 14-17)
// and talking to it ask Go on / Not yet. Edna, the tank and the way back are all reached without crossing that row.
function buildYard(){const F=G.flags,M=blank('yard','THE YARD',20,14,'d','dusk');M.alpha=.8;M.warm='#ffc890';M.past='yard';
 block(M,0,0,20,4);put(M,'farmback',0,0,20,4,{walk:1});lookAll(M,['7,3','8,3','11,3','12,3'],TEXT.houseBack);
 shiftExits(M,'yard');
 block(M,0,0,1,14);block(M,19,0,1,14);block(M,0,13,20,1);put(M,'fence',0,4,20,10,{walk:1});
 put(M,'tank',4,8,4,2);lookAll(M,row(4,8,4).concat(row(4,9,4),['3,8','3,9','8,8','8,9']),F.ednaLost&&!F.ednaBack?TEXT.tankLate:TEXT.tank);
 if(F.ednaLost&&!F.ednaBack){put(M,'slippers',6,7,1,1,{walk:1});M.O['6,7']=look(TEXT.tankLate)}
 put(M,'windmill',15,4,2,2);lookAll(M,['15,5','16,5','14,4','17,4'],TEXT.windmill);
 put(M,'clothesline',9,6,4,1,{walk:1});lookAll(M,['8,6','13,6'],TEXT.clothesline);
 put(M,'car',2,11,3,1,{tint:'#4a7a6a',old:1});lookAll(M,row(2,11,3),TEXT.truck);
 plants(M,'saguaro',[[17,11,2,1],[12,12,1,0]]);plants(M,'paloverde',[[1,6,1,0]]);
 const NP=[];
 if(!F.boss)NP.push({id:'visitor',x:16,y:7,dir:'down'});
 if(!F.ednaBack&&!F.ednaLost)NP.push({id:'edna',x:6,y:7,dir:'down'});
 M.npcs=NP.map(n=>folk(n,n.id==='visitor'?bossAsk:talkEdna));
 M.art=Object.assign(Object.create(window.GYA),{folk:(id,dir,bl,MM)=>id==='visitor'&&window.GYB?GYB.mapSprite(bl):GYA.folk(id,dir,bl,MM)});
 M.onStep=async()=>{if(!F.boss&&G.y===9&&G.x>=14&&G.x<=17){held=[];await bossAsk()}};
 M.arrive=yardArrive;
 return M}
const MAPS={town:buildTown,lobby:buildLobby,office:buildOffice,dining:buildDining,hall:buildHall,courtyard:buildCourtyard,
 westside:buildWestside,joyceroom:buildJoyceRoom,rubenapt:buildRubenApt,yard:buildYard};
ROOMS.forEach(n=>MAPS['r'+n]=()=>buildRoom(n));

// ================= THE CHANGED ROOMS AND THE WRONG DOOR (spec 026) =================
// Each changed room's door leads back to the hall in both states (the room changes, never the way out), so a shifted
// room can't strand the party. The kitchen's screen door is a wrong door into the yard (two-way: the yard's screen door
// takes you back into the kitchen). The plain rooms and every other door are ordinary links. Hub: the town, where the
// car is; goals: the town (the car moves the day on) and the yard (the last night's goal).
const SHIFTS={states:{},hub:'town',goals:['town','yard'],
 links:[['town','lobby'],['lobby','office'],['lobby','dining'],['lobby','hall'],['hall','courtyard'],['town','westside'],['westside','joyceroom'],['westside','rubenapt']]
  .concat(ROOMS.filter(n=>!PAST[n]).map(n=>['hall','r'+n])),
 exits:{yard:{'9,3':{to:'r104',x:10,y:5,dir:'left',back:1}}}};
SHIFTED.forEach(n=>{SHIFTS.states['r'+n]=['a','b'];SHIFTS.exits['r'+n]={'5,7':{to:'hall',x:DOORX[n],y:3,dir:'down'}};
 SHIFTS.links.push(['hall','r'+n])});
SHIFTS.exits.r104['11,5']={to:'yard',x:9,y:4,dir:'down',wrong:1};

// ================= THE CAR AND THE DAY =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'lobby',10,9,'up')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',34,12,'up',1)});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:waitNight2});
 if(p===0||p===2)o.push({label:TEXT.carOpt.rest,run:restPool});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setRooms();await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'lobby',10,9,'up')}
// resting costs time: the soft clock (spec 030)
async function restPool(){await fade(1);await play(TEXT.rest);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the motel phone as day 2 turns. Right needs (`kitchen` or `bobby`) and (`book` or `chart`); the half answer
// needs `ledger`. A wrong answer costs time and the hall's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('kitchen')||has('bobby'))&&(has('book')||has('chart'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('ledger')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= DESERT ROSE =================
async function lobbyArrive(){const F=G.flags;
 if(ph()===1&&!F.n1){F.n1=1;await cut('rubenN1',()=>play(TEXT.rubenN1));checkpoint()}}
// the hall: night 1's first look; night 2's danger zone, with On guard or Pathfinder
async function hallArrive(){const F=G.flags,p=ph();
 if(p===1&&!F.hallN1){F.hallN1=1;await cut('hallN1',()=>play(TEXT.hallN1));checkpoint()}
 if(p===3&&!F.n2){F.n2=1;await cut('n2',()=>play(TEXT.n2arrive));
  if(F.deduce==='wrong'){await said(TEXT.n2wrong);checkpoint();return}
  const L=lead();
  if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
   if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
  else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
   await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[19,7],[18,7],[17,7],[16,7],[15,7],[14,7],[14,6],[14,5],[14,4],[14,3]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
  checkpoint()}}
// anything on the hall at night is unseen: a Loud fight still rolls Luck, with no penalty
async function hallCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
async function openBox(){await lanternBox('hall',['firstaid','roadflare','molotov'],TEXT.boxLine);rebuild()}
async function walkInez(){const F=G.flags;if(F.inez)return;F.inez=1;await play(TEXT.inezDo);rebuild();checkpoint()}
// the first changed room the party sees: the case's first shift horror (spec 026, SAN)
async function roomArrive(){if(G.M.past)await noticeShift('rooms','disturbing')}
// the nurses' station: the night log (Medicine reads the charts, Search finds Kemp's own notes under it)
function stationSpot(){
 return{name:'NURSES\' STATION',look:()=>said(isNight()?TEXT.stationNight:TEXT.station),opts:()=>(!isNight()||has('chart'))?[]:[
  {use:'treat',label:'Read the charts',ok:readChart,fail:()=>said('Abbreviations, initials, times. You can\'t make it add up.')},
  {use:'sweep',label:'Search the station',ok:readChart,fail:()=>said('Gloves, forms, somebody\'s lunch. Nothing.')}]}}
async function readChart(){await play(['The night log, a month of it. Rooms 102, 104, 106, 107, every night: "Res. says went home." In Ruben\'s writing, and before that, in a nurse\'s.',
  'Under the log, a steno pad in a different hand. D. KEMP. "4:09 AM. All call lights. ALL. Incl. 102, 106." Every night for a month.']);
 await horror(HORRORS.lights);clue('chart',TEXT.kempChart?'For a month, 102, 104, 106 and 107 have "gone home" every night, and at 4:09 AM every call light on the hall goes on, the two dead residents\' included.':'');checkpoint()}
// Nurse Kemp keeps visitors out of 104 by day: sneak past (seen if it fails), talk, or read her
async function kempDoor(){const F=G.flags;G.dir='down';await stepBack();await play(TEXT.kempDoor);
 const ok=async(lines)=>{F.kempOk=1;await play(lines);checkpoint();await goTo('r104',5,6,'up')};
 const O=TEXT.kempDoorOpts;
 await hotspot({name:'NURSE KEMP',opts:[
  {use:'sneak',label:O.sneak,ok:()=>ok([TEXT.sneakIn]),fail:async()=>{await said(TEXT.kempCaught);await overstepHere('seen')}},
  {use:'talk',label:O.talk,mod:()=>noticed()?-20:0,ok:()=>ok(TEXT.kempOk),fail:()=>play(TEXT.kempDoor)},
  {use:'read',label:O.read,ok:()=>ok(TEXT.kempOk),fail:()=>play(TEXT.kempDoor)},
  {label:O.leave,run:async()=>{}}]},'kempdoor')}

// ---- the office: Lusk's pitch (day 1, the Money moment); his men (day 2, the human story fight); the files ----
async function officeArrive(){const F=G.flags;if(ph()!==2||F.office)return;await officeScene()}
async function officeScene(){const F=G.flags;
 await cut('office',()=>play(TEXT.officeQ));
 const talked=async(lines,how)=>{F.office=how||'talked';await play(lines);rebuild();checkpoint()};
 const O=TEXT.officeOpts;
 await hotspot({name:'MR. LUSK',opts:[
  {use:'lean',label:O.lean,ok:()=>talked(TEXT.officeLean),fail:async()=>{await said(TEXT.officeFail);await fightOffice()}},
  {use:'calm',label:O.calm,ok:()=>talked(TEXT.officeCalm),fail:async()=>{await said(TEXT.officeFail);await fightOffice()}},
  {use:'read',label:O.read,mod:-10,ok:()=>talked(TEXT.officeRead),fail:async()=>{await said(TEXT.officeFail);await fightOffice()}},
  {label:O.badge,run:async()=>{await talked(TEXT.officeBadge,'badge');await overstepHere('public')}},
  {label:O.fight,run:fightOffice},
  {label:O.leave,run:async()=>{}}]},'office',{scene:true});
 if(!F.office&&G.map==='office')await goTo('lobby',1,7,'right')}
async function fightOffice(){const F=G.flags;
 EN.lusk.acts=EN.rudy.acts={hit:runOrHit};
 const r=await battle(['boyd','lusk','rudy'],{story:true,intro:TEXT.officeIntro});if(r==='lose')return gameOver();
 F.office='fought';await play(TEXT.officeDone);rebuild();checkpoint();await overstepHere('seen')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}
// the files and the laptop: only once Lusk is gone (day 2)
const officeFree=()=>ph()===2&&!!G.flags.office;
function deskSpot(){return{name:'DESK',look:()=>said(officeFree()?TEXT.ownerDesk:TEXT.ownerDesk),opts:()=>{
  if(has('ledger'))return[];if(!officeFree())return ph()===2||ph()===0?[{label:'Look through it',run:()=>said(TEXT.lusky)}]:[];
  return[{use:'crack',label:'Get into the laptop',ok:()=>findLedger(TEXT.laptopCrack),fail:()=>said('Wrong password. Wrong again. It locks you out for ten minutes.')}]}}}
// the safe: once Lusk is gone on day 2, it stands open with the master key inside (an ordinary find the team can keep)
function safeSpot(){const F=G.flags;return{name:'SAFE',look:()=>said(!officeFree()?TEXT.safe:F.key?TEXT.safeEmpty:TEXT.safeOpen),
 opts:()=>officeFree()&&!F.key?[{label:TEXT.keyOpt,run:async()=>{F.key=1;await said(TEXT.keyDo);await pickup('masterkey');checkpoint()}}]:[],used:()=>!!F.key}}
function filesSpot(){return{name:'FILES',look:()=>said(TEXT.files),opts:()=>{
  if(has('ledger'))return[];if(!officeFree())return ph()===2||ph()===0?[{label:'Look through them',run:()=>said(TEXT.lusky)}]:[];
  return[{use:'paper',label:'Go through the billing',ok:()=>findLedger(TEXT.filesPaper),fail:()=>said('Forms, codes, more forms. It\'s built so nobody reads it.')},
   {label:'Read every page (time)',run:async()=>{addClock();await findLedger(TEXT.filesLong)}}]}}}
async function findLedger(lines){await play(lines);clue('ledger',TEXT.cLedger);checkpoint()}

// ---- the 1955 kitchen (104): the clue, the book, the timer, and the range ----
function rangeSpot(){const F=G.flags;
 return{name:'RANGE',look:TEXT.range,opts:()=>{const o=[];
  if(!has('kitchen'))o.push({use:'sweep',label:'Search the kitchen',ok:()=>findKitchen(TEXT.kitchenSweep),fail:()=>said('A clean kitchen. Somebody keeps it that way. You\'re missing something.')},
   {use:'examine',label:'Look at the oven',ok:()=>findKitchen(TEXT.kitchenExam),fail:()=>said('Heat, and the smell of peaches. You can\'t read it.')});
  if(!F.timer)o.push({label:TEXT.timerOpt,run:async()=>{F.timer=1;await said(TEXT.timerDo);await pickup('timer');checkpoint()}});
  if(holderOf('play'))o.push({label:TEXT.burnOpt,run:burnBook});
  if(holderOf('side'))o.push({label:TEXT.burnSideOpt,run:burnSide});
  return o}}}
async function findKitchen(lines){await play(lines);await horror(HORRORS.pie);clue('kitchen',TEXT.cKitchen);checkpoint()}
function dinetteSpot(){const F=G.flags;
 return{name:'DINETTE',look:()=>said(F.bookOut?TEXT.bookGone:TEXT.bookLook),opts:()=>F.bookOut?[]:[{label:TEXT.bookOpt,run:takeBook}],used:()=>!!F.bookOut}}
async function takeBook(){const F=G.flags;if(F.bookOut)return;F.bookOut='taken';await play(TEXT.bookDo);await horror(HORRORS.book);await pickup('play');rebuild();checkpoint()}
// the book in Edna's oven (a fire in the case)
async function burnBook(){const h=holderOf('play');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.bookOut='burned';await play(TEXT.burnDo);checkpoint()}
// Miss Tibbs's page in the oven (a fire in the case)
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnSideQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-golden-years.side-burned');await play(TEXT.burnSideDo);checkpoint()}
// ---- the schoolroom (102) and the depot (106) ----
function rollSpot(){return{name:'TEACHER\'S DESK',look:TEXT.teacherDesk,opts:()=>has('ghosts')?[]:[
  {use:'records',label:'Read the roll book',ok:()=>findGhosts(TEXT.rollRecords),fail:()=>said('Thirty names in ink. You can\'t see what it\'s telling you.')},
  {use:'sweep',label:'Search the desk',ok:()=>findGhosts(TEXT.rollSweep),fail:()=>said('Chalk, a ruler, an apple with one bite out of it.')}]}}
async function findGhosts(lines){await play(lines);clue('ghosts',TEXT.cGhosts);checkpoint()}
function suitcaseSpot(){const F=G.flags;return{name:'SUITCASE',look:()=>said(has('moody')?TEXT.suitcaseDone:TEXT.suitcase),opts:()=>has('moody')?[]:[
  {use:'examine',label:'Look it over',ok:()=>openCase(TEXT.caseExam),fail:()=>said('An old suitcase. The clasps won\'t give for you.')},
  {use:'sweep',label:'Search it',ok:()=>openCase(TEXT.caseSweep),fail:()=>said('Shirts. A razor. You\'re missing something.')}]}}
// no checkpoint between the clue and the fight: a game over retries from before the suitcase was opened, so the fight
// is never skipped (its suitcase has no options once the clue is found)
async function openCase(lines){const F=G.flags;await play(lines);clue('moody',TEXT.cMoody);
 if(F.pass){checkpoint();return}
 const r=await battle(['pass1','pass2'],{story:true,intro:TEXT.passIntro});if(r==='lose')return gameOver();
 F.pass=1;await play(TEXT.passDone);rebuild();checkpoint()}
// ---- the courtyard's fountain, High ----
async function readFountain(){await play(TEXT.fountainHigh);await horror(HORRORS.visitor);if(!has('visitor')){clue('visitor',TEXT.cVisitor);checkpoint()}}

// ---- the west side: Joyce, her boxes, Ruben's apartment ----
async function joyceDoor(){const F=G.flags;
 if(!chief()||F.joyceIn)return goTo('joyceroom',5,6,'up');
 G.dir='down';await stepBack();await play(TEXT.joyce.chief);
 await hotspot({name:'JOYCE\'S DOOR',opts:[{use:'talk',label:'Talk her into opening up',mod:ednaMod,ok:async()=>{F.joyceIn=1;checkpoint();await goTo('joyceroom',5,6,'up')},fail:()=>said('The porch light goes off.')}]},'joydoor')}
function boxesSpot(){return{name:'BOXES',look:TEXT.boxes,opts:()=>has('bobby')?[]:[
  {use:'sweep',label:'Look in the bottom box',ok:()=>findBobby(TEXT.boxSweep),fail:()=>said('Sweaters. A hairbrush. Fifty years of Christmas cards.')},
  {use:'records',label:'Go through her papers',ok:()=>findBobby(TEXT.boxSweep),fail:()=>said('Bank statements and church bulletins.')}]}}
async function findBobby(lines){await play(lines);clue('bobby',TEXT.cBobby);checkpoint()}
function drawerSpot(){return{name:'NIGHTSTAND',look:'A nightstand. A lamp, an alarm clock, a drawer.',opts:()=>has('book')?[]:[
  {use:'sweep',label:'Search the drawer',ok:async()=>{await play(TEXT.drawerSweep);clue('book',TEXT.cBook);checkpoint()},fail:()=>said('Socks, a phone charger, a Bible. Nothing.')}]}}
function shoeboxSpot(){const F=G.flags;return{name:'TABLE',look:()=>said(F.returned?TEXT.rubenTable:TEXT.rubenBox),opts:()=>(F.returned||ph()!==2)?[]:[{label:TEXT.redOpt,run:redemption}]}}
// the Redemption moment (day 2): give it all back, at lunch, with Ruben. It takes the afternoon (the clock).
async function redemption(){const F=G.flags;if(F.returned)return;const m=holdersOf('Redemption')[0]||lead();
 const r=await askNotYet(forM(TEXT.redQ,m),TEXT.turnOpts);if(r!==0)return;
 F.returned=1;F.ring=1;F.rubBox=1;addClock();
 await fade(1);await playM(TEXT.redDo,m);for(const c of holdersOf('Redemption'))await motivate(c);
 goMap('dining',8,8,'up');checkpoint();await fade(0)}

// ---- the people ----
async function talkRuben(){const F=G.flags,p=ph(),R=TEXT.ruben;if(!F.rubBox)await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(p===3)return play(F.returned?R.done:R.n2);
 if(p===2&&F.returned)return play(R.done);
 if(p===1)await play(has('book')?R.n1told:R.n1);else await play(has('book')?R.day2told:R.day2);
 const O=TEXT.rubOpts;
 await hotspot({name:'RUBEN',opts:()=>{const o=[];
  if(!has('book'))o.push({use:'read',label:O.read,ok:rubenBook,fail:()=>said(TEXT.rubNo)},{use:'talk',label:O.talk,ok:rubenBook,fail:()=>said(TEXT.rubNo)});
  if(p===2&&!F.rubBox)o.push({label:O.box,run:async()=>{F.rubBox=1;await play([TEXT.rubShoe,TEXT.rubShoe2]);checkpoint()}});
  return o}},'rub')}
async function rubenBook(){await play(TEXT.rubBook);clue('book',TEXT.cBook);checkpoint()}
async function talkLusk(){const F=G.flags,p=ph(),L=TEXT.lusk;await trigger('liar');
 if(p===2)return play(L.day2);
 if(F.pitched)return play(L.pitched);
 F.pitched=1;await play(L.day1);
 // the Money moment: his envelope
 const m=holdersOf('Money')[0]||lead();
 await said(TEXT.monSlide);const r=await ask('MR. LUSK',TEXT.monQ,[TEXT.monOpt,TEXT.monNo]);
 if(r===0){F.envelope=1;await playM(TEXT.monDo,m);await pickup('envelope');for(const c of holdersOf('Money'))await motivate(c)}else await play(TEXT.monLeave);
 checkpoint()}
async function talkCrystal(){const p=ph();if(noticed())return play(TEXT.crystal.noticed);await play(p===0?TEXT.crystal.day1:TEXT.crystal.day2)}
async function talkKemp(){const p=ph(),K=TEXT.kemp;
 if(has('chart'))return play(K.told);await play(p===0?K.day1:K.day2);if(p!==2)return;
 await hotspot({name:'NURSE KEMP',opts:[{use:'read',label:TEXT.kempOpt,ok:async()=>{await play(TEXT.kempChart);await horror(HORRORS.lights);clue('chart','For a month, 102, 104, 106 and 107 have "gone home" every night, and at 4:09 AM every call light on the hall goes on, the two dead residents\' included.');checkpoint()},fail:()=>play(TEXT.kempNo)}]},'kemp')}
async function talkJoyce(){const F=G.flags,J=TEXT.joyce;
 if(!F.joy1){F.joy1=1;await play(J.first)}else await play(has('bobby')?J.told:J.again);
 if(F.joyceHelp)return;
 const O=TEXT.joyOpts,got=async()=>{F.joyceHelp=1;await play(TEXT.joyBobby);clue('bobby',TEXT.cBobby);checkpoint()};
 await hotspot({name:'JOYCE',opts:[{use:'read',label:O.read,mod:ednaMod,ok:got,fail:()=>play(TEXT.joyNo)},{use:'talk',label:O.talk,mod:ednaMod,ok:got,fail:()=>play(TEXT.joyNo)}]},'joy')}
async function talkInez(){const F=G.flags,I=TEXT.inez;
 if(!F.inez1){F.inez1=1;await play(I.first)}else await play(has('ghosts')?I.told:I.again);
 if(has('ghosts'))return;
 const got=async()=>{await play(TEXT.inezGhosts);clue('ghosts',TEXT.cGhosts);checkpoint()};
 await hotspot({name:'MRS. DUARTE',opts:[{use:'read',label:TEXT.inezOpt,ok:got,fail:()=>play(TEXT.inezNo)},{use:'talk',label:TEXT.inezOpt,ok:got,fail:()=>play(TEXT.inezNo)}]},'inez')}
async function talkInezN(){await said(TEXT.inezLook);await hotspot({name:'MRS. DUARTE',opts:[{label:'Walk her back to bed',run:walkInez}]},'inezN')}
async function talkHap(){const F=G.flags;if(ph()===2&&!F.hapLine){F.hapLine=1;await play(TEXT.hapLine)}else await play(ph()===0?TEXT.hap.day1:TEXT.hap.day2);
 if(F.hapShroom)return;const get=async()=>{F.hapShroom=1;await play(TEXT.hapShroom);await pickup('shrooms');checkpoint()};
 await hotspot({name:'HAP',opts:[{use:'talk',label:TEXT.hapOpt,ok:get,fail:()=>play(TEXT.hapNo)},{item:'cash',label:'Pay him for some',run:get}]},'hap')}
async function talkSoto(){const F=G.flags;if(chief()&&!has('ledger'))await play(TEXT.soto.chief);else await play(TEXT.soto.day);
 await hotspot({name:'MR. SOTO',opts:()=>{const o=[];
  if(!has('ledger')){if(!chief())o.push({use:'talk',label:TEXT.sotoOpt,ok:sotoLedger,fail:()=>play(TEXT.sotoNo)});o.push({use:'paper',label:TEXT.sotoOpt,ok:sotoLedger,fail:()=>play(TEXT.sotoNo)})}
  if(!F.sotoKit)o.push({label:TEXT.sotoKit,run:async()=>{F.sotoKit=1;await said(TEXT.sotoKitDo);await pickup('firstaid');checkpoint()}});
  return o}},'soto')}
async function sotoLedger(){await play(TEXT.sotoLedger);clue('ledger',TEXT.cLedger);checkpoint()}
// Miss Tibbs: her pin back, her name slipping once on day 2, and the page in her lap
async function talkLorraine(){const F=G.flags,T=TEXT.lorraine;
 if(F.returned)await play(T.ring);else if(ph()===2&&!F.tibbsName){F.tibbsName=1;await play(T.day2)}else await play(T.day);
 if(F.side)return;
 await play(TEXT.pageSee);
 const take=async lines=>{F.side='taken';await play(lines);await said(TEXT.pageGot);await pickup('side');checkpoint()};
 await hotspot({name:'MISS TIBBS',opts:()=>F.side?[]:F.returned?[{label:TEXT.pagePin,run:()=>take(TEXT.pageGive)}]:[
  {use:'read',label:TEXT.pageOpt,ok:()=>take(TEXT.pageRead),fail:()=>play(TEXT.pageNo)},
  {use:'talk',label:TEXT.pageOpt,ok:()=>take(TEXT.pageTalk),fail:()=>play(TEXT.pageNo)}]},'tibbs')}
const resTalk=k=>async()=>{const T=TEXT[k];await play(G.flags.returned&&T.ring?T.ring:isNight()&&T.night?T.night:T.day)};
const TALK={ruben:talkRuben,lusk:talkLusk,crystal:talkCrystal,kemp:talkKemp,joyce:talkJoyce,inez:talkInez,inezN:talkInezN,hap:talkHap,soto:talkSoto,
 walt:resTalk('walt'),waltDen:()=>play(TEXT.walt.den),earl:resTalk('earl'),lorraine:talkLorraine,bonnie:()=>play(TEXT.bonnie.day),clint:()=>play(TEXT.clint.day),
 boydT:()=>play([['BOYD','Dwayne. Want me to walk \'em out?']]),rudyT:()=>play([['RUDY','I just fix the ice machine, man.']])};

// ================= THE YARD AND THE BOSS =================
async function yardArrive(){const F=G.flags;if(F.yard)return;F.yard=1;F.lateAt=late()?1:0;
 if(F.lateAt&&!bookOut()&&!F.ednaBack)F.ednaLost=F.lostAtYard=1;  // it was 4:09 and the book was still on the hall: she went in before you came
 rebuild();
 await cut('yard',async()=>{await play(TEXT.yard1);await play(TEXT.yard2);await play(F.ednaLost?TEXT.yardLate:TEXT.yardEdna)});
 await horror(HORRORS.yard);checkpoint()}
// Edna at the tank: the right deduction, her ring or Joyce's words bring her in with no roll; else Empathy or Persuade,
// or sitting with her (time)
async function talkEdna(){const F=G.flags;if(F.ednaBack||F.ednaLost)return;
 await play(TEXT.edna.first);const O=TEXT.ednaOpts;
 await hotspot({name:'EDNA',opts:()=>{const o=[];
  if(F.ring)o.push({label:O.ring,run:()=>reachEdna(TEXT.ednaRing)});
  if(F.joyceHelp)o.push({label:O.word,run:()=>reachEdna(TEXT.ednaWord)});
  if(F.deduce==='right')o.push({label:O.call,run:()=>reachEdna(TEXT.ednaCall)});
  if(!o.length)o.push({use:'calm',label:O.call,mod:ednaMod,ok:()=>reachEdna(TEXT.ednaCall),fail:()=>said(TEXT.ednaNo)},
   {use:'read',label:O.read,mod:()=>ednaMod()-10,ok:()=>reachEdna(TEXT.ednaCall),fail:()=>said(TEXT.ednaNo)},
   {use:'talk',label:O.talk,mod:ednaMod,ok:()=>reachEdna(TEXT.ednaCall),fail:()=>said(TEXT.ednaNo)});
  o.push({label:O.sit,run:async()=>{addClock();await reachEdna(TEXT.ednaSlow)}});
  return o}},'edna')}
async function reachEdna(lines){const F=G.flags;if(F.ednaBack||F.ednaLost)return;F.ednaBack=1;await play(lines);await said(TEXT.ednaGo);rebuild();checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===9)StudioMove.place(G,G.x,10,'down')}
// The Visitor (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 62 HP; −7 if the residents got their
// things back, −7 if the book is off the hall, −6 if Edna is back inside; how Still Life ended moves it a step (6) either
// way. The cut never passes 40% (Combat numbers). 55% to hit; a handshake (5), visiting hours
// (2: one agent loses their next turn unless they pass POW × 5), many rooms (1: all, SAN 0/1). Phase 2 at half: +5% to
// hit, the screen doors at everyone, and it heals 10 unless the things were returned or the book is gone. From round 7,
// Edna still at the tank is lost. The suitcase (moody), the fountain High (visitor), or the right deduction make Identify free.
const BOSS_HP={base:62,returned:7,book:7,edna:6,step:6,heal:10,callAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(!F.ednaBack&&!F.ednaLost)await said(TEXT.bossEdna);if(F.returned)await said(TEXT.bossReturned);if(bookOut())await said(TEXT.bossBook)});
 checkpoint();
 const E=EN.visitor,returned=!!F.returned,book=bookOut(),edna=!!F.ednaBack;
 E.moves=[['hit',5],['visit',2],['rooms',1]];
 E.acts={hit:async e=>{await callsTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  visit:async e=>{await callsTick();await visitingHours(e)},
  rooms:async e=>{await callsTick();await bsay(TEXT.rooms,1200);await horror({spec:['0','1'],label:'Many rooms',kind:'unnatural'})},
  bang:async e=>{await callsTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{bang:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(returned||book){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=slStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(returned?BOSS_HP.returned:0)+(book?BOSS_HP.book:0)+(edna?BOSS_HP.edna:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['visitor'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('moody')||has('visitor')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:visitor'))G.fs.ident.push('en:visitor');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// visiting hours: one agent, POW × 5 shakes it off, or they lose their next turn
async function visitingHours(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(TEXT.visit,1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.visitOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.visitFail,{t:t.name,'t@':t}),1300)}
// from round 7, Edna still at the tank is called in, and lost (once a fight)
async function callsTick(){const F=G.flags;if(F.ednaBack||F.ednaLost||Bt.used.calls||Bt.round<BOSS_HP.callAt)return;
 Bt.used.calls=1;F.ednaLost=1;await bsay(TEXT.calls,1600);await horror(HORRORS.calls)}
window.gyBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents came as a family. A climb plays its line, then the step's scene: Noticed (Crystal clams up,
// Nurse Kemp's harder to talk past), Local chief (Chief Pruitt in his golf cart; Joyce won't open up and Mr. Soto wants
// paper), Big Hat's call (Agency call), and the clean-up crew at the next area change. Ruben covers for the first climb
// once (the night aide intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('aide')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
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
// worst: it was 4:09 (the soft clock at 3 or more) when the team came into the yard, and the book was still on the hall:
// Edna had gone in before they got there. clean: the Visitor broken, Edna back inside, the book off the hall, the ledger
// found, the clock under 3, no agent lost this case, overstepping below Agency call. costly: any other way. (The case
// file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const ednaSaved=()=>G.flags.ednaBack&&!G.flags.ednaLost?1:0;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&F.lostAtYard)return'worst';
 return(ednaSaved()&&bookOut()&&has('ledger')&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:ednaSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,office:F.office||null,returned:!!F.returned,envelope:!!F.envelope,book:F.bookOut||null,side:F.side||null,key:!!F.key,inez:!!F.inez,
   edna:F.ednaBack?'back':F.ednaLost?'lost':null,clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);if(F.ednaLost)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(label==='worst'?TEXT.dawnWorst:ednaSaved()?TEXT.dawnEdna:TEXT.dawnEdnaLost);
 if(F.inez)await said(TEXT.dawnInez);
 await said(has('ledger')?TEXT.dawnLedger:TEXT.dawnNoLedger);
 await said(F.returned&&label!=='worst'?TEXT.dawnRuben:TEXT.dawnRubenGone);
 await said(TEXT.dawnTibbs[label]);
 // the slot mark (spec 025)
 if(holderOf('masterkey'))setMark('s2-golden-years.kept');
 G.rescued=ednaSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays at the date-shake stand, the briefing's place. The clues the card counts, Edna, Big Hat's lines by ending and
// about the choices, the cover stories (2 with a skill, the weak Luck one, the easy one for a quiet case still Clean,
// Clean books'), and the lines after the book, the page and the envelope are bagged. Sorting the page sets its mark.
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['kitchen','chart','ledger','book','bobby','ghosts','moody','visitor'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.returned)out.push(DB.returned);if(c.inez)out.push(DB.inez);if(c.book==='burned'||c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.office==='fought')out.push(DB.fought);if(c.office==='badge')out.push(DB.badge);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Security fella you zip-tied says he\'s suin\'. Says it\'s his knee. It was already his knee.']],
 end:[TEXT.shake],
 stories:[{name:DB.audit,skill:'Bureaucracy',verb:'paper it',pass:DB.auditPass,get mod(){return(has('ledger')?10:0)-(G.flags.envelope?20:0)}},
  {name:DB.gas,skill:'Persuade',verb:'sell it',pass:DB.gasPass,get mod(){const f=G.db&&G.db.facts;return f&&f.saved?20:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{play:[TEXT.filed],side:[TEXT.filedSide],envelope:[DB.envelope,TEXT.filedEnv]},
 // the page's mark, by how it was sorted (burned is set at the oven)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-golden-years.side-hidden');else if(bagged.includes('side'))setMark('s2-golden-years.side-bagged')}
};

// ================= OPENING (Big Hat's briefing at the shut date-shake stand) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const sb=markFrom('s2-still-life.end-clean')||markFrom('s2-still-life.end-worst'),pb=markFrom('s2-sunrise-service.door-open')||markFrom('s2-sunrise-service.door-shut');
  if(sb)await play([slStep()<0?TEXT.briefMark.slClean:TEXT.briefMark.slWorst],{c:markCaseName(sb)});
  else if(pb)await play([ssOpen()?TEXT.briefMark.ssOpen:TEXT.briefMark.ssShut],{c:markCaseName(pb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.GYA.stand});
 G.flags.ph=0;setRooms();G.mode='world';goMap('town',34,12,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the briefing edges: +10% Bureaucracy (Desert Rose) and +10% Search (the rooms) all case
const rollMod=(m,skill)=>(skill==='Bureaucracy'&&intelOn('home')?10:0)+(skill==='Search'&&intelOn('rooms')?10:0);

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (golden-years-art.js) and the boss's (golden-years-battle-art.js). sprite/spriteSize:
// battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets three (its ending, the page, and the slot mark) and reads two earlier cases' marks; the secret
// case file says what each one is. It plays start to finish with none of them.
registerCase({id:'golden-years',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.GYA&&window.GYA.stand},
 marks:{sets:[{id:'s2-golden-years.end-clean',ending:'clean'},{id:'s2-golden-years.end-costly',ending:'costly'},{id:'s2-golden-years.end-worst',ending:'worst'},
  's2-golden-years.side-hidden','s2-golden-years.side-bagged','s2-golden-years.side-burned','s2-golden-years.kept'],
  reads:['s2-still-life.end-clean','s2-still-life.end-worst','s2-sunrise-service.door-open','s2-sunrise-service.door-shut']},
 shifts:SHIFTS,quiet:true,
 portraits:name=>window.GYA.portraits[name]||(name==='THE VISITOR'&&window.GYB?window.GYB.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.GYB?GYB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.GYB?GYB.size(k):[24,24],
 backdrop:(p,o)=>window.GYB?GYB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
