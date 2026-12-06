# single-bed (PixelLab, game size), Dec 6, 2026

- front: 46x43 px; code drawing at the same turn (empty) is 35x43; anchor [28, 24]
- back: 46x34 px; code drawing at the same turn (empty) is 35x34; anchor [28, 15]
- Made with create-8-direction-object (object f58cb5a8-a44a-4892-9bec-643d19c2e5af), view high top-down, 52 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute single bed with a warm light wood frame and headboard, pale blue quilt, white sheets and pillow, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 49x46; back shrunk from 51x38).
- Part map: by color. #ff0000 = wood, #00ff00 = quilt, #0000ff = sheets. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
