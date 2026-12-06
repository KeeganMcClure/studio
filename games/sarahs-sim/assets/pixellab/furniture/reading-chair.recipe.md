# reading-chair (PixelLab, game size), Dec 6, 2026

- front: 44x48 px; code drawing at the same turn (empty) is 35x51; anchor [28, 29]
- back: 46x37 px; code drawing at the same turn (empty) is 35x42; anchor [28, 18]
- Made with create-8-direction-object (object d7d8115f-5a82-49c1-a86b-43033e55b165), view high top-down, 62 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute comfy reading chair with a matching footstool, plain light grey fabric, short warm light wood legs, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (back shrunk from 46x37).
- Part map: by color. #ff0000 = fabric, #00ff00 = wood. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
