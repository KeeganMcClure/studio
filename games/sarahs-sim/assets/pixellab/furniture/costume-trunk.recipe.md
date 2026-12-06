# costume-trunk (PixelLab, game size), Dec 6, 2026

- front: 23x24 px; code drawing at the same turn (empty) is 18x29; anchor [12, 12]
- back: 23x24 px; code drawing at the same turn (empty) is 18x29; anchor [12, 12]
- Made with create-8-direction-object (object e70ca857-d45c-4abb-a111-bebad909fa02), view high top-down, 35 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute old costume trunk in plain light grey with pale blue bands and a latch, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 26x27; back shrunk from 26x27).
- Part map: by color. #ff0000 = trunk, #00ff00 = bands. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
