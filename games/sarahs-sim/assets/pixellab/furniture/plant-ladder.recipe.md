# plant-ladder (PixelLab, game size), Dec 6, 2026

- front: 27x39 px; code drawing at the same turn (empty) is 21x59; anchor [14, 27]
- back: 27x40 px; code drawing at the same turn (empty) is 21x59; anchor [13, 28]
- Made with create-8-direction-object (object df9dc21b-7690-4495-814a-20e4ef678208), view high top-down, 71 px canvas. The style image was an approved game-size plants piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute leaning ladder plant shelf in warm light wood with small potted plants, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height (width allowed up to 1.3x the code width) and snapped back to its own colors (front shrunk from 50x71; back shrunk from 49x72).
- Part map: by color. #ff0000 = wood. Outlines, leaves, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
