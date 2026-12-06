# fire-pit (PixelLab, game size), Dec 6, 2026

- front: 27x23 px; the code drawing at the same turn (empty) is 23x22; anchor [12, 11]
- back: 27x24 px; the code drawing at the same turn (empty) is 23x22; anchor [11, 12]
- Made with create-8-direction-object (object 82e97b27-f0d7-4a83-8255-f6e593566827, second try), view high top-down, 29 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute low round backyard fire pit, a ring of plain light grey stones on the ground with a small campfire in the middle, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = stone. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
