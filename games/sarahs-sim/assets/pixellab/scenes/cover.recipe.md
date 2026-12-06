# cover

Approved by Keegan Dec 6, 2026 (winter, then spring, summer and fall).

- Winter: PixelLab generate-image-v2, 120 x 80, 4 tries (10 gens), try 1 picked. References: the code cover (assets/cover.js) drawn without its title text, for the layout, and the approved title street picture for style. Prompt (short): three Philadelphia brick rowhouses at night, the middle red brick home with lit windows, two cats, a green door with a wreath, a marble stoop, a lamp post, snow and Christmas lights on the cornices, sky band at the top for the title.
- Clean-up: sky cut to transparent column by column (the code draws the sky, moon and title), the picture's own moon removed.
- Spring, summer, fall: PixelLab inpaint-v3 on the winter picture (about 15 gens each), mask = the snow pixels, the sidewalk rows, the door wreath and the tree window; prompts asked for no snow plus wet sidewalk and flower boxes (spring), a dry warm sidewalk (summer), fallen leaves and mums (fall). Same sky alpha as winter.
