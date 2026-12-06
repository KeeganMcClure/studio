# desk (PixelLab, game size), redone Dec 6, 2026

- front: 35x35 px; code drawing at the same turn (empty) is 32x40; anchor [12, 17]
- back: 32x30 px; code drawing at the same turn (empty) is 32x40; anchor [10, 12]
- Made with create-8-direction-object (object 6180be48-b4e6-4475-b190-8cacf9ef5020), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute wooden writing desk, warm light wood top and frame, a column of three drawers on one side with drawer fronts painted pale blue, empty, nothing on it, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (back shrunk from 36x34).
- Part map: by color. #ff0000 = wood, #00ff00 = drawers. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
