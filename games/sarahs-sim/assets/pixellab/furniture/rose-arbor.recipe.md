# rose-arbor (PixelLab, game size), Dec 6, 2026

- front: 40x53 px; the code drawing at the same turn (empty) is 31x68; anchor [16, 36]
- back: 40x54 px; the code drawing at the same turn (empty) is 31x68; anchor [12, 37]
- Made with create-8-direction-object (object b7d7f10d-66ff-41d8-aa30-2689fb1334d8, second try), view high top-down, 84 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute garden arbor arch made of plain light grey painted wood lattice, covered in climbing green leaves with many big pale blue rose flowers, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = rose. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
