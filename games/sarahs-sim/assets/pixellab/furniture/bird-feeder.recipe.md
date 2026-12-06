# bird-feeder (PixelLab, game size), Dec 6, 2026

- front: 13x29 px; the code drawing at the same turn (empty) is 10x43; anchor [6, 21]
- back: 13x30 px; the code drawing at the same turn (empty) is 10x43; anchor [6, 22]
- Made with create-8-direction-object (object f3b95213-de8a-45b7-b8b4-644e36c36039, second try), view high top-down, 54 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall bird feeder, a small plain light grey wooden birdhouse shaped feeder on top of a long thin wooden pole stuck in the ground, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = feeder. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
