# SECRET CASE FILE: Sundog (LANTERN 05, Season 2's second agency case)

**Spoilers. For the Developer only.** Written Dec 3, 2026 by the Developer from spec 027 (Season 2's additions), spec 014's frame (with spec 015), the bible, and the Season 2 arc file's "LANTERN 05: Sundog" section, its marks plan and its shift plan. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind; public text calls it `LANTERN 05` only.

Public frame it fills in: `games/black-lantern/specs/027-season-2-agency-cases.md` over `specs/014-first-agency-case.md` and `specs/015-later-agency-cases-and-finale.md`. Where this file and a spec disagree, the spec wins on structure (counts, budgets, card style); this file wins on what things are. The arc file (`story/SPOILERS-agency-arc-season-2.md`) wins on arc secrets.

Sources: Chambers (1895) and Bierce only: Cassilda, Cassilda's Song, Carcosa, Lake Hali, the twin suns, the black stars, the stones with names. Every other line of the play here is ours. Nothing from *Impossible Landscapes* beyond its tone, nothing from Delta Green or Chaosium. Every sign is drawn fresh.

## The card (spec 014's right-hand cells)

| Field | Value |
| --- | --- |
| Number | `LANTERN 05`, the black folder card (spec 009, step 3), pinned on Season 2's board. Not the finale. |
| Title | `SUNDOG` |
| Town (on the card) | `HALLEY POINT` |
| Place line (after `AGENCY CASE · `) | `HALLEY POINT, MI` |
| Hook, line 1 | `Two suns over a lake, every July.` |
| Hook, line 2 | `Somebody always goes out for the evening.` |
| Unlock count | In `seasons/season-2.js` only (from the arc file). |
| Big Hat's unlock lines | Already in `seasons/season-2.js` `text.unlock['lantern-05']`. |
| Heaviest themes | A mother who came back as somebody else; a girl her town has picked to go next; a town's luck paid for in people. Drowning is never shown; nobody drowns on screen. |

## The truth

- **Halley Point, Michigan**, on **Lake Halley**: an inland lake in the north of the Lower Peninsula, deep, cold and grey even in July. Four hundred people in winter, four thousand in July. Cabins, Tolliver's Bait & Tackle, the Lakeview Supper Club, Halley Point Lutheran (white clapboard), the town dock with its one iron lamp, the old ice house on the shore (a museum now), the public boat launch, the shore road east round the lake to the Point. It's **Sundog Days**: a week of pie, a street dance, a bonfire on the beach and the Sundog Queen.
- **Josiah Halley** founded the town in 1891 and named the lake. On a July evening in 1896, with a sundog in the sky, he read a play aloud on the dock to the first summer people. Lake Halley is where Carcosa's shore lines up with ours; the name was his joke. His real name was **Josiah Amos Pell**: he signed it once, on the first page of the church register, before he was Halley.
- **The custom:** every July, on the sundog evening, the lake shows two suns, and one person from town walks into the water. They come back the next morning, dry, wearing a role. The town calls it "going out for the evening". It has kept Halley Point lucky: the fish, the tourists, nobody drowned since 1896. The walkers are the King's understudies: they learn a part on the far shore and play it somewhere else. The Sundog Queen photos at the supper club are the walkers, one a year, back to 1897.
- **This year:** **Kenzie Tolliver**, sixteen, is due to walk; her name is on this year's Sundog Queen sash. Her mother **Bev**, who runs the bait shop, walked last July and came back as **Cassilda**: she hums one song, she wears a pale shawl in the heat, she writes her receipts in a hand that isn't hers, and she keeps calling Kenzie "my Camilla".
- **Pastor Arne Sandvik** has kept the register, and his silence, for thirty years. He writes each walker's name in it in pencil. He knows what "going out" means. He has never said it out loud.
- **The sky:** a meteorologist from the weather service, **Priya Nandakumar**, came up because the satellites keep logging a second sun over a lake in Michigan every July. Real sundogs are two bright spots beside the sun on a halo ring. This one has no ring. It's a reflection: of a sun that isn't ours.

## Arc reads (spec 027: every closed regular case; anything missing is neutral)

| Read | Mark ids | What it does here | With none |
| --- | --- | --- | --- |
| Each closed regular case's ending | `s2-<case>.end-clean` / `end-costly` / `end-worst` for Still Life, Sunrise Service, Golden Years, High Water, Phase Four, Ghost Light | Each `clean` is a scene the understudies never learned: −4 HP to Cassilda each; each `worst` +4; the `end` reads together never move her more than one step (−8 to +4). Each `worst` case's cast person is in the register as a walker from years back (one line each; their name in pencil under a year they were never here). | Tuned HP; no extra names |
| Each hidden side | `s2-<case>.side-hidden` | A page of the play the team kept: read aloud on the grey shore, one ad-lib that needs no roll in the boss fight (once per hidden side, at most two) | No free ad-libs |
| R2 and R5 Place marks | `s2-sunrise-service.door-open`, `s2-phase-four.door-open` | A wrong door left open in that case opens off the ice house too: on the sundog evening the ice house's side door opens on the shore road past the loop. A way off the loop. | Break it by the birch path, or on lap 3 |
| R3 and R6 Evidence marks | `s2-golden-years.kept`, `s2-ghost-light.kept` | The kept item opens the register's locked case in the church with no roll: `register` starts found (red thread in the Case file) | The pastor's key (Faith moment), or Craft (pick it, seen) |
| LANTERN 04 | `s2-lantern-04.dot-home` | Dot phones the bait shop on day 2: she knows the song from the switchboard. Identify is free on Cassilda | — |
| LANTERN 04 | `s2-lantern-04.dot-cast` | One line: a woman in a headset on the Sundog Queen wall, this year's photo, though the photo was never taken. No mechanic. | — |
| Season 1's finale | `past[0].finale` | `worst`: the tall man's name is on the register's first page, under Pell's, in the same ink. No mechanic. | Neutral |

Board strings: it reads every closed regular case, so the `TIED TO` line lists up to three and `+ n MORE` (spec 027).

## The cast

| Who | Map id / tab | Role | Weird trait |
| --- | --- | --- | --- |
| **Kenzie Tolliver** | `kenzie` / `KENZIE` | Sixteen. Works the bait shop, sunburnt, a braid, a Sundog Queen sash she won't wear. Due to walk. The **Family** moment. | — |
| **Bev Tolliver** | `bev` / `BEV`; on the shore `CASSILDA` | Kenzie's mother, the bait shop. Walked last July. **The cast person** (Cassilda). The boss. | — (the shawl in July is the role) |
| **Pastor Arne Sandvik** | `pastor` / `PASTOR SANDVIK` | Halley Point Lutheran, thirty years. Keeps the register. The **Faith** moment. | thick glasses that catch the light like two small suns |
| **Dodie Marchetti** | `dodie` / `DODIE` | Owns the Lakeview Supper Club. Knows every Sundog Queen by name and won't say what became of them. | a corsage the size of a cabbage |
| **Wendell Furst** | `wendell` / `WENDELL` | Eighties. Keeps the old ice house as a museum. Walked in 1961; came back knowing a part he's never played. Kind, vague, very cold hands. | hip waders, everywhere |
| **Marjorie Halley-Brandt** | `marjorie` / `MARJORIE` | Chairs Sundog Days. The founder's great-great-granddaughter, proud of it. Not in on it; believes in the luck. | — |
| **Priya Nandakumar** | `priya` / `PRIYA` | The weather service's meteorologist, a camera on a tripod on the beach. The outside eye. | — |
| **Deputy Cal Rask** | `rask` / `DEPUTY RASK` | County deputy on festival duty, twenty-four, sunburnt, mirrored aviators. Not in on it. | — |
| **Jory Pike** | `jory` / `JORY` | Ten. Sells nightcrawlers from a cooler on a wagon. Saw Mrs. Tolliver walk out last year and come back dry. | — |
| **Townsfolk** | `f1`–`f4`, `d1`–`d4` | A tourist in a bucket hat, a fisherman, a teenager, an old summer person; at night, the street dance | — |

## The maps

| Map id | Name on screen | When | What's there |
| --- | --- | --- | --- |
| `town` | HALLEY POINT | every phase | The lake along the north, cold grey-blue; the far shore's pines; the town dock with its iron lamp (**the lamp from home**); the old ice house on the shore at the west end; the beach with the bonfire pit; the boat launch at the east end; Lake Street; on the south side Tolliver's Bait & Tackle, the Lakeview Supper Club, Halley Point Lutheran with its steeple, the Sunset Cabins (the rental car, the stand-in turns). West: the county road to the highway (not yet). East: the shore road. Sundog Days bunting and string lights along the boardwalk. At sundog, two suns low over the lake. |
| `bait` | TOLLIVER'S BAIT & TACKLE | day; night 1 till the dance | Minnow tanks bubbling, a rod rack, a wall of lures, the counter and register, a nightcrawler cooler, shelving, a photo board of big fish, a radio. Bev's receipts in the drawer. |
| `supper` | THE LAKEVIEW SUPPER CLUB | every phase | Windows on the lake, a bar (brandy old fashioneds), booths, tables with relish trays, a bandstand and a small dance floor, and **the Sundog Queen wall**: one framed photo a year, back to 1897. Night 1: the street dance spills inside. |
| `church` | HALLEY POINT LUTHERAN | day; sundog | Pews, an aisle runner, the pulpit, a round window with one sun in it, **the register** in a locked glass case on a stand, the door to the pastor's study. |
| `icehouse` | THE ICE HOUSE | every phase | Sawdust, old ice blocks stacked under it that never quite melt, ice saws and tongs on the wall, a sled, a museum card. **Its back door** onto the lake: nailed shut, until sundog (the wrong door). |
| `shoreroad` | THE SHORE ROAD | every phase | The road east along the lake: birches, cottages with mailboxes, a guardrail, rocks at the water; then **the Point**: granite, the founder's monument, a bench. At sundog the stretch through the birches loops (below). |
| `shore` | THE GREY SHORE | sundog only (through the ice house) | **Carcosa.** Grey water to the horizon, still, with no sky in it; black stars; two low suns, the larger pallid, the smaller tarnished; dark towers with tatters on the far shore (backdrop, never walkable). Half-sunk in the shallows: the town dock's iron lamp, still lit. Old stones with names on the shingle; one has the lead agent's field name cut into it. The ice house's back door stands on the shingle with nothing behind it: the way home. Cassilda at the water's edge, singing. NIGHT tag `???`. |

**Days:** day 1 (Thursday afternoon) → night 1 (Sundog Days: the street dance and the bonfire) → day 2 (Friday) → **sundog** (Friday evening, the dusk with two suns; the last night). Each turn is a Go on / Not yet that names what closes (the bait shop at night 1; the church and the bait shop by day after day 2). Part A's stand-in turns are at the rental car by the cabins.

## Shifts (spec 026; the arc's shift plan: wrong door, lost time, loop)

| Tool | Where | What it does | Hides or reveals | SAN stake |
| --- | --- | --- | --- | --- |
| **Lost time** | Night 1, the street dance. When the band plays the last waltz (the dance floor at the supper club, or the bonfire on the beach, whichever the team reaches first after midnight), the screen cuts: it's 4:00 AM and the team is standing at the end of the town dock, shoes wet to the ankle, the lamp humming. The Log: `— — —`. Nothing closed: the supper club's staff are still stacking chairs, the bonfire still smoulders. | Time slipping | Reveals: grey sand in their shoes that isn't from any Michigan beach (the clue `sand`, free); Wendell on the dock, who says "You went out a little ways. Everybody does, first year." | Unsettling, unnatural (the first lost time) |
| **Wrong door** | The ice house's back door. State `a` (every phase but sundog): nailed shut since 1950. State `b` (sundog): it opens, and the step beyond is the grey shore. Two-way: the same door stands on the shingle and goes back to the ice house. | Disorientation; the way to the boss | Reveals Carcosa: the finale area | First crossing: Severe, unnatural (`noticeShift('shore','severe')`: the stone with the lead's name) |
| **Loop** | The shore road at sundog (state `b`). Walking east through the birches brings you out at the town's boat launch, again. Breaks on: the birch path (Search, or Survival/Athletics; part B: Jory tells you the kids' path), or a door-open Place mark (the ice house side door lets out past it), or on the third lap. Once broken, the Point is open. | Being trapped | Hides the Point, where Kenzie has run to on the sundog evening to get away from the water. Reveals her. | Second lap: a Disturbing, unnatural horror (`noticeShift('loop')`) |

Never stranded: every map but the grey shore links to Halley Point by an ordinary door; the loop always lands at the launch in town; the grey shore's door always returns to the ice house. Hub: `town`.

## Clues (threshold plus bonus: 3 of the six marked * open the sundog evening)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `queens`* | Supper club: the Sundog Queen wall | Search, History (Records) | One photo a year since 1897, every one taken the morning after the sundog, every one dry-haired. Bev's is last year's. Kenzie's frame is already hung, empty. |
| `register`* | Church: the register in its locked case | History (Records), Search; the case opens with the pastor's key, a kept Evidence mark, or Craft (seen) | Every year, one name in pencil: "went out for the evening". Back to 1896. |
| `bev`* | Bait shop: Bev, and her receipts | Empathy (Read), Bureaucracy (Paper trail) | Since last July her handwriting is someone else's, and she calls Kenzie "my Camilla" |
| `halo`* | The beach: Priya's photos | Science (Analyze), Computers | The second sun has no halo ring. It isn't a sundog. It's a reflection of a sun that isn't in our sky. |
| `ice`* | The ice house: the back door and the sawdust | Search, Science (Sample) | Wet grey shingle under the back door that's nailed shut, salt-free, from no shore in Michigan. The ice under the sawdust is from July 1896 and hasn't melted. |
| `kenzie`* | Kenzie | Empathy (Read), Persuade (Talk) | She knows she's next. Her mother told her it doesn't hurt. She's planning to run. |
| `sand` | Free: lost time on night 1 | — | Grey sand in your shoes after the street dance |
| `pell` | The register's first page (needs the register found) | History (Records) | The founder signed his real name once: Josiah Amos Pell. The key to breaking the custom. |

## The deduction (the bait shop's phone, Big Hat, day 2)

**"Who walks into that lake?"**
1. "Whoever the town picks. They're sacrificing them." (wrong: Big Hat: "Then why do they come back?" Marjorie hears it from Dodie and closes the supper club's wall to the team; the sundog still comes)
2. "Understudies. They go out to learn a part, and they come back wearing it." (right: needs `queens` or `register`, and `bev`. Big Hat: "Then the girl ain't goin' out." +10 to Kenzie's moment; Identify free on Cassilda.)
3. "The sky's lying. Follow the second sun." (half: needs `halo`; no edge, but the flare's shot at the false sun is +10)

## The custom (the choice; never a dead end)

On the sundog evening, at the town dock, before the ice house door:
1. **Let it stand.** Kenzie walks (if she wasn't found on the Point, she walks by default). The town keeps its luck. Kenzie is cast; she'll be on stage in the finale. → ending `worst` whatever happens after.
2. **An agent walks instead.** One agent, chosen from the party, goes out on the water for the evening: lost time again, a Severe unnatural horror for that agent. They come back at dawn knowing how the last scene ends (a finale weakening) and count as an **account** for the rest of the season (part B sets `a.account` on that roster agent and writes `arc:{lake:'walked', walker:<agent id>}` in the facts). Kenzie stays with the team.
3. **Found through clues.** With `pell`, read Josiah Halley's real name out loud to the lake at sundog from the end of the dock (History, +10 with the pastor beside you). The custom breaks, the second sun goes out for good, and the King loses his rehearsal hall (a finale weakening; no more understudies). Kenzie stays with the team. The ice house door still opens: Bev is already out there.

Whichever the choice, the ice house door opens at sundog and Cassilda is on the grey shore.

## Choices that matter

- **Weakening 1: Kenzie calls her mother by her name.** "Mom. Bev." Kenzie has to be safe and with the team (found on the Point, and the custom not left to stand). In the boss fight, Kenzie's call (a Use on the turn bar, or automatic at half HP if she's there): −12 HP, Cassilda's song stops for a round, and it's the **Family** moment. Needed for `clean`.
- **Weakening 2: break the false sun.** On the grey shore the smaller sun is a reflection in the water. Fire a road flare or the flare pistol into it (Firearms), or work out where it's reflecting from and break the angle (Science, at the half-sunk lamp: turn its hood). −10 HP and her heal is gone.
- **Faith moment:** the pastor opens the register's case for the team himself and says it out loud for the first time: "Going out for the evening." The Faith holders regain SAN.
- **The cut (marks):** the `end` reads above. Whole cut never passes 40% of her HP.

## Overstepping (quiet case: Noticed first)

| Act | Public? | Mark |
| --- | --- | --- |
| Picking the register's lock | Seen (the pastor, or the organist) | 1 step |
| Firing a flare over a festival | Seen | 1 step |
| Going into the ice house after hours | Unseen | Luck |
| Taking Kenzie off the Point against her mother | Seen | 1 step |

## Fights (2 story fights, a danger zone, the boss)

| Fight | Kind | Skulls | Where / when |
| --- | --- | --- | --- |
| **The understudies** | Three old walkers in their good summer clothes, wet to the knee, who want the team to come out for the evening too | 2 | The town dock at 4:00 AM, night 1, after the lost time (human; Persuade or Empathy talks them home; frightened at half HP) |
| **The tatterlings** | Yellow rags that crawl up out of the lake on the shore road at sundog, the size of herons, wet and quick | 2 | The shore road, sundog (unnatural; burn) |
| **Roamers** (danger zone: the grey shore) | Two pallid walkers, former understudies who never came back, walking the shingle with their faces gone smooth | 1 | Guard the half-sunk lamp and the stone with the lead's name |
| **Boss: Cassilda** | Bev, on the grey shore | 3 | Sundog |

### The boss: Cassilda (case boss row, spec 014)

- **Base:** 60 HP, DEX 12, 55%, 1d4+1. Tags unnatural. Moves: **the song** (all: SAN 0/1, and the lowest-SAN agent takes a step toward the water: loses next turn), **the shawl** (one agent: Bleeding), **"my Camilla"** (Kenzie if she's with the team, else one agent: SAN roll; fail and they're Shaken). Heals 6 a round while the false sun burns.
- **Identify:** she can't finish the song if someone sings the wrong words. An ad-lib (Persuade or Empathy, once per fight) stuns her a round; a hidden side read aloud is one free ad-lib.
- **Weakenings:** Kenzie's call (−12, needs her safe), the false sun broken (−10, no heal), the marks' cut (−8 to +4). 8–12 rounds with none, 5–8 with all (tuning in part B with `tools/boss-sim.js`).
- **Names in code (clash check, Dec 3, 2026):** Golden Years' boss already shows as `CASSILDA` on LANTERN 04's reveal, and `BEV` is a speaker in two other cases. Part B must not reuse an existing enemy id or boss-sim key: use the enemy id `sundogqueen` and the boss-sim key `sundogqueen` (both free). The display name waits on Keegan (asked in the part A report).

## Horrors (inside 6–10 net SAN)

| Horror | Tier | Kind |
| --- | --- | --- |
| Bev calls Kenzie "my Camilla" (first time) | Unsettling | unnatural |
| The Sundog Queen wall (Kenzie's empty frame) | Unsettling | helplessness |
| Lost time (night 1) | Unsettling | unnatural |
| The loop, second lap | Disturbing | unnatural |
| Two suns at sundog | Disturbing | unnatural, all |
| The grey shore, and the stone with the lead's name | Severe | unnatural |
| Cassilda on sight | Boss | unnatural |

## Motivation moments

1. **Family:** Kenzie and Bev ("Mom. Bev.").
2. **Faith:** the pastor, his register and his silence.

## Items

- **Lantern Box** (1): under the town dock, lashed to a piling, a tackle box with a lantern stenciled on it (First-aid kit, Road flare, Bandage).
- **Loot table** (5): Coffee, Energy drink, Bandage, Painkillers, Road flare.
- **Case-only items:** **the flare pistol** (ordinary, Tool: from Wendell's old boat in the ice house; in battle, fire it at the false sun: the weakening, Firearms), **the side**: Cassilda's page, folded in the bait shop's cash drawer under the twenties (unnatural, Evidence; bag or hide at the debrief, or burn it in the Sundog Days bonfire on night 1 or 2).

## Endings

| Label | What it means | Mark |
| --- | --- | --- |
| `clean` | Bev comes back as Bev, soaked, on the town beach at dawn, asking what day it is. Needs Kenzie safe and her call in the fight. | `s2-lantern-05.lake-broken` if the custom was broken by the name, else `s2-lantern-05.lake-walked` |
| `costly` | Cassilda is beaten, but Bev is gone into the lake for good. Kenzie is safe. | as above (`lake-broken` or `lake-walked`) |
| `worst` | The custom stood: Kenzie walked. Both Tollivers are on the far shore. | `s2-lantern-05.lake-custom` |

The `lake` mark records the custom, not the ending: `custom` (let it stand), `walked` (an agent went out; facts carry which), `broken` (the name read).

**Reveal (every ending):** at dawn the pastor opens the register to its last page for the team. Under this year, in yellow pencil, in no hand he knows: OPENING NIGHT · THE AUDIENCE AT HOME. He knows what "at home" means for a town. The team doesn't. Big Hat at the debrief: "At home. Whose?"

## Marks (spec 025, step 7; ids follow `s2-<case id>.<what>`, the arc file's `lantern-05.lake`)

- **Sets:** `s2-lantern-05.lake-custom`, `s2-lantern-05.lake-walked`, `s2-lantern-05.lake-broken`. Part B adds them to `seasons/season-2.js`'s marks list. Later regular cases may read them for one line only.
- **Reads:** every regular case's `end-*` and `side-hidden`; `s2-sunrise-service.door-open`, `s2-phase-four.door-open`; `s2-golden-years.kept`, `s2-ghost-light.kept`; `s2-lantern-04.dot-home`, `s2-lantern-04.dot-cast`. Part B lists them in `registerCase`.
- Part A registers `marks:{sets:[],reads:[],partB:true}`.

## Big Hat's briefing (and the debrief)

- **Place:** a public boat launch on another lake, at dusk. He's in a lawn chair at the top of the ramp with a cooler for a desk, a pickup with an empty boat trailer behind him, mosquitoes, the dock, one sun going down the ordinary way (`L05A.launch`).
- **The four topics** (two get asked):
  - **The sky** — "Weather lady's up there with a camera. Satellites keep seein' two suns over one lake. Same week every year." Edge: Priya trusts you; `halo` needs no roll.
  - **The town** — "Four hundred people in January. Four thousand in July. Nobody's drowned since 1896. You know how many lakes can say that?" Edge: Marjorie gives you the festival program (the sundog's time to the minute).
  - **The custom** — "Somebody in the county paper said a girl was 'goin' out for the evening' Friday. Said it like a weddin'." Edge: +10 on finding Kenzie.
  - **The lake** — "Deep. Cold. Glacier dug it. Locals don't swim past the dock." Edge: +10 on breaking the false sun.
- **Opening line naming an earlier closed case** (spec 025, step 5): one line by the first closed regular case's title.
- **Creep:** one step past the most-crept regular case closed before it, never below middle to late; the grey shore is always late.

## Keepsake (spec 024)

A tin pin-back button from Sundog Days: a yellow sun with a small bright spot either side of it, gone a little sallow, on a scrap of ribbon. Drawn in Season 2's look. Never named in public text.

## Part A build notes (Developer, Dec 3, 2026)

- Part A builds the card, the seven maps, the townsfolk with sprites and portraits, Big Hat's boat launch, the keepsake, and stand-in turns at the rental car by the cabins.
- **Shift stand-ins:** the turn into sundog sets the ice house and the shore road to state `b` (off screen, at the car). Lost time: on night 1, stepping onto the supper club's dance floor cuts to 4:00 AM on the town dock (flag `late`). The wrong door: the ice house's back door at sundog to the grey shore and back. The loop: east through the birches at sundog lands at the boat launch; a stand-in birch path breaks it, and lap 3 breaks it on its own. Part B ties these to the real scenes above.
- **Carcosa's NIGHT tag:** a map can name its own night tag (`M.nightTag`); the grey shore's reads `???`.
- **The creep:** `creepLevel()` reads the season's closed regular cases and the table in the case's code.
- **Not in part A:** the ice house side door that a door-open Place mark opens (part B), Kenzie on the Point (part A puts her there at sundog as a stand-in), the stone with the lead's name is drawn but its horror is part B.

## Part B build notes (Developer, Dec 3, 2026)

- **Days:** `ph` 0 day 1, 1 night 1 (`late` after the lost time: 4:00 AM), 2 day 2, 3 the sundog. Every turn is at the rental car by Cabin 6, with Go on / Not yet naming what closes. Day 2 into the sundog needs three of the six gate clues (`queens`, `register`, `bev`, `halo`, `ice`, `kenzie`); if the deduction isn't done, Kenzie brings the bait shop phone to the car first. At the sundog the church and the bait shop are shut; the ice house stays open.
- **Shifts, real triggers:** the ice house and the shore road go to state `b` at the turn into the sundog, while the team waits at the car (never on screen). Lost time on night 1 comes three ways: stepping onto the supper club dance floor during the last waltz, going to the lit bonfire (Look, or burning the page there), or calling it a night first (the waltz comes to you). It cuts to 4:00 AM on the dock: `sand` free, Wendell, then the understudies. The wrong door: the ice house's back door opens onto the grey shore only once the custom at the dock is settled (before that, a line sends you to the dock). The loop: the shore road's birches at x 24, walking east, back to the town's boat launch; it breaks by the kids' path (Jory's tip makes it free; otherwise Search, Survival or Athletics), on lap 3, or is skipped by the ice house's side door with a door-open Place mark (sunrise-service or phase-four), which opens straight onto the road past the birches.
- **Clues:** `queens` (the supper club wall: Search or Bureaucracy; Unsettling helplessness; with `s2-lantern-04.dot-cast` the headset woman stands at the back of last year's photo), `register` (the church's glass case, once open: Search or Bureaucracy), `bev` (watch her with Kenzie, Empathy; or her receipts at the counter, Bureaucracy), `halo` (Priya: Science or Computers; free with the sky intel), `ice` (the sand at the back door, Search; or the ice blocks, Science), `kenzie` (Empathy or Persuade, +10 custom intel), `sand` (the lost time), `pell` (the register's first page, Bureaucracy). Season 1 worst adds the tall signature under Pell's.
- **The register's case:** the pastor opens it himself (Empathy, or Persuade −10; +10 with `queens` or `bev`, −10 once Noticed): the Faith moment. A kept item from golden-years or ghost-light opens it with no roll and the register starts found (`clueFromMark`; the line plays the first time in the church). Or Craft picks it (overstep `seen`). Each closed regular case that ended worst puts its cast person in the register, years before they were born.
- **Deduction:** Big Hat on the bait shop phone on day 2. Right ("Understudies") needs (`queens` or `register`) and `bev`: +10 on reaching Kenzie and Identify free in the boss fight. Half ("the sky's lying") needs `halo`: +10 to breaking the false sun. Wrong ("sacrifice"): the supper club pins a tablecloth over the Queens wall (that clue closes if not found) and Dodie goes cold. A right or half answer without its proof: no edge.
- **Dot (LANTERN 04 marks):** `dot-home`: she phones the bait shop on day 2 about the song; Identify free in the boss fight. `dot-cast`: the headset woman in the Queens photo.
- **Fights:** night 1 the understudies on the dock (three walkers in their summer clothes, 9 HP each, human, scripted, 2 skulls; Persuade "it's morning" or Empathy "his name" sends them home first). The sundog's shore road: the tatterlings (15 + 11, unnatural, burn, Unsettling on sight) between the cottages and the birches. The grey shore is a danger zone with two pallid walkers (12 HP, 1 skull, scripted, burn): one guards the lamp (getting past it turns the hood with no roll), one walks by the stone with the lead's name.
- **Kenzie on the Point** (sundog): Empathy or Persuade, +10 custom intel, +10 right deduction, +10 `kenzie`. Success: she comes with the team (overstep `seen`). One fail warns; the second try asks Go on / Not yet; a second fail and she hides for good (`kenzie:'hid'`).
- **The custom** (the end of the town dock at the sundog; without Kenzie it asks Go on / Not yet to start it without her). Let it stand: `s2-lantern-05.lake-custom`, she walks into the lake (Disturbing helplessness), worst ending. One of us goes instead: pick the agent, Go on / Not yet, lost time, Severe unnatural horror for that agent, `s2-lantern-05.lake-walked`. **Deviation:** the agent comes back up the dock ladder before the second sun sets, not at dawn, because the rest of the evening still has to play; what they know is the same. `F.walker` is the agent's id; the agent becomes an account (`a.account=true`) at the case's close. Say the founder's real name (needs `pell`): History, +10 town intel, +10 if the pastor opened the case himself; success `s2-lantern-05.lake-broken` and one sun over the town from then on (the map art drops the second sun and its reflection); a fail removes the option for this evening. Whichever, the ice house's back door bangs open.
- **The false sun:** on the grey shore, turn the sunk lamp's hood (Science, +10 lake intel, +10 half deduction) or fire the flare pistol at it (Firearms; a miss keeps the pistol); or fire the pistol in the fight as a battle item. Broken before the fight: −10 HP and no heal; in the fight: 10 damage (inside the cap) and no heal after.
- **Cassilda** (`sundogqueen`): 60 HP base, DEX 12, 55%, 1d4+2 (the bible's case boss row; this file's 1d4+1 sits below that row). Moves: reach 2, shawl (Bleeding) 2, the song 2 (all roll SAN 0/1; the lowest-SAN agent loses the next turn), "my Camilla" 1 (wasted on Kenzie if she's there; else one agent, an account first at −20, SAN roll or Shaken), the false sun 1 (heals 6 while it burns; a plain hit once it's out or she's full). **Deviation:** the false sun's heal is one of her moves, not every round, so the fight lands in the bible's round targets. Phase 2 at half: +5% to hit, one more song, and Kenzie's call if she's with the team (−12, a round's stop; the Family moment at the clean ending). Season endings −4 per clean, +4 per worst (−8 to +4). Every cut together stays under 40% (24). Weakness: an ad-lib (the program: Persuade or Empathy, once a fight, stops anything scripted a round); each hidden side from a closed regular case is one free ad-lib in the boss fight, at most two. Tuned with `tools/boss-sim.js --boss sundogqueen` (careful, 300 fights: no choices 87% in about 12 rounds; every choice 98% in about 6).
- **Endings:** worst = the custom stood; clean = Kenzie with the team and her call landed; costly = Cassilda beaten without Kenzie's call (Bev keeps walking out on the water). The last page plays at every ending. Facts `arc:{lake:'custom'|'walked'|'broken', walker:<agent id>|null}`.
- **Items:** the program (Marjorie, or the supper club bar), the flare pistol (the rowboat's tackle box in the ice house; Wendell hands it over by day), Cassilda's page (the bait shop's cash drawer, Search; burnable at the lit bonfire on night 1 or the sundog). Lantern Box under the town dock.
- **Marks:** sets `s2-lantern-05.lake-custom` / `.lake-walked` / `.lake-broken` during play (at most one). Reads every Season 2 regular case's `end-*` and `side-hidden`, the two `door-open`, the two `kept`, and `s2-lantern-04.dot-home` / `.dot-cast`. Plays start to finish with none.
