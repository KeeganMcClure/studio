# Sarah's Sim: Ralph runs away from the vacuum

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's ask, Dec 13: "On the vacuum minigame, Ralph should run away from the vacuum." 0 PixelLab gens: use Ralph's existing sit and walk pictures.

The rule changed in this PR: bible, Chores table (Vacuum) and spec 005, the chores table (Vacuum).

**Today:** `chores.js`, the vacuum draw, Ralph walks a fixed path off the room over 6 seconds from the first drag (`m.started`), whatever the vacuum does.

**Wanted:**
- Ralph sits on the floor until the vacuum comes near him (about 1.5 tiles). Then he runs, faster than his walk now (quick walk-frame swaps), to a spot away from the vacuum, facing the way he runs (flip his picture).
- After he has been chased about twice, or 8 seconds after the first drag, whichever comes first, he runs out of the room and stays gone.
- He never blocks dust: the dust under him can still be vacuumed.
- The `ralph-vacuum` moment still fires the first time, as now.
- Keep the code-art path (`?art=code`) working the same way.
- Elsewhere in the house (the blender, the mower) Ralph still slowly leaves, as now.

Show it working: the passing `npm run check` lines and a few frames of the vacuum chasing Ralph. Log it in the changelog and set this file to `done` in your PR.
