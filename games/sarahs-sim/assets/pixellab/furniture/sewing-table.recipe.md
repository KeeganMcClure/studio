# sewing-table (PixelLab, game size), Dec 6, 2026

- front: 43x45 px; code drawing at the same turn (empty) is 33x54; anchor [16, 27]
- back: 43x48 px; code drawing at the same turn (empty) is 33x48; anchor [16, 30]
- Made with create-8-direction-object (object 1b5ee27c-8248-4393-96f1-8da151fa1f20), view high top-down, 65 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute sewing table in warm light wood with a pale blue sewing machine on top, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 46x48; back shrunk from 45x50).
- Part map: by color. #ff0000 = wood, #00ff00 = machine. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
