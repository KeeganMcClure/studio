# Sarah's Sim: draw the new 3x sitting pictures at 3x zoom

Date: 2026-12-19
From: Designer
Status: open

Keegan found people sitting look blocky up close: at 3x zoom a pose's `zoom` picture (2x the map) is drawn at 1.5 scale, while the standing figure is sharp. Keegan approved new 3x front sitting pictures (Dec 18, 2026, Keegan's call):

- `assets/pixellab/people/pose-sit.<body>.zoom3.front.png` and `.parts.png`, bodies `sarah`, `sarah-skirt`, `keegan`, 60 x 117 (3x the map picture).
- `art.json`, `pose-sit.zoom3`: views `front`, the bodies, anchor `front: [30, 114]` (3x the map anchor), like the `photo` block.

Please:
1. At 3x zoom, when a pose has a `zoom3` picture for its body and view, draw it 1:1 (no scaling) instead of the `zoom` picture at 1.5. At 2x, keep the `zoom` picture. Everything else stays: recolor from its part map like the other sizes, hats and overlays on top, the eating head dip and hand moves scaled to it (no `hands` or `heads` boxes for zoom3 yet; measure them or skip those touches on zoom3 and say which).
2. Keegan's beard: the zoom3 picture marks his beard as hair, so it takes his hair shade. The grey-to-beard step isn't needed on it.
3. Add a check that sitting at 3x draws zoom3 for all three bodies, note it in the changelog, and say what you saw at 3x.

More poses may follow the same way (phone, snack, bed are priced, not signed off yet).
