# cat-beds (PixelLab, game size), Dec 6, 2026

- front: 26x21 px; code drawing at the same turn (empty) is 30x21; anchor [5, 4]
- back: 25x19 px; code drawing at the same turn (empty) is 26x19; anchor [8, 4]
- Made with create-8-direction-object (object 97cc3d21-b348-4624-97bd-8da0e317ccce), view high top-down, 36 px canvas. The style image was an approved game-size decor piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute two round cat beds side by side, plain light grey bed rims with pale blue cushions, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 32x26; back shrunk from 32x24).
- Part map: by color. #ff0000 = bed, #00ff00 = cushion. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
