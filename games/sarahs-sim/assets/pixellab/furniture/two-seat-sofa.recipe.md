# two-seat-sofa (PixelLab, game size), redone Dec 6, 2026

- front: 36x32 px; code drawing at the same turn (empty) is 36x48; anchor [13, 13]
- back: 35x31 px; code drawing at the same turn (empty) is 35x45; anchor [12, 12]
- Made with create-8-direction-object (object 3cf84ad6-160d-4893-ab00-a21698b15261), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute two-seat loveseat sofa with a soft rounded back and rolled arms, body and arms in plain pink fabric, two seat cushions in pale blue, small dark brown wooden feet, empty, no pillows, no throw, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 49x44; back shrunk from 48x42).
- Part map: by color. #ff0000 = fabric, #00ff00 = cushion, #0000ff = wood. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
