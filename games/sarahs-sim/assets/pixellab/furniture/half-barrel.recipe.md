# half-barrel (PixelLab, game size), Dec 6, 2026

- front: 21x21 px; the code drawing at the same turn (empty) is 19x21; anchor [9, 10]
- back: 21x22 px; the code drawing at the same turn (empty) is 20x21; anchor [8, 11]
- Made with create-8-direction-object (object ea1ce2b8-62c9-4879-9ee4-8f5b615a3320), view high top-down, 26 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute half wine barrel planter, warm light wood staves with two pale blue metal bands, empty, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = bands. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
