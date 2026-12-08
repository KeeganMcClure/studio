# Sarah's Sim: Developer prompt, Dec 8, 2026: Sarah's head holes and her hairstyles

Written by the people art thread after Keegan's phone test (Dec 8). The art is fixed on `main` (this PR). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). One PR; merge it once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release.

**Background.** In Style, only the bob bun (`sarah-curls`) fit Sarah's picture head. The other five hairstyles (`pinned`, `bob`, `long-curls`, `ponytail`, `messy-updo`) showed holes on her forehead and right cheek. The holes were in `sarah-head.style.front.png` and `.style.side.png` themselves (Dec 7 face change). Keegan's call: no code-drawn Sarah in the delivered game, so this was fixed in the art.

**What changed in the art (0 generations, see each `.recipe.md`, "Dec 8"):**
- `sarah-head` front and side: the whole bald skull from Dec 6 is back underneath the Dec 7 face; part maps merged to match. Back view unchanged. `sarah-head.map.front` (and walks) remade.
- `bob`, `long-curls`, `ponytail`, `messy-updo`: a few stray teal/blue-grey edge pixels turned into the hair's dark shade; map front/back (and walks) remade. `pinned` unchanged.
- No hairline needed a redraw: on the whole head every style covers it with no gaps.
- Review sheet (Keegan): project files `mockups/gift-life-sim/pixellab-sarah-head-fix-v1.png`.

**Before you start.** Pull `main`. Read `games/sarahs-sim/bible.md` (Art made with PixelLab), `specs/012-pixellab-art-pipeline.md` (parts D, G and H) and the top of `changelog.md`. Art file rule (PR #475): every picture stays a palette PNG; never change a picture's own pixels.

## Job: check Sarah's six hairstyles on her picture head

1. In Style, put each of Sarah's six hairstyles (`sarah-curls`, `pinned`, `bob`, `long-curls`, `ponytail`, `messy-updo`) on her, in front, side and back, at 430 x 932, 375 x 667 and 320 x 480. No background may show through her head or face; no code face draws over the drawn one.
2. Do the same on the map (front and back, standing and both walk steps) and in the action poses that show her hair.
3. Check both art modes: pictures (default) and `?art=code`.
4. Check every hair color and skin shade in the picker: the hair still tints as one color (no teal or blue pixels left at the edges) and the filled skull tints with her skin.
5. If anything still shows a gap, stop and report which hairstyle and view (a screenshot or crop) instead of drawing over it in code.
6. Add a dated `changelog.md` entry ("Sarah's head and hairstyles checked on the fixed art"), and tick any matching Bugs line in `bible.md` with a `Done 2026-12-08:` line.
