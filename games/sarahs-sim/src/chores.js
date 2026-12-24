// Sarah's Sim: the eight chores (spec 005, part D; mockups/minigame-v1). They share one frame: a header card with the job,
// a progress bar with an icon and a word, the spot zoomed in, a hint and Done at the bottom, and the end card with a tidy
// rating of 1 to 3 sparkles. No timer and no way to fail. Life pays 20, 30 or 40 coins once a real day per chore; replays
// are for fun. A chore is a menu screen (G.menu.kind 'chore'); touches come raw from game.js (SS.chorePointer).
// Finding them (Life): a soft sparkle on the chore's spot when it's ready; tapping it asks Do it / Not now. Sandbox has
// them all on a Chores row in the Start menu.
(function () {
  var c, P = SS.P, INK = 'rgba(59,36,48,.85)';
  var TW = 36, TH = 18, OX = 120, OY = 90, N = 7;
  function iso(x, y) { return [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2]; }
  function inv(p) { var a = (p.x - OX) / (TW / 2), b = (p.y - OY) / (TH / 2); return [(a + b) / 2, (b - a) / 2]; }
  function poly(pts, fill, stroke) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
  function up(p, h) { return [p[0], p[1] - h]; }
  function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function E(x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.5, rx), Math.max(.5, ry), 0, 0, 7); c.fill(); }
  function hash(i, j) { var h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h); }
  function txt(s, x, y, col, size, align) { SS.txt(s, x, y, col, size, align); }
  function vt(s, x, y, col, size, align) { SS.vt(s, x, y, col, size, align); }
  var C2 = { tray: '#fff6ea', trayEdge: '#e8cdb4', trayInk: '#6b4250', cut: ['#a9d47f', '#8cc06a'], tall: ['#6ea353', '#5c9046', '#4f7f3d'], grassHi: '#c4e39a' };
  var DAY = 864e5;

  // ---------- the eight chores (the bible's table, made exact in spec 005, part D) ----------
  var CHORES = SS.CHORES = [
    { id: 'mow', title: 'MOW THE LAWN', word: 'MOWED', hint: 'Drag the mower in stripes', end: 'LAWN MOWED!', praise: 'Clean stripes, every patch cut', seasons: ['spring', 'summer', 'fall'], every: 3, yard: true },
    { id: 'weed', title: 'WEED THE BEDS', word: 'PULLED', hint: 'Drag each weed up and away', end: 'BEDS WEEDED!', praise: 'Not a weed left', seasons: ['spring', 'summer', 'fall'], every: 2, yard: true },
    { id: 'water', title: 'WATER THE GARDEN', word: 'WATERED', hint: 'Hold the can over each plant', end: 'ALL WATERED!', praise: 'Every plant perked up', every: 1, yard: true },
    { id: 'rake', title: 'RAKE THE LEAVES', word: 'RAKED', hint: 'Sweep the leaves into the pile', end: 'LEAVES RAKED!', praise: 'One big tidy pile', seasons: ['fall'], every: 2, yard: true },
    { id: 'shovel', title: 'SHOVEL SNOW', word: 'CLEARED', hint: 'Drag along the path to the door', end: 'PATH CLEARED!', praise: 'A clear path to the door', seasons: ['winter'], every: 2, yard: true },
    { id: 'dishes', title: 'DO THE DISHES', word: 'CLEAN', hint: 'Scrub, then tap to rinse', end: 'DISHES DONE!', praise: 'A shiny stack', every: 1 },
    { id: 'vacuum', title: 'VACUUM', word: 'DUST GONE', hint: 'Drag over the dust', end: 'ALL VACUUMED!', praise: 'Not a dust bunny left', every: 2 },
    { id: 'laundry', title: 'FOLD LAUNDRY', word: 'FOLDED', hint: 'Fold it twice, then stack it', end: 'LAUNDRY FOLDED!', praise: 'Neat little stacks', every: 2 }
  ];
  var BYID = {}; CHORES.forEach(function (q) { BYID[q.id] = q; });
  SS.choreInSeason = function (ch) { return !ch.seasons || ch.seasons.indexOf(SS.gardenSeason()) >= 0; };
  function today() { return SS.now().toDateString(); }
  // 0: under a third done, saved for later: no pay, no sparkles, still ready (party-guests-and-chore-pay prompt, Job 2)
  SS.choreRating = function (pct) { return pct >= .98 ? 3 : pct >= .75 ? 2 : pct >= .34 ? 1 : 0; };

  // ---------- pictures (spec 012: the chores switch over whole; minigames/README.md, Chores) ----------
  // Each chore's own pieces. The set is on once every piece is listed and none failed (StudioArt.avail, no decoding needed),
  // so the chores never mix pictures and code. Opening a chore decodes only its own pieces; a piece still decoding draws
  // nothing for that frame, never its code drawing (Dec 10 Dev prompt, Job 2). ?art=code keeps the code chores.
  var ART_SETS = SS.CHORE_ART = {
    mow: ['lawn-mower'], weed: ['weed', 'weed-pulled'], water: ['watering-can'],
    rake: ['garden-rake', 'leaf-orange', 'leaf-red', 'leaf-yellow', 'leaf-brown', 'leaf-pile'], shovel: ['snow-shovel', 'snow-pile'],
    dishes: ['sink', 'plate-dirty', 'plate-clean', 'plate-stack', 'sponge', 'suds'], vacuum: ['vacuum', 'dust-bunny'],
    laundry: ['chore-basket', 'shirt-flat', 'shirt-folded', 'jeans-flat', 'jeans-folded', 'towel-flat', 'towel-folded', 'sweater-flat', 'sweater-folded']
  };
  var ART_ALL = []; Object.keys(ART_SETS).forEach(function (k) { ART_ALL = ART_ALL.concat(ART_SETS[k]); });
  SS.choreArtMissing = function () { var A = window.StudioArt; return ART_ALL.filter(function (id) { return !(A && A.avail && A.avail(id, 'one')); }); };
  SS.choreArtOn = function () { return SS.choreArtMissing().length === 0; };
  SS.choreCodeDrawn = 0;   // the checks: a chore piece drawn in code while the pictures are on (should stay 0)
  var ON = false;
  function codePiece() { if (ON) SS.choreCodeDrawn++; }
  // a picture at a whole-number scale with its anchor (bottom centre) at x, y; flip mirrors it around the anchor. Null while
  // it decodes (nothing drawn)
  function pic(id, x, y, s, flip, alpha) {
    var A = window.StudioArt, cv = A && A.paint(id, 'one', {}); if (!cv) return null; var an = A.anchor(id, 'one'); s = s || 1;
    var X = Math.round(x - an[0] * s), Y = Math.round(y - an[1] * s), w = cv.width * s, h = cv.height * s;
    c.save(); c.imageSmoothingEnabled = false; if (alpha !== undefined) c.globalAlpha = alpha;
    if (flip) { c.translate(Math.round(x) * 2, 0); c.scale(-1, 1); }
    c.drawImage(cv, X, Y, w, h); c.restore(); return [X, Y, w, h];
  }
  // a piece of laundry folded in half: the flat picture's bottom half where it lay, its top half flipped down over it
  function halfFold(id, x, y, s) {
    var A = window.StudioArt, cv = A && A.paint(id, 'one', {}); if (!cv) return null; var an = A.anchor(id, 'one');
    var w = cv.width, h = cv.height, hh = Math.floor(h / 2), X = Math.round(x - an[0] * s), Y = Math.round(y - an[1] * s), F = Y + hh * s;
    c.save(); c.imageSmoothingEnabled = false;
    c.drawImage(cv, 0, hh, w, h - hh, X, F, w * s, (h - hh) * s);
    c.translate(0, F * 2); c.scale(1, -1); c.drawImage(cv, 0, 0, w, hh, X, Y, w * s, hh * s);
    c.restore(); return [X, F, w * s, (h - hh) * s];
  }
  var LEAF = ['leaf-orange', 'leaf-red', 'leaf-yellow', 'leaf-brown'], WEAR = { shirt: 'shirt', pants: 'jeans', towel: 'towel', sweater: 'sweater' };

  // ---------- starting one ----------
  SS.openChore = function (G, id) {
    var ch = BYID[id]; if (!ch) return;
    G.bubble = null; G.meters = null; G.deselect && G.deselect(); G.hold = null;
    var m = { kind: 'chore', id: id, ch: ch, t0: performance.now(), pct: 0, end: null, seed: Math.floor(Math.random() * 1000), back: G.menu && G.menu.kind === 'chores' ? G.menu : null };
    SETUP[id](m);
    G.menu = m;
    var A = window.StudioArt; if (A && A.warm && SS.choreArtOn()) A.warm(ART_SETS[id]);   // only this chore's pieces (Job 2)
  };
  // the plants growing in her home now (not resting under the snow), one row each
  function growingRows(G) {
    var W = G && G.W, out = []; if (!W) return out;
    W.pieces.forEach(function (p) { var d = SS.DEF[p.id]; if (!d || !d.plant || SS.plantResting(W, p)) return; var r = SS.plantRow(p); if (r && out.indexOf(r) < 0) out.push(r); });
    return out;
  }
  SS.choreGrowing = function (G) { return growingRows(G); };
  function ensure(m) { m.cells = m.cells || {}; }
  var SETUP = {
    mow: function (m) { m.n = 7; m.cells = {}; m.tool = [3.5, 6.5]; },
    vacuum: function (m) { m.n = 6; m.dust = []; for (var i = 0; i < 12; i++) m.dust.push({ x: .5 + hash(i, m.seed) * 5, y: .5 + hash(m.seed, i * 3) * 5, gone: false }); m.tool = [3, 3]; m.ralph = null; },
    weed: function (m) { m.n = 6; m.weeds = []; for (var i = 0; i < 9; i++) m.weeds.push({ x: .6 + (i % 3) * 2 + hash(i, 2) * .6, y: 1.2 + Math.floor(i / 3) * 1.6 + hash(2, i) * .4, tugs: i === 4 ? 2 : 1, out: false, fly: 0 }); },
    water: function (m) {
      m.n = 6; m.winter = SS.gardenSeason() === 'winter';
      // in winter it waters what is actually growing: her greenhouse and potted plants, in pots on the snow; never the beds
      // resting under it (minigames Job 3). Other seasons: this season's plants in the beds
      var rows = m.winter ? growingRows(SS.G) : SS.PLANTS.filter(function (r) { return r.kind !== 'houseplant' && !r.pot && (r.seasons.indexOf(SS.gardenSeason()) >= 0 || r.seasons.indexOf('all') >= 0); });
      if (!rows.length) rows = SS.PLANTS.filter(function (r) { return r.kind !== 'houseplant'; });
      var n = m.winter ? Math.min(6, Math.max(1, rows.length)) : 6;
      m.plants = []; for (var i = 0; i < n; i++) m.plants.push({ x: 1 + (i % 3) * 2, y: 1.3 + Math.floor(i / 3) * 2.6, row: rows[m.winter ? i % rows.length : (i * 5 + m.seed) % rows.length], w: 0 });
    },
    rake: function (m) { m.n = 7; m.leaves = []; for (var i = 0; i < 16; i++) m.leaves.push({ x: .5 + hash(i, m.seed) * 6, y: .5 + hash(m.seed, i * 7) * 6, col: ['#e8862e', '#d2363c', '#f7c22e', '#c96f45'][i % 4], k: i % 4, inPile: false, t: 0 }); m.pile = [4.8, 4.8]; },
    shovel: function (m) { m.n = 7; m.path = []; for (var i = 0; i < 7; i++) m.path.push({ x: 3, y: 6 - i, snow: 1 }); for (var j = 0; j < 7; j++) m.path.push({ x: 4, y: 6 - j, snow: 1 }); },
    dishes: function (m) { m.plates = 4; m.cur = 0; m.stack = 0; m.spots = newSpots(m); m.wob = 0; },
    laundry: function (m) { m.items = ['shirt', 'pants', 'towel', 'sweater', 'shirt']; m.cur = 0; m.fold = 0; m.stack = 0; m.cat = Math.random() < .34; m.drag = null; }
  };
  function newSpots(m) { var s = []; for (var i = 0; i < 5; i++) s.push({ a: hash(i, m.seed + m.cur) * 6.28, r: 6 + hash(m.cur, i) * 14, left: 1 }); return s; }

  // ---------- touches (game.js passes them while a chore is open) ----------
  SS.chorePointer = function (G, type, p) {
    var m = G.menu; if (!m || m.kind !== 'chore' || m.end) return;
    if (p.y < 40 || p.y > G.H - 28) { if (type === 'up') m.down = null; return; }
    if (type === 'down') m.down = { x: p.x, y: p.y, x0: p.x, y0: p.y, t: performance.now() };
    if (!m.down) return;
    var last = { x: m.down.x, y: m.down.y }; m.down.x = p.x; m.down.y = p.y;
    MOVE[m.id](G, m, type, p, last);
    if (type === 'up') m.down = null;
    if (m.pct >= 1 && !m.end) finish(G, m);
  };
  function near(a, b, r) { return Math.hypot(a[0] - b[0], a[1] - b[1]) < r; }
  var MOVE = {
    mow: function (G, m, type, p, last) {
      var q = inv(p); m.tool = q; ensure(m);
      if (type !== 'down' && Math.abs(p.x - last.x) > .5) m.faceR = p.x > last.x;   // the picture turns to the way it's pushed
      for (var dx = -.45; dx <= .45; dx += .45) for (var dy = -.45; dy <= .45; dy += .45) { var x = Math.floor(q[0] + dx), y = Math.floor(q[1] + dy); if (x >= 0 && y >= 0 && x < m.n && y < m.n) m.cells[x + ',' + y] = 1; }
      m.pct = Object.keys(m.cells).length / (m.n * m.n);
      if (!m.started) { m.started = performance.now(); }
    },
    vacuum: function (G, m, type, p) { var q = inv(p); m.tool = q; m.dust.forEach(function (d) { if (!d.gone && near([d.x, d.y], q, .9)) d.gone = true; }); m.pct = m.dust.filter(function (d) { return d.gone; }).length / m.dust.length; if (!m.started) { m.started = performance.now(); if (G.cats && G.cats.ralph) SS.moment(G, 'ralph-vacuum'); } },   // the first drag: the ralph-vacuum moment, the first time (bug round Job 4, Dec 8); Ralph runs once it comes near (ralphTick)
    weed: function (G, m, type, p) {
      if (type === 'down') { var q = inv(p); m.grab = null; m.weeds.forEach(function (w) { if (!w.out && near([w.x, w.y], q, .75) && !m.grab) m.grab = w; }); if (m.grab) m.grab.pull = 0; return; }
      var w = m.grab; if (!w) return;
      w.pull = Math.max(0, m.down.y0 - p.y);
      if (w.pull > 26) {
        if (w.tugs > 1) { w.tugs--; w.loose = performance.now(); m.grab = null; G.toast('A STUBBORN ONE', 700, 'One more tug.'); }
        else { w.out = true; w.fly = performance.now(); m.grab = null; }
      }
      if (type === 'up' && m.grab) { m.grab.pull = 0; m.grab = null; }
      m.pct = m.weeds.filter(function (q) { return q.out; }).length / m.weeds.length;
    },
    water: function (G, m, type, p) {
      m.can = type === 'up' ? null : inv(p);
    },
    rake: function (G, m, type, p, last) {
      var q = inv(p); m.tool = q;
      m.leaves.forEach(function (l) { if (!l.inPile && near([l.x, l.y], q, .8)) { l.inPile = true; l.t = performance.now(); l.fx = l.x; l.fy = l.y; } });
      m.pct = m.leaves.filter(function (l) { return l.inPile; }).length / m.leaves.length;
    },
    shovel: function (G, m, type, p) { var q = inv(p); m.tool = q; m.path.forEach(function (s) { if (s.snow > 0 && near([s.x + .5, s.y + .5], q, .75)) s.snow = 0; }); m.pct = m.path.filter(function (s) { return !s.snow; }).length / m.path.length; },
    dishes: function (G, m, type, p, last) {
      var cx = G.W0 / 2, cy = plateY(G);
      var clean = m.spots.every(function (s) { return s.left <= 0; });
      if (clean) { if (type === 'up' && Math.hypot(p.x - cx, p.y - cy) < 40 && Math.hypot(p.x - m.down.x0, p.y - m.down.y0) < 10) rinse(G, m); return; }
      var dist = Math.hypot(p.x - last.x, p.y - last.y);
      m.spots.forEach(function (s) { var sx = cx + Math.cos(s.a) * s.r, sy = cy + Math.sin(s.a) * s.r * .55; if (Math.hypot(p.x - sx, p.y - sy) < 10) s.left = Math.max(0, s.left - dist / 50); });
      m.pct = (m.stack + .9 * (1 - m.spots.reduce(function (a, s) { return a + s.left; }, 0) / m.spots.length)) / m.plates;
    },
    laundry: function (G, m, type, p) {
      if (m.cat) { if (type === 'up' && Math.hypot(p.x - basketX(G), p.y - basketY(G)) < 30) { m.cat = false; m.catOut = performance.now(); G.toast('LIFTED OUT GENTLY', 900); } return; }
      if (type !== 'up') return;
      var dx = p.x - m.down.x0, dy = p.y - m.down.y0;
      if (Math.hypot(dx, dy) < 26) return;
      m.fold++; m.flash = performance.now();
      if (m.fold >= 3) { m.fold = 0; m.cur++; m.stack++; }
      m.pct = (m.stack + m.fold / 3) / m.items.length;
    }
  };
  function rinse(G, m) { m.stack++; m.cur++; m.wob = performance.now(); m.pct = m.stack / m.plates; if (m.cur < m.plates) m.spots = newSpots(m); }
  function plateY(G) { return Math.round(40 + (G.H - 70) * .48); }
  function basketX(G) { return 70; }
  function basketY(G) { return G.H - 62; }

  // the watering can fills a plant while it's held over it (part D: hold over each plant until it perks up)
  function waterTick(G, m, dt) {
    if (!m.can) return;
    m.plants.forEach(function (q) { if (q.w < 1 && near([q.x, q.y], m.can, .9)) q.w = Math.min(1, q.w + dt / .8); });
    m.pct = m.plants.reduce(function (a, q) { return a + q.w; }, 0) / m.plants.length;
  }

  // ---------- the end ----------
  function finish(G, m) {
    var r = SS.choreRating(m.pct), life = G.mode === 'life' && !G.gig, paid = 0;
    SS.guideDid(G, 'chore');   // Try this next (guide.js)
    var S = G.save, day = S.choreDay || (S.choreDay = {});
    if (life && r && day[m.id] !== today()) { paid = [0, 20, 30, 40][r]; day[m.id] = today(); S.coins = (S.coins || 0) + paid; }
    if (m.pct >= .9) { var last = S.choreDone || (S.choreDone = {}); last[m.id] = SS.now().getTime(); }
    if (m.id === 'water' && m.pct >= .9) SS.waterAll(G, true);   // the Water chore waters the whole yard
    if (m.id === 'rake' && r && Math.random() < .7) m.catJump = performance.now();   // a cat may jump in the pile; the rating stays
    m.end = { r: r, paid: paid, life: life, already: life && r && !paid, later: !r };
    if (life && r && SS.moodDid) SS.moodDid(G, 'sarah', 'chore');   // PROUD (spec 006 part C)
    G.changed(true);
  }
  SS.choreDone = function (G) { var m = G.menu; if (m && m.kind === 'chore' && !m.end) finish(G, m); };
  SS.choreBack = function (G) { var m = G.menu; G.menu = m && m.back ? m.back : null; };
  SS.choreAgain = function (G) { var m = G.menu; var back = m.back; SS.openChore(G, m.id); G.menu.back = back; };

  // ---------- drawing ----------
  function header(W, ch, pct) {
    R(4, 4, W - 8, 34, C2.tray); R(4, 37, W - 8, 1, C2.trayEdge); c.strokeStyle = P.rose; c.strokeRect(4.5, 4.5, W - 9, 33);
    ICON[ch.id](10, 9);
    txt(ch.title, 32, 9, C2.trayInk, 7);
    txt(ch.word, 32, 22, '#8e6670', 5);
    var bx = 32 + SS.tw(ch.word, 5) + 6, bw = W - 40 - bx;
    R(bx, 21, bw, 9, '#3b2430'); R(bx + 1, 22, bw - 2, 7, '#e8dccd'); R(bx + 1, 22, Math.round((bw - 2) * pct), 7, '#8cc06a'); R(bx + 1, 22, Math.round((bw - 2) * pct), 2, '#c4e39a');
    txt(Math.round(pct * 100) + '%', W - 10, 22, C2.trayInk, 6, 'right');
  }
  function footer(G, W, H, hint) {
    R(0, H - 26, W, 26, 'rgba(255,246,234,.95)'); R(0, H - 27, W, 1, C2.trayEdge);
    var hs = 11; while (hs > 8 && 8 + SS.vtw(hint, hs) > W - 72) hs--;   // Bigger text: a step smaller so it never runs under Done
    vt(hint, 8, H - 21 + (11 - hs), C2.trayInk, hs);
    SS.btn(W - 66, H - 22, 60, 'DONE', false, 12, 6);
    SS.hit(G, W - 68, H - 25, 66, 24, function () { SS.choreDone(G); });
  }
  function finger(px, py) { c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(px, py, 8, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke(); }
  function sparkleIcon(x, y, on, s) { s = s || 1; var col = on ? '#ffd56b' : '#e8dccd', sh = on ? '#e7a43a' : '#d6c6b4';
    c.fillStyle = sh; c.beginPath(); for (var p = 0; p < 8; p++) { var r = p % 2 ? 3 * s : 9 * s, an = -Math.PI / 2 + p * Math.PI / 4; c.lineTo(x + Math.cos(an) * r + 1, y + Math.sin(an) * r + 1); } c.fill();
    c.fillStyle = col; c.beginPath(); for (var q = 0; q < 8; q++) { var r2 = q % 2 ? 3 * s : 9 * s, an2 = -Math.PI / 2 + q * Math.PI / 4; c.lineTo(x + Math.cos(an2) * r2, y + Math.sin(an2) * r2); } c.fill();
    if (on) R(x - 1, y - 4 * s, 2, 3 * s, '#fffbe0'); }
  SS.choreSparkle = function (cx, x, y, s) { var k = c; c = cx; sparkleIcon(x, y, true, s); c = k; };
  var ICON = {
    mow: function (x, y) { R(x + 2, y + 9, 14, 6, '#e46f6a'); R(x + 2, y + 9, 14, 2, '#f39089'); R(x + 3, y + 15, 4, 4, '#3b2430'); R(x + 11, y + 15, 4, 4, '#3b2430'); R(x + 14, y + 1, 2, 9, '#6b4250'); R(x + 12, y, 6, 2, '#6b4250'); },
    vacuum: function (x, y) { R(x + 3, y + 8, 10, 9, '#7fa7a0'); R(x + 3, y + 8, 10, 3, '#a8cbc0'); R(x + 4, y + 17, 3, 2, '#3b2430'); R(x + 10, y + 17, 3, 2, '#3b2430'); R(x + 12, y + 1, 2, 9, '#6b4250'); R(x + 11, y, 5, 2, '#6b4250'); },
    weed: function (x, y) { R(x + 2, y + 13, 14, 5, '#7a5136'); R(x + 8, y + 4, 2, 10, '#5c9046'); R(x + 4, y + 5, 4, 2, '#6ea353'); R(x + 10, y + 3, 4, 2, '#6ea353'); R(x + 8, y + 15, 1, 4, '#c9a27a'); },
    water: function (x, y) { R(x + 3, y + 8, 10, 9, '#7fa7a0'); R(x + 3, y + 8, 10, 2, '#a8cbc0'); R(x + 13, y + 9, 5, 2, '#7fa7a0'); R(x + 17, y + 7, 2, 2, '#7fa7a0'); R(x + 5, y + 5, 6, 2, '#5d8580'); R(x + 18, y + 11, 1, 2, '#9fd3ea'); R(x + 16, y + 13, 1, 2, '#9fd3ea'); },
    rake: function (x, y) { R(x + 8, y, 2, 14, '#a8683f'); R(x + 3, y + 13, 12, 2, '#7d7f86'); for (var i = 0; i < 6; i++) R(x + 3 + i * 2, y + 15, 1, 3, '#7d7f86'); R(x + 1, y + 6, 4, 3, '#e8862e'); },
    shovel: function (x, y) { R(x + 8, y, 2, 11, '#a8683f'); R(x + 6, y, 6, 2, '#a8683f'); R(x + 5, y + 11, 8, 7, '#9ea8b3'); R(x + 5, y + 11, 8, 2, '#c7cfd8'); R(x + 1, y + 16, 4, 3, '#f4f1fb'); },
    dishes: function (x, y) { E(x + 9, y + 12, 9, 6, '#3b2430'); E(x + 9, y + 12, 8, 5, '#fffaf0'); E(x + 9, y + 12, 5, 3, '#a8cbc0'); E(x + 9, y + 12, 4, 2, '#fffaf0'); [[3, 2, 2], [13, 3, 2.6], [8, 1, 1.5]].forEach(function (b) { E(x + b[0], y + b[1] + 1, b[2], b[2], '#6fb2d2'); E(x + b[0] - .5, y + b[1] + .5, b[2] / 2, b[2] / 2, '#e2f3fa'); }); },
    laundry: function (x, y) { R(x + 2, y + 13, 14, 5, '#e6d3b0'); R(x + 3, y + 9, 12, 4, '#9cc1b6'); R(x + 3, y + 5, 12, 4, '#e46f8b'); R(x + 3, y + 5, 12, 1, '#f39bb0'); }
  };
  function lawn(m, t) {
    // the season's ground, as the yard has it (minigames Job 3): snow in winter, fallen leaves in fall (Rake has its own)
    var sea = SS.gardenSeason();
    m.ground = sea === 'winter' ? 'snow' : sea === 'fall' && m.id !== 'rake' ? 'leaves' : 'grass';
    if (sea === 'winter') { snowGround(m.n); return; }
    for (var j = 0; j < m.n; j++) for (var i = 0; i < m.n; i++) {
      var mowed = m.id !== 'mow' || m.cells[i + ',' + j] || (m.end && m.pct >= .98);
      var a = iso(i, j), b = iso(i + 1, j), cc = iso(i + 1, j + 1), d = iso(i, j + 1);
      poly([a, b, cc, d], mowed ? C2.cut[(m.id === 'mow' ? j : i + j) % 2] : C2.tall[(i + j) % 2]);
      if (!mowed) for (var k = 0; k < 8; k++) { var p = iso(i + hash(i * 3 + k, j) * .95, j + hash(i, j * 5 + k) * .95), sw = Math.round(Math.sin((t + k) / 2)); R(p[0], p[1] - 5, 1, 5, C2.tall[2]); R(p[0] + 1 + sw, p[1] - 6, 1, 3, C2.grassHi); R(p[0] - 1, p[1] - 3, 1, 3, C2.tall[0]); }
      else for (var k2 = 0; k2 < 3; k2++) { var p2 = iso(i + hash(k2, i + j) * .9, j + hash(j, k2 + i) * .9); R(p2[0], p2[1] - 1, 2, 1, j % 2 ? '#7db35e' : '#c4e39a'); }
    }
    if (sea === 'fall' && m.id !== 'rake') for (var f = 0; f < m.n * 3; f++) { var lp = iso(hash(f, 7) * m.n, hash(11, f) * m.n), lc = ['#e8862e', '#d2363c', '#f7c22e', '#c96f45'][f % 4]; R(lp[0] - 1, lp[1] - 1, 3, 2, lc); R(lp[0], lp[1] - 2, 1, 1, lc); }
    edge(m.n, '#6b4a30', '#523621');
    fence(m.n);
  }
  function snowGround(n) {
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) { var a = iso(i, j), b = iso(i + 1, j), cc = iso(i + 1, j + 1), d = iso(i, j + 1); poly([a, b, cc, d], (i + j) % 2 ? '#f4f1fb' : '#eaeaf5'); }
    edge(n, '#8e9aa8', '#6f7a88'); fence(n);
  }
  function edge(n, a, b) { var D = iso(0, n), C = iso(n, n), B = iso(n, 0); poly([D, C, [C[0], C[1] + 8], [D[0], D[1] + 8]], a); poly([B, C, [C[0], C[1] + 8], [B[0], B[1] + 8]], b); }
  function fence(n) {
    for (var x = 0; x < n; x += .34) { var q = iso(x, 0), q2 = iso(x + .34, 0); poly([q, q2, up(q2, 24), up([(q[0] + q2[0]) / 2, (q[1] + q2[1]) / 2], 27), up(q, 24)], ['#e7c79a', '#d8b283', '#c9a271'][Math.round(x * 3) % 3]); }
    for (var y = 0; y < n; y += .34) { var r = iso(0, y), r2 = iso(0, y + .34); poly([r, r2, up(r2, 24), up([(r[0] + r2[0]) / 2, (r[1] + r2[1]) / 2], 27), up(r, 24)], ['#f0d4aa', '#e7c79a', '#dcbb8c'][Math.round(y * 3) % 3]); }
    var win = SS.gardenSeason() === 'winter';   // in winter, snow along the fence foot in place of the flowers (minigames Job 3)
    for (var f = 0; f < 18; f++) { var fp = f < 9 ? iso(.3 + f * .7, .15) : iso(.15, .3 + (f - 9) * .7); if (win) { R(fp[0] - 3, fp[1] - 3, 6, 3, '#ffffff'); R(fp[0] - 2, fp[1] - 4, 4, 1, '#f4f1fb'); continue; } R(fp[0] - 2, fp[1] - 5, 4, 4, '#5c9046'); R(fp[0] - 1, fp[1] - 7, 3, 3, ['#e46f8b', '#ffd56b', '#c8a6d8', '#f39bb0'][f % 4]); }
    if (win) { for (var x2 = 0; x2 < n; x2 += .34) { var s0 = up(iso(x2, 0), 24); R(s0[0] - 1, s0[1] - 2, 9, 2, '#ffffff'); } for (var y2 = 0; y2 < n; y2 += .34) { var s1 = up(iso(0, y2), 24); R(s1[0] - 8, s1[1] - 2, 9, 2, '#ffffff'); } }   // and on its top
  }
  function sky(W, H, t, winter) {
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, winter ? '#b9cbe2' : '#9cc8ea'); g.addColorStop(1, winter ? '#eef3f9' : '#d8ecf6'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    [[30, 50, 16], [170, 58, 20]].forEach(function (cl, i) { var x = (cl[0] + t * .4 * (i + 1)) % (W + 40) - 20; c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.ellipse(x, cl[1], cl[2], cl[2] * .35, 0, 0, 7); c.ellipse(x + cl[2] * .5, cl[1] - 3, cl[2] * .55, cl[2] * .3, 0, 0, 7); c.fill(); });
    [[-4, 52, 62, '#9e5a4e'], [58, 40, 70, '#b46a5a'], [128, 58, 58, '#8f5d6b'], [186, 46, 62, '#a8644f']].forEach(function (b) {
      R(b[0], b[1], b[2], 120, b[3]); R(b[0], b[1] - 3, b[2], 3, winter ? '#ffffff' : '#e9d6c4');
      for (var wx = b[0] + 6; wx < b[0] + b[2] - 10; wx += 16) for (var wy = b[1] + 8; wy < b[1] + 60; wy += 20) { R(wx, wy, 9, 12, '#efe2d2'); R(wx + 1, wy + 1, 7, 10, '#8fb3cc'); R(wx + 1, wy + 1, 3, 4, '#b9d2e2'); }
    });
    // the paving in front of the yard
    R(0, OY + m0n() * TH / 2, W, H, '#bdb7b0');
  }
  var curN = 7; function m0n() { return curN; }
  function mower(px, py, t) {
    codePiece();
    var j = t % 2; c.fillStyle = 'rgba(40,60,30,.3)'; c.beginPath(); c.ellipse(px, py + 4, 16, 5, 0, 0, 7); c.fill();
    R(px - 13, py - 10 + j, 26, 12, '#3b2430'); R(px - 12, py - 9 + j, 24, 10, '#e46f6a'); R(px - 12, py - 9 + j, 24, 3, '#f39089'); R(px - 4, py - 13 + j, 8, 4, '#55313f'); R(px - 3, py - 12 + j, 6, 2, '#8e8a90');
    [[-11, 1], [7, 1]].forEach(function (w) { R(px + w[0], py + w[1], 6, 6, '#2b2226'); R(px + w[0] + 2, py + w[1] + 2, 2, 2, '#8e8a90'); });
    R(px + 9, py - 30, 2, 22, '#55313f'); R(px + 3, py - 32, 14, 3, '#3b2430'); R(px + 4, py - 31, 12, 1, '#6b4250');
  }
  function vacuum(px, py, t) {
    codePiece();
    var j = t % 2; c.fillStyle = 'rgba(90,45,40,.3)'; c.beginPath(); c.ellipse(px, py + 2, 16, 5, 0, 0, 7); c.fill();
    R(px - 14, py - 4 + j, 28, 6, '#3b2430'); R(px - 13, py - 3 + j, 26, 4, '#5d8580');
    R(px - 2, py - 30, 3, 28, '#55313f'); R(px - 9, py - 26, 16, 18, '#3b2430'); R(px - 8, py - 25, 14, 16, '#7fa7a0'); R(px - 8, py - 25, 14, 4, '#a8cbc0'); R(px - 5, py - 18, 8, 6, '#5d8580');
    R(px - 6, py - 34, 12, 4, '#3b2430'); R(px - 5, py - 33, 10, 2, '#6b4250');
  }
  function room(m) {
    var n = m.n;
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) { var a = iso(i, j), b = iso(i + 1, j), cc = iso(i + 1, j + 1), d = iso(i, j + 1); poly([a, b, cc, d], ['#d39a66', '#c88d5a', '#bb8150'][(j * 2 + (i >> 1)) % 3]); c.strokeStyle = '#93603c'; c.beginPath(); c.moveTo(d[0], d[1]); c.lineTo(cc[0], cc[1]); c.stroke(); }
    var A = iso(0, 0), B = iso(n, 0), D = iso(0, n), C = iso(n, n);
    poly([A, D, up(D, 56), up(A, 56)], '#ecc1b2'); poly([A, B, up(B, 56), up(A, 56)], '#d9a596');
    for (var y = 0; y < n; y += .5) { var p = iso(0, y), q = iso(0, y + .25); poly([p, q, up(q, 56), up(p, 56)], '#f3d2c4'); }
    for (var x = 0; x < n; x += .5) { var p2 = iso(x, 0), q2 = iso(x + .25, 0); poly([p2, q2, up(q2, 56), up(p2, 56)], '#e6b7a8'); }
    poly([A, D, up(D, 12), up(A, 12)], '#dcab9c'); poly([A, B, up(B, 12), up(A, 12)], '#c78f82');
    var d0 = iso(4.2, 0), d1 = iso(5.3, 0); poly([d0, d1, up(d1, 42), up(d0, 42)], '#6b4250'); poly([[d0[0] + 2, d0[1] - 1], [d1[0] - 2, d1[1] - 1], up([d1[0] - 2, d1[1]], 39), up([d0[0] + 2, d0[1]], 39)], '#3b2430');
    edge(n, '#7d4c30', '#5e3822');
    poly([iso(1, 1.5), iso(4.4, 1.5), iso(4.4, 4.4), iso(1, 4.4)], '#c78f3e'); poly([iso(1.2, 1.7), iso(4.2, 1.7), iso(4.2, 4.2), iso(1.2, 4.2)], '#e7b75f');
  }
  // Ralph in the vacuum room: { x, y, mode: sit / run / leave / gone, chases, flip }. Room tiles 0 to m.n; the door is on the
  // back wall at x 4.2 to 5.3. Runs at 3 tiles a second, about six times his old slow walk
  var RALPH_NEAR = 1.5, RALPH_RUN = 3, RALPH_CHASES = 2, RALPH_STAY = 8000, DOOR = [4.75, .15];
  function ralphTick(m, now) {
    var R0 = m.ralph && m.ralph.mode ? m.ralph : (m.ralph = { x: 4.6, y: 3.6, mode: 'sit', chases: 0, flip: false, at: now });
    var dt = Math.min(.1, Math.max(0, (now - R0.at) / 1000)); R0.at = now;
    if (R0.mode === 'gone') return R0;
    var n = m.n, tool = m.tool, lo = .6, hi = n - .6;
    if (m.started && R0.mode !== 'leave' && now - m.started >= RALPH_STAY) { R0.mode = 'leave'; R0.tx = DOOR[0]; R0.ty = DOOR[1]; }
    if (m.started && R0.mode === 'sit' && Math.hypot(R0.x - tool[0], R0.y - tool[1]) < RALPH_NEAR) {
      // away from the vacuum: along the line from it through him, kept in the room; a corner if that lands too close to it
      R0.chases++;
      var dx = R0.x - tool[0], dy = R0.y - tool[1], dl = Math.hypot(dx, dy) || 1, tx = Math.max(lo, Math.min(hi, R0.x + dx / dl * 2.4)), ty = Math.max(lo, Math.min(hi, R0.y + dy / dl * 2.4));
      if (Math.hypot(tx - tool[0], ty - tool[1]) < RALPH_NEAR + .4) [[lo, lo], [hi, lo], [lo, hi], [hi, hi]].forEach(function (q) { if (Math.hypot(q[0] - tool[0], q[1] - tool[1]) > Math.hypot(tx - tool[0], ty - tool[1])) { tx = q[0]; ty = q[1]; } });
      R0.mode = 'run'; R0.tx = tx; R0.ty = ty;
    }
    if (R0.mode === 'run' || R0.mode === 'leave') {
      var ex = R0.tx - R0.x, ey = R0.ty - R0.y, el = Math.hypot(ex, ey), step = RALPH_RUN * dt;
      if (el > .01) { var sx = (ex - ey), turn = Math.abs(sx) > .05; if (turn) R0.flip = sx < 0; }   // facing the way he runs: left on screen is flipped
      if (el <= step) {
        R0.x = R0.tx; R0.y = R0.ty;
        if (R0.mode === 'leave') R0.mode = 'gone';
        else if (R0.chases >= RALPH_CHASES) { R0.mode = 'leave'; R0.tx = DOOR[0]; R0.ty = DOOR[1]; }
        else R0.mode = 'sit';
      } else { R0.x += ex / el * step; R0.y += ey / el * step; }
    }
    return R0;
  }
  SS.choreIso = function (x, y) { return iso(x, y); };   // for the checks: where a chore room's tile point shows on the screen
  function cat(who, x, y, pose, flip) { SS.cat(c, who, x, y, { pose: pose, flip: flip, step: Math.floor(performance.now() / 250) }); }   // walking: all the walk frames, one a beat

  SS.drawChore = function (G, W, H) {
    var m = G.menu, ch = m.ch, now = performance.now(), t = Math.floor(now / 250);
    c = G.c; SS.hit(G, 0, 0, W, H, function () {}, { block: true });
    ON = SS.choreArtOn();
    var winter = SS.gardenSeason() === 'winter' || m.id === 'shovel';
    curN = m.n;
    TW = Math.floor((W + 90) / m.n); TH = TW / 2;   // a little wider than the screen, as in the mockup
    OX = W / 2; OY = Math.round(40 + (H - 66 - m.n * TH) / 2) + 14;
    if (m.id === 'water' && !m.end) waterTick(G, m, Math.min(.1, (now - (m.lt || now)) / 1000));
    m.lt = now;
    if (m.pct >= 1 && !m.end) finish(G, m);
    if (m.id === 'vacuum' || m.id === 'dishes' || m.id === 'laundry') { var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a2633'); g.addColorStop(1, '#22171f'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    else sky(W, H, t, winter);
    DRAW[m.id](G, m, W, H, t, now);
    header(W, ch, Math.min(1, m.pct));
    if (m.end) doneCard(G, m, W, H, t, now); else footer(G, W, H, ch.hint);
  };
  var DRAW = {
    mow: function (G, m, W, H, t, now) {
      lawn(m, t);
      // Ralph leaves the yard as soon as it starts (bible, The cats)
      var k = m.started ? Math.min(1, (now - m.started) / 4000) : 0;
      if (k < 1) { var r = iso(1 - k * 2, m.n - .5 + k * 2); cat('ralph', r[0], r[1], k ? (t % 2 ? 'walk1' : 'walk2') : 'sit', true); }
      var q = iso(m.tool[0], m.tool[1]);
      if (ON) { var fr = !!m.faceR, sg = fr ? -1 : 1; pic('lawn-mower', q[0] + 6 * sg, q[1] + 8 + (m.down ? t % 2 : 0), 1, fr); if (!m.end) finger(q[0] + 26 * sg, q[1] - 42); }
      else { mower(q[0], q[1], m.down ? t : 0); if (!m.end) finger(q[0] + 10, q[1] - 31); }
    },
    vacuum: function (G, m, W, H, t, now) {
      room(m);
      m.dust.forEach(function (d, i) { if (d.gone) return; var p = iso(d.x, d.y); if (ON) { pic('dust-bunny', p[0], p[1] + 1, 1); return; } codePiece(); E(p[0], p[1] - 2, 4, 2.5, 'rgba(160,150,150,.85)'); R(p[0] - 2, p[1] - 4, 2, 1, '#d6cfcf'); R(p[0] + 2, p[1] - 3, 1, 1, '#7a7070'); });
      // Ralph runs away from the vacuum (Keegan, Dec 13; spec 005, the chores table): he sits until it comes near, scampers off
      // the other way, and after about two chases (or 8 seconds) runs out of the room for good. He never blocks the dust
      var rl = ralphTick(m, now);
      if (rl.mode !== 'gone') { var r = iso(rl.x, rl.y); cat('ralph', r[0], r[1], rl.mode === 'sit' ? 'sit' : (Math.floor(now / 90) % 2 ? 'walk1' : 'walk2'), rl.flip); }
      var q = iso(m.tool[0], m.tool[1]);
      if (ON) { pic('vacuum', q[0] + 3, q[1] + 3 + (m.down ? t % 2 : 0), 1); if (!m.end) finger(q[0] + 4, q[1] - 50); }
      else { vacuum(q[0], q[1], m.down ? t : 0); if (!m.end) finger(q[0] + 2, q[1] - 33); }
    },
    weed: function (G, m, W, H, t, now) {
      lawn(m, t);
      [[.3, .8], [.3, 2.4], [.3, 4.0]].forEach(function (b) { var a = iso(b[0], b[1]), bb = iso(b[0] + 5.6, b[1]), cc = iso(b[0] + 5.6, b[1] + 1.1), d = iso(b[0], b[1] + 1.1); poly([d, cc, up(cc, 5), up(d, 5)], '#a8683f'); poly([up(a, 5), up(bb, 5), up(cc, 5), up(d, 5)], '#7a5136'); });
      m.weeds.forEach(function (w) {
        var p = iso(w.x, w.y); p[1] -= 5;
        if (w.out) { var k = (now - w.fly) / 600; if (k > 1) return; p[1] -= k * 120; }
        else if (w.pull) p[1] -= w.pull * .6;
        var wob = w.loose && now - w.loose < 400 ? Math.sin(now / 30) * 2 : 0;
        if (ON) { pic(w.pull > 4 || w.out ? 'weed-pulled' : 'weed', p[0] + wob, p[1] + (w.pull > 4 || w.out ? 6 : 3), 1); if (w.tugs > 1 && !w.out) R(p[0] + 8, p[1] - 34, 2, 2, '#e46f8b'); return; }
        codePiece();
        R(p[0] + wob, p[1] - 8, 1, 8, '#4f7f3d'); E(p[0] - 3 + wob, p[1] - 6, 3, 1.5, '#6ea353'); E(p[0] + 3 + wob, p[1] - 8, 3, 1.5, '#5c9046'); E(p[0] + wob, p[1] - 10, 2, 2, '#7bb85a');
        if (w.pull || w.out) { R(p[0], p[1], 1, 4, '#c9a27a'); R(p[0] - 1, p[1] + 3, 1, 2, '#c9a27a'); }
        if (w.tugs > 1 && !w.out) R(p[0] + 4, p[1] - 14, 2, 2, '#e46f8b');
      });
    },
    water: function (G, m, W, H, t, now) {
      lawn(m, t);
      if (!m.winter) [[.4, .8], [.4, 3.4]].forEach(function (b) { var a = iso(b[0], b[1]), bb = iso(b[0] + 5.2, b[1]), cc = iso(b[0] + 5.2, b[1] + 1), d = iso(b[0], b[1] + 1); poly([d, cc, up(cc, 5), up(d, 5)], '#a8683f'); poly([up(a, 5), up(bb, 5), up(cc, 5), up(d, 5)], '#6b452d'); });
      m.plants.forEach(function (q) { var p = iso(q.x, q.y); if (m.winter) { R(p[0] - 5, p[1] - 5, 10, 7, '#c96f45'); R(p[0] - 6, p[1] - 6, 12, 2, '#d98a5c'); R(p[0] - 4, p[1] + 2, 8, 1, '#a8573a'); }   // in its pot on the snow (minigames Job 3)
        SS.drawPlantAt(c, p[0], p[1] - 5, q.row, 3, q.w < 1, false); if (q.w > 0 && q.w < 1) { R(p[0] - 6, p[1] + 2, 12, 2, '#3b2430'); R(p[0] - 6, p[1] + 2, Math.round(12 * q.w), 2, '#7fc4dc'); } if (q.w >= 1) SS.choreSparkle(c, p[0] + 6, p[1] - 18, .35); });
      if (m.can) {
        var cp = iso(m.can[0], m.can[1]);
        if (ON) { pic('watering-can', cp[0] + 25, cp[1] - 10, 1); for (var i2 = 0; i2 < 5; i2++) R(cp[0] + 1 - i2 % 2 * 2, cp[1] - 36 + ((t * 3 + i2 * 5) % 26), 1, 2, '#9fd3ea'); }   // the spout's tip is over the held spot
        else { codePiece(); ICON.water(cp[0] - 10, cp[1] - 34); for (var i = 0; i < 4; i++) R(cp[0] + 8 - i, cp[1] - 22 + ((t * 3 + i * 4) % 14), 1, 2, '#9fd3ea'); }
      }
    },
    rake: function (G, m, W, H, t, now) {
      lawn(m, t);
      var pp = iso(m.pile[0], m.pile[1]), inPile = m.leaves.filter(function (l) { return l.inPile; }).length;
      if (ON) pic('leaf-pile', pp[0], pp[1] + 4, inPile > m.leaves.length / 2 ? 2 : 1);   // grows a whole step past half the leaves
      else { codePiece(); E(pp[0], pp[1] - 2, 6 + inPile * .9, 3 + inPile * .45, '#c96f45'); E(pp[0], pp[1] - 4 - inPile * .3, 4 + inPile * .6, 2 + inPile * .35, '#e8862e'); }
      m.leaves.forEach(function (l) {
        var x = l.x, y = l.y;
        if (l.inPile) { var k = Math.min(1, (now - l.t) / 350); if (k >= 1) return; x = l.fx + (m.pile[0] - l.fx) * k; y = l.fy + (m.pile[1] - l.fy) * k; }
        var p = iso(x, y); if (ON) { pic(LEAF[l.k || 0], p[0], p[1] + 4, 1); return; }
        codePiece(); R(p[0] - 2, p[1] - 1, 4, 2, l.col); R(p[0] - 1, p[1] - 2, 2, 1, l.col);
      });
      if (m.catJump) { var k2 = Math.min(1, (now - m.catJump) / 900); cat('louie', pp[0], pp[1] - 4 - Math.sin(k2 * Math.PI) * 12, k2 < 1 ? 'stand' : 'lie', false); }
      if (m.tool && !m.end) { var q = iso(m.tool[0], m.tool[1]); if (ON) pic('garden-rake', q[0] + 13, q[1] + 2, 1); else { codePiece(); ICON.rake(q[0] - 8, q[1] - 22); } finger(q[0], q[1] - 26); }
    },
    shovel: function (G, m, W, H, t, now) {
      snowGround(m.n); m.ground = 'snow';
      // the back door the path leads to
      var d0 = iso(3, 0), d1 = iso(5, 0); poly([d0, d1, up(d1, 40), up(d0, 40)], '#b9584a'); var e0 = iso(3.4, 0), e1 = iso(4.6, 0); poly([e0, e1, up(e1, 32), up(e0, 32)], '#3d6b5c');
      var piles = 0;
      m.path.forEach(function (s) { var a = iso(s.x, s.y), b = iso(s.x + 1, s.y), cc = iso(s.x + 1, s.y + 1), d = iso(s.x, s.y + 1); if (!s.snow) { piles++; poly([a, b, cc, d], (s.x + s.y) % 2 ? '#c9c1b5' : '#b8ada0'); } else { poly([up(a, 3), up(b, 3), up(cc, 3), up(d, 3)], '#ffffff'); poly([d, cc, up(cc, 3), up(d, 3)], '#dfe4ef'); } });
      // snow piles up at the edges
      var l = iso(2.4, 4), r = iso(5.6, 4);
      if (ON) { if (piles) { var ps = piles > m.path.length / 2 ? 2 : 1; var lp = iso(1.7, 4.4), rp = iso(6.3, 3.6); pic('snow-pile', lp[0], lp[1] + 2, ps); pic('snow-pile', rp[0], rp[1] + 2, ps, true); } }   // a whole step bigger past half the path
      else { codePiece(); E(l[0], l[1] - 3, 4 + piles * .7, 2 + piles * .4, '#ffffff'); E(r[0], r[1] - 3, 4 + piles * .7, 2 + piles * .4, '#ffffff'); }
      if (m.tool && !m.end) { var q = iso(m.tool[0], m.tool[1]); if (ON) pic('snow-shovel', q[0] + 11, q[1] + 2, 1); else { codePiece(); ICON.shovel(q[0] - 8, q[1] - 20); } finger(q[0], q[1] - 24); }
    },
    dishes: function (G, m, W, H, t, now) {
      var cx = W / 2, cy = plateY(G);
      // the sink and the counter
      R(0, cy - 40, W, 110, '#7fa7a0'); R(0, cy - 40, W, 3, '#a8cbc0');
      if (ON) pic('sink', cx, cy + 54, 2); else { codePiece(); R(20, cy - 26, W - 40, 80, '#c7cfd8'); R(24, cy - 22, W - 48, 72, '#9ea8b3'); }
      // the stack (it wobbles but never falls)
      var wob = m.wob && now - m.wob < 700 ? Math.sin((now - m.wob) / 40) * 2 * (1 - (now - m.wob) / 700) : 0;
      if (ON) for (var s2 = 0; s2 < m.stack; s2++) pic('plate-clean', W - 34 + wob * (s2 / 3), cy + 62 - s2 * 5, 1);   // one plate per rinse (the stack picture can't grow plate by plate)
      else for (var s = 0; s < m.stack; s++) { codePiece(); E(W - 38 + wob * (s / 3), cy + 44 - s * 4, 16, 5, '#e6d3b0'); E(W - 38 + wob * (s / 3), cy + 43 - s * 4, 15, 4, '#fff1e2'); }
      if (m.cur < m.plates) {
        var touched = m.spots.some(function (sp) { return sp.left < 1; });
        if (ON) pic(touched ? 'plate-clean' : 'plate-dirty', cx, cy + 30, 2);   // dirty until she touches it, then the spots fade one by one
        else { codePiece(); E(cx, cy + 3, 40, 22, 'rgba(59,36,48,.2)'); E(cx, cy, 40, 22, '#fff1e2'); E(cx, cy, 28, 15, '#f3e6d6'); c.strokeStyle = '#e6d3b0'; c.beginPath(); c.ellipse(cx, cy, 34, 18, 0, 0, 7); c.stroke(); }
        if (!(ON && !touched)) m.spots.forEach(function (sp) { if (sp.left <= 0) return; var sx = cx + Math.cos(sp.a) * sp.r, sy = cy + Math.sin(sp.a) * sp.r * .55; c.globalAlpha = sp.left; E(sx, sy, 5, 3, '#c78f3e'); E(sx + 1, sy - 1, 2, 1.5, '#8e5a37'); c.globalAlpha = 1; });
        var clean = m.spots.every(function (sp) { return sp.left <= 0; });
        if (clean) { SS.choreSparkle(c, cx + 26, cy - 14, .5); txt('TAP TO RINSE', cx, cy + 30, '#fff', 5, 'center'); }
        else if (ON) { for (var b2 = 0; b2 < 3; b2++) pic('suds', cx - 30 + ((t * 7 + b2 * 21) % 60), cy - 8 - (b2 * 5 + t) % 10, 1, b2 % 2 === 1, .9); if (m.down) pic('sponge', m.down.x, m.down.y + 18, 1); }
        else { codePiece(); for (var b = 0; b < 5; b++) E(cx - 30 + ((t * 7 + b * 13) % 60), cy - 20 - (b * 5 + t) % 10, 2, 2, 'rgba(255,255,255,.7)'); }
      }
      if (m.down) finger(m.down.x, m.down.y);
    },
    laundry: function (G, m, W, H, t, now) {
      R(0, 40, W, H, '#c88d5a'); for (var y = 46; y < H; y += 12) R(0, y, W, 1, '#93603c');
      var bx = basketX(G), by = basketY(G);
      if (ON) pic('chore-basket', bx, by + 8, 1);
      else { codePiece(); E(bx, by + 6, 32, 8, 'rgba(59,36,48,.3)'); R(bx - 28, by - 18, 56, 24, '#e6d3b0'); for (var k = -24; k < 28; k += 6) R(bx + k, by - 18, 2, 24, '#d1b98f'); R(bx - 30, by - 20, 60, 4, '#c9a27a'); }
      if (m.cat) cat('louie', bx, by - 12, 'curl', false);
      else if (m.catOut && now - m.catOut < 2500) cat('louie', bx + 48, by + 4, 'sit', false);
      // the stack
      if (ON) for (var s2 = 0; s2 < m.stack; s2++) pic(WEAR[m.items[s2]] + '-folded', W - 42, by + 6 - s2 * 7, 1);
      else for (var s = 0; s < m.stack; s++) { codePiece(); var col = COLS[m.items[s]]; R(W - 64, by - s * 6, 44, 6, '#3b2430'); R(W - 63, by - s * 6 + 1, 42, 4, col); R(W - 63, by - s * 6 + 1, 42, 1, '#fff'); }
      if (m.cur < m.items.length && !m.cat) {
        var it = m.items[m.cur], col2 = COLS[it], cx = W / 2, cy = Math.round(40 + (H - 140) / 2) + 30, f = m.fold, w = f === 0 ? 100 : f === 1 ? 56 : 40, h = f === 0 ? 64 : f === 1 ? 64 : 34;
        if (ON) {   // flat 2x, then folded in half (a real fold), then its folded picture
          var wid = WEAR[it]; if (f === 0) pic(wid + '-flat', cx, cy + 32, 2); else if (f === 1) halfFold(wid + '-flat', cx, cy + 32, 2); else pic(wid + '-folded', cx, cy + 30, 2);
          txt(['FOLD IN HALF', 'FOLD AGAIN', 'ONTO THE STACK'][f], cx, cy + 40, '#fff', 5, 'center');
        } else {
        codePiece();
        R(cx - w / 2 + 2, cy - h / 2 + 3, w, h, 'rgba(59,36,48,.3)'); R(cx - w / 2, cy - h / 2, w, h, col2); R(cx - w / 2, cy - h / 2, w, 3, 'rgba(255,255,255,.4)');
        if (f === 0 && (it === 'shirt' || it === 'sweater')) { R(cx - w / 2 - 18, cy - h / 2, 18, 22, col2); R(cx + w / 2, cy - h / 2, 18, 22, col2); R(cx - 8, cy - h / 2, 16, 4, '#3b2430'); }
        if (f === 0 && it === 'pants') { R(cx - 2, cy - h / 2 + 22, 4, h - 22, '#3b2430'); }
        if (it === 'towel') for (var st = 0; st < 3; st++) R(cx - w / 2, cy + h / 2 - 8 - st * 4, w, 1, 'rgba(255,255,255,.5)');
        c.strokeStyle = INK; c.strokeRect(cx - w / 2 + .5, cy - h / 2 + .5, w - 1, h - 1);
        txt(['FOLD IN HALF', 'FOLD AGAIN', 'ONTO THE STACK'][f], cx, cy + h / 2 + 8, '#fff', 5, 'center');
        }
      } else if (m.cat) txt('LIFT LOUIE OUT FIRST', W / 2, 60, '#fff', 5, 'center');
      if (m.down) finger(m.down.x, m.down.y);
    }
  };
  var COLS = { shirt: '#9cc1b6', pants: '#4f6a9e', towel: '#f3d38a', sweater: '#e46f8b' };

  function doneCard(G, m, W, H, t, now) {
    var e = m.end;
    R(0, 0, W, H, 'rgba(34,23,31,.45)');
    var w = 196, h = e.later ? 84 : 150, x = (W - w) / 2, y = Math.max(40, (H - h) / 2 - 6);   // saved for later: a short card
    R(x + 3, y + 4, w, h, 'rgba(34,23,31,.4)'); R(x, y, w, h, C2.tray); R(x, y + h - 1, w, 1, C2.trayEdge); c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, w - 2, h - 2); c.lineWidth = 1;
    R(x, y, w, 20, P.rose); R(x, y, w, 1, P.roseHi); txt(e.later ? 'SAVED FOR LATER' : m.ch.end, x + w / 2, y + 7, '#fff', 8, 'center');
    if (e.later) { // under a third done: nothing paid, nothing lost, nothing scolds (pillar 3); its sparkle stays on in the home
      vt('Come back to it any time.', x + w / 2, y + 33, '#8e6670', 11, 'center');
      SS.btn(x + 8, y + 60, 86, 'PLAY AGAIN', false, 16, 6); SS.btn(x + 102, y + 60, 86, 'BACK HOME', true, 16, 6);
      SS.hit(G, x + 6, y + 58, 90, 20, function () { SS.choreAgain(G); });
      SS.hit(G, x + 100, y + 58, 90, 20, function () { SS.choreBack(G); });
      return;
    }
    [0, 1, 2].forEach(function (k) { var b = k === 1 ? -3 : 0, pop = (t + k * 2) % 6 === 0 ? 1.1 : 1; sparkleIcon(x + 58 + k * 40, y + 42 + b, k < e.r, k < e.r ? pop : 1); });
    txt(['', 'A GOOD START', 'NICE WORK', 'TIDY JOB'][e.r], x + w / 2, y + 60, C2.trayInk, 7, 'center');
    vt(e.r === 3 ? m.ch.praise : e.r === 2 ? 'Nearly all of it' : 'Every bit helps', x + w / 2, y + 71, '#8e6670', 11, 'center');
    R(x + 48, y + 88, 100, 18, '#fbeedd'); R(x + 48, y + 105, 100, 1, C2.trayEdge);
    if (e.life) { R(x + 63, y + 93, 5, 7, '#c78f3e'); R(x + 62, y + 94, 7, 5, '#c78f3e'); R(x + 63, y + 94, 5, 5, '#f3d38a'); txt(e.paid ? '+' + e.paid : '+0', x + 76, y + 94, C2.trayInk, 8); }
    else txt('JUST FOR FUN', x + w / 2, y + 94, C2.trayInk, 6, 'center');
    vt(e.life ? (e.paid ? 'Paid once a day' : 'Already paid today') : 'No coins in Sandbox', x + w / 2, y + 108, '#8e6670', 10, 'center');
    SS.btn(x + 8, y + 126, 86, 'PLAY AGAIN', false, 16, 6); SS.btn(x + 102, y + 126, 86, 'BACK HOME', true, 16, 6);
    SS.hit(G, x + 6, y + 124, 90, 20, function () { SS.choreAgain(G); });
    SS.hit(G, x + 100, y + 124, 90, 20, function () { SS.choreBack(G); });
  }
  SS.choreIso = function (x, y) { return iso(x, y); };   // for the checks: where a spot shows (after a frame)
  SS.choreWaterTick = function (G, dt) { waterTick(G, G.menu, dt); };
  SS.chorePress = function (G, k) {
    var m = G.menu; if (!m || m.kind !== 'chore') return;
    if (m.end) { if (k === 'a' || k === 'b' || k === 'start') SS.choreBack(G); return; }
    if (k === 'b' || k === 'start') SS.choreDone(G);
  };

  // ---------- finding them in Life: a sparkle on the spot (part D, How she finds them) ----------
  // ready when it's in season and it's been long enough since she last did it properly (or never)
  function firstChores() {
    var out = CHORES.filter(function (c) { return c.every === 1; }).map(function (c) { return c.id; });
    var yard = CHORES.filter(function (c) { return c.yard && c.every > 1 && SS.choreInSeason(c); }).sort(function (a, b) { return (a.seasons || [1, 2, 3, 4]).length - (b.seasons || [1, 2, 3, 4]).length; })[0];   // the season's own first: snow, leaves, then the lawn
    if (yard) out.push(yard.id);
    return out;
  }
  SS.choreReady = function (G, id) {
    var ch = BYID[id]; if (!ch || !SS.choreInSeason(ch)) return false;
    var last = (G.save.choreDone || {})[id] || 0;
    if (!last) {
      // a new save: the daily chores and one in-season yard chore are ready from the first open (minigames Job 1); the rest
      // count from then, as before. Old saves keep their stamp and have no list
      if (!G.save.choreStart) { G.save.choreStart = SS.now().getTime(); G.save.choreFirst = firstChores(); }
      if ((G.save.choreFirst || []).indexOf(id) >= 0) return true;
      last = G.save.choreStart - (ch.every - 1) * DAY;
    }
    return SS.now().getTime() - last >= ch.every * DAY;
  };
  // where each chore's sparkle goes, in lot tiles on floor 1: the yard ones on the open ground (weeding and watering need
  // something planted), the dishes at the sink, vacuuming in the middle of the house, laundry at the basket
  SS.choreSpot = function (G, id) {
    var W = G.W; if (!W) return null;
    var piece = function (test) { var p = W.pieces.filter(function (q) { return test(q, SS.DEF[q.id]); })[0]; if (!p) return null; var f = W.floorOf(p) || 0, h = p.host ? W.hostOf(p) : p; return { f: f, x: h.x + .5, y: h.y + .5, piece: p }; };
    if (id === 'mow' || id === 'rake' || id === 'shovel') { var open = SS.yardTiles(W).filter(function (t) { return t[1] < W.ay; }); if (!open.length) return null; var t = open[Math.floor(open.length / 2)]; return { f: 0, x: t[0] + .5, y: t[1] + .5, yard: true }; }
    if (id === 'weed') { var b = piece(function (q, d) { return d.garden && d.yard === 'out'; }); return b && (b.yard = true, b); }
    if (id === 'water') {
      if (SS.gardenSeason() === 'winter') {   // only what's growing: no sparkle when everything outside rests (minigames Job 3)
        var gp = piece(function (q, d) { return d.plant && !SS.plantResting(W, q); }); if (!gp) return null;
        gp.yard = !W.inside(gp.f, Math.floor(gp.x), Math.floor(gp.y)); return gp;
      }
      var pl = piece(function (q, d) { return d.plant && !SS.plantSheltered(W, q); }); return pl && (pl.yard = true, pl); }
    if (id === 'dishes') return piece(function (q, d) { return d.use === 'sink' && d.row === 'kitchen'; });
    if (id === 'laundry') return piece(function (q) { return q.id === 'laundry-basket'; });
    if (id === 'vacuum') return { f: 0, x: W.ax + W.home.w / 2, y: W.ay + W.home.d - 2 };
    return null;
  };
  // the ready chores she can see right now, each with its spot, the floor square she'd stand on to do it, and its pulse (0 to 1,
  // slow and gentle; the sparkle and the square breathe together). None in Build, a gig, away, a card or the camera
  var INK = '#3b2430';
  SS.choreMarks = function (G) {
    if (G.mode !== 'life' || G.gig || G.away || G.build.on || G.menu || G.hold || G.camera || !G.W) return [];
    var W = G.W, t = performance.now(), out = [];
    CHORES.forEach(function (ch, i) {
      if (!SS.choreReady(G, ch.id)) return;
      var s = SS.choreSpot(G, ch.id); if (!s || s.f !== G.floor || !!s.yard !== !!G.yard) return;
      var tile = [Math.floor(s.x), Math.floor(s.y)];
      if (s.piece) { var u = W.useTiles(s.piece) || [], u0 = u[0]; if (u0) tile = u0.length ? [u0[0], u0[1]] : [u0.x, u0.y]; }
      out.push({ id: ch.id, spot: s, tile: tile, pulse: .5 + Math.sin(t / 650 + i * 1.3) * .5 });
    });
    return out;
  };
  // the floor squares glow softly, drawn on the floor under people and furniture (game.js passes them to the scene as glows)
  SS.choreGlows = function (G) {
    return SS.choreMarks(G).map(function (m) { var a = .4 + m.pulse * .2; return { tiles: [m.tile], col: 'rgba(255,190,72,' + a.toFixed(3) + ')', edge: 'rgba(255,248,226,' + (a + .3).toFixed(3) + ')' }; });
  };
  // the ready chore whose glowing square is this tile, if any: a tap there asks Do it / Not now, as the sparkle does
  SS.choreAtTile = function (G, x, y) {
    var m = SS.choreMarks(G).filter(function (q) { return q.tile[0] === x && q.tile[1] === y; })[0];
    return m ? m.id : null;
  };
  // the sparkle over the spot: bigger than before, with a dark outline so it reads over a busy counter (Keegan, Dec 13)
  SS.drawChoreSparkles = function (G, toScreen) {
    var c0 = G.c;
    SS.choreMarks(G).forEach(function (m) {
      var s = m.spot, q = SS.vp(s.x, s.y, s.f * SS.FH + 26), p = toScreen(q[0], q[1]), k = .78 + m.pulse * .1, x = Math.round(p[0]), y = Math.round(p[1]);
      c0.fillStyle = 'rgba(255,241,200,' + (.3 + m.pulse * .15).toFixed(3) + ')'; c0.beginPath(); c0.arc(x, y, 11, 0, 7); c0.fill();
      c0.fillStyle = INK; c0.beginPath(); for (var j = 0; j < 8; j++) { var r = j % 2 ? 3 * k + 2 : 9 * k + 2.4, an = -Math.PI / 2 + j * Math.PI / 4; c0.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } c0.fill();   // the outline: the same star, a little bigger, in the outline color
      SS.choreSparkle(c0, x, y, k);
      SS.hit(G, x - 12, y - 12, 24, 24, function () { SS.askChore(G, m.id); }, { spot: true });   // a spot in the room: a hunt's question mark wins over it (game.js onTap)
    });
  };
  SS.askChore = function (G, id) {
    var ch = BYID[id];
    G.confirm = { title: ch.title + '?', text: 'About a minute, one thumb. Pays 20 to 40 coins once a day.', options: ['NOT NOW', 'DO IT'], cur: 0, pick: function (i) { if (i === 1) SS.openChore(G, id); } };
  };

  // ---------- Sandbox: the Chores list from the Start menu ----------
  SS.openChoreList = function (G) { G.menu = { kind: 'chores', cur: 0 }; };
  SS.drawChoreList = function (G, W, H) {
    var m = G.menu; c = G.c;
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); SS.hit(G, 0, 0, W, H, function () { G.menu = { kind: 'start', cur: 0 }; });
    var rh = H < 300 ? 22 : 26, w = 196, h = 24 + CHORES.length * rh + 20, x = (W - w) / 2, y = Math.max(4, Math.round((H - h) / 2));
    SS.frame(x, y, w, h); SS.header(x, y, w, 'CHORES', 'JUST FOR FUN');
    SS.hit(G, x, y, w, h, function () {}, { block: true });
    CHORES.forEach(function (ch, i) {
      var ry = y + 23 + i * rh, on = m.cur === i;
      R(x + 6, ry, w - 12, rh - 3, on ? P.blush : P.cell); if (on) R(x + 6, ry, 2, rh - 3, P.rose);
      ICON[ch.id](x + 10, ry + (rh - 22) / 2 + 1);
      txt(ch.title, x + 34, ry + (rh - 10) / 2, P.ink, 6);
      SS.hit(G, x + 6, ry, w - 12, rh - 2, function () { m.cur = i; SS.openChore(G, ch.id); });
    });
    SS.backHint(x + 8, y + h - 16); SS.hit(G, x + 4, y + h - 18, 60, 16, function () { G.menu = { kind: 'start', cur: 0 }; });
  };
  SS.choreListPress = function (G, k) {
    var m = G.menu, n = CHORES.length;
    if (k === 'up') m.cur = (m.cur + n - 1) % n; if (k === 'down') m.cur = (m.cur + 1) % n;
    if (k === 'a') SS.openChore(G, CHORES[m.cur].id); if (k === 'b') G.menu = { kind: 'start', cur: 0 }; if (k === 'start') G.closeMenu();
  };
})();
