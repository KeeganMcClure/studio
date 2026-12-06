# rocking-chair (PixelLab, game size), Dec 6, 2026

- front: 31x41 px; code drawing at the same turn (empty) is 24x46; anchor [16, 28]
- back: 32x39 px; code drawing at the same turn (empty) is 25x43; anchor [16, 26]
- Made with create-8-direction-object (object 7b69629a-ba37-4541-956e-47e3a7b94db1), view high top-down, 56 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute wooden rocking chair in warm light wood with a pale blue seat cushion, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 35x46; back shrunk from 35x42).
- Part map: by color. #ff0000 = wood, #00ff00 = cushion. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
