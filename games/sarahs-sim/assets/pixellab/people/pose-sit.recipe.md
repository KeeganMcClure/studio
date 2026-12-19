# pose-sit (Sarah and Keegan)

Made in the people thread, Dec 6, 2026 (Keegan picked "B with recolor" for poses). Sheet: project files mockups/gift-life-sim/pixellab-poses-v1.png.

- PixelLab generate-image-v2, 128 x 64 canvas, three poses per canvas (10 generations for 4 tries). Reference: the approved map figure in a plain tee, jeans and boots (front and back, 64 x 64). Style image: the approved B sit test. Description asks for the poses side by side with no chair, no furniture and no floor (the game draws the furniture).
- Each pose was cut out as its own sprite (largest connected shapes, small props joined to the nearest one), shrunk with a box filter (Sarah 40/54, Keegan 44/53, so standing is 40 and 44 px tall, like the map figures) and snapped to one 32-color palette per body.
- Part map: top (red), sleeves (green, Sarah's raglan sleeves; Keegan's tee is one color), bottoms (blue), shoes (yellow), skin (magenta), hair (cyan); outlines and props (book, gift, bowl, scoop, brush, controller, keyboard) fixed. Made by color and position, /tmp tools posecut.py, poseshrink.py, poseparts.py (copies in project files gift-life-sim/tools/people-map/).
- How the game uses it: draw the pose picture in place of the standing figure and recolor top, sleeves, bottoms and shoes from the outfit worn (sleeves take the top's sleeve color, or skin for bare arms), skin from the skin tone, hair from the hair shade. The drawn hair is a bun (Sarah) or short (Keegan); a hair or hat layer can be pasted over the head. Dresses and skirts show as top + bottoms in the dress color (simplified). Anchor: bottom center of each picture, feet on the last row (sleep: the body's lowest row).

- This pose: sitting on a seat, hands in lap (front) and seen from behind (back). Views: front, back (the other facing is this one flipped).
- Jobs: Sarah 3fc7813f-ad3f-4597-a577-c7262f7b7d78 try 1, Keegan df28083d-ac36-4db4-ad7c-32710869d90b try 0.

## Redrawn Dec 7, 2026 (pose check, thread "Check action poses on the new PixelLab bodies")

The Dec 6 pictures had thick black outlines, bigger heads, no faces and no beard, and in the hug and kiss Keegan had dark skin and black hair. Keegan picked a redraw from the new walking figures (Dec 7).
- PixelLab generate-image-v2, 168 x 112 canvas, 2 or 3 poses per canvas, 15 generations for 4 tries. References: the Style figures in a plain white tee, jeans and boots or sneakers, with the new picture heads (front, side, back; references/pose-redraw/). Style image: the front figure.
- Cut per figure, shrunk with a box filter to the walking figures' size (one scale per canvas, set by one pose's height: standing 39 Sarah / 42 Keegan, seated side 37 / 38, crouch 31 / 30), snapped to 28 colors, tidied like the map layers (mapclean), and every speck under 6 pixels dropped.
- Part map: top red (the white tee), bottoms blue, shoes yellow, skin magenta, hair cyan (Keegan's beard is hair), outlines, eyes and props fixed (boxes for the gift, bowl, book, laptop, controller, brush, scoop). No sleeves part: the tee's sleeves follow the top. Pair: sarah-top red, keegan-top green, sarah-bottoms blue, keegan-bottoms yellow.
- Side poses face right. Keegan's sleep lies head to the right, as before (the game flips it). Each view's two pictures share one canvas, feet on the last row, anchor at bottom centre.
- Tools: project files mockups/gift-life-sim/pose-redraw-v1/ (proc.py, parts.py, grab2.py, props.json).

## Skirt version, Dec 7, 2026 (body sarah-skirt)

Keegan picked a dress/skirt version of Sarah's poses (75 gens). Same method as the redraw above, with Sarah's reference figure in a blue knee-length pleated skirt with bare legs (references/pose-redraw/style-sarah-skirt0-2.png; pleated-skirt layer over the tee figure, jeans swapped for bare legs). 5 canvases of 3 poses, PixelLab jobs f98826b9 (sit, stir, read), ca2dcc30 (back sit try 0; floor sit and gift try 1), 5e5ee9f0 (snack, type, game), 5a3151b2 (paint, sleep), 467e43db (kneel, bowl, litter). Part map: the skirt is the bottoms part, so a dress recolors it with the dress color. Pictures sit on the same canvas as Sarah's and Keegan's, so the anchor is shared. Tools: project files mockups/gift-life-sim/pose-skirts-v1/.

## 3x zoom front, Dec 18, 2026 (thread "Fix blurry close-up art in Sandbox mode")

Keegan found the sitting pose blocky up close (the zoom picture is 2x the map and was shown 1.5x at 3x). Keegan picked a big front sit now (Dec 18).
- PixelLab `/v2/resize` (1 generation per call): each body's `zoom.front` picture (40 x 78) resized to 60 x 117, view side, direction south, no background. 6 generations; picks Sarah try 1, Sarah in a skirt try 0, Keegan try 0 (keeps his arm tattoos).
- Faces: the resize drew new faces, so each head (down to the chin) is the standing zoom figure at 3x (`SS.artZoomPerson`, default look), pasted on and lined up at the neck row by row (Sarah's head 2 px left of the first try; the neck below the chin is the pose's own). Body skin remapped to the face's skin ramp; Keegan's beard drawn brown.
- Part map: from the zoom part map scaled 1.5x, each pixel taking the nearest-color part nearby; eyes and Keegan's tattoos fixed, his beard and hair hair, his shoes shoes; lone specks merged.
- Checked per `studio-bible/art-style.md`, Checks before art is shown: colors and joins measured, faces against the game by eye, seen at 3x. Sheet: project files gift-life-sim/zoom-check-2026-12-18/sit-big-v5.png.
