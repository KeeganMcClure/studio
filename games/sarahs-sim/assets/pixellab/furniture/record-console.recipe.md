# record-console (PixelLab, game size), Dec 6, 2026

- front: 26x28 px; code drawing at the same turn (empty) is 20x37; anchor [13, 15]
- back: 26x29 px; code drawing at the same turn (empty) is 20x37; anchor [13, 16]
- Made with create-8-direction-object (object fb599afa-e091-43d0-98ad-7cd1a062878d), view high top-down, 45 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute retro record player console in warm light wood with a pale blue lid, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 33x36; back shrunk from 33x37).
- Part map: by color. #ff0000 = wood, #00ff00 = lid. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
