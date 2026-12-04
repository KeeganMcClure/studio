# SECRET CASE FILE: Phase Four (FILE 11)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 032's frame, the bible and the season arc file's three sections this case needs (Hidden hooks in regular cases; Marks plan; Shift plan), slot R5, at the start of part B. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind.

Public frame: `games/black-lantern/specs/032-phase-four.md`. Where this file and the spec disagree, the spec wins on structure (counts, maps, budgets); this file wins on what things are. Sources: Chambers, *The King in Yellow* (1895): the play, Hali and its lake, the name Castaigne (from "The Repairer of Reputations"); Bierce's Carcosa as a city you never reach. Nothing later. The Yellow Sign is never drawn; the creep's signs are part A's own.

## The truth

- **The Townsite of Hali.** In the summer of 1895 the *Hali Lake & Townsite Company* (agent: **H. Castaigne**) platted a city on this bench above the river: forty blocks round an irrigation lake that would be dug "next season". It sold lots by mail to families back east, each with a prospectus and, as the company's gift, a play bound in yellow cloth. The plat was recorded with the county in October 1895. No lake was dug and no town was built. The county vacated the plat in 1902 for unpaid taxes (an **Order of Vacation**, still in the county's book).
- **The Vales.** Amos and Mercy Vale of Ohio sold their farm for **Lot 1, Block 1** and came west in 1896 with their son **Thomas** (12), Amos's mother **Ruth**, and their daughter **Hattie** (9). Hattie died of diphtheria at the railhead in Mountain Home, two days short. The rest reached the bench in October and found sagebrush and survey stakes. With no money left they dug in on their lot to wait for the company's town. Mercy set Hattie's place at every supper. They had two books: the Bible and the play. They read the play aloud all winter. All four died in the dugout in the blizzard of January 1897.
- **The Hollises.** In 1910 Ezra Hollis bought the bench at a tax sale for cattle. He found the dugout in the spring and the Vales in it, and buried them under the cottonwood by it, in a fenced plot with a board: VALE · 1897 · WAITING ON THE TOWN. The family kept the fence up for a hundred years. **Wade Hollis**, the site manager, is Ezra's great-grandson. His father sold the ranch to Meridale Homes in 2019.
- **Phase 4.** Meridale's survey crew set Phase 4's corners last spring from the oldest stones on the bench: the townsite's 1895 monuments. So Phase 4's streets lie exactly on Hali's, and **Sage Hen Court's cul-de-sac head is Lot 1, Block 1**, where the cottonwood and the fenced plot stood. Reporting a pioneer burial means a state archaeologist and a stop-work order. In April **Roy Meridale** told Wade to clear it before the crews came. Wade did it himself at five in the morning and pushed the tree, the fence, the board and what was under them into the berm along the south fence.
- **The house.** The Vales' lot is now a staked, platted, recorded lot on a named street with SOLD on it. The town they waited for has come. At night the house stands on Lot 1, finished, every light on, supper hot. It has no rooms of its own: Brightwater's houses are four floor plans, so the house borrows theirs. That's why the doors go wrong. By day a door in the same place in the same plan opens onto the next house round; at night every one of them opens into the house on Phase 4.
- **Ada.** Ada Okafor, nine, new in Brightwater, lonely, her parents fighting about money, found the house through her closet the first week of August. Mercy is kind to her. There's always a place set. Ada calls her Mom. Every night she stays longer. If she sits down in Hattie's chair and eats, the Vales stop waiting, and the sale closes.
- **The Land Agent.** What came in with the play: the company's agent, or what wore him. A tall man in a long dust coat lined with yellow, a surveyor's chain over his shoulder, a smooth pallid face, a transit on its tripod. He walks the bench at night, closing. When Hattie's place is filled, Lot 1 closes, and Hali goes on, lot by lot, over Brightwater: every house a room of the one house. On the last night he waits on Lot 1's back line by the cottonwood's stump, at his transit, to close.
- **What the builder hides (two things).** (1) The graves, bulldozed in April and told to nobody (the work order is in the construction trailer). (2) **Phase 4 will never be built.** The county denied its final plat in June: the bench's water right won't cover forty more houses. Meridale keeps selling Phase 4 lots on deposit (fifteen thousand each, thirty-one families) to pay its loans and finish Phase 3. **Brent Sayer**, Meridale's VP of land, runs that. Courtney sells it. Lorraine Pike at the county has the denial letter in the file.

## The cast (part A drew them; part B adds the Vales and Brent)

| Who | Map id / tab | Role |
| --- | --- | --- |
| Ada Okafor | `ada` / ADA | Nine. Going through her closet. |
| Rachel Okafor | `rachel` / RACHEL | Ada's mother. Talks about Ada freely (unless a mark). **Family** |
| Emeka Okafor | `emeka` / EMEKA | Ada's father. Wants out of the mortgage. **Family** |
| Courtney Vance | `courtney` / COURTNEY | Sales agent. Knows Phase 4's lots are sold on a denied plat |
| Wade Hollis | `wade` / WADE | Site manager, the Hollis great-grandson. Bulldozed the graves. The anonymous caller. **Find the truth** |
| Gary Lindgren | `gary` / GARY | Neighbor. His hammer's in the house on Phase 4. **The line** |
| Marisol Castillo | `marisol` / MARISOL | Neighbor. Her pie came back with five slices cut |
| Patty Dobbs | `patty` / PATTY | HOA social committee. **The cast person** (Camilla). Has the side |
| Lorraine Pike | `lorraine` / LORRAINE | County Recorder's clerk. The plat, the Order of Vacation, the denial |
| Mason | `mason` / MASON | Ten. Knows the mushrooms by the pond. On Phase 4 on night 2 looking for Ada |
| Mercy Vale | `mercy` / MRS. VALE | The mother at the table. Smooth pallid face. Not an enemy |
| Amos, Thomas, Ruth Vale | `amos`, `thomas`, `ruth` | At the table. Say almost nothing |
| Brent Sayer | `brent` / BRENT | Meridale's VP of land. The trailer fight |
| Two framers | (battle only) | The trailer fight |
| Deputy Kovacs | (no sprite) / DEPUTY KOVACS | **Local chief.** Sage County Sheriff, white pickup |

## The wrong doors (spec 026, tool 2) and the place door

**The ring (real trigger: the door in the same place in the same plan):** the Okafors' pantry, the Castillos' pantry, the Lindgrens' door into the house and the Dobbses' hall closet. **By day** (state `a`) each opens onto the next house round (Okafor → Castillo → Lindgren → Dobbs → Okafor). **At night** (state `b`, from night 1) each opens into the house on Phase 4, at its closet door; the way back takes you to the house you came in by. **Ada's closet** is a closet by day and opens into the house at night. All two-way. States change only on a turn of the day, off screen. The first wrong door the party goes through is the case's first shift horror.

**Coming through a wrong door into a house with its owner home** (Marisol, Gary by day, Patty at night): once per house, the owner sees you. "We got turned around: they're all the same house!" Persuade (Talk, +20) holds it; fail is Seen.

**The house on Phase 4's front door:** locked on night 1; on night 2 it stands open onto Phase 4 (two ways in: the closet, or through the danger zone).

**The place door (the slot mark):** night 2 only, a door in the house's back wall that wasn't there (cold air under it, wet leaves). It opens onto **Room 204, Hale Hall, Ashby College** (Ghost Light's town), at night in October, rain on the window. Its own door to the dorm hall won't open (voices running lines on the other side). Two-way wrong door. A desk drawer there has a first-aid kit and an energy drink (Sweep). **Choice:** shut it (Craft Fix, Occult Ward, or Melee Force it shut) or leave it. Set at the ending: shut → `door-shut`, else `door-open`.

Note for Ghost Light's builder: R6 reads `s2-phase-four.door-open` / `door-shut` as the marks plan says. The room is Hale Hall's Room 204. `door-open`: something came through (a claimant: a man in an 1896 dust coat with a deed in his hand, looking for his lot): an extra roamer, and a shortcut back to Ghost Light's hub. `door-shut`: 204 is sealed and scratching, and one clue moves to a second spot.

## Maps added in part B

| Map id | Name | When | What |
| --- | --- | --- | --- |
| `lot1` | LOT 1, BLOCK 1 | night 2 | **The finale area.** Out the house's back door: bare graded dirt to the lot lines, survey flags, the cottonwood's raw stump, the open dugout (a hole with a few rotten boards), the Land Agent at his transit at the far corner. Go in / Not yet two rows in front of him |
| `ashby` | A ROOM IN ASHBY | night 2 | The place door's far side (above) |

## Clues (threshold 3 of the first six; extras weaken the boss or open endings)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `ada` | Rachel, day 1 or 2 (no roll with no marks; a roll with `s2-high-water.lost`); Ada, day 1 or 2; her drawings | Empathy (Read) with Ada; Search (Sweep) the desk | Ada's been going through her closet into a finished house on Phase 4 since August. A family waits supper. She calls the woman Mom |
| `plat` | County records, by day: the plat books, the flat files, Lorraine; or starts found with `s2-high-water.saved` | History (Dig records), Search (Sweep); Bureaucracy (Paper) or Persuade (Talk) with Lorraine; or the long read (no roll, +1 clock) | Phase 4's streets lie exactly on the 1895 Townsite of Hali, never built, vacated 1902. Sage Hen Court's head is Lot 1, Block 1, sold 1896 to Amos Vale of Ohio |
| `graves` | Wade, day 2; the trailer's papers once Brent's settled; the berm on Phase 4 at night | Empathy (Read), Persuade (Lean); Search (Sweep) the trailer; Search (Sweep) or Forensics (Examine) the berm | A fenced pioneer grave stood under a cottonwood at Sage Hen Court's head. Meridale had it bulldozed into the south berm in April and told nobody |
| `denied` | Lorraine (day), the records terminal, Courtney (day 2), the trailer | Bureaucracy (Paper) with Lorraine; Computers (Crack it) the terminal or Courtney's laptop; Empathy (Read) Courtney; Bureaucracy (Paper) the trailer | The county denied Phase 4 in June (no water). Meridale is still selling its lots on deposit |
| `vales` | The house on Phase 4, at night: the photographs, the Bible; Mercy | Search (Sweep), History (Dig records); Empathy (Read) with Mercy | The family are the Vales, who bought Lot 1 in 1896 and died on it in January 1897 waiting for the town. Hattie, nine, died on the way. They set her place |
| `rooms` | Marisol, Gary (day); the house's kitchen at night | Empathy (Read), Persuade (Talk); Forensics (Examine) or Search (Sweep) the kitchen | The odd doors are the same door in the same plan. The house on Phase 4's rooms are Brightwater's: Marisol's counter, the Okafors' sofa, Gary's hammer |
| `monument` | Phase 4 at night, the stone at the cul-de-sac's corner | Search (Sweep), History (Dig records) | Bonus. A squared stone: H · L1 B1 · 1895. The survey crew used it. Reading it wakes the chainmen (the unnatural fight). Identify on the Land Agent is free |
| `agent` | **Hidden** (Mushrooms): the retention pond | High only | Bonus. The pond is a lake to the horizon, a city of towers on its far shore; on the near bank a tall man at a transit, sighting on you. Identify on the Land Agent is free |

Every template reaches night 2: `ada` is free with no marks and has two skill families besides; `plat` has a no-roll way; `graves`, `denied`, `vales` and `rooms` each take two or more skill families.

**Mushrooms:** Mason (Persuade Talk: "the little white ones by the pond after the sprinklers; Patty says they're poison; I ate one and saw a lake"), or Search (Sweep) the wet sod at the pond's edge.

## The deduction (Big Hat on the car phone, as the team turns day 2 into night 2)

"What's in that house, Agent?"
1. **"A family's squatting out there and luring the girl. Call the sheriff."** Wrong: clock +1, Phase 4's roamers start awake.
2. **"A family that bought that lot in 1896 and died on it waiting for the town. They want their girl at the table. The builder dug them up."** Right: needs (`vales` or `plat`) and (`graves` or `ada`). Effect: Ada comes home at your word (no roll), and Identify on the Land Agent is free.
3. **"Meridale's selling lots it can't build. That's what this is."** Half: needs `denied`. No cost, no help.
Picking 2 or 3 without its clues: "You're guessin'." No cost, no help. The Loose thread perk lets a guess through as usual.

## The soft clock (`G.flags.clock`): each night Ada stays longer

+1 each: the long read at the county; waiting in the car with the air on (heals 30%); the wrong deduction; the Family moment (it takes the evening); the Find the truth moment (it takes the afternoon); leaving Ada in the house when you call night 1 over; sitting down to supper with the Vales on night 2. Clock ≥3 on entering the house on night 2 with the play still on the table: she's already sat down. Never blocks progress.

## Choices that matter

- **`bookOut`:** take the play off the Vales' table (night 1 or 2; a glimpse is Disturbing). Burn it in the house's stove (Go on / Not yet) or keep it for the debrief. Boss weakening; needed for `clean`; decides `worst`.
- **`reported`:** the graves on record. Wade calls the state himself: the Find the truth moment (no roll, +1 clock), or Empathy (Calm) or Persuade (Lean) with Wade once `graves` is known. Boss weakening.
- **`adaBack`:** Ada home before the fight. No roll with Rachel along (`family`), her stuffed horse (`horse`, taken from her bed), or the right deduction; else Empathy (Calm, or Read −10) or Persuade (Talk); or sit down to supper (+1 clock). Boss weakening; needed for `clean`.
- **`adaN1`:** bring Ada home on night 1 (no roll: it's her bedtime, Mercy lets her go). Left there, the clock moves.
- **The side** (Patty's page): see Hidden hooks.
- **The place door:** shut or left open (the slot mark).
- **Mason** on night 2: walked home past the claimant (a debrief line).

## Overstepping (quiet case: Noticed first, then Local chief, Agency call, Federal agents; Local chief as a fight OFF)

| Act | Public? |
| --- | --- |
| Caught in a neighbor's house through a wrong door, the talk fails | Seen |
| The trailer fight with Brent's men | Seen (the site crew) |
| Showing a badge to Brent (a no-roll way past the fight) | Public |
| Anything in the house on Phase 4, on Lot 1, in Ashby, or on Phase 4 at night | Unseen (Luck, no penalty) |

Noticed: Courtney stops chatting; the HOA's group text lights up. Local chief: Deputy Kovacs parks behind the rental car; Lorraine wants paper, Courtney won't talk at all, Wade only to a Lean. Agency call: Big Hat. Federal agents: `feds()`. Wade covers the first climb once (the Phase 4 intel).

## Fights

| Fight | Kind | Skulls | Where | Card |
| --- | --- | --- | --- | --- |
| **Brent's men** (human) | Brent, two framers (Duane with a framing hammer, Luis with a tape and a pry bar) | 2 | The construction trailer, day 2, when the team comes to its door, until settled | Brent 9 HP, 40%, 1d3, flees at half; Duane 12 HP, 50%, 1d4+1; Luis 10 HP, 45%, 1d4, flees at half. Lean on them or Calm (or Read −10) stops it; so does a badge (public) |
| **The chainmen** (unnatural) | Two surveyors' chainmen in 1895 dusters, a sixty-six-foot chain between them, smooth faces | 2 | Phase 4 at night, when the monument is read | 12 HP each, 45%, 1d4; "Sixty-six feet" (all 0/1 SAN); burn; weak to fire and the Order of Vacation |
| **Roamers** (Phase 4, night 2) | `claimant` (a man in a dust coat with a deed, looking for his lot) guards Mason; `chainman` guards the Lantern Box in the lumber; `rodman` (a survey rodman with a striped rod) guards the berm | 2 / 1 / 1 | | 16 / 10 / 10 HP, unnatural, burn, townsite |
| **Boss: the Land Agent** | | 3 | Lot 1 | below |

### The boss: the Land Agent

- **Base:** 62 HP, DEX 9, 55%, 1d4+2 (the chain). Tags unnatural, burns, townsite. Weakness (Identify): **fire, and the Order of Vacation** (free with `monument`, `agent` or the right deduction).
- **Phase 1 (hat off, papers out):** the chain; **sign here** (one agent: POW×5 or they sign, and lose their next turn); **lot and block** ("Lot one, block one. Sold.": all, 0/1 SAN).
- **Phase 2 at half: he unrolls the plat.** +5% to hit; **the frames** (the lot goes to bare framing in the wind: all 1–3); heals 10 once unless `reported` or `bookOut`.
- **From round 7,** if Ada isn't home: he closes, and in the house Ada sits down in Hattie's chair (Severe, helplessness, once): `adaLost`.
- **Weakening (by kind: what you learned, who you reached):** `reported` −7, `bookOut` −7, `adaBack` −6. Marks: `s2-golden-years.end-clean` −6, `end-worst` +6 (the plan's `R3.end` read, one step either way). Total cut capped at 40%.
- Tuning: 8–12 rounds with none, 5–8 with all (tools/boss-sim.js, `landagent`).

## Horrors (net 6–10)

| Horror | Tier | Kind | Tags |
| --- | --- | --- | --- |
| The first wrong door (spec 026 notice) | Disturbing | unnatural | all |
| Ada's drawings: MOM over a pale woman | Unsettling | unnatural | |
| The Vales at the table, night 1 | Disturbing | unnatural | |
| The play's one line | Disturbing | unnatural | |
| The graves in the berm | Unsettling | helplessness | |
| The chainmen stand up | Severe | unnatural (on sight) | |
| The claimant (on sight) | Disturbing | unnatural | |
| Lot 1: the dugout open, the Agent at his transit | Shattering | unnatural | all, subj: the dark |
| The pond, High | Unsettling | unnatural | |
| Ada sits down | Severe | helplessness | all |
| The cameo (day 2, the sales office crowd; a lead's first sighting ever) | Unsettling (0/1) | unnatural | |
| The Land Agent | Boss | unnatural | |

Phobia subject: the dark. Trigger: Depression on Ada lost.

## Motivation moments

1. **Family** (night 1, the Okafor kitchen): Rachel and Emeka are fighting about the mortgage. Ada is on the stairs listening. The agent with Family sits on the stairs with Ada, then goes in and tells her parents about a fight of their own and how it came out, and sends them both up to her. Cost: +1 clock. Gives `family`: on night 2 Rachel comes through the closet with you, and Ada comes home to her with no roll.
2. **Find the truth** (day 2, Phase 4, with Wade once `graves` is known): the agent with Find the truth gets Wade to go with them to the berm with shovels and dig by hand until they find the board, VALE · 1897, and Wade calls the state archaeologist from his own phone, on the record. Cost: +1 clock. Gives `reported`.

## The hidden hotspot (Mushrooms)

The retention pond's south edge. High: the pond goes on to the horizon, a lake, with a city of towers on the far shore under the smoke, and on the near bank a tall man at a transit sighting on you. Clue `agent`, Unsettling.

## Items

- **Lantern Box:** the lumber pile on Phase 4, night 2 (the chainman guards it): First-aid kit, Road flare, Molotov.
- **Loot (5):** Energy drink, Bandage, Painkillers, Coffee, Road flare.
- **Case-only:** **the torn page** (`side`: unnatural, Evidence: a page of the play, a list of parts, *Camilla* underlined in yellow pencil, twice; P.D. in the margin in Patty's round hand); **the play** (`play`: unnatural, Evidence: a play bound in yellow cloth, a prospectus folded in it, HALI · A CITY ON THE LAKE); **the Order of Vacation** (`vacation`: ordinary, Tool: a certified copy from the county, 1902; Battle: on anything of the townsite, 2d4 and it stops a round, no roll); **Ada's horse** (`horse`: ordinary, Tool: a stuffed horse, one ear chewed).

## Hidden hooks (the season arc file's "Hidden hooks in regular cases")

- **The line:** Gary, the first time you talk to him on day 2, pulling his dust mask down to talk: "I wear no mask." Then: "...I mean, I do. Obviously. Where'd that come from. It's the smoke." One line, one scene.
- **The cast person:** **Patty Dobbs**, HOA social committee. She has the side and is being cast as **Camilla**. Her garble: on day 2 she introduces herself as "Camilla" once, then catches it. Fate by ending (dawn line): `clean`, she cancels the block party and comes over to say so, herself, loud; `costly`, she's herself, but the block party's name tags have one blank one she keeps putting out (the role left empty); `worst`, before dawn she walks east down the dirt road into Phase 4 with Pumpkin in her tote and isn't seen again (cast for good: on stage in the finale).
- **The side:** the torn page in Patty's tote ("I found it on the berm walking Pumpkin. It's a part! I did community theater in Twin Falls."). Empathy (Read) or Persuade (Talk), or no roll once `denied` is known (tell her Meridale's selling lots it can't build and she hands it over as "evidence for the HOA"). Bag or hide at the debrief, or burn it in the house's stove (Go on / Not yet). It changes nothing else.
- **The cameo:** once, the first time the team comes into the sales office on day 2 (the Phase 4 sales event crowd): a figure in yellow rags at the back by the brochure rack, face too smooth, gone when a couple steps between. Lead's first sighting ever: SAN 0/1. If Season 1 ended `worst`, the tall man with the ledger instead.
- **The yellow creep:** middle to late, part A's (the ribbon on the sales sign, the chalk, the pallid porch lights); the page's yellow pencil is one more.

No other arc touches.

## Endings

| Label | Means |
| --- | --- |
| `clean` | The Land Agent is broken. Ada is in her own bed by morning, the play is out of the house, the builder's lie about Phase 4 is in your hands and the graves are found (`denied` and `graves`), it was done before Ada sat down (clock < 3), nobody was lost, and the town stayed below Agency call. Lot 1 is dirt again. The state freezes Meridale's Phase 4 sales and the deposits go back. |
| `costly` | The Land Agent is broken, but something wasn't: Ada, the play, the builder's lie, the clock, an agent, or the town. |
| `worst` | The clock was at 3 when the team came into the house on night 2 and the play was still on the table: Ada had already sat down. The Land Agent is broken; at dawn Ada is found asleep on the bare lot, and for a long time she answers only to Hattie. |

## Marks

Per the season's marks plan, slot R5.

**Sets (3):**
- `s2-phase-four.end-clean` / `end-costly` / `end-worst` (Choice): by ending.
- `s2-phase-four.side-hidden` / `side-bagged` / `side-burned` (Evidence): Patty's page. Not set if never taken.
- `s2-phase-four.door-open` / `door-shut` (**Place, the slot mark**): the place door onto Room 204 in Ashby, left open or shut. Set at the ending.

**Reads (2, from 2 cases):**
- `s2-high-water.saved` / `lost` (R4's People mark). **Saved:** the person from Port Gideon calls Big Hat: they dreamed of streets laid out in dirt by a lake that was never dug, and a name, Hali; `plat` starts found (red thread). **Lost:** they've been calling the next scene's people: they called the Okafor house at night and told Rachel Ada had a lovely part; Rachel won't talk about Ada without Empathy (Read) or Persuade (Talk), or telling her who you are (Seen). **Changes a clue.** With neither: Rachel talks freely.
- `s2-golden-years.end-clean` / `end-worst` (R3's ending): the Land Agent a step weaker / stronger (6 HP). **Changes a fight.**

Big Hat names one in a line at the briefing (Golden Years' first). With none: Rachel talks freely, `plat` is found the usual ways, and the boss is as tuned. Any mix plays.

## Cover stories

- Bureaucracy: **A state stop-work order** (a pioneer burial on Phase 4; the archaeologist's report covers the night's trouble as trespassers on a closed site). +10 with `graves`, +10 more with `reported`.
- Persuade: **Foundation settling** (doors sticking and swinging; the families were spooked; Meridale pays for repairs to keep it quiet). +20 with `denied`.
- Weak (Luck): **Smoke inhalation.**
- Easy (quiet and still Clean): **Buyers who walked** (Persuade +30).
- Clean books' safe story: **Already filed: a kid sleepwalking.**

## Big Hat's briefing (a display motorhome on an RV lot)

Four topics (two asked): **The doors** (+10% Search this case), **Ada** (+10% Empathy with Ada and Rachel), **The builder** (+10% Bureaucracy this case), **Phase 4** (the caller, Wade, covers Overstepping's first climb once). Spoiler-free answers only.
