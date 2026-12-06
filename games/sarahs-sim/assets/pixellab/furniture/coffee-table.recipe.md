# coffee-table (PixelLab, game size), redone Dec 6, 2026

- front: 32x29 px; code drawing at the same turn (empty) is 30x33; anchor [11, 12]
- back: 31x27 px; code drawing at the same turn (empty) is 30x33; anchor [10, 10]
- Made with create-8-direction-object (object 43960e25-5ca0-45d3-92ff-fdb8d5f5fdda), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute rectangular coffee table with a lower shelf, warm light wood top and shelf, four legs painted pale blue, empty, nothing on it, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed.
- Part map: by color. #ff0000 = wood, #00ff00 = legs. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
