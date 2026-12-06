# sundial (PixelLab, game size), Dec 6, 2026

- front: 18x22 px; the code drawing at the same turn (empty) is 14x22; anchor [8, 12]
- back: 18x21 px; the code drawing at the same turn (empty) is 15x21; anchor [8, 12]
- Made with create-8-direction-object (object 5f1abf6a-36ea-4633-a217-9ce8b594ad49, second try), view high top-down, 28 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute garden sundial, a short round pale light grey stone pedestal with a flat golden yellow brass dial on top, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = stone, #00ff00 = dial. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
