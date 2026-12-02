# Spec 029: Sunrise Service

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Sunrise Service part A and part B

## In plain words

Bellwether is a hill town of three hundred in the Arkansas Ozarks, the week before Easter, with the dogwoods just coming out. Little Zion, a white frame church on the ridge with a graveyard behind it, has been full since its new young pastor came at Christmas. Lately the sanctuary's back door doesn't always open onto the graveyard. Sometimes it opens onto another church, older and unpainted, full of people in old Sunday clothes singing a hymn nobody in Bellwether knows. Two boys from the youth group went through on a dare. One came back. The other, Caleb Moss, twelve, can still be heard singing from the far side of the door. The pastor says to pray and wait for Sunday. Caleb's mother doesn't want to wait. Big Hat wants Caleb brought home before sunrise on Easter, and the door shut for good.

What it feels like to play: a warm small-town spring with something singing underneath it. By day it's porches, the feed store, a church kitchen getting ready for Easter, and a congregation split between trusting their pastor and fearing for a child. At night the church on the ridge lights up with no cars outside, and the door is the case: what's on the other side, when it opens, and how to come back through it. Occult, History and Empathy carry it, and Easter sunrise is the clock.

Picked pitch: [`pitches/s2-round-02.md`](../pitches/s2-round-02.md), option B, picked Dec 2, 2026.

**Spoiler rule:** this spec gives only structure and mechanics. It never says what the other church is, who the singers are, what the pastor knows, what happened to Caleb, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 08` |
| Title | `SUNRISE SERVICE` |
| Town (on the card) | `BELLWETHER` |
| Place line | `EASTER WEEK · BELLWETHER, AR` |
| Hook, line 1 | `A church door opens on another church.` |
| Hook, line 2 | `A boy is still singing on the far side.` |
| Pin color | redbud pink `#e58fc0` |
| Heaviest themes | A missing child, a congregation split over faith, a mother's desperation, grief for the old dead |
| Season slot | Regular case, Season 2, slot R2 |

The card's words live in `cases/sunrise-service.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources; one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
| `games/black-lantern/bible.md` | Story → Adding a new case | The pipeline; the case spec is public-safe; the secret case file is the Developer's, in `games/black-lantern/story/cases/` |
| `games/black-lantern/bible.md` | Overview → Mature content | Heaviest themes on the card; what's shown and what's off screen (the child is never harmed on screen) |
| `games/black-lantern/bible.md` | Voice | Lines, jokes and dread; faith is treated with respect, never as the joke |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | 1–2 hours; 2–3 story fights plus the boss; 0–2 danger zones; roamers; clues; deduction never dead-ends; time; choices; game over |
| `games/black-lantern/bible.md` | Systems → Sanity; SAN loss table; Disorders | Horror tiers, the case budget, trigger tags |
| `games/black-lantern/bible.md` | Systems → Motivations | 1–2 moments per case; every motivation type gets one each season |
| `games/black-lantern/bible.md` | Skills and menus → Skill unlocks; Overstepping and cover stories | Hotspot options; quiet case, so the first step is Noticed; a quiet, clean case can offer an easy story |
| `games/black-lantern/bible.md` | Agents and items → Items; Where items come from | Case-only items, Lantern Boxes, loot table |
| `games/black-lantern/bible.md` | Combat → Enemies and difficulty; Bosses; Lasting injuries | Threat skulls, the boss's weakening choice and tuning check |
| `games/black-lantern/bible.md` | Art → all sections, Season 2 look | Style, palette, the yellow creep, Shared Shelf first |
| `studio-bible/studio.md` | No real brands | Look-alike names only; no real church or denomination is named |
| `studio-bible/play.md` | No accidental point of no return | A one-way door shows Go on / Not yet |
| `games/black-lantern/specs/017-spring-art-kits.md` | Kits 8–10 | Spring trees and ground, weather, roads and wild ground |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | All | The wrong door and every shift rule |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: a fireworks stand shut for the season on a state-line highway, plywood over the windows, a single bulb, crates of sparklers (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Quiet.** The agents pose as a gospel-music researcher and crew recording old hymns for a state archive, so Overstepping's first step is **Noticed**, then Local chief. A town this small notices strangers fast, but it loves being recorded. Flashing anything official, or going into the church uninvited, is what cracks it |
| Day and night | **Good Friday to Easter morning.** Day 1 (Good Friday, afternoon): the crossroads, the Moss house, the church by day. **Night 1** is the Good Friday evening service at Little Zion and after, when the door first shows the agents what's behind it. Day 2 (Holy Saturday): the parsonage, the old county records, the graveyard, the church kitchen getting ready for Sunday. **Night 2** runs from Saturday night to Easter sunrise and is the climax, where the case file sets it. **The clock is sunrise.** Time spent (resting, a long records search, a wrong lead) costs a better ending, never progress, and the boss waits for you as usual |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the county records office and the parsonage by day, so its line names them. If the case file makes any trip through the door one-way, it shows Go on / Not yet first and names what you're leaving (spec 026, Wrong doors are two-way) |
| Maps | **Little Zion** (the sanctuary, the vestibule and the fellowship hall below): day and night. **The graveyard** behind it: day and night. **The crossroads** (the feed store, the volunteer fire hall, a café and gas pump): day and night. **The Moss house:** day and night. **The parsonage:** day only. **The other church**, reached only through the door: night only. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** the other church on night 2, with 2–3 roamers in plain sight, each guarding something (a clue, a shortcut, a person, a Lantern Box) |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Occult, History, Empathy, Persuade, Search, Alertness, Stealth, Athletics, First Aid, Bureaucracy. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Faith**, one for **Protect the innocent** (season slot R2; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly unnatural and the dead. The first trip through the door is the case's first shift horror (spec 026: SAN). The case file tags its trigger moments |
| Reality shifts | **Wrong door** (spec 026, tool 2; season slot R2): the sanctuary's back door at Little Zion opens onto the other church at times the case file sets, from night 1. Two-way unless the case file marks a trip one-way. The case file may add others the story wants, on the church maps only, and lists them there |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them a **Place** mark (season slot R2). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Early to middle:** still easy to miss by day (tarnished lamp light, a faint film at night, two or three small signs in the dressing), but stronger on the far side of the door, where the other church's light is pallid and its hymnals are yellowed (Art → Season 2 look) |
| Keepsake (spec 024) | The Easter sunrise service bulletin, folded once, with a dogwood drawn on the front |
| Overstepping | The cover is easy to keep with people who want to be recorded, but the pastor watches the strangers and the town talks after church. Inside the other church, choices are unseen. The **extreme case flag** for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and History) plus the weak Luck story. Since it's a quiet case, a clean run also offers the easy one (Overstepping and cover stories). Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a hill town in spring. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Early spring in the Ozarks: grey-green hills, dogwood and redbud in bloom, red clay roads, white clapboard; at night, a few porch lights and the church's lit windows on the ridge. The other church is the same layout older and unpainted, in pallid light. The Season 2 yellow creep sits on top (early to middle). **No autumn, winter or summer pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, street light, dirt road, grass, picket fence, walls (siding), windows, doors, roofs, dusk lighting.
- **From the spring art kits (spec 017), if they're on the Shelf first:** spring trees and ground, rain and mist, roads and wild ground.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **Little Zion:** the white frame church on the ridge with its steeple and bell, inside and out: the sanctuary (pews, pulpit, piano, the back door), the vestibule, the fellowship hall below.
  - **The other church:** the same building older and unpainted, its own light and dressing, by night. A player should know at a glance which church they're in.
  - **The graveyard:** headstones from old to new, a cedar tree, a low stone wall, a gate.
  - **The crossroads:** a feed store, a volunteer fire hall with its truck, a café with one gas pump (look-alike names only).
  - **Interiors:** the Moss kitchen, the parsonage study, the church kitchen.
  - **Townsfolk:** the young pastor, Caleb's mother, the boy who came back, the church pianist, an older deacon, the feed store owner, a volunteer fireman, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the service bulletin (spec 024).
  - **Palette accents:** dogwood white, redbud pink, red clay, and the Season 2 pallid for the other church's light.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): a frame church and steeple, pews and a pulpit, a graveyard set, and dogwood and redbud trees.

## What to build

### Part A: maps and art (To do: Sunrise Service part A)

- A new `cases/sunrise-service.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the yellow creep on top.
- The sanctuary's back door wired as a wrong door with stand-in triggers, using the shift tools (spec 026), so both churches can be walked and the way back always works.
- Every townsperson, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: Sunrise Service part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/sunrise-service.md`, following this spec and the season's marks plan: what the other church is, who sings there, what happened to Caleb, when the door opens and why, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the door's real triggers, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). The door's state uses `bl.game.shift` (spec 026) and marks use `bl.season.marks` (spec 025). If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- The wrong door never strands the party: from either church there's always a way to the next goal and back to a known area (spec 026).
- No real brand names, churches or denominations. Nothing from *Impossible Landscapes*, Delta Green, Chaosium or later works.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes, including spec 026's never-stranded check on both churches.
- After part A: every map walks, day and night, the door goes both ways, and every townsperson shows their sprite and portrait.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, a reload on each side of the door, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
