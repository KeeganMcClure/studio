# lights-bench (PixelLab, game size), Dec 6, 2026

- front: 38x47 px; the code drawing at the same turn (empty) is 29x62; anchor [14, 30]
- back: 38x48 px; the code drawing at the same turn (empty) is 29x60; anchor [14, 31]
- Made with create-8-direction-object (object a07566fa-1771-498d-a0f3-80d6dc14fba4), view high top-down, 78 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute garden bench under a small arch strung with lights, warm light wood slats, pale blue iron frame and arch, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = iron. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
