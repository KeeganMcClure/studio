# Spec 027: Season 2's agency cases and finale

Status: proposed, waiting for Keegan's merge · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Season 2 readiness 6 of 7; build line "Season 2 agency cases and the finale (spec 027)"

## In plain words

Season 2's agency cases are the season's spotlight: every regular case builds toward them (Story → Season 2). They're built the same way as Season 1's, from a public **frame** (specs 014 and 015) that the Developer fills in from the secret arc file. This spec says that frame carries into Season 2 unchanged, and adds what Season 2 asks of it: the agency cases read the most marks, they may use any reality shift tool, they can reach Carcosa, and they wear Season 2's board colors.

Like spec 015, it names no case, place, title or story, and never says how many agency cases Season 2 has. Public text calls each one `LANTERN nn` and the last one "the finale". Season 2's numbers carry on from Season 1's or restart at `LANTERN 01`, whichever the season data file says; no public text needs to know.

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Story → Season 2: The King in Yellow | One season, one story; the agency arc is the spotlight; cases in any order; the story is secret; losing yourself runs on SAN, Bonds and disorders; shifts are story dependent |
| `games/black-lantern/bible.md` | Story → Agency arc; Adding a new case | Unlock counts, the finale, agency cases skip the pitch and use a public frame |
| `games/black-lantern/bible.md` | Art → Season 2 look | The yellow creep, Carcosa, always readable, signs are our own |
| `games/black-lantern/bible.md` | Systems → Motivations ("Every motivation, every season") | Every motivation type gets a moment each season |
| `games/black-lantern/specs/009-season-flow.md` | Steps 1, 3, 4, 5 | The season data file, the agency card and unlock, the finale card, the season end and `past` (with `finale`, studio PR #333) |
| `games/black-lantern/specs/014-first-agency-case.md` | All | The frame table, parts A and B, the Dev shortcut, saves, must stay true, done when, rules check |
| `games/black-lantern/specs/015-later-agency-cases-and-finale.md` | All | Every later agency case and the finale use the frame; the finale table |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board colors and pieces |
| `games/black-lantern/specs/025-case-marks.md` | Steps 2, 3, 4, 5 | Agency cases read marks from every regular case closed before them; the finale reads the most; no dead ends |
| `games/black-lantern/specs/026-reality-shift-tools.md` | All | The six tools and their rules; Carcosa is reached with tools 1, 2 or 4 |

## The frame carries over

Every Season 2 agency case, the finale included, is built exactly as specs 014 and 015 say: the same frame table, the same art rules and `LANTERN nn` Asset Library page, the same part A (starting with the secret case file in `story/cases/`) and part B, the same Dev shortcut, the same reach check, one at a time in arc order. The finale uses spec 015's finale table unchanged: its length, fights, Threat 3 boss at the Season finale row, +2 on every injury roll, and the season end screen after it.

## What Season 2 adds

These rows add to spec 014's frame table. The left side is fixed here; the right side is filled from the arc file, in secret.

| Piece | Fixed here (public) | Filled in from the arc file (secret, Developer) |
| --- | --- | --- |
| Marks read (spec 025) | Reads marks from **every** regular case closed before it, and at least one of them changes something that matters (a clue, a fight, a door or an ending option). The finale reads the most of any case in the season. With no marks at all, the case still plays start to finish, and at least one way to its `clean` ending needs none | Which marks, what each changes, which wins if two clash |
| Marks set | Like any case, 2–3 if the arc file wants them. A regular case can be played before or after an agency case, so a mark an agency case sets only ever adds to the cases after it (spec 025, step 3) | What they are, and which cases read them |
| Board strings | Each regular case it reads draws a red string to its card with a `TIED TO` line, as for any case (spec 025, step 4). Since it reads every closed case, the line lists at most three titles and then `+ n MORE` so it fits the description box at 240 px | Nothing |
| Reality shifts (spec 026) | May use any of the six tools, on any of its maps. Every rule in spec 026 holds: never stranded, always readable, a SAN stake, every shift hides or reveals something. Its case spec frame lists none in public | Which tools, on which maps, when, and what each means |
| Carcosa | May go there, drawn with Art → Season 2 look, reached with tools 1, 2 or 4. A map in Carcosa still has a way back to a known area (spec 026), and its NIGHT tag reads `???` | Whether it goes, and which maps |
| Yellow creep | At least as far along as the most-crept regular case closed before it, since every agency case comes later in the season than they do | How far past that |
| Motivation moments | 1–2, as for any case. Season 2's regular case slots already give every motivation type a moment, so an agency case aims its moments where the season's personal arcs need them | Which types |
| Losing yourself | Runs on SAN, Bonds, disorders and the garble tool only, with no new meter (Story → Season 2) | Where it bites |
| Briefing | Big Hat's own backdrop for the case, as spec 014 says. He may open with one line naming an earlier closed case (spec 025, step 5) | Where, and the line |
| Keepsake (spec 024) | As spec 024, step 1 says: one in its bottom-right spot, behind the next folder or the note, showing only something you saw in that case and never named in a public file. It's drawn in Season 2's look | What it is |

### The card

The agency card from spec 009, step 3, unchanged: the black folder with cream text, dark red pin and red wax seal, pinned on Season 2's board (spec 024, step 8). Its black and red stand out against the sallow cork on purpose. The finale card keeps its gold edge and `FINALE` line. Nothing on either card names the King in Yellow, the play or Carcosa.

### The finale and the season after

- **Ending saved:** closing the finale writes its ending label to the season's `past` line as `finale` (spec 009, studio PR #333), so a later season can read it. What a later season does with it is the secret arc file's call.
- **Marks clear** at the season end (spec 025, step 6), unless the arc file names one that carries; if it does, the season data file lists it and it goes in `past`.
- **Season 3:** not planned. The season end screen shows `MORE ON THE WAY. —BH` if there's no Season 3 file yet (spec 015).

## What to build

Depends on the Season 2 build: the season flow (spec 009), case marks (spec 025), shift tools (spec 026), Season 2's board (spec 024, step 8), and enough Season 2 regular cases to reach each unlock.

- **One To do line** covers every Season 2 agency case and the finale, as in spec 015, since listing them would show how many there are. The Developer builds them one at a time in arc order, each in a part A and a part B session, and names each in the changelog only as `LANTERN nn` or "the finale".
- **Reach check:** before each part A, the Developer checks the Season 2 regular cases that will exist when it ships against its unlock count, and reports only "LANTERN nn needs more regular cases before it can unlock".
- **The `TIED TO` cut-off** (`+ n MORE`) goes in the shared board code from spec 025, so any case can use it.

## Saves

None new. Marks (`bl.season.marks`), shifts (`bl.game.shift`) and `past` with `finale` each come with their own spec's upgrade step. If a part B adds anything to what a save holds, it adds an upgrade step and test saves as usual.

## Must stay true

- Season 1, its agency cases and finale, every Season 2 regular case, the board, the debrief and the home phase work as before.
- Old saves keep opening, every test save included.
- Every Season 2 agency case plays start to finish with no marks and with any mix of them.
- Closing an agency case never raises `closed`; only one agency case is open at a time; none shows on the board before it unlocks, on Release.
- No real brand names or logos, and nothing from *Impossible Landscapes*, Delta Green, Chaosium or other later works (Story → Season 2).
- No count of agency cases, unlock number, place, title, mark, shift meaning or story beat appears in this spec, the bible, the To do, the changelog, a commit message or a PR.

## Done when

- For each case: everything in spec 014's Done when, read for its own number, plus spec 026's never-stranded check passing on every shifted map, Carcosa included.
- Each case plays on Dev once with no marks and once with marks from at least two closed regular cases, and its red strings and `TIED TO` line show on the board.
- For the finale also: everything in spec 015's finale Done when, and the save's `past` line for Season 2 holds `finale`.
- A full-season Dev playtest from Season 2's board to its season end screen, through a Dev test season.
- `npm run check` passes at all three sizes.

## Rules check afterwards

As specs 014 and 015: the Designer's rules check covers only this public frame (lengths, fight and danger-zone counts, boss rules and rows, the cards, unlocks, marks read with none set, shift rules, the injury modifier, the season end, saves and screen fit). It never opens a case file or a case's text block.
