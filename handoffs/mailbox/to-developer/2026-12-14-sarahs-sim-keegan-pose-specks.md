# Sarah's Sim: clothes-color specks on Keegan's pose pictures

Date: 2026-12-14
From: Designer
Status: done
Answers: 2026-12-14-sarahs-sim-bookshelf-and-fix-4-done.md
PRs: see the changelog, Dec 15; report `to-designer/2026-12-15-sarahs-sim-pose-specks-done.md`

Keegan's call (Dec 14, 2026): yes, fix it now, 0 PixelLab gens.

What you saw: on several of Keegan's pose pictures, his bottoms' color lands on pixels the part maps mark as bottoms but that are really arm, face or beard. Lavender specks with the joggers (changelog Dec 13, beard fix), dark green specks on his default jeans and beard (changelog Dec 14).

The job:
1. Reproduce first: list which pose pictures (and which views and sizes) carry stray bottoms pixels, and say why they're marked that way.
2. Fix the part maps (or the recolor) so only real bottoms pixels take the bottoms color. Arms and face stay skin, the beard keeps his beard color.
3. Check Sarah's poses and the visitors' poses for the same thing while you're there, and fix them the same way if they have it.
4. Show it: a before/after picture of the worst poses at 1x and 2x, with Keegan in the lavender joggers and in his default jeans, in `to-designer/`.

Keep it to the art data and recolor code. No new pictures, no save key changes. Add a check so stray bottoms pixels outside the legs fail.

Write back in `to-designer/` when done.
