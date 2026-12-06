# big-fern (PixelLab, game size), Dec 6, 2026

- front: 24x25 px; code drawing at the same turn (empty) is 34x25; anchor [11, 14]
- back: 28x25 px; code drawing at the same turn (empty) is 34x25; anchor [13, 14]
- Made with create-8-direction-object (object 0d321b9a-4167-4de2-80a5-de53fd3ea35f), view high top-down, 41 px canvas. The style image was an approved game-size plants piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute big leafy boston fern in a plain light grey pot, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 31x32; back shrunk from 31x28).
- Part map: by color. #ff0000 = pot. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
