# nursery-crib (PixelLab, game size), Dec 6, 2026

- front: 40x44 px; code drawing at the same turn (empty) is 33x44; anchor [14, 26]
- back: 41x44 px; code drawing at the same turn (empty) is 33x44; anchor [15, 26]
- Made with create-8-direction-object (object 3488901e-c169-4bf7-b7a5-4452cc0e4986), view high top-down, 53 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute baby crib with warm light wood bars, pale blue bedding, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 44x48; back shrunk from 45x48).
- Part map: by color. #ff0000 = wood, #00ff00 = bedding. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
