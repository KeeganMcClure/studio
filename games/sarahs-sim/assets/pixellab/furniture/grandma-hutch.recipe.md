# grandma-hutch (PixelLab, game size), Dec 6, 2026

- front: 40x64 px; code drawing at the same turn (empty) is 31x73; anchor [14, 46]
- back: 36x61 px; code drawing at the same turn (empty) is 31x71; anchor [12, 43]
- Made with create-8-direction-object (object 36d88d6d-ce66-466d-9ece-90097fe70b12), view high top-down, 84 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall china hutch in warm light wood with glass doors and pale blue plates displayed inside, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed.
- Part map: by color. #ff0000 = wood, #00ff00 = plates. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
