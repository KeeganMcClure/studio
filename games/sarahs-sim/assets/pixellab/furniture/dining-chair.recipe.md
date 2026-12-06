# dining-chair (PixelLab, game size), redone Dec 6, 2026

- front: 16x24 px; code drawing at the same turn (empty) is 16x41; anchor [8, 13]
- back: 16x22 px; code drawing at the same turn (empty) is 16x38; anchor [8, 11]
- Made with create-8-direction-object (object d375c16a-25da-4b54-80f9-2ff1424d866f), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute wooden dining chair with a spindle back, warm light wood, a pale blue seat cushion, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 31x46; back shrunk from 31x42).
- Part map: by color. #ff0000 = wood, #00ff00 = cushion. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
