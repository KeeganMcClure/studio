# stone-fireplace (PixelLab, game size), Dec 6, 2026

- front: 43x59 px; code drawing at the same turn (empty) is 33x59; anchor [16, 40]
- back: 46x58 px; code drawing at the same turn (empty) is 36x58; anchor [16, 39]
- Made with create-8-direction-object (object 712017f3-7ee7-4dc8-8522-7e8aa36ed59f), view high top-down, 71 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute stone fireplace with plain light grey stones and a pale blue painted wooden mantel, a small fire, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 47x65; back shrunk from 48x61).
- Part map: by color. #ff0000 = stone, #00ff00 = mantel. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
- Dec 7, 2026: back shrunk 38x49 -> 35x45 (box filter, own colors) so the turned view isn't more than 10% wider than the code drawing at that turn; anchor and prop points scaled with it.
