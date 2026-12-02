# Spec 028: Still Life

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Still Life part A and part B

## In plain words

Saint-Aurèle is a French-Canadian mill town of six hundred on the Maine border, snowed in for its Winter Carnival in February. Every year since 1950 the Thibodeau family has carved the ice palace on the town green. This year's is their best, and it's wrong: the figures on its steps are too lifelike, and one has a neighbor's face. A retriever turned up frozen clear through in the town fountain, and old Mr. Pelletier, who complained about the noise, hasn't answered his door in four days. Lucien Thibodeau won't stop carving. His daughter Mireille, nineteen and home from art school, called the state police herself because she's scared of what her father found in his grandfather's notebook. Big Hat wants Mr. Pelletier found, the notebook taken, and the Thibodeau family kept together if it can be.

What it feels like to play: a cold, quiet, beautiful case. Days are bright snow, carnival booths and a town that's proud of its palace; nights are the palace lit from inside and the figures on its steps, which you start counting. It turns on a family: a father you have to reach and a daughter who has to choose between him and the truth. Craft, Science and Empathy carry it, and the hardest choices are about people, not monsters.

Picked pitch: [`pitches/s2-round-01.md`](../pitches/s2-round-01.md), option B, picked Dec 2, 2026 (Keegan swapped in this B after the first B repeated Good Manners).

**Spoiler rule:** this spec gives only structure and mechanics. It never says what the notebook holds, what happened to Mr. Pelletier, what the figures are, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 07` (Season 2's regular cards carry on from Season 1's `FILE 06`, so no two cases share a number) |
| Title | `STILL LIFE` |
| Town (on the card) | `SAINT-AURELE` (no accent on the card, since the pixel font may not draw it; dialog keeps Saint-Aurèle) |
| Place line | `WINTER CARNIVAL · SAINT-AURELE, ME` |
| Hook, line 1 | `The ice palace figures look alive.` |
| Hook, line 2 | `One of them has a neighbor's face.` |
| Pin color | ice blue `#8fd3ff` |
| Heaviest themes | A father's obsession, a daughter torn between family and truth, a missing old man, cruelty to an animal (off screen) |
| Season slot | Regular case, Season 2, slot R1 |

The card's words live in `cases/still-life.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources (Chambers' book is public domain); one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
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
| `studio-bible/studio.md` | No real brands | Look-alike names only |
| `games/black-lantern/specs/019-winter-city-art-kits.md` | Kit 12, Winter | Snow ground, snowbanks, falling snow |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | Only where the story calls for it | None in this case |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: the ticket hut of a shut-down ski hill off a two-lane highway, snow ticking on the window, a dead chairlift outside (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Open.** The agents arrive with badges as state police answering Mireille's call, so Overstepping's first step is Local chief. The town is small and everyone sees the cruiser |
| Day and night | **Two days.** Day 1 (afternoon): the green and the palace, the Thibodeau house, Main Street and the parish hall. **Night 1** is the carnival's torchlight evening, short, on the green and around the palace. Day 2 is the notebook trail: records at the parish hall, the shut mill, Mr. Pelletier's house. **Night 2** is the carnival's last night and the climax, where the case file sets it. **A soft clock:** the carnival ends, and the palace comes down on the last night. Time spent (resting, a long records search, a wrong lead) costs a better ending, never progress |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the shut mill and the parish hall's records room, so its line names them. The boss waits for you. The case file lists anything else a turn closes |
| Maps | **The town green** with the ice palace and the fountain: day and night. **Main Street** (the parish hall, a diner, the general store, the town office): day and night. **The Thibodeau house and workshop:** day and night. **Mr. Pelletier's house** next door: day and night. **The shut paper mill** by the river: day only. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** the town green on night 2, with 2–3 roamers in plain sight, each guarding something (a clue, a shortcut, a person, a Lantern Box) |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Craft, Science, Empathy, Persuade, Search, History, Occult, Medicine, Survival, Athletics. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Family**, one for **Curiosity** (season slot R1; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly unnatural and the dead. The case file tags its trigger moments |
| Reality shifts | **None** (spec 026). The palace's figures moving between nights is part of the case's own story and art, not a shift tool |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them a **People** mark (season slot R1). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Early:** small and easy to miss (Art → Season 2 look). Lamp and window light run tarnished and pallid, a faint film at night, and two or three small signs in the dressing. The palace lit from inside in pallid yellow is this case's own light, drawn with the Season 2 accents |
| Keepsake (spec 024) | A Winter Carnival button, a little ice palace printed on it, its pin bent |
| Overstepping | Some choices overstep, and most are seen (a small town, a carnival crowd). Each says how public it is. The extreme case flag for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and Bureaucracy) plus the weak Luck story. Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a mill town in winter. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Deep winter in a northern mill town: blue-white snow and a hard pale sky by day, dark green pines, red brick mill walls; at night, snow lit by carnival torches and the palace glowing from inside. The Season 2 yellow creep sits lightly on top (early). **No autumn, spring or summer pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, street light, sidewalk, walls (brick and siding), windows, doors, roofs, dusk lighting.
- **From the winter kit (spec 019, kit 12), if it's on the Shelf first:** snow ground, snowbanks and falling snow.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **The ice palace:** the big new piece. Walls, towers and an arch of clear block ice with light inside, by day and by night, plus the carved figures on its steps, drawn so a player can tell one from another and notice when one has changed.
  - **The town green:** the frozen fountain, carnival booths, a torch line, a snow-sculpture row, the bandstand under snow.
  - **Main Street:** a parish hall with a steeple, a diner, a general store and a town office (look-alike names only), with French and English signs.
  - **The mill:** the shut paper mill's brick front, a smokestack, the frozen river beside it, and one big dark interior.
  - **Interiors:** the Thibodeau workshop (ice saws, chisels, block ice, the notebook's desk), their kitchen, Mr. Pelletier's front room, the parish hall's records room.
  - **Townsfolk:** Lucien and Mireille Thibodeau, the parish priest, a carnival organizer, a diner owner, a town constable, a mill old-timer, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the carnival button (spec 024).
  - **Palette accents:** ice blue, mill brick red, pine green, and the Season 2 pallid for the palace's light.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): block ice walls and an ice arch, a carnival booth, a torch line, a church steeple, and a frozen fountain.

## What to build

### Part A: maps and art (To do: Still Life part A)

- A new `cases/still-life.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the early yellow creep on top.
- Every townsperson, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: Still Life part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/still-life.md`, following this spec and the season's marks plan: what the notebook holds, what happened to Mr. Pelletier, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). Marks use `bl.season.marks` from spec 025. If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- No real brand names or logos anywhere in the case. Nothing from *Impossible Landscapes*, Delta Green, Chaosium or later works; the Chambers idea it borrows is from his public-domain book only.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes.
- After part A: every map walks, day and night, every townsperson shows their sprite and portrait, and the palace reads at 240 px wide on an iPhone SE.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
