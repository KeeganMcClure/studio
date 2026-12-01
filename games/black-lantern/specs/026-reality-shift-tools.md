# Spec 026: reality shift tools

Status: proposed, waiting for Keegan's merge · Written 2026-11-30 by the Game Designer · Game: Black Lantern · To do: Season 2 readiness 3 of 7; build line "Reality shift tools (spec 026)"

## In plain words

Season 2 bends reality: rooms that aren't the way you left them, doors that open somewhere else, hallways that loop, scenes that play before their cause, and names and faces that won't hold still. Keegan's call (Nov 25, 2026) is that shifts are **entirely story dependent**. No season-wide rule says how often they happen. Each case decides whether it uses them.

So this spec builds a **toolkit**: six shift tools any case can pick from, plus the rules every shift follows so it stays scary without being unfair. A case spec names which tools it uses and on which maps. What the shift means, and why it happens, stays in the secret case file.

The one rule above all: **a shift never strands the party.** There is always a way forward and a way back.

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | Reality shifts are story dependent; each case's spec says so; a shift never strands the party; losing yourself runs on SAN, Bonds and disorders, with names and faces garbled on screen; text, the HUD and usable things stay readable |
| `games/black-lantern/bible.md` | Overview → Design pillars 6 and 7 | The screen is part of the horror; every system needs a gameplay stake |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | Deduction never dead-ends; turning the day is your choice; the boss waits for you |
| `games/black-lantern/bible.md` | Systems → SAN loss table | Unnatural horrors by tier; once per horror per case; the case budget |
| `games/black-lantern/bible.md` | Art → Light and mood; Season 2 look | Low SAN sours toward pink and cyan; the yellow creep and Carcosa colors; always readable |
| `games/black-lantern/bible.md` | Skills and menus → Map menu | Case file and Log |
| `games/black-lantern/bible.md` | Tech → Saving | `bl.game` checkpoint; save upgrade steps |
| `studio-bible/play.md` | No accidental point of no return | Nothing you can't undo starts without your choice |
| `games/black-lantern/specs/025-case-marks.md` | Kinds | A Place mark can start a map shifted |

## What is built today

- Each map has one layout, its art and a light (`day`, `dusk` or `night`). A case can swap to a different map at a story beat, such as Still Harvest's day and night streets.
- Doors and exits always lead to the same place.
- Below 40 SAN, the lead's picture sours toward pink and cyan (spec 005). Cases can add their own air (`art.fx`, such as Good Manners' heat shimmer).
- Lost Hour already plays missing time as a one-off story scene.

## The six tools

| Tool | What you see | What it's for |
| --- | --- | --- |
| **1. Changed room** | You come back to an area and it isn't how you left it: furniture moved, a doorway bricked, a hallway longer, a portrait with a different face | Dread, and a reason to look again: a shifted room can hide or reveal a hotspot |
| **2. Wrong door** | A door or exit leads somewhere other than where it should, such as the motel bathroom opening onto a theater's wings | Disorientation, shortcuts, and places you can't reach any other way |
| **3. Loop** | You walk out one side of an area and in the other, again | Being trapped. You break it with a find, a skill or a choice |
| **4. Out of order** | A short scene plays before the thing that causes it. The Log shows it with a time that hasn't happened yet, and later the real moment plays and the Log line settles | Time slipping. A preview that makes you dread a moment you haven't reached |
| **5. Lost time** | The screen cuts and the time of day has jumped. The Log has a gap: `— — —` | Time slipping. Something happened that you missed |
| **6. Garble** | A name, word or face won't hold still: the lead card reads DUNM for a moment, a portrait smears, someone calls an agent by a Bond's name | Losing yourself. Runs alongside SAN, Bonds and disorders, not a new meter |

Carcosa itself isn't a tool. It's a place, drawn with the Art → Season 2 look, and a case reaches it with tools 1, 2 or 4 when its story calls for it.

## Rules every shift follows

### Never stranded

- **A way forward and a way back.** From every reachable state of every shifted map, the party can reach the case's next goal and get back to a known area (its hub, Big Hat's briefing place, or the area they came from). The build check walks every state (Done when).
- **Wrong doors are two-way.** Going back through a wrong door returns you to where you entered, unless the case marks that door as one-way. A one-way door follows the Go on / Not yet rule (`studio-bible/play.md`) and names what you're leaving: "This door won't open again from the other side."
- **Loops always break.** A loop ends when you find its way out: a clue, a skill at a hotspot (Search, Occult, Athletics or whatever the case picks), or a choice. On the third time around it always breaks on its own, with a line. A loop never costs a fight to escape.
- **Lost time never closes anything.** Places and people a jump would close stay open until you choose to move on, as with every turn of the day (Gameplay loop). A case that wants lost time to close something has to show Go on / Not yet first, which spends the surprise, so it usually shouldn't.
- **Hotspots, clues and items are never lost.** If a room shifts while it holds something you haven't taken, the thing moves with it (to a spot on the new layout) or waits in the room's other state. The Case file's Next line always points somewhere you can reach.

### Always readable

- **Garble passes.** A garbled HUD word or name lasts at most a second, then settles. A garbled dialog line types garbled and corrects itself before the box finishes, and the Log keeps the corrected text. Menus, item names, skill names, choices, odds, numbers and the Case file never garble.
- **Faces:** a smeared or wrong portrait still keeps the speaker's name tab correct, so you always know who's talking.
- **Low SAN on top:** the pink and cyan sour still applies over any shift (Light and mood), and garble happens more often while the lead is below 40 SAN, at most once per area change.
- **No fast flashing:** no shift flashes more than 3 times a second, and a full-screen change fades over at least a quarter second.

### Shifts have a stake (pillar 7)

- **SAN:** the first time the party notices a shift in a case, it's an unnatural horror on the SAN loss table, usually Disturbing (0/1d4), at most Severe for a shift that shows something impossible. Each shift counts once per case (Once per horror) and toward the case's SAN budget.
- **Something to do:** every shift in a case either hides or reveals something (a clue, a route, a shortcut, a danger), or changes a choice. A shift that's only a picture is cut.
- **Disorders:** a case can flag a shift as a trigger moment for Paranoia or Phobia (Disorders), like any other horror.
- **Marks:** a Place mark from an earlier case (spec 025) can start a map already shifted.

### Only where the story calls for it

- **Case spec (public):** names which tools it uses, on which maps, and roughly when (day 1, the last night). It never says why or what the shift means.
- **Secret case file:** holds each shift's trigger, its states, what it hides or reveals, and how it breaks.
- **Triggers** a case can use: a story beat, re-entering an area, a time of day, the lead's SAN below a line, a mark (spec 025), a choice, or reading something (the play, a page).
- **Season 1 cases** use none of this. Regular Season 2 cases may use none, too: Keegan's call is that it's story dependent.

## What to build

### 1. The toolkit in the engine

- **Map states:** a map can have more than one state (its layout, props, hotspots and exits), and a case switches between them by trigger. The switch happens only while the map is off screen (on an area change) or behind a fade with one line of narration. Day, dusk and night stay as they are; a state is separate from the light.
- **Exit table:** each exit names where it leads in each map state, and whether it's one-way. Wrong doors and loops are just exits that point somewhere unexpected.
- **Loop breaker:** a loop counts laps and breaks by its case's way out, or on the third lap.
- **Out of order:** a scene can be marked `early`. It plays at the case's chosen moment, and the Log writes it with a `??:??` time stamp. When its real moment plays, that Log line settles to the real time.
- **Lost time:** a cut to black that moves the time of day and writes `— — —` in the Log. It obeys the Lost time rule above.
- **Garble:** a shared helper that garbles a short string or portrait for a set time and then settles, used by the HUD, the dialog box and portraits. It never touches the rows listed under Always readable.

### 2. Shared code

Map states, the exit table, the loop breaker and the garble helper are general. Rushlight's wilds or Life After's ruins could use them, so they go in `engine/` per `CLAUDE.md`. The Season 2 look (yellow, Carcosa) stays Black Lantern's.

### 3. The save (Tech → Saving; `studio-bible/saves.md`)

- `bl.game` (the case checkpoint) gains `shift`: each shifted map's current state, each loop's laps and whether it broke, and which `early` scenes have played and settled. Old checkpoints get `shift: {}`. One new upgrade step, version + 1; never change older steps.
- Reloading puts every map back in the state it was in. Nothing re-rolls and nothing un-breaks.
- **Test saves:** one mid-case with a room in its second state, one inside a loop on lap 2, and one with an `early` scene played but not settled.

### 4. The case spec template

Add one row to `specs/case-spec-template.md` under The case at a glance: **Reality shifts:** which tools, on which maps, and when (or "none").

### Left out on purpose

| Piece | Now or later |
| --- | --- |
| What any Season 2 case's shifts are | Secret case files, Season 2 readiness 5 and each case's part B |
| Carcosa's maps and art | Season 2 readiness 7 (art kits) |
| Shifts in battle | Not planned. A battle backdrop can show the shifted map, nothing more |
| A rule for how often shifts happen | Not planned: Keegan's call is that it's story dependent |

## Must stay true

- Season 1, the board, every built case, the debrief and the home phase work as before.
- Old saves keep opening, every test save included.
- No public text (bible, specs, changelog, commit messages, PR text) says what a Season 2 shift means or why it happens.
- Every shifted map has a way forward and a way back in every state.

## Done when

- `npm run check` passes in `games/black-lantern/src/` at all three sizes, with every old and new test save opening. The check also walks every map state of every case and fails if any state has no path to the next goal or back to a known area.
- Playtest on Dev with a stand-in test case that uses all six tools (never shipped to Release): a room changes when you come back, a wrong door and its way back, a loop broken by a hotspot and one broken on its third lap, an early scene that settles later in the Log, a lost-time jump that closes nothing, and garble on the lead card and in a dialog line that settles. Reload at each step.
- On an iPhone SE, garbled text settles within a second, and every menu row, choice and number stays readable.
- `changelog.md` has a dated entry, with any deviations, and the To do item is ticked.
