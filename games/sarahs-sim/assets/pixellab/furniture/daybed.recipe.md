# daybed (PixelLab, game size), Dec 6, 2026

- front: 41x40 px; code drawing at the same turn (empty) is 33x40; anchor [15, 22]
- back: 43x34 px; code drawing at the same turn (empty) is 33x36; anchor [16, 16]
- Made with create-8-direction-object (object c594e3f7-b7a7-49fc-820a-92da64cffeeb), view high top-down, 48 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute daybed with a warm light wood frame with backrest and arms, a pale blue mattress, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 45x44; back shrunk from 45x36).
- Part map: by color. #ff0000 = wood, #00ff00 = mattress. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
