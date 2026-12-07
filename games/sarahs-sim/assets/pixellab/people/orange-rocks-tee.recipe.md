# orange-rocks-tee (Sarah)

Made in the people thread ("Test PixelLab art for Sarah's Sim"), Dec 6, 2026. Sheet: project files mockups/gift-life-sim/pixellab-people-layers-v2.png.

- Canvas 88 x 168 (bible, People sizes, Keegan's pick A). Feet on row 163, anchor [44, 163] in every view. Views: front, side, back (the 4th face is the side flipped).
- edit-images-v2 on Sarah's base: the approved orange tee with purple sleeves, regular length to the hips, no letters.
- Part map by hue: body = red (orange), sleeves = green (purple), collar = blue (white).
- Recolor test with zero new generations: last two rows of the sheet.
- Map size (Dec 6, Keegan's pick: the free shrink): front and back shrunk offline from the Style pictures to the map canvas (Sarah 20 x 40, Keegan 22 x 44) and tidied, with the part map shrunk to match. See the folder README.

## Keegan's body (other-body version, Dec 6, 2026)

Made in the thread "Redraw Sarah's Sim minigames and cooking in PixelLab" so the piece works on both bodies (Keegan's pick, Dec 6: every outfit on both bodies).

- Tool: PixelLab equipment make_item (7 generations, all turns) on PixelLab character cc7f2295-99cf-4561-b3dd-a541f76bd872 (Keegan's Style base), slot top. Description: "orange crew-neck t-shirt with purple short sleeves and a thin white collar, regular length to the hips, untucked, no letters".
- Exported free (south = front, east = side, north = back), cropped at (74, 34) from the 236 x 236 canvas to 88 x 168, feet on row 163, anchor [44, 163]. Specks under 6 pixels removed.
- Part map: same colors as the other body's map (#ff0000 = body, #00ff00 = sleeves, #0000ff = collar, #000000 = fixed); each pixel takes the part whose color on the other body is closest; dark outlines fixed.
- Map size: free shrink of the Style front and back (22 x 44, people thread's tools), walk steps split at hip row 33.

## Gap fill, Dec 7, 2026

Keegan saw body skin showing between the clothes (crotch, belly under the tee, edges of the open flannel). Small skin spots enclosed by clothing on the default outfits were filled with the neighbouring clothing pixel (and its part colour) in this piece's Style pictures: green-flannel.keegan and straight-jeans.keegan front/side/back, orange-rocks-tee.sarah front (2 px). Script clothfix.py in gift-life-sim/tools/people-map/.
