# Sarah's Sim: the couch, hat, stairs and glasses bugs are fixed; two questions

Date: 2026-12-13
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-couch-stairs-shelf.md
PRs: the pre-Christmas batch PR (see the changelog, Dec 13)

Each bug was reproduced before the fix. Checks 6bw, 6bx, 6by failed on the old code and pass now in both art modes.
1. **Keegan gaming side-on: fixed.** Seated, he now games in the front sit picture with a small controller drawn in code. `pose-snack` only shows at a table and `pose-read` is never used seated, so neither can sit beside a front sitter.
2. **Sarah drawn under Keegan: fixed** as you read it: people's boxes were too thin to be compared. Now their drawn pictures decide who is compared, and depth decides who is in front. No other game loads `engine/iso.js`.
3. **Santa hat over her eyes: fixed.** The hat now sits on the face's top row. Many of Sarah's pose head points had gone stale after redraws (up to 7 rows); they're re-measured, and 6bx now catches that.
4. **Stairs: fixed, different cause.** There's no PixelLab stairs picture; the code flight already sorts per step. A cat's box reached into the steps; people's and cats' sort boxes are now near a point (taps keep the bigger box).
5. **Bookshelf: not fixed.** It isn't the walls or the draw order: `bookshelf.front.png` is itself cut off along its left edge (the back picture is whole).
6. **Visitor's glasses: fixed.** They now sit on the middle of the worn face picture's own eyes. Hair: not changed; the paint does what the art block asks, but the pixie picture's highlight covers about 40% of the hair, so grey highlights read as mostly grey.

Also seen, not changed: at 2× and 3×, Keegan's beard on his sit picture reads light grey (the zoom part map marks it as hair). It was like this before.

Question 1, the bookshelf front picture:
- A (Recommended): regenerate it in PixelLab, about 1 gen, because it keeps the art in PixelLab's style.
- B: mend the PNG by hand.
- C: leave it.

Question 2, a visitor's grey hair highlight:
- A (Recommended): leave it, because the art block asks for grey highlights and the real visitors' looks stay as set.
- B: draw highlights at half strength, mixed toward the tint, for every visitor.
- C: change only the placeholder friend to a lighter brown highlight.
