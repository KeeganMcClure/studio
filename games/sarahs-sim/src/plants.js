// Sarah's Sim: plants and how they grow (spec 005, parts B and C; mockups/yard-v1 frames 2 and 3).
// A plant is a small piece that sits on a garden spot: a bed, a planter, a pot or a greenhouse table (the hosts carry
// `garden` and their spots). Each plant row below is one plant (spec 005, Plant data), so a new plant is a new row.
// Its state lives on the placed piece: g (growth so far, ms), w (water, 0 to 1), at (the real time it was last brought
// up to date), t0 (when it was planted). Growing counts real time while she's away; water only runs down while the game is
// open (about an hour from full to empty); an empty plant droops and stops growing until she waters it. Nothing dies.
(function () {
  var C = SS.CATALOG, P = SS.P, INK = 'rgba(59,36,48,.85)';
  var DAY = SS.DAY_MS = 864e5, WATER_MS = SS.WATER_MS = 60 * 60e3;   // an hour of play from full to empty (gentler, Job 2; was 20 minutes)
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function E(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.5, rx), Math.max(.5, ry), 0, 0, 7); c.fill(); }

  // ---------- the seasons (spec 005, part B: the real date, northern hemisphere) ----------
  SS.gardenSeason = function (d) {
    d = d || SS.now(); var m = d.getMonth() + 1, day = d.getDate(), md = m * 100 + day;
    if (md >= 320 && md <= 620) return 'spring';
    if (md >= 621 && md <= 921) return 'summer';
    if (md >= 922 && md <= 1220) return 'fall';
    return 'winter';
  };
  var BACK = { spring: 'MARCH', summer: 'JUNE', fall: 'SEPTEMBER', winter: 'DECEMBER' };

  // ---------- the plants: the bible's starter list (Garden, Claude default) ----------
  // kind: veggie / herb / green / flower / shrub / vine / houseplant. seasons: when it goes in outdoors ('all': the greenhouse and
  // indoor list, any time). harvest: the pantry item a pick adds. regrow: picks grow back from Sprout. vase: a cut flower's
  // vase. pot: it's sold potted (the Pots tab). col: its main color (bloom, fruit), leaf: its leaves.
  var PLANTS = SS.PLANTS = [
    { id: 'tulips', name: 'Tulips', kind: 'flower', seasons: ['spring'], days: 4, vase: true, price: 15, col: '#e46f8b', leaf: '#6aa361', look: 'tulip' },
    { id: 'daffodils', name: 'Daffodils', kind: 'flower', seasons: ['spring'], days: 4, vase: true, price: 15, col: '#f7d24a', leaf: '#6aa361', look: 'daffodil' },
    { id: 'peas', name: 'Peas', kind: 'veggie', seasons: ['spring'], days: 4, harvest: 'peas', price: 10, col: '#8fd08c', leaf: '#5f9a54', look: 'peas' },
    { id: 'lettuce', name: 'Lettuce', kind: 'green', seasons: ['spring'], days: 2, harvest: 'lettuce', regrow: true, price: 5, col: '#a8d77c', leaf: '#7bb85a', look: 'rosette' },
    { id: 'strawberries', name: 'Strawberries', kind: 'veggie', seasons: ['spring'], days: 5, harvest: 'strawberries', price: 15, col: '#e2453c', leaf: '#5f9a54', look: 'berries' },
    { id: 'sunflowers', name: 'Sunflowers', kind: 'flower', seasons: ['summer'], days: 5, vase: true, price: 15, col: '#f7c22e', leaf: '#5f9a54', look: 'sunflower' },
    { id: 'roses', name: 'Roses', kind: 'shrub', seasons: ['summer'], days: 7, vase: true, price: 20, col: '#d2363c', leaf: '#4f8a5c', look: 'rose' },
    { id: 'tomatoes', name: 'Tomatoes', kind: 'veggie', seasons: ['summer'], days: 4, harvest: 'tomatoes', price: 10, col: '#e2453c', leaf: '#5f9a54', look: 'vine-fruit' },
    { id: 'peppers', name: 'Peppers', kind: 'veggie', seasons: ['summer'], days: 4, harvest: 'peppers', price: 10, col: '#d2363c', leaf: '#5f9a54', look: 'pepper' },
    { id: 'zucchini', name: 'Zucchini', kind: 'veggie', seasons: ['summer'], days: 4, harvest: 'zucchini', price: 10, col: '#3d7a3a', leaf: '#6aa361', look: 'squash' },
    { id: 'basil', name: 'Basil', kind: 'herb', seasons: ['summer', 'all'], days: 2, harvest: 'basil', regrow: true, price: 5, col: '#6cc35a', leaf: '#4f9a44', look: 'herb' },
    { id: 'mums', name: 'Mums', kind: 'flower', seasons: ['fall'], days: 4, vase: true, price: 15, col: '#e88a3a', leaf: '#4f8a5c', look: 'mum' },
    { id: 'pumpkins', name: 'Pumpkins', kind: 'veggie', seasons: ['fall'], days: 5, harvest: 'pumpkin', price: 15, col: '#e8862e', leaf: '#5f9a54', look: 'pumpkin' },
    { id: 'kale', name: 'Kale', kind: 'green', seasons: ['fall'], days: 2, harvest: 'kale', regrow: true, price: 5, col: '#3d6b4c', leaf: '#2f5a40', look: 'kale' },
    { id: 'onions', name: 'Onions', kind: 'veggie', seasons: ['fall'], days: 3, harvest: 'onions', price: 10, col: '#c9a0c8', leaf: '#7bb85a', look: 'onion' },
    { id: 'holly', name: 'Holly', kind: 'shrub', seasons: ['winter'], days: 7, pot: true, price: 20, col: '#d2363c', leaf: '#2f6b45', look: 'holly' },
    { id: 'poinsettia', name: 'Poinsettia', kind: 'flower', seasons: ['winter'], days: 5, pot: true, vase: true, price: 15, col: '#d2363c', leaf: '#2f6b45', look: 'poinsettia' },
    { id: 'winter-greens', name: 'Winter greens', kind: 'green', seasons: ['winter'], days: 2, harvest: 'greens', regrow: true, price: 5, col: '#5f9a54', leaf: '#3d6b4c', look: 'rosette' },
    { id: 'potted-pine', name: 'Potted pine', kind: 'shrub', seasons: ['winter'], days: 7, pot: true, price: 20, col: '#2f6b45', leaf: '#2f6b45', look: 'pine' },
    { id: 'mint', name: 'Mint', kind: 'herb', seasons: ['all'], days: 2, pot: true, harvest: 'mint', regrow: true, price: 5, col: '#7fd08a', leaf: '#4f9a5c', look: 'herb' },
    { id: 'rosemary', name: 'Rosemary', kind: 'herb', seasons: ['all'], days: 2, pot: true, harvest: 'rosemary', regrow: true, price: 5, col: '#6a9a7a', leaf: '#4a7a5a', look: 'rosemary' },
    { id: 'greens', name: 'Salad greens', kind: 'green', seasons: ['all'], days: 1, pot: true, harvest: 'greens', regrow: true, price: 5, col: '#a8d77c', leaf: '#7bb85a', look: 'rosette' },
    { id: 'monstera', name: 'Monstera', kind: 'houseplant', seasons: ['all'], days: 7, pot: true, price: 20, col: '#3d7a3a', leaf: '#3d7a3a', look: 'monstera' },
    { id: 'pothos', name: 'Pothos', kind: 'houseplant', seasons: ['all'], days: 5, pot: true, price: 15, col: '#8fbf5a', leaf: '#5f9a44', look: 'pothos' },
    { id: 'snake-plant', name: 'Snake plant', kind: 'houseplant', seasons: ['all'], days: 7, pot: true, price: 15, col: '#4f7a4a', leaf: '#4f7a4a', look: 'snake' },
    { id: 'succulents', name: 'Succulents', kind: 'houseplant', seasons: ['all'], days: 5, pot: true, price: 10, col: '#9cc1b6', leaf: '#7fa7a0', look: 'succulent' },
    { id: 'mushroom', name: 'Red mushroom planter', card: 'RED MUSHROOMS', kind: 'houseplant', seasons: ['all'], days: 5, pot: true, price: 15, col: '#d2363c', leaf: '#6aa361', look: 'mushroom' }
  ];
  var BYID = {}; PLANTS.forEach(function (q) { BYID[q.id] = q; });
  SS.plantRow = function (p) { var d = p && SS.DEF[p.id]; return d && d.plant ? BYID[d.plant] : null; };

  // ---------- state ----------
  SS.plantFull = function (row) { return row.days * DAY; };
  SS.plantStage = function (p) { var row = SS.plantRow(p); if (!row) return 0; var g = p.g || 0, D = SS.plantFull(row); return g >= D ? 3 : g >= D * 2 / 3 ? 2 : g >= D / 3 ? 1 : 0; };
  SS.STAGES = ['SEED', 'SPROUT', 'GROWING', 'READY'];
  // sheltered: indoors or in the greenhouse; outdoors, a plant not of winter rests under the snow in winter (part B, Seasons)
  function hostOf(W, p) { return p.host ? W.byUid[p.host] : null; }
  SS.plantSheltered = function (W, p) {
    var h = hostOf(W, p); if (!h) return false;
    if (SS.DEF[h.id].greenhouse) return true;
    var f = W.floorOf(h); return !!W.room(f || 0, h.x, h.y);
  };
  // a garden piece under cover: the greenhouse itself, or one standing in a room (it gets no snow cap in winter)
  SS.shelteredPiece = function (W, p) {
    var d = SS.DEF[p.id]; if (!d || d.greenhouse) return true;
    if (p.host) { var h = hostOf(W, p); return h ? SS.shelteredPiece(W, h) : false; }
    return !!W.room(W.floorOf(p) || 0, p.x, p.y);
  };
  SS.plantResting = function (W, p) {
    var row = SS.plantRow(p); if (!row || SS.plantSheltered(W, p)) return false;
    return SS.gardenSeason() === 'winter' && row.seasons.indexOf('winter') < 0;
  };
  // resting and drawn under snow: the snow goes on March 1 with the rest of it (spec 019, part A), the rest lasts until spring
  SS.plantSnowed = function (W, p) { return SS.plantResting(W, p) && SS.outSeason() === 'winter'; };
  SS.plantKey = function (p) { var W = SS.G && SS.G.W; return SS.plantStage(p) + (p.w !== undefined && p.w <= 0 ? 'd' : '') + (W && SS.plantSnowed(W, p) ? 's' : ''); };
  // can this plant go in now? Outdoors: its own season (or the all-year list outside winter); sheltered: the all-year list
  // and its season. Sandbox: anything, any time (part B, Sandbox)
  SS.plantInSeason = function (row, sheltered) {
    var s = SS.gardenSeason();
    if (row.seasons.indexOf(s) >= 0) return true;
    if (row.seasons.indexOf('all') >= 0) return sheltered || s !== 'winter';
    return false;
  };

  // ---------- the piece defs ----------
  function packet(c, x, y, row) { // a seed packet for its card (mockups/yard-v1): paper, a drawing of the plant, a band
    R(c, x - 6, y - 16, 12, 16, '#3b2430'); R(c, x - 5, y - 15, 10, 14, '#fff6ea'); R(c, x - 5, y - 15, 10, 3, row.col);
    R(c, x - 1, y - 9, 2, 6, row.leaf); R(c, x - 3, y - 11, 6, 3, row.col); R(c, x - 2, y - 7, 2, 1, row.leaf);
    R(c, x - 5, y - 3, 10, 1, '#e6d3b0');
  }
  function soil(c, x, y) { E(c, x, y + 1, 5, 2, '#5e3b25'); E(c, x, y, 4, 1.6, '#7a5136'); }
  function leaf(c, x, y, dx, dy, col, w) { c.strokeStyle = col; c.lineWidth = w || 2; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dx * .3, y + dy * .9, x + dx, y + dy); c.stroke(); c.lineWidth = 1; }
  // the plant at a stage: 0 seed, 1 sprout, 2 growing, 3 ready. droop leans it and pales it; snow caps it
  function drawPlant(c, x, y, row, st, droop, snow) {
    var L = row.leaf, Ld = StudioIso.ramp(L)[2], K = row.col, lean = droop ? 2 : 0;
    if (droop) { L = '#a6b26a'; Ld = '#7f8a4a'; }
    if (st === 0) { // a little mound with a marker stick that has a drawing of the plant
      E(c, x, y, 5, 2.2, '#6b452d'); E(c, x - 1, y - 1, 3, 1.2, '#8a5d3e');
      R(c, x + 3, y - 10, 1, 9, '#c9a27a'); R(c, x + 1, y - 13, 6, 5, '#fff6ea'); R(c, x + 2, y - 12, 4, 3, K); R(c, x + 3, y - 11, 2, 1, row.leaf);
    } else if (st === 1) { // two small leaves
      soil(c, x, y); R(c, x, y - 4, 1, 4, L); leaf(c, x, y - 3, -3 + lean, -2 + lean, L); leaf(c, x + 1, y - 3, 3 + lean, -3 + lean, Ld);
    } else if (st === 2) { // a leafy clump, no flowers or fruit yet
      soil(c, x, y);
      var h = row.kind === 'shrub' || row.look === 'sunflower' ? 14 : row.kind === 'houseplant' ? 12 : 9;
      R(c, x + lean / 2, y - h, 1, h, Ld);
      for (var i = 0; i < 4; i++) leaf(c, x + lean / 2, y - h + i * h / 4 + 1, (i % 2 ? 4 : -4) + lean, -2 + lean, i % 2 ? L : Ld);
      E(c, x + lean, y - h, 2, 1.5, L);
    } else readyArt(c, x + lean, y, row, L, Ld, K, droop);
    if (snow) { E(c, x, y - (st >= 2 ? 6 : 1), st >= 2 ? 6 : 5, st >= 2 ? 3 : 2, '#f4f1fb'); R(c, x - 3, y - (st >= 2 ? 8 : 3), 4, 1, '#ffffff'); }
  }
  function readyArt(c, x, y, row, L, Ld, K, droop) {
    var k = StudioIso.ramp(K), lo = row.look;
    soil(c, x, y);
    var stem = function (h, col) { R(c, x, y - h, 1, h, col || Ld); };
    if (lo === 'tulip' || lo === 'daffodil') {
      [-3, 0, 3].forEach(function (o, i) { var h = 11 + (i % 2) * 2; R(c, x + o, y - h, 1, h, Ld); leaf(c, x + o, y - 2, o < 0 ? -3 : 3, -4, L);
        if (lo === 'tulip') { R(c, x + o - 1, y - h - 3, 3, 3, k[1]); R(c, x + o - 1, y - h - 4, 1, 1, k[1]); R(c, x + o + 1, y - h - 4, 1, 1, k[1]); R(c, x + o, y - h - 3, 1, 1, k[0]); }
        else { R(c, x + o - 2, y - h - 2, 5, 2, '#fff3a8'); R(c, x + o - 1, y - h - 3, 3, 3, K); R(c, x + o, y - h - 2, 1, 1, '#e8a32e'); } });
    } else if (lo === 'sunflower') {
      stem(24); [6, 12, 17].forEach(function (h, i) { leaf(c, x, y - h, i % 2 ? 5 : -5, -2, L, 3); });
      for (var a = 0; a < 10; a++) { var an = a / 10 * Math.PI * 2; R(c, x + Math.cos(an) * 4 - 1, y - 28 + Math.sin(an) * 4 - 1, 2, 2, a % 2 ? K : k[0]); }
      E(c, x, y - 28, 2.5, 2.5, '#6b452d'); R(c, x - 1, y - 29, 1, 1, '#93664a');
    } else if (lo === 'rose' || lo === 'holly') {
      E(c, x, y - 8, 7, 6, Ld); E(c, x - 2, y - 10, 5, 4, L); E(c, x + 3, y - 7, 4, 3, L);
      var dots = lo === 'rose' ? [[-4, -11], [2, -13], [4, -6], [-2, -6], [0, -9]] : [[-3, -9], [-2, -8], [3, -11], [4, -10], [1, -5]];
      dots.forEach(function (q, i) { if (lo === 'rose') { R(c, x + q[0] - 1, y + q[1] - 1, 3, 3, k[1]); R(c, x + q[0], y + q[1] - 1, 1, 1, k[0]); } else R(c, x + q[0], y + q[1], 2, 2, i % 2 ? K : k[0]); });
    } else if (lo === 'vine-fruit' || lo === 'peas') {
      R(c, x + 4, y - 20, 1, 20, '#c9a27a'); R(c, x - 4, y - 20, 1, 20, '#c9a27a'); R(c, x - 4, y - 14, 9, 1, '#c9a27a');
      for (var j = 0; j < 6; j++) leaf(c, x + (j % 2 ? 3 : -3), y - 3 - j * 3, j % 2 ? 3 : -3, -1, j % 3 ? L : Ld);
      var fr = [[-2, -8], [2, -12], [-1, -16], [3, -6]];
      fr.forEach(function (q) { if (lo === 'peas') { R(c, x + q[0], y + q[1], 1, 4, K); R(c, x + q[0] + 1, y + q[1] + 1, 1, 2, '#6aa361'); } else { E(c, x + q[0], y + q[1], 2, 2, K); R(c, x + q[0] - 1, y + q[1] - 1, 1, 1, k[0]); R(c, x + q[0], y + q[1] - 2, 1, 1, Ld); } });
    } else if (lo === 'pepper') {
      E(c, x, y - 7, 6, 5, Ld); E(c, x - 1, y - 9, 4, 3, L);
      [[-3, -5], [3, -6], [0, -3]].forEach(function (q, i) { var col = i === 1 ? '#f7c22e' : K; R(c, x + q[0] - 1, y + q[1] - 1, 3, 4, col); R(c, x + q[0], y + q[1] - 2, 1, 1, Ld); });
    } else if (lo === 'squash' || lo === 'pumpkin') {
      E(c, x - 2, y - 5, 6, 3.5, L); E(c, x + 3, y - 4, 4, 3, Ld); leaf(c, x, y - 3, -5, -4, Ld, 2);
      if (lo === 'pumpkin') { E(c, x + 1, y - 2, 5, 3.5, K); E(c, x + 1, y - 2, 2, 3.5, k[0]); R(c, x + 1, y - 7, 1, 2, '#6b452d'); }
      else { c.save(); c.translate(x + 2, y - 2); c.rotate(-.35); E(c, 0, 0, 5, 1.8, K); R(c, -3, -1, 3, 1, '#5f9a54'); c.restore(); }
    } else if (lo === 'berries') {
      E(c, x, y - 3, 6, 3, Ld); E(c, x - 2, y - 4, 4, 2, L);
      [[-4, -1], [1, -2], [4, 0]].forEach(function (q) { R(c, x + q[0], y + q[1], 2, 2, K); R(c, x + q[0], y + q[1], 1, 1, '#ffd2c0'); });
    } else if (lo === 'rosette' || lo === 'kale') {
      for (var r2 = 0; r2 < 7; r2++) { var an2 = r2 / 7 * Math.PI * 2; E(c, x + Math.cos(an2) * 3.5, y - 4 + Math.sin(an2) * 1.6, 3, 2.2, r2 % 2 ? K : L); }
      E(c, x, y - 5, 2.5, 2, lo === 'kale' ? Ld : '#d4ef9e');
      if (lo === 'kale') for (var r3 = 0; r3 < 5; r3++) R(c, x - 4 + r3 * 2, y - 7 + (r3 % 2), 1, 1, '#5c8a6a');
    } else if (lo === 'onion') {
      [-3, -1, 1, 3].forEach(function (o, i) { R(c, x + o, y - 10 - (i % 2) * 2, 1, 10 + (i % 2) * 2, L); });
      E(c, x, y - 1, 3, 2, K); R(c, x - 1, y - 2, 1, 1, '#ead6ea');
    } else if (lo === 'mum') {
      E(c, x, y - 5, 6, 3, Ld);
      for (var m = 0; m < 6; m++) { var px = x - 4 + (m % 3) * 4, py = y - 9 + Math.floor(m / 3) * 3; E(c, px, py, 2, 1.8, K); R(c, px, py - 1, 1, 1, k[0]); }
    } else if (lo === 'herb' || lo === 'rosemary') {
      for (var hb = 0; hb < 5; hb++) { var hx = x - 4 + hb * 2; R(c, hx, y - 8 - (hb % 2) * 2, 1, 8 + (hb % 2) * 2, Ld); if (lo === 'herb') { E(c, hx, y - 9 - (hb % 2) * 2, 2, 1.5, K); E(c, hx + 1, y - 5, 1.5, 1, L); } else for (var n = 0; n < 4; n++) R(c, hx + (n % 2 ? 1 : -1), y - 3 - n * 2, 1, 1, K); }
    } else if (lo === 'poinsettia') {
      E(c, x, y - 4, 6, 3, Ld);
      for (var pp = 0; pp < 6; pp++) { var an3 = pp / 6 * Math.PI * 2; leaf(c, x, y - 7, Math.cos(an3) * 5, Math.sin(an3) * 2.5, pp % 2 ? K : k[0], 2); }
      R(c, x - 1, y - 8, 2, 2, '#f7d24a');
    } else if (lo === 'pine') {
      R(c, x, y - 4, 1, 4, '#6b452d');
      [[0, 7, 6], [3, 5, 4], [6, 3, 3]].forEach(function (q) { c.fillStyle = q[0] ? L : Ld; c.beginPath(); c.moveTo(x - q[1] + .5, y - 4 - q[0]); c.lineTo(x + .5, y - 10 - q[0] - q[2]); c.lineTo(x + q[1] + .5, y - 4 - q[0]); c.closePath(); c.fill(); });
      R(c, x, y - 21, 1, 1, '#f7d24a');
    } else if (lo === 'monstera') {
      [[-5, -12], [4, -14], [0, -18], [-6, -6], [6, -7]].forEach(function (q, i) { R(c, x + q[0] / 2, y + q[1] / 2, 1, -q[1] / 2, Ld); E(c, x + q[0], y + q[1], 4, 2.6, i % 2 ? L : Ld); R(c, x + q[0] - 1, y + q[1], 1, 1, '#a8d77c'); R(c, x + q[0] + 2, y + q[1] - 1, 1, 1, '#a8d77c'); });
    } else if (lo === 'pothos') {
      E(c, x, y - 5, 5, 3, L); for (var v = 0; v < 6; v++) E(c, x + (v % 2 ? 4 : -4), y - 3 + v * 1.5, 2, 1.3, v % 2 ? K : Ld);
    } else if (lo === 'snake') {
      [[-3, 12], [-1, 16], [1, 14], [3, 10]].forEach(function (q, i) { R(c, x + q[0], y - q[1], 2, q[1], i % 2 ? L : Ld); R(c, x + q[0], y - q[1], 1, q[1], '#c9d88a'); });
    } else if (lo === 'succulent') {
      [[-3, -2], [3, -2], [0, -4]].forEach(function (q) { for (var s2 = 0; s2 < 5; s2++) { var an4 = s2 / 5 * Math.PI * 2; E(c, x + q[0] + Math.cos(an4) * 1.6, y + q[1] + Math.sin(an4) * .8, 1.3, 1, s2 % 2 ? K : '#c7dfd6'); } });
    } else if (lo === 'mushroom') {
      R(c, x - 1, y - 7, 3, 6, '#fff1e2'); E(c, x, y - 8, 5, 3, K); R(c, x - 3, y - 9, 1, 1, '#fff'); R(c, x + 2, y - 10, 1, 1, '#fff'); R(c, x, y - 9, 1, 1, '#fff');
      E(c, x + 5, y - 3, 2, 1.2, K); R(c, x + 5, y - 2, 1, 2, '#fff1e2');
    } else { E(c, x, y - 7, 5, 4, L); }
    if (droop) R(c, x - 3, y - 2, 7, 1, 'rgba(120,100,60,.35)');
  }
  SS.drawPlantAt = drawPlant;
  PLANTS.forEach(function (row) {
    var d = { id: 'plant-' + row.id, name: row.name, tab: row.pot ? 'ypots' : 'yseeds', yard: 'any', w: 1, d: 1, kind: 'small', h: 30, price: row.price, plant: row.id,
      parts: [], swatches: [{}], spots: [],
      draw: function (M) {
        var inst = M.inst;
        M.spr(.5, .5, 0, function (c, x, y) {
          if (!inst || inst.g === undefined) { // the card: a seed packet, or the plant in its pot (the Pots tab)
            if (row.pot) { R(c, x - 4, y - 5, 8, 5, '#c96f45'); R(c, x - 5, y - 6, 10, 2, '#d98a5c'); drawPlant(c, x, y - 6, row, 3, false, false); }
            else packet(c, x, y, row);
            return;
          }
          var W = SS.G && SS.G.W;
          drawPlant(c, x, y, row, SS.plantStage(inst), inst.w !== undefined && inst.w <= 0, !!(W && SS.plantSnowed(W, inst)));
        }, [.3, 30]);
      } };
    C.push(d); SS.DEF[d.id] = d;
  });

  // a vase of a cut flower (part B, Harvest and cutting): a small decor piece for indoors, kept in her storage
  PLANTS.filter(function (r) { return r.vase; }).forEach(function (row) {
    var d = { id: 'vase-' + row.id, name: 'Vase of ' + row.name.toLowerCase(), tab: 'decor', w: 1, d: 1, kind: 'small', h: 22, price: 0, craft: true,
      parts: [['vase', 'metal']], swatches: [{ vase: '#bfe3ef' }, { vase: '#fff1e2' }, { vase: '#e46f8b' }, { vase: '#7fa7a0' }],
      draw: function (M) {
        M.eshadow(.5, .55, 4);
        M.spr(.5, .5, 0, function (c, x, y) {
          var V = M.ramp('vase'), k = StudioIso.ramp(row.col);
          R(c, x - 3, y - 8, 6, 8, V[1]); R(c, x - 3, y - 8, 2, 8, V[0]); R(c, x - 2, y - 10, 4, 2, V[2]); R(c, x - 3, y - 1, 6, 1, V[2]);
          c.strokeStyle = INK; c.strokeRect(x - 3.5, y - 8.5, 7, 8);
          [[-4, -18], [0, -21], [4, -17], [-2, -15], [2, -14]].forEach(function (q, i) {
            R(c, x + q[0] / 3, y - 10 + q[1] / 3 + 7, 1, -q[1] / 3 - 4, row.leaf);
            if (row.look === 'sunflower') { E(c, x + q[0], y + q[1] + 6, 2.5, 2.5, row.col); R(c, x + q[0] - 1, y + q[1] + 5, 2, 2, '#6b452d'); }
            else { R(c, x + q[0] - 1, y + q[1] + 5, 3, 3, i % 2 ? k[1] : k[0]); }
          });
        }, [.2, 22]);
      } };
    C.push(d); SS.DEF[d.id] = d;
  });

  // ---------- planting, growing, watering, picking ----------
  SS.isGardenHost = function (d) { return !!(d && d.garden); };
  // a new plant goes in: Life starts it as a seed with full water; Sandbox puts it in Ready (part B, Sandbox)
  SS.plantPlaced = function (G, p) {
    var row = SS.plantRow(p); if (!row) return;
    var now = SS.now().getTime();
    p.t0 = now; p.at = now; p.w = 1; p.g = G.mode === 'sandbox' ? SS.plantFull(row) : 0;
    SS.forgetSprite(p.uid);
    gardenMoment(G, 'seed', p); if (SS.moodDid) SS.moodDid(G, 'sarah', 'garden');   // PROUD (spec 006 part C)
    SS.gardenCheck(G);
  };
  function gardenMoment(G, id, p) {
    if (!SS.moment || G.gig) return;
    var W = G.W, h = p && hostOf(W, p), foc = h ? { f: W.floorOf(h) || 0, x: h.x + .5, y: h.y + .5 } : null;
    SS.moment(G, id, foc);
  }
  // bring one plant up to now: growing counts real time unless it's thirsty or resting; water runs down only while she's
  // here (a gap of over a minute is time away). The clock jumping back never shrinks a plant (part B, Saves)
  function bringUp(G, p, now) {
    var row = SS.plantRow(p); if (!row || p.g === undefined) return false;
    var before = SS.plantStage(p), dt = now - (p.at || now); p.at = now;
    if (dt <= 0 || G.mode !== 'life') return false;
    var here = dt < 60e3, resting = SS.plantResting(G.W, p);
    if (p.w > 0 && !resting) p.g = Math.min(SS.plantFull(row), (p.g || 0) + dt);
    if (here && !resting && p.w > 0) { p.w = Math.max(0, p.w - dt / WATER_MS); if (p.w <= 0) SS.forgetSprite(p.uid); }
    var after = SS.plantStage(p);
    if (after !== before) SS.forgetSprite(p.uid);
    return after !== before ? after : false;
  }
  // once a second (game.js): every plant in this home, the moments, the season's first open with snow, and rain
  SS.gardenTick = function (G) {
    if (!G.W || G.gig || G.away && false) return;
    var now = SS.now().getTime(), W = G.W, changed = false;
    W.pieces.forEach(function (p) {
      if (!SS.DEF[p.id] || !SS.DEF[p.id].plant) return;
      var w0 = p.w > 0, st = bringUp(G, p, now);
      if (st !== false) { changed = true; grew(G, p, st); }
      if (w0 !== (p.w > 0)) changed = true;
    });
    SS.gardenCheck(G);
    if (changed) G.changed(true, true);
  };
  function grew(G, p, st) {
    var row = SS.plantRow(p);
    if (st >= 1) gardenMoment(G, 'sprout', p);
    if (st === 3) {
      var seen = G.save.grown || (G.save.grown = {});
      row.seasons.forEach(function (s) { if (s !== 'all') seen[s] = 1; });
      if (row.kind === 'flower') gardenMoment(G, 'bloom', p);
      if (row.kind === 'houseplant' && SS.plantSheltered(G.W, p)) gardenMoment(G, 'houseplant', p);
      if (row.id === 'pumpkins' && SS.gardenSeason() === 'fall') gardenMoment(G, 'pumpkin', p);
    }
  }
  // the moments that look at the whole garden (part C)
  SS.gardenCheck = function (G) {
    if (!G.W || G.gig) return;
    var W = G.W;
    W.pieces.forEach(function (p) { if (SS.DEF[p.id] && SS.DEF[p.id].plant && SS.plantStage(p) === 3) grewSeen(G, p); });
    if (W.pieces.some(function (p) { return p.id === 'greenhouse'; })) gardenMoment(G, 'greenhouse');
    var beds = W.pieces.filter(function (p) { var d = SS.DEF[p.id]; return d && d.garden; });
    if (SS.outSeason() === 'winter' && beds.some(function (b) { return SS.DEF[b.id].yard === 'out' && !W.room(0, b.x, b.y); })) gardenMoment(G, 'snow-beds');
    beds.forEach(function (b) {
      var d = SS.DEF[b.id]; if (d.spots.length < 2) return;
      var kids = W.stacked(b).filter(function (q) { return SS.DEF[q.id].plant && SS.plantStage(q) === 3; });
      if (kids.length >= d.spots.length) gardenMoment(G, 'bed-full', b);
    });
    var seen = G.save.grown || {};
    if (seen.spring && seen.summer && seen.fall && seen.winter) gardenMoment(G, 'four-seasons');
  };
  function grewSeen(G, p) { var row = SS.plantRow(p), seen = G.save.grown || (G.save.grown = {}); row.seasons.forEach(function (s) { if (s !== 'all') seen[s] = 1; }); }
  SS.waterPlant = function (G, p) {
    if (G.mode !== 'life') { G.toast('NO WATER NEEDED IN SANDBOX', 1200); return; }
    bringUp(G, p, SS.now().getTime());
    var was = p.w; p.w = 1; SS.forgetSprite(p.uid); SS.snd.fx('water');
    G.toast(was <= 0 ? 'PERKED RIGHT UP' : 'WATERED', 900); if (SS.moodDid) SS.moodDid(G, 'sarah', 'garden');
    G.changed(true, true);
  };
  SS.waterAll = function (G, outdoorsOnly) {
    var n = 0, now = SS.now().getTime();
    G.W.pieces.forEach(function (p) { if (!SS.DEF[p.id] || !SS.DEF[p.id].plant) return; if (outdoorsOnly && SS.plantSheltered(G.W, p)) return; bringUp(G, p, now); p.w = 1; SS.forgetSprite(p.uid); n++; });
    if (n) G.changed(true, true);
    return n;
  };
  // the pantry (part B): what she's picked, which the Cooking screen reads (cooking.js: SS.pantryHas)
  var VEG = { 'Peppers and onion': ['peppers', 'onions'], 'Shallots': ['onions'], 'Broccolini': ['kale'], 'Onion': ['onions'] };   // Onion: the Dec 6 dishes
  SS.pantryHas = function (name) {
    var G = SS.G, pan = G && G.save && G.save.pantry; if (!pan) return false;
    var ids = VEG[name] || [String(name).toLowerCase()];
    return ids.some(function (k) { return (pan[k] || 0) > 0; });
  };
  SS.pickPlant = function (G, p) {
    var row = SS.plantRow(p); if (!row || SS.plantStage(p) !== 3 || !row.harvest) return false;
    G.snapshot();
    var pan = G.save.pantry || (G.save.pantry = {}); pan[row.harvest] = (pan[row.harvest] || 0) + 1;
    if (row.regrow) { p.g = SS.plantFull(row) / 3; p.at = SS.now().getTime(); SS.forgetSprite(p.uid); }   // herbs and greens grow back from Sprout
    else { G.W.remove(p); SS.forgetSprite(p.uid); }
    gardenMoment(G, 'harvest', p); if (SS.moodDid) SS.moodDid(G, 'sarah', 'garden');
    G.deselect(); G.changed(true);
    G.toast('PICKED ' + row.name.toUpperCase(), 1500, row.regrow ? 'It grows back. It\'s in the pantry for cooking.' : 'It\'s in the pantry for cooking.');
    return true;
  };
  SS.cutFlower = function (G, p) {
    var row = SS.plantRow(p); if (!row || !row.vase || SS.plantStage(p) !== 3) return false;
    G.snapshot();
    G.save.stored.push({ id: 'vase-' + row.id, sw: 0 });
    if (G.save.made.indexOf('vase-' + row.id) < 0) G.save.made.push('vase-' + row.id);
    G.W.remove(p); SS.forgetSprite(p.uid);
    G.deselect(); G.changed(true);
    G.toast('A VASE OF ' + row.name.toUpperCase(), 1800, 'It\'s in Storage, ready to put anywhere indoors.');
    return true;
  };
  // Sandbox: pick the stage straight from the chips (part B, Sandbox)
  SS.setPlantStage = function (G, p, st) {
    var row = SS.plantRow(p); if (!row) return;
    G.snapshot(); p.g = st === 3 ? SS.plantFull(row) : SS.plantFull(row) * st / 3 + 1; p.at = SS.now().getTime(); p.w = 1;
    SS.forgetSprite(p.uid); if (st === 3) grew(G, p, 3); else if (st >= 1) grew(G, p, st);
    G.changed(true, true);
  };

  // rain in spring and summer, sometimes, when she opens the game: every outdoor plant fills (part B, Water)
  SS.gardenRain = function (G) {
    if (G.mode !== 'life' || G.gig) return false;
    var d = SS.now(), s = SS.gardenSeason(d), day = d.toDateString();
    if ((s !== 'spring' && s !== 'summer') || G.save.rainDay === day) return false;
    G.save.rainDay = day;
    var h = 0; for (var i = 0; i < day.length; i++) h = (h * 31 + day.charCodeAt(i)) % 997;
    if (h % 3) return false;   // about one day in three
    SS.waterAll(G, true);
    G.rain = { t0: performance.now(), until: performance.now() + 6000 };
    return true;
  };
  SS.drawRain = function (G, c, W0, H, now) {
    var r = G.rain; if (!r) return; if (now > r.until) { G.rain = null; return; }
    var k = Math.min(1, (r.until - now) / 1200);
    for (var i = 0; i < 40; i++) { var x = (i * 47 + now / 9 * (1 + i % 3)) % W0, y = (i * 71 + now / 4 * (1 + i % 2)) % H; c.fillStyle = 'rgba(190,220,245,' + (.5 * k).toFixed(2) + ')'; c.fillRect(x, y, 1, 4); }
  };

  // a seed or pot card (mockups/yard-v1): the packet, the name, its price and how many days it takes
  // an all-year plant in winter: only under glass or in a pot (SS.plantInSeason), so its card says so (minigames Job 2)
  SS.needsShelter = function (d) { var row = d && d.plant && BYID[d.plant]; return !!(row && !row.pot && SS.gardenSeason() === 'winter' && row.seasons.indexOf('all') >= 0 && row.seasons.indexOf('winter') < 0); };
  SS.drawPlantCard = function (G, it, sx, sy, tag) {
    var c = G.c, row = BYID[it.def.plant], R2 = SS.R;
    if (row.pot) { R2(sx + 4, sy + 16, 9, 6, '#c96f45'); R2(sx + 3, sy + 15, 11, 2, '#d98a5c'); drawPlant(c, sx + 8, sy + 15, row, 3, false, false); }
    else packet(c, sx + 9, sy + 23, row);
    SS.txt(row.card || row.name.toUpperCase(), sx + 18, sy + 4, P.ink, 4, null, true);
    if (it.shelter) SS.txt(it.shelter, sx + 18, sy + 12, '#4f7a8a', 4, null, true);   // in place of the price (minigames Job 2)
    else if (tag) { R2(sx + 18, sy + 11, 5, 5, '#e7bb4f'); R2(sx + 19, sy + 12, 3, 3, '#ffd56b'); SS.txt(tag.text, sx + 25, sy + 12, P.ink, 4); }
    SS.txt(row.days + (row.days === 1 ? ' DAY' : ' DAYS'), sx + 18, sy + 19, P.soft, 4);
  };

  // ---------- the tray for a picked plant (mockups/yard-v1, frame 2) ----------
  function fmtDate(ms) { var d = new Date(ms), M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return M[d.getMonth()] + ' ' + d.getDate(); }
  SS.plantStatus = function (G, p) {
    var row = SS.plantRow(p), st = SS.plantStage(p), W = G.W;
    var left = Math.max(0, SS.plantFull(row) - (p.g || 0)), days = Math.ceil(left / DAY), hrs = Math.ceil(left / 36e5);
    var when = st === 3 ? 'ready now' : left < DAY ? 'ready in ' + hrs + (hrs === 1 ? ' hour' : ' hours') : 'ready in ' + days + (days === 1 ? ' day' : ' days');
    var line = (p.t0 ? 'Planted ' + fmtDate(p.t0) + ' · ' : '') + when;
    var water = G.mode !== 'life' ? 'Sandbox: no watering' : SS.plantSnowed(W, p) ? 'Resting under the snow' : SS.plantResting(W, p) ? 'Resting until spring' : p.w <= 0 ? 'Ready for a drink' : p.w > .66 ? 'Happy' : p.w > .33 ? 'Doing fine' : 'Could use water soon';   // softer words (gentler, Job 2)
    return { row: row, st: st, line: line, water: water };
  };
  SS.drawPlantTray = function (G, W, H, y, modeTabs) {
    var c = G.c, p = G.W.byUid[G.sel], S = SS.plantStatus(G, p), row = S.row, life = G.mode === 'life';
    var R2 = SS.R, txt = SS.txt, hit = function (x, yy, w, h, fn) { G.hits.push({ x: x, y: yy, w: w, h: h, fn: fn }); };
    modeTabs(G, y);
    // the packet, the name and when it was planted
    packet(c, 15, y + 39, row);
    txt(row.name.toUpperCase(), 26, y + 21, P.ink, 7);
    SS.vt(S.line, 26, y + 30, P.soft, 10);
    // the four stages; in Sandbox a chip sets it (part B, Sandbox)
    var cw = Math.floor((W - 12) / 4);
    SS.STAGES.forEach(function (s, i) {
      var cx = 6 + i * cw, on = i === S.st, done = i < S.st;
      R2(cx, y + 42, cw - 3, 12, on ? '#fde3ea' : P.cell); R2(cx, y + 53, cw - 3, 1, on ? P.rose : P.trayEdge);
      if (on) { c.strokeStyle = P.rose; c.strokeRect(cx + .5, y + 42.5, cw - 4, 11); }
      txt(s, cx + (cw - 3) / 2, y + 45, on ? P.ink : done ? P.soft : P.trayEdge === P.ink ? P.soft : '#b9a99a', 4, 'center');
      if (!life) hit(cx, y + 41, cw - 3, 14, function () { SS.setPlantStage(G, p, i); });
    });
    // water: a drop, the bar and how it's doing (a word beside the color: studio-bible/ui.md)
    var wy = y + 58;
    c.fillStyle = '#4f8fc0'; c.beginPath(); c.moveTo(9, wy); c.lineTo(12, wy + 5); c.arc(9, wy + 5, 3, 0, Math.PI); c.lineTo(6, wy + 5); c.closePath(); c.fill();
    txt('WATER', 15, wy + 2, P.ink, 5);
    var bw = 70, bx = 46; R2(bx, wy + 1, bw, 7, '#3b2430'); R2(bx + 1, wy + 2, bw - 2, 5, P.cell);
    if (life) R2(bx + 1, wy + 2, Math.round((bw - 2) * Math.max(0, Math.min(1, p.w))), 5, p.w <= 0 ? '#e46f8b' : '#7fc4dc');
    SS.vt(S.water, W - 6 - SS.vtw(S.water, 10), wy, P.soft, 10);   // soft ink, never rose (gentler, Job 2)
    // the buttons: Water it (Life), Pick or Cut when it's Ready, Move, Done
    var btns = [];
    if (S.st === 3 && row.harvest) btns.push(['PICK', function () { SS.pickPlant(G, p); }, true]);
    if (S.st === 3 && row.vase) btns.push(['CUT', function () { SS.cutFlower(G, p); }, true]);
    if (life) btns.push(['WATER IT', function () { SS.waterPlant(G, p); }, !btns.length]);
    btns.push(['MOVE', function () { G.startMove(p); }]);
    btns.push(['DONE', function () { G.deselect(); }]);
    var n = btns.length, gw = Math.floor((W - 12 - (n - 1) * 3) / n);
    btns.forEach(function (b, i) {
      var bx2 = 6 + i * (gw + 3), on = !!b[2];
      R2(bx2, y + 71, gw, 14, on ? P.rose : P.cell); R2(bx2, y + 84, gw, 1, on ? P.roseSh : P.trayEdge); if (on) R2(bx2, y + 71, gw, 1, P.roseHi);
      txt(b[0], bx2 + gw / 2, y + 75, on ? '#fff' : P.ink, 5, 'center', true);
      hit(bx2, y + 69, gw, 17, b[1]);
    });
  };
})();
