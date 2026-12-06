# kitchen-stool (PixelLab, game size), Dec 6, 2026

- front: 17x26 px; code drawing at the same turn (empty) is 13x29; anchor [7, 16]
- back: 17x24 px; code drawing at the same turn (empty) is 13x29; anchor [7, 14]
- Made with create-8-direction-object (object d6b9fd19-e0d0-46be-bb4f-f8f3ae513955), view high top-down, 35 px canvas. The style image was an approved game-size seating piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute kitchen bar stool, round seat in plain light grey, tall legs painted pale blue, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 20x31; back shrunk from 20x28).
- Part map: by color. #ff0000 = seat, #00ff00 = legs. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
