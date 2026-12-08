# Sarah's head (blank face)

Made in the people thread ("Test PixelLab art for Sarah's Sim"), Dec 6, 2026. Sheet: project files mockups/gift-life-sim/pixellab-people-layers-v2.png.

- Canvas 88 x 168 (bible, People sizes, Keegan's pick A). Feet on row 163, anchor [44, 163] in every view. Views: front, side, back (the 4th face is the side flipped).
- Same pictures as sarah-body, above the neck cut. Face blanked with edit-images-v2 so the game draws every face feature.
- Known: the back head is about 6 px bigger than the front; the bun covers it.
- Recolor test with zero new generations: last two rows of the sheet.
- Map size (Dec 6, Keegan's pick: the free shrink): front and back shrunk offline from the Style pictures to the map canvas (Sarah 20 x 40, Keegan 22 x 44) and tidied, with the part map shrunk to match. See the folder README.

## Face drawn in, Dec 7, 2026

Keegan picked Sarah's first-test look ("line 1") over the code face. No new generations: the first-test face (mockups/gift-life-sim/pixellab-sarah-turnaround-v1, front and right) was placed 1:1 on the head (offsets front +22,+20, side +23,+20). Her curly bob with the bun became its own hair piece, sarah-curls. Brows stay in the head. Gold hoop pixels left out (code draws hoops). Back view unchanged. Sheet: mockups/gift-life-sim/pixellab-faces-v3.png (approved Dec 7). Script heads.py in gift-life-sim/tools/people-map/.

## Holes filled, Dec 8, 2026

Keegan's phone test: only sarah-curls fit the head; the other hairstyles showed see-through holes at the top right of the forehead and on the right cheek (front and side). Cause: the Dec 7 face paste kept only the skin the curly bob had left visible, so the skull and part of the cheek were missing. Fix, 0 generations: the Dec 6 head (commit 17999a81, whole bald skull) was put back underneath and the Dec 7 face laid on top, front and side, with the part maps merged the same way. Back view unchanged. Map front remade from the Style picture (shrink + walks). Sheet: project files mockups/gift-life-sim/pixellab-sarah-head-fix-v1.png.
Right brow added the same day (Keegan: the bald head was missing an eyebrow; it had lived in the sarah-curls hair picture): the left brow mirrored across the eyes' centre line, part map too, 0 generations.
Face nudged 1 px left in the front view (Keegan, Dec 8): the face's inner pixels (inside the outline, rows 38-60) moved one column left, part map too. sarah-curls front lost its own copy of the right brow (2 rows) since the head now has it.
Right-side brow (viewer's right) moved 2 px right so it sits centered over that eye (Keegan, Dec 8).
