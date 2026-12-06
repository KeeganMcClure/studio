# loveseat (PixelLab, game size), Dec 6, 2026

- front: 44x39 px; code drawing at the same turn (empty) is 34x44; anchor [17, 21]
- back: 43x37 px; code drawing at the same turn (empty) is 33x41; anchor [16, 19]
- Made with create-8-direction-object (object a8c0f06a-a812-4d11-94b3-6667517ce06e), view high top-down, 53 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small loveseat with a rounded back, cushions and body in plain light grey fabric, short legs in warm light wood, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 46x41; back shrunk from 43x37).
- Part map: by color. #ff0000 = fabric, #00ff00 = wood. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
