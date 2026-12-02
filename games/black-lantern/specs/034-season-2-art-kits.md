# Spec 034: Art kits for Season 2

Status: draft for Keegan's review · Written 2026-12-02 by the Game Designer · Game: Black Lantern · To do: Season 2 readiness 7 of 7

## In plain words

Season 2's six regular cases (specs 028 to 033) go to places no kit has drawn yet: a winter carnival with an ice palace, a white frame church in the Ozarks, a desert care home, a lock and dam on a flooded river, a new subdivision under wildfire smoke, and a brick college with a theater. Each case spec flagged the pieces it thinks could travel. This spec sorts them into eight Shared Shelf kits, says what stays case art, and lists Black Lantern's own Season 2 kit: the yellow creep, Carcosa and the Season 2 board.

Merging it is Keegan's OK for the Shelf pieces below to go on the Shelf (Art → Save every asset). The yellow creep and Carcosa never go on the Shelf: spec 026 keeps the Season 2 look Black Lantern's own.

Season 2's cases play in any order, so no piece has one fixed case that draws it. Each piece lists every case that uses it, and **whichever of those cases' part A is built first draws it onto the Shelf**. The others reuse it.

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `games/black-lantern/bible.md` | Art → Direction | One case, one set of art; generic pieces can travel; existing CC0 assets first; save every asset |
| `games/black-lantern/bible.md` | Art → Shared Shelf | The pieces in use; the Shelf is add-only; Black Lantern paints Shelf pieces with its own palette |
| `games/black-lantern/bible.md` | Art → Palette; Light and mood; Maps | Base palette, day and night, lantern light, low SAN, 3/4 view at Wide scale |
| `games/black-lantern/bible.md` | Art → Season 2 look | The yellow creep, Carcosa, its colors, always readable, signs are our own |
| `games/black-lantern/bible.md` | Story → Season 2 | Sources: Chambers (1895) and Bierce only |
| `games/black-lantern/specs/012-summer-art-kits.md` | The rule for what goes on the Shelf; kits 1–7 | The Shelf rule this spec follows; summer, night light, houses and cars, interiors, the fair booth |
| `games/black-lantern/specs/017-spring-art-kits.md`, `019-winter-city-art-kits.md`, `021-dead-air-art-kits.md` | The kits | Kits 8–16, which Season 2's cases reuse (spring, fog, clinic, winter, electronics, Deep South) |
| `games/black-lantern/specs/024-seasonal-case-board.md` | Step 8 | Season 2's board set, built with these kits |
| `games/black-lantern/specs/026-reality-shift-tools.md` | Toolkit; what's left for later | The Season 2 look stays Black Lantern's; Carcosa's maps and art are this step |
| `games/black-lantern/specs/027-season-2-agency-cases.md` | Season 2 additions | Agency cases may reach Carcosa |
| `games/black-lantern/specs/028-still-life.md` to `033-ghost-light.md` | Art | Each case's art list and its flagged Shelf candidates |
| `studio-bible/art-style.md` | Shared Shelf | A piece moves to the Shelf only when it fits any setting; names are `game-kind-name-vN` |
| `studio-bible/studio.md` | No real brands | No real names or logos on any piece |

## The Shelf kits

Every piece is new at `v1` and follows today's naming (`shared-<group>-<name>-v1`). Each draws from palette slots like today's pieces, so each game paints it in its own colors. Before drawing any tile or simple prop, the Developer checks for a CC0 asset first (Art → Direction). Spec 012's rule for what goes on the Shelf applies: a piece goes on the Shelf when it would fit a case set somewhere else with nothing changed but the palette.

Short names in the last column: SL Still Life, SS Sunrise Service, GY Golden Years, HW High Water, PF Phase Four, GL Ghost Light. "A" is the case's part A.

### 17. Winter carnival

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-icewall-v1` | Wall of stacked ice blocks, plain and lit from inside | SL A |
| `shared-props-icearch-v1` | Ice block arch to walk through | SL A |
| `shared-props-torchline-v1` | Torch on a pole, lit and out, set in a row along a path | SL A |
| `shared-props-frozenfountain-v1` | Town fountain frozen solid, with icicles on its rim | SL A |

The carnival booths reuse spec 012's `shared-props-booth-v1` with snow on top as a case-only touch.

### 18. Churches and graveyards

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-church-v1` | Small church front: white clapboard, double doors, tall arched windows | SS A |
| `shared-props-steeple-v1` | Steeple or spire, two builds: wood frame, and brick or stone for a town church or a college chapel | SL A, SS A or GL A |
| `shared-props-pews-v1` | Row of church pews, with an aisle runner | SS A |
| `shared-props-pulpit-v1` | Pulpit with a lectern and a plain cross-free front panel, so any church or hall can use it | SS A |
| `shared-props-headstones-v1` | Headstones in four shapes (round top, flat, cross, leaning old one) and a small stone wall corner | SS A |
| `shared-props-irongate-v1` | Iron graveyard gate, open and shut, that sits in the Shelf fence or stone wall | SS A |

### 19. Spring bloom

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-props-dogwood-v1` | Dogwood in white bloom, two sizes | SS A |
| `shared-props-redbud-v1` | Redbud in pink bloom, two sizes | SS A |

### 20. Desert

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-gravel-v1` | Desert gravel yard, with edging and a few stones | GY A |
| `shared-props-saguaro-v1` | Saguaro cactus, one arm and three arms | GY A |
| `shared-props-paloverde-v1` | Palo verde tree, green bark and thin crown | GY A |
| `shared-tiles-stucco-v1` | Stucco wall in sand and terracotta, with a flat roof edge and a clay tile edge | GY A |
| `shared-props-golfcart-v1` | Golf cart, plain, with a canopy | GY A |

### 21. Care home

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-props-handrail-v1` | Wall handrail for halls, straight and corner | GY A |
| `shared-props-nursestation-v1` | Nurses' station: a low counter with a monitor and a call board | GY A |
| `shared-props-lounge-v1` | TV lounge set: armchairs, a side table and a wall TV | GY A |

The hall itself is built from the Shelf floor, inner wall and number door tiles plus the handrail, and spec 017's clinic kit gives the beds and waiting chairs.

### 22. River

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-river-v1` | River water, calm and high and fast, with bank edges | HW A |
| `shared-tiles-levee-v1` | Grass levee with a top path and riprap on the water side | HW A |
| `shared-tiles-lockwall-v1` | Concrete lock wall with mooring bollards and ladder rungs, chamber full and drained | HW A |
| `shared-props-damgate-v1` | Dam gate bay with its machinery house on top, gate open and shut | HW A |
| `shared-props-towboat-v1` | Towboat with a tall pilothouse, plain hull, no company name | HW A |
| `shared-props-barge-v1` | Barge, covered and open, empty and loaded, made to lash together in a row | HW A |
| `shared-effects-waterfog-v1` | Low fog that lies on water only, light and heavy | HW A |

The bait shop, grain terminal and floodlights reuse spec 012's storefront and spec 012's work light; the grain bins are case art (see below).

### 23. New subdivision

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-tracthouse-v1` | New two-story house front with a garage door, four floor plans, beige and grey | PF A |
| `shared-props-stakedtree-v1` | Young tree tied to two stakes | PF A |
| `shared-tiles-framing-v1` | House under construction in three stages: slab, bare framing, framing with house wrap | PF A |
| `shared-props-buildsite-v1` | Building site props: lumber stack, a portable toilet, a sawhorse with a sign blank, orange fence | PF A |
| `shared-props-mailkiosk-v1` | Cluster mailbox kiosk | PF A |
| `shared-props-surveyflag-v1` | Survey stake with a small flag, in a row | PF A |
| `shared-tiles-sod-v1` | Fresh sod in strips, and dry brown hillside beyond | PF A |
| `shared-effects-smokehaze-v1` | Wildfire smoke haze that turns the sky and light orange, light and heavy | PF A |

### 24. Campus and theater

| File | Piece | First drawn in |
| --- | --- | --- |
| `shared-tiles-brickhall-v1` | Two- and three-story brick hall front with white trim and tall windows | GL A |
| `shared-tiles-stage-v1` | Stage boards with an apron and footlights, seen from the house and from the wings | GL A |
| `shared-props-curtain-v1` | Stage curtain, open and closed, plus side legs | GL A |
| `shared-props-ghostlight-v1` | Ghost light: a bare bulb in a cage on a stand, lit and out | GL A |
| `shared-props-theaterseats-v1` | Rows of theater seats, with an aisle | GL A |
| `shared-tiles-dormhall-v1` | Dorm hallway: carpet, a bulletin board and a fire door, using the Shelf number doors | GL A |

The chapel uses kit 18's brick steeple. The maples and falling leaves are today's autumn pieces.

## Stays case art

These carry a case's story, its town or its townsfolk, so they stay on that case's Asset Library page:

- **Still Life:** the ice palace itself and its figures, the carnival's banner and stalls' signs, the Thibodeau workshop, the mill and its name.
- **Sunrise Service:** Little Zion's name board, the other church on the far side of the door, the crossroads store, the parsonage.
- **Golden Years:** the Desert Rose sign and courtyard fountain, the past rooms, the residents' things.
- **High Water:** the Lock Tender's front and sign, the grain terminal and its bins, the control house's inside, the drowned men.
- **Phase Four:** the Brightwater Meadows entry sign, the sales office, the finished house on Phase 4, the doors that open wrong.
- **Ghost Light:** the Whitlow Theater's front and marquee, the costume trunk and the script, the changed rooms, the costume shop.
- **Every case:** any monster, any keepsake, any sign of the yellow creep.

## Black Lantern's own Season 2 kit (never on the Shelf)

Drawn from Art → Season 2 look and its approved mockup, with its five colors (tarnished, pallid, pallid glow, bruise, lake). Filed on the Asset Library's core page under a Season 2 heading, so every Season 2 case and agency case draws from one copy. **Whichever Season 2 case or agency case is built first draws each piece.**

### 25. The yellow creep

| Piece | What it is |
| --- | --- |
| Creep light | Lamp and window light swapped from warm mustard to tarnished and pallid, in four strengths: early, early to middle, middle, late (each case spec names its own) |
| Creep film | The faint yellow film over the scene at night, in the same four strengths |
| Creep signs | Small dressing pieces, each drawn fresh: a chalked sign (three shapes, never the Yellow Sign as anyone else drew it), a playbill on a wall or in a window, a yellow rag, a yellow ribbon, a yellow scarf, glasses catching the light on a person sprite |

The creep sits on top of each case's own light, never under the lantern's: the lead's lantern lights as usual, and text, the HUD, people and usable things are never hidden. Low SAN still sours toward SAN pink and cyan on top.

### 26. Carcosa

| Piece | What it is |
| --- | --- |
| Lake shore | Grey lake water (lake `#56636a`) and its shore, still, with no reflection of the sky |
| Sky | Black stars (bruise `#120d14`) on a dim sky, and two low suns: the larger pallid, the smaller tarnished |
| Far shore | Dark towers with tatters, as a backdrop strip, never walkable |
| Something from home | A familiar piece half-sunk or out of place (the mockup's street lamp first), swappable so each visit can borrow a piece from the case that led there |
| NIGHT tag | The HUD's NIGHT tag reading `???` |

Carcosa is drawn at Wide scale like any map, and every Carcosa map keeps its way back to a known area (spec 026). Spec 033's rule holds: none of these pieces appears in Ghost Light's changed rooms.

### 27. Season 2 board

Spec 024 step 8's set: the sallow cork and frame colors, the ticket stub, the two playbill pages and the torn one, the yellow tatter and thread, and the brass pins. Built with this kit, then ticked on its own To do line.

## What to build

No build item of its own. Each case's part A draws the kits above, the same way as spec 012:

- Draw each Shelf piece onto the Shared Shelf first as `v1`, then use it in the case, so the case and the Shelf never hold two copies.
- Add each Shelf piece to Art → Shared Shelf's "in use" table and log it in `changelog.md`, as the bible's Shared Shelf section says.
- Draw each kit 25–27 piece onto the Asset Library's core page first, then use it.
- The smoke haze and the water fog must keep every walkable tile and the party readable on the iPhone SE screen; they hide distance, never the ground under the party.
- Rushlight and Life After can pick up any Shelf piece later; nothing here changes either game.

## Must stay true

- Still Harvest looks exactly the same: it stays on today's 21 pieces at v1. Season 1 cases look the same.
- No existing Shelf piece changes. Add-only.
- No real brand names, company names or logos on any piece.
- The yellow creep and Carcosa stay Black Lantern's and never go on the Shelf.
- Every sign, glyph and playbill is drawn fresh. Nothing copies the Yellow Sign as Delta Green, Chaosium or other later works drew it, and nothing comes from *Impossible Landscapes*.
- Nothing a player could only learn by playing appears here.

## Done when

- Each Season 2 case's part A is ticked, and every Shelf piece it uses is on the Shelf at v1 and listed in Art → Shared Shelf.
- Kits 25–27 are on the Asset Library's core page once the first Season 2 case or agency case that needs each piece is built.
- With this spec merged, Season 2 readiness 7 is ticked, and so is Season 2 readiness, since all seven steps are done.
