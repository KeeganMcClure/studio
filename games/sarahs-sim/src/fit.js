// Sarah's Sim: clothes fitted onto the Creator bodies in code (Dev prompt Dec 7 people, Job 7; Keegan's pick Dec 7, instead of
// about 3,000 more pictures). Ported from the Designer's reference (handoffs/sarahs-sim-dev-kit: clothes-fit-warp.py and
// clothes-fit-test.py). Any adult piece drawn for Sarah's body (women's builds) or Keegan's (men's builds) is reshaped, when
// first drawn, onto body-slim-w, -sturdy-w, -broad-w, -slim-m, -sturdy-m and -curvy-m, in every view and at map size, walk
// steps included. The engine asks for <piece>.<body>.<size>.<view> (and its .parts) through StudioArt.derive and keeps the
// result in its own capped cache (engine/art.js), so memory stays inside Job 2's limits; a forgotten one is made again.
//   1. Landmarks per body and view: the neck (the body picture's top row), the waist (the top of the underlayer bottom), the
//      crotch (front: the lowest underlayer pixel in the middle column; else its lowest row) and the feet (the lowest row).
//   2. Rows: each target row maps to a source row, piecewise-linear through neck, waist, crotch and feet; above the neck the
//      rows shift so the necks line up.
//   3. Columns: per row, the run edges of the source body's silhouette are matched to the target's and stretched linearly
//      between (only the outer edges where the run counts differ), then a vertical median over 2 rows each way.
//   4. By slot: shoes keep their drawn shape (one stretch from the source feet box to the target's); coats warp and tidy;
//      bottoms warp, tidy, grow out to the legs below the crotch (up to 7 px), then fill holes closed on 3 sides; the rest
//      warp, tidy and fill holes closed on all 4 sides.
//   5. Tidy: gaps of 3 px or less over the body are filled; specks under 15 px are dropped.
//   6. The part map goes through the very same mapping: every fitted pixel remembers which source pixel it came from, so
//      part colors stay exact.
// Pieces in SS.herOnly never go on men's bodies; kid and teen bodies wear their own kid-* pieces and skip this.
(function () {
  var A = window.StudioArt; if (!A) return;
  var FIT = SS.FIT_BODIES = { 'slim-w': 'sarah', 'sturdy-w': 'sarah', 'broad-w': 'sarah', 'slim-m': 'keegan', 'sturdy-m': 'keegan', 'curvy-m': 'keegan' };
  var LUM = function (d, i) { return d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114; };
  function pixels(im) { var cv = document.createElement('canvas'); cv.width = im.width; cv.height = im.height; var c = cv.getContext('2d'); c.drawImage(im, 0, 0); return c.getImageData(0, 0, im.width, im.height).data; }
  function maskOf(d, w, h) { var m = new Uint8Array(w * h); for (var i = 0; i < w * h; i++) m[i] = d[i * 4 + 3] > 0 ? 1 : 0; return m; }
  function rowRuns(m, w, y) { var out = [], s = -1; for (var x = 0; x < w; x++) { var on = m[y * w + x]; if (on && s < 0) s = x; if (!on && s >= 0) { out.push([s, x - 1]); s = -1; } } if (s >= 0) out.push([s, w - 1]); return out; }
  function rowsOf(m, w, h) { var ys = []; for (var y = 0; y < h; y++) { for (var x = 0; x < w; x++) if (m[y * w + x]) { ys.push(y); break; } } return ys; }
  function median(a) { var b = a.slice().sort(function (p, q) { return p - q; }); return b[Math.floor(b.length / 2)]; }
  // 1. landmarks
  function landmarks(bm, um, w, h, front) {
    var ys = rowsOf(bm, w, h), uy = rowsOf(um, w, h); if (!ys.length || !uy.length) return null;
    var neck = ys[0], feet = ys[ys.length - 1], waist = uy[0], ulow = uy[uy.length - 1], cx;
    var xsAt = function (m, y) { var o = []; for (var x = 0; x < w; x++) if (m[y * w + x]) o.push(x); return o; };
    if (front) { var r = xsAt(bm, Math.min(h - 1, neck + 5)); cx = r.length ? median(r) : w >> 1; } else { var r2 = xsAt(um, Math.max(0, ulow - 3)); cx = r2.length ? median(r2) : w >> 1; }
    var crotch = ulow;
    if (front) { var low = -1; for (var y = 0; y < h; y++) for (var dx = -1; dx <= 1; dx++) { var x = cx + dx; if (x >= 0 && x < w && um[y * w + x]) low = Math.max(low, y); } if (low >= 0) crotch = low; }
    return { neck: neck, waist: waist, crotch: crotch, feet: feet };
  }
  function interp(x, xs, ys) { if (x <= xs[0]) return ys[0]; for (var i = 1; i < xs.length; i++) if (x <= xs[i]) { var t = xs[i] === xs[i - 1] ? 0 : (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + t * (ys[i] - ys[i - 1]); } return ys[ys.length - 1]; }
  // 2 and 3: the warp, as a map from each target pixel to a source pixel index (or -1)
  function warp(src, sm, ls, tm, lt, w, h) {
    var kt = [lt.neck, lt.waist, lt.crotch, lt.feet, h], ks = [ls.neck, ls.waist, ls.crotch, ls.feet, h];
    var SY = new Int32Array(h); for (var y = 0; y < h; y++) SY[y] = Math.round(y < lt.neck ? y - lt.neck + ls.neck : interp(y, kt, ks));
    var knots = function (m, y) { var o = []; rowRuns(m, w, y).forEach(function (r) { o.push(r[0] - .5, r[1] + .5); }); return o; };
    var dense = function (a, b) { var out = new Float32Array(w); for (var x = 0; x < w; x++) out[x] = x < b[0] ? a[0] - (b[0] - x) : x > b[b.length - 1] ? a[a.length - 1] + (x - b[b.length - 1]) : interp(x, b, a); return out; };
    var X = new Array(h);
    for (y = 0; y < h; y++) { var sy = SY[y]; if (sy < 0 || sy >= h) continue; var a = knots(sm, sy), b = knots(tm, y); if (a.length && a.length === b.length) X[y] = dense(a, b); else if (a.length && b.length) X[y] = dense([a[0], a[a.length - 1]], [b[0], b[b.length - 1]]); }
    var good = []; for (y = 0; y < h; y++) if (X[y]) good.push(y);
    for (y = 0; y < h; y++) if (!X[y] && good.length) { var best = good[0]; good.forEach(function (g) { if (Math.abs(g - y) < Math.abs(best - y)) best = g; }); X[y] = X[best]; }
    if (!good.length) return null;
    var XS = new Array(h); for (y = 0; y < h; y++) { var col = new Float32Array(w); for (var x = 0; x < w; x++) { var v = []; for (var k = Math.max(0, y - 2); k < Math.min(h, y + 3); k++) v.push(X[k][x]); col[x] = median(v); } XS[y] = col; }
    var S = new Int32Array(w * h).fill(-1);
    for (y = 0; y < h; y++) { sy = SY[y]; if (sy < 0 || sy >= h) continue; var any = false; for (x = 0; x < w; x++) if (src[(sy * w + x) * 4 + 3]) { any = true; break; } if (!any) continue;
      for (x = 0; x < w; x++) { var sx = Math.round(XS[y][x]); if (sx >= 0 && sx < w && src[(sy * w + sx) * 4 + 3]) S[y * w + x] = sy * w + sx; } }
    return S;
  }
  function shoes(src, sm, tm, w, h) {
    var box = function (m) { var ys = rowsOf(m, w, h), b = ys[ys.length - 1], x0 = w, x1 = -1; for (var y = b - 7; y <= b; y++) for (var x = 0; x < w; x++) if (m[y * w + x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); } return [x0, x1, b]; };
    var s = box(sm), t = box(tm), sx = (s[1] - s[0] + 1) / (t[1] - t[0] + 1), sc = (s[0] + s[1]) / 2, tc = (t[0] + t[1]) / 2, k = Math.max(.7, Math.min(1, (t[1] - t[0] + 1) / (s[1] - s[0] + 1)));
    var S = new Int32Array(w * h).fill(-1);
    for (var y = 0; y < h; y++) { var syy = Math.round(s[2] - (t[2] - y) / k); if (syy < 0 || syy >= h) continue; for (var x = 0; x < w; x++) { var sxx = Math.round(sc + (x - tc) * sx); if (sxx >= 0 && sxx < w && src[(syy * w + sxx) * 4 + 3]) S[y * w + x] = syy * w + sxx; } }
    return S;
  }
  // drops 8-connected specks under minsz pixels
  function specks(S, w, h, minsz) {
    var lab = new Int32Array(w * h), n = 0, st = [];
    for (var i = 0; i < w * h; i++) {
      if (S[i] < 0 || lab[i]) continue; n++; var mem = [i]; lab[i] = n; st.push(i);
      while (st.length) { var p = st.pop(), py = (p / w) | 0, px = p % w; for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) { var yy = py + dy, xx = px + dx; if (yy < 0 || yy >= h || xx < 0 || xx >= w) continue; var q = yy * w + xx; if (S[q] >= 0 && !lab[q]) { lab[q] = n; st.push(q); mem.push(q); } } }
      if (mem.length < minsz) mem.forEach(function (q) { S[q] = -1; });
    }
    return S;
  }
  // 5. tidy: small gaps over the body filled from the nearer side, rows then columns, twice; then specks
  function tidy(S, tm, w, h) {
    for (var pass = 0; pass < 2; pass++) for (var axis = 0; axis < 2; axis++) {
      var n1 = axis ? w : h, n2 = axis ? h : w, idx = axis ? function (i, j) { return j * w + i; } : function (i, j) { return i * w + j; };
      for (var i = 0; i < n1; i++) { var prev = -1; for (var j = 0; j < n2; j++) { if (S[idx(i, j)] < 0) continue;
        if (prev >= 0 && j - prev > 1 && j - prev <= 4) { var all = true; for (var k = prev + 1; k < j; k++) if (!tm[idx(i, k)]) { all = false; break; } if (all) for (k = prev + 1; k < j; k++) S[idx(i, k)] = S[idx(i, k - prev <= j - k ? prev : j)]; }
        prev = j; } }
    }
    return specks(S, w, h, 15);
  }
  // holes inside a piece over the body, closed on all four sides (or top, bottom and one side), filled with the most common
  // nearby fabric color (not the dark outline)
  function holes(S, src, tm, w, h, three) {
    for (var pass = 0; pass < 2; pass++) {
      var fill = [];
      for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var i = y * w + x; if (!tm[i] || S[i] >= 0) continue;
        var hit = function (dy, dx) { for (var k = 1; k <= 12; k++) { var yy = y + dy * k, xx = x + dx * k; if (yy < 0 || yy >= h || xx < 0 || xx >= w) return false; if (S[yy * w + xx] >= 0) return true; } return false; };
        var ok = three ? hit(1, 0) && hit(-1, 0) && (hit(0, 1) || hit(0, -1)) : hit(0, 1) && hit(0, -1) && hit(1, 0) && hit(-1, 0);
        if (ok) fill.push(i);
      }
      if (!fill.length) break;
      var put = [];
      fill.forEach(function (i) {
        var y = (i / w) | 0, x = i % w;
        for (var r of [2, 3, 4, 6]) {
          var count = {}, pick = {}, best = null;
          for (var yy = Math.max(0, y - r); yy <= Math.min(h - 1, y + r); yy++) for (var xx = Math.max(0, x - r); xx <= Math.min(w - 1, x + r); xx++) {
            var s = S[yy * w + xx]; if (s < 0 || LUM(src, s * 4) < 60) continue;
            var key = src[s * 4] + ',' + src[s * 4 + 1] + ',' + src[s * 4 + 2] + ',' + src[s * 4 + 3]; count[key] = (count[key] || 0) + 1; if (pick[key] === undefined) pick[key] = s;
            if (best === null || count[key] > count[best]) best = key;
          }
          if (best !== null) { put.push([i, pick[best]]); break; }
        }
      });
      put.forEach(function (p) { S[p[0]] = p[1]; });
    }
    return specks(S, w, h, 15);
  }
  // bottoms: where a leg pokes out past the fitted edge (below the crotch), move the edge out to it, up to maxd px
  function grow(S, lm, w, h, maxd) {
    var a = new Uint8Array(w * h); for (var i = 0; i < w * h; i++) a[i] = S[i] >= 0 ? 1 : 0;
    for (var y = 0; y < h; y++) {
      var any = false; for (var x = 0; x < w; x++) if (a[y * w + x]) { any = true; break; } if (!any) continue;
      rowRuns(lm, w, y).forEach(function (r) {
        var s = r[0], t = r[1], l = -1, rr = -1; for (var x = s; x <= t; x++) if (a[y * w + x]) { if (l < 0) l = x; rr = x; } if (l < 0) return;
        var o = y * w;
        if (l - s > 0 && l - s <= maxd && l + 1 <= rr) { var edge = S[o + l], inner = S[o + l + 1]; S[o + s] = edge; for (x = s + 1; x <= l; x++) S[o + x] = inner; }
        if (t - rr > 0 && t - rr <= maxd && rr - 1 >= l) { var edge2 = S[o + rr], inner2 = S[o + rr - 1]; S[o + t] = edge2; for (x = rr; x < t; x++) S[o + x] = inner2; }
      });
    }
    return S;
  }
  function render(S, src, w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d'), out = c.createImageData(w, h), d = out.data; for (var i = 0; i < w * h; i++) { var s = S[i]; if (s < 0) continue; d[i * 4] = src[s * 4]; d[i * 4 + 1] = src[s * 4 + 1]; d[i * 4 + 2] = src[s * 4 + 2]; d[i * 4 + 3] = src[s * 4 + 3]; } c.putImageData(out, 0, 0); return cv; }
  // the fitting map for one piece on one body in one view, kept while its picture and part map are made from it
  var MAPS = {};
  function fitMap(id, slot, srcWho, body, view) {
    var k = id + '|' + body + '|' + view + '|' + A.version; if (MAPS[k]) return MAPS[k];
    var sv = srcWho + '.' + view, tv = body + '.' + view, im = A.imgOf(id + '.' + sv), sb = A.imgOf('body-' + srcWho + '.' + view), tb = A.imgOf('body-' + body + '.' + view), su = A.imgOf('under-bottom.' + sv), tu = A.imgOf('under-bottom.' + tv);
    if (!im || !sb || !tb || !su || !tu) return undefined;   // still decoding
    var w = tb.width, h = tb.height; if (im.width !== w || im.height !== h || sb.width !== w || sb.height !== h) return null;
    var src = pixels(im), sm = maskOf(pixels(sb), w, h), tm = maskOf(pixels(tb), w, h), front = /(^|\.)front(\.|$)/.test(view);
    var ls = landmarks(sm, maskOf(pixels(su), w, h), w, h, front), lt = landmarks(tm, maskOf(pixels(tu), w, h), w, h, front); if (!ls || !lt) return null;
    var S;
    if (slot === 'shoes') S = tidy(shoes(src, sm, tm, w, h), tm, w, h);
    else { S = warp(src, sm, ls, tm, lt, w, h); if (!S) return null;
      if (slot === 'coat') S = tidy(S, tm, w, h);
      else if (slot === 'bottom') { var lm = tm.slice(); lm.fill(0, 0, Math.min(w * h, (lt.crotch + 4) * w)); S = holes(grow(tidy(S, tm, w, h), lm, w, h, 7), src, tm, w, h, true); }
      else S = holes(tidy(S, tm, w, h), src, tm, w, h, false); }
    var keys = Object.keys(MAPS); if (keys.length > 24) delete MAPS[keys[0]];
    return (MAPS[k] = { S: S, w: w, h: h });
  }
  // the engine asks for <id>.<body>.<size>.<view>[.parts]: undefined while sources decode, null when it can't be fitted
  var prev = A.derive;
  A.derive = function (key) {
    var parts = /\.parts$/.test(key), k = parts ? key.slice(0, -6) : key, m = /^(.+?)\.(slim-w|sturdy-w|broad-w|slim-m|sturdy-m|curvy-m)\.((?:style|map)\..+)$/.exec(k);
    if (!m) return prev ? prev(key) : null;
    var id = m[1], body = m[2], view = m[3], e = A.list[id]; if (!e || e.kind !== 'cloth' || (e.bodies || []).indexOf(body) >= 0) return null;
    var d = SS.clothById && SS.clothById(id), srcWho = FIT[body];
    if (/^under-/.test(id)) return null;   // every body has its own underlayer pictures
    if (!d || d.young || (srcWho === 'keegan' && SS.herOnly && SS.herOnly(d))) return null;
    if ((e.bodies || []).indexOf(srcWho) < 0) return null;
    var fm = fitMap(id, d.slot, srcWho, body, view); if (!fm) return fm;
    var src = A.imgOf(id + '.' + srcWho + '.' + view + (parts ? '.parts' : '')); if (!src) return parts && !(e.parts && Object.keys(e.parts).length) ? null : undefined;
    return render(fm.S, pixels(src), fm.w, fm.h);
  };
  SS.fitReady = function (id, body, view) { return A.has(id, body + '.' + view); };
  // can this piece ever draw on that body, drawn for it or fitted onto it? Asked of the art list only, nothing decoded (the
  // wardrobe asks it of every card: Keegan's pick Dec 10, a made person's wardrobe shows only what they can wear in pictures)
  SS.fitCan = function (id, body) {
    var e = A.list[id]; if (!e || A.code) return false; if (!e.bodies || (e.bodies || []).indexOf(body) >= 0) return true;
    var d = SS.clothById && SS.clothById(id), srcWho = FIT[body]; if (!srcWho || !d || d.young) return false;
    if (srcWho === 'keegan' && SS.herOnly && SS.herOnly(d)) return false;
    return e.bodies.indexOf(srcWho) >= 0;
  };
})();
