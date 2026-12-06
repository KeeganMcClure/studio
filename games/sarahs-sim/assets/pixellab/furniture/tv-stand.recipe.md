# tv-stand (PixelLab, game size), redone Dec 6, 2026

- front: 29x33 px; code drawing at the same turn (empty) is 29x51; anchor [9, 16]
- back: 29x38 px; code drawing at the same turn (empty) is 29x50; anchor [9, 21]
- Made with create-8-direction-object (object 66506998-c674-47d3-9b9a-3f43ce4eb604), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute low wooden TV stand with a flat TV on top, warm light wood cabinet, the TV with a black frame and a pale blue screen, empty, nothing else on it, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 36x41; back shrunk from 37x48).
- Part map: by color. #ff0000 = wood, #00ff00 = screen. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
