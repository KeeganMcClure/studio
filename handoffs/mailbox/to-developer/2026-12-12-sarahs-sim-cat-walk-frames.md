# Sarah's Sim: cats walk with all their frames

Date: 2026-12-12
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's call, Dec 12, 2026: the cats should walk with every walk frame they already have. 0 PixelLab gens: the pictures are already in.

What's wrong now: every cat walk picture in the art list has 5 frames, `f0` to `f4`, with `"loop": [1, 4]` (`louie-walk`, `ralph-walk`, `ralph-bow-walk`, the Santa and party walks, `louie-party-green-walk`, `ralph-party-pink-walk`). The game only shows two of them. `CAT_POSE` in `src/pixart.js` maps `walk1` to frame 1 and `walk2` to frame 3, and `src/agents.js` switches between those two on the walk beat, so the cats seem to hop.

The job:

1. When a cat walks, play the loop frames in order (`f1, f2, f3, f4`, then back to `f1`), one per walk beat, the way the legs already step by distance in `agents.js`. `f0` is the frame to start from and stop on, if it reads better than snapping to the stand pose. Your call; say which in the changelog.
2. The same goes for the zoom pictures (`<id>.zoom.side.f0` to `f4`, spec 015) and for any other place a cat walks (the chores in `src/chores.js` use `walk1`/`walk2` too).
3. A cat with no walk picture for what it's wearing still draws in code, as now, so nothing is ever dropped.
4. Check it: a cat walking across a room at 1x, 2x and 3x, bare, in the Santa hat, in both party hats, and Ralph in his bowtie. Paste what you saw in the changelog.

Merges by Dec 19 with the other pre-Christmas work. People walks are not part of this job: Keegan is getting a quote for a January pilot.
