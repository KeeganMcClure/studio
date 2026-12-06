# corner-counter (PixelLab, game size), Dec 6, 2026

- front: 31x25 px; code drawing at the same turn (empty) is 24x34; anchor [16, 14]
- back: 31x25 px; code drawing at the same turn (empty) is 24x34; anchor [16, 14]
- Made with create-8-direction-object (object 9c9c72e3-ffb8-4f95-9745-0c4a18079ae5), view high top-down, 41 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute L-shaped kitchen corner counter, plain light grey cabinets, a pale blue countertop, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 36x29; back shrunk from 37x30).
- Part map: by color. #ff0000 = cabinet, #00ff00 = top. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
