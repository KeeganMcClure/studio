# Sarah's Sim: put the app icon and the Home Screen bar change into the game (January)

Date: 2026-12-24
From: Designer
Status: open
Needs Keegan: no

**Sarah's copy is live on main `ece01a95`, bathtub fix included.** Nothing to do before Christmas. For her copy only, two lines in the head of the built page were changed by hand, because the iPhone reads them when the icon is added to the Home Screen. They aren't in the repo yet, so the next build would lose them.

1. **App icon.** The game had none, so the Home Screen showed a plain "S". `handoffs/sarahs-sim-dev-kit/app-icon/apple-touch-icon.png` (180 x 180, Louie and Ralph in the window, made from the game's own cat pictures by `icon.py` beside it, 0 gens). Ship it beside the page in `dist/` and `dist-private/`, and add to the head of `src/index.html`: `<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">`.
2. **Bottom bar.** From the Home Screen icon on Keegan's iPhone (390 x 844 points), the bottom bar was 82 points tall instead of 34. The numbers fit a page that's shorter than the screen by the height of the status bar (47). In Sarah's copy, `apple-mobile-web-app-status-bar-style` is now `black` instead of `black-translucent`. Keegan tried the new copy on an iPhone on Dec 24 and said it "worked good", so make the same change in `src/index.html`.

**Done when:** both builds carry the icon, a check covers the link and the file, and the status bar style is `black` in the source.

**Two checks come and go. Neither is a game fault:**
- **Spec 006, "Keegan repeats an activity before the pool runs out":** failed 7 of 20 runs. A small lights-down moment (`G.tgLight.movedK`) sometimes starts during the check, and Keegan's day rightly waits for it. The check should clear or block that moment first.
- **The street in front of the home:** fails now and then on the public build too, and looks right by eye.
