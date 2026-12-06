# bunk-bed (PixelLab, game size), Dec 6, 2026

- front: 46x51 px; code drawing at the same turn (empty) is 35x65; anchor [28, 32]
- back: 46x54 px; code drawing at the same turn (empty) is 35x65; anchor [28, 35]
- Made with create-8-direction-object (object 8783b0cf-bed5-400a-8201-e1b139faaa29), view high top-down, 78 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute bunk bed with two beds stacked, warm light wood frame and little ladder, pale blue quilts, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 58x65; back shrunk from 53x63).
- Part map: by color. #ff0000 = wood, #00ff00 = quilt. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
