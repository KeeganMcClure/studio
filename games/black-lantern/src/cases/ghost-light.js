// Black Lantern · cases/ghost-light.js
// CASE: Ghost Light (FILE 12), Ashby, a hill town of brick and maples in Pennsylvania, in October, around Ashby College and
// its Whitlow Theater (spec 033). Season 2, regular slot R6. A quiet case: the agents come as alumni back to donate to the
// theater.
// Part A (Dec 3, 2026): the card, every map (the quad with the chapel, the library steps, the coffee shop and the admin
// building; the Whitlow Theater's house and stage with its ghost light, the green room, the costume shop and the booth;
// Hale Hall, the cast's dorm, with its hallway and four students' rooms, each with an everyday and a changed state; Ashby's
// Main Street with the used bookstore, the diner and the inn; the college archives and the donor family's parlor, by day),
// the townsfolk on the map and in the dialog box, and Big Hat's own briefing place.
// Part B (Dec 3, 2026): the story, written from the secret case file (games/black-lantern/story/cases/ghost-light.md):
// the briefing, every scene, the clues and the deduction, the rooms' real triggers, the two story fights, the theater's
// danger zone on opening night, the finale area and its boss, the case's items, overstepping, the debrief, and the marks
// it sets and reads.
// Art is cases/ghost-light-art.js (window.GLA) and its battle art cases/ghost-light-battle-art.js (window.GLB), loaded
// right after this file. Needs engine.js, field.js, shifts.js and creep.js first. The whole file sits in one function so
// its names never meet another case's.
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. The quad, the Whitlow, the cast, Main Street. The inn moves the day on.',
  night1:'Night 1. The late rehearsal, then Hale Hall. The inn when you\'re done.',
  day2:'Day 2. {n} of 3 clues. The archives, the bookstore, the Brandt house, the director.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the inn waits for opening night.',
  night2:'Night 2. Opening night. The interval. Get behind the curtain before Act II.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · WEDNESDAY','NIGHT 1 · LATE REHEARSAL','DAY 2 · THURSDAY','NIGHT 2 · OPENING NIGHT'],
 // ---- the briefing: the Starlite's projection booth ----
 open1:'TUESDAY · 11:15 PM · ROUTE 9',
 open2:'A text from an unlisted number: "THE STARLITE. BOOTH. TAKE THE FIRE STAIRS."',
 brief:['A single-screen movie house on a two-lane highway, shut for years. Up the fire stairs, in the projection booth, one bulb burns over a dead projector.',
  ['BIG HAT','Agent {code}. Mind the film cans. Some of \'em are older than me.'],
  ['BIG HAT','Ashby, Pennsylvania. College town. Brick, maples, a chapel, a bookstore with a cat in the window.'],
  ['BIG HAT','The college is puttin\' on a play Friday. Nobody can tell me who wrote it. Came outta a trunk of old costumes somebody donated.'],
  ['BIG HAT','Since rehearsals started, the cast\'s dorm rooms have been turnin\' into rooms nobody built. At night. Kids open their door and there\'s a throne room.'],
  ['BIG HAT','The lead\'s a girl named Nora Pike. Eighteen. She\'s stopped sleepin\', and she answers to her part\'s name now.']],
 briefMark:{hwClean:['BIG HAT','You cut that thing short in {c}. Whatever\'s in that theater might\'ve heard.'],
  hwWorst:['BIG HAT','{c} went bad. Somethin\'s been feedin\' on it since. Mind yourself.'],
  p4Open:['BIG HAT','That door you left open in {c}? I think I know where it comes out. A dorm in Pennsylvania. Mind the second floor.'],
  p4Shut:['BIG HAT','That door you shut in {c}? Somethin\'s been leanin\' on the other side of it ever since. Mind the second floor.']},
 intel:[
  {id:'play',label:'The play',answer:['Typed. Eighty-odd pages. No name on it. Director found it on top of the costumes in August.','Don\'t read it. I mean that. If you have to read it, sit down first.'],
   note:'The play: an unsigned typescript out of a donated trunk. Don\'t read it standing up. (+10% Occult this case.)'},
  {id:'nora',label:'Nora Pike',answer:['Freshman. From Altoona. Wanted to be a vet till September.','Talk to her like she\'s still the girl from Altoona. She is, under there.'],
   note:'Nora Pike, 18, from Altoona. Talk to her as herself. (+10% Empathy with Nora.)'},
  {id:'simon',label:'The director',answer:['Simon Reyes. New. Left his last school in a hurry. College didn\'t ask why. Colleges never ask why.','There\'s a file on him in the dean\'s office. Paper don\'t lie. People lie on it, but it don\'t.'],
   note:'Simon Reyes, the director, left his last school in a hurry. The dean has a file. (+10% Bureaucracy this case.)'},
  {id:'sm',label:'The stage manager',answer:['Called it in. Rosa Delgado. Called a crisis line at four in the mornin\' and got switched to a number she didn\'t dial. Got me.','She runs that theater. She\'ll stick her neck out for you once.'],
   note:'Rosa Delgado, the stage manager, called you. She\'ll cover for one mistake.'}],
 brief2:[['BIG HAT','You\'re alumni. Generous ones. You\'re thinkin\' about namin\' a rehearsal room. Clap at the right parts.'],
  ['BIG HAT','Keep those kids safe. Find out what that script is. And if the show has to stop, you stop it.'],
  ['BIG HAT','Curtain\'s Friday at eight. After that, I don\'t know what\'s left to save.'],['BIG HAT','Be smart, be careful, and don\'t take a bow.']],
 arrive:'GHOST LIGHT. Walk Ashby with A. The college is up past the gate. The Ashby Inn on Main Street moves the day on. START for your notebook.',
 // ---- the inn, the car and the days ----
 inn:'THE ASHBY INN. A porch with rocking chairs, a pumpkin on every step. Your rooms are upstairs.',
 innOpt:{rehearse:'Go to the late rehearsal',sleep:'Call it a night',wait2:'Wait for opening night',rest:'Sit on the porch a while (time)'},
 car:'Your rental car. Maple leaves stuck under the wipers.',
 carOpt:{brandt:'Drive to the Brandt house'},
 turnOpts:['Go on','Not yet'],
 rehearseQ:'Go to the late rehearsal?',rehearseClose:'The bookstore, the archives and the Brandt house close for the night.',
 rehearse:['The sun goes down behind the chapel spire. Every lamp on the quad comes on, the color of weak tea.','The Whitlow\'s doors are propped open with a sandbag. Somebody inside is saying the same line over and over.'],
 sleepQ:'Call it a night?',sleepClose:'The rehearsal is over, and Hale Hall\'s night with it.',
 sleep:['You sleep at the Ashby Inn under a quilt that smells of cedar.','Breakfast is at seven. Mrs. Odell was not kidding about it not being optional.'],
 wait2Q:'Wait for opening night?',wait2Close:'The college archives and the bookstore close, and won\'t open again by day.',
 wait2:['By dusk there\'s a line outside the Whitlow, scarves and thermoses and parents with cameras.','You come in at the interval, the way Big Hat said. The house lights are up. Nobody\'s coming back from the lobby.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Ashby has more to say.',
 rest:['You sit on the inn\'s porch in a rocking chair with a mug of cider. A maple leaf lands in it.','When you look up, the shadows have gone all the way across Main Street.'],
 brandtGo:'You drive out past the orchards to the Brandt house.',
 brandtBack:'You drive back into Ashby.',
 road:'The two-lane out of Ashby, under the maples. Not yet.',
 // ---- the quad ----
 whitlow:'THE WHITLOW THEATER. A marquee with half its bulbs out: FALL PLAY · OPENS FRIDAY.',
 chapel:'The college chapel. Red brick, a white spire, the doors shut.',
 chapelShut:'Locked. A notice on the door: EVENSONG SUNDAY.',
 chapelSide:'The chapel\'s side, where the shade stays wet all day.',
 chapelShroom:'In the wet grass by the chapel wall, a ring of little white mushrooms.',
 library:'The library. Three stories of brick and tall windows.',
 libShut:'The library\'s closed. A light on in the basement, then not.',
 libSteps:'The library steps. Students sit here in the sun with their coffee.',
 hale:'HALE HALL. A dorm. Somebody\'s guitar through an open window.',
 coffee:'THE BELFRY · COFFEE. Steam on the window, and every table taken.',
 coffeeShut:'The Belfry\'s full. Every table, every outlet. Midterms.',
 coffeeNight:'The Belfry\'s closed. Chairs up on the tables.',
 admin:'Old Main. The college offices. The dean\'s window is on the second floor.',
 adminShut:'Locked for the day. A sign: VISITORS PLEASE CHECK IN WITH SECURITY.',
 maple:'A sugar maple, red all the way through.',
 lamp:'A lamp post. Its glass is the color of weak tea.',
 bench:'A bench with a brass plaque: CLASS OF 1962.',
 sundial:'A sundial on a stone post. It says the wrong time, but in Latin.',
 gate:'The college gate. Brick posts, an iron arch, ASHBY COLLEGE in letters.',
 wall:'A low brick wall around the quad. Leaves banked up against it.',
 chalk:'Chalk on the path: an arrow to a party, a heart, and a mark in yellow chalk you don\'t know.',
 // ---- the Whitlow Theater ----
 stageL:'Stage left. The way to the green room.',
 stageR:'Stage right. The way to the costume shop.',
 ghost:'The ghost light. A bare bulb in a cage, left burning so nobody falls into the pit in the dark.',
 ghostDay:'The ghost light, switched off and pushed upstage for the day.',
 ghostNight:'The ghost light. Its bulb has gone a pale, sick yellow.',
 seats:'Rows of red velvet seats. Somebody\'s left a program on one.',
 backWall:'The back wall of the stage. Brick, painted black, chalked with old cue marks.',
 travel:'The traveler curtain, drawn open.',
 travelShut:'The traveler\'s drawn shut across the back of the stage. Light behind it that isn\'t stage light.',
 flyrail:'The fly rail. Ropes tied off in a row, each one tagged.',
 leg:'A black masking leg.',
 smTable:'The stage manager\'s table. A lamp, a headset, and the script in a binder: photocopied pages, no name on the cover.',
 apron:'The edge of the stage. Footlights all along it.',
 lobby:'The lobby doors.',
 boothDoor:'A door marked BOOTH. Stairs up.',
 applause:['Somewhere in the dark house, people start to clap. A full house, on its feet. It goes on a long time.','Every seat is empty. The clapping stops all at once, like somebody turned it off.'],
 // ---- green room, costume shop, booth ----
 mirror:'The makeup mirror, ringed with bulbs. Two are out. Somebody wrote BREAK A LEG in eyeliner.',
 gCouch:'A couch that\'s seen forty years of nerves.',
 gCoffee:'A coffee maker and a stack of paper cups. The pot\'s burned.',
 gBoard:'The callboard. The sign-in sheet, a rehearsal schedule, and OPENING FRIDAY circled three times.',
 gFridge:'A mini fridge. Somebody\'s labeled every yogurt.',
 signIn:['The sign-in sheet. Every night for nine nights: D. ANAND, M. QUINN, J. ABERNATHY, R. DELGADO. And in the lead\'s row, in the lead\'s hand:','N. PIKE, the first two nights. Then MARA. Then MARA. Then MARA. The last one\'s signed in at 4:10 in the morning.'],
 cNora:'Nora Pike signs in as MARA, her part\'s name. She hasn\'t slept in nine days, and she answers to it.',
 rack:'A rack of costumes, all tagged by actor.',
 rackScarf:'A rack of costumes. A yellow scarf hangs off the end of it, tagged with no name.',
 form:'A dress form in a half-finished gown. Pins down one seam.',
 formEmpty:'A bare dress form. Whatever was on it is on the floor.',
 sewing:'The sewing table. A machine, a pincushion, a tape measure.',
 trunk:'The donated trunk. Old leather, brass corners, a family\'s initials worn off the lid.',
 hats:'Shelves of hats and boxes of shoes.',
 board:'The light board. Rows of faders, a little lamp on a gooseneck.',
 sound:'The sound desk.',
 port:'The port window, looking down over the house to the stage.',
 portNight:'The port window. Down there, only the ghost light.',
 cabinet:'A cabinet built into the wall, older than everything else up here. A brass plate: W. BRANDT · S.M. · 1953. Locked.',
 cabinetOpen:'The old cabinet, standing open. A dust shape where a binder sat.',
 cabKey:'Try Walter\'s key',cabFix:'Work the lock',
 cabKeyDo:'The key on the ribbon turns like it\'s been waiting to.',
 cabRead:['Inside, a prompt book from 1953, the cover gone soft. Clipped to the front, a cue sheet. Neat block capitals.','ACT II · PLACES · GHOST LIGHT OUT · GO.','The whole line\'s crossed out in red, so hard the pen went through. Under it, in the same red: NEVER STRIKE THE LIGHT. NEVER.'],
 cCue:'Walter Brandt\'s 1953 cue sheet: the cue for Act II was to strike the ghost light. He crossed it out in red: never strike the light. Whatever it is, it doesn\'t like the light.',
 // ---- Hale Hall ----
 doorRoom:'A dorm room door with a whiteboard on it.',
 fire:'The fire door. ALARM WILL SOUND.',
 notices:'The bulletin board. Flyers for a cappella auditions, a lost cat, a ride share to Philly.',
 fountain:'A drinking fountain. It works if you hold the button just right.',
 recycle:'Recycling bins, mostly pizza boxes.',
 lounge:'A lounge chair, worn through on one arm.',
 hallWin:'A window on the quad.',
 changedLine:'Light under the door, the wrong color.',
 hallN1:['Hale Hall after midnight. Somebody\'s music behind one door. The hall light buzzes.','Under four of the doors on the second floor, the light\'s wrong. Pale, and very steady, like candlelight with no draft.'],
 dayDoor:'Officer Kowalski\'s doing rounds on the second floor, checking doors.',
 dayDoorOpts:{sneak:'Wait till he\'s round the corner',talk:'Say you\'re family',leave:'Leave it'},
 dayDoorOk:['KOWALSKI','Family. Okay. Five minutes, door open. College rules.'],
 dayDoorNo:['KOWALSKI','Nope. Residents only. You can wait in the lobby like everybody else.'],
 dayCaught:'Kowalski comes back round the corner while you\'ve got your hand on the knob. He doesn\'t say anything. He writes something down.',
 daySneak:'He goes round the corner. You go in.',
 sealed204:['Room 204\'s door won\'t open. It isn\'t locked. Something\'s leaning on the other side.','Low down, behind it: scratching. Slow. And a smell like a campfire somebody put out with a hose.'],
 under204:'Room 204\'s door, shut tight. Somebody pushed a sheet of paper out under it, from inside. The scratching stops while you look at it.',
 newDoor:'A door in the wall that was never there. Hollow-core, fresh paint, still tacky. A builder\'s sticker on it. It smells like smoke.',
 newDoorQ:'Go through the new door? It doesn\'t open back into Hale Hall. You\'d leave room 204 and walk back from wherever it comes out.',
 newDoorDo:'You open it. A gust of warm, smoky air, then October again: you\'re on the sidewalk on Main Street. Behind you, a perfectly ordinary door to the post office.',
 neighborLook:'Someone with a housewarming basket walks the stage, slow, stopping at each wing to ask if this is the right house. It smells like smoke. Its face is smooth. It came in through 204.',
 // everyday rooms
 bed:'A narrow dorm bed, the blanket kicked off.',
 desk:'A desk. A laptop, a lamp, a mug of pens.',
 dWin:'A window over the quad.',
 minifridge:'A mini fridge with a microwave on top.',
 posters:'Posters, held up with tape.',
 noraWall:'Sticky notes all over the wall, each one a line of dialogue, in her handwriting.',
 plants:'Plants on every surface, and a string of fairy lights.',
 guitar:'A guitar with a missing string.',
 beanbag:'A beanbag chair, deflated.',
 laundry:'A laundry basket, overflowing.',
 // the changed rooms: the play's sets, each its actor's
 cDoor:'The door you came in by. On this side it\'s carved, and very old. It still has the whiteboard on it.',
 dais:'A dais of three steps, and on it the back of a tall chair. The seat\'s worn. Nobody\'s in it.',
 drapes:'Heavy drapes, floor to ceiling. Behind them, more drapes.',
 candles:'A candelabra. The flames don\'t move.',
 portraits:'Portraits in gilt frames, all down the wall. The faces are too pale to make out.',
 plateLook:'One portrait\'s face is clearer than the rest. A girl in a pale gown, with a brass plate under the frame.',
 plateSweep:['The plate: MARA · J. ALBRIGHT · 1953.','Under it, a second plate, new, the brass not even dull yet. MARA · N. PIKE ·','There\'s room after it for a year.'],
 plateRec:['You know the style: a cast photo plate, like a theater hangs in its lobby. MARA · J. ALBRIGHT · 1953.','You know the name, too, from somewhere. A girl who ran off to New York on opening night, the town says. Nobody saw her get on a bus.','Under it, a second plate, new. MARA · N. PIKE ·'],
 cJunePlate:'In 202\'s gallery, a portrait plate: MARA · J. ALBRIGHT · 1953, and a new one under it, MARA · N. PIKE, with room left for a year. June Albright played the same part in 1953.',
 runner:'A long runner down the middle of the floor.',
 mirrorC:'A tall mirror in a gilt frame. The room in it is empty, and you aren\'t in it either. No: there you are.',
 mirrorDance:['In the tall mirror the ballroom\'s full. Couples turning, slow, in pale masks, to music you can\'t hear.','Behind you, the room\'s empty. In the mirror, one of the dancers stops and looks at you over its partner\'s shoulder.'],
 dancersH:'Dancers in the mirror',
 chairs:'Gilt chairs along the wall, waiting for a dance.',
 chandelier:'A chandelier hangs low, every candle lit.',
 stair:'A grand stair going up. It ends in the ceiling.',
 landing:'The foot of the stair. A sheet of paper on the bottom step, like somebody dropped it coming down.',
 listSweep:['A set list, typed, like the ones taped up backstage. ACT I. SC. 1 THE THRONE ROOM. SC. 2 THE GALLERY. SC. 3 THE BALL. SC. 4 THE STAIR.','Beside each one, in pencil, in a hand that isn\'t anybody\'s: 201. 202. 203. 204.'],
 listIdent:['A set list for the play. Each set penciled with a room number. 201, 202, 203, 204.','You\'ve read about this, in the bad books: a stage that builds itself in its players. Every set has to go somewhere. These went home with the cast.'],
 cRooms:'A set list for the play with a room number penciled beside each set: the changed rooms are the play\'s sets, and each one is its own actor\'s.',
 tapestry:'A tapestry, too faded to tell what it was of.',
 bust:'A marble bust on a plinth. Its face has been worn smooth.',
 // ---- Main Street ----
 books:'FINCH BOOKS · USED & RARE. A cat asleep in the window.',
 booksShut:'Closed. The cat watches you through the glass.',
 diner:'THE MAPLE DINER. Pie under glass domes on the counter.',
 dinerIn:'The diner\'s busy. A waitress waves you toward a booth with no table. Maybe later.',
 laundromat:'A laundromat. Every dryer turning.',
 laundShut:'Locked. A dryer\'s still turning in the dark.',
 post:'The post office. A flag out front.',
 postShut:'Closed. Hours on the door.',
 townSign:'A wooden sign: ASHBY · FOUNDED 1790 · HOME OF ASHBY COLLEGE.',
 // ---- bookstore ----
 bShelves:'Shelves to the ceiling, sorted by somebody with their own ideas.',
 bStack:'A stack of books on the floor, taller than it should be able to stand.',
 bCounter:'The counter. A brass register, a bell, a bowl of bookmarks.',
 bChair:'A reading chair with a dent in it the shape of the owner.',
 bLadder:'A rolling ladder on a rail.',
 bRare:'A glass case: RARE · PLEASE ASK. Old play scripts, theater programs, a prompt book.',
 // ---- archives ----
 aShelf:'Metal shelves of grey archive boxes, each labeled by year.',
 aBoxes:'Archive boxes: THEATER DEPT. 1950-1975.',
 aTable:'A reading table under a green lamp. White cotton gloves in a box.',
 aCards:'The card catalog. Its drawers stick.',
 aFilm:'A microfilm reader. Old yearbooks, the label says.',
 aFlat:'Flat files of posters and drawings.',
 juneRec:['THEATER DEPT., 1953. A student production in November, written and directed by W. BRANDT \'54. A program: no title on it, just the cast.','Clipped to the program, a carbon of a letter from the dean to a family in Scranton. "...regret... your daughter June... last seen in the wings at the interval... the police in New York have been informed."'],
 juneSweep:['A box labeled 1953 · CLOSED PRODUCTIONS. One folder.','A cast photo: a dozen students in court costumes, and in the middle, a girl in a pale gown. JUNE ALBRIGHT \'56. On the back, in pencil: "Closed at the interval. J.A. not found."'],
 juneLong:['You read every program, every letter and every newspaper clipping from 1950 to 1960. The green lamp buzzes. The light through the high windows goes orange.','November 1953. A student play by Walter Brandt. On opening night, at places for the second act, the lead, June Albright, nineteen, walked into the wings in her costume. Nobody saw her again. The show closed at the interval.'],
 cJune:'November 1953: Walter Brandt\'s student play at the Whitlow closed at the interval when its lead, June Albright, 19, walked into the wings at places for Act II and was never found.',
 // ---- the Brandt house ----
 pFire:'The fireplace. A low fire, and a clock on the mantel, stopped.',
 pPiano:'An upright piano under a shawl. Photos along the top of it.',
 pSofa:'A sofa with lace on its arms.',
 pChair:'An armchair.',
 pPhotos:'Family photos going back a long way. Weddings, a graduation, a cast photo from a school play.',
 pWin:'A window with lace curtains. Orchards outside, going gold.',
 pRug:'A worn rug.',
 pFront:'The front door. Your car is in the drive.',
 burnOpt:'Burn the typescript',burnQ:'Put the typescript on the Brandts\' fire? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['You feed it in a few pages at a time. It doesn\'t burn like paper. It burns like something trying to get to the end of a sentence.','Then it does. The clock on the mantel ticks once, all by itself.',['LYDIA','...Uncle Walt would\'ve liked that. I think. I hope.']],
 burnSideOpt:'Burn Rosa\'s page',burnSideQ:'Put Rosa\'s page on the fire? Once it\'s gone, it\'s gone.',
 burnSideDo:['The page curls. The yellow pencil goes last, a line of light, then nothing.','Somewhere a long way off, very faintly, somebody calls "Places." Then doesn\'t.'],
 // the Brandts (day 2: the human story fight)
 parlorQ:['Lydia isn\'t alone. A big man in a barn coat stands by the fire with the poker in his hand. A younger one leans in the hall door with a ball bat. A hired man in coveralls blocks the front door.',['CARL','Carl Brandt. That\'s my sister\'s house you\'re standing in, and that was my uncle\'s trunk.'],['CARL','Seventy years this family\'s been hearing about that girl. Now the college sends lawyers? Wade.']],
 parlorOpts:{lean:'Lean on them',calm:'Talk to Lydia, not them',read:'Read the room',badge:'Show a badge',fight:'Stand your ground',leave:'Step back out'},
 parlorLean:['You tell Wade what an assault charge does to a scholarship, and Carl what a lawsuit looks like when it\'s real.','Wade looks at his dad. Lonnie looks at the door.',['CARL','...Put it down, Wade. They\'re not worth it.']],
 parlorCalm:['You don\'t look at the men. You ask Lydia if she\'s been sleeping since the trunk went to the college.','She hasn\'t. She says so. Carl lets the poker down a little at a time.',['CARL','...Fine. Fine. Say your piece and go.'],'He takes Wade and Lonnie out to the barn.'],
 parlorRead:['Nobody in here wants this. Carl\'s scared of 1953, Wade\'s scared of Carl, and Lonnie\'s paid by the hour.','You give them a reason to go. They take it.'],
 parlorBadge:['You put a badge on the piano. Not a real one. Real enough.','Carl sits down very slowly. Wade and Lonnie leave without being asked.',['CARL','...We\'ll be out in the barn.'],'By supper the whole of Main Street will know the government came about the Brandt trunk.'],
 parlorFail:'Wade comes off the door frame with the bat. That\'s that.',
 parlorIntro:'The Brandts come at you!',
 parlorDone:['Carl\'s out the back door, holding his arm. Wade\'s on the rug. Lonnie\'s truck is already halfway down the drive.','Lydia hasn\'t moved from the piano. She\'s crying, very quietly.'],
 // ---- people ----
 crowd:'People in good coats, headed for the theater. "I hear it\'s strange."',
 student:'A student with a backpack and a coffee. "Sorry. Sorry. Late."',
 barista:'A barista on a smoke break. "We\'re slammed. Midterms."',
 tech:'A student tech in black. "Don\'t touch anything. Please."',
 patron:'Somebody in a booth, reading the paper. "Play\'s Friday. My granddaughter\'s in the crew. Won\'t tell me a thing about it."',
 nora:{day1:[['NORA','Nora. Nora Pike. Sorry, I\'m running my lines.'],'She doesn\'t look up from the script. Her lips keep moving after she\'s done talking to you.',['NORA','Act One\'s easy. It\'s all waiting. Mara waits for the king and keeps the lamps lit.']],
  day2:['She\'s on the dais in a hoodie and sweatpants, cross-legged in the tall chair, the script in her lap.'],
  day2b:[['NORA','You guys keep coming back. Simon says you\'re naming a rehearsal room after us.'],['NORA','I\'m fine. I don\'t need to sleep. Isn\'t that weird? I feel great.']],
  n1:['Nora\'s on the dais, barefoot, in a pale gown from the costume shop. Two in the morning. She\'s saying Act One to an empty room, softly, every word.','She sees you. She isn\'t afraid. She smiles like you\'re the ones who are lost.',['NORA','You can stay. Everybody can stay. He\'s coming.']],
  told:[['NORA','Altoona. Did I tell you about Biscuit? He\'s a beagle. He\'s an idiot.']]},
 noraIntro:'I\'m Mara. Sorry. Nora. I\'m Nora.',
 noraOpt:'Ask how she\'s sleeping',
 noraRead:[['NORA','...I signed in as Mara again, didn\'t I. Rosa keeps fixing it.'],['NORA','I don\'t remember doing it. I don\'t remember a lot of the nights. It\'s fine. It\'s better than fine.']],
 noraNo:[['NORA','Sorry, I really have to run this.']],
 // the Protect the innocent moment (night 1, Room 201)
 protOpt:'Get her down and sit up with her',
 protQ:'{n} looks at Nora on the dais. Sitting up with her will take the rest of the night. The Whitlow and the rest of Hale Hall close for the night.',
 protDo:['{n} goes up the dais steps and holds out {n.their} hand like {n.they}\'d hold it out to a kid on a ledge. Nora looks at it a long time. Then takes it.','{n} walks Nora out of her own room, past the carved door, into the plain buzzing hall, and sits Nora down in the lounge chair with the arm worn through.',
  '{n} doesn\'t talk about the play. {n.They} {n:asks|ask} about Altoona. About her dog. About the vet school she wanted before September.','Around five she starts crying, which is the first normal thing she\'s done in nine days.',['NORA','Nora Pike. From Altoona. My dog\'s name is Biscuit. I\'m Nora Pike.'],'She falls asleep against {n}\'s shoulder at six, in a gown from 1953. {n.They} {n:doesn\'t|don\'t} move till it\'s light.'],
 simon:{day1:[['SIMON','Simon Reyes. I direct. You\'re the donors? Thank you. Thank you for coming.'],'He shakes your hand too long, like he\'s afraid you\'ll leave.',['SIMON','You\'re going to see something nobody\'s seen. I mean that. I found this script in a trunk, and I knew.']],
  again:[['SIMON','It\'s going to be fine. It\'s going to be better than fine.']],
  day2:['Simon\'s alone in row F with a photocopy of the script on his knee and a cold coffee in the cup holder. He\'s not reading it. He\'s looking at the stage.',['SIMON','Oh. The donors. Hi. Sorry. Long night.']],
  n1:[['SIMON','Again from the top of the ball. Again. Nora\'s gone home. Fine. We\'ll run it without her.'],'He says it to an empty stage.'],
  done:[['SIMON','At the interval I bring up the house lights and I walk out there and I say we\'re done. I say it in front of everybody.'],['SIMON','I should\'ve said it in Ohio.']],
  n2:[['SIMON','(from the back of the house) I\'m here. When it\'s time, the house lights come up. I promise.']]},
 simOpt:'Ask about his last school',
 simRead:[['SIMON','...Marlow. Ohio. There was a student. Tess. She told me in tech week she couldn\'t eat, and she couldn\'t stop.'],['SIMON','I told her to get through opening. She collapsed in the second act. In a scene I\'d told her to play hungry.'],['SIMON','She\'s fine. She\'s fine now. I resigned before they could vote.'],['SIMON','This show was going to be my way back. I cast it in two days. I moved opening up a week.']],
 simNo:[['SIMON','Sorry. Donors don\'t usually ask about that. Donors don\'t usually ask about anything.']],
 cSimon:'Simon Reyes left Marlow College after a student collapsed mid-show when he wouldn\'t stop it. He cast this show in two days and moved opening up a week.',
 // the Redemption moment (day 2, the Whitlow's house)
 redOpt:'Sit down next to him',
 redQ:'{n} looks at Simon in row F. Sitting with him will take the afternoon.',
 redDo:['{n} sits down in row F next to Simon and tells him about the worst thing {n.they} ever did. {n.They} {n:doesn\'t|don\'t} dress it up, and {n.they} {n:doesn\'t|don\'t} make it sound like it was somebody else\'s fault.','Simon listens. He doesn\'t say anything for a long time. The ghost light hums.',
  ['SIMON','...Her name was Tess. She\'s doing fine. She sends me a card at Christmas. I\'ve never opened one.'],['SIMON','I keep thinking this show is the one that makes it okay. It isn\'t. Nothing is.'],
  ['SIMON','At the interval Friday I\'ll bring up the house lights. I\'ll walk out there and stop it. In front of everybody.'],'He folds the script up and puts it in his jacket like he\'s afraid of it, which is the first smart thing anybody\'s done with it.'],
 rosa:{day1:[['ROSA','Rosa, stage manager. Please don\'t touch the props table.'],'Her headset stays on even when she talks to you.',['ROSA','...You\'re not donors. Donors don\'t look at the exits.']],
  n1:[['ROSA','(into her headset) Places for— Rosa. It\'s Rosa. Places, please.'],'She takes the headset off and looks at it.',['ROSA','I called somebody. At four in the morning. A crisis line. Somebody picked up who wasn\'t them.'],['ROSA','Are you them?']],
  day2:[['ROSA','Nine days. Nora signs in as Mara every night and I cross it out every morning.'],['ROSA','Simon says it\'s method. Simon says a lot of things.']],
  n2:[['ROSA','(into her headset) Places for the second act. Places, please.'],'Her voice is very calm. It isn\'t quite her voice.'],
  done:[['ROSA','Thank you. I keep hearing it. I don\'t now.']]},
 sideSee:['In the clear pocket of her prompt binder, behind the rehearsal schedule, a folded page. She keeps touching it.',['ROSA','That\'s mine. It just showed up in there. It\'s my part.']],
 sideOpt:'Ask about the page',sideAsk:'Ask for the page',
 sideRead:[['ROSA','...I don\'t want it. I just can\'t make myself throw it out.'],'She hands it over, and lets go of it a second late.'],
 sideTalk:[['ROSA','You\'d be doing me a favor. Fine. Take it. Don\'t tell me what you do with it.']],
 sideGive:[['ROSA','Simon said he\'s stopping it. So I don\'t need a part. Take it.']],
 sideNo:[['ROSA','No. It\'s mine. I call places. Somebody has to call places.']],
 sideGot:'A page out of a play. Not Walter\'s typing: older paper, a different type. A list of parts. One is underlined in yellow pencil, twice.',
 dev:{day1:[['DEV','Dev Anand. I play the guard. I have four lines and I\'ve nailed all of them.'],['DEV','My room\'s been weird. Don\'t ask. It\'s a dorm. Everybody\'s room is weird.']],
  n2:[['DEV','We\'re at places. We\'ve been at places for twenty minutes. Nobody\'s calling it.']]},
 maddie:{day1:[['MADDIE','Maddie Quinn. I\'m a lady-in-waiting. Mostly I wait.'],['MADDIE','It\'s my first lead-adjacent role. My mom\'s driving in from Erie.']],
  day2:[['MADDIE','I\'m fixing a hem. The costumes keep needing fixing. They fit better every night, isn\'t that weird? Like they\'re learning us.']],
  n2:'Maddie in her lady-in-waiting gown, in the front row of the empty house, hands folded, smiling at the drawn curtain. Waiting.'},
 castOpt:'Ask about Nora',
 castNora:[['MADDIE','She signs in as Mara. She answers to it. Nine days and I don\'t think she\'s slept.'],['MADDIE','Last night I said "Nora" and she looked behind her.']],
 castNoraDev:[['DEV','Nora? She\'s great. She\'s too great. She knows the whole play. Everybody\'s parts. She mouths my four lines.'],['DEV','She signs the sheet as Mara. Rosa crosses it out. She does it again.']],
 castNo:'"We\'re not supposed to talk about the process." It sounds like a rule somebody made up yesterday.',
 maddieDo:['You take her hand. She lets you. "Is it places?" she says. "No. It\'s over. Come on."','You walk her out to the lobby. Her mom\'s there with a bouquet from the grocery store. Maddie starts crying and doesn\'t know why.'],
 jonah:{day1:[['JONAH','Jonah. Jonah Abernathy. Lights and also a messenger. I run in with news. It\'s always bad news.']],
  n1:[['JONAH','You\'re the donors? Come up. You\'ll want to see this. Or you won\'t. I don\'t know which.'],['JONAH','Second floor. Don\'t open 201 if you don\'t want to.']],
  day2:[['JONAH','My room was a staircase last night. I slept in the lounge. Again.']],
  n2:[['JONAH','I\'m supposed to strike the ghost light at places. It\'s on the cue sheet. I\'m not doing it. I don\'t care.']]},
 jonOpt:'Ask about his room',jonShroom:'Ask where a person might find mushrooms',
 jonRooms:[['JONAH','It\'s the stair. Act One, scene four. My scene. Dev\'s is the ballroom, his scene. Maddie\'s is the gallery.'],['JONAH','Nora\'s is the throne room. Every room\'s the set for whoever lives in it. Somebody wrote it down for me. I found it on the bottom step.']],
 jonShroomDo:[['JONAH','...Behind the chapel. After it rains. Everybody knows. Don\'t tell Kowalski.'],'He gives you a sandwich bag with a few in it from his backpack. "For a friend," he says, about himself.'],
 jonNo:[['JONAH','I don\'t know what you\'re talking about. I\'m a messenger. I only bring news.']],
 voss:{day1:[['DEAN VOSS','Harriet Voss, dean of students. Our donors are always welcome.'],'Her glasses are very large and very round.',['DEAN VOSS','The play? A bold choice. Mr. Reyes is a bold choice. We\'re very proud.']],
  day2:[['DEAN VOSS','You\'re back. Wonderful. Have you thought about the rehearsal room?']],
  noticed:[['DEAN VOSS','I\'ve been looking for your names on the alumni list. I\'m sure it\'s a spelling thing.']]},
 vossOpt:'Ask about Simon\'s hiring',vossPaper:'Ask to see his file',
 vossFile:['DEAN VOSS','...Fine. You\'re donors. I\'m sure you\'re discreet.','She comes back with a thin file. A letter from Marlow College: "resigned before review." A student\'s name blacked out, badly. Tess.'],
 vossTalk:[['DEAN VOSS','Between us? He left Marlow before a board could vote. A student collapsed in one of his shows. He didn\'t stop it.'],['DEAN VOSS','We needed a director in August. Everybody deserves a second act.']],
 vossNo:[['DEAN VOSS','Personnel matters are private. Even for donors. Especially for donors.']],
 kowalski:{day1:[['KOWALSKI','Officer Kowalski, campus security. You checked in?'],'A ring of keys the size of a hubcap hangs off his belt.',['KOWALSKI','Visitors wear the lanyard. Everybody forgets the lanyard.']],
  n1:[['KOWALSKI','Hale Hall\'s residents only after eleven. I\'m not seeing you. I\'m going to go check the chapel.']],
  day2:[['KOWALSKI','Back again.']],n2:[['KOWALSKI','Big crowd. Enjoy the show.']]},
 kowLine:[['KOWALSKI','You, sir, should unmask.'],'He squints at you. Then at his own hand, like it said it.',['KOWALSKI','...The lanyard. Visitors wear the lanyard.']],
 ezra:{day:[['EZRA','Ezra Finch. Used and rare. Mind the stack.'],'A grey cat rides on his shoulder, and looks at you instead of him.'],
  chief:[['EZRA','Chief Tomczak came by. Says you\'re not alumni. I like you anyway. I like a reason better.']]},
 ezOpt:'Ask about Walter Brandt',
 ezSource:[['EZRA','Walter? Fifty years he came in here, every Saturday. Bought mysteries. Never a play. Never once.'],['EZRA','He told me one thing, one time, in 1988, when his wife passed. He\'d read a book in Paris when he was twenty. A little yellow book. A play.'],
  ['EZRA','He left it in the hotel drawer. Then he came home and wrote his own, to its shape, so nobody would ever have to read the real one.'],['EZRA','Then he said, "That was a lie, Ez. I wrote it to finish it." And he bought a Rex Stout and went home.']],
 cSource:'Walter Brandt wrote his script after reading another play, a little yellow book, in Paris in 1952. He told himself it was so nobody would read the real one. It was written to do what that play\'s second act does.',
 ezNo:[['EZRA','Walter was a customer. Customers are private.']],
 lydia:{first:[['LYDIA','Lydia Brandt. You\'re from the college? Come in, I\'ve put the kettle on.'],['LYDIA','I gave them the trunk. Uncle Walt\'s. Old costumes. I couldn\'t look at it anymore.']],
  again:[['LYDIA','More tea? I\'ve got more tea. I\'ve got nothing but tea.']],
  chief:[['LYDIA','Chief Tomczak called. He said not to talk to you. I\'m sorry. I\'m tired of being sorry.']]},
 lydOpt:'Ask about the trunk',lydKey:'Ask about Walter',
 lydTrunk:[['LYDIA','Uncle Walt\'s mother\'s steamer trunk. It was in the attic since before I was born. He\'d sit up there sometimes. Just sit.'],['LYDIA','He was at Ashby. Class of \'54, except he left. He wrote a play there. It closed on opening night. A girl went missing. June something.'],['LYDIA','He typed that script himself. He never let anybody read it. When he died in July I gave the whole trunk to the theater. I thought... it should go home.']],
 cTrunk:'The trunk was Walter Brandt\'s, Ashby class of \'54. He typed the script himself in 1953, for the student play that closed on opening night when a girl went missing.',
 lydKeyDo:[['LYDIA','...He wore this. Round his neck, on a ribbon, every day of his life. It\'s a key to something at the theater. He never said what.'],'She puts it in your hand. A small brass key on a faded ribbon, stamped WHITLOW.',['LYDIA','I don\'t want it in the house.']],
 lydNo:[['LYDIA','I\'m sorry. I don\'t know you. I\'m tired of people I don\'t know.']],
 trunkSweep:['In the lid\'s torn lining, folded small: a program from the Whitlow, November 1953. No title on the cover. The cast inside, and at the top: MARA ...... JUNE ALBRIGHT.','On the trunk\'s handle, a luggage tag in faded ink: W. BRANDT · ASHBY COLLEGE.'],
 trunkExam:['The typescript\'s pages are onionskin, typed on a manual with a dropped "e". The same dropped "e" is on the luggage tag, typed: W. BRANDT · HALE HALL 204.','Walter typed it himself. In 1953. In Jonah\'s room.'],
 trunkOpts:{sweep:'Go through the trunk',exam:'Look at the typing',take:'Take the typescript without reading',read:'Read the typescript'},
 scriptIn:'On top of the costumes, a typescript. Eighty-one pages of onionskin, tied with a shoelace. No name on the title page. THE LAMPLIGHTER\'S COURT, and under it nothing.',
 scriptGone:'The trunk. Costumes folded in tissue, a ribbon where a typescript used to be.',
 takeDo:['You tie the shoelace tighter and put it under your arm without opening it. It\'s heavier than eighty-one pages should be. It\'s warm, like it\'s been in somebody\'s lap.'],
 takeH:'Its weight',
 readDo:['You sit down on the floor of the costume shop first, the way Big Hat said. Then you read it.','Act One is a court. Lamps lit for a king who\'s coming. A girl named Mara who keeps them burning. It\'s harmless. It\'s lovely, even.',
  'Act Two isn\'t written for the people in the seats. Every stage direction is for someone already on stage, and every one of them says to stay.','When you look up, the costume shop\'s darker than it was, and your hands won\'t stop. You put the shoelace back on it and don\'t look at it again.'],
 readH:'You read the script',
 underIntro:'The costumes on the dress forms stand up. Their cue!',
 underDone:['They come apart into fabric and pins and fall in a heap on the linoleum, two costumes nobody\'s wearing.','On the trunk, the brass corners are warm.'],
 // ---- the ghost light, High (night 1) ----
 ghostHigh:['The ghost light\'s pale bulb throws a ring on the stage. Inside the ring, people.','A whole company in costumes from seventy years ago, rehearsing without a sound. A court. Bowing to a chair nobody\'s in.','At the center, a girl in a pale gown turns and looks right up the aisle at you. She mouths a word. You think it\'s "Help." You think it\'s "Hello."'],
 cGhost:'High, the Whitlow\'s stage at night: a company from 1953 rehearsing in silence around the ghost light, and a girl in a pale gown who looked at you. Whatever runs the court, it keeps to the dark.',
 ghostH:'The company of 1953',
 // ---- the cameo (night 2, the line outside the Whitlow) ----
 cameo:['At the very back of the line outside the Whitlow, past the parents with cameras, someone stands in yellow rags, like a costume left out in the sun. Their face is too smooth.','The marquee bulbs flicker all at once. When they come back, so does the line. Not them.'],
 cameoTall:['At the very back of the line outside the Whitlow, a tall man in an old coat stands with a ledger under his arm, eyes closed.','The marquee bulbs flicker all at once. When they come back, he\'s gone.'],
 cameoH:'Someone at the back of the line',
 // ---- night 2 in the Whitlow (the danger zone) ----
 n2arrive:['The house lights are up for the interval. The lobby\'s full of noise, and the house is empty. Nobody\'s coming back in.','Something in court livery walks the aisles with a program in each hand. A boy page with a taper too long for him stands by the back row. Somebody knocks a staff on the floor for silence that\'s already there.','The traveler\'s drawn shut across the back of the stage. Behind it, light that isn\'t stage light.'],
 n2wrong:'Every one of them turns your way at once. They\'ve been expecting you.',
 n2ok:'You watch them a while. They walk the same lines, back and forth, like ushers before a show. There are gaps.',
 n2fail:'You try to read their rounds. They don\'t keep rounds you can read.',
 n2path:'The aisle on the right is in shadow, along the wall. You can get to the stage that way.',
 n2pathFail:'You look for a way along the wall. It\'s all in the house lights.',
 boxLine:'Under a seat in the back row, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'BACK ROW',boxLook:'Something under a seat in the back row.',boxOpen:'Look under the seat',
 // ---- the court (night 2, the finale) ----
 court1:['You step through the traveler, and the stage keeps going.','Columns, pale as candle wax, in rows. Drapes the color of an old bruise. Candles everywhere and none of them move. The floor\'s marble now, and it goes back a long way into the dark.'],
 court2:['Behind you, downstage, the Whitlow\'s own ghost light still burns in its cage. Past the footlights, the dark rows of seats you came in by. Something from home.','At the arch, by a hooded prompt box, a long figure in a court coat turns the pages of a book. Its face is a smooth pale mask with no mouth. It whispers anyway.'],
 courtNora:['On the dais to the left, in a pale gown, Nora stands very straight with her hands folded. Waiting for her line.'],
 courtLate:['On the dais to the left, a pair of sneakers sit side by side, laces still tied.','Nobody\'s in them. Act Two has been called.'],
 courtH:'The court',
 promptBox:'A prompt box, hooded, like a little sentry box at the front of the stage. Inside, a book open to a page you won\'t read.',
 column:'A column, pale and smooth as candle wax. It\'s warm.',
 ghostCourt:'The Whitlow\'s ghost light, in its cage. The only thing up here that\'s real. Its bulb is steady.',
 footlights:'The footlights. Past them, in the dark, the Whitlow\'s seats. Somewhere out there the lobby is still full of noise.',
 sneakers:'A pair of sneakers, laces tied, nobody in them.',
 wing:'The stage-left wing. A black masking leg, and past it the Whitlow, ordinary and dusty.',
 noraC:{first:[['NORA','Shh. It\'s nearly my line. Then the king comes, and the lamps can go out.'],['NORA','I\'ve kept them lit so long.']]},
 noraOpts:{name:'Tell her who she is',call:'Call her by her name',read:'Ask about Altoona',talk:'Talk her off the stage',walk:'Walk her off, slowly (time)'},
 noraName:['You tell her what she told you at six in the morning, word for word.',['NORA','...Nora Pike. From Altoona.'],['NORA','My dog\'s name is Biscuit. He\'s an idiot.'],'She looks down at the gown like she\'s never seen it.'],
 noraCall:['You say her name. Not Mara. Nora. Like her mom says it, calling her in for dinner.',['NORA','...What?'],'She turns around. She looks at the columns, and the candles, and you.',['NORA','I want to go home.']],
 noraSlow:['You don\'t try to talk her out of anything. You go up the dais steps and stand next to her until she gets tired of standing.','After a long while she takes your arm, the way you\'d take an usher\'s.',['NORA','My feet hurt.']],
 noraGo:'Nora walks back off the dais to the stage-left wing in her bare feet, without looking back, and out into the Whitlow.',
 noraNo:'She doesn\'t hear you. She\'s listening for her line.',
 // the boss
 bossQ:'The figure at the arch turns a page and holds out its hand, the way a stage manager holds you in the wings before your cue.',
 bossOpts:['Go on','Not yet'],
 boss1:['It closes the book on one finger. Its court coat is too long, and its lining is yellow, and torn.','No mouth. You hear it anyway, right at your ear, the way a court calls a name.',['THE CHAMBERLAIN','Line?']],
 bossNora:'Behind you, on the dais, Nora hasn\'t moved.',
 bossSimon:'Out past the footlights, very faintly, the house lights come up. Somebody\'s walking out onto the stage on the other side to stop the show.',
 bossScript:'It turns a page, and another, looking for something that isn\'t there anymore.',
 bossIntro:'The Chamberlain calls places!',
 bossThin:'It\'s not all here. Somebody\'s taken its pages.',
 bossStrong:'It\'s been fed. Somewhere else, somebody let something like it finish.',
 bossIdent:'You already know what it fears: fire, and light it didn\'t ask for.',
 bossHand:'brings the prompt book down on',
 lineQ:'"Line?" it whispers, right at someone\'s ear.',
 lineFail:'{t} says a line that isn\'t {t.theirs}, in a voice that isn\'t {t.theirs}, and stands there waiting for the next one.',
 lineOk:'{t} doesn\'t take it.',
 places:'"Places," it whispers to everyone at once.',
 bossPhase:'It turns to the last page of Act One. Every candle in the court leans the same way.',
 bossHeal:'The yellow lining knits. It mends {n}.',
 bossNoHeal:'The lining tries to knit and can\'t. Somebody took its pages. Somebody\'s stopping the show.',
 curtain:'The curtain comes down on everybody at once!',
 calls:'It leans down to Nora and whispers her first line of the second act. She opens her mouth to say it.',
 callsGone:'You don\'t hear it. Nobody will ever hear it. The dais is empty.',
 callsH:'Nora took the line',
 // ending
 end1:['The Chamberlain closes its book. Then it just isn\'t there, the way a name isn\'t, once it\'s been called.','The columns go first, then the candles, then the drapes. Then it\'s the Whitlow\'s stage, and the traveler, and the work lights, and somebody out front yelling for an usher.'],
 dawn:'Saturday morning. Frost on the quad. Somebody\'s put the ghost light back center stage and switched it on.',
 dawnNora:'Nora Pike sleeps for nineteen hours in the infirmary. When she wakes up she asks for her phone, and calls home, and asks how Biscuit is.',
 dawnNoraLost:'Nora Pike\'s bed in Hale Hall is made. Her mother drives in from Altoona and sits on it for an hour. The college sends a letter.',
 dawnWorst:'At the center of the Whitlow\'s stage, a pair of sneakers, laces tied. Nobody touches them for a week.',
 dawnSimon:'Simon Reyes cancels the run. He calls Nora\'s mother himself, and then he opens a Christmas card from three years ago.',
 dawnSimonGone:'Simon Reyes is gone by Monday. His office is cleared out. He leaves the ghost light on.',
 dawnScript:'The typescript is out of the Whitlow, and the costume shop is just a costume shop.',
 dawnNoScript:'The trunk sits in the costume shop with Walter\'s typescript in it. Next fall, somebody will open it.',
 dawnRosa:{clean:'Rosa takes her headset off for the first time in nine days and signs the callboard R. DELGADO, and goes to breakfast.',
  costly:'Rosa is herself at breakfast. She keeps her headset on all day, listening to a channel nobody\'s on.',
  worst:'Rosa walks out of the Whitlow at dawn in her blacks, with her prompt book and her headset on, and turns toward the highway like somebody called places. Nobody sees her again.'},
 dawnMaddie:'Maddie\'s mother takes her to the Maple Diner for pancakes. Maddie tells her she had a dream about waiting.',
 // overstepping
 forgive:[['ROSA','(on the phone) I told Kowalski you were with me. He\'s letting it go. Once.']],
 noticed:['Dean Voss checks the donor list twice when she sees you on the quad.','Word\'s around campus: the alumni ask a lot of questions about a student play.'],
 chief:['A borough cruiser pulls up outside the Ashby Inn and stays there.',['CHIEF TOMCZAK','Ray Tomczak, Ashby police. You folks are the alumni?'],['CHIEF TOMCZAK','I went here. I don\'t remember you. Have a nice visit.'],'Lydia Brandt stops answering her phone. Ezra Finch wants a reason.'],
 call:['The inn\'s phone rings at the front desk. Mrs. Odell hands it over with two fingers.',['BIG HAT','I\'m gettin\' calls from Harrisburg. People in Harrisburg don\'t call me. Tighten it up.']],
 feds:['Three men in dark suits get out of a black car by the college gate.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the theater.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down on the brick path in the leaves. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The phone at the inn\'s front desk rings. Mrs. Odell hands it over: "For you. He didn\'t say please."',
 bigHat0:[['BIG HAT','Curtain\'s in three hours. Tell me what you got.']],
 hunch:'It isn\'t just Nora. It\'s the part. Somebody played Mara before.',
 bigHatAsk:'What\'s that play doin\' to those kids, Agent?',
 bigHatOpts:['It\'s a stunt. Somebody\'s scaring the cast for publicity.','It was written to finish an older play. Its lead goes on into Act II and doesn\'t come back.','Simon Reyes is pushing them past breaking, like he did in Ohio.'],
 bigHatRight:[['BIG HAT','...June Albright in \'53. Nora on Friday.'],['BIG HAT','Then you get behind that curtain before Act II and you bring her off. Call her by her own name. And don\'t let anybody strike that light.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','He\'s doin\' somethin\'. Lot of somethin\'. That ain\'t the whole of it, though.']],
 bigHatWrong:[['BIG HAT','A stunt. Uh huh.'],['BIG HAT','You spent your whole day on a stunt? Get to that theater.']],
 // ---- the debrief (the Starlite's booth again) ----
 db:{
  clean:[['BIG HAT','Nora Pike slept nineteen hours and called her mother. Her mother called me. I don\'t know how she got the number.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','College says opening night was postponed. Paper says "wiring". Paper\'s not wrong.'],['BIG HAT','{v} outta {n} came off that stage.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You stopped it. It was already done with her.'],['BIG HAT','Her mother drove in from Altoona. Sat on the bed. College sent a letter.'],['BIG HAT','Sit.']],
  wrong:['BIG HAT','A stunt. You told me a stunt. I\'m puttin\' that on my fridge.'],
  simon:['BIG HAT','Director called the hotline. Said thank you. Said he opened a card. I don\'t know what that means. Don\'t tell me.'],
  fought:['BIG HAT','Man named Carl Brandt filed a complaint. Says lawyers beat him up in his sister\'s parlor. Paper ran it under the corn prices.'],
  badge:['BIG HAT','Badge. You showed a badge. In a town with one stoplight. They\'re still talkin\' about it at the diner.'],
  maddie:['BIG HAT','Somebody\'s mother from Erie sent me a thank-you card. No return address. Grocery-store flowers on the front.'],
  burned:['BIG HAT','Whatever you burned in that farmhouse, don\'t tell me. I can smell it on you.'],
  late:['BIG HAT','Next time somethin\'s on a clock, mind the clock.'],
  read:['BIG HAT','You read it. I can tell. Sit down before you fall down.'],
  fire:'A fire-marshal closure',firePass:[['BIG HAT','Fire marshal shut the Whitlow. Wirin\' from 1950. Fire marshal\'s satisfied. Fire marshal\'s always satisfied.']],
  co:'Carbon monoxide in Hale Hall',coPass:[['BIG HAT','Bad boiler on the second floor. Kids sleepwalkin\', seein\' things. Gas company\'s satisfied.']],
  weak:'Stage fright',weakPass:[['BIG HAT','Stage fright. Whole cast. Uh huh. It\'s a college. Everybody believes it.']],
  easy:'A donor\'s complaint',easyPass:[['BIG HAT','Rich alumni complained. College postponed the show to keep the money. Happens every year. Nobody looked twice.']],
  safe:'Already filed: opening night was postponed',safePass:[['BIG HAT','Show got postponed. That\'s what the town\'ll say. Towns like a postponement.']]},
 filed:['BIG HAT','That script goes in a box. The box goes in a vault. The vault goes under another vault.'],
 filedSide:['BIG HAT','A page outta a play. Somebody underlined somebody. That goes in a box too.'],
 popcorn:['BIG HAT','Popcorn. Made it in the old machine downstairs. It\'s been in there since \'94. Eat it.'],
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

// The case board card (spec 033, The card).
const caseCard={file:12,title:'GHOST LIGHT',town:'ASHBY',place:'FALL PLAY · ASHBY COLLEGE, PA',
 hook:['The fall play has no author\'s name.','Its lead answers to her role now.'],pin:'#9a4fd0'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'staged' in tags: things out of the play.
const PLAY_T=['unnatural','burns','staged'];
const EN={
 // the Brandts in the parlor (a human story fight, 2 skulls, 29 HP in all): Carl and Lonnie run at half HP. Persuade's
 // Lean on them, or Empathy, stops it before it starts; so does a badge (public).
 carl:{name:'Carl',tier:'weak',hp:8,dex:10,hit:40,dmg:'1d3',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Scared of 1953 and of lawyers. He\'ll run for the barn the second it hurts.',moves:[['hit',1]],verb:'swings the fire poker at',die:'runs out the back door, holding his arm',face:[10,2,20]},
 wade:{name:'Wade',tier:'ordinary',hp:12,dex:11,hit:50,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',
  weakLine:'Human. Twenty, a ball bat, something to prove to his dad. A flashbang or a badge stops him for a second.',moves:[['hit',1]],verb:'swings the ball bat at',die:'sits down hard on the rug',face:[10,2,20]},
 lonnie:{name:'Lonnie',tier:'ordinary',hp:9,dex:9,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. The hired man. Paid by the hour. He\'ll run first chance.',moves:[['hit',1]],verb:'swings a feed scoop at',die:'backs out the front door to his truck',face:[10,2,20]},
 // the understudies (an unnatural story fight, 2 skulls, 24 HP): two costumes off the dress forms, nobody in them
 under1:{name:'The understudy',tier:'ordinary',hp:12,dex:9,hit:45,dmg:'1d4',skulls:2,tags:PLAY_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'A 1953 gown with nobody in it. Fire takes it fast. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'wraps a sleeve round',
  sanText:'"Line?" it asks, with no mouth.',sanHit:['0','1'],die:'comes apart into fabric and pins',face:[10,0,20],
  horror:{tier:'severe',kind:'unnatural'}},
 under2:{name:'The understudy',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:PLAY_T,resist:['bleed','poison'],weak:'fire',
  weakLine:'A court coat with nobody in it. Fire takes it fast. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'bows, and strikes',
  sanText:'It bows to a king who isn\'t there.',sanHit:['0','1'],die:'falls in a heap, its buttons rolling',face:[10,0,20]},
 // the Whitlow's roamers (night 2): the usher guards Maddie, the page the Lantern Box, the herald the booth door
 usher:{name:'The usher',tier:'tough',hp:16,dex:8,hit:50,dmg:'1d4+1',skulls:2,tags:PLAY_T,resist:['shaken'],weak:'fire',
  weakLine:'Court livery with something wearing it, a program in each hand. Fire takes it fast.',moves:[['hit',1]],verb:'shows to a seat',die:'folds up like a program',face:[12,0,24],
  horror:{tier:'disturbing',kind:'unnatural'}},
 page:{name:'The page',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:PLAY_T,resist:['shaken'],weak:'fire',
  weakLine:'A court page, too tall, with a taper. Fire takes it fast.',moves:[['hit',2],['san',1]],verb:'jabs the taper at',
  sanText:'"The lamps must stay lit," it says. Its taper isn\'t.',sanHit:['0','1'],die:'snuffs out like a taper',face:[10,0,20]},
 herald:{name:'The herald',tier:'ordinary',hp:10,dex:13,hit:45,dmg:'1d3+1',skulls:1,tags:PLAY_T,resist:['shaken'],weak:'fire',
  weakLine:'A herald knocking for silence. Fire takes it fast.',moves:[['hit',1]],verb:'brings the staff down on',die:'goes quiet',face:[10,0,20]},
 // the neighbor (night 2, only with one earlier case's mark)
 neighbor:{name:'The neighbor',tier:'ordinary',hp:11,dex:10,hit:45,dmg:'1d4',skulls:1,tags:['unnatural','burns'],resist:['bleed'],weak:'fire',
  weakLine:'Not from the play. Fire takes it fast. It isn\'t out of the play. It\'s from somewhere else.',moves:[['hit',2],['san',1]],verb:'holds out the basket to',
  sanText:'"Is this the right house?" it asks, very politely.',sanHit:['0','1'],die:'comes apart like ash off a fire',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the Chamberlain (tuned Dec 3, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: fire (burns).
 chamberlain:{name:'The Chamberlain',tier:'boss',boss:true,hp:62,dex:9,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:['unnatural','burns','staged'],resist:['stun2','poison','bleed'],weak:'fire',
  weakLine:'A court coat with something wearing it, and a book of everybody\'s lines. Fire does double. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['line',2],['places',1]],verb:TEXT.bossHand,allText:TEXT.curtain,sanText:TEXT.places,sanHit:['0','1'],die:'closes its book',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments.
const HORRORS={
 noraN1:{id:'noraN1',tier:'unsettling',kind:'helplessness',label:'Nora on the dais'},
 dancers:{id:'dancers',tier:'unsettling',kind:'unnatural',label:TEXT.dancersH},
 take:{id:'take',tier:'unsettling',kind:'unnatural',label:TEXT.takeH},
 read:{id:'read',tier:'severe',kind:'unnatural',label:TEXT.readH,text:1},
 ghost:{id:'ghostHigh',tier:'unsettling',kind:'unnatural',label:TEXT.ghostH},
 court:{id:'court',tier:'shattering',kind:'unnatural',all:true,label:TEXT.courtH},
 calls:{id:'calls',tier:'severe',kind:'helplessness',all:true,label:TEXT.callsH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH}
};
const CASE_ITEMS={
 script:{name:'The typescript',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'Eighty-one pages of onionskin tied with a shoelace. THE LAMPLIGHTER\'S COURT, and no name under it. Warm, like it\'s been in somebody\'s lap.'},
 side:{name:'Rosa\'s page',noun:'Rosa\'s page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page out of a play, older than Walter\'s typescript, a list of parts. One is underlined in yellow pencil, twice. In the margin, in pencil: Rosa.'},
 boothkey:{name:'Walter\'s key',noun:'Walter\'s key',type:'Tool',kind:'ordinary',pin:1,passive:1,desc:'A small brass key on a faded ribbon, stamped WHITLOW. Walter Brandt wore it round his neck for seventy-three years.'}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a college town in October
const LOOT=['energy','painkillers','bandage','cigs','booze'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['rooms','nora','trunk','june','source','simon'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: Friday's curtain. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};
const late=()=>clock()>=3;

// ================= THE DAYS =================
// G.flags.ph: 0 day 1 (Wednesday afternoon), 1 night 1 (the late rehearsal and the dorm), 2 day 2 (Thursday, the trunk's
// trail), 3 night 2 (opening night) (spec 033, Day and night). Each turn waits for Go on / Not yet naming what closes.
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// overstepping: which step the case is on (quiet case: Clean, Noticed, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const chief=()=>!!G.flags.chief;
const noticed=()=>stepAt('Noticed');
// the briefing's edges (spec 013): Occult and Bureaucracy all case (rollMod), Empathy with Nora
const noraMod=()=>intelOn('nora')?10:0;
// what the case reads from earlier cases (spec 025; the secret case file says what each one is)
const hwStep=()=>hasMark('s2-high-water.end-clean')?-1:hasMark('s2-high-water.end-worst')?1:0;
const p4Open=()=>hasMark('s2-phase-four.door-open');
const p4Shut=()=>!p4Open()&&hasMark('s2-phase-four.door-shut');
const scriptOut=()=>!!G.flags.scriptOut;

// ================= THE ROOMS IN HALE HALL (spec 026, Changed room) =================
// Four rooms, each with an everyday state 'a' and a changed state 'b' (the play's set for whoever lives there): 201 the
// throne room, 202 the gallery, 203 the ballroom, 204 the stair. The case file's triggers: 201 is changed from night 1
// on, by day too; 202 and 203 are changed at night; 204 at night, or the whole case with an earlier case's mark. They
// change only on a turn of the day, while the party is at the inn, so never on screen. On night 2 the stage is changed
// too ('b'): its traveler opens onto the court, the finale area.
const ROOMS=['r201','r202','r203','r204'];
const setRooms=()=>{const S=shiftS(),p=ph(),N=isNight();
 StudioShift.set(S,'r201',p>=1?'b':'a');StudioShift.set(S,'r202',N?'b':'a');StudioShift.set(S,'r203',N?'b':'a');
 StudioShift.set(S,'r204',N||p4Open()||p4Shut()?'b':'a');StudioShift.set(S,'theater',p===3?'b':'a')};
const changed=id=>mapState(id)==='b';

// ================= MAPS =================
// Every map is drawn by cases/ghost-light-art.js from M.ground, M.pieces and M.light. M.g is what blocks.
// Ground letters (none in engine.js's BLOCK set): 'g' grass under the maples, ',' brick paving, 's' a stone sidewalk,
// 'a' asphalt; inside: 'b' stage boards, 't' the stage steps, 'h' the house's carpet, 'r' the aisle runner, 'w' wood
// floor, 'n' linoleum, 'c' carpet, 'd' the dorm hall's carpet, 'q' concrete, and in the changed rooms and the court 'm'
// marble and 'z' parquet.
function blank(id,name,W,H,fillCh,lt){const ground=mk(W,H,fillCh),g=mk(W,H,fillCh);
 return{id,name,w:W,h:H,ground,g,pieces:[],O:{},npcs:[],warps:{},light:lt||light(),ph:ph(),art:window.GLA,creep:'late'}}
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
// the shift exits (spec 026): the doors whose way can change
const shiftExits=(M,name)=>Object.entries(shiftWarps(name)).forEach(([k,f])=>{const[x,y]=k.split(',').map(Number);open(M,x,y);
 M.warps[k]=async()=>{const m0=G.map;await f();if(G.map!==m0&&G.M.arrive)await G.M.arrive()}});   // the new place's arrival (the court's first look) plays too
const maples=(M,list)=>list.forEach(([x,y],i)=>{put(M,'maple',x,y,1,1,{v:(x*3+y)%3});M.O[x+','+y]=look(TEXT.maple)});
const lamps=(M,list)=>list.forEach(([x,y])=>{put(M,'lamp',x,y);M.O[x+','+y]=look(TEXT.lamp)});
const benches=(M,list)=>list.forEach(([x,y])=>{put(M,'bench',x,y,2,1);lookAll(M,row(x,y,2),TEXT.bench)});
// a building on an outdoor map: its piece, its front row looks, and the door tile left open (it bounces unless warped)
function building(M,k,x,y,w,h,dx,text,o={}){put(M,k,x,y,w,h,Object.assign({walk:1,door:dx},o));block(M,x,y,w,h);lookAll(M,row(x,y+h-1,w),text);return{dx,dy:y+h-1}}

// ---- THE QUAD (44 x 34) ----
// Rows 0-1 the sky over the far maples; the north row of buildings (rows 2-9, doors on row 9): the Whitlow Theater, the
// chapel, the library with its steps, Hale Hall. The upper path (rows 12-13), the lawn with maples, benches and the
// sundial plaza; the middle row (rows 18-25, doors on row 25): the Belfry coffee shop and Old Main; the lower path (rows
// 27-28); a low brick wall (row 31) with the college gate (x 20-23) out to Main Street (the street beyond, rows 32-33).
function buildQuad(){const N=isNight(),day=!N,M=blank('quad','THE QUAD · ASHBY COLLEGE',44,34,'g');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,44,10);put(M,'skyline',0,0,44,2,{walk:1});
 // paths: the upper path, the walk down the middle to the gate, a plaza round the sundial, the lower path, door paths
 lay(M,0,12,44,2,',');lay(M,21,14,2,18,',');lay(M,17,16,10,4,',');lay(M,0,27,44,2,',');
 lay(M,5,10,2,2,',');lay(M,16,10,1,2,',');lay(M,24,11,6,1,',');lay(M,38,10,2,2,',');lay(M,5,26,1,1,',');lay(M,34,26,1,1,',');
 // the north row
 building(M,'whitlow',1,2,10,8,5,TEXT.whitlow);door(M,5,9,'theater',10,18,'up');door(M,6,9,'theater',11,18,'up');
 building(M,'chapel',13,2,7,8,16,TEXT.chapel);open(M,16,9);bounceDir(M,['16,9'],TEXT.chapelShut,'down');
 // the chapel's shady side: the mushrooms after rain (by day)
 M.O['13,9']={name:'CHAPEL SIDE',look:()=>said(day&&tripping(lead())?TEXT.chapelShroom:TEXT.chapelSide),opts:()=>N?[]:[{use:'sweep',label:'Search the wet grass',once:'chapelShroom',ok:async()=>{await said(TEXT.chapelShroom);await pickup('shrooms');checkpoint()},fail:()=>said('Wet grass and a lost glove. You\'re missing something.')}]};
 building(M,'hall',22,2,10,8,26,TEXT.library,{stories:3,lib:1,door2:1});
 if(day){door(M,26,9,'archives',7,8,'up');door(M,27,9,'archives',8,8,'up')}else{open(M,26,9);open(M,27,9);bounceDir(M,['26,9','27,9'],TEXT.libShut,'down')}
 put(M,'libsteps',24,10,6,1,{walk:1});lookAll(M,row(24,10,6),TEXT.libSteps);lay(M,24,10,6,1,',');
 building(M,'hall',34,2,10,8,38,TEXT.hale,{stories:3,dorm:1,door2:1});door(M,38,9,'hale',11,7,'up');door(M,39,9,'hale',12,7,'up');
 // the middle row: the Belfry and Old Main
 building(M,'coffee',2,19,6,7,5,TEXT.coffee);open(M,5,25);bounceDir(M,['5,25'],N?TEXT.coffeeNight:TEXT.coffeeShut,'down');
 building(M,'hall',28,18,12,8,34,TEXT.admin,{stories:2,admin:1});open(M,34,25);bounceDir(M,['34,25'],TEXT.adminShut,'down');
 // the sundial, the maples, lamps and benches
 put(M,'sundial',19,17);M.O['19,17']=look(TEXT.sundial);
 maples(M,[[2,15],[9,16],[14,15],[30,15],[36,16],[41,15],[11,22],[16,23],[25,22],[42,22],[3,30],[10,29],[16,30],[28,29],[35,30],[41,29]]);
 lamps(M,[[4,14],[19,14],[25,14],[40,14],[20,26],[23,26],[8,29],[36,29]]);
 benches(M,[[11,14],[31,14],[13,29],[30,29]]);
 // the chalk on the paths (the creep's), the wall and the gate, the street beyond
 lookAll(M,['8,12','9,12','21,22','22,22','33,27','34,27'],TEXT.chalk);
 put(M,'lowwall',0,31,44,1,{walk:1,gap:[20,23]});block(M,0,31,20,1);block(M,24,31,20,1);lookAll(M,row(0,31,20).concat(row(24,31,20)),TEXT.wall);
 lay(M,0,32,44,2,'a');block(M,0,32,20,2);block(M,24,32,20,2);lay(M,20,31,4,3,',');M.O['19,31']=M.O['24,31']=look(TEXT.gate);
 for(const x of[20,21,22,23])M.warps[x+',33']=()=>goTo('main',1,12,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'voss',x:33,y:26,dir:'down'},{id:'kowalski',x:23,y:30,dir:'up'},{id:'f1',x:10,y:13,dir:'right',talkAs:'student'},{id:'f2',x:6,y:26,dir:'down',talkAs:'barista'});
 else if(ph()===1)NP.push({id:'kowalski',x:22,y:20,dir:'down'});
 else if(ph()===2)NP.push({id:'voss',x:35,y:27,dir:'left'},{id:'kowalski',x:19,y:13,dir:'down'},{id:'f1',x:30,y:13,dir:'left',talkAs:'student'});
 else NP.push({id:'kowalski',x:7,y:11,dir:'down'},{id:'f1',x:8,y:13,dir:'up',talkAs:'crowd'},{id:'f2',x:12,y:13,dir:'up',talkAs:'crowd'});
 M.npcs=folkOf(NP);M.arrive=quadArrive;
 return M}

// ---- interiors: the back wall three tiles tall, a door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.84;M.warm=o.warm||'#ffd8a8';if(o.creep)M.creep=o.creep;
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor,changed:o.changed});return M}

// ---- THE WHITLOW THEATER (22 x 20): the stage and the house ----
// The stage (rows 3-9) under its back wall (rows 0-2: brick painted black, the traveler, the stage-left door to the green
// room at x 2 and the stage-right door to the costume shop at x 19); the fly rail down the left wing, black legs at x 4
// and x 17, the ghost light center stage, the stage manager's table downstage right. The apron (row 10) with steps down
// at x 3 and x 18; the house (rows 11-18): a cross aisle, five rows of seats either side of the center aisle, the back
// aisle; the bottom wall's lobby doors (x 10-11) out to the quad and the booth door (x 2). Night 2 is the danger zone:
// three things out of the play walk the house, and the traveler (x 10-11, row 2) opens onto the court.
const BEAT={usher:[[1,13],[1,14],[1,15],[1,16],[1,17],[2,17],[3,17],[4,17]],page:[[20,12],[20,13],[20,14],[20,15],[20,16],[20,17],[19,17],[18,17]],
 herald:[[3,18],[4,18],[5,18],[6,18],[7,18],[8,18]],neighbor:[[5,7],[6,7],[7,7],[8,7],[8,8],[7,8],[6,8],[5,8]]};
function buildTheater(){const N=isNight(),F=G.flags,p=ph(),M=blank('theater','THE WHITLOW THEATER',22,20,'h');M.alpha=N?.62:.8;M.warm='#fff0c8';
 block(M,0,0,22,3);block(M,0,0,1,20);block(M,21,0,1,20);block(M,0,19,22,1);
 put(M,'stagewall',0,0,22,3,{walk:1,shut:p===3});lookAll(M,row(5,2,12),p===3?TEXT.travelShut:TEXT.backWall);lookAll(M,['3,2','18,2'],TEXT.travel);
 lay(M,1,3,20,7,'b');
 block(M,1,10,20,1);put(M,'apron',1,10,20,1,{walk:1});lookAll(M,row(4,10,14),TEXT.apron);lay(M,3,10,1,1,'t');lay(M,18,10,1,1,'t');
 lay(M,1,11,20,1,'r');lay(M,10,12,2,5,'r');lay(M,1,12,1,5,'r');lay(M,20,12,1,5,'r');lay(M,1,17,20,2,'r');
 for(let y=12;y<=16;y++){put(M,'seats',2,y,8,1,{aisle:'right'});put(M,'seats',12,y,8,1,{aisle:'left'});lookAll(M,row(2,y,8).concat(row(12,y,8)),TEXT.seats)}
 door(M,2,2,'greenroom',7,7,'up');M.O['1,3']=look(TEXT.stageL);door(M,19,2,'costume',7,7,'up');M.O['20,3']=look(TEXT.stageR);
 put(M,'flyrail',1,3,1,4);lookAll(M,['1,3','1,4','1,5','1,6'],TEXT.flyrail);
 put(M,'leg',4,3,1,3);put(M,'leg',17,3,1,3);lookAll(M,['4,3','4,4','4,5','17,3','17,4','17,5'],TEXT.leg);
 put(M,'ghostlight',10,5,1,1,{lit:N});
 M.O['10,5']=p===1?{name:'GHOST LIGHT',look:TEXT.ghostNight}:look(N?TEXT.ghostNight:TEXT.ghostDay);
 // the hidden hotspot (Mushrooms): the ghost light on night 1, while the lead is High
 if(p===1)hotAll(M,['10,5'],{hidden:'mushrooms',name:'GHOST LIGHT',look:readGhost,used:()=>has('ghost')});
 put(M,'smtable',14,8,2,1);lookAll(M,['14,8','15,8'],TEXT.smTable);
 door(M,10,19,'quad',5,10,'down');door(M,11,19,'quad',6,10,'down');lookAll(M,['9,18','12,18'],TEXT.lobby);
 door(M,2,19,'booth',6,5,'up');M.O['3,18']=look(TEXT.boothDoor);
 // night 2: the traveler opens onto the court (a wrong door, spec 026)
 if(p===3)shiftExits(M,'theater');
 const NP=[];
 if(p===0)NP.push({id:'simon',x:10,y:8,dir:'down'},{id:'nora',x:8,y:6,dir:'right'},{id:'rosa',x:15,y:9,dir:'up'},{id:'jonah',x:5,y:7,dir:'right'});
 else if(p===1)NP.push({id:'simon',x:10,y:11,dir:'up',talkAs:'simonN1'},{id:'rosa',x:15,y:9,dir:'up'});
 else if(p===2)NP.push({id:'rosa',x:15,y:9,dir:'up'},{id:'simon',x:10,y:14,dir:'up'});
 else{NP.push({id:'rosa',x:15,y:9,dir:'up'});if(!F.maddie)NP.push({id:'maddie',x:1,y:12,dir:'right',talkAs:'maddieN2'});if(F.simonIn)NP.push({id:'simon',x:12,y:17,dir:'up'})}
 M.npcs=folkOf(NP);
 if(p===3){
  put(M,'lbox',19,16,1,1,{walk:1});hotAll(M,['19,16'],{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:whitlow']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:whitlow']});
  M.roamers=[
   {id:'usher',types:['usher'],sprite:'usher',name:'The usher',skulls:2,tags:PLAY_T,path:BEAT.usher,look:'Something in court livery walks the left aisle with a program in each hand, showing nobody to their seats. It keeps smiling at Maddie.',guard:walkMaddie,after:houseCheck},
   {id:'page',types:['page'],sprite:'page',name:'The page',skulls:1,tags:PLAY_T,path:BEAT.page,look:'A court page, too tall for his clothes, walks the right aisle with an unlit taper, stopping at the back row every time.',guard:openBox,after:houseCheck},
   {id:'herald',types:['herald'],sprite:'herald',name:'The herald',skulls:1,tags:PLAY_T,path:BEAT.herald,look:'A herald in a tabard walks the back of the house by the booth door, knocking a staff on the floor for silence.',guard:null,after:houseCheck}];
  if(p4Open())M.roamers.push({id:'neighbor',types:['neighbor'],sprite:'neighbor',name:'The neighbor',skulls:1,tags:['unnatural','burns'],path:BEAT.neighbor,look:TEXT.neighborLook,guard:null,after:houseCheck});
  M.danger=true}
 M.arrive=theaterArrive;return M}
// ---- THE GREEN ROOM (14 x 9), off stage left ----
function buildGreen(){const M=room('greenroom','GREEN ROOM',14,9,'w',{alpha:.72});
 put(M,'mirrorwall',2,0,6,3,{walk:1});put(M,'mcounter',2,3,6,1);lookAll(M,row(2,3,6).concat(row(2,2,6)),TEXT.mirror);
 put(M,'callboard',9,0,3,3,{walk:1});hotAll(M,row(9,2,3),callboardSpot());
 put(M,'coffeepot',12,3);M.O['12,3']=look(TEXT.gCoffee);put(M,'minifridge',1,5);M.O['1,5']=look(TEXT.gFridge);
 put(M,'couch',8,6,3,1);lookAll(M,row(8,6,3),TEXT.gCouch);put(M,'rug',3,5,4,2,{walk:1});
 door(M,7,8,'theater',2,3,'down');
 const NP=ph()===0||ph()===1?[{id:'dev',x:4,y:5,dir:'down'},{id:'maddie',x:10,y:4,dir:'left'}]:ph()===2?[{id:'jonah',x:6,y:5,dir:'up'}]:
  [{id:'dev',x:4,y:5,dir:'down'},{id:'jonah',x:6,y:6,dir:'up'}];
 M.npcs=folkOf(NP);return M}
// ---- THE COSTUME SHOP (14 x 9), off stage right: racks, dress forms, the sewing table and the donated trunk ----
function buildCostume(){const F=G.flags,M=room('costume','COSTUME SHOP',14,9,'n',{alpha:.74});
 put(M,'hatshelf',1,0,5,3,{walk:1});lookAll(M,row(1,2,5),TEXT.hats);
 put(M,'rack',1,4,4,1,{v:0});put(M,'rack',1,6,4,1,{v:1,scarf:1});lookAll(M,row(1,4,4),TEXT.rack);lookAll(M,row(1,6,4),TEXT.rackScarf);
 put(M,'form',8,3,1,1,{bare:!!F.under});put(M,'form',10,3,1,1,{v:1,bare:!!F.under});lookAll(M,['8,3','10,3'],F.under?TEXT.formEmpty:TEXT.form);
 put(M,'sewing',7,6,3,1);lookAll(M,row(7,6,3),TEXT.sewing);
 put(M,'trunk',11,6,2,1);hotAll(M,['11,6','12,6'],trunkSpot());
 put(M,'costwin',7,0,5,3,{walk:1});
 door(M,7,8,'theater',19,3,'down');
 M.npcs=folkOf(ph()===2?[{id:'maddie',x:5,y:5,dir:'left'}]:[]);return M}
// ---- THE BOOTH (12 x 7), up the stairs at the back of the house ----
function buildBooth(){const F=G.flags,M=room('booth','THE BOOTH',12,7,'n',{alpha:.6});
 put(M,'port',2,0,8,3,{walk:1});lookAll(M,row(2,2,8),isNight()?TEXT.portNight:TEXT.port);
 put(M,'lightboard',2,3,3,1);lookAll(M,row(2,3,3),TEXT.board);
 put(M,'sounddesk',7,3,3,1);lookAll(M,row(7,3,3),TEXT.sound);
 put(M,'cabinet',10,0,1,3,{walk:1,open:!!F.cab});M.O['10,2']=cabinetSpot();
 door(M,6,6,'theater',2,18,'up');
 M.npcs=folkOf(ph()===0?[{id:'f3',x:5,y:4,dir:'up',talkAs:'tech'}]:[]);return M}

// ---- HALE HALL, the second-floor hallway (24 x 9) ----
// Four rooms' number doors in the back wall (201 at x 3, 202 at 8, 203 at 13, 204 at 18), bulletin boards between, the
// fire door at x 22; the stairs down to the front doors (x 11-12) in the bottom wall. At night a changed room's door shows
// a line of the wrong light under it. By day, going into a student's room means getting past Officer Kowalski's rounds.
const ROOMX={r201:3,r202:8,r203:13,r204:18};
function buildHale(){const F=G.flags,M=room('hale','HALE HALL · SECOND FLOOR',24,9,'d',{alpha:.7,warm:'#f4ecc8'});
 for(const[r,x]of Object.entries(ROOMX)){put(M,'numdoor',x,0,1,3,{walk:1,num:r.slice(1),changed:changed(r)});open(M,x,2);
  M.warps[x+','+2]=!isNight()&&!F['in'+ph()]?()=>dayDoor(r):()=>goTo(r,6,6,'up');
  lookAll(M,[(x-1)+',2',(x+1)+',2'],changed(r)&&isNight()?TEXT.changedLine:TEXT.doorRoom)}
 // Room 204 sealed by an earlier case's mark: it won't open, and the set list is under the door
 if(p4Shut()){const x=ROOMX.r204;M.warps[x+',2']=async()=>{await play(TEXT.sealed204);G.dir='down';await stepBack()};M.O[(x+1)+',2']=Object.assign(listSpot(),{name:'UNDER 204\'S DOOR',look:TEXT.under204})}
 put(M,'notices',5,0,2,3,{walk:1,seed:1});put(M,'notices',15,0,2,3,{walk:1,seed:2});lookAll(M,['5,2','6,2','15,2','16,2'],TEXT.notices);
 put(M,'hallwin',10,0,2,3,{walk:1});lookAll(M,['10,2','11,2'],TEXT.hallWin);
 put(M,'firedoor',22,0,1,3,{walk:1});open(M,22,2);bounceDir(M,['22,2'],TEXT.fire,'down');
 put(M,'fountain',20,3);M.O['20,3']=look(TEXT.fountain);put(M,'recycle',1,3);M.O['1,3']=look(TEXT.recycle);put(M,'lounge',21,6);M.O['21,6']=look(TEXT.lounge);
 door(M,11,8,'quad',38,10,'down');door(M,12,8,'quad',39,10,'down');
 M.npcs=folkOf(ph()===0?[{id:'f1',x:16,y:5,dir:'left',talkAs:'student'}]:ph()===1?[{id:'jonah',x:16,y:5,dir:'left'}]:ph()===2?[{id:'kowalski',x:20,y:5,dir:'left'}]:[]);
 M.arrive=haleArrive;
 return M}
// ---- THE FOUR ROOMS (12 x 8 each) ----
// Everyday (state 'a'): a dorm room with a bed, a desk, the window, its owner's things. Changed (state 'b'): its owner's
// set from the play, somewhere grander and older in pallid light, its floor marble or parquet, the dorm's door the same
// door in the same place (6, 7), always back to the hallway. Never a lake, twin suns, black stars or Carcosa (spec 033,
// Must stay true).
const OWNER={r201:'nora',r202:'maddie',r203:'dev',r204:'jonah'};
function buildRoom(id){const B=changed(id),F=G.flags,kind={r201:'throne',r202:'gallery',r203:'ballroom',r204:'stair'}[id];
 const M=room(id,B?'ROOM '+id.slice(1)+'?':'ROOM '+id.slice(1),12,8,B?(id==='r201'||id==='r203'?'m':'z'):'c',{alpha:B?.42:.7,warm:B?'#f4eebc':'#ffe0b0',changed:B?kind:null});
 M.changedRoom=B;
 if(!B){
  put(M,'bed',1,3,2,2,{v:id});lookAll(M,['1,3','2,3','1,4','2,4'],TEXT.bed);put(M,'desk',8,3,2,1,{v:id});lookAll(M,['8,3','9,3'],TEXT.desk);
  put(M,'dwin',4,0,3,3,{walk:1});lookAll(M,row(4,2,3),TEXT.dWin);put(M,'minifridge',10,5);M.O['10,5']=look(TEXT.minifridge);
  if(id==='r201'){put(M,'notewall',7,0,3,3,{walk:1});lookAll(M,row(7,2,3),TEXT.noraWall)}
  else if(id==='r202'){put(M,'lights',7,0,4,3,{walk:1});lookAll(M,row(7,2,3),TEXT.plants);put(M,'plant',3,6);M.O['3,6']=look(TEXT.plants)}
  else if(id==='r203'){put(M,'posterwall',7,0,3,3,{walk:1});lookAll(M,row(7,2,3),TEXT.posters);put(M,'guitar',3,6);M.O['3,6']=look(TEXT.guitar);put(M,'beanbag',8,6);M.O['8,6']=look(TEXT.beanbag)}
  else{put(M,'posterwall',7,0,3,3,{walk:1,v:1});lookAll(M,row(7,2,3),TEXT.posters);put(M,'laundry',3,6);M.O['3,6']=look(TEXT.laundry)}}
 else if(kind==='throne'){put(M,'drapes',1,0,3,3,{walk:1});put(M,'drapes',8,0,3,3,{walk:1,v:1});lookAll(M,row(1,2,3).concat(row(8,2,3)),TEXT.drapes);
  put(M,'dais',4,3,4,2);lookAll(M,row(4,3,4).concat(row(4,4,4)),TEXT.dais);put(M,'candela',1,4);put(M,'candela',10,4);lookAll(M,['1,4','10,4'],TEXT.candles)}
 else if(kind==='gallery'){put(M,'portraits',1,0,10,3,{walk:1});lookAll(M,row(1,2,10),TEXT.portraits);hotAll(M,['5,2','6,2'],plateSpot());put(M,'runner',2,3,8,4,{walk:1});lookAll(M,['1,5','10,5'],TEXT.runner);}
 else if(kind==='ballroom'){put(M,'tallmirror',1,0,3,3,{walk:1});put(M,'tallmirror',8,0,3,3,{walk:1});hotAll(M,row(1,2,3).concat(row(8,2,3)),{name:'MIRROR',look:lookMirror});
  put(M,'chandelier',5,0,2,3,{walk:1});lookAll(M,['5,2','6,2'],TEXT.chandelier);put(M,'giltchairs',1,6,3,1);put(M,'giltchairs',8,6,3,1);lookAll(M,row(1,6,3).concat(row(8,6,3)),TEXT.chairs)}
 else{put(M,'grandstair',4,0,4,3,{walk:1});lookAll(M,row(4,2,4),TEXT.stair);block(M,4,3,4,1);put(M,'stairfoot',4,3,4,1,{walk:1,list:!has('rooms')&&!p4Shut()});
  if(p4Shut())lookAll(M,row(4,3,4),TEXT.stair);else hotAll(M,row(4,3,4),listSpot());
  put(M,'tapestry',1,0,3,3,{walk:1});lookAll(M,row(1,2,3),TEXT.tapestry);put(M,'bust',9,4);M.O['9,4']=look(TEXT.bust);put(M,'candela',2,5);M.O['2,5']=look(TEXT.candles);
  // with an earlier case's mark: a new door in the right wall, out to Main Street
  if(p4Open()){put(M,'newdoor',11,4,1,2,{walk:1});open(M,11,5);M.O['10,4']=look(TEXT.newDoor);M.warps['11,5']=async()=>{const r=await askNotYet(TEXT.newDoorQ,TEXT.turnOpts);if(r!==0){G.dir={up:'down',down:'up',left:'right',right:'left'}[G.dir];await stepBack();return}await said(TEXT.newDoorDo);await goTo('main',39,10,'down')}}}
 shiftExits(M,id);if(B)lookAll(M,['5,7','7,7'],TEXT.cDoor);
 const NP=[];
 if(id==='r201'&&ph()===1&&!F.noraName)NP.push({id:'noraC',x:5,y:5,dir:'down',talkAs:'noraN1'});
 if(id==='r201'&&ph()===2)NP.push({id:'nora',x:5,y:5,dir:'down'});
 if(!B&&ph()===2&&id==='r203')NP.push({id:'dev',x:5,y:5,dir:'down'});
 M.npcs=folkOf(NP);M.arrive=roomArrive;return M}

// ---- MAIN STREET (44 x 22) ----
// Rows 0-2 the sky over the ridge; the north row (rows 3-9, doors on row 9): Finch Books, the Maple Diner, a laundromat,
// the Ashby Inn (rows 2-9: its door is where the day moves on) and the post office; the sidewalk (row 10), the street
// (rows 11-14) with the rental car, the far sidewalk (row 15), the green with maples, benches and the town sign (rows
// 16-21). West: back up to the college gate. East: the road out of town.
function buildMain(){const N=isNight(),M=blank('main','MAIN STREET · ASHBY',44,22,'g');M.alpha=.86;M.warm='#ffd8a0';
 block(M,0,0,44,10);put(M,'skyline',0,0,44,2,{walk:1,ridge:1});
 lay(M,0,10,44,1,'s');lay(M,0,11,44,4,'a');lay(M,0,15,44,1,'s');
 building(M,'shop',1,3,7,7,5,TEXT.books,{shop:'books'});if(N){open(M,5,9);bounceDir(M,['5,9'],TEXT.booksShut,'down')}else door(M,5,9,'bookstore',7,8,'up');
 building(M,'shop',9,3,7,7,12,TEXT.diner,{shop:'diner'});open(M,12,9);bounceDir(M,['12,9'],TEXT.dinerIn,'down');
 building(M,'shop',17,3,5,7,19,TEXT.laundromat,{shop:'laund'});open(M,19,9);bounceDir(M,['19,9'],N?TEXT.laundShut:TEXT.laundromat,'down');
 building(M,'inn',24,2,10,8,28,TEXT.inn);[27,28,29].forEach(x=>M.O[x+',9']={id:'inn',name:'INN',look:TEXT.inn,opts:()=>innOpts()});
 building(M,'shop',36,3,7,7,39,TEXT.post,{shop:'post'});open(M,39,9);bounceDir(M,['39,9'],TEXT.postShut,'down');
 put(M,'car',18,14,3,1,{tint:'#4a5a7a'});[18,19,20].forEach(x=>M.O[x+',14']={id:'car',name:'CAR',look:TEXT.car,opts:()=>carOpts()});
 lamps(M,[[8,10],[23,10],[35,10],[4,15],[14,15],[25,15],[34,15]]);
 put(M,'townsign',2,17,3,1);lookAll(M,row(2,17,3),TEXT.townSign);
 maples(M,[[8,17],[13,19],[22,18],[29,17],[37,19],[41,17],[1,20]]);benches(M,[[16,17],[32,18]]);
 for(const y of[11,12,13,14])M.warps['0,'+y]=()=>goTo('quad',21,30,'up');
 bounceDir(M,['43,11','43,12','43,13','43,14'],TEXT.road,'left');
 const NP=[];
 if(ph()===0||ph()===2)NP.push({id:'odell',x:31,y:10,dir:'down'},{id:'f2',x:14,y:10,dir:'down',talkAs:'patron'});
 else if(ph()===1)NP.push({id:'f2',x:13,y:10,dir:'right',talkAs:'patron'});
 else NP.push({id:'odell',x:31,y:10,dir:'down'});
 M.npcs=folkOf(NP);return M}
// ---- FINCH BOOKS (16 x 10), by day ----
function buildBooks(){const M=room('bookstore','FINCH BOOKS',16,10,'w',{alpha:.72,light:'day'});
 put(M,'bookwall',1,0,6,3,{walk:1});put(M,'bookwall',9,0,6,3,{walk:1,v:1});lookAll(M,row(1,2,6).concat(row(9,2,6)),TEXT.bShelves);
 put(M,'ladder',7,0,2,3,{walk:1});lookAll(M,['7,2','8,2'],TEXT.bLadder);
 put(M,'stack',2,5,3,1);put(M,'stack',2,7,3,1,{v:1});lookAll(M,row(2,5,3).concat(row(2,7,3)),TEXT.bStack);
 put(M,'bcounter',10,6,3,1);lookAll(M,row(10,6,3),TEXT.bCounter);put(M,'rarecase',13,3,2,1);lookAll(M,['13,3','14,3'],TEXT.bRare);
 put(M,'readchair',7,4);M.O['7,4']=look(TEXT.bChair);put(M,'tallstack',14,7);M.O['14,7']=look(TEXT.bStack);
 door(M,7,9,'main',5,10,'down');
 M.npcs=folkOf([{id:'ezra',x:11,y:5,dir:'down'}]);return M}
// ---- THE COLLEGE ARCHIVES, the library's basement (16 x 10), by day ----
function buildArchives(){const M=room('archives','COLLEGE ARCHIVES',16,10,'q',{alpha:.78,light:'day'});
 put(M,'boxwall',1,0,14,3,{walk:1});lookAll(M,row(1,2,14),TEXT.aShelf);
 put(M,'shelfrow',2,5,4,1);put(M,'shelfrow',10,5,4,1,{v:1});hotAll(M,row(2,5,4).concat(row(10,5,4)),boxesSpot());
 put(M,'rtable',6,7,4,1);lookAll(M,row(6,7,4),TEXT.aTable);put(M,'cards',1,3);M.O['1,3']=look(TEXT.aCards);put(M,'film',14,3);M.O['14,3']=look(TEXT.aFilm);
 put(M,'flatfile',12,7,2,1);lookAll(M,['12,7','13,7'],TEXT.aFlat);
 door(M,7,9,'quad',26,10,'down');
 M.npcs=folkOf([{id:'grace',x:8,y:4,dir:'down'}]);return M}
// ---- THE BRANDT HOUSE, the parlor (16 x 10), by day, out past the orchards ----
function buildDonor(){const F=G.flags,M=room('donor','THE BRANDT HOUSE',16,10,'w',{alpha:.72,light:'day'});
 put(M,'fireplace',6,0,4,3,{walk:1});hotAll(M,row(6,2,4),fireSpot());put(M,'pphotos',2,0,3,3,{walk:1});lookAll(M,row(2,2,3),TEXT.pPhotos);
 put(M,'pwin',11,0,4,3,{walk:1});lookAll(M,row(11,2,4),TEXT.pWin);
 put(M,'piano',1,4,2,1);lookAll(M,['1,4','2,4'],TEXT.pPiano);put(M,'rug',5,4,6,3,{walk:1});
 put(M,'psofa',6,7,3,1);lookAll(M,row(6,7,3),TEXT.pSofa);put(M,'armchair',4,5);put(M,'armchair',11,5,1,1,{v:1});lookAll(M,['4,5','11,5'],TEXT.pChair);
 open(M,7,9);M.warps['7,9']=async()=>{await said(TEXT.brandtBack);await goTo('main',19,15,'up')};M.O['8,8']=look(TEXT.pFront);
 const NP=[{id:'lydia',x:9,y:5,dir:'down'}];
 if(ph()===2&&!F.parlor)NP.push({id:'carl',x:8,y:3,dir:'down',talkAs:'carlT'},{id:'wade',x:13,y:7,dir:'left',talkAs:'wadeT'},{id:'lonnie',x:3,y:7,dir:'right',talkAs:'lonnieT'});
 M.npcs=folkOf(NP);M.arrive=parlorArrive;return M}

// ---- THE COURT: night 2, the finale area (20 x 14) ----
// Through the Whitlow's traveler, the stage goes on into a court: pale columns, drapes, candles that don't move, a
// marble floor. The arch and the hooded prompt box at the back (x 9-10), where the Chamberlain waits; two rows in front of
// it (row 6, x 8-12) and talking to it ask Go on / Not yet. The dais on the left, where Nora stands. Downstage the
// Whitlow's own ghost light, and past the footlights (row 11) its dark seats. The way back is the stage-left wing in the
// left wall (0, 9), never past the Chamberlain. No lake, twin suns, black stars or Carcosa (spec 033, Must stay true).
function buildCourt(){const F=G.flags,M=room('court','THE COURT',20,14,'m',{alpha:.5,warm:'#f4eebc',changed:'court',light:'night'});
 put(M,'arch',8,0,4,3,{walk:1});lookAll(M,row(8,2,4),TEXT.court2[1]);
 put(M,'drapes',1,0,3,3,{walk:1});put(M,'drapes',16,0,3,3,{walk:1,v:1});lookAll(M,row(1,2,3).concat(row(16,2,3)),TEXT.drapes);
 put(M,'promptbox',9,3,2,1);lookAll(M,['9,3','10,3'],TEXT.promptBox);
 put(M,'column',6,4);put(M,'column',13,4);put(M,'column',6,8);put(M,'column',13,8);lookAll(M,['6,4','13,4','6,8','13,8'],TEXT.column);
 put(M,'dais',2,4,4,2);lookAll(M,row(2,4,4).concat(row(2,5,4)),TEXT.dais);put(M,'candela',1,7);put(M,'candela',17,5);lookAll(M,['1,7','17,5'],TEXT.candles);
 put(M,'ghostlight',15,9,1,1,{lit:true});M.O['15,9']=look(TEXT.ghostCourt);
 block(M,1,11,18,2);put(M,'footlights',1,11,18,2,{walk:1});lookAll(M,row(1,10,0).concat(row(1,11,18)),TEXT.footlights);
 if(F.noraLost&&!F.noraBack){put(M,'sneakers',4,6,1,1,{walk:1});M.O['4,6']=look(TEXT.sneakers)}
 shiftExits(M,'court');M.O['0,8']=look(TEXT.wing);put(M,'wing',0,8,1,3,{walk:1});
 const NP=[];
 if(!F.boss)NP.push({id:'chamberlain',x:10,y:4,dir:'down'});
 if(!F.noraBack&&!F.noraLost)NP.push({id:'noraC',x:4,y:6,dir:'down'});
 M.npcs=NP.map(n=>folk(n,n.id==='chamberlain'?bossAsk:talkNoraCourt));
 M.art=Object.assign(Object.create(window.GLA),{folk:(id,dir,bl,MM)=>id==='chamberlain'&&window.GLB?GLB.mapSprite(bl):GLA.folk(id,dir,bl,MM)});
 M.onStep=async()=>{if(!F.boss&&G.y===6&&G.x>=8&&G.x<=12){held=[];await bossAsk()}};
 M.arrive=courtArrive;
 return M}

const MAPS={quad:buildQuad,theater:buildTheater,greenroom:buildGreen,costume:buildCostume,booth:buildBooth,hale:buildHale,
 r201:()=>buildRoom('r201'),r202:()=>buildRoom('r202'),r203:()=>buildRoom('r203'),r204:()=>buildRoom('r204'),
 main:buildMain,bookstore:buildBooks,archives:buildArchives,donor:buildDonor,court:buildCourt};

// ================= THE CHANGED ROOMS AND THE WAY ONTO THE COURT (spec 026) =================
// Each of the four rooms has an everyday state ('a') and a changed one ('b'). Its door is the same door in both, and
// always leads back to the hallway outside it. On night 2 the stage is changed: the traveler is a wrong door onto the
// court (two-way: the court's stage-left wing brings you back through it). Hub: Main Street, where the inn is; goals:
// Main Street (the inn moves the day on) and the court (the last night's goal).
const SHIFTS={states:{theater:['a','b']},hub:'main',goals:['main','court'],garble:true,
 links:[['main','quad'],['quad','theater'],['theater','greenroom'],['theater','costume'],['theater','booth'],['quad','hale'],
  ['quad','archives'],['main','bookstore'],['main','donor']],
 exits:{theater:{},court:{'0,9':{to:'theater',x:10,y:3,dir:'down',back:1}}}};
for(const x of[10,11])SHIFTS.exits.theater[x+',2']={to:'theater',x,y:3,dir:'down',states:{b:{to:'court',x:10,y:9,dir:'up',wrong:1,garble:true}}};
ROOMS.forEach(r=>{SHIFTS.states[r]=['a','b'];SHIFTS.exits[r]={'6,7':{to:'hale',x:ROOMX[r],y:3,dir:'down'}};SHIFTS.links.push(['hale',r])});

// ================= THE INN, THE CAR AND THE DAY =================
function innOpts(){const p=ph(),o=[];
 if(p===0)o.push({label:TEXT.innOpt.rehearse,run:()=>turn(TEXT.rehearseQ,TEXT.rehearseClose,TEXT.rehearse,1,'theater',10,18,'up')});
 if(p===1)o.push({label:TEXT.innOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',28,10,'down',1)});
 if(p===2)o.push({label:TEXT.innOpt.wait2,run:waitNight2});
 if(p===0||p===2)o.push({label:TEXT.innOpt.rest,run:restPorch});
 return o}
function carOpts(){const o=[];
 if(!isNight())o.push({label:TEXT.carOpt.brandt,run:async()=>{await said(TEXT.brandtGo);await goTo('donor',7,8,'up');return true}});
 return o}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;setRooms();await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'quad',21,30,'up')}
// resting costs time: the soft clock (spec 033)
async function restPorch(){await fade(1);await play(TEXT.rest);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the inn's phone as day 2 turns. Right needs (`june` or `trunk`) and (`nora` or `rooms`); the half answer
// needs `simon`. A wrong answer costs time and the theater's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('june')||has('trunk'))&&(has('nora')||has('rooms'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('simon')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE QUAD AND THE WHITLOW =================
// the cameo (once, night 2 with the opening-night line): the lead's first sighting ever rolls 0/1. After Season 1 ended
// worst, the tall man.
async function quadArrive(){const F=G.flags;if(ph()!==3||F.cameo)return;F.cameo=1;
 const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
 await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';
 if(!L.a[k]){L.a[k]=1;await horror(tall?Object.assign({},HORRORS.cameo,{id:'cameo:tall'}):HORRORS.cameo,{who:[L]})}checkpoint()}
// the Whitlow: night 1's applause from empty seats (a scene out of order: it settles on opening night); night 2's danger
// zone, with On guard or Pathfinder
async function theaterArrive(){const F=G.flags,p=ph();
 if(p===1&&!F.applause){F.applause=1;await earlyScene('applause',()=>play(TEXT.applause));checkpoint()}
 if(p===3&&!F.n2){F.n2=1;settleScene('applause','OPENING NIGHT');await cut('n2',()=>play(TEXT.n2arrive));
  if(F.deduce==='wrong'){await said(TEXT.n2wrong);checkpoint();return}
  const L=lead();
  if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
   if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
  else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
   await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[11,18],[11,17],[11,16],[11,15],[11,14],[11,13],[11,12],[11,11],[12,11],[13,11],[14,11],[15,11],[16,11],[17,11],[18,11],[18,10]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
  checkpoint()}}
// anything in the Whitlow on opening night is unseen: a Loud fight still rolls Luck, with no penalty
async function houseCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
async function openBox(){await lanternBox('whitlow',['firstaid','roadflare','molotov'],TEXT.boxLine);rebuild()}
async function walkMaddie(){const F=G.flags;if(F.maddie)return;F.maddie=1;await play(TEXT.maddieDo);rebuild();checkpoint()}
async function readGhost(){await play(TEXT.ghostHigh);await horror(HORRORS.ghost);if(!has('ghost')){clue('ghost',TEXT.cGhost);checkpoint()}}
// the callboard's sign-in sheet: no roll
function callboardSpot(){return{name:'CALLBOARD',look:TEXT.gBoard,opts:()=>has('nora')?[]:[{label:'Read the sign-in sheet',run:async()=>{await play(TEXT.signIn);clue('nora',TEXT.cNora);checkpoint()}}]}}
// the trunk: its history (Search or Forensics), and the typescript. At night, the first time it's opened, the costumes
// on the dress forms stand up (the unnatural story fight).
function trunkSpot(){const F=G.flags,O=TEXT.trunkOpts;
 return{name:'TRUNK',look:()=>said(F.scriptOut?TEXT.scriptGone:TEXT.trunk),opts:()=>{const o=[];
  if(!has('trunk'))o.push({use:'sweep',label:O.sweep,ok:()=>findTrunk(TEXT.trunkSweep),fail:()=>said('Costumes in tissue, mothballs, a shoe. You\'re missing something.')},
   {use:'examine',label:O.exam,ok:()=>findTrunk(TEXT.trunkExam),fail:()=>said('Old typing on old paper. You can\'t read anything in it.')});
  if(!F.scriptOut)o.push({label:O.take,run:takeScript},{label:O.read,run:readScript});
  return o}}}
async function understudies(){const F=G.flags;if(F.under||!isNight())return true;
 const r=await battle(['under1','under2'],{story:true,intro:TEXT.underIntro});if(r==='lose'){await gameOver();return false}
 F.under=1;await play(TEXT.underDone);rebuild();checkpoint();return true}
async function findTrunk(lines){await play(lines);clue('trunk',TEXT.cTrunk);checkpoint();await understudies()}
async function takeScript(){const F=G.flags;if(F.scriptOut)return;await said(TEXT.scriptIn);F.scriptOut='taken';await play(TEXT.takeDo);await horror(HORRORS.take);await pickup('script');checkpoint();await understudies()}
async function readScript(){const F=G.flags;if(F.scriptOut)return;await said(TEXT.scriptIn);F.scriptOut='taken';F.read=1;await play(TEXT.readDo);await horror(HORRORS.read);
 if(!has('source'))clue('source',TEXT.cSource);await pickup('script');checkpoint();await understudies()}
// the booth's cabinet: Walter's key opens it with no roll, or Craft
function cabinetSpot(){const F=G.flags;return{name:'CABINET',look:()=>said(F.cab?TEXT.cabinetOpen:TEXT.cabinet),opts:()=>{if(F.cab)return[];const o=[];
  if(holderOf('boothkey')||(G.fs.pack||[]).some(it=>it.k==='boothkey'))o.push({label:TEXT.cabKey,run:async()=>{await said(TEXT.cabKeyDo);await openCab()}});
  o.push({use:'fix',label:TEXT.cabFix,ok:openCab,fail:()=>said('The lock\'s older than your picks. It doesn\'t give.')});return o},used:()=>!!F.cab}}
async function openCab(){const F=G.flags;F.cab=1;await play(TEXT.cabRead);clue('cue',TEXT.cCue);rebuild();checkpoint()}

// ---- Hale Hall: the rooms by day, the first changed room, the set list, the plate, the mirrors ----
async function haleArrive(){const F=G.flags;if(ph()===1&&!F.hallN1){F.hallN1=1;await cut('hallN1',()=>play(TEXT.hallN1));checkpoint()}}
// by day, going into a student's room means getting past Kowalski (seen if the Sneak fails); once a day
async function dayDoor(r){const F=G.flags;G.dir='down';await stepBack();await said(TEXT.dayDoor);
 const ok=async(lines)=>{F['in'+ph()]=1;await play(lines);rebuild();checkpoint();await goTo(r,6,6,'up')};
 const O=TEXT.dayDoorOpts;
 await hotspot({name:'KOWALSKI',opts:[
  {use:'sneak',label:O.sneak,ok:()=>ok([TEXT.daySneak]),fail:async()=>{await said(TEXT.dayCaught);await overstepHere('seen')}},
  {use:'talk',label:O.talk,mod:()=>noticed()?-20:0,ok:()=>ok([TEXT.dayDoorOk]),fail:()=>play([TEXT.dayDoorNo])},
  {label:O.leave,run:async()=>{}}]},'daydoor')}
// the first changed room the party sees: the case's first shift horror (spec 026, SAN)
async function roomArrive(){if(G.M.changedRoom)await noticeShift('rooms','disturbing')}
function listSpot(){return{name:'THE LANDING',look:TEXT.landing,opts:()=>has('rooms')?[]:[
  {use:'sweep',label:'Pick up the sheet',ok:()=>findRooms(TEXT.listSweep),fail:()=>said('Dust on the steps. Candle wax. You\'re missing something.')},
  {use:'identify',label:'Read what it means',ok:()=>findRooms(TEXT.listIdent),fail:()=>said('A list. Numbers. It won\'t mean anything to you.')}],used:()=>has('rooms')}}
async function findRooms(lines){await play(lines);clue('rooms',TEXT.cRooms);rebuild();checkpoint()}
function plateSpot(){return{name:'PORTRAIT',look:TEXT.plateLook,opts:()=>has('june')?[]:[
  {use:'sweep',label:'Read the plate',ok:()=>findJune(TEXT.plateSweep,TEXT.cJunePlate),fail:()=>said('Tarnish. You can\'t make it out.')},
  {use:'records',label:'Place the portrait',ok:()=>findJune(TEXT.plateRec,TEXT.cJunePlate),fail:()=>said('Old paint, old gilt. It doesn\'t tell you anything.')}]}}
async function findJune(lines,c){await play(lines);clue('june',c||TEXT.cJune);checkpoint()}
async function lookMirror(){const F=G.flags;if(F.dance){await said(TEXT.mirrorC);return}F.dance=1;await play(TEXT.mirrorDance);await horror(HORRORS.dancers);checkpoint()}
// the archives' boxes: History or Search, or the long read (no roll, time)
function boxesSpot(){return{name:'ARCHIVE BOXES',look:TEXT.aBoxes,opts:()=>has('june')?[]:[
  {use:'records',label:'Dig through 1953',mod:()=>noticed()?-10:0,ok:()=>findJune(TEXT.juneRec),fail:()=>said('Budgets and cast lists. Nothing that adds up.')},
  {use:'sweep',label:'Search the closed productions',mod:()=>noticed()?-10:0,ok:()=>findJune(TEXT.juneSweep),fail:()=>said('Boxes of programs. You\'re missing something.')},
  {label:'Read all of the fifties (time)',run:async()=>{addClock();await findJune(TEXT.juneLong)}}]}}
// the Brandt parlor's fire: burn the typescript, or Rosa's page
function fireSpot(){return{name:'FIREPLACE',look:TEXT.pFire,opts:()=>{const o=[];
  if(holderOf('script'))o.push({label:TEXT.burnOpt,run:burnScript});
  if(holderOf('side'))o.push({label:TEXT.burnSideOpt,run:burnSide});
  return o}}}
async function burnScript(){const h=holderOf('script');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.scriptOut='burned';await play(TEXT.burnDo);checkpoint()}
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnSideQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-ghost-light.side-burned');await play(TEXT.burnSideDo);checkpoint()}

// ---- the parlor (day 2): Carl, Wade and Lonnie, the human story fight ----
async function parlorArrive(){const F=G.flags;if(ph()!==2||F.parlor)return;await parlorScene()}
async function parlorScene(){const F=G.flags;
 await cut('parlor',()=>play(TEXT.parlorQ));
 const talked=async(lines,how)=>{F.parlor=how||'talked';await play(lines);rebuild();checkpoint()};
 const O=TEXT.parlorOpts;
 await hotspot({name:'CARL',opts:[
  {use:'lean',label:O.lean,ok:()=>talked(TEXT.parlorLean),fail:async()=>{await said(TEXT.parlorFail);await fightParlor()}},
  {use:'calm',label:O.calm,ok:()=>talked(TEXT.parlorCalm),fail:async()=>{await said(TEXT.parlorFail);await fightParlor()}},
  {use:'read',label:O.read,mod:-10,ok:()=>talked(TEXT.parlorRead),fail:async()=>{await said(TEXT.parlorFail);await fightParlor()}},
  {label:O.badge,run:async()=>{await talked(TEXT.parlorBadge,'badge');await overstepHere('public')}},
  {label:O.fight,run:fightParlor},
  {label:O.leave,run:async()=>{}}]},'parlor',{scene:true});
 if(!F.parlor&&G.map==='donor'){await said(TEXT.brandtBack);await goTo('main',19,15,'up')}}
async function fightParlor(){const F=G.flags;
 EN.carl.acts=EN.lonnie.acts={hit:runOrHit};
 const r=await battle(['wade','carl','lonnie'],{story:true,intro:TEXT.parlorIntro});if(r==='lose')return gameOver();
 F.parlor='fought';await play(TEXT.parlorDone);rebuild();checkpoint();await overstepHere('seen')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}

// ---- the people ----
async function talkNora(){const F=G.flags,N=TEXT.nora,p=ph();
 if(p===0){await play(N.day1);return}
 if(F.noraName){await play(N.told);return}
 await play(N.day2);if(!F.noraGarble){F.noraGarble=1;await sayGarbled('NORA',TEXT.noraIntro)}await play(N.day2b);
 if(has('nora'))return;
 await hotspot({name:'NORA',opts:[{use:'read',label:TEXT.noraOpt,mod:noraMod,ok:async()=>{await play(TEXT.noraRead);clue('nora',TEXT.cNora);checkpoint()},fail:()=>play(TEXT.noraNo)}]},'nora')}
// the Protect the innocent moment (night 1, Room 201): it takes the rest of the night
async function talkNoraN1(){const F=G.flags;
 if(!F.noraSeen){F.noraSeen=1;await play(TEXT.nora.n1);await horror(HORRORS.noraN1);checkpoint()}else await play([TEXT.nora.n1[2]]);
 const m=holdersOf('Protect the innocent')[0]||lead();
 await hotspot({name:'NORA',opts:[{label:TEXT.protOpt,run:async()=>{
  const r=await askNotYet(forM(TEXT.protQ,m),TEXT.turnOpts);if(r!==0)return;
  F.noraName=1;await fade(1);await playM(TEXT.protDo,m);for(const c of holdersOf('Protect the innocent'))await motivate(c);
  G.flags.ph=2;setRooms();await play(TEXT.sleep.slice(1));await rest(1);goMap('main',28,10,'down');banner(TEXT.phase[2]);checkpoint();await fade(0)}}]},'noraN1')}
async function talkSimon(){const F=G.flags,S=TEXT.simon,p=ph();if(!has('simon'))await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(p===3)return play(F.simonIn?S.n2:S.again);
 if(F.simonIn)return play(S.done);
 if(p===0){if(!F.sim1){F.sim1=1;await play(S.day1)}else{F.sim2=1;await play(S.again)}}else await play(S.day2);
 await hotspot({name:'SIMON',opts:()=>{const o=[];
  if(!has('simon'))o.push({use:'read',label:TEXT.simOpt,ok:async()=>{await play(TEXT.simRead);clue('simon',TEXT.cSimon);checkpoint()},fail:()=>play(TEXT.simNo)});
  if(p===2&&(has('simon')||F.sim2))o.push({label:TEXT.redOpt,run:redemption});
  return o}},'simon')}
// the Redemption moment (day 2): sit with Simon in row F. It takes the afternoon (the clock).
async function redemption(){const F=G.flags;if(F.simonIn)return;const m=holdersOf('Redemption')[0]||lead();
 const r=await askNotYet(forM(TEXT.redQ,m),TEXT.turnOpts);if(r!==0)return;
 F.simonIn=1;addClock();
 await fade(1);await playM(TEXT.redDo,m);for(const c of holdersOf('Redemption'))await motivate(c);
 if(!has('simon'))clue('simon',TEXT.cSimon);
 rebuild();checkpoint();await fade(0)}
async function talkRosa(){const F=G.flags,R=TEXT.rosa,p=ph();
 if(F.side)return play(R.done);
 if(p===1&&!F.rosaN1){F.rosaN1=1;await play(R.n1)}else await play(p===0?R.day1:p===3?R.n2:p===1?[R.n1[3]]:R.day2);
 if(p===0)return;
 await play(TEXT.sideSee);
 const take=async lines=>{F.side='taken';await play(lines);await said(TEXT.sideGot);await pickup('side');checkpoint()};
 await hotspot({name:'ROSA',opts:()=>F.side?[]:(p===3&&F.simonIn)?[{label:TEXT.sideAsk,run:()=>take(TEXT.sideGive)}]:[
  {use:'read',label:TEXT.sideOpt,ok:()=>take(TEXT.sideRead),fail:()=>play(TEXT.sideNo)},
  {use:'talk',label:TEXT.sideOpt,mod:-10,ok:()=>take(TEXT.sideTalk),fail:()=>play(TEXT.sideNo)}]},'rosa')}
const castTalk=k=>async()=>{const T=TEXT[k];await play(ph()===3&&T.n2?T.n2:ph()===2&&T.day2?T.day2:T.day1);if(has('nora')||ph()===3)return;
 const got=async()=>{await play(k==='dev'?TEXT.castNoraDev:TEXT.castNora);clue('nora',TEXT.cNora);checkpoint()};
 await hotspot({name:k.toUpperCase(),opts:[{use:'read',label:TEXT.castOpt,ok:got,fail:()=>said(TEXT.castNo)},{use:'talk',label:TEXT.castOpt,ok:got,fail:()=>said(TEXT.castNo)}]},'cast'+k)};
async function talkMaddieN2(){await said(TEXT.maddie.n2);await hotspot({name:'MADDIE',opts:[{label:'Walk her out to the lobby',run:walkMaddie}]},'maddieN2')}
async function talkJonah(){const F=G.flags,J=TEXT.jonah,p=ph();
 await play(p===1?J.n1:p===2?J.day2:p===3?J.n2:J.day1);
 await hotspot({name:'JONAH',opts:()=>{const o=[];
  if(p===2&&!has('rooms'))o.push({use:'read',label:TEXT.jonOpt,ok:()=>findRooms(TEXT.jonRooms),fail:()=>play(TEXT.jonNo)},{use:'talk',label:TEXT.jonOpt,ok:()=>findRooms(TEXT.jonRooms),fail:()=>play(TEXT.jonNo)});
  if(!F.jonShroom&&p!==3)o.push({use:'talk',label:TEXT.jonShroom,ok:async()=>{F.jonShroom=1;await play(TEXT.jonShroomDo);await pickup('shrooms');checkpoint()},fail:()=>play(TEXT.jonNo)});
  return o}},'jonah')}
async function talkVoss(){const p=ph(),V=TEXT.voss;if(noticed())await play(V.noticed);else await play(p===0?V.day1:V.day2);
 if(has('simon')||isNight())return;
 const got=async lines=>{await play(lines);clue('simon',TEXT.cSimon);checkpoint()};
 await hotspot({name:'DEAN VOSS',opts:[{use:'paper',label:TEXT.vossPaper,ok:()=>got([TEXT.vossFile]),fail:()=>play(TEXT.vossNo)},
  {use:'talk',label:TEXT.vossOpt,mod:-10,ok:()=>got(TEXT.vossTalk),fail:()=>play(TEXT.vossNo)}]},'voss')}
async function talkKowalski(){const F=G.flags,K=TEXT.kowalski,p=ph();
 if(p===2&&!F.kowLine){F.kowLine=1;await play(TEXT.kowLine);checkpoint();return}
 await play(p===1?K.n1:p===2?K.day2:p===3?K.n2:K.day1)}
async function talkEzra(){const F=G.flags;if(chief()&&!has('source'))await play(TEXT.ezra.chief);else await play(TEXT.ezra.day);
 if(has('source'))return;
 const got=async()=>{await play(TEXT.ezSource);clue('source',TEXT.cSource);checkpoint()};
 await hotspot({name:'EZRA',opts:[{use:'talk',label:TEXT.ezOpt,mod:()=>chief()?-20:0,ok:got,fail:()=>play(TEXT.ezNo)},{use:'identify',label:TEXT.ezOpt,ok:got,fail:()=>play(TEXT.ezNo)}]},'ezra')}
async function talkLydia(){const F=G.flags,L=TEXT.lydia;
 if(chief()&&!F.lydIn){await play(L.chief);
  await hotspot({name:'LYDIA',opts:[{use:'talk',label:'Ask her to hear you out',ok:async()=>{F.lydIn=1;checkpoint()},fail:()=>said('She goes and stands in the kitchen until you leave.')}]},'lydchief');if(!F.lydIn)return}
 if(!F.lyd1){F.lyd1=1;await play(L.first)}else await play(L.again);
 await hotspot({name:'LYDIA',opts:()=>{const o=[];
  if(!has('trunk'))o.push({label:TEXT.lydOpt,run:async()=>{await play(TEXT.lydTrunk);clue('trunk',TEXT.cTrunk);checkpoint()}});
  if(has('trunk')&&!F.key)o.push({label:TEXT.lydKey,run:async()=>{F.key=1;await play(TEXT.lydKeyDo);await pickup('boothkey');checkpoint()}});
  return o}},'lydia')}
const TALK={nora:talkNora,noraN1:talkNoraN1,simon:talkSimon,simonN1:()=>play(TEXT.simon.n1),rosa:talkRosa,dev:castTalk('dev'),maddie:castTalk('maddie'),maddieN2:talkMaddieN2,
 jonah:talkJonah,voss:talkVoss,kowalski:talkKowalski,ezra:talkEzra,lydia:talkLydia,
 odell:()=>play([['MRS. ODELL','Bev Odell. It\'s my inn. Breakfast is at seven and it is not optional.'],'Her hair is piled up so high it nearly brushes the porch light.',['MRS. ODELL','You\'re here for the play? Hm. My mother saw a play at that college once. In \'53. She never would say what it was about.']]),
 grace:()=>play([['GRACE','Grace Oyelaran, college archivist. Sign the book, gloves on.'],['GRACE','The theater boxes are on the shelves by the cards. Somebody else was asking about 1953 in August. Tall man, corduroy jacket. He didn\'t sign the book either.']]),
 carlT:()=>play([['CARL','You heard me.']]),wadeT:()=>play([['WADE','Dad. Want me to walk \'em out?']]),lonnieT:()=>play(['Lonnie looks at his boots.'])};

// ================= THE COURT AND THE BOSS =================
async function courtArrive(){const F=G.flags;if(F.court)return;F.court=1;F.lateAt=late()?1:0;
 if(F.lateAt&&!scriptOut()&&!F.noraBack)F.noraLost=F.lostAtCourt=1;  // Act II had been called and the script was still in the theater: she went on before you came
 rebuild();
 await cut('court',async()=>{await play(TEXT.court1);await play(TEXT.court2);await play(F.noraLost?TEXT.courtLate:TEXT.courtNora)});
 await horror(HORRORS.court);checkpoint()}
// Nora at the dais: the right deduction or the night she was walked out bring her back with no roll; else Empathy or
// Persuade, or walking her off slowly (time)
async function talkNoraCourt(){const F=G.flags;if(F.noraBack||F.noraLost)return;
 await play(TEXT.noraC.first);const O=TEXT.noraOpts;
 await hotspot({name:'NORA',opts:()=>{const o=[];
  if(F.noraName)o.push({label:O.name,run:()=>reachNora(TEXT.noraName)});
  if(F.deduce==='right')o.push({label:O.call,run:()=>reachNora(TEXT.noraCall)});
  if(!o.length)o.push({use:'calm',label:O.call,mod:noraMod,ok:()=>reachNora(TEXT.noraCall),fail:()=>said(TEXT.noraNo)},
   {use:'read',label:O.read,mod:()=>noraMod()-10,ok:()=>reachNora(TEXT.noraCall),fail:()=>said(TEXT.noraNo)},
   {use:'talk',label:O.talk,mod:noraMod,ok:()=>reachNora(TEXT.noraCall),fail:()=>said(TEXT.noraNo)});
  o.push({label:O.walk,run:async()=>{addClock();await reachNora(TEXT.noraSlow)}});
  return o}},'noraC')}
async function reachNora(lines){const F=G.flags;if(F.noraBack||F.noraLost)return;F.noraBack=1;await play(lines);await said(TEXT.noraGo);rebuild();checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go on / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===6)StudioMove.place(G,G.x,7,'down')}
// The Chamberlain (Bosses; Combat numbers; tuned Dec 3, 2026 with tools/boss-sim.js). 62 HP; −7 if Simon will stop the
// show, −7 if the typescript is out of the theater, −6 if Nora is off the stage; how High Water ended moves it a step (6)
// either way. The cut never passes 40% (Combat numbers). 55% to hit; the prompt book (5), "Line?" (2: one agent loses
// their next turn unless they pass POW × 5), "Places." (1: all, SAN 0/1). Phase 2 at half: +5% to hit, the curtain on
// everyone, and it heals 10 unless Simon was reached or the script is gone. From round 7, Nora still on the dais is lost.
// The cue sheet (cue), the ghost light High (ghost), or the right deduction make Identify free.
const BOSS_HP={base:62,simon:7,script:7,nora:6,step:6,heal:10,callAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(!F.noraBack&&!F.noraLost)await said(TEXT.bossNora);if(F.simonIn)await said(TEXT.bossSimon);if(scriptOut())await said(TEXT.bossScript)});
 checkpoint();
 const E=EN.chamberlain,simon=!!F.simonIn,script=scriptOut(),nora=!!F.noraBack;
 E.moves=[['hit',5],['line',2],['places',1]];
 E.acts={hit:async e=>{await callsTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  line:async e=>{await callsTick();await lineQ(e)},
  places:async e=>{await callsTick();await bsay(TEXT.places,1200);await horror({spec:['0','1'],label:'Places',kind:'unnatural'})},
  curtain:async e=>{await callsTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{curtain:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(simon||script){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=hwStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(simon?BOSS_HP.simon:0)+(script?BOSS_HP.script:0)+(nora?BOSS_HP.nora:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['chamberlain'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('cue')||has('ghost')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:chamberlain'))G.fs.ident.push('en:chamberlain');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// "Line?": one agent, POW × 5 shakes it off, or they lose their next turn
async function lineQ(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(TEXT.lineQ,1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.lineOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.lineFail,{t:t.name,'t@':t}),1300)}
// from round 7, Nora still on the dais takes her line, and is lost (once a fight)
async function callsTick(){const F=G.flags;if(F.noraBack||F.noraLost||Bt.used.calls||Bt.round<BOSS_HP.callAt)return;
 Bt.used.calls=1;F.noraLost=1;await bsay(TEXT.calls,1600);await bsay(TEXT.callsGone,1400);await horror(HORRORS.calls)}
window.glBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// A quiet case: the agents came as alumni. A climb plays its line, then the step's scene: Noticed (Dean Voss checks the
// donor list; Kowalski and Grace get harder to talk past), Local chief (Chief Tomczak outside the inn; Lydia won't open
// up and Ezra wants a reason), Big Hat's call (Agency call), and the clean-up crew at the next area change. Rosa covers
// for the first climb once (the stage manager intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('sm')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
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
// worst: Act II had been called (the soft clock at 3 or more) when the team came onto the court, and the typescript was
// still in the theater: Nora had gone on before they got there. clean: the Chamberlain broken, Nora off the stage, the
// typescript out, the clock under 3, no agent lost this case, overstepping below Agency call. costly: any other way.
// (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const noraSaved=()=>G.flags.noraBack&&!G.flags.noraLost?1:0;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&F.lostAtCourt)return'worst';
 return(noraSaved()&&scriptOut()&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:noraSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,parlor:F.parlor||null,simon:!!F.simonIn,script:F.scriptOut||null,read:!!F.read,side:F.side||null,key:!!F.key,maddie:!!F.maddie,
   nora:F.noraBack?'back':F.noraLost?'lost':null,clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);if(F.noraLost)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(label==='worst'?TEXT.dawnWorst:noraSaved()?TEXT.dawnNora:TEXT.dawnNoraLost);
 if(F.maddie)await said(TEXT.dawnMaddie);
 await said(scriptOut()?TEXT.dawnScript:TEXT.dawnNoScript);
 await said(F.simonIn&&label!=='worst'?TEXT.dawnSimon:TEXT.dawnSimonGone);
 await said(TEXT.dawnRosa[label]);
 // the slot mark (spec 025)
 if(holderOf('boothkey')||(G.fs.pack||[]).some(it=>it.k==='boothkey'))setMark('s2-ghost-light.kept');
 G.rescued=noraSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays in the Starlite's booth, the briefing's place. The clues the card counts, Nora, Big Hat's lines by ending and
// about the choices, the cover stories (2 with a skill, the weak Luck one, the easy one for a quiet case still Clean,
// Clean books'), and the lines after the typescript and the page are bagged. Sorting the page sets its mark.
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['rooms','nora','trunk','june','source','simon','cue','ghost'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.simon)out.push(DB.simon);if(c.maddie)out.push(DB.maddie);if(c.script==='burned'||c.side==='burned')out.push(DB.burned);
  if(c.read)out.push(DB.read);if(c.deduce==='wrong')out.push(DB.wrong);if(c.parlor==='fought')out.push(DB.fought);if(c.parlor==='badge')out.push(DB.badge);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Kid you zip-tied in that parlor says he\'s suin\'. Says it\'s his scholarship. He doesn\'t have a scholarship.']],
 end:[TEXT.popcorn],
 stories:[{name:DB.fire,skill:'Bureaucracy',verb:'paper it',pass:DB.firePass,get mod(){return G.flags.simonIn?10:0}},
  {name:DB.co,skill:'Persuade',verb:'sell it',pass:DB.coPass,get mod(){const f=G.db&&G.db.facts;return f&&f.saved?20:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 easy:{name:DB.easy,skill:'Persuade',verb:'sell it',pass:DB.easyPass,mod:30},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{script:[TEXT.filed],side:[TEXT.filedSide]},
 // the page's mark, by how it was sorted (burned is set at the fire)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-ghost-light.side-hidden');else if(bagged.includes('side'))setMark('s2-ghost-light.side-bagged')}
};

// ================= OPENING (Big Hat's briefing in a shut movie house's projection booth) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const hb=markFrom('s2-high-water.end-clean')||markFrom('s2-high-water.end-worst'),pb=markFrom('s2-phase-four.door-open')||markFrom('s2-phase-four.door-shut');
  if(hb)await play([hwStep()<0?TEXT.briefMark.hwClean:TEXT.briefMark.hwWorst],{c:markCaseName(hb)});
  else if(pb)await play([p4Open()?TEXT.briefMark.p4Open:TEXT.briefMark.p4Shut],{c:markCaseName(pb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.GLA.booth});
 G.flags.ph=0;setRooms();G.mode='world';goMap('main',19,15,'up');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the briefing edges: +10% Occult (the play) and +10% Bureaucracy (the director) all case
const rollMod=(m,skill)=>(skill==='Occult'&&intelOn('play')?10:0)+(skill==='Bureaucracy'&&intelOn('simon')?10:0);

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (ghost-light-art.js) and the boss's (ghost-light-battle-art.js). sprite/spriteSize:
// battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets three (its ending, the page, and the slot mark) and reads two earlier cases' marks; the secret
// case file says what each one is. It plays start to finish with none of them.
registerCase({id:'ghost-light',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.GLA&&window.GLA.booth},
 marks:{sets:[{id:'s2-ghost-light.end-clean',ending:'clean'},{id:'s2-ghost-light.end-costly',ending:'costly'},{id:'s2-ghost-light.end-worst',ending:'worst'},
  's2-ghost-light.side-hidden','s2-ghost-light.side-bagged','s2-ghost-light.side-burned','s2-ghost-light.kept'],
  reads:['s2-high-water.end-clean','s2-high-water.end-worst','s2-phase-four.door-open','s2-phase-four.door-shut']},
 shifts:SHIFTS,quiet:true,
 portraits:name=>window.GLA.portraits[name]||(name==='THE CHAMBERLAIN'&&window.GLB?window.GLB.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.GLB?GLB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.GLB?GLB.size(k):[24,24],
 backdrop:(p,o)=>window.GLB?GLB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
