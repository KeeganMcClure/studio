# Spec 009: Grid combat (PC)

Status: approved (Keegan's picks Dec 5, 2026; merged under the PC rework's merge-as-you-go rule) · Written 2026-12-05 by the Game Designer · Game: Rushlight · To do: PC rework, Grid combat spec, with its mockups

## In plain words

On the phone, Rushlight's fights were Black Lantern's battle screen: a line of foes, a menu, turns in DEX order. On PC they become squad tactics on a grid, in the spirit of XCOM. This spec turns the bible's grid rules into a build:

- **the field:** a fight plays on the map where it starts (a contract site, a wild site, the den, or a stretch of road), made of 32 px squares that know what blocks a step, what blocks sight and what gives cover;
- **turns:** the company's turn, then the enemies'; each merc has 2 actions;
- **moving, sight, range, cover, flanking, Overwatch and areas**, all on the squares;
- **enemies that move and pick targets** by the bible's rules;
- **the step from walking unseen into a fight**, and road fights on a grid built from the spot;
- **the screen:** the approved grid fight HUD (mockup 45), its keys, mouse and controller.

Every number already in the bible's Combat and Carried rules (hit chances, dice, armor, statuses, breaking, yielding, Downed, SAN) stays. This spec only says how they play on squares.

**Build order.** This builds after the PC foundation (the canvas, input, sprites and site walking from the PC build plan, the next To do item), because it needs the PC screen and the squad walking on sites. It is built in two halves, each with its own pull request and changelog entry: **009A** the grid, turns, moving, sight, attacks and the HUD, proved on Pell's camp (the approved mockup's site); **009B** enemy movement, Overwatch, areas, battle moves on the grid, unseen-to-fight, road fights and the tuning check.

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/rushlight/bible.md` | Combat → The grid | Every grid rule: field, turns, actions, moving, sight, range, cover, flanking, breaking cover, Overwatch, areas, battle moves, targeting, Downed, Flee, close-ups, company size, fight length |
| `games/rushlight/bible.md` | Combat (the rest) | Enemy levels, kinds, breaking, yielding, numbers, quirks, builds, Folk cards, contract targets, weapons, armor, wear, battle moves |
| `games/rushlight/bible.md` | World and contracts → Contracts (Site maps; Sites are battlefields) | Chunks as hand-made grids with cover; whole squad walking; unseen, spotted, striking first; road fights; committed fights |
| `games/rushlight/bible.md` | Mercenaries and items → Company size; Item list | 3 to 5 mercs; every weapon's dice, range and extras |
| `games/rushlight/bible.md` | Carried rules → Combat; Statuses; Sanity; Lasting injuries | Hit chances, the Fight floor, crits and fumbles, statuses, SAN, injuries |
| `games/rushlight/bible.md` | Art → PC look (On the grid; HUD; Walking a site unseen; Close-ups) | How the fight looks; mockups 45 and 46 |
| `games/rushlight/bible.md` | Tech → Screen and controls; Saving | Rushlight's keys; autosaves; save versions |
| `studio-bible/pc-games.md` | Controls; Screen | The studio's mouse, key and controller table; 640 × 360 canvas |
| Specs 002 and 006 | Battle frame, dice; contract sites and battle with Rushlight's numbers | The rules this moves onto squares |

## What is built today

The phone slice (specs 002–008): fights on Black Lantern's battle screen with Rushlight's numbers, contract sites built from chunks walked by the lead alone, and `rl.run` at its last phone version. The PC foundation (next To do item) moves the game to the 640 × 360 canvas, PC input and the squad walking on sites. (Written before those builds; the Developer checks the code first.)

## 009A: the grid, turns and attacks

### 1. The field

- **Squares.** Every site chunk is a grid of 32 px squares, hand-made, with each square marked: walkable or not; step cost (1, or 2 for mud, water and brush); blocks sight or not (walls, trunks, clamps, anything tall); and cover on each of its four edges (none, half or full), plus whether that cover is wood or stone. The chunk editor or data format is the Developer's choice; the marks are data, not code.
- **The fight is the map.** A fight starts where everyone stands on the site map, with no cut to another screen. The whole joined site is the field; the camera pans over it.
- **Committed fights** (a contract target, the den) mark no exits. Roamer fights mark every map edge the company came in by as exit squares, shaded at the edge.
- **No height.** Squares are flat; nothing is higher than anything else. (The bible has no height rules; a later spec can add them.)

### 2. Turns

- **Who goes first:** the side with the highest DEX among its fighters; ties to the company. On guard means the enemies never go first; Ambushed means they always do (unless a mouse's Light sleeper). A unseen company that strikes first goes first (section 12).
- **The company's turn:** pick any merc (click them, click their card, or Tab / Select to cycle) and act. Switch between mercs freely, even between one merc's two actions. A merc who has spent both actions, or used an action that ends the turn, greys out.
- **Two actions:** as the bible sets. Moving is one action. Fight, any WP skill, Defend and Overwatch end the merc's turn even as the first action. Using an item, swapping a weapon, Reload and planting a pavise take one action and don't end it. Steadying costs nothing.
- **Ending the turn:** the turn ends by itself once every merc is spent. **End turn** (button, key Backspace, controller Y) ends it early; if any merc still has actions, a small box asks "End the turn? 2 mercs can still act" (Yes / No), skipped if Settings turns it off.
- **The enemies' turn:** each enemy acts in DEX order, highest first; the camera follows each one. Holding confirm (or clicking) speeds the enemies' turn to 3× (Fast battles carries).
- **A round** is both turns; the top-left card counts rounds. Statuses that tick "each round" tick at the start of the company's turn.

### 3. Moving

- **Move:** 5 squares, 6 at DEX 13 or more, 1 less in plate. Statuses that slow (Exhausted, a lasting injury) take their Carried rules effect off Move.
- **Reach shown when a merc is picked:** squares one move away outlined in Tallow; squares a run away (two moves) outlined in a dimmer Tallow dash. Pointing at a square draws the path and shows "1 action" or "2 actions (run)".
- **Paths:** the cheapest path by step cost. A diagonal step counts as one square but never cuts the corner of anything that blocks a step. Mercs pass through each other but never through an enemy, and never end on an occupied square.
- **Moving into sight or a trap** stops the move on that square when it reveals an enemy for the first time (section 4), triggers an enemy's Overwatch, or springs a trap; the unspent squares are lost, and the action counts.
- **Carrying a Downed comrade:** a merc next to them uses Carry (one action) to pick them up; Move is halved (rounded down) while carrying; Drop is free.
- **Undo (Keegan's pick, Dec 5, 2026: until something happens):** Undo (button, key Z, controller X) takes back the picked merc's last move and gives back its action, as long as the move revealed no enemy, set off no Overwatch or trap, rolled nothing (no Stealth roll, no hidden check), and the merc hasn't acted since. Once any of those happens the move is final, and the Undo button greys out. Only moves undo; nothing that rolls dice ever does.

### 4. Sight

- **Line of sight:** a fighter sees a square if a straight line from its square's center to that square's center crosses nothing that blocks sight. People don't block. A line that runs exactly along a corner counts as clear (the generous rule, so shots never feel cheated).
- **Night, fog and dark sites** cut sight to 6 squares, except inside light: a Rushlight bundle, a lantern, a torch or a fire lights the squares its item line says.
- **What you see of enemies (Keegan's pick, Dec 5, 2026: hidden in the dark only):** by day every enemy on the field shows all fight long. At night, in fog and on dark sites, an enemy no merc can see hides: it leaves a faint last-seen mark (its outline in Ash on the square where a merc last saw it, with the round it was seen) until a merc sees it again or sees that square empty. Hidden enemies still move and act; an attack from a hidden enemy shows where it came from for that moment. Light changes this square by square: an enemy standing in a lit square shows to any merc with a clear line to it, at any distance.
- **Hover on a hidden mark** says "Last seen here, round 3".

### 5. Attacks

- **Targets:** a melee weapon reaches the 8 squares around (halberd and spear a second square in a straight line); a ranged or thrown weapon reaches any seen enemy within range, and up to twice range as a long shot at −20%. Pointing at a target shows the dotted aim line, the % tag above it and the hit card.
- **Hit chance** = the Carried rules chance (skill, the Fight floor of 30%, statuses, Defend, Exposed) plus the grid: target in half cover −20%, full cover −40%, long shot −20%, Overwatch shot −10%. Cover only counts if the attack comes from the side the cover faces (section 6). Melee ignores cover. The hit card lists every line that changed the chance, so nothing is hidden (Odds when targeting carries).
- **Damage:** the weapon's dice and extras from the Item list, armor, crits through armor, wear, Loud, Reload, and the crossbow's can't-fire-twice, all as the bible says. A flanking shot or blow (section 6) adds +1 damage.
- **After the roll:** the hit or miss plays on the grid (the attack frames, a hit flinch, a fall). A crit, a kill, Through the eye or Haymaker then cuts to its close-up still (section 15).

### 6. Cover and flanking

- **Which side:** cover sits on a square's edge. A fighter on that square has the cover against attacks whose line from the attacker's square center enters through that edge's side (the attacker is on the far side of the cover's line). A fighter against two covered edges (a corner) takes the better against each attacker.
- **Shields on the map:** while a merc is picked, the squares they can reach show a small shield on each covered edge (one bar half, two bars full), as in mockup 45. Pointing at a square shows its shields bigger.
- **Flanked:** an attack that comes from a side none of the target's cover faces ignores it and adds +1 damage. The % tag shows a small FLANK mark.
- **Breaking cover:** as the bible sets. A hand cannon shot smashes the half cover its target hides behind, hit or miss. Wooden full cover (doors, fences) drops to half when a hand cannon or a Powder pot hits it. Contract targets and great creatures smash wooden cover they strike through or walk into. Stone never breaks. Smashed cover shows as rubble or splinters and its square's marks change for the rest of the fight (and stay on the site after it).

### 7. The screen

- **Layout:** mockup 45. Top left: the round, whose turn, the picked merc's actions left. Top right: the place card. Bottom: the picked merc's card, the action bar (Shoot or Fight, Skills, Items, Guard, Overwatch, numbered 1 to 5), up to 4 small cards for the other mercs, the key help line. The hit card above the bottom right while aiming.
- **Rings, shadows, health bars** over every fighter; foes show no numbers until Identified.
- **Hover** tells: pointing at a fighter shows their card (level, threat skulls, kind, quirk, statuses); at a square, its step cost, cover and whether it's seen by an enemy.
- **Turn banner:** "YOUR TURN" / "THEIR TURN" slides across the top for about a second at each change.

### 8. Controls

The studio table (`studio-bible/pc-games.md`) holds; these are the fight's own keys. Every key can be rebound in Settings.

| Job | Mouse | Keyboard | Controller |
| --- | --- | --- | --- |
| Pick a merc | Click the merc or their card | Tab (next), Shift+Tab (previous) | Select (View) |
| Move | Click a reachable square | Arrows / WASD move the cursor, Enter confirms | Left stick moves the cursor, A confirms |
| Choose an action | Click its button | 1 to 5 | A on the button; RB / LB step along the bar |
| Pick a target | Click the enemy | Q / E cycle targets in range, Enter confirms | LB / RB cycle, A confirms |
| Back out | Right click | Esc | B |
| End turn | End turn button | Backspace | Y |
| Undo a move | Undo button | Z | X |
| Pan the camera | Drag with the middle button, or the screen edge | Arrows / WASD when no cursor is out | Right stick |
| Center on the picked merc | Double-click their card | F | Click the right stick |
| Speed up the enemies' turn | Hold left click | Hold Enter or Space | Hold A |

### 9. Saving

- **Autosave** at the start of every turn (both sides) and after every merc action, with the dice position, so quitting mid-turn loses nothing and reopening rerolls nothing. Deaths stick.
- **Save version:** the PC build's save steps (Tech, Saving) gain one step that adds the fight state to `rl.run`: the field's changed squares (smashed cover, rubble), every fighter's square, facing, actions left, Overwatch and statuses, whose turn and the round. A save from before this step simply has no fight in progress.

## 009B: enemies, Overwatch, areas and the rest

### 10. Enemies move and choose

- **Target:** the best target it can see: a merc out of cover or flanked first, then whoever hurt it last, then the nearest. Beasts and the unnatural go for the nearest. Draw fire and Vanish force it. A card can say otherwise (Maneater, Old).
- **Where it moves,** by its card's role:
  - **Ranged folk:** move to the reachable square that gives the best cover against the mercs that can see it while keeping its target in range; shoot if it can. A crossbowman who can't fire this turn moves to cover instead.
  - **Melee folk:** close on the target by the cheapest path, preferring squares with cover on the way; strike if next to them.
  - **Beasts and the unnatural:** take the shortest path to the nearest merc and attack. Big beasts (2 to 4 squares) need room for their whole body.
  - **Breaking folk** who yield stop; Beasts that break run for the nearest edge and leave.
  - **Contract targets and great creatures** follow their card; area attacks mark their squares at the end of the creature's turn and strike at the start of its next, so the company can step out.
- **Two actions for enemies** too: move then attack, or move twice (run), or attack once; the same moves end its turn as for mercs.
- **Pacing:** each enemy's move and attack play with the camera on it; the enemies' whole turn should take about 1 to 2 seconds per enemy at normal speed.

### 11. Overwatch

- **Taking it:** Guard → Overwatch (or key 5) ends the merc's turn and shows an eye over their head and their watched squares (their sight within range) shaded faintly.
- **Firing:** in the enemies' turn, the first enemy that moves into or through a watched square draws one shot at −10%; the enemy's move stops there if the shot Downs, kills or breaks it. A melee Overwatch strikes the first enemy that steps next to the merc. Overwatch then ends.
- **Counts as the shot:** an Overwatch shot is the crossbow's shot for the turn; a hand cannon needs Reload after it.
- **Enemy Overwatch:** a folk card that says so can Overwatch; its watched squares show in rust while a merc is picked.

### 12. From unseen to a fight

The bible's Sites are battlefields rules, on the squares:

- **Unseen:** each enemy's sight squares shaded red with a rust edge, an eye over watching heads, roamers walking their routes in real time (mockup 46). The top-left card reads UNSEEN.
- **Spotted:** each step a merc takes into a seen square rolls Stealth; a pass keeps them unseen for that step, each further step in sight rolls again at −20%. A fail, or anything Loud, starts the fight in the enemies' turn, with every fighter where they stand.
- **Striking first:** while unseen, any merc can open with an attack or a skill; the fight starts in the company's turn with that merc's action spent. Mercs can take Overwatch while unseen and keep it through the enemies' first turn.
- **Walking while unseen** has no turns and no actions; the squad moves by click and Shift-click as the PC foundation builds it.

### 13. Road fights

- **A grid from the spot:** road events, night attacks and roamers on roads play on a field joined from road chunks, the same way sites join room chunks. A road chunk set per region terrain (the Withy March's first: a straight lane, a bend, a ford, a hollow way between banks, a felled tree, a crossroads with a gibbet), each about 20 × 12 squares, with hedges, verges, carts and trees as hand-placed cover. The road event picks the middle chunk; the seed picks one each side.
- **Starting places:** Ambushed puts the company bunched in the middle of the road and the enemies in cover on both sides; On guard or Light sleeper puts the company spread along the road and the enemies at the field's ends; a roamer met on the road starts at its own end, seen or unseen by the site rules.
- **Exits:** both road ends are exits for a roamer fight.

### 14. Battle moves, areas and company size

- **Battle moves on the grid:** as the bible lists (Shove 1 square, 2 on a crit, into fire, water or a pit for 1d4; Tackle and Grapple next to the enemy; Draw fire on every enemy that sees the merc; Triage within 2 squares; Revive, Patch up and Treat next to the one they help; Show the seal, Intimidate, Cow, Calm, Bind and Speak its name within 6 squares and in sight).
- **Areas:** Volley, the Powder pot and the Thunder pot hit every enemy in a 3 × 3 area within range; aiming one shows the 3 × 3 under the cursor and marks every fighter inside it (mercs too, in rust, if the area can hit them). The Smoke pot's 3 × 3 cloud blocks sight until the company's next turn.
- **Company size:** each merc over 3 adds one ordinary enemy to roamer and set fights (placed by the chunk's spare enemy slots) and 20% more HP to a contract target or great creature.

### 15. Close-ups

- **When:** a crit, a kill, Through the eye, Haymaker, the great creature's first appearance and a merc snapping at 0 SAN cut to the moment's still frame for about a second, then back to the grid. Any button skips. Settings → Close-ups on or off.
- **The stills** are art, still being designed (Art, PC look, Close-ups). Until each is approved, the build shows a plain placeholder card in the same frame (the moment's word, the roll line), so the timing can be played.

### 16. The tuning check

- Before 009B ships, the Developer runs Pell's fight and the man-at-arms, crossbow pair and zealot cards against the mid-level company template, on the grid, at company sizes 3, 4 and 5, 20 seeded fights each, with simple scripted play (mercs take cover and shoot the nearest; one takes Overwatch). Report the rounds each fight took, mercs Downed and fights lost, against the bible's fight lengths (roamers 2–3 rounds, set fights 3–5, contract targets 8–12). Numbers out of line go to Keegan as a question, not a change.

## Checks

- `npm run check` grows a grid fight check: 3 seeds each start a fight on Pell's camp, both sides play by script to the end, with no errors and no stuck turns; a save and reload mid-turn keeps every square, action and dice position.
- Unit checks for paths (corner cutting, step costs, passing through allies), line of sight (corners, people not blocking, the 6-square dark limit) and cover sides (a shot from each of the 8 directions at a fighter behind half and full cover).
- Side by side with mockups 45 and 46 at 1920 × 1080 before Keegan plays (`studio-bible/pc-games.md`, Playtests).
- Keegan plays one fight with the mouse alone and one with a controller alone.

## Left out (for later specs)

- Height and elevation.
- Destructible walls beyond the bible's wooden cover.
- The close-up still art (Art).
- Chunk lists for regions after the Withy March.

## Questions

1. What you see of enemies outside your mercs' sight: answered Dec 5, 2026, hidden in the dark only (section 4).
2. Undoing a move: answered Dec 5, 2026, undo until something happens (section 3).
