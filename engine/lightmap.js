// Studio light map: a colored dark (dusk, night) laid over a drawn scene, with lamps that lift it instead of adding haze.
// Knows nothing about any game (Sarah's Sim spec 017). The light is worked out small, at 1 pixel a world pixel for just the part
// in view, then multiplied over the scene once. Never reads pixels back.
//
//   StudioLightmap.draw(c, o)   c: the scene's canvas, already drawn. Empty (see-through) parts of it stay empty.
//     o.view   { x, y, z, w, h }   the part of the world on this canvas: its top left (x, y) in world canvas pixels, the zoom, and
//                                  its size in world pixels
//     o.area   [x0, y0, x1, y1]    the only part with lamps or bright things, in world pixels (left out: all of it); the rest is plain tint
//     o.tint   '#53508e'           the dark's color, multiplied over the scene; null for daylight (then pools add a gentle glow)
//     o.warm   '#fff0d6'           what the dark turns into right at a lamp
//     o.pools  [[x, y, r, a]]      lamps, in world pixels: radius and strength (0 to 1)
//     o.glow   [r, g, b]           the color pools add in daylight
//     o.mask   canvas              world size: where lamplight may land (its alpha); left out: everywhere
//     o.touch  fn(ctx)             add to or take from the mask this frame, in world pixels (someone walking)
//     o.bright canvas              world size, white: what shines by itself keeps its full color (its alpha)
//     o.sparks [[x, y, w, h]]      more of the same, small bulbs that change from frame to frame
//     o.cut    fn(ctx)             drawn in world pixels with destination-out: what stands in front of the bright parts now
//   StudioLightmap.halo(cv, color)  a soft glow made from a canvas of bright parts, to add on top (kept by the game)
//   StudioLightmap.lay(c, cv, view, op, a)  the part in view of a world size canvas, laid over the scene
(function () {
  var L = window.StudioLightmap = {}, CV = {}, POOL = {};
  function layer(k, w, h) {
    var l = CV[k] || (CV[k] = document.createElement('canvas')), x = l.x || (l.x = l.getContext('2d'));
    if (l.width !== w || l.height !== h) { l.width = w; l.height = h; }
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); return x;
  }
  // one soft round pool in a color, drawn once: full in the middle, easing to nothing at the edge with no visible rim
  L.pool = function (rgb) {
    var k = rgb.join(); if (POOL[k]) return POOL[k];
    var cv = document.createElement('canvas'), n = 128; cv.width = cv.height = n; var x = cv.getContext('2d'), g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2);
    for (var i = 0; i <= 10; i++) { var t = i / 10, a = (1 - t * t) * (1 - t * t); g.addColorStop(t, 'rgba(' + k + ',' + a.toFixed(3) + ')'); }
    x.fillStyle = g; x.fillRect(0, 0, n, n); return (POOL[k] = cv);
  };
  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  // a soft glow from a canvas of bright parts: shrunk and stretched back, twice, in a color (made once, kept by the caller)
  L.halo = function (src, color) {
    var w = src.width, h = src.height, out = document.createElement('canvas'); out.width = w; out.height = h; var ox = out.getContext('2d');
    [3, 6].forEach(function (d) {
      var s = layer('halo' + d, Math.ceil(w / d), Math.ceil(h / d)); s.imageSmoothingEnabled = true; s.imageSmoothingQuality = 'high'; s.drawImage(src, 0, 0, w / d, h / d);
      ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high'; ox.drawImage(s.canvas, 0, 0, w / d, h / d, 0, 0, w, h);
    });
    ox.globalCompositeOperation = 'source-in'; ox.fillStyle = color; ox.fillRect(0, 0, w, h); return out;
  };
  L.lay = function (c, cv, v, op, a) {
    var X = Math.max(0, Math.floor(v.x)), Y = Math.max(0, Math.floor(v.y)), w = Math.min(cv.width - X, Math.ceil(v.w) + 2), h = Math.min(cv.height - Y, Math.ceil(v.h) + 2); if (w <= 0 || h <= 0) return;
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = op || 'source-over'; c.globalAlpha = a === undefined ? 1 : a; c.imageSmoothingEnabled = false;
    c.drawImage(cv, X, Y, w, h, (X - v.x) * v.z, (Y - v.y) * v.z, w * v.z, h * v.z); c.restore();
  };
  L.draw = function (c, o) {
    var v = o.view, A = o.area, X = Math.floor(v.x), Y = Math.floor(v.y), X1 = X + Math.ceil(v.w) + 2, Y1 = Y + Math.ceil(v.h) + 2;
    if (A) { X = Math.max(X, Math.floor(A[0])); Y = Math.max(Y, Math.floor(A[1])); X1 = Math.min(X1, Math.ceil(A[2])); Y1 = Math.min(Y1, Math.ceil(A[3])); }
    var w = Math.max(1, X1 - X), h = Math.max(1, Y1 - Y), W = c.canvas.width, H = c.canvas.height;
    var at = function (x) { x.setTransform(1, 0, 0, 1, -X, -Y); }, put = function (x, cv) { c.imageSmoothingEnabled = false; c.drawImage(cv, (X - v.x) * v.z, (Y - v.y) * v.z, w * v.z, h * v.z); };
    var pools = (o.pools || []).filter(function (p) { return p[0] + p[2] > X && p[0] - p[2] < X + w && p[1] + p[2] > Y && p[1] - p[2] < Y + h; }), p = null;
    if (pools.length) {
      p = layer('pools', w, h); at(p); var im = L.pool(o.tint ? rgb(o.warm) : o.glow); if (!o.tint) p.globalCompositeOperation = 'lighter';
      pools.forEach(function (q) { p.globalAlpha = Math.min(1, q[3]); p.drawImage(im, q[0] - q[2], q[1] - q[2], q[2] * 2, q[2] * 2); });
      p.globalAlpha = 1; p.globalCompositeOperation = 'destination-in';
      if (o.mask && o.touch) { var mk = layer('mask', w, h); mk.drawImage(o.mask, -X, -Y); at(mk); o.touch(mk); p.setTransform(1, 0, 0, 1, 0, 0); p.drawImage(mk.canvas, 0, 0); }
      else if (o.mask) { p.setTransform(1, 0, 0, 1, 0, 0); p.drawImage(o.mask, -X, -Y); }
    }
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    if (!o.tint) { if (p) { c.globalCompositeOperation = 'lighter'; put(c, p.canvas); } c.restore(); return; }
    var m = layer('light', w, h); m.fillStyle = o.tint; m.fillRect(0, 0, w, h); if (p) m.drawImage(p.canvas, 0, 0);
    if (o.bright) {
      var b = layer('bright', w, h); b.drawImage(o.bright, -X, -Y); at(b); b.fillStyle = '#fff'; (o.sparks || []).forEach(function (s) { b.fillRect(s[0], s[1], s[2], s[3]); });
      if (o.cut) { b.globalCompositeOperation = 'destination-out'; o.cut(b); }
      m.drawImage(b.canvas, 0, 0);
    }
    // over the scene, only where it has something drawn
    var f = layer('full', W, H); f.imageSmoothingEnabled = false; f.fillStyle = o.tint; f.fillRect(0, 0, W, H); f.drawImage(m.canvas, (X - v.x) * v.z, (Y - v.y) * v.z, w * v.z, h * v.z);
    f.globalCompositeOperation = 'destination-in'; f.drawImage(c.canvas, 0, 0);
    c.globalCompositeOperation = 'multiply'; c.drawImage(f.canvas, 0, 0);
    c.restore();
  };
})();
