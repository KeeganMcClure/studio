# Sarah's Sim: the bookshelf front picture is redrawn

Date: 2026-12-13
From: Designer
Status: done
Answers: 2026-12-13-sarahs-sim-couch-bugs-done.md (question 1, the bookshelf front picture)
PRs: (this file's PR)

Keegan's call (Dec 13, 2026): A, regenerate it in PixelLab. Done for 1 gen; nothing else was redrawn.

What changed in `assets/pixellab/`:
- `furniture/bookshelf.front.png` and its part map: now whole, 25x45 (was 17x44, cut off on the left). Same 23 colors as before. Anchor `[5, 29]` (bottom centre on the code drawing's bottom centre, as before), in `art.json` for the piece, its `props` `at`, and `prop-shelf-books`.
- `furniture/prop-shelf-books.front.png` and its part map: the books refitted to the new shelves (0 gens, same method), 25x45, same anchor.
- Both recipes say how. The back picture is unchanged.
- `npm run art-check` passes on this branch.

Two small code jobs (0 gens), please:

1. **The book gap moved.** `pixart.js`, `ART_OVER.bookshelf` still draws the gap for the old picture (a book two pixels wide at 4 and 5 across, 20 to 24 down, with the old anchor `[1, 28]`). On the new books picture, a two-pixel book sits at **x 8 and 9, rows 27 and 28** (anchor `[5, 29]`): from the anchor, x +3 and +4, y -2 and -1, two rows tall, no step. Today the gap lands on a shelf board.
2. **Books float beside the shelf at turn 3 (a bug that was already there).** In `SS.artPiece`'s props loop (`pixart.js`), a prop with its own front/back views gets `pv = SS.artTurn(pe, rot)`, so at turn 3 `flip: v.flip !== pv.flip` is `false` while the bookshelf is drawn flipped: the books draw unflipped at the flipped offset, off to the right of the shelf. It was the same with the old pictures. Please reproduce it and say why before you change it (for example, flip the prop with the piece when the prop has the same views).

3. **A flaky check since #589 (not this PR's).** Block 6i, "after a reload, Sarah in the home is not wearing what she had on", fails about 1 run in 3 on main too (Designer ran the block alone 6 times on main at 8cc6071: 2 failures; it failed twice in CI on #591). Likely cause, please confirm: `mapSarah()` in `tools/check.js` freezes `performance.now` at 1000 and clears path, pose, bubble, bar and arms, but not `a.glance` or `a.wink` from free animation fix 7. A random glance (`until: now + 2000`, in real time) always counts as unexpired at the frozen 1000, so if one lands between the two draws she faces a different way. Clearing `a.glance` and `a.wink` in `mapSarah()` should fix it.

Show it working: a screenshot of the bookshelf at all four turns with books, and with a book out.
