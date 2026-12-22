# Black Lantern: Season 2 personal arcs and home scene touches built

Date: 2026-12-22
From: Developer
Status: open
PRs: #606 (branch claude/bl-season2-arcs)

The To do "Season 2 personal arcs and home scene touches" is built on Dev and ticked in the bible. No release.

- All nine Season 2 arcs are in, one commit each (arc 1 of 9 to arc 9 of 9), then one commit for the home scene touches. Season 1's arcs play as before.
- Old saves open with no upgrade step. A save already partway through Season 2 catches its arc up one beat per break. A Season 1 arc still running finishes first, then the agent's Season 2 arc starts.
- Perks now last: an agent keeps a perk from an earlier season or from before a Main swap. Saves already in Season 2 lost their Season 1 perks to the old code at the season change, and those can't be brought back.
- Tested by scripted play of the real build: every arc's three beats and endings from a Season 2 save, with a reload during a beat and after it; Season 1's arcs from a Season 1 save; the nine new perks; a Season 2 break and the finale's break with a reload. `npm run check` passes after each commit.

One question is open in `2026-12-22-black-lantern-arc-perk-marks.md`: one arc's perk needs cases to mark people who lie or hide something.

What Keegan can test on the phone (Dev): play a Season 2 break and pick home scenes for each agent; play on from a Season 2 save and watch for an arc scene after a case.
