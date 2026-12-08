# family-christmas-tree (PixelLab, game size), Dec 8, 2026

- front: 38x57 px; back is the same picture (the tree looks the same from every side).
- Signature piece of the Family Christmas visitor set (spec 008, part D). Waits in art-pending.json for a catalog entry.
- Made with generate-image-v2 (job b7145f32-45c1-4d20-a56f-911481ad9e86, 64x64, 16 tries, try 6 picked), style image and reference image = the approved game-size christmas-tree front padded to 64x64, no_background.
- Description: "cozy cute big family Christmas tree, a tall full rounded pine tree about 46 pixels wide and 62 pixels tall, covered in homemade ornaments: popcorn and cranberry garlands, red and green paper chains, felt hearts, salt-dough stars, little hand-painted baubles, warm white fairy lights, a homemade gold paper star on top, standing on a plain light grey round tree skirt, isometric game furniture, alone on an empty background, no presents, no floor, soft light from the upper left, dark outline, no text".
- Clean-up: alpha cut at 50%, trimmed to its bounds, no shrink (drawn at game size).
- Part map: low-color light grey pixels in the bottom rows = skirt; everything else fixed.
- fx: the 27 brightest bulb pixels (one per cluster) are listed for the code twinkle.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
