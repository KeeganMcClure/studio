// Sarah's Sim: their future Philly home (spec 001, part F), as prebuilt home data. The Build screen (spec 004) isn't built
// yet, so this file says where the rooms, doors, windows and stairs are; walls come from the rooms' edges, and the drawing
// matches mockups/build-v1 so the Build tools can reuse it.
// A red-brick rowhouse, 8 tiles wide and 12 deep with the stairs along the left party wall, on a small 16 x 16 lot with the
// yard behind it. The spec says "about 8 wide and 14 deep"; 12 deep leaves a yard of 4 rows behind it on the 16-tile lot.
// No street address anywhere (bible, Homes and people).
//
// House tiles: x 0-7 left to right, y 0-11 back to front (y = 12 is the street side). Rooms are [x0, y0, x1, y1), end
// excluded. Rooms in the same group are open to each other (no wall). Openings: [x, y, axis, kind] on a tile edge, where
// axis 'x' runs from (x, y) to (x + 1, y) and axis 'y' from (x, y) to (x, y + 1); kind 'door' (a door leaf), 'arch' (an
// open doorway) or 'open' (no wall). Windows: [x, y, axis, length].
(function () {
  SS.HOMES = {
    philly: {
      id: 'philly', name: 'OUR PLACE', lot: 16, lotName: 'SMALL LOT', at: [4, 4], w: 8, d: 12,
      floors: [
        { // floor 1: living room at the front (the big window with the tree), dining nook, kitchen at the back with the back door
          rooms: [
            { id: 'kitchen', name: 'Kitchen', r: [0, 0, 8, 4], group: 'k', floor: 'check', paper: 'sage' },
            { id: 'dining', name: 'Dining nook', r: [0, 4, 8, 7], group: 'k', floor: 'planks', paper: 'nina' },   // Nina's wallpaper, in early (bible To do)
            { id: 'living', name: 'Living room', r: [0, 7, 8, 12], floor: 'planks', paper: 'rose' }
          ],
          openings: [[0, 7, 'x', 'open'], [3, 7, 'x', 'arch'], [4, 7, 'x', 'arch'], [1, 12, 'x', 'door'], [6, 0, 'x', 'door']],
          windows: [[4, 12, 'x', 3], [2, 0, 'x', 2]]
        },
        { // floor 2: a study for Keegan, a bathroom with a tub, and Sarah's craft corner
          rooms: [
            { id: 'hall2', name: 'Landing', r: [0, 0, 2, 12], floor: 'planks', paper: 'cream' },
            { id: 'bath', name: 'Bathroom', r: [2, 0, 8, 4], floor: 'tile', paper: 'blue' },
            { id: 'study', name: 'Study', r: [2, 4, 8, 8], floor: 'planks', paper: 'sage' },
            { id: 'craft', name: 'Craft corner', r: [2, 8, 8, 12], floor: 'planks', paper: 'lilac' }
          ],
          openings: [[2, 1, 'y', 'door'], [2, 5, 'y', 'door'], [2, 9, 'y', 'arch'], [2, 10, 'y', 'arch']],
          windows: [[4, 0, 'x', 2], [4, 12, 'x', 3]]
        },
        { // floor 3: their bedroom under the roof, with the window seat at the front where the cats sit
          rooms: [
            { id: 'bedroom', name: 'Bedroom', r: [0, 0, 8, 12], floor: 'planks', paper: 'rose' }
          ],
          openings: [],
          windows: [[3, 0, 'x', 2], [3, 12, 'x', 3]]
        }
      ],
      // straight flights: tiles from the bottom step to the top step on the lower floor; you step on from `from` and off at
      // `to` on the floor above. The flight leaves an open stairwell over its tiles with a banister (bible, Building, Stairs).
      stairs: [
        { floor: 0, tiles: [[0, 6], [0, 5], [0, 4], [0, 3]], from: [0, 7], to: [0, 2] },
        { floor: 1, tiles: [[0, 10], [0, 9], [0, 8], [0, 7]], from: [0, 11], to: [0, 6] }
      ],
      // the starting furniture, from the first batch of the catalog (house tiles; r is the turn, 0 to 3)
      pieces: [
        // living room
        { id: 'wool-rug', f: 0, x: 3, y: 8, r: 1 },
        { id: 'three-seat-sofa', f: 0, x: 2, y: 8, r: 3, sw: 0 },
        { id: 'coffee-table', f: 0, x: 3, y: 9, r: 1 },
        { id: 'tv-stand', f: 0, x: 5, y: 9, r: 1 },
        { id: 'club-armchair', f: 0, x: 7, y: 8, r: 1, sw: 1 },
        { id: 'floor-lamp', f: 0, x: 7, y: 7, r: 0 },
        { id: 'side-table', f: 0, x: 2, y: 7, r: 0 },
        { id: 'table-lamp', f: 0, on: 'side-table@0' },
        { id: 'monstera', f: 0, x: 1, y: 7, r: 0 },
        { id: 'bookshelf', f: 0, x: 0, y: 9, r: 3 },
        { id: 'christmas-tree', f: 0, x: 7, y: 11, r: 0 },
        { id: 'record-player', f: 0, x: 6, y: 11, r: 0 },
        { id: 'framed-print', f: 0, wall: [6, 7, 'x'] },
        { id: 'string-lights', f: 0, wall: [1, 7, 'x'] },
        // dining nook
        { id: 'round-dining-table', f: 0, x: 4, y: 4, r: 0 },
        { id: 'dining-chair', f: 0, x: 3, y: 5, r: 3 },
        { id: 'dining-chair', f: 0, x: 6, y: 4, r: 1 },
        { id: 'dining-chair', f: 0, x: 5, y: 6, r: 2 },
        { id: 'snake-plant', f: 0, x: 7, y: 6, r: 0 },
        // kitchen
        { id: 'kitchen-counter', f: 0, x: 0, y: 0, r: 0 },
        { id: 'fridge', f: 0, x: 1, y: 0, r: 0 },
        { id: 'sink-cabinet', f: 0, x: 2, y: 0, r: 0 },
        { id: 'kitchen-counter', f: 0, x: 3, y: 0, r: 0 },
        { id: 'stove', f: 0, x: 4, y: 0, r: 0 },
        { id: 'kitchen-counter', f: 0, x: 5, y: 0, r: 0 },
        { id: 'mugs', f: 0, on: 'kitchen-counter#2@0' },
        { id: 'kitchen-counter', f: 0, x: 7, y: 0, r: 0 },
        { id: 'vase-of-flowers', f: 0, on: 'kitchen-counter#3@0' },
        { id: 'herb-pots', f: 0, on: 'kitchen-counter#4@0' },
        { id: 'pendant-light', f: 0, on: 'round-dining-table@0' },
        { id: 'curtains', f: 0, wall: [2, 0, 'x'] },
        { id: 'curtains', f: 0, wall: [3, 0, 'x'] },
        { id: 'wall-clock', f: 0, wall: [0, 2, 'y'] },
        { id: 'cat-bowls', f: 0, x: 5, y: 3, r: 0 },
        // bathroom
        { id: 'bath-tub', f: 1, x: 6, y: 0, r: 0 },
        { id: 'bathroom-sink', f: 1, x: 3, y: 0, r: 0 },
        { id: 'toilet', f: 1, x: 2, y: 0, r: 3 },
        { id: 'bath-mat', f: 1, x: 6, y: 1, r: 0 },
        { id: 'mirror', f: 1, wall: [3, 0, 'x'] },
        { id: 'small-succulent', f: 1, x: 7, y: 3, r: 0 },
        { id: 'litter-box', f: 1, x: 2, y: 3, r: 0 },
        { id: 'laundry-basket', f: 1, x: 7, y: 2, r: 0 },   // Fold laundry's spot and a charger hiding place (Keegan, Dec 11)
        // study
        { id: 'round-rug', f: 1, x: 4, y: 5, r: 0, sw: 1 },
        { id: 'desk', f: 1, x: 5, y: 4, r: 0 },
        { id: 'desk-chair', f: 1, x: 6, y: 5, r: 2 },
        { id: 'bookshelf', f: 1, x: 3, y: 4, r: 0 },
        { id: 'floor-lamp', f: 1, x: 7, y: 4, r: 0, sw: 2 },
        { id: 'two-seat-sofa', f: 1, x: 2, y: 6, r: 3, sw: 1 },
        { id: 'floating-shelf', f: 1, wall: [2, 6, 'y'] },
        // craft corner
        { id: 'easel', f: 1, x: 5, y: 9, r: 3 },
        { id: 'kitchen-counter', f: 1, x: 7, y: 8, r: 3, sw: 1 },
        { id: 'small-succulent', f: 1, on: 'kitchen-counter#5@0' },
        { id: 'monstera', f: 1, x: 7, y: 11, r: 0, sw: 1 },
        { id: 'club-armchair', f: 1, x: 3, y: 10, r: 3, sw: 2 },
        { id: 'framed-print', f: 1, wall: [4, 8, 'x'], sw: 2 },
        { id: 'cat-bed', f: 1, x: 3, y: 11, r: 0 },
        { id: 'cat-tree', f: 1, x: 6, y: 11, r: 0 },
        // bedroom
        { id: 'round-rug', f: 2, x: 3, y: 5, r: 0 },
        { id: 'double-bed', f: 2, x: 3, y: 0, r: 0, sw: 0 },
        { id: 'nightstand', f: 2, x: 2, y: 0, r: 0 },
        { id: 'nightstand', f: 2, x: 5, y: 0, r: 0 },
        { id: 'table-lamp', f: 2, on: 'nightstand#1@0', sw: 1 },
        { id: 'table-lamp', f: 2, on: 'nightstand#2@0', sw: 1 },
        { id: 'dresser', f: 2, x: 7, y: 5, r: 3 },
        { id: 'wardrobe', f: 2, x: 0, y: 3, r: 3 },
        { id: 'sheepskin', f: 2, x: 6, y: 2, r: 0 },
        { id: 'string-lights', f: 2, wall: [0, 0, 'x'], sw: 1 },
        { id: 'window-seat-cushion', f: 2, x: 3, y: 11, r: 2 },
        { id: 'framed-print', f: 2, wall: [6, 0, 'x'], sw: 1 },
        { id: 'floor-lamp', f: 2, x: 1, y: 1, r: 0, sw: 1 },
        { id: 'monstera', f: 2, x: 7, y: 9, r: 0, sw: 2 },
        { id: 'curtains', f: 2, wall: [3, 0, 'x'], sw: 3 },
        { id: 'curtains', f: 2, wall: [4, 0, 'x'], sw: 3 }
      ]
    }
  };
  // wallpapers and floors (bible, Art palette, and mockups/build-v1's wall styles)
  SS.PAPERS = {
    rose: { base: '#ecc1b2', stripe: '#f3d2c4', low: '#dcab9c', dot: '#e79aa0' },
    sage: { base: '#b5cdc4', stripe: '#c8dcd4', low: '#98b5aa', dot: '#e7f0ea' },
    honey: { base: '#f0d9a8', stripe: '#f6e6c2', low: '#d9bd85', dot: '#e7a96f' },
    cream: { base: '#f3e6d6', stripe: '#fbf1e4', low: '#e3d3bf', dot: '#e8b8a8' },
    blue: { base: '#c6d8e6', stripe: '#d8e6f0', low: '#a9c2d6', dot: '#ffffff' },
    lilac: { base: '#ddcbe8', stripe: '#e9dcf0', low: '#c3aed4', dot: '#f39bb0' },
    // Nina's wallpaper (Keegan, Nov 26; spec 004, part D; mockups/papers-nina-v1): cream calico flowers in a loose diagonal repeat,
    // a floral lattice border along the top, a chair rail, and dark brown wood paneling below. Drawn as its own texture (scene.js).
    nina: { name: 'Nina\'s wallpaper', base: '#f4ecdc', stripe: '#f4ecdc', low: '#4b2f1f', dot: '#b8364c', texture: 'nina' }
  };
  // a room's paper (spec 004, part D): one of the papers above, or a kind in her own palette color (room.paperCol): plain paint,
  // stripes, floral, small dots, gingham, a wainscot with paint above, brick or wood paneling. Made once per kind and color.
  var DYN = {};
  SS.shadeHex = function (hex, k) { return shadeHex(hex, k); };
  function shadeHex(hex, k) { var t = k > 0 ? 255 : 30, a = Math.abs(k), o = '#'; for (var i = 0; i < 3; i++) { var v = parseInt(hex.substr(1 + i * 2, 2), 16); v = Math.round(v + (t - v) * a); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
  SS.PAPER_KINDS = ['paint', 'stripes', 'floral', 'dots', 'gingham', 'wainscot', 'brick', 'panel', 'nina', 'wildflower', 'leaves'];
  // two papers from a family home (Keegan, Dec 6; studio PR #446): with no color picked they show as drawn, in these colors
  var KIND_COL = SS.PAPER_KIND_COL = { wildflower: '#edf9ee', leaves: '#f9f2e1' };
  SS.paperOf = function (room) {
    var k = room.paper, col = room.paperCol;
    if (SS.artPaper(k)) { // a PixelLab paper (spec 012): its picture, recolored, laid along the wall like Nina's
      var ak = 'art' + SS.artVersion() + k + (col || ''); if (DYN[ak]) return DYN[ak];
      var b0 = col || (SS.PAPERS[k] && SS.PAPERS[k].base) || KIND_COL[k] || '#ecc1b2';
      return (DYN[ak] = { base: b0, stripe: b0, low: shadeHex(b0, -.2), dot: b0, texture: 'art:' + k + ':' + (col || '') });
    }
    if (!col && SS.PAPERS[k]) return SS.PAPERS[k];
    col = col || KIND_COL[k] || '#ecc1b2'; var key = k + col; if (DYN[key]) return DYN[key];
    var base = col, light = shadeHex(col, .25), low = shadeHex(col, -.2);
    var e = k === 'stripes' ? { base: base, stripe: light, low: low, dot: base } : k === 'paint' || !k ? { base: base, stripe: base, low: low, dot: base } : k === 'nina' ? { base: '#f4ecdc', stripe: '#f4ecdc', low: '#4b2f1f', dot: '#b8364c', texture: 'nina' }
      : { base: base, stripe: base, low: low, dot: base, texture: k + ':' + col };
    return (DYN[key] = e);
  };
  // the texture for a paper that has one: a strip as long as the lot and as tall as a wall, at 1 px a game pixel (cached)
  var TEX = {};
  SS.paperTexture = function (name, w, h) {
    var k = name + w + 'x' + h + (name.indexOf('art:') === 0 ? '|' + SS.artVersion() : ''); if (TEX[k]) return TEX[k];
    if (name.indexOf('art:') === 0) { var ap = name.split(':'), at = SS.artPaperTexture(ap[1], ap[2] || null, w, h); if (at) return (TEX[k] = at); name = ap[1] === 'nina' ? 'nina' : ap[1] + ':' + (ap[2] || '#ecc1b2'); }   // no picture after all: the code texture
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    if (name.indexOf(':') > 0) drawKind(cv.getContext('2d'), name.split(':')[0], name.split(':')[1], w, h); else drawNina(cv.getContext('2d'), 0, 0, w, h);
    return (TEX[k] = cv);
  };
  var NINA_PAL = {
  paper:'#f4ecdc', paperShade:'#e9dfcb', red:'#b8364c', blue:'#5b72ad', pink:'#d98ba2',
  tan:'#d9bf8c', stem:'#7c9468', border:'#efe6d3', lattice:'#8a9bb0', line:'#6b5a4c',
  wood:'#4b2f1f', woodHi:'#5f3d29', woodLo:'#2f1d13', rail:'#5a3a26', railHi:'#7a5338'
};
  // the palette papers drawn as textures: a field down to a chair rail at 14 px from the floor, like the striped papers
  function drawKind(c, kind, col, w, h) {
    var light = shadeHex(col, .3), dark = shadeHex(col, -.25), rail = h - 15;
    var px = function (x, y, cc) { c.fillStyle = cc; c.fillRect(x, y, 1, 1); };
    c.fillStyle = col; c.fillRect(0, 0, w, h);
    if (kind === 'floral') for (var y = 4; y < rail - 2; y += 9) for (var x = (y % 18 ? 2 : 7); x < w; x += 10) { px(x, y - 1, light); px(x - 1, y, light); px(x + 1, y, light); px(x, y + 1, light); px(x, y, '#e7bb4f'); px(x + 2, y + 2, dark); }
    if (kind === 'wildflower') { // small wildflowers on their stems, scattered, in their own colors
      var FL = ['#e0705a', '#7f97d6', '#d29e71', '#e7b0b8'];
      for (var yw = 5, n = 0; yw < rail - 4; yw += 10) for (var xw = (yw % 20 === 5 ? 3 : 8); xw < w; xw += 11, n++) {
        px(xw, yw + 2, '#7d9283'); px(xw, yw + 3, '#7d9283'); px(xw + 1, yw + 3, '#9db9a9'); var fc = FL[n % FL.length];
        px(xw, yw - 1, fc); px(xw - 1, yw, fc); px(xw + 1, yw, fc); px(xw, yw + 1, fc); px(xw, yw, '#fef6dc');
      }
    }
    if (kind === 'leaves') { // soft leafy sprigs; with no color picked, in the taupe they're drawn in, else a light shade of the paper
      var lc = col === KIND_COL.leaves ? '#beb0a7' : shadeHex(col, .3);
      for (var yl = 4; yl < rail - 5; yl += 11) for (var xl = (yl % 22 === 4 ? 2 : 8); xl < w; xl += 12) {
        for (var t = 0; t < 4; t++) px(xl + t, yl + t, lc);
        px(xl + 2, yl, lc); px(xl + 3, yl + 1, lc); px(xl, yl + 2, lc); px(xl + 1, yl + 3, lc); px(xl + 4, yl + 2, lc); px(xl + 2, yl + 4, lc);
      }
    }
    if (kind === 'dots') for (var y2 = 3; y2 < rail - 1; y2 += 6) for (var x2 = (y2 % 12 ? 1 : 4); x2 < w; x2 += 6) px(x2, y2, light);
    if (kind === 'gingham') for (var y3 = 0; y3 < rail; y3++) for (var x3 = 0; x3 < w; x3++) { var a = (x3 % 6) < 3, b = (y3 % 6) < 3; if (a && b) px(x3, y3, dark); else if (a || b) px(x3, y3, shadeHex(col, -.1)); }
    if (kind === 'brick') for (var y4 = 0; y4 < h; y4 += 4) { c.fillStyle = light; c.fillRect(0, y4, w, 1); for (var x4 = (y4 % 8 ? 0 : 4); x4 < w; x4 += 8) { c.fillStyle = light; c.fillRect(x4, y4, 1, 4); } }
    if (kind === 'panel') for (var x5 = 0; x5 < w; x5 += 7) { c.fillStyle = dark; c.fillRect(x5, 0, 1, h); c.fillStyle = light; c.fillRect(x5 + 1, 0, 1, h); }
    if (kind === 'wainscot') { c.fillStyle = shadeHex(col, -.35); c.fillRect(0, rail - 8, w, h - rail + 8); for (var x6 = 0; x6 < w; x6 += 8) { c.fillStyle = shadeHex(col, -.5); c.fillRect(x6, rail - 8, 1, h - rail + 8); } c.fillStyle = '#fff1e2'; c.fillRect(0, rail - 9, w, 2); }
    if (kind !== 'brick' && kind !== 'panel' && kind !== 'wainscot') { c.fillStyle = dark; c.fillRect(0, rail, w, h - rail); c.fillStyle = '#fff1e2'; c.fillRect(0, rail - 1, w, 2); }
    c.fillStyle = '#b9837f'; c.fillRect(0, h - 3, w, 3);
  }
  function drawNina(c, x0, y0, w, h, P) {
  P = P || NINA_PAL;
  function px(x, y, col) { if (x >= 0 && y >= 0 && x < w && y < h) { c.fillStyle = col; c.fillRect(x0 + x, y0 + y, 1, 1); } }
  function rect(x, y, rw, rh, col) { c.fillStyle = col; c.fillRect(x0 + x, y0 + y, rw, rh); }
  var borderH = 10, wains = Math.round(h * 0.36), railY = h - wains - 3;
  // paper field
  rect(0, borderH, w, railY - borderH, P.paper);
  // loose diagonal repeat: 12 px cells, each row shifted 6 px, small fixed jitter
  var cols = [P.red, P.blue, P.pink, P.red, P.tan, P.blue];
  for (var r = 0; r * 10 < railY + 10; r++) for (var q = -1; q * 12 < w + 12; q++) {
    var k = (r * 7 + q * 3) % 6, jx = ((r * 5 + q * 11) % 3) - 1, jy = ((r * 3 + q * 7) % 3) - 1;
    var cx = q * 12 + (r % 2) * 6 + 3 + jx, cy = borderH + 4 + r * 10 + jy;
    if (cy < borderH + 2 || cy > railY - 4) continue;
    var col = cols[k];
    if (col === P.tan) { // little tan sprig, like the photo's pale buds
      px(cx, cy, col); px(cx, cy + 1, col); px(cx + 1, cy - 1, col); px(cx, cy + 2, P.stem);
    } else { // calico flower: plus shape, darker heart, leaf stem going down-left
      px(cx, cy - 1, col); px(cx - 1, cy, col); px(cx + 1, cy, col); px(cx, cy + 1, col);
      px(cx, cy, P.paperShade);
      px(cx - 1, cy + 2, P.stem); px(cx - 2, cy + 2, P.stem); px(cx - 1, cy + 3, P.stem);
    }
  }
  // top border: lattice strip with tiny flowers
  rect(0, 0, w, borderH, P.border);
  rect(0, 0, w, 1, P.line); rect(0, borderH - 1, w, 1, P.line);
  for (var x = 0; x < w; x++) for (var y = 2; y < borderH - 2; y++) {
    var a = (x + y) % 8, b = (x - y + 64) % 8;
    if (a === 0 || b === 0) px(x, y, P.lattice);
  }
  for (var fx = 0; fx < w; fx += 8) { // flowers sit in the diamonds
    var fc = [P.red, P.blue, P.pink][(fx / 8) % 3];
    px(fx + 4, 4, fc); px(fx + 3, 5, fc); px(fx + 5, 5, fc); px(fx + 4, 6, fc); px(fx + 4, 5, P.stem);
  }
  // chair rail
  rect(0, railY, w, 3, P.rail); rect(0, railY, w, 1, P.railHi);
  // wainscot: vertical planks, 8 px, grooves and soft grain
  var wy = railY + 3, wh = h - wy;
  rect(0, wy, w, wh, P.wood);
  for (var pxx = 0; pxx < w; pxx += 8) {
    rect(pxx, wy, 1, wh, P.woodLo); rect(pxx + 1, wy, 1, wh, P.woodHi);
    for (var g = 0; g < wh; g += 7) { var gx = pxx + 3 + ((g + pxx) % 3); px(gx, wy + g + (pxx % 4), P.woodLo); px(gx, wy + g + 1 + (pxx % 4), P.woodLo); px(gx, wy + g + 2 + (pxx % 4), P.woodLo); }
  }
  rect(0, h - 4, w, 4, P.woodLo); rect(0, h - 4, w, 1, P.woodHi); // baseboard
}

})();
