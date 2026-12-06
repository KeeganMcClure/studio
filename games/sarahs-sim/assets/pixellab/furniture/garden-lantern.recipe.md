# garden-lantern (PixelLab, game size), Dec 6, 2026

- front: 14x19 px; the code drawing at the same turn (empty) is 11x22; anchor [6, 10]
- back: 16x20 px; the code drawing at the same turn (empty) is 12x22; anchor [6, 11]
- Made with create-8-direction-object (object ea5370f8-aed0-405e-92b9-9b2cdd230eb6, second try), view high top-down, 28 px canvas. The style image was an approved game-size tables piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small square garden lantern standing on the ground, plain light grey metal frame with glass sides and a glowing candle inside, bright and light colors, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = metal. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
