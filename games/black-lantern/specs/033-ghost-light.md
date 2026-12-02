# Spec 033: Ghost Light

Status: proposed, waiting for Keegan's merge (Developer check done and title picked Dec 2) · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Ghost Light part A and part B

## In plain words

Ashby is a hill town of brick and maples in Pennsylvania, in October, around Ashby College: a small liberal arts school with a chapel, a quad, a coffee shop, a used bookstore and the Whitlow Theater, home of the drama department. The fall play is one nobody can trace: a script found in a donated trunk of costumes, with no author's name. A new adjunct, Simon Reyes, left his last school under a cloud and wants this production to put him right, so he cast it fast. Since rehearsals began, the cast's dorm rooms have been turning into rooms nobody built: a throne room's corner, a long gallery hung with portraits. Nora Pike, eighteen, the lead, has stopped sleeping and started answering to her character's name. Opening night is Friday. Big Hat wants the cast kept safe, the script found out, and the show stopped if it has to be.

What it feels like to play: autumn on a small campus, all leaves and late-night coffee, with a play eating its cast from the inside. By day it's rehearsals, a director with something to prove, students who love the show too much, and a trail back through the trunk's owners. By night the ghost light burns on the empty stage and the dorm rooms aren't rooms anymore. Persuade, Occult and Empathy carry it, opening night is the clock, and the hardest choice may be whether the show goes on.

Picked pitch: [`pitches/s2-round-06.md`](../pitches/s2-round-06.md), option A (pitched as Second Act), picked Dec 2, 2026. Keegan renamed it Ghost Light the same day, after the Developer's check.

**Spoiler rule:** this spec gives only structure and mechanics. It never says what the script is, who wrote it, what the rooms become, what happened at Simon's last school, or how it ends. That goes in the secret case file (Story → Adding a new case, step 5).

## Before merge

This case leans hardest on Season 2's own play (Story → Season 2, Sources), so the Developer checked it against the secret agency arc on Dec 2, 2026. The check is done: its rules are in Must stay true, and the case took a new title, Ghost Light (Keegan, Dec 2, 2026).

## The card

| Field | Value |
| --- | --- |
| File number | `FILE 12` |
| Title | `GHOST LIGHT` |
| Town (on the card) | `ASHBY` |
| Place line | `FALL PLAY · ASHBY COLLEGE, PA` |
| Hook, line 1 | `The fall play has no author's name.` |
| Hook, line 2 | `Its lead answers to her role now.` |
| Pin color | velvet plum `#9a4fd0` |
| Heaviest themes | Students in danger (never harmed on screen), obsession, a teacher's past mistakes, losing yourself in a role |
| Season slot | Regular case, Season 2, slot R6 |

The card's words live in `cases/ghost-light.js`'s text block (`caseCard`), as for every case (spec 004, step 3).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Sources (Chambers' play is public domain; nothing from later works); one season, one story; cases in any order; losing yourself; shifts story dependent; the look |
| `games/black-lantern/bible.md` | Story → Adding a new case | The pipeline; the case spec is public-safe; the secret case file is the Developer's, in `games/black-lantern/story/cases/` |
| `games/black-lantern/bible.md` | Overview → Mature content | Heaviest themes on the card; what's shown and what's off screen |
| `games/black-lantern/bible.md` | Voice | Lines, jokes and dread |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | 1–2 hours; 2–3 story fights plus the boss; 0–2 danger zones; roamers; clues; deduction never dead-ends; time; choices; game over |
| `games/black-lantern/bible.md` | Systems → Sanity; SAN loss table; Disorders | Horror tiers (the play counts as an unnatural text), the case budget, trigger tags |
| `games/black-lantern/bible.md` | Systems → Motivations | 1–2 moments per case; every motivation type gets one each season |
| `games/black-lantern/bible.md` | Skills and menus → Skill unlocks; Overstepping and cover stories | Hotspot options; quiet case, so the first step is Noticed; a quiet, clean case can offer an easy story |
| `games/black-lantern/bible.md` | Agents and items → Items; Where items come from | Case-only items, Lantern Boxes, loot table |
| `games/black-lantern/bible.md` | Combat → Enemies and difficulty; Bosses; Lasting injuries | Threat skulls, the boss's weakening choice and tuning check |
| `games/black-lantern/bible.md` | Art → all sections, Season 2 look | Style, palette, the yellow creep, signs are our own, Shared Shelf first |
| `studio-bible/studio.md` | No real brands | Look-alike names only; no real college is named |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board and keepsake rules |
| `games/black-lantern/specs/025-case-marks.md` | All | Marks it sets and reads |
| `games/black-lantern/specs/026-reality-shift-tools.md` | All | The changed room and every shift rule |

## The case at a glance

| Piece | Plan |
| --- | --- |
| Briefing | Big Hat's backdrop for this case: the projection booth of a shut single-screen movie house on a two-lane highway, a dead projector, film cans, the dark auditorium through the port window (Cast → Big Hat, Backdrop: a new place each case). Part A draws it as the case's briefing backdrop, in the back room's layout, and part B plays the debrief there too (spec 013: Big Hat's bust centered, the place behind him). Two questions from four topics, each an INTEL note and a small edge (spec 013); the case file writes the four topics, spoiler-free. Whether he opens with a line naming an earlier closed case is the case file's call (spec 025, step 5) |
| Length | 1–2 hours, one case |
| Open or quiet | **Quiet.** The agents pose as alumni back to donate to the theater, so Overstepping's first step is **Noticed**, then Local chief. The college is glad of donors and lets them into rehearsals; campus security and a nosy dean are the ones who notice. Flashing anything official, or being caught in a student's dorm room, is what cracks it |
| Day and night | **Wednesday to Friday.** Day 1 (Wednesday afternoon): the quad, the theater, the coffee shop, the cast. **Night 1** is a late rehearsal and the dorm after it, when the first room changes. Day 2 (Thursday) is the trunk's trail: the college archives, the used bookstore, the family who donated the trunk, Simon's past. **Night 2 is opening night** and the climax, where the case file sets it. **The clock is Friday's curtain.** Time spent (resting, a long archive search, a wrong lead) costs a better ending, never progress, and the boss waits for you as usual |
| Points of no return | `studio-bible/play.md`; Systems → Gameplay loop, Turning the day. **Day 1 to night 1, night 1 to day 2, day 2 to night 2** each wait for Go on / Not yet. Day 2 to night 2 closes the college archives and the bookstore, so its line names them. The case file lists anything else a turn closes |
| Maps | **The quad** (the chapel, the library steps, the coffee shop): day and night. **The Whitlow Theater** (the stage, the wings, the green room, the costume shop, the booth): day and night. **Hale Hall**, the cast's dorm (a hallway and four or five rooms): day and night. **Ashby's Main Street** (the used bookstore, a diner, the inn where the agents stay): day and night. **The college archives:** day only. **The donor family's house:** day only. **The finale area**, which the case file names and places |
| Story fights | **2.** One human (2 skulls), which Persuade's Lean on them or Empathy can stop before it starts. One unnatural (2 skulls). Plus the boss |
| Danger zones | **1:** the theater on opening night, with 2–3 roamers in plain sight, each guarding something (a clue, a shortcut, a person, a Lantern Box). No student in the cast is ever a roamer |
| Boss | 3 skulls. At least one case choice weakens it (by kind: what you learned and who you reached, as the case file sets), and a weakness Identify can find. Target 8–12 rounds against a careful party that skipped the weakening choices, 5–8 when it made them all |
| Clue style | **Threshold plus bonus.** About 6 clues; 3 open the way to night 2. Extras weaken the boss, add intel, or open better cover stories and a better ending |
| Deduction | One deduction before night 2. A wrong answer costs time or a better ending, never progress (Gameplay loop) |
| Skills it calls on | Persuade, Occult, Empathy, History, Search, Stealth, Bureaucracy, Craft, Alertness, First Aid. Every team template must be able to reach night 2 |
| Hidden hotspot | At least one hidden unnatural hotspot that shows only while the lead is High on Mushrooms (Agents and items → Item list, Mushrooms). What it is and what it gives go in the secret case file |
| Motivation moments | **2:** one for **Protect the innocent**, one for **Redemption** (season slot R6; Every motivation, every season) |
| Horrors | About 3 Unsettling or Disturbing, 1–2 Severe, 1 Shattering, and the Boss, inside the case budget (6–10 net SAN). Kinds: mostly unnatural. Reading the script is an unnatural text on the SAN loss table, and it's a choice. The first changed room the party sees is the case's first shift horror (spec 026: SAN). The case file tags its trigger moments |
| Reality shifts | **Changed room** (spec 026, tool 1; season slot R6): the cast's rooms in Hale Hall, from night 1, and others the case file names on the theater's maps. A shifted room can hide or reveal a hotspot. The case file may add **garble** (spec 026, tool 6) on names the play touches, and lists it there |
| Marks (Season 2) | **Sets 2–3:** one from its ending, and one or two from choices or finds, at least one of them an **Evidence** mark (season slot R6). **Reads at least 2**, from at least 2 different earlier cases, and at least one changes a clue, a fight, a door or an ending option (spec 025, step 2). Plays start to finish with none. What they are stays in the secret case file |
| Yellow creep | **Late:** plain to see. Stage light and dorm lamps run tarnished and pallid, a yellow film at night, and signs in the dressing (a yellow scarf in the costume shop, chalk on the quad's paths, the ghost light's bulb gone pallid). Every sign and the script's look are drawn fresh (Art → Season 2 look, Signs are our own) |
| Keepsake (spec 024) | The fall play's printed program, with no author's name on the cover |
| Overstepping | The cover is easy with a college that wants money, but students talk and the dean watches donors. In the changed rooms, choices are unseen. The **extreme case flag** for Local chief arriving as a fight is **off** |
| Cover stories | 2 strong ones (Persuade and Bureaucracy) plus the weak Luck story. Since it's a quiet case, a clean run also offers the easy one (Overstepping and cover stories). Clean books adds its safe one as always |
| Ending labels | `clean`, `costly`, `worst` |
| Lantern Boxes and loot | 1 Lantern Box (2–3 catalog items). A loot table of 5 field items that fit a college town. Up to 3 case-only items, at least one unnatural, so bag or hide has a real choice |
| Requisition | As usual at the briefing |

## Art

Autumn on a small campus: brick halls, white trim, maples in red and gold, leaves on the paths, a chapel spire; at night, lamplit paths, lit dorm windows and the theater's ghost light. The changed rooms are somewhere grander and older, in pallid light. The Season 2 yellow creep sits on top (late). **No winter, spring or summer pieces** from the Shared Shelf.

- **From the Shared Shelf (v1):** the sprite method and person template, autumn trees and falling leaves, street light, sidewalk, grass, walls (brick), windows, doors, roofs, dusk lighting.
- **New for this case**, on its own Asset Library page made from the Still Harvest one:
  - **The quad:** brick halls, the chapel, library steps, a coffee shop (look-alike name), lamplit paths.
  - **The Whitlow Theater:** the stage with its ghost light, the wings, fly ropes, the green room, the costume shop (racks, the donated trunk), the booth.
  - **Hale Hall:** a dorm hallway and four or five students' rooms, each with its changed state. A player should know at a glance which state a room is in.
  - **Main Street:** the used bookstore, a diner and a small inn (look-alike names only).
  - **Interiors:** the college archives, the donor family's parlor.
  - **The script:** a typed, unsigned script as a prop, drawn fresh.
  - **Townsfolk:** Nora Pike, Simon Reyes, three or four other cast members, the stage manager, the dean, a campus security officer, the bookseller, the donor family's daughter, plus 1–2 more the case file needs. About 1 in 3 with one weird trait (Art → Townsfolk and monsters). Map sprites and 64 × 64 portraits.
  - **Monsters:** whatever the case file designs, following Art → Townsfolk and monsters.
  - **Keepsake:** the program (spec 024).
  - **Palette accents:** maple red, brick, ghost-light white, velvet plum, with the Season 2 tarnished and pallid on top.
- **Candidates for the Shared Shelf** (flag for Keegan's OK first): brick college halls, a chapel spire, a theater stage with curtains and a ghost light, and a dorm hallway.

## What to build

### Part A: maps and art (To do: Ghost Light part A)

- A new `cases/ghost-light.js` with its `caseCard` and `registerCase`, and its entry in `seasons/season-2.js` as a regular case, with its `marks.sets` and `marks.reads` lists left empty until part B (spec 025, step 7).
- Every map above, drawn in the 3/4 view at Wide scale, with day and night versions as listed and the low-SAN look below 40 (spec 005), with the yellow creep on top.
- Each room in Hale Hall built with its everyday and changed state, using the map states from the shift tools (spec 026), with stand-in triggers so both can be walked.
- Every townsperson, with map sprites and portraits.
- The keepsake, drawn and filed.
- Stand-in scripts so each map can be walked and every door goes where it should, with a placeholder briefing. No clues, fights or story yet.
- The case's own art goes on its Asset Library page first (Story → Adding a new case, step 6).

### Part B: story and play (To do: Ghost Light part B)

- **First,** the Developer writes the secret case file, `games/black-lantern/story/cases/ghost-light.md`, following this spec, the Developer's check above and the season's marks plan: what the script is and where it came from, what the rooms become, what happened at Simon's last school, the clue IDs and what each proves, the deduction, the choices that matter, overstepping marks and how public each is, enemy cards, the boss's phases and weakening choice, the motivation moments, horror tags, what each ending label means, and the marks it sets and reads. Every deduction maps to clue IDs.
- **Then** the text block and scripts: the briefing, every scene and line in Keegan's voice, hotspots and their skill options, the rooms' real triggers, the two story fights, the danger zone and its roamers, the boss and its tuning check, items and the Lantern Box, cover stories, the marks, and the debrief's facts and ending label (spec 007).
- **Arc touches,** if the arc file asks for any, go in quietly and never appear in a commit, the changelog or the bible.

### Saves

A new case file needs no new save version on its own (spec 004, step 6). The rooms' states use `bl.game.shift` (spec 026) and marks use `bl.season.marks` (spec 025). If part B adds anything new to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Every other case, the board, the debrief, the home phase and the season flow work as before.
- Old saves keep opening, every test save included.
- It plays start to finish with no marks and with any mix of the marks it reads.
- A changed room never strands the party or loses a hotspot, clue or item (spec 026).
- The script is not the play itself.
- The show never reaches its second act on screen.
- Nora's role is an original one, not a Chambers character.
- No lake, twin suns, black stars or Carcosa in the changed rooms.
- The play comes from Chambers' public-domain book only. No text, sign or idea from *Impossible Landscapes*, Delta Green, Chaosium or later works, and no real college.
- Nothing a player could only learn by playing appears in this spec, the changelog, the bible or a commit message.

## Done when

- `npm run check` passes at all three sizes, including spec 026's never-stranded check on every room state.
- After part A: every map walks, day and night, each room in Hale Hall walks in both states, and every townsperson shows their sprite and portrait.
- After part B: a playtest start to finish through each ending label, once with no marks and once with marks from two earlier closed cases (through the Dev test season), a talked-down human fight and a fought one, a reload inside a changed room, and a game over that reopens the case.
- The boss tuning check passes (Combat → Bosses).
- `changelog.md` has a dated entry per part, with any deviations, and the To do lines are ticked.
