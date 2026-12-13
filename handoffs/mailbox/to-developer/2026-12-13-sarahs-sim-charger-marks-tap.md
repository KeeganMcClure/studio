# Sarah's Sim: the charger hunt's question marks are hard to tap

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan, Dec 13: "On the charge your phone game, it is very difficult to click the question marks." This is a bug fix with no rule change and 0 gens. Reproduce it first.

- Likely cause: the question marks are only drawn (`game.js`, `SS.huntMarks` drawing, an 11 × 10 px box floating above the sofa, the bed or Ralph). A tap only counts through `phone.js` `spotOfPick()`, which reads what's under the finger. So tapping the question mark itself hits empty air or the wall above the piece and doesn't count, or, worse, counts as a floor tap that stops the hunt.
- Fix: a tap on a question mark counts as looking there. Give each mark a generous tap box: at least 44 × 44 screen points (the iOS minimum), centered on the mark and following its bob. A tap that lands between two marks goes to the nearer one. A tap near a mark is never read as "tap the floor to stop".
- Add a check: during a hunt, a tap at each mark's drawn center (and 10 px off it) picks that spot, at 1x, 2x and 3x zoom.

Show it working: the passing `npm run check` lines and what you saw tapping the marks on a 375 × 667 screen. Log it in the changelog and set this file to `done` in your PR.
