# outdoor-rug (PixelLab, game size), Dec 6, 2026

- front: 37x23 px; the code drawing at the same turn (empty) is 42x23; anchor [18, 1]
- back: 38x23 px; the code drawing at the same turn (empty) is 42x23; anchor [19, 1]
- Made with create-8-direction-object (object 09d9c4d2-ed71-400d-b67f-eb7903d9d3ea), view high top-down, 52 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute flat outdoor rug lying on the ground, plain light grey with two pale blue stripes, flat, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = rug, #00ff00 = stripe. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
