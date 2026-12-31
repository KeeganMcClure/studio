// Black Lantern · cases/lantern-04.js
// CASE: LANTERN 04, Season 2's first agency case (specs 027, 014 and 015). SPOILERS for the case live in
// story/cases/lantern-04.md only.
// Part A (Dec 3, 2026): the card, every map with its day and night, the townsfolk on the map and in the dialog box, Big
// Hat's own briefing place, the keepsake, and the maps' walking and doors.
// Part B (Dec 3, 2026): the story, written from the secret case file: the briefing and its four topics, every scene and
// line, the clues and the deduction, the shifts' real triggers (garble, out of order, changed room), two story fights,
// the danger zone on the last night, the finale area and its boss, the case's items, overstepping, the debrief, and the
// marks it sets and reads (every closed Season 2 regular case; anything missing counts as nothing happened).
// Art is cases/lantern-04-art.js (window.L04A, the maps and people) and cases/lantern-04-battle-art.js (window.L04B, the
// enemies, the boss's face and the battle backdrops), loaded right after this file. Needs engine.js, field.js,
// battle.js, season.js, shifts.js and creep.js first. The whole file sits in one function so its names never meet
// another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking,
// {g:['WHO', 'line']} a line that types garbled and settles (spec 026, garble). {code} and {first} are the lead's; {n}
// is an agent's name with pronoun tokens ({n.their}), never a fixed he or she (spec 022). {c}, {x}, {t} and the other
// one-letter keys are filled by the script.
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. The courthouse, the café, the school, the trailer court. The car waits for evening.',
  night1:'Night 1. Camilla\'s on the night desk in dispatch. After the bars close, the gym. The car takes you to the motel.',
  day2:'Day 2. {n} of 3 clues. The courthouse again, the reservoir road, the café.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the car waits for the last night.',
  night2:'Night 2. Dispatch. Bring her home, then the steel door.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · AFTERNOON','NIGHT 1','DAY 2','NIGHT 2'],
 // ---- the briefing: a rest area on the interstate at dawn ----
 open1:'TUESDAY · 6:05 AM · WIND 40 MPH, GUSTS TO 60',
 open2:'A rest area on the interstate. Big Hat\'s truck is the only one in the lot.',
 brief:['A picnic shelter at a rest area, the sun just up. The wind is trying to take the roof off.',
  ['BIG HAT','Agent {code}. Sit. Hold your hat.']],
 briefBag:'He puts a sandwich bag on the table and keeps one hand flat on it so it won\'t blow away. A photo inside.',
 briefSleeve:['He puts an evidence sleeve on the table, a Records stamp on the corner. A photo inside.',['BIG HAT','Upstairs had it. Upstairs don\'t know I took it.']],
 brief1:[['BIG HAT','Somebody pinned this on my board. Wasn\'t me. Nobody gets in my back room. Somebody did.'],
  'A woman in a dispatcher\'s headset, laughing at something off camera. Brown hair, reading glasses on a chain. On the back, in yellow pencil: CAMILLA · CALLBACK THURSDAY.',
  ['BIG HAT','That\'s Dot. Dot Ferrell, Records. Dot\'s been gone since February.'],
  ['BIG HAT','Picture\'s from last week. Antler Flats, Wyoming. Nineteen hundred people and a grain elevator. She answers the 911 line there. Nights.']],
 briefMark:['BIG HAT','You closed {c}. Somebody\'s been keepin\' track of that. Somebody\'s keepin\' track of all of it.'],
 intel:[
  {id:'photo',label:'The photo',answer:['Last week. That\'s a dispatcher\'s headset. That\'s the Sage County seal on the console behind her.','I called the sheriff. Sheriff says that\'s Camilla Ross. Been there since kindergarten. Sheriff\'s wrong.'],
   note:'The photo: last week, the Sage County 911 console. The sheriff calls her Camilla Ross.'},
  {id:'dot',label:'Dot',answer:['Records. Twelve years. Never late. Brought lemon bars on Fridays and wouldn\'t tell anybody the recipe.','She\'d know you. Say her name like you mean it.'],
   note:'Dot Ferrell: Records, twelve years, lemon bars. (+10% to reaching her.)'},
  {id:'town',label:'The town',answer:['Nineteen hundred people and a grain elevator. Day dispatcher\'s a Ruthie Kemmer. Thirty-one years on that console.','Tell her Big Hat says hey. She won\'t know me. Say it anyway. She\'ll talk to you.'],
   note:'Antler Flats. Ruthie Kemmer, the day dispatcher, will talk to you with no roll.'},
  {id:'phones',label:'The phones',answer:['County runs every phone through the courthouse basement. Old way. One trunk line.','Phones are how a town talks to itself. Mind who else is on the line.'],
   note:'Every phone in Sage County runs through one trunk in the courthouse basement. (+10% to cutting it.)'}],
 brief2:[['BIG HAT','You\'re county auditors from Cheyenne. Look bored. Ask about filin\'.'],['BIG HAT','Find out who pinned it. Then bring her home.'],['BIG HAT','Be smart, be careful. Don\'t blow away.']],
 arrive:'LANTERN 04. Walk Antler Flats with A. The car on Main Street moves the day on. START for your notebook.',
 // ---- the car and the days ----
 car:'Your rental car. Mud to the door handles.',
 carOpt:{wait1:'Wait for the night shift',sleep:'Call it a night',wait2:'Wait for the last night',rest:'Sit in the car out of the wind (time)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait for the night shift?',wait1Close:'The county offices, the school and the co-op close for the night.',
 wait1:['The wind drops at sundown, the way it does in March, then comes back harder.','At six, a white county car pulls in at the courthouse. A woman in a fleece goes down the basement steps with a thermos.'],
 sleepQ:'Call it a night?',sleepClose:'The night shift ends, and the gym empties out.',
 sleep:['You sleep at the Pronghorn Motor Inn. The wind leans on the window all night.','At two the bars let out and the street goes quiet all at once, like everybody had somewhere to be.'],
 wait2Q:'Wait for the last night?',wait2Close:'The courthouse offices and the café close, and won\'t open again by day.',
 wait2:['The café turns its sign. The co-op\'s elevator light comes on.','Down the street, the courthouse basement window is lit. Every phone in town is quiet.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. The town has more to say.',
 rest:['You sit in the car with the heater on and the wind rocking it like a boat.','When you look up, the light\'s moved halfway across Main Street.'],
 highway:'The highway east. Not till she\'s in the car with you.',
 roadWest:'The county road goes on west forty miles to nothing.',
 n2arrive:['Main Street at midnight. The bars are dark. Up the street from the school, people are walking home in ones and twos, in pallid masks, not talking.','Two of them have stopped. One by the café\'s pay phone. One on the courthouse steps. Waiting for a cue.'],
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
 payRing:'The pay phone on the café wall is ringing.',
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
 countyCar:'A white county car, SAGE COUNTY on the door. Mud to the hubcaps. Camilla drives it.',
 boxLine:'In the county car\'s trunk, under a snow shovel and a box of flares, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'COUNTY CAR',boxOpen:'Look in the trunk',
 // ---- the café ----
 cCounter:'The counter. Coffee rings, a sugar shaker, a bell.',
 cPie:'The pie case. Sour cream raisin, apple, something called a Basque cake.',
 cBooth:'A red vinyl booth with a strip of tape over a split.',
 cMenu:'The menu board: CHICKEN FRIED STEAK, ALL DAY. EGGS ANY WAY.',
 cPhone:'The café\'s phone on the wall, a long cord.',
 cKitchen:'The pass-through window to the kitchen. Something on the griddle.',
 // ---- the courthouse ----
 portraitsA:'Four portraits of the county\'s founders. Four stern men with big beards.',
 portraitsB:'The four portraits. The faces have moved one frame along, and the last one is a young woman in a 1950s collar. She has Dot\'s face.',
 portraitH:'The portraits changed',
 clerkCounter:'The clerk\'s counter. Stacks of records, the paper very white.',
 copier:'A copier, warm. It smells like toner.',
 bulletin:'A bulletin board: a quilt raffle, a lost dog, a 4-H sale. A flyer for a dance with no date.',
 hallFlag:'The state flag and the county seal.',
 bench:'A long wooden bench, polished by a century of waiting.',
 stairsDown:'Stairs down. A sign: DISPATCH · AUTHORIZED.',
 clerkShut:'The clerk\'s window has a CLOSED sign hung in it now. Marla doesn\'t look up.',
 // ---- dispatch ----
 console:'The dispatch console: a radio, two screens, the 911 phone with its red light.',
 consoleDay:'The dispatch console. A spare headset hangs on a hook under the desk.',
 headOpt:'Take the spare headset',
 headDo:[['RUTHIE','Take it, hon. Nobody\'s used the spare since the Carter boy\'s wedding.'],'A dispatcher\'s headset on a coiled cord, the foam gone shiny.'],
 headNight:'You lift the spare headset off its hook. Camilla doesn\'t look around.',
 countyMap:'A county map. Pins in it, most of them years old.',
 coffee:'A coffee maker on a filing cabinet. The pot\'s always half full.',
 logbook:'The call log, a fat binder. Calls in pen, in neat handwriting.',
 steel:'A steel door. SWITCHBOARD · NO ENTRY. It\'s cold to touch. A thick grey conduit runs out of the wall beside it and through the door.',
 steelShut:'The steel door won\'t open. Behind it, very faintly, something clicks.',
 steelClues:'The steel door won\'t open. You don\'t know enough about what\'s behind it yet.',
 steelQ:'Open the steel door?',steelClose:'Whatever is on the other end of every phone in town is behind it. It will be waiting.',
 clock:'A wall clock. It ticks loud enough to count.',
 // ---- the switchboard room ----
 board:'An old cord switchboard, the whole wall of it. Every jack lit.',
 cords:'Phone cord, coiled and coiled, warm like something asleep.',
 rag:'A yellow rag on a hook.',
 sheet:'Something taped inside the switchboard\'s panel, behind the cords.',
 sbIn:['Behind the steel door: a long room nobody has stood in since 1971. An old cord switchboard fills the back wall, and every jack in it is lit.',
  'Cords run out of the board, across the floor, up the walls, in coils and knots, warm, faintly moving, like breathing.',
  'In the middle of the room, in a chair at the board, something sits with its back to you, a headset on, plugging in calls.'],
 sbH:'The switchboard room',
 // ---- the gym ----
 bleachers:'The bleachers. GO PRONGHORNS painted on the top row.',
 scoreboard:'The scoreboard. HOME 0, GUEST 0, and the clock stopped at 2:00.',
 stage:'The stage. A velvet curtain the school couldn\'t afford.',
 floorDay:'The floor shines. Swept very clean.',
 banner:'A banner: STATE 1987. And felt pennants all along the wall.',
 hoop:'A basketball hoop, its net torn.',
 floorNight:'Masked people dance in pairs, slowly, to music that isn\'t playing.',
 dancer:'Someone in a pallid mask. They don\'t turn their head.',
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
 // ---- the calls, out of order: each plays at the night desk first and happens later ----
 callsIn:['The 911 line lights. Camilla puts down her pen.'],
 lakeCall:[{g:['CAMILLA','Sage County 911, this is Camilla, what\'s your emergency?']},'A woman\'s voice, calm: "The lake\'s in the wrong place. It\'s right up by the road. I can see the water from my car."',['CAMILLA','Ma\'am, which road?'],'The line goes dead. Camilla writes it in the log. She writes a time in it that hasn\'t happened yet.'],
 maskCall:['The line lights again.','A man\'s voice, out of breath: "There\'s a party at the school, and a fella won\'t take off his mask. Everybody else has. He won\'t."',['CAMILLA','Sheriff\'s on his way, sir.'],'She doesn\'t call the sheriff. She writes it in the log.'],
 sunCall:['Once more.','A kid: "Is the second sun normal? My mom says don\'t look at it."',['CAMILLA','You listen to your mom, sweetie.'],'She hangs up and smiles at you over the console like this is a slow night.',['CAMILLA','Slow night.']],
 callH:'A call\'s real moment',
 lakeSettle:['A pickup idles at the cattle guard, its driver\'s door open. A woman in a barn coat stands at the fence, staring down at the dry basin.',['WOMAN','It\'s right there. The water. Can\'t you see it?'],
  'There\'s nothing. Cracked mud. Then, for one second, there is: grey water to the road, flat as a table, and two suns low on it.','Then mud again. She gets back in her truck and drives off like she forgot something on the stove.'],
 sunSettle:['Brynn tugs your sleeve and points out the café window.',['BRYNN','Is that one normal?'],'One sun, low and white over the co-op. Behind it, for a blink, a second one, smaller and yellow. Then just the one.',['BRYNN','My mom says don\'t look at it.']],
 maskSettle:['At the edge of the floor, a big man in a sheepskin coat stands with his mask pushed up on his head. Sheriff Brodie.','He points at one dancer, the only one still masked, and says, kindly, like he\'s said it a hundred nights:',['SHERIFF BRODIE','You, sir, should unmask.'],'The dancer doesn\'t answer. The others all turn your way.'],
 cCallLog:'The night\'s 911 calls are logged before they happen, in Camilla\'s hand, with times that haven\'t come yet. Then they happen.',
 // ---- the gym at night: the masquerade ----
 masq:['The side door\'s propped open. Inside, the gym is lit by the exit signs and nothing else.','Half the town is on the floor in their good coats and pallid masks, dancing in pairs, slow, to music nobody\'s playing.','Wes from the café. Tammy. Lyle in his earmuffs. Earl with his keys on his belt, not jingling.'],
 masqH:'The masquerade',
 chorusQ:['Three of them peel off the floor and come to you, hands out, like you\'re late for your cue. They won\'t let you leave the floor.'],
 chorusOpts:{talk:'Tell them the dance is over',read:'Find the one leading, and stop',fight:'Stand your ground'},
 chorusTalk:['You tell them it\'s two in the morning, it\'s a school night, and they\'ve got work.','One by one they stop, like you said the right line. They go back to their places on the floor.'],
 chorusRead:['They\'re all following one of them. You stand in front of that one and don\'t move.','Nobody knows what comes next. They go back to their places.'],
 chorusFail:'They take your arms. They\'re very strong, the way sleepwalkers are.',
 chorusIntro:'The chorus won\'t let you off the floor!',
 chorusWin:['They sit down on the floor where they fell and take their masks off and look at them like they\'ve never seen a mask before.','In the morning none of them will remember.'],
 gymNight2:'The masquerade again, the same pairs in the same places. Nobody comes for you tonight. They\'re waiting for something else.',
 // ---- the cords (night 2, the trailer court lane) ----
 cordsQ:['The power line\'s down across the lane. No. The phone line. It\'s off the poles, all of it, coiled in the gravel like rope off a boat.','It moves. It knots itself up into something the size of a dog and comes at you, a receiver on one end swinging.'],
 cordsIntro:'The cords come off the poles!',
 cordsWin:['It comes apart into plain phone cord, lots of it, in the mud.','Every phone in the trailer court rings once.'],
 cordsH:'Phone cord, alive',
 // ---- the cameo (night 1, the far end of the trailer court lane) ----
 cameo:['At the far end of the trailer court\'s lane, past the last trailer, someone stands in the wind in yellow rags, like a costume left out in the sun. The rags don\'t move. Their face is too smooth.'],
 cameoTall:['At the far end of the trailer court\'s lane, past the last trailer, a tall man in an old coat stands in the wind with a ledger under his arm, eyes closed. His coat doesn\'t move.'],
 cameoGone:'Nobody there. Just the wind in the sheets.',
 cameoH:'Someone at the end of the lane',
 // ---- the side and the stove ----
 scanSweep:['Under the police scanner, folded small: a page torn out of a play. A list of parts.','One is underlined in yellow pencil, twice: CAMILLA. In the margin, in Dot\'s neat Records handwriting: FILED 2/9.'],
 sideGot:'A page out of a play, CAMILLA underlined in yellow pencil.',
 scanFail:'Wires, a takeout menu, the scanner\'s manual. You\'re missing something.',
 burnOpt:'Burn the page',burnQ:'Put the page in the stove and light it? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['The burner catches. The page curls, and the yellow pencil goes last, a thin line of light.','Out on the lane, the wind drops for a moment, the way it does at sundown.'],
 // ---- Dot ----
 dotMeet:[{g:['CAMILLA','Hi! Camilla. Camilla Ross. You\'re the auditors? Everybody knows already.']},'She has Dot\'s face. She looks right at you, and nothing in it knows you.',['CAMILLA','I\'ve lived here my whole life. This trailer since I was nine.']],
 dotH:'She doesn\'t know you',
 dotDay:[['CAMILLA','I sleep days. Or I mean to.'],'She laughs. It\'s Dot\'s laugh.'],
 dotN1:[['CAMILLA','Auditors at midnight! You want coffee? It\'s terrible.']],
 dotN2:[{g:['CAMILLA','Sage County 911. Oh. It\'s you.']},'She\'s at the console with her headset on. Every line on the board is lit and none of them are ringing.'],
 dotOpts:{name:'Say her name, her real one',ask:'Ask about growing up here'},
 dotName:['You say it the way Big Hat would. "Dot."','For one second she turns, quick, the way you turn when somebody calls you across a parking lot.',{g:['CAMILLA','Sorry. Camilla.']},'She laughs. She doesn\'t know why she turned.'],
 dotAsk:[['CAMILLA','Oh, all of it. Kindergarten with Mrs....'],'She stops. Her hand goes to her reading glasses on their chain.',['CAMILLA','Mrs. Ferrell. No. That\'s not right. That\'s...'],'She picks up her pen and puts it down.',['CAMILLA','Anyway. Long time ago.']],
 dotNo:'She smiles at you like you\'re a nice stranger.',
 cName:'Camilla Ross answers to "Dot" for one second before she answers to Camilla. She can\'t name her own kindergarten teacher, except as Mrs. Ferrell.',
 // freeing her (night 2)
 freeOpts:{read:'Call her Dot',talk:'Tell her who she is',photo:'Show her the bulletin photo'},
 freeQ:'If this doesn\'t take, she may not hear you again. Try?',
 freeOk:['She takes off the headset like it\'s heavy. She looks at it.',['DOT','...Dot. My name\'s Dot.'],['DOT','Dorothy Ann Ferrell. Records. I brought lemon bars.'],
  'She looks at the console, and the board of lit lines, and her own handwriting in the log, and puts her hand over her mouth.',['DOT','Oh, no. Oh, I\'ve been talking to them. All of them. Every night.'],['DOT','It\'s behind the door. It gives me the lines. Don\'t let it give you yours.']],
 freeHead:'She holds the headset out to you.',
 freeFail1:[{g:['CAMILLA','Camilla. Ross.']},'She smiles. The 911 line lights, and she turns back to it.'],
 freeFail2:['She listens to you the whole way through. Then she takes off her headset, and stands, and gets her coat.',['CAMILLA','I\'m sorry. I\'ve got a callback.'],
  'She walks out past you. By the time you\'re up the stairs, the white county car is pulling out onto Main Street, headed west, toward the county road and nothing.'],
 // ---- people ----
 crowd:'They nod, polite, and go back to their afternoon.',
 hand:'A ranch hand, chewing a toothpick, watching the weather like it owes him money.',
 oldman:'An old man at the counter. "Wind\'ll quit in June."',
 student:'A kid in a letter jacket. "You lost?"',
 brodie:{day:[['SHERIFF BRODIE','Hank Brodie. Sheriff. You\'re the auditors.'],'His mustache moves when he thinks, like a push broom sweeping.',['SHERIFF BRODIE','Camilla? Sweetest girl in the county. She was my paper girl. Threw it on the roof every Tuesday.']],
  night:[['SHERIFF BRODIE','Late for auditors.'],['SHERIFF BRODIE','I sleep fine. Never sleep better than this month. Wake up tired, though. Every mornin\'.']],
  chief:[['SHERIFF BRODIE','Folks say you\'re askin\' about Camilla. Folks don\'t like it. I don\'t like folks not likin\' it.']]},
 marla:{day:[['MARLA','Marla Voss, county clerk. Records are public. Mostly.'],'She wipes her black fingertips on a rag. It doesn\'t help.',['MARLA','I\'ve been reprinting the whole county. The old ones went yellow. Every one.']],
  told:[['MARLA','I can\'t stop. I go home and I come back and there\'s more of it.']],
  shut:[['MARLA','The office is closed to auditors. Your boss can call mine.']]},
 marlaOpt:'Ask where the old ones went',
 marlaTruth:['She takes you down a back stair to a basement full of boxes. Every box is full of yellowed paper.',['MARLA','The originals. I couldn\'t throw them out. I\'m a clerk.'],
  'You go through them. Births, school rolls, leases, the 1987 yearbook. The paper\'s gone the color of weak tea.','There\'s no Camilla Ross in any of it. Not one line. There never was.',['MARLA','...Then what have I been printing?']],
 marlaNo:[['MARLA','In the recycling. Where else?']],
 cReprint:'Every county record with Camilla Ross in it was printed in the last thirty days, on the same paper. In the originals she isn\'t there at all.',
 counterSweep:['A stack of fresh reprints: birth certificates, a lease, a school roll. CAMILLA ROSS on every one.','The toner\'s still warm. Every one of them is dated decades ago, and printed this month.'],
 counterPaper:['You pull the county\'s records on Camilla Ross. Birth, school, lease, dispatch hire.','Every page is the same bright paper. Every one was printed in the last thirty days. Nothing older says her name.'],
 counterFail:'Paper. A lot of it. You can\'t see what it\'s telling you.',
 persOpt:'Look for what the reprints missed',
 persDo:['In the fax tray under the counter, curling, never reprinted: a missing-persons bulletin from February, sent to every sheriff\'s office in the West.','DOROTHY ANN FERRELL, 44. A government ID photo. Reading glasses on a chain.'],
 cPers:'A February missing-persons bulletin from the fax tray: Dorothy Ann Ferrell, 44, with her agency ID photo. The reprints missed it.',
 cPhoto:'The photo on Big Hat\'s board: Dot Ferrell, last week, in a dispatcher\'s headset. On the back in yellow pencil: CAMILLA · CALLBACK THURSDAY.',
 cPhotoCounty:'The photo on Big Hat\'s board: Dot Ferrell, last week, at the Sage County 911 console. On the back in yellow pencil: CAMILLA · CALLBACK THURSDAY.',
 portSweep:['You lift the last frame off its hook. The others are a hundred years old, the backs gone brown.','This one\'s new. The wire\'s new. The canvas is new. The face is Dot\'s.'],
 portIdent:['The paint\'s wrong. Old portraits are built up, layer on layer. This one is one coat, like it was printed.','The face is Dot\'s, in a collar from 1952.'],
 portFail:'An old painting of a young woman. It doesn\'t tell you anything.',
 cPortrait:'The courthouse hall\'s founders\' portraits moved one frame along overnight, and the last one is Dot, in a 1950s collar, in a brand-new frame.',
 ruthie:{day:[['RUTHIE','Ruthie. Thirty-one years on that console.'],'Her beehive doesn\'t move when she turns her head.'],
  told:[['RUTHIE','I keep a pan of bars in the fridge for the night girl. She never eats them.']],
  hey:[['RUTHIE','Big Hat? Never heard of him.'],'She looks at you a while.',['RUTHIE','...Tell him hey back, I guess.']],
  noticed:[['RUTHIE','Auditors don\'t come down here, hon.']]},
 ruthOpt:'Ask about the night girl',
 ruthLog:[['RUTHIE','Camilla? Oh, she\'s been on nights since...'],'She stops.',['RUTHIE','Since last month, wasn\'t it?'],'She frowns at herself. She opens the call log for you, like it\'ll settle it.',
  'Last night\'s calls are in it in Camilla\'s neat pen. So are tonight\'s. So are tomorrow\'s. The times haven\'t happened yet.',['RUTHIE','...That\'s just how she does it. She\'s organized.']],
 ruthNo:[['RUTHIE','I don\'t gossip about my girls.']],
 logSweep:['The call log. Last night\'s calls in neat pen. Then tonight\'s. Then tomorrow\'s.','A woman: lake in the wrong place. A man: masked guest at the school. A kid: second sun. Each one logged before it happens.'],
 logFail:'A lot of calls about cattle on the road. Nothing jumps out.',
 logSaved:'Near the back, a call from out of state, months old, the line gone dead after one sentence: "{who} calling, I don\'t know why I called." {who} got out of {c}. They called this number once in their sleep.',
 logLost:'Near the back, one line, months old: a name you know from {c}. Then "line dead." Nothing else.',
 logTall:'The last call in the log: a man reading names off a list, slowly, one after another, until the tape ran out.',
 trunkSpot:'CONDUIT',
 trunkOpts:{fix:'Trace the conduit',sample:'Test the line',crack:'Pull the county\'s phone plan'},
 trunkFind:['Every phone line in Sage County comes in through that one grey conduit and goes through the steel door.','The county\'s plans say there\'s nothing behind that door but a broom closet.'],
 trunkFail:'Conduit. Wire. It goes where it goes.',
 cTrunk:'Every phone line in Sage County runs through one trunk behind dispatch\'s steel door, into a room the county\'s plans don\'t show.',
 cutOpts:{fix:'Cut the trunk line',sample:'Short the trunk line'},
 cutQ:'Cut every phone in Sage County, the 911 line too? Somebody will see it go.',
 cutDo:['You open the conduit\'s box and find the trunk, thick as your wrist, and cut it.','Every light on the console goes out at once. Behind the steel door, something stops talking mid-sentence.'],
 cutFail:'Sparks, and a shock up your arm. The trunk\'s still live.',
 gymSweep:['In the corners under the bleachers, where the push broom didn\'t reach: footprints in the dust. Hundreds of them.','Pairs of them. Turning. A waltz, round and round, all over the floor, swept clean everywhere but here.'],
 gymExam:['Scuffs on the varnish, the same arcs over and over, a whole floor of them. Dancing. A lot of people, every night, the same steps.','And under the bleachers, a pallid mask, cracked, made of something like plaster that\'s warm to the touch.'],
 gymFail:'A clean floor. Too clean. You\'re missing something.',
 cGym:'Hundreds of footprints in a waltz under the gym\'s bleachers, swept clean everywhere else. The town dances here at night and doesn\'t remember.',
 earl:{day:[['EARL','Earl. I do the floors.'],'His key ring clanks like a tambourine.',['EARL','Funny thing. Every mornin\' this month the gym\'s swept. I didn\'t sweep it.']]},
 wes:{day:[['WES','Coffee\'s free if you don\'t complain about it.'],['WES','Camilla? Sure. Known her since she was this high. Since she was...'],'He looks at the pie case a while.',['WES','Known her forever.']]},
 tammy:{day:[['TAMMY','Sit anywhere. Not that booth, it\'s Lyle\'s.'],['TAMMY','I keep dreaming I\'m at a dance. I\'m so tired. Want pie?']],
  night:[['TAMMY','We\'re closing early. Everybody closes early this month.']]},
 lyle:{day:[['LYLE','Lyle. Co-op.'],'He doesn\'t take the earmuffs off to talk.',['LYLE','Grain\'s fine. Wind\'s fine. People are fine.']]},
 brynn:{day:[['BRYNN','I\'m Brynn. I\'m eleven.'],['BRYNN','I called 911 once. On purpose. It was a real emergency.']]},
 shirley:{day:[['SHIRLEY','Shirley. I run the court. This is Deputy.'],'The ferret on her shoulder looks at {first} like {first.they} owe it money.',['SHIRLEY','Camilla\'s in number three. Pays on the first. Moved in...'],'She counts on her fingers, and stops.',['SHIRLEY','Well. Always, I guess.']]},
 // ---- the deduction (the café's pay phone, Big Hat) ----
 bigHat0:[['BIG HAT','It\'s me. Don\'t say my name on a party line. Tell me what you got.']],
 hunch:'Nobody\'s lying to you in this town. They believe every word. Somebody gave them the words.',
 bigHatAsk:'Who\'s been reprintin\' this town, Agent?',
 bigHatOpts:['The clerk. She\'s covering for somebody.','Nobody. The town\'s reading from a script, and Dot\'s in it.','Whoever\'s on the other end of the phone.'],
 bigHatRight:[['BIG HAT','...A script.'],['BIG HAT','Then we give her her own lines back. And whoever\'s handin\' out the parts, you make it shut up.']],
 bigHatHalf:[['BIG HAT','Somebody\'s on the line. Sure. Who, and how come Dot\'s answerin\'? That\'s the part I need.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatWrong:[['BIG HAT','The clerk.'],['BIG HAT','Lady with ink on her hands. Okay. You go lean on her.'],'By the time you\'re back at the courthouse, Marla has hung a CLOSED sign in her window.'],
 // ---- the boss ----
 bossQ:'The thing in the chair at the switchboard stops plugging in calls. It turns its head. There\'s a yellow rag where its face should be.',
 bossOpts:['Go on','Not yet'],
 boss1:['It stands up. It\'s phone cord, coiled and coiled into the shape of a man, a yellow rag hung on a hook where a face should be, a headset for a mouth.',['THE PROMPTER','Line.'],['THE PROMPTER','You\'re early. You don\'t know your parts yet. That\'s fine. I\'ll give them to you.']],
 bossDot:'Behind you, Dot is on the stairs, very quiet, holding her own name like a cup she might spill.',
 bossNoDot:'Somewhere out in dispatch, Camilla is still taking calls.',
 bossCut:'Its headset hisses. Nothing comes down the line. Somebody cut it off from the town.',
 bossIntro:'The Prompter feeds you your line!',
 bossThin:'It\'s missing lines. Somewhere, scenes it should know were never played.',
 bossStrong:'It\'s word-perfect. Somewhere else, scenes were played all the way to the end.',
 bossIdent:'You already know: it can\'t talk over a line it didn\'t write.',
 line:'"Your line," it says, in your own voice.',
 lineFail:'{t} hears {t.themself} say something {t.they} never meant to, and stands there finishing it.',
 lineOk:'{t} bites down on it and doesn\'t say a word.',
 phones:'Every phone in Antler Flats rings at once, and the sound comes out of its headset like a blade!',
 bossPhase:'The rag lifts off its hook. Under it is more cord, all the way down. The board behind it lights up end to end.',
 bossHeal:'Down the line, the whole town says its lines at once, and it drinks them. It mends {n}.',
 bossNoHeal:'It reaches down the line for the town, and the line is dead.',
 dotCalled:'The Prompter leans to its headset and whispers into it. Somewhere upstairs a phone rings, and a county car starts in the lot.',
 dotCalledH:'She took the callback',
 adlib:'{n} puts on the headset and says something nobody wrote. Anything. The weather. Lemon bars.',
 adlibFree:'{n} reads Dot\'s own handwriting off a page nobody filed, out loud, word for word, and none of it is a line.',
 adlibOk:'It stops dead, waiting for a cue that doesn\'t come.',
 adlibFail:'It finishes {n.their} sentence for {n.them}.',
 adlibDone:'You\'ve thrown it off once this fight. It\'s listening for it now.',
 adlibNone:'Nothing here is waiting for a cue.',
 // ---- ending ----
 end1:['The Prompter comes apart into phone cord, yards and yards of it, and lies still on the concrete.','One by one, the jacks on the switchboard go dark. The room is very quiet. Then, a long way off, a dog starts barking.'],
 reveal1:['Taped inside the switchboard\'s panel, where the cords hung: a call sheet. CALLBACKS, across the top, in yellow pencil.','Roles down one side. Names down the other.'],
 revealCase:{'still-life':'CAMILLA (U/S) · MIREILLE THIBODEAU','sunrise-service':'THE DOORKEEPER · NOAH JUDD','golden-years':'CASSILDA · LORRAINE TIBBS'},
 revealOther:'A part, and a name out of {c}. You\'d know it if you saw them again.',
 revealCircled:'That one\'s circled, twice.',
 revealDot:'CAMILLA · DOROTHY FERRELL.',
 revealNone:'The roles are blank. Nobody\'s been cast yet. Not yet.',
 revealAud:['At the very bottom, under a line: AUDIENCE.','And under it, in the same yellow pencil, your field names. {names}.'],
 revealAcc:'One of you isn\'t under AUDIENCE. {n}\'s field name is up with the cast, a part written beside it in yellow pencil.',
 sheetH:'The call sheet',
 dawn:'Morning in Antler Flats. The wind\'s dropped. Main Street smells like the co-op\'s grain dryer and the café\'s bacon.',
 dawnHome:['Dot sits in the back of the rental car with a blanket around her and Ruthie\'s pan of bars in her lap.',['DOT','I\'m going to need a new badge photo. I look terrible in that one.']],
 dawnForgot:['Camilla sits on the basement stairs in her coat. When you say her name, both of them, she looks at you politely.',['DOT','I\'m sorry. Do I know you?'],
  'She doesn\'t remember the last year. Any of it. By noon her sister has called from Delaware, crying, and is driving out.'],
 dawnCast:['The county car turns up two days later, forty miles west on the county road, nose in a ditch, engine off, the keys in it.','Nobody\'s in it. On the passenger seat, a headset.'],
 dawnTown:{clean:'At the café, Tammy pours coffee and asks you who Camilla Ross is. Nobody in town can say.',costly:'At the café, Wes asks Tammy whatever happened to the night girl. Tammy says, what night girl.',
  worst:'At the café, they\'re all talking about Camilla. Sweet girl. Lived here her whole life. Moved away for a part in a play.'},
 // ---- overstepping ----
 noticed:['Ruthie stops saying hey when you come down the stairs.','Word\'s around Main Street: the auditors are asking about Camilla.'],
 chief:['Sheriff Brodie leans on your rental car with his arms folded.',['SHERIFF BRODIE','Folks say you\'re askin\' about Camilla. Folks don\'t like it.'],['SHERIFF BRODIE','I don\'t like folks not likin\' it. Have a nice audit.'],'Marla stops answering her window.'],
 call:['The pay phone on the café wall rings as you walk by.',['BIG HAT','I\'m gettin\' calls from Cheyenne. People in Cheyenne don\'t call me. Tighten it up.']],
 feds:['A black car with Virginia plates pulls up on Main Street. Three men in dark suits get out into the wind and don\'t hold their hats.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the courthouse.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down in the thaw mud. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the debrief (the rest area again) ----
 db:{
  clean:[['BIG HAT','Dot\'s home. She\'s at her desk. She brought lemon bars. She\'s been cryin\' in the supply closet since nine. I let her.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','Dot\'s at her sister\'s in Delaware. She don\'t know me. She don\'t know Records. She\'s safe.'],['BIG HAT','Safe ain\'t home. {x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','County found the car. Not her.'],['BIG HAT','She took the callback. Wherever that is, she\'s on stage.'],['BIG HAT','Sit.']],
  wrote:['BIG HAT','That paper on the switchboard. Your names on it.'],
  wrote2:['BIG HAT','They wrote us in.'],
  wrong:['BIG HAT','The clerk. You told me the clerk. Lady\'s been reprintin\' the county by hand for a month because somethin\' told her to. Send her a card.'],
  cut:['BIG HAT','Sage County didn\'t have a phone for six hours. Nobody died. Nobody even noticed till lunch. Think about that.'],
  burned:['BIG HAT','Whatever you burned in that stove, don\'t tell me. I can smell it on you.'],
  fought:['BIG HAT','Half that town woke up with bruises and no idea why. Don\'t do that again.'],
  marla:['BIG HAT','County clerk called. Says she\'s throwin\' out the reprints. All of \'em. Says thank you.'],
  audit:'A phone company audit',auditPass:[['BIG HAT','Phone company audit. Bad trunk line, old switch, county\'s gettin\' a new system. Nobody reads past "new system."']],
  wind:'A carbon-monoxide leak in the gym',windPass:[['BIG HAT','Bad furnace at the school. Folks sleepwalkin\'. Fire marshal\'s satisfied. Fire marshal\'s always satisfied.']],
  weak:'Wind damage',weakPass:[['BIG HAT','Wind damage. In Wyoming. Nobody blinked.']],
  easy:'County auditors, done and gone',easyPass:[['BIG HAT','Couple auditors from Cheyenne. Came, counted, left. Nobody looked twice.']],
  safe:'Already filed: the night girl quit',safePass:[['BIG HAT','Night dispatcher quit. Moved away. Happens every year somewhere.']]},
 filedSide:['BIG HAT','A page out of a play with her name on it. In her own handwritin\'. That goes in a box, and the box goes somewhere I don\'t know about.'],
 shake:['BIG HAT','Vending machine coffee. It\'s terrible. Drink it. Hold your hat.'],
 tiles:{}
};
const fill=(t,o)=>String(t).replace(/\{(n|m|v|t|x|c|who|names)\}/g,(x,k)=>o[k]??x);
async function play(seq,o={}){for(const l of [].concat(seq)){
 if(l&&l.g)await sayGarbled(l.g[0],fill(l.g[1],o));else if(Array.isArray(l))await say(l[0],fill(l[1],o));else await say('',fill(l,o))}}
const said=(l,o)=>play([l],o);
// lines about an agent: their name and pronoun tokens filled for that agent (spec 022)
const forM=(t,m)=>fillT(t,{n:m.name,'n@':m});
// A point of no return (studio-bible/play.md): the cursor starts on Not yet, so mashing A can't take it.
async function askNotYet(text,opts){await say('',text,{keep:true,instant:false});const r=await choose(opts,{cancel:true,inBox:true,sel:opts.length-1});hideTB();return r<0?opts.length-1:r}

// The case board card (spec 014, Card; spec 027, The card): LANTERN 04, the black folder. The board adds AGENCY CASE ·.
const caseCard={file:4,title:'CALLBACK',town:'ANTLER FLATS',place:'ANTLER FLATS, WY',
 hook:['A photo nobody pinned.','She\'s been gone since February.'],pin:'#7a1a18'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'scripted': saying lines somebody gave them; Dot's headset (an ad-lib) stuns them a round.
const EN={
 // the chorus (night 1, the gym; a human story fight, 2 skulls, 27 HP in all). Persuade or Empathy stops it first.
 mask1:{name:'Masked dancer',tier:'weak',hp:9,dex:10,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, sleepwalking a part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'takes hold of',die:'sits down on the floor and takes off the mask',face:[10,2,20]},
 mask2:{name:'Masked dancer',tier:'weak',hp:9,dex:11,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, sleepwalking a part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'spins and shoves',die:'stops dancing and stands there blinking',face:[10,2,20]},
 mask3:{name:'Masked dancer',tier:'weak',hp:9,dex:9,hit:45,dmg:'1d3',skulls:2,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Human, sleepwalking a part. An ad-lib throws them, and a badge wakes them for a second.',moves:[['hit',1]],verb:'grabs',die:'lets go, and asks what time it is',face:[10,2,20]},
 // the cords (night 2, the trailer court lane; an unnatural story fight, 2 skulls, 26 HP)
 knot:{name:'The knot',tier:'tough',hp:18,dex:10,hit:50,dmg:'1d4+1',skulls:2,tags:['unnatural','burns','scripted'],resist:['poison','bleed'],weak:'fire',
  weakLine:'Phone cord, knotted into something like a dog. Fire takes it fast. Nothing in it bleeds.',moves:[['hit',2],['bleed',1]],verb:'lashes',die:'comes apart into plain phone cord',face:[12,2,24],
  horror:{tier:'unsettling',kind:'unnatural'}},
 cord:{name:'Loose cord',tier:'weak',hp:8,dex:12,hit:45,dmg:'1d3',skulls:2,tags:['unnatural','burns'],resist:['poison','bleed'],weak:'fire',
  weakLine:'A length of live phone cord with a receiver on the end. Fire takes it fast.',moves:[['hit',1]],verb:'swings the receiver at',die:'goes limp in the mud',face:[10,0,20]},
 // the danger zone (night 2, Main Street): townsfolk walking home from the gym in their masks
 walker:{name:'Masked walker',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d3+1',skulls:1,tags:['human','living','scripted'],resist:[],weak:'human',
  weakLine:'Somebody from town, still in the part. An ad-lib throws them. They\'ll remember none of it.',moves:[['hit',1]],verb:'shoulders',die:'pulls off the mask and walks home',face:[10,2,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Prompter (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices and the season's marks. Weakness: an ad-lib (Dot's headset).
 prompter:{name:'The Prompter',tier:'boss',boss:true,hp:60,dex:13,hit:55,dmg:'1d4+2',allDmg:'1d2',skulls:3,tags:['unnatural','scripted'],resist:['stun2','poison','bleed'],weak:'adlib',
  weakLine:'Phone cord in the shape of a man. It can\'t talk over a line it didn\'t write: an ad-lib into a headset stops it a round. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['bleed',3],['hit',2],['line',2],['phones',1]],verb:'lashes',allText:TEXT.phones,die:'comes apart into phone cord',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind; once per case each (SAN loss table). Net budget 6–10 with the two motivation moments.
const HORRORS={
 dot:{id:'dot',tier:'unsettling',kind:'helplessness',all:true,label:TEXT.dotH},
 call:{id:'callmoment',tier:'unsettling',kind:'unnatural',label:TEXT.callH},
 masq:{id:'masq',tier:'disturbing',kind:'unnatural',all:true,label:TEXT.masqH},
 sb:{id:'switchboard',tier:'disturbing',kind:'unnatural',all:true,label:TEXT.sbH},
 dotCalled:{id:'dotcalled',tier:'severe',kind:'helplessness',all:true,label:TEXT.dotCalledH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH}
};
// Dot's headset: an ad-lib in battle. Persuade or Empathy, whichever is better; once a fight. On anything scripted it
// stops it a round. With a hidden side from an earlier case, the first one needs no roll (once a case).
const adlibUse=async m=>{
 if(Bt.used.adlib){await bsay(TEXT.adlibDone,1000);return true}
 const fs=aliveFoes().filter(e=>(e.tags||[]).includes('scripted'));if(!fs.length){await bsay(TEXT.adlibNone,900);return true}
 const t=fs.length>1?await uiTarget(m,{foes:true}):fs[0];if(!t)return false;if(!(t.tags||[]).includes('scripted')){await bsay(TEXT.adlibNone,900);return true}
 Bt.used.adlib=1;
 if(Bt.boss&&hiddenSides()>0&&!G.flags.freeAdlib){G.flags.freeAdlib=1;await bsay(forM(TEXT.adlibFree,m),1400);await bsay(TEXT.adlibOk,900);await foeStatus(t,'stun');return true}
 const sk=chanceOf(m,'Persuade')>=chanceOf(m,'Empathy')?'Persuade':'Empathy',o=SR.pct(chanceOf(m,sk));
 await bsay(forM(TEXT.adlib,m),1200);bres(sk.toUpperCase(),o);
 if(!o.ok){tried(m,sk);await bsay(forM(TEXT.adlibFail,m),1000);return true}
 await bsay(TEXT.adlibOk,900);await foeStatus(t,'stun');return true};
const CASE_ITEMS={
 headset:{name:'Dispatch headset',type:'Tool',kind:'ordinary',pin:1,desc:'A Sage County dispatcher\'s headset on a coiled cord. Battle: an ad-lib, Persuade or Empathy: anything saying a scripted line stops a round. Once a fight.',battleUse:adlibUse},
 side:{name:'Camilla\'s page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page out of a play, a list of parts. CAMILLA is underlined in yellow pencil, twice. In the margin, in Dot\'s handwriting: FILED 2/9.'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a plains county seat in March
const LOOT=['coffee','energy','bandage','painkillers','roadflare'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['reprint','portrait','calllog','name','gym','trunk'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;

// ================= WHAT THE SEASON LEFT (spec 025; spec 027: every closed regular case) =================
// Each closed Season 2 regular case's ending moves the boss (clean −4, worst +4; −8 to +4 in all); each hidden side
// helps reach Dot (+10, up to +20) and gives one free ad-lib in the boss fight; a People mark saved starts the call log
// found, one lost leaves a line in it. Season 1's finale changes a line or two. Missing marks count as nothing happened.
const S2_REG=['still-life','sunrise-service','golden-years','high-water','phase-four','ghost-light'];
const PEOPLE=['still-life','high-water'];
const ENDS=['clean','costly','worst'];
const endOf=id=>{for(const e of ENDS)if(hasMark(`s2-${id}.end-${e}`))return e;return null};
const endStep=()=>{let d=0;S2_REG.forEach(id=>{const e=endOf(id);if(e==='clean')d-=4;else if(e==='worst')d+=4});return Math.max(-8,Math.min(4,d))};
const hiddenSides=()=>S2_REG.filter(id=>hasMark(`s2-${id}.side-hidden`)).length;
const savedFrom=()=>PEOPLE.map(id=>`s2-${id}.saved`).find(k=>hasMark(k))||null;
const lostFrom=()=>PEOPLE.map(id=>`s2-${id}.lost`).find(k=>hasMark(k))||null;
const S1=()=>(loadSeason().past||[]).find(x=>x&&x.season===1)||null;
const s1End=()=>{const p=S1();return p&&p.finale||'clean'};
// the closed Season 2 regular cases, in the order they closed
const closedRegular=()=>{const s=loadSeason();return S2_REG.filter(id=>s.cases[id]&&s.cases[id].state==='closed').sort((a,b)=>(s.cases[a].at|0)-(s.cases[b].at|0))};
const accounts=()=>live().filter(m=>m.a.account);

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1, 2 day 2, 3 night 2. Each turn waits for Go on / Not yet naming what closes.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// overstepping: which step the case is on (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013): +10 reaching Dot, Ruthie with no roll, +10 cutting the trunk
const dotMod=()=>(intelOn('dot')?10:0)+(has('personnel')?10:0)+Math.min(20,hiddenSides()*10)+(G.flags.deduce==='right'?10:0);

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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>play(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.talkAs]||TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const rebuild=()=>{G.M=MAPS[G.map]()};

// ---- MAIN STREET (48 x 32) ----
// Rows 0-2 the plains and a snowy ridge; the north side (rows 3-9): the courthouse, the café, the Antler, the co-op's
// elevator; the sidewalk (10), Main Street (11-13), the sidewalk (14). South: the high school and its lot (x 1-15), a
// walk down at x 16-17, the trailer court's drive (x 18-19) and lane (rows 20-21) with four trailers on its north side;
// the field south of the lane; the fence (29) and the plains (30-31). West: the county road to the reservoir.
// Night 2 is the danger zone: two masked walkers wait by the pay phone and on the courthouse steps.
const BEAT={phone:[[19,11],[20,11],[21,11],[22,11],[23,11],[24,11],[25,11],[26,11]],steps:[[3,12],[4,12],[5,12],[6,12],[7,12],[8,12],[9,12],[10,12],[11,12]]};
function buildTown(){const N=isNight(),F=G.flags,M=blank('town','MAIN STREET',48,32,'m');M.alpha=.9;M.warm='#ffd8a0';
 block(M,0,0,48,3);put(M,'skyline',0,0,48,3,{walk:1});
 lay(M,0,10,48,1,',');lay(M,0,11,48,3,'a');lay(M,0,14,48,1,',');lay(M,0,15,18,1,'g');
 // the north side
 put(M,'courthouse',1,3,15,7);lookAll(M,row(1,9,15),TEXT.courthouse);door(M,8,9,'courthouse',10,10,'up');
 M.O['6,9']=look(TEXT.chalk);
 put(M,'cafe',17,3,8,7);lookAll(M,row(17,9,8),N&&ph()===3?TEXT.cafeShut:TEXT.cafe);
 if(ph()===3){open(M,20,9);bounceDir(M,['20,9'],TEXT.cafeShut,'down')}else door(M,20,9,'cafe',8,8,'up');
 M.O['23,9']=payphoneSpot();
 put(M,'bar',26,3,6,7);lookAll(M,row(26,9,6),TEXT.bar);open(M,28,9);bounceDir(M,['28,9'],N?TEXT.barNight:TEXT.barShut,'down');
 put(M,'coop',33,3,14,7);lookAll(M,row(33,9,14),TEXT.coop);open(M,37,9);bounceDir(M,['37,9'],TEXT.coopShut,'down');
 // street lights, old snow, the flagpole, bare cottonwoods
 for(const[x,y]of[[16,10],[32,10],[11,14],[26,14],[44,14]]){put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)}
 for(const[x,y,w]of[[3,14,2],[40,10,2],[30,14,2]]){put(M,'snowbank',x,y,w,1);lookAll(M,row(x,y,w),TEXT.snowbank)}
 // the high school, its lot and the flagpole
 put(M,'school',1,16,15,7);lookAll(M,row(1,22,15),N?TEXT.schoolNight:TEXT.school);
 if(ph()===0||ph()===2||N)door(M,8,22,'gym',10,10,'up');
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
 // the rental car on Main Street: it moves the day on
 put(M,'car',22,13,3,1,{tint:'#7a8a6a'});[22,23,24].forEach(x=>M.O[x+',13']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 // the county car Camilla drives, at night, in front of the courthouse (the case's Lantern Box)
 if(N&&F.dot!=='cast'){put(M,'car',4,13,3,1,{tint:'#e8e4dc'});hotAll(M,row(4,13,3),{id:'box',name:TEXT.boxSpot,look:TEXT.countyCar,opts:()=>G.fs.used['box:car']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:car']})}
 // west: the county road to the reservoir; east: the highway (not yet)
 M.warps['0,11']=M.warps['0,12']=M.warps['0,13']=()=>goTo('reservoir',38,12,'left');
 bounceDir(M,['47,11','47,12','47,13'],TEXT.highway,'left');
 const NP=[];
 if(ph()===0)NP.push({id:'brodie',x:10,y:10,dir:'down'},{id:'shirley',x:31,y:21,dir:'left'},{id:'f1',x:30,y:10,dir:'down',talkAs:'hand'},{id:'f3',x:12,y:24,dir:'right',talkAs:'student'});
 else if(ph()===1){NP.push({id:'brodie',x:12,y:12,dir:'left'});if(!F.cameo)NP.push({id:'tatters',x:46,y:21,dir:'left'})}
 else if(ph()===2)NP.push({id:'lyle',x:38,y:10,dir:'down'},{id:'shirley',x:24,y:21,dir:'down'},{id:'f1',x:4,y:12,dir:'right',talkAs:'hand'});
 M.npcs=folkOf(NP);
 // night 2: the cords on the trailer court lane, and the danger zone
 if(ph()===3){
  M.onStep=async()=>{if(!F.cords&&G.y>=20&&G.y<=21&&G.x>=26&&G.x<=40){held=[];await cordsFight()}};
  M.roamers=[
   {id:'walkPhone',types:['walker'],sprite:'walker',name:'Masked walker',skulls:1,tags:['human','scripted'],path:BEAT.phone,look:'Someone in a pallid mask and a barn coat walks up and down in front of the café\'s pay phone, slow, like waiting for it to ring.',guard:null,after:mainCheck},
   {id:'walkSteps',types:['walker'],sprite:'walker',name:'Masked walker',skulls:1,tags:['human','scripted'],path:BEAT.steps,look:'Someone in a pallid mask paces the street in front of the courthouse steps and the county car, back and forth, like a sentry in a play.',guard:openBox,after:mainCheck}];
  M.danger=true}
 M.arrive=townArrive;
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
 else if(ph()===1)NP.push({id:'tammy',x:10,y:5,dir:'down',talkAs:'tammyN'});
 else NP.push({id:'wes',x:10,y:3,dir:'down'},{id:'brynn',x:13,y:5,dir:'left'},{id:'lyle',x:3,y:5,dir:'up'});
 M.npcs=folkOf(NP);return M}

// ---- THE COURTHOUSE HALL (20 x 12) ----
// The four portraits on the back wall are the changed room (spec 026, tool 1): state 'a' on day 1 and night 1, 'b' from
// day 2 (they change overnight, while the team sleeps at the motel). The stairs down to dispatch at (16-17, 2); the
// front door (10, 11).
function buildCourthouse(){const F=G.flags,M=room('courthouse','THE COURTHOUSE',20,12,'e',{alpha:.76,warm:'#ffe4b8'}),B=mapState('courthouse')==='b';
 put(M,'bulletin',1,0,2,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.bulletin);
 put(M,'portraits',4,0,11,3,{walk:1,changed:B});lookAll(M,row(4,2,10),B?TEXT.portraitsB:TEXT.portraitsA);M.O['14,2']=portraitSpot(B);
 put(M,'stairsdown',16,0,2,3,{walk:1});door(M,16,2,'dispatch',8,8,'up');door(M,17,2,'dispatch',8,8,'up');M.O['15,2']=M.O['18,2']=look(TEXT.stairsDown);
 put(M,'clerkcounter',2,6,6,1);hotAll(M,row(2,6,6),counterSpot());put(M,'copier',1,4);M.O['1,4']=look(TEXT.copier);
 put(M,'hallbench',12,7,4,1);lookAll(M,row(12,7,4),TEXT.bench);put(M,'flagstand',18,4);M.O['18,4']=look(TEXT.hallFlag);
 door(M,10,11,'town',8,10,'down');
 M.npcs=folkOf(isNight()||F.marlaShut?[]:[{id:'marla',x:8,y:5,dir:'down'}]);
 M.arrive=courtArrive;
 return M}

// ---- DISPATCH (16 x 10), the courthouse basement ----
function buildDispatch(){const N=isNight(),F=G.flags,M=room('dispatch','DISPATCH',16,10,'c',{alpha:N?.62:.8,warm:'#e8f0ff'});
 put(M,'countymap',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.countyMap);put(M,'wallclock',5,0,1,3,{walk:1});M.O['5,2']=look(TEXT.clock);
 put(M,'console',4,3,8,1);hotAll(M,row(4,3,8),consoleSpot());
 put(M,'logtable',1,5,2,1);hotAll(M,['1,5','2,5'],logSpot());put(M,'coffeepot',14,4);M.O['14,4']=look(TEXT.coffee);
 put(M,'steeldoor',13,0,1,3,{walk:1,ajar:ph()===3&&gateClues()>=3});hotAll(M,['12,2','14,2'],conduitSpot());open(M,13,2);
 M.warps['13,2']=steelDoor;
 door(M,8,9,'courthouse',16,3,'down');
 const NP=[];
 if(!N)NP.push({id:'ruthie',x:7,y:4,dir:'up'});
 else if(F.dot!=='cast'&&F.dot!=='home')NP.push({id:'dot',x:7,y:4,dir:'up'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE SWITCHBOARD ROOM (14 x 10), night 2 only, behind dispatch's steel door ----
// The Prompter sits at the board (7, 4). Two rows in front of it (row 6, x 5-9) and talking to it ask Go on / Not yet.
// The way back (the steel door, 7, 9) is reached without crossing that row.
function buildSwitchboard(){const F=G.flags,M=room('switchboard','THE SWITCHBOARD ROOM',14,10,'q',{alpha:.5,warm:'#fff0c0',light:'night',creep:'late'});
 put(M,'switchboard',1,0,10,3,{walk:1});lookAll(M,row(1,2,10).filter(k=>k!=='6,2'),TEXT.board);M.O['6,2']=look(TEXT.sheet);
 put(M,'raghook',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.rag);
 put(M,'cords',2,5,2,2,{v:0});put(M,'cords',10,4,2,2,{v:1});put(M,'cords',5,7,2,1,{v:2});
 lookAll(M,['2,5','3,5','2,6','3,6','10,4','11,4','10,5','11,5','5,7','6,7'],TEXT.cords);
 door(M,7,9,'dispatch',13,3,'down');
 if(!F.boss){M.npcs=[folk({id:'prompter',x:7,y:4,dir:'down'},bossAsk)];
  M.art=Object.assign(Object.create(window.L04A),{folk:(id,dir,bl,MM)=>id==='prompter'&&window.L04B?L04B.mapSprite(bl):L04A.folk(id,dir,bl,MM)});
  M.onStep=async()=>{if(!F.boss&&G.y===6&&G.x>=5&&G.x<=9){held=[];await bossAsk()}}}
 M.arrive=sbArrive;
 return M}

// ---- THE GYM (20 x 12) ----
function buildGym(){const N=isNight(),M=room('gym','THE GYM',20,12,'w',{alpha:N?.6:.8,warm:'#f0f0d8'});
 put(M,'bleachers',1,0,11,3,{walk:1});lookAll(M,row(1,2,11),TEXT.bleachers);put(M,'scoreboard',12,0,3,3,{walk:1});lookAll(M,row(12,2,3),TEXT.scoreboard);
 put(M,'stage',15,0,4,5);lookAll(M,row(15,5,4).concat(['14,3','14,4']),TEXT.stage);
 put(M,'hoop',1,5,1,1);M.O['1,5']=look(TEXT.hoop);put(M,'courtlines',1,3,14,8,{walk:1});
 if(!N)hotAll(M,['3,3','4,3','5,3','6,3','7,3','8,3','9,3','10,3'],gymSpot());
 door(M,10,11,'town',8,23,'down');
 const NP=[];
 if(!N)NP.push({id:'earl',x:4,y:8,dir:'right'},{id:'f3',x:12,y:7,dir:'left',talkAs:'student'});
 else NP.push({id:'d1',x:5,y:5,dir:'down',talkAs:'dancer',mask:1},{id:'d2',x:8,y:6,dir:'left',talkAs:'dancer',mask:1},{id:'d3',x:11,y:5,dir:'down',talkAs:'dancer',mask:1},{id:'d4',x:7,y:8,dir:'up',talkAs:'dancer',mask:1},{id:'d5',x:12,y:8,dir:'left',talkAs:'dancer',mask:1});
 M.npcs=folkOf(NP);M.arrive=gymArrive;return M}

// ---- CAMILLA'S TRAILER (14 x 8) ----
function buildTrailer(){const F=G.flags,M=room('trailer','CAMILLA\'S TRAILER',14,8,'n',{alpha:.7,warm:'#ffe0b0'});
 put(M,'twin',1,0,2,3,{walk:1});lookAll(M,['1,2','2,2'],TEXT.tWindow);
 put(M,'kstove',3,3);M.O['3,3']=stoveSpot();put(M,'ksink',4,3);M.O['4,3']=look(TEXT.tSink);put(M,'tfridge',5,3);M.O['5,3']=look(TEXT.tFridge);
 put(M,'scantable',3,5,2,1);hotAll(M,['3,5','4,5'],scannerSpot());put(M,'couch',7,3,3,1);lookAll(M,row(7,3,3),TEXT.tCouch);
 put(M,'tbed',10,3,3,2);lookAll(M,['10,3','11,3','12,3','10,4','11,4','12,4'],TEXT.tBed);
 door(M,7,7,'town',35,20,'down');
 M.npcs=folkOf(!isNight()&&F.dot!=='cast'?[{id:'dot',x:6,y:5,dir:'down'}]:[]);
 return M}

// ---- THE RESERVOIR ROAD (40 x 24) ----
// Rows 0-2 the sky and a far ridge; sagebrush flats (3-10) with a fence and a mile marker; the county road (11-13) east
// back to town; the embankment (14) with the boat ramp at x 18-19; the dry reservoir (15-21); the far bank (22-23).
function buildReservoir(){const M=blank('reservoir','THE RESERVOIR ROAD',40,24,'h');M.alpha=.96;M.warm='#ffd8a0';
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
 M.arrive=resArrive;
 return M}

const MAPS={town:buildTown,cafe:buildCafe,courthouse:buildCourthouse,dispatch:buildDispatch,switchboard:buildSwitchboard,
 gym:buildGym,trailer:buildTrailer,reservoir:buildReservoir};

// ================= SHIFTS (spec 026) =================
// Changed room: the courthouse's portraits ('a', 'b'): 'b' from day 2 on, set at the turn of the day while the team
// is at the motel, never on screen. Garble: Camilla's own name, and the lead card at low SAN (garble:true). Out of
// order: the night desk's three 911 calls (earlyScene on night 1), each settled at its real moment: the masked guest in
// the gym after the bars close on night 1, the lake at the reservoir and the second sun at the café on day 2. No wrong
// doors or loops: every map links back to Main Street by an ordinary door. Hub: Main Street, where the car is.
const SHIFTS={states:{courthouse:['a','b']},hub:'town',goals:['town','switchboard'],garble:true,exits:{},
 links:[['town','cafe'],['town','courthouse'],['courthouse','dispatch'],['dispatch','switchboard'],['town','gym'],['town','trailer'],['town','reservoir']]};
const setRooms=()=>StudioShift.set(shiftS(),'courthouse',ph()>=2?'b':'a');
// a call's real moment: settles its Log line; if the call came in first, the team was there for it (the call log clue)
async function settle(id,lines){const early=StudioShift.isEarly(shiftS(),id);if(!early&&G.flags['saw:'+id])return false;G.flags['saw:'+id]=1;
 await play(lines);await horror(HORRORS.call);
 if(early){settleScene(id,TEXT.phase[ph()]);if(!has('calllog'))clue('calllog',TEXT.cCallLog)}
 checkpoint();return true}
async function resArrive(){if(ph()===2)await settle('lakecall',TEXT.lakeSettle)}
async function courtArrive(){if(mapState('courthouse')==='b')await noticeShift('portraits','disturbing')}

// ================= THE CAR AND THE DAY =================
function carOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'town',23,12,'up')});
 if(p===1)o.push({label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'town',23,12,'up',1)});
 if(p===2)o.push({label:TEXT.carOpt.wait2,run:waitNight2});
 if(p===0||p===2)o.push({label:TEXT.carOpt.rest,run:restCar});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setRooms();await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce){await said(TEXT.payRing);await bigHatCall()}
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'town',23,12,'up')}
async function restCar(){await fade(1);await play(TEXT.rest);await rest(.3);checkpoint();await fade(0)}

// ================= MAIN STREET =================
async function townArrive(){const F=G.flags,p=ph();
 // the cameo (night 1): the lead's first sighting ever rolls 0/1. After Season 1 ended worst, the tall man.
 if(p===1&&!F.cameoSeen){F.cameoSeen=1;const L=lead(),tall=s1End()==='worst';await play(tall?TEXT.cameoTall:TEXT.cameo);
  const k=tall?'sawTall':'sawTatters';if(!L.a[k]){L.a[k]=1;await horror(tall?Object.assign({},HORRORS.cameo,{id:'cameo:tall'}):HORRORS.cameo,{who:[L]})}checkpoint()}
 if(p===3&&!F.n2){F.n2=1;await cut('n2',()=>play(TEXT.n2arrive));checkpoint()}}
// anything on Main Street at midnight is unseen: a Loud fight still rolls Luck, with no penalty
async function mainCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
async function openBox(){await lanternBox('car',['firstaid','roadflare','bandage'],TEXT.boxLine);rebuild()}
// the café's pay phone: on day 2, with enough to go on, it rings (the deduction)
function payphoneSpot(){const F=G.flags;return{name:'PAY PHONE',look:()=>said(ph()===2&&!F.deduce&&gateClues()>=3?TEXT.payRing:TEXT.payphone),
 opts:()=>ph()===2&&!F.deduce&&gateClues()>=3?[{label:'Answer it',run:bigHatCall}]:[]}}
// the cords on the lane (night 2, the second story fight)
async function cordsFight(){const F=G.flags;if(F.cords)return;
 await cut('cords',()=>play(TEXT.cordsQ));
 const r=await battle(['knot','cord'],{story:true,intro:TEXT.cordsIntro});if(r==='lose')return gameOver();
 F.cords=1;await play(TEXT.cordsWin);checkpoint()}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the café's pay phone on day 2. Right needs `reprint` and one of `calllog` or `name`; the half answer needs
// `calllog`. A wrong answer shuts Marla's window (and her clues), never progress.
async function bigHatCall(){const F=G.flags;if(F.deduce)return;
 await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>has('reprint')&&(has('calllog')||has('name'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('calllog')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';F.marlaShut=1;await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE COURTHOUSE =================
// the clerk's counter: the reprints (day), and the bulletin the reprints missed (day 2)
function counterSpot(){const F=G.flags;return{name:'CLERK\'S COUNTER',look:()=>said(F.marlaShut?TEXT.clerkShut:TEXT.clerkCounter),opts:()=>{
 if(isNight()||F.marlaShut)return[];const o=[];
 if(!has('reprint'))o.push({use:'paper',label:'Pull her records',ok:()=>findReprint(TEXT.counterPaper),fail:()=>said(TEXT.counterFail)},
  {use:'sweep',label:'Go through the stacks',ok:()=>findReprint(TEXT.counterSweep),fail:()=>said(TEXT.counterFail)});
 if(ph()===2&&!has('personnel'))o.push({use:'paper',label:TEXT.persOpt,ok:async()=>{await play(TEXT.persDo);clue('personnel',TEXT.cPers);checkpoint()},fail:()=>said(TEXT.counterFail)});
 return o}}}
async function findReprint(lines){await play(lines);clue('reprint',TEXT.cReprint);checkpoint()}
// the last portrait: in its changed state, its frame is new and the face is Dot's
function portraitSpot(B){return{name:'PORTRAIT',look:()=>said(B?TEXT.portraitsB:TEXT.portraitsA),opts:()=>!B||has('portrait')?[]:[
 {use:'sweep',label:'Look behind the last frame',ok:()=>findPortrait(TEXT.portSweep),fail:()=>said(TEXT.portFail)},
 {use:'identify',label:'Read the painting',ok:()=>findPortrait(TEXT.portIdent),fail:()=>said(TEXT.portFail)}]}}
async function findPortrait(lines){await play(lines);clue('portrait',TEXT.cPortrait);checkpoint()}
// Marla: the Find the truth moment (the yellowed originals in her basement)
async function talkMarla(){const F=G.flags,T=TEXT.marla;if(!F.marla)await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(F.marlaShut)return play(T.shut);
 if(F.marla)return play(T.told);
 await play(T.day);
 const got=async()=>{F.marla=1;await play(TEXT.marlaTruth);for(const c of holdersOf('Find the truth'))await motivate(c);if(!has('reprint'))clue('reprint',TEXT.cReprint);checkpoint()};
 await hotspot({name:'MARLA',opts:[{use:'talk',label:TEXT.marlaOpt,mod:()=>noticed()?-20:0,ok:got,fail:()=>play(TEXT.marlaNo)},{use:'paper',label:TEXT.marlaOpt,ok:got,fail:()=>play(TEXT.marlaNo)}]},'marla')}

// ================= DISPATCH =================
function consoleSpot(){const F=G.flags;return{name:'CONSOLE',look:()=>said(!isNight()&&!F.headset?TEXT.consoleDay:TEXT.console),
 opts:()=>F.headset||F.dot==='home'?[]:[{label:TEXT.headOpt,run:async()=>{F.headset=1;await play(isNight()?[TEXT.headNight]:TEXT.headDo);await pickup('headset');checkpoint()}}]}}
// the call log: Search reads it; a person saved in an earlier case once called this line (the clue starts found)
function logSpot(){return{name:'CALL LOG',look:()=>said(TEXT.logbook),opts:()=>has('calllog')?[]:[
 {use:'sweep',label:'Read the log',ok:()=>findLog(TEXT.logSweep),fail:()=>said(TEXT.logFail)},
 {use:'records',label:'Check the times',ok:()=>findLog(TEXT.logSweep),fail:()=>said(TEXT.logFail)}]}}
async function findLog(lines){await play(lines);await logExtras();clue('calllog',TEXT.cCallLog);checkpoint()}
// what the season left in the call log: a person lost in an earlier case, and Season 1's worst ending
async function logExtras(){const F=G.flags;if(F.logX)return;F.logX=1;
 const ls=lostFrom();if(ls)await said(TEXT.logLost,{c:markCaseName(markFrom(ls))});
 if(s1End()==='worst')await said(TEXT.logTall)}
// the conduit by the steel door: find the trunk (any time), cut it (night 2)
function conduitSpot(){const F=G.flags;return{name:TEXT.trunkSpot,look:()=>said(TEXT.steel),opts:()=>{
 if(!has('trunk'))return[{use:'fix',label:TEXT.trunkOpts.fix,ok:findTrunk,fail:()=>said(TEXT.trunkFail)},{use:'sample',label:TEXT.trunkOpts.sample,ok:findTrunk,fail:()=>said(TEXT.trunkFail)},
  {use:'crack',label:TEXT.trunkOpts.crack,ok:findTrunk,fail:()=>said(TEXT.trunkFail)}];
 if(ph()!==3||F.trunk)return[];
 const m=()=>intelOn('phones')?10:0;
 return[{use:'fix',label:TEXT.cutOpts.fix,mod:m,ok:cutTrunk,fail:()=>said(TEXT.cutFail)},{use:'sample',label:TEXT.cutOpts.sample,mod:m,ok:cutTrunk,fail:()=>said(TEXT.cutFail)}]}}}
async function findTrunk(){await play(TEXT.trunkFind);clue('trunk',TEXT.cTrunk);checkpoint()}
async function cutTrunk(){const F=G.flags;if(F.trunk)return;F.trunk=1;await play(TEXT.cutDo);checkpoint();await overstepHere('seen')}
// the steel door: night 2, with enough to go on (the case gates the last night on it, so it always opens then)
async function steelDoor(){
 if(ph()!==3){await said(TEXT.steelShut);G.dir='down';await stepBack();return}
 if(gateClues()<3){await said(TEXT.steelClues);G.dir='down';await stepBack();return}
 const r=await askNotYet(TEXT.steelQ+' '+TEXT.steelClose,TEXT.turnOpts);if(r!==0){G.dir='down';await stepBack();return}
 await goTo('switchboard',7,8,'up')}
// Ruthie: the night girl, and the call log (no roll with the town intel)
async function talkRuthie(){const F=G.flags,T=TEXT.ruthie;
 if(noticed()&&!intelOn('town'))return play(T.noticed);
 if(F.ruthie)return play(T.told);
 await play(T.day);if(intelOn('town')&&!F.ruthHey){F.ruthHey=1;await play(T.hey)}
 const got=async()=>{F.ruthie=1;await play(TEXT.ruthLog);await logExtras();clue('calllog',TEXT.cCallLog);checkpoint()};
 if(has('calllog'))return;
 if(intelOn('town'))return hotspot({name:'RUTHIE',opts:[{label:TEXT.ruthOpt,run:got}]},'ruth');
 await hotspot({name:'RUTHIE',opts:[{use:'talk',label:TEXT.ruthOpt,ok:got,fail:()=>play(TEXT.ruthNo)},{use:'read',label:TEXT.ruthOpt,ok:got,fail:()=>play(TEXT.ruthNo)}]},'ruth')}

// ================= DOT =================
// First meeting (a helplessness horror for all); her name (the `name` clue); the night desk's calls, out of order
// (night 1); bringing her home (night 2, the Duty moment). Two failed tries on night 2 and she takes the callback.
async function talkDot(){const F=G.flags,p=ph();
 if(!F.met){F.met=1;await play(TEXT.dotMeet);await horror(HORRORS.dot);checkpoint()}
 else if(p===1&&!F.calls)await play(TEXT.dotN1);
 else if(p===3)await play(TEXT.dotN2);
 else await play(p===1?TEXT.dotN1:TEXT.dotDay);
 if(p===1&&!F.calls)return nightCalls();
 if(p===3)return freeDot();
 if(has('name'))return;
 await hotspot({name:'CAMILLA',opts:[{use:'read',label:TEXT.dotOpts.name,mod:()=>intelOn('dot')?10:0,ok:()=>dotClue(TEXT.dotName),fail:()=>said(TEXT.dotNo)},
  {use:'talk',label:TEXT.dotOpts.ask,mod:-10,ok:()=>dotClue(TEXT.dotAsk),fail:()=>said(TEXT.dotNo)}]},'dot')}
async function dotClue(lines){await play(lines);clue('name',TEXT.cName);checkpoint()}
// out of order (spec 026, tool 4): three calls at the night desk, each before the thing it describes
async function nightCalls(){const F=G.flags;F.calls=1;
 await play(TEXT.callsIn);
 await earlyScene('lakecall',()=>play(TEXT.lakeCall));
 await earlyScene('maskcall',()=>play(TEXT.maskCall));
 await earlyScene('suncall',()=>play(TEXT.sunCall));
 checkpoint()}
async function freeDot(){const F=G.flags;if(F.dot)return;
 const O=TEXT.freeOpts,tries=F.dotTries|0;
 if(tries>=1){const r=await askNotYet(TEXT.freeQ,TEXT.turnOpts);if(r!==0)return}
 const o=[{use:'read',label:O.read,mod:dotMod,ok:dotHome,fail:dotFail},{use:'talk',label:O.talk,mod:()=>dotMod()-10,ok:dotHome,fail:dotFail}];
 if(has('personnel'))o.push({use:'calm',label:O.photo,mod:dotMod,ok:dotHome,fail:dotFail});
 await hotspot({name:'CAMILLA',opts:o},'free',{scene:true})}
async function dotHome(){const F=G.flags;F.dot='home';await play(TEXT.freeOk);
 for(const c of holdersOf('Duty'))await motivate(c);
 if(!holderOf('headset')){F.headset=1;await said(TEXT.freeHead);await pickup('headset')}
 rebuild();checkpoint()}
async function dotFail(){const F=G.flags;F.dotTries=(F.dotTries|0)+1;
 if(F.dotTries<2){await play(TEXT.freeFail1);checkpoint();return}
 F.dot='cast';await play(TEXT.freeFail2);await horror(HORRORS.dotCalled);rebuild();checkpoint()}

// ================= THE GYM =================
function gymSpot(){return{name:'GYM FLOOR',look:TEXT.floorDay,opts:()=>has('gym')?[]:[
 {use:'sweep',label:'Look under the bleachers',ok:()=>findGym(TEXT.gymSweep),fail:()=>said(TEXT.gymFail)},
 {use:'examine',label:'Read the floor',ok:()=>findGym(TEXT.gymExam),fail:()=>said(TEXT.gymFail)}]}}
async function findGym(lines){await play(lines);clue('gym',TEXT.cGym);checkpoint()}
// the gym after the bars close: the masquerade (night 1: the chorus; night 2: just the dance). Going in is unseen.
async function gymArrive(){const F=G.flags;if(!isNight())return;
 if(ph()===3){if(!F.gym2){F.gym2=1;await said(TEXT.gymNight2);checkpoint()}return}
 if(F.masq)return;F.masq=1;
 await cut('masq',()=>play(TEXT.masq));await horror(HORRORS.masq);
 await overstepHere(null);
 if(StudioShift.isEarly(shiftS(),'maskcall'))await settle('maskcall',TEXT.maskSettle);else{G.flags['saw:maskcall']=1;await play(TEXT.maskSettle)}
 await play(TEXT.chorusQ);
 const O=TEXT.chorusOpts,done=async lines=>{F.chorus='talked';await play(lines);checkpoint()};
 const fight=async()=>{const r=await battle(['mask1','mask2','mask3'],{story:true,intro:TEXT.chorusIntro});if(r==='lose')return gameOver();F.chorus='fought';await play(TEXT.chorusWin);checkpoint()};
 await hotspot({name:'THE CHORUS',opts:[
  {use:'talk',label:O.talk,ok:()=>done(TEXT.chorusTalk),fail:async()=>{await said(TEXT.chorusFail);await fight()}},
  {use:'read',label:O.read,ok:()=>done(TEXT.chorusRead),fail:async()=>{await said(TEXT.chorusFail);await fight()}},
  {label:O.fight,run:fight}]},'chorus',{scene:true});
 if(!F.chorus)await fight()}

// ================= THE TRAILER =================
// the side: under the scanner (Search); burn it in the stove (a fire in the case)
function scannerSpot(){const F=G.flags;return{name:'SCANNER',look:TEXT.tScanner,opts:()=>F.side?[]:[
 {use:'sweep',label:'Look under the scanner',ok:async()=>{F.side='taken';await play(TEXT.scanSweep);await said(TEXT.sideGot);await pickup('side');checkpoint()},fail:()=>said(TEXT.scanFail)}]}}
function stoveSpot(){return{name:'STOVE',look:TEXT.tStove,opts:()=>holderOf('side')?[{label:TEXT.burnOpt,run:burnSide}]:[]}}
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';await play(TEXT.burnDo);checkpoint()}

// ---- the people ----
const say2=k=>async()=>{const T=TEXT[k];await play(isNight()&&T.night?T.night:T.day)};
async function talkBrodie(){const T=TEXT.brodie;if(stepAt('Local chief'))return play(T.chief);await play(isNight()?T.night:T.day)}
async function talkBrynn(){if(ph()===2&&await settle('suncall',TEXT.sunSettle))return;await play(TEXT.brynn.day)}
async function talkTatters(){const F=G.flags;F.cameo=1;await said(TEXT.cameoGone);rebuild();checkpoint()}
const TALK={dot:talkDot,ruthie:talkRuthie,marla:talkMarla,brodie:talkBrodie,brynn:talkBrynn,tatters:talkTatters,
 wes:say2('wes'),tammy:say2('tammy'),tammyN:()=>play(TEXT.tammy.night),lyle:say2('lyle'),earl:say2('earl'),shirley:say2('shirley'),
 hand:()=>said(TEXT.hand),oldman:()=>said(TEXT.oldman),student:()=>said(TEXT.student),dancer:()=>said(TEXT.dancer)};

// ================= THE SWITCHBOARD ROOM AND THE BOSS =================
async function sbArrive(){const F=G.flags;if(F.sb)return;F.sb=1;
 await cut('sb',()=>play(TEXT.sbIn));await horror(HORRORS.sb);checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===6)StudioMove.place(G,G.x,7,'down')}
// The Prompter (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 60 HP; −8 if the trunk is cut, −8 if
// Dot is home; the season's endings move it (−4 per clean, +4 per worst, −8 to +4). The cut never passes 40% (Combat
// numbers). 55% to hit; a cord (Bleeding, 3), a plain lash (2), your line (2: one agent, SAN roll, or they lose their
// next turn; an account first, at −20), every phone in town (1: all, 1d2; a lash once the trunk is cut). Phase 2 at
// half: +5% to hit, more cords, and it heals 8 down the line unless the trunk is cut. From round 8, Dot still at the
// console takes the callback. The right deduction makes Identify free.
const BOSS_HP={base:60,trunk:8,dot:8,heal:8,callAt:8};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(F.dot==='home')await said(TEXT.bossDot);else if(!F.dot)await said(TEXT.bossNoDot);if(F.trunk)await said(TEXT.bossCut)});
 checkpoint();
 const E=EN.prompter,trunk=!!F.trunk,dot=F.dot==='home';
 E.moves=[['bleed',3],['hit',2],['line',2],['phones',1]];
 E.acts={
  bleed:async e=>{await callTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg,{bleed:true})},
  hit:async e=>{await callTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  line:async e=>{await callTick();await yourLine(e)},
  phones:async e=>{await callTick();if(trunk){const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg);return}
   await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{bleed:2},line:TEXT.bossPhase,on:async e=>{if(trunk){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=endStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(trunk?BOSS_HP.trunk:0)+(dot?BOSS_HP.dot:0)-step),hp=BOSS_HP.base-cuts;
 const r=await battle(['prompter'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(step<0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:prompter'))G.fs.ident.push('en:prompter');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;rebuild();await ending();
}
// your line: one agent (an account first, at −20), a SAN roll (+10 holding the headset), or they lose their next turn
async function yourLine(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out);if(!ts.length)return;
 const acc=ts.filter(m=>m.a.account),pool=acc.length?acc:ts,t=pool[rnd(pool.length)];await bsay(TEXT.line,1000);
 const hold=gearOf(t).it.some(it=>it.k==='headset');const o=SR.pct(Math.max(1,t.san-(t.a.account?20:0)+(hold?10:0)));
 if(o.ok){await bsay(fillT(TEXT.lineOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.lineFail,{t:t.name,'t@':t}),1300)}
// from round 8, Dot still at the console takes the callback (once a fight); a cut trunk stops it
async function callTick(){const F=G.flags;if(F.dot||F.trunk||Bt.used.call||Bt.round<BOSS_HP.callAt)return;
 Bt.used.call=1;F.dot='cast';await bsay(TEXT.dotCalled,1600);await horror(HORRORS.dotCalled)}
window.l04Boss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents came as county auditors. A climb plays its line, then the step's scene: Noticed (Ruthie
// clams up and Marla's harder to talk to), Local chief (Sheriff Brodie), Big Hat's call (Agency call), and the clean-up
// crew at the next area change.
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
// clean: Dot answered to her name before the fight (she's home). worst: she took the callback (two failed tries, or the
// Prompter called her in the fight). costly: the Prompter beaten with her never reached: freed, and she forgets.
// (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
function endingLabel(){const d=G.flags.dot;return d==='home'?'clean':d==='cast'?'worst':'costly'}
const dotOf=l=>l==='clean'?'home':l==='worst'?'cast':'forgot';
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:label==='clean'?1:0,overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,trunk:!!F.trunk,dot:dotOf(label),tries:F.dotTries|0,chorus:F.chorus||null,side:F.side||null,marla:!!F.marla,calls:!!F.calls},
  arc:{dot:dotOf(label)},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
// the call sheet (every ending): the cast people of every closed regular case, the worst ones circled; Dot if she's
// cast; the team under AUDIENCE, and any account agent up with the cast
async function reveal(label){
 await play(TEXT.reveal1);const cs=closedRegular();
 if(!cs.length&&label!=='worst')await said(TEXT.revealNone);
 for(const id of cs){const t=TEXT.revealCase[id];await said(t||fill(TEXT.revealOther,{c:markCaseName(id)}));if(endOf(id)==='worst')await said(TEXT.revealCircled)}
 if(label==='worst'){await said(TEXT.revealDot);await said(TEXT.revealCircled)}
 const acc=accounts(),aud=live().filter(m=>!m.a.account);
 if(aud.length)await play(TEXT.revealAud,{names:aud.map(m=>(m.a.code||m.name).toUpperCase()).join(', ')});
 for(const m of acc)await said(forM(TEXT.revealAcc,m));
 if(aud.length)await horror({id:'sheet',tier:'disturbing',kind:'unnatural',label:TEXT.sheetH},{who:aud});
 if(acc.length)await horror({id:'sheet',tier:'severe',kind:'unnatural',label:TEXT.sheetH},{who:acc})}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);
 await reveal(label);
 if(label==='worst')await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await play(label==='clean'?TEXT.dawnHome:label==='costly'?TEXT.dawnForgot:TEXT.dawnCast);
 await said(TEXT.dawnTown[label]);
 G.rescued=label==='clean'?1:0;
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays at the rest area, the briefing's place. The clues the card counts, Dot, Big Hat's lines by ending and about
// the choices, the call sheet (every ending), the cover stories (2 with a skill, the weak Luck one, the easy one for a
// quiet case still Clean, Clean books'), and the line after Camilla's page is bagged.
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['reprint','portrait','calllog','name','gym','trunk','photo','personnel'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.marla)out.push(DB.marla);if(c.trunk)out.push(DB.cut);if(c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.chorus==='fought')out.push(DB.fought);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Fella you zip-tied in that gym woke up and asked his wife why he was wearin\' a mask. She didn\'t know either.']],
 end:[DB.wrote,DB.wrote2,TEXT.shake],
 stories:[{name:DB.audit,skill:'Bureaucracy',verb:'paper it',pass:DB.auditPass,get mod(){return(has('trunk')?10:0)+(G.flags.trunk?10:0)}},
  {name:DB.wind,skill:'Persuade',verb:'sell it',pass:DB.windPass,get mod(){return has('gym')?10:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{side:[TEXT.filedSide]}
};

// ================= OPENING (Big Hat's briefing at a rest area at dawn) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',async()=>{await play(TEXT.brief);if(s1End()==='costly')await play(TEXT.briefSleeve);else await said(TEXT.briefBag);await play(TEXT.brief1)});
  // one line naming an earlier closed case (spec 025, step 5; spec 027, Briefing)
  const first=closedRegular()[0];if(first)await play([TEXT.briefMark],{c:markCaseName(first)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.L04A.restarea});
 const F=G.flags;F.ph=0;setRooms();
 clue('photo',intelOn('photo')?TEXT.cPhotoCounty:TEXT.cPhoto);
 // what earlier cases left: someone saved once called this line (the call log starts found, with its red thread)
 const sv=savedFrom();if(sv)clueFromMark(sv,'calllog',TEXT.cCallLog);
 G.mode='world';goMap('town',23,12,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};

// ================= ON THE CASE BOARD =================
// An agency case (spec 009, step 3): seasons/season-2.js lists it, its unlock count and Big Hat's unlock lines.
// Closing it never raises closed (case-board.js). portraits: the townsfolk's faces (lantern-04-art.js) and the boss's
// (lantern-04-battle-art.js). sprite/spriteSize: battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025; spec 027): sets one by its ending, and reads every Season 2 regular case's ending and hidden side,
// plus the two People slots. It plays start to finish with none of them.
const READS=[].concat(...S2_REG.map(id=>ENDS.map(e=>`s2-${id}.end-${e}`).concat([`s2-${id}.side-hidden`])),...PEOPLE.map(id=>[`s2-${id}.saved`,`s2-${id}.lost`]));
registerCase({id:'lantern-04',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,
 get place(){return window.L04A&&L04A.restarea},  // Big Hat's place for this case: the briefing passes it, and the debrief plays there too
 marks:{sets:[{id:'s2-lantern-04.dot-home',ending:'clean'},{id:'s2-lantern-04.dot-forgot',ending:'costly'},{id:'s2-lantern-04.dot-cast',ending:'worst'}],reads:READS},
 shifts:SHIFTS,quiet:true,onArea,
 portraits:name=>window.L04A.portraits[name]||(name==='THE PROMPTER'&&window.L04B?window.L04B.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.L04B?L04B.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.L04B?L04B.size(k):[24,24],
 backdrop:(p,o)=>window.L04B?L04B.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
