# tea-cart (PixelLab, game size), Dec 6, 2026

- front: 23x27 px; code drawing at the same turn (empty) is 18x39; anchor [12, 15]
- back: 23x24 px; code drawing at the same turn (empty) is 18x43; anchor [12, 12]
- Made with create-8-direction-object (object 5fe4502a-498b-461a-a4ac-6c58698837b5), view high top-down, 47 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small rolling tea cart with a plain light grey metal frame and pale blue trays, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 28x32; back shrunk from 28x29).
- Part map: by color. #ff0000 = frame, #00ff00 = trays. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
