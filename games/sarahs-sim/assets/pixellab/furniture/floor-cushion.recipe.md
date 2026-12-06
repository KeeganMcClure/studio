# floor-cushion (PixelLab, game size), Dec 6, 2026

- front: 16x15 px; code drawing at the same turn (empty) is 20x15; anchor [7, 4]
- back: 19x16 px; code drawing at the same turn (empty) is 20x16; anchor [8, 5]
- Made with create-8-direction-object (object 639d8c7d-2e33-47da-af47-37f48a6adf94), view high top-down, 24 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute big round floor cushion pouf in plain light grey fabric, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 22x20; back shrunk from 22x19).
- Part map: by color. #ff0000 = fabric. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
