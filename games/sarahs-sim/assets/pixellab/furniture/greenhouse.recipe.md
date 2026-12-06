# greenhouse (PixelLab, game size), Dec 6, 2026

- front: 60x59 px; the code drawing at the same turn (empty) is 46x63; anchor [30, 35]
- back: 60x60 px; the code drawing at the same turn (empty) is 46x63; anchor [30, 36]
- Made with create-8-direction-object (object 684610cf-329b-4b05-bfa8-e618ae03f52f), view high top-down, 79 px canvas. The style image was an approved game-size storage piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute small garden greenhouse with a plain light grey frame and clear glass panes, a warm light wood potting table inside, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = frame, #00ff00 = table. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
