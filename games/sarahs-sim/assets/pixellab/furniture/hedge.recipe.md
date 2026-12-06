# hedge (PixelLab, game size), Dec 6, 2026

- front: 23x25 px; the code drawing at the same turn (empty) is 18x27; anchor [12, 13]
- back: 23x24 px; the code drawing at the same turn (empty) is 18x27; anchor [12, 12]
- Made with create-8-direction-object (object 96cc7a46-5e21-46fe-b788-e5c8db5b184e, second try), view high top-down, 34 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute one square boxy trimmed garden hedge, a neat block of bright green leaves, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = leaf. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
