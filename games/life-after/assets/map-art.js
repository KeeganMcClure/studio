// Life After map art: your survivor's own map of a section in black and red marker on cardboard, for the Map screen
// (spec 002, 12), drawn from mockup 08 map screen v2 (approved Nov 25, 2026). Streets with curbs and the highway's
// center line, houses from above with gable roofs, chimneys, drives and yard trees, flat store roofs with a parapet and
// roof units, the school with its gym and playground, the church with its steeple. Ground you haven't seen is bare
// cardboard behind a hatched edge. Marks sit on paper discs; place names on taped paper tags.
//   LAM.section(S, seen(x, y), T, o)   a canvas of the section at T px a tile (4 on page 1, 1 on the road map)
//                                      o.roads: draw the highway even where unseen (the road map, when you know the roads)
//   LAM.disc(g, kind, cx, cy)          a mark on its paper disc: 'looted' a cross, 'promising' a circle, 'dangerous' a red triangle
//   LAM.glyph(g, kind, cx, cy)         the mark alone (the key along the panel's foot)
//   LAM.tag(g, x, y, text)             a taped paper tag in red marker; returns its width
//   LAM.pin(g, x, y)                   the red pushpin for where you are
//   LAM.bike(g, x, y)                  your bike, in marker
(function () {
  var P = LA.P, R = LA.R, px = LA.px, K = P.kraft, INK = P.marker, RED = P.markR, PAPER = '#ece6d8', PAPERD = '#d2ccbe';
  var ROOF = ['#e6cc98', '#c9a872', '#a8875a'], FLAT = ['#d8cdb2', '#c4b896', '#cbbf9f'], ROAD = '#9a8462', ROADD = '#86714f';
  var SHADOW = 'rgba(40,28,16,.35)';
  function ink(g, x, y, w, h) { R(g, INK, x, y, w, 1); R(g, INK, x, y + h - 1, w, 1); R(g, INK, x, y, 1, h); R(g, INK, x + w - 1, y, 1, h); }
  function tape(g, x, y, w, h) { LA.tape(g, x, y, w, h); }
  function circle(g, x, y, r, fill, stroke) { g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1; g.beginPath(); g.arc(x + 0.5, y + 0.5, r, 0, 7); g.stroke(); } }

  function section(S, seen, T, o) {
    o = o || {};
    var G = LAT.G, N = 60, c = document.createElement('canvas'); c.width = N * T; c.height = N * T;
    var g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    var road = function (x, y) { var v = S.get(x, y); return v === G.ROAD || v === G.SHOULDER; };
    // ---- ground ----
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var v = S.g[y * N + x], X = x * T, Y = y * T;
      if (v === G.ROAD) R(g, ROAD, X, Y, T, T);
      else if (v === G.SHOULDER) R(g, ROADD, X, Y, T, T);
      else if (v === G.DRIVE || v === G.LOT || v === G.GRAVEL) R(g, '#a89070', X, Y, T, T);
      else if (v === G.WALK || v === G.PATH) { if (T >= 4) R(g, '#b6a27a', X, Y, T, T); }
      else if (v === G.PLAY) { if (T >= 4) R(g, '#c4b490', X, Y, T, T); }
      else if (v === G.FIELD) { if ((x + y) % 2 === 0) px(g, K[3], X + (T >> 1), Y + (T >> 1)); }
      else if (v === G.FENCE || v === G.HEDGE) { if (T >= 4) { px(g, INK, X + 1, Y + 1); px(g, INK, X + 3, Y + 3); } }
    }
    // curbs in marker where the road meets anything else, and the highway's center line
    if (T >= 2) for (var y2 = 0; y2 < N; y2++) for (var x2 = 0; x2 < N; x2++) {
      if (!road(x2, y2)) continue;
      var X2 = x2 * T, Y2 = y2 * T;
      if (y2 > 0 && !road(x2, y2 - 1)) R(g, INK, X2, Y2, T, 1);
      if (y2 < N - 1 && !road(x2, y2 + 1)) { R(g, INK, X2, Y2 + T - 1, T, 1); if (T >= 4) R(g, ROADD, X2, Y2 + T - 3, T, 2); }
      if (x2 > 0 && !road(x2 - 1, y2)) R(g, INK, X2, Y2, 1, T);
      if (x2 < N - 1 && !road(x2 + 1, y2)) R(g, INK, X2 + T - 1, Y2, 1, T);
    }
    if (S.highway != null) for (var x3 = 0; x3 < N * T; x3 += 8) if (S.get(Math.floor(x3 / T), S.highway) === G.ROAD) R(g, PAPER, x3, (S.highway + 1) * T - (T >= 4 ? 0 : 0), Math.min(4, T >= 4 ? 4 : 2), 1);
    // ---- trees and cars ----
    S.props.forEach(function (q) {
      if (q.k === 'tree') {
        if (T >= 4) { var r = q.big ? 3.5 : 2.6, cx = q.x * T + 2, cy = q.y * T + 2; circle(g, cx + 1, cy + 1, r, K[3]); circle(g, cx, cy, r, '#b9a06e', INK); }
        else px(g, K[3], q.x * T, q.y * T);
      } else if (q.k === 'car' && T >= 4) {
        var X4 = q.x * T, Y4 = q.y * T - 3; R(g, SHADOW, X4 + 1, Y4 + 1, 12, 6); R(g, q.wreck ? '#a89070' : '#c4b896', X4, Y4, 12, 6); ink(g, X4, Y4, 12, 6); R(g, INK, X4 + 4, Y4 + 1, 1, 4);
      } else if (q.k === 'canopy' && T >= 4) {
        g.strokeStyle = INK; g.setLineDash([2, 2]); g.lineWidth = 1; g.strokeRect(q.x * T + 0.5, q.y * T + 0.5, q.w * T - 1, q.h * T - 1); g.setLineDash([]);
      }
    });
    // ---- buildings from above ----
    S.buildings.forEach(function (b) {
      var X = b.x * T, Y = b.y * T, W = b.w * T, H = b.h * T, st = b.style;
      if (T < 4) { R(g, st === 'ranch' || st === 'two' || st === 'trailer' || st === 'church' ? ROOF[1] : FLAT[1], X, Y, W, H); ink(g, X, Y, W, H); return; }
      R(g, SHADOW, X + 2, Y + 2, W, H);
      if (st === 'ranch' || st === 'two' || st === 'trailer') {
        var gw = b.garage ? 3 * T : 0, hx = b.garage === 'left' ? X + gw : X, hw = W - gw;
        if (gw) { var gx = b.garage === 'left' ? X : X + W - gw; R(g, FLAT[0], gx, Y + 2, gw, H - 2); ink(g, gx, Y + 2, gw, H - 2); R(g, INK, gx + 2, Y + H - 2, gw - 4, 1); }
        R(g, ROOF[0], hx, Y, hw, H >> 1); R(g, ROOF[1], hx, Y + (H >> 1), hw, H - (H >> 1));
        R(g, INK, hx, Y + (H >> 1), hw, 1); ink(g, hx, Y, hw, H);
        px(g, PAPER, hx + 1, Y + 1); px(g, PAPER, hx + 2, Y + 1);
        if (st !== 'trailer') R(g, INK, hx + hw - 4, Y + 2, 2, 2);
      } else if (st === 'church') {
        R(g, ROOF[0], X, Y, W >> 1, H); R(g, ROOF[1], X + (W >> 1), Y, W - (W >> 1), H); R(g, INK, X + (W >> 1), Y, 1, H); ink(g, X, Y, W, H);
        var sx = X + (W >> 1) - 4, sy = Y + H - 6; R(g, FLAT[0], sx, sy, 9, 8); ink(g, sx, sy, 9, 8); R(g, INK, sx + 4, sy + 1, 1, 6); R(g, INK, sx + 2, sy + 3, 5, 1);
      } else if (st === 'school') {
        var gymW = Math.min(18, W >> 2);
        R(g, FLAT[0], X, Y, W, H); R(g, FLAT[1], X, Y + H - 4, W, 4); ink(g, X, Y, W, H); ink(g, X + 2, Y + 2, W - 4, H - 4);
        R(g, FLAT[2], X + W - gymW - 4, Y + 3, gymW, H - 6); ink(g, X + W - gymW - 4, Y + 3, gymW, H - 6);
        for (var u = 0; u < 3; u++) { var ux = X + 8 + u * 12; R(g, SHADOW, ux + 1, Y + 7, 6, 4); R(g, PAPER, ux, Y + 6, 6, 4); ink(g, ux, Y + 6, 6, 4); }
      } else {
        // a store, the motel, the truck stop, the park shed: a flat roof with its parapet and a roof unit or two
        R(g, FLAT[0], X, Y, W, H); R(g, FLAT[1], X, Y + H - 3, W, 3); ink(g, X, Y, W, H);
        if (W >= 12 && H >= 10) ink(g, X + 2, Y + 2, W - 4, H - 4);
        for (var a = 0; a < Math.floor(W / 24); a++) { var ax = X + 6 + a * 24; R(g, SHADOW, ax + 1, Y + 5, 6, 4); R(g, PAPER, ax, Y + 4, 6, 4); ink(g, ax, Y + 4, 6, 4); }
      }
    });
    // ---- what you haven't seen: bare cardboard, with a hatched marker edge where the known map stops ----
    var known = function (x, y) { return x < 0 || y < 0 || x >= N || y >= N ? true : seen(x, y) || o.roads && y >= S.highway && y <= S.highway + 1; };
    for (var y5 = 0; y5 < N; y5++) for (var x5 = 0; x5 < N; x5++) if (!known(x5, y5)) g.clearRect(x5 * T, y5 * T, T, T);
    g.strokeStyle = K[3]; g.lineWidth = 1;
    for (var y6 = 0; y6 < N; y6++) for (var x6 = 0; x6 < N; x6++) {
      if (!known(x6, y6) || (x6 + y6) % 2) continue;
      if (known(x6 + 1, y6) && known(x6 - 1, y6) && known(x6, y6 + 1) && known(x6, y6 - 1)) continue;
      if (T >= 4) { g.beginPath(); g.moveTo(x6 * T, y6 * T + T); g.lineTo(x6 * T + T, y6 * T); g.stroke(); } else px(g, K[3], x6 * T, y6 * T);
    }
    return c;
  }
  function glyph(g, kind, cx, cy) {
    if (kind === 'looted') { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - 3, cy - 3); g.lineTo(cx + 3, cy + 3); g.moveTo(cx + 3, cy - 3); g.lineTo(cx - 3, cy + 3); g.stroke(); }
    if (kind === 'promising') { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(cx + 0.5, cy + 0.5, 3, 0, 7); g.stroke(); }
    if (kind === 'dangerous') { g.fillStyle = RED; g.beginPath(); g.moveTo(cx + 0.5, cy - 4); g.lineTo(cx + 4.5, cy + 3.5); g.lineTo(cx - 3.5, cy + 3.5); g.closePath(); g.fill(); R(g, PAPER, cx, cy - 1.5, 1, 3); px(g, PAPER, cx, cy + 2); }
  }
  function disc(g, kind, cx, cy) {
    circle(g, cx + 1, cy + 1, 5.5, 'rgba(40,28,16,.35)'); circle(g, cx, cy, 5.5, PAPER, INK);
    glyph(g, kind, cx, cy);
  }
  function tag(g, x, y, text) {
    g.font = '12px VT323'; g.textBaseline = 'top';
    var w = Math.ceil(g.measureText(text).width) + 6;
    R(g, 'rgba(40,28,16,.35)', x + 1, y + 1, w, 10); R(g, PAPER, x, y, w, 10); R(g, PAPERD, x, y + 9, w, 1); tape(g, x - 2, y - 1, 4, 3);
    g.fillStyle = RED; g.fillText(text, x + 3, y - 1); return w;
  }
  function pin(g, x, y) {
    g.fillStyle = 'rgba(40,28,16,.4)'; g.beginPath(); g.ellipse(x + 3, y + 6, 4, 1.6, 0, 0, 7); g.fill();
    R(g, INK, x, y, 1, 6); circle(g, x + 0.5, y - 2, 3.5, RED); circle(g, x - 0.5, y - 3, 1.4, '#d06a3a');
  }
  function bike(g, x, y) { g.strokeStyle = INK; g.lineWidth = 1; g.beginPath(); g.arc(x + 0.5, y + 2.5, 2, 0, 7); g.stroke(); g.beginPath(); g.arc(x + 6.5, y + 2.5, 2, 0, 7); g.stroke(); R(g, RED, x + 1, y, 5, 1); }
  window.LAM = { section: section, disc: disc, glyph: glyph, tag: tag, pin: pin, bike: bike };
})();
