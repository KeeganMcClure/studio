# cat-tree-big (PixelLab, game size), Dec 6, 2026

- front: 24x66 px; code drawing at the same turn (empty) is 22x82; anchor [12, 53]; from 40x78 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays tall)
- back: 24x64 px; code drawing at the same turn (empty) is 22x78; anchor [12, 51]; from 40x76 (shrunk to 1.1x the code width; height stretched up to 1.4x the width factor so it stays tall)
- Made with create-8-direction-object (object 444bb223-ab1a-4937-b625-fe7eb905beda), view high top-down, 96 px canvas, style image an approved game-size storage piece padded square. front = south-west, back = north-east.
- Description: "cozy cute very tall narrow cat tree tower, much taller than wide, three round carpeted platforms and a little cubby house, the carpet in plain light grey, the posts wrapped in golden yellow sisal rope, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = carpet, #00ff00 = post. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
