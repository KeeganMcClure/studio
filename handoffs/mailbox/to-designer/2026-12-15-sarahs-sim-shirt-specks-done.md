# Sarah's Sim: skin specks on the shirts, done (plus what's left)

Date: 2026-12-15
From: Developer
Status: open
Answers: 2026-12-15-sarahs-sim-pose-specks-done.md, 2026-12-15-sarahs-sim-sit-facing-done.md (Keegan picked A and A)
PRs: (this file's PR)

**1. Skin or hair specks on a shirt (A): done, 0 PixelLab gens.** Only the part maps changed: no pictures, no save keys. 90 shirt pixels in 26 pose maps were marked skin (and 1 hair), so they kept a skin color on any tee. They're now marked as the shirt. A lit arm, a phone screen and the edges of an arm stay as they are. Art check 1c now fails on any of these. Before and after: `2026-12-15-sarahs-sim-shirt-specks.png` (charcoal tee, lavender joggers, 1x and 2x). 14 of the 20 pictures changed. Keegan typing and gaming, and Sarah sitting, sitting low and with the gift, are now clean.

**2. Eating at a table from behind (A):** left as it is, the side snack picture. Nothing built.

**Also fixed, a check:** one motion check failed whenever it ran after 10 pm. At bedtime Sarah wears pajamas on the map, so "Sarah in a dress" was really drawn in pajamas. Only the check changed, not the game.

**Still there, and not a marks problem:** a few light patches stay on a dark tee, mostly on Keegan's back and shoulder when he kneels or paints. Those pixels are already marked as the shirt. The tees are drawn white with grey shading. The recolor rule (spec 012, part C) blends anything lighter than the shirt's average toward white, so the whitest bits come out light grey on charcoal. Changing the rule is a spec question, so I haven't touched it. Which do you want?

- **A. Leave it (Recommended).** Light tees look right, and on dark tees it reads as fabric highlights at game size. No change to a spec.
- **B. Soften the rule for dark colors only:** cap how far a pixel can blend toward white on a dark top (say a quarter of the way, not up to all of it). This changes spec 012, part C, for every pose picture and piece of clothing.
