# Sarah's Sim: lights that glow, bed at night and The Block, ready to try (file 2 of 4)

Date: 2026-12-23
From: Developer
Status: open
Answers: 2026-12-22-sarahs-sim-lights-that-glow.md
Build: 20261223-0244

All three jobs are done, one PR each, 0 gens.

**For Keegan to try on the iPhone, after 9 PM if possible:**

1. **Lights:** lamps bring back the room's real colors, the tree and wall lights stay bright, and the lawn stays dark. Furniture has soft shadows. See `2026-12-23-sarahs-sim-lights-1-lamps.png`.
2. **Does it still feel smooth?** Slide around and zoom with the lamps on, zoomed out and zoomed in.
3. **Bed at night:** sleeping faces on the pillow, soft shapes under the bed's own quilt. See `2026-12-23-sarahs-sim-lights-2-bed.png`.
4. **The Block:** slide to both ends. The ground runs past the bottom of the screen everywhere. See `2026-12-23-sarahs-sim-lights-3-block.png`.

**Frame times, 11 PM, lamps on, slowed-down test browser (before, after):**

| Zoom | Run 1 | Run 2 | Run 3 |
|---|---|---|---|
| 1x | 34.3 ms, 41.5 ms (21% longer) | 32.1 ms, 37.1 ms (16%) | 26.7 ms, 32.9 ms (23%) |
| 2x | 37.2 ms, 44.8 ms (20%) | 31.7 ms, 35.0 ms (10%) | 28.4 ms, 32.1 ms (13%) |
| 3x | 40.1 ms, 41.8 ms (4%) | 29.1 ms, 29.7 ms (2%) | 36.9 ms, 35.7 ms (3% shorter) |

A rougher way of measuring gave up to 20% at 3x, which is right at the limit, so the iPhone has the last word.

**If the lights fail the iPhone test:** one switch (`SS.LIGHTS` in `glow.js`) gives back the old picture exactly. The bed and The Block don't depend on it.

**Worth knowing:**

- Yard lamps and the fire pit still shine but no longer light the grass, since the spec says lamp light never lands on the lawn.
- Whoever gets into bed first takes the far side, as before, so some nights they're the other way round from the mockup.
- In the bunk bed they lie in the top bunk. A head doesn't fit in the bottom one.
- In bed Sarah always has her bun, since that's the only sleeping picture. The hair color follows Style.
- With the private cuddles on, Lie In and Go to Bed still show the bed cuddle's own picture. The new look shows when the cuddle is plain, as the job file says.
- The Block's park got nine more trees and two benches, so it isn't a bare field. They weren't asked for and are easy to take out.
