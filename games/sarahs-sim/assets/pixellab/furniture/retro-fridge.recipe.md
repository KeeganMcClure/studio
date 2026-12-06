# retro-fridge (PixelLab, game size), Dec 6, 2026

- front: 22x51 px; code drawing at the same turn (empty) is 20x67; anchor [11, 39]; from 32x53 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays a tall fridge)
- back: 22x50 px; code drawing at the same turn (empty) is 20x67; anchor [11, 38]; from 32x52 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays a tall fridge)
- Made with create-8-direction-object (object 7731fdb8-5bdb-445b-9c13-d1af064497dc), view high top-down, 64 px canvas, style image an approved game-size storage piece padded square. front = south-west, back = north-east.
- Description: "cozy cute very tall narrow rounded 1950s retro refrigerator, much taller than wide, soft rounded top corners, body in plain light grey, a chrome lever handle in pale blue, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = body, #00ff00 = handle. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- The code fridge opens (shows its lit inside); this picture is the closed fridge only, so the open look stays code.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
