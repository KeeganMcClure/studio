# SECRET CASE FILE: Ghost Light (FILE 12)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 033's frame and its Must stay true list, the bible, and the Season 2 arc file's three sections a regular case needs (Hidden hooks in regular cases; Marks plan; Shift plan), at the start of part B. Slot R6. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind.

Public frame: `games/black-lantern/specs/033-ghost-light.md`. Where this file and the spec disagree, the spec wins on structure (counts, maps, budgets); this file wins on what things are. Sources: Chambers, *The King in Yellow* (1895): the play whose first act is harmless and whose second act is not, and the unmasking ("You, sir, should unmask." / "I wear no mask."). Nothing later. The Yellow Sign is never drawn.

**Developer rules from the check (binding):** the trunk's script is **not** the play itself. The show never reaches its second act on screen. Nora's role is original, not a Chambers character. The changed rooms have no lake, twin suns, black stars or Carcosa. No script text on screen beyond its title page, its cast list of original roles and stage directions named, never quoted.

## The truth

- **The script.** *The Lamplighter's Court*, a typescript of eighty-one pages with no author's name. It was typed in the fall of 1953 by **Walter Brandt**, an Ashby College junior. The summer before, on a family trip, Walter read a little book bound in yellow in a Paris hotel room, a play, all the way through. He left it in the drawer. He came home and couldn't stop hearing its second act. So he wrote his own play to its shape: a court waiting for a king, a masked ball, a girl who keeps the lamps lit until he comes. He told himself he was writing it so nobody would ever need to read the real one. It does the same job. It isn't the yellow play. It's a copy of the door, not the room behind it.
- **1953.** Walter staged it at the Whitlow that November, a student production. The lead role, **Mara, the lamplighter's daughter** (an original role), was played by **June Albright**, nineteen. On opening night, at places for Act II, the ghost light was struck as the cue sheet said, and June walked into the stage-left wing in her gown and was never found. The college closed the show at the interval and called it a girl who ran off to New York. Walter's cue sheet has the cue crossed out in red: *Never strike the light.* He left school, packed the costumes, the typescript and the cue sheet in his mother's steamer trunk, locked the booth cabinet where he'd kept his prompt book, kept the key on a ribbon for seventy-three years, and never spoke of it but once (to Ezra Finch, in 1988).
- **The trunk.** Walter died in July. His niece **Lydia Brandt** cleaned out the attic and gave the trunk of "old costumes" to the Whitlow in August. Her brother **Carl** wanted it sold, and thinks the college's "donors" are lawyers come to sue the family over 1953.
- **Simon Reyes.** A new adjunct. At his last school, Marlow College in Ohio, a student named **Tess Arnaud** told him in tech week she couldn't eat and couldn't stop. He told her to get through opening. She collapsed in the second act, in a scene he'd told her to play "hungry". She lived. He resigned before the board could vote. He found the typescript on top of the costumes in August, read it in a night, and moved the fall play to it the next morning: something nobody had seen, his way back. He cast it from a cold read in two days, with whoever read it "like they'd done it before."
- **What the script does.** Rehearsing Act I calls the play's court into the cast, room by room: each actor's dorm room turns, at night, into their character's set. The ghost light (a bare bulb left burning on an empty stage, theater superstition says, so the theater's ghosts can play) lets the court rehearse in the dark Whitlow. On opening night, at places for Act II, whoever is playing Mara walks on into the court, and the court is real, and she doesn't come back. The **Chamberlain** waits there: what the script let in, the court's keeper, who calls each actor on and gives them their next line. In the case it's a long figure in a court coat, a prompt book in its hand, and for a face a smooth pallid mask with no mouth. It whispers.
- **Nora Pike.** Eighteen, a freshman from Altoona, cast as Mara. Since rehearsals began she hasn't slept; she signs the callboard as MARA; she answers to it. Her room (201) became the court's throne room on the first night they ran Act I and has stopped changing back. She isn't afraid. That's the horror.

## The cast

| Who | Map id / tab | Role |
| --- | --- | --- |
| Nora Pike | `nora` / NORA | The lead. Answers to Mara. **Protect the innocent** |
| Simon Reyes | `simon` / SIMON | The director. **Redemption**. Can stop the show |
| Rosa Delgado | `rosa` / ROSA | Stage manager. The caller (called the hotline). **The cast person**, holds the side |
| Dev Anand | `dev` / DEV | Cast (the guard). His room 203 is the ballroom |
| Maddie Quinn | `maddie` / MADDIE | Cast (a lady-in-waiting). Her room 202 is the gallery. Sits in the house on night 2 |
| Jonah Abernathy | `jonah` / JONAH | Cast and crew. His room 204 is the stair. Knows the mushrooms |
| Harriet Voss | `voss` / DEAN VOSS | Dean of students. Simon's personnel file |
| Officer Kowalski | `kowalski` / KOWALSKI | Campus security. Says **the line** |
| Ezra Finch | `ezra` / EZRA | Bookseller. Walter told him once |
| Lydia Brandt | `lydia` / LYDIA | The donor family's daughter. Walter's booth key |
| Carl and Wade Brandt, Lonnie | `carl`, `wade`, `lonnie` | Her brother, his son, their hired man. The human fight (part B adds them) |
| Bev Odell | `odell` / MRS. ODELL | The inn |
| Grace Oyelaran | `grace` / GRACE | Archivist |
| Chief Ray Tomczak | (no sprite) / CHIEF TOMCZAK | **Local chief.** Ashby Borough Police |
| The Chamberlain | boss | The thing in the court |

## The rooms (spec 026 tool 1, changed room) in Hale Hall

| Room | Whose | Changed state 'b' | When it's 'b' | What it hides or reveals |
| --- | --- | --- | --- | --- |
| 201 | Nora | the throne room's corner | from night 1 on, by day too | Nora on the dais (the Protect moment, night 1); hides her sticky-note wall |
| 202 | Maddie | the long gallery | night 1 and night 2 | a brass plate under one portrait: `june` (second spot) |
| 203 | Dev | the ballroom | night 1 and night 2 | the tall mirrors show the dancers (Unsettling); hides his guitar |
| 204 | Jonah | the grand stair | night 1 and night 2; **the whole case** with either Phase Four door mark | the set list on the landing: `rooms` |

They change only on a turn of the day, while the party is at the inn. Each room's door goes back to the hall in both states. No lake, suns, stars or Carcosa: they are rooms in a court, lit pallid, candles that don't move.

**Room 204 is the room Phase Four's wrong door opens on** (the shift plan: R5's door opens on a room in R6's town). Phase Four's builder: its far door's far side is Hale Hall's Room 204, a dorm room at Ashby College, Pennsylvania (a student's room in October: a bed, a desk, posters, a laundry basket, maples out the window).
- `s2-phase-four.door-open`: something came through. 204 is the grand stair the whole case, by day too, with a **new door** in its right wall that was never there (hollow-core, fresh paint, a builder's sticker, the smell of smoke): a one-way shortcut out to Main Street's sidewalk (the hub). On night 2 the theater has **one more roamer**, the neighbor: a figure holding a housewarming basket, smelling of smoke, smooth face, asking each row of seats if this is the right house.
- `s2-phase-four.door-shut`: 204 is **sealed and scratching** the whole case: the door won't open (something leans on it, scratching slow, low down). The set list (`rooms`) **moves to a second spot**: pushed out under 204's door onto the hall, found there day or night with the same skills. Jonah still has it by day 2.
- With neither: 204 changes at night like 202 and 203.

## Other shifts

- **Out of order** (tool 4): on night 1, the first time the team stands in the Whitlow's house, they hear an opening-night crowd's applause from empty seats (an early scene, `??:??` in the Log); it settles on night 2 when the house really fills.
- **Garble** (tool 6): `garble: true` for the case (low-SAN lead name garble on area changes); Nora's own introduction garbles once on day 2 ("Mara— Nora."); the way into the court garbles the lead's name once.

## Maps added in part B

| Map id | Name | When | What |
| --- | --- | --- | --- |
| `court` | THE COURT | night 2 | **The finale area.** Through the Whitlow's traveler, center stage's back wall, at places for Act II: the Whitlow's stage gone on and on into a court, pale columns and drapes in pallid light, candles that don't move, a dais. Downstage, the real ghost light still burns, and past the footlights the Whitlow's dark rows of seats (something from home). The Chamberlain waits in its box at the arch. Go in / Not yet on the row in front of it. Nora stands at the dais on the left. The way back is the stage-left wing (the left wall), never past the Chamberlain. No lake, suns, stars or Carcosa. |

## Clues (threshold 3 of the first six; extras weaken the boss or open endings)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `rooms` | Room 204 changed (the set list on the stair's landing; under 204's door with `door-shut`); or Jonah, day 2 | Search (Sweep), Occult (Identify); Empathy (Read), Persuade (Talk) with Jonah | A set list in a hand that isn't Jonah's: each of the play's sets, and beside each, a cast member's room. The changed rooms are the play's sets, each its own actor's |
| `nora` | The callboard's sign-in sheet (green room, any time, **no roll**); or Maddie or Dev | none; Empathy (Read), Persuade (Talk) | Nora signs in as MARA, hasn't slept in nine days, and answers to her role |
| `trunk` | The donated trunk (costume shop); or Lydia, either day | Search (Sweep), Forensics (Examine); Lydia free | The trunk was Walter Brandt's, class of '54: a 1953 Whitlow program in the lid's lining, his name on the tag. The typescript is his typing |
| `june` | The archives (Grace's boxes); or 202's brass plate at night | History (Dig records), Search (Sweep), or the long read (no roll, +1 clock); plate: Search (Sweep), History (Dig records) | November 1953: Walter Brandt's student play closed at the interval when its lead, June Albright, 19, walked into the wings at places for Act II and was never found |
| `source` | Ezra Finch, either day; or reading the typescript | Persuade (Talk), Occult (Identify); the reading (no roll, Severe) | Walter wrote the script after reading another play, a little yellow book, so nobody would have to read the real one; it was written to do what that play's second act does |
| `simon` | Dean Voss (Simon's personnel file) or Simon himself, either day | Bureaucracy (Paper trail), Persuade (Talk, −10); Empathy (Read) | Simon left Marlow after a student collapsed mid-show when he wouldn't stop it; he cast this show in two days and moved opening up |
| `cue` | The booth's locked cabinet (Walter's 1953 cue sheet): Lydia's booth key opens it with no roll, or Craft (Fix it) | Bonus | "ACT II · PLACES · GHOST LIGHT OUT · GO", crossed out in red: *Never strike the light.* Identify on the Chamberlain is free |
| `ghost` | **Hidden** (Mushrooms): the ghost light, night 1 | High only | Bonus. High, the dark stage is full of a company in 1953 costumes rehearsing without a sound, and a girl in a pale gown at center who turns to look at you. Identify on the Chamberlain is free |

Every template reaches night 2: `nora` is free at the callboard; `trunk` is free from Lydia; `june` has a no-roll way; `rooms`, `source` and `simon` take two skill families each.

## The deduction (Big Hat on the inn's phone as day 2 turns to night 2)

"What's that play doin' to those kids, Agent?"
1. **"It's a stunt. Somebody's scaring the cast for the publicity."** Wrong: clock +1, and night 2's roamers start awake.
2. **"The script was written to finish an older play. Every time it opens, its lead goes on into Act II and doesn't come back. June Albright in '53. Nora on Friday."** Right: needs (`june` or `trunk`) and (`nora` or `rooms`). Effect: Nora answers to her own name on the court (no roll), and Identify on the Chamberlain is free.
3. **"Simon Reyes is pushing those kids past breaking, same as he did in Ohio."** Half: needs `simon`. No cost, no help.
Picking 2 or 3 without its clues: "You're guessin'." No cost, no help. The Loose thread perk lets a guess through as usual.

## The soft clock (`G.flags.clock`): Friday's curtain

+1 each: breakfast at the inn (a rest, heals 30%); the long read in the archives; the wrong deduction; the Redemption moment (it takes the afternoon). Clock ≥ 3 on entering the court: Act II has been called. Never blocks progress.

## Choices that matter

- **`scriptOut`: the typescript out of the theater.** It's in the trunk. Take it without reading (Unsettling: its weight) or read it (an unnatural text: Severe; gives `source`). Burn it in the Brandt parlor's fireplace (Go on / Not yet) or keep it for the debrief's bag or hide. Boss weakening; needed for `clean`; decides `worst`. Taking it (or searching the trunk) at night wakes the understudies.
- **`simonIn`: the Redemption moment** (day 2, the empty house; once `simon` is found or Simon's been talked to twice): the agent with Redemption sits with him in row F and tells him the worst thing they ever did. Simon tells them about Tess. +1 clock. He'll stop the show at the interval and bring up the house lights. Boss weakening (−7, no phase-2 heal). Rosa hands over her page with no roll on night 2.
- **`noraBack`: reach Nora** on the court before the fight: no roll with the right deduction, or if the team sat up with her on night 1 (`noraName`: "Nora Pike, from Altoona"); else Empathy (Calm, or Read at −10) or Persuade (Talk); or walk her off slowly (+1 clock). Boss weakening (−6); needed for `clean`.
- **The booth key** (`key`): Lydia gives Walter's booth key (a brass key on a faded ribbon) once the trunk has come up (talk, no roll; Persuade with Local chief). It opens the booth cabinet. Kept out of the case, it's the slot mark.
- **The side** (Rosa's page): see Hidden hooks.
- **Maddie** on night 2: walked out of the house past the usher (a debrief line).

## Overstepping (quiet case: Noticed first, then Local chief, Agency call, Federal agents; Local chief as a fight OFF)

| Act | Public? |
| --- | --- |
| Going into a student's dorm room by day and failing the Sneak past Officer Kowalski | Seen (Kowalski) |
| The parlor fight with Carl, Wade and Lonnie | Seen (Lydia) |
| Showing a badge to Carl (a no-roll way past the fight) | Public (by supper it's all over Main Street) |
| Anything in Hale Hall at night, in the changed rooms, in the Whitlow on opening night, or on the court | Unseen (Luck, no penalty) |

Noticed: Dean Voss checks the donor list twice and Kowalski wants lanyards; Grace wants a signed reader's form. Local chief: Chief Ray Tomczak parks his cruiser outside the inn; Lydia won't hand over the key without Persuade; Ezra wants a reason. Agency call: Big Hat on the inn's phone. Federal agents: `feds()`. Rosa (the stage manager intel) covers the first climb once.

## Fights

| Fight | Kind | Skulls | Where | Card |
| --- | --- | --- | --- | --- |
| **The Brandts** (human) | Carl (fire poker), Wade (a ball bat from the hall closet), Lonnie (the hired man) | 2 | The Brandt parlor, day 2, first time in until settled | Carl 8 HP, 40%, 1d3, flees at half; Wade 12 HP, 50%, 1d4+1; Lonnie 9 HP, 45%, 1d4, flees at half. Persuade's Lean on them, Empathy's Calm (talk to Lydia, not them), or Read at −10 stops it; a badge too (public) |
| **The understudies** (unnatural) | Two costumes off the dress forms, 1953 gown and court coat, standing up with nobody in them, pallid masks for faces | 2 | The costume shop at night, when the trunk is opened | 12 HP each, 45%, 1d4; "Line?" (one, SAN 0/1); unnatural, burns, staged |
| **Roamers** (the Whitlow, night 2) | `usher` (court livery, a program in each hand) guards Maddie in the front row; `page` (a boy page with a taper, too tall) guards the Lantern Box under a seat; `herald` (a herald with a staff, knocking for silence) guards the booth door | 2 / 1 / 1 | | 16 / 10 / 10 HP, unnatural, burns, staged |
| **The neighbor** (night 2, only with `s2-phase-four.door-open`) | A figure with a housewarming basket, smelling of smoke, smooth face | 1 | The house's left aisle | 11 HP, 45%, 1d4; "Is this the right house?" (0/1); unnatural, burns, **not** staged |
| **Boss: the Chamberlain** | | 3 | The court | below |

### The boss: the Chamberlain

- **Base:** 62 HP, DEX 9, 55%, 1d4+2 (the prompt book). Tags unnatural, burns, staged. Weakness (Identify): **fire, and light** (free with `cue`, `ghost` or the right deduction).
- **Phase 1 (giving lines):** the prompt book; **"Line?"** (one agent: POW×5 or they take a line that isn't theirs and lose their next turn); **"Places."** (all, 0/1 SAN).
- **Phase 2 at half: Act Two is called.** +5% to hit; **the curtain** comes down on everyone (all 1–3); heals 10 once unless `simonIn` or `scriptOut`.
- **From round 7,** if Nora isn't back, it leans to her and whispers her first line of Act II, and she opens her mouth to say it. You don't hear it. Lost (Severe, helplessness, once).
- **Weakening (by kind: who you reached, what you took, who you saved):** `simonIn` −7, `scriptOut` −7, `noraBack` −6. Marks: `s2-high-water.end-clean` −6, `s2-high-water.end-worst` +6 (one step either way, the plan's `R4.end` read). Total cut capped at 40%.
- **No clip light:** the spec caps case-only items at 3, so the booth has no battle tool of its own. The weakness is fire (the Lantern Box has a Molotov and a road flare).
- Tuning: 8–12 rounds with none, 5–8 with all (`tools/boss-sim.js chamberlain`).

## Horrors (net 6–10)

| Horror | Tier | Kind | Tags |
| --- | --- | --- | --- |
| The first changed room (spec 026 notice) | Disturbing | unnatural | all |
| Nora on the dais at two in the morning, in costume, not afraid | Unsettling | helplessness | |
| The dancers in 203's mirrors | Unsettling | unnatural | |
| The typescript's weight (taken unread) | Unsettling | unnatural | |
| Reading the typescript | Severe | unnatural | |
| The understudies stand up | Severe | unnatural (on sight) | |
| The ghost light, High | Unsettling | unnatural | |
| The usher (on sight) | Disturbing | unnatural | |
| The court | Shattering | unnatural | all |
| Nora takes the line | Severe | helplessness | all |
| The cameo (night 2, the line outside the Whitlow; a lead's first sighting ever) | Unsettling (0/1) | unnatural | |
| The Chamberlain | Boss | unnatural | |

Trigger: Depression on Nora lost.

## Motivation moments

1. **Protect the innocent** (night 1, Room 201): Nora on the dais in her gown at two in the morning, running Act I to nobody. The agent with Protect the innocent (or the lead) gets her down, walks her out of her room and sits up with her in the hall lounge till it's light, asking about Altoona, her dog, the vet school she wanted before theater. Cost: the rest of night 1 (Go on / Not yet, naming what closes: the Whitlow and the rest of Hale Hall). Gives `noraName`.
2. **Redemption** (day 2, the Whitlow's house): Simon in row F with the typescript's photocopy on his knee. The agent with Redemption sits with him and tells him the worst thing they ever did, plain. He tells them about Tess. Cost: +1 clock. Gives `simonIn`.

## The hidden hotspot (Mushrooms)

The ghost light on night 1 (10, 5). High: the company of 1953, silent, rehearsing; a girl in a pale gown turns. Clue `ghost`, Unsettling. **Mushrooms:** Jonah (Persuade Talk: "there's a ring of them behind the chapel after it rains, everybody knows"), or a Sweep behind the chapel on the quad.

## Items

- **Lantern Box:** under a seat in the Whitlow's back row, night 2 (the page guards it): First-aid kit, Road flare, Molotov.
- **Loot (5):** Energy drink, Painkillers, Bandage, Cigarettes, Booze.
- **Case-only:** **the typescript** (`script`: unnatural, Evidence); **the side** (`side`: unnatural, Evidence: a page of a play, older paper and a different type from Walter's, a list of parts, *THE CALLER, who calls the court to its places* underlined twice in yellow pencil, *Rosa* in the margin); **Walter's booth key** (`boothkey`: ordinary, Tool). Three in all (the spec's cap).

## Hidden hooks (the season arc file's "Hidden hooks in regular cases")

- **The line:** Officer Kowalski, the first time the team talks to him on day 2 (the quad), squinting at an agent: "You, sir, should unmask." Then: "...The lanyard. Visitors wear the lanyard." One line, one scene.
- **The cast person:** **Rosa Delgado**, the stage manager. She has the side and is being cast as THE CALLER (an original role of our Act I). Her garble starts small: night 1, on her headset, "Places for— Rosa. It's Rosa. Places." Her fate follows the ending (dawn line): `clean`, she wakes up as herself, takes her headset off and signs the callboard R. DELGADO; `costly`, she's herself, but keeps her headset on all day, listening to a channel nobody's on (the role left empty); `worst`, she walks out of the Whitlow at dawn in her blacks with her headset on, toward the highway, and nobody sees her again (cast for good: on stage in the finale).
- **The side:** the page in the pocket of Rosa's prompt binder. Talk to her (night 1 at the stage manager's table, or day 2): Empathy (Read) or Persuade (Talk, −10). On night 2, no roll if Simon is reached. Bag or hide at the debrief, or burn it in the Brandt fireplace (Go on / Not yet). It changes nothing else in the case.
- **The cameo:** once, night 2, arriving on the quad with the opening-night line: a figure in yellow rags at the back of the line, too smooth a face, gone when the marquee bulbs flicker. Lead's first sighting ever: SAN 0/1. If Season 1 ended `worst`, the tall man with the ledger instead.
- **The yellow creep:** late, as the Season 2 look: the yellow scarf, the chalk, the ghost light's bulb, the side's yellow pencil.
- Dot (LANTERN 04's mark) and the lake (LANTERN 05's) are not read: optional, and nothing here leans on an agency case.

## Endings

| Label | Means |
| --- | --- |
| `clean` | The Chamberlain is broken before Act II is called (clock < 3). Nora is back, the typescript is out of the theater, nobody was lost, and the town stayed below Agency call. The court goes back to being a stage. Simon cancels the run and calls Nora's mother himself. |
| `costly` | The Chamberlain is broken, but something wasn't: Nora, the typescript, the clock, an agent, or the town. |
| `worst` | Act II had been called when the team came onto the court (clock ≥ 3) and the typescript was still in the theater: Nora had already gone on. The Chamberlain is broken, but in the morning there's a pair of sneakers center stage, laces tied, and nobody in them. |

## Marks

Per the season's marks plan, slot R6.

**Sets (3):**
- `s2-ghost-light.end-clean` / `end-costly` / `end-worst` (Choice): by ending.
- `s2-ghost-light.side-hidden` / `side-bagged` / `side-burned` (Evidence): Rosa's page, hidden or bagged at the debrief, or burned in the Brandt fireplace. Not set if never taken.
- `s2-ghost-light.kept` (**Evidence, the slot mark**): the team kept Walter's booth key (an ordinary key) out of the case. Still Life reads it: the key fits its locked cabinet.

**Reads (2, from 2 cases):**
- `s2-phase-four.door-open` / `door-shut` (R5's Place mark): Room 204 starts changed (above). **Changes a door and a clue's place**, and open adds a roamer.
- `s2-high-water.end-clean` / `end-worst` (R4's ending): the Chamberlain a step weaker / stronger (6 HP). **Changes a fight.**

Big Hat names one of them in one line at the briefing (High Water's first if both are set). With none: 204 changes only at night, and the boss is as tuned. Any mix plays.

## Cover stories

- Persuade: **Carbon monoxide in Hale Hall** (a boiler on the second floor; students confused, sleepwalking). +20 if Nora was saved.
- Bureaucracy: **A fire-marshal closure** (the Whitlow's 1950s wiring; opening night postponed). +10 if Simon was reached (he signs it).
- Weak (Luck): **Stage fright.**
- Easy (quiet and still Clean): **A donor's complaint** (Persuade +30): the alumni complained, the college postponed the show to keep the money.
- Clean books' safe story: **Already filed: opening night was postponed.**

## Big Hat's briefing (the Starlite's projection booth)

Four topics (two asked): **The play** (+10% Occult this case), **Nora Pike** (+10% Empathy with Nora), **The director** (+10% Bureaucracy this case), **The stage manager** (Rosa covers Overstepping's first climb once). Spoiler-free answers only.
