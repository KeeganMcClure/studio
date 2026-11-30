# Spec 025: cases that leave marks on each other

Status: proposed, waiting for Keegan's merge · Written 2026-11-29 by the Game Designer · Game: Black Lantern · To do: Season 2 readiness 2 of 7; build line "Case marks (spec 025)"

## In plain words

In Season 2, every case builds on the others, but you can still play them in any order (Keegan, Nov 25, 2026). This spec explains how that works. When you close a case, it leaves a few **marks**: what you found, who you saved or lost, and what you chose. Cases you open later check for those marks and change a little because of them. A witness remembers you, a clue is already in your Case file, a door is already open, or the boss is a step weaker or stronger.

A mark only ever adds or changes something. It never blocks a case. Every case plays start to finish with no marks at all, and with any mix of them. The agency cases, as the season's spotlight, read the most marks.

What each mark is, and which case reads it, is part of the secret story. This spec builds the machinery and the rules, never the marks themselves.

## Keegan's calls

| Question | Pick |
| --- | --- |
| How much of Season 2 is one story (Nov 25) | Every case builds on the others; the agency arc is the spotlight |
| Any order? (Nov 25) | Yes: any order, and each case marks the ones after it |
| How you see a mark (Nov 29) | Waiting on Keegan's card. This spec is written with the recommended pick, the red string on the board (step 4); the PR is updated if the pick changes |

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | One season, one story; any order; each case marks the ones after it; agency cases pull it together; the story is secret |
| `games/black-lantern/bible.md` | Story → Overarching story; Agency arc | Cases in any order; the arc advances by how many cases are closed, not which; numbers stay in the secret arc file |
| `games/black-lantern/bible.md` | Story → Adding a new case | Public case specs name no twist; the secret case file holds the internals; arc touches never appear in public text |
| `games/black-lantern/bible.md` | Systems → Gameplay loop | Deduction never dead-ends; choices are remembered for the boss and debrief; the boss waits for you |
| `games/black-lantern/bible.md` | Skills and menus → Overstepping and cover stories | Overstepping already carries between cases; marks don't replace it |
| `games/black-lantern/bible.md` | Tech → Saving | `bl.season` and its fields; save upgrade steps; test saves |
| `studio-bible/play.md` | No accidental point of no return | A mark never closes something without warning |
| `studio-bible/saves.md` | Saves | Version steps, test saves, export and import |
| `games/black-lantern/specs/009-season-flow.md` | Steps 1, 5, 6 | The season data file, the season's end, `bl.season` |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Keepsakes; Season 2's set | Each closed case leaves a keepsake where its card hung |

## What is built today

- Each case remembers its own choices for its boss and debrief, and its ending (`clean`, `costly`, `worst`) is saved in `bl.season.cases`.
- Nothing carries from one case into another except the party itself (SAN, Bonds, injuries, items, skills) and overstepping.
- Season 1 doesn't need marks and doesn't get them.

## What to build

### 1. What a mark is

A mark is a short id that a closed case sets, such as `s2-03.kept-ledger`. It's set by:

- **the case's ending** (`clean`, `costly` or `worst`), and
- **one or two choices or finds in the case**, chosen by its secret case file: someone saved or lost, evidence kept or handed over, a door you opened, something you read.

Every mark belongs to one of four kinds. The kind is public; what the mark means stays secret.

| Kind | What it does in a later case | Example (made up, not from the story) |
| --- | --- | --- |
| **Evidence** | A clue starts in the Case file already found, or an item is already in the backpack | A matchbook kept from one case is the key to a locked room in another |
| **People** | Someone saved, lost or angered in one case turns up in another, with lines that remember you | A witness you got out of town calls Big Hat with a tip |
| **Choice** | A boss starts a step weaker or stronger, or a debrief option opens or closes | You burned the pages last time, so this boss knows less |
| **Place** | A map or door starts changed: already open, sealed, or wrong | The motel room you sealed is still sealed, and something is scratching |

### 2. How many

- **Each regular case** leaves 2 or 3 marks: one from its ending and one or two from its choices or finds.
- **Each regular case** reads at least 2 marks, from at least 2 different earlier cases, and changes at least one thing that matters (a clue, a fight, a door or an ending option), not only a line of dialog.
- **Each agency case** reads marks from every regular case closed before it. The finale reads the most.
- **The secret case file** lists what each mark is, which case sets it and which cases read it. The Developer checks the whole season's list when writing the arc (Season 2 readiness 5), so every regular case is read by someone.

### 3. Any order, no dead ends

- **No marks, full case:** every case plays start to finish with none of its marks set. A mark adds a shortcut, a line, a weaker or stronger boss, or an extra ending option. It never takes away the only way forward.
- **Any mix:** a case works with any combination of the marks it reads. If two marks would clash, the case file says which one wins.
- **Fair:** a mark can make something harder (an angry witness, a stronger boss), but each case still has at least one way to its `clean` ending without it.
- **Not a surprise loss:** a choice that sets a mark plays as normal. The game doesn't flag "this will matter later." That's the dread. But a choice that closes something in this case still follows the usual Go on / Not yet rule (Gameplay loop; `studio-bible/play.md`).
- **Game over:** a reopened case clears only the marks it set itself, since you haven't closed it. Marks from other closed cases stay.

### 4. Seeing a mark on the board (recommended pick; see Keegan's calls)

- When the board opens and a card's case reads a mark set by a closed case, a **red string** runs from the closed case's keepsake (spec 024) to that card's pin. One string for each earlier case that marked it, so a card can have two or three.
- The card's description box gets one line under the hook: `TIED TO: GOOD MANNERS` (the earlier case's title, or `LANTERN nn`). Two earlier cases read `TIED TO: GOOD MANNERS · LOT 83`. It never says what the mark is.
- A string shows only once its earlier case is closed. Before that, nothing hints that the two cases are linked.
- Strings never cover a card's text, the cursor, or the CLOSED pile. On a full board they run behind the cards, like keepsakes, and show between them.
- Season 1 boards draw no strings.

### 5. Inside a case

- **Lines that remember:** a person or Big Hat says one line that names the earlier case or what happened there, in the case's own voice.
- **Case file:** a clue or item that starts already found carries a small red thread icon. Its detail line reads `From <earlier case>.`
- **Briefing:** Big Hat may open with one line naming an earlier case. Each case spec says whether he does (spec 013's briefing rows).
- **Debrief:** Big Hat may close on a line about a mark this case set, but never one that says how it will matter later.

### 6. The season's end and the next season

- Marks belong to the season and clear when the season ends (spec 009, step 5).
- A regular case carried over to the next season (spec 009) loses the marks it would have read from cases that are no longer on the board. It still plays start to finish (step 3).
- Whether any mark carries from Season 2 into a later season is the secret arc file's call. If one does, the season data file names it, and it goes in `past`.

### 7. The data and the save (Tech → Saving; `studio-bible/saves.md`)

- **Case files:** each Season 2 case file lists `marks.sets` (each mark id and what sets it) and `marks.reads` (each mark id it checks). The engine reads these lists, so a case never checks another case's code.
- **The season data file** (`seasons/season-2.js`) lists every mark in the season, for the build check.
- **Save:** one new upgrade step, version + 1. `bl.season` gets `marks`: the list of mark ids set this season, each with the case that set it. Old saves get `marks: []`. A Season 1 save never fills it. Never change older steps.
- **Test saves:** add a Season 2 save with no marks, one with marks from two closed cases, and one at a game over in a case that had set a mark.
- **Build check:** `npm run check` fails if a case reads a mark no case in the season sets, or if a regular case reads fewer than 2.

### 8. Shared code

The mark list, the "reads / sets" check and the string drawing are general. Rushlight's contracts or Life After's runs could use the same thing, so the logic goes in `engine/` per `CLAUDE.md`. The cork board drawing stays Black Lantern's.

### Left out on purpose

| Piece | Now or later |
| --- | --- |
| The marks themselves | Secret case files, Season 2 readiness 5 and each case's part B |
| Reality shifts (rooms that change, wrong doors) | Spec for Season 2 readiness 3. A Place mark may use those tools |
| Marks in Season 1 | Not planned |
| A list of every mark you've set | Not planned: it would spoil how they connect |

## Must stay true

- Season 1, the board, the debrief and the home phase work as before. Season 1 shows no strings.
- Old saves keep opening, every test save included.
- No public text (bible, specs, changelog, commit messages, PR text) names a real Season 2 mark or what it does.
- Every case plays start to finish with no marks and with any mix of them.

## Done when

- `npm run check` passes in `games/black-lantern/src/` at all three sizes, with every old and new test save opening.
- Playtest on Dev with a test season (three stand-in cases that set and read marks, never shipped to Release): close case A, see the red string run to case B with `TIED TO`, play B and see the changed line, clue and boss step. Play B again with no marks after New game and finish it. Get a game over in B and check that A's marks stay.
- `changelog.md` has a dated entry, with any deviations, and the To do item is ticked.
