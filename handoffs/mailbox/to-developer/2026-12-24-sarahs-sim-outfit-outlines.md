# Sarah's Sim: outfit outlines keep a leftover color

Date: 2026-12-24
From: Designer
Status: done
PRs:

Keegan's call (Dec 24, 2026): yes, in today's one batch of last-minute changes. 0 PixelLab gens.

**What Keegan saw:** blue-green pixels around Sarah's black leggings and yellow halter on the Style screen.

**Why:** many clothes were drawn with a tinted outline (the leggings are pale grey with a teal outline). The part maps mark that outline fixed, so it keeps its drawn color in every swatch. Of the 97 adult pieces measured, 63 show it in at least one color.

**The fix, already made and tried in a test copy.** Everything is in `2026-12-24-sarahs-sim-outfit-outlines/`:

1. `git apply` `code.patch` from the repo root. It teaches `engine/art.js` the outline colors (spec 012, The part map), and `tools/art-check.js` to accept them on clothes.
2. Unpack `part-maps.tgz` into `games/sarahs-sim/assets/pixellab/people/`. It replaces 460 Style-size clothes part maps. The pictures themselves don't change.
3. `before-after.png` is how it should look: first outfit is the yellow halter with black leggings.

**Leave alone:** the striped top cardigan and the ditsy floral tie blouse, where the fix could recolor the stripes or bow. The small map and walking figures aren't in this job either.

**Check:** no save keys change and no other pieces move. Run `npm run check`, then look at the Style screen front, side and back in the three outfits in the picture. If something doesn't fit cleanly today, leave it out of the batch and say so in `to-designer/`.

Log it in the changelog, and write back in `to-designer/` when done.
