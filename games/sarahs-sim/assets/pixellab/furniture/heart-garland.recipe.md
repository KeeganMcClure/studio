# heart-garland (PixelLab, game size), Dec 6, 2026

- one: 22x16 px; code drawing at the same turn (empty) is 22x16; anchor [1, 0]; from 33x24
- Made with create-8-direction-object (object f7576d7e-d82d-4feb-92bd-30be81c6eb5b), view high top-down, 40 px canvas, style image an approved game-size tables piece padded square. one = the south-west turn (wall pieces slant down-right).
- Description: "cozy cute valentine garland: a row of small paper hearts in plain light grey hanging on a thin dark string in a gentle swag, flat, hangs on a wall, bright and light colors, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = hearts. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
