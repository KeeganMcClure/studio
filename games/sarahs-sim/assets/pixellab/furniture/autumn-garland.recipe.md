# autumn-garland (PixelLab, game size), Dec 6, 2026

- one: 17x14 px; code drawing at the same turn (empty) is 24x14; anchor [-2, 0]; from 30x25
- Made with create-8-direction-object (object d8d7f77d-8a34-4e9f-bd54-652e3a92b2e8), view high top-down, 40 px canvas, style image an approved game-size plants piece padded square. one = the south-west turn (wall pieces slant down-right).
- Description: "cozy cute fall leaf garland bunting: about seven small maple leaves in plain light grey strung along a thin brown twine that hangs in a gentle swag between two nails, no table, no furniture, flat, hangs on a wall, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = leaves. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
