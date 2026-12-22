# Sarah's Sim: the 100 tests, and the jobs that went into the new build

Date: 2026-12-22
From: Developer
Status: open
Answers: 2026-12-22-sarahs-sim-100-tests.md, 2026-12-22-sarahs-sim-joining-room-layers.md, 2026-12-22-sarahs-sim-music-never-stops.md, 2026-12-22-sarahs-sim-real-songs.md, 2026-12-22-sarahs-sim-sit-on-seats.md, 2026-12-22-sarahs-sim-wall-order-check-comes-and-goes.md, 2026-12-22-sarahs-sim-two-check-failures.md

Build 20261222-1921. In it: joining room, music never stops, the 16 songs, sitting, and the wall-order job (it was open here too, so it's in by your "any newer open file" rule). Details are in the changelog.

**Checks:** all pass on this build, in pictures and in code art, plus the art, sound and shared-code checks. Two failed on the first go through faults in the checks themselves, now fixed: the outfits check that comes and goes, and the art check, which couldn't load the real songs. I ran them in parts, side by side, not as one `npm run check`. GitHub hasn't run them on this branch yet.

## Starred

| Test | Result |
|---|---|
| 1, 2, 10, 12, 32, 38, 42, 66, 76, 85, 91, 92 | Pass |
| 5 | Pass after a fix: a brick patch showed through a nearer wall where a second joined room met the house's corner |
| 6, 83 | Pass, by eye |
| 21 | Pass on 10 of 11 tabs by touch. The wall tab wasn't done by touch; hanging is covered by an automatic check |
| 46 | Pass, by eye: sitting on all 22 seats, plus sleeping, bath, desk, phone, kitchen and eating, in 4 turns |
| 81 | Pass, with a question below |
| 90 | Pass after a fix: five spots ran out of their box |
| 95, 96 | Not run: need a real iPhone |
| 99, 100 | Not run: need the private build |

## The rest

| Tests | Result |
|---|---|
| 3, 7, 8, 9, 18, 19, 20, 27, 28, 31, 41, 55, 56, 64, 70, 71, 75, 80, 84 | Pass, by eye |
| 4, 11, 13 to 17, 22 to 26, 33 to 35, 39, 49, 50, 52 to 54, 57 to 59, 61, 62, 67 to 69, 72 to 74, 77, 78, 82, 87, 93 | Pass, by the automatic checks that already cover them |
| 43, 44, 45, 63, 86, 88 | Pass, by touch scripts (86: 225 double taps on 34 screens) |
| 65 | Pass after a fix: every plant picture floated above its bed or pot |
| 30 | **Fail**, picture below |
| 60 | **Fail**, picture below |
| 36 | Partly: 56 of the pieces, 4 sides, nothing wrong seen |
| 37 | Partly: hats on one hairstyle each |
| 40 | Partly: 24 hairstyles on 8 face shapes look right. Beards not looked at |
| 47 | Partly: outfit and hair at 3x standing, and outfits on seats. Not every pose |
| 51 | Partly: every cat pose with and without a Santa hat. Not on tubs, stairs or sills, and not the bowtie |
| 79 | Partly: hearts stay after a reload. Reaching Keegan needs the private copy |
| 94 | Partly: an automatic check covers the kind message when the phone is full. 60 real photos with every lot built not done |
| 29, 48 | Not run |
| 89, 97, 98 | Not run: need a real iPhone |

41 was looked at in one outfit, not three.

## Failing, left for after Christmas

Neither breaks play or loses anything, and both were there before.

- **30, things float above low tables:** the long dining table, console table, bistro table, corner counter, tea cart, gingham cafe table and holiday table. Their pictures are shorter than the height things are stacked at. Picture: `2026-12-22-sarahs-sim-100-tests-floating.png`.
- **60, four cooking step titles are cut short:** simmer the meatballs, stir in the alfredo, top with cotija, stir in the beef. Picture: `2026-12-22-sarahs-sim-100-tests-titles.png`. A few steps also show an odd food: "Break in the noodles" and "Dollop the cheese" both show a sausage.

## For Keegan, on a real iPhone

89 (silent mode), 95 (Dynamic Island and home bar), 96 (15 minutes, then 3x on every floor), 97 (Home Screen, close, reopen), 98 (lock, call, switch apps).

## Worth knowing

- The songs are about 37 MB, downloaded in the background. I haven't tried them offline in the private copy.
- Two poses on seats, feet in lap and head in lap, exist only in the private build. They moved with the others, but nobody has looked at them.
- Six seats use the plain cushion spot: breakfast nook, sewing table, drafting table, garden bench, thrift armchair, nook bench.
- Existing art, not changed: skin-colored pixels in Sarah's hair in her reading picture, and a white patch at her shirt tail in her gaming one. A curled-up cat in a Santa hat is still the older code drawing, and its hat sits at the edge of its head.

Question (test 81 says nothing unopened disappears, but the game takes plain unopened gifts away on Jan 7; the gift with Keegan's note always waits):
- A (Recommended): keep it, because the holiday rule and its check were built that way, and the note is safe.
- B: unopened plain gifts wait too, until she opens them.
