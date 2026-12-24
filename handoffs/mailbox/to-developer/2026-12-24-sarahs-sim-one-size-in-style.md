# Sarah's Sim: everyone stays one size on the Style screen, before Christmas

Date: 2026-12-24
From: Designer
Status: open
Needs Keegan: no (Keegan picked "Before tomorrow" on Dec 24)

**Bug, from Keegan's iPhone (390 x 844, Home Screen app):** picking Updo draws Sarah and the mirror at half the size of Pony. Keegan's own figure is always small there.

**Cause, reproduced:** `SS.styleBig` in `style.js` picks 2x or 1x from the painted top row of the figure being drawn. The game is 468 px tall on that phone, so 2x needs a top row of 17 or more. Sarah's other hair starts at 20 to 29. These fall short:
- Sarah: Updo (2 to 6), Santa hat and witch hat in every turn, black cap from the front.
- Keegan: every hairstyle (7 to 15), so every outfit.

At Sarah's phone size (430 x 932, Home Screen app) the game is 503 px tall and everything already fits at 2x.

**The rule now** (`specs/002-outfits.md`, part A, One size per phone): the screen alone decides the size. Tall hair, hats and heads go behind the name chip and buttons. 0 gens.

**What worked in a throwaway copy:** `SS.styleBig` using a fixed top row of 20 instead of the figure's own: `fl + 26 - 2 * 168 + 2 * 20 >= 42 + 4`. The chip and buttons already draw over the figure, and even a top row of 0 stays on screen. I looked at Updo, Keegan's buzz and Keegan's crop at 390 x 844. I did not look at the Creator or the Style camera, which use the same function.

**Done when:**
- At 390 x 844 with the safe area on, both of them are 2x with every hairstyle and every hat, in all 4 turns, and nothing is cut off at the top of the screen.
- 430 x 932, 375 x 667 and 320 x 480 look the same as before.
- The Creator and the Style camera follow the same rule and look right.
- Taps on the person still open the piece under the finger, and the name chip and buttons still win a tap where hair is behind them.
- A check covers it, and the full check is green. A check that wants tall hair clear of the name chip follows the new rule.

**Timing:** today, Dec 24, in the same run as Keegan's other last-minute changes, including the new tab icons in the same file. When it's merged, write the build id and a picture in `to-designer/`. If this job can't be green today, leave it out for January and say so.

**A check that fails today only, fix it first:** "the chore sparkle is bigger and outlined" fails on Dec 24 from 5 PM by the machine's own clock. GitHub runs on UTC, so that's 10 AM Mountain, and every studio check fails until midnight UTC. The game is fine. The check opens Life before it sets its clock to 11 AM, so the Christmas Eve message pops up over the sparkle. In `tools/check.js`, call `SS.setClock(11, 0)` before `G.openMode('life')` in that check. Tried alone with the clock at 17:26 and 23:00 UTC: 0 dark pixels before, outlined after.

Studio PR #652 (this file and the spec line, words only) is held up by the same check. Merge its branch, `claude/project-thread-mnk10u`, into yours.
