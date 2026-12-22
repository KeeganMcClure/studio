// Black Lantern · home.js
// The home phase (spec 008, part A; approved home phase mockup). After the debrief's funeral or goodbye and before the
// case board: Sabbatical cards for agents away, anyone coming back, Bonds that broke, personal arc beats that are due,
// then each agent in seat order picks ONE home scene. Scenes play in the Lantern Bust box over a home backdrop with the
// Bond's face; a result card shows the roll and what changed. Every finished step saves (G.db.home in the checkpoint;
// the scenes played this season are in bl.season.played, see poolPick).
// Loaded after debrief.js as a plain script, sharing the engine, field.js (horror, breakingPoint, offerRecruit, bondNow,
// bondFold) and the party menu's drawing helpers. Screen words: strings.js (HOMEW). Scene and arc lines: the text block below.

// ================= TEXT =================
// A list plays box by box: a string is narration, ['A', line] the agent, ['B', line] the Bond, ['WHO', line] anyone else.
// {A} the agent's name, {B} the Bond's name, {T} a Therapist's name, {M} a motivation, {D} a disorder, {SKILL} a skill,
// {B2} the agent's other Bond. Arc beats also use {X}: someone the beat needs who isn't one of the agent's Bonds.
// Pronouns are tokens for the person in a key, never a fixed he or she: {B.they} {B.them} {B.their} {B.themself}, capitalized
// at a sentence start ({B.They}), and {B:sing|plural} for a verb ({B:doesn't|don't}). See BLS.pron in strings.js.
const HT={
 // Every pool below (a list of scenes) picks without repeats for the season (poolPick, spec 008 part C).
 // Fulfill Responsibilities: scenes by Bond type and mood (before the roll; at least 3 each), the Bond's one last scene
 // at Broken, then the outcome box by mood
 fr:{
  partner:{
   close:[
    ['The kitchen smells like garlic and somebody trying.',['B','You\'re home. You smell like a campfire and a hospital.'],['A','Long week.'],['B','Don\'t want to know. Sit. I made the thing.'],'The thing is lasagna. It\'s still frozen in the middle. Nobody mentions it.'],
    ['{B} is asleep on the couch. The TV is asking if anyone\'s still watching.',['B','Mm. You\'re back. Did you eat?'],['A','Gas station burrito.'],['B','That\'s not eating. That\'s a dare.'],'{B} makes you a grilled cheese at midnight, half asleep, and burns one side.','You eat the burnt side. That\'s the deal.'],
    ['A list on the fridge: GUTTERS. DISPOSAL. CALL YOUR MOTHER.',['B','Pick one. I did the other two while you were gone.'],['A','Which two?'],['B','Wouldn\'t you like to know.'],'You clean the gutters. Something up there made a nest out of your old work shirt.','You leave it. It worked hard for that.'],
    ['{B} is in the bathtub with the door open, reading a library book that\'s eleven weeks overdue.',['B','Don\'t look at me. I\'m hiding from the fines.'],['A','How much?'],['B','Four dollars and my good name.'],'You sit on the bathmat and read {B} the dirty parts out loud. There aren\'t any. You make some up.'],
    ['The kitchen radio only gets one station. On Sundays it\'s polka.',['B','Dance with me. That\'s an order.'],['A','I don\'t know how to polka.'],['B','Nobody does. That\'s the secret. You bounce until somebody gets hurt.'],'You bounce. {B} steps on your foot twice.','On purpose, the second time.'],
    ['{B} cut {B.their} own hair while you were gone. It\'s a choice.',['B','Say one word about the back.'],['A','I wasn\'t going to.'],['B','You were. You had the face.'],'You fix the back with the kitchen scissors. It\'s worse now. You both agree it\'s worse.','{B} wears it to the grocery store anyway, holding your hand the whole time, like you\'re both in on it.'],
    ['3 a.m. The neighbor\'s car alarm is working through its whole songbook.',['B','Go out there and reason with it.'],['A','It\'s a car.'],['B','You reason with my mother. Same thing.'],'{B} names every sound it makes. The siren is Linda. The one that goes whoop is Duane.','You fall asleep holding hands, somewhere around Duane.']],
   strained:[
    ['{B} is on the couch with the TV on mute.',['B','Your phone was off for six days.'],['A','Work.'],['B','Work. Right. Pest control.'],'You eat on opposite ends of the couch. A cooking show nobody\'s watching wins.'],
    ['{B} is doing the dishes. Loudly.',['B','The car smells like wet dog and a fire. We don\'t have a dog.'],['A','Work thing.'],['B','Your work things have a smell now. That\'s new.'],'You dry. {B} washes. Nobody says anything until the forks.'],
    [['B','Your mother called here. Twice. I said you were on a fishing trip.'],['A','I don\'t fish.'],['B','I know. She knows. Everybody knows but the fish.'],'Dinner is takeout, eaten out of the containers.','Nobody gets plates down. Plates would mean staying.']],
   fraying:[
    ['There\'s a suitcase by the door. It isn\'t yours.',['B','I\'m not leaving. I just like knowing it\'s packed.'],['A','That\'s insane.'],['B','You came home with somebody else\'s blood in your hair. Twice, babe.'],'You sleep on the couch. The suitcase watches you all night.'],
    ['You come in the back way. {B} is at the kitchen table in the dark.',['B','I heard the truck an hour ago. You sat out there an hour.'],['A','I was finishing a call.'],['B','Your phone was on the counter. It\'s still on the counter.'],'{B} goes to bed. You sit in the dark kitchen until the fridge stops humming. Then a while after.'],
    ['{B} has started sleeping with the hall light on.',['B','You talk in your sleep now. Did you know that?'],['A','What do I say?'],['B','Numbers. And "don\'t open it." Over and over. Real polite.'],'You don\'t sleep. You lie there being polite to nobody.']],
   broken:['The house is quieter than a house should be.','The good knives are gone. The dog is gone. The suitcase is gone.','On the fridge, under the pizza magnet: "Don\'t call. I mean it this time."','You don\'t call. You\'ll think about that magnet a lot, later.']},
  kid:{
   close:[
    ['{B} has been at the front window since lunch.',['B','Did you catch any bad guys?'],['A','A couple.'],['B','Were they REAL bad or regular bad?'],['A','Regular. Mostly.'],'You get dragged out back to meet a worm named Kevin. Kevin is the most important thing that happened all week.'],
    ['{B} has built a fort out of every couch cushion in the house.',['B','Password.'],['A','Uh. Pizza?'],['B','That was last week\'s. But okay.'],'Inside: a flashlight, three crackers, and a crayon monster taped to the wall.',['B','That\'s so the real ones think it\'s taken.']],
    ['{B} lost a tooth while you were gone and saved it in a sandwich bag to show you.',['B','The tooth fairy gave me a dollar. A WHOLE dollar.'],['A','Inflation.'],['B','What\'s inflation?'],'You explain it with a pile of cereal. By the end, {B} has eaten the economy.'],
    ['{B} learned to whistle while you were gone. {B} would like you to know that. Constantly.',['B','Listen. LISTEN.'],['A','I\'m listening, bud.'],'It\'s one note. It\'s the same note for forty minutes.','At dinner {B} whistles at the peas. You laugh milk out your nose. Nobody has ever been prouder.'],
    ['The goldfish died Tuesday. {B} waited for you to do the funeral.',['B','You have to say words. Like on TV.'],['A','Uh. Bubbles was a good fish.'],['B','It was DOCTOR Bubbles.'],'You flush Doctor Bubbles with full honors. {B} salutes the toilet.','The words come easy. You\'ve had practice lately.'],
    ['The training wheels are off. {B} wants you to see. Right now. In socks.',['B','Don\'t let go. Okay, let go. No, hold on. LET GO.'],['A','I let go a block ago.'],'{B} looks back, sees you way behind, and rides straight into the Hendersons\' hedge.','{B} comes out with leaves in {B.their} hair, yelling "AGAIN."'],
    ['{B} made you a trophy. A toilet paper tube, most of a roll of tinfoil, and a lot of glue.',['B','Read the bottom.'],'It says BEST GROWED-UP IN THE WHOLE STREET.',['A','Just the street?'],['B','I don\'t know everybody.'],'It goes on the dash of the truck. It\'s still there, later, when nothing else is.']],
   strained:[
    ['{B} doesn\'t look up from the tablet.',['A','Hey, bud. I\'m back.'],['B','Okay.'],'You missed the recital. There\'s a video. {B} says you don\'t have to watch it.','You watch it four times in the truck.'],
    ['{B} is at the kitchen table doing homework you don\'t understand.',['A','Need help?'],['B','You weren\'t here for the part where they explained it.'],'Fair. You sit there anyway, pretending to read the fractions.','At bedtime {B} says "night" to the doorframe near you. Close enough.'],
    ['The science fair was Thursday. {B}\'s volcano got an honorable mention.',['B','Everybody gets honorable mention.'],['A','Show me how it goes off.'],'A shrug. Then a long time in the yard, getting the baking soda just right.','It foams all over the grass. {B} almost smiles at you. Almost counts.']],
   fraying:[
    ['{B}\'s door has a new sign. KEEP OUT. The OUT is underlined twice.',['A','Brought you a snow globe. It\'s got a little lighthouse in it.'],'A long quiet.',['B','Why do you always smell like that when you come back?'],'You don\'t have an answer. You leave the snow globe on the carpet.'],
    ['{B} has started checking the locks. Every door. Twice.',['A','Who taught you that?'],['B','You did. You do it every time you come home.'],'You didn\'t know you did that.','You stand in the hall with your hand on the deadbolt for a long time.'],
    ['{B}\'s teacher sent a drawing home. Your house, with a black car out front.',['B','That\'s the man who sits outside when you\'re gone.'],['A','What man?'],['B','He waves. I don\'t wave back. You said don\'t.'],'You never said that. You check the street. Nobody.','You check it again at three.']],
   broken:['The family lawyer has a fern and a bowl of mints nobody eats.','"Supervised visits," she says. "Considering the... gaps."','The drawing {B} made of you is still in your wallet. You\'re tall in it. You\'re smiling.','You have a gun for a hand.']},
  parent:{
   close:[
    ['{B}\'s house still has the plastic on the good couch.',['B','You\'re thin. Are they feeding you at that job?'],['A','There\'s a donut shop.'],['B','A donut is not a meal. Sit. I\'ll heat up the roast.'],'There\'s always a roast. You\'ve never once seen it start out raw.'],
    ['{B} has the photo albums out on the kitchen table. Again.',['B','Look at that haircut. I let you leave the house like that.'],['A','You cut it.'],['B','I did not. Your aunt did. With the good scissors.'],'You flip past a hundred pictures of a kid who didn\'t know anything yet. Lucky kid.'],
    [['B','The old truck in the garage needs driving or the battery dies.'],['B','Take it to the hardware store. Get me the thing.'],['A','What thing?'],['B','You\'ll know it when you see it.'],'You don\'t. You buy three things.','{B} needed the second one. You\'re still a good kid.'],
    ['{B} is on the porch shelling peas into a bowl. Same bowl since you were six.',['B','Sit. Make yourself useful. You remember how?'],['A','Pop the end. Thumb down the seam.'],['B','Look at that. Something stuck.'],'You shell peas until the light goes. {B} tells you who died at church. It\'s a long list.','It\'s a comfort, somehow.'],
    ['{B} got a new phone. It\'s been yelling the weather at {B.them} since Easter.',['B','Make it stop talking. I didn\'t ask it anything.'],['A','You said "hey" to the cat.'],['B','I\'m allowed to say hey to my own cat.'],'You turn the voice off and write down how on an index card, in case it comes back.','The card goes in the drawer with forty other index cards. Every one is your handwriting.'],
    ['{B} is making biscuits and won\'t write the recipe down. Never has.',['B','You watch. That\'s how you learn. That\'s how I learned.'],['A','How much flour?'],['B','Till it looks right.'],'They come out of the oven flat and perfect.','{B} hands you the first one off the pan. Too hot to hold. You hold it.'],
    [['B','Drive me out to see your grandfather. Bring the clippers.'],['B','He hated tall grass. He hated everything a little. That\'s how you knew he liked you.'],['A','He liked me?'],['B','He hated you a normal amount.'],'You trim around the stone on your knees. {B} reads Grandpa the obituaries out loud, the good ones.','On the way out, {B} pats the stone twice, the way {B.they} used to pat your head.']],
   strained:[
    [['B','Your cousin Danny got promoted. Regional.'],['A','Good for Danny.'],['B','I\'m just saying. Danny calls his mother.'],'You fix the garbage disposal. It\'s the only thing in this house you\'re allowed to fix.'],
    [['B','Mrs. Patel\'s boy came by. He fixed the gutters. He\'s a dentist now.'],['A','Good for him.'],['B','I\'m only saying. A dentist comes when he says he\'ll come.'],'You eat the pie. It\'s still the best pie.','You hate that it\'s still the best pie.'],
    ['{B} has the news on loud. A trailer fire, two counties over.',['B','Lot of fires lately. Lot of gas leaks.'],['A','Old pipes.'],['B','Mm-hm. Old pipes.'],'{B} sends you home with leftovers and doesn\'t ask for the container back.','In this family, that\'s a warning.']],
   fraying:[
    [['B','Saw a fire on the news. Out in the sticks somewhere. Was that you?'],['A','No.'],['B','You said "no" just like you did at fifteen. With my keys in your pocket.'],'Dinner is the sound of forks. The hall clock ticks like it\'s counting something.'],
    ['{B} doesn\'t get up when you come in.',['B','I had the dream again. The one where you call, and it isn\'t you.'],['A','It\'s me.'],['B','That\'s what it says too.'],'You eat standing up at the counter. {B} watches you the whole time, like a test you could still fail.'],
    ['{B} has moved your old room into the garage. Boxes. Trophies. The bed.',['B','I needed the space.'],['A','For what?'],['B','For not walking past it.'],'You drive home with one box. It\'s all participation ribbons. You keep every one.']],
   broken:['Your birthday card comes back. RETURN TO SENDER, in {B}\'s handwriting.','Inside, under your note, one line: "I raised a liar. I\'m done raising."','You keep the card. You throw out the envelope. Then you dig the envelope back out.']},
  sibling:{
   close:[
    [['B','Look who crawled out. You look like hell, dipshit.'],['A','Missed you too.'],['B','Beer\'s in the fridge. Don\'t drink the green ones, those are my roommate\'s.'],'You drink the green ones. The roommate can file a complaint.'],
    [['B','You\'re late. I ate your half of the wings.'],['A','You owe me wings.'],['B','I owe you nothing. I owe you a punch. Sit.'],'You watch the game at {B}\'s place. Neither of you likes either team.','You yell anyway. It\'s genetic.'],
    ['{B} needs help moving a couch. "Needs help" means watching {B} not lift it.',['B','Pivot. PIVOT.'],['A','I am pivoting.'],'The couch is stuck in the stairwell for two hours. You both lie on the landing and laugh until something rips.','It\'s the couch. Mostly the couch.'],
    ['{B} has been living in your apartment while you were gone. Nobody discussed this.',['B','Your plants were dying. I\'m a hero.'],['A','I have one plant. It\'s plastic.'],['B','And look how good it looks.'],'Your fridge is full of hot sauce. Eleven bottles. None of them are open.','You don\'t ask.'],
    ['{B} found the old board game in Mom\'s closet. The one that ended in stitches. Twice.',['B','Rematch. Same rules. I\'m the banker.'],['A','You were the banker last time.'],['B','And I\'ve had twenty years to think about what you did.'],'You play till two in the morning. Nobody needs stitches. It\'s close.'],
    ['{B} volunteered you to haul a chest freezer home for Mom from a guy two towns over.',['B','I brought bungee cords and confidence.'],['A','Where\'s the truck?'],['B','You\'re the truck.'],'{B} rides in back holding it down, singing every song you hated at twelve. Loud, so you have to hear it.','Mom cries when she sees it. It\'s a freezer.'],
    [['B','Matching tattoos. I\'ve wanted this since we were kids.'],['A','No.'],['B','Small. Tasteful. A little anchor.'],['A','We\'ve never been on a boat.'],['B','That\'s what makes it art.'],'You get pancakes at the truck stop instead. {B} splits the check on a napkin and still shorts you a dime.','Some things are sacred.']],
   strained:[
    [['B','Mom keeps asking what you do. I keep saying "something in insurance."'],['A','That\'s close.'],['B','Is it? Is it close?'],'You split a pizza and fight about who got the bigger half. It\'s the only fight either of you is willing to have.'],
    [['B','Mom wants a family photo for the Christmas card. Matching sweaters.'],['A','Hard pass.'],['B','You don\'t get a pass. You get the green one. I\'m wearing the red.'],'You hold still for the timer. {B}\'s elbow is in your ribs the whole ten seconds.','In the photo, you look almost related.'],
    [['B','You missed Grandma\'s birthday. She asked about you like you were dead.'],['A','I sent a card.'],['B','You sent a card with nothing written in it.'],'You did. You remember holding the pen.','You don\'t remember why you stopped.']],
   fraying:[
    [['B','I bailed you out twice. Once with money, once with Mom.'],['A','I know.'],['B','I don\'t think you do. I think you think it\'s a joke.'],'It is a little bit a joke. You don\'t say that. For once in your life, you read the room.'],
    ['{B} meets you in the parking lot. Not inside. The parking lot.',['B','I\'ve got people in there I like. I don\'t know what you bring home anymore.'],['A','Nothing. I bring nothing.'],'Under the lot lights, your shadow catches up a half second late.','{B} doesn\'t notice. You do.'],
    [['B','I told Mom you were dead. As a joke. She didn\'t laugh.'],['A','That\'s not a joke.'],['B','Yeah, well. Neither are you, lately.'],'You share a cigarette behind the garage like you\'re fifteen. Nobody coughs. Nobody says sorry.']],
   broken:['{B} blocked your number. Then your other number. Then the burner.','You find out about the wedding from a cousin\'s Instagram.','Nice barn. Fairy lights. Your name isn\'t on any of the little table cards.']},
  friend:{
   close:[
    [['B','The prodigal shithead returns.'],'{B}\'s garage: two lawn chairs, a mini fridge, a dartboard with one dart.',['B','Don\'t tell me where you were. Tell me something stupid instead.'],['A','A guy tried to bite me. Full mouth.'],['B','See? That\'s a good week.']],
    ['{B} picks you up in a truck that shouldn\'t pass inspection.',['B','Wing night. Don\'t argue. You look like you need forty wings.'],['A','I need maybe twenty.'],['B','Forty. Ten are for your soul.'],'Around wing thirty you laugh so hard the waitress brings water nobody asked for.'],
    [['B','I fixed the boat.'],['A','You don\'t have a boat.'],['B','I have a boat now. It was forty bucks and a guy\'s divorce.'],'The boat sinks about two feet from the dock. You both stand in the lake in your jeans.','Best forty bucks anybody ever spent.'],
    ['{B} signed you up for karaoke without asking. You\'re on after a guy named Ricky who cried.',['B','Duet. You know the one.'],['A','I don\'t know the one.'],['B','You know the one.'],'You know the one. The whole bar sings the high part. Ricky cries again, but happy this time.'],
    ['{B} has a new business: firewood out of a wheelbarrow, under a sign that says HONEST WOOD.',['B','Honor system. People are good, mostly.'],['A','How\'s that going?'],['B','Somebody took the wheelbarrow.'],'You build {B} a new stand out of a pallet. It leans. You both lean with it for the picture.'],
    ['{B} drives you out to the quarry at midnight. The news promised a meteor shower.',['B','Forty an hour, they said. Peak viewing.'],['A','I\'ve seen one.'],['B','That was a plane.'],'You lie on the hood till two and see four, maybe five. {B} counts the plane.','On the drive home you notice you didn\'t think about work once. Not once.'],
    ['{B} entered the church chili cook-off. You\'re the sous chef. Nobody told the church.',['B','Secret ingredient. Don\'t look.'],['A','Is that a candy bar?'],['B','Don\'t LOOK.'],'You come in third out of three. The ribbon says PARTICIPANT.','{B} hangs it from the rearview mirror. It\'s there for years.']],
   strained:[
    [['B','Trivia\'s gone to hell without you. We came in eleventh. Out of eleven.'],['A','Sorry.'],['B','"Quiz Khalifa" was your name. We can\'t even change it. It\'s laminated.'],'You promise to come next Thursday. You both know the odds.'],
    [['B','You owe me eighty bucks and a birthday.'],['A','I\'ll get you the eighty.'],['B','The birthday was the good part. I turned forty at a bowling alley with my cousin.'],'You bowl one game. You both suck. It helps about eighty bucks\' worth.'],
    ['{B} texts "u up" at 1 a.m. You are. You\'re always up now.',['B','Remember the lake? We said every summer.'],['A','We went.'],['B','Once.'],'You make a plan for June. You both type it into your phones, like that makes it real.']],
   fraying:[
    [['B','You flinched when I hugged you. You know that?'],['A','Long drive.'],['B','You\'ve been on a long drive for two years.'],'The beer goes warm. Neither of you opens the second one.'],
    ['{B} still has your spare key. {B} gives it back without being asked.',['B','Just in case. You know.'],['A','In case what?'],['B','In case I come over and it isn\'t you that answers.'],'You put the key back on your ring. It\'s heavier than one key.'],
    [['B','My dog won\'t come in the room when you\'re here. That dog loves the mailman.'],['A','Dogs get weird.'],['B','He\'s been under the porch since you pulled in.'],'You leave early.','On your way down the drive, you hear the dog go back inside.']],
   broken:['{B}\'s number goes to a recording. This number is no longer in service.','A box shows up months later. Your hoodie. A DVD you lent in 2014. A photo of you two at the lake, cut neatly in half.','You keep your half. You were laughing in it. You can\'t remember at what.']},
  ex:{
   close:[
    [['B','You look awful. It\'s kind of comforting.'],['A','Thanks.'],['B','Sit. Not there, that\'s the cat\'s spot. The cat outranks you. Always did.'],'You two were terrible at being together and great at this.'],
    [['B','I found your old hoodie. I\'m keeping it. Possession is nine-tenths.'],['A','That\'s my lucky hoodie.'],['B','Clearly not. Look at you.'],'You split a pizza on the porch steps. You both still hate the same topping.','Some things last.'],
    ['{B} calls because the smoke alarm won\'t stop chirping, and you\'re "tall."',['A','I\'m not that tall.'],['B','You\'re taller than the ladder I don\'t own.'],'You change the battery. {B} hands you a beer for it, the same kind as ten years ago.','Neither of you mentions that.'],
    [['B','My cousin\'s getting married and everybody thinks we\'re still together. So.'],['A','Do they?'],['B','I never got around to telling them. It\'s been four years.'],'You dance one slow song. You both still count the steps under your breath.','In the parking lot {B} says "That was nice." Then: "Don\'t." You don\'t.'],
    ['The cat has to go to the vet and won\'t get in the carrier for {B}. It\'ll get in for you. It always would.',['B','Traitor.'],['A','Me or the cat?'],['B','Yes.'],'You sit in the waiting room with the carrier between you. Like old times, minus the yelling.'],
    ['{B} calls from a parking lot at eleven. Dead battery. "You\'re the only one I know with cables."',['A','You know lots of people with cables.'],['B','I know lots of people. You\'re the one who answers.'],'It starts on the second try. {B} doesn\'t drive off right away. Neither do you.','Two cars idling side by side in an empty lot, like a pair of old dogs.'],
    ['{B} needs help with a bookshelf. The instructions have no words, just a little cartoon man who is happy.',['B','We broke up over a bookshelf, you know.'],['A','We broke up over a lot of things.'],['B','The bookshelf was the start.'],'This one goes up straight. You both stand back and look at it a long time.','Neither of you says "see?" It\'s right there, though.']],
   strained:[
    [['B','I\'m not doing this because I miss you. I\'m doing this because you still have my good pan.'],['A','I\'ll bring the pan.'],['B','You said that in March.'],'You stay for coffee. It\'s exactly as bad as you remember. That helps, somehow.'],
    [['B','My mother still asks about you. I tell her you joined a cult.'],['A','That\'s not fair.'],['B','You vanish for weeks and come back weird. Pick a better word.'],'You don\'t have one. You fix the porch step instead.','It\'s the step you broke.'],
    ['{B} is at your door with a box of your stuff from three years ago.',['B','I\'m moving. Didn\'t want to throw out your life without asking.'],['A','You could have.'],['B','I know.'],'You stand there holding the box. Neither of you shuts the door first.']],
   fraying:[
    [['B','You only show up when you need something. I\'m not a gas station.'],['A','I don\'t need anything.'],['B','Then why are your hands shaking?'],'You leave before the coffee\'s done. You leave the pan on the porch.'],
    [['B','You called me at three in the morning. Didn\'t say anything. Just breathing.'],['A','I didn\'t call you.'],['B','It was your number. I checked.'],'You check your phone. No call.','You both decide not to talk about whose phone is lying.'],
    [['B','I\'m seeing someone. A nice someone. Who comes home on time.'],['A','Good. I mean it.'],['B','Then quit driving past my house.'],'You haven\'t been driving past. You check the odometer on the way home.','It\'s high.']],
   broken:['New locks. New car in the driveway.','A new person waves at you from the kitchen window, friendly and confused.','The cat\'s in the window too. The cat doesn\'t wave.']},
  coworker:{
   close:[
    [['B','Where were you? I covered your shift. Told Gary you had "a family thing out of state."'],['A','That\'s weirdly accurate.'],['B','I\'m a gifted liar. Breakroom. They got the good donuts.'],'The breakroom microwave smells like twelve years of fish. It\'s the best thing you\'ve smelled all week.'],
    [['B','Gary\'s retiring. There\'s a sheet cake. We\'re stealing the corner pieces.'],['A','All four?'],['B','All four. I\'ve been training for this.'],'You eat sheet cake in the supply closet with {B}.','It\'s the most normal you\'ve felt in a month.'],
    ['{B} kept your desk like you never left. Plant alive. Mug washed.',['B','I told everybody you had jury duty. Long trial. Very sad.'],['A','What was the trial?'],['B','Murder. You voted guilty. Remember that, people will ask.'],'Somebody does ask. You say guilty. It comes out easier than it should.'],
    ['{B} drew your name for Secret Santa and gave up the secret on day one.',['B','It\'s a mug. It says WORLD\'S OKAYEST EMPLOYEE.'],['A','You weren\'t supposed to tell me.'],['B','You weren\'t supposed to be gone eight weeks. We all made sacrifices.'],'You drink out of it at your desk all day. Somebody from accounting laughs every time they pass.'],
    ['The big printer jammed again. {B} has a system: a kick, then a prayer.',['B','Kick it. Lower. LOWER.'],['A','This can\'t be the procedure.'],['B','I\'ve been here eleven years. I am the procedure.'],'It prints. Two hundred flyers for a lost cat named Pickles, from three Christmases ago.','You both agree those were never here.'],
    ['{B}\'s car is in the shop, so you drive {B} home. Forty minutes. {B} picks the radio.',['B','This is my song. Every song is my song.'],['A','You don\'t know the words.'],['B','I know the feeling.'],'You miss the exit on purpose. {B} pretends not to notice.','Ten more minutes of not being anywhere.'],
    ['Fire drill. The whole office stands in the parking lot while the alarm yells at an empty building.',['B','Best meeting we\'ve ever had.'],['A','Who pulled it?'],['B','Nobody knows. Nobody\'s asking.'],'{B} has a sleeve of crackers in {B.their} coat pocket. You split them on the curb like a picnic.','For a whole hour, nobody needs you.']],
   strained:[
    [['B','HR wants to talk about your "unexplained absences." Plural.'],['A','Great.'],['B','I said you were caring for a sick aunt. Do you have an aunt?'],['A','Somewhere.'],'You eat lunch at your desks together. It\'s the only meeting you both show up for.'],
    [['B','You missed the safety training. Again. They made me sign for you.'],['A','Thanks.'],['B','I forged your name. You have weird handwriting. All lowercase and angry.'],'You split a bag of vending machine pretzels.','It\'s a peace treaty. A small one.'],
    ['{B} is eating lunch alone in the break room. There\'s a seat. You take it.',['B','Somebody keyed my car. You seem like you\'d know who does that kind of thing.'],['A','What kind of thing?'],['B','I don\'t know. You looked at the parking lot weird when you came in.'],'You did. Something was standing by the dumpster. You eat your sandwich and don\'t look again.']],
   fraying:[
    [['B','People here think you\'re doing crimes. I keep saying no.'],['B','I\'m running out of no\'s.'],'Your desk plant is dead. {B} stopped watering it a while ago.'],
    [['B','Your mail\'s piling up on your desk. Somebody keeps sending you seed catalogs.'],['A','I don\'t garden.'],['B','Every one\'s got the same page folded down.'],'You throw them out. {B} watches you do it like you threw out a person.'],
    ['{B} won\'t ride the elevator with you anymore. Takes the stairs. Six floors.',['B','It\'s cardio.'],['A','It\'s six floors.'],['B','It\'s cardio.'],'You ride up alone. The elevator stops on four. Nobody gets on.','The doors stay open a long time.']],
   broken:['Your badge doesn\'t open the front door anymore.','{B} sees you through the glass, points at the security guard and mouths: sorry.','Then goes back into the meeting. Somebody else is in your chair.']},
  mentor:{
   close:[
    [['B','Sit down before you fall down.'],'{B}\'s porch has a coffee can for butts and a view of nothing.',['B','You did the job. You came home. Everything else is weather.'],'That\'s all the advice you get. It\'s enough.'],
    ['{B} is fixing a lawnmower that\'s been dead since the nineties.',['B','Hand me the nine-sixteenths.'],['A','Which one is that?'],['B','The one that isn\'t in your hand.'],'Two hours later it starts. {B} shuts it right off. "Proved my point."','What point, you never find out.'],
    [['B','You eat yet? No. Sit.'],'{B} makes eggs the one way {B} knows. Black pepper like a crime scene.',['B','Tell me one thing you did right.'],['A','I came home.'],['B','That\'s the only one that counts. Eat.']],
    ['{B} has a funeral tomorrow. Old friend. {B.Their} hands don\'t do small anymore, so you tie the tie.',['A','You taught me this.'],['B','So do it right. Over, under, through. Not like a car salesman.'],'You tie it. {B} checks it in the hall mirror a long time.',['B','Good. Do mine like that, when it\'s time.'],'You say you will. You mean it.'],
    ['{B} is watching an old western with the sound off, doing all the voices.',['B','This one\'s about to get shot. Look at him. Too clean.'],['A','How do you know?'],['B','Clean hat. Clean boots. Nobody gets old in clean boots.'],'The clean one gets shot. {B} nods like {B.they} called a horse race.','You look down at your boots. They\'re filthy. That shouldn\'t make you feel as good as it does.'],
    ['{B}\'s garage smells like sawdust and cough drops. There\'s a birdhouse on the bench, half done.',['B','Sand that. With the grain. The GRAIN.'],['A','Which way is the grain?'],['B','Lord help me.'],'By dark it\'s done. A wren moves in before the ladder\'s put away.','{B} acts like that was the plan all along.'],
    ['{B} pours two fingers of something brown and rolls up a sleeve. A long scar you\'ve never seen.',['B','Barbed wire. 1979. A goat.'],['A','A goat did that?'],['B','The goat had help. The help was me.'],'The story takes an hour. The goat comes out of it smarter every time.','At the door {B} says, "Show me yours sometime." You don\'t. {B} doesn\'t push.']],
   strained:[
    [['B','I didn\'t teach you to hide things from me.'],['A','You taught me to hide things from everybody.'],['B','...Huh. Guess I did.'],'You play cards. {B} cheats. You let it slide.'],
    [['B','You quit calling on Sundays.'],['A','Sundays got busy.'],['B','Sunday\'s the one day God took off. You\'re busier than God now?'],'You play checkers. {B} wins every game and calls you "kid" every time.','You\'ll take it.'],
    ['There\'s a second coffee mug on {B}\'s porch rail. Somebody new.',['B','Don\'t look at me like that. You left.'],['A','I didn\'t leave. I got a job.'],['B','Same thing, from this porch.'],'You drink out of the new kid\'s mug. It\'s petty. It feels great.']],
   fraying:[
    [['B','I\'ve buried people who had your look. Don\'t make me buy another suit.'],['A','I\'m fine.'],['B','That\'s what they said. Word for word.'],'The porch light flickers. {B} doesn\'t get up to fix it.'],
    [['B','You\'re holding that coffee with both hands. Like it\'s cold out.'],['A','It is cold out.'],['B','It\'s July.'],'{B} brings you a blanket and doesn\'t ask.','That\'s worse than asking.'],
    ['{B} answers the door with the chain on.',['B','Say something only you would know.'],['A','You cheat at cards.'],'The chain comes off. Both of your hands are shaking.','Neither of you brings up the chain.']],
   broken:['{B}\'s porch is empty. The coffee can is gone.','A neighbor says {B} moved to Arizona. No forwarding address. Left you one thing: a deck of cards with the aces missing.','You never did figure out how {B} cheated.']}
 },
 frOut:{
  close:{ok:'Somebody saves you the last slice.',crit:'For about an hour, you forget what\'s in the trunk.',fumble:'Your phone buzzes mid-sentence. You check it. {B} watches you check it.'},
  strained:{ok:'At the door, {B} says "Drive safe." It isn\'t nothing.',crit:'{B} laughs at one of your jokes. A real one, with the snort.',fumble:'You laugh at the wrong moment. You don\'t explain why.'},
  fraying:{ok:'At the door, {B} almost says something. Almost is a start.',crit:'{B} walks you to the car. Neither of you mentions it.',fumble:'You call {B} by a dead man\'s name. You don\'t know where it came from.'},
  fail:'Nothing breaks. Nothing heals. You drive home with the windows down.'},
 nature:[
  ['The lake is flat. A heron stands in it like it\'s waiting for a bus.','You catch nothing all day. Perfect.'],
  ['The campground has one other tent.','The guy in it eats cold beans from the can and nods at you like a coworker.'],
  ['You drive until the gas station signs stop.','At the last one, the hot dog roller is empty and turning anyway.'],
  ['The trail sign says 2.1 miles. It\'s a lie.','Everyone on the trail knows it\'s a lie. You love them all a little.'],
  ['Six hours in the deer blind. A doe walks out, looks right at you,','and decides you aren\'t worth it. Fair.'],
  ['The beach in November is yours and a man with a metal detector.','He finds a quarter. He holds it up like a medal.'],
  ['The fire tower is closed for the season. You climb it anyway.','From the top, the whole county looks like a model train set. Nobody\'s hurt in it.'],
  ['A cabin with no signal and a guestbook. Every entry says "so peaceful!"','Except one from 1987: "don\'t go in the shed."','You don\'t go in the shed.'],
  ['A creek, a folding chair, and a cooler you never open.','A dragonfly lands on your knee and stays all afternoon. You hold still. You\'ve held still for worse reasons.']],
 natureCost:['{B} texts: "u alive?"','You\'ll answer tomorrow.'],
 natureOut:{ok:'Something in your chest unclenches a notch.',crit:'You sleep eleven hours in the truck. No dreams. None.',fail:'The quiet is just quiet. You\'ll take it.',fumble:['Past the treeline, something is standing very still.','It\'s a stump. You\'re ninety percent sure it\'s a stump.']},
 pursue:{
  'Protect the innocent':[
   ['You volunteer at the animal shelter.','A three-legged pit bull named Biscuit picks you. You don\'t get a say.'],
   ['The crossing guard is out sick. You work her corner. Nobody asked.','Forty kids, one stop sign, zero incidents. Best shift you\'ve had all year.']],
  'Find the truth':[
   ['You spread the old files across the motel bed. Red string.','You bought red string. You\'re that person now.'],
   ['You file a records request for something nobody remembers losing.','The clerk says six weeks. You say you\'ll wait. You will.']],
  Family:[
   ['You call everybody in your phone saved as family.','Uncle Ray talks about his gutters for forty minutes. You let him.'],
   ['You drive four hours to a birthday for a cousin\'s kid you\'ve never met.','The kid knows you anyway. "You\'re the one on the fridge." Apparently you\'re on a fridge.']],
  Faith:[
   ['Wednesday church is you, a lady with a walker, and the pastor rehearsing to empty pews.','He\'s on draft three of the joke. It still doesn\'t land. You laugh anyway.'],
   ['You sit in the back of a church you don\'t belong to. The choir is six people, and one of them is very sure.','You don\'t sing. You hum. Nobody throws you out.']],
  Revenge:[
   ['The notebook used to be a grocery list. Now it\'s names.','You add one. You cross out none. You feel better than you should.'],
   ['You park across from an office with the wrong name on the door, and wait.','Nobody comes out. You drive home lighter anyway. Waiting is a kind of plan.']],
  Duty:[
   ['You go to the range on your own dime and put two hundred rounds into paper men.','The paper men never get back up. It\'s restful.'],
   ['You clean every weapon you own at the kitchen table. Then you clean them again.','Oil, rag, the radio low. Somebody has to be ready. Might as well be you.']],
  Curiosity:[
   ['Three days in a used bookstore that smells like cat and basement.','You buy one book, about bees. It\'s about bees. Probably.'],
   ['A free lecture at the community college: "Lights in the Sky, 1952 to Now."','Nine people show. Seven are old men with binders. You fit right in.']],
  Money:[
   ['You count the hazard pay twice. Same both times.','Still not enough. But money doesn\'t ask what you did for it.'],
   ['You sell everything in the garage that doesn\'t have a memory on it.','Three hundred and ten dollars and a lot of empty floor. Floor is underrated.']],
  Redemption:[
   ['You mow the lawn of the widow down the street. She doesn\'t know why.','You don\'t tell her. You\'ll never tell her.'],
   ['You give blood. The nurse says you have great veins.','First nice thing anybody\'s said about your insides in a while.']]},
 pursueOut:{ok:'It\'s small. It holds.',crit:'For one afternoon, the reason is enough.',fail:'You go through the motions. The motions are something.'},
 newMot:['You lie awake making a list of reasons to get up. The old one\'s gone.','You write a new one on the back of a pizza coupon.'],
 newMain:'Somewhere, a story you were in the middle of just stops. You don\'t miss it yet.',
 use:[['The break is a blur with the blinds shut.','You remember a delivery driver. You remember being very nice to him.'],['You tell yourself it\'s maintenance, like an oil change.','Nobody\'s ever cried over an oil change.'],
  ['You wake up on the bathroom floor. The tile\'s cool.','The cat sits on the edge of the tub, watching you like a rerun.']],
 useCost:['{B} calls. You let it ring. On the fourth call you pick up','and lie so well it scares you.'],
 newBond:{partner:['You meet {B} at a laundromat at two in the morning.','You\'re both washing something you won\'t talk about. You don\'t talk about it.','Best date you\'ve had in years.'],
  kid:['The paperwork took months. {B} took four minutes.','{B.They} looked at your car, said "it\'s dirty," and decided you were okay.'],
  parent:['The number in the old address book still works.',['B','...Well.'],['B','Well. Look who it is.']],
  sibling:['A DNA kit, a 47% match, and a stranger in Tulsa named {B}.','By the second call, {B} already has a nickname for you. It\'s mean. It\'s perfect.'],
  friend:['{B} lives next door and brings your trash can in every week without being asked.','One day you carry over a six-pack. That\'s the whole ceremony.'],
  ex:['You run into {B} at Costco. Ten years.','Neither of you has changed your food court order.'],
  coworker:['{B} is the new hire at your cover job.',['B','You never take vacation, huh? Oh. You\'re one of those.'],'You don\'t know what that means. You like it anyway.'],
  mentor:['{B} runs the boxing gym two blocks over. Sixty-something, cauliflower ears.',['B','You hold your hands like somebody who\'s been hit. Come back Tuesday.']]},
 therOpen:[
  ['The waiting room has a fish tank with one fish in it.','The fish has seen things.'],
  ['The waiting room has a white noise machine. It sounds like rain on a tent.','You like it more than you should. You know exactly which tent.'],
  ['The receptionist has a bowl of mints and the face of somebody who\'s read your file.','Nobody\'s read your file. Probably. You take two mints.']],
 therParty:[
  ['{T} sets up two lawn chairs in the motel parking lot.',['T','My office. Fifty-minute hour. I\'m billing Big Hat.']],
  ['{T} holds the session in the van with the side door open. Crickets.',['T','No couch. You get the cooler. Same rates.']],
  ['{T} finds an empty booth at the back of a truck stop diner.',['T','Coffee\'s bottomless. So\'s this hour, if you need it.']]],
 therSan:[
  [['THERAPIST','So. What brings you in?'],['A','Can\'t sleep.'],'It\'s true. It just isn\'t the whole truth. It isn\'t even most of it.'],
  [['THERAPIST','Let\'s try something. Tell me about a normal day.'],['A','Define normal.'],'The therapist writes something down. You\'d give a lot to read it.'],
  [['THERAPIST','One to ten. How are you sleeping?'],['A','Is zero on the scale?'],'It isn\'t. You say four. Four is a lie that sounds like a person.']],
 therOut:{ok:'You say one true thing out loud. The room doesn\'t catch fire.',crit:'You cry in the parking lot after. Good crying. The kind with a sandwich after.',fail:'Fifty minutes about your childhood dog. Nice dog, though.',fumble:'You say too much. You watch the pen stop moving.'},
 // Therapy on a disorder: one pool per session, first, second and third (the cure; its last line is the card's line)
 therDis:[
  [
   ['You learn the thing\'s real name. It isn\'t a monster name.','It\'s a word from a pamphlet. That helps more than it should.'],
   ['You and the therapist draw a chart of when it hits. It looks like a weather map.','Storms over the kitchen. Clear skies in the truck. Huh.'],
   ['The therapist asks what it says when it talks. You didn\'t know it talked.','Then you hear it. It sounds like you, only tired.']],
  [
   ['Homework is a worksheet with a cartoon brain on it.','You fill it out at a red light.'],
   ['Homework is a jar. Every bad night, a bean goes in.','By Sunday the jar has nine beans. Last month you\'d have needed a bigger jar.'],
   ['You practice the breathing thing in the checkout line.','The guy behind you is doing it too. You nod at each other like veterans.']],
  [
   ['You notice it\'s gone the way you notice a headache\'s gone:','late, and a little suspicious about it.'],
   ['One night it knocks and you don\'t answer.','It goes away. It\'s allowed to come back. Tonight it doesn\'t.'],
   ['The therapist asks how the week was. You say "fine," and it\'s true.','Neither of you trusts it. Both of you take it.']]],
 skill:{
  Firearms:['The range officer says you shoot like you\'re mad at the paper. You are.','A Saturday at the gravel pit with a box of cans. The cans lose.','An old-timer at the range fixes your grip without a word, then goes back to his crossword.'],
  Melee:['A seventeen-year-old at the boxing gym puts you on your back twice, then offers you a protein bar.','Self-defense at the rec center. Your partner is a retired librarian. She is terrifying.','You hit the heavy bag till your knuckles split. The bag doesn\'t learn anything. You do.'],
  Dodge:['Salsa class. The instructor says you move like someone avoiding something. Correct.','Adult dodgeball league. You\'re undefeated, and nobody will carpool with you.','Racquetball with a dentist who plays like it\'s personal. You get out of the way a lot. That\'s the lesson.'],
  Search:['A thousand-piece lighthouse puzzle. The last piece was under the cat.','You find your keys, three lost remotes and a cat toy from two apartments ago.','An estate sale. You go through every drawer. In the last one, a glass eye. You leave it. It watches you go.'],
  Forensics:['Night class in crime scene work. You correct the instructor once. You don\'t explain how you know.','You lift prints off your own coffee mug for practice. Somebody else\'s are on it too.','A true crime show gets the blood spatter wrong. You yell at the TV for an hour.'],
  Occult:['A library book on folk magic. Somebody underlined all the wrong parts, in pencil, hard.','A used bookstore with a back room and no sign. The owner charges a dollar to look.','You learn eleven ways to ward a doorway. The landlord asks you to stop drawing on the doorway.'],
  History:['The county archive\'s microfiche machine is older than you and in better shape.','All nine hundred pages of a county history. The town\'s been "rebuilt after the fire" four times.','The historical society meets in a church basement. Lemon bars, and grudges back to 1880.'],
  Science:['You dust off the old chemistry set. The landlord asks about the smell. "Candles," you say.','Night chem at the community college. Your lab partner is nineteen and better at it. You buy the coffee.','You grow mold in jars on the windowsill to see what it does. It does a lot.'],
  Empathy:['You sit in a diner and guess what every customer is sad about. You\'re right about the trucker. Wrong about the clown.','You volunteer on a crisis line. Most calls are lonely, not dangerous. You learn to hear which.','You spend a week actually listening when people talk. Exhausting. Everybody\'s carrying something.'],
  Persuade:['You sell a used couch online for more than you paid for it new.','You talk your way into a sold-out show and out of a parking ticket the same night.','Garage sale haggling. You get a lamp down to a quarter, and the guy thanks you.'],
  Bureaucracy:['You fight a parking ticket for three days and win. The clerk shakes your hand.','You renew your license on the first try. The clerk asks if you\'ve done this before. In a sense.','You read the county code for fun. It\'s illegal to own more than four ferrets here. Now you know.'],
  Athletics:['You run every morning. Day four, a dog runs with you. Day five, the dog wins.','Laps at the public pool until the lifeguard asks if you\'re okay.','Pickup basketball with teenagers. They call you "unc." You score twice. "Unc" sticks.'],
  Stealth:['You practice crossing the apartment without a creak. You get it down to one board. The one board is personal.','You sneak up on your own cat. It takes four days. The cat is impressed, briefly.','You walk home through backyards for a week. You learn which dogs are all talk.'],
  Survival:['You go camping with a knife and a tarp. You come back with the tarp.','A weekend eating only what you can find. Mostly granola bars somebody dropped. Still counts.','You learn to start a fire with a battery and a gum wrapper. Your smoke alarm learns with you.'],
  'First Aid':['Weekend CPR class. The dummy\'s name is Annie. You save Annie eleven times.','You restock the trunk kit and practice tourniquets on a pillow. The pillow makes it.','You splint your own finger after a door thing. The urgent care nurse says, "Huh. Nice."'],
  Medicine:['A pharmacology textbook in the bathtub. You learn what\'s in your own medicine cabinet. Some of it goes in the trash.','You shadow a night nurse for a weekend. She has a joke for every kind of wound. You steal them all.','You memorize a pill reference book. At the pharmacy you start correcting labels in your head.'],
  Computers:['You build a PC from three garage sales\' worth of parts. It boots first try. You don\'t trust it.','You learn to code from a library book. Your first program says HELLO. You don\'t say it back.','You fix a dead laptop for a neighbor. The last thing on the screen is a search for your address.'],
  Craft:['You rebuild a mower engine on the kitchen table. Nobody can eat at the table now. Worth it.','You build a birdhouse. It\'s crooked. A bird moves in anyway. Low standards, good bird.','You fix the shed lock with parts from three other locks. Now it opens for nobody. Perfect.']},
 train:[
  ['{B} asks why you\'re learning that, all of a sudden.','"Work," you say. Second time this year.'],
  ['{B} covers the bills while you take the class. Doesn\'t say a word about it.','You find the receipt anyway. It goes in your wallet, with the other things you owe.'],
  ['{B} quizzes you from your notes over dinner and gets every answer wrong on purpose.','You pass anyway. {B} takes the credit. That\'s fair.']],
 sabIn:[['BIG HAT','You\'re benched. Doctor says rest. I say rest. Don\'t argue with two doctors.'],'The facility is an old lake resort. The fence is new. The paddle boats are chained up.'],
 sabEach:['A nurse brings pudding at three every afternoon.','You start to love three o\'clock.'],
 sabCure:'One morning you realize you slept with the light off.',
 sabBack:['Your locker\'s been used. The recruit left a gum wrapper and a photo of a dog.','You keep the dog.'],
 // ---- personal arcs, season 1: one per motivation, three beats after the 1st, 3rd and 5th case survived ----
 // b1/b2: the beat (b2 opens with a lead-in that follows the beat 1 choice), then two choices (hold, slip);
 // good, bad: the finale; shield: the short bad finale after giving up the Main at a Breaking Point.
 arcs:{
  'Protect the innocent':{
   b1:['11:40 at night. A kid is sitting on your front steps in a Spider-Man hoodie.','Jojo, nine, from two doors down. He\'s not crying. He\'s eating dry Froot Loops from the box.',
    ['JOJO','Mom\'s boyfriend is being loud. I\'m not allowed back till it\'s quiet.'],['JOJO','You have cable? We had cable.'],'Through the wall of the next house: a thump. Then a TV, turned up.'],
   hold1:['Call it in right','You call the non-emergency line, then CPS. You sit with Jojo on the steps till a patrol car comes.','Jojo looks at you like you sold him out. Maybe you did.'],
   slip1:['Handle it yourself','You walk over. Two minutes.','The boyfriend\'s truck leaves with one headlight. Jojo sleeps on your couch. You sleep fine.'],
   b2hold:['Jojo\'s grandma is fighting for custody now. The boyfriend still gets weekends.'],b2slip:['The boyfriend filed an assault complaint. Jojo stopped coming outside.'],
   b2:['2 a.m. A knock. Jojo, with a bruise he explains too fast.',['JOJO','I fell off the monkey bars. At night.'],['JOJO','Can I sleep on your couch? I won\'t eat anything. Except the Froot Loops.'],['B','You can\'t adopt every stray on the block, {A}.']],
   hold2:['Do it the long way','You drive Jojo to his grandma\'s at 2 a.m. You wake a caseworker. You sign three statements.','Jojo falls asleep in the back seat before you\'re out of the driveway.'],
   slip2:['Let him stay. Tell no one.','He sleeps. Finally. Mouth open, one sock on.','You sit up and watch the door till the sky goes gray.'],
   good:['Grandma\'s porch, a Saturday. Jojo hands you a crayon drawing.','You, with a giant flashlight. Monsters running.',['JOJO','That\'s you. You\'re bigger in it.'],'You are. You\'ll keep it in your wallet till the crayon wears off.'],
   bad:['The house two doors down has a For Sale sign.','Nobody will say where Jojo went.','You check the lock three times before bed. Then four.'],
   shield:['You drive past the house two doors down.','The porch light is off. It\'s been off for weeks.','You stop driving past.'],
   perk:'protect',dis:'paranoia'},
  'Find the truth':{adult:1,
   b1:['A Facebook memory: "15 years ago today we lost Danny."','Danny Ruiz. High school. Drowned in a stock pond in 2009. Ruled an accident.','You bring it up. {B} changes the subject too fast.',
    ['B','He was drunk. Everybody was drunk. That\'s the whole story.'],'Nobody says "that\'s the whole story" about a whole story.'],
   hold1:['Ask his mother first','Mrs. Ruiz says yes over the phone.','Then she cries for a while, politely, and thanks you for calling.'],
   slip1:['Pull the file','Agency access. A sealed sheriff\'s report, in your inbox by lunch.','Page four is missing. Now it\'s a real lead.'],
   b2hold:['Mrs. Ruiz mailed you his yearbook. Somebody signed it "see you at the pond."'],b2slip:['Page four turns up in a county archive box. Two sets of tire tracks.'],
   b2:['Danny wasn\'t alone at the pond. There was a second set of tracks. A borrowed truck.','The person who drove away was {B}.',['B','He said he was fine. He said "go, I\'m fine." I was seventeen.'],
    ['B','I\'ve thought about it every day. You want to know a secret? Every day is not an exaggeration.']],
   hold2:['Ask {B} to tell her','You say you\'ll go with {B.them}. You\'ll sit in the car if that\'s easier.','{B} says nothing for a long time. Then: "Okay."'],
   slip2:['Tell her yourself','You call Mrs. Ruiz that night.','It comes out of you in about a minute. The relief is enormous. It shouldn\'t be.'],
   good:['The pond, early morning.','{B} and Mrs. Ruiz sit on a tailgate, not talking. She hands {B} a thermos.','That\'s not forgiveness. It\'s coffee. It\'s a start.'],
   bad:['{B}\'s number is disconnected.','A postcard comes from two states away. Five words.','"You could have let me."'],
   shield:['You close the file on Danny Ruiz.','You don\'t open it again.','{B} stops calling. You don\'t ask why.'],
   perk:'truth',badBond:1},
  'Family':{parent:1,
   b1:['{X} calls. The house on Pell Street is sold. Closing is in three weeks. Come help pack.',['X','I kept your lighters. In a box. Somewhere. Don\'t ask where.'],'{X} says it like a dare. Your room\'s still a ten-year-old\'s room. It always will be.'],
   hold1:['Go home','You give up the weekend {B} had planned.','You pack your childhood into liquor-store boxes. {X} labels every one wrong on purpose.'],
   slip1:['Send money for movers','You send the money. You spend the weekend with {B}.','It feels like a vacation. That\'s the problem with it.'],
   b2hold:['In the attic, under the Christmas boxes, you find a shoebox.',['X','I was going to burn those. I kept not doing it.']],b2slip:['The movers ship the boxes. In one of them, alone in your kitchen, you find a shoebox.'],
   b2:['Letters to a P.O. box. A photo of a toddler in a car seat. Born two years before you.','On the back: "Our Annie. We\'re sorry."'],
   hold2:['Find Annie','You ask {X} for {X.their} blessing. {X} gives it, the way you\'d give up a tooth.','You start looking.'],
   slip2:['Burn it. Keep the peace.','The box goes in the fire pit.','{X} hugs you and means it.'],
   good:['A diner booth. A woman with your exact nose.','She\'s brought her own kids\' school photos and lays them out like a hand of cards.',['ANNIE','So. You\'re the one they kept.'],'She laughs first. That\'s how you know it\'ll be all right.'],
   bad:['The last box comes out of Pell Street.','In it: the Christmas ornaments, a dead phone charger, and nothing else.','Some families keep secrets. Yours kept you.'],
   shield:['Pell Street closes without you.','{X} mails you a key that doesn\'t open anything anymore.','You keep it on your ring anyway.'],
   perk:'family',badBond:1,dis:'sleep'},
  'Faith':{
   b1:['{B} has been sick for a year. Pain no doctor can name.','A flyer on the fridge: HEALING REVIVAL. ALL WELCOME. ROUTE 9. NO COLLECTION TAKEN.','That last line is underlined twice.',
    ['B','No collection. When\'s the last time church didn\'t pass a plate?'],'Whatever you believe, or used to, it gets quiet in you when you read that line.'],
   hold1:['Go with {B.them}','You stand in the back of the tent. Folding chairs. A man with a tambourine and no rhythm.','At the far edge of the crowd, a tall man in an old deacon\'s coat. A ledger under his arm.','His eyes are closed. He\'s turned toward you anyway.'],
   slip1:['It\'s a con. Stay home.','{B} goes to bed angry. You sit up with the TV.','You\'re sure. Tonight, you\'re sure.'],
   b2hold:['{B} has been going back to the tent every week.'],b2slip:['{B} went to the tent without you.'],
   b2:['{B} is better. Not cured. Better.','{B.They} had a visit at home. A courteous man. A paper and a pen.',['B','He said I only have to sign when I\'m ready. He said there\'s no hurry. Isn\'t that the kindest thing?'],
    'You find the paper on the counter. The line for a signature is already a little worn.','Like a lot of thumbs have rested there.'],
   hold2:['Tear it up. Sit with {B.them}.','You tear it into eighths. You and {B} sit at the kitchen table till sunrise. Some of that is praying. Some of it isn\'t.','The pain is back by morning.'],
   slip2:['Sign it yourself, so {B.they} {B:doesn\'t|don\'t} have to','You sign. The pen is warm, like somebody just put it down.','{B} sleeps without pain for the first time in a year.'],
   good:['Route 9. Where the tent was, a square of yellow grass.','{B} holds your hand and says the pain\'s bad today, and that\'s fine.','Nobody passed a plate. Nobody had to.'],
   bad:['You wake up with a pen in your hand.','You don\'t own a pen like that.'],
   shield:['You stop going to church. Any church.','On Route 9 the grass is still yellow in a square.','You take the long way around.'],
   perk:'faith',dis:'paranoia'},
  'Revenge':{
   b1:['You pull into a car wash. The guy drying windshields is Curtis Pyle.','Eleven years ago Curtis ran a red light drunk and killed your little brother, Tyler. He served eighteen months.','He has a name tag now. CURTIS.',
    ['CURTIS','Want the tire shine? It\'s two bucks but I\'ll do it for free.'],'He doesn\'t know you. That\'s the worst part. You\'ve known him every day.'],
   hold1:['Drive away','You drive away. Your hands are fine. Your hands are fine for almost a whole mile.'],
   slip1:['Follow him home','A duplex with a plastic slide in the yard.','You know where he sleeps now. That\'s something.'],
   b2hold:['You go back to the car wash once. Just once. He\'s not working that day.'],b2slip:['There\'s a note on your windshield: "I know who you are. I\'m sorry. I\'m not going anywhere."'],
   b2:['Curtis is sober. Nine years. He coaches T-ball on Saturdays.','His kid plays second base and picks flowers in the outfield.',['B','You want him dead or you want him sorry? Because he\'s already sorry.']],
   hold2:['Say it to his face','In daylight, on the bleachers. You say Tyler\'s name. You say all of it.','Then you leave before he can answer.'],
   slip2:['Let him see you. Every Saturday.','You sit in the same spot every Saturday.','He flinches every time. You don\'t.'],
   good:['The cemetery. You tell Tyler\'s headstone about the T-ball kid picking flowers.','You put the grudge down. It\'s heavier than you thought.','Your arms remember.'],
   bad:['Curtis didn\'t coach that Saturday. Or the next.','The league sent a card.','You wash your hands at the sink for a long time.'],
   shield:['You drive past the car wash.','You don\'t stop. You don\'t look.','You look.'],
   perk:'revenge',dis:'ptsd'},
  'Duty':{
   b1:['A call from your old life. Ruth Okafor, your partner from before Black Lantern.','A review board is reopening the Garza thing. Ruth wants you to back her version.',['RUTH','Remember it how I remember it. That\'s all I\'m asking. You owe me two ribs and a wedding toast.'],
    'You don\'t remember it how she remembers it. You remember it how it happened.'],
   hold1:['I\'ll tell it straight','Ruth goes quiet on the line.',['RUTH','Okay. Okay. You always were a pain in my ass.']],
   slip1:['I\'ve got your back','Old loyalty feels like a warm coat.',['RUTH','I knew it. Drinks after. On me.']],
   b2hold:['Ruth hasn\'t called since.'],b2slip:['Ruth calls twice a day now, going over it.'],
   b2:['The hearing is next week. Big Hat calls. On a Sunday.',['BIG HAT','You were never at that job. You\'ve got no last name in that room.'],['BIG HAT','You go in there and tell it straight, a lawyer pulls your file, and your file is a door I can\'t have open.'],['BIG HAT','Don\'t make it weird.']],
   hold2:['Testify anyway','You tell the truth. You keep the agency out of it, barely.','Big Hat doesn\'t call. That\'s how you know he heard.'],
   slip2:['Stay home, like he says','A box of crullers arrives Monday. No note.','They\'re still warm, somehow.'],
   good:['Ruth, outside the courthouse, smoking.',['RUTH','You sold me out.'],['RUTH','...Good. Somebody had to.'],'She owes you two ribs now. You\'ll collect.'],
   bad:['The board rules in Ruth\'s favor. The Garza family is on the news.','{B} watches it and doesn\'t look at you.'],
   shield:['The hearing happens without you.','You read about it in the paper, in a gas station, standing up.','{B} doesn\'t ask. You don\'t say.'],
   perk:'duty',badBond:1},
  'Curiosity':{
   b1:['3:12 a.m. The old clock radio in your kitchen plays. It\'s been unplugged for years.','A numbers station. The voice reading the numbers is {B}\'s.',['RADIO','Four. Eleven. Six. Six. Two. Four. Eleven.'],'{B} is asleep across town. You checked. You checked twice.'],
   hold1:['Write it down, turn it off','You write the numbers on a napkin. You turn the knob. It clicks off like any radio.'],
   slip1:['Talk back','"Who is this?" you say, into a radio.','The numbers stop. Breathing. Then they start again, a little faster.'],
   b2hold:['The napkin has been on your fridge for two months.'],b2slip:['The radio plays every night now. You stay up for it.'],
   b2:['The numbers were dates and house numbers.','Each one: a small fire, a gas leak, a car in a lake, a week later.','The newest set is {B}\'s address. And tomorrow.','You could be wrong. You\'ve never been wrong.'],
   hold2:['Get {B} out tonight','You drive {B} to a motel off the highway. No explanation. {B} is furious the whole way.','At 3:12 nothing happens. You still don\'t sleep.'],
   slip2:['Go alone and watch at 3:12','You park across the street and watch {B}\'s house.','At 3:12 nothing happens. Then the porch light goes out by itself.'],
   good:['3:12. The radio plays one last broadcast in {B}\'s voice.',['RADIO','Thank you for listening.'],'Then a song your grandmother used to hum. Then nothing. Forever.'],
   bad:['The radio is in the trash.','It plays from the trash.','You start writing numbers in the margins of case files without noticing.'],
   shield:['You unplug the radio. It was already unplugged.','You put it in the trunk of the car.','You can hear it at red lights.'],
   perk:'curious',dis:'paranoia'},
  'Money':{
   b1:['{B} needs money. Nine thousand dollars, by the end of the month.','Your account has four hundred and twelve.',['B','I\'ll pay you back. I\'ll pay you back with interest. I\'ll pay you back with my blood.'],
    'The case file in your bag has an ugly little statue in it.','A man online offered six figures for "anything from the Lantern program." He spelled it right.'],
   hold1:['Do it the hard way','A second job. The car sold. A payment plan with a man named Gary who calls you "chief."'],
   slip1:['Sell the statue','You meet the buyer in a Denny\'s. He wears gloves to eat pancakes.','The money is real. It\'s in your hand.'],
   b2hold:['The collector writes again. He heard you have access. He offers more.'],b2slip:['The collector writes again. He wants more. He knows your home address.'],
   b2:[['COLLECTOR','Not threatening. Just a fan. Big fan. Of your front door.']],
   hold2:['Tell Big Hat',['BIG HAT','Put a bow on this.'],'By morning the collector has vanished from the internet. All of it. Even his Yelp reviews.'],
   slip2:['Sell him one more thing','The bill is paid off.','{B} cries with relief in a parking lot. You hold {B.them} and you don\'t feel anything at all.'],
   good:['A kitchen table. A laptop. A spreadsheet called BROKE BUT ALIVE.','You and {B} eat cereal for dinner and laugh.','It isn\'t paid off. It isn\'t close. You\'re not alone with it.'],
   bad:['{B} finds the collector\'s texts.','{B.They} {B:doesn\'t|don\'t} yell. {B.They} {B:puts|put} the money on the counter in an envelope, every dollar, and {B:leaves|leave}.'],
   shield:['You stop checking your bank balance.','{B} stops asking.','It\'s quieter. That\'s not the same thing.'],
   perk:'money',badBond:1},
  'Redemption':{
   b1:['A letter at your door. No stamp. It\'s from Carla Dunmore.','Years ago you left Carla behind on the worst night of both your lives. The fire at the Dunmore place.','You got out a window. You didn\'t go back.',
    'Carla has burn scars and a diner now.',['LETTER','I know where you work. Not that work. The other one. Come eat. I won\'t spit in it.']],
   hold1:['Go to the diner','You go. She seats you herself. She doesn\'t spit in it.','You can\'t taste it anyway.'],
   slip1:['Don\'t. Change the locks.','You change the locks. You change them again.','Relief, like ice on a burn.'],
   b2hold:['You\'ve eaten at Carla\'s four times. Nobody has said the word "fire."'],b2slip:['Carla came to you. She\'s sitting in her car outside your building.'],
   b2:['Carla doesn\'t want an apology.','Her son, Eli, has started asking about the fire. She told him a kinder story.','She wants you to tell him the true one. With {B} there.',
    ['CARLA','You need a witness that you said it.'],['CARLA','I\'m not forgiving you. I\'m just tired of carrying both halves.']],
   hold2:['Tell Eli the truth','All of it. The window. The not going back.','Eli doesn\'t say anything. {B} holds your hand under the table.'],
   slip2:['Tell the better version','Smoke. Confusion. Nobody\'s fault.','Eli shakes your hand.'],
   good:['Carla\'s diner, a Tuesday. She refills your coffee without asking.','Eli is doing homework in a booth.',['CARLA','Pie\'s on the house. Coffee you\'re paying for.'],'That\'s the closest thing to grace you\'ll get in this life. It\'s enough.'],
   bad:['Eli finds the fire report online.','{B} was there for the better version.','Now two people know what you are.'],
   shield:['You never go back to Carla\'s.','You drive past it once, at night. The OPEN sign is on.','You keep driving.'],
   perk:'redeem',badBond:1,dis:'depression'}
 },
 // ---- personal arcs, season 2 (Dec 22, 2026): the same shape as season 1's, plus b2after (a line after beat 2 that
 // follows the beat 1 choice), acct (the box an account hears, garbled: 'g'), cameo (Faith's beat 1 Hold), tired (the
 // beat whose Hold starts the next case Exhausted) and fam (a family arc: only family Bonds star)
 arcs2:{
  'Protect the innocent':{
   b1:['2 a.m. Somebody\'s sitting at the bus stop on your street. Work jacket. Pressed slacks. A lunch pail on his knees.','Ernesto Ocampo, eighty-three, from the yellow house on the corner.',
    ['ERNESTO','You\'re early too. Good. Foreman counts.'],'He\'s waiting for the 6:10 to the plant.','The plant closed in 1994.',
    ['ERNESTO','My wife packed bologna. Again. Thirty years of bologna. Don\'t tell her.'],'His wife died in 2011. You were at the funeral. So was he.'],
   hold1:['Walk him home. Call his daughter.','You walk him home. You call Marisol Ocampo in Phoenix, at two in the morning.','She cries. Then she gets angry. Then she asks if he had his coat.','He had his coat.'],
   slip1:['Wait for the bus with him','You sit.','"Bus is late, Ernesto." "Bus is always late."','You split the bologna. At 3:30 he decides to call in sick, and walks home happy.'],
   b2hold:['Marisol thanks you for calling.','Ernesto hasn\'t said a word to you since.'],
   b2slip:['Ernesto\'s been at the bus stop four nights this month. Marisol doesn\'t know.','He thinks you drive the 6:10.'],
   b2:['Marisol is in town with brochures. Sunrise Gardens. Memory care. A nice one.','Ernesto catches your sleeve on the porch.',
    ['ERNESTO','They want to put me somewhere with a puzzle table. I don\'t like puzzles. I like work.'],['ERNESTO','Tell her I\'m fine. She\'ll believe you. You got a work face.'],
    ['B','You can\'t be his whole night shift, {A}.']],
   acct:['ERNESTO','Thanks for the lift, {A}.','g'],
   hold2:['Tell Marisol everything','The nights. The bus stop. The bologna.','You help her pack him. He holds the lunch pail on his lap the whole drive.'],
   slip2:['Cover for him','You keep walking him home. You tell Marisol he\'s doing great.',['ERNESTO','Night, {A}. You\'re a good kid.'],'He says your name. For once he gets it right.'],
   good:['Sunrise Gardens, a Saturday.','Ernesto has talked the staff into letting him sweep the parking lot. Every morning. 6:10 sharp. He has a lunch pail.',
    ['ERNESTO','Foreman\'s a woman now. Tough. I like her.'],'He doesn\'t know your name.','He knows you\'re the one who sits with him. That\'s a name.'],
   bad:['The bus stop is empty.','The police found him on the shoulder of the state highway, in the cold, walking toward a plant that isn\'t there.','He\'s alive. He doesn\'t remember you, or Marisol, or bologna.','You check the bus stop every night now. Nobody\'s ever there.','You check anyway.'],
   shield:['The bus stop is empty at 2 a.m.','You don\'t ask where he went.','You check it every night anyway.'],
   perk:'walk',dis:'depression'},
  'Find the truth':{adult:1,b1:['{B} is cleaning out the hall closet and finds a photo.','You, at a Christmas party. Somebody\'s living room. A tinsel tree. You\'re wearing a paper crown and laughing.','December 2014, on the back, in pen.','You\'ve never been in that house. You don\'t remember that Christmas at all.',['A','Where is this?'],['B','That\'s... that\'s nowhere. Throw it out. It\'s a bad picture of you.'],'It isn\'t. It\'s the best picture of you anyone\'s ever taken.','You look like somebody else.'],hold1:['Ask {B} straight','You ask. {B} says {B.they}\'ll tell you.',['B','Not tonight.'],'Not tonight takes a while.'],slip1:['Run the address','Agency access. The house in the background. Two minutes.','It\'s a county group home. In December 2014 it had a resident under a name that isn\'t yours.','With your date of birth.'],b2hold:['{B} sits you down on a Sunday. {B.They} brought the photo.'],b2slip:['You put the printout on the kitchen table. {B} looks at it a long time.'],b2:['December 2014. You had a bad week nobody talks about. Three days missing.','Then nine days in a county psych hold.','{B} signed you in under a cousin\'s name, so it wouldn\'t follow you. Not onto a record. Not onto a job.','You spent Christmas there.',['B','You kept telling them your name was wrong. They wrote it down. "Patient states their name is wrong."'],['B','I gave them a different one. Seemed like what you wanted.']],acct:['B','You were so scared, {A}. You kept saying it like you were checking.','g'],hold2:['Go get the file with {B}','The two of you, at a records window, the slow way.','Forms. A number. Plastic chairs. {B} holds the number.'],slip2:['Throw the file on the table','The file you pulled. You slap it down.','You were right. Being right feels like a hot shower.'],good:['A records office parking lot.','You read your own intake sheet with {B}\'s hand on your back.','In the margin, a nurse wrote: "Laughed at Christmas. Wore a paper crown. Good day."','You don\'t remember it. Somebody did.','That\'s what the truth is for, sometimes.'],bad:['{B}\'s side of the closet is empty.','A note on the shelf, in {B.their} handwriting.','"You wanted the file. Here\'s the file."','It\'s the photo.'],shield:['You put the photo face down in a drawer.','You never ask about that Christmas.','{B} stops looking you in the eye. You don\'t ask about that either.'],perk:'readroom',badBond:1},
  'Family':{fam:1,b1:['Somebody in the family is getting married, and you\'re giving the toast.','The rehearsal dinner. The whole table knows what you do for a living.','You sell commercial insurance. You\'ve told that lie so long your aunt mails you articles about hail.',['AUNT CORA','Tell the one about the bowling alley claim. The one with the goat.'],'There was no goat. You made up the goat four Thanksgivings ago.','The goat has a name now.'],hold1:['Tell them something closer','"I can\'t talk about my work. It isn\'t insurance. I\'m sorry."','The table goes quiet.','{B} squeezes your knee under it.'],slip1:['Tell the goat story','It kills. Aunt Cora cries laughing.','For one night you\'re the person they think you are.'],b2hold:['Since the rehearsal dinner, half the family looks at you like you might be a spy.'],b2slip:['The wedding day. The goat came up twice at the ceremony.'],b2:['Between the vows and the toast, your phone buzzes. Big Hat.',['BIG HAT','A case. Tonight. Now.'],['BIG HAT','I know where you are. I\'m sorry. I\'m not that sorry.']],b2after:{hold:[['COUSIN TERRY','So have you killed a man? You can tell me. I\'m family.'],'He asks it over shrimp.']},acct:['AUNT CORA','There\'s our {A}! Come here, let me look at you.','g'],hold2:['Stay for the toast','You give it. Then you drive all night.','You\'ll be running on gas station coffee when the case starts.'],slip2:['Go now. Text the toast.','You\'re on the highway before the cake. {B} reads your toast out loud for you.','You\'re where you\'re useful.'],good:['The wedding video, on a laptop at the kitchen table.','There\'s you: "I\'m not good at being here. I\'m here."','Then the goat story, true this time. There was no goat. The whole room laughs harder.','Aunt Cora calls it the best toast of the year.','It\'s November. There\'s been one wedding.'],bad:['The wedding album comes in the mail.','You aren\'t in any of the pictures. Not the group shot. Not the dance floor.','The photographer swears you were never in frame.','{B} looks at the album, then at you, and puts it on a high shelf.'],shield:['You miss the wedding.','The album comes anyway.','You don\'t open it.'],perk:'plusone',badBond:1,dis:'sleep',tired:2},
  'Faith':{b1:['{B}\'s church has a problem it won\'t call a problem.','Sister Ruby Thibodeaux, seventy, has spoken in tongues every Sunday for forty years.','Since winter, her tongues have had words in them.',['PASTOR GENE','You work for the government. Would you sit with her?'],['PASTOR GENE','It\'s probably nothing. It\'s probably the Spirit. It\'s probably a stroke. I\'d like it to be one of those three.'],'Ruby\'s kitchen. She makes coffee, sits, and closes her eyes.',['RUBY','Along the shore the cloud waves break.'],'You understand it. That\'s the worst part.','You\'d rather it was gibberish.'],hold1:['Listen with her, all the way through','You stay till she stops. Three hours.','You hold her hand while she shakes.'],cameo:['Through the kitchen window, out by the clothesline, someone stands in yellow rags, like a costume left out in the sun. Their face is too smooth.','You look again. Sheets. Just sheets.'],cameoTall:['Through the kitchen window, out by the clothesline, a tall man in an old coat stands with a ledger under his arm. His eyes are closed.','You look again. Sheets. Just sheets.'],slip1:['Tell Pastor Gene it\'s gibberish','He\'s so relieved he hugs you.','He smells like Old Spice and church coffee. It\'s nice, being a relief.'],b2hold:['Ruby calls you every Sunday night now. Mostly about her tomatoes.'],b2slip:['Pastor Gene sends a thank-you card. Ruby doesn\'t.'],b2:['Ruby wants to be baptized again. In the river. Sunday.',['RUBY','To wash out whatever\'s in my mouth.'],['RUBY','I\'ve been saved once. Figured I\'d get a second opinion.'],'{B} is in the choir that\'ll be singing on the bank.',['RUBY','Stand in the water with me. Nobody else will.']],acct:['RUBY','You\'re a good soul, {A}. Don\'t let anybody tell you different.','g'],hold2:['Stand in the river with her','Cold to the waist. The pastor\'s hand on her back. Yours on her arm.','She counts to three. She goes under on two.'],slip2:['Stay on the bank','You sing with {B}. You\'re not good.','It\'s warm on the bank. That\'s the point of the bank.'],good:['Ruby comes up out of the river saying the Lord\'s Prayer.','In her own voice. Wrong in the middle, the way she\'s always said it wrong.','The choir loses the key laughing.','Whatever you believe, or don\'t, you believe in that.'],bad:['Ruby comes up out of the river singing.','The words are the same as in her kitchen.','On the second verse, the bank picks it up. {B} too.','Afterward {B} doesn\'t remember singing.','{B.They} {B:is|are} sure you\'re the one acting strange.'],shield:['You don\'t go to the river on Sunday.','You hear about it anyway. Everybody hears about it.','You keep the radio on at night now. Loud.'],perk:'sanct',dis:'paranoia'},
  'Revenge':{adult:1,b1:['You walk into Brandt Hardware. Your dad built it. He ran it thirty-one years.','Behind the counter: cousin Gil.','Gil took the store over after the funeral, with paperwork nobody ever got to read.','He\'s wearing Dad\'s watch.','He\'s telling a customer Dad\'s story about the flood of \'93. As his own.',['GIL','...and I said, "Earl, that\'s not a canoe, that\'s a door." Hey! Look who it is.'],'Dad said that. Dad said "Earl."','Gil\'s never met an Earl in his life.'],hold1:['Buy wood screws and leave','One box of wood screws. You pay cash.','Gil gives you the family discount. You let him.'],slip1:['Take the watch back','In the parking lot.','He gives it up faster than you\'d like.','It\'s warm from his wrist, and it\'s yours.'],b2hold:['Brandt Hardware has a CLEARANCE banner up. It\'s been up since spring.'],b2slip:['Brandt Hardware has a CLEARANCE banner up. You wind the watch every morning.'],b2:['The store\'s going under. Gil\'s wife left.','He calls you from Dad\'s grave, drunk, on a Tuesday afternoon. Nobody else will come get him.',['GIL','I didn\'t steal it. I just. I wanted to be him a little.'],['GIL','You ever want to be somebody a little?'],['B','You can kick a man when he\'s down. People do it. It\'s not hard.']],b2after:{slip:['He rubs his bare wrist the whole time.']},acct:['GIL','You got your dad\'s chin, {A}. Anybody ever tell you that?','g'],hold2:['Tell him the stories right','Every one he got wrong. On the grass, till it\'s dark.','Earl was the mailman. The door was a canoe after all. Dad never let it go.'],slip2:['Let it go under','One call to the bank\'s auditor, with what you know about the books.','Justice tastes like a cold beer.'],good:['The store, a Saturday. You and Gil, restocking the paint aisle.','Gil tells a kid the flood story.',['GIL','My uncle Ray said it. Best man I ever knew.'],'You\'re wearing the watch.','It runs four minutes fast. It always did. Dad liked being early.'],bad:['The BRANDT HARDWARE sign comes down off the building, onto a flatbed.','You watch from across the street, wearing the watch.','It\'s stopped. Nobody wound it.'],shield:['You drive past Brandt Hardware.','You don\'t go in.','You hear it closed. You don\'t ask when.'],perk:'settle',dis:'sleep'},
  'Duty':{b1:['Big Hat hands you an envelope.','Inside: a cover story for a dead agent from another unit. Field name LOCKSMITH. Real name Tomas Kask.','"Training accident, Fort Leonard Wood."','Your job: deliver it to his mother. In person. In Duluth.',['BIG HAT','You read it, you say it, you leave.'],['BIG HAT','Somebody did it for every one of us that\'s on that plaque.'],'Mrs. Kask pours you coffee before you say a word.',['MRS. KASK','He never trained for anything in his life. He was a locksmith.'],'She knows. She wants to see if you\'ll say it anyway.'],hold1:['Say it as written','Every word.','She thanks you, and closes the door gently.'],slip1:['Tell her one true thing','"He was good at his job. He saved people."','Her face does something you\'ll keep.'],b2hold:['Mrs. Kask hasn\'t called. You keep thinking she will.'],b2slip:['Mrs. Kask sends a card. "Thank you for the true thing."'],b2:['Mrs. Kask has written to her congressman.','Big Hat calls. On a Sunday.',['BIG HAT','She\'s askin\' the right questions to the wrong people.'],['BIG HAT','Fix it, or I let upstairs fix it.'],['BIG HAT','You don\'t want upstairs fixin\' a mom.']],acct:['MRS. KASK','More coffee, {A}? You look like you need it.','g'],hold2:['Go back to Duluth','You keep the secret.','You bring her something that isn\'t a lie: his field kit\'s lantern pin. Signed out under your name.'],slip2:['Let upstairs handle it','Big Hat doesn\'t say how.','You sleep like a cop on a Sunday.'],good:['Mrs. Kask\'s porch, February. She\'s wearing the pin on her coat.',['MRS. KASK','Was he good at it?'],['A','He was.'],['MRS. KASK','Then I don\'t need the rest. Come back for coffee.'],'You will. Every February.','It\'s in your calendar as "Locksmith."'],bad:['Mrs. Kask isn\'t on the news. Then her house is for sale.','Nobody at the realtor\'s office will say where she went.','Your envelope comes back to you in interoffice mail. Unopened.','Stamped FILED.'],shield:['You never go to Duluth.','Somebody else does.','The envelope comes back to you in interoffice mail. Stamped FILED.'],perk:'chain',dis:'ptsd'},
  'Curiosity':{adult:1,b1:['{B} comes home from an estate sale with a box of old books. A dollar for the box.','At the bottom, a thin one, bound in faded yellow cloth. No title on the spine.','A play. The printer\'s mark is French. 1895.',['B','Smells like a church basement. I love it. You can have it.'],'You read the first act on the couch.','A costume drama about a royal family on a lake. It\'s boring. It\'s beautiful.','It\'s the best thing you\'ve ever read.','Afterward you can\'t say a single line of it out loud.'],hold1:['Close it at the end of Act One','You put it on the high shelf.','You don\'t look at the high shelf for a while.'],slip1:['Turn the page','Just to see.','The first line of Act Two is the most interesting sentence you\'ve ever read.','You don\'t remember it.'],b2hold:['The book\'s still on the high shelf. It\'s moved. Just a little.'],b2slip:['You\'ve read the first page of Act Two eleven times. You still can\'t remember it.'],b2:['{B} has been reading it too.','{B.They}\'ve started saying things at dinner that aren\'t {B.theirs}.',['B','Pass the salt.'],['B','...Did you ever notice the suns set behind the lake?']],b2after:{slip:['{B} has dog-eared a page in Act Two.','{B.They} won\'t say which.']},acct:['B','Your turn to do the dishes, {A}.','g'],hold2:['Take it from {B} and burn it','In the fire pit, both of you, at midnight. Unfinished.','The cloth takes a long time to catch. Then it goes all at once.'],slip2:['Finish it together','In bed. One act each, out loud.','You finally have something to talk about.'],good:['Ashes in the fire pit. A cold morning.',['B','What was that book, anyway?'],['A','Nothing. A play.'],'You\'ll never be sure that\'s a lie.','That\'s what being sure costs, sometimes.'],bad:['Neither of you can remember the title of anything anymore.','Not songs. Not movies. Not the street you live on.','{B} calls the dog by a name that isn\'t the dog\'s.','The dog comes.'],shield:['You throw the book out in somebody else\'s trash.','It\'s on the high shelf the next morning.','You stop looking at the high shelf.'],perk:'footnote',dis:'phobia',phobia:'masks'},
  'Money':{adult:1,b1:['A letter from the retirement plan at your old job. From before Black Lantern.','It thanks you for your patience.','It confirms the death benefit was paid in full, two years ago, to the beneficiary on file: {B}.','Thirty-eight thousand dollars.','Black Lantern\'s paperwork, it turns out, made you legally dead to your old employer.','You are, on paper, dead. {B} is, on paper, thirty-eight thousand dollars sadder.','Your checking account has six hundred and four.'],hold1:['Ask {B} about it','Gently. Over dinner.','{B} goes very still.'],slip1:['Check {B}\'s bank','Agency access. Two minutes. Nobody knows.','The money\'s still there. All of it.'],b2hold:['{B} has been very nice to you since dinner. Suspiciously nice.'],b2slip:['{B} hasn\'t touched a cent. You know because you checked again.'],b2:['{B} never touched it.','It\'s in an envelope. In cash. In the freezer, behind the peas.',['B','It\'s your funeral money. They sent it, so you\'re gonna die.'],['B','I\'m not spending your funeral on a roof.'],['B','When it happens I\'m getting you a good one. Open bar.']],acct:['B','Eat something, {A}. You\'re all bones.','g'],hold2:['Leave it in the freezer','The envelope goes back behind the peas.','{B} puts a bag of corn in front of it. For security.'],slip2:['Take it and pay off the debt','The card. The car. The back taxes. Gone.','For the first time in years you can breathe at the mailbox.'],good:['A new joint account at the credit union. Nickname: FUNERAL (DON\'T).','{B} puts in twenty dollars a month. So do you.','It\'s the most romantic thing either of you has ever done.','Neither of you will say that.'],bad:['The freezer envelope is gone. So is {B}.','A note on the fridge.','"You\'ve been dead to me for two years. Turns out I was practicing."'],shield:['You throw the letter out unopened the second time it comes.','{B} never mentions the freezer.','Neither do you.'],perk:'petty',badBond:1},
  'Redemption':{b1:['Years ago, at your old job, the worst night of it.','A coworker named Marcus Bell carried a family out. Then he went back in.','He didn\'t come out.','The local paper got it wrong. It called you the hero. You have a plaque.','You let the paper be wrong.','Now Marcus\'s daughter writes to you. Keisha. Twenty-four.',['LETTER','I read the article. I want to know about my dad\'s last night. From the person who was there.'],['LETTER','Mom never talks about it. You\'re the only one in the article.'],'You\'ve told it the paper\'s way so long it comes out that way in your head too.'],hold1:['Meet her','A Starbucks halfway between.','She has his eyebrows. You tell her about his terrible jokes. That part\'s true.'],slip1:['Send a nice email and the article','You send it. It\'s a good email.','She writes back "thank you" with three exclamation points.'],b2hold:['You and Keisha get coffee every couple of weeks now. She orders the same thing he did.'],b2slip:['Keisha forwards your email to her whole family. Two of them write back to say thank you.'],b2:['A local station wants a segment. "Where are they now?" The hero, ten years on.','Keisha will be in it. She asked for it.',['PRODUCER','Just tell it the way you always do. People love the part where you go back in.'],['B','You going to say it on TV? Because if you don\'t, you\'re never going to say it.']],acct:['KEISHA','My dad would\'ve liked you, {A}.','g'],hold2:['Tell the truth on camera','Marcus went back in. You didn\'t.','The producer stops writing. Keisha doesn\'t look away.'],slip2:['Tell it the old way','It plays beautifully.','Keisha hugs you on camera.'],good:['Keisha\'s apartment.','The plaque is on her wall now, next to her dad\'s photo.','A strip of masking tape over your name. MARCUS, in Sharpie.',['KEISHA','You can visit it.'],'You do. You bring donuts.','You\'re not forgiven. You\'re invited. It\'s better.'],bad:['The segment airs.','Under the video online, a comment from an account with no picture.','"my dad went back in. you didnt. i was there."','It\'s from Keisha\'s mother.','It has four thousand likes.'],shield:['You don\'t answer the letter.','Keisha doesn\'t write again.','The plaque stays on your wall. You hang a calendar over it.'],perk:'makeright',dis:'depression'}
 },
 // ---- Season 2's home touches (Dec 22, 2026): two more Close scenes per Bond type and three more Back to Nature
 // scenes from Season 2 on; the season's touch (one box a break, by how far the season is), a name that isn't yours
 // (the Bond's first line, garbled), the accounts' box and the one who walked out on the water (homeTouch below)
 fr2:{partner:[['{B} has started a puzzle on the dining table. Two thousand pieces. A lake at sunset.',['B','Don\'t touch the sky. I sorted the sky.'],['A','It\'s all the same yellow.'],['B','That\'s why I sorted it.'],'You do the border together till one in the morning.','Neither of you mentions that the box has one sun on it and the table has two.'],['{B} washed the good sheets. The ones nobody\'s allowed to sit on in jeans.',['B','You smell like a hospital again.'],['A','Waiting room. Not the inside part.'],['B','Okay. Okay. Come here.'],'You fall asleep in the middle of a sentence. {B} finishes it for you, out loud, to the ceiling.','It\'s what you were going to say.']],kid:[['{B} is doing a school project on the solar system. Styrofoam balls, a coat hanger, glitter glue.',['B','Mrs. Petty says we only get one sun.'],['A','Mrs. Petty\'s right.'],['B','I put two. One\'s for backup.'],'You help hang Saturn. You leave the backup sun up. It isn\'t hurting anybody.'],['{B} wants to play restaurant. You\'re the customer. {B} is the waiter, the chef and a very strict manager.',['B','Sir. You can\'t have dessert first. It\'s the rules.'],['A','Whose rules?'],['B','The manager\'s. The manager is also me. I\'m mean.'],'You eat a plastic hamburger very slowly while {B} watches to make sure you chew. Five stars.']],parent:[['{B} has every photo album out on the kitchen table, sticky pages and all.',['B','I\'m writing names on the backs. While I still know them.'],['A','You know them.'],['B','Today I do. Who\'s this? With the perm?'],'It\'s you. You don\'t say. You write your own name on the back of yourself, in {B.their} good pen.'],['{B} wants the gutters cleaned. {B} could pay a kid. {B} wants you on the ladder.',['B','Your grandfather fell off that ladder in \'79.'],['A','Great. Thanks.'],['B','He was fine. He was drunk. You\'re not drunk. Go.'],'From the roof you can see three counties and a yellow kite stuck in the neighbor\'s oak.','It\'s been up there since spring. Nobody on this street has a kid.']],sibling:[['{B} drives you to the old high school. The gym\'s coming down.',['B','They\'re auctioning the bleachers. I want the row where you threw up at homecoming.'],['A','That was you.'],['B','That\'s not how Mom tells it.'],'You buy row F for forty dollars. It\'s in {B.their} garage now. Sometimes you both sit on it.'],['{B} found the camcorder tapes from when you were kids, and a man in a strip mall who converts them.','On the laptop: you, eight, in a bath-towel cape, announcing a play you wrote. {B} is the dragon.',['B','You never gave me a line.'],['A','Dragons don\'t talk.'],['B','This one had stuff to say.'],'You watch it twice. The second time, {B} says the dragon\'s lines out loud. They\'re pretty good.']],friend:[['Karaoke night. {B} signed you both up without asking, for a power ballad, as a duet.',['B','You take the high part.'],['A','There\'s no low part.'],['B','Then you\'re carrying us.'],'You don\'t hit one note. The bar stands up for you anyway. Mostly the bartender.'],['{B} is moving two towns over and owns more books than anybody who says they don\'t read.',['B','Careful, that\'s the cookbooks. I don\'t cook. They\'re sentimental.'],'Forty boxes, three flights. {B} pays in pizza and a hug that goes on a while.',['B','You look tired. Not regular tired.'],['A','Stairs.'],['B','Sure. Stairs.']]],ex:[['{B} calls because the dog you used to share is turning twelve, and the dog would want you there.',['B','It\'s not a party. It\'s a cake. It\'s a dog cake.'],'It\'s peanut butter and pumpkin. The dog eats half of it off your shoe.',['B','It\'s good you came. For the dog.'],['A','For the dog.']],['{B} needs a ride to the airport at five in the morning. Everybody else {B} knows said no.',['B','You were always good at five in the morning. It was the other hours.'],'At departures {B} gets out, then knocks on your window.',['B','You still say "drive safe" in your sleep?'],['A','I don\'t know. Nobody\'s there to hear it.'],'{B} nods like that\'s an answer. Maybe it is.']],coworker:[['{B} has organized a retirement party for somebody in accounting nobody\'s ever met. You go for the sheet cake.',['B','Sign the card. Write something personal.'],['A','I don\'t know her.'],['B','Nobody does. Write "We\'ll miss your energy."'],'Forty signatures. Forty "your energy." She cries reading it. You think she means it.'],['{B} sends a screenshot of the daily word game you two have been doing by text since spring.','Today\'s answer is a word neither of you has ever seen.',['B','Is that even English?'],['A','Look it up.'],['B','I did. Nothing. Not even the weird dictionary.'],'The next day it\'s a normal word again. CRANE. You both get it in two. Neither of you brings up the other one.']],mentor:[['{B} is teaching you to fly-fish in a river that\'s mostly rocks.',['B','It\'s not about the fish. It\'s about the waiting. Then it\'s about the fish.'],'You catch a boot. {B} says it counts.',['B','Write it in the log. Date, place, boot.'],'The log goes back forty years in {B.their} handwriting. Lots of boots.'],['{B} hands you a stack of old notebooks. Field notes, lecture notes, grocery lists.',['B','For when I\'m gone. Don\'t make a face. Everybody\'s going.'],['A','Not soon.'],['B','Soon is a word for people with calendars. Read the green one first.'],'The green one is all about you. Your first year. Every mistake, and next to each one: "Good."']]},
 nature2:[['A fishing pier at dusk. Sun in the sky, sun on the water, and a little off to the side, another one.','An old man two rods down says "Sundog," packs up his bucket and leaves early.'],['A state park in the off-season. The visitor center has a diorama: a stuffed lynx, a stuffed owl, a fake stone.','The little plaque under them is in a language you can almost read. You read it twice. You almost can.'],['You lie in a field all afternoon and watch clouds. One looks exactly like a crown.','Then like a person. Then like a crown again. You go home a little early.']],
 s2touch:{early:[['On the drive home, a playbill stapled to a telephone pole. The rain\'s taken the title.','It\'s still up next week. Nobody in town is putting on a play.'],['Your mail has a flyer in it: AUDITIONS. No theater, no date, no address.','Just AUDITIONS, and the name of your street.'],['The car radio plays a song you almost know. At home you hum it doing the dishes.','You hum it for three days. You never get past the second line.'],['The light over your kitchen sink has gone yellow. You change the bulb.','New bulb, same yellow.']],middle:[['Somebody\'s chalked a sign on the sidewalk outside your place. Kids, probably. It isn\'t a hopscotch.','It\'s gone by morning. Your shoes have chalk on them.'],['You catch yourself answering a phone that didn\'t ring.','You say "Yes. Yes. I know my lines." Then you hang up and stand there.'],['A stranger in the cereal aisle stops you to say you were wonderful last night.','You were asleep last night. You\'re almost sure.'],['Your calendar has a Thursday circled. You don\'t use the calendar.','The circle\'s in yellow pencil. You don\'t own a yellow pencil.'],['There\'s a ticket stub in your coat pocket. ADMIT ONE.','You don\'t go to things.']],late:[['At a red light, the driver next to you is mouthing along to something.','It\'s the same words you were thinking. The light changes. Neither of you moves for a second.'],['You wake up standing in the kitchen, dressed to go out somewhere nice.','The clock says four. It\'s still dark. You get undressed slowly, like someone might be watching.'],['The sun goes down. Twenty minutes later it goes down again.','The second time, you\'re the only one on the street who looks up.'],['In the bathroom mirror, your face takes a second to arrive.'],['The neighbors\' kid asks what part you\'re playing.','You say "Me." The kid laughs like that\'s a good one.'],['A yellow rag is tied to your car\'s antenna. You cut it off and throw it out.','Next morning there\'s a new one, tied the same way. It\'s the knot you use.']],finale:{clean:'The light over the sink is white again. You didn\'t change the bulb.',costly:'Somewhere there\'s a beach. You can hear it in the shower. It sounds like somebody holding their breath for you.',worst:'The playbill\'s back on the telephone pole. The title\'s back too. You don\'t let yourself read it.'}},
 s2names:['Cassilda','Camilla','Ismay','Orrin','Valery','Sorel'],
 s2acct:[['You sign a receipt and stop halfway. Your own name looks like somebody else\'s handwriting.'],['At the gas station somebody says "Thank you, hon," and you look behind you for whoever she means.'],['You dream about a long table with place cards. Yours is there, spelled right.','Somebody\'s already sitting in your seat.'],['You practice your name in the car at a red light, like a word in another language.','The light changes. Somebody honks. You were doing so well.']],
 s2walked:[['Your hair still smells like lake water. You\'ve washed it four times.'],['You know how the last scene ends. You don\'t know how you know.','You won\'t say it out loud, even alone, even in the truck.'],['Your shoes are wet every morning. The floor around them is dry.']],
 arcGood:'The good ending. A perk: {p}.',arcCost:'{B} paid for it. {B} −{n}.',arcEnds:'{A}\'s story ends here for this season.',
 arcBondBad:'{B} is gone from {A}\'s life.',cameoH:'Someone by the clothesline',stand:['Sam','Toni','Lee','Jules','Pat','Robin']
};
const HW=BLS.HOMEW;

// ================= HELPERS =================
const HTYPE=r=>String(r||'Friend').toLowerCase();
const moodOf=(s,cha)=>s<=0?'broken':s>=cha*2/3?'close':s>=cha/3?'strained':'fraying';
const MOODCOL={close:PC.green,strained:PC.mus,fraying:PC.pump,broken:PC.pink};
const chaOf=a=>a.stats.CHA||10;
const nameOf=m=>m.name;
const bondsOf=a=>(a.bonds||[]).map((b,j)=>({b,j,s:Math.max(0,b.score??chaOf(a)),cha:chaOf(a)})).map(x=>Object.assign(x,{mood:moodOf(x.s,x.cha)}));
// a Bond's face: Storybook face parts, picked the first time the Bond appears, then kept (Parents and Mentors greyer)
function bondLook(b){
 if(!b.look){const old=/Parent|Mentor/.test(b.rel);b.look={skin:rnd(6),hair:rnd(7),hairC:old?5+rnd(2):rnd(5),eyes:rnd(3),eyeC:rnd(5),acc:old?pick([0,9,9,1,3]):b.rel==='Kid'?pick([0,0,7]):pick([0,0,3,7,8]),outfitC:rnd(7)}}
 return b.look}
// how a Bond's face is drawn: its saved parts, plus its age from its type (Parents and Mentors older, Kids the kid
// face; not saved, so Bonds saved before Part B age too) and plain clothes (a cardigan for the older ones)
const bondAgent=(a,b)=>{const old=/Parent|Mentor/.test(b.rel);return{prof:a.prof,look:Object.assign({},bondLook(b),{age:old?'old':b.rel==='Kid'?'kid':'',outfit:old?'cardigan':'plain'})}};
const bondFace=(a,b)=>{const x=bondAgent(a,b);return faceCanvas(x,'b'+JSON.stringify(x.look))};
const porCache={};
function faceCanvas(a,key){if(!porCache[key]){const c=document.createElement('canvas');B.drawPortrait(c,a,2,false);porCache[key]=c}return porCache[key]}
// sets who can speak in a scene, with their faces: the agent and each of their Bonds
function castFor(m,extra={}){
 Object.keys(XPOR).forEach(k=>delete XPOR[k]);
 const a=m.a,me=faceCanvas(a,'a'+JSON.stringify([a.prof,a.look]));XPOR[m.name.toUpperCase()]=c=>c.drawImage(me,0,0);
 (a.bonds||[]).forEach(b=>{const f=bondFace(a,b);XPOR[String(b.name).toUpperCase()]=c=>c.drawImage(f,0,0)});
 Object.entries(extra).forEach(([k,f])=>XPOR[k]=f);
}
// plays scene lines: 'A' the agent, 'B' the Bond, 'T' a Therapist, 'X' an arc stand-in; anyone else by name
async function hPlay(seq,m,o={}){
 const fo=Object.assign({A:m.name,B:o.B||'',B2:o.B2||'',T:o.T||'',X:o.X||'',M:o.M||'',D:o.D||'',SKILL:o.SKILL||''},o);
 // pronouns (Pronouns and body, Nov 23): the agent, and this agent's own Bonds by name (a stand-in nobody named reads as they)
 const bond=n=>(m.a.bonds||[]).find(b=>b&&b.name===n)||null;
 fo['A@']=m.a;['B','B2','X'].forEach(k=>{if(!((k+'@') in fo))fo[k+'@']=bond(fo[k])});
 for(const l of [].concat(seq||[])){
  if(Array.isArray(l)){const who=l[0]==='A'?m.name:l[0]==='B'?fo.B:l[0]==='T'?fo.T:l[0]==='X'?fo.X:l[0],g=l[0]==='B'&&fo.B&&touchGarble(m),t=fillT(l[1],fo);
   if(g)await say(String(who).toUpperCase(),g.to+'. '+t,{garble:true,from:g.from+'. '+t});else await say(String(who).toUpperCase(),t,{garble:l[2]==='g'})}
  else await say('',fillT(l,fo),{as:m.name.toUpperCase()});
  await touchExtra(m)}}
// Picks from a pool don't repeat (spec 008 part C; studio-bible/play.md). Each pool remembers what it played for the
// season, in bl.season.played under '<pool>|<whose memory>': per Bond (Fulfill Responsibilities), the whole party (Back
// to Nature, no owner) or per agent (the rest). A pick takes a scene that memory hasn't played; once all have, it starts
// over, never with the one that just played. Among those, it skips any another agent drew from the same pool this break
// (bl.season.playedNow), so two agents don't see the same scene side by side while another is left. A new season
// starts with neither (freshSeason). Returns the scene and its number.
const agentKey=a=>String(a&&(a.id||a.name)||'?');
const bondKey=(a,b)=>agentKey(a)+'/'+b.rel+'/'+b.name;
function poolPick(pool,owner,list){
 list=[].concat(list==null?[]:list);const n=list.length;if(n<2)return{i:0,s:list[0]};
 const s=loadSeason(),P=s.played,key=owner?pool+'|'+owner:pool,ok=i=>Number.isInteger(i)&&i>=0&&i<n;
 let seen=(Array.isArray(P[key])?P[key]:[]).filter(ok);const last=seen.length?seen[seen.length-1]:-1;
 if(new Set(seen).size>=n)seen=[];  // all played: start over
 const brk=`${G.case||''}#${s.closed|0}`,N=s.playedNow[pool]&&s.playedNow[pool].c===brk&&Array.isArray(s.playedNow[pool].i)?s.playedNow[pool]:{c:brk,i:[]};
 const all=[...Array(n).keys()],fresh=i=>!seen.includes(i)&&i!==last;
 const i=pick([all.filter(i=>fresh(i)&&!N.i.includes(i)),all.filter(fresh),all.filter(i=>i!==last)].find(t=>t.length));
 seen.push(i);P[key]=seen;N.i.push(i);s.playedNow[pool]=N;store.set(seasonKey(),s);
 return{i,s:list[i]}}
// SAN changes at home: gains never above the agent's starting SAN; losses can set off a Breaking Point
function sanUp(m,n){const b=m.san;m.san=Math.min(m.msan,m.san+n);return[b,m.san]}
async function sanDown(m,n){const b=m.san;m.san=Math.max(0,m.san-n);
 if(m.san<=0){await zeroSan(m);if(G.fs.recruit&&G.fs.recruit.length)await offerRecruit({late:true});homeMemorial()}
 else if(!m.noBP&&m.san<=m.bp)await breakingPoint(m,'helplessness');return[b,m.san]}
function homeMemorial(){const mem=store.get(B.key('memorial'),[]),s=loadSeason();if(Array.isArray(mem)){mem.forEach(x=>{if(x&&x.case===G.case&&!x.done){x.done=true;x.season=s.season|0||1;x.cases=x.cases|0}});store.set(B.key('memorial'),mem)}}
const rollWord=x=>x.crit?HW.crit:x.fumble?HW.fumble:x.ok?HW.pass:HW.fail;
const outKey=x=>x.crit?'crit':x.fumble?'fumble':x.ok?'ok':'fail';
// a Therapist in the party (not this agent) can run Therapy with their Empathy
const therapistFor=m=>live().filter(x=>x!==m&&x.a.prof==='therapist').sort((p,q)=>chanceOf(q,'Empathy')-chanceOf(p,'Empathy'))[0]||null;
const perkOf=(m,id)=>!!(m&&perkHas(m.a,id));
const perkHolder=id=>live().find(m=>perkOf(m,id))||null;

// ================= SABBATICAL WHILE AWAY (run once per closed case, from caseCounts) =================
// Each case the party closes while an agent is away: SAN +1d6 (up to max); a 40% roll cures one disorder (picked at
// the card in the home phase); every Serious lasting injury clears on the first case sat out (Lasting injuries).
function sabTick(){
 const R=B.S.roster||[],inParty=new Set(live().map(m=>m.a.id)),out=[];
 R.forEach(a=>{const S=a.sab;if(!S||!(S.left>0)||inParty.has(a.id))return;
  const c=a.cur=a.cur||{},max=(a.stats.POW|0)*5,from=c.san??max,g=roll(1,6);c.san=Math.min(max,from+g);
  if(!(S.sat|0)&&Array.isArray(a.inj))a.inj=a.inj.filter(x=>!(x.tier==='serious'&&!x.perm));
  S.sat=(S.sat|0)+1;S.left--;const cure=(c.dis||[]).length>0&&Math.random()<.4;
  out.push({id:a.id,g,from,to:c.san,cure,back:S.left<=0});
  if(cure&&!G.db){c.dis.splice(rnd(c.dis.length),1)}});  // no home phase to pick at (a Dev finish): one at random
 store.set(B.key('roster'),R);
 if(G.db){G.db.home=G.db.home||{stage:'away',i:0,b:0,picks:[]};G.db.home.away=out}
}

// ================= THE FLOW =================
async function runHome(){
 const D=G.db;if(!D.counted){caseCounts();checkpoint()}  // counted (and Sabbatical ticked) once, even if the game closes on the first away card
 const H=D.home=D.home||{stage:'away',i:0,b:0,picks:[]};if(!H.picks)H.picks=[];if(!H.stage)H.stage='away';
 G.mode='scene';G.scene='home';HS.card=null;setBg();hud.hidden=true;
 if(H.stage==='away'){for(const x of H.away||[])if(!x.shown){await awayCard(x);x.shown=1;checkpoint()}H.stage='back';checkpoint()}
 if(H.stage==='back'){for(const x of H.away||[])if(x.back&&!x.backDone){await backScreen(x);x.backDone=1;checkpoint()}H.stage='broken';checkpoint()}
 if(H.stage==='broken'){for(const m of live().slice())await brokenBonds(m);H.stage='beats';checkpoint()}
 if(H.stage==='beats'){while(H.b<party.length){const m=party[H.b];if(m&&!m.gone)await arcBeat(m);H.b++;checkpoint()}H.stage='pick';checkpoint()}
 if(H.stage==='pick'){while(H.i<party.length){const done=await homePick(H.i);if(done===false)continue;H.i++;checkpoint()}}
 HS.card=null;
}
const HS={card:null,bg:'home',night:false,dress:''};  // what the home backdrop shows: the result card over it, which backdrop (a Bond type or a place, home-art.js), night or not, and the 'broken' or 'arc' dressing
// sets the backdrop for the next scene; with no arguments, back to the agent's own living room
function setBg(k,night,dress){HS.bg=k||'home';HS.night=!!night;HS.dress=dress||''}

// ---- away on Sabbatical: one card per agent ----
async function awayCard(x){
 const a=(B.S.roster||[]).find(r=>r.id===x.id);if(!a)return;const m={name:firstName(a),a};
 setBg('sab');castFor({name:m.name,a});
 await hPlay(HT.sabEach,m);
 const rows=[{l:fillT(HW.sanUp,{a:x.from,b:x.to}),chip:StudioChip.die(6,x.g)}];
 if(x.cure){const ds=(a.cur.dis||[]);let d=x.cured?{k:x.cured}:null;
  // the cure is taken once: x.cured is checkpointed with it, so closing on this card never cures a second disorder
  if(!d){let i=0;if(ds.length>1){i=await choose(ds.map(d=>BLS.DISORDERS[d.k].name),{title:HW.cureQ});if(i<0)i=0}
   d=ds.splice(i,1)[0];store.set(B.key('roster'),B.S.roster);if(d){x.cured=d.k;checkpoint()}}
  if(d){rows.push({l:fillT(HW.cured,{d:BLS.DISORDERS[d.k].name}),chip:'40%'});await hPlay(HT.sabCure,m)}}
 HS.card={title:fillT(HW.awayT,{n:m.name.toUpperCase()}),sub:fillT(HW.sabTag,{k:a.sab&&a.sab.left>0?a.sab.left:0}),rows};
 await say('',x.back?HW.back:fillT(HW.sabTag,{k:a.sab.left}));HS.card=null;setBg();
}
const firstName=a=>(a.name||'Agent').split(' ')[0].slice(0,9);
// ---- coming back: the agent and the recruit who covered, side by side; the player picks who keeps the seat ----
async function backScreen(x){
 const R=B.S.roster||[],a=R.find(r=>r.id===x.id);if(!a)return;const cov=a.sab&&a.sab.cover,ri=party.findIndex(m=>m.a.id===cov);
 if(ri<0){delete a.sab;store.set(B.key('roster'),R);await say('',fillT(HW.backRoster,{n:firstName(a)}));return}
 const r=party[ri];
 const keep=await new Promise(res=>{SCR={kind:'home',v:'back',a,r,sel:0,hits:[],done:res};ban.hidden=true});
 if(keep===0){
  // the agent comes back into the recruit's seat; the recruit goes to the roster with everything they've earned
  const out=carry(r);const i=R.findIndex(y=>y.id===out.id);const cp=JSON.parse(JSON.stringify(out));if(i>=0)R[i]=cp;else R.unshift(cp);
  delete a.sab;const m=fillMember(member(a));gearOf(m);kitUp(m,false);party[ri]=m;
  castFor(m);await hPlay(HT.sabBack,m)}
 else delete a.sab;
 store.set(B.key('roster'),R);
}

// ---- Bonds at 0: the last scene, then the slot empties (a Bond breaking is a Severe helplessness horror) ----
async function brokenBonds(m){
 const a=m.a;bondFold(a);
 for(let j=(a.bonds||[]).length-1;j>=0;j--){const b=a.bonds[j];if((b.score|0)>0)continue;
  castFor(m);setBg(HTYPE(b.rel),true,'broken');await hPlay(((HT.fr[HTYPE(b.rel)]||HT.fr.friend).broken),m,{B:b.name});setBg();
  a.bonds.splice(j,1);await horror({tier:'severe',kind:'helplessness',label:fillT(HT.arcBondBad,{B:b.name,A:m.name})},{who:[m]})}
}

// ---- personal arc beats: after the 1st, 3rd and 5th case survived this season (Personal arcs) ----
// Each season brings its own set of arcs (Personal arcs). An arc remembers the season it started in, so one still running
// at a season change finishes with its own season's beats; a season whose set isn't in the game yet plays no beats, never
// an earlier season's again (bug sweep, Dec 3, 2026). Arcs from before this have no season: they began in Season 1.
// Season 2's set is HT.arcs2 (Dec 22, 2026). An arc from an earlier season that has finished leaves the slot (its perk
// stays, arcArchive) and this season's arc starts, counting from the case after the old one's finale.
const ARC_SETS={1:()=>HT.arcs,2:()=>HT.arcs2};
const seasonNow=()=>loadSeason().season|0||1;
const arcSet=n=>{const f=ARC_SETS[n|0||1];return f?f():null};
function arcOf(m){const a=m.a,main=(a.motives||[])[a.main|0];if(!main)return null;const now=seasonNow(),old=a.arc;
 if(old&&(old.season|0||1)<now){
  // an earlier season's arc that never began (an older save) is this season's now; one that finished leaves the slot
  if(!(old.beat>0)&&!old.over)a.arc={m:main,beat:0,ch:[],base:old.base|0,season:now};
  else if(old.beat>=3||old.over){arcArchive(a);a.arc={m:main,beat:0,ch:[],base:old.at&&!old.over?(old.base|0)+(old.at|0):a.sc|0,season:now}}}
 // a first arc counts from the season's start; a Main changed since starts its arc fresh, counting from the next case
 if(!a.arc)a.arc={m:main,beat:0,ch:[],base:0,season:now};else if(a.arc.m!==main&&!a.arc.over)a.arc={m:main,beat:0,ch:[],base:a.sc|0,season:seasonNow()};
 return a.arc.m===main?a.arc:null}
// who stars: the higher Bond (not broken); an arc that needs an adult skips a Kid; nobody fits: a stand-in
// From Season 2 on, the Bond who stars is the one chosen when beat 1 plays (arc.b1), while that Bond isn't broken; a
// family arc (A.fam) casts only family, and with no family Bond a stand-in relative carries it (Season 2 arcs, Shared rules).
const ARC_FAM=['Partner','Kid','Parent','Sibling'];
function arcCast(m,A){const a=m.a,s2=(a.arc.season|0)>=2;let bs=bondsOf(a).filter(x=>x.s>0&&!(A.adult&&x.b.rel==='Kid')&&!(A.fam&&!ARC_FAM.includes(x.b.rel))).sort((p,q)=>q.s-p.s);
 if(s2){const k=a.arc.b1&&bs.findIndex(x=>x.b.name===a.arc.b1);if(k>0)bs=[bs[k]].concat(bs.filter((x,j)=>j!==k));if(!a.arc.b1&&!(a.arc.beat>0)&&bs[0])a.arc.b1=bs[0].b.name}
 const b1=bs[0]?bs[0].b.name:(a.arc.stand=a.arc.stand||pick(HT.stand)),b2=bs[1]?bs[1].b.name:'';
 const par=bondsOf(a).find(x=>x.b.rel==='Parent'&&x.s>0);const X=A.parent?(par?par.b.name:(a.arc.standX=a.arc.standX||pick(HT.stand))):'';
 return{B:b1,B2:b2,X,bond:bs[0]?bs[0].b:null,par:par?par.b:null,'B@':bs[0]?bs[0].b:null,'B2@':bs[1]?bs[1].b:null,'X@':A.parent&&par?par.b:null}}
// A beat is due once the agent has survived 1, 3 and 5 cases of the arc. One beat plays per break, so an arc that fell
// behind (a Season 2 save from before Season 2's arcs were in the game) catches up one break at a time.
const arcDue=n=>[1,3,5].filter(x=>n>=x).length;
async function arcBeat(m){
 const a=m.a,arc=arcOf(m);if(!arc||arc.over||arc.beat>=3)return;
 const n=(a.sc|0)-(arc.base|0);if(arc.beat>=arcDue(n))return;
 const A=(arcSet(arc.season)||{})[arc.m];if(!A)return;arc.at=n;const cast=arcCast(m,A);castFor(m);setBg(cast.bond?HTYPE(cast.bond.rel):'home',true,'arc');
 if(arc.beat===0||arc.beat===1){
  const k=arc.beat===0?1:2;
  if(k===2)await hPlay(arc.ch[0]==='hold'?A.b2hold:A.b2slip,m,cast);
  await hPlay(A['b'+k],m,cast);
  if(k===2&&A.b2after)await hPlay(A.b2after[arc.ch[0]]||[],m,cast);  // a line that follows the beat 1 choice, after the beat
  if(k===2&&m.a.account&&A.acct)await hPlay([A.acct],m,cast);  // an account hears a name that isn't theirs, and it settles (Season 2, Accounts)
  const H=A['hold'+k],S=A['slip'+k];
  const i=await choose([fillT(H[0],cast),fillT(S[0],cast)],{title:arc.m.toUpperCase()});
  const c=i===1?'slip':'hold';arc.ch.push(c);arc.beat++;
  await hPlay((c==='hold'?H:S).slice(1),m,cast);
  if(c==='slip')arcSlip(m,arc,k);else await arcHold(m,arc,k,A,cast);
 }else await arcEnd(m,arc,A,cast);
 setBg();checkpoint();
}
// Slip always pays something right now (+1 SAN that night), and some carry a cost the arc names
function arcSlip(m,arc,k){sanUp(m,1);
 if(arc.m==='Protect the innocent'&&k===1)m.a.osNext=(m.a.osNext|0)+1;
 if(arc.m==='Faith'&&k===2)m.a.acct=1;
 if(arc.m==='Money'&&k===1){const s=loadSeason();s.hidden.push({k:'statue',case:'arc',who:m.a.name});store.set(seasonKey(),s)}}
// what a Hold costs or brings, where an arc names it (Season 2): the cameo at Faith's beat 1 (the agent's first sighting
// ever rolls SAN 0/1; after Season 1 ended worst, the tall man), and Family's beat 2 drive (the next case starts Exhausted)
async function arcHold(m,arc,k,A,cast){
 if(A.cameo&&k===1){const past=(loadSeason().past||[]).find(x=>x&&x.season===1),tall=past&&past.finale==='worst',key=tall?'sawTall':'sawTatters';
  await hPlay(tall?A.cameoTall:A.cameo,m,cast);
  if(!m.a[key]){m.a[key]=1;await horror({id:tall?'cameo:tall':'cameo:tatters',tier:'unsettling',kind:'unnatural',label:HT.cameoH},{who:[m]})}}
 if(A.tired===k)m.a.tiredNext=1}
async function arcEnd(m,arc,A,cast){
 arc.beat=3;const good=arc.ch.filter(c=>c==='hold').length>=1&&!(arc.ch[0]==='slip'&&arc.ch[1]==='slip');
 if(arc.m==='Duty'&&arc.ch[1]==='hold')m.a.osNext=(m.a.osNext|0)+1;
 if(good){await hPlay(A.good,m,cast);arc.end='good';arc.perk=A.perk;
  const P=HW.perks[A.perk];HS.card={title:arc.m.toUpperCase(),sub:'',rows:[{l:fillT(HW.perk,{p:P[0]}),chip:'★'},{l:P[1]}]};
  if(arc.ch.includes('slip')&&cast.bond){const b=cast.bond,n=Math.min(roll(1,4),Math.max(0,(b.score|0)-1));b.score-=n;HS.card.rows.push({l:fillT(HT.arcCost,{B:b.name,n})})}
  await say('',fillT(HT.arcGood,{p:P[0]}),{as:m.name.toUpperCase()});HS.card=null}
 else{await hPlay(A.bad,m,cast);arc.end='bad';await arcBad(m,A,cast)}
}
async function arcBad(m,A,cast){
 const bond=A.parent?cast.par:cast.bond;
 if(A.badBond&&bond){bond.score=0;await brokenBonds(m);return}
 const has=k=>(m.dis||[]).some(d=>d.k===k),k=[A.dis||'depression','sleep','depression','paranoia','ptsd'].find(x=>!has(x));if(!k)return;
 const s=k==='phobia'?A.phobia||'the dark':undefined;m.dis=m.dis||[];m.dis.push(s?{k,s}:{k});await say('',fillT(BLS.DISORDERS[k].gain,{n:m.name,s:s||''}),{as:m.name.toUpperCase()})}
// Season 2's Curiosity arc ending bad marks the agent for LANTERN 06 the way an account is marked, for that finale only;
// the finale reads it off the roster agent (the running arc, or the record of it once a later arc has started)
const readPast=a=>!!a&&[a.arc].concat(a.arcsDone||[]).some(x=>x&&(x.season|0)===2&&x.m==='Curiosity'&&x.end==='bad');
// Shield link (field.js calls it): giving up the Main at a Breaking Point plays the short bad finale; the arc is over
async function arcShield(m,mot){
 const a=m.a;
 // the Main given up in an agent's first case, before the arc's first beat (bug sweep, Dec 2): the arc starts here, so its bad ending still plays
 const o=a.arc;if(o&&(o.season|0||1)<seasonNow()){if(o.beat>=3||o.over)arcArchive(a);else if(!(o.beat>0))a.arc=null}  // an earlier season's arc that's done or never began: this season's is the one that ends
 if(!a.arc){if(!(arcSet(seasonNow())||{})[mot])return;a.arc={m:mot,beat:0,ch:[],base:0,season:seasonNow()}}
 if(a.arc.m!==mot||a.arc.beat>=3)return;const A=(arcSet(a.arc.season)||{})[mot];if(!A)return;
 const cast=arcCast(m,A);await hPlay(A.shield,m,cast);a.arc.beat=3;a.arc.end='bad';a.arc.over=1;await arcBad(m,A,cast);await say('',fillT(HT.arcEnds,{A:m.name}),{as:m.name.toUpperCase()})}

// ================= ONE AGENT'S PICK =================
// returns true when the agent has picked and their scene has played; false to show the list again
function homePick(i){return new Promise(res=>{const m=party[i];if(!m||m.gone){res(true);return}bondFold(m.a);setBg();
 SCR={kind:'home',v:'list',i,sel:0,top:0,hits:[],done:res};ban.hidden=true})}
// the nine rows for this agent, with odds, tags and why a row is greyed (Odds on home scenes)
function homeRows(m){
 const a=m.a,bs=bondsOf(a).filter(x=>x.s>0),payer=bs.some(x=>x.s>1),san=clamp(m.san,1,99),T=therapistFor(m),out=[];
 const untrained=Object.keys(B.SKILLS).filter(k=>skillVal(a,k)<=10);
 HW.rows.forEach(r=>{let dis='',odds='';
  if(r.k==='fr'){odds=`SAN ${san}%`;if(!bs.length)dis=HW.noBondAny}
  if(r.k==='nature'){odds=`SAN ${san}%`;if(!payer)dis=HW.noBond}
  if(r.k==='mot'){odds=`SAN ${san}%`}
  if(r.k==='therapy'){odds=T?`${T.name} ${Math.max(san,chanceOf(T,'Empathy'))}%`:`SAN ${san}%`}
  if(r.k==='train'){if(!untrained.length)dis=HW.noUntrained;else if(!payer)dis=HW.noBond}
  if(r.k==='use'&&!(m.dis||[]).some(d=>d.k==='addiction'))return;  // Use only shows with Addiction
  if(r.k==='bond'&&(a.bonds||[]).length>=2)dis=HW.noSlot;
  out.push(Object.assign({},r,{dis,odds}))});
 return out}
async function homeAct(m,r){
 const f={fr:actFR,nature:actNature,mot:actMot,therapy:actTherapy,skill:actSkill,train:actTrain,sab:actSab,use:actUse,bond:actBond}[r.k];
 if(!f)return false;HS.scene=homeTouches(m,r);try{return await f(m,r)}finally{HS.scene=null}}

// ---- Season 2's home touches (Season 2 additions in the story file; Dec 22, 2026) ----
// Each scene an agent picks may carry: the season's touch (one box a break, before the first scene's result card; at
// the finale's break, every agent's first scene gets the finale's line), a name that isn't theirs (the Bond's first
// line, once a break across the party, for an agent under 40 SAN or an account) and one box after the scene's first
// box (an account's, or instead the one who walked out on the water's, once a break for that agent). Never on
// Sabbatical. What has played this break is kept in the home checkpoint (G.db.home.tch).
const S2T=()=>seasonNow()===2;
function homeTouches(m,r){
 if(!S2T()||r.k==='sab'||!G.db||!G.db.home)return null;const H=G.db.home,T=H.tch=H.tch||{},key=agentKey(m.a);
 const lake=Object.assign({},arcTally().arc,G.case==='lantern-05'&&G.db.facts&&G.db.facts.arc||{}),walked=lake.lake==='walked'&&lake.walker===m.a.id;
 const extra=T['x'+key]?null:walked?'walked':m.a.account?'acct':null;
 return{m,key,extra,garb:!T.garbled&&(m.san<40||!!m.a.account)}}
// the box after the scene's first box: the account's, or the walker's (it stands in for the account's)
async function touchExtra(m){const S=HS.scene;if(!S||S.m!==m||!S.extra||S.done)return;S.done=1;G.db.home.tch['x'+S.key]=1;checkpoint();  // saved at once: a reload replays the scene, not this box
 const list=S.extra==='walked'?HT.s2walked:HT.s2acct;for(const l of poolPick('s2.'+S.extra,S.key,list).s)await say('',fillT(l,{A:m.name,'A@':m.a}),{as:m.name.toUpperCase()})}
// the Bond's first line, with a role's name for the agent's: it types garbled and settles to the agent's own name
function touchGarble(m){const S=HS.scene;if(!S||S.m!==m||!S.garb||G.db.home.tch.garbled)return null;G.db.home.tch.garbled=1;checkpoint();
 const role=poolPick('s2names','',HT.s2names).s;return{from:StudioShift.garble(role,role.length),to:m.name}}
// the season's touch, before the result card
async function touchSeason(m){const S=HS.scene;if(!S||S.m!==m)return;const T=G.db.home.tch,s=loadSeason();
 if(isFinaleCase(G.case)){if(T['f'+S.key])return;T['f'+S.key]=1;checkpoint();const F=HT.s2touch.finale;await say('',F[G.db.label]||F.clean,{as:m.name.toUpperCase()});return}
 if(T.touch)return;T.touch=1;checkpoint();
 const shut=s.cases&&s.cases[G.case]&&s.cases[G.case].state==='closed',n=(s.closed|0)+(shut||isAgencyId(s,G.case)?0:1),tier=n<=1?'early':n<=3?'middle':'late';
 await hPlay(poolPick('s2touch.'+tier,'',HT.s2touch[tier]).s,m)}

// ---- the Bond picker (mockup screen 2): WHO TO SEE? or WHO PAYS? ----
function pickBond(m,pay,r){return new Promise(res=>{const all=bondsOf(m.a).filter(x=>x.s>0);if(!all.length){res(null);return}
 const sel=Math.max(0,all.findIndex(x=>!pay||x.s>1));SCR={kind:'home',v:'bond',m,pay,r,sel,hits:[],done:res}})}

// ---- the scene's result card (mockup screen 4) and the closing box ----
async function result(m,choice,rows,line,o={}){
 await touchSeason(m);
 HS.card={title:`${HW.title} · ${m.name.toUpperCase()}`,sub:choice,rows,mood:o.mood||null};
 await hPlay([line].flat(),m,o);HS.card=null;
 if(o.bond&&(o.bond.score|0)<=0)await brokenBonds(m);  // a Bond at 0: its last scene right after the card
}
function sanRow(x,p,who){return{l:who?fillT(HW.empRoll,{t:who,p}):fillT(HW.sanRoll,{p}),chip:StudioChip.die(100,x.r),res:rollWord(x),col:x.ok?PC.gold:PC.pink}}
function moodChange(b,before,cha){const m0=moodOf(before,cha),m1=moodOf(b.score|0,cha);return m0===m1?null:{from:m0,to:m1,up:(b.score|0)>before}}

// ---- the nine choices ----
async function actFR(m,r){
 const x0=await pickBond(m,false,r);if(!x0)return false;const b=x0.b,cha=chaOf(m.a),before=b.score|0,mood=moodOf(before,cha);
 castFor(m);setBg(HTYPE(b.rel),mood!=='close');const o={B:b.name,bond:b};
 const T=HT.fr[HTYPE(b.rel)]?HTYPE(b.rel):'friend',more=mood==='close'&&seasonNow()>=2&&HT.fr2[T]||[];  // two more Close scenes from Season 2 on
 await hPlay(poolPick(`fr.${T}.${mood}`,bondKey(m.a,b),HT.fr[T][mood].concat(more)).s,m,o);
 const p=clamp(m.san,1,99),x=SR.pct(p),rows=[sanRow(x,p)];
 if(x.ok){const g=roll(1,6);b.score=Math.min(cha,before+g);rows.push({l:fillT(HW.bondUp,{b:b.name,x:before,y:b.score}),chip:StudioChip.die(6,g)});
  if(x.crit){const [s0,s1]=sanUp(m,1);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:'+1'})}}
 else if(x.fumble){const g=roll(1,4);b.score=Math.max(0,before-g);rows.push({l:fillT(HW.bondUp,{b:b.name,x:before,y:b.score}),chip:StudioChip.die(4,g)});const [s0,s1]=await sanDown(m,1);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:'−1'})}
 const O=HT.frOut[mood]||HT.frOut.close,line=x.ok?(x.crit?O.crit:O.ok):x.fumble?O.fumble:HT.frOut.fail;
 await result(m,r.name,rows,line,Object.assign(o,{mood:moodChange(b,before,cha)}));return true}
async function actNature(m,r){
 const x0=await pickBond(m,true,r);if(!x0)return false;const b=x0.b,cha=chaOf(m.a),before=b.score|0;
 castFor(m);setBg('nature');
 b.score=before-1;await hPlay(poolPick('nature','',seasonNow()>=2?HT.nature.concat(HT.nature2):HT.nature).s,m);  // three more from Season 2 on
await hPlay(HT.natureCost,m,{B:b.name});
 const p=clamp(m.san,1,99),x=SR.pct(p),rows=[{l:fillT(HW.bondUp,{b:b.name,x:before,y:b.score}),chip:'−1'},sanRow(x,p)];
 if(x.ok){const g=x.crit?4:roll(1,4),[s0,s1]=sanUp(m,g);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:x.crit?'+4':StudioChip.die(4,g)})}
 else if(x.fumble){const g=roll(1,4),[s0,s1]=await sanDown(m,g);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:StudioChip.die(4,g)})}
 const O=HT.natureOut;await result(m,r.name,rows,x.ok?(x.crit?O.crit:O.ok):x.fumble?O.fumble:O.fail,{mood:moodChange(b,before,cha),bond:b});return true}
async function actMot(m,r){
 const a=m.a,mots=a.motives||[],free=BLS.MOTIVES.filter(k=>!mots.includes(k));
 const opts=mots.map(k=>({label:fillT(HW.pursue,{m:k}),k:'p',m:k}));
 if(mots.length<2)opts.push({label:HW.replace,k:'r'});if(mots.length)opts.push({label:HW.swap,k:'s'});
 const c=await choose(opts,{cancel:true,title:HW.motT});if(c<0)return false;const o=opts[c];castFor(m);setBg(BLHA.motPlace(o.m||mots[a.main|0]),true);
 if(o.k==='p'){const pm=HT.pursue[o.m]?o.m:'Duty';await hPlay(poolPick('pursue.'+pm,agentKey(a),HT.pursue[pm]).s,m);const p=clamp(m.san,1,99),x=SR.pct(p),rows=[sanRow(x,p)];
  if(x.ok){const g=x.crit?2:roll(1,2),[s0,s1]=sanUp(m,g);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:x.crit?'+2':StudioChip.die(2,g)})}
  const O=HT.pursueOut;await result(m,r.name,rows,x.ok?(x.crit?O.crit:O.ok):O.fail);return true}
 let which=-1;
 if(o.k==='s'){which=await choose(mots,{cancel:true,title:HW.whichSwap});if(which<0)return false;
  if(which===(a.main|0)){const ok=await choose([HW.yes,HW.no],{cancel:true,sel:1,title:fillT(HW.swapSure,{n:m.name})});if(ok!==0)return false}}
 const n=await choose(free,{cancel:true,title:HW.newMot});if(n<0)return false;
 const wasMain=which>=0&&which===(a.main|0)||!mots.length;
 if(which>=0)mots[which]=free[n];else mots.push(free[n]);a.motives=mots;
 if(mots.length>1){const mi=await choose(mots,{title:HW.mainQ});a.main=mi<0?(a.main|0):mi}else a.main=0;
 setBg(BLHA.motPlace(free[n]),true);await hPlay(HT.newMot,m);
 // a new or swapped Main ends the old arc with no payoff; the new arc starts at beat 1 and counts from the next case
 if(wasMain||(a.arc&&a.arc.m!==mots[a.main])){if(a.arc&&a.arc.beat<3&&a.arc.m!==mots[a.main])await hPlay(HT.newMain,m);if(a.arc&&a.arc.beat>=3)arcArchive(a);a.arc={m:mots[a.main],beat:0,ch:[],base:a.sc|0,season:seasonNow()}}  // a finished arc's perk stays (arcsDone)
 await result(m,r.name,[{l:`${HW.newMot}: ${free[n]}`,chip:'✓'}],`[${free[n]}]`);return true}
async function actUse(m,r){
 castFor(m);setBg('use',true);const a=m.a;await hPlay(poolPick('use',agentKey(a),HT.use).s,m);
 const bs=bondsOf(a).filter(x=>x.s>0),x=bs.length?pick(bs):null,rows=[];
 if(x){const before=x.b.score|0,g=roll(1,4);x.b.score=Math.max(0,before-g);await hPlay(HT.useCost,m,{B:x.b.name});rows.push({l:fillT(HW.bondUp,{b:x.b.name,x:before,y:x.b.score}),chip:StudioChip.die(4,g)})}
 const [s0,s1]=await sanDown(m,1);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:'−1'});a.noWD=1;
 await result(m,r.name,rows,HW.rows.find(q=>q.k==='use').line,{bond:x&&x.b});return true}
async function actBond(m,r){
 const t=await choose(BLS.RELS,{cancel:true,title:HW.typeT});if(t<0)return false;
 const names=BLS.FIRST.slice().sort(()=>Math.random()-.5).slice(0,4),n=await choose([...names,HW.typeName],{cancel:true,title:HW.nameT});if(n<0)return false;
 let name=names[n];if(n===names.length){let v=null;try{v=window.prompt(HW.namePrompt,names[0])}catch(e){}name=String(v||names[0]).trim().slice(0,14)||names[0]}
 const pi=await choose(BLS.PRONOUNS,{cancel:true,title:BLS.PROW_UI.bondPro});if(pi<0)return false;
 const a=m.a,b={rel:BLS.RELS[t],name,pro:BLS.PRONOUNS[pi],score:Math.ceil(chaOf(a)/2)};a.bonds=a.bonds||[];a.bonds.push(b);bondLook(b);
 castFor(m);setBg(HTYPE(b.rel));await hPlay(HT.newBond[HTYPE(b.rel)]||[],m,{B:name});
 await result(m,r.name,[{l:`${name} · ${b.rel}`,chip:`${b.score}/${chaOf(a)}`}],`[New Bond: ${name}]`);return true}
async function actTherapy(m,r){
 const a=m.a,ds=m.dis||[],opts=[{label:HW.therSan}].concat(ds.map(d=>({label:fillT(HW.therDis,{d:BLS.DISORDERS[d.k].name,k:((a.ther||{})[d.k]|0)+1})})));
 const c=await choose(opts,{cancel:true,title:HW.therT});if(c<0)return false;const T=therapistFor(m);castFor(m);setBg('therapy');
 await hPlay(poolPick(T?'therParty':'therOpen',agentKey(a),T?HT.therParty:HT.therOpen).s,m,{T:T?T.name:''});
 if(c===0){await hPlay(poolPick('therSan',agentKey(a),HT.therSan).s,m);const ps=clamp(m.san,1,99),pe=T?chanceOf(T,'Empathy'):0,useT=pe>ps,p=useT?pe:ps,x=SR.pct(p),rows=[sanRow(x,p,useT?T.name:null)];
  if(x.ok){const g=x.crit?4:roll(1,4),[s0,s1]=sanUp(m,g);rows.push({l:fillT(HW.sanUp,{a:s0,b:s1}),chip:x.crit?'+4':StudioChip.die(4,g)})}
  else if(x.fumble)a.noReq=1;  // Big Hat refuses this agent's requisition at the next briefing
  const O=HT.therOut;await result(m,r.name,rows,O[outKey(x)]);return true}
 const d=ds[c-1];a.ther=a.ther||{};a.ther[d.k]=(a.ther[d.k]|0)+1;const k=a.ther[d.k],nm=BLS.DISORDERS[d.k].name;
 const st=Math.min(2,k-1),ds1=poolPick('therDis'+st,agentKey(a),HT.therDis[st]).s;await hPlay(ds1,m,{D:nm});
 if(k>=3){m.dis=ds.filter(x=>x!==d);delete a.ther[d.k];await result(m,r.name,[{l:fillT(HW.cured,{d:nm}),chip:'3/3'}],`[${nm} cured]`);return true}
 await result(m,r.name,[{l:nm,chip:`${k} of 3`}],[].concat(ds1).slice(-1)[0],{D:nm});return true}
async function actSkill(m,r){
 const a=m.a,ks=Object.keys(B.SKILLS),c=await choose(ks.map(k=>`${k} · ${skillVal(a,k)}%`),{cancel:true,title:HW.skillT});if(c<0)return false;
 const k=ks[c];castFor(m);setBg(BLHA.skillPlace(k));await hPlay(poolPick('skill.'+k,agentKey(a),HT.skill[k]||'').s||'',m,{SKILL:k});
 const old=skillVal(a,k),g=roll(1,6),up=Math.max(0,Math.min(g,99-old));a.grow=a.grow||{};a.grow[k]=(a.grow[k]||0)+up;const nw=skillVal(a,k),t=[40,75,90].findIndex(t=>old<t&&nw>=t);
 const rows=[{l:fillT(HW.skillUp,{k,x:old,y:nw}),chip:StudioChip.die(6,g)}];if(t>=0)rows.push({l:fillT(BLS.DEBRIEF.newUnlock,{u:BLS.UNLOCKS[k][t].toUpperCase()}),star:1});
 await result(m,r.name,rows,`[${k} +${up}%]`);return true}
async function actTrain(m,r){
 const a=m.a,ks=Object.keys(B.SKILLS).filter(k=>skillVal(a,k)<=10),c=await choose(ks,{cancel:true,title:HW.trainT});if(c<0)return false;
 const x0=await pickBond(m,true,r);if(!x0)return false;const b=x0.b,cha=chaOf(a),before=b.score|0,k=ks[c];
 castFor(m);setBg(BLHA.skillPlace(k));await hPlay(poolPick('skill.'+k,agentKey(a),HT.skill[k]||'').s||'',m,{SKILL:k});await hPlay(poolPick('train',agentKey(a),HT.train).s,m,{B:b.name});
 const old=skillVal(a,k);a.grow=a.grow||{};a.grow[k]=(a.grow[k]||0)+(30-old);b.score=before-1;
 await result(m,r.name,[{l:fillT(HW.skillUp,{k,x:old,y:skillVal(a,k)}),chip:'30%'},{l:fillT(HW.bondUp,{b:b.name,x:before,y:b.score}),chip:'−1'}],`[${k} now 30%, ${b.name} −1]`,{mood:moodChange(b,before,cha)});return true}
// Sabbatical: 1–3 cases, Can't be undone, then the recruit takes the seat and the agent waits in the roster
async function actSab(m,r){
 const n=await choose(HW.sabN,{cancel:true,title:HW.sabT});if(n<0)return false;
 const ok=await choose([HW.yes,HW.no],{cancel:true,sel:1,title:fillT(HW.sabSure,{n:m.name,k:HW.sabN[n]})});if(ok!==0)return false;
 castFor(m);setBg('sab');await hPlay(HT.sabIn,m);
 const i=party.indexOf(m),before=party.length;G.fs.recruit=G.fs.recruit||[];G.fs.recruit.push(m.a.prof);await offerRecruit({ask:HW.sabRecruit,late:true});
 const rec=party.length>before?party.pop():null;if(!rec){return true}
 const a=carry(m);a.sab={left:n+1,seat:i,cover:rec.a.id,sat:0};const R=B.S.roster||(B.S.roster=[]);const j=R.findIndex(y=>y.id===a.id);const cp=JSON.parse(JSON.stringify(a));if(j>=0)R[j]=cp;else R.unshift(cp);store.set(B.key('roster'),R);
 party[i]=rec;rec.picked=1;if((G.lead|0)===i)G.lead=i;
 HS.card={title:`${HW.title} · ${m.name.toUpperCase()}`,sub:r.name,rows:[{l:fillT(HW.sabTag,{k:HW.sabN[n]}),chip:'✓'},{l:`${rec.name} · ${(profOf(rec.a)||{}).name||''}`}]};
 await say('',HT.sabIn[1],{as:m.name.toUpperCase()});HS.card=null;return true}

// ================= DRAWING =================
// the backdrop for the scene (home-art.js): a Bond type's room or a place, night or not, with its dressing.
// 'home' is the agent's own living room (the Partner backdrop), for scenes with no Bond and no place of their own.
function drawHome(){
 BLHA.draw(cx,HS.bg==='home'||!BLHA.has(HS.bg)?'partner':HS.bg,VW,VH,{night:HS.night,dress:HS.dress});
 if(HS.card)drawHomeCard();
}
function drawHomeCard(){
 const c=HS.card;cx.fillStyle='rgba(10,8,18,.55)';cx.fillRect(0,0,VW,VH);
 const rows=c.rows||[],h=22+rows.length*12+(c.mood?13:0)+4;pBox(4,4,232,h,PC.navy,PC.cream);
 pT(c.title,10,8,PC.gold,7,PXf);if(c.sub){const s=pFit(c.sub,110,13);pT(s,230-pW(s,13),4,PC.lav,13)}
 let y=19;rows.forEach(r=>{if(r.star){const w=pW(r.l,12)+6;pR(10,y+1,w,10,PC.mus);pT(r.l,13,y,PC.navy,12)}else pT(pFit(r.l,150,14),10,y-1,PC.cream,14);
  let rx=229;if(r.res){rx-=pW(r.res,13);pT(r.res,rx,y-1,r.col||PC.gold,13);rx-=4}
  if(r.chip){const o={font:VTf(12),pad:3,h:10,fill:PC.deep,ink:'#3ff0e8',line:'#2a6a7a'};const w=StudioChip.width(cx,r.chip,o);StudioChip.draw(cx,rx-w,y+1,r.chip,o)}y+=12});
 if(c.mood){const M=c.mood,a=HW.moods[M.from],b=HW.moods[M.to];let x=10;const chip=(t,col)=>{const w=pW(t,6,PXf)+6;pBox(x,y+1,w,10,PC.deep,col);pT(t,x+3,y+3,col,6,PXf);x+=w+4};
  chip(a,MOODCOL[M.from]);pT('→',x,y-1,PC.lav,13);x+=10;chip(b,MOODCOL[M.to]);pT(pFit(M.to==='broken'?'':M.up?HW.moodUp:HW.moodDown,230-x,12),x,y,PC.lav,12)}
}
// ---- the home list (mockup screen 1) ----
function drawHomeList(){
 const s=SCR,m=party[s.i],rows=homeRows(m);s.sel=clamp(s.sel,0,rows.length-1);s.hits=[];
 pR(0,0,VW,VH,PC.navy);pBox(4,4,232,18,PC.deep,PC.cream);pT(HW.title,10,9,PC.gold,8,PXf);pT(HW.hint,230-pW(HW.hint,14),5,PC.lav,14);
 // the team strip: faces, names and each one's state
 const n=party.length,cw=(232-(n-1)*3)/n,sy=25,sh=40,H=G.db.home;
 party.forEach((p,k)=>{const x=4+k*(cw+3),on=k===s.i;pBox(x,sy,cw,sh,on?PC.cardOn:PC.card,on?PC.gold:PC.dim);
  pR(x+cw/2-9,sy+2,18,18,PC.plum);cx.drawImage(faceOf(p.a,1),x+cw/2-8,sy+3,16,16);
  const nm=pFit(p.name.toUpperCase(),cw-4,12);pT(nm,x+(cw-pW(nm,12))/2,sy+20,on?PC.gold:PC.cream,12);
  const st=k<s.i?(H.picks[k]||'—'):k===s.i?HW.choosing:HW.waiting,stt=pFit(st,cw-4,11);pT(stt,x+(cw-pW(stt,11))/2,sy+29,k<s.i?'#3ff0e8':on?PC.gold:PC.lav,11);
  if(k<s.i)pT('✓',x+cw-9,sy,'#3ff0e8',11)});
 // the rows share the height the description box doesn't need (Nov 23 playtest: rows were squeezed at the top over a
 // half-empty box). The box is sized to the longest description among the rows, so it doesn't jump as the cursor
 // moves; if the rows still can't get RMIN, it takes what's left and drops lines from its foot.
 const RMIN=16,RMAX=24,top=sy+sh+4,room=VH-3-top-2,nr=rows.length;let LP=11,FS=13;
 const detOf=(r,keys)=>{const out=[];[[r.line,PC.cream],[r.roll,PC.lav]].concat(keys?[[HW.keysFirst,PC.dim]]:[]).forEach(([t,c])=>pWrap(t,220,FS,3).forEach(l=>out.push([l,c])));return out};
 const needOf=keys=>Math.max(...rows.map(r=>detOf(r,keys).length))*LP+7;
 // 320 x 440: if even 14 px rows would drop a line, the box's lines sit closer instead (bug sweep, Dec 2)
 if(Math.floor((room-needOf(false))/nr)<14){LP=10;FS=12}
 // a short screen (320 × 480, 375 × 550) leaves out the "A: pick" hint, so the rows get 2 px more each
 const keys=Math.floor((room-needOf(true))/nr)>=18,need=needOf(keys);
 // the shortest screen (320 x 440) lets the rows go down to 14 px before the box drops a line (bug sweep, Dec 2)
 const RH=clamp(Math.floor((room-need)/nr),Math.floor((room-need)/nr)>=RMIN?RMIN:14,RMAX),detH=Math.min(need,room-nr*RH);
 rows.forEach((r,k)=>{const y=top+k*RH,on=k===s.sel,mid=y+(RH-2)/2;pBox(4,y,232,RH-2,on?PC.cardOn:PC.card,on?PC.gold:PC.dim);if(on)pT('▶',6,mid-9,PC.gold,14);
  const tag=r.dis||r.tag,tw=pW(tag,5,PXf)+6,ow=r.odds&&!r.dis?pW(pFit(r.odds,70,11),11)+4:0;
  // the name gets all the room the odds and the tag leave (it was fixed at 128 px, so "Fulfill Responsibilities" lost its end)
  pT(pFit(r.name,226-tw-ow-18,14),16,mid-9,r.dis?PC.dim:on?PC.gold:PC.cream,14);
  const th=Math.min(RH-5,13),tc=r.dis?PC.dim:/BOND|NO WD/.test(tag)&&r.k!=='fr'&&r.k!=='bond'?PC.mus:'#3ff0e8';const ty=Math.round(mid-th/2);pBox(229-tw,ty,tw,th,PC.deep,tc);pT(tag,232-tw,ty+2+Math.round((th-11)/2),tc,5,PXf);
  if(r.odds&&!r.dis){const o=pFit(r.odds,70,11);pT(o,226-tw-pW(o,11),mid-7,PC.lav,11)}
  s.hits.push({x:4,y,w:232,h:RH-2,fn:()=>{if(s.sel===k)homePress('a');else s.sel=k}})});
 const dy=top+nr*RH+2,r=rows[s.sel];pBox(4,dy,232,detH,PC.deep,PC.cream,2);
 if(r)detOf(r,keys).slice(0,Math.floor((detH-7)/LP)).forEach(([t,c],k)=>pT(t,10,dy+2+k*LP,c,FS));
}
// ---- the Bond picker (mockup screen 2) ----
function drawBondPick(){
 const s=SCR,m=s.m,a=m.a,all=bondsOf(a).filter(x=>x.s>0);s.sel=clamp(s.sel,0,all.length-1);s.hits=[];
 pR(0,0,VW,VH,PC.navy);pBox(4,4,232,18,PC.deep,PC.cream);const t=s.pay?HW.pays:HW.see;pT(t,10,9,PC.gold,8,PXf);const sub=pFit(s.r.name,110,13);pT(sub,230-pW(sub,13),5,PC.lav,13);
 pR(8,26,12,12,PC.plum);cx.drawImage(faceOf(a,1),8,26,12,12);pT(`${m.name.toUpperCase()} · ${fillT(HW.cha,{c:chaOf(a),s:m.san})}`,24,25,PC.cream,14);
 let y=42;all.forEach((x,k)=>{const on=k===s.sel,dis=s.pay&&x.s<=1,bh=46;pBox(4,y,232,bh,on?PC.cardOn:PC.card,on?PC.gold:PC.dim);
  const f=bondFace(a,x.b);pR(8,y+4,38,38,PC.plum);cx.drawImage(f,9,y+5,36,36);
  if(on)pT('▶',50,y,PC.gold,15);pT(pFit(String(x.b.name).toUpperCase(),110,16),60,y,dis?PC.dim:PC.gold,16);
  const mw=pW(HW.moods[x.mood],5,PXf)+6;pBox(229-mw,y+4,mw,10,PC.deep,MOODCOL[x.mood]);pT(HW.moods[x.mood],232-mw,y+6,MOODCOL[x.mood],5,PXf);
  pT(x.b.rel,60,y+13,PC.lav,12);
  const bx=60,bw=166;pR(bx,y+27,bw,5,PC.dark);pR(bx+1,y+28,Math.round((bw-2)*x.s/x.cha),3,MOODCOL[x.mood]);[1/3,2/3].forEach(f=>pR(bx+Math.round(bw*f),y+25,1,9,PC.cream));
  pT(fillT(HW.bondLine,{s:x.s,c:x.cha}),60,y+33,PC.lav,12);
  s.hits.push({x:4,y,w:232,h:bh,fn:()=>{if(s.sel===k)homePress('a');else s.sel=k}});y+=bh+3});
 const x=all[s.sel],dh=Math.max(36,VH-y-3);pBox(4,y,232,dh,PC.deep,PC.cream,2);
 if(x){const L=[[fillT(HW.moodLine[x.mood]||'',{b:x.b.name,n:m.name}),PC.cream],[s.r.roll,PC.lav],[s.pay&&x.s<=1?HW.noBond:fillT(s.pay?HW.payKeys:HW.bondKeys,{b:x.b.name,'b@':x.b}),PC.dim]];const out=[];L.forEach(([t,c])=>pWrap(t,220,13,3).forEach(l=>out.push([l,c])));
  out.slice(0,Math.floor((dh-4)/11)).forEach(([t,c],k)=>pT(t,10,y+2+k*11,c,13))}
}
// ---- BACK FROM SABBATICAL: the agent and the recruit side by side ----
function drawBack(){
 const s=SCR;s.hits=[];pR(0,0,VW,VH,PC.navy);pBox(4,4,232,18,PC.deep,PC.cream);pT(HW.back,10,9,PC.gold,7,PXf);
 pT(HW.backQ,8,26,PC.cream,15);
 const cards=[[s.a,firstName(s.a),(s.a.cur&&s.a.cur.san)??s.a.stats.POW*5,''],[s.r.a,s.r.name,s.r.san,fillT(HW.recruitCases,{k:s.r.a.cases|0})]];
 cards.forEach(([a,nm,san,ex],k)=>{const x=4+k*118,on=k===s.sel;pBox(x,44,114,110,on?PC.cardOn:PC.card,on?PC.gold:PC.dim,on?2:1);
  pR(x+25,50,66,66,PC.plum);cx.drawImage(faceOf(a,2),x+26,51);
  pT(pFit(String(nm).toUpperCase(),104,15),x+6,118,on?PC.gold:PC.cream,15);pT(pFit((profOf(a)||{}).name||'',104,12),x+6,130,PC.lav,12);
  pT(`SAN ${san}${ex?' · '+ex:''}`,x+6,141,PC.lav,12);s.hits.push({x,y:44,w:114,h:110,fn:()=>{if(s.sel===k)homePress('a');else s.sel=k}})});
 pT(HW.backKeys,8,160,PC.dim,13);
}
function homeDraw(){const v=SCR.v;if(v==='list')drawHomeList();else if(v==='bond')drawBondPick();else if(v==='back')drawBack()}
function homePress(k){
 const s=SCR;if(!s||s.lock)return;
 if(s.v==='list'){const m=party[s.i],rows=homeRows(m),n=rows.length;
  if(k==='up')s.sel=(s.sel-1+n)%n;else if(k==='down')s.sel=(s.sel+1)%n;
  else if(k==='a'){const r=rows[s.sel];if(!r||r.dis)return;const done=s.done,i=s.i;SCR=null;
   run(async()=>{const ok=await homeAct(m,r);setBg();if(ok){G.db.home.picks[i]=r.name;done(true)}else{SCR={kind:'home',v:'list',i,sel:s.sel,hits:[],done}}})}
  return}
 if(s.v==='bond'){const all=bondsOf(s.m.a).filter(x=>x.s>0),n=all.length;
  if(k==='up')s.sel=(s.sel-1+n)%n;else if(k==='down')s.sel=(s.sel+1)%n;
  else if(k==='b'){SCR=null;s.done(null)}else if(k==='a'){const x=all[s.sel];if(s.pay&&x.s<=1)return;SCR=null;s.done(x)}return}
 if(s.v==='back'){if(k==='left'||k==='right')s.sel=1-s.sel;
  else if(k==='a'){s.lock=1;run(async()=>{const nm=s.sel?s.r.name:firstName(s.a),o=s.sel?firstName(s.a):s.r.name;
   const ok=await choose([HW.yes,HW.no],{cancel:true,sel:1,title:fillT(HW.backSure,{n:nm,o})});s.lock=0;if(ok===0){SCR=null;s.done(s.sel)}})}}
}
