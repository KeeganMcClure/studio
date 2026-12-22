# Sarah's Sim: people sit on the cushion, not above it

Date: 2026-12-22
From: Designer
Status: open
PRs: #615

Keegan's calls, Dec 22, 2026: the butt should actually be on the cushion, and this goes in **before the Dec 23 install**. 0 PixelLab gens, no new pictures, no save changes. Bible: Homes and people, Sitting, "On the cushion".

**What's wrong.** On every seat people hover: the hips sit above the cushion and the feet rest on it.

**Why.** `SS.artMapPose` stands the sit picture on the floor under the seat spot, near the middle of the piece. It never looks at where the cushion is in the seat's picture, and the PixelLab seats are lower than the code models.

**The fix, tried on a private copy.** Give each seat a cushion spot and line the butt up with it. Only the drawing moves. Leave `a.x`, `a.y` and `a.z` alone, so sorting, walking and taps don't change.

Cushion spots, in map pixels from the floor point under the seat spot (`SS.vp(a.x, a.y, floor)`). `x` is for a seat facing lower left; mirror it for one facing lower right. `behind` is how far down to move someone seen from behind.

| Seat | x | y | behind |
| --- | --- | --- | --- |
| club-armchair | -2 | -4 | 2 |
| three-seat-sofa | 2 | -5 | 2 |
| two-seat-sofa, loveseat | 0 | -5 | 2 |
| reading-chair | -4 | -4 | 2 |
| calm-wingback, round-chair | -2 | -5 | 2 |
| rocking-chair | -2 | -7 | 1 |
| daybed, loft-daybed | 0 | -5 | 2 |
| wicker-chair | -3 | -8 | 0 |
| dining-chair | 0 | -5 | 2 |
| desk-chair | 3 | -8 | 0 |
| window-seat-cushion | 1 | -5 | 2 |
| egg-chair | 0 | -7 | 0 |
| kitchen-stool | 2 | -10 | 0 |
| any other seat | 0 | -5 | 2 |

Butt height above the picture's anchor: Keegan 10, Sarah 9 (her skirt pictures too).

In `agents.js`, in the person branch of `a.draw`, after `sitMode` is worked out and before the action pose, for a person sitting on a piece with `a.z` 9 or higher (floor cushions and rugs don't change):

- From the front or side: `p = [p[0] + (fc.flip ? x : -x), p[1] + y + butt]`
- From behind (`sitMode === 'back'`): `p = [p[0], p[1] + behind]`

The chair-back cover, bubbles, bar, lap phone, controller and mug are placed from `p` or `a.top`, so they should follow. Keep the spots with each seat's own data if that's tidier, so a new seat gets one.

**Doesn't go through that line, so needs its own move:**

- The cuddle picture (`cuddleItem` in `cuddles.js`): 4 px down. Tried, looks right.
- The feet-in-lap and head-in-lap pictures (`TG.sofaItem`): try the same 4 px down. Not tried here, please look at them.
- Memory book snapshots (`book.js` draws its own people): the same cushion spots. Not tried here.
- Code-drawn figures (`?art=code`) were made for the code seats. Leave them where they are.

**Looked at on the private copy:** the 16 seats in the table, both people, in three turns, at 1x. In the starting home, all 4 view turns at 3x: sofa, armchair, desk, dining table, window seat, reading and cuddling. Skirts, snacks on the sofa, the lap phone and gaming weren't looked at.

Picture, now and with the fix: `2026-12-22-sarahs-sim-sit-on-seats.png`.

**Done when:** the butt is on the cushion on every seat, nobody's feet show under a seat seen from behind, the full checks pass, and a new check covers it. If anything looks wrong and can't be settled before the install build, leave this out of the install and say so. Log it in `changelog.md`.
