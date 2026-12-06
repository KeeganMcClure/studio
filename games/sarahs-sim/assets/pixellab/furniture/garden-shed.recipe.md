# garden-shed (PixelLab, game size), Dec 6, 2026

- front: 57x63 px; the code drawing at the same turn (empty) is 45x63; anchor [29, 39]
- back: 58x58 px; the code drawing at the same turn (empty) is 45x63; anchor [30, 34]
- Made with create-8-direction-object (object 550da937-cab8-4bb0-8b9b-9108eccc11de), view high top-down, 79 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small garden shed, plain light grey board walls, a pale blue roof, a warm light wood door, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wall, #00ff00 = roof, #0000ff = door. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
