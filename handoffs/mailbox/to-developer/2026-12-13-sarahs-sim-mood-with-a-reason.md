# Sarah's Sim: a mood with a reason

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's call, Dec 13, 2026: from the life-sim comparison (Sarah's favorite game is The Sims 4), add one mood line with a reason to the meters card before the Dec 19 freeze. Words only, 0 PixelLab gens.

The job: `games/sarahs-sim/specs/006-life-mode.md`, part C, **A mood with a reason**.

1. In `src/needs.js`, the meters card (`cooking-v1` bubble) gets one line under the name and doing line: `MOOD · reason`.
2. Pick the mood in order: the last finished action from the spec's table if it ended in the last 10 minutes of play, else the lowest need under a quarter (`SS.lowNeed`), else `CONTENT · all's well`. Hook the action end where `fill` is applied (`src/agents.js` action list, `winddown.js`, `together.js`, gigs, chores, garden, notes, gift).
3. Keegan's card uses the same rules from his idle activity (spec rows).
4. Low-need lines are gentle only. A mood changes nothing else (pillar 3).
5. Not saved: no new key, no save upgrade. Sandbox shows none.
6. Fits at 320, 375 and 430 px, with Bigger text on and off (wraps, never cuts).

Check it: tap both after a bath, a meal, a gig, petting each cat, and with each need low. Paste the passing `npm run check` lines in the changelog and tick the bible To do line "Mood with a reason".

Merges by Dec 19 with the other pre-Christmas work. If it can't land cleanly by then, say so here and it moves to January.
