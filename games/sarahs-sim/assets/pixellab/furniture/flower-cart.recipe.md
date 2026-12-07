# flower-cart (PixelLab, game size), Dec 6, 2026

- front: 29x24 px; code drawing at the same turn (empty) is 22x33; anchor [16, 13]
- back: 25x20 px; code drawing at the same turn (empty) is 19x33; anchor [11, 9]
- Made with create-8-direction-object (object 4e1bbc4f-539c-4382-91a8-d2e585c4838b), view high top-down, 40 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small flower cart in plain light grey with flowers in buckets, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 34x28; back shrunk from 34x28).
- Part map: by color. #ff0000 = cart. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
- Dec 7, 2026: front shrunk 23x19 -> 19x16 (box filter, own colors) so the turned view isn't more than 10% wider than the code drawing at that turn; anchor and prop points scaled with it.
