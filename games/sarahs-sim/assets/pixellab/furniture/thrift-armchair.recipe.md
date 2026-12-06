# thrift-armchair (PixelLab, game size), Dec 6, 2026

- front: 26x30 px; code drawing at the same turn (empty) is 20x40; anchor [13, 18]
- back: 26x26 px; code drawing at the same turn (empty) is 20x36; anchor [13, 14]
- Made with create-8-direction-object (object 1be59754-2fdf-41b1-9afa-472eabc65aa8), view high top-down, 48 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small retro armchair in plain light grey fabric with thin pale blue legs, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 36x41; back shrunk from 36x36).
- Part map: by color. #ff0000 = fabric, #00ff00 = legs. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
