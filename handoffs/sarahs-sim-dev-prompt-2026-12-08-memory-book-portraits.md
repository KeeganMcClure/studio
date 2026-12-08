# Sarah's Sim: Developer prompt, Dec 8, 2026: memory book portraits

Written by the Game Designer from spec 007 (part A, Portrait photos), the bible's Memory book section and the code on `main`. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There's one job: memory book moments about people show detailed portraits instead of the tiny room shot. Open one PR and merge it once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release. Do it after the Dec 8 bug round and before the Dec 19 feature freeze.

**Before you start**
- Pull `main`. Read `specs/007-memory-book-and-notes.md` part A, Portrait photos (the moment table is there), the bible's Memory book section, `specs/012-pixellab-art-pipeline.md` parts D and H, the top of `changelog.md` and `games/sarahs-sim/src/CLAUDE.md`.
- Look at `mockups/memory-book-photos-v2.png`. Option **B** is the target, and its middle phone is the look to match.
- Art file rule (PR #475): pictures and part maps stay palette PNGs. Never change a picture's own pixels, and never scale one in the game.
- Rule: Keegan is never drawn in Sarah's clothes. `SS.herOnly` already blocks them, so keep that true in the new paths.

## 1. The photo-size pose pictures

- Nine entries wait in `assets/pixellab/art-pending.json` under `<pose>@photo`: `pose-cuddle`, `pose-kiss`, `pose-hug`, `pose-bed-pair` (pairs), plus `pose-phone`, `pose-gift`, `pose-stir`, `pose-sit` (bodies `sarah`, `sarah-skirt`, `keegan`) and `pose-game` (`keegan` only).
- The files are `assets/pixellab/people/<pose>[.<body>].photo.front.png`, each with a `.parts.png`. The recipe is `people/pose-photo.recipe.md`.
- Merge each one into its existing art.json pose entry:
  - add `"photo"` to `sizes`;
  - add the anchors (`photo.front` for pairs, `<body>.photo.front` for single poses);
  - teach `tools/art-files.js` and the build the new size.
  - Then delete the `@photo` entries from art-pending.
- The photo size is used only by the memory book, never on the map, so the map's pose lookups must keep asking for `map`.
- Recolor them exactly like the map poses (`SS.artMapPose`'s part keys, from the recipe's `wear`). Pairs use `sarah-top`, `keegan-top`, `sarah-bottoms` and `keegan-bottoms`. Sarah in a dress or skirt uses `sarah-skirt`. `pose-game` has no skirt body, and Sarah never uses it.
- Head points: the photo pictures have none. Their faces are drawn into the picture, so don't put a code face over them.

## 2. Drawing a portrait (`book.js`)

- In `SS.snapshot`, choose the photo by the moment id from the spec's table: a pose picture, a standing portrait, or today's room shot. Keep the cache key per id and size, as now.
- **Backdrop:** `SS.drawRecipe` with the recipe's agents left out and `span` at about `w / 2.2`. Draw it with `filter: blur(2.2px) saturate(.85)`, overscanned 6 px on each side. Then add a warm wash, `rgba(255,236,214,.22)`, and a soft radial edge from `rgba(255,214,160,.18)` in the middle to `rgba(40,20,30,.28)` at the edges.
  - The mockup's script is in the Designer's files, and these numbers are copied from it.
  - Where `ctx.filter` isn't supported, skip the blur rather than fall back.
- **Pose pictures:** centered, feet 8 px above the photo's bottom edge, with a soft dark ellipse (alpha about .25) under them. Two single pictures stand side by side, Sarah on the left, about 2 px apart (game night: Keegan `pose-game` with Sarah `pose-sit`; cooking together: both `pose-stir`).
- **Standing portrait:** `SS.artStyleAt` for each person, in what the recipe says they wore, not today's outfit. Feet about 46 px below the photo's bottom edge, so the frame crops at the waist. Two people stand about 42 px apart, Keegan on the right and 4 px higher; three people stand about 36 px apart.
  - For visitors and made people, use the Style figure the Creator and visitors already draw. Anyone without a Style picture means that moment keeps the room shot.
- **Which person opens the gift:** the birthday person on birthdays; otherwise Sarah.
- `?art=code`: every moment stays a room shot, exactly as today.
- Camera photos (Photos tab) and favorites don't change.

## 3. Checks (`tools/check.js`, `tools/art-check.js`)

- With pictures:
  - fire `cuddle`, `kiss`, `video-call`, `slow-morning`, `game-night`, `cook-first`, `outfit` and `visitor` in Life, and check each one's snapshot isn't a room shot. Use a pixel test, for example that the middle third has no fully dark backdrop pixels;
  - check `louie-nap` and `room-finished` are still room shots;
  - with Sarah in a skirt, `video-call` uses the skirt picture.
- With `?art=code`, every snapshot is a room shot.
- A save from before the change opens, and its `cuddle` page now draws as a portrait. There's no save change.
- art-check: every `photo` file and part map exists, the anchors are inside the picture, and photo pictures are never chosen on the map.
- Save a screenshot at 430 × 932 of the "The two of us" page with the cuddle portrait as `dist/screen-memory-book-portrait-430x932.png`.

## When done

- Tick the bible To do "Memory book portraits" with a `Done <date>:` line, and add a dated changelog entry.
- Leave "More portrait poses" unticked. It waits until after the bug fixes, and the Designer draws those pictures.
