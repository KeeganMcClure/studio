# wicker-chair (PixelLab, game size), Dec 6, 2026

- front: 32x47 px; code drawing at the same turn (empty) is 25x45; anchor [16, 35]
- back: 30x49 px; code drawing at the same turn (empty) is 25x45; anchor [14, 37]
- Made with create-8-direction-object (object afd7ce46-8139-42f9-88a5-4e4c547dca66), view high top-down, 54 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute round wicker egg chair in light grey wicker with a pale blue seat cushion, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed.
- Part map: by color. #ff0000 = wicker, #00ff00 = cushion. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
