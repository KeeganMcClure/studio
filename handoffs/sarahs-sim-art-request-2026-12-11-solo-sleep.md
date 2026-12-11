# Sarah's Sim art request: asleep in bed alone (Dec 11, 2026)

Keegan's pick (Dec 11): ask the art thread for a solo "asleep under the covers" picture.

## Why

When Sarah or Keegan sleeps alone (Sleep or Nap on any bed, and Lie in when the other isn't there), the game still draws the old code figure: the code head on the pillow and a code bump of covers. Nothing else of theirs is code any more, so this stands out at night. Keegan's screenshot: Sarah asleep at 12:06 AM, the only code person on screen.

The existing `pose-sleep` picture shows a whole figure lying on its side in full view, not under the covers, so it can't stand in. `pose-bed-pair` covers the two of them together only.

## The picture

**`pose-bed-solo`**, one picture per body (`sarah` and `keegan`), seen from above like `pose-bed-pair`, view `front`:

- Asleep on the back or a little turned, eyes closed, head on a pillow, the blanket up to the chest, one arm over the blanket.
- Pillow drawn in. The blanket is the same light blue as `pose-bed-pair`'s, so solo sleep and sleeping together match.
- Sized for a single bed lane: about half the width of `pose-bed-pair`, the same length.
- Part map like the other poses: magenta skin, cyan hair. The blanket and pillow stay as drawn (sleepwear barely shows above the covers).
- Keegan has no cap in bed, as now.

## For the Developer once it lands

- In `src/agents.js`, `drawLie`: when `pose-bed-solo` has a picture for that body, draw it in place of the code head and the code covers. Put the pillow at the bed's head end in the person's lane, and the anchor at the bottom of the covers. Keep the code as the fallback.
- Scrolling in bed (the phone over her face) stays code, as before.
- Check every turn of the bed and the home, single and double beds, and a double bed with one sleeper.
