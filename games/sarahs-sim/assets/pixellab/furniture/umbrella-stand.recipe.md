# umbrella-stand (PixelLab, game size), Dec 6, 2026

- front: 17x30 px; code drawing at the same turn (empty) is 13x36; anchor [7, 20]
- back: 17x28 px; code drawing at the same turn (empty) is 13x35; anchor [6, 19]
- Made with create-8-direction-object (object f4d364a0-44ab-4145-9fac-f225357ae8ad), view high top-down, 44 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute umbrella stand, a plain light grey tall cylinder with two umbrellas, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 20x36; back shrunk from 21x35).
- Part map: by color. #ff0000 = stand. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
