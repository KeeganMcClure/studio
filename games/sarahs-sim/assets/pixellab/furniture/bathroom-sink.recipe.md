# bathroom-sink (PixelLab, game size), redone Dec 6, 2026

- front: 17x21 px; code drawing at the same turn (empty) is 17x33; anchor [6, 11]
- back: 18x22 px; code drawing at the same turn (empty) is 18x31; anchor [9, 11]
- Made with create-8-direction-object (object 47a02ff0-5bc7-456e-95a1-3b4d30596e9f), view high top-down. The style image was this piece's earlier approved game-size front, padded to a square. front = the south-west turn, back = the north-east turn (matched to the code drawing's turn 0 by outline).
- Description: "cozy cute pedestal bathroom sink in plain sage green ceramic with a big shiny golden yellow faucet and golden yellow taps on top, isometric, soft light from the upper left, dark outline". Each recolorable part was given its own color, so the part map comes from the colors.
- Clean-up: alpha cut at 50%, trimmed; box-shrunk to fit the code drawing and snapped back to its own colors (front shrunk from 23x28; back shrunk from 23x28).
- Part map: by color. #ff0000 = ceramic, #00ff00 = tap. Outlines, shadow and anything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
