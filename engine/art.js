// StudioArt: finished PixelLab pictures for a game, with their part maps (studio-bible/pc-games.md, How PC art is made;
// Sarah's Sim spec 012, parts B, C, E and G). Any game can use it; the game decides which of its own parts each slot colors.
//
// The build packs the approved pictures into the page as window.<GAME>_ART = { list: { id: entry }, png: { "id.view": dataURL,
// "id.view.parts": dataURL } }. StudioArt.load(pack) decodes only the boot pictures (opts.boot: the title's) before
// StudioArt.ready; every other picture decodes the first time it is asked for, and has() says no until it has, so that thing
// draws in code that frame (iPhone memory, Sarah's Sim Dec 7 prompt Job 2). opts.eager (the checks) decodes them all up front.
// The recolored pictures and part maps are kept in StudioCache caches with a pixel limit (engine/cache.js), when it is loaded.
//
//   StudioArt.has(id, view)       is there an approved, decoded picture (and its part map) for this view? No: draw in code
//   StudioArt.complete(id, views) every one of these views is there (a thing converts whole or not at all)
//   StudioArt.state(id, view)     1 ready, 0 listed but still decoding (started now), -1 no picture: draw in code
//   StudioArt.paint(id, view, colors, opts)  the picture with its parts recolored (cached per combination):
//       colors  { part: '#hex' }  each part's chosen color; a part with no color is drawn as in the picture
//       opts.patterns { part: fn(w, h, hex) -> canvas }  a pattern drawn across that part's pixels, then shaded by the picture
//       opts.snap  fn(hex) -> [tones]  snap each recolored pixel to the nearest tone of this ramp (the muddy-look fallback)
//       opts.outline  true: the selective outline (studio-bible/art-style.md, Craft): a near-black edge pixel on the lit side
//                  (see-through to its left or above; to its right with opts.flip, worked out after the flip) takes the
//                  nearest inside color, darkened. The shadow side, the bottom (see-through below) and inner dark lines stay
//   StudioArt.draw(c, id, view, x, y, opts)  draws it 1:1 with its anchor at x, y; opts.flip mirrors it left to right
//       (the anchor flips with it); opts.colors, opts.patterns, opts.snap as paint
//   StudioArt.code   true when the page was opened with ?art=code: every has() is false, so everything draws in code
//
// Part maps: one flat color per pixel from the key below. The art list's entry says which game part each color is.
(function () {
  var KEY = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];   // parts 1 to 6
  var LINE = ['#800000', '#008000', '#000080', '#808000', '#800080', '#008080'];   // half-bright: that part's outline, shaded with the part but left out of its average (spec 012)
  var FIXED = '#000000';
  var A = {
    KEY: KEY, FIXED: FIXED, list: {}, img: {}, failed: [], version: 0,
    code: typeof location !== 'undefined' && /[?&]art=code\b/.test(location.search),
    ready: Promise.resolve()
  };
  // the caches: recolored pictures (canvases) and prepared part maps (arrays, about 9 bytes a pixel, so a smaller limit).
  // Without engine/cache.js they are plain objects cleared now and then, as before
  function plain() { var o = {}, n = 0; return { get: function (k) { return o[k]; }, set: function (k, v) { if (++n > 400) { o = {}; n = 0; } o[k] = v; return v; }, clear: function () { o = {}; n = 0; }, del: function (k) { delete o[k]; } }; }
  var SC = typeof window !== 'undefined' && window.StudioCache;
  A.LIMITS = { paint: 16e6, prep: 4e6, derived: 4e6 };   // pixels; tuned on Sarah's Sim's memory walk (changelog, Dec 8)
  var PREP = SC ? SC.make('art.prep', A.LIMITS.prep) : plain(), PAINT = SC ? SC.make('art.paint', A.LIMITS.paint) : plain();
  A.caches = { paint: PAINT, prep: PREP };

  function canvas(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  function rgb(hex) { var n = parseInt(String(hex).replace('#', '').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function hex2(r, g, b) { return '#' + [r, g, b].map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function lum(r, g, b) { return r * .299 + g * .587 + b * .114; }
  A.rgb = rgb; A.hex = hex2;

  // ---------- loading ----------
  // pack: { list, png }. Only entries with an approval date are used. Returns a promise that settles once every picture has
  // decoded or failed; a failed picture is left out (its thing draws in code) and named in StudioArt.failed.
  // opts.allow: the ids a game has switched on (a list, or '*' for all). A game turns pictures on a batch at a time, after
  // checking them, so an approved picture can sit in the pack and stay unused until then. Left out: every approved id.
  var SRC = {}, LOADING = {}, bump = null, GOING = 0;
  A.src = SRC;
  // a picture finished decoding: everything keyed by A.version draws again, once for a burst of pictures
  function decoded() { if (bump) return; bump = setTimeout(function () { bump = null; A.version++; }, 30); }
  // are any pictures on their way (decoding, or decoded and about to move A.version on)? Something drawn now may be missing one,
  // so a game that keeps the drawing keeps it for this A.version only, and for good once nothing is on its way
  A.busy = function () { return GOING > 0 || !!bump; };
  // start decoding one picture key (no-op once started); returns a promise that settles when it has decoded or failed
  function decode(k) {
    if (A.img[k]) return Promise.resolve();
    if (LOADING[k]) return LOADING[k];
    if (!SRC[k]) return Promise.resolve();
    GOING++;
    return (LOADING[k] = new Promise(function (done) {
      var im = new Image();
      im.onload = function () { GOING--; A.img[k] = im; A.loaded++; decoded(); done(); };
      im.onerror = function () { GOING--; A.failed.push(k); done(); };
      im.src = SRC[k];
    }));
  }
  A.loaded = 0;
  A.load = function (pack, opts) {
    var allow = opts && opts.allow, boot = (opts && opts.boot) || [], eager = !!(opts && opts.eager);
    A.eager = eager;
    A.list = {}; A.img = {}; A.failed = []; SRC = A.src = {}; LOADING = {}; A.loaded = 0; PREP.clear(); PAINT.clear(); if (DERIVED) DERIVED.clear(); A.version++;
    if (!pack || !pack.list) return (A.ready = Promise.resolve());
    var waits = [], t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    // the pictures grouped by id (the part of the key before its first dot) and the allow list as a lookup, once: going
    // through every picture for every id cost most of a second at boot once about 7,700 pictures were listed (Dec 8)
    var byId = {}, ok = null;
    Object.keys(pack.png || {}).forEach(function (k) { var i = k.indexOf('.'), id = i < 0 ? k : k.slice(0, i); (byId[id] = byId[id] || []).push(k); });
    if (allow && allow !== '*') { ok = {}; allow.forEach(function (id) { ok[id] = 1; }); }
    Object.keys(pack.list).forEach(function (id) {
      var e = pack.list[id]; if (!e || !e.approved) return;
      if (ok && !ok[id]) return;
      A.list[id] = e;
      var now = eager || boot.some(function (b) { return b === id || (b.slice(-1) === '*' && id.indexOf(b.slice(0, -1)) === 0); });
      (byId[id] || []).forEach(function (k) {
        SRC[k] = pack.png[k];
        if (now) waits.push(decode(k));
      });
    });
    return (A.ready = Promise.all(waits).then(function () { A.version++; A.bootMs = (typeof performance !== 'undefined' ? performance.now() : 0) - t0; }));
  };
  // decode every listed picture now (the checks; a preview of a whole batch)
  A.loadAll = function () { return Promise.all(Object.keys(SRC).map(decode)).then(function () { A.version++; }); };
  // decode these ids' pictures ahead of drawing them (no flash of code when a room opens); returns a promise
  A.warm = function (ids) { var out = []; ids.forEach(function (id) { Object.keys(SRC).forEach(function (k) { if (k.indexOf(id + '.') === 0) out.push(decode(k)); }); }); return Promise.all(out); };
  // is this picture key decoded? If not, start it: the caller draws in code this frame
  // A game can also make pictures at runtime from delivered ones (A.derive(key): a canvas, null for never, undefined for not
  // yet, while its sources decode). They are kept in their own cache under a pixel limit and remade when forgotten, so a key
  // with no file of its own still answers A.has. Sarah's Sim fits clothes onto bodies they weren't drawn for this way (fit.js)
  var DERIVED = SC ? SC.make('art.derived', A.LIMITS.derived) : plain();
  A.derive = null;
  function img(k) {
    var im = A.img[k]; if (im) return im; if (SRC[k] && !A.code) { decode(k); return null; }
    if (!A.derive || A.code) return null;
    var dv = DERIVED.get(k); if (dv !== undefined) return dv;
    dv = A.derive(k); if (dv === undefined) return null;
    DERIVED.set(k, dv, dv ? dv.width * dv.height : 1); return dv;
  }
  A.imgOf = img;
  // take one id out (the checks' fallback test); it draws in code from then on
  A.drop = function (id) { delete A.list[id]; Object.keys(A.img).forEach(function (k) { if (k.indexOf(id + '.') === 0) delete A.img[k]; }); Object.keys(SRC).forEach(function (k) { if (k.indexOf(id + '.') === 0) delete SRC[k]; }); PREP.clear(); PAINT.clear(); A.version++; };
  // a second id that draws as an existing picture (a game's recolored catalog row: its own id, name and colors, the same
  // picture, recolored by the part map). Only once the base is listed; false when it isn't, and the thing draws in code
  A.alias = function (id, base) {
    var e = A.list[base]; if (!e || A.list[id]) return !!A.list[id];
    A.list[id] = e;
    var keys = []; Object.keys(SRC).forEach(function (k) { if (k.indexOf(base + '.') === 0) { var nk = id + k.slice(base.length); SRC[nk] = SRC[k]; if (A.img[k]) A.img[nk] = A.img[k]; else keys.push(nk); } });
    if (A.eager && keys.length) A.ready = Promise.all([A.ready].concat(keys.map(decode)));   // decoding everything up front (the checks): these too
    A.version++; return true;
  };
  A.entry = function (id) { return A.code ? null : A.list[id] || null; };
  A.any = function () { if (A.code) return false; for (var k in A.list) return true; return false; };   // is any picture listed at all?
  A.ids = function (kind) { return Object.keys(A.list).filter(function (id) { return !kind || A.list[id].kind === kind; }); };

  // ---------- the test in front of every drawing ----------
  A.has = function (id, view) {
    if (A.code) return false;
    var e = A.list[id]; if (!e) return false;
    var k = id + '.' + view, im = img(k), pm = e.parts && Object.keys(e.parts).length ? img(k + '.parts') : true;
    if (!im || !im.width) return false;
    if (!pm) return false;
    return true;
  };
  // has(), told apart: 1 the picture is ready to draw; 0 it is listed and will be, but hasn't decoded yet (decoding is started
  // now); -1 there is no picture (not listed, failed, never derivable). A game can keep its last picture on screen through a
  // 0 instead of drawing code for a moment (Sarah's Sim, Dec 9 Style sweep A); -1 still means code.
  function stateOf(k) {
    var im = A.img[k]; if (im) return im.width ? 1 : -1;
    if (SRC[k]) { if (A.failed.indexOf(k) >= 0) return -1; decode(k); return 0; }
    if (!A.derive) return -1;
    var dv = DERIVED.get(k); if (dv === undefined) { dv = A.derive(k); if (dv === undefined) return 0; DERIVED.set(k, dv, dv ? dv.width * dv.height : 1); }
    return dv && dv.width ? 1 : -1;
  }
  A.state = function (id, view) {
    if (A.code) return -1;
    var e = A.list[id]; if (!e) return -1;
    var k = id + '.' + view, a = stateOf(k), b = e.parts && Object.keys(e.parts).length ? stateOf(k + '.parts') : 1;
    return a < 0 || b < 0 ? -1 : a && b ? 1 : 0;
  };
  // is this picture there to draw, decoded or not, without starting a decode? Listed, its files packed and none failed. A game
  // that switches a whole set over at once asks this, then warms only the part of the set on screen (Sarah's Sim chores, Dec 11)
  A.avail = function (id, view) {
    if (A.code) return false;
    var e = A.list[id]; if (!e) return false;
    var ok = function (k) { return !!(A.img[k] ? A.img[k].width : SRC[k]) && A.failed.indexOf(k) < 0; }, k = id + '.' + view;
    return ok(k) && (!(e.parts && Object.keys(e.parts).length) || ok(k + '.parts'));
  };
  A.complete = function (id, views) { if (A.code || !A.list[id] || !views || !views.length) return false; for (var i = 0; i < views.length; i++) if (!A.has(id, views[i])) return false; return true; };
  // the anchor for a view: its own, else the same view without the body it was drawn for (clothes per body: <body>.<view>),
  // else the view without its state (front.lit takes front's anchor)
  A.anchor = function (id, view) {
    var e = A.list[id], a = null, v = String(view);
    if (e && e.anchor) {
      var tries = [v], segs = v.split('.');
      if (e.bodies && (e.bodies.indexOf(segs[0]) >= 0 || segs.length >= 3)) tries.push(segs.slice(1).join('.'));   // or one fitted onto another body
      tries.slice().forEach(function (t) { var s = t.split('.'); while (s.length > 1) { s.pop(); tries.push(s.join('.')); } });
      for (var i = 0; i < tries.length && !a; i++) a = e.anchor[tries[i]];
    }
    if (a) return a;
    var im = img(id + '.' + view); return im ? [Math.floor(im.width / 2), im.height - 1] : [0, 0];   // no anchor: bottom middle
  };
  A.size = function (id, view) { var im = img(id + '.' + view); return im ? [im.width, im.height] : null; };

  // ---------- part maps ----------
  // which part each pixel is (0 nothing, 255 fixed, 1 to 6 the key's parts) and each part's average lightness in the picture
  function prep(id, view) {
    var k = id + '.' + view, got = PREP.get(k); if (got) return got;
    var im = img(k), pm = img(k + '.parts'), w = im.width, h = im.height;
    var cv = canvas(w, h), c = cv.getContext('2d'); c.drawImage(im, 0, 0);
    var px = c.getImageData(0, 0, w, h).data, part = new Uint8Array(w * h), L = new Float32Array(w * h), sum = [0, 0, 0, 0, 0, 0, 0], n = [0, 0, 0, 0, 0, 0, 0], litSum = [0, 0, 0, 0, 0, 0, 0], litN = [0, 0, 0, 0, 0, 0, 0];
    var mp = null;
    if (pm) { var mc = canvas(w, h).getContext('2d'); mc.drawImage(pm, 0, 0); mp = mc.getImageData(0, 0, w, h).data; }
    for (var i = 0; i < w * h; i++) {
      var a = px[i * 4 + 3]; if (!a) continue;
      L[i] = lum(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
      var p = 255, line = false;
      if (mp && mp[i * 4 + 3] > 127) { var mh = hex2(mp[i * 4], mp[i * 4 + 1], mp[i * 4 + 2]), q = KEY.indexOf(mh); if (q >= 0) p = q + 1; else if ((q = LINE.indexOf(mh)) >= 0) { p = q + 1; line = true; } }
      part[i] = p;
      if (p !== 255 && !line) { sum[p] += L[i]; n[p]++; if (L[i] >= A.OUTLINE.dark) { litSum[p] += L[i]; litN[p]++; } }
    }
    var avg = sum.map(function (s, j) { return n[j] ? s / n[j] : 128; }), lit = litSum.map(function (s, j) { return litN[j] ? s / litN[j] : avg[j]; });   // lit: the average without the near-black pixels (opts.tone)
    // the game's part name for each key color
    var e = A.list[id], names = {};
    Object.keys((e && e.parts) || {}).forEach(function (col) { var q = KEY.indexOf(col.toLowerCase()); if (q >= 0) names[q + 1] = e.parts[col]; });
    return PREP.set(k, { w: w, h: h, px: px, part: part, L: L, avg: avg, lit: lit, names: names, count: n }, w * h * 2.25);   // about 9 bytes a pixel, counted against a canvas's 4
  }
  A.parts = function (id, view) { if (!A.has(id, view)) return null; var P = prep(id, view), out = {}; for (var q = 1; q <= 6; q++) if (P.count[q] && P.names[q]) out[P.names[q]] = P.count[q]; return out; };

  // the lightness rule (spec 012, part C): the chosen color scaled by how light this pixel is against its part's average;
  // darker pixels come out darker, lighter ones blend toward white, never past it
  function shadeTo(c3, ratio, hi) {   // hi: blend toward this color instead of white
    if (ratio <= 1) return [c3[0] * ratio, c3[1] * ratio, c3[2] * ratio];
    var k = Math.min(1, ratio - 1); hi = hi || WHITE; return [c3[0] + (hi[0] - c3[0]) * k, c3[1] + (hi[1] - c3[1]) * k, c3[2] + (hi[2] - c3[2]) * k];
  }
  var WHITE = [255, 255, 255];
  function nearest(c3, tones) { var best = tones[0], bd = 1e9; tones.forEach(function (t) { var d = (t[0] - c3[0]) * (t[0] - c3[0]) + (t[1] - c3[1]) * (t[1] - c3[1]) + (t[2] - c3[2]) * (t[2] - c3[2]); if (d < bd) { bd = d; best = t; } }); return best; }

  // opts.tone: { part: highlight } for a part whose dark outline is drawn in it (hair in a pose picture): near-black pixels
  // stay out of its average, and its light pixels blend toward its own highlight color, so it doesn't wash out to white
  A.paint = function (id, view, colors, opts) {
    if (!A.has(id, view)) return null;
    opts = opts || {}; colors = colors || {};
    var pk = opts.patterns ? Object.keys(opts.patterns).map(function (p) { return p + ':' + (opts.patternKey ? opts.patternKey[p] : 1); }).join(',') : '';
    var key = id + '.' + view + '|' + JSON.stringify(colors) + '|' + pk + '|' + (opts.snap ? 's' : '') + (opts.outline ? (opts.flip ? '|of' : '|o') : '') + (opts.tone ? '|t' + JSON.stringify(opts.tone) : '');
    var hit = PAINT.get(key); if (hit) return hit;
    var P = prep(id, view), w = P.w, h = P.h, cv = canvas(w, h), c = cv.getContext('2d'), out = c.createImageData(w, h), d = out.data;
    var col = {}, pat = {}, tones = {}, tone = {};
    for (var q = 1; q <= 6; q++) {
      var name = P.names[q]; if (!name) continue;
      if (colors[name]) col[q] = rgb(colors[name]);
      if (opts.tone && opts.tone[name]) tone[q] = rgb(opts.tone[name]);
      if (opts.patterns && opts.patterns[name]) { var pc = opts.patterns[name](w, h, colors[name]); if (pc) pat[q] = pc.getContext('2d').getImageData(0, 0, w, h).data; }
      if (opts.snap && colors[name]) tones[q] = opts.snap(colors[name]).map(rgb);
    }
    for (var i = 0; i < w * h; i++) {
      var o = i * 4, p = P.part[i], a = P.px[o + 3];
      if (!a) continue;
      var r = P.px[o], g = P.px[o + 1], b = P.px[o + 2];
      if (p !== 255 && (col[p] || pat[p])) {
        var base = col[p] || [r, g, b];
        if (pat[p] && pat[p][o + 3]) base = [pat[p][o], pat[p][o + 1], pat[p][o + 2]];
        var s = shadeTo(base, P.L[i] / ((tone[p] ? P.lit[p] : P.avg[p]) || 1), tone[p]);
        if (tones[p] && !pat[p]) s = nearest(s, tones[p]);
        r = s[0]; g = s[1]; b = s[2];
      }
      d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = a;
    }
    if (opts.outline) softOutline(d, w, h, !!opts.flip);
    c.putImageData(out, 0, 0);
    return PAINT.set(key, cv);
  };
  // the selective outline (opts.outline), on the painted pixels so it follows her paint, swatch and pattern. An outline pixel:
  // opaque, near black (lightness under 45) and touching a see-through pixel (or the picture's edge). It is on the lit side
  // when the see-through pixel is to its left or above it (light from the upper left; flip: to its right, which lands on the
  // left once mirrored) and not on the bottom (nothing below it); it takes the nearest pixel inside the piece that isn't near
  // black, at 0.6 of its lightness
  A.OUTLINE = { dark: 45, k: .6, reach: 4 };
  function softOutline(d, w, h, flip) {
    var O = A.OUTLINE, see = function (x, y) { return x < 0 || y < 0 || x >= w || y >= h || d[(y * w + x) * 4 + 3] < 128; };
    var dark = function (j) { return lum(d[j], d[j + 1], d[j + 2]) < O.dark; }, side = flip ? 1 : -1, fix = [];
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var j = (y * w + x) * 4; if (d[j + 3] < 128 || !dark(j)) continue;
      if (!see(x + side, y) && !see(x, y - 1)) continue;   // not on the lit side (or not on the edge at all)
      if (see(x, y + 1)) continue;   // the bottom keeps its dark line
      var best = -1, bd = 1e9;
      for (var r = 1; r <= O.reach && best < 0; r++) for (var dy = -r; dy <= r; dy++) for (var dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        var X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
        var q = (Y * w + X) * 4; if (d[q + 3] < 128 || dark(q)) continue;
        var dd = dx * dx + dy * dy; if (dd < bd) { bd = dd; best = q; }
      }
      if (best >= 0 && lum(d[best], d[best + 1], d[best + 2]) * O.k > lum(d[j], d[j + 1], d[j + 2]) + 2) fix.push(j, best);   // never darker than it was (a dark wood piece)
    }
    // read every source before writing, so a softened pixel never feeds its neighbor
    var cols = []; for (var i = 0; i < fix.length; i += 2) cols.push(d[fix[i + 1]] * O.k, d[fix[i + 1] + 1] * O.k, d[fix[i + 1] + 2] * O.k);
    for (i = 0; i < fix.length; i += 2) { var t = fix[i], u = i / 2 * 3; d[t] = Math.round(cols[u]); d[t + 1] = Math.round(cols[u + 1]); d[t + 2] = Math.round(cols[u + 2]); }
  }

  // draws a picture 1:1 with its anchor at (x, y); flip mirrors it left to right around the anchor
  A.draw = function (c, id, view, x, y, opts) {
    opts = opts || {};
    var cv = A.paint(id, view, opts.colors, opts); if (!cv) return false;
    var an = A.anchor(id, view), X = Math.round(x), Y = Math.round(y);
    if (opts.flip) { c.save(); c.translate(X + an[0] + 1, Y - an[1]); c.scale(-1, 1); c.drawImage(cv, 0, 0); c.restore(); }
    else c.drawImage(cv, X - an[0], Y - an[1]);
    return true;
  };
  // the box a picture covers when drawn at (x, y): [left, top, right, bottom]
  // a flat picture (drawn upright, facing you: a door leaf, a window) laid on a wall face that slopes: each pixel column is
  // drawn 1:1 and dropped by the wall's slope, the way the game's own walls step. along: the face's direction on screen for
  // one step along the wall, [dx, dy] (fa(1, 0) - fa(0, 0)); where it runs to the left, the picture runs to the left too.
  A.drawOnFace = function (c, id, view, x, y, along, opts) {
    opts = opts || {};
    var cv = A.paint(id, view, opts.colors, opts); if (!cv) return false;
    var an = A.anchor(id, view), X = Math.round(x), Y = Math.round(y), dir = along[0] < 0 ? -1 : 1, slope = along[0] ? along[1] / along[0] : 0;
    // opts.hi(cv): a copy k times the size (a smoothing filter; Sarah's Sim zoom, spec 015 part E), laid on in 1/k pixel
    // columns stepping by 1/k pixels, for a context drawing at k x or more
    var hi = opts.hi && opts.hi(cv), k = hi ? hi.width / cv.width : 1;
    if (hi) {
      for (var j = 0; j < hi.width; j++) {
        var hx = dir > 0 ? X + j / k - an[0] : X - (j + 1) / k + an[0] + 1, hy = Math.round((hx - X) * slope * k) / k;
        c.drawImage(hi, j, 0, 1, hi.height, hx, Y - an[1] + hy, 1 / k, hi.height / k);
      }
      return true;
    }
    for (var i = 0; i < cv.width; i++) {
      var sx = X + (i - an[0]) * dir, dy = Math.round((sx - X) * slope);
      c.drawImage(cv, i, 0, 1, cv.height, sx, Y - an[1] + dy, 1, cv.height);
    }
    return true;
  };
  A.box = function (id, view, x, y, flip) {
    var s = A.size(id, view); if (!s) return null; var an = A.anchor(id, view);
    var l = flip ? x - (s[0] - 1 - an[0]) : x - an[0], t = y - an[1]; return [l, t, l + s[0], t + s[1]];
  };
  // a seamless texture repeated across a w x h canvas, recolored (wallpapers, floors, yard ground)
  A.tile = function (id, view, w, h, colors, opts) {
    var src = A.paint(id, view, colors, opts); if (!src) return null;
    var cv = canvas(w, h), c = cv.getContext('2d');
    for (var y = h - src.height; y > -src.height; y -= src.height) for (var x = 0; x < w; x += src.width) c.drawImage(src, x, y);
    return cv;
  };

  // ---------- the art list check (also run by the game's npm run check) ----------
  // Returns a list of problems with one entry: missing views, anchors, parts named in the list but not in the key, and so on.
  // every picture key an entry stands for: views, times the bodies it is drawn for (<body>.<view>), times the sizes a game
  // keeps (sizes: e.g. ['style'] gives style.<view>; a view that already starts with the size is left as it is), times the
  // animation frames (<view>.f0 to .f<n-1>), times the stages of a piece that grows (stages: n gives <view>.stage0 to
  // .stage<n-1>, the state pictures a game picks between). A game's build packs the files under these same keys.
  A.keys = function (id, e, sizes) {
    var out = [], bodies = e.bodies && e.bodies.length ? e.bodies : [null], sz = e.sizes || sizes || [null];
    // a size can name its own views and bodies ("photo": { "views": ["front"], "bodies": ["keegan"] }), drawn for fewer of
    // them than the others (Sarah's Sim's photo-size poses; tools/art-files.js reads it the same way)
    var own = function (s) { var o = s && s !== 'map' && e[s]; return o && typeof o === 'object' && !Array.isArray(o) && o.views ? o : null; };
    sz.forEach(function (s) { var o = own(s); (o ? o.views : A.stageViews(e)).forEach(function (v) { (o && o.bodies ? o.bodies : bodies).forEach(function (b) {
      var mid = (b ? b + '.' : '') + (s && v.indexOf(s + '.') !== 0 ? s + '.' : '') + v;
      if (e.frames) for (var i = 0; i < e.frames; i++) out.push(id + '.' + mid + '.f' + i); else out.push(id + '.' + mid);
    }); }); });
    // "zoom": true on a thing with no sizes (Sarah's Sim's cats, spec 015 part D): a zoom.<view> copy of each view, twice the size
    if (e.zoom === true && !e.sizes) A.stageViews(e).forEach(function (v) { if (e.frames) for (var i = 0; i < e.frames; i++) out.push(id + '.zoom.' + v + '.f' + i); else out.push(id + '.zoom.' + v); });
    return out;
  };
  A.stageViews = function (e) { var out = []; (e.views || []).forEach(function (v) { if (e.stages) for (var i = 0; i < e.stages; i++) out.push(v + '.stage' + i); else out.push(v); }); return out; };
  A.lint = function (id, e, files, opts) {
    opts = opts || {}; var bad = [], kinds = opts.kinds;
    if (!e.approved) bad.push(id + ': no approved date');
    if (kinds && kinds.indexOf(e.kind) < 0) bad.push(id + ': kind "' + e.kind + '" is not one the game knows');
    if (!e.views || !e.views.length) bad.push(id + ': no views');
    (e.views || []).forEach(function (v) {
      if (!files[id + '.' + v]) bad.push(id + ': ' + v + ' picture is missing');
      if (e.parts && Object.keys(e.parts).length && !files[id + '.' + v + '.parts']) bad.push(id + ': ' + v + ' part map is missing');
      if (!e.anchor || !(e.anchor[v] || e.anchor[v.split('.')[0]])) bad.push(id + ': no anchor for ' + v);
    });
    Object.keys(e.parts || {}).forEach(function (col) { var cl = col.toLowerCase(); if (KEY.indexOf(cl) < 0 && cl !== FIXED) bad.push(id + ': part map color ' + col + ' is not in the key'); });
    return bad;
  };

  if (typeof window !== 'undefined') window.StudioArt = A;
})();
