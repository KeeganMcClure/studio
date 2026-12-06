# title-street

Approved by Keegan Dec 6, 2026 (thread "Redraw Sarah's Sim walls and yard in PixelLab"): house D, the street with chimney and neighbors, then sidewalk A.

- Canvas: the whole 240 x 360 title frame, placed at (0, 0). Sky rows are transparent.
- Step 1, rowhouse front: PixelLab generate-image-v2, 116 x 182, no_background false (true erased the bricks), 4 seeds, try D picked. Reference: the code title crop x 62-178, y 80-262. Prompt (in short): a Philadelphia brick rowhouse front at night in winter, warm lit sash windows with pink curtains, a green front door with a wreath, a bay window with a small Christmas tree and two cats, white trim, snow on the cornice, Christmas lights along the cornice; comfy cozy cute pixel art, not overly cartoony.
- Step 2, street: PixelLab inpaint-v3, 240 x 220 canvas (title rows 50-270), house D pasted at (62, 30), mask = both neighbor houses plus a chimney box; seed 7. The prompt asked for matching rowhouse neighbors (an ochre brick house with a lamp post on the left, a plum house with a teal door on the right), snow on roofs, Christmas lights.
- Step 3, sidewalk: PixelLab inpaint-v3, 240 x 180 canvas (title rows 180-360), mask rows 81 and down; 4 seeds, try A (seed 5) picked. Prompt (in short): a snowy grey concrete sidewalk with slab joints and a curb, a warm pool of lamp light, light snow patches.
- Clean-up: sky cut to transparent (the code draws the night sky, stars, moon and snow behind it). Sidewalk rows 81-179 pasted at title rows 261-359 over the street picture.
- Lights: the bulbs are part of the picture. art.json fx lists their pixels so the code can blink them in December and show them unlit the rest of the year.
- Generations: 120 (house + street) + 40 (sidewalk).
- The exact prompts and seeds are kept with the job records in the thread's project files (mockups/gift-life-sim/pixellab-title-*).

## Seasons (spring, summer, fall), approved Dec 6, 2026

- Spring: PixelLab inpaint-v3 (15 gens a pass) on the winter picture with its sky filled in. Pass 1 mask: the roof and cornice snow band, the chimney cap, the stoops, both door wreaths, the bay window with the tree, the sidewalk and the white sill runs (`code-refs/batch6/title/season-mask.png`); prompt: spring night, no snow, wet sidewalk after rain, a potted plant in the bay window, no wreaths. Pass 2 (`spring-mask2.png`): flower boxes under the windows and the leftover stoop snow. Then the winter sky alpha and a clean-up of stray snowflake pixels.
- Summer: inpaint-v3 on spring, mask = the sidewalk and neighbor stoops; prompt: a dry warm sidewalk on a summer evening.
- Fall: inpaint-v3 on summer, mask = sidewalk, stoops and window boxes; prompt: fallen leaves, orange mums, no pumpkins (the code adds pumpkins near Halloween).
- `title-street.winter.png` is the same picture as `title-street.one.png`.
