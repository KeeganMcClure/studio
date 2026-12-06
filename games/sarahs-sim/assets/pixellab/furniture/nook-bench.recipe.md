# nook-bench (PixelLab, game size), Dec 6, 2026

- front: 27x40 px; code drawing at the same turn (empty) is 31x40; anchor [8, 22]
- back: 26x36 px; code drawing at the same turn (empty) is 31x36; anchor [8, 18]
- Made with create-8-direction-object (object 60a4ff22-9b36-42f0-8155-371fe6fbe60b), view high top-down, 48 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute window nook bench in warm light wood with a pale blue seat cushion, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 30x45; back shrunk from 30x42).
- Part map: by color. #ff0000 = wood, #00ff00 = cushion. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
