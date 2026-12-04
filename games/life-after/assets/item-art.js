// Life After item icons: every item in items.md as a 20 x 20 pixel icon for the Bag (spec 002, 8), drawn in code.
// The style is mockup 07 v2's (approved Nov 25, 2026): flat four-tone shapes lit from one light at the upper left, with
// the game's selective outline. The ten icons the mockup drew (beans, ravioli, soda, water, the bat, the flashlight,
// the can opener, the painkillers, duct tape, rags) are copied from it; the rest are drawn the same way.
//   LAIC.draw(g, id, x, y)   draws an item's icon with its top-left at x, y
//   LAIC.get(id)             the icon's 20 x 20 canvas (cached)
(function () {
  var P = LA.P, R = LA.R, px = LA.px, vol = LA.vol, box = LA.box, ramp = LA.ramp;
  var MET = ['#d8d8d0', '#b4b4ac', '#8e8e86', '#64645e'], WOOD = ['#e8c88a', '#c8a060', '#9a7444', '#6a4e2e'];
  var DARK = ['#74746c', '#5e5e58', '#46464a', '#2e2e32'], BLACK = ['#5a5a5e', '#3e3e44', '#2a2a2e', '#18181c'];
  var PAPER = ['#f8f4ea', '#e8e0d0', '#c8c0b0', '#9a9488'], RED = ['#e07a46', '#c8602e', '#9a4426', '#6e301c'];
  var GREEN = ['#8ca060', '#6e8a4a', '#56703a', '#3e5228'], BLUE = ['#9ab8d0', '#6a86a0', '#4e6a86', '#344c62'];
  var BROWN = ['#a87e5a', '#84603e', '#644630', '#463222'], GLASS = ['#cfe2ee', '#9ab8d0', '#6e8eaa', '#4e6a86'];

  // ---- shapes ----
  function can(g, lab, x, y, w, h) { box(g, x, y, w, h, MET); R(g, MET[0], x, y, w, 1); R(g, MET[3], x, y + h - 1, w, 1); for (var i = x; i < x + w; i += 2) px(g, MET[2], i, y + 1); box(g, x, y + 3, w, h - 6, lab); }
  // a stick from the lower left to the upper right, t pixels thick, len long: light on its upper-left edge
  function diag(g, x0, y0, len, t, rp) { for (var i = 0; i < len; i++) for (var k = 0; k < t; k++) px(g, k === 0 ? rp[0] : k === t - 1 ? rp[3] : rp[1], x0 + i + k, y0 - i); }
  function bottle(g, rp, cap, x) { x = x || 6; box(g, x, 7, 8, 11, rp); box(g, x + 2, 3, 4, 4, rp); box(g, x + 2, 1, 4, 2, cap); R(g, rp[0], x + 1, 8, 1, 7); }
  function book(g, rp, x, y, w, h) { box(g, x, y, w, h, rp); R(g, PAPER[1], x + w - 2, y + 1, 2, h - 2); R(g, PAPER[2], x + w - 1, y + 1, 1, h - 2); R(g, rp[3], x, y, 1, h); }
  function boxAmmo(g, rp, tip) { box(g, 3, 9, 14, 9, rp); R(g, PAPER[1], 5, 12, 10, 3); for (var i = 0; i < 5; i++) { box(g, 4 + i * 3, 4, 2, 5, ['#e8c060', '#c89a40', '#9a7430', '#6e5220']); R(g, tip, 4 + i * 3, 3, 2, 1); } }
  function cassette(g, x, y, rp) { box(g, x, y, 14, 9, rp || BLACK); R(g, PAPER[1], x + 2, y + 1, 10, 4); R(g, '#c8503a', x + 2, y + 2, 10, 1); R(g, BLACK[3], x + 3, y + 5, 8, 3); px(g, MET[1], x + 4, y + 6); px(g, MET[1], x + 9, y + 6); }
  function bag(g, rp, x, y, w, h) { box(g, x, y, w, h, rp); R(g, rp[0], x, y, w, 1); R(g, rp[3], x, y + h - 1, w, 1); }
  function gun(g, body, stock, len, y) {
    box(g, 20 - len, y, len - 2, 3, body); R(g, body[0], 20 - len, y, len - 2, 1);
    if (stock) { box(g, 1, y + 1, 7, 4, stock); R(g, stock[3], 1, y + 5, 3, 1); }
    R(g, body[2], 9, y + 3, 2, 3);
  }
  function cells(g, rp, n, w, h) { for (var i = 0; i < n; i++) { var x = 3 + i * (w + 1); box(g, x, 18 - h, w, h, rp); R(g, MET[1], x + 1, 17 - h, w - 2, 1); R(g, '#c8a040', x, 18 - h + 2, w, 2); } }

  var DRAW = {
    // ---- the mockup's ten (07 bag v2) ----
    beans: function (g) { can(g, RED, 4, 2, 12, 16); vol(g, 10, 10, 3, 2.2, ['#f0dcb0', '#d8c08a', '#b8a070', '#8a7650']); px(g, '#6e301c', 9, 10); },
    ravioli: function (g) { can(g, GREEN, 4, 3, 12, 15); R(g, '#f0d890', 7, 8, 6, 5); R(g, '#d8b868', 7, 12, 6, 1); R(g, '#d8b868', 12, 8, 1, 5); px(g, '#c8503a', 9, 10); px(g, '#c8503a', 10, 10); },
    soda: function (g) { box(g, 6, 2, 9, 16, ['#e8704a', '#c8502e', '#a03a22', '#74281a']); R(g, MET[1], 6, 2, 9, 2); R(g, MET[3], 6, 17, 9, 1); R(g, '#f0ead8', 6, 8, 9, 3); R(g, '#c8502e', 9, 9, 3, 1); px(g, MET[0], 9, 2); },
    water: function (g) { box(g, 6, 5, 8, 13, GLASS); box(g, 7, 3, 6, 2, GLASS); box(g, 8, 1, 4, 2, ['#f0f0e8', '#d8d8d0', '#b4b4ac', '#8e8e86']); R(g, '#46647e', 6, 10, 8, 4); R(g, '#7ea6c0', 6, 10, 8, 1); R(g, '#f0f0e8', 8, 6, 1, 3); },
    bat: function (g) { for (var i = 0; i < 15; i++) { var t = i < 6 ? 2 : i < 11 ? 3 : 4, cx = 3 + i, cy = 17 - i; for (var k = 0; k < t; k++) px(g, k === 0 ? WOOD[0] : k === t - 1 ? WOOD[3] : WOOD[1], cx + k, cy); } R(g, '#3a2c24', 2, 16, 4, 2); R(g, '#5e4a3a', 3, 15, 3, 1); px(g, WOOD[0], 16, 3); },
    flashlight: function (g) { box(g, 2, 8, 10, 5, DARK); box(g, 11, 6, 5, 9, ['#8a8a80', '#74746c', '#5e5e58', '#46464a']); R(g, '#ffe8a0', 16, 7, 2, 7); R(g, '#fff6d0', 16, 8, 1, 3); R(g, '#c8503a', 6, 8, 2, 1); for (var i = 3; i < 10; i += 2) px(g, '#2e2e32', i, 12); },
    canopener: function (g) { box(g, 3, 4, 4, 13, MET); box(g, 9, 4, 4, 13, MET); R(g, '#b4582e', 3, 12, 4, 5); R(g, '#b4582e', 9, 12, 4, 5); R(g, '#d06a3a', 3, 12, 1, 5); R(g, '#d06a3a', 9, 12, 1, 5); vol(g, 14, 5, 3, 3, MET); px(g, MET[3], 14, 5); R(g, MET[2], 6, 6, 4, 2); },
    painkillers: function (g) { box(g, 5, 6, 10, 12, ['#e8a050', '#c87a30', '#9a5a22', '#6e3e18']); box(g, 4, 2, 12, 4, PAPER); R(g, '#f0ead8', 6, 9, 8, 5); R(g, '#c8503a', 7, 10, 6, 1); R(g, '#8a8478', 7, 12, 5, 1); },
    ducttape: function (g) { vol(g, 10, 10, 7.5, 7.5, ['#dcdedc', '#b8bcb8', '#929692', '#6a6e6a']); vol(g, 10, 10, 3.2, 3.2, ['#c09a64', '#a6824e', '#86683c', '#5e4a2a']); g.clearRect(9, 9, 2, 2); R(g, '#b8bcb8', 14, 15, 4, 4); R(g, '#929692', 14, 18, 4, 1); },
    rags: function (g) { box(g, 2, 11, 16, 6, ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); box(g, 4, 7, 12, 5, BLUE); box(g, 6, 4, 8, 4, RED); R(g, '#74705e', 5, 14, 10, 1); R(g, '#344c62', 6, 10, 8, 1); },

    // ---- food ----
    cereal: function (g) { box(g, 5, 2, 10, 16, ['#f0d060', '#e0b030', '#b88a20', '#8a6418']); R(g, '#c8503a', 5, 5, 10, 3); R(g, '#f8f0d8', 6, 10, 2, 2); R(g, '#f8f0d8', 9, 12, 2, 2); R(g, '#f8f0d8', 11, 9, 2, 2); R(g, '#8a6418', 5, 2, 10, 1); },
    jerky: function (g) { bag(g, BROWN, 4, 4, 12, 14); R(g, '#e8c060', 5, 8, 10, 5); R(g, '#8a2a1e', 6, 9, 8, 1); R(g, '#8a2a1e', 6, 11, 5, 1); R(g, BROWN[3], 4, 4, 12, 2); for (var i = 4; i < 16; i += 2) px(g, BROWN[0], i, 4); },
    eggs: function (g) { box(g, 2, 11, 16, 6, ['#c8c0a8', '#aaa290', '#8a8474', '#6a6658']); [4, 9, 14].forEach(function (x) { vol(g, x, 10, 2.3, 3, ['#f8f0e0', '#e8dcc0', '#c8b898', '#a08e70']); }); },
    veg: function (g) { for (var i = 0; i < 10; i++) { var w = Math.max(1, 4 - (i >> 2)); R(g, i % 3 ? '#e07a2e' : '#c8602e', 6 + i, 8 + i - (w >> 1), 1, w); } box(g, 3, 3, 4, 5, GREEN); box(g, 6, 2, 3, 5, GREEN); },
    rawmeat: function (g) { vol(g, 10, 11, 7, 5, ['#e07a7a', '#c84a4a', '#9a2e30', '#6e1e20']); vol(g, 8, 10, 2.5, 1.6, ['#f8e8e0', '#f0d8c8', '#d8b8a8', '#a88878']); R(g, '#f0e8d8', 15, 9, 3, 2); },
    berries: function (g) { [[7, 9], [11, 8], [9, 12], [13, 12], [6, 13], [10, 15]].forEach(function (b) { vol(g, b[0], b[1], 2.2, 2.2, ['#8a6ab4', '#6a4a94', '#4e3474', '#342250']); }); box(g, 9, 3, 2, 4, GREEN); R(g, GREEN[1], 11, 4, 3, 2); },
    spoiled: function (g) { can(g, ['#9aa070', '#7e8456', '#626842', '#464a2e'], 4, 4, 12, 14); R(g, '#464a2e', 4, 9, 2, 2); px(g, BLACK[3], 3, 2); px(g, BLACK[3], 15, 1); px(g, BLACK[3], 17, 4); },
    chocolate: function (g) { box(g, 3, 6, 14, 9, ['#8a5a3a', '#6a4028', '#4e2e1c', '#341e12']); R(g, '#c8503a', 3, 6, 6, 9); R(g, '#e07a46', 3, 6, 6, 1); R(g, '#f0d890', 4, 9, 4, 2); for (var i = 10; i < 17; i += 3) R(g, '#341e12', i, 7, 1, 7); },

    // ---- medicine ----
    bandage: function (g) { vol(g, 9, 10, 6, 6, PAPER); vol(g, 9, 10, 2, 2, PAPER.slice().reverse()); box(g, 13, 13, 5, 4, PAPER); },
    alcohol: function (g) { bottle(g, ['#f0f0e8', '#d8d8d0', '#b4b4ac', '#8e8e86'], BLUE); R(g, '#4e6a86', 7, 10, 6, 4); R(g, '#f0f0e8', 8, 11, 4, 1); },
    antibiotics: function (g) { box(g, 5, 6, 10, 12, PAPER); box(g, 4, 2, 12, 4, BLUE); R(g, '#6a86a0', 6, 9, 8, 5); R(g, '#f8f4ea', 9, 10, 2, 3); R(g, '#f8f4ea', 8, 11, 4, 1); },
    splint: function (g) { box(g, 4, 2, 4, 16, WOOD); box(g, 12, 2, 4, 16, WOOD); R(g, '#c8503a', 3, 6, 14, 2); R(g, '#c8503a', 3, 13, 14, 2); R(g, '#9a3a22', 3, 7, 14, 1); R(g, '#9a3a22', 3, 14, 14, 1); },
    firstaid: function (g) { box(g, 2, 5, 16, 12, PAPER); R(g, PAPER[3], 7, 3, 6, 2); R(g, '#c8503a', 8, 7, 4, 8); R(g, '#c8503a', 6, 9, 8, 4); },
    cure: function (g) { [5, 11].forEach(function (x) { box(g, x, 6, 4, 12, ['#e8f0f0', '#c0d0d4', '#98aab0', '#6e8088']); box(g, x, 3, 4, 3, BLACK); R(g, '#d8e8b0', x + 1, 11, 2, 6); }); },
    willowTea: function (g) { box(g, 4, 8, 10, 10, ['#e8e0d0', '#c8c0b0', '#a8a090', '#7a7468']); R(g, '#8a6a3a', 5, 9, 8, 2); R(g, '#a8a090', 14, 10, 3, 5); R(g, '#e8e0d0', 15, 11, 1, 3); px(g, MET[1], 7, 5); px(g, MET[1], 8, 4); px(g, MET[1], 10, 5); px(g, MET[1], 11, 3); },
    yarrow: function (g) { box(g, 3, 9, 14, 8, ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); box(g, 5, 4, 3, 6, GREEN); box(g, 9, 3, 3, 7, GREEN); box(g, 13, 5, 3, 5, GREEN); R(g, '#f0ead8', 9, 2, 3, 1); R(g, '#74705e', 3, 12, 14, 1); },
    pills: function (g) { box(g, 3, 4, 14, 12, ['#d8e0f0', '#b8c4dc', '#98a6c4', '#6e7c9a']); for (var j = 0; j < 2; j++) for (var i = 0; i < 3; i++) vol(g, 6 + i * 4, 8 + j * 4, 1.6, 1.6, ['#8a9ae0', '#6a7ac8', '#4e5ca0', '#344078']); },
    ragbandage: function (g) { vol(g, 9, 10, 6, 6, ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); vol(g, 9, 10, 2, 2, ['#74705e', '#9a9480', '#bcb59c', '#d8d0b8']); box(g, 13, 13, 5, 4, ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); R(g, '#6a86a0', 5, 8, 8, 1); },

    // ---- weapons ----
    knife: function (g) { diag(g, 3, 17, 6, 2, BLACK); diag(g, 9, 11, 9, 2, MET); px(g, MET[0], 18, 2); },
    nailbat: function (g) { DRAW.bat(g); [[8, 10], [10, 7], [12, 5], [14, 6], [11, 9]].forEach(function (n) { px(g, MET[0], n[0], n[1]); px(g, MET[3], n[0] + 1, n[1] - 1); }); },
    pipe: function (g) { diag(g, 3, 17, 15, 3, MET); R(g, MET[2], 2, 15, 3, 3); R(g, MET[2], 16, 2, 3, 3); },
    fireaxe: function (g) { diag(g, 3, 18, 14, 2, ['#e07a46', '#c8503a', '#9a3a22', '#6e2818']); box(g, 12, 1, 7, 6, MET); R(g, MET[0], 18, 1, 1, 6); R(g, '#c8503a', 12, 3, 3, 2); },
    machete: function (g) { diag(g, 3, 17, 5, 2, BLACK); diag(g, 8, 12, 10, 3, MET); px(g, MET[0], 17, 2); },
    hatchet: function (g) { diag(g, 4, 17, 11, 2, WOOD); box(g, 12, 3, 6, 6, MET); R(g, MET[0], 17, 3, 1, 6); },
    golfclub: function (g) { diag(g, 5, 15, 13, 1, MET); R(g, BLACK[1], 16, 2, 3, 4); box(g, 2, 15, 6, 3, MET); R(g, MET[0], 2, 15, 6, 1); },
    shovel: function (g) { diag(g, 6, 13, 12, 2, WOOD); R(g, BLACK[1], 16, 1, 4, 2); box(g, 2, 12, 6, 7, MET); R(g, MET[3], 4, 18, 2, 1); },
    hockey: function (g) { diag(g, 6, 14, 12, 2, ['#e8e0d0', '#c8c0b0', '#a8a090', '#7a7468']); box(g, 1, 14, 8, 3, BLACK); R(g, '#c8503a', 12, 6, 3, 1); },
    pitchfork: function (g) { diag(g, 2, 18, 11, 2, WOOD); box(g, 11, 4, 4, 4, MET); for (var i = 0; i < 3; i++) diag(g, 13 + i * 2 - 2, 6 - i * 0, 5, 1, MET); },
    cleaver: function (g) { diag(g, 3, 17, 6, 2, WOOD); box(g, 8, 3, 9, 9, MET); R(g, MET[0], 8, 3, 9, 1); R(g, MET[3], 8, 11, 9, 1); px(g, MET[3], 14, 5); },
    rifle: function (g) { gun(g, DARK, WOOD, 18, 8); },
    revolver: function (g) { box(g, 7, 6, 11, 3, MET); vol(g, 8, 8, 3, 3, MET); box(g, 3, 9, 4, 8, WOOD); R(g, MET[2], 7, 11, 3, 2); },
    bow: function (g) { g.strokeStyle = WOOD[2]; g.lineWidth = 2; g.beginPath(); g.arc(4, 10, 10, -1.2, 1.2); g.stroke(); R(g, PAPER[2], 7, 1, 1, 18); },
    shotgun: function (g) { gun(g, DARK, BROWN, 18, 7); box(g, 11, 10, 5, 2, BROWN); },
    pistol: function (g) { box(g, 5, 6, 12, 4, BLACK); R(g, BLACK[0], 5, 6, 12, 1); box(g, 6, 10, 4, 8, BLACK); R(g, BLACK[2], 10, 10, 2, 2); },
    rifleAmmo: function (g) { boxAmmo(g, GREEN, '#b4805a'); },
    revolverAmmo: function (g) { boxAmmo(g, BLUE, '#b4805a'); },
    pistolAmmo: function (g) { boxAmmo(g, DARK, '#b4805a'); },
    shells: function (g) { box(g, 3, 9, 14, 9, RED); R(g, PAPER[1], 5, 12, 10, 3); for (var i = 0; i < 4; i++) { box(g, 4 + i * 3.5, 3, 3, 6, ['#e07a46', '#c8502e', '#9a3a22', '#6e2818']); R(g, '#e8c060', 4 + i * 3.5, 7, 3, 2); } },
    arrows: function (g) { for (var i = 0; i < 3; i++) { diag(g, 3 + i * 2, 18, 13, 1, WOOD); px(g, MET[1], 16 + i * 2, 4); px(g, MET[0], 17 + i * 2, 4); R(g, '#c8503a', 3 + i * 2, 16, 2, 2); } },

    // ---- tools and light ----
    batteriesD: function (g) { cells(g, ['#5e5e58', '#46464a', '#2e2e32', '#1c1c20'], 2, 6, 13); },
    batteriesAA: function (g) { cells(g, ['#c8a040', '#a88030', '#7a5a20', '#5a4018'], 4, 3, 11); },
    crowbar: function (g) { diag(g, 3, 17, 14, 2, ['#e07a46', '#c8302e', '#9a2222', '#6e1818']); R(g, '#c8302e', 15, 2, 4, 2); R(g, '#9a2222', 18, 4, 1, 2); R(g, '#6e1818', 2, 16, 2, 3); },
    lockpicks: function (g) { bag(g, BLACK, 3, 8, 14, 9); for (var i = 0; i < 4; i++) R(g, MET[i % 2], 5 + i * 3, 2, 1, 7); px(g, MET[0], 6, 2); px(g, MET[0], 12, 3); },
    hammer: function (g) { diag(g, 3, 17, 10, 2, WOOD); box(g, 9, 3, 9, 4, DARK); R(g, DARK[0], 9, 3, 9, 1); R(g, DARK[3], 17, 4, 1, 2); },
    // nails (Keegan, Dec 2, 2026): a torn paper box with a spill of nails in front
    nails: function (g) { box(g, 4, 6, 11, 10, PAPER); R(g, '#c8503a', 5, 9, 9, 3); R(g, PAPER[0], 6, 10, 2, 1); R(g, PAPER[3], 4, 6, 11, 1); [[3, 15, 0], [7, 16, 1], [12, 15, 0], [16, 13, 1], [15, 17, 0]].forEach(function (n) { if (n[2]) { R(g, MET[1], n[0], n[1], 4, 1); R(g, MET[0], n[0], n[1] - 1, 1, 3); } else { R(g, MET[1], n[0] + 1, n[1] - 3, 1, 4); R(g, MET[0], n[0], n[1] - 3, 3, 1); } }); for (var i = 0; i < 3; i++) { R(g, MET[0], 6 + i * 3, 3, 1, 3); R(g, MET[1], 5 + i * 3, 3, 3, 1); } },
    lighter: function (g) { box(g, 7, 6, 7, 12, ['#e07a46', '#c8302e', '#9a2222', '#6e1818']); box(g, 7, 3, 7, 3, MET); px(g, '#ffd070', 9, 1); px(g, '#ffb43a', 9, 2); },
    radio: function (g) { box(g, 2, 7, 16, 11, BLACK); R(g, MET[2], 4, 9, 7, 7); for (var j = 9; j < 16; j += 2) R(g, BLACK[3], 4, j, 7, 1); R(g, '#e8c060', 12, 9, 4, 2); vol(g, 14, 14, 1.6, 1.6, MET); R(g, MET[1], 15, 1, 1, 6); },
    roadmap: function (g) { [[2, '#e8e0d0'], [7, '#d8d0c0'], [12, '#e8e0d0']].forEach(function (f) { R(g, f[1], f[0], 4, 6, 13); }); R(g, '#c8503a', 3, 9, 15, 1); R(g, '#4e6a86', 9, 5, 1, 11); R(g, '#8ca060', 13, 12, 3, 3); R(g, '#a8a090', 7, 4, 1, 13); R(g, '#a8a090', 12, 4, 1, 13); },
    fieldguide: function (g) { book(g, GREEN, 4, 2, 12, 16); R(g, '#e8d890', 6, 5, 6, 4); px(g, GREEN[3], 8, 6); px(g, GREEN[3], 9, 7); },
    rod: function (g) { diag(g, 2, 18, 16, 1, BLACK); vol(g, 6, 13, 2.2, 2.2, MET); g.strokeStyle = PAPER[2]; g.lineWidth = 1; g.beginPath(); g.moveTo(17.5, 2.5); g.lineTo(17.5, 12); g.stroke(); px(g, '#c8503a', 17, 12); },
    snare: function (g) { g.strokeStyle = MET[1]; g.lineWidth = 1; [7, 5, 3].forEach(function (r) { g.beginPath(); g.ellipse(10, 11, r + 1, r * 0.8, 0, 0, 7); g.stroke(); }); R(g, MET[0], 15, 4, 1, 6); },
    seeds: function (g) { box(g, 4, 3, 12, 15, PAPER); R(g, '#8ca060', 5, 6, 10, 7); vol(g, 10, 9, 2.5, 2.5, ['#f0d060', '#e0b030', '#b88a20', '#8a6418']); R(g, '#6e8a4a', 5, 15, 10, 1); },
    feed: function (g) { bag(g, ['#d8c898', '#bca878', '#9a8858', '#746440'], 3, 4, 14, 14); R(g, '#9a8858', 6, 2, 8, 2); R(g, '#c8503a', 6, 9, 8, 3); },

    // ---- bags ----
    fannypack: function (g) { box(g, 1, 9, 18, 2, BLACK); bag(g, ['#8a6ab4', '#6a4a94', '#4e3474', '#342250'], 4, 7, 12, 8); R(g, MET[1], 5, 9, 10, 1); R(g, '#3ff0e8', 12, 12, 3, 1); },
    backpack: function (g) { bag(g, RED, 4, 4, 12, 14); box(g, 6, 11, 8, 6, ['#d06a3a', '#b4582e', '#8a4028', '#6a3424']); R(g, BLACK[2], 7, 2, 6, 2); R(g, MET[1], 6, 11, 8, 1); },
    duffel: function (g) { vol(g, 10, 12, 9, 5, ['#6e8a6a', '#56704e', '#42583e', '#2e3e2a']); R(g, BLACK[2], 6, 5, 8, 2); R(g, BLACK[2], 6, 5, 1, 4); R(g, BLACK[2], 13, 5, 1, 4); R(g, MET[1], 4, 11, 12, 1); },
    hikingpack: function (g) { bag(g, BLUE, 4, 2, 12, 16); box(g, 5, 10, 10, 6, ['#e8b050', '#c88a30', '#9a6a22', '#6e4a18']); R(g, BLACK[2], 3, 6, 14, 1); vol(g, 10, 3, 4, 2, ['#c8503a', '#a83a2a', '#7a2a1e', '#5a1e14']); },

    // ---- vices and comforts ----
    cigarettes: function (g) { box(g, 5, 4, 10, 14, PAPER); R(g, '#c8302e', 5, 4, 10, 6); R(g, '#f8f4ea', 8, 6, 4, 2); [6, 9, 12].forEach(function (x) { R(g, '#f8f4ea', x, 1, 2, 3); R(g, '#d8a060', x, 1, 2, 1); }); },
    whiskey: function (g) { bottle(g, ['#c88a3a', '#a86a22', '#7a4a18', '#5a3412'], BLACK); R(g, '#f0e0b0', 7, 11, 6, 4); R(g, '#7a2a1e', 8, 12, 4, 1); },
    weed: function (g) { bag(g, ['#e8f0e0', '#c8d8c0', '#a8b8a0', '#7a8870'], 4, 5, 12, 13); vol(g, 10, 12, 4, 3, GREEN); R(g, '#3e5228', 4, 7, 12, 1); },

    // ---- crafting parts ----
    wood: function (g) { box(g, 2, 4, 16, 4, WOOD); box(g, 3, 9, 15, 4, ['#d8b878', '#b89050', '#8a6a3a', '#5e4428']); box(g, 2, 14, 14, 4, WOOD); px(g, WOOD[3], 6, 5); px(g, WOOD[3], 12, 15); },
    rope: function (g) { g.lineWidth = 2; [[7, '#d8c08a'], [5, '#b8a070'], [3, '#94805a']].forEach(function (r) { g.strokeStyle = r[1]; g.beginPath(); g.arc(10, 10, r[0], 0, 7); g.stroke(); }); R(g, '#b8a070', 15, 14, 4, 2); },
    bottle: function (g) { bottle(g, ['#a8d0a0', '#7aa878', '#5a8a5a', '#3e6a40'], ['#a8d0a0', '#7aa878', '#5a8a5a', '#3e6a40']); },
    gasoline: function (g) { box(g, 3, 5, 14, 13, ['#e07a46', '#c8302e', '#9a2222', '#6e1818']); R(g, '#e8c060', 3, 10, 14, 2); box(g, 13, 1, 3, 4, BLACK); R(g, '#9a2222', 5, 3, 6, 2); },
    cans: function (g) { can(g, MET, 3, 9, 7, 9); can(g, MET, 10, 9, 7, 9); can(g, MET, 6, 2, 7, 8); },

    // ---- keepsakes and 1990s finds ----
    mixtape: function (g) { cassette(g, 3, 6); R(g, '#4e6a86', 5, 8, 8, 1); },
    photo: function (g) { box(g, 3, 3, 14, 15, PAPER); R(g, '#7e9ab4', 5, 5, 10, 9); R(g, '#8ca060', 5, 11, 10, 3); vol(g, 8, 10, 1.5, 2, ['#ecc09a', '#d8a880', '#b47e5e', '#8a5a48']); vol(g, 12, 10, 1.5, 2, ['#ecc09a', '#d8a880', '#b47e5e', '#8a5a48']); },
    drawing: function (g) { box(g, 2, 3, 16, 14, PAPER); R(g, '#f0c040', 4, 5, 3, 3); R(g, '#c8503a', 9, 9, 5, 4); R(g, '#c8503a', 10, 7, 3, 2); R(g, '#4e6a86', 4, 13, 12, 1); R(g, '#6e8a4a', 5, 10, 1, 3); },
    carkeys: function (g) { g.strokeStyle = MET[1]; g.lineWidth = 1; g.beginPath(); g.arc(6.5, 6.5, 3.5, 0, 7); g.stroke(); box(g, 9, 8, 3, 8, MET); R(g, MET[2], 11, 12, 2, 1); R(g, MET[2], 11, 14, 2, 1); box(g, 4, 10, 4, 6, BLACK); R(g, '#c8503a', 5, 12, 2, 1); },
    cassette: function (g) { box(g, 3, 3, 14, 15, BLUE); R(g, BLUE[3], 5, 5, 10, 6); px(g, MET[0], 7, 8); px(g, MET[0], 12, 8); R(g, MET[1], 5, 13, 3, 3); R(g, MET[1], 9, 13, 3, 3); R(g, '#c8503a', 13, 13, 2, 3); },
    boombox: function (g) { box(g, 1, 6, 18, 11, DARK); vol(g, 5, 12, 3, 3, BLACK); vol(g, 15, 12, 3, 3, BLACK); R(g, MET[1], 8, 9, 4, 5); R(g, MET[2], 4, 3, 12, 1); R(g, MET[2], 4, 3, 1, 3); R(g, MET[2], 15, 3, 1, 3); },
    pocketpixel: function (g) { box(g, 5, 1, 10, 18, ['#c8c8c0', '#aaaaa2', '#8a8a84', '#6a6a64']); R(g, '#5a6a4a', 6, 3, 8, 6); R(g, '#8a9a6a', 7, 4, 6, 4); R(g, BLACK[2], 6, 12, 3, 1); R(g, BLACK[2], 7, 11, 1, 3); R(g, '#9a2a4a', 11, 12, 2, 2); R(g, '#9a2a4a', 13, 11, 1, 1); },
    cbradio: function (g) { box(g, 2, 9, 16, 8, BLACK); R(g, MET[1], 4, 11, 4, 2); R(g, '#e8c060', 10, 11, 6, 2); box(g, 14, 2, 4, 6, DARK); g.strokeStyle = BLACK[2]; g.beginPath(); g.moveTo(15.5, 8); g.lineTo(15.5, 9); g.stroke(); },
    camera: function (g) { box(g, 2, 6, 16, 11, ['#e8e0d0', '#c8c0b0', '#a8a090', '#7a7468']); vol(g, 9, 11, 3.5, 3.5, BLACK); vol(g, 9, 11, 1.5, 1.5, BLUE); R(g, '#c8503a', 14, 8, 2, 2); R(g, BLACK[2], 3, 15, 14, 1); },
    vhs: function (g) { box(g, 2, 5, 16, 11, BLACK); R(g, PAPER[1], 4, 6, 12, 4); R(g, '#c8503a', 4, 7, 12, 1); R(g, BLACK[3], 5, 11, 10, 3); },
    cards: function (g) { box(g, 3, 4, 10, 13, PAPER); box(g, 7, 2, 10, 13, ['#f0e0b0', '#d8c890', '#b8a870', '#8a7a50']); R(g, '#4e6a86', 9, 4, 6, 6); vol(g, 12, 7, 1.5, 2, ['#ecc09a', '#d8a880', '#b47e5e', '#8a5a48']); R(g, '#c8503a', 9, 11, 6, 2); },
    quarters: function (g) { [[7, 12], [12, 10], [9, 7]].forEach(function (c) { vol(g, c[0], c[1], 4, 4, MET); px(g, MET[2], c[0], c[1]); }); },
    magFixer: function (g) { book(g, ['#e8b050', '#c88a30', '#9a6a22', '#6e4a18'], 4, 2, 12, 16); R(g, '#c8302e', 5, 3, 9, 3); R(g, '#4e6a86', 6, 9, 6, 5); diag(g, 7, 13, 5, 1, DARK); },
    magPrepper: function (g) { book(g, GREEN, 4, 2, 12, 16); R(g, '#e8e0d0', 5, 3, 9, 3); R(g, '#c8a060', 6, 9, 6, 5); R(g, '#7a5a30', 7, 11, 4, 1); },
    key: function (g) { g.strokeStyle = '#d8c060'; g.lineWidth = 2; g.beginPath(); g.arc(6, 10, 3.5, 0, 7); g.stroke(); box(g, 9, 9, 9, 2, ['#f0d880', '#d8c060', '#a89040', '#7a6830']); R(g, '#a89040', 14, 11, 2, 3); R(g, '#a89040', 17, 11, 1, 2); R(g, '#c8503a', 1, 3, 4, 3); },

    // ---- things you make (items.md, Crafting parts and first recipes) ----
    canalarm: function (g) { R(g, '#b8a070', 1, 5, 18, 1); [3, 9, 15].forEach(function (x, i) { R(g, '#b8a070', x + 1, 5, 1, 3 + i); can(g, MET, x, 8 + i, 4, 7); }); },
    torch: function (g) { diag(g, 3, 18, 10, 2, WOOD); vol(g, 14, 6, 4, 4, ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); R(g, '#74705e', 11, 6, 6, 1); },
    // spec 004's new finds: a bent sheet and a pipe offcut of metal scrap; a rolled mattress tied with cord
    metal: function (g) { box(g, 2, 8, 12, 9, MET); R(g, MET[0], 2, 8, 12, 1); for (var i = 4; i < 13; i += 4) R(g, MET[2], i, 9, 1, 7); R(g, '#a8683a', 9, 13, 3, 2); box(g, 10, 4, 8, 4, DARK); R(g, DARK[0], 10, 4, 8, 1); R(g, DARK[3], 17, 4, 1, 4); },
    mattress: function (g) { vol(g, 10, 11, 8, 6, ['#ece6d8', '#d2ccbe', '#b0a898', '#86806e']); for (var i = 4; i < 17; i += 3) R(g, '#b0a898', i, 8, 1, 7); R(g, '#c8503a', 6, 6, 1, 11); R(g, '#c8503a', 13, 6, 1, 11); },
    firebomb: function (g) { bottle(g, ['#a8d0a0', '#7aa878', '#5a8a5a', '#3e6a40'], ['#d8d0b8', '#bcb59c', '#9a9480', '#74705e']); R(g, '#e8c060', 7, 12, 6, 5); R(g, '#bcb59c', 9, 0, 3, 3); }
  };
  var cache = {};
  function get(id) {
    if (cache[id]) return cache[id];
    var m = LA.mk(20, 20), c = m[0], g = m[1];
    (DRAW[id] || DRAW.cans)(g);
    LA.outline(c, g);
    return (cache[id] = c);
  }
  window.LAIC = { get: get, draw: function (g, id, x, y) { g.drawImage(get(id), Math.round(x), Math.round(y)); }, has: function (id) { return !!DRAW[id]; } };
})();
