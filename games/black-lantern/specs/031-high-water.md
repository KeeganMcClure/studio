# Spec 031: High Water

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: High Water part A and part B

## In plain words

Port Gideon is a river town of two thousand under a bluff on the Illinois River, in June, with the water running high. It has a grain terminal, a bait shop, a bar called the Lock Tender, and Lock and Dam 21, where the towboats wait their turn to go through. A year ago a deckhand named Danny Varga went into the lock chamber and drowned, and the towboat captain who was on watch kept his license. Now, at night when the lock drains, men in work clothes walk up out of the chamber and into town, dripping, and stand outside the houses of everyone who signed the accident report. Danny's older brother Joe has been waiting at the lock wall every night with a deer rifle. Lockmaster Pat Hennessey, thirty years on the river, won't close the lock, because the barges have to move. Big Hat wants to know what's coming up out of the water, and wants Joe stopped before he does something no one can take back.

What it feels like to play: a working river at full flood. By day it's the lock crew's routine, the bar, the grain terminal and a town that closed ranks after the accident, with badges opening doors and closing mouths. By night it's floodlights on the lock chamber, the dam's roar, wet footprints on the stairs, and a man with a rifle you have to reach before the river does. Persuade, Alertness and Athletics carry it, and the choices are about who is owed what for Danny.

Picked pitch: [`pitches/s2-round-04.md`](../pitches/s2-round-04.md), option A, picked Dec 2, 2026.

**Spoiler rule:** this spec gives only structure and mechanics. It never says what walks out of the lock, what really happened to Danny, who covered it up, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 10` |
| Title | `HIGH WATER` |
| Town (on the card) | `PORT GIDEON` |
| Place line | `LOCK AND DAM 21 · PORT GIDEON, IL` |
| Hook, line 1 | `Drowned men walk up out of the lock.` |
| Hook, line 2 | `A brother waits for them with a rifle.` |
| Pin color | river green `#4fbf9f` |
| Heaviest themes | A drowning, grief turned to revenge, a cover-up, a man with a gun waiting to use it |
| Season slot | Regular case, Season 2, slot R4 |

The card's words live in `cases/high-water.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources; one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
| `games/black-lantern/bible.md` | Story → Adding a new case | The pipeline; the case spec is public-safe; the secret case file is the Developer's, in `games/black-lantern/story/cases/` |
| `games/black-lantern/bible.md` | Overview → Mature content | Heaviest themes on the card; what's shown and what's off screen |
| `games/black-lantern/bible.md` | Voice | Lines, jokes and dread |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | 1–2 hours; 2–3 story fights plus the boss; 0–2 danger zones; roamers; clues; deduction never dead-ends; time; choices; game over |
| `games/black-lantern/bible.md` | Systems → Sanity; SAN loss table; Disorders | Horror tiers, the case budget, trigger tags |
| `games/black-lantern/bible.md` | Systems → Motivations | 1–2 moments per case; every motivation type gets one each season |
| `games/black-lantern/bible.md` | Skills and menus → Skill unlocks; Overstepping and cover stories | Hotspot options; open case, so the first step is Local chief |
| `games/black-lantern/bible.md` | Agents and items → Items; Where items come from | Case-only items, Lantern Boxes, loot table |
| `games/black-lantern/bible.md` | Combat → Enemies and difficulty; Bosses; Lasting injuries | Threat skulls, the boss's weakening choice and tuning check |
| `games/black-lantern/bible.md` | Art → all sections, Season 2 look | Style, palette, the yellow creep, Shared Shelf first |
| `studio-bible/studio.md` | No real brands | Look-alike names only; no real towboat company or lock is named |
| `games/black-lantern/specs/012-summer-art-kits.md` | Kits 1–4, 6 | Summer, night light, main street, houses and cars, interiors |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | Only where the story calls for it | None in this case |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: the picnic shelter at an empty boat ramp at night, one sodium light, a bait vending machine humming, the river black beyond the ramp (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Open.** The agents arrive with badges as federal investigators reopening the accident, so Overstepping's first step is Local chief. The town and the lock crew know them from the first scene, and half the town would rather they left |
| Day and night | **Two days.** Day 1 (afternoon): the lock, the control house, Main Street and the Lock Tender. **Night 1** is the first drain the agents watch from the lock wall, short, with Joe there too. Day 2 is the old accident: the towboat company's office, the captain, the grain terminal, Danny's family, the report's signers. **Night 2** is the climax, where the case file sets it. **A soft clock:** Joe at the wall with his rifle, and the river still rising. Time spent (resting, a long records search, a wrong lead) costs a better ending, never progress |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the towboat company's office and the grain terminal, so its line names them. The boss waits for you. The case file lists anything else a turn closes |
| Maps | **Lock and Dam 21** (the lock wall, the chamber and its stairs, the control house, the dam's walkway): day and night. **Main Street** under the bluff (the Lock Tender, the bait shop, the post office, the river levee): day and night. **The grain terminal** and its dock: day only. **The Varga house:** day and night. **The towboat** tied up below the lock (its deck, pilothouse and galley): day and night. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** the lock wall and chamber stairs on night 2, with 2–3 roamers in plain sight, each guarding something (a clue, a shortcut, a person, a Lantern Box) |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Persuade, Alertness, Athletics, Empathy, Search, Bureaucracy, Forensics, Swim, Firearms, First Aid. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Revenge**, one for **Duty** (season slot R4; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly the dead and violence. The case file tags its trigger moments |
| Reality shifts | **None** (spec 026). The lock draining and filling is the case's own story and art, not a shift tool |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them a **People** mark (season slot R4). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Middle:** easy to see once you look. The floodlights and window light run tarnished and pallid, a faint film over the water at night, and small signs in the dressing (a yellow rag tied to a mooring cleat, a chalked mark on the lock wall, a faded playbill in the bar's window) |
| Keepsake (spec 024) | A cardboard coaster from the Lock Tender, warped from a wet glass |
| Overstepping | Many choices overstep, and most are seen (the lock crew talks, the bar talks). Each says how public it is. Drawing a gun on Joe in front of town is the loudest thing you can do. The **extreme case flag** for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and Bureaucracy) plus the weak Luck story. Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a river town. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Early summer on a flooded river: brown fast water, green bluffs, wet concrete and rust, the grain terminal's pale bins; at night, floodlights on the lock, towboat searchlights through fog, and the town's few lights under the bluff. The Season 2 yellow creep sits on top (middle). **No autumn or winter pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, street light, sidewalk, walls (brick and siding), windows, doors, awning, roofs, dusk lighting.
- **From the summer art kits (spec 012), if they're on the Shelf first:** summer ground, night light, main street, houses and cars, interiors.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **The lock and dam:** the lock wall and chamber (full and drained), the chamber stairs, the gates, the control house, the dam's walkway and spillway, floodlights. A player should be able to tell at a glance whether the chamber is full or empty.
  - **The river:** fast high water, a levee, fog on the water, a towboat pushing barges and one tied up, a searchlight beam.
  - **Main Street:** a brick river-town strip under a bluff, the Lock Tender's front and inside, a bait shop, a post office (look-alike names only).
  - **The grain terminal:** bins, a conveyor, a dock.
  - **Interiors:** the control house, the towboat's pilothouse and galley, the Varga kitchen.
  - **Townsfolk:** Joe Varga, Pat Hennessey, the towboat captain, a lock crewman, the bartender, Danny's mother, a grain terminal foreman, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the bar coaster (spec 024).
  - **Palette accents:** river brown, floodlight white, rust orange, bluff green, with the Season 2 tarnished and pallid on top.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): a lock and dam set, river water (calm and high), a levee, a towboat and barges, and fog on water. Any later river case could share them.

## What to build

### Part A: maps and art (To do: High Water part A)

- A new `cases/high-water.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the yellow creep on top. The lock chamber full and drained, as two versions of its map.
- Every townsperson, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: High Water part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/high-water.md`, following this spec and the season's marks plan: what walks out of the lock and why, what happened to Danny, who covered it up, what Joe will do and what can stop him, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). Marks use `bl.season.marks` from spec 025. If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- No real brand names, companies or locks. Nothing from *Impossible Landscapes*, Delta Green, Chaosium or later works.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes.
- After part A: every map walks, day and night, the lock walks full and drained, and every townsperson shows their sprite and portrait.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
