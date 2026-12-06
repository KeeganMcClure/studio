# toilet (PixelLab, game size), redone Dec 6, 2026

- front: 15x22 px; code drawing at the same turn (empty) is 15x31; anchor [6, 12]
- back: 17x18 px; code drawing at the same turn (empty) is 17x28; anchor [8, 8]
- Made with create-8-direction-object (object 357a9cb6-f709-4c46-ac19-b1f2afe0a769), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute small toilet, plain light grey ceramic bowl and tank, the seat and lid in pale blue, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 20x29; back shrunk from 23x24).
- Part map: by color. #ff0000 = ceramic, #00ff00 = seat. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
