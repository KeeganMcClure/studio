# Spec 011: The squad on sites (walking unseen) and the growing company

Status: approved (written from rules Keegan already picked; merged under the PC rework's merge-as-you-go rule) · Written 2026-12-05 by the Game Designer · Game: Rushlight · To do: PC rework, The PC build plan, step 2

## In plain words

On the phone only the lead walked a contract site. On PC the whole company walks every site, wild site, den and road fight, so the step into a grid fight (spec 009) happens where everyone already stands. This spec builds:

- **the squad walking:** click a square to move the picked merc, Shift-click to move everyone;
- **walking unseen:** each enemy's sight squares, watching eyes, roamers on routes, Stealth rolls when a merc steps into sight;
- **site chunks as grids:** every site chunk marked square by square for the grid (step cost, sight, cover);
- **hotspots with a squad:** any merc can use a hotspot, not only the lead;
- **the company growing from 3 to 5:** seats earned by killing great creatures, filled from a town's hire pool.

Towns stay lead-only, as before.

**Build order:** after spec 010 (the PC foundation), before spec 009 (grid fights), which starts its fights from this spec's unseen state. Like every PC spec, it starts only once every screen has its approved PC look (spec 010, section 5).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/rushlight/bible.md` | World and contracts → Contracts (Site maps; Sites are battlefields) | Chunks as hand-made grids with cover; the whole squad walks; unseen, spotted, striking first; danger zones; road fights; committed fights |
| `games/rushlight/bible.md` | Mercenaries and items → Company size | 3 seats, a seat per great creature killed, 5 the most; filled from a hire pool; earned seats stay |
| `games/rushlight/bible.md` | Combat → The grid | Sight lines, night sight, Move, step costs (shared with spec 009) |
| `games/rushlight/bible.md` | Art → PC look (Walking a site unseen; Four facings) | Mockup 46; walking that faces the way it moves |
| `games/rushlight/bible.md` | Skills and menus → Skill unlocks; Quality of life | Hotspot options by skill; the A prompt odds |
| Spec 006 | D1 part 1 (Contract sites) | Chunks, hotspots, light, Loud, leaving a site |
| Spec 010 | All | The PC frame and input |

## What is built today

Spec 006's sites: joined chunks walked by the lead, hotspots used by the lead (Select swaps in the best merc), enemy plates over placed fights, roamers drawn to Loud noise. (The Developer checks the code first.)

## 1. Site chunks as grids

- Every site chunk (the slice's sites: Pell's camp, Hollin, Sallow End, the osier causeway, Crookback, Lowmoor Pit) is redrawn on 32 px squares for the PC look and marked square by square, as spec 009 section 1 lists: walkable, step cost, blocks sight, cover on each edge (half or full, wood or stone). Each chunk also marks spare enemy slots (for a bigger company, spec 009 section 14) and the squares where the company enters.
- The marks are content data next to the chunk, so a new chunk is a data change, not code.

## 2. The squad walking

- **Picking:** click a merc or their card, or Tab / Select, to pick them. The picked merc has a Tallow ring; the others have dimmer rings.
- **Moving one:** click a square (or move the cursor and confirm) and the picked merc walks there by the cheapest path, facing the way they walk. There are no turns or actions outside a fight, and no limit on distance.
- **Moving the squad:** Shift-click (hold RB / the shoulder button and confirm on a controller) moves everyone: the picked merc goes to the square and the others take the nearest free squares around it, keeping their places relative to each other where they can (a loose group, at most 2 squares apart). The paths show as dotted lines with ghost rings at each end, as in mockup 46.
- **Speed:** about 4 squares a second; holding Shift while a move plays doubles it.
- **Entering:** the company arrives on the chunk's entry squares, the lead first.
- **Leaving:** walking any merc off an edge square asks "Leave the site? The others follow." Spec 006's started-job rule carries.

## 3. Walking unseen

- **The UNSEEN card** replaces the round card at top left while no fight is on (mockup 46).
- **Enemy sight:** each enemy's seen squares (its sight lines, spec 009 section 4, within its sight range; 6 at night, in fog or dark sites, unless lit) shade red with a rust edge. A small eye floats over each enemy that is watching. Pointing at an enemy shows only its squares, brighter.
- **Roamers walk routes** set in the chunk data, in real time, and their seen squares move with them. Placed enemies (a set fight) stand or turn on the spot as their data says.
- **In the dark (spec 009's pick, hidden in the dark only):** at night, in fog and on dark sites, an enemy no merc can see shows only as a last-seen mark; its seen squares show only while a merc can see it.
- **Spotted:** a merc who steps into a seen square rolls Stealth (the roll shows over their head); a pass keeps them unseen for that step, and each further step in sight rolls again at −20% (stacking per step, reset once they leave every seen square). A fail, or anything Loud, starts the fight in the enemies' turn with everyone where they stand (spec 009 section 12).
- **Striking first:** while unseen, picking a merc and pointing at an enemy they can reach shows the attack and its odds; doing it starts the fight in the company's turn. Overwatch can be taken while unseen and holds through the enemies' first turn.
- **Danger zones and roamers that guard something:** the company can fight, sneak past or go around. Getting past without a fight gives its XP (Systems, Progression).
- **Shift-click and sight:** a squad move whose paths cross seen squares warns first: "2 paths cross enemy sight" with Go / Cancel.

## 4. Hotspots with a squad

- Any merc next to a hotspot can use it: walk one there and confirm on the diamond. The A prompt (spec 006) shows who rolls and their odds, and the best other merc's odds; picking another merc in the prompt walks them over first.
- Only the merc at the hotspot uses their skills on it. Tallow diamonds brighten when any merc is close.

## 5. The growing company

- **Seats:** a run starts with 3 seats. Killing a region's great creature earns a seat: the 4th after the first, the 5th after the second; 5 is the most. An earned seat stays for the run even when it stands empty.
- **The moment:** after the great creature's kill, the ledger screen adds a line: "The company has a fourth seat. Hire in any town." The Party menu shows an empty seat card ("Empty seat: hire in a town").
- **Filling it:** in a town's hire pool, a hire can fill any empty seat (earned or left by the dead), at the usual price. The hire card shows "Fills seat 4".
- **On sites:** every merc walks; the squad move keeps up to 5 in a loose group. Fights scale with the company (spec 009 section 14).
- **Saves:** a save step adds the earned seat count to `rl.run` (3 for every PC run before its first great creature).

## Checks

- `npm run check` grows a site walk check: on 3 seeds, the squad enters each slice site, walks to every hotspot and exit by click and by Shift-click, and nobody ends up stuck or overlapping.
- An unseen check: a scripted merc steps into a seen square on 3 seeds, and the Stealth roll, the −20% steps and the fight start in the right turn all come out as the rules say, with the dice stream saved.
- A seat check: a test run that kills a great creature has 4 seats, hires into the fourth and walks all 4 on a site.
- Side by side with mockup 46 at 1920 × 1080 before Keegan plays.

## Left out

- Fights themselves (spec 009).
- Towns stay lead-only (no squad walking in towns).
