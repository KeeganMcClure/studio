// Sarah's Sim: outfits, the Style screen (spec 002, parts A and B; bible, Outfits; mockups/style-v1).
//   The person stands big (about 3 times map size) in front of a standing mirror. The arrows (or a swipe across them, or
//   Select) spin them a quarter turn: front, side, back, other side. The name opens the people in this home. The wardrobe
//   tray below has the 8 tabs (hair, tops, bottoms, dresses, shoes, extras, Ours, Holiday); a tap on a card (or a drag onto
//   the person) puts it on, and a tap on a worn card takes it off. A new piece gets a small happy hop.
//   Slots (spec 002, Claude default): hair; a top, with a coat over it; a bottom; a dress takes off the top and bottom; shoes;
//   one extra of each kind. Sarah's hair is always ginger: her hair tab shows styles only.
//   Ralph's bowtie: tapping Ralph gives "Bowtie on / off" instead of Style.
//   The first 10 pieces (build order step 1), ORANGE ROCKS tee included. A worn piece's brush chip, a tap on it on the person, or
//   A on its card opens the piece tray (style-v1, frame 2): swatches, Paint parts (each part, the 24-color palette, My colors,
//   a pattern in two colors) and Edit print (frame 3: front and back, 2 lines of 6 letters, the letter color), parts C and D.
//   Favorites and the camera (part E) come next. The map sprites wear these pieces (part F: SS.mapWear below, drawn in sprites.js).
//   Life: a piece she doesn't have yet shows its price (50 to 150, bible, Coins and prices); a tap puts it on as a free try-on, paid only on Keep all when she leaves (spec 002 part B, Dec 10).
(function () {
  var P = SS.P;
  var INK = '#3b2430';
  // ---------- the pieces (one row each; spec 002, piece data) ----------
  var ORANGE = ['#ffb760', '#f7922e', '#d8731d', '#a9541a'], JEANS = ['#7896bb', '#6a89b0', '#55739a', '#425a7c'], BOOT = ['#ecd0ab', '#e2c39c', '#cfa97d', '#b08a5f'];
  var PIECES = SS.CLOTHES = [
    { id: 'orange-rocks-tee', name: 'ORANGE ROCKS tee', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 100,
      sw: [ORANGE, ['#f9b3c4', '#e46f8b', '#c55573', '#9c3f58'], ['#b5d4ca', '#7fa7a0', '#5f8a83', '#466b65'], ['#ffffff', '#f7f3ec', '#dcd5cb', '#b9b0a4']],
      print: { front: ['ORANGE', 'ROCKS'], back: ['AND SO', 'DO I'], col: '#fff8ee' } },
    { id: 'green-flannel', name: 'Green tartan flannel', tab: 'tops', slot: 'top', kind: 'flannel', ours: true, price: 120,
      sw: [['#4f8a6c', '#3c6a55', '#2f5646', '#1a3128'], ['#d65a5a', '#b8434a', '#8e2f36', '#5a1f26'], ['#6a89c0', '#4f6a9e', '#3d5480', '#2a3a5c']] },
    { id: 'lilac-hoodie', name: 'Lilac hoodie', tab: 'tops', slot: 'top', kind: 'hoodie', ours: true, price: 110,
      sw: [['#e4d4f0', '#c8a6d8', '#a785bd', '#7e5f96'], ['#cfe3d3', '#9cc1b6', '#7fa7a0', '#5f8a83'], ['#f3d9c4', '#e2b89a', '#c99a7c', '#9c7258']] },
    { id: 'long-wool-coat', name: 'Long wool coat', tab: 'tops', slot: 'coat', kind: 'coat', price: 150,
      sw: [['#d9b48c', '#c49a6c', '#a57c52', '#7d5a38'], ['#6b6470', '#544e5a', '#403b46', '#2c2831'], ['#d97b6e', '#b85b50', '#94443c', '#6c2f29']] },
    { id: 'straight-jeans', name: 'Straight blue jeans', tab: 'bottoms', slot: 'bottom', kind: 'jeans', ours: true, price: 90,
      sw: [JEANS, ['#b3cbe2', '#91afcc', '#7493b3', '#5a7898'], ['#5a5560', '#46424c', '#36323b', '#26232a']] },
    { id: 'pleated-skirt', name: 'Pleated skirt', tab: 'bottoms', slot: 'bottom', kind: 'skirt', price: 70,
      sw: [['#f3d38a', '#e7b75f', '#c99a44', '#a07830'], ['#f9b3c4', '#e46f8b', '#c55573', '#9c3f58'], ['#8e7fb8', '#6e5f9a', '#56487c', '#3e3460']] },
    { id: 'pink-slip-dress', name: 'Pink satin slip dress', tab: 'dresses', slot: 'dress', kind: 'slip', ours: true, price: 130,
      sw: [['#fbd3dc', '#f2aebf', '#dc8ea2', '#b96d82'], ['#f6ead0', '#ecdcc0', '#c4ab84', '#9c8662'], ['#b8b0d8', '#968ec4', '#776fa6', '#575080']] },
    { id: 'tan-suede-boots', name: 'Tan suede boots', tab: 'shoes', slot: 'shoes', kind: 'boots', ours: true, price: 110,
      sw: [BOOT, ['#a5785a', '#8a5f44', '#6f4a34', '#523424'], ['#4a4048', '#3a3238', '#2a2428', '#1c181b']] },
    { id: 'canvas-high-tops', name: 'Canvas high-tops', tab: 'shoes', slot: 'shoes', kind: 'hightops', ours: true, price: 80,
      sw: [['#ffffff', '#f3efe8', '#cfc8bd', '#8a7f75'], ['#4a4048', '#3a3238', '#2a2428', '#8a7f75'], ['#e46f6a', '#c9504c', '#a03c39', '#8a7f75']] },
    { id: 'black-cap', name: 'Black cap', tab: 'extras', slot: 'hat', kind: 'cap', ours: true, price: 50,
      sw: [['#4a4048', '#3a3238', '#2a2428', '#3e7a4f'], ['#f9b3c4', '#e46f8b', '#c55573', '#c55573'], ['#f4ede0', '#e6dccb', '#cbbda7', '#8a5a32']] }
  ];
  var BYID = {}; PIECES.forEach(function (p) { BYID[p.id] = p; });
  SS.clothById = function (id) { return BYID[id] || null; };
  // ---------- parts C and D: colors, paint, patterns and prints (spec 002; mockups/style-v1, the piece and print trays) ----------
  // Each kind's parts, named on the paint buttons. The first is the main part: the swatch colors it, and the pattern row in the
  // piece tray patterns it. Parts in NOPAT are trims (soles, buttons) that take paint but no pattern.
  var PARTS = SS.CLOTH_PARTS = { tee: ['body', 'sleeves', 'collar'], flannel: ['shirt', 'sleeves', 'tee'], hoodie: ['body', 'sleeves', 'hood'],
    coat: ['coat', 'sleeves', 'buttons'], jeans: ['denim', 'button'], skirt: ['skirt', 'hem'], slip: ['dress', 'straps'],
    boots: ['boot', 'sole'], hightops: ['canvas', 'sole'], cap: ['crown', 'brim'] };
  var NOPAT = { button: 1, buttons: 1, sole: 1, straps: 1, collar: 1, hem: 1, sash: 1, frame: 1, gold: 1, clip: 1, hearts: 1 };
  Object.assign(PARTS, { tank: ['body', 'straps'], sweater: ['body', 'sleeves'], shirt: ['body', 'sleeves', 'collar'], cardigan: ['cardigan', 'sleeves', 'buttons'],
    puffer: ['puffer', 'sleeves'], vest: ['vest'], jacket: ['denim', 'sleeves'], raincoat: ['coat', 'sleeves'], shorts: ['shorts', 'button'], wide: ['trousers', 'button'],
    joggers: ['joggers'], leggings: ['leggings'], overalls: ['denim', 'button'], sundress: ['dress', 'straps'], mini: ['dress'], wrap: ['dress', 'sash'],
    sweaterdress: ['dress'], pinafore: ['dress'], party: ['dress', 'sash'], pajamas: ['set'], heels: ['shoe', 'sole'], slippers: ['slipper'], sneakers: ['shoe', 'sole'],
    rainboots: ['boot', 'sole'], sandals: ['strap'], socks: ['sock'], beanie: ['knit'], santa: ['hat'], witch: ['hat'], bucket: ['hat'], glasses: ['frame'], sunglasses: ['frame'],
    hoops: ['gold'], clip: ['clip'], scarf: ['scarf'], tote: ['bag'] });
  // how long a top's sleeves are: tees short, tanks none, the rest long (a piece can say otherwise)
  SS.sleeveOf = function (d) { return d.sleeve || (d.kind === 'tee' ? 'short' : d.kind === 'tank' ? 'none' : 'long'); };
  var PRINTS = { tee: 1, hoodie: 1, tank: 1 };   // Edit print (spec 002, part D; Claude default: tees, tanks, sweatshirts, hoodies, sweaters)
  SS.canPrint = function (d) { return !!(d && PRINTS[d.kind]); };
  SS.partsOf = function (d) { return d ? d.parts || PARTS[d.kind] || ['main'] : []; };
  SS.takesPattern = function (part) { return !NOPAT[part]; };
  // a 4-step ramp from one painted color: light, the color, shade, dark (the swatch ramps' order)
  function tint(hex, k) { var t = k > 0 ? 255 : 34, a = Math.abs(k), o = '#'; for (var i = 0; i < 3; i++) { var v = parseInt(hex.substr(1 + i * 2, 2), 16); v = Math.round(v + (t - v) * a); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
  var RAMPS = {};
  SS.rampOf = function (hex) { return RAMPS[hex] || (RAMPS[hex] = [tint(hex, .3), hex, tint(hex, -.2), tint(hex, -.4)]); };
  // while a pattern's part is being found, that part draws in these key colors (one per step of the ramp)
  var KEYS = SS.PAT_KEYS = ['#010203', '#020304', '#030405', '#040506'], KEYED = null;
  SS.keyPart = function (slot, part) { KEYED = slot ? { slot: slot, part: part } : null; };
  function swOf(w) { var d = BYID[w.id]; return d ? d.sw[w.sw || 0] || d.sw[0] : null; }
  // the colors of one part of what's worn in a slot: painted, or the swatch's
  SS.partRamp = function (o, slot, part) {
    var w = o[slot]; if (!w) return null; var d = BYID[w.id]; if (!d) return null;
    part = part || SS.partsOf(d)[0];
    if (KEYED && KEYED.slot === slot && KEYED.part === part) return KEYS;
    return w.colors && w.colors[part] ? SS.rampOf(w.colors[part]) : swOf(w);
  };
  // a trim drawn in one color (a collar line, a sole, a button): painted, or its usual color (fall)
  SS.partCol = function (o, slot, part, fall) {
    var w = o[slot]; if (!w) return fall;
    if (KEYED && KEYED.slot === slot && KEYED.part === part) return KEYS[1];
    return w.colors && w.colors[part] ? w.colors[part] : fall;
  };
  // the six patterns, in two colors (spec 002, part C, Claude default): 'b' where the second color shows. s: the pixel size
  // (1 on the map sprite, 2 on the big figure), so they read at both sizes and wrap around the body in every turn
  SS.patAt = function (name, x, y, s) {
    s = s || 2; var X = Math.floor(x / s), Y = Math.floor(y / s);
    if (name === 'stripes') return ((Y % 4) + 4) % 4 < 1;
    if (name === 'plaid') { var u = ((X % 6) + 6) % 6, v = ((Y % 6) + 6) % 6; return u === 0 || v === 0 || (u === 3 && v === 3); }
    if (name === 'floral') { var cx = ((X + (Math.floor(Y / 5) % 2) * 2) % 5 + 5) % 5, cy = ((Y % 5) + 5) % 5; return (cx === 2 && cy !== 0 && cy !== 4 && cy !== 2) || (cy === 2 && cx !== 0 && cx !== 4 && cx !== 2); }
    if (name === 'leopard') { var lx = ((X + (Math.floor(Y / 4) % 2) * 3) % 6 + 6) % 6, ly = ((Y % 4) + 4) % 4; return (ly === 1 && (lx === 1 || lx === 3)) || (ly === 2 && lx === 2) || (ly === 0 && lx === 2); }
    if (name === 'dots') { var dx = ((X + (Math.floor(Y / 3) % 2) * 2) % 4 + 4) % 4, dy = ((Y % 3) + 3) % 3; return dx === 0 && dy === 0; }
    return false;
  };
  // paints a pattern over the pixels of one part: keyed is the same drawing with that part in the key colors. The pattern keeps
  // the part's light and shade (a key's step picks the step of the color it becomes).
  SS.patternize = function (cv, keyed, name, rampA, rampB, s) {
    var w = cv.width, h = cv.height, c = cv.getContext('2d'), out = c.getImageData(0, 0, w, h), k = keyed.getContext('2d').getImageData(0, 0, w, h).data, d = out.data;
    var rgb = function (hex) { return [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); };
    var A = rampA.map(rgb), B = rampB.map(rgb), any = false;
    for (var i = 0; i < k.length; i += 4) {
      if (k[i + 3] < 255 || k[i] > 4 || k[i + 1] !== k[i] + 1 || k[i + 2] !== k[i] + 2 || k[i] < 1) continue;
      var step = k[i] - 1, px = (i / 4) % w, py = Math.floor(i / 4 / w), col = (SS.patAt(name, px, py, s) ? B : A)[step];
      d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255; any = true;
    }
    if (any) c.putImageData(out, 0, 0);
  };
  // ---------- the rest of the 60 pieces (bible, Clothing list; spec 002 build order step 2) ----------
  // sw: base colors, each made into a ramp. start: what a piece from their photos starts with (its real pattern).
  // Families draw the same body with each piece's traits: sleeve, collar, motif, tie (tops); len, sleeve (coats); cuff
  // (bottoms); sleeve, len, flare, crew, neck, tee, sash, rib, lace, pants (dresses). New extras slots: glasses, ears, clip, scarf, bag.
  function rs() { return [].slice.call(arguments).map(function (h) { return SS.rampOf(h); }); }
  var pat = function (part, p, b) { var o = {}; o[part] = { p: p, b: b }; return { pats: o }; };
  [
    // tops
    { id: 'rose-flower-cardigan', name: 'Rose crochet-flower cardigan', tab: 'tops', slot: 'coat', kind: 'cardigan', len: 'hip', motif: 'flowers', ours: true, price: 140, sw: [['#d9737b', '#b9505a', '#9e4049', '#7e3039']].concat(rs('#c8a6d8', '#f3d38a', '#7fa7a0')) },
    { id: 'leopard-sweater', name: 'Leopard spot sweater', tab: 'tops', slot: 'top', kind: 'sweater', ours: true, price: 130, sw: rs('#d9b48c', '#c8a6d8', '#f3ead8'), start: pat('body', 'leopard', '#3a3236') },
    { id: 'cream-turtleneck', name: 'Cream turtleneck sweater', tab: 'tops', slot: 'top', kind: 'sweater', collar: 'turtle', ours: true, price: 110, sw: rs('#efe4cf', '#c9a27a', '#7d93c4', '#3b3236') },
    { id: 'slate-puffer-vest', name: 'Slate-blue puffer vest', tab: 'tops', slot: 'coat', kind: 'vest', len: 'hip', sleeve: 'none', ours: true, price: 120, sw: rs('#6f88a8', '#4f9a5c', '#e46f8b', '#3b3236') },
    { id: 'mauve-tee', name: 'Mauve-pink tee', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 60, sw: rs('#c98a9e', '#9cc1b6', '#f3d38a', '#fff6ea') },
    { id: 'navy-plaid-cardigan', name: 'Navy plaid cardigan', tab: 'tops', slot: 'coat', kind: 'cardigan', len: 'hip', ours: true, price: 130, sw: rs('#34466e', '#5d3a5a', '#3c6a55'), start: pat('cardigan', 'plaid', '#8a6fa8') },
    { id: 'camp-shirt-floral', name: 'Camp shirt, red floral', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', sleeve: 'short', ours: true, price: 100, sw: rs('#c9504c', '#4f6a9e', '#3c6a55'), start: pat('body', 'floral', '#fff6ea') },
    { id: 'camp-shirt-white', name: 'Camp shirt, white with a blue print', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', sleeve: 'short', ours: true, price: 100, sw: rs('#f7f3ec', '#f3d38a', '#f9b3c4'), start: pat('body', 'dots', '#4f6a9e') },
    { id: 'camp-shirt-stripes', name: 'Camp shirt, purple and pink stripes', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', sleeve: 'short', ours: true, price: 100, sw: rs('#8a6fa8', '#4f6a9e', '#3c6a55'), start: pat('body', 'stripes', '#f39bb0') },
    { id: 'white-button-down', name: 'White button-down with a navy tie', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', tie: true, ours: true, price: 110, sw: rs('#f7f3ec', '#a8c4de', '#f3d2c4') },
    { id: 'plain-tee', name: 'Plain tee', tab: 'tops', slot: 'top', kind: 'tee', price: 50, sw: rs('#f7f3ec', '#3b3236', '#e46f8b', '#7fa7a0', '#f3d38a', '#8a6fa8') },
    { id: 'cable-sweater', name: 'Cozy cable-knit sweater', tab: 'tops', slot: 'top', kind: 'sweater', motif: 'cable', price: 120, sw: rs('#efe4cf', '#b85b50', '#4f6a9e', '#6a8a5a') },
    { id: 'tank-top', name: 'Tank top', tab: 'tops', slot: 'top', kind: 'tank', price: 50, sw: rs('#f7f3ec', '#3b3236', '#f39bb0', '#9cc1b6') },
    // bottoms
    { id: 'light-cuffed-jeans', name: 'Light cuffed jeans', tab: 'bottoms', slot: 'bottom', kind: 'jeans', cuff: true, ours: true, price: 90, sw: [['#c9dcee', '#a8c4de', '#8aa9c6', '#6c8aa8']].concat(rs('#f3ead8', '#5a5560')) },
    { id: 'jean-shorts', name: 'Light-wash jean shorts', tab: 'bottoms', slot: 'bottom', kind: 'shorts', ours: true, price: 70, sw: [['#c9dcee', '#a8c4de', '#8aa9c6', '#6c8aa8']].concat(rs('#f3ead8', '#3b3236')) },
    { id: 'chino-shorts', name: 'Blue chino shorts', tab: 'bottoms', slot: 'bottom', kind: 'shorts', ours: true, price: 70, sw: rs('#5d7fa6', '#c9a27a', '#6a8a5a') },
    { id: 'wide-leg-trousers', name: 'Wide-leg trousers', tab: 'bottoms', slot: 'bottom', kind: 'wide', price: 110, sw: rs('#efe4cf', '#3b3236', '#b85b50', '#6a8a5a') },
    { id: 'overalls', name: 'Overalls', tab: 'bottoms', slot: 'bottom', kind: 'overalls', price: 120, sw: [JEANS].concat(rs('#f3d38a', '#c98a9e')) },
    { id: 'soft-joggers', name: 'Soft joggers', tab: 'bottoms', slot: 'bottom', kind: 'joggers', price: 80, sw: rs('#a19aa0', '#c8a6d8', '#9cc1b6', '#3b3236') },
    { id: 'leggings', name: 'Leggings', tab: 'bottoms', slot: 'bottom', kind: 'leggings', price: 60, sw: rs('#3b3236', '#5d3a5a', '#4f6a9e', '#a19aa0') },
    // dresses
    { id: 'eyelet-sundress', name: 'White eyelet floral sundress', tab: 'dresses', slot: 'dress', kind: 'sundress', ours: true, price: 140, sw: rs('#f7f3ec', '#f9d7c4', '#c9dcee'), start: pat('dress', 'floral', '#e7a9c4') },
    { id: 'burgundy-mini', name: 'Burgundy long-sleeve mini dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'long', len: 'mini', crew: true, ours: true, price: 130, sw: rs('#7e2f3e', '#3b3236', '#34466e') },
    { id: 'wrap-dress', name: 'Wrap dress', tab: 'dresses', slot: 'dress', kind: 'wrap', sleeve: 'short', neck: 'v', crew: true, sash: true, price: 120, sw: rs('#4f9a5c', '#e46f6a', '#4f6a9e', '#f3d38a') },
    { id: 'sweater-dress', name: 'Sweater dress', tab: 'dresses', slot: 'dress', kind: 'sweaterdress', sleeve: 'long', crew: true, rib: true, price: 130, sw: rs('#d9b48c', '#a19aa0', '#b85b50', '#efe4cf') },
    { id: 'overall-dress', name: 'Overall dress', tab: 'dresses', slot: 'dress', kind: 'pinafore', sleeve: 'short', tee: true, crew: true, price: 110, sw: [JEANS].concat(rs('#c98a9e', '#6a8a5a')) },
    { id: 'party-dress', name: 'Party dress with a full skirt', tab: 'dresses', slot: 'dress', kind: 'party', sleeve: 'short', flare: true, crew: true, sash: true, price: 150, sw: rs('#e46f8b', '#4f6a9e', '#f3d38a', '#3b3236') },
    // coats
    { id: 'floral-puffer', name: 'Floral puffer', tab: 'tops', slot: 'coat', kind: 'puffer', len: 'hip', ours: true, price: 150, sw: rs('#f3ead8', '#9cc1b6', '#f9b3c4'), start: pat('puffer', 'floral', '#e46f8b') },
    { id: 'denim-sherpa-jacket', name: 'Denim sherpa jacket with pins', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', ours: true, price: 140, sw: [JEANS].concat(rs('#c9dcee', '#3b3236')) },
    { id: 'raincoat', name: 'Raincoat', tab: 'tops', slot: 'coat', kind: 'raincoat', price: 130, sw: rs('#f3d38a', '#e46f6a', '#7fa7a0', '#4f6a9e') },
    // shoes
    { id: 'strappy-heels', name: 'Strappy heels', tab: 'shoes', slot: 'shoes', kind: 'heels', ours: true, price: 120, sw: rs('#d9b48c', '#3b3236', '#e46f8b', '#e7bb4f') },
    { id: 'slippers', name: 'Slippers', tab: 'shoes', slot: 'shoes', kind: 'slippers', price: 50, sw: rs('#f3d2c4', '#c8a6d8', '#efe4cf') },
    { id: 'sneakers', name: 'Sneakers', tab: 'shoes', slot: 'shoes', kind: 'sneakers', price: 90, sw: [['#ffffff', '#f3efe8', '#cfc8bd', '#e46f8b']].concat(rs('#3b3236', '#7fa7a0')) },
    { id: 'rain-boots', name: 'Rain boots', tab: 'shoes', slot: 'shoes', kind: 'rainboots', price: 80, sw: rs('#f3d38a', '#4f9a5c', '#e46f8b', '#3b3236') },
    { id: 'sandals', name: 'Sandals', tab: 'shoes', slot: 'shoes', kind: 'sandals', price: 60, sw: rs('#c9a27a', '#3b3236', '#f7f3ec') },
    { id: 'cozy-socks', name: 'Socks only (cozy socks)', tab: 'shoes', slot: 'shoes', kind: 'socks', price: 50, sw: rs('#f7f3ec', '#e46f8b', '#9cc1b6', '#f3d38a'), start: pat('sock', 'stripes', '#b85b50') },
    // extras
    { id: 'clear-glasses', name: 'Glasses, clear frames', tab: 'extras', slot: 'glasses', kind: 'glasses', ours: true, price: 80, sw: [['#f3eef0', '#e3dde0', '#c9c2c6', '#b0a8ad']].concat(rs('#e7bb4f')) },
    { id: 'tortoise-glasses', name: 'Glasses, tortoiseshell', tab: 'extras', slot: 'glasses', kind: 'glasses', ours: true, price: 80, sw: [['#c99a6a', '#a8743f', '#7a4e2a', '#4e3220']].concat(rs('#3b3236')) },
    { id: 'gold-hoops', name: 'Gold hoops', tab: 'extras', slot: 'ears', kind: 'hoops', ours: true, price: 60, sw: [['#f3d38a', '#e7bb4f', '#b98a2a', '#8a6420']].concat(rs('#d6d0d4')) },
    { id: 'gold-claw-clip', name: 'Gold claw clip', tab: 'extras', slot: 'clip', kind: 'clip', ours: true, price: 50, sw: [['#f3d38a', '#e7bb4f', '#b98a2a', '#8a6420']].concat(rs('#9cc1b6', '#e46f8b')) },
    { id: 'pink-cap', name: 'Pink cap', tab: 'extras', slot: 'hat', kind: 'cap', ours: true, price: 50, sw: [['#f9b3c4', '#e46f8b', '#c55573', '#c55573']] },
    { id: 'cream-cap', name: 'Cream cap with a brown brim', tab: 'extras', slot: 'hat', kind: 'cap', ours: true, price: 50, sw: [['#f4ede0', '#e6dccb', '#cbbda7', '#8a5a32']] },
    { id: 'dark-sunglasses', name: 'Dark sunglasses', tab: 'extras', slot: 'glasses', kind: 'sunglasses', ours: true, price: 70, sw: [['#5a5058', '#3b3236', '#2a2428', '#1c181b'], ['#e7bb4f', '#c78f3e', '#8a6420', '#3a2a20']] },
    { id: 'beanie', name: 'Beanie', tab: 'extras', slot: 'hat', kind: 'beanie', price: 50, sw: rs('#b85b50', '#f3d38a', '#7fa7a0', '#3b3236') },
    { id: 'scarf', name: 'Scarf', tab: 'extras', slot: 'scarf', kind: 'scarf', price: 60, sw: rs('#b85b50', '#3c6a55', '#f3d38a', '#c8a6d8'), start: pat('scarf', 'plaid', '#f3ead8') },
    { id: 'tote-bag', name: 'Tote bag', tab: 'extras', slot: 'bag', kind: 'tote', price: 60, sw: rs('#efe4cf', '#7fa7a0', '#3b3236') },
    // ♥ pieces added Dec 6 from Sarah's and Keegan's photos and Sarah's TikTok (bible, Clothing list 61 to 99; 79 is a hairstyle).
    // Each one's parts are named as its picture names them (art.json), so a color painted in code paints the picture too.
    { id: 'pink-bralette', name: 'Pink bralette', tab: 'tops', slot: 'top', kind: 'tank', ours: true, price: 60, sw: rs('#f2aebf', '#f7f3ec', '#3b3236') },
    { id: 'black-tee', name: 'Black tee', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 60, sw: rs('#3b3236', '#f7f3ec', '#a19aa0') },
    { id: 'grey-crewneck', name: 'Gray crewneck sweatshirt', tab: 'tops', slot: 'top', kind: 'tee', sleeve: 'long', ours: true, price: 100, sw: rs('#a19aa0', '#34466e', '#efe4cf'),
      print: { front: ['NYC'], back: [], col: '#f7f3ec' } },
    { id: 'light-blue-sweatpants', name: 'Light blue wide-leg sweatpants', tab: 'bottoms', slot: 'bottom', kind: 'wide', parts: ['body'], ours: true, price: 80, sw: rs('#a8c4de', '#a19aa0', '#f3d2c4') },
    { id: 'light-denim-jacket', name: 'Light denim jacket', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', ours: true, price: 130, sw: [['#c9dcee', '#a8c4de', '#8aa9c6', '#6c8aa8']].concat(rs('#3b3236')) },
    { id: 'magenta-slip-dress', name: 'Magenta satin slip dress', tab: 'dresses', slot: 'dress', kind: 'slip', ours: true, price: 130, sw: rs('#c2407e', '#7e2f3e', '#3b3236') },
    { id: 'charcoal-hoodie-dress', name: 'Charcoal hoodie dress', tab: 'dresses', slot: 'dress', kind: 'sweaterdress', sleeve: 'long', crew: true, ours: true, price: 120, sw: rs('#4a4550', '#a19aa0', '#c8a6d8') },
    { id: 'floral-eyelet-crop-top', name: 'Floral eyelet crop top', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 80, sw: rs('#f7f3ec', '#f9d7c4', '#c9dcee'), start: pat('body', 'floral', '#e7a9c4') },
    { id: 'floral-eyelet-midi-skirt', name: 'Floral eyelet midi skirt', tab: 'bottoms', slot: 'bottom', kind: 'skirt', parts: ['body', 'hem'], ours: true, price: 100, sw: rs('#f7f3ec', '#f9d7c4', '#c9dcee'), start: pat('body', 'floral', '#e7a9c4') },
    { id: 'orange-v-neck-blouse', name: 'Burnt orange V-neck blouse', tab: 'tops', slot: 'top', kind: 'shirt', ours: true, price: 100, sw: rs('#c4642e', '#7e2f3e', '#efe4cf') },
    { id: 'yellow-crochet-halter', name: 'Butter yellow crochet halter', tab: 'tops', slot: 'top', kind: 'tank', ours: true, price: 80, sw: rs('#f3e09a', '#f7f3ec', '#9cc1b6') },
    { id: 'ditsy-floral-tie-blouse', name: 'Ditsy floral tie-front blouse', tab: 'tops', slot: 'top', kind: 'shirt', sleeve: 'short', ours: true, price: 100, sw: rs('#f3ead8', '#c9dcee', '#f9d7c4'), start: pat('body', 'floral', '#b85b50') },
    { id: 'long-cutoff-jean-shorts', name: 'Long cutoff jean shorts', tab: 'bottoms', slot: 'bottom', kind: 'shorts', parts: ['body', 'button'], ours: true, price: 70, sw: [JEANS].concat(rs('#a8c4de', '#3b3236')) },
    { id: 'white-fisherman-sandals', name: 'White fisherman sandals', tab: 'shoes', slot: 'shoes', kind: 'sandals', parts: ['upper'], ours: true, price: 80, sw: rs('#f7f3ec', '#c9a27a', '#3b3236') },
    { id: 'blue-satin-shirt-dress', name: 'Blue satin shirt dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'short', crew: true, ours: true, price: 140, sw: rs('#6a89c0', '#3b3236', '#c8a6d8') },
    { id: 'black-sports-bra', name: 'Black sports bra', tab: 'tops', slot: 'top', kind: 'tank', ours: true, price: 60, sw: rs('#3b3236', '#a19aa0', '#e46f8b') },
    { id: 'grey-sweat-shorts', name: 'Gray sweat shorts', tab: 'bottoms', slot: 'bottom', kind: 'shorts', parts: ['body', 'button'], ours: true, price: 60, sw: rs('#a19aa0', '#3b3236', '#c8a6d8') },
    { id: 'cream-ribbed-tee', name: 'Cream ribbed tee', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 60, sw: rs('#efe4cf', '#3b3236', '#9cc1b6') },
    { id: 'forest-green-sweater', name: 'Forest green sweater', tab: 'tops', slot: 'top', kind: 'sweater', ours: true, price: 110, sw: rs('#3c6a55', '#7e2f3e', '#efe4cf') },
    { id: 'yellow-raincoat', name: 'Yellow raincoat', tab: 'tops', slot: 'coat', kind: 'raincoat', parts: ['body', 'sleeves'], ours: true, price: 130, sw: rs('#f3d38a', '#e46f6a', '#7fa7a0') },
    { id: 'denim-button-shirt', name: 'Denim button shirt', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', parts: ['body', 'sleeves'], ours: true, price: 110, sw: [JEANS].concat(rs('#a8c4de')) },
    { id: 'coral-tank', name: 'Coral ribbed tank', tab: 'tops', slot: 'top', kind: 'tank', ours: true, price: 50, sw: rs('#ef8a76', '#f7f3ec', '#9cc1b6') },
    { id: 'hot-pink-jacket', name: 'Hot pink puffer jacket', tab: 'tops', slot: 'coat', kind: 'puffer', len: 'hip', parts: ['body', 'sleeves'], ours: true, price: 150, sw: rs('#e4508b', '#f3d38a', '#7fa7a0') },
    { id: 'sage-bucket-hat', name: 'Sage bucket hat', tab: 'extras', slot: 'hat', kind: 'bucket', ours: true, price: 50, sw: rs('#a9bf9a', '#efe4cf', '#3b3236') },
    { id: 'floral-button-shirt', name: 'Navy floral short-sleeve shirt', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', parts: ['body', 'sleeves'], ours: true, price: 110, sw: rs('#34466e', '#3c6a55', '#7e2f3e'), start: pat('body', 'floral', '#f3ead8') },
    { id: 'white-sneakers', name: 'Chunky white sneakers', tab: 'shoes', slot: 'shoes', kind: 'sneakers', parts: ['upper', 'sole'], ours: true, price: 100, sw: [['#ffffff', '#f3efe8', '#cfc8bd', '#8a7f75']].concat(rs('#3b3236')) },
    { id: 'pink-mesh-top', name: 'Pink tie-dye mesh top', tab: 'tops', slot: 'top', kind: 'tee', sleeve: 'long', ours: true, price: 80, sw: rs('#f39bb0', '#c8a6d8', '#9cc1b6') },
    { id: 'black-mini-skirt', name: 'Black mini skirt', tab: 'bottoms', slot: 'bottom', kind: 'skirt', parts: ['body', 'hem'], ours: true, price: 70, sw: rs('#3b3236', '#7e2f3e', '#a8c4de') },
    { id: 'white-floral-mini-dress', name: 'White floral puff-sleeve mini dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'short', crew: true, ours: true, price: 130, sw: rs('#f7f3ec', '#f9d7c4', '#c9dcee'), start: pat('dress', 'floral', '#e46f8b') },
    { id: 'orange-tee', name: 'Orange tee', tab: 'tops', slot: 'top', kind: 'tee', ours: true, price: 60, sw: rs('#ee8a3c', '#f7f3ec', '#3b3236') },
    { id: 'green-leggings', name: 'Forest green leggings', tab: 'bottoms', slot: 'bottom', kind: 'leggings', parts: ['body'], ours: true, price: 60, sw: rs('#3c6a55', '#3b3236', '#5d3a5a') },
    { id: 'black-off-shoulder-dress', name: 'Black off-shoulder mini dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'short', ours: true, price: 130, sw: rs('#3b3236', '#7e2f3e', '#34466e') },
    { id: 'blue-satin-maxi-dress', name: 'Blue satin maxi slip dress', tab: 'dresses', slot: 'dress', kind: 'slip', ours: true, price: 140, sw: rs('#6a89c0', '#c8a6d8', '#3b3236') },
    { id: 'pink-puff-sleeve-dress', name: 'Hot pink puff-sleeve mini dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'short', crew: true, ours: true, price: 130, sw: rs('#e4508b', '#f2aebf', '#7e2f3e') },
    { id: 'green-work-shirt', name: 'Green and black work shirt', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', ours: true, price: 110, sw: rs('#3c6a55', '#3b3236', '#34466e') },
    { id: 'green-cord-cap', name: 'Green corduroy cap', tab: 'extras', slot: 'hat', kind: 'cap', parts: ['hat', 'brim'], ours: true, price: 50, sw: [['#6a8a5a', '#4f6e44', '#3c5634', '#3c5634']] },
    { id: 'leaf-print-shirt', name: 'White leaf-print short-sleeve shirt', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', sleeve: 'short', ours: true, price: 100, sw: rs('#f7f3ec', '#efe4cf', '#c9dcee'), start: pat('body', 'dots', '#4f8a6c') },
    { id: 'khaki-chinos', name: 'Khaki chinos', tab: 'bottoms', slot: 'bottom', kind: 'wide', parts: ['body', 'button'], ours: true, price: 100, sw: rs('#c9b48c', '#5d7fa6', '#3b3236') },
    // holiday (spec 009: in Life, on sale in their season; Sandbox has them all)
    { id: 'christmas-pajamas', name: 'Red tartan Christmas pajamas', tab: 'holiday', holiday: 'christmas', slot: 'dress', kind: 'pajamas', sleeve: 'long', pants: true, crew: true, lace: true, ours: true, price: 140, sw: rs('#b8434a', '#3c6a55'), start: pat('set', 'plaid', '#f3ead8') },
    { id: 'ugly-christmas-sweater', name: 'Ugly Christmas sweater', tab: 'holiday', holiday: 'christmas', slot: 'top', kind: 'sweater', motif: 'xmas', price: 100, sw: rs('#b8434a', '#3c6a55', '#4f6a9e') },
    { id: 'santa-hat', name: 'Santa hat', tab: 'holiday', holiday: 'christmas', slot: 'hat', kind: 'santa', price: 50, sw: rs('#d2363c', '#3c6a55') },
    { id: 'witch-hat', name: 'Halloween witch hat', tab: 'holiday', holiday: 'halloween', slot: 'hat', kind: 'witch', price: 60, sw: rs('#3b3236', '#5d3a5a', '#3c6a55') },
    { id: 'heart-sweater', name: 'Valentine\'s heart sweater', tab: 'holiday', holiday: 'valentines', slot: 'top', kind: 'sweater', motif: 'hearts', parts: ['body', 'sleeves', 'hearts'], price: 100, sw: rs('#f9d7c4', '#f3ead8', '#c8a6d8') }
  ].forEach(function (d) { PIECES.push(d); BYID[d.id] = d; });
  // Job 5 (Dec 8): pieces the art threads drew for made people and real people (studio PRs #444, #482), so they can be worn.
  // others: never in Sarah's or Keegan's own wardrobes (the bible's Clothing list doesn't have them). young: the kid and teen
  // pieces, drawn for the young Creator bodies only, offered to kids and teens only. Each draws in code as the nearest kind
  [
    { id: 'christmas-pajama-top', name: 'Red tartan pajama top', tab: 'holiday', holiday: 'christmas', slot: 'top', kind: 'tee', sleeve: 'long', others: true, price: 80, sw: rs('#b8434a', '#3c6a55'), start: pat('body', 'plaid', '#f3ead8') },
    { id: 'christmas-pajama-pants', name: 'Red tartan pajama pants', tab: 'holiday', holiday: 'christmas', slot: 'bottom', kind: 'joggers', others: true, price: 70, sw: rs('#b8434a', '#3c6a55'), start: pat('joggers', 'plaid', '#f3ead8') },
    { id: 'pink-floral-pajama-top', name: 'Pink floral pajama top', tab: 'tops', slot: 'top', kind: 'tee', sleeve: 'long', others: true, price: 70, sw: rs('#f9c6d2', '#c9dcee'), start: pat('body', 'floral', '#e46f8b') },
    { id: 'pink-floral-pajama-pants', name: 'Pink floral pajama pants', tab: 'bottoms', slot: 'bottom', kind: 'joggers', others: true, price: 60, sw: rs('#f9c6d2', '#c9dcee'), start: pat('joggers', 'floral', '#e46f8b') },
    { id: 'black-polo', name: 'Black polo', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', sleeve: 'short', others: true, price: 90, sw: rs('#2f2a33', '#34466e', '#f7f3ec') },
    { id: 'light-blue-button-shirt', name: 'Light blue button shirt', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', others: true, price: 100, sw: rs('#a8c4de', '#f7f3ec', '#c9b8d6') },
    { id: 'black-zip-jacket', name: 'Black zip jacket', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', others: true, price: 120, sw: rs('#2f2a33', '#4f6a9e', '#6b6470') },
    { id: 'striped-top-cardigan', name: 'Cardigan over a striped top', tab: 'tops', slot: 'coat', kind: 'cardigan', len: 'hip', others: true, price: 120, sw: rs('#f3ead8', '#c9b8d6', '#9cc1b6'), start: pat('cardigan', 'stripes', '#34466e') },
    { id: 'green-swirl-kimono', name: 'Green swirl kimono', tab: 'tops', slot: 'coat', kind: 'cardigan', len: 'long', others: true, price: 130, sw: rs('#4f8a5c', '#5d3a5a', '#34466e'), start: pat('cardigan', 'floral', '#b5d4ca') },
    { id: 'black-slim-jeans', name: 'Black slim jeans', tab: 'bottoms', slot: 'bottom', kind: 'jeans', others: true, price: 90, sw: rs('#2f2a33', '#55739a', '#6b6470') },
    { id: 'black-canvas-sneakers', name: 'Black canvas sneakers', tab: 'shoes', slot: 'shoes', kind: 'sneakers', others: true, price: 80, sw: rs('#2f2a33', '#f7f3ec', '#b8434a') },
    { id: 'kid-tee', name: 'Kid\'s tee', tab: 'tops', slot: 'top', kind: 'tee', young: true, price: 40, sw: rs('#7fa7a0', '#f3d38a', '#e46f8b', '#a8c4de') },
    { id: 'kid-hoodie', name: 'Kid\'s hoodie', tab: 'tops', slot: 'top', kind: 'hoodie', young: true, price: 60, sw: rs('#c8a6d8', '#e46f6a', '#4f6a9e') },
    { id: 'kid-button-shirt', name: 'Kid\'s button shirt', tab: 'tops', slot: 'top', kind: 'shirt', collar: 'shirt', young: 'm', price: 50, sw: rs('#a8c4de', '#f7f3ec', '#c9b48c') },
    { id: 'kid-pj-top', name: 'Kid\'s pajama top', tab: 'tops', slot: 'top', kind: 'tee', sleeve: 'long', young: true, price: 40, sw: rs('#9cc1b6', '#f9c6d2', '#c9dcee'), start: pat('body', 'dots', '#fff6ea') },
    { id: 'kid-jacket', name: 'Kid\'s jacket', tab: 'tops', slot: 'coat', kind: 'jacket', len: 'hip', young: true, price: 70, sw: rs('#e7b75f', '#4f8a5c', '#d2363c') },
    { id: 'kid-jeans', name: 'Kid\'s jeans', tab: 'bottoms', slot: 'bottom', kind: 'jeans', young: true, price: 50, sw: [JEANS].concat(rs('#3b3236')) },
    { id: 'kid-shorts', name: 'Kid\'s shorts', tab: 'bottoms', slot: 'bottom', kind: 'shorts', young: true, price: 40, sw: rs('#c9b48c', '#4f6a9e', '#e46f8b') },
    { id: 'kid-pj-pants', name: 'Kid\'s pajama pants', tab: 'bottoms', slot: 'bottom', kind: 'joggers', young: true, price: 40, sw: rs('#9cc1b6', '#f9c6d2', '#c9dcee'), start: pat('joggers', 'dots', '#fff6ea') },
    { id: 'kid-swim-trunks', name: 'Kid\'s swim trunks', tab: 'bottoms', slot: 'bottom', kind: 'shorts', young: 'm', price: 40, sw: rs('#4f8ac0', '#e46f6a', '#4f8a5c') },
    { id: 'kid-dress', name: 'Kid\'s dress', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'short', young: 'w', price: 60, sw: rs('#f9b3c4', '#f3d38a', '#c8a6d8') },
    { id: 'kid-swimsuit', name: 'Kid\'s swimsuit', tab: 'dresses', slot: 'dress', kind: 'mini', sleeve: 'none', len: 'mini', young: 'w', price: 50, sw: rs('#4f8ac0', '#e46f8b', '#f3d38a') },
    { id: 'kid-sneakers', name: 'Kid\'s sneakers', tab: 'shoes', slot: 'shoes', kind: 'sneakers', young: true, price: 50, sw: rs('#f7f3ec', '#e46f6a', '#4f6a9e') },
    { id: 'kid-boots', name: 'Kid\'s boots', tab: 'shoes', slot: 'shoes', kind: 'boots', young: true, price: 60, sw: [BOOT].concat(rs('#d2363c', '#3b3236')) }
  ].forEach(function (d) { PIECES.push(d); BYID[d.id] = d; });
  // a piece for this person: Sarah and Keegan never get the others' pieces; the young pieces only go on kids and teens (and a
  // boy's or a girl's only on that body: young 'm' or 'w'; a nonbinary kid gets both)
  SS.wearsPiece = function (G, who, d) {
    if (d.others && (who === 'sarah' || who === 'keegan')) return false;
    if (!d.young) return true;
    if (who === 'sarah' || who === 'keegan') return false;
    var L = SS.lookOf(G, who) || {}; if (L.age !== 'kid' && L.age !== 'teen') return false;
    return d.young === true || L.gender === 'nonbinary' || (d.young === 'm') === (L.gender === 'man');
  };
  SS.WEAR_SLOTS = ['hat', 'glasses', 'ears', 'clip', 'scarf', 'bag', 'top', 'coat', 'dress', 'bottom', 'shoes'];
  // the extras that stay drawn in code over a picture figure (spec 012, part D, step 12; Dec 7: glasses, sunglasses, gold hoops
  // and the gold claw clip are too small for PixelLab, so they never get pictures)
  SS.CODE_EXTRAS = ['glasses', 'ears', 'clip'];

  // the patterned parts of an outfit: [{slot, part, name, a: ramp, b: ramp}]
  SS.patternsOf = function (o) {
    var out = [];
    (SS.WEAR_SLOTS || []).forEach(function (slot) {
      var w = o[slot]; if (!w || !w.pats) return;
      Object.keys(w.pats).forEach(function (part) { var pt = w.pats[part]; if (!pt || !pt.p || pt.p === 'plain') return; out.push({ slot: slot, part: part, name: pt.p, b: SS.rampOf(pt.b || '#fff6ea') }); });
    });
    return out;
  };
  // the print on a top: her own words, or the piece's own (the ORANGE ROCKS tee starts with its print)
  SS.printOf = function (o) { var w = o.top, d = w && BYID[w.id]; if (!d || !SS.canPrint(d)) return null; return w.print || d.print || null; };
  var TABS = SS.STYLE_TABS = ['hair', 'tops', 'bottoms', 'dresses', 'shoes', 'extras', 'ours', 'holiday'];
  var TAB_NAMES = { hair: 'HAIR', tops: 'TOPS', bottoms: 'BOTTOMS', dresses: 'DRESSES', shoes: 'SHOES', extras: 'EXTRAS', ours: 'OURS: FROM OUR PHOTOS', holiday: 'HOLIDAY' };
  // hairstyles: Sarah's four (bible, Homes and people), Keegan's buzz cut; the Creator's full list comes with spec 003
  var SHORT = { pinned: 'PINNED', bob: 'BOB', curls: 'CURLS', pony: 'PONY', buzz: 'BUZZ', crop: 'CROP', bald: 'BALD', straight: 'LONG', afro: 'AFRO', braids: 'BRAIDS', bun: 'BUN', locs: 'LOCS',
    pixie: 'PIXIE', shag: 'SHAG', 'sarah-curls': 'BOB BUN', wavybob: 'WAVY', sidepart: 'PART', curlytop: 'CURLY', twists: 'TWISTS', spacebuns: 'BUNS', halfup: 'HALF', topknot: 'KNOT', waves: 'WAVES', fade: 'FADE', headband: 'BAND',
    'bob-bangs': 'BANGS', 'high-tight': 'HIGH', 'kid-bob': 'KID BOB', 'kid-bowl': 'BOWL', 'messy-updo': 'UPDO',
    'blonde-low-ponytail': 'LOW PONY', 'dark-wavy-shoulder': 'SHOULDER', 'dark-wavy-swept': 'SWEPT' };
  var HAIR = SS.HAIRSTYLES = { pinned: 'PINNED UP', bob: 'LOOSE BOB', curls: 'LONG CURLS', pony: 'PONYTAIL', buzz: 'BUZZ CUT', crop: 'SHORT CROP', bald: 'BALD', straight: 'LONG STRAIGHT', afro: 'AFRO', braids: 'TWO BRAIDS', bun: 'HIGH BUN', locs: 'LOCS',
    pixie: 'PIXIE CUT', shag: 'SHAG', wavybob: 'WAVY BOB', sidepart: 'SIDE PART', curlytop: 'CURLY TOP', twists: 'TWISTS', spacebuns: 'SPACE BUNS', halfup: 'HALF UP', topknot: 'TOP KNOT', waves: 'LONG WAVES', fade: 'FADE', headband: 'CURLS AND BAND',
    'messy-updo': 'MESSY UPDO', 'sarah-curls': 'CURLY BOB',
    // three from Keegan's photos for real people (Job 5, Dec 8): not among the Creator's 24, drawn in code on a close shape
    'blonde-low-ponytail': 'LOW PONYTAIL', 'dark-wavy-shoulder': 'WAVY SHOULDER', 'dark-wavy-swept': 'WAVY SWEPT BACK',
    // four more for real people (PR #488, Dec 8; Job 6), and in the Creator since Dec 8 for the ages they fit (madeHairFor)
    'bob-bangs': 'BOB WITH BANGS', 'high-tight': 'HIGH AND TIGHT', 'kid-bob': 'KID BOB', 'kid-bowl': 'BOWL CUT' };
  var PHOTO_HAIR = ['blonde-low-ponytail', 'dark-wavy-shoulder', 'dark-wavy-swept', 'bob-bangs', 'high-tight', 'kid-bob', 'kid-bowl'];   // a ♥ style from Sarah's photos (bible, Clothing list 79): hers only, not one of the Creator's 24
  // the rest of the 24 hairstyles (spec 003 build order step 2) are drawn on the shape of one of the first twelve, then their own
  // details go on top (hairOver in draw): the fringe of a pixie, a shag's choppy ends, a side part, buns, a fade and so on
  var HAIR_BASE = SS.HAIR_BASE = { pixie: 'crop', shag: 'bob', wavybob: 'bob', sidepart: 'straight', curlytop: 'crop', twists: 'locs', spacebuns: 'bob', halfup: 'straight', topknot: 'bun', waves: 'curls', fade: 'buzz', headband: 'curls', 'messy-updo': 'pinned', 'sarah-curls': 'pinned', 'blonde-low-ponytail': 'pony', 'dark-wavy-shoulder': 'bob', 'dark-wavy-swept': 'crop', 'bob-bangs': 'bob', 'high-tight': 'buzz', 'kid-bob': 'bob', 'kid-bowl': 'crop' };
  SS.SHORT_HAIR = SHORT;
  // the Creator's hairstyles (spec 003, part B: half of the 24 to start) are the list Style uses; Sarah keeps her own four
  // sarah-curls: her own curly bob with a top bun from her first-test picture (studio PR #471), her day hair from Dec 7
  var HAIR_OF = { sarah: ['sarah-curls', 'pinned', 'bob', 'curls', 'pony', 'messy-updo'], keegan: ['buzz', 'crop', 'bald'], made: Object.keys(HAIR).filter(function (h) { return h !== 'messy-updo' && h !== 'sarah-curls' && PHOTO_HAIR.indexOf(h) < 0; }) };
  SS.MADE_HAIR = HAIR_OF.made;
  SS.hairFor = function (who) { return (HAIR_OF[who] || HAIR_OF.made).slice(); };
  // four of the photo styles go in the Creator too (Keegan, Dec 6: every asset that can go in the Creator goes there; Dec 8
  // groups prompt, Job 2): the kid bowl cut on kid boys, the kid bob on kid girls (a nonbinary kid gets both), and the bob with
  // bangs and the high and tight on grown-ups. Each keeps its code look to fall back on (HAIR_BASE)
  var KID_HAIR = SS.KID_HAIR = { 'kid-bowl': 'man', 'kid-bob': 'woman' }, GROWN_HAIR = ['bob-bangs', 'high-tight'];
  SS.madeHairFor = function (look) {
    var L = look || {}, age = L.age || 'adult', g = L.gender || 'woman', out = HAIR_OF.made.slice();
    if (age === 'kid') Object.keys(KID_HAIR).forEach(function (h) { if (g === 'nonbinary' || KID_HAIR[h] === g) out.push(h); });
    else if (age === 'adult' || age === 'elder') out = out.concat(GROWN_HAIR);
    return out;
  };
  function hairOf(who) {
    if (HAIR_OF[who]) return HAIR_OF[who];
    var G = SS.G, p = G && who && SS.madePeople(G).filter(function (q) { return q.id === who; })[0];
    return p ? SS.madeHairFor(p.look) : HAIR_OF.made;
  }
  var GINGER = ['#f0b878', '#d9904f', '#b56a34', '#87471f'];
  // 16 natural shades (spec 003, part B), dark to light, then grey and white
  var SHADES = SS.HAIR_SHADES = [['#5e4030', '#4a3226', '#38251c', '#271912'], ['#2f2a2c', '#221e20', '#171415', '#0e0c0d'], ['#3d3038', '#2d232a', '#201920', '#150f14'], ['#6e4a36', '#5a3b2b', '#462d20', '#311f16'],
    ['#9a6a4a', '#7c5238', '#5f3d29', '#432a1c'], ['#b07a50', '#93623e', '#744c2f', '#563621'], ['#c9a46a', '#a98450', '#87663c', '#644a2a'], ['#e6c98e', '#d1ad6c', '#b08e51', '#8a6c3a'],
    ['#f3e0b0', '#e3c98d', '#c7ab6d', '#a08650'], ['#f0b878', '#d9904f', '#b56a34', '#87471f'], ['#d97b4e', '#b85c35', '#934526', '#6b311b'], ['#a8503a', '#8a3e2c', '#6c3021', '#4e2218'],
    ['#8a8288', '#6f686e', '#575157', '#403b40'], ['#bcb6ba', '#a19aa0', '#857f85', '#69636a'], ['#e9e5e8', '#d6d0d4', '#bcb5bb', '#9d969d'], ['#d9737b', '#b9505a', '#8e3a44', '#682a32']];
  var PEOPLE = SS.STYLE_PEOPLE = { sarah: 'SARAH', keegan: 'KEEGAN' };
  SS.madePeople = function (G) { return G.save.people || (G.save.people = []); };
  SS.personName = function (G, who) { if (PEOPLE[who]) return PEOPLE[who]; if (who === 'guest') return (G.styleGig && G.styleGig.name) || 'HER GRANDDAUGHTER'; if (who === 'draft') return 'NEW PERSON'; var p = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; return p ? p.name.toUpperCase() : who.toUpperCase(); };
  SS.styleWho = function (G) { return Object.keys(PEOPLE).concat(SS.madePeople(G).map(function (q) { return q.id; })); };
  // a person's look: Sarah's and Keegan's own faces (bible, Homes and people), or a made person's parts (spec 003, creator.js)
  var LOOKS = SS.RAW_LOOKS = {
    sarah: { face: 'round', eyes: 'almond', eye: 0, nose: 'button', lips: 'smile', skin: 1, build: 'slim', freckles: true, hoops: true },
    keegan: { face: 'round', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', skin: 1, build: 'slim', beard: true }
  };
  // the look as saved (the Creator's shape): a made person's, the Creator's draft, a style gig's guest; null for Sarah and Keegan
  SS.rawLookOf = function (G, who) {
    if (LOOKS[who]) return null;
    if (who === 'draft') return G.menu && G.menu.kind === 'creator' ? G.menu.p.look : null;
    if (who === 'guest') return G.styleGig ? G.styleGig.look : null;
    var p = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; return p ? p.look : null;
  };
  SS.lookOf = function (G, who) {
    var raw = LOOKS[who];
    if (!raw && who === 'draft' && G.menu && G.menu.kind === 'creator') raw = G.menu.p.look;
    if (!raw && who === 'guest' && G.styleGig) raw = G.styleGig.look;
    if (!raw) { var p = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; raw = p ? p.look : LOOKS.sarah; }
    var L = {}; for (var k in raw) L[k] = raw[k];
    L.skin = SS.SKINS[raw.skin || 0] || SS.SKINS[1]; L.eye = SS.EYE_COLORS[raw.eye || 0]; L.lip = raw.lip !== undefined ? SS.LIP_COLORS[raw.lip] : null;
    return L;
  };
  // 16 skin tones from light to deep, each with its own warm shading and blush (spec 003, part B)
  SS.SKINS = [['#fde6d6', '#f6d2bc', '#e5b39a', '#c99079', '#f4b2aa'], ['#fbdcc6', '#f2c3a6', '#dfa184', '#c27f66', '#f2aaa2'], ['#f6d3b4', '#ecbd96', '#d69e76', '#b97f5b', '#eca08e'], ['#f3cfa6', '#e6b886', '#cf9967', '#b07a4d', '#e8987e'],
    ['#ecc39e', '#dcab82', '#c48d64', '#a5714b', '#de8f78'], ['#e2b48a', '#d09f72', '#b78258', '#986741', '#d48068'], ['#d8a578', '#c48f62', '#a9744a', '#8a5b36', '#c9735a'], ['#cc9466', '#b77f52', '#9b663b', '#7d4f2b', '#bd6650'],
    ['#bf8457', '#a96f44', '#8e5833', '#714326', '#b05a46'], ['#b07548', '#996139', '#7f4c2b', '#643a20', '#a3503f'], ['#9e663e', '#875330', '#6e4224', '#55321a', '#954838'], ['#8e5a36', '#774829', '#5f381e', '#482a16', '#874033'],
    ['#7c4d2e', '#663d22', '#502f19', '#3b2212', '#7a382d'], ['#6b4128', '#56331e', '#432716', '#311c10', '#6c3229'], ['#5b3722', '#482b1a', '#372013', '#27170d', '#5e2c25'], ['#4c2e1d', '#3b2416', '#2c1b10', '#1f130b', '#512620']];
  SS.EYE_COLORS = [['#7f9fae', '#5d7c8a'], ['#4d3a2e', '#38251c'], ['#6b4a2e', '#4e351f'], ['#8a6a3a', '#6a4f28'], ['#5f8a5a', '#456a42'], ['#7aa38a', '#5a8270'],
    ['#4f7fb4', '#385f8a'], ['#88b4d8', '#6290b4'], ['#8d8a96', '#6a6774'], ['#9c7bb4', '#7a5c92'], ['#2e2622', '#1c1714'], ['#b08a4a', '#8c6a32']];
  SS.LIP_COLORS = ['#c8707c', '#b85a64', '#d98a8a', '#a8504e', '#e07a8e', '#9a4a5a', '#c97a62', '#8a3a44', '#e0928a', '#7a3a3e'];

  // what each person wears: the save's own copy (bible, Saves: one save per mode)
  function fresh(who) {
    if (who !== 'keegan' && who !== 'sarah') return { hair: 'straight', shade: 0, top: { id: 'lilac-hoodie', sw: 1 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'canvas-high-tops', sw: 0 } };
    return who === 'keegan' ? { hair: 'buzz', shade: 0, top: { id: 'green-flannel', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'canvas-high-tops', sw: 0 } }
      : { hair: 'sarah-curls', top: { id: 'orange-rocks-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'tan-suede-boots', sw: 0 } };
  }
  // the sleep outfit (spec 002, part F; spec 006): each of the two keeps one, worn late at night in Life and in bed. It starts
  // as a soft tee, joggers and slippers with their everyday hair; the moon on the Style screen edits it (Claude default)
  function freshSleep(G, who) {   // her everyday outfit itself, not outfitOf: with the moon on, outfitOf asks for this very outfit and never stops (found by the
    // touch-only walk, Dec 8)
    var S = G.save, st = S.style || (S.style = {}), day = notHers(G, who, st[who] || (st[who] = fresh(who))), o = { hair: day.hair, shade: day.shade, top: { id: 'plain-tee', sw: who === 'keegan' ? 1 : 0 }, bottom: { id: 'soft-joggers', sw: who === 'keegan' ? 1 : 0 }, shoes: { id: 'slippers', sw: 0 } };
    if (G.save.clothes) ['plain-tee', 'soft-joggers', 'slippers'].forEach(function (id) { if (G.save.clothes.indexOf(id) < 0) G.save.clothes.push(id); });   // hers already, never charged
    return o;
  }
  // Sarah's pieces only (Keegan, Dec 7): dresses, skirts, bras, heels, leggings and her blouses and crop tops are never on Keegan.
  // They're left out of his wardrobe, can't be put on him, and come off him in old saves and favorites (his own clothes go back on)
  var HER_ONLY = ['pleated-skirt', 'leggings', 'strappy-heels', 'pink-bralette', 'floral-eyelet-crop-top', 'floral-eyelet-midi-skirt', 'orange-v-neck-blouse',
    'yellow-crochet-halter', 'ditsy-floral-tie-blouse', 'black-sports-bra', 'pink-mesh-top', 'black-mini-skirt', 'green-leggings'];
  function held(d) { return !!(d && SS.ART_PEOPLE_WAIT && SS.ART_PEOPLE_WAIT.indexOf(d.id) >= 0 && window.StudioArt && StudioArt.any()); }
  SS.herOnly = function (d) { return !!d && (d.slot === 'dress' || HER_ONLY.indexOf(d.id) >= 0); };
  function notHers(G, who, o, sleep) {
    if (who !== 'keegan' || !o) return o;
    var gone = false; SS.WEAR_SLOTS.forEach(function (k) { if (o[k] && SS.herOnly(BYID[o[k].id])) { delete o[k]; gone = true; } });
    if (gone) { var f = sleep ? { top: { id: 'plain-tee', sw: 1 }, bottom: { id: 'soft-joggers', sw: 1 }, shoes: { id: 'slippers', sw: 0 } } : fresh(who); ['top', 'bottom', 'shoes'].forEach(function (k) { if (!o[k] && f[k]) o[k] = JSON.parse(JSON.stringify(f[k])); }); }
    return o;
  }
  SS.sleepOutfitOf = function (G, who) { var S = G.save, o = S.sleep || (S.sleep = {}); return notHers(G, who, o[who] || (o[who] = freshSleep(G, who)), true); };
  SS.sleepTime = function (G) { return !!G && G.mode === 'life' && !G.gig && (!!G.sleeping || !!(G.look && G.look.name === 'late night')); };
  SS.outfitOf = function (G, who) { if ((who === 'sarah' || who === 'keegan') && G.menu && G.menu.kind === 'style' && G.menu.sleep && G.menu.who === who) return SS.sleepOutfitOf(G, who); if (who === 'guest' && G.styleGig) return G.styleGig.outfit; if (who === 'draft' && G.menu && G.menu.kind === 'creator') return G.menu.p.outfit; var S = G.save, o = S.style || (S.style = {}); return notHers(G, who, o[who] || (o[who] = fresh(who))); };
  function owned(G) { var S = G.save; if (!S.clothes) { S.clothes = []; ['sarah', 'keegan'].forEach(function (w) { var o = SS.outfitOf(G, w); SS.WEAR_SLOTS.forEach(function (k) { if (o[k] && S.clothes.indexOf(o[k].id) < 0) S.clothes.push(o[k].id); }); }); } return S.clothes; }
  // one wardrobe card (the tray's, and search's results: spec 014, part E)
  function drawStyleCard(G, it, sx, sy, idx, o) {
    var m = G.menu, c = G.c, R = SS.R, txt = SS.txt, hit = SS.hit;
    var worn = it.piece ? wearing(o, it.piece) : it.hair ? o.hair === it.hair : (o.shade || 0) === it.shade && m.who !== 'sarah';
    R(sx, sy, 55, 28, worn ? '#fde3ea' : (m.focus && m.cur === idx ? P.blush : '#fbeedd')); R(sx, sy + 27, 55, 1, P.trayEdge);
    icon(c, it, sx + 3, sy + 4, G, m.who);
    if (worn) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx + 1, sy + 1, 53, 26); c.lineWidth = 1; }
    if (m.focus && m.cur === idx) { c.strokeStyle = P.ink; c.strokeRect(sx + .5, sy + .5, 54, 27); }
    if (it.piece) {
      it.piece.sw.slice(0, 4).forEach(function (cc, k) { var pd = SS.artPieceIcon && SS.artPieceIcon(it.piece, m.who, k, G); R(sx + 33 + (k % 2) * 9, sy + 4 + Math.floor(k / 2) * 8, 7, 7, INK); R(sx + 34 + (k % 2) * 9, sy + 5 + Math.floor(k / 2) * 8, 5, 5, (pd && pd.dot) || cc[1]); });
      if (it.piece.ours) SS.heart(worn ? sx + 33 : sx + 45, sy + 19, P.roseHi);
      var pr = priceOf(G, it.piece); if (pr) { R(sx + 2, sy + 19, 22, 7, '#fff6ea'); c.fillStyle = '#ffd56b'; c.fillRect(sx + 3, sy + 20, 4, 4); txt(String(pr), sx + 9, sy + 20, P.ink, 4); }
    } else txt(it.hair ? SHORT[it.hair] : String(it.shade + 1), sx + 41, sy + 11, P.ink, 4, 'center');
    hit(G, sx, sy, 55, 28, function () { m.cur = idx; pickCard(G, it); }, { styleCard: it });
    // a worn piece's colors, paint, patterns and print (part C): the brush chip on its card
    if (worn && it.piece) { R(sx + 41, sy + 20, 13, 7, P.rose); R(sx + 41, sy + 26, 13, 1, P.roseSh); R(sx + 44, sy + 23, 6, 1, '#fff'); R(sx + 49, sy + 22, 2, 2, '#fff'); R(sx + 43, sy + 24, 2, 1, '#fff'); hit(G, sx + 37, sy + 13, 20, 17, function () { m.cur = idx; SS.editPiece(G, it.piece.slot); }); }   // below the swatch dots
  }
  SS.drawStyleCard = function (G, it, sx, sy, idx) { drawStyleCard(G, it, sx, sy, idx, SS.outfitOf(G, G.menu.who)); };
  function priceOf(G, d) { return !G.styleGig && G.mode === 'life' && owned(G).indexOf(d.id) < 0 ? d.price : 0; }
  function wearing(o, d) { var w = o[d.slot]; return !!(w && w.id === d.id); }
  // put a piece on (or take it off): a dress takes off the top and bottom, and a top or bottom takes off a dress
  SS.wear = function (G, who, id) {
    var o = SS.outfitOf(G, who), d = BYID[id]; if (!d) return false;
    if (who === 'keegan' && SS.herOnly(d)) return false;   // Sarah's pieces only (Keegan, Dec 7)
    if (wearing(o, d)) { delete o[d.slot]; pruneTries(G); G.changed(true); return 'off'; }
    // Life: a piece she doesn't own goes on as a try-on, free, even if she can't afford it; leaving Style asks KEEP THESE?
    // (spec 002 part B, Trying on in Life mode; Dec 10 Job 1: it used to take the coins on the tap)
    var cost = priceOf(G, d); if (cost) beginTry(G, who);
    o[d.slot] = { id: d.id, sw: 0 }; if (d.start) for (var sk in d.start) o[d.slot][sk] = JSON.parse(JSON.stringify(d.start[sk]));   // a piece from their photos starts in its real pattern
    if (cost) { o[d.slot].tryOn = 1; G.save.tryOn.list.push({ who: who, sleep: outKey(G, who).slice(-5) === 'sleep', slot: d.slot, id: d.id }); }
    if (d.slot === 'dress') { delete o.top; delete o.bottom; }
    if (d.slot === 'top' || d.slot === 'bottom') delete o.dress;
    pruneTries(G);
    if (G.menu && G.menu.kind === 'style') { G.menu.happy = performance.now(); if (!G.styleGig) SS.moment(G, 'outfit', null, [who]); }
    if (who === 'sarah' && d.id === 'orange-rocks-tee') SS.moment(G, 'orange-rocks');   // the memory book: the ORANGE ROCKS tee, worn
    if (d.holiday === 'halloween') SS.halloweenCheck(G);
    G.changed(true); return 'on';
  };
  // ---------- trying on in Life (spec 002 part B, Trying on in Life mode; Dec 10 Job 1) ----------
  // G.save.tryOn = { list: [{ who, sleep, slot, id }] in the order she tried them on, before: { 'sarah|day': the outfit as it was
  // before the first try-on } }. A tried-on piece carries tryOn: 1 where it's worn and is never in owned (S.clothes) until Keep.
  // Kept in the save only so a closed app reopens in what she wore before (SS.tryOnRestore); no save version change
  function outKey(G, who) { var m = G.menu; return who + '|' + ((who === 'sarah' || who === 'keegan') && m && m.kind === 'style' && m.sleep && m.who === who ? 'sleep' : 'day'); }
  function outfitAt(G, who, sleep) { var S = G.save, o = sleep ? S.sleep : S.style; return o && o[who] || null; }
  function beginTry(G, who) { var T = G.save.tryOn || (G.save.tryOn = { list: [], before: {} }), k = outKey(G, who); if (!T.before[k]) T.before[k] = JSON.parse(JSON.stringify(SS.outfitOf(G, who))); return T; }
  // drop what's no longer worn (taken off, swapped, or a dress took the top off)
  function pruneTries(G) {
    var T = G.save.tryOn; if (!T) return;
    T.list = T.list.filter(function (t, i) { var o = outfitAt(G, t.who, t.sleep), w = o && o[t.slot]; return w && w.id === t.id && w.tryOn && T.list.findIndex(function (q) { return q.who === t.who && q.sleep === t.sleep && q.slot === t.slot; }) === i; });
    if (!T.list.length) delete G.save.tryOn;
  }
  SS.tries = function (G, who) { pruneTries(G); var T = G.save.tryOn; return T ? T.list.filter(function (t) { return who === undefined || t.who === who; }) : []; };
  // the slots a piece's coming off gives back: a dress took the top and bottom; a top or bottom took the dress
  function slotsOf(slot) { return slot === 'dress' ? ['dress', 'top', 'bottom'] : slot === 'top' || slot === 'bottom' ? [slot, 'dress'] : [slot]; }
  // put back what she wore before in the slots this piece took: its own slot always, the others (a dress's top and bottom)
  // only where nothing has gone on since; never a dress with a top or bottom
  function putBack(G, t) {
    var T = G.save.tryOn, o = outfitAt(G, t.who, t.sleep), b = T && T.before[t.who + '|' + (t.sleep ? 'sleep' : 'day')] || {}; if (!o) return;
    slotsOf(t.slot).forEach(function (k) { if (k === t.slot || !o[k]) { if (b[k]) o[k] = JSON.parse(JSON.stringify(b[k])); else delete o[k]; } });
    if (o.dress && (o.top || o.bottom)) { if (b.dress) { delete o.top; delete o.bottom; } else delete o.dress; }
  }
  function keep(G, t) { var d = BYID[t.id], o = outfitAt(G, t.who, t.sleep), w = o && o[t.slot]; G.save.coins = (G.save.coins || 0) - d.price; if (owned(G).indexOf(d.id) < 0) owned(G).push(d.id); if (w) delete w.tryOn; }
  function settle(G, who, how) {
    var list = SS.tries(G, who), spent = 0, kept = 0;
    list.forEach(function (t) { var d = BYID[t.id]; if (how === 'all' || how === 'can' && (G.save.coins || 0) >= d.price) { spent += d.price; kept++; keep(G, t); } else putBack(G, t); });
    var T = G.save.tryOn; if (T) { T.list = T.list.filter(function (t) { return t.who !== who; }); delete T.before[who + '|day']; delete T.before[who + '|sleep']; if (!T.list.length) delete G.save.tryOn; }
    if (spent) G.toast(kept === 1 ? 'IT\'S YOURS' : 'THEY\'RE YOURS', 1400, '-' + spent + ' coins');
    G.changed(true);
  }
  // before she leaves Style or switches person: KEEP THESE? (or, short of coins, Keep what I can); then go on
  SS.askKeep = function (G, who, then) {
    var list = SS.tries(G, who); if (!list.length) { then(); return; }
    var total = 0, names = list.map(function (t) { var d = BYID[t.id]; total += d.price; return d.name; }), have = G.save.coins || 0;
    var sum = list.length + (list.length === 1 ? ' piece' : ' pieces') + ' · ' + total + ' coins';
    if (have >= total) G.confirm = { title: 'KEEP THESE?', text: names.join(', ') + '. ' + sum + '.', options: ['PUT BACK', 'KEEP ALL'], cur: 1, tryOn: true, pick: function (i) { settle(G, who, i === 1 ? 'all' : 'back'); then(); } };
    else G.confirm = { title: 'KEEP THESE?', text: names.join(', ') + '. ' + sum + '. You have ' + have + ' coins.', options: ['PUT BACK', 'KEEP WHAT I CAN'], cur: 1, tryOn: true, pick: function (i) { settle(G, who, i === 1 ? 'can' : 'back'); then(); } };
  };
  // a save closed mid try-on opens in what they wore before (nothing tried on is ever kept as owned)
  SS.tryOnRestore = function (G) {
    var T = G.save && G.save.tryOn; if (!T) return;
    (T.list || []).forEach(function (t) { putBack(G, t); });
    Object.keys(T.before || {}).forEach(function (k) { var p = k.split('|'), o = outfitAt(G, p[0], p[1] === 'sleep'); if (o) SS.WEAR_SLOTS.forEach(function (s) { if (o[s] && o[s].tryOn) { if (T.before[k][s]) o[s] = T.before[k][s]; else delete o[s]; } }); });
    delete G.save.tryOn;
  };
  // the memory book's Halloween costumes (spec 009 part D): she dresses Sarah and Keegan in Halloween pieces on Oct 31. Checked
  // when a Halloween piece goes on and when the day opens (bug round Job 4, Dec 8: nothing fired it before)
  SS.halloweenCheck = function (G) {
    var d = SS.now(); if (d.getMonth() !== 9 || d.getDate() !== 31 || G.styleGig || !G.save || !G.save.style) return;
    var dressed = function (who) { var o = G.save.style[who] || {}; return Object.keys(o).some(function (k) { var p = o[k], q = p && p.id && BYID[p.id]; return !!(q && q.holiday === 'halloween'); }); };
    if (dressed('sarah') && dressed('keegan')) SS.moment(G, 'halloween');
  };
  SS.setHair = function (G, who, style, shade) {
    var o = SS.outfitOf(G, who);
    if (style) o.hair = style;
    if (shade !== undefined && who !== 'sarah') o.shade = shade;   // Sarah's hair is always ginger: restyle, never recolor
    if (G.menu && G.menu.kind === 'style') G.menu.happy = performance.now();
    G.changed(true);
  };
  SS.hairColors = function (G, who) { return who === 'sarah' ? GINGER : SHADES[SS.outfitOf(G, who).shade || 0] || SHADES[0]; };
  SS.FIG_SIZE = [52, 124];   // the code figure; a PixelLab figure is 88 x 168 (bible, People sizes): users read the size off the figure drawn
  SS.ART_FIG_SIZE = [88, 168];   // checked to fit the Style screen at 430 x 932, 375 x 667 and 320 x 480 (art-check, people)
  // ---------- part C and D: changing a worn piece (free in Life: only the pieces cost coins) ----------
  function worn(G, who, slot) { return SS.outfitOf(G, who)[slot] || null; }
  function changedLook(G) { if (G.menu && G.menu.kind === 'style') { G.menu.happy = performance.now(); if (!G.styleGig) SS.moment(G, 'outfit', null, [G.menu.who]); } G.changed(true); }
  // a swatch swaps the whole piece: its paint and patterns go (spec 002, part C)
  SS.setSwatch = function (G, who, slot, i) { var w = worn(G, who, slot); if (!w) return; w.sw = i; delete w.colors; delete w.pats; changedLook(G); };
  SS.paintPart = function (G, who, slot, part, hex) { var w = worn(G, who, slot); if (!w) return; (w.colors = w.colors || {})[part] = hex; if (SS.useColor) SS.useColor(hex); changedLook(G); };
  // a pattern on a part, in the part's color and a second color (cream to start, or ink on a light part)
  SS.setPattern = function (G, who, slot, part, name) {
    var w = worn(G, who, slot); if (!w) return; w.pats = w.pats || {};
    if (!name || name === 'plain') delete w.pats[part];
    else { var cur = w.pats[part], main = SS.partRamp(SS.outfitOf(G, who), slot, part)[1]; w.pats[part] = { p: name, b: cur && cur.b || (light(main) ? '#3b2430' : '#fff6ea') }; }
    if (!Object.keys(w.pats).length) delete w.pats;
    changedLook(G);
  };
  SS.setPatColor = function (G, who, slot, part, hex) { var w = worn(G, who, slot), pt = w && w.pats && w.pats[part]; if (!pt) return; pt.b = hex; if (SS.useColor) SS.useColor(hex); changedLook(G); };
  function light(hex) { var v = [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16); }); return v[0] * .3 + v[1] * .59 + v[2] * .11 > 170; }
  // her own print (part D): front or back, two lines of up to 6 letters, in a color from the palette
  function printRec(G, who) {
    var w = worn(G, who, 'top'), d = w && BYID[w.id]; if (!d || !SS.canPrint(d)) return null;
    if (!w.print) w.print = d.print ? JSON.parse(JSON.stringify(d.print)) : { front: ['', ''], back: ['', ''], col: '#fff8ee' };
    return w.print;
  }
  SS.setPrintLine = function (G, who, side, i, text) { var pr = printRec(G, who); if (!pr) return; pr[side] = pr[side] || ['', '']; pr[side][i] = SS.printLine(text); changedLook(G); };
  SS.setPrintColor = function (G, who, hex) { var pr = printRec(G, who); if (!pr) return; pr.col = hex; changedLook(G); };
  SS.clearPrint = function (G, who, side) { var pr = printRec(G, who); if (!pr) return; pr[side] = ['', '']; changedLook(G); };
  // ---------- part F: the person in the home wears what they wear in Style ----------
  // A small description of an outfit for the map sprite (sprites.js draws it small, in the people-v1 shapes): the hair, its
  // colors, and each slot's kind and color ramp. Sarah's and Keegan's map sprites read it every frame, so it's cached by the
  // outfit itself and a change in Style shows straight away.
  function mix(a, b) { var h = function (x, i) { return parseInt(x.substr(1 + i * 2, 2), 16); }, o = '#'; for (var i = 0; i < 3; i++) { var v = Math.round((h(a, i) + h(b, i)) / 2); o += (v < 16 ? '0' : '') + v.toString(16); } return o; }
  var WEAR = {}, WEARN = 0;
  function wearRaw(o, H, who, noHat) {
    var pc = function (slot) { var w = o[slot], d = w && BYID[w.id]; return d ? { kind: d.kind, r: SS.partRamp(o, slot).slice(0, 4) } : null; };
    var T = pc('top'), Cc = pc('coat'), Dr = pc('dress'), Hat = pc('hat');
    if (T) { var pr = SS.printOf(o); T.print = pr && ((pr.front || []).join('') || (pr.back || []).join('')) ? pr.col : null; T.s = SS.partRamp(o, 'top', 'sleeves').slice(0, 4); }
    if (T && T.kind === 'flannel') { var pt = o.top.pats && o.top.pats.shirt; if (pt && pt.p && pt.p !== 'plain') T.kind = 'tee'; else T.p = [T.r[1], T.r[2], mix(T.r[2], T.r[3]), T.r[3]]; }   // the map's plaid shades (green: people-v1's own); a pattern replaces the tartan
    var dd = function (slot) { var w = o[slot]; return w ? BYID[w.id] || {} : {}; }, Cd = dd('coat'), Dd = dd('dress');
    if (T) T.sleeve = SS.sleeveOf(BYID[o.top.id]);
    var gl = pc('glasses');
    return { hair: o.hair || (who === 'keegan' ? 'buzz' : 'sarah-curls'), H: H.slice(0, 4), top: T, coat: Cc ? Cc.r : null, bottom: pc('bottom'), dress: Dr ? Dr.r : null, shoes: pc('shoes'), hat: noHat || !Hat ? null : Hat.r,
      hatKind: Hat && !noHat ? Hat.kind : null, coatHip: Cd.len === 'hip', coatArms: !!Cc && Cd.sleeve !== 'none', dressSleeve: Dr ? Dd.sleeve || 'none' : null, dressPants: !!Dd.pants, dressCrew: !!Dd.crew,
      glasses: gl ? { r: gl.r, sun: gl.kind === 'sunglasses' } : null, scarf: pc('scarf') ? pc('scarf').r : null, bag: pc('bag') ? pc('bag').r : null };
  }
  SS.wearDesc = function (o, H, who, noHat) {
    var key = who + '|' + JSON.stringify(o) + '|' + H.join() + (noHat ? '|n' : '');
    if (WEAR[key]) return WEAR[key];
    var D = wearRaw(o, H, who, noHat);
    D.k = '~' + key; D.outfit = o; D.noHat = !!noHat;   // the outfit itself, for the PixelLab layers (pixart.js)
    // patterns on each piece's main part (part C): the same outfit again with that part in key colors, for sprites.js
    var main = function (slot) { var w = o[slot], d = w && BYID[w.id]; return d ? SS.partsOf(d)[0] : null; };
    D.pats = SS.patternsOf(o).filter(function (pt) { return pt.part === main(pt.slot) && !(noHat && pt.slot === 'hat'); }).map(function (pt) {
      SS.keyPart(pt.slot, pt.part); var Dk; try { Dk = wearRaw(o, H, who, noHat); } finally { SS.keyPart(null); }
      return { name: pt.name, a: SS.partRamp(o, pt.slot, pt.part), b: pt.b, D: Dk };
    });
    if (++WEARN > 200) { WEAR = {}; WEARN = 0; }
    return (WEAR[key] = D);
  };
  // what Sarah or Keegan wears on the map right now (noHat: in bed, the cap comes off)
  SS.mapWear = function (G, who, noHat) {
    if (!G || !G.save || (who !== 'sarah' && who !== 'keegan')) return null;
    return SS.wearDesc(SS.sleepTime(G) && !(G.menu && G.menu.kind === 'style') ? SS.sleepOutfitOf(G, who) : SS.outfitOf(G, who), SS.hairColors(G, who), who, noHat);   // pajamas late at night (spec 006)
  };

  // ---------- the big figure (about 50 x 120, mockups/style-v1), drawn in all four turns ----------
  var SK = ['#fbdcc6', '#f2c3a6', '#dfa184', '#c27f66'];
  var BEARD = ['#8a5c40', '#6b4632', '#503425', '#382419'];
  // the print letters: rounded 3 x 5 pixel letters in one style (spec 002, part D, Claude default): A to Z, 0 to 9, a heart, a star, ! ? '
  var GL = SS.PRINT_FONT = {
    A: ['.#.', '#.#', '###', '#.#', '#.#'], B: ['##.', '#.#', '##.', '#.#', '##.'], C: ['.##', '#..', '#..', '#..', '.##'], D: ['##.', '#.#', '#.#', '#.#', '##.'],
    E: ['###', '#..', '##.', '#..', '###'], F: ['###', '#..', '##.', '#..', '#..'], G: ['.##', '#..', '#.#', '#.#', '.##'], H: ['#.#', '#.#', '###', '#.#', '#.#'],
    I: ['###', '.#.', '.#.', '.#.', '###'], J: ['..#', '..#', '..#', '#.#', '.#.'], K: ['#.#', '#.#', '##.', '#.#', '#.#'], L: ['#..', '#..', '#..', '#..', '###'],
    M: ['#.#', '###', '###', '#.#', '#.#'], N: ['#.#', '###', '###', '###', '#.#'], O: ['.#.', '#.#', '#.#', '#.#', '.#.'], P: ['##.', '#.#', '##.', '#..', '#..'],
    Q: ['.#.', '#.#', '#.#', '##.', '.##'], R: ['##.', '#.#', '##.', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'], T: ['###', '.#.', '.#.', '.#.', '.#.'],
    U: ['#.#', '#.#', '#.#', '#.#', '.##'], V: ['#.#', '#.#', '#.#', '#.#', '.#.'], W: ['#.#', '#.#', '###', '###', '#.#'], X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
    Y: ['#.#', '#.#', '.#.', '.#.', '.#.'], Z: ['###', '..#', '.#.', '#..', '###'],
    0: ['.#.', '#.#', '#.#', '#.#', '.#.'], 1: ['.#.', '##.', '.#.', '.#.', '###'], 2: ['##.', '..#', '.#.', '#..', '###'], 3: ['##.', '..#', '.#.', '..#', '##.'],
    4: ['#.#', '#.#', '###', '..#', '..#'], 5: ['###', '#..', '##.', '..#', '##.'], 6: ['.##', '#..', '##.', '#.#', '.#.'], 7: ['###', '..#', '.#.', '.#.', '.#.'],
    8: ['.#.', '#.#', '.#.', '#.#', '.#.'], 9: ['.#.', '#.#', '.##', '..#', '##.'],
    '!': ['.#.', '.#.', '.#.', '...', '.#.'], '?': ['##.', '..#', '.#.', '...', '.#.'], "'": ['.#.', '.#.', '...', '...', '...'],
    '♥': ['#.#', '###', '###', '.#.', '...'], '★': ['.#.', '###', '.#.', '#.#', '...'], ' ': ['...', '...', '...', '...', '...'] };
  // what she types becomes print letters: capitals, numbers, ! ? ', a heart (<3 or the heart key) and a star (*); 6 at most
  SS.printLine = function (s) {
    s = String(s || '').toUpperCase().replace(/<3/g, '♥').replace(/[❤♡❣]️?/g, '♥').replace(/\*/g, '★').replace(/[‘’]/g, "'");
    var out = ''; for (var i = 0; i < s.length && out.length < 6; i++) if (GL[s[i]]) out += s[i];
    return out.replace(/^ +| +$/g, '');
  };
  var FIG_W = 52, FIG_H = 124, FIG = {};
  // tattoo designs (spec 003, part D: a heart, a flower, a cat, a star, a moon, a swallow, a vine and a small word), 5 px wide
  var TATS = SS.TATTOOS = { heart: ['#.#', '###', '.#.'], flower: ['.#.', '#.#', '.#.', '.#.'], cat: ['#.#', '###', '###'], star: ['.#.', '###', '.#.', '#.#'],
    moon: ['.##', '#..', '#..', '.##'], swallow: ['#...#', '.###.', '..#..'], vine: ['#.', '.#', '#.', '.#', '#.'], word: ['#.#.#', '###.#', '#.#.#'] };
  var MARKS = SS.MARKS = { dot: ['#'], oval: ['##'], heart: ['#.#', '.#.'], splash: ['.#', '##', '#.'] };
  // face: 0 front, 1 side (facing right), 2 back, 3 the other side (side, mirrored)
  // Sarah and Keegan in PixelLab layers when every layer they wear has a picture (spec 012, part G), else the code figure
  // made people, the Creator's draft and a gig's guest draw in pictures when their look and outfit have them (Job 7, pixart.js)
  SS.figure = function (G, who, face, t) { var L = SS.lookOf(G, who), o = SS.outfitOf(G, who), H = SS.hairColors(G, who), raw = who !== 'sarah' && who !== 'keegan' && SS.madeArt ? SS.rawLookOf(G, who) : null, ma = raw && SS.madeArt(raw, o);
    return ((who === 'sarah' || who === 'keegan') && SS.artFigure(who, L, o, H, face)) || (ma && SS.artRowFigure(ma, face, raw)) || figureRaw(L, o, H, face, t); };
  // any look and outfit (the Creator's cards draw each choice this way)
  // any look and outfit in pictures where the pictures cover it, else the code figure (Keegan's pick Dec 10, Style sweep F 4:
  // the Creator's option cards, a made person's Favorites card and the challenge board's client faces). Returns { img, win }:
  // win(x, y, w, h) maps a box on the 52 x 124 code figure (its head 9..43 by 4..40) onto this figure, so a crop shows the same
  // part of the person either way
  SS.lookFigure = function (rawLook, o, H, face) {
    var art = SS.madeArt && SS.madeArt(rawLook, o), pic = art && SS.artRowFigure && SS.artRowFigure(art, face || 0, rawLook);
    if (pic && !pic.waiting && SS.artHeadBox) {
      var hb = SS.artHeadBox(art.head, 'style.' + (face === 2 ? 'back' : face % 2 ? 'side' : 'front'));
      if (!hb) return { img: pic, art: art, waiting: true, win: function () { return [0, 0, 1, 1]; } };   // its head still decoding: a see-through corner this frame, never the code figure
      var sx = (hb[2] - hb[0] + 1) / 34, sy = (hb[3] - hb[1] + 1) / 36;
      return { img: pic, art: art, win: function (x, y, w, h) { return [Math.round(hb[0] + (x - 9) * sx), Math.round(hb[1] + (y - 4) * sy), Math.max(1, Math.round(w * sx)), Math.max(1, Math.round(h * sy))]; } };
    }
    var down = SS.codeHeadDown(rawLook);   // a crop that starts on the head starts where this person's head is (a kid's is lower)
    return { img: SS.figureRaw(rawLook, o, H, face || 0, 0), art: null, win: function (x, y, w, h) { return [x, y < 34 ? y + down : y, w, h]; } };
  };
  SS.figureRaw = function (rawLook, o, H, face, t) { var L = {}; for (var k in rawLook) L[k] = rawLook[k]; L.skin = SS.SKINS[rawLook.skin || 0]; L.eye = SS.EYE_COLORS[rawLook.eye || 0]; L.lip = rawLook.lip !== undefined ? SS.LIP_COLORS[rawLook.lip] : null; return figureRaw(L, o, H, face, t || 0); };
  // SS.codeFace (spec 012, part D, People: the code face over a PixelLab head): the same drawing as the figure, with only
  // the face's own strokes let through (eyes, brows, nose, mouth, freckles, blush, hoops, the Creator's face extras; not
  // the skin, head, ears, hair or beard, which are pictures), or only the print letters (what: 'print'). Exactly today's
  // face, so every look option keeps working. Takes a look as SS.lookOf gives it; face 0 front, 1 side, 2 back
  // what 'facial': the Creator's facial hair alone (stubble, a mustache, a goatee: no pictures), so it can go over any face
  // what 'eyes': the eyes alone (lash line, white, iris and lashes, not the skin round them), for the hair rule (pixart.js, eyeMask)
  // the Creator sliders a picture can't follow (jaw, cheeks, height, build): hidden while people are pictures, their saved values
  // kept but not drawn (spec 003 part C, Dec 22)
  SS.HIDDEN_SLIDERS = ['jaw', 'cheek', 'height', 'build'];
  // eyebrow shapes (spec 003 part B): the strokes of the left brow, [across from the outer end, down, wide], mirrored for the
  // right one. straight is the brow everyone had before; thin is one soft row, half brow and half skin
  var BROWS = SS.BROW_SHAPES = { straight: [[0, 0, 5]], soft: [[1, 0, 4], [0, 1, 1]], high: [[4, 1, 1], [3, 0, 1], [1, -1, 2], [0, 0, 1], [-1, 1, 1]], rounded: [[4, 0, 1], [1, -1, 3], [0, 0, 1]],
    thick: [[1, -1, 4], [0, 0, 5]], thin: [[0, 0, 5]], angled: [[2, 0, 3], [0, -1, 2], [-1, 0, 1]], short: [[2, 0, 3]] };
  function halfway(a, b) { var q = function (h, i) { return parseInt(h.substr(1 + i * 2, 2), 16); }; return '#' + [0, 1, 2].map(function (i) { var v = Math.round((q(a, i) + q(b, i)) / 2); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  var FACE = null, FACES = {};
  SS.codeFace = function (L, o, H, face, what) {
    var k = what + '|' + face + '|' + JSON.stringify(L) + '|' + (what === 'print' || what === 'extras' ? JSON.stringify(o) : '') + '|' + H.join();
    if (FACES[k]) return FACES[k];
    var cv = document.createElement('canvas'); cv.width = FIG_W; cv.height = FIG_H;
    FACE = { on: false, what: what };
    // what 'extras': only the code extras the outfit wears (glasses, sunglasses, hoops, the claw clip: SS.CODE_EXTRAS), which
    // have no pictures and won't get any (too small for PixelLab; spec 012, part D, step 12)
    var oo = what === 'print' ? o : { hair: 'bald' };
    if (what === 'extras') SS.CODE_EXTRAS.forEach(function (sl) { if (o && o[sl]) oo[sl] = o[sl]; });
    // the face filter is in R(); the code hair's curved strokes (side strands, the pinned bun's hook) draw with stroke() and
    // fill(), so on this canvas they only draw while the filter is on, never code hair over a picture (Dec 9 sweep D 1)
    var fc = cv.getContext('2d'), P2 = CanvasRenderingContext2D.prototype;
    ['stroke', 'fill'].forEach(function (fn) { fc[fn] = function () { if (FACE && FACE.on) return P2[fn].apply(this, arguments); }; });
    try { draw(fc, L, oo, face === 3 ? 1 : face, 0, H); } finally { FACE = null; }
    if (Object.keys(FACES).length > 60) FACES = {};
    return (FACES[k] = cv);
  };
  // highlights (spec 003 part B): the shine and light strands take the shade she picked
  function withHi(L, H) { var h = L.hi !== undefined && L.hi !== null && SHADES[L.hi]; return h ? [h[0], h[1], H[2], H[3]] : H; }
  function figureRaw(L, o, H, face, t) {
    H = withHi(L, H);
    var key = (face === 2 ? 'b' : face % 2 ? 's' : 'f') + '|' + JSON.stringify(o) + '|' + JSON.stringify(L) + '|' + H[1] + '|' + (t % 8 < 4 ? 0 : 1);
    if (FIG[key]) return FIG[key];
    var cv = document.createElement('canvas'); cv.width = FIG_W; cv.height = FIG_H;
    var BW = { broad: [[38, 96, 2]], curvy: [[66, 100, 2], [46, 66, 1]], sturdy: [[38, 116, 2]] }[L.build];
    var TU = L.tune || {}, bk = TU.build || 0;
    var paint = function (cc) {
      draw(cc, L, o, face === 3 ? 1 : face, t % 8 < 4 ? 0 : 1, H);
      if (BW) BW.forEach(function (b) { widen(cc, b[0], b[1], b[2]); });   // builds (spec 003, part B): widened from the middle out
      if (bk > 0) widen(cc, 38, 96, bk); else if (bk < 0) narrow(cc, 40, 96, -bk);   // the build slider (part C)
      bodyRows(cc, L.age, TU.height || 0);   // ages and the height slider (parts C and D): the body itself gets shorter or longer
      soften(cc);
    };
    var cx2 = cv.getContext('2d'); paint(cx2);
    // patterns (part C): the part is found by drawing it again in key colors, then the pattern takes its pixels' light and shade
    SS.patternsOf(o).forEach(function (pt) {
      var kc = document.createElement('canvas'); kc.width = FIG_W; kc.height = FIG_H;
      SS.keyPart(pt.slot, pt.part); try { paint(kc.getContext('2d')); } finally { SS.keyPart(null); }
      SS.patternize(cv, kc, pt.name, SS.partRamp(o, pt.slot, pt.part), pt.b, 2);
    });
    var n = Object.keys(FIG); if (n.length > 80) FIG = {};
    return (FIG[key] = cv);
  }
  // round every outside corner of the outline by a pixel, so the figure reads soft, not blocky (spec 002, Art)
  function soften(c) {
    var im = c.getImageData(0, 0, FIG_W, FIG_H), d = im.data, Wd = FIG_W;
    var ink = function (x, y) { if (x < 0 || y < 0 || x >= Wd || y >= FIG_H) return false; var i = (y * Wd + x) * 4; return d[i + 3] === 255 && d[i] === 59 && d[i + 1] === 36 && d[i + 2] === 48; };
    var empty = function (x, y) { if (x < 0 || y < 0 || x >= Wd || y >= FIG_H) return true; return d[(y * Wd + x) * 4 + 3] < 128; };
    var cut = [];
    for (var y = 0; y < FIG_H; y++) for (var x = 0; x < Wd; x++) {
      if (!ink(x, y)) continue;
      var u = empty(x, y - 1), dn = empty(x, y + 1), l = empty(x - 1, y), rt = empty(x + 1, y);
      if ((u && l && !dn && !rt) || (u && rt && !dn && !l) || (dn && l && !u && !rt) || (dn && rt && !u && !l)) cut.push((y * Wd + x) * 4);
    }
    cut.forEach(function (i) { d[i + 3] = 0; });
    c.putImageData(im, 0, 0);
  }
  function narrow(c, y0, y1, k) {
    var src = c.getImageData(0, y0, FIG_W, y1 - y0), out = c.createImageData(FIG_W, y1 - y0), mid = 25;
    for (var y = 0; y < y1 - y0; y++) for (var x = 0; x < FIG_W; x++) {
      var sx = x < mid ? x - k : x > mid ? x + k : mid; if (sx < 0 || sx >= FIG_W) continue;
      var i = (y * FIG_W + x) * 4, j = (y * FIG_W + sx) * 4; for (var q = 0; q < 4; q++) out.data[i + q] = src.data[j + q];
    }
    c.putImageData(out, 0, y0);
  }
  // ages (spec 003, part D): a kid is about two-thirds as tall and a teen about nine-tenths, by leaving out rows of the body (the
  // head stays its size, so a kid reads young, not shrunk); an elder stoops a little. The height slider adds or leaves out leg rows.
  // The feet stay where they stand.
  // how many rows lower the code figure's head sits than an adult's (up is minus): the Creator's zoom and cards look there
  // (creator fixes, Job 1: a kid's face was cut off)
  SS.codeHeadDown = function (look) { var r = rowsOf(look && look.age, look && look.tune && look.tune.height || 0), n = 0, y; for (y in r.dropped) n++; for (y in r.doubled) if (!r.dropped[y]) n--; return n; };
  function rowsOf(age, h) {
    var drop = [], add = [], band = function (y0, y1, n) { var out = []; for (var i = 0; i < n; i++) out.push(Math.round(y0 + (y1 - y0) * (i + .5) / n)); return out; };
    if (age === 'kid') drop = drop.concat(band(82, 108, 16), band(47, 74, 10), band(38, 43, 2));
    if (age === 'teen') drop = drop.concat(band(84, 106, 4), band(50, 72, 3));
    if (age === 'elder') drop = drop.concat(band(40, 44, 2));
    if (h < 0) drop = drop.concat(band(84, 106, -h * 2)); if (h > 0) add = band(86, 104, h * 2);
    var dropped = {}, doubled = {};
    drop.forEach(function (y) { dropped[y] = 1; }); add.forEach(function (y) { doubled[y] = 1; });
    return { any: drop.length || add.length, dropped: dropped, doubled: doubled };
  }
  function bodyRows(c, age, h) {
    var rows = rowsOf(age, h), dropped = rows.dropped, doubled = rows.doubled; if (!rows.any) return;
    var src = c.getImageData(0, 0, FIG_W, FIG_H), out = c.createImageData(FIG_W, FIG_H), sy = FIG_H - 1;
    for (var oy = FIG_H - 1; oy >= 0 && sy >= 0; ) {
      if (dropped[sy]) { sy--; continue; }
      var copies = doubled[sy] ? 2 : 1;
      for (var k = 0; k < copies && oy >= 0; k++, oy--) for (var x = 0; x < FIG_W; x++) { var i = (oy * FIG_W + x) * 4, j = (sy * FIG_W + x) * 4; for (var q = 0; q < 4; q++) out.data[i + q] = src.data[j + q]; }
      sy--;
    }
    c.putImageData(out, 0, 0);
  }
  function widen(c, y0, y1, k) {
    var src = c.getImageData(0, y0, FIG_W, y1 - y0), out = c.createImageData(FIG_W, y1 - y0), mid = 25;
    for (var y = 0; y < y1 - y0; y++) for (var x = 0; x < FIG_W; x++) {
      var sx = x < mid - k ? x + k : x > mid + k ? x - k : mid, i = (y * FIG_W + x) * 4, j = (y * FIG_W + sx) * 4;
      for (var q = 0; q < 4; q++) out.data[i + q] = src.data[j + q];
    }
    c.putImageData(out, 0, y0);
  }
  function draw(c, L, o, face, bob, H) {
    function R(x, y, w, h, col) { if (FACE && (!FACE.on || FACE.what === 'eyes' && S.indexOf(col) >= 0)) return; c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
    function E(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
    function print(s, cx, y, col, sh) { var w = s.length * 4 - 1, x = Math.round(cx - w / 2); for (var i = 0; i < s.length; i++) { var g = GL[s[i]] || GL[' ']; for (var r = 0; r < 5; r++) for (var q = 0; q < 3; q++) if (g[r][q] === '#') { R(x + i * 4 + q, y + r + 1, 1, 1, sh); R(x + i * 4 + q, y + r, 1, 1, col); } } }
    var S = L.skin || SK, side = face === 1, back = face === 2;
    // fine tuning (spec 003, part C): each slider -3 to 3, the middle the default; big steps change a part's shape, small ones nudge it
    var TU = L.tune || {}, tv = function (k) { return TU[k] || 0; }, eg = Math.round(tv('eyeGap') / 1.5), hold = L.eyeHold || [0, 0], eL = 17 - eg + hold[0], eR = 28 + eg - hold[1], ey0 = Math.round(tv('eyeY') / 1.5), by0 = Math.round(tv('browY') / 1.5);
    if (tv('eyeSize') >= 2) L.eyes = 'round'; else if (tv('eyeSize') <= -2) L.eyes = 'small';
    if (tv('lipFull') >= 2) L.lips = 'full'; else if (tv('lipFull') <= -2) L.lips = 'small';
    if (tv('noseSize') >= 2) L.nose = 'wide'; else if (tv('noseSize') <= -2) L.nose = 'pointed';
    if (tv('jaw') <= -2) L.face = 'heart'; else if (tv('jaw') >= 2) L.face = 'square';
    var col = function (slot) { return SS.partRamp(o, slot); };   // the main part's colors: painted, or the swatch (part C)
    var kind = function (slot) { var w = o[slot]; return w && BYID[w.id] ? BYID[w.id].kind : null; };
    var T = col('top'), Tk = kind('top'), Cc = col('coat'), B = col('bottom'), Bk = kind('bottom'), Dr = col('dress'), Sh = col('shoes'), Shk = kind('shoes'), Hat = col('hat');
    // the rest of the 60 pieces (build order step 2): each piece's traits shape the same body (sleeves, lengths, collars, flare)
    var pieceIn = function (slot) { var w = o[slot]; return w ? BYID[w.id] || null : null; };
    var Td = pieceIn('top'), Cd = pieceIn('coat'), Dd = pieceIn('dress'), Bd = pieceIn('bottom'), Hk = kind('hat');
    var tSleeve = Td ? SS.sleeveOf(Td) : 'short', dSleeve = Dd ? Dd.sleeve || 'none' : null, coatArms = !!Cc && !(Cd && Cd.sleeve === 'none');
    var longSleeve = coatArms || (Dr ? dSleeve === 'long' : tSleeve === 'long');
    var coatEnd = Cd && Cd.len === 'hip' ? 80 : 95, coatLen = coatEnd - 43;
    var dPants = !!(Dd && Dd.pants), skirtRows = Dd && Dd.len === 'mini' ? 14 : 22, flare = Dd && Dd.flare ? 3 : 4;
    var legsBare = Dr ? !dPants : (!B || Bk === 'skirt' || Bk === 'shorts');
    var TEE = ['#fff8ee', '#f7f3ec', '#e9e2d8', '#cfc6b8'];
    var under = !T && !Dr ? ['#fff8ee', '#f7f3ec', '#e9e2d8', '#cfc6b8'] : null;   // nothing on top: a plain undershirt (never bare)
    if (under) { T = under; }
    // the other parts (part C): sleeves, a coat's sleeves, and trims drawn in one color
    var Ts = o.top ? SS.partRamp(o, 'top', 'sleeves') || T : T, CcS = Cc ? SS.partRamp(o, 'coat', 'sleeves') || Cc : null;
    var straps = Dr ? SS.partCol(o, 'dress', 'straps', Dr[2]) : null, patOn = function (slot, part) { var w = o[slot]; return !!(w && w.pats && w.pats[part] && w.pats[part].p && w.pats[part].p !== 'plain'); };
    var collar = T ? SS.partCol(o, 'top', 'collar', T[3]) : null, teeC = SS.partCol(o, 'top', 'tee', '#f7f3ec'), Th = o.top ? SS.partRamp(o, 'top', 'hood') || T : T;
    if (!B && !Dr) B = ['#fbeedd', '#f3e3d0', '#e3cfb8', '#c9b49a'];   // nothing on the bottom: soft shorts
    if (dPants) B = Dr;   // pajamas: the pants are the set's own
    var bottomShort = !o.bottom && !Dr, shortsBand = bottomShort || (!Dr && Bk === 'shorts');
    var sleeveRamp = coatArms ? CcS : Dr ? (dSleeve === 'long' ? Dr : null) : (tSleeve === 'long' ? Ts : null);
    // the body's outline pass, then the fill pass (mockups/style-v1: outlines only show on the outside)
    function parts(pass) {
      function r(px, py, w, h, cc) { if (pass === 0) R(px - 1, py - 1, w + 2, h + 2, INK); else R(px, py, w, h, cc); }
      function e(cx, cy, rx, ry, cc) { if (pass === 0) E(cx, cy, rx + 1, ry + 1, INK); else E(cx, cy, rx, ry, cc); }
      var legs = function () {
        // shaped legs: wider at the thigh, narrower below the knee (spec 002: no blocky bodies)
        var lc = legsBare ? S : B;
        if (side) { r(21, 80, 9, 14, lc[2]); r(21, 94, 8, 14, lc[2]); r(18, 80, 11, 14, lc[1]); r(19, 94, 9, 4, lc[1]); r(19, 98, 8, 10, lc[1]); r(18, 99, 1, 5, lc[1]); return; }
        if (legsBare) { r(15, 80, 8, 14, S[1]); r(16, 94, 7, 15, S[1]); r(27, 80, 8, 14, S[2]); r(27, 94, 7, 15, S[2]); }
        else if (Bk === 'wide' && !Dr) { r(14, 80, 10, 16, B[1]); r(13, 96, 11, 13, B[1]); r(26, 80, 10, 16, B[2]); r(26, 96, 11, 13, B[2]); }   // wide legs
        else if (Bk === 'leggings' && !Dr) { r(15, 80, 9, 16, B[1]); r(16, 96, 7, 13, B[1]); r(26, 80, 9, 16, B[2]); r(27, 96, 7, 13, B[2]); }   // slim
        else { r(14, 80, 10, 16, B[1]); r(15, 96, 9, 13, B[1]); r(26, 80, 10, 16, B[2]); r(26, 96, 9, 13, B[2]); }
        if (shortsBand) { r(14, 76, 10, 12, B[1]); r(26, 76, 10, 12, B[2]); }
      };
      var shoes = function () {
        var s = Sh && Shk !== 'sandals' ? Sh : S, top = Shk === 'rainboots' ? 97 : (!Sh || Shk === 'boots' || Shk === 'hightops') ? 107 : 110;
        if (Shk === 'heels') { if (side) { r(19, 111, 9, 5, s[1]); r(27, 112, 5, 4, s[1]); return; } r(15, 111, 9, 5, s[1]); r(26, 111, 9, 5, s[2]); return; }
        if (side) { r(18, top, 10, 116 - top, s[1]); r(27, 109, 6, 7, s[1]); return; }   // heel to toe, the toe forward
        r(14, top, 11, 116 - top, s[1]); r(13, 110, 1, 6, s[1]); r(25, top, 11, 116 - top, s[2]); r(36, 110, 1, 6, s[2]);
      };
      legs(); shoes();
      // arms
      var armC = longSleeve ? sleeveRamp : null;
      if (!side) {
        // arms narrow from the shoulder to the wrist
        if (armC) { r(5, 45 + bob, 8, 19, armC[1]); r(6, 64 + bob, 7, 14, armC[1]); r(37, 45 + bob, 8, 19, armC[2]); r(37, 64 + bob, 7, 14, armC[2]); }
        else { r(5, 48 + bob, 6, 16, S[1]); r(6, 64 + bob, 5, 14, S[1]); r(39, 48 + bob, 6, 16, S[2]); r(39, 64 + bob, 5, 14, S[2]); }
        e(8, 79 + bob, 3, 3, S[1]); e(42, 79 + bob, 3, 3, S[2]);
      }
      // the bottom's waist, a skirt or a dress
      if (Dr) {
        if (dPants) { if (side) r(17, 44 + bob, 16, 32, Dr[1]); else r(13, 44 + bob, 24, 32, Dr[1]); }   // a pajama top over its pants
        else if (side) { r(17, 44 + bob, 16, 30, Dr[1]); for (var k = 0; k < skirtRows; k++) r(17 - Math.floor(k / (flare + 1)), 72 + k, 16 + Math.floor(k / (flare + 1)) * 2, 1, Dr[1]); }
        else { r(13, 44 + bob, 24, 30, Dr[1]); for (var k2 = 0; k2 < skirtRows; k2++) r(13 - Math.floor(k2 / flare), 72 + k2, 24 + Math.floor(k2 / flare) * 2, 1, Dr[1]); }
        if (!side && dSleeve === 'short') { var dsc = Dd.tee ? TEE : Dr; r(6, 45 + bob, 8, 12, dsc[1]); r(36, 45 + bob, 8, 12, dsc[1]); }
      } else if (Bk === 'skirt') {
        if (side) for (var q = 0; q < 20; q++) r(17 - Math.floor(q / 4), 72 + q, 16 + Math.floor(q / 4) * 2, 1, B[1]);
        else for (var q2 = 0; q2 < 20; q2++) r(12 - Math.floor(q2 / 4), 72 + q2, 26 + Math.floor(q2 / 4) * 2, 1, B[1]);
      } else if (side) r(17, 72, 16, 10, B[1]); else r(13, 72, 24, 10, B[1]);
      // the top
      if (!Dr) {
        // a torso with rounded shoulders and a gentle waist; from the side, a chest in front and a curve at the small of the back
        for (var ty = 44; ty < 75; ty++) {
          var sh2 = ty === 44 ? 2 : ty === 45 ? 1 : 0, wst = ty >= 62 && ty <= 69 ? 1 : 0;
          if (side) r(17 + sh2 + (ty >= 58 && ty <= 66 ? 1 : 0), ty + bob, 16 - sh2 * 2 + (ty >= 48 && ty <= 57 ? 1 : 0) - (ty >= 58 && ty <= 66 ? 1 : 0) - wst, 1, T[1]);
          else r(12 + sh2 + wst, ty + bob, 26 - (sh2 + wst) * 2, 1, T[1]);
        }
        if (!side && !longSleeve && tSleeve !== 'none') { r(6, 45 + bob, 8, 12, Ts[1]); r(36, 45 + bob, 8, 12, Ts[1]); }
      }
      // a coat over it: long, to the knee
      if (Cc) { if (side) r(16, 43 + bob, 18, coatLen, Cc[1]); else r(11, 43 + bob, 28, coatLen, Cc[1]); }
      // from the side, the near arm hangs in front of the body
      // neck and head (the hair behind it first)
      if (side) r(22, 37, 7, 9, S[2]); else r(21, 37, 8, 9, S[2]);
      hairBack(pass, e, r);
      var hs = { round: [12, 13], oval: [11, 14], heart: [12, 12], square: [12, 12], long: [11, 15], diamond: [11, 13], wide: [14, 12], soft: [13, 13] }[L.face] || [12, 13];
      if (side) { // the head in profile (spec 002, side views): forehead, nose, lips and chin on the front edge, row by row
        for (var py = 12; py <= 38; py++) { var dy = (py - 25) / 13, xl = Math.round(25 - 11 * Math.sqrt(Math.max(0, 1 - dy * dy))), xr = profileEdge(py); if (py > 35) xl = Math.max(xl, 23); r(xl, py, xr - xl + 1, 1, S[1]); }
      }
      else { e(25, 25, hs[0], hs[1], S[1]); if (L.face === 'diamond') e(25, 26, 13, 4, S[1]); if (L.face === 'soft') e(25, 31, 11, 6, S[1]); if (L.face === 'square') r(14, 27, 23, 9, S[1]); if (L.face === 'heart') e(25, 31, 9, 7, S[1]); if (tv('jaw') === 1) e(25, 32, 10, 6, S[1]); if (tv('cheek') > 0) e(25, 28, hs[0] + Math.min(2, tv('cheek')), 6, S[1]); }
    }
    // the front edge of the head in profile, by row: forehead, brow, nose, lips, chin, jaw (the face shape and nose change it)
    function profileEdge(y) {
      var PR = { 12: 32, 13: 33, 14: 34, 15: 35, 16: 35, 17: 36, 18: 36, 19: 36, 20: 36, 21: 36, 22: 36, 23: 37, 24: 38, 25: 39, 26: 40, 27: 41, 28: 41, 29: 39, 30: 37, 31: 37, 32: 37, 33: 36, 34: 36, 35: 35, 36: 35, 37: 33, 38: 30 };
      var x = PR[y] || 30;
      if ((L.nose === 'long' || L.nose === 'pointed') && y >= 25 && y <= 28) x += 1;
      if (L.nose === 'pointed' && y === 27) x += 1;
      if (L.nose === 'wide' && y >= 28 && y <= 29) x = Math.max(x, 40);
      if (L.nose === 'roman' && y >= 23 && y <= 26) x += 1;
      if ((L.nose === 'snub' || L.nose === 'small') && y >= 26 && y <= 28) x -= 1;
      if (L.nose === 'flat' && y >= 26 && y <= 27) x -= 1;
      if (L.face === 'long' && y >= 35) x += 1;
      if (L.face === 'wide' && y >= 30 && y <= 34) x += 1;
      if (L.lips === 'pout' && (y === 32 || y === 33)) x += 1;
      if (L.face === 'square' && y >= 34) x += 1;
      if (L.face === 'heart' && y >= 36) x -= 1;
      if (L.lips === 'full' && (y === 32 || y === 33)) x += 1;
      return x;
    }
    // from the side, the near arm hangs in front of the body, outlined over it: a sleeve (short or long), the arm and the hand
    function sideArm() {
      var armC = longSleeve ? sleeveRamp : null, top = Dr || tSleeve === 'none' ? 40 : 44;
      function box(x, y, w, h, col) { R(x - 1, y - 1, w + 2, h + 2, INK); R(x, y, w, h, col); }
      E(25, 80 + bob, 4, 4, INK); E(25, 80 + bob, 3, 3, S[1]); R(24, 78 + bob, 2, 1, S[0]); R(26, 82 + bob, 1, 1, S[2]);
      if (armC) {
        box(21, 45 + bob, 8, 33, armC[1]); R(21, 45 + bob, 2, 31, armC[0]); R(27, 47 + bob, 2, 29, armC[2]); R(21, 76 + bob, 8, 2, armC[3]);
        if (!Cc && Tk === 'flannel' && !patOn('top', 'sleeves')) for (var ay = 49; ay < 76; ay += 5) R(21, ay + bob, 8, 1, '#b8434a');
        if (!Cc && Tk === 'flannel' && !patOn('top', 'sleeves')) R(24, 45 + bob, 1, 31, '#e9e4dc');
        R(22, 60 + bob, 6, 1, armC[2]);   // the bend at the elbow
        E(25, 80 + bob, 4, 4, INK); E(25, 80 + bob, 3, 3, S[1]); R(24, 78 + bob, 2, 1, S[0]); R(23, 77 + bob, 4, 1, armC[3]);
        return;
      }
      box(22, top + bob, 6, 78 - top, S[1]); R(22, top + 1 + bob, 2, 76 - top, S[0]); R(27, top + 2 + bob, 1, 74 - top, S[2]); R(23, 63 + bob, 4, 1, S[2]);
      E(25, 80 + bob, 4, 4, INK); E(25, 80 + bob, 3, 3, S[1]); R(24, 78 + bob, 2, 1, S[0]); R(26, 82 + bob, 1, 1, S[2]);
      var shortC = Dr ? (dSleeve === 'short' ? (Dd.tee ? TEE : Dr) : null) : (tSleeve === 'short' ? Ts : null);
      if (shortC) { box(20, 45 + bob, 10, 12, shortC[1]); R(20, 45 + bob, 3, 11, shortC[0]); R(28, 46 + bob, 2, 10, shortC[2]); R(20, 56 + bob, 10, 1, shortC[3]); }
      else if (Dr) { R(23, top + bob, 2, 5, straps); }
      else R(23, top + bob, 2, 5, T[1]);   // a tank's strap
    }
    function hairBack(pass, e, r) {
      var st = HAIR_BASE[o.hair] || o.hair;
      if (o.hair === 'spacebuns') { e(14, 8, 6, 5, H[1]); e(36, 8, 6, 5, H[1]); }
      if (st === 'buzz' || st === 'crop') { if (side) e(25, 21, 12, 11, H[2]); else e(25, 21, 13, 11, H[2]); return; }
      if (st === 'pinned') { e(25, 7, 8, 5, H[1]); if (side) { e(19, 5, 6, 5, H[1]); e(23, 24, 15, 16, H[2]); } else e(25, 24, 17, 16, H[2]); if (!side) [[10, 33], [12, 37], [15, 39], [35, 39], [38, 37], [40, 33]].forEach(function (q) { e(q[0], q[1], 3, 3, H[2]); }); }
      if (st === 'bob') { if (side) { e(23, 22, 14, 14, H[2]); r(11, 22, 18, 16, H[2]); } else { e(25, 22, 16, 15, H[2]); r(9, 22, 32, 16, H[2]); } }
      if (st === 'curls') { if (side) { e(22, 24, 15, 16, H[2]); e(18, 44, 9, 14, H[2]); } else { e(25, 24, 17, 16, H[2]); e(12, 44, 6, 14, H[2]); e(38, 44, 6, 14, H[2]); if (back) e(25, 44, 14, 14, H[2]); } }
      if (st === 'pony') { if (side) { e(24, 22, 14, 14, H[2]); r(8, 18, 6, 26, H[2]); } else { e(25, 22, 14, 14, H[2]); if (back) r(22, 30, 6, 24, H[2]); } }
      if (st === 'straight') { if (side) { e(23, 22, 14, 14, H[2]); r(11, 20, 14, 34, H[2]); } else { e(25, 22, 16, 15, H[2]); r(9, 22, 32, 32, H[2]); } }
      if (st === 'afro') { if (side) e(23, 20, 18, 18, H[2]); else e(25, 20, 21, 19, H[2]); }
      if (st === 'bun') { e(25, 3, 7, 6, H[1]); if (side) e(24, 22, 13, 14, H[2]); else e(25, 22, 14, 14, H[2]); }
      if (st === 'braids') { if (side) { e(24, 22, 14, 14, H[2]); r(14, 26, 6, 30, H[2]); } else { e(25, 22, 14, 14, H[2]); r(10, 26, 6, 32, H[2]); r(34, 26, 6, 32, H[2]); } }
      if (st === 'locs') { if (side) { e(23, 22, 15, 15, H[2]); r(10, 22, 16, 30, H[2]); } else { e(25, 22, 16, 15, H[2]); r(8, 22, 34, 30, H[2]); } }
    }
    // braids and locs: little stacked loops and ropes, light on the left, shade on the right
    function braid(x, y0, y1, dark, lite) { for (var y = y0; y < y1; y += 4) { R(x, y, 5, 3, lite); R(x + 1, y + 3, 3, 1, dark); R(x + 3, y, 2, 3, dark); } R(x + 1, y1, 3, 2, '#7fa7a0'); }
    function ropes(x0, x1, y0, y1, dark, lite) { for (var x = x0; x < x1; x += 3) { R(x, y0, 1, y1 - y0 - (x % 2) * 3, dark); R(x + 1, y0 + 1, 1, y1 - y0 - 3 - (x % 2) * 3, lite); } }
    E(26, 117, 20, 4, 'rgba(90,45,40,.25)');
    parts(0); parts(1);
    // ---------- shading and detail ----------
    // legs: jeans light and inseam (style-v1), bare legs a soft shade
    if (!legsBare) {
      if (side) { R(19, 82, 2, 26, B[0]); R(27, 82, 1, 26, B[3]); }
      else { R(15, 82, 3, 26, B[0]); R(27, 82, 2, 26, B[1]); R(24, 80, 2, 28, B[3]); R(24, 96, 2, 20, INK); R(24, 96, 2, 1, B[3]); }
    } else { if (side) R(19, 92, 2, 16, S[0]); else { R(16, 92, 2, 16, S[0]); R(33, 92, 1, 16, S[3]); } }
    if (!legsBare && Bd && !Dr && (Bd.cuff || Bk === 'joggers')) { var cc0 = Bd.cuff ? B[0] : B[3], cy0 = Bd.cuff ? 102 : 104; if (side) R(18, cy0, 11, 3, cc0); else { R(15, cy0, 9, 3, cc0); R(26, cy0, 9, 3, cc0); } }   // turned-up cuffs, jogger cuffs
    if (!Dr && (Bk === 'leggings' || Bk === 'joggers')) { if (side) R(17, 72, 16, 2, B[2]); else R(13, 72, 24, 2, B[2]); }   // an elastic waist
    else if (!Dr && Bk !== 'skirt') {
      if (side) { R(17, 80, 16, 1, B[3]); R(29, 73, 2, 6, B[2]); }
      else { R(13, 80, 24, 1, B[3]); R(24, 73, 1, 7, B[3]); R(22, 73, 6, 2, back ? B[2] : SS.partCol(o, 'bottom', 'button', '#e7bb4f')); if (back) { R(15, 82, 7, 6, B[2]); R(28, 82, 7, 6, B[3]); R(15, 82, 7, 1, B[3]); R(28, 82, 7, 1, INK); } }
    }
    if (Bk === 'skirt' && !Dr) { for (var pl = 0; pl < 7; pl++) { var px = side ? 15 + pl * 3 : 10 + pl * 5; R(px, 74, 1, 17, B[2]); R(px + 1, 74, 1, 17, B[0]); } R(side ? 12 : 8, 91, side ? 26 : 34, 1, SS.partCol(o, 'bottom', 'hem', B[3])); }
    // shoes
    var s2 = Sh || S, sole = Sh ? SS.partCol(o, 'shoes', 'sole', s2[3]) : s2[3];
    if (Shk === 'boots') { if (side) { R(18, 107, 5, 3, s2[0]); R(17, 114, 15, 2, sole); } else { R(14, 107, 4, 3, s2[0]); R(13, 114, 12, 2, sole); R(25, 114, 12, 2, sole); } }
    if (Shk === 'hightops') {
      if (side) { R(17, 113, 15, 3, '#f3efe8'); R(17, 115, 15, 1, sole); R(30, 111, 2, 3, '#f3efe8'); for (var la = 0; la < 3; la++) R(21 + la * 3, 108 + la, 2, 1, '#f3efe8'); }
      else { [13, 25].forEach(function (sx) { R(sx, 113, 12, 3, '#f3efe8'); R(sx, 115, 12, 1, sole); R(sx + 4, 108, 4, 1, '#f3efe8'); R(sx + 4, 110, 4, 1, '#f3efe8'); R(sx + 2, 109, 2, 3, '#d9d2c6'); }); }
    }
    var feet = side ? [17] : [13, 25];
    if (Shk === 'sneakers') feet.forEach(function (fx) { R(fx + 1, 113, side ? 14 : 11, 3, '#f3efe8'); R(fx + 1, 115, side ? 14 : 11, 1, sole); R(fx + 3, 111, 5, 1, s2[0]); });
    if (Shk === 'slippers') feet.forEach(function (fx) { R(fx + 1, 110, side ? 14 : 11, 3, s2[0]); R(fx + 4, 111, 3, 1, '#fff6ea'); R(fx + 1, 115, side ? 14 : 11, 1, s2[3]); });
    if (Shk === 'rainboots') feet.forEach(function (fx) { R(fx + 1, 97, side ? 10 : 11, 2, s2[0]); R(fx + 2, 99, 2, 12, s2[0]); R(fx, 114, side ? 15 : 12, 2, sole); });
    if (Shk === 'heels') feet.forEach(function (fx, i) { R(fx + 2, 109, 9, 1, s2[2]); R(side ? fx + 3 : fx + (i ? 9 : 2), 113, 2, 3, sole); });   // the ankle strap, the heel
    if (Shk === 'sandals') feet.forEach(function (fx) { R(fx + 1, 111, side ? 14 : 11, 1, s2[1]); R(fx + 1, 113, side ? 14 : 11, 1, s2[1]); R(fx, 115, side ? 15 : 12, 1, s2[2]); });
    if (Shk === 'socks') feet.forEach(function (fx) { R(fx + 1, 110, side ? 14 : 11, 1, s2[0]); R(fx + 1, 111, side ? 14 : 11, 1, s2[2]); });
    if (!Sh) { if (side) R(17, 114, 15, 2, S[2]); else { R(13, 114, 12, 2, S[2]); R(25, 114, 12, 2, S[3]); } }
    // arms
    if (!longSleeve) { if (side) R(23, 58 + bob, 2, 18, S[0]); else { R(6, 58 + bob, 2, 18, S[0]); R(42, 58 + bob, 2, 18, S[3]); } }
    // the top
    if (!Dr) {
      if (side) {
        R(17, 44 + bob, 4, 29, T[0]); R(30, 46 + bob, 3, 29, T[2]); R(17, 74, 16, 1, T[3]);
        if (!longSleeve && tSleeve !== 'none') { R(20, 56 + bob, 10, 1, Ts[3]); R(20, 45 + bob, 3, 11, Ts[0]); }
      } else {
        for (var sy = 44; sy < 73; sy++) { var ins = (sy === 44 ? 2 : sy === 45 ? 1 : 0) + (sy >= 62 && sy <= 69 ? 1 : 0); R(12 + ins, sy + bob, 5 - ins, 1, T[0]); if (sy >= 46) R(32, sy + bob, 6 - ins, 1, T[2]); }   // light and shade follow the waist
        R(13, 74, 24, 1, T[3]);
        if (!longSleeve && tSleeve !== 'none') { R(5, 45 + bob, 4, 11, Ts[0]); R(39, 45 + bob, 6, 11, Ts[2]); R(5, 56 + bob, 9, 1, Ts[3]); R(36, 56 + bob, 9, 1, Ts[3]); R(11, 46 + bob, 1, 10, INK); R(38, 46 + bob, 1, 10, INK); }
        var ck = Td && Td.collar;
        if (ck === 'shirt') { var scc = SS.partCol(o, 'top', 'collar', T[0]); if (!back) { for (var ci = 0; ci < 4; ci++) { R(18 + ci, 44 + ci + bob, 6 - ci, 1, scc); R(26, 44 + ci + bob, 6 - ci, 1, scc); } R(24, 48 + bob, 2, 26, T[2]); for (var bi = 50; bi < 72; bi += 6) R(24, bi + bob, 2, 2, '#fff8ee'); } else R(17, 44 + bob, 16, 2, scc); }
        else if (ck === 'v' && !back) { for (var vi = 0; vi < 6; vi++) R(21 + Math.floor(vi / 2), 44 + vi + bob, 8 - Math.floor(vi / 2) * 2, 1, S[1]); R(20, 44 + bob, 1, 1, collar); R(29, 44 + bob, 1, 1, collar); }
        else if (ck !== 'turtle') { if (!back) { R(20, 44 + bob, 10, 2, collar); R(21, 44 + bob, 8, 1, S[2]); } else R(21, 44 + bob, 8, 1, collar); }
        if (tSleeve === 'none') { var stc = SS.partCol(o, 'top', 'straps', T[1]); R(13, 39 + bob, 24, 5, S[1]); R(15, 39 + bob, 3, 6, stc); R(32, 39 + bob, 3, 6, stc); }   // a tank's straps over bare shoulders
      }
      if (Td && Td.collar === 'turtle') { var tx0 = side ? 21 : 19, tw0 = side ? 9 : 12; R(tx0 - 1, 36, tw0 + 2, 9, INK); R(tx0, 37, tw0, 8, T[1]); R(tx0, 37, 2, 8, T[0]); for (var tl = tx0 + 2; tl < tx0 + tw0; tl += 2) R(tl, 38, 1, 6, T[2]); }   // a turtleneck up the neck
      if (Tk === 'sweater') { // ribbed hem and cuffs, and the knit's own motif
        if (side) R(17, 71 + bob, 16, 3, T[2]); else R(13, 71 + bob, 24, 3, T[2]);
        if (!Cc && !side) { R(5, 75 + bob, 8, 3, Ts[2]); R(37, 75 + bob, 8, 3, Ts[3]); }
        var mo = Td.motif;
        if (mo === 'cable') (side ? [20, 27] : [16, 22, 28, 33]).forEach(function (cx) { for (var cy = 47; cy < 70; cy++) R(cx + ((cy >> 1) % 2), cy + bob, 1, 1, T[2]); R(cx - 1, 47 + bob, 1, 23, T[0]); });
        if (mo === 'hearts' && !side) { var hcol = SS.partCol(o, 'top', 'hearts', '#d2363c'); (back ? [[19, 55], [29, 61]] : [[16, 51], [29, 55], [21, 62]]).forEach(function (h) { R(h[0], h[1] + bob, 2, 1, hcol); R(h[0] + 3, h[1] + bob, 2, 1, hcol); R(h[0], h[1] + 1 + bob, 5, 2, hcol); R(h[0] + 1, h[1] + 3 + bob, 3, 1, hcol); R(h[0] + 2, h[1] + 4 + bob, 1, 1, hcol); }); }
        if (mo === 'xmas') { var xa = side ? 17 : 12, xw = side ? 16 : 26; R(xa, 50 + bob, xw, 7, '#2f6a45'); for (var zx = 0; zx < xw; zx++) { R(xa + zx, 52 + (zx % 4 < 2 ? zx % 2 : 1 - zx % 2) + bob, 1, 1, '#fff6ea'); if (zx % 4 === 1) R(xa + zx, 55 + bob, 1, 1, '#d2363c'); } for (var sx3 = xa + 2; sx3 < xa + xw; sx3 += 6) { R(sx3, 61 + bob, 1, 1, '#fff6ea'); R(sx3 + 3, 66 + bob, 1, 1, '#fff6ea'); } }
      }
      if (Td && Td.tie && !back && !side) { R(23, 46 + bob, 4, 2, '#2a3a5c'); R(24, 48 + bob, 3, 16, '#34466e'); R(24, 48 + bob, 1, 15, '#4a5e8a'); R(25, 64 + bob, 1, 1, '#34466e'); }
      if (Tk === 'flannel' && !patOn('top', 'shirt')) { // tartan lines over a white tee showing at the front
        var x0 = side ? 17 : 12, w0 = side ? 16 : 26;
        for (var yy = 47; yy < 74; yy += 5) R(x0, yy + bob, w0, 1, '#b8434a');
        for (var xx = x0 + 3; xx < x0 + w0; xx += 6) R(xx, 44 + bob, 1, 30, '#e9e4dc');
        var ax0 = side ? 21 : 5, aw = side ? 8 : 8; if (!Cc && !patOn('top', 'sleeves')) for (var ay = 50; ay < 78; ay += 5) { R(ax0, ay + bob, aw, 1, '#b8434a'); if (!side) R(37, ay + bob, 8, 1, '#8e2f36'); }
      }
      if (Tk === 'flannel' && !back && !side) { R(22, 44 + bob, 6, 30, teeC); R(21, 44 + bob, 1, 30, T[3]); R(28, 44 + bob, 1, 30, T[3]); }   // the tee under it
      if (Tk === 'hoodie') {
        if (!back && !side) { R(19, 60 + bob, 12, 8, Th[2]); R(19, 60 + bob, 12, 1, Th[3]); R(22, 44 + bob, 1, 9, '#fff8ee'); R(27, 44 + bob, 1, 9, '#fff8ee'); }
        if (back) { R(16, 40, 18, 9, Th[2]); R(17, 41, 16, 1, Th[1]); }
        if (side) { R(16, 40, 8, 10, Th[2]); R(20, 58 + bob, 8, 7, Th[2]); }
        if (!Cc) { if (side) R(21, 76 + bob, 8, 2, Ts[3]); else { R(5, 76 + bob, 8, 2, Ts[3]); R(37, 76 + bob, 8, 2, Ts[3]); } }
      }
      // her own print (part D), or the piece's own; the letters sit on the chest and the back (not readable from the side)
      var pr = SS.printOf(o), lines = pr && pr[back ? 'back' : 'front'];
      if (FACE && FACE.what === 'print') FACE.on = true;
      if (lines && !side && SS.canPrint(Td)) lines.forEach(function (s, i) { if (s) print(s, 25, (Tk === 'hoodie' ? 49 : 52) + bob + i * 8, pr.col, T[3]); });
      if (FACE) FACE.on = false;
    }
    if (Bk === 'overalls' && !Dr) { // the bib and straps (buttons gold)
      var btn = SS.partCol(o, 'bottom', 'button', '#e7bb4f');
      if (side) { R(26, 55 + bob, 7, 19, INK); R(27, 56 + bob, 5, 18, B[1]); R(22, 44 + bob, 3, 13, B[2]); R(23, 56 + bob, 2, 2, btn); }
      else if (back) { R(16, 44 + bob, 3, 28, B[2]); R(31, 44 + bob, 3, 28, B[2]); R(17, 62 + bob, 16, 3, B[2]); }
      else { R(16, 55 + bob, 18, 19, INK); R(17, 56 + bob, 16, 18, B[1]); R(17, 56 + bob, 3, 18, B[0]); R(21, 60 + bob, 8, 6, B[2]); R(21, 60 + bob, 8, 1, B[3]); R(15, 44 + bob, 3, 13, B[2]); R(32, 44 + bob, 3, 13, B[2]); R(16, 55 + bob, 2, 2, btn); R(32, 55 + bob, 2, 2, btn); }
    }
    if (Dr) {
      var hemY = dPants ? 75 : 71 + skirtRows, hemW = Math.floor((skirtRows - 1) / flare);
      if (side) { R(17, 44 + bob, 4, dPants ? 31 : 28, Dr[0]); R(30, 46 + bob, 3, dPants ? 29 : 28, Dr[2]); }
      else if (dPants) { R(13, 44 + bob, 5, 31, Dr[0]); R(32, 46 + bob, 5, 29, Dr[2]); R(13, 75, 24, 1, Dr[3]); }
      else { R(13, 44 + bob, 5, 28, Dr[0]); R(32, 46 + bob, 5, 28, Dr[2]); for (var dk = 0; dk < skirtRows; dk += 4) { R(13 - dk / flare + 2, 74 + dk, 2, 3, Dr[0]); } R(13 - hemW, hemY, 24 + hemW * 2, 1, Dr[3]); }
      var bareNeck = dSleeve === 'none' && !(Dd && Dd.crew);
      if (bareNeck) { // thin straps over bare shoulders (front and back)
        if (!side) { R(13, 38 + bob, 24, 6, S[1]); R(15, 38 + bob, Dd.kind === 'sundress' ? 3 : 2, 6, straps); R(Dd.kind === 'sundress' ? 32 : 33, 38 + bob, Dd.kind === 'sundress' ? 3 : 2, 6, straps); if (!back) { R(18, 44 + bob, 14, 2, straps); } }
        else { R(19, 38 + bob, 12, 6, S[1]); R(23, 38 + bob, 2, 6, straps); }
      } else if (!side) {
        if (Dd.neck === 'v' && !back) { for (var vi2 = 0; vi2 < 7; vi2++) R(21 + Math.floor(vi2 / 2), 44 + vi2 + bob, 8 - Math.floor(vi2 / 2) * 2, 1, S[1]); }
        else R(20, 44 + bob, 10, 2, Dd.tee ? TEE[3] : Dr[3]);
      }
      if (Dd && Dd.tee && !side) { R(13, 44 + bob, 24, 9, TEE[1]); R(13, 44 + bob, 4, 9, TEE[0]); R(20, 44 + bob, 10, 2, TEE[3]); R(16, 52 + bob, 18, 20, Dr[1]); R(16, 52 + bob, 3, 20, Dr[0]); R(15, 44 + bob, 3, 9, Dr[2]); R(32, 44 + bob, 3, 9, Dr[2]); if (!back) R(21, 56 + bob, 8, 6, Dr[2]); }   // the overall dress over its tee
      if (Dd && Dd.sash) { var sc = SS.partCol(o, 'dress', 'sash', Dr[3]); if (side) R(17, 70 + bob, 16, 3, sc); else { R(13, 70 + bob, 24, 3, sc); if (!back) { R(30, 70 + bob, 4, 3, sc); R(31, 73 + bob, 2, 5, sc); } } }   // a sash or a wrap's tie
      if (Dd && Dd.rib) { if (side) R(17 - Math.floor((skirtRows - 1) / (flare + 1)), hemY - 2, 16 + Math.floor((skirtRows - 1) / (flare + 1)) * 2, 2, Dr[2]); else R(13 - hemW, hemY - 2, 24 + hemW * 2, 2, Dr[2]); if (!Cc && !side) { R(5, 75 + bob, 8, 3, Dr[2]); R(37, 75 + bob, 8, 3, Dr[3]); } }
      if (Dd && Dd.lace) { var lc2 = '#fff6ea'; if (side) { for (var lx = 17; lx < 33; lx += 2) R(lx, 75, 1, 1, lc2); } else { for (var lx2 = 13; lx2 < 37; lx2 += 2) R(lx2, 76, 1, 1, lc2); if (!Cc) for (var lx3 = 0; lx3 < 8; lx3 += 2) { R(5 + lx3, 78 + bob, 1, 1, lc2); R(37 + lx3, 78 + bob, 1, 1, lc2); } if (!back) for (var by2 = 48; by2 < 74; by2 += 6) R(24, by2 + bob, 2, 2, lc2); } }   // lace trim and buttons
    }
    if (Cc) {
      var ckd = Cd ? Cd.kind : 'coat', open = Math.min(26, coatLen - 6), bcol = SS.partCol(o, 'coat', 'buttons', Cc[3]);
      if (side) { R(16, 43 + bob, 4, coatLen - 2, Cc[0]); R(31, 45 + bob, 3, coatLen - 4, Cc[2]); R(16, coatEnd - 1, 18, 1, Cc[3]); if (coatArms) { R(21, 45 + bob, 8, 33, Cc[2]); R(21, 76 + bob, 8, 1, Cc[3]); } }
      else {
        R(11, 43 + bob, 6, coatLen - 2, Cc[0]); R(33, 45 + bob, 6, coatLen - 4, Cc[2]); R(11, coatEnd - 1, 28, 1, Cc[3]);
        if (!back) { R(21, 43 + bob, 8, open, Dr ? Dr[1] : T ? T[1] : S[1]); R(20, 43 + bob, 1, coatLen - 2, Cc[3]); R(29, 43 + bob, 1, coatLen - 2, Cc[3]); R(17, 43 + bob, 4, 8, Cc[0]); R(29, 43 + bob, 4, 8, Cc[2]); [56, 64, 72].forEach(function (by) { if (by < coatEnd - 4) R(30, by + bob, 2, 2, bcol); }); }
        else { if (coatEnd > 85) R(24, 70, 2, coatEnd - 71, Cc[3]); R(16, 66, 18, 1, Cc[3]); }
        if (coatArms) { R(5, 76 + bob, 8, 2, CcS[3]); R(37, 76 + bob, 8, 2, CcS[3]); }
      }
      var cx0 = side ? 16 : 11, cw0 = side ? 18 : 28;
      if (ckd === 'puffer' || ckd === 'vest') { for (var qy = 49; qy < coatEnd - 2; qy += 6) R(cx0, qy + bob, cw0, 1, Cc[2]); R(cx0 + (side ? 4 : 8), 41 + bob, side ? 10 : 12, 4, Cc[0]); }   // quilted rows and a puffy collar
      if (ckd === 'jacket') { if (!side) { R(14, 41 + bob, 22, 5, '#f3ead8'); for (var sh3 = 15; sh3 < 35; sh3 += 3) R(sh3, 42 + bob, 1, 3, '#e3d5bc'); if (!back) { R(14, 52 + bob, 3, 3, '#e46f8b'); R(15, 59 + bob, 2, 2, '#f3d38a'); R(33, 54 + bob, 3, 3, '#7fa7a0'); } } else R(17, 41 + bob, 12, 5, '#f3ead8'); }   // a sherpa collar and her pins
      if (ckd === 'raincoat') { if (back) { R(15, 37, 20, 10, INK); R(16, 38, 18, 8, Cc[1]); R(16, 38, 18, 2, Cc[0]); } else if (side) { R(13, 37, 9, 9, Cc[1]); } else [52, 62, 72, 82].forEach(function (ty2) { R(29, ty2 + bob, 4, 2, '#fff6ea'); }); }   // a hood, and toggles
      if (Cd && Cd.motif === 'flowers' && !side) [[14, 50, '#e7a9c4'], [16, 62, '#c8a6d8'], [33, 55, '#f0b3c4'], [35, 68, '#e8b85a'], [13, 72, '#fff6ea']].forEach(function (f) { R(f[0], f[1] + bob, 3, 1, f[2]); R(f[0] + 1, f[1] - 1 + bob, 1, 3, f[2]); R(f[0] + 1, f[1] + bob, 1, 1, '#f3d38a'); });   // her crochet flowers
    }
    if (side) sideArm();
    // ---------- the head (the look: Sarah's and Keegan's own faces, or a made person's parts, spec 003) ----------
    var st = HAIR_BASE[o.hair] || o.hair, isK = !!L.beard, EC = L.eye || ['#7f9fae', '#5d7c8a'], lipC = L.lip || '#c8707c';
    if (side) {
      E(30, 21, 5, 4, S[0]); R(36, 18, 1, 5, S[0]);   // light on the cheek and forehead
      var face1 = FACE && FACE.what === 'face'; if (face1) FACE.on = true;   // SS.codeFace: the features only, from here
      var es = L.eyes === 'small' ? 2 : L.eyes === 'round' ? 4 : 3, only = FACE && FACE.what === 'eyes'; if (only) FACE.on = true;
      R(31, 22 + ey0, 4, 1, INK); R(32, 23 + ey0, 3, es, '#fbf7f4'); R(33, 23 + ey0, 2, es, EC[0]); R(34, 24 + ey0, 1, Math.max(1, es - 1), EC[1]); R(33, 23 + ey0, 1, 1, '#fff'); R(32, 23 + es + ey0, 3, 1, S[2]);
      if (L.eyes === 'lashes') { R(35, 21, 1, 1, INK); R(36, 22, 1, 1, INK); } if (only) FACE.on = false;
      var browC = L.brow || H[2]; if (L.browShape === 'thin' && browC) browC = halfway(browC, S[1]);
      if (!BROWS[L.browShape] || L.browShape === 'straight') { R(31, 20 + by0, 5, 1, browC); R(35, 19 + by0, 1, 1, browC); }
      else BROWS[L.browShape].forEach(function (b) { R(31 + b[0], 20 + by0 + b[1], b[2], 1, browC); }); if (L.eyes === 'sleepy') R(32, 23, 3, 1, S[2]);
      // the nose's underside and nostril, the mouth, the chin and jaw
      var nx = profileEdge(28); R(nx - 1, 29, 2, 1, S[2]); R(nx - 2, 28, 1, 1, S[3]); R(nx - 3, 25, 1, 3, S[0]);
      var lx = profileEdge(32);
      if (L.lips === 'small') R(lx - 1, 32, 2, 1, lipC);
      else { R(lx - 2, 32, 3, 1, lipC); if (L.lips === 'full') R(lx - 2, 33, 3, 1, lipC); else R(lx - 1, 33, 2, 1, lipC); }
      R(lx - 3, 32, 1, 1, S[3]);
      if (face1) FACE.on = false;   // (not the chin, jaw and ear: the picture head has its own)
      R(31, 36, 4, 1, S[2]); R(26, 37, 7, 1, S[2]); R(34, 35, 1, 1, S[2]);
      E(24, 27, 2, 3, S[2]); R(24, 26, 1, 3, S[3]); R(25, 25, 1, 1, S[0]);   // the ear
      if (face1) FACE.on = true;
      if (L.hoops) { R(24, 30, 1, 3, '#e7bb4f'); R(25, 32, 1, 1, '#e7bb4f'); }
      if (L.freckles) [[33, 28], [35, 29], [31, 29], [34, 30]].forEach(function (p) { R(p[0], p[1], 1, 1, '#dc9a7c'); });
      if (L.blush !== false && !isK) R(31, 30, 3, 1, S[4] || '#f2aaa2');
      if (isK) { // his beard, trimmed to the jaw: sideburn, cheek, chin, with the mustache over his lips
        if (face1) FACE.on = false;   // (the beard is its own picture; his lips and stud stay)
        R(24, 22, 4, 7, BEARD[1]);
        for (var by = 29; by <= 38; by++) { var bx0 = by < 31 ? 25 : 24, bx1 = by < 31 ? 30 : profileEdge(by) + (by > 33 ? 1 : 0); R(bx0, by, bx1 - bx0 + 1, 1, BEARD[1]); }
        R(24, 39, 10, 1, BEARD[3]); R(35, 38, 1, 1, BEARD[3]);
        for (var bk = 0; bk < 8; bk++) R(25 + bk * 1.5, 31 + (bk % 3) * 2, 1, 1, BEARD[2]);
        R(lx - 4, 31, 5, 1, BEARD[2]); if (face1) FACE.on = true; R(lx - 2, 32, 3, 1, lipC); R(nx - 1, 27, 1, 1, '#eef1f3');   // the mustache, his lips, his nose stud
        if (face1) FACE.on = false; E(24, 27, 2, 3, S[2]); R(24, 26, 1, 3, S[3]);
      }
      if (face1) FACE.on = false;
      sideHair();
    } else if (!back) {
      E(22, 22, 7, 7, S[0]);
      frontHair();
      var face0 = FACE && FACE.what === 'face'; if (face0) FACE.on = true;   // SS.codeFace: the features only, from here
      var browC0 = L.brow || H[2]; if (L.browShape === 'thin' && browC0) browC0 = halfway(browC0, S[1]);
      (BROWS[L.browShape] || BROWS.straight).forEach(function (b) { R(eL + b[0], 21 + by0 + b[1], b[2], 1, browC0); R(eR + 5 - b[0] - b[2], 21 + by0 + b[1], b[2], 1, browC0); });
      var only0 = FACE && FACE.what === 'eyes'; if (only0) FACE.on = true;
      [[eL, 24 + ey0], [eR, 24 + ey0]].forEach(function (p) {
        var ex = p[0], ey = p[1];
        if (L.eyes === 'small') { R(ex + 1, ey + 1, 3, 1, INK); R(ex + 1, ey + 2, 3, 2, '#fbf7f4'); R(ex + 2, ey + 2, 2, 2, EC[0]); R(ex + 2, ey + 2, 1, 1, '#fff'); return; }
        R(ex, ey, 5, 1, INK); R(ex, ey + 1, 5, 3, '#fbf7f4'); R(ex + 1, ey + 1, 3, 3, EC[0]); R(ex + 2, ey + 2, 1, 2, EC[1]); R(ex + 1, ey + 1, 1, 1, '#fff'); R(ex, ey + 4, 5, 1, S[2]);
        if (L.eyes === 'round') { R(ex, ey + 4, 5, 1, '#fbf7f4'); R(ex + 1, ey + 4, 3, 1, EC[1]); R(ex, ey + 5, 5, 1, S[2]); }
        if (L.eyes === 'sleepy') R(ex, ey + 1, 5, 1, S[2]);
        if (L.eyes === 'lashes') { R(ex - 1, ey - 1, 1, 1, INK); R(ex + 5, ey - 1, 1, 1, INK); R(ex + 2, ey - 1, 1, 1, INK); }
        var outer = ex < 25 ? ex - 1 : ex + 5;   // the outer corner of each eye
        if (L.eyes === 'hooded') { R(ex, ey - 1, 5, 1, S[2]); R(ex, ey, 5, 1, S[3]); }
        if (L.eyes === 'upturned') { R(outer, ey - 1, 1, 1, INK); R(outer, ey, 1, 1, INK); }
        if (L.eyes === 'downturned') { R(outer, ey + 2, 1, 1, INK); R(outer, ey + 3, 1, 1, INK); }
        if (L.eyes === 'wide') { R(outer, ey, 1, 1, INK); R(outer, ey + 1, 1, 3, '#fbf7f4'); R(outer, ey + 4, 1, 1, S[2]); }
        if (L.eyes === 'monolid') { R(ex, ey, 5, 1, S[1]); R(ex, ey + 1, 5, 1, INK); R(ex, ey + 3, 5, 1, S[1]); R(ex, ey + 4, 5, 1, S[1]); }
      });
      if (only0) FACE.on = false;
      if (L.nose === 'long') { R(24, 26, 2, 5, S[2]); R(23, 31, 4, 1, S[3]); }
      else if (L.nose === 'wide') { R(24, 28, 2, 2, S[2]); R(22, 30, 6, 1, S[3]); R(22, 29, 1, 1, S[2]); R(27, 29, 1, 1, S[2]); }
      else if (L.nose === 'pointed') { R(25, 26, 1, 4, S[2]); R(24, 30, 3, 1, S[3]); }
      else if (L.nose === 'snub') { R(24, 29, 2, 2, S[2]); R(23, 30, 1, 1, S[3]); R(26, 30, 1, 1, S[3]); }
      else if (L.nose === 'roman') { R(25, 24, 1, 6, S[2]); R(24, 27, 1, 2, S[2]); R(23, 31, 4, 1, S[3]); }
      else if (L.nose === 'flat') { R(23, 29, 4, 1, S[2]); R(22, 30, 6, 1, S[3]); }
      else if (L.nose === 'small') { R(24, 30, 2, 1, S[2]); }
      else { R(24, 28, 2, 3, S[2]); R(23, 31, 4, 1, S[3]); }
      if (isK) {
        if (face0) FACE.on = false;   // (the beard is its own picture; his mouth and stud stay)
        E(25, 33, 11, 6, BEARD[1]); R(14, 27, 3, 6, BEARD[1]); R(33, 27, 3, 6, BEARD[1]); E(25, 31, 6, 2, S[1]);
        for (var bq = 0; bq < 9; bq++) R(16 + bq * 2, 34 + (bq % 2), 1, 1, BEARD[2]);
        R(21, 33, 8, 1, BEARD[3]); if (face0) FACE.on = true; R(21, 34, 8, 1, lipC); R(27, 29, 1, 1, '#eef1f3');   // his mouth and nose stud
      } else {
        if (L.freckles) [[18, 30], [20, 31], [30, 30], [32, 31], [22, 29], [28, 29]].forEach(function (p) { R(p[0], p[1], 1, 1, '#dc9a7c'); });
        if (L.blush !== false) { R(16, 31, 3, 1, S[4] || '#f2aaa2'); R(31, 31, 3, 1, S[4] || '#f2aaa2'); }
        if (L.lips === 'full') { R(21, 33, 8, 2, lipC); R(22, 35, 6, 1, lipC); R(22, 34, 6, 1, '#00000022'); R(23, 33, 4, 1, '#ffffff33'); }
        else if (L.lips === 'small') { R(23, 34, 4, 1, lipC); R(23, 35, 4, 1, S[2]); }
        else if (L.lips === 'soft') { R(21, 34, 8, 1, lipC); R(22, 35, 6, 1, S[2]); }
        else if (L.lips === 'heart') { R(22, 33, 2, 1, lipC); R(26, 33, 2, 1, lipC); R(21, 34, 8, 1, lipC); R(23, 35, 4, 1, lipC); }
        else if (L.lips === 'wide') { R(19, 34, 12, 1, lipC); R(21, 35, 8, 1, S[2]); }
        else if (L.lips === 'pout') { R(22, 33, 6, 1, lipC); R(21, 34, 8, 2, lipC); R(23, 34, 4, 1, '#ffffff33'); }
        else if (L.lips === 'thin') { R(22, 34, 6, 1, lipC); }
        else { R(21, 34, 8, 1, lipC); R(22, 35, 6, 1, '#fffaf2'); R(20, 33, 1, 1, lipC); R(29, 33, 1, 1, lipC); }
        if (L.hoops) { R(13, 29, 1, 3, '#e7bb4f'); R(36, 29, 1, 3, '#e7bb4f'); }   // gold hoops
      }
      if (face0) FACE.on = false;
    } else backHair();
    hairOver();
    if (FACE && FACE.what === 'face') FACE.on = true;   // ('facial': the beard strokes alone turn themselves on)
    faceExtras();
    if (FACE) FACE.on = false;
    if (Hat) { if (Hk === 'beanie') beanie(); else if (Hk === 'santa') santa(); else if (Hk === 'witch') witch(); else if (Hk === 'bucket') bucket(); else cap(); }
    if (FACE && FACE.what === 'extras') FACE.on = true;
    extras();
    if (FACE) FACE.on = false;
    skinMarks();
    function wave(px, py, len, dark, lite) { for (var k = 0; k < len; k++) { var oo = [0, 1, 1, 0, -1, -1][k % 6]; R(px + oo, py + k, 1, 1, dark); if (lite) R(px + oo - 1, py + k, 1, 1, lite); } }
    function frontHair() {
      if (st === 'bald') return;
      if (st === 'buzz' || st === 'crop') {
        R(14, 12, 22, 4, H[2]); R(13, 14, 3, 6, H[2]); R(34, 14, 3, 6, H[2]); R(16, 12, 18, 1, H[1]);
        if (st === 'crop') { R(15, 11, 20, 3, H[1]); R(18, 14, 6, 2, H[2]); R(26, 14, 7, 2, H[1]); }
        return;
      }
      R(13, 12, 24, 4, H[2]); R(24, 12, 2, 2, S[1]);
      if (st === 'pinned') { R(14, 15, 6, 3, H[2]); R(31, 15, 6, 3, H[3]); R(12, 15, 3, 14, H[2]); R(35, 15, 3, 14, H[3]); R(15, 13, 7, 1, H[1]); R(28, 13, 7, 1, H[1]); R(20, 4, 6, 2, H[0]); wave(11, 20, 16, H[3], H[1]); wave(15, 26, 12, H[3], null); wave(38, 20, 16, H[3], H[1]); wave(34, 26, 12, H[3], null); }
      if (st === 'bob') { R(13, 14, 24, 5, H[2]); R(15, 14, 8, 1, H[1]); R(10, 19, 5, 19, H[2]); R(35, 19, 5, 19, H[3]); R(10, 37, 30, 1, H[3]); R(11, 20, 2, 15, H[1]); }
      if (st === 'curls') { R(14, 15, 6, 3, H[2]); R(31, 15, 6, 3, H[3]); R(12, 15, 3, 20, H[2]); R(35, 15, 3, 20, H[3]); R(15, 13, 7, 1, H[1]); R(28, 13, 7, 1, H[1]); wave(9, 26, 30, H[3], H[1]); wave(13, 30, 26, H[3], null); wave(40, 26, 30, H[3], H[1]); wave(37, 30, 26, H[3], null); }
      if (st === 'pony') { R(13, 14, 24, 3, H[2]); R(15, 13, 7, 1, H[1]); R(28, 13, 7, 1, H[1]); R(12, 15, 3, 10, H[2]); R(35, 15, 3, 10, H[3]); }
      if (st === 'straight') { R(13, 14, 24, 3, H[2]); R(15, 13, 7, 1, H[1]); R(10, 16, 5, 37, H[2]); R(35, 16, 5, 37, H[3]); R(11, 18, 1, 32, H[1]); R(38, 18, 1, 32, H[3]); R(10, 52, 30, 1, H[3]); }
      if (st === 'afro') { R(11, 11, 28, 5, H[2]); R(9, 14, 5, 16, H[2]); R(36, 14, 5, 16, H[3]); for (var a = 0; a < 14; a++) R(7 + (a * 7) % 36, 4 + (a * 5) % 12, 1, 1, H[(a % 2) ? 1 : 3]); }
      if (st === 'bun') { R(14, 12, 22, 3, H[2]); R(16, 12, 6, 1, H[1]); R(13, 14, 2, 8, H[2]); R(35, 14, 2, 8, H[3]); R(22, 1, 6, 2, H[0]); R(19, 8, 12, 2, '#e46f8b'); }
      if (st === 'braids') { R(13, 14, 24, 3, H[2]); R(24, 12, 2, 4, S[1]); R(12, 15, 3, 10, H[2]); R(35, 15, 3, 10, H[3]); braid(9, 26, 56, H[3], H[1]); braid(36, 26, 56, H[3], H[2]); }
      if (st === 'locs') { R(13, 13, 24, 4, H[2]); ropes(14, 36, 12, 18, H[3], H[1]); R(8, 18, 6, 32, H[2]); R(36, 18, 6, 32, H[3]); ropes(8, 14, 18, 50, H[3], H[1]); ropes(36, 42, 18, 50, H[3], H[2]); }
    }
    function backHair() {
      if (st === 'buzz' || st === 'crop') { E(25, 22, 12, 12, H[2]); E(22, 18, 7, 5, H[1]); R(19, 33, 12, 4, S[2]); R(19, 33, 12, 1, H[3]); for (var i = 0; i < 6; i++) R(16 + i * 3, 20 + (i % 2) * 4, 1, 1, H[3]); return; }
      if (st === 'pinned') {
        E(31, 30, 9, 8, H[3]); E(27, 26, 11, 10, H[2]); E(20, 17, 9, 6, H[1]); E(18, 15, 4, 2, H[0]);
        c.strokeStyle = H[3]; c.lineWidth = 1;
        [[-12, -7], [-7, -4], [-2, -1], [3, 2], [8, 4], [12, 6]].forEach(function (k) { c.beginPath(); c.moveTo(25 + k[0] + .5, 37.5); c.quadraticCurveTo(25 + k[0] * 1.15 + .5, 20, 25 + k[1] + .5, 11.5); c.stroke(); });
        wave(11, 22, 14, H[3], H[1]); wave(38, 22, 14, H[3], null);
        R(22, 39, 6, 4, S[2]); R(22, 39, 6, 1, H[3]); R(19, 9, 12, 2, '#7fa7a0');   // the nape, and the scrunchie under the bun
      }
      if (st === 'bob') { E(25, 22, 15, 14, H[2]); R(10, 22, 30, 15, H[2]); E(21, 16, 8, 5, H[1]); for (var b2 = 12; b2 < 40; b2 += 4) R(b2, 24, 1, 13, H[3]); R(10, 37, 30, 1, H[3]); }
      if (st === 'curls') { E(25, 28, 16, 18, H[2]); E(25, 46, 14, 12, H[2]); E(21, 16, 8, 5, H[1]); wave(14, 24, 30, H[3], H[1]); wave(25, 26, 30, H[3], null); wave(35, 24, 30, H[3], H[1]); }
      if (st === 'pony') { E(25, 22, 13, 13, H[2]); E(21, 16, 8, 5, H[1]); R(22, 31, 6, 22, H[2]); R(23, 32, 2, 20, H[1]); R(21, 30, 8, 3, '#7fa7a0'); for (var p2 = 16; p2 < 34; p2 += 4) R(p2, 15, 1, 14, H[3]); R(21, 35, 8, 4, S[2]); }
      if (st === 'bald') { E(21, 17, 5, 3, S[0]); R(19, 34, 12, 3, S[2]); }
      if (st === 'straight') { E(25, 22, 15, 14, H[2]); R(10, 22, 30, 31, H[2]); E(21, 16, 8, 5, H[1]); for (var s3 = 12; s3 < 40; s3 += 3) R(s3, 24, 1, 27, H[3]); R(13, 24, 1, 26, H[1]); R(10, 52, 30, 1, H[3]); }
      if (st === 'afro') { E(25, 20, 20, 18, H[2]); E(19, 12, 9, 6, H[1]); for (var a2 = 0; a2 < 30; a2++) R(8 + (a2 * 11) % 34, 6 + (a2 * 7) % 28, 1, 1, H[(a2 % 3) ? 3 : 0]); }
      if (st === 'bun') { E(25, 22, 13, 13, H[2]); E(21, 16, 8, 5, H[1]); E(25, 3, 7, 6, H[1]); E(23, 1, 3, 2, H[0]); R(19, 8, 12, 2, '#e46f8b'); for (var b4 = 16; b4 < 34; b4 += 4) R(b4, 12, 1, 18, H[3]); R(20, 34, 10, 4, S[2]); }
      if (st === 'braids') { E(25, 22, 13, 13, H[2]); E(21, 16, 8, 5, H[1]); R(24, 10, 2, 24, H[3]); braid(14, 30, 58, H[3], H[1]); braid(31, 30, 58, H[3], H[2]); R(21, 35, 8, 4, S[2]); }
      if (st === 'locs') { E(25, 22, 15, 14, H[2]); R(9, 22, 32, 28, H[2]); ropes(9, 41, 12, 50, H[3], H[1]); }
    }
    function sideHair() {
      // the hair over the crown, from the nape up to a hairline over the forehead and down to the temple, row by row
      function crown(front, low) { var F = { 10: 27, 11: 31, 12: 33, 13: 34, 14: 35, 15: front, 16: front - 1, 17: 31, 18: 29, 19: 28 }; for (var y = 10; y <= 19; y++) { var dy = (y - 22) / 13, xl = Math.round(23 - 11 * Math.sqrt(Math.max(0, 1 - dy * dy))); R(xl, y, F[y] - xl + 1, 1, H[2]); } R(xl, 20, 14, low - 20, H[2]); R(15, 11, 12, 2, H[1]); R(13, 13, 3, 6, H[1]); R(27, 12, 5, 1, H[1]); }
      function strands(x0, y0, x1, y1, n, col) { c.strokeStyle = col; c.lineWidth = 1; for (var k = 0; k < n; k++) { var dx = k * 3; c.beginPath(); c.moveTo(x0 + dx + .5, y0 + .5); c.quadraticCurveTo(x0 + dx + 2.5, (y0 + y1) / 2, x1 + dx * .4 + .5, y1 + .5); c.stroke(); } }
      if (st === 'bald') { E(22, 16, 4, 2, S[0]); return; }
      if (st === 'buzz' || st === 'crop') {
        crown(34, 30); R(13, 26, 11, 6, H[2]); R(22, 21, 4, 4, H[2]);   // close at the back and above the ear
        for (var i = 0; i < 8; i++) R(15 + (i * 5) % 18, 13 + (i * 3) % 14, 1, 1, H[3]);
        if (st === 'crop') { R(17, 10, 16, 3, H[1]); R(31, 12, 4, 2, H[1]); R(20, 9, 8, 1, H[1]); }
        return;
      }
      if (st === 'pinned') { // curls pinned up into a bun at the back of the crown, loose curls at the nape and a tendril by the ear
        crown(35, 34);
        strands(13, 33, 17, 9, 4, H[3]);
        E(18, 6, 6, 5, H[1]); E(17, 5, 3, 2, H[0]); c.strokeStyle = H[3]; c.beginPath(); c.arc(18.5, 6.5, 3, .3, 4.2); c.stroke(); R(18, 10, 7, 2, '#7fa7a0'); R(19, 10, 3, 1, '#a8cbc0');
        wave(12, 24, 16, H[3], H[1]); wave(15, 28, 13, H[3], null); wave(10, 30, 10, H[3], H[1]);
        wave(27, 18, 12, H[3], H[1]);   // the tendril in front of her ear
        return;
      }
      if (st === 'bob') { // a rounded bob to the jaw, the fringe over the forehead, cut straight at the bottom
        crown(36, 37); R(14, 20, 14, 18, H[2]); R(26, 17, 4, 21, H[2]); R(14, 37, 16, 1, H[3]);
        for (var b2 = 15; b2 < 29; b2 += 3) R(b2, 22, 1, 14, H[3]); R(15, 20, 2, 16, H[1]); R(30, 13, 4, 6, H[2]); R(31, 14, 2, 1, H[1]);
        return;
      }
      if (st === 'curls') { // long curls down her back, framing the face
        crown(35, 36);
        wave(12, 22, 32, H[3], H[1]); wave(16, 26, 30, H[3], null); wave(20, 24, 28, H[3], H[1]); wave(9, 30, 24, H[3], H[1]);
        wave(27, 18, 18, H[3], H[1]);
        return;
      }
      if (st === 'pony') { // sleek to a scrunchie at the back, the tail swinging down
        crown(35, 31); strands(15, 30, 13, 15, 4, H[3]);
        R(10, 15, 5, 4, '#7fa7a0'); R(11, 15, 2, 1, '#a8cbc0');
        R(8, 19, 6, 22, H[2]); R(9, 20, 2, 20, H[1]); R(13, 20, 1, 20, H[3]); R(9, 41, 4, 2, H[2]); R(10, 43, 2, 2, H[3]);
        return;
      }
      if (st === 'straight') { crown(35, 34); R(11, 17, 15, 36, H[2]); R(12, 18, 2, 32, H[1]); for (var s4 = 15; s4 < 26; s4 += 3) R(s4, 20, 1, 31, H[3]); R(11, 52, 15, 1, H[3]); return; }
      if (st === 'afro') { E(22, 18, 16, 15, H[2]); E(18, 11, 8, 5, H[1]); for (var a3 = 0; a3 < 16; a3++) R(8 + (a3 * 7) % 26, 5 + (a3 * 5) % 24, 1, 1, H[3]); return; }
      if (st === 'bun') { crown(35, 31); strands(14, 30, 20, 8, 4, H[3]); E(24, 3, 6, 5, H[1]); E(23, 2, 3, 2, H[0]); R(21, 8, 8, 2, '#e46f8b'); return; }
      if (st === 'braids') { crown(35, 31); strands(14, 30, 15, 12, 3, H[3]); braid(14, 28, 56, H[3], H[1]); return; }
      if (st === 'locs') { crown(35, 34); R(10, 17, 15, 34, H[2]); ropes(10, 25, 17, 51, H[3], H[1]); return; }
    }
    // the second twelve hairstyles' own details, over their base shape, in every turn
    function hairOver() {
      var hs = o.hair; if (!HAIR_BASE[hs]) return;
      var view = side ? 's' : back ? 'b' : 'f';
      if (hs === 'pixie') { if (view === 'f') { R(14, 12, 14, 4, H[1]); R(26, 13, 8, 3, H[2]); R(15, 16, 6, 1, H[2]); } else if (view === 's') R(29, 11, 7, 4, H[1]); else R(16, 13, 18, 3, H[1]); }
      if (hs === 'shag') { var y0 = 36; for (var x = 10; x < 40; x += 4) if (view === 'b' || x < 15 || x > 34) R(x, y0, 2, 3, H[2]); if (view === 'f') { R(13, 15, 24, 2, H[1]); for (var f = 14; f < 36; f += 4) R(f, 17, 2, 2, H[2]); } if (view === 's') for (var x2 = 14; x2 < 30; x2 += 4) R(x2, 37, 2, 3, H[2]); }
      if (hs === 'wavybob') { if (view === 's') { wave(15, 21, 15, H[3], H[1]); wave(21, 21, 15, H[3], null); } else { wave(12, 20, 16, H[3], H[1]); wave(37, 20, 16, H[3], null); if (view === 'b') { wave(20, 22, 14, H[3], H[1]); wave(30, 22, 14, H[3], null); } } }
      if (hs === 'sidepart') { if (view === 'f') { R(24, 12, 2, 2, H[2]); R(19, 12, 1, 3, S[1]); R(20, 12, 15, 3, H[1]); R(13, 14, 6, 3, H[2]); } else if (view === 's') R(27, 11, 8, 3, H[1]); }
      if (hs === 'messy-updo') { // pinned-up curls, messier: loose curls off the bun and strands falling by her face
        [[19, 4], [31, 5], [25, 2]].forEach(function (q, i) { var qx = view === 's' ? q[0] - 4 : q[0]; E(qx, q[1], 2, 2, i % 2 ? H[3] : H[1]); });
        if (view === 'f') { R(13, 19, 1, 8, H[2]); R(14, 26, 1, 2, H[2]); R(36, 19, 1, 8, H[2]); R(35, 26, 1, 2, H[2]); } else if (view === 's') { R(31, 19, 1, 8, H[2]); R(30, 26, 1, 2, H[2]); }
      }
      if (hs === 'curlytop') { [[16, 11], [20, 10], [25, 9], [30, 10], [34, 11], [18, 13], [23, 12], [28, 12], [32, 13]].forEach(function (q, i) { var qx = view === 's' ? q[0] - 2 : q[0]; E(qx, q[1], 2, 2, i % 2 ? H[1] : H[3]); R(qx, q[1] - 1, 1, 1, H[0]); }); }   // ringlets over the crown
      if (hs === 'twists') { var tx0 = view === 's' ? 10 : 8, tx1 = view === 's' ? 26 : 42; for (var tx = tx0; tx < tx1; tx += 3) { if (view === 'f' && tx > 13 && tx < 36) continue; for (var ty = 22; ty < 48; ty += 4) R(tx + (ty % 8 ? 1 : 0), ty, 1, 2, H[1]); } }   // never over the face
      if (hs === 'spacebuns') { [[14, 8], [36, 8]].forEach(function (b, i) { var bx = view === 's' ? (i ? 30 : 16) : b[0]; E(bx, b[1], 6, 5, INK); E(bx, b[1], 5, 4, H[2]); E(bx - 1, b[1] - 1, 2, 2, H[1]); R(bx - 3, b[1] + 4, 6, 1, '#e46f8b'); }); }
      if (hs === 'halfup') { if (view === 'b') { E(25, 12, 5, 4, INK); E(25, 12, 4, 3, H[1]); R(21, 15, 8, 1, '#7fa7a0'); } else if (view === 's') { E(15, 11, 4, 3, INK); E(15, 11, 3, 2, H[1]); } else R(20, 7, 10, 2, H[1]); }
      if (hs === 'topknot') { if (view === 'f') R(19, 8, 12, 2, '#7fa7a0'); else if (view === 'b') R(19, 8, 12, 2, '#7fa7a0'); else R(17, 9, 8, 2, '#7fa7a0'); }
      if (hs === 'waves') { var wx = view === 's' ? [13, 18] : [11, 15, 35, 39]; wx.forEach(function (x) { R(x, 22, 1, 28, H[1]); }); }
      if (hs === 'fade') { var fadeC = S[2]; if (view === 'f') { R(13, 14, 3, 6, fadeC); R(34, 14, 3, 6, fadeC); } else if (view === 's') { R(13, 22, 10, 8, fadeC); for (var fx = 13; fx < 23; fx += 2) R(fx, 21, 1, 1, H[3]); } else { R(14, 26, 22, 8, fadeC); for (var fx2 = 14; fx2 < 36; fx2 += 2) R(fx2, 25, 1, 1, H[3]); } }
      if (hs === 'headband') { var hb = '#e46f8b'; if (view === 'f') { R(13, 11, 24, 3, hb); R(13, 11, 24, 1, '#f39bb0'); } else if (view === 's') { R(18, 9, 16, 3, hb); } else R(12, 10, 26, 3, hb); }
    }
    // ---------- the Creator's extras (spec 003, parts C and D): switches, makeup, facial hair, glasses, piercings, tattoos, marks ----------
    function faceExtras() {
      if (back) return;
      var X = L.extras || {}, sw = L.switches || {}, mk = X.makeup || {}, fhx = X.facial, gl = X.glasses, pc = X.pierce || {}, metal = pc.metal === 'silver' ? '#d6d0d4' : '#e7bb4f';
      var lipY = 34, cheekC = mk.blush || (X.rosy ? '#ec8f98' : null);
      if (side) {
        var lx2 = profileEdge(32), ex2 = 32, eyy = 22 + ey0;
        if (mk.liner) R(ex2 + 3, eyy, 2, 1, INK); if (mk.shadow) R(ex2, eyy - 1, 4, 1, mk.shadow); if (mk.mascara) R(ex2 + 3, eyy - 1, 1, 1, INK);
        if (mk.lipstick) R(lx2 - 2, 32, 3, 2, mk.lipstick);
        if (cheekC) R(30, 29, 4, 2, cheekC);
        if (tv('cheek') > 0) E(30, 28, 2 + tv('cheek'), 2, S[0]); else if (tv('cheek') < 0) R(28, 27, 1, 4, S[2]);   // the cheeks in profile
        if (sw.dimples) R(lx2 - 4, 33, 1, 1, S[2]);
        if (L.elder) { if (sw.lines) { R(lx2 - 4, 30, 1, 1, S[3]); R(lx2 - 5, 31, 1, 2, S[3]); R(lx2 - 4, 33, 1, 1, S[2]); } R(31, 28 + ey0, 3, 1, S[2]); }   // on a picture head (creator fixes, Job 5)
        else if (sw.lines) R(lx2 - 5, 30, 1, 2, S[2]);
        if (fhx && fhx.s && FACE && FACE.what === 'facial') FACE.on = true;
        if (fhx && fhx.s) { var fc = fhx.col || H[2]; if (fhx.s === 'stubble') for (var sy = 30; sy < 38; sy += 2) for (var sx = 25; sx < profileEdge(sy); sx += 2) R(sx, sy, 1, 1, fc); else { if (fhx.s === 'mustache' || fhx.s === 'goatee' || fhx.s === 'short' || fhx.s === 'full') R(lx2 - 4, 31, 5, 1, fc); if (fhx.s === 'goatee') R(lx2 - 3, 34, 3, 4, fc); if (fhx.s === 'short' || fhx.s === 'full') for (var by2 = 30; by2 <= (fhx.s === 'full' ? 39 : 37); by2++) R(25, by2, profileEdge(by2) - 24, 1, fc); if (fhx.s === 'sideburns' || fhx.s === 'full' || fhx.s === 'short') R(24, 22, 3, 8, fc); } }
        if (FACE && FACE.what === 'facial') FACE.on = false;
        if (gl && gl.f) { var gc = gl.col || '#3b2430'; if (gl.tint) R(32, eyy, 4, 4, 'rgba(90,70,90,.45)'); R(31, eyy - 1, 6, 1, gc); R(31, eyy + 4, 6, 1, gc); R(31, eyy - 1, 1, 6, gc); R(36, eyy - 1, 1, 6, gc); R(24, eyy + 1, 7, 1, gc); }
        if (pc.ears) { if (pc.ears === 'hoops') { R(24, 30, 1, 3, metal); R(25, 32, 1, 1, metal); } else R(24, 30, 1, 1, metal); }
        if (pc.nose) R(profileEdge(28) - 1, pc.nose === 'ring' ? 30 : 28, 1, 1, metal); if (pc.brow) R(34, 19 + by0, 1, 1, metal); if (pc.lip) R(lx2 - 1, 34, 1, 1, metal);
        return;
      }
      var eyes = [[eL, 24 + ey0], [eR, 24 + ey0]];
      eyes.forEach(function (p, i) {
        if (mk.shadow) R(p[0], p[1] - 1, 5, 1, mk.shadow);
        if (mk.liner) { R(p[0], p[1], 5, 1, INK); R(i ? p[0] + 5 : p[0] - 1, p[1] - 1, 1, 1, INK); }
        if (mk.mascara) { R(p[0], p[1] - 1, 1, 1, INK); R(p[0] + 2, p[1] - 1, 1, 1, INK); R(p[0] + 4, p[1] - 1, 1, 1, INK); }
      });
      if (tv('eyeSize') === 1) eyes.forEach(function (p) { R(p[0] + 3, p[1] + 1, 1, 1, '#fff'); });
      if (cheekC) { R(15, 30, 5, 2, cheekC); R(30, 30, 5, 2, cheekC); }
      if (tv('cheek') < 0) { R(15, 28, 1, 4, S[2]); R(34, 28, 1, 4, S[2]); }
      if (tv('jaw') === -1) { R(16, 33, 1, 3, S[2]); R(33, 33, 1, 3, S[2]); }
      if (tv('noseSize') === 1) R(23, 30, 4, 1, S[3]); if (tv('noseSize') === -1) R(24, 31, 2, 1, S[1]);
      var fl2 = X.freckles; if (fl2) [[18, 30], [20, 31], [30, 30], [32, 31], [22, 29], [28, 29], [17, 29], [33, 29], [19, 28], [31, 28], [21, 31], [29, 31]].slice(0, fl2 * 4).forEach(function (q) { R(q[0], q[1], 1, 1, '#dc9a7c'); });
      if (mk.lipstick) { R(21, lipY, 8, 1, mk.lipstick); if (L.lips === 'full') R(21, 33, 8, 1, mk.lipstick); }
      if (tv('lipFull') === 1) R(22, lipY + 1, 6, 1, mk.lipstick || lipC); if (tv('lipFull') === -1) R(21, lipY, 1, 1, S[1]);
      if (sw.dimples) { R(19, 34, 1, 1, S[2]); R(30, 34, 1, 1, S[2]); }
      // an elder on a picture head: longer smile lines from the nose past the mouth, and a light line under each eye (creator fixes, Job 5)
      if (L.elder) {
        eyes.forEach(function (p) { R(p[0] + 1, p[1] + (L.eyes === 'round' ? 7 : 6), 3, 1, S[2]); });
        if (sw.lines) { R(20, 31, 1, 1, S[3]); R(19, 32, 1, 1, S[3]); R(18, 33, 1, 2, S[3]); R(19, 35, 1, 1, S[2]); R(29, 31, 1, 1, S[3]); R(30, 32, 1, 1, S[3]); R(31, 33, 1, 2, S[3]); R(30, 35, 1, 1, S[2]); }
      } else if (sw.lines) { R(18, 31, 1, 3, S[2]); R(31, 31, 1, 3, S[2]); }
      if (sw.gap) R(24, lipY, 2, 1, '#fffaf2'), R(25, lipY, 1, 1, INK);
      if (fhx && fhx.s) {
        var fcol = fhx.col || H[2]; if (FACE && FACE.what === 'facial') FACE.on = true;
        if (fhx.s === 'stubble') for (var yy = 30; yy < 38; yy += 2) for (var xx = 16 + (yy % 4 ? 1 : 0); xx < 35; xx += 2) { if (Math.abs(xx - 25) + (yy - 30) < 13 && !(yy === 34 && xx > 20 && xx < 30)) R(xx, yy, 1, 1, fcol); }
        if (fhx.s === 'mustache' || fhx.s === 'goatee') R(20, 32, 10, 2, fcol);
        if (fhx.s === 'goatee') { R(22, 35, 6, 4, fcol); R(23, 39, 4, 1, fcol); }
        if (fhx.s === 'short' || fhx.s === 'full') { E(25, 33, fhx.s === 'full' ? 11 : 10, fhx.s === 'full' ? 6 : 5, fcol); R(14, 26, 3, 7, fcol); R(33, 26, 3, 7, fcol); E(25, 31, 6, 2, S[1]); R(20, 32, 10, 1, fcol); R(21, lipY, 8, 1, mk.lipstick || lipC); }
        if (fhx.s === 'sideburns') { R(14, 22, 2, 9, fcol); R(34, 22, 2, 9, fcol); }
        if (FACE && FACE.what === 'facial') FACE.on = false;
      }
      if (gl && gl.f) {
        var gcol = gl.col || '#3b2430';
        eyes.forEach(function (p) {
          var x0 = p[0] - 1, y0 = p[1] - 1, w = 7, h = 7;
          if (gl.f === 'big') { x0--; y0--; w += 2; h += 2; } if (gl.f === 'thin') { h = 6; }
          if (gl.tint) R(x0 + 1, y0 + 1, w - 2, h - 2, 'rgba(90,70,90,.45)');
          if (gl.f === 'round') { R(x0 + 1, y0, w - 2, 1, gcol); R(x0 + 1, y0 + h - 1, w - 2, 1, gcol); R(x0, y0 + 1, 1, h - 2, gcol); R(x0 + w - 1, y0 + 1, 1, h - 2, gcol); }
          else if (gl.f === 'half') { R(x0, y0, w, 2, gcol); }
          else { R(x0, y0, w, gl.f === 'cat' ? 2 : 1, gcol); R(x0, y0 + h - 1, w, 1, gcol); R(x0, y0, 1, h, gcol); R(x0 + w - 1, y0, 1, h, gcol); if (gl.f === 'cat') { R(x0 - 1, y0 - 1, 1, 1, gcol); R(x0 + w, y0 - 1, 1, 1, gcol); } }
        });
        R(eL + 6, 25 + ey0, eR - eL - 7, 1, gcol);
      }
      if (pc.ears === 'studs') { R(13, 30, 1, 1, metal); R(36, 30, 1, 1, metal); }
      if (pc.ears === 'hoops') { R(13, 29, 1, 3, metal); R(36, 29, 1, 3, metal); R(12, 31, 1, 2, metal); R(37, 31, 1, 2, metal); }
      if (pc.nose === 'stud') R(27, 29, 1, 1, metal); if (pc.nose === 'ring') { R(26, 31, 2, 1, metal); R(27, 30, 1, 1, metal); }
      if (pc.brow) R(eR + 4, 20 + by0, 1, 2, metal); if (pc.lip) R(26, lipY + 1, 1, 1, metal);
    }
    // tattoos and birthmarks show only on skin the outfit leaves bare (spec 003, Claude default): each pixel checks it's skin
    function skinMarks() {
      var X = L.extras || {}, tats = X.tattoos || {}, marks = X.marks || [];
      if (!Object.keys(tats).length && !marks.length) return;
      var img = c.getImageData(0, 0, FIG_W, FIG_H).data, skin = S.slice(0, 4).map(function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); });
      var isSkin = function (x, y) { if (x < 0 || y < 0 || x >= FIG_W || y >= FIG_H) return false; var i = (y * FIG_W + x) * 4; return skin.some(function (s) { return Math.abs(img[i] - s[0]) < 3 && Math.abs(img[i + 1] - s[1]) < 3 && Math.abs(img[i + 2] - s[2]) < 3; }); };
      var dot = function (x, y, col) { if (isSkin(x, y)) R(x, y, 1, 1, col); };
      var SPOTS = side ? { forearm: [22, 66], upper: [22, 50], wrist: [23, 74], ankle: [20, 103], neck: [23, 39], shoulder: [21, 46] } : { forearm: [6, 66], upper: [6, 51], wrist: [6, 74], ankle: [16, 103], neck: back ? [22, 39] : [28, 40], shoulder: [14, 40] };
      Object.keys(tats).forEach(function (spot) { var t = tats[spot], at = SPOTS[spot]; if (!t || !at) return; (TATS[t.d] || TATS.heart).forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === '#') dot(at[0] + i, at[1] + j, t.ink || '#3b4a6e'); }); });
      if (!side) marks.forEach(function (mk) { (MARKS[mk.s] || MARKS.dot).forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === '#') dot((back ? FIG_W - 1 - mk.x - i : mk.x + i), mk.y + j, mk.col || '#a8745a'); }); });
    }
    function beanie() { // a knit beanie: a dome with a ribbed cuff (a bun shows through as a bump)
      var K = Hat, cx = side ? 24 : 25; if (st === 'pinned' || st === 'bun') { E(cx, 6, 6, 4, INK); E(cx, 6, 5, 3, K[1]); }
      E(cx, 14, side ? 13 : 14, 8, INK); E(cx, 14, side ? 12 : 13, 7, K[1]); E(cx - 4, 11, 5, 3, K[0]);
      R(cx - (side ? 13 : 14), 16, side ? 26 : 28, 6, INK); R(cx - (side ? 12 : 13), 17, side ? 24 : 26, 4, K[2]); for (var bx = cx - 12; bx < cx + 12; bx += 2) R(bx, 17, 1, 4, K[3]);
    }
    function santa() { // a Santa hat: red, a white fur band, the tip flopped over with its pompom
      var K = Hat, cx = side ? 24 : 25;
      for (var yy = 0; yy < 12; yy++) { var hw = 3 + yy; R(cx - hw - 1, 4 + yy, hw * 2 + 2, 1, INK); R(cx - hw, 4 + yy, hw * 2, 1, K[1]); }
      for (var tt = 0; tt < 10; tt++) { R(cx + 2 + tt, 4 + Math.floor(tt / 2), 3, 2, K[2]); }
      E(cx + 13, 11, 3, 3, INK); E(cx + 13, 11, 2, 2, '#fff6ea');
      R(cx - 15, 15, 30, 6, INK); R(cx - 14, 16, 28, 4, '#fff6ea'); R(cx - 14, 19, 28, 1, '#e8dccd');
    }
    function witch() { // a witch hat: a tall bent cone and a wide brim
      var K = Hat, cx = side ? 24 : 25;
      var cone = function (fn) { for (var yy = 0; yy < 15; yy++) fn(yy, Math.floor(yy * .55), Math.round((14 - yy) * .35)); };
      cone(function (yy, hw, ox) { R(cx - hw - 1 + ox, yy - 1, hw * 2 + 3, 2, INK); });   // the outline first, then the cone, so the color shows
      cone(function (yy, hw, ox) { R(cx - hw + ox, yy, hw * 2 + 1, 1, K[1]); if (hw > 1) R(cx - hw + ox, yy, 1, 1, K[0]); });
      R(cx - 9, 11, 18, 3, '#7fa7a0'); R(cx - 20, 14, 40, 4, INK); R(cx - 19, 15, 38, 2, K[2]);
    }
    // glasses, earrings, a claw clip, a scarf and a tote (the extras tab: one of each kind, spec 002 part B)
    function extras() {
      var g = o.glasses && BYID[o.glasses.id], gc = col('glasses');
      if (g && !back) {
        var fr = gc[2], lens = g.kind === 'sunglasses' ? gc[3] : null;
        if (side) { if (lens) R(32, 23, 4, 4, lens); R(31, 22, 6, 1, fr); R(31, 27, 6, 1, fr); R(31, 22, 1, 6, fr); R(36, 22, 1, 6, fr); R(24, 24, 7, 1, fr); if (lens) R(33, 23, 1, 1, 'rgba(255,255,255,.5)'); }
        else [[17, 24], [28, 24]].forEach(function (pe) { var ex = pe[0], ey = pe[1]; if (lens) R(ex, ey, 5, 5, lens); R(ex - 1, ey - 1, 7, 1, fr); R(ex - 1, ey + 5, 7, 1, fr); R(ex - 1, ey - 1, 1, 7, fr); R(ex + 5, ey - 1, 1, 7, fr); if (lens) R(ex + 1, ey, 1, 1, 'rgba(255,255,255,.55)'); else R(ex, ey, 1, 1, 'rgba(255,255,255,.6)'); });
        if (!side) R(23, 25, 5, 1, fr);
      }
      var ec = col('ears'); if (ec && !back) { if (side) { R(24, 30, 1, 3, ec[1]); R(25, 32, 1, 1, ec[1]); R(23, 31, 1, 1, ec[2]); } else { R(13, 29, 1, 3, ec[1]); R(36, 29, 1, 3, ec[1]); R(12, 31, 1, 2, ec[2]); R(37, 31, 1, 2, ec[2]); } }
      var cc = col('clip'); if (cc) { if (back) { R(20, 13, 11, 7, INK); R(21, 14, 9, 5, cc[1]); for (var tx = 21; tx < 30; tx += 2) R(tx, 18, 1, 2, cc[2]); R(21, 14, 9, 1, cc[0]); } else if (side) { R(9, 14, 7, 8, INK); R(10, 15, 5, 6, cc[1]); R(10, 15, 5, 1, cc[0]); } else { R(21, 6, 9, 3, INK); R(22, 7, 7, 1, cc[1]); } }
      var sc = col('scarf'); if (sc) {
        if (side) { R(19, 37, 14, 8, INK); R(20, 38, 12, 6, sc[1]); R(20, 40, 12, 1, sc[2]); R(29, 44, 6, 17, INK); R(30, 44, 4, 16, sc[1]); R(30, 58, 4, 2, sc[2]); }
        else { R(13, 37, 24, 8, INK); R(14, 38, 22, 6, sc[1]); R(14, 38, 22, 1, sc[0]); R(14, 41, 22, 1, sc[2]); if (!back) { R(27, 44, 8, 19, INK); R(28, 44, 6, 18, sc[1]); R(28, 44, 2, 18, sc[0]); for (var fx = 28; fx < 34; fx += 2) R(fx, 62, 1, 2, sc[2]); } }
      }
      var tb = col('bag'); if (tb && !side) {
        var bx0 = back ? 0 : 38;
        R(back ? 12 : 36, 44 + bob, 2, 18, tb[2]);
        R(bx0 - 1, 60 + bob, 14, 16, INK); R(bx0, 61 + bob, 12, 14, tb[1]); R(bx0, 61 + bob, 12, 2, tb[0]); R(bx0 + 3, 65 + bob, 6, 4, tb[2]);
      }
    }
    function bucket() { // a bucket hat: a soft round crown and a brim that slopes down all the way round
      var K = Hat, cx = side ? 24 : 25, hw = side ? 11 : 12;
      E(cx, 13, hw + 1, 8, INK); E(cx, 13, hw, 7, K[1]); E(cx - 4, 10, 5, 3, K[0]);
      R(cx - hw - 5, 18, hw * 2 + 10, 5, INK); R(cx - hw - 4, 19, hw * 2 + 8, 3, K[2]); R(cx - hw, 17, hw * 2, 2, K[1]);
    }
    function cap() { // a cap sits over the hair and hides its top (Claude default)
      var K = Hat, brim = SS.partCol(o, 'hat', 'brim', K[3]);
      if (side) { E(25, 14, 12, 6, INK); E(25, 14, 11, 5, K[1]); R(14, 15, 23, 4, K[1]); R(14, 18, 23, 1, K[2]); R(34, 17, 9, 2, brim); R(34, 19, 9, 1, INK); R(18, 10, 6, 2, K[0]); return; }
      E(25, 14, 14, 7, INK); E(25, 14, 13, 6, K[1]); R(12, 15, 26, 5, K[1]); R(12, 19, 26, 1, K[2]); R(17, 9, 8, 3, K[0]); R(24, 8, 2, 2, K[2]);
      if (!back) { R(13, 20, 24, 3, brim); R(13, 22, 24, 1, INK); } else { R(21, 17, 8, 3, '#d9d2c6'); R(22, 18, 6, 1, K[2]); }
    }
  }

  // ---------- opening and closing ----------
  SS.openStyle = function (G, who) {
    if (G.away || G.gig) { G.toast('NOBODY LIVES HERE YET', 1600, 'Sarah and Keegan dress up at home.'); return; }
    G.bubble = null; G.meters = null; if (G.cancelHold) G.cancelHold(false); G.deselect();
    owned(G);
    var from = G.menu && G.menu.kind === 'people' ? { kind: 'people', cur: G.menu.cur } : null;
    G.menu = { kind: 'style', who: who || 'sarah', face: 0, tab: 'tops', page: 0, cur: 0, happy: 0, back: from };
    SS.styleWarm(G, G.menu.who); SS.styleWarm(G, G.menu.who === 'keegan' ? 'sarah' : 'keegan');
  };
  // start decoding a person's Style pictures before they show (Dec 9 sweep A 2): both outfits (the sun and the moon), all three
  // views. Made people and the guest warm through their own figure. Never the whole wardrobe (the Dec 7 memory fix)
  SS.styleWarm = function (G, who) {
    if (!SS.artWarmLook) return true;
    if (who === 'sarah' || who === 'keegan') {
      var L = SS.lookOf(G, who), ok = SS.artWarmLook(who, SS.outfitOf(G, who), L);   // what they wear now (the moon's, if it's on)
      return SS.artWarmLook(who, SS.sleepOutfitOf(G, who), L) && ok;   // and the sleep outfit, for the moon
    }
    [0, 1, 2].forEach(function (f) { SS.figure(G, who, f, 0); });
    return true;
  };
  // back: B goes one step back (the People list, if she came from it); HOME and Start go home (Dec 1 sweep)
  SS.closeStyle = function (G, back) {
    if (G.styleGig && G.styleGig.offer.challenge) { G.confirm = { title: 'SAVE AND LEAVE?', text: 'Your work waits on the board for next time.', options: ['KEEP GOING', 'SAVE AND LEAVE'], cur: 0, pick: function (i) { if (i === 1) SS.challengeSaveLeave(G); } }; return; }
    if (G.styleGig) { G.confirm = { title: 'LEAVE THIS GIG?', text: 'Hand it in from the banner. Leaving now pays nothing.', options: ['KEEP GOING', 'LEAVE'], cur: 0, pick: function (i) { if (i === 1) SS.gigQuit(G); } }; return; }
    var m = G.menu;
    if (m && m.kind === 'style' && SS.tries(G, m.who).length) { SS.askKeep(G, m.who, function () { SS.closeStyle(G, back); }); return; }   // tried-on pieces: keep or put back first (spec 002 part B)
    if (G.moveIn && m && m.who === G.moveIn && SS.openMoveIn(G, m.who)) { G.changed(true); return; }   // a person just made or edited: where do they live? (spec 003, part E)
    // the home's map pictures of what they now wear, so the map figure is a picture on its first frame (Dec 9 sweep A 10)
    if (SS.artWarmLook && SS.mapWear) ['sarah', 'keegan'].forEach(function (w) { var D = SS.mapWear(G, w); if (D && D.outfit) SS.artWarmLook(w, D.outfit, SS.lookOf(G, w), ['map.front', 'map.back', 'map.front.walk1', 'map.front.walk2', 'map.back.walk1', 'map.back.walk2']); });
    G.menu = back && m && m.back || null; G.changed(true);
    if (!G.menu && G.screen === 'home' && G.W && !G.yard && G.cam.zoom === 1 && G.centerCam) { G.centerCam(false); G.clampCam(); }   // back home at 1x: the lit floor in the middle (Dec 10 Job 6)
  };
  SS.spinStyle = function (G, d) { var m = G.menu; m.face = (m.face + (d || 1) + 4) % 4; };
  SS.ralphBow = function (G) {
    var on = !G.save.ralphBow;
    G.confirm = { title: 'RALPH\'S BOWTIE', text: on ? 'A red bowtie with a little silver bell. Put it on?' : 'Take Ralph\'s bowtie off?', options: ['NOT NOW', on ? 'BOWTIE ON' : 'BOWTIE OFF'], cur: 0, pick: function (i) { if (i === 1) { G.save.ralphBow = on; G.changed(true); G.toast(on ? 'BOWTIE ON' : 'BOWTIE OFF', 1000); } } };
  };
  // the cards for a tab: pieces, or hairstyles (and, for anyone but Sarah, hair colors)
  SS.styleCards = function (G, who, tab) {
    if (tab === 'hair') {
      var out = hairOf(who).map(function (h) { return { hair: h, name: HAIR[h] }; });
      if (who !== 'sarah') SHADES.forEach(function (s, i) { out.push({ shade: i, name: 'COLOR ' + (i + 1) }); });
      return out;
    }
    // the Holiday tab (spec 009): in Life, a holiday's clothes are on sale in its season and stay hers after; Sandbox has them all
    var inLife = G.mode === 'life' && !G.styleGig, have = inLife ? owned(G) : [], now = SS.now();
    return PIECES.filter(function (d) {
      if (who === 'keegan' && SS.herOnly(d)) return false;   // Sarah's pieces only: never in Keegan's wardrobe (Keegan, Dec 7)
      if (!SS.wearsPiece(G, who, d)) return false;   // Job 5: pieces for made and real people, kid pieces on kids
      // a piece whose picture is held back (SS.ART_PEOPLE_WAIT: the sage bucket hat) would turn the whole person to code, so its
      // card is hidden while pictures are on, unless they're wearing it now (a save that wears it keeps it, in code). Dec 9
      // sweep D 4: hidden until Keegan picks how it should show
      if (held(d) && !((SS.outfitOf(G, who)[d.slot] || {}).id === d.id)) return false;
      // a made person in pictures sees only the pieces they can wear in pictures (Keegan's pick Dec 10, Style sweep F 1); what
      // they wear now always shows
      if (SS.artMadeCanWear && !SS.artMadeCanWear(G, who, d) && !((SS.outfitOf(G, who)[d.slot] || {}).id === d.id)) return false;
      if (tab === 'holiday') return !!d.holiday && (!inLife || have.indexOf(d.id) >= 0 || !SS.inSeason || SS.inSeason(d.holiday, now));
      if (d.only && d.only !== who && (who === 'sarah' || who === 'keegan')) return false;   // drawn for one body only (its art.json bodies): left out of the other's wardrobe (Keegan, Dec 6)
      return tab === 'ours' ? d.ours : d.tab === tab;
    }).map(function (d) { return { piece: d, name: d.name }; });
  };
  function pickCard(G, it) {
    var m = G.menu;
    if (it.hair) SS.setHair(G, m.who, it.hair);
    else if (it.shade !== undefined) SS.setHair(G, m.who, null, it.shade);
    else if (it.piece) SS.wear(G, m.who, it.piece.id);
  }
  SS.stylePick = pickCard;

  // ---------- drawing ----------
  SS.styleBackdrop = function (c, W, top, bottom, t, big) { return backdrop(c, W, top, bottom, t, big); };
  // big: the person draws at 2x (spec 002 part A, Twice as big on tall phones; mockups/style-2x-v1), so the mirror and the rug
  // grow with her: the mirror's ellipses at twice their radii, bottom still on the wainscot; the rug 80 x 12 (Dec 10 Job 7)
  function backdrop(c, W, top, bottom, t, big) {
    var R = SS.R;
    R(0, top, W, bottom - top, '#f3d2c4');
    for (var i = 0; i < W; i += 12) R(i, top, 6, bottom - top, '#efc8b9');
    for (var j = top + 8; j < bottom - 40; j += 22) for (var k = (j / 22) % 2 ? 9 : 3; k < W; k += 12) R(k, j, 1, 1, '#e7a9b4');
    for (var f = 6; f < W; f += 14) { var fy = top + 6 + Math.round(Math.sin(f / 9) * 3), on = (Math.floor(t / 2) + f / 14) % 5 !== 0; if (on) { c.fillStyle = 'rgba(255,225,150,.45)'; c.beginPath(); c.arc(f, fy, 3, 0, 7); c.fill(); } R(f - 1, fy - 1, 2, 2, on ? '#ffd56b' : '#c9a7a0'); }
    var fl = bottom - 34;
    R(0, fl - 16, W, 16, '#fff1e2'); R(0, fl - 16, W, 1, '#fffaf3'); for (var p = 6; p < W; p += 24) R(p, fl - 12, 18, 9, '#f6e6d6');
    R(0, fl, W, 34, '#d39a66'); for (var q = fl + 6; q < bottom; q += 7) R(0, q, W, 1, '#93603c'); for (var z = 0; z < 8; z++) R((z * 37 + (z % 2) * 15) % W, fl + 7 * (z % 4) + 1, 1, 6, '#93603c');
    var E = function (cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } };
    if (big) { E(W / 2, fl + 20, 80, 12, '#c78f3e'); E(W / 2, fl + 20, 75, 11, '#e7b75f'); E(W / 2, fl + 20, 58, 8, '#f3d38a'); E(W / 2, fl + 20, 34, 4, '#f39bb0'); }
    else { E(W / 2, fl + 20, 52, 11, '#c78f3e'); E(W / 2, fl + 20, 49, 10, '#e7b75f'); E(W / 2, fl + 20, 38, 7, '#f3d38a'); E(W / 2, fl + 20, 22, 4, '#f39bb0'); }
    var k2 = big ? 2 : 1, mx = W / 2, my = fl - 14 - 56 * k2;
    E(mx, my, 40 * k2, 56 * k2, '#55311d'); E(mx, my, 38 * k2, 54 * k2, '#b9804f'); E(mx, my, 36 * k2, 52 * k2, '#8e5a37'); E(mx, my, 34 * k2, 50 * k2, '#cfe1ec'); E(mx - 6 * k2, my - 6 * k2, 26 * k2, 40 * k2, '#ddeaf2');
    c.fillStyle = 'rgba(255,255,255,.6)'; for (var s = 0; s < 3; s++) c.fillRect(mx - (26 - s * 6) * k2, my - (30 - s * 2) * k2, 3 * k2, 18 * k2);
    R(12, fl - 14, 14, 14, '#d98a6f'); R(12, fl - 14, 14, 2, '#e8a28c'); E(19, fl - 22, 10, 8, '#6aa361'); E(16, fl - 25, 5, 4, '#8fc47b'); E(23, fl - 18, 4, 3, '#437a47');
    return fl;
  }
  // a card's picture: the piece as a little flat shape, in its first colors (style-v1's clothing icons)
  function icon(c, it, x, y, G, who) {
    var R = SS.R;
    if (it.hair || it.shade !== undefined) { // a little head with the hairstyle, or a lock of that color
      var H = it.shade !== undefined ? SHADES[it.shade] : SS.hairColors(G, who), h = HAIR_BASE[it.hair] || it.hair;
      if (it.shade !== undefined) { c.fillStyle = INK; c.beginPath(); c.arc(x + 13, y + 10, 8, 0, 7); c.fill(); c.fillStyle = H[1]; c.beginPath(); c.arc(x + 13, y + 10, 7, 0, 7); c.fill(); R(x + 9, y + 5, 4, 3, H[0]); return; }
      var E = function (cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } };
      if (h === 'pinned') { E(x + 13, y + 3, 4, 3, H[1]); E(x + 13, y + 10, 9, 8, H[2]); }
      if (h === 'bob') { E(x + 13, y + 9, 9, 8, H[2]); R(x + 4, y + 9, 18, 9, H[2]); }
      if (h === 'curls') { E(x + 13, y + 10, 10, 9, H[2]); R(x + 3, y + 10, 5, 10, H[2]); R(x + 18, y + 10, 5, 10, H[2]); }
      if (h === 'pony') { E(x + 13, y + 9, 8, 8, H[2]); R(x + 19, y + 7, 4, 12, H[2]); }
      if (h === 'buzz' || h === 'crop') E(x + 13, y + 8, 8, 6, H[2]);
      if (h === 'straight' || h === 'locs') { E(x + 13, y + 9, 9, 8, H[2]); R(x + 4, y + 9, 18, 13, H[2]); if (h === 'locs') for (var lx = 5; lx < 22; lx += 3) R(x + lx, y + 10, 1, 11, H[3]); }
      if (h === 'afro') E(x + 13, y + 9, 12, 9, H[2]);
      if (h === 'bun') { E(x + 13, y + 2, 4, 3, H[1]); E(x + 13, y + 9, 8, 7, H[2]); }
      if (h === 'braids') { E(x + 13, y + 9, 8, 7, H[2]); R(x + 4, y + 10, 3, 12, H[3]); R(x + 19, y + 10, 3, 12, H[3]); }
      E(x + 13, y + 11, 6, 6, SK[1]); if (h !== 'bald') R(x + 8, y + 6, 10, 2, H[h === 'crop' ? 1 : 2]);
      R(x + 10, y + 11, 1, 1, INK); R(x + 15, y + 11, 1, 1, INK);
      return;
    }
    var d = it.piece, K = d.sw[0];
    // people in pictures: the piece's own front picture, shrunk to the icon spot (Job 8, option B); else the code icon below
    var pic = SS.artPieceIcon && SS.artPieceIcon(d, who, 0, G);
    if (pic) { c.drawImage(pic.cv, x + Math.floor((26 - pic.cv.width) / 2), y + Math.floor((22 - pic.cv.height) / 2)); return; }
    var box = function (bx, by, w, h, col) { R(x + bx - 1, y + by - 1, w + 2, h + 2, INK); R(x + bx, y + by, w, h, col); };
    if (d.slot === 'top' || d.slot === 'coat') {
      var sl = d.slot === 'coat' ? (d.sleeve === 'none' ? 'none' : 'long') : SS.sleeveOf(d), long = sl === 'long', tall = (d.kind === 'coat' || d.kind === 'raincoat') ? 20 : 16;
      R(x + 6, y + 1, 14, tall + 2, INK); if (sl !== 'none') { R(x, y + 2, 8, (long ? 14 : 7) + 2, INK); R(x + 18, y + 2, 8, (long ? 14 : 7) + 2, INK); }
      R(x + 7, y + 2, 12, tall, K[1]); if (sl !== 'none') { R(x + 1, y + 3, 7, long ? 14 : 7, K[1]); R(x + 18, y + 3, 7, long ? 14 : 7, K[1]); }
      R(x + 7, y + 2, 4, tall, K[0]); R(x + 16, y + 3, 3, tall - 1, K[2]); R(x + 10, y + 2, 6, 2, INK); R(x + 11, y + 2, 4, 1, '#fbeedd');
      if (d.kind === 'tee') { R(x + 9, y + 7, 8, 1, '#fff8ee'); R(x + 10, y + 10, 6, 1, '#fff8ee'); }
      if (d.kind === 'flannel') { for (var i = 4; i < 18; i += 4) R(x + 1, y + i, 24, 1, '#b8434a'); R(x + 12, y + 2, 2, 16, '#f7f3ec'); }
      if (d.kind === 'hoodie') { R(x + 9, y, 8, 3, K[2]); R(x + 9, y + 11, 8, 4, K[2]); }
      if (d.kind === 'coat' || d.kind === 'raincoat' || d.kind === 'cardigan' || d.kind === 'jacket') { R(x + 12, y + 2, 1, tall, K[3]); [7, 12, 17].forEach(function (b) { if (b < tall) R(x + 14, y + b, 1, 1, K[3]); }); }
      if (d.kind === 'puffer' || d.kind === 'vest') for (var qy = 5; qy < tall; qy += 4) R(x + 7, y + qy, 12, 1, K[2]);
      if (d.kind === 'jacket') R(x + 8, y + 1, 10, 3, '#f3ead8');
      if (d.kind === 'raincoat') { R(x + 9, y, 8, 3, K[2]); }
      if (d.kind === 'sweater') { R(x + 7, y + 15, 12, 2, K[2]); if (d.collar === 'turtle') R(x + 9, y - 1, 8, 4, K[2]); if (d.motif === 'cable') [9, 13, 16].forEach(function (cx) { R(x + cx, y + 4, 1, 10, K[2]); }); if (d.motif === 'hearts') { R(x + 9, y + 7, 2, 2, '#d2363c'); R(x + 14, y + 10, 2, 2, '#d2363c'); } if (d.motif === 'xmas') { R(x + 7, y + 7, 12, 3, '#2f6a45'); R(x + 8, y + 8, 10, 1, '#fff6ea'); } }
      if (d.kind === 'shirt') { R(x + 9, y + 2, 3, 3, '#fff6ea'); R(x + 14, y + 2, 3, 3, '#fff6ea'); R(x + 12, y + 4, 2, 13, K[2]); if (d.tie) R(x + 12, y + 4, 2, 10, '#34466e'); }
      if (d.kind === 'cardigan' && d.motif === 'flowers') { R(x + 8, y + 6, 2, 2, '#e7a9c4'); R(x + 15, y + 10, 2, 2, '#f3d38a'); }
      var st0 = d.start && d.start.pats && d.start.pats[SS.partsOf(d)[0]]; if (st0) for (var py = 3; py < tall; py += 3) for (var px0 = 8 + (py % 2) * 2; px0 < 18; px0 += 4) R(x + px0, y + py, 1, 1, st0.b);   // its real pattern
    } else if (d.slot === 'bottom') {
      if (d.kind === 'shorts') { box(7, 2, 12, 4, K[1]); box(7, 6, 5, 6, K[1]); box(14, 6, 5, 6, K[2]); R(x + 8, y + 7, 2, 4, K[0]); }
      else if (d.kind === 'wide') { box(7, 2, 12, 4, K[1]); box(5, 6, 7, 13, K[1]); box(14, 6, 7, 13, K[2]); R(x + 6, y + 7, 2, 11, K[0]); }
      else if (d.kind === 'skirt') { for (var q = 0; q < 14; q++) { R(x + 7 - q / 3 - 1, y + 3 + q, 12 + q / 1.5 + 2, 1, INK); } for (var q2 = 0; q2 < 13; q2++) R(x + 7 - q2 / 3, y + 3 + q2, 12 + q2 / 1.5, 1, K[1]); for (var pl = 0; pl < 5; pl++) R(x + 6 + pl * 3, y + 6, 1, 10, K[2]); }
      else { box(7, 2, 12, 4, K[1]); box(7, 6, 5, 13, K[1]); box(14, 6, 5, 13, K[2]); R(x + 8, y + 7, 2, 11, K[0]); if (d.kind === 'overalls') { box(8, -2, 10, 5, K[1]); R(x + 9, y - 2, 1, 4, '#e7bb4f'); } if (d.cuff) { R(x + 7, y + 17, 5, 2, K[0]); R(x + 14, y + 17, 5, 2, K[0]); } if (d.kind === 'joggers') { R(x + 7, y + 17, 5, 2, K[3]); R(x + 14, y + 17, 5, 2, K[3]); } }
    } else if (d.slot === 'dress' && d.pants) { // a pajama set: the top and its pants
      box(6, 1, 14, 9, K[1]); box(2, 2, 4, 9, K[1]); box(20, 2, 4, 9, K[1]); box(7, 10, 5, 9, K[1]); box(14, 10, 5, 9, K[2]); for (var lc = 7; lc < 19; lc += 2) R(x + lc, y + 10, 1, 1, '#fff6ea');
      var stp = d.start && d.start.pats && d.start.pats.set; if (stp) for (var py2 = 2; py2 < 18; py2 += 3) R(x + 6, y + py2, 14, 1, stp.b);
    } else if (d.slot === 'dress') {
      if (d.sleeve === 'long') { box(2, 2, 4, 12, K[1]); box(20, 2, 4, 12, K[1]); } else if (d.sleeve === 'short') { box(3, 2, 4, 5, d.tee ? '#f7f3ec' : K[1]); box(19, 2, 4, 5, d.tee ? '#f7f3ec' : K[1]); }
      for (var r2 = 0; r2 < 18; r2++) { var hw = 4 + Math.floor(r2 / 3); R(x + 13 - hw - 1, y + 1 + r2, hw * 2 + 2, 1, INK); }
      for (var r3 = 0; r3 < 17; r3++) { var hw2 = 4 + Math.floor(r3 / 3); R(x + 13 - hw2, y + 2 + r3, hw2 * 2, 1, K[1]); }
      R(x + 9, y, 1, 3, K[2]); R(x + 16, y, 1, 3, K[2]); R(x + 10, y + 4, 3, 12, K[0]);
    } else if (d.slot === 'shoes' && (d.kind === 'heels' || d.kind === 'sandals' || d.kind === 'slippers' || d.kind === 'socks' || d.kind === 'sneakers')) {
      var lowK = d.kind; box(4, 11, 10, 6, lowK === 'sandals' ? SK[1] : K[1]); box(15, 11, 10, 6, lowK === 'sandals' ? SK[2] : K[2]);
      if (lowK === 'heels') { R(x + 4, y + 17, 2, 3, K[3]); R(x + 15, y + 17, 2, 3, K[3]); R(x + 5, y + 9, 8, 1, K[2]); R(x + 16, y + 9, 8, 1, K[2]); }
      if (lowK === 'sandals') { R(x + 4, y + 13, 10, 1, K[1]); R(x + 15, y + 13, 10, 1, K[1]); }
      if (lowK === 'sneakers') { R(x + 4, y + 16, 10, 1, '#f3efe8'); R(x + 15, y + 16, 10, 1, '#f3efe8'); }
      if (lowK === 'slippers') { R(x + 5, y + 11, 8, 2, K[0]); R(x + 16, y + 11, 8, 2, K[0]); }
    } else if (d.slot === 'shoes') {
      var hi = d.kind === 'rainboots' ? 0 : 6; box(4, hi, 6, 14 - hi, K[1]); box(4, 13, 11, 5, K[1]); box(15, hi, 6, 14 - hi, K[2]); box(15, 13, 11, 5, K[2]);
      if (d.kind === 'hightops') { R(x + 4, y + 16, 11, 2, '#f3efe8'); R(x + 15, y + 16, 11, 2, '#f3efe8'); R(x + 6, y + 8, 2, 4, '#f3efe8'); }
    } else if (d.slot === 'hat' && d.kind !== 'cap') {
      if (d.kind === 'beanie') { R(x + 5, y + 4, 16, 13, INK); R(x + 6, y + 5, 14, 7, K[1]); R(x + 6, y + 12, 14, 4, K[2]); for (var rb = 7; rb < 20; rb += 2) R(x + rb, y + 12, 1, 4, K[3]); }
      if (d.kind === 'santa') { for (var sy2 = 0; sy2 < 10; sy2++) R(x + 12 - sy2 / 1.4, y + 3 + sy2, 3 + sy2 * 1.4, 1, K[1]); R(x + 4, y + 13, 18, 4, '#fff6ea'); R(x + 13, y + 1, 4, 4, '#fff6ea'); }
      if (d.kind === 'bucket') { R(x + 6, y + 4, 14, 10, INK); R(x + 7, y + 5, 12, 9, K[1]); R(x + 2, y + 13, 22, 4, INK); R(x + 3, y + 14, 20, 2, K[2]); }
      if (d.kind === 'witch') { for (var wy = 0; wy < 12; wy++) R(x + 13 - wy / 2.4, y + wy, 2 + wy / 1.2, 1, K[1]); R(x + 2, y + 13, 22, 3, K[2]); R(x + 8, y + 10, 10, 2, '#7fa7a0'); }
    } else if (d.slot === 'glasses') {
      [3, 14].forEach(function (gx) { R(x + gx, y + 6, 9, 8, K[2]); R(x + gx + 1, y + 7, 7, 6, d.kind === 'sunglasses' ? K[3] : '#e8f1f6'); R(x + gx + 2, y + 8, 1, 1, '#fff'); }); R(x + 12, y + 8, 2, 1, K[2]);
    } else if (d.slot === 'ears') {
      [7, 17].forEach(function (hx) { R(x + hx, y + 4, 4, 1, K[1]); R(x + hx - 1, y + 5, 1, 8, K[1]); R(x + hx + 4, y + 5, 1, 8, K[2]); R(x + hx, y + 13, 4, 1, K[2]); });
    } else if (d.slot === 'clip') {
      R(x + 6, y + 5, 14, 7, INK); R(x + 7, y + 6, 12, 5, K[1]); R(x + 7, y + 6, 12, 1, K[0]); for (var tc = 7; tc < 19; tc += 2) R(x + tc, y + 11, 1, 5, K[2]);
    } else if (d.slot === 'scarf') {
      box(3, 4, 20, 5, K[1]); box(15, 9, 5, 9, K[1]); R(x + 3, y + 6, 20, 1, K[2]); for (var fr = 15; fr < 20; fr += 2) R(x + fr, y + 18, 1, 2, K[2]);
    } else if (d.slot === 'bag') {
      R(x + 8, y + 1, 10, 2, INK); R(x + 8, y + 1, 2, 6, INK); R(x + 16, y + 1, 2, 6, INK); box(5, 6, 16, 12, K[1]); R(x + 5, y + 6, 16, 2, K[0]); R(x + 9, y + 10, 8, 4, K[2]);
    } else if (d.slot === 'hat') {
      R(x + 5, y + 5, 16, 9, INK); R(x + 6, y + 6, 14, 7, K[1]); R(x + 8, y + 4, 10, 2, INK); R(x + 9, y + 4, 8, 3, K[1]); R(x + 6, y + 13, 18, 3, INK); R(x + 7, y + 13, 16, 2, K[3]); R(x + 9, y + 7, 4, 2, K[0]);
    }
  }
  function tabIcon(i, x, y, on) {
    var R = SS.R, k = on ? '#fff' : P.ink, k2 = on ? '#ffd9e2' : P.soft;   // mockups/style-v1
    [function () { R(x + 1, y + 1, 10, 4, k); R(x + 2, y + 5, 2, 5, k); R(x + 9, y + 5, 2, 5, k); R(x + 4, y + 4, 5, 3, k2); },
      function () { R(x + 3, y + 1, 7, 9, k); R(x, y + 2, 3, 4, k); R(x + 10, y + 2, 3, 4, k); R(x + 5, y + 1, 3, 1, k2); },
      function () { R(x + 2, y + 1, 9, 3, k); R(x + 2, y + 4, 4, 6, k); R(x + 7, y + 4, 4, 6, k); },
      function () { R(x + 4, y + 1, 5, 4, k); R(x + 3, y + 5, 7, 2, k); R(x + 2, y + 7, 9, 3, k); },
      function () { R(x + 2, y + 2, 4, 5, k); R(x + 2, y + 7, 9, 3, k); R(x + 7, y + 6, 2, 1, k2); },
      function () { R(x + 1, y + 5, 11, 2, k); R(x + 3, y + 2, 7, 3, k); R(x + 5, y + 7, 3, 3, k2); },
      function () { SS.heart(x + 3, y + 2, on ? '#fff' : P.rose); },
      function () { R(x + 6, y + 1, 1, 2, k); R(x + 4, y + 3, 5, 2, k); R(x + 1, y + 4, 11, 2, k); R(x + 3, y + 6, 7, 2, k); R(x + 2, y + 8, 3, 2, k); R(x + 8, y + 8, 3, 2, k); }
    ][i]();
  }
  SS.STYLE_TRAY = 112;
  // the first and last rows a figure paints (kept per canvas)
  var ROWS = typeof WeakMap === 'function' ? new WeakMap() : null;
  function figRows(img) {
    var got = ROWS && ROWS.get(img); if (got) return got;
    var d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data, top = 0, bot = img.height - 1, w = img.width, rowHas = function (y) { for (var x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 128) return true; return false; };
    while (top < img.height - 1 && !rowHas(top)) top++; while (bot > 0 && !rowHas(bot)) bot--;
    var out = [top, bot]; if (ROWS) ROWS.set(img, out); return out;
  }
  // the box a whole figure paints in: [x, y, w, h] (kept per canvas; the Creator's body cards)
  var BOXES = typeof WeakMap === 'function' ? new WeakMap() : null;
  SS.figBox = function (img) {
    var got = BOXES && BOXES.get(img); if (got) return got;
    var r = figRows(img), d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data, x0 = img.width - 1, x1 = 0;
    for (var i = 3; i < d.length; i += 4) if (d[i] > 128) { var x = (i >> 2) % img.width; if (x < x0) x0 = x; if (x > x1) x1 = x; }
    var out = [Math.min(x0, x1), r[0], Math.abs(x1 - x0) + 1, r[1] - r[0] + 1]; if (BOXES) BOXES.set(img, out); return out;
  };
  // One size per phone (spec 002 part A; Keegan, Dec 24): the screen alone decides, 2x where a usual head (painted top row 20) at 2x,
  // feet on the floor line (fl + 26), clears the name chip (bottom y 42) by a few pixels. Taller hair, hats and heads go behind the
  // chip and the buttons, never off the screen: a figure painted from its very first row still starts at y 6 or lower
  SS.STYLE_HEAD = 20;
  SS.styleBig = function (fl) { return fl + 26 - 2 * SS.ART_FIG_SIZE[1] + 2 * SS.STYLE_HEAD >= 42 + 4; };
  SS.drawStyle = function (G, W, H) {
    var c = G.c, m = G.menu, R = SS.R, txt = SS.txt, hit = SS.hit, t = G.t, now = performance.now();
    var trayTop = H - SS.STYLE_TRAY;
    hit(G, 0, 0, W, H, function () {}, { block: true });
    var img = SS.figure(G, m.who, m.face, t), big = SS.styleBig(trayTop - 34);
    var fl = backdrop(c, W, 0, trayTop, t, big);
    SS.styleWarm(G, m.who);   // what's on now, all three views, and the moon's (Dec 9 sweep A)
    // the person, with a little happy hop when something new goes on (Claude default)
    var hop = m.happy && now - m.happy < 420 ? Math.round(Math.sin((now - m.happy) / 420 * Math.PI) * 5) : 0;
    // the figure's size comes from the figure drawn: 52 x 124 in code, 88 x 168 in PixelLab art (spec 012, part F)
    var FW = img.width, FHt = img.height, fx = Math.round(W / 2 - FW / 2), fy = fl + 22 - FHt + 4 - hop;
    // a tall PixelLab figure (88 x 168) on a short screen (320 x 480): stepped down onto the floor so the head clears the name
    // menu (bottom y 41), never into the tray (art-check: the picture figure fits the Style screen)
    // still too tall once stepped down (Keegan's picture figure at 320 x 480): drawn a little shorter on that screen only,
    // whole pixels, feet on the floor line (Keegan, Dec 7: option A)
    var sc = 1, DW = FW, DH = FHt;
    if (big) { sc = 2; DW = FW * 2; DH = FHt * 2; fx = Math.round(W / 2 - DW / 2); fy = fl + 26 - DH - hop * 2; }   // whole pixels, feet where they were
    else if (FHt > SS.FIG_SIZE[1]) {
      var fr = figRows(img); if (fy + fr[0] < 42) fy = Math.min(42 - fr[0], trayTop - 2 - fr[1]);
      if (fy + fr[0] < 42) { sc = (trayTop - 2 - 42) / (fr[1] - fr[0]); DW = Math.round(FW * sc); DH = Math.round(FHt * sc); fx = Math.round(W / 2 - DW / 2); fy = trayTop - 2 - Math.floor(fr[1] * sc); }
    }
    c.save(); c.imageSmoothingEnabled = false;
    if (m.face === 3) { c.translate(fx + DW, fy); c.scale(-1, 1); c.drawImage(img, 0, 0, DW, DH); } else c.drawImage(img, fx, fy, DW, DH);
    c.restore();
    if (hop > 2) { SS.heart(fx + 4, fy + 6 - hop, P.rose); SS.heart(fx + DW - 10, fy + 2 - hop, P.roseHi); }
    m.fig = { x: fx, y: fy, w: DW, h: DH, s: sc }; SS.tipAvoid(G, 'figure', fx, fy, DW, Math.round(DH * .4));   // the Style tip never covers her head (first-20-minutes Job 8)
    // a tap on something they're wearing opens its colors (part C)
    hit(G, fx + 6, fy + 2, DW - 12, DH - 4, function (p) {
      var o2 = SS.outfitOf(G, m.who), sl = null;
      // the picture figure: the piece drawn under the finger (Dec 9 sweep G 1); the code figure: its own heights
      if (p && img.width === SS.ART_FIG_SIZE[0] && SS.artSlotAt) { var lx = Math.floor((p.x - fx) / sc), ly2 = Math.floor((p.y - fy) / sc); if (m.face === 3) lx = FW - 1 - lx; sl = SS.artSlotAt(m.who, o2, SS.lookOf(G, m.who), m.face, lx, ly2); }
      if (sl === null) sl = slotAt(o2, p ? (p.y - fy) / sc * 124 / FHt : 60);
      if (sl) SS.editPiece(G, sl);
    });
    // a swipe across the person spins them (game.js); the arrows spin a quarter turn
    var ay = big ? Math.min(trayTop - 70, fy + Math.round(DH * .5)) : Math.min(trayTop - 70, fy + 60);   // at 2x: beside her middle
    SS.chip(8, ay, '‹', 22); hit(G, 2, ay - 6, 34, 26, function () { SS.spinStyle(G, -1); }, { tip: 'style' });
    SS.chip(W - 30, ay, '›', 22); hit(G, W - 36, ay - 6, 34, 26, function () { SS.spinStyle(G, 1); }, { tip: 'style2' });
    SS.drawTopBar(G, W);
    // the name opens the people in this home; the heart and camera (part E)
    var cy = 26, name = SS.personName(G, m.who), nw = SS.tw(name, 7) + 22;
    R(W / 2 - nw / 2, cy, nw, 15, '#fff6ea'); R(W / 2 - nw / 2, cy + 14, nw, 1, P.trayEdge); txt(name, W / 2 - 4, cy + 4, P.ink, 7, 'center');
    R(W / 2 + nw / 2 - 10, cy + 6, 5, 1, P.ink); R(W / 2 + nw / 2 - 9, cy + 7, 3, 1, P.ink); R(W / 2 + nw / 2 - 8, cy + 8, 1, 1, P.ink);
    if (G.styleGig) drawOutfitBanner(G, W);
    else hit(G, W / 2 - nw / 2 - 4, cy - 2, nw + 8, 19, function () { m.list = !m.list; m.listCur = Math.max(0, SS.styleWho(G).indexOf(m.who)); });
    if (!G.styleGig && (m.who === 'sarah' || m.who === 'keegan')) { // day or sleep outfit: a sun or a moon (spec 002, part F)
      R(8, cy, 22, 15, m.sleep ? '#3b3560' : '#fff6ea'); R(8, cy + 14, 22, 1, P.trayEdge);
      if (m.sleep) { c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(19, cy + 7.5, 4, 0, 7); c.fill(); c.fillStyle = '#3b3560'; c.beginPath(); c.arc(21, cy + 6, 3.5, 0, 7); c.fill(); }
      else { R(16, cy + 5, 6, 6, '#ffd56b'); R(18, cy + 3, 2, 10, '#ffd56b'); R(14, cy + 7, 10, 2, '#ffd56b'); }
      hit(G, 6, cy - 2, 26, 19, function () { m.sleep = !m.sleep; m.edit = null; G.toast(m.sleep ? 'SLEEP OUTFIT' : 'EVERYDAY OUTFIT', 1100, m.sleep ? 'Worn late at night and in bed, in Life.' : 'Worn the rest of the day.'); });
    }
    R(W - 56, cy, 22, 15, '#fff6ea'); R(W - 56, cy + 14, 22, 1, P.trayEdge); SS.heart(W - 48, cy + 5, P.rose);
    hit(G, W - 58, cy - 2, 24, 19, function () { if (!G.styleGig) { m.favs = { cur: 0 }; m.list = false; } else G.toast('IT\'S THEIR LOOK', 1400, 'Favorites are for your own people.'); });
    R(W - 30, cy, 22, 15, '#fff6ea'); R(W - 30, cy + 14, 22, 1, P.trayEdge); R(W - 24, cy + 5, 10, 7, P.ink); R(W - 21, cy + 3, 4, 2, P.ink); R(W - 21, cy + 6, 4, 4, '#fff6ea'); R(W - 20, cy + 7, 2, 2, P.ink);
    hit(G, W - 32, cy - 2, 24, 19, function () { SS.styleSnap(G); });
    // ---------- the wardrobe tray ----------
    var y = trayTop; R(0, y - 2, W, 2, 'rgba(59,36,48,.25)'); R(0, y, W, SS.STYLE_TRAY, P.tray); R(0, y, W, 1, '#fffaf3');
    ['HOME', 'STYLE'].forEach(function (s, i) { var tx = 6 + i * 52; R(tx, y + 4, 48, 12, i === 1 ? P.rose : P.trayEdge); if (i === 1) R(tx, y + 4, 48, 1, P.roseHi); txt(s, tx + 24, y + 6, i === 1 ? '#fff' : P.ink, 8, 'center', 44); hit(G, tx, y + 2, 48, 16, function () { if (i === 0) SS.closeStyle(G); }); });
    if (m.edit && !SS.outfitOf(G, m.who)[m.edit.slot]) m.edit = null;   // it came off
    if (m.edit) drawEdit(G, W, y);
    else {
    txt(G.mode === 'life' ? (G.save.coins || 0) + ' COINS' : PIECES.length + ' PIECES', W - 6, y + 7, P.soft, 6, 'right');
    var found = SS.searchShown(G, m);
    TABS.forEach(function (tb, i) {
      var tx = 4 + i * 29.2, on = tb === m.tab && !found;
      R(tx, y + 20, 27, 16, on ? P.rose : (tb === 'holiday' ? '#fdeccf' : '#fbeedd')); R(tx, y + 35, 27, 1, on ? P.roseSh : P.trayEdge); tabIcon(i, tx + 7, y + 23, on);
      hit(G, tx - 1, y + 18, 29, 20, function () { m.tab = tb; m.page = 0; m.cur = 0; m.search = null; });   // a tab clears a search (spec 014, part E3)
    });
    var list = found ? SS.styleSearch(G, m.who, found.q) : SS.styleCards(G, m.who, m.tab), o = SS.outfitOf(G, m.who), pages = Math.max(1, Math.ceil(list.length / 8));
    if (m.page >= pages) m.page = pages - 1;
    if (found) SS.searchChip(G, 4, y + 37, W - 4 - 30 - (pages > 1 ? 56 : 0), found, list.length);
    else txt(m.tab === 'hair' && m.who === 'sarah' ? 'HAIR: STYLES · ALWAYS GINGER' : TAB_NAMES[m.tab], 6, y + 41, P.ink, 6);
    // the page arrows sit left of the search button (spec 014, part E1)
    if (pages > 1) { txt((m.page + 1) + '/' + pages, W - 52, y + 41, P.soft, 6, 'center'); hit(G, W - 84, y + 37, 32, 14, function () { if (m.page > 0) m.page--; }); hit(G, W - 52, y + 37, 24, 14, function () { if (m.page < pages - 1) m.page++; }); txt('‹', W - 72, y + 40, P.ink, 7); txt('›', W - 38, y + 40, P.ink, 7); }
    SS.searchButton(G, W - 27, y + 36);
    if (found && !list.length) SS.vt('Nothing matches. Try another word.', 8, y + 56, P.soft, 12);
    else if (!list.length) { SS.vt(m.tab === 'holiday' ? 'Holiday clothes show up in their season.' : 'Nothing here yet.', 8, y + 56, P.soft, 12); }
    list.slice(m.page * 8, m.page * 8 + 8).forEach(function (it, j) {
      var colI = j % 4, row = Math.floor(j / 4);
      drawStyleCard(G, it, 5 + colI * 58, y + 50 + row * 30, m.page * 8 + j, o);
    });
    }
    SS.drawStyleDrag(G);
    SS.drawSearchCard(G, W, H);   // the search card while she types (spec 014, part E; search.js)
    if (m.list) drawNameList(G, W, cy + 17);
    if (m.favs) drawOutfitFavs(G, W, H);
    if (m.shot) SS.drawShot(G, W, H, m.shot, function () { m.shot = null; });
  };
  // ---------- part E: outfit favorites and the Style camera (spec 002; bible, Play, Keeping designs; favorites-v1 frame 3) ----------
  // The heart saves the whole outfit (every piece, color, pattern, print and the hairstyle) as a favorite, kept once for the whole
  // game with the room favorites (ss.favorites). Picking one puts it on whoever is on the Style screen, in any home and any mode.
  var OUT_NAMES = ['Cozy Sunday', 'Lazy morning', 'Date night', 'Market day', 'Sunny stroll', 'Snow day', 'Movie night', 'Garden day', 'Brunch', 'Night out'];
  function rawLook(G, who) { var p = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; return JSON.parse(JSON.stringify(LOOKS[who] || (who === 'draft' && G.menu && G.menu.p ? G.menu.p.look : null) || (who === 'guest' && G.styleGig ? G.styleGig.look : null) || (p ? p.look : LOOKS.sarah))); }
  SS.saveOutfit = function (G, who, name) {
    var o = SS.outfitOf(G, who), all = SS.favorites(), used = all.map(function (f) { return f.name; }), nm = name || '';
    for (var i = 0; !nm || used.indexOf(nm) >= 0; i++) nm = OUT_NAMES[i % OUT_NAMES.length] + (i >= OUT_NAMES.length ? ' ' + (Math.floor(i / OUT_NAMES.length) + 1) : '');
    var fav = { kind: 'outfit', name: nm, who: SS.personName(G, who), whoId: who, outfit: JSON.parse(JSON.stringify(o), function (k, v) { return k === 'tryOn' ? undefined : v; }), look: rawLook(G, who), H: SS.hairColors(G, who).slice(), made: Date.now() };
    all.push(fav); SS.saveFavs(all);
    SS.moment(G, 'favorite'); SS.moment(G, 'outfit', null, [who]);
    return fav;
  };
  // the pieces in a favorite she doesn't own yet, and their total (Life; spec 006)
  SS.outfitCost = function (G, fav) {
    if (G.mode !== 'life' || G.styleGig) return { cost: 0, ids: [] };
    var have = owned(G), ids = [], cost = 0;
    SS.WEAR_SLOTS.forEach(function (k) { var w = fav.outfit[k], d = w && BYID[w.id]; if (d && have.indexOf(d.id) < 0 && ids.indexOf(d.id) < 0) { ids.push(d.id); cost += d.price; } });
    return { cost: cost, ids: ids };
  };
  // put a favorite on someone. how: 'buy' pays for what she doesn't own; 'owned' leaves those pieces off. Sarah keeps her ginger,
  // and anyone keeps their own hairstyle if the favorite's isn't one of theirs (Sarah's four, Keegan's three)
  SS.applyOutfit = function (G, who, fav, how) {
    var o = SS.outfitOf(G, who), src = JSON.parse(JSON.stringify(fav.outfit), function (k, v) { return k === 'tryOn' ? undefined : v; }), cost = SS.outfitCost(G, fav);
    if (cost.cost && how === 'try') { beginTry(G, who); SS.WEAR_SLOTS.forEach(function (k) { if (src[k] && cost.ids.indexOf(src[k].id) >= 0) { src[k].tryOn = 1; G.save.tryOn.list.push({ who: who, sleep: outKey(G, who).slice(-5) === 'sleep', slot: k, id: src[k].id }); } }); }   // in Style: pieces she doesn't own go on as a try-on (spec 002 part B and E)
    else if (cost.cost && how === 'buy') { if ((G.save.coins || 0) < cost.cost) { G.toast('NOT ENOUGH COINS', 2000, 'These pieces are ' + cost.cost + ' coins and you have ' + (G.save.coins || 0) + '.'); return false; } G.save.coins -= cost.cost; cost.ids.forEach(function (id) { owned(G).push(id); }); }
    else if (cost.cost) SS.WEAR_SLOTS.forEach(function (k) { if (src[k] && cost.ids.indexOf(src[k].id) >= 0) delete src[k]; });
    var hair = hairOf(who).indexOf(src.hair) >= 0 ? src.hair : o.hair, shade = o.shade;
    Object.keys(o).forEach(function (k) { delete o[k]; }); for (var k in src) o[k] = src[k];
    o.hair = hair; if (who === 'sarah') delete o.shade; else if (src.shade === undefined && shade !== undefined) o.shade = shade;
    if (G.menu && G.menu.kind === 'style') { G.menu.happy = performance.now(); G.menu.edit = null; }
    pruneTries(G); G.changed(true); SS.moment(G, 'outfit', null, [who]); if (who === 'sarah' && o.top && o.top.id === 'orange-rocks-tee') SS.moment(G, 'orange-rocks');
    return true;
  };
  // pick a favorite for someone: in Life, the price of what she doesn't own comes first
  SS.useOutfit = function (G, who, i) {
    var fav = SS.favorites()[i]; if (!fav || fav.kind !== 'outfit') return;
    var cost = SS.outfitCost(G, fav), go = function (how) { if (SS.applyOutfit(G, who, fav, how)) G.toast(fav.name.toUpperCase(), 1600, 'On ' + SS.personName(G, who).charAt(0) + SS.personName(G, who).slice(1).toLowerCase() + '.'); };
    if (cost.cost && G.menu && G.menu.kind === 'style') go('try');   // a try-on, asked about on leaving (spec 002 part B, E; Dec 10 Job 1)
    else if (cost.cost) G.confirm = { title: 'SOME AREN\'T YOURS YET', text: 'The pieces you don\'t own cost ' + cost.cost + ' coins. Buy them all, or wear only what you own?', options: ['ONLY MINE', 'BUY ALL'], cur: 0, pick: function (j) { go(j === 1 ? 'buy' : 'owned'); } };
    else go();
  };
  // a favorite's picture: the person in the outfit, in front of the mirror room (cached)
  var FPIC = {};
  SS.outfitPicture = function (fav, w, h) {
    var k = fav.made + ':' + fav.name + ':' + JSON.stringify(fav.outfit).length + ':' + w + 'x' + h; if (FPIC[k]) return FPIC[k];
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
    c.fillStyle = '#f3d2c4'; c.fillRect(0, 0, w, h); for (var i = 0; i < w; i += 8) { c.fillStyle = '#efc8b9'; c.fillRect(i, 0, 4, h); }
    c.fillStyle = '#d39a66'; c.fillRect(0, h - 8, w, 8);
    if (fav.whoId === 'sarah' || fav.whoId === 'keegan') SS.person(c, fav.whoId, Math.round(w / 2), h - 2, { look: SS.wearDesc(fav.outfit, fav.H, fav.whoId) });   // their own map sprite, crisp (people-v1)
    else {   // a made person: the big figure head to knee, its head drawn at half the code head's size, in pictures where they have them (Style sweep F 4)
      var LF = SS.lookFigure(fav.look, fav.outfit, fav.H, 0), fig = LF.img, k2 = 17 / LF.win(9, 4, 34, 36)[2], fh = Math.min(fig.height, Math.floor((h - 2) / k2));
      c.drawImage(fig, 0, 0, fig.width, fh, Math.round(w / 2 - fig.width * k2 / 2), 1, Math.round(fig.width * k2), Math.round(fh * k2));
    }   // a made person: the big figure at half size, head to knee
    if (Object.keys(FPIC).length > 60) FPIC = {};
    return (FPIC[k] = cv);
  };
  // the Style camera: a clean picture of the person in the mirror view, no tray or buttons (part E), kept like a room picture
  SS.styleSnap = function (G, tries) {
    var m = G.menu; if (!m || m.kind !== 'style') return null;
    // a photo is kept for good: while the look's pictures still decode, wait for them (up to 3 s), never keep a stand-in figure
    var img = SS.figure(G, m.who, m.face, G.t);
    if (SS.artFigWaiting && (tries || 0) < 60) { SS.styleWarm(G, m.who); setTimeout(function () { SS.styleSnap(G, (tries || 0) + 1); }, 50); return null; }
    var W = G.W0, bottom = G.H - SS.STYLE_TRAY;
    // the photo shows her as the screen does: at 2x where the screen has room (Dec 10 Job 7). It starts below the top bar, or a
    // little higher when tall hair or a hat reaches up there, so nothing is cut off
    var big = SS.styleBig(bottom - 34), top = Math.max(0, Math.min(20, bottom - 34 + 26 - (img.height - figRows(img)[0]) * (big ? 2 : 1) - 4));
    var cv = document.createElement('canvas'); cv.width = W; cv.height = bottom - top;
    var c = cv.getContext('2d'); c.imageSmoothingEnabled = false; c.translate(0, -top);
    var k = big ? 2 : 1, fl = backdrop(c, W, 0, bottom, G.t, big), fw = img.width * k, fh = img.height * k, fx = Math.round(W / 2 - fw / 2), fy = fl + 26 - fh;
    if (m.face === 3) { c.save(); c.translate(fx + fw, fy); c.scale(-1, 1); c.drawImage(img, 0, 0, fw, fh); c.restore(); } else c.drawImage(img, fx, fy, fw, fh);
    var out = document.createElement('canvas'); out.width = cv.width * 3; out.height = cv.height * 3; var oc = out.getContext('2d'); oc.imageSmoothingEnabled = false; oc.drawImage(cv, 0, 0, out.width, out.height);
    var small = document.createElement('canvas'), k = Math.min(1, 140 / cv.width); small.width = Math.round(cv.width * k); small.height = Math.round(cv.height * k); var sc2 = small.getContext('2d'); sc2.imageSmoothingEnabled = false; sc2.drawImage(cv, 0, 0, small.width, small.height);
    var nm = SS.personName(G, m.who), shot = { img: out, small: small.toDataURL('image/png'), t0: performance.now(), date: SS.now().getTime(), saved: null, name: nm.charAt(0) + nm.slice(1).toLowerCase() + '\'s outfit' };
    m.shot = shot; SS.keepShot(G, shot, nm + '-outfit');
    return shot;
  };
  // the heart in Style: a card with Save this outfit and the outfit favorites to put on (favorites-v1 frame 3's tiles)
  function drawOutfitFavs(G, W, H) {
    var c = G.c, m = G.menu, F = m.favs, R = SS.R, txt = SS.txt, hit = SS.hit, all = SS.favorites();
    var items = all.map(function (f, i) { return { fav: f, i: i }; }).filter(function (q) { return q.fav.kind === 'outfit'; });
    items.unshift({ save: true });
    var w = 200, tileH = 62, rows = Math.max(1, Math.min(3, Math.floor((H - 130) / (tileH + 6)))), per = rows * 2, h = 22 + rows * (tileH + 6) + 24, x = (W - w) / 2, y = Math.max(4, Math.round((H - h) / 2) - 6);
    var pages = Math.max(1, Math.ceil(items.length / per)); F.cur = Math.max(0, Math.min(F.cur, items.length - 1)); F.page = Math.floor(F.cur / per);
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); hit(G, 0, 0, W, H, function () { m.favs = null; });
    SS.frame(x, y, w, h); SS.header(x, y, w, 'OUTFITS', 'EVERY MODE'); hit(G, x, y, w, h, function () {});
    var gy = y + 22, gw = (w - 18) / 2;
    items.slice(F.page * per, F.page * per + per).forEach(function (it, j) {
      var k2 = F.page * per + j, tx = x + 6 + (j % 2) * (gw + 6), ty = gy + Math.floor(j / 2) * (tileH + 6), sel = k2 === F.cur;
      if (it.save) {
        c.strokeStyle = P.rose; c.setLineDash([3, 2]); c.strokeRect(tx + .5, ty + .5, gw - 1, tileH - 1); c.setLineDash([]);
        R(tx + gw / 2 - 1, ty + 14, 3, 13, P.rose); R(tx + gw / 2 - 6, ty + 19, 13, 3, P.rose);
        txt('SAVE THIS', tx + gw / 2, ty + 34, P.rose, 5, 'center'); txt('OUTFIT', tx + gw / 2, ty + 42, P.rose, 5, 'center');
        if (sel) { c.strokeStyle = P.roseSh; c.lineWidth = 2; c.strokeRect(tx - 1, ty - 1, gw + 2, tileH + 2); c.lineWidth = 1; }
        hit(G, tx, ty, gw, tileH, function () { F.cur = k2; saveFromStyle(G); });
        return;
      }
      R(tx, ty, gw, tileH, sel ? '#fde3ea' : P.cell); if (sel) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(tx, ty, gw, tileH); c.lineWidth = 1; }
      c.drawImage(SS.outfitPicture(it.fav, Math.round(gw - 6), 36), tx + 3, ty + 3);
      txt(it.fav.name.toUpperCase().slice(0, 18), tx + 3, ty + 43, P.ink, 4); txt(it.fav.who, tx + 3, ty + 52, P.soft, 4);
      hit(G, tx, ty, gw, tileH, function () { F.cur = k2; m.favs = null; SS.useOutfit(G, m.who, it.i); });
    });
    if (pages > 1) SS.vt((F.page + 1) + ' / ' + pages, x + w - 10, y + h - 15, P.soft, 10, 'right');
    SS.backHint(x + 8, y + h - 16); hit(G, x + 4, y + h - 18, 60, 16, function () { m.favs = null; });
    txt('PICK TO PUT IT ON', x + w - 8, y + h - 13, P.soft, 4, 'right');
  }
  function saveFromStyle(G) {
    var m = G.menu, fav = SS.saveOutfit(G, m.who);
    var nm = null; try { if (!navigator.webdriver && window.prompt) nm = window.prompt('Name this outfit', fav.name); } catch (e) {}
    if (nm && nm.trim()) { var all = SS.favorites(); all[all.length - 1].name = nm.trim().slice(0, 24); SS.saveFavs(all); }
    m.favs = null; G.toast('SAVED TO FAVORITES', 1800, (nm && nm.trim()) || fav.name);
  }
  function outfitFavsPress(G, k) {
    var m = G.menu, F = m.favs, n = SS.favorites().filter(function (f) { return f.kind === 'outfit'; }).length + 1;
    if (k === 'b' || k === 'start') { m.favs = null; return; }
    if (k === 'left') F.cur = Math.max(0, F.cur - 1); if (k === 'right') F.cur = Math.min(n - 1, F.cur + 1);
    if (k === 'up') F.cur = Math.max(0, F.cur - 2); if (k === 'down') F.cur = Math.min(n - 1, F.cur + 2);
    if (k === 'a') { if (F.cur === 0) saveFromStyle(G); else { var list = SS.favorites().map(function (f, i) { return { f: f, i: i }; }).filter(function (q) { return q.f.kind === 'outfit'; }); m.favs = null; SS.useOutfit(G, m.who, list[F.cur - 1].i); } }
  }

  // ---------- the piece, paint and print trays (parts C and D; mockups/style-v1 frames 2 and 3) ----------
  // which worn piece is under a point on the big figure (its own rows: cap, top or coat or dress, bottom, shoes)
  function slotAt(o, y) {
    if (y < 22) return o.hat ? 'hat' : o.clip ? 'clip' : null;
    if (y < 37) return o.glasses ? 'glasses' : o.ears ? 'ears' : o.hat ? 'hat' : null;
    if (y < 45 && o.scarf) return 'scarf';
    if (y < 76) return o.coat ? 'coat' : o.dress ? 'dress' : o.top ? 'top' : null;
    if (y < 106) return o.coat && y < 94 ? 'coat' : o.dress && y < 94 ? 'dress' : o.bottom ? 'bottom' : null;
    return o.shoes ? 'shoes' : null;
  }
  SS.editPiece = function (G, slot) { var m = G.menu; if (!m || m.kind !== 'style' || !SS.outfitOf(G, m.who)[slot]) return; m.edit = { slot: slot, mode: 'piece', part: 0, two: false, side: 'front', line: 0, cur: 0 }; m.list = false; };
  function brushIcon(x, y, col) { var R = SS.R; R(x + 6, y, 2, 2, col); R(x + 5, y + 2, 2, 2, col); R(x + 4, y + 4, 2, 2, col); R(x + 1, y + 6, 4, 3, col); R(x, y + 8, 2, 1, col); }
  // a small pattern sample (the piece tray's pattern row): the pattern in the part's color and its second color
  function patSample(c, x, y, w, h, name, a, b) {
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) { c.fillStyle = name !== 'plain' && SS.patAt(name, xx, yy, 1) ? b : a; c.fillRect(x + xx, y + yy, 1, 1); }
  }
  var PRINT_INKS = ['#fff8ee', '#3b2430', '#e46f8b', '#7fa7a0', '#f3d38a', '#4f6a9e', '#c8a6d8'];   // style-v1, the print tray's letter colors
  function drawEdit(G, W, y) {
    var c = G.c, m = G.menu, e = m.edit, R = SS.R, txt = SS.txt, hit = SS.hit, o = SS.outfitOf(G, m.who), w = o[e.slot], d = BYID[w.id], parts = SS.artClothParts ? SS.artClothParts(G, m.who, d) : SS.partsOf(d);   // only parts her picture has (pixart.js)
    hit(G, W - 70, y + 2, 66, 16, function () { if (!G.styleGig) m.favs = { cur: 0 }; });
    SS.heart(W - 62, y + 7, P.roseHi); txt('FAVORITE', W - 6, y + 7, P.soft, 6, 'right');
    var main = SS.partRamp(o, e.slot, parts[0]);
    if (e.mode === 'piece') {
      txt(d.name.toUpperCase(), 6, y + 21, P.ink, 7, null, true);
      // swatches: one tap swaps the whole piece
      d.sw.slice(0, 6).forEach(function (sw, i) {
        var sx = 6 + i * 24, sy = y + 31, on = (w.sw || 0) === i && !w.colors && !w.pats;
        R(sx, sy, 21, 14, INK); R(sx + 1, sy + 1, 19, 12, sw[1]); R(sx + 1, sy + 1, 19, 3, sw[0]); R(sx + 1, sy + 10, 19, 3, sw[2]);
        if (on || (e.cur === i && m.focus)) { c.strokeStyle = on ? P.rose : P.ink; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, 23, 16); c.lineWidth = 1; }
        hit(G, sx - 2, sy - 3, 24, 20, function () { e.cur = i; SS.setSwatch(G, m.who, e.slot, i); });
      });
      SS.btn(152, y + 31, 82, 'PAINT PARTS', false); brushIcon(156, y + 34, P.ink); hit(G, 150, y + 27, 86, 22, function () { e.mode = 'paint'; e.part = 0; e.two = false; });
      // patterns on the main part, each shown in its colors
      txt('PATTERN', 6, y + 50, P.soft, 5);
      var curP = (w.pats && w.pats[parts[0]] || {}).p || 'plain', pb = w.pats && w.pats[parts[0]] ? w.pats[parts[0]].b : (light(main[1]) ? '#3b2430' : '#fff6ea');
      SS.PATTERNS.forEach(function (pn, k) {
        var sx = 6 + k * 38, sy = y + 58, on = curP === pn;
        R(sx, sy, 36, 15, on ? P.rose : INK); patSample(c, sx + 2, sy + 2, 32, 11, pn, main[1], pb);
        hit(G, sx - 1, sy - 3, 38, 21, function () { SS.setPattern(G, m.who, e.slot, parts[0], pn); });
      });
      // take it off, her own print, done
      var btns = [['TAKE OFF', function () { SS.wear(G, m.who, d.id); m.edit = null; }]];
      if (SS.canPrint(d)) btns.push(['EDIT PRINT', function () { e.mode = 'print'; e.line = 0; }]);
      btns.push(['DONE', function () { m.edit = null; }]);
      var bw = Math.floor((228 - 6 * (btns.length - 1)) / btns.length);
      btns.forEach(function (b, i) { var bx = 6 + i * (bw + 6); SS.btn(bx, y + 84, bw, b[0], i === btns.length - 1); hit(G, bx, y + 80, bw, 24, b[1]); });
      return;
    }
    if (e.mode === 'paint') {
      var part = parts[e.part] || parts[0], pat = w.pats && w.pats[part], two = e.two && !!pat;
      txt('PAINT: ' + d.name.toUpperCase(), 6, y + 21, P.ink, 6, null, true);
      var n = parts.length, pw = Math.floor((228 - 4 * (n - 1)) / n);
      parts.forEach(function (pt, i) { SS.btn(6 + i * (pw + 4), y + 30, pw, pt.toUpperCase(), i === e.part, 13); hit(G, 6 + i * (pw + 4), y + 27, pw, 19, function () { e.part = i; e.two = false; }); });
      var cur = two ? pat.b : (w.colors && w.colors[part]) || null;
      var paintOn = function (hex) { if (two) SS.setPatColor(G, m.who, e.slot, part, hex); else SS.paintPart(G, m.who, e.slot, part, hex); };
      // My colors (spec 001, part G), then the 24-color palette (spec 001, part D)
      txt('MY COLORS', 6, y + 48, P.soft, 4);
      SS.myColors().forEach(function (cc, k) { var sx = 52 + k * 22, sy = y + 46; R(sx, sy, 19, 9, INK); R(sx + 1, sy + 1, 17, 7, cc); if (cur === cc) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, 21, 11); c.lineWidth = 1; } hit(G, sx - 1, sy - 3, 21, 15, function () { paintOn(cc); }); });
      SS.PAINT.forEach(function (cc, k) {
        var col = k % 12, row = Math.floor(k / 12), sx = 6 + col * 19.2, sy = y + 58 + row * 13;
        R(sx, sy, 17, 12, INK); R(sx + 1, sy + 1, 15, 10, cc); R(sx + 1, sy + 1, 15, 2, 'rgba(255,255,255,.3)');
        if (cur === cc || (m.focus && e.cur === k)) { c.strokeStyle = cur === cc ? '#fff' : P.ink; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, 19, 14); c.lineWidth = 1; }
        hit(G, sx - 1, sy - 1, 19, 14, function () { e.cur = k; paintOn(cc); });
      });
      // a pattern on this part, and its second color (spec 002, part C: two colors she picks)
      if (SS.takesPattern(part)) {
        var curP2 = pat ? pat.p : 'plain', base = SS.partRamp(o, e.slot, part)[1], b2 = pat ? pat.b : (light(base) ? '#3b2430' : '#fff6ea');
        SS.PATTERNS.forEach(function (pn, k) { var sx = 6 + k * 28, sy = y + 86, on = curP2 === pn; R(sx, sy, 26, 11, on ? P.rose : INK); patSample(c, sx + 1, sy + 1, 24, 9, pn, base, b2); hit(G, sx - 1, sy - 2, 28, 15, function () { SS.setPattern(G, m.who, e.slot, part, pn); }); });
        if (pat) { SS.btn(176, y + 85, 58, two ? 'COLOR 2 ON' : 'COLOR 2', two, 12, 5); hit(G, 174, y + 82, 62, 18, function () { e.two = !e.two; }); }
      } else SS.vt('No pattern on a ' + part + '.', 6, y + 83, P.soft, 11);
      SS.btn(6, y + 100, 110, 'BACK', false, 11, 5); hit(G, 6, y + 98, 110, 14, function () { e.mode = 'piece'; });
      SS.btn(124, y + 100, 110, 'DONE', true, 11, 5); hit(G, 124, y + 98, 110, 14, function () { m.edit = null; });
      return;
    }
    // the print tray: front or back, two short lines, the letter color
    var pr = SS.printOf(o) || { front: ['', ''], back: ['', ''], col: '#fff8ee' }, lines = pr[e.side] || ['', ''];
    txt('PRINT: ' + d.name.toUpperCase(), 6, y + 21, P.ink, 6, null, true);
    ['front', 'back'].forEach(function (sd, i) { SS.btn(6 + i * 58, y + 30, 54, sd.toUpperCase(), e.side === sd, 13); hit(G, 6 + i * 58, y + 27, 54, 19, function () { e.side = sd; m.face = sd === 'back' ? 2 : 0; }); });
    txt('ROUNDED LETTERS', W - 6, y + 34, P.soft, 4, 'right');
    R(6, y + 46, 228, 30, '#fff'); c.strokeStyle = P.ink; c.strokeRect(6.5, y + 46.5, 227, 29);
    [0, 1].forEach(function (i) {
      var ly = y + 49 + i * 13, on = e.line === i;
      if (on) R(8, ly - 1, 120, 12, '#fde3ea');
      txt(lines[i] || (on ? '' : '—'), 12, ly + 2, lines[i] ? P.ink : P.soft, 8);
      if (on && Math.floor(G.t / 2) % 2) R(12 + SS.tw(lines[i] || '', 8) + 1, ly + 1, 1, 9, P.rose);
      hit(G, 6, ly - 2, 140, 13, function () { e.line = i; typeLine(G, i); });
    });
    txt('2 LINES', W - 10, y + 52, P.soft, 4, 'right'); txt('6 LETTERS EACH', W - 10, y + 60, P.soft, 4, 'right'); txt('TAP A LINE TO TYPE', W - 10, y + 68, P.soft, 4, 'right');
    txt('LETTERS', 6, y + 84, P.soft, 4);
    PRINT_INKS.forEach(function (cc, i) { var sx = 50 + i * 26, sy = y + 80; R(sx, sy, 22, 12, INK); R(sx + 1, sy + 1, 20, 10, cc); if (pr.col === cc) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, 24, 14); c.lineWidth = 1; } hit(G, sx - 2, sy - 3, 26, 18, function () { SS.setPrintColor(G, m.who, cc); }); });
    SS.btn(6, y + 97, 110, 'CLEAR', false, 12, 5); hit(G, 6, y + 94, 110, 17, function () { SS.clearPrint(G, m.who, e.side); });
    SS.btn(124, y + 97, 110, 'DONE', true, 12, 5); hit(G, 124, y + 94, 110, 17, function () { e.mode = 'piece'; });
  }
  // typing a print line with the phone's keyboard (the same way the Creator names a person)
  function typeLine(G, i) {
    var m = G.menu, e = m.edit, pr = SS.printOf(SS.outfitOf(G, m.who)), cur = pr && pr[e.side] ? pr[e.side][i] || '' : '';
    var typed = null; try { if (!navigator.webdriver && window.prompt) typed = window.prompt('Line ' + (i + 1) + ' of the ' + e.side + ' (up to 6 letters; <3 makes a heart, * a star)', cur); } catch (er) {}
    if (typed === null) return;
    SS.setPrintLine(G, m.who, e.side, i, typed);
  }
  SS.typePrintLine = typeLine;
  // the name opens a short list of the people in this home, made people included (spec 002, part A)
  function pickWho(G, who) { var m = G.menu; if (who !== m.who && SS.tries(G, m.who).length) { m.list = false; SS.askKeep(G, m.who, function () { pickWho(G, who); }); return; } m.who = who; m.face = 0; m.page = 0; m.cur = 0; m.list = false; SS.styleWarm(G, who); }
  function drawNameList(G, W, y) {
    var c = G.c, R = SS.R, m = G.menu, list = SS.styleWho(G), rh = 18, w = 124, x = Math.round(W / 2 - w / 2), h = list.length * rh + 6;
    SS.hit(G, 0, 0, W, G.H, function () { m.list = false; });   // a tap anywhere else closes it
    SS.card(x, y, w, h); SS.hit(G, x, y, w, h, function () {});
    list.forEach(function (who, i) {
      var ry = y + 3 + i * rh, on = i === m.listCur, here = who === m.who;
      if (on) { R(x + 3, ry, w - 6, rh - 2, P.rose); R(x + 3, ry, w - 6, 1, P.roseHi); }
      var img = SS.figure(G, who, 0, 0), cr = SS.figCrop ? SS.figCrop(img, who, 10) : [13, 10]; if (cr) c.drawImage(img, cr[0], cr[1], 26, 16, x + 6, ry, 26, 16);
      SS.txt(SS.personName(G, who), x + 36, ry + 5, on ? '#fff' : P.ink, 6);
      if (here) SS.check(x + w - 16, ry + 4, on ? '#fff' : '#437a47');
      SS.hit(G, x + 3, ry, w - 6, rh - 1, function () { pickWho(G, who); });
    });
  }
  // an outfit gig's banner (spec 008; the gig-v1 banner): who it's for, the likes ticking off, and Hand in
  function drawOutfitBanner(G, W) {
    if (G.styleGig.offer.challenge) { SS.drawChallengeBanner(G, W, 44); return; }   // a challenge's banner (challenges.js)
    var c = G.c, R = SS.R, txt = SS.txt, g = G.styleGig, o = g.offer, m = SS.outfitMatches(G), x = 4, y = 44, w = W - 8, h = 30;
    R(x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(x, y, w, h, P.tray); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    var forT = 'FOR ' + (g.name || (o.who && SS.VISITORS[o.who] ? SS.VISITORS[o.who].name : 'DOT')), fx = x + 10 + SS.tw(forT, 4), ask = o.ask; txt(forT, x + 6, y + 4, P.soft, 4); while (ask.length > 8 && SS.vtw(ask, 11) > x + w - 6 - fx) ask = ask.slice(0, -2).replace(/…$/, '') + '…'; SS.vt(ask, fx, y, P.ink, 11);   // who it's for, then the ask cut to fit
    var tx = x + 6; g.likes.forEach(function (k, i) { c.font = '10px "VT323", monospace'; var tw = Math.ceil(c.measureText(SS.OUTFIT_LIKES[k].label).width) + 12; R(tx, y + 15, tw, 10, m[i] ? '#e8f3dd' : P.cell); if (m[i]) SS.check(tx + 1, y + 16, '#437a47'); SS.vt(SS.OUTFIT_LIKES[k].label, tx + 9, y + 14, m[i] ? '#437a47' : P.soft, 10); tx += tw + 3; });
    R(x + w - 54, y + 14, 50, 12, P.rose); R(x + w - 54, y + 25, 50, 1, P.roseSh); txt('HAND IN', x + w - 29, y + 17, '#fff', 5, 'center');
    SS.hit(G, x + w - 56, y + 12, 54, 16, function () { SS.handInOutfit(G); });
  }
  SS.drawStyleDrag = function (G) { var m = G.menu; if (!m || !m.drag) return; var a = m.drag.at; SS.R(a.x - 15, a.y - 14, 30, 26, 'rgba(255,246,234,.9)'); icon(G.c, m.drag.it, a.x - 13, a.y - 11, G, m.who); };
  // buttons: left and right move along the cards, up and down change the tab, A puts on (or takes off), Select spins, B closes
  SS.stylePress = function (G, k) {
    var m = G.menu, list = SS.styleCards(G, m.who, m.tab);
    if (m.list) { var ppl = SS.styleWho(G); if (k === 'up') m.listCur = (m.listCur + ppl.length - 1) % ppl.length; if (k === 'down') m.listCur = (m.listCur + 1) % ppl.length; if (k === 'a') pickWho(G, ppl[m.listCur]); if (k === 'b' || k === 'start') m.list = false; return; }
    if (m.shot) { if (k === 'a' || k === 'b') m.shot = null; return; }
    if (m.favs) { outfitFavsPress(G, k); return; }
    if (m.edit) { editPress(G, k); return; }
    if (k === 'b' || k === 'start') { SS.closeStyle(G, k === 'b'); return; }
    if (k === 'select') { SS.spinStyle(G, 1); return; }
    if (k === 'up' || k === 'down') { var i = TABS.indexOf(m.tab); m.tab = TABS[(i + (k === 'down' ? 1 : TABS.length - 1)) % TABS.length]; m.cur = 0; m.page = 0; m.focus = true; return; }
    if (k === 'left') { m.focus = true; m.cur = Math.max(0, m.cur - 1); }
    if (k === 'right') { m.focus = true; m.cur = Math.min(Math.max(0, list.length - 1), m.cur + 1); }
    m.page = Math.floor(m.cur / 8);
    if (k === 'a' && list[m.cur]) { var it = list[m.cur], o = SS.outfitOf(G, m.who); if (it.piece && wearing(o, it.piece)) SS.editPiece(G, it.piece.slot); else pickCard(G, it); }   // A on a worn piece opens its colors (part C)
  };
  // buttons in the piece, paint and print trays
  //   piece: left and right try each swatch, up and down each pattern, A opens Paint parts, B or Start is Done
  //   paint: up and down pick the part, left and right move along the palette, A paints, B goes back
  //   print: left and right pick front or back, up and down the line, A types it, Select changes the letter color, B goes back
  function editPress(G, k) {
    var m = G.menu, e = m.edit, o = SS.outfitOf(G, m.who), w = o[e.slot], d = w && BYID[w.id]; if (!d) { m.edit = null; return; }
    var parts = SS.artClothParts ? SS.artClothParts(G, m.who, d) : SS.partsOf(d); m.focus = true;
    if (e.mode === 'piece') {
      if (k === 'b' || k === 'start') { m.edit = null; return; }
      if (k === 'select') { SS.spinStyle(G, 1); return; }
      if (k === 'left' || k === 'right') { e.cur = (e.cur + (k === 'right' ? 1 : d.sw.length - 1)) % d.sw.length; SS.setSwatch(G, m.who, e.slot, e.cur); }
      if (k === 'up' || k === 'down') { var cp = (w.pats && w.pats[parts[0]] || {}).p || 'plain', i = SS.PATTERNS.indexOf(cp); SS.setPattern(G, m.who, e.slot, parts[0], SS.PATTERNS[(i + (k === 'down' ? 1 : SS.PATTERNS.length - 1)) % SS.PATTERNS.length]); }
      if (k === 'a') { e.mode = 'paint'; e.part = 0; e.cur = 0; }
      return;
    }
    if (e.mode === 'paint') {
      if (k === 'b') { e.mode = 'piece'; e.cur = w.sw || 0; return; } if (k === 'start') { m.edit = null; return; }
      if (k === 'select') { SS.spinStyle(G, 1); return; }
      if (k === 'up' || k === 'down') { e.part = (e.part + (k === 'down' ? 1 : parts.length - 1)) % parts.length; e.two = false; }
      if (k === 'left' || k === 'right') e.cur = (e.cur + (k === 'right' ? 1 : SS.PAINT.length - 1)) % SS.PAINT.length;
      if (k === 'a') SS.paintPart(G, m.who, e.slot, parts[e.part], SS.PAINT[e.cur]);
      return;
    }
    if (k === 'b') { e.mode = 'piece'; return; } if (k === 'start') { m.edit = null; return; }
    if (k === 'left' || k === 'right') { e.side = e.side === 'front' ? 'back' : 'front'; m.face = e.side === 'back' ? 2 : 0; }
    if (k === 'up' || k === 'down') e.line = 1 - e.line;
    if (k === 'select') { var pr = SS.printOf(o), ci = PRINT_INKS.indexOf(pr ? pr.col : ''); SS.setPrintColor(G, m.who, PRINT_INKS[(ci + 1) % PRINT_INKS.length]); }
    if (k === 'a') typeLine(G, e.line);
  }
})();
