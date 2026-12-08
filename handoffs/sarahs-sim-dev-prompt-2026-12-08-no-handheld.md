# Sarah's Sim: Developer prompt, Dec 8, 2026: no handheld and search

Written by the Game Designer after Keegan's pick (Dec 8, "No shell, sharp pixels"). Copy everything below the line into the Developer.

One-line paste: `Build games/sarahs-sim/specs/014-no-handheld.md from handoffs/sarahs-sim-dev-prompt-2026-12-08-no-handheld.md (studio repo, main).`

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). One PR; merge it once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release. **It must merge by Dec 19** (bible, Dates to Christmas) so the Dec 20 to 22 phone test covers it. If it can't, stop and say so rather than merge half of it.

**Before you start.** Pull `main`. Read `games/sarahs-sim/specs/014-no-handheld.md` (the whole spec), `bible.md` (Controls and screen, To do "No handheld"), `studio-bible/controls.md`, and the top of `changelog.md`. Mockup: `games/sarahs-sim/mockups/shell-off-v2.png` (right phone = the target).

**What the Designer found in the code (Dec 8, main 170f7f4), as a head start:**
- The canvas is always 240 wide (`StudioMove.fit` in `engine/move.js`); `game.js` `fit()` stretches it to the `#screen` box with crisp pixels. On 430 × 932 inside the shell that's 1.575 CSS px per game pixel (4.725 phone pixels at ratio 3: uneven 4/5). With no shell and 15 px side edges it's exactly 1.667 (5 phone pixels).
- `engine/shell.js` already has `data-shoulders="off"`; add `data-shell="off"` the same way (Sarah's Sim only; other games unchanged; `engine/` is shared, so run their checks too).
- `game.js` `press()` (around lines 662-795) is where every button does something. Each branch that handles `b`, `start`, `select`, `a` or a D-pad key is a place to check for a tap way to do the same (spec part C). Known so far: menu (≡), TURN and walls buttons exist; tips close on any tap.
- Guide words naming buttons: `guide.js` line 33 (two steps) and line 404 (home tip). Spec 014 part C4 has the new words.
- Pinch settles at half steps today (`snapZoom` in `game.js`: `Math.round(z * 2) / 2`); spec part D1 wants whole steps.
- `tools/check.js`: `BUTTONS` (line 43), the size test (part 1) and the notched-phone test (part 4, around line 680) assume the shell.

## Jobs, in order

1. **Part A, no handheld.** Shell off for Sarah's Sim, page painted `#22171f`, game inside the safe area (keep `--safe-top`/`--safe-bottom` for the check). The brand strip and "FOR SARAH" go, with nothing in their place (Keegan).
2. **Part B, sharp pixels.** Whole-number phone pixels per game pixel, centered, with the "more than about 10% empty, fill the width" rule; height still fills; taps still land right.
3. **Part C, everything by tap.** Audit every `press()` branch; add the BACK chip or ×/tap-outside where a screen has no tap way out; new Guide words. Report the list of places you added a tap in the changelog.
4. **Part D, quality of life.** Whole-step zoom; theme-color and status-bar meta on her standalone page.
5. **Part E, search.** Search button pinned far right on the Home, yard and Style trays; the search card with a real text field (an HTML input over the canvas, so the iPhone keyboard opens); results above the keyboard; the found chip in the tray. Tray lists come from `G.catalogList` (game.js) and Style's own lists (style.js). Mockup `mockups/search-v2.png`.
6. **Checks** from the spec's Checks list, including the touch-only walk through every screen, then `npm run check` in `games/sarahs-sim/src`. Save screenshots at 430 × 932 (ratio 3) of the home, Style and a card.
7. Changelog entry (dated, with "Changes from the spec"), tick the bible To do "No handheld" with a `Done <date>:` line.
