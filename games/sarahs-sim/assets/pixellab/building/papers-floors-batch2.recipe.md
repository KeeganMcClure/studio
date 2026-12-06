# Wallpaper kinds and floor kinds (batch 2)

Approved by Keegan Dec 6, 2026 (thread "Redraw Sarah's Sim walls and yard in PixelLab"). Covers stripes, floral, dots, gingham, wainscot, brick, panel (walls) and herringbone, hex, carpet, cork, stone (floors).

Walls
- Tool: PixelLab generate-image-v2, 88 x 46, seed 31, no_background false, 4 tries each (10 gens each).
- Style image: the approved rose paper (building/rose.one.png). Reference image: today's code kind in a light neutral (code-refs/batch6/papers/code-<kind>.png), "layout of the wall strip".
- Prompt: "A flat front view of one strip of interior wall, 88 wide by 46 tall, the same layout as the reference: wallpaper on the upper part, a cream chair rail, a lower band, and a baseboard at the bottom. <kind line: warm light beige base with pale rose pink pattern>. Soft, low contrast background texture, no dark outlines, gentle shading, seamless left to right. Comfy cozy cute pixel art, not overly cartoony. Light neutral colors."
- Picks (try): stripes 1, floral 0, dots 1, gingham 1, wainscot 1, brick 1, panel 2.
- Part map: paper rows = base, plus dot for the pattern (2-cluster split on brightness and saturation) on stripes, floral, dots and gingham; chair rail and baseboard fixed; the lower band = low. Bands: rail 23-27, low 28-41, base 42-45 (dots: 26-28, 29-40, 41-45); brick and panel are base down to the baseboard.

Floors
- Tool: PixelLab generate-image-v2, 64 x 64, seed 31, no_background false, 16 tries each.
- Style image: the approved planks floor; reference: the approved tile floor ("same softness and pixel scale").
- Prompt: "A seamless square floor texture seen straight from above: <kind>. Soft, low contrast background texture, no dark outlines, gentle shading, seamless left to right. Comfy cozy cute pixel art, not overly cartoony. Light neutral colors. No frame, no border."
- Picks (try): herringbone 1, hex 0, carpet 1, cork 2, stone 0.
- Clean-up: the 1 px white frame dropped, then cropped to the repeat that matched best (herringbone 57x57, hex 55x61, carpet 43x40, cork 61x61, stone 57x57).
