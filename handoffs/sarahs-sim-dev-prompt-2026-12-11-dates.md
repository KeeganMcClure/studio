# Sarah's Sim: Developer prompt, Dec 11, 2026: fixes from the Christmas-to-January date test

Written by the Game Designer for Keegan. On Dec 11 the Designer played fresh Life saves of `main` at a4ef44b, `dist/index.html`, in Playwright's iPhone 15 Pro Max profile (America/New_York) with the clock moved between sessions:
- Run A: Dec 24 7 PM → Dec 25 9 AM → Dec 26 10 AM → Dec 27 9 PM
- Run B: first open Dec 27 8 PM → Dec 31 11:30 PM → Jan 1 12:05 AM → Jan 1 10 AM → Jan 7 10 AM
- Run C: first open Dec 25 11 PM → Dec 26 8 AM

There were no page errors. Keegan picked (Dec 11): **all three fixes, now**. The raw states and screenshots are in the project files (`reviews/sarahs-sim-dates-2026-12-11/`). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Three jobs, before the **Dec 19** freeze. **Job 1 comes first and matters most:** it can lose Keegan's Christmas note. It touches the same code as Job 2 of the first-20-minutes prompt (`handoffs/sarahs-sim-dev-prompt-2026-12-11-first-20-minutes.md`, where the note gift is placed); do the two together if that prompt is still open.

Read first: spec 009 (holidays, part B), spec 007 part C (Keegan's notes, the note under the tree), the bible's Saves, and the top of `changelog.md`. Reproduce each problem first and say why it happens. Use the game's clock override or the checks' clock to move the date. If a fix would change a bible rule or a spec, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: an unopened Christmas gift (and Keegan's note) disappears on Dec 26

**Seen (runs A and C):** `SS.applyHolidays` (holidays.js) places the 3 `christmas-gift` pieces with `place(G, 'christmas-gift', …, k)`, so each one gets `dress: 'xmas.2026'`, like the day's decorations. The next time the day changes, it removes every piece whose `dress` isn't today's key, and that includes unopened gifts. In both runs the gifts, including the note gift, were gone on Dec 26. `G.save.treeNoteSet` stays `true` and `SS.book().notes.tree` stays unset, so `SS.treeNoteWaits` (notes.js) never puts the note back. **Keegan's Christmas note is lost for good.** It happens whenever she doesn't open the note gift on Dec 25: if she first opens the game late on Christmas night, if she misses it behind the wall, or if she only opens the plain gifts.

**Fix:**
1. A `christmas-gift` is never day dressing: placed with no `dress`, it stays until she opens it, on any date. Breakfast (`plated-meal`) stays dressing, as now.
2. `treeNoteWaits` checks for the **note itself**, not the flag: if the note isn't in the book and no piece in the home has `note: true`, it puts the note gift back near the tree (or the sofa), at any date from Dec 25 on. `treeNoteSet` becomes a hint at most.
3. **Old saves:** a save whose note gift was already removed (treeNoteSet true, the note not in the book, no note piece) gets the gift back on its next open. No other save change.
4. Plain gifts left unopened after **Jan 6** may go quietly (the Christmas season's end), but never the note gift.
5. **Check:** open Life on Dec 25 without opening any gift, then reopen on Dec 26, Dec 31 and Jan 10: the note gift is there each time, and opening it files the note. Also check a save made the old way (gifts removed, flag set): the note gift comes back.

## Job 2: on a holiday, open on the floor with the day's things

**Seen:** on Christmas Eve at 7 PM the home opened on floor 2, on Christmas at 11 PM on floor 3 (the bedroom, as they were asleep), and on New Year's Eve at 11:30 PM on floor 3. All the stockings, cookies, gifts, streamers and cider are on floor 1, so she saw none of them, and the holiday toast came and went over the wrong floor.

**Fix:** when a holiday's dressing is placed, or Christmas gifts are waiting unopened, the home opens on the **floor holding them**, centred on them (the tree or the dressing), the first time she opens the game that day. After that it opens as now. This generalises Job 4 of the first-20-minutes prompt (which does it for Christmas morning).

## Job 3: midnight on New Year's Eve

**Seen:** the New Year's Eve toast says "Stay up for midnight." At 12:00 nothing happens. The hourly holiday pass then removes the streamers and cider straight away, because Jan 1 isn't their day, so staying up takes the party down. The memory book's `nye` moment fires on any open on Jan 1, so it doesn't need her to stay up.

**Fix:**
1. **The New Year's dressing stays until 6 AM on Jan 1**, then goes as now.
2. **At 12:00 AM Jan 1, if the game is open on the home:** a toast "HAPPY NEW YEAR" with the line "Here's to another year together." (a Designer draft Keegan can change), and fireworks over the street out the windows from 12:00 to 12:30 AM. Reuse the Fourth of July fireworks in `scene.js` (`look.fireworks`). If they're in the same room, Sarah and Keegan do their hug or kiss moment (the private data's `together` moments, where they're on). Otherwise they just cheer.
3. The `nye` moment fires only for the midnight moment (open between 11:59 PM and 12:30 AM). Opening anytime on Jan 1 no longer counts. Old saves that already have it keep it.
4. **Check:** with the clock at 11:58 PM Dec 31 and the game open, the toast and fireworks come at 12:00, and the streamers are still up at 12:30 AM and gone at 6 AM.

## Checks and changelog

- Run `npm run check` in `src/` with the checks named above.
- Changelog entry per job, with the passing check lines. No bible To do line closes with this prompt.
