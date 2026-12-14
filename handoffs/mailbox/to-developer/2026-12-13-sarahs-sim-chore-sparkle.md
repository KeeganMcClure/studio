# Sarah's Sim: easier-to-see chore sparkle, with a glowing floor square

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan, Dec 13: "The diamond over the sink is difficult to see. Maybe also highlighting the square as well?" Screenshot: `2026-12-13-sarahs-sim-chore-sparkle-sink.png` (the small yellow sparkle over the sink almost disappears against the counter, the plant and the window). 0 PixelLab gens: all code.

The rule changed in this PR: spec 005, How she finds them.

**Wanted:**
- The ready-chore sparkle in the home (`chores.js`, finding them in Life) reads at a glance on a busy spot: give it a dark outline (the game's outline color) and make it a bit bigger, with a slow, gentle pulse. Keep it soft, not flashing.
- The floor tile where she stands to do the chore glows too: a soft warm diamond on that floor tile (like the build-mode tile highlight but gentle), drawn on the floor under people and furniture, pulsing with the sparkle. Tapping that tile does the same as tapping the sparkle (Do it / Not now).
- Both go away when the chore isn't ready, and in Build mode.
- Works at 1x, 2x and 3x zoom, and on every chore spot (sink, vacuum spot, laundry basket, yard chores).

Show it working: the passing `npm run check` lines and a screenshot of the sink chore ready at 1x on a phone size. Log it in the changelog and set this file to `done` in your PR.
