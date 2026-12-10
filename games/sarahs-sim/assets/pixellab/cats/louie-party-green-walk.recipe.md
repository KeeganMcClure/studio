# louie-party-green-walk

Louie: walk, in a green party hat.

- Files: `louie-party-green-walk.side.f0.png` to `louie-party-green-walk.side.f4.png`. Frame 0 is the first frame; frames 1 to 4 loop.
- Made: generate-image-v2, 64x64, 16 tries (10 gens), seed 71. reference_images: the approved louie walk ("the same cat, colors and art style") and loaf ("body length and low height to match"). Description: a single grey and white tuxedo cat walking to the right, side view, low long body close to the ground, head level with the back, tail held low and straight out behind. One best pick (try 0). Then animate-with-text-v3 from that first frame, action "walking", 4 frames, seed 5 (1 gen).
- Hat: each walk frame edited with edit-image-pixen (1 gen per frame, seed 3): "add a small pink cone party hat with yellow dots and a yellow pompom on top, on the cat's head between the ears; keep the cat exactly the same".
- The green hat is the pink one recolored (hue shift of the changed pixels only, 0 gens).
- Game size: drawn at 64x64, then shrunk with PixelLab `resize` in one step to 24x24 (Louie), 1 gen per frame. Specks of 2 pixels or fewer removed. Each frame has a `.parts.png` (all `#000000`: cats are never recolored). The 64 px drawings are kept in the Game Designer project files (pixellab-cats/2x-source/lower-v2).
- Why redrawn (Dec 7, 2026): the game's check found the first walk pictures more than 10% taller than the code cats (tail held up). This walk is low, tail straight back, so it fits the code walk's height.
- Approved: the base look by Keegan on Dec 6, 2026; Keegan asked for the rest to follow it without more approvals.

- Hand-fixed Dec 10, 2026: frame 4 had a stray full-width light line on its bottom row (row 23), the same flaw as Louie's plain walk frame 1, so a white line flashed under his feet. That row is cleared in the picture and its part map; nothing else changed.
