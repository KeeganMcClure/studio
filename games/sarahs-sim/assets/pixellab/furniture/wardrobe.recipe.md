# wardrobe (PixelLab, game size), redone Dec 6, 2026

- front: 30x55 px; code drawing at the same turn (empty) is 30x70; anchor [9, 38]
- back: 30x49 px; code drawing at the same turn (empty) is 30x70; anchor [10, 31]
- Made with create-8-direction-object (object b04987ec-50be-48dc-a628-e19ca82cb58a), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute tall wooden wardrobe with two doors, warm light wood, small round knobs in pale blue, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 39x71; back shrunk from 44x72).
- Part map: by color. #ff0000 = wood, #00ff00 = knob. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
