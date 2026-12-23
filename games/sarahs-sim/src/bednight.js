// Sarah's Sim: the two of them in bed (Keegan, Dec 22; mockups/bed-night-v2.png). Lying in a bed the usual way, asleep or
// scrolling, one of them or both: a sleeping head (pose-bed-head, cut from pose-bed-pair) upright on the bed's own pillow, and
// a long soft shape under the bed's own quilt from chin to foot. No PixelLab gens: the covers are drawn here.
//   Everything is worked out on the bed's picture as it was drawn (BEDS, in its own pixels), then turned over with it, so it
//   fits every turn and takes the same light and shade side as the bed. Each drawing is kept (KEPT) until something changes.
//   The quilt's color is read off the painted picture, so a repainted or patterned quilt carries over the shape.
//   The code beds (?art=code) keep the code head and covers (agents.js, drawLie).
(function () {
  var A = window.StudioArt, FH = SS.FH;
  // Each bed picture: head and foot, the ends of the mattress's top, [far side, near side]; lanes, where each person lies
  // across it, far to near; edge, how far down (0 to 1) the quilt starts; chin, where the chin is; sheet, a pixel of plain
  // sheet; over, the shapes that stand in front of them (the footboard, or the headboard when that end is nearer). near: the
  // head end is toward you, so only the top of the head shows over the headboard; sink: how much lower the head lies there.
  // The bunk's people sleep in the top bunk (a head doesn't fit under it), and both its pictures have the pillow up the screen
  var BEDS = SS.BED_LIE = {
    'double-bed': {
      front: { head: [[34, 10], [57, 22]], foot: [[4, 27], [27, 41]], lanes: [.27, .73], edge: .36, chin: .2, sheet: [48, 20],
        over: [[-1, 26.5, 8, 26.5, 13, 28, 17, 31, 21, 32.5, 25, 37, 28, 42.5, 28, 58, -1, 58]] },
      back: { near: true, head: [[5, 17], [29, 30]], foot: [[29, 5], [51, 17]], lanes: [.27, .73], edge: .33, chin: .05, sheet: [28, 23],
        over: [[-1, 13, 3, 9.5, 10, 9.5, 13, 11.5, 16, 14, 20, 17, 23, 20, 26, 24.5, 26, 29, 22, 24, 18, 20, 14, 17, 10, 13.5, 4, 12.5, 2, 15, -1, 16],
          [0, 13, 3, 13, 3, 32, 0, 32], [4, 12, 5, 12, 5, 28, 4, 28], [8, 12, 9, 12, 9, 31, 8, 31], [12, 13, 14, 13, 14, 34, 12, 34], [16, 16, 18, 16, 18, 35, 16, 35], [20, 20, 21, 20, 21, 37, 20, 37], [23, 22, 26, 22, 26, 45, 23, 45]] } },
    'single-bed': {
      front: { head: [[20, 9], [35, 17]], foot: [[3, 19], [18, 26]], lanes: [.5], edge: .42, chin: .22, sheet: [18, 11], over: [] },
      back: { near: true, sink: 5, head: [[6, 9], [18, 16]], foot: [[22, 1], [34, 7.5]], lanes: [.5], edge: .28, chin: .02, sheet: [12, 9],
        over: [[-1, 4.5, 2, 4.5, 15, 12.5, 15, 28, -1, 28]] } },
    'bunk-bed': {
      front: { head: [[22, 6], [33, 12]], foot: [[8, 13], [19, 19]], lanes: [.5], edge: .4, chin: .2, sheet: [27, 9],
        over: [[-1, 9.5, 4, 9.5, 17, 17.5, 17, 42, -1, 42]] },
      back: { head: [[13, 5.5], [3, 10.5]], foot: [[31, 13.5], [21, 18.5]], lanes: [.5], edge: .42, chin: .2, sheet: [9, 9],
        over: [[-1, 9.5, 5, 10, 20, 17, 23, 16.5, 33, 11, 38, 9.5, 38, 45, -1, 45]] } }
  };
  var PAD = 14;   // room round the bed's picture for a head over the headboard, in map pixels
  var KEPT = window.StudioCache ? StudioCache.make('ss.inbed', 1.5e6) : null;
  function lerp(a, b, k) { return a + (b - a) * k; }
  function canvas(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  function pixels(cv, w, h) { var c = canvas(w || cv.width, h || cv.height).getContext('2d'); c.drawImage(cv, 0, 0); return c.getImageData(0, 0, c.canvas.width, c.canvas.height).data; }
  function inside(pt, x, y) { var on = false; for (var i = 0, n = pt.length, j = n - 2; i < n; j = i, i += 2) if ((pt[i + 1] > y) !== (pt[j + 1] > y) && x < (pt[j] - pt[i]) * (y - pt[i + 1]) / (pt[j + 1] - pt[i + 1]) + pt[i]) on = !on; return on; }

  // is this bed drawn this way? 1 yes; 0 its pictures or the head's are still on their way; -1 no: the code head and covers
  SS.bedNight = function (G, who, bed) {
    var W = G && G.W, d = W && W.def(bed); if (!d || !BEDS[d.id] || !A || !A.any() || !G.save || (who !== 'sarah' && who !== 'keegan')) return -1;
    var D = SS.mapWear && SS.mapWear(G, who, true); if (!D || !D.k) return -1;
    var a = A.state('pose-bed-head', who + '.map.front'); if (a < 0) return -1;
    if (!SS.artPieceReady(d)) return A.state(d.id, 'front') < 0 || A.state(d.id, 'back') < 0 ? -1 : 0;
    return a;
  };

  // the bed as painted, with what the covers need from it: the quilt's color, the sheet's, and what stands in front of them
  function bedPic(d, bed, rot) {
    var L = SS.artPieceLayers(d, bed, rot), B = BEDS[d.id][L.base] || BEDS[d.id].front, key = 'bed|' + L.key, got = KEPT && KEPT.get(key); if (got) return got;
    var w = L.cv.width, h = L.cv.height, px = pixels(L.cv), pm = pixels(L.parts), quilt = new Uint8Array(w * h), n = {}, top = null, x, y, i;
    for (i = 0; i < w * h; i++) {
      var part = pm[i * 4 + 3] > 127 ? L.names['#' + [0, 1, 2].map(function (q) { return pm[i * 4 + q] > 127 ? 'ff' : '00'; }).join('')] : null;
      quilt[i] = part === 'quilt' ? 1 : part === 'sheets' ? 2 : 0;
      if (quilt[i] === 1) { var k = px[i * 4] << 16 | px[i * 4 + 1] << 8 | px[i * 4 + 2]; n[k] = (n[k] || 0) + 1; if (top === null || n[k] > n[top]) top = k; }
    }
    var over = canvas(w, h), oc = over.getContext('2d'), od = oc.createImageData(w, h);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x; if (px[i * 4 + 3] < 128 || quilt[i]) continue;
      if (B.over.some(function (pt) { return inside(pt, x + .5, y + .5); })) for (var q = 0; q < 4; q++) od.data[i * 4 + q] = px[i * 4 + q];
    }
    oc.putImageData(od, 0, 0); L.props.forEach(function (p) { oc.drawImage(p.cv, p.x, p.y); });   // a throw or a cushion on the bed
    i = (B.sheet[1] * w + B.sheet[0]) * 4;
    var out = { B: B, w: w, h: h, an: L.an, flip: L.flip, key: L.key, over: over, px: px, quilt: quilt, patterned: L.patterned, top: [top >> 16 & 255, top >> 8 & 255, top & 255], sheet: [px[i], px[i + 1], px[i + 2]] };
    if (KEPT) KEPT.set(key, out, w * h * 3); return out;
  }

  // the line someone lies along, chin to foot, in the picture's pixels: at(k) for k 0 (head end) to 1 (foot), and the step across
  // the bed for one tile
  function lane(B, d, f) {
    var end = function (e) { return [lerp(e[0][0], e[1][0], f), lerp(e[0][1], e[1][1], f)]; }, h = end(B.head), t = end(B.foot);
    return { at: function (k) { return [lerp(h[0], t[0], k), lerp(h[1], t[1], k)]; }, side: [(B.head[1][0] - B.head[0][0]) / d.w, (B.head[1][1] - B.head[0][1]) / d.w] };
  }

  // the covers: .4 of a tile wide each side at the shoulders and .28 at the legs, 3 px high, a small rise at the feet. Drawn as
  // points of a low hill, back to front; its color is the quilt under each point (the sheet above the quilt's edge), lighter
  // along the far slope and darker down the near one, and where it meets the quilt it is the quilt, so it has no outline
  function covers(c, P, d, L, S, rise, snug) {
    var B = P.B, w = (P.w + PAD * 2) * S, h = (P.h + PAD * 2) * S, im = c.getImageData(0, 0, w, h), o = im.data, near = new Float32Array(w * h).fill(-1e9);
    var a = B.near ? .13 : B.chin + .06, z = B.near ? .94 : .95, H = 3 + (rise ? 1 : 0), len = Math.hypot(L.at(z)[0] - L.at(a)[0], L.at(z)[1] - L.at(a)[1]);
    var nt = Math.ceil(len * S * 3), ns = Math.ceil(d.w * 9 * S * 3);
    for (var i = 0; i <= nt; i++) {
      var t = i / nt, k = lerp(a, z, t), m = L.at(k), cap = Math.min(1, Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - t / .1), 2))), Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, 1 - (1 - t) / .12), 2))));
      var wide = lerp(.4, .28, Math.min(1, t / .75)) * snug * (.55 + .45 * cap), tall = H * cap * (t < .75 ? lerp(1, .72, t / .75) : t < .9 ? lerp(.72, .95, (t - .75) / .15) : .95) * (B.near ? 1 : Math.min(1, .55 + .45 * (k - a) / Math.max(.05, B.edge - a)));   // low at the chin, so the face stays clear
      for (var j = 0; j <= ns; j++) {
        var s = j / ns * 2 - 1, up = tall * Math.pow(Math.cos(s * Math.PI / 2), .7), fx = m[0] + L.side[0] * wide * s, fy = m[1] + L.side[1] * wide * s;
        var X = Math.floor((fx + PAD) * S), Y = Math.floor((fy - up + PAD) * S); if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        var q = Y * w + X; if (fy < near[q]) continue; near[q] = fy;
        var sheet = k < B.edge, col = sheet ? P.sheet : P.top;
        if (!sheet && P.patterned) { var u = Math.floor(fy) * P.w + Math.floor(fx); if (P.quilt[u] === 1) col = [P.px[u * 4], P.px[u * 4 + 1], P.px[u * 4 + 2]]; }
        var lit = s < -.28 && s > -.6 && t > .08 && t < .8 ? .28 : 0, dim = s > .62 ? .74 : s > .16 ? .87 : 1; if (sheet) { lit = 0; dim = s > .16 ? .84 : 1; } else if (t > .97 && !B.near) dim = Math.min(dim, .87);
        for (var e = 0; e < 3; e++) o[q * 4 + e] = Math.round(col[e] * dim + (255 - col[e]) * lit); o[q * 4 + 3] = 255;
      }
    }
    c.putImageData(im, 0, 0);
  }
  // the head at this size: { im, k } (k: its pixels to one map pixel). With the head end toward you it is the top of the head:
  // the same shape, all hair
  function headPic(G, who, S, crown) {
    var D = SS.mapWear(G, who, true), cs = SS.artPoseColors(G, who, D), look = SS.lookOf(G, who) || {}, z = S > 1 && A.has('pose-bed-head', who + '.zoom.front'), v = who + (z ? '.zoom.front' : '.map.front');
    var cols = { skin: cs.skin, hair: cs.hair, beard: look.beard === false || look.beard === null ? cs.skin : cs.hair }, key = v + JSON.stringify(cols) + cs.hairHi;
    if (crown) cols = { skin: cs.hair, hair: cs.hair, beard: cs.hair };
    var im = A.paint('pose-bed-head', v, cols, { tone: { hair: cs.hairHi, beard: cs.hairHi } });
    return { im: crown ? crownOf(im, cs.hair) : im, k: z ? 2 : 1, key: key, skin: cs.skin };
  }
  // the top of a head: no face, the inside all hair in a few darker strands, the outline as it was
  function crownOf(im, hair) {
    var w = im.width, h = im.height, d = pixels(im), rgb = A.rgb(hair), cv = canvas(w, h), c = cv.getContext('2d'), out = c.createImageData(w, h), clear = function (x, y) { return x < 0 || y < 0 || x >= w || y >= h || d[(y * w + x) * 4 + 3] < 128; };
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = (y * w + x) * 4; if (clear(x, y)) continue;
      var edge = clear(x - 1, y) || clear(x + 1, y) || clear(x, y - 1), k = Math.abs(x - w / 2 + .5) * .7 + y; k = Math.floor(k) % (w > 16 ? 5 : 3) === 0 ? .85 : 1;
      for (var q = 0; q < 3; q++) out.data[i + q] = edge ? d[i + q] : Math.round(rgb[q] * k); out.data[i + 3] = 255;
    }
    c.putImageData(out, 0, 0); return cv;
  }

  // whose place is whose, 0 to 1 across the bed from its far side: the far or the near side by where they lie. Two in a narrow
  // bed lie close together, one each side of the middle
  function place(G, bed, d, B, a) {
    var y = function (p) { return Math.round(SS.vp(p[0], p[1], 0)[1] * 10); };
    if (B.lanes.length < 2) {
      var o = G.agents.filter(function (b) { return b !== a && b.on === bed.uid && b.pose === 'lie' && !b.hidden && b.kind === 'person'; })[0]; if (!o) return B.lanes[0];
      var ya = y([a.x, a.y]), yo = y([o.x, o.y]); return (ya === yo ? a.who === 'sarah' : ya < yo) ? .24 : .76;
    }
    var M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 }), u = M.wp(d.w * .3, d.d * .5), v = M.wp(d.w * .7, d.d * .5), mine = Math.hypot(u[0] - a.x, u[1] - a.y) <= Math.hypot(v[0] - a.x, v[1] - a.y) ? u : v;
    return B.lanes[y(mine) === Math.min(y(u), y(v)) ? 0 : 1];
  }
  // one of them in this bed, drawn. Returns where the top of the head is on screen (bubbles and the bar go over it) and the
  // boxes a tap finds them by, or null for the code head and covers
  SS.drawBedNight = function (c, a, bed, t) {
    var G = SS.G, ok = SS.bedNight(G, a.who, bed); if (ok < 0) return null;
    var W = G.W, d = W.def(bed), vq = SS.vplace(bed.x, bed.y, bed.r || 0, d.w, d.d), q = SS.I.p(vq.x, vq.y, W.floorOf(bed) * FH), X0 = Math.round(q[0]), Y0 = Math.round(q[1]);
    if (!ok) return { head: [X0, Y0 - 16], boxes: null };   // the pictures arrive in a moment: nothing drawn till then, never the code head
    var P = bedPic(d, bed, vq.rot), B = P.B, S = SS.ZOOM > 1 ? SS.ZOOM : 1;
    var f = place(G, bed, d, B, a), snug = B.lanes.length < 2 && f !== B.lanes[0] ? .62 : 1;
    var L = lane(B, d, f), chin = L.at(B.chin), an = A.anchor('pose-bed-head', a.who + '.map.front'), hs = A.size('pose-bed-head', a.who + '.map.front');
    if (a.lieToward) chin = [chin[0] + (f < .5 ? 1 : -1) * (a.lieShift || 3) * (B.head[1][0] > B.head[0][0] ? 1 : -1), chin[1] + (f < .5 ? 1 : -1) * Math.round((a.lieShift || 3) / 2)];   // leaning toward the other (together.js)
    var hx = Math.round(chin[0]), hy = Math.round(chin[1] + (B.sink || 0)), hp = headPic(G, a.who, S, B.near), phone = a.arms === 'phone', breath = SS.bedBreathing(t || 0);
    var key = [a.who, S, f, snug, hx, hy, phone, breath, hp.key, P.key, S > 1 && SS.smoothHi() ? 's' : ''].join('|'), cv = KEPT && KEPT.get(key);
    if (!cv) {
      cv = canvas((P.w + PAD * 2) * S, (P.h + PAD * 2) * S); var x = cv.getContext('2d', { willReadFrequently: true }); x.imageSmoothingEnabled = false;
      var head = function () {
        var hw = hp.im.width / hp.k * S, hh = hp.im.height / hp.k * S, l = (hx - (P.flip ? hs[0] - 1 - an[0] : an[0]) + PAD) * S, tp = (hy - an[1] + PAD) * S;
        if (B.near) hh = (an[1] + 1) * S;   // no neck from this side
        x.save(); if (P.flip) { x.translate(l + hw, tp); x.scale(-1, 1); } else x.translate(l, tp);   // the face itself never turns over with the bed
        x.drawImage(hp.im, 0, 0, hp.im.width, hh / S * hp.k, 0, 0, hw, hh); x.restore();
      };
      if (B.near) { covers(x, P, d, L, S, breath, snug); if (phone) drawPhone(x, P, L, S, hp, null); head(); }
      else { head(); covers(x, P, d, L, S, breath, snug); if (phone) drawPhone(x, P, L, S, hp, [hx, hy]); }
      // the footboard or the headboard, a throw, in front of them and only where they are; smoothed at zoom like the bed itself
      x.globalCompositeOperation = 'source-atop';
      var hi = SS.smoothHi && SS.smoothHi(), ov = (hi && hi(P.over, P.key)) || P.over; x.drawImage(ov, PAD * S, PAD * S, P.w * S, P.h * S);
      if (KEPT) KEPT.set(key, cv);
    }
    if (SS.ZSEEN) { var sk = 'bed-night@' + SS.ZOOM; SS.ZSEEN[sk] = (SS.ZSEEN[sk] || 0) + 1; }
    var at = function (px, py) { return [P.flip ? X0 + P.an[0] + 1 - px : X0 - P.an[0] + px, Y0 - P.an[1] + py]; }, w = cv.width / S, h = cv.height / S;
    c.save(); c.imageSmoothingEnabled = false; if (a.bedClip) SS.clipFront(c, a.bedClip);
    if (P.flip) { c.translate(X0 + P.an[0] + 1 + PAD, Y0 - P.an[1] - PAD); c.scale(-1, 1); c.drawImage(cv, 0, 0, w, h); } else c.drawImage(cv, X0 - P.an[0] - PAD, Y0 - P.an[1] - PAD, w, h);
    c.restore();
    // taps: the head, and the covers down to the knees in four boxes; the foot of the bed stays the bed's
    var ht = at(hx + .5, hy - an[1]), boxes = [];
    for (var i = 3; i >= 0; i--) { var m = L.at(lerp(B.near ? .16 : B.chin, .66, i / 3)), g = at(m[0], m[1]); boxes.push([g[0] - 4, g[1] - 5, g[0] + 4, g[1] + 1]); }
    boxes.push([ht[0] - an[0], ht[1], ht[0] + an[0], ht[1] + (B.near ? 7 : an[1])]);
    return { head: [Math.round(ht[0]), Math.round(ht[1])], boxes: boxes };
  };
  // scrolling: a small phone standing on the covers under the chin, its back to you, and its light on the face over it. With
  // the head end toward you the phone is past the head, its lit screen this way
  function drawPhone(c, P, L, S, hp, chin) {
    var R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round((x + PAD) * S), Math.round((y + PAD) * S), Math.max(1, Math.round(w * S)), Math.max(1, Math.round(h * S))); };
    var glow = function (x, y, rx, ry, a) {   // soft, in a few flat steps, only on what's drawn there
      c.save(); c.globalCompositeOperation = 'source-atop'; [1, .72, .45].forEach(function (k) { c.fillStyle = 'rgba(200,232,255,' + a + ')'; for (var yy = -Math.round(ry * k * S); yy <= ry * k * S; yy++) { var half = Math.round(rx * k * S * Math.sqrt(Math.max(0, 1 - Math.pow(yy / (ry * k * S), 2)))); c.fillRect(Math.round((x + PAD) * S) - half, Math.round((y + PAD) * S) + yy, half * 2, 1); } }); c.restore();
    };
    if (!chin) { var m = L.at(.36), mx = Math.round(m[0]), my = Math.round(m[1]) - 4; glow(mx, my + 1, 6, 4, .12); R(mx - 1, my - 2, 3, 4, '#3b2430'); R(mx - .5, my - 1.5, 2, 3, '#cfe8ff'); R(mx - 2, my, 1, 1.5, hp.skin); R(mx + 2, my, 1, 1.5, hp.skin); return; }
    var x = chin[0], y = chin[1] + 1.5;
    glow(x + .5, y - 1, 6, 3.5, .09);
    R(x - 1, y, 3, 4, '#3b2430'); R(x - .5, y + .5, 2, 3, '#5a4650'); R(x - .5, y + .5, .5, .5, '#8a7680'); R(x - 1, y - .5, 3, .5, '#d8ecff');
    R(x - 2, y + 1.5, 1, 1.5, hp.skin); R(x + 2, y + 1.5, 1, 1.5, hp.skin);
  }
  // before the room is sorted (together.js, TG.items): someone in a bed takes up the bed's own picture on screen, so the lamp
  // beside it still stands in front. The far one is drawn first, then the near one, then a cat on the same bed. byUid: the
  // pieces' items
  SS.bedNightItems = function (W, items, byUid) {
    var G = SS.G, beds = {};
    items.forEach(function (it) {
      var a = it.a; if (it.kind !== 'agent' || a.kind !== 'person') return; a.bedClip = null;
      var bed = a.pose === 'lie' && !a.path.length && !a.inPic && a.on && W.byUid[a.on], at = bed && byUid[bed.uid], d = bed && W.def(bed); if (!at || d.use !== 'bed' || SS.bedNight(G, a.who, bed) < 0) return;
      a.bedClip = at.clip || null; it.drawn = [at.dx, at.dy - 6, at.dx + at.sp.cv.width, at.dy + at.sp.cv.height];
      (beds[bed.uid] = beds[bed.uid] || []).push({ it: it, f: place(G, bed, d, BEDS[d.id].front, a) });
    });
    Object.keys(beds).forEach(function (uid) { var l = beds[uid].sort(function (p, q) { return p.f - q.f; }); for (var i = 1; i < l.length; i++) l[i].it.after = l[i - 1].it; });
    items.forEach(function (it) { var l = it.kind === 'agent' && it.a.kind === 'cat' && beds[it.a.on]; if (l) it.after = l[l.length - 1].it; });
  };
})();
