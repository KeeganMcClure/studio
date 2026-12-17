# Spec 008: Visitors and the neighborhood

Status: draft, for Keegan's review · Written 2026-11-25 by the Game Designer · Game: Sarah's Sim · To do: Specs (Visitors and the neighborhood)

## In plain words

People knock on the door. Four made-up neighbors live on the block: Dot the retired florist, Marco and Jules with a baby on the way, Theo the shy painter, and Priya the night-shift nurse with her goofy dog Biscuit. Each one drops by, chats and asks for a small design job. Over four visits each one tells a little story. At the end, Sarah walks over to their home and redoes it, and they give her a special set. Real friends and family drop by too, and so can anyone she makes in the creator.

Outside the front door is a short cozy street: Sarah's home, the four neighbors' homes and a few empty lots where she can build new homes from scratch.

## Bible sections this spec relies on

The bible wins over this spec (`studio-bible/studio.md`, Specs).

| Source | Section | What it sets |
| --- | --- | --- |
| `games/sarahs-sim/bible.md` | Play → Visitors | Who visits, visits, stories, walking to their homes; The block: four neighbors, four visits each, the story beats, their homes and sets, sets in steps, after the story, Biscuit |
| `games/sarahs-sim/bible.md` | Play → Life mode | Gigs, coins and pay (250 for a story gig, 600 for a whole home) |
| `games/sarahs-sim/bible.md` | Play → Memory book | The Friends chapter's 10 moments |
| `games/sarahs-sim/bible.md` | Homes and people | Real people from Keegan's list; the creator; other homes built on empty lots |
| `games/sarahs-sim/bible.md` | To do → Real people | The list of friends and family, with a photo or notes (family listed privately; friends still to come) |
| `games/sarahs-sim/specs/006-life-mode.md` | Part F | The Gig screen, judging with hearts, lent pieces |
| `games/sarahs-sim/specs/007-memory-book-and-notes.md` | Part A; Privacy | Moment pop cards; real names stay out of the repo |
| `studio-bible/ui.md` | Dialog box; Screen craft | The dialog box layout; readable text |
| `studio-bible/play.md` | No accidental point of no return; Picks from a pool don't repeat | Confirms; chat lines don't repeat |
| `studio-bible/studio.md` | No real brands; Playtests | Plain names; the playtest after the first part with new screens |

## Screens this spec covers

| Screen | Mockup |
| --- | --- |
| Visitor chat | `visitor-v1` (approved Nov 25, 2026) |
| Neighborhood | `neighborhood-v1` (approved Nov 26, 2026) |

## Part A: Visits

**The knock** (Life mode):

- Now and then a knock shows at the front door: a small speech bubble with the visitor's face.
- *Claude default:* at most one visitor each time she opens the game, and only after 2 to 5 minutes of play, so she can settle in first.
- She taps the door to **Let in** or **Not now**. Not now is fine: they come back another time, with nothing lost and no hurt feelings (pillar 3).

**Visitor chat** (`studio-bible/ui.md`, Dialog box):

- The visitor comes in and stands with Sarah in the room.
- They're drawn large in the scene, so the box shows their name tab only, with no portrait.
- They chat for 3 to 6 short lines, and then:
  - on a story visit, they ask for the story's gig;
  - on an ordinary visit, they offer an ordinary gig on the Gig screen (spec 006).
- Chat lines come from each visitor's pool and don't repeat until the pool runs out (`studio-bible/play.md`). The list of what's been said goes in the save.

**Pacing** (*Claude default*):

- Dot visits first, on Sarah's first day of Life mode, since she's admiring the garden.
- The others meet her over the first week: Marco and Jules on day 2, Priya and Biscuit on day 4 and Theo on day 6.
- Each neighbor's next story visit can come once per real day at most, so each story takes at least four days.
- **One story at a time** (Keegan, Dec 11 and 17, 2026; replaces the stories overlapping): the day's one story visit goes to the open story with the most visits done, ties to the earlier start day. So each story finishes before the next one starts, and the block fills her first few weeks one neighbor after another.

**Friendship:**

- Each visitor has a friendship meter shown as hearts, with the word "Friends" next to it.
- It grows with every chat and every gig, and more with more hearts on a gig. It never goes down.
- Story visits wait on the step before, not on the meter. The meter adds small extras: a gift at 3 hearts and a favorite piece of theirs at 5 (*Claude default*).

**Done when:**

- A knock comes and shows Let in or Not now.
- Each of the four neighbors plays their four story visits in order, each with its chat and its gig.
- Chat lines don't repeat until the pool is used up.
- Friendship only grows.

## Part B: Stories and sets

The four stories, their gigs, their homes and their sets are the bible's The block table. This spec makes each beat exact:

- **Visits 1 to 3:** a chat plus that visit's story gig. The gig pays 250 coins (bible, Coins and prices), judged in hearts like any gig (spec 006, part F).
- **Visit 2:** unlocks the first piece of their set (bible, The block) when its gig is handed in (Nov 29, from the Dev build). That also opens their front door for a visit to say hi (part C).
- **Visit 4:** the chat ends with the ask for their home. It opens their home for the redo (part C).
- **Home done:** the rest of the set unlocks, they throw a little thank-you moment in their home, and their story is finished.
- **After the story:** they keep visiting now and then with ordinary gigs, and they come to Sarah's holiday parties (spec 009).
- **Biscuit:**
  - He runs into Sarah's yard on Priya's first visit and comes along on her visits after that.
  - The cats react to him: Louie grumbles and Ralph slowly leaves.
  - He's never Sarah's to look after.
- **Sandbox:** the story plays the same way (the chats and gigs are design fun), but pays no coins, and her catalog already has every piece. Story progress is saved separately per mode (*Claude default*).

**Done when:** each story runs from visit 1 to a finished home, the set unlocks in its two steps, and the neighbor then keeps coming back with ordinary gigs.

## Part C: The neighborhood

**The street:**

- Outside the front door, in the same isometric view, is one short Philly-style street with brick fronts, stoops, trees and string lights in winter.
- It has Sarah's home, the four neighbors' homes and three empty lots (Keegan approved the layout with the mockup, Nov 26):
  - Every home sits on the same side of the street, so every front door is in view. A little pocket park with benches is across the street.
  - From left to right: a large lot, Priya, a small lot, Dot, Sarah's home, Marco and Jules next door, a medium lot, and Theo on the corner, where the side street crosses.
  - The empty lots come in the bible's three sizes (spec 004).
- The street follows the real season and time of day, like the yard (spec 005).
- No real street or address appears anywhere (bible, Starter home).

**Getting around:**

- She taps the front door and picks **Go outside**, which opens the Neighborhood screen.
- She taps a home to walk there, then **Knock**, or **Go in** for her own homes. The D-pad walks too.

**Visiting a neighbor's home:**

- From visit 2, she can knock and drop in to say hi. They show her around and have a short chat, which fires the moment "First visit to a neighbor's home".
- After visit 4, Redo opens their home in the Decorate and Style tools, as one big gig:
  - All pieces are lent free, as with every room gig.
  - Her design stays as it is in their home.
  - The gig pays 600 coins (bible, Coins and prices) and fires the moment "First neighbor's home redone".
- She can go back and change their home any time after. That stays free and pays nothing more.

**Empty lots:**

- Each empty lot opens the Build tools (spec 004).
- A home she builds there can be lived in by people she makes in the creator.

**Done when:**

- She can walk from her home onto the street, into each neighbor's home once it's open, and onto each empty lot.
- The street fits at 375 × 667 and scrolls across.
- Each home's redo is saved.

## Part D: Real people and creator people

**Real friends and family** (bible, Who; To do, Real people):

- Each real person gets a person sheet drawn from Keegan's photo or notes.
- They visit in Life mode like anyone else: a knock, a chat and sometimes a small gig. They also come to holiday parties (spec 009).
- *Claude default:* real family members get simpler visits than the neighbors, with no four-part story at first. A real person's story can be added once Keegan writes one. Their visits pick from a chat pool Keegan can add lines to.
- Sarah's mom is already part of idle life as the video call. *Claude default:* her mom can also visit in person.
- **Names and chat lines are private.** They live in the private data (spec 007, Privacy), and the repo holds placeholders.

**A real friend's story** (Keegan, Dec 6, 2026; the first one is a friend of theirs, written privately):

- A real person's private row can carry a story. It plays like a neighbor's (part B): four visits, each a short chat and one story gig, in order.
- Every story gig pays 250 coins in Life and nothing in Sandbox. Gigs are judged in hearts like any gig (spec 006, part F).
- A real friend doesn't live on the block, so visit 4 is not a home redo. It's one bigger room gig in their own place across town, still at 250 coins. Their place doesn't appear on the street.
- **Their set** unlocks in two steps, like a neighbor's: one piece when visit 2's gig is handed in, and the rest when visit 4's gig is handed in. The rest unlocking comes with a short thank-you moment.
- After the story, they keep dropping by with their chat pool and small gigs, like any real person.
- *Claude default:* a story friend's first knock comes on day 8 of Life mode, after all four neighbors have met her. Their story visits share the one-story-visit-a-day rule with the neighbors.
- Finishing a friend's story counts for "First friend's story finished" (part E). It doesn't count for the two neighbor-home moments or for "Every neighbor's story finished".
- **What's private:** the friend's name, who they are, the story's chat lines, the gigs' wording and their gift line all live in the private row. The repo's placeholder file gets one dummy friend with a dummy four-step story, so the checks can play it.
- **What's public:** the set's pieces are ordinary catalog art, so they're drawn and kept in the repo like the neighbors' sets.

| Set | Pieces (the first one unlocks at visit 2) |
| --- | --- |
| Curiosity cabinet | A curio cabinet of specimen jars and oddities · a reading table with a fringed star cloth and a deck of cards · a brass microscope (tabletop decor) · a moon-and-stars wall hanging |

The friend's own figure is drawn by the people art (reference sheet), like every real person.

**Group visits and more stories** (Keegan, Dec 7-8, 2026; who they are is in the private project files):

- **The cast.** About twenty real friends and family visit, plus the first story friend above. Six of them (single people, couples or families) get a four-visit story, which plays by the rules above. Everyone else gets simple visits: a knock, a chat from their pool, a small gig now and then, a gift at 3 hearts, and holiday parties.
- **Group knocks.** A private row can name a group: two to four people who knock as one visit, show up together, share one chat and give one gig. Each line in their chat pool or story says who's talking. The knock card shows every face in the group.
- **Mostly together.** A group usually comes as a whole. Now and then (*Claude default:* 1 visit in 4) one grown-up from the group comes alone, using their own chat pool.
- **Kids.** A child never knocks alone. Each child's row lists the groups they can come with (for example, their parents or their grandparents), and they join one of those visits at random: about 1 visit in 2 (Keegan, Dec 17, 2026, as built).
- **Story sets.** Each new story's set is one new signature piece plus three pieces already in the catalog, recolored and renamed for the set. The recolors are catalog rows with their own id, name, set and colors, and they reuse the existing picture with the recolor rule in spec 012. One set's signature piece is a flag that's already drawn (it waits in the private project files' held art), so it costs no new art.
- **Pacing** (*Claude default*). The neighbors knock first on days 1, 2, 4 and 6, and the first story friend on day 8. The six new stories start on days 3, 5, 7, 9, 10 and 12, so a Christmas-themed story can land near the holidays when she starts on December 25. Simple visitors start dropping by from day 3, about one every couple of days. All stories share the one-story-visit-a-day rule.
- **What's private:** names, who they are, chat lines, gig wording, gift lines, which set goes with whom, and their story's order. The placeholder file gets one dummy group (two grown-ups and a child) with a dummy story, so the checks can play a group knock and a group story.

| New set | Signature piece (new art) | Recolored pieces |
| --- | --- | --- |
| Kitchen | A big round wall clock | A mug shelf · a gingham café table · a hanging planter |
| Sleepover | A toddler bed with a star quilt | A toy chest · a night light lamp · a round rug |
| Jam den | A lava lamp (it bubbles slowly in code) | Floor cushions · a record player or small stereo · a tapestry |
| Pride | A pride flag on an iron wall bracket (already drawn) | A velvet loveseat · a disco ball or silver mirror · a pastel rug |
| Little family | A baby swing (it rocks gently in code) | A glider chair · a blanket basket · a soft round rug |
| Family Christmas | A big family tree with homemade ornaments (its lights twinkle in code) | Stockings on a mantel · a long holiday table · a plaid rug |

The Developer picks the closest existing catalog piece for each recolor. The first piece to unlock at visit 2 is the signature piece.

**Neighbors wait for their pictures** (Keegan, Dec 8, 2026; bible, Visitors):

- **Who waits.** Until a neighbor's figure draws in PixelLab pictures (spec 012, part G), that neighbor doesn't knock, isn't met and isn't invited to parties. Dot, Marco and Jules, Theo, Priya and Biscuit all wait for now; their pictures are planned for January.
- **Their houses.** On the street, a waiting neighbor's house still shows in pictures, but tapping it says nobody's home yet. There's no knock, visit or home redo.
- **Who takes their days.** Real friends and family whose figures draw in pictures fill the neighbors' early days: simple visits start on day 1 instead of day 3, on the days the neighbors would have come (1, 2, 4 and 6), and then about one every couple of days. The story start days (3, 5, 7, 9, 10 and 12) don't change.
- **The first story friend** starts on day 8 without waiting for the neighbors to have met her.
- **Anyone else without pictures** waits the same way: a real person whose figure still draws in code doesn't knock until it's in pictures. People she makes in the Creator always visit, whatever they draw in.
- **When the neighbors' pictures switch on,** they start from the next day she plays, one a day in their usual order (Dot first), with the one-story-visit-a-day rule shared with everyone. Nothing about their stories or sets changes.
- **Moments.** "First visit next door", "A neighbor's home redone" and "Every neighbor's story finished" simply wait until then. "Three friends made" and "A full house of visitors" can be earned with real people.
- **Saves.** Nothing new is saved: a waiting neighbor is just not met yet. Sandbox follows the same rule.
- **Checks.** The checks can still play the neighbors with a test switch, so their stories keep being tested.

**People she makes** (spec 003, Creator):

- Anyone she makes can live in a home she builds on an empty lot.
- They visit with ordinary gigs and chats from a general pool.
- They don't have a story (*Claude default*).
- The moment "First person made in the creator" belongs to spec 003.

**Done when:**

- Placeholder real people visit with their own chat pools.
- The placeholder story friend plays four story visits in order, the set unlocks in its two steps, and the friend then keeps visiting.
- The placeholder group knocks as one visit, shares one chat, sometimes sends one grown-up alone, and its child only comes along with a listed group.
- The six new sets are in the catalog, and each unlocks in its two steps.
- With the neighbors' pictures off, no neighbor knocks, appears at a party or answers at their house, and placeholder real people with pictures knock on days 1, 2, 4 and 6.
- A person made in the creator moves into a built home and drops by with a gig.

## Part E: Friends chapter moments

| Moment | Triggers when |
| --- | --- |
| First visitor | The first Let in |
| First gig done | The first gig handed in |
| First visit to a neighbor's home | The first time she goes into a neighbor's home |
| First neighbor's home redone | The first home redo handed in |
| First person made in the creator | Spec 003 |
| A visitor brings a gift | A visitor's 3-heart gift (part A) |
| First friend's story finished | The first neighbor's home is done |
| Three friends made | Three visitors at 3 hearts or more |
| Every neighbor's story finished | All four homes are done |
| A full house of visitors | Four or more visitors in her home at once, at a holiday party (spec 009) or by inviting them from the street (*Claude default:* an Invite over action on any visitor's home) |

## Saves

- Saved per visitor: friendship, story step, the date of the last visit, the chat lines said, and whether their home is open or done.
- Saved per home: each neighbor's home and each built home, as full homes.
- Also saved: who lives where.
- Saved under the planned `ss.` prefix with a save version (`studio-bible/saves.md`).

## Build order

1. Draw and approve the **Visitor chat** mockup.
2. Part A with Dot's story (part B for one neighbor). Keegan plays it on the phone (`studio-bible/studio.md`, Playtests).
3. Draw and approve the **Neighborhood** mockup, then build part C.
4. The other three stories, part D and part E. These are content and rules.

This spec needs the Gig screen (spec 006, part F) and the Build tools (spec 004) built first.

## Claude defaults to confirm

- One visitor per opening at most, after 2 to 5 minutes of play.
- Neighbors are met on days 1, 2, 4 and 6, with one story visit a day per neighbor.
- A gift at 3 hearts and a favorite piece at 5.
- Story progress is kept separately per mode.
- Real people get simpler visits until Keegan writes them a story, and Sarah's mom can also visit in person.
- Creator people have no story.
- A story friend's first knock comes on day 8, sharing the one-story-visit-a-day rule.
- While the neighbors wait for their pictures, real people with pictures knock on the neighbors' days (1, 2, 4 and 6), and neighbors whose pictures arrive later start from the next day she plays.
- In a group, one grown-up comes alone 1 visit in 4. The six new stories start on days 3, 5, 7, 9, 10 and 12.
- Invite over makes "a full house" possible outside holidays.
