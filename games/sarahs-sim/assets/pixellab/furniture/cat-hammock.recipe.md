# cat-hammock (PixelLab, game size), Dec 6, 2026

- front: 26x29 px; code drawing at the same turn (empty) is 20x33; anchor [13, 17]
- back: 26x28 px; code drawing at the same turn (empty) is 20x33; anchor [13, 16]
- Made with create-8-direction-object (object e8e67942-5ff0-4315-a030-f0c289e0b2c1), view high top-down, 40 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute cat hammock, a plain light grey metal frame with a pale blue fabric sling, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 30x33; back shrunk from 30x32).
- Part map: by color. #ff0000 = frame, #00ff00 = sling. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
