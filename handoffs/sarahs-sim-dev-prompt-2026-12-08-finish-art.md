# Sarah's Sim: Developer prompt, Dec 8, 2026: switch on the last art before Christmas

Written by the Game Designer from spec 012 (parts D, G and H), the bible (Winding down, Cats, Art made with PixelLab), spec 006 part D and the code on `main`. The art is in studio PR #515. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). The job: switch on every picture from studio PR #515 and build Wind down together now that its props exist. Open one PR and merge it once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release. Finish before the Dec 19 feature freeze.

**Before you start**
- Pull `main` (PR #515 must be merged). Read `specs/012-pixellab-art-pipeline.md` (parts D, G and H), the bible's Cats, Winding down and Art made with PixelLab sections, `specs/006-life-mode.md` part D, the top of `changelog.md` and `games/sarahs-sim/src/CLAUDE.md`.
- If an earlier Dec 8 prompt (bug round, groups, last poses, Sarah head) isn't done yet, finish those first; skip anything here that's already built.
- Art file rule (PR #475): pictures and part maps stay palette PNGs. Never change a picture's own pixels.
- Each new picture has a `<id>.recipe.md` and an `art.json` entry (approved 2026-12-08). `art-check` passes on the branch.

## Job 1: switch the cats on

`SS.catArtMissing()` now returns `[]`. The last 15 pictures are the Santa hat, party hat and the other cat's party-hat color on the flop and the box, and Ralph's bowtie on the curl, flop and box (`assets/pixellab/cats/`). Each one is the approved bare pose with the hat or bowtie painted on, so it lines up with the bare picture pixel for pixel.
- Add the cats to the switch-on list and run spec 012 part H on them.
- Ralph's dressed flop is one frame (`side`, no `frames`). The game only uses frame 0 for a dressed flop, so keep his wiggle for the bare flop only.
- Still code by design (`pixart.js` comment): a hat on the curl, and Ralph with a hat and the bowtie together.
- Test: both birthdays (party hats in both colors), Christmas (Santa hats), Ralph's bowtie moment, every pose. No half-picture cat, no code cat while pictures load.

## Job 2: switch on 45 catalog pieces

These now have pictures in `assets/pixellab/furniture/`. Run part H on each group and switch it on.

1. **Ours paintings and crafts (17):** `painting-cats`, `painting-sunset`, `painting-tulips`, `painting-rowhouse`, `painting-sea`, `painting-hearts` (part `frame`), and `pressed-flowers`, `shell-frame`, `flower-crown`, `painted-eggs`, `paper-tulips`, `wind-chime`, `painted-pots`, `leaf-wreath`, `carved-pumpkin`, `acorn-bowl`, `leaf-garland` (all fixed, like their code drawings).
2. **Challenge ribbons (14):** `ribbon-1` to `ribbon-14`. One drawing, with each rosette baked in its challenge's color from the code's `RIB` list. Part `frame` takes the frame swatch.
3. **Curiosity cabinet set (4):** `curio-cabinet`, `star-reading-table`, `brass-microscope`, `moon-hanging`.
4. **Story set pieces (4):** `kitchen-clock`, `toddler-bed`, `lava-lamp`, `baby-swing`.
5. **Yard (4) and holidays (2):** `picket-fence`, `board-fence`, `iron-railing`, `garden-gate`; `party-streamers`, `paper-bats`.

That's 45 ids in all (the 14 ribbons share one drawing, so 32 different drawings).

Notes:
- **Props** (spec 012: pictures are prop-free, props are their own pictures, `art.json` `props` with `at` points):
  - `curio-cabinet` → `prop-curio-specimens`, front only, as in the code (`M.vis('+v')`).
  - `star-reading-table` → `prop-reading-things` (front and back).
  - `baby-swing` → `prop-swing-stars` (front and back).
  - `toddler-bed` → the code's teddy on the pillow is now the approved `prop-plush-bunny` (front and back).
  - Check that props on and off both look right.
- **Effects still to add** (part G: they stay code until then):
  - `kitchen-clock` `tick`: the picture has no hands. Draw the code's hands at the face's center, so it shows the real time, like `wall-clock`.
  - `lava-lamp` `glow`: the code's glow and lava drift over the picture, measured on it.
  - `baby-swing` `sway`: the gentle swing, with its fixed line at the top bar, like the plants' `sway`.
- **The reading table has no wood part.** The long cloth hides the wood, so the picture only has `cloth`. In picture mode, the wood swatch and paint have nothing to color. Hide `wood` in its paint list when the picture draws, the same way a part that a view doesn't show is handled. Don't redraw it in code.
- **Fences** run down to the right along the tile's back edge at both turns, like the code fences. Check them along all four yard edges, and the gate opening.
- **Stays code, on purpose:**
  - `season-garland`: its beads change color every season, so a picture can't match.
  - `pride-flag`: held by Keegan.
  - The neighbors and Biscuit: January.

## Job 3: build Wind down together

The bible (Winding down) and spec 006 part D. Until now, the button was hidden because nothing had pictures (bug round, Job 3 item 4). The props now exist (kind `prop`, anchor bottom center, all fixed):
- `prop-joint` (4 × 3): held in a hand, or resting on the coffee table or an ashtray spot.
- `prop-brownie-plate` (one brownie) and `prop-brownies` (two stacked): on a table, or one held.
- `prop-bong` (7 × 13): a **stand-in** generic glass piece. Keegan's own bong is still waiting on his reference photo (bible To do). When that photo comes, the art thread swaps the picture under the same id, so build against the id and nothing else changes.

Build it as the spec says:
- In Keegan's bubble, show **Wind down together** and stop hiding it.
- Its button icon is a pot leaf, drawn in code: see `handoffs/sarahs-sim-dev-note-2026-12-08-wind-down-icon.md` (Keegan, Dec 8).
- Sarah and Keegan sit together on the couch, or on the bed if there's no couch. They pick the joint, the bong or a brownie.
- The prop shows in a hand or on the nearest table.
- It fills fun and lowers hunger a little (the munchies). It's played light and giggly, and it never makes anything go wrong.
- Smoke wisps stay code, like the steam effect.
- No brands or strain names.
- Unlock the memory book moment `wind-down` ("Winding down together"). Then remove `wind-down` from the unearnable-moment list's allowed entries (bug round, Job 4 item 5).
- Changelog: say the bong is a stand-in until Keegan's photo.

## Checks

- Run `npm run check` in `games/sarahs-sim/src/`. It must stay green, including `art-check` with every new piece switched on: the 10% size rule, recolor, patterns on `fab` parts, 4 turns, and props on and off.
- `?art=code` looks exactly as before.
- Walk the Ours tab, the challenge rewards wall, Tym's story set (Curiosity cabinet), the sleepover and little-family sets, the yard fences, New Year and Halloween in default mode. Then do one Wind down with each prop.

In the changelog, add a dated entry: what was switched on, what stays code and why, and that the bong is a stand-in. Tick the To do lines this closes, with a `Done` line under each.
