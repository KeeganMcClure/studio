# Sarah's Sim bible

This game's build bible. Started 2026-11-25 from Keegan's answers in the Game Designer project.

- The house rules in `studio-bible/` (controls, art style, UI, saves, launcher) apply to every game and win where this file overlaps them, except for the named exceptions below (Controls and screen, Art).
- What's been built is in `changelog.md` next to this file. Nothing is built yet.
- Keegan sends changes through the Design Inbox doc; the Designer edits this file through pull requests.
- Reading level: everything written for this game, in chat, in this bible and in the game, sits at an average reading level. Plain words over jargon.
- Sarah's Sim has no secret story files.

## To do

In build priority order. Everything is aimed at Dec 25, 2026.

**Dates to Christmas** (Keegan, Dec 7): last new art merged Dec 17; last features and art switch-ons Dec 19; full test on a real phone Dec 20 to 22; her private copy built, tested, uploaded and installed Dec 23 (Saves, Delivery); Dec 24 spare. Anything that misses its date waits for January. Challenges mode is built last, so if time runs short it's the one thing that arrives in an update after Christmas (Keegan, Nov 25).

- [x] Setup: create this bible (Nov 25).
- [x] Base look: warm and cozy isometric room approved (Nov 25). See Art.
- [x] Sarah's phone: Keegan finds out the model. It sets the target screen size.
  Done Nov 26: an iPhone 15 Pro Max (430 × 932, Dynamic Island). The game is tested there first, clear of the Dynamic Island and the home bar.
- [x] Shell space: with the phone known, Keegan decides whether the game screen grows taller than the studio's 320 px cap to fill the space L and R leave (a plain question, no mockup needed).
  Done Nov 26: Keegan chose to grow it, for Sarah's Sim only. The room view now fills a tall phone from the title bar to the controls, with the tray at the bottom.
  Nov 25: L and R are dropped (Keegan). See Controls and screen. The taller screen still waits on the phone model.
- [ ] Photos: Keegan sends photos of their things and their cats. Photos stay in the Game Designer project files, never in this repo; only the drawn versions come here.
- [ ] Reference sheet: Keegan, Sarah and the cats (drawn and approved Nov 25: `mockups/louie-v1`, `mockups/ralph-v1`, `mockups/people-v1`; real furniture to come) as map sprites and portraits, plus a first set of their real furniture, drawn from the photos (`studio-bible/art-style.md`, Before a game's first build).
- [x] Holidays: which holidays get decorations and items (Nov 25). See Homes and people.
- [x] Decorating: catalog categories, how many pieces at launch, color variants, rotate, stack and wall items. Screen mockup for the catalog.
  Done Nov 25: set with Keegan and drawn in `mockups/decorate-v1`. See Decorating.
- [x] Item sprites: Keegan and the Designer work out how furniture and decor pieces are drawn, so all 80 match (Keegan, Nov 25: later).
  Done Nov 25: Rich detail, props both ways, some pieces move. Drawn in `mockups/furniture-detail-v1` and `mockups/furniture-sheet-v1`. See Decorating, Furniture art. Their real furniture stays on the Reference sheet item (photos after Keegan is home, Nov 30).
- [x] Outfits: what she designs (pick parts, recolor, patterns), the clothing list, and the Style screen mockup.
  Done Nov 25: set with Keegan, drawn in `mockups/style-v1`, and a starting list of 60 pieces. See Outfits.
- [ ] More outfit references: Keegan sends more photos of the two of them, and the clothing list grows from them (Keegan, Nov 25).
- [x] Creator: the parts for making new people (face, hair, skin, body), and its screen mockup.
  Done Nov 25: set with Keegan and drawn in `mockups/creator-v1`. See Creator.
- [x] Building: lot size, walls, doors, windows, floors, stairs or not, how the view scrolls and zooms over a home bigger than the screen, and the build screen mockup.
  Done Nov 25: set with Keegan and drawn in `mockups/build-v1`. See Building.
- [x] Nina's wallpaper (Keegan, Nov 26): the Developer builds it from spec 004 Part D and `mockups/papers-nina-v1`. It can go in early as a fixed paper on the home's walls, and it joins the Paper tool's list when the Build screen is built. More named papers will follow.
  Done Nov 28: Nina's wallpaper is in, as a fixed paper on the dining nook's walls. It joins the Paper tool's list when the Build screen is built.
- [x] Sitting (Keegan, Nov 29): the Developer rebuilds how people sit from `mockups/sit-v1` (approved Nov 29) and the Sitting rules in Homes and people. It replaces the Nov 26 sitting drawing.
  Done Nov 29: people sit as `sit-v1` draws: from the front on sofas, armchairs and the window seat; from behind at a desk or table, with the chair turned to face it; cross-legged on a floor cushion. Nobody sits taller than they stand.
- [x] Action poses, batch 1 (Keegan, Dec 2): the Developer builds Hug, Kiss, Eat at the table, Pet a cat and Treat a cat from `mockups/action-poses-v1` (approved Dec 2) and the Action poses rules in Homes and people. They replace the bubbles-only versions. Batches 2 (Read, Paint, Snack, Open a gift) and 3 (the cats' bowl, the litter box, Keegan's idle life) follow once they are drawn and approved.
  Done Dec 2: Hug, Kiss, Eat at the table, Pet a cat and Treat a cat are drawn as real poses: kneeling to the cats, a hug with hearts, and a plate that empties while she eats at a chair.
- [x] Action poses, batch 2 (Keegan, Dec 2): the Developer builds Read at a bookshelf, Paint and Seasonal craft at the easel, Snack at the fridge and Open a gift from `mockups/action-poses-v2` (approved Dec 2) and the Action poses rules in Homes and people. They replace the still book, the 1-pixel brush, the bubbles-only snack and the gift that shows no action.
  Done Dec 2: Sarah holds the open book at the shelf (with a gap left on it), paints at the easel as the canvas fills in three steps, eats a snack from the open fridge, and opens a gift by hand.
- [x] Action poses, batch 3 (Keegan, Dec 2): the Developer builds Fill the cats' bowl, Scoop the litter, and Keegan's idle life (stirring at the stove, typing at the desk, gaming on the sofa with a controller and the TV on, reading with the v2 book) from `mockups/action-poses-v3` (approved Dec 2) and the Action poses rules in Homes and people.
  Done Dec 2: Sarah kneels to fill the cats' bowl in three steps and scoops the litter clump by clump. Keegan stirs at the stove, types at the desk, games on the sofa with the TV on, and reads at the shelf.
- [x] Neighbors' special sets (Keegan, Dec 2): the Developer adds the soft nursery, artist loft and cozy calm pieces from `mockups/sets-v1` (approved Dec 2) to the catalog, unlocked by each neighbor's story, and swaps in the redrawn potting bench and wicker chair for Dot's set.
  Done Dec 2: the soft nursery, artist loft and cozy calm pieces are in the catalog as drawn, each set opening one piece at the neighbor's second visit and the rest when their home is done. Dot's potting bench and wicker chair are the new drawings.
- [x] Gameplay: what keeps her coming back beyond designing (Nov 25). See Play.
- [x] Life mode: prices, coin pay for gigs and chores, and the special sets (the day, needs, job and unlocks are set, see Play).
  Done Nov 25: coins and prices drafted in Play, Life mode, sets in Memory book and Visitors.
- [x] Cat personalities: Keegan and the Designer work out Louie's and Ralph's personalities, which shape how each one wanders, naps, nudges and reacts (Keegan, Nov 25).
  Done Nov 25: in Play, The cats.
- [ ] Keegan's notes: Keegan writes about 20 short notes in the [Notes for Sarah](https://claude.ai/artifact/Xez8onsWSjq7SKSSsnGk1o) sheet: one under the Christmas tree, one on her birthday, about 8 for holidays and their anniversary, and about 10 hidden around the home for her first month. Each slot says when and where she finds it (Keegan, Nov 25).
- [x] Idle life: Keegan writes more things the two of them are busy doing when she opens the game, on top of the first ones (see Play) (Keegan, Nov 25).
  Done Nov 25: about 25 activities across four times of day, in Play, Idle life (the full list is in the private project files).
- [x] Recipes: Keegan lists the dishes he really cooks for Sarah, with what goes in each, for the cooking minigame.
  Done Nov 25: nine dishes, in Play, Cooking.
- [x] More recipes: one more look at Keegan's Recipe Cards doc for dishes to add, before the cooking spec (Keegan, Nov 25).
  Done Dec 6: ten more dishes from Keegan's cookbook, in Play, Cooking (19 in all).
- [x] Ten more dishes (Keegan, Dec 6): the Developer adds the ten Dec 6 dishes to the cooking minigame, from `specs/006-life-mode.md` part E, with their PixelLab pictures.
  Done Dec 6: all nineteen dishes play, with their Kitchen moments. The pictures are in the art list; cooking switches to them once broth and milk have pictures.
- [ ] Bong reference: Keegan sends a photo of his bong, drawn for the reference sheet with their other real things.
- [x] Real people: Keegan sends the list of friends and family to draw in as visitors, with a photo or a few notes on each. They join the reference sheet. (Nov 25: family listed in the private project files; friends and the photos or notes still to come.)
  Done Dec 8: the full cast with photos and roles is in the private project files.
- [x] Group visits and six more stories (Keegan, Dec 8): the Developer adds group knocks, kids who come with a listed group, the six new story sets (a signature piece plus three recolors each) and the new start days, from `specs/008-visitors-and-neighborhood.md` part D, "Group visits and more stories", with a dummy group in `private.example.js`. The real rows are in the private project files and go in at the final build.
  Done Dec 8, 2026: groups knock together with every face on the card and share one chat, kids come along with their group, one grown-up sometimes comes alone, the new start days are in, and all six story sets are in the catalog. The new signature pieces draw in code until their pictures come; the family tree already has its picture.
- [ ] Six signature pieces: draw the wall clock, toddler bed, lava lamp, baby swing and family tree (about 30 gens from the reserve), and add the already-drawn pride flag, for the new story sets.
- [x] Neighbors wait for their pictures (Keegan, Dec 8): the Developer holds back the neighbors and Biscuit until their PixelLab pictures switch on, and moves real people with pictures into their visit days, from `specs/008-visitors-and-neighborhood.md` part D, "Neighbors wait for their pictures".
  Done Dec 8, 2026: neighbors and anyone else still drawn in code don't knock, come to parties or answer at home; real people with pictures take days 1, 2, 4 and 6; the story friend starts on day 8; the neighbors come in order once their pictures switch on.
- [ ] New real people's figures: eight more people from Keegan's photos need faces and outfits from the people art.
- [x] A real friend's story (Keegan, Dec 6): the Developer adds story rows for real people and the Curiosity cabinet set, from `specs/008-visitors-and-neighborhood.md` part D, with a placeholder friend in `private.example.js`. The real friend's row is in the private project files and goes in at the final build. The friend's figure comes from the people art.
  Done Dec 7: real people can have a four-visit story, the Curiosity cabinet set unlocks in two steps, and a placeholder friend plays it in the checks. The real friend's row goes in at the final build; their figure draws in code until the people pictures switch on.
- [x] Neighbors: the made-up neighbor cast, each one's personality, and each visitor's short story and special set.
  Done Nov 25: four neighbors with stories, in Play, Visitors. Real people's stories wait on Keegan's list.
- [x] Garden: the plant list, how long each takes to grow in real days, how plants change with the seasons, and the mow, weed and water minigames. Plus the house upkeep minigames.
  Done Nov 25: in Play, Garden (the plant list is a starter list Keegan can change).
- [x] Memory book: screen mockup (moments approved and rewards set in steps, Nov 25).
  Done Nov 26: drawn and approved in `mockups/memory-book-v1`, which also covers the Note found screen. Built on Dev Nov 28.
- [x] Saves: slots per mode, and save export and import (favorites and the camera are set, see Play).
  Done Nov 25: set with Keegan. See Saves.
- [x] Title and cover: the title screen and the 120 × 80 cover (`studio-bible/launcher.md`).
  Done Nov 25: set with Keegan and drawn in `mockups/title-v1` (winter). See Title and cover. Keegan writes the Christmas line.
- [x] Specs: one spec per build part, in this order: the Philly home and decorating (Sandbox), Outfits, Creator, Building, Garden and yard, Life mode (clock, needs, cat care, gigs, coins, idle life), Memory book and notes, Visitors and the neighborhood, Holidays, Challenges.
  Done Nov 25: all ten specs are written and merged, `specs/001` to `specs/010`.
- [x] Quality of life (Keegan, Nov 29): the 12 small changes in Decorating, Quality of life, built from `specs/001-home-and-decorating.md` part G.
  Done Nov 30: all 12 are in: Recent, Copy colors, Another one, the Storage tab, hold to grab, Move a group, Clear room, My colors, Redo, Find Sarah, the New things dot and Bigger text.
- [x] How-to guide (Keegan, Dec 4): the Developer builds the Guide and first-time tips from `specs/011-guide-and-tips.md` and `mockups/guide-v1`, once the mockup is approved. See Guide.
  Done Dec 4: the Guide row, the contents with Try this next, all 16 pages with live pictures and Try it, and a first-time tip per screen with the TIPS switch, saved in `ss.guide`.
- [x] Five new ♥ clothes (Keegan, Dec 6): the Developer adds pieces 61 to 65 in Outfits, Clothing list, to the wardrobe with hearts and the Ours tab, using their PixelLab pictures and part maps (art.json). The grey crewneck starts with the print NYC.
  Done Dec 6: the five pieces are in both wardrobes with hearts and in the Ours tab; the grey crewneck starts with NYC. Their pictures are listed and draw once people switch on.
- [x] More ♥ clothes, second batch (Keegan, Dec 6): the Developer adds pieces 66 to 99 in Outfits, Clothing list, to the wardrobe with hearts and the Ours tab, using their PixelLab pictures, part maps and slots (art.json). 66 reuses the pink slip dress picture in magenta. Keegan's pieces (96 to 99) go in his wardrobe.
  Done Dec 6: 66 to 99 are in, with hearts and the Ours tab; the magenta slip dress uses the pink one's picture, and the messy curly updo (79) is a new hairstyle for Sarah. Their pictures draw once people switch on.
- [x] Seven more of their real things (Keegan, Dec 6): the Developer adds the gothic mirror, egg chair, fairy stump, ring lamp, pet stairs, garden goose and crochet bouquet from Sarah's and Keegan's photos to the catalog, in the Ours tab (the yard pieces in the yard's decor tab), with their PixelLab pictures.
  Done Dec 6: all seven are in the catalog. Six show as PixelLab pictures; the ring lamp stays in code until its glow is drawn over the picture.
- [ ] PixelLab redo (Keegan, Dec 5): every piece of art is redrawn with PixelLab and swapped in batch by batch, each batch approved by Keegan before the Developer builds it. See Art, Art made with PixelLab. Batches in order: 1 Sarah and Keegan (4 views, hair and outfits), 2 the cats and Biscuit, 3 the neighbors and Creator parts, 4 action poses, 5 furniture by catalog tab, 6 walls, floors, yard, street and title. The Developer switches the game to the pictures from `specs/012-pixellab-art-pipeline.md`, with code art kept for anything not yet drawn.
- [x] Cat tapestry (Keegan, Dec 6): a catalog entry for their real cat tapestry, the new wall piece from the PixelLab art (PR #431): the wall tab, about 2 tiles wide, its own colors with nothing to tint, the anchor fine-tuned.
  Done Dec 6: in the wall tab at 140 coins, 2 tiles wide. It draws from its PixelLab picture, mirrored on walls the other way, with a code drawing kept for comparing.
- [x] Sound (Keegan, Dec 6): the Developer adds music and sound from `specs/013-sound.md`. See Sound. Code-made samples to listen to: [Sarah's Sim sound samples](https://claude.ai/artifact/3J6Z5dijFAGwgc5vtWDPv3).
  Dec 6: all six sound questions settled with Keegan (Suno music, the real cats, code plus a few real effects, quiet on silent, Christmas plus three big days, room sounds from things in the home).
  Done Dec 7: parts A to G are in: music by time of day and holiday, the cats, sound effects, room sounds, the SETTINGS card and the title's speaker. The songs and the cat sounds are code-made placeholders until Keegan's Suno songs and recordings arrive; each swaps in by its file name.
- [x] Suno songs (Keegan, with the Designer): Keegan takes Suno Pro for one month, and the 16 songs in spec 013 part B are made and picked, then saved in the project files for the Developer.
  Done Dec 22, 2026: all 16 songs are in the game, and the next one starts a second or two after the last.
- [ ] Cat recordings (Keegan): Keegan records Louie and Ralph on his phone (2 or 3 meows, a chirp, about 10 seconds of purring each). The Designer trims the best (spec 013 part C).
  Parked (Keegan, Dec 22, 2026): no recordings for now. The code-made cat sounds stay. The real sound effects (page, sizzle, fire, mower, vacuum, blender) are parked too, and their code-made sounds stay.
- [ ] Delivery to Sarah (Keegan, Dec 7): the Developer sets up her private copy from Saves, Delivery: the standalone page with no studio shelf, a Home Screen install, and an upload of the private build to Cloudflare Pages. Keegan makes the free Cloudflare account and keeps the address private.
- [x] No handheld (Keegan, Dec 8): the Developer removes the pink handheld from Sarah's Sim so the game fills her phone with sharp, even pixels, everything works by tap, zoom settles in whole steps, and the Home, yard and Style lists get a search button, from `specs/014-no-handheld.md`. Search mockup `mockups/search-v2`. Mockup `mockups/shell-off-v2`. Merges by Dec 19 so the Dec 20 to 22 test covers it.
  Done Dec 8, 2026: the handheld is gone, the game fills her phone with even pixels, every screen works by tap, zoom settles at 1×, 2× or 3×, and Home, the yard and Style have search. The phone test is in the Dec 20 to 22 sweep.
- [x] Free try-on, a bigger Style screen, roomier tray cards, a sky by time of day, sharp words and small UX fixes (Keegan, Dec 10, from the UX review): the Developer makes trying on clothes free in Life mode, paying only on Keep all when she leaves Style (`specs/002-outfits.md` part B, Trying on in Life mode), shows the person twice as big on the Style screen where the phone has room (`specs/002-outfits.md` part A, mockup `mockups/style-2x-v1.png`), gives the furniture tray roomier cards, 12 a page (`specs/001-home-and-decorating.md` part C, Roomier cards, mockup `mockups/tray-cards-v1.png`), gives the home a sky that follows the clock, with a snowy ground, streets and close rowhouses around it (`specs/001-home-and-decorating.md` part B, The sky and The neighborhood around the home, mockup `mockups/sky-v3.png`), draws every word at the phone's full sharpness behind a switch that ships off if it isn't solid by Dec 19 (`specs/014-no-handheld.md` part F, mockup `mockups/sharp-text-v1.png`), and fixes five small things: Bigger text spilling past the tray tabs, blank-looking undo and redo, tips covering what they point at, small touch areas, and the home opening with the room low on the screen. Dev prompt `handoffs/sarahs-sim-dev-prompt-2026-12-10-try-on-and-ux-fixes.md`. Merges by Dec 19.
  Done Dec 10: free try-on, the bigger Style screen, roomier tray cards, the sky and the five small fixes are built. Sharp words is built and ships off, as this item allows, unless the phone test says to turn it on (changelog, Dec 10).
- [x] Memory book: found first, then a hint (Keegan, Dec 10, from the UX review): the Developer shows only the moments she has found, then one NEXT TO FIND card with a gentle hint and how many are left, instead of rows of empty "???" frames (`specs/007-memory-book-and-notes.md` part B, mockup `mockups/book-hint-v1.png`). Job 11 of `handoffs/sarahs-sim-dev-prompt-2026-12-10-try-on-and-ux-fixes.md`. Merges by Dec 19.
  Done Dec 10, 2026: a chapter shows only the moments she has found, in order, then one NEXT TO FIND card with a gentle hint and how many are left; no card in a full chapter or in Notes. The hints are drafts for Keegan to read on the phone (listed in the changelog).
- [ ] Thumb reach (January, after Christmas; Keegan, Dec 8): move the floor, walls, turn and menu buttons from the top right down near the tray, so a thumb reaches them one-handed on her big phone. Designer draws a mockup first. See `specs/014-no-handheld.md`, Later.
- [x] Memory book portraits (Keegan, Dec 8): the Developer draws moments about people as portraits, from `specs/007-memory-book-and-notes.md` part A, Portrait photos, and `mockups/memory-book-photos-v2` (option B), with the photo-size pose pictures waiting in `art-pending.json`.
  Done Dec 8, 2026: moments about the two of them or one person show portraits: the photo-size pose pictures or their Style figures over a blurred copy of the room (cat and room moments keep the room shot).
- [x] Sharp at zoom (Keegan, Dec 11): at 2× and 3× zoom, people stand and walk as their Style drawings shrunk to fit, every action pose and both cats use the bigger drawings they were first made at, and furniture, walls and floors go through the MMPX smoothing filter. 1× doesn't change. From `specs/015-sharp-at-zoom.md`, mockups `mockups/zoom-sharp-v1.png` and `mockups/zoom-sharp-v2.png`. No new gens. Dev prompt `handoffs/sarahs-sim-dev-prompt-2026-12-11-sharp-at-zoom.md`. Merges by Dec 19.
  Done Dec 11, 2026: at 2× and 3× Sarah and Keegan are drawn from their Style pictures, every pose and both cats from their bigger drawings, and furniture, walls and floors are smoothed (MMPX at 2×, Scale3x at 3×). 1× is unchanged. Details in the changelog.
- [ ] Furniture redrawn bigger for zoom (January, after the Jan 6 gens refill; Keegan, Dec 11): PixelLab Resize redraws the furniture, walls and floors at 2× for zoom, about 500 to 700 gens, test sheet first. See `specs/015-sharp-at-zoom.md`, Later.
- [x] Free animation fixes (Keegan, Dec 13: all eight now, 0 PixelLab gens): the cats play the eat, groom, play and flop moves already drawn, and a petted cat stays its picture; Sarah and Keegan breathe while standing; action poses move a little in code; asleep alone in pictures with a slow breath; a soft settle when sitting, standing and lying down; glances, a real wink and the cats' slow blink; Keegan's beard in poses. Developer mailbox `handoffs/mailbox/to-developer/2026-12-13-sarahs-sim-free-animation-fixes.md`. Merges by Dec 19.
  Done Dec 14, 2026: the cats play their drawn moves and a petted cat stays its picture, Sarah and Keegan breathe, the action poses move a little (stir, eat, type, paint, phone, the read page, gaming), asleep alone in pictures with a slow breath, a soft settle, glances, a real wink and the cats' slow blink, and Keegan's beard in poses. Keegan's stir stays still (it smeared).
- [x] Mood with a reason (Keegan, Dec 13, from the life-sim comparison, 0 PixelLab gens): tapping Sarah or Keegan in Life shows one gentle mood word and why on the meters card, from what they just did or a low need, `specs/006-life-mode.md` part C, A mood with a reason. Developer mailbox `handoffs/mailbox/to-developer/2026-12-13-sarahs-sim-mood-with-a-reason.md`. Merges by Dec 19.
  Done Dec 13, 2026: tapping Sarah or Keegan in Life shows one gentle mood word and why on the meters card, from what they just did, a low need, or "all's well".
- [x] A street in front of the home (Keegan, Dec 13, 0 PixelLab gens): the Developer draws a flat street along the home's front edge, with sidewalks, curbs and a faint dashed middle line, in the sky's day, dusk and night colors (`specs/001-home-and-decorating.md` part B, The neighborhood around the home, A street in front; mockup `mockups/street-front-v1.png`). Ground only, no cars. Developer mailbox `handoffs/mailbox/to-developer/2026-12-13-sarahs-sim-front-street.md`. Merges by Dec 19.
  Done Dec 13, 2026: a flat street with sidewalks, curbs and a dashed middle line now runs along the home's front edge, in the day, dusk and night colors.
- [x] Room likes count the right pieces (Keegan, Dec 13, 0 PixelLab gens): "soft things" keeps needing two soft pieces, but the tag now says "2 soft things" and shows 1/2 when she has one; and a short per-piece list fixes likes that counted the wrong things (lamp shades and kitchen stools as soft, mirrors and clocks as art, vases of flowers not as plants). Developer mailbox `handoffs/mailbox/to-developer/2026-12-13-sarahs-sim-room-likes.md`. Merges by Dec 19.
  Done Dec 13, 2026: the tag says "2 soft things" and shows 1/2 with one soft piece, and a short per-piece list fixes which pieces count for soft, art, plants and a comfy seat, in gigs and challenges.
- [ ] Real walks for Sarah and Keegan (January, after the Jan 6 gens refill; Keegan, Dec 12): today their map walk lifts the standing picture's legs in code. Pilot first, capped at 50 gens and signed off by Keegan before any gen is spent: Sarah's body walk in PixelDoll (about 31 gens for 4 directions, 8 frames), then the real per-piece price, then one everyday outfit fitted to it. That price gives the exact quote for every body, clothing and hair layer (rough guess 600 to 1,600 gens) before Keegan decides on the rest. Counts in the January split with Hak Nam Bar. The cats need no gens: they play all 5 of their drawn walk frames (Developer mailbox, Dec 12).
- [ ] More portrait poses (Keegan, Dec 8: after the bug fixes, before release, so the PixelLab gens stay free for bugs): photo-size drawings of Sarah reading a note and of the two of them at the anniversary dinner, plus any other moment Keegan wants its own picture (about 15 to 25 gens).
- [x] Coming soon board (Keegan, Dec 11): a COMING SOON row in the Start menu opens a corkboard of the big features coming by the end of March, a tab per month, with a heart on each card. Her hearts are sent quietly from her private copy to Keegan's Cloudflare account. Only big features get a card. No PixelLab gens until Keegan signs off on exactly which sneak-peek pictures. From `specs/016-coming-soon.md`, mockup `mockups/coming-soon-v4.png`. Dev prompt `handoffs/sarahs-sim-dev-prompt-2026-12-11-coming-soon.md`. Merges by Dec 19.
  Done Dec 12, 2026: COMING SOON is in the Start menu after MEMORY BOOK. Her hearts save, travel in backups, and are sent only from her private copy once Keegan binds the HEARTS store in Cloudflare (steps in the changelog).
- [x] Lights that glow (Keegan, Dec 22: now, before the install if it passes, 0 PixelLab gens): at night the tree, wall lights and lampshades stay lit, lamps lift the dark instead of adding haze, and furniture gets soft floor shadows, from `specs/017-lights-that-glow.md`, mockup `mockups/light-v1.png`. Left out of the Christmas copy if its checks or the iPhone test fail. Developer mailbox `handoffs/mailbox/to-developer/2026-12-22-sarahs-sim-lights-that-glow.md`.
    Done Dec 22: built and on Dev, with one switch to turn it off. Keegan's iPhone test decides if it goes in Sarah's copy.
- [ ] The Block's ground filled to the bottom of a tall phone (Dec 22, 0 PixelLab gens): job 3 of the same mailbox file.
- [x] Weakest starting-home pictures redrawn (Keegan, Dec 22, 9 gens of the 75 signed off): toilet, laundry basket, floating shelf, cat tree, and Sarah standing with a book and with an apple. Sheet `mockups/new-art-dec22-v1.png`.
    Done Dec 22: pictures delivered. The furniture shows with the next build; Sarah's two poses switch on with the line below.
- [x] Old code art and misplaced art (Keegan, Dec 22, 0 gens): cats lie on furniture instead of floating over it, no code cats on Christmas Day, no code people when reading, snacking or facing away, Sarah sits in the bath, pose hair keeps its color, catalog cards and the Find Sarah button show the pictures. Mockups `mockups/cats-lying-v1.png`, `room-fixes-v1.png`, `people-fixes-v1.png`. Mailbox `2026-12-22-sarahs-sim-broken-art.md`.
    Done Dec 22: cats lie on things and are pictures on Christmas Day, reading, snacking and facing away are pictures, she sits in the bath, hair keeps its color in every pose, and catalog cards and the Find Sarah button always show the pictures.
- [x] In bed at night (Keegan, Dec 22, 0 PixelLab gens): their sleeping faces on the bed's own pillows and soft shapes under its own quilt, in place of Sarah's old code head and pink block and the flat picture, mockup `mockups/bed-night-v2.png`. Job 2 of the same mailbox file.
    Done Dec 23: built and on Dev, sleeping heads on the pillow and soft shapes under the bed's own quilt, in every bed.
- [ ] Character Creator fixes (Keegan, Dec 22, 0 PixelLab gens): hair never hides an eye, Random keeps age and gender, a kid's face isn't cut off, tattoos, stubble and face sliders stay in the new art, older-looking elders, eyebrow shapes and hair highlights, then kids and teens in the new art. Seven jobs, safest first, in `handoffs/mailbox/to-developer/2026-12-22-sarahs-sim-creator-fixes.md`. Any that aren't solid by noon Dec 24 wait for January.
- [ ] Left over from the 100 tests (January, Dec 22): small things float above seven low tables (test 30), four cooking step titles are cut short and two steps show a sausage for noodles and cheese (test 60), the tests only partly done or not run (29, 36, 37, 40, 47, 48, 51, 79, 94), the private check working on real data, and freeing old pictures when a cache throws them out (Job 6 of `handoffs/sarahs-sim-dev-prompt-2026-12-12-creator.md`). Report: `handoffs/mailbox/to-designer/2026-12-22-sarahs-sim-100-tests-report.md`.
- [x] Shorts when sitting (after the Dec 23 install; Keegan, Dec 22): shorts look like long pants when people sit. The Designer marks the bare part of the legs in the sitting pictures (0 gens, no new drawing), then the Developer colors it as skin when someone wears shorts. The shorts end right above the knee. The other poses get checked at the same time.
    Done Dec 23: built and on Dev, legs are bare below the shorts in all seven sitting poses, for both of them.
- [ ] Roadmap to March (Keegan, Dec 11): everything on the Coming soon board lands by Mar 31, 2027, each with its own spec and mockup first, and no PixelLab gens until Keegan signs off on what for. January: the neighbors and Biscuit, sharper furniture up close, more face and hair options for Sarah, then the same in the Creator (Keegan, Dec 11: Sarah first), new walls and floors, a mailbox. February: Valentine's, garden to kitchen (with a recipe book), hobbies that get better, Louie and Ralph learn tricks. March: seasons and rain outside, going out together, a new home. Hak Nam Bar's art needs gens in the same months, so each month's gens are split between the two before that month's art starts.
  Added Dec 13, 2026 (Keegan, from the life-sim comparison, all 0 PixelLab gens): **January:** giving gifts to friends (each friend has a favorite kind of gift she learns over time), and sending favorite rooms and Creator people to each other by text (SEND opens the phone's share sheet, and the other phone taps it to add it; Keegan's idea). **February:** little wants (up to three small wishes she can grant, never a nag), Traits in the Creator that shape how made people chat and what they like, a skills page (the hobbies card grows: painting, crafting, cooking, gardening and design each level 1 to 5), and party goals with a bronze, silver or gold ribbon (Valentine's, then Keegan's Mar 17 birthday). **March:** a calendar page of holidays and birthdays, and outdoor and swim outfits beside Everyday, Sleep and Party. Their cards join the Coming soon board with each month's update. Left out: babies, pregnancy and aging (Keegan may ask Sarah after Christmas), a morning paper, and yard collectibles.
- [ ] Tell Keegan (January, after Christmas; Keegan, Dec 24): a TELL KEEGAN row in Settings. She types a line if she likes, picks one of her last three screens, and the iPhone's share menu opens with a picture to text to Keegan, with her note and the bug details printed under it. 0 PixelLab gens. See `specs/018-tell-keegan.md`.
- [x] Seasons outside the home (on Sarah's phone by Mar 1, 2027; Keegan, Dec 31, 0 PixelLab gens): the street, ground, houses and trees around the home follow the date, with a rainy day now and then, so the snow goes everywhere at once on March 1. See `specs/019-seasons-outside.md`.
  Done Dec 31: the street, ground, houses and trees around the home follow the date, with a rainy day now and then, and the snow goes everywhere at once on March 1. On Dev, not on Sarah's phone yet.
- [ ] Furniture that lands (January or later; Keegan, Dec 26, 0 PixelLab gens): when a piece is set down it squashes a little and settles, instead of only playing a sound. Needs a short spec with the size and timing first.
- [ ] Cats that turn like cats (later; Keegan, Dec 26): when Louie or Ralph turns, the ears and eyes go first, then the head, and the tail follows. Needs a few drawn frames, so the gens need Keegan's sign-off first.
- [x] Challenges mode: the challenge list, rewards and its screen mockup (built last). (Nov 25: client briefs with a twist; draft list of 14 in Play, Challenges, for Keegan's review; mockup `challenges-v1` approved Nov 26.)
  Done Dec 2: the board of 14 challenges, their rewards and the card screen, built from `mockups/challenges-v1` (changelog, Dec 2).

### Bugs

- [x] Sitting faces the wrong way (Keegan, Dec 15, 2026, phone screenshot): on an armchair turned away from the camera Sarah faces you, perched on its back; at the desk Keegan types in his side picture with the desk chair's back laid over his lap, so the chair looks turned around. Fix (Keegan's picks, 0 PixelLab gens): the Facing rule and the Turned away line in Homes and people. Developer mailbox `handoffs/mailbox/to-developer/2026-12-15-sarahs-sim-sit-facing.md`.
  Done Dec 15: fixed. A seat turned away is sat on from behind with its back over the lower back, Keegan types from behind in the back-sit picture, and nobody turns round just to show a face.
- [x] Sitting looks silly (Keegan, Nov 29): on the desk chair Keegan's legs stick out sideways in a flat blue L, the chair faces away from the desk, and he sits taller than he stands. Fixed by the Sitting To do item and `mockups/sit-v1`.
  Done Nov 29: fixed by the Sitting rebuild. Keegan sits at the desk facing it, seen from behind, legs under the desk, no taller than standing.

### Ideas inbox

- Other animals besides Louie and Ralph (Keegan, Nov 25: later).
- After Christmas: more homes, more holidays, seasons outside the windows, more challenges.

## Screens

Every screen you can see, in play order (`studio-bible/studio.md`, Screen list). A spec that adds a screen adds its row here. Mockups are in `mockups/`. A screen marked To draw gets an approved mockup before the part that builds it.

| Screen | What you do there | Spec | Mockup |
| --- | --- | --- | --- |
| First open (gift) | Once only: pull the ribbon on a wrapped gift, which opens onto the home with Keegan's Christmas line | `specs/001-home-and-decorating.md` | `title-v1` (approved Nov 25, 2026) |
| Title | Pick a mode, continue, import a save, over the snowy home | `specs/001-home-and-decorating.md` | `title-v1` (approved Nov 25, 2026) |
| Home (decorate) | Open the catalog, drag pieces into the room, stack small things, turn, move, recolor and paint them | `specs/001-home-and-decorating.md` | `decorate-v1` (UI approved Nov 25, 2026), on the `look-iso-v1` room; tray cards `tray-cards-v1` (approved Dec 10, 2026) |
| Style (outfits) | Dress a person in the big view: pick pieces, recolor, paint, add patterns and tee prints, spin to see the back | `specs/002-outfits.md` | `style-v1` (UI approved Nov 25, 2026); `style-2x-v1` for the 2× person (approved Dec 10, 2026) |
| Creator | Make a new person: parts, fine tuning, age, gender and extras | `specs/003-creator.md` | `creator-v1` (approved Nov 25, 2026) |
| Build | Draw rooms, walls, doors, windows, floors and stairs on an empty lot, up to 3 floors | `specs/004-building.md` | `build-v1` (approved Nov 25, 2026) |
| Life mode top bar | Day, time and coins over the home | `specs/006-life-mode.md` | `look-iso-v1` (top bar) |
| Yard (garden) | Lay out beds, paths, fences and a patio, plant seeds, water and weed | `specs/005-garden-and-yard.md` | `yard-v1` (approved Nov 25, 2026) |
| Minigame | One of the eight chores (mow, weed, water, rake, shovel snow, dishes, vacuum, fold laundry), all in one shared frame | `specs/005-garden-and-yard.md` | `minigame-v1` (approved Nov 25, 2026) |
| Cooking | Chop, stir and plate one of Keegan's dishes with him | `specs/006-life-mode.md` | `cooking-v1` (approved Nov 25, 2026). Also shows the action bubble and need meters |
| Visitor chat | A visitor talks and asks for a gig | `specs/008-visitors-and-neighborhood.md` | `visitor-v1` (approved Nov 25, 2026) |
| Gig | See what a visitor wants, design it, hand it in, get paid | `specs/006-life-mode.md` | `gig-v1` (approved Nov 26, 2026) |
| Neighborhood | Walk to a neighbor's home to help redo it | `specs/008-visitors-and-neighborhood.md` | `neighborhood-v1` (approved Nov 26, 2026) |
| Memory book | Flip through moments, notes and photos | `specs/007-memory-book-and-notes.md` | `memory-book-v1` (approved Nov 26, 2026) |
| Note found | Read a note from Keegan she found in the home | `specs/007-memory-book-and-notes.md` | `memory-book-v1`, state `note` (approved Nov 26, 2026) |
| Memory book portraits | Moments with people shown as detailed portraits | `specs/007-memory-book-and-notes.md` | `memory-book-photos-v2`, option B (picked Dec 8, 2026) |
| Memory book hints | Found moments first, then one NEXT TO FIND card | `specs/007-memory-book-and-notes.md` | `book-hint-v1`, right side (approved Dec 10, 2026) |
| Favorites | Save and reuse whole rooms and outfits | `specs/001-home-and-decorating.md` | `favorites-v1` (approved Nov 25, 2026) |
| Camera | Take a clean picture of a room or outfit | `specs/001-home-and-decorating.md` | `camera-v1` (approved Nov 25, 2026) |
| Challenges | Pick a challenge and see how you did | `specs/010-challenges.md` | `challenges-v1` (approved Nov 26, 2026) |
| Start menu | Save, homes, people, quit to title | `specs/001-home-and-decorating.md` | `start-menu-v1` (approved Nov 25, 2026) |
| Sitting (on any home screen) | Keegan, Sarah and visitors sitting on sofas, chairs, desks, tables and floor cushions | `specs/001-home-and-decorating.md` | `sit-v1` (approved Nov 29, 2026) |
| Action poses, batch 1 (on any home screen) | Hug, kiss, eat at the table, pet and treat a cat | `specs/006-life-mode.md` | `action-poses-v1` (approved Dec 2, 2026) |
| Action poses, batch 2 (on any home screen) | Read, paint and seasonal craft, snack at the fridge, open a gift | `specs/006-life-mode.md` | `action-poses-v2` (approved Dec 2, 2026) |
| Action poses, batch 3 (on any home screen) | Fill the cats' bowl, scoop the litter, Keegan's idle life | `specs/006-life-mode.md` | `action-poses-v3` (approved Dec 2, 2026) |
| Coming soon | See the big features coming next by month, read a card, heart the ones she wants most | `specs/016-coming-soon.md` | `coming-soon-v4` (approved Dec 11, 2026) |
| Tell Keegan | From Settings: type a line, pick one of the last three screens, and send Keegan a picture | `specs/018-tell-keegan.md` | `tell-keegan-v1` (approved Dec 24, 2026) |
| Guide | Try this next, and a short page for each of 16 topics with Try it | `specs/011-guide-and-tips.md` | `guide-v1`, states `menu`, `contents` and `page` (to approve) |
| First-time tip (on any screen) | One short tip the first time she opens a screen | `specs/011-guide-and-tips.md` | `guide-v1`, state `tip` (to approve) |

## Overview

**Pitch.** Sarah's Sim is a cozy life simulator for the phone, made by Keegan as a Christmas gift for Sarah. It's in the style of the life sim genre, but its own game, with a heavy focus on design: decorating and building homes, and designing outfits. It starts in Keegan and Sarah's future home in Philly, a red-brick rowhouse, with their cats and their real things.

**At a glance**

- A gift for Sarah. Deadline: Dec 25, 2026, with the whole game done, not a preview (Keegan, Nov 25).
- Built openly in this public repo (Keegan, Nov 25: Sarah doesn't check it).
- **Private data** (Keegan, Nov 25): Keegan's notes to Sarah, the idle-life lists, the romance details and the real people's names and lines live only in the private project files (`gift-life-sim/`). The build copies them into the finished game. The repo never holds them: it keeps a placeholder file with the same shape and dummy text, so the game builds and tests without them.
- Ships as its own standalone game. While it's being built it lives on the studio shelf like the other games.
- Phone-first on Sarah's phone (model to be found; it's bigger than Keegan's and not an iPhone SE), with no handheld shell (Keegan, Dec 8: see Controls and screen). Music and sound, as a named exception to the studio's no-sound rule (see Sound).
- Folder `games/sarahs-sim/`. Planned save prefix `ss.`.
- Other studio games are on hold until this one ships (Keegan, Nov 25).

**Design pillars**

1. **Design is the heart.** Homes and outfits get equal weight (Keegan, Nov 25).
2. **It's ours.** Their home, their cats, their things and the holidays they love.
3. **Cozy, never stressful.** Daily life is optional. Nothing is lost, nothing goes wrong.
4. **Fingers first.** Drag, drop and tap feel natural on the phone.

## Modes

Set Nov 25 (Keegan). Daily life is totally optional, so the game has three modes.

- **Sandbox:** free design. Everything is unlocked from the start. No days, needs or money.
- **Life:** gentle days on the real clock. A few soft needs, cats and a garden to look after, and design gigs that earn coins for new furniture and clothes. Unlocks only happen here (see Play).
- **Challenges:** themed design jobs (for example "a winter cabin for a client") with a small reward. Built last.

## Play

What keeps her coming back beyond designing. Set Nov 25, 2026 (Keegan), in the Game Designer project. Lines marked *Claude default* are the Designer's fill-ins, open to change.

### Reasons to come back

- **Memory book:** a scrapbook that fills up with moments over time: the cats napping on something she placed, a holiday she decorated for, a room or outfit she finished, a note from Keegan she found, and her own photos. Some pages unlock special sets in Life mode.
  - *Claude default:* one memory book shared across all modes. Chapters, dates and the moment list are in Memory book below.
- **Visitors with stories:** see Visitors below.
- **Real date:** holidays and seasons follow the date on her phone. Christmas comes in December and snow falls in winter. In Sandbox she can still put any holiday's pieces out any time.
- **Coming soon** (Keegan, Dec 11): a corkboard in the Start menu shows the big features coming by the end of March, a tab per month. Small fixes never get a card. She hearts what she wants most, and her hearts reach Keegan on their own. See `specs/016-coming-soon.md`.
- **Keegan's notes:** notes Keegan writes are hidden in the home: in drawers, under pillows and inside gifts. One waits under the tree on Christmas, and more show up on holidays. Each note she finds goes in the memory book. Keegan writes them (To do).
- **Idle life:** when she opens the game, the two of them are already busy living their lives. Sarah might be video-calling her mom, and Keegan might be doing school work or playing a video game. What they're doing fits the real time of day.
  - **Four times of day** (Keegan, Nov 25): morning (6 to 11 AM), daytime (11 AM to 5 PM), evening (5 to 10 PM) and late night (10 PM to 6 AM), with about 25 activities across them. They include cooking, school work, gaming, gardening, calls home, baths with Louie on the tub edge, couch time, winding down, reading, sleeping, and play with the cats. The full list lives in the private project files, since it is about their real life.
  - **Crafts:** Sarah paints and does a craft that fits the season, and Keegan crochets. Each finished piece shows up in the home afterward as decor she can keep or move (Keegan, Nov 25).
  - **Cheeky after-moments:** a few playful hints that they just had some time alone, with nothing shown (see Romance). The details stay in the private project files.
  - No real app or game names on screen (`studio-bible/studio.md`, No real brands), and picks don't repeat until the pool runs out (`studio-bible/play.md`, Picks from a pool don't repeat).

### Memory book

Set Nov 25, 2026 (Keegan).

- **Chapters by theme:** seven chapters (the cats, garden, kitchen, holidays, home, friends, and the two of them), with about 10 moments each, around 70 in all.
- **Rewards in steps** (Keegan, Nov 25): each chapter unlocks its set a piece at a time in Life mode: a small piece at 3 moments, more at 6, and one big centerpiece when all 10 are done. In Sandbox, she already has everything, so the book is just for keeps.
- **Dates:** every moment records the real date it happened, written by hand on its page (Keegan).
- **Pictures:** each moment is a small drawn snapshot of the scene as it really looked, with her own furniture and outfits. Her camera photos can also go on any chapter's pages as extras, and they don't count toward finishing it (*Claude default*).
  - **Portraits** (Keegan, Dec 8, 2026, `mockups/memory-book-photos-v2`): moments about the two of them or about one person show the people at the bigger, detailed size (their pose drawing, or their Style figures) in front of a soft, blurred copy of the room. Cat, garden, room and building moments keep the whole-room shot. Details in `specs/007-memory-book-and-notes.md`, part A, Portrait photos.
- A moment happens once. Later updates can add more moments to a chapter.

Moments approved by Keegan as starters (Nov 25). The reward pieces are a *Claude draft*.

| Chapter | Moments | Rewards: at 3 · at 6 · all 10 |
| --- | --- | --- |
| The cats | Louie naps on something she placed · Louie sits on the edge of the tub during a bath · Louie chats until he gets a treat · Ralph sprawls on his toy pile · Ralph shows up while Keegan cooks · Ralph steals Louie's warm spot · Ralph runs from the vacuum · first time with the feather wand · Ralph in his red bowtie · both cats asleep together | A pair of cat beds · a gallery wall of cat art and a cat tapestry · a big cat tree |
| Garden | First seed planted · first sprout · first bloom · first harvest · a full bed · a houseplant grows up · the greenhouse goes up · snow on the beds · a pumpkin grown in fall · plants from all four seasons grown | A birdbath · a garden bench and string lights · a rose arbor |
| Kitchen | Cooking together for the first time · one moment for each of Keegan's dishes, the first time it's made (19) | A herb rail · open shelves and a breakfast nook · a retro fridge |
| Holidays | First snow · the Christmas tree trimmed · Christmas morning · New Year's Eve · Valentine's Day · spring's first warm day · Fourth of July · Halloween costumes · Thanksgiving dinner · Sarah's birthday · Keegan's birthday · a whole year of holidays | A garland for every season · an ornament shelf · a lit-up holiday village |
| Home | First room finished · first piece bought with coins · first wall built on an empty lot · a whole new home finished · first favorite saved · first photo taken · first outfit designed · the ORANGE ROCKS tee worn · 10 rooms finished · every room in the Philly home redone | A mood board · a sewing corner and a dress form · a drafting table studio |
| Friends | First visitor · first gig done · first visit to a neighbor's home · first neighbor's home redone · first person made in the creator · a visitor brings a gift · first friend's story finished · three friends made · every neighbor's story finished · a full house of visitors | Floor cushions · a snack table and string lights · a record player |
| The two of us | First note from Keegan found · the note under the tree · cuddled up on the couch · a kiss · a cozy night in · winding down together · Sarah video-calls her mom · Keegan's game night · a slow morning in bed · our anniversary · every note found | A cozy throw · a "home" sign · a wall of framed pictures of the two of them |
 Life mode runs on the real time of day. Morning light in her morning, lamps and a night sky in her evening. Plants and the cats' needs run on real time too.
- **Who she plays** (Keegan, Nov 25): Sarah plays as herself. Keegan lives on his own: he goes about his day (idle life), cooks for her, and joins in when she taps him for something to do together.
- **Needs:** people have three soft needs: energy, hunger and fun. A low need only makes them yawn or sigh and work a bit slower.
  - **A mood with a reason** (Keegan, Dec 13, 2026): tapping Sarah or Keegan also shows one mood and why, such as "COZY · fresh out of a bath", from what they just did or a low need. Moods are always gentle and change nothing. See `specs/006-life-mode.md`, part C.
- **Away from the game:** every need, for people and cats, pauses while she isn't playing. A month away comes back to the same home, just as she left it.
- **Job: design gigs.** Visitors and neighbors pay her to style a room or an outfit. Gigs are small and quick and are there whenever she plays. Challenges stay the bigger themed jobs.
- **Minigames:** short minigames for house upkeep and lawn care also earn coins.
- **Unlocks:** Sandbox has every piece, clothing and design option from the start. In Life mode, coins from gigs and chores buy most pieces in the catalog, and memory book pages, visitor friendships and holidays unlock special sets coins can't buy.

**Coins and prices** (*Claude draft*, Nov 25, Keegan said go ahead). Tuned so that about 20 minutes of play buys one big piece, with no grind.

- **Start:** Life mode opens in the Philly home, already furnished with their real things, plus 500 coins.
- **Pay:**

| Earned by | Coins |
| --- | --- |
| A chore minigame | 20 to 40, more for a tidy job |
| An ordinary gig (style a room corner or an outfit) | 100 to 200, more the happier the visitor is |
| A neighbor's story gig | 250 |
| Redoing a neighbor's whole home | 600 |
| Cooking, cat care, gardening | No coins. They fill needs, grow plants and add memory book moments |

- **Prices:**

| Piece | Coins |
| --- | --- |
| Small decor (a plant pot, a frame, a pillow) | 25 to 75 |
| Clothes and accessories | 50 to 150 |
| Seeds | 5 to 20 a packet |
| Everyday furniture (a chair, a lamp, a rug) | 100 to 300 |
| Big pieces (a sofa, a bed, a piano, a fridge) | 300 to 600 |
| Walls and floors | 5 a tile |
| Doors and windows | 50 each |
| An empty lot | Free |

- **Nothing is lost** (pillar 3): selling a piece back gives every coin back, so trying things out costs nothing. There are no bills, rent or costs that run while she's away.
- Holiday pieces go on sale in the catalog during their holiday, and stay hers after.

### The cats

- **Full pet care:** Louie and Ralph wander the home, nap on furniture she places, knock things over, sit in boxes and react when tapped. She can pet them, give them treats and give them toys. Some of their moments go in the memory book.
- **In Life mode** they also have hunger, play and a litter box for her to look after.
- **Never bad:** when she forgets, the cats only nudge her: they sit by the bowl, meow, or look grumpy. They never get sick, get hurt or run off.
- **Louie's personality** (Keegan, Nov 25): a sleepy grump.
  - He naps most of the day, always in the coziest spot, gives a slow blink when petted, and grumbles if Ralph steals his bed.
  - He gets very chatty when he wants something, with lots of speech bubbles, and he has no sense of personal space. He walks right up to you and sits in the way.
  - He isn't a big cuddler, but he'll sit right next to you.
  - He loves sitting on the edge of the bathtub when someone is taking a bath.
- **Ralph's personality** (Keegan, Nov 25): a goofy food lover.
  - He shows up in the kitchen whenever Keegan cooks, flops over in the middle of the floor, and steals Louie's warm spot.
  - He's a big cuddler but very picky about it. Some laps and moments are right and some aren't, and he'll leave if it's wrong.
  - He hates loud noises. When the vacuum starts, he runs away from it, then leaves the room (Keegan, Dec 13, 2026; Chores table). When the blender or the mower starts, he slowly leaves the room. It shows on screen as well as in sound, so it reads on a muted phone too.
  - He moves slowly and on purpose, never in a rush.
  - He loves lying on his pile of toys, and feathers are his favorite. A feather wand is his best toy, and toys she gives him join the pile.
- *Claude default:* in Sandbox the cats wander, nap and react, with no needs.
- **Sitting after a wander** (Keegan, Dec 17, 2026, as built): when a cat stops, half the time it sits side-on, facing the way it walked, and half the time it sits facing you.

### Garden

Sarah has a major green thumb and loves her back yard (Keegan, Nov 25).

- The yard is a design space like a room: garden beds, paths, fences and a patio.
- She plants seeds that grow over real days and change with the seasons.
- *Claude default:* in Sandbox she can place plants fully grown.

**What she grows** (Keegan, Nov 25): flowers, veggies, herbs, shrubs and vines outdoors, and potted houseplants indoors that she waters and that grow over real days too. Veggies and herbs go into Keegan's cooking.

**How fast** (Keegan, Nov 25): herbs and greens take 1 to 2 real days, veggies and flowers 3 to 5, and big shrubs and vines about a week, so there's something new almost every time she opens the game.

- **Never dies:** a plant that goes unwatered droops, and perks up again when she waters it (pillar 3).
- *Claude default:* growing keeps going while she's away, but thirst pauses, so she always comes back to a happy garden.

**Seasons** (Keegan, Nov 25):

- In winter the outdoor beds rest under snow, and she can decorate the yard for winter.
- A small greenhouse and her houseplants keep growing all year.
- Each season also has its own plants.

*Claude default, a starter list to grow:*

| Season | Plants |
| --- | --- |
| Spring | Tulips, daffodils, peas, lettuce, strawberries |
| Summer | Sunflowers, roses, tomatoes, peppers, zucchini, basil |
| Fall | Mums, pumpkins, kale, onions |
| Winter | Holly, poinsettias, winter greens, a little potted pine |
| Greenhouse and indoors, all year | Herbs (basil, mint, rosemary), greens, monstera, pothos, snake plant, succulents, a red mushroom planter |

**Chore minigames** (Keegan, Nov 25): eight quick one-thumb games, each 30 to 60 seconds, that pay a few coins in Life mode. The seasonal ones only show up in their season.

| Minigame | When | How it plays |
| --- | --- | --- |
| Mow | Spring to fall | Drag the mower in stripes across the lawn |
| Weed | Spring to fall | Pull weeds up and out of the beds |
| Water | All year | Hold over each plant until it perks up |
| Rake leaves | Fall | Sweep leaves into a pile, and the cats might jump in |
| Shovel snow | Winter | Clear the path to the door |
| Dishes | All year | Scrub, rinse and stack |
| Vacuum | All year | Drag over the floor. Ralph runs away from the vacuum, then leaves the room (Keegan, Dec 13) |
| Fold laundry | All year | Fold and stack clothes from the basket |

### Visitors

- **Who:** a small cast of made-up neighbors with their own personalities, real friends and family that Keegan names (drawn from photos or notes), and anyone she makes in the creator.
- **Visits:** a visitor drops by, chats and asks for a gig. Friendship grows with every gig and chat.
- **Stories:** each visitor tells a short story over a few visits, ending with their special set.
- **Their homes:** she can walk over to a visitor's home and help redo it, so there's a small neighborhood.

**The block** (Keegan, Nov 25): four made-up neighbors on a cozy Philly-style street, cast approved Nov 25. Each story is four visits. Every visit is a chat and one gig, friendship grows with each one, and the last visit opens their home for Sarah to redo. The set unlocks in steps like the memory book: a piece at visit 2, and the rest when their home is done. The beats are a *Claude draft*.

| Neighbor | Who they are | Story in four visits | Their home | Special set |
| --- | --- | --- | --- | --- |
| Dot | Retired florist in her 70s, two doors up the street. Best garden on the block, sharp but warm, and sneaks the cats treats | 1. Admires Sarah's garden and asks for a flower arrangement. 2. Trades plant tips, gig: a window box. 3. Her granddaughter is coming to stay, gig: an outfit for the train station. 4. Asks for help with the dusty sunroom | Sunroom into a guest room with plants everywhere | Vintage florist: a potting bench, a flower cart, a wicker chair, a big fern |
| Marco and Jules | Young couple who just moved in next door, with a baby on the way. Still living out of boxes | 1. Say hi from behind a wall of boxes, gig: a cozy corner to sit in. 2. Gig: a "we live here now" living room. 3. Gig: comfy maternity outfits for Jules and a dad look for Marco. 4. The baby is coming soon, so they ask for help with the nursery | The nursery, plus the rest of the boxes unpacked | Soft nursery: a crib, a mobile, a rocking chair, a cloud rug |
| Theo | Shy painter in a tiny studio on the corner. Talks to his plants more than to people | 1. Asks for help picking an outfit to sell paintings at a market. 2. Gig: a spot by his window to paint in. 3. Gets into his first art show, gig: an outfit for opening night. 4. Asks for help turning the mess into a loft fit to show off | Studio into a gallery-ready loft | Artist loft: an easel, paint-splattered rugs, a hanging gallery wall, a daybed |
| Priya | ER nurse on night shifts, with a goofy rescue dog named Biscuit, a long-haired dachshund (Keegan, Dec 11). Can never relax at home | 1. Biscuit gets loose and runs into Sarah's yard, gig: a dog bed. 2. Gig: off-duty clothes that aren't scrubs. 3. Gig: a calm corner for her morning wind-down after a night shift. 4. Asks for a whole calm bedroom and a reading nook | Bedroom and reading nook | Cozy calm: blackout curtains, a reading chair, a tea cart, a dog bed for Biscuit |

- **After the story:** each neighbor keeps dropping by now and then with an ordinary gig, and comes to Sarah's holiday parties.
- **One story at a time** (Keegan, Dec 11 and 17, 2026): the day's story visit goes to the story furthest along, so each friend's or neighbor's story finishes before the next one starts.
- **Party size** (Keegan, Dec 17, 2026, as built): up to 8 guests at a party, kids counted (Biscuit isn't). The friends with the most hearts come first, and a family always comes whole.
- **Real friends with a story** (Keegan, Dec 6): a real friend can have a four-visit story too, written privately. The last visit is a bigger room gig at their place across town instead of a home on the block, and it ends with their special set. The first one's set is the **Curiosity cabinet**: a curio cabinet of specimen jars, a reading table with a star cloth and a deck of cards, a brass microscope and a moon-and-stars wall hanging. See `specs/008-visitors-and-neighborhood.md`, part D.
- **More real people** (Keegan, Dec 7-8): about twenty real friends and family visit. Six get a four-visit story and the rest get simple visits. Couples and families mostly knock together, and kids only come with their parents or grandparents. Each new story's set is one new piece plus three recolored catalog pieces. See `specs/008-visitors-and-neighborhood.md`, part D.
- **Neighbors wait for their pictures** (Keegan, Dec 8): until the neighbors and Biscuit have PixelLab pictures (planned for January), they don't knock, visit or come to parties, and their houses on the street say nobody's home. Real friends and family whose pictures are in take their early visit days, and the first story friend no longer waits for the neighbors. When the neighbors' pictures switch on, they start their stories from the next day she plays. Anyone else without pictures waits the same way. See `specs/008-visitors-and-neighborhood.md`, part D.
- **Biscuit** is the first animal besides the cats, as a neighbor's dog that visits: a long-haired dachshund with a caramel coat, floppy feathered ears and a rose collar (Keegan, Dec 11). His PixelLab picture is drawn high-res first and kept, so it can be reused. He's never Sarah's to look after (Ideas inbox: other animals later).

### Romance

Set Nov 25, 2026 (Keegan): flirty, with a fade to black. Tasteful, never explicit.

- Keegan and Sarah flirt, kiss and cuddle in everyday play.
- Now and then a small playful moment, such as a wink, a few hearts or an "oh?", leads into a fade to black.
- Romance is only between Keegan and Sarah. The details live in the Game Designer project files, not in this repo.

### Cooking

Set Nov 25, 2026 (Keegan): Keegan cooks for Sarah all the time, so the game shows it.

- **Idle life:** Keegan is often cooking when she opens the game, and the meal he makes fills hunger.
- **Cook together:** she can jump in and cook with him in a little chop, stir and plate minigame.
- **Their dishes:** the recipes are Keegan's real dishes (To do). Meals can use veggies from her garden.
- *Claude default:* the first time they make a dish, it goes in the memory book.

**Recipes** (Keegan, Nov 25: his three, plus the dishes in his Recipe Cards doc; ten more Dec 6 from his cookbook). Each one is a few simple steps in the minigame. Store-bought things are plain, with no brand names.

| Dish | What goes in | Minigame steps |
| --- | --- | --- |
| Bean burritos | Tortillas, beans, rice, cheese, salsa | Warm the beans, warm the tortillas, fill, roll |
| Spaghetti and meatballs | Spaghetti, meatballs, marinara, Parmesan | Boil the pasta, simmer the meatballs in sauce, plate, cheese on top |
| Eggs on toast | Eggs, bread, butter, pepper | Toast the bread, fry the eggs, stack |
| Beef and broccolini | Thin-sliced beef, broccolini, shallots, soy-honey sauce, rice | Slice, sear the beef, soften the greens, toss in sauce (his top-rated) |
| Chicken nachos | Chips, chicken, peppers and onion, beans, cheese, salsa | Char the peppers, season the chicken, layer the pan, melt |
| Breakfast sandwiches | Eggs, sausage, cheese, hashbrowns, English muffin | Crisp the hashbrowns, brown the sausage, fry the eggs, stack |
| Meatball subs | Meatballs, marinara, rolls, provolone | Simmer, toast the rolls, load, melt |
| Ravioli with chicken sausage | Ravioli, chicken sausage, red and white sauce | Brown the sausage, boil the ravioli, mix the sauces, fold |
| Chorizo breakfast tacos | Chorizo, eggs, hashbrowns, tortillas, green salsa | Crisp the hashbrowns, cook the chorizo, scramble, fill (one she loved) |
| Shawarma chicken rigatoni alfredo | Shawarma chicken, rigatoni, alfredo sauce, butter | Sear the chicken, boil the rigatoni, stir in the alfredo and butter, plate |
| Fried chicken sandwiches | Chicken thighs, pickle juice and buttermilk brine, seasoned flour, buns, pickles, slaw, sauce | Brine the chicken, batter it twice, fry, build the sandwich (double-battered, 5 stars) |
| Elote cups (esquites) | Corn, mayo and crema, cotija, chili powder, lime | Char the corn, cut it off the cob, stir in the crema, top with cotija, chili and lime |
| Chicken pot pie | Chicken, mixed veggies, onion, butter, flour, broth, milk, pie crust | Chop the onion, make the gravy, fill the dish, bake the crust |
| Chili and cornbread | Ground beef, beans, tomatoes, onion, peppers, chili spices, cornbread | Chop, brown the beef, simmer the chili, bake the cornbread |
| Lasagna soup | Italian sausage, lasagna noodles, marinara, broth, ricotta, mozzarella | Brown the sausage, simmer the broth, break in the noodles, dollop the cheese |
| Sloppy joe potato skillet | Ground beef, potatoes, onion, peppers, sloppy joe sauce, cheese | Dice the potatoes, crisp them, stir in the beef and sauce, melt the cheese |
| Japanese curry | Curry roux, chicken, potatoes, carrots, onion, rice | Chop the veggies, brown the chicken, melt in the roux, plate with rice |
| Marry me chicken pasta | Chicken, pasta, sun-dried tomatoes, garlic, cream, Parmesan | Sear the chicken, boil the pasta, make the cream sauce, toss |
| Butter chicken | Chicken thighs, yogurt, garam masala, tomato sauce, butter, cream, garlic, ginger, rice | Marinate, sear, simmer in the sauce, plate with rice |

- **More dishes** (Keegan, Dec 6, 2026): the last ten rows come from Keegan's Kitchen hub cookbook (Meals tab, the dishes he has made). Dishes he only wants to make stay off until he makes them.

- *Claude default:* garden veggies (peppers, onions, greens, tomatoes for sauce) can stand in for store-bought ones, and a dish with something from her garden gets a little sparkle.

### Winding down

Set Nov 25, 2026 (Keegan): weed is part of their cozy life, in the same light tone as everything else.

- Items: joints, Keegan's bong (drawn from his reference photo, a piece of their own) and weed brownies.
- Keegan and Sarah can smoke a joint or the bong, or eat a brownie, as a relaxing moment together. It's played light and giggly, never as a problem.
- *Claude default:* it fills fun and makes them a bit hungry (the munchies). It never makes anything go wrong.
- No real brands or strain names (`studio-bible/studio.md`, No real brands).

### Challenges

Set Nov 25, 2026 (Keegan): **client briefs with a twist.** A client wants a room, yard or outfit on a theme, plus one twist: a budget, a must-have, one color, a piece limit and so on. She designs it, the client rates it with 1 to 3 stars, and she earns reward pieces. There are no timers and no way to fail (pillar 3).

*Claude draft, for Keegan's review:* the starting list of 14 challenges, with 8 spaces and 6 outfits.

| # | Client and brief | Twist | Kind |
| --- | --- | --- | --- |
| 1 | A winter cabin living room for a couple escaping the city | Must have a fireplace and three throws or blankets | Room |
| 2 | A tiny studio for a student | The whole home (bed, kitchen, seating) in one 6 × 6 room | Room |
| 3 | A first apartment's living room | A budget of 800 coins | Room |
| 4 | A calm bedroom | One color family only | Room |
| 5 | A sunroom for a plant collector | At least 12 plants | Room |
| 6 | A cat café corner | A nap spot and a play spot for both cats | Room |
| 7 | A grandma's kitchen refresh | Keep the three old pieces she loves | Room |
| 8 | A garden party yard | String lights and seats for six | Yard |
| 9 | A date-night outfit | Something red | Outfit |
| 10 | A rainy-day outfit | A coat and boots, and still cute | Outfit |
| 11 | A costume party look | Dress as a season | Outfit |
| 12 | Matching pajamas for a couple | Both outfits match | Outfit |
| 13 | An interview outfit for a design studio | Three colors at most | Outfit |
| 14 | A reading nook | 8 pieces at most | Room |

- **Rewards** (*Claude draft*): the first time she finishes a challenge, she gets one themed piece. Her first 3-star result on it gives a second piece. The pieces join her Life catalog as a special set, and each finished challenge hangs a ribbon on the Challenges board.

### Keeping designs

- **Favorites:** she saves outfits and whole rooms as favorites to reuse in any home or mode.
- **Camera:** a camera button saves a clean picture of a room or outfit to her phone, and she can add it to the memory book.

### Guide

Set Dec 4, 2026 (Keegan): help lives in the game, as a Guide plus first-time tips. Details in `specs/011-guide-and-tips.md`.

- **The Guide:** a Guide row in the Start menu opens a little handbook: **Try this next** (three things she hasn't done yet) and one short page per topic, each with a picture of the real screen, a few plain steps, a tip and a Try it button that takes her there.
- **First-time tips:** the first time she opens a screen, one short tip points at what to touch. Each shows once, never gets in the way, and a switch in the Guide turns them off or back on.
- Nothing in the Guide is needed to play, and it never says where Keegan's notes are hidden.

## Homes and people

- **Starter home** (Keegan, Nov 25): their future home in Philly, with their cats. Keegan and Sarah don't live in Philly yet, so the house is the red-brick rowhouse from the title screen, a dream of their next chapter, furnished inside with their real furniture and things drawn from Keegan's photos. No street address anywhere.
- **Holiday things** (Keegan, Nov 25): year-round, Christmas first. The Christmas set is built first, then Valentine's, Halloween, Thanksgiving and more, each with its own decorations and items.
- **Birthdays** (Keegan, Nov 25): Sarah's is August 31 and Keegan's is March 17, on the real date like the holidays.
  - On her birthday, the home wakes up with balloons and a cake, Keegan has a gift and a note waiting for her, and the cats wear party hats.
  - On his, she can throw him a party. It's also St. Patrick's Day, so the decorations are green.
  - Both go in the memory book's Holidays chapter.
- **Anniversary** (Keegan, Nov 25): July 10. The home is dressed for a date night in: candles, flowers on the table and a special dinner to cook together, with a note from Keegan on her pillow. It goes in the memory book's "two of us" chapter.
- **The cats** (Keegan, Nov 25): Louie, a slim grey-and-white cat with a white blaze up his nose and sleepy yellow-green eyes (`mockups/louie-v1`), and Ralph, a big orange tabby with white socks and a white blaze, clearly bigger than Louie (`mockups/ralph-v1`). Ralph has an optional outfit: a red bowtie with a small silver bell.
- **People** (Keegan, Nov 25): Keegan and Sarah are drawn to look like themselves (`mockups/people-v1`, approved as a starting place), and she can restyle their hair and outfits.
  - **Sarah:** copper curls, freckles, grey-blue eyes, glasses on or off, gold hoops. She has several hairstyles (pinned up, loose bob, long curls, ponytail to start), but her hair is always ginger: restyle, never recolor.
  - **Keegan:** buzz cut, full beard trimmed to his jaw, open eyes (they only narrow when he grins), nose stud, cap on or off.
  - **Clothes:** their real outfits from Keegan's photos are references for the Style catalog. One must-have: the **ORANGE ROCKS tee**, from Sarah's childhood shirt. Bright orange with white rounded letters, "ORANGE ROCKS" on the front and "AND SO DO I" on the back.
  - **Creator:** lets her make extra people for other homes.
  - **Facing** (Keegan, Dec 15, 2026): people face the way they really face, standing, sitting or walking. Turned away, they show their backs (the back pictures); nothing turns them round just to show a face. A glance or a chat still turns them toward who they look at.
  - **Sitting** (Keegan, Nov 29; `mockups/sit-v1`): sitting people stay the same size as standing, never taller. They face what they use: a chair at a desk, table or vanity turns to face it, and so do they.
    - **From the front** (sofa, armchair, window seat; changed by Keegan, Dec 22, 2026): people sit side-on, facing the way the seat faces, hands in their lap and feet on the floor in front of it. They don't turn to face the camera. A cuddle still faces the camera, because it's one drawing of both of them.
    - **From behind** (at a desk or table): the back of the head and shirt, elbows out, hands on the desk. The desk chair's back covers the lower back, and the legs are hidden under the desk.
    - **Turned away** (Keegan, Dec 15, 2026): a sofa, armchair or window seat turned away from the camera is sat on from behind too, in the same back-sit picture, never facing you from its back. The seat's back covers the lower back, as a desk chair's does. At the desk Keegan types from behind in the back-sit picture, his hands moving a little in code; the side typing picture shows only when he types where no chair back is laid over him.
    - **On the cushion** (Keegan, Dec 22, 2026): every seat has a marked cushion spot, and a sitting person's butt lines up with it, so nobody floats above a seat. Seen from the front, their feet rest in front of the seat, not on the cushion (on a deep daybed they may rest on the quilt). A new seat gets its spot marked when it's added.
    - **Low seats** (floor cushion, rug): cross-legged, knees out wide, a shoe tucked at each knee.
    - **What covers them:** a table or desk nearer the camera covers their lap. The seat they sit in covers them in two places only: the near arm of a chair or sofa shows in front of them (Keegan, Dec 22, 2026), and seen from behind, a desk chair's or turned-away seat's back covers the lower back.
  - **Action poses** (Keegan, Dec 2; `mockups/action-poses-v1`): a Life action shows on the body, not only in a bubble. The same people as standing, in whatever Style outfit they wear, with only what the action needs redrawn (arms, legs, eyes).
    - **Never taller:** like sitting, a pose stays inside the standing size.
    - **Four views:** each pose has a front drawing and a back drawing, and the other two views are those flipped, like walking.
    - **Clothes follow the parts:** a reaching arm keeps the top's sleeve color (all the way down for long sleeves, hoodies and coats, a short way for a tee, none for a slip dress). Knees and legs take the bottoms, a skirt drapes over the knees, and feet take the shoes.
    - **Hug and kiss:** one picture of the pair. The one farther away faces the camera, and the nearer one has their back to it. Their heads touch, and the farther one's hands meet on the nearer one's back. The kiss is the hug drawn closer: they lean in, a heart pops, and her foot kicks up behind her, then they lean back out. Tasteful, never more (Romance).
    - **Eat:** the table sit, with a fork going to the mouth and a chew between bites. The plate goes full, half, then crumbs, and leaves when she gets up.
    - **Pet and treat a cat:** she kneels, one knee down, 4 px lower than standing, with the cat beside her on the side she faces. Petting: the cat shuts its eyes, leans into her hand and shows purr lines, and purrs in his own recorded voice (see Sound). The lines stay, so a muted phone still shows it. Treat: her hand holds out a treat, the cat eats it and licks.
    - **Read** (`action-poses-v2`): she takes a book from the shelf, which shows a gap until she puts it back. A reach for a shelf stops at shoulder height. From the front she holds the book open at her chest with her eyes lowered, and a page turns now and then. From behind she faces the shelf with her head bowed.
    - **Paint and seasonal craft:** the brush hand dabs and the other hand holds a palette. From the front she stands behind the easel and you see the back of the canvas. From behind you see the picture fill in, in 3 stages. A seasonal craft uses the same pose with a holiday picture.
    - **Snack:** the fridge door swings out, the inside lights up and light spills on the floor, so the open door shows without sound. She leans in and reaches in, the door shuts, then she eats the snack standing, in 3 stages.
    - **Open a gift:** she kneels at the box, tugs the ribbon, the lid pops off with a sparkle and lands beside it, and she holds up what was inside with happy eyes. Props such as the lid and sparkles may rise above her head; she never does.
    - **Fill the cats' bowl** (`action-poses-v3`): she kneels with the kibble bag tipped over the bowl, kibble falls in a short stream, and the bowl fills in 3 steps. A cat comes and waits.
    - **Scoop the litter:** she kneels at the box. The scoop dips, lifts a clump and drops it in a little bag in her other hand. The clumps go one by one, and the litter ends smooth.
    - **Keegan's idle life:** at the stove he stirs the pot round and round, steam rises and the burner glows. At the desk he uses the desk sit with tapping forearms, and text appears on the screen. On the sofa he uses the sofa sit with a controller at his lap, and the TV turns on while he plays. He reads with the v2 book. In bed he keeps the lying pose.
    - **The TV** has an on state (a picture and a glow on the floor) used whenever someone watches or games, and it turns off when they stop.
    - **The progress bar** sits over the highest head: centered over the pair for hug and kiss, and over her lowered head when she kneels.
- **Other homes** (Keegan, Nov 25): she builds them from scratch on empty lots: walls, doors and rooms, then furniture.
- **Room size:** rooms and homes can be much bigger than one screen. The approved mockup shows one 10 × 10 tile room only because it fits the screen; the view scrolls over bigger homes. How it scrolls and zooms is set in Building.

## Decorating

Set Nov 25 (Keegan). Mockup: `mockups/decorate-v1` (UI approved; the furniture in it is a stand-in, and Furniture art below sets the real look).

- **Catalog size:** about 80 furniture and decor pieces at launch, with more added as needed.
- **Catalog tabs:** sorted by type: seating, tables, beds, storage, lights, plants, rugs, wall and decor. Two more tabs: **Ours**, holding their real things from Keegan's photos, and **Holiday**. Each card shows small dots for its color choices.
- **Placing:** big pieces snap to the floor tiles and turn 4 ways. Small things stack on tables and shelves, and the spot glows green when a piece will stack there. Art and shelves hang on walls.
- **Picking a placed piece:** tap it for turn, move and put-away buttons over it. The tray shows its name, its swatches, Paint, Put away, Move and Done.
- **Colors:** both quick and free. Each piece has 4 to 6 hand-picked swatches that always look good together. Paint mode lets her color each part (for example fabric, wood, cushion) with any color from a 24-color cozy palette.
- **Sandbox top bar:** shows the mode and the home's name instead of the day, time and coins.
- **Quality of life** (Keegan, Nov 29; details in `specs/001-home-and-decorating.md`, part G):
  - **Recently used:** the catalog opens on a row of the last 8 pieces she placed.
  - **Copy colors:** copy a piece's colors, then tap another piece to paint it the same.
  - **Another one:** drops a copy of the picked piece next to it, with the same colors and props.
  - **Storage tab:** every piece she's put away, with how many of each.
  - **Hold to grab:** press and hold a placed piece to pick it up and drag it. A quick tap still opens its buttons.
  - **Move a group:** drag a box around pieces, like a table and its chairs, then move or turn them as one.
  - **Clear a room:** puts everything in a room away. It asks first, and Undo brings it all back.
  - **My colors:** paint mode keeps a row of the last 6 colors she used.
  - **Redo** beside Undo.
  - **Find Sarah:** tapping her face in the top bar slides the view to her, on whatever floor she's on.
  - **New things dot:** a small dot on the catalog tab, the memory book row and the Start menu button when something new unlocks.
  - **Bigger text:** a switch in the Start menu makes the game's words bigger. (Keegan, Nov 29: no left-handed switch.)

### Furniture art

Set Nov 25 (Keegan). Mockups: `mockups/furniture-detail-v1` (the three detail levels; C is the pick) and `mockups/furniture-sheet-v1` (one approved piece per tab, the style guide for all ~80).

- **Rich detail:** outlines, 3 to 4 tones, fabric texture, wood grain, piping, patterns and little props. Same isometric grid and light as the approved room (light from the upper left).
- **Texture works under any color:** fabric texture is light shading only, so it shows under any swatch or paint color. A pattern replaces the texture on the part it's painted on.
- **Props, both ways:** each piece comes dressed (mugs, books, pillows, a throw). A switch on the piece hides its props. Props are also their own catalog pieces she can stack anywhere.
- **Some pieces move:** lamps glow and flicker, plants sway, mugs steam, fires crackle, TVs flicker, records spin, tree lights twinkle. Everything else sits still.
- **Chairs and sofas** (Keegan, Nov 25): arms sit higher than the seat cushion, a solid front panel closes the base under the seat, and rolled arms end in round scrolls up at the top front of the arm.

## Outfits

Set Nov 25 (Keegan). Mockup: `mockups/style-v1` (UI approved).

- **Wardrobe size:** about 60 clothing pieces at launch: their real outfits from Keegan's photos, everyday basics and Christmas clothes.
- **Wardrobe tabs:** hair, tops, bottoms, dresses, shoes, extras (hats, glasses, jewelry), plus **Ours** and **Holiday**. Hearts mark pieces from their real clothes.
- **Big dress-up view:** the Style screen shows the person large, about 3 times map size, in front of a standing mirror. Arrows spin them to see the back. Tap the name to dress someone else. The heart saves a favorite and the camera takes a picture (see Play).
- **Designing a piece:** each piece has hand-picked swatches, a paint mode for each part, and patterns: plain, stripes, plaid, floral, leopard and dots.
- **Her own prints:** she can write on tees, front or back, in 2 short lines of up to 6 letters, and pick the letter color. The ORANGE ROCKS tee is built this way.
- **Coats** sit under the Tops tab, so the 8 tabs stay as they are. Ralph's bowtie is a cat outfit and isn't counted here. More holiday clothes come with each holiday set after Christmas.

### Clothing list

The starting list, approved by Keegan on Nov 25 (60 pieces). ♥ marks a piece from Keegan's photos, which also shows in the Ours tab. More are added as Keegan sends more photos (see To do).

#### Tops (16)
1. ♥ ORANGE ROCKS tee (front: ORANGE ROCKS, back: AND SO DO I)
2. ♥ Rose crochet-flower cardigan over a cream top
3. ♥ Leopard spot sweater
4. ♥ Lilac hoodie
5. ♥ Cream turtleneck sweater
6. ♥ Slate-blue puffer vest
7. ♥ Mauve-pink tee
8. ♥ Green tartan flannel over a white tee
9. ♥ Navy plaid cardigan
10. ♥ Camp shirt, red floral
11. ♥ Camp shirt, white with a blue print
12. ♥ Camp shirt, purple and pink stripes
13. ♥ White button-down with a navy tie
14. Plain tee (blank for her own prints)
15. Cozy cable-knit sweater
16. Tank top

#### Bottoms (9)
17. ♥ Straight blue jeans
18. ♥ Light cuffed jeans
19. ♥ Light-wash jean shorts
20. ♥ Blue chino shorts
21. Wide-leg trousers
22. Pleated skirt
23. Overalls
24. Soft joggers
25. Leggings

#### Dresses (7)
26. ♥ White eyelet floral sundress
27. ♥ Pink satin slip dress
28. ♥ Burgundy long-sleeve mini dress
29. Wrap dress
30. Sweater dress
31. Overall dress
32. Party dress with a full skirt

#### Coats (4)
33. ♥ Floral puffer
34. ♥ Denim sherpa jacket with pins
35. Long wool coat
36. Raincoat

#### Shoes (8)
37. ♥ Tan suede boots
38. ♥ Converse high-tops
39. ♥ Strappy heels
40. Slippers
41. Sneakers
42. Rain boots
43. Sandals
44. Socks only (cozy socks)

#### Extras (11)
45. ♥ Glasses, clear frames
46. ♥ Glasses, tortoiseshell
47. ♥ Gold hoops
48. ♥ Gold claw clip
49. ♥ Pink cap
50. ♥ Cream cap with a brown brim
51. ♥ Black cap with a green underbrim
52. ♥ Dark sunglasses
53. Beanie
54. Scarf
55. Tote bag

#### Holiday (5)
56. ♥ Red tartan Christmas pajamas with lace trim and puffed sleeves
57. Ugly Christmas sweater
58. Santa hat
59. Halloween witch hat
60. Valentine's heart sweater

#### Added Dec 6 from Sarah's photos (5)
Keegan's pick, Dec 6: five more ♥ pieces from the Drive photos, drawn in PixelLab (`assets/pixellab/people`, art.json).
61. ♥ Pink bralette (Tops)
62. ♥ Black tee (Tops)
63. ♥ Grey crewneck sweatshirt (Tops; the photo's NEW YORK CITY print is too long for her 6-letter print lines, so it starts with the print NYC)
64. ♥ Light blue wide-leg sweatpants (Bottoms)
65. ♥ Light denim jacket (Coats)

#### Added Dec 6, second batch, from Sarah's and Keegan's photos and Sarah's TikTok (34)
Keegan's pick, Dec 6 ("Add all 28"): more ♥ pieces, drawn in PixelLab (`assets/pixellab/people`, art.json; each entry's slot says where it is worn). Some looks are two pieces, a top and a bottom.
66. ♥ Magenta satin slip dress (Dresses; the same picture as 27, pink-slip-dress, in magenta: no new art)
67. ♥ Charcoal hoodie dress (Dresses)
68. ♥ Floral eyelet crop top (Tops; set with 68)
69. ♥ Floral eyelet midi skirt (Bottoms; set with 67)
70. ♥ Burnt orange V-neck blouse (Tops)
71. ♥ Butter yellow crochet halter (Tops)
72. ♥ Ditsy floral tie-front blouse (Tops)
73. ♥ Long cutoff jean shorts (Bottoms)
74. ♥ White fisherman sandals (Shoes)
75. ♥ Blue satin shirt dress (Dresses)
76. ♥ Black sports bra (Tops)
77. ♥ Grey sweat shorts (Bottoms)
78. ♥ Cream ribbed tee (Tops)
79. ♥ Messy curly updo (Hair)
80. ♥ Forest green sweater (Tops)
81. ♥ Yellow raincoat (Coats)
82. ♥ Denim button shirt (Coats, worn open or over a top)
83. ♥ Coral ribbed tank (Tops)
84. ♥ Hot pink puffer jacket over a striped sweater (Coats)
85. ♥ Sage bucket hat (Hats)
86. ♥ Navy floral short-sleeve shirt over a white tank (Coats)
87. ♥ Chunky white sneakers (Shoes)
88. ♥ Pink tie-dye mesh top (Tops)
89. ♥ Black mini skirt (Bottoms)
90. ♥ White floral puff-sleeve mini dress (Dresses)
91. ♥ Orange tee (Tops)
92. ♥ Forest green leggings (Bottoms)
93. ♥ Black off-shoulder mini dress (Dresses)
94. ♥ Blue satin maxi slip dress (Dresses)
95. ♥ Hot pink puff-sleeve mini dress (Dresses)
96. ♥ Keegan: green and black work shirt with a yellow stripe (Tops)
97. ♥ Keegan: green corduroy cap (Hats)
98. ♥ Keegan: white leaf-print short-sleeve shirt (Tops)
99. ♥ Keegan: khaki chinos (Bottoms)

## Creator

Set Nov 25 (Keegan: "she LOVES a character creator", so it gets lots of room to play). Mockup: `mockups/creator-v1` (approved).

- **Same mirror view as Style.** When she taps Done, the new person goes to Style to get dressed.
- **Tabs:** age, face, eyes, nose, lips, hair, body, skin and more.
- **Parts from lists, plus fine tuning:** each part has a list of shapes and a row of colors, with Random and Undo buttons. Sliders and switches fine-tune things like eye spacing, eye size, height, build, freckles and dimples.
- **Ages:** kid, teen, adult and elder, each with its own body size. People don't age on their own. Babies may come in a later update.
- **Gender:** woman, man or nonbinary sets a starting body and pronouns, and she can edit the pronouns. Nothing is locked: every body shape, hairstyle and outfit works for anyone.
- **Extras, all of them:** makeup, freckles and blush, facial hair, glasses, piercings, tattoos (pick a design, a spot and a color) and birthmarks. Any hair color, with highlights.
- **Hair never hides an eye** (Keegan, Dec 22): on every hairstyle and face shape, from the front and the side, every eye that would show without hair still shows. A fringe can cover the brows. Mockup: `mockups/creator-hair-over-eyes-v1.png`.
- Sarah's own hair is always ginger (see People). That rule is only for her.

## Building

Set Nov 25 (Keegan). Mockup: `mockups/build-v1` (approved; Keegan asked for better stairs, and the redrawn straight flight is the approved look).

- **Lots:** small 16 × 16, medium 24 × 24 or large 32 × 32 tiles. Other homes start as an empty lot.
- **Floors:** up to 3, joined by stairs. The 1/2/3 buttons switch floors; the floor below shows dimmed under the one she's on.
- **Stairs:** straight, L-turn, spiral and ladder. A flight leaves an open stairwell in the floor above, with a banister on its open sides.
- **Walls:** a room tool (drag a box to make a whole room, with a size tag while dragging) and a wall tool (drag a line). Doors and windows snap onto any wall they're dragged to.
- **Floors and walls:** a floor tool and a wallpaper tool, plus erase.
- **View:** pinch to zoom, two-finger drag (or the D-pad) to pan over a home bigger than the screen. A walls button cycles walls up, cut away (back walls up, front walls low) and down.
- **Turning the home** (Keegan, Nov 26, after the first playtest: pieces hid behind other pieces): a turn button under the walls button spins the whole home a quarter turn, so she can see it from all 4 sides. The walls nearest her always follow the view, so cut away and down lower whichever walls are in front. Wall pieces can hang on either side of a wall. Furniture still turns 4 ways on its own.
- **Tray:** the same Home / Style / Build tabs as the other screens. The 8 tools are icons only, and the picked tool's name shows below them with a hint. Below that, cards for the picked tool (wall styles, doors, stair types).

## Title and cover

Set Nov 25 (Keegan: "I absolutely love it"). Mockup: `mockups/title-v1` (the gift, the opening, the title, and the cover).

- **The scene:** a red-brick Philly rowhouse at night, with a white marble stoop, warm lit windows, a wreath on the door, the tree in the front window, and Louie and Ralph in an upstairs window. Snow falls, the porch light and street lamp glow, and the chimney smokes. Keegan and Sarah don't live in Philly yet, so this rowhouse is drawn, not copied from photos, and it stays as it is.
- **Seasons:** the title and the cover both follow the real date. Winter has snow, with Christmas lights in December. Spring has rain and flower boxes. Summer is a warm evening with fireflies. Fall has falling leaves, with a pumpkin on the stoop near Halloween. Other holidays add a small touch to the stoop or windows.
- **First open, once only:** a wrapped gift fills the screen (pink polka-dot paper, a gold bow, a "To Sarah" tag). She taps to pull the ribbon, and it opens onto the snowy home. Ribbon bits drift down, and a short Christmas line from Keegan appears ("Merry Christmas, Sarah", signed Keegan). Keegan writes the real words. Tapping goes in. After this the gift never shows again.
- **Title:** the game's name in gold over the scene, with "A cozy life" and a heart under it. The menu card has Continue (with her day), Sandbox, Life and Challenges, plus a small Import a save link.
- **Cover (120 × 80):** a small version of the same scene with the title on it (`studio-bible/launcher.md`, Covers). It changes with the seasons too.

## Saves

Set Nov 25 (Keegan). The studio rules in `studio-bible/saves.md` apply (autosave, save on close, a save version with upgrade steps, test saves), with the two named exceptions below.

- **One save per mode** (named exception to "one slot"): Sandbox, Life and Challenges each keep their own autosaved save with their own homes and people. Playing Sandbox never touches Life's coins or day.
- **Shared across modes:** favorites (rooms and outfits) are kept once and work in every mode. The first-open gift is remembered once for the whole game, so it never shows again.
- **Keys:** prefix `ss.`, one key per kind of data (for example one per mode, one for favorites, one for the version). The spec sets the exact names.
- **Backups are a file** (named exception to the text code): one tap in the Start menu saves a backup file of all three modes and her favorites to her phone's Files. Import a save on the title screen reads one back. A text code would be far too long once her homes and outfits are in it.
- **Reminders:** about once a month, and before a big update, a gentle note on the title screen offers a backup. One tap makes it, and it can be dismissed.

### Delivery

Set Dec 7, 2026 (Keegan). How Sarah's own copy reaches her phone.

- **Her own address:** her copy, built with the private file, lives at its own unlisted address on Cloudflare Pages (free), never on the public studio site. Only people with the link know it. Keegan keeps the link private.
- **Set up Dec 7, 2026:** Keegan's free Cloudflare account and the Pages project are made. The project's name is a made-up phrase plus a random code with nothing about Sarah in it, so the address can't be guessed. The address lives only in Keegan's private project notes, never in this repo. Until Dec 23 it shows a blank "Nothing here yet" page.
- **Hidden from search:** every upload carries a `_headers` file that tells search engines not to list the address (`X-Robots-Tag: noindex, nofollow`).
- **Uploading it:** the private build's folder is dragged into Cloudflare Pages, as a new production deployment of the same project (Workers & Pages, the project, Create deployment). Use Pages' own drag-and-drop, not the Workers "upload static files" choice, which makes a different address with Keegan's account name in it. Limits: 1,000 files and 25 MiB per file. Every later update goes to the same address, so her saves carry over. Saves stay with the address, so it never changes.
- **Standalone:** her copy opens straight to the game: no studio shelf, no Dev label, no other games.
- **Home Screen:** she adds it to her iPhone Home Screen on the first day. iPhone Safari clears a website's saved data after 7 days without a visit, and a Home Screen app keeps it. *Claude default:* if she opens it in Safari instead, a one-line note on the title tells her how to add it.
- **Never opened before the gift:** testing happens on Keegan's phone or a test address. Her copy isn't opened on her phone before she unwraps it, so the gift's ribbon is still there.
- **Tested before it goes up:** the private build passes the full check, like the placeholder build, before every upload.
- **Updates after Christmas:** before a big update, the backup reminder shows (see Saves), then the new build goes to the same address.

## Controls and screen

- **No handheld** (Keegan, Dec 8): Sarah's Sim has no GBA-style shell and no D-pad, A, B, Select or Start on screen. The game fills the phone inside its safe area, drawn at a whole number of phone pixels per game pixel so every pixel is the same size. **Named exception** to `studio-bible/controls.md` (Shell, Buttons). Built from `specs/014-no-handheld.md`; mockup `mockups/shell-off-v2`.
- **Touch only** (Keegan, Nov 25, made touch only Dec 8): she taps and drags furniture and clothes, and every screen, card and menu can be opened and closed by tap. Nothing needs a button. The keyboard still works for testing on a computer. **Named exception** to `studio-bible/controls.md` (Buttons): drag and drop on the game screen is a main control here, not only tapping menu rows.
- **Zoom in whole steps** (Dec 8): pinch settles at 1×, 2× or 3×, so zoomed art stays sharp.
- **Search** (Keegan, Dec 8): a rose search button at the far right of the Home, yard and Style trays finds items by name and simple tags across every tab (spec 014, part E).
- **Target screen:** Sarah's phone. The studio's tests at 375 × 667, 375 × 550 and 320 × 480 still run, so nothing is cut off anywhere.
- **No L or R** (Keegan, Nov 25): everything L and R would do has an on-screen button or a swipe: turning a piece uses its turn button, and tabs and pages are tapped or swiped. Mockups drawn before Dec 8 still show the handheld.
- **Screen height:** the game fills the phone from top to bottom, lifting the studio's 320 px cap (Keegan, Nov 26; up to 560 game pixels).

## Sound

Set Dec 6, 2026 (Keegan, Mountain time). **Named exception** to `studio-bible/art-style.md` (Fonts and sound: no sound or music). Other studio games stay silent. Built from `specs/013-sound.md`.

- **Music:** cozy instrumental songs made with Suno on its paid plan, so they can be used: about 10 everyday songs that follow the time of day, original cozy Christmas songs all December (Keegan, Dec 22: Suno blocks carol covers), and one song each for Halloween, Valentine's Day and their July 10 anniversary. Songs flow one into the next with only a second or two between them, so the music never stops (Keegan, Dec 22).
- **The cats:** Louie and Ralph meow, chirp and purr in their own real voices, recorded by Keegan.
- **Sound effects:** soft taps, chimes and coins made in code. A few sounds code can't make well (page turn, sizzle, fire, mower, vacuum, blender) are free recordings that anyone may use with no credit needed.
- **Room sounds:** only from things already in the home: a lit fire pit or fireplace, lit candles, a napping cat. No new weather.
- **Silent mode:** the game goes quiet when her iPhone is on silent, the iPhone's usual way, and mixes with her own music or podcast instead of pausing it.
- **Volume:** Music and Sounds each have a volume in the Start menu, kept once for the whole game.
- **Never needed:** everything sound tells her also shows on screen, so a muted phone misses nothing.

## Art

- **Mood** (Keegan, Nov 25): warm and cozy. Soft woods, warm lamp light, gentle pastel accents and snow at the windows in winter.
- **View** (Keegan, Nov 25): isometric, the diagonal view of classic life sims (2:1, the approved mockup uses 22 × 11 px floor tiles). **Named exception** to `studio-bible/art-style.md` (Craft: Maps are 3/4 top-down). Light still comes from the upper left: left-front faces lit, right-front faces in shade.
- **Base look** (approved Nov 25): `mockups/look-iso-v1` (drawing code in `look-iso-v1.js`). It sets the palette, the plank floor, striped wallpaper with a wainscot, the lamp glow, the cream tray with rose tabs and the top bar. The people and cats in it are stand-ins until the reference sheet.
- All the studio Craft rules apply on top: lit, dressed and alive rooms, soft shadows under everything, dark outlines.
- **Menu surface** (Keegan, Nov 25; `studio-bible/ui.md`, Each game has a menu surface): every menu is drawn on the cream card with a rose border and a stitched inner line, as on the title and in `mockups/start-menu-v1`. The picked row is solid rose with white text. Text uses the tray ink.

### Art made with PixelLab

Set Dec 5, 2026, after Keegan's PixelLab tests on Sarah and the three-seat sofa (`mockups/gift-life-sim` sheets in the Game Designer project) came out well above the code-drawn versions. Keegan chose to redo all of the game's art now, knowing it puts the Dec 25 date at risk.

- **Same rules as a PC game:** PixelLab draws it, it's cleaned up, and each image is saved as a PNG in `assets/` with its recipe; code still draws the UI, text, light and effects; the key stays secret (`studio-bible/pc-games.md`, How PC art is made).
- **Design from the approved art:** each request gives PixelLab the approved code-drawn piece as a design reference (who or what it is, colors, angle), not as a style image, because a style image makes it copy the old drawing. Once the first batch is approved, its PixelLab art becomes the style image for every later batch, so the whole game matches.
- **Comfy and cute (Keegan, Dec 6):** everything should look comfy and cute, like a cozy home you want to sink into: soft rounded cushions and backs, plump fabric, warm wood. Not overly cartoony: keep the level of realism of the approved PixelLab tests. Nothing sleek, sharp or futuristic (the first sofa test's angular back read as futuristic and was redone). Each request's description says "comfy, cozy, cute".
- **Same game, new pictures:** the view, sizes, light from the upper left, palette mood and every approved design stay as they are. Approved mockups are still the design source.
- **People:** made with PixelLab's character maker so all four views match. Clothes and hair stay mix-and-match: each piece is its own layer on the body, so any outfit still works on anyone.
- **People sizes (Keegan, Dec 6):** the Style screen shows people at the size of the approved PixelLab looks, about 145 px tall (Sarah 144, Keegan 150), drawn on an 88 × 168 canvas, a little taller than the old 124 px figure, so the Style screen gives the figure that extra room. On the map, people stay at the game's size (20 × 40, Keegan 22 × 44), generated at that size. Sheet: `mockups/gift-life-sim/pixellab-people-size-test.png` in the Game Designer project files.
- **Words on clothes** (like ORANGE ROCKS) are lettered by hand in the game's own letters after generation, so they stay readable.
- **Paint mode and patterns keep working:** every piece and clothing item gets a part map beside it (one flat color per part, such as fabric, wood, cushion), so the game can still recolor a part or lay a pattern on it.
- **Swap, don't break:** the code-drawn art stays in the game until its PixelLab batch is approved and built, so the game is always playable and can ship with any batch not yet done.

### Palette

From the approved mockup.

| Use | Hex |
| --- | --- |
| Wall (light, base, shade) | `#f3d2c4`, `#ecc1b2`, `#dcab9c` |
| Trim | `#fff1e2` |
| Floor planks | `#d39a66`, `#c88d5a`, `#bb8150`, plank lines `#93603c` |
| Rose accent (light, base, shade) | `#f39bb0`, `#e46f8b`, `#b44f63` |
| Sage accent (light, base, shade) | `#9cc1b6`, `#7fa7a0`, `#5d8580` |
| Honey accent | `#f3d38a`, `#e7b75f`, `#c78f3e` |
| Leaf | `#8fc47b`, `#6aa361`, `#437a47` |
| Lamp glow | `#ffd56b` |
| Tray and cards | `#fff6ea`, edge `#e8cdb4`, ink `#6b4250` |
| Outside the room | Night `#3a2633` to `#22171f`; by day and at dusk it follows the sky in `specs/001-home-and-decorating.md` part B (Keegan, Dec 10, 2026) |
