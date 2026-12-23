// Sarah's Sim: lights that glow (spec 017; mockups/light-v1). At night the dark stays, lamps lift it where they shine, and what
// shines by itself (bulbs, lit shades, flames, the trees' lights and stars, December's wall lights) keeps its full color with a
// small halo. Lamplight stays inside the home. Every floor piece gets a soft shadow at its foot. The ground floor's front windows
// throw a faint warm patch outside.
//   What can be lit, what shines and what stands in front of it are worked out once per home, turn and floor (SCENE below) and kept
//   until something changes; engine/lightmap.js lays them over the scene each frame. No pixels are read back while playing.
//   SS.LIGHTS = false turns all of it off: the game draws exactly as before.
(function () {
  SS.LIGHTS = true;
  var WARM = '#fff1dc', GLOW = [255, 200, 120], HALO = '#ffc060', TREE = { h: 24, r: 46, a: .5 };
  function canvas(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }

  // ---------- what a piece shines with: the pixels that change when it's switched on, or that blink, as white with that strength ----------
  var EM = {}, EMN = 0;
  function twinkles(d) { return !d.lamp && d.moves === 'twinkle' && d.kind === 'floor'; }   // the trees: always on
  SS.glowsOf = function (d, p) { return d.lamp ? !!p.lit : twinkles(d); };
  function emission(p, d, rot) {
    var ready = !!SS.artPieceReady(d), k = [p.id, rot, ready ? 1 : 0, p.sw || 0, JSON.stringify(p.colors || 0), JSON.stringify(p.pats || 0), p.props === false ? 0 : 1].join('|'); if (EM[k]) return EM[k];
    if (++EMN > 160) { EM = {}; EMN = 1; }
    var shot = function (lit, t) { var q = {}; for (var j in p) q[j] = p[j]; q.uid = 'glow?' + (lit ? 1 : 0); q.lit = lit; SS.forgetSprite(q.uid); var sp = SS.pieceSprite(q, null, t, { rot: rot }), r = { d: sp.cv.getContext('2d').getImageData(0, 0, sp.cv.width, sp.cv.height).data, w: sp.cv.width, h: sp.cv.height }; SS.forgetSprite(q.uid); return r; };
    var on = [0, 2, 4, 6].map(function (t) { return shot(true, t); }), base = d.lamp ? shot(false, 0) : null, A = on[0], cv = canvas(A.w, A.h), c = cv.getContext('2d'), im = c.createImageData(A.w, A.h), o = im.data, box = [1e9, 1e9, -1, -1];
    for (var i = 0; i < o.length; i += 4) {
      var y = Math.floor(i / 4 / A.w), best = 0;
      for (var n = 0; n < on.length; n++) {
        var a = on[n].d, b = base ? base.d : null, lo = 0;
        if (b) lo = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]), Math.abs(a[i + 3] - b[i + 3]));
        else for (var m = 0; m < on.length; m++) lo = Math.max(lo, Math.abs(a[i] - on[m].d[i]), Math.abs(a[i + 1] - on[m].d[i + 1]), Math.abs(a[i + 2] - on[m].d[i + 2]));
        best = Math.max(best, Math.min(1, (lo - 14) / 50) * a[i + 3] / 255);
      }
      // a tree's star doesn't blink: its yellow, at the top of the picture
      if (!base && y < A.h * .4 && A.d[i + 3] > 200 && A.d[i] > 215 && A.d[i + 1] > 150 && A.d[i + 2] < 170 && A.d[i] - A.d[i + 2] > 70) best = 1;
      if (best <= .02) continue;
      var x = i / 4 % A.w; o[i] = o[i + 1] = o[i + 2] = 255; o[i + 3] = Math.round(best * 255);
      box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x + 1), Math.max(box[3], y + 1)];
    }
    c.putImageData(im, 0, 0); return (EM[k] = { cv: cv, box: box });
  }

  // ---------- the parts of a home that only change when it does ----------
  var SCENE = {}, NID = 0;
  function tilesPath(c, W, f, Z, grow, only) {   // only: just this room's tiles
    c.beginPath();
    for (var k in W.rooms[f] || {}) {
      var q = k.split(',').map(Number), r = SS.vrect(q[0], q[1], q[0] + 1, q[1] + 1), I = SS.I, a = [I.p(r[0] - grow, r[1] - grow, Z), I.p(r[2] + grow, r[1] - grow, Z), I.p(r[2] + grow, r[3] + grow, Z), I.p(r[0] - grow, r[3] + grow, Z)];
      if (!W.rooms[f][k] || only && W.rooms[f][k] !== only) continue; c.moveTo(a[0][0], a[0][1]); for (var i = 1; i < 4; i++) c.lineTo(a[i][0], a[i][1]); c.closePath();
    }
  }
  var DUMMY = null;
  function castShadow(c, W, p, d, Z) {   // the piece's own shadow shape from its drawing (Model's shadow, eshadow), a little to the lower right, soft at the edge
    DUMMY = DUMMY || canvas(1, 1).getContext('2d');
    var v = SS.vplace(p.x, p.y, p.r || 0, d.w, d.d), M = SS.Model(DUMMY, d, p, { x: v.x, y: v.y, z: Z, rot: v.rot }, 0), I = SS.I;
    try { d.draw(M, 0, function () { return true; }); } catch (e) { return; }
    var s = M._shadow, e = M._eshadow, own = (s || e) && !SS.artPieceReady(d);
    if (own) return;   // drawn in code, with its shadow in its picture already
    if (!s && !e) { if (d.kind !== 'floor') return; s = [.1, .1, d.w - .2, d.d - .2]; }
    if (e && !s) { var q = M.p(e[0], e[1]); [[3, .07], [1.5, .08], [0, .1]].forEach(function (g) { c.fillStyle = 'rgba(60,28,40,' + g[1] + ')'; c.beginPath(); c.ellipse(q[0] + 3, q[1] + 1.5, e[2] + g[0], (e[2] + g[0]) / 2, 0, 0, 7); c.fill(); }); return; }
    var a = M.wp(s[0], s[1]), b = M.wp(s[0] + s[2], s[1] + s[3]), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]);
    [[.14, .07], [.07, .08], [0, .1]].forEach(function (g) { var n = g[0], P = [I.p(x0 - n, y0 - n, Z), I.p(x1 + n, y0 - n, Z), I.p(x1 + n, y1 + n, Z), I.p(x0 - n, y1 + n, Z)]; c.fillStyle = 'rgba(60,28,40,' + g[1] + ')'; c.beginPath(); P.forEach(function (z, i) { c[i ? 'lineTo' : 'moveTo'](z[0] + 4, z[1] + 2); }); c.closePath(); c.fill(); });
  }
  function inside(W, f, x, y) { return !!W.room(f, Math.floor(x), Math.floor(y)); }
  function pieceIn(W, p, f) {
    if (p.host) { var h = W.hostOf(p); return h ? pieceIn(W, h, f) : false; }
    if (p.wall) { var ax = p.wall[2] === 'x', s = (p.side || 1) < 0 ? -.5 : .5; return ax ? inside(W, f, p.wall[0] + .5, p.wall[1] + s) : inside(W, f, p.wall[0] + s, p.wall[1] + .5); }
    var ft = W.foot(p); return inside(W, f, (ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2);
  }
  SS.lightKey = function (W, o) {
    if (!W._lid) W._lid = ++NID;
    var lit = ''; W.pieces.forEach(function (p) { if (p.lit) lit += p.uid + ','; });
    return [W._lid, o.floor, o.version, SS.view.k, o.walls, o.hidden || '', W.pieces.length, o.look.december ? 1 : 0, o.look.snow ? 1 : 0, lit].join('|');
  };
  // S = { mask: where lamplight may land, bright: what shines, halo: soft glows and window patches, shade: floor shadows, patch, boxes, bulbs, lamps }
  SS.lightScene = function (W, o, kit) {
    var F = o.floor, key = SS.lightKey(W, o), v = SS.artVersion(), now = performance.now();
    if (SCENE.key === key && (SCENE.v === v || now - SCENE.at < 400)) return SCENE;   // pictures arriving at start: at most a few times a second
    var w = SS.WORLD[0], h = SS.WORLD[1], Z = F * SS.FH, S = { key: key, v: v, at: now, boxes: [], bulbs: [], lamps: [] };
    var mk = function (n) { var cv = SCENE[n] && SCENE[n].width === w && SCENE[n].height === h ? SCENE[n] : canvas(w, h), c = cv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, w, h); c.setTransform(1, 0, 0, 1, SS.OFF[0], SS.OFF[1]); c.imageSmoothingEnabled = false; S[n] = cv; return c; };
    var R = mk('mask'), E = mk('bright'), D = mk('shade'), N = null;
    // floor shadows: the yard's on the ground outside the home, then each room's on its own floor, never through a wall into the next
    var yard = [], rooms = []; W.pieces.forEach(function (p) { var d = W.def(p); if (p.host || p.wall || d.kind === 'rug' || p.uid === o.hidden || W.floorOf(p) !== F) return; var ft = W.foot(p), r = W.room(F, Math.floor((ft[0] + ft[2]) / 2), Math.floor((ft[1] + ft[3]) / 2)) || null, g = r ? rooms.filter(function (q) { return q.r === r; })[0] : null;
      if (!r) yard.push(p); else if (g) g.ps.push(p); else rooms.push({ r: r, ps: [p] }); });
    yard.forEach(function (p) { castShadow(D, W, p, W.def(p), Z); });
    D.globalCompositeOperation = 'destination-out'; D.fillStyle = '#000'; tilesPath(D, W, F, Z, .02); D.fill('nonzero'); D.globalCompositeOperation = 'source-over';
    rooms.forEach(function (g) { D.save(); tilesPath(D, W, F, Z, .02, g.r); D.clip(); g.ps.forEach(function (p) { castShadow(D, W, p, W.def(p), Z); }); D.restore(); });
    R.fillStyle = '#000'; tilesPath(R, W, F, Z, .03); R.fill('nonzero');
    // window glow: warm patches on the ground in front of the ground floor's front windows, then everything standing over them taken away
    var fronts = kit.viewWalls(W, 0).filter(function (s) { return s.ext && !s.back && s.win; });
    if (fronts.length) {
      N = mk('patch'); fronts.forEach(function (s) {
        var a0 = s.win.start ? .12 : 0, a1 = s.win.end ? .88 : 1, I = SS.I, q = function (u, out) { return s.axis === 'x' ? I.p(s.x + u, s.y + .1 + out, 0) : I.p(s.x + .1 + out, s.y + u, 0); };
        var n0 = q(.5, 0), n1 = q(.5, 1.7), g = N.createLinearGradient(n0[0], n0[1], n1[0], n1[1]); g.addColorStop(0, 'rgba(255,196,120,.34)'); g.addColorStop(.5, 'rgba(255,190,110,.16)'); g.addColorStop(1, 'rgba(255,190,110,0)');
        var P = [q(a0, 0), q(a1, 0), q(a1 + (s.win.end ? .18 : 0), 1.7), q(a0 - (s.win.start ? .18 : 0), 1.7)]; N.fillStyle = g; N.beginPath(); P.forEach(function (z, i) { N[i ? 'lineTo' : 'moveTo'](z[0], z[1]); }); N.closePath(); N.fill();
      });
      N.globalCompositeOperation = 'destination-out';
      if (F > 0) { var below = {}; for (var j in o) below[j] = o[j]; below.walls = 'up'; for (var fb = 0; fb < F; fb++) kit.layer(N, W, fb, below, null, true); }
      N.fillStyle = '#000'; tilesPath(N, W, F, Z, .03); N.fill('nonzero');
    }
    // the home's things, back to front: each covers what shines behind it, then shines itself
    var litItem = { t: 0 };
    kit.items(W, F, o).forEach(function (it) {
      var draw = function (c) { if (it.kind === 'piece') { c.save(); if (it.clip) kit.clipFront(c, it.clip); c.drawImage(it.sp.cv, it.dx, it.dy); c.restore(); } else it.draw(c); };
      E.globalCompositeOperation = 'destination-out'; draw(E); if (N) draw(N);
      var out = it.kind === 'wall' ? !it.s.b && it.s.ext : it.kind === 'piece' ? !pieceIn(W, it.p, F) : false;
      R.globalCompositeOperation = out ? 'destination-out' : 'source-over'; draw(R);
      if (it.kind === 'wall' && out) { R.globalCompositeOperation = 'source-over'; R.fillStyle = '#000'; var I = SS.I, H = it.z1; R.beginPath(); [[it.x0, it.y0], [it.x1, it.y0], [it.x1, it.y1], [it.x0, it.y1]].forEach(function (q, i) { var z = I.p(q[0], q[1], H); R[i ? 'lineTo' : 'moveTo'](z[0], z[1]); }); R.closePath(); R.fill(); }   // the cut edge along its top is the room's side
      if (it.kind === 'wall') kit.wallBulbs(it.s, Z, o.walls, o.look).forEach(function (b) { S.bulbs.push(b); E.globalCompositeOperation = 'source-over'; E.fillStyle = '#fff'; E.fillRect(b.x, b.y, 2, 2); });
      if (it.kind === 'piece') {
        var d = W.def(it.p); if (!SS.glowsOf(d, it.p)) return;
        var em = emission(it.p, d, it.rot || 0); E.globalCompositeOperation = 'source-over'; E.drawImage(em.cv, it.dx, it.dy);
        if (em.box[2] > 0) S.boxes.push([it.dx + em.box[0], it.dy + em.box[1], it.dx + em.box[2], it.dy + em.box[3]]);
        if (!pieceIn(W, it.p, F)) return;
        var L = d.light || (twinkles(d) ? { u: d.w / 2, v: d.d / 2, h: TREE.h, r: TREE.r } : null); if (!L) return;
        var pos = kit.lightAt(W, it.p, d, L, Z); S.lamps.push({ x: pos[0] + SS.OFF[0], y: pos[1] + SS.OFF[1], r: L.r, uid: it.p.uid, a: twinkles(d) ? TREE.a : 1 });
      }
    });
    // December's wall lights left in view (read once, here): each blinks on its own beat, so they're added frame by frame
    if (S.bulbs.length) {
      var ed = E.getImageData(0, 0, w, h).data;
      S.halo = StudioLightmap.halo(S.bright, HALO);
      S.bulbs = S.bulbs.filter(function (b) { var X = b.x + SS.OFF[0], Y = b.y + SS.OFF[1]; return X >= 0 && Y >= 0 && X + 1 < w && Y + 1 < h && ed[(Y * w + X) * 4 + 3] > 200 && ed[((Y + 1) * w + X + 1) * 4 + 3] > 200; });
      S.bulbs.forEach(function (b) { S.boxes.push([b.x, b.y, b.x + 2, b.y + 2]); E.clearRect(b.x, b.y, 2, 2); });
    } else S.halo = StudioLightmap.halo(S.bright, HALO);
    var hc = S.halo.getContext('2d'); hc.setTransform(1, 0, 0, 1, 0, 0); hc.globalCompositeOperation = 'destination-in'; hc.drawImage(S.mask, 0, 0);
    // the box round all of it: the home up to its walls, and anything shining in the yard
    var B = [1e9, 1e9, -1e9, -1e9], grow = function (x, y) { B = [Math.min(B[0], x), Math.min(B[1], y), Math.max(B[2], x), Math.max(B[3], y)]; }, fl = W.rooms[F] || {};
    for (var rk in fl) if (fl[rk]) { var rq = rk.split(',').map(Number); [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(function (g) { var z = SS.vp(rq[0] + g[0], rq[1] + g[1], Z); grow(z[0] - 3, z[1] - SS.WALL_UP - 40); grow(z[0] + 3, z[1] + 12); }); }
    S.boxes.forEach(function (b) { grow(b[0] - 1, b[1] - 1); grow(b[2] + 1, b[3] + 1); });
    S.area = B[2] < B[0] ? null : [B[0] + SS.OFF[0], B[1] + SS.OFF[1], B[2] + SS.OFF[0], B[3] + SS.OFF[1]];
    // the halos and the window patches are one kept picture, added over everything in one go
    if (S.patch) { hc.globalCompositeOperation = 'destination-in'; hc.fillStyle = 'rgba(0,0,0,.36)'; hc.fillRect(0, 0, w, h); hc.globalCompositeOperation = 'lighter'; hc.drawImage(S.patch, 0, 0); S.haloK = 1; } else S.haloK = .36;
    return (SCENE = S);
  };

  // ---------- each frame ----------
  // dyn: people, cats and a held piece this frame, back to front with the lamps drawn after them: [{ draw, box, in }, { em: item }]
  SS.lightDraw = function (c, W, o, S, dyn, view) {
    var L = o.look, k = L.glow, t = o.t, OFF = SS.OFF;
    var pools = k > 0 ? S.lamps.map(function (q) { var f = Math.sin(t / 3 + q.uid); return L.tint ? [q.x, q.y + 8, q.r * (.9 + .7 * Math.min(1.2, k)) * (q.a < 1 ? 1 : 1.1), q.a * (.84 + .03 * f)] : [q.x, q.y + 6, q.r * (.8 + .5 * Math.min(1.2, k)), (.26 + .03 * f) * k * q.a]; }) : [];
    var hit = function (b) { return S.boxes.some(function (q) { return b[0] < q[2] && b[2] > q[0] && b[1] < q[3] && b[3] > q[1]; }); };
    var front = dyn.filter(function (q) { return q.draw && hit(q.box); }), over = dyn.filter(function (q) { return q.draw && (!q.in || o.walls === 'down'); });
    var cut = !front.length ? null : function (b) {
      var x = LAYER('cut', b.canvas.width, b.canvas.height), T = b.getTransform(); x.setTransform(1, 0, 0, 1, T.e + OFF[0], T.f + OFF[1]);
      dyn.forEach(function (q) { if (q.draw) { if (front.indexOf(q) >= 0) { x.globalCompositeOperation = 'source-over'; q.draw(x); } } else { x.globalCompositeOperation = 'destination-out'; x.drawImage(q.em.sp.cv, q.em.dx, q.em.dy); } });
      b.setTransform(1, 0, 0, 1, 0, 0); b.drawImage(x.canvas, 0, 0);
    };
    StudioLightmap.draw(c, { view: view, area: S.area, tint: L.tint, warm: WARM, glow: GLOW, pools: pools, mask: S.mask, bright: S.bright, cut: cut,
      sparks: S.bulbs.filter(function (b) { return (Math.floor(t / 2) + b.i) % 5 !== 0; }).map(function (b) { return [b.x + OFF[0], b.y + OFF[1], 2, 2]; }),
      touch: !over.length ? null : function (m) { var T = m.getTransform(); m.setTransform(1, 0, 0, 1, T.e + OFF[0], T.f + OFF[1]); over.forEach(function (q) { m.globalCompositeOperation = q.in ? 'source-over' : 'destination-out'; q.draw(m); }); } });
  };
  // after the snow is in: the halos and the window patches, as strong as the dark is
  SS.lightOver = function (c, o, S, view) { var L = o.look; if (L.tint && L.dark > .05) StudioLightmap.lay(c, S.halo, view, 'lighter', S.haloK * Math.min(1, .25 + .75 * L.dark)); };
  var CUT = null;
  function LAYER(k, w, h) { CUT = CUT || canvas(w, h); if (CUT.width !== w || CUT.height !== h) { CUT.width = w; CUT.height = h; } var x = CUT.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); return x; }
})();
