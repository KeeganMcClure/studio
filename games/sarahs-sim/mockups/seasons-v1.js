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
  // ---- MOCKUP seasons-v1 (Designer, Dec 31, 2026): the ground, streets, trees and houses follow the date ----
  var SEA = {
    winter: { snow: '#f3f1ee', snowSh: '#e1e5ec', hi: '#ffffff', street: '#cfd3da', curb: '#bfc4cc', walk: '#e6dcd6', walkLine: '#d5c8c1', line: '#ece6da' },
    spring: { lawn: '#9ec583', snow: '#a5cb8b', snowSh: '#8fb978', hi: '#c6e2ac', street: '#b3b1b9', curb: '#d2ccc5', walk: '#d5ab9b', walkLine: '#c0937f', line: '#e8dfc8' },
    summer: { lawn: '#86b36b', snow: '#8dba72', snowSh: '#78a75f', hi: '#aed394', street: '#b5b1b3', curb: '#d4cdc3', walk: '#d6a78f', walkLine: '#c18f77', line: '#ebe0c2' },
    fall: { lawn: '#a5b06c', snow: '#adb874', snowSh: '#96a261', hi: '#c8cf90', street: '#b1abb0', curb: '#cfc6be', walk: '#cd9f8b', walkLine: '#b78672', line: '#e6d9bf' }
  };
  var LEAF = { spring: '#f0a9bd', summer: '#6fa85c', fall: '#e2873a' }, LEAF2 = { spring: '#8fc47b', summer: '#5f9a50', fall: '#d9a441' };
  var FLECK = { spring: ['#fde3ea', '#ffe28a', '#ffffff'], summer: ['#78a75f', '#aed394', '#fff3c4'], fall: ['#e2873a', '#f0a94a', '#c8602e', '#f6cd5c'], winter: ['#e1e5ec'] };
  var DROP = { spring: ['#f7c3d1', '#fde3ea'], fall: ['#e2873a', '#f0a94a', '#c8602e'], winter: ['#ffffff'], summer: [] };
  // one season's colors under one of the three skies: the day color times how much the snow itself darkens
  function under(col, sky, season) { if (sky === 'day') return col; var A = hex(col), B = hex(PAL[sky].snow), C = hex(PAL.day.snow); return '#' + A.map(function (v, i) { return ('0' + Math.round(Math.min(255, v * B[i] / C[i] * (sky === 'night' ? 1.2 : 1))).toString(16)).slice(-2); }).join(''); }
  SS.OUTSIDE = { SEA: SEA, under: under };
  SS.rainyDay = function (d) { return !!window.MOCK_RAIN; };
  function seasonAt(d) { return window.MOCK_SEASON || SS.season(d); }
  var look0 = SS.look; SS.look = function (d, mode) { var l = look0(d, mode), w = SS.skyWeights(d), sk = w.day >= w.dusk && w.day >= w.night ? 'day' : w.dusk >= w.night ? 'dusk' : 'night', S = SEA[seasonAt(d)]; l.snowGround = [S.snow, S.snowSh, S.hi, S.lawn || S.snow].map(function (v) { v = under(v, sk); return SS.rainyDay(d) ? mixTo(v, '#5d6474', .12) : v; }); return l; };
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
    var w = SS.skyWeights(d), sea = seasonAt(d), T = { w: w, lit: w.day < .5, sea: sea, rain: SS.rainyDay(d) };
    Object.keys(PAL.day).forEach(function (k) { T[k] = k === 'sky' ? [0, 1, 2].map(function (i) { return mix3(w, PAL.day.sky[i], PAL.dusk.sky[i], PAL.night.sky[i]); }) : SEA[sea][k] && sea !== 'winter' ? mix3(w, SEA[sea][k], under(SEA[sea][k], 'dusk'), under(SEA[sea][k], 'night')) : mix3(w, PAL.day[k], PAL.dusk[k], PAL.night[k]); });
    if (T.rain) { T.sky = [0, 1, 2].map(function (i) { return mixTo(T.sky[i], ['#8f9cab', '#b4bcc6', '#cfd0d2'][i], .75 * (1 - w.night)); }); ['street', 'walk', 'curb', 'line', 'walkLine'].forEach(function (k) { T[k] = mixTo(T[k], '#5d6474', .28); }); ['snow', 'snowSh'].forEach(function (k) { T[k] = mixTo(T[k], '#5d6474', .12); }); }
    return T;
  };
  function mixTo(a, b, k) { var A = hex(a), B = hex(b); return '#' + A.map(function (v, i) { return ('0' + Math.round(v + (B[i] - v) * k).toString(16)).slice(-2); }).join(''); }
  // words drawn straight on the backdrop: the tray ink on a light sky, light as before on the night (spec 001 part B)
  SS.backdropInk = function () { return SS.skyWeights(SS.now()).night >= .5 ? 'rgba(255,241,226,.85)' : SS.P.ink; };

  var cache = { key: null, cv: null };
  // draws the sky and the neighborhood over the whole screen (W x H) for camera cam, lot size L
  SS.drawSky = function (c, G, W, H) {
    var d = SS.now(), T = SS.skyAt(d), cam = G.cam, L = G.W.lot;
    var key = [W, H, Math.round(cam.x * 4), Math.round(cam.y * 4), cam.zoom.toFixed(3), L, T.sky.join(), T.street + T.walk, T.lit ? 1 : 0, T.sea, T.rain ? 1 : 0, SS.OFF.join()].join('|');
    if (cache.key !== key) { cache.key = key; miss = false; var t0 = performance.now(); cache.cv = paint(W, H, T, cam, L); (window.PT = window.PT || []).push(performance.now() - t0); if (miss) cache.key = null; }
    c.drawImage(cache.cv, 0, 0); fall(c, T, W, H, G.t || 0);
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
    quad(P(A, A), P(B, A), P(B, B), P(A, B), T.snow); quad(P(A - 24, B), P(A, -1), P(B, -1), P(B + 24, B + 24), T.snow); quad(P(A - 24, B), P(B + 24, B), P(B + 24, B + 60), P(A - 24, B + 60), T.snow); quad(P(B, -1), P(B + 60, -1), P(B + 60, B + 60), P(B, B + 60), T.snow);
    c.strokeStyle = T.snowSh; c.lineWidth = 1; c.globalAlpha = .35;
    for (var x = A; x <= B; x += 4) { var p1 = P(x, A), p2 = P(x, B); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.stroke(); }
    for (var y = A; y <= B; y += 4) { var q1 = P(A, y), q2 = P(B, y); c.beginPath(); c.moveTo(q1[0], q1[1]); c.lineTo(q2[0], q2[1]); c.stroke(); }
    c.globalAlpha = 1;
    // the streets behind the lot on both back sides, each with a curb
    quad(P(A, -5), P(B, -5), P(B, -1.6), P(A, -1.6), T.street); quad(P(A, -1.6), P(B, -1.6), P(B, -1), P(A, -1), T.curb);
    quad(P(-5, A), P(-1.6, A), P(-1.6, B), P(-5, B), T.street); quad(P(-1.6, A), P(-1, A), P(-1, B), P(-1.6, B), T.curb);
    [[P(A, -6), P(B, -6), P(B, -5), P(A, -5)], [P(-6, A), P(-5, A), P(-5, B), P(-6, B)]].forEach(function (q) { poly(q, T.walk); });   // the far sidewalks, in front of the drawn houses
    c.strokeStyle = T.walkLine; c.lineWidth = 1; for (var bw = -5; bw <= B; bw++) [[P(bw, -6), P(bw, -5)], [P(-6, bw), P(-5, bw)]].forEach(function (q) { c.beginPath(); c.moveTo(q[0][0], q[0][1]); c.lineTo(q[1][0], q[1][1]); c.stroke(); });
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
    var zz = cam.zoom, dot = function (p, dw, dh, col) { c.fillStyle = col; c.fillRect(Math.round(p[0]), Math.round(p[1]), Math.max(1, Math.round(dw * zz)), Math.max(1, Math.round(dh * zz))); };
    var skyc = function (h) { return mix3(w, h, under(h, 'dusk'), under(h, 'night')); };
    var under2 = skyc;
    var fr = seeded(5), fl = FLECK[T.sea];
    for (var k = 0; k < 420; k++) { var fx = A + fr() * (B - A), fy = A + fr() * (B - A), pick = fl[Math.floor(fr() * fl.length)], onWalk = fy > F && fy < F + 1.2 || fy > F + 5.7 && fy < F + 6.9, grass = fy > F + 7 || fx > L + .2 && fy > -1 && fy < F || T.sea === 'fall' && onWalk; if (!grass) continue; var fp = P(fx, fy); if (T.sea === 'winter') dot(fp, 3, 1, skyc(pick)); else if (T.sea === 'fall') { dot(fp, 2, 1, skyc(pick)); } else { dot([fp[0], fp[1] + zz], 1, 2, T.snowSh); dot(fp, 2, 1, skyc(pick)); } }
    if (T.rain) [[-.5, 2.6, 1.1], [4, 4.3, .8], [8.5, 2.4, 1.3], [12, 4.4, 1], [-5, 3.9, 1.2], [2.6, .6, .5], [10.4, .5, .5]].forEach(function (q) { var pp = P(q[0], F + q[1]); c.fillStyle = mixTo(T.street, T.sky[1], .55); c.beginPath(); c.ellipse(pp[0], pp[1], q[2] * 16 * zz, q[2] * 5 * zz, 0, 0, 7); c.fill(); c.fillStyle = mixTo(T.street, '#ffffff', .45 * (1 - w.night)); c.fillRect(Math.round(pp[0] - 6 * zz), Math.round(pp[1] - 2 * zz), Math.round(7 * zz), Math.max(1, Math.round(zz))); });
    if (T.sea === 'winter') { // snow pushed to the curbs
      quad(P(A, F + 1.7), P(A, F + 2.05), P(B, F + 2.05), P(B, F + 1.7), T.snow); quad(P(A, F + 4.85), P(A, F + 5.2), P(B, F + 5.2), P(B, F + 4.85), T.snow); }
    // the drawn rowhouses from The Block (72 px wide = 3 of its tiles = 3.27 of these), the right row as drawn and the left row
    // mirrored, far to near; each one toned a little toward the sky so the home stays the brightest thing
    var U = 72 / 22, ROW = ['priya', 'mj', 'dot', 'mj', 'priya', 'dot', 'mj', 'dot'], COL = ['mj', 'dot', 'priya', 'dot', 'mj', 'priya', 'dot', 'mj'], list = [];
    for (var i = 0; -6 + i * U < B - 1; i++) { list.push([-6 + i * U, -6, ROW[i % 8], false, i]); list.push([-6, -6 + i * U, COL[i % 8], true, i + 20]); }
    quad(P(-10, -10, 84), P(-6, -10, 84), P(-6, -6, 84), P(-10, -6, 84), mixTo(T.sea === 'winter' ? under2('#eeecea') : under2('#7a6a6e'), T.sky[1], .24)); // the corner behind both rows
    var cp = P(-6, -6); [[-16, under2('#8f5f52')], [-7, under2('#8f5f52')], [0, under2('#a8705f')]].forEach(function (q) { c.fillStyle = mixTo(q[1], T.sky[1], .24); c.fillRect(Math.round(cp[0] + q[0] * zz), Math.round(cp[1] - 94 * zz), Math.round(9 * zz), Math.round(98 * zz)); }); c.fillStyle = mixTo(under2('#e4dac6'), T.sky[1], .24); c.fillRect(Math.round(cp[0] - 16 * zz), Math.round(cp[1] - 97 * zz), Math.round(25 * zz), Math.round(6 * zz));
    list.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
    list.forEach(function (h) { var pic = housePic(h[2], h[3], T, h[4]), p = P(h[0], h[1]); if (pic) { c.imageSmoothingEnabled = false; c.drawImage(pic, Math.round(p[0] - (h[3] ? pic.width - 4 - 1 : 4) * zz), Math.round(p[1] - 124 * zz), Math.round(pic.width * zz), Math.round(pic.height * zz)); } });
    // street trees: along the far sidewalks and out on the grass in front, never where one would have to stand over the home
    var trees = []; for (var tx = -2.6; tx < B; tx += U * 2) { trees.push([tx, -5.3, tx > 2 ? 1 : 0]); trees.push([-5.3, tx, tx > 2 ? 0 : 1]); }
    [[-3.5, F + 13.2], [2.5, F + 11.6], [7.5, F + 11.6], [14, F + 9.6], [-9, F + 11.2]].forEach(function (q, i) { trees.push([q[0], q[1], i]); });
    trees.sort(function (a, b) { return a[0] + a[1] - b[0] - b[1]; });
    trees.forEach(function (q) { var pic = treePic(T, q[2] % 2 === 1), p = P(q[0], q[1]), an = T.sea === 'winter' ? [12, 52] : [16, 56]; if (pic) c.drawImage(pic, Math.round(p[0] - an[0] * zz), Math.round(p[1] - an[1] * zz), Math.round(pic.width * zz), Math.round(pic.height * zz)); });
    // the street lamp at the back corner, lit at dusk and night
    var lp = P(-1.4, -1.4), z = cam.zoom; c.fillStyle = T.post; c.fillRect(Math.round(lp[0]), Math.round(lp[1] - 34 * z), Math.round(2 * z), Math.round(34 * z));
    c.fillStyle = T.lit ? T.lamp : T.post; c.fillRect(Math.round(lp[0] - 2 * z), Math.round(lp[1] - 38 * z), Math.round(6 * z), Math.round(5 * z));
    if (T.lit) { var gl = c.createRadialGradient(lp[0] + z, lp[1] - 36 * z, 1, lp[0] + z, lp[1] - 36 * z, 14 * z); gl.addColorStop(0, 'rgba(255,211,138,.45)'); gl.addColorStop(1, 'rgba(255,211,138,0)'); c.fillStyle = gl; c.fillRect(lp[0] - 14 * z, lp[1] - 50 * z, 28 * z, 28 * z); }
    return cv;
  }
  var T0 = '', miss = false, pics = {}, GLASS = '#a9c6d8';
  function toned(id, colors, T, haze, before, litSeed) {
    var A = window.StudioArt, a = A.paint(id, 'one', colors.glass ? { glass: GLASS } : colors), cv = document.createElement('canvas'); cv.width = a.width; cv.height = a.height; var x = cv.getContext('2d'); x.drawImage(a, 0, 0); if (before) before(x);
    var m = mix3(T.w, '#ffffff', '#e0b3bb', '#4d4560'); if (T.rain) m = mixTo(m, '#8d95a5', .3 * (1 - T.w.night));
    var tint = function (op, col, al) { x.globalCompositeOperation = op; x.globalAlpha = al; x.fillStyle = col; x.fillRect(0, 0, cv.width, cv.height); };
    var keep = document.createElement('canvas'); keep.width = a.width; keep.height = a.height; keep.getContext('2d').drawImage(cv, 0, 0);
    tint('multiply', m, 1); tint('source-over', T.sky[1], haze * (1 - T.w.night * .6)); x.globalCompositeOperation = 'destination-in'; x.globalAlpha = 1; x.drawImage(keep, 0, 0); x.globalCompositeOperation = 'source-over';
    if (colors.glass && T.lit) { // the glass, found by painting it twice: warm in some windows after dark
      var d1 = data(A.paint(id, 'one', { glass: '#000000' })), d2 = data(A.paint(id, 'one', { glass: '#ffffff' })), im = x.getImageData(0, 0, a.width, a.height), g = hex(T.winLit), sh = T.w.night;
      for (var i = 0; i < d1.length; i += 4) if (d1[i + 3] && Math.abs(d1[i] - d2[i]) > 40) { var px = (i / 4) % a.width, py = Math.floor(i / 4 / a.width); if ((Math.floor(px / 20) + Math.floor((py + px / 2) / 34) + litSeed) % 3 === 0) continue; im.data[i] = g[0]; im.data[i + 1] = g[1]; im.data[i + 2] = g[2]; }
      x.putImageData(im, 0, 0);
    }
    return cv;
  }
  function data(cv) { var k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; var x = k.getContext('2d'); x.drawImage(cv, 0, 0); return x.getImageData(0, 0, cv.width, cv.height).data; }
  var HT = { priya: 80, dot: 84, mj: 84, theo: 92, sarah: 88 };
  function key(T) { return [T.sea, T.rain, T.w.day.toFixed(1), T.w.dusk.toFixed(1)].join(); }
  function housePic(who, flip, T, n) {
    var id = SS.ART.has('street-' + who, 'one') ? 'street-' + who : 'home-' + who, k = 'h' + who + flip + (n % 3) + key(T); if (pics[k]) return pics[k]; if (!StudioArt.has(id, 'one')) { miss = true; return null; }
    var a = toned(id, { glass: 1 }, T, .24, T.sea === 'winter' ? function (x) { SNOW(x); } : null, n), o = a;
    if (flip) { o = document.createElement('canvas'); o.width = a.width; o.height = a.height; var x = o.getContext('2d'); x.translate(a.width, 0); x.scale(-1, 1); x.drawImage(a, 0, 0); }
    return pics[k] = o;
  }
  // snow on a drawn house: its own flat roof (filled out from the roof's middle), a cap along the top edge, and a dusting on
  // the plants, whose flowers rest for the winter. All found in the picture itself, so it fits every house
  function SNOW(x) {
    var w = x.canvas.width, h = x.canvas.height, im = x.getImageData(0, 0, w, h), d = im.data, at = function (i, j) { return (j * w + i) * 4; };
    var o = d.slice(), put = function (k, col) { d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; };
    var near = function (a, b, t) { return Math.abs(o[a] - o[b]) + Math.abs(o[a + 1] - o[b + 1]) + Math.abs(o[a + 2] - o[b + 2]) < t; };
    var done = {}, q = []; for (var top = 0; top < h && !o[at(48, top) + 3]; top++); 
    [[40, top + 16], [48, top + 22], [56, top + 16], [50, top + 12]].forEach(function (m) { q.push([m[0], m[1], at(m[0], m[1])]); });
    while (q.length) { var p = q.pop(), k = at(p[0], p[1]); if (p[0] < 0 || p[1] < 0 || p[0] >= w || p[1] > top + 46 || done[k] || o[k + 3] < 200 || !near(k, p[2], 34)) continue; done[k] = 1; put(k, (p[0] * 3 + p[1] * 7) % 23 === 0 ? [225, 229, 236] : [243, 241, 238]); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (e) { q.push([p[0] + e[0], p[1] + e[1], p[2]]); }); }
    for (var i = 0; i < w; i++) for (var j = 0; j < h; j++) if (o[at(i, j) + 3] > 200) { if (j < 56) { put(at(i, j), [250, 249, 247]); put(at(i, j + 1), [243, 241, 238]); } break; }
    var green = function (k) { return o[k + 3] > 200 && o[k + 1] > o[k] + 6 && o[k + 1] > o[k + 2] + 6; }, bloom = function (k) { return o[k + 3] > 200 && Math.max(o[k], o[k + 1], o[k + 2]) - Math.min(o[k], o[k + 1], o[k + 2]) > 60 && o[k] > 150 && o[k] > o[k + 1]; };
    for (i = 2; i < w - 2; i++) for (j = 44; j < h - 2; j++) { k = at(i, j);
      if (bloom(k)) { for (var g = 0, u = -2; u <= 2; u++) for (var v = -2; v <= 2; v++) if (green(at(i + u, j + v))) g++; if (g >= 3) put(k, [84, 112, 82]); }
      if (green(k) && !green(at(i, j - 1))) { for (var run = 0; run < 20 && green(at(i, j + run)); run++); if (run < 9) put(k, [243, 241, 238]); } }
    x.putImageData(im, 0, 0);
  }
  // the tree picture's pit has snow drawn in it: outside winter that snow becomes stone edging
  function PIT(x) { var w = x.canvas.width, h = x.canvas.height, im = x.getImageData(0, h - 14, w, 14), d = im.data; for (var i = 0; i < d.length; i += 4) if (d[i + 3] && Math.min(d[i], d[i + 1], d[i + 2]) > 150) { d[i] = 176; d[i + 1] = 158; d[i + 2] = 142; } x.putImageData(im, 0, h - 14); if (T0 === 'fall') return; im = x.getImageData(0, 0, w, 10); d = im.data; for (i = 0; i < d.length; i += 4) if (d[i + 3] && d[i] > 110 && d[i + 1] < d[i] * .62 && d[i + 2] < d[i] * .5) d[i + 3] = 0; x.putImageData(im, 0, 0); }
  function treePic(T, alt) { T0 = T.sea; var id = T.sea === 'winter' ? 'street-tree-bare' : 'street-tree', k = 't' + alt + key(T); if (pics[k]) return pics[k]; if (!StudioArt.has(id, 'one')) { miss = true; return null; } return pics[k] = toned(id, T.sea === 'winter' ? {} : { leaves: (alt ? LEAF2 : LEAF)[T.sea] }, T, .06, T.sea === 'winter' ? null : PIT, 0); }
  // what falls past, behind the home: petals, leaves or snow, or rain on a rainy day
  function fall(c, T, W, H, t) {
    if (T.rain && T.sea !== 'winter') { c.fillStyle = 'rgba(236,243,250,' + (.62 - .25 * T.w.night) + ')'; for (var i = 0; i < 110; i++) { var y = (i * 97 + t * 26) % H, x = ((i * 61.8 - t * 5) % W + W) % W; c.fillRect(Math.round(x), Math.round(y), 1, 6); } return; }
    var D = DROP[T.sea]; if (!D.length) return; var n = T.sea === 'winter' ? 34 : 16;
    for (var j = 0; j < n; j++) { var yy = (j * 71 + t * (T.sea === 'winter' ? 1.6 : 2.2) * (1 + j % 3 * .25)) % H, xx = (j * 137.5 + Math.sin((t + j * 9) / 9) * 8 + W) % W; c.fillStyle = D[j % D.length]; c.globalAlpha = 1 - .45 * T.w.night; c.fillRect(Math.round(xx), Math.round(yy), T.sea === 'winter' ? 1 + j % 2 : 2, T.sea === 'winter' ? 1 + j % 2 : 1 + j % 2); } c.globalAlpha = 1;
  }
})();
