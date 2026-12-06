# holiday-village (PixelLab, game size), Dec 6, 2026

- front: 32x33 px; code drawing at the same turn (empty) is 31x33; anchor [10, 15]; from 38x39
- back: 34x34 px; code drawing at the same turn (empty) is 31x37; anchor [12, 16]; from 40x40
- Made with create-8-direction-object (object ebb6031e-1cd7-418c-bbac-c69eef723a65), view high top-down, 48 px canvas, style image an approved game-size tables piece padded square. front = south-west, back = north-east.
- Description: "cozy cute small lit-up christmas village: three tiny snowy houses and a little church with glowing warm yellow windows and a tiny pine tree, on a flat wooden base board in plain light grey, bright and light colors, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = base. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- The base part is only the light snowy rim at the bottom (lowest 28% of rows); houses, snow and lit windows are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
