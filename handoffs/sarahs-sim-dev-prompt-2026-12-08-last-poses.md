# Sarah's Sim: Developer prompt, Dec 8, 2026: switch on the last four pose pictures

Written by the Game Designer from spec 012 (part D, People and poses), the bible's Action poses rules and the code on `main`. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There's one job: switch on four new pose pictures. Open one PR and merge it once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release. Finish it before the Dec 19 feature freeze.

**Before you start**
- Pull `main`. Read `specs/012-pixellab-art-pipeline.md` (parts D, G and H), the bible's Action poses and Art made with PixelLab sections, the top of `changelog.md` and `games/sarahs-sim/src/CLAUDE.md`.
- Art file rule (PR #475): pictures and part maps stay palette PNGs. Never change a picture's own pixels.
- Rule: Keegan is never drawn in Sarah's clothes (dresses, skirts and so on). `SS.herOnly` already blocks them, so keep that true in every new path.

## The four new poses

The pictures are in `assets/pixellab/people/` with their entries in `art.json`: `kind: "pose"`, approved 2026-12-08, with part maps, anchors and head points. They are recolored from the outfit exactly like the other `pose-*` pictures (B with recolor, `SS.artMapPose`). Each recipe is `<id>.recipe.md`.

1. **`pose-phone`** (bodies `sarah`, `keegan`, `sarah-skirt`; view `front`). Standing with a phone held in both hands. Use it wherever `o.arms === 'phone'` draws today: doomscroll and the new Video-call Mom. That covers `poseOf` and `SS.artMapPerson`, which return null for arms in `pixart.js`, and the code phone arms in `sprites.js`.
   - Sarah in a dress or skirt uses `sarah-skirt`, as the other poses do.
   - The phone's glow stays code. Draw it over the picture at the phone (between the hands, just under the head box).
   - Back view: there's no picture, so seen from behind she stays the standing back picture.
   - Scrolling in bed (`agents.js`, "the phone held up over her face") stays code.
2. **`pose-bath`** (bodies `sarah`, `keegan`; view `front`). The head and bare shoulders above the bubbles. Use it in place of `SS.bathPerson` (`sprites.js`) in the room (`agents.js` `drawBath`) and in the memory book (`book.js`).
   - The anchor is the bottom of the bubbles. Put it on the tub's water line and keep the existing clip at the tub's front rim.
   - Only skin and hair recolor (skin tone and hair color); the bubbles are fixed.
   - Keep Louie's hop onto the tub edge as it is.
3. **`pose-cuddle`** (one pair picture, Sarah on the left, view `front`, parts like `pose-hug`: `sarah-top`, `keegan-top`, `sarah-bottoms`, `keegan-bottoms`). Draw it when CUDDLE UP starts on the sofa (`cuddles.js`, `sofaStart` / `sofaTick`, while `V.sofa` is set), in place of the two seated code figures.
   - The anchor is their feet, so the seat height is the sofa's (`seatH`, as with sitting).
   - Hearts, cats and the end of the action stay as they are.
4. **`pose-bed-pair`** (one pair picture seen from above, Sarah on the left, view `front`). Both asleep under one light blue blanket, holding hands, with the pillows drawn in. Use it while `G.tgBedPair` is set (`cuddles.js`, lying in together on a double bed), in place of the two lying code figures.
   - Line the pillows up with the bed's head end, and the anchor with the bottom of the covers.
   - The blanket is drawn as part of the picture. If it clashes with the bed's own covers, stop and ask Keegan (multiple choice), rather than recoloring the blanket.

## Checks

- Add all four to `SS.ART_ON` only after each passes spec 012 part H: every body and view the game asks for, 10 outfits including a dress and a skirt, both bodies, all four turns (side pictures flip like the code poses), and old saves in both art modes.
- `npm run check` and `npm run art-check` pass. Add a line to art-check's pose check for the new ids (head points, no code face over the drawn one, `sarah-skirt` in a dress).
- Changelog entry, and tick the matching To do line in the bible.
- Tell Keegan what to look at on the phone: doomscroll, Video-call Mom, a bath, CUDDLE UP on the sofa, and lying in together on a double bed.
