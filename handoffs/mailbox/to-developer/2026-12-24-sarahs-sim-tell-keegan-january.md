# Sarah's Sim: Tell Keegan button (JANUARY, do not start before Jan 1, 2027)

Date: 2026-12-24
From: Designer
Status: open (**waits for January**: leave it alone in any December run, including one told to "check the mailbox")
PRs: #655

Keegan approved the mockup on Dec 24, 2026. Build `games/sarahs-sim/specs/018-tell-keegan.md` from `games/sarahs-sim/mockups/tell-keegan-v1.png`. It adds a TELL KEEGAN row in Settings that lets Sarah text Keegan a picture of one of her last three screens, with her note and the bug details printed under it. 0 PixelLab gens, no save changes.

Before you start:

1. **Phone check (spec, Part F).** Ask Keegan whether texting a room camera picture worked from the Home Screen icon, twice in a row. If it didn't, stop and write back here.
2. **Shared code.** Part E changes `engine/backup.js` so a failed share isn't reported as "cancelled". Check the camera and backups after.

Also in this job, a test that comes and goes: "the charger hunt's question marks take a tap" failed once on #655 (at 3x, a tap 10 px above Louie's mark looked at Louie, not `p2`), and passed the same day on #652 and #653. Likely cause, from reading the test and not reproduced: it works out the nearest mark, then taps a moment later, and Louie's mark can shift in between. Reproduce it before changing anything.
