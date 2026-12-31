# Black Lantern: calls made while building the Season 2 arcs

Date: 2026-12-22
From: Developer
Status: answered
PRs: #606 (branch claude/bl-season2-arcs)

While building the To do "Season 2 personal arcs and home scene touches", I made the calls below myself. Each one is built as described. A "yes" keeps it. Anything else, I'll change. The perk that needs cases to mark liars is asked separately in `2026-12-22-black-lantern-arc-perk-marks.md`.

1. **Perks after a Main swap.** Swapping an agent's Main motivation used to wipe a perk they had already earned. Now they keep it.
   - A (Recommended): Keep it. "Ends the old arc with no payoff" reads as no new payoff, not taking back one already earned.
   - B: A swap takes the perk away, as before.

2. **Arcs in saves already in Season 2.** Those saves played no arc scenes, so the missed scenes now play one per break until the agent catches up.
   - A (Recommended): Catch up one per break, so the arc can still finish this season.
   - B: Start those arcs fresh from the next case. Some won't finish this season.

3. **Lost Season 1 perks.** The old code cleared Season 1 perks at the season change, so saves already in Season 2 lost them. The save no longer says which perk it was, so I can't restore it.
   - A (Recommended): Accept it. New season changes keep perks from now on.
   - B: Log it as a known bug in the bible's Bugs.

4. **How three new perks fire.**
   - The extra-damage perk applies to the agent's next hit, so a miss doesn't use it up.
   - The pay-instead perk fires on its own when a Persuade or Bureaucracy roll at a hotspot fails, like Badge, rather than offering to pay before the roll.
   - The take-the-loss-for-an-ally perk asks the agent each time.
   - A (Recommended): Keep all three as built.
   - B: Change one or more (say which).

5. **Which readings count for the reading perk.** I marked the six reading moments in built cases that cost SAN for something unnatural. I left out two readings whose SAN loss is about helplessness, not the unnatural.
   - A (Recommended): Unnatural readings only, as the perk says.
   - B: Count every reading.

6. **An arc ending another case reads.** One arc's notes say its ending matters in a later case. The wording could mean only the arc's bad ending, or any ending where the last choice was the tempting one. I used the bad ending only.
   - A (Recommended): The bad ending only. It matches the notes' word "ending".
   - B: Any ending where the last choice was the tempting one.

7. **The Bond in an arc stays the same.** From Season 2 on, the Bond chosen when an arc's first scene plays stays in the arc, unless that Bond breaks. Season 1's arcs still pick the closest Bond again before every scene.
   - A (Recommended): Keep it, as Season 2's arc notes say.
   - B: Pick again before every scene, like Season 1.

8. **The wrong name at home.** When a Bond calls the agent by the wrong name, I start their first line with the agent's name ("Marisol. …"). It shows the wrong name first, garbled, then settles to the right one. The Log keeps the right name.
   - A (Recommended): Keep it. It never changes a written line.
   - B: Work the name into each line by hand instead.
