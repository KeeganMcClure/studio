# Spec 032: Phase Four

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Phase Four part A and part B

## In plain words

Brightwater Meadows is a new subdivision on old ranch land outside Boise, Idaho, in late August, with wildfire smoke turning the sun orange. Three phases are built and sold. Phase 4 is still bare framing and cul-de-sacs of dirt, with street signs and no houses. Lately doors in Brightwater open onto the wrong houses: people open a pantry and find a stranger's kitchen two streets over, and a man went out his garage door and came in through his neighbor's. Nine-year-old Ada Okafor keeps walking through her closet into a finished house on Phase 4, on a street that's still dirt, where a family she's never met is waiting dinner for her. Her father wants out of the mortgage. Her mother wants to know why Ada calls the other woman "Mom." The builder's sales office says it's a settling issue. Big Hat wants the doors shut, Ada kept on this side of them, and the truth about Phase 4 out of the builder.

What it feels like to play: suburban sameness under an orange sky. By day it's a cheerful model home, a sales office with free cookies, cul-de-sacs of houses that look alike, and a family pulling apart. By night it's every door a gamble, Phase 4's bare frames in the dark, and one finished house on a dirt street with every light on. Search, Bureaucracy and Empathy carry it, and the case turns on keeping Ada with her family while you find out what the builder knows.

Picked pitch: [`pitches/s2-round-05.md`](../pitches/s2-round-05.md), option A, picked Dec 2, 2026.

**Spoiler rule:** this spec gives only structure and mechanics. It never says what the house on Phase 4 is, who the family in it are, what the builder hides, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 11` |
| Title | `PHASE FOUR` |
| Town (on the card) | `BRIGHTWATER` |
| Place line | `NEW HOMES · BRIGHTWATER MEADOWS, ID` |
| Hook, line 1 | `The doors open onto the wrong houses.` |
| Hook, line 2 | `Ada's opens onto a street not built yet.` |
| Pin color | survey-flag orange `#ff8a3d` |
| Heaviest themes | A child drawn away from her family, a marriage under strain, a builder's lies, being trapped by debt |
| Season slot | Regular case, Season 2, slot R5 |

The card's words live in `cases/phase-four.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources; one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
| `games/black-lantern/bible.md` | Story → Adding a new case | The pipeline; the case spec is public-safe; the secret case file is the Developer's, in `games/black-lantern/story/cases/` |
| `games/black-lantern/bible.md` | Overview → Mature content | Heaviest themes on the card; what's shown and what's off screen (the child is never harmed on screen) |
| `games/black-lantern/bible.md` | Voice | Lines, jokes and dread |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | 1–2 hours; 2–3 story fights plus the boss; 0–2 danger zones; roamers; clues; deduction never dead-ends; time; choices; game over |
| `games/black-lantern/bible.md` | Systems → Sanity; SAN loss table; Disorders | Horror tiers, the case budget, trigger tags |
| `games/black-lantern/bible.md` | Systems → Motivations | 1–2 moments per case; every motivation type gets one each season |
| `games/black-lantern/bible.md` | Skills and menus → Skill unlocks; Overstepping and cover stories | Hotspot options; quiet case, so the first step is Noticed; a quiet, clean case can offer an easy story |
| `games/black-lantern/bible.md` | Agents and items → Items; Where items come from | Case-only items, Lantern Boxes, loot table |
| `games/black-lantern/bible.md` | Combat → Enemies and difficulty; Bosses; Lasting injuries | Threat skulls, the boss's weakening choice and tuning check |
| `games/black-lantern/bible.md` | Art → all sections, Season 2 look | Style, palette, the yellow creep, Shared Shelf first |
| `studio-bible/studio.md` | No real brands | Look-alike names only; no real builder is named |
| `studio-bible/play.md` | No accidental point of no return | A one-way door shows Go on / Not yet |
| `games/black-lantern/specs/012-summer-art-kits.md` | Kits 1, 2, 4, 6 | Summer, night light, houses and cars, interiors |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | All | The wrong door and every shift rule |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: a display motorhome on an RV dealership lot after hours, off the interstate, plastic still on the seats and the smoke-orange sky in the windshield (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Quiet.** The agents pose as buyers touring the model home, so Overstepping's first step is **Noticed**, then Local chief. The sales agent wants a sale and the neighbors want to meet the new people, so the cover is easy, but asking about Phase 4 or the doors makes people look twice. Flashing anything official, or being caught in someone else's house, is what cracks it |
| Day and night | **Two days.** Day 1 (afternoon): the model home and sales office, Brightwater's streets, the Okafors. **Night 1** is at the Okafor house, when Ada's closet opens and the agents see the other side. Day 2 is the paper trail: the county's land and permit records, the builder's office, the family that owned the ranch, Phase 4 by daylight. **Night 2** is the climax, where the case file sets it. **A soft clock:** each night Ada stays longer on the other side. Time spent (resting, a long records search, a wrong lead) costs a better ending, never progress |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the county records office and the builder's office, so its line names them. If the case file makes any trip through a door one-way, it shows Go on / Not yet first and names what you're leaving (spec 026, Wrong doors are two-way). The boss waits for you |
| Maps | **The model home and sales office:** day only. **Brightwater's streets** (Phases 1–3, the entrance with its sign and pond, the mailbox kiosk): day and night. **The Okafor house:** day and night. **Two or three neighbors' houses**, reached by the wrong doors as well as their own: day and night. **Phase 4** (dirt cul-de-sacs, framed houses, a construction trailer): day and night. **The house on Phase 4**, reached only through the doors: night only. **The county records office:** day only. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** Phase 4 on night 2, with 2–3 roamers in plain sight among the frames, each guarding something (a clue, a shortcut, a person, a Lantern Box) |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Search, Bureaucracy, Empathy, Persuade, Computers, History, Alertness, Stealth, Craft, Occult. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Find the truth**, one for **Family** (season slot R5; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly unnatural and helplessness. The first wrong door the party goes through is the case's first shift horror (spec 026: SAN). The case file tags its trigger moments |
| Reality shifts | **Wrong door** (spec 026, tool 2; season slot R5): doors in Phases 1–3 that open onto other houses in Brightwater, from day 1, and Ada's closet in the Okafor house onto the house on Phase 4, from night 1. Two-way unless the case file marks a trip one-way. The case file may add others the story wants, on Brightwater's maps only, and lists them there |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them a **Place** mark (season slot R5). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Middle to late:** hard to miss once you look. The smoke already turns the light orange, and the creep sours it toward tarnished and pallid. A faint film at night, and signs in the dressing (a yellow ribbon on a model-home sign, yellow chalk on a driveway, a pallid porch light that's the same on every house) |
| Keepsake (spec 024) | A pink survey flag on a wire stake, its plastic faded |
| Overstepping | The cover is cheap, but every wrong door can put an agent in a stranger's living room, and the neighbors talk. In the house on Phase 4, choices are unseen. The **extreme case flag** for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and Bureaucracy) plus the weak Luck story. Since it's a quiet case, a clean run also offers the easy one (Overstepping and cover stories). Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a new subdivision. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Late summer in a new subdivision: young trees on stakes, fresh sod and dry brown hills beyond, beige and grey houses in four floor plans, and wildfire smoke turning the whole sky orange. At night, streetlights in smoke haze, Phase 4's frames in the dark, and the one finished house there with every light on. The Season 2 yellow creep sits on top (middle to late). **No autumn, winter or spring pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, street light, sidewalk, grass, walls (siding), windows, doors, roofs, dusk lighting.
- **From the summer art kits (spec 012), if they're on the Shelf first:** summer ground, night light, houses and cars, interiors.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **Brightwater:** look-alike new houses in four floor plans with small changes, cul-de-sacs, young staked trees, the entrance sign and retention pond, a mailbox kiosk.
  - **The model home:** its front with flags and a sales sign (look-alike builder name), the staged rooms, the sales office in the garage.
  - **Phase 4:** dirt streets with curbs and street signs, survey flags, framed houses at different stages, a construction trailer, a porta-john, a stack of lumber.
  - **The house on Phase 4:** finished, lit and lived-in, by night. A player should know at a glance that it shouldn't be there.
  - **Interiors:** the Okafor house (Ada's room and closet), two or three neighbors' rooms the doors open onto, the county records room.
  - **Smoke haze:** a case air effect (`art.fx`) that tints the sky and light orange by day and hazes the streetlights by night, kept readable.
  - **Townsfolk:** Ada, her mother and father, the sales agent, the builder's site manager, two or three neighbors, a county clerk, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the survey flag (spec 024).
  - **Palette accents:** smoke orange, sod green, stucco beige, survey-flag pink, with the Season 2 tarnished and pallid on top.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): new-subdivision houses, young staked trees, framed houses and construction pieces, a mailbox kiosk, and the smoke haze effect.

## What to build

### Part A: maps and art (To do: Phase Four part A)

- A new `cases/phase-four.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the smoke haze and the yellow creep on top.
- The wrong doors wired with stand-in triggers, using the shift tools (spec 026), so every house and the house on Phase 4 can be walked and the way back always works.
- Every townsperson, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: Phase Four part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/phase-four.md`, following this spec and the season's marks plan: what the house on Phase 4 is, who waits in it, why the doors go wrong, what the builder hides, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the doors' real triggers, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). The doors' states use `bl.game.shift` (spec 026) and marks use `bl.season.marks` (spec 025). If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- No wrong door ever strands the party: from every house there's always a way to the next goal and back to a known area (spec 026).
- No real brand names or builders. Nothing from *Impossible Landscapes*, Delta Green, Chaosium or later works.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes, including spec 026's never-stranded check on every door and house.
- After part A: every map walks, day and night, every wrong door goes both ways, the smoke haze stays readable on an iPhone SE, and every townsperson shows their sprite and portrait.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, a reload on each side of Ada's closet, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
