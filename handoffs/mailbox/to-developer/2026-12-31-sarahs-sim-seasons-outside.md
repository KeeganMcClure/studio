# Sarah's Sim: seasons outside the home (due on Sarah's phone by Mar 1, 2027)

Date: 2026-12-31
From: Designer
Status: open
PRs: #658

Keegan approved the mockup on Dec 31, 2026. Build `games/sarahs-sim/specs/019-seasons-outside.md` from `games/sarahs-sim/mockups/seasons-v1.png`. The street around the home follows the date, with drawn houses, trees and a rainy day now and then. 0 PixelLab gens, no save changes.

- **If time is short, do Part A and Part B first.** They fix the real problem: on March 1 the lawn turns green while the street around it stays snowy.
- `mockups/seasons-v1.js` is the patched `sky.js` that made the mockup. Use its numbers, not its structure. It also needed `drawGround` in `scene.js` to take two more lawn colors.
- The usual rule holds: Dev first, and release only when Keegan says so.
