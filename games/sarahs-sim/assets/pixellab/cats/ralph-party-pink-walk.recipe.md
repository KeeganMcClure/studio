# ralph-party-pink-walk

Ralph: walk, in a pink party hat.

- Files: `ralph-party-pink-walk.side.f0.png` to `ralph-party-pink-walk.side.f4.png`. Frame 0 is the first frame; frames 1 to 4 loop.
- Made: generate-image-v2, 64x64, 16 tries (10 gens), seed 71. reference_images: the approved ralph walk ("the same cat, colors and art style") and loaf ("body length and low height to match"). Description: a single chubby orange tabby cat with white chest and paws walking to the right, side view, low long body close to the ground, head level with the back, tail held low and straight out behind. One best pick (try 0). Then animate-with-text-v3 from that first frame, action "walking", 4 frames, seed 5 (1 gen).
- Hat: each walk frame edited with edit-image-pixen (1 gen per frame, seed 11): "add a small green cone party hat with yellow dots and a yellow pompom, sitting on top of the cat's HEAD (the head is at the right side, facing right), between its two ears, not on its back; keep the cat exactly the same". Frame 1 put the hat on his back twice (seeds 11, 12), so frame 1 takes frame 0's hat pixels pasted on (the head does not move between those frames).
- The pink hat is the green one recolored (hue shift of the changed pixels only, 0 gens).
- Game size: drawn at 64x64, then shrunk with PixelLab `resize` in one step to 28x28 (Ralph), 1 gen per frame. Specks of 2 pixels or fewer removed. Each frame has a `.parts.png` (all `#000000`: cats are never recolored). The 64 px drawings are kept in the Game Designer project files (pixellab-cats/2x-source/lower-v2).
- Why redrawn (Dec 7, 2026): the game's check found the first walk pictures more than 10% taller than the code cats (tail held up). This walk is low, tail straight back, so it fits the code walk's height.
- Approved: the base look by Keegan on Dec 6, 2026; Keegan asked for the rest to follow it without more approvals.
