# pothos-shelf (PixelLab, game size), Dec 6, 2026

- one: 20x22 px; code drawing at the same turn (empty) is 18x26; anchor [6, 7]; from 37x41
- Made with create-8-direction-object (object bd8a1a49-2112-419f-b35d-a4df88f5c8e7), view high top-down, 48 px canvas, style image an approved game-size plants piece padded square. one = the south-west turn (wall pieces slant down-right).
- Description: "cozy cute small floating wooden wall shelf in plain light grey holding a pale blue pot with a lush green pothos plant whose long leafy vines trail down below the shelf, hangs on a wall, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = wood, #00ff00 = pot. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- The code vines sway; this picture is still. Leaves are fixed (they never tint).
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
