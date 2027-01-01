// Sarah's Sim: the sky and the neighborhood around the home (spec 001 part B, The sky and The neighborhood around the home;
// mockups/sky-v1 for the colors, sky-v3 for what's built; Dev prompt Dec 10, Job 9).
// The sky follows the clock (SS.now(), so ?date=, ?clock= and the checks' clock work) in every mode: day 8 AM to 4 PM,
// dusk 4 to 7 PM and dawn 6 to 8 AM, night 7 PM to 6 AM, blended over 30 minutes at each edge. The night is exactly the old
// backdrop (the radial #3a2633 to #22171f). Behind the home, on the room's own projection (SS.I.p + SS.OFF + the camera's
// toView), so it pans and zooms with the room: a snowy ground 16 tiles past the lot each way with faint lines every 4 tiles,
// the two back streets with curbs, rowhouses across them, far towers on the ground's far edges, and a lamp at the back
// corner. It's drawn in the view's own directions, so the streets and rowhouses always sit behind the home when it turns.
// Backdrop only: no taps.
// Seasons outside the home (spec 019; mockups/seasons-v1): the ground, streets, houses and trees follow the month (SS.season),
// with The Block's drawn houses across the back streets, street trees, what falls behind the home, and a rainy day now and
// then. SS.SEASONS_OUT = false brings back the outside as it was before (snow all year, plain brick houses, no rain).
(function () {
  SS.SEASONS_OUT = true;
  // the season everything outside is drawn in: by the month, the same as the lawn. What grows keeps SS.gardenSeason
  SS.outSeason = function (d) { d = d || SS.now(); return SS.SEASONS_OUT || !SS.gardenSeason ? SS.season(d) : SS.gardenSeason(d); };
  SS.still = (function () { var mq = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : null; return function () { return !!(mq && mq.matches); }; })();   // reduced motion on the phone: nothing falls
  var PAL = {
    day: { sky: ['#9fc3dc', '#c9dbe6', '#ece3da'], far: '#b7c6d3', farWin: '#b7c6d3', lit: '#b98473', shade: '#9c6a5c', roofTop: '#f4f1ee', trim: '#efe6dc', win: '#c9d8e4', winLit: '#c9d8e4', door: '#5b6b5e', snow: '#f3f1ee', snowSh: '#e1e5ec', street: '#cfd3da', curb: '#bfc4cc', lamp: '#f3e2b0', post: '#3b2a35', walk: '#e6dcd6', walkLine: '#d5c8c1', line: '#ece6da' },
    dusk: { sky: ['#4f4478', '#9a6f93', '#eba98c'], far: '#7a6388', farWin: '#f3c98a', lit: '#8a5560', shade: '#6c4252', roofTop: '#e6cdd2', trim: '#c9a3a3', win: '#5b4560', winLit: '#ffd38a', door: '#3d3040', snow: '#e8d3d7', snowSh: '#d2bccb', street: '#bfa9bd', curb: '#ad97ad', lamp: '#ffd38a', post: '#3b2a35', walk: '#d9c0c6', walkLine: '#c6abb6', line: '#d8c6cf' },
    night: { sky: ['#3a2633', '#2c1d28', '#22171f'], far: '#33232f', farWin: '#c9955a', lit: '#3a2630', shade: '#2c1c25', roofTop: '#4a4458', trim: '#3b2a35', win: '#2a1e28', winLit: '#f3c46a', door: '#1d131a', snow: '#4a4458', snowSh: '#3e3a4c', street: '#34303f', curb: '#2c2836', lamp: '#f3c46a', post: '#1d131a', walk: '#46404f', walkLine: '#3b3545', line: '#4a4556' }
  };
  SS.SKY_PAL = PAL;
  // the day colors of each season (spec 019, part B). snow is the ground, whatever the season; lawn the lawn's second square.
  // Winter keeps its three skies from PAL
  var SEA = SS.SEASON_PAL = {
    winter: { hi: '#ffffff' },
    spring: { snow: '#a5cb8b', snowSh: '#8fb978', hi: '#c6e2ac', lawn: '#9ec583', street: '#b3b1b9', curb: '#d2ccc5', walk: '#d5ab9b', walkLine: '#c0937f', line: '#e8dfc8', roofTop: '#7a6a6e' },
    summer: { snow: '#8dba72', snowSh: '#78a75f', hi: '#aed394', lawn: '#86b36b', street: '#b5b1b3', curb: '#d4cdc3', walk: '#d6a78f', walkLine: '#c18f77', line: '#ebe0c2', roofTop: '#7a6a6e' },
    fall: { snow: '#adb874', snowSh: '#96a261', hi: '#c8cf90', lawn: '#a5b06c', street: '#b1abb0', curb: '#cfc6be', walk: '#cd9f8b', walkLine: '#b78672', line: '#e6d9bf', roofTop: '#7a6a6e' }
  };
  var LEAF = { spring: ['#f0a9bd', '#8fc47b'], summer: ['#6fa85c', '#5f9a50'], fall: ['#e2873a', '#d9a441'] };
  var FLECK = { spring: ['#fde3ea', '#ffe28a', '#ffffff'], summer: ['#78a75f', '#aed394', '#fff3c4'], fall: ['#e2873a', '#f0a94a', '#c8602e', '#f6cd5c'], winter: ['#e1e5ec'] };
  var DROP = SS.SEASON_DROP = { spring: ['#f7c3d1', '#fde3ea'], fall: ['#e2873a', '#f0a94a', '#c8602e'], winter: ['#ffffff'], summer: [] };
  // minute of the day -> how much of each sky; the edges are 30 minutes wide, centered on the hour named in the spec
  var KEYS = [[0, 'night'], [345, 'night'], [375, 'dusk'], [465, 'dusk'], [495, 'day'], [945, 'day'], [975, 'dusk'], [1125, 'dusk'], [1155, 'night'], [1440, 'night']];
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix3(w, a, b, c) { var A = hex(a), B = hex(b), C = hex(c); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(A[i] * w.day + B[i] * w.dusk + C[i] * w.night).toString(16)).slice(-2); }).join(''); }
  function mixTo(a, b, k) { var A = hex(a), B = hex(b); return '#' + A.map(function (v, i) { return ('0' + Math.round(v + (B[i] - v) * k).toString(16)).slice(-2); }).join(''); }
  // a day color at dusk or night: darkened by the share the snow darkens, each channel on its own; night a little brighter so
  // the grass doesn't go black (spec 019, part B1)
  function under(col, sky) { var A = hex(col), B = hex(PAL[sky].snow), C = hex(PAL.day.snow); return '#' + A.map(function (v, i) { return ('0' + Math.round(Math.min(255, v * B[i] / C[i] * (sky === 'night' ? 1.2 : 1))).toString(16)).slice(-2); }).join(''); }
  // a rainy day (part D): the date picks it, so it's the same all day and when she reopens the game. Never in winter, on a
  // holiday or a birthday. It isn't the phone's weather (the game works offline), and only a look: it waters nothing
  var RAINY = { spring: 1 / 5, summer: 1 / 8, fall: 1 / 6, winter: 0 };
  SS.rainyDay = function (d) {
    d = d || SS.now(); if (!SS.SEASONS_OUT || (SS.holidayToday && SS.holidayToday(d))) return false;
    var n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate(); n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); n = Math.imul(n ^ n >>> 12, 0x297a2d39); n = (n ^ n >>> 15) >>> 0;
    return n / 4294967296 < RAINY[SS.season(d)];
  };
  // the blends in steps of an eighth, so the lawn, the ground and the houses are redone a few times in a blend, not every minute
  function stepped(w) { var k = Math.round(w.dusk * 8) / 8; return { day: w.day ? 1 - k : 0, dusk: k, night: w.night ? 1 - k : 0 }; }
  SS.skyWeights = function (d) {
    var m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60, w = { day: 0, dusk: 0, night: 0 };
    for (var i = 0; i < KEYS.length - 1; i++) if (m >= KEYS[i][0] && m <= KEYS[i + 1][0]) break;
    var a = KEYS[i], b = KEYS[i + 1], k = (m - a[0]) / Math.max(1, b[0] - a[0]); k = k * k * (3 - 2 * k);
    w[a[1]] += 1 - k; w[b[1]] += k; return w;
  };
  // the palette at a moment, blended; sky colors in .sky, and lit: whether windows glow (dusk and night)
  SS.skyAt = function (d) {
    if (SS.SEASONS_OUT) return seasonSky(d);
    var w = SS.skyWeights(d), T = { w: w, lit: w.day < .5 };
    Object.keys(PAL.day).forEach(function (k) { T[k] = k === 'sky' ? [0, 1, 2].map(function (i) { return mix3(w, PAL.day.sky[i], PAL.dusk.sky[i], PAL.night.sky[i]); }) : mix3(w, PAL.day[k], PAL.dusk[k], PAL.night[k]); });
    return T;
  };
  function seasonSky(d) {
    var w = stepped(SS.skyWeights(d)), sea = SS.season(d), S = SEA[sea], T = { w: w, lit: w.day < .5, sea: sea, rain: SS.rainyDay(d) };
    var at = T.at = function (col) { return mix3(w, col, under(col, 'dusk'), under(col, 'night')); };
    Object.keys(PAL.day).forEach(function (k) { T[k] = k === 'sky' ? [0, 1, 2].map(function (i) { return mix3(w, PAL.day.sky[i], PAL.dusk.sky[i], PAL.night.sky[i]); }) : S[k] ? at(S[k]) : mix3(w, PAL.day[k], PAL.dusk[k], PAL.night[k]); });
    T.hi = at(S.hi); T.lawn = S.lawn ? at(S.lawn) : T.snow;
    if (T.rain) {
      T.sky = T.sky.map(function (v, i) { return mixTo(v, ['#8f9cab', '#b4bcc6', '#cfd0d2'][i], .75 * (1 - w.night)); });
      ['street', 'walk', 'curb', 'line', 'walkLine'].forEach(function (k) { T[k] = mixTo(T[k], '#5d6474', .28); });
      ['snow', 'snowSh', 'hi', 'lawn'].forEach(function (k) { T[k] = mixTo(T[k], '#5d6474', .12); });
    }
    return T;
  }
  // words drawn straight on the backdrop: the tray ink on a light sky, light as before on the night (spec 001 part B)
  SS.backdropInk = function () { return SS.skyWeights(SS.now()).night >= .5 ? 'rgba(255,241,226,.85)' : SS.P.ink; };

  var cache = { key: null, cv: null };
  // draws the sky and the neighborhood over the whole screen (W x H) for camera cam, lot size L
  SS.drawSky = function (c, G, W, H) {
    var d = SS.now(), T = SS.skyAt(d), cam = G.cam, L = G.W.lot;
    var key = [W, H, Math.round(cam.x * 4), Math.round(cam.y * 4), cam.zoom.toFixed(3), L, T.sky.join(), T.street + T.walk, T.lit ? 1 : 0, SS.OFF.join()].join('|');
    var set = T.sea ? houseSet(T) : null; if (T.sea) key += '|' + [T.sea, T.rain ? 1 : 0, T.snow, set ? set.ver : 0].join();
    if (cache.key !== key) { cache.key = key; cache.cv = paint(W, H, T, cam, L, set); }
    c.drawImage(cache.cv, 0, 0);
    if (T.sea) falling(c, T, W, H);
  };
  function paint(W, H, T, cam, L, set) {
    var cv = cache.cv && cache.cv.width === W && cache.cv.height === H ? cache.cv : document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d'), I = SS.I, w = T.w;
    var P = function (x, y, z) { var q = I.p(x, y, z || 0); return cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); };
    var poly = function (pts, col) { c.fillStyle = col; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.closePath(); c.fill(); };
    var quad = function (a, b, cc, dd, col) { poly([a, b, cc, dd], col); };
    // the sky: top to bottom over the whole screen; the night's own radial on top as the night comes in (at full night, exactly
    // the old backdrop)
    var g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T.sky[0]); g.addColorStop(.35, T.sky[1]); g.addColorStop(.6, T.sky[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (w.night > 0) { var g2 = c.createRadialGradient(W / 2, H * .45, 20, W / 2, H * .45, W); g2.addColorStop(0, '#3a2633'); g2.addColorStop(1, '#22171f'); c.globalAlpha = w.night; c.fillStyle = g2; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
    // seeded numbers: one run for the sizes, and each tower's and house's windows their own run from its own number, so the
    // count of windows (which can change by one with the zoom's rounding) never shifts a later building's size (Keegan,
    // Dec 11: the background shifted wildly when zooming in and out)
    var seeded = function (n) { var s = 7 + n * 7919; return function () { return (s = s * 16807 % 2147483647) / 2147483647; }; };
    var E = 16, A = -E, B = L + E, rnd = seeded(0), wn = 0;
    // far towers standing on the ground's far edges
    for (var t = 0; t <= 1.0001; t += 1 / 14) {
      [P(A + (B - A) * t, A), P(A, A + (B - A) * t)].forEach(function (e) {
        var wr = seeded(++wn), h = (26 + Math.floor(rnd() * 50)) * cam.zoom, ww = (7 + Math.floor(rnd() * 6)) * cam.zoom; c.fillStyle = T.far; c.fillRect(Math.round(e[0] - ww / 2), Math.round(e[1] - h), Math.round(ww), Math.round(h + 2));
        if (h > 60 * cam.zoom) c.fillRect(Math.round(e[0] - cam.zoom), Math.round(e[1] - h - 8 * cam.zoom), Math.round(2 * cam.zoom), Math.round(8 * cam.zoom));
        for (var yy = e[1] - h + 4 * cam.zoom; yy < e[1] - 3 * cam.zoom; yy += 5 * cam.zoom) for (var xx = e[0] - ww / 2 + 2 * cam.zoom; xx < e[0] + ww / 2 - cam.zoom; xx += 3 * cam.zoom) if (wr() < .3 && T.lit) { c.fillStyle = T.farWin; c.fillRect(Math.round(xx), Math.round(yy), Math.round(cam.zoom), Math.round(2 * cam.zoom)); }
      });
    }
    // the ground on the lot's own plane, with faint lines every 4 tiles
    // (spec 019: past the ground's near corners it runs on to the sides and the bottom of the screen, so a tall phone has no bare band)
    var X1 = T.sea ? B + 24 : B; if (T.sea) { var cr = P(B, A), cl = P(A, B); poly([P(A, A), cr, [Math.max(W + 2, cr[0]), cr[1]], [Math.max(W + 2, cr[0]), H + 2], [Math.min(-2, cl[0]), H + 2], [Math.min(-2, cl[0]), cl[1]], cl], T.snow); }
    else quad(P(A, A), P(B, A), P(B, B), P(A, B), T.snow);
    c.strokeStyle = T.snowSh; c.lineWidth = 1; c.globalAlpha = .35;
    for (var x = A; x <= X1; x += 4) { var p1 = P(x, A), p2 = P(x, X1); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke(); }
    for (var y = A; y <= X1; y += 4) { var q1 = P(A, y), q2 = P(X1, y); c.beginPath(); c.moveTo(q1[0], q1[1]); c.lineTo(q2[0], q2[1]); c.stroke(); }
    c.globalAlpha = 1;
    // the streets behind the lot on both back sides, each with a curb
    quad(P(A, -5), P(B, -5), P(B, -1.6), P(A, -1.6), T.street); quad(P(A, -1.6), P(B, -1.6), P(B, -1), P(A, -1), T.curb);
    quad(P(-5, A), P(-1.6, A), P(-1.6, B), P(-5, B), T.street); quad(P(-1.6, A), P(-1, A), P(-1, B), P(-1.6, B), T.curb);
    // the street in front (spec 001 part B, A street in front; mockup street-front-v1, Keegan Dec 13): flat ground along the lot's
    // +y edge in the view's directions, from the lot out: a brick sidewalk, a curb, the road with a faint dashed middle line, the
    // far curb and a strip of sidewalk. Ground only: no cars, no houses, no taps, and the home is drawn over it
    // the brick sidewalk in front of the houses, across both back streets (spec 019, part B5)
    if (T.sea) {
      quad(P(A, -6), P(B, -6), P(B, -5), P(A, -5), T.walk); quad(P(-6, A), P(-5, A), P(-5, B), P(-6, B), T.walk);
      c.strokeStyle = T.walkLine; c.lineWidth = 1; c.beginPath();
      for (var bw = -5; bw <= B; bw++) [P(bw, -6), P(bw, -5), P(-6, bw), P(-5, bw)].forEach(function (q, i) { if (i % 2) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); });
      c.stroke();
    }
    var F = L, walkLines = function (y0, y1) { for (var sy = A; sy <= B; sy += 1) { var w1 = P(sy, y0), w2 = P(sy, y1); c.beginPath(); c.moveTo(w1[0], w1[1]); c.lineTo(w2[0], w2[1]); c.stroke(); } };
    quad(P(A, F), P(A, F + 1.2), P(B, F + 1.2), P(B, F), T.walk);
    c.strokeStyle = T.walkLine; c.lineWidth = 1; walkLines(F, F + 1.2);
    var wm1 = P(A, F + .6), wm2 = P(B, F + .6); c.globalAlpha = .6; c.beginPath(); c.moveTo(wm1[0], wm1[1]); c.lineTo(wm2[0], wm2[1]); c.stroke(); c.globalAlpha = 1;
    quad(P(A, F + 1.2), P(A, F + 1.7), P(B, F + 1.7), P(B, F + 1.2), T.curb);
    quad(P(A, F + 1.7), P(A, F + 5.2), P(B, F + 5.2), P(B, F + 1.7), T.street);
    for (var dy = A + .5; dy < B; dy += 2) quad(P(dy, F + 3.4), P(dy, F + 3.5), P(dy + 1, F + 3.5), P(dy + 1, F + 3.4), T.line);
    quad(P(A, F + 5.2), P(A, F + 5.7), P(B, F + 5.7), P(B, F + 5.2), T.curb);
    quad(P(A, F + 5.7), P(A, F + 6.9), P(B, F + 6.9), P(B, F + 5.7), T.walk);
    walkLines(F + 5.7, F + 6.9);
    if (T.sea) groundBits(c, T, P, A, B, L, cam.zoom, W, H, quad);
    if (set) { drawnStreet(c, T, P, B, F, cam.zoom, W, H, quad, set); lampAt(); return cv; }
    // rowhouses across the streets: their lit (+y, left) and shaded (+x, right) fronts toward the home, far to near
    var house = function (x0, y0, x1, y1, h, faceY, both, n) {
      var wr = seeded(1000 + n);
      quad(P(x1, y0), P(x1, y1), P(x1, y1, h), P(x1, y0, h), T.shade);
      quad(P(x0, y1), P(x1, y1), P(x1, y1, h), P(x0, y1, h), T.lit);
      poly([P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)], T.roofTop);
      quad(P(x0, y1, h - 3), P(x1, y1, h - 3), P(x1, y1, h), P(x0, y1, h), T.trim);
      quad(P(x1, y0, h - 3), P(x1, y1, h - 3), P(x1, y1, h), P(x1, y0, h), T.trim);
      for (var f = 0; f < Math.floor(h / 30); f++) {
        var z0 = 10 + f * 30;
        if (faceY || both) for (var u = x0 + .5; u < x1 - .6; u += 1.4) { var on = wr() < .5 && T.lit; quad(P(u, y1, z0), P(u + .7, y1, z0), P(u + .7, y1, z0 + 14), P(u, y1, z0 + 14), on ? T.winLit : T.win); }
        if (!faceY || both) for (var v = y0 + .5; v < y1 - .6; v += 1.4) { var on2 = wr() < .5 && T.lit; quad(P(x1, v, z0), P(x1, v + .7, z0), P(x1, v + .7, z0 + 14), P(x1, v, z0 + 14), on2 ? T.winLit : T.win); }
      }
      if (faceY) quad(P(x1 - 1.2, y1, 0), P(x1 - .6, y1, 0), P(x1 - .6, y1, 18), P(x1 - 1.2, y1, 18), T.door);
      else quad(P(x1, y1 - 1.2, 0), P(x1, y1 - .6, 0), P(x1, y1 - .6, 18), P(x1, y1 - 1.2, 18), T.door);
    };
    // The two rows meet in one corner block (x and y -12 to -6) instead of both running through it, and every block is
    // drawn far to near (by its nearest corner), so no house paints over one in front of it (Keegan, Dec 10: the rows overlapped)
    var blocks = [[-12, -12, -6, -6, 88 + Math.floor(rnd() * 3) * 10, true, true]];
    for (var hx = -6; hx < B - 1; hx += 3.2) blocks.push([hx, -12, hx + 3.2, -6, 88 + Math.floor(rnd() * 3) * 10, true]);
    for (var hy = -6; hy < B - 1; hy += 3.2) blocks.push([-12, hy, -6, hy + 3.2, 88 + Math.floor(rnd() * 3) * 10, false]);
    blocks.forEach(function (k, i) { k[7] = i; });   // each block's own window seed, before the sort
    blocks.sort(function (a, b) { return (a[2] + a[3]) - (b[2] + b[3]) || (a[0] + a[1]) - (b[0] + b[1]); });
    blocks.forEach(function (k) { house.apply(null, k); });
    lampAt();
    return cv;
    // the street lamp at the back corner, lit at dusk and night
    function lampAt() {
    var lp = P(-1.4, -1.4), z = cam.zoom; c.fillStyle = T.post; c.fillRect(Math.round(lp[0]), Math.round(lp[1] - 34 * z), Math.round(2 * z), Math.round(34 * z));
    c.fillStyle = T.lit ? T.lamp : T.post; c.fillRect(Math.round(lp[0] - 2 * z), Math.round(lp[1] - 38 * z), Math.round(6 * z), Math.round(5 * z));
    if (T.lit) { var gl = c.createRadialGradient(lp[0] + z, lp[1] - 36 * z, 1, lp[0] + z, lp[1] - 36 * z, 14 * z); gl.addColorStop(0, 'rgba(255,211,138,.45)'); gl.addColorStop(1, 'rgba(255,211,138,0)'); c.fillStyle = gl; c.fillRect(lp[0] - 14 * z, lp[1] - 50 * z, 28 * z, 28 * z); }
    }
  }

  // ---------- seasons outside the home (spec 019) ----------
  // on the ground: flowers, tufts, fallen leaves or dips in the snow; the snow banks along the front curbs; puddles
  var bits = { key: null, list: null };
  function groundBits(c, T, P, A, B, L, z, W, H, quad) {
    var F = L, key = T.sea + L;
    if (bits.key !== key) {
      var s = 40507, rnd = function () { return (s = s * 16807 % 2147483647) / 2147483647; }, side = B + 14 - A, n = Math.round(side * side * .18), cols = FLECK[T.sea], list = cols.map(function () { return []; });
      for (var k = 0; k < n; k++) {
        var x = A + rnd() * side, y = A + rnd() * side, i = Math.floor(rnd() * cols.length), walk = (y > F && y < F + 1.2) || (y > F + 5.7 && y < F + 6.9);
        if (y > F + 7 || (x > L + .2 && y > -1 && y < F) || (T.sea === 'fall' && walk)) list[i].push([x, y]);
      }
      bits.key = key; bits.list = list;
    }
    var on = function (p) { return p[0] > -4 && p[0] < W + 4 && p[1] > -4 && p[1] < H + 4; }, one = Math.max(1, Math.round(z)), two = Math.max(1, Math.round(2 * z)), three = Math.max(1, Math.round(3 * z));
    var seen = bits.list.map(function (l) { return l.map(function (q) { return P(q[0], q[1]); }).filter(on); });
    if (T.sea === 'spring' || T.sea === 'summer') { c.fillStyle = T.snowSh; seen.forEach(function (l) { l.forEach(function (p) { c.fillRect(Math.round(p[0]), Math.round(p[1] + z), one, two); }); }); }   // stems
    seen.forEach(function (l, i) { c.fillStyle = T.at(FLECK[T.sea][i]); l.forEach(function (p) { c.fillRect(Math.round(p[0]), Math.round(p[1]), T.sea === 'winter' ? three : two, one); }); });
    if (T.sea === 'winter') [[1.7, 2.05], [4.85, 5.2]].forEach(function (q) { quad(P(A, F + q[0]), P(A, F + q[1]), P(B, F + q[1]), P(B, F + q[0]), T.snow); });
    if (T.rain) for (var off = -17; off < B; off += 17) [[-.5, 2.6, 1.1], [4, 4.3, .8], [8.5, 2.4, 1.3], [11.5, 4.4, 1], [-5, 3.9, 1.2]].forEach(function (q) {
      var p = P(q[0] + off, F + q[1]); if (p[0] < -30 * z || p[0] > W + 30 * z || p[1] > H + 10 * z) return;
      c.fillStyle = mixTo(T.street, T.sky[1], .55 - .3 * T.w.night); c.beginPath(); c.ellipse(p[0], p[1], q[2] * 16 * z, q[2] * 5 * z, 0, 0, 7); c.fill();
      c.fillStyle = mixTo(T.street, '#ffffff', .45 - .3 * T.w.night); c.fillRect(Math.round(p[0] - 6 * z), Math.round(p[1] - 2 * z), Math.round(7 * z), one);
    });
  }
  // the drawn rowhouses from The Block (72 px wide, U of these tiles): the right row as drawn, the left row mirrored, far to near;
  // the corner between them in plain brick; and the street trees, on the far sidewalks and out on the grass in front, never
  // where a top would reach the lot (a tree is about 5 tiles tall, so none stands nearer than 9)
  var U = 72 / 22, ROW = ['priya', 'mj', 'dot', 'mj', 'priya', 'dot', 'mj', 'dot'], COL = ['mj', 'dot', 'priya', 'dot', 'mj', 'priya', 'dot', 'mj'];
  // trees out in front: x from the lot's front corner, y past its front edge, which leaf color. One is in view when the home opens,
  // as in the approved picture; the rest are off to the sides, so the grass under the home and its words stay clear
  var FRONT = [[4, 9.6, 1], [-2.5, 11.6, 0], [-7.5, 11.6, 1], [-13.5, 13.2, 0], [-19, 11.2, 1], [-26, 12.4, 0], [-33, 10.8, 1], [23, 10.4, 0], [29, 12.4, 1]];
  function drawnStreet(c, T, P, B, F, z, W, H, quad, set) {
    var haze = function (col) { return mixTo(T.at(col), T.sky[1], .24 * (1 - T.w.night * .6)); }, blit = function (cv, p, an, flip) {
      var x = Math.round(p[0] - (flip ? cv.width - 1 - an[0] : an[0]) * z), y = Math.round(p[1] - an[1] * z), w = Math.round(cv.width * z), h = Math.round(cv.height * z);
      if (x > W || y > H || x + w < 0 || y + h < 0) return;
      if (flip) { c.save(); c.translate(x + w, y); c.scale(-1, 1); c.drawImage(cv, 0, 0, w, h); c.restore(); } else c.drawImage(cv, x, y, w, h);
    };
    c.imageSmoothingEnabled = false;
    // the corner: a roof behind both rows, and a brick front down to the ground with a cornice
    quad(P(-10, -10, 84), P(-6, -10, 84), P(-6, -6, 84), P(-10, -6, 84), haze(T.sea === 'winter' ? '#eeecea' : '#7a6a6e'));
    var cp = P(-6, -6), R = function (x, y, w, h, col) { c.fillStyle = haze(col); c.fillRect(Math.round(cp[0] + x * z), Math.round(cp[1] + y * z), Math.round((x + w) * z) - Math.round(x * z), Math.round((y + h) * z) - Math.round(y * z)); };
    R(-16, -94, 16, 98, '#8f5f52'); R(0, -94, 9, 98, '#a8705f'); R(-16, -97, 25, 6, '#e4dac6'); if (T.sea === 'winter') R(-16, -98, 25, 2, '#faf9f7');
    var list = [], i;
    for (i = 0; -6 + i * U < B - 1; i++) list.push([-6 + i * U, -6, ROW[i % 8], false, i], [-6, -6 + i * U, COL[i % 8], true, i + 20]);
    list.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
    list.forEach(function (h) { blit(set.pics[h[2] + (T.lit && set.lit ? h[4] % 3 : 0)], P(h[0], h[1]), StudioArt.anchor('street-' + h[2], 'one'), h[3]); });
    var trees = []; for (var tx = -2.6; tx < B; tx += U * 2) trees.push([tx, -5.3, tx > 2 ? 1 : 0], [-5.3, tx, tx > 2 ? 0 : 1]);
    FRONT.forEach(function (q) { trees.push([F + q[0], F + q[1], q[2]]); });
    trees.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
    var an = StudioArt.anchor(set.sea === 'winter' ? 'street-tree-bare' : 'street-tree', 'one');
    trees.forEach(function (q) { blit(set.pics['tree' + (q[2] % 2)], P(q[0], q[1]), an, false); });
  }

  // The houses and trees toned for one season, sky and rain. Made a few milliseconds a frame (the old set stays up until the new
  // one is whole), and only the set in use is kept. No set: a picture is still decoding, or the game draws in code, and the
  // plain brick houses stand in
  var HOUSES = ['priya', 'mj', 'dot'], base = { sea: null, pics: {} }, ready = null, next = null, VER = 0, STEP_MS = 5;
  function canvasOf(src) { var cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0); return cv; }
  function houseSet(T, all) {
    var A = window.StudioArt; if (!A || A.code) return null;
    var states = HOUSES.map(function (w) { return A.state('street-' + w, 'one'); }).concat(A.state(T.sea === 'winter' ? 'street-tree-bare' : 'street-tree', 'one'));
    if (states.indexOf(-1) >= 0) { ready = next = null; return null; }
    if (states.indexOf(0) >= 0) return ready;
    var key = [T.sea, T.rain, T.w.day, T.w.dusk].join();
    if (ready && ready.key === key) return ready;
    if (!next || next.key !== key) next = { key: key, sea: T.sea, lit: T.lit, pics: {}, jobs: jobsFor(T) };
    var t0 = performance.now(); do next.jobs.shift()(next.pics); while (next.jobs.length && (all || performance.now() - t0 < STEP_MS));
    if (!next.jobs.length) { ready = next; ready.ver = ++VER; next = null; }
    return ready;
  }
  // finish the set for right now in one go (the checks, and a photo)
  SS.skyFinish = function () { if (SS.SEASONS_OUT) houseSet(SS.skyAt(SS.now()), true); };
  function jobsFor(T) {
    var out = [];
    if (base.sea !== T.sea) { base = { sea: T.sea, pics: {} }; }
    HOUSES.forEach(function (who) {
      if (!base.pics[who]) out.push(function () { base.pics[who] = houseBase(who, T.sea); });
      (T.lit ? [0, 1, 2] : [0]).forEach(function (v) { out.push(function (pics) { pics[who + v] = toned(base.pics[who].cv, T, .24, T.lit ? base.pics[who].lit[v] : null); }); });
    });
    [0, 1].forEach(function (k) {
      if (!base.pics['tree' + k]) out.push(function () { base.pics['tree' + k] = treeBase(T.sea === 'winter' ? null : LEAF[T.sea][k], T.sea); });
      out.push(function (pics) { pics['tree' + k] = toned(base.pics['tree' + k], T, .06, null); });
    });
    return out;
  }
  // a base picture under this sky: darkened, then blended toward the sky so the home stays the brightest thing on screen
  function toned(src, T, haze, lit) {
    var cv = canvasOf(src), x = cv.getContext('2d'), m = mix3(T.w, '#ffffff', '#e0b3bb', '#4d4560'); if (T.rain) m = mixTo(m, '#8d95a5', .3 * (1 - T.w.night));
    var fill = function (op, col, al) { x.globalCompositeOperation = op; x.globalAlpha = al; x.fillStyle = col; x.fillRect(0, 0, cv.width, cv.height); };
    fill('multiply', m, 1); fill('source-over', T.sky[1], haze * (1 - T.w.night * .6));
    x.globalAlpha = 1; x.globalCompositeOperation = 'destination-in'; x.drawImage(src, 0, 0); x.globalCompositeOperation = 'source-over';
    if (lit) { var g = canvasOf(lit), gx = g.getContext('2d'); gx.globalCompositeOperation = 'source-in'; gx.fillStyle = T.winLit; gx.fillRect(0, 0, g.width, g.height); x.drawImage(g, 0, 0); }
    return cv;
  }
  // a house in its season, and which windows are lit after dark, three ways: each window whole, about two in three
  function houseBase(who, sea) {
    var id = 'street-' + who, cv = canvasOf(StudioArt.paint(id, 'one', { glass: '#a9c6d8' })), w = cv.width, h = cv.height; if (sea === 'winter') snowOn(cv.getContext('2d'));
    var pm = canvasOf(StudioArt.imgOf(id + '.one.parts')).getContext('2d').getImageData(0, 0, w, h).data, win = new Int16Array(w * h), n = 0, i, st;
    var glass = function (k) { return pm[k * 4 + 3] > 127 && pm[k * 4] > 200 && pm[k * 4 + 1] > 200 && pm[k * 4 + 2] < 60; };
    // panes up to 3 px apart (the bars between them) are one window
    for (i = 0; i < w * h; i++) if (glass(i) && !win[i]) { win[i] = ++n; st = [i]; while (st.length) { var q = st.pop(), qx = q % w, qy = (q - qx) / w; for (var dy = -3; dy <= 3; dy++) for (var dx = -3; dx <= 3; dx++) { var X = qx + dx, Y = qy + dy, k = Y * w + X; if (X >= 0 && Y >= 0 && X < w && Y < h && !win[k] && glass(k)) { win[k] = n; st.push(k); } } } }
    return { cv: cv, windows: n, lit: [0, 1, 2].map(function (v) {
      var m = document.createElement('canvas'); m.width = w; m.height = h; var mx = m.getContext('2d'), im = mx.createImageData(w, h);
      for (var j = 0; j < w * h; j++) if (win[j] && (win[j] + v) % 3) { im.data[j * 4] = im.data[j * 4 + 1] = im.data[j * 4 + 2] = im.data[j * 4 + 3] = 255; }
      mx.putImageData(im, 0, 0); return m;
    }) };
  }
  // snow on a drawn house, all found in the picture itself so it fits every house: its flat roof (filled out from the roof's
  // middle), a cap along the top edge, and a dusting on the plants, whose flowers give way to greens
  function snowOn(x) {
    var w = x.canvas.width, h = x.canvas.height, im = x.getImageData(0, 0, w, h), d = im.data, o = d.slice(), i, j, k;
    var at = function (a, b) { return (b * w + a) * 4; }, put = function (q, col) { d[q] = col[0]; d[q + 1] = col[1]; d[q + 2] = col[2]; };
    var near = function (a, b, t) { return Math.abs(o[a] - o[b]) + Math.abs(o[a + 1] - o[b + 1]) + Math.abs(o[a + 2] - o[b + 2]) < t; };
    var done = {}, st = [], top = 0; while (top < h && !o[at(48, top) + 3]) top++;
    [[40, top + 16], [48, top + 22], [56, top + 16], [50, top + 12]].forEach(function (m) { st.push([m[0], m[1], at(m[0], m[1])]); });
    while (st.length) {
      var p = st.pop(); k = at(p[0], p[1]); if (p[0] < 0 || p[1] < 0 || p[0] >= w || p[1] > top + 46 || done[k] || o[k + 3] < 200 || !near(k, p[2], 34)) continue;
      done[k] = 1; put(k, (p[0] * 3 + p[1] * 7) % 23 === 0 ? [225, 229, 236] : [243, 241, 238]);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (e) { st.push([p[0] + e[0], p[1] + e[1], p[2]]); });
    }
    for (i = 0; i < w; i++) for (j = 0; j < h; j++) if (o[at(i, j) + 3] > 200) { if (j < 56) { put(at(i, j), [250, 249, 247]); put(at(i, j + 1), [243, 241, 238]); } break; }
    var green = function (q) { return o[q + 3] > 200 && o[q + 1] > o[q] + 6 && o[q + 1] > o[q + 2] + 6; };
    var bloom = function (q) { return o[q + 3] > 200 && Math.max(o[q], o[q + 1], o[q + 2]) - Math.min(o[q], o[q + 1], o[q + 2]) > 60 && o[q] > 150 && o[q] > o[q + 1]; };
    for (i = 2; i < w - 2; i++) for (j = 44; j < h - 2; j++) {
      k = at(i, j);
      if (bloom(k)) { for (var g = 0, a = -2; a <= 2; a++) for (var b = -2; b <= 2; b++) if (j + b < h && green(at(i + a, j + b))) g++; if (g >= 3) put(k, [84, 112, 82]); }
      if (green(k) && !green(at(i, j - 1))) { for (var run = 0; run < 20 && j + run < h && green(at(i, j + run)); run++); if (run < 9) put(k, [243, 241, 238]); }
    }
    x.putImageData(im, 0, 0);
  }
  // a street tree in a leaf color. The picture's pit has snow drawn in it, stone edging outside winter; a few orange pixels at its
  // top go outside fall (spec 019, part C6). The Block draws its trees from here too (SS.streetTree)
  function treeBase(leaf, sea) {
    if (!leaf) return canvasOf(StudioArt.paint('street-tree-bare', 'one', {}));
    var cv = canvasOf(StudioArt.paint('street-tree', 'one', { leaves: leaf })), x = cv.getContext('2d'), w = cv.width, h = cv.height, im = x.getImageData(0, 0, w, h), d = im.data, i;
    for (i = (h - 14) * w * 4; i < d.length; i += 4) if (d[i + 3] && Math.min(d[i], d[i + 1], d[i + 2]) > 150) { d[i] = 176; d[i + 1] = 158; d[i + 2] = 142; }
    if (sea !== 'fall') for (i = 0; i < 10 * w * 4; i += 4) if (d[i + 3] && d[i] > 110 && d[i + 1] < d[i] * .62 && d[i + 2] < d[i] * .5) d[i + 3] = 0;
    x.putImageData(im, 0, 0); return cv;
  }
  var blockTree = {};
  SS.streetTree = function (leaf, sea) {
    if (!window.StudioArt || !StudioArt.has('street-tree', 'one')) return null;
    var k = leaf + sea; if (blockTree.key !== k) blockTree = { key: k, cv: treeBase(leaf, sea), an: StudioArt.anchor('street-tree', 'one') };
    return blockTree;
  };

  // what falls past, behind the home (part D): petals, leaves or snow, drifting slowly; rain on a rainy day. The only thing
  // outside drawn every frame
  SS.rainOver = function (c, W, H, night) {
    if (SS.still()) return; var s = performance.now() / 1000; c.fillStyle = 'rgba(236,243,250,' + (.62 - .25 * night).toFixed(2) + ')';
    for (var i = 0; i < 110; i++) c.fillRect(Math.round(((i * 61.8 - s * 20) % W + W) % W), Math.round((i * 97 + s * 130) % (H + 6)) - 6, 1, 6);
  };
  function falling(c, T, W, H) {
    if (SS.still()) return;
    if (T.rain) { SS.rainOver(c, W, H, T.w.night); return; }
    var D = DROP[T.sea], snow = T.sea === 'winter', n = D.length ? snow ? 34 : 16 : 0, s = performance.now() / 1000; if (!n) return;
    c.globalAlpha = 1 - .45 * T.w.night;
    for (var j = 0; j < n; j++) {
      var y = (j * 71 + s * (snow ? 6.4 : 8.8) * (1 + j % 3 * .25)) % H, x = ((j * 137.5 + Math.sin((s * 4 + j * 9) / 9) * 8) % W + W) % W, z = 1 + j % 2;
      c.fillStyle = D[j % D.length]; c.fillRect(Math.round(x), Math.round(y), snow ? z : 2, z);
    }
    c.globalAlpha = 1;
  }
})();
