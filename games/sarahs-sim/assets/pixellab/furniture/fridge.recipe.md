# fridge (PixelLab, game size), Dec 6, 2026

- front: 24x60 px; code drawing at the same turn (empty) is 22x67; anchor [12, 47]; from 32x57 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays a tall fridge)
- back: 24x60 px; code drawing at the same turn (empty) is 22x67; anchor [12, 47]; from 32x57 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays a tall fridge)
- Made with create-8-direction-object (object 217758ab-d011-4f56-9584-15b11c66871c), view high top-down, 64 px canvas, style image an approved game-size storage piece padded square. front = south-west, back = north-east.
- Description: "cozy cute very tall narrow modern refrigerator, much taller than wide, small freezer door on top and a long door below, body in plain light grey, long door handles in pale blue, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = body, #00ff00 = handle. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- The code fridge opens (shows its lit inside); this picture is the closed fridge only, so the open look stays code.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
