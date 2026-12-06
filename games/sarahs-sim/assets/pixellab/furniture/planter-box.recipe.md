# planter-box (PixelLab, game size), Dec 6, 2026

- front: 23x23 px; the code drawing at the same turn (empty) is 18x25; anchor [12, 11]
- back: 23x23 px; the code drawing at the same turn (empty) is 18x25; anchor [12, 11]
- Made with create-8-direction-object (object 06180f5c-01c0-4c5d-99b0-17a26b0f81b6, second try), view high top-down, 31 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small square wooden planter box painted plain light grey, filled with dark brown soil, empty, no plants, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = box, #00ff00 = soil. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
