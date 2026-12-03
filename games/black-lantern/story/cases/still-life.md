# SECRET CASE FILE: Still Life (FILE 07)

**Spoilers. For the Developer only.** Written Dec 2, 2026 by the Developer from spec 028's frame, the bible, the Season 2 arc file's hidden hooks and its marks plan (slot R1), at the start of part B. Never quote or summarize this file in the bible, specs, changelog, To do, commits, PR text or chat. Keegan plays it blind.

Public frame: `games/black-lantern/specs/028-still-life.md`. Where this file and the spec disagree, the spec wins on structure (counts, maps, budgets); this file wins on what things are. Sources: Chambers, *The King in Yellow* (1895), "The Mask" above all (the liquid that turns the living to stone, and the play behind it), and Bierce's names only. Nothing later. The Yellow Sign is never drawn.

## The truth

- **Saint-Aurèle, Maine.** Six hundred people, a shut paper mill (1911–1998), a parish hall, a diner, a general store, and every February the Winter Carnival on the green with the Thibodeau ice palace.
- **Hervé Thibodeau** (Lucien's grandfather) came home from Paris in 1945 with a book he never showed anyone: a play in French, bound in yellow, and a notebook he filled after reading it. He carved the first palace in 1950.
- **The notebook** is Hervé's: palace plans for every year to 1975, and between them, in a smaller hand, *la glace qui garde*, "the cold that keeps". Under the mill there is a spring that came up when they dug the vats in 1911; its water doesn't freeze like water. Cut ice from it, set a living thing inside it, and the ice closes over it clear as glass and keeps it: not dead, not asleep, still. The notebook says the palace must be finished "with its guests in their places" and that "the guest of honor comes when the masque is complete, and unmasks at midnight on the last night". Pages from the play are copied in, in French. One page is gone: torn out.
- **1951.** Émile and Thérèse Caron, the couple who ran the dance hall, "moved to Lewiston" the week after the first palace came down. They didn't. Hervé kept them in spring ice and sank them in the mill's pulp vat, where the cold has held them for seventy-five years. Hervé stopped there; his son burned his tools. The notebook went in a trunk.
- **This year.** Lucien (fifty-four, widower, the best carver the family ever had) found the trunk in November. He's been reading it every night since. He isn't evil; he is a man who has been told he can finish something his grandfather was afraid to, and he has stopped sleeping. He cut his blocks from the mill's vat this year, not the river.
- **The dog.** Pelletier's old retriever, Biscuit, got loose in the workshop two weeks ago. Lucien tested the cold on her. (Off screen, never shown.) He set her in the town fountain, where she is clear through and still alive: if you lay a hand on the ice over her chest, there's a heartbeat once a minute.
- **Mr. Pelletier** (seventy-eight, retired mill electrician, next door) came over at 2 AM four nights ago to complain about the saws and to ask about his dog. He saw the fountain. Lucien kept him. He is the carved figure on the palace steps with his own face: alive inside the ice, awake, not breathing. Between nights his figure moves along the steps (Lucien moves it, a step closer to the doorway each night); on night 2 it's been taken off the steps to the bandstand to be "dressed" for the lighting, and a blank figure with no face stands in its place.
- **Mireille** (nineteen, home from art school in Montréal) found the notebook open on the workshop desk and read it. She tore out the page that's missing, because her father had underlined one role on it in **yellow pencil**: the role written beside her name in his hand. **She is the cast person.** She keeps the page in her sketchbook and can't stop reading it. She called the state police to save her father, not to arrest him. Her garble: once, asked her name, she says "Camilla" first.
- **The Guest.** The guest of honor the palace has been built for. Lucien has been carving it in the palace hall behind the velvet rope: tall, robed, a smooth pallid face. On the last night at midnight, when the masque is complete (the figures in their places and the cast person in hers), it walks. Its face is not a mask.

## The cast (part A drew them)

| Who | Map id / tab | Role |
| --- | --- | --- |
| Lucien Thibodeau | `lucien` / LUCIEN | The father. The obsession. Reachable. |
| Mireille Thibodeau | `mireille` / MIREILLE | The caller. **The cast person.** Has the side. |
| Fr. Gagnon | `priest` / FR. GAGNON | The parish priest. Has the key to the 1951 cabinet. |
| Jacqueline Ouellette | `organizer` / MME OUELLETTE | Carnival committee. Knows every face in town. Clears the green for the lighting on night 2. |
| Rose Marcoux | `rose` / ROSE | The diner. Says **the line** on night 1. |
| Constable Roy | `constable` / CONSTABLE | **The Local chief.** Has Pelletier's spare key. |
| Armand Dubé | `armand` / ARMAND | Mill old-timer with a crow. Sells the Mushrooms. Remembers the vats. |

## Maps added in part B

| Map id | Name | When | What |
| --- | --- | --- | --- |
| `palacein` | THE PALACE HALL | night 2 | **The finale area.** Through the palace doorway (green 17,8). An ice hall lit from inside, benches of carved seated figures facing a stage at the north end. The Guest stands on the stage. Go in / Not yet two rows in front of the stage. |

## Clues (threshold 3 of the first six; extras weaken the boss or open endings)

| ID | Where | Skills | What it proves |
| --- | --- | --- | --- |
| `face` | The green, the figure with Pelletier's face (day 1 at 21,8; night 1 at 19,8); or Mme Ouellette | Search (Sweep); Empathy (Read) or Persuade (Talk) with Mme Ouellette | The figure is carved from life: Mr. Pelletier's face, down to the scar |
| `dog` | The frozen fountain | Medicine (Treat), Science (Sample), Occult (Identify) | The dog in the ice is alive: a heartbeat once a minute |
| `notebook` | Mireille (day 1 kitchen, day 2 lane); or the workshop desk (Sweep, or Craft to open the drawer) | Empathy, Persuade, Search, Craft | The cold that keeps; the spring under the mill; the guest of honor |
| `records` | The parish records room, the 1951 cabinet (locked: Fr. Gagnon's key on day 2, forcing it (seen), or the `s2-ghost-light.kept` mark) | History (Records), Bureaucracy (Paper); or the long search, no roll, +1 clock | The Carons "moved to Lewiston" the week after the first palace; their names in Hervé's 1951 palace program as "guests" |
| `spring` | The mill floor, the left vat | Science (Sample), Craft (Fix), Survival (Track the frozen seep) | The water under the mill doesn't freeze like water. Taking it wakes the old guests (the unnatural fight) |
| `pelletier` | His front room (the calendar: "THIBODEAU · 2 H · ASSEZ"), or the tracks from his door (lane, day 1) | Search (Sweep); Survival (Track) | He went next door at 2 AM and never came back |
| `inblock` | **Hidden** (Mushrooms): the roughed-out block in the workshop | High only | The next figure is Mireille. Asking her for the page needs no roll |
| `hall` | **Curiosity moment**, night 1: under the velvet rope | none | The hall, the benches, the stage, the program: "the guest of honor unmasks at midnight". Identify on the boss is free |

Every template reaches night 2: `records` has a no-roll way; `face`, `notebook` and `pelletier` each take two skill families; the mill takes Science, Craft or Survival.

## The deduction (Big Hat on the diner's phone, as the team turns day 2 into night 2)

"What's on those steps, Agent?"
1. **"A prank. Somebody's stealing a dog and an old man to make a point."** Wrong: clock +1, and the green's roamers start awake.
2. **"The ice keeps them. Mr. Pelletier's alive in there, and the notebook says how."** Right: needs (`dog` or `pelletier`) and (`notebook` or `spring`). Big Hat: get him out before they light it. Effect: the thaw on night 2 is quick (no clock), and the boss's Identify is free.
3. **"Lucien Thibodeau killed Mr. Pelletier and carved him."** Half: needs `face`. No cost, no help.
Picking 2 or 3 without its clues: "You're guessin'." No cost, no help. The Loose thread perk lets a guess through as usual.

## The soft clock (`G.flags.clock`)

+1 each: the long records search; resting at the diner (heals 30%); the wrong deduction; the slow thaw of Mr. Pelletier on night 2 (unless the right deduction or a Medicine roll or First-aid kit). Clock ≥3 on entering the hall: the masque has started. Never blocks progress.

## Choices that matter

- **`side`: take the page from Mireille** (Empathy Read, Persuade Talk, or plainly with `inblock`; or she gives it when the Family moment happened). Burn it in the workshop woodstove (askNotYet), or keep it for the debrief's bag or hide.
- **`reached`: reach Lucien** (Empathy Calm in the workshop scene, or the Family moment). Boss weakening.
- **`shut`: shut the spring** at the mill's sluice after the old guests fight (Craft Fix, or Athletics' Force: loud). Boss weakening.
- **`pellOut`: get Mr. Pelletier out** on night 2 (past the snow bear at the bandstand; carry him to the diner). Boss weakening; needed for `clean`.
- **The notebook** (item, workshop desk): taken or not. Needed for `clean`.
- **The dog**: freed on night 2 at the fountain (the skater guards it) with rock salt or a First-aid kit: a debrief line.

## Overstepping (open case: Local chief first, Agency call, Federal agents; Local chief as a fight OFF)

| Act | Public? |
| --- | --- |
| Force Mr. Pelletier's door or climb in his window | Seen (the lane's windows) |
| The workshop fight with the ice crew | Seen |
| Force the 1951 cabinet | Seen (Fr. Gagnon hears it) |
| Cross the velvet rope on night 1 (the Curiosity moment) | Public (the torchlight crowd) |
| Anything on the empty green on night 2, or in the mill | Unseen (Luck, no penalty) |

Local chief: Constable Roy. Past the first step he follows the cruiser and the town clams up: the records room needs a Bureaucracy roll to enter. Agency call: Big Hat's line. Federal agents: `feds()`.

## Fights

| Fight | Kind | Skulls | Where | Card |
| --- | --- | --- | --- | --- |
| **The ice crew** (human) | Three cutters with pike poles and ice tongs, Lucien's crew | 2 | The workshop, day 2, when the team comes in with 2+ clues | 9 HP each, 45%, 1d4; flee at half. Persuade's Lean on them or Empathy's Calm (or Read at −10) stops it |
| **The old guests** (unnatural) | The 1951 couple, standing up out of the vat in their dance clothes, still and clear and moving | 2 | The mill floor, day 2, when the spring is taken | 12 HP each, 45%, 1d4 cold, a still-dance (all, 0/1 SAN); burns; weak fire and rock salt |
| **Roamers** (the green, night 2) | `snowbear` (the 1st-prize snow bear, walking) guards Mr. Pelletier at the bandstand; `fiddler` (the fiddler figure off the steps) guards the Lantern Box in the beignes booth; `skater` guards the fountain and the dog | 2 / 1 / 1 | | 16 / 10 / 10 HP, unnatural, burns |
| **Boss: the Guest** | | 3 | The palace hall | below |

### The boss: the Guest

- **Base:** 62 HP, DEX 9, 55%, 1d4+2 (a cold hand). Tags unnatural, burns (fire doubles). Weakness (Identify): **fire and rock salt** (free with `hall`, `inblock`, or the right deduction).
- **Phase 1 (masked, polite):** the cold hand; **hold still** (one agent: POW×5 or stunned a round); **the applause** (the benches clap: all, 0/1 SAN).
- **Phase 2 at half: it unmasks** and the face is no mask. +5% to hit, a shard burst (all 1–3), heals 10 once unless `reached` or `shut`.
- **From round 7,** if Mr. Pelletier is still on the green, it calls him in: he's lost (Severe, helplessness, once).
- **Mireille in the hall** (worst only): she stands at the stage's edge with her page and says "You, sir, should unmask." The Guest: "I wear no mask."
- **Weakening (by kind: who you reached, what you learned, who you saved):** `reached` −8, `shut` −8, `pellOut` −6. Marks: `s2-phase-four.end-clean` −6, `s2-phase-four.end-worst` +6. Total cut capped at 40%.
- Tuning: 8–12 rounds with none, 5–8 with all (tools/boss-sim.js).

## Horrors (net 6–10)

| Horror | Tier | Kind | Tags |
| --- | --- | --- | --- |
| The face on the steps | Unsettling | unnatural | subj: faces |
| The dog's heartbeat under the ice | Disturbing | unnatural | |
| The cameo (lead, first sighting only) | Unsettling | unnatural | |
| The block in the workshop, seen High | Unsettling | unnatural | |
| The old guests stand up | Severe | the dead | |
| Mr. Pelletier at the bandstand, eyes open | Severe | helplessness | |
| The palace hall's audience turns its heads | Shattering | unnatural | all |
| The Guest | Boss | unnatural | |

Phobia subject: faces. Trigger: the hall at night is dark (Nyctophobia).

## Motivation moments

1. **Curiosity** (night 1): the velvet rope. The agent with Curiosity (or the lead) ducks under and looks into the hall. Public overstep. Gives `hall`.
2. **Family** (day 2, the kitchen, once the workshop scene is over without a fight): Lucien comes in for soup; the agent with Family sits with father and daughter and talks about their own. Gives `reached`, and Mireille gives up the page.

## The hidden hotspot (Mushrooms)

The roughed-out block on the workshop turntable (7,5). High: the block has a face, half out of the ice, Mireille's, eyes open; on the stool, yellow pencil shavings. Clue `inblock`, Unsettling. **Mushrooms:** Armand's "champignons de moulin" (Persuade Talk, or cash), or a Sweep of the mill floor's paper rolls.

## Items

- **Lantern Box:** the beignes booth, night 2 (the fiddler guards it): Road flare, Molotov, First-aid kit.
- **Loot (5):** Energy drink, Cigarettes, Road flare, Painkillers, Rock salt.
- **Case-only:** **the notebook** (unnatural, Evidence); **the side** (unnatural: a page in French, one role underlined in yellow pencil, a name pencilled beside it); **rock salt** (ordinary, Tool: on an ice enemy 2d4 and it stops a round; the general store, the loot table).

## Arc touches (quiet; never in public text)

- **The line:** Rose on the green on night 1, looking at the palace: "The twin suns sink behind the lake." Once.
- **The cast person:** Mireille. "Camilla" once.
- **The side:** above. Burned in the woodstove sets `.side-burned`.
- **The cameo:** night 1, the far side of the green past the bandstand: a figure in yellow tatters with too smooth a face, gone when you look again. If Season 1 ended `worst`, the tall man with the ledger instead.

## Endings

| Label | Means |
| --- | --- |
| `clean` | The Guest is broken. Mr. Pelletier is out alive, the notebook and the page are out of Mireille's hands, it was done before the masque began (clock < 3), nobody was lost, and the town stayed below Agency call. Lucien helps take the palace down. Mireille goes back to Montréal. |
| `costly` | The Guest is broken, but something wasn't: Mr. Pelletier, the page, the notebook, the clock, an agent, or the town. The palace comes down; the Thibodeaus don't carve again. |
| `worst` | The masque began (clock ≥ 3 at the hall) and Mireille still had her page: she was in her place among the benches when the team came in. The Guest is broken, but by morning she's gone, walking north up Route 11 in the snow, and nobody stops her. |

## Marks

**Sets (3):**
- `s2-still-life.end-clean` / `end-costly` / `end-worst` (Choice): by ending.
- `s2-still-life.side-hidden` / `side-bagged` / `side-burned` (Evidence): bag or hide at the debrief, or the woodstove. Not set if Mireille kept her page.
- `s2-still-life.saved` / `s2-still-life.lost` (**People**): saved when the page was taken from Mireille and the ending isn't `worst` (she gets out of town, back to school); lost otherwise.

**Reads (2, from 2 cases):**
- `s2-ghost-light.kept` (R6's Evidence mark: an ordinary item kept): the key from that case fits the 1951 cabinet. **Changes a door:** the cabinet opens with no key from Fr. Gagnon, and its clue needs no roll. With no mark: Fr. Gagnon's key or forcing it.
- `s2-phase-four.end-clean` / `s2-phase-four.end-worst` (R5's ending): the Guest a step weaker / stronger (6 HP). **Changes a fight.**

Big Hat names the case in one line at the briefing when either is set.

Note for the builders of Ghost Light and Phase Four: set exactly these ids (`s2-ghost-light.kept`, `s2-phase-four.end-clean`, `s2-phase-four.end-costly`, `s2-phase-four.end-worst`), or change this case's reads and the season list together.

## Cover stories

- Persuade: **A carnival stunt** (a sculptor's publicity stunt, a missing man found confused at a cousin's).
- Bureaucracy: **A burst main at the mill** (state paperwork: a frozen water line, the palace condemned).
- Weak (Luck): **Kids from Rivière-Bleue.**
- Clean books' safe story as always.

## Big Hat's briefing (the ticket hut)

Four topics (two asked): **The palace** (+10% Craft this case), **The family** (+10% Empathy with the Thibodeaus), **The caller** (Mireille: Overstepping's first mark forgiven once), **The town** (+10% Persuade with townsfolk). Spoiler-free answers only.
