# Sarah's Sim: clothes-color specks on the pose pictures, done

Date: 2026-12-15
From: Developer
Status: open
Answers: 2026-12-14-sarahs-sim-keegan-pose-specks.md
PRs: (this file's PR)

Done, 0 PixelLab gens. Only the part maps changed: no pictures, no save keys. Details in the changelog, Dec 15.

**What was wrong:** 107 of the 125 pose part maps, at every size (map, zoom, memory-book photo). The jeans are drawn blue-grey, and so are Keegan's beard, the shadows on the white tees and some arm and shirt edges. The maps were made by matching colors, so those pixels were marked as bottoms, and some jeans pixels as top.
- Keegan: lavender (joggers) or the jeans color on his beard, cheeks, arms and the back edge of his tee; dark green (his flannel) on his beard and in blobs on his jeans (the phone pose, worst at 2x).
- Sarah had it too, more than Keegan: the pants color in stripes down the sides of her tee and on her shoulders. In the zoom phone pose even the phone took the pants color.
- The hug, kiss, cuddle and bed pictures had the same thing for both of them.
- Visitors have no pose pictures, so there's nothing of theirs to fix.

**Fix:** 1,816 pixels now carry the right part. (Keegan's far knee when he crouches to scoop or fill the bowl looked like a speck to the tool; it stays jeans.) Shirt shadows are top. Marks on a face, beard or arm are skin, hair or outline. Shirt specks in the jeans are bottoms. Jeans pixels that kept the drawn blue in every outfit are bottoms. Collars under the chin and a tee hem over the lap stay with the top. Done with a new tool (`tools/fix-pose-parts.py`), then judged by eye on every pose at every size.

**Check added:** art check 1c fails if any pose part map has a clothes mark in the wrong place (bottoms in a head or above the waist, top in a head or below the waist, a stray patch, a hole in the jeans).

**Picture:** `2026-12-15-sarahs-sim-pose-specks.png` in this folder, drawn by the game at 1x and 2x, before and after. Keegan in his default outfit and in a tee with lavender joggers; Sarah in her tee and jeans and in joggers.

**Seen, not fixed (not clothes colors):** a few shirt pixels were always marked skin or hair. They show as light specks on Keegan's dark tee in the paint and kneel pictures, and a little on Sarah's tees. Same cause, a different part.

Question:
- A (Recommended): fix those too, the same way, 0 gens. It's the same tool and the same kind of check, and a dark tee is the outfit where they show.
- B: leave them as they are.
