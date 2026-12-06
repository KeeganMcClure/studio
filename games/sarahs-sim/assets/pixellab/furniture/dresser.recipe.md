# dresser (PixelLab, game size), redone Dec 6, 2026

- front: 31x44 px; code drawing at the same turn (empty) is 30x43; anchor [10, 27]
- back: 31x44 px; code drawing at the same turn (empty) is 30x43; anchor [10, 27]
- Made with create-8-direction-object (object bf8da5d4-4816-4b2a-973d-638614e29871), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute chest of drawers, warm light wood, small round knobs in pale blue, empty, nothing on top, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed.
- Part map: by color. #ff0000 = wood, #00ff00 = knob. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
