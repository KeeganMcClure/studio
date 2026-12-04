# SECRET CASE FILE: Golden Years (FILE 09)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 030's frame, the bible and the season's marks rules (slot R3), at the start of part B. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind.

Public frame: `games/black-lantern/specs/030-golden-years.md`. Where this file and the spec disagree, the spec wins on structure (counts, maps, budgets); this file wins on what things are. Sources: Chambers, *The King in Yellow* (1895), the play and its first act's harmlessness against its second act; the Pallid Mask; and the scripture-in-the-wrong-mouth rule from Voice. Nothing later. The Yellow Sign is never drawn.

Reworked the same day against the season arc file's three sections this case needs (Hidden hooks in regular cases; Marks plan; Shift plan), and nothing else in it: the marks below follow the plan for slot R3, and the hidden hooks are in.

## The truth

- **Desert Rose Care Center**, Saguaro Wells, Arizona. Thirty-two beds, one memory-care hall (rooms 101 to 108), one courtyard with a fountain that hasn't run since 2009. Owner and administrator: **Dwayne Lusk**.
- **The book.** **Harlan Moody** (room 106) came to Arizona on a bus in 1961 and bought a book at the Tucson depot's newsstand on the way: a play, bound in yellow cloth. He kept it in a suitcase he never unpacked, because he was always going home to El Paso next week. He read the first act and never the second. He died in his sleep on January 19.
- **Ruben Ochoa**, the night aide (eleven years at Desert Rose, a good aide), has been taking small things from the residents for two years: a ring, an earring, a harmonica, a pin. He pawned what he could and kept the rest in a shoebox, because he couldn't make himself sell them. The week Mr. Moody died, Ruben took the book out of the suitcase, thinking an old book might be worth something. The pawnshop in Tucson wouldn't take it. The man there read the first page and handed it back.
- **Act One.** Ruben had nothing else on his cart to read, so on slow nights he read the residents to sleep with the first act. They loved it. The queen, the masked ball, the songs. The hall slept like babies for a month.
- **Act Two.** Three weeks ago **Edna Faye Collins** (88, room 104) took the book off his cart and read the rest of it in her room, all night, with the lamp on. In the play's second act, the past is a shore you can walk back to. Edna has wanted one thing since 1955.
- **May 17, 1955.** Edna's kitchen in the Collins place outside Ajo: a peach pie in the oven, her boy **Bobby** (four) out in the yard. At ten past four she took the pie out, and went to call him in, and he was in the stock tank. She has lived the minute before that every day of her dementia. "I've got to get the pie out and go get Bobby."
- **The rooms.** Since Edna read Act Two, the hall has been going back. At night the rooms change to the place each resident goes in their head, and at **4:09 AM**, every night, every call light on the hall goes on at once. Edna's room changed first and stopped changing back. Last week she went into her kitchen, out its screen door, and into the afternoon of May 17, 1955, to get there one minute early. She hasn't come out. Her room is still the kitchen.
- **The dead.** Two of the changed rooms belong to residents who are dead: **102** (Mrs. **Adela Price**, schoolteacher, died February 3: her room goes to her 1958 schoolroom) and **106** (Mr. Moody: the bus depot). They change because on paper they're still here.
- **What the owner hides.** Lusk never reported either death to the state. He kept both beds on the books ("at the hospital", staff are told to say), kept billing for them, and kept picking up their prescriptions at Saguaro Drug. When Edna vanished he didn't report her either; she's still billed. The state's inspectors come Monday about the billing. He thinks a family touring the place on a Friday is his last sale. He doesn't know about the rooms. He thinks the night staff are on drugs.
- **The Visitor.** What waits in the yard, beside the windmill, in a Sunday suit and a good hat, with a smooth pallid mask for a face, painted with a kind smile. It comes at visiting hours. It offers each resident the minute before the worst thing, forever: "In my Father's house are many rooms." It is what the play's second act lets in. On the last night it means to have Edna step into the tank at 4:09 and keep her there, and then the hall, room by room.

## The cast (part A drew them; part B adds Edna, Boyd and Rudy)

| Who | Map id / tab | Role |
| --- | --- | --- |
| Ruben Ochoa | `ruben` / RUBEN | The caller. The thief. **Redemption.** Lets the agents onto the hall at night |
| Dwayne Lusk | `lusk` / MR. LUSK | The owner. Billing fraud. **Money** (his envelope). The human fight |
| Dottie Kemp | `kemp` / NURSE KEMP | Day nurse. Watches the hall. Has kept her own notes on the 4:09 lights |
| Crystal Haney | `crystal` / CRYSTAL | Front desk. Sales. The first to clam up when the agents are Noticed |
| Joyce Pell | `joyce` / JOYCE | Edna's daughter. Knows about Bobby |
| Walt Abernathy | `walt` / MR. ABERNATHY | 107 (the 1970s den). Navy. Ruben took his ring |
| Inez Duarte | `inez` / MRS. DUARTE | 101. Knows who's dead. Sleepwalks toward 106 on night 2 |
| Hap Sorensen | `hap` / HAP | 105. Escapes to play golf every morning in his cart. Knows the mushrooms on the ninth green |
| Lorraine Tibbs | `lorraine` / MISS TIBBS | 108. Miss Saguaro County 1952. Ruben took her crown pin |
| Earl Banks | `earl` / MR. BANKS | 103. Ruben took his harmonica |
| Ray Soto | `soto` / MR. SOTO | Saguaro Drug. Fills the dead residents' prescriptions |
| Bonnie | `bonnie` / BONNIE | Cholla Diner. Local color |
| Clint Varner | `clint` / CLINT | Fairway Carts. Local color; sold Hap his cart |
| Edna Faye Collins | `edna` / EDNA | Missing. In the yard on the last night |
| Boyd Haskins | `boyd` / BOYD | Lusk's "director of security", an ex-deputy. Office fight only |
| Rudy Pino | `rudy` / RUDY | Maintenance. Office fight only |
| Chief Pruitt | (no sprite) / CHIEF PRUITT | **Local chief.** Saguaro Wells PD, in a golf cart |

## Rooms on the hall (spec 026 tool 1, changed room) and the wrong door

| Room | Who | Past state 'b' | When it's 'b' |
| --- | --- | --- | --- |
| 102 | Adela Price (dead) | 1958 schoolroom | Night 1 and night 2; **the whole case** with either Sunrise Service door mark (below) |
| 104 | Edna (missing) | 1955 kitchen | The whole case |
| 106 | Harlan Moody (dead) | 1961 bus depot | Night 1 and night 2 |
| 107 | Walt Abernathy | 1970s den | Night 1 and night 2 |

They change only on a turn of the day, while the party is at the motel. Each room's door goes back to the hall in both states.

**Wrong door:** the 1955 kitchen's screen door (104 'b', its right wall). By day and on night 1 it won't open (you can see the yard through the screen, the light of four in the afternoon). On night 2 it opens into **the yard** (the finale area); its way back is the same screen door, into the kitchen. Two-way.

**Room 102 is the room Sunrise Service's wrong door opens on** (the shift plan: R2's door opens on a room in R3's town, and that room starts changed by R2's Place mark). Sunrise Service's builder: its wrong door's far side is Desert Rose's Room 102, the 1958 schoolroom, in Saguaro Wells.
- `s2-sunrise-service.door-open`: something came through. 102 is the schoolroom from the start, by day too, with a **cloakroom door** in its left wall that was never there (coats on hooks, damp wool that smells of somewhere colder): a one-way shortcut out to the sidewalk in front of Desert Rose (the hub's street). On night 2 the hall has **one more roamer**, the stranger (below), walking the west end by 102.
- `s2-sunrise-service.door-shut`: 102 is **sealed and scratching** the whole case: the door won't open (not locked; something's leaning on it, scratching low down, slow). The roll book (`ghosts`) **moves to a second spot**: pushed out under 102's door onto the hall, found there day or night with the same skills. Mrs. Duarte still has it by day.
- With neither: 102 changes at night like the others.

What each changed room hides or reveals: 104 the `kitchen` clue, the book, the kitchen timer, and the screen door; 102 the roll book (`ghosts`); 106 the suitcase (`moody`, and the passengers' fight); 107 nothing but Walt's past (a line, and on night 2 the host roamer walks out of its TV).

## Maps added in part B

| Map id | Name | When | What |
| --- | --- | --- | --- |
| `yard` | THE YARD | night 2 | **The finale area.** Through 104's screen door. The Collins place, May 17, 1955, ten past four in the afternoon and staying there: a dirt yard behind the farmhouse, a clothesline, a windmill, a 1950s pickup, and the stock tank. Edna stands at the tank. The Visitor waits by the windmill. Go in / Not yet two rows in front of it |

## Clues (threshold 3 of the first six; extras weaken the boss or open endings)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `kitchen` | Room 104 (the 1955 kitchen), any time (by day past Nurse Kemp) | Search (Sweep), Forensics (Examine) | Edna was here this week: her glasses and her wristband on the dinette; flour footprints to the screen door; the calendar's May 17, 1955; the clock stopped at ten past four; the pie in the oven still warm a week later |
| `chart` | Nurses' station, night 1 (or night 2); or Nurse Kemp, day 2 | Medicine (Treat: read the charts), Search (Sweep); Empathy (Read) with Kemp | For a month: 102, 104, 106 and 107 "went home" at night, and at 4:09 AM every call light on the hall goes on, the two dead residents' included |
| `ledger` | The office, day 2 (once Lusk is gone); or Mr. Soto | Bureaucracy (Paper), Computers (Crack it), or the long read (no roll, +1 clock); Persuade (Talk) or Bureaucracy (Paper) with Soto | Lusk bills the state for Adela Price and Harlan Moody, both dead this winter, and for Edna since she vanished; nobody was told |
| `book` | Ruben, night 1 or day 2; or his apartment's drawer | Empathy (Read), Persuade (Talk); Search (Sweep) | The yellow book came out of Mr. Moody's suitcase. Ruben read the first act aloud on the hall. Edna took it and read the rest |
| `bobby` | Joyce, day 1 or 2; or her boxes | Empathy (Read), Persuade (Talk); Search (Sweep), History (Dig records) | Bobby Collins, four, drowned in the stock tank behind the house on May 17, 1955, at ten past four, while Edna took a pie out of the oven |
| `ghosts` | Room 102 at night (the roll book; under 102's door on the hall with `door-shut`); or Mrs. Duarte, by day | History (Dig records), Search (Sweep); Empathy (Read), Persuade (Talk) | Mrs. Price and Mr. Moody died this winter. Their rooms still change. Staff say they're "at the hospital" |
| `moody` | Room 106 at night, the suitcase | Forensics (Examine), Search (Sweep) | Bonus. The suitcase, packed since 1961, and a newsstand receipt for the book. Taking it wakes the passengers (the unnatural fight). Identify on the Visitor is free |
| `visitor` | **Hidden** (Mushrooms): the courtyard's dry fountain | High only | Bonus. High, the fountain is full of grey water with no reflection; under it, a man in a Sunday hat lies looking up, smiling, waiting. Identify on the Visitor is free |

Every template reaches night 2: `ledger` has a no-roll way; `kitchen`, `book`, `bobby`, `ghosts` and `chart` each take two skill families, and 104 is open at night through Ruben with no roll.

## The deduction (Big Hat on the motel room's phone, as the team turns day 2 into night 2)

"What's happening on that hall, Agent?"
1. **"Somebody's drugging the residents and moving the furniture."** Wrong: clock +1, and the hall's roamers start awake.
2. **"The rooms go back to where they live in their heads. Edna went back to the day her boy died."** Right: needs (`kitchen` or `bobby`) and (`book` or `chart`). Effect: Edna comes back at your word in the yard (no roll), and Identify on the Visitor is free.
3. **"Dwayne Lusk did something to Edna and he's covering it up."** Half: needs `ledger`. No cost, no help.
Picking 2 or 3 without its clues: "You're guessin'." No cost, no help. The Loose thread perk lets a guess through as usual.

## The soft clock (`G.flags.clock`): the inspectors come Monday

+1 each: the long records read in the office; resting by the motel pool (heals 30%); the wrong deduction; the Redemption moment (it takes the afternoon); sitting with Edna in the yard instead of reaching her. Clock ≥3 on entering the yard: it's 4:09. Never blocks progress.

## Choices that matter

- **`bookOut`: take the yellow book off the hall** (104's dinette: take it without reading, a glimpse is Disturbing). Burn it in the 1955 range (Go on / Not yet), or keep it for the debrief's bag or hide. Boss weakening; needed for `clean`; decides `worst`.
- **`returned`: the Redemption moment** (day 2, Ruben's apartment, once he's told you about the book or the shoebox's on the table): go back with him and give every resident their thing back, at lunch in the dining room. +1 clock. Boss weakening. He hands you Edna's wedding ring to give her yourself.
- **`ednaBack`: reach Edna** in the yard before the fight: no roll with the right deduction, her ring, or Joyce's help (`joyce` talked to and asked for help: she tells you what to say); otherwise Empathy (Calm, or Read at −10) or Persuade (Talk); or sit with her a while (+1 clock). Boss weakening; needed for `clean`.
- **The envelope** (the Money moment, day 1): taken or not.
- **The side** (Miss Tibbs's torn page): see Hidden hooks. Taken or not; burned in the 1955 range, or bagged or hidden at the debrief.
- **The master key** (`key`): day 2, once Lusk is gone from the office, his safe stands open with Desert Rose's master key on a hook. Take it or don't. Kept out of the case, it's the slot mark.
- **The ledger** (`ledger` found): needed for `clean`.
- **Mrs. Duarte** on night 2: walked back to bed past the porter (a debrief line).

## Overstepping (quiet case: Noticed first, then Local chief, Agency call, Federal agents; Local chief as a fight OFF)

| Act | Public? |
| --- | --- |
| Slip into 104 past Nurse Kemp by day and fail the Sneak | Seen (Kemp) |
| The office fight with Lusk's men | Seen (Crystal and the lobby) |
| Showing a badge to Lusk in the office (a no-roll way past the fight) | Public (it's all over town by supper) |
| Anything on the hall at night, in the past rooms, or in the yard | Unseen (Luck, no penalty) |

Noticed: Crystal stops chatting and won't let you near the sign-in book. Local chief: Chief Pruitt, in a golf cart with a light bar, follows the rental car; Joyce won't open the door without Persuade, and Mr. Soto wants paper. Agency call: Big Hat's line. Federal agents: `feds()`.

## Fights

| Fight | Kind | Skulls | Where | Card |
| --- | --- | --- | --- | --- |
| **Lusk's men** (human) | Lusk, Boyd (baton), Rudy (pipe wrench) | 2 | The office, day 2, every time the team comes in until it's settled | Lusk 8 HP, 40%, 1d3, flees at half; Boyd 12 HP, 50%, 1d4+1; Rudy 9 HP, 45%, 1d4, flees at half. Persuade's Lean on them or Empathy's Calm (or Read at −10) stops it; so does a badge (public) |
| **The passengers** (unnatural) | Two travelers off the depot benches, 1961 hats and smooth pallid faces, tickets in their hands | 2 | Room 106 at night, when the suitcase is taken | 12 HP each, 45%, 1d4; "Now boarding" (all, 0/1 SAN); burns; weak to fire and the kitchen timer |
| **The stranger** (the hall, night 2, only with `s2-sunrise-service.door-open`) | A traveler in a heavy grey-blue wool coat, wrong for the desert, trying each door like it's the wrong one; smooth face. Came through 102 | 1 | The hall's west end | 11 HP, 45%, 1d4; "Is this the way back?" (0/1 SAN); unnatural, burns, **not** past (the kitchen timer does nothing to it) |
| **Roamers** (the hall, night 2) | `porter` (a depot porter with a luggage cart) guards Mrs. Duarte at 106's door; `marm` (the schoolmistress with a ruler) guards the Lantern Box in the linen cart; `host` (the den TV's variety-show host, walking) guards the nurses' station | 2 / 1 / 1 | | 16 / 10 / 10 HP, unnatural, burns, past |
| **Boss: the Visitor** | | 3 | The yard | below |

### The boss: the Visitor

- **Base:** 62 HP, DEX 9, 55%, 1d4+2 (a cold handshake). Tags unnatural, burns, past. Weakness (Identify): **fire, and the kitchen timer** (free with `moody`, `visitor` or the right deduction).
- **Phase 1 (polite, hat in hand):** the handshake; **visiting hours** (one agent: POW×5 or they sit down in a chair from their own past and lose their next turn); **many rooms** ("In my Father's house are many rooms": all, 0/1 SAN).
- **Phase 2 at half: it puts its hat on.** The painted smile is wider. +5% to hit; **the screen door** bangs all down the house (all 1–3); heals 10 once unless `returned` or `bookOut`.
- **From round 7,** if Edna isn't back, it calls her and she steps into the tank: lost (Severe, helplessness, once).
- **Weakening (by kind: who you reached, what you took, who you saved):** `returned` −7, `bookOut` −7, `ednaBack` −6. Marks: `s2-still-life.end-clean` −6, `s2-still-life.end-worst` +6 (one step either way, the plan's `R1.end` read). Total cut capped at 40%.
- Tuning: 8–12 rounds with none, 5–8 with all (tools/boss-sim.js).

## Horrors (net 6–10)

| Horror | Tier | Kind | Tags |
| --- | --- | --- | --- |
| The first changed room (spec 026 notice) | Disturbing | unnatural | all |
| The pie, still warm after a week | Unsettling | unnatural | |
| The 4:09 call lights, dead residents' included | Unsettling | helplessness | |
| The book's one line | Disturbing | unnatural | |
| The passengers stand up | Severe | unnatural (on sight) | |
| The porter (on sight) | Disturbing | unnatural | |
| The yard: it's 1955, and something's waiting by the windmill | Shattering | unnatural | all, subj: water |
| The fountain, High | Unsettling | unnatural | |
| Edna steps into the tank | Severe | helplessness | all |
| The cameo (day 2, the dining room; a lead's first sighting ever) | Unsettling (0/1) | unnatural | |
| The Visitor | Boss | unnatural | |

Phobia subject: deep water (the tank, the fountain). Trigger: Depression on Edna lost.

## Motivation moments

1. **Money** (day 1, the office): Lusk's sales pitch ends with an envelope, "first month back, cash, for families who sign this week". The agent with Money takes it. Cost: Big Hat takes it off you at the debrief, and the state-audit cover story is −20 (your prints are on his cash).
2. **Redemption** (day 2, Ruben's apartment): the agent with Redemption sits with Ruben and the shoebox and tells him about the worst thing they ever did; then they go back to Desert Rose with him at lunch and give everything back, one by one. Cost: +1 clock. Gives `returned` and Edna's ring.

## The hidden hotspot (Mushrooms)

The courtyard's dry fountain (10–13, 7–9). High: grey water with no reflection, a man in a Sunday hat under it, smiling up. Clue `visitor`, Unsettling. **Mushrooms:** Hap (Persuade Talk: "little white ones on the ninth green after the sprinklers; I ate some in '71"), or a Sweep of the golf course's ninth flag.

## Items

- **Lantern Box:** the hall's linen cart, night 2 (the schoolmistress guards it): First-aid kit, Road flare, Molotov.
- **Loot (5):** Painkillers, Bandage, Energy drink, Cigarettes, Smelling salts.
- **Case-only:** **the torn page** (`side`: unnatural, Evidence: a page of the play, a list of parts, *Cassilda* underlined in yellow pencil, twice; L.T. in the margin); **the master key** (`masterkey`: ordinary, Tool: Desert Rose's master key on a brass tag); **the yellow book** (unnatural, Evidence: a play bound in yellow cloth, a recipe card for a bookmark); **Lusk's envelope** (ordinary, Evidence: $2,000 in twenties); **the kitchen timer** (unnatural, Tool: wind it and it rings; on anything from the past, 2d4 and it stops a round). From 104's counter.

## Hidden hooks (the season arc file's "Hidden hooks in regular cases")

- **The line:** Hap, the first time you talk to him on day 2 (the dining room at lunch), lining up a putt on the carpet with no ball: "Along the shore the cloud waves break, the twin suns sink behind the lake." Then: "Huh. Where'd that come from? Chair yoga." One line, one scene.
- **The cast person:** **Lorraine Tibbs**, Miss Saguaro County 1952, room 108. She has the side and is being cast as **Cassilda**, the queen. Her garble starts small: on day 2 she introduces herself as "Cassilda" once, then catches it. Her fate follows the ending (dawn line): `clean`, she wakes up as herself and tells the aide her whole name; `costly`, she's herself but keeps looking at the empty chair across from her, like somebody's late for a fitting (the role is left empty); `worst`, she signs herself out at sunrise in her tiara and walks toward the desert, and nobody sees her again (cast for good: on stage in the finale).
- **The side:** the torn page in Miss Tibbs's lap ("It's my part. They gave me a part."), torn from the yellow book's cast list. Talk to her (day 1 on the hall or in the dining room, day 2 in the courtyard): Empathy (Read) or Persuade (Talk), or no roll once she has her pin back (`returned`). Bag or hide it at the debrief, or burn it in the 1955 range (Go on / Not yet). It changes nothing else in the case.
- **The cameo:** once, the first time the team comes into the dining room on day 2 (the lunch crowd): a figure in yellow rags by the kitchen hatch, face too smooth, gone when a cart of trays passes. Lead's first sighting ever: SAN 0/1. If Season 1 ended `worst`, the tall man with the ledger instead.
- **The yellow creep:** middle, as the Season 2 look; the page's yellow pencil is one of the small signs.

No other arc touches.

## Endings

| Label | Means |
| --- | --- |
| `clean` | The Visitor is broken. Edna is back in her own room by morning, the book is off the hall, Lusk's books are in your hands, it was done before 4:09 (clock < 3), nobody was lost, and the town stayed below Agency call. Room 104 is a room again. The state comes Monday, finds the ledger, and puts Desert Rose in receivership with Nurse Kemp running it: nobody gets moved. |
| `costly` | The Visitor is broken, but something wasn't: Edna, the book, the ledger, the clock, an agent, or the town. The state shuts Desert Rose and moves the residents to homes in Phoenix and Yuma. |
| `worst` | It was 4:09 when the team came into the yard (clock ≥ 3) and the book was still on the hall: Edna had already gone into the tank. The Visitor is broken, but in the morning 104 is a room again, Edna isn't in it, and her house slippers sit wet by the bed (in the yard they're at the tank's edge). |

## Marks

Per the season's marks plan, slot R3.

**Sets (3):**
- `s2-golden-years.end-clean` / `end-costly` / `end-worst` (Choice): by ending (`clean` scene broken, `costly` role left empty, `worst` cast).
- `s2-golden-years.side-hidden` / `side-bagged` / `side-burned` (Evidence): Miss Tibbs's torn page, hidden or bagged at the debrief, or burned in the 1955 range. Not set if the team never took it.
- `s2-golden-years.kept` (**Evidence, the slot mark**): the team kept Desert Rose's master key (an ordinary item from Lusk's safe) out of the case. High Water reads it: the key opens a locked place there, or starts a clue found.

**Reads (2, from 2 cases):**
- `s2-sunrise-service.door-open` / `door-shut` (R2's Place mark): Room 102 starts changed (see the rooms above). **Changes a door and a clue's place**, and open adds a roamer.
- `s2-still-life.end-clean` / `end-worst` (R1's ending): the Visitor a step weaker / stronger (6 HP). **Changes a fight.**

Big Hat names one of them in one line at the briefing (Still Life's first if both are set). With none: 102 changes only at night, and the boss is as tuned. Any mix plays.

## Cover stories

- Bureaucracy: **A state audit** (the inspectors take over; the night's trouble goes in their report as a staffing failure). +10 with `ledger`, −20 with the envelope kept.
- Persuade: **A carbon-monoxide leak** (a bad heater on the hall; residents confused; one wandered off and came back). +20 if Edna was saved.
- Weak (Luck): **Swamp cooler fumes.**
- Easy (quiet and still Clean): **A family complaint** (Persuade +30): a family toured, complained about the night staff, and left.
- Clean books' safe story: **Already filed: she wandered off and came back.**

## Big Hat's briefing (the date-shake stand)

Four topics (two asked): **Desert Rose** (+10% Bureaucracy this case), **The rooms** (+10% Search this case), **Edna** (+10% Empathy with Edna and Joyce), **The night aide** (Ruben covers Overstepping's first climb once). Spoiler-free answers only.
