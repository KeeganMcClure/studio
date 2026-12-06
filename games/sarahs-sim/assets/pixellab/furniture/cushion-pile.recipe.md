# cushion-pile (PixelLab, game size), Dec 6, 2026

- front: 28x24 px; code drawing at the same turn (empty) is 31x24; anchor [8, 6]
- back: 32x25 px; code drawing at the same turn (empty) is 31x25; anchor [10, 7]
- Made with create-8-direction-object (object bf2ec401-09b4-4946-acca-ab260e3bb1f4), view high top-down, 38 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute pile of big floor cushions, some in plain light grey and some in pale blue, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 38x32; back shrunk from 40x31).
- Part map: by color. #ff0000 = a, #00ff00 = b. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
