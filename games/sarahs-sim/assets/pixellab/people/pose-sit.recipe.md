# pose-sit (Sarah and Keegan)

Made in the people thread, Dec 6, 2026 (Keegan picked "B with recolor" for poses). Sheet: project files mockups/gift-life-sim/pixellab-poses-v1.png.

- PixelLab generate-image-v2, 128 x 64 canvas, three poses per canvas (10 generations for 4 tries). Reference: the approved map figure in a plain tee, jeans and boots (front and back, 64 x 64). Style image: the approved B sit test. Description asks for the poses side by side with no chair, no furniture and no floor (the game draws the furniture).
- Each pose was cut out as its own sprite (largest connected shapes, small props joined to the nearest one), shrunk with a box filter (Sarah 40/54, Keegan 44/53, so standing is 40 and 44 px tall, like the map figures) and snapped to one 32-color palette per body.
- Part map: top (red), sleeves (green, Sarah's raglan sleeves; Keegan's tee is one color), bottoms (blue), shoes (yellow), skin (magenta), hair (cyan); outlines and props (book, gift, bowl, scoop, brush, controller, keyboard) fixed. Made by color and position, /tmp tools posecut.py, poseshrink.py, poseparts.py (copies in project files gift-life-sim/tools/people-map/).
- How the game uses it: draw the pose picture in place of the standing figure and recolor top, sleeves, bottoms and shoes from the outfit worn (sleeves take the top's sleeve color, or skin for bare arms), skin from the skin tone, hair from the hair shade. The drawn hair is a bun (Sarah) or short (Keegan); a hair or hat layer can be pasted over the head. Dresses and skirts show as top + bottoms in the dress color (simplified). Anchor: bottom center of each picture, feet on the last row (sleep: the body's lowest row).

- This pose: sitting on a seat, hands in lap (front) and seen from behind (back). Views: front, back (the other facing is this one flipped).
- Jobs: Sarah 3fc7813f-ad3f-4597-a577-c7262f7b7d78 try 1, Keegan df28083d-ac36-4db4-ad7c-32710869d90b try 0.
