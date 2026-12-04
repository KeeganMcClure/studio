// Black Lantern · cases/sunrise-service.js
// CASE: Sunrise Service (FILE 08), Bellwether, Arkansas, a hill town of three hundred the week before Easter (spec 029).
// Season 2, regular slot R2. A quiet case: the agents come as a gospel-music researcher and crew recording old hymns.
// Part A (Dec 3, 2026): the card, every map (the crossroads, Little Zion on the ridge with its vestibule, sanctuary,
// fellowship hall and church kitchen, the graveyard behind it, the Moss place and its kitchen, the parsonage and the
// pastor's study by day, and the other church behind the sanctuary's back door, by night), the townsfolk on the map and in
// the dialog box, and Big Hat's own briefing place.
// Part B (Dec 3, 2026): the story, written from the secret case file (games/black-lantern/story/cases/sunrise-service.md):
// the briefing, every scene, the clues and the deduction, the two story fights, the other church's danger zone on the
// last night, the door's shift beats (spec 026), the room behind the vestry door, the finale area and its boss, the
// case's items, overstepping, the debrief, and the marks it sets and reads.
// Art is cases/sunrise-service-art.js (window.SSA) and its battle art cases/sunrise-service-battle-art.js (window.SSB),
// loaded right after this file. Needs engine.js, field.js, shifts.js and creep.js first.
// The whole file sits in one function so its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. Walk Bellwether: the church, the graveyard, the Moss place, the parsonage. The van waits for the Good Friday service.',
  night1:'Night 1. The Good Friday evening service at Little Zion. The van takes you back to the motor court.',
  day2:'Day 2. {n} of 3 clues. The pastor\'s study, the county seat, the church kitchen, the Moss kitchen.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the van waits for Saturday night.',
  night2:'Night 2. Easter eve. Find Caleb through the back door before sunrise.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · GOOD FRIDAY','NIGHT 1 · GOOD FRIDAY','DAY 2 · HOLY SATURDAY','NIGHT 2 · EASTER EVE'],
 // ---- the briefing: a fireworks stand shut for the season on Highway 62 ----
 open1:'GOOD FRIDAY · 11:40 AM · 64°F',
 open2:'A text from an unlisted number: "HWY 62. STATE LINE. THE FIREWORKS STAND."',
 brief:['A fireworks stand shut for the season, plywood over the windows. One bulb. Crates of sparklers stacked to the roof.',
  ['BIG HAT','Agent {code}. Sit on a crate. Don\'t smoke.'],
  ['BIG HAT','Bellwether, Arkansas. Three hundred people, a feed store, and a church on a hill called Little Zion.'],
  ['BIG HAT','Wednesday night a boy named Caleb Moss went out the back door of that church after choir practice. Twelve years old.'],
  ['BIG HAT','Back door opens on the graveyard. Kid didn\'t come out in the graveyard.'],
  ['BIG HAT','His mama\'s sat by that door three nights runnin\'. Says she can hear him singin\'.']],
 briefMark:{saved:['BIG HAT','Girl from {c} called me. Mireille. Says she hears a hymn in her sleep, and she knows how it ends. I wrote it down. It\'s in your notebook.'],
  lost:['BIG HAT','Somebody\'s been callin\' houses in Bellwether at night, talkin\' French. Same somebody from {c}, I\'d bet my hat. That boy\'s mama won\'t talk to strangers now.'],
  ghostClean:['BIG HAT','Last time you were up against one of these, in {c}, you cut it short. Whatever\'s singin\' in Bellwether might\'ve heard.'],
  ghostWorst:['BIG HAT','{c} went bad. Somethin\'s been feedin\' on it since. Be careful.']},
 intel:[
  {id:'church',label:'The church',answer:['Little Zion. Built 1912, on the footin\' of the one before it. Somethin\' happened to the one before it.','You like old paper. Go find out what.'],
   note:'Little Zion was built again in 1912. Find out why. (+10% History this case.)'},
  {id:'door',label:'The door',answer:['Back door of the sanctuary. Plain door. Folks say since Christmas it don\'t always open on what it\'s supposed to.','You know the old words. Use \'em.'],
   note:'The sanctuary\'s back door doesn\'t always open on the graveyard. (+10% Occult this case.)'},
  {id:'mother',label:'The mother',answer:['Darlene Moss. Works nights at the egg plant one county over. Raises him by herself. Hasn\'t slept since Wednesday.','Her, and the boy\'s friends. Talk soft. They\'ll talk back.'],
   note:'Darlene Moss, Caleb\'s mother. Talk soft. (+10% Empathy and Persuade with Darlene and Tanner.)'},
  {id:'town',label:'The town',answer:['Three hundred people, and every one of \'em goes to that church. The piano lady\'s been writin\' the state for years to come record her hymns.','She thinks you\'re who she\'s been waitin\' on. She\'ll vouch for you once.'],
   note:'Miss Opal, the church pianist, thinks you\'re her recording crew. She\'ll cover for one mistake.'}],
 brief2:[['BIG HAT','You go in as a crew from the state folklife office, recordin\' old hymns before Easter. Folks love bein\' recorded.'],
  ['BIG HAT','Find the boy. Sunrise service is Sunday mornin\'. Whatever\'s on the far side of that door, I want him home before it.'],
  ['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'SUNRISE SERVICE. Walk Bellwether with A. The van on the shoulder moves the day along. START for your notebook.',
 mireille:[['MIREILLE','(on the phone, to Big Hat) The last verse. I read it, in the page. "And the singer goes on with the singers." It isn\'t a hymn. It\'s the end of a scene.']],
 // ---- doors, the van and the days ----
 shutNight:'Dark inside. Locked for the night.',
 feedShut:'TACKETT FEED & SEED. Closed. A hand-lettered card: BACK MONDAY · HAPPY EASTER.',
 parsonNight:'The road to the parsonage. The pastor\'s house is dark. Come back by day.',
 parsonGone:'The road to the parsonage. The pastor\'s car is gone. The house is dark.',
 county:'The road runs on toward the county line. Not yet.',
 van:'The van. Recording gear in the back, a microphone stand rattling against the window.',
 vanOpt:{wait1:'Wait for the evening service',sleep:'Call it a night',wait2:'Wait for Saturday night',court:'Drive to the county seat (records)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait in the van for the Good Friday service?',wait1Close:'The feed store and the café close for the night.',
 wait1:['The sun goes down behind the ridge. The redbuds go grey.','Up on the hill, every window in Little Zion lights at once.'],
 sleepQ:'Call it a night?',sleepClose:'The evening service ends.',
 sleep:['You sleep at a motor court two towns over. Whippoorwills all night.','Saturday comes up warm and green.'],
 wait2Q:'Wait for Saturday night?',wait2Close:'The courthouse and the parsonage close, and won\'t open again by day.',
 wait2:['The crossroads empties early. Everybody\'s saving themselves for sunrise.','Up on the ridge, the church is lit. No cars outside it.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Bellwether\'s got more to say.',
 pieOpt:'Pie and coffee (time)',
 pie:['The Mayhaw\'s pie is chess pie, and it\'s warm. You don\'t mean to stay.','By the time the waitress quits filling your cup, the clock over the register has gone round an hour.'],
 // ---- the crossroads ----
 feedSign:'TACKETT FEED & SEED. Chick days, the sign says. Peeping from somewhere inside.',
 fireHall:'BELLWETHER VOLUNTEER FIRE DEPT. The truck\'s washed for the Easter parade.',
 truck:'The fire truck. Older than the man who drives it, and shinier.',
 cafe:'MAYHAW CAFÉ. Pie in the window. A bell over the door.',
 cafeNight:'MAYHAW CAFÉ. Chairs up on the tables.',
 pump:'One gas pump, the numbers rolled by hand. A paper sign: CASH ONLY · PAY INSIDE.',
 townSign:'BELLWETHER · POP. 300.',
 churchSign:'A hand-painted arrow: LITTLE ZION · UP THE HILL · ALL WELCOME.',
 bench:'A bench with a plaque for somebody\'s mama.',
 mailbox:'A mailbox, its flag down.',
 // ---- the ridge ----
 nameBoard:'LITTLE ZION. A name board on two posts, fresh-painted for Easter.',
 church:'Little Zion. White frame, one steeple, a bell in it.',
 churchNight:'Little Zion, every window lit.',
 lot:'The gravel lot. Tire ruts, a dropped bulletin.',
 pickup:'A car, keys in it. Nobody here locks anything.',
 n2ridge:['The ridge. The church is lit. There isn\'t one car in the lot.','Inside, you know without looking, Darlene Moss is in the front pew by the back door.'],
 cameo:['At the far edge of the gravel lot, past the last car, somebody stands watching the church. Tattered yellow, like a choir robe left out in the weather. Their face is too smooth.','A car pulls in between you, headlights. When it\'s parked, they\'re gone.'],
 cameoTall:['At the far edge of the gravel lot, past the last car, a tall man in an old coat stands with a ledger under his arm, eyes closed, turned toward the church.','A car pulls in between you, headlights. When it\'s parked, he\'s gone.'],
 cameoH:'Someone at the edge of the lot',
 // ---- the church inside ----
 bellRope:'The bell rope, tied off on its cleat.',
 guestBook:'A guest book on a stand. Names going back to fall, in pencil and pen.',
 bulletins:'A rack of bulletins for Easter. Not printed yet. A stack of blank ones.',
 hooks:'Coat hooks. A rain bonnet, a choir robe, a boy\'s windbreaker.',
 lilies:'Easter lilies in foil-wrapped pots, lined up on the floor.',
 pew:'A pew. Hymnals in the rack.',
 pulpit:'The pulpit. A Bible open on it, a ribbon to mark the place.',
 piano:'The piano. The pedal squeaks.',
 hymnBoard:'The hymn board. The numbers from last Sunday.',
 window:'A tall window. Plain glass, the hills in it.',
 backDoor:'The back door. A brass knob, worn bright.',
 backDoorNight:'The back door. Cold comes under it. So does a pale line of light.',
 // the Good Friday service (night 1): the line, then the hymn and the door
 opalLine:['Miss Opal\'s at the piano before anybody\'s sat down, playing nothing in particular. She looks up at you over her glasses.',['MISS OPAL','Along the shore the cloud waves break.'],'She blinks. "Hm? Oh, I was woolgatherin\'. Sit anywhere, honey."'],
 svc:['The Good Friday service. Every pew full. They sing the pastor\'s new hymn, and it\'s the most beautiful thing you\'ve ever heard in a church.','On the third verse, the back door swings open by itself.','Pale light on the other side. And voices, a whole church of them, singing the same hymn half a beat behind.',
  'Nobody stops singing. Pastor Judd walks down off the platform, shuts the door, comes back, and keeps preaching.','After, the church empties fast. Darlene Moss doesn\'t move from the front pew by the back door.'],
 voiceOpts:{sample:'Set the levels and record',sweep:'Listen at the door',kit:'Run the pocket recorder'},
 voiceDo:['You put the microphone to the crack under the door and ride the levels.','On the playback, clear as a bell: a boy, singing. Caleb.','Under him, a congregation. And under that, one voice that doesn\'t sing. It counts. One, two, three. One, two, three.'],
 voiceSweep:['You put your ear to the door and hold your breath.','A boy, singing. Caleb. A congregation under him. And under them, something counting time, one, two, three, like a man beating a hymn with his hand.'],
 voiceH:'Something counting under the singing',
 cVoice:'On tape: Caleb, alive, singing. Under him a congregation, and one voice that doesn\'t sing. It counts time.',
 // ---- the other church ----
 oldPew:'A bench of grey boards. Hymnals in the rack, yellow at the edges.',
 oldPulpit:'A pulpit of bare boards.',
 organ:'A pump organ. The keys are yellow.',
 oldLamp:'An oil lamp on the wall. Its light is pale.',
 oldWindow:'A tall window. Only dark in it.',
 frontShut:'The doors at the far end won\'t open. Behind them, far off, a boy singing. Caleb.',
 oc1:['Grey boards. Oil lamps with a pale light. The same room, older, unpainted, and every bench full.','They\'re in Sunday clothes from a long time ago. They\'re singing. None of them looks at you. All of them know you\'re there.'],
 oldSing:'Sunday clothes from a long time ago. Singing, eyes on the pulpit. They don\'t stop for you.',
 orderLook:'A pulpit of bare boards. A paper on it, folded once.',
 orderOpt:'Take the paper',
 orderTake:['You unfold it. An order of service, printed on a hand press.','EASTER SUNRISE · APRIL 16, 1911 · LITTLE ZION. At the bottom: "The Farther Shore," last verse. Solo: Master Isaac Moss.','The singing stops.','Two ushers in black frock coats come down the aisle with their collection plates held out in front of them.'],
 cOrder:'The order of service: EASTER SUNRISE · APRIL 16, 1911. "The Farther Shore," last verse. Solo: Master Isaac Moss.',
 ushersIntro:'The ushers pass the plate!',
 ushersDone:['The ushers come apart in ash and black cloth. Their plates ring on the floorboards, spin, and stop.','The congregation starts the hymn again from the top, like nothing happened.'],
 orderDone:'A pulpit of bare boards. Nothing on it now.',
 vestry1:'A narrow door marked VESTRY. Dark under it. It doesn\'t open.',
 // night 2 in the other church: the danger zone
 n2oc:['The benches are empty. The congregation\'s gone somewhere. Their hymnals are left open on the benches, every one at the same page.','At the organ, a boy in a church shirt, singing. His eyes are rolled up white. Caleb.','Something in a black frock coat stands by him with its plate. Two more walk the room.'],
 n2wrong:'Every one of them turns your way at once. They\'ve been waiting for you.',
 n2ok:'You watch them a while. They walk the same lines, slow, like they\'re taking up the offering. There are gaps.',
 n2fail:'You try to read their rounds. They don\'t walk rounds you can read.',
 n2path:'Along the right-hand wall, behind the benches, there\'s a way down to the front doors out of their light.',
 n2pathFail:'You look for a way round. There isn\'t one that isn\'t in the lamplight.',
 calebLook:'Caleb Moss at the organ. He\'s singing. His eyes are rolled up white. He doesn\'t hear you.',
 calebH:'Caleb singing with his eyes rolled up',
 calebOpts:{quick:'Get him out',calm:'Talk him down',talk:'Call him home',bell:'Ring the handbell',carry:'Carry him out singing (time)'},
 calebQuick:['You know what he needs: not to finish the song.','You put your hand over his mouth, gentle, and say his name, and his mama\'s name, and Tanner\'s name.','He stops singing. His eyes come down. He looks at you.',['CALEB','...Is it Easter?']],
 calebCalm:['You kneel by the organ bench and talk to him the way you\'d talk to anybody singing in their sleep.','Low. Plain. About his mama, and the egg hunt, and a bike with a flat tire.','He stops in the middle of a word.',['CALEB','...Is it Easter?']],
 calebBell:['You ring Miss Opal\'s handbell out of time, right by his ear. BONNG.','The singing trips. His eyes come down.',['CALEB','Ow. ...Is it Easter?']],
 calebCarry:['You pick him up. He\'s light. He keeps singing.','All the way down the aisle he sings, and the room listens, and you walk slow so you don\'t drop him.'],
 calebFail:'He keeps singing. His hand stays on the keys.',
 calebHome:['Back through the door. The sanctuary\'s lights are on.','Darlene gets there before you can set him down.','She doesn\'t say anything. She just holds on.'],
 calebOutLook:'The organ bench is empty. The hymnal on the rack is shut.',
 calebLostLook:'The organ bench is empty.',
 rollLook:'A pulpit of bare boards. A ledger on it, open.',rollOpt:'Read the ledger',
 rollTake:['The church roll of Little Zion, 1911. Names in brown ink, thirty-one of them.','Under the last one, fresh, in yellow pencil: Caleb Moss.'],
 cRoll:'The 1911 church roll: thirty-one names, and a thirty-second, fresh, in yellow pencil. Caleb Moss.',
 boxLine:'Under the back bench, behind a stack of hymnals, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'BACK BENCH',boxLook:'The back bench. Something under it.',boxOpen:'Look under the bench',
 vestryLook:'A narrow door marked VESTRY. It stands open a crack. Under it, a line of white noon light and a breath of warm air.',
 vestryShut:'The vestry door, shut fast.',
 vestryOpts:{fix:'Shut it and wedge it',ward:'Seal it',force:'Force it shut'},
 vestryDo:'It pulls against you like a door in a wind. Then it\'s shut, and the light under it is gone.',
 vestryFail:'It pulls back. The light under it doesn\'t move.',
 vestryBounce:'The vestry door\'s shut. It stays shut.',
 front2:'The front doors stand open. Beyond them, grass, and a grey light coming up over hills.',
 // ---- the room behind the vestry door ----
 drArrive:['Noon. Hot, dry light through a window full of desert. A room on a hall somewhere: a bed with rails, a chair, a calendar.','A radio on the sill plays a hymn, faint. The pastor\'s hymn.','Behind you, the door you came through. Grey boards and lamplight on the other side.'],
 drBed:'A bed with rails, made up tight. A name card on the footboard, blank.',
 drWindow:'A window. Desert to the mountains, a saguaro with its arms up, heat shaking off a parking lot. SAGUARO WELLS on a water tower.',
 drRadio:'A radio playing a hymn, faint. You turn it off. It keeps playing.',
 drCal:'A calendar from a pharmacy in Saguaro Wells, Arizona. The month\'s right. The year\'s right.',
 drHall:'The door to the hall. It doesn\'t open. Somebody goes by on the other side, slow, with a cane.',
 drChair:'A visitor\'s chair. Nobody\'s sat in it in a while.',
 drCart:'A med cart, drawers labeled in marker.',
 drCartSweep:'In the top drawer, a first-aid kit and a bottle of painkillers. You take them.',
 drCartDone:'A med cart. The top drawer\'s empty now.',
 // ---- the fellowship hall and kitchen ----
 longTable:'Folding tables, set for Sunday dinner.',
 chairs:'Folding chairs.',
 eggPoster:'A poster in crayon: EGG HUNT · SAT 2 PM · ALL KIDS.',
 baskets:'Egg-hunt baskets, stacked.',
 urn:'A coffee urn the size of a child.',
 bellTable:'A table of handbells in felt, smallest to biggest. A card: MISS OPAL\'S BELL CHOIR · DO NOT TOUCH.',
 bellOpt:'Borrow a handbell',
 bellDo:'You take a middle one. Somebody\'s bell choir will be one note short on Sunday.',
 stove:'The stove. Two pots going, and a gas burner with a blue flame.',
 sink:'The sink. Dyed eggs drying on a towel beside it.',
 fridge:'The fridge. A sign-up sheet for Easter dinner.',
 eggs:'A counter covered in deviled eggs, under plastic wrap.',
 burnOpt:'Burn the page',burnQ:'Put the page to the gas burner? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['The page catches yellow, then brown, then nothing. For a second the pencil line burns brighter than the paper.','The burner ticks, like it\'s settling.'],
 // ---- the Moss place ----
 mossHouse:'The Moss house. White frame, a porch with a swing.',
 clothes:'A clothesline. Church clothes drying.',
 mossTruck:'A car with a dent in the trunk.',
 mossTable:'The kitchen table. Three chairs, one pushed in neat.',
 mossFridge:'The fridge. A boy\'s drawing of a church, a picture of a baseball team.',
 cap:'A boy\'s ball cap on a hook by the door.',
 calendar:'A church calendar, open to April.',
 radio:'A radio on the counter, turned down low.',
 bibleShelf:'A shelf. Cookbooks, a fat family Bible with a cracked spine.',
 bibleOpt:'Look in the family Bible',
 bibleSweep:['In the front of the family Bible, births and deaths in five hands. Isaac Moss, born 1899.','Folded in by his name, a church bulletin from 1974: "Brother Isaac Moss will sing at the sunrise service, as he has every Easter since 1912, for the ones who didn\'t get to finish."','Two lines down, in ballpoint: Caleb Isaac Moss, born 2014.'],
 // ---- the parsonage ----
 parsonage:'The parsonage. Brick, neat, the lawn mown in stripes.',
 garden:'A vegetable garden, just planted. Little flags on sticks.',
 parsonCar:'A sedan, clean as a whistle.',
 books:'Shelves of books. Commentaries, hymnals, a few paperbacks.',
 desk:'The pastor\'s desk. A sermon in longhand. Every page starts the same way.',
 deskDone:'The pastor\'s desk. The drawer\'s open, a dish towel in it.',
 diploma:'A framed diploma from a Bible college in Missouri.',
 deskSweep:['The desk drawer. Under the sermon pages, wrapped in a dish towel: a tunebook bound in yellow cloth. THE FARTHER SHORE · A SINGING-SCHOOL BOOK · 1909 · PROF. E. T. DUNMORE.','The last hymn is "The Farther Shore." The last verse is marked in small type: Solo, at sunrise. Under it, in the pastor\'s hand: Easter!','You take it.'],
 histOpt:'Look through the church history',
 histSweep:['On the shelf, LITTLE ZION · A HISTORY · 1888–1988, a stapled booklet.','Page four: the fire. Easter 1911. The doors barred from inside. Prof. Dunmore, the singing master, leading the hymn. Never found. Page five is about the new steeple.'],
 studySeen:'Across the road, the man on the riding mower has stopped mowing. He\'s looking at the parsonage window.',
 // ---- trees, stones ----
 dogwood:'A dogwood, white with bloom.',
 redbud:'A redbud, pink all the way down its branches.',
 cedar:'An old cedar, dark and thick.',
 cedarOpt:'Search under the cedar',
 cedarSweep:'Under the cedar, in the needles, a clump of little brown mushrooms. You pick a few.',
 grave:'A headstone.',
 graveOld:'An old headstone, soft as soap. A date you can still read: APRIL 16, 1911.',
 stonesOpts:{records:'Read the old row',sweep:'Count the old stones'},
 stonesRec:['You go down the old row reading dates with your thumb.','APRIL 16, 1911. APRIL 16, 1911. Families, children, a whole row, and every one the same day. Easter Sunday.'],
 stonesSweep:['You walk the old row and count, and the rows behind the trees. Thirty-one. You count again. Thirty-one, every one April 16, 1911.'],
 cStones:'Thirty-one stones in the graveyard, every one dated April 16, 1911. Easter Sunday. The whole congregation died at the sunrise service.',
 newLook:['The old stone at this end of the row isn\'t old.','It\'s fresh-cut granite, the dust still on it, and a name: CALEB MOSS · HE SANG.','No date. There\'s room for one.'],
 newH:'A stone with his name on it',
 cNewstone:'A thirty-second stone in the 1911 row, fresh-cut: CALEB MOSS · HE SANG.',
 wall:'A low stone wall.',
 gate:'The graveyard gate. It squeals.',
 // ---- the county seat (day 2, from the van) ----
 court:'The county courthouse in Harrison. The old records are in the basement, in boxes, in the dark.',
 courtOpts:{records:'Pull the 1911 papers',paper:'Ask the clerk for the inquest',long:'Read every page (time)',leave:'Drive back'},
 courtRec:['The Bellwether Ledger, April 20, 1911, on microfilm. FIRE AT LITTLE ZION · THIRTY-ONE PERISH AT EASTER SERVICE.','"The doors were found barred from within." "Prof. E. T. Dunmore, the singing master, was leading the hymn." "Prof. Dunmore\'s remains were not recovered."','The inquest says a lamp. It says it twice.'],
 courtPaper:['The clerk brings the inquest file once you fill in the right form in the right ink.','Thirty-one dead at the Easter sunrise service. The doors barred from within. The singing master, Prof. Dunmore, leading the hymn, never found. Cause: a lamp.'],
 courtLong:['You read every page of 1911 on a microfilm machine that eats quarters. The light in the basement window goes from white to gold.','FIRE AT LITTLE ZION. The doors barred from within. Prof. Dunmore, the singing master, leading the hymn. Never found.'],
 courtChief:'The clerk\'s had a call from Dale Fite. Old records are closed to the public, unless you\'ve got the paperwork.',
 courtDone:'You\'ve read what Harrison has to say about 1911.',
 cPaper:'The 1911 fire at the first Little Zion: the doors barred from inside. The singing master, Prof. Dunmore, was leading the hymn. He was never found.',
 // ---- people ----
 crowd:'They nod at you, polite, and wait for you to move on.',
 service:'They\'re singing. They don\'t stop for you.',
 kids:'Egg-hunt kids, sticky, arguing about a gold egg.',
 pastor:{first:[['PASTOR JUDD','Welcome to Little Zion. I\'m the Doorkeeper—'],'He stops. Blinks, like he\'s lost his place in a book.',['PASTOR JUDD','Noah. Noah Judd. Pastor. Sorry. I haven\'t been sleeping.'],['PASTOR JUDD','You\'re the recording folks. Miss Opal said. You picked the right Easter.']],
  day1:[['PASTOR JUDD','We\'re praying for Caleb. All of us. Sunday morning the whole church will be at the sunrise service, and God willing, he\'ll be home.'],['PASTOR JUDD','Sunday morning. You\'ll see.']],
  day2:[['PASTOR JUDD','I\'m writing Sunday\'s sermon. I\'ve been writing it since Christmas.']],
  reached:[['PASTOR JUDD','I\'ll preach Sunday. Something else. I don\'t know what yet.']]},
 pastorOpts:{book:'Ask about the new hymn',side:'Ask what\'s in his Bible',stone:'Tell him about the new stone'},
 bookTell:[['PASTOR JUDD','You know about the hymn?'],'He takes a tunebook out of his desk drawer like it might bruise. Yellow cloth, the spine gone soft. THE FARTHER SHORE · 1909.',
  ['PASTOR JUDD','It was in the cornerstone. I found it my first week, fixing the front step. Our own church\'s hymn, lost a hundred years.'],
  ['PASTOR JUDD','I taught it to the choir for Christmas Eve. All but the last verse. It says "Solo, at sunrise." We\'re saving that for Easter.'],
  ['PASTOR JUDD','...Take it. Record it. I know it by heart now.']],
 bookNo:'He smiles and shakes his head. "Sunday. You\'ll hear it Sunday."',
 sideAsk:[['PASTOR JUDD','...How do you know about that?'],'He opens the Bible on his desk. Folded in Revelation, a page. Not a hymn: a list of lines, like a play. One part underlined in yellow pencil, THE DOORKEEPER. In the margin, in pencil, his name.',
  ['PASTOR JUDD','It was in the back of the hymnbook. I read it every night. I don\'t know why I read it every night.'],'He holds it out. His hand doesn\'t want to let go. Then it does.'],
 sideNo:[['PASTOR JUDD','There\'s nothing in my Bible but the Bible.'],'He puts his hand flat on it.'],
 sideStone:[['PASTOR JUDD','A new stone?'],'You tell him. The name on it, and what it says under the name.','He sits down. He takes a page out of his Bible and gives it to you without looking at it, like it\'s hot.',['PASTOR JUDD','I thought they were waiting to come home. I thought Caleb was singing them home.']],
 // the Faith moment (day 2, the study)
 faithQ:'Pastor Judd\'s on his knees by the desk, his hands folded on top of the hymnbook. He doesn\'t get up when you come in.',
 faithOpt:'Kneel with him',
 faithDo:['{n} gets down on the rug beside him. {n.They} {n:doesn\'t|don\'t} quote anything at him.','{n.They} talk{n:s|} about what faith is for. Not for opening doors. For sitting up with somebody in the dark when there\'s no door to open.',
  ['PASTOR JUDD','They\'re waiting over there. A whole church. I hear them at night. I thought if we finished the song—'],['PASTOR JUDD','If we finish it, Caleb doesn\'t come home. Does he.'],
  'Pastor Judd gives {n} the hymnbook. Then the pastor opens his Bible, takes out a page, gives {n} that too, and puts his face in his hands.'],
 darlene:{first:[['DARLENE','Darlene Moss.'],'She doesn\'t sit down. She hasn\'t sat down since Wednesday, by the look of her.',['DARLENE','You\'re the recording people. Good. Record that door. Record what comes through it at night. Then somebody\'ll believe me.']],
  lost:[['DARLENE','I don\'t talk to strangers on the phone and I don\'t talk to strangers on my porch.'],['DARLENE','Somebody called my house at two in the mornin\', talkin\' French, and said my boy had a lovely part. So no.']],
  told:[['DARLENE','Caleb\'s got his voice. Isaac\'s. Everybody says so.']],
  night1:[['DARLENE','Listen.'],'Under the hum of the lights, behind the back door, very far off: a boy, singing.',['DARLENE','Every night since Wednesday. And the pastor says pray and wait for Sunday.']],
  day2:[['DARLENE','I fell asleep in the chair for ten minutes and dreamed he was home. Don\'t tell me anything unless it\'s true.']],
  night2:[['DARLENE','You\'re goin\' through. I can see it on you.'],['DARLENE','Bring him back.']],
  home:[['DARLENE','Go on. Finish it. We\'ll be right here.']]},
 darOpts:{ask:'Ask about Caleb\'s family',tell:'Tell her who you really are'},
 mossTell:[['DARLENE','Caleb\'s a Moss. His great-great-granddaddy was Isaac Moss. His picture\'s in the vestibule.'],['DARLENE','Isaac was supposed to sing the solo at the Easter sunrise service in 1911. He had the measles. He stayed home.'],
  ['DARLENE','Every Easter after, his whole life, he sang at sunrise standin\' at that back door, facin\' the graveyard. Said he was singin\' for the ones who didn\'t get to finish.'],['DARLENE','Caleb\'s got his voice. Everybody says so.']],
 darNo:'She folds her arms. "I said no."',
 tellDo:['You tell her. Not all of it. Enough.','She looks at you a long time. Then at the van with FOLKWAYS RECORDING on the side.',['DARLENE','...Okay. Okay. Sit down.']],
 cMoss:'Caleb\'s great-great-grandfather Isaac Moss was the boy soloist who missed the 1911 Easter sunrise service. He sang at every sunrise service after, "for the ones who didn\'t get to finish."',
 tanner:{day1:[['TANNER','...'],'He won\'t look up from his shoes. Twelve, a red ball cap, a bike with a flat tire.',['TANNER','I didn\'t do nothin\'.']],
  told:[['TANNER','You gonna get him?']],
  home:[['TANNER','He\'s home. He\'s really home?'],'He doesn\'t wait for you to answer. He\'s already running.']},
 tanOpts:{read:'Read him',talk:'Ask what happened Wednesday'},
 dareTell:[['TANNER','It was a dare. The big kids say the back door goes to the old church at night. I said it didn\'t.'],['TANNER','Caleb said prove it. So I dared him.'],
  ['TANNER','We went through. There was a church in there. Old. Everybody in old clothes, singin\'. They all turned around and looked at us.'],
  ['TANNER','A man in a black coat took Caleb by the hand and gave him a yellow book, and Caleb started singin\' with them. Real good. Better\'n all of \'em.'],['TANNER','I ran. I just ran.']],
 tanNo:'He pulls his cap down. "I didn\'t do nothin\'."',
 cDare:'Tanner dared Caleb through the back door Wednesday night. On the far side, an old church full of people in old clothes, singing. An usher gave Caleb a yellow hymnal and he sang with them.',
 // the Protect the innocent moment (day 2, the church steps)
 ptiQ:'Tanner\'s on the church steps with an egg-hunt basket he isn\'t using. Every kid in Bellwether is running round the lot behind him. He\'s watching the church doors.',
 ptiOpt:'Sit with him through the egg hunt (time)',
 ptiDo:['{n} sits down on the step next to him. Neither of them says anything for a while. The egg hunt goes on without them.',['TANNER','I\'m goin\' back through tonight. It was my dare. I gotta bring him back.'],
  '{n} tells Tanner about being scared, and about who gets to be brave, and when. It takes the whole egg hunt.',['TANNER','...Okay.'],
  'He digs in his pocket and gives {n} a page torn out of a little yellow book. A hymn\'s last verse. Across the top: SOLO, AT SUNRISE.',['TANNER','I tore it out runnin\'. I been scared to read it.'],
  'It isn\'t scripture. It isn\'t anything you know. The last line reads like the end of a scene in a play: "And the singer goes on with the singers."'],
 cHymn:'The last verse isn\'t scripture. It\'s the end of a scene: "And the singer goes on with the singers." Whoever sings it at sunrise goes with them.',
 opal:{day1:[['MISS OPAL','Opal Riggs. I play. Sixty-two years at that piano.'],'The flowers on her hat nod when she does.',['MISS OPAL','You\'ll want the old hymns. I know all the old hymns. All but one.']],
  night1:[['MISS OPAL','You sit where you can hear it, honey. Pastor\'s hymn. It\'ll make you cry.']],
  day2:[['MISS OPAL','I\'m on deviled eggs. I\'ve been on deviled eggs since 1971.']],
  quiet:'Miss Opal stops humming when she sees you. She goes back to her eggs.'},
 opalOpt:'Ask about the pastor\'s hymn',
 hymnTell:[['MISS OPAL','That hymn of the pastor\'s. It\'s beautiful. I\'ve played it every Sunday since Christmas and it makes me cry every time.'],
  ['MISS OPAL','My grandmama\'s sister was in the old church in 1911. Grandmama would never let anybody sing the last verse of anything at a sunrise service. Not ever.'],
  ['MISS OPAL','I looked at that last verse. It ain\'t scripture. It ain\'t anything. It\'s the end of a scene, like in a play. "The singer goes on with the singers."'],
  ['MISS OPAL','Whoever sings it at sunrise goes with \'em. I\'d bet my piano on it.']],
 hymnNo:'She pats your hand. "You\'re sweet. Have an egg."',
 deacon:{day1:[['DEACON BELL','Harlan Bell. Deacon, forty years.'],'His eyes swim huge behind his spectacles.',['DEACON BELL','Pastor says pray and wait for Sunday. I\'m prayin\'. I\'m waitin\'.']],
  night1:[['DEACON BELL','Good Friday service. You can record it if you sit in the back.']],
  day2:[['DEACON BELL','My boy Wade\'s up at the church with some of the men. Pastor asked \'em to keep folks away from that back door till Sunday.'],['DEACON BELL','He means well. Wade. He means well.']]},
 verna:[['VERNA','Verna Tackett. Feed store\'s mine.'],'The hen under her arm looks you over.',['VERNA','Chicks are a dollar. Hen\'s not for sale. Morels are five a sack, picked this mornin\'.']],
 vernaOpt:'Ask about the morels',vernaCash:'Buy a sack',
 morels:['She hands you a paper sack. Morels, honeycombed and brown, and down at the bottom a few little ones that aren\'t morels at all.',['VERNA','Don\'t eat them little ones. Not unless you want to see your granny.']],
 morelNo:[['VERNA','Five dollars, honey. Morels don\'t pick themselves.']],
 dale:{day1:[['DALE','Dale Fite. Volunteer fire. Reserve deputy too, if it comes to that.'],['DALE','Parade\'s Sunday after service. Truck\'s the whole parade.']],
  day2:[['DALE','County sent nobody. County says a boy who wanders off on a Wednesday is a boy who\'s home by Saturday.']],
  chief:[['DALE','I parked behind your van on purpose. Y\'all are recordin\' hymns. You record hymns.']],
  night:[['DALE','Keepin\' the truck warm. Sunrise service, they want lights on the ridge.']]},
 // ---- Wade Bell's men (day 2, the vestibule): the human story fight ----
 wadeQ:['Three men in the vestibule in work clothes and church shoes, between you and the sanctuary doors. Deacon Bell\'s with them, turning his hat round in his hands.',
  ['WADE BELL','Pastor says nobody goes back there till Sunday. That means you.'],['DEACON BELL','Wade. They\'re just the recordin\' folks.']],
 wadeOpts:{lean:'Lean on them',calm:'Talk to the deacon, not them',read:'Read the room',fight:'Stand your ground',leave:'Step back outside'},
 wadeLean:['You tell them how far it is to the county jail, and who\'ll carve the ham Sunday if they\'re in it.','Ronnie looks at Jimmy. Jimmy looks at his shoes. Wade steps aside.'],
 wadeCalm:['You don\'t look at Wade. You look at his daddy, and ask him what he\'d do if it was Wade behind that door.','The deacon takes off his spectacles. His eyes are small and wet without them.',['DEACON BELL','Wade. Let \'em by.'],'Wade lets them by.'],
 wadeRead:['Nobody here wants a fight in a church. You can see it. They want somebody to give them a reason not to.','You give them one. They take it.'],
 wadeFail:'Wade puts his hands up, and they aren\'t open.',
 wadeIntro:'Wade Bell\'s men come at you in the church vestibule!',
 wadeDone:['The last of them backs out the front doors with a hand over his nose.','Out on the gravel lot, families with egg baskets have stopped to look.'],
 // ---- overstepping ----
 forgive:[['MISS OPAL','(on the phone) I told Dale you were with me. Recordin\'. He\'s lettin\' it go. Once, honey.']],
 noticed:['Bellwether\'s noticed you. Verna puts a CASH ONLY card on the feed store counter. Miss Opal stops humming when you come in.'],
 chief:['Dale Fite parks the fire truck behind the van and leaves it there.',['DALE','I\'m the reserve deputy for this end of the county. Just found that out myself, but I am.'],'The courthouse in Harrison will want paperwork now.'],
 call:['The van\'s radio clicks. A voice that isn\'t the weather.',['BIG HAT','I\'m gettin\' calls from Little Rock. People in Little Rock don\'t call me. Tighten it up.']],
 feds:['Three men in dark windbreakers get out of a black car in the gravel lot.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the church.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down in the gravel. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The van\'s radio clicks. Then Big Hat, on a frequency that isn\'t the weather.',
 bigHat0:[['BIG HAT','Last night before Easter. Sunrise service is at six.']],
 hunch:'They\'re still at a sunrise service. And they\'ve waited a long time for somebody to sing.',
 bigHatAsk:'What\'s behind that door, Agent?',
 bigHatOpts:['The pastor\'s hidin\' the boy. A church thing gone bad.','The 1911 congregation, still at their sunrise service. They need a Moss boy to finish the song.','The dead from the 1911 fire took him.'],
 bigHatRight:[['BIG HAT','...Still at church.'],['BIG HAT','Then get him out before sunrise, and don\'t let him finish that song. Go.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','Maybe. Then find out what they want with him.']],
 bigHatWrong:[['BIG HAT','The preacher. Uh huh.'],['BIG HAT','You spent your whole Saturday on the preacher? Get up that hill.']],
 // ---- the old ridge (night 2, the finale) ----
 ridge1:['Out the old church\'s front doors, the ridge. The same ridge. No gravel lot, no road, no cars. Grass, and plank benches set out facing east.','A whole congregation stands among the benches in Sunday clothes, facing the hills, singing.',
  'Over the hills a pale band of light is coming up. It isn\'t our sunrise. It\'s the wrong color.','At a plank lectern in front of them, a tall man in a black coat beats time with a tuning fork.'],
 ridgeLate:['The sun\'s edge is up. The last verse has started.','Behind you, at the old church\'s doors, someone you know is holding them open. Pastor Judd, in his robe, with a page in his hand.'],
 ridgeH:'A congregation facing the wrong sunrise',
 oldRidge:'Singing, facing the hills. They don\'t know you\'re there. They don\'t know what year it is.',
 plank:'A plank bench set on two stumps.',
 lectern:'A plank lectern. Its ledge is worn where a book has rested a long time.',
 pastorRidge:'Pastor Judd holds the doors open with his back. His lips are moving. He doesn\'t look at you.',
 bossQ:'The Precentor beats time and waits for the last verse.',
 bossOpts:['Go in','Not yet'],
 outQ:'Go back into the old church?',outOpts:['Go back','Stay'],
 boss1:['He turns. Tall, in a black frock coat, a tuning fork in one long hand. His face is kind, and very tired.','He looks at you over his spectacles like you\'re late for choir.',['THE PRECENTOR','Lining out. Sing it after me.']],
 bossReached:'Somewhere behind you, in the real church, Pastor Judd is praying out loud. You can hear it from here. So can he.',
 bossLate:[['PASTOR JUDD','The doors are open, Brother Dunmore.'],['THE PRECENTOR','Then let them come in.']],
 bossBook:'He reaches for the tunebook on his lectern. It isn\'t there.',
 bossCaleb:'Back in the old church, the organ\'s still going. A boy\'s voice, singing.',
 bossIntro:'The Precentor raises his fork.',
 bossThin:'He isn\'t all here. Somebody stopped singing for him.',
 bossStrong:'He\'s been fed. Somewhere else, somebody let a song like this finish.',
 bossIdent:'You already know what breaks him: fire, and a bell rung out of time.',
 bossFork:'brings the tuning fork down on',
 lineOut:'"Sing it after me," he says, and gives the line.',
 lineFail:'{t} sings the line back. {t} can\'t stop singing it.',
 lineOk:'{t} bites down on it and doesn\'t sing.',
 hymn:'The congregation sings. All of them at once, at you.',
 bossPhase:'His coat falls open. Inside, in the dark, rows of small faces like pews, all singing.',
 bossHeal:'The chorus swells. It mends {n}.',
 bossNoHeal:'The chorus swells, and falters. Somebody isn\'t singing for him anymore.',
 chorus:'The chorus in his coat sings out!',
 lost:'Back in the old church, a boy\'s voice starts the last verse. Solo. At sunrise.',
 lostH:'The last verse started',
 // ending
 end1:['The Precentor comes apart like a page in a fire. Not burning. Just going.','The congregation stops singing. They look round at each other, and at the hills, and at the light. Then they aren\'t there.'],
 dawn:'Easter Sunday. The sunrise service at Little Zion. The sun comes up the right color.',
 dawnCaleb:'Caleb Moss sits in the front pew between his mama and Tanner Pruitt. He sings with everybody else. Not too loud.',
 dawnCalebLost:'Darlene Moss sits in the front pew by the back door and doesn\'t sing. When they open the door, it\'s the graveyard. It\'s only ever the graveyard now.',
 dawnPastor:'Pastor Judd preaches. Not the hymn. Something else. He cries through it, and nobody minds.',
 dawnPastorNot:'Pastor Judd preaches the sermon he started at Christmas. He looks at the back door the whole time.',
 dawnWorst:'Pastor Judd isn\'t in the pulpit. A trucker saw a man in a white robe walking west on Highway 62 at sunrise, singing. He didn\'t stop. Nobody stopped.',
 dawnOpal:'Miss Opal plays "Christ the Lord Is Risen Today." She plays it like she\'s mad at it.',
 // ---- the debrief (the fireworks stand again) ----
 db:{
  clean:[['BIG HAT','Caleb Moss is home. His mama called me. I don\'t know how she got this number. I didn\'t ask.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','Back door opens on a graveyard. Stays that way. Town\'s callin\' it a miracle or a judgment, dependin\' who you ask.'],['BIG HAT','{v} outta {n} came home.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You broke it. Good. Somebody had to.'],['BIG HAT','Preacher walked off west on the highway in his robe before noon. State police are lookin\'.'],['BIG HAT','They won\'t find him. Sit.']],
  wrong:['BIG HAT','The preacher. You told me the preacher was hidin\' a boy. I\'m puttin\' that on your fridge.'],
  faith:['BIG HAT','Preacher called. Said thank you for kneelin\' with him. You knelt? ...Good.'],
  fought:['BIG HAT','Three churchmen filed a complaint with the state folklife office. There ain\'t a state folklife office. I had to make one.'],
  tanner:['BIG HAT','Kid named Tanner mailed me a drawin\' of a church. Somebody thought I needed it. I needed it.'],
  burned:['BIG HAT','Whatever you burned on that church stove, don\'t tell me. I can smell it on you.'],
  late:['BIG HAT','Next time somethin\'s on a clock, mind the clock.'],
  runaway:'A runaway, home for Easter',runawayPass:[['BIG HAT','Runaway. Spent the week at his aunt\'s in Harrison. Paper runs it under the egg hunt.']],
  cistern:'The old cistern',cisternPass:[['BIG HAT','Old church cistern under the back step, caved in. County seals the door for safety. Nobody argues with a cistern.']],
  weak:'Kids on a dare',weakPass:[['BIG HAT','Kids on a dare. Nobody in Bellwether believes it. Nobody wants to say what they do believe.']],
  easy:'An Easter miracle',easyPass:[['BIG HAT','An Easter miracle. Town wanted one. You gave \'em one. Nobody asks questions about a miracle.']],
  safe:'Already filed: a sinkhole',safePass:[['BIG HAT','Sinkhole. Town wrote down a lamp in 1911. A sinkhole\'s an improvement.']]},
 filed:['BIG HAT','That hymnbook goes in a box. The box goes in another box. Nobody sings outta it again.'],
 filedSide:['BIG HAT','...A page outta a play. Yellow pencil. I keep seein\' that pencil.'],
 eggs:['BIG HAT','Somebody left a basket of dyed eggs on my desk. Take \'em. I don\'t eat eggs I didn\'t see laid.'],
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

// The case board card (spec 029, The card).
const caseCard={file:8,title:'SUNRISE SERVICE',town:'BELLWETHER',place:'EASTER WEEK · BELLWETHER, AR',
 hook:['A church door opens on another church.','A boy is still singing on the far side.'],pin:'#e58fc0'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'sings' in tags: Miss Opal's handbell, rung out of time, stops it a round (once a fight).
const SING=['unnatural','burns','sings'];
const EN={
 // Wade Bell's men in the vestibule (a human story fight, 2 skulls, 26 HP in all): each runs at half HP. Persuade's Lean on
 // them, Empathy's Calm (through the deacon) or a hard Read stops it before it starts.
 wade:{name:'Wade Bell',tier:'ordinary',hp:9,dex:11,hit:45,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. A deacon\'s son doing what the pastor asked. He\'ll run when it hurts.',moves:[['hit',1]],verb:'swings at',die:'backs out the doors holding his nose',face:[10,2,20]},
 ronnie:{name:'Ronnie Tackett',tier:'ordinary',hp:9,dex:10,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Verna\'s nephew. He\'d rather be fishing.',moves:[['hit',1]],verb:'shoves',die:'sits down on the church steps and stays there',face:[10,2,20]},
 jimmy:{name:'Jimmy Fite',tier:'weak',hp:8,dex:12,hit:45,dmg:'1d4',skulls:1,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Nineteen. Dale\'s boy. Wants to be anywhere else.',moves:[['hit',1]],verb:'grabs at',die:'runs for the gravel lot',face:[10,2,20]},
 // the ushers of 1911 (an unnatural story fight, 2 skulls, 24 HP): black frock coats, long-handled collection plates
 usher:{name:'The usher',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:SING,resist:['bleed','poison'],weak:'fire',
  weakLine:'Old paper and pine pitch in a frock coat. Fire takes it fast. A bell rung out of time stops it singing.',moves:[['hit',2],['san',1]],verb:'swings the plate at',
  sanText:'It holds out the plate and waits. Everyone feels they owe it something.',sanHit:['0','1'],sanLabel:'Pass the plate',die:'comes apart in ash and black cloth',face:[10,0,20],
  horror:{tier:'disturbing',kind:'unnatural'}},
 usher2:{name:'The usher',tier:'ordinary',hp:12,dex:11,hit:45,dmg:'1d4',skulls:2,tags:SING,resist:['bleed','poison'],weak:'fire',
  weakLine:'Old paper and pine pitch in a frock coat. Fire takes it fast. A bell rung out of time stops it singing.',moves:[['hit',2],['san',1]],verb:'reaches the plate toward',
  sanText:'It holds out the plate and waits. Everyone feels they owe it something.',sanHit:['0','1'],sanLabel:'Pass the plate',die:'drops its plate and is gone',face:[10,0,20]},
 // the other church's roamers (night 2): the head usher guards Caleb at the organ, an usher the Lantern Box, the widow the roll
 headusher:{name:'The head usher',tier:'tough',hp:16,dex:9,hit:50,dmg:'1d4+1',skulls:2,tags:SING,resist:['shaken','bleed'],weak:'fire',
  weakLine:'The tallest of them, white gloves gone yellow. Fire takes it fast; a bell rung out of time stops it singing.',moves:[['hit',1]],verb:'brings the plate down on',die:'folds up into its coat and is ash',face:[12,0,24],
  horror:{tier:'unsettling',kind:'unnatural'}},
 pewusher:{name:'The usher',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:SING,resist:['shaken','bleed'],weak:'fire',
  weakLine:'Old paper and pine pitch in a frock coat. Fire takes it fast.',moves:[['hit',2],['san',1]],verb:'swings the plate at',
  sanText:'It holds out the plate and waits.',sanHit:['0','1'],sanLabel:'Pass the plate',die:'comes apart in ash and black cloth',face:[10,0,20]},
 widow:{name:'The widow',tier:'ordinary',hp:10,dex:10,hit:45,dmg:'1d3+1',skulls:1,tags:SING,resist:['shaken','bleed'],weak:'fire',
  weakLine:'A woman in mourning black and a veil, a hymnal held to her chest. Fire takes her fast.',moves:[['hit',2],['san',1]],verb:'lays a cold hand on',
  sanText:'She sings to you under her veil, sweet, a hymn for a funeral.',sanHit:['0','1'],sanLabel:'A hymn for a funeral',die:'sinks down into her black and is gone',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Precentor (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: fire, and a bell rung out of time (the handbell stops it a round).
 precentor:{name:'The Precentor',tier:'boss',boss:true,hp:62,dex:10,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:SING,resist:['stun2','poison','bleed'],weak:'fire',
  weakLine:'A singing master in a frock coat, and something keeping time inside it. Fire does double; a bell rung out of time stops it a round. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['line',2],['hymn',1],['chorus',0]],verb:TEXT.bossFork,allText:TEXT.chorus,sanText:TEXT.hymn,sanHit:['0','1'],die:'lets go of the time',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments. The door's first trip is the shift's own (shifts.js noticeShift, Disturbing, all).
const HORRORS={
 voice:{id:'voice',tier:'unsettling',kind:'unnatural',label:TEXT.voiceH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH},
 newstone:{id:'newstone',tier:'unsettling',kind:'unnatural',label:TEXT.newH},
 caleb:{id:'caleb',tier:'severe',kind:'helplessness',label:TEXT.calebH},
 ridge:{id:'ridge',tier:'shattering',kind:'unnatural',all:true,subj:'crowds',label:TEXT.ridgeH},
 lost:{id:'lost',tier:'severe',kind:'helplessness',all:true,label:TEXT.lostH}
};
// Miss Opal's handbell: rung out of time, anything that sings stops a round (once a fight)
const bellUse=async m=>{const fs=aliveFoes().filter(e=>(e.tags||[]).includes('sings'));
 if(Bt.used.bell){await bsay('The bell\'s been rung this fight. They\'re ready for it now.',1000);return true}
 await say('',`${m.name} rings Miss Opal\'s handbell, out of time. BONNG.`,{auto:1300});
 if(!fs.length){await say('','Nothing here was singing.',{auto:900});return true}Bt.used.bell=1;for(const e of fs)await foeStatus(e,'stun');return true};
const CASE_ITEMS={
 tunebook:{name:'The tunebook',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'THE FARTHER SHORE · A SINGING-SCHOOL BOOK · 1909, bound in yellow cloth. The last hymn\'s last verse: Solo, at sunrise.'},
 side:{name:'The pastor\'s page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page of a play, a list of lines. One part is underlined in yellow pencil: THE DOORKEEPER. In the margin, in pencil: Noah.'},
 handbell:{name:'Handbell',type:'Tool',kind:'ordinary',pin:1,desc:'One of Miss Opal\'s bell choir bells. Battle: rung out of time, anything that sings is Stunned a round. Once a fight.',battleUse:bellUse}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a hill town at Easter
const LOOT=['energy','cigs','painkillers','bandage','roadflare'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['dare','moss','stones','paper','tunebook','voice','order'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: sunrise. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Good Friday), 1 night 1 (the evening service), 2 day 2 (Holy Saturday), 3 night 2 (Easter eve;
// spec 029, Day and night).
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// The back door (spec 026, Wrong door): at night it opens on the other church (map state 'b'), by day on the graveyard.
// Set only on a turn of the day, while the sanctuary is off screen (spec 026, Changed room).
const setDoor=()=>StudioShift.set(shiftS(),'sanctuary',isNight()?'b':'a');
// overstepping (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepIdx=()=>loadSeason().overstep|0;
const stepName=()=>stepsOf()[stepIdx()]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)>=0&&stepsOf().indexOf(n)<=stepIdx();
const noticed=()=>stepAt('Noticed');
const chief=()=>stepAt('Local chief');
// the briefing's edges (spec 013): History and Occult all case (rollMod), Empathy and Persuade with Darlene and Tanner
const momMod=()=>intelOn('mother')?10:0;
// what the case reads from earlier cases (spec 025): how Mireille left Still Life changes a clue; how Ghost Light ended
// moves the boss a step
const mirSaved=()=>markFrom('s2-still-life.saved');
const mirLost=()=>markFrom('s2-still-life.lost');
const ghostStep=()=>hasMark('s2-ghost-light.end-clean')?-1:hasMark('s2-ghost-light.end-worst')?1:0;
const sideTaken=()=>!!G.flags.side;
const late=()=>clock()>=3;

// ================= MAPS =================
// Every map is drawn by cases/sunrise-service-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' spring grass, 'r' red clay road, 'z' a clay path worn in the grass,
// 'e' gravel, 'a' asphalt, ',' concrete, 'w' wood floor, 'n' linoleum, 'v' tile, 'o' the other church's bare grey boards.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.SSA,creep:'earlyMid'}}
const lay=(M,x,y,w,h,c)=>{rect(M.ground,x,y,w,h,c);rect(M.g,x,y,w,h,c)};
const block=(M,x,y,w=1,h=1)=>rect(M.g,x,y,w,h,'#');
const open=(M,x,y)=>{M.g[y][x]=M.ground[y][x]};
function put(M,k,x,y,w=1,h=1,o={}){const p=Object.assign({k,x,y,w,h},o);M.pieces.push(p);if(!o.walk)block(M,x,y,w,h);return p}
const look=t=>({look:t});
const lookAll=(M,keys,t)=>keys.forEach(k=>M.O[k]=look(t));
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>said(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const folkOf=list=>list.map(n=>folk(n,TALK[n.id]));
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
const trees=(M,k,list)=>list.forEach(([x,y,big])=>{put(M,k,x,y,1,1,{big:!!big,v:(x+y)%3});M.O[x+','+y]=look(TEXT[k])});
// the shift exits (spec 026): the doors whose way can change, plus the graveyard's, so the never-stranded walk is exact
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);M.warps[k]=f});
const rebuild=()=>{G.M=MAPS[G.map]()};

// ---- THE CROSSROADS: the feed store, the ridge road up to Little Zion, the fire hall, the café and its pump (40 x 22) ----
// Rows 0-2 the hills behind, with the church small on the ridge; the north side rows 3-7, doors in row 7; the concrete
// apron row 8, the highway rows 9-11, the gravel shoulder row 12; grass below. The ridge road runs up between the feed
// store and the fire hall (x 18-20). West: the parsonage road (by day). East: the lane to the Moss place.
function buildCrossroads(){const N=isNight(),M=blank('crossroads','BELLWETHER',40,22,'g');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,40,8);lay(M,0,8,40,1,',');lay(M,0,9,40,3,'a');lay(M,0,12,40,1,'e');
 put(M,'skyline',0,0,40,3,{walk:1});
 put(M,'feed',1,3,10,5,{walk:1,door:5});M.O['5,7']=look(N?TEXT.feedShut:TEXT.feedSign);M.O['3,7']=M.O['8,7']=look(TEXT.feedSign);
 put(M,'firehall',22,3,9,5,{walk:1});lookAll(M,row(22,7,9),TEXT.fireHall);M.O['25,7']=M.O['26,7']=M.O['27,7']=look(N?TEXT.fireHall:TEXT.truck);
 put(M,'cafe',32,3,8,5,{walk:1,door:35});M.O['33,7']=look(N?TEXT.cafeNight:TEXT.cafe);
 M.O['35,7']={name:'MAYHAW CAFÉ',look:N?TEXT.cafeNight:TEXT.cafe,opts:()=>isNight()?[]:[{label:TEXT.pieOpt,run:restPie}]};
 // the ridge road up the hill
 lay(M,18,0,3,8,'r');put(M,'ridgeroad',18,0,3,8,{walk:1});
 M.warps['18,0']=M.warps['19,0']=M.warps['20,0']=()=>goTo('ridge',14,20,'up');
 put(M,'churchsign',16,7);M.O['16,7']=look(TEXT.churchSign);
 trees(M,'redbud',[[12,6],[15,5,1]]);trees(M,'dogwood',[[11,4],[14,3]]);
 put(M,'pump',38,8);M.O['38,8']=look(TEXT.pump);
 put(M,'lamp',21,8);put(M,'lamp',10,12);put(M,'lamp',30,12);
 // the crew's van on the shoulder, and a parked pickup by day (Local chief: the fire truck parks behind the van)
 put(M,'van',13,12,3,1);[13,14,15].forEach(x=>M.O[x+',12']={id:'van',name:'VAN',look:TEXT.van,opts:()=>vanOpts()});
 if(!N){put(M,'car',33,12,3,1,{tint:'#5a6a7a',pickup:1});lookAll(M,row(33,12,3),TEXT.pickup)}
 if(G.flags.chief){put(M,'car',9,12,3,1,{tint:'#c0302a'});lookAll(M,row(9,12,3),TEXT.truck)}
 // south side: the town sign, a bench, a mailbox, trees in bloom
 put(M,'townsign',4,14,3,1);lookAll(M,row(4,14,3),TEXT.townSign);put(M,'bench',22,14,2,1);lookAll(M,['22,14','23,14'],TEXT.bench);
 put(M,'mailbox',27,13);M.O['27,13']=look(TEXT.mailbox);
 trees(M,'dogwood',[[1,17,1],[10,19],[17,16,1],[26,19],[37,16,1]]);trees(M,'redbud',[[7,16],[14,20],[21,18,1],[31,17],[34,20]]);
 // west: the parsonage road (day only); east: the lane to the Moss place
 if(N)bounceDir(M,['0,9','0,10','0,11'],ph()===3?TEXT.parsonGone:TEXT.parsonNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('parsonage',24,10,'left');
 M.warps['39,9']=M.warps['39,10']=M.warps['39,11']=()=>goTo('mosslane',1,11,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'verna',x:6,y:8,dir:'down'},{id:'dale',x:26,y:8,dir:'down'},{id:'f1',x:34,y:8,dir:'left',talkAs:'crowd'},{id:'tanner',x:9,y:13,dir:'up'});
 else if(ph()===2)NP.push({id:'verna',x:7,y:8,dir:'down'},{id:'dale',x:28,y:8,dir:'left'},{id:'f2',x:36,y:8,dir:'down',talkAs:'crowd'});
 else NP.push({id:'dale',x:24,y:8,dir:'down'});
 M.npcs=folkOf(NP);
 return M}

// ---- THE RIDGE: Little Zion's front, its gravel lot, the road down, the path round to the graveyard (30 x 22) ----
// The church stands on rows 1-9 (x 9-20), its steeple rising into the sky rows, the double doors at x 14-15, row 9.
function buildRidge(){const N=isNight(),M=blank('ridge','LITTLE ZION',30,22,'g');M.alpha=.88;M.warm='#ffd08a';
 put(M,'church',9,0,12,10,{walk:1});block(M,9,0,12,10);door(M,14,9,'vestibule',5,6,'up');door(M,15,9,'vestibule',6,6,'up');
 lookAll(M,['11,9','12,9','17,9','18,9'],N?TEXT.churchNight:TEXT.church);
 lay(M,4,10,22,5,'e');lay(M,14,15,2,7,'r');lay(M,21,6,9,4,'z');lay(M,21,10,4,1,'z');
 put(M,'nameboard',5,11,3,1);lookAll(M,row(5,11,3),TEXT.nameBoard);
 put(M,'lamp',8,10);
 if(ph()<3){put(M,'car',20,12,3,1,{tint:'#8a3a2e',pickup:1});lookAll(M,row(20,12,3),TEXT.pickup)}
 if(ph()===1){put(M,'car',5,13,3,1,{tint:'#3a5a7a'});put(M,'car',22,14,3,1,{tint:'#d8d4c8'});lookAll(M,row(5,13,3).concat(row(22,14,3)),TEXT.pickup)}
 trees(M,'dogwood',[[3,4,1],[25,2,1],[1,12],[27,13,1],[4,19],[24,18]]);trees(M,'redbud',[[6,2],[22,3],[8,17,1],[20,19,1],[11,20],[18,16]]);
 put(M,'cedar',27,5);M.O['27,5']=look(TEXT.cedar);
 // the road down to the crossroads; the path east round to the graveyard
 M.warps['14,21']=M.warps['15,21']=()=>goTo('crossroads',19,1,'down');
 M.warps['29,7']=M.warps['29,8']=()=>goTo('graveyard',1,8,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'deacon',x:17,y:11,dir:'down'});
 else if(ph()===1)NP.push({id:'f3',x:12,y:11,dir:'up',talkAs:'service'},{id:'f4',x:18,y:12,dir:'up',talkAs:'service'});
 else if(ph()===2){if(!G.flags.pti)NP.push({id:'tanner',x:16,y:10,dir:'down'});NP.push({id:'f1',x:8,y:13,dir:'right',talkAs:'kids'},{id:'f2',x:23,y:12,dir:'left',talkAs:'kids'})}
 M.npcs=folkOf(NP);
 M.arrive=ridgeArrive;
 return M}

// ---- THE GRAVEYARD behind Little Zion: the church's back wall and back door across the top, headstones old and new, an
// old cedar, a low stone wall along the bottom with its iron gate, and a footpath down to the crossroads (30 x 20) ----
// Old stones lie toward the church, new ones toward the gate. The old row (y 5-7) is the 1911 row; the stone at (12, 6)
// is the hidden one (High only).
const GRAVES=[[3,6,'old'],[6,5,'old'],[9,7,'cross'],[12,6,'old'],[21,6,'old'],[24,7,'round'],[27,6,'old'],
 [4,9,'round'],[7,10,'cross'],[10,10,'round'],[19,9,'round'],[22,10,'flat'],[26,10,'round'],
 [3,13,'flat'],[6,13,'round'],[10,13,'flat'],[19,13,'round'],[22,13,'flat'],[25,13,'cross'],[28,13,'flat']];
function buildGraveyard(){const N=isNight(),M=blank('graveyard','THE GRAVEYARD',30,20,'g');M.alpha=.88;M.warm='#ffd08a';
 put(M,'churchback',9,0,12,5,{walk:1});block(M,0,0,30,5);
 lay(M,0,7,3,3,'z');lay(M,3,8,13,1,'z');lay(M,14,5,2,13,'z');lay(M,16,5,2,1,'z');lay(M,14,17,2,3,'z');
 GRAVES.forEach(([x,y,k],i)=>{put(M,'stone',x,y,1,1,{kind:k,v:i%3});M.O[x+','+y]=k==='old'?stoneSpot():look(TEXT.grave)});
 M.O['12,6']={hidden:'mushrooms',name:'THE OLD STONE',look:readNewStone,used:()=>has('newstone')};
 put(M,'cedar',23,3,1,1,{big:1});
 M.O['23,4']={name:'CEDAR',look:TEXT.cedar,opts:[{use:'sweep',label:TEXT.cedarOpt,once:'cedar',ok:async()=>{await said(TEXT.cedarSweep);await pickup('shrooms');checkpoint()},fail:()=>said('Needles and cones. Nothing.')}]};
 trees(M,'dogwood',[[1,3],[28,4,1]]);trees(M,'redbud',[[2,16],[27,16,1]]);
 // the low wall along row 17, the gate in it, stone corners at the ends
 put(M,'stonewall',0,17,30,1);lookAll(M,row(0,17,30),TEXT.wall);
 put(M,'gate',14,17,2,1,{walk:1,open:!N});block(M,14,17,2,1);open(M,14,17);open(M,15,17);M.O['13,17']=M.O['16,17']=look(TEXT.gate);
 // the back door (17, 4) and the footpath down (through the gate) are shift exits; the side path west goes back to the ridge
 shiftExits(M,'graveyard');
 M.warps['0,7']=M.warps['0,8']=M.warps['0,9']=()=>goTo('ridge',28,8,'left');
 M.npcs=folkOf(ph()===2?[{id:'deacon',x:11,y:11,dir:'left'}]:[]);
 return M}

// ---- interiors: the back wall three tiles tall, the door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.86;M.warm='#ffd08a';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}
// day 2: Wade Bell's men stand in front of the sanctuary doors until they're talked down or fought
const wadeHere=()=>ph()===2&&!G.flags.wade;
function buildVestibule(){const M=room('vestibule','VESTIBULE',12,8,'w');
 open(M,5,2);open(M,6,2);M.warps['5,2']=M.warps['6,2']=wadeHere()?async()=>{G.dir='down';await stepBack();await wadeScene()}:()=>goTo('sanctuary',7,12,'up');
 open(M,0,5);M.warps['0,5']=()=>goTo('fellowship',14,5,'left');M.O['0,4']=look('Stairs down to the fellowship hall.');
 put(M,'bellrope',9,0,1,3,{walk:1});M.O['9,2']=look(TEXT.bellRope);
 put(M,'hooks',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.hooks);
 put(M,'guestbook',8,4);M.O['8,4']=look(TEXT.guestBook);put(M,'rack',3,4);M.O['3,4']=look(TEXT.bulletins);
 put(M,'lilies',9,6,2,1);lookAll(M,['9,6','10,6'],TEXT.lilies);
 door(M,5,7,'ridge',14,10,'down');door(M,6,7,'ridge',15,10,'down');
 const NP=[];
 if(wadeHere())NP.push({id:'wade',x:5,y:3,dir:'down',talkAs:'wadeTalk',gate:true},{id:'ronnie',x:6,y:3,dir:'down',talkAs:'wadeTalk',gate:true},{id:'jimmy',x:7,y:4,dir:'left',talkAs:'wadeTalk'},{id:'deacon',x:2,y:5,dir:'right',talkAs:'wadeTalk'});
 M.npcs=NP.map(n=>folk(n,n.talkAs==='wadeTalk'?wadeScene:TALK[n.id]));
 M.arrive=async()=>{if(wadeHere())await wadeScene()};
 return M}
// the sanctuary and the other church share one layout (spec 029, Art: the same building older): the platform and the
// pulpit at the top, the back door at (14, 2), two banks of pews either side of the aisle, the doors to the vestibule below
const PEWS=[6,8,10];
function pews(M,k,t){for(const y of PEWS){put(M,k,2,y,5,1);put(M,k,9,y,5,1);lookAll(M,row(2,y,5).concat(row(9,y,5)),t)}}
function buildSanctuary(){const N=isNight(),F=G.flags,M=room('sanctuary','SANCTUARY',16,14,'w',{alpha:.84});
 put(M,'platform',3,3,10,2,{walk:1});
 put(M,'pulpit',7,3,2,1);lookAll(M,['7,3','8,3'],TEXT.pulpit);put(M,'piano',3,3,2,1);lookAll(M,['3,3','4,3'],TEXT.piano);
 put(M,'hymnboard',11,0,2,3,{walk:1});lookAll(M,['11,2','12,2'],TEXT.hymnBoard);
 lookAll(M,['4,2','9,2'],TEXT.window);
 pews(M,'pew',TEXT.pew);put(M,'runner',7,5,2,8,{walk:1});
 // the back door: a wrong door (spec 026). Its way depends on the map's state (setDoor above)
 put(M,'backdoor',14,0,1,3,{walk:1,ajar:mapState('sanctuary')==='b'});shiftExits(M,'sanctuary');M.O['14,2']=backDoorSpot();
 door(M,7,13,'vestibule',5,3,'down');door(M,8,13,'vestibule',6,3,'down');
 const NP=[];
 if(ph()===0)NP.push({id:'pastor',x:9,y:5,dir:'down'},{id:'opal',x:3,y:5,dir:'up'});
 else if(ph()===1&&!F.svc)NP.push({id:'pastor',x:6,y:4,dir:'down'},{id:'opal',x:5,y:4,dir:'left'},{id:'darlene',x:3,y:7,dir:'up'},{id:'deacon',x:14,y:11,dir:'left'},
  {id:'f1',x:11,y:7,dir:'up',talkAs:'service'},{id:'f2',x:5,y:9,dir:'up',talkAs:'service'},{id:'f3',x:12,y:9,dir:'up',talkAs:'service'},{id:'f4',x:2,y:11,dir:'up',talkAs:'service'},{id:'tanner',x:10,y:11,dir:'up'});
 else if(ph()===1||ph()===3){NP.push({id:'darlene',x:13,y:5,dir:'up'});if(ph()===3&&calebSafe())NP.push({id:'caleb',x:12,y:5,dir:'up',talkAs:'calebHomeLine'})}
 M.npcs=NP.map(n=>folk(n,n.talkAs==='calebHomeLine'?()=>said('Caleb\'s asleep against his mama with his mouth open. He isn\'t singing.'):TALK[n.id]));
 M.arrive=sanctuaryArrive;
 return M}
// ---- THE OTHER CHURCH: the sanctuary's layout, older and unpainted, in pallid light; night only. Reached only through the
// back door. Night 1: the congregation of 1911 in the benches, the order of service on the pulpit. Night 2: the danger
// zone (Caleb at the organ, three roamers), the vestry door onto the room in Saguaro Wells, and the front doors open on
// the old ridge ----
const BEAT={headusher:[[1,5],[2,5],[3,5],[4,5],[5,5]],pewusher:[[1,7],[1,8],[1,9],[1,10],[1,11],[1,12]],widow:[[5,4],[6,4],[7,4],[8,4],[9,4],[10,4],[11,4]]};
function buildOther(){const F=G.flags,p=ph(),M=room('otherchurch','THE OTHER CHURCH',16,14,'o',{alpha:.8,light:'night',creep:'middle'});
 put(M,'platform',3,3,10,2,{walk:1,old:1});
 put(M,'oldpulpit',7,3,2,1);put(M,'organ',3,3,2,1);lookAll(M,['3,3','4,3'],TEXT.organ);
 [[0,6],[15,6],[0,10],[15,10]].forEach(([x,y])=>put(M,'oillamp',x,y,1,1,{walk:1}));lookAll(M,['4,2','9,2'],TEXT.oldWindow);
 M.O['0,6']=M.O['15,6']=M.O['0,10']=M.O['15,10']=look(TEXT.oldLamp);
 pews(M,'oldpew',TEXT.oldPew);
 put(M,'backdoor',14,0,1,3,{walk:1,old:1});shiftExits(M,'otherchurch');M.O['14,2']=look(TEXT.backDoor);
 // the vestry door (15, 8): a second wrong door, night 2 only (shut, it stays shut)
 put(M,'vestry',15,7,1,2,{walk:1,ajar:p===3&&F.vestry!=='shut'});
 if(p!==3){block(M,15,8);delete M.warps['15,8'];M.O['15,8']=look(TEXT.vestry1)}
 else{const go=M.warps['15,8'];M.warps['15,8']=async()=>{if(F.vestry==='shut'){await said(TEXT.vestryBounce);G.dir='left';await stepBack();return}await go()};M.O['15,8']=vestrySpot()}
 // the pulpit: night 1 the order of service (the ushers' fight), night 2 the church roll
 hotAll(M,['7,3','8,3'],p===3?rollSpot():orderSpot());
 open(M,7,13);open(M,8,13);
 if(p===3)M.warps['7,13']=M.warps['8,13']=()=>goTo('oldridge',9,12,'up');
 else bounceDir(M,['7,13','8,13'],TEXT.frontShut,'up');
 const NP=[];
 if(p===1)NP.push({id:'old1',x:3,y:7,dir:'up'},{id:'old2',x:10,y:7,dir:'up'},{id:'old3',x:5,y:9,dir:'up'},{id:'old4',x:12,y:9,dir:'up'},{id:'old2',x:2,y:11,dir:'up'},{id:'old1',x:11,y:11,dir:'up'});
 if(p===3&&!F.calebOut&&!F.calebLost)NP.push(folk({id:'caleb',x:3,y:4,dir:'up'},calebSpot()));
 M.npcs=NP.map(n=>n.talk?n:folk(n,()=>said(TEXT.oldSing)));
 if(p===3){
  M.roamers=[
   {id:'headusher',types:['headusher'],sprite:'headusher',name:'The head usher',skulls:2,tags:SING,path:BEAT.headusher,look:'The tallest usher, white gloves gone yellow, stands over the organ with its plate, keeping time with one finger.',guard:()=>freeCaleb('quick'),after:ocCheck},
   {id:'pewusher',types:['pewusher'],sprite:'usher',name:'The usher',skulls:1,tags:SING,path:BEAT.pewusher,look:'An usher walks the left-hand wall, slow, holding out its plate to empty benches.',guard:openBox,after:ocCheck},
   {id:'widow',types:['widow'],sprite:'widow',name:'The widow',skulls:1,tags:SING,path:BEAT.widow,look:'A woman in mourning black walks the front of the platform under her veil, back and forth past the pulpit, singing.',guard:readRoll,after:ocCheck}];
  M.danger=true;
  hotAll(M,['2,10','2,11'],{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:otherchurch']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:otherchurch']})}
 M.arrive=otherArrive;
 return M}
// ---- A ROOM IN SAGUARO WELLS: behind the vestry door on night 2, a room on a care-home hall in Arizona at noon (12 x 8).
// Its own door to the hall won't open; the door you came through (west wall) always takes you back ----
function buildDesertRoom(){const F=G.flags,M=room('desertroom','SAGUARO WELLS',12,8,'n',{light:'day',creep:'middle'});
 shiftExits(M,'desertroom');M.O['0,4']=look('The door you came through. Grey boards and lamplight on the other side.');
 put(M,'hbed',2,3,2,2);lookAll(M,['2,5','3,5','4,3','4,4'],TEXT.drBed);
 put(M,'chairs',5,3);M.O['5,3']=look(TEXT.drChair);
 lookAll(M,['6,2','7,2','8,2'],TEXT.drWindow);put(M,'radio',8,3);M.O['8,3']=look(TEXT.drRadio);
 M.O['10,2']=look(TEXT.drCal);
 put(M,'medcart',10,4);M.O['10,4']={name:'MED CART',look:()=>said(G.fs.used['opt:cart']?TEXT.drCartDone:TEXT.drCart),opts:[{use:'sweep',label:'Search the drawers',once:'cart',ok:async()=>{await said(TEXT.drCartSweep);await pickup('firstaid');await pickup('painkillers');checkpoint()},fail:()=>said('Gauze, tape, a glove box. You\'re missing something.')}]};
 open(M,5,7);bounceDir(M,['5,7'],TEXT.drHall,'up');
 M.arrive=async()=>{if(!F.dr){F.dr=1;await play(TEXT.drArrive);checkpoint()}};
 return M}
function buildFellowship(){const M=room('fellowship','FELLOWSHIP HALL',16,10,'n',{alpha:.84});
 open(M,15,5);M.warps['15,5']=()=>goTo('vestibule',1,5,'right');M.O['15,4']=look('Stairs up to the vestibule.');
 open(M,0,5);M.warps['0,5']=()=>goTo('churchkitchen',8,5,'left');M.O['0,4']=look('The kitchen door, propped open with a brick.');
 put(M,'longtable',3,5,4,1);lookAll(M,row(3,5,4),TEXT.longTable);put(M,'longtable',9,5,4,1);lookAll(M,row(9,5,4),TEXT.longTable);
 put(M,'chairs',3,7,4,1);put(M,'chairs',9,7,4,1);lookAll(M,row(3,7,4).concat(row(9,7,4)),TEXT.chairs);
 put(M,'poster',6,0,2,3,{walk:1});lookAll(M,['6,2','7,2'],TEXT.eggPoster);put(M,'baskets',12,3,2,1);lookAll(M,['12,3','13,3'],TEXT.baskets);
 put(M,'urn',2,3);M.O['2,3']=look(TEXT.urn);
 put(M,'handbells',9,3,2,1);hotAll(M,['9,3','10,3'],{name:'HANDBELLS',look:TEXT.bellTable,opts:[{label:TEXT.bellOpt,once:'bell',run:async()=>{await said(TEXT.bellDo);await pickup('handbell');checkpoint()}}]});
 M.npcs=folkOf(ph()===2?[{id:'f1',x:8,y:6,dir:'down',talkAs:'crowd'}]:[]);return M}
function buildChurchKitchen(){const M=room('churchkitchen','CHURCH KITCHEN',10,8,'v');
 open(M,9,5);M.warps['9,5']=()=>goTo('fellowship',1,5,'right');
 put(M,'stove',1,3);M.O['1,3']={name:'STOVE',look:TEXT.stove,opts:()=>holderOf('side')?[{label:TEXT.burnOpt,run:burnSide}]:[]};
 put(M,'sink',2,3);M.O['2,3']=look(TEXT.sink);put(M,'fridge',8,3);M.O['8,3']=look(TEXT.fridge);
 put(M,'eggcounter',3,5,3,1);lookAll(M,row(3,5,3),TEXT.eggs);put(M,'urn',4,3);M.O['4,3']=look(TEXT.urn);
 M.npcs=folkOf(ph()===2?[{id:'opal',x:6,y:4,dir:'left'},{id:'f2',x:2,y:6,dir:'up',talkAs:'crowd'}]:[]);return M}

// ---- THE MOSS PLACE: the house with its porch, the yard and clothesline, the lane (28 x 18) ----
function buildMossLane(){const M=blank('mosslane','MOSS PLACE',28,18,'g');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,28,2);put(M,'skyline',0,0,28,2,{walk:1});
 put(M,'mosshouse',7,2,9,7,{walk:1,door:11});block(M,7,2,9,7);door(M,11,8,'mosskitchen',5,6,'up');M.O['9,8']=M.O['14,8']=look(TEXT.mossHouse);
 lay(M,0,11,28,2,'r');lay(M,11,9,1,2,'z');lay(M,17,7,3,4,'r');
 put(M,'car',17,8,3,1,{tint:'#3a5a7a',pickup:1});lookAll(M,row(17,8,3),TEXT.mossTruck);
 put(M,'clothesline',20,5,5,1);lookAll(M,row(20,5,5),TEXT.clothes);
 put(M,'mailbox',13,10);M.O['13,10']=look(TEXT.mailbox);
 trees(M,'redbud',[[4,5,1],[26,8],[2,15],[19,16,1]]);trees(M,'dogwood',[[23,2,1],[1,9],[9,15],[25,15,1]]);
 M.warps['0,11']=M.warps['0,12']=()=>goTo('crossroads',38,10,'left');
 bounceDir(M,['27,11','27,12'],TEXT.county,'left');
 M.npcs=folkOf(ph()===0?[{id:'darlene',x:12,y:9,dir:'down'}]:[]);
 return M}
function buildMossKitchen(){const M=room('mosskitchen','MOSS KITCHEN',12,8,'n');
 put(M,'stove',1,3);M.O['1,3']=look(TEXT.stove);put(M,'sink',2,3);M.O['2,3']=look(TEXT.sink);put(M,'fridge',10,3);M.O['10,3']=look(TEXT.mossFridge);
 put(M,'table',4,4,3,1);lookAll(M,row(4,4,3),TEXT.mossTable);put(M,'cap',8,0,1,3,{walk:1});M.O['8,2']=look(TEXT.cap);
 put(M,'calendar',6,0,1,3,{walk:1});M.O['6,2']=look(TEXT.calendar);put(M,'radio',3,3);M.O['3,3']=look(TEXT.radio);
 // the family Bible: the Moss story without anyone telling it
 put(M,'shelf',1,5,2,1);hotAll(M,['1,5','2,5'],{name:'SHELF',look:TEXT.bibleShelf,opts:()=>has('moss')?[]:[{use:'sweep',label:TEXT.bibleOpt,ok:async()=>{await play(TEXT.bibleSweep);clue('moss',TEXT.cMoss);checkpoint()},fail:()=>said('Cookbooks. Recipes in the margins. You\'re looking in the wrong book.')}]});
 M.npcs=folkOf(ph()===2?[{id:'darlene',x:8,y:5,dir:'left'}]:[]);
 door(M,5,7,'mosslane',11,9,'down');return M}

// ---- THE PARSONAGE, by day only: a brick house, a new garden, the road back east (26 x 16) ----
function buildParsonage(){const M=blank('parsonage','THE PARSONAGE',26,16,'g','day');M.alpha=.86;M.warm='#ffd08a';
 block(M,0,0,26,2);put(M,'skyline',0,0,26,2,{walk:1});
 put(M,'parsonhouse',5,2,11,6,{walk:1,door:10});block(M,5,2,11,6);door(M,10,7,'study',5,6,'up');M.O['7,7']=M.O['13,7']=look(TEXT.parsonage);
 lay(M,10,8,1,2,'z');lay(M,0,10,26,2,'r');lay(M,17,6,3,4,'e');
 put(M,'car',17,7,3,1,{tint:'#d8d4c8'});lookAll(M,row(17,7,3),TEXT.parsonCar);
 put(M,'garden',2,13,6,2);lookAll(M,row(2,13,6).concat(row(2,14,6)),TEXT.garden);put(M,'mailbox',12,9);M.O['12,9']=look(TEXT.mailbox);
 trees(M,'dogwood',[[2,4,1],[21,3,1],[11,14],[23,13]]);trees(M,'redbud',[[18,14,1],[24,7]]);
 M.warps['25,10']=M.warps['25,11']=()=>goTo('crossroads',1,10,'right');
 bounceDir(M,['0,10','0,11'],TEXT.county,'right');
 return M}
function buildStudy(){const M=room('study','PASTOR\'S STUDY',12,8,'w',{light:'day'});
 put(M,'books',1,0,4,3,{walk:1});lookAll(M,row(1,2,4),TEXT.books);put(M,'diploma',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.diploma);
 put(M,'desk',7,4,2,1);hotAll(M,['7,4','8,4'],deskSpot());put(M,'shelf',1,5,2,1);hotAll(M,['1,5','2,5'],histSpot());
 M.npcs=folkOf(ph()===2?[{id:'pastor',x:9,y:5,dir:'left'}]:[]);
 door(M,5,7,'parsonage',10,8,'down');return M}

// ---- THE OLD RIDGE: night 2, the finale area (20 x 14). The ridge on the far side, the hour before sunrise, Easter 1911:
// the congregation standing among plank benches facing east, a pallid band coming up over the hills, a plank lectern and
// the Precentor beating time. Two rows in front of him (row 6, x 8-11) and talking to him ask Go in / Not yet. The benches
// and the way back are reached without crossing that row ----
function buildOldRidge(){const F=G.flags,M=blank('oldridge','THE OLD RIDGE',20,14,'g','night');M.alpha=.7;M.warm='#f4eebc';M.creep='middle';
 M.art=Object.assign(Object.create(window.SSA),{folk:(id,dir,bl,MM)=>id==='precentor'&&window.SSB?SSB.mapSprite(bl):SSA.folk(id,dir,bl,MM)});
 block(M,0,0,20,3);put(M,'farsky',0,0,20,3,{walk:1});
 put(M,'oldpulpit',9,3);M.O['9,3']=look(TEXT.lectern);
 for(const y of[8,10]){put(M,'oldpew',2,y,5,1);put(M,'oldpew',13,y,5,1);lookAll(M,row(2,y,5).concat(row(13,y,5)),TEXT.plank)}
 const NP=[];
 if(!F.boss){NP.push(folk({id:'precentor',x:10,y:4,dir:'down'},bossAsk));
  [[3,7,'old1'],[6,7,'old3'],[14,7,'old2'],[16,7,'old4'],[4,9,'old2'],[15,9,'old1'],[3,11,'old4'],[16,11,'old3']].forEach(([x,y,id])=>NP.push(folk({id,x,y,dir:'up'},()=>said(TEXT.oldRidge))))}
 if(!F.boss&&!sideTaken()&&late())NP.push(folk({id:'pastor',x:12,y:12,dir:'up'},()=>said(TEXT.pastorRidge)));
 M.npcs=NP;
 M.warps['9,13']=M.warps['10,13']=async()=>{const r=await ask('',TEXT.outQ,TEXT.outOpts);if(r===0)await goTo('otherchurch',7,12,'up');else{G.dir='up';await stepBack()}};
 M.onStep=async()=>{if(!F.boss&&G.y===6&&G.x>=8&&G.x<=11){held=[];await bossAsk()}};
 M.arrive=ridgeFinaleArrive;
 return M}
const MAPS={crossroads:buildCrossroads,ridge:buildRidge,graveyard:buildGraveyard,vestibule:buildVestibule,sanctuary:buildSanctuary,otherchurch:buildOther,desertroom:buildDesertRoom,
 fellowship:buildFellowship,churchkitchen:buildChurchKitchen,mosslane:buildMossLane,mosskitchen:buildMossKitchen,parsonage:buildParsonage,study:buildStudy,oldridge:buildOldRidge};

// ================= THE WRONG DOORS (spec 026) =================
// The sanctuary's back door: state 'a' (by day) onto the graveyard, state 'b' (at night) onto the other church; the first
// trip through is the case's shift horror. The other church's back door is the way back: through it you come out where
// you went in. On night 2 the other church's vestry door is a second wrong door, onto a room in Saguaro Wells; its own
// west door takes you back. The graveyard's back door and gate are listed too (plain exits), so the never-stranded check
// walks the real map. Hub: the crossroads, where the van is; the old ridge is the last goal.
const SHIFTS={states:{sanctuary:['a','b']},hub:'crossroads',goals:['crossroads','oldridge'],
 links:[['crossroads','ridge'],['ridge','vestibule'],['vestibule','sanctuary'],['vestibule','fellowship'],['fellowship','churchkitchen'],['ridge','graveyard'],
  ['crossroads','mosslane'],['mosslane','mosskitchen'],['crossroads','parsonage'],['parsonage','study'],['otherchurch','oldridge']],
 exits:{
  sanctuary:{'14,2':{to:'graveyard',x:17,y:5,dir:'down',states:{b:{to:'otherchurch',x:14,y:3,dir:'down',wrong:true,notice:'door'}}}},
  otherchurch:{'14,2':{back:true,to:'sanctuary',x:14,y:3,dir:'down'},'15,8':{to:'desertroom',x:1,y:5,dir:'right',wrong:true}},
  desertroom:{'0,5':{back:true,to:'otherchurch',x:14,y:8,dir:'left'}},
  graveyard:{'17,4':{to:'sanctuary',x:14,y:3,dir:'down'},'14,19':{to:'crossroads',x:19,y:1,dir:'down'},'15,19':{to:'crossroads',x:20,y:1,dir:'down'}}}};

// ================= THE VAN AND THE DAY =================
function vanOpts(){const p=ph();
 if(p===0)return[{label:TEXT.vanOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'ridge',15,12,'up')}];
 if(p===1)return[{label:TEXT.vanOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'crossroads',14,13,'up',1)}];
 if(p===2)return[{label:TEXT.vanOpt.court,run:courthouse},{label:TEXT.vanOpt.wait2,run:waitNight2}];
 return[]}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setDoor();await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'ridge',15,12,'up')}
// resting costs time: the soft clock (spec 029)
async function restPie(){await fade(1);await play(TEXT.pie);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the van's radio as day 2 turns. Right needs (`moss` or `order`) and (`hymn` or `dare`); the half answer
// needs `stones` or `paper`. A wrong answer costs time and the other church's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('moss')||has('order'))&&(has('hymn')||has('dare'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&(has('stones')||has('paper'))){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE RIDGE, THE CHURCH, THE DOOR =================
async function ridgeArrive(){const F=G.flags,p=ph();
 // the cameo (an arc touch, once): the Good Friday evening; a lead's first sighting ever rolls 0/1
 if(p===1&&!F.cameo){F.cameo=1;const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
  await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';if(!L.a[k]){L.a[k]=1;await horror(HORRORS.cameo,{who:[L]})}checkpoint()}
 if(p===3&&!F.n2r){F.n2r=1;await cut('n2r',()=>play(TEXT.n2ridge));checkpoint()}}
// night 1: the first time in, Miss Opal at the piano, then the Good Friday service and the door
async function sanctuaryArrive(){const F=G.flags;if(ph()!==1||F.svc)return;
 await cut('svc',async()=>{await play(TEXT.opalLine);await play(TEXT.svc)});
 F.svc=1;rebuild();checkpoint()}
function backDoorSpot(){const F=G.flags;
 return{name:'BACK DOOR',look:()=>said(isNight()?TEXT.backDoorNight:TEXT.backDoor),opts:()=>{if(has('voice')||ph()!==1||!F.svc)return[];const O=TEXT.voiceOpts;
  return[{use:'sample',label:O.sample,ok:()=>findVoice(TEXT.voiceDo),fail:()=>said('Hiss, and your own breathing. The levels won\'t sit still.')},
   {use:'sweep',label:O.sweep,ok:()=>findVoice(TEXT.voiceSweep),fail:()=>said('Wind under the door. Maybe. You can\'t be sure.')},
   {item:'recorder',label:O.kit,run:()=>findVoice(TEXT.voiceDo)}]}}}
async function findVoice(lines){await play(lines);await horror(HORRORS.voice);clue('voice',TEXT.cVoice);checkpoint()}
// the other church: night 1 the congregation; night 2 the danger zone, read by On guard or Pathfinder
async function otherArrive(){const F=G.flags,p=ph();
 if(p===1&&!F.oc1){F.oc1=1;await cut('oc1',()=>play(TEXT.oc1));checkpoint()}
 if(p===3&&!F.n2){F.n2=1;await cut('n2',()=>play(TEXT.n2oc));
  if(F.deduce==='wrong'){await said(TEXT.n2wrong);for(const r of G.M.roamers||[]){const s=roamSt(r);s.st='alert';s.t=0}checkpoint();return}
  const L=lead();
  if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
   if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
  else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
   await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[14,3],[14,5],[14,7],[14,9],[14,11],[14,12],[11,12],[8,12]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
  checkpoint()}}
// anything on the far side is unseen: a Loud fight still rolls Luck, with no penalty
async function ocCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
// night 1: the order of service on the pulpit. Taking it starts the ushers' fight (2 skulls, 24 HP)
function orderSpot(){const F=G.flags;
 if(ph()!==1)return look(TEXT.oldPulpit);
 return{name:'PULPIT',look:()=>said(F.order?TEXT.orderDone:TEXT.orderLook),opts:()=>F.order?[]:[{label:TEXT.orderOpt,run:takeOrder}],used:()=>!!F.order}}
async function takeOrder(){const F=G.flags;if(F.order)return;
 // no checkpoint before the fight: a game over retries from before the paper was taken
 await play(TEXT.orderTake);
 const r=await battle(['usher','usher2'],{story:true,intro:TEXT.ushersIntro});if(r==='lose')return gameOver();
 clue('order',TEXT.cOrder);F.order=1;await play(TEXT.ushersDone);rebuild();checkpoint();await ocCheck()}
// night 2: the church roll on the pulpit (the widow walks past it); it makes Identify on the boss free
function rollSpot(){return{name:'PULPIT',look:TEXT.rollLook,opts:()=>has('roll')?[]:[{label:TEXT.rollOpt,run:readRoll}],used:()=>has('roll')}}
async function readRoll(){if(has('roll'))return;await play(TEXT.rollTake);clue('roll',TEXT.cRoll);checkpoint()}
async function openBox(){await lanternBox('otherchurch',['roadflare','firstaid','salt'],TEXT.boxLine);rebuild()}
// night 2: the vestry door, open a crack on a room in Saguaro Wells. Shut it (Craft, Occult or Melee) or leave it.
function vestrySpot(){const F=G.flags,O=TEXT.vestryOpts;
 return{name:'VESTRY DOOR',look:()=>said(F.vestry==='shut'?TEXT.vestryShut:TEXT.vestryLook),opts:()=>F.vestry==='shut'?[]:[
  {use:'fix',label:O.fix,ok:shutVestry,fail:()=>said(TEXT.vestryFail)},{use:'ward',label:O.ward,ok:shutVestry,fail:()=>said(TEXT.vestryFail)},{use:'force',label:O.force,ok:shutVestry,fail:()=>said(TEXT.vestryFail)}]}}
async function shutVestry(){G.flags.vestry='shut';await said(TEXT.vestryDo);rebuild();checkpoint()}
// night 2: Caleb at the organ. The right deduction gets him out with no roll; otherwise Empathy, Persuade, the handbell,
// or carrying him out still singing (time). Out, he goes back through the door to his mother.
function calebSpot(){const F=G.flags;
 return async()=>{await said(TEXT.calebLook);await horror(HORRORS.caleb);
  const O=TEXT.calebOpts,fail=()=>said(TEXT.calebFail),o=[];
  if(F.deduce==='right')o.push({label:O.quick,run:()=>freeCaleb('quick')});
  else o.push({use:'calm',label:O.calm,mod:momMod,ok:()=>freeCaleb('calm'),fail},{use:'talk',label:O.talk,mod:momMod,ok:()=>freeCaleb('calm'),fail},{item:'handbell',label:O.bell,run:()=>freeCaleb('bell')});
  o.push({label:O.carry,run:()=>freeCaleb('carry')});
  await hotspot({name:'CALEB',opts:o},'caleb')}}
const calebSafe=()=>!!G.flags.calebOut&&!G.flags.calebLost;
async function freeCaleb(how){const F=G.flags;if(F.calebOut||F.calebLost)return;
 await horror(HORRORS.caleb);F.calebOut=1;
 if(how==='carry'){addClock();await play(TEXT.calebCarry)}else await play(how==='bell'?TEXT.calebBell:how==='calm'?TEXT.calebCalm:TEXT.calebQuick);
 await fade(1);goMap('sanctuary',14,4,'down');checkpoint();await fade(0);await play(TEXT.calebHome);checkpoint()}

// ================= THE GRAVEYARD, THE STUDY, THE COURTHOUSE =================
function stoneSpot(){const O=TEXT.stonesOpts;
 return{name:'OLD STONE',look:TEXT.graveOld,opts:()=>has('stones')?[]:[
  {use:'records',label:O.records,ok:()=>findStones(TEXT.stonesRec),fail:()=>said('Lichen and weather. The letters are too soft to read.')},
  {use:'sweep',label:O.sweep,ok:()=>findStones(TEXT.stonesSweep),fail:()=>said('You lose count among the cedars. You\'d have to start over.')}]}}
async function findStones(lines){await play(lines);clue('stones',TEXT.cStones);checkpoint()}
// the hidden hotspot (Mushrooms): the stone at (12, 6) isn't old
async function readNewStone(){await play(TEXT.newLook);await horror(HORRORS.newstone);if(!has('newstone')){clue('newstone',TEXT.cNewstone);checkpoint()}}
// the pastor's study by day. Day 1 he's at the church: searching it is seen from across the road (overstepping).
async function studySeen(){const F=G.flags;if(ph()!==0||F.studySeen)return;F.studySeen=1;await said(TEXT.studySeen);checkpoint();await overstepHere('seen')}
function deskSpot(){const F=G.flags;
 return{name:'DESK',look:()=>said(F.book?TEXT.deskDone:TEXT.desk),opts:()=>{
  if(F.book||ph()!==0)return[];
  return[{use:'sweep',label:'Search the desk',ok:async()=>{await play(TEXT.deskSweep);await takeBook();await studySeen()},fail:async()=>{await said('Sermon pages, a stapler, a bowl of peppermints. Nothing.');await studySeen()}}]}}}
function histSpot(){
 return{name:'SHELF',look:TEXT.books,opts:()=>has('paper')?[]:[{use:'sweep',label:TEXT.histOpt,ok:async()=>{await play(TEXT.histSweep);clue('paper',TEXT.cPaper);checkpoint();await studySeen()},fail:async()=>{await said('Commentaries. A lot of commentaries.');await studySeen()}}]}}
async function takeBook(){const F=G.flags;if(F.book)return;F.book=1;clue('tunebook',TEXT.cTunebook);await pickup('tunebook');checkpoint()}
// day 2: the county seat, from the van (Local chief: the courthouse wants paperwork)
async function courthouse(){
 const got=async lines=>{await play(lines);clue('paper',TEXT.cPaper);checkpoint()};
 if(has('paper')){await said(TEXT.courtDone);return}
 await fade(1);await said(TEXT.court);
 const O=TEXT.courtOpts,o=[];
 if(chief()){await said(TEXT.courtChief);o.push({use:'paper',label:O.paper,ok:()=>got(TEXT.courtPaper),fail:()=>said('The clerk looks at your form, and at you, and goes to lunch.')})}
 else o.push({use:'records',label:O.records,ok:()=>got(TEXT.courtRec),fail:()=>said('Reel after reel. The machine eats your quarters and your afternoon.')},
  {use:'paper',label:O.paper,ok:()=>got(TEXT.courtPaper),fail:()=>said('The clerk says the inquest file\'s at another office. It isn\'t.')},
  {label:O.long,run:async()=>{addClock();await got(TEXT.courtLong)}});
 o.push({label:O.leave,run:async()=>{}});
 await hotspot({name:'COURTHOUSE',opts:o},'court',{scene:true});
 await fade(0)}
// the page to the church kitchen's gas burner (a fire in the case: the side's burned mark)
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-sunrise-service.side-burned');await play(TEXT.burnDo);checkpoint()}

// ================= DAY 2: WADE BELL'S MEN, THE MOMENTS =================
// the human story fight (2 skulls), stopped by Persuade's Lean on them, Empathy's Calm (talk to the deacon) or a Read
async function wadeScene(){const F=G.flags;if(!wadeHere())return;
 await cut('wade',()=>play(TEXT.wadeQ));
 const talked=async lines=>{F.wade='talked';await play(lines);rebuild();checkpoint()};
 const O=TEXT.wadeOpts,lose=async()=>{await said(TEXT.wadeFail);await fightWade()};
 await hotspot({name:'THE MEN',opts:[
  {use:'lean',label:O.lean,ok:()=>talked(TEXT.wadeLean),fail:lose},
  {use:'calm',label:O.calm,ok:()=>talked(TEXT.wadeCalm),fail:lose},
  {use:'read',label:O.read,mod:-10,ok:()=>talked(TEXT.wadeRead),fail:lose},
  {label:O.fight,run:fightWade},
  {label:O.leave,run:async()=>{await goTo('ridge',14,10,'down')}}]},'wade',{scene:true});
 if(!F.wade&&G.map==='vestibule')await goTo('ridge',14,10,'down')}
async function fightWade(){const F=G.flags;
 EN.wade.acts=EN.ronnie.acts=EN.jimmy.acts={hit:runOrHit};
 const r=await battle(['wade','ronnie','jimmy'],{story:true,intro:TEXT.wadeIntro});if(r==='lose')return gameOver();
 F.wade='fought';await play(TEXT.wadeDone);rebuild();checkpoint();await overstepHere('seen')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}
// the Faith moment (day 2, the study): only if the vestibule was settled by talk or never met
const faithHere=()=>ph()===2&&G.flags.wade!=='fought'&&!G.flags.faith;
async function faithMoment(){const F=G.flags,m=holdersOf('Faith')[0]||lead();
 F.faith=1;F.reached=1;await playM(TEXT.faithDo,m);for(const c of holdersOf('Faith'))await motivate(c);
 await takeBook();await takeSide();rebuild();checkpoint()}
async function takeSide(){const F=G.flags;if(F.side)return;F.side='taken';await pickup('side');checkpoint()}
// the Protect the innocent moment (day 2, Tanner on the church steps during the egg hunt): it costs time
async function ptiMoment(){const F=G.flags,m=holdersOf('Protect the innocent')[0]||lead();
 const r=await askNotYet(TEXT.ptiQ,[TEXT.ptiOpt,'Not yet']);if(r!==0)return;
 F.pti=1;addClock();await playM(TEXT.ptiDo,m);clue('hymn',TEXT.cHymn);clue('dare',TEXT.cDare);
 for(const c of holdersOf('Protect the innocent'))await motivate(c);rebuild();checkpoint()}

// ---- the people ----
async function talkPastor(){const F=G.flags,p=ph(),P=TEXT.pastor;if(!F.reached)await trigger('liar');  // he's hiding the page: a Paranoia trigger until he's reached
 if(!F.pas1){F.pas1=1;await play(P.first)}else if(F.reached)return play(P.reached);else await play(p===2?P.day2:P.day1);
 if(p===2&&faithHere()){await said(TEXT.faithQ);const r=await choose([TEXT.faithOpt,'Not now'],{cancel:true,title:'PASTOR JUDD'});if(r===0)return faithMoment()}
 const O=TEXT.pastorOpts;
 await hotspot({name:'PASTOR JUDD',opts:()=>{const o=[];
  if(!F.book){const give=async()=>{await play(TEXT.bookTell);await takeBook()};o.push({use:'talk',label:O.book,ok:give,fail:()=>said(TEXT.bookNo)},{use:'read',label:O.book,ok:give,fail:()=>said(TEXT.bookNo)})}
  if(!F.side&&has('newstone'))o.push({label:O.stone,run:async()=>{await play(TEXT.sideStone);await takeSide()}});
  else if(!F.side&&has('tunebook')){const give=async()=>{await play(TEXT.sideAsk);await takeSide()};o.push({use:'read',label:O.side,mod:-10,ok:give,fail:()=>play(TEXT.sideNo)},{use:'talk',label:O.side,mod:-10,ok:give,fail:()=>play(TEXT.sideNo)})}
  return o}},'pastor')}
async function talkDarlene(){const F=G.flags,p=ph(),D=TEXT.darlene;
 if(p===3)return play(calebSafe()?D.home:D.night2);
 if(p===1)await play(D.night1);
 else if(!F.dar1){F.dar1=1;await play(mirLost()&&!has('moss')?D.lost:D.first)}else await play(has('moss')?D.told:p===2?D.day2:D.first.slice(-1));
 if(has('moss'))return;
 const tell=async()=>{await play(TEXT.mossTell);clue('moss',TEXT.cMoss);checkpoint()};
 if(!mirLost()){await hotspot({name:'DARLENE',opts:[{label:TEXT.darOpts.ask,run:tell}]},'dar');return}
 // a Still Life mark: someone from that case called her at night, so she won't talk to strangers without a roll
 const O=TEXT.darOpts;
 await hotspot({name:'DARLENE',opts:[{use:'read',label:O.ask,mod:momMod,ok:tell,fail:()=>said(TEXT.darNo)},{use:'talk',label:O.ask,mod:momMod,ok:tell,fail:()=>said(TEXT.darNo)},
  {label:O.tell,run:async()=>{await play(TEXT.tellDo);await tell();await overstepHere('seen')}}]},'dar')}
async function talkTanner(){const F=G.flags,p=ph(),T_=TEXT.tanner;
 if(p===2&&!F.pti)return ptiMoment();
 if(has('dare'))return play(calebSafe()?T_.home:T_.told);
 await play(T_.day1);
 const give=async()=>{await play(TEXT.dareTell);clue('dare',TEXT.cDare);checkpoint()};
 await hotspot({name:'TANNER',opts:[{use:'read',label:TEXT.tanOpts.read,mod:momMod,ok:give,fail:()=>said(TEXT.tanNo)},{use:'talk',label:TEXT.tanOpts.talk,mod:momMod,ok:give,fail:()=>said(TEXT.tanNo)}]},'tan')}
async function talkOpal(){const F=G.flags,p=ph(),O=TEXT.opal;
 if(p===2&&noticed()&&!has('hymn'))await said(O.quiet);else await play(p===0?O.day1:p===1?O.night1:O.day2);
 if(p!==2||has('hymn'))return;
 const give=async()=>{await play(TEXT.hymnTell);clue('hymn',TEXT.cHymn);checkpoint()},mod=()=>noticed()?-10:0;
 await hotspot({name:'MISS OPAL',opts:[{use:'read',label:TEXT.opalOpt,mod,ok:give,fail:()=>said(TEXT.hymnNo)},{use:'talk',label:TEXT.opalOpt,mod,ok:give,fail:()=>said(TEXT.hymnNo)}]},'opal')}
async function talkDeacon(){const p=ph(),D=TEXT.deacon;await play(p===0?D.day1:p===1?D.night1:D.day2)}
async function talkVerna(){const F=G.flags;await play(TEXT.verna);if(F.morels)return;
 const get=async()=>{F.morels=1;await play(TEXT.morels);await pickup('shrooms');checkpoint()};
 const o=[{item:'cash',label:TEXT.vernaCash,run:get}];if(!noticed())o.unshift({use:'talk',label:TEXT.vernaOpt,ok:get,fail:()=>play(TEXT.morelNo)});
 await hotspot({name:'VERNA',opts:o},'verna')}
async function talkDale(){const p=ph(),D=TEXT.dale;if(isNight())return play(D.night);if(chief())return play(D.chief);await play(p===0?D.day1:D.day2)}
const TALK={pastor:talkPastor,darlene:talkDarlene,tanner:talkTanner,opal:talkOpal,deacon:talkDeacon,verna:talkVerna,dale:talkDale};

// ================= THE OLD RIDGE AND THE BOSS =================
async function ridgeFinaleArrive(){const F=G.flags;if(F.ridge)return;F.ridge=1;F.lateAt=late()?1:0;
 await cut('ridge',async()=>{await play(TEXT.ridge1);if(!sideTaken()&&late())await play(TEXT.ridgeLate)});
 await horror(HORRORS.ridge);rebuild();checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go in / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===6)StudioMove.place(G,G.x,7,'down')}
// The Precentor (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 62 HP; −8 if the pastor was reached,
// −8 if the tunebook is out of his hands, −6 if Caleb is out; Ghost Light's ending moves it a step (6) either way. The cut
// never passes 40% (Combat numbers). 55% to hit; the tuning fork (5), line out (2: one agent loses their next turn unless
// they pass POW × 5), the hymn (1: all, SAN 0/1). Phase 2 at half: +5% to hit, the chorus at everyone, and it mends 10
// unless the pastor was reached or the tunebook is out. From round 7, Caleb still on the far side is lost.
// The church roll (night 2), the new stone (High), or the right deduction make Identify free.
const BOSS_HP={base:62,reached:8,book:8,caleb:6,step:6,heal:10,lostAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(F.reached)await said(TEXT.bossReached);if(F.lateAt&&!sideTaken())await play(TEXT.bossLate);if(F.book)await said(TEXT.bossBook);if(!F.calebOut&&!F.calebLost)await said(TEXT.bossCaleb)});
 checkpoint();
 const E=EN.precentor,reached=!!F.reached,book=!!F.book,caleb=!!F.calebOut;
 E.moves=[['hit',5],['line',2],['hymn',1]];
 E.acts={hit:async e=>{await lostTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  line:async e=>{await lostTick();await lineOut(e)},
  hymn:async e=>{await lostTick();await bsay(TEXT.hymn,1200);await horror({spec:['0','1'],label:TEXT.hymn.replace(/\.$/,''),kind:'unnatural'})},
  chorus:async e=>{await lostTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{chorus:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(reached||book){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=ghostStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(reached?BOSS_HP.reached:0)+(book?BOSS_HP.book:0)+(caleb?BOSS_HP.caleb:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['precentor'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('roll')||has('newstone')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:precentor'))G.fs.ident.push('en:precentor');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// line out: one agent, POW × 5 bites it back, or they sing the line and lose their next turn
async function lineOut(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(TEXT.lineOut,1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.lineOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.lineFail,{t:t.name,'t@':t}),1300)}
// from round 7, Caleb still at the organ starts the last verse, and is lost (once a fight)
async function lostTick(){const F=G.flags;if(F.calebOut||F.calebLost||Bt.used.lost||Bt.round<BOSS_HP.lostAt)return;
 Bt.used.lost=1;F.calebLost=1;await bsay(TEXT.lost,1600);await horror(HORRORS.lost)}
window.ssBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents are a recording crew. A climb plays its line, then the step's scene: Noticed (Verna sells for
// cash only, Miss Opal's hymn takes −10), Dale Fite's fire truck behind the van (Local chief: the courthouse wants
// paperwork), Big Hat's call (Agency call), and the clean-up crew at the next area change. Miss Opal covers for the
// first climb once (the town intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('town')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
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
// worst: the sun's edge was up (the soft clock at 3 or more when the team came out on the old ridge) and the pastor still
// had his page. clean: the Precentor broken, Caleb home, the tunebook and the page out of the pastor's hands, the clock
// under 3, no agent lost this case, overstepping below Agency call. costly: any other way. (The case file says what each
// means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const calebSaved=()=>calebSafe()?1:0;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&!sideTaken())return'worst';
 return(calebSaved()&&sideTaken()&&F.book&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:calebSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,wade:F.wade||null,reached:!!F.reached,faith:!!F.faith,pti:!!F.pti,book:!!F.book,caleb:F.calebOut&&!F.calebLost?'out':F.calebLost?'lost':null,
   side:F.side||null,vestry:F.vestry==='shut'?'shut':'open',clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);
 // Caleb still on the far side when it goes, goes with it
 if(!F.calebOut&&!F.calebLost)F.calebLost=1;
 if(F.calebLost)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(calebSaved()?TEXT.dawnCaleb:TEXT.dawnCalebLost);
 if(label==='worst')await said(TEXT.dawnWorst);else await said(F.reached||sideTaken()?TEXT.dawnPastor:TEXT.dawnPastorNot);
 await said(TEXT.dawnOpal);
 // the Place mark (spec 025): the vestry door onto the room in Saguaro Wells, shut or left open
 setMark(F.vestry==='shut'?'s2-sunrise-service.door-shut':'s2-sunrise-service.door-open');
 G.rescued=calebSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays in the shut fireworks stand, the briefing's place. The clues the card counts, the boy on the far side, Big
// Hat's lines by ending and about the choices, the cover stories (2 with a skill, the weak Luck one, the easy one on a
// quiet clean case, Clean books'), and the lines after the tunebook and the page are bagged. Sorting the page sets its
// Evidence mark (debrief.js sorted).
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['dare','moss','stones','paper','tunebook','voice','order','hymn','roll','newstone'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.faith)out.push(DB.faith);if(c.pti)out.push(DB.tanner);if(c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.wade==='fought')out.push(DB.fought);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Fella you zip-tied in that vestibule says he\'s a deacon\'s son. He says it a lot.']],
 end:[TEXT.eggs],
 stories:[{name:DB.cistern,skill:'History',verb:'dig it up',pass:DB.cisternPass,get mod(){return has('paper')?10:0}},
  {name:DB.runaway,skill:'Persuade',verb:'sell it',pass:DB.runawayPass,get mod(){const f=G.db&&G.db.facts;return f&&f.saved?20:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',mod:30,pass:DB.easyPass},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{tunebook:[TEXT.filed],side:[TEXT.filedSide]},
 // the page's Evidence mark, by how it was sorted (hidden or bagged; burned is set at the church kitchen's burner)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-sunrise-service.side-hidden');else if(bagged.includes('side'))setMark('s2-sunrise-service.side-bagged')}
};

// ================= OPENING (Big Hat's briefing in the shut fireworks stand) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const sv=mirSaved(),ls=mirLost(),gb=markFrom('s2-ghost-light.end-clean')||markFrom('s2-ghost-light.end-worst');
  if(sv)await play([TEXT.briefMark.saved],{c:markCaseName(sv)});
  else if(ls)await play([TEXT.briefMark.lost],{c:markCaseName(ls)});
  else if(gb)await play([ghostStep()<0?TEXT.briefMark.ghostClean:TEXT.briefMark.ghostWorst],{c:markCaseName(gb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.SSA.stand});
 G.flags.ph=0;setDoor();G.mode='world';goMap('crossroads',14,13,'up');
 // Mireille heard the hymn's last verse in Still Life: the clue starts found, with its red thread
 if(mirSaved()){await play(TEXT.mireille);clueFromMark('s2-still-life.saved','hymn',TEXT.cHymn)}
 checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the briefing's edges: +10% History (the church) and +10% Occult (the door) all case (field.js asks the case through
// registerCase rollMod)
const rollMod=(m,skill)=>(skill==='History'&&intelOn('church')?10:0)+(skill==='Occult'&&intelOn('door')?10:0);
TEXT.cTunebook='Professor Dunmore\'s tunebook, found in the cornerstone at Christmas. Its last hymn\'s last verse is marked "Solo, at sunrise." The pastor taught the choir all of it but that.';

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (sunrise-service-art.js), the boss's (sunrise-service-battle-art.js), and Mireille's
// for her phone call (Still Life's art). sprite/spriteSize: battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets its ending, the page's fate (hidden, bagged or burned) and a Place mark (the vestry door shut or
// open); reads how Mireille left Still Life (a clue) and how Ghost Light ended (the boss). It plays start to finish with
// none of them.
registerCase({id:'sunrise-service',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.SSA&&window.SSA.stand},
 marks:{sets:[{id:'s2-sunrise-service.end-clean',ending:'clean'},{id:'s2-sunrise-service.end-costly',ending:'costly'},{id:'s2-sunrise-service.end-worst',ending:'worst'},
  's2-sunrise-service.side-hidden','s2-sunrise-service.side-bagged','s2-sunrise-service.side-burned','s2-sunrise-service.door-open','s2-sunrise-service.door-shut'],
  reads:['s2-still-life.saved','s2-still-life.lost','s2-ghost-light.end-clean','s2-ghost-light.end-worst']},
 shifts:SHIFTS,quiet:true,
 portraits:name=>window.SSA.portraits[name]||(name==='THE PRECENTOR'&&window.SSB?window.SSB.portrait:null)||(name==='MIREILLE'&&window.SLA?window.SLA.portraits.MIREILLE:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.SSB?SSB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.SSB?SSB.size(k):[24,24],
 backdrop:(p,o)=>window.SSB?SSB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
