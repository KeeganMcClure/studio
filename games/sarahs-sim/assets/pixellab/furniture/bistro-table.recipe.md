# bistro-table (PixelLab, game size), Dec 6, 2026

- front: 21x19 px; code drawing at the same turn (empty) is 16x25; anchor [10, 9]
- back: 21x19 px; code drawing at the same turn (empty) is 16x25; anchor [10, 9]
- Made with create-8-direction-object (object 8609d27c-9295-48ed-b449-91a794856954), view high top-down, 30 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small round bistro table, light grey round top, thin pale blue metal legs, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 25x23; back shrunk from 24x22).
- Part map: by color. #ff0000 = top, #00ff00 = metal. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
