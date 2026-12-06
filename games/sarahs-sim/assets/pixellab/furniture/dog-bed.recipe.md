# dog-bed (PixelLab, game size), Dec 6, 2026

- front: 33x27 px; code drawing at the same turn (empty) is 35x27; anchor [10, 9]; from 38x31
- back: 32x27 px; code drawing at the same turn (empty) is 35x27; anchor [10, 9]; from 38x32
- Made with create-8-direction-object (object 4a1fe0a3-54fa-4f63-b448-bf9be0fc6e73), view high top-down, 48 px canvas, style image an approved game-size seating piece padded square. front = south-west, back = north-east.
- Description: "cozy cute round pet bed for a big dog lying flat on the floor: a low fat donut-shaped bolster ring in plain light grey around a soft sunken round cushion in pale blue, no legs, no headboard, no frame, empty, isometric, soft light from the upper left, dark outline".
- Part map: by color. #ff0000 = bolster, #00ff00 = cushion. Outlines (luminance under 38), bright highlights (1.9x the part's mean) and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
