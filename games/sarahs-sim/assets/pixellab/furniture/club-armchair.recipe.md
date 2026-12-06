# club-armchair (PixelLab, game size), redone Dec 6, 2026

- front: 23x24 px; code drawing at the same turn (empty) is 25x42; anchor [12, 11]
- back: 23x23 px; code drawing at the same turn (empty) is 24x39; anchor [12, 10]
- Made with create-8-direction-object (object 6ca13500-b705-4951-bb07-fd92db8c103a), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute club armchair with a soft rounded back and rolled arms, body in plain sage green fabric, the seat cushion in pale blue, four short tapered legs in dark brown wood clearly visible under it, empty, no pillow, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed.
- Part map: by color. #ff0000 = fabric, #00ff00 = cushion, #0000ff = wood. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
