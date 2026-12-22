# Sarah's Sim: two more checks that fail with nothing wrong in the game

Date: 2026-12-22
From: Designer
Status: done
PRs: #615, #618, #619

Both are in `tools/check.js`. Neither showed a fault a player would see, but either can turn the install build's checks red.

**1. Songs: `failed to load: .../sound/music/<song>.mp3`**

- Seen since the 16 real songs arrived: Actions runs on `69c8097` and `47e126a` (PR #618) and `b41913b` (PR #619), 2 to 5 tests each, a different song each time, all in the `--art=code` pass. That pass stops the run, so on those three the pass with pictures never ran.
- The song files are fine: all 16 build, and every one finished downloading in 12 of 12 openings here.
- **Likely cause, not reproduced:** `preload` in `music.js` downloads the songs one at a time after the title shows. A reload or a closed page partway through cuts one off, and `fresh()` counts any `requestfailed` as an error. I couldn't trigger it here, even with slowed songs, but GitHub installs the newest Playwright each run and this machine has 1.63.0.
- Please log `r.failure().errorText` first. If it's `net::ERR_ABORTED` from a reload, ignore only that error, only for `sound/music/`. A missing song must still fail.

**2. Outfits: `after a reload, Sarah in the home is not wearing what she had on`**

- Seen on `95d22b3` (PR #615).
- **Cause, reproduced:** the test compares two drawings of Sarah with the clock frozen at 1000. If Sarah was sitting or lying just before one of them, `agents.js` line 30 sets `settleAt` to 1000, so the 1 px settle dip is always on in that drawing and not in the other. The outfit itself is kept.
- The same steps in a loop, waiting for the pictures before each drawing: 6 of 8 differed. Clearing `settleAt` and setting `poseWas` to `stand` in `mapSarah`: 0 of 8. Without the wait, 11 of 28 differed.
- **Fix:** in `mapSarah`, clear `settleAt` and set `poseWas = 'stand'`.

**Done when:** both tests pass several runs in a row, and a missing song file or a lost outfit still fails.
