# light-post (PixelLab, game size), Dec 6, 2026

- front: 20x51 px; the code drawing at the same turn (empty) is 28x51; anchor [10, 42]
- back: 19x51 px; the code drawing at the same turn (empty) is 28x51; anchor [10, 42]
- Made with create-8-direction-object (object 45ce5fc3-47e0-414f-8483-4ed8a91db997, second try), view high top-down, 64 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute tall slim old fashioned street lamp post, a thin plain light grey pole with a small glowing glass lantern on top, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = post. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
