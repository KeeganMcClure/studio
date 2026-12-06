# calm-wingback (PixelLab, game size), Dec 6, 2026

- front: 30x37 px; code drawing at the same turn (empty) is 23x52; anchor [16, 24]
- back: 30x34 px; code drawing at the same turn (empty) is 23x48; anchor [14, 21]
- Made with create-8-direction-object (object 7a19bec6-75a7-475d-926e-cb8ca5d73b6d), view high top-down, 63 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall wingback armchair in plain light grey fabric, short warm light wood legs, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 41x51; back shrunk from 40x46).
- Part map: by color. #ff0000 = fabric, #00ff00 = wood. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
