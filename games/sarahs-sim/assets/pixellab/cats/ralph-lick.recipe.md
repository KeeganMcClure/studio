# ralph-lick

Ralph: licking the lips after a treat.

- Files: `ralph-lick.front.f0.png`, `ralph-lick.front.f1.png`, `ralph-lick.front.f2.png`, `ralph-lick.front.f3.png`, `ralph-lick.front.f4.png`, each with a `.parts.png` (all `#000000`: cats are never recolored).
- Made: generate-image-v2, 64x64, 16 tries (10 gens), seed 21 (Louie eat: seed 33). reference_images: the approved base look ("this exact cat, only the pose and view change"). One best pick. Then animate-with-text-v3 from the picked first frame, 4 frames, seed 5 (1 gen). Frame 0 is the first frame; frames 1 to 4 loop.
- Game size: drawn at 2x, then shrunk with PixelLab `resize` (64 → 32 → 26 (Ralph), 1 gen per step), since everything is made at the game size (art plan, studio PR #415). The 2x drawings are kept in the Game Designer project files.
- Description: the cat notes from Keegan's photos plus "cozy pixel art for a cute life-sim game: comfy and cute but not overly cartoony, natural proportions like a real cat, soft shading, light from the upper left, thin dark warm outline, transparent background".
- Clean-up: specks of 6 pixels or fewer removed.
- Approved: base look by Keegan on Dec 6, 2026; Keegan asked for the rest to follow it without more approvals.
- Batch notes: `README.md` in this folder.
