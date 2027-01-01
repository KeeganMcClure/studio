# Sarah's Sim changelog

What the Developer has built, newest first. The Designer reads this before every rules check.

## Dec 31, 2026: The private check works with real names (Designer mailbox, Dec 22)

**Built, checks only, nothing in the game changed:**
- `node tools/check.js --private` picks people and notes by role from the loaded data: the first simple friend, the first friend with a story, the first group with a story and its kids, the first-month notes and the first dated note with its own date. No placeholder id, name or date is expected any more, and no real one is in the repo.
- **Party guests** reads the friend's name and party lines and the group's size from the data.
- **Together moments:** a sofa turned away must show no pair picture; a facing one may show the sitting-close picture.
- **Neighbors, group visits and story order** allow for other friends' stories that are ready or still going. The five test copies are only added in the public run.
- **In bed at night** also expected no private picture; it now takes the picture away for that one step.
- **Keegan's day:** after dinner a small together moment can keep Keegan busy for about 12 seconds, and the check counted the same activity twice. It now waits until he has moved on.
- **The street check** failed once on GitHub (Jan 1): a falling snowflake crossed the spot where it reads the road's color. It now reads the color with no snow falling.
- **A song cut off as the page reloads** no longer counts as a missing file (it failed once on GitHub, Jan 1). Songs play from a copy in memory, which the check's old exception didn't cover. A song that's really missing still fails.
- **The backup check** failed once and couldn't be made to fail again in 36 more runs. It read the save twice while the game was playing, so it now reads it once, and a failure names what changed. The cause of that one failure isn't proven.

**Tested on made-up data** with other ids, names and dates, a group of four and five stories, because the real file isn't in the cloud session. It runs to the end. The last full run had one failure left, Keegan's day, fixed after it (below); that section then passed 48 times out of 48. The public checks passed in full in both art modes before that last fix. Four faults put in on purpose (a dated note a day early, a pair picture on a turned-away sofa, two story visits in a day, a kid left out of a party) were all caught.

**Left:** one run on Keegan's real file, next time a private copy is made.

## Dec 31, 2026: Seasons outside the home (spec 019), and five checks fixed

**Built, 0 PixelLab gens, no save changes:**
- **The street follows the date.** Lawn, ground, road, sidewalks and roofs share one season, so on March 1 the snow goes everywhere at once: around the home, in the yard, on the beds, past the windows and on The Block. `SS.outSeason` in `sky.js` is the one place that decides it.
- **Drawn houses and trees.** The brick blocks behind the home are now The Block's own rowhouses, with street trees that are bare, in blossom, green or turning, some lit windows at night and roof snow in winter. One tree stands out front, as in the approved picture; the rest are off to the sides.
- **On the ground:** flowers in spring and summer, fallen leaves in fall, snow banks along the curb in winter. Snow, petals or leaves drift past.
- **A rainy day now and then:** about 1 day in 5 in spring, 1 in 8 in summer and 1 in 6 in fall, never in winter, on a holiday or on a birthday. The date picks it, so the same day is always the same. Grey sky, rain and puddles, at home and on The Block.
- **The Block's Christmas lights and wreaths** are up only in Christmas season (Dec 1 to Jan 6), not all winter.
- **Reduced motion** on the phone stops everything that falls.
- **One switch** (`SS.SEASONS_OUT` in `sky.js`) brings back the old outside, matched picture for picture with the build before this.

**Checks:**
- New check: the lawn matches the ground in every season at four times of day, Feb 28 against Mar 1, the rain, the Christmas lights, reduced motion and the switch.
- The two wrong checks from the Dec 26 mailbox: "Life shows the change made in Sandbox" now looks for the armchair itself, and the wink check holds the breath still.
- Three checks failed on Dec 31 only, on the old build too, because the game opens looking at the New Year's streamers with its message up: the charger-hunt tap, turning the home, and the chore sparkle. They now run on an ordinary day.
- The camera check looked for a black strip above the home and mistook dark brick for it; it now looks for black.
- `npm run check` stops at once in this cloud session, so its steps ran one by one, split into parts side by side, with the clock on Dec 31, in both art modes. The four sections above failed in that run, were fixed, and passed when run again. The art check passes.
- **Speed**, on a slowed-down computer: about the same as before for a whole picture. The outside alone took up to 1.6 ms longer in one spring view.

**Left:**
- Keegan hasn't seen it on an iPhone yet.
- The garden still has its own rain days, which don't match the new ones (asked in the mailbox).

**Deviations and small choices:**
- The snow-covered plant card says "Resting until spring" on Mar 1 to 19, after the snow is gone but before the garden's own spring. The words are a draft.
- Shovel Snow keeps the garden's dates, as the spec says, so it can still show up Mar 1 to 19.
- With `?art=code` the old brick blocks stay, with no trees.
- The rowhouses on The Block itself still have no snow on their roofs in winter, as before.

## Dec 24, 2026: One last run before Christmas (Designer mailbox, four Dec 24 files)

**Built, 0 PixelLab gens:**
- **One size on the Style screen** (spec 002, part A): the screen alone decides if people are drawn at 2x. On Keegan's iPhone (390 x 844) Updo, the Santa, witch and bucket hats, the black cap and all of Keegan's looks are no longer half size. Tall hair goes behind the name and the buttons, which still take the tap. The Style camera starts its picture a little higher when hair or a hat reaches up there, so nothing is cut off (`style.js`, `SS.styleBig`).
- **The Creator follows the same rule.** Its tray is taller, so on 390 x 844 everyone is 1x there, whatever the hair, and on 430 x 932 everyone is 2x.
- **Outfit outlines** take the color picked, not the color the piece was drawn with: 460 Style-size part maps, plus the outline colors in `engine/art.js`. The striped top cardigan, the ditsy tie blouse and the small map figures are left as they were, as the file says.
- **Icons that read on a phone:** the whole set, 63 pictures in the new `icons.js`, on the Style, Build, Yard, Furniture and Memory book tabs, the Start menu, the action buttons and the right-edge buttons. The dishes plate has an edge.
- **App icon:** Louie and Ralph on the Home Screen, shipped beside the page in both builds. The launcher copies it to the Dev site too (`launcher/tools/build.js`).
- **Bottom bar:** the iPhone status bar style is `black` now, so the bottom bar isn't too tall from the Home Screen icon.

**Checks:** new ones for the one size (every hairstyle and hat, all turns, four screen sizes; the build before fails it), for every icon in its button at 320, 375 and 430 wide, and for the app icon and status bar. The chore sparkle check sets its clock before opening Life, so the Christmas Eve message no longer covers the sparkle.

**Left:** nothing from the four files. Not tried on a phone.

**Lose nothing:** no save key changed, and no piece moved.

## Dec 24, 2026: The bathtub fits its own two tiles (Designer mailbox, 2026-12-24-sarahs-sim-bathtub-turn.md)

- **Built:** the tub's picture runs along its two tiles at every turn, instead of across them. It uses the same two pictures, mirrored, and sits 4 to 5 px higher so all four feet are on its own tiles (`art.json`: `shift` and the anchors). No PixelLab gens used.
- **In the bath:** Sarah or Keegan still sits at the middle of the tub, in the water. The line that hides them behind the front rim now follows the picture's rim, so their shoulders and the bubbles aren't cut off at a slant any more (`agents.js`, `drawBath`).
- **Same fix everywhere:** the catalog card, the memory book's photos, the bubbles and the duck, and all five colors. It's the only tub in the catalog.
- **Why it was wrong:** the pictures were redrawn on Dec 6, and on Dec 11 their turn was taken out. The check from then only compared the middles, so a tub lying across its tiles passed.
- **Check:** a new check for the tub in all 4 turns and 4 views, every color, at 1x, 2x and 3x: nothing over the tile in front or beside it, and it runs the way its tiles do. The build before this fails it. The bath check now also makes sure the front rim is never covered. The old middle-only test is gone.
- **Another check fixed:** the Wind down together check failed about half the time, on the build before this too. It could watch the ground floor while they sat on the couch upstairs. It now starts on Sarah's floor. The game itself was right and didn't change.
- **Left:** nothing. Not tried on a phone.
- **Lose nothing:** no save key changed. The tub keeps its tiles and its place, and taps still follow its picture.

## Dec 23, 2026: Shorts show when people sit (Designer mailbox, 2026-12-22-sarahs-sim-shorts-sitting.md)

- **Built:** Sarah or Keegan in shorts, or with nothing on the bottom, sits in the Designer's new shorts pictures: sitting, reading, eating, gaming, on the laptop, from behind and on a cushion. The shorts end right above the knee, with bare legs below (`pixart.js`, `wearsShorts`). Keegan gaming on his feet uses his gaming one too.
- **Art:** 34 pictures and their part maps are in `people/`, listed as two new bodies, `sarah-shorts` and `keegan-shorts`. No PixelLab gens used.
- **Check:** new check for both of them in all four shorts and with nothing on the bottom, in all seven poses at 1x, 2x and 3x. It fails without the change. The checks on moving hands, hats and 3x sharpness now cover the two new bodies.
- **Compared with the build before:** jeans, a skirt, a dress and the tartan pajamas are the same pixel for pixel in every one of these poses.
- **Left:** kneeling, standing up and the other poses keep the long pants, as the file says. When Sarah eats, games or uses the laptop, her shoes still take her hair color and the laptop screen her shorts' color; the file leaves that for after Christmas. Not tried on a phone.
- **Lose nothing:** no save key changed.

## Dec 23, 2026: Creator, eyebrows and hair highlights (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 6; spec 003, part B)

- **Eyebrows:** the Eyes tab has two buttons, EYES and BROWS. BROWS has 8 shapes (straight, soft arch, high arch, rounded, thick, thin, angled, short) and a color row: HAIR (the default) and the 16 hair shades. Straight is the shape everyone had.
- **Brow color:** HAIR now means the hair's own dark shade. On the new art brows were black from the front, whatever the hair, so people she already made get brows that match their hair.
- **Highlights:** the Hair tab has COLOR and HIGHLIGHTS. HIGHLIGHTS is NONE (the default) or any of the 16 shades, in the pictures' own highlight part. The old drawing puts them on its light strands.
- **Random** rolls a brow shape with the eyes, in the hair's color, and takes highlights off with new hair.
- **Ready-made faces** have their own brows, so a brow choice goes back to the custom face, like any other face choice. The Eyes, Nose and Lips cards now show that too.
- **Also:** the sliver of wall beside the cheek is closed on long, long waves, locs and half up too, not only the headband (Job 2's fix, with its check widened).
- **Check:** new check by tapping the cards and colors: every shape, color and highlight in the mirror, then Undo, Style, the map and the save, in both art modes. The build before this fails it.
- **Left:** a buzz cut has no highlight part in its picture, so highlights don't show on it. A brow under a fringe stays under it. At map size the brow's color shows, but not its shape.
- **Lose nothing:** three new optional parts of a saved look (`browShape`, `brow`, `hi`). Old saves have none of them and load as before.

## Dec 23, 2026: Creator, elders look older (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 5)

- **An elder in the new art** gets longer smile lines from the nose past the mouth, a light line under each eye, and brows in the hair's color, a little lighter. Before, the brows were black even under white hair. Front and side.
- **The Smile lines switch** still turns the mouth lines off, and only those.
- **Ready-made faces** stay as drawn.
- **Check:** new check on every head shape, front and side, with the switch on and off. The build before this fails it.
- **Left:** on the map the lines are too small to see, but the lighter brows and grey hair carry over.
- **Lose nothing:** no save key changed. An elder she already made shows the new lines the next time they're drawn.

## Dec 23, 2026: Creator, a bigger person in the mirror (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 4)

- **Twice the size** where the screen has room (430 x 932, say), the same way Style does it, with the mirror and rug to match. Shorter screens keep today's size.
- **Turn arrows** are big white points on rose, and their tap areas are bigger. By the bigger person they sit beside the middle.
- **The first tip** sits over the mirror, never on the cards. It also stays off the head. On the smallest screen (320 x 480) it covers part of the head on the face tabs, since there's no other room.
- **Holiday toasts** wait until the Creator is closed, then show for their full time. Ordinary notes still show.
- **Check:** new check at 3 screen sizes for the size, the room above and below, the arrows, the tip and the toast order. The build before this fails it.
- **Left:** Style's own turn arrows are still the small ones.
- **Lose nothing:** no save key changed.

## Dec 23, 2026: Creator, grown-ups stay in the new art (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 3)

- **No more switching back:** a moved slider, a tattoo, a birthmark, stubble, a mustache or a goatee no longer turns a person into the old drawing. They're pictures in the mirror, Style, the map and People.
- **Face sliders:** the six face sliders work on the pictures. An eye that would cross the edge of the face stops just inside it.
- **Facial hair** takes the color she picked, else the hair's. Before, over a picture, it came out lip pink. Stubble is soft dots on the jaw, chin and upper lip. All three also sit right on the ready-made faces.
- **Tattoos and birthmarks** are drawn over the picture body, only on bare skin. The six spots are measured on each body, front, side and back (`SPOTS` in `pixart.js`). A birthmark still lands under her finger.
- **Hidden for now:** jaw width, cheeks, height and build, while the person is a picture. Their saved values stay, also through Random and RESET, and pictures ignore them. The Age tab has 3 slider pages, not 5.
- **Small difference:** from behind, tattoos on the arm and leg are on the right, the same arm as from the front. The old drawing shows them on the left in both.
- **Check:** new check over every head shape and build with each of these, colors, bare skin and sleeves, drags, RESET and saving. The build before this fails it. Two older checks expected the old drawing here and now expect pictures. `?art=code` gives the same 1,728 test figures as before, pixel for pixel.
- **Left:** a nonbinary kid or teen, and a young person with no ready-made face, are still the old drawing. A short or full beard on a woman's head has no picture, so it's plain code shapes.
- **Lose nothing:** no save key changed. Birthmarks are saved the same way as before.

## Dec 23, 2026: Creator, hair never hides an eye (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 2)

- **Men's custom faces** sit 5 px further left from the front (`pixart.js`, `artFaceAt`). Their glasses and hoops move with the eyes. Women's faces and all side views stay.
- **Eyes over the hair:** the lash line, the white, the iris and 1 px round it go back on top after the hair, front and side. Hats still cover hair and eyes as before. Brows can stay under a fringe.
- **Ready-made faces** follow the same rule. Their eye rows are measured in one table (`EYE_ROWS`).
- **Also:** glasses from Style sat 3 px under the eyes of a woman with a custom face. They're on the eyes now.
- **Twists on the wide woman's head** are drawn in pictures for made people now. The exception stays for real people.
- **Headband:** the gap beside the near cheek is the hair's darkest shade, down to the shoulders.
- **The map** uses the same figure made smaller, so it follows. Looked at 1x, 2x and 3x.
- **Check:** new check over every hairstyle, 8 face shapes, women and men, front and side, with custom and all ready-made faces. The build before this fails it in 463 places. Then all of them looked at on a sheet.
- **Left:** on men, a thin strip of wall still shows beside the cheek with long waves, locs, long hair and half up. Only the headband was on the list. The same fill would close them.
- **Lose nothing:** no save key changed.

## Dec 23, 2026: Creator, small fixes (Designer mailbox, 2026-12-22-sarahs-sim-creator-fixes.md, Job 1)

- **Kid's face:** the Face, Eyes, Nose and Lips zoom looks where the head really is, at every age and height. The option cards do too.
- **Random** keeps age, gender, pronouns, extras, the four switches and the outfit, and rolls the rest. The sliders go back to the middle, as before. A hold on Age or More does the same as a tap.
- **Ready-made faces:** picking an eye, nose, lip or their colors, makeup, freckles, a switch or a face slider goes back to the custom face in the same Undo step, with a CUSTOM FACE toast.
- **Cards:** nose cards show the nose. Body cards are taller and show the whole person. Names stay inside every card, also with Bigger text on.
- **Move-in card:** "For <Name>" has its own line, with the new words when No home yet is the only choice.
- **Editing** shows their name, with its own words on leaving. A BACK chip at the top left does what B does.
- **Check:** new check for the zoom at every age, Random, the ready-made faces, the name and the way out. It fails on the build before this.
- **Left:** a ready-made face still doesn't show glasses or piercings from the More tab. They weren't on the list. A kid's small face in the People list is still cut off.
- **Lose nothing:** no save key changed.
- **Check fixed after its first run on GitHub:** a person has two breathing poses, and the zoom check only passed if the clock was on the first one. It now checks both. The game itself didn't change.

## Dec 23, 2026: The Block's ground reaches past the screen (Designer mailbox, 2026-12-22-sarahs-sim-lights-that-glow.md, Job 3)

- **Built:** on a tall phone, the park, the cross street and the snow or grass carry on past the bottom and side of the screen, worked out from the screen's height and where the view stands (`street.js`, `groundEnds`). No sky shows below the street any more.
- **Also:** the brick sidewalk goes on past the cross street, in front of the last house, where a small corner of sky showed on every phone. The park fence runs on with the ground.
- **Deeper in the park:** more grass blades, small dips in the snow, nine trees and two benches, so it isn't a bare field. Only what's on screen is drawn.
- **Check:** new check at 430 x 932 and the three test sizes, winter and summer, day and night, with and without a card open, at 17 spots along the block: not one sky pixel below the street. It fails on the old build at all four sizes.
- **Speed:** drawing The Block takes 1 to 2 ms more a frame than before in the test browser (3.5 to 5 ms). Not measured on a phone.
- **Left:** nothing. **Lose nothing:** no save key changed.

## Dec 23, 2026: The two of them in bed at night (Designer mailbox, 2026-12-22-sarahs-sim-lights-that-glow.md, Job 2)

- **Built:** anyone lying in a bed now has their sleeping head on the bed's own pillow and a long soft shape under the bed's own quilt (`bednight.js`). It's in the quilt's real color or pattern, also after a repaint, with the sheet folded over at the top. The box and the flat pictures over the bed are gone.
- **When:** asleep or scrolling, one of them or both, in the double, single and bunk bed, in all 4 turns. Scrolling adds a small phone with a soft glow. The covers rise 1 px with the slow breath.
- **In front:** the footboard, the throw and a cat on the bed stay in front of them. From the head end, you see the tops of their heads behind the headboard.
- **Lie In and Go to Bed** use this look too. The bed cuddle and the memory book keep their pictures.
- **Heads:** cut from `pose-bed-pair` into the art list as `pose-bed-head` (map and zoom, with a recipe). Hair, skin and beard colors follow Style. No PixelLab gens used.
- **Taps:** a tap on a head or the covers finds the person lying there.
- **Check:** new check: every bed, 4 turns, 1x, 2x and 3x, each of them alone and both, asleep and scrolling, every quilt color, a painted one and plaid, the breath, a cat, taps, and `?art=code` as before. It fails on the old code. The older "asleep alone" check now only tests the breath, since its solo picture is gone.
- **Left, for the Designer:** in the bunk bed they lie in the top bunk, since a head doesn't fit in the bottom one. The hairstyle in bed is always the one in the picture (Sarah's bun), only its color follows. In the private copy with cuddles on, Lie In and Go to Bed run as the bed cuddle, so they still show its own picture.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: Lights that glow (spec 017; Designer mailbox, 2026-12-22-sarahs-sim-lights-that-glow.md, Job 1)

- **Built:** at night the dark stays and lamps lift it, so furniture near them shows its real colors with no haze. Tree bulbs and stars, December's wall lights, string lights, garlands, candles, fires and lit lampshades keep their full color with a small halo. The trees give half a floor lamp's light. Nothing shines through a person, a cat or furniture in front of it.
- **Inside the home:** lamp light no longer lands on the lawn, the street or the outside brick, in any turn. The front windows throw a faint warm patch on the ground at dusk and night.
- **Floor shadows:** every piece standing on the floor has a soft shadow to its lower right, day and night, over rugs and under furniture, and never falls through a wall into the next room. Code drawings that already have one don't get a second.
- **How:** `glow.js` works out what shines once and keeps it until the home changes. `engine/lightmap.js`, which any game can use, lays the light over the room.
- **One switch:** `SS.LIGHTS = false` in `glow.js`. With it off, 144 views (3 floors, 4 turns, 3 wall settings, 4 hours) are the same as the old build, pixel for pixel.
- **Speed:** on a slowed-down test browser, a night frame at 3x takes 2 to 20% longer than before, by run (the limit is about 20%); measured frame by frame, old and new in turn, it's 4% at most. At 1x and 2x it's 10 to 23% longer.
- **Check:** new check: bulbs at 11 PM in 4 turns, no light on the lawn or brick, no seams, nothing through a person, off lamps, shadows, nothing worked out twice, and the switch.
- **Deviation:** lamps and the fire pit in the yard still shine, but no longer light the lawn around them, since the spec says lamp light never lands on the lawn.
- **Left:** Keegan's iPhone test. **Lose nothing:** no save key changed.

## Dec 22, 2026: The Find Sarah button shows her picture face (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 7)

- **Built:** the small face in the top bar is her head as she stands on the map, in her hair, hat and pajamas. Her chin sits at the bottom of the button, so her whole face always shows. Only the tip of a tall hat is cut.
- **Check:** new check with every hat that has a picture and every hairstyle of hers.
- **Left:** the sage bucket hat has no picture yet, so in it she's still the old drawing on the map, and the button matches that.
- **That's all seven jobs of the file.** No PixelLab gens used. **Lose nothing:** no save key changed.

## Dec 22, 2026: Catalog cards never stick on old art (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 6)

- **Built:** a drawing the game keeps (`SS.keepArt`) is made again when a picture it was waiting for arrives, then kept for good. The engine now says when pictures are still on their way (`StudioArt.busy`).
- **Where:** catalog, Storage, search and reward cards, and the memory book's room photos and portraits, which had the same fault. Also Favorites, the photo on a finished challenge or gig, and the Guide's pictures.
- **Check:** new check, with pictures loading as they do on the phone: every furniture card on every tab and six memory book photos asked for right after a fresh start, then compared with the finished pictures. It fails on the old code.
- **Left:** nothing. **Lose nothing:** no save key changed.

## Dec 22, 2026: Hair in poses matches hair standing (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 5)

- **Built:** in every pose picture, the bath, bed and the memory book's portraits, hair is shaded without its dark outline, and its light parts go toward the hair's own highlight, never white (`engine/art.js`, `tone`, used only by poses). No furniture color changes.
- **Matched to standing:** Sarah's hair standing is about half highlight color, so the poses mix in the same share for the style she's wearing.
- **The phone:** the pale bar on the chin is gone. Sarah's strip of light also sat on her neck, so it's now at the top edge of her phone.
- **Keegan's beard:** as it was, in his hair color, and a bare chin when Style takes it off.
- **Check:** new check: Sarah, and Keegan in all 16 hair colors, in every pose at map and zoom size, close to their hair standing and never lighter than the highlight.
- **Left:** Keegan stirring at the stove at 2x and 3x has hair that's part of the fixed picture, so it stays brown in any other hair color. He's brown-haired, so it only shows if his color is changed.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: In the bath, in the water (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 4)

- **Built:** in the bath, Sarah or Keegan sits at the middle of the tub and 9 px lower, whichever end they climbed in from. The front rim still covers them (`agents.js`, `drawBath`). The progress bar and thought bubble moved down with them, and the memory book's photos do the same.
- **Bubbles:** the few in her bath picture that fell outside the tub aren't drawn. The steam and the three bubbles that drift up are as they were.
- **Check:** new check for both of them, from either end, in 4 turns, on two floors, at 1x, 2x and 3x.
- **Found, not changed:** the tub's picture is drawn across its two tiles instead of along them, so one end hangs over the tile next to it. It was like this before and in the mockup too. Asked in the report.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: No more old code people (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 3)

- **Built, facing away:** reading at the shelf, reaching into the fridge, stirring and opening a gift with their back to you is the normal standing picture from behind, for both of them (`pixart.js`, `BACK_STAND`).
- **Built, facing you:** Sarah reads and snacks standing in her two new pictures, in trousers or a skirt. Keegan does it in his phone picture, with a small open book or an apple in three stages drawn over the phone, and no glow. Their heads nod 1 px now and then over the page, and on each bite.
- **Also:** walking with the phone draws the walking picture. A pose picture that's still loading shows the standing picture for that moment, not the old figure.
- **Check:** new check plays every Life action from both sides of the home, then puts every pose on both of them, facing both ways, at 1x, 2x and 3x: the old code person is never drawn. It fails on the build before this.
- **Left:** someone scrolling in bed, or in a bed turned toward you, still has the old code head. That's Job 2 of the lighting file. Sarah's hair in these poses is still pale (Job 5).
- **Lose nothing:** no save key changed.

## Dec 22, 2026: Cats lie on things, not above them (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 2)

- **Built:** every piece a cat naps on, and every rug, has its cat spot in one table (`seats.js`, `CAT_SPOTS`), with the Designer's numbers. The near arm is drawn over the cat from the front, and the piece's back over it from behind where the table says so. The memory book's room photos use the same spots. Only the drawing moves.
- **The crib:** cats don't nap there any more.
- **Nudged by eye:** with someone else on the same sofa, a cat on an end place moves 2 px in, not 5: at 5, one cat hid the other on a two-seat sofa. The bath mat is 2 px down, not 4, or the cat was off its front edge.
- **Also:** a cat sitting on a sofa or a bed in a together moment uses the same spots. A seat's back drawn over someone is now smoothed at 2x and 3x like the seat itself.
- **Check:** new check over all nap pieces and rugs, both cats, curled and loafing, 4 turns: the piece's own picture is under the cat, and its back is in front from behind. A new nap piece with no line fails it.
- **Looked at:** every piece in 4 turns at 2x, and eight of them at 1x.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: No old code cats on Christmas Day (Designer mailbox, 2026-12-22-sarahs-sim-broken-art.md, Job 1)

- **Built:** curled up, a cat wears no hat: the plain curl, or Ralph's bowtie curl. Ralph in any hat shows the hat and leaves the bowtie off; it's back when the hat comes off. The party hats follow the same two rules (`pixart.js`, `artCatKey`).
- **Check:** new check on Dec 25 with Ralph's bowtie on: both cats in 11 poses, at 1x, 2x and 3x, never the code cat. The art check now covers every pose, hat and bowtie together, and no longer expects those two to be code.
- **Left:** Jobs 2 to 7 of the same file.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: The 100 tests, and what they found (Designer mailbox, 2026-12-22-sarahs-sim-100-tests.md)

- **Run on:** build 20261222-1921, starred ones first. The full list, with every number marked, is in `handoffs/mailbox/to-designer/2026-12-22-sarahs-sim-100-tests-report.md`.
- **Fixed, plants floated above their beds and pots (test 65):** the plant pictures are anchored at the foot of their soil, but were drawn from the tile's back corner like every other small piece, so all 27 plants hung in the air above the soil at every stage. They now go down to the middle of the tile (`pixart.js`, `plantDown`). Plants under snow were drawn in code and were always right.
- **Fixed, Bigger text ran out of its box in five places (test 90):** the title's grey lines, a tip's IN THE GUIDE, cooking's BACK, and the Challenges page's Start here line and count.
- **Fixed, a patch of brick showed through a nearer wall (test 5):** where a second joined room met the house's corner by the stairs.
- **New checks:** plants stand in their soil (every plant, 4 stages, 4 turns), and the words check now covers those five places with Bigger text off and on.
- **Failing, left for after Christmas (nothing breaks):** small things float above seven low tables (test 30), and four cooking step titles are cut short (test 60). Pictures of both are with the report.
- **The outfits check that came and went ("not wearing what she had on"):** a fault in the check, not the game. If Sarah happened to be sitting, standing her up for the picture dipped her a pixel in one picture and not the other. Made to sit first, the old check fails and the new one passes.
- **Songs cut off by a reload** (Designer mailbox, 2026-12-22-sarahs-sim-two-check-failures.md): the main check no longer counts a song download that a reload cut off (`ERR_ABORTED`, songs only). A missing song still fails: tried with one taken out. I couldn't log the error GitHub saw, so its next run is the proof.
- **The art check** opened the game straight from disk, where the browser won't load the real songs, so nearly all of it failed once the songs were in. It's now served the way the web serves it, like the main check.
- **Left:** tests 89 and 95 to 98 need a real iPhone; 99 and 100 need the private build.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: Nobody walking past pulls furniture through a wall (Designer mailbox, 2026-12-22-sarahs-sim-wall-order-check-comes-and-goes.md)

- **Reproduced:** with one cat or one person put at every step of every floor, in 4 turns, walls up and cut, furniture drew on the wrong side of a wall at 1,399 of 17,616 spots. Now it's none.
- **Why:** the drawing order comes from "this is behind that" pairs. Someone crossing a wall's line could make a circle (cat behind table, table behind wall, wall behind cat), and the circle was broken at whatever link came up first, often one between a table and a wall.
- **Fix (`engine/iso.js`, `sort`):** when a person or an animal is in the circle, the home is ordered without them, then each of them goes in where they fit best. Nobody walking past can change how the furniture and walls draw. Only Sarah's Sim uses `sort`; no other game changes.
- **Check:** new check "someone walking past" walks a cat and a person across on purpose, so it no longer depends on luck. It fails on the old code.
- **Left:** the person or cat can still be on the wrong side of a wall themselves in a few of those spots (149 of the 17,616, from 1,657), mostly right in a doorway.

## Dec 22, 2026: People sit on the cushion, facing the way the seat faces (Designer mailbox, 2026-12-22-sarahs-sim-sit-on-seats.md)

- **Built:** every seat has its cushion spot and, where it has one, its near arm, in one table (`seats.js`). A sitting person's butt is on the cushion, they face the seat's way in all 4 turns, the near arm is drawn over them, and from behind their legs are hidden by the seat. The new side picture (`pose-lounge`) is used for just sitting. The desk chair's front picture is mirrored to match the other seats. Memory Book pictures sit people the same way.
- **Only the drawing moved:** where people stand, walk and are tapped is the same as before.
- **Also:** gaming uses its side picture on a seat, the cuddle pictures sit 4 pixels lower with the near arm in front, and a mug follows their hands.
- **Check:** new check over every seat, 4 turns, both of them, still and reading. Looked at by eye as well: all 22 seats, 4 turns, both people.
- **Deviations:** the breakfast nook, sewing table, drafting table, garden bench, thrift armchair and nook bench use the plain spot, not one of their own; they looked right by eye. The feet-in-lap and head-in-lap pictures moved the same 4 pixels, but those are only in the private build, so I haven't seen them.
- **Seen, left (art, not code):** Sarah's reading picture has a few skin-colored pixels in her hair, and her gaming picture a white patch at her shirt tail. Shorts still look like long pants when sitting; that's its own To do.

## Dec 22, 2026: The 16 songs are in, and the music never stops (Designer mailbox, 2026-12-22-sarahs-sim-real-songs.md and 2026-12-22-sarahs-sim-music-never-stops.md)

- **Songs:** all 16 of Keegan's songs play in place of the code-made ones: everyday songs by time of day, the original Christmas songs in December, and one each for the special days.
- **Never stops:** the next song starts 1 to 2 seconds after one ends and fades in over 1.5 seconds. It used to wait 20 to 40 seconds.
- **Check:** new check that the next song comes in on time, fades in, is a different one, and is a Christmas song in December. A song that is missing now fails the checks.
- **Good to know:** the songs come to about 37 MB, downloaded in the background beside the game. Offline play of the songs in the private copy hasn't been tried.
- **Left:** the cat sounds are still made in code.

## Dec 22, 2026: A joined room draws right (Designer mailbox, 2026-12-22-sarahs-sim-joining-room-layers.md)

- **Walls:** two walls are now compared by which stands nearer, so the house's low brick wall no longer draws over the new room's tall wall (`engine/iso.js`, `scene.js`).
- **Floor edge:** the brown edge follows each floor's own tiles. It no longer runs round empty corners of the lot, or hangs in the air round the upper floors.
- **Erasing the wall between two rooms** opens them up and keeps both rooms, each with its own floor and paper (spec 004, part B). It used to merge them into the bigger one's floor and paper. Drawing the wall again closes it.
- **More than asked:** two joined rooms, and a room on floor 2, draw right too. Those could have waited for January.
- **Check:** new check for a joined room, 4 turns, 3 floors, walls up and cut.

## Dec 22, 2026: Pre-install sweep of everything since Dec 12 (Keegan's Dec 22 job; fixes only, 0 PixelLab gens)

- **How:** at 430 x 932, in Life, with a new save, the Christmas-week test save and the Dec 7 test save, at 2 PM and 11:30 PM (and 7:30 PM in the new save, when Keegan is free): the home in all 4 view turns with the street in front, a tap on Sarah (the meters card and its mood line), every action on every kind of piece (sitting, typing, the chores and their sparkles, watching, lying in), each of Keegan's together things (chat, hug, kiss, cuddle up, a game, bed), the charger hunt, a gig in its 6 x 6 space, a reload in the middle of an action and in the middle of a gig. Plus the full checks at night (1:45 AM) and by day (1:45 PM), which cover the pose colors, cat walks, glances and breathing, the charger marks, gig room likes and the rest.
- **Found and fixed:** LIGHT on the string lights (entry below).
- **Three checks that only failed from Dec 21 on, fixed (not game bugs):** on Dec 21 the game shows FIRST SNOW (and its memory) when it opens. The buttons check (`3 to 5`) pressed A to step into the catalog, and A first closed that message; the photo check (`Dec 1 bug sweep`) looked for its NO ROOM note on screen while it waited, rightly, in line behind FIRST SNOW; the Guide check (`6ag`, all 6 sizes) looked for the home tip after 1.4 s, while tips rightly wait for the message to go. The first and third now clear the message before they look, the second also looks in the line.
- **Wall order under load:** with four check runs at once, `6c` (view 2, floor 1) and `6b` (the toilet on floor 2) reported pieces over or under walls, a different list each run. Each passes alone in both art modes, so it's the busy machine, not the game.
- **Seen, left:** the outfits check (`6i`) "after a reload, Sarah in the home is not wearing what she had on" fails on most runs today, on main as well, and passed on one; both drawings show the same coat, dress and ponytail, differing slightly through the body. Not a lost outfit; left for after the install.
- **Seen, by design:** a gig in progress isn't kept if the game is closed or reloaded; she's back home and can take one again. No rule asks for more.
- **All else passed:** no errors in any of the 7 runs, the meters card and mood line on a real tap (sitting on the sofa and in bed too), the charger hunt's marks (15 in the new save), and the Christmas gift added once only across reloads.

## Dec 22, 2026: The string lights' LIGHT no longer says SOMETHING WENT WRONG (pre-install sweep)

- **Found in the sweep, reproduced:** in a new save, LIGHT on the string lights in the starting home threw an error as Sarah got there. The game caught it, showed SOMETHING WENT WRONG and broke the action half way (a second error followed), and the lights didn't come on.
- **Why:** when an action starts, Sarah turns to face the piece. For a piece hung on a wall, the code asked for its floor tiles with nothing to look up, which throws; it meant to fall back to the wall spot. That came in with the string lights' action (PR #547), and no check ran an action on a wall piece.
- **Fix:** a wall piece is faced at its wall spot without asking for floor tiles (`agents.js`). Now the lights come on, with no error.
- **Check:** new check `6zz` runs every action on every kind of piece in the starting home (26 actions) at 430 x 932 and fails on anything thrown. On the old code it finds the string lights.
- **Lose nothing:** no save key changed.

## Dec 22, 2026: Sharp sitting at 3x (Designer mailbox, 2026-12-19-sarahs-sim-sit-zoom3.md)

- **Built:** at 3x zoom a front sit now draws the new zoom3 picture (3x the map picture, 60 x 117) 1:1 for Sarah, Sarah in a skirt or dress and Keegan, in place of the zoom picture shown 1.5x. At 2x it's the zoom picture as before, at 1x the map picture. Recolor from its own part map, hats on top, the seat point and anchor all the same as the other sizes (the zoom3 anchor is exactly 3x the map's, so nothing moves).
- **Wiring:** `zoom3` added to `pose-sit`'s `sizes` in `art.json` (the art list already had the zoom3 block), so the build packs the six files (+9 KB). `pixart.js` picks zoom3 at 3x when the pose has it for that body and view. More poses (phone, snack, bed) will work the same way once they're added to their `sizes`.
- **Moves on zoom3:** none apply. The front sit has no hand boxes and no eating dip, so no touches are skipped; the typing tap is on the back sit, which has no zoom3 picture yet.
- **Deviation, Keegan's beard:** the job said the grey-to-beard step isn't needed on zoom3. It is still needed: the picture marks most of his beard as hair, but its grey highlights, the grey band at his hairline and bits of his brows are marked fixed, so they stayed grey. With the step on (as at 2x), his face reads clean and brown. Picture: `handoffs/mailbox/to-designer/2026-12-22-sarahs-sim-zoom3-beard.png`.
- **Fixed, Keegan's shoes at 3x:** his zoom3 part map marked only the toes and soles as shoes; the rest of each shoe was drawn dark brown and marked fixed, so his white high-tops sat in brown boots at 3x (white at 2x). 143 pixels in `pose-sit.keegan.zoom3.front.parts.png` (the shoe body's two dark browns inside the shoes, not the outline) are now marked shoes. Tried in white, charcoal and brown shoes: each reads as that shoe, shaded. The picture itself is untouched, 0 PixelLab gens.
- **Seen, left (art, not code):** Sarah's skirt zoom3 picture has a few blue pixels drawn on her sleeve edges, marked fixed, so they stay blue on any top. A part map or art touch-up if wanted; not changed the day before the install.
- **Tools:** `tools/pose-parts.js` and `tools/fix-pose-parts.py` now know zoom3 is 3x the map (they treated it as map size). All 128 pose part maps pass the clothes-marks rules, the three new ones included.
- **Check:** new art check `4h2`: sitting at 3x draws `pose-sit.<body>.zoom3.front` for all three bodies, 2x draws the zoom picture, 1x none, the zoom3 pictures are 3x their map pictures, each outfit part (top, bottoms, shoes, skin, hair) recolors at least half as much of the zoom3 picture as of the zoom one (2.25 times the pixels; they come out 0.6 to 1.1), and no grey is left on Keegan's 3x face. On the old code it fails; on the old shoe marks it finds his shoes at 0.44.
- **What I saw at 3x:** sharp, the same size and place as before, feet on the seat point; the pose's own face is clearer than the 1.5x zoom one.

## Dec 22, 2026: Keegan's beard is brown, not green, up close (Designer mailbox, 2026-12-19-sarahs-sim-keegan-green-beard-zoom.md)

- **Reproduced:** in his default green flannel, standing at 1x, 2x and 3x zoom, his beard came out green-grey (`#698c7c`, `#7e9c8e` and others), with green specks round his eyes and on his tattooed arms too.
- **Why:** the big figure is the Style stack shrunk to size, and each shrunk pixel was snapped to the stack's 32 most used colors. The flannel and tee use many greens, which filled that list, so the beard's browns (ranked 33rd to 155th) were left out. A blend of beard and skin then landed nearest a shirt green. The beard layer's own colors were right all along.
- **Fix (`pixart.js`, the shrink):** each shrunk pixel snaps to the nearest of the pixels it was made from, or to one of the 32 that is a mix of two of them. A beard-and-skin blend can't turn green, and a white letter on an orange tee still gets its pale orange (tried first with the pixels it was made from alone: Sarah's ORANGE ROCKS letters broke up at 2x, so that was not kept).
- **Before and after, judged by eye** at 2x and 3x for both of them: his beard and face are brown and clean, tattoos clearer; Sarah is the same, shirt letters included. About a fifth of the figure's pixels change shade slightly, all toward the Style picture's own colors.
- **Check:** in new art check `4h2`, Keegan standing in his flannel at 1x, 2x and 3x has no shirt-green pixel above his collar. On the old code it finds 21, 46 and 99.
- **Lose nothing:** no picture or save changed.

## Dec 15, 2026: No skin or hair specks on a shirt in pose pictures (Keegan's answer A to the pose-specks report, 2026-12-15-sarahs-sim-pose-specks-done.md)

- **Reproduced first,** in a charcoal plain tee with lavender joggers: light specks on the shirt in Keegan's paint, kneel, game and typing pictures and Sarah's sit, sit-low, gift and game pictures. Some shirt pixels were marked skin (and one hair), so they kept a skin color on any tee.
- **Fix, in the part maps only** (pictures untouched, 0 PixelLab gens): 90 pixels in 26 maps, 89 skin and 1 hair, now marked top. A new rule 6 in `tools/fix-pose-parts.py` (and the same in `tools/pose-parts.js` for the check): a small skin or hair patch outside the heads, with 60% of its border that top and drawn nearer the top's colors than the real skin's or hair's, is that top. 30 of the 90 only count as in the shirt when the outline is left out of their border, so those must also be drawn close to the shirt's colors and not skin-warm. That keeps a lit arm, a phone screen and the warm pixels at the edge of an arm as they are.
- **Left, and why (not a marks problem):** a few light patches stay on a dark tee, mostly on Keegan's back and shoulder when he kneels or paints. Those pixels are already marked top. The tees are drawn white with grey shading, and the recolor rule (spec 012, part C) blends pixels lighter than the shirt's average toward white, so the brightest white bits come out light grey on charcoal. Changing that is a rule question, asked in the report. (The white in Sarah's stir picture is the mixing bowl, kept as drawn.)
- **Not changed (Keegan's answer A):** eating at a table seen from behind keeps the side snack picture.
- **Lose nothing:** no new pictures, no save key changed, `?art=code` as before.
- **Files:** 26 `assets/pixellab/people/pose-*.parts.png`, `tools/fix-pose-parts.py`, `tools/pose-parts.js`, `tools/art-check.js` (check `1c`'s label).
- **What I saw** (`handoffs/mailbox/to-designer/2026-12-15-sarahs-sim-shirt-specks.png`, drawn by the game at 1x and 2x, before and after): Keegan painting, kneeling, at the bowl, gaming and typing; Sarah sitting, sitting low, with the gift, gaming and stirring. 14 of the 20 changed, all cleaner.
- **Checks.** Art check `1c` now also fails on any skin or hair speck in a shirt. The Python tool and the check find the same 90 pixels on the old maps, picture by picture, and 0 now.
- **A check that failed late at night, fixed (not a game bug):** "poses that move a little, the rest" (check `6ci`) failed for Sarah in a dress after 10 pm, on the old maps too. At bedtime her map look is her pajamas, so it drew her in a tee and joggers and measured against the dress picture's hand box. The check now sets aside the late-night look while it draws. It passes at night and at 2 pm.

## Dec 15, 2026: Sitting faces the right way, and nobody turns round just to show a face (Designer mailbox, 2026-12-15-sarahs-sim-sit-facing.md)

- **Reproduced first, in all 4 view turns.** Sarah on an armchair turned away (turns 1 and 2) faced you, perched on its back. Keegan typing at the desk, seen from behind (view turns 0 and 3), was in his side typing picture with the desk chair's back laid over his lap. Standing still with her back to you, Sarah turned round to face you.
- **Why (the Designer's read, confirmed, plus one more):** (1) the person draw turned anyone standing or sitting still to face you, the nearer way. (2) Sitting from behind only happened when the chair was at a desk or table, so a sofa or armchair turned away drew the front sit. (3) The typing picture choice (`poseOf`) always gave the side picture, while the desk sit still laid the chair's back over him. (4) Also found: standing still used only the left-right half of the facing and dropped "away from you", so even without (1) they could never show their backs standing still.
- **Fix, turned-away seats:** a sofa, armchair, window seat or chair (not a bed, a rug or a floor cushion) turned away from the camera is now sat on from behind in the back-sit picture (or the code back sit with the art off), and the seat's back is laid over the lower back, as with the desk chair. The cover is drawn only across the one sitting, and without the seat's props, so a throw pillow never lands on her back. Turned toward you, it's the front sit as before.
- **Fix, Keegan typing:** from behind he types in the back-sit picture, his forearms tapping 1 px down on every other beat (new `hands` boxes on `pose-sit`'s back views in `art.json`, measured from the part maps: the lower rows of each forearm). Where the desk is nearer the camera (view turns 1 and 2) he keeps the side typing picture with the desk in front and no chair back over it, as before.
- **Other sitting things on a turned-away seat:** reading, a snack, the phone and gaming all draw the plain back sit (gaming and typing keep their motion), with no side picture, no lap phone, no mug, no lap throw and no wind-down item in the hand. A glance never turns someone sitting from behind. Cuddling up on a turned-away sofa: the cuddle picture faces you, so they sit close from behind, each in the back sit; the feet-in-lap and head-in-lap pictures aren't chosen there (sitting close instead). Visitors and party guests use the same person draw, so they follow the same rules.
- **Every place that turned a person round just to show a face, all removed:** the person draw (`agents.js`: Sarah, Keegan, visitors and party guests), the facing used when standing still (`agents.js`), and the memory book's snapshot, which stored everyone facing you (`book.js`: a new moment now keeps the facing as drawn, from behind included; moments already in the book stay as they were). The street figures only walk left and right, so there was nothing to remove there. Kept, as they're about looking at something: the glance, the chat and the hug turning toward the other, the kneel by a cat, and each action pose's own view (stir, paint and so on).
- **Standing at the stove, sink, bookshelf, mirror and window seat,** all 4 view turns: she faces the thing she's using, so her back shows when it's on the far side and her face when it's nearer. All read right (picture below).
- **Deviation, a small one:** eating at a table seen from behind keeps the side snack picture as before. A dining chair has no back laid over it, so it isn't the bug; tell me if it should be the back sit too.
- **Lose nothing:** no new pictures, no save key changed (the memory book's moments already had a `back` value, always false until now). `?art=code` follows the same rules.
- **Files:** `agents.js` (the facing, `seatAway`, the seat's back over someone sitting from behind), `pixart.js` (`poseOf`, the `pose-sit` typing motion), `together.js`, `cuddles.js`, `winddown.js` (no props on a back view, no front sofa pictures on a turned-away sofa), `book.js` (the snapshot's facing), `assets/pixellab/art.json` (`hands` on `pose-sit`), `tools/check.js`.
- **What I saw** (drawn by the game at 1x and 2x, before and after): Sarah on the armchair turned all 4 ways, Keegan typing at the desk in all 4 view turns, and Sarah standing still with her back to you in all 4 view turns (`handoffs/mailbox/to-designer/2026-12-15-sarahs-sim-sit-facing.png`), and Sarah standing at the stove, sink, bookshelf, mirror and window seat (`...-sit-facing-standing.png`).
- **Checks.** Added to check `6c` (turning the home), both art modes: in every view turn, a sofa in each of its 4 turns sits from behind exactly when it's turned away (with its back over her and no side picture, a snack included) and from the front otherwise; Keegan typing at the desk never has the chair's back laid over anything but the back-sit picture; standing still with her back to you, she shows her back. On the old code it finds the turned-away sofa (8 cases), the face turn standing still (4) and the missing chair back.
- **The bible's Bugs line "Sitting faces the wrong way" is ticked.**

## Dec 15, 2026: Clothes colors only on the clothes in pose pictures (Designer mailbox, 2026-12-14-sarahs-sim-keegan-pose-specks.md)

- **Reproduced first.** 107 of the 125 pose part maps had clothes marks in the wrong place, at every size (map, zoom and memory-book photo) and in every view. Keegan in lavender joggers showed lavender specks on his beard, cheeks, arms and the back edge of his tee (paint, kneel, bowl, litter, stir, gaming). In his default outfit, dark green specks on his beard (paint, kneel, gaming) and green blobs in his jeans (the phone pose, worst at 2x). Sarah had it worse than Keegan: jeans color in stripes down the sides of her tee and on her shoulders (phone, sitting cross-legged, typing, gaming, snack), and the zoom phone pose turned the phone itself the pants color.
- **Why:** the jeans in these pictures are drawn blue-grey, and so are Keegan's beard, the shadows on the white tees and some arm and shirt edges. The part maps were made by matching colors, so those pixels came out marked as bottoms, and some jeans pixels as top. The recolor then put the bottoms color on them.
- **Fix, in the part maps only** (the pictures aren't touched, and nothing else changes): 1,816 pixels in 107 maps now carry the right part. 893 were shirt shadows marked as bottoms, now top. 460 were bottoms marks on a face, beard, arm or outline, now skin, hair or outline. 234 were shirt marks on a face or beard, now skin, hair or outline. 150 were shirt specks in the jeans, now bottoms. 79 were jeans pixels marked as outline or skin, so they kept the drawn jeans blue in every outfit (most in the memory-book photo of the phone pose), now bottoms. The pair pictures (hug, kiss, cuddle, bed) were done the same way, each person on their own. Collars under the chin and a tee hem over the lap stay with the top. Keegan's far knee when he crouches (scooping, and filling the bowl at 1x) is cut off from his jeans by his forearm, so the tool first took it for a speck; it is put back as jeans and kept on a short list in the tool and the check (found by the beard check: his zoom beard went missing in the scooping pose).
- **How:** a new tool, `tools/fix-pose-parts.py`, finds the waist in each column (shirt above, pants below, following a sloping hem), the head boxes from `art.json`, stray patches, and holes in the legs. It moves each wrong mark to the part of its nearest-colored neighbor on the right side. Judged by eye on before and after sheets of every pose at every size, in a white tee with lavender joggers and in the default outfits. It is rerun with `python3 tools/fix-pose-parts.py --fix`.
- **Visitors:** they have no pose pictures (they're drawn from layers or in code), so there was nothing to fix there.
- **Seen, not mine:** some shirt pixels were always marked skin or hair (a few light specks on Keegan's dark tee in the paint and kneel pictures, a little on Sarah's tees). The job was about the clothes colors, so they're left as drawn. The tool could move them the same way if wanted.
- **Lose nothing:** no new pictures, no save key changed, `?art=code` as before.
- **Files:** 107 `assets/pixellab/people/pose-*.parts.png`, `tools/fix-pose-parts.py` (new), `tools/pose-parts.js` (new, the same rules for the check), `tools/art-check.js`.
- **What I saw** (`handoffs/mailbox/to-designer/2026-12-15-sarahs-sim-pose-specks.png`, drawn by the game at 1x and 2x): Keegan in his default outfit and in a tee and lavender joggers (paint, kneel, phone, litter, stir), and Sarah in her tee and jeans and in joggers (phone, sitting cross-legged, typing, snack). After: the clothes colors stay on the clothes.
- **Checks.** New art check `1c`: `ok   pose part maps: 125 maps, each outfit color only on its own clothes, no bottoms on a face, beard, arm or shirt, no top in the jeans (Keegan, Dec 14)`. On the old maps it finds the same 1,798 pixels the Python tool does, picture by picture. The rest were holes and shirt shadows that only showed up once the first fixes were in.

## Dec 14, 2026: Free animation fixes, 4 of 8, finished: the rest of the poses move a little (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **How:** as for the stir (Dec 13): on the game's beat, a box of the finished pose picture is cut out and laid back 1 px over, never redrawn, at 1x on the map picture and at 2x and 3x on the zoom picture. The boxes were measured from the pictures by eye (the part maps mark the forearms and the hands as one skin part) and are kept per pose, body and size in `art.json` (`hands`, and `page` for reading).
- **New, a clean move:** these moves clear the old place before laying the part back down, so a brush in the air moves instead of getting 1 px thicker. The edge where the part joins the arm stays put, so nothing tears: a check counts no holes in any of them. Sarah's stir is as before.
- **Typing** (at the desk): both hands, at the keyboard edge of the laptop, drop 1 px on every other beat. Sarah, Sarah in a dress, Keegan. **Kept.**
- **Painting and craft:** the brush hand and the brush dab 1 px toward the easel on every other beat. Keegan's box is his hand and brush only (his whole forearm moving looked like too much). **Kept.**
- **On the phone, standing** (Video-call Mom): her thumb hand flicks up 1 px about once a second for a moment, at the code's own rhythm (1.1 s). The hand under the phone for Sarah, his right hand for Keegan. **Kept.**
- **Reading:** a page turns over at the book's top edge every 8 seconds, over two beats (lifted, then over), drawn in code with the book's dark edge and a cream page, as the code read pose flicked it. **Kept.**
- **Gaming:** standing, the hands and controller dip 1 px twice in six beats. He only ever games on a sofa, where he sits in the sit picture with the controller drawn in his lap, and those buttons already blink with his thumbs, so this one is for the standing picture only. **Kept.**
- **Deviation, a small one:** sitting with the phone (doomscrolling on a sofa) draws the phone in code in her lap with no thumb; it is left as it was.
- **Still left still:** Keegan's stir (Dec 13, it smeared).
- **Lose nothing:** a pose with no box stays still. `?art=code` is as before. No save key changed.
- **Files:** `pixart.js` (`POSE_MOVES` for type, game, paint and phone, the clean move in `poseMove`, `posePage`), `assets/pixellab/art.json` (`hands` on `pose-type`, `pose-game`, `pose-paint`, `pose-phone`; `page` on `pose-read`).
- **What I saw** (Sarah in an orange tee and jeans, Sarah in the pink slip dress, Keegan in his green tee and jeans; at 1x and 2x, each pose's two frames and the pixels that changed): only the hands, the brush or the page move, and nothing tears. Seen, not mine: Keegan's default jeans and beard show dark green specks in several pose pictures, the same recolor issue as the lavender specks noted Dec 13.
- **Checks.** New check `6ci`, both art modes: `ok   poses that move a little, the rest: typing, gaming, painting and the phone in their hands, the read page turn, Sarah, Sarah in a dress and Keegan at 1x, 2x and 3x (Keegan, Dec 13, fix 4)`.
- **What's left of the free animation fixes:** nothing. The bible's To do line is ticked.

## Dec 14, 2026: The redrawn bookshelf's book gap, books beside the shelf at turn 3, a flaky check (Designer mailbox, 2026-12-13-sarahs-sim-bookshelf-front-redrawn.md)

- **The book gap moved:** with a book out, the gap now takes out the two-pixel book on the redrawn books picture (8 and 9 across, rows 27 and 28 from anchor [5, 29]), instead of landing on a shelf board.
- **Books floating beside the shelf at turn 3. Why:** a prop with its own front and back pictures was drawn mirrored only when its own turn and the piece's turn disagreed (`v.flip !== pv.flip`). They always agree, so at turns 1 and 3, where the piece is mirrored, the prop was drawn unmirrored at the mirrored point, off to the side. Seen at turn 3 on the shelf before the change (the books hung off its right side). **Fix:** a prop with its own turning pictures takes its own turn's mirror, which is the piece's; a prop drawn once still mirrors with the piece, as before.
- **Also affected, now right:** the three other turning props: the fridge's notes, the star reading table's things (at turn 1) and the baby swing's stars. All looked right after, at all four turns.
- **The flaky outfits check** (block 6i, about 1 run in 3 since #589): confirmed as the Designer guessed. The check draws Sarah at a frozen clock of 1000, and a glance or wink from free animation fix 7 ends at a real-time clock, so it never ended there; a glance that landed between the two draws turned her. The check now clears `a.glance` and `a.wink` before it draws.
- **Files:** `pixart.js` (`SS.artPiece`'s props, `ART_OVER.bookshelf`), `tools/check.js` (`mapSarah`).
- **What I saw:** the shelf at all four turns, with the books and with a book out, before and after (`handoffs/mailbox/to-designer/2026-12-14-sarahs-sim-bookshelf-turns.png`): the books inside the shelf at turns 0 and 3, the gap on a book at both.

## Dec 13, 2026: Free animation fixes, 4 of 8, in part: poses that move a little (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **How:** on the game's beat (4 a second), a part of the finished pose picture is cut out and laid back 1 px over, never redrawn. That is 1 px of whichever picture is drawn: the map picture, or the zoom picture at 2x and 3x. The hand areas are measured from the pictures and kept per pose and view in `art.json` (`hands`), as the mailbox asks. The part maps can't find hands on their own (the arms, the bowl and the body are all one part there), so each box was measured by eye.
- **Stir, Sarah (in jeans or a skirt):** her spoon hand goes round a 1 px circle, one step a beat. Judged from 1x and 2x: it reads as stirring, her spoon tip moving over the bowl. **Kept.**
- **Stir, Keegan: left still.** His stirring hand isn't drawn apart from the bowl's rim and his shirt. Cut out and moved, it smeared the shirt edge over the bowl and looked jittery, not alive.
- **Eat** (sitting at the table, or a snack sitting): the head, with its hat and beard, dips 1 px on each bite, as the code's back view did. The chew is as before. Sarah and Keegan, judged at 1x and 2x: **kept.**
- **Not done yet, still as before:** type, game, paint and craft, the read page flick, and the phone thumb flick. Each needs its hand boxes measured (map and zoom, Sarah, Sarah in a skirt, Keegan) and then judging. This is why the bible's To do line "Free animation fixes" stays unticked.
- **Lose nothing:** a pose with no motion or no box stays still. `?art=code` is as before. No save key changed.
- **Files:** `pixart.js` (`poseMove`, `POSE_MOVES`, one line in `SS.artMapPose`), `assets/pixellab/art.json` (`hands` on `pose-stir`).
- **What I saw:** Sarah and Keegan stirring at 1x and 2x, the four beats and the still, the boxes drawn on the six stir pictures. Both eating, bite and no bite, at 1x and 2x.
- **Checks.** New check `6ch`, both art modes: `ok   poses that move a little: Sarah's stir round a 1 px circle in her hand, the head dipping on a bite, at 1x, 2x and 3x (Keegan, Dec 13, fix 4)`.

## Dec 13, 2026: Free animation fixes, 8 of 8 built: Keegan's beard in poses (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **Cause:** the pose pictures do draw his beard, but in a flat grey: their part maps have no beard part, so the outfit recolor never gave it a color. On the map it read as a bare chin, and at 2x and 3x as a pale grey beard.
- **Now:** on every pose seen from the front or the side, the grey pixels in his head box (from the face's top down, using the `heads` boxes in `art.json`) take his beard color, his hair's, as his map beard does. So it is the drawn beard's own shape, sideburns to chin. His clothes are kept out by the part map, so a grey or white tee at the neck stays. At 2x and 3x the zoom picture is done the same way at its own size. Found once a picture, so it costs nothing per frame.
- **Not:** from behind, in the hug and the kiss (no face), asleep, or when Style has him without a beard.
- **Deviation:** the mailbox said to draw it in code at the face points. Recoloring the grey the pictures already drew follows his real jaw in each pose (the face boxes were measured to different chins), so it never sits off his face. A few map pictures (sitting low, kneeling, painting, the gift, the bowl, the litter, the phone) drew the beard dark already, and so did the bowl's zoom picture. Those stay as drawn.
- **Lose nothing:** with `?art=code` the code figure, as before. Sarah is unchanged. No save key changed.
- **File:** `pixart.js` (`poseBeard`, two lines in `SS.artMapPose`).
- **What I saw** (Keegan in his tee and lavender joggers, all 13 front and side poses, at 1x, 2x and 3x): a brown beard on each, with sideburns. The stirring, gift and sitting faces changed most. The bowl and litter beards stay a little lighter (drawn brown-grey).
- **Seen, not mine:** at 2x and 3x a few pose pictures show lavender specks on his arms and face, where the joggers' color lands on pixels the part maps mark as bottoms. It was there before this fix.
- **Checks.** New check `6cg`, both art modes: `ok   Keegan's beard in poses: his hair color on the drawn beard in every front and side pose, in his head, at 1x, 2x and 3x; not from behind (Keegan, Dec 13, fix 8)`.

## Dec 13, 2026: Free animation fixes, 7 of 8: small cute touches (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **A glance:** when Sarah and Keegan are both idle (standing, or sitting not at a desk or table) within 4 tiles, now and then (about once in 12 seconds) one turns to face the other for 2 to 4 seconds, then goes back. A cat walking past within 2 tiles gets the same glance half the time, once a walk. Only the way they face changes, so nothing waits on it, and nothing is saved. While Sarah is doing an action, or Keegan is stirring, typing, gaming or reading, no glance.
- **Deviation, a small one:** standing, the figures are front-on, so turning to face the other is the picture mirrored. It shows on Keegan's tattoos and Sarah's hair, but it is quiet, more a lean of attention than a turn of the head.
- **A real wink:** the wink touch already set a wink time that nothing read. Now one eye shuts for the first 300 ms, with the bubble as before. On the standing map picture and the zoom picture. The pose pictures have their own drawn faces (no code face on them since studio PR #473), so sitting or in a pose the wink is the bubble alone, as before.
- **The cats' slow blink:** while the slow-blink bubble shows (the cats at the shut door), the cat's eyes shut for 600 ms in the middle, using its sit picture with the shut eyes and the eye points from fix 2. Hats and Ralph's bowtie stay.
- **Lose nothing:** with `?art=code` the code figure and the code cat draw exactly as before (no wink or blink added there). No save key changed.
- **Files:** `agents.js` (the glance, the wink and blink handed to the drawing), `pixart.js` (the one-eye wink in `SS.artMapPerson`, its zoom blink, and the pose face).
- **What I saw** (Sarah and Keegan in tees and joggers, Louie and Ralph sitting; plain, glancing, winking, blinking; 1x and 3x): at 1x the wink is one eye pixel gone to skin; at 3x one eye shut. The cats' eyes closed to lines under the bubble.
- **Checks.** New check `6cf`, both art modes: `ok   small cute touches: a glance at the other or a passing cat, a one-eye wink for 300 ms, the cats' slow blink at 1x and 3x (Keegan, Dec 13, fix 7)`.

## Dec 13, 2026: Free animation fixes, 6 of 8: a soft sit, stand and lie down (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **Before:** sitting down, standing up or lying down snapped from one picture to the next.
- **Now:** for one beat (a quarter second) after Sarah or Keegan sits, lies down or gets up, the figure is drawn 1 px lower, then settles. The new pose shows at once, so no action waits. Thought bubbles and the action bar don't move. Picture and code figures alike. The cats are left as they are.
- **No reduced motion:** the game has no reduced-motion setting yet, so there is nothing to switch it off with. It is one pixel for a quarter second.
- **File:** `agents.js` (the draw, a few lines).
- **What I saw** (Sarah and Keegan standing, the beat after sitting on the sofa, settled, the beat after standing up, settled; 1× and 3×): one pixel lower on the beat, then back.
- **Checks.** New check `6ce`, both art modes: `ok   a soft sit, stand and lie down: one beat 1 px lower, the pose at once (Keegan, Dec 13, fix 6)`.

## Dec 13, 2026: Free animation fixes, 5 of 8: asleep alone in pictures, with a slow breath (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **Before:** `pose-bed-solo` (studio PR #539) was in the art list but nothing drew it, so Sarah or Keegan asleep alone was the old code head and a code bump of covers.
- **Now,** as the art request's For the Developer says: sleeping alone (Sleep, Nap, Lie in without the other), they are the solo picture, recolored from what they sleep in, with the pillow at the bed's head end in their lane and the anchor at the foot of the covers. Single and double beds, either lane. It has no zoom drawing, so at 2× and 3× the map picture is scaled up.
- **A slow breath:** about every 4 seconds the blanket's top rows rise 1 px for a second and a half. The same on `pose-bed-pair` when they sleep together.
- **Deviation:** the picture is seen from above with the pillow at its top. In the two bed turns where the head end points toward you (down the screen), it would float above the bed with the pillow at the foot, so those keep the code head and covers, as before. Scrolling in bed (the phone over her face) stays code, as the request says.
- **Lose nothing:** with `?art=code` the code head and covers, as before. No save key changed.
- **Files:** `agents.js` (`drawLie`), `pixart.js` (`SS.artBedSolo`, the breath), `together.js` (one line: the pair's breath).
- **What I saw** (Sarah and Keegan on the double bed and a single bed, all four bed turns, home turned 0 and 2, at 1× and 3×): the picture on the pillow in turns 0 and 3, the code figure in turns 1 and 2, the blanket edge lifting a pixel.
- **Checks.** New check `6cd`, both art modes: `ok   asleep alone in pictures, single and double beds, every turn (head toward you stays code), with the slow breath alone and together (Keegan, Dec 13, fix 5)`. Also passed again in both modes: turning the home (6c), together moments (6ah, 6aj).

## Dec 13, 2026: Free animation fixes, 3 of 8: Sarah and Keegan breathe while standing (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **Before:** their standing picture stood dead still, while the code figure and the neighbors took a small breath.
- **Now:** standing, the whole picture (every layer at once, so nothing slips) dips 1 px for about a third of a second every 2 to 3 seconds, the same timing as the code figure (`art-style.md`, Animation). At 2× and 3× it is the same 1 px of the map, so 2 or 3 screen pixels. The shadow stays put. Walking, no breath.
- **File:** `pixart.js` (`SS.artMapPerson`, 3 lines).
- **What I saw** (Sarah and Keegan, plain outfit, the pink slip dress, the long coat with a beanie, the Christmas pajamas; still and mid-breath at 1× and 3×): the whole figure one pixel lower on the breath, hat and coat moving with it.
- **Checks.** New check `6cc`, both art modes: `ok   Sarah and Keegan breathe while standing: the whole picture dips 1 px every 2 to 3 seconds at 1x, 2x and 3x, not while walking, in four outfits (Keegan, Dec 13, fix 3)`.

## Dec 13, 2026: Free animation fixes, 2 of 8: a petted cat stays its picture (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

- **Before:** during Pet and Treat the cat turned into the old code cat for a few seconds, without its hat or bowtie.
- **Now:** the cat stays its sit picture, with its Santa hat, party hat or bowtie. The happy shut eyes and the lick are drawn in code at the picture's eye and mouth points, and the lean moves the head rows (down to two rows under the mouth) one pixel toward her hand. At 2× and 3× it is the zoom picture, with the same touches.
- **The points** were measured once from each of the 9 sit pictures (Louie bare, Santa, both party hats; Ralph bare, Santa, both party hats, bowtie) and kept in `art.json` as `face` (two eye boxes and the mouth), like the people poses keep `heads`. A sit picture with no points would be drawn with no eye change, never the code cat. Some sit pictures already have their eyes drawn shut (Louie's party sits, Ralph's Santa sit); the shut line just lands on them.
- **Lose nothing:** with `?art=code` the petted cat is the code cat as before. No save key changed.
- **Files:** `pixart.js` (`SS.artCatPet`), `agents.js` (one line), `assets/pixellab/art.json` (9 `face` lines).
- **What I saw** (both cats, bare, every hat and the bowtie, at 1× and 3×; still, happy, leaning, happy with the lick, and turned the other way): eyes shut where the eyes are, the head leaning a pixel, the hat riding with the head. At 3× Ralph's zoom picture has its eyes about where his map eyes are, so the shut line lands on them.
- **Checks.** New check `6cb`, both art modes: `ok   a petted cat stays its picture: its sit with the hat or bowtie, shut eyes and the lick at its face points, the head leaning, at 1x, 2x and 3x (Keegan, Dec 13, fix 2)`. Also passed again in both modes: action poses, the four finishing touches (6af), the cat moves (6ca).

## Dec 13, 2026: Free animation fixes, 1 of 8: the cat moves already drawn (Designer mailbox, 2026-12-13-sarahs-sim-free-animation-fixes.md)

0 PixelLab gens: every picture was already in `art.json`.
- **Eat.** No cat ever ate at the bowl before. Now, after FILL, each cat whose hunger was under 60% walks to the bowl and eats for 6 seconds, facing it, then goes back to its day. Two cats take two sides of the bowl. A full cat stays put.
- **Groom.** A sitting cat that is about to pick something new grooms instead about one time in four, for 3 to 5 seconds.
- **Play.** With the feather wand the cat plays its play picture, facing Sarah and the wand. It sits again when the play ends. (Ralph's play is one drawn frame, so his stays still; Louie's has the 5-frame loop.)
- **Ralph's flop** plays its loop once when he flops, then holds the last frame. Without a start time (the contact sheet, the art check) it still wiggles as before.
- **Side sit.** After a wander, a cat sits side-on, the way it walked, half the time (its `sitside` picture), and faces you the other half. The bible doesn't say when a cat is "seen side-on", so this is my reading; easy to change.
- **Hats.** The eat, groom and play pictures were drawn bare only. In a hat or Ralph's bowtie, the game takes the hat alone from that cat's dressed sit picture (by its colors) and lays it on the head of the move's picture. The side sit has real hat pictures. No cat falls back to code for a hat. At 3× the laid-on hat sits a little roughly on Ralph's lowered head when he eats, and his bow hangs at his chin. It reads at 1× and 2×.
- **Loops** play one frame per beat (4 a second). Zoom pictures (2× and 3×) the same way.
- **Lose nothing.** With `?art=code`, eating, grooming and the side sit are the code sit, and play swaps the sit and the loaf as before. No save key changed.
- **Files:** `pixart.js` (the new moves, the laid-on hat, the flop), `sprites.js` (code fallbacks), `agents.js` (eating after FILL, grooming, the side sit, the wand).
- **What I saw** (every move, both cats, bare, Santa, both party hats and the bowtie, at 1× and 3×, four beats each): four different frames in each loop, the flop settling and holding, hats on heads. Louie's laid-on hats look drawn; Ralph's look right at 1×.
- **Checks.** New check `6ca`, in both art modes: `ok   the cat moves already drawn: eat, groom and play loops, the flop once, the side sit, in every hat at 1x, 2x and 3x; eating after FILL, the wand, grooming (Keegan, Dec 13, fix 1)`. Also passed again in both modes: spec 006 (6), action poses batch 3 (6ae), everyday moments (6al), sharp at zoom (6bf), cats walk (6bz).

## Dec 13, 2026: Cats walk with all five drawn frames (Designer mailbox, 2026-12-12-sarahs-sim-cat-walk-frames.md)

Keegan's call, Dec 12: the cats walk with every walk frame they already have. 0 PixelLab gens.
- **What changed.** A walking cat now plays its loop frames in order, f1, f2, f3, f4, then f1 again, one frame per walk beat. The beat is counted by distance, as the legs already were, so a cat never slides. Before, it showed only f1 and f3, which looked like hopping.
  - The same in the zoom pictures at 2× and 3× (the `.zoom.side.f1` to `f4` pictures), and in every hat: Santa, both party hats, and Ralph in his bowtie.
  - Ralph leaving the mowing and the vacuuming (`chores.js`) steps through all four frames too, one per quarter second.
  - A cat with no walk picture for what it wears still draws in code, so nothing is dropped. `?art=code` is unchanged.
  - Files: `pixart.js` (`SS.artCatKey` takes the walk beat), `agents.js` (passes the beat), `chores.js` (one line, its little `cat` helper).
- **f0, my call:** the cat does not stop on f0. When a cat stops, it goes straight to its sit or loaf as before. f0 would only show for one beat (about a tenth of a second) before the sit picture, so it would barely be seen. The walk is the loop alone. Easy to add if Keegan wants it.
- **What I saw** (Louie bare, in the Santa hat and the pink party hat; Ralph in the green party hat, in his bowtie and in the Santa hat; at 1×, 2× and 3×, four beats each, at 430 × 932): four different steps in each row, legs crossing and the tail swinging, with the hat riding on the head every frame. One thing to know: in Ralph's bowtie walk at 3×, frames f3 and f4 draw the bow a little lower and smaller than f1 and f2. That is how the pictures were drawn, not the code. It reads fine at 1× and 2×.
- **Checks.** New check `6bz`. Before the change: `FAIL cats walk with all five drawn frames ...` (57 problems, such as `louie bare at 1x: only 2 different walk frames over 4 beats`). After, in both art modes:
  - `ok   cats walk with all five drawn frames: f1 to f4 in order, at 1x, 2x and 3x, bare, in each hat and Ralph's bowtie, across the home and in the mowing (Keegan, Dec 13)`
  - Also passed again in both modes: `ok   chores (spec 005 D) ...` (6u) and `ok   sharp at zoom (spec 015 part F) ...` (6bf).
  - Frame time at 3× (6bf, Sarah walking across the home): 2.4 ms in the middle before, 2.4 to 3.5 ms after (the machine was shared with other work, so it moves about that much from run to run).
- **Left:** nothing. People walks are not part of this (the January pilot). There is no To do line of its own: the "Real walks" line stays open for the people.
## Dec 13, 2026: The couch pair, Sarah's Santa hat in her poses, the stairs and a cat, the bookshelf, a visitor's glasses (Designer mailbox, 2026-12-13-sarahs-sim-couch-stairs-shelf.md)

Keegan's six phone bugs. Each one was reproduced in the built game before any code changed. No bible change, 0 PixelLab gens.
- **1. Keegan gamed side-on beside Sarah sitting front-on: fixed.**
  - Why: gaming always used the `pose-game` picture, which only has a side view. Sarah's sit used the front sit picture.
  - Now: gaming while seated uses the front sit picture with a small controller drawn in his lap in code, like the phone on the sofa (`pixart.js` `poseOf`, new `lapPad`). On a floor cushion it's the low sit picture with the controller. If the sofa faces away, it's the sit-from-behind picture. `pose-game` side only shows if he ever games standing (he doesn't today).
  - The other seated side pictures: `pose-snack` only shows on a chair pulled up to a table (the chair turns to face the table, so side-on is right there), and `pose-read` only shows seated if someone reads sitting down, which the game doesn't do today (reading is standing at the shelf). Neither can sit beside someone on a sofa now.
- **2. Sarah, nearer the camera, drew under Keegan on the sofa: fixed.**
  - Why: the Designer's guess was right. People had sort boxes 0.4 tiles wide, so two people one seat apart never overlapped by box, were never compared, and drew in list order (Keegan last).
  - Now: the engine sort (`engine/iso.js`) has a `figure` flag. For a person or a cat, what's drawn decides which other things it's compared with (as `drawn` already did for walls), and the boxes decide which is in front. Checked in all four turns.
  - Other games: no other game loads `engine/iso.js` (Rushlight, Black Lantern, Life After and the test cart don't), so there were no other checks to run.
- **3. Sarah's Santa hat sat over her eyes when she sat: fixed.**
  - Why: two causes. Her hat was placed by her chin. Most of her pose pictures' head points in `art.json` (`heads`) were also out of date: measured on older drawings, up to 7 rows too low (sit, game, kneel, read, snack, paint, gift, stir, litter, sit-low). So her chin "point" was on her collar, and the hat landed on her eyes.
  - Now: her hat goes by the top of her head. The hat's brim (its lowest row over the head's middle) sits on the face's top row, as it does standing, and the bun goes under it (`pixart.js` `poseHat`, new `hatBrim`). From behind it goes by the crown, like Keegan's. Keegan's placement is unchanged.
  - The head points were measured again from each picture's part map and fixed in `art.json` for 12 of Sarah's views and 6 of Keegan's (his kneel, game, read, paint, bowl and sit-low were off sideways). Sarah's skirt pictures got their own head points where they differ from the trousers ones (13 new). Her lap phone hangs from the new chin, between her hands.
- **4. The stairs cut into someone walking past: fixed, but the cause was different.**
  - Why: there is no PixelLab stairs picture yet (no `stairs-straight` in the art list), so the flight is the code one, already one box per step. What cut in was a person's or cat's own box (0.2 tiles each side). A cat walking right along the flight's open side had its box reach into the steps. The step nearer the foot then counted as in front, and its stringer drew over the cat's back half. That's Keegan's picture 2: the cat's back end is cut off by the board.
  - Now: a person's or cat's sort box is nearly a point (0.04 each side). With the `figure` flag from bug 2, its drawing still decides what it's compared with. Taps keep the old, bigger box.
- **5. The bookshelf clipped by the wall: found, not fixed (a question for Keegan).**
  - It isn't the walls or the draw order. The bookshelf's front picture itself (`assets/pixellab/furniture/bookshelf.front.png`, 17 x 44) is cut off along its left edge: the top board and the left side panel run straight off the picture. The back picture (24 x 44) is whole. Both bookshelves stand in a front turn, so both show the cut. It shows in every place the bookshelf stands, against a wall or not.
  - Fixing it means new art (a PixelLab regen of the bookshelf front) or hand-mending the PNG. Both are art calls, so this waits for Keegan.
- **6. A visitor's glasses sat crooked across her eyes and hair: fixed.**
  - Why: the code glasses on a visitor's picture head were placed by Sarah's measured glasses point, moved by the head box. On `head-round-w` with `face-bright-smile` that put them 3 px right of the drawn eyes. On the other faces they were 1 to 3 px off.
  - Now: from the front, on a drawn face, the middle of the two lenses goes on the middle of that face picture's own eyes, found from its dark pixels (`pixart.js` `artRowFigure`, new `faceEyes` and `lensMid`). The chat, the street, the party and the memory book all draw visitors from this figure. Side views keep the old point.
  - **Hair: not changed (a question for Keegan).** The placeholder friend's hair is tinted dark brown with a grey highlight, as asked. The pixie picture's highlight part covers 40% of the hair (298 of 765 pixels), so a light grey highlight there reads as mostly grey. The paint does what the art block asks: the highlight isn't overriding the tint. Making it read browner would change how the highlight field works for the real visitors too.
- **Checks:** three new blocks, each failing on the old build first.
  - `6bw`: Keegan gaming on the sofa is the front sit picture, the nearer of the two draws last in all four turns, and a cat 0.06 to 0.2 tiles beside the stairs' open side draws over every step beside it. Before: `FAIL` (`pose-game keegan.map.side`, `view 0: Sarah, nearer the camera, draws under the other one on the sofa`, `a step draws over the cat beside the flight`).
  - `6bx`: every pose picture's head points match the picture (the face's and head's top rows, from the part map), and in every pose with a face, in jeans and in a skirt, Sarah's Santa hat's brim is never below her face's top row. Before: `FAIL`, 30 head points off (for example `pose-sit front sarah: the face's top row is 13 in the head points, 6 in the picture`).
  - `6by`: on all 21 face pictures a visitor can wear, the lenses' middle is within 1.5 px of the eyes. Before: `FAIL`, 12 faces off (for example `face-bright-smile on head-round-w: the lenses' middle is 2 px across`).
  - After, in both art modes:
    - `ok   on the sofa together: he games facing front, the nearer one draws last in every turn; a cat beside the stairs is never cut by the steps (Keegan, Dec 13)`
    - `ok   Sarah's hat sits on top of her head in every pose, in jeans and in a skirt; the pose pictures' head points match them (Keegan, Dec 13)`
    - `ok   a visitor's glasses sit on the eyes of every face picture (Keegan, Dec 13)`
  - These blocks also passed again in both modes: Sarah's playtest walls and sorting (6b), turning the home in all 4 views (6c), tap areas (6c2) and visitors (6l). `art-check.js`: 32 `ok` lines, `all art checks passed`.
- **Seen but not mine to fix here:** at 2x and 3x zoom, Keegan's sit picture shows his beard light grey. The zoom picture's part map marks the beard as hair, and its lighter shading comes out grey. This is older than this change.
- **Left:** the bookshelf picture (5) and the friend's hair (6) wait for Keegan's answers. No To do or Bugs line covers these bugs, so nothing is ticked.
## Dec 13, 2026: A mood with a reason (Designer mailbox, 2026-12-13-sarahs-sim-mood-with-a-reason.md)

- **Built:** tapping Sarah (or Keegan) in Life now shows one gentle mood line on the meters card, under the name: the mood word in caps, a dot, and why. For example `COZY · fresh out of a bath`.
  - It picks the first that fits: what they finished in the last 10 minutes of play (the spec's table), else the lowest need under a quarter (`SLEEPY · could use a nap`, `PECKISH · something to eat?`, `RESTLESS · wants something fun`), else `CONTENT · all's well`.
  - The moods come from the actions where their needs fill (bath, sleep and nap, cuddle and lie in, chat, hug and kiss, paint and craft, read, a show, game night, petting, treats or play with each cat by name, a meal or snack, the call with Mom, a gift, winding down), plus a finished gig, a finished chore, planting, watering and picking, a found note, and the night in.
  - Keegan's card uses the same rules: what he finished in his day (cooking dinner `PROUD · made dinner`, school work, reading, gaming, crochet, sleeping) and what he did with her.
  - A mood changes nothing else. It isn't saved (no new save key), so after a reload it starts from the needs. Sandbox has no meters, so no mood.
  - The line wraps to the card's width and is never cut: 2 lines usually, up to 4 with Bigger text. The card grows to fit and stays above the tray.
  - Code: the moods and the card are in `src/needs.js`. One-line hooks where things finish: `agents.js` (her actions, Keegan's day), `together.js` (the night in), `gig.js`, `chores.js`, `plants.js`, `notes.js`.
- **Checked:** new check `6bv` plays a bath (and 9 and 11 more minutes), petting Louie and Ralph, his meal and one cooked together, a chat, a gig, a chore, watering, his school work, and each need low. It checks the line each time, that it isn't saved, that Sandbox shows none, and that every mood fits the card for both of them at 320, 375 and 430 px with Bigger text off and on.
  - `ok   a mood with a reason (Keegan, Dec 13): from what they just did, a low need or CONTENT; Keegan's too; not saved, none in Sandbox; fits 320 to 430 with Bigger text`, in both art modes.
  - These also passed again in both art modes: Life actions and needs (6), cooking (6f), gigs (6g), plants (6t), chores (6u), notes (6v), Keegan's idle poses (6ae), the night in (6ah), kisses and cuddles (6aj), together moments (6ak), Wind down (6aw), and chore pay (6bh). Sync, sounds and build passed.
  - Screenshots of the card after a bath and with low hunger at 375 × 667 were looked at in the session scratchpad, not the repo.
- **Left:** nothing in the job. The words are the spec's Claude draft, open to Keegan.
- **Deviations (Claude defaults):**
  - On Keegan's own card, the two rows that name him say Sarah instead: `COZY · cuddled up with Sarah` and `LOVED · time with Sarah`.
  - A meal shows `FULL · cooked together` when it came from the Cooking screen (they cook together), and `FULL · Keegan's cooking` when Keegan made it in his day. Finishing the cooking itself doesn't set a mood; eating does.
  - The night in uses `LOVED · time with Keegan`, or its own line if the private file gives the night in a `mood` (a word and a reason). The placeholder has none.

## Dec 13, 2026: A street in front of the home (Designer mailbox, 2026-12-13-sarahs-sim-front-street.md)

- **Built:** a flat street along the home's front edge, as in the approved mockup `mockups/street-front-v1.png`.
  - From the lot out: a brick sidewalk (1.2 tiles) with faint lines every tile and one down its middle, a curb, the road (3.5 tiles) with a faint dashed middle line, the far curb, and a strip of far sidewalk. Then snow.
  - It runs the whole snowy ground, uses the back streets' road and curb colors, and adds the spec's sidewalk, sidewalk line and middle line colors for day, dusk and night. They blend with the clock like every other sky color.
  - Ground only: no cars, no houses across it, nothing to tap. It's part of the backdrop, drawn before the home, so it never covers the room or the yard.
  - Like the back streets, it's drawn in the view's directions, so it stays on the lower right when the home turns.
  - The code is the mockup's own lines, in `src/sky.js` (`paint()`, after the back streets, before the rowhouses). The backdrop's saved picture now also redraws if the street colors change.
- **Checked:** new check `6bu` looks at the home at day (11 AM), dusk (5:30 PM) and night (11 PM), at 1×, 2× and 3×, at all 4 turns and with the yard open (45 views). In each it finds the street's pixels by painting it over in snow, and checks that:
  - every street pixel sits on the lot's front edge (or the back streets), so it never jumps when zooming,
  - none of them lands where the home or the yard is drawn solid,
  - the road and both sidewalks are the right colors for the hour.
  - With the street moved 3 tiles onto the lot on purpose, it fails (`street pixels are off the lot's front edge`). As built:
  - `ok   a street in front of the home (Keegan, Dec 13): along the front edge at day, dusk and night, 1x to 3x, every turn and the yard, never over the home`, in both art modes.
  - These also passed again in both art modes: turning the home (6c) and the sky by the clock (6bc). Sync, sounds and build passed.
  - Screenshots of day and night at 2× (375 × 667) were looked at in the session scratchpad, not the repo.
- **Left:** nothing.
- **Deviation:** none. One small reading: the spec lists a "middle line" color with the sidewalk colors; as in the mockup's code, that color is the road's dashed middle line, and the sidewalk's own middle line is its line color, faint.
## Dec 13, 2026: Softer outlines on the furniture pictures (Designer mailbox, 2026-12-13-sarahs-sim-selective-outline.md)

Keegan's call: soften the heavy black outline round every PixelLab furniture picture in code first, with no new PixelLab gens.
- **What it does now:** each piece and plant picture keeps its dark outline on the shadow side and along the bottom. On the lit side (the left and the top, as light comes from the upper left), the outline takes the piece's own color, darkened to 0.6. This is the Selective outline rule in `studio-bible/art-style.md`, Craft.
  - It follows her paint, the swatch and the pattern, because it's worked out after those.
  - A turned piece that is drawn mirrored works it out after the mirror, so the soft side is always the left on screen.
  - Inner dark lines (drawer gaps, door seams, the stove top, piano keys) stay. Only pixels on the piece's edge change.
  - An edge pixel never comes out darker than it was. On a dark wood piece, where the darkened color would be darker than the outline, the outline stays.
- **Costs nothing per frame:** it's done once, when a picture is first painted, and kept in the same paint cache. The 2x and 3x smoothed copies are made from that, so they have it too.
- **Unchanged:** people, cats, walls, floors, doors, windows, the title, props that sit on a piece, and `?art=code`. `?outline=off` in the address shows the old full outline, to compare.
- **Where:** the softening is a new option on the shared picture painter, `engine/art.js` (`outline`), so Rushlight's PixelLab art can use it later. Other games don't turn it on, so they don't change. `pixart.js` turns it on for piece and plant pictures (`SS.artPiece`).
- **Checked by eye** on `test-saves/v3-christmas-week.json`, floor 1, kitchen and living room, at 1x, 2x and 3x, with a painted kitchen counter (sage), a painted armchair and the three-seat sofa in plaid. The fridge, counters, stove and sofa keep a clear edge against the floor and the wall, with the black only on the right and bottom. Nothing looks washed out. The before and after pictures of the kitchen at 2x are in the PR.
- **Speed:** painting all 433 switched-on piece and plant pictures (280 pieces and plants) once took a median of 23 ms plain and 28 ms with the outline (9 runs each, part maps ready). With the part maps made fresh, as in the game the first time, it was 141 to 178 ms either way. That's too small to notice.
- **New check `6ci`:** every switched-on piece and plant picture, both ways round. Only near-black pixels on the lit-side edge change. None on the shadow side, the bottom or inside. None gets darker or changes see-through. The result is kept in the paint cache, and the stove's soft side is its left (its right before a mirror). In the home, only piece and plant pictures get the outline. The first paint with the outline is not much slower. With `?art=code`, the pieces draw in code.
  - `ok   the selective outline (Keegan, Dec 13): only lit-side edge pixels of the piece and plant pictures soften, both ways round, kept in the paint cache, nothing else outlined, no slower to paint`
  - `ok   the selective outline (Keegan, Dec 13): ?art=code draws the code pieces`
  - These blocks also passed again in both art modes: sharp at zoom (6bf) and the Style card pictures and catalog dots (6c2). `tools/art-check.js` passed (32 `ok` lines, `all art checks passed`). Only Sarah's Sim loads `engine/art.js`, so no other game's checks are affected (Life After's full check also passed).
- **Left:** Keegan looks on the phone and decides if the 8 pieces still need redrawing (fridge, wardrobe, breakfast-nook, bathroom-sink, round-chair, club-armchair, snack-table, corner-counter). Their art files weren't touched. No To do or Bugs line covers this.
- **Deviation:** one small addition to the spec: an edge pixel never gets darker than it was. Without it, a few dark pieces (iron railing, curio cabinet, some plants) would have had a darker lit edge.
## Dec 13, 2026: Ralph runs away from the vacuum (Designer mailbox, 2026-12-13-sarahs-sim-ralph-runs-from-vacuum.md)

Keegan: "On the vacuum minigame, Ralph should run away from the vacuum." Built to the new Vacuum lines in the bible's Chores table and spec 005's chores table. No PixelLab gens: Ralph's own sit and walk pictures (and his code drawing with `?art=code`).
- **What he does now** (`chores.js`, the vacuum room):
  - He sits on the floor until the vacuum comes within 1.5 tiles of him.
  - Then he runs, about six times faster than his old slow walk, with quick walk-frame swaps, to a spot away from the vacuum (along the line from it through him, kept in the room; a far corner if that would still be close to it). He faces the way he runs, flipping his picture.
  - He sits again where he stops. After the second chase, or 8 seconds after the first drag, whichever comes first, he runs out of the door at the back and stays gone.
  - He never blocks dust: the dust under him still vacuums.
  - The `ralph-vacuum` moment still fires on the first drag, as before.
  - The blender and the mower are unchanged: Ralph still slowly leaves there.
- **Checked:** new check `6br` opens the vacuum, drags far from him (he stays put, the moment fires), drags near him (he runs, flipped the way he goes, fast, then sits away from the vacuum), vacuums the dust under him, chases him a second time (he leaves and doesn't come back), then opens it again and never chases him (he stays past 6.5 seconds and is gone soon after 8).
  - `ok   Ralph sits, runs from the vacuum facing the way he goes, and leaves after two chases or 8 seconds (Keegan, Dec 13)`, in both art modes.
  - These blocks passed again in both art modes: the eight chores (6u, including Ralph leaving the yard when the mower starts) and the minigame review (6u4).
- **Frames of the chase:** sitting, running right from the vacuum, sitting again, running left (flipped) on the second chase, heading for the door, gone; in pictures and in code (in the session scratchpad, not the repo).
- **Seen, not changed:** the bible's line on Ralph in The cats ("When the vacuum, the blender or the mower starts, he slowly leaves the room") still says slowly for the vacuum too. The Chores table and spec 005 now say he runs, and this follows them.
- **Left:** nothing. No To do or Bugs line covers this.

## Dec 13, 2026: An easier-to-see chore sparkle, with a glowing floor square (Designer mailbox, 2026-12-13-sarahs-sim-chore-sparkle.md)

Keegan: "The diamond over the sink is difficult to see. Maybe also highlighting the square as well?" Built to the new line in spec 005, How she finds them. All code, no PixelLab gens.
- **The sparkle** (`chores.js`): a bit bigger than before, with a dark outline in the game's outline color, on a soft light halo. It pulses slowly and gently (about a 4-second breath), never flashing. Its tap box grew from 22 to 24 game pixels.
- **The glowing square:** the floor square she'd stand on to do the chore (the one in front of the sink, the basket or the plant; the spot itself for the vacuum and the lawn) gets a soft warm diamond. It pulses with the sparkle.
  - It's drawn on the floor: over rugs, under people and furniture (`scene.js` draws a glow of its own color after the rugs; `game.js` hands it over with the other floor glows).
  - Tapping the square asks **Do it / Not now**, the same as the sparkle, with the tray closed or open. A cat or person standing on it still gets the tap first.
- **When they show:** both go away when the chore isn't ready, and in Build, a gig, the camera, or while a card is open.
- **Checked:** new check `6bq`. On the sink, the vacuum spot, the laundry basket and a yard chore (mowing, in this fall date), at 1x, 2x and 3x, it taps the sparkle and the square, checks the outline's dark pixels and that the square is warmer while the chore is ready than once it's done, then checks Build and a done chore show nothing.
  - `ok   the chore sparkle is bigger and outlined, its floor square glows and takes a tap, at 1x, 2x and 3x (Keegan, Dec 13)`, in both art modes.
  - These blocks passed again in both art modes: the eight chores (6u), the minigame review (6u4), and the charger hunt's marks (6bp).
- **Screenshot:** the sink chore ready at 1x on a 375 × 667 phone, with the outlined star over the sink and the warm square in front of it (in the session scratchpad, not the repo).
- **Seen, not changed:** the vacuum's spot is the middle of the house, which in the starting home is on the rug behind the coffee table, so the table hides part of its square. That spot comes from spec 005's chores section and isn't part of this change.
- **Left:** nothing. No To do or Bugs line covers this.

## Dec 13, 2026: The charger hunt's question marks are easy to tap (Designer mailbox, 2026-12-13-sarahs-sim-charger-marks-tap.md)

Keegan: "it is very difficult to click the question marks." A bug fix, no rule change, no PixelLab gens.
- **Why it happened:** the question marks were only drawn. A tap only counted if it landed on the sofa, bed or cat itself. A tap on the mark (which floats above the piece) landed on empty floor or wall, so it read as "tap the floor to stop" and ended the hunt.
- **The fix** (`game.js`):
  - Each mark now has a tap box 44 × 44 points (the iPhone minimum), centered on the mark and moving with its bob. On a 375 × 667 phone that's about 29 × 29 game pixels.
  - A tap in a box counts as looking there. Between two marks, the nearer one wins. A tap that near a mark never stops the hunt.
  - Only a real button right under the finger beats a mark. A chore's sparkle, or a button's padded edge, doesn't (`chores.js` marks the sparkle's tap box as a spot in the room).
  - Tapping the sofa, bed or cat itself still counts, as before. A tap away from every mark still stops looking.
- **Failing proof, then passing proof:** new check `6bp` starts a hunt on a 375 × 667 screen and, at 1x, 2x and 3x zoom, taps each mark's drawn center and 10 px left, right, above and below it.
  - Before: `FAIL the charger hunt's question marks take a tap within 44 points, at 1x, 2x and 3x` (`1x: a tap on the p2 mark stopped the hunt`, and the same for every mark at every zoom).
  - After: `ok   the charger hunt's question marks take a tap within 44 points, at 1x, 2x and 3x (85 taps; Keegan, Dec 13)`, in both art modes. A tap on the right spot's mark finds the charger.
  - These blocks passed again in both art modes: Sarah's playtest (6b, the hunt's taps), spec 006 (6), no handheld (6au), the post-switch sweep (6ax, near taps), gentler (6bg, the charger lines).
- **On the phone (375 × 667):** six marks on the ground floor. A tap about 14 points right of and below each one looked there each time, and the hunt kept going.
- **Seen, not changed:** the marks over tall pieces (the fridge, the bookshelf) float quite high above them. That's how they were drawn before; the tap box follows the drawing.
- **Left:** nothing. No To do or Bugs line covers this.
## Dec 13, 2026: Bigger gig spaces and the comfy rule (Designer mailbox, 2026-12-13-sarahs-sim-gig-room-to-breathe.md)

From spec 006 part F (Room to breathe, The comfy rule, Judging it).
- **6 × 6 spaces:** every room gig with both sides 5 or less now opens at 6 × 6. That's the 8 ordinary desk gigs, the 18 general briefs friends ask for, and the smaller story gigs (Dot's, Marco and Jules's, Priya's and Theo's, and the placeholder rows in `private.example.js`). The rows themselves were changed to 6 × 6 too.
  - The real private rows aren't in the repo, so nobody has to edit them: the same rule runs when a gig opens (`SS.gigSize` in `gig.js`). A 4 × 3 row opens at 6 × 6.
  - Bigger spaces stay as they are: visit 4's room across town (7 × 6), and each neighbor's home redo (6 × 5, 6 × 6, 7 × 6). Outfit gigs and challenges don't change.
- **The comfy rule at Hand in:** from where the space opens, the game's own walking path-finder (the one Sarah walks with) has to reach a free tile beside every seat, bed and table, and get across the room.
  - A gig room has no door, so "where it opens" is its two open front edges (the sides away from the two walls). "Across" means reaching the back half of the room, near the walls (Claude default).
  - If it can't, the design gets one heart less, never below 1, and the pay follows the hearts. The visitor adds the line "It feels a bit crowded, though." (placeholder wording; in their own voice later).
- **"room to walk" tick:** the gig banner shows a small "room to walk" chip at the top right. It's ticked and green while there's room, and grey once a piece blocks the way, so the lost heart is never a surprise.
- **Old saves:** a room gig in progress was never kept in a save (closing the game ends it), so there is nothing old to resize. The only saved designs that reopen in a gig space are a neighbor's finished home and challenge work. The rule leaves a reopened saved design at the size it was made in, and challenges keep their own sizes.
- **Checked:** new check `6bt`:
  - sizes: every ordinary gig, general brief and smaller story gig is 6 × 6, a 4 × 3 or 5 × 5 row opens at 6 × 6, Dot's 7 × 6 home stays 7 × 6, and a saved 4 × 4 design reopens at 4 × 4;
  - an open room (plant, bookshelf, armchair, all warm) keeps its 3 hearts; the same room packed with plants gets 2 and 150 coins; an armchair walled in by plants in an otherwise open room loses a heart; a room full of plants with one like matched stays at 1 heart and 100 coins; an empty room has room to walk;
  - the tick turns off as the room fills and back on once a path is cleared, and the verdict has the crowded line.
  - A test run with the rule switched off failed 5 of these, so the check catches it.
  - `ok   room to breathe (Keegan, Dec 13): gig rooms open at 6 x 6 (bigger stay, old work keeps its size), the comfy rule takes one heart (never below 1), the room-to-walk tick`, in both art modes.
  - Also passed again in both modes: coins, the shop and gigs (6g), visitors and Dot's story (6l), the other neighbors' stories (6x), real people and groups (6aa, 6aa2), challenges (6ab), the first 20 minutes with the repeat-briefs check (6u3, 6u4), friends' stories one at a time (6bm) and the room likes (6bs).
  - Screenshots (375 × 667 at 2×) are in the session scratchpad: a 6 × 6 gig with the tick on, the same room packed with the tick off, the crowded verdict, and the 1/2 soft chip.
- **Deviation to check:** Dot's story gig "A window box full of color" (4 × 2, under her front window) also opens at 6 × 6, because the rule says every smaller room gig grows. If a window box should stay small, that's a rules call for Keegan.
- **Left:** nothing else. No To do line covers this job.

## Dec 13, 2026: Room likes count the right pieces (Designer mailbox, 2026-12-13-sarahs-sim-room-likes.md)

- **"2 soft things":** the soft like still needs two soft pieces, and now it says so. Its label is "2 soft things" on the gig card, the banner, the hand-in hint ("Hint: she likes 2 soft things.") and a challenge's "I was hoping for ..." line.
  - While only one soft piece is in the room, the banner chip reads "soft things 1/2". At two or more it ticks, as before.
- **A short per-piece list** in `src/gig.js` (`LIKE_FIX`) is checked before each like's own rule. Each piece is either "never counts" or "always counts" for that like, exactly as the mailbox's table says:
  - soft: lamp shades, kitchen stools, desk and dining chairs, the mood board, pet stairs, cat trees, the dress form, the family Christmas tree and the baby swing stop counting. The sheepskin, braided rug, cat tapestry, blanket basket, felt ornaments, crochet bouquet and cloud mobile start.
  - art: mirrors, clocks, curtains, the mounted TV, shelves, string and party lights, the garland and hanging plants stop counting. The easels and the picture frame start.
  - plants: every vase of flowers, the poinsettia, shamrock and tulip pots, the window plants shelf, the flower cart, the rose bouquet and the herb rail start counting.
  - a comfy seat: the kitchen stool, dining and desk chairs, the sewing table and the drafting table stop counting.
  - Challenges use the same tests, so they get the fix too. Books, rug, little table, soft light, warm and cool colors are unchanged.
  - Every id on the list is still in the catalog under the same name (the check makes sure), so nothing was matched by name.
- **Checked:** new check `6bs` places one club armchair in the kid's reading nook gig (soft shows 1/2, not ticked), adds a throw pillow (ticks), then tries single pieces (a vase of flowers ticks plants, a mirror or a wall clock alone doesn't tick art, a kitchen stool isn't a comfy seat, two lamps aren't soft things).
  - Before (the old `gig.js`): the check stopped at once, as there was no 1/2 chip yet.
  - After: `ok   room likes (Keegan, Dec 13): "2 soft things" with 1/2 at one piece, a vase of flowers is a plant, a mirror is not art, the list's ids are real`, in both art modes.
  - Also passed again in both modes: coins, the shop and gigs (6g) and challenges (6ab).
- **Left:** nothing. Bible To do "Room likes count the right pieces" is ticked.

## Dec 12, 2026: The New Year's catalog card waits for the fireworks (Keegan's answers to the check-it-all questions)

Keegan answered both check-it-all questions with A.
- **1. The NYE midnight card (A): built.**
  - A new catalog card no longer pops while the New Year's fireworks are going (12:00 to 12:29 AM on Jan 1).
  - At midnight she gets the HAPPY NEW YEAR toast, the fireworks and the two of them. The card (usually the season garland, from the nye moment) waits and comes once the fireworks stop at 12:30.
  - If she closes the game before then, it comes on her next open, as before.
  - The change is in `rewards.js` (`SS.rewardsCheck`).
- **2. Memory (A): no change.** It's left as it is, with a check on her phone during the Dec 20 to 22 sweep: play about 15 minutes, open Style, zoom to 3×, and feel for heat or slowness.
- **Failing proof, then passing proof:** new check `6bo` puts two holiday moments in the book, plays midnight on New Year's Eve, watches the first few seconds, then moves the clock to 12:30.
  - Before: `FAIL the New Year's catalog card waits for the fireworks, then comes (Keegan, Dec 12)` (`the catalog card pops over the fireworks at 12:00`).
  - After: `ok   the New Year's catalog card waits for the fireworks, then comes (Keegan, Dec 12)`, in both art modes.
  - These blocks also passed again in both modes: the first 20 minutes and dates (6u3), the rewards (6w), every moment can be earned (6ao), and party guests and chore pay (6bh). The full run is the PR's Game checks.
- **Left:** nothing. No To do or Bugs line covers this.

## Dec 12, 2026: Check it all, the results (Dev prompt Dec 11, check-it-all)

Every Dec 10 and 11 prompt is built and merged on Dev. This pass checked them in the built game (`dist`), fixed the one thing that was broken, and redid three older reviews. No new features. How it was seen:
- **The full check on Dev** (merge `2ea917bc`, build `20261212-0306`): sync, sounds, build, `check.js --art=code`, `check.js`, `art-check.js`. 263 `ok` lines and no `FAIL`. The fix in #573 then passed the same full check online before it merged. Each check runs at 430 × 932 with the safe area, 375 × 667 and 320 × 480 where it says so, and Bigger text on and off where words changed.
- **A play-through by clock** (Part B) on the built game: iPhone Safari, opened from the Home Screen icon (standalone), pictures decoding lazily the way the phone does it (no `SS_ART_EAGER`), at 430 × 932 with the 59 px and 34 px safe area. Screenshots are in the session scratchpad, not the repo.
- **A memory run** (Part C3) on `test-saves/v3-christmas-week.json`, same phone setup.

### The results table

| # | Job | Result | How it was seen |
|---|-----|--------|-----------------|
| A1 | Chores in pictures (Dec 10) | ✓ works | `the chores in pictures (Dec 10 Job 1): 29 pieces ... none in code`; `chores (spec 005 D): in pictures, none drawn in code, all eight played to the end ...`; `no code flash (Dec 10 Job 2): lazy decoding ... all eight chores, never a frame in code`. Pay and the cats' moments are in the same chores line. |
| A2 | First 20 minutes, Jobs 1 to 8 | ✓ works | `the first 20 minutes, Job 1` (knock with lazy pictures, no page error), `Job 2` (note gift in sight from the opening camera), `Job 6` (Turn re-centres), `Job 7` (speech wraps in the box), and `the first 20 minutes walk-through, decoding lazily` (title on LIFE, toasts in turn, the note into the book, the friend, the gig and its tray). + CATALOG and the steady menu button are in `the Dec 10 small fixes` at all three sizes. Part B saw the toasts take turns (MERRY CHRISTMAS 6.5 s) and the game open on the tree's floor. |
| A3 | Dates | ✓ works | `dates Job 1: the note gift waits from Dec 25 through Dec 26, Dec 31 and Jan 10 ... comes back to an old save`; `dates Job 3: midnight on New Year's Eve brings the toast, fireworks ... the streamers stay till 6 AM`. Part B saw the same on one save, the gift still there on Jan 22. |
| A4 | Minigames, Jobs 1 to 7 | ✓ works | `minigames Job 1` (chores ready on day 1) to `Job 7` (cooking's stack steps and Keegan's prop), every line `ok` in both art modes. |
| A5 | Repeats | ✓ works | `repeats Job 1: 18 general briefs, 3 each by id ... no ask twice in 7 days`; `repeats Job 2: ... all 11 charger spots ... 11 hunts never repeat one, and a full battery lasts about 30 minutes`. |
| A6 | Gentler | ✓ works | `gentler Job 1: PUT IT BACK, back by itself after a reload`; `gentler Jobs 2 to 4: plants drink over an hour in kinder words, four charger lines without repeats, a low-battery call always finishes`. Part B: a call with Mom finished with its moment, and a piece a cat knocked off during the NYE party was back on its table when the game reopened. |
| A7 | Party guests and chore pay | ✗ fixed (#573) | The checks passed, but Part B found a bug from Dec 7: letting a friend in didn't count as meeting them, so the friends she let in on Christmas Eve got no NYE card. The heart and save were stuck inside a code comment. Fixed in #573 with a new check. After it: `ok party guests (Dec 11 prompt, Job 1)`, `ok chore pay (Dec 11 prompt, Job 2)`, and in Part B the friend came to NYE. |
| A8 | Words | ✓ works | `the every-word pass (Dec 11): none of the old phrases are left in the build; the party card and the Creator's face row fit at 320 x 480 and 430 x 932, Bigger text off and on`. Part B's NYE card said neither "neighbors" nor any old phrase. |
| A9 | January safety | ✓ works | `January safety (Dec 11): the Home Screen card in iPhone Safari before the ribbon and never from the icon; unknown placed pieces go to storage as lost ...`; check part 7 loads `v3-christmas-week.json`. Part B, opened from the icon: no Home Screen card. The private build itself can't run here (see D). |
| A10 | Story order | ✓ works | `story order: the oldest started story goes first, one story visit a day, each finishes before the next passes visit 1, the neighbors after (days 1 to 40)`. |
| B | Playing it together | ✗ fixed (#573) | See Part B below. The visit bug above was the only break. |
| C1 | Every memory book moment can be earned | ✓ works (Life) | `every memory book moment can be earned ...` with nothing listed as waiting. In Sandbox, the moments that belong to Life-only systems can't come, by design (see C1 below). |
| C2 | Style screen sweep | ✓ works | `no code flash on the Style screen with lazy decoding`, `the Style sweep (Dec 9)`, `outfit paint stays in pictures`, `free try-on in Life` (Keep all, Put back), `sharp at zoom (spec 015 part F)`. |
| C3 | iPhone memory and load | ? needs Keegan | Nothing broke, but memory grew a lot since Dec 8, and two caches sit at their limits. Numbers and the question below. |
| — | The NYE midnight card | ? needs Keegan | At midnight the "NEW IN YOUR CATALOG" card pops over the fireworks. Question below. |

### Part B: playing one Life save by clock

Dec 24 7 PM → Dec 25 9:30 AM → Dec 26 → Dec 31 11:58 PM → Jan 1 → Jan 8 → Jan 22, from the Home Screen icon. On the build with #573: **no page errors, and nothing broke where the jobs meet.**
- **Christmas Eve:** no Home Screen card (opened from the icon), the title on LIFE, stockings and cookies up. She let in the placeholder friend and the placeholder family.
- **Christmas morning:** the toasts took turns (MERRY CHRISTMAS, 6.5 s). It opened on the tree's floor with the note gift and 3 gifts in view. The first knock opened its visit with no error, the note gift's menu said OPEN, and a call with Mom finished with its moment.
- **Dec 26:** the unopened note gift is still under the tree.
- **New Year's Eve, 11:58 PM:** the party card came and the friend came in. Streamers were up. At midnight came the HAPPY NEW YEAR toast, fireworks and the moment, with the party still going. A cat knocked a small succulent off during the party.
- **Jan 1, reopened after closing mid-party:** the succulent was back on its table, nobody was stuck at the party, and the streamers were up until 6:30 AM, then gone.
- **A gig:** both cats in the gig room for 10 minutes, bored, with a mug on the lent counter. Nothing of the gig's was knocked.
- **Closed mid-chore, mid-hunt and mid-call:** each time it reopened on the home with no menu or hunt stuck, coins the same, and the chore still ready.
- **Jan 8 and Jan 22, the memory book:** first snow, Ralph turning up while Keegan cooks, a visitor, Christmas morning, a call with Mom and New Year's Eve, each dated on its day. Not earned in this run: Ralph and the vacuum (no vacuuming chore was played), the full house (it needs 4 guests and she had let in one friend and one family), the note under the tree (the run left the gift unopened on purpose, to test that it waits), and a friend's finished story (which takes days of visits). Each has its own check in the full run.

### C1: every memory book moment

- **Life:** every moment can be earned (check `6ao`, nothing waiting).
- **Sandbox:** it's one book (spec 007), and Sandbox moments count. These can't come in Sandbox, because the systems behind them only run in Life:
  - holiday dressing;
  - visitors and friends' stories;
  - Keegan's day and the together moments;
  - needs.
  They're earned in Life and show in the same book. I found this by reading the code, not by playing every moment in Sandbox.

### C3: iPhone memory and load

The Christmas-week save, iPhone 15 Pro Max size, pictures decoding lazily:

| When | Pictures decoded | Their memory | Caches (peak) |
|------|------------------|--------------|---------------|
| Title (shown after 678 ms) | 466 | 7 MB | 1 MB |
| Home open | 640 | 7 MB | 4 MB |
| After 10 min of play | 990 | 12 MB | 7 MB |
| + Style, every tab | 1,138 | 21 MB | 26 MB |
| + cooking, every chore, the book, a party | 1,208 | 21 MB | 27 MB |

The JS heap stayed at 10 to 17 MB, and there were no errors.

**Next to Dec 8:**
- **Start:**
  - Dec 8: 14 of 3,828 pictures in 307 ms.
  - Now: 466 of 8,702 in about 50 ms. The cats' pictures are decoded at boot on purpose, so they never flash in code.
- **The art-check walk, every screen, including the 2× and 3× zoom stops:**
  - Dec 8: 252 pictures decoded and caches at about 1.6 Mpx (6 MB).
  - Now: 1,722 decoded and caches at a peak of 34.3 Mpx (about 131 MB).
  - **That's far more than a quarter more.** Most of it is new since Dec 8: the zoom pictures, smooth edges (Dec 11), chores, the cats and pose pictures.
- **At their limits:**
  - `art.prep` hit its 4 Mpx limit and let go of 319.
  - `smooth` hit its 16 Mpx limit and let go of 135.
  - Neither grows past its limit (old ones are dropped and redrawn when needed), so memory stays capped. A dropped picture costs a little time when it's drawn again.
  - All the other caches are under half their limits.
- **Normal play stays far lower:** 21 MB of pictures plus 27 MB of caches.
- The Designer will redo this on the built version.

### D

- **The full check:** each step's last line, from the run on Dev:
  ```
  Shared copies match their sources: shelf.js (Shared Shelf 1796271524-fad8), dialog.js (Asset Library core page 1795278788-111e)
  ok   sound files: 0 of 32 real, the rest made in code, all listed in sources.md
  Built dist/index.html from 74 parts (6883.0 KB; PixelLab art 912 entries, 4208.0 KB packed from 3007.7 KB of PNGs, 61.1% of the file)
  all checks passed (art: code)
  all checks passed
  all art checks passed
  ```
  `npm run check` itself exits at once with code 216 in the cloud, so I ran its steps with node.
- **`node tools/check.js --private`:** not run. `private.js` isn't in the repo and never will be. Keegan runs it once `private.js` is in.

### Left

- The two questions below.
- The stray branch `p16-soon` I pushed by mistake. The proxy won't let me delete it. Keegan can delete it on GitHub.

### Questions for Keegan

1. **The NYE midnight card:** at midnight, the "NEW IN YOUR CATALOG" card for the garland can pop over the fireworks.
   - A (Recommended): hold the card until the fireworks end, because midnight is the moment to watch, and the card still comes.
   - B: leave it as it is.
   - Something else.
2. **Memory:**
   - A (Recommended): leave it as it is, and check on her phone on Dec 20 to 22, because the caches are capped, normal play stays under about 50 MB, and nothing failed.
   - B: lower the limits now. It saves memory, but pictures get redrawn more often.
   - Something else.

## Dec 12, 2026: Check it all, fix 1: letting a friend in counts as meeting them (Dev prompt Dec 11, check-it-all, Part B)

- **What broke:** in the check-it-all play-through (one Life save by clock, Dec 24 to Jan 22, from the Home Screen icon), she let the placeholder friend and family in on Christmas Eve, and on New Year's Eve at 11:58 PM no party card came and nobody arrived. The cause is older than the Dec 11 prompts: since Dec 7, in `visitors.js` (`SS.letIn`), the heart a visit gives and the save after it sat inside a comment at the end of the line before, so they never ran. A friend she let in got no heart, so she had never "met" them: they weren't party guests (party guests prompt, Job 1), their hearts didn't grow (spec 008, Friendship), and the visit wasn't saved until something else saved. Story friends hid it, since a story step counts as met, and the party check set a heart by hand.
- **The fix:** the two calls are back on their own line. One visit is one heart again, saved at once.
- **Failing proof, then passing proof:** new check `6bn` lets the friend in at the door, then reloads:
  - before: `FAIL check it all: letting a friend in is one heart, kept, and makes them a party guest` (`letting the friend in gives no heart (pts 0)`, `the friend let in is not a party guest`, `the visit's heart is not kept through a reload (0)`)
  - after: `ok   check it all: letting a friend in is one heart, kept, and makes them a party guest`
  - The visitor, story, party and story-order checks (6l, 6x, 6aa, 6aa2, 6ap, 6ax, 6bh, 6bm) all passed again in both modes. In the play-through, the friend now gets the New Year's Eve card and comes in.
- **Other lines like it:** I searched every game file for code after a `//` on the same line and found none.
- **Left:** the rest of the check-it-all pass (results table, Parts B to D) comes in its own entry.

## Dec 12, 2026: Two flaky checks steadied

- **Fixed:** the party guests check (Dec 11, Job 1) failed about 2 runs in 5 in pictures mode, with "the friend never says one of their own party lines: party over". It read the party after the party had already ended while the friend mingled. The game was fine. The check now keeps hold of the party the friend came to and listens until one of their own lines is heard. It failed PR #571's Game checks after merge, and passed 11 runs in a row after the fix (8 in pictures mode, 3 in code). PR #570 fixed the same spot by keeping the party when the listening starts; this keeps it from the moment the party starts, so a party that ends during the mingle wait still counts.
- **Also fixed:** the words-in-their-boxes check (6ar) failed once in this PR's Game checks with "Friends runs out of its box in the chat". It drew two frames, then compared the first frame's Friends text with the last frame's box. If the text font finished loading in between, the two had different widths. It now compares the same frame. The game draws each frame consistently, so nothing changed in the game.
- **Left:** nothing.

## Dec 11, 2026: Friends' stories finish one at a time (Dev prompt Dec 11, story order)

- **The oldest started story goes first** (`visitors.js` `SS.visitorDue`): the day's story visit now goes to the open story with the most visits done. Ties go to the earlier start day, then the order they're listed. Everything else is as before: one story visit a day in all, at most one visitor each time she opens the game, Not now waits a day, a neighbor waiting for pictures is skipped, and ordinary visits work as now on days with no story visit due.
- **Played daily from day 1 to day 40**, with seven friend stories starting on days 3, 5, 7, 8, 9, 10 and 12 and the neighbors switched on from day 17, the stories finished on these days:
  - the placeholder group (day 3): day 6
  - the day-5 story: day 10
  - the day-7 story: day 14
  - the placeholder story friend (day 8): day 18
  - the day-9 story: day 22
  - the day-10 story: day 26
  - the day-12 story: day 30
  - Dot: day 34
  - Marco and Jules: day 38 (Priya and Theo follow after day 40)
- **Saves:** nothing changes. A save part way just carries on in the new order.
- **Left:** nothing. No To do or Bugs line covers this.
- **Checks:** a new block plays Life by clock from day 1 to day 40, opening once a day and letting everyone in. It checks that no two stories are ever part way at once, that a story visit never comes twice in one day, that every friend's story finishes, and that no neighbor starts before day 17 or while a friend's story is part way. The placeholder rows have two stories, so five copies of the story friend stand in for the private build's other days. Four older checks expected the old order (a neighbor knocking on day 2 while Dot's story was part way, and the story friend going before the group). They now expect the new order.
  - `ok   story order: the oldest started story goes first, one story visit a day, each finishes before the next passes visit 1, the neighbors after (days 1 to 40)` (code and pictures)
  - `ok   party guests (Dec 11 prompt, Job 1): with the neighbors' pictures off, the friend let in gets the NYE card, comes in, mingles, talks and gives a gift; Invite over; the group whole with its kids and a full house at 4; at most 8, most hearts first; nobody let in, no card` (code and pictures, with the check fix)
  - The older checks this changed, run alone in both modes, all passed: stories, real people, group visits, the neighbors wait, visitors, the post-switch sweep, chore pay. The full run is the PR's Game checks.

- **A check fix found on the way:** the online run once failed the party guests check (prompt 7) with `the friend never says one of their own party lines: party over`. The game was fine. The party winds down on its own four minutes after the last guest arrives, and when the friend took a while to start mingling, the check was still listening when everyone went home. The check now keeps that party's lines and stops listening once the friend says one.

### Changes from the prompt

- **A neighbor who hasn't visited yet counts as starting today**, not on their old day 1, 2, 4 or 6. The game doesn't save the day their pictures switch on, and the prompt says nothing in the save changes. Without this, a neighbor switched on at day 17 would tie at no visits with the friends still waiting, and win on its day-1 start. So with this, they come after every friend whose day has already come (the prompt's "then the neighbors once they're on").
- **Spec 008's neighbor pacing** (part B Pacing, a Claude default: Marco and Jules on day 2, Priya on day 4, Theo on day 6, "with the four stories overlapping") no longer happens once the neighbors are on, because each story now finishes before the next one starts. The spec wasn't changed, so the Designer may update that line.

## Dec 12, 2026: The Coming soon board (spec 016, Dev prompt Dec 11, coming soon)

- **Job 1, the row and the board:** the Start menu now reads MEMORY BOOK, then COMING SOON (pushpin icon), then GUIDE, in both modes (in Sandbox, THROW A PARTY and CHORES still come right after GUIDE). A rose dot shows on the row and the menu button while any card is unseen, and opening the board clears it. The board is a corkboard page over the dimmed home with JAN, FEB and MAR tabs. It opens on the current month (Feb opens FEB, March to November open MAR, the rest open JAN). Each card is a polaroid with a two-line title and a heart, plus a sticky note. CLOSE and the heart count ("1 OF 12") are on the bottom line. The cork scrolls by drag only when the cards don't fit (on 320 x 480 and 375 x 667). Tapping a card opens it big in the middle: the picture at twice the size, the month, the title, the note and an **I WANT THIS** / **WANTED** button. Tapping the small heart on a card hearts it without opening it. The twelve cards are one data list in `soon.js` (`SS.SOON_CARDS`), each with its picture as a data field.
- **Job 2, the pictures:** every picture is art already in the repo, drawn by code at card size. The neighbors card shows Biscuit (`neighbors/biscuit-stand.side`) at twice the size with SNEAK PEEK. The creator card shows Sarah's Style picture cropped to head and shoulders in an oval mirror. The rest use the furniture and the 16 props from PR 560 as part C lists them. The props are card pictures only. They are not in the catalog.
- **Job 3, saving and sending:** `ss.soon` holds the hearts, the cards she has seen and what was last sent. It is shared by both modes and travels in backups and Import a save. The send only happens when `private.js` says `soonSend: true` (a new commented line in `private.example.js`). Public and Dev builds never send. It is a same-origin `POST /hearts` with only the hearted card ids and a time, sent once per change. It never shows an error and never blocks. A failed send goes again the next time the game opens. The private build now also writes `dist-private/_worker.js` (from `tools/hearts-worker.js`) and a `dist-private/_headers` noindex file. The public `dist/` never gets a `_worker.js`.
- **Keegan's one-time clicks in Cloudflare** (once, before her copy can send):
  1. Workers & Pages → KV (under Storage & Databases) → Create a namespace. Any name, for example `sarah-hearts`.
  2. Open the Pages project her copy is on → Settings → Bindings → Add → KV namespace. Variable name `HEARTS`, pick the namespace from step 1, and save. Then upload the private build again so the binding takes effect.
  3. To read her hearts: Storage & Databases → KV → the namespace → the key `latest`. It holds the card ids she hearted and when. Each send also leaves a `history:<time>` key.
- **Does dashboard drag-and-drop run `_worker.js`? I can't confirm it from here** (spec D7). Cloudflare's docs say a `_worker.js` at the top of the uploaded folder runs in advanced mode. I couldn't test a real dashboard upload from this session. The first upload checks it: after uploading, open her site and check the game loads, then heart a card on a phone with the private build and look for `latest` in KV. If nothing arrives, the fallback is `npx wrangler pages deploy dist-private` from a computer, which does run `_worker.js`. Until the binding exists, the receiver answers 503 and the game ignores it.
- **The receiver, run locally:** I ran `wrangler pages dev` (wrangler 3) on a folder with the built game and `_worker.js`, with a local KV bound as `HEARTS`. A `POST /hearts` answered `ok 200` and two keys landed in the local KV (`latest` and a `history:` key). `GET /` served the game with `X-Robots-Tag: noindex, nofollow`.
- **Seen on the board at 430 x 932:** the JAN tab shows four cards and the sticky note: Biscuit with SNEAK PEEK, the green sofa, Sarah in the mirror with three swatches, and the wallpaper strips. The mailbox card and the note are just below, reached by a short scroll. An opened card fills the middle with Biscuit at twice the size, the words and the rose button. MAR shows three cards and the "All by the end of March!" note. At 320 x 480 everything fits, and the opened card covers the board with "TAP OUTSIDE TO CLOSE" below it.
- **Left:** Keegan's clicks above, and the first real upload to confirm D7. The "HERE NOW!" stamp from spec 016's Claude defaults isn't needed until a card's feature ships, so it isn't built yet.
- **Checks:**
  - `ok   430 x 932: the Coming soon board (spec 016): the row opens it by tap, every card opens and closes, hearts by tap and I WANT THIS, the count, CLOSE, the dot, hearts kept through a reload and a backup, 600 random presses` (also at 375 x 667 and 320 x 480)
  - `ok   the Coming soon send: never with the switch off or in the public build, once per change with only card ids, again on the next open after a failure; the receiver saves a POST in KV and still serves the game with noindex`
  - `ok   no Coming soon: no code, screen, tray tab, catalog card, Start menu row, build tool or action bubble says COMING SOON or COMES NEXT, ...` (now allows the board and its row)
  - Screenshots: `dist/screen-soon-board-430x932.png`, `dist/screen-soon-open-430x932.png`, `dist/screen-soon-board-320x480.png`, `dist/screen-soon-open-320x480.png`.

### Changes from the prompt

- The 16 props and Biscuit's standing picture are now listed in `assets/pixellab/art.json` with `soon: true`, so the game loads them (only listed art is switched on). They stay out of the catalog.
- The opened card says "TAP OUTSIDE TO CLOSE" instead of the mockup's "OR B", since there's no handheld since spec 014. The B key still closes it.
- The private build writes `_headers` itself, and the worker also adds the noindex header to every game file, in case Pages skips `_headers` when a `_worker.js` is present.
- The Guide check (6ag) expected GUIDE right after MEMORY BOOK; it now checks the approved order MEMORY BOOK, COMING SOON, GUIDE.
- Check 6an ("no Coming soon", Dec 8) now allows the words COMING SOON on the board and its Start menu row only. COMES NEXT is still banned everywhere.

## Dec 12, 2026: Keeping her save safe: Christmas morning and the January update (Dev prompt Dec 11, january-safety)

- **Job 1, the Home Screen card (homeask.js):** on an iPhone or iPad (or a Mac with touch) in Safari, not from the Home Screen icon, a card comes before the first-open gift: **ADD ME TO YOUR HOME SCREEN**, "So your game is always saved, open it from an icon:", the three steps with a small Share icon drawn in code after step 1, and one smaller soft-ink button, **PLAY HERE ANYWAY**, which sets a flag for this visit and goes on to the gift. With a save already here, it shows once a day before the title, says "Your game here and on the icon are kept apart. Make a backup in the menu to move it.", and its button reads **KEEP PLAYING HERE**. From the icon (`navigator.standalone`), on other phones, with `?test`, or in the checks (`SS_CHECK_NOHOME`), it never shows. Screenshot: `dist/screen-home-ask-430x932.png`.
- **Job 2, unknown pieces go to storage (`SS.keepLost`, save.js):** when a mode opens, a placed piece whose id this build doesn't know isn't drawn and moves into `stored` with its id, colors, patterns, props and swatch, flagged `lost: true`. A piece stacked on it goes to storage too. This covers the Philly home and every home she built on. Storage already hid unknown ids and still does. Once a build knows the id, the flag comes off, the piece is listed again, and a toast says **FOUND IN STORAGE**. The rule for later builds is at the top of save.js: renaming or removing a piece id always adds an upgrade step.
- **Job 3, a Christmas-week test save:** `test-saves/v3-christmas-week.json` (182 KB), made by `node tools/make-christmas-save.js`. The script plays a Life save on this build from Dec 24 7 PM to Jan 2 by the game clock, using the game's own functions, then exports it with Make a backup. It contains:
  - The gifts opened and the tree note found.
  - 6 pieces bought and placed on the ground, second and top floors.
  - Both people's outfits recolored.
  - A 4 × 4 home on the small lot.
  - Winter plants at seed, growing and ready.
  - 2 favorites and 3 photos.
  - Dot let in twice (two story steps), the placeholder family's visit, the NYE party, Ralph's bowtie and a charger hunt.
  - 17 moments.
  
  Check part 7 now opens 4 test saves. The hunt can't be saved mid-way (the game never saves a hunt in progress), so the save holds the hunt's after-state.
- **Job 4, the private build:** `node tools/build.js --private` (also `npm run build-private`) stops at once with "No private.js: copy it in from Keegan's safe copy first." when `src/private.js` is missing, before anything is written. Whenever `private.js` is there, `dist-private/index.html` carries `<!-- private.js fingerprint xxxxxxxxxxxx -->` right after the doctype (the first 12 characters of a SHA-256 of the file), and the build prints it.
- **Job 5, a copy before a new build:** each build is stamped with a build id (`window.SS_BUILD`, UTC date and time, like `20261212-0001`).
  - On open, before anything changes the save, if `ss.build` differs from this build's id, every `ss.` save key except photos is copied to `ss.before.<old build id>.<key>`, then `ss.build` is set. Older copies and backups are not copied again.
  - Only the two newest copies are kept. With no room the copy is skipped quietly. A save from before this change has no `ss.build`, so its copy is named `00000000-0000`.
  - **RESTORE BEFORE LAST UPDATE** sits in the Start menu after MAKE A BACKUP, only while a copy is kept. It asks "Go back to how the game was before the last update?", puts the newest copy back and goes to the title. Photos stay.
- **Save notes:** new keys `ss.build` and `ss.before.<build>.<key>`, and `lost: true` on stored pieces. No version change. A backup file holds the `before` copies too, since it takes every `ss.` key.
- **Left:** nothing. No To do or Bugs line covers this. For the Dec 19 freeze, rerun `node tools/make-christmas-save.js` on the final pre-Christmas build so the test save is from that build (check it all).
- **Checks:** new `6bi` and part 7 with the new save, ok. The full run is below.

### Changes from the prompt

- The private build stops only when asked for (`--private`). A plain `node tools/build.js` builds `dist/` and, as before, `dist-private/` only when `private.js` is there. Otherwise every public build in the cloud would fail.
- The test save was made with the checks' switch that lets the neighbors visit before their pictures, so the visitor let in twice is Dot. Sarah's real Christmas game won't have Dot yet. The save still covers a story mid-way in the visit data, which is what part 7 guards.
- The card's step 1 wraps to two lines on the 240-wide screen, so the Share icon sits after "arrow)" at the end of the step.
- RESTORE BEFORE LAST UPDATE is a row in the Start menu right after MAKE A BACKUP. The menu has no separate backup area.

## Dec 11, 2026: The every-word pass (Dev prompt Dec 11, words)

- **Wrong now:**
  1. The party card: "A PICKS · B IS NOT THIS TIME" is gone (the card's own buttons say it). Sandbox's holiday picker has ‹ › arrows on the card, so its line reads **TAP ‹ › FOR ANOTHER HOLIDAY**. With the hint line gone the card is a little shorter (172 tall, 192 with the picker).
  2. The party lines now mean everyone: the card says **"Everyone you've met drops by over a / few minutes, each with a little gift."**, all four toasts say **"Your guests are on their way."**, and Sandbox's NOBODY CAN COME YET says **"Let a visitor in first."** Checked: a neighbor's own lines (Biscuit, the baby, boxes, painting) are picked only for that neighbor's own chat (party.js `MINE[a.who]`), so they play only when that neighbor is a guest.
  3. The Build tray's old note ("Upper floors and the four kinds of stairs" / "come in the next build part") is deleted: every one of the 8 tools has its own help, so nothing reached it. Style's empty tab says **Nothing here yet.** (Holiday tab: **Holiday clothes show up in their season.**)
  4. The Creator's chip is **CUSTOM FACE**.
  5. The crash toast ends **(send Keegan a screenshot)**.
  6. **IT'S JUST FOR LOOKS** in place of NOTHING TO DO WITH THIS YET.
- **Small polish:** 7. the Guide's Gigs & chores line; 8. the backup toast (**IMPORT A SAVE on the title screen brings it back.**); 9. the one curly apostrophe (the Creator's "Pick a home you've built."). No other curly quotes are in the game's words (the two left in style.js and visitors.js are code that straightens or reads them). 10. **Gray crewneck sweatshirt**, **Gray sweat shorts**; ids unchanged.
- **Left:** nothing. No To do or Bugs line covers this.

### Changes from the prompt

- In Bigger text the two party card lines ran a few pixels past the card at every width, so they now shrink a size there to stay inside (`SS.vtFit`). At the usual size they draw as the prompt says.
- "Grey sweat shorts" is still in the built file once, in a PixelLab art note that is never shown. The check leaves the art list out of its search.
- **Checks:** the new line, ok in code and picture modes:
  - `ok   the every-word pass (Dec 11): none of the old phrases are left in the build; the party card and the Creator's face row fit at 320 x 480 and 430 x 932, Bigger text off and on`
  - Looked at the party card at 320 × 480 and 430 × 932 with Bigger text on: everything inside the card.

## Dec 11, 2026: Party guests over Christmas and no pay for an untouched chore (Dev prompt Dec 11, party guests and chore pay)

- **Job 1, friends and family come to parties (the Dec 8 Job 7):** the party guest list (`party.js`) is now everyone she has met:
  - neighbors, once their pictures are on
  - every real person she has let in at least once whose figure draws
  - Creator people she has met
  - groups come together with their kids
  Real people come from `people.js`, so the private build's real rows join with no extra step. There are at most 8 guests, kids counted (`SS.PARTY_MAX`). If more have been met, the ones with the most hearts come first, and a group is never split. Guests arrive over a few minutes, mingle, chat and give one small holiday gift each, and 4 or more at once fire "A full house of visitors". Real and made people now draw on the map as a shrunk copy of their own figure, walking and standing (they used to share one stand-in figure). Invite over uses the same list, so it works from her first let-in visit. The party card on New Year's Eve (and later holidays) shows once she has let anyone in, and not before.
- **Their party lines:** a person's own `party` pool comes first, then their group's, then a general holiday pool in the private file (`party.christmas`, `party.newyear`, `party.any`), then the public lines. `private.example.js` has dummy pools for all of these.
- **Job 2, Done on an untouched chore:** under a third done, Done pays nothing and doesn't use up today's pay. The card says **SAVED FOR LATER**, "Come back to it any time.", with no sparkles and no praise line. The chore stays ready, its sparkle stays on, and the rake's cat doesn't jump. A third done or more pays as before (1 to 3 sparkles, 20 to 40 coins once a day).
- **Dec 8 Job 7:** built. It was listed as D20 in the Dec 8 entry's Not fixed here. No bible To do line tracks it.
- **Left:** nothing in the prompt. To see it with the real rows, run `node tools/check.js --private` once `src/private.js` is in place.
- **Checks:**
  - `ok   party guests (Dec 11 prompt, Job 1): with the neighbors' pictures off, the friend let in gets the NYE card, comes in, mingles, talks and gives a gift; Invite over; the group whole with its kids and a full house at 4; at most 8, most hearts first; nobody let in, no card` (code and pictures)
  - `ok   chore pay (Dec 11 prompt, Job 2): Done at once pays 0, says SAVED FOR LATER and keeps the sparkle; a third done is 1 sparkle; done properly the same day pays 40` (code and pictures)
  - The full run passed: `all checks passed (art: code)`, `all checks passed`, `all art checks passed` (run on the Dev branch with the later Dec 11 prompts stacked on top; the PR's own Game checks run this one alone).

### Changes from the prompt

- A real person's party lines come from their own row's `party` pool, then their group's, then the private holiday pool. The prompt named the row pool and the holiday pool. The group step is between them so a family shares its lines.
- The chores check that used to expect 1 sparkle for Done at once now expects SAVED FOR LATER.

## Dec 11, 2026: Gentler moments (Dev prompt Dec 11, gentler): knocks undone, kinder plant and charger words, the call with Mom always finishes

- **Job 1, a cat's knock is undone:** when a bored cat knocks a small thing off a table, the piece now remembers its table and spot. Tap it and its bubble opens with **PUT IT BACK** (heart icon) first, which sets it back on its old spot, or the nearest free spot on that table. The next time Life opens (a reload), every knocked piece goes back by itself, quietly. If its table was sold or deleted, or the table is full, it stays where it fell and forgets the table (PUT IT BACK says ITS TABLE IS GONE). Moving it by hand in Build clears the memory too.
- **Job 2, plants:** a full plant now takes an hour of play to get dry (was 20 minutes). Its card says **Ready for a drink** (was "Thirsty, paused") and **Could use water soon** (was "Getting thirsty"), and the water line is the card's soft color now, never rose.
- **Job 3, the charger hunt:** a wrong guess says one of the four lines from the prompt (NOT THERE stays as the title, and the dots bubble stays). None repeats until all four have shown, and a new round never starts with the line just shown. Which ones have shown is kept in the save, like the hiding spots.
- **Job 4, the call with Mom:** on a call her battery stops at 1% instead of reaching 0, so the call always plays to the end. If it ended at 1%, the phone dies right then with **JUST MADE IT**, "Her phone died right after. Charge it: tap Sarah, then Charge." The old mid-call HER PHONE DIED is gone. Starting a call on a dead phone is still refused (HER PHONE IS DEAD).
- **Save notes:** pieces can carry `knocked: { host, spot }` (the table's uid and spot it was knocked off). An old save without it loads as before. `shown.chargerMiss` lists the charger lines shown this round.
- **Left:** nothing. No To do or Bugs line covers these jobs.
- **Checks:**
  - `ok   gentler Job 1: PUT IT BACK, back by itself after a reload, and a knocked piece whose table is gone stays put` (code and pictures)
  - `ok   gentler Jobs 2 to 4: plants drink over an hour in kinder words, four charger lines without repeats, a low-battery call always finishes` (code and pictures)
  - The full run passed: `all checks passed (art: code)`, `all checks passed`, `all art checks passed`. The older plants check now waits the full hour before calling a plant thirsty.

### Changes from the prompt

- The night-time cat patrol (lived.js) knocks things off too, so those pieces also remember their table and go back the same way. The prompt only named the bored-cat knock.
- The call check starts at 1.5%, not 5%: since the fewer-repeats change (a full battery lasts about 30 minutes), a 20-second call uses about 1%, so a call started at 5% ends near 4% and never reaches the 1% stop. A call at 1.5% does, and plays to the end with JUST MADE IT and the phone at 0. A call with plenty of battery is checked to end without it.
- The plant word check reads the card's words for a winter plant (holly) at four water levels, without planting it.

## Dec 11, 2026: Sharp at zoom (spec 015): big people, pose and cat drawings, and smoothed furniture at 2× and 3×

- **The room at zoom size (part A):** once a pinch settles at 2× or 3×, the room is drawn straight into a view-sized canvas at the zoom's own resolution (the camera's transform), instead of blowing up the 1× world. Floors and walls are kept in one zoom layer (at most 1260 × 1560 at 3×, freed again at 1×). While the fingers are moving, and for a quarter second after, it's today's blown-up drawing. Depth order, tap areas, bubbles, bars and effects are where they were: the tap areas are still measured in the 1× world. `?zoomart=off` turns it all off. 1× is unchanged.
- **People standing and walking (part B):** Sarah and Keegan at 2× and 3× are their Style stack (same layers, colors, prints, face and hair), shrunk to the map figure's height × the zoom with the map shrink's method (box filter on premultiplied color, alpha over 0.5, colors snapped to the stack's own, up to 32). The scale is set from the top of the head to the feet, so the feet stand on the same point. Kept per look, view and zoom. Walk steps are the map's split scaled by the zoom; blinks close the eyes at the shrunk face. Until the Style pictures have decoded, the map picture stands in for a moment.
- **Action poses (part C):** all 51 pose zoom pictures are listed and load (`"zoom"` added to each pose's sizes in `art.json`). Drawn where the map picture goes, 1:1 at 2×, 1.5 scale with no smoothing at 3×, recolored by the same rules. Hats, the phone glow and the other things drawn over a pose are drawn over it, scaled up. The cuddle, bed pair, hugs and bath use theirs too.
- **The cats (part D):** the 98 cat zoom pictures are listed (`"zoom": true` on 46 cat entries) and draw like the poses. The stamped hats and bow have no zoom picture; beside a sharp cat the old blocky map picture looked wrong, so (the spec's Claude default) they draw the plain pose's zoom picture with the map hat or bow laid on top, scaled to the zoom.
- **Furniture, walls, floors and the rest (part E):** every piece, rug, wall, wallpaper strip, floor tile, door, window, stair, plant and yard piece is filtered after its recolor, turn and pattern. **2×: MMPX** (McGuire and Gagiu's own JavaScript, MIT license, rewritten as `engine/smooth.js` so any game can use it). **3×: Scale3x.** I compared both on the 430 × 932 build (Keegan at the stove, the cuddle on the sofa): MMPX then 1.5 scale made uneven 1-and-2-pixel steps along the counter and sink edges; Scale3x keeps them straight, so it's the 3× pick (`?smooth=mmpx3` shows the other). Tiles are filtered, then tiled. The filtered copies sit in one capped cache (16 million pixels). `?smooth=off` keeps the plain blocks.
- **Checks (part F):** a new block in `tools/check.js` at 430 × 932, ratio 3; a zoom picture block and zoom stops on the memory walk in `tools/art-check.js`. Run on the build with Dev's chores merged in (steps run with node, as `npm run check` exits at once in the cloud): last run on the build with Dev merged in at 19:00: `check.js --art=code` all 103 passed, `check.js` all 105 passed, `art-check.js` all 32 passed. The new lines:
  - `ok   sharp at zoom (spec 015 part F): at 2x and 3x the Style stack, the pose and cat zoom pictures and filtered pieces, nothing code that was a picture, taps on people, a cat, a piece and the floor land the same, quick frames at 3x` (3x walking: 2.2 ms a frame in the middle, 5.1 ms for 9 in 10; filtered copies 5.7 of their 16 million pixel cap)
  - `ok   the zoom pictures (spec 015): 51 pose and 98 cat zoom pictures listed, decoded, part maps, twice the map size`
  - `ok   memory (Job 2): lazy loading, every cache under its pixel limit through the home, catalog, Style, cooking and the street` (now with 2x and 3x stops on every floor)
- **Played on the 430 × 932 build** (and 375 × 667, 320 × 480) by setting each scene up and looking at 1×, 2× and 3×: Sarah standing and walking (her shirt print readable at 3×), Keegan stirring at the stove, the two of them cuddled up on the sofa, a hug, Louie and Ralph walking, loafing, sitting and in a box, in party hats, Santa hats and Ralph's bow, a party evening and the yard. No errors. The furniture's noisy pictures (the coffee maker, the stove front) stay blocky at 3×: a filter can't add detail that isn't drawn; that's the January redraw. Not tried: real pinching on a phone (the checks set the zoom directly), so how the switch from blown-up to sharp feels when the fingers lift is for the phone test.
- **Also fixed:** the touch-only check (back to the home from every screen) took the gig banner, one tap area that does nothing, for a way out when the words over it said "back" or "done" (Dev's new gig asks), and tapped it forever, about 1 run in 4. It now skips do-nothing tap areas; with an ask forced to say "back", the old check fails and the new one passes. The saves check read the book back while the game was playing again, so a cat could earn a new moment (Ralph in the kitchen) first and fail it about 1 time in 3; moments earned after the backup are now left out of the comparison. The outfits check drew Sarah twice with the real clock and compared the two, so a blink on one of them failed it now and then (CI on the PR). Both drawings now use one fixed time.
- **Left:** the stamped-hat cats could get zoom pictures of their own (spec, Later). The furniture redraw is January's To do.

### Changes from the spec

- 98 cat zoom pictures are in the repo, not 100 (part D1 and the art check's 151): `louie-party-green-walk`, `ralph-party-pink-walk` and the hatted and bowed `box`, `flop` and `curl` have none, as part D3 says. The art check expects 51 and 98.
- The stamped-hat cats use the part D3 default (plain zoom picture with the map hat on top), not the map picture.
- 3× uses Scale3x, not MMPX then 1.5 (part E2 allows either; see above).
- The code-drawn pieces are filtered too, not only pictures, so a code piece beside a filtered picture doesn't look blockier. Steam, glows, sparkles, lights and the sky are not filtered; an effect painted into a piece's own sprite (a lit lamp's shade) is.
- Party guests and visitors (the neighbors) are one PixelLab figure picture each, not Style layers, and have no bigger drawing, so at zoom they keep today's blown-up map picture (not filtered either: the filter is for furniture). Say if they look out of place beside Sarah and Keegan; the MMPX filter could go on them too.

## Dec 11, 2026: A laundry basket in the starting home (Keegan's answer to the fewer-repeats question)

- **Built:** the starting home has a laundry basket on floor 2, in the bathroom beside the tub (home.js). Keegan picked this on Dec 11 (option A). Fold laundry now has its spot from the first day, and the charger has all 11 hiding places in the starting home. Old saves keep their own homes and get no basket.
- **Check:** the fewer-repeats charger check now expects all 11 spots and Fold laundry's spot in the starting home, without setting a basket down.
- **Left:** nothing. No bible To do line closes.
- **Checks:**
  - `sync-shared.js check`: passed. `sound-check.js`: passed. `build.js`: built. `art-check.js`: all art checks passed.
  - `check.js --art=code`: all checks passed (102). `check.js` with pictures: all checks passed (104).
  - repeats Job 2: the starting home has all 11 charger spots (its laundry basket too, and Fold laundry's spot), 11 hunts never repeat one, and a full battery lasts about 30 minutes of scrolling

## Dec 11, 2026: Fewer repeats: gig briefs and the charger hunt (Dev prompt Dec 11, Jobs 1 and 2)

- **Job 1, more gig briefs, no ask twice in a week:** `GENERAL_GIGS` (people.js) is now the 18 briefs from the prompt: the 3 from before and the 15 drafts, word for word. All their floors, papers and likes are ones the game has, so nothing was swapped. Each real or made person asks for 3 of the 18, chosen from their id alone with a stable hash, so the same person always asks for the same things, in the private build too. `findGigs` keeps each offered ask with the time it was shown (`S.shown.asks`). At the desk and on a visit, it skips any ask shown in the last 7 days. When nothing else is left, the oldest shown comes back. The desk never offers one ask twice at once. Asks older than a month are dropped from the save. Pay, likes, hand-in and hearts are unchanged.
  - Deviation: the 18 fall into 6 fixed sets of 3 (briefs n, n+6, n+12), and the hash picks a set. The prompt asks that two people met close together don't share a brief where it can be avoided. But a choice made from the id alone can't know who was met when. With fixed sets, two people share briefs only 1 time in 6 (a free pick of 3 would share at least one about 4 times in 10). The 7-day rule keeps a shared ask from coming up twice in a week anyway.
  - The check's 14 days: a desk visit and a visit gig a day make 4 offers a day, 28 a week, from 26 different asks (18 general plus the 8 neighbor briefs). So by the end of a week, the fallback must bring back the oldest. The check allows a repeat only when no unshown ask was left for that pick.
- **Job 2, the charger:** a full battery lasts about 30 minutes of scrolling (`DRAIN = 1 / (30 * 60)`); charging is unchanged. 8 more hiding spots (fridge, laundry basket, tub, desk, bookshelf, wardrobe as her coat pocket, TV, Louie), each only where the home has that piece, with question marks and the found line as before. Picks don't repeat until every spot the home has was used, and a new round never opens on the spot the last one ended.
  - The starting home had no laundry basket, so it had 10 spots, not 11. Keegan added one (next entry above).
  - Older checks updated for the new spots and battery: the call drains like 30-minute scrolling; the hunt's question marks cover all the spots the home has; the stove (not the desk or the fridge, both spots now) stands in as a place that isn't one.
- **Left:** the laundry basket question, answered and built in the entry above. No bible To do line closes.
- **Checks:**
  - `sync-shared.js check`: passed. `sound-check.js`: passed. `build.js`: built. `art-check.js`: all art checks passed.
  - `check.js --art=code`: 100 passed, `check.js` with pictures: 102 passed. Each had 3 problems, all in two older checks that still assumed the 3 old hiding spots (spec 006's question marks and wrong guess, and the Nov 26 playtest's "the fridge isn't a guess"). Those were updated, and both blocks pass on their own in both modes.
  - The lines for this work, ok in both modes:
    - repeats Job 1: 18 general briefs, 3 each by id, 14 days of a desk visit and a visit gig with no ask twice in 7 days while others are left, the same 3 after a reload
    - repeats Job 2: the starting home has 10 charger spots and a laundry basket makes 11, 11 hunts never repeat one, and a full battery lasts about 30 minutes of scrolling

## Dec 11, 2026: Fixes from the minigame review (Dev prompt Dec 11, Jobs 1 to 7)

- **Job 1, chores on her first day:** confirmed the cause. `SS.choreReady` stamped `choreStart` the first time it was asked and counted every chore as last done `every − 1` days before that, so nothing was ready for a day. Now a new save marks the daily chores (Water, Dishes) and one in-season yard chore (the season's own first: Shovel snow in winter, Rake in fall) ready from the first open. After that the timing is the same. Old saves keep their stamp and get no list.
- **Job 2, winter seeds:** in winter the all-year seed cards say GREENHOUSE OR POT in place of the price, and sort after the winter seeds. Dropping one on an outdoor bed shows "That one needs the greenhouse or a pot in winter." and the card stays in the tray. Planting in the greenhouse or a pot works as before.
- **Job 3, the chore scenes follow the season:** the chore yard uses the season's ground: snow in winter (Shovel's snow), with snow along the fence foot, and fallen leaves in fall. In winter, Water waters what is actually growing (her greenhouse and potted plants, in their pots on the snow), never the resting beds. With nothing growing, Water's sparkle doesn't show. Mow and Weed stay out of season. Rake keeps its fall look.
- **Job 4, snow on the beds and the yard:** in winter the yard's lawn is drawn in the street's snow colour. It is drawn on its own layer behind the home, so the light tint doesn't turn it tan at dusk. Soil and gravel tiles show the snow with a speck. Outdoor beds, planters and the like get a snow cap on their soil, and resting plants sit under it as a small snowy mound. The greenhouse, anything in a room and anything standing in a sheltered piece stay clear. June has no snow.
  - Deviation: the cap is found from each picture's own soil (its top face, by shape and colour) and painted snow-white, not drawn as a separate code shape. A drawn shape didn't line up with the five garden pictures at all four turns.
- **Job 5, the camera photo's black sky:** the cause was `SS.snap` (the live camera's shot), not `G.renderShot`, which already drew the sky. The photo now draws the sky by the clock under the home, cropped to the frame, as the viewfinder shows. The Guide's pictures (`renderShot`) were checked and were already right.
- **Job 6, the tub through the wall:** two causes. The tub's pictures carried a one-tile `shift` from Dec 6, made for the old pictures; the pictures redrawn in PR #484 already run along the tub's tiles, so the shift pushed it over the wall. The shift is gone (art list note updated). Also, any floor piece standing against a front wall (one between it and the camera) is now clipped at that wall's outside face, so no picture hangs over the bricks at any turn.
- **Job 7, cooking shows the food:** the stack steps draw `plate-clean` at 2x, or `cast-iron-pan` for nachos, beef and the sloppy joe skillet. The marker that swings is the next ingredient's picture, in the order the dish lists them. Each drop leaves it on the plate, and the pile carries across the dish's stack steps; the last step ends on the plated dish as before. Keegan's prop follows his line: the box grater stands centred on his board for grating; the mixing bowl for mixing, stirring and whisking, and the saucepan for warming, the sauce, the rice and melting, both on the counter left of his board with the board empty; toast with the knife for buttering; otherwise the knife. The three props landed from the art thread on Dec 11 (box-grater, mixing-bowl-whisk, saucepan in the art list, approved). They don't count toward `SS.cookArtOn()`, and a line keeps the knife if its prop's picture isn't in.
  - Deviation: the ingredients stack at 1x on the 2x plate. At 2x each is about 60 px and six of them cover the scene.
- **Left:** nothing from this prompt. Waiting for the money pacing review, as the prompt says: Done at 0% still pays 20 coins, parties say "Nobody can come yet" all Christmas week, and the stack game is the same for Fill, Roll and Plate.
- **Checks** (`npm run check` in `src/`, its steps run one by one):
  - `sync-shared.js check`: passed. `sound-check.js`: passed. `build.js`: built.
  - `check.js` with pictures: all checks passed (102). `art-check.js`: all art checks passed.
  - `check.js --art=code`: 99 passed and 1 failed once: the older saves check (bug round I28, I29) said "the backup did not bring back book". It passed 6 times out of 6 on its own afterwards, 4 of them run side by side, so it looks like a timing race in that check, not this work. Left as it is.
  - The lines for this work, ok in both modes:
    - minigames Job 1: a new Life save on Dec 25, Dishes ready at the sink on floor 1 and Shovel snow in the yard
    - minigames Job 2: in winter the all-year seeds say GREENHOUSE OR POT, after the winter seeds, and one dropped outside says so and stays in the tray
    - minigames Job 3: the chore yard follows the season: snow in winter, Water only for what grows, leaves in fall
    - minigames Job 4: winter snow on outdoor beds and planters, the yard lawn and soil the street's snow color morning, dusk and night, clear under a roof, resting plants under snow, gone in June
    - minigames Job 5: the camera photo and the Guide pictures show the sky and the neighborhood behind the home, not black
    - minigames Job 6: no piece of the starting home draws past a wall it stands against, on every floor at all four turns; the tub lines up with its tiles
    - minigames Job 7: every dish's stack steps draw only pictures (the plate or its pan, the ingredients dropped in order and carried across steps, the next one swinging); Keegan's prop follows his line, the knife until a prop is in

## Dec 11, 2026: Holidays open on their things, and midnight on New Year's Eve (dates prompt, Jobs 2 and 3)

- **Job 2, open on the floor with the day's things:** the first open of a day with a holiday's dressing out, or Christmas gifts from the tree waiting, opens on the floor holding them, at 1x, centred on the tree (or the first gift) or on the middle of the dressing. After that first open, the home opens as before. It is kept once a day in the save. This takes over first-20-minutes Job 4's Christmas-morning opening.
- **Job 3, midnight on New Year's Eve:**
  1. The streamers and cider stay up until 6 AM on Jan 1, then go as before.
  2. At 12:00 AM Jan 1 with the game open on the home: the toast HAPPY NEW YEAR, "Here's to another year together." (the Designer's draft), and the Fourth of July fireworks over the street from 12:00 to 12:30 AM. In the same room, Sarah and Keegan hug (a kiss where kisses are on); otherwise they cheer. Once a year.
  3. The `nye` moment fires only for the midnight moment (open between 11:59 PM and 12:30 AM). Old saves that have it keep it.
- **Left:** nothing from these two jobs. No bible To do line closes.
- **Checks:**
  - `sync-shared.js check`: passed. `sound-check.js`: passed. `build.js`: built.
  - `check.js --art=code`: all checks passed (93). `check.js` with pictures: all checks passed (95). `art-check.js`: all art checks passed.
  - The lines for this work, ok in both modes:
    - dates Job 2: on Christmas Eve, Christmas night and New Year's Eve the first open is on the floor with the day's things, centred; the next opens as always
    - dates Job 3: midnight on New Year's Eve brings the toast, fireworks and a hug or a cheer; the streamers stay till 6 AM; nye only for midnight

## Dec 11, 2026: The first 20 minutes as Sarah (Dev prompt Dec 11, Jobs 1 to 8) and the lost Christmas note (dates prompt, Job 1)

- **Job 1, "SOMETHING WENT WRONG" when the first friend knocked:** confirmed the Designer's cause. On the phone a picture decodes the first time it's drawn, and while a head was still decoding `headBoxId` read its size (null) and threw. It now returns nothing until the picture is ready, and caches no box until then. Every caller copes: the knock bubble and face draw an empty box for that frame, Style and the Creator wait, and no code face shows for a moment. The visitor's head, body, face, hair and clothes start decoding 15 seconds before a knock.
  - The search for other unguarded reads: `A.size(...)` was read with no check in `headBox` and `headBoxId` (fixed). The others (`pixart.js` the body stack, the clothes icon, `artRowFigure`, the cats, `featureTop`) are only reached once their picture has decoded, so they're safe. `A.anchor` reads the art list, not the picture, so it's never null for a listed picture.
- **Job 2, the note gift behind the front wall:** the note gift goes first, on the floor tile seen best from the view the home opens with: no wall between it and the camera, no tall piece in front, the side in front of the tree preferred. The other two take the next best tiles. If none is free, it goes beside Sarah. The note that waits after Christmas uses the same spots. A gift's tap area is now 16 × 16.
- **Job 3, the title:** on the first open (no save yet) the cursor starts on LIFE. Each mode has its grey line under it (the Designer's drafts). At 320 × 480 only the row under the cursor shows its line. In Sandbox from Dec 25 to Jan 6, with the note not yet found, one toast says the gifts are waiting in Life (once).
- **Job 4, the opening moment:** toasts take turns (a short line of up to 3, no repeats). MERRY CHRISTMAS stays 6.5 seconds, sits under the top bar, and a tap closes it. The memory book's toast and the first-time tips wait until it's done. On Christmas morning, with a gift unopened, Life opens on the tree's floor, centred on the tree.
- **Job 5, the catalog and the gig:** in Life with the tray closed, the bar's right side is a **+ CATALOG** button, in place of "TAP TO WALK". The Home tip reads the Designer's draft. A gig opens with the tray up and the room centred (the cause: those lines had ended up inside a comment). The hint line says DRAG A PIECE INTO THE ROOM, and BUILD is greyed with "Building waits until the gig is done."
- **Job 6, Turn:** every turn re-centres the home at 1x. Zoomed in, it keeps whatever was in the middle of the view.
- **Job 7, visitor speech:** the box shows 4 lines a page, one speaker per page, breaking at the end of a sentence when a page is full, with a blinking ▼ while more is waiting.
- **Job 8, the small things:**
  1. Tips keep clear of what they point at: the open action menu, Sarah's figure in Style and the catalog's tabs.
  2. The needs card sits beside the action menu without covering it.
  3. With something new in the memory book, it opens on the chapter and page of the newest moment.
  4. The Guide's Life picture shows the top bar (day, time and coins) and the home under it, not the backdrop.
  5. A drop where a piece can't go says CAN'T GO THERE with the reason, at once even while a holiday toast is up, and the card stays in the tray.
  6. The code glasses on picture figures of real and made people move with that head, onto the eyes (the placeholder friend's sat on her brow), in the portrait, the knock bubble and the visitor scene.
  7. The menu button keeps one place on the right rail: it's at the top of the bottom group now, with Group and Yard under it, and the rail no longer moves down when an action is lined up.
- **Dates Job 1, the lost Christmas note:** the gifts were placed as the day's dressing, so the next day took them away, the note with them, and a flag stopped it coming back. A gift from the tree now has no day key and stays until she opens it. The note's return looks for the note itself, not the flag, so a save that lost it gets it back on its next open. Plain gifts still unopened after Jan 6 go quietly; the note gift never does. A second Christmas doesn't add a second note gift while the first still waits.
- **Found by the full checks and fixed:** a party's start and a fresh open no longer wait behind older toasts in the new toast line. The Build tool's answers (CAN'T GO THERE and the rest) show at once. A gift is never placed where it's shut in: every gift on that floor must still be reachable. The turning check now reads the middle of what's on screen, not the camera point, and the title check expects LIFE for a new save (Job 3).
- **Changes from the prompts:** "TAP TO WALK" is gone from Life's bar (+ CATALOG takes its place). The menu button moved above Group and Yard rather than staying last. The rail starts at the same height when an action is lined up, since her action icons are at the left.
- **Left:** dates Jobs 2 and 3 come next, in their own PR. The real iPhone test is Dec 20 to 22. Money pacing was not in this prompt. No bible To do line closes.
- **Checks:**
  - `sync-shared.js check`: passed. `sound-check.js`: passed. `build.js`: built.
  - `check.js --art=code`: all checks passed (91). `check.js` with pictures: all checks passed (93). `art-check.js`: all art checks passed.
  - The full runs first failed one older check (the Dec 9 sweep looked for TAP TO WALK on Life's tray); it now looks for + CATALOG and passes in both modes.
  - The lines for this work, ok in both modes (Job 1's runs with pictures only, as it's about pictures decoding):
    - the first 20 minutes, Job 1: the knock, Style and the Creator with pictures decoding lazily, no page error
    - the first 20 minutes, Job 2: Dec 25 9:30 on a new Life save, the note gift in sight and one tap opens its menu
    - the first 20 minutes, Job 6: four turns on every floor, the home inside the view each time
    - the first 20 minutes, Job 7: at 320 x 480 the longest story line wraps inside the dialog box
    - dates Job 1: the note gift waits from Dec 25 through Dec 26, Dec 31 and Jan 10, files the note, and comes back to an old save
    - the first 20 minutes walk-through, decoding lazily: title, Christmas morning, the note into the book, the friend, the gig handed in
    - the post-switch sweep (Dec 9): a knock waits while she's mid-something (B 29), near taps pick the cat, person or piece (F 89), Bigger text stays in the gig and challenge cards (F 90), the reminder follows ?date= (G 97), the yard opens at the home's 1x, 2x or 3x (F 83)

## Dec 11, 2026: The eight chores in pictures, and no code flash when cooking or a chore opens (Dev prompt Dec 10, Jobs 1 and 2)

- **Job 1, the chores in pictures:** all eight chores now draw with the 29 PixelLab chore pieces in `assets/pixellab/minigames/`: the mower (it faces the way you drag), weeds and pulled weeds, the watering can, the rake and the four leaf colors with the leaf pile, the snow shovel and snow piles, the sink with dirty and clean plates, the sponge and suds, the vacuum and dust bunnies, the laundry basket and the four clothes, flat and folded (with a half-fold frame in between). The pieces are listed in `art.json` with their anchors (bottom centre) and switch on as a set: a chore shows in pictures only when every piece it uses is there.
- Sizes: tools, leaves, dust and weeds at 1x; the leaf pile and snow piles grow from 1x to 2x as you work; the sink, plates and laundry at 2x; folded clothes stack at 1x.
- **Job 2, no code flash:** cooking and the chores no longer check "is this picture decoded?" (which was false for a moment on the phone, so the code drawing showed first). They check "is this picture there?" (`StudioArt.avail` in `engine/art.js`), then warm what they need: a chore its pieces when it opens, a recipe its dish, its neighbours' dishes, its steps' pictures and the board and knife.
- **Changes from the prompt:**
  - The basket is `chore-basket`, not `laundry-basket`: a furniture picture already had that name, and the build found the furniture one first (14 × 15, the wrong picture). The files and recipe were renamed; the recipe notes it.
  - `plate-stack` is listed but not drawn: the rinsed plates stack as `plate-clean` pictures one by one, so the stack grows as you wash.
  - The small chore icons in headers and lists stay in code (not in the prompt's piece list).
- **Left:** the real iPhone test (Dec 20 to 22). No bible To do line closes with this prompt.
- **Checks** (run step by step: `npm run check` stops at once in the cloud container, a known exit 216, so its steps were run one by one):
  - `sync-shared check`: Shared copies match their sources. `sound-check`: ok. `build`: ok.
  - `check.js --art=code`: all checks passed (art: code), 86 lines, including "ok chores (spec 005 D): in code with ?art=code, all eight played to the end with one thumb at 375 and 320…".
  - `check.js` (pictures): all checks passed, 87 lines, including "ok chores (spec 005 D): in pictures, none drawn in code, all eight played to the end…" and "ok no code flash (Dec 10 Job 2): lazy decoding, three recipes and every step, all eight chores, never a frame in code".
  - `art-check.js`: all art checks passed, including "ok the chores in pictures (Dec 10 Job 1): 29 pieces listed, decoded, anchored bottom centre, each drawn in its chore, none in code".

## Dec 11, 2026: Glasses, boots and caps fitted in Style, a steady background when zooming, no more frozen game after one error, the wand toward the cat (Keegan's bugs); a solo sleep picture asked for

- **Glasses:** on Keegan's picture head the glasses sat 4 px right and 2 px low at Style size, over his cheeks. On Sarah's they sat 3 px high, over her brows. They're still drawn in code, and are now moved onto each picture head's own eyes, front and side (sunglasses too). Hoops, the claw clip and shirt prints don't move.
- **Boots under trousers** (Keegan's bug): the rain boots' tops poked out beside his jeans in Style. Shoes are now cut off above where the trouser leg ends, measured per column from the bottoms picture, so nothing sticks out beside the legs or between them. Under a cuff they still show. Checked with rain boots, suede boots and high-tops under every trouser picture (jeans, cuffed jeans, wide trousers, overalls, joggers, leggings, chinos), front, side and back, on both of them. Shorts and skirts are unchanged. The jeans picture's few light pixels at Keegan's toes from the front were there before and are unchanged.
- **Keegan's caps from the front** (Keegan's bug: "hats are too big for my head"; his pick "Shrink to fit"): his front Style cap pictures are drawn taller than his picture head, so the brim covered his eyes. From the side and back they fit, and Sarah's fit. The four caps (black, pink, cream, green corduroy) are now squashed to 80% of their height from the front, top kept, so the brim sits above his eyes. The hair under the cap is hidden to the new brim line. A few stitch lines lose a pixel. The beanie fits and is unchanged.
- **The black cap's brim** (Keegan's pick "Recolor in code"): its Style pictures drew the brim bright neon green, and the part map left it fixed, so it never took a color. Those pixels now take the swatch's brim color (dark green, dark pink or brown) with their shading kept, on both of them and on the Style card.
- **The background jumped when zooming** (Keegan's bug): the houses and towers behind the home took their heights from one run of seeded numbers, and the far towers' windows drew from the same run. How many windows there are can change by one with the zoom's rounding, so every building after that got a new height at each zoom step. The heights and each building's windows now have their own seeds: across zooms from 1x to 3x the house heights went from 18 different sets to one.
- **The game froze for good after leaving Style** (Keegan's bug: HOME, then PUT BACK, on his phone). Not found yet: with the same steps, his outfit, 60 coins and the clock after midnight, it never froze in the checks' browser (Chrome's engine; his phone is Safari's). What is fixed is why one error froze everything: the game asked for its next frame at the very end of each frame, so a single error anywhere in a frame stopped the game for good. Now every frame is guarded and the next one always comes. If an error happens, a toast says SOMETHING WENT WRONG with the message, and the details are kept in the browser's storage (`ss.lastError`). Left: Keegan screenshots that toast if it shows, and the Developer fixes the error it names.
- **The feather wand points at the cat** (Keegan's bug): playing with a cat drew the wand up and to the right of her whichever side the cat was on. Now it reaches from her hand toward the cat, about 18 px long, the stick swishing across and the feather bobbing on its string just over the cat. Checked with the cat on all four sides.
- **Asleep in bed alone** is still the old code figure: the code head on the pillow and code covers. It's the last thing Sarah and Keegan show in code. `pose-sleep` shows a figure lying on top of the bed, not under the covers, so it can't stand in. Keegan picked asking the art thread for a picture: `handoffs/sarahs-sim-art-request-2026-12-11-solo-sleep.md` (`pose-bed-solo`, matching `pose-bed-pair`). Left: wire it into `drawLie` once it lands.

## Dec 10, 2026: Walking about a third faster (Keegan: walking felt very slow)

- Sarah, Keegan and visitors walk 3 tiles a second (was 2.2), Louie 1.9 (was 1.4) and Ralph 1.35 (was 1.0), so Ralph is still the slow one. Party guests and the dog are up by the same share.
- The legs step by distance walked, so the steps quicken with the speed and nobody slides.
- No spec or bible sets a walking speed. Say if it's now too fast; it's one number.

## Dec 10, 2026: Bug fixes from Keegan's Style screenshots (chest lines, a shirt when sitting, the hoodie under a coat)

- **Lines from Keegan's nipples (Style, no top):** in his body picture's part map, the nipples and the crease under the pecs were marked as body hair, so they took his dark hair color and drew dark lines across his chest. Those 29 pixels are skin again (`keegan-body.style.front.parts.png`); the crease now shows as a soft skin shadow. His chest hair is unchanged. The small in-room picture was fine.
- **A shirt when he sits with no top on:** the sitting, computer, game and other action pose pictures colored his top as the grey undershirt when he wore nothing on top. With no top, coat or dress, Keegan's top in a pose is now his skin, as in Style (`pixart.js` wearColors).
- **The hoodie peeking under Sarah's arms in a long coat:** the sleeve trim under a long-sleeved coat only cleared what stuck out past the coat's sides. It now also clears the top in the coat's own gaps under the arms, between a sleeve and the coat's side. A gap near the middle (an open front) still shows the top.
- **The hood didn't show over the coat's collar:** a hood now lies over a coat at the back. The hood's outline is marked by hand in the art list (`"hood"` on `lilac-hoodie`, its Sarah and Keegan back pictures), and the top is drawn again over the coat, clipped to it. Left: other hooded tops (the kid's hoodie) have no hood marked yet, so they draw as before; the in-room pictures are too small to need it.
- Checked by drawing Sarah and Keegan in the lilac hoodie under the long wool coat (back and front) and Keegan shirtless sitting, at the computer and with the game controller, in the built game.

## Dec 10, 2026: Bug fix, a white line under Louie's feet when he walks (Keegan)

- **The bug:** one frame of Louie's PixelLab walk (`louie-walk.side.f1.png`) had a stray full-width off-white line on its bottom row, left over from the shrink. It showed once per step cycle, so a white line flickered under him now and then.
- **The fix:** that one row is cleared in the picture and its part map. The green party-hat walk (birthdays) had the same flaw on frame 4 and is fixed the same way. Both recipes note the hand fix. No other pixels changed.
- I swept every cat, person and neighbor picture for a full-width line on its edge rows; the others flagged are wide poses (the bed pair, hugs) whose bottom rows are real feet and bedding, not strays.

## Dec 10, 2026: Bug fix, the rowhouses behind the home overlapped (Keegan's phone screenshot)

- **The bug:** the two rows of rowhouses across the back streets both ran through the back corner, and the left row was drawn after the right one, so far houses painted over nearer ones in a jumble.
- **The fix (`sky.js`):** the rows now meet in one corner block (windows on both its fronts), and every block is drawn back to front, so no house covers one in front of it. Nothing else about the neighborhood changed: same sizes, heights, colors and windows.
- Checked by drawing the neighborhood zoomed out at day and night, before and after. No spec or bible change.

## Dec 10, 2026: Free try-on, a bigger Style screen, roomier cards, the sky, the memory book's hint and small fixes (Dev prompt Dec 10, `handoffs/sarahs-sim-dev-prompt-2026-12-10-try-on-and-ux-fixes.md`)

Tested in desktop Chromium at 430 × 932 (ratio 3), 375 × 667 and 320 × 480, by tap. I haven't tested on a real iPhone; that's for Keegan's phone. Sharp words (Job 10) is built but ships **off** (see below).

### First: the flaky check

- The "post-switch sweep (Dec 9)" block failed now and then on its own. Two causes, both in the check, not the game:
  - **F 89:** the near-tap test only knew a piece drawn in front of the tap. When a cat or person walked in front, it called the tap wrong. It now counts a cat or person in front too.
  - **F 90:** a word said twice while it waited (a toast drawn on two frames) counted as two words overlapping. It now counts each word once.

### Job 1: free try-on in Life (spec 002 part B)

- In Life, tapping a piece she doesn't own puts it on at once, free, and it never goes into her wardrobe. Its card keeps its price tag. She can try on pieces she can't afford.
- Taking it off, or swapping it for another, is free.
- Leaving Style with tried-on pieces still worn (HOME, BACK, the menu, or picking another person) asks **KEEP THESE?** with their names and total ("3 pieces · 330 coins"):
  - **Keep all** buys them.
  - **Put back** takes them off and puts back what was worn in those spots before.
- If she can't afford them all, the card says how many coins she has and offers **Put back** and **Keep what I can**. That keeps pieces in the order she tried them on, while her coins last; the rest go back.
- A piece she owns never costs again. Sandbox and gigs have no prices, as before.
- An outfit favorite with pieces she doesn't own goes on as a try-on in Style and asks the same question on leaving. Outside Style it still asks first, as before.
- If the game closes mid try-on, it reopens in what she wore before. Nothing tried on is kept or paid for.
- New check (6az). The old checks for Life prices, the map outfit and favorites now follow the try-on rule.

### Job 2: Bigger text stays inside the tray tabs

- HOME, STYLE and BUILD, the tray chips, the floor numbers, CUT, TURN, GROUP, YARD and the book's tabs now fit their words to their chip in Bigger text (squeezed a little, never spilling).

### Job 3: undo and redo

- Undo and redo keep their full cream card at all times; only the arrow dims (soft ink) when there's nothing to undo or redo.

### Job 4: tips never cover what they point at

- A tip now tries above its target, then below, then wherever it covers the fewest buttons, and never covers its target or anything its words name:
  - the menu button and the hint line on the home;
  - PAINT on a piece;
  - the › arrow in Style;
  - the reward ribbon in the book.
- The tip's little pointer counts too.

### Job 5: bigger touch areas

- **Right column:**
  - Every button is now 30 game px wide.
  - The gaps between buttons are shared out, so there are no dead spots.
  - The menu button reaches at least 26 px tall.
- **Other buttons:**
  - Find Sarah is now 21 × 22.
  - The search button is 25 × 15.
  - The page arrows in the furniture tray and in Style are now 24 to 32 × 14.
- A tap that misses every button still goes to the nearest small button within 24 × 24 game px (was 32 screen px, about 19 game px on her phone).
- Two fixes to that fallback, found by the "everything by tap" check:
  - a button already 24 px or bigger is still found under a screen-wide card;
  - a near miss never reaches past a card's cover to what's under it. In Style at 2×, a near miss by SAVE AND LEAVE could turn Sarah.
- The Creator's "WHERE DO THEY LIVE?" card: a tap outside it now does what B does (No home yet). Before, the only tap way out was reaching past the card to the menu button.

### Job 6: the home opens centered

- The cause was the camera remembered from older sessions, not a new home. At 1×, opening the home, changing floors and coming back from Style now center on the lit floor.

### Job 7: Style at 2× on tall phones (mockup `style-2x-v1`)

- When the person fits at twice the size between the top bar and the tray (her iPhone 15 Pro Max), Style draws them, the mirror and the rug at 2×. Smaller phones keep 1×.
- Code-drawn and picture people switch at the same screen size, so a phone never shows one at 2× and the other at 1×.
- Taps on her clothes still open that piece's colors. The Style camera keeps the same 2× picture the screen shows.

### Job 8: roomier tray cards, 12 a page (mockup `tray-cards-v1`)

- On a tall phone the furniture tray is 175 px tall with 12 cards a page:
  - 4 across, 3 down, each 39 px tall;
  - a bigger picture, the price under it, and up to 4 color dots.
- On smaller phones the tray stays 110 px with the old cards.
- The yard tab uses the same cards. Dragging a card from the bottom row into the room still works.

### Job 9: the sky by the clock and the neighborhood (mockup `sky-v3`)

- Behind the home, the sky follows the clock:
  - day: light blue;
  - dusk: violet and peach, about 6:15 to 8:15 AM and 3:45 to 7:15 PM;
  - night: the old dark backdrop.
- Each changes into the next over about 30 minutes, with no jump.
- Around the lot:
  - the ground runs 16 tiles past it, with tile lines on the lot's own plane at every zoom and turn;
  - streets with curbs, close rowhouses, far towers, and a street lamp that glows at dusk and night.
- In winter the ground and the lot's lawn are snow.
- The hint line under the home switches to light ink at night so it stays readable.
- New file `sky.js`.

### Job 11: the memory book, found first, then a hint (spec 007 part B, mockup `book-hint-v1`)

- A chapter shows only the moments she has found, in the order she found them, two to a page. The dotted "???" frames are gone.
- After them comes one **NEXT TO FIND** card: dotted paper, a small heart, the hint in handwriting, a thin rule, and "N more cat moments to find".
  - If it doesn't fit under the last moment, it goes on its own page.
  - On day one a chapter opens to just the card, under the reward ribbon.
  - A full chapter has no card. Notes never get one.
- The page count counts only real pages. Tapping a pop card opens the page its moment is on.
- **Which moment:** the first one in the table that isn't found and can happen now. It skips:
  - holidays out of season;
  - visits before anyone has knocked. In Sandbox nobody knocks, so it also skips First visitor.
- New check (6bd) at all three sizes.

**The hints (Claude default, for Keegan to read on the phone):**

**The cats**

| Moment | Hint |
| --- | --- |
| Louie naps on the new piece | Louie loves a new piece. Try one where he naps. |
| Louie perches on the tub | Louie likes to keep watch over a long soak. |
| Louie chats for a treat | Louie has a lot to say. Maybe he wants a snack. |
| Ralph sprawls on his toys | Ralph has a soft spot for his toys. |
| Ralph turns up while Keegan cooks | Ralph never misses dinner being made. |
| Ralph steals Louie's warm spot | Ralph has his eye on Louie's warm spot. |
| Ralph slowly leaves the vacuum | Ralph has opinions about cleaning day. |
| The feather wand, first time | Ralph would love a game. Something with feathers? |
| Ralph in his red bowtie | Ralph would look so dapper dressed up. |
| Both cats asleep together | Now and then both cats nap at the same time. |

**Garden**

| Moment | Hint |
| --- | --- |
| First seed planted | Every garden starts small. Plant something. |
| First sprout | A seed needs water and a little time. |
| First bloom | Flowers take a while. Keep them watered. |
| First harvest | Something you grow will be ready to pick. |
| A full garden bed | Fill every spot in one garden bed. |
| A houseplant grows up | Houseplants grow best somewhere warm inside. |
| The greenhouse goes up | A glass house for the plants would be lovely. |
| Snow on the beds | Leave a garden bed out under winter skies. |
| A pumpkin grown in fall | Something orange grows well in the fall. |
| Plants from all four seasons | Grow something in every season of the year. |

**Kitchen**

| Moment | Hint |
| --- | --- |
| Cooking together, first time | Make dinner together sometime. |
| Bean burritos | Something warm, wrapped up with beans. |
| Spaghetti and meatballs | A red-sauce classic, twirled on a fork. |
| Eggs on toast | An easy breakfast, sunny side up. |
| Beef and broccolini | Something green and something seared. |
| Chicken nachos | A cheesy plate to share. |
| Breakfast sandwiches | Breakfast you can hold in one hand. |
| Meatball subs | A big sandwich, saucy and warm. |
| Ravioli with chicken sausage | Little pasta pillows for dinner. |
| Chorizo breakfast tacos | A spicy start to the morning. |
| Shawarma chicken rigatoni alfredo | A creamy pasta with a spiced twist. |
| Fried chicken sandwiches | Something crispy on a bun. |
| Elote cups | Street corn, served in a cup. |
| Chicken pot pie | Comfort food under a golden crust. |
| Chili and cornbread | A warm pot of something, with bread on the side. |
| Lasagna soup | A favorite pasta, made into a soup. |
| Sloppy joe potato skillet | A messy classic, all in one pan. |
| Japanese curry | A thick, warming curry over rice. |
| Marry me chicken pasta | A pasta so good it comes with a proposal. |
| Butter chicken | Something creamy, golden and buttery. |

**Holidays**

| Moment | Hint |
| --- | --- |
| First snow | Once winter starts, watch the windows. |
| The Christmas tree, trimmed | A Christmas tree looks bare without its trimmings. |
| Christmas morning | Open the game on Christmas morning. |
| New Year's Eve | Stay up for midnight on New Year's Eve. |
| Valentine's Day | Something sweet happens on Feb 14. |
| Spring's first warm day | The first warm day comes with spring. |
| Fourth of July | Look outside on the Fourth of July, after dark. |
| Halloween costumes | On Halloween, you both need costumes. |
| Thanksgiving dinner | Come home for Thanksgiving dinner. |
| Sarah's birthday | Your birthday is Aug 31. Stop by that day! |
| Keegan's birthday | Keegan's birthday is Mar 17. |
| A whole year of holidays | Find every holiday in one year. |

**Home**

| Moment | Hint |
| --- | --- |
| First room finished | Finish a room: a rug, a seat, and art on each wall. |
| First piece bought with coins | Buy a piece with your coins. |
| First wall on an empty lot | Start fresh on an empty lot. |
| A whole new home finished | Build a whole new home from the ground up. |
| First favorite saved | Save a look you love, to use again. |
| First photo taken | Take a picture of your home. |
| First outfit designed | Put together a new outfit. |
| The ORANGE ROCKS tee, worn | A certain orange tee is waiting to be worn. |
| Ten rooms finished | Keep finishing rooms. Ten is the goal. |
| Every room in Philly redone | Give every room in Philly a fresh look. |

**Friends**

| Moment | Hint |
| --- | --- |
| First visitor | Someone may knock one day. Let them in! |
| First gig done | A neighbor could use your eye for design. |
| First visit next door | Take a walk down the street and say hi. |
| A neighbor's home redone | A friend may ask you to redo their home. |
| First person made | Make a new person of your own. |
| A visitor brings a gift | Friends bring gifts once they feel close. |
| First friend's story finished | Keep seeing one friend. Their story will unfold. |
| Three friends made | Get close to three friends. |
| Every neighbor's story | Hear every neighbor's story. |
| A full house of visitors | Throw a party and fill the house. |

**The two of us**

| Moment | Hint |
| --- | --- |
| First note from Keegan | (none: notes stay a surprise) |
| The note under the tree | (none: notes stay a surprise) |
| Cuddled up on the couch | Find a cozy seat for two. |
| A kiss | Show Keegan some love. |
| A cozy night in | Spend an evening in together. |
| Winding down together | Unwind together at the end of a long day. |
| Sarah calls her mom | Your mom would love to hear from you. |
| Keegan's game night | Keegan is always up for a game. |
| A slow morning in bed | Some mornings are made for staying in bed. |
| Our anniversary | Our anniversary is Jul 10. |
| Every note found | (none: notes stay a surprise) |

### Job 10: sharp words (spec 014 part F, mockup `sharp-text-v1`): built, ships **off**

- **Built behind one switch** (`SHARP_ON` in `game.js`).
  - With it on, the screen canvas is the phone's real size (1200 × 2795 on her phone, 5 phone pixels a game pixel). Every frame draws through that scale, so words come out at full sharpness. On the tray, 180 no longer reads as 150.
  - Pictures still land on whole game pixels: a picture drawn at an odd size or position is first drawn at game size, then blown up, so the room, furniture and people match the old screen pixel for pixel.
  - Layers don't change: it's still one canvas, drawn in the same order.
  - Bigger text works on top of it.
  - Taps: the shared touch code (`engine/gesture.js`) gets an optional `space()`, so a game whose canvas holds more pixels than game pixels still gets taps in game pixels. Without it, every tap landed 5× too far.
- **Why it ships off:** the measure the handoff asked for. In desktop Chromium at 430 × 932 (ratio 3), the main thread was busy about 840 ms of every second with it on, against about 340 ms off: about 2.4× the work, mostly painting a canvas 25× bigger. Memory was about the same (14 to 16 MB of JS heap).
  - That's clearly worse on a desktop, and the heat test needs a real iPhone, so it ships off. It comes back in January, or sooner if Keegan's phone says it's fine.
- **To try it on the phone:** open Dev with `?sharp=1` on the address (it stays on for that phone until `?sharp=0`). Then:
  - play about 15 minutes and feel for heat or a slow screen;
  - read the tray prices.
- **Checks:**
  - New block 6be: a tray price has no blur band around its letters with the switch on (at most a one-phone-pixel edge), and the same test catches the old blur with it off.
  - With the switch on: the canvas size, Bigger text, and taps on tray cards.
  - The whole check suite also runs with the switch forced on (`node tools/check.js --sharp=on`): 82 blocks pass, including the random taps. Four blocks failed at first because the checks read word positions in phone pixels; I fixed that in the checks and re-ran those blocks green with the switch on. On a desktop browser at ratio 1, those sizes run at 1 or 2 phone pixels a game pixel; block 6be covers her phone's 5.
  - The checks now read the screen through `SS.screenPx`, which gives game pixels either way.

### Checks

- New blocks:
  - 6ay: Jobs 2 to 6 at three sizes;
  - 6az: try-on;
  - 6ba: Style at 2×;
  - 6bb: tray cards;
  - 6bc: the sky;
  - 6bd: the book's hint;
  - 6be: sharp words.
- The `npm run check` steps (shared-copy check, sound check, build, `check.js --art=code`, `check.js`, `art-check.js`) all ran. The art run and art-check passed whole.
- In the code-art run two older checks failed at first, both because of the checks themselves:
  - Job 8 (Dec 7) tap areas counted buttons hidden under a screen's cover;
  - the December lawn test caught a code-drawn potted plant that shares the lawn tufts' green.
  I fixed both checks. Then I re-ran the whole of `check.js` end to end in both art modes: all pass.

### Changes from the spec

- **Spec 002 part B (try-on):**
  - On KEEP THESE?, the buttons read PUT BACK (left) and KEEP ALL (right). The cursor starts on KEEP ALL, as the spec says. B on the card means Put back, the safe choice.
  - On the can't-afford card, the cursor starts on KEEP WHAT I CAN.
  - A favorite used outside Style (from the home) keeps the old "some aren't yours yet" confirm, since there's no Style to leave.
- **Spec 002 part A (Style 2×):** the Style camera's photo is 2× too, to match the screen.
- **Spec 001 part C (tray cards):** search results while typing keep the old 27-tall cards. The live search card has no room for 39-tall ones.
- **Spec 001 part B (sky):**
  - The streets and rowhouses are drawn in the view's directions, so they stay behind the home whichever way it's turned. They don't turn with it.
  - The yard shares the same sky.
  - The snowy lawn takes the nearest sky's snow colors.
- **Spec 014 part B (tap areas):** the near-miss padding is now 24 × 24 game px everywhere (was 32 screen px).
- **Spec 007 part B (book hint):**
  - A dated moment (a holiday, a birthday, the anniversary) counts as "can happen now" from two weeks before its day, so the hint can point at it in time (*Claude default*).
  - The note moments in The two of us never get a hint, so notes stay a surprise. When only they are left, the card says "More moments are on their way. Keep living your days."
  - Photos added to a chapter come after its found moments and before the card.
- **Spec 014 part F (sharp words):** ships off (above). Arcs and outlines (the turn and undo arrows, Find Sarah's ring) draw smoother with it on. The handoff allowed that.

### What's left

- Keegan's phone test, Dec 20 to 22. Sharp words stays off unless the phone test says to turn it on.

## Dec 10, 2026: The Style screen sweep (Dev prompt Dec 9, `handoffs/sarahs-sim-dev-prompt-2026-12-09-style-screen-sweep.md`)

Run on desktop Chromium at 430 × 932 with the checks' eager decoding off for section A, plus contact sheets of Sarah and Keegan at all four faces. I haven't tested on a real iPhone; that's for Keegan's phone. Keegan's answers (Dec 10) are noted where they applied.

### A. The loading flash: Fail, fixed

- **Cause:** pictures decode the first time they're asked for (the Dec 7 memory fix), and until every layer had decoded the person drew as the 52 × 124 code figure.
- **Measured on the old build** (eager decoding off, code frames out of 30): open Style 9, spin to the side 11, to the back 12, switch to Keegan 12, the moon 5.
- **On the new build: 0 at every step.** The JS heap after those steps went from 35 MB to 28 MB. The art check's memory walk peaks at 18.1 million pixels in the caches (about 69 MB), against 18.0 before the change, inside the Job 2 limits.
- **Fix, part 1: "not decoded yet" is now told apart from "no picture"** (`StudioArt.state` in `engine/art.js`: 1 ready, 0 still decoding, -1 none).
  - While a look's layers decode, the person keeps showing the last picture figure drawn for them at that view.
  - On the very first open with nothing decoded yet, the mirror stays empty for a moment.
  - Code is still only for a layer with no picture at all (spec 012 part G unchanged).
  - Made people do the same.
- **Fix, part 2: warming ahead.** Decoding starts before a picture is needed:
  - When Style opens: the person on screen and the other one, both outfits (the sun and the moon), front, side and back.
  - When a person is picked from the name list.
  - Every frame on the Style screen: whatever they wear now, so a new piece, a favorite or a hair change starts at once.
  - When a finger lands on a wardrobe card, before the tap ends: that piece's three views.
  - When Style closes: the map pictures of what they now wear, so the home's figure is a picture on its first frame.
  - Only these pictures, never the whole wardrobe.
- **Card icons and the dragged icon** show an empty spot while their picture decodes, never the code icon first.
- **The Style camera** waits for the real picture (up to 3 seconds) before it keeps a photo, so a photo never keeps a stand-in.
- **New check** (A 11) in `art-check.js`, with lazy decoding: open, a fast spin, Keegan, the moon five times, four new pieces, leave and come back. It fails on any code-sized figure.

### B. Painting a part the picture can't show: Fail, fixed (merged Dec 10, PR #530)

See the Dec 9 entry below. Style has no Copy colors for clothes, and My colors is only a palette row, so neither needed a change.

### C. Clothes stacking

- **C 1 and C 2, coats with a top drawn into their picture: send-back to the people art thread.** These need open-front pictures:
  - `slate-puffer-vest`: cream long sleeves.
  - `hot-pink-jacket`: a rainbow-striped sweater front.
  - `floral-button-shirt`: a white tank front.
  - `yellow-raincoat`: a lilac top front.
  - Until new pictures land, the drawn-in top shows over whatever she picked: a tank, a tee or a dress all look the same under them. Not painted over in code.
- **C 3, a bulky top poking out (Keegan's pick: "Trim the sleeves only"):**
  - Under a long-sleeved coat, the top's pixels left or right of the coat are taken away in the coat's rows below its shoulders, so sleeves never poke past the coat's own.
  - A hood at the back of the neck and a hem below a short jacket stay.
  - A vest or a short-sleeved coat trims nothing.
- **C 4, overalls: Fail, fixed.** Overalls now draw over the top, so the bib and straps show over a tee, a shirt, a sweater or a hoodie. A coat still goes over them. The overall dress has its own tee, so it can't be worn with a top.
- **C 5, scarf and bag:** both now draw over the coat and under hair that falls in front. The stack order is body, …, coat, head, face, scarf, bag, hair, beard, hat.
- **C 6, a dress with a top or bottom:** Pass. `SS.wear` never leaves both on; the new check confirms it for every piece.
- **C 7, the grey underlayer:** Pass for Sarah. **Fail for Keegan, fixed:** with no top he drew in code (his body has no under-top picture). He's now bare-chested in pictures.
- **C 8, shoes under long bottoms and dresses:** Pass. Boots, heels and sneakers show below the wide-leg trousers, the maxi dress and the midi skirt.

### D. Hair and hats

- **D 1, code hair strokes over hats at the side: Fail, fixed.** The code face overlay only blocked rectangles. The side strands and the pinned bun's hook draw as strokes, so they leaked through. The overlay's canvas now ignores strokes and fills outside the face's own features.
- **D 2, hair poking through hats: Fail, fixed.**
  - No hat in the art list had `hideHairAbove` rows, so the hair drew whole. I measured them from the pictures instead, as spec 012 allows.
  - In each column a hat covers, hair above the hat's lowest drawn row is hidden. Beside the hat, the nearest edge column's row is used.
  - No bun, curl or ponytail pokes up through a crown now, and long hair still hangs below the brim.
  - A ponytail or the messy updo's loose ends still show below a cap at the back, like real hair under a cap.
- **D 3:** contact sheets of Sarah's six hairstyles × the beanie, pink cap and green cord cap, and Keegan's buzz and crop × the black cap, beanie and Santa hat, at four faces: all in pictures. The new check covers every hairstyle × every hat × front, side and back.
- **D 4, the held sage bucket hat (Keegan's pick: "Keep it hidden"):** its card is off every tab while pictures are on. A save already wearing it keeps it (in code).
- **D 5, hair colors:** not separately re-run this pass. No hair-color code changed.
- **Found, for Keegan:** the black cap's brim draws bright green on both of them. The cap's first swatch gives the brim a green, and the picture's light shading makes it look neon. This was already there before this pass; I left the swatch as it is.

### E. Every piece

- **E 1, new check:** every piece Sarah and Keegan can wear, every swatch (front) and all four faces (first swatch), Style size and the map, plus both sleep outfits. It fails on any code figure for a switched-on piece, or if the held hat is on a tab.
- **E 2 to E 6:** covered by E 1 where it's about drawing in pictures. I didn't look at prints, ink colors or code extras one by one this pass.

### F. Made people, kids and the Creator

- **F 1 (Keegan's pick: "Hide them"):** a made person, guest or draft who draws in pictures now sees only the pieces they can wear in pictures, drawn for their body or fitted onto it (`SS.fitCan` in `fit.js`, asked of the art list only, nothing decoded).
  - What they wear now always shows.
  - Someone who's in code anyway sees everything.
  - Kids in pictures no longer see adult pieces.
- **F 4 (Keegan's pick: "Pictures in all three"):** the Creator's option cards, a made person's Favorites card and the challenge board's client faces now use pictures where the person has them (`SS.lookFigure`). The crop is mapped from the code figure's head box to the picture head's.
- **F 2, F 3, F 5, F 6:** not separately re-run this pass.

### G. The rest of Style

- **G 1, taps on the picture figure: Fail, fixed.** The tap heights were for the 124 px code figure. A tap now opens the topmost worn piece drawn under the finger (within 2 px), at all four faces and scaled down at 320 × 480. A tap on the face opens glasses, hoops or the clip. The code figure keeps its own heights. The new check scans each face of a full outfit.
- **G 2 to G 6:** not separately re-run. G 4's guest follows F 1's rule.

### Left

- The four coats with drawn-in tops wait on the people art thread (C 2).
- Not tried on a real iPhone (A, sizes).
- D 5, E 2 to E 6, F 2, F 3, F 5, F 6 and G 2 to G 6 weren't separately re-run.

## Dec 9, 2026: Painting an outfit no longer turns her back into code art (Keegan's bug)

- **The bug:** on the Style screen, painting or patterning a part of an outfit that its PixelLab picture doesn't draw as its own area turned that person's whole figure back into code art. Parts like that include sleeves, a collar, a hood, a brim, straps, a hem, buttons or a sole. This was on purpose (Dec 7, Job 1), so the color would still show, but it read as broken. 65 of the 110 clothes with pictures have at least one part like that.
- **The fix (Keegan's pick, Dec 9: "Only offer drawn parts"):** while she's in pictures, Paint parts offers only the parts that piece's picture has in a front, side or back Style view, the same rule furniture already uses. The main part is always offered. For example, the lilac hoodie gets one button, BODY, and the jeans lose BUTTON (`SS.artClothParts` in `pixart.js`, used by the paint tray and its buttons in `style.js`).
- **Old saves:** paint already saved on a part the picture lacks is kept in the save. It no longer turns her to code, and it shows again in code art (`?art=code`). In code art every part is offered, as before.
- **New check** in `tools/art-check.js`: the hoodie's tray offers only its body. Paint on its sleeves, a pattern on its hood or paint on the jeans' button keeps her in her picture from the front, side and back. Painting the body still changes the picture. In code art the hoodie offers all three parts.
- **Deviation:** the bible says paint mode colors each part. With pictures on, "each part" now means each part the picture has. Splitting sleeves and the rest into their own areas would need new part maps from the art threads, if Keegan wants that later.
- **Left:** nothing for this bug.

## Dec 9, 2026: The after-switch-over bug sweep, first pass (Dev prompt Dec 8, post-switch sweep)

### How it was run

- On `main` with spec 014 (no handheld), portraits, the last poses and finish-art all merged.
- Everything by touch, in a browser set to her iPhone 15 Pro Max (430 × 932, ratio 3, 59/34 safe areas), then 375 × 667, 390 × 844 and 320 × 480, with Bigger text off and on.
- New test scripts drove what the checks didn't already cover: interrupts, closing partway, pop-ups over other screens, fast taps, near taps, Bigger text on every screen, away and back, speed and save sizes.

### Fails, and their fixes

- **B 29, a knock over a busy screen.** A knock could come while she was holding a piece, copying colors, moving a group, using a favorite, hunting for the charger, in an action bubble or in the yard. Its bubble covered the banner's CANCEL.
  - Fix: the knock now waits until she's done, then comes as usual (`visitors.js`).
- **F 89, taps just beside a cat or a person.** A tap had to land within 1 or 2 game pixels. A tap a little beside a cat picked the sofa behind it, or walked Sarah to the floor.
  - Fix: a person or a cat now has about 4 game pixels (7 points) more tap room all round, ahead of the piece behind them. A tap that lands on nothing within about 3 game pixels (5 points) of a piece picks that piece (`scene.js`, `game.js`).
  - A piece drawn in front of them still wins, as she'd expect. A tap on the open floor next to furniture still walks her there (a wider reach for furniture picked the chair instead, so it's kept small).
- **F 90, Bigger text running past its card.**
  - The gig offer: the likes' chips ran into each other, "More if they love it" ran into the pay, and "Pieces are lent free…" ran off both edges.
  - The gig banner: the ask ran past it, and the likes overlapped.
  - The gig result's lines and hint, the challenge board's card titles ("First apartment", "Cat café corner"), its banner and its result line.
  - The tray: TAP TO WALK touched the Build tab.
  - The Creator's face shape names: DIAMOND ran over its card's edge, even with Bigger text off.
  - Fix: these lines now step down a size, or squeeze a little, only when they'd run past their card (new `SS.vtFit` and `SS.chipWidths` in `kit.js`). With normal text nothing changes, except DIAMOND.
- **G 97, a month away.** The backup reminder used the phone's real date, so `?date=` a month on didn't bring it, and it couldn't be tested.
  - Fix: it now follows the game's clock, which is the phone's own clock in the build Sarah plays (`save.js`).
- **F 83, the yard's uneven pixels.** The yard always opened at 1.25× zoom, so some of its pixels were wider than others.
  - Fix (Keegan's call, Dec 9): the yard now opens at the same zoom as the home, always a whole 1×, 2× or 3×, the same steps a pinch settles on. Coming back in gives the home its own zoom back (`yard.js`).
- All five are a new check, 6ax, in `npm run check`. It fails on the old code and passes now.

### Passed

- **A, nothing lost:** every button-only action has a tap way (check 6au walks 57 screens by touch). No Guide page, tip, toast or card names Start, Select, the D-pad, A or B.
- **B, nowhere to get stuck:**
  - Every action in the home, each interrupted 3 ways (a floor tap, the menu, asking Keegan for a hug), 78 in all: everyone stands up, nobody is left sitting in the air, in the bath or holding a prop. A queue of 3 stops cleanly.
  - With no sofa, bed, table, stove or tub: a kind "There's no sofa yet" or "There's no bed yet" message, never a frozen bubble.
  - 603 double taps across 25 screens, two-finger taps on two buttons, and taps while the home turns: no errors, no blank screen, nothing open twice.
  - Closing partway through, 20 ways, from holding a piece to a gig, Wind down and a visit: nothing owned lost or doubled, coins kept, and it reopens to the home.
- **C, animations and poses:** in Life, no pose (sit, nap, bath, call, read, paint, pet, cuddle, hug, kiss, bed together) has to load a picture mid-play, so none flashes in code. The only first-time loads are in the first frames after the home opens, which is the Dec 7 phone-memory trade-off.
- **E and G 97, away and back:** her and Keegan's needs stay as they were a day and a month away (the plants are in check 6t).
- **F 88, no browser behavior:** the page turns off pinch and double-tap zoom, text select and the long-press menu (read from the page's settings; the phone sweep confirms it).

### Numbers (desktop Chromium, not the phone)

- **Boot:** about 270 ms to the title and 325 ms to the home with Continue, on a 430 × 932 page.
- **At rest on the home** (Life, cats wandering): 30 frames a second, about 105 ms of script each second (a tenth of one desktop core). The whole scene redraws every frame.
- **Memory:** 14 MB at rest. During a party it went from 13.4 to 13.9 MB over 20 seconds, with no steady growth.
- **Save sizes at their fullest:**
  - 60 photos: about 2.6 MB.
  - The memory book with every moment: 285 KB.
  - A Life save: 6.5 KB.
  - About 2.9 MB in all. Safari allows about 5 MB, so 60 photos plus several built lots should still fit. If not, she's told kindly (check 6aq).

### What is left

- The real iPhone: touch feel, heat, battery, Safari's toolbar showing and hidden, the Home Screen app, sideways, the keyboard, and 15 minutes and an hour left open (F 84 to 88, G 95 and 96). This is for the Dec 20 to 22 sweep.
- Looking by eye at every pose at four turns, in a dress, on every seat (C 41 to 47, 49, 50). The checks cover where they line up, not how they look.
- C 51, a party of 8: the placeholder data has too few people she's met for 8 guests. Keegan's private build can.
- H 98, the private build: Keegan runs it.
- G 95, heat: the home redraws 30 times a second even when nothing moves. Keegan's call (Dec 9): leave it, and only lower it if the phone gets warm in the Dec 20 to 22 sweep.
- No To do or Bugs line closes.

### Changes from the spec

- None. Near taps and the knock waiting follow spec 014's phone-test list and the sweep's Expected lines.
- The yard no longer opens closer than the home, as it did in the mockup. Keegan chose this on Dec 9, to keep the pixels even.

## Dec 8, 2026: The last art before Christmas switched on, and Wind down together (Dev prompt Dec 8, finish art)

### What was built

- **Job 1, the cats switch on:**
  - Every cat pose now draws from its picture, bare and in the Santa hat, both party hats and Ralph's bowtie (the last 15 pictures from studio PR #515).
  - Their pictures load with the title's, so a code cat never flashes while they load.
  - Ralph's bare flop wiggles through its frames. His dressed flops are one picture.
  - Still code, by design: a hat on the curl, and Ralph with a hat and his bowtie together.
- **Job 2, 45 catalog pieces switch on:**
  - The Ours paintings and crafts (17), the 14 challenge ribbons, the Curiosity cabinet set (4), the kitchen clock, toddler bed, lava lamp and baby swing, the yard fences and gate (4), and the New Year streamers and Halloween paper bats.
  - Props are their own pictures and follow the Props switch: the cabinet's specimens (front only), the reading table's things, the swing's star mobile and the toddler bed's plush bunny.
  - Moving parts:
    - **Kitchen clock:** the code's hands at the face's center, showing the real time.
    - **Lava lamp:** the lava rolls slowly up on one side and down on the other, in a 24-beat cycle like the code's, and it glows when it's on.
    - **Baby swing:** the seat swings gently from the top bar, like the plants' sway.
  - **The reading table** has no wood in its picture (the long cloth hides it), so Paint leaves wood out while the picture draws.
  - The fences slant the same way as the code fences at all four turns.
  - **Stay code, on purpose:** the season garland (its beads change color every season), the pride flag (held by Keegan), and the neighbors and Biscuit (January).
- **Job 3, Wind down together** (bible, Winding down; spec 006, part D; new file `winddown.js`):
  - Keegan's bubble shows **WIND DOWN TOGETHER** with a pot leaf icon drawn in code (Keegan's note, Dec 8). It's used on that button only.
  - Tapping it asks which: **JOINT**, **BONG** or **BROWNIE**, with NOT NOW under them.
  - They sit together on the couch, or lie on the bed if the home has no couch, for about 16 seconds.
  - The joint is held and passed between them. The bong and the brownies sit on the nearest table, or are held when there's no table close by. The props are held on the outer side, so neither of them hides one.
  - Smoke wisps are code, like the steam. Hearts float over them as in their other together moments.
  - It fills fun and makes them a little hungry (the munchies). It never makes anything go wrong. No brands or strain names.
  - It unlocks "Winding down together" in the memory book. That moment no longer waits, so it's back in its chapter's count.
  - **The bong is a stand-in.** It's a plain glass piece until Keegan's reference photo comes. The art thread then swaps the picture under the same id, and nothing else changes.
  - With the art off (`?art=code`), the button stays hidden as before, since the props have no code drawing.

### Checks

- `npm run check` passes. The art check passes with every new piece on (recolor, patterns, 4 turns, props on and off, the 10% size rule, moving pieces change every beat).
- The cat check now asks that every pose, in every hat and the bowtie, draws from a picture, and that Ralph's flop wiggles.
- New Wind down check (6aw): the pot leaf is in Keegan's bubble, and each of the joint, the bong and a brownie plays with him on the couch, draws its prop, fills fun, makes them hungrier and fires the moment. NOT NOW starts nothing. With the art off, the button is hidden.
- The memory book check no longer allows Winding down together as a moment nothing fires.
- Looked at by hand: Keegan's bubble at 375 × 667 and in Bigger text (the leaf sits inside its button, clear of the label), the choice card, each of the three on the couch, the three moving pieces at several beats, and the fences at four turns.

### What is left

- Keegan's bong photo, for the real bong picture (bible To do, Bong reference).
- The playtest walk on the phone (Ours tab, the challenge rewards wall, the Curiosity cabinet, the sleepover and little-family sets, the yard fences, New Year and Halloween, one Wind down with each prop) is in the Dec 20 to 22 sweep.
- No To do line closes in full:
  - "Six signature pieces" still waits on the pride flag.
  - "PixelLab redo" waits on the season garland, the pride flag, the neighbors and Biscuit.

### Changes from the spec

- **The kitchen clock's picture has hands painted in, at ten past ten** (marked as frame in its part map), though its note says it has none. The picture's pixels aren't changed. Instead, the tick effect covers those hands in the face's own color, read off the drawn face, then draws the real time. A picture with no hands would be cleaner, for the art thread if Keegan wants.
- **Effects are measured into `art.json`** (the `fx` lines on the kitchen clock, lava lamp and baby swing, and `litFx` on the lava lamp), as for the wall clock in the bug round. No picture changed.
- **The lava lamp's drift** moves the picture's own lava up and down inside the glass, instead of drawing the code's blobs over it. The glass's shine stays put.
- **The choice card** takes three choices in a row with NOT NOW under them. Other cards are unchanged.

## Dec 8, 2026: No handheld (spec 014, Dev prompt Dec 8, no handheld)

### What was built

- **Part A, no handheld:**
  - Sarah's Sim turns the shared shell off with `data-shell="off"` on its screen (`engine/shell.js` and `shell.css`, next to `data-shoulders="off"`). There is no shell body, bezel, brand strip, D-pad, A, B, Select or Start. Every other game keeps the shell exactly as it was.
  - The game fills the page inside the phone's safe area. The old 4 px gap at the top and bottom is gone, so it runs from just below the Dynamic Island to just above the home bar.
  - The page and the edges around the game are the night color `#22171f`.
  - "SARAH'S SIM", "FOR SARAH" and the light go with the brand strip, with nothing in their place.
  - The keyboard still works on a computer (arrows, Z, X, Enter, Backspace).
- **Part B, sharp pixels** (`game.js` `fit()`):
  - The game is drawn at the largest whole number of phone pixels per game pixel that fits the width, centered. If that would leave more than 10% of the width empty, it fills the width instead.
  - On her iPhone 15 Pro Max: 400 of 430 points wide, exactly 5 phone pixels per game pixel, and 503 game pixels tall (it was 418).
  - On an iPhone SE: 360 of 375 wide, exactly 3.
  - At 320 × 480 and 390 × 844 it fills the width, as before.
  - The height still fills top to bottom, up to the 560 cap. Taps use the canvas's real size and place, so they land where she taps.
- **Part C, everything by tap:**
  - Every place a button did something was checked for a tap that does the same. A new check opens 57 screens, cards, menus, minigames and challenges and gets back to the home by finger taps alone.
  - **Places a tap was added or fixed:**
    - **The street:** a BACK chip at the top left. It closes a home's card first, then goes home, as B did.
    - **A cooking step:** a BACK chip at the top right of the step card. It goes back to the recipe, as B did.
    - **Copy colors:** its DONE button can be tapped again. An invisible catch area was drawn on top of it. On the old, smaller screen a tap reached DONE anyway, but at the new size it didn't.
    - **The back hints** (memory book, Style favorites, chores, Creator, Guide, favorites, menus): these were already tappable. They now show a back arrow instead of the letter B, since there's no B to press.
  - **Already had a tap way back** (no second one added):
    - Style: the HOME tab. Creator: DONE.
    - Memory book: CLOSE. Guide: BACK. Camera: × in the corner.
    - Cooking recipe: BACK. The plated dish: COOK AGAIN. Chores: DONE.
    - Gig and challenge cards: NOT NOW, DONE and BACK.
    - During a gig or a room challenge, the menu button asks "Leave this gig?" or "Save and leave?", which is what Start did. An outfit challenge leaves from Style's HOME tab.
    - Build and the yard: the HOME tab.
    - Every card, menu, bubble, tip and chat: its own buttons, or a tap outside.
  - What Select did stays on TURN and the walls button. Start stays on the menu button (≡). The D-pad's panning is the two-finger slide, and nudging a held piece is a drag.
  - The Guide's new words from C4: "Pinch to zoom, and slide with two fingers.", "The menu button in the corner opens the menu." and the home tip "Drag furniture from the tray into the room. The menu button opens the menu, with a Guide." No Guide page or tip names Start, Select, the D-pad, A or B.
- **Part D:**
  - A pinch settles at 1×, 2× or 3× when she lets go (was 1.5× and 2.5× too).
  - Her Home Screen page has `theme-color` `#22171f` and the `black-translucent` status bar, so the clock and battery sit over the night color.
  - The "turn it upright" card for a phone held sideways stays.
  - Tap areas are about 6% bigger with the bigger pixels, with no layout change.
- **C4, the known button-only spots:** all five already had a tap, so nothing was added:
  - Group TURN (the group banner's TURN button, `qol.js`).
  - The Creator's ‹ › turn arrows (`creator.js`).
  - Print ink: tapping a dot picks it (`style.js`).
  - The walls button on the Camera (its WALLS chip).
  - The GUIDE button on the challenge board (`challenges.js`).
- **Part E, search** (new file `search.js`; mockup `mockups/search-v2`):
  - A rose button with a white magnifier, 22 × 13, at the far right of the label line on the Home catalog tray, the yard tray and the Style list. The page arrows moved left of it.
  - Tapping it dims the room and drops a card under the top bar with a real text box, so the phone's own keyboard comes up. Matches show in the card as she types: 8 at a time, with ‹ › for more. Tapping one takes it as a tray card does, and the keyboard goes away.
  - The keyboard's search key, or a tap outside the card, puts every match in the tray under a pink `"LAMP" · 7 FOUND` chip with an ×. No tab is lit. The × clears it, and so does tapping a tab. Tapping the button again goes back to typing with the same words.
  - Words match at the start of a word, in any case, and every word must match (`floor lamp`). They match against the name, the tab (`chair` finds Seating, `shelf` finds Storage), the use (sofa, bed, lamp, stove), the holiday (`christmas`, `halloween`) and Ours. Style also matches the kind of piece (`shirt`, `dress`), hair and hair colors.
  - Home searches the house catalog, the yard searches the yard catalog (pieces, seeds, pots and ground), and Style searches clothes and hair for whoever she's dressing. Life prices, "Back in December" and locked pieces show as they do in the tabs. Keegan's search never finds Sarah's clothes.
  - The search clears when she leaves the tray (picks a piece, opens Build or a menu, goes to the yard and back). It's never saved.
- **A bug found by the touch-only walk:** tapping the moon in Style (the sleep outfit) froze the game if she had never been in Life late at night yet. Making her first sleep outfit asked for itself over and over. It now starts from her everyday outfit directly. Keegan is still never put in Sarah's clothes.

### Checks

- `npm run check` lost the handheld tests: the D-pad, A, B, Select and Start on screen, and the title bar under the status bar. It gained:
  - **1, sizes:** no piece of the handheld is on the page. The random presses are now 600 random taps (200 at each size), plus 300 keys.
  - **4, notched phones:** at 430 × 932 with the 59/34 safe areas, the game is inside them, 400 wide, centered, at exactly 5 phone pixels at ratio 3. At 375 × 667 at ratio 2 it's 360 wide at exactly 3. At 320 × 480, 375 × 812 and 390 × 844 it fills the width. The page is `#22171f`.
  - **6au:** the touch-only walk through 57 screens, cards, menus, minigames, chores and challenges. Pinches settle at 1×, 2× or 3×. The Guide names no buttons and has the new words.
  - **6av, search:** "lamp" in Home finds every lamp across the tabs, "christmas" finds the holiday pieces, and Style finds clothes by name. The results card sits above a 336 px keyboard at 430 × 932. The search key, a tap outside, × and a tab all work by finger. Two words must both match. The yard finds only yard pieces. Keegan's search never shows Sarah's clothes.
  - **8a:** screenshots at 430 × 932, ratio 3: `dist/screen-phone-home-430x932.png`, `screen-phone-style-430x932.png` and `screen-phone-card-430x932.png` (a gig card).
- One older test pressed the on-screen B. It now presses X on the keyboard.
- `engine/` changed, so Black Lantern's, Life After's and Rushlight's checks were run too. They pass, with their shells unchanged.

### What is left

- The phone test on her iPhone, by touch only, during the Dec 20 to 22 sweep. Spec 014 lists what to try: taps close to cats, people and furniture, Bigger text, and 15 minutes left open on the home.
- The yard still opens at 1.25× zoom (`yard.js`). That isn't a pinch, so part D1 doesn't cover it, but at 1.25× its pixels are a little uneven. A one-line change makes it open at 1× if Keegan wants.

### Changes from the spec

- Only two screens needed a BACK chip (the street and a cooking step). Every other screen in C2's list already had a tap way back, so per C2 it didn't get a second one.
- The cooking step's BACK chip is at the top right, not the top left. The step card fills the top left, and the chip sits in its empty corner.
- The back hints show a back arrow where they showed a "B".
- Search, Claude defaults:
  - Furniture colors are stored as color codes with no names, so a color word ("pink") finds only pieces with the color in their name or use. No color names were made up.
  - "lamp" finds the pieces used as lamps and any piece with lamp in its name, so the count follows today's catalog (the mockup showed 7). It doesn't find every Lights piece, such as string lights; "light" does.
  - A long search word drops "FOUND" from the chip before it shortens the word.
  - The card shows "TYPE TO SEARCH" until she types.

## Dec 8, 2026: Memory book portraits (Dev prompt Dec 8, memory book portraits)

### What was built

- **The photo-size pose pictures:**
  - The nine `<pose>@photo` entries are merged into their pose entries in `art.json`: `photo` added to `sizes`, with their anchors. `art-pending.json` is empty again.
  - Some photo pictures come in fewer views or bodies than the map ones (the kiss, the hug and game night are drawn from the front; game night only for Keegan). So a size can now list its own views and bodies (`"photo": { "views", "bodies" }`). `tools/art-files.js`, the build and the shared `engine/art.js` all read it the same way.
  - They recolor like the map poses: top, sleeves, bottoms, shoes, skin and hair from what each one wore that day. In the pairs, each one's top and bottoms.
  - Sarah in a dress or a skirt uses her skirt picture. Keegan's outfit can't hold her clothes, so his pictures never show them.
  - Their faces are drawn in, so no code face, hat or phone glow goes over them.
- **Portraits in the memory book** (`book.js`):
  - Moments about the two of them, or about one person, now show a portrait instead of the room shot. Which picture each moment uses follows the table in spec 007.
  - **The backdrop:** the same room without the people, about 2.2 times closer. It is blurred, washed a little warm and darkened softly at the edges, using the mockup's numbers. Where a browser can't blur a canvas, the backdrop stays sharp.
  - **Pose pictures:** drawn 1:1 with their feet 8 px above the photo's bottom edge, on a soft shadow.
    - Game night: Keegan with his controller, Sarah sitting on his left.
    - Cooking together: both stirring, Sarah on the left.
    - The gift: opened by the birthday person on birthdays, otherwise by Sarah.
  - **Standing portraits:** the Style picture figures in that day's outfit (coats, patterns and hats included), cropped at the waist.
    - Two people stand 42 px apart, with Keegan on the right and 4 px higher.
    - Three people stand 36 px apart.
    - Visitors and people she made use their own Style picture. Anyone still drawn in code means that moment keeps the room shot.
  - Cat, garden, room, building and extra pages keep the room shot. So does every moment with `?art=code`. Camera photos and favorites are unchanged.
  - Pictures decode the first time they're needed. Until they have, the page shows the room shot, then switches to the portrait.
- Old saves need no change. Their moments redraw as portraits too (the cuddle page in the Dec 7 test save does).

### Checks

- **Check 6at, with pictures:**
  - Cuddle, kiss, the call to her mom, the slow morning, game night, the first cooking, the outfit and a visitor are portraits.
    - The test: each snapshot isn't the room shot of the same recipe, and its middle third has none of the room shot's dark surround.
  - Louie's nap and the first finished room stay room shots.
  - In a dress, the call to her mom is a portrait in her skirt picture.
  - Keegan can't put on her dress. His five photo poses use his own picture. Sarah is never given the game night picture.
  - The Dec 7 test save's cuddle page is a portrait.
- **Check 6at, with `?art=code`:** every one of those moments is the room shot, the old save's included.
- **Art check 4g:**
  - All nine poses have the photo size, and every photo picture and part map decodes.
  - The anchors are inside the pictures, and there are no head points.
  - Drawing every map pose (both of them, every act, flipped, the pairs and the bath) never asks for a photo picture.
- The screenshot `dist/screen-memory-book-portrait-430x932.png`: The two of us, with the cuddle and the kiss.

### Deviations from the prompt

- **Who a moment is about:**
  - The snapshot recipe doesn't say which visitor came or who was dressed, so those moments now also keep a short `with` list of ids. This is added only to new moments; it isn't a save change.
  - It is used for a visitor, three friends, a friend's story, the first person made, a visit next door, a full house (its first two guests) and the first outfit.
  - Older moments without the list show Sarah alone.
- **Wear missing from a recipe:** if a recipe has no outfit for Sarah or Keegan (they weren't in the shot), the portrait uses what they wear now rather than falling back to the room shot.
- **Three people:** Sarah stands in the middle (the prompt doesn't say).
- **The hug** has a photo picture, but no moment uses it yet (the table doesn't name one).
- **Neighbors** have no Style pictures yet, so a visit next door stays a room shot until they do.

### What's left

- More portrait poses (the bible To do, after the bug fixes): Sarah reading a note, and the anniversary dinner. They replace the stand-ins in the table.
- Look on the phone: Memory book, The two of us, a few pages, then a visitor and the first outfit in Friends and Home.

## Dec 8, 2026: The last four pose pictures switched on (Dev prompt Dec 8, last poses)

### What was built

- **The phone (`pose-phone`):**
  - Standing with her phone (Video-call Mom) uses the new picture, recolored from her outfit like every pose.
  - Sarah in a dress or a skirt stands in her skirt picture. Keegan has the picture too.
  - The phone's glow stays code, drawn over the picture between her hands.
  - Seen from behind there's no phone picture, so she's the standing back picture.
  - Scrolling while lying in bed stays code, as the prompt says.
- **Sitting with her phone (doomscrolling on the sofa), Keegan's pick (Dec 8):** the phone picture is standing, so sitting she uses her sitting picture with a small phone and its glow drawn in her hands. No code body shows.
- **The bath (`pose-bath`):**
  - In the room and in memory book pictures, the bath is the new picture for Sarah and Keegan: head and bare shoulders over the bubbles.
  - Only skin and hair recolor.
  - It's set on the tub's water line and clipped at the tub's front rim, as before.
  - The code steam and rising bubbles still play, and Louie's hop onto the tub edge is unchanged.
- **Cuddling up (`pose-cuddle`):**
  - When the two of them cuddle up on the sofa, one picture of the pair replaces the two seated figures, with her on her own side.
  - Its feet stand on the floor under the middle of their two seats, so its seat is the sofa's.
  - The throw from the code version isn't drawn over it, because their laps are in the picture.
  - Hearts, the cats and the end of the action are unchanged.
  - A picture that would poke past the sofa's ends falls back to the code version.
- **Lying in together (`pose-bed-pair`):** on a double bed, the picture of the two of them under one light blue blanket replaces the two lying figures. Its pillows are at the bed's head end and its bottom is at the foot of the covers.
- **On Dev too (Keegan's pick, Dec 8):** cuddling up and lying in only played their extras with the private cuddles switch on, so Dev never showed them. Now, with the switch off, CUDDLE UP on a sofa and lying in together on a double bed show their pictures alone: no extras, no cats, no words. With it on, they play as before, with the pictures.
- **Checks:**
  - art-check's pose checks now cover the phone, standing and sitting.
  - New art-check 4d, the last four poses:
    - Both of them in 10 outfits each, with a dress and a skirt, straight and flipped (the four turns): a phone picture standing and sitting, and a bath picture, every time.
    - The pair pictures in all 10 outfit pairs.
    - Head points on every picture, and no code face blinking over the drawn one.
    - Sarah's skirt picture in a dress.
    - Keegan never in her clothes: a dress put on him is gone, and his colors don't change.
    - The bath follows her skin.
    - Everything is code with `?art=code`.
    - Mutation-tested.
  - Check 6aj, with the placeholder: cuddling up and lying in show the plain pictures, with nothing extra and nothing left after.
- The four pictures switch on like every pose picture (every `pose` entry in the art list is on). They pass every check above, and old saves load in both art modes (`npm run check`).
- A note for the Designer: `handoffs/sarahs-sim-designer-note-2026-12-08-pose-angles.md`.

### Deviations from the prompt

- **The bed picture clashes with the bed:**
  - The picture is drawn from straight above, so it sits as a flat square over the slanted bed, and the bed's own covers show around it.
  - Asked as the prompt says. Keegan chose to use it as it is (Dec 8) and to send the Designer a note so new pictures are drawn at the room's angle.
- **Sitting with the phone** uses the sit picture plus a code phone (Keegan's pick), since only a standing phone picture exists.
- **Cuddling up and lying in show on Dev**, without the private switch (Keegan's pick).

### What's left

- A slanted bed picture, if the Designer redraws it (see the note).
- No To do line covers just these four poses. The PixelLab redo line stays open.
- Look on the phone:
  - Doomscrolling on the sofa.
  - Video-call Mom.
  - A bath.
  - CUDDLE UP on the sofa.
  - Lying in together on a double bed.

## Dec 8, 2026: Sarah's head and hairstyles checked on the fixed art (Dev prompt Dec 8, Sarah's head)

### What was checked

The people art thread fixed the holes in Sarah's picture head and the stray teal edges on four hairstyles (studio PR #507). No code changed; this is the check the prompt asks for.

- **Style**, all six of her hairstyles (curly bob bun, pinned, bob, long curls, ponytail, messy updo) in front, side and back, at 430 × 932 (with the iPhone safe area), 375 × 667 and 320 × 480.
  - No background shows through her head or face. There's one drawn face, with no code face over it.
  - A test counted every see-through pixel inside her head's box. The only ones are a few pixels between a loose curl and her neck, ear or cheek edge, where the background is meant to show. That's at most 2 per view, and 9 to 14 between the messy updo's loose strands.
- **The map**: front and back, standing and both walk steps, for all six. All whole.
- **Every hair shade and skin shade**: the six hairstyles drawn alone in each of the 16 hair shades and her ginger have no teal or blue pixels left. With the skin shades her skull fills in with no holes.
- **`?art=code`**: she draws in code there, as that switch means.
- **Action poses**: each pose is one picture with her own hair in it, so a hairstyle doesn't change it, and this art fix didn't touch them. They still draw (the art check passes).

### What's left

Nothing for this prompt. No line in Bugs matched, so no tick.

## Dec 8, 2026: Bug round (Dev prompt Dec 8 bug round, Job 6)

A test pass over everything built since the Dec 1 sweep. Tested at 430 × 932 with a 59 px top and 34 px bottom safe area first, then 375 × 667 and 320 × 480, with Bigger text off and on, in Sandbox and Life. Each Fail below was fixed on Dev and now has a check in `npm run check`.

### Fails and their fixes

- **The bottom of the game ran under the edge on Sarah's iPhone (J).** At 430 × 932 with the safe area there from the start, the game measured its screen once, before the safe area settled. The bottom 85 px ran past the screen: the tray, the HOME bar, the knock card's LET IN.
  - The game now fits again whenever its screen box changes size.
  - The old safe-area check missed it because it fired a resize event that a phone doesn't send. It no longer does, and a new test sets the safe area from the first moment.
- **Christmas morning only came on reopening (A2).** Playing from 11 PM on Christmas Eve past midnight fired the moment but brought no gifts or note until she reopened. The holiday's day now follows the clock while she plays, still once a day. Check 6as.
- **Lit Christmas bulbs on the title all winter (A4).** The winter title picture has its bulbs painted in. Outside December they're now drawn as the unlit garland. In December one in four blinks off, as its art note asks. Check 6as.
  - The shelf cover's winter picture is a still picture with its bulbs lit. It isn't changed.
- **Words out of their boxes (J), with Bigger text on and in places off.** Check 6ar covers all four:
  - The four-face knock bubble ran under the floor buttons. It now stays clear of them.
  - "Friends" ran out of its box in the chat with Bigger text. The box now grows to fit.
  - The Creator's page arrows ran into "26 SHAPES". They now sit to its left.
  - Action labels in a thing's bubble ran past their buttons or under the A badge: FIND A GIG, VIDEO-CALL, WITH KEEGAN, and in Bigger text CUDDLE UP, GO TO BED and HIS OUTFIT. They now squeeze to fit, and the A badge sits above the label.

### Passes (with a new check where there wasn't one)

- A1, A3: the gift in pictures from the first frame, Christmas dressing on Dec 25, none in January.
- B5 to B10: covered by the art checks (picture or code per thing, paint on the right parts, sizes, props, lights). A recolored set piece keeps its own colors after reopening.
- C12 to C14, D15 to D19, E21, F22, F23: covered by the existing checks, which pass. D17 and D19 follow Job 5's order (check 6ap).
- G24: sound waits for her first tap, and stops and comes back with the app (`engine/sound.js`).
- H26: needs and the cats pause while the app is away (each frame's step is capped).
- I27: saves made by the Dec 5 and Dec 7 builds load with nothing lost: pieces, colors, turns and places, coins, outfits, the book's moments and Ralph's bowtie. They're new test saves in `test-saves/`, and check 7 now compares each one key by key.
  - The repo's oldest build is Dec 5, so there's no Dec 1 save.
- I28: a backup brings back every saved key: a group story part-done with its set piece, coins, moments and a photo. Check 6aq.
- I29: with the phone's space full, a change says "NO ROOM TO SAVE" and the last good save is kept. A photo says "NO ROOM FOR THIS PHOTO". Once there's room, the change saves. Check 6aq.
- K31: the Dec 1 sweep's checks (leaving and coming back, closing partway, saves, getting around) all pass.

### Not fixed here

- **C11, poses without pictures.** The phone pose stays code: doomscrolling and Video-call Mom. So do the bath, cuddling up and sharing the bed. There's no PixelLab picture for any of them yet, so they need art from the Designer. Every other pose draws in pictures.
- **D20, parties** (built Dec 11, see Party guests over Christmas). Real friends and family have never come to parties. Only the neighbors do, and they now wait for their pictures (Job 5). So there are no party guests until January. That's a question for Keegan.

### Couldn't be tested here

- The real iPhone: a Home Screen install, iOS memory limits over an hour, and sound after the app comes back. All the sizes and safe areas were tested in desktop Chromium.

### Boot time and memory (desktop Chromium, cold open)

- Page ready in 345 to 570 ms. The title's first pictures drew in 371 to 628 ms. 24 pictures decode before the title shows, and the rest as they're first drawn.
- JS memory stayed between 16 and 24 MB, with no growth, over eight rounds of about two game minutes each in Life on the full three-floor home. Each round walked every floor, turned the view, opened the catalog tabs and Style, and one round threw a party. It ran at a steady 61 frames a second.
- The art check's decoded-picture caches peak at about 68 MB, under their limits.

## Dec 8, 2026: The neighbors wait for their pictures (Dev prompt Dec 8 bug round, Job 5)

### What was built

Keegan's pick (studio PR #504), from spec 008 part D, "Neighbors wait for their pictures".

- **The gate** (`SS.figureReady`, `visitors.js`). Someone comes only once their figure is in pictures:
  - A neighbor once their own figure picture is drawn and on. Priya waits for Biscuit's too. Today none of the neighbors have one, so none come.
  - A real person once every layer of their art block is drawn and on. A group once every grown-up in it is. A kid only tags along once theirs is.
  - People she makes in the Creator always come.
  - It reads the list of pictures, not what has loaded yet, so it doesn't flicker while pictures load, and `?art=code` changes nothing.
- **Their days go to real people.** While any neighbor waits, real people with pictures drop by from day 1 instead of day 3. They knock on days 1, 2, 4 and 6, then about one every couple of days. Story start days don't change.
- **The first story friend** starts on day 8 without waiting for the neighbors to have met her.
- **When the neighbors' pictures switch on,** they come in their usual order, Dot first, one a day, from the next day she plays. They share the one-story-visit-a-day rule. Nothing new is saved: a waiting neighbor just hasn't met her yet.
- **Their houses.** A waiting neighbor's house still shows on the street in pictures. Its card shows a shut door and says "Nobody's home yet". The only button is BACK: no knock, visit or redo.
- **Parties.** A waiting neighbor isn't invited, even one she met in an older save. In Sandbox, Dot is no longer the stand-in guest while she waits. THROW A PARTY and INVITE with nobody to come say so, instead of starting an empty party.
- **Words that pointed at neighbors.**
  - The Guide's street tip now reads "Visitors with a story come four times, with a set at the end."
  - The holiday page's party card is now "for everyone you've met".
  - The set-piece toast now says "a set" instead of "a neighbor's set".
  - INVITE's "let a neighbor in first" is now "let a visitor in first".
- **Moments.** "First visit next door", "A neighbor's home redone" and "Every neighbor's story" simply wait. "Three friends made" can be earned with real people.
- **Checks.**
  - The checks set a test switch (`SS_ALL_COME`) so the neighbors' stories and the code-drawn placeholder people still play.
  - New block 6ap turns the switch off. It checks that across days 1 to 14 no neighbor knocks, and no placeholder in code knocks. A placeholder with pictures knocks on days 1, 2, 4 and 6.
  - It also checks that no neighbor is at a party, even after meeting her, in Life or Sandbox. A neighbor's house offers only BACK and says nobody's home. People she makes always come.
  - Last, with the neighbors' pictures listed, Dot comes first and Marco and Jules the next day.
  - The story-friend check no longer expects the friend to wait for the neighbors.

### For Keegan's private build

Run `node tools/check.js --private`. In block 6ap, look for:
- "knocks while drawn in code": someone whose figure is still in code. They won't visit until their art block's pictures are all in.
- "no real person with pictures knocks on day N": nobody with pictures is ready to take the neighbors' early days.

### Deviations

- None from the spec. One thing it doesn't cover: real friends and family don't come to parties yet (see What's left).

### What's left

- **Parties have no guests until January.** Only neighbors have ever come to parties. Real people have no small walking figure for the home, only their big front-hall one. So for now:
  - Life shows no party card, and Sandbox's THROW A PARTY says nobody can come yet.
  - "A full house of visitors" can't be earned until someone can come.
  - That's a question for Keegan.
- The handoff's "Three friends made" works with real people today.

## Dec 8, 2026: Every memory book moment can be earned (Dev prompt Dec 8 bug round, Job 4)

### What was built

- **"Sarah calls her mom"** fires from Video-call Mom (Job 3).
- **"Ralph slowly leaves the vacuum"** fires the first time the vacuum chore starts. That's when Ralph, who is always in the chore's room, gets up and walks off.
- **"Ralph in his red bowtie"** fires the first time Ralph is drawn on the map with his bowtie on: on the home screen, not under a menu.
- **"Halloween costumes"** wasn't on the handoff's list, but the new check found nothing fired it either. Spec 009 part D says she dresses Sarah and Keegan in Halloween costumes on Oct 31.
  - It now fires on Oct 31 when both of them wear a Halloween piece (today, the witch hat).
  - It's checked when a Halloween piece goes on and when the day opens.
  - Without it, "A whole year of holidays" couldn't be earned either.
- **"Winding down together"** waits for its pieces (Job 3). Until then it's left out of its chapter: its page, the "N OF M" count and the chapter's rewards.
  - The two of us chapter now counts 10, so all three of its rewards can be reached.
  - It comes back in when Wind down is built, by taking it off `SS.MOMENT_WAITS` in `book.js`.
- **Check (6ao):**
  - Lists every moment id in `book.js` that no `SS.moment` call can reach (a date's `fire`, a garden moment and a dish's `'dish-' + id` count as calls). Only wind-down may be on it, and it must be marked as waiting and out of its chapter's count.
  - Ralph's vacuum moment fires on the first vacuum, and once only.
  - The bowtie moment waits for the bowtie, then fires when he's on the map.
  - Halloween fires on Oct 31 with both dressed up, and not on Oct 30 or with only Sarah dressed up. It also fires when the day opens.

### Deviations

- **Halloween costumes** was fixed too, though the handoff named only four moments. It was the one other moment the required check turned up.

### What's left

- **Winding down together:** its moment comes back with the Wind down action, once the joint, bong and brownie pictures exist.

## Dec 8, 2026: No more Coming soon (Dev prompt Dec 8 bug round, Job 3)

### What was built

- **The STYLE tab** in the bottom tray opens Style for Sarah, the same as the Guide's Style step. In the house it leaves Build first if Build is on. In the yard the yard stays under Style, so closing Style leaves her where she was in the yard.
- **The Ours tab** no longer starts with a "Coming soon" card. The card, its toast and the code that skipped it are gone.
- **Video-call Mom** at the desk (spec 006 part C; bible, Idle life):
  - Sarah stands at the desk with her phone up (the phone pose from scrolling), with a call bubble showing Mom on the screen and a heart beside her. Small hearts rise next to her, and the progress bar runs about 20 seconds.
  - It fills fun (0.3, the same as watching a show) and runs her phone battery down at the scrolling rate.
  - A dead phone means no call: "HER PHONE IS DEAD, no calls until it's charged." If the battery dies mid-call, the call drops and says so.
  - It fires the memory book moment "Sarah calls her mom". It's hers alone, so it starts even while Keegan is busy.
  - The phone battery only runs in Life, so in Sandbox the call always goes through.
- **Wind down together** is hidden from Keegan's bubble until its pieces have pictures (see What's left).
- **The dead fallbacks are gone:**
  - The "IS COMING SOON" toast at the end of the Start menu: every row is handled.
  - The build tools' unused "COMES NEXT" toast and "COMES IN THE NEXT PART" hint: no tool waits any more.
  - The bubble's SOON tag and the Coming soon toast for actions.
- **Check (6an):**
  - No string in the game's code says COMING SOON or COMES NEXT.
  - In Life and Sandbox, no catalog tab, Start menu row, build tool or action bubble draws or toasts those words.
  - The STYLE tab opens Style for Sarah in the house and in the yard, and she stays in the yard after.
- **Check (spec 006):**
  - Video-call Mom starts while Keegan is busy, lasts about 20 seconds, shows the phone pose and the call bubble, fills fun, runs the battery down and fires its moment.
  - A dead phone refuses the call and says why.
  - Wind down doesn't show.

### What's left

- **Wind down together** (bible, Winding down; spec 006 part D) waits for the joint, the bong and the brownie pictures. The bong waits on Keegan's photo (To do).
  - Its button is hidden until then, and nothing is drawn in code.
  - Its memory book moment can't be earned yet (Job 4 keeps it from holding the "Every moment" counts back).

## Dec 8, 2026: The held moving pieces draw from their pictures (Dev prompt Dec 8 bug round, Job 2)

### What was built

- **Sway,** a new picture effect (`SS.ART_FX.sway`). It slides the painted leaves sideways row by row, as the code leans them: nothing on a fixed line, up to the code's lean at the far edge.
  - Upright plants lean above their pot rim: monstera, snake plant, fiddle leaf fig (front and back), big fern and the window plants shelf. The low hedge leans its top a pixel above the ground.
  - Hanging pieces swing below their hook: the pothos on its shelf, the hanging plant and the cloud mobile. The mobile's slow turn is a swing from its hook, as the code's.
  - The line, the box that moves, the lean and its speed are set per entry in `art.json` `fx`, at the code's own lean (1.3 px monstera, 0.8 snake plant, 1.2 fig and fern, 1.5 mobile, 1 the rest).
- **Steam** (`SS.ART_FX.steam`): the code's wisps rise from spots listed per view. On the stove (over its skillet) and the tea cart (over its teapot) only while Props is on, as in the code; one wisp over the mugs.
- **Tick** (`SS.ART_FX.tick`): the code's two hands from the clock face's center, at the real time. The piece is redrawn each minute as before. On a mirrored turn the hands still read the true time.
- **Twinkle** on the sun catcher: the existing twinkle with five light spots on the glass, as on the Christmas tree.
- **The four part maps** (digital piano, round chair, floor mirror, garden gnome): 2 to 19 edge pixels each now belong to the part around them, with `tools/fix-part-map.py` from Job 1. The pictures aren't touched; each map keeps its own format.
- **Switched on:** the 15 moving pieces, the four pieces above, and the Kitchen set's hanging planter, which borrows the hanging plant's picture.
- **Check (art check 5d):** each of the 15 moving pieces is on, ready, and its picture moves in both a plain and a mirrored turn: between beats, or for the clock between two times.
- **Part H:** the art list, recolor (every swatch, paint and turn), fallback, moving-and-lit and old-save checks pass with all of these on.

### Deviations

- **The hedge:** the code hedge doesn't actually move, though it's marked as swaying. The handoff lists it with the sway pieces, so its picture now leans its top a pixel. If it should stay still, the fix is one line in `art.json`.

### What's left

- Nothing for these pieces.


## Dec 8, 2026: Pictures that were drawn but off are on (Dev prompt Dec 8 bug round, Job 1)

### What was built

- **The first-open gift in pictures.** Sarah's very first screen now draws the box, lid and bow from their pictures (`first-gift-box`, `-lid`, `-bow`), all three or none. The lid and bow still lift and fade as she pulls the ribbon.
  - The bow's two hanging tails, the TO SARAH tag, the sparkle and the confetti stay code, as the art notes ask. The right tail is the one she pulls.
  - The pictures were already in the boot list, and the game waits for them before its first frame, so the gift never flashes in code.
- **The shelf cover in pictures,** one per season. The launcher copies `assets/cover.js` as it is and runs it on its own, so the four pictures travel inside it.
  - They're written into it by the new `tools/cover-art.js`. The art check fails if it goes stale.
  - The cover draws in code first and again in pictures once they decode.
  - The code sky, moon, weather and title stay on top. The moon sits a little higher over the pictures' taller roofs.
- **The title's holiday touches,** all ten: New Year's streamers, the Valentine's heart wreath, Keegan's birthday balloons and shamrock, the spring tulips, the Fourth of July flags, the anniversary candles, Sarah's birthday balloons, the Halloween jack-o-lanterns and the Thanksgiving harvest wreath.
  - Each shows only in its holiday's season days. Before, the title drew touches by season alone, so switching them on as they were would have shown them all season. That's fixed in `SS.artTouches`.
  - The fall in-season week for Halloween is all of October, as the calendar has it.
- **The other papers and floors,** all twelve: stripes, floral, dots, gingham, wainscot, brick, panel, herringbone, hex, carpet, cork and stone.
  - Papers take her paint. Floors with no paint chosen show their picture's own colors; for herringbone and stone that's lighter than the code's.
  - **Out of date:** the Dec 6 changelog line "the other paper kinds have no pictures yet" no longer holds. They've had pictures since Dec 6 and are now on. Only plain paint stays code, since it has no pattern to draw.
- **The other doors and windows:** glass, Dutch, arched, French and sliding doors; tall, wide and bay windows.
  - Any frame color, both wall directions, all four turns.
  - The window glow stays code. The round window has no picture and stays code.
- **The arched door's part map** disagreed with its picture on 8 edge pixels, and the art check failed it once it was on. It's fixed with the new `tools/fix-part-map.py`.
  - The tool gives each see-through map pixel where the picture is drawn the part of its neighbors, and clears map pixels where the picture is see-through.
  - The picture itself isn't touched. The map keeps its own format: this one was already full color, not a palette PNG.
- **Check (art check 5c):** the gift draws from all three pictures, and from none with `?art=code`. Each of the nine holidays' touches shows on its day and not on a plain May day, and none show with `?art=code`. The cover file is up to date, and each season's cover draws its picture.
- **Part H:** the art list, recolor, fallback and old-save checks pass with all of these on. The existing build checks place every door and window kind and lay every paper and floor, now in pictures. `npm run check` passed in both art modes at 3 sizes.

### What's left

- Nothing for these groups. Every group passed, so none stayed off.


## Dec 8, 2026: Fix: a Sarah hairstyle card said "undefined" (Keegan's bug report)

### What was fixed

- **Keegan's report (phone screenshots):** in Style, Sarah's sixth hairstyle card read "undefined".
- **Cause:** the messy updo (Clothing list 79, Dec 6) had a full name but no short name for its card.
- **Fix:** its card now says UPDO.
- **Three more found by the new check:** the three photo hairstyles for real people (low ponytail, wavy shoulder, wavy swept back) had no short names either. Their cards now say LOW PONY, SHOULDER and SWEPT.
- **Check:** the outfits test now checks that every hairstyle has a short name for its card.

### What's left: Sarah's other hairstyles don't fit her picture head (sent to the Designer)

- In the same screenshots, only the bob bun fits Sarah's head. The pinned up, loose bob, long curls, ponytail and messy updo leave gaps.
- **Cause:** her head picture (`head-sarah`, with the bob bun from PR #471) has holes cut where the bob bun covers it: the top right of her forehead and her right cheek. The other five hair pictures were drawn for her earlier head, so they don't cover those holes and their hairlines don't line up with it.
- **Keegan's call (Dec 8):** no code figure of Sarah in the delivered game. This goes to the Designer as an art fix. Nothing was changed in code for it.

## Dec 8, 2026: Fix: Hand in on a room gig did nothing (Keegan's bug report)

### What was fixed

- **Keegan's report:** finishing a job for Dot, tapping HAND IN didn't turn it in.
- **Cause:** the banner at the top of a room gig has an invisible tap area behind it, so taps on the banner don't land on the room underneath. That area was set up after the HAND IN button, so it sat on top of the button and took the tap. Every room gig had this, not just Dot's: her story rooms, her ordinary jobs and the other neighbors' jobs. Outfit gigs and challenges set theirs up in the right order and were fine.
- **Fix:** the banner's tap area is now set up first, under the button, so HAND IN takes the tap. Taps on the rest of the banner still stay off the room.
- **Check:** the visitors test now starts one of Dot's room gigs and taps HAND IN with a real touch, then checks that the result card opens. It fails on the old code and passes now.
- For the first 3 seconds after Dot's first visit, the "new memory" pop can also cover the button; tapping it opens the memory book. That's as built; it fades on its own.

### What's left

- Nothing for this bug. On Dev only; release when Keegan says so.

## Dec 8, 2026: The family Christmas tree (Dev prompt Dec 8 groups, Job 3)

### What was built

- **`family-christmas-tree`** is in the catalog. It's built like the Christmas tree: Holiday tab, floor, 1 × 1, about 66 high, it twinkles, 8 frames. It's the Family Christmas set's signature piece, so it's the first piece of that set to unlock, at visit 2.
  - The paintable part is the tree skirt.
  - Its code drawing shows a big tree on a grey skirt, with a popcorn garland, felt hearts, salt-dough stars, twinkling lights and a paper star.
  - It's a set piece, not the season's tree: Christmas morning still puts out the ordinary Christmas tree.
- **Its picture is switched on.** Its entry moved from `art-pending.json` into `art.json`, with the 27 bulb spots for the twinkle, front and back. The lights twinkle in code at those spots, like the Christmas tree's.
- **Anchor fine-tuned:** 47, up from the guessed 44. At all four turns, the picture's bottom now sits on the code drawing's bottom, centered. The coverage and 10% size checks pass.
- **Check:** the group test now checks that the family tree is a twinkling Holiday floor piece with a paintable skirt. It also checks that it heads the Family Christmas set and draws in pictures with 27 bulbs front and back.
- **Bible:** with the sixth set whole, the To do line "Group visits and six more stories" is ticked.

### What's left

- The other signature pieces' pictures (To do "Six signature pieces").

### Changes from the spec

- None.

## Dec 8, 2026: The ginger beard, the four photo hairstyles in the Creator, kid hair pictures (Dev prompt Dec 8 groups, Job 2)

### What was built

- **Bearded heads keep their own beard.** The beard on a bearded head (`head-ginger-grin-beard` and the other three) now takes the row's own beard color, `beardTint`. With no beard color it stays as drawn. It never takes the hair color, so brown hair over the ginger beard draws both right.
- **The four photo hairstyles are in the Creator.** Each one shows only for the people it fits:
  - the bowl cut (`kid-bowl`) for kid boys;
  - the kid bob (`kid-bob`) for kid girls (a nonbinary kid gets both);
  - the bob with bangs and the high and tight for grown-ups and elders.
  When the age or gender changes and the hairstyle no longer fits, it turns into the style it's drawn from (kid bob to loose bob, bowl cut to short crop, and so on). All four keep their code looks for code mode.
- **Kid hair pictures.** A real kid's art block can name `kid-bowl` or `kid-bob` instead of the code cap. A made kid who picks one wears its picture too. A kid with no hair picture keeps the cap. The kid hair sits right on the kid heads, and the high and tight sits where the buzz cut does.
- **Placeholder:** the dummy kid now wears the kid bob in pictures, and a second dummy kid wears the bowl cut. Both tag along with the dummy group.
- **Check:** the art check's real-people test now also covers:
  - the ginger beard with brown hair (the hair color never reaches the beard; the row's own beard color does);
  - both kid hairs drawing on the kid's head box;
  - the Creator offering each style to the right people;
  - a made kid in the bowl cut drawing in pictures;
  - the two placeholder kids.
  The art check already knew all four ids.

### What's left

- Nothing for this job. No other kid hairstyle is in `art.json` yet.

### Changes from the spec

- None.

## Dec 8, 2026: Group visits and six more stories (Dev prompt Dec 8 groups, Job 1)

### What was built

- **Group knocks.** A private row with `members` (2 to 4 grown-up rows) is a group. It knocks as one visit, and the knock bubble shows every face. The card says "… ARE AT THE DOOR". The group shares one chat and gives one gig. In the front hall they stand side by side.
- **Who's talking.** A group's pool and story lines can be `{ who, line }`. Each speaker's lines start on a fresh pair, and the name tab above the chat shows whoever is talking. The hearts are the group's.
- **Mostly together.** On a simple visit, 1 visit in 4, one grown-up from the group comes alone with their own pool (Claude default from the spec). That visit counts as the group's visit for the day. A story visit is always the whole group.
- **Kids.** A row with `kid: true` and `groups: [...]` never knocks alone. On each visit by one of its groups it tags along at random, 1 in 2 (Claude default). A group's grown-ups and kids never drop by on their own.
- **Stories.** Any row, single or group, can carry a four-visit story and a set. It plays by the first story friend's rules: 250 coins a gig in Life, the signature piece at visit 2, the rest of the set at visit 4 with the thank-you, then simple visits.
- **Start days.** A row's `day: n` is the day of Life its story starts. With no day, it's day 8, the first story friend's, and that one still waits until all four neighbors have met her. The neighbors now come on days 1, 2, 4 and 6 at the soonest, still in turn. Simple visitors (real people and people she made) start on day 3. One story visit a day, shared by everyone.
- **Six new sets** (new file `stories.js`), each a signature piece and three recolors:
  - Kitchen: a big kitchen clock (new) · mug shelf · gingham café table · hanging planter
  - Sleepover: a toddler bed with a star quilt (new) · toy chest · night light lamp · starry round rug
  - Jam den: a lava lamp whose blobs rise and fall slowly (new) · jam den cushions · jam den record player · tapestry
  - Pride: a pride flag on an iron wall bracket, rippling (new) · velvet loveseat · silver mirror · pastel rug
  - Little family: a baby swing that rocks gently (new) · glider chair · blanket basket · soft round rug
  - Family Christmas: the family Christmas tree (Job 3) · family stockings · long holiday table · plaid rug
- **Recolors.** Each recolor is its own catalog row with its own id, name, set and colors. It draws as its closest existing piece: in code with that piece's drawing, and in pictures with that piece's picture, recolored by the part map (spec 012, part C). The engine's new `StudioArt.alias` lets a second id use an existing picture. The pieces each one copies:
  - mug shelf ← open shelves; gingham café table ← bistro table; hanging planter ← hanging plant
  - toy chest ← costume trunk; night light lamp ← mushroom lamp; starry round rug ← round rug
  - jam den cushions ← floor cushions; jam den record player ← record player; tapestry ← macramé hanging
  - velvet loveseat ← loveseat; silver mirror ← mirror; pastel rug ← wool rug
  - glider chair ← rocking chair; blanket basket ← laundry basket; soft round rug ← round rug
  - family stockings ← stockings; long holiday table ← long dining table; plaid rug ← wool rug
- **Placeholder.** `private.example.js` has a dummy group: two dummy grown-ups, a dummy kid, a dummy four-visit story from day 3 and the Kitchen set.
- **Check:** a new test plays it all. The group knocks as one with every face, and the kid tags along only with its group. The chat says who's talking. A grown-up comes alone about 1 in 4. The story runs from day 3 in four visits at 250, with the signature piece first. It also covers the new start days and checks that the six sets are in the catalog.

### What's left

- The Family Christmas set's signature piece, the family tree, comes in Job 3. The To do line "Group visits and six more stories" gets ticked then, once all six sets are whole.
- The signature pieces' own pictures (bible To do "Six signature pieces", art work). Until they come, the clock, toddler bed, lava lamp, pride flag and baby swing draw in code. The pride flag's picture switches on when it's delivered.
- A recolor of a piece that's still code draws in code too (hanging planter, toy chest, velvet loveseat, glider chair, blanket basket, long holiday table). It switches to the picture when its base piece does.
- `node tools/check.js --private` can't run here: the real `src/private.js` lives only in Keegan's files.

### Changes from the spec

- The "mug shelf" is the open shelves recolored: the closest piece, but its dishes are plates and cups, not hanging mugs. The "tapestry" is the macramé hanging recolored, since the cat tapestry has no paintable part. The family stockings hang on the wall without a mantel: no piece has a mantel to recolor.
- The script order changed: `challenges.js` now loads just before `stories.js`, because two recolors copy its pieces.
## Dec 8, 2026: Keegan's answers on the dinner plate, the missing builds and oval faces (Dev prompt Dec 7 people, after Jobs 3 and 7)

### What was built

- **Dinner on its plate** is switched on in pictures. Its picture is 16 px wide to the code's 13, past the 10% size rule, and Keegan said that's fine. The art check names it as the one exception.
- **The builds with no body picture borrow the nearest drawn one** (Keegan: nearest for now, marked to get their own later):
  - a curvy woman wears the broad woman's body;
  - a broad man wears the sturdy man's body;
  - nonbinary people wear the women's bodies and heads (slim, sturdy, and the broad body for curvy and broad), so every piece of clothing suits them.
  These stand-ins are listed in `SS.STAND_IN` (`pixart.js`) so they're easy to swap once their own bodies are drawn.
- **Oval-faced adults** wear the round head (Keegan's pick), since the oval heads are Sarah's and Keegan's own, with their faces drawn in. A beard follows the head it's on.
- **Boot time:** listing the pictures at boot went through every picture once for each id. With about 7,700 pictures switched on after Jobs 3 to 7, boot took close to a second, against 0.3 s in Job 2. It now groups them once (`engine/art.js`), and boot is back to about 16 ms.
- **Two fixes this turned up.** With more people now in pictures, the Creator check found two gaps:
  - A made person with a tattoo or birthmark is meant to stay code, but the test for it read them the wrong way, so it never stayed code. Fixed.
  - Every Creator slider (eye size, jaw width and so on) now keeps the person in code too, not just the build and height sliders. The pictures can't reshape a face, so a slider would otherwise do nothing.
  The Creator check now expects two pairs to look alike in pictures, as Keegan picked: oval and round faces, and curvy and broad women.
- **New art check** for made people (Job 7 had none): every build and face shape, the stand-ins, oval heads, beards, drawn faces and fitted clothes in pictures, and the looks that should stay code.

### Marked for later

- Their own bodies for a curvy woman, a broad man and nonbinary people. Then change `SS.STAND_IN` and the `BUILD` map in `pixart.js`.
- A nonbinary kid or teen stays code: there's no young stand-in yet.

## Dec 8, 2026: Style cards from the pictures, bigger tap areas, real colors on the dots (Dev prompt Dec 7 people, Job 8)

### What was built

- **Style cards, option B** (Keegan's pick, Dec 7): when people are in pictures, each clothing card's icon is the piece's own front Style picture. It's cropped to its drawn pixels and shrunk to fit the 26 × 22 icon spot, keeping its shape (nearest pixel, never enlarged). It's painted in the card's first color and cached. The drag ghost uses the same icon. Made people's cards use the picture for their gender (Sarah's or Keegan's), and kid pieces use the kid bodies'. In code mode, and for a piece with no picture, the code icon stays.
- **Tap areas:** a tap that misses every button now goes to the nearest small button whose tap area, padded out to 32 × 32 screen pixels, holds it. This covers every screen, because it's done where taps are matched to buttons (`game.js`), not button by button. A tap that lands on a real button still goes to that button, so neighbours never steal taps from each other.
- **Color dots:** on the Style cards and the furniture catalog, a piece in pictures shows its picture's real main color in each swatch. The game measures it by painting the main part a second time in a far-off color and averaging the pixels that change. In code mode the dots keep the code colors.
- **Check:** a new test checks the 32 × 32 tap areas on the Style, catalog and Creator screens at 430 × 932, the picture icons and their cache, and the dots in both art modes.

### What's left

- Nothing from Job 8. The hair cards keep their code heads, since the job named clothing cards.

## Dec 8, 2026: the Creator's people in pictures (Dev prompt Dec 7 people, Job 7; PRs #472, #482)

### What was built

- **Clothes fitted in code at load** (`src/fit.js`, Keegan's pick on Dec 7). Each piece drawn for Sarah's or Keegan's body is reshaped onto the six adult Creator bodies (women: slim, sturdy, broad; men: slim, sturdy, curvy), following the Designer's Python reference. Neck, waist, crotch and feet are found on each body and view. The rows are mapped through them, and each row is stretched to the body's edges. Shoes keep their shape, coats are warped and tidied, and bottoms grow out to the legs. The part map goes through the same warp, so colors and patterns still work. A fitted piece is made the first time it's needed and kept in a cache. That cache is new in the shared engine (`engine/art.js`, `StudioArt.derive`) and has its own size limit (4 million pixels), so it stays inside Job 2's memory limit. Pieces only she wears never go on men's bodies; kids and teens wear only their own `kid-*` pieces.
- **Head shapes:** a made person's Creator face shape picks `head-<shape>-<w|m>`, or `head-<shape>-<teen-w|teen-m|kid-g|kid-b>` for young people.
- **Beards:** short, full and sideburns pick `beard-<kind>-<shape>`. When a picture beard is drawn, the code facial hair comes off.
- **Drawn faces:** the Face tab has a new **DRAWN** row under the shapes. It offers CODE FACE plus every drawn face whose `creator` field matches the person's shape, gender and age (elders take the adult faces). If the shape or gender changes later, the pick is kept in the save but not drawn, and changing back brings it back. With no drawn face, the person's own code face is drawn over the picture head.
- **Switching on:** a made person, the Creator's draft and a gig's guest are drawn in pictures whenever every layer they wear has one, fitted clothes included. Otherwise they keep their code look, as before. The Creator zooms in on the picture head in the face tabs, and the people lists crop round it.
- **Check sheet for Keegan:** `mockups/creator-fit-check.png` shows every adult Creator body in five outfits, front and side.

### Stays code for now

- A curvy woman, a broad man and nonbinary people (there's no body picture for them yet), and an adult with the oval face (the oval heads are Sarah's and Keegan's own, with their faces drawn in). These are questions for Keegan. (Answered the same day: see the entry above.)
- Stubble, a mustache or a goatee; tattoos and birthmarks; the height and build sliders; teens (no teen drawn faces yet); and a kid in grown-up clothes.
- A man in a piece only she wears (the sundress, the heels).
- Made people on the map: the clothes are fitted at map size too, but map figures for anyone besides Sarah and Keegan are still code (as for real people in Job 6).

### Deviations

- The check sheet uses straight jeans in place of chinos and light-blue sweatpants in place of leggings, because the list has no chinos or leggings pictures.
- Made kids' and teens' hair is a code cap, as in Job 6. The two kid hairstyles from PR #488 (kid bob, bowl cut) are for real people for now, since the Creator's hairstyle list has no kid styles.

## Dec 8, 2026: real people and their drawn faces (Dev prompt Dec 7 people, Job 6; PRs #482, #483)

### What was built

- **A `face` kind in the art list.** The 13 `face-*` entries moved from `art-pending.json` to `art.json`. A face draws in the face slot over the head its `fits` field names, instead of the code face, and tints with the skin. It's offered only on that head; on any other head that person stays code. The art check knows the kind: every face fits a real head and has front and side pictures.
- **Bearded heads:** the beard part of `head-big-grin-beard`, `head-wide-grin-beard` and `head-easy-smile-beard` takes the person's beard color (or their hair color when none is given).
- **`man-body-sleeves`** (#483) is listed as `body-man-sleeves`. It wears every piece the man body wears (his clothes are drawn for the Keegan body). It has no map pictures, so it's for Style size only, which is all real people need today.
- **Hair over the brow:** twists and Sarah's curls on `head-wide-w` aren't offered in pictures. A real person with that pair keeps their code look (`SS.ART_BROW_CLASH`). I chose this over clipping the hair at the brow, which would cut the hairstyle's shape.
- **Real people's rows can point at pictures** (`art` block, `SS.artRowFigure` in `pixart.js`): body, skin, head, face, hair (id, tint, highlight), beard and beard color, and clothes as wardrobe ids with swatches or colors. Glasses, hoops and the claw clip stay code extras, drawn at the face point. When every layer has a Style picture, they draw as a picture figure in the front hall and on the knock card; otherwise their code look plays. The example friend row in `private.example.js` has a generic block (`head-round-w`, `face-bright-smile`, `pixie` tinted `#4a3a30` with grey highlights, a tee, jeans, sneakers and clear glasses), and a new art check draws it front, side and back.
- **Kids:** the kid faces go on the round kid heads and kid bodies. With no kid hairstyles yet, a kid's hair is a short cap in code (`hair: { cap: true, tint }`): the top of their own head picture, down to just above the face's brows, in their hair color with a lighter row for shine. When kid hairstyles come, they replace the cap.
- **PR #488's pictures** (8 more drawn faces, a ginger bearded head, and four hairstyles: bob with bangs, high and tight, a kid bob and a bowl cut) are in too. Like Job 5's three photo hairstyles, the four hairstyles are for real people only, never in the Creator, and each has a code look to fall back on.
- Every body, head, drawn face, hairstyle and beard is now on the allow list. Only Sarah, Keegan and real people with an art block draw from them; made people stay code until Job 7.

### What's left

- Which real person gets which ids goes in at the final private build (`src/private.js`), never in the repo.
- Real people show only at Style size (the hall and the knock card). At map size the drawn faces would vanish, so if they ever walk the map they'd use their code look.

## Dec 8, 2026: pictures that were stuck on a name (Dev prompt Dec 7 people, Job 5)

### What was built

- **Stairs:** the top of every step on all four stair kinds is filled with the `stair-treads` wood picture, tinted by the stair's wood color. The risers, sides and ladder stay code.
- **Garden plants:** every plant with stage pictures now grows through them: seed, sprout, growing, then its own grown picture. The shared stage pictures (`plant-seed`, `plant-sprout`, `plant-growing-short`, `plant-growing-tall`) are looked up through each plant's stage list. Three cases stay code, because there's no picture for them: the seed packet or pot card in the catalog, a thirsty plant drooping, and a plant resting under winter snow.
- **The street:** the five houses, the street trees (leafy, and bare in winter), the lamp posts, the park benches, and the lot fences and rails now draw from their pictures. The houses were delivered as `home-<who>` and were always renamed to `street-<who>`, but they had never been switched on. The trees, lamps, benches and fences were never asked for at all. Black in their part maps counts as fixed, as drawn. Kept in code on top, as their notes ask: snow on the cornice, the string lights, the door wreath and lamp glow at night, the lamp-post glow, wreath and snow cap, the snow line on benches and fences, the falling leaves, and the blinking December bulbs on bare trees. House windows take the night color: lit, or dark for Priya's blackout.
- **The "home" wall sign:** delivered as `home-sign`, which the street rule above wrongly renamed to `street-sign`. That rule now only touches house pictures, so the sign draws.
- **The 13 clothes with their own part names** (caps, leopard sweater and the rest): Job 1's one-part rule already handles them. A piece whose picture has one paintable part takes the color of its main game part. The art check finds no mismatched part names.
- **24 new wardrobe pieces** (`style.js`): both pajama sets as a separate top and pants, the black polo, light blue button shirt, black zip jacket, cardigan over a striped top, green swirl kimono, black slim jeans, black canvas sneakers, and the 12 kid pieces. Each has a slot, swatches and a code look borrowed from the nearest kind, so made people (still code until Job 7) can wear them. They're never offered to Sarah or Keegan, because the bible's Clothing list doesn't have them. The kid pieces only go on kids and teens: the dress and swimsuit on girls, the button shirt and swim trunks on boys, both on a nonbinary kid. The new red tartan top and pants sit in the Holiday tab beside Sarah's one-piece Christmas pajamas, which stay as they are.
- **3 hairstyles from Keegan's photos** (`blonde-low-ponytail`, `dark-wavy-shoulder`, `dark-wavy-swept`): they now have game entries, drawn in code on the nearest shape (ponytail, bob, crop). They're kept out of the Creator's 24, for real people in Job 6. The handoff counted 4, but only these 3 had no entry.
- **Sideburns at map size:** the front picture is empty on purpose (two pixels of hair shrink away). It counts as covered, like a beard's back.
- **Oak and walnut floors** borrow the planks picture (a `file` field in the art list, the way the six papers borrow rose), in their own wood colors unless the room has a palette color. Art list entries only, no pixels changed.
- **Checks:** the art check now knows shared stage pictures and the stair treads, treats black on street pictures as fixed, and skips pieces for others and kids when it checks Sarah's and Keegan's coverage. The wardrobe check counts the bible's 98 pieces apart from the 24 new ones, and fails if Sarah or Keegan is offered one of them.

### Changes from the handoff

- The pajama sets were drawn as a top and pants, but the bible's Christmas pajamas are one piece. So the new top and pants are separate pieces for made and real people. Sarah's own pajamas keep their one-piece picture.

### Still stuck (art check)

- Part maps that disagree with their pictures on a few pixels: `door-arched` (front), `digital-piano`, `round-chair`, `floor-mirror`, `garden-gnome`. These need a fix from the art thread, since pixels aren't changed here.
- `plated-meal` is still 16 px wide against the code's 13 (Job 3's question to Keegan).
- `man-body-sleeves` has no game body yet (Job 6).
- Not ready: `monstera`, `snake-plant`, `stove`, `wall-clock`, `mugs`, `window-plants-shelf`, `cloud-mobile`, `hanging-plant`, `sun-catcher`, `fiddle-leaf-fig`, `big-fern`, `tea-cart`, `hedge` and `pothos-shelf` miss a view, state, prop or effect, so they stay code.

## Dec 8, 2026: the cats (Dev prompt Dec 7 people, Job 4; PR #479)

### What was built

- **Both party-hat colors:** on Sarah's birthday both cats wear pink, and on Keegan's both wear green. A cat in its own color uses its party pictures. In the other color it now uses the new ones (`louie-party-green-*`, `ralph-party-pink-*`).
- **Anchors re-checked** after the lower walks and curls: every picture pose stands on its foot point, which is the floor or the top of whatever it sits on. A new check fails if any pose's feet are more than 2 px off.
- **New coverage check** (`SS.catArtMissing`, `tools/art-check.js`): it lists every pose and outfit the game draws a cat in that has no picture yet. Still code by design: a hat on the curl, and Ralph with a hat and his bowtie together.

### Not switched on: the coverage check doesn't pass

The cats stay in code until these 15 pictures exist:

- Louie: `louie-santa-flop`, `louie-party-flop`, `louie-party-green-flop`, `louie-santa-box`, `louie-party-box`, `louie-party-green-box`
- Ralph: `ralph-santa-flop`, `ralph-party-flop`, `ralph-party-pink-flop`, `ralph-santa-box`, `ralph-party-box`, `ralph-party-pink-box`, `ralph-bow-curl`, `ralph-bow-flop`, `ralph-bow-box`

On Christmas Day both cats wear the Santa hat all day. Without the flop and box pictures they'd switch between picture and code as they change pose, so they stay code for now.

### What's left

- The 15 pictures above, from the cat art thread. Then add the cats to `SS.ART_ON` and run the art check.

## Dec 8, 2026: Christmas-morning furniture and cooking in pictures (Dev prompt Dec 7 people, Job 3; PR #480)

### What was built

- **Pieces that change now draw from their state pictures** (`SS.ART_STATE` in `pixart.js`):
  - the Christmas gifts: wrapped in each of the four colors, or opened with the lid off. The sparkle over an opened gift stays code;
  - the easel: blank, then sky, hills, and the sun and flowers as she paints; the craft canvas going cream; the back of the canvas while she works behind it;
  - the studio easel: blank while he starts, then the wall and sill, the pot and leaves, the cactus. With no painting going on it shows the finished one, as the code does;
  - the fridge: door open while she looks in, with its notes and magnets hidden while it's open;
  - the cat bowls (empty or full) and the litter box (clean, or one to three clumps), from the chore or today's feeding;
  - the plated dinner: full, half eaten, crumbs, with a code sparkle over a full plate (built, but not switched on yet: see below).
- **Small code touches over pictures**, pinned to the prop pictures so they sit right in every turn: the gap on the bookshelf's middle shelf while she reads a book, and the laptop's typing screen on the desk (lines of text, or a cat's one letter over and over).
- **Props as pictures:** all 41 prop pictures (mugs, books, pillows, laundry, the paint palette and more) are on, drawn at their pieces' prop points only with Props on.
- **Switched on:** about 90 pieces that now pass every check, including the beds, sofas, tables, chairs, counters, dresser, bath tub, Christmas tree, cat trees, the refitted wool rug and framed print, the herb pots and cat bed, the yard pieces and the four winter Ours crafts (felt ornaments, paper star lantern, snowflake garland, pinecone wreath).
- **Cooking switches to pictures, whole:** the dishes (1x on the recipe card, 2x on the plated card), the cast-iron pan on the burner, her cutting board with the ingredient she's chopping coming off in slices, and Keegan's board and knife. The bits in the pan, the browning, sizzle and steam, the stove and the tiled wall stay code.
- The broth and milk cartons were in the folder but not in the art list, so I listed them (`chicken-broth`, `milk-carton`), and the pot pie and lasagna soup use them.
- **The art list now reads `states`** (for example `"states": ["open"]` gives `fridge.front.open.png`). The Dec 7 state pieces used it, but the build didn't read it yet, so they had looked "not ready".
- **Easel props:** the paint palette was drawn for both easels but had no spot on them, so I gave it one on each tray (front) and on the ledge seen from behind (back).

### Changes from the spec

- Keegan's cutting board and knife on the cooking screen are 1x, not 2x, so his half still fits beside her board on a 240-px screen.
- The bookshelf's "book out" state is a small code gap over the books picture rather than its own picture (there is no `out` picture).
- The recolor check now lets a pattern not show where a part is almost hidden from that side (under 16 pixels: a seat behind its backrest, the soil behind a planter's lip). That covers the sofas' dots at turns 1 and 2 (known, per the prompt), and the same thing on the club armchair, wicker chair and planter box.

### What's left (still code)

- **Dinner on its plate:** its picture is 16 px wide, where the code plate is 13, so it fails the 10% size rule. Keegan's call whether that's fine.
- **The digital piano, round chair, floor mirror and garden gnome:** their part maps and pictures disagree on a few edge pixels (2 to 19), so they go back to the furniture art thread for a fixed part map.
- Moving pieces still waiting on effects: the stove, wall clock, mugs (steam), window plants shelf, cloud mobile, hanging plant, sun catcher, tea cart and the growing plants.

## Dec 8, 2026: memory on the iPhone (Dev prompt Dec 7 people, Job 2)

Turning people on put about 3,800 pictures in the game. Before this, every switched-on picture was decoded at boot and the recolored copies were kept with no real limit, which on an iPhone can get the page closed by Safari, looking like a crash.

### What was built

- **Pictures load as they're needed** (`engine/art.js`): only the title's pictures, the first-open gift and the porch touches over the title decode before the title shows. Everything else decodes the first time it's drawn. While it loads, that thing draws in code for that moment, then switches to its picture, so nothing is ever blank.
- **A shared cache with a size limit** (`engine/cache.js`, new, for any game): it forgets the least recently used canvas once it holds more than its limit, counted in pixels. It now holds:
  - the recolored pictures (16 million pixels, about 64 MB at most);
  - the prepared part maps (4 million pixels' worth);
  - each placed piece's drawing (`SS.pieceSprite`, 8 million);
  - the tinted copies (`StudioRig.tinted`, 2 million; games without `cache.js` keep the old behavior).
- **No loading screen needed:** boot takes about 0.3 seconds, under the one-second line in the prompt. The gift and the title never wait on anything else.
- **New check** (memory walk in `tools/art-check.js`): the game opened the way she opens it, then every floor and the yard, every catalog tab and page, the Style screen in every tab for both of them, all 19 dishes and the street. It fails if a cache goes over its limit or the boot pictures take over a second.
- The other checks ask for every picture up front (`SS_ART_EAGER`), so they test pictures, not timing.

- **Bug fix (found by the checks):** a save made in the middle of the towel-walk scene could keep the bed unmade. The game puts that back after a load, but only when no scene is playing. So a night in started straight after loading played its end scene with the bed still unmade, and the check failed now and then on a busy computer. A scene now tidies the room before it starts.

### What I measured

- Boot: 14 of 3,828 pictures decoded before the title, in 307 ms.
- After the whole walk: 252 pictures decoded. The caches peaked at about 1.6 million pixels together (about 6 MB): recolored pictures 0.3, part maps 0.7, pieces 0.6. Nothing had to be let go.
- For comparison, all of the game's PNGs decoded at once come to about 38 million pixels (about 146 MB).

### Changes from the spec

- Spec 012 part B says the game decodes the pictures at boot. The Dec 7 prompt changes that to loading on first use. I started the recolor limit at 24 million pixels and tuned it down to 16, since the walk never came near it.

### What's left

- The real-phone test (Dec 20 to 22): play a long time and watch for a reload or a stutter.

## Dec 8, 2026: Sarah and Keegan switch to pictures (spec 012 part G; Dev prompt Dec 7 people, Job 1)

### What was built

- **Sarah and Keegan are pictures now**, on the map (standing, walking, every pose), on the Style screen, and on the screens outside the home. Made people, neighbors and real people stay code until Jobs 5 to 7. Anything she wears without a picture still turns her whole figure to code for that moment, as spec 012 part G says.
- **Their own drawn faces** (studio PR #471): Sarah's and Keegan's heads have the face drawn in (`face: "drawn"`), so the code eyes, brows, nose and mouth no longer go over them on the Style screen. Glasses, hoops, the claw clip and tee prints still go on top.
- **Poses use their drawn faces too** (studio PR #473): the code eyes and mouth added in the Dec 7 pose fixes are switched off on the pose pictures.
- **Sarah's day hair is her curly bob with the top bun** (`sarah-curls`), in new games and when her outfit is reset. It's first in her hair list. The pinned curls stay in the list. Old saves keep whatever hair she has. In code art it draws as the pinned curls.
- **Keegan's colors are unchanged** (Keegan, Dec 7).
- **Skirt poses** (studio PR #478): when Sarah wears a dress or a skirt, her sitting and action poses use the knee-length skirt pictures. A dress colors the top and the skirt, and a skirt colors the skirt, with her top coloring the top. The Christmas pajamas are a dress with trousers, so they keep the trousers picture. The hug and the kiss keep trousers (there's no skirt version).
- **Cooking, the street and the visitor chat** now use the same picture-or-code switch as the home:
  - Cooking: Keegan is his Style picture at 1:1, head at the same height the code head was, with the same bob.
  - The street: Sarah walks the block as her map picture (walking steps too), and her lot card shows her picture. Her winter scarf sits under her chin on either figure.
  - The visitor chat: Sarah is her Style picture at 1:1.
  - No other screen called the code figure directly (the rest already go through the switch).
- **Clothes with one paintable part under their own name** (the caps, leopard sweater, turtleneck, cardigans, camp shirts, puffer, heels and shorts: `knit`, `cap`, `shell` and so on) take the piece's main color and pattern. That was needed for people coverage to pass, and it's the "map them in code" half of Job 5's 13 clothes.
- **Keegan's chest and arm hair** (his body picture's `hair` part) takes his hair shade. The light cuffed jeans' gold button is named `button` in the art list (no pixels changed).
- **New checks** in `tools/art-check.js`: no code face over a drawn face; Sarah's curly bob in a new game, pinned still offered; cooking, the street and the visitor chat draw pictures; a dress or skirt picks the skirt pose, the pajamas don't; poses are on by default and off with `?art=code`. The "drawn without Keegan's body" check now skips Sarah's own pieces (#465).

- **Paint on parts a picture doesn't have:** most clothing pictures have one paintable area, where the code lets her paint the sleeves, collar, brim, straps, hem, buttons or sole on their own. If she paints (or patterns) a part the picture can't show in that view, that person draws in code, so her choice still shows (bible: paint mode colors each part). Plain swatches and the main color stay pictures.
- **The older map checks** (the Dec 1 sweep) now allow a picture's shading when they look for her hoodie and skirt colors on the map, and check she's her picture figure instead of matching the code mockup pixel for pixel, when pictures are on.

### What I saw

- Contact sheet of both of them in 10 outfits (tee and jeans, a dress, a skirt, a coat, a hat, the plaid pajamas, a puffer, a mini skirt, a slip dress with a denim jacket, a sundress with a bucket hat): Style front, side and back, standing, walking, from behind and every pose. Every one draws in pictures; skirts and dresses sit and kneel in the skirt pictures; hats stay on in poses.
- Cooking, the street, the visitor chat and the Style screen at 430 × 932, 375 × 667 and 320 × 480: all pictures, nothing cut off apart from the visitor chat's dialog box covering her shins on the smallest screen, as it did the code figure's.
- A code-drawn person (Dot) next to the picture people: each keeps its own size and it reads fine.

### Changes from the spec

- **No code blink on the pose pictures.** The prompt says blinks stay code over the drawn eyes, but the pose pictures' faces are a few pixels with no eye pixel to find, so a code blink would land on the wrong spot. Standing and walking on the map still blink.
- **The map keeps its code eyes and mouth.** The map-size head pictures have no features drawn (measured: skin and outline only), so turning the code face off there would leave a blank face. Job 6 says the same for faces at map size. The Style screen had no blink before, so nothing changes there.
- **Not switched on yet:** the 27 pictures with no wardrobe entry (the two pajama sets, the kid clothes and the rest of Job 5's list). Nobody can wear them yet, so nothing turns to code because of them.

- **Held back: the sage bucket hat.** Its front part map is nearly all fixed (3 paintable pixels), so its color can't change from the front. Wearing it draws that person in code until the people art thread sends a fixed part map. The light cuffed jeans' button and the sneakers' sole are named in the art list but have no pixels in Sarah's pictures, so painting them draws her in code too.

### What's left

- Jobs 2 to 8 of the Dec 7 prompt. Job 2 (memory on the iPhone) is next, before the phone test, since this switch-on adds a lot of pictures.

## Dec 7, 2026: together moments, parts 4 to 6 (Dev; private build only)

### What was built

- `src/moments.js` (part 4): short repeatable notes on pieces (not filed in the book), texts at the top of the screen while she scrolls, one more together scene, and brighter candles in a warm-lit room.
- `src/lived.js` (part 5): small everyday moments with the cats and the two of them that make the home feel lived in.
  - The cats' flop and box pictures are now used, with code versions.
  - Three new bubble icons.
- `book.js` (part 6): `SS.extraMoment` adds extra pages after a chapter's moments. Each fires once, with a date and a snapshot. They aren't counted toward the chapter and bring no reward. Their names come from the private data.
- All words and which moments are on come from the private data. The placeholder plays none of them.
- Checks: each moment plays where it fits and ends cleanly, the pages work, and nothing changes with the placeholder.

### Changes from the spec

- A few small simplifications, noted in Keegan's private files.

### What's left

- Keegan's playtest on the private build.

## Dec 7, 2026: together moments, part 3: variations on existing together actions (Dev; private build only)

### What was built

- `src/cuddles.js`: variations on together actions that already exist, and two short scenes of their own. Which ones are on, and all the words, come from the private data. With the placeholder, every action plays exactly as before.
- Two small hooks in `agents.js` make this work: one on each tick of a started action, and one at its end.
- Cats sometimes join in, or wander through.
- Pair pictures follow the same switch as the hug pair. They're placed on the normal seat line or on the mattress. If a picture doesn't fit a piece, the code version plays, or else a simpler variation.
- Checks: each variation plays and leaves nothing behind, and with the placeholder nothing changes. In the private build, every sofa and bed piece is checked in all four turns, with a sheet saved to `dist-private/`.

### Changes from the spec

- None. In the check sheet, one turn of the test home has a plant in front of the sofa, so that column is partly hidden. The fit is still checked by code.

### What's left

- Parts 4 to 6.

## Dec 7, 2026: together moments, part 2: small touches (Dev; plays in the private build only)

### What was built

- **Light scenes** (`SS.TG.play`): a few seconds that play around whatever she's doing. They never stop her and never hold taps. A tap ends one at once, and Keegan goes back to what he was doing.
- **A quick tap** (`src/touches.js`): when he walks right past her, now and then one gives the other a quick tap. You see a small hand, a hop, a bubble, then a line from the private list.
  - About one time in three she gets him first.
  - A cat close by walks off slowly, unimpressed.
  - At most once an hour.
  - With pictures on, it's a pair picture standing on the hug pair's floor line, flipped to face either way.
- **Idle touches**, every 10 to 20 minutes while both are idle within 4 tiles. Each fits what they're doing:
  - a heart sent across the room, which pops on a cat's head if one is in the way
  - a wink and a line
  - a look while she paints, crafts or reads
  - a hug at the stove while he cooks (Ralph turns up)
  - a kiss on the head while she reads or scrolls
  - a hug that sways a pixel in the evening, with music notes, and Louie walking through halfway
  - a mug brought over in the morning
  - a throw over her if she's lying on the sofa, with the nearest lamp turned off
  
  Picks don't repeat until each has played.
- **After the charger hunt**, he comes over with a kiss on the head.
- The pacing (minutes and the chance) is read from the private data.
- **Checks**:
  - each touch plays where it fits, finishes, and leaves nothing behind
  - none starts before 10 minutes, or with him across the room
  - the quick tap plays when he walks past her, and not again within the hour
  - a tap ends a touch
  - with the placeholder, nothing plays

### Changes from the spec

- The wink is a bubble with a line. There's no wink drawn on the face yet.
- The charger touch comes after she finds the charger herself, since he doesn't hand his over anywhere in the game today.

### What's left

- Parts 3 to 6, as in part 1's entry.

## Dec 7, 2026: together moments, part 1: the scene runner and the first together scene (Dev; plays in the private build only)

Keegan's call, Dec 7. Which moments are on, all their words and all their pictures live in the private data only. The public build has the systems, and its placeholder turns everything off, so it plays none of them.

### What was built

- **A scene runner** (`src/together.js`). It plays a list of steps one after another:
  - walk both of them to a piece, side by side, with a small heart between them now and then
  - warm a room's lamps, and walk any cat out of the room with a tail flick
  - shut the door, with the view staying outside it, and hang a small prop on the knob
  - float hearts from under the door while a cat talks to the door and the other waits nearby
  - fade to black with a line, fill needs, play an end scene, then fade back in
  
  Taps wait while a scene plays.
- **Rooms with no door.** The top of the stairs stands in for the door (Keegan's pick, Dec 7). The prop hangs on the banister, the view stays on the landing below, hearts float down the stairwell, and a cat sits on the bottom step.
- **The first together scene.**
  - It's a together action in Keegan's bubble, in the evening and late at night, once a day.
  - Now and then in the evening he asks her instead. She can say yes or no, and no changes nothing.
  - Afterwards both get a soft sparkle for an hour.
  - The clock stays on the phone's real time. The needs move as if an hour went by (Keegan's pick, Dec 7).
- **End scenes.** The private list names which ones play. They're picked without repeats until each has played. They're built from the steps above plus:
  - the cats waiting outside the door, or taking a warm spot
  - resting in bed (this one stays until she taps something else)
  - a towel, an unmade bed, small heaps on the floor
  - a snack at the open fridge
- **Code effects anyone can use:**
  - stray hairs, a towel, a carried mug, a tail flick
  - an unmade-bed rumple over any bed
  - small floor heaps tinted from what each of them wears
  - bubbles with a few words, and a slow-blink bubble
- **Pictures from the private file** follow the hug and kiss pair-picture switch (Keegan's pick, Dec 7). Until people pictures are on, every moment plays its code version, and `?art=all` previews the pictures. The unmade picture is a state of the double bed's own picture, so it shows only when that picture does, and it recolors the same way.
- **Checks.**
  - A new section plays the scene with each end scene.
  - It checks that the view holds outside the door, plus the prop, the hearts, the line, the needs, once a day, his ask and a "no", and the unmade bed.
  - It checks nothing is left behind: no hidden people, held cats, props, unmade bed or warm lamps.
  - With the placeholder, it checks that nothing is on.
  - `node tools/check.js --private` runs the whole check on the private build.

### Changes from the spec

- None to the rules. The unmade bed picture uses the double bed's own anchors from `art.json`, since it's the same size as the double bed's pictures.

### What's left

- Part 2: small touches when both are idle nearby.
- Part 3: more kisses and cuddles, with every picture checked in all four turns on every seating and bed piece.
- Part 4: notes, texts, a second scene, and the room light.
- Part 5: everyday cat and couple moments.
- Part 6: memory book pages, and the full check on the private build.
- A phone test once people pictures are switched on.

## Dec 7, 2026: the pose check fixes: hats, faces, coats and patterns in the pose pictures (Dev, people not switched on)

From the Designer's pose check (every pose in 10 outfits, Dec 7).

### What was built

- **Hats stay on in a pose** (item 3, the first option): the hat she or he wears is pasted from the standing map picture onto the pose's head, in its own colors. A side pose wears the hat's front picture (hats have no side map picture), a back pose its back picture. In the hug and the kiss each one keeps their own hat. Asleep in bed the cap is off, as before.
- **Faces on the pose pictures** (item 4): the map face (two eyes and a mouth, Sarah's blush) is drawn on each pose's head, and it blinks like standing. A side pose shows one eye and the corner of the mouth. Reading lowers the eyes a pixel. No face from behind, asleep, or in the hug and the kiss (eyes closed there, as in the code poses).
- **Head points for every pose picture**: each pose's head and face box is measured from its part map and kept in `art.json` (`heads`), so the face and hat land on the head in every pose.
- **Coats** (item 1): a coat is the pose's top, and its sleeves too unless it has none (the puffer vest shows the shirt's sleeves). This already worked for every coat the game sells. The coats seen vanishing in the pose check are wardrobe pictures the game doesn't sell yet (`striped-top-cardigan` and `black-zip-jacket`), so the pose can't know them. That's part of the wardrobe gap work (item 6).
- **Patterns** (item 2): a patterned piece shows in its most visible color: its own color, or the pattern's second color when the pattern covers more than half of it. The red tartan Christmas pajamas stay red. The white ones in the pose check were the `christmas-pajama-top` and `-pants` pictures, which the game doesn't sell yet either (wardrobe gap work). Without a top the pose falls back to the plain underlayer, which is why they looked white.
- A new art check: every pose picture has head points, the hat stays on, the face blinks, and a coat and the tartan pajamas keep their colors.

### Changes from the spec

- None to the rules. The hat is the standing hat pasted on, not redrawn per pose, so on a bent head (kneeling, the litter) it sits square rather than tilted.

### What's left

- Item 5 (dresses, skirts and shorts show as full-length trousers in poses) is flagged only. Fixing it needs leg variants of each pose picture.
- Item 6 (Keegan's map figure falls back to code in `black-canvas-sneakers` or `black-zip-jacket`) stays with the wardrobe gap work.
- If the pose pictures are redrawn with faces, the drawn face can be turned off then.
- Switching people on (after Job 3), then a phone test of the poses in Life.

## Dec 7, 2026: action poses in pictures (Keegan's pick "B with recolor"; Dev)

### What was built

- **The 15 pose pictures in the game** (`pixart.js`, `SS.artMapPose`): when people pictures are on, sitting, kneeling, reading, eating, painting, stirring, the gift, the cats' bowl, the litter, typing, gaming, napping, the hug and the kiss draw from their pictures. They're recolored from what each one is wearing:
  - red: the top;
  - green: the sleeves (the sleeve color on long sleeves, otherwise skin);
  - blue: the bottoms;
  - yellow: the shoes (skin when barefoot);
  - magenta: the skin;
  - cyan: the hair (Sarah's copper);
  - outlines and props stay as drawn.
  - A dress shows as top plus bottoms in the dress color, and a skirt as bottoms in the skirt color.
- **The hug and the kiss** are one picture of the pair, with Sarah on the left and each one's top and bottoms recolored. The code's separate arms over the pair are skipped while the pair picture is on. The hearts and the bar stay.
- **Anything without a picture stays code**, so nothing is ever dropped: reading or stirring with her back to you, standing up to snack, the phone, lying in bed under the covers.
- These stay "delivered, not switched on" like the rest of the people pictures. Check them with `?art=all`. A new art check draws every pose for both of them, makes sure the top follows the outfit's color and that the pair picture is on, and that they're off without `?art=all`.

### Changes from the spec

- The poses are whole-figure pictures recolored by their part map (Keegan's pick "B with recolor", Dec 6), not code arms over the layered figure.
- The pair's skin, hair and shoes stay as PixelLab drew them. One part color can't be both Sarah's and Keegan's.
- Short sleeves show as skin in the pose pictures. The pictures draw the whole arm in the sleeve part, so only long sleeves keep their color.
- Patterns (Keegan's plaid, prints) show as the top's main color in a pose. His beard isn't in the pose pictures.
- The faces in the pose pictures have no eyes yet. The code face isn't placed on them (that waits on Job 3).
- Keegan's sleep picture lies head to the right, so it's drawn flipped to match Sarah's and the code's.

### What's left

- Switching people on (after Job 3), then a phone test of the poses in Life.

## Dec 7, 2026: a real friend's story and the Curiosity cabinet (spec 008 part D; Dev)

### What was built

- **Story rows for real people** (`people.js`):
  - A real person's private row can carry a four-visit story (`story`, `set`, `thanks`). It plays like a neighbor's: four visits, each a short chat and one story gig, in order.
  - Every story gig is a room gig that pays 250 in Life and nothing in Sandbox. Visit 4 is the bigger room at their place across town, not a home on the block, so no home opens on the street.
- **Their set unlocks in two steps:** one piece when visit 2's gig is handed in, and the rest when visit 4's is. The rest comes with a short thank-you (their private line) after the coins.
- **Pacing** (Claude default from the spec):
  - Their first knock comes on day 8 of Life, once all four neighbors have met her.
  - Their story visits share the one-story-visit-a-day rule with the neighbors.
  - After the story they drop by like any real person.
- **The moment:** finishing their story counts for "First friend's story finished". It doesn't count for the neighbor-home moments or for "Every neighbor's story finished".
- **The Curiosity cabinet set** (`curio.js`), four ordinary catalog pieces, drawn in code:
  - a curio cabinet of specimen jars, a shell, a crystal and a little skull;
  - a reading table under a fringed star cloth, with a card spread and a deck;
  - a brass microscope (tabletop decor);
  - a moon-and-stars wall hanging.
  - Each has 4 or 5 colors, and their props switch off like the other sets.
- **The placeholder:** `private.example.js` has one dummy story friend with a dummy four-step story, so the checks can play it. The real friend's row stays in Keegan's private files and goes in at the final build.
- **New check** (spec 008 D in `tools/check.js`): the placeholder friend knocks only from day 8, once the neighbors have met her; four story gigs at 250 each; visit 4 is a bigger room and no home; the cabinet alone at visit 2, the whole set at visit 4; the moment; then ordinary visits.

### What's left

- The real friend's row (Keegan's private files, at the final build).
- The friend's figure: for now it's drawn in code from their Creator look, like every real person. It moves to the people pictures (#461's layers) when people switch on.

### Changes from the spec

- No mockup exists for the Curiosity cabinet (only `sets-v1`), so the four pieces are a Claude draft in the sets-v1 style. They can be redrawn or turned into PixelLab art if Keegan wants.
- A save from before this update starts counting "day 8" from the first day she plays Life after the update.

## Dec 7, 2026: people coverage, the code extras and the ring lamp (spec 012 part G; Dev)

Getting the people pictures ready to switch on. They stay off until the new picture heads land (Job 3, on hold), so nothing changes on the phone yet except the ring lamp.

### What was built

- **Code extras over the picture stack** (spec 012 part D, step 12): glasses (clear and tortoiseshell), sunglasses, the gold hoops and the gold claw clip stay drawn in code. They go over the picture person, never as picture layers:
  - on the Style screen, at the face point;
  - on the map, glasses at the eyes (sunglasses get dark lenses) and the hoops at the ears.
- **The coverage check** (`tools/art-check.js`):
  - treats those extras as code extras, not missing layers;
  - counts a beard whose back view is empty as covered (from behind you don't see it);
  - prints and tattoos go in the overlay as before, and Keegan's tattoos stay part of his body picture.
- **The ring lamp** now draws from its picture: a glow point at its shade, and it joins the other lamps in the switched-on list. It lights and goes dark with the lamps, like the table lamp.

### What's left

- People coverage now has no gaps. #465 (Sarah's pieces are never on Keegan) merged during this work. The coverage check follows its rule (`SS.herOnly`) and no longer asks for Keegan pictures of Sarah's dresses, skirts and other pieces. Nothing else blocks coverage.
- People switch on once Job 3's heads land.

### Job 3 (on hold)

- Not started, as asked: `SS.codeFace` isn't tuned on the picture heads, and people aren't switched on with the code face. Waiting for the delivery PR's note.

### Job 4: the merged art PRs

- #464 (Sarah's copper hair): checked with `?art=all`. Her hair shows copper, not blonde, on the Style screen and on the map.
- #461 (the photo visitor's layers on the slim man body) merged during this work. It adds pictures only, which stay off until people switch on.
- #465 (Sarah's pieces never on Keegan) merged during this work. Its pieces are out of Keegan's coverage, as above.

## Dec 7, 2026: sound and music (spec 013, parts A to G; Dev)

Sarah's Sim has sound now. Keegan's Suno songs and the real Louie and Ralph recordings come later, so for now every song and every cat sound is a code-made placeholder from the [sound samples page](https://claude.ai/artifact/3J6Z5dijFAGwgc5vtWDPv3). Each real file swaps in just by being there.

### What was built

- **Part A, turning sound on safely** (`engine/sound.js`, shared, so any later game with sound gets the same rules):
  - Nothing plays until her first tap, on the gift or the title. No new Press Start screen.
  - The iPhone audio session is set to `ambient` on purpose, so the game goes quiet on silent and mixes with her own music or podcast.
  - Switching apps or locking the phone fades everything out and pauses it. Coming back fades it in, and the song carries on where it was.
  - If a call or another app takes the sound, the next tap brings it back.
  - If sound is blocked or a file is missing, the game plays on silently with no error.
- **Part B, music** (`music.js`):
  - A placeholder tune for each kind of song: title, morning, afternoon, evening, night, Christmas (Deck the Halls), Halloween, Valentine's Day and the anniversary.
  - The playlist follows the phone's clock in every mode: morning 6 AM to noon, afternoon to 6 PM, evening to 10 PM, night to 6 AM.
  - All of December plays the three Christmas songs in place of the everyday ones (the title keeps its own).
  - Halloween week (Oct 24 to 31), Feb 14 and July 10 each add their song, which plays first when she opens the game that day.
  - Songs shuffle and never repeat back to back. Between songs there are 20 to 40 seconds of quiet.
  - When the time of day changes, the current song finishes first. Going to or from the title fades over 2 seconds. Menus and minigames keep the home's music.
  - Loading: a real song file loads after the title shows, one at a time, and isn't played until it has loaded. Once it has played, it plays offline.
- **Part C, the cats:** a meow when she taps a cat; a meow when Louie or Ralph asks for something (Louie keeps chatting while he waits); a chirp from one of them when she opens the game or comes home; a purr while she pets a cat. Ralph's voice sits lower, since he's bigger. Ralph still leaves the room on screen when the vacuum or mower starts.
- **Part D, sound effects:**
  - Taps on any button or menu row. The D-pad only taps in menus, so sliding the view or walking stays quiet.
  - Two rising notes when a menu, card or the catalog opens, two falling when it closes.
  - A whoosh when she lifts a piece, a soft thunk when it goes down, and a gentle low bump when it can't go there.
  - Coins, an unlock sparkle (new things, a memory book page), a slower warm sparkle for a note from Keegan, the lamp click, water bubbles, the door chime when a visitor knocks, and the gift's rustle and sparkle.
  - Page turns in the memory book and the Guide, the sizzle while the pan is on, and the mower and vacuum only while she drags them.
  - At most four short sounds play at once; fast taps keep only the newest.
- **Part E, room sounds:** a lit fire pit or fireplace crackles, lit candles flutter very faintly, and a napping cat purrs. Only when it's on her floor, on screen and within 4 tiles of Sarah, louder the closer she is, at most the two closest at once, fading in and out over about a second.
- **Part F, settings:**
  - The Start menu's BIGGER TEXT row is now SETTINGS. It opens a small menu card with MUSIC and SOUNDS volume bars (10 steps) and the BIGGER TEXT switch.
  - Left and right change a bar, or tap a step. The speaker at the bar's start sets it to 0. A tap sound plays at the new Sounds level.
  - The title has a small speaker button in the top right corner that turns all sound off and back on.
  - Kept in `ss.sound` for the whole game. A save without it reads as Music 6, Sounds 7, so old saves need no upgrade step. Backup files include it.
  - The Guide's Getting around page has the line about Settings.
- **Part G, checks:** `tools/sound-check.js` (part of `npm run check`) checks that every name in the music, cat and effects lists (`assets/sound/sounds.json`) is in `assets/sound/sources.md`, that a file that's there has its source written down, and that no stray file sits in the folders. It passes with every sound still a placeholder.
- **Shipping the files:** the build copies real sound files to `dist/sound/` and lists them in the page. The launcher ships that folder beside the page. Sound files are left out of the first offline download, because songs are megabytes each. The phone keeps each one the first time it plays.

### What's left

- **Keegan's Suno songs** (16, To do: Suno songs) and **the cat recordings** (To do: Cat recordings). Each goes in `assets/sound/music/` or `assets/sound/cats/` under its listed name, with its row in `sources.md` filled in.
- **The CC0 recordings** for the page turn, sizzle, fire, mower, vacuum and blender, picked by the Designer, into `assets/sound/fx/`. Until then each uses its code stand-in.
- **The phone test** (part G), on a real iPhone: sound starts after the first tap; silent mode on means no sound; her own music keeps playing; locking the phone fades the music; volumes are kept after closing.
- **The blender** has its sound ready, but nothing in the game runs a blender yet, so it never plays.

### Changes from the spec

- **Ralph's code meow, chirp and purr sit lower than Louie's,** so the two placeholders sound like two cats. The recordings replace both.
- **A placeholder song** plays its loop for about a minute and a bit, then the quiet gap follows, as a real song would.
- **The Settings bars** have a small speaker at their start that sets the bar to 0, since tapping a step can only set 1 to 10.

## Dec 7, 2026: Sarah's pieces are never on Keegan (Keegan's call, Dec 7)

### What was built

- **Keegan's call (Dec 7):** Keegan is never shown in Sarah's dresses or other feminine pieces. Every dress, plus skirts, bras and bralettes, heels, leggings, crop tops, halters and blouses (`SS.herOnly`), is now Sarah's only:
  - left out of Keegan's wardrobe in every tab, Holiday included;
  - can't be put on him (`SS.wear` refuses);
  - taken off him in old saves, favorites and pajama outfits, with his own tee, jeans or shoes going back on where something is missing.
- His PixelLab pictures of those 21 pieces (360 files) are removed, and art.json lists them for Sarah's body only. Their recipes say so.

### What's left

- Nothing. Made people (the Creator) can still wear any piece.
## Dec 7, 2026: Sarah's hair is copper in pictures (spec 012, People; Dev, people not switched on)

### What was built

- With pictures on (?art=all), Sarah's hair was tinted with the middle of the code ginger ramp (#d9904f). On a whole PixelLab picture that average reads blonde. Pictures now tint her hair with the copper PixelLab drew it in (hair #a3441f, highlight #d96a32, the average of her drawn styles). The code figure and every other hair shade are unchanged.

### What's left

- Nothing for this fix.

## Dec 7, 2026: the picture figure fits the smallest Style screen (spec 012, part D, People; Dev, people not switched on)

### What was built

- **Keegan's call (Dec 7, option A):** on the 320 x 480 screen, a picture figure that is still too tall after stepping down onto the floor is drawn a little shorter, with crisp pixels and its feet on the floor line. Only that screen changes, and taps on the clothes still find the right piece. Today that's Keegan's picture figure, which was 3 px too tall. Sarah's already fit.
- The fit check now measures the figure as drawn.

### What's left

- People still stay code until their missing pictures arrive (see Dec 6, people ready for their pictures).

### Changes from the spec

- None.

## Dec 6, 2026: people ready for their pictures (spec 012, part D, People; Dev, not switched on)

### What was built

- **SS.artPersonOverlay:** the face, prints and blink go over the picture layers.
  - **Style size:** the face is today's code face, drawn by the same code with only the face strokes let through (`SS.codeFace`): eyes, brows, nose, mouth, freckles, blush, hoops and the Creator's face extras. Every look option keeps working. It's moved onto the picture head at measured points, front and side. Keegan's mouth and nose stud go over his beard picture.
  - **Map size:** the code's own few face pixels (eyes, mouth, Sarah's blush and hoops) sit on the head picture's own box, so walk frames carry them. The map figure blinks as today.
  - **Prints:** her printed words show on the chest and back at Style size, and as two light lines at map size, as in code.
- **Hair names:** two-braids is braids, high-bun bun, wavy-bob wavybob, space-buns spacebuns, half-up halfup, top-knot topknot, curls-headband headband.
- **Photo people (#444):** man-body joins as the plain man body. The photo hair is also the game's hairstyles: short-dark-neat crop, long-brown-highlights straight, auburn-pixie pixie, short-brown-tousled shag, dark-swept-back sidepart, white-short-curls curlytop, long-blonde-waves waves.
- **Men's hair on Sarah's head:** hair drawn on the man body moves by Keegan's offsets (front +2, +16; side 0, +17; back 0, +9), and woman-drawn hair moves the other way on the man body.
- **Head crops:** the people list on the Style screen and the Creator's list crop faces from the picture head's own box.
- **The Style screen fits the 88 x 168 picture figure:** on a short screen the figure steps down onto the floor, never into the tray. A new art check measures it at 430 x 932, 375 x 667 and 320 x 480.

### What's left

- **People stay code.** Coverage fails: 30 pieces in the wardrobe have no picture on either body (long wool coat, pleated skirt, cable sweater, tank top, wide-leg trousers, overalls, joggers, leggings, wrap dress, sweater dress, overall dress, party dress, raincoat, slippers, sneakers, rain boots, sandals, cozy socks, both glasses, gold hoops, claw clip, sunglasses, beanie, scarf, tote, Christmas pajamas, witch hat, heart sweater). Keegan is also missing light cuffed jeans. Keegan's beard has no back pictures. These go back to the people art thread.
- **The Style screen at 320 x 480:** Keegan's picture figure is 3 px too tall for the space between the name menu and the tray. Sarah's fits. This is a layout call for Keegan, and the check will stop people switching on until it's settled.
- **The phone pose** (holding the phone, with its glow) stays code until it has a picture. So do sitting, lying and the action poses (step 4).
- blonde-low-ponytail and dark-wavy-shoulder are visitor-only hair, not game hairstyles yet.

### Changes from the spec

- The map men's-hair offsets are a quarter of the Style ones (front 0, +4; side 0, +4; back 0, +2), because the map figure is about a quarter the size. Keegan gave only the Style numbers.
- Tattoos: Keegan's are painted into his body picture. The Creator's tattoos belong to made people, who stay in code, so the overlay draws none.

## Dec 6, 2026: lamps, screens, candles and lights in PixelLab pictures (spec 012, part D, moving pieces; Dev)

### What was built

- **SS.ART_FX, the code effects drawn over a picture** (`pixart.js`): glow (lamps and lanterns), tv (the screen), spin (the record), flicker (candles), fire (the fire pit) and twinkle (bulbs). Each one copies the code drawing: the same screen colors changing every other beat, the same record and turning dot, the same flames hopping a pixel, bulbs off one beat in four (string lights: one in five).
- **On and off still work.** A lit lamp warms its shade and glows. Many pictures came with their light painted in (lanterns, the light post, the fire pit, the date candles, the jack-o'-lantern's face). For those, switching off covers the light with dark glass, ash or a wick. Lamp bulbs go grey when off, as in code.
- **24 pieces switched on:** floor lamp, table lamp, pendant light, mushroom lamp, salt lamp, portfolio lamp, jack-o'-lantern, candle trio, date candles, garden lantern, light post, holiday village, lights bench, party lights, candles, candle cluster, string lights, star lights, holiday garland, snow globe, TV stand, mounted TV, record player and fire pit. Their effect points are in `art.json` (`fx`, `litFx`).
- **A new art check:** wherever the code drawing changes when switched on, or from beat to beat, the picture must change too, in every turn. I tried it with the glow turned off on purpose, and it failed as it should.

### What's left

- **Stone fireplace:** its effect is ready, but the code dresses its mantel (candle, vase, frame). Those props have no pictures, so it stays code until they come.
- **Ring lamp:** still code. There's no picture for it in the art list.
- **About 40 indoor and yard pieces stay code because the code dresses them with props** (mugs, pillows, books, bedding) that have no pictures yet. These include the beds, sofas, chairs, tables, counters, nightstand, dresser, bath tub, cat trees, birdbaths, bird feeder and potting bench. They go back to the art thread as prop pictures.
- **Pieces that sway, steam or tick stay code** (plants, mugs, stove, tea cart, wall clock, mobiles). Those motions weren't on the effects list.
- **Pieces that change stay code** until their state pictures come: bookshelf, cat bowls, litter box, easels, desk, fridge.
- **Yard plants stay code.** Their growing stages point at shared pictures (plant-seed, plant-sprout…), which the game can't read yet, and thirst, sway and snow have no pictures.
- **Cats stay code.** The curl and walk pictures are more than 10% taller than the code cats (for example Louie walking: 13 rows in code, 18 to 20 in the picture), so they go back to the cat art thread to be drawn lower. Sit and loaf pass. The hats and bowtie are in the pictures.

### Changes from the spec

- The effects mostly sit on top of the pictures, but for pictures delivered with their light painted in, switching off paints over that light (dark glass, ash, a wick). The other way would have been separate on and off pictures for each piece.
- A lit lamp warms its painted shade instead of turning it the code's flat gold.
- The record player's music note is drawn by its effect, in place of a separate prop picture.

## Dec 6, 2026: the summer porch and two new wallpapers (spec 012, step 7, Dev)

From studio PR #446.

### What was built

- **The summer porch:** a lemon wreath on Sarah's front door and sunflowers by her stoop, from her real summer porch.
  - They show on the title street every summer day, holidays included, and not in other seasons.
  - The same two touches are wired onto Sarah's house on the street. They'll show there once the street's houses switch to pictures (step 6).
  - There's no flag, as Keegan asked.
- **Two new wallpapers, Wildflower and Leaves,** are in the Paper tool.
  - Each has a code drawing and its PixelLab picture. Their entries moved from the pending list into the art list.
  - With no color picked, each shows as drawn: wildflowers on pale mint, and taupe leaves on cream.
  - With a color picked, the paper takes the color, the wainscot takes a darker shade, and the leaves take a lighter one.
  - The flowers, stems, chair rail and baseboard keep their colors.
- **The Build tray grows to fit.** With two rows of kinds, the floor and paper color swatches sat partly off the bottom of the tray, at every screen size. With the papers now in three rows, the tray takes the height it needs, so every kind and color shows at 320 × 480.

### What's left

- The street's houses, including the porch touches there, switch on with the street in step 6.
- The title street's Christmas bulbs are part of its picture. They show unlit outside December only once the string lights effect is built (step 6).

### Changes from the spec

- The art notes call the leaves lavender, but in the picture they're taupe. The code drawing matches the picture.

## Dec 6, 2026: seven more of their real things, and the holiday decor from #445 (spec 012, Dev)

### What was built

- **Seven pieces from the couple's photos** are in the catalog (the art thread's batches 3 and 4). Each has a code drawing and its picture is fitted to it.
  - **Gothic mirror:** a wall piece, 2 wall spots wide, in the Ours tab. Using it opens her wardrobe. The old mirror stays.
  - **Egg chair:** in the Ours tab. The wicker and the cushion each take colors and paint. She can sit in it, and the cats nap in it.
  - **Ring lamp:** in the Ours tab. The shade takes colors, and it turns on and off like the other lamps.
  - **Pet stairs:** in the Ours tab. The stairs take colors. The cats use them as a nap spot, the way they use their beds.
  - **Crochet bouquet:** in the Ours tab. The pitcher takes colors.
  - **Fairy stump** and **garden goose:** in the yard's decor tab, 30 coins each. They keep their real colors, like the gnome, and can go outside or in.
- **Six of them show as PixelLab pictures.** Each was checked against its code drawing at all four turns and in every color, within about 1 px.
- **Holiday decor from #445:** the sparkling cider, heart garland, harvest centerpiece and autumn garland now show as pictures when their holiday set is out.
  - The heart garland was drawn a quarter turn round from the code. It now starts its turns one step on, and its anchor moved to the other end, so it sits on its spot at every turn.
  - The art check now applies that turn step to one-picture pieces too, not just two-picture ones.
- **The redrawn cozy throw (#445)** was checked again and still matches; it was already on.
- The pending art list is down to the two wallpapers from #446 (step 7).

### What's left

- **The ring lamp stays in code** until the lamp glow is drawn over pictures (step 6, the art effects).
- **The star lights stay in code** for their twinkle, as before (step 6).
- Party streamers, paper bats and the Christmas gift stay in code, as Keegan asked.

### Changes from the spec

- The gothic mirror is 2 wall spots wide, not 1. Its picture is 18 px across, which is over the 10% size rule for 1 spot. Keeping the rule meant giving it 2 spots.

## Dec 6, 2026: bug fix, the cream wallpaper picture was hidden (Dev)

### What was built

- **Fixed:** the cookbook update listed the cream ingredient picture under the same name as the cream wallpaper, so the game only saw one of them. The ingredient is now listed as heavy-cream, using the same picture file, and the cream wallpaper's picture is back.
- **A guard so it can't happen again:** the build now stops with a clear message if the art list names anything twice.

### What's left

- Nothing for this fix.

### Changes from the spec

- None.

## Dec 6, 2026: ten more dishes from Keegan's cookbook (spec 006, part E, Dev)

Cooking now has all nineteen of Keegan's dishes, from the bible's Cooking table (Dec 6).

### What was built

- **The ten new dishes:** shawarma chicken rigatoni alfredo, fried chicken sandwiches, elote cups, chicken pot pie, chili and cornbread, lasagna soup, sloppy joe potato skillet, Japanese curry, marry me chicken pasta and butter chicken. Each has its ingredients and four steps from the bible.
- **Each step plays the game its verb calls for** (spec 006, part E): for example "Brine the chicken" stirs, "Batter it twice" stacks, "Cut it off the cob" chops and "Melt in the roux" holds.
- **Garden veggies:** an onion, peppers or tomatoes from her garden stand in for store-bought ones in the pot pie, chili, sloppy joe skillet and curry, with the garden sparkle.
- **The first time she makes each one** adds its moment to the memory book's Kitchen chapter (20 Kitchen moments now).
- **The recipe card grows to fit.** The new dishes have up to 9 ingredients, and a long one ("Pickle juice and buttermilk brine") wraps onto a second line. Checked at 375 × 667 and 320 × 480.
- **Each new dish has its own plate drawing** in code: pasta in cream sauce, the elote cups, a pot pie crust, a bowl of soup or chili with cornbread, curry or butter chicken with rice, and the sloppy joe skillet in its pan.
- **The cooking pictures (#440 and the first set) are in the art list:** 113 pictures (19 plated dishes, 10 kitchen pieces and the ingredients), mapped to each dish's ingredients and steps. `extras/` stays unused.

### What's left

- **The cooking screen stays code.** It switches to pictures whole, and three ingredients have no usable picture: broth (pot pie and lasagna soup) and milk (pot pie). Their only pictures are the cartons with made-up lettering, which the game never uses. The art check lists what's missing. Once there are pictures for broth and milk, the screen can switch over.

## Dec 6, 2026: the title street showed only sky (bug fix, Dev)

Found by the Developer on Dev, about an hour after the title street picture switched on (#439). It was never on Release.

### What was built

- **The fix:** the title street picture is the whole 240 × 360 title frame, with its sidewalk line at row 260. The game had been drawing the picture's top edge on the sidewalk line, so the street landed 260 px too low, under the menu and off the screen. Only the sky and floating Christmas lights showed. Now the picture's sidewalk row lands on the game's sidewalk line, at every screen size.
- **A new art check** draws the title street and compares its house rows with the picture, so this can't slip through again.

### What's left

- Nothing for this bug.

### Changes from the spec

- None.

## Dec 6, 2026: the Dec 6 ♥ clothes join both wardrobes (Clothing list 61 to 99, Dev)

### What was built

- **38 new pieces** in the wardrobe, each with a heart and in the Ours tab. That's Clothing list 61 to 65 and 66 to 99, except 79, which is a hairstyle. Each piece goes in the slot its picture is drawn for, and both Sarah and Keegan can wear it.
  - Each one is drawn in code from the nearest existing style (a tee, a tank, a shirt, a slip dress and so on), in its photo's colors.
  - Its colors and paint use the part names its picture uses, so a color she paints will show on the picture too.
  - Eyelet, ditsy and floral pieces start with the floral pattern. The grey crewneck starts with the print NYC.
- **The bucket hat (85)** is a new hat shape. It shows on the Style figure, the card and the map.
- **The magenta slip dress (66)** borrows the pink slip dress picture, as the bible says. No new art.
- **The messy curly updo (79)** is a fifth hairstyle for Sarah, drawn on her pinned-up curls with loose curls and strands by her face. Like her other styles it's always ginger. It isn't one of the Creator's 24.
- **A Sarah-only piece is left out of Keegan's wardrobe** (Keegan's rule, Dec 6). A piece marks this when its picture is drawn on her body only.
  - No wardrobe piece is Sarah-only today. Only her plain underlayer is, and that isn't in the wardrobe.
  - The art check now catches a picture drawn for one body when the game lets both wear the piece.
- **People coverage in the art check** now counts every piece each body can wear. Once a body has pictures, any piece it can wear without a picture is listed.
- **Map pictures and walk steps get packed.** The art build now reads each clothing entry's `map` field (front, back and their walk steps), so those pictures ship with the game. All 1,364 people pictures are on disk.
- **Shorter names fixed.** Seven clothes the art thread named in full now map to the game's shorter ids (for example camp-shirt-red-floral is camp-shirt-floral). Their pictures were already delivered.
- The check now expects 98 pieces and 72 hearts, from the bible's list of 99 (one is a hairstyle).

### What's left

- **The pictures don't draw yet.** People switch to pictures in one go, once the face overlay is built and coverage passes (step 5).
- **The Christmas pajamas stay code.** The picture comes as a top and pants, but the game's pajamas are one piece. They need a call on how to split them, at the people step.
- **Some earlier pieces' pictures name their parts differently** from the code, for example "knit" where the code has "body". Renaming parts in code would lose colors already painted on saves, so they get mapped at the people step instead.

### Changes from the spec

- The bible lists 99 items. 79 is a hairstyle, so it's in Hair, not the wardrobe.
- The bucket hat is a new hat shape. The bible doesn't say how it's drawn.

## Dec 6, 2026: PixelLab pictures switched on for the title street, Christmas pieces, redone Philly pieces and indoor decor (spec 012, Dev)

Built from `specs/012-pixellab-art-pipeline.md` and the art in studio PRs #422, #424 and #428. These pictures now show in the game in place of the code drawings.

### What was built

- **Switched on (50 pieces):**
  - The title street (#422).
  - From the Christmas set: the wreath, stockings, poinsettia, gift stack, ornament bowl and cookies and milk.
  - The redone Philly pieces (#424): bathroom sink, dining chair, toilet and wardrobe.
  - 39 indoor decor pieces from #424 and #428: rugs, wall pictures, curtains, vases, balloons, throws, shelves, small decor and the earned pieces (photo wall, cat art wall, mood board, herb rail, open shelves, ornament shelf, studio sign, matching mugs, cozy throw).
  - Each one passed the art check: every swatch, paint color and pattern, all 4 turns, props on and off, and the 10% size rule. I also compared each against its code drawing on its tiles at every turn.
- **Props are never lost.** A piece whose code drawing puts props on it (books, mugs, pillows, the gifts under the tree) converts only once its props come as their own pictures. I first built my own test for this; the pipeline's test (#436) does the same job and landed first, so I kept that one.
- **Earned pieces can convert.** Earned or made pieces (rewards, challenges, crafts) don't change once placed, so they convert like any other piece. #436's rule for pieces that change does the same, so I kept that one too.
- **A piece drawn a quarter turn round** can say so in `art.json` (`shift`). The bath tub's pictures run across its tiles at turn 0, so its turns start one step on and it lines up at every turn. (The tub itself waits on its props, below; the shift is ready for when it goes on.)
- **The twinkle effect** for pictures with painted bulbs: each bulb goes off one beat in four with a glow when lit, like the code tree. The tree's 24 bulb points are in its `art.json` entry. The tree itself stays code for now (see What's left).
- **The art check** no longer fails a part that can't be seen from one side, such as a dresser's knobs from the back. A part must still show and recolor in at least one view.

### Anchors and art.json

- The bath tub gets `shift: 1`, and the Christmas tree gets its twinkle points (`fx`). Every other anchor from #424 and #428 sat right on its tiles or wall, so none needed changing.

### What's left (still code)

- **Back to the art thread:**
  - **Mirror:** the picture is 18 px wide, where the code mirror is 8, so it fails the 10% rule.
  - **Sun catcher:** its picture has a glass part, but the earned sun catcher it's listed for has no paintable part.
- **Waiting on prop pictures:** the bath tub (bubbles), laundry basket (laundry), cat toy basket (yarn and feather wand), the coffee table, desk, dresser, both sofas, the club armchair, the window seat and the Christmas tree (its gifts: Keegan's call, Dec 6, keep the tree in code until the gift pictures exist). Their pictures are empty and their props haven't been drawn yet.
- **Waiting on effects or lit pictures:** pieces that move or light up: candles, candle cluster and trio, mugs (steam), string lights, holiday garland, snow globe, hanging plant, window plants shelf, cloud mobile, the lamps (salt, mushroom, pendant, drafting, jack-o'-lantern) and the TVs. Each needs its effect points (or a lit picture) before it can go on.
- The round rug, sheepskin, framed print and small succulent belong to the pipeline session's batch 1 (its PR #436), so they switch on there, not here.
- #423 (plants, papers, floors, doors, tall window) and #429 (Sarah's photo clothes) aren't merged yet.
- The "PixelLab redo" To do item stays unticked.

### Changes from the spec

- None to the rules. The props rule and the earned-pieces fix bring the pipeline in line with spec 012, part D (props both ways; only pieces that change need state pictures).

## Dec 6, 2026: the challenges check no longer fails at random (check fix, Dev)

The challenges check ("homes and coins untouched") failed about 1 run in 20 with "a challenge changed her Sandbox home".

### What was built

- **The cause:** after Christmas, the game sets out Keegan's note under the tree in a gift, on its own timer, in whatever mode is open. Spec 007 says notes come in Life and Sandbox alike. The check counted her Sandbox pieces before that timer had run, so when it ran during the test, the extra gift looked like the challenge's doing.
- **The fix:** the check lets the game set out the tree note before it counts her Sandbox home. The rule is the same: a challenge never changes her homes or coins.
- Run 60 times in a row (40 with code art, 20 with pictures) with no failure. Before the fix it failed 1 in 20.

### What's left

- Nothing.

### Changes from the spec

- None. This was the check, not the game. The note in her Sandbox home is what spec 007 asks for.

## Dec 6, 2026: the Guide's save check no longer fails at random (Dev)

The Guide check in `npm run check` (section 6ag) sometimes failed with "ss.guide does not survive a reload" and "no ss.guide in the backup", at a different screen size each run. Art PRs #418 and #424 were merged past it.

### What was built

- **Found the cause.** I logged the stored keys right before and after the reload. On a failing run every `ss.*` key was gone after it (sandbox, book, last, guide), just as the Designer saw. Then I logged every storage write. The game wrote nothing unusual: no clears, no removals, and nothing at all between the last save and the reload. A second tab opened at points through the check often read an empty store while the game's page still held everything. So the test browser was losing its own copy of the store, and the reload then read that empty copy.
  - The cause is the `file://` address the check opened the game from. Chromium keeps storage for `file://` pages unreliably. Served over a local web server, 24 of 24 reloads kept everything and every second-tab read matched the page. Over `file://`, about 1 reload in 3 lost it.
  - It is not the game. A phone opens the game over https, which is the case that never lost a save. So this is not a bug on the phone.
- **Fixed the check, not the rule.** `tools/check.js` now serves `dist/` from a small local web server (Node's own, nothing to install) and opens the game from it, the way a phone loads it.
- The test clock (`?clock=` and `?date=`, used by the light and holiday checks) also turns on for the checks' local web server, at 127.0.0.1, in `clock.js`. Before, it only turned on for `file://` and Dev. A phone never opens the game from 127.0.0.1, so the build Sarah plays is unchanged.
- All 7 `page.reload()` calls in `check.js` now go through one `reload()` helper. It waits for the game to be ready after the reload, as `fresh()` does, instead of a fixed pause.
- The Guide section passed 6 runs in a row at all 6 screen cases, and the full `npm run check` passed.

### What's left

- Several earlier checks dodge reloads by reopening the save inside the page ("a page reload drops storage in this harness"). They still test the same thing, so I left them as they are. They could go back to real reloads now.

### Changes from the spec

- None to the game. The check's rule is unchanged: `ss.guide` still has to survive a real reload and go into the backup.
- The prompt suggested letting writes settle before the reload. I tried it: waiting until the last write was 6 seconds old still lost the store 3 times in 24, so it isn't a timing problem. The fix is the web server instead.

## Dec 6, 2026: four of their real things from Keegan's photos join the catalog (Dev)

The furniture art thread drew four pieces from the couple's photos (#431). Each one needed a catalog entry before it could be placed. Keegan left the names, tabs and prices to me.

### What was built

- **Digital piano:** 2 × 1, in the Ours tab. It's black, with its bench, and keeps its real colors (no paint), like the cat tapestry.
- **Round chair:** 1 × 1, in the Ours tab. A rattan tub chair you can sit and nap in. The cushion takes 5 colors and her paint.
- **Floor mirror:** 1 × 1, in the Ours tab. A tall mirror on an easel stand. The frame takes 5 colors. Using it opens her wardrobe, like the wall mirror.
- **Garden gnome:** small, in the yard's decor tab, 30 coins. It keeps its real colors, and it can stand outside or in.
- Each has a code drawing, and the four pictures moved from the pending list into the art list. The check's list of real things now includes the piano and the gnome.
- Ours pieces are theirs, so like the other Ours things they show YOURS and cost nothing.

### What's left

- **The pictures stay off for now.** They face the other way from the game's turns (the piano's keys show at the code's turn 3, not turn 0). The piano and mirror pictures are also bigger than their spots (the piano is 40 px across, the mirror 37). They went back to the furniture art thread to be mirrored and fitted.
- The street props from #423 are next.

### Changes from the spec

- The bible keeps their real things in the Ours tab. The gnome is in the yard's decor tab instead, because the yard's catalog has no Ours tab. Without that it couldn't be placed in the yard.
- The bible's price guide puts a piano at 300 to 600 coins. This one is free because it's in Ours, where all their real things are free.

## Dec 6, 2026: the first PixelLab pictures switched on: Philly furniture, walls and floors (spec 012, step 3, Dev)

The first two batches of PixelLab art now draw in the game. Each one was checked against its code drawing at all four turns, in every swatch and paint, at 430 × 932. `?art=code` still shows the code drawings for comparison.

### What was built

- **Batch 1, Philly furniture:** round rug, sheepskin, bath mat, sink cabinet, vase of flowers and small succulent. These are the home's pieces whose pictures match their code drawing's design, size and seat. The wool rug and framed print were in this batch until the furniture thread redrew them from the couple's photos (#431). The new pictures are smaller than their spots, so they're off again for now.
- **The cat tapestry** now sits where its code drawing hangs (the anchor fix), now that #431's picture is in the art list.
- **Batch 2, walls and floors:** the seven wallpapers (rose, sage, honey, cream, blue, lilac and Nina's), in their own colors or Sarah's paint. The planks, check and tile floors, in any paint. The yard's lawn, stones, brick and deck. The wood door, and the sash and seat windows in any frame color.
- **Doors and windows sit on the wall's slope.** The pictures are drawn upright, so the game steps each pixel column down the wall, the way its own walls are drawn. This works from every side of the house.
- **Floors and papers tile across the room** without seams, lined up to the grid, instead of each tile being stretched.
- **The art threads' own names now work.** For example, `sarah-body` is the game's `body-sarah`, `ponytail` is `pony`, and `home-<who>` is `street-<who>`. The build reads them under the game's names, so no picture needs renaming.
- **Plants that grow** can arrive as `stages: 4` (`<view>.stage0` to `.stage3`). The game picks the picture for the plant's current stage.
- **Cats as delivered:** each pose has its own picture (sitting facing you, loaf and walk from the side, curled from above). The Santa hat, the party hats and Ralph's bowtie are drawn into the poses. The cats are not switched on yet (batch 3).
- **Shared recipes:** a set made in one go can share one recipe file (`"recipe": "louie-walk"`).

### What's left

- **Batch 3, the cats,** is next. Then the furniture still waiting:
  - sofas, tables, beds and shelves need their props (mugs, pillows, books) as pictures, or the props would vanish
  - lamps, plants, the stove and the clock need their glow, steam and sway effects
- **Back to the furniture art thread** to fit the redrawn wool rug (39 px across its 51 px footprint) and framed print (20 px tall to the code's 28) to their spots, and to redraw the herb pots (one pot instead of three) and the cat bed (flatter than the code's). All four came back refitted in PR #480 and switched on Dec 8.
  - *Corrected Dec 8:* this line first also sent back the dining chair, the vanity sink, the toilet, the curtains and the piano's facing. That was out of date when written: the #424 redraws had already fixed all five on Dec 6.
- **Back to the cat art thread:** the party hats are one color per cat, Louie's pink and Ralph's green. The game gives both cats pink on Sarah's birthday and green on Keegan's. Until both colors exist for each cat, a cat whose hat doesn't match draws in code, so no hat is ever the wrong color. There are no hat pictures for the curled pose, and none of Ralph wearing a hat and his bowtie together, so those draw in code too.
- **People stay in code** until both bodies have every piece of clothing and the map-size pictures. The art check lists what's missing. Keegan's body picture has a hair part the game doesn't color yet; that gets settled with the people batch.
- The other wallpaper kinds (paint, stripes, floral, dots and more), the other floors and doors, and the stairs have no pictures yet and stay code.

### Changes from the spec

- None. As the spec says, doors and windows are one picture each, mirrored for the other wall direction, and the window glass, glow and view outside stay code (the picture's glass is see-through).
- One small difference: the seat window uses the sash picture, as the art thread planned, so its frame top sits 3 px higher than the code's shorter seat window.

## Dec 6, 2026: the cat tapestry, a new wall piece (Dev)

Keegan asked for a catalog entry for the new cat tapestry the art thread drew from their own photo (PR #431).

### What was built

- **Cat tapestry** in the wall tab, 140 coins, 2 tiles wide. Keegan picked 2 tiles once the picture turned out about 28 px across, which is 2 tiles of wall. It keeps its own colors, so it has no swatches or paint.
- It draws from its PixelLab picture. It's the first picture switched on in the game (`SS.ART_ON` in `src/pixart.js`).
- A code drawing of it (rows of little cats on grey weave, with fringe and a rod) shows with `?art=code`.
- **Pieces drawn once** (`one`): the pipeline now draws a single picture at every turn, mirrored at turns 1 and 3, the way the code's own wall pieces slant. Rugs and small decor delivered with one view can use this too when they're switched on. The art check knows this rule.
- **The anchor** moved from the mirror's borrowed [9, 35] to [4, 27], so the picture sits where the code drawing hangs, bottoms matching exactly.

### What's left

- Every other delivered picture is still switched off (see the pipeline entry below).
- At turns 1 and 3 the picture sits within 1 to 2 px of the code drawing across, because the engine mirrors around the anchor's pixel.

### Changes from the spec

- Keegan's note said about 1 tile wide; the picture is 2 tiles wide, and Keegan chose 2 tiles (Dec 6).
- It's in the wall tab as Keegan asked, though the bible keeps their real things in the Ours tab.
- **No swatches:** the bible gives every piece 4 to 6 swatches. Keegan chose an exception for their real things, which keep their real colors (Dec 6). The tapestry is marked as one of their real things, and the check now requires it to keep one look. The bible's Decorating line for this exception is the Designer's to add.
- The wall tab now has 11 pieces, the spec's 10 plus the tapestry, and the check's starting list says so.

## Dec 6, 2026: the PixelLab art pipeline, with no pictures switched on yet (spec 012, steps 1 and 2, Dev)

Built from `specs/012-pixellab-art-pipeline.md` (studio PR #416), parts A, B, C, G and H. While this was being built, the art threads delivered the first 104 approved pictures to `main` (furniture, papers and floors, yard ground, a door and windows, Sarah's and Keegan's layers, the cats and the title street). They're packed into the game file but switched off: no picture shows until its batch has been checked, so the game looks and plays exactly as before.

### What was built

- **`engine/art.js`** (shared, so Rushlight can use it too): loads the pictures, recolors them through their part maps (the lightness rule: each pixel keeps how light or dark it is against its part, so folds, grain and weave show under any color), paints patterns across a part's pixels, flips, places a picture by its anchor, repeats a texture along a wall or floor, and answers `has(id, view)`. Loaded from `index.html` with the other engine parts.
- **Where pictures go** (part A): `assets/pixellab/` with the folders furniture, building, people, cats, neighbors, plants and scenes, and an empty `art.json`. Only approved entries are used.
- **The build packs them** (part B): `tools/build.js` puts every approved picture and part map into the one game file, so it still works offline, and prints the art's size next to the file's size (it warns past 10 MB). The game waits for the pictures to decode before the gift and the title. With no pictures that's instant.
- **The "picture or code?" test** (part G) now sits in front of every drawing:
  - furniture pieces (with their props as their own pictures, moving parts as code effects, lit and stage pictures) and plants. The catalog cards, Storage, the memory book and the Guide's pictures use the same drawing, so they follow on their own
  - wallpapers (both colors stay paintable), floors (recolored by the floor color), yard ground, doors, windows (the glass and its light stay code), and stairs
  - Sarah and Keegan on the map and in Style, as stacked layers: a bare-skin body, the grey underlayer as its own layer (only with nothing on top or nothing on the bottom, as today), clothes drawn per body (`<id>.<body>.style.<view>`), head, hair, hat and extras
  - the cats (Ralph's bowtie and the hats as their own layers), the neighbors and their chat faces, the street's houses, and the title street (smoke, the lamp's glow and December's lights stay code over it)
  - No picture, or a thing that's missing any of its views, states, props or effects, means today's code drawing, unchanged. A thing converts whole or not at all.
- **The Style figure's size** now comes from the figure being drawn (52 × 124 in code, 88 × 168 once PixelLab people arrive). That covers the Style screen, its camera picture, the favorites card and the Creator.
- **Switched on a batch at a time:** an approved picture in `art.json` is packed into the file, but the game only uses it once its id is on the game's switched-on list (`SS.ART_ON` in `src/pixart.js`, empty for now). Each batch goes on that list after it passes the checks below, so a picture that can't yet do everything the code does never replaces it.
- **`?art=code`** at the end of the address forces all code art, for comparing. **`?art=all`** shows every delivered picture, switched on or not, for checking a batch before it goes on. There are no menu rows for either.
- **The art threads' file layout:** the build and the checks read the files as delivered: an entry borrowing another's pictures (`"file": "rose"`), the size in people's file names (`sarah-body.style.front.png`), clothes per body (`straight-jeans.sarah.style.front.png`), animation frames (`louie-walk.side.f0.png`), and pieces drawn once (`one`). `code-refs/` and `references/` are design pictures, never packed.
- **New checks** (part H): `npm run check` now runs the full checks twice, once with `?art=code` and once as she sees it, then `tools/art-check.js`:
  - the art list: files, part maps (size, transparency, key colors), part names, ids, views, anchors, recipes, approval dates, and no PixelLab key in a recipe
  - recolor: each swatch, paint, every pattern, 4 turns, props on and off, and the 10% size rule
  - people: every layer, view and size, with skins, hair shades and highlights
  - fallback: a picture taken out draws exactly like the code
  - old saves: they load in both art modes with every piece in place
  - the size print
  - the checks run first on the switched-on pictures, which must pass, then on every delivered picture with `?art=all`, listed as "todo" (what each batch still needs before it can go on) without failing the run
  - Until real art lands, the recolor, turns, props, wallpaper and fallback checks also run on made-up test pictures built inside the check (never in the game), Sarah stacked from made-up layers included,, so the pipeline is proven before any real picture arrives.
- **A flaky check, not fixed here:** the Guide's "ss.guide survives a reload" check fails now and then at one random screen size during the long full run, on `main` too (seen Dec 6 with and without this work). It passes every time when run on its own. Left for a bug sweep.

### What's left

Every batch is still code art: Philly home furniture, walls, floors, doors and windows, Sarah and Keegan, the cats, poses, and the rest in the art plan's work order. Each is switched on in the spec's build order (steps 2 to 6) once it passes. What the delivered pictures still need, from the "todo" list:

- **Furniture:** most pieces still miss a back view, a prop or a state picture, so they'd stay code. The cat tree and desk chair change a fixed part's color when painted, so their part maps need a look.
- **Papers and floors:** the delivered names (`rose`, `planks`, ...) and part names (`dot`, `floor`) need matching to the game's paper and floor kinds.
- **Sarah and Keegan:** the Style size is in; the map size, Keegan's beard from the back, and the code face and print overlay aren't yet.
- **Ids:** the art threads used `sarah-body`, `underlayer-top` and so on, not the prefixes below. The game will follow the delivered ids as each batch goes on.

Still to build with the batches:

- each moving piece's effect, moved into a small code overlay at its `fx` points
- the state rules for pieces that change (the bowl, the litter, plates, the easel)
- for people, the code face, tee prints, tattoos and the phone glow drawn over the layers at the face and print points. Until that's built with the first people batch, people stay code even if their pictures are listed, so no face or print can go missing.

The "PixelLab redo" To do item stays unticked.

### Changes from the spec

- **Which turns are flips:** the spec says turn 1 is the front flipped and turn 3 the back flipped. In the game's own turn numbers it's the other way round. Drawing every piece both ways shows the code's turn 3 is the front seen from the other side, and turn 1 is the back. So turn 3 uses the front flipped and turn 1 the back flipped, and every turn shows the same side it shows today. The rule (front and back drawn, the other two mirrored) is unchanged. A piece with all four views uses `right` for turn 1 and `left` for turn 3.
- **A few ids carry a prefix,** so two kinds of thing can't share a name: `door-<style>`, `window-<style>`, `stairs-<kind>`, `body-<who>`, `head-<who>`, `beard-<who>`, the underlayer `under-top` and `under-bottom`, `ground-<kind>` (brick is both a wallpaper and a yard ground), the cats' poses `<cat>-<pose>` with `ralph-bowtie` and `cat-hat-<santa|pink|green>`, the chat faces `<who>-face`, the street's houses `street-<who>`, and the title street `title-street`, with one view per season.
- **Hair highlights:** the code has no highlight setting yet, so a hair picture's `hi` part takes the hair's light tone.

## Dec 4, 2026: the Guide and first-time tips (spec 011, Dev)

Built from `specs/011-guide-and-tips.md` and `mockups/guide-v1`, which Keegan approved by merging PR #395.

### What was built

- **The GUIDE row** in the Start menu, right after MEMORY BOOK, with the speech-bubble icon and a chevron, in Sandbox and Life. The menu still fits at 320 × 480 in Sandbox, with its extra Throw a party and Chores rows, with Bigger text on and off.
- **The contents** (part A): Try this next, the 16 topic tiles two across (they scroll on a short screen; a small arrow shows there's more), and the TIPS switch. D-pad: the Try rows, then the tiles, then the switch. A opens, B goes back to the Start menu.
- **The 16 pages** (part B): the header with "2 OF 16", the picture, numbered steps, the tip in its blush box, B BACK, the page arrows (and swipe), the dots and TRY IT.
  - The picture is the real screen, drawn live by the game's own drawing code when the page opens. It's never a saved image. The game draws the screen the page talks about, such as the catalog tray, Style, the Creator, the build tools or the recipe card, onto a canvas of its own and crops it. Nothing she sees or has saved changes. The yard and the cats are drawn with the memory book's scene drawing, around the yard and around Louie.
  - The picture grows on a tall phone and never goes below 72 px. When Bigger text needs more room than a short screen has, the steps and the tip scroll in their own area (swipe up or down, or the D-pad's up and down).
  - "IN LIFE MODE" is tagged on Life mode and Gigs & chores. Every page can be read in any mode.
  - TRY IT closes the Guide and opens the place. It's hidden where that place isn't open. In Sandbox, that's Life mode and Gigs & chores. During a gig or a challenge, only Getting around and, in a room, Decorating show it. On another lot, Outfits, New people and Cooking are hidden. In the yard, Holidays is hidden. In Life, Challenges takes her to the board, just like picking Challenges on the title.
- **Try this next** (part C): three suggestions for the mode she's in, from the spec's lists. Where a memory book moment already tracks an item, the Guide reuses it: outfit, creator, first-wall, seed, favorite, photo, bought, cook-first, gig, visitor and room-finished. The rest are kept in `ss.guide`: place, colors, party, street, chore, bowl and book. Challenges' three items are read from the board's stars. Done items are remembered, so they never come back. When the list runs out, it reads "You've tried everything. Enjoy!"
- **First-time tips** (part D): one tip per screen in the spec's table, shown once the screen has been open a moment, with a soft pulsing ring and a pointer on the thing it means.
  - One tip at a time, with a short pause before the next.
  - Never during the gift, a visitor at the door, a found note, a chore or cooking, the camera, a held piece or a toast.
  - GOT IT, A, B or any tap closes it. A tap anywhere else still does what it would have done, so the screen under it keeps working.
  - IN THE GUIDE opens that topic's page, and B there comes back to the screen.
  - The TIPS switch turns them off. Turning it on again shows each tip once more.
- **Saves:** the new key `ss.guide` (the switch, the tips seen, the Try items done per mode) is kept once for the whole game. It's in the backup file and comes back with Import a save. An older save or backup with no `ss.guide` opens with tips on and none seen. The save version is unchanged.
- New checks: `the Guide and first-time tips` in `npm run check`, at 430 × 932, 375 × 667 and 320 × 480, each with Bigger text on and off. They open the Guide from the menu, reach all 16 tiles, turn every page (D-pad and swipe), use TRY IT, close tips by tap and by B, use IN THE GUIDE, flip the TIPS switch, reload, and run the backup and import. Every other check runs with tips held back, so they still test their own screens.

### Changes from the spec

The steps were checked against the build. Where a button's name or place differs, the page uses the build's words:

- **Getting around:** the walls button switches UP, CUT and DOWN (it doesn't only lower them). Start "or the menu button in the corner" opens the menu.
- **Decorating:** there's no catalog button in the tray. "Tap HOME in the tray to open the catalog." Tip: "Undo takes back your last 10 changes" (Undo keeps 10 steps, not anything).
- **Outfits:** the tray's STYLE tab still says Coming soon, so step 1 is "Tap a person in the room, or open People in the menu." Step 3: "Tap a piece she's wearing for swatches, PAINT PARTS and patterns." Tip: "EDIT PRINT writes your own words on a plain tee, front and back."
- **New people:** the sliders are on the AGE tab. DONE asks for a name, then opens Style.
- **Building:** doors and windows aren't dragged. "Pick DOOR or WINDOW, then tap a wall." "FLOOR and PAPER dress a room you tap." The Build tip says the same.
- **Yard & garden:** growing over real days and watering are Life only (Sandbox plants are ready at once), so steps 3 and 4 and the yard tip say "In Life". The button is WATER IT.
- **Life mode:** the meters are ENERGY, HUNGER and FUN.
- **Gigs & chores:** "Tap the desk for FIND A GIG, or LET IN a visitor", "tap HAND IN", "Tap it, then DO IT". Tip: "SELL gives back every coin you paid for a piece."
- **The cats:** pet, treat and play are Life only, so step 1 says "In Life".
- **Cooking:** Keegan's action is COOK TOGETHER.
- **The street:** "KNOCK, INVITE OVER, or REDO HOME." "Empty lots are yours: tap BUILD HERE."
- **Memory book:** rewards come at 3, 6 and 10 moments in a chapter, in Life.
- **Holidays:** in Life, neighbors don't drop by on their own on a holiday. A THROW A PARTY? card asks first.
- **Faves & photos:** "FAVORITES in the menu has SAVE THIS ROOM." "CAMERA in the menu: the big heart takes the picture." Tip: "Your photos go in the memory book too" (they go in on their own).
- **Tips:** the piece tip is "Move it or put it away. Swatches and PAINT change its colors." The action bubble tip is "Pick something to do. It fills their ENERGY, HUNGER and FUN" (the meters aren't hearts).
- **Pictures:** the Gigs & chores picture is the Chores list, because a gig offer can't be drawn without making one. The Faves & photos picture is the Favorites card (no camera frame).
- No page, tip or Try line says where Keegan's notes are hidden.
- **The Guide in Challenges** (Keegan's pick A, Dec 4): Challenges has no Start menu, because the board's Start leaves the board and, during a challenge, Start asks "Save and leave?". So the board's bottom line has its own **GUIDE** button, between BACK and the "MORE" link. The START, BACK and GUIDE buttons are a little narrower so all four fit at 240 px, with Bigger text too. Select on the board opens it as well. From the board, the Guide shows Challenges' Try this next, every TRY IT is hidden (those places are in Sandbox and Life), and B goes back to the board.

### What's left

- Keegan plays it on the phone (spec build order, step 4).

## Dec 3, 2026: the visitors check no longer fails on some calendar days (check fix, Dev)

### What was fixed

- The Game checks workflow started failing at about midnight UTC on Dec 3, on every PR, with "a second story visit is due the same day" (three times) in the visitors check.
- Cause: the check ran on the real calendar date. Ordinary visits from friends and family come "now and then", on about every other day of the calendar. Dec 2 was not one of those days, and Dec 3 is. On such a day, a friend's ordinary visit is due right after Dot's story visit, and the check counted it as a second story visit.
- The game was right. Only the check was wrong. The visitors check now plays on a fixed ordinary day (Jul 13, 2026), as the other neighbors' check already did, so it gives the same result on every date.

### What's left

- Nothing.

### Deviations from the spec

- None. No game code changed.

## Dec 2, 2026: action poses, the four finishing touches (Dev)

Keegan's pick (A), Dec 2: keep the action poses on Dev and fill the four gaps the first build listed against the mockups.

### What was built

- **The petted cat shuts its eyes and leans into her hand,** as it shows its purr lines. After a treat it eats it, licks, and shuts its eyes happily.
- **The hug and kiss bar sits centered over the pair,** not over Sarah. The hearts rise above it.
- **From in front of the easel** (she's behind it, facing you), you see the back of the canvas with its stretcher bars crossed. From behind her you still see the picture fill in.
- **Keegan's desk screen fills with lines of text** while he types, with a little cursor. It goes back to the plain screen when he stops.
- New check: `action poses, the four finishing touches` in `npm run check`.

### Deviations from the spec

- None of these four.

### What is left

- Nothing from these four. The earlier action-pose entries' other notes still stand.

## Dec 2, 2026: Neighbors' special sets (Dev)

From `mockups/sets-v1` (approved Dec 2), spec 008 Part B and the bible's The block.

### What was built

- **The 12 pieces**, copied from the sheet into a new `sets.js`, in the catalog's own tabs:
  - **Soft nursery** (Marco and Jules): crib, cloud mobile (it sways), rocking chair, cloud rug.
  - **Artist loft** (Theo): studio easel, paint-splattered rug, hanging gallery wall, loft daybed.
  - **Cozy calm** (Priya): blackout curtains (on a window), wingback reading chair, tea cart (the teapot steams), Biscuit's dog bed.
- These replace the stand-in drawings I made for the stories last week.
- **Uses:** the chairs and the daybed seat people, the crib, chairs and beds are nap spots for the cats, the curtains go on windows, and the studio easel works with the Paint pose. When she paints on it, the canvas starts blank and his plant painting fills in over 3 steps.
- **Dot's potting bench and wicker chair:** the new drawings replace the old ones. The ids are the same, so saved homes keep them.
- **Unlocks:** the same as Dot's, one piece at visit 2 and the rest when their home is done:
  - Visit 2 (Claude default): the rocking chair for Marco and Jules, the studio easel for Theo, and the dog bed for Priya (it matches her first gig).
  - All sets are open in Sandbox.
- **Old saves:** six stand-ins had different ids (`crib`, `baby-mobile`, `loft-easel`, `hanging-gallery`, `calm-reading-chair`, `biscuit-bed`). A save upgrade (version 3) moves placed, stored, unlocked and kept-favorite pieces to the new ids.
- **Every turn checked:** each piece in all four turns with props on and off, alone and in a room with the camera turned. There were no drawing-order problems to fix.
- A new check for the sets.
- **A fix in action poses:** drawing the bowl or litter pose without a target froze the page. It now falls back to a spot in front of her knees.

### What's left

- Nothing for this To do.

### Changes from the spec

- The three stories were already built (spec 008 Part B), so the Life unlocks work now, not only in Sandbox.
- The studio easel and the wicker chair are drawn as one picture that faces the camera at every turn, as on the sheet. The game's other easel works the same way. People sit facing the camera in armchairs anyway.
- An old stand-in dog bed was one tile wide, and the new one is two. In an old save it can overlap a neighboring piece until it's moved.

## Dec 2, 2026: Action poses, batches 1 to 3 (Dev)

From `mockups/action-poses-v1`, `-v2` and `-v3` (approved Dec 2) and the Action poses rules in Homes and people.

### What was built

- **Batch 1:** Hug (near and far, with a lean and hearts), Kiss, Eat at the table (she sits on the nearest chair and the plate empties in stages), Pet a cat and Treat a cat (she kneels, and her reach stays near the cat).
- **Batch 2:** Read at a bookshelf (open book, a gap on the shelf), Paint and Seasonal craft at the easel (the canvas fills in three steps), Snack at the fridge (the door opens, reach then eat), and Open a gift (by hand, the lid comes off).
- **Batch 3:** Fill the cats' bowl (kneel with the tipped bag, three fill steps), Scoop the litter (the clumps go one by one), and Keegan's idle life: stirring at the stove, typing at the desk, gaming on the sofa with the TV on (it turns off when he stops) and reading with the batch 2 book.
- Front and back versions for each pose, by which way the person faces.
- Checks for all three batches.

### Deviations from the mockups

- The easel from the front doesn't show the back of the canvas.
- The desk screen glows, but the text on it isn't drawn.
- The petted cat shows purr lines, but not the closed eyes or the lean.
- The progress bar stays over Sarah during a hug.

### Left to do

- The small mockup details above.

## Dec 2, 2026: Challenges (Dev)

Spec 010, from `mockups/challenges-v1`, with the bible's draft list of 14. Keegan's call on Dec 2: build the draft list now, and change rows later. Each challenge is one data row.

### What was built

- **The board** (frame 1):
  - **CHALLENGES** on the title screen opens a cork board with a pinned card per challenge. All 14 are open.
  - Each card shows the client's face, the kind (Room or Outfit), the title, the twist on a pink strip with a ribbon, her best stars and "NEW" or "2/3".
  - Six cards a page, with "8 MORE ›".
  - Tap a card to pick it, and tap again (or START) to begin. BACK returns to the title.
  - The header counts finished challenges with a ribbon, gold when all 14 are done.
- **Doing one** (frame 2):
  - **Rooms:** a ready empty room of the right size, with the full catalog, all free.
  - **The garden party:** an empty yard with the yard tabs.
  - **Outfits:** Style on Sarah. The matching pajamas dress Keegan, then Sarah.
  - **Grandma's kitchen** starts with her three old pieces in place.
  - **The banner:** the client, the brief, the twist checked live with a tick and a word ("Throws 2 of 3", "Spent 640 of 800", "Seats 4 of 6"), and HAND IN.
  - B asks **Save and leave**, and the work waits for next time.
  - A challenge never touches her homes or her coins.
- **The twists**, all 14:
  - Room twists: a fireplace and 3 throws; bed, kitchen and seating in one room; a budget of 800; one color family; 12 plants or more; a nap and play spot for both cats; keep the three old pieces; string lights and seats for 6; 8 pieces at most.
  - Outfit twists: something red; a coat and boots; dress as a season; both outfits match; three colors at most.
- **Stars** (frame 3):
  - 1 for the basics (somewhere to sit, light and a little decor; or a full outfit with shoes).
  - 2 with the twist.
  - 3 with 2 of the client's 3 hidden likes.
  - They fill in one by one over a picture of her design. The client's line gives one hint toward a missing star, and only her best counts.
- **Rewards**, into her Life catalog (free, YOURS):
  - The first finish gives a themed piece: a stone fireplace, a kitchenette, a thrifted armchair, a macramé hanging, a plant ladder, a cat hammock, grandma's hutch, a fire pit, a candlelit table set, an umbrella stand, a costume trunk, matching mugs, a drafting lamp, a reading nook bench.
  - The first 3 stars give a framed ribbon in the challenge's color.
  - All 14 finished give a design studio sign.
- New check: `challenges (spec 010)` in `npm run check`, at 375 × 667 and 320 × 480.

### Deviations from the spec

- **The stone fireplace is both challenge 1's must-have and its reward**, as in the mockup. Challenge spaces have the full catalog, so it's there to place. Her Life catalog gets it after the first finish.
- **The outfit model is Sarah**, or Keegan and Sarah for the pajamas. Swapping to a made person isn't built.
- **Her finished design is kept with the challenge**, and starting it again opens it. Adding it to the memory book as a photo isn't built.
- **The yard challenge's lot shows the plain front path**, like an empty lot.

### What is left

- Keegan's review of the 14 challenges and their rewards (bible To do, still open).
- Swapping the outfit model, and a design's photo into the memory book.

## Dec 2, 2026: visitors, part D: real friends and family, and people she makes (Dev)

Spec 008 part D. Built on placeholders (Keegan's call, Dec 2): the real people, with their names, photos and chat lines, go in the private data file at the final build (spec 007, Privacy). Nothing real is in the repo.

### What was built

- **Real friends and family are rows in the private data.** Each row has a name, a few words for the knock card, a look and outfit in the Creator's shape, their own chat lines and an optional gift line. The placeholder file explains the shape, with 2 dummy people.
- **They visit in Life like anyone else:**
  - a knock with their face, a short chat from their own lines, and a small gig of theirs;
  - no four-part story, as a Claude default (a story can be added once Keegan writes one);
  - they drop by on their own now and then, after the neighbors' story visits.
  - Sarah's mom can be one of the rows.
- **People she makes in the Creator** visit the same way once they live in a home she built, with chats from a general pool and a small gig.
- **They're drawn as their full Style figure** in the front hall, on the knock and on their gig cards. Their small gigs (a reading spot, a guest corner, a breakfast nook) also show up at Keegan's desk.
- New check: `real people (spec 008 D)` in `npm run check`.
- Fixed along the way: "Every neighbor's story" now counts the four neighbors only, not every visitor.

### Deviations from the spec

- **Real people and made people don't come to parties yet.** Only Sarah, Keegan and the neighbors have small map figures that walk around the home. People drawn from a Creator look need those first.

### What is left

- Keegan's real list, with a photo or notes for each person, put into `src/private.js` (git ignores it) in the shape in `private.example.js`.
- Map figures for real and made people, so they can come to parties.

## Dec 2, 2026: the sleep outfit (Dev)

Spec 002 part F's sleep outfit, used by spec 006's late night.

### What was built

- **Sarah and Keegan each keep a sleep outfit**, next to their everyday one. It starts as a soft tee, joggers and slippers, with their everyday hair. Those pieces are already theirs, so it costs nothing in Life.
- **In Life they wear it late at night** (10 PM to 6 AM) **and while asleep in bed.** The rest of the day, it's their everyday outfit. Sandbox has no clock, so it doesn't change by the hour.
- **The Style screen has a sun at the top left.** Tapping it turns to a moon, and the screen dresses the sleep outfit instead. Tap again for everyday. Each saves on its own, and favorites work on both.
- New check: `the sleep outfit (spec 002 F, 006)` in `npm run check`.
- The Dec 1 sweep's map check now runs at 2 PM. It used the real clock, so at night it would have seen the sleep outfit.

### Deviations from the spec

- **The sun and moon button is new on the Style screen.** `style-v1` has no spot for choosing which outfit to dress, so it sits at the top left, opposite the heart and camera.

## Dec 2, 2026: the street, and Invite over (Dev)

Spec 008 part C, and part E's Invite over, from `mockups/neighborhood-v1` (approved Nov 26). The street's drawing code is ported from the mockup.

### What was built

- **The street:**
  - One short Philly block in the home's view, in the approved order: a large lot, Priya, a small lot, Dot, home, Marco and Jules, a medium lot, Theo on the corner, and the pocket park across the street.
  - It follows the real season: blossoms in spring, green in summer, orange leaves, mums and pumpkins in fall, and snow with string lights in winter.
  - At dusk it dims, and at night the windows, door lamps and street lamps glow.
  - Marco and Jules's window shows boxes until their home is done, and Biscuit waits on Priya's stoop once they've met.
- **Getting there:**
  - Tap the front door and pick **GO OUTSIDE**, in Life and Sandbox. The back door still goes to the yard.
  - A door now wins over a piece standing in front of it, so it can always be tapped.
- **Walking:**
  - Tap a home, or the block strip at the bottom, or use the D-pad left and right. Sarah walks there, and the view follows her.
  - Then that home's card opens. B closes the card, and B again goes back in.
- **The cards:**
  - **Home:** GO IN and INVITE.
  - **A neighbor's home:** their face, friendship hearts and where their story is.
    - **KNOCK** opens from their second visit. She says hi with a short chat, back to the street after, and First visit next door fires.
    - **REDO HOME** appears once visit 4 has asked. The first time it's the story's 600-coin gig. After that it's free changes, opening with her design as she left it.
    - **INVITE OVER** before then.
  - **An empty lot:** its size and **BUILD HERE**, which opens Build there. Once she's built on it, the card offers GO IN and BUILD.
  - The street bar has GO IN, INVITE, and MAP (the Homes list).
- **Invite over** (part E's Claude default): everyone she's met comes over, like a party without a holiday. Four households at once counts for A full house of visitors, as at a holiday party.
- New check: `the street (spec 008 C, E)` in `npm run check`, at 375 × 667 and 320 × 480, including a real tap on the front door in Sandbox.

### Deviations from the spec

- **Saying hi happens in the front-hall chat**, not inside their home. Their homes are only built as the redo's room.
- **Visit 4's ask still opens the redo straight away**, as before, and the street's REDO HOME is there too, if she says "another time".
- **MAP opens the Homes list.** The mockup's MAP had no screen of its own.
- **Story visits still come to her door**, not from walking on the street.
- **Neighbors don't walk on the street.** Only Sarah does.

### What is left

- Part D, real friends and family: waits on Keegan's list.

## Dec 2, 2026: visitors, part B: Marco and Jules, Priya and Theo (Dev)

Spec 008 part B for the other three neighbors (Dot's was built Nov 28), with the bible's The block beats. This was waiting on a playtest of Dot's story; Keegan's call on Dec 2 was to keep building and test it all at the end.

### What was built

- **Three more stories, four visits each**, from the bible's beats. The chat lines are a Claude draft, like Dot's.
  - **Marco and Jules:**
    1. a cozy corner behind the boxes;
    2. a "we live here now" living room;
    3. outfits for the baby shower (Jules, then Marco);
    4. the nursery, as their home redo.
  - **Priya:**
    1. Biscuit runs into the yard, and she asks for a spot for him (Louie grumbles, Ralph leaves);
    2. off-duty clothes that aren't scrubs;
    3. a calm corner for after night shifts;
    4. a calm bedroom and reading nook.
  - **Theo:**
    1. an outfit for selling at the market;
    2. a painting spot by his window;
    3. a sharp outfit for opening night;
    4. his studio into a gallery-ready loft.
  - Visits 1 to 3 pay 250 coins and the home pays 600, as with Dot. Sandbox plays them for no coins.
- **Their sets**, 12 new pieces drawn in code:
  - **Soft nursery:** a crib with a teddy, a mobile, a rocking chair, a cloud rug.
  - **Artist loft:** a studio easel, a paint-splattered rug, a hanging gallery wall, a loft daybed.
  - **Cozy calm:** blackout curtains, a calm reading chair, a tea cart, a dog bed for Biscuit.
  - Visit 2's gig unlocks the first piece, and the finished home unlocks the rest. Sandbox has them all.
- **Outfit gigs dress the neighbors themselves**, each with their own look. Marco and Jules's gig dresses Jules, then Marco, and the hearts count both.
  - New likes for outfits: comfy, dark colors, dressed up, a hat.
  - The banner says who it's for.
- **Pacing** (a Claude default):
  - Dot comes first.
  - Each next neighbor starts once the one before has done their first gig, in this order: Dot, Marco and Jules, Priya, Theo.
  - There's one story visit a day in all, and the one furthest behind goes first.
  - After their stories, they drop by about every other day with an ordinary gig of their own.
- **Moments:** every neighbor's story finished fires once all four homes are done. All four households come to parties once she's met them.
- **Chat lines wrap to the dialog box**, with Bigger text too, and the ask's box grows to fit. Before, a long line could run past the right edge.
- New check: `stories (spec 008 B)` in `npm run check`. Two older checks were updated: the starting catalog counts leave out the new sets, and Dot's chat may take one more press now that it wraps.

### Deviations from the spec

- **Biscuit runs into the yard in the chat's words**, not on the map. The neighbors don't walk outside yet. The street (part C) comes next.
- **The redo of their homes opens straight from visit 4's ask**, as with Dot. The street, where she'd knock on their door, is part C.

### What is left

- Part C, the street.
- Part D, real friends and family: waits on Keegan's list.
- Part E's Invite over.

## Dec 2, 2026: the memory book, part D: the reward pieces (Dev)

Spec 007 part D, with the bible's rewards table (a Claude draft).

### What was built

- **24 reward pieces** across 7 chapters, at 3, 6 and 10 moments each:
  - **The cats:** a pair of cat beds · a gallery wall of cat art · a big cat tree.
  - **Garden:** a tiered birdbath · a garden bench with string lights over it · a rose arbor.
  - **Kitchen:** a herb rail · open shelves and a breakfast nook · a retro fridge (it works as a fridge).
  - **Holidays:** a garland for every season (its colors change with the season) · an ornament shelf · a lit-up holiday village.
  - **Home:** a mood board · a sewing corner and a dress form · a drafting table.
  - **Friends:** floor cushions · a snack table and string lights · a record player console.
  - **The two of us:** a cozy throw · a "home" sign · a wall of pictures of the two of them.
  - Each has 4 swatches and works with paint mode and all four turns. The yard ones go in the yard tabs.
- **Life:**
  - When a chapter reaches a step, its pieces join the catalog free (YOURS on the card), with a small ribbon on their cards and the New dot.
  - A **New in your catalog** card lists them, with LATER and **PLACE IT**. PLACE IT picks the first piece up to place, and goes to the yard for a yard piece.
  - Moments from Sandbox count toward Life's steps, since it's one book.
- **Sandbox** has every reward piece from the start.
- **The book's ribbon line** now reads "A birdbath is yours · next at 6", and "All three are in your catalog" at the end, instead of "coming in an update".
- New check: `rewards (spec 007 D)` in `npm run check`.

### Deviations from the spec

- **The Garden rewards are fancier versions** of the plain birdbath, bench and lights in the Garden decor tab: a tiered birdbath, and a bench with lights strung over it. Both are in the catalog (see the part B and C notes).
- **The Friends record player is a console with records**, since the catalog already has a plain record player.
- **No mockup was drawn for the reward pieces.** They're drawn in code to the furniture sheet's standard, like the rest of the catalog. They're worth a look in the holistic playtest.

### What is left

- Nothing in spec 007 is left to build. The real notes wait on Keegan's writing.

## Dec 2, 2026: the memory book, part C: Keegan's notes hidden around the home (Dev)

Spec 007 part C. Built on placeholder notes: Keegan's real notes go in the private data file at the final build (spec 007, Privacy), and the Notes for Sarah sheet is still his to write (bible To do).

### What was built

- **Each note is a row in the private data:** its text and signature, a few words for the book ("On her pillow"), the kind of piece it hides in, and when it can be found. The placeholder file explains the shape at the top, with 6 dummy rows.
- **Dated notes** become findable on their date, from the first open that day. They wait until she finds them, even after the day passes. Only dates from her first day of play on count.
- **First-month notes:** one more becomes findable every 3 real days, counted from her first day of play.
- **Where:**
  - Each note hides in a kind of piece: a bed, a dresser, a sofa, a bookshelf, the fridge, a desk, a frame, a jar, a coat hook, a gift or a chair.
  - If that piece isn't in the home, it moves to a similar one (a dresser note goes to a wardrobe, then a bookshelf). Then it tries any drawer or shelf, so it's never lost.
  - Once a note is on a piece, it stays there.
- **Finding one:**
  - A findable note glows softly on its piece, with a folded paper peeking out. On her very first note the glow is brighter.
  - Tapping it shows **LOOK** in the action bubble, first in line. LOOK opens the Note found paper.
  - The note is filed in the book, and the moments fire: First note found, and Every note found once all of them are in, the tree note included.
  - Each note is found once, in Life or Sandbox, since it's one book.
- **Christmas:** if her first open is after Christmas, the gift with the note under the tree waits for her that first time. It goes by the tree if there is one, otherwise by the sofa.
- New check: `notes (spec 007 C)` in `npm run check`, which moves the clock through each rule.

### Deviations from the spec

- **The first first-month note shows on day 3**, not day 1, so it doesn't land on the same day as the tree note. The spec says "every 3 real days, counted from her first day".
- **She doesn't walk over to open it.** Look opens the paper straight away, as with the tree gift.

### What is left

- Keegan writes the real notes in the Notes for Sarah sheet. They go into `src/private.js` (git ignores it) with the shape in `private.example.js`.
- Part D, the reward pieces.

## Dec 2, 2026: the yard, part D: the eight chores (Dev)

Spec 005 part D, from `mockups/minigame-v1`.

### What was built

- **The shared frame** (from the mockup):
  - a header card with the job, an icon, a word and the progress bar with its percent;
  - the spot, zoomed in;
  - a hint and DONE at the bottom.
  - There's no timer and no way to fail. Bigger text makes the hint a step smaller, so it never runs under DONE.
- **The end card:**
  - 1 to 3 sparkles: 3 for a full job, 2 from three-quarters done, 1 for less.
  - The coins and PLAY AGAIN / BACK HOME.
  - In Life it pays 20, 30 or 40 coins, once a real day per chore. A replay says "Already paid today", and Sandbox says "Just for fun".
- **The eight chores:**
  - **Mow:** drag the mower over the long grass, and mowed rows turn to light and dark stripes. Ralph leaves the yard as soon as the mower starts.
  - **Weed:** drag each weed up and away. One stubborn weed takes two tugs.
  - **Water:** hold the can over each drooping plant until it perks up. When it's done, every outdoor plant in her real yard is watered too.
  - **Rake:** sweep the leaves into one pile. Louie often jumps in at the end, and the rating stays.
  - **Shovel snow:** drag along the path to the back door, and the snow piles up at the edges.
  - **Dishes:** scrub the grime off each of 4 plates, then tap to rinse. The stack wobbles but never falls.
  - **Vacuum:** drag over the dust bunnies. Ralph slowly leaves the room as soon as it starts.
  - **Fold laundry:** fold each piece twice, then onto the stack. About one time in three, Louie is asleep in the basket and has to be lifted out first.
- **Finding them in Life:**
  - A soft sparkle shows on a chore's spot when it's ready:
    - the lawn, the beds and a plant, in the yard view;
    - the kitchen sink, the middle of the house, and the laundry basket, indoors.
  - Tapping the sparkle asks **Do it / Not now**, with the cursor on Not now.
  - A chore is ready again after a day or a few, counted from the last time she finished it.
  - Mowing and weeding show from spring to fall, raking in fall and shoveling in winter. Leaving one does nothing bad.
- **Sandbox:** a **Chores** row in the Start menu lists all eight, to play any time for fun.
- New check: `chores (spec 005 D)` in `npm run check`. It plays all eight to the end with real touches at 375 × 667 and 320 × 480, and checks the pay, replays, Done early, the cats, the Water chore, the sparkle and Not now, the seasons and the Sandbox list.

### Deviations from the spec

- **Dishes are ready once a day**, not after Keegan cooks. Keegan's cooking schedule is part of idle life, which isn't built yet.
- **The vacuum sparkle sits in the middle of the ground floor**, since vacuuming has no piece of its own to sit on.
- **Laundry needs the laundry basket placed** in the home. Without one, its sparkle doesn't show. Sandbox can still play it from the menu.

### What is left

- Linking the dishes to Keegan's cooking, once idle life is built.

## Dec 2, 2026: the yard, parts B and C: plants, seasons and the Garden moments (Dev)

Spec 005 parts B and C, from `mockups/yard-v1` frames 2 and 3.

### What was built

- **27 plants**, the bible's starter list, each one data row (spec 005, Plant data):
  - spring: tulips, daffodils, peas, lettuce, strawberries;
  - summer: sunflowers, roses, tomatoes, peppers, zucchini, basil;
  - fall: mums, pumpkins, kale, onions;
  - winter: holly, poinsettia, winter greens, a potted pine;
  - all year: mint, rosemary, salad greens, monstera, pothos, snake plant, succulents and the red mushroom planter.
- **Two new yard tabs, as in the mockup:**
  - **Seeds** (packets) and **Pots** (plants sold potted).
  - Three cards a row, each with its packet, name, price and days. The heading names the season, like "SEEDS: SUMMER".
  - Seeds out of season wait at the end of the list, marked "BACK IN MARCH".
- **Planting:**
  - Drag a packet, or pick it with A, and it goes into the nearest free spot. A raised bed has 2 spots, a long bed 3, a planter, pot or barrel 1, and the greenhouse 6 on its tables.
  - Plants only go in beds and pots, and bed spots only take plants.
  - In Life a packet costs 5 to 20 coins.
- **Four stages**, each drawn: a seed mound with a marker stick showing the plant, a sprout, a leafy clump, and Ready (in bloom, ripe or full size). They're split evenly over the plant's real days.
- **Water:**
  - About 20 minutes of play empties a plant's water. A thirsty plant droops, pales and stops growing until she waters it, then perks right up.
  - While she's away it keeps growing and the water doesn't move.
  - Nothing ever dies, and the clock going back never shrinks a plant.
- **The plant's card** (frame 2):
  - its name, "Planted Jul 10 · ready in 2 days", the four stages, and the water bar with a word for how it's doing ("Thirsty, paused");
  - the buttons WATER IT, PICK or CUT when it's Ready, MOVE and DONE.
  - In Life, tapping a plant in the yard opens its card.
- **Harvest:**
  - Pick sends veggies and herbs to the pantry, and the Cooking screen reads it: peppers and onions count for the nachos' "Peppers and onion".
  - Herbs and greens grow back from Sprout. Other veggies leave the spot free.
  - Cut turns a Ready flower into a vase of it. The vase waits in Storage, to go anywhere indoors.
- **Seasons**, on the spec's dates (spring from March 20, summer from June 21, fall from September 22, winter from December 21):
  - Outdoors she can plant only the current season's seeds, plus the all-year list outside winter. The greenhouse and indoor pots take the all-year list any time.
  - In winter the outdoor beds rest under snow: plants stop where they are and pick up again in spring. Beds and plants show snow on top.
  - Winter plants in pots keep growing outside, and the greenhouse and houseplants grow all year.
- **Rain:** about one spring or summer day in three, the first open of the day brings a soft shower that waters every outdoor plant.
- **Sandbox:** every plant is free and any season. A plant goes in Ready, and the stage chips set any stage. There's no water to track.
- **All 10 Garden moments** (part C): first seed, first sprout, first bloom, first harvest, a full bed, a houseplant grows up, the greenhouse goes up, snow on the beds, a pumpkin grown in fall, and plants from all four seasons.
- New check: `plants (spec 005 B, C)` in `npm run check`. It covers each rule above, with the clock moved forward and back. Two older checks now skip plants: plants need a bed, and they have no color swatches.

### Deviations from the spec

- **The season starts on the spec's dates, not the mockup's.** The mockup shows "SEEDS: SUMMER" on June 13, but the spec's summer starts June 21. I followed the spec.
- **Plants have no color swatches or paint mode.** A plant's colors are its own.
- **Watering is the WATER IT button**, not a watering can she carries. Sarah doesn't walk outside yet (see part A's notes). The same goes for picking.
- **Reward pieces:** the bible lists a birdbath and a garden bench with string lights as Garden chapter rewards (spec 007 part D, not built yet). Spec 005 part A puts a birdbath, a bench and lights in the Garden decor tab, so they're in the catalog now. When the rewards are built, they can be their own special versions.

### What is left

- **Part D, the eight chores.**
- **The reward pieces** for 3, 6 and 10 Garden moments (spec 007, part D).
- **Idle life:** Sarah found watering out back on a Life morning (the Life mode spec picks when).
- **Plants' bounce and sparkle when watered.** For now a note says "PERKED RIGHT UP".

## Dec 2, 2026: the yard, part A: laying out the yard (Dev)

Spec 005 part A, from `mockups/yard-v1`.

### What was built

- **Getting there:**
  - A Yard button with a little tree, on the right of the home screen.
  - **GO TO THE YARD** on the back door works now. It used to say Coming soon.
  - In the yard, the tabs read HOME, STYLE and YARD, as in the mockup. HOME takes her back inside, with the view, walls and floor she left.
- **The yard view:**
  - The home turns half a turn, so the back yard faces her, as in the mockup.
  - The walls go up, and the view sits on the yard a little closer in.
  - She can still pinch, slide and turn.
  - The view she had inside is what's saved.
- **Five yard tabs:**
  - Beds and planters: a raised bed, a long raised bed, a planter box, a big clay pot and a half-barrel.
  - Paths and patio: ground to paint, a wide stone step and an outdoor rug.
  - Fences and gates: a picket fence, a tall board fence, an iron railing, a garden gate and a low hedge.
  - Garden decor: a birdbath with a robin, a garden bench, a bistro table and chairs, a string-light post, a garden lantern, a bird feeder and a sundial.
  - Structures: a greenhouse with planting tables and a garden shed.
  - Every piece has 4 to 6 swatches and works with paint mode, turning, moving, Undo and Life prices, like indoor pieces.
- **Ground:**
  - Pick lawn, soil, stones, gravel, brick, patio or deck on the Paths tab.
  - Then tap or drag across the yard to paint it. Tap the card again to stop.
  - Ground only goes outside the house. Undo takes it back, and it's saved with each home.
- **Indoors or out:**
  - Yard pieces stand only on open ground ("IT GOES OUTSIDE, IN THE YARD").
  - Pots, planters, the bench, the bistro set and the lantern can go indoors too.
  - Indoor furniture can't go in the yard.
  - A room built over a yard piece sends it to storage, so nothing is lost.
- **The Philly yard** starts as a plain lawn with a tall board fence down the far side. The fence is added the first time she goes out, as ordinary pieces she can move or put away.
- New check: `the yard (spec 005 A)` in `npm run check`, at 375 × 667 and 320 × 480. It covers a real tap and a real drag painting the ground. The old check that "GO TO THE YARD" says Coming soon now expects the yard.

### Deviations from the spec

- **The Yard button sits in the right-hand column** with the view buttons. The home screen has no room for a fourth tab next to HOME, STYLE and BUILD. In the yard, the third tab reads YARD, as in the mockup.
- **Ground is free in Life mode.** The bible prices floors and walls, but not yard ground. The yard pieces cost coins like other pieces.
- **The fence runs down one side only.** The mockup's near sides are open so the yard can be seen. A fence across the near edge hid the whole yard in the turned view.

### What is left

- **The cats in the yard:** napping in the sun and watching birds. Sarah and the cats still only walk indoors.
- **The upper floors and roof seen from the yard.** The yard view shows the ground floor only, like the Build screen.
- **The greenhouse as a walk-in room.** For now it's a placed piece with planting tables. Planting in it comes with part B.
- **Seeds, plants, water, seasons and moments** (parts B and C), then **the chores** (part D).

## Dec 2, 2026: Build, doors, windows, floors, papers, upper floors and stairs (Dev)

Spec 004, parts C, D and E (build order steps 2 and 3), from `build-v1`.

### What was built

- **Doors** (Door tool): wood, glass, Dutch, arched, French (2 wide) and sliding (2 wide).
  - Tap a wall to put one in. Tap a door that's already there to change its kind or color.
  - A door can't go where it would block stairs or where furniture stands. A short note says why.
  - **Front door:** the first outside door on the ground floor is the front door, where visitors knock. FRONT DOOR in the tray, then a tap on another outside door, moves it.
- **Windows** (Window tool): sash, tall, round, wide (2), bay (2) and window seat (2), on either side of any wall.
- **Colors:** each door and window takes one of 6 colors from the tray.
- **Floors** (Floor tool): planks, oak, walnut, herringbone, checkered, tile, hex, carpet, cork and stone. A tap on a room fills it. Each takes a palette color.
- **Papers** (Paper tool): plain paint, stripes, floral, dots, gingham, wainscot, brick, paneling and Nina's wallpaper. A tap on a room papers its inside walls. Each takes a palette color.
- **Floors 2 and 3:** the floor buttons go up to 3 floors. A room upstairs must sit over a room below ("IT WOULD HANG IN THE AIR").
- **Stairs** (Stairs tool): straight (1 × 4), L-turn (2 × 3), spiral (2 × 2) and ladder (1 × 1).
  - TURN turns them 4 ways.
  - They need a room above to step off into. They cut a stairwell with a banister in the floor above.
  - Erasing them closes the stairwell.
- **Erase** takes out stairs, doors and windows as well as walls and floor tiles.
- **Naming:** tap the home's name on the Build tabs to name it.
- **Moment:** "A whole new home finished" fires the first time a built home has at least 3 rooms, a front door, a window in every room and furniture in every room.
- **Life prices:** doors and windows cost 50 coins each, and erasing gives the coins back.
- New check: `building (spec 004 C, D, E)` in `npm run check`.

### Fixed along the way

- With Bigger text on, the stairs tray ran off the screen. It's now shorter at 430, 375 and 320 wide.

### Deviations from the spec

- **Doors and windows go on with a tap on the wall**, not by dragging a card onto it. The tap is easier on the small screen. The red cross shows as a short note instead of on a ghost.
- **One color per door or window**, not separate paint parts (frame, door, glass trim).
- **A paper tap papers the whole room.** Each wall side can't have its own paper yet.
- **The floor tool fills a room with a tap.** Dragging across single tiles isn't built.

### What is left

- Separate paint parts for doors and windows.
- A paper for each wall side.
- The flat roof on top of the highest floor.
- The dimmed floor below on an empty upper floor.
- Drawing the L-turn, spiral and ladder to the `build-v1` standard. They're drawn in code at the same scale, but have no approved mockup yet.

## Dec 2, 2026: the Creator, fine tuning, ages, extras and where people live (Dev)

Spec 003, parts C, D and E, and the rest of the shapes (build order steps 2 and 3), from `mockups/creator-v1` frames 2 and 3.

### What was built

- **The Age tab** (`creator-v1` frame 2):
  - **Age:** kid, teen, adult and elder, each its own size.
    - A kid is about three-quarters of an adult's height, and a teen nine-tenths. The body loses rows while the head keeps its size, so a kid reads young rather than shrunk.
    - An elder stoops a little, and starts with grey hair and smile lines.
  - **Gender:** woman, man or nonbinary. Each sets the pronouns: tap to switch between she/her, he/him and they/them, or EDIT to type her own (up to 3 short words).
  - **Ten sliders, 7 steps each, two at a time** with ‹ 1/5 ›: eye spacing, eye size, eye height, brow height, nose size, lip fullness, jaw width, cheeks, height and build. A slider follows the thumb.
  - **Four switches:** freckles, dimples, smile lines and a tooth gap.
  - **RESET** sets the sliders back to the middle.
- **The More tab** (`creator-v1` frame 3), with seven sub-tabs:
  - makeup: eyeliner, shadow, mascara, lipstick and blush, in palette colors;
  - freckles: none, light, some or lots, and rosy cheeks;
  - facial hair: stubble, mustache, goatee, short beard, full beard or sideburns, in the hair color or its own;
  - glasses: round, square, cat-eye, big, thin or half-rim, in any of 8 colors, with tinted lenses;
  - piercings: ear studs or hoops, a nose stud or ring, brow and lip, in gold or silver;
  - tattoos: 8 designs (heart, flower, cat, star, moon, swallow, vine and a small word) on 6 spots (forearm, upper arm, wrist, ankle, neck and shoulder), in any of 6 inks;
  - birthmarks: a dot, an oval, a heart or a splash, moved with a drag on the person.
- **Tattoos and birthmarks show only on bare skin.** Each pixel checks it's skin, so a hoodie covers a forearm tattoo and a tank top shows it.
- **The rest of the shapes:**
  - faces: long, diamond, wide and soft;
  - eyes: hooded, upturned, downturned, wide and monolid;
  - noses: snub, Roman, flat and small;
  - lips: heart, wide, pout and thin;
  - hairstyles: pixie, shag, wavy bob, side part, curly top, twists, space buns, half up, top knot, long waves, fade, and curls with a headband.
  - The list is now 8, 10, 8, 8 and 24. Each new hairstyle is drawn on the shape of one of the first twelve, with its own details in every turn.
- **Where made people go (part E):**
  - After Done, a name and Style, a card asks WHERE DO THEY LIVE?: any home she's built in this mode, or No home yet.
  - People shows where each one lives, and an EDIT button opens them in the Creator again. Done saves the changes onto the same person and asks about their home again.
  - Keegan and Sarah never open in the Creator.
- **Memory book:** the first person made is now the Friends chapter's moment.

### What's left

- Made people visiting with ordinary gigs and chats comes with spec 008, part D.
- Made people don't walk the map: only Sarah and Keegan have map sprites.
- With buttons, the Age tab's left and right move one slider and A goes to the next. The More tab's choices are by touch, with left and right changing the sub-tab.

### Checks

- `npm run check` passes, with a new Creator section:
  - every slider changes the person (face sliders from the front and side, eye spacing from the front only, height and build from all four), and Undo steps back through each;
  - every switch changes the face;
  - kid is shorter than teen, and teen shorter than adult;
  - an elder starts grey with smile lines;
  - pronouns change and can be typed;
  - every extra goes on, takes its color and comes off;
  - a tattoo shows on bare skin, takes its ink, and hides under a sleeve;
  - a birthmark moves with a drag;
  - Done, then Style, then the card, then moving into a built home;
  - editing again changes the same person, Sarah never opens in the Creator, and the moment fires;
  - the Age and More trays fit at 3 sizes with Bigger text.
- The earlier Creator check now runs through all the new shapes.

### Changes from the spec and mockup

- **The tattoo designs** follow the spec's list (swallow, vine, a small word), not the mockup's (arrow, anchor, wave).
- **The bottom row** keeps Random, Undo and Done. The mockup shows Reset and Next on the Age tab and None and Done on More, so RESET sits in the Age tab and NONE in the tattoo and birthmark sub-tabs.
- **A kid is about three-quarters** of an adult's height, not two-thirds: with the head kept its own size, two-thirds left the legs too short to read.

## Dec 2, 2026: outfit favorites and the Style camera (Dev)

Spec 002, part E, with `mockups/favorites-v1` frame 3. That finishes spec 002 except the sleep outfit (below).

### What was built

- **The heart in Style** opens a card of outfits:
  - **SAVE THIS OUTFIT** keeps the whole look as a favorite:
    - every piece, color, pattern and print, and the hairstyle;
    - a short default name like "Cozy Sunday", which she can change in the phone's text box.
  - **Any saved look** goes straight onto whoever is on the Style screen.
  - The piece tray's FAVORITE opens the same card.
- **Favorites, Outfits tab** (Start, then Favorites), as `favorites-v1` frame 3:
  - each look on its person in front of the mirror room, with its name and who it was saved on;
  - "PICK, THEN A PERSON": she picks a look, then the People list asks WHO WEARS IT?, and Style opens on that person wearing it.
- **Favorites work across the whole game:** they're kept once with the room favorites, in every home and mode, on anyone.
  - On Sarah, a look keeps her ginger.
  - Anyone keeps their own hairstyle if the look's isn't one of theirs (Sarah's four, Keegan's three).
- **In Life,** pieces she doesn't own show their total price first: BUY ALL pays for them, and ONLY MINE leaves them off.
- **The Style camera:** a clean picture of the person in the mirror room, with no tray, bar or buttons.
  - It goes to her phone through the share sheet, and a small copy goes into the memory book's Photos, like a room picture.
  - "Keegan's outfit" and the date show under the print.
- **Memory book moments that now happen:**
  - First outfit designed: the first change she makes in Style.
  - The ORANGE ROCKS tee, worn: Sarah puts it on.
  - First favorite saved also counts an outfit.

### What's left

- The sleep outfit for spec 006 (spec 002, part F, *Claude default*): pajamas now exist, so it's ready to build with Life's late-night idle life.

### Checks

- `npm run check` passes, with a new section:
  - the heart keeps every color, pattern and the hairstyle;
  - a look saved on Sarah goes onto Keegan and a made person in Life (the spec's Done when);
  - Sarah keeps her ginger, and hairstyles that aren't someone's own stay off;
  - Only mine and Buy all in Life;
  - the Style picture has no tray, goes into the book, and A closes it;
  - the ORANGE ROCKS moment fires;
  - the Outfits tab, then WHO WEARS IT?, then Style on them, and it fits the screen.
- **Two real bugs, found and fixed while building:**
  - two looks saved in the same instant showed the same picture, because the picture was kept by save time only;
  - the earlier outfits check reloaded the page and could fail at random, like the reloads found in the Dec 1 sweep. It now reopens from storage.

### Changes from the mockup

- The tiles show Sarah and Keegan as their crisp map sprites (`people-v1`) rather than a shrunken big figure, which blurred at that size. A made person shows the big figure at half size, head to knee.

## Dec 2, 2026: the whole wardrobe, all 60 pieces (Dev)

Spec 002, build order step 2: the rest of the bible's Clothing list. Keegan asked on Dec 2 for the next parts to be built back to back, with his playtest at the end.

### What was built

- **All 60 pieces on the bible's list**, 34 of them marked with hearts from their photos.
  - Tops (16, coats and cardigans included): the rose crochet-flower cardigan, the leopard sweater, the cream turtleneck, the slate-blue puffer vest, the mauve-pink tee, the navy plaid cardigan, three camp shirts, the white button-down with a navy tie, a plain tee, the cable-knit sweater and a tank top.
  - Bottoms (9): light cuffed jeans, light-wash jean shorts, blue chino shorts, wide-leg trousers, overalls, soft joggers and leggings.
  - Dresses (7): the eyelet sundress, the burgundy long-sleeve mini, a wrap dress, a sweater dress, an overall dress over a tee, and a party dress with a full skirt.
  - Coats (4): the floral puffer, the denim sherpa jacket with her pins, and a raincoat with a hood.
  - Shoes (8): strappy heels, slippers, sneakers, rain boots, sandals and cozy socks.
  - Extras (11): clear and tortoiseshell glasses, gold hoops, the gold claw clip, the pink cap, the cream cap with a brown brim, dark sunglasses, a beanie, a scarf and a tote bag.
  - Holiday (5): the red tartan Christmas pajamas with lace trim, an ugly Christmas sweater, a Santa hat, a witch hat and a Valentine's heart sweater.
- **Pieces from their photos start in their real look:** the leopard spots, the cardigan's plaid, the camp shirts' floral, print and stripes, the sundress's florals, the puffer's flowers, and the pajamas' tartan. She can still change any of them.
- **Each piece is drawn in all four turns and on the map sprite**, from a few traits on the same body:
  - sleeve length; the collar (crew, turtleneck, a shirt collar with buttons, or a V);
  - the knit's motif (cables, hearts or a Christmas band);
  - a coat's length and whether it has sleeves; quilting, the sherpa collar, the hood;
  - cuffs, wide or slim legs, the overalls' bib;
  - a dress's sleeves, length and flare, a sash, ribbing, lace, and the pajamas' pants;
  - each kind of shoe and hat.
- **New extras slots,** one piece each: glasses, earrings, a hair clip, a scarf and a bag. Sunglasses swap for glasses.
- **Every new piece takes the Style tools:**
  - swatches, paint on each of its named parts, and the six patterns;
  - tees, tanks and hoodies take her own prints.
- **The Holiday tab** (spec 009):
  - in Life, a holiday's clothes are for sale in their season (Christmas in December, Halloween in October, Valentine's in early February), and a bought piece stays hers after;
  - Sandbox has all five any time.
- **Dot's outfit gigs:** a sweater now counts as warm, and sneakers, slippers, rain boots and cozy socks count as comfy shoes.
- **The brush chip** on a worn card moved below the swatch dots, so it no longer covers one.

### What's left

- Part E: outfit favorites and the Style camera.
- More holiday clothes come with each holiday set after Christmas (bible).
- Sarah's own look already has her gold hoops, so the Gold hoops piece mostly matters for Keegan and made people.

### Checks

- `npm run check` passes:
  - every one of the 60 pieces takes each swatch, paint on each part and the six patterns, in every turn it can be seen from;
  - glasses and earrings aren't seen from behind, and the tote isn't seen from the side;
  - the list holds 60 pieces with 34 hearts;
  - the leopard sweater starts in leopard;
  - each extra has its own slot;
  - the pajamas replace the top and bottom;
  - the Holiday tab follows the season in Life, and Sandbox shows all five.
- The check found one drawing bug, now fixed: the witch hat's cone was drawn as solid outline, so its color and patterns didn't show.

### Changes from the spec

- The rose crochet-flower cardigan, both cardigans, the vest, the puffer, the jacket and the raincoat sit in the coat slot over a top. They stay under the Tops tab, as the bible puts coats there.
- The overall dress and the pajamas are each one piece in the dress slot. The overall dress has its own tee drawn under it.

## Dec 2, 2026: outfits, colors, paint, patterns and her own prints (Dev)

Spec 002, parts C and D, from `mockups/style-v1` (frames 2 and 3). Keegan picked this as the next build on Dec 2. It's built with the 10 pieces that exist; the other 50 come next.

### What was built

- **Opening a piece's colors:** there are three ways in.
  - A small brush chip on a worn piece's card.
  - A tap on the piece on the person (cap, top, coat or dress, bottom, shoes).
  - A on a worn card, with the buttons.
- **The piece tray** (`style-v1` frame 2):
  - the piece's name;
  - its swatches, where one tap swaps the whole piece and clears its paint and patterns;
  - PAINT PARTS;
  - the six patterns, each shown in the piece's own colors;
  - TAKE OFF, EDIT PRINT (on tees and hoodies) and DONE.
  - FAVORITE says outfit favorites come next (part E).
- **Paint parts:**
  - Each piece's parts are named on buttons:
    - tee: body, sleeves, collar;
    - flannel: shirt, sleeves, tee;
    - hoodie: body, sleeves, hood;
    - coat: coat, sleeves, buttons;
    - jeans: denim, button;
    - skirt: skirt, hem;
    - dress: dress, straps;
    - boots and high-tops: the boot or canvas, and the sole;
    - cap: crown, brim.
  - Any color from the 24-color palette, with My colors above it.
  - Each part can take a pattern, except trims (collar, hem, straps, sole, buttons, button).
  - COLOR 2 paints the pattern's second color. It starts cream, or ink on a light piece.
- **Patterns** follow the body's light and shade and wrap around the sides, in all four turns.
  - A pattern replaces the flannel's tartan on the part it's on.
  - Each person's copy of a piece keeps its own colors.
- **Her own prints** (`style-v1` frame 3):
  - FRONT and BACK; picking one turns the person to show it.
  - Two lines of up to 6 letters, typed with the phone's keyboard: tap a line.
  - The letters: A to Z, 0 to 9, ! ? ', a heart (type <3) and a star (type *), in one rounded style.
  - Seven letter colors, CLEAR and DONE.
  - The ORANGE ROCKS tee starts with ORANGE ROCKS on the front and AND SO DO I on the back, and she can change it.
- **On the map:** the map sprites wear the paint, each piece's main pattern, and a print as a small light patch.
- **Buttons:**
  - Piece tray: left and right try the swatches, up and down the patterns, A opens Paint parts, and B is Done.
  - Paint tray: up and down pick the part, left and right move along the palette, A paints, and B goes back.
  - Print tray: left and right pick front or back, up and down the line, A types it, and Select changes the letter color.
- **Prices:** paint, patterns and prints are free in Life. Only the pieces cost coins.

### What's left

- **The other 50 pieces on the list:** they come next and take these tools as they're added.
- **Part E:** outfit favorites and the Style camera.
- **Patterns on the map:** they show on each piece's main part only. Sitting, the lap and the back at a desk show the pattern's main color without the pattern.

### Checks

- `npm run check` passes, with a new outfits section:
  - every piece takes each of its swatches, paint on each part, and each of the six patterns, in all four turns;
  - a swatch clears paint and patterns;
  - the print letters are filtered as the spec lists;
  - the ORANGE ROCKS tee starts with its print;
  - new front and back lines, the letter color and Clear all show;
  - a hoodie takes a print, and jeans don't;
  - the map sprite wears the paint and the pattern;
  - it's all kept after reopening;
  - the brush chip, a tap on the person and A on a worn card open the tray, and A and B work inside it;
  - every tray fits at 430, 375 and 320 wide, with Bigger text on and off.
- The check found one bug, now fixed: with a dress on and no top, Style stopped with an error while drawing.

### Changes from the spec and mockup

- **TAKE OFF** is a button in the piece tray; the mockup has only EDIT PRINT and DONE there. With buttons, A on a worn card now opens its colors, so TAKE OFF is how buttons take a piece off. A tap on the card still takes it off.
- **The second pattern color** is picked with a COLOR 2 switch in the paint tray (spec: *Claude default*, two colors she picks).
- **Typing a print line** uses the phone's own text box, the same way the Creator names a person, one line at a time.

## Dec 2, 2026: the full bug sweep, and outfits on the map (Dev)

The Designer's Dec 1 bug sweep prompt (144 items), before Keegan's next phone playtest. It's testing and fixing only, plus spec 002 part F, which Keegan moved up (below).

### Built: spec 002, part F (the person in the home)

- **Order change:** Keegan's call, Dec 1: part F is built ahead of parts C to E, so the spec's build order changes for this one part.
- **Replaces the Dec 1 outfit fix** (below, PR #319). Two sessions built part F at the same time. Keegan chose this version on Dec 2, so it replaces that drawing code. That entry's check, the home sprite wearing the outfit straight away and after a reload, stays and passes.
- **What she wears in Style is what they wear on the map:** Sarah's and Keegan's map sprites are drawn from their Style outfit, in the same `people-v1` shapes:
  - the top, with a tee's print as two light lines;
  - a flannel's plaid in its own color;
  - a hoodie's strings and pocket;
  - a dress with thin straps and bare arms;
  - a coat open down the front;
  - jeans, a pleated skirt or soft shorts;
  - boots, high-tops or bare feet;
  - a cap;
  - Sarah's four hairstyles (always ginger), and Keegan's buzz cut, crop or bald, in his hair color.
- **Every pose wears it:** all four facings, standing and walking, the three sits, from behind at a desk, doomscrolling, lying down, and the head on the pillow (the cap comes off in bed). After the bath she steps out dressed.
- **It shows straight away** and is kept after reopening. Sarah's starting outfit draws pixel for pixel as `people-v1` draws it.
- **Also dressed:** Find Sarah's face in the top bar, Keegan in the cooking screen and Sarah in the visitor chat.
- **Memory book snapshots** keep the outfit worn that day.
- **Unchanged:** Ralph's bowtie still shows.
- **The contact sheet** has two new rows: four outfits in every pose.
- **What's left in part F:** the "sleep" outfit (spec 002 part F, *Claude default*). It's for spec 006 to use and has no pajama piece yet, so it waits for parts C to E and the rest of the 60 pieces.

### Fails found and fixed

- **Sarah from behind had Keegan's hair** (found under H 114 and 118): when she walked away from the camera, her head was drawn with Keegan's dark brown hair. She now shows her own curls, bun, bob, long curls or ponytail from behind.
- **The view reset on every open** (B 25, and B 26 by Keegan's pick, Dec 2):
  - Each home now keeps where she was looking: the zoom, the slide, the floor and the walls button (up, cut away or down).
  - It comes back after the title and Continue, after reopening, and after a backup import.
  - It's kept per home, so each lot remembers its own view.
  - Before, every open went back to floor 1 with the walls cut away. Keegan chose to remember both.
- **The tree note could be lost** (C 67): opening Keegan's gift took it from under the tree straight away, but the note only went in the book on PUT IN THE BOOK. Closing the app on the Note found paper lost it for good. The note now goes in the book as soon as it opens.
- **Running out of space** (D 78). This was a real risk on her iPhone:
  - The problem:
    - each photo is about 40 KB of text (64 KB at most), so 60 photos come to about 2.4 million characters, roughly 4.8 MB;
    - Safari keeps about 5 MB for the page;
    - all the photos sat inside the one memory book save;
    - and a save that didn't fit failed without a sign.
  - What would have happened: once the phone filled up, new moments, notes and photos would have quietly stopped saving, and her homes could have too.
  - Now each photo has its own key, so the book stays small.
  - A new photo is only kept if there's room to spare for her homes. If there isn't, a gentle note says so ("NO ROOM FOR THIS PHOTO", and she can still Share it to her phone).
  - Any save that doesn't fit keeps the last one that did, and says so gently ("NO ROOM TO SAVE"). Nothing already saved is lost.
  - Older books move their photos out on their own the first time they open.
  - The sizes, at their fullest:
    - every moment, 90 photos, 8 made people and every lot: the book is 196 KB without photos;
    - each mode is about 9 KB;
    - My colors and the rest are under 1 KB;
    - each photo is 40 KB on average, 64 KB at most;
    - with Safari's limit stood in for, about 48 photos fit before the "no room" note (it depends on how busy the photos are).
- **The camera said every photo went into the book** (found with D 78): it now says NOT ADDED TO THE BOOK when she picks Not this one at 60 photos, or when there's no room.
- **B skipped a step** (E 80, 85, 93):
  - the memory book opened from the Start menu closed all the way to the home, and now goes back to the Start menu;
  - Style opened from Start, then People, went home, and now goes back to People (HOME and Start still go straight home);
  - leaving the Creator by B goes back to People.
- **Turning the phone sideways** (F 97): the room was too short for its buttons (Group, Undo, Redo and the menu went under the tray). A cream card now asks her to turn it back upright, and the game comes back to full height when she does.
- **Bigger text cut off the time** (F 100): at 430 wide the Life top bar read "7:00 P", the M under Sarah's face. The top bar's words now keep their usual width, with taller letters, like the tray labels. The paint tray's My colors hint ran 4 px off the right edge, so it's shorter with Bigger text on ("Your colors show here.").
- **Long-press and rubber-band on iPhone** (F 99): the shared shell now turns off the long-press callout and the page's rubber-band scroll for every game (`engine/shell.css`). Text select and double-tap zoom were already off.
- **The last dish picked** (B 41) now saves right away, not only at the next change.

### What was checked, and how

- **A 1 to 6 (outfits kept):** Pass, by script.
  - Each mode keeps its own outfits, after the title, reopening and an import.
  - A Life purchase stays owned, with the coins still spent.
- **B 8 to 50 (leave and come back):** a script made changes in both modes, then compared everything saved after the title and Continue, reopening, and a backup, clearing the site and importing.
  - The changes: a piece's swatch, paint, pattern and props, the home's turn, zoom and slide, Style, hair, a made person, the bowtie, My colors, Bigger text and Recent.
  - Everything came back, except the view: zoom, slide, floor and walls (fixed, above).
  - The rest of B is covered by the existing checks, which all pass: storage, stacks, wall pieces, Build, lots, coins, Dot, gigs, holidays, parties, the book, the dots and favorites.
  - The pools don't repeat across reopening.
- **C 51 to 69 (closing partway through):** checked in the code.
  - Pass: everything but 67 (fixed).
  - The C 69 premise doesn't hold: Style, the Creator, the book, favorites, the camera, cooking and Build are all menus over the home screen, so save on close already runs from every one of them.
  - A party's guests are gone and its gifts kept; a gig saves her own home and pays nothing.
  - The Creator drops an unsaved draft after asking, and a confirm card applies nothing.
- **D 70 to 79 (saves):**
  - 70 to 76 and 79: Pass, by the existing checks and the code. A broken, empty or other game's file gives a kind message; Not yet changes nothing.
  - 78: fixed (above).
  - 77 (the iPhone share sheet): not tested, it needs the phone.
- **E 80 to 94 (getting around):**
  - Fixed: B one step (above).
  - Knocks wait while a screen is open, and the memory book pop card waits for the home.
  - 91 and 92 (pop-ups over screens, fast taps) were only spot-checked by script. They need the phone.
- **F 95 to 102 (iPhone 15 Pro Max):**
  - At 430 × 932 with a 59 px top and 34 px bottom safe area, the main screens sit inside the safe area, with Bigger text off and on.
  - A script found no word running off the screen at 430, 375 and 320 wide, Bigger text on and off, with a 12-letter made person, a long favorite name and the longest piece name. That's checked automatically now.
  - Not tested, they need the phone: Safari's toolbar shown and hidden (96), the real keyboard (98, though a shrink and grow back returns to full height), and the real iPhone (102).
- **G 103 to 107 (touch):** the list is below.
  - 104 to 107 (gestures fighting, taps behind people) are covered by the existing touch checks but need the phone to judge by feel.
- **H 108 to 118 (earlier bugs):**
  - The existing checks for each still pass.
  - New: the back-of-head fix.
  - 116: a screenshot of Sarah on a lone dining chair went to Keegan. She reads close to standing there, as the Nov 29 entry warned.
- **I 119 to 137 (features):** every existing feature check passes.
- **J 138 to 144 (time):**
  - Lamps change on their own while open.
  - A holiday that starts while the game is open dresses the home on the next open, never twice.
  - Needs use the frame time, not the clock, so changing the phone's clock or time zone doesn't drain them.
  - An hour-long session and daylight saving weren't run in real time.

### Touch targets under 44 pt (G 103)

Measured at 430 × 932, where 1 game pixel is 1.575 pt, so 44 pt is about 28 game pixels.

| Where | Size (pt) |
| --- | --- |
| Find Sarah's face | 27 × 27 |
| View buttons: floors 1, 2 and 3 | 32 × 22 each |
| View buttons: walls and turn | 32 × 35 |
| View buttons: group, undo, redo, menu | 32 × 25 |
| Piece chips over a piece (the same at every zoom) | 28 × 27 |
| Tray tabs (Home, Style, Build) | 76 × 25 |
| Catalog tab icons | 30 × 32 |
| Catalog page arrows | 28 × 22 |
| Catalog cards | 87 × 43 |
| Piece tray buttons (Put away, Move, Copy, Another, Done) | 44 × 32 |
| Paint part buttons | 115 × 28 |
| The 24-color palette | 30 × 27 each |
| My colors | 57 × 24 |
| Style tab icons | 46 × 32 |
| Style spin arrows | 54 × 41 |
| Style name | 102 × 30 |
| Style heart and camera | 38 × 30 |
| Creator tabs | 41 × 25 |
| Creator shape cards | 87 × 41 |
| Creator Random, Undo, Done | 114 × 28 |
| Start menu rows | 274 × 25 |
| Memory book chapter tabs | 28 × 33 |
| Memory book corner arrows | 32 × 28 and 38 × 28 |
| Memory book Close | 98 × 25 |
| Confirm card choices | 139 × 28 |
| Build tool icons | 46 × 35 |

The charger question marks, party guests and Biscuit are tapped on their sprites, which are 30 to 60 pt.

### Also: no page zoom on a double tap (Keegan, Dec 2)

- The body and buttons already blocked double-tap zoom, but a quick double tap on bare space could still zoom the whole page on an iPhone, and so could a pinch there.
  - Bare space means around the handheld, or above and below it.
- The shared shell (`engine/shell.js` and `shell.css`, every game) now stops both.
- Buttons, the D-pad and everything inside the game screen are left alone, so two fast presses of A still both count, and the room's own pinch to zoom still works.
- The launcher's shelf has the same guard.
- Checked by script: on bare space the second tap is stopped, on A both taps go through, and a page pinch is stopped. It still needs a try on the real phone.

### Checks

- `npm run check` passes, with a new section for this sweep:
  - outfits on the map in every pose;
  - Sarah's start outfit matching `people-v1`;
  - no Keegan hair on Sarah from behind;
  - the bowtie;
  - the tree note kept;
  - photos in their own keys;
  - a full phone, where the photo is refused gently, the home still saves, and a failed save keeps the old copy and says so;
  - the view kept, floor and walls included;
  - B one step back;
  - sideways;
  - Bigger text fitting at three sizes.
- The memory book check now expects B to go back to the Start menu it was opened from.

### Changes from the spec

- Part F was built before parts C to E (Keegan, Dec 1).
- The "turn it upright" card is a small new card, not a new screen. The sweep allowed asking her to turn the phone back.
## Dec 1, 2026: bug fix, a new outfit didn't show in the home (Dev)

Keegan's report: after picking a new outfit on the Style screen and going back to the house, Sarah still wore the old one.

### What was wrong

- Style was already changing her real outfit (not a copy), and the save was already running, so the outfit was kept through a reload.
- The problem was the small sprite in the home. It was still a fixed drawing that never looked at her outfit, so it always showed the same clothes. Making it read the outfit is spec 002 part F, which was listed under What's left on Nov 26.

### What was built

- **The map sprite wears what Style says** (spec 002, part F): Sarah and Keegan in the home now wear their Style hair, top, coat, dress, bottoms, shoes and cap, in each piece's swatch colors. The change shows the moment Style closes, and after a reload.
  - It's drawn in every pose: standing, walking, front and back, sitting on a chair, at a desk seen from behind, cross-legged on a cushion, and the head in bed.
  - The Find Sarah face in the top bar shows her current hairstyle.
  - Sarah's hairstyles on the map: pinned up, loose bob, long curls and ponytail. Keegan's are buzz cut, short crop and bald, in his chosen hair color. A cap hides her bun.
  - The ORANGE ROCKS tee shows its print as a small light patch, front and back (spec 002, Prints).
  - New memory book snapshots keep what they were wearing.
- *Claude defaults:* with no top on, the map sprite wears a plain white tee. With no bottom on, it wears plain grey shorts. With no shoes on, the feet are bare.

### Deviations and what's left

- Sarah in the home now starts in the ORANGE ROCKS tee, not the rose cardigan, because that's her starting Style outfit. Keegan now starts in jeans, not jean shorts, for the same reason.
- Memory book snapshots taken before today still show the old fixed clothes.
- Part F isn't finished:
  - Paint and patterns will show on the map once parts C and D are built.
  - The "everyday" and "sleep" outfits aren't built yet.
  - Side facings are the front view flipped, as every map sprite already is.

### Checks

- `npm run check` passes. The outfits section now also checks two things:
  - a new outfit and hairstyle change Sarah's sprite in the home straight away;
  - after a page reload she's still wearing them, in Style and in the home.

## Nov 30, 2026: quality of life for decorating (Dev)

Spec 001, part G (Keegan's picks, Nov 29). These are small changes to existing screens, so no new mockups.

### What was built

- **Recent:** a tab before Seating with the last 8 different pieces she placed in this mode, newest first. The catalog opens on it, and it's hidden in a new save.
- **Copy colors:** COPY in the piece tray, then tap other pieces to give them the same colors.
  - Same kind of piece: the same swatch, paint and patterns.
  - Different kinds: parts with the same name (fabric, wood, cushion) copy, and the rest are skipped.
  - A banner shows the colors and Done. Each paste is one Undo step, and A pastes onto the piece in the middle of the view.
- **Another one:** ANOTHER in the piece tray places a copy beside it, on the nearest free tile, stack spot or stretch of wall, with the same turn, colors and props.
  - If nothing's free, the copy goes to storage with a note.
  - In Life it uses one from storage first, then asks before buying another at its price.
  - Neighbors' set pieces say they come from the story.
- **Storage tab:** the last tab, with everything she's put away in this mode, grouped with a ×count and drawn in its stored colors. Placing one is free.
- **Hold to grab:** press and hold a piece for about half a second and it lifts, ready to drag; let go without moving and it goes back down. A quick tap still opens its buttons, and dragging on the floor still slides the view.
- **Move a group:** GROUP in the view buttons, then drag a box over the floor. Everything inside, with what's stacked on it, glows.
  - She can drag it, TURN it a quarter turn, or put it all AWAY.
  - It keeps its layout and slides back if it doesn't fit.
  - The D-pad moves it, Select turns it, and A, B, Done or a tap on empty floor ends it.
- **Clear room:** CLEAR ROOM in the catalog tray, or a long press on the floor. It asks first, with the cursor on Keep, then sends every piece in the room to storage as one Undo step. Walls, floors and wallpaper stay.
- **My colors:** paint mode shows the last 6 colors she used, above the palette, kept for the whole game.
- **Redo:** a button under Undo steps forward again through what Undo took back, until she makes a new change.
- **Find Sarah:** her face in the top bar (after the date in Life, before the home's name in Sandbox) slides the view to her and her floor.
- **New things dot:** a rose dot with a white center marks a new piece's card and its tab, a new memory book moment's row, and the menu button. It clears once she's seen it.
  - New pieces are crafts, Dot's set pieces, kept holiday dressing and gifts.
- **Bigger text:** a switch in the Start menu makes every word about a third bigger, and it's kept for the whole game.
  - Body text in cards, toasts and choices grows fully, and those cards make room.
  - Labels on buttons grow taller but stay close to their old width, so the approved trays still fit.
- **Piece tray:** its buttons are now icons with a word under them (PUT AWAY, MOVE, COPY, ANOTHER, DONE), and the tray is 10 px taller. The paint tray is 16 px taller for My colors.

### Checks

- `npm run check` passes, with a new section:
  - every new button stays on screen at 430 × 932, 375 × 667 and 320 × 480, with Bigger text on and off;
  - Recent, Copy colors with Undo and Redo, Another one, Storage, Clear room with Undo, groups, My colors, Find Sarah and the dots all work;
  - hold to grab works by touch;
  - Recent, the dots and Bigger text are kept after reopening.

### Changes from the spec

- **Two tabs called Storage:** the catalog already has a Storage tab for dressers and cabinets, so the new one is labeled "STORAGE: PUT AWAY". Keegan's call, Nov 30: keep both names.
- **Clear room's button** sits at the top right of the catalog tray, where the piece count was. With nothing picked, that's the tray she sees.

## Nov 29, 2026: sitting, rebuilt from sit-v1 (Dev)

From `mockups/sit-v1` (approved Nov 29, PR #309) and the bible's Sitting rules. It closes the Bugs line "Sitting looks silly" and the To do item "Sitting".

### What was built

- **Front sit** (sofa, armchair, window seat, and any chair not at a table):
  - the body is exactly as drawn down to the hips;
  - under it, a short lap with the thigh tops lit, two knees, shins straight down, and the standing feet side by side;
  - the legs drop a fixed 12 rows for Keegan and 11 for Sarah, whatever the seat's height;
  - the arms stay as drawn, with the hands at the sides.
- **Back sit** (at a desk or dining table):
  - a chair pulled up to a desk, a dining table, the kitchen island or a bistro table turns to face it, and the person faces it too;
  - when the table is on the far side, they're seen from behind: the back of the head and shirt, elbows out, hands hidden on the desk;
  - the desk chair's back draws over their lower back, and their legs are hidden under the desk;
  - from the other side of a table they face you, and the table draws over their lap.
- **Low sit** (floor cushion, rug): cross-legged, knees out wide, a shoe at each knee, from the mockup's pixel maps.
- **Draw order:**
  - the seat never draws over the person, except the desk chair's back seen from behind;
  - a table nearer the camera does draw over them.
- **Size:**
  - sitting people are drawn at the standing drawing's scale, with the head never higher than when they stand on the same spot;
  - the bubble and progress bar now sit over the head as it's drawn.
- **Also:** in Sandbox, the closed tray's right-hand label is now "CATALOG", so it no longer runs into the Build tab.

### Checks

- `npm run check` passes, with new checks:
  - a sitting person's head is never higher than when standing on the same spot, for every seat height and all three sits;
  - the front sit reaches the floor, and the low sit has its knees out;
  - Keegan at the desk is seen from behind, in a chair facing the desk;
  - every dining chair in the starting home is at the table.
- The contact sheet shows the front, back and low sits.

### Changes from the mockup

- In the mockup, people sit with their hips on the seat, which puts their heads a few pixels higher than when standing. The bible says sitting is never taller, so their hips sit at standing hip height and settle a little into the cushion. On a narrow chair that can read close to standing; worth a look on the phone.

## Nov 29, 2026: floors below keep their walls up (Dev)

Keegan's playtest on the phone: on floor 3 with the walls cut away, the rooms below showed through.

### What was built

- **The floors below** the one she's on now always draw with their walls fully up, so they read as the solid brick storeys of one building, with nothing inside showing through.
- **The floor she's on** still follows the walls button (up, cut away or down).
- The separate flight of stairs drawn over the floor below is gone: the walls below hide it now. She still sees the stairs through the stairwell on her own floor.

### Changes from before

- This replaces the Nov 26 rule, where the floors below followed the walls button too.

### Checks

- `npm run check` passes. Checked by eye at 430 × 932 on floor 3 with the walls cut away.

## Nov 29, 2026: Style side views, softer bodies, the name list (Dev)

From the Designer's Nov 28 review (PR #306): spec 002, Style side views and part A's name list. Plus Keegan's notes: "side views don't have noses" and "make sure the bodies aren't too blocky".

### What was built

- **Side views with the same detail as the front and back** (`style-v1`):
  - **The face in profile:** forehead, a clear nose that sticks out, lips, chin and jaw.
    - The eye, brow and ear sit where a profile has them.
    - The Creator's nose, lip and face shapes change the profile.
    - Keegan's beard follows his jaw, with his mustache and nose stud.
  - **Hair from the side:**
    - Sarah's pinned-up curls go into the bun with its scrunchie, with curls at the nape and a tendril by her ear;
    - the bob is cut at the jaw, with its fringe;
    - long curls fall down her back, and the ponytail swings from its scrunchie;
    - every other style is drawn from the side too.
  - **The near arm** hangs in front of the body with its own outline, sleeve, elbow and hand.
- **Softer bodies, in every view:**
  - every outside corner of the outline is rounded;
  - shoulders are rounded and the waist is gentle;
  - arms narrow to the wrist;
  - legs are wider at the thigh and slimmer below the knee;
  - shoes have a rounded toe, and from the side, a heel and a toe pointing forward.
- **The name list:** the name at the top of Style opens a short list of everyone in the home, each with their face, made people included. Pick one to dress them. Up and down with A work too, and B closes it.

### Not changed yet (the Designer's later items)

- The street's empty lots stay in Homes until the street is built.
- The desk keeps offering all four neighbors' gigs until their stories are built.

### Checks

- `npm run check` passes. The outfits section also checks that the name list shows Sarah, Keegan and a made person, and picks each.

## Nov 29, 2026: the neighbors' drawings and holiday parties (Dev)

The neighbors from `neighbors-v1` and parties (spec 009, part C) from `party-v1`, both approved Nov 29. The street (spec 008, part C) and the other three stories wait until Keegan has played Dot's story on the phone (spec 008, build order step 2).

### What was built

- **The neighbors,** ported from `neighbors-v1`'s drawing code into `src/neighbors.js`. They are Marco, Jules, Theo, Priya and Biscuit, plus Dot's walking figure and back view. Dot's hall drawing is unchanged. The art stays in Sarah's Sim, since no other game uses these people. Each person comes in three sizes:
  - **Hall size, 3x,** in the Visitor chat, holding their prop. Marco and Jules stand side by side, and Biscuit stands beside Priya on the leash.
  - **Knock bubble:** one face box per visitor at the door, with the head at 1.25x. Marco and Jules share a bubble, and Biscuit has his own box in Priya's, with his head at 2x.
  - **Walking figure, 1x,** in the home, with front, back and two walk frames. These are built the same way as Sarah's and Keegan's: split at the hip from the mockup's table, one leg lifted and a one-pixel bob, then flipped for the other direction. Biscuit walks side-on, with three frames and a wagging tail.
  - The Gig screen's pictures now show Marco and Jules, Theo and Priya in place of their initials.
- **The Party card:** on a holiday day in Life, when she opens the game, the card shows over the dimmed home. The top bar stays bright, as in the mockup.
  - It has the holiday's name in the header, bunting, a face box for each neighbor she has met, "THROW A PARTY?" with its line, then **Invite everyone** (balloons) and **Not this time** (the mug).
  - The cursor starts on Not this time, and B is Not this time too. Both rows can be tapped.
  - If she says Not this time, it asks again the next time she opens the game that day. Once she's thrown a party, it stops asking for the day. It doesn't show until she has met at least one neighbor.
  - Christmas Eve counts from 5 PM, the same as its day dressing.
- **Invite everyone:**
  - That holiday's decorations go up for the day. For Christmas that's the garland, the stockings and cookies; pieces she already has out aren't doubled.
  - Each group knocks at the front door, with the knock bubble showing over it. They come in one group at a time, about 25 to 40 seconds apart, so a full block arrives over two or three minutes.
  - Guests mingle as walking figures, stopping in different spots around the ground floor. Biscuit trots after Priya.
  - Every few seconds someone talks in a small speech card over their head. They use a holiday line pool, or react to a piece of hers nearby ("I love your club armchair!"). Lines don't repeat until the pool runs out. Tapping a guest makes them say something, and tapping Biscuit gets a heart.
  - Each guest brings a small piece from that holiday's set. It goes into her storage and is hers all year, and the toast names it. Gifts come once per party day; Biscuit doesn't bring one.
  - After about four minutes with everyone there, they say thanks and head out the front door.
  - Parties never cost coins and nothing can go wrong. No visitor knocks during a party.
- **Birthdays:**
  - **On his,** the card says "THROW KEEGAN A PARTY?", with green bunting and balloons. Guests wish him happy birthday as they come in and gather near him.
  - **On hers,** the card says "A PARTY FOR YOU?". The cake comes out first, with a "The cake comes first" toast, and the first guest knocks a little later. Guests gather near her.
- **A full house of visitors** fires when four or more guests are in the home at once.
- **Sandbox:** a **Throw a party** row in the Start menu, drawn like the other rows with the balloons icon, starts a party any time. Left and right on the card, or a tap on the holiday's name, picks any holiday's decorations.
- **Who comes:** the neighbors she has met, meaning she has let them in at least once. Today that's only Dot. Marco and Jules, Theo and Priya (with Biscuit) join on their own once their stories let them in. Friends and family (spec 008, part D) plug into the same guest list when they're built.

### What's left

- The other three neighbors' stories (spec 008, part B), the street (part C), real friends and family (part D) and Invite over (part E). These wait for Keegan's playtest of Dot's story.
- The party lines and the gift pieces are placeholders (*Claude draft*), ready for Keegan's own lines.
- Party guests stay on the ground floor and stand rather than sit. A party isn't saved mid-way, so if she closes the game the guests are gone when she comes back. Her gifts and "thrown today" are saved.

### Checks

- `npm run check` passes, with a new parties section:
  - the card shows only on a holiday day, only once she's met someone, and on Christmas Eve only from the evening;
  - the cursor starts on Not this time, and B closes the card without a party;
  - Invite everyone works by tap;
  - Dot comes in and stands inside, nobody she hasn't met comes, and nothing costs coins;
  - each guest brings one gift, and Dot doesn't bring a second one the same day;
  - once all four households are met, they arrive at least 30 seconds apart, Biscuit comes with Priya, and the full-house moment fires. With Dot alone it doesn't;
  - the guests head home;
  - his birthday asks for his party and someone wishes him happy birthday. Her birthday puts the cake out before any guest;
  - the Sandbox row picks another holiday and puts up its decorations, and Life has no party row;
  - every neighbor's walk and back frames differ from the front, and Biscuit walks and wags.
- The contact sheet now has every neighbor in every pose and Biscuit's frames both ways. There are new screens: `screen-party` and `screen-party-guests`.
- The part A check's "Start, then Title" now presses Up once, since Sandbox's menu has a ninth row.

### Changes from the spec

- **Sandbox guests:** nobody visits in Sandbox, so a Sandbox party invites the neighbors she's met in Life, and Dot if she hasn't met anyone yet. That way a Sandbox party is never empty.
- **The Sandbox card** has small left and right arrows by the holiday's name, plus one extra hint line, so she can pick any holiday's decorations. This isn't in `party-v1`.
- **A Sandbox party** started from the menu still opens with the cursor on Not this time, as the card always does.
- **Who's at the party** is shown by face boxes only, up to six. A bigger guest list, once friends and family come, will need a small change to the card.
- **No bible To do line** covers this work, so nothing is ticked.

## Nov 28, 2026: visitors, with Dot's story (Dev)

Spec 008, part A, with part B for one neighbor (build order step 2), from `visitor-v1` (approved Nov 25, per the bible's screen list). Playtest gate: Keegan plays this before the other three stories and the street.

### What was built

- **The knock (Life):** 2 to 5 minutes after she opens the game, a visitor may knock.
  - A bubble with their face shows over the front door, saying KNOCK KNOCK, with a card: Let in or Not now.
  - Not now is fine; they come another day. There's at most one knock each time she opens the game.
- **Visitor chat:** the front hall from `visitor-v1`, the door open onto the street, with Sarah and Dot drawn large.
  - The dialog box has Dot's name tab and her friendship hearts.
  - A tap or A turns the lines, two at a time. Then comes her ask, with "I'd love to!" picked and "Maybe another time".
- **Dot's story,** four visits, one a day at most. The beats are the bible's:
  1. a cheerful arrangement for her table;
  2. a window box (her potting bench unlocks);
  3. an outfit for her granddaughter's train trip, on the Style screen, with a banner of her likes (warm, comfy shoes, bright) and Hand in;
  4. her dusty sunroom into a guest room, one big gig.
- **Pay and the set:**
  - Story gigs pay 250 and the sunroom pays 600, judged in hearts like any gig.
  - When the sunroom's done, the rest of her **vintage florist set** unlocks: the flower cart, the wicker chair and the big fern.
  - In Sandbox the story plays the same but pays nothing, and the whole set is always there.
- **After the story** she keeps visiting with an ordinary chat and one of her gigs. Chat lines come from her pool and don't repeat until it's used up.
- **Friendship** grows with every chat and gig (more with more hearts) and never goes down.
  - At 3 hearts she brings flowers from her garden ("A visitor brings a gift").
  - At 5 she gives her favorite plant.
  - Ordinary gigs now grow friendship by their hearts too.
- **Memory book:** First visitor, First gig done, A neighbor's home redone, First friend's story finished, A visitor brings a gift.

### What's left

- **Christmas parties** (spec 009, part C) aren't built yet. Guests mingling in the home need map sprites for them, and only Dot is drawn, at the hall's size. Marco and Jules, Theo and Priya need drawings, and made people need part F of outfits (their map sprites).
- The other three neighbors' stories, the street (part C, from `neighborhood-v1`), real friends and family (part D) and the rest of part E.
- Visiting Dot's own home to say hi comes with the street. For now the sunroom redo opens straight from her ask.

### Checks

- `npm run check` passes, with a new visitors section:
  - the knock waits 2 to 5 minutes and comes once;
  - Let in opens the chat by touch, and the chat ends on her ask;
  - all four story gigs play and pay, and the set unlocks in two steps;
  - the moments fire, the chat pool doesn't repeat, and friendship only grows;
  - ordinary visits offer her gig, and Sandbox pays nothing for the story.

### Changes from the spec

- The bible lists `visitor-v1` as the approved Visitor chat mockup, so I built from it; the spec's "To draw" row is out of date.
- The set's first piece unlocks when visit 2's gig is handed in, not when the visit starts.
- Dot's 3-heart gift and 5-heart favorite are a vase of flowers and a snake plant from the catalog, until her own pieces are drawn.

## Nov 28, 2026: the rest of the year's holidays (Dev)

Spec 009, build order step 3: the other holidays in calendar order, as content and day dressing, with no new screens.

### What was built

- **The calendar** for every holiday, from the real date. Each has a season, when its pieces are on sale, and a day:
  - New Year's Eve: Dec 26 to Jan 1;
  - Valentine's Day: Feb 1 to 14;
  - Keegan's birthday: Mar 10 to 17;
  - Spring's first warm day: Mar 20 into April;
  - the Fourth of July: Jun 27 to Jul 4;
  - your anniversary: Jul 3 to 10;
  - Sarah's birthday: Aug 24 to 31;
  - Halloween: all of October;
  - Thanksgiving: the week of the fourth Thursday.
- **18 new Holiday tab pieces**, two for each, drawn in code with swatches:
  - New Year's Eve: party streamers and sparkling cider;
  - Valentine's Day: a heart garland and a rose bouquet;
  - Keegan's birthday: green balloons and a shamrock pot;
  - spring: a tulip pot and a sun catcher;
  - the Fourth: little flags and star lights;
  - the anniversary: a candle trio and a heart frame;
  - Sarah's birthday: a balloon bunch and a birthday cake;
  - Halloween: a jack-o'-lantern and paper bats;
  - Thanksgiving: a harvest centerpiece and an autumn leaf garland.
- **In Life:** they show "This season" in season. Out of season, pieces she hasn't got say the right month ("Back in February"). In Sandbox they're always there.
- **Day dressing** on each day, in Life: that holiday's pieces go on a wall, a table or the floor, for that day only, with a card saying what's special.
  - Candles, lanterns and lights come on lit.
  - Tapping one and choosing Keep It makes it hers, free, in her catalog. The rest go the next day.
- **Birthdays:** the cats wear party hats, pink on Sarah's and St. Patrick's green on Keegan's.
- **The Fourth of July:** fireworks burst over the street in every window after dark. The memory book's Fourth moment now waits until she's seen them.

### What's left

- Parties and the Party card (part C) come with Visitors (spec 008).
- These need parts not built yet:
  - trick-or-treaters and costumes, which come with the Style Holiday tab;
  - the grill in the yard and the seed packet, which come with the garden;
  - the midnight countdown kiss and Keegan's notes on these days. The notes come with memory book part C, after Keegan's playtest.
- The anniversary and Thanksgiving dinners can be cooked with Cook together; there's no special dish yet.

### Checks

- `npm run check` passes, with a new section that sets each of the nine dates:
  - the home is dressed, and the dressing fits where it is;
  - the pieces are in season, and the party hats show on the birthdays;
  - dressing goes away the next day unless kept;
  - out of season shows the right month, and Sandbox shows everything;
  - the fireworks show and the Fourth moment fires.

### Changes from the spec

- Spring's season runs from Mar 20 through April, so its pieces are on sale for more than one day.
- The anniversary's season is the week before it, like the birthdays.

## Nov 28, 2026: the Creator (Dev)

Spec 003, parts A and B (build order step 1: half the shapes), from `creator-v1`. Playtest gate: Keegan plays this before parts C and D.

### What was built

- **People** in the Start menu now lists Sarah, Keegan and everyone she's made (each opens Style), with **New person** at the bottom.
- **The Creator screen**, as in `creator-v1`: the mirror view on top, nine tabs (age, face, eyes, nose, lips, hair, body, skin, more), then shape cards, a color row, and Random, Undo and Done.
  - The person spins with the arrows, a swipe or Select. On the face, eyes, nose and lips tabs the view zooms in on the head.
  - Each shape card shows the person with that choice, so she sees it before she picks it.
- **The starting lists** (half the shapes, as the build order says):
  - 4 face shapes;
  - 5 eye shapes with 12 eye colors;
  - 4 noses;
  - 4 lip shapes with 10 lip colors;
  - 12 hairstyles with 16 natural shades. The new styles are bald, long straight, afro, two braids, a high bun and locs, joining Sarah's four, the buzz cut and the crop;
  - 4 builds (slim, broad, curvy, sturdy);
  - 16 skin tones, each with its own warm shading and blush.
- **Random** rolls a whole new person from hand-made sets that go together: a skin tone with hair, eye and lip colors that suit it. Holding it down rolls only the open tab.
- **Undo** steps back through the last 20 changes.
- **Done** asks for a name, then opens Style so they can get dressed. Made people can wear every piece and any hair color.
- Each mode keeps its own people.
- Keegan and Sarah are never opened in the Creator; People opens Style for them.
- The new hairstyles and hair colors are in Style too, for made people and for Keegan.

### What's left

- Part C (sliders and switches) and part D (ages, gender and pronouns, and the extras). The Age and More tabs say they come next.
- The other half of the shapes.
- Part E (moving made people into a built home, editing them again, the Friends moment). Spec 004's homes are ready for it.

### Checks

- `npm run check` passes, with a new Creator section at 375 × 667 and 320 × 480:
  - New person opens the Creator, all nine tabs fit, and the person spins;
  - every shape and color changes the person;
  - Undo keeps 20 steps, and Random rolls a new person or just one tab;
  - Done names the person and opens Style, and made people are kept per mode.

### Changes from the spec

- The mockup's NEXT button is Done, as the spec says.
- Builds are drawn by widening the body from the middle, which keeps every pixel crisp. Each age's own body (part D) is drawn separately later.

## Nov 28, 2026: outfits, the Style screen (Dev)

Spec 002, parts A and B (build order step 1: the first 10 pieces), from `style-v1`. Playtest gate: Keegan plays this before parts C and D.

### What was built

- **The Style screen**, as in `style-v1`: the person stands big in front of the standing mirror, with the wardrobe tray below. They breathe and blink.
  - The arrows spin them a quarter turn at a time: front, side, back, other side. So do a swipe across them and Select.
  - The name at the top switches between Sarah and Keegan.
  - The HOME tab (or B) goes back to the home.
- **Getting there:**
  - tap Sarah or Keegan while decorating;
  - in Life, their bubbles have Style;
  - the wardrobe, dresser and mirror have Change outfit;
  - the Start menu's People row opens Style.
- **The wardrobe tray:** the 8 tabs (hair, tops, bottoms, dresses, shoes, extras, Ours, Holiday). Each card shows the piece, its swatch dots, and a heart if it's from their real clothes.
  - Tap a card (or drag it onto the person) to put it on. Tap a worn card to take it off. A new piece gets a small happy hop.
  - Buttons: up and down change the tab, left and right move along the cards, A puts on or takes off.
- **The first 10 pieces:**
  - tops: the ORANGE ROCKS tee (with "ORANGE ROCKS" on the front and "AND SO DO I" on the back), the green tartan flannel and the lilac hoodie;
  - coat: the long wool coat;
  - bottoms: straight blue jeans and the pleated skirt;
  - dress: the pink satin slip dress;
  - shoes: tan suede boots and canvas high-tops;
  - extra: the black cap with the green underbrim.
- **Layers:**
  - a coat goes over a top or a dress;
  - a dress takes off the top and bottom, and a top or bottom takes off the dress;
  - the cap sits over the hair.
- **Hair:**
  - Sarah's four styles (pinned up, loose bob, long curls, ponytail), with no color row: her hair is always ginger.
  - Keegan has his buzz cut and a short crop, in 6 colors.
- **What they wear** is kept in each mode's save. They start as drawn: Sarah in the ORANGE ROCKS tee, jeans and boots; Keegan in his flannel, jeans and high-tops.
- **Life:** pieces they don't have yet show their price (50 to 150); a tap buys it and puts it on. Sandbox is free.
- **Ralph's bowtie:** tapping Ralph while decorating (or Bowtie in his Life bubble) asks Bowtie on or off, and he wears it on the map.

### What's left

- Parts C and D (swatches, paint, the six patterns and her own prints), then the rest of the 60 pieces.
- Part E (outfit favorites and the Style camera). The heart and camera chips say they come next.
- Part F: the map sprites don't wear the new pieces yet; they keep their drawn outfits until then.

### Checks

- `npm run check` passes, with a new outfits section at 375 × 667 and 320 × 480:
  - Style opens from a tap on Sarah, the wardrobe, Keegan's bubble and People;
  - all four turns fit;
  - every piece goes on and comes off both of them, by tap and by drag, and a swipe spins them;
  - the layers follow the table, and Sarah's hair can't be recolored;
  - outfits are kept, Life prices work, and the bowtie goes on.

### Changes from the spec

- `style-v1` draws the front and back only. I drew the two side views to match.
- The People row opens Style on Sarah, and her name switches to Keegan, rather than a separate list first.
- Keegan's hairstyles and colors are a small starting set until the Creator's full list (spec 003).

## Nov 28, 2026: the Build screen, lots, rooms and walls (Dev)

Spec 004, parts A and B, from `build-v1`. Playtest gate: Keegan plays this before parts C and D.

### What was built

- **Homes she can change:** each save now keeps its own copy of a home's rooms and walls once she builds on it. The save version goes from 1 to 2; older saves are backed up first, then upgraded, and open exactly as before.
- **Lots:** small 16 × 16, medium 24 × 24 and large 32 × 32, each grass with a path to the front.
  - Start → Homes lists the Philly home and the street's three empty lots (one of each size), each with its size.
  - In Sandbox, Homes also has **New lot**, where she picks a size and starts fresh.
  - Going to another home leaves everyone at home just as they were; coming back picks up where they left off. If she closes the game on a lot, it opens there again.
- **The Build tab** (Home / Style / Build in the tray):
  - the 8 tools as icons, the picked one named with a hint, and cards for it;
  - walls switch to cut away while she builds, and the lot's name and size show under the top bar, as in `build-v1`.
- **Room tool:** drag a box on the floor. A ghost room with walls follows her finger, with a size tag ("5 × 6"), a check or a cross, and in Life its price. Letting go builds four walls and a floor in the picked wall style (7 styles, Nina's wallpaper included).
  - The smallest room is 2 × 2, and nothing goes past the lot's edge; the ghost turns rose with a cross and says why.
  - A room against another room shares the wall between them.
- **Wall tool:** drag a line along the tile edges. A wall across a room cuts it into two rooms, and walls that close in a space make it a room with its own floor.
- **Picking walls:** with the room or wall tool, tap a wall to pick its whole straight stretch. The chips (or the D-pad) move it a tile at a time, and the cross erases it.
- **Erase tool:** tap a wall to erase it, or a floor tile to take it out.
  - Erasing the wall between two rooms opens them into one room. Erasing an outside wall leaves the room open on that side.
- **Nothing lost:** furniture that no longer fits after a change goes to storage, with what was stacked on it. People and cats standing in the way step aside.
- **Undo** steps back through the last 10 changes, walls and coins included.
- **Life prices:** walls and floors 5 coins a tile, shown on the ghost before she lets go. Erasing gives back what she paid on that home. A change she can't afford isn't built. Sandbox is free.
- **Memory book:** "First wall on an empty lot" fires the first time she builds on one.
- **Buttons:** A starts a room box (or wall line) in the middle of the view, the D-pad stretches it, A builds and B cancels. With a wall picked, the D-pad moves it and A erases it. B leaves the Build tab.

### Also fixed

- Saving while a piece was lifted to move could drop it, and what was stacked on it, if the app closed right then. A code comment had swallowed that line in the coins update; it's back.

### What's left

- Parts C and D (doors and windows, the floor and paper tools, upper floors and the four kinds of stairs) come after Keegan's playtest. Their tools are in the row but say they come next.
- Part E (naming a home, moving in, "A whole new home finished").
- The street itself (spec 008). Until then, its three lots are in Homes.

### Checks

- `npm run check` passes, with a new Build section at 375 × 667 and 320 × 480:
  - every lot size opens, and the 8 tools show;
  - the D-pad slides across a large lot;
  - rooms are built by dragging with the size tag, and the rules hold;
  - walls cut rooms, and walls closing in a space make a room;
  - walls are picked, moved and erased, and floor tiles are erased;
  - undo works, nothing is lost on the Philly home, and changes are kept after reopening;
  - Life charges and refunds.

### Changes from the spec

- The street's three lots are listed in Homes until the street (spec 008) is built.
- Upper floors keep the floors the home already has. Building new floors comes with part D, though a room on floor 2 or 3 of the Philly home already has to sit over a room below.
- Moving a wall's chips use ‹ and › for the two directions, since a wall only moves across itself.

## Nov 28, 2026: Nina's wallpaper (Dev)

Bible To do (Keegan, Nov 26); spec 004, part D; `mockups/papers-nina-v1`.

### What was built

- **Nina's wallpaper:**
  - cream paper with small calico flowers in red, blue and pink, plus pale tan sprigs, in a loose diagonal repeat;
  - a floral lattice border along the top, a chair rail, then dark brown wood paneling and a baseboard;
  - it's drawn from the mockup's own code as a texture along each wall's slant, at one game pixel per pixel, continuing from one tile of wall to the next. A cut-down wall shows the paneling at its foot.
- It's in early as a fixed paper on the **dining nook's** walls, as the To do allows. It joins the Paper tool's list when the Build screen is built.

### Checks

- `npm run check` passes.

### Changes from the spec

- "Takes the palette" (recoloring it) comes with the Paper tool.
- The dining nook was my pick; it can move to any room.

## Nov 28, 2026: coins, the shop and gigs (Dev)

Spec 006, part F, from `gig-v1`.

### What was built

- **The shop is the catalog.** In Life, each card shows its price with a coin.
  - Taking a card she can afford holds the piece, and setting it down buys it: the coins come off the top bar, and the first one is a memory book moment.
  - A card she can't afford says so, with how much she has, and that gigs pay 100 to 200.
  - Pieces in storage are already hers and place free. Her own crafts say YOURS. Holiday pieces keep their "This season" and "Back in December" labels.
- **Selling back:** a bought piece's tray has SELL. It asks first, with the cursor on Keep, then refunds every coin she paid; anything stacked on it goes to storage. Starting pieces were never bought, so they're put away instead.
- **Favorites in Life:** pieces she doesn't own show their total price first, with Only mine or Buy all.
- **Sandbox** stays free, and there are still no bills, rent or running costs.
- **Gigs:** Find a gig at the desk offers 2 or 3 gigs from the four neighbors on the gig card from `gig-v1`:
  - who asked, with friendship hearts;
  - what they want in one line, and where;
  - three likes and the pay;
  - "Pieces are lent free"; swipe or the D-pad for the others; Not now or Accept.
  - The pool is 8 room gigs, two per neighbor, and they don't repeat until they've all been offered.
- **Doing it:**
  - Accept opens their own small room, empty and windowed, to decorate with the normal catalog;
  - every piece says FREE and is lent, so her coins and her home are never touched, and her home's save stays exactly as it was;
  - the banner (in place of the top bar) shows who it's for, the ask, the three likes ticking green as the design matches them, "2 of 3 likes matched" and HAND IN;
  - Start asks whether to leave the gig.
- **Judging:**
  - 1 to 3 hearts, one per like matched (at least one: there's no wrong answer);
  - 100, 150 or 200 coins, and +1 friendship;
  - the card shows the design, what they say and a hint for a like they missed;
  - Try again goes back to the room, and Done pays and brings her home as she left it.
  - The first gig is a memory book moment.
- **The likes:** plants, books, a comfy seat, a little table, a rug, soft light, art, soft things (fabric pieces), warm colors and cool colors.

### Checks

- `npm run check` has a coins-and-gigs section:
  - cards show prices; taking holds the price, and setting down buys it with its moment;
  - selling back asks on Keep and refunds every coin;
  - she can't take what she can't afford, and Sandbox is free;
  - coins are kept;
  - Find a gig offers 2 or 3; accepting opens their empty room with free pieces, without changing her home's save;
  - Hand in rates by likes matched and pays 100 to 200 with friendship and the moment, and Done brings her home as she left it;
  - an empty room still pays 100.
- New screen: `src/dist/screen-gig-375x667.png`.

### Changes from the spec

- **Who asks:** gigs come from the four neighbors before she's "met" them, since visits come with spec 008.
- **Portraits:** only Dot has an approved drawing (`visitor-v1`). Marco and Jules, Theo and Priya show a soft card with their initials until they're drawn for spec 008. The Designer may want those portraits mocked up.
- **Not yet:** outfit gigs come with Style (spec 002). A visitor bringing a gig to the door, story gigs (250) and whole homes (600) come with spec 008.

## Nov 28, 2026: cooking (Dev)

Spec 006, part E, from `cooking-v1`.

### What was built

- **Starting it:**
  - tap the stove or the fridge and pick Cook, or tap Keegan and pick Cook together;
  - in Sandbox, a picked stove or fridge has a COOK button on its tray.
- **The recipe card:**
  - one of Keegan's nine dishes, drawn on its plate or pan;
  - what goes in, and its steps, each with how it plays (HOLD, STIR, CHOP, STACK);
  - swipe, the arrows or the D-pad for the other dishes; COOK or BACK.
- **The steps**, each a short one-thumb game at the counter. Keegan cooks his half beside her, and Ralph sits on the floor and stares.
  - **Hold:** hold the pan and let go when the gauge reads Just right (A starts the heat, A again stops it).
  - **Stir:** circle a finger round the pan three times (or tap A).
  - **Chop:** swipe down across the board, five cuts (or A).
  - **Stack:** tap when the swinging layer is over the plate, three layers (or A).
  - There's no timer and no way to fail: an off step still makes the dish, and the plate gets one to three sparkles.
  - A whole dish takes about a minute or two.
- **The plated card:** the dish, its sparkles and "SO GOOD", COOK AGAIN or SERVE.
  - Serve puts it on a table, and Ralph comes over.
  - Eating it fills hunger for both of them; eating Keegan's own meals now does too.
- **Memory book:** each dish the first time adds its Kitchen moment, and the first dish ever adds "Cooking together, first time".
- Cooking pays no coins, and store-bought things are always in the pantry.

### Checks

- `npm run check` has a cooking section, at 375 × 667 and 320 × 480:
  - Cook from the stove's bubble opens it;
  - all nine dishes play to the end by buttons alone;
  - each adds its moment;
  - Serve puts it on the table, and eating fills hunger for both;
  - the Sandbox tray has Cook.
- New screen: `src/dist/screen-cooking-375x667.png`.

### Changes from the spec

- **Garden veggies:** the pantry is part of the garden (spec 005), which isn't built yet. The recipe card and the garden sparkle are ready for it (`SS.pantryHas`), and show once there's a pantry.
- **How each step plays** comes from its words in the bible's recipe table:
  - warm, toast, fry, sear, char, brown, crisp, cook and melt are Hold;
  - boil, simmer, season, mix, toss, scramble and fold are Stir;
  - slice is Chop;
  - fill, roll, plate, layer, stack, load and "cheese on top" are Stack.

## Nov 28, 2026: favorites and the camera (Dev)

Spec 001, part E, from `favorites-v1` and `camera-v1`.

### What was built

- **Favorites** (Start menu, Favorites):
  - a menu card with Rooms and Outfits tabs and a two-across grid; each room favorite shows a small picture of the room as saved, its name and its piece count;
  - the last tile is **Save this room**: a banner asks her to tap a room, and it keeps every piece in that room (spot, turn, colors, props, what's stacked on it and what hangs on its walls, on the room's side), plus the room's floor and wallpaper;
  - it gets a short name like "Cozy living room", and she can type her own when the phone asks;
  - favorites are kept once for the whole game, in every mode, with no limit; the grid pages with the D-pad.
- **Using a favorite:**
  - pick it, and the menu closes;
  - a banner shows it with Cancel, the room in the middle of the view glows, and a note says pieces that don't fit go to storage;
  - tap any room in any mode: every piece that fits is placed, the rest go to storage, and the room takes the favorite's floor and wallpaper.
  - Undo steps it back. A works the middle room and B cancels.
- **The Outfits tab** says outfit favorites come with Style (spec 002).
- **The camera** (Start menu, Camera):
  - only the room shows: everything outside the frame is dark, with corner marks and a faint grid;
  - she can still pinch, slide and flip the walls;
  - the heart (or A) takes the picture.
- **The picture:**
  - it's clean, cut from the world itself with no tray, bar or buttons, and scaled up crisp;
  - it goes to her phone through the share sheet (Photos or Files);
  - a small copy goes into the memory book's Photos.
  - It drops in as a tilted print with the home's name and the date, and a note says it's saved and added, with Share and Done.
- **The memory book's Photos tab** now shows her photos. Tapping one lets her add it to a chapter as an extra page (not counted toward the chapter) or take it off again. The book keeps up to 60 and asks before the oldest goes.
- **Memory book moments:** First favorite saved, First photo taken.
- **Shared engine:** `engine/backup.js` has `saveFile(blob, name)`, the share sheet (or a download) for any file, which backups now use too.
- **Each save can now give a room its own floor and wallpaper** (`roomLook`). The home's data is copied per save, so this never reaches the other mode. Nina's wallpaper will use the same thing.

### Checks

- `npm run check` has a favorites-and-camera section:
  - Save this room keeps every piece with colors, props, turn, floor and paper, and gets a "Cozy living room" style name;
  - it's shared by both modes;
  - using it in another mode's bedroom places what fits and stores the rest, with matching counts;
  - the room takes the floor and paper, kept for that save and not the other;
  - Favorites, A and a tap on a room work by touch and buttons;
  - the camera opens, and the picture goes in the book with the moment and no bars or buttons in it.
- New screens: `src/dist/screen-favorites`, `screen-camera` and `screen-camera-saved-375x667.png`.

### Changes from the spec

- In Life, placing a favorite is free for now, like every piece in Life, until coins and the shop (spec 006, part F). Then pieces she doesn't own will show their price first.
- The camera takes rooms. Outfits join it with Style (spec 002, part E).

## Nov 28, 2026: the memory book (Dev)

Spec 007, parts A and B: the moments and the book screen. Part B ends in Keegan's playtest (spec 007, build order), so parts C (Keegan's notes hidden around the home) and D (the reward pieces) come after his notes.

### What was built

- **The moments (part A).** All 72 moments from the bible's table, in seven chapters.
  - Each fires once and keeps its real date.
  - Each keeps a snapshot "recipe": the pieces, people and cats around it, the floor, the view's turn and the light. Its page redraws the scene from that, crisp, exactly as it looked, even after the room has changed.
  - A small card slides in at the top for about 3 seconds ("MEMORY BOOK · THE TWO OF US / A kiss"). Tapping it opens that page, and it never stops play.
  - One book is shared by Sandbox and Life, saved under its own key, and it comes along in backups.
- **The moments that can happen now:**
  - **The cats:**
    - Louie naps on a newly placed piece;
    - Louie on the tub's edge;
    - a treat for Louie;
    - Ralph on a toy basket;
    - Ralph near Keegan while he cooks;
    - Ralph takes Louie's warm spot;
    - the feather wand with Ralph;
    - both cats asleep at once.
  - **The two of us:**
    - a kiss;
    - cuddled up on the couch;
    - a cozy night in (a together action after 6 PM);
    - Keegan's game night;
    - a slow morning in bed (Lie in before 11 AM);
    - the anniversary on Jul 10;
    - the note under the tree, which also counts as the first note.
  - **Holidays:**
    - first snow;
    - the Christmas tree trimmed (5 or more holiday or light pieces on or around it);
    - Christmas morning, New Year's Eve, Valentine's Day, spring's first warm day, the Fourth of July and Thanksgiving;
    - both birthdays.
  - **Home:**
    - first room finished: a rug, somewhere to sit, and a piece hung on every wall, on the room's side;
    - ten rooms finished;
    - every room in Philly redone (3 pieces placed, moved or put away in each).
- **Still waiting on their systems:** the garden, cooking, coins, favorites, the camera, outfits, Building and visitors. Their moments fire when those parts are built. Ralph's red bowtie and the vacuum wait too.
- **The book screen (part B), from `memory-book-v1`:**
  - a rose cloth scrapbook with cream pages and nine tabs down the side (seven chapters, Notes and Photos);
  - two moments a page, each a taped-in snapshot with a hand-lettered caption and date;
  - moments not reached yet show as dotted frames, captioned "???" except in Home and Garden;
  - the reward ribbon (3 · 6 · 10) on each chapter's first page, with the count and the next reward;
  - it opens from the Start menu or a bookshelf's Memory book, and turns by swipe, the corner arrows or the D-pad (left and right for pages, up and down for chapters); B closes it.
- **Note found:** the note under the tree now opens on its own folded paper (`memory-book-v1`, state note) with PUT IN THE BOOK, and it files into Notes. Notes found open full size again from the Notes tab.

### Checks

- `npm run check` has a memory-book section:
  - 72 moments in seven chapters;
  - a kiss fires once, with a date, a snapshot and the pop card;
  - the snapshot stays the same after the room is emptied;
  - one book for both modes;
  - Jul 10 and Dec 25 add their moments;
  - the tree note opens and files;
  - at 430 × 932, 375 × 667 and 320 × 480: every tab draws, the D-pad and a swipe turn pages, and B closes.
- The Christmas check now expects the note on its paper.
- New screen: `src/dist/screen-memory-book-430x932.png`.

### Changes from the spec

- The reward ribbon shows a small wrapped gift for each step. The pieces themselves are drawn in part D, so until then a reached step says "coming in an update".
- The Photos tab says photos from the camera go there; the camera comes with spec 001, part E.
- The Notes tab counts 20 notes until Keegan's real notes go in the private file.

## Nov 26, 2026: the game fills the screen; the floors below keep their walls (Dev)

### What was built

- **No more empty bands (Keegan chose to grow the screen, for Sarah's Sim only).** The game was capped at 320 px tall, so on a tall phone it sat in dark bands above the top bar and below the tray.
  - The cap is lifted for this game (up to 560 px), so the screen fills the whole space between the title bar and the controls.
  - The title and the room view grow taller, and the tray stays at the bottom.
  - The shared `engine/move.js` fit takes an optional height cap, so other games keep 320.
  - Together with the safe-area fix from this morning, the title bar sits below the clock and the controls above the home bar.
  - Pixels stay crisp, scaled to the screen's width as before.
- **The floors below keep their walls (Keegan).** On an upper floor, the floor below always showed with its walls down, and on floor 3 floor 1 wasn't drawn at all, so the upper floor looked like it floated.
  - Now every floor below is drawn, with its walls as the walls button says.
  - With walls up you see the whole brick building; cut away shows each floor below with its near walls low.
  - The flight up from the floor below only shows over the walls when they aren't up.
- **Sarah's phone is an iPhone 15 Pro Max (430 × 932, Dynamic Island).** The check tests that size first, with its 59 px top and 34 px bottom safe areas. The title bar sits below the Dynamic Island, the controls sit above the home bar, and the game fills the space between them. The bible's Sarah's phone To do is ticked. Screen: `src/dist/screen-iphone15promax-430x932.png`, with the Island and home bar drawn in where they sit.
- **Nothing is lost mid-move.** While a piece is lifted to move, it's out of the home. A save at that moment (the app closing mid-move) now keeps it, and what's stacked on it, where it was.

### Checks

- `npm run check`: at 375 × 667, 375 × 812, 390 × 844 and 430 × 932 (the last three with a notch's safe areas), the game fills its screen with no bands, and the title bar shows below the status bar.
  - New screens: `src/dist/screen-life-<size>.png`.
- The two "kept after a reload" checks now reopen the mode from storage in the same page instead of reloading it.
  - This was the check that failed now and then. In this test browser, after the hundreds of saves the check makes, a reload can come before the last save reaches storage.
  - The save itself was always right, and no player saves that often.
  - With this change the check passed 3 runs in a row.

### Changes from the spec

- The bible's Controls and screen section still says the shell-space question is partly open, and `studio-bible/controls.md` still has the 320 px cap. Those are the Designer's to update: Sarah's Sim is now an exception to the cap. I ticked the To do only.

## Nov 26, 2026: sitting reads as sitting (Dev)

Keegan's bug: the sit pose was the standing drawing pushed down a little, so on the window seat she looked like she was standing on the cushion.

### What was built

- A new sitting drawing, the L of a seated person:
  - her hips are at the seat;
  - her thighs come forward toward the way she's facing, with light catching their tops;
  - her shins drop from the knees, with a boot at the bottom, toes forward.
- It's the same for Keegan, on every seat (sofa, chairs, the window seat), and the scrolling pose sits the same way.
- On a low seat like the floor cushion, they sit cross-legged, with a boot out at each knee.
- Blinks, the phone glow and the low-battery icon moved to match. The contact sheet shows the new sit.

### Checks

- `npm run check`: sitting on seats 5, 13 and 17 px high has legs below the seat, and on the taller ones a lap coming forward, wider than standing.

## Nov 26, 2026: lying in bed reads as in bed (Dev)

Keegan's bug: in bed, Keegan was drawn as his standing sprite turned on its side, flat across the screen, so he hung off the bed.

### What was built

- Lying in bed is now drawn along the bed itself, in its own direction:
  - the head rests on the pillow, sunk in a little;
  - the body is a bump under the quilt, from the chin to the foot of the bed, in the quilt's own colours (or their clothes' colour on a bed without a quilt);
  - on a double bed the two of them each get a side;
  - in every turn of the bed and the home, the farther of head and body is drawn first;
  - when the headboard is nearer than the pillow, it hides the back of the head.
- Bubbles and the progress bar sit over the head on the pillow.
- Scrolling in bed at night holds the phone up over her face, with its glow.

### Checks

- `npm run check`: for Lie in, both heads land on the bed in all 4 views of the home.
- New screen: `src/dist/screen-in-bed-375x667.png`.

### What's left

- The contact sheet still shows the old lying pose on its own. It's only used where there's no bed under someone.

## Nov 26, 2026: turning the whole home (Dev)

From studio PR #301 (bible, Building, Turning the home; spec 001, part B, What turning the home touches).

### What was built

- **The turn button** sits under the walls button on the right, in the same style, with a curved arrow and the word TURN. Each tap turns the whole home a quarter turn clockwise, so 4 taps bring it back to the front. It shows on every home screen, in both modes.
- **Select** turns the home when nothing is picked. With a piece picked or held, Select still turns the piece.
- **The walls follow the view.** Cut away and walls down lower whichever walls are nearest her in the view she's in, and keep the far outside walls up. December's string lights follow the walls that stay up.
- **Wall pieces hang on either side of a wall.** She hangs a piece on the side of the wall she's looking at, and each piece saves its side. A piece whose side faces away is hidden behind its wall, as in a real room. This replaces the "wall pieces hang only on the side of a wall that faces you" limit in the first slice's entry. Older saves keep their pieces on the side they were on.
- **Everything turns with it:** furniture, stacked things, rugs, doors, windows, stairs and banisters, the yard and path, the cats and the two of them. Furniture uses the 4 turns it already had, so no new art was needed.
- **Taps and drags land right in every view:**
  - placing, moving and stacking;
  - tapping things;
  - tap-to-walk;
  - the charger question marks and the bubbles;
  - the D-pad moves a held piece, and walks Sarah, the way it points on screen.
- **The camera stays put.** The turn keeps the same spot in the middle of the screen and the same zoom. The old view squeezes away to the left as the new one comes in, in 0.3 s, so she can see which way it turned.
- **Saved:** each home remembers the view she left it in. Older saves open from the front.
- **Shared engine:** the draw order (`engine/iso.js`) never compares two walls (they only meet at corners), so the game hands them over far to near. This fixes a pale inside wall that showed through a near brick wall in some views.

### Checks

`npm run check` has a new section that covers all 4 views:
- the turn button and Select, keeping the same spot and zoom, and the turn finishing in under half a second;
- near walls cut and far walls up;
- nothing drawing through a wall on any floor, walls up or cut;
- tap-to-walk landing on the tapped tile;
- a dragged piece landing on the tile under the finger;
- stacking;
- the D-pad matching the screen;
- wall pieces on both sides kept after a reload;
- the view saved, and an older save opening from the front.

New screens: `src/dist/screen-turn0` to `screen-turn3-375x667.png`. The button column fits at 320 × 480.

### What's left

- The Build tools (spec 004) aren't built yet; they'll use the same view when they are.

### Changes from the spec

- A wall piece on a wall that's cut away or down is hidden along with its wall, as before. The spec says a piece facing away "shows again when the walls are cut away or down". With its wall lowered there's nothing for it to hang on, so I kept it hidden. Keegan agreed (Nov 26): hide it with its wall.
- There was no To do line for turning in the bible, so there was nothing to tick.

## Nov 26, 2026: quicker hugs, the charger's hiding spots, Sarah's bubble, and new art (Dev)

### What was built

- **Hugs and kisses are quicker (Keegan).** A hug takes 3 s and a kiss 2.5 s (they were 5). For Chat, Hug and Kiss, Keegan now gets up and meets her halfway. A hug from across the house went from about 16 s to 8.
- **Lie in and the other together actions (Keegan).** Keegan sets off for the bed or sofa the moment she does. Before, he waited until she got there, which added about 10 s.
- **Hiding spots show (spec 006, Sarah's phone; studio PR #302).** During a charger hunt, a small bouncing question mark floats over every place the charger could be: each sofa, each bed, and Ralph.
  - The charger is in one of them.
  - A wrong guess gets a sigh and loses its question mark.
  - The right one finds the charger and clears all the marks; B, or tapping the floor to stop, clears them too.
  - This replaces the first-time-only hint.
- **What she's doing (spec 006, part C; studio PR #302).** Tapping Sarah opens her bubble with her name and what she's doing, like Keegan's: "SARAH · DOOMSCROLLING", with her phone battery on the line under it. When she isn't doing anything it just says "SARAH". Her actions each have a short name for this ("Napping", "Taking a bath", "Petting Louie"). A title too long for the bubble drops words from the end.
- **Doomscrolling art.** The pose read as a phone held to her ear. Now:
  - she holds the phone in both hands at chest height, with its screen toward her and her eyes lowered to it;
  - a soft screen glow lights her face, and her thumb flicks up the screen about once a second;
  - from behind, a glow shows around her shoulders;
  - it works sitting, standing and lying in bed, and in all 4 turns;
  - the low-battery despair (phone held up, red icon) is unchanged.
- **Bath art.** She now sits down in the tub:
  - only her head, bare shoulders and arms show over the rim, with her hair up in a towel;
  - bubbles are piled around her, with a few drifting up and wisps of steam;
  - her drawing is cut off at the tub's front rim, so the rim stays in front of her in every turn of the tub and every view of the home;
  - when the bath ends she steps out dressed.
- Both new poses are on the contact sheet.

### Checks

`npm run check` now covers:
- the question marks over every spot, a wrong guess losing its mark, and the marks clearing on finding the charger, on B and on stopping;
- tapping Sarah showing her activity and battery (and just SARAH when she's doing nothing), and every activity name fitting the bubble;
- a hug from across the house taking under 15 s with Keegan walking to meet her, and Keegan setting off at once for Lie in;
- the scrolling pose while she scrolls, and the despair when the phone is low;
- the bath pose in all 4 turns of the tub, and her stepping out after.

### Changes from the spec

- None. There were no matching To do lines in the bible to tick.

## Nov 26, 2026: Sarah's playtest bugs (Dev)

Four bugs from Sarah's iPhone playtest of Nov 26, fixed on Dev.

- **Every tap said "Not there" (spec 006 part B).** Tapping Sarah offers Charge, and once she was looking for the charger, every tap anywhere counted as a guess, with no way out except the B button. Now only a tap on a place the charger can hide (a sofa, a bed or a cat) is a guess. Any other tap stops looking and plays as usual: the floor walks her there, and a piece, a cat or Keegan opens the action bubble. The hunt's tip now says "Tap the floor to stop".
- **The stairs read as stacked rectangles.** Each step's open side showed as its own tall box. Like `build-v1`, the open side is now one solid wooden side board (stringer) with a light top edge, and each step has a light front edge, so the flight reads as a staircase.
- **The kitchen curtains drew over the counter.** Pieces on a wall (curtains, frames, shelves, the mirror, the clock) now sort as part of their wall. Anything standing in the room in front of them, like the counter and the sink under the kitchen window, always draws over them. Curtains also count the bit they hang past the window on each side.
- **With the walls up, pieces showed through the walls (Keegan, same day).** On floor 2 the big plant, the lamps and the easel drew over the front brick walls. There were three causes:
  - Pieces pushed against a wall overlapped the wall's thickness by a hair, so the game couldn't tell which came first.
  - The game only compared a piece with a wall when the piece's box reached it, and plant leaves and lamp shades spill past their boxes.
  - Two walls meeting at a corner could each count as "behind" the other, which tangled the order for pieces near the corner.

  Now a wall is a flat line: anything wholly behind it draws behind it, and anything wholly in front draws in front, judged by what's actually drawn. The fix is in the shared engine (`engine/iso.js`), which only Sarah's Sim uses so far.
- **The title bar sat under the iPhone's clock and battery.** The game now keeps its shell below the phone's status bar and above the home bar (the iPhone "safe area"). On a phone without a notch it looks the same as before.

### Checks

- `npm run check` has a new section for these bugs:
  - a floor tap during the charger hunt stops it and walks Sarah there;
  - only sofas, beds and cats count as guesses;
  - no wall piece draws over a piece standing in front of it, on all 3 floors;
  - with the walls up and cut away, on all 3 floors, no piece behind a wall draws over it and no piece in front draws under it;
  - the title bar sits below the status bar at 375 × 667, 375 × 812 and 390 × 844, standing in for a notched phone's 47 px status bar and 34 px home bar.
- New screens: `src/dist/screen-stairs-375x667.png`, `src/dist/screen-walls-up-floor2-375x667.png` and `src/dist/screen-notched-375x812.png`.
- Played in the browser at 375 × 667 and 375 × 812.

### What's left

- I couldn't test on a real iPhone here. The notch is stood in for in the browser, so it's worth a look on Sarah's phone.
- The cat check ("a knocked-over thing was lost") sometimes failed. It counted every piece in the home, and a meal Keegan made earlier in the test could get eaten in the meantime. It now follows the knocked-over thing itself and passes.
- One older check still fails now and then and passes on a re-run: a chair's colors and props after a reload. The save itself is instant. Something left over from the placing tests earlier in that run seems to save an older copy during the wait. It's in the decorating code, not touched here. I'll chase it if it keeps happening.
- Life After uses the same shared shell and may have the same status-bar problem. Black Lantern and Rushlight already handle it.

### Changes from the spec

- None.

## Nov 26, 2026: Christmas (Dev)

Spec 009 build order 1: the Christmas season, Christmas Eve, Christmas morning and first snow, ready for Dec 25. Content and rules on the home screen, with no new screens.

- **The Christmas set in the Holiday tab:** the tree, a wreath, stockings, a holiday garland (it twinkles and turns on like a lamp), a poinsettia, a gift stack, an ornament bowl, cookies and milk, and a snow globe.
  - In Life, December 1 to January 6, the set shows "This season".
  - The rest of the year it shows "Back in December" and can't be taken, unless she already has the piece.
  - Sandbox always has everything. Buying and prices still wait for spec 006 part F.
- **Christmas Eve, from 5 PM:** stockings go up on a wall and cookies and milk go out on a table, near her tree.
- **Christmas morning:**
  - Three gifts wait under her tree. If she hasn't placed a tree, a little tree goes up.
  - Open a gift from its bubble. One holds Keegan's note, and each of the others becomes a free Christmas piece in its place.
  - The cats wear tiny Santa hats all day, and Keegan's special breakfast waits on the table.
  - Gifts never repeat in the same year (saved).
- **Day dressing is for the day:** it goes away the next day unless she taps it and picks Keep it.
- **First snow:** the first time she opens the game on or after Dec 21, a note says snow is falling. Once a winter.
- **The street in December** (the title): a wreath on the neighbor's door and lights along the cornices.
- **Testing:** `?date=2026-12-25&clock=8:30` sets the date and time, in Dev builds and the checks only, never in the build Sarah plays (spec 009, Testing). The `?clock=` override is now limited the same way.
- **The note is private data.** The placeholder file holds dummy text (`treeNote`). Keegan's real words go in `src/private.js`.
- `npm run check` now tests:
  - the set in and out of season in Life and Sandbox;
  - Christmas Eve's dressing, Keep it, and the dressing going away the next day;
  - three gifts with one note, opening them, the hats and the breakfast;
  - the gifts not coming back.

### Changes from the spec

- The note shows in a card over the home for now. Its own "Note found" screen (`memory-book-v1`, state `note`) comes with spec 007.
- Parties (part C) wait for the Visitor screens (spec 008).
- The memory book moments wait for the memory book.

## Nov 26, 2026: idle Sarah and her phone (Dev)

Spec 006 part D, the rest that doesn't wait on another part. Rules and content, with no new screens.

- **Idle Sarah:** when Life opens, Sarah is in the middle of something from the time of day's pool: scrolling on her phone on the sofa (or in bed, late at night), painting, or reading. As soon as she taps anything, Sarah stops and is hers to play.
- **The pool is private data.** The placeholder file has a short generic list built from the bible's public summary.
- **Her phone:**
  - While she scrolls, the battery runs down, only while the game is open (about 15 minutes of scrolling from full).
  - When it's low, a red low-battery icon blinks over her head and she holds the phone up.
  - Tapping Sarah shows her battery and Charge beside her meters. Charge starts the hunt: the charger is never where she left it. It's under a couch cushion, in the bed sheets, or under Ralph, from a pool that doesn't repeat until it's used up (saved).
  - Tapping the wrong spot gets a sigh; the right one finds it. Her phone then charges over about 3 minutes of play.
  - The first time, a bouncing marker shows the spot as a hint. B gives up for now.
- **What a dead phone affects:** calls and photos aren't built yet, so a dead phone changes nothing else today.
- `npm run check` now tests:
  - Sarah starts idle;
  - the battery runs down while she scrolls;
  - Charge shows when it's low;
  - a wrong guess, the right spot, and charging to full;
  - no repeated hiding spot before the pool runs out.

### Changes from the spec

- Keegan handing her his charger when he walks by is left for later. It's a small extra moment, and it fits better once his day has more to it.

## Nov 26, 2026: Keegan's day (Dev)

Spec 006 part D, Keegan's idle life. Rules and content, with no new screens.

- **His day:** when she opens Life, Keegan is already busy with something from the time of day's pool (morning, daytime, evening, late night), in the right spot: at his desk, on the sofa, at the stove, by the bookshelf or in bed. Every 5 to 15 minutes of play he moves on to the next. Picks don't repeat until the pool runs out, and the shown list is saved. His bubble says what he's doing ("Keegan · Doing school work").
- **Cooking:** near mealtimes (7 to 9, 12 to 1, 6 to 8) he cooks, and Ralph turns up by the stove.
- **Meals:** when he finishes cooking, the meal goes on the dining table with a sparkle. Tap it and choose Eat: it fills hunger and clears the plate.
- **Busy:** some activities are busy (in class). A together action she picks then waits, with a note, and starts as soon as he's done.
- **After a together action** he goes back to what he was doing.
- **The pools are private data** (bible, Overview, Private data). The placeholder file has a short generic list built from the bible's public summary (coffee, school work, class, gaming, reading, cooking, sleeping) with the same shape. Keegan's real list goes in `src/private.js`.
- **Fixed:** someone already standing where they needed to be never settled in (sat down or lay down). They now do.
- `npm run check` now tests Keegan starting busy, a busy action waiting and starting, the meal going on the table and being eaten, and no repeats before the pool runs out.

### Still to come in spec 006 part D

- The after-moments (private data).
- Sarah's phone and the charger hunt.
- Winding down (it needs its pieces).
- Cook together (it comes with the Cooking screen).

## Nov 26, 2026: the cats' needs (Dev)

Spec 006 part D, the cats. Rules and content, with no new screens.

- **Hunger, play and the litter box** for Louie and Ralph, in Life only. They drain at the same rate as people's needs, only while she's playing, and are saved.
- **When one is low, the cat only nudges her** (bible, The cats: never bad):
  - Hungry: Louie sits by the bowl, chatting. Ralph flops by the fridge.
  - Bored: a cat knocks a small thing off a table onto the floor. It's still there to pick back up.
  - A dirty box: a grumpy face by it.
- **The fixes:**
  - Fill the bowl: tap the cat bowls, then Fill. Both cats come running.
  - Scoop the box: tap the litter box, then Scoop.
  - Play with a cat (the feather wand). It counts double for Ralph.
  - A treat helps hunger a little.
- **Two new pieces in Decor**, because spec 006 names them: cat bowls (kibble shows when they're fed) and a litter box (it shows clumps when it needs a scoop). A new home starts with the bowls in the kitchen and the litter box in the bathroom.
- **Saves already on the phone** keep their home as it was. Place the bowls and the box from Decor to start caring for the cats.
- `npm run check` now tests each nudge and each fix, and that a knocked-over thing is never lost.

## Nov 26, 2026: the title and cover in every season (Dev)

Spec 001 part A said winter came first and the other seasons would follow before Dec 25 if time allowed. They're done.

- The title and the launcher cover follow the real date:
  - **Winter** (December to February): snow, the wreath on the door and, in December, the tree in the front window.
  - **Spring** (March to May): rain and flower boxes under the windows.
  - **Summer** (June to August): a warm evening sky with fireflies.
  - **Fall** (September to November): falling leaves, with two pumpkins on the stoop in October.
- Outside December, the front window holds a potted plant instead of the tree.
- The snowy ledges turn to plain stone outside winter.
- The first-open gift keeps its snow, since it opens on Christmas.
- Other holidays' small touches come with spec 009.

## Nov 26, 2026: needs and more together time (Dev)

Spec 006 part C, and the together actions from part D. Rules and content on the home screen, with no new screens (the meters are drawn as in the approved `cooking-v1`), so this goes ahead while the playtest notes come in.

### What was built

- **Needs (006 C).** Sarah and Keegan have energy, hunger and fun. They go down only while the game is open, from full to low in about 40 minutes of play, and are saved with Life (Sandbox has none). Actions fill them as spec 006 part B's table says. For example, Sleep fills energy, Snack fills hunger, and Paint, Read and Watch a show fill fun.
- **When a need is low:** below a quarter, Sarah yawns, sighs or her tummy rumbles now and then while she's idle, and her actions take a quarter longer. That's all; nothing can go wrong.
- **Meters:** tapping Sarah shows her three meters (an icon, a word and a bar each, with LOW in words, so color is never the only sign). Tapping Keegan shows his beside his bubble, as in `cooking-v1`. Keegan looks after his own needs.
- **Together actions (006 D):** Keegan's bubble now has Chat, Hug, Kiss, Cuddle up, Play a game, Go to bed, Cook together ("Coming soon", it comes with the Cooking screen) and Wind down ("Coming soon", it needs its own pieces). Cuddle up and Lie in also work from a sofa's or bed's bubble. Keegan walks over from wherever he is, even another floor, and settles in beside her; both their needs fill. Afterwards he goes back to his desk.
- **Hug and kiss pools:** each picks a line from its own pool with no repeats until the pool runs out (saved). The real variations are private data, so the placeholder file holds one line each for now.
- `npm run check` now also tests:
  - the drain rate, and that a low need nudges and slows Sarah;
  - that a snack fills hunger;
  - that every together action brings Keegan along and fills his needs;
  - that needs are saved, and that Sandbox has none.

### Changes from the spec

- Keegan's needs are shown and filled by together actions, but he only tops himself up gently on his own. His real day (idle life) is still to come.
- The first kiss's memory book moment waits for the memory book.

### What's left in spec 006

- Part D: Keegan's idle life (it needs the private pools), the cats' needs (the bowl and the litter box aren't in the catalog yet), Sarah's phone.
- Parts E and F (Cooking, gigs and coins) come after Keegan's playtest notes, since they add screens.

## Nov 26, 2026: the rest of the starting catalog (Dev)

Keegan's call, Nov 26: while the playtest notes come in, finish the catalog (content only, no new screens, so it can go ahead under `studio-bible/studio.md`, Playtests).

### What was built

- **The other 39 pieces of spec 001's starting list**, so every tab now holds the full draft of 80 (plus the easel):
  - Seating: loveseat, reading chair with ottoman, kitchen stool, floor cushion.
  - Tables: long dining table, console table, kitchen island (in the kitchen and bath row), bistro table.
  - Beds: single bed, daybed, bunk bed, cat tree (the cats nap up top).
  - Storage: low cabinet, wardrobe (Change outfit, "Coming soon"), corner counter.
  - Lights: mushroom lamp (from `decorate-v1`), string lights (hang on a wall and twinkle), pendant light (set on a table, it hangs over it), candle cluster, salt lamp. All of them glow and turn on and off like the lamps.
  - Plants: fiddle leaf fig, pothos on a shelf, herb pots, hanging plant.
  - Rugs: runner, braided rug, sheepskin.
  - Wall: gallery set, macramé hanging, cork board, mounted TV (Watch a show), window plants shelf (goes on a window).
  - Decor: throw pillow, knit throw, laundry basket, cat toy basket, candles, globe, fruit bowl.
- Each has 4 to 6 swatches (the check now tests that for every piece), paintable parts, props where it has any, and all four turns. Beds, the daybed, the reading chair, the floor cushion and the stool get their Life actions (Sleep, Nap, Sit).
- The Philly home gained a few: string lights in the living room and the bedroom, the pendant over the dining table, herb pots on a counter, a cat tree in the craft corner, a wardrobe and a sheepskin in the bedroom.
- `npm run check` now also checks each tab holds the starting list's count, and the new pieces are on the contact sheet.

### Changes from the spec

- The pendant light is a small piece set on a table (it hangs above it from the ceiling), since there's no ceiling to place on yet. The kitchen island sits in Tables, in its kitchen row.

### What's left

- Same as the slice entry below; buying (prices) still waits for spec 006 part F.

## Nov 26, 2026: first playtest slice (Dev)

Built from the Designer's playtest prompt of Nov 26: spec 001 parts A, B, C, D and F, and spec 006 parts A and B, with a first batch of the catalog.

### What was built

- **Setup.** `game.json` (id `sarahs-sim`, save prefix `ss.`, Dev only), the 120 × 80 winter cover from `title-v1` in `assets/cover.js`, `src/` with `npm run check`, and this changelog. The game uses the studio shell and input with no L or R (bible, Controls and screen).
- **Opening the game (001 A).** The gift on the very first launch only (tap, A or a drag pulls the ribbon; the lid lifts off, ribbon bits drift down), then the snowy rowhouse with the Christmas card, then the title in winter with December's lights. The title menu has Continue (once there's a save; it opens the mode played last), Sandbox, Life, Challenges ("Coming soon") and the small Import a save link, by tap or buttons. The Start menu (Start, or the menu button on the right) has Back to home, Homes (the Philly home card, "You are here"; New lot shows "Coming soon" in Sandbox), Make a backup and Title working; People, Favorites, Camera and Memory book show "Coming soon". Its bottom line says when it last saved.
- **Saves (001 A).** One autosaved save per mode (`ss.sandbox`, `ss.life`), the gift kept once for the whole game (`ss.gift`), `ss.favorites` kept (empty for now), a save version (1) with the upgrade-step frame, and save on close. Make a backup writes one file with every mode, the favorites and the gift (on the phone the share sheet opens, so it can go to Files). Import a save asks first, with the cursor on Not yet, then replaces what's on the phone. About once a month the title offers a backup (Make it / Not now). `test-saves/v1-sandbox-and-life.json` is a real save from this build.
- **The home screen and the view (001 B).** The home in the diagonal view at the approved look's scale (22 px tiles), the top bar, the view controls (floors 1 to 3 with the floor below dimmed, the walls button cycling cut away, down and up), an undo button and the menu button, and the tray with Home, Style and Build tabs (Style and Build show "Coming soon"). Pinch zooms (1x to 3x, settling on half steps so pixels stay even), two fingers slide, and the D-pad slides. Louie and Ralph wander, take the stairs now and then, nap in their favorite spots (Louie on beds, sofas and the cat bed; Ralph on rugs and sofas), and walk over to see a newly placed piece, napping on it if it's cozy. Keegan sits at his desk in the study; in Sandbox Sarah sits on the living-room sofa. Tapping either shows "Style is coming soon".
- **The Philly home (001 F).** Prebuilt home data on its 16 × 16 lot, drawn to match `build-v1`: floor 1 has the living room at the front (big window with the tree, the front door), the dining nook and the kitchen at the back with the back door; floor 2 has a landing, Keegan's study, the bathroom with the tub and Sarah's craft corner; floor 3 is their bedroom with the window seat at the front. Stairs run along the left party wall with open stairwells and banisters above. Walls carry striped wallpaper with a wainscot inside and red brick outside; windows show the sky for the time of day with snowy rooftops; the yard behind is plain grass. It starts furnished from the batch below, about 20 pieces a floor.
- **Placing (001 C).** The catalog tray from `decorate-v1` with all 11 tabs and paged cards (thumbnail, color dots). Drag a card into the room: the piece follows the finger, snapped to the tiles, with green or rose tiles and a check or a cross. Let go to place it; if it doesn't fit, it slides back to the tray. Small things stack on free spots of tables, counters, the dresser, nightstands and shelves; wall pieces snap flat to a wall at eye height and slide along it; curtains go on windows; rugs go under furniture. Pieces never overlap, never block a doorway, and never go on or at the ends of the stairs. Tap a placed piece for the turn, move and put-away chips and the piece tray (name, swatches, Paint, Props, Put away, Move, Done); dragging a picked piece moves it. Put away sends it to storage (its catalog card then shows how many are stored). Undo steps back the last 10 changes. Buttons too: A moves the cursor into the catalog and takes a card, the D-pad moves a held piece a tile at a time, A places, B cancels, Select turns. Each piece's Props switch hides or shows its props and is saved per piece.
- **Colors and paint (001 D).** 4 to 6 swatches per piece; paint mode names each part on a button, with the 24-color palette and, on fabric parts, the six patterns (plain, stripes, plaid, floral, leopard, dots) replacing the weave. Fabric weave and wood grain are light shading only, so they show under every color (the check tests all 24). Each placed piece keeps its own colors.
- **The first batch of the catalog: 43 pieces.** Seating: club armchair, three-seat sofa, two-seat sofa, dining chair, desk chair, window seat cushion. Tables: coffee table, side table, round dining table, desk, nightstand. Beds: double bed, cat bed. Storage: bookshelf, dresser, then the kitchen and bath row (kitchen counter, sink cabinet, fridge, stove, bath tub, bathroom sink, toilet). Lights: floor lamp, table lamp. Plants: monstera, snake plant, small succulent. Rugs: wool rug, round rug, bath mat. Wall: framed print, floating shelf, mirror, wall clock (its hands show the real time), curtains. Decor: TV stand, record player, mugs, book stack, vase of flowers, picture frame, easel. Holiday: the Christmas tree. Ours: a "Coming soon" card for their real things, plus whatever she makes in Life. Every piece is drawn from boxes in its own space, so all four turns are right, following `furniture-sheet-v1` and the chair rules; lamps glow, plants sway, mugs and the stove's pan steam, the record spins and the tree lights twinkle.
- **The clock and the top bar (006 A).** Life reads the phone's clock. The four light looks (morning gold, bright daytime, an evening sunset turning to lamp glow, late night with dark windows, stars and lamp-glow pools) blend over about 20 minutes at each edge. Lamps come on on their own at 5 PM (and go off at 6 AM); Light on/off in a lamp's bubble turns one on or off any time. The top bar shows the weekday and date, the 12-hour time and coins (Life starts with 500); Sandbox shows the mode and the home's name. For testing, `?clock=21:30` on the page address sets the clock.
- **Playing as Sarah (006 B).** With the tray down, tap the floor to walk Sarah there, around furniture and up and down the stairs (the view follows her floor); the D-pad walks her a tile at a time. Tap a piece, a cat or Keegan for the action bubble from `cooking-v1` (A does the first action, B closes). She walks over and does it with a short animation and the slim progress bar; up to 3 more line up as icons under the top bar; tapping elsewhere stops everything. Starter actions: bed (Sleep, which fades to a cozy sleeping scene, and Nap), sofa (Sit, Watch a show, which turns the TV on), chairs (Sit), fridge (Snack), easel (Paint, Seasonal craft), tub (Bath; Louie often hops up on the edge), bookshelf (Read), lamps (Light on/off), TV stand (Watch a show), cats (Pet, Treat, Play) and Keegan (Chat, Hug, with plain stand-in animations). Cook, Find a gig, Video-call Mom, Change outfit (dresser and mirror) and Go to the yard (the back door) show "Coming soon" in the bubble. Paint makes a painting from a pool of 6 and the seasonal craft one of 4 for the season (16 in all); neither repeats until the pool is used up (saved), each goes in her Ours tab, and the first copy goes up near where she made it.
- **Private data.** `src/private.example.js` holds the placeholder with the right shape (the Christmas line reads "Merry Christmas, Sarah." signed "Keegan"). The real file goes at `src/private.js`, which git ignores; the build makes `dist/` from the placeholder only, every time, and a second copy in `dist-private/` (also ignored) when the real file is there. `npm run check` passes on the placeholder build.
- **Shared engine (for any game):** `engine/iso.js` (the isometric grid, box drawing, back-to-front sorting, four-tone color ramps, a zoom and pan camera), `engine/gesture.js` (tap, drag, pinch and two-finger slide on the canvas), `engine/path.js` (shortest walks, with stairs), `engine/backup.js` (a backup file out and in). `engine/shell.js` takes `data-shoulders="off"` to leave out L and R, and `engine/input.js` skips buttons that aren't there. Other games are unchanged (the launcher's check and Life After's check pass).

### Checks

- `npm run check`: sizes (320 × 480, 375 × 550, 375 × 667) with no L or R and the top bar fitting at the longest time; the gift once; the title by buttons and tap; one save per mode; Continue; the backup round trip; the furnished home on 3 floors with every tile reachable; placing by buttons and by touch, including slide-back, the rules, the chips and Put away; undo of 10; swatches, paint, patterns, texture under every color and props after a reload; zoom, slide, floors and walls; the cats wandering and napping on a new piece; the four light looks and lamps at 5 PM; walking up two flights; every starter action, the crafts and the queue of 3; the test save; the contact sheet (`src/dist/contact-sheet.png`, every piece in all four turns and every pose).
- **Side by side with the mockups at 375 × 667** (`studio-bible/studio.md`, Playtests), screens in `src/dist/screen-*.png`: the gift, the Christmas card and the title match `title-v1`; the catalog, piece and paint trays match `decorate-v1`; the Start menu and Homes match `start-menu-v1`; the floors and walls buttons match `build-v1`; the action bubble matches `cooking-v1`; people and cats are drawn from the approved reference code. Fixed after the side-by-side: the rose glow under a picked piece, December's string lights on the walls that stay up, the night light (it read hazy; it now darkens like the mockup's night), and the camera sitting the house under the tray.
- Played start to finish in the browser at 375 × 667: gift, title, Sandbox, decorating on all three floors, reload, Life at each time of day (clock set), walking and every action, backup and import.

### Changes from the specs (for Keegan)

- The house is 8 × 12 tiles instead of "about 8 × 14", so a yard of 4 rows fits behind it on the 16 × 16 lot.
- An easel was added to Decor (not in the 80-piece list) so the craft corner has something to paint at (spec 006's "Easel or craft table").
- With no whole-home rotation, wall pieces hang only on the side of a wall that faces you (the back walls, and the walls between rooms facing the room in front).
- Doors between rooms are open doorways; the front and back doors are closed doors.
- Lie in and Cuddle up (with Keegan) show "Coming soon", since they're together actions beyond Chat and Hug.
- The home opens on the whole floor at the approved look's own scale (the mockup shows one room filling the screen); pinching in gives the close view. One finger on empty floor also slides the view.
- In Life, tapping Home lifts the catalog to decorate; with it down, taps are for playing.
- Continue on the title shows the mode (and the weekday for Life) instead of "Day 12", since Life has no game days.
- Sandbox, which has no clock, keeps the approved look's daylight with the lamps on.

### What's left

- Spec 001 part E (Favorites and the Camera), the other seasons on the title and cover, the rest of the 80 pieces, the Ours pieces from Keegan's photos.
- Everything the prompt leaves for later: needs and meters, Keegan's idle life, cat needs, cooking, gigs and buying (no prices show yet; in Life pieces are free for now), Style, the Creator, the Build screen, the garden and chores, the memory book and notes, visitors, holidays beyond the tree, Challenges.
- Waiting for Keegan's notes from the phone before building anything with new screens.
