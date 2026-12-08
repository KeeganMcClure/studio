# Sarah's Sim: Developer prompt, Dec 8, 2026: the after-switch-over bug sweep

Written by the Game Designer for Keegan. Sources: the bible, specs 001 to 014, `changelog.md`, the code on `main` (afbe848), the Dec 1 sweep (144 items), and today's prompts. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). This is a **test-and-fix pass only**: no new features and no new screens. Run it once the switch-over is merged.

**When to run it.** All of these must be on `main` first. If one isn't, stop and say which.
- Spec 014, no handheld (studio PR #521, `handoffs/sarahs-sim-dev-prompt-2026-12-08-no-handheld.md`).
- The Dec 8 prompts in `handoffs/`: bug-round (Jobs 1 to 7), sarah-head, last-poses, finish-art (cats, 45 pieces, Wind down), the pot-leaf note, and memory-book-portraits.

Keegan wants three things caught: **anything that stopped working, anywhere she can get stuck, and animations or poses that don't behave.** Dates: fixes merge by Dec 19. The real-phone sweep is Dec 20 to 22.

## How to run it

- **Read first:** the bible (Play, Visitors, Cats, Winding down, Memory book, Controls and screen, Art made with PixelLab), spec 014, spec 012 parts D, G and H, the top of `changelog.md` (every Dec 8 entry), and `games/sarahs-sim/src/CLAUDE.md`.
- **Touch only.** Run every item by tap, drag, pinch and two-finger slide, with no keyboard, unless it says keys. The handheld is gone, so a thing only a key can do is a Fail.
- **Sizes:** start at 430 × 932 with a 59 px top and 34 px bottom safe area, at device pixel ratio 3 (Sarah's iPhone 15 Pro Max). Then 375 × 667 at ratio 2, then 390 × 844 and 320 × 480. Run every layout item with Bigger text off and then on.
- **Modes:** every item in Life and in Sandbox unless it names one. Art in the default mode (pictures). Then repeat sections A and C once with `?art=code`, which must look exactly as it did before the pictures.
- **Reopen** means: close the page fully and open it again, not a reload in the same tab. Also try it from a Home Screen install where you can, since that's how Sarah plays.
- **Dates and times:** use `?date=` and `?clock=`.
- **Each item:** do the steps and compare with *Expected*. Mark Pass or Fail, with a screenshot for every Fail. Fix every Fail on Dev. Then turn the fix into a check in `npm run check` where it can be checked automatically.
- **If a fix would change a bible rule, a spec or an approved mockup,** stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".
- **Known and accepted** items are listed at the end. Don't report them.

## A. Nothing lost: what the buttons and the code art used to do

### Things only a button did (the handheld is gone)

Each of these was reachable by a key. Find its tap path. *Expected:* each one has a visible tap way to do it, on the same screen.

1. **Turn a held piece** (Select while holding). *Expected:* the TURN button or a tap on the held piece turns it.
2. **Nudge a held piece one tile** (D-pad while holding). *Expected:* drag moves it tile by tile, and it never jumps or drops.
3. **Turn a moved group** (Select while a group is picked up, `game.js` `groupMove`). *Expected:* a tap way exists.
4. **Turn a selected piece, and turn the home** (Select). *Expected:* the TURN button does both.
5. **Cycle walls up, cut and down, also from the Camera** (Select in the camera). *Expected:* the walls button works in the camera too.
6. **Turn the face in the Creator** (Select, `creator.js` `m.face`). *Expected:* a tap or swipe turns the Creator person.
7. **Spin the person in Style** (Select or arrows). *Expected:* swipe and the spin arrows both work on every Style tab.
8. **Change a print's ink color in Style** (Select on a print, `style.js` `setPrintColor`). *Expected:* a tap way to change it, or the ink shows as a color choice.
9. **Open the Guide from the Challenges board** (Select). *Expected:* the menu's Guide works from there, or a tap way on the board.
10. **Cooking and every chore by touch.** These could be played by buttons. *Expected:* every step type of every dish and chore can be done by touch alone, start to finish.
11. **Menus and lists by touch:** the Start menu, People, Homes, Settings, the Style name list, the challenge board, the party card and every confirm card. *Expected:* every row can be tapped. Nothing needs the cursor.
12. **Slide the view** (D-pad). *Expected:* a two-finger slide and a one-finger drag on the floor both slide it, and slide back to the home.
13. **Guide and tips text** (spec 011, spec 014 part C4). *Expected:* no "Start", "Select", "D-pad", "A" or "B" anywhere in the Guide, tips, toasts or cards.

### Things the code art did that a picture might not

14. **Painting every part.** For five pieces per catalog tab, paint each paintable part and put on each of the six patterns. *Expected:* the picture changes exactly the part painted. Nothing paints a fixed part. The card's color dots match the piece.
15. **Swatches.** Every swatch of every piece, in the catalog card and placed. *Expected:* card and placed piece agree.
16. **Props on and off** (mugs, books, pillows, the curio specimens, the reading things, the swing stars, the plush bunny). *Expected:* they sit on their spots at all four turns and move with the piece. Off leaves no gap or ghost.
17. **States.** The fridge door, the cat bowls (full and empty), the litter box (clean and dirty), the easels, the gift (wrapped and opened), the bed (made and slept in), the plate (full and empty). *Expected:* each state shows its picture at the right moment.
18. **Lights.** Every lamp, candle, screen and string light, at 5 PM and 6 AM, and switched by hand. *Expected:* the lit picture and its glow pool show. Nothing stays dark or lit wrongly after a reopen.
19. **Moving pieces.** Plants and the mobile sway, the stove, mugs and tea cart steam, both clocks show the real time, the sun catcher and both Christmas trees twinkle, the lava lamp glows and drifts, the baby swing swings, the record player spins. *Expected:* each moves like its old code drawing, at every turn. No picture jumps a pixel per frame.
20. **Garden.** Seed to sprout to growing to grown for each plant, a thirsty droop, and resting under snow. *Expected:* the stages are pictures, and the droop and snow show (code is fine for those).
21. **Seasons and holidays.** The title in each month, the holiday dressing on the home and the street, and Keep it. *Expected:* the right season and holiday art shows, and nothing is left from the last one.
22. **People's extras.** Glasses, hoops, the claw clip, prints, Keegan's tattoos and body hair, the beard and its color, Sarah's copper hair. *Expected:* they show in every pose, at every turn.
23. **Faces.** Blinks on Sarah and Keegan, and the drawn-in faces on the real people. *Expected:* no code face drawn over a drawn-in face. Blinks sit on the eyes.
24. **Over-the-head things.** Action bubbles, need nudges, the low-battery icon, hearts, sighs, the "oh?" and the bouncing question marks of the charger hunt. *Expected:* they sit just above the picture head of whoever they belong to, at every pose, including sitting, lying and the bath.
25. **Faces in boxes.** The knock card, the group knock card with 4 faces, the chat name tab, the party card, Find Sarah, the People list and the gig portrait. *Expected:* a picture face where the person has one. A waiting neighbor never shows.
26. **Memory book portraits.** Each people moment in spec 007's table shows its portrait, in what they wore that day. Every other moment shows the room shot. *Expected:* the portrait matches the outfit of the day and never puts Keegan in Sarah's clothes. `?art=code` shows room shots only.
27. **Camera photos.** Take one in each room. *Expected:* it shows the pictures as the room does, with no bars or buttons in it.

## B. Nowhere to get stuck

28. **Out of every screen by touch.** Open each of these and get back to the home with taps only: the gift, title, home (both modes), every tray, Build, the yard, the street, Style, the Creator, People, Homes, Favorites, the Camera, the Memory book (every tab), a Note found, the Guide, Settings, the Start menu, Cooking, every chore, a gig (offer, banner, hand-in, result), a visitor chat, a group chat, the Party card, the challenge board, a challenge, a reward card and every confirm card. *Expected:* a BACK chip, an × or a tap outside always works (spec 014 part C). Nothing needs a key.
29. **Pop-ups on top of other screens.** Make a knock, the Party card, a memory book pop card, the snow note, a toast and a low-need nudge happen while she's in Style, the Creator, Build, cooking, a chore, a gig, the book, the camera and a menu. *Expected:* none covers a button she needs or traps her. A knock waits or shows safely. Two pop-ups never stack so one hides the other.
30. **Walking.** Send Sarah to every piece type, on every floor, behind other furniture, past the cats and Keegan, and up and down every stair kind. *Expected:* she always gets there or says she can't. She never freezes, walks through a wall or stands inside a piece.
31. **Actions with nothing to use.** Try each together action and solo action in a home without its piece: Cuddle up and Wind down with no sofa or bed, Eat with no table, Cook with no stove, the bath with no tub, Charge with no charger. *Expected:* a kind message or a sensible stand-in, never a frozen bubble.
32. **Interrupts.** Start each action, then tap the floor, tap Keegan, tap a cat, open the menu, and get a knock. Also queue 3 actions and stop them. *Expected:* everyone stops cleanly and stands up. No one is left sitting in the air, half in the bath or holding a prop.
33. **Both of them busy.** Ask Keegan for a together action while he's in a busy part of his day. *Expected:* the bubble says so, and the queued action runs when he's done.
34. **Fast taps.** Double-tap every button and tab. Tap two things at once. Tap while a screen is fading. *Expected:* nothing opens twice, no blank screen, no stuck state.
35. **The charger hunt** (Nov 26 fix): a tap on the floor stops the hunt and walks her. Sofas, beds and cats are the only guesses. *Expected:* she can always give up by tap.
36. **Gigs.** Start a gig, leave it, come back, Hand in, Try again and Done. *Expected:* her own home and coins untouched until Done pays, and a tap way out at each step.
37. **Visits and stories.** The knock with Let in and Not now, every chat line, "I'd love to!", "Maybe another time", and a group knock. *Expected:* no visit can loop, freeze or knock twice in a day. Not now never loses the visitor for good.
38. **The street.** Walk to every house. A waiting neighbor's house says nobody's home. *Expected:* a tap always gets her back home.
39. **Closing partway through.** Start each, then close the app (swipe away, lock, Home), and reopen: holding a piece; dragging a new card in Life; moving a group; Copy colors; Paint; a gig; cooking; a chore; the Creator before Done; Style just after buying; dragging a room in Build; a party; the charger hunt; 3 queued actions; any confirm card; the Note found paper; the Christmas gifts opening; Wind down; a visit. *Expected:* nothing owned is lost or doubled, no coins are lost, and it opens to a working screen.
40. **Save on close from every screen** (Dec 1, C 69). Make a change in Style, the Creator, the book, Favorites, the camera, cooking or Build, then close from that screen. *Expected:* the change is kept.

## C. Animations and poses

Test each in all four turns of the home, on every floor, for Sarah, Keegan, and Sarah in a dress or skirt.

41. **Facing.** Walking, standing, sitting, phone and stir face the way they move or the piece they use. *Expected:* nobody faces a wall to talk or walks backward.
42. **Layering.** A person or cat in front of and behind every piece type, wall pieces and the walls. *Expected:* the nearer thing always draws on top. A table covers a lap. A chair back covers someone seen from behind at a desk. The bath rim stays in front.
43. **Sitting** (sit-v1): every seat in the catalog, alone and with two people. *Expected:* never taller than standing, the seat never covers the person, and nobody floats or sinks.
44. **The four new poses.** The phone (doomscroll and Video-call Mom), the bath, Cuddle up and the shared bed. *Expected:* each lines up with its piece at every turn. Each comes and goes without a flash of code, and the battery drains during the call.
45. **Wind down together.** Each prop: the joint, the bong (a stand-in for now) and a brownie, on the couch and on the bed. *Expected:* the prop is in a hand or on the nearest table, the smoke wisps rise from it, the pot-leaf icon shows on the button, fun fills and hunger dips, and the `wind-down` moment fires once.
46. **Together actions.** Hug, kiss, cuddle, play, cook together, go to bed and Wind down, from every spot in the home. *Expected:* they meet in the right place, the pair picture lines up, and both go back to what they were doing after.
47. **Recolors on poses.** Change each outfit piece, then run every pose. *Expected:* the pose shows today's colors. The skirt body is used for a dress or skirt. Keegan is never in Sarah's pieces.
48. **Transitions.** Sit to stand, stand to walk, walk to stairs and floor to floor. *Expected:* no frame where the person blinks out, doubles, or draws in code while a picture loads.
49. **The cats.** Every pose (walk, sit, side sit, loaf, curl, flop, box, eat, lick, play) with no hat, the Santa hat (Christmas), both party-hat colors (both birthdays) and Ralph's bowtie. *Expected:* pictures throughout. The hat curl and Ralph's hat-plus-bowtie stay code by design, and switch cleanly.
50. **Cat moments.** Napping on a new piece, the stairs, Ralph leaving the vacuum, Ralph's bowtie moment, Louie on the tub rim, a knocked-over thing that can always be picked up. *Expected:* each plays and fires its memory book moment once.
51. **Speed.** On a full three-floor home during a party with 8 guests, the frame rate holds and every animation keeps its pace.

## D. Every screen and mode

52. **The gift** (first open only, ever, even after import): the ribbon by tap and drag, the lid, and the home behind it, all in pictures.
53. **Title:** each month's season and cover, the holiday touch on each holiday, Continue, the mode label and the Life weekday.
54. **Christmas morning** (`?date=2026-12-25&clock=08:00`, fresh save): the gift, the tree, the note under it, the cats in Santa hats and the gifts under the tree. Also opening at 11 PM on Dec 24 and waiting past midnight. *Expected:* it comes once, never twice.
55. **Home, Sandbox:** the catalog tabs (Ours with no Coming soon card), Recent, Storage, My colors, Copy colors, Another one, Move a group, Clear room, Undo and Redo of 10, Favorites.
56. **Home, Life:** coins, prices, buying on set-down, selling back, needs and nudges, Keegan's day by time of day, meals on the table, Eat, the phone battery and charger.
57. **Build:** rooms, walls, doors (all six), windows (all styles), floors and papers (every kind, in her paint), stairs (every kind), erase, and Undo with coins.
58. **Yard:** ground, beds, pots, seeds by season, fences and the gate along all four edges, the yard decor, and the STYLE tab.
59. **Street:** every house, the season, the holiday dressing, and a waiting neighbor's house.
60. **Style:** every tab, card and piece on and off, the picture icons and color dots, prints, layers, spin, Life prices, and the bottom tray's STYLE tab opening it.
61. **Creator:** every build, age, gender, face shape, hair (with the four photo hairstyles in the right places), color and slider, Random, Undo of 20, and Done to Style. *Expected:* pictures except the looks that stay code by design.
62. **People and Homes:** every person, a made person moving into a built home, and each lot.
63. **Memory book:** every chapter and tab, portraits, the Photos tab up to 60, notes, the ribbons, and every moment that can fire today firing once with the right date. Then the unearnable-moment check (bug round, Job 4) lists nothing.
64. **Camera, Favorites, Guide, Settings:** each start to finish. Settings: Music, Sounds and Bigger text, kept after reopening.
65. **Cooking:** all 19 dishes start to finish, every step, Serve, the plate on the table, and Ralph coming over.
66. **Chores:** mow, weed, water, rake, shovel, dishes, vacuum, laundry.
67. **Gigs:** the pool not repeating, an empty room still paying, Life pays and Sandbox doesn't.
68. **Visitors and stories:** days 1 to 14 with `?date=`. Real people with pictures on days 1, 2, 4 and 6, story starts on 3, 5, 7, 9, 10 and 12, the first story friend on day 8, groups with kids, one grown-up alone sometimes, one story visit a day, and each set unlocking in two steps. No neighbor knocks.
69. **Parties** (bug round, Job 7): everyone met who is in pictures, up to 8, groups whole, one gift each, the full house at 4, and both birthdays. No card when nobody's been met.
70. **Challenges:** the board, starting, finishing, the reward ribbon on the wall.
71. **Holidays:** each of the nine dates, plus Christmas Eve at 4:59 PM and 5:00 PM, Dec 21 first snow, and the fireworks after dark on the Fourth. Includes the dressing, Keep it, the dressing gone the next day, "This season" and "Back in …".

## E. Changes that stick

For each, make the change, then check it after (a) leaving that screen and coming back, (b) another floor and back, (c) title and Continue, (d) reopening, and (e) backup, clear the site's data, import. *Expected:* exactly as she left it.

72. A placed piece's tile, turn, floor, swatch, paint, patterns and props; a stacked piece; a wall piece and its side; curtains.
73. A lamp switched by hand; Storage; Recent; My colors; a moved group; Clear room; a sold piece (Life).
74. The home's turn, zoom (settled at 1×, 2× or 3×) and slide.
75. Build changes on the Philly home and each lot, wall styles, and closing on a lot.
76. Outfits for everyone, Ralph's bowtie, made people, needs, cat care, the phone battery, and the pools (no repeats until each runs out).
77. Coins, stories in progress, friendship hearts, sets unlocked, gifts, the gig pool, the last dish, kept holiday dressing, Christmas gifts opened, today's party.
78. Favorites, the memory book (moments, dates, portraits, photos, notes), the New dots, Music, Sounds and Bigger text, and the gift shown once.
79. **Old saves:** a Dec 1 save and a Dec 7 save load with nothing lost.
80. **Backup:** the file holds every `ss.` key; import into a fresh browser brings it all back; a broken or empty file gets a kind message.
81. **Full storage:** fill photos to 60, many moments and favorites, all lots built, several people. *Expected:* saves still land, or she's told kindly. Report each key's size at its fullest.

## F. Layout and touch, after the handheld

82. **Spec 014's checks:** at 430 × 932 the game is 400 points wide, centered, inside the safe area, at exactly 5 phone pixels per game pixel. At 375 × 667, 360 wide at exactly 3. At 320 × 480 and 390 × 844 it fills the width. The edges are the night color `#22171f`. No handheld markup is on the page, and no other studio game changed.
83. **Sharp pixels:** no blurry or uneven pixels and no one-pixel seams in the room, the trays or the pictures, at 1×, 2× and 3× zoom.
84. **Every screen inside the safe area** (the list in B 28), in Safari with its toolbar showing and hidden, and as a Home Screen app. *Expected:* nothing under the Dynamic Island, the clock or the home bar.
85. **The status bar** on the Home Screen app sits over the night color.
86. **Sideways phone:** the "turn it upright" card shows, and the layout is right after turning back.
87. **Typing a name:** the keyboard opens and closes, and the game comes back to full height.
88. **No browser behavior:** no page zoom on double-tap or pinch, no rubber-band scroll, no text-select or long-press menu, no pull-to-refresh.
89. **Near-tap picking** (PR #521, test check 8): tap just beside the cats, people and furniture, at every zoom and turn. *Expected:* the right thing is picked, never the floor beside it. A piece behind a person, cat or wall piece picks the one she'd expect.
90. **Bigger text on small labels** (PR #521, test check 9): with Bigger text on, every small label grows, including the ones only 5 to 6 game pixels tall: card names, tags, prices, the SOON-style badges, the chat name tab and party names. *Expected:* nothing is cut off or runs past its card, including a 12-letter made-person name and the longest piece name.
91. **Gestures don't fight:** a quick tap opens, a half-second hold grabs, a drag on the floor slides, a long press asks Clear room, two fingers pinch and slide. *Expected:* the right one wins every time, next to each other and on a piece with a cat or person in front.
92. **Tap areas:** the padded 32 × 32 areas on Style, the catalog and the Creator never steal a tap from the button next to them. Report anything still under 44 pt at 430 × 932.
93. **The 600 random taps** pass in `npm run check` at every size.

## G. Speed, heat and memory

94. **Boot:** cold open time to the home on a 430 × 932 page. Record it.
95. **15 minutes on the home screen** (PR #521, test check 10): left open in Life with the cats wandering. *Expected:* the phone doesn't get warm or drain fast. Report frames drawn per second while nothing changes, and what draws every frame.
96. **An hour in Life** on a full three-floor home with a party. *Expected:* no slowdown, no growing memory, and no reload by iOS. Record memory at the start and the end.
97. **Away and back:** leave for an hour, then a day, then a month (`?date=`). *Expected:* needs and cats paused, plants not thirsty, the backup reminder after a month, and nothing redrawn in code.

## H. The private build

98. You can't run Keegan's real `src/private.js`. List for Keegan, in plain words, what to check when he runs `node tools/check.js --private` and opens the private build: real people knocking on days 1, 2, 4 and 6, their faces and outfits in pictures, the groups and kids, parties, the six stories and Tym's, the romance moments, and the notes.

## Known and accepted (not bugs; don't report)

- The neighbors and Biscuit wait for their pictures (January). The street's houses say nobody's home.
- `season-garland` stays code (its beads change color). The pride flag is held by Keegan.
- `pose-bed-pair` is a flat, square-on picture over the slanted bed (Keegan: use as is; a slanted one may come later).
- The bong is a stand-in until Keegan's photo.
- A hat on the cats' curl, and Ralph with a hat and the bowtie together, stay code.
- Made people with a tattoo, birthmark or face slider, and a nonbinary kid or teen, stay code. Curvy women, broad men and nonbinary people use stand-in bodies.
- Chores show no people.
- Moving the floor, walls, turn and menu buttons down near the tray (thumb reach) is January.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, at 430 × 932, 375 × 667, 390 × 844 and 320 × 480.
- A dated `changelog.md` entry. List each Fail by its number here, with its fix. Add what you couldn't test (the real iPhone, heat), the boot time, frames per second at rest, and the memory numbers.
- Tick only a To do or Bugs line a fix closes completely. There's no To do line for this sweep.
- Open one PR per group of fixes. Merge each once its checks pass (Keegan's standing OK, Dec 5). Deploy to Dev; don't release.
- Tell Keegan in plain words what to try on the phone during the Dec 20 to 22 sweep, and what to check in the private build (H 98).
