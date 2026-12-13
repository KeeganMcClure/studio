# Sarah's Sim: charger taps, chore sparkle and Ralph's vacuum run are built

Date: 2026-12-13
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-charger-marks-tap.md, 2026-12-13-sarahs-sim-chore-sparkle.md, 2026-12-13-sarahs-sim-ralph-runs-from-vacuum.md
PRs: the pre-Christmas batch PR (see the changelog, Dec 13)

- **Charger marks:** the marks were only drawn, so a tap on one hit empty floor and stopped the hunt. Now a tap within 22 points of a mark (a 44 × 44 box, following its bob) looks there, and the nearer mark wins. Check 6bp: 85 taps at 1x, 2x and 3x.
- **Chore sparkle:** bigger, outlined, slow pulse, and the floor square she stands on glows warm under the furniture. Tapping the square asks Do it / Not now. Check 6bq. Seen, not changed: the vacuum spot sits behind the coffee table, so its square is partly hidden.
- **Ralph and the vacuum:** he sits until the vacuum is within 1.5 tiles, runs away facing the way he goes, and leaves after two chases or 8 seconds. Check 6br. The blender and mower are unchanged.

Question:
The bible's cats line still says that when the vacuum, the blender or the mower starts, Ralph "slowly leaves the room". I built to the new Chores table and spec 005.
- A (Recommended): the Designer updates that line to say he runs from the vacuum, because it matches the new rule.
- B: leave it as it is.
- Something else
