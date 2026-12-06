# clay-pot (PixelLab, game size), Dec 6, 2026

- front: 19x21 px; the code drawing at the same turn (empty) is 15x21; anchor [8, 11]
- back: 20x20 px; the code drawing at the same turn (empty) is 15x21; anchor [8, 10]
- Made with create-8-direction-object (object 0a536a88-90be-4d1a-bb5c-998f9c32b5f0), view high top-down, 26 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute empty round flower pot in plain light grey clay, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = pot. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
