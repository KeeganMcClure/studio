# studio-easel (PixelLab, game size), Dec 6, 2026

- front: 35x61 px; code drawing at the same turn (empty) is 27x61; anchor [18, 49]
- back: 33x61 px; code drawing at the same turn (empty) is 26x61; anchor [16, 49]
- Made with create-8-direction-object (object e5d175bc-cf64-4a45-95a5-6aaabc997c57), view high top-down, 74 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall artist studio easel in warm light wood holding a pale blue canvas, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 40x69; back shrunk from 36x67).
- Part map: by color. #ff0000 = wood, #00ff00 = canvas. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
