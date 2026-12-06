# Garden plants (27 kinds + shared stages)

Approved by Keegan Dec 6, 2026 (thread "Redraw Sarah's Sim walls and yard in PixelLab"). One recipe for the whole batch; each plant's file is `plant-<id>.one.png`.

- Tool: PixelLab generate-image-v2, 64 x 64, seed 21, no_background default. 8 requests, 16 tries each (80 gens).
- Layout: four plants per canvas in a 2 x 2 grid, one per 32 px quarter. Reference image = today's code plants drawn at the same spots (code-refs/batch6/plants/ref-*.png), usage "layout and size: one plant per quarter".
- Prompt: "Four separate small garden plants for a cozy life sim, arranged in a 2x2 grid, each plant centered in its own quarter, standing on a small mound of brown soil at the bottom of its quarter, seen from the front, slightly top-down. <the four plants>. Soft gentle shading, natural colors, comfy cozy cute pixel art, not overly cartoony. No pots, no text, no labels, no background, no ground between the plants."
- Sheets and picks (try number): r0 tulips/daffodils/peas/lettuce (2), r1 strawberries/sunflowers/roses/tomatoes (6), r2 peppers/zucchini/basil/mums (2), r3 pumpkins/kale/onions/holly (3), r4 poinsettia/winter-greens/potted-pine/mint (1), r5 rosemary/greens/monstera/pothos (7), r6 snake-plant/succulents/mushroom (4), shared seed/sprout/growing short/growing tall (7).
- Clean-up: each plant cut out by its connected pixels; anchor = middle of the soil's bottom row. Shrunk to game size (about the code plant's height x 1.1, never wider than a 22 px tile, never below 55%) with a box downscale snapped back to the plant's own colors.
- Pots: potted plants are drawn without a pot; the code pot stays.
