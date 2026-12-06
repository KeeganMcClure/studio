# potting-bench (PixelLab, game size), Dec 6, 2026

- front: 42x51 px; code drawing at the same turn (empty) is 32x66; anchor [15, 33]
- back: 42x45 px; code drawing at the same turn (empty) is 32x62; anchor [16, 27]
- Made with create-8-direction-object (object 4e2b5e91-bf22-4a36-b29a-a428d3f11c0c), view high top-down, 80 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute potting bench in warm light wood with a shelf and small pale blue flower pots, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 58x71; back shrunk from 56x60).
- Part map: by color. #ff0000 = wood, #00ff00 = pots. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
