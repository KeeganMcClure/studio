# Sarah's Sim: room likes count the right pieces

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's call, Dec 13, 2026. In a gig ("A kid's reading nook with a fun rug"), a club armchair didn't tick "soft things". The armchair does count. The `soft` like in `src/gig.js` (LIKES) needs **two** pieces with a `fab` part, and the chip never says so. Keegan picked: keep two, and the tag says so. A check of all 295 pieces on main also found pieces that count for the wrong like. 0 PixelLab gens. Merges by Dec 19.

## Job 1: "2 soft things"

- The `soft` like's label becomes **2 soft things**.
- While only one soft piece is in the room, the chip shows **1/2** (for example "soft things 1/2"), so she knows it's halfway. At 2 or more it ticks as now.
- Same label in the gig card, the banner, the hand-in "I was hoping for ..." line and challenges.

## Job 2: fix which pieces count

Keep the rules as they are, and add a small per-piece list (for example `likesAdd` / `likesNot` on a catalog entry, or one table in `gig.js`) that the like tests check first. Challenges use the same tests (`SS.GIG_LIKES`), so they get the fix too.

| Like | Stops counting | Starts counting |
|---|---|---|
| soft | floor-lamp, table-lamp, ring-lamp (shade), kitchen-stool, desk-chair, dining-chair, mood-board, pet-stairs, cat-tree, cat-tree-big, dress-form, family-christmas-tree, baby-swing | sheepskin, braided-rug, cat-tapestry, blanket-basket, felt-ornaments, crochet-bouquet, cloud-mobile |
| art | mirror, silver-mirror, gothic-mirror, wall-clock, kitchen-clock, curtains, blackout-curtains, mounted-tv, floating-shelf, open-shelves, mug-shelf, ornament-shelf, window-plants-shelf, string-lights, party-lights, star-lights, holiday-garland, pothos-shelf, hanging-plant, kitchen-hanging-planter, herb-rail | easel, studio-easel, picture-frame |
| plants | (none) | vase-of-flowers, vase-tulips, vase-daffodils, vase-sunflowers, vase-roses, vase-mums, vase-poinsettia, poinsettia, shamrock-pot, tulip-pot, window-plants-shelf, flower-cart, rose-bouquet, herb-rail |
| seating ("a comfy seat") | kitchen-stool, dining-chair, desk-chair, sewing-table, drafting-table | (none) |

Books, rug, little table, soft light, warm colors and cool colors stay as they are.

Ids are from the catalog on main, Dec 13. If one has moved or been renamed, match it by its name and say so in the changelog.

## Done when

- A test places one club armchair in the reading-nook gig: soft shows 1/2. Add a throw pillow: it ticks.
- A test places only a vase of flowers: plants ticks. Only a mirror: art doesn't.
- `npm run check` passes. Tick the bible To do "Room likes count the right pieces" with a Done line, set this file to done.
