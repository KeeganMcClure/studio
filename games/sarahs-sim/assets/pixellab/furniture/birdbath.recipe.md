# birdbath (PixelLab, game size), Dec 6, 2026

- front: 20x23 px; the code drawing at the same turn (empty) is 15x29; anchor [8, 13]
- back: 21x26 px; the code drawing at the same turn (empty) is 16x29; anchor [8, 16]
- Made with create-8-direction-object (object fd74ed6b-7f10-4a69-9422-9bbab99f8116, second try), view high top-down, 36 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute classic garden birdbath, a round shallow bowl on a slim pedestal, all in pale plain light grey stone, blue water in the bowl, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = stone. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
