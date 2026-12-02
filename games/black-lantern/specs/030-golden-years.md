# Spec 030: Golden Years

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Golden Years part A and part B

## In plain words

Saguaro Wells is a desert retirement town in Arizona, all golf carts and stucco, in late May with the heat coming on. On its edge sits Desert Rose Care Center, a one-story memory-care home built around a courtyard with a dry fountain. On its memory-care hall, the rooms won't stay put: staff open a door at night and find a room from a resident's past, a 1950s kitchen or a schoolroom or a bus station, and by morning it's back. Last week Edna Faye Collins, eighty-eight, went into her own room and didn't come out, and her room is still a kitchen nobody's cooked in since Eisenhower. The owner is in trouble with the state over billing for residents who aren't there anymore. A night aide, Ruben Ochoa, has been quietly taking small things from the residents for two years. He's the one who called, because he wants to put it right. Big Hat wants Edna found, whatever is changing the rooms stopped, and the books looked at while they're there.

What it feels like to play: a tender, sad case with a ghost-house heart. By day it's a care home's routines (meal carts, bingo, visiting hours), residents who are funny and lost and proud, and an office where the paperwork doesn't add up. By night it's the long hall, one door after another with a different decade's light under it, and you have to go in. Medicine, Empathy and Search carry it, and the hardest choices are about what Ruben did and what the residents are owed.

Picked pitch: [`pitches/s2-round-03.md`](../pitches/s2-round-03.md), option A, picked Dec 2, 2026.

**Spoiler rule:** this spec gives only structure and mechanics. It never says what changes the rooms, where Edna is, what the owner hides, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 09` |
| Title | `GOLDEN YEARS` |
| Town (on the card) | `SAGUARO WELLS` |
| Place line | `CARE HOME · SAGUARO WELLS, AZ` |
| Hook, line 1 | `The rooms on the hall change at night.` |
| Hook, line 2 | `Edna went into hers and never came out.` |
| Pin color | desert rose `#e8a07a` |
| Heaviest themes | Dementia and old age, elder neglect and theft, a missing woman, guilt |
| Season slot | Regular case, Season 2, slot R3 |

The card's words live in `cases/golden-years.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources; one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
| `games/black-lantern/bible.md` | Story → Adding a new case | The pipeline; the case spec is public-safe; the secret case file is the Developer's, in `games/black-lantern/story/cases/` |
| `games/black-lantern/bible.md` | Overview → Mature content | Heaviest themes on the card; what's shown and what's off screen |
| `games/black-lantern/bible.md` | Voice | Lines, jokes and dread; residents with dementia are people, never the joke |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | 1–2 hours; 2–3 story fights plus the boss; 0–2 danger zones; roamers; clues; deduction never dead-ends; time; choices; game over |
| `games/black-lantern/bible.md` | Systems → Sanity; SAN loss table; Disorders | Horror tiers, the case budget, trigger tags |
| `games/black-lantern/bible.md` | Systems → Motivations | 1–2 moments per case; every motivation type gets one each season |
| `games/black-lantern/bible.md` | Skills and menus → Skill unlocks; Overstepping and cover stories | Hotspot options; quiet case, so the first step is Noticed; a quiet, clean case can offer an easy story |
| `games/black-lantern/bible.md` | Agents and items → Items; Where items come from | Case-only items, Lantern Boxes, loot table |
| `games/black-lantern/bible.md` | Combat → Enemies and difficulty; Bosses; Lasting injuries | Threat skulls, the boss's weakening choice and tuning check |
| `games/black-lantern/bible.md` | Art → all sections, Season 2 look | Style, palette, the yellow creep, Shared Shelf first |
| `studio-bible/studio.md` | No real brands | Look-alike names only |
| `games/black-lantern/specs/012-summer-art-kits.md` | Kits 1, 2, 4, 6 | Summer, night light, houses and cars, interiors |
| `games/black-lantern/specs/017-spring-art-kits.md` | Kit 11, Clinic | Clinic floors, beds and fittings for the care home |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | All | The changed room and every shift rule |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: a shut date-shake stand on a desert highway at dusk, a hand-painted sign, a cooler humming, the town's lights far off (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Quiet.** The agents pose as a family touring Desert Rose for a parent, so Overstepping's first step is **Noticed**, then Local chief. The front desk and the day staff watch visitors closely; Ruben can get them in at night. Flashing anything official, or being caught on the hall after hours, is what cracks it |
| Day and night | **Two days.** Day 1 (afternoon): the tour, the residents, the courtyard, the town. **Night 1** is Ruben's shift, when he lets the agents onto the hall and the first door shows them a different room. Day 2 is the paper trail and the families: the office's records, Edna's daughter, Ruben's apartment, the pharmacy. **Night 2** is the climax, where the case file sets it. **A soft clock:** the state's inspectors arrive Monday to shut Desert Rose and move its residents. Time spent (resting, a long records search, a wrong lead) costs a better ending, never progress |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the front office and the pharmacy, so its line names them. The boss waits for you. The case file lists anything else a turn closes |
| Maps | **Desert Rose, front** (the lobby, the front desk, the owner's office, the dining room): day and night. **The memory-care hall** (eight residents' rooms and the nurses' station): day and night. **The courtyard** with its fountain: day and night. **Saguaro Wells** (a strip with a pharmacy, a diner and a golf-cart dealer, and the motel where the agents stay): day and night. **Edna's daughter's house:** day only. **Ruben's apartment:** day only. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** the memory-care hall on night 2, with 2–3 roamers in plain sight, each guarding something (a clue, a shortcut, a person, a Lantern Box). No resident is ever a roamer or an enemy |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Medicine, Empathy, Search, Persuade, Bureaucracy, Computers, Forensics, History, Stealth, First Aid. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Money**, one for **Redemption** (season slot R3; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly unnatural and helplessness. The first changed room the party sees is the case's first shift horror (spec 026: SAN). The case file tags its trigger moments |
| Reality shifts | **Changed room** (spec 026, tool 1; season slot R3): the residents' rooms on the memory-care hall, from night 1. Each room's other state is a room from a resident's past, and a shifted room can hide or reveal a hotspot. The case file may add others the story wants, on Desert Rose's maps only, and lists them there |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them an **Evidence** mark (season slot R3). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Middle:** easy to see once you look. Lamp and window light run tarnished and pallid, a faint film at night, and small signs in the dressing (a yellow afghan, a jaundiced painting in the lobby, residents' drawings). The past rooms keep their own decade's light, with the creep at the edges |
| Keepsake (spec 024) | A handwritten recipe card from a 1950s kitchen, one corner scorched |
| Overstepping | The cover is easy with front-desk staff who want a sale, but the day nurse watches the hall. Inside the past rooms, choices are unseen. The **extreme case flag** for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and Bureaucracy) plus the weak Luck story. Since it's a quiet case, a clean run also offers the easy one (Overstepping and cover stories). Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a care home and a desert town. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Late spring in the desert: white-hot sky by day, stucco in sand and terracotta, gravel yards, saguaro and palo verde; at night, buzzing night lights, the courtyard dark, and the hall's doors each with a different light under them. Indoors is clean and tired: linoleum, handrails, a TV lounge. The past rooms are full, warm and wrong. The Season 2 yellow creep sits on top (middle). **No autumn or winter pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, street light, sidewalk, walls, windows, doors, roofs, dusk lighting.
- **From the summer art kits (spec 012), if they're on the Shelf first:** summer ground, night light, houses and cars, interiors.
- **From the spring art kits (spec 017), if they're on the Shelf first:** the clinic kit, for the hall, beds and nurses' station.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **Desert Rose:** the one-story front with its sign (look-alike name), the lobby, the front desk, the dining room, the owner's office, the hall with handrails and room-number placards, the TV lounge.
  - **The courtyard:** the dry fountain, benches, a shade sail, potted cactus.
  - **The past rooms:** four or five rooms from different decades (the 1950s kitchen among them, plus others the case file names), each drawn to fit a resident's room on the hall so the swap reads clearly. A player should know at a glance which state a room is in.
  - **Saguaro Wells:** a strip with a pharmacy, a diner and a golf-cart dealer (look-alike names only), a motel, desert landscaping, golf carts.
  - **Interiors:** Edna's daughter's living room, Ruben's small apartment.
  - **Townsfolk:** Ruben, the owner, the day nurse, the front-desk manager, Edna's daughter, four or five residents with their own looks and voices, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the recipe card (spec 024).
  - **Palette accents:** desert rose, terracotta, saguaro green, and night-light fluorescent green-white, with the Season 2 pallid on top.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): desert ground and plants (saguaro, palo verde, gravel), stucco walls, a golf cart, handrails and a care-home hall.

## What to build

### Part A: maps and art (To do: Golden Years part A)

- A new `cases/golden-years.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the yellow creep on top.
- Each room on the hall built with its everyday state and its past-room state, using the map states from the shift tools (spec 026), with stand-in triggers so both can be walked.
- Every townsperson and resident, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: Golden Years part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/golden-years.md`, following this spec and the season's marks plan: what changes the rooms and why, where Edna is, what the owner hides, what Ruben took and what making it right can mean, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the rooms' real triggers, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). The rooms' states use `bl.game.shift` (spec 026) and marks use `bl.season.marks` (spec 025). If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- A changed room never strands the party or loses a hotspot, clue or item (spec 026).
- Residents are treated with dignity: no resident is an enemy, a roamer or the butt of a joke.
- No real brand names or logos. Nothing from *Impossible Landscapes*, Delta Green, Chaosium or later works.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes, including spec 026's never-stranded check on every room state.
- After part A: every map walks, day and night, each room on the hall walks in both states, and every townsperson and resident shows their sprite and portrait.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, a reload inside a changed room, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
