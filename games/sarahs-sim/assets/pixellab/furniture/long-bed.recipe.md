# long-bed (PixelLab, game size), Dec 6, 2026

- front: 38x33 px; the code drawing at the same turn (empty) is 44x33; anchor [8, 9]
- back: 38x33 px; the code drawing at the same turn (empty) is 44x33; anchor [8, 9]
- Made with create-8-direction-object (object 51fc2c71-2882-4f25-a6e2-bd28b4301343), view high top-down, 55 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute long raised garden bed, a long low box of plain light grey boards filled with dark brown soil, empty, no plants, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = soil. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
