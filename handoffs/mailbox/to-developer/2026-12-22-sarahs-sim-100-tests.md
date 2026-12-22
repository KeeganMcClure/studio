# Sarah's Sim: 100 bug and visual tests, by part of the game

Date: 2026-12-22
From: Designer
Status: open

Keegan reviewed and approved this list Dec 22. **Keegan's order: make it the priority right after the new build.**

1. Finish **every open Sarah's Sim job in this mailbox**, then make the new build (Keegan, Dec 22: the build includes any new development in the mailbox). As of Dec 22 that is:
   - `2026-12-22-sarahs-sim-joining-room-layers.md` (two jobs)
   - `2026-12-22-sarahs-sim-music-never-stops.md`
   - the sitting job in PR #615, which reaches this folder when that PR merges. Wait for it before making the build.
   - any newer open Sarah's Sim file here. Look again just before you build.

   Each job keeps its own rules. The joining room jobs are still left out if their checks fail.
2. Run the ★ tests on that build first, plus a quick test of each job from step 1, before the Dec 23 install.
3. Run the rest next. They don't hold up the install.

## How to run it

- **Bug** means it should work. **Look** means it should look right, so take a screenshot and judge it by eye.
- Look tests marked (all homes) run on five homes, because the checks mostly use the starting home and missed Keegan's joined room:
  - **A** the starting home
  - **B** A plus Keegan's joined room (the exact tiles are in the joining room note)
  - **C** A plus two rooms on different sides, and one on floor 2
  - **D** a home built from scratch on a large lot
  - **E** the Dec 7 test save
- Run each Look test about the home from all 4 view turns, walls up, cut and down, at 1x, 2x and 3x, at 430 x 932 and 375 x 667.
- Touch only. Use `?date=` and `?clock=` for dates and times.
- The specs and bible decide what's right. If a test here disagrees with one, say so in the report instead of changing the game to match.
- Expected for now: the neighbors and Biscuit wait for January, and music and cat sounds are made in code.

## What to do with a failure

- Before the install, fix only small, safe things that break play or lose something. List the rest for after Christmas. If a fix would change a rule in the bible or a spec, ask Keegan.
- If an automatic check could have caught it, add one.
- Report back in `to-designer/` with each number marked pass, fail or not run, plus screenshots of failures. List what only a person on a real iPhone can test (89 and 95 to 98 at least) for Keegan.
- Public repo: no real names, faces, notes or private-copy address in the report. For 99 and 100, say only pass or fail.

## Opening and title
1. ★ Bug: the first open shows the gift. It never shows again, even after a reload.
2. ★ Bug: Life, Sandbox and Continue each open the right save, and changes in one never show in the other.
3. Look: the title in each month and on each holiday has the right season, with nothing cut off.

## Moving around the home
4. Bug: pinch, slide, Turn, Cut and the floor buttons all work, and Turn keeps the home in view.
5. ★ Look (all homes): no wall draws over a nearer wall.
6. ★ Look (all homes): the floor edge follows the rooms on every floor. Nothing floats, and no gaps show between floors.
7. Look (all homes): furniture, people and cats never show through a wall, and the nearer thing is on top.
8. Look: the street, snow and yard meet the home cleanly from every side.
9. Look: no blurry pixels or thin seams at any zoom.

## Building
10. ★ Bug: drag a room against each side of the house, flush, short and past the corner. Each one builds, and Undo removes it.
11. Bug: rooms under 2 × 2, off the lot, or upstairs with nothing below are refused with a clear message.
12. ★ Bug: erase the wall between two rooms. Each keeps its floor and wallpaper, and Sarah can walk through. (New rule, second job in the joining room note. If it isn't in the build, mark it not run.)
13. Bug: draw that wall again and the rooms close. Undo and a reload both keep the right result.
14. Bug: move a wall in and out. Furniture that no longer fits goes to storage, never lost.
15. Bug: every door and window goes on a wall from either side and can't block furniture.
16. Bug: each stair type works, Sarah and the cats can use it, and erasing it closes the hole.
17. Bug: in Life, the price shows before letting go, and erasing gives the coins back.
18. Look (all homes): doors, windows and stairs line up with their wall and floor.
19. Look: every floor and wallpaper, in three colors, runs across a room with no broken pattern.
20. Look: planks and tiles line up where two open rooms meet.

## Decorating
21. ★ Bug: place, turn, move, stack, hang and put away one piece from every tab.
22. Bug: a piece can't go on another piece, in a doorway or on stairs.
23. Bug: 10 Undos and 10 Redos bring everything back exactly.
24. Bug: Copy colors, Another one, Move a group, Clear room, Storage and Recent each work and survive a reload.
25. Bug: Search finds pieces by name, color, use and holiday, and the keyboard never covers the results.
26. Bug: a saved room favorite rebuilds in another home and mode.
27. Look: every piece from 4 sides sits on its tiles and doesn't poke through walls.
28. Look: every color and pattern on five pieces per tab changes only the part painted.
29. Look: each catalog card matches the piece once placed.
30. Look: small things sit on tables and shelves without floating or sinking.
31. Look: lamps, screens and candles show the right on and off picture, with the glow in the right place.

## Style (outfits)
32. ★ Bug: change Sarah's outfit, go home, then reload. She wears it everywhere.
33. Bug: every clothing piece goes on and off by tap and by drag, and dresses and coats layer correctly.
34. Bug: in Life, trying on is free. Coins leave only on Keep all.
35. Bug: her own words print on the front and back of a tee and stay after a reload.
36. Look: every piece from 4 sides on Sarah and Keegan has no skin gaps, stray specks or floating edges. (Never put Keegan in Sarah's clothes, in the game or in a screenshot.)
37. Look: hats and hair together show no clipping.

## Character Creator
38. ★ Bug: make one person from start to finish, move them in, close the game, then reopen it.
39. Bug: every tab, slider, Random and Undo works, and Done opens Style.
40. Look: every face shape with every hairstyle and beard. Nothing floats or covers the eyes.
41. Look: each age and build, wearing three outfits, from 4 sides.

## Sarah and Keegan
42. ★ Bug: run every action on every kind of piece. No SOMETHING WENT WRONG and nobody frozen.
43. Bug: queue three actions, stop them partway, then tap the floor. Both stand up cleanly.
44. Bug: Sarah can walk to every room in homes B, C and D, including through open walls and up stairs.
45. Bug: hug, kiss, chat, cuddle, game and bed work from any room, even if Keegan is busy.
46. ★ Look: sitting, lying, typing, bath, phone and cooking poses line up with the furniture from 4 sides.
47. Look: today's outfit, hair, glasses, beard and tattoos show in every pose and at 3x zoom.
48. Look: no blink, double or old art when someone changes pose or floor.

## Louie and Ralph
49. Bug: feed, pet, treat, play and litter each work and fill the right need.
50. Bug: Ralph runs from the vacuum and the mower, and both cats come back.
51. Look: every cat pose, with and without hats and the bowtie, lines up with beds, tubs, stairs and sills.

## Needs, clock and phone
52. Bug: needs drop only while playing and never stop Sarah doing anything. Sandbox has none.
53. Bug: the mood line matches the last thing she did.
54. Bug: the phone drains, dies and charges, and the charger hunt can always be left.
55. Look: morning, day, evening and late night each have the right light, and lamps come on at 5 PM.
56. Look: the top bar and meters fit with long numbers and Bigger text on.

## Cooking and chores
57. Bug: all 19 dishes play from start to serving by touch, and leaving partway doesn't get her stuck.
58. Bug: all 8 chores finish by touch and pay once a day.
59. Bug: leaves, snow, mowing and weeds show up only in their season.
60. Look: every cooking step and chore shows the right food, tool and season, with nothing cut off.

## Garden and yard
61. Bug: plant, water, grow, pick and cut. Plants droop but never die.
62. Bug: beds, fences, paths and gates place, turn and undo, and she can walk in and out.
63. Bug: a new room built over yard pieces doesn't lose them.
64. Look: fences and paths join at corners and meet the house, in summer and in snow.
65. Look: every plant at each stage sits in its bed or pot.

## Visitors, street and parties
66. ★ Bug: a knock, Let in, the chat and goodbye all finish. Not now never loses that visitor for good.
67. Bug: play days 1 to 14. Each story moves on in order, and no one knocks twice in a day.
68. Bug: walk to every house on the street and back home.
69. Bug: a full party arrives, gives one gift each and leaves.
70. Look: every visitor's face, name and outfit fits the knock card, chat and party card.
71. Look: a full party has nobody inside furniture or walls, including in homes B and C.

## Gigs, coins and challenges
72. Bug: accept a gig, design, hand in and get paid. Leaving partway never harms her own home.
73. Bug: buying and selling back always leaves the right number of coins.
74. Bug: a challenge starts, scores, gives its reward and can be tried again.
75. Look: gig rooms and challenge cards fit, with no text cut off.

## Memory book, notes, camera and Coming soon
76. ★ Bug: Keegan's Christmas note can be found, opens, goes in the book and is still there on Dec 27.
77. Bug: each moment lands once, with the right date.
78. Bug: a camera photo saves to the phone and the book, with no buttons in it.
79. Bug: hearts on Coming soon stay after a reload, and hers reach Keegan from the private copy.
80. Look: book pictures match that day's room and outfit, including homes B and C.

## Holidays
81. ★ Bug: Dec 24 evening, Dec 25 morning, Dec 26, midnight on Dec 31 and Jan 7. Gifts come once and nothing unopened disappears.
82. Bug: each other holiday starts and ends on the right day, and kept pieces stay.
83. ★ Look: the Christmas home on all 3 floors: tree, gifts, lights and cat hats all sit right.
84. Look: every other holiday's decorations sit right, including in homes B and C.

## Menus, Guide and sound
85. ★ Bug: open every screen and get back home using only taps.
86. Bug: double-tap every button. Nothing opens twice or goes blank.
87. Bug: each Guide page opens, its Try it button goes to the right place, and each tip shows once.
88. Bug: Music, Sounds and Bigger text settings stay after a reload.
89. Bug (real phone): silent mode silences the game, and her own music keeps playing.
90. ★ Look: every screen with Bigger text on, with nothing cut off or overlapping.

## Saves
91. ★ Bug: close the app in the middle of placing, building, cooking, a gig and a visit. It opens cleanly, with finished changes kept.
92. ★ Bug: a Dec 7 save and a Christmas-week save open with nothing lost.
93. Bug: back up, clear the game and import. Everything returns.
94. Bug: with 60 photos and all lots built, saves still work, or she gets a kind message.

## On the real phone
95. ★ Look: nothing sits under the Dynamic Island or home bar.
96. ★ Bug: play 15 minutes, then open Style and zoom to 3x on every floor. No heat, stutter or restart.
97. Bug: add it to the Home Screen, close it, then reopen it. Her save is there.
98. Bug: lock the phone, take a call, switch apps, then come back.

## Private copy (Keegan or the Developer, once it's built)
99. ★ Bug: the private build passes its own checks and opens straight to the gift.
100. ★ Look: every real person's name, face, story and note is spelled right and fits.
