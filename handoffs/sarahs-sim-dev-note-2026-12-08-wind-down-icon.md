# Sarah's Sim Dev note: a pot leaf icon for Wind down together (Dec 8, 2026)

Keegan asked (Dec 8) for the **Wind down together** button in Keegan's bubble to use a pot leaf icon. It's drawn in code, like the other action icons. It needs no PixelLab gens. Preview: `mockups/gift-life-sim/finish-art-dec8/wind-down-leaf-icon-v1.png` in project files. If you're building Job 3 of `handoffs/sarahs-sim-dev-prompt-2026-12-08-finish-art.md`, do this as part of it. Otherwise do it on its own.

## The change

1. In `games/sarahs-sim/src/ui.js`, add a `leaf` icon to `AICON`. It's an 11 × 10 seven-point leaf: green `#5f8f4e` (the snack icon's stem green), and white when the button is selected, the same way other icons go white.

```js
leaf: function (c, x, y, k) {   // a pot leaf for Wind down together (Keegan, Dec 8)
  var g = k === '#fff' ? k : '#5f8f4e';
  [[0, 5, 1], [1, 4, 3], [2, 0, 1], [2, 4, 3], [2, 10, 1], [3, 1, 1], [3, 4, 3], [3, 9, 1], [4, 1, 2], [4, 4, 3], [4, 8, 2],
   [5, 2, 2], [5, 5, 1], [5, 7, 2], [6, 3, 5], [7, 0, 4], [7, 5, 1], [7, 7, 4], [8, 5, 1], [9, 5, 1]]
    .forEach(function (r) { R(x + r[1], y + r[0], r[2], 1, g); });   // [row, x, width]
},
```

2. Give the Wind down together action in Keegan's list in `ACTIONS` (`src/agents.js`) `icon: 'leaf'`.

## Rules

- Use it only on the Wind down button, never as a map bubble or anywhere else.
- It has no brand or strain marks.

## Checks

- Run `npm run check` in `games/sarahs-sim/src/` and keep it green.
- Look at Keegan's bubble at 375 × 667 and in Bigger text. The leaf must sit inside its button and must not touch the label.
- Add a changelog line. Tick nothing in the bible for this; it's a small part of Wind down together.
