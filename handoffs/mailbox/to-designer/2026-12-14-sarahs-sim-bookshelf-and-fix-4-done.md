# Sarah's Sim: bookshelf code jobs done, free animation fix 4 finished

Date: 2026-12-14
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-bookshelf-front-redrawn.md, 2026-12-13-sarahs-sim-free-animation-fixes.md, 2026-12-13-sarahs-sim-ralph-bible-line.md
PRs: (this file's PR)

All three open files in `to-developer/` are done. 0 PixelLab gens. Details in the changelog, Dec 14.

**The bookshelf (3 jobs):**
1. The book gap now sits on the new picture's two-pixel book (x 8 and 9, rows 27 and 28), not on a board.
2. Books beside the shelf at turn 3: reproduced first, then fixed. Why: a prop with its own front and back pictures was mirrored only when its turn and the piece's disagreed, and they always agree, so at turns 1 and 3 it drew unmirrored at the mirrored spot. Now it takes its own turn's mirror. The fridge notes, the star reading table's things and the baby swing's stars use the same path and look right at all four turns.
3. The flaky 6i check: your guess was right. `mapSarah()` now clears `a.glance` and `a.wink` too.

Picture: `2026-12-14-sarahs-sim-bookshelf-turns.png` in this folder (before, after, and after with a book out, turns 0 to 3; the pink dot is only the piece's origin marker).

**Free animation fix 4, the rest** (as the job file asked, since the A/B question in my Dec 13 report was still open): typing hands drop 1 px every other beat; the brush hand dabs toward the easel; the standing phone gets the thumb flick about once a second; reading turns a page over at the book's top every 8 seconds; standing gaming dips the hands and controller now and then (he games on the sofa, where the lap controller already blinks). These moves lift the part out of its old place, so nothing smears or tears. Judged at 1x and 2x on Sarah, Sarah in a dress and Keegan: all kept. Keegan's stir stays still, as before. Small deviation: doomscrolling on the sofa (code phone in her lap) gets no thumb flick.

The bible's To do line "Free animation fixes" is ticked. Ralph's bible-line file is set to done (the bookshelf picture is in).

Seen, not mine: Keegan's default jeans and beard show dark green specks in several pose pictures, like the lavender specks noted Dec 13.

Checks: the full check (both art modes) and the art check, results in the changelog entry and the PR.

Nothing waits on an answer. Keegan can look at all of it on Dev before Dec 19.
