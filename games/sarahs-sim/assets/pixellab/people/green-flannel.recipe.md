# green-flannel (Keegan)

Made in the people thread ("Test PixelLab art for Sarah's Sim"), Dec 6, 2026. Sheet: project files mockups/gift-life-sim/pixellab-people-layers-v2.png.

- Canvas 88 x 168 (bible, People sizes, Keegan's pick A). Feet on row 163, anchor [44, 163] in every view. Views: front, side, back (the 4th face is the side flipped).
- edit-images-v2 on Keegan's base: green tartan flannel, blue sleeves, white tee.
- Part map by hue: shirt = red, sleeves = green, tee = blue.
- Recolor test with zero new generations: last two rows of the sheet.
- Map size (Dec 6, Keegan's pick: the free shrink): front and back shrunk offline from the Style pictures to the map canvas (Sarah 20 x 40, Keegan 22 x 44) and tidied, with the part map shrunk to match. See the folder README.

## Sarah's body (other-body version, Dec 6, 2026)

Made in the thread "Redraw Sarah's Sim minigames and cooking in PixelLab" so the piece works on both bodies (Keegan's pick, Dec 6: every outfit on both bodies).

- Tool: PixelLab equipment make_item (7 generations, all turns) on PixelLab character 5f2407b1-e289-484e-a536-0f93c9ea5f2d (Sarah's Style base), slot top. Description: "green tartan plaid flannel shirt with blue long sleeves, worn open over a plain white crew-neck t-shirt, untucked, relaxed fit".
- Exported free (south = front, east = side, north = back), cropped at (58, 18) from the 204 x 204 canvas to 88 x 168, feet on row 163, anchor [44, 163]. Specks under 6 pixels removed.
- Part map: same colors as the other body's map (#ff0000 = shirt, #00ff00 = sleeves, #0000ff = tee, #000000 = fixed); each pixel takes the part whose color on the other body is closest; dark outlines fixed.
- Map size: free shrink of the Style front and back (20 x 40, people thread's tools), walk steps split at hip row 29.

## Gap fill, Dec 7, 2026

Keegan saw body skin showing between the clothes (crotch, belly under the tee, edges of the open flannel). Small skin spots enclosed by clothing on the default outfits were filled with the neighbouring clothing pixel (and its part colour) in this piece's Style pictures: green-flannel.keegan and straight-jeans.keegan front/side/back, orange-rocks-tee.sarah front (2 px). Script clothfix.py in gift-life-sim/tools/people-map/.
