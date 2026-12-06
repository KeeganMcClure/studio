# snack-table (PixelLab, game size), Dec 6, 2026

- front: 26x24 px; code drawing at the same turn (empty) is 20x35; anchor [13, 12]
- back: 26x24 px; code drawing at the same turn (empty) is 20x35; anchor [13, 12]
- Made with create-8-direction-object (object 25235f15-d9a1-4c2e-bd2f-7fc461c47ed2), view high top-down, 42 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small square snack table in warm light wood, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 32x29; back shrunk from 32x29).
- Part map: by color. #ff0000 = wood. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
