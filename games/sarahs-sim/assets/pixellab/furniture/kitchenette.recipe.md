# kitchenette (PixelLab, game size), Dec 6, 2026

- front: 35x39 px; code drawing at the same turn (empty) is 31x40; anchor [12, 21]
- back: 33x35 px; code drawing at the same turn (empty) is 31x42; anchor [11, 17]
- Made with create-8-direction-object (object a5249933-e65f-46ad-b21b-6ff6ffd5d397), view high top-down, 48 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small kitchenette counter, plain light grey cabinets, a pale blue countertop with a little sink, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed.
- Part map: by color. #ff0000 = cabinet, #00ff00 = top. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
