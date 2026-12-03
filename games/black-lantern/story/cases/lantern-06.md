# SECRET CASE FILE: Strike (LANTERN 06, Season 2's finale)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 027 (Season 2's additions), spec 015's finale table (unchanged), spec 014's frame, spec 026 (shift tools), spec 034 (kits 25 and 26), the bible, and the Season 2 arc file's "LANTERN 06: Strike" section, its marks plan, its shift plan and its season-end lines. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind; public text calls it `LANTERN 06` or "the finale" only.

Public frame it fills in: `games/black-lantern/specs/027-season-2-agency-cases.md` over `specs/015-later-agency-cases-and-finale.md` (the finale table) and `specs/014-first-agency-case.md`. Where this file and a spec disagree, the spec wins on structure (counts, budgets, card style, the finale row); this file wins on what things are. The arc file (`story/SPOILERS-agency-arc-season-2.md`) wins on arc secrets.

Sources: Chambers (1895) and Bierce only: the King in Yellow, the Pallid Mask, the Stranger, Camilla, Cassilda, the masquerade and its unmasking ("You, sir, should unmask." / "I wear no mask."), Carcosa, Lake Hali, the twin suns, the black stars, the stones with names. Every other line of the play here is ours. Nothing from *Impossible Landscapes* beyond its tone, nothing from Delta Green or Chaosium. Every sign is drawn fresh. No real brands: the shop is our own.

## The card (spec 014's right-hand cells; spec 015's finale card)

| Field | Value |
| --- | --- |
| Number | `LANTERN 06`, the finale card (spec 009, step 4): the black folder with the gold edge and `FINALE` under its number, pinned on Season 2's board. |
| Title | `STRIKE` |
| Town (data only; the finale card shows `FINALE` in its place) | `COLE CREEK` |
| Place line (after `SEASON FINALE · `) | `EXIT 52 DONUTS · COLE CREEK, WA` |
| Hook, line 1 | `Opening night. The address is ours.` |
| Hook, line 2 | `Somebody's been building a set all season.` |
| Unlock count | In `seasons/season-2.js` only (from the arc file). |
| Big Hat's unlock lines | Already in `seasons/season-2.js` `text.unlock['lantern-06']`. |
| Heaviest themes | Losing who you are; being asked to take someone else's place; home turned into a stage. Nobody dies on screen; a lost agent is lost by choice (the Understudy ending), off screen. |

## The truth

- **Exit 52 Donuts**, off I-5 at the Cole Creek exit in southwest Washington, under the overpass: the 24-hour shop where Big Hat has always briefed, in its back room. **Lupe Arriaga** has owned it thirty-one years and has never asked him a single question. Tonight is the night before Thanksgiving, and for the first time in thirty-one years she's closing: a sign on the door, CLOSED FOR THANKSGIVING · GO HOME, and Big Hat has the keys to lock up.
- **The envelope** came in on its own: no folder, no stamp, no postmark, the shop's address in yellow pencil, OPENING NIGHT across the flap. Inside, a playbill: THE KING IN YELLOW · A PLAY IN TWO ACTS · ACT II: AT HOME. Under CAST, nothing. Under AUDIENCE, the team's field names.
- **"At home" means the audience's home.** Act II happens to the audience, and the team lives in this back room. Every Season 2 case has been a scene of Act I. Big Hat's corkboard (the board's season pieces: the ticket stub, the playbill pages, the tatter, the thread) has been the set all season. The pages nobody pinned were pinned by the play.
- **At midnight** the walk-in freezer's door opens on Carcosa: the grey shore of Lake Hali; the road of stones with names; the towers' gate; the stage on the water, where the street lamp from the shop's lot stands half-sunk beside it, still lit; and the King's hall, where the masquerade is under way.
- **The King in Yellow** (the Creditor the Almoner served) comes on stage at the last line of his play, and only where the whole play has been performed. Every regular case closed this season was a scene: broken (`clean`, cut), played (`worst`, its cast person dancing in the hall), or played and undone (`costly`, an empty role offered to the team).
- **Big Hat** is offered the Stranger, whose mask is his face. He turns it down off screen: "Told him I already got a hat." Nothing about his face, backstory or look changes or shows.

### Big Hat by Season 1's ending (`past[0].finale`; missing reads `clean`, neutral)

| Season 1 | Big Hat tonight |
| --- | --- |
| `clean` | It's his shop and he's angry about it. "Thirty-one years. Lupe never once asked me what I do back here. And now this." |
| `costly` | He's come straight from the Tuesday meeting with the sealed box under his arm. "Upstairs said bring it. Upstairs don't say why." The box goes on his desk. |
| `worst` | He hasn't slept since spring. Three cups on the desk, all full. |
| the box hidden (`boxed` in an agent's kit) | The box is in that agent's kit and it's warm. |

## Arc reads (spec 027: every closed regular case; the finale reads the most; anything missing is neutral)

| Read | Mark ids | What it does here | With none |
| --- | --- | --- | --- |
| Each regular case's ending | `s2-<case>.end-clean` / `end-costly` / `end-worst` for Still Life, Sunrise Service, Golden Years, High Water, Phase Four, Ghost Light | **The season's cut:** each `clean` −4 HP to the King (a scene cut); each `worst` +4 (his cast is stronger), and that case's cast person dances in the hall (a line each). Each `costly` leaves an empty role: one casting moment as the team crosses the hall (one agent each, accounts first; Disturbing, unnatural; fail: Shaken and a garbled name for the scene). | Tuned HP; no extra dancers; no empty roles |
| Each side | `s2-<case>.side-burned` / `side-bagged` / `side-hidden` | Burned −2 each (paper that can't be pinned); bagged +2 each (the side is pinned to the corkboard, part of the set: the struck set takes it down again and cancels its +2); hidden: one ad-lib that needs no roll in the boss fight (read aloud), at most two | No ad-libs beyond the playbill's |
| R1 and R4 People marks | `s2-still-life.saved`, `s2-high-water.saved` | That person is in the audience in the hall and calls one agent's real name once: sheds one casting for free | — |
| R2/R5 Place marks, R3/R6 Evidence marks | `door-*`, `kept` | One line each (a door from that case stands among the stones; a kept item in the lost-and-found box behind the counter). No mechanic. | — |
| LANTERN 04 | `s2-lantern-04.dot-home` | Dot phones the shop at midnight from Records: she prompts the team. Identify is free, and she knows his cue (−6 HP, a further weakening) | — |
| LANTERN 04 | `s2-lantern-04.dot-cast` | Dot plays Camilla in the hall: "You, sir, should unmask." | Camilla's line comes from a dancer in a mask |
| LANTERN 04 | `s2-lantern-04.dot-forgot` | One line: a Thanksgiving card from Delaware on Big Hat's desk, signed in a hand that's trying | — |
| LANTERN 05 | `s2-lantern-05.lake-walked` | The agent who walked knows the last line (−6 HP, a further weakening), and is the Stranger if no account agent is in the party | — |
| LANTERN 05 | `s2-lantern-05.lake-broken` | No understudies: the hall has no chorus, and the King's song lands on one agent, not all (a further weakening) | — |
| LANTERN 05 | `s2-lantern-05.lake-custom` | Kenzie dances in the hall | — |
| Season 1's finale | `past[0].finale`; the box `boxed` in a kit | Big Hat's state above. With the box here (`costly` either way), the lectern scene (below) | Neutral |

The whole cut (marks plus the case's own weakenings) never passes 40% of the King's HP (31 of 78). The `end` reads together move him at most one step either way (−8 to +8); sides stack on top, inside the cap. Board strings: it reads every closed regular case, so the `TIED TO` line lists up to three and `+ n MORE` (spec 027).

## The cast

| Who | Map id / tab | Role | Weird trait |
| --- | --- | --- | --- |
| **Lupe Arriaga** | `lupe` / `LUPE` | Owns Exit 52 Donuts. Sixties, flour to the elbows, closing for the first time in thirty-one years. Not in on anything. She's been finding the chairs set out in rows in the morning, facing the back room. | a yellow pencil behind her ear she doesn't remember buying (a creep sign) |
| **Mateo Arriaga** | `mateo` / `MATEO` | Her nephew, nineteen, the fry cook. Cleaning the fryer to go home. Says the shop hums at night now. | — |
| **Merv Tolan** | `merv` / `MERV` | A long-haul trucker who's eaten at the counter every Wednesday for twenty years. Every truck stop on I-5 has had a playbill in the window this month. | sunglasses indoors, at night, always |
| **Trooper Yoakum** | `yoakum` / `TROOPER YOAKUM` | State patrol, coffee to go, the holiday traffic shift. Not in on it. | — |
| **Townsfolk** | `f1`–`f3` | Holiday travellers in the afternoon: a family with a pie for somebody's mother, a man in a reindeer sweater, a woman in scrubs going off shift | — |
| **The masquerade** | `m1`–`m4` | Dancers in pallid masks and ordinary clothes from all over the country (a parka, a lineman's jacket, a church dress, a letterman's jacket). The King's chorus. | — |
| **The cast** | `s1`–`s3` | Strangers who were cast for good, holding their sides. Part B swaps in each `worst` case's cast person by mark, Dot (`dot-cast`) and Kenzie (`lake-custom`), using LANTERN 04's and LANTERN 05's own sprites and portraits. | faces gone smooth |
| **The King in Yellow** | `king` / `THE KING` | The host. Tatters the colour of old brass, the Pallid Mask, very polite. The finale boss. | — |
| **Big Hat** | (no map sprite: the briefing, the desk phone and the debrief) | | |

## The maps

| Map id | Name on screen | When | What's there |
| --- | --- | --- | --- |
| `lot` | EXIT 52 DONUTS | every phase | The hub. The I-5 overpass across the top on concrete pillars, trucks going over; the shop (a low brick-and-glass box, a pole sign with a donut on it) with its front door and an EMPLOYEES door; the lot with painted stalls; the team's car; **the payphone** on the shop's wall; **the street lamp** at the lot's edge (both from home: at midnight both are gone, four bolts in the concrete, a cut cord); the dumpster and the grease bin in the alley; a chain-link fence and blackberry bramble along the bottom. Rain by day and by night. West: the frontage road to the on-ramp (not yet). East: the frontage road on (not yet). |
| `shop` | EXIT 52 DONUTS | every phase | Front of house: the menu board, coffee urns, the donut case on the counter, five stools, booths along the window, the swing door to the kitchen. Afternoon: customers. Evening and midnight: shut, the chairs up, except they aren't: they've been set out in rows facing the kitchen door. |
| `kitchen` | THE KITCHEN | every phase | The fryer (where the pages burn), the proofing rack, the big mixer, the sinks, the dish rack, **the walk-in freezer** in the back wall (the wrong door), the door to the back room, the EMPLOYEES door out to the lot. |
| `backroom` | THE BACK ROOM | every phase | Big Hat's desk (the cruller box, the cups), his chair, the coat rack, a filing cabinet, the flickering tube, **the corkboard**. State `a`: the back room as ever. State `b` (from the evening): **a set**: footlights along the floor, a curtain swag over the back wall, the light gone yellow, playbill pages pinned between the season's cases. State `c`: **struck**: bare cork, the light white again. |
| `shore` | THE GREY SHORE | midnight only (through the walk-in) | **Carcosa.** Grey water, no sky in it; black stars; two low suns; dark towers with tatters on the far shore (backdrop). The walk-in's door standing on the shingle by itself: the way home. **The payphone from the lot** standing in the shallows. The shingle runs east and loops (below). NIGHT tag `???`. |
| `road` | THE ROAD OF STONES | midnight only | A road of flat grey stones east along the shore between old stones with names cut in them (Bierce). A pier out to **the stage on the water**: bare boards, with the lot's **street lamp** half-sunk beside it, still lit (the light from home). At the east end, **the towers' gate**: a dark arch with tatters. NIGHT tag `???`. |
| `hall` | THE KING'S HALL | midnight only | Black stone, pillars, yellow hangings in tatters, a long floor where **the masquerade** dances, **the lectern** with the prompt book and the Stranger's mask on it, a dais at the top where **the King** sits. NIGHT tag `???`. |

**Times:** the afternoon (Wednesday, 3:40 PM, rain) → the evening (9 PM: the shop shut, the back room a set) → **midnight** (the walk-in opens). Each turn is a Go on / Not yet that names what closes (Lupe, Mateo and the customers go home at the evening; nothing closes at midnight). Part A's stand-in turns are at the team's car in the lot.

## Shifts (spec 026; the arc's shift plan: all six)

| Tool | Where | What it does | Hides or reveals | SAN stake |
| --- | --- | --- | --- | --- |
| **Changed room** | `backroom`, states `a` → `b` at the turn into the evening (off screen); `b` → `c` when the set is struck (behind a fade, one line) | The back room becomes a set: footlights, a curtain, yellow light, playbill pages between the cases. Struck, it's bare cork. | Reveals the `board` clue's second half (the pages pinned in the play's order); struck, it reveals the corkboard's backing: the shop's address, written on the wood under the cork in yellow pencil, years old | First sight of the set: Disturbing, unnatural |
| **Wrong door** | `kitchen`'s walk-in, state `b` (midnight): onto the grey shore. Two-way: the walk-in's door stands on the shingle and goes back to the kitchen | The way to Carcosa | Reveals Carcosa | First crossing: Disturbing, unnatural (they've seen the grey shore before, at LANTERN 05) |
| **Loop** | `shore`: walking east along the shingle past the payphone brings you back to the walk-in's door, again | Being trapped on the shore | Hides the road. Breaks on: the lead answering the payphone (weakening 2), or walking the waterline (Athletics or Survival: the cast's footprints go along the shallows, not the shingle), or on lap 3 | Second lap: Disturbing, unnatural |
| **Out of order** | The briefing: Big Hat's lines stop and the screen shows the last scene early: a hall, a mask, "You, sir, should unmask." / "I wear no mask." The Log stamps it `??:??`. It settles when the team first stands in the hall | A preview to dread | Reveals the cue the lead will need (the scene can be broken at that line) | Unsettling, unnatural |
| **Lost time** | The `worst` ending only: the curtain comes down and goes up again; the team wakes in the back room on Thanksgiving morning; the Log has `— — —` | Time slipping | — (it's an ending) | (inside the ending) |
| **Garble** | Every agent's name garbles, accounts first: crossing into the hall garbles the lead's card; a casting moment garbles that agent's name in dialog; low SAN garbles on area changes (`shifts.garble`) | Losing yourself | A garbled agent is one the casting has reached: a Bond call sheds it | (inside the casting moments) |

Never stranded: every home map links to the lot by an ordinary door; the walk-in always leads back to the kitchen from the shingle; the loop always lands at the walk-in's door; the road leads back west to the shore past the loop; the hall's door goes back to the road. Hub: `shop` (Big Hat's place is the back room; the shop is a known area in every state).

## Clues (threshold plus bonus: 3 of the six marked * open midnight)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `envelope`* | The back room: the envelope on Big Hat's desk | Bureaucracy (Paper trail), Search | No stamp, no postmark, the shop's address in yellow pencil. The playbill's paper is the same stock as every side the season turned up. The AUDIENCE list is the team. |
| `board`* | The back room: the corkboard (state `b` shows the second half) | Search, Occult | Every Season 2 case is pinned there, and the playbill pages sit between them in the order the play runs, not the order the team worked them. The board has been the set. |
| `lupe`* | Lupe, in the afternoon | Empathy (Read), Persuade (Talk) | For a month she's found the chairs set out in rows in the morning, facing the back room, like for an audience. The pencil behind her ear isn't hers. |
| `lamp`* | The lot: the street lamp | Science (Analyze), Bureaucracy | It's been lit all day. The county has it on file as taken out in 1998. It's been waiting to go somewhere. |
| `freezer`* | The kitchen: the walk-in | Search, Science (Sample) | The frost on the inside of the door lies in long waves like a shoreline. Grey shingle in the floor drain. The thermometer reads cold, but nothing in there is frozen. |
| `merv`* | Merv, at the counter in the afternoon | Persuade (Talk), Empathy | Every truck stop from Redding to Bellingham has had a playbill in the window this month. Tonight the exit sign for Cole Creek read a word he won't say. |
| `cue` | The hall: the prompt book on the lectern | Occult, History (Records) | The King's last line, and where it's cued: the unmasking. The scene breaks if someone answers it with anything the script can't hold. |
| `pencil` | Free with `lupe` | — | A yellow pencil, sharpened at both ends. The season's small sign, in their own shop. |

## The deduction (Big Hat, in the back room, the evening)

**"What's opening night?"**
1. "The end of the world. They're bringing it here." (wrong: Big Hat: "World's been endin' since I was born. It's slow." No edge; the stagehands come early and the shop's chairs fall in on themselves, never progress lost)
2. "Act II. It happens to the audience, and the audience lives here. This room's the stage." (right: needs `envelope` and `board`. Big Hat: "Then we tear down the set." +10 to striking it; Identify free on the King.)
3. "The light. Whatever's coming needs a light from here." (half: needs `lamp`; no edge on the King, but +10 to lighting the lantern)

## The choices that matter

- **Weakening 1: strike the set.** Before midnight, tear the season's pages off Big Hat's corkboard and burn them in the fryer (Craft to light the old fryer without the pilot, or Science to get the oil hot enough; +10 the right deduction, +10 the shop topic). The back room changes to `c`. −12 HP; the King's phase 2 loses its second reach. Needed for `clean`. Bagged sides pinned there come down too (their +2 is cancelled).
- **Weakening 2: the phone on the shore.** The payphone rings once for each agent: their Bond, calling them by their real name. Answering sheds that agent's role and clears Shaken (the Bond loses 1, never below 1, like Leaning). The lead answering is the weakening: −8 HP and the King's casting has no hold on the lead. It also breaks the loop.
- **Weakening 3: the light from home.** Light the lead's lantern at the half-sunk street lamp on the stage (Craft; +10 the half deduction, +10 the lamp topic). Needed for `clean`. In the fight the lantern burns him (his weakness, below) and −10 HP.
- **Protect the innocent** (motivation moment): go back across the hall for a cast stranger (`s1`) before the King's dais. Empathy or Persuade; it costs the casting roll for whoever goes (Disturbing). The stranger walks out the gate with the team.
- **Redemption** (motivation moment): when an empty role is offered, an agent may take it instead of the one it was offered to (a Redemption holder gains WP and SAN back after; the casting roll is still theirs).
- **Season 1's box** (only if the box is here, `costly` either way): at the lectern the King asks for his collector back. Open the box and hand him over: the Almoner takes the last empty role (the Stranger) and his half Ledger's accounts with him. The team is spared one casting, every agent's `account` clears. Keep it shut: nothing changes.
- **The unmasking.** In the hall, the scene plays: Camilla (Dot if cast, else a dancer) to the Stranger: "You, sir, should unmask." The Stranger is whoever the King cast hardest: an account agent if there is one, else the agent who walked at LANTERN 05, else nobody, and the King offers the mask to the lead. "I wear no mask." The lead breaks the scene with anything the script can't hold (the truth, a kindness, a joke, a refusal): a choice of four lines, any of which breaks it, plus "say the line" (plays it: the King +6 HP, no other cost). Breaking it starts the fight.

## Overstepping (quiet case: Noticed first)

| Act | Public? | Mark |
| --- | --- | --- |
| Going into the shop's kitchen after Lupe locks up | Unseen | Luck |
| A grease fire in a closed shop on a holiday | Seen (Trooper Yoakum on the frontage road) | 1 step |
| Breaking the freezer's lock | Unseen | Luck |

## Fights (3 story fights, 1 danger zone, the finale boss; +2 on every injury roll in every fight; no random encounters)

| Fight | Kind | Skulls | Where / when |
| --- | --- | --- | --- |
| **The stagehands** | Three figures in black work clothes with yellow rags where their faces should be, setting the shop's chairs in rows for an audience | 2 | The shop, the evening (unnatural; burn). Before midnight. |
| **The ushers** | Two tall ushers in tattered livery with lanterns that give no light, who want to see your tickets | 2 | The road of stones, by the pier (unnatural; burn; Persuade "we're the audience" makes one bow out once) |
| **Roamers** (danger zone: the road by the pier) | Two pallid dancers who've left the masquerade, drifting on the stones | 1 | Guard the pier to the stage and the lamp |
| **The King in Yellow** | The finale boss, in the hall | 3 | Midnight |

### The boss: the King in Yellow (Season finale boss row)

- **Base:** 78 HP, DEX 13, 60% (phase 2 65%), 1d4+2; area 1d3. Tags unnatural, burns.
- **Phase 1** (a polite host, tattered, masked): **the reach** (one agent, 1d4+2), **the casting** (one agent, accounts first: SAN roll; fail and they lose their next turn to his script and are Shaken; their name garbles), **the song** (all: SAN 0/1; with `lake-broken` one agent only).
- **Phase 2** (at half): the tatters rise, the black stars come out, and the Pallid Mask turns out to be no mask (Severe, unnatural, once). One more reach (dropped if the set was struck), and **the tatters lash** (all: 1d3, Bleeding on a hit).
- **Weakness (Identify): fire on the tatters, and a light from home.** Fire (a road flare, a Molotov, the lit lantern) does double to him. The lit lantern burns him on every hit while held by the lead. An ad-lib (a hidden side read aloud, or the playbill: Persuade or Empathy, once per fight) stuns him a round.
- **Weakenings:** strike the set −12 (and no second reach), the lead answers the phone −8 (no casting on the lead), the lantern lit −10 (and the burn), Dot's cue −6, the walker's last line −6, the season's cut (−8 to +8, sides ±2 each). All of it capped at 31 (40%).
- **Rounds:** 8–12 with no choices, 5–8 with all (tuning in part B with `tools/boss-sim.js`, careful party, mid-level template: wins with at most one Downed; a party that skipped the choices can lose).
- **Names in code (clash check, Dec 3, 2026):** part B must not reuse an existing enemy id or boss-sim key. Use the enemy id `kingyellow` and the boss-sim key `kingyellow` (both free). Speaker tab `THE KING` (free as a speaker; `strings.js` uses it only as playbill words).

## Horrors (inside 6–10 net SAN, the finale's heavier end)

| Horror | Tier | Kind |
| --- | --- | --- |
| The early scene in the briefing | Unsettling | unnatural |
| The chairs in rows, facing the back room | Unsettling | helplessness |
| The back room as a set (first sight) | Disturbing | unnatural |
| The grey shore through the walk-in | Disturbing | unnatural |
| The shore loop, second lap | Disturbing | unnatural |
| The masquerade (a face you know under a mask, if any `worst`) | Disturbing | violence of the self (unnatural) |
| Each casting moment | Disturbing (Severe for an account) | unnatural |
| The King on sight | Boss | unnatural |
| The mask that is no mask (phase 2) | Severe | unnatural |

## Motivation moments

1. **Protect the innocent:** go back across the hall for a cast stranger.
2. **Redemption:** take a role so someone else doesn't have to.

## Items

- **Lantern Box** (1): under Big Hat's desk, his own, the lantern stencilled on a fishing tackle box (First-aid kit, Road flare, Painkillers).
- **Loot table** (5): Coffee, Painkillers, Bandage, Road flare, First-aid kit.
- **Case-only items (3):** **the playbill** (unnatural, Evidence: from the envelope; read aloud in battle it's an ad-lib, Persuade or Empathy, once a fight; bag or hide at the debrief), **Lupe's keys** (ordinary, Tool: the walk-in, the fryer's gas cock, the alley; Lupe hands them over in the afternoon, or they're on the hook by the back door), **the prompt book** (unnatural, Evidence: from the lectern; the `cue` clue; bag or hide).

## Endings

| Label | What it means | Mark |
| --- | --- | --- |
| `clean` | **Strike.** The King is beaten with the lantern lit and the set struck. The play stops one line short of its end. Carcosa folds like scenery. The cast wake up in their own beds with their own names, mostly. The back room is a back room, and the corkboard is bare cork. Every `account` clears. | — |
| `costly` | **Understudy.** The King is beaten, but the set wasn't struck or the lantern wasn't lit, so the play still needs its roles filled to stay shut. Someone stays on the shore to hold his last line unsaid. The player picks from whoever is there: Dot (`dot-home`, she offers by phone, and comes), the Almoner (if the box was opened), a cast stranger (always there: the play keeps its own), or an agent who volunteers (lost for good by Losing an agent; the memorial line reads "Stayed for the second act."). Nobody is forced: there is always a stranger. `account` clears only if the Almoner was handed back. | — |
| `worst` | **Encore.** The King gets his last line (the team lost, or said the line and let it play). The curtain comes down and goes up again: lost time, `— — —`; the team wakes in the back room on Thanksgiving morning with no memory of the night, and the corkboard is full of cases nobody pinned. A game over in the boss fight is still a game over (it reopens the finale); `worst` comes from saying the line and losing the scene, or the fight's surrender option in part B. | — |

The ending label goes to the season's `past` line as `finale` (spec 009, studio PR #333). Then the debrief, the home phase, and the season end screen with Big Hat's lines from `seasons/season-2.js` `text.end`.

## Marks (spec 025, step 7)

- **Sets:** none. Marks clear at the season end; none carries (the arc file names none).
- **Reads:** every Season 2 regular case's `end-*` and `side-*`, `s2-still-life.saved`, `s2-high-water.saved`, the four Place/Evidence slot marks for one line each, `s2-lantern-04.dot-*`, `s2-lantern-05.lake-*`. Part B lists them in `registerCase`.
- Part A registers `marks:{sets:[],reads:[],partB:true}`.

## Big Hat's briefing (and the debrief)

- **Place:** the back room itself, the corkboard behind him (`L06A.stage`). Spec 014 asks for a new place each case; this one is new because it's a stage now: the tube light gone, a yellow stage light from above, a curtain swag over the back wall, footlights along the front of the desk, playbill pages between the cases on the cork.
- **The four topics** (two get asked):
  - **The envelope** — "Came in on its own. No stamp. Our address. In pencil." Edge: `envelope` needs no roll.
  - **The shop** — "Lupe's closin' for the holiday. First time in thirty-one years. She give me the keys." Edge: Lupe's keys from the start; +10 to strike the set.
  - **The board** — "Somebody's been pinnin' things on my cork all year. I quit takin' 'em down in August." Edge: `board` needs no roll.
  - **The light** — "Street light out front's been on all day. County says it ain't there." Edge: +10 to lighting the lantern.
- **Opening line naming an earlier closed case** (spec 025, step 5): one line by the first closed regular case's title.
- **The early scene** (out of order) plays inside the briefing, after the topics.
- **Creep:** `late` everywhere (the finale is the most-crept case of the season); the back room's set state is the strongest film of the season.

## Keepsake (spec 024)

A payphone receiver on its coiled steel cord, black, frosted pale at the ear. Drawn in Season 2's look. Never named in public text.

## Part A build notes (Developer, Dec 3, 2026)

- Part A builds the card, the seven maps, the townsfolk with sprites and portraits (the King included), Big Hat's back room as a stage, the keepsake, and stand-in turns at the team's car in the lot.
- **Shift stand-ins:** the turn into the evening sets the back room to `b` (off screen, at the car); a stand-in "strike the set" at the corkboard sets `c` behind a fade. The turn into midnight sets the kitchen to `b` (the walk-in opens on the grey shore, two-way). The loop on the shore: east past x 31 lands back by the walk-in's door; a stand-in "answer" at the payphone breaks it, and lap 3 breaks it on its own. Out of order: the briefing plays a stand-in early scene (`??:??`); it settles on first entering the hall. Garble: `shifts.garble`, and the road's gate into the hall garbles the lead's card. Lost time is the `worst` ending's (part B).
- **Carcosa's NIGHT tag:** `M.nightTag = BLS.MAPHUD.unknown` on the shore, the road and the hall.
- **From home:** at midnight the lot's payphone and street lamp are gone (bolts, a cut cord); the payphone stands in the grey shallows and the lamp half-sunk by the stage.
- **The creep:** always `late`.
- **Not in part A:** the real lines, clues, deduction, fights, boss, battle art, marks, endings and the shifts' real triggers; Dot and Kenzie in the hall by mark (part B reuses LANTERN 04's and LANTERN 05's sprites and portraits).

## Part B build notes (Developer, Dec 3, 2026)

- **Times:** `ph` 0 the afternoon (3:40 PM), 1 the evening (9 PM), 2 midnight. Both turns are at the team's car in the lot, with Go on / Not yet (cursor on Not yet) naming what closes: Lupe, Mateo and the customers at the evening; at midnight, whatever's still pinned on the corkboard stays pinned (the pages can't be torn down after midnight). Midnight needs three of the six gate clues (`envelope`, `board`, `lupe`, `lamp`, `freezer`, `merv`); if the deduction isn't done, Big Hat knocks on the car window and calls it then. Lupe and the customers are only there in the afternoon; the shop's chairs are in rows from the evening.
- **Shifts, real triggers:** the back room goes to `b` (the set) at the turn into the evening, while the team waits at the car (never on screen), and its first sight is a Disturbing unnatural horror; striking the set changes it to `c` with the team in the kitchen (off screen) and one line ("pins hit the floor"). The walk-in goes to `b` at the turn into midnight (off screen): two-way onto the grey shore, Disturbing on the first crossing. The shore loop (east end, x 33) lands back at the walk-in's door; it breaks when the lead answers the payphone, by the waterline (Survival or Athletics), or on lap 3. The early scene plays inside the briefing (`??:??`) and settles the first time the team enters the hall. Lost time is the `worst` ending's cut to Thanksgiving morning. Garble: the road's gate into the hall, casting moments that fail, and `shifts.garble` at low SAN. `shiftProblems()` is clean.
- **Clues:** as the table, with these skills on the map: `lamp` Science or Bureaucracy; `lupe` (and `pencil` free) Empathy or Persuade, then Lupe hands over her keys; `merv` Persuade or Empathy; `freezer` Search or Science; `envelope` Bureaucracy or Search (no roll with the envelope topic) and it gives the playbill; `board` only in the set (Search or Occult; no roll with the board topic), or from the bare backing once struck; `cue` at the lectern (Occult or History) gives the prompt book.
- **Deduction:** Big Hat on the back room's desk phone in the evening, once three gate clues are found. Right needs `envelope` and `board` (+10 to burning the pages, Identify free). Half needs `lamp` (+10 to lighting the lantern). Wrong: the chairs fall in, and the stagehands come into the back room early if not yet fought (never progress lost). A right or half answer without its proof: no edge.
- **Fights (+2 on every injury roll, battle.js reads `isFinaleCase`):** the stagehands (three, 10 HP each, unnatural, burn, scripted, 2 skulls) in the shop on first entering it in the evening; the ticket takers (two, 14 HP each, 2 skulls) on the road at x 12–14: "We're the audience" (Persuade) sends one away and you fight one; the danger zone: two drifting dancers (12 HP, 1 skull) on the pier and the stage. The clean-up crew only if overstepping reaches Federal agents.
- **The weakenings:** strike the set (tear the pages down in the set, then the fryer: Craft or Science, needs Lupe's keys, +10 shop topic, +10 right deduction; a grease fire is `seen` overstepping); the lead answers the shore's payphone (the Bond calls; Big Hat if the agent has no Bond; −1 Bond, never below 1; clears Shaken; breaks the loop); light the lantern at the half-sunk street light (Craft, +10 light topic, +10 half deduction). **Deviation:** the lantern can also be lit with Athletics (climbing the pole), since Craft alone left the Field Team without a way to the `clean` ending (spec 014: every team template reaches the end). Ghosting past the pier's dancer still lights it with no roll.
- **The hall:** on first entry, the masquerade (each `worst` case's cast person by name, Kenzie with `lake-custom`, Dot with `dot-cast`; Disturbing if any face is known), the chorus line (none with `lake-broken`), then one empty role per `costly` regular case, offered to an agent (accounts first, then whoever hasn't had one), and anyone may take it instead (Redemption: WP back and the motivation). A saved person (`still-life.saved`, `high-water.saved`) calls the agent's name and the role goes to nobody, once each. The cast stranger at the back (Protect the innocent): Go on / Not yet, the casting roll for the lead, then Empathy or Persuade; he walks out with the team and the dawn scene and debrief mention him. The lectern: the prompt book, and Season 1's box if it's here (cursor on Keep it shut).
- **Season 1:** `past[0].finale` picks Big Hat's line; with `costly` and no box in a kit, Big Hat hands the sealed box over after the briefing (`boxed` in the backpack).
- **The unmasking and the boss:** stepping in front of the dais asks Go on / Not yet (cursor on Not yet; Not yet steps you back). Four lines break the scene and start the fight; "Say the line" plays it (+6 HP) and offers the four again plus "Let it play", which asks Go on / Not yet and is the `worst` ending. **The King in Yellow** (`kingyellow`, shown as KING IN YELLOW in battle): 78 HP, DEX 13, 60% (65% in phase 2), 1d4+2; phase 1 reach 3, casting 2 (accounts first; SAN roll at −20 for an account; a fail loses the next turn, Shaken, garbled card; spared once by the Almoner; no hold on whoever answered the phone first), song 1 (all, 0/1; one agent with `lake-broken`); phase 2 at half: the mask (Severe, once), +5%, one more reach unless the set was struck, the tatters lash 2 (all 1d3, Bleeding). Weakness: fire double; the lit lantern +2 on each hit by its carrier; ad-libs (the playbill, once a fight; each hidden side one free, at most two). Cut: struck −12, phone −8, lit −10, Dot home −6, the walker in the party −6, the season's endings −8 to +8, burned sides −2 each, bagged +2 each (cancelled when struck), said the line +6; the cut is capped at 31 (40%) and the strengthening at 14. Tuned with `tools/boss-sim.js --boss kingyellow` (careful, 120 fights each: no choices 97% in 10.8 rounds; every choice 99% in 5.6; at most 1 Downed in 100% of careful wins; plain AI with no choices 90% in 12.9).
- **Endings:** `clean` = beaten with the set struck and the lantern lit (every `account` clears); `costly` = beaten without both, then WHO STAYS? (cursor on one of the cast; Dot with `dot-home`; the Almoner if handed over; an agent who volunteers asks Go on / Not yet and is lost by Losing an agent); `account` clears with the Almoner. `worst` = the scene let play: lost time to Thanksgiving morning in the back room. Facts `arc:{finale, stays}`. A game over in any fight reopens the case at its checkpoint.
- **Marks:** sets none (`seasons/season-2.js` needs nothing new). Reads every Season 2 regular case's `end-*` and `side-*`, both `saved`, both `door-*`, both `kept`, and every `lantern-04.dot-*` and `lantern-05.lake-*`. `marks.partB` is gone and `seasonMarkProblems()` is clean. It plays start to finish with none.
- **Fixes in part B:** two TEXT keys were written twice (the box line and the phase line), so the desk's Lantern Box row and the evening and midnight banners were wrong; both renamed. The briefing's early scene saves mid-briefing, so the briefing now points the save at the lot first (a reload there would have failed). In the hall, the creep's film left the lantern's circle darker than the black floor around it; the art warms the lantern's circle there.
- **Test save:** `tools/capture-lantern06-save.js` → `tools/test-saves/2026-12-03-lantern06-mid-chapter.json` (midnight, on the road, every regular case and both agency cases closed).
