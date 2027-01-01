// Black Lantern · cases/still-life.js
// CASE: Still Life (FILE 07), Saint-Aurèle, Maine, a mill town of six hundred snowed in for its Winter Carnival (spec 028).
// Season 2, regular slot R1.
// Part A (Dec 2, 2026): the card, every map (the town green with the ice palace by day and by torchlight, Main Street, the
// Thibodeau house and workshop and Mr. Pelletier's house next door, the shut paper mill by the frozen river by day, and
// the rooms: the workshop, the kitchen, Mr. Pelletier's front room, the parish hall and its records room, the mill floor),
// the townsfolk on the map and in the dialog box, and Big Hat's own briefing place.
// Part B (Dec 2, 2026): the story, written from the secret case file (games/black-lantern/story/cases/still-life.md):
// the briefing, every scene, the clues and the deduction, the two story fights, the green's danger zone on the last
// night, the finale area and its boss, the case's items, overstepping, the debrief, and the marks it sets and reads.
// Art is cases/still-life-art.js (window.SLA) and its battle art cases/still-life-battle-art.js (window.SLB), loaded
// right after this file. Needs engine.js, field.js and creep.js first.
// The whole file sits in one function so its names never meet another case's (every case loads as a plain script).
(function(){

// ================= TEXT =================
// Every line of the case. A list plays box by box: a plain string is narration, ['WHO', 'line'] is someone talking.
// {n} is an agent's name; their pronouns are tokens ({n.their}), never a fixed he or she (spec 022).
const TEXT={
 next:{day1:'Day 1. {n} of 3 clues. Walk Saint-Aurèle: the palace, the Thibodeau house, Main Street. The cruiser waits for the torchlight.',
  night1:'Night 1. The torchlight evening on the green. The cruiser takes you back to the motor inn.',
  day2:'Day 2. {n} of 3 clues. The parish hall\'s records, the shut mill, Mr. Pelletier\'s house, the workshop.',
  day2b:'Day 2. Enough to go on. When you\'re ready, the cruiser waits for the last night.',
  night2:'Night 2. The last night. Find Mr. Pelletier on the green. The palace doorway is open.',
  home:'Case closed. Big Hat\'s waiting.'},
 phase:['DAY 1 · FRIDAY','NIGHT 1 · TORCHLIGHT','DAY 2 · SATURDAY','NIGHT 2 · LAST NIGHT'],
 // ---- the briefing: the ski hill's ticket hut ----
 open1:'FRIDAY · 1:05 PM · 9°F',
 open2:'A text from an unlisted number: "ROUTE 11. THE OLD SKI HILL. TICKET HUT."',
 brief:['The ticket hut of a ski hill that shut years ago. Snow ticks on the window. Outside, the chairlift hangs dead over the slope.',
  ['BIG HAT','Agent {code}. Sit. Heater works if you kick it.'],
  ['BIG HAT','Saint-Aurèle, Maine. Six hundred people and a paper mill that shut in \'98. This weekend\'s their Winter Carnival.'],
  ['BIG HAT','Same family\'s carved the ice palace on the green every year since 1950. Thibodeau. This year\'s is their best.'],
  ['BIG HAT','Too good. The statues on the steps look like they\'re about to say somethin\'. One of \'em looks like the neighbor.'],
  ['BIG HAT','Neighbor\'s a Mr. Pelletier. Seventy-eight. Hasn\'t answered his door in four days. And his dog turned up in the town fountain. Froze clear through.']],
 briefMark:{kept:['BIG HAT','You still got that key from {c}? Bring it. Don\'t ask me why. I don\'t know why.'],
  phaseClean:['BIG HAT','Last time you were up against one of these, in {c}, you cut it short. Whatever\'s up there might\'ve heard.'],
  phaseWorst:['BIG HAT','{c} went bad. Somethin\'s been feedin\' on it since. Be careful.']},
 intel:[
  {id:'palace',label:'The palace',answer:['Block ice, stacked higher than the church. Takes the Thibodeaus all January.','You know how to look at a thing somebody built. Look at that one. Look at the joins.'],
   note:'The Thibodeau ice palace on the green. Look at how it\'s built. (+10% Craft this case.)'},
  {id:'family',label:'The family',answer:['Lucien Thibodeau carves it. Widower. Fifty-four. His daughter Mireille\'s home from art school in Montréal.','Go easy with \'em. Whatever this is, it\'s in that house.'],
   note:'Lucien Thibodeau and his daughter Mireille. Go easy. (+10% Empathy with the Thibodeaus.)'},
  {id:'caller',label:'The caller',answer:['The girl called it in. Mireille. Called the state police, got switched to a number she didn\'t dial, got me.','She\'s on your side. She\'ll cover for you once if the town gets loud.'],
   note:'Mireille Thibodeau called you. She\'ll cover for one mistake.'},
  {id:'town',label:'The town',answer:['Six hundred people, half of \'em named Thibodeau or Ouellette. Proud of that palace. Proud of each other.','Talk French at \'em if you can. Talk nice if you can\'t.'],
   note:'Saint-Aurèle is proud of its palace and its own. (+10% Persuade with the townsfolk.)'}],
 brief2:[['BIG HAT','You go in as state police. Small town. They\'ll see the cruiser before they see you.'],
  ['BIG HAT','Find Mr. Pelletier. Find out what that family\'s readin\'. Keep \'em in one piece if you can.'],
  ['BIG HAT','Carnival ends Saturday night. They light the palace up at midnight and that\'s that.'],['BIG HAT','Be smart, be careful, don\'t get burned.']],
 arrive:'STILL LIFE. Walk Saint-Aurèle with A. The cruiser on Main Street moves the day along. START for your notebook.',
 // ---- doors, the cruiser and the days ----
 shutNight:'Dark inside. Locked for the night.',
 hallShut:'The parish hall. Locked till morning.',
 hallClosed:'The parish hall\'s dark. A note on the door: SOUPER DU CARNAVAL · ON THE GREEN.',
 millNight:'The mill road. Unplowed past the bridge after dark. Come back by day.',
 millGone:'The mill road. The plow\'s banked it shut for the night.',
 lane:'The road runs on toward the county line. Not yet.',
 river:'The river, frozen white bank to bank.',
 car:'The cruiser. State police markings, a crust of snow on the light bar.',
 carOpt:{wait1:'Wait for the torchlight',sleep:'Call it a night',wait2:'Wait for the last night',rest:'Warm up in the diner (time)'},
 turnOpts:['Go on','Not yet'],
 wait1Q:'Wait in the cruiser for the torchlight?',wait1Close:'The shops on Main Street close for the night.',
 wait1:['The sun goes down behind the mill at four-thirty. The cold comes up out of the snow.','Up on the green, somebody lights the first torch.'],
 sleepQ:'Call it a night?',sleepClose:'The torchlight evening ends.',
 sleep:['You sleep at the motor inn on Route 11, under three blankets.','Saturday comes up bright and hard. The snow squeaks.'],
 wait2Q:'Wait for the carnival\'s last night?',wait2Close:'The shut mill and the parish hall\'s records room close for good.',
 wait2:['Main Street empties out toward the green.','At nine, the palace lights come on all at once. Pale. Too even.'],
 turnClues:'Not enough to go on yet. {n} of 3 clues. Saint-Aurèle\'s got more to say.',
 rest:['Rose pours coffee. The booth\'s warm. You don\'t mean to close your eyes.','When you open them the clock over the counter has moved an hour.'],
 // ---- the green ----
 palaceDoor:'The palace doorway. A velvet rope across it and a hand-lettered sign: DO NOT CLIMB · NE PAS GRIMPER.',
 palace:'The ice palace. Block ice, cut from the river and stacked higher than the parish hall.',
 palaceNight:'The ice palace, lit from inside. The light comes through the blocks pale and even.',
 fountain:'The town fountain, frozen solid. The water stopped mid-spill.',
 fountainDog:'The town fountain, frozen solid. In the ice under the spill, curled up like she\'s asleep: a golden retriever. Clear through. You can count her whiskers.',
 dogFree:'The fountain\'s cracked open where the dog was. A trail of salt and pawprints leads off toward the diner.',
 torch:'A carnival torch on a post, rope wound round it for a grip.',
 booth:{cafe:'CAFÉ. Coffee in paper cups, a dollar.',tire:'TIRE SUR LA NEIGE. Hot maple poured on snow and rolled on a stick.',beignes:'BEIGNES. Doughnuts, sugared, still warm.'},
 boothShut:'Shut for the night, a tarp tied over the counter.',
 sculpt:{bear:'A snow bear on its hind legs. A blue ribbon on its paw: 1st.',moose:'A snow moose, its antlers built on chicken wire.',owl:'A snow owl, eyes pressed in with two dark stones.',castle:'A small snow castle. A child built it, and a better child fixed it.'},
 bearGone:'Where the snow bear stood there\'s a blue ribbon on the snow, and two big prints going away.',
 bandstand:'The bandstand, roofed in snow. Nobody\'s played in it since August.',
 figure:'A carved ice figure on the palace steps.',
 figs:{fiddler:'A fiddler mid-tune, carved in ice.',skater:'A skater mid-glide, carved in ice.',woman:'A woman with a basket on her arm, carved in ice.',child:'A child with a sled rope, carved in ice.',dog:'A sitting dog, carved in ice.',
  pelletier:'An old man in a work coat, carved in ice, one hand up like he\'s about to knock. The face is a real face. Wrinkles. A nick in one eyebrow.',
  blank:'A tall figure in a robe, carved in ice. Where the face should be, the ice is smooth.'},
 figMoved:'The old man again. He wasn\'t standing here yesterday. He\'s a step closer to the door.',
 figGone:'The old man\'s plinth is empty. Drag marks in the snow, toward the bandstand.',
 arch:'An ice arch over the path in from Main Street.',
 pine:'A spruce, heavy with snow.',
 cFace:'The figure on the palace steps is carved from life: it\'s Mr. Pelletier\'s face, down to the nick in his eyebrow.',
 faceSweep:['You get close. Closer than the rope wants you.','The skin has pores. The eyebrow has a nick in it, an old scar, healed white. Nobody carves a scar on a statue.'],
 faceH:'A real face in the ice',
 cDog:'The dog in the fountain is alive. Once a minute, under the ice, her heart beats.',
 dogTreat:['You lay your palm flat on the ice over her chest and wait. Cold comes up your arm.','Then, under your hand: one beat. Slow. Then nothing for a long, long time. Then another.'],
 dogSample:['You chip a sliver from the edge and hold it to your thermometer. It doesn\'t melt in your glove. It doesn\'t melt at all.','Under the sliver, the dog\'s chest moves. Once.'],
 dogIdent:['There\'s no word for this in anything you\'ve read. There\'s a phrase, in French, in a book you shouldn\'t have read: la glace qui garde.','The cold that keeps. The dog isn\'t dead. She\'s kept.'],
 dogH:'Her heart beats under the ice',
 dogFreeOpt:'Salt her out',dogFreeAid:'Thaw her with the first-aid kit',
 dogFreeDo:['You work the ice round her with salt till it goes soft and grey and gives.','She comes out of it shaking, and sneezes, and licks your face. Then she runs for the diner like she knows the way.'],
 // the cameo (night 1)
 cameo:['Past the bandstand, at the far edge of the torchlight, somebody stands watching the palace. Tattered yellow, like a costume left out in the weather. Their face is too smooth.','A sled goes by between you. When it\'s gone, so are they. No prints in the snow.'],
 cameoTall:['Past the bandstand, at the far edge of the torchlight, a tall man in an old coat stands with a ledger under his arm, eyes closed, turned toward the palace.','A sled goes by between you. When it\'s gone, so is he.'],
 cameoH:'Someone at the edge of the torchlight',
 // the Curiosity moment (night 1)
 ropeOpt:'Duck under the rope',
 ropeQ:'{n} looks at the velvet rope, and at the light inside. Half the town\'s on the green. Somebody will see.',
 ropeDo:['{n} ducks under the rope and goes in, quick, like {n.they} {n:belongs|belong} there.','Inside it\'s a hall. Ice benches in rows, carved people sitting on them, facing a little stage at the far end, like a theater waiting for the curtain.',
  'On the stage, roughed out, something tall in a robe. Lucien\'s ladder leans against it. The face isn\'t carved yet. Or it is, and it\'s just smooth.',
  'Pinned to the first bench, a program, typed: CARNAVAL DE SAINT-AURÈLE. LE BAL MASQUÉ. MINUIT, LE DERNIER SOIR: L\'INVITÉ D\'HONNEUR SE DÉMASQUE.',
  '"At midnight on the last night, the guest of honor unmasks." {n} gets out before the organizer turns around. Mostly.'],
 cHall:'Inside the palace: a hall, benches of carved people facing a stage, and a program. "At midnight on the last night, the guest of honor unmasks."',
 rope1:'The rope\'s back up. Nobody\'s going in there again tonight with Mme Ouellette watching it.',
 // ---- night 2 on the green ----
 n2arrive:['The green\'s empty. The committee cleared it for the lighting. Torches burning in a ring, nobody holding them.','On the palace steps, where the old man stood, there\'s a tall blank figure now. On the plinth by it, the snow is scraped toward the bandstand.','Something big moves past the booths. Something smaller skates the ice round the fountain. You hear a fiddle, a long way off, playing nothing.'],
 n2wrong:'Every one of them turns your way at once. They\'ve been waiting.',
 n2ok:'You watch how they move a while. They walk the same lines, round and round. There are gaps.',
 n2fail:'You try to read their beats. They don\'t keep beats you can read.',
 n2path:'Round the back of the booths, the snow\'s packed hard. You can get to the bandstand that way.',
 n2pathFail:'You look for a way round. There isn\'t one that isn\'t in the light.',
 organizer2:[['MME OUELLETTE','State police! Off the green. Lighting\'s at midnight, committee only.'],['MME OUELLETTE','...Did you see the bear? Somebody moved my bear.']],
 pellStand:'Under the bandstand\'s eaves: the old man in ice, laid on a pallet like he\'s ready to be carried. His eyes are open. They follow you.',
 pellH:'His eyes follow you',
 pellOpt:{quick:'Get him out',slow:'Thaw him slowly (time)',kit:'Use the first-aid kit'},
 pellQuick:['You know what this is now. You know what it needs: salt on the joints, a coat, and fast.','The ice comes off him in plates. He breathes in like a man coming up from the bottom of a lake.',['MR. PELLETIER','...Biscuit. Where\'s my dog.'],'You get him to the diner. Rose takes one look and puts the coffee on.'],
 pellSlow:['You don\'t know how to do this fast, so you do it slow. Coats. Hands. Breath. An hour on your knees in the snow.','The ice gives up the old man a piece at a time. He breathes in like a man coming up from the bottom of a lake.',['MR. PELLETIER','...Biscuit. Where\'s my dog.'],'You get him to the diner. It\'s later than it should be.'],
 pellOutLook:'The pallet under the bandstand is empty, and wet.',
 pellTaken:'Under the bandstand, the pallet\'s empty. The tracks go to the palace door, and in.',
 boxLine:'Under the beignes counter, behind the sugar, a black tin box with a lantern stenciled on the lid.',
 boxSpot:'BEIGNES BOOTH',boxLook:'The beignes booth, tarped. Something under the counter.',boxOpen:'Look under the counter',
 // ---- the palace hall (night 2, the finale) ----
 enterQ:'The palace doorway. No rope tonight. The light inside is very even.',
 enterOpts:['Go in','Not yet'],
 hall1:['Inside, the hall. The benches are full. Carved people sitting in rows, in their good clothes, facing the stage.','As you come down the aisle, every one of them turns its head to watch you. Ice grinding on ice. Then they face front again.'],
 hallLate:['There\'s someone real on the stage\'s edge. Mireille, in a white dress she must\'ve sewn, holding a page. She doesn\'t look at you.'],
 hallH:'The audience turns its head',
 bench:'An ice bench. The carved people on it sit very straight, hands in their laps.',
 stage:'The stage. Ice steps up to it, and footprints in the frost on them going up. None coming down.',
 bossQ:'The guest of honor stands on the stage, waiting for its cue. Its face is smooth.',
 bossOpts:['Go in','Not yet'],
 outQ:'Go back out to the green?',outOpts:['Go out','Stay'],
 boss1:['It turns toward you. Slowly. Politely. Like a host who\'s been waiting at the door.','It\'s taller than the stage lights. Its robe is ice, cut so fine it moves. Its face is smooth, and pale, and patient.'],
 bossLucien:['Lucien\'s at the side of the stage with a chisel in his hand. He looks at it. He looks at you.',['LUCIEN','I didn\'t finish it. I didn\'t. I swear to God.']],
 bossLate:[['MIREILLE','You, sir, should unmask.'],['THE GUEST','I wear no mask.']],
 bossSpring:'Its robe has a dull grey look round the hem. Whatever kept it cold isn\'t coming anymore.',
 bossPell:'Somewhere outside, on the green, an old man is still lying in the ice.',
 bossIntro:'The guest of honor steps down.',
 bossThin:'It isn\'t all here. Something it needed didn\'t come.',
 bossStrong:'It\'s been fed. Somewhere else, somebody let something like it finish.',
 bossIdent:'You already know what it fears: fire, and salt.',
 bossHand:'lays a cold hand on',
 bossHold:'"Hold still," it says, very kindly.',
 holdFail:'{t} holds still. {t} can\'t stop holding still.',
 holdOk:'{t} shakes it off.',
 applause:'The benches applaud. Ice on ice, all at once, for you.',
 bossPhase:'It lifts a hand to its face to take off its mask. There is no mask. The face comes off in its hand, and under it is the same face.',
 bossHeal:'Frost runs back up its robe. It mends {n}.',
 bossNoHeal:'Frost tries to run back up its robe, and doesn\'t.',
 shards:'Its robe bursts into shards!',
 calls:'It turns its head toward the doors and calls, kindly, the way you\'d call a dog. Out on the green, something heavy gets up and comes.',
 callsH:'It called him in',
 // ending
 end1:['The guest of honor comes apart. Not like a statue breaking. Like a held breath letting go.','All down the benches, the carved audience slumps and cracks and is just ice.'],
 dawn:'Sunday morning. The carnival\'s over. Saint-Aurèle wakes up to snow.',
 dawnPell:'Mr. Pelletier\'s in a booth at the diner with three blankets and his dog\'s head in his lap. He wants to talk to the state police about the noise.',
 dawnPellLost:'Mr. Pelletier\'s plinth on the steps is empty. They find him at the foot of the stage when they take the palace down. They don\'t find him in time.',
 dawnLucien:'Lucien helps them take the palace down. He swings the first maul himself, and doesn\'t stop till it\'s rubble.',
 dawnLucienNot:'Lucien sits on the parish hall steps while they take the palace down, and doesn\'t watch.',
 dawnMireille:'Mireille\'s on the morning bus to Montréal. She hugs her father on the curb a long time. She gives you her sketchbook to throw away, and you do.',
 dawnMireilleKept:'Mireille stays in Saint-Aurèle. She keeps drawing the same face, over and over. She won\'t say whose.',
 dawnWorst:'Mireille\'s gone. A trucker saw a girl in a white dress walking north up Route 11 at four in the morning, in the snow, reading. He didn\'t stop. Nobody stopped.',
 dawnDog:'A golden retriever runs the length of Main Street and back, just because it can.',
 // ---- Main Street ----
 hallSign:'SALLE PAROISSIALE · PARISH HALL.',
 diner:'CASSE-CROÛTE MARCOUX · DINER. Every booth full, windows fogged.',
 dinerNight:'The diner\'s lit. Rose is wiping the same spot on the counter, looking up the hill at the palace.',
 store:'MAGASIN GÉNÉRAL BEAULIEU · GENERAL STORE. Wool socks, rock salt, shotgun shells, maple candy.',
 storeSalt:'Ask for rock salt',storeSaltDo:'Mme Beaulieu sells you a sack of rock salt for the cruiser\'s tires. "Two dollars. For the state, a dollar."',
 office:'BUREAU MUNICIPAL · TOWN OFFICE. Closed for the carnival.',
 townSign:'SAINT-AURÈLE · POP. 600 · BIENVENUE · WELCOME.',
 bench:'A bench, buried to the seat.',
 mailbox:'A mailbox with a cap of snow.',
 // ---- the lane ----
 thibHouse:'The Thibodeau house. Smoke from the chimney.',
 shopSign:'THIBODEAU · GLACE · ICE. Hand-painted on the workshop door.',
 pellHouse:'The Pelletier house. Shoveled walk, long ago.',
 pellDoor:'Mr. Pelletier\'s front door. Locked. Four newspapers on the step under the snow.',
 pellOpts:{key:'Use the constable\'s key',climb:'Climb in the side window',force:'Force the door'},
 pellIn:'You let yourselves in.',
 pellForce:'The frame splits. Across the lane, a curtain twitches.',
 pellClimb:'You get the window up and go in over the sill. Across the lane, a curtain twitches.',
 pellMail:'Mr. Pelletier\'s mailbox. Under the new snow, a line of old bootprints goes from his door across the lane to the Thibodeau workshop.',
 pellTrack:['You brush the new snow off in strips. Under it, frozen, his bootprints: one set, going over. Slippers, not boots. He went over in a hurry.','No set coming back.'],
 blocks:'Block ice, stacked like bricks, each one cut clean.',
 blocksMill:'Block ice, stacked like bricks. Grey at the heart, not blue. River ice is blue.',
 woodpile:'Split firewood under a cap of snow. Enough to last till spring.',
 truck:'A pickup with a plow blade, salt-white to the doors.',
 // ---- the mill ----
 millSign:'Faded letters on the brick: PAPETERIE · SAINT-AURÈLE · 1911.',
 logs:'Pulp logs under the snow, never sawn.',
 loader:'A log loader rusted solid, snow on its boom.',
 // ---- the rooms ----
 desk:'A worktable under a hanging lamp. Sketches of the palace pinned above it.',
 deskLucien:'Lucien\'s at the turntable with his back to you. The desk is right there. So is he.',
 deskDone:'Sketches of the palace. Every year back to 1950, the same steps, the same doorway.',
 deskSweep:['Under the sketches, in a drawer with no key, a notebook bound in cloth gone soft as felt. HERVÉ THIBODEAU · 1945 on the flyleaf.','Palace plans, year after year. Between them, smaller, in French: la glace qui garde. The cold that keeps.','A spring under the mill. Water that doesn\'t freeze like water. "Set the guest in the ice and the ice will keep him." A page has been torn out near the back.'],
 deskFix:['The drawer\'s stuck, not locked. You lift it off its runner.','Inside, a notebook bound in cloth gone soft as felt. HERVÉ THIBODEAU · 1945 on the flyleaf. Palace plans, and between them, in French: la glace qui garde. The cold that keeps.'],
 cNotebook:'Hervé Thibodeau\'s notebook: "the cold that keeps." Water from a spring under the mill freezes a living thing and keeps it. The palace is finished "with its guests in their places."',
 carving:'A block of ice on a turntable, roughed out. Not anything yet.',
 carvingHigh:['The block on the turntable has a face in it now, half out of the ice, eyes open. A young woman\'s. Mireille\'s.','On the stool by it, in a saucer, pencil shavings. Yellow ones.'],
 cInblock:'The next figure on the turntable is Mireille. Her father is carving her.',
 inblockH:'A face in the block',
 stove:'A woodstove, ticking. Just enough heat to work in, not enough to melt.',
 burnOpt:'Burn the page',burnQ:'Put the page in the woodstove? Once it\'s gone, it\'s gone.',burnOpts:['Burn it','Not yet'],
 burnDo:['The page goes up yellow, then brown, then nothing. For a second the pencil line burns brighter than the paper.','Lucien\'s woodstove ticks, like it\'s settling.'],
 // ---- people ----
 crowd:'Busy with a paper cup of something hot. They nod at you.',
 skaters:'They\'re arguing about whose turn it is to pull the sled.',
 crew:'One of Lucien\'s cutters, in a canvas coat. He doesn\'t look at you.',
 lucien:{day1:[['LUCIEN','Lucien Thibodeau.'],'He doesn\'t put the chisel down. He\'s working on the old man\'s hand.',['LUCIEN','State police. For a dog. Mireille called you, yes? She worries.'],['LUCIEN','It\'s the best palace in sixty years. Come back Saturday at midnight. You\'ll see.']],
  night1:[['LUCIEN','You\'re in my shop.'],'He keeps working. Something small on the turntable, under a cloth.',['LUCIEN','My grandfather built the first one. He stopped in 1951. He never said why.'],['LUCIEN','I know why. He was afraid of finishing.']],
  day2:[['LUCIEN','You again.'],['LUCIEN','I\'ve got one night left and a palace to finish. Say what you came to say.']],
  after:[['LUCIEN','...'],'He\'s sitting on the blockpile, looking at his hands.'],
  fought:'Lucien won\'t look at you. He\'s locked the turntable under a tarp and sits on it.'},
 crewQ:['Lucien\'s crew is in: three cutters in canvas coats, pike poles and ice tongs. They see the badge and put themselves between you and him.',['CUTTER','Shop\'s closed. State or no state.'],['LUCIEN','Show them out, Gilles.']],
 crewOpts:{lean:'Lean on them',calm:'Talk to Lucien, not them',read:'Read the room',fight:'Stand your ground',leave:'Step back outside'},
 crewLean:['You tell them what a night in the county lockup is like, and how long the drive is, and who\'ll feed their dogs.','Gilles looks at the others. They put the tongs down.'],
 crewCalm:['You don\'t look at the cutters. You look at Lucien and ask him how long it\'s been since he slept.','He opens his mouth. Shuts it. "Go home," he tells them. "Go home. It\'s all right."',['LUCIEN','...Eleven days. Since I opened the trunk.'],'They go. He sits down on the blockpile like his legs gave out.'],
 crewRead:['Nobody wants this. You can see it. They want somebody to give them a reason to leave.','You give them one. They take it.'],
 crewFail:'Gilles puts his pike pole up. That\'s that.',
 crewIntro:'Lucien\'s crew comes at you with the tools of the trade!',
 crewDone:['The last cutter backs out the door. Lucien sits down on the blockpile with his hands over his face.','Out in the lane, people are on their porches.'],
 mireille:{first:[['MIREILLE','You came. I didn\'t think anyone would come.'],['MIREILLE','I\'m Camilla— I\'m Mireille. Sorry. I\'m tired. Mireille.'],'A sketchbook under her arm. She holds it like it\'s cold.'],
  again:[['MIREILLE','He hasn\'t slept. I hear him in the shop all night.']],
  told:[['MIREILLE','Find Mr. Pelletier. Please. Before tomorrow night.']],
  gave:[['MIREILLE','I keep thinking I know the next line. I don\'t, now.'],['MIREILLE','Thank you.']]},
 mirOpts:{notebook:'Ask about the notebook',page:'Ask about the sketchbook',give:'Ask for the page'},
 mirNotebook:[['MIREILLE','My great-grandfather\'s. Papa found it in a trunk in November. He reads it every night.'],['MIREILLE','It says there\'s water under the mill that freezes things so they... stay. It says the palace isn\'t finished until the guests are in their places.'],['MIREILLE','Mr. Pelletier came over about the saws. That\'s all. He came over about the saws.']],
 mirNo:'She shakes her head and holds the sketchbook tighter. "I can\'t. Not yet."',
 mirPage:[['MIREILLE','I tore it out. Papa had underlined a part in it. In yellow. Like a script.'],'She opens the sketchbook. Folded in it: a page in French, a list of lines, one role underlined in yellow pencil. In the margin, in her father\'s hand, her name.',['MIREILLE','I keep reading it. I can\'t stop reading it. Take it. Please take it.']],
 mirInblock:['You tell her what you saw in the block on the turntable. You don\'t have to say much.','She opens the sketchbook and takes out the page and puts it in your hand without a word.'],
 organizer:{day1:[['MME OUELLETTE','Jacqueline Ouellette, carnival committee. Thirty-one years.'],'The bells on her hat ring every time she nods.',['MME OUELLETTE','Torchlight\'s at five. Don\'t be late. And don\'t touch the figures.']],
  night1:[['MME OUELLETTE','Isn\'t it beautiful? Thirty-one years and I\'ve never seen one like it.'],['MME OUELLETTE','Stay back of the rope, please.']],
  day2:[['MME OUELLETTE','Tonight\'s the last night. Midnight, they light it. The whole town.']]},
 orgOpt:'Ask about the old man on the steps',
 orgFace:[['MME OUELLETTE','That? That\'s Albert Pelletier, it\'s Lucien\'s joke. They feud about the saws.'],'She looks at it a long moment. The bells on her hat go quiet.',['MME OUELLETTE','...It\'s very good. It\'s very like him.']],
 orgNo:[['MME OUELLETTE','It\'s a statue, officer. They\'re all statues.']],
 priest:{day1:[['FR. GAGNON','Father Gagnon. Bienvenue.'],['FR. GAGNON','The hall\'s warm, if you need warm.']],
  night1:[['FR. GAGNON','The Thibodeaus have built it since before my time. Before my predecessor\'s.'],['FR. GAGNON','There\'s a gap in the parish books, you know. 1951. A couple moved away and nobody wrote down where.']],
  day2:[['FR. GAGNON','You want the records room? The old cabinet\'s locked. The 1951 drawer has always been locked.']],
  keyed:[['FR. GAGNON','Bring the key back. It\'s the only one.']]},
 keyOpt:'Ask for the cabinet key',
 keyGive:[['FR. GAGNON','I\'ve never opened it. My predecessor never opened it.'],'He takes a small brass key off his ring and gives it to you.'],
 keyNo:[['FR. GAGNON','The constable says I\'m not to help you. I\'m sorry. Bring me a paper with a seal on it.']],
 rose:{day1:[['ROSE','Rose Marcoux. The diner\'s mine.'],['ROSE','Coffee\'s on. It\'s always on.']],
  night1:[['ROSE','Look at it.'],'She\'s looking up at the palace, coffee pot in her hand, not pouring.',['ROSE','The twin suns sink behind the lake.'],'She blinks. "Sorry? I was miles away. Coffee?"'],
  day2:[['ROSE','Albert Pelletier sits in that booth every morning. Every morning for twenty years. Four days now.']]},
 constable:{day1:[['CONSTABLE','Constable Roy. Town\'s, not state\'s.'],['CONSTABLE','Plow comes through at six. Park off the street.']],
  day2:[['CONSTABLE','I checked on Albert Tuesday. Knocked. No answer. Figured he went to his sister\'s in Fort Kent.']],
  chief:[['CONSTABLE','I\'ve got eyes on you. Whole town has.']],
  night:[['CONSTABLE','Lighting\'s at midnight. Don\'t make me sorry I let you stay.']]},
 keyAsk:'Ask for Mr. Pelletier\'s key',
 conKey:[['CONSTABLE','He gave me a spare when his hip went. Fine. Bring it back.']],
 conNo:[['CONSTABLE','Not without a warrant. Albert\'s private.']],
 armand:{first:[['ARMAND','Armand Dubé. Forty-two years in that mill.'],'A crow sits on his shoulder like it pays rent.',['ARMAND','She\'s been shut since \'98. Still smells like pulp.']],
  again:[['ARMAND','Lucien\'s been cuttin\' ice out of the vats. Not the river. I told him. Nobody uses that water.'],['ARMAND','There\'s a spring under the floor. Came up in 1911 when they dug. Never freezes right. Never.']]},
 armOpt:'Ask about the mushrooms',armOptCash:'Pay him for some',
 armShroom:[['ARMAND','Champignons de moulin. Grow on the old rolls in the damp. Don\'t eat \'em if you got somewhere to be.'],'He gives you a twist of newspaper. The crow watches you take it.'],
 armNo:[['ARMAND','Got none for the state police.']],
 // ---- the hall, the records room, the Pelletier house ----
 cabinet:'The 1951 cabinet. Oak, with a brass lock.',
 cabOpts:{key:'Open it with the key',force:'Force the lock',mark:'Try the key on your ring',ask:'Ask Fr. Gagnon (in the hall)'},
 cabMark:'The key you kept from {c} goes in like it was cut for it. The lock turns.',
 cabForce:'The lock gives with a crack you can hear through the wall. Fr. Gagnon calls out, "Is everything all right?"',
 cabOpen:'The 1951 drawer: the parish register, and a typed program for that year\'s carnival.',
 cabOpts2:{records:'Read the register',paper:'Go through the paperwork',long:'Read every page (time)'},
 cabRead:['The register for 1951. In February, after the carnival: "Émile et Thérèse Caron, partis pour Lewiston." Moved to Lewiston. No forwarding address. Nobody wrote again.','Folded in the register, Hervé Thibodeau\'s 1951 palace program. Under LES INVITÉS, the guests: two names. Émile and Thérèse Caron.'],
 cabLong:['You read every page of 1950 and 1951, and the letters folded in them, and the margins. The light in the high window moves.','In February 1951: "Émile et Thérèse Caron, partis pour Lewiston." No forwarding address. And folded in, Hervé\'s palace program. Under LES INVITÉS: the Carons.'],
 cRecords:'The parish register: Émile and Thérèse Caron "moved to Lewiston" the week after the 1951 palace came down. Hervé Thibodeau\'s program lists them as the palace\'s guests.',
 cabDone:'The 1951 drawer. You\'ve read what\'s in it.',
 calendar:'A side table. Reading glasses, a TV guide, a mug. A calendar from the feed store.',
 calSweep:['On the calendar, Tuesday, in pencil pressed hard enough to tear: THIBODEAU · 2 H · ASSEZ.','"Thibodeau. 2 AM. Enough." His coat\'s still on the hook. His boots are by the door. The dog bowl\'s full and frozen.'],
 cPelletier:'Mr. Pelletier went next door to the Thibodeau workshop at 2 AM on Tuesday, in his slippers, to complain about the saws. He never came back.',
 // the mill floor
 rolls:'Paper rolls, never shipped, gone yellow at the edges.',
 rollsHigh:'Paper rolls, gone yellow. In the damp between two of them, a clump of little pale mushrooms.',
 rollsSweep:'Between two rolls, in the damp, a clump of little pale mushrooms. You take a few.',
 vat:'A pulp vat, frozen grey at the bottom. The grey isn\'t ice, quite. It\'s too still.',
 vatDone:'The vat. Empty now, down to a seep of grey water that won\'t freeze.',
 vatOpts:{sample:'Take a sample',fix:'Follow the pipe',track:'Follow the seep'},
 vatSample:['You crack the grey and draw some up. It\'s water. It\'s colder than water can be and still be water.','At the bottom, under where you broke it, something moves. Two shapes, holding each other.'],
 vatFix:['The vat\'s fed from below, a cast-iron pipe and a sluice wheel. The pipe goes down into the floor, toward a sound like a spring.','You lean over to look. The grey moves. Two shapes in it, holding each other, stand up.'],
 vatTrack:['The grey seeps from under the floor, along a crack, up into the vat. Spring water. It hasn\'t frozen in 115 winters.','When you lean in to look, the grey moves. Two shapes stand up out of it, holding each other.'],
 cSpring:'A spring under the mill feeds the pulp vats. Its water doesn\'t freeze like water. Lucien cut this year\'s blocks from it.',
 guestsIntro:'The old guests step out of the vat, still dancing!',
 guestsDone:['They come apart on the mill floor in a slush of grey ice and old clothes. A wedding ring. A dance card, 1951.','The vat\'s empty now. The sluice wheel still turns, slow, feeding it from below.'],
 sluice:'A chain hoist over the vat\'s sluice wheel. The wheel turns, slow, all by itself.',
 sluiceOpts:{fix:'Shut the sluice',force:'Jam the wheel'},
 sluiceDo:'The wheel stops. Down in the floor, the spring sound goes on, but nothing comes up into the vat. Up on the green, tonight, whatever needs it won\'t get it.',
 sluiceFail:'The wheel slips out of your hands and keeps turning.',
 sluiceDone:'The sluice wheel, stopped and jammed. Not a drop comes up.',
 // the Family moment (day 2, the kitchen)
 famQ:'Lucien\'s at the kitchen table with a bowl of soup he isn\'t eating. Mireille\'s across from him, sketchbook in her lap. Neither of them is talking.',
 famOpt:'Sit down with them',
 famDo:['{n} pulls out the third chair and sits.','{n} doesn\'t ask about the palace. {n.They} talk{n:s|} about {n.their} own family instead. Somebody {n.they} lost. Somebody {n.they} still call{n:s|} on Sundays.',
  'Lucien listens. After a while he puts his spoon down.',['LUCIEN','My grandfather stopped. I used to think he was a coward.'],['LUCIEN','...Mireille. Give them the page.'],'She does. He doesn\'t watch her do it.'],
 // overstepping
 forgive:[['MIREILLE','(on the phone) I told the constable you were with me. He\'s letting it go. Once.']],
 chief:['Constable Roy\'s cruiser pulls in behind yours and stays there.',['CONSTABLE','I don\'t know what the state does in Augusta. In Saint-Aurèle we don\'t do that.'],'Doors start closing when you walk up Main Street. Fr. Gagnon won\'t lend you anything without paper.'],
 call:['The cruiser\'s radio clicks. A voice that isn\'t dispatch.',['BIG HAT','I\'m gettin\' calls from Augusta. People in Augusta don\'t call me. Tighten it up.']],
 feds:['Three men in dark parkas get out of a black car at the arch.',['CLEAN-UP AGENT','Agents. This case is being closed. Step away from the palace.']],
 fedsIntro:'The clean-up crew draws down!',
 fedsWin:['They go down in the snow. One of them\'s radio keeps asking for a status, then stops asking.'],
 // ---- the deduction ----
 phoneRing:'The cruiser\'s radio clicks. Then Big Hat, on a frequency that isn\'t the state\'s.',
 bigHat0:[['BIG HAT','Last night\'s comin\' and they light that thing at midnight.']],
 hunch:'It isn\'t a statue that looks like him. And the dog in the fountain isn\'t dead.',
 bigHatAsk:'What\'s on those steps, Agent?',
 bigHatOpts:['A prank. Somebody stole a dog and an old man to make a point.','The ice keeps them. Mr. Pelletier\'s alive in there.','Lucien Thibodeau killed Mr. Pelletier and carved him.'],
 bigHatRight:[['BIG HAT','...Alive.'],['BIG HAT','Then get him out before midnight. Salt and fire, if it\'s cold that\'s doin\' it. Go.']],
 bigHatNoProof:[['BIG HAT','You\'re guessin\'. Guess on your own time.']],
 bigHatHalf:[['BIG HAT','Maybe. Then find the body.']],
 bigHatWrong:[['BIG HAT','A prank. Uh huh.'],['BIG HAT','You spent your whole day on a prank? Get up that hill.']],
 // ---- the debrief (the ticket hut again) ----
 db:{
  clean:[['BIG HAT','Albert Pelletier\'s eatin\' pancakes at the Marcoux diner with a golden retriever under the table. Rose won\'t let \'em pay.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  costly:[['BIG HAT','Palace is down. Town\'s callin\' it a thaw. I\'ll let \'em.'],['BIG HAT','Rest I read in a constable\'s report spelled three ways. {v} outta {n} came out of that ice.'],['BIG HAT','{x} clues outta {t}. Sit.']],
  worst:[['BIG HAT','You broke it. Good. Somebody had to.'],['BIG HAT','Girl walked out of town in the snow before sunup. State police are lookin\'. Real ones.'],['BIG HAT','They won\'t find her. Sit.']],
  wrong:['BIG HAT','A prank. You told me it was a prank. I\'m puttin\' that on your fridge.'],
  family:['BIG HAT','Lucien Thibodeau called. Said thank you for supper. You had supper with a suspect? ...Good.'],
  fought:['BIG HAT','Three ice cutters filed a complaint against the State of Maine. In French. I had it translated. It\'s rude.'],
  dog:['BIG HAT','Dog\'s name is Biscuit. Somebody thought I needed to know that. I needed to know that.'],
  burned:['BIG HAT','Whatever you burned in that stove, don\'t tell me. I can see it on you.'],
  late:['BIG HAT','Next time somethin\'s on a clock, mind the clock.'],
  stunt:'A sculptor\'s publicity stunt',stuntPass:[['BIG HAT','Sculptor\'s stunt. Old man was at his cousin\'s, confused. Paper runs it under the snowmobile results.']],
  main:'A burst main at the mill',mainPass:[['BIG HAT','Frozen water main under the old mill. State condemns the palace for safety. Nobody argues with a form.']],
  weak:'Kids from Rivière-Bleue',weakPass:[['BIG HAT','Kids from across the border, stealin\' statues. Nobody in Saint-Aurèle believes it. Nobody wants to say what they do believe.']],
  safe:'Already filed: a hard winter',safePass:[['BIG HAT','Hard winter. Old man wandered. Town wrote that down in 1951 too.']]},
 filed:['BIG HAT','That notebook goes in a box. The box goes in another box.'],
 filedSide:['BIG HAT','...A page outta a play. Yellow pencil. I\'ve seen that pencil before. I don\'t like that I have.'],
 maple:['BIG HAT','Somebody left a jar of maple syrup on my desk with a bow on it. Take it. I don\'t eat sweet.'],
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

// The case board card (spec 028, The card). No accent on the card: the pixel font may not draw it.
const caseCard={file:7,title:'STILL LIFE',town:'SAINT-AURELE',place:'WINTER CARNIVAL · SAINT-AURELE, ME',
 hook:['The ice palace figures look alive.','One of them has a neighbor\'s face.'],pin:'#8fd3ff'};

// ================= CASE DATA =================
// Enemy cards (Combat: Enemies and difficulty, Combat numbers). Fight sizes: roamers 10–18 enemy HP, story fights 20–35.
// 'ice' in tags: rock salt bites it (2d4, and it stops a round).
const ICE=['unnatural','burns','ice'];
const EN={
 // Lucien's crew in the workshop (a human story fight, 2 skulls, 26 HP in all): each runs at half HP. Persuade's Lean on
 // them, or Empathy, stops it before it starts.
 cutter:{name:'Gilles',tier:'ordinary',hp:9,dex:11,hit:45,dmg:'1d4+1',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Paid by the hour. He\'ll run when it hurts. A flashbang or a badge stops him for a second.',moves:[['hit',1]],verb:'swings a pike pole at',die:'drops the pole and backs out the door',face:[10,2,20]},
 cutter2:{name:'Réal',tier:'ordinary',hp:9,dex:10,hit:45,dmg:'1d4',skulls:2,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. He works for Lucien, not for this. He\'ll run first chance.',moves:[['hit',1]],verb:'swings the ice tongs at',die:'sits down on the blockpile and stays there',face:[10,2,20]},
 cutter3:{name:'The Bouchard kid',tier:'weak',hp:8,dex:13,hit:40,dmg:'1d4',skulls:1,tags:['human','living'],resist:[],weak:'human',flees:1,
  weakLine:'Human. Nineteen. Wants to be anywhere else.',moves:[['hit',1]],verb:'shoves an ice pick at',die:'runs for the lane',face:[10,2,20]},
 // the old guests (an unnatural story fight, 2 skulls, 24 HP): the 1951 couple, out of the vat, still dancing
 oldman:{name:'The old guest',tier:'ordinary',hp:12,dex:9,hit:45,dmg:'1d4',skulls:2,tags:ICE,resist:['bleed','poison'],weak:'fire',
  weakLine:'Kept in ice for seventy-five years. Fire takes it fast, and rock salt eats it. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'takes the hand of',
  sanText:'The two of them turn together, a waltz, slow, and look at you over each other\'s shoulders.',sanHit:['0','1'],die:'comes apart in grey slush and old cloth',face:[10,0,20],
  horror:{tier:'disturbing',kind:'unnatural'}},
 oldwoman:{name:'The old guest',tier:'ordinary',hp:12,dex:10,hit:45,dmg:'1d4',skulls:2,tags:ICE,resist:['bleed','poison'],weak:'fire',
  weakLine:'Kept in ice for seventy-five years. Fire takes it fast, and rock salt eats it. Nothing in it bleeds.',moves:[['hit',2],['san',1]],verb:'lays a cold hand on',
  sanText:'She hums a waltz with no breath behind it.',sanHit:['0','1'],die:'comes apart in grey slush and a dance card',face:[10,0,20]},
 // the green's roamers (night 2): the snow bear guards Mr. Pelletier, the fiddler the Lantern Box, the skater the dog
 snowbear:{name:'Snow bear',tier:'tough',hp:16,dex:8,hit:50,dmg:'1d4+1',skulls:2,tags:ICE,resist:['shaken'],weak:'fire',
  weakLine:'Packed snow on chicken wire, walking. Fire and rock salt take it fast.',moves:[['hit',1]],verb:'swats at',die:'slumps into a heap with a blue ribbon on top',face:[12,0,24],
  horror:{tier:'unsettling',kind:'unnatural'}},
 fiddler:{name:'The fiddler',tier:'ordinary',hp:10,dex:11,hit:45,dmg:'1d3+1',skulls:1,tags:ICE,resist:['shaken'],weak:'fire',
  weakLine:'A figure off the palace steps. Clear ice. Fire and rock salt take it fast.',moves:[['hit',2],['san',1]],verb:'saws the bow across',
  sanText:'It plays. There\'s no sound. You hear it anyway.',sanHit:['0','1'],die:'shatters on the snow',face:[10,0,20]},
 skater:{name:'The skater',tier:'ordinary',hp:10,dex:13,hit:45,dmg:'1d3+1',skulls:1,tags:ICE,resist:['shaken'],weak:'fire',
  weakLine:'A figure off the palace steps, gliding. Fire and rock salt take it fast.',moves:[['hit',1]],verb:'glides into',die:'goes down and slides, and breaks',face:[10,0,20]},
 // only if overstepping reaches Federal agents (the same clean-up crew as every case; its sprite is Still Harvest's SHB)
 fed:{name:'Clean-up agent',tier:'ordinary',hp:11,dex:12,hit:55,dmg:'1d4+1',skulls:3,tags:['human','living'],resist:[],weak:'human',weakLine:'Human. A flashbang or a badge will stop him for a second.',
  moves:[['hit',1]],verb:'fires at',die:'goes down and stays down',face:[10,2,20]},
 // the boss: the guest of honor (tuned Dec 2, 2026 with tools/boss-sim.js). Its moves, phase 2 and HP are set per run in
 // bossFight() from the case's choices. Weakness: fire (burns) and rock salt (ice).
 guest:{name:'The Guest',tier:'boss',boss:true,hp:62,dex:9,hit:55,dmg:'1d4+2',allDmg:'1d3',skulls:3,tags:['unnatural','burns','ice'],resist:['stun2','poison','bleed'],weak:'fire',
  weakLine:'Ice, and something wearing it. Fire does double, and rock salt bites and stops it a round. It can\'t be stopped two turns running.',glow:true,face:[34,4,30],
  moves:[['hit',5],['hold',2],['applause',1]],verb:TEXT.bossHand,allText:TEXT.shards,sanText:TEXT.applause,sanHit:['0','1'],die:'lets go',
  horror:{tier:'boss',kind:'unnatural',known:true}}
};
// the case's horrors: tier, kind, phobia subject; once per case each (SAN loss table). Net budget 6–10 with the two
// motivation moments.
const HORRORS={
 face:{id:'face',tier:'unsettling',kind:'unnatural',subj:'faces',label:TEXT.faceH},
 dog:{id:'dog',tier:'unsettling',kind:'unnatural',label:TEXT.dogH},
 cameo:{id:'cameo:tatters',tier:'unsettling',kind:'unnatural',label:TEXT.cameoH},
 inblock:{id:'inblock',tier:'unsettling',kind:'unnatural',subj:'faces',label:TEXT.inblockH},
 pell:{id:'pell',tier:'severe',kind:'helplessness',label:TEXT.pellH},
 hall:{id:'hall',tier:'shattering',kind:'unnatural',all:true,label:TEXT.hallH},
 calls:{id:'calls',tier:'severe',kind:'helplessness',all:true,label:TEXT.callsH}
};
// rock salt: on anything made of ice, 2d4 and it stops a round (once a fight each bag)
const saltUse=async m=>{const t=await uiTarget(m,{foes:true,info:e=>e.name});if(!t)return false;
 await say('',`${m.name} throws a fistful of rock salt.`,{auto:900});
 if(!(t.tags||[]).includes('ice')){await bsay(`${t.name} doesn't care about salt.`,900);return true}
 const h=roll(2,4);await bsay(`The salt hisses into ${t.name}. ${h} damage.`,1000);await hurtFoe(t,h,m);if(!t.dead)await foeStatus(t,'stun');return true};
const CASE_ITEMS={
 notebook:{name:'Hervé\'s notebook',noun:'Hervé\'s notebook',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A cloth-bound notebook, HERVÉ THIBODEAU · 1945. Palace plans, and between them, in French, in a smaller hand: la glace qui garde. One page torn out.'},
 side:{name:'The torn page',type:'Evidence',kind:'unnatural',pin:1,passive:1,desc:'A page of a play in French, a list of lines. One role is underlined in yellow pencil. In the margin, in pencil: Mireille.'},
 rocksalt:{name:'Rock salt',type:'Tool',kind:'ordinary',pin:1,desc:'A sack of rock salt. Battle: on anything made of ice, 2d4 and it stops a round. Thrown with no roll.',battleUse:saltUse}
};
// a roamer's drop: 20% from this loot table (Where items come from, Loot): a mill town in winter
const LOOT=['energy','cigs','roadflare','painkillers','rocksalt'];
const has=id=>G.clues.some(c=>c.id===id);
const GATE=['face','dog','notebook','records','spring','pelletier'];
const gateClues=()=>G.clues.filter(c=>GATE.includes(c.id)).length;
// the soft clock: the carnival ending. It costs a better ending, never progress.
const clock=()=>G.flags.clock|0;
const addClock=(n=1)=>{G.flags.clock=Math.max(0,clock()+n)};

// ================= THE DAYS =================
// G.flags.ph: 0 day 1, 1 night 1 (the torchlight evening), 2 day 2, 3 night 2 (the last night; spec 028, Day and night).
const ph=()=>G.flags.ph|0;
const isNight=()=>ph()===1||ph()===3;
const light=()=>isNight()?'night':'day';
// overstepping: which step the case is on (open case: Clean, Local chief, Agency call, Federal agents)
const stepName=()=>stepsOf()[loadSeason().overstep|0]||'Clean';
const stepAt=n=>stepsOf().indexOf(n)<=(loadSeason().overstep|0)&&stepsOf().indexOf(n)>=0;
const chief=()=>!!G.flags.chief;
// the briefing's edges (spec 013): Craft all case (rollMod), Empathy with the Thibodeaus, Persuade with the townsfolk
const famMod=()=>intelOn('family')?10:0,townMod=()=>intelOn('town')?10:0;
// what the case reads from earlier cases (spec 025): the kept key opens the 1951 cabinet; how Phase Four ended moves the boss
const keptKey=()=>markFrom('s2-ghost-light.kept');
const phaseStep=()=>hasMark('s2-phase-four.end-clean')?-1:hasMark('s2-phase-four.end-worst')?1:0;
const sideTaken=()=>!!G.flags.side;
const late=()=>clock()>=3;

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
const hotAll=(M,keys,h)=>keys.forEach(k=>M.O[k]=h);
const row=(x,y,w)=>Array.from({length:w},(_,i)=>(x+i)+','+y);
const folk=(n,talk)=>Object.assign(n,{talk:talk||(()=>play(TEXT[n.talkAs||n.id]||TEXT.crowd))});
const door=(M,x,y,to,tx,ty,dir='down')=>{open(M,x,y);M.warps[x+','+y]=()=>goTo(to,tx,ty,dir)};
async function goTo(to,x,y,dir){await fade(1);goMap(to,x,y,dir);checkpoint();await fade(0);if(G.M.arrive)await G.M.arrive()}
const bounceDir=(M,keys,text,dir)=>keys.forEach(k=>M.warps[k]=async()=>{await said(text);G.dir=dir;await stepBack()});
// a door that only opens by day (night: locked)
const dayDoor=(M,x,y,to,tx,ty,shutText)=>{if(isNight()){open(M,x,y);M.warps[x+','+y]=async()=>{await said(shutText||TEXT.shutNight);G.dir='down';await stepBack()}}else door(M,x,y,to,tx,ty,'up')};
const pines=(M,list)=>list.forEach(([x,y])=>{put(M,'pine',x,y);M.O[x+','+y]=look(TEXT.pine)});
const rebuild=()=>{G.M=MAPS[G.map]()};

// ---- THE TOWN GREEN: the ice palace across the top, the frozen fountain in the middle (34 x 26) ----
// The palace stands on rows 0-7 with its steps on row 8, where the carved figures stand (SLA.FIGS ids). The old man's
// figure moves a step closer to the doorway each night; on the last night it's gone to the bandstand and a blank figure
// stands in its place, and the fiddler and the skater are off the steps and walking (the case's own art, not a shift).
function figuresNow(){const p=ph(),F=G.flags;
 const at={0:21,1:19,2:18}[p];
 const L=[{x:10,f:'child'},{x:23,f:'woman'},{x:15,f:'dog'}];
 if(p<3)L.push({x:12,f:'fiddler'},{x:13,f:'skater'},{x:at,f:'pelletier'});
 else L.push({x:18,f:'blank'});
 return L}
// night 2: what the roamers guard (spec 028, Danger zones)
const BEAT={bear:[[22,15],[22,16],[22,17],[22,18],[22,19],[22,20],[22,21]],fiddler:[[2,21],[3,21],[4,21],[5,21],[6,21],[7,21]],skater:[[12,16],[13,16],[14,16],[15,16],[16,16],[17,16],[18,16],[19,16],[20,16]]};
function buildGreen(){const N=isNight(),F=G.flags,p=ph(),M=blank('green','THE TOWN GREEN',34,26,'*');M.alpha=.86;M.warm='#ffcf80';
 // the palace and its steps
 put(M,'palace',9,0,16,9,{walk:1});block(M,9,0,16,8);lookAll(M,row(9,8,16),N?TEXT.palaceNight:TEXT.palace);
 lay(M,10,8,14,1,'t');
 M.O['17,8']=p===1?{name:'PALACE DOORWAY',look:TEXT.palaceDoor,opts:()=>F.rope?[]:[{label:TEXT.ropeOpt,run:curiosity}],used:()=>!!F.rope}:p===3?enterPalace:look(TEXT.palaceDoor);
 M.figures=figuresNow();
 M.figures.forEach(f=>{put(M,'fig',f.x,8,1,1,{fig:f.f});M.O[f.x+',9']=look(TEXT.figs[f.f]||TEXT.figure)});
 const pf=M.figures.find(f=>f.f==='pelletier');
 if(pf)M.O[pf.x+',9']={name:'THE OLD MAN',look:()=>lookOldMan(),opts:()=>has('face')?[]:[{use:'sweep',label:'Look closer',ok:findFace,fail:()=>said('Ice. A good likeness. You can\'t tell more from here.')}]};
 if(p===3)M.O['21,9']=look(TEXT.figGone);
 // the path in, the plaza round the fountain
 lay(M,16,9,3,17,'t');lay(M,11,11,12,6,'t');lay(M,9,9,16,2,'t');
 put(M,'fountain',15,13,3,2,{dog:!F.dogFree});hotAll(M,row(15,15,3).concat(['14,13','14,14','18,13','18,14']),fountainSpot());
 put(M,'arch',16,23,3,1,{walk:1});block(M,16,23);block(M,18,23);lookAll(M,['15,23','19,23'],TEXT.arch);
 [[15,18],[19,18],[15,21],[19,21],[10,10],[24,10],[11,16],[22,16]].forEach(([x,y],i)=>{put(M,'torch',x,y,1,1,{lit:N,seed:i});M.O[x+','+y]=look(TEXT.torch)});
 // the booths, west
 [['cafe',2,11],['tire',2,15],['beignes',2,19]].forEach(([b,x,y])=>{put(M,'booth',x,y,3,1,{booth:b});lookAll(M,row(x,y+1,3),N?TEXT.boothShut:TEXT.booth[b])});
 if(p===3)hotAll(M,row(2,20,3),{id:'box',name:TEXT.boxSpot,look:TEXT.boxLook,opts:()=>G.fs.used['box:green']?[]:[{label:TEXT.boxOpen,run:openBox}],used:()=>!!G.fs.used['box:green']});
 lay(M,5,11,6,11,'t');
 // the snow sculptures and the bandstand, east (night 2: the bear's walked off its spot)
 [['bear',26,11],['moose',28,11],['owl',30,11],['castle',32,11]].forEach(([s,x,y])=>{if(s==='bear'&&p===3){M.O[x+','+(y+1)]=look(TEXT.bearGone);return}put(M,'sculpt',x,y,1,1,{sculpt:s});M.O[x+','+(y+1)]=look(TEXT.sculpt[s])});
 put(M,'bandstand',25,16,6,4);lookAll(M,row(25,20,6),TEXT.bandstand);
 if(p===3){if(!F.pellOut&&!F.pellLost)put(M,'fig',23,18,1,1,{fig:'pelletier',lying:1});M.O['23,18']=pellSpot()}
 pines(M,[[0,1],[2,3],[0,6],[31,1],[33,3],[32,6],[1,23],[4,24],[29,23],[32,24],[7,1],[27,2]]);
 put(M,'snowbank',8,24,4,1,{len:2});put(M,'snowbank',22,24,4,1,{len:2});
 put(M,'lamp',14,22);put(M,'lamp',20,22);
 // the way back to Main Street
 M.warps['16,25']=M.warps['17,25']=M.warps['18,25']=()=>goTo('main',20,8,'down');
 // people
 const NP=[];
 if(p===0)NP.push({id:'lucien',x:19,y:9,dir:'up'},{id:'organizer',x:20,y:13,dir:'down'},{id:'f1',x:6,y:12,dir:'left',talkAs:'crowd'},{id:'f2',x:6,y:16,dir:'left',talkAs:'crowd'},{id:'k1',x:27,y:14,dir:'down',talkAs:'skaters'});
 else if(p===1)NP.push({id:'organizer',x:17,y:17,dir:'down'},{id:'priest',x:13,y:12,dir:'down'},{id:'armand',x:22,y:14,dir:'left'},{id:'rose',x:6,y:12,dir:'left'},
  {id:'f1',x:12,y:15,dir:'up',talkAs:'crowd'},{id:'f2',x:21,y:12,dir:'up',talkAs:'crowd'},{id:'f3',x:14,y:10,dir:'up',talkAs:'crowd'},{id:'f4',x:20,y:10,dir:'up',talkAs:'crowd'},{id:'k1',x:27,y:14,dir:'down',talkAs:'skaters'});
 else if(p===2)NP.push({id:'organizer',x:20,y:13,dir:'down'},{id:'f3',x:6,y:16,dir:'left',talkAs:'crowd'},{id:'f4',x:24,y:13,dir:'up',talkAs:'crowd'});
 else NP.push({id:'organizer',x:17,y:22,dir:'up'});
 M.npcs=NP.map(n=>folk(n,TALK[n.id]));
 if(p===3){
  M.roamers=[
   {id:'bear',types:['snowbear'],sprite:'snowbear',name:'Snow bear',skulls:2,tags:ICE,path:BEAT.bear,look:'The first-prize snow bear, off its spot, walking on its hind legs round the bandstand. The blue ribbon\'s still on its paw.',guard:freePell,after:greenCheck},
   {id:'fiddler',types:['fiddler'],sprite:'fiddler',name:'The fiddler',skulls:1,tags:ICE,path:BEAT.fiddler,look:'The fiddler off the palace steps walks the booths, bowing a fiddle that makes no sound.',guard:openBox,after:greenCheck},
   {id:'skater',types:['skater'],sprite:'skater',name:'The skater',skulls:1,tags:ICE,path:BEAT.skater,look:'The skater off the palace steps glides round and round the fountain, on snow, as if it were ice.',guard:freeDog,after:greenCheck}];
  M.danger=true}
 M.arrive=greenArrive;
 return M}

// ---- MAIN STREET: the parish hall, the diner, the path up to the green, the general store and the town office (44 x 21) ----
const STORES=[{k:'hall',x:1,w:10,door:6},{k:'diner',x:12,w:6,door:15},{k:'store',x:23,w:7,door:26},{k:'office',x:31,w:7,door:34}];
function buildMain(){const N=isNight(),M=blank('main','MAIN STREET',44,21,'*');M.alpha=.88;M.warm='#ffcf80';
 block(M,0,0,44,8);lay(M,0,8,44,1,',');lay(M,0,9,44,3,'=');lay(M,0,12,44,1,',');
 put(M,'skyline',0,0,44,3,{walk:1});
 for(const s of STORES)put(M,s.k,s.x,3,s.w,5,{walk:1,door:s.door});
 dayDoor(M,6,7,'hall',7,7,ph()===3?TEXT.hallClosed:TEXT.hallShut);M.O['3,7']=look(TEXT.hallSign);
 M.O['15,7']={name:'DINER',look:N?TEXT.dinerNight:TEXT.diner,opts:()=>ph()===3?[]:[{label:TEXT.carOpt.rest,run:restDiner}]};
 M.O['26,7']={name:'GENERAL STORE',look:TEXT.store,opts:()=>N?[]:[{label:TEXT.storeSalt,once:'salt',run:async()=>{await said(TEXT.storeSaltDo);await pickup('rocksalt');checkpoint()}}]};
 M.O['34,7']=look(TEXT.office);
 // the path up to the green between the diner and the store
 lay(M,19,0,3,8,'t');put(M,'greengate',18,3,5,5,{walk:1});block(M,18,0,1,8);block(M,22,0,1,8);open(M,19,2);open(M,20,2);open(M,21,2);
 for(let y=3;y<8;y++)for(const x of[19,20,21])open(M,x,y);
 M.warps['19,2']=M.warps['20,2']=M.warps['21,2']=()=>goTo('green',17,24,'up');
 put(M,'lot',39,3,5,5,{walk:1});
 [[9,8],[24,8],[38,8],[4,12],[17,12],[31,12]].forEach(([x,y])=>put(M,'lamp',x,y));
 put(M,'car',22,11,3,1,{tint:'#2e4a6a',cruiser:1});[22,23,24].forEach(x=>M.O[x+',11']={id:'car',name:'CRUISER',look:TEXT.car,opts:()=>carOpts()});
 if(!N){put(M,'car',11,11,3,1,{tint:'#8a3a2e'});lookAll(M,row(11,11,3),TEXT.truck)}
 put(M,'snowbank',0,13,4,1,{len:2});put(M,'snowbank',26,13,4,1,{len:2});put(M,'snowbank',40,13,4,1,{len:2});
 put(M,'townsign',9,14,3,1);lookAll(M,row(9,14,3),TEXT.townSign);put(M,'bench',19,14,2,1);lookAll(M,['19,14','20,14'],TEXT.bench);
 put(M,'mailbox',35,13);M.O['35,13']=look(TEXT.mailbox);
 pines(M,[[2,16],[6,18],[14,17],[23,18],[28,16],[33,18],[38,16],[42,18],[11,19],[18,19]]);
 // west: the mill road (day only); east: the lane
 if(N)bounceDir(M,['0,9','0,10','0,11'],ph()===3?TEXT.millGone:TEXT.millNight,'right');else M.warps['0,9']=M.warps['0,10']=M.warps['0,11']=()=>goTo('mill',32,10,'left');
 M.warps['43,9']=M.warps['43,10']=M.warps['43,11']=()=>goTo('lane',1,13,'right');
 const NP=[];
 if(ph()===0)NP.push({id:'constable',x:33,y:8,dir:'down'},{id:'rose',x:14,y:8,dir:'down'},{id:'priest',x:4,y:8,dir:'down'});
 else if(ph()===2)NP.push({id:'constable',x:25,y:12,dir:'up'},{id:'rose',x:14,y:8,dir:'down'},{id:'f2',x:29,y:8,dir:'left',talkAs:'crowd'});
 else NP.push({id:'constable',x:25,y:12,dir:'up'});
 M.npcs=NP.map(n=>folk(n,TALK[n.id]));
 return M}

// ---- THE LANE: the Thibodeau house and workshop, Mr. Pelletier's house next door, the road below (30 x 20) ----
function buildLane(){const N=isNight(),F=G.flags,M=blank('lane','RUE DES ÉRABLES',30,20,'*');M.alpha=.86;M.warm='#ffcf80';
 lay(M,0,13,30,2,'=');lay(M,0,9,30,4,'t');
 put(M,'thibhouse',2,2,8,7,{walk:1,door:6});block(M,2,2,8,7);door(M,6,8,'kitchen',5,6,'up');M.O['4,8']=look(TEXT.thibHouse);
 put(M,'workshop',11,3,6,6,{walk:1,door:14});block(M,11,3,6,6);door(M,14,8,'workshop',7,7,'up');M.O['12,8']=look(TEXT.shopSign);
 put(M,'pellhouse',20,2,7,7,{walk:1,door:23});block(M,20,2,7,7);M.O['25,8']=look(TEXT.pellHouse);
 if(N)dayDoor(M,23,8,'pelletier',5,6);else{open(M,23,8);M.warps['23,8']=pellDoor}
 put(M,'blocks',11,10,2,1);lookAll(M,['11,10','12,10'],TEXT.blocksMill);put(M,'blocks',17,9,1,1,{v:1});M.O['17,9']=look(TEXT.blocks);
 put(M,'car',2,11,3,1,{tint:'#7a2a24',plow:1});lookAll(M,row(2,11,3),TEXT.truck);
 put(M,'woodpile',18,10,2,1);lookAll(M,['18,11','19,11'],TEXT.woodpile);
 put(M,'mailbox',8,12);M.O['8,12']=look(TEXT.mailbox);put(M,'mailbox',25,12);
 M.O['25,12']=N?look(TEXT.mailbox):{name:'MAILBOX',look:TEXT.pellMail,opts:()=>has('pelletier')?[]:[{use:'track',label:'Follow the prints',ok:findPellTracks,fail:()=>said('The new snow\'s too deep. You lose them halfway across.')}]};
 put(M,'lamp',19,12);put(M,'snowbank',13,12,4,1,{len:2});
 pines(M,[[0,1],[0,5],[10,1],[18,1],[28,1],[28,5],[1,16],[6,17],[12,16],[20,17],[26,16],[3,19],[16,19],[23,19],[29,18]]);
 M.warps['0,13']=M.warps['0,14']=()=>goTo('main',42,10,'left');
 bounceDir(M,['29,13','29,14'],TEXT.lane,'left');
 const NP=[];if(ph()===2&&!famHere())NP.push({id:'mireille',x:9,y:10,dir:'down'});
 M.npcs=NP.map(n=>folk(n,TALK[n.id]));
 return M}

// ---- THE MILL: the shut paper mill's brick front, its smokestack, the frozen river below (34 x 22), by day only ----
function buildMill(){const M=blank('mill','THE MILL',34,22,'t','day');M.alpha=.86;M.warm='#ffcf80';
 block(M,0,0,34,7);put(M,'millfront',2,0,24,7,{walk:1,door:14});door(M,14,6,'millin',12,12,'up');M.O['10,6']=M.O['18,6']=look(TEXT.millSign);
 lay(M,0,7,34,8,'t');lay(M,26,0,8,7,'*');lay(M,0,15,34,1,'*');
 put(M,'logs',3,9,4,2);lookAll(M,row(3,11,4),TEXT.logs);put(M,'loader',22,9,4,2);lookAll(M,row(22,11,4),TEXT.loader);
 put(M,'snowbank',8,13,4,1,{len:2});put(M,'snowbank',28,7,4,1,{len:2});
 lay(M,0,16,34,6,'i');block(M,0,16,34,6);put(M,'river',0,16,34,6,{walk:1});lookAll(M,row(0,15,34),TEXT.river);
 pines(M,[[27,1],[30,3],[32,1],[1,13],[31,13]]);
 lay(M,33,9,1,3,'=');M.warps['33,9']=M.warps['33,10']=M.warps['33,11']=()=>goTo('main',1,10,'right');
 M.npcs=(ph()===0||ph()===2?[{id:'armand',x:9,y:9,dir:'down'}]:[]).map(n=>folk(n,TALK[n.id]));
 return M}

// ---- interiors: the back wall three tiles tall, the door in the bottom wall ----
function room(id,name,W,H,floor,o={}){const M=blank(id,name,W,H,floor,o.light);M.alpha=o.alpha||.86;M.warm='#ffcf80';
 block(M,0,0,W,3);block(M,0,0,1,H);block(M,W-1,0,1,H);block(M,0,H-1,W,1);put(M,'room',0,0,W,H,{walk:1,floor});return M}
function buildWorkshop(){const F=G.flags,M=room('workshop','THIBODEAU WORKSHOP',14,9,'o');
 put(M,'saws',1,0,4,3,{walk:1});lookAll(M,row(1,3,4),'Ice saws on pegs, long as a man, teeth like a shark\'s.');
 put(M,'chisels',6,0,3,3,{walk:1});lookAll(M,row(6,3,3),'Chisels and ice picks in a rack, every one sharp and oiled.');
 put(M,'nbdesk',10,3,2,1);hotAll(M,['10,3','11,3'],deskSpot());
 put(M,'blockpile',1,5,3,1);lookAll(M,row(1,5,3),TEXT.blocksMill);put(M,'carving',7,5,1,1);
 M.O['7,5']={hidden:'mushrooms',name:'THE BLOCK',look:readBlock,used:()=>has('inblock')};
 put(M,'woodstove',12,5);M.O['12,5']={name:'WOODSTOVE',look:TEXT.stove,opts:()=>holderOf('side')?[{label:TEXT.burnOpt,run:burnSide}]:[]};
 put(M,'tongs',4,7,2,1);put(M,'bulb',10,0,1,1,{walk:1});lookAll(M,['4,7','5,7'],'Ice tongs and a pike pole, wet on the floor.');
 const NP=[];
 if(ph()===1)NP.push({id:'lucien',x:8,y:5,dir:'left'});
 if(ph()===2&&!famHere()){NP.push({id:'lucien',x:8,y:5,dir:'left'});
  if(!F.crew)NP.push({id:'f1',x:5,y:5,dir:'down',talkAs:'crew'},{id:'f2',x:9,y:6,dir:'down',talkAs:'crew'},{id:'f3',x:4,y:6,dir:'right',talkAs:'crew'})}
 M.npcs=NP.map(n=>folk(n,n.id==='lucien'?talkLucien:null));
 door(M,7,8,'lane',14,9,'down');
 M.arrive=workshopArrive;return M}
function buildKitchen(){const M=room('kitchen','THIBODEAU KITCHEN',12,8,'v');
 put(M,'stove',1,3);M.O['1,3']=look('A stove with a pot of soup going, lid rattling.');put(M,'sink',2,3);M.O['2,3']=look('The sink. A window over it, frosted at the corners.');
 put(M,'fridge',10,3);M.O['10,3']=look('The fridge. Carnival schedules under magnets, years of them.');
 put(M,'table',4,4,3,1);hotAll(M,row(4,4,3),{name:'KITCHEN TABLE',look:()=>said(famHere()?TEXT.famQ:'The kitchen table, oilcloth, four chairs. One chair has a coat on it.'),opts:()=>famHere()?[{label:TEXT.famOpt,run:familyMoment}]:[]});
 put(M,'hooks',7,0,3,3,{walk:1});lookAll(M,row(7,3,3),'Coat hooks. Snowsuits, a red scarf, a carnival lanyard.');
 put(M,'rug',4,6,3,1,{walk:1});put(M,'bulb',6,0,1,1,{walk:1});
 const NP=ph()===2?(famHere()?[{id:'lucien',x:4,y:5,dir:'up'},{id:'mireille',x:6,y:5,dir:'up'}]:[]):ph()<2?[{id:'mireille',x:7,y:5,dir:'down'}]:[];
 M.npcs=NP.map(n=>folk(n,n.id==='lucien'?talkLucien:n.id==='mireille'?talkMireille:null));
 door(M,5,7,'lane',6,9,'down');return M}
function buildPelletier(){const M=room('pelletier','PELLETIER HOUSE',12,8,'w');
 put(M,'armchair',2,4);M.O['2,4']=look('An armchair with a blanket over the back, turned toward the window. A dog bed beside it, empty.');put(M,'woodstove',9,3);M.O['9,3']=look('A woodstove. Cold.');
 put(M,'photos',4,0,4,3,{walk:1});lookAll(M,row(4,3,4),'Photos on the wall. A mill crew, a wedding, a dog in a hat.');
 put(M,'clock',1,0,1,3,{walk:1});M.O['1,3']=look('A clock on the wall, ticking loud in the quiet.');put(M,'radiator',10,5);M.O['10,5']=look('A radiator, painted silver a few too many times.');
 put(M,'rug',4,5,3,1,{walk:1});put(M,'sidetable',4,4);
 M.O['4,4']={name:'SIDE TABLE',look:TEXT.calendar,opts:()=>has('pelletier')?[]:[{use:'sweep',label:'Search the room',ok:findCalendar,fail:()=>said('A TV guide, a mug, glasses. You\'re missing something. Look again.')}]};
 door(M,5,7,'lane',23,9,'down');return M}
function buildHall(){const M=room('hall','SALLE PAROISSIALE',15,9,'w',{alpha:.82});
 put(M,'notices',2,0,3,3,{walk:1});lookAll(M,row(2,3,3),'A notice board. Bingo, the carnival schedule, a lost mitten found.');
 put(M,'piano',10,3,2,1);lookAll(M,['10,3','11,3'],'An upright piano, out of tune since before you were born.');
 put(M,'longtable',3,5,4,1);lookAll(M,row(3,5,4),'Folding tables set for the carnival supper.');put(M,'chairs',9,6,3,1);lookAll(M,row(9,6,3),'Folding chairs.');
 open(M,14,5);M.warps['14,5']=()=>goTo('records',1,5,'right');M.O['13,4']=look('A side door marked ARCHIVES · RECORDS.');
 M.npcs=(ph()===2?[{id:'priest',x:6,y:4,dir:'down'}]:[]).map(n=>folk(n,TALK[n.id]));
 door(M,7,8,'main',6,8,'down');return M}
function buildRecords(){const M=room('records','PARISH RECORDS',10,8,'o',{alpha:.8});
 put(M,'files',1,0,8,3,{walk:1});lookAll(M,row(1,3,8),'Ledger boxes floor to ceiling, labeled by year in a careful hand.');
 put(M,'shelf',6,5,3,1);hotAll(M,row(6,4,3).concat(row(6,6,3)),cabinetSpot());
 put(M,'readtable',2,5,2,1);lookAll(M,['2,5','3,5'],'A reading table and one hard chair.');put(M,'bulb',5,0,1,1,{walk:1});
 open(M,0,5);M.warps['0,5']=()=>goTo('hall',13,5,'left');return M}
function buildMillIn(){const F=G.flags,M=room('millin','THE MILL FLOOR',24,14,'o',{alpha:.82,light:'night'});
 put(M,'machine',2,4,13,2);lookAll(M,row(2,6,13),'The paper machine. A row of iron rollers longer than a house, still.');
 put(M,'vat',17,4,2,2,{grey:!F.guests});hotAll(M,['17,6','18,6'],vatSpot());put(M,'vat',20,4,2,2);lookAll(M,['20,6','21,6'],'A pulp vat. Empty.');
 [[5,9],[11,9],[17,9]].forEach(([x,y])=>{put(M,'pillar',x,y);M.O[x+','+y]=look('An iron column. Somebody carved initials in the paint.')});
 put(M,'rolls',1,10,3,2);hotAll(M,['1,9','2,9','3,9'],{name:'PAPER ROLLS',look:()=>said(tripping(lead())?TEXT.rollsHigh:TEXT.rolls),opts:[{use:'sweep',label:'Search the rolls',once:'rolls',ok:async()=>{await said(TEXT.rollsSweep);await pickup('shrooms');checkpoint()},fail:()=>said('Damp paper and mouse droppings.')}]});
 put(M,'chainhoist',20,9,1,1);M.O['20,9']=sluiceSpot();
 door(M,12,13,'mill',14,7,'down');return M}
// ---- THE PALACE HALL: night 2, the finale area (20 x 14). Benches of carved people face the stage; the Guest waits on it.
// Two tiles in front of the stage (row 6, x 8-11) and talking to it ask Go in / Not yet. The benches and the way out are
// all reached without crossing that row.
function buildPalaceIn(){const F=G.flags,M=room('palacein','THE PALACE HALL',20,14,'i',{alpha:.7,light:'night'});
 M.art=Object.assign(Object.create(window.SLA),{folk:(id,dir,bl,MM)=>id==='guest'&&window.SLB?SLB.mapSprite(bl):SLA.folk(id,dir,bl,MM)});
 put(M,'stage',5,3,10,2);M.O['7,5']=M.O['12,5']=look(TEXT.stage);
 for(const y of[8,10]){put(M,'icebench',2,y,5,1);put(M,'icebench',13,y,5,1);lookAll(M,row(2,y+1,5).concat(row(13,y+1,5)),TEXT.bench)}
 const NP=[];
 if(!F.boss)NP.push(folk({id:'guest',x:10,y:4,dir:'down'},bossAsk));
 if(!F.boss&&!sideTaken()&&late())NP.push(folk({id:'mireille',x:13,y:5,dir:'left'},()=>said('She doesn\'t look at you. Her lips are moving.')));
 if(!F.boss&&F.reached)NP.push(folk({id:'lucien',x:4,y:5,dir:'right'},()=>said('Lucien holds the chisel like he forgot what it\'s for.')));
 M.npcs=NP;
 M.warps['9,13']=M.warps['10,13']=async()=>{const r=await ask('',TEXT.outQ,TEXT.outOpts);if(r===0)await goTo('green',17,9,'down');else{G.dir='up';await stepBack()}};
 open(M,9,13);open(M,10,13);
 M.onStep=async()=>{if(!F.boss&&G.y===6&&G.x>=8&&G.x<=11){held=[];await bossAsk()}};
 M.arrive=hallArrive;
 return M}
const MAPS={green:buildGreen,main:buildMain,lane:buildLane,mill:buildMill,workshop:buildWorkshop,kitchen:buildKitchen,pelletier:buildPelletier,hall:buildHall,records:buildRecords,millin:buildMillIn,palacein:buildPalaceIn};

// ================= THE CRUISER AND THE DAY =================
function carOpts(){const p=ph();
 if(p===0)return[{label:TEXT.carOpt.wait1,run:()=>turn(TEXT.wait1Q,TEXT.wait1Close,TEXT.wait1,1,'green',17,20,'up')}];
 if(p===1)return[{label:TEXT.carOpt.sleep,run:()=>turn(TEXT.sleepQ,TEXT.sleepClose,TEXT.sleep,2,'main',23,10,'down',1)}];
 if(p===2)return[{label:TEXT.carOpt.wait2,run:waitNight2}];
 return[]}
// the turns of the day, with Go on / Not yet and what closes (studio-bible/play.md)
async function turn(q,close,lines,p,map,x,y,dir,heal){const r=await askNotYet(q+' '+close,TEXT.turnOpts);if(r!==0)return false;
 await fade(1);G.flags.ph=p;await play(lines);if(heal)await rest(1);goMap(map,x,y,dir);banner(TEXT.phase[p]);checkpoint();await fade(0);
 if(p===1||p===3)await trigger('night');if(G.M.arrive)await G.M.arrive();return true}
async function waitNight2(){const F=G.flags;
 if(gateClues()<3){await said(TEXT.turnClues,{n:gateClues()});return}
 if(!F.deduce)await bigHatCall();
 await turn(TEXT.wait2Q,TEXT.wait2Close,TEXT.wait2,3,'green',17,22,'up')}
// resting costs time: the soft clock (spec 028)
async function restDiner(){await fade(1);await play(TEXT.rest);await rest(.3);addClock();checkpoint();await fade(0)}

// ================= THE DEDUCTION (Gameplay loop, Deduction) =================
// Big Hat on the cruiser's radio as day 2 turns. Right needs (`dog` or `pelletier`) and (`notebook` or `spring`); the
// half answer needs `face`. A wrong answer costs time and the green's roamers start awake, never progress.
async function bigHatCall(){const F=G.flags;
 await said(TEXT.phoneRing);await play(TEXT.bigHat0);await hunch(TEXT.hunch);
 const right=()=>(has('dog')||has('pelletier'))&&(has('notebook')||has('spring'));
 let r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts);
 const lt=!(r===1&&right())&&live().find(m=>perkOn(m,'truth'));
 if(lt){await say('',fillT(BLS.HOMEW.perkUsed,{p:BLS.HOMEW.perks.truth[0],n:lt.name}));r=await ask('BIG HAT',TEXT.bigHatAsk,TEXT.bigHatOpts)}
 if(r===1&&right()){F.deduce='right';await play(TEXT.bigHatRight)}
 else if(r===2&&has('face')){F.deduce='half';await play(TEXT.bigHatHalf)}
 else if(r===0||r<0){F.deduce='wrong';addClock();await play(TEXT.bigHatWrong)}
 else{F.deduce='noproof';await play(TEXT.bigHatNoProof)}
 checkpoint()}

// ================= THE GREEN =================
async function lookOldMan(){const p=ph();await said(p===1?TEXT.figMoved:TEXT.figs.pelletier)}
async function findFace(){await play(TEXT.faceSweep);await horror(HORRORS.face);clue('face',TEXT.cFace);checkpoint()}
function fountainSpot(){const F=G.flags;
 return{name:'FOUNTAIN',look:()=>said(F.dogFree?TEXT.dogFree:TEXT.fountainDog),opts:()=>{if(F.dogFree)return[];const o=[];
  if(!has('dog'))o.push({use:'treat',label:'Lay a hand on the ice',ok:()=>findDog(TEXT.dogTreat),fail:()=>said('Cold. Only cold. You wait and wait and feel nothing.')},
   {use:'sample',label:'Take a sample',ok:()=>findDog(TEXT.dogSample),fail:()=>said('The ice won\'t chip. Your pick skates off it.')},
   {use:'identify',label:'What is this?',ok:()=>findDog(TEXT.dogIdent),fail:()=>said('You\'ve read a lot of strange books. None of them had this.')});
  if(ph()===3){o.push({item:'rocksalt',label:TEXT.dogFreeOpt,run:freeDog},{item:'firstaid',label:TEXT.dogFreeAid,run:freeDog})}
  return o}}}
async function findDog(lines){await play(lines);await horror(HORRORS.dog);clue('dog',TEXT.cDog);checkpoint()}
async function freeDog(){const F=G.flags;if(F.dogFree)return;F.dogFree=1;await play(TEXT.dogFreeDo);rebuild();checkpoint()}
async function openBox(){await lanternBox('green',['roadflare','molotov','firstaid'],TEXT.boxLine);rebuild()}
async function greenArrive(){const F=G.flags,p=ph();
 // the cameo (an arc touch, once): the torchlight evening; a lead's first sighting ever rolls 0/1
 if(p===1&&!F.cameo){F.cameo=1;const L=lead(),past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst';
  await play(tall?TEXT.cameoTall:TEXT.cameo);const k=tall?'sawTall':'sawTatters';if(!L.a[k]){L.a[k]=1;await horror(HORRORS.cameo,{who:[L]})}checkpoint()}
 if(p===3&&!F.n2){F.n2=1;await cut('n2',()=>play(TEXT.n2arrive));
  if(F.deduce==='wrong'){await said(TEXT.n2wrong);checkpoint();return}
  const L=lead();
  if(skillVal(L.a,'Search')>=75&&!G.fs.used.onguard){G.fs.used.onguard=1;const o=SR.pct(chanceOf(L,'Search'));await say('',resultLine('ON GUARD · SEARCH',o),{auto:1000});
   if(o.ok){setTrail(G.M.roamers.flatMap(r=>r.path),'beat');await said(TEXT.n2ok)}else{tried(L,'Search');await said(TEXT.n2fail)}}
  else if(teamHas('Survival',75)&&!G.fs.used.pathg){G.fs.used.pathg=1;const S=live().filter(m=>skillVal(m.a,'Survival')>=75).sort((a,b)=>chanceOf(b,'Survival')-chanceOf(a,'Survival'))[0],o=SR.pct(chanceOf(S,'Survival'));
   await say('',resultLine('PATHFINDER · SURVIVAL',o),{auto:1000});if(o.ok){setTrail([[17,21],[14,21],[11,21],[10,18],[10,15],[11,13],[23,13],[24,14],[24,16],[24,17]],'path');await said(TEXT.n2path)}else{tried(S,'Survival');await said(TEXT.n2pathFail)}}
  checkpoint()}}
// anything on the empty green at night is unseen: a Loud fight still rolls Luck, with no penalty
async function greenCheck(){if(G.fs.lastLoud){G.fs.lastLoud=0;await overstepHere(null)}}
// the Curiosity moment (night 1): under the velvet rope. Public: the torchlight crowd.
async function curiosity(){const F=G.flags,m=holdersOf('Curiosity')[0]||lead();
 const r=await askNotYet(forM(TEXT.ropeQ,m),TEXT.turnOpts);if(r!==0)return;
 F.rope=1;await playM(TEXT.ropeDo,m);clue('hall',TEXT.cHall);
 for(const c of holdersOf('Curiosity'))await motivate(c);
 checkpoint();await overstepHere('public')}
// night 2: Mr. Pelletier under the bandstand
function pellSpot(){const F=G.flags;
 if(F.pellOut)return look(TEXT.pellOutLook);if(F.pellLost)return look(TEXT.pellTaken);
 return{name:'MR. PELLETIER',look:async()=>{await said(TEXT.pellStand);await horror(HORRORS.pell)},opts:()=>{const o=[];
  if(F.deduce==='right')o.push({label:TEXT.pellOpt.quick,run:()=>freePell('quick')});
  else o.push({use:'treat',label:TEXT.pellOpt.quick,ok:()=>freePell('quick'),fail:()=>said('Your hands go numb. He doesn\'t move. You need another way, or more time.')},{item:'firstaid',label:TEXT.pellOpt.kit,run:()=>freePell('quick')});
  o.push({label:TEXT.pellOpt.slow,run:()=>freePell('slow')});return o}}}
async function freePell(how){const F=G.flags;if(F.pellOut||F.pellLost)return;
 await horror(HORRORS.pell);F.pellOut=1;
 if(how==='slow'){addClock();await play(TEXT.pellSlow)}else await play(TEXT.pellQuick);
 rebuild();checkpoint()}
async function enterPalace(){const r=await askNotYet(TEXT.enterQ,TEXT.enterOpts);if(r===0)await goTo('palacein',10,12,'up');else{G.dir='down';await stepBack()}}

// ================= MAIN STREET, THE LANE, THE HOUSES =================
async function findPellTracks(){await play(TEXT.pellTrack);clue('pelletier',TEXT.cPelletier);checkpoint()}
async function findCalendar(){await play(TEXT.calSweep);clue('pelletier',TEXT.cPelletier);checkpoint()}
// Mr. Pelletier's front door: the constable's key, the side window (Athletics) or forcing it, both seen from the lane
async function pellDoor(){const F=G.flags;
 if(F.pellIn)return goTo('pelletier',5,6,'up');
 const inside=async(t,seen)=>{F.pellIn=1;await said(t);checkpoint();await goTo('pelletier',5,6,'up');if(seen)await overstepHere('seen')};
 G.dir='down';await stepBack();
 await hotspot({name:'FRONT DOOR',look:TEXT.pellDoor,opts:[
  {label:TEXT.pellOpts.key,show:()=>!!F.pellKey,run:()=>inside(TEXT.pellIn)},
  {use:'climb',label:TEXT.pellOpts.climb,ok:()=>inside(TEXT.pellClimb,true),fail:()=>said('The sill\'s iced over. You slide right off it.')},
  {use:'force',label:TEXT.pellOpts.force,ok:()=>inside(TEXT.pellForce,true),fail:()=>said('It\'s a good door. Albert Pelletier hung it himself.')}]},'pelldoor')}
// the workshop desk: the notebook (by day, when Lucien isn't watching)
function deskSpot(){const F=G.flags;
 return{name:'WORKTABLE',look:()=>said(F.nbTaken?TEXT.deskDone:TEXT.desk),opts:()=>{
  if(F.nbTaken)return[];
  if(ph()===1||(ph()===2&&!F.crew&&!famHere()))return[{label:'Search it',run:()=>said(TEXT.deskLucien)}];
  return[{use:'sweep',label:'Search the desk',ok:()=>takeNotebook(TEXT.deskSweep),fail:()=>said('Sketches, pencil stubs, an invoice for ice tongs. Nothing.')},
   {use:'fix',label:'Open the stuck drawer',mod:()=>intelOn('palace')?0:0,ok:()=>takeNotebook(TEXT.deskFix),fail:()=>said('The drawer won\'t come. You\'d have to break it.')}]}}}
async function takeNotebook(lines){const F=G.flags;F.nbTaken=1;await play(lines);clue('notebook',TEXT.cNotebook);await pickup('notebook');checkpoint()}
async function readBlock(){await play(TEXT.carvingHigh);await horror(HORRORS.inblock);if(!has('inblock')){clue('inblock',TEXT.cInblock);checkpoint()}}
// the page in the woodstove (a fire in the case: the side's burned mark)
async function burnSide(){const h=holderOf('side');if(!h)return;const r=await askNotYet(TEXT.burnQ,TEXT.burnOpts);if(r!==0)return;
 spend(h.m,h.it);G.flags.side='burned';setMark('s2-still-life.side-burned');await play(TEXT.burnDo);checkpoint()}
// day 2 in the workshop: Lucien's crew (the human story fight, 2 skulls), stopped by Persuade's Lean on them or Empathy
async function workshopArrive(){const F=G.flags;if(ph()!==2||F.crew||famHere())return;await crewScene()}
async function crewScene(){const F=G.flags;
 await cut('crew',()=>play(TEXT.crewQ));
 const talked=async(lines,reach)=>{F.crew='talked';if(reach)F.reached=1;await play(lines);rebuild();checkpoint()};
 const O=TEXT.crewOpts;
 await hotspot({name:'THE CREW',opts:[
  {use:'lean',label:O.lean,mod:townMod,ok:()=>talked(TEXT.crewLean),fail:async()=>{await said(TEXT.crewFail);await fightCrew()}},
  {use:'calm',label:O.calm,mod:famMod,ok:()=>talked(TEXT.crewCalm,true),fail:async()=>{await said(TEXT.crewFail);await fightCrew()}},
  {use:'read',label:O.read,mod:()=>famMod()-10,ok:()=>talked(TEXT.crewRead),fail:async()=>{await said(TEXT.crewFail);await fightCrew()}},
  {label:O.fight,run:fightCrew},
  {label:O.leave,run:async()=>{await goTo('lane',14,9,'down')}}]},'crew',{scene:true});
 if(!F.crew&&G.map==='workshop')await goTo('lane',14,9,'down')}
async function fightCrew(){const F=G.flags;
 EN.cutter.acts=EN.cutter2.acts=EN.cutter3.acts={hit:runOrHit};
 const r=await battle(['cutter','cutter2','cutter3'],{story:true,intro:TEXT.crewIntro});if(r==='lose')return gameOver();
 F.crew='fought';await play(TEXT.crewDone);rebuild();checkpoint();await overstepHere('seen')}
// a frightened person runs at half HP
async function runOrHit(e){if(e.flees&&e.hp<=e.mhp/2){e.gone=true;await bsay(fillT(BLS.BATTLEW.lines.eFlees,{e:e.name}),1000);return}
 const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)}
// the Family moment (day 2): Lucien and Mireille at the kitchen table, once the workshop's quiet without a fight
const famHere=()=>ph()===2&&G.flags.crew==='talked'&&!G.flags.family;
async function familyMoment(){const F=G.flags,m=holdersOf('Family')[0]||lead();
 F.family=1;F.reached=1;await playM(TEXT.famDo,m);for(const c of holdersOf('Family'))await motivate(c);
 await takeSide();rebuild();checkpoint()}
async function takeSide(){const F=G.flags;if(F.side)return;F.side='taken';await pickup('side');checkpoint()}

// ---- the people ----
async function talkLucien(){const F=G.flags,p=ph(),L=TEXT.lucien;if(!F.crew)await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(p===0)return play(L.day1);if(p===1)return play(L.night1);
 if(F.crew==='fought')return said(L.fought);if(F.crew)return play(L.after);return play(L.day2)}
async function talkMireille(){const F=G.flags,M_=TEXT.mireille;if(!F.side)await trigger('liar');  // a Paranoia trigger (and Read the room) until it's out
 if(!F.mir1){F.mir1=1;await play(M_.first)}else if(F.side)return play(M_.gave);else await play(has('notebook')?M_.told:M_.again);
 if(F.side)return;
 const O=TEXT.mirOpts;
 await hotspot({name:'MIREILLE',opts:()=>{const o=[];
  if(!F.mirTold)o.push({use:'read',label:O.notebook,mod:famMod,ok:mirNotebook,fail:()=>said(TEXT.mirNo)},{use:'talk',label:O.notebook,mod:famMod,ok:mirNotebook,fail:()=>said(TEXT.mirNo)});
  else if(has('inblock'))o.push({label:O.give,run:async()=>{await play(TEXT.mirInblock);await takeSide()}});
  else o.push({use:'read',label:O.page,mod:()=>famMod()-10,ok:async()=>{await play(TEXT.mirPage);await takeSide()},fail:()=>said(TEXT.mirNo)},{use:'talk',label:O.page,mod:()=>famMod()-10,ok:async()=>{await play(TEXT.mirPage);await takeSide()},fail:()=>said(TEXT.mirNo)});
  return o}},'mir')}
async function mirNotebook(){G.flags.mirTold=1;await play(TEXT.mirNotebook);clue('notebook',TEXT.cNotebook);checkpoint()}
async function talkOrganizer(){const p=ph(),O=TEXT.organizer;
 if(p===3)return play(TEXT.organizer2);await play(p===0?O.day1:p===1?O.night1:O.day2);
 if(has('face')||p===3)return;
 await hotspot({name:'MME OUELLETTE',opts:[{use:'read',label:TEXT.orgOpt,mod:townMod,ok:async()=>{await play(TEXT.orgFace);clue('face',TEXT.cFace);checkpoint()},fail:()=>play(TEXT.orgNo)},
  {use:'talk',label:TEXT.orgOpt,mod:townMod,ok:async()=>{await play(TEXT.orgFace);clue('face',TEXT.cFace);checkpoint()},fail:()=>play(TEXT.orgNo)}]},'org')}
async function talkPriest(){const F=G.flags,p=ph(),P=TEXT.priest;
 if(F.key)return play(P.keyed);await play(p===0?P.day1:p===1?P.night1:P.day2);if(p!==2)return;
 const give=async()=>{F.key=1;await play(TEXT.keyGive);checkpoint()};
 await hotspot({name:'FR. GAGNON',opts:chief()?[{use:'paper',label:TEXT.keyOpt,ok:give,fail:()=>play(TEXT.keyNo)}]:[{label:TEXT.keyOpt,run:give}]},'priest')}
async function talkRose(){const p=ph();await play(p===0?TEXT.rose.day1:p===1?TEXT.rose.night1:TEXT.rose.day2)}
async function talkConstable(){const F=G.flags,p=ph(),C=TEXT.constable;
 if(isNight())return play(C.night);if(chief())return play(C.chief);await play(p===0?C.day1:C.day2);
 if(F.pellKey||F.pellIn)return;
 const give=async()=>{F.pellKey=1;await play(TEXT.conKey);checkpoint()};
 await hotspot({name:'CONSTABLE ROY',opts:[{use:'talk',label:TEXT.keyAsk,mod:townMod,ok:give,fail:()=>play(TEXT.conNo)},{use:'paper',label:TEXT.keyAsk,ok:give,fail:()=>play(TEXT.conNo)}]},'con')}
async function talkArmand(){const F=G.flags,A=TEXT.armand;
 if(!F.arm1){F.arm1=1;await play(A.first)}else await play(A.again);
 if(F.armShroom)return;const get=async()=>{F.armShroom=1;await play(TEXT.armShroom);await pickup('shrooms');checkpoint()};
 await hotspot({name:'ARMAND',opts:[{use:'talk',label:TEXT.armOpt,mod:townMod,ok:get,fail:()=>play(TEXT.armNo)},{item:'cash',label:TEXT.armOptCash,run:get}]},'arm')}
const TALK={lucien:talkLucien,mireille:talkMireille,organizer:talkOrganizer,priest:talkPriest,rose:talkRose,constable:talkConstable,armand:talkArmand};

// ---- the records room's 1951 cabinet: Fr. Gagnon's key, forcing it (seen), or the key kept from an earlier case ----
function cabinetSpot(){const F=G.flags,O=TEXT.cabOpts,O2=TEXT.cabOpts2;
 return{name:'1951 CABINET',look:()=>said(has('records')?TEXT.cabDone:F.cabOpen?TEXT.cabOpen:TEXT.cabinet),opts:()=>{
  if(has('records'))return[];
  if(!F.cabOpen){const o=[];
   const by=keptKey();if(by)o.push({label:O.mark,run:async()=>{F.cabOpen='mark';await said(TEXT.cabMark,{c:markCaseName(by)});clue('records',TEXT.cRecords,by);await play(TEXT.cabRead);checkpoint()}});
   if(F.key)o.push({label:O.key,run:async()=>{F.cabOpen='key';await said(TEXT.cabOpen);checkpoint()}});
   o.push({use:'force',label:O.force,ok:async()=>{F.cabOpen='forced';await said(TEXT.cabForce);checkpoint();await overstepHere('seen')},fail:()=>said('The lock holds. Oak doesn\'t give.')});
   if(!F.key)o.push({label:O.ask,run:()=>said('Fr. Gagnon keeps the key. He\'s in the hall.')});
   return o}
  return[{use:'records',label:O2.records,ok:readRecords,fail:()=>said('Latin, French, a hand that slants. You can\'t make it out.')},
   {use:'paper',label:O2.paper,ok:readRecords,fail:()=>said('Receipts. Bingo money. Nothing that matters.')},
   {label:O2.long,run:async()=>{addClock();await play(TEXT.cabLong);clue('records',TEXT.cRecords);checkpoint()}}]}}}
async function readRecords(){await play(TEXT.cabRead);clue('records',TEXT.cRecords);checkpoint()}

// ---- the mill floor: the spring, the old guests (the unnatural story fight, 2 skulls) and the sluice ----
function vatSpot(){const F=G.flags,O=TEXT.vatOpts;
 return{name:'PULP VAT',look:()=>said(F.guests?TEXT.vatDone:TEXT.vat),opts:()=>F.guests?[]:[
  {use:'sample',label:O.sample,ok:()=>spring(TEXT.vatSample),fail:()=>said('The grey won\'t break. Your tools ring off it.')},
  {use:'fix',label:O.fix,ok:()=>spring(TEXT.vatFix),fail:()=>said('Pipes, valves, rust. You can\'t tell where it goes.')},
  {use:'track',label:O.track,ok:()=>spring(TEXT.vatTrack),fail:()=>said('Wet concrete everywhere. You lose the line of it.')}]}}
async function spring(lines){const F=G.flags;await play(lines);clue('spring',TEXT.cSpring);checkpoint();
 const r=await battle(['oldman','oldwoman'],{story:true,intro:TEXT.guestsIntro});if(r==='lose')return gameOver();
 F.guests=1;await play(TEXT.guestsDone);rebuild();checkpoint()}
function sluiceSpot(){const F=G.flags,O=TEXT.sluiceOpts;
 return{name:'SLUICE',look:()=>said(F.shut?TEXT.sluiceDone:TEXT.sluice),opts:()=>(!F.guests||F.shut)?[]:[
  {use:'fix',label:O.fix,ok:shutSluice,fail:()=>said(TEXT.sluiceFail)},{use:'force',label:O.force,ok:shutSluice,fail:()=>said(TEXT.sluiceFail)}]}}
async function shutSluice(){G.flags.shut=1;await said(TEXT.sluiceDo);checkpoint()}

// ================= THE PALACE HALL AND THE BOSS =================
async function hallArrive(){const F=G.flags;if(F.hall)return;F.hall=1;F.lateAt=late()?1:0;
 await cut('hall',async()=>{await play(TEXT.hall1);if(!sideTaken()&&late())await play(TEXT.hallLate)});
 await horror(HORRORS.hall);checkpoint()}
// The boss waits for you (Gameplay loop; play.md): Go in / Not yet, cursor on Not yet
async function bossAsk(){const F=G.flags;if(F.boss)return;
 const r=await askNotYet(TEXT.bossQ,TEXT.bossOpts);
 if(r===0)return bossFight();
 if(G.y===6)StudioMove.place(G,G.x,7,'down')}
// The Guest (Bosses; Combat numbers; tuned Dec 2, 2026 with tools/boss-sim.js). 62 HP; −8 if Lucien was reached, −8 if the
// spring's sluice is shut, −6 if Mr. Pelletier is out of the ice; Phase Four's ending moves it a step (6) either way.
// The cut never passes 40% (Combat numbers). 55% to hit; a cold hand (5), hold still (2: one agent loses their next turn
// unless they pass POW × 5), the applause (1: all, SAN 0/1). Phase 2 at half: +5% to hit, shards at everyone, and it
// heals 10 unless Lucien was reached or the sluice is shut. From round 7, Mr. Pelletier still out on the green is lost.
// The program (night 1), the block (High), or the right deduction make Identify free.
const BOSS_HP={base:62,reached:8,shut:8,pell:6,step:6,heal:10,callAt:7};
async function bossFight(o={}){
 const F=G.flags;F.bossSeen=1;
 await cut('boss',async()=>{await play(TEXT.boss1);if(F.reached)await play(TEXT.bossLucien);if(F.lateAt&&!sideTaken())await play(TEXT.bossLate);if(F.shut)await said(TEXT.bossSpring);if(!F.pellOut&&!F.pellLost)await said(TEXT.bossPell)});
 checkpoint();
 const E=EN.guest,reached=!!F.reached,shut=!!F.shut,pell=!!F.pellOut;
 E.moves=[['hit',5],['hold',2],['applause',1]];
 E.acts={hit:async e=>{await callsTick();const t=pickTarget(e);if(t)await foeHits(e,t,e.dmg)},
  hold:async e=>{await callsTick();await holdStill(e)},
  applause:async e=>{await callsTick();await bsay(TEXT.applause,1200);await horror({spec:['0','1'],label:TEXT.applause.replace(/\.$/,''),kind:'unnatural'})},
  shards:async e=>{await callsTick();await bsay(e.allText,1100);for(const m of targetsOf(e,true))await foeHits(e,m,e.allDmg)}};
 E.phase2={at:.5,hit:5,moves:{shards:2,hit:1},line:TEXT.bossPhase,on:async e=>{if(reached||shut){await bsay(TEXT.bossNoHeal,1300);return}const h=Math.min(BOSS_HP.heal,e.mhp-e.hp);e.hp+=h;await bsay(fill(TEXT.bossHeal,{n:h}),1300)}};
 const step=phaseStep(),cap=Math.floor(BOSS_HP.base*.4);
 const cuts=Math.min(cap,(reached?BOSS_HP.reached:0)+(shut?BOSS_HP.shut:0)+(pell?BOSS_HP.pell:0)-step*BOSS_HP.step),hp=BOSS_HP.base-cuts;
 const r=await battle(['guest'],{boss:true,hp,intro:TEXT.bossIntro,onStart:async()=>{
  if(cuts>0)await say('',TEXT.bossThin,{auto:1500});else if(step>0)await say('',TEXT.bossStrong,{auto:1500});
  if(has('hall')||has('inblock')||F.deduce==='right'){G.fs.ident=G.fs.ident||[];if(!G.fs.ident.includes('en:guest'))G.fs.ident.push('en:guest');await say('',TEXT.bossIdent,{auto:1600})}}});
 if(r==='lose')return gameOver();
 if(o.noEnd)return;  // the simulator stops at the fight's end
 F.boss=1;await ending();
}
// hold still: one agent, POW × 5 shakes it off, or they lose their next turn
async function holdStill(e){const ts=party.filter(m=>!m.ko&&!m.dead&&!m.gone&&!m.out),t=pick(ts);if(!t)return;await bsay(TEXT.bossHold,1000);
 const o=SR.pct(t.a.stats.POW*5);if(o.ok){await bsay(fillT(TEXT.holdOk,{t:t.name,'t@':t}),1000);return}
 t.skip=1;await bsay(fillT(TEXT.holdFail,{t:t.name,'t@':t}),1300)}
// from round 7, Mr. Pelletier still lying on the green is called in, and lost (once a fight)
async function callsTick(){const F=G.flags;if(F.pellOut||F.pellLost||Bt.used.calls||Bt.round<BOSS_HP.callAt)return;
 Bt.used.calls=1;F.pellLost=1;await bsay(TEXT.calls,1600);await horror(HORRORS.calls)}
window.slBoss=()=>bossFight({noEnd:true});  // the boss simulator's entry (tools/boss-sim.js)

// ================= OVERSTEPPING (Skills and menus, Overstepping and cover stories) =================
// An open case: the agents came as state police, and Constable Roy is the Local chief. A climb plays its line, then the
// step's scene: the constable follows the cruiser and Fr. Gagnon wants paper (Local chief), Big Hat's call (Agency call),
// and the clean-up crew at the next area change. Mireille covers for the first climb once (the caller intel, spec 013).
async function overstepHere(seen){if(!(await overstep(seen)))return;
 if(intelOn('caller')&&!G.flags.forgiven){G.flags.forgiven=1;const s=loadSeason();if((s.overstep|0)>0){s.overstep--;store.set(seasonKey(),s)}await play(TEXT.forgive);checkpoint();return}
 await stepScene()}
async function stepScene(){
 const F=G.flags,s=stepName();
 if(s==='Local chief'&&!F.chief){F.chief=1;await play(TEXT.chief)}
 if(s==='Agency call'&&!F.call){F.call=1;await play(TEXT.call)}
 if(s==='Federal agents')F.fedsDue=1;
 checkpoint()}
async function onArea(){await feds(TEXT,play)}

// ================= ENDING =================
// worst: the masque had begun (the soft clock at 3 or more when the team came into the hall) and Mireille still had her
// page. clean: the Guest broken, Mr. Pelletier out alive, the page and the notebook out of the house, the clock under 3,
// no agent lost this case, overstepping below Agency call. costly: any other way. (The case file says what each means.)
const lostHere=()=>(store.get(B.key('memorial'),[])||[]).filter(x=>x&&x.case===G.case&&!x.done);
const pellSaved=()=>G.flags.pellOut&&!G.flags.pellLost?1:0;
function endingLabel(){const F=G.flags;
 if(F.lateAt&&!sideTaken())return'worst';
 return(pellSaved()&&sideTaken()&&F.nbTaken&&!F.lateAt&&clock()<3&&!lostHere().length&&!stepAt('Agency call'))?'clean':'costly'}
function endingFacts(label){const F=G.flags;
 return{label,clues:G.clues.map(c=>c.id),saved:pellSaved(),overstep:stepName(),
  san:party.map(m=>({id:m.a.id,name:m.name,from:m.san0,to:m.san})),
  items:party.flatMap(m=>gearOf(m).it.filter(it=>it.pin).map(it=>it.k)).concat((G.fs.pack||[]).filter(it=>it.pin).map(it=>it.k)),
  choices:{deduce:F.deduce||null,crew:F.crew||null,reached:!!F.reached,family:!!F.family,shut:!!F.shut,pell:F.pellOut?'out':F.pellLost?'lost':null,
   side:F.side||null,notebook:!!F.nbTaken,dog:!!F.dogFree,rope:!!F.rope,clock:clock(),late:!!F.lateAt},
  tried:party.map(m=>({id:m.a.id,skills:m.tried||[]})),
  lost:lostHere().map(x=>({name:x.name,how:x.how}))}}
async function ending(){
 const F=G.flags,label=endingLabel();
 await play(TEXT.end1);if(F.pellLost)await trigger('death');
 await fade(1);G.mode='scene';await fade(0);
 await said(TEXT.dawn);
 await said(pellSaved()?TEXT.dawnPell:TEXT.dawnPellLost);
 if(F.dogFree)await said(TEXT.dawnDog);
 await said(F.reached?TEXT.dawnLucien:TEXT.dawnLucienNot);
 await said(label==='worst'?TEXT.dawnWorst:sideTaken()?TEXT.dawnMireille:TEXT.dawnMireilleKept);
 // the People mark (spec 025): Mireille got out of town with the page out of her hands, or she didn't
 setMark(sideTaken()&&label!=='worst'?'s2-still-life.saved':'s2-still-life.lost');
 G.rescued=pellSaved();
 await debrief(label,endingFacts(label));  // Big Hat's debrief and the case gains (debrief.js)
}

// ================= THE DEBRIEF (spec 007) =================
// It plays in the ski hill's ticket hut, the briefing's place. The clues the card counts, the old man in the ice, Big
// Hat's lines by ending and about the choices, the cover stories (2 with a skill, the weak Luck one, Clean books'), and
// the lines after the notebook and the page are bagged. Sorting the page sets its Evidence mark (debrief.js sorted).
const DB=TEXT.db;
const DEBRIEF_DATA={
 clues:['face','dog','notebook','records','spring','pelletier','inblock','hall'],victims:1,
 lines:{clean:DB.clean,costly:DB.costly,worst:DB.worst},
 react:F=>{const c=F.choices||{},out=[];if(c.family)out.push(DB.family);if(c.dog)out.push(DB.dog);if(c.side==='burned')out.push(DB.burned);
  if(c.deduce==='wrong')out.push(DB.wrong);if(c.crew==='fought')out.push(DB.fought);if(c.late&&F.label!=='worst')out.push(DB.late);
  return F.label==='worst'?out.slice(0,1):out.slice(0,2)},
 zip:[['BIG HAT','Cutter you zip-tied says he\'s suin\'. In French. I had it translated. It\'s rude.']],
 end:[TEXT.maple],
 stories:[{name:DB.main,skill:'Bureaucracy',verb:'paper it',pass:DB.mainPass,get mod(){return G.flags.shut?10:0}},
  {name:DB.stunt,skill:'Persuade',verb:'sell it',pass:DB.stuntPass,get mod(){const f=G.db&&G.db.facts;return f&&f.saved?20:0}}],
 weak:{name:DB.weak,pass:DB.weakPass},
 safe:{name:DB.safe,pass:DB.safePass},
 bagged:{notebook:[TEXT.filed],side:[TEXT.filedSide]},
 // the page's Evidence mark, by how it was sorted (hidden or bagged; burned is set at the woodstove)
 sorted:({bagged,hidden})=>{if(hidden.includes('side'))setMark('s2-still-life.side-hidden');else if(bagged.includes('side'))setMark('s2-still-life.side-bagged')}
};

// ================= OPENING (Big Hat's briefing in the ski hill's ticket hut) =================
async function caseOpening(){
 await cut('open',async()=>{await said(TEXT.open1);await said(TEXT.open2)});
 await bigHatScene(async()=>{
  await cut('brief',()=>play(TEXT.brief));
  // one line naming an earlier closed case whose mark this case reads (spec 025, step 5)
  const kb=keptKey(),pb=markFrom('s2-phase-four.end-clean')||markFrom('s2-phase-four.end-worst');
  if(kb)await play([TEXT.briefMark.kept],{c:markCaseName(kb)});
  else if(pb)await play([phaseStep()<0?TEXT.briefMark.phaseClean:TEXT.briefMark.phaseWorst],{c:markCaseName(pb)});
  await twoQuestions(TEXT.intel);
  await cut('brief2',()=>play(TEXT.brief2));
  await requisition();
 },{place:window.SLA.hut});
 G.flags.ph=0;G.mode='world';goMap('main',23,10,'down');checkpoint();await fade(0);
 await cut('arrive',()=>said(TEXT.arrive));
}
// the Case file's Next line
const caseNext=()=>{const N=TEXT.next,F=G.flags,p=ph(),n=gateClues();
 if(F.boss)return N.home;
 if(p===0)return N.day1.replace('{n}',n);if(p===1)return N.night1;
 if(p===2)return n<3?N.day2.replace('{n}',n):N.day2b;
 return N.night2};
// the palace briefing edge: +10% Craft all case (field.js asks the case through registerCase rollMod)
const rollMod=(m,skill)=>skill==='Craft'&&intelOn('palace')?10:0;

// ================= ON THE CASE BOARD =================
// portraits: the townsfolk's faces (still-life-art.js) and the boss's (still-life-battle-art.js). sprite/spriteSize:
// battle sprites (the clean-up agent is Still Harvest's SHB).
// Marks (spec 025): sets its ending, the page's fate (hidden, bagged or burned) and a People mark (saved or lost); reads
// the key kept in Ghost Light (a door) and how Phase Four ended (the boss). It plays start to finish with none of them.
registerCase({id:'still-life',card:caseCard,opening:caseOpening,intel:TEXT.intel,maps:MAPS,tiles:TEXT.tiles,get place(){return window.SLA&&window.SLA.hut},
 marks:{sets:[{id:'s2-still-life.end-clean',ending:'clean'},{id:'s2-still-life.end-costly',ending:'costly'},{id:'s2-still-life.end-worst',ending:'worst'},
  's2-still-life.side-hidden','s2-still-life.side-bagged','s2-still-life.side-burned','s2-still-life.saved','s2-still-life.lost'],
  reads:['s2-ghost-light.kept','s2-phase-four.end-clean','s2-phase-four.end-worst']},
 portraits:name=>window.SLA.portraits[name]||(name==='THE GUEST'&&window.SLB?window.SLB.portrait:null),
 enemies:EN,sprite:(k,f,w)=>k==='fed'&&window.SHB?SHB.sprite('fed',f,w):window.SLB?SLB.sprite(k,f,w):null,spriteSize:k=>k==='fed'&&window.SHB?SHB.size('fed'):window.SLB?SLB.size(k):[24,24],
 backdrop:(p,o)=>window.SLB?SLB.backdrop(p,o):null,
 items:CASE_ITEMS,next:caseNext,quiet:false,loot:LOOT,onArea,rollMod,
 debrief:DEBRIEF_DATA,label:endingLabel,facts:endingFacts});
})();
