# christmas-tree (PixelLab, game size), Dec 6, 2026

- front: 38x56 px; code drawing at the same turn is 38x69; anchor [19, 43]
- back: 38x56 px; code drawing at the same turn is 38x69; anchor [19, 43]
- The tree looks the same from every side, so back is the same picture as front.
- Made with create-1-direction-object (object d49eda58-fca1-49f1-9b31-3b4ddf2ae03b, slot 0 of 16), style images = the approved game-size fridge, floor lamp and monstera padded to 72x72, view top-down.
- Description: "cozy cute Christmas tree, a full rounded pine tree about 38 pixels wide and 66 pixels tall with warm fairy lights, red and gold ornaments and a gold star on top, standing in a plain light grey woven basket, isometric, alone on an empty background, no presents, no floor, soft light from the upper left, dark outline"; item description "Christmas tree in a light grey woven basket, warm fairy lights, red and gold ornaments, gold star on top".
- Clean-up: alpha cut at 50%, trimmed (46x68), box-shrunk to fit the code width and snapped back to its own colors.
- Part map: light grey pixels in the bottom 14 rows = basket; everything else fixed. Twinkle stays code.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
