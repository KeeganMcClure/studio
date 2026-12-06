# pose-kiss (the pair)

Made in the people thread, Dec 6, 2026 (Keegan picked "B with recolor" for poses). Sheet: project files mockups/gift-life-sim/pixellab-poses-v1.png.

- PixelLab generate-image-v2, 128 x 64 canvas, three poses per canvas (10 generations for 4 tries). Reference: the approved map figure in a plain tee, jeans and boots (front and back, 64 x 64). Style image: the approved B sit test. Description asks for the poses side by side with no chair, no furniture and no floor (the game draws the furniture).
- Each pose was cut out as its own sprite (largest connected shapes, small props joined to the nearest one), shrunk with a box filter (Sarah 40/54, Keegan 44/53, so standing is 40 and 44 px tall, like the map figures) and snapped to one 32-color palette per body.
- Part map: top (red), sleeves (green, Sarah's raglan sleeves; Keegan's tee is one color), bottoms (blue), shoes (yellow), skin (magenta), hair (cyan); outlines and props (book, gift, bowl, scoop, brush, controller, keyboard) fixed. Made by color and position, /tmp tools posecut.py, poseshrink.py, poseparts.py (copies in project files gift-life-sim/tools/people-map/).
- How the game uses it: draw the pose picture in place of the standing figure and recolor top, sleeves, bottoms and shoes from the outfit worn (sleeves take the top's sleeve color, or skin for bare arms), skin from the skin tone, hair from the hair shade. The drawn hair is a bun (Sarah) or short (Keegan); a hair or hat layer can be pasted over the head. Dresses and skirts show as top + bottoms in the dress color (simplified). Anchor: bottom center of each picture, feet on the last row (sleep: the body's lowest row).

- This pose: Sarah and Keegan kissing, side view, one picture of the pair (bible, Action poses: hug and kiss are one picture). References: both map figures. Shrunk 42/54. Part map: Sarah's top red, Keegan's top green, Sarah's bottoms blue, Keegan's bottoms yellow, skin magenta, hair cyan, shoes and outlines fixed.
- Job fedf17b9-5c78-46ae-a18d-ff67fb92740a try 1.
- Not as the bible draws it today (the far one facing you, the near one's back to you): PixelLab drew both from the side. The Developer can keep the code hug for the front view.
