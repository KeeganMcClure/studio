# window-seat-cushion (PixelLab, game size), redone Dec 6, 2026

- front: 33x30 px; code drawing at the same turn (empty) is 33x40; anchor [11, 11]
- back: 33x30 px; code drawing at the same turn (empty) is 33x36; anchor [11, 11]
- Made with create-8-direction-object (object c5e0326c-7d76-4cb8-a3e3-d64e44b68c1f), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute long window seat bench, a light grey fabric seat cushion with two pale blue pillows, on a warm light wood base, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 40x36; back shrunk from 40x36).
- Part map: by color. #ff0000 = fabric, #00ff00 = pillow. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
