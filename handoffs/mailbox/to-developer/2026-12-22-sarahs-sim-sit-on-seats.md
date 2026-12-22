# Sarah's Sim: people sit in their seats, not above them

Date: 2026-12-22
From: Designer
Status: open

Keegan asked (Dec 22, 2026) for sitting to line up better with the chair or couch. 0 PixelLab gens, no new pictures, no save changes.

**What's wrong.** On every seat, people hover: the hips sit above the cushion and the feet rest on the cushion instead of the floor. `sit-v1` and the bible (Homes and people, Sitting) put the feet in front of the seat.

**Why.** `SS.artMapPose` stands the sit picture on the floor under the seat spot, near the middle of the piece. That puts the feet inside the seat, not in front of it. The PixelLab seats are also drawn lower than the code models, so the hips clear the cushion.

**The fix, tried on a private copy.** Move the drawing only, at map size (it scales with zoom), for a person sitting on a piece whose seat is 9 or higher:

- Seen from the front or side: 4 px down, and 2 px toward the seat's front (left when `fc.flip`, else right).
- Seen from behind (`sitMode === 'back'`): 2 px down.
- Floor cushions and rugs: no change.

In `agents.js`, in the person branch of `a.draw`, after `sitMode` is worked out and before the action pose:

`if (pose === 'sit' && a.on && (a.z || 0) >= 9) p = sitMode === 'back' ? [p[0], p[1] + 2] : [p[0] + (fc.flip ? -2 : 2), p[1] + 4];`

The chair-back cover, bubbles, bar, lap phone, controller and mug follow, because they're placed from `p` or `a.top`. Leave `a.x`, `a.y` and `a.z` alone, so sorting, walking and taps don't change.

**Also needs the move, because it doesn't go through that line:**

- The cuddle picture (`cuddleItem` in `cuddles.js`): 4 px down, no sideways move. Tried, looks right.
- The feet-in-lap and head-in-lap pictures (`TG.sofaItem`): the same 4 px down. Not tried, please look at them.
- Memory book snapshots (`book.js` draws its own people): the same move. Not tried.
- Code-drawn figures (`?art=code`, and any guest drawn in code) were made for the code seats. Keep the move to PixelLab pictures if they look too low.

**Looked at on the private copy:** 16 seat types, both people; sofa, armchair, desk, dining table, window seat, reading and cuddling in all 4 view turns at 3x, and in 2 view turns at 1x and 2x.

Picture, now and with the fix: `2026-12-22-sarahs-sim-sit-on-seats.png`.

**Done when:** feet are on the floor in front of the seat in every front view, hips touch the cushion, nobody's feet show under a seat seen from behind, and a check covers it. Log it in `changelog.md`.
