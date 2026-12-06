# raised-bed (PixelLab, game size), Dec 6, 2026

- front: 35x26 px; the code drawing at the same turn (empty) is 33x27; anchor [12, 8]
- back: 36x27 px; the code drawing at the same turn (empty) is 33x27; anchor [12, 9]
- Made with create-8-direction-object (object fd4dfe4b-f117-4413-81fb-2666838cd64d), view high top-down, 41 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute raised garden bed, a low rectangular box of plain light grey boards filled with dark brown soil, empty, no plants, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = soil. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
