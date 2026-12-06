# patio-step (PixelLab, game size), Dec 6, 2026

- front: 32x20 px; the code drawing at the same turn (empty) is 31x20; anchor [10, 3]
- back: 31x20 px; the code drawing at the same turn (empty) is 31x20; anchor [10, 3]
- Made with create-8-direction-object (object 4428adab-cc60-42a6-b9d9-30919bd06fcf), view high top-down, 39 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute flat stepping stones path piece, two plain light grey flat stone slabs set in the ground, flat, low, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = stone. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
