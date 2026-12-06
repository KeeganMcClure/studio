# kitchen-island (PixelLab, game size), Dec 6, 2026

- front: 42x41 px; code drawing at the same turn (empty) is 33x41; anchor [16, 23]
- back: 41x41 px; code drawing at the same turn (empty) is 33x41; anchor [15, 23]
- Made with create-8-direction-object (object 1944797d-6b75-47e2-82ba-d2cc5a87901d), view high top-down, 50 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute kitchen island, plain light grey cabinet base with doors, a pale blue countertop, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed.
- Part map: by color. #ff0000 = cabinet, #00ff00 = top. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
