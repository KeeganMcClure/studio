# bistro-set (PixelLab, game size), Dec 6, 2026

- front: 38x37 px; the code drawing at the same turn (empty) is 29x37; anchor [14, 20]
- back: 37x37 px; the code drawing at the same turn (empty) is 29x35; anchor [13, 20]
- Made with create-8-direction-object (object fbae96b6-11e8-4ee6-9dbe-a85816f7152b), view high top-down, 46 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute outdoor bistro set, a small round table and two chairs in pale blue wrought iron, the chair seat cushions in plain light grey, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = iron, #00ff00 = seat. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
