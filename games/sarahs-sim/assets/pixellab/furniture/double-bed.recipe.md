# double-bed (PixelLab, game size), Dec 6, 2026
Redrawn from the couple's own photos (their real piece).

- front: 67x63 px; the code drawing at the same turn (empty) is 57x58; anchor [39, 33]
- back: 53x45 px; the code drawing at the same turn (empty) is 57x45; anchor [32, 15]
- Made with create-8-direction-object (object 4fe4ded6-1ffc-49ea-b377-d35b2203f0a9), view high top-down, 72 px canvas. The style image was an approved game-size beds piece, padded to a square. front = the south-west turn, back = the north-east turn.
- Description: "cozy cute double bed with a black wrought iron metal frame, the headboard and footboard made of thin curved arched metal bars, painted plain light grey, a pale blue quilt, white sheets and two white pillows, empty, isometric, soft light from the upper left, dark outline".
- Clean-up: alpha cut at 50%, stray bits removed, trimmed; box-shrunk to the code drawing's height when bigger (width allowed up to 1.3x the code width) and snapped back to its own colors.
- Part map: by color. #ff0000 = wood, #00ff00 = quilt, #0000ff = sheets. Outlines, leaves, glass, fire and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
