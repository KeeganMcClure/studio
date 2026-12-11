# Cooking and chore minigame pictures (PixelLab, Dec 6, 2026)

Look approved by Keegan Dec 6 (look test v1). Every picture is `<id>.one.png` with an all-fixed part map and a recipe. Cooking and the chores are both in `art.json` and switch over whole (spec 012; the chores since Dec 11). Show each at a whole-number scale (1x on the recipe card, 2x on the plated card and in steps).

## Cooking (cooking.js)
- Plated dishes, one per recipe id: `dish-burritos`, `dish-spaghetti`, `dish-eggs`, `dish-beef` (in the pan), `dish-nachos` (in the pan), `dish-sandwiches`, `dish-subs`, `dish-ravioli`, `dish-tacos`. Replaces `dishArt`.
- Kitchen: `cast-iron-pan` (empty, for `bigPan`; the dish's bits, browning, sizzle and steam stay code on top), `cutting-board` (`boardItem`, `keeganBoard`), `chef-knife`, `utensil-rail`, `pantry-jars`, `herb-pot`. The tiled wall, shelf and cabinets stay code.
- Keegan's board props (Dec 11): `box-grater` (grating lines), `mixing-bowl-whisk` (mixing and stirring lines), `saucepan` (sauce lines; steam stays code). Keegan's call (Dec 11): the grater stands centered on the board in place of the `chef-knife`; the bowl and saucepan sit on the counter beside the board (left of it), never on it, with the board left empty. The knife stays for chopping. Mock: project files mockups/gift-life-sim/pixellab-minigames/keegan-board-props-v2.png. Spares in `extras/`: `box-grater-2`, `mixing-bowl-blue-stripe`, `mixing-bowl-spoon`, `saucepan-dark`.
- Ingredients (what's in the pan or on the board, by recipe):
  - burritos: `tortilla`, `black-beans`, `white-rice`, `shredded-cheese`, `red-salsa`
  - spaghetti: `spaghetti`, `meatball`, `tomato`, `parmesan`
  - eggs: `raw-egg`, `fried-egg`, `bread`, `toast`, `butter`, `pepper-grinder`
  - beef: `beef-raw`, `beef-seared`, `broccolini`, `shallot`, `soy-honey-sauce`, `white-rice`
  - nachos: `tortilla-chips`, `chicken-raw`, `chicken-cooked`, `red-pepper`, `peppers-and-onion`, `onion`, `black-beans`, `shredded-cheese`, `red-salsa`
  - sandwiches: `fried-egg`, `sausage-patty`, `shredded-cheese`, `hashbrown`, `english-muffin`
  - subs: `meatball`, `red-salsa` (marinara), `hoagie-roll`, `provolone`
  - ravioli: `ravioli`, `chicken-sausage`, `red-salsa`, `grated-cheese`
  - tacos: `chorizo`, `fried-egg`, `hashbrown`, `tortilla`, `green-salsa`

## Chores (chores.js)
- Mow: `lawn-mower`. Weed: `weed`, `weed-pulled`. Water: `watering-can`. Rake: `garden-rake`, `leaf-orange`, `leaf-red`, `leaf-yellow`, `leaf-brown`, `leaf-pile`. Shovel: `snow-shovel`, `snow-pile`.
- Dishes: `sink`, `plate-dirty`, `plate-clean`, `plate-stack`, `sponge`, `suds`. Vacuum: `vacuum`, `dust-bunny`. Laundry: `laundry-basket`, `shirt-flat`/`-folded`, `jeans-flat`/`-folded`, `towel-flat`/`-folded`, `sweater-flat`/`-folded`.
- Yard ground, beds, plants, fences, rowhouses, room walls and floors come from the walls/yard and furniture threads. Snow on the ground, water drops, dust puffs and sparkles stay code.
- **In `art.json` and switched on (Dec 11, 2026):** all 29 chore pieces, `kind: "minigame"`, anchored bottom centre. The chores switch over whole (`chores.js`, `SS.choreArtMissing` / `SS.choreArtOn`): pictures once every piece is listed and none failed, else all code; `?art=code` keeps the code chores. The laundry basket was delivered as `laundry-basket`, which is also the furniture's small in-room basket (the build finds the furniture folder first), so its files are renamed `chore-basket` (pixels unchanged). `plate-stack` is listed but not drawn: the rinsed stack grows one `plate-clean` per plate instead.

## The ten dishes from Keegan's cookbook (Dec 6; bible, Cooking, More dishes)
- Plated: `dish-shawarma-alfredo`, `dish-fried-chicken-sandwiches`, `dish-elote`, `dish-pot-pie`, `dish-chili-cornbread`, `dish-lasagna-soup`, `dish-sloppy-joe-skillet` (in the pan), `dish-japanese-curry`, `dish-marry-me-pasta`, `dish-butter-chicken`. Kitchen extras for them: `soup-pot`, `cornbread-pan`, `pickles-jar`, `flour-bowl`.
- Ingredients, by dish:
  - shawarma alfredo: `shawarma-chicken`, `rigatoni`, `alfredo-sauce`, `butter-stick`
  - fried chicken sandwiches: `chicken-thighs-raw`, `pickles-jar` (brine), `flour-bowl`, `whisked-egg`, `burger-bun`, `pickle-slices`, `coleslaw`, `sauce-cup`
  - elote: `corn-cob`, `corn-kernels`, `crema`, `cotija`, `chili-powder`, `lime-wedge`
  - pot pie: `chicken-cooked`, `mixed-veggies`, `yellow-onion`, `butter-stick`, `flour-bag`, `pie-crust`
  - chili and cornbread: `ground-beef-raw`, `ground-beef-browned`, `kidney-beans`, `crushed-tomatoes`, `yellow-onion`, `red-pepper`, `chili-spices`, `cornbread-pan`
  - lasagna soup: `italian-sausage`, `lasagna-noodles`, `crushed-tomatoes`, `ricotta`, `mozzarella`, `soup-pot`
  - sloppy joe skillet: `potato`, `potato-cubes`, `ground-beef-browned`, `sloppy-joe-sauce`, `red-pepper`, `shredded-cheese`
  - Japanese curry: `curry-roux`, `chicken-raw`, `potato-cubes`, `carrot`, `carrot-coins`, `yellow-onion`, `rice-bowl`
  - marry me pasta: `chicken-raw`, `penne`, `sun-dried-tomatoes`, `garlic`, `cream`, `parmesan`
  - butter chicken: `chicken-thighs-raw`, `yogurt`, `garam-masala`, `chicken-marinade`, `butter-chicken-sauce`, `garlic`, `ginger`, `rice-bowl`
- Also: `sour-cream`, `green-peas`, `herb-bunch` for garnish.
- Broth and milk (Dec 7): `chicken-broth` (pot pie and lasagna soup: Broth) and `milk-carton` (pot pie: Milk), cartons with no lettering. With these, every ingredient has a picture.

`extras/` holds free extra pieces from the same grid calls that nothing uses yet.
