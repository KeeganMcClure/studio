// Sarah's Sim: the yard as a design space (spec 005, part A; mockups/yard-v1).
// The yard is the lot's open ground on floor 1, around the house she lives in. It uses the same catalog cards, swatches,
// paint mode and placing as indoor pieces (bible, Decorating). Yard pieces carry `yard: 'out'` (only outdoors) or
// `yard: 'any'` (pots and planters, indoors too); world.js lets them stand on open ground.
// Ground: each open tile is lawn (the default), soil, a path or a patio, painted like a floor in Build. It's kept per home
// in the save, as {'x,y': kind} on the home's record (S.homes[id].ground).
// The Yard view turns the home so the yard faces her, with the walls up, like the mockup; leaving puts the view back.
(function () {
  var C = SS.CATALOG, INK = 'rgba(59,36,48,.85)', P = SS.P;
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; C.push(def); SS.DEF[def.id] = def; return def; }
  function post(M, u, v, h, part, s) { s = s || .1; return M.box(u - s / 2, v - s / 2, s, s, h, 0, part); }

  // ---------- the yard tabs (mockups/yard-v1: beds, paths, fences, decor, structures; seeds and pots come with part B) ----------
  var TABS = SS.YARD_TABS = ['ybeds', 'ypaths', 'yfences', 'ydecor', 'ystruct', 'yseeds', 'ypots'];
  SS.TAB_NAMES.ybeds = 'BEDS AND PLANTERS'; SS.TAB_NAMES.ypaths = 'PATHS AND PATIO'; SS.TAB_NAMES.yfences = 'FENCES AND GATES';
  SS.TAB_NAMES.ydecor = 'GARDEN DECOR'; SS.TAB_NAMES.ystruct = 'STRUCTURES'; SS.TAB_NAMES.yseeds = 'SEEDS'; SS.TAB_NAMES.ypots = 'POTS';
  var baseIcon = SS.tabIcon;
  SS.tabIcon = function (tab, x, y, on) {
    var k = on ? '#fff' : P.ink, k2 = on ? '#ffd9e2' : P.soft;
    var I = {
      ybeds: function () { SS.R(x + 1, y + 5, 11, 5, k); SS.R(x + 2, y + 6, 9, 1, k2); SS.R(x + 3, y + 1, 1, 4, k); SS.R(x + 6, y + 2, 1, 3, k); SS.R(x + 9, y + 1, 1, 4, k); },
      ypaths: function () { SS.R(x + 1, y + 7, 4, 3, k); SS.R(x + 5, y + 4, 4, 3, k); SS.R(x + 9, y + 1, 3, 3, k); },
      yfences: function () { for (var i = 0; i < 4; i++) SS.R(x + 1 + i * 3, y + 1, 2, 9, k); SS.R(x, y + 3, 13, 1, k2); SS.R(x, y + 7, 13, 1, k2); },
      ydecor: function () { SS.R(x + 2, y + 1, 9, 2, k); SS.R(x + 5, y + 3, 3, 6, k); SS.R(x + 3, y + 9, 7, 1, k); },
      yseeds: function () { SS.R(x + 3, y, 7, 10, k); SS.R(x + 4, y + 1, 5, 2, k2); SS.R(x + 6, y + 4, 1, 4, k2); SS.R(x + 5, y + 4, 3, 2, k2); },
      ypots: function () { SS.R(x + 3, y + 6, 7, 4, k); SS.R(x + 2, y + 5, 9, 1, k); SS.R(x + 6, y + 1, 1, 4, k); SS.R(x + 4, y + 1, 2, 2, k); SS.R(x + 7, y + 2, 2, 2, k); },
      ystruct: function () { SS.R(x + 2, y + 5, 9, 5, k); for (var i = 0; i < 4; i++) SS.R(x + 2 + i, y + 4 - i, 9 - i * 2, 1, k); SS.R(x + 5, y + 7, 3, 3, k2); }
    }[tab];
    if (I) I(); else baseIcon(tab, x, y, on);
  };

  // ---------- ground ----------
  // lawn is the lot's own grass; the others are painted over it (spec 005, part A, Ground)
  var GROUND = SS.GROUND_KINDS = [
    ['lawn', 'LAWN', '#86b86e'], ['soil', 'SOIL', '#7a5136'], ['stones', 'STONES', '#c9c1b5'], ['gravel', 'GRAVEL', '#d8cbb6'],
    ['brick', 'BRICK', '#b9584a'], ['patio', 'PATIO', '#d9d1c7'], ['deck', 'DECK', '#b98552']
  ];
  SS.groundOf = function (G) {
    if (!G || G.gig || !G.save) return null;
    var rec = (G.save.homes || {})[G.save.home]; return rec && rec.ground || null;
  };
  // one ground tile, drawn on the lot at (x, y). P is the lot's projection, poly its filler
  SS.drawGroundTile = function (c, kind, x, y, Pf, poly) {
    var q = function (a, b) { return Pf(x + a, y + b); }, quad = function (a0, b0, a1, b1, col) { poly(c, [q(a0, b0), q(a1, b0), q(a1, b1), q(a0, b1)], col); };
    if (SS.artFloor('ground-' + kind) && SS.artTile(c, 'ground-' + kind, null, q(0, 0), q(1, 0), q(0, 1), undefined, [x, y])) return;   // a PixelLab ground texture (spec 012)
    var seed = (x * 7 + y * 13) % 5;
    if (kind === 'soil') {
      quad(0, 0, 1, 1, '#7a5136');
      [[.2, .3], [.6, .2], [.4, .7], [.8, .6]].forEach(function (s, i) { var p = q(s[0], s[1]); R(c, p[0], p[1], 2, 1, i % 2 ? '#5e3b25' : '#93664a'); });
    } else if (kind === 'stones') {
      [[.08, .1, .45, .42], [.55, .5, .92, .9]].forEach(function (s, i) {
        var a = q(s[0], s[1]), b = q(s[2], s[3]), cx = (a[0] + b[0]) / 2, cy = (a[1] + b[1]) / 2;
        c.fillStyle = 'rgba(70,60,50,.25)'; c.beginPath(); c.ellipse(cx, cy + 1, 5.5, 2.8, 0, 0, 7); c.fill();
        c.fillStyle = (seed + i) % 2 ? '#c9c1b5' : '#d6cfc4'; c.beginPath(); c.ellipse(cx, cy, 5, 2.5, 0, 0, 7); c.fill();
        R(c, cx - 2, cy - 1, 3, 1, '#ebe6de');
      });
    } else if (kind === 'gravel') {
      quad(0, 0, 1, 1, '#d8cbb6');
      for (var i = 0; i < 6; i++) { var p = q(((i * 37 + seed * 11) % 90) / 100 + .05, ((i * 53 + seed * 7) % 90) / 100 + .05); R(c, p[0], p[1], 1, 1, i % 2 ? '#b8a88f' : '#efe6d6'); }
    } else if (kind === 'brick') {
      quad(0, 0, 1, 1, '#b9584a');
      for (var r = 1; r < 4; r++) SS.line(c, q(0, r / 4), q(1, r / 4), '#9c463b');
      for (var r2 = 0; r2 < 4; r2++) { var o = r2 % 2 ? .25 : .5; SS.line(c, q(o, r2 / 4), q(o, (r2 + 1) / 4), '#9c463b'); if (o < .5) SS.line(c, q(o + .5, r2 / 4), q(o + .5, (r2 + 1) / 4), '#9c463b'); }
    } else if (kind === 'patio') {
      quad(0, 0, 1, 1, '#d9d1c7');
      SS.line(c, q(.5, 0), q(.5, 1), '#b8ada0'); SS.line(c, q(0, .5), q(1, .5), '#b8ada0');
      SS.line(c, q(0, 0), q(1, 0), '#eee8e0');
    } else if (kind === 'deck') {
      quad(0, 0, 1, 1, '#b98552');
      for (var b2 = 1; b2 < 4; b2++) SS.line(c, q(b2 / 4, 0), q(b2 / 4, 1), '#94653c');
      SS.line(c, q(0, 0), q(1, 0), '#d9a874');
    }
  };
  // the ground layer over the lot's grass (scene.js calls this from drawGround)
  SS.drawYardGround = function (c, W, ground, Pf, poly, look) {
    if (!ground) return;
    for (var k in ground) {
      var q = k.split(','), x = +q[0], y = +q[1], kind = ground[k];
      if (kind === 'lawn' || W.room(0, x, y) || x < 0 || y < 0 || x >= W.lot || y >= W.lot) continue;
      // in winter, soil and gravel lie under the same snow as the lawn and the street; paths, stones, patio and deck stay swept
      // (minigames prompt Dec 11, Job 4): the tile is left clear, so the lawn's snow layer behind it shows through
      if (look && look.snowGround && (kind === 'soil' || kind === 'gravel')) {
        var sp = Pf(x + .3 + ((x + y) % 3) * .15, y + .5); R(c, sp[0], sp[1], 2, 1, kind === 'soil' ? '#7a5136' : '#b9ab95');
        continue;
      }
      SS.drawGroundTile(c, kind, x, y, Pf, poly);
      if (look && look.snow && (x * 5 + y * 11) % 3 === 0) { var s = Pf(x + .4, y + .5); R(c, s[0], s[1], 3, 1, 'rgba(244,241,251,.8)'); }
    }
  };
  // paint one tile with the picked ground; returns true if it changed
  SS.paintGround = function (G, x, y) {
    var W = G.W, kind = G.brush; if (!kind || G.gig) return false;
    if (x < 0 || y < 0 || x >= W.lot || y >= W.lot || W.room(0, x, y)) return false;
    var rec = SS.homeRec(G.save, G.save.home, true), gr = rec.ground || (rec.ground = {}), k = x + ',' + y;
    if ((gr[k] || 'lawn') === kind) return false;
    if (kind === 'lawn') delete gr[k]; else gr[k] = kind;
    G.changed(true); return true;
  };

  // ---------- the Yard view ----------
  function openTiles(W) { var out = []; for (var x = 0; x < W.lot; x++) for (var y = 0; y < W.lot; y++) if (!W.room(0, x, y)) out.push([x, y]); return out; }
  SS.yardTiles = openTiles;
  // the street is always on the lot's far +y side (the front path runs there), so the back yard faces her at half a turn
  var BACK = 2;
  SS.enterYard = function (G) {
    if (G.yard || G.gig || G.build.on || G.screen !== 'home') return;
    G.deselect(); G.bubble = null; G.meters = null; G.hold = null; G.group = null; G.copy = null;
    G.yard = { k: SS.view.k, walls: G.walls, floor: G.floor, cam: { x: G.cam.x, y: G.cam.y, zoom: G.cam.zoom } };
    var W = G.W, tiles = openTiles(W);
    // the Philly yard starts as a plain lawn with a fence down the side (spec 005, part A, Claude default), set up the first
    // time she goes out; they're ordinary pieces she can move, recolor or put away
    var rec = SS.homeRec(G.save, G.save.home, true);
    if (G.save.home === 'philly' && !rec.yardSet) {
      rec.yardSet = true;
      var fence = [];
      for (var fy = 0; fy < W.ay; fy++) fence.push([W.lot - 1, fy, 1]);   // along the far side, as in the mockup: the near sides stay open to see in
      fence.forEach(function (q) { var cand = { id: 'board-fence', f: 0, x: q[0], y: q[1], r: q[2] }; if (W.check(cand).ok) W.add({ id: 'board-fence', f: 0, x: q[0], y: q[1], r: q[2], sw: 0 }); });
      G.changed(true);
    }
    if (G.floor) { G.cam.y += G.floor * SS.FH; G.floor = 0; }
    SS.view.k = BACK; G.walls = 'up';
    // the middle of the open ground nearest her, between the top bar and the tray
    // the ground right behind the house (the back yard), or all the open ground on a lot with none behind
    var near = tiles.filter(function (t) { return t[1] < W.ay && t[0] >= W.ax - 1 && t[0] <= W.ax + W.home.w; });
    if (!near.length) near = tiles.slice();
    var cx = 0, cy = 0; near.forEach(function (n) { cx += n[0] + .5; cy += n[1] + .5; }); cx /= near.length; cy /= near.length;
    G.tray.open = true; if (TABS.indexOf(G.tray.tab) < 0) { G.tray.tab = TABS[0]; G.tray.page = 0; }
    // the same zoom as the home, at 1x, 2x or 3x like any pinch, so the pixels stay even (Keegan, Dec 9 sweep, F 83)
    G.cam.zoom = Math.max(1, Math.min(3, Math.round(G.zoomTo || G.cam.zoom))); G.zoomTo = null;
    var q = SS.vp(cx, cy, 0), vc = (22 + G.H - SS.TRAY_H[G.trayState()]) / 2;
    G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1] + (G.H / 2 - vc) / G.cam.zoom;
    if (G.clampCam) G.clampCam();
    G.changed(true, true);
    G.toast('THE YARD', 900, G.mode === 'life' ? 'Lay it out with beds, paths, fences and a patio.' : null);
  };
  SS.leaveYard = function (G) {
    var Y = G.yard; if (!Y) return;
    G.yard = null; G.brush = null; G.deselect(); G.hold = null;
    SS.view.k = Y.k; G.walls = Y.walls; G.floor = Y.floor < G.W.floors ? Y.floor : 0;
    G.cam.x = Y.cam.x; G.cam.y = Y.cam.y; G.cam.zoom = Y.cam.zoom;
    if (SS.TABS.indexOf(G.tray.tab) < 0) { G.tray.tab = SS.TABS[0]; G.tray.page = 0; }
    if (G.clampCam) G.clampCam();
    G.changed(true, true);
  };

  // the Paths tab's cards: ground to paint, then the path and patio pieces
  SS.yardGroundCards = function () { return GROUND.map(function (g) { return { ground: g[0], name: g[1], col: g[2] }; }); };
  SS.drawGroundCard = function (G, it, sx, sy, ch) {
    var c = G.c, on = G.brush === it.ground; ch = ch || 27;
    R(c, sx, sy, 55, ch, on ? '#fde3ea' : P.cell); R(c, sx, sy + ch - 1, 55, 1, P.trayEdge); sy += Math.round((ch - 27) / 2);   // a roomier card: the same, in its middle (Dec 10 Job 8)
    // a small diamond of the ground
    var cx = sx + 14, cy = sy + 12, Pf = function (a, b) { return [cx + (a - b) * 10, cy + (a + b - 1) * 5]; };
    var poly = function (cc, pts, col) { cc.fillStyle = col; cc.beginPath(); pts.forEach(function (p, i) { if (i) cc.lineTo(p[0], p[1]); else cc.moveTo(p[0], p[1]); }); cc.closePath(); cc.fill(); };
    poly(c, [Pf(0, 0), Pf(1, 0), Pf(1, 1), Pf(0, 1)], '#86b86e');
    if (it.ground !== 'lawn') SS.drawGroundTile(c, it.ground, 0, 0, Pf, poly);
    SS.txt(it.name, sx + 41, sy + 10, P.ink, 4, 'center');
    if (on) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx + 1, sy + 1, 53, 25); c.lineWidth = 1; }
  };
  SS.pickGround = function (G, kind) {
    G.deselect(); G.hold = null;
    G.brush = G.brush === kind ? null : kind;
    if (G.brush) G.toast('TAP OR DRAG ON THE YARD', 1100, 'Tap the card again when you\'re done.');
  };

  // ---------- the pieces (mockups/yard-v1; Rich detail, boxes in local space so all four turns work) ----------
  var WOOD = [{ wood: '#a8683f', soil: '#6b452d' }, { wood: '#8e5a37', soil: '#5e3b25' }, { wood: '#cf9d68', soil: '#6b452d' }, { wood: '#7fa7a0', soil: '#5e3b25' }, { wood: '#f3e6d6', soil: '#6b452d' }];
  function bed(M, w) {
    M.shadow(.02, .05, w - .04, .9);
    var b = M.box(.04, .08, w - .08, .84, 9, 0, 'wood');
    M.on(b, function (c) { for (var k = 1; k < 3; k++) SS.line(c, M.p(.04, .92, k * 3), M.p(w - .04, .92, k * 3), 'rgba(59,36,48,.35)'); });
    M.box(.12, .16, w - .24, .68, 1, 8, 'soil', { line: false, tex: 'none' });
    snowTop(M, .12, .16, w - .24, .68, 9);
  }
  // winter snow on top of an outdoor piece (spec 005, part B, Seasons; mockups/yard-v1 frame 3), not on its card
  function snowTop(M, u, v, w, d, h) {
    if (!M.inst || String(M.inst.uid).indexOf('thumb') === 0 || SS.gardenSeason() !== 'winter') return;
    var Wn = SS.G && SS.G.W; if (Wn && Wn.byUid && Wn.byUid[M.inst.uid] && SS.shelteredPiece && SS.shelteredPiece(Wn, M.inst)) return;   // under cover (Job 4)
    M.spr(u + w / 2, v + d / 2, h, function (c) { var a = M.p(u, v, h), b = M.p(u + w, v, h), e = M.p(u + w, v + d, h), f = M.p(u, v + d, h); c.fillStyle = '#f4f1fb'; c.beginPath(); c.moveTo(a[0], a[1] - 1); c.lineTo(b[0], b[1] - 1); c.lineTo(e[0], e[1] - 1); c.lineTo(f[0], f[1] - 1); c.closePath(); c.fill(); }, [Math.max(w, d) / 2, 2]);
  }
  SS.snowTop = snowTop;
  add({ id: 'raised-bed', name: 'Raised bed', tab: 'ybeds', yard: 'out', w: 2, d: 1, kind: 'floor', h: 10, price: 120, garden: 2, top: 9, spots: [[.5, .5], [1.5, .5]],
    parts: [['wood', 'wood'], ['soil', 'fab']], swatches: WOOD, draw: function (M) { bed(M, 2); } });
  add({ id: 'long-bed', name: 'Long raised bed', tab: 'ybeds', yard: 'out', w: 3, d: 1, kind: 'floor', h: 10, price: 170, garden: 3, top: 9, spots: [[.5, .5], [1.5, .5], [2.5, .5]],
    parts: [['wood', 'wood'], ['soil', 'fab']], swatches: WOOD, draw: function (M) { bed(M, 3); } });
  add({ id: 'planter-box', name: 'Planter box', tab: 'ybeds', yard: 'any', w: 1, d: 1, kind: 'floor', h: 14, price: 70, garden: 1, top: 13, spots: [[.5, .5]],
    parts: [['box', 'wood'], ['soil', 'fab']], swatches: [{ box: '#e46f8b', soil: '#6b452d' }, { box: '#7fa7a0', soil: '#5e3b25' }, { box: '#f3e6d6', soil: '#6b452d' }, { box: '#4f6a9e', soil: '#6b452d' }, { box: '#a8683f', soil: '#5e3b25' }],
    draw: function (M) {
      M.shadow(.12, .12, .76, .76);
      [[.14, .14], [.78, .14], [.14, .78], [.78, .78]].forEach(function (q) { M.box(q[0], q[1], .08, .08, 4, 0, 'box', { hi: false }); });
      M.box(.12, .12, .76, .76, 10, 4, 'box');
      M.box(.2, .2, .6, .6, 1, 13, 'soil', { line: false, tex: 'none' });
    } });
  add({ id: 'clay-pot', name: 'Big clay pot', tab: 'ybeds', yard: 'any', w: 1, d: 1, kind: 'floor', h: 14, price: 40, garden: 1, top: 13, spots: [[.5, .5]],
    parts: [['pot', 'metal']], swatches: [{ pot: '#c96f45' }, { pot: '#e6d3b0' }, { pot: '#7fa7a0' }, { pot: '#3b3236' }, { pot: '#e46f8b' }],
    draw: function (M) {
      M.eshadow(.5, .55, 7);
      M.cyl(.5, .5, .24, 10, 0, 'pot'); M.cyl(.5, .5, .28, 3, 10, 'pot');
      M.spr(.5, .5, 13, function (c, x, y) { c.fillStyle = '#6b452d'; c.beginPath(); c.ellipse(x, y, 5, 2, 0, 0, 7); c.fill(); }, [.2, 2]);
    } });
  add({ id: 'half-barrel', name: 'Half-barrel planter', tab: 'ybeds', yard: 'any', w: 1, d: 1, kind: 'floor', h: 14, price: 60, garden: 1, top: 12, spots: [[.5, .5]],
    parts: [['wood', 'wood'], ['bands', 'metal']], swatches: [{ wood: '#8e5a37', bands: '#3b3236' }, { wood: '#cf9d68', bands: '#55311d' }, { wood: '#a8683f', bands: '#7d7f86' }, { wood: '#5e3b25', bands: '#c78f3e' }],
    draw: function (M) {
      M.eshadow(.5, .55, 9);
      var b = M.cyl(.5, .5, .38, 12, 0, 'wood');
      M.on(b, function (c) { var B = M.ramp('bands'); [3, 9].forEach(function (h) { var a = M.p(.5, .5, h); R(c, a[0] - 8, a[1] + 2, 16, 1, B[1]); }); });
      M.spr(.5, .5, 12, function (c, x, y) { c.fillStyle = '#6b452d'; c.beginPath(); c.ellipse(x, y, 7, 3, 0, 0, 7); c.fill(); }, [.3, 2]);
    } });

  // paths and patio pieces (the ground itself is painted from the same tab)
  add({ id: 'patio-step', name: 'Wide stone step', tab: 'ypaths', yard: 'out', w: 2, d: 1, kind: 'rug', h: 3, price: 60,
    parts: [['stone', 'metal']], swatches: [{ stone: '#d9d1c7' }, { stone: '#c9b89c' }, { stone: '#b0aaa3' }, { stone: '#e6d3b0' }],
    draw: function (M) { M.box(.05, .1, 1.9, .8, 3, 0, 'stone'); } });
  add({ id: 'outdoor-rug', name: 'Outdoor rug', tab: 'ypaths', yard: 'out', w: 2, d: 2, kind: 'rug', h: 1, price: 80,
    parts: [['rug', 'fab'], ['stripe', 'fab']], swatches: [{ rug: '#7fa7a0', stripe: '#fff1e2' }, { rug: '#e46f8b', stripe: '#fff1e2' }, { rug: '#f3d38a', stripe: '#c96f45' }, { rug: '#4f6a9e', stripe: '#f3e6d6' }],
    draw: function (M) {
      var r = M.box(.1, .1, 1.8, 1.8, 1, 0, 'rug');
      M.on(r, function (c) { var S = M.ramp('stripe'); [.4, .8, 1.2, 1.6].forEach(function (u) { SS.line(c, M.p(u, .15, 1), M.p(u, 1.85, 1), S[1]); }); });
    } });

  // fences and gates: one tile wide, standing along the tile's back edge (turn them like any piece)
  function pickets(M, part, h, gap) {
    M.box(.02, .44, .96, .05, 2, h * .3, part, { hi: false }); M.box(.02, .44, .96, .05, 2, h * .75, part, { hi: false });
    for (var u = .06; u < .98; u += gap) M.box(u, .48, gap * .6, .06, h, 0, part);
  }
  add({ id: 'picket-fence', name: 'Picket fence', tab: 'yfences', yard: 'out', w: 1, d: 1, kind: 'floor', h: 20, price: 30,
    parts: [['wood', 'wood']], swatches: [{ wood: '#fff1e2' }, { wood: '#e6d3b0' }, { wood: '#7fa7a0' }, { wood: '#e46f8b' }, { wood: '#a8683f' }],
    draw: function (M) { pickets(M, 'wood', 18, .18); } });
  add({ id: 'board-fence', name: 'Tall board fence', tab: 'yfences', yard: 'out', w: 1, d: 1, kind: 'floor', h: 34, price: 40,
    parts: [['wood', 'wood']], swatches: [{ wood: '#d9b48a' }, { wood: '#a8683f' }, { wood: '#8e5a37' }, { wood: '#7d7f86' }, { wood: '#f3e6d6' }],
    draw: function (M) {
      post(M, .05, .5, 34, 'wood', .08); post(M, .95, .5, 34, 'wood', .08);
      var b = M.box(.02, .46, .96, .07, 30, 2, 'wood');
      M.on(b, function (c) { if (!M.vis('+v') && !M.vis('-v')) return; for (var u = .14; u < .96; u += .14) SS.line(c, M.p(u, .53, 2), M.p(u, .53, 32), 'rgba(59,36,48,.3)'); });
    } });
  add({ id: 'iron-railing', name: 'Iron railing', tab: 'yfences', yard: 'out', w: 1, d: 1, kind: 'floor', h: 22, price: 50,
    parts: [['iron', 'metal']], swatches: [{ iron: '#3b3236' }, { iron: '#3d6b5c' }, { iron: '#fff1e2' }, { iron: '#55311d' }],
    draw: function (M) {
      M.box(.02, .48, .96, .04, 2, 19, 'iron', { hi: false }); M.box(.02, .48, .96, .04, 1, 3, 'iron', { hi: false });
      for (var u = .08; u < .98; u += .14) M.box(u, .48, .03, .03, 21, 0, 'iron', { hi: false });
    } });
  add({ id: 'garden-gate', name: 'Garden gate', tab: 'yfences', yard: 'out', w: 1, d: 1, kind: 'floor', h: 24, price: 60, gate: true,
    parts: [['wood', 'wood'], ['latch', 'metal']], swatches: [{ wood: '#fff1e2', latch: '#3b3236' }, { wood: '#7fa7a0', latch: '#3b3236' }, { wood: '#a8683f', latch: '#c78f3e' }, { wood: '#e46f8b', latch: '#3b3236' }],
    draw: function (M) {
      post(M, .05, .5, 26, 'wood', .1); post(M, .95, .5, 26, 'wood', .1);
      pickets(M, 'wood', 20, .2);
      M.spr(.82, .55, 12, function (c, x, y) { var L = M.ramp('latch'); R(c, x - 2, y, 4, 2, L[1]); }, [.05, 3]);
    } });
  add({ id: 'hedge', name: 'Low hedge', tab: 'yfences', yard: 'out', w: 1, d: 1, kind: 'floor', h: 18, price: 45, moves: 'sway',
    parts: [['leaf', 'fab']], swatches: [{ leaf: '#5f9a54' }, { leaf: '#4f8a5c' }, { leaf: '#7aa85a' }, { leaf: '#3d6b4c' }],
    draw: function (M) {
      M.shadow(.04, .2, .92, .62);
      var b = M.box(.04, .22, .92, .56, 16, 0, 'leaf');
      M.on(b, function (c) { var L = M.ramp('leaf'); for (var i = 0; i < 9; i++) { var p = M.p(.1 + (i % 5) * .2, .78, 3 + Math.floor(i / 5) * 7 + (i % 2) * 2); R(c, p[0], p[1], 2, 2, i % 2 ? L[0] : L[2]); } });
    } });

  // garden decor
  add({ id: 'birdbath', name: 'Birdbath', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 24, price: 90,
    parts: [['stone', 'metal']], swatches: [{ stone: '#e6e1da' }, { stone: '#c9b89c' }, { stone: '#9cc1b6' }, { stone: '#e46f8b' }],
    draw: function (M, t) {
      M.eshadow(.5, .55, 7);
      M.cyl(.5, .5, .16, 2, 0, 'stone'); M.cyl(.5, .5, .06, 16, 2, 'stone'); M.cyl(.5, .5, .32, 3, 18, 'stone');
      M.spr(.5, .5, 21, function (c, x, y) {
        c.fillStyle = '#7fc4dc'; c.beginPath(); c.ellipse(x, y, 6, 2.5, 0, 0, 7); c.fill(); R(c, x - 3, y - 1, 3, 1, '#d6f1fa');
        if (M.props()) { R(c, x + 3, y - 5, 4, 3, '#b9584a'); R(c, x + 6, y - 5, 2, 1, '#f3d38a'); R(c, x + 3, y - 6, 2, 1, '#9c463b'); R(c, x + 4, y - 4, 1, 1, INK); }
      }, [.3, 8]);
    } });
  add({ id: 'garden-bench', name: 'Garden bench', tab: 'ydecor', yard: 'any', w: 2, d: 1, kind: 'floor', h: 24, price: 160, use: 'chair', seat: 11,
    parts: [['wood', 'wood'], ['iron', 'metal']], swatches: [{ wood: '#cf9d68', iron: '#3b3236' }, { wood: '#a8683f', iron: '#3d6b5c' }, { wood: '#fff1e2', iron: '#3b3236' }, { wood: '#7fa7a0', iron: '#55311d' }],
    draw: function (M) {
      M.shadow(.08, .2, 1.84, .6);
      [[.12, .25], [1.8, .25], [.12, .68], [1.8, .68]].forEach(function (q) { M.box(q[0], q[1], .07, .07, 10, 0, 'iron', { hi: false }); });
      var s = M.box(.1, .25, 1.8, .5, 2, 10, 'wood');
      M.on(s, function (c) { [.42, .58].forEach(function (v) { SS.line(c, M.p(.1, v, 12), M.p(1.9, v, 12), 'rgba(59,36,48,.3)'); }); });
      M.box(.1, .2, 1.8, .06, 4, 16, 'wood'); M.box(.1, .2, 1.8, .06, 4, 21, 'wood');
      M.box(.12, .2, .07, .06, 14, 10, 'iron', { hi: false }); M.box(1.81, .2, .07, .06, 14, 10, 'iron', { hi: false });
    } });
  add({ id: 'bistro-set', name: 'Bistro table and chairs', tab: 'ydecor', yard: 'any', w: 2, d: 1, kind: 'floor', h: 22, price: 180,
    parts: [['iron', 'metal'], ['seat', 'fab']], swatches: [{ iron: '#3b3236', seat: '#e46f8b' }, { iron: '#3d6b5c', seat: '#f3e6d6' }, { iron: '#fff1e2', seat: '#7fa7a0' }, { iron: '#4f6a9e', seat: '#f3d38a' }],
    draw: function (M) {
      M.shadow(.1, .15, 1.8, .7);
      M.cyl(1, .5, .04, 16, 0, 'iron'); M.cyl(1, .5, .3, 2, 16, 'iron');
      if (M.props()) M.spr(1.05, .45, 18, function (c, x, y) { R(c, x - 1, y - 5, 3, 5, '#fff1e2'); R(c, x - 1, y - 7, 3, 2, '#e46f8b'); }, [.05, 8]);
      [.35, 1.65].forEach(function (u) {
        [[u - .14, .36], [u + .1, .36], [u - .14, .6], [u + .1, .6]].forEach(function (q) { M.box(q[0], q[1], .04, .04, 10, 0, 'iron', { hi: false }); });
        M.cyl(u, .5, .17, 2, 10, 'seat');
        M.box(u - .15, .3, .3, .04, 10, 12, 'iron', { hi: false });
      });
    } });
  add({ id: 'light-post', name: 'String-light post', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 50, price: 70, lamp: true, use: 'lamp', moves: 'glow',
    parts: [['post', 'wood']], light: { u: .5, v: .5, h: 44, r: 56 },
    swatches: [{ post: '#55311d' }, { post: '#3b3236' }, { post: '#fff1e2' }, { post: '#a8683f' }],
    draw: function (M, t) {
      M.eshadow(.5, .5, 4);
      post(M, .5, .5, 46, 'post', .08);
      M.spr(.5, .5, 46, function (c, x, y) {
        var on = M.inst && M.inst.lit;
        c.strokeStyle = INK; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 7, y + 6, x - 14, y + 2); c.moveTo(x, y); c.quadraticCurveTo(x + 7, y + 6, x + 14, y + 2); c.stroke();
        [[-11, 3], [-6, 4], [6, 4], [11, 3]].forEach(function (b) { R(c, x + b[0], y + b[1], 2, 3, on ? '#fff3c4' : '#f3d38a'); if (on) R(c, x + b[0] - 1, y + b[1] - 1, 4, 5, 'rgba(255,214,140,.35)'); });
      }, [.3, 8]);
    } });
  // their own garden gnome, from Keegan's photos (Dec 6): one of their real things, so it keeps its real colors
  add({ id: 'garden-gnome', name: 'Garden gnome', tab: 'ydecor', yard: 'any', w: 1, d: 1, kind: 'small', h: 16, price: 30, real: true,
    parts: [], swatches: [{}],
    draw: function (M) {
      M.spr(.5, .5, 0, function (c, x, y) {
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 4, 1.5, 0, 0, 7); c.fill();
        R(c, x - 3, y - 2, 6, 2, '#6b5a4a');                                   // the little base
        R(c, x - 3, y - 8, 6, 6, '#3d6b5c'); R(c, x - 2, y - 7, 1, 4, '#5b8a78');   // green coat
        R(c, x - 2, y - 11, 4, 4, '#f6ead0'); R(c, x - 2, y - 10, 4, 3, '#fff6ea'); // white beard
        R(c, x - 1, y - 12, 3, 1, '#e8b98f');                                  // face
        R(c, x - 2, y - 14, 5, 2, '#d2363c'); R(c, x - 1, y - 16, 3, 2, '#d2363c'); R(c, x, y - 17, 1, 1, '#d2363c');   // the pointed red hat
      }, [.1, 18]);
    } });
  // more of their real things (Dec 6): yard pieces in the yard's decor tab, like the gnome, keeping their real colors
  add({ id: 'fairy-stump', name: 'Fairy stump', tab: 'ydecor', yard: 'any', w: 1, d: 1, kind: 'small', h: 16, price: 30, real: true,
    parts: [], swatches: [{}],
    draw: function (M) { // a pale weathered stump made into a fairy house: a little stone door, windows, moss and mushrooms
      M.spr(.5, .5, 0, function (c, x, y) {
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 2.5, 0, 0, 7); c.fill();
        R(c, x - 7, y - 13, 14, 13, '#cdbf9e'); R(c, x - 7, y - 13, 3, 13, '#e2d6b8'); R(c, x + 5, y - 13, 2, 13, '#a99a7a');
        R(c, x - 7, y - 15, 14, 2, '#e9dfc6'); for (var k = -5; k < 6; k += 3) R(c, x + k, y - 12, 1, 10, 'rgba(110,90,60,.25)');   // the top ring, the bark
        R(c, x - 2, y - 7, 4, 7, '#8d8a98'); R(c, x - 1, y - 6, 2, 6, '#5a5060');   // the stone arched door
        R(c, x + 3, y - 11, 2, 2, '#f3b04a'); R(c, x - 5, y - 11, 2, 2, '#f3b04a');  // the warm little windows
        R(c, x - 8, y - 2, 16, 2, '#5f8a4a'); R(c, x - 6, y - 14, 4, 2, '#6f9a54');  // moss
        R(c, x - 9, y - 4, 3, 2, '#d2363c'); R(c, x - 8, y - 2, 1, 2, '#fff6ea'); R(c, x + 6, y - 3, 3, 2, '#d2363c'); R(c, x + 7, y - 1, 1, 1, '#fff6ea');   // mushrooms
      }, [.3, 16]);
    } });
  add({ id: 'garden-goose', name: 'Garden goose', tab: 'ydecor', yard: 'any', w: 1, d: 1, kind: 'small', h: 20, price: 30, real: true,
    parts: [], swatches: [{}],
    draw: function (M) { // their white porch goose dressed as a gardener: straw hat, striped shirt, overalls, a trowel and a pot
      M.spr(.5, .5, 0, function (c, x, y) {
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 5, 2, 0, 0, 7); c.fill();
        R(c, x - 2, y - 2, 2, 2, '#f39a3a'); R(c, x + 1, y - 2, 2, 2, '#f39a3a');   // feet
        R(c, x - 4, y - 10, 8, 8, '#4f6a9e'); R(c, x - 4, y - 10, 2, 8, '#6683b8');  // the overalls
        R(c, x - 3, y - 12, 6, 2, '#fff6ea'); R(c, x - 3, y - 11, 6, 1, '#7d93c4');  // the striped shirt
        R(c, x - 1, y - 17, 3, 6, '#fbf6ef'); R(c, x - 2, y - 18, 4, 3, '#fbf6ef');  // the long white neck and head
        R(c, x - 4, y - 17, 2, 1, '#f39a3a'); R(c, x, y - 17, 1, 1, '#2f2228');      // beak, eye
        R(c, x - 3, y - 20, 7, 2, '#e8c96a'); R(c, x - 1, y - 21, 3, 1, '#e8c96a'); R(c, x - 1, y - 20, 3, 1, '#2f3f6a');   // the straw hat and its navy bow
        R(c, x + 4, y - 8, 3, 3, '#c96f45'); R(c, x + 4, y - 10, 3, 2, '#5f8a4a');   // the flower pot
        R(c, x - 6, y - 8, 1, 4, '#8d8a98');                                          // the trowel
      }, [.15, 22]);
    } });
  add({ id: 'garden-lantern', name: 'Garden lantern', tab: 'ydecor', yard: 'any', w: 1, d: 1, kind: 'floor', h: 16, price: 50, lamp: true, use: 'lamp', moves: 'glow',
    parts: [['metal', 'metal']], light: { u: .5, v: .5, h: 10, r: 34 },
    swatches: [{ metal: '#3b3236' }, { metal: '#c78f3e' }, { metal: '#3d6b5c' }, { metal: '#fff1e2' }],
    draw: function (M) {
      M.eshadow(.5, .55, 5);
      M.box(.36, .36, .28, .28, 2, 0, 'metal');
      var g = M.box(.39, .39, .22, .22, 10, 2, '#f3d38a', { tex: 'none' });
      M.on(g, function (c) { if (M.inst && M.inst.lit) { var p = M.p(.5, .5, 7); R(c, p[0] - 2, p[1] - 3, 4, 5, '#fff6d8'); } });
      M.box(.34, .34, .32, .32, 2, 12, 'metal'); M.box(.46, .46, .08, .08, 3, 14, 'metal');
    } });
  add({ id: 'bird-feeder', name: 'Bird feeder', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 40, price: 45,
    parts: [['feeder', 'wood']], swatches: [{ feeder: '#e46f8b' }, { feeder: '#7fa7a0' }, { feeder: '#f3d38a' }, { feeder: '#a8683f' }],
    draw: function (M) {
      M.eshadow(.5, .5, 3);
      post(M, .5, .5, 30, '#3b3236', .05);
      M.box(.36, .36, .28, .28, 8, 28, 'feeder');
      M.box(.32, .32, .36, .36, 2, 36, 'feeder');
      if (M.props()) M.spr(.5, .62, 28, function (c, x, y) { R(c, x + 2, y - 4, 3, 3, '#4f6a9e'); R(c, x + 4, y - 4, 1, 1, '#f3d38a'); }, [.05, 4]);
    } });
  add({ id: 'sundial', name: 'Sundial', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 16, price: 80,
    parts: [['stone', 'metal'], ['dial', 'metal']], swatches: [{ stone: '#e6e1da', dial: '#c78f3e' }, { stone: '#c9b89c', dial: '#7d7f86' }, { stone: '#9cc1b6', dial: '#c78f3e' }, { stone: '#d9b48a', dial: '#3b3236' }],
    draw: function (M) {
      M.eshadow(.5, .55, 6);
      M.box(.34, .34, .32, .32, 12, 0, 'stone'); M.box(.28, .28, .44, .44, 2, 12, 'stone');
      M.spr(.5, .5, 14, function (c, x, y) { var D = M.ramp('dial'); R(c, x - 3, y, 7, 1, D[1]); R(c, x, y - 3, 1, 3, D[2]); }, [.2, 4]);
    } });

  // structures
  add({ id: 'greenhouse', name: 'Greenhouse', tab: 'ystruct', yard: 'out', w: 2, d: 2, kind: 'floor', h: 44, price: 900, greenhouse: true, garden: 6, top: 12, spots: [[.35, .5], [.35, 1], [.35, 1.5], [1.65, .5], [1.65, 1], [1.65, 1.5]],
    parts: [['frame', 'metal'], ['table', 'wood']], swatches: [{ frame: '#fff1e2', table: '#a8683f' }, { frame: '#3d6b5c', table: '#cf9d68' }, { frame: '#3b3236', table: '#a8683f' }, { frame: '#e46f8b', table: '#f3e6d6' }],
    draw: function (M) {
      M.shadow(0, 0, 2, 2);
      M.box(.04, .04, 1.92, 1.92, 3, 0, 'table');
      // the planting tables inside, then the glass over them
      M.box(.15, .15, .4, 1.7, 9, 3, 'table'); M.box(1.45, .15, .4, 1.7, 9, 3, 'table');
      [[.35, .5], [.35, 1], [.35, 1.5], [1.65, .5], [1.65, 1], [1.65, 1.5]].forEach(function (q) { M.spr(q[0], q[1], 12, function (c, x, y) { c.fillStyle = '#6b452d'; c.beginPath(); c.ellipse(x, y, 3, 1.3, 0, 0, 7); c.fill(); }, [.1, 2]); });   // a soil patch for each spot
      var g = M.box(.04, .04, 1.92, 1.92, 30, 3, 'rgba(214,241,250,.38)', { tex: 'none', cols: ['rgba(230,248,252,.45)', 'rgba(190,226,236,.38)', 'rgba(170,210,226,.42)'] });
      M.on(g, function (c) {
        var F = M.ramp('frame');
        [0.04, .68, 1.32, 1.96].forEach(function (u) { SS.line(c, M.p(u, 1.96, 3), M.p(u, 1.96, 33), F[1]); });
        [0.04, .68, 1.32, 1.96].forEach(function (v) { SS.line(c, M.p(1.96, v, 3), M.p(1.96, v, 33), F[1]); });
        SS.line(c, M.p(.04, 1.96, 17), M.p(1.96, 1.96, 17), F[1]); SS.line(c, M.p(1.96, .04, 17), M.p(1.96, 1.96, 17), F[1]);
      });
      // a pitched glass roof
      M.spr(1, 1, 33, function (c) {
        var F = M.ramp('frame'), a = M.p(.04, .04, 33), b = M.p(1.96, .04, 33), d = M.p(1.96, 1.96, 33), e = M.p(.04, 1.96, 33), r0 = M.p(.04, 1, 44), r1 = M.p(1.96, 1, 44);
        var tri = function (pts, col) { c.fillStyle = col; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.strokeStyle = F[1]; c.stroke(); };
        tri([a, b, r1, r0], 'rgba(214,241,250,.45)'); tri([e, d, r1, r0], 'rgba(235,250,253,.55)'); tri([b, d, r1], 'rgba(190,226,236,.5)');
      }, [1, 12]);
    } });
  add({ id: 'garden-shed', name: 'Garden shed', tab: 'ystruct', yard: 'out', w: 2, d: 2, kind: 'floor', h: 46, price: 600,
    parts: [['wall', 'wood'], ['roof', 'wood'], ['door', 'wood']], swatches: [{ wall: '#7fa7a0', roof: '#55311d', door: '#fff1e2' }, { wall: '#e46f8b', roof: '#3b3236', door: '#fff1e2' }, { wall: '#d9b48a', roof: '#8e5a37', door: '#3d6b5c' }, { wall: '#f3e6d6', roof: '#4f6a9e', door: '#e46f8b' }],
    draw: function (M) {
      M.shadow(.05, .05, 1.9, 1.9);
      var w = M.box(.1, .1, 1.8, 1.8, 32, 0, 'wall');
      M.on(w, function (c) {
        var D = M.ramp('door');
        if (M.vis('+v')) { var a = M.p(.7, 1.9, 0), b = M.p(1.3, 1.9, 24); c.fillStyle = D[1]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], a[1] + (b[0] - a[0]) / 2); c.lineTo(b[0], b[1] + (b[0] - a[0]) / 2); c.lineTo(a[0], b[1]); c.closePath(); c.fill(); c.strokeStyle = INK; c.stroke(); }
        if (M.vis('+u')) { var p = M.p(1.9, .8, 18); R(c, p[0] - 4, p[1] - 6, 8, 7, '#bfe3ef'); c.strokeStyle = INK; c.strokeRect(p[0] - 4.5, p[1] - 6.5, 9, 8); }
        for (var h = 6; h < 32; h += 6) { if (M.vis('+v')) SS.line(c, M.p(.1, 1.9, h), M.p(.6, 1.9, h), 'rgba(59,36,48,.22)'); }
      });
      M.spr(1, 1, 32, function (c) {
        var Rr = M.ramp('roof'), a = M.p(0, 0, 32), b = M.p(2, 0, 32), d = M.p(2, 2, 32), e = M.p(0, 2, 32), r0 = M.p(0, 1, 44), r1 = M.p(2, 1, 44);
        var tri = function (pts, col) { c.fillStyle = col; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); c.strokeStyle = INK; c.stroke(); };
        tri([a, b, r1, r0], Rr[0]); tri([e, d, r1, r0], Rr[1]); tri([b, d, r1], M.ramp('wall')[2]);
      }, [1, 14]);
    } });
})();
