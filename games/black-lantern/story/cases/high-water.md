# SECRET CASE FILE: High Water (FILE 10)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 031's frame, the bible, the Season 2 arc file's hidden hooks and its marks plan (slot R4), at the start of part B. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind.

Public frame: `games/black-lantern/specs/031-high-water.md`. Where this file and the spec disagree, the spec wins on structure (counts, maps, budgets); this file wins on what things are. Sources: Chambers, *The King in Yellow* (1895), for the play and its roles; Bierce, "An Inhabitant of Carcosa", for the dead who don't know the hour has passed. Nothing later. The Yellow Sign is never drawn.

## The truth

- **Port Gideon, Illinois.** Two thousand people under a limestone bluff on the Illinois River. Lock and Dam 21 was built 1936–38 by a federal relief crew. **March 9, 1938:** the river-side cofferdam broke in high water and filled the lock pit in four minutes. Seven men drowned in it, among them the crew's walking boss (the levee-camp word for a foreman), **Elam Cutter**. Four of the seven were never brought up. The Corps poured the land wall that spring anyway. The town has a saying for it: the lock's got a crew that never clocked out.
- **June 14, last year, 11:50 PM.** The towboat *Miss Lorraine* (Gideon Towing, Captain **Lyle Brandt**) was locking down with six barges. The stern barge's line fouled on a wall timber, and Brandt told deckhand **Danny Varga** (24) to go down the chamber ladder and clear it. Then Brandt, who had been at a pint of rye in the pilothouse since Peoria, radioed the control house "all clear, take her down" without a head count. Lock operator **Ronnie Kask** started the drain at 11:52 without looking at the camera. The barge settled with the water and pinned Danny against the wall. He was held under as the chamber emptied.
- **The report.** Gideon Towing's office wrote it the next morning, and the company's insurer wanted a drunk deckhand: *"Deckhand suspected intoxicated; fell between barge and lock wall during lockage."* Five men signed it: **Brandt** (master), **Wes Toller** (deckhand, nineteen, scared for his job), **Ronnie Kask** (lock operator), **Gus Pruitt** (the grain terminal's foreman, who "saw him stagger" from the dock and saw nothing; the terminal's barge contract is Gideon Towing's) and **Pat Hennessey** (lockmaster, who approved it). Hennessey also rubbed out three words in the lock log, *"no headcount given"*, and wrote *"headcount 6 of 6"* over them, to keep the Corps off his crew. Danny's blood alcohol came back 0.00. The county mailed his mother the letter; it's in the stack of mail on her kitchen table she hasn't opened since June. Danny was two years sober; his chip is taped to the corner of his photo.
- **What walks out of the lock.** The cofferdam crew of 1938, and Danny with them. Bierce's dead: they don't know the hour has passed. To them it's still the night shift in 1938, and they've been on it eighty-eight years with nobody to relieve them. A lie told over a drowned man owes the river a man, and the river collects in kind: the men who signed the lie are written into Elam Cutter's time book as **RELIEF**. Since May, with the river at its highest since 1938, every night when the lock drains at midnight the crew walks up the chamber stairs, wet to the skin, into town, and stands at the doors of the signers until the lock fills again. On the crest (night 2), the walking boss calls the relief down. Whoever answers goes down the stairs and into the wall.
- **The play's part in it.** Our Act I has a shore where the cloud waves break and a toll taken at the water's edge. The river at Port Gideon, at the crest, is being cast as that shore, and its drowned crew as the chorus that waits there. It needs someone to keep the gate and take the toll.
- **The side.** In the back of the lock log since the morning after the first night they walked: a page of a play, not a lock form, a list of lines, one role underlined in yellow pencil: **THE TOLLMAN**, *who opens the gate at the water and takes what is owed.* In the margin, in pencil, in a hand nobody wrote: *Pat*. **Pat Hennessey is the cast person.** He reads it every night at the console, and he keeps the lock cycling at midnight whatever the river does. "The barges have to move" is what he says. His garble: meeting the team, he says "Lockmaster— Tollman. Hennessey. Pat Hennessey." once.
- **Joe Varga** (31, Danny's older brother, a welder at the terminal) has sat on the lock wall every night since the third night, when he saw Danny walk up the stairs in his life vest. He followed the crew and knows whose doors they stand at. He knows the river is coming for Brandt on the crest. He means to get there first: on night 2 the *Miss Lorraine* is tied up below the lock with Brandt asleep in the pilothouse, and Joe has his deer rifle on the bollard. "The river's not getting him. I am."

## The cast (part A drew them)

| Who | Map id / tab | Role |
| --- | --- | --- |
| Pat Hennessey | `hennessey` / HENNESSEY | Lockmaster. **The cast person.** Has the side in the log. Reachable. |
| Joe Varga | `joe` / JOE | Danny's brother, with the rifle. The soft clock's man. |
| Lyle Brandt | `brandt` / CAPT. BRANDT | The captain. Drunk on watch; gave the all clear. Can confess. |
| Ronnie Kask | `ronnie` / RONNIE | Lock operator who drained it. Signer. In the bar fight. |
| Wes Toller | `wes` / WES | Deckhand. Signer. Saw the bottle (clue `watch`). |
| Gus Pruitt | `gus` / GUS | Grain foreman. Signer who saw nothing (clue `doors`). |
| Irene Varga | `irene` / MRS. VARGA | The mother (clue `sober`). |
| Dot | `dot` / DOT | Bartender. Knows 1938 (clue `cofferdam`). Says **the line**. |
| Skeeter | `skeeter` / SKEETER | Bait shop. Gossip. Sells the Mushrooms. |
| Buck and Merle Lutz | `buck`, `merle` | New in part B. Brandt's mates, in the bar fight. |
| Danny Varga | `danny` | New in part B. Drowned, in his life vest. |
| The crew of 1938 | `d1`–`d3` | New in part B. Work clothes from 1938, wet through, grey. |
| Elam Cutter | boss | **The Walking Boss.** |

## Maps added in part B

| Map id | Name | When | What |
| --- | --- | --- | --- |
| `chamber` | THE CHAMBER FLOOR | night 2 | **The finale area.** Forty feet down in the drained lock, reached from the foot of the chamber stairs (11, 16 on the lock map) on night 2 only. Mud and puddles, the lower gates weeping, black walls, the floodlights a long way up. The crew of 1938 stand in two lines facing the gates; the Walking Boss calls the roll in front of them. Go in / Not yet on row 6. The way back up is at the bottom, never through his spot. |

The lock's full and drained versions stay as part A built them (full by day, drained at night), set on each turn of the day. Night 2's drain is the real trigger: the crest's lockage. No reality shift (spec 026).

## Clues (threshold 3 of the first seven; extras weaken the boss or open endings)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `drowned` | Night 1, the lock wall, when the chamber drains (cutscene) | none | Men in 1938 work clothes walk up out of the drained chamber, and one in a modern life vest: Danny |
| `doors` | Night 1, Main Street, the wet footprints (Forensics Examine, Search Sweep, Survival Track); day 2 Gus at the terminal (Persuade Talk, Empathy Read); or Joe on night 1 (Empathy Read, +10 with the Joe intel) | | They walk to the doors of the five men who signed Danny's report and stand there till the lock fills |
| `report` | Day 2, the towing office (Bureaucracy Paper trail, Persuade Talk; Credentials if the chief's in; or the long read, no roll, +1 clock) | | The report: "suspected intoxicated", five signers |
| `sober` | Irene, the Varga kitchen (free talk, either day); or the unopened mail on the table (Search Sweep) | | Danny was two years sober; the coroner's letter: blood alcohol 0.00 |
| `log` | The control house's lock log (day 1: Search Sweep or Forensics Examine, seen by Ronnie; night 1 and day 2: Hennessey's there, Persuade Talk); or the Duty moment | | June 14: "all clear" at 11:50, drain at 11:52, and under "headcount 6 of 6" the rubbed-out words "no headcount given" |
| `watch` | Day 2, Wes on the towboat's deck (Empathy Read, Persuade Talk); or Danny's footlocker in the galley | | Brandt was drinking on watch, sent Danny down the ladder and called the all clear without a head count |
| `cofferdam` | The Lock Tender: Dot (Persuade Talk, Empathy Read), the photo wall (History Dig records, Search Sweep); or the night 1 fight's brass time check | | March 1938: the cofferdam broke; seven drowned, the walking boss Elam Cutter among them, four never recovered |
| `timebook` | Night 2, the guide wall over the upper gates (a drowned man guards it) | none | Elam Cutter's time book: seven names, Danny Varga's in wet pencil, and under RELIEF five more: the signers. Identify on the boss is free |
| `line` | **Hidden** (Mushrooms): the cleat with the yellow rag on the mooring wall (26, 24) | High only | A drowned hand under the water, still holding a line made fast to the cleat. Danny went down to clear a line. Brandt confesses with no roll when told |

Every template reaches night 2: `drowned` is free; `sober` is free; `doors` takes Forensics, Search, Survival, Persuade or Empathy; `report` has a no-roll way; `cofferdam` takes Persuade, Empathy, History or Search, or the fight.

## The deduction (Big Hat on the rental car's radio as day 2 turns to night 2)

"What's walkin' out of that lock, Agent?"
1. **"Somebody in waders, scaring the men who signed."** Wrong: clock +1, and night 2's roamers start awake.
2. **"The crew that drowned building it, and Danny. They're on a shift that never ended, and they want the men who lied about him to relieve them."** Right: needs (`cofferdam` or `drowned`) and (`doors` or `report`). Effect: Joe can be reached on night 2 with no roll, and Identify on the boss is free.
3. **"Danny Varga, come back for the men who killed him."** Half: needs `sober` or `watch`. No cost, no help.
Picking 2 or 3 without its clues: "You're guessin'." No cost, no help. The Loose thread perk lets a guess through as usual.

## The soft clock (`G.flags.clock`): the crest

+1 each: catfish and a long sit at the Lock Tender (a rest, heals 30%); the long read at the towing office; the wrong deduction; the Revenge moment. Clock ≥3 when the team reaches the chamber floor: the crest has come and the roll is being called. Never blocks progress.

## Choices that matter

- **`side`: Hennessey's page.** Ask for it (Empathy Read or Persuade Talk at −10, once `log` is found), or he gives it in the Duty moment. Burn it in the towboat galley's stove (askNotYet), or keep it for the debrief's bag or hide.
- **`reached`: reach Hennessey** (the Duty moment, day 2, the control house; only if the bar fight was talked down or never met). Boss weakening.
- **`confess`: Brandt tells it true** (day 2, the galley): Persuade Lean on him with `watch` or `log`; Empathy Read at −10 with any of `watch`, `log`, `sober`; or plainly with `line`. Boss weakening; needed for `clean`.
- **`joe`: reach Joe** before the fight: the Revenge moment (day 2, the kitchen; time), or on night 2 at the wall (Persuade Lean, Empathy Calm, or no roll with the right deduction): `reached`, and he comes down with the team. Drawing a gun on him (public, the loudest thing in the case) takes the rifle but he goes in cuffs: `cuffed`, no weakening. Untouched (`null`): from round 7 of the boss he fires on the *Miss Lorraine*'s pilothouse. Boss weakening when `reached`; no shot needed for `clean`.
- **The bar fight** (day 2): talked down or fought.

## Overstepping (open case: Local chief, Agency call, Federal agents; Local chief as a fight OFF)

| Act | Public? |
| --- | --- |
| Going through the lock log on day 1 | Seen (Ronnie) |
| Forcing Danny's footlocker | Seen (Wes) |
| The bar fight with the Lutz brothers and Ronnie | Public (the bar talks) |
| Drawing a gun on Joe on night 2 | Public |
| Anything on the chamber floor | Unseen (Luck, no penalty) |

Local chief: Chief Darla Keck parks her cruiser behind the rental car; the towing office wants Credentials or Persuade, and Gus won't talk without a roll at −10. Agency call: Big Hat on the car radio. Federal agents: `feds()`. The lockmaster intel forgives the first climb once.

## Fights

| Fight | Kind | Skulls | Where | Card |
| --- | --- | --- | --- | --- |
| **The signers' table** (human) | Ronnie Kask, Buck and Merle Lutz, at a booth at the Lock Tender on day 2: drop the file | 2 | The Lock Tender, day 2, first time in | 9 / 9 / 8 HP, 45%, 1d4(+1); flee at half. Persuade's Lean on them, Empathy's Calm (talk to Ronnie, not them), or Read at −10 stops it |
| **The crew at the door** (unnatural) | Two of the 1938 crew at the towing office's door on night 1, when you read the brass check on one | 2 | Main Street, night 1 | 12 HP each, 45%, 1d4; "river in the lungs" (one: SAN 0/1); the brass check calls the time (Stunned) |
| **Roamers** (the lock, night 2) | `deckhand` guards Joe on the land wall; `drowned1` the Lantern Box on the mooring wall; `drowned2` the time book on the guide wall | 2 / 1 / 1 | | 16 / 10 / 10 HP, unnatural, drowned |
| **Boss: the Walking Boss** | | 3 | The chamber floor | below |

### The boss: the Walking Boss (Elam Cutter, 1938)

- **Base:** 62 HP, DEX 10, 55%, 1d4+2 (a pike pole). Tags unnatural, drowned. Weakness (Identify): **the true time** (the brass time check, called out, stuns it a round); fire does nothing to wet wood. Identify free with `timebook`, `line`, or the right deduction.
- **Phase 1 (calling the roll):** the pike pole; **roll call** (one agent: POW×5 or they answer "Here" and lose their next turn); **the crew turns** (all: SAN 0/1).
- **Phase 2 at half: the culverts open.** The river comes back into the chamber round their knees. +5% to hit, **high water** (all 1–3), and it mends 10 once unless `confess` or `reached`.
- **From round 7,** if Joe still has his rifle, a shot from the wall: Brandt is hit in the pilothouse (Severe, violence, all, once).
- **Hennessey on the stairs** (worst only): he comes down the chamber stairs in his work jacket with his page. "Fill her, Elam?" The Walking Boss: "Fill her."
- **Weakening (by kind: what you learned, who you reached):** `confess` −8, `reached` −8, `joe` reached −6. Marks: `s2-sunrise-service.end-clean` −6, `s2-sunrise-service.end-worst` +6. Total cut capped at 40%.
- Tuning: 8–12 rounds with none, 5–8 with all (tools/boss-sim.js `walkingboss`).

## Horrors (net 6–10)

| Horror | Tier | Kind | Tags |
| --- | --- | --- | --- |
| Night 1: men walking up out of the drained chamber | Severe | unnatural | all, subj: deep water |
| The cameo (lead, first sighting only) | Unsettling | unnatural | |
| The crew at the door (on sight, the fight) | Disturbing | unnatural | |
| The hand on the line, seen High | Unsettling | unnatural | |
| The chamber floor: the crew in their lines, the walls weeping | Shattering | unnatural | all, subj: deep water |
| Brandt shot (only if Joe still has the rifle) | Severe | violence | all |
| The Walking Boss | Boss | unnatural | |

Phobia subject: deep water. Paranoia trigger: talking to Hennessey before he's reached (he's hiding the page), and to Brandt before he confesses.

## Motivation moments

1. **Duty** (day 2, the control house, if the bar fight wasn't fought): Hennessey runs the noon lockage. The agent with Duty (or the lead) stands it with him by the book, every man counted by name at every step, the way it should have been done for Danny. Costs a route: only there if the bar was settled by talk or never met. Gives `reached`, the clue `log` (the true page) and the side.
2. **Revenge** (day 2, the Varga kitchen): Joe at the table cleaning the deer rifle. The agent with Revenge (or the lead) tells him what they wanted to do to someone once, and what it cost them. Costs time (clock +1). Joe takes the bolt out of the rifle and gives it over: `joe` reached.

## The hidden hotspot (Mushrooms)

The cleat with the yellow rag on the mooring wall (26, 24). High: the rag isn't tied to anything you can see. Under the brown water, a hand in a work glove holds a line made fast to the cleat, and doesn't let go. Clue `line`, Unsettling. **Mushrooms:** Skeeter's coffee can under the counter ("for the walleye"): Persuade Talk, or cash.

## Items

- **Lantern Box:** on the mooring wall by the far bollard, night 2 (a drowned man guards it): First-aid kit, Salt, Road flare.
- **Loot (5):** Booze, Cigarettes, Energy drink, Painkillers, Bandage.
- **Case-only:** **the side** (unnatural: a page of a play, THE TOLLMAN underlined in yellow pencil, *Pat* in the margin); **the brass check** (unnatural, Tool: LOCK & DAM 21 · W.P.A. · 1938 · No. 7, from the night 1 fight; battle: call out the true time, every drowned enemy is Stunned a round, once a fight); **the log page** (ordinary, Evidence: June 14's true page, from the Duty moment).

## Arc touches (quiet; never in public text)

- **The line:** Dot, night 1, pouring Brandt's third, to nobody: "The twin suns sink behind the lake." Then: "Last call's at one."
- **The cast person:** Hennessey. "Lockmaster— Tollman." once.
- **The side:** above. Burned in the galley stove sets `.side-burned`.
- **The cameo:** night 1 at the lock, at the far end of the dam walkway in the fog: a figure in yellow tatters, too smooth a face, gone when the searchlight comes back round. If Season 1 ended `worst`, the tall man with the ledger.
- **The creep:** the yellow rag, the chalk mark, the playbill (part A), and Dot's glasses.

## Endings

| Label | Means |
| --- | --- |
| `clean` | The Walking Boss is broken before the crest (clock < 3). Joe never fired, Brandt told it true, the page is out of Hennessey's hands, nobody was lost, and the town stayed below Agency call. The crew goes back down for good; the lock fills and stays filled. Hennessey closes the lock for the crest and retires. |
| `costly` | The Walking Boss is broken, but something wasn't: the clock, Joe's shot, the confession, the page, an agent, or the town. |
| `worst` | The crest came (clock ≥ 3 at the chamber floor) and Hennessey still had his page: he came down the stairs as the Tollman. The Walking Boss is broken, but by morning Hennessey is gone, walking downriver on the levee in his life vest. |

## Marks

**Sets (3):**
- `s2-high-water.end-clean` / `end-costly` / `end-worst` (Choice): by ending.
- `s2-high-water.side-hidden` / `side-bagged` / `side-burned` (Evidence): bag or hide at the debrief, or the galley stove. Not set if Hennessey kept his page.
- `s2-high-water.saved` / `s2-high-water.lost` (**People**): saved when the page was taken from Hennessey and the ending isn't `worst` (he retires and goes to his sister's in Cape Girardeau); lost otherwise (he walks downriver, cast).

**Reads (2, from 2 cases):**
- `s2-golden-years.kept` (R3's Evidence mark: an ordinary item the team kept). Danny's footlocker in the galley is padlocked; whatever the team kept from that case opens it with no roll, like it was made for it. **Changes a door.** With no mark: Melee Force it (seen) or Craft Fix it. The line never names the item, so it fits whatever Golden Years keeps.
- `s2-sunrise-service.end-clean` / `s2-sunrise-service.end-worst` (R2's ending): the Walking Boss a step weaker / stronger (6 HP). **Changes a fight.** `end-costly` changes nothing.

Big Hat names the case in one line at the briefing when either is set.

Note for Phase Four's builder: read `s2-high-water.saved` / `s2-high-water.lost` as the marks plan says (R5's People read). The person is Pat Hennessey: saved, he calls Big Hat from his sister's in Cape Girardeau with a tip; lost, someone close to him (his sister, Maureen) won't talk without a roll. Note for Golden Years' builder: this case reads `s2-golden-years.kept` as listed in `seasons/season-2.js`; set exactly that id, or change this case's reads and the season list together.

## Cover stories

- Persuade: **Debris in the lock** (a drift jam in the culverts; Corps divers working nights in the high water). +10 if Brandt confessed.
- Bureaucracy: **A reopened report** (the feds reopened Danny's accident; the town's nerves did the rest). +10 with `report`.
- Weak (Luck): **Swamp gas off the river.**
- Clean books' safe story as always: **Already filed: a flood.**

## Big Hat's briefing (a picnic shelter at an empty boat ramp)

Four topics (two asked): **The lock** (+10% Search this case), **The accident** (+10% Bureaucracy this case), **Joe Varga** (+10% Empathy and Persuade with Joe and Irene), **The lockmaster** (Hennessey calls the chief off once: Overstepping's first climb forgiven once). Spoiler-free answers only.
