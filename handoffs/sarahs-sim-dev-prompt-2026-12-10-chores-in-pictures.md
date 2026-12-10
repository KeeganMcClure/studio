# Sarah's Sim: Developer prompt, Dec 10, 2026: the chores switch to their pictures

Written by the Game Designer for Keegan, after Keegan saw that **Do the dishes** still shows the old code art. Code read on `main` at 194944e. Sources: `assets/pixellab/minigames/README.md` (Chores), spec 012 (a thing converts whole or stays code; part G), spec 005 part D (the eight chores), `chores.js`, `cooking.js` (`SS.cookArtMissing`, `SS.cookArtOn`, `pic`). Copy everything below the line into the Developer. No new PixelLab gens: every picture this needs is already in the repo.

## What the audit found (for Keegan)

- Every picture in `art.json` is switched on except the ones held on purpose (list at the end).
- **The chores are the one thing still in code.** The 28 chore pictures drawn Dec 6 (sink, plates, sponge, suds, mower, vacuum, rake, leaves, shovel, snow, weeds, watering can, laundry) were never added to `art.json`, and `chores.js` never asks for a picture. Only `laundry-basket` is listed, because the furniture uses it.
- Cooking is in pictures (checked: `SS.cookArtMissing()` is empty once its pictures decode). It can show its code drawing for a moment the first time it opens, before the pictures decode (Job 2).
- No earlier Dev prompt asks for the chores to switch. The post-switch sweep only plays them, and "chores show no people" stays accepted.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Two jobs, in order, both before the **Dec 19** freeze so the Dec 20 to 22 phone test covers them. It can run alongside the Dec 10 try-on and UX prompt; if both are open, finish that one's first check (the flaky sweep check) first.

Read first: `assets/pixellab/minigames/README.md`, spec 012 parts A and G, spec 005 part D, the top of `changelog.md`. Test at 430 × 932 at ratio 3 first, then 375 × 667 and 320 × 480, by tap only. If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: the eight chores in pictures

**Now:** `chores.js` draws every chore in code (`DRAW`, `ICON`, `mower`, `vacuum`, the dishes' sink and plates, the laundry pieces). The pictures are in `assets/pixellab/minigames/` with recipes, but 28 of them have no `art.json` entry.

1. **List them** in `art.json` as `kind: "minigame"` (so `pixart.js` switches them on with cooking's), anchor bottom centre as each recipe says, `approved: true` (Keegan approved the look Dec 6, look test v1):
   - Mow: `lawn-mower`. Weed: `weed`, `weed-pulled`. Water: `watering-can`. Rake: `garden-rake`, `leaf-orange`, `leaf-red`, `leaf-yellow`, `leaf-brown`, `leaf-pile`. Shovel: `snow-shovel`, `snow-pile`.
   - Dishes: `sink`, `plate-dirty`, `plate-clean`, `plate-stack`, `sponge`, `suds`. Vacuum: `vacuum`, `dust-bunny`. Laundry: `shirt-flat`, `shirt-folded`, `jeans-flat`, `jeans-folded`, `towel-flat`, `towel-folded`, `sweater-flat`, `sweater-folded` (plus the listed `laundry-basket`).
2. **Switch over whole, like cooking.** Add `SS.choreArtMissing()` / `SS.choreArtOn()` the way `cooking.js` does: the chores use pictures only when every piece above is on and decoded; otherwise the whole set stays code. `?art=code` keeps the code chores.
3. **Where each goes** (whole-number scale only, 2x unless it doesn't fit; 1x where noted):
   - **Mow:** `lawn-mower` in place of `mower()`, flipped to the way it's pushed.
   - **Weed:** each weed is `weed`; a tugged weed wobbles as now; a pulled one flies off as `weed-pulled`. The beds stay code.
   - **Water:** `watering-can` in place of `ICON.water`; the falling drops stay code. The plants already draw through `SS.drawPlantAt`.
   - **Rake:** each leaf is one of the four leaf pictures (keep each leaf's color: orange, red, yellow, brown, 1x), the pile grows as `leaf-pile` (1x, then 2x past half the leaves, or the closest whole-number step that fits), the rake is `garden-rake`. Louie's jump into the pile stays.
   - **Shovel:** `snow-shovel` in place of `ICON.shovel`; the snow piles at the path's edges are `snow-pile`, growing in whole-number steps the same way. The snow on the ground, the path and the back door stay code.
   - **Dishes:** the counter background stays code (like cooking's tiled wall); `sink` sits in it, centred, behind the plate. The plate being scrubbed is `plate-clean` at 2x with the code grime spots over it, fading as now (the spots are what she scrubs, so they stay code). Recommended over swapping `plate-dirty` to `plate-clean`: the dirt fades spot by spot instead of jumping. Use `plate-dirty` as the plate's first frame before she touches it, if it looks right. `sponge` follows her finger while she scrubs, `suds` replace the code bubbles, and the rinsed stack is `plate-stack` (1x per plate added, wobble as now; if it can't grow plate by plate, draw `plate-clean` 1x per plate stacked).
   - **Vacuum:** `vacuum` in place of `vacuum()`; each dust spot is `dust-bunny` (1x). The room stays code. Ralph walks off as now.
   - **Laundry:** the basket is `laundry-basket`. Each item (shirt, pants = jeans, towel, sweater) is its `-flat` picture at 2x on the first step and its `-folded` picture on the last; for the middle "fold in half" step, draw the flat picture's bottom half with its top half flipped down over it (a real fold, no stretching). The stack on the right is the `-folded` pictures at 1x. The code `COLS` colors go: the pictures have their own colors (all-fixed part maps). Louie in the basket stays.
4. **Optional, 0 gens:** `minigames/extras/` has a `dish-rack`, `dish-soap`, `dish-towel` and `soapy-sponge`. If the counter looks empty, add the soap and towel beside the sink as decor (give them `art.json` entries with a bottom-centre anchor). Skip if it crowds the plate or the tap area.
5. **Keep everything the chores do now:** the touch controls and tap areas, the progress bar, pay and replays, Done early, the cats' moments (Ralph leaving the mower and the vacuum, Louie in the pile and the basket), the sparkle on the home, the Sandbox list, both seasons' chores. The tap areas follow the game's positions, not the pictures' sizes; if a picture is bigger than the old drawing, keep the old tap area or make it larger, never smaller.
6. **Checks:** extend the `chores (spec 005 D)` check so it plays all eight with pictures on and fails if any chore piece draws in code while `SS.choreArtOn()` is true, and once with `?art=code`. Add the 28 ids to the art check's list (decode, anchor, 10% size rule).

## Job 2: no code flash when cooking or a chore opens

**Now:** pictures decode the first time they're drawn (the Dec 7 memory fix). `SS.cookArtOn()` is false until every cooking picture has decoded, so the recipe card and the first frames can show the code drawing, then jump to pictures.

- When the recipe list opens, start decoding the plated dishes on the page; when a dish is picked, its ingredients, the pan, board and knife. When a chore opens, its pieces only. Same idea as the Style warm-up (Dec 9 sweep, part A), not the whole minigame set.
- While they decode, show the screen without the pieces (or hold the open by up to a second), never the code drawing. If a picture fails, the whole set falls back to code as now.
- Check: with lazy decoding, open three recipes and all eight chores from a fresh load; fail on any code frame.

## Held on purpose (not bugs; don't switch on)

- `season-garland` (its beads change color every season) and the pride flag (held by Keegan).
- The neighbors and Biscuit (January).
- `sage-bucket-hat` (Keegan: keep it hidden, Dec 10).
- `cat-bowtie`, `cat-party-hat`, `cat-santa-hat`: the loose hat pictures. The cats use the posed pictures; a hat on the curl, and Ralph with a hat and the bowtie together, stay code.
- The other `minigames/extras/` pieces (toaster, blender, teapot and the rest): spare, nothing uses them.
- Chores show no people.
- The 18 story-set recolors (mug shelf, toy chest and the rest) have no entries of their own: they draw as their base piece's picture, recolored (`SS.ART.alias` in `stories.js`). That's working.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes.
- A dated `changelog.md` entry: what switched, anything kept in code and why, and what you couldn't test (the real iPhone).
- Tick only a To do line this closes in full. "PixelLab redo" still waits on the season garland, the pride flag, the neighbors and Biscuit.
- Update `minigames/README.md`: the chores are in `art.json` and switched on.
