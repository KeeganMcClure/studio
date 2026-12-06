# garden-bench (PixelLab, game size), Dec 6, 2026

- front: 37x41 px; the code drawing at the same turn (empty) is 29x41; anchor [13, 24]
- back: 38x38 px; the code drawing at the same turn (empty) is 29x38; anchor [14, 21]
- Made with create-8-direction-object (object 6ad32ade-471b-49ce-ba0b-d44ff7e14b21, second try), view high top-down, 51 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute garden bench with a backrest and armrests, warm light wood slats, pale blue curly cast iron sides and legs, empty, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = iron. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
