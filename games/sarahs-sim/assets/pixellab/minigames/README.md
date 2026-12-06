# Cooking and chore minigame pictures (PixelLab, Dec 6, 2026)

Look approved by Keegan Dec 6 (look test v1). Every picture is `<id>.one.png` with an all-fixed part map and a recipe. None is in `art.json` yet: cooking and the chores each switch over whole when the Developer wires them (spec 012). Show each at a whole-number scale (1x on the recipe card, 2x on the plated card and in steps).

## Cooking (cooking.js)
- Plated dishes, one per recipe id: `dish-burritos`, `dish-spaghetti`, `dish-eggs`, `dish-beef` (in the pan), `dish-nachos` (in the pan), `dish-sandwiches`, `dish-subs`, `dish-ravioli`, `dish-tacos`. Replaces `dishArt`.
- Kitchen: `cast-iron-pan` (empty, for `bigPan`; the dish's bits, browning, sizzle and steam stay code on top), `cutting-board` (`boardItem`, `keeganBoard`), `chef-knife`, `utensil-rail`, `pantry-jars`, `herb-pot`. The tiled wall, shelf and cabinets stay code.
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

`extras/` holds free extra pieces from the same grid calls that nothing uses yet.
