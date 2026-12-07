# Louie and Ralph: PixelLab art (batch 2)

Made Dec 6, 2026 for the PixelLab redo (bible, Art, Art made with PixelLab; `pixellab-art-plan.md`, Batch 2). Keegan approved the base look (`mockups/pixellab-cats-base-v1.png`) on Dec 6; the moves and hats follow it, per Keegan's call to continue without more approvals.

Review sheets: `mockups/pixellab-cats-base-v1.png`, `mockups/pixellab-cats-moves-v1.png`, `mockups/pixellab-cats-hats-v1.png`.

## Format (spec 012)

- Files follow spec 012 (studio PR #416): `<id>.<view>.png`, a same-size `<id>.<view>.parts.png`, a `<id>.recipe.md` per id, and an entry per id in `../art.json` (kind `cat` or `cat-extra`, anchor, approved date).
- Cats are never recolored, so every part map is all `#000000` (fixed).
- Views: `front` (facing you: sit, box, lick), `side` (facing right; the game flips it to face left, as today) and `top` (the curled nap, seen from a little above). There are no back views, because the game never shows the cats from behind.
- **Frames (not named in spec 012):** moves that animate are `<id>.<view>.f0.png` to `.f4.png`. In `art.json`, `frames` is the count and `loop` the first and last frame of the loop (frame 0 is the start pose; 1 to 4 loop).
- **Eye points** for the code blinks aren't in `art.json` yet: at this size they are 1 or 2 pixels, so the Developer measures them (spec 012, Who writes what).
- **Anchor:** the middle of the feet on the bottom row, to line up with the code cat's foot point.

## Size

- At the game's own size (settled Dec 6, art plan, studio PR #415). Louie's pictures are 22 × 22, Ralph's 26 × 26. Louie sits about 14 × 19 px and Ralph about 20 × 23 px, close to the code cats today (19 × 20 and 21 × 22), so Ralph stays clearly bigger.
- They were drawn at 2× (64 × 64) and shrunk with PixelLab's `resize` in two steps (64 to 32, then to 22 or 26). The 2× drawings stay in the Game Designer project files, in case a bigger view of the cats is ever wanted.
- The loose pieces (`cat-*`) are 16 × 16.

## What's here

| Move | Ids (`<cat>` is `louie` or `ralph`) | Replaces today's code |
| --- | --- | --- |
| Sit, facing you | `<cat>-sit` | `LSIT`, `RSIT` |
| Loaf (naps on things, Ralph hungry) | `<cat>-loaf` | `LLOAF`, `ralphLoaf` |
| Curled nap | `<cat>-curl` | `LCURL` (Ralph had none; he gets a real curl) |
| Walk | `<cat>-walk` (5 frames) | the loaf plus foot ticks |
| Eat (bowl, treats) | `<cat>-eat` (5 frames) | none |
| Play | `louie-play` (5 frames), `ralph-play` | swapping sit and loaf |
| Flop | `louie-flop`, `ralph-flop` (5 frames, his goofy wiggle) | none |
| Side sit (tub edge, window, ledge) | `<cat>-sitside` | none |
| In a box | `<cat>-box` | none |
| Treat lick | `<cat>-lick` (5 frames) | the lick pixel in `catPose` |
| Ralph's bowtie | `ralph-bow-sit`, `-loaf`, `-sitside`, `ralph-bow-walk` (5 frames) | `bowSprite` |
| Santa hat | `<cat>-santa-sit`, `-loaf`, `-sitside`, `<cat>-santa-walk` (5 frames) | `o.hat` Santa |
| Party hat | `<cat>-party-sit`, `-loaf`, `-sitside`, `<cat>-party-walk` (5 frames) | `o.hat` pink/green (Louie pink, Ralph green as drawn) |
| Loose pieces | `cat-bowtie`, `cat-santa-hat`, `cat-party-hat` | for poses with no dressed version (curl, eat, flop, box); the party hat is white so the game can tint it |

Kept in code, as the art plan says: blinks and slow blinks, the happy shut eyes and lean when petted, purr lines, shadows, z's and bubbles. The feather wand, the bowl and the box stay their own pieces.

## How they were made

- Base look: `generate-image-v2`, 64 × 64 canvas (16 tries for 10 generations), `no_background: true`, seed 11. `reference_images`: the game's sit sprite at 2× and the `louie-v1` / `ralph-v1` portrait. Description: the cat notes from Keegan's photos (grey-and-white bicolor with a white blaze and sleepy yellow-green eyes; big round orange tabby with white socks, blaze and ringed tail) plus "cozy pixel art for a cute life-sim game: comfy and cute but not overly cartoony, natural proportions like a real cat, soft shading, light from the upper left, thin dark warm outline". Picks: try 0 of each (jobs `a2eca975-cd23-42a7-9781-7b368c5d4e62`, `15d16e60-c1d4-4a1d-b7c4-6749795ea1f4`).
- Single poses (loaf, curl, eat, play, flop, side sit, box, walk start): `generate-image-v2`, 64 × 64, the approved base as the only `reference_images` entry ("this exact cat, only the pose and view change"), the pose in words, one best pick of 16.
- Moving frames (walk, eat, play, flop, lick, dressed walks): `animate-with-text-v3` from the picked pose, 4 frames, seed 5 (1 generation each).
- Dressed versions: `edit-images-v2`, `edit_with_text`, the four poses together ("add a small red bowtie with a tiny silver bell", "add a small red Santa hat", "add a small cone party hat"), seed 3.
- Loose pieces: `generate-image-v2`, 32 × 32, the dressed sit as reference, seed 8.
- Clean-up: specks of 6 pixels or fewer were removed, and the toy PixelLab drew beside Ralph's play pose was cut away.
- Shrinking: PixelLab `resize`, 64 → 32 → 22 (Louie) or 26 (Ralph), loose pieces 32 → 16 (1 gen per step).
- About 475 generations in all.

## Dec 7, 2026: lower walks and curls, party hats in both colors

- The game's check found the walk and curl pictures more than 10% taller than the code cats (the walk held its tail up). The walks are redrawn low, tail straight back (all five frames, plus the Santa, party and bowtie walks). Walk frames are 24 × 24 (Louie) and 28 × 28 (Ralph), shrunk from 64 in one `resize` step, so a walking cat is about as long as the code walk: Louie about 22 × 11 px, Ralph about 26 × 18 px. The curls lost one row (Louie) or two (Ralph) from the middle, 0 gens.
- Party hats now come in both colors for each cat, since both cats wear pink on Sarah's birthday and green on Keegan's: `louie-party-green-<pose>` and `ralph-party-pink-<pose>` (sit, loaf, sitside, walk) join `louie-party-<pose>` (pink) and `ralph-party-<pose>` (green). The new colors are the old hats recolored (0 gens).
- Still drawn in code: hats on the curl, and Ralph in a hat and his bowtie together.
