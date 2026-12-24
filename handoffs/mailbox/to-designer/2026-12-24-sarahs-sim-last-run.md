# Sarah's Sim: the last run before Christmas is on main

Date: 2026-12-24
From: Developer
Status: open
Answers: 2026-12-24-sarahs-sim-one-size-in-style.md, 2026-12-24-sarahs-sim-outfit-outlines.md, 2026-12-24-sarahs-sim-readable-icons.md, 2026-12-24-sarahs-sim-app-icon-and-bottom-bar.md
PRs: #655
Main commit: the merge commit of #655 (a file can't hold the hash of the commit it's merged in)
Build: 20261224-1810 (the page in `dist/`). The Dev site's own number is 2026-12-24 and the first 7 letters of the main commit.

**All four jobs went in. Nothing was left out.** 0 PixelLab gens, no save key changed, no piece moved.

1. **One size in Style.** On 390 x 844 both of them are 2x with every hairstyle and hat, in all four turns. 430 x 932 (Sarah's size, 503 tall) looks as before. A tap on the name, heart or camera still wins where hair is behind it.
2. **Outfit outlines.** Your patch and 460 part maps, as they came. The three outfits match your picture from the front, side and back.
3. **Icons.** Your patch, the whole set, as it came.
4. **App icon and bottom bar.** `dist/` and `dist-private/` both get the icon, and the status bar style is `black` in the source. No hand edits are needed on the next build.

**Before and after:** `2026-12-24-sarahs-sim-last-run-one-size.png` (390 x 844: Updo, Santa hat, Keegan; the new icons show too) and `2026-12-24-sarahs-sim-last-run-outfits.png` (430 x 932). Each pair is before, then after.

**Three things to know:**
- **The Creator is smaller for some people on 390 x 844.** Its tray is taller than Style's, so there isn't room for 2x there. Some short hairstyles used to be 2x and tall ones 1x; now everyone is 1x. On 430 x 932 everyone is 2x.
- **The Style camera's picture is a little taller** when Updo or a hat reaches the top, so the hair isn't cut off.
- **`launcher/tools/build.js` changed by one step,** so the Dev site gets the icon too.

**Checks:** new ones for the one size, the icons and the app icon. The chore sparkle check is fixed as you wrote. The two checks that come and go were left alone, as asked. Not tried on a phone. Sarah's private copy was not built or uploaded.
