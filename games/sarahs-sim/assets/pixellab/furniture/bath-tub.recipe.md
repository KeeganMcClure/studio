# bath-tub (PixelLab, game size), redone Dec 6, 2026

- front: 31x30 px; code drawing at the same turn (empty) is 31x37; anchor [10, 12]
- back: 31x32 px; code drawing at the same turn (empty) is 31x40; anchor [10, 14]
- Made with create-8-direction-object (object 5ea1b3d4-6cdb-4af7-b6a3-142cac618f86), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute clawfoot bathtub, plain light grey tub, golden yellow claw feet, empty, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 37x36; back shrunk from 37x38).
- Part map: by color. #ff0000 = tub, #00ff00 = feet. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
