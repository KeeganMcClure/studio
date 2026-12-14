// Sarah's Sim: the sky and the neighborhood around the home (spec 001 part B, The sky and The neighborhood around the home;
// mockups/sky-v1 for the colors, sky-v3 for what's built; Dev prompt Dec 10, Job 9).
// The sky follows the clock (SS.now(), so ?date=, ?clock= and the checks' clock work) in every mode: day 8 AM to 4 PM,
// dusk 4 to 7 PM and dawn 6 to 8 AM, night 7 PM to 6 AM, blended over 30 minutes at each edge. The night is exactly the old
// backdrop (the radial #3a2633 to #22171f). Behind the home, on the room's own projection (SS.I.p + SS.OFF + the camera's
// toView), so it pans and zooms with the room: a snowy ground 16 tiles past the lot each way with faint lines every 4 tiles,
// the two back streets with curbs, rowhouses across them, far towers on the ground's far edges, and a lamp at the back
// corner. It's drawn in the view's own directions, so the streets and rowhouses always sit behind the home when it turns.
// Backdrop only: no taps.
(function () {
  var PAL = {
    day: { sky: ['#9fc3dc', '#c9dbe6', '#ece3da'], far: '#b7c6d3', farWin: '#b7c6d3', lit: '#b98473', shade: '#9c6a5c', roofTop: '#f4f1ee', trim: '#efe6dc', win: '#c9d8e4', winLit: '#c9d8e4', door: '#5b6b5e', snow: '#f3f1ee', snowSh: '#e1e5ec', street: '#cfd3da', curb: '#bfc4cc', lamp: '#f3e2b0', post: '#3b2a35', walk: '#e6dcd6', walkLine: '#d5c8c1', line: '#ece6da' },
    dusk: { sky: ['#4f4478', '#9a6f93', '#eba98c'], far: '#7a6388', farWin: '#f3c98a', lit: '#8a5560', shade: '#6c4252', roofTop: '#e6cdd2', trim: '#c9a3a3', win: '#5b4560', winLit: '#ffd38a', door: '#3d3040', snow: '#e8d3d7', snowSh: '#d2bccb', street: '#bfa9bd', curb: '#ad97ad', lamp: '#ffd38a', post: '#3b2a35', walk: '#d9c0c6', walkLine: '#c6abb6', line: '#d8c6cf' },
    night: { sky: ['#3a2633', '#2c1d28', '#22171f'], far: '#33232f', farWin: '#c9955a', lit: '#3a2630', shade: '#2c1c25', roofTop: '#4a4458', trim: '#3b2a35', win: '#2a1e28', winLit: '#f3c46a', door: '#1d131a', snow: '#4a4458', snowSh: '#3e3a4c', street: '#34303f', curb: '#2c2836', lamp: '#f3c46a', post: '#1d131a', walk: '#46404f', walkLine: '#3b3545', line: '#4a4556' }
  };
  SS.SKY_PAL = PAL;
  // minute of the day -> how much of each sky; the edges are 30 minutes wide, centered on the hour named in the spec
  var KEYS = [[0, 'night'], [345, 'night'], [375, 'dusk'], [465, 'dusk'], [495, 'day'], [945, 'day'], [975, 'dusk'], [1125, 'dusk'], [1155, 'night'], [1440, 'night']];
  function hex(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix3(w, a, b, c) { var A = hex(a), B = hex(b), C = hex(c); return '#' + [0, 1, 2].map(function (i) { return ('0' + Math.round(A[i] * w.day + B[i] * w.dusk + C[i] * w.night).toString(16)).slice(-2); }).join(''); }
  SS.skyWeights = function (d) {
    var m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60, w = { day: 0, dusk: 0, night: 0 };
    for (var i = 0; i < KEYS.length - 1; i++) if (m >= KEYS[i][0] && m <= KEYS[i + 1][0]) break;
    var a = KEYS[i], b = KEYS[i + 1], k = (m - a[0]) / Math.max(1, b[0] - a[0]); k = k * k * (3 - 2 * k);
    w[a[1]] += 1 - k; w[b[1]] += k; return w;
  };
  // the palette at a moment, blended; sky colors in .sky, and lit: whether windows glow (dusk and night)
  SS.skyAt = function (d) {
    var w = SS.skyWeights(d), T = { w: w, lit: w.day < .5 };
    Object.keys(PAL.day).forEach(function (k) { T[k] = k === 'sky' ? [0, 1, 2].map(function (i) { return mix3(w, PAL.day.sky[i], PAL.dusk.sky[i], PAL.night.sky[i]); }) : mix3(w, PAL.day[k], PAL.dusk[k], PAL.night[k]); });
    return T;
  };
  // words drawn straight on the backdrop: the tray ink on a light sky, light as before on the night (spec 001 part B)
  SS.backdropInk = function () { return SS.skyWeights(SS.now()).night >= .5 ? 'rgba(255,241,226,.85)' : SS.P.ink; };

  var cache = { key: null, cv: null };
  // draws the sky and the neighborhood over the whole screen (W x H) for camera cam, lot size L
  SS.drawSky = function (c, G, W, H) {
    var d = SS.now(), T = SS.skyAt(d), cam = G.cam, L = G.W.lot;
    var key = [W, H, Math.round(cam.x * 4), Math.round(cam.y * 4), cam.zoom.toFixed(3), L, T.sky.join(), T.street + T.walk, T.lit ? 1 : 0, SS.OFF.join()].join('|');
    if (cache.key !== key) { cache.key = key; cache.cv = paint(W, H, T, cam, L); }
    c.drawImage(cache.cv, 0, 0);
  };
  function paint(W, H, T, cam, L) {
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
    quad(P(A, A), P(B, A), P(B, B), P(A, B), T.snow);
    c.strokeStyle = T.snowSh; c.lineWidth = 1; c.globalAlpha = .35;
    for (var x = A; x <= B; x += 4) { var p1 = P(x, A), p2 = P(x, B); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke(); }
    for (var y = A; y <= B; y += 4) { var q1 = P(A, y), q2 = P(B, y); c.beginPath(); c.moveTo(q1[0], q1[1]); c.lineTo(q2[0], q2[1]); c.stroke(); }
    c.globalAlpha = 1;
    // the streets behind the lot on both back sides, each with a curb
    quad(P(A, -5), P(B, -5), P(B, -1.6), P(A, -1.6), T.street); quad(P(A, -1.6), P(B, -1.6), P(B, -1), P(A, -1), T.curb);
    quad(P(-5, A), P(-1.6, A), P(-1.6, B), P(-5, B), T.street); quad(P(-1.6, A), P(-1, A), P(-1, B), P(-1.6, B), T.curb);
    // the street in front (spec 001 part B, A street in front; mockup street-front-v1, Keegan Dec 13): flat ground along the lot's
    // +y edge in the view's directions, from the lot out: a brick sidewalk, a curb, the road with a faint dashed middle line, the
    // far curb and a strip of sidewalk. Ground only: no cars, no houses, no taps, and the home is drawn over it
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
    // the street lamp at the back corner, lit at dusk and night
    var lp = P(-1.4, -1.4), z = cam.zoom; c.fillStyle = T.post; c.fillRect(Math.round(lp[0]), Math.round(lp[1] - 34 * z), Math.round(2 * z), Math.round(34 * z));
    c.fillStyle = T.lit ? T.lamp : T.post; c.fillRect(Math.round(lp[0] - 2 * z), Math.round(lp[1] - 38 * z), Math.round(6 * z), Math.round(5 * z));
    if (T.lit) { var gl = c.createRadialGradient(lp[0] + z, lp[1] - 36 * z, 1, lp[0] + z, lp[1] - 36 * z, 14 * z); gl.addColorStop(0, 'rgba(255,211,138,.45)'); gl.addColorStop(1, 'rgba(255,211,138,0)'); c.fillStyle = gl; c.fillRect(lp[0] - 14 * z, lp[1] - 50 * z, 28 * z, 28 * z); }
    return cv;
  }
})();
