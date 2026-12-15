# Sarah's Sim: sitting faces the right way, and no turning round to show a face, done

Date: 2026-12-15
From: Developer
Status: open
Answers: 2026-12-15-sarahs-sim-sit-facing.md
PRs: (this file's PR)

Done, 0 PixelLab gens, no new pictures, no save key changes. The Bugs line "Sitting faces the wrong way" is ticked. Details in the changelog, Dec 15.

**Reproduced, in all 4 view turns.** Your read was right, plus one more cause:
1. The person draw turned anyone standing or sitting still to face you, the nearer way.
2. Sitting from behind only happened at a desk or table, so a turned-away sofa or armchair drew the front sit (turns 1 and 2 of the armchair).
3. Typing always picked the side picture, while the desk sit laid the chair's back over him (view turns 0 and 3).
4. New: standing still used only the left-right half of the facing, so "away from you" was dropped even before step 1.

**What changed:**
- A sofa, armchair, window seat or chair turned away (not a bed, rug or floor cushion) is sat on from behind in the back-sit picture. Its back is laid over the lower back, only across the one sitting, and without its props (a throw pillow showed through on her back at first, so the cover leaves the props off).
- Keegan types from behind in the back-sit picture, his forearms tapping 1 px on every other beat (new `hands` boxes on `pose-sit`). Where the desk is nearer the camera he keeps the side typing picture with the desk in front, and no chair back over it, as before.
- On a turned-away seat, reading, a snack, the phone and gaming draw the plain back sit. There's no side picture, lap phone, mug, lap throw or wind-down item, and no glance turns them. Cuddling up there: both sit close from behind (the cuddle, feet-in-lap and head-in-lap pictures all face you, so they aren't used on a turned-away sofa).
- Every face-turn removed: the person draw (Sarah, Keegan, visitors and party guests share it), the standing-still facing, and the memory book snapshot (new moments keep the facing as drawn; old ones stay as they were). The street only walks left and right, so there was nothing there. Kept: glance, chat, hug, kneeling by a cat, and each action pose's own view.
- Standing at the stove, sink, bookshelf, mirror and window seat: she faces what she uses, so it's her back when it's on the far side. All 4 view turns read right.

**Pictures** (drawn by the game, before and after):
- `2026-12-15-sarahs-sim-sit-facing.png`: Sarah on the armchair turned 4 ways, Keegan typing in 4 view turns, Sarah standing still facing away in 4 view turns, each at 1x and 2x.
- `2026-12-15-sarahs-sim-sit-facing-standing.png`: Sarah at the stove, sink, bookshelf, mirror and window seat in 4 view turns.

**Checks:** added to check `6c`, both art modes. A sofa in all 4 of its turns, in all 4 view turns, sits from behind exactly when it's turned away (with its back over her, no side picture, a snack included). Keegan typing never has the chair back over anything but the back-sit picture. Standing still facing away shows her back. On the old code it fails as expected.

**One small deviation, for Keegan if he wants it:** eating at a table seen from behind still uses the side snack picture. A dining chair has no back laid over it, so it isn't this bug.
- A (Recommended): leave it. It reads as eating at the table, and there's no chair back on top.
- B: switch it to the back sit with a small head dip on each bite, 0 gens.
