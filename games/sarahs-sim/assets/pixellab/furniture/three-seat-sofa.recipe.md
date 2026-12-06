# three-seat-sofa (PixelLab, game size), redone Dec 6, 2026

- front: 42x38 px; code drawing at the same turn (empty) is 47x53; anchor [10, 14]
- back: 45x37 px; code drawing at the same turn (empty) is 46x50; anchor [12, 13]
- Made with create-8-direction-object (object e94e8b1b-75c1-452a-b84e-ef94542158e1), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute three-seat sofa with a soft plump rounded back and rolled arms, the sofa body and arms in plain light grey fabric, three seat cushions in pale blue, small dark brown wooden feet, empty, no pillows, no throw, isometric, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed.
- Part map: by color. #ff0000 = fabric, #00ff00 = cushion, #0000ff = wood. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
