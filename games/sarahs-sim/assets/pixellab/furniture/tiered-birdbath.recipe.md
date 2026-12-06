# tiered-birdbath (PixelLab, game size), Dec 6, 2026

- front: 25x35 px; the code drawing at the same turn (empty) is 19x39; anchor [11, 24]
- back: 25x33 px; the code drawing at the same turn (empty) is 19x39; anchor [10, 22]
- Made with create-8-direction-object (object 0962f875-f175-4272-9d56-7e9ac84bd76e, second try), view high top-down, 49 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall garden fountain birdbath with two round bowls stacked, pale plain light grey stone, blue water, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = stone. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
