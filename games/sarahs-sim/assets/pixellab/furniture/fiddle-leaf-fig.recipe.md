# fiddle-leaf-fig (PixelLab, game size), Dec 6, 2026

- front: 38x70 px; code drawing at the same turn (empty) is 29x70; anchor [20, 59]
- back: 38x67 px; code drawing at the same turn (empty) is 29x70; anchor [20, 56]
- Made with create-8-direction-object (object d76cd7e3-78b1-47fe-b0c3-0cab9585a214), view high top-down, 84 px canvas. The style image was an approved game-size plants piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall fiddle leaf fig tree with big green leaves in a plain light grey pot, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 41x76; back shrunk from 42x75).
- Part map: by color. #ff0000 = pot. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
