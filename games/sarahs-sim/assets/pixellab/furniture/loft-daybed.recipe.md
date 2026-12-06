# loft-daybed (PixelLab, game size), Dec 6, 2026

- front: 43x40 px; code drawing at the same turn (empty) is 33x49; anchor [16, 22]
- back: 43x32 px; code drawing at the same turn (empty) is 33x45; anchor [16, 14]
- Made with create-8-direction-object (object dda231c4-df61-45b8-a468-caf60cc27b86), view high top-down, 59 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute loft daybed, a raised bed on a warm light wood frame, pale blue quilt, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 57x53; back shrunk from 56x42).
- Part map: by color. #ff0000 = frame, #00ff00 = quilt. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
