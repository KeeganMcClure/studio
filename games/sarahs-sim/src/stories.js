// Sarah's Sim: the six new story sets (spec 008 part D, Group visits and more stories; Keegan, Dec 7-8, 2026).
// Each set is one new signature piece plus three pieces already in the catalog, recolored and renamed for the set. Which
// friend or family a set goes with is private (their row in SS_PRIVATE.people names it with set: '<id>'), so a set's owner
// is only known at load (people.js, SS.SET_OWNER): the signature piece unlocks at visit 2, the rest at visit 4.
//   Kitchen: a big round wall clock · a mug shelf · a gingham café table · a hanging planter
//   Sleepover: a toddler bed with a star quilt · a toy chest · a night light lamp · a round rug
//   Jam den: a lava lamp (it bubbles slowly) · floor cushions · a record player · a tapestry
//   Pride: a pride flag on an iron wall bracket · a velvet loveseat · a silver mirror · a pastel rug
//   Little family: a baby swing (it rocks gently) · a glider chair · a blanket basket · a soft round rug
//   Family Christmas: the family Christmas tree (its own picture; catalog2.js) · stockings · a long holiday table · a plaid rug
// The signature pieces are drawn in code like any catalog piece; their pictures may come in January. The pride flag is drawn
// as a picture already, held in the private project files: until it's delivered it draws in code too.
// A recolor is its own catalog row (id, name, set, colors) that draws as the closest existing piece: in code with that
// piece's drawing, and in pictures with that piece's picture, recolored by the part map (spec 012, part C; engine/art.js,
// StudioArt.alias). It loads after challenges.js, whose costume trunk and macramé hanging it copies. Which piece each one copies is in RECOLORS below and in the changelog (Dec 8).
(function () {
  var INK = 'rgba(59,36,48,.85)';
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; SS.CATALOG.push(def); SS.DEF[def.id] = def; return def; }
  function r(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function line(c, a, b, col, w) { SS.line(c, a, b, col, w); }
  function star(c, x, y, col) { r(c, x, y - 1, 1, 3, col); r(c, x - 1, y, 3, 1, col); }

  // ---------- Kitchen: a big round wall clock ----------
  add({ id: 'kitchen-clock', name: 'Big kitchen clock', tab: 'wall', set: 'kitchen', w: 1, d: .1, kind: 'wall', mount: 34, h: 24, price: 260, moves: 'tick',
    parts: [['frame', 'wood'], ['face', 'plain']],
    swatches: [{ frame: '#e46f6a', face: '#fff6ea' }, { frame: '#7fa7a0', face: '#fff1e2' }, { frame: '#2f2228', face: '#f6ead0' }, { frame: '#e7b75f', face: '#fff6ea' }],
    draw: function (M) {
      M.spr(.5, .05, 0, function (c, x, y) {
        var F = M.ramp('frame'), Fc = M.ramp('face'), now = new Date(), cy = y - 12;
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x + 1, cy + 1, 11, 12, 0, 0, 7); c.fill();
        c.fillStyle = F[1]; c.beginPath(); c.ellipse(x, cy, 11, 12, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.stroke();
        c.fillStyle = F[0]; c.beginPath(); c.ellipse(x - 1, cy - 1, 10, 11, 0, Math.PI * .9, Math.PI * 1.5); c.lineTo(x - 1, cy - 1); c.fill();
        c.fillStyle = Fc[1]; c.beginPath(); c.ellipse(x, cy, 8.5, 9.5, 0, 0, 7); c.fill();
        for (var k = 0; k < 12; k++) { var a = k / 12 * 6.283, big = k % 3 === 0; r(c, x + Math.sin(a) * 7 - (big ? 1 : 0), cy - Math.cos(a) * 8 - (big ? 1 : 0), big ? 2 : 1, big ? 2 : 1, '#3b2430'); }
        var hr = (now.getHours() % 12 + now.getMinutes() / 60) / 12 * 6.283, mn = now.getMinutes() / 60 * 6.283;
        line(c, [x, cy], [x + Math.sin(hr) * 4, cy - Math.cos(hr) * 4.5], '#3b2430'); line(c, [x, cy], [x + Math.sin(mn) * 6, cy - Math.cos(mn) * 7], '#3b2430');
        r(c, x, cy, 1, 1, '#e46f6a');
      }, [.1, 26]);
    } });

  // ---------- Sleepover: a toddler bed with a star quilt ----------
  add({ id: 'toddler-bed', name: 'Toddler bed', tab: 'beds', set: 'sleepover', w: 1, d: 2, kind: 'floor', h: 20, price: 320,
    parts: [['wood', 'wood'], ['quilt', 'fab']],
    swatches: [{ wood: '#fff1e2', quilt: '#7d93c4' }, { wood: '#cf9d68', quilt: '#2f4a6b' }, { wood: '#9cc1b6', quilt: '#f39bb0' }, { wood: '#55311d', quilt: '#c8a6d8' }],
    draw: function (M) {
      M.shadow(.05, .1, .9, 1.8);
      M.box(.08, .12, .84, .12, 18, 0, 'wood');              // the headboard
      M.box(.08, 1.78, .84, .1, 12, 0, 'wood');              // the low footboard
      M.box(.1, .24, .1, 1.54, 10, 0, 'wood'); M.box(.8, .24, .1, 1.54, 10, 0, 'wood');   // the side rails
      M.box(.18, .24, .64, 1.54, 5, 2, '#fff3e6', { tex: 'fab' });
      M.box(.26, .3, .48, .26, 3, 7, '#ffffff', { tex: 'fab' });   // the pillow
      var Q = M.box(.16, .7, .68, 1.06, 2, 7, 'quilt');
      M.on(Q, function (c) { [[.3, .9], [.6, 1.05], [.4, 1.3], [.7, 1.45], [.3, 1.6]].forEach(function (q, i) { var p = M.p(q[0], q[1], 9); star(c, p[0], p[1], i % 2 ? '#fff3c4' : '#ffd56b'); }); });
      if (M.props()) M.spr(.5, .4, 10, function (c, x, y) { r(c, x - 3, y - 5, 6, 5, '#c78f3e'); r(c, x - 3, y - 7, 2, 2, '#c78f3e'); r(c, x + 1, y - 7, 2, 2, '#c78f3e'); r(c, x - 1, y - 4, 1, 1, '#3b2430'); r(c, x + 1, y - 4, 1, 1, '#3b2430'); }, [.2, 8]);   // a teddy on the pillow
    } });

  // ---------- Jam den: a lava lamp that bubbles slowly ----------
  add({ id: 'lava-lamp', name: 'Lava lamp', tab: 'lights', set: 'jam-den', w: 1, d: 1, kind: 'small', h: 22, price: 180, lamp: true, use: 'lamp', moves: 'glow', anim: 24,
    parts: [['base', 'metal'], ['lava', 'plain']], light: { u: .5, v: .5, h: 12, r: 30 },
    swatches: [{ base: '#c0c6cc', lava: '#e46f8b' }, { base: '#2f2228', lava: '#f2a65a' }, { base: '#e7b75f', lava: '#9cc1b6' }, { base: '#7d93c4', lava: '#c8a6d8' }],
    draw: function (M, t) {
      M.spr(.5, .5, 0, function (c, x, y) {
        var B = M.ramp('base'), L = M.ramp('lava'), on = M.inst && M.inst.lit, k = (t || 0) % 24;
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x + 1, y, 5, 2, 0, 0, 7); c.fill();
        r(c, x - 4, y - 5, 8, 5, B[1]); r(c, x - 4, y - 5, 2, 5, B[0]); r(c, x + 3, y - 5, 1, 5, B[2]);   // the base
        c.fillStyle = on ? '#fff0f4' : '#f6e8ee'; c.beginPath(); c.moveTo(x - 3, y - 5); c.lineTo(x - 2, y - 17); c.lineTo(x + 2, y - 17); c.lineTo(x + 3, y - 5); c.closePath(); c.fill();
        c.strokeStyle = INK; c.stroke();
        // the blobs rise and fall slowly, one up while the other comes down
        var u = Math.sin(k / 24 * 6.283), b1 = y - 9 - (u + 1) * 3, b2 = y - 9 - (1 - u) * 3;
        r(c, x - 2, b1 - 2, 3, 3, on ? L[0] : L[1]); r(c, x - 1, b1 - 3, 1, 1, on ? L[0] : L[1]);
        r(c, x, b2 - 1, 2, 2, on ? L[0] : L[1]); r(c, x - 2, y - 7, 4, 2, L[1]);
        r(c, x - 2, y - 20, 4, 3, B[1]); r(c, x - 2, y - 20, 1, 3, B[0]);   // the cap
      }, [.15, 22]);
    } });

  // ---------- Pride: a pride flag on an iron wall bracket ----------
  add({ id: 'pride-flag', name: 'Pride flag', tab: 'wall', set: 'pride', w: 1, d: .3, kind: 'wall', mount: 26, h: 26, price: 140, moves: 'sway', anim: 24,
    parts: [['bracket', 'metal']],
    swatches: [{ bracket: '#2f2228' }, { bracket: '#55311d' }, { bracket: '#8a8590' }, { bracket: '#e7b75f' }],
    draw: function (M, t) {
      M.box(.42, 0, .16, .05, 8, 14, 'bracket');            // the wall plate
      M.spr(.5, .05, 0, function (c, x, y) {
        var B = M.ramp('bracket'), sw = Math.sin((t || 0) / 24 * 6.283);
        line(c, [x, y - 18], [x + 12, y - 24], B[2], 2); r(c, x + 11, y - 25, 2, 2, B[0]);   // the pole, out and up from the plate
        var col = ['#e44c4c', '#f2a65a', '#ffd56b', '#6aa361', '#5b7fd1', '#9a6ad1'];
        for (var i = 0; i < 6; i++) for (var j = 0; j < 12; j++) {   // six stripes hanging from the pole, rippling
          var px = x + 1 + j, py = y - 17 + i * 2 - j / 2 + Math.round(Math.sin(j / 2.5 + sw * 2) * .8 + j * .15);
          r(c, px, py, 1, 2, col[i]);
        }
        line(c, [x + 1, y - 17], [x + 1, y - 5], 'rgba(59,36,48,.5)');
      }, [.3, 26]);
    } });

  // ---------- Little family: a baby swing that rocks gently ----------
  add({ id: 'baby-swing', name: 'Baby swing', tab: 'decor', set: 'little-family', w: 1, d: 1, kind: 'floor', h: 32, price: 280, moves: 'sway', anim: 24,
    parts: [['frame', 'plain'], ['seat', 'fab']],
    swatches: [{ frame: '#fff1e2', seat: '#9cc1b6' }, { frame: '#cf9d68', seat: '#f39bb0' }, { frame: '#c0c6cc', seat: '#f3d38a' }, { frame: '#8e5a37', seat: '#fff6ea' }],
    draw: function (M, t) {
      M.eshadow(.5, .5, 10);
      M.spr(.5, .5, 0, function (c, x, y) {
        var F = M.ramp('frame'), S = M.ramp('seat'), a = Math.sin((t || 0) / 24 * 6.283) * .25, top = [x, y - 30];
        // the A-frame legs, front and back
        line(c, [x - 10, y], top, F[2], 2); line(c, [x + 10, y], top, F[1], 2); line(c, [x - 7, y - 3], [x, y - 29], F[2]); line(c, [x + 7, y - 3], [x, y - 29], F[1]);
        r(c, x - 3, y - 31, 6, 2, F[0]);
        // the seat on its two arms, swinging from the top
        var sx = x + Math.sin(a) * 18, sy = y - 30 + Math.cos(a) * 20;
        line(c, top, [sx - 4, sy - 4], F[2]); line(c, top, [sx + 4, sy - 4], F[2]);
        c.fillStyle = S[1]; c.beginPath(); c.ellipse(sx, sy - 2, 6, 4, 0, 0, Math.PI); c.lineTo(sx - 6, sy - 4); c.closePath(); c.fill(); c.strokeStyle = INK; c.stroke();
        r(c, sx - 5, sy - 4, 10, 2, S[0]);
        if (M.props()) { r(c, sx - 2, sy - 8, 4, 4, '#f3d2c4'); r(c, sx - 1, sy - 7, 1, 1, '#3b2430'); r(c, sx + 1, sy - 7, 1, 1, '#3b2430'); r(c, sx - 3, sy - 4, 6, 2, '#fff6ea'); }   // a little stuffed bunny in the seat
      }, [.3, 34]);
    } });

  // ---------- the recolors: their own rows, drawn as the closest existing piece ----------
  // [set, base piece, new id, new name, its colors by part]
  var RECOLORS = SS.STORY_RECOLORS = [
    ['kitchen', 'open-shelves', 'mug-shelf', 'Mug shelf', { wood: '#e7b75f', dishes: '#e46f6a' }],
    ['kitchen', 'bistro-table', 'gingham-cafe-table', 'Gingham café table', { top: '#e46f6a', metal: '#fff1e2' }],
    ['kitchen', 'hanging-plant', 'kitchen-hanging-planter', 'Hanging planter', { pot: '#7fa7a0' }],
    ['sleepover', 'costume-trunk', 'toy-chest', 'Toy chest', { trunk: '#5b7fd1', bands: '#ffd56b' }],
    ['sleepover', 'mushroom-lamp', 'night-light-lamp', 'Night light lamp', { cap: '#7d93c4', stem: '#fff3c4' }],
    ['sleepover', 'round-rug', 'starry-round-rug', 'Starry round rug', { field: '#2f4a6b', ring: '#ffd56b' }],
    ['jam-den', 'cushion-pile', 'jam-floor-cushions', 'Jam den cushions', { a: '#9a6ad1', b: '#f2a65a' }],
    ['jam-den', 'record-player', 'jam-record-player', 'Jam den record player', { wood: '#2f2228' }],
    ['jam-den', 'macrame-hanging', 'jam-tapestry', 'Tapestry', { cord: '#c96f45', rod: '#55311d' }],
    ['pride', 'loveseat', 'velvet-loveseat', 'Velvet loveseat', { fabric: '#9a6ad1', wood: '#e7b75f' }],
    ['pride', 'mirror', 'silver-mirror', 'Silver mirror', { frame: '#c0c6cc' }],
    ['pride', 'wool-rug', 'pastel-rug', 'Pastel rug', { field: '#f6c9d8', border: '#9cc1e6', motif: '#fff3c4' }],
    ['little-family', 'rocking-chair', 'glider-chair', 'Glider chair', { wood: '#fff1e2', cushion: '#cfe3dc' }],
    ['little-family', 'laundry-basket', 'blanket-basket', 'Blanket basket', { basket: '#e2c39c' }],
    ['little-family', 'round-rug', 'soft-round-rug', 'Soft round rug', { field: '#fbe9e2', ring: '#f3d38a' }],
    ['family-christmas', 'stockings', 'family-stockings', 'Family stockings', { knit: '#b9373f' }],
    ['family-christmas', 'long-dining-table', 'holiday-table', 'Long holiday table', { wood: '#8e5a37' }],
    ['family-christmas', 'wool-rug', 'plaid-rug', 'Plaid rug', { field: '#b9373f', border: '#2f5a30', motif: '#fff1e2' }]
  ];
  RECOLORS.forEach(function (q) {
    var base = SS.DEF[q[1]]; if (!base) return;
    var def = {}; Object.keys(base).forEach(function (k) { def[k] = base[k]; });
    delete def.reward; delete def.real; delete def.holiday;
    def.id = q[2]; def.name = q[3]; def.set = q[0]; def.recolorOf = q[1]; def.price = base.price || 120;
    // its own colors first, then the base piece's other swatches in its own colors' place
    var sw0 = {}; Object.keys(base.swatches[0] || {}).forEach(function (k) { sw0[k] = base.swatches[0][k]; }); Object.keys(q[4]).forEach(function (k) { sw0[k] = q[4][k]; });
    def.swatches = [sw0].concat((base.swatches || []).slice(1));
    def.parts = (base.parts || []).slice(); def.spots = (base.spots || []).slice();
    add(def);
    if (SS.ART && SS.ART.alias) SS.ART.alias(def.id, q[1]);   // its picture: the base piece's, recolored by the part map
  });
})();
