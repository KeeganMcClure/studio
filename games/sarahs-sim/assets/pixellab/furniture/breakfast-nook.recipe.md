# breakfast-nook (PixelLab, game size), Dec 6, 2026

- front: 57x51 px; code drawing at the same turn (empty) is 46x51; anchor [28, 27]
- back: 55x41 px; code drawing at the same turn (empty) is 46x41; anchor [28, 17]
- Made with create-8-direction-object (object 8eabd8c4-df22-4684-9cad-2d623d249457), view high top-down, 62 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute breakfast nook, a corner bench and small table in warm light wood, pale blue bench cushions, empty table, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 61x55; back shrunk from 62x46).
- Part map: by color. #ff0000 = wood, #00ff00 = cushion. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
