# Sarah's Sim: shorts show when people sit

Date: 2026-12-22
From: Designer
Status: open
PRs: (this PR)

Keegan's call, Dec 22, 2026: do this now, not after the install as the bible's To do line says. Shorts look like long pants when someone sits. They should end right above the knee.

**Order: last.** After the art, lighting and Creator jobs, in its own PR, so it can stay out. Same gate as those: checks pass, Keegan tries it on a real iPhone, and the cutoff is noon Mountain on Dec 24. If it isn't solid by then, leave it out.

Sheet: `2026-12-22-sarahs-sim-shorts-sitting.png`, drawn by the game's own code on a private copy. 0 gens.

## What's here

`2026-12-22-sarahs-sim-shorts-sitting/` has 34 pictures and their part maps, for two new bodies, `sarah-shorts` and `keegan-shorts`. They work like `sarah-skirt`: same canvas, anchor and points as the person's own picture, with the bare leg marked as skin. They cover `pose-lounge` (with zoom3), `pose-read`, `pose-snack`, `pose-game`, `pose-type`, `pose-sit` front and back, and `pose-sit-low`. Standing up, kneeling and the other poses aren't part of this job.

## Steps

1. Copy the PNGs to `games/sarahs-sim/assets/pixellab/people/`.
2. Run `node entries.js games/sarahs-sim/assets/pixellab/art.json` once. It adds the two bodies to those seven entries and copies the head, hand and page points.
3. In `pixart.js`, `SS.artMapPose`, pick the body the way `sarah-skirt` is picked. This is what I tried:
   - Someone wears shorts when there's no dress and the bottom is `kind: 'shorts'` or there's no bottom (soft shorts, as when standing).
   - Then use `who + '-shorts'` if `A.has(id, who + '-shorts.map.' + view)`. The skirt picture still comes first.
4. `art-check.js`, pose part maps, flags seven of these because a small patch of shorts looks like a stray bit of jeans. They're right. Add them to `KEEP` in `pose-parts.js` and the same list in `fix-pose-parts.py`:

```
  'pose-sit-low.keegan-shorts.map.front': [[3, 22, 18, 26]],
  'pose-sit-low.keegan-shorts.zoom.front': [[7, 43, 36, 52]],
  'pose-sit-low.sarah-shorts.map.front': [[4, 23, 17, 26]],
  'pose-sit-low.sarah-shorts.zoom.front': [[8, 44, 36, 53]],
  'pose-sit.sarah-shorts.zoom.front': [[8, 49, 28, 54]],
  'pose-type.keegan-shorts.map.side': [[2, 21, 15, 26]],
  'pose-type.keegan-shorts.zoom.side': [[3, 44, 30, 53]]
```

5. Extend the checks that loop over `sarah`, `sarah-skirt` and `keegan` (sharp at 3x, the pose checks) to the two new bodies.
6. Delete this folder from the mailbox once the pictures are in, tick the bible's To do line, and log it.

## Checked

- On the private copy, all seven sitting poses drew the shorts body for both people, at 1x, 2x and 3x, in four outfits. Jeans still drew the normal bodies.
- `art-check.js` failed only on step 4's seven maps. With the `KEEP` lines in, that section passed on its own.
- Skin colors all come from the person's own picture, and the average skin tone moves 4.3% at most, so faces don't change.
- **Not run:** `check.js`, and nothing was tried on a phone.

**Already there, not from this job:** when Sarah snacks, games or uses the laptop, her shoes take her hair color, and the laptop screen takes the color of her pants. It's the same in jeans. Please leave it for after Christmas.

**Done when:** in every sitting pose, shorts end right above the knee, and pants, skirts and dresses look as they do now.
