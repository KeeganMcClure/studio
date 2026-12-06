# harvest-centerpiece (PixelLab, game size), Dec 6, 2026

- front: 15x13 px; code drawing at the same turn (empty) is 14x13; anchor [8, 5]; from 27x22
- back: 15x12 px; code drawing at the same turn (empty) is 14x13; anchor [8, 4]; from 26x21
- Made with create-8-direction-object (object a956a24c-15e2-46e7-995f-f71395933c55), view high top-down, 32 px canvas, style image an approved game-size tables piece padded square. front = south-west, back = north-east.
- Description: "cozy cute small thanksgiving harvest centerpiece: a couple of little orange pumpkins, a gourd and a few autumn leaves tied with a ribbon bow in plain light grey, the small objects alone with no table, bright and light colors, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = ribbon. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
