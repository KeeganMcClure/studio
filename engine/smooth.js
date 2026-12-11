// StudioSmooth: pixel art magnifiers that keep every color (no blending) and round off jagged steps. Any game can use them.
// Sarah's Sim uses MMPX at 2x and Scale3x at 3x zoom for furniture, walls and floors (spec 015, part E).
//
//   StudioSmooth.mmpx(src)    a canvas twice the size of src (a canvas or an image), filtered with MMPX
//   StudioSmooth.scale3x(src) a canvas three times the size, filtered with Scale3x (AdvMAME3x)
//   StudioSmooth.cached(src, kind, key)  the same, kept per source canvas (kind 'mmpx' or 'scale3x'); key: anything that
//                             changes what is drawn on a canvas that is redrawn in place (a sprite redrawn each beat)
//
// MMPX is by Morgan McGuire and Mara Gagiu (Roblox research, 2021: "MMPX Style-Preserving Pixel Art Magnification",
// https://casual-effects.com/research/McGuire2021PixelArt/). This is their JavaScript implementation (runMMPX2X from
// quadplay's tools/scalepix.html, https://github.com/morgan3d/quadplay), Copyright 2020 Morgan McGuire, MIT license,
// rewritten in the studio's ES5 style with the same rules in the same order. Scale3x is by Andrea Mazzoleni (public
// domain algorithm, scale2x.it).
(function () {
  // pixels as uint32 (0xAABBGGRR on the little-endian machines browsers run on); fully clear pixels all read as 0
  function read(src) {
    var w = src.width, h = src.height, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var c = cv.getContext('2d'); c.drawImage(src, 0, 0);
    var d = c.getImageData(0, 0, w, h), u = new Uint32Array(d.data.buffer);
    for (var i = 0; i < u.length; i++) if (!(u[i] >>> 24)) u[i] = 0;
    return { w: w, h: h, px: u };
  }
  function write(px, w, h) {
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var c = cv.getContext('2d'), d = c.createImageData(w, h);
    new Uint32Array(d.data.buffer).set(px); c.putImageData(d, 0, 0);
    return cv;
  }
  // premultiplied by alpha and biased so black reads lighter than clear: the tie breaker favors dark outlines on light
  // backgrounds and every shape against a clear background (the paper's luma)
  function luma(C) { var a = (C & 0xFF000000) >>> 24; return (((C & 0x00FF0000) >> 16) + ((C & 0x0000FF00) >> 8) + (C & 0x000000FF) + 1) * (256 - a); }
  function all2(B, a, b) { return ((B ^ a) | (B ^ b)) === 0; }
  function all3(B, a, b, c) { return ((B ^ a) | (B ^ b) | (B ^ c)) === 0; }
  function all4(B, a, b, c, d) { return ((B ^ a) | (B ^ b) | (B ^ c) | (B ^ d)) === 0; }
  function any3(B, a, b, c) { return B === a || B === b || B === c; }
  function none2(B, a, b) { return B !== a && B !== b; }
  function none4(B, a, b, c, d) { return B !== a && B !== b && B !== c && B !== d; }

  function mmpxPx(s, W, H) {
    var out = new Uint32Array(W * H * 4);
    function src(x, y) { return s[Math.max(0, Math.min(x, W - 1)) + Math.max(0, Math.min(y, H - 1)) * W] >>> 0; }
    for (var y = 0; y < H; ++y) {
      var A = src(-1, y - 1), B = src(0, y - 1), C = src(1, y - 1);
      var D = src(-1, y), E = src(0, y), F = src(1, y);
      var G = src(-1, y + 1), Hh = src(0, y + 1), I = src(1, y + 1);
      var Q = src(-2, y), R = src(2, y);
      for (var x = 0; x < W; ++x) {
        var J = E, K = E, L = E, M = E;
        if (((A ^ E) | (B ^ E) | (C ^ E) | (D ^ E) | (F ^ E) | (G ^ E) | (Hh ^ E) | (I ^ E)) !== 0) {
          var P = src(x, y - 2), S = src(x, y + 2);
          var Bl = luma(B), Dl = luma(D), El = luma(E), Fl = luma(F), Hl = luma(Hh);
          // 1:1 slopes and rounded corners, keeping sharp right angles
          if ((D === B && D !== Hh && D !== F) && (El >= Dl || E === A) && any3(E, A, C, G) && ((El < Dl) || A !== D || E !== P || E !== Q)) J = D;
          if ((B === F && B !== D && B !== Hh) && (El >= Bl || E === C) && any3(E, A, C, I) && ((El < Bl) || C !== B || E !== P || E !== R)) K = B;
          if ((Hh === D && Hh !== F && Hh !== B) && (El >= Hl || E === G) && any3(E, A, G, I) && ((El < Hl) || G !== Hh || E !== S || E !== Q)) L = Hh;
          if ((F === Hh && F !== B && F !== D) && (El >= Fl || E === I) && any3(E, C, G, I) && ((El < Fl) || I !== Hh || E !== R || E !== S)) M = F;
          // disconnected line crossings
          if ((E !== F && all4(E, C, I, D, Q) && all2(F, B, Hh)) && (F !== src(x + 3, y))) K = M = F;
          if ((E !== D && all4(E, A, G, F, R) && all2(D, B, Hh)) && (D !== src(x - 3, y))) J = L = D;
          if ((E !== Hh && all4(E, G, I, B, P) && all2(Hh, D, F)) && (Hh !== src(x, y + 3))) L = M = Hh;
          if ((E !== B && all4(E, A, C, Hh, S) && all2(B, D, F)) && (B !== src(x, y - 3))) J = K = B;
          // the tips of bright triangles on dark backgrounds
          if (Bl < El && all4(E, G, Hh, I, S) && none4(E, A, D, C, F)) J = K = B;
          if (Hl < El && all4(E, A, B, C, P) && none4(E, D, G, I, F)) L = M = Hh;
          if (Fl < El && all4(E, A, D, G, Q) && none4(E, B, C, I, Hh)) K = M = F;
          if (Dl < El && all4(E, C, F, I, R) && none4(E, B, A, G, Hh)) J = L = D;
          // 2:1 and 1:2 slopes of one color
          if (Hh !== B) {
            if (Hh !== A && Hh !== E && Hh !== C) {
              if (all3(Hh, G, F, R) && none2(Hh, D, src(x + 2, y - 1))) L = M;
              if (all3(Hh, I, D, Q) && none2(Hh, F, src(x - 2, y - 1))) M = L;
            }
            if (B !== I && B !== G && B !== E) {
              if (all3(B, A, F, R) && none2(B, D, src(x + 2, y + 1))) J = K;
              if (all3(B, C, D, Q) && none2(B, F, src(x - 2, y + 1))) K = J;
            }
          }
          if (F !== D) {
            if (D !== I && D !== E && D !== C) {
              if (all3(D, A, Hh, S) && none2(D, B, src(x + 1, y + 2))) J = L;
              if (all3(D, G, B, P) && none2(D, Hh, src(x + 1, y - 2))) L = J;
            }
            if (F !== E && F !== A && F !== G) {
              if (all3(F, C, Hh, S) && none2(F, B, src(x - 1, y + 2))) K = M;
              if (all3(F, I, B, P) && none2(F, Hh, src(x - 1, y - 2))) M = K;
            }
          }
        }
        var o = (x + x) + (y << 2) * W;
        out[o] = J; out[o + 1] = K; o += W + W; out[o] = L; out[o + 1] = M;
        A = B; B = C; C = src(x + 2, y - 1);
        Q = D; D = E; E = F; F = R; R = src(x + 3, y);
        G = Hh; Hh = I; I = src(x + 2, y + 1);
      }
    }
    return out;
  }
  // Scale3x (AdvMAME3x)
  function scale3xPx(s, W, H) {
    var out = new Uint32Array(W * H * 9), W3 = W * 3;
    function src(x, y) { return s[Math.max(0, Math.min(x, W - 1)) + Math.max(0, Math.min(y, H - 1)) * W] >>> 0; }
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
      var A = src(x - 1, y - 1), B = src(x, y - 1), C = src(x + 1, y - 1), D = src(x - 1, y), E = src(x, y), F = src(x + 1, y), G = src(x - 1, y + 1), Hh = src(x, y + 1), I = src(x + 1, y + 1);
      var e = [E, E, E, E, E, E, E, E, E];
      if (B !== Hh && D !== F) {
        e[0] = D === B ? D : E;
        e[1] = (D === B && E !== C) || (B === F && E !== A) ? B : E;
        e[2] = B === F ? F : E;
        e[3] = (D === B && E !== G) || (D === Hh && E !== A) ? D : E;
        e[5] = (B === F && E !== I) || (Hh === F && E !== C) ? F : E;
        e[6] = D === Hh ? D : E;
        e[7] = (D === Hh && E !== I) || (Hh === F && E !== G) ? Hh : E;
        e[8] = Hh === F ? F : E;
      }
      var o = x * 3 + y * 3 * W3;
      for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) out[o + j * W3 + i] = e[j * 3 + i];
    }
    return out;
  }
  var S = {
    mmpx: function (src) { var r = read(src); return write(mmpxPx(r.px, r.w, r.h), r.w * 2, r.h * 2); },
    scale3x: function (src) { var r = read(src); return write(scale3xPx(r.px, r.w, r.h), r.w * 3, r.h * 3); },
    pixels: { mmpx: mmpxPx, scale3x: scale3xPx },
    made: 0
  };
  // the filtered copies, kept per source canvas and redone when key changes. With StudioCache (engine/cache.js) loaded they sit
  // in one capped cache, 'smooth' (16 million pixels: at 3x a copy is 9 times its picture), so they can't fill a phone's
  // canvas memory; each source canvas gets a number from a WeakMap. Without it, up to 4 copies per source in the WeakMap.
  var DONE = typeof WeakMap !== 'undefined' ? new WeakMap() : null, ids = 0;
  S.limit = 16e6;
  function store() { if (!S.cache && typeof window !== 'undefined' && window.StudioCache) S.cache = window.StudioCache.make('smooth', S.limit); return S.cache; }
  S.cached = function (src, kind, key) {
    kind = kind || 'mmpx'; if (!src || !src.width || !src.height) return null;
    var k = kind + '|' + (key === undefined ? '' : key), C = store(), got = DONE && DONE.get(src), out;
    if (C && DONE) {
      if (!got) { got = { id: ++ids }; DONE.set(src, got); }
      var ck = got.id + '|' + k; out = C.get(ck); if (out) return out;
      out = S[kind](src); S.made++; return C.set(ck, out);
    }
    if (got && got[k]) return got[k];
    out = S[kind](src); S.made++;
    if (DONE) { if (!got || Object.keys(got).length > 3) { got = {}; DONE.set(src, got); } got[k] = out; }
    return out;
  };
  if (typeof window !== 'undefined') window.StudioSmooth = S;
  if (typeof module !== 'undefined') module.exports = S;
})();
