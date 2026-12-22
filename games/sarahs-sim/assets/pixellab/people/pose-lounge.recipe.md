# pose-lounge (Sarah, Sarah in a skirt, Keegan)

Made in the sitting thread, Dec 22, 2026. 0 generations.

- Made in code from the approved `pose-read` side pictures (map and zoom sizes): the book taken out, the forearm lowered to the lap, nothing else in the body moved. Same canvas sizes, same anchor.
- Sarah's hair highlights are calmed and its dark outline pixels marked fixed in the part map, so recolored hair doesn't turn pink.
- Part map: same colors as `pose-read`. Faces, skin and hair come from the same pictures as reading.
- How the game uses it: the plain sit on any seat seen from the front, facing the way the seat faces. Drawn facing right, flipped for left. From behind stays `pose-sit` back.
- Tool: `mkside.py` (copy in project files gift-life-sim/sit-on-seats-2026-12-22/).

## 3x zoom, Dec 22, 2026

Keegan signed off up to 6 generations for this; 1 was used, and Keegan approved the sheet the same day.

- PixelLab website, Creator, Image to pixel art: Standard, Faithful mode on, output scale 4. One 768 x 512 sheet with the three zoom pictures side by side at 6x on flat green gave a 192 x 128 picture with all three (1 generation).
- Cut to 54 x 114 each (1.5x the zoom canvas), background removed, every pixel snapped to a nearby color of the same body's zoom picture, with its part taken from that same spot.
- Sarah's head is the skirt picture's head, 1 px left and up, because her own eye came out smeared. Body skin snapped to the face's skin colors. Keegan's tattoos and everyone's eyes are fixed.
- Checked per `studio-bible/art-style.md`, Checks before art is shown. Known: Sarah's hair recolors a little darker than when she stands.
- Tools: `proc.py`, `fix.py` and the sheet in project files gift-life-sim/sit-on-seats-2026-12-22/zoom3/.
