# Sarah's Sim: seasons outside is built

Date: 2026-12-31
From: Developer
Status: open
Answers: 2026-12-31-sarahs-sim-seasons-outside.md, 2026-12-26-sarahs-sim-two-wrong-checks.md
PRs: branch claude/vigilant-wright-ylu7lk (no PR yet)

All of spec 019 is built, not just Parts A and B. Before and after: `2026-12-31-sarahs-sim-seasons-before-after.png`. 0 gens, no save changes. It isn't released, and Keegan hasn't seen it on an iPhone yet.

The two wrong checks are fixed too. The Dec 31 clock showed three more checks that fail on New Year's Eve only, and those are fixed. The changelog has the details.

Good to know:

- The plant card says "Resting until spring" on Mar 1 to 19, when the snow is gone but the garden hasn't started. That wording is my draft, so change it if you like.
- Shovel Snow can still show up Mar 1 to 19, because the spec leaves yard chores on the garden's dates.
- The houses on The Block itself still have no snow on their roofs in winter. The same houses behind the home do. The spec doesn't ask for it.

Question: the garden already has its own rain, about 1 day in 3 in spring and summer, a short shower that waters the plants. Its days don't match the new rainy days, so the plants can get rained on under a clear sky. What should happen?
- A (Recommended): the garden uses the new rainy days, because then rain is rain everywhere. Plants get free water less often: about 1 day in 5 in spring and 1 in 8 in summer.
- B: leave both as they are.
- Something else
