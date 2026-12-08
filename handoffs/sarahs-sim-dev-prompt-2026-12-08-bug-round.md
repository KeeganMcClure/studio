# Sarah's Sim: Developer prompt, Dec 8, 2026: switch-ons, Coming soon, bug round

Written by the Game Designer from the bible, specs 006, 007, 008 and 012, `changelog.md` (through "The family Christmas tree", Dec 8) and the code on `main` (c134ada). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Work through the jobs below **in order** (Job 7, added later, comes before the Job 6 bug round so the round covers it). One PR per job; merge each once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release.

**Dates** (bible, To do, Keegan Dec 7): last features and switch-ons **Dec 19**, full real-phone test Dec 20 to 22. Jobs 1 to 4 come first because they change what Sarah sees on day one. If you run out of road, stop at the end of a job and say which jobs are left.

**Before you start**
- Pull `main`. Read `studio-bible/` (studio, art-style, controls, saves), `games/sarahs-sim/bible.md` (To do, Play, Visitors, Winding down, Memory book, Art made with PixelLab), the top of `changelog.md` (every Dec 8 entry), `specs/012-pixellab-art-pipeline.md` (parts D, G and H), `specs/006-life-mode.md` part C and `games/sarahs-sim/src/CLAUDE.md`.
- The earlier prompts (`handoffs/sarahs-sim-dev-prompt-2026-12-07-people.md`, `-2026-12-08-groups.md`) are done per the changelog. Don't redo their jobs.
- **Art file rule (PR #475):** every PixelLab picture is a palette PNG. Any picture or part map you write or re-save stays a palette PNG; never change a picture's own pixels.
- **Privacy:** real people's names, lines and looks go in only at the final private build. Never put a real name in the repo, a commit, a PR or the changelog. Use the dummy rows in `private.example.js`.

## Job 1: Switch on the pictures that are drawn but off (0 generations)

These entries are approved in `assets/pixellab/art.json` and packed into the page, but they're missing from `SS.ART_ON` (`pixart.js`), so they never draw. They all pass with `?art=all`. Run spec 012 part H on each group, then switch it on.

1. **The first-open gift:** `first-gift-box`, `first-gift-lid`, `first-gift-bow`. They're in the boot list (`boot: ['first-gift-*']`) but not the allow list, so Sarah's very first screen is still code. Highest priority. Check the ribbon by tap, A and drag, and the lid coming off.
2. **The shelf cover** (`cover`, one per season) and the **title holiday touches**: `holiday-streamers`, `holiday-heart-wreath`, `holiday-green-balloons`, `holiday-shamrock-pot`, `holiday-tulip-pot`, `holiday-flags`, `holiday-candles`, `holiday-balloons`, `holiday-jack-o-lanterns`, `holiday-harvest-wreath`. Check each holiday with `?date=`.
3. **Papers and floors:** `stripes`, `floral`, `dots`, `gingham`, `wainscot`, `brick`, `panel`, `herringbone`, `hex`, `carpet`, `cork`, `stone`. Each in its own color and her paint, at all four turns, with Copy colors. The Dec 6 changelog line "the other paper kinds have no pictures yet" is out of date; say so in this job's entry.
4. **Doors and windows:** `door-glass`, `door-dutch`, `door-arched`, `door-french`, `door-sliding`, `window-tall`, `window-wide`, `window-bay`. Any frame color, both wall directions, open and shut doors, people walking through.
5. If a group fails part H, leave it off and say why in the changelog.

## Job 2: Picture effects for the held pieces (0 generations)

Eighteen pieces have finished pictures but stay code because the code adds something the pictures don't have yet (spec 012 part G: whole or nothing).

1. **Sway** (`moves: 'sway'`): `monstera`, `snake-plant`, `fiddle-leaf-fig`, `big-fern`, `pothos-shelf`, `hanging-plant`, `window-plants-shelf`, `cloud-mobile`, `hedge`. Add a `sway` kind to `SS.ART_FX` that moves the picture the way the code drawing moves (a gentle 1 px lean of the leaves above a fixed pot line, or a slow turn for the mobile). Set where the fixed line sits per entry in `art.json` `fx`.
2. **Steam** (`moves: 'steam'`): `stove`, `mugs`, `tea-cart`. A `steam` fx that draws the code's wisps at spots listed per view.
3. **Tick:** `wall-clock`. A `tick` fx that draws the code's hands at the face's center, so it keeps showing the real time.
4. **Twinkle:** `sun-catcher`. Use the existing twinkle fx with spots, like the Christmas tree.
5. **Part maps off by a few edge pixels:** `digital-piano`, `round-chair`, `floor-mirror`, `garden-gnome` (the comment in `pixart.js`). Fix their `.parts.png` maps so every edge pixel belongs to the part around it; the picture itself doesn't change.
6. Switch each on once its coverage passes. The Kitchen set's `kitchen-hanging-planter` borrows the hanging plant's picture, so check it switches on with it.

## Job 3: No more Coming soon

Keegan saw Coming soon in the game. These four are the ones left.

1. **The STYLE tab in the bottom tray** (`ui.js`, `modeTabs`), in the house and in the yard, still says "STYLE IS COMING SOON, Outfits come in their own part." Style is built. The tab opens Style for Sarah (`SS.openStyle(G, 'sarah')`), the same as the Guide's Style step. In the yard, leave the yard first or come back to it after, whichever keeps her place.
2. **The Ours catalog tab** puts a "Coming soon" card first (`game.js`, `items.unshift({ soon: true })`). Their real things are in now. Remove the card and its toast.
3. **Video-call Mom** on the desk (spec 006 part C table; bible, Idle life). Build it: Sarah takes out her phone (the phone pose), a small call bubble with hearts, about 20 seconds, fills fun, drains her phone battery like scrolling, and a dead phone means no call (spec 006, Always about to die). It fires the memory book moment `video-call`. Keegan's busy-or-not rules don't apply; it's hers alone.
4. **Wind down together** in Keegan's bubble (bible, Winding down; spec 006 part D). It needs the joint, the bong and the brownie, and none of them has a picture yet (the bong waits on Keegan's photo, To do). Until those pictures exist, **hide the button** instead of showing Coming soon. Leave a note in the changelog's What's left. Don't draw them in code.
5. Add a check that no screen, tab, card or bubble can show "COMING SOON" or "COMES NEXT", and remove the dead fallback toast in `G.menuPick` (`game.js`) if nothing reaches it.

## Job 4: Memory book moments that can't be earned

Four moments in `book.js` have nothing that fires them:

1. `video-call` ("Sarah calls her mom"): fixed by Job 3, item 3.
2. `wind-down` ("Winding down together"): waits for Wind down (Job 3, item 4). Leave it, and make sure the "Every moment" counts don't hold her back for it before then.
3. `ralph-vacuum` ("Ralph slowly leaves the vacuum"): the bible's cats have Ralph slowly leaving when the vacuum starts. Fire it when the vacuum chore starts and Ralph is in the room, the first time he walks off.
4. `ralph-bow` ("Ralph in his red bowtie"): fire it the first time Ralph is seen on the map wearing his bowtie.
5. Add a check that lists every moment id in `book.js` with no `SS.moment` call that can reach it. Only `wind-down` may be on the list.

## Job 5: The neighbors step aside until their pictures come

Keegan's pick (Dec 8), studio PR #504: build `specs/008-visitors-and-neighborhood.md` part D, "Neighbors wait for their pictures", and tick the bible To do line with the same name. In short:

1. **The gate.** A neighbor (Dot, Marco and Jules, Theo, Priya, and Biscuit with Priya) only knocks, gets met or gets invited to a party once their figure draws in pictures (`SS.artNeighbor` finds a picture). Today none do, so none come.
2. **Their houses.** On the street, a waiting neighbor's house stays in pictures, but tapping it says nobody's home yet. No knock, visit or redo button.
3. **Their days go to real people.** Real people whose figures draw in pictures start simple visits on day 1 instead of day 3, knocking on days 1, 2, 4 and 6, then about one every couple of days. Story start days (3, 5, 7, 9, 10, 12) stay.
4. **The first story friend** starts on day 8 without waiting for the neighbors to have met her (the "all four neighbors" wait in the code goes).
5. **Anyone else in code waits.** A real person whose figure still draws in code (`SS.artRowMissing` lists something) doesn't knock until it's in pictures. People she makes in the Creator always visit.
6. **When the neighbors' pictures switch on** (January), they start from the next day she plays, one a day in their order, Dot first, sharing the one-story-visit-a-day rule. Their stories and sets don't change. Nothing new is saved: a waiting neighbor is just not met.
7. **Moments:** the three neighbor-only moments wait; "Three friends made" and "A full house of visitors" can be earned with real people. Check the Guide and first-time tips don't point her at a neighbor.
8. **Checks:** keep a test switch so the neighbors' stories still play in the checks. Add a check that, with neighbor pictures off, no neighbor knocks, shows at a party or answers at their house, and the placeholder real people with pictures knock on days 1, 2, 4 and 6. Keegan runs `node tools/check.js --private` on the private build with his real rows; tell him what to look for.

## Job 7: Friends and family come to parties (added Dec 8)

You found that with the neighbors waiting, parties have no guests, because real people never come. That's a build gap, not a design change: spec 009 part C already says "Neighbors she has met, plus friends and family (spec 008, part D), arrive", and spec 008 says real people and story friends come to holiday parties.

1. **Who comes:** every real person she has met (knocked at least once) whose figure draws in pictures, plus any neighbor she's met once their pictures are on. Groups arrive together and their kids come with them. People she made in the Creator come too if she's met them.
2. **Too many:** if more have been met than the home and the party card's face row hold, invite the ones with the most hearts, keeping each group whole. *Claude default:* at most 8 guests at once, kids counted.
3. **Same as neighbors:** they arrive over a few minutes, mingle, chat from a holiday line pool and react to her design, each gives one small holiday gift piece, and four or more at once fires "A full house of visitors". The holiday lines for real people are private: add a dummy holiday pool to `private.example.js`, and give each real row an optional `party` pool that falls back to a general holiday pool.
4. **The Party card** only shows once she's met someone, as now.
5. **Checks:** a party with the dummy group and a dummy single person met, with neighbor pictures off: they arrive, mingle, give gifts, and the full house fires at 4. A party with nobody met shows no card.

## Job 6: Bug round

A full test pass over everything built since the Dec 1 sweep, plus rechecks. Test at **430 × 932 with a 59 px top and 34 px bottom safe area first** (Sarah's iPhone 15 Pro Max), then 375 × 667 and 320 × 480, with Bigger text off and on, in Sandbox and in Life. "Reopen" means close the page fully and open it again; also from a Home Screen install where you can. Use `?date=` and `?clock=`.

For each item: do the steps, compare with *Expected*, and mark Pass or Fail. Fix every Fail on Dev, and turn it into a check in `npm run check` where it can be checked automatically. If a fix would change a bible rule or an approved mockup, stop and ask Keegan (2 to 4 options, one marked Recommended, plus Something else).

### A. Day one and Christmas morning

1. First open on Dec 25 (`?date=2026-12-25&clock=08:00`), fresh save. *Expected:* the gift in pictures (Job 1), the ribbon by tap, A and drag, the home behind it in pictures, the note under the tree, the cats in Santa hats, the tree twinkling. Nothing flashes code while pictures load.
2. Same, opening at 11 PM on Dec 24 and waiting past midnight. *Expected:* Christmas morning arrives once, never twice.
3. First open in January (`?date=2027-01-03`). *Expected:* no Christmas dressing; the gift still opens.
4. The title in every month: the season, the cover and the holiday touch match (Job 1).

### B. Pictures and code side by side

5. Walk every screen in default mode (not `?art=all`). *Expected:* nothing changes between picture and code while it moves, turns, lights up, changes state or gets painted (part G).
6. Every catalog tab, every card: the icon, the color dots and the placed piece match. Paint and pattern each paintable part of five pieces per tab. *Expected:* the paint lands on the right part; nothing paints the fixed parts.
7. Place each piece type at all four turns and on each floor. *Expected:* pictures sit on their tiles, stand on the floor, and no picture is more than 10% bigger or smaller than its spot (the plate is the one OK'd exception).
8. Stacks and props: mugs on tables, books on shelves, pillows on sofas, a plant on a shelf. *Expected:* props sit on their spots at every turn and move with the piece.
9. Lights at 5 PM and 6 AM (`?clock=`). *Expected:* every lamp, candle and screen lights in pictures, and the glow pools still show.
10. A recolored set piece (for example the mug shelf or the plaid rug) next to the piece it copies. *Expected:* each keeps its own colors after reopening.

### C. Sarah and Keegan

11. Every pose at all four facings: stand, walk, the three sits, lying in bed (alone and sharing), the bath, eating, doomscrolling, Video-call Mom (Job 3), hug, kiss, cuddle up, play, cooking, painting, reading, the cat bowl and litter. *Expected:* pictures throughout, the outfit from Style, hair copper for Sarah, Keegan's beard, blinks, no stray code parts.
12. Change outfits in Style, go Home, reopen. *Expected:* the map, the poses and the Style card all show the new outfit, and Keegan is never in Sarah's pieces.
13. The Style cards: tap and drag every piece, check the picture icons and color dots, and spin by arrows, swipe and Select.
14. Tap targets: every small button on Style, the catalog and the Creator gets the padded 32 × 32 tap area, and a tap on a real button never goes to its neighbor.

### D. People, visitors and stories

15. Creator: make a person of every build, age and face shape. *Expected:* they draw in pictures except the looks the changelog says stay code (tattoo, birthmark, sliders, a nonbinary kid). A stand-in body is used for curvy women, broad men and nonbinary people.
16. The dummy group: knocks as one with every face on the card, the name tab shows who's talking, one gig, kids only with their group, a grown-up alone about 1 visit in 4.
17. Story start days: run days 1 to 14 with `?date=`. *Expected:* one story visit a day, the order the spec and Job 5 give, simple visitors from day 3, nobody knocking twice in a day.
18. A story set: the signature piece at visit 2, the rest at visit 4 with the thank-you, 250 coins per story gig in Life, Sandbox pays nothing.
19. The first story friend (dummy) and the Curiosity cabinet: starts on day 8 without waiting on the neighbors (Job 5).
20. A party on a holiday (Job 7): only people she's met and who are in pictures, groups with their kids, one gift each, the full house moment, at most 8 guests.

### E. Cats

21. Wandering, napping on a new piece, the stairs, nudges for each need, a knocked-over thing that can always be picked up, Ralph leaving the vacuum (Job 4), and the party hats on both birthdays. While the cats are still code, they must look the same as before the pictures came (no half-picture cat).

### F. Cooking, chores, yard and street

22. All 19 dishes by touch and by buttons, every step type, Serve, the plate on the table, and Ralph coming over. Broth and milk cartons show as pictures.
23. Every chore, the yard ground, seeds through every stage, a thirsty droop, snow rest, and the street walk to each house. *Expected:* nothing breaks; Sarah walks the street in pictures.

### G. Sound

24. Music and sounds on and off in Settings, kept after reopening; nothing plays before her first tap (iOS); sound stops when the app goes to the background and comes back after.

### H. Speed and memory on the iPhone

25. Boot time on a cold open, then a 1-hour session in Life on a full three-floor home, including a party. *Expected:* no slowdown, no growing memory, no page reload by iOS. Record boot time and memory in the changelog.
26. Leave the app for an hour and come back. *Expected:* needs and cats paused, no drop, nothing redrawn in code.

### I. Saves

27. A save from before the people switched on (Dec 7 build) and one from Dec 1 load with nothing lost: home, outfits, coins, book, stories in progress.
28. Make a backup, import it on a fresh page. *Expected:* groups, stories, sets unlocked, the book and photos all come back.
29. A full storage (fill `localStorage` near its limit). *Expected:* she's told the save didn't fit; nothing fails silently.

### J. Layout

30. Every new screen since Dec 1 at the three sizes, Bigger text on and off: the group knock card with 4 faces, the chat name tab, Style cards, the Creator's new hair rows, the Video-call bubble, the Settings card. *Expected:* nothing cut off or under the Dynamic Island or home bar.

### K. Rechecks from the Dec 1 sweep

31. Recheck its sections B (leave and come back), C (closing partway through something), D (saves) and E (getting around). Those areas changed the most since.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, at 430 × 932, 375 × 667 and 320 × 480.
- A dated `changelog.md` entry per job. For Job 6, list each Fail and its fix, anything you couldn't test (the real iPhone), and the boot time and memory numbers.
- Tick only a To do or Bugs line you finish completely, with one indented `Done <date>:` line. Leave "Six signature pieces", "New real people's figures" and "PixelLab redo" open.
- Tell Keegan in plain words what to try on the phone: the first-open gift, the new wallpapers and doors, plants swaying in pictures, the Style tab, Video-call Mom, and who knocks in the first week (family and friends, no neighbors).
- If a spec, the bible and the art disagree, or something's unclear, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else". Never change a bible or spec beyond the ticks.
