# SECRET CASE FILE: Callback (LANTERN 04, Season 2's first agency case)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 027 (Season 2's additions), spec 014's frame (with spec 015), the bible, and the Season 2 arc file's "LANTERN 04: Callback" section, its marks plan and its shift plan. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind; public text calls it `LANTERN 04` only.

Public frame it fills in: `games/black-lantern/specs/027-season-2-agency-cases.md` over `specs/014-first-agency-case.md` and `specs/015-later-agency-cases-and-finale.md`. Where this file and a spec disagree, the spec wins on structure (counts, budgets, card style); this file wins on what things are. The arc file (`story/SPOILERS-agency-arc-season-2.md`) wins on arc secrets.

## The card (spec 014's right-hand cells)

| Field | Value |
| --- | --- |
| Number | `LANTERN 04`, the black folder card (spec 009, step 3), pinned on Season 2's board. Not the finale. |
| Title | `CALLBACK` |
| Town (on the card) | `ANTLER FLATS` |
| Place line (after `AGENCY CASE · `) | `ANTLER FLATS, WY` |
| Hook, line 1 | `A photo nobody pinned.` |
| Hook, line 2 | `She's been gone since February.` |
| Unlock count | In `seasons/season-2.js` only (from the arc file). |
| Big Hat's unlock lines | Already in `seasons/season-2.js` `text.unlock['lantern-04']`. |
| Heaviest themes | One of the agency's own, wearing someone else's whole life; a town that does something every night and forgets it every morning. No gore past a wound. Dot is never hurt on screen. |

## The truth

- **Dot Ferrell**, the Records clerk who vanished in LANTERN 01 (February). A side crossed her desk the week before: Camilla's lines, filed in with Season 1's evidence as if it had always been there. She read it. She was cast. She was sent to callback.
- **Antler Flats, Wyoming**, county seat of Sage County, nineteen hundred people, March: thaw, mud, old snow in the ditches, a chinook wind that won't quit. Dot works the night dispatch desk in the courthouse basement as **Camilla Ross**, and the whole town remembers her from kindergarten. The county's paper agrees: every record about her is too neat and freshly reprinted (Bureaucracy finds the toner still warm).
- **What the town does:** after the bars close, the town walks to the high school gym and plays the masquerade scene, masks and all, and nobody remembers it in the morning. Antler Flats is where the King rehearses his chorus.
- **The 911 calls are scenes:** a man reporting a party where a stranger won't take off his mask; a woman reporting that the lake is in the wrong place (there's no lake: the reservoir has been dry since 2002); a kid asking if the second sun is normal. The calls come in before the things they describe.
- **The Prompter**, the King's stagehand, lives in the town's phone lines and feeds everyone their lines. Dispatch is its booth. Its body is in the old switchboard room under the courthouse, behind dispatch's steel door: a man's height of coiled phone cord, a yellow rag hung where a face should be, a headset for a mouth.

## Arc reads (spec 027: every closed regular case; anything missing is neutral)

| Read | Mark ids | What it does here | With none |
| --- | --- | --- | --- |
| Each closed regular case's ending | `s2-<case>.end-clean` / `end-costly` / `end-worst` for Still Life, Sunrise Service, Golden Years, High Water, Phase Four, Ghost Light | Each `clean` is a scene the Prompter never learned: −4 HP each (the case's `end` reads together never move it more than one step, −8 to +4 in all); each `worst` +4, capped as above | Tuned HP |
| Each hidden side | `s2-<case>.side-hidden` | Dot knows the paper: +10 per hidden side (up to +20) to freeing her; one hidden side gives one ad-lib that needs no roll in the boss fight | No bonus |
| Any People mark saved | `s2-still-life.saved`, `s2-high-water.saved` (R1, R4) | That person once called this dispatch line: the clue `calllog` starts found (its red thread in the Case file) | Found by Search at the dispatch log |
| A People mark lost | `s2-still-life.lost`, `s2-high-water.lost` | One stand-alone line in the call log: a name the team knows, and the line went dead. No mechanic. | — |
| Season 1's finale | `past[0].finale` | `costly`: Big Hat's photo is in a Records evidence sleeve ("Upstairs had it. Upstairs don't know I took it."). `worst`: the call log's last call is a man reading names off a list. No mechanic. | Neutral |

Board strings: it reads every closed regular case, so the `TIED TO` line lists up to three and `+ n MORE` (spec 027).

## The cast

| Who | Map id / tab | Role | Weird trait |
| --- | --- | --- | --- |
| **Dot Ferrell** as **Camilla Ross** | `dot` / `CAMILLA`; `DOT` once she answers to it | The night dispatcher. Kind, quick, a little too sure of her own childhood. The heart of the case. **The cast person.** | — (the garble is hers) |
| **Sheriff Hank Brodie** | `brodie` / `SHERIFF BRODIE` | Sixties, sheepskin coat, a mustache like a push broom. Remembers Camilla as his paper girl. Not in on it; plays the masquerade every night and doesn't know. | the mustache |
| **Marla Voss** | `marla` / `MARLA` | County clerk. Has been reprinting the county's records for a month because "the old ones went yellow." The **Find the truth** moment. | a green eyeshade, ink-black fingertips |
| **Ruthie Kemmer** | `ruthie` / `RUTHIE` | The day dispatcher. Sixty, tall beehive, thirty-one years on the console. The only one who says the night girl started "last month, wasn't it?" and then can't say why she said it. | the beehive |
| **Wes Daly** | `wes` / `WES` | Cook and owner of the Bluebird Café. | — |
| **Tammy Daly** | `tammy` / `TAMMY` | Wes's daughter, waitress, nineteen. | — |
| **Lyle Ostrander** | `lyle` / `LYLE` | Manager of the grain co-op. Wears earmuffs in all weather. | earmuffs |
| **Earl Tafoya** | `earl` / `EARL` | The high school's custodian. A key ring the size of a dinner plate. Finds the gym swept every morning and didn't sweep it. | the key ring |
| **Brynn Okes** | `brynn` / `BRYNN` | Eleven. The kid who called about the second sun. | — |
| **Shirley Pratt** | `shirley` / `SHIRLEY` | Runs the trailer court. A ferret named Deputy on her shoulder. | the ferret |
| **Townsfolk** | `f1`–`f4` | A ranch hand, an old man at the counter, students; at night in the gym, dancers in pallid masks | — |
| **The cameo** | `tatters` | Night 1, the far end of the trailer court lane: a figure in yellow tatters with too smooth a face, gone when you walk over. First sighting ever: lead SAN 0/1. If Season 1 ended `worst`, the tall man with the ledger instead. | — |
| **The Prompter** | boss, `THE PROMPTER` | The boss | — |

## The maps

| Map id | Name on screen | When | What's there |
| --- | --- | --- | --- |
| `town` | MAIN STREET | day and night | Sage County Courthouse (brick, white cupola), the Bluebird Café, the Antler bar, the grain co-op's elevator; Main Street in thaw mud; the high school (PRONGHORNS); the trailer court lane with four trailers, Camilla's the third; propane tanks, a clothesline, a dumpster; a pay phone on the café's wall; the rental car on Main (the turns of the day). West: the county road out to the reservoir. East: the highway (not yet). |
| `cafe` | THE BLUEBIRD CAFÉ | day; night 1 till close | Counter and stools, two booths, the pie case, the phone on the wall, a window on Main. |
| `courthouse` | THE COURTHOUSE | day and night | The hall: four county portraits on the back wall (**the changed room**: between visits their faces change), the clerk's counter with its stacks of fresh reprints and a copier, the bulletin board, the flag, the stairs down to dispatch. |
| `dispatch` | DISPATCH | day and night | The basement: the console along the back wall (radio, two screens, the 911 phone), the desk, a county map, the coffee maker, the call log binder, the steel door marked SWITCHBOARD · NO ENTRY. Ruthie by day, Camilla by night. |
| `switchboard` | THE SWITCHBOARD ROOM | night 2 only | **The finale area.** Behind the steel door (Go on / Not yet): an old cord switchboard lit along the back wall, cords coiled over everything, a yellow rag on a hook. The call sheet taped inside the switchboard's panel (the reveal). The boss. |
| `gym` | THE GYM | day; nights (after the bars close) | Bleachers, the Pronghorns banner, the scoreboard, the stage. At night the masquerade: townsfolk in pallid masks, dancing to no music (part B's scene; part A shows them standing in their places). |
| `trailer` | CAMILLA'S TRAILER | day and night | Kitchenette, a couch, a table with a radio scanner, a bed at the far end, the fridge covered in photos of Camilla growing up here (all reprints, all the same paper). |
| `reservoir` | THE RESERVOIR ROAD | day and night | The county road west out of town along a fence, sagebrush, old snow, a cattle guard, a mile marker; the dam's embankment and the dry reservoir: cracked mud, a boat ramp going down to nothing, a NO WAKE buoy lying in the dirt. Where the lake call's real moment settles. |

**Days:** day 1 (afternoon) → night 1 → day 2 → night 2, each turn a Go on / Not yet that names what closes (the café at night; Marla's office after day 2). Part A's stand-in turns are at the rental car.

## Shifts (spec 026; the arc's shift plan: garble, out of order, changed room)

| Tool | Where | What it does | Hides or reveals | SAN stake |
| --- | --- | --- | --- | --- |
| **Garble** | Dot's name. Her own lines where she says "Camilla" type garbled and settle; once per area at low SAN the lead card garbles (case `garble: true`); any account agent's name garbles first | Losing yourself | Reveals: one of her lines settles on "Dot" before "Camilla" the first time; that's the clue `name` | Casting moments: unnatural, Disturbing (Severe for an account) |
| **Out of order** | The 911 calls. Each call plays early, at the dispatch desk on night 1 (Log `??:??`), and its real moment plays later: the lake call at the reservoir on day 2, the masked stranger in the gym on night 1 after the bars close, the second sun from Brynn on day 2 at the café | Time slipping | Reveals: hearing the call first lets the team be there (a clue each) | The call's real moment: Unsettling, unnatural |
| **Changed room** | The courthouse hall's four portraits: state `a` (four county founders) and `b` (the same frames, the faces moved one along, and the last is Camilla in 1952 clothes). Changes off screen while you're out | Dread | Reveals: in state `b`, Search on the last portrait finds the frame newer than the others (`portrait` clue) | First time you see `b`: Disturbing, unnatural (`noticeShift`) |

Never stranded: every map links back to Main Street by an ordinary door; the switchboard's steel door works both ways once open.

## Clues (threshold plus bonus: 3 of the six marked * open the switchboard door on night 2)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `reprint`* | Courthouse: the clerk's counter | Bureaucracy (Paper trail), Search | Every record with Camilla Ross on it was printed in the last thirty days, on the same paper |
| `portrait`* | Courthouse: the last portrait (state `b`) | Search, Occult | The frame is new; the face is hers |
| `calllog`* | Dispatch: the call log binder | Search; free with a People `saved` mark | The night's calls are logged before they happen; the times don't add up |
| `name`* | Dot herself (garble) | Empathy (Read) | She answers to "Dot" for one second before she answers to "Camilla" |
| `gym`* | The gym, day: the swept floor | Search, Forensics | Hundreds of footprints in a waltz pattern, swept clean except under the bleachers |
| `trunk`* | Dispatch: the steel door's conduit | Craft, Science, Computers | Every phone line in the county runs through one trunk behind the steel door, into a room the county's plans don't show |
| `photo` | Free (Big Hat's briefing) | — | Dot, last week, in a headset |
| `personnel` | Hidden in the county's files the reprints missed (Bureaucracy) | Bureaucracy | Her Black Lantern personnel photo, real name and all |

## The deduction (the café's pay phone, Big Hat, before night 2)

**"Who's been reprintin' this town?"**
1. "The clerk. She's covering for somebody." (wrong: Marla closes her office to the team; night 2 still comes)
2. "Nobody. The town's reading from a script, and Dot's in it." (right: needs `reprint` and one of `calllog` / `name`. Big Hat: "Then we give her her own lines back." +10 to free Dot; Identify free on the boss.)
3. "Whoever's on the other end of the phone." (half: needs `calllog`; no edge)

## Choices that matter

- **Weakening 1: cut the trunk line** (night 2, dispatch's conduit: Craft Fix it or Science Sample, needs `trunk`): −10 HP, and its "every phone in town" move is gone.
- **Weakening 2: Dot answers to her own name** (night 2, dispatch: Empathy Read or Persuade Talk at −10, +10 with `personnel`, +10 per hidden side, +10 from the right deduction). Freed, she leaves the console: −8 HP, and the **Duty** moment.
- **Find the truth moment:** Marla shows the team the stacks of yellowed originals in her basement (Persuade or Bureaucracy): the Find the truth holders regain SAN.
- **The cut (marks):** the `end` reads above. Whole cut never passes 40% of its HP.

## Overstepping (quiet case: Noticed first)

| Act | Public? | Mark |
| --- | --- | --- |
| Opening the steel door before night 2 | Seen (Ruthie) | 1 step |
| Taking the call log binder | Seen | 1 step |
| Going into the gym after the bars close | Unseen | Luck |
| Cutting the trunk line (the county's phones go dead) | Seen | 1 step |

## Fights (2 story fights, a danger zone, the boss)

| Fight | Kind | Skulls | Where / when |
| --- | --- | --- | --- |
| **The chorus** | Three townsfolk in pallid masks who won't let the team leave the dance floor | 2 | The gym, night 1 (human; Persuade talks them back to their places) |
| **The cords** | Phone cord off the poles, in a knot the size of a dog | 2 | The trailer court lane, night 2 |
| **Roamers** (danger zone: Main Street, night 2) | Masked townsfolk walking home from the gym, 2 | 1 | Guard the café's pay phone and the courthouse steps |
| **Boss: The Prompter** | In the switchboard room | 3 | Night 2 |

### The boss: The Prompter (case boss row, spec 014)

- **Base:** 56 HP, DEX 13, 55%, 1d4+1. Tags unnatural. Moves: **a cord** (Bleeding), **your line** (one agent: SAN roll; fail and they lose their next turn saying a line not theirs), **every phone in town** (all: 1d2; gone if the trunk is cut).
- **Identify:** it can't talk over a line it didn't write. An ad-lib (Persuade or Empathy, once per fight) stuns it a round; a hidden side read aloud is one free ad-lib.
- **Weakenings:** trunk cut (−10), Dot freed (−8), the marks' cut (−8 to +4). 8–12 rounds with none, 5–8 with all (tuning in part B with `tools/boss-sim.js`).

## Horrors (inside 6–10 net SAN)

| Horror | Tier | Kind |
| --- | --- | --- |
| Dot doesn't know you (first meeting) | Unsettling | helplessness |
| The portraits changed (`b`, first time) | Disturbing | unnatural |
| A call's real moment | Unsettling | unnatural |
| The masquerade on sight | Disturbing | unnatural, all |
| The switchboard room | Disturbing | unnatural, all |
| The call sheet (the reveal) | Disturbing (Severe for an account) | unnatural |
| The Prompter on sight | Boss | unnatural |

## Motivation moments

1. **Duty:** she's one of ours; bring her home (freeing Dot).
2. **Find the truth:** who's been reprinting the town's records (Marla's basement).

## Items

- **Lantern Box** (1): the trunk of the county car Dot drives, parked behind the courthouse (First-aid kit, Road flare, Bandage).
- **Loot table** (5): Coffee, Energy drink, Bandage, Painkillers, Road flare.
- **Case-only items:** **Dot's headset** (ordinary, Tool: in battle, worn, it lets the team hear the Prompter's next line: +10 to dodge "your line"); **the side**: Camilla's page from Dot's trailer, under the scanner (unnatural, Evidence; bag or hide at the debrief, or burn it in the trailer's stove).

## Endings

| Label | What it means | Mark |
| --- | --- | --- |
| `clean` | Dot answers to Dot and comes home. | `s2-lantern-04.dot-home` |
| `costly` | The Prompter is beaten but Dot wasn't reached first: freed, she remembers nothing of the last year and goes to her sister's in Delaware. | `s2-lantern-04.dot-forgot` |
| `worst` | She hangs up on the team and drives west in the county car, into the scenery. She'll be on stage in the finale. | `s2-lantern-04.dot-cast` |

**Reveal (every ending):** taped inside the switchboard, a call sheet headed CALLBACKS: roles down one side, names down the other: the cast people from every closed regular case (the `worst` ones circled), and under AUDIENCE, the team's own field names. Any account agent's name is under CAST, with a role in yellow pencil (Disturbing, unnatural, for that agent). Big Hat at the debrief: "They wrote us in."

## Marks (spec 025, step 7; ids follow `s2-<case id>.<what>`, the arc file's `lantern-04.dot`)

- **Sets:** `s2-lantern-04.dot-home` (ending `clean`), `s2-lantern-04.dot-forgot` (`costly`), `s2-lantern-04.dot-cast` (`worst`). Part B adds them to `seasons/season-2.js`'s marks list. Later regular cases may read them for one line only.
- **Reads:** every regular case's `end-*` and `side-hidden`, and `s2-still-life.saved` / `lost`, `s2-high-water.saved` / `lost`. Part B lists them in `registerCase`.
- Part A registers `marks:{sets:[],reads:[],partB:true}`.

## Big Hat's briefing (and the debrief)

- **Place:** a Wyoming rest area at dawn: the picnic shelter, wind shoving the vending machines, a snow fence, the interstate going by beyond, the photo in a sandwich bag on the table in front of him (`L04A.restarea`).
- **The four topics** (two get asked):
  - **The photo** — "Last week. That's a dispatcher's headset." Edge: the `photo` clue's note names the county.
  - **Dot** — "Records. Twelve years. Never late. Brought lemon bars." Edge: +10 to freeing her.
  - **The town** — "Nineteen hundred people and a grain elevator." Edge: Ruthie talks to you with no roll.
  - **The phones** — "County runs its phones through the courthouse. Old way." Edge: +10 on cutting the trunk.
- **Opening line naming an earlier closed case** (spec 025, step 5): one line by the first closed regular case's title.
- **Creep:** one step past the most-crept regular case closed before it, never below middle; the switchboard room is always late.

## Keepsake (spec 024)

A small felt pennant from the gym's wall: green and gold, a pronghorn's head in felt. Drawn in Season 2's look (the gold gone a little sallow). Never named in public text.

## Part A build notes (Developer, Dec 3, 2026)

- Part A built the card, the eight maps, the townsfolk with sprites and portraits, Big Hat's rest area, the keepsake, and stand-in turns at the rental car.
- **Shift stand-ins:** the courthouse flips between `a` and `b` each time you leave it (off screen); Camilla's first line types garbled and settles; on night 1 at the dispatch desk the lake call plays early (Log `??:??`) and settles at the reservoir on day 2. Part B ties these to the real scenes above.
- **The switchboard door:** part A opens it on night 2 with a stand-in Go on / Not yet; part B gates it on 3 of the six * clues.
- **The creep:** `creepLevel()` reads the season's closed regular cases and the table in the case's code.

## Part B build notes (Developer, Dec 3, 2026)

- **Shifts, real triggers:** the courthouse portraits are state `a` on day 1 and night 1 and `b` from day 2 on, set at the turn of the day while the team sleeps at the motel (never on screen); first sight in `b` is a Disturbing shift horror. Camilla's name types garbled in her first line, the night-1 call and night 2's greeting; the lead's card garbles at low SAN (`garble:true`). Out of order: the three 911 calls (lake, masked guest, second sun) play as early scenes at the dispatch desk on night 1. Each settles at its real moment: the masked guest in the gym after the bars close on night 1 (Sheriff Brodie's "You, sir, should unmask."), the lake at the reservoir road on day 2, the second sun with Brynn at the café on day 2. Settling a call that came in first gives `calllog` if missing and an Unsettling unnatural horror once.
- **Clue gate:** `reprint`, `portrait`, `calllog`, `name`, `gym`, `trunk`; three open the last night. `photo` (briefing) and `personnel` (the February bulletin in the clerk's fax tray on day 2, +10 to reaching Dot) count on the card but not the gate. A People mark saved (still-life or high-water) starts `calllog` found with its red thread; a lost one adds a line in the log; Season 1's finale worst adds the tall man's last call; costly puts the photo in a Records evidence sleeve.
- **Deduction:** Big Hat on the café's pay phone on day 2, once three gate clues are found (the car's "Wait for the last night" asks for it first). Right ("the town's reading from a script") needs `reprint` and `calllog` or `name`: +10 to reaching Dot and Identify free in the boss fight. Half ("whoever's on the other end of the phone") needs `calllog`. Wrong ("the clerk") shuts Marla's window: no more clues from her counter, never progress.
- **Dot on night 2:** read "Call her Dot" (Empathy), talk −10 (Persuade), or with `personnel` show the bulletin (calm, Empathy 75). Mods: +10 Dot intel, +10 `personnel`, +10 per hidden side up to +20, +10 right deduction. Success = home (clean), the Duty moment, and she hands over the headset if nobody has it. First failure warns; the second try asks Go on / Not yet (cursor on Not yet); a second failure = she takes the callback (worst; Severe helplessness for all).
- **The trunk:** the conduit by the steel door: find it any time (Craft fix, Science sample or Computers crack), cut it on night 2 (Craft or Science; +10 with the phones intel). Cutting rolls overstep `seen`.
- **Fights:** night 1 the chorus in the gym (three masked dancers, 27 HP, human, 2 skulls; Persuade or Empathy talks them back first); night 2 the cords on the trailer court lane (the knot 18 + loose cord 8, unnatural, burns). Night 2 Main Street is a danger zone with two masked walkers (12 HP, 1 skull) on the pay phone and the courthouse steps; the county car's Lantern Box (first aid kit, road flare, bandage) is on the steps walker's guard.
- **Dot's headset:** a Tool (ordinary) from the dispatch console's hook, or given by Dot. Battle: an ad-lib, Persuade or Empathy, once a fight, stuns anything scripted a round; with a hidden side from an earlier case the first one in the boss fight needs no roll (once a case). Holding it gives +10 on "your line".
- **The Prompter:** 60 HP base; −8 trunk cut, −8 Dot home; season endings −4 per clean, +4 per worst (−8 to +4); cut capped at 40% (24). 55% to hit, 1d4+2, all-hit 1d2. Moves: bleed 3, lash 2, your line 2 (one agent, account agents first at −20: fail = lose next turn), every phone 1 (all; a single lash once the trunk is cut). Phase 2 at half: +5 to hit, +2 bleed, heals 8 unless the trunk is cut. From round 8, Dot still at the console and the trunk live: she takes the callback (worst). Boss-sim (300 fights, FIELD TEAM, careful): none 85% win in 9.3 rounds; all 93% in 6.5; two worst endings 81% in 10.3.
- **Endings:** clean = Dot home before the fight; worst = she took the callback; costly = the Prompter beaten with Dot never reached (freed, forgets, sister in Delaware). The call sheet plays at every ending: each closed regular case's cast line (still-life, sunrise-service, golden-years by name; unbuilt cases a generic line), worst ones circled, Dot circled on worst, the team under AUDIENCE (Disturbing), account agents up with the cast (Severe).
- **Marks:** sets `s2-lantern-04.dot-home` / `.dot-forgot` / `.dot-cast` by ending; reads every Season 2 regular case's `end-*` and `side-hidden`, plus still-life and high-water `saved`/`lost`. Facts carry `arc:{dot:'home'|'forgot'|'cast'}`.
- **Side:** Camilla's page under the trailer's scanner (Search). Burnable in the trailer stove; otherwise sorted at the debrief.
