# sparkling-cider (PixelLab, game size), Dec 6, 2026

- front: 10x16 px; code drawing at the same turn (empty) is 11x16; anchor [4, 8]; from 17x28
- back: 8x16 px; code drawing at the same turn (empty) is 11x16; anchor [2, 8]; from 14x27
- Made with create-8-direction-object (object 93b705d3-b045-4710-bf0b-f8478a9a5af4), view high top-down, 32 px canvas, style image an approved game-size tables piece padded square. front = south-west, back = north-east.
- Description: "cozy cute bottle of sparkling cider in plain light grey glass with a gold foil top, next to one champagne flute with bubbles, the small objects alone with no table, bright and light colors, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = bottle. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
