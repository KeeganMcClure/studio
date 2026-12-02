// Sarah's Sim: action poses v1 (Dec 2, 2026). Batch 1: Hug, Kiss, Eat at the table, Pet a cat, Treat a cat.
// All art drawn in code, at game pixels (1 px = 1 game pixel), shown scaled. Light from the upper left, dark outlines.
// The people are the map sprites as the game draws them today (people-v1, dressed by Style, spec 002 part F): the head,
// torso, coat, legs and shoes below are the game's own drawing, copied unchanged. Only what a pose needs is new:
//   - arms that reach (limb paths: 1 px of sleeve or skin inside a dark outline, the sleeve color running down the arm
//     for long sleeves and coats, 3 px for a tee, none for a slip dress), and hands (2 x 2 skin);
//   - a kneel (one knee down, one knee up) for the cats, 4 px lower than standing;
//   - closed eyes, a stronger blush, a head that leans 1 px, and a foot that pops up behind for the kiss.
// Views: like the game, each pose has a front and a back drawing; the other two views are those, flipped.
(function () {
  var C = {
    o: '#3b2430',
    sk: ['#fbdcc6', '#f2c3a6', '#dfa184', '#c27f66'],
    sHair: ['#f0b878', '#d9904f', '#b56a34', '#87471f'],
    kHair: ['#5e4030', '#4a3226', '#38251c', '#271912'],
    beard: ['#8a5c40', '#6b4632', '#503425', '#382419'],
    lip: '#c8707c', blush: '#f2aaa2', gold: '#e7bb4f', glass: '#d6d0d4',
    flannel: ['#3c6a55', '#2f5646', '#234236', '#1a3128'], red: '#b8434a', cream: '#e9e4dc', tee: '#f7f3ec', teeSh: '#dcd5cb',
    nail: '#e46f8b', kNail: '#2a2327'
  };
  var ctx, X, Y, S;
  function R(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(X + x * S, Y + y * S, w * S, h * S); }
  function E(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
  function CLR(x, y, w, h) { ctx.clearRect(X + x * S, Y + y * S, w * S, h * S); }
  function at(c, x, y, s) { ctx = c; X = x; Y = y; S = s; }
  function cv(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function plaid(x0, y0, w, h, F, line) {
    F = F || C.flannel; line = line || C.red;
    for (var yy = y0; yy < y0 + h; yy++) for (var xx = x0; xx < x0 + w; xx++) {
      var u = ((xx % 8) + 8) % 8, v = ((yy % 8) + 8) % 8, col = F[1];
      if (u < 2 || v < 2) col = F[2]; if (u < 2 && v < 2) col = F[3];
      if (u === 5 || v === 5) col = line; if ((xx + 4) % 16 === 0 || (yy + 4) % 16 === 0) col = C.cream;
      ctx.fillStyle = col; ctx.fillRect(X + xx * S, Y + yy * S, S, S);
    }
  }
  function clipPlaid(cx, cy, cw, ch, x0, y0, w, h, F, line) { ctx.save(); ctx.beginPath(); ctx.rect(X + cx * S, Y + cy * S, cw * S, ch * S); ctx.clip(); plaid(x0, y0, w, h, F, line); ctx.restore(); }
  function line8(x0, y0, x1, y1) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); var p = [], dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy; for (;;) { p.push([x0, y0]); if (x0 === x1 && y0 === y1) break; var e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } } return p; }

  // ---------- the game's map sprite parts (src/sprites.js, Dec 2 build; unchanged) ----------
  function sarahHead(st) {
    if (st === 'bun') { E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]); }
    if (st === 'bob') { E(4, 4, 2, 2, C.o); E(9, 2, 3, 2, C.o); E(14, 4, 2, 2, C.o); E(4, 4, 1, 1, C.sHair[1]); E(9, 2, 2, 1, C.sHair[1]); E(14, 4, 1, 1, C.sHair[2]); }
    if (st === 'pony') { [[15, 5], [17, 9], [17, 13], [16, 17]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k % 2 ? C.sHair[2] : C.sHair[1]); }); R(15, 3, 2, 2, '#7fa7a0'); }
    if (st === 'long') { R(1, 8, 17, 19, C.o); R(2, 8, 15, 18, C.sHair[2]); R(2, 9, 5, 16, C.sHair[1]); }
    E(9, 10, 8, 8, C.o); E(9, 10, 7, 7, C.sHair[2]); E(7, 8, 5, 4, C.sHair[1]);
    if (st !== 'pony') [[2, 15], [5, 17], [13, 17], [16, 15]].forEach(function (p, k) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); });
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, C.sk[1]); E(8, 10, 3, 3, C.sk[0]);
    R(4, 5, 11, 3, C.sHair[2]); R(5, 5, 4, 1, C.sHair[1]); R(9, 5, 1, 2, C.sk[1]); R(3, 7, 2, 7, C.sHair[2]); R(14, 7, 2, 7, C.sHair[3]);
    R(6, 10, 2, 2, C.o); R(11, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(11, 10, 1, 1, '#fff');
    R(5, 13, 1, 1, C.blush); R(13, 13, 1, 1, C.blush); R(8, 14, 3, 1, C.lip); R(4, 14, 1, 2, C.gold); R(14, 14, 1, 2, C.gold);
  }
  function sarahLongFront() { [[3, 19], [3, 23], [15, 19], [15, 23]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); }); }
  function keeganHead(hair, H) {
    var hidden = hair === 'cap' || hair === 'bald';
    if (hair === 'crop') { E(10, 8, 8, 7, C.o); E(10, 8, 7, 6, H[1]); }
    E(10, 10, 8, 9, C.o);
    if (!hidden) { E(10, 10, 7, 8, H[1]); R(6, 3, 5, 1, H[0]); if (hair === 'crop') { R(5, 2, 7, 1, H[0]); R(12, 3, 3, 1, H[2]); } }
    else if (hair === 'bald') { E(10, 10, 7, 8, C.sk[1]); E(8, 6, 4, 3, C.sk[0]); R(7, 3, 2, 1, '#fff2e6'); }
    E(10, 12, 7, 7, C.sk[1]); E(8, 11, 4, 4, C.sk[0]); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]);
    if (!hidden) { R(4, 5, 12, 1, H[1]); R(4, 6, 3, 1, H[1]); R(13, 6, 3, 1, H[1]); R(3, 7, 2, 2, H[2]); R(15, 7, 2, 2, H[2]); }
    if (hair === 'crop') { R(5, 6, 7, 1, H[1]); R(12, 6, 1, 1, H[2]); }
    R(6, 10, 2, 2, C.o); R(12, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(12, 10, 1, 1, '#fff');
    R(3, 12, 14, 6, C.o); R(4, 18, 12, 1, C.o); R(4, 12, 12, 6, C.beard[1]); R(4, 12, 4, 3, C.beard[0]); R(12, 15, 3, 3, C.beard[2]);
    R(8, 15, 4, 1, '#b86a62'); R(10, 13, 1, 1, C.sk[2]);
  }
  // Style pieces (src/style.js, spec 002), by id with their swatches
  var ORANGE = ['#ffb760', '#f7922e', '#d8731d', '#a9541a'], JEANS = ['#7896bb', '#6a89b0', '#55739a', '#425a7c'], BOOT = ['#ecd0ab', '#e2c39c', '#cfa97d', '#b08a5f'];
  var PIECES = [
    { id: 'tee', kind: 'tee', sw: [ORANGE, ['#f9b3c4', '#e46f8b', '#c55573', '#9c3f58'], ['#b5d4ca', '#7fa7a0', '#5f8a83', '#466b65'], ['#ffffff', '#f7f3ec', '#dcd5cb', '#b9b0a4']], print: { front: 1, back: 1, col: '#fff8ee' } },
    { id: 'flannel', kind: 'flannel', sw: [['#4f8a6c', '#3c6a55', '#2f5646', '#1a3128'], ['#d65a5a', '#b8434a', '#8e2f36', '#5a1f26'], ['#6a89c0', '#4f6a9e', '#3d5480', '#2a3a5c']] },
    { id: 'hoodie', kind: 'hoodie', sw: [['#e4d4f0', '#c8a6d8', '#a785bd', '#7e5f96'], ['#cfe3d3', '#9cc1b6', '#7fa7a0', '#5f8a83'], ['#f3d9c4', '#e2b89a', '#c99a7c', '#9c7258']] },
    { id: 'coat', kind: 'coat', sw: [['#d9b48c', '#c49a6c', '#a57c52', '#7d5a38'], ['#6b6470', '#544e5a', '#403b46', '#2c2831'], ['#d97b6e', '#b85b50', '#94443c', '#6c2f29']] },
    { id: 'jeans', kind: 'jeans', sw: [JEANS, ['#b3cbe2', '#91afcc', '#7493b3', '#5a7898'], ['#5a5560', '#46424c', '#36323b', '#26232a']] },
    { id: 'skirt', kind: 'skirt', sw: [['#f3d38a', '#e7b75f', '#c99a44', '#a07830'], ['#f9b3c4', '#e46f8b', '#c55573', '#9c3f58'], ['#8e7fb8', '#6e5f9a', '#56487c', '#3e3460']] },
    { id: 'dress', kind: 'slip', sw: [['#fbd3dc', '#f2aebf', '#dc8ea2', '#b96d82'], ['#f6ead0', '#ecdcc0', '#c4ab84', '#9c8662'], ['#b8b0d8', '#968ec4', '#776fa6', '#575080']] },
    { id: 'boots', kind: 'boots', sw: [BOOT, ['#a5785a', '#8a5f44', '#6f4a34', '#523424'], ['#4a4048', '#3a3238', '#2a2428', '#1c181b']] },
    { id: 'hightops', kind: 'hightops', sw: [['#ffffff', '#f3efe8', '#cfc8bd', '#8a7f75'], ['#4a4048', '#3a3238', '#2a2428', '#8a7f75'], ['#e46f6a', '#c9504c', '#a03c39', '#8a7f75']] },
    { id: 'cap', kind: 'cap', sw: [['#4a4048', '#3a3238', '#2a2428', '#3e7a4f'], ['#f9b3c4', '#e46f8b', '#c55573', '#c55573'], ['#f4ede0', '#e6dccb', '#cbbda7', '#8a5a32']] },
    // the parts map: each slot in one flat color, so the sheet shows which part of a pose takes which piece's colors
    { id: 'P-top', kind: 'hoodie', sw: [['#8fc3ff', '#5d9de8', '#4682cc', '#2f63a8']] },
    { id: 'P-bot', kind: 'jeans', sw: [['#9ee08f', '#6cc35c', '#4fa241', '#36802b']] },
    { id: 'P-shoe', kind: 'boots', sw: [['#e0a8ff', '#c47ff0', '#a35fd0', '#7f42a8']] },
    { id: 'P-hat', kind: 'cap', sw: [['#ffe07a', '#f5c842', '#d6a828', '#b08a1a']] }
  ];
  function worn(w) { if (!w) return null; var d = PIECES.filter(function (q) { return q.id === w.id; })[0]; return d ? { d: d, p: d.sw[w.sw || 0] } : null; }
  var SARAH_HAIR_MAP = { pinned: 'bun', bob: 'bob', curls: 'long', pony: 'pony' };
  var FRAME = {
    sarah: { tx: 3, ty: 17, tw: 13, th: 11, la: 2, ra: 15, ay: 18, ah: 9, hand: 26, lx: 4, ly: 27, lw: 11, lh: 8, fy: 34, fl: 4, fr: 10, fw: 5, fh: 4, hx: 9 },
    keegan: { tx: 2, ty: 19, tw: 16, th: 13, la: 0, ra: 18, ay: 20, ah: 10, hand: 29, lx: 4, ly: 31, lw: 12, lh: 8, fy: 38, fl: 4, fr: 10, fw: 6, fh: 4, hx: 10 }
  };
  var SHORTS = ['#8e8792', '#6f6872', '#57515a', '#403b42'];
  var UNDER = { d: { kind: 'tee' }, p: ['#fffaf2', C.tee, C.teeSh, '#b9b0a4'] };
  function bareLegs(F, y0) {
    var m = F.lx + Math.floor(F.lw / 2), w = m - F.lx - 1, h = F.fy - y0 + 1; if (h <= 0) return;
    R(F.lx + 1, y0, w, h, C.o); R(F.lx + 2, y0, w - 2, h, C.sk[1]); R(m + 1, y0, w, h, C.o); R(m + 2, y0, w - 2, h, C.sk[2]);
  }
  function jeans(F, p) {
    var m = F.lx + Math.floor(F.lw / 2);
    R(F.lx, F.ly, F.lw, F.lh, C.o); R(F.lx + 1, F.ly, m - F.lx - 1, F.lh - 1, p[1]); R(F.lx + 1, F.ly, 1, F.lh - 2, p[0]);
    R(m + 1, F.ly, F.lx + F.lw - m - 2, F.lh - 1, p[2]); R(m, F.ly + 1, 1, F.lh - 2, p[3]);
  }
  function skirtCloth(F, p) { var y = F.ly - 1, h = 6; R(F.lx - 1, y, F.lw + 2, h, C.o); R(F.lx, y, F.lw, h - 1, p[1]); R(F.lx, y, 2, h - 1, p[0]); R(F.lx + F.lw - 2, y, 2, h - 1, p[2]); for (var i = F.lx + 3; i < F.lx + F.lw - 2; i += 2) R(i, y + 2, 1, h - 3, p[2]); }
  function shortsCloth(F, p) { R(F.lx, F.ly, F.lw, 4, C.o); R(F.lx + 1, F.ly, F.lw - 2, 3, p[1]); R(F.lx + Math.floor(F.lw / 2), F.ly + 1, 1, 2, p[3]); }
  function foot(F, x, y, s, k) {
    if (!s) { R(x, y + 1, F.fw, F.fh - 1, C.o); R(x + 1, y + 1, F.fw - 2, F.fh - 2, C.sk[1 + k]); return; }
    var p = s.p; R(x, y, F.fw, F.fh, C.o);
    if (s.d.kind === 'boots') { R(x + 1, y, F.fw - 2, F.fh - 1, p[1 + k]); R(x + 1, y + F.fh - 1, F.fw - 1, 1, p[3]); }
    else { R(x + 1, y, F.fw - 2, F.fh - 2, p[k]); R(x + 1, y + F.fh - 2, F.fw - 2, 1, p[2]); R(x + 1, y + F.fh - 1, F.fw - 1, 1, p[3]); R(x + 2, y + 1, 1, 1, p[2]); }
  }
  function torso(F, top, dress, back) {
    var m = F.tx + Math.floor(F.tw / 2), x1 = F.tx + 1, w = F.tw - 2, y = F.ty, h = F.th - 1, p;
    if (dress) {
      p = dress.p; var yb = F.ly + 5;
      R(F.tx, y, F.tw, yb - y, C.o); R(x1, y, w, 2, C.sk[1]); R(x1, y, 3, 2, C.sk[0]);
      R(x1, y + 2, w, yb - y - 3, p[1]); R(x1, y + 2, 3, yb - y - 3, p[0]); R(F.tx + F.tw - 4, y + 2, 3, yb - y - 3, p[2]);
      R(F.tx - 1, F.ly, 1, 5, C.o); R(F.tx + F.tw, F.ly, 1, 5, C.o); R(F.tx, F.ly, 1, 4, p[0]); R(F.tx + F.tw - 1, F.ly, 1, 4, p[2]);
      R(F.tx + 3, y, 1, 2, p[2]); R(F.tx + F.tw - 4, y, 1, 2, p[2]);
      if (!back) R(x1 + 2, y + 2, w - 4, 1, p[3]);
      return;
    }
    var t = top || UNDER, k = t.d.kind; p = t.p;
    R(F.tx, y, F.tw, F.th, C.o);
    if (k === 'flannel') {
      clipPlaid(x1, y, w, h, 0, F.ty, 20, F.th, p, t.p === t.d.sw[0] ? C.red : p[0]);
      if (!back) { R(m - 2, y, 4, h - 1, C.tee); R(m + 1, y + 1, 1, h - 2, C.teeSh); R(m - 3, y, 1, h - 1, p[3]); R(m + 2, y, 1, h - 1, p[3]); }
      else R(x1 + 1, y, w - 2, 1, p[3]);
      return;
    }
    R(x1, y, w, h, p[1]); R(x1, y, 3, h - 1, p[0]); R(F.tx + F.tw - 4, y + 1, 3, h - 1, p[2]);
    if (k === 'hoodie') {
      if (back) { R(m - 4, y, 9, 4, C.o); R(m - 3, y, 7, 3, p[2]); R(m - 2, y + 1, 5, 1, p[3]); }
      else { R(x1 + 1, y, w - 2, 2, p[2]); R(m - 1, y, 3, 1, p[3]); R(m - 2, y + 2, 1, 3, '#fff8ee'); R(m + 2, y + 2, 1, 3, '#fff8ee'); R(x1 + 2, y + h - 4, w - 4, 1, p[3]); R(x1 + 2, y + h - 3, w - 4, 2, p[2]); }
      R(x1, y + h - 1, w, 1, p[2]);
      return;
    }
    if (back) R(m - 2, y, 5, 1, p[2]); else R(m - 1, y, 3, 1, p[3]);
    var pr = top && top.d.print;
    if (pr) { R(m - 3, y + 3, 7, 1, pr.col); R(m - 3, y + 5, 7, 1, pr.col); R(m - 2, y + 4, 5, 1, p[2]); }
  }
  function coat(F, cp, back) {
    var p = cp.p, m = F.tx + Math.floor(F.tw / 2), x1 = F.tx + 1, y = F.ty, yb = F.ly + 5, r = F.tx + F.tw;
    if (back) { R(F.tx, y, F.tw, yb - y, C.o); R(x1, y, F.tw - 2, yb - y - 1, p[1]); R(x1, y, 2, yb - y - 2, p[0]); R(r - 3, y + 1, 2, yb - y - 2, p[2]); R(x1 + 1, y, F.tw - 4, 1, p[3]); R(m, F.ly, 1, 4, p[3]); return; }
    var lw = m - 1 - F.tx, rw = r - (m + 2);
    R(F.tx, y, lw + 1, yb - y, C.o); R(m + 1, y, r - m - 1, yb - y, C.o);
    R(x1, y, lw - 1, yb - y - 1, p[1]); R(x1, y, 2, yb - y - 2, p[0]); R(m + 2, y, rw - 1, yb - y - 1, p[2]);
    R(m - 2, y + 1, 1, 4, p[3]); R(m + 2, y + 1, 1, 4, p[3]); R(m - 3, y + 6, 1, 1, p[3]); R(m - 3, y + 9, 1, 1, p[3]);
  }
  function armsDown(F, sleeve, longS, who) {
    var n = sleeve ? (longS ? F.ah - 1 : 3) : 0;
    R(F.la, F.ay, 2, F.ah, C.o); R(F.ra, F.ay, 2, F.ah, C.o);
    R(F.la, F.ay, 1, F.ah - 1, C.sk[1]); R(F.ra + 1, F.ay, 1, F.ah - 1, C.sk[2]);
    if (n) { R(F.la, F.ay, 1, n, sleeve.p[longS ? 1 : 0]); R(F.ra + 1, F.ay, 1, n, sleeve.p[2]); }
    R(F.la, F.hand, 2, 2, C.sk[1]); R(F.ra, F.hand, 2, 2, C.sk[2]);
    if (who === 'sarah') R(F.la, F.hand + 1, 1, 1, C.nail); else R(F.ra, F.hand + 1, 1, 1, C.kNail);
  }
  function cap(who, w, back) {
    var p = w.p, dx = who === 'sarah' ? -1 : 0, dy = who === 'sarah' ? 1 : 0, r = function (x, y, ww, hh, col) { R(x + dx, y + dy, ww, hh, col); };
    r(3, 1, 14, 6, C.o); r(4, 2, 12, 4, p[1]); r(4, 2, 6, 2, p[0]);
    if (back) { r(3, 6, 14, 2, C.o); r(4, 6, 12, 1, p[2]); r(8, 5, 4, 1, '#d9d2c6'); }
    else { r(1, 6, 17, 2, C.o); r(2, 6, 15, 1, p[3]); r(10, 3, 2, 1, p[2]); }
  }
  function sarahBack(st) {
    var H = C.sHair, curl = function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k % 2 ? H[2] : H[1]); };
    if (st === 'long') { R(3, 14, 13, 10, C.o); R(4, 14, 11, 9, H[2]); R(4, 14, 4, 8, H[1]); [[5, 23], [9, 24], [13, 23]].forEach(curl); }
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, H[2]); E(7, 9, 4, 3, H[1]);
    if (st === 'bun' || st === 'none') [[4, 16], [9, 17], [14, 16]].forEach(curl);
    if (st === 'bob') [[4, 15], [9, 16], [14, 15]].forEach(curl);
    if (st === 'bun') { E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, H[1]); }
    if (st === 'pony') { R(8, 4, 3, 2, '#7fa7a0'); [[9, 8], [10, 12], [10, 16], [9, 20]].forEach(curl); }
  }
  function keeganBack(H) { E(10, 11, 8, 8, C.o); E(10, 11, 7, 7, H[1]); E(8, 8, 4, 3, H[0]); R(4, 17, 12, 2, C.sk[2]); R(4, 17, 12, 1, C.o); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); }
  var SHADES0 = ['#5e4030', '#4a3226', '#38251c', '#271912'];
  function keeganHair(o) { return o.hair === 'bald' ? [C.sk[0], C.sk[1], C.sk[2], C.sk[3]] : SHADES0; }

  // ---------- new for the poses ----------
  function sleeveOf(o) { var top = worn(o.top), cot = worn(o.coat), dress = worn(o.dress), sl = cot || (dress ? null : top || UNDER); return { sl: sl, longS: !!cot || !!(sl && sl.d.kind !== 'tee') }; }
  // an arm along a path of pixels, shoulder first: sleeve color down the arm (all of it for long sleeves, 3 px for a tee)
  function limb(pts, so, lit) {
    var n = so.sl ? (so.longS ? pts.length : 3) : 0;
    pts.forEach(function (p) { R(p[0] - 1, p[1] - 1, 3, 3, C.o); });
    pts.forEach(function (p, i) { R(p[0], p[1], 1, 1, i < n ? so.sl.p[lit ? (so.longS ? 1 : 0) : 2] : C.sk[lit ? 1 : 2]); });
  }
  function hand(x, y, lit, who) { R(x - 1, y - 1, 4, 4, C.o); R(x, y, 2, 2, C.sk[lit ? 1 : 2]); R(x, y, 1, 1, lit ? C.sk[0] : C.sk[1]); if (who === 'sarah' && lit) R(x, y + 1, 1, 1, C.nail); }
  function reach(x0, y0, x1, y1, so, lit, who, noHand) { var p = line8(x0, y0, x1, y1); limb(p, so, lit); if (!noHand) hand(x1 + (x1 >= x0 ? 0 : -1), y1 - 1, lit, who); }
  function eyes(who, mode, blush) {
    var E2 = who === 'sarah' ? [[6, 10], [11, 10]] : [[6, 10], [12, 10]];
    if (mode === 'closed') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, C.sk[i ? 1 : 0]); R(e[0], e[1] + 1, 2, 1, C.o); });
    if (mode === 'happy') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, C.sk[i ? 1 : 0]); R(e[0], e[1] + 1, 1, 1, C.o); R(e[0] + 1, e[1], 1, 1, C.o); });
    if (mode === 'down') E2.forEach(function (e, i) { R(e[0], e[1], 2, 1, C.sk[i ? 1 : 0]); });
    if (blush) { if (who === 'sarah') { R(4, 13, 2, 1, C.blush); R(13, 13, 2, 1, C.blush); } else { R(4, 11, 2, 1, C.blush); R(14, 11, 2, 1, C.blush); } }
  }
  // the kneel: one knee down on the floor (the left), one knee up with the foot flat (the right). 4 px lower than standing.
  var KNEEL = 4;
  function kneelLegs(who, o, F, back) {
    var h = F.ly + KNEEL, B = F.fy + F.fh - 1, m = F.lx + Math.floor(F.lw / 2);
    var dress = worn(o.dress), bot = worn(o.bottom), sh = worn(o.shoes), jn = bot && !dress && bot.d.kind === 'jeans', P = jn ? bot.p : null;
    var L = jn ? [P[0], P[1], P[2], P[3]] : [C.sk[0], C.sk[1], C.sk[2], C.sk[3]];
    // left: the thigh straight down, the knee resting on the floor (a step wider), the foot tucked behind it
    R(F.lx, h, m - F.lx, B - h + 1, C.o); R(F.lx - 1, B - 2, m - F.lx + 1, 3, C.o);
    R(F.lx + 1, h, m - F.lx - 2, B - h - 1, L[1]); R(F.lx, B - 2, m - F.lx - 1, 2, L[1]); R(F.lx, B - 2, m - F.lx - 1, 1, L[0]);
    if (back) { var s = sh; R(F.lx - 1, B - 2, m - F.lx + 1, 3, C.o); R(F.lx, B - 1, m - F.lx - 1, 1, s ? s.p[3] : C.sk[3]); R(F.lx, B - 2, m - F.lx - 1, 1, s ? s.p[2] : C.sk[2]); }   // from behind, the sole of the kneeling foot
    // right: the knee up, the shin straight down to the foot
    var rx = m + 1, rw = F.lx + F.lw - rx;
    R(rx - 1, h - 1, rw + 1, B - h + 2, C.o);
    R(rx, h - 1, rw - 1, B - h - 2, L[2]); if (!back) { R(rx, h - 1, rw - 1, 1, L[0]); R(rx + 1, h, rw - 3, 1, L[1]); }
    foot(F, F.fr, B - F.fh + 1, sh, 1);
    // what's worn over the thighs: a skirt drapes over both knees, shorts cover the tops of the thighs
    at(ctx, X, Y + KNEEL, 1);
    if (!dress && bot && bot.d.kind === 'skirt') skirtCloth(F, bot.p);
    else if (!dress && !bot) shortsCloth(F, SHORTS);
    at(ctx, X, Y - KNEEL, 1);
  }
  function standLegs(o, F) {
    var dress = worn(o.dress), bot = worn(o.bottom), sh = worn(o.shoes);
    if (dress) bareLegs(F, F.ly + 4); else if (bot && bot.d.kind === 'skirt') { bareLegs(F, F.ly + 4); skirtCloth(F, bot.p); } else if (bot) jeans(F, bot.p); else { bareLegs(F, F.ly + 3); shortsCloth(F, SHORTS); }
    foot(F, F.fl, F.fy, sh, 0); foot(F, F.fr, F.fy, sh, 1);
  }
  // the kiss: the far foot pops up behind, 3 px, so the leg looks bent at the knee. Never taller: it only rises off the floor.
  function popFoot(o, F, back) {
    var sh = worn(o.shoes), m = F.lx + Math.floor(F.lw / 2);
    CLR(m + 1, F.fy - 1, F.lx + F.lw - m, F.fh + 1); CLR(F.fr, F.fy, F.fw, F.fh);
    var y = F.fy - 3; foot(F, F.fr, y, sh, 1);
    if (back) { R(F.fr + 1, y + F.fh - 2, F.fw - 2, 1, sh ? sh.p[3] : C.sk[3]); R(F.fr, y + F.fh - 1, F.fw, 1, C.o); }   // from behind, its sole shows
  }

  // A person, drawn into their own canvas. pose: {up, hx, hy, eyes, blush, legs: 'stand' 'kneel' 'pop' 'none', arms: 'down' or a function}
  var OX0 = 16, OY0 = 12, PW = 56, PH = 60;
  function figure(who, o, back, pose) {
    pose = pose || {};
    var k = cv(PW, PH), c = k.getContext('2d'), F = FRAME[who], up = pose.up || 0, hx = pose.hx || 0, hy = pose.hy || 0;
    var hat = worn(o.hat), so = sleeveOf(o), st, H;
    at(c, OX0 + hx, OY0 + up + hy, 1);
    if (who === 'sarah') { st = SARAH_HAIR_MAP[o.hair] || 'bun'; if (hat && st === 'bun') st = 'none'; sarahHead(st); }
    else { H = keeganHair(o); keeganHead(hat ? 'cap' : (o.hair === 'crop' || o.hair === 'bald') ? o.hair : 'buzz', H); }
    if (!back) eyes(who, pose.eyes, pose.blush);
    at(c, OX0, OY0, 1);
    var legs = pose.legs || 'stand';
    if (legs === 'stand' || legs === 'pop') standLegs(o, F);
    if (legs === 'pop') popFoot(o, F, back);
    if (legs === 'kneel') kneelLegs(who, o, F, back);
    at(c, OX0, OY0 + up, 1);
    torso(F, worn(o.top), worn(o.dress), back); if (worn(o.coat)) coat(F, worn(o.coat), back);
    var am = pose.arms || 'down';
    if (am === 'down') armsDown(F, so.sl, so.longS, who); else if (typeof am === 'function') am(F, so, who);
    at(c, OX0 + hx, OY0 + up + hy, 1);
    if (who === 'sarah') { if (back) sarahBack(st); else if (st === 'long') sarahLongFront(); } else if (back) keeganBack(H);
    if (hat) cap(who, hat, back);
    if (pose.after) { at(c, OX0, OY0 + up, 1); pose.after(F, so, who); }
    return { cv: k, fx: OX0 + F.hx + 1, fy: OY0 + F.fy + F.fh, so: so, F: F };
  }
  // draw a person with their feet at (px, py); returns where their sprite origin landed, for overlays
  function place(c, f, px, py) { var x = Math.round(px - f.fx), y = Math.round(py - f.fy); c.drawImage(f.cv, x, y); return [x + OX0, y + OY0]; }

  // ---------- iso scene helpers (as sit-v1 / furniture-sheet-v1) ----------
  var c, TW = 22, TH = 11, OX = 0, OY = 0, INK = 'rgba(59,36,48,.85)';
  function iso(x, y) { return [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2]; }
  function up(p, h) { return [p[0], p[1] - h]; }
  function poly(pts, fill, stroke) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
  function P(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function line(a, b, col, w) { c.strokeStyle = col; c.lineWidth = w || 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 1; }
  function clipTo(pts, fn) { c.save(); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.clip(); fn(); c.restore(); }
  function box(x, y, w, d, h, cols, z, kind, noLine) {
    z = z || 0;
    var A = up(iso(x, y), z), B = up(iso(x + w, y), z), Cc = up(iso(x + w, y + d), z), D = up(iso(x, y + d), z);
    var F = { top: [up(A, h), up(B, h), up(Cc, h), up(D, h)], left: [D, Cc, up(Cc, h), up(D, h)], right: [B, Cc, up(Cc, h), up(B, h)] };
    poly(F.left, cols[1]); poly(F.right, cols[2]); poly(F.top, cols[0]);
    if (kind === 'wood') {
      clipTo(F.top, function () { for (var k = .12; k < (w > d ? d : w); k += .16) { if (w > d) line(up(iso(x, y + k), z + h), up(iso(x + w, y + k), z + h), 'rgba(110,60,30,.22)'); else line(up(iso(x + k, y), z + h), up(iso(x + k, y + d), z + h), 'rgba(110,60,30,.22)'); } });
    }
    if (kind === 'fab') clipTo(F.top, function () { for (var xx = 0; xx < 400; xx += 2) for (var yy = 0; yy < 300; yy += 2) if (((xx >> 1) + (yy >> 1)) % 2 === 0) P(xx, yy, 1, 1, 'rgba(0,0,0,.06)'); });
    if (!noLine) { poly([up(A, h), up(B, h), B, Cc, D, up(D, h)], null, INK); line([up(D, h)[0], up(D, h)[1] + .5], [up(Cc, h)[0], up(Cc, h)[1] + .5], 'rgba(255,255,255,.4)'); }
    return F;
  }
  function shadow(x, y, w, d) { poly([iso(x + .1, y + .1), iso(x + w + .25, y + .1), iso(x + w + .25, y + d + .25), iso(x + .1, y + d + .25)], 'rgba(90,45,40,.22)'); }
  function eShadow(px, py, rx) { c.fillStyle = 'rgba(90,45,40,.28)'; c.beginPath(); c.ellipse(px, py, rx, rx / 2, 0, 0, 7); c.fill(); }
  var WOOD = ['#dca474', '#b9804f', '#8e5a37'], DARK = ['#9b6a48', '#7a4e33', '#5a3622'], ROSE = ['#f39bb0', '#e46f8b', '#b44f63'];
  function room(n, wallH, kitchen) {
    poly([iso(0, 0), up(iso(0, 0), wallH), up(iso(n, 0), wallH), iso(n, 0)], kitchen ? '#f6e7c9' : '#f3d2c4');
    poly([iso(0, 0), up(iso(0, 0), wallH), up(iso(0, n), wallH), iso(0, n)], kitchen ? '#ecd8b3' : '#ecc1b2');
    for (var i = .3; i < n - .35; i += .6) for (var z = 10; z < wallH - 4; z += 9) { var q = up(iso(i + ((z / 9) % 2) * .3, 0), z); P(q[0], q[1], 2, 2, kitchen ? 'rgba(127,167,160,.28)' : 'rgba(228,111,139,.28)'); var q2 = up(iso(0, i + ((z / 9) % 2) * .3), z); P(q2[0], q2[1], 2, 2, kitchen ? 'rgba(127,167,160,.22)' : 'rgba(228,111,139,.22)'); }
    line(up(iso(0, n), 4), up(iso(0, 0), 4), '#fff1e2', 2); line(up(iso(0, 0), 4), up(iso(n, 0), 4), '#fff1e2', 2);
    poly([iso(0, 0), iso(n, 0), iso(n, n), iso(0, n)], '#d39a66');
    for (var k = 1; k < n * 2; k++) line(iso(0, k / 2), iso(n, k / 2), 'rgba(147,96,60,.45)');
    var e1 = iso(0, n), e2 = iso(n, n), e3 = iso(n, 0); poly([e1, e2, up(e2, -3), up(e1, -3)], '#a8774a'); poly([e2, e3, up(e3, -3), up(e2, -3)], '#8e5a37');
  }
  function rug(x, y, w, d) {
    poly([iso(x, y), iso(x + w, y), iso(x + w, y + d), iso(x, y + d)], '#e7a9a0');
    poly([iso(x + .15, y + .15), iso(x + w - .15, y + .15), iso(x + w - .15, y + d - .15), iso(x + .15, y + d - .15)], '#f6d8cc');
    poly([iso(x + .3, y + .3), iso(x + w - .3, y + .3), iso(x + w - .3, y + d - .3), iso(x + .3, y + d - .3)], '#c9636b');
    poly([iso(x + .45, y + .45), iso(x + w - .45, y + .45), iso(x + w - .45, y + d - .45), iso(x + .45, y + d - .45)], '#f6d8cc');
  }
  function tableLegs(x, y) { shadow(x, y, 1.6, 1); [[.08, .08], [1.42, .08], [.08, .82], [1.42, .82]].forEach(function (l) { box(x + l[0], y + l[1], .1, .1, 17, DARK, 0, null, true); }); }
  function tableTop(x, y) { box(x, y, 1.6, 1, 3, WOOD, 17, 'wood'); }
  function diningChair(x, y) {
    [[.1, .1], [.74, .1], [.1, .74], [.74, .74]].forEach(function (l) { box(x + l[0], y + l[1], .06, .06, 11, DARK, 0, null, true); });
    box(x + .08, y + .08, .74, .74, 2, WOOD, 11, 'wood');
  }
  function chairBackFar(x, y) { box(x + .1, y + .02, .7, .08, 14, WOOD, 13, 'wood'); [.25, .45, .65].forEach(function (k) { var a = up(iso(x + k, y + .06), 15), b = up(iso(x + k, y + .06), 25); line(a, b, 'rgba(90,54,34,.45)'); }); }
  function chairBackNear(x, y) { box(x + .1, y + .76, .7, .08, 8, WOOD, 13, 'wood'); }   // seen from behind, only up to the lower back (sit-v1)
  // a plate on the table at a tile point; stage 0 full, 1 half, 2 crumbs. Pasta with red sauce and basil.
  function plate(p, stage, fork) {
    c.fillStyle = INK; c.beginPath(); c.ellipse(p[0], p[1], 6.5, 3.2, 0, 0, 7); c.fill();
    c.fillStyle = '#fff6ea'; c.beginPath(); c.ellipse(p[0], p[1], 5.5, 2.4, 0, 0, 7); c.fill();
    c.fillStyle = '#e8dccd'; c.beginPath(); c.ellipse(p[0], p[1] + .5, 3.5, 1.3, 0, 0, 7); c.fill();
    if (stage === 0) { P(p[0] - 4, p[1] - 3, 8, 3, '#3b2430'); P(p[0] - 3, p[1] - 3, 6, 2, '#f3d38a'); P(p[0] - 2, p[1] - 4, 4, 1, '#f3d38a'); P(p[0] - 1, p[1] - 3, 3, 2, '#c9504c'); P(p[0] - 1, p[1] - 4, 2, 1, '#e46f6a'); P(p[0] + 2, p[1] - 2, 1, 1, '#7fa7a0'); P(p[0] - 3, p[1] - 1, 1, 1, '#e7b75f'); }
    if (stage === 1) { P(p[0] - 3, p[1] - 2, 5, 2, '#3b2430'); P(p[0] - 2, p[1] - 2, 3, 1, '#f3d38a'); P(p[0] - 1, p[1] - 2, 1, 1, '#c9504c'); P(p[0] + 1, p[1] - 1, 1, 1, '#c9504c'); }
    if (stage === 2) { P(p[0] - 2, p[1] - 1, 1, 1, '#c9504c'); P(p[0] + 1, p[1], 1, 1, '#c9504c'); P(p[0] + 2, p[1] - 1, 1, 1, '#e7b75f'); P(p[0] - 1, p[1] + 1, 1, 1, '#e7b75f'); }
    if (fork) { P(p[0] + 3, p[1] - 2, 1, 1, '#9d969a'); P(p[0] + 4, p[1] - 1, 1, 1, '#9d969a'); P(p[0] + 5, p[1], 2, 1, '#7f787d'); }
  }
  function cup(p) { P(p[0] - 2, p[1] - 5, 4, 5, INK); P(p[0] - 1, p[1] - 5, 2, 4, '#bfe3f0'); P(p[0] - 1, p[1] - 5, 1, 1, '#fff'); }
  // cats from louie-v1 / ralph-v1. o: {happy: eyes shut, lean: px toward the hand, lick, flip}
  function cat(who, px, py, o) {
    o = o || {};
    var rows = who === 'ralph' ? window.RALPH_SIT : window.LOUIE_SIT, pal = who === 'ralph' ? window.RALPH_PAL : window.LOUIE_PAL; if (!rows) return;
    var w = rows[0].length, h = rows.length, lean = o.lean || 0;
    eShadow(px, py, who === 'ralph' ? 9 : 7);
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
      var ch = rows[j][i]; if (ch === '.' || !pal[ch]) continue;
      if (o.happy && (ch === 'k' || ch === 'e')) ch = j === (who === 'ralph' ? 6 : 6) && ch === 'e' ? 'o' : 'o';
      var dx = j < 11 ? lean : 0;   // the head leans; the body stays put
      P(px - Math.floor(w / 2) + i + dx, py - h + 1 + j, 1, 1, pal[ch]);
    }
    if (o.lick) { var ny = py - h + 1 + (who === 'ralph' ? 10 : 10); P(px + lean - 1, ny, 2, 1, '#e2828f'); }
    return { top: py - h + 1, w: w, h: h };
  }
  function heart(x, y, s, a) {
    var H = ['.oo.oo.', 'ohhohho', 'ohwhhho', 'ohhhhho', '.ohhho.', '..oho..', '...o...'], col = { o: '#3b2430', h: '#e46f8b', w: '#f9b3c4' };
    c.globalAlpha = a == null ? 1 : a;
    H.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') P(x - 3 * s + i * s, y - 7 * s + j * s, s, s, col[r[i]]); });
    c.globalAlpha = 1;
  }
  function bar(cx, headTop, k) { var w = 18; P(cx - w / 2 - 1, headTop - 6, w + 2, 4, '#3b2430'); P(cx - w / 2, headTop - 5, w, 2, '#e8dccd'); P(cx - w / 2, headTop - 5, Math.round(w * k), 2, '#e46f8b'); }
  function purr(x, y, t) { if (t % 2) { P(x, y, 1, 1, '#fff1e2'); P(x + 1, y - 1, 1, 1, '#fff1e2'); P(x + 2, y, 1, 1, '#fff1e2'); P(x, y + 3, 1, 1, '#fff1e2'); P(x + 1, y + 2, 1, 1, '#fff1e2'); P(x + 2, y + 3, 1, 1, '#fff1e2'); } }

  // ---------- outfits used on the sheet ----------
  var OUT = {
    s1: { top: { id: 'tee' }, bottom: { id: 'jeans' }, shoes: { id: 'boots' }, hair: 'pinned' },
    k1: { top: { id: 'flannel' }, bottom: { id: 'jeans', sw: 1 }, shoes: { id: 'hightops' }, hair: 'buzz' },
    s2: { top: { id: 'hoodie' }, bottom: { id: 'skirt' }, shoes: { id: 'hightops', sw: 2 }, hair: 'curls' },
    k2: { top: { id: 'tee', sw: 3 }, shoes: { id: 'boots', sw: 1 }, hair: 'bald' },
    s3: { top: { id: 'tee', sw: 2 }, coat: { id: 'coat' }, bottom: { id: 'jeans', sw: 2 }, shoes: { id: 'boots', sw: 2 }, hat: { id: 'cap', sw: 1 }, hair: 'pony' },
    k3: { top: { id: 'hoodie', sw: 1 }, bottom: { id: 'jeans' }, shoes: { id: 'hightops', sw: 1 }, hat: { id: 'cap' }, hair: 'crop' },
    s4: { dress: { id: 'dress' }, hair: 'bob' },
    s5: { top: { id: 'flannel', sw: 1 }, bottom: { id: 'skirt', sw: 2 }, shoes: { id: 'boots' }, hair: 'bob' },
    pS: { top: { id: 'P-top' }, bottom: { id: 'P-bot' }, shoes: { id: 'P-shoe' }, hat: { id: 'P-hat' }, hair: 'pinned' },
    pK: { top: { id: 'P-top' }, bottom: { id: 'P-bot' }, shoes: { id: 'P-shoe' }, hair: 'buzz' }
  };

  // ---------- HUG and KISS: one picture of the pair ----------
  // View A: Sarah faces you, Keegan's back is to you (he's nearer). View B: Keegan faces you, Sarah's back to you.
  // The other two views are these flipped. The nearer one is offset down-right along the floor (2:1), and their heads touch.
  function pair(cx, cy, view, kiss, t, oS, oK, bar0) {
    var ph = kiss ? (t % 12) : 0, lean = kiss ? (ph < 2 ? ph : ph < 9 ? 2 : 11 - ph) : 0, pop = kiss && ph >= 3 && ph <= 8;
    var sway = kiss ? 0 : ((t >> 1) % 2);
    oS = oS || OUT.s1; oK = oK || OUT.k1;
    if (view === 'A') {   // Sarah far, facing you; Keegan near, back to you
      var dx = (kiss ? 9 : 11) - lean, dy = 5, row = 26;
      var fs = figure('sarah', oS, false, { eyes: 'closed', blush: kiss, hx: kiss ? -1 : -1 - sway, legs: pop ? 'pop' : 'stand', arms: farArms(dx + 3, row) });
      var fk = figure('keegan', oK, true, { hx: kiss ? -lean : 0, hy: kiss && lean ? 1 : 0, arms: elbowsOut });
      var s0 = place(c, fs, cx, cy), k0 = place(c, fk, cx + dx, cy + dy);
      // her forearms across his back, coming out from under his arms, hands meeting in the middle
      at(c, s0[0], s0[1], 1); var so = fs.so, mid = dx + 10;
      limb(line8(dx + 4, row, mid - 2, row), so, true); limb(line8(dx + 16, row + 1, mid + 2, row + 1), so, false);
      hand(mid - 3, row - 1, true, 'sarah'); hand(mid + 1, row, false, 'sarah');
      var hx = s0[0] + 9 + (dx + 1) / 2, top = Math.min(s0[1], k0[1]);
      if (bar0 != null) bar(cx + dx / 2, top - 2, bar0);
      return { hx: hx, top: top };
    } else {              // Keegan far, facing you; Sarah near, back to you
      var dx2 = (kiss ? 10 : 12) - lean, dy2 = 6, row2 = 28;
      var fk2 = figure('keegan', oK, false, { eyes: 'closed', blush: kiss, hx: kiss ? (lean ? 1 : 0) : sway, hy: kiss && lean ? 1 : 0, arms: farArms(dx2 + 4, row2) });
      var fs2 = figure('sarah', oS, true, { hx: kiss ? -lean : 0, legs: pop ? 'pop' : 'stand', arms: elbowsOut });
      var k1 = place(c, fk2, cx, cy), s1 = place(c, fs2, cx + dx2, cy + dy2);
      at(c, k1[0], k1[1], 1); var so2 = fk2.so, m2 = dx2 + 9;
      limb(line8(dx2 + 5, row2, m2 - 2, row2), so2, true); limb(line8(dx2 + 14, row2 + 1, m2 + 2, row2 + 1), so2, false);
      hand(m2 - 3, row2 - 1, true, 'keegan'); hand(m2 + 1, row2, false, 'keegan');
      var top2 = Math.min(k1[1], s1[1]);
      if (bar0 != null) bar(cx + dx2 / 2, top2 - 2, bar0);
      return { hx: k1[0] + 10 + dx2 / 2, top: top2 };
    }
  }
  // the near one's arms go around the far one: elbows out, forearms going away from you, hands hidden on the far one's back
  function elbowsOut(F, so, who) {
    limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la - 1, F.ay + 4], [F.la, F.ay + 5], [F.la + 1, F.ay + 6]], so, true);
    limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 2, F.ay + 4], [F.ra + 1, F.ay + 5], [F.ra, F.ay + 6]], so, false);
  }
  // the far one's arms: the near arm hangs to the elbow, then the forearm goes across to the near one's side; the other arm is
  // hidden behind the near one until its hand shows on their back
  function farArms(toX, row) {
    return function (F, so, who) { limb(line8(F.la, F.ay, F.la, row - 1), so, true); limb(line8(F.la + 1, row, toX, row), so, true); };
  }
  function hearts(x, top, t, kiss) {
    var k = t % 12;
    if (kiss) { if (k >= 3 && k <= 10) heart(x, top - 2 - (k - 3), k === 3 ? 1 : 1, k > 8 ? .5 : 1); if (k >= 5 && k <= 10) heart(x + 7, top + 2 - (k - 5), 1, .7); }
    else { var r = t % 8; heart(x + 2, top - r, 1, r > 5 ? .45 : 1); }
  }

  // ---------- EAT at the table ----------
  // front: sitting at the far side facing you; the table top hides the lap. Her fork hand goes plate -> mouth, 2 beats each.
  // back: at the near side facing the table; the fork elbow lifts on each bite and the head dips 1 px.
  function eatFront(F, bite) {
    return function (F, so, who) {
      if (bite) { reach(F.la, F.ay + 1, F.la, F.ay + 5, so, true, who, true); limb(line8(F.la + 1, F.ay + 5, F.la + 3, F.ay - 2 + (who === 'sarah' ? 0 : 1)), so, true); hand(F.la + 3, F.ay - 4 + (who === 'sarah' ? 0 : 1), true, who); R(F.la + 5, F.ay - 6 + (who === 'sarah' ? 0 : 1), 1, 2, '#9d969a'); R(F.la + 5, F.ay - 7 + (who === 'sarah' ? 0 : 1), 1, 1, '#f3d38a'); }
      else { reach(F.la, F.ay + 1, F.la + 3, F.ay + 8, so, true, who); R(F.la + 5, F.ay + 6, 1, 2, '#9d969a'); }
      R(F.ra, F.ay, 2, F.ah - 2, C.o); R(F.ra + 1, F.ay, 1, F.ah - 2, so.sl && so.longS ? so.sl.p[2] : C.sk[2]); if (so.sl && !so.longS) R(F.ra + 1, F.ay, 1, 3, so.sl.p[2]);
    };
  }
  function eatBack(bite) {
    return function (F, so, who) {
      if (bite) limb([[F.la + 1, F.ay], [F.la, F.ay], [F.la - 1, F.ay], [F.la - 2, F.ay + 1], [F.la - 2, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 3]], so, true);
      else limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la - 1, F.ay + 4], [F.la, F.ay + 5], [F.la + 1, F.ay + 5]], so, true);
      limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 2, F.ay + 4], [F.ra + 1, F.ay + 5], [F.ra, F.ay + 5]], so, false);
    };
  }
  function eatStage(t) { var k = t % 24; return k < 8 ? 0 : k < 16 ? 1 : 2; }
  function chew(F, t, who) { return function (F2) { if (t % 4 === 2 || t % 4 === 3) { if (who === 'sarah') { R(8, 14 - 0, 3, 1, C.sk[1]); R(9, 14, 1, 1, C.lip); } else { R(8, 15, 4, 1, C.beard[1]); R(9, 15, 2, 1, '#b86a62'); } } }; }

  // ---------- PET and TREAT a cat (the kneel) ----------
  // The cat sits beside her, on the side she faces. Pet: her hand strokes from the top of the head down the neck, 2 beats each;
  // the cat shuts its eyes, leans 1 px into the hand and purrs (little lines beside it, since there's no sound).
  // Treat: her hand lowers to the cat's mouth with a fish treat; the cat leans in, the treat's gone, a lick, happy eyes.

  // ---------- the cells ----------
  function cellRoom(n, wall, kitchen) { OX = 56; OY = 50; room(n, wall, kitchen); }
  function mirror(flip, fn) { if (!flip) return fn(); c.save(); c.translate(2 * OX, 0); c.scale(-1, 1); fn(); c.restore(); }

  function hugCell(view, kiss, flip, oS, oK) {
    return function (t) {
      cellRoom(3.4, 46); rug(.6, .6, 2.2, 2.2);
      var res;
      mirror(flip, function () { var p = iso(1.55, 1.45); eShadow(p[0] + 5, p[1] + 3, 14); res = pair(p[0] - 5, p[1], view, kiss, t, oS, oK, ((t % 24) + 1) / 24); });
      var hxp = flip ? 2 * OX - res.hx : res.hx; hearts(hxp, res.top - 8, t, kiss);
    };
  }
  function eatCell(back, flip, who, o) {
    return function (t) {
      cellRoom(3.4, 46, true); var bite = (t % 4) < 2, st = eatStage(t);
      mirror(flip, function () {
        if (!back) {
          diningChair(.55, .45); chairBackFar(.55, .45);
          var sp = up(iso(1.0, .9), 13), f = figure(who, o, false, { legs: 'none', arms: eatFront(null, bite), after: chew(null, t, who) });
          place(c, f, sp[0], sp[1] + f.F.fy + f.F.fh - f.F.ly - 1);
          tableLegs(.95, 1.35); tableTop(.95, 1.35);
          plate(up(iso(1.3, 1.55), 20), st, st === 2); cup(up(iso(2.0, 1.6), 20));
          if (!flip) bar(sp[0], sp[1] - f.F.ly - 2 + 2, ((t % 24) + 1) / 24);
        } else {
          tableLegs(.5, .5); tableTop(.5, .5);
          plate(up(iso(1.55, 1.25), 20), st, st === 2); cup(up(iso(1.0, 1.0), 20));
          diningChair(1.45, 1.15);
          var sp2 = up(iso(1.9, 1.6), 13), f2 = figure(who, o, true, { legs: 'none', hy: bite ? 1 : 0, arms: eatBack(bite) });
          var o2 = place(c, f2, sp2[0], sp2[1] + f2.F.fy + f2.F.fh - f2.F.ly - 1);
          chairBackNear(1.45, 1.15);
          if (!flip) bar(sp2[0], o2[1], ((t % 24) + 1) / 24);
        }
      });
    };
  }
  function petCell(back, flip, who, catWho, treat, o) {
    return function (t) {
      cellRoom(3.4, 46); rug(.6, .6, 2.2, 2.2);
      var k = t % 4, stroke = k >= 2, tk = t % 8;
      mirror(flip, function () {
        var me = iso(1.25, 1.75), F = FRAME[who];
        var cp = back ? [me[0] + 17, me[1] - 3] : [me[0] + 17, me[1] + 2];
        var happy = treat ? tk >= 4 : stroke, lean = treat ? (tk >= 2 && tk < 6 ? -1 : 0) : (stroke ? -1 : 0);
        var catTop = (catWho === 'ralph' ? 22 : 20);
        function arm(F2, so, w) {
          // hand target, in her sprite's pixels (the figure is drawn KNEEL px lower; these are measured from the floor)
          var floorRow = F2.fy + F2.fh, cxr = cp[0] - me[0] + F2.hx, cyr = cp[1] - me[1] + floorRow - KNEEL;
          var tx, ty;
          if (!treat) { tx = cxr - 5 + (stroke ? 2 : 0); ty = cyr - catTop + 2 + (stroke ? 1 : 0); }
          else { tx = cxr - 6; ty = cyr - catTop + 10; }
          reach(F2.ra + 1, F2.ay + 1, tx, ty, so, false, w);
          if (treat && tk < 2) { R(tx + 2, ty - 1, 3, 2, C.o); R(tx + 2, ty - 1, 2, 1, '#d9a066'); R(tx + 4, ty - 1, 1, 1, '#b07a48'); }
          if (!back) { R(F2.la, F2.ay, 2, F2.ah - 3, C.o); R(F2.la, F2.ay, 1, F2.ah - 4, so.sl && so.longS ? so.sl.p[1] : C.sk[1]); if (so.sl && !so.longS) R(F2.la, F2.ay, 1, 3, so.sl.p[0]); R(F2.la, F2.hand - 3, 2, 2, C.sk[1]); }
          else { R(F2.la, F2.ay, 2, F2.ah - 3, C.o); R(F2.la, F2.ay, 1, F2.ah - 4, so.sl && so.longS ? so.sl.p[1] : C.sk[1]); if (so.sl && !so.longS) R(F2.la, F2.ay, 1, 3, so.sl.p[0]); }
        }
        var f = figure(who, o || OUT.s1, back, { up: KNEEL, legs: 'kneel', eyes: back ? null : 'happy', arms: arm });
        if (back) { cat(catWho, cp[0], cp[1], { happy: happy, lean: lean, lick: treat && tk >= 4 && tk < 6 }); purrIf(); place(c, f, me[0], me[1]); }
        else { cat(catWho, cp[0], cp[1], { happy: happy, lean: lean, lick: treat && tk >= 4 && tk < 6 }); purrIf(); place(c, f, me[0], me[1]); }
        function purrIf() { if (!treat && stroke) purr(cp[0] + 9, cp[1] - catTop + 6, t); }
        if (!flip) bar(me[0], me[1] - FRAME[who].fy - FRAME[who].fh + KNEEL - 1, ((t % 24) + 1) / 24);
      });
    };
  }

  var CELLS = [
    // row 1: hug
    ['HUG · A', 'Sarah faces you', hugCell('A', false, false)], ['HUG · A FLIPPED', '', hugCell('A', false, true)],
    ['HUG · B', 'Keegan faces you', hugCell('B', false, false)], ['HUG · B FLIPPED', '', hugCell('B', false, true)],
    // row 2: kiss
    ['KISS · A', 'Lean in, kiss, foot pops', hugCell('A', true, false)], ['KISS · A FLIPPED', '', hugCell('A', true, true)],
    ['KISS · B', 'Her foot pops, sole up', hugCell('B', true, false)], ['KISS · B FLIPPED', '', hugCell('B', true, true)],
    // row 3: eat
    ['EAT · FRONT', 'Fork to mouth; plate empties', eatCell(false, false, 'sarah', OUT.s1)], ['EAT · FRONT FLIPPED', '', eatCell(false, true, 'sarah', OUT.s1)],
    ['EAT · BACK', 'Elbow lifts, head dips', eatCell(true, false, 'sarah', OUT.s1)], ['EAT · BACK FLIPPED', '', eatCell(true, true, 'sarah', OUT.s1)],
    // row 4: pet
    ['PET · FRONT', 'Kneel; strokes Louie', petCell(false, false, 'sarah', 'louie', false)], ['PET · FRONT FLIPPED', '', petCell(false, true, 'sarah', 'louie', false)],
    ['PET · BACK', 'Same, with Ralph', petCell(true, false, 'sarah', 'ralph', false)], ['PET · BACK FLIPPED', '', petCell(true, true, 'sarah', 'ralph', false)],
    // row 5: treat
    ['TREAT · FRONT', 'Treat held out to Ralph', petCell(false, false, 'sarah', 'ralph', true)], ['TREAT · FRONT FLIPPED', '', petCell(false, true, 'sarah', 'ralph', true)],
    ['TREAT · BACK', 'Same, with Louie', petCell(true, false, 'sarah', 'louie', true)], ['TREAT · BACK FLIPPED', '', petCell(true, true, 'sarah', 'louie', true)],
    // row 6: other clothes, and the parts map
    ['ANY OUTFIT', 'Hoodie, skirt, long curls; he is bald', hugCell('A', false, false, OUT.s2, OUT.k2)], ['ANY OUTFIT', 'Coat, cap, pony; his crop and cap', hugCell('B', true, false, OUT.s3, OUT.k3)],
    ['ANY OUTFIT', 'Slip dress, bare feet, bob', petCell(false, false, 'sarah', 'louie', false, OUT.s4)], ['ANY OUTFIT', 'Keegan eats too: same pose', eatCell(false, false, 'keegan', OUT.k3)],
    ['PARTS MAP', 'Top, bottoms, shoes, cap', hugCell('A', false, false, OUT.pS, OUT.pK)], ['PARTS MAP', 'Kneel: knees take the bottoms', petCell(false, false, 'sarah', 'louie', false, OUT.pS)],
    ['ANY OUTFIT', 'Flannel and skirt, kneeling', petCell(true, false, 'sarah', 'ralph', true, OUT.s5)], ['PARTS MAP', 'Eating, from behind', eatCell(true, false, 'sarah', OUT.pS)]
  ];
  var CW = 112, CH = 100;
  window.POSE_CELLS = CELLS.map(function (k) { return [k[0], k[1], CW, CH]; });
  window.drawPoseCell = function (ctx2, i, t) { c = ctx2; c.imageSmoothingEnabled = false; c.fillStyle = '#2a1b24'; c.fillRect(0, 0, CW, CH); CELLS[i][2](t || 0); };

  // shared with later action-pose sheets (action-poses-v2 and on): the same people, parts and scene helpers
  window.POSE_KIT = { C: C, OUT: OUT, FRAME: FRAME, KNEEL: KNEEL, OX0: OX0, OY0: OY0, figure: figure, place: place, reach: reach, limb: limb, hand: hand, line8: line8,
    at: at, R: function (x, y, w, h, col) { R(x, y, w, h, col); }, E: function (a, b, d, e, f) { E(a, b, d, e, f); }, eyes: eyes, cat: function () { return cat.apply(null, arguments); }, heart: heart, bar: bar,
    iso: iso, up: up, poly: poly, P: P, line: line, box: box, shadow: shadow, eShadow: eShadow, room: room, rug: rug, clipTo: clipTo, mirror: mirror,
    use: function (ctx2, ox, oy) { c = ctx2; if (ox != null) { OX = ox; OY = oy; } }, get: function () { return { c: c, OX: OX, OY: OY }; },
    WOOD: WOOD, DARK: DARK, ROSE: ROSE, INK: INK, cellRoom: cellRoom, worn: worn };

  // ---------- a kitchen at game size: Keegan eating, Sarah petting Louie, then a hug ----------
  window.drawPoseScene = function (ctx2, W, H, t) {
    c = ctx2; c.imageSmoothingEnabled = false; c.fillStyle = '#22171f'; c.fillRect(0, 0, W, H);
    OX = W / 2; OY = 62; room(5.2, 60, true);
    // a window on the back wall
    var w1 = up(iso(1.4, 0), 22), w2 = up(iso(3.0, 0), 22), w3 = up(iso(3.0, 0), 50), w4 = up(iso(1.4, 0), 50);
    poly([w1, w2, w3, w4], '#a9d2e6', INK); line(up(iso(2.2, 0), 22), up(iso(2.2, 0), 50), '#fff1e2', 2);
    rug(2.6, 2.4, 2.2, 2.2);
    // Keegan at the table, facing the room
    diningChair(.55, 1.25); chairBackFar(.55, 1.25);
    var bite = (t % 4) < 2, sp = up(iso(1.0, 1.7), 13), fk = figure('keegan', OUT.k1, false, { legs: 'none', arms: eatFront(null, bite), after: chew(null, t, 'keegan') });
    place(c, fk, sp[0], sp[1] + fk.F.fy + fk.F.fh - fk.F.ly - 1);
    tableLegs(.95, 2.15); tableTop(.95, 2.15); plate(up(iso(1.3, 2.35), 20), eatStage(t), eatStage(t) === 2); cup(up(iso(2.0, 2.4), 20));
    bar(sp[0], sp[1] - fk.F.ly, ((t % 24) + 1) / 24);
    // Sarah kneeling by Louie on the rug
    var me = iso(3.9, 2.9), cp = [me[0] + 17, me[1] + 2], stroke = (t % 4) >= 2;
    var fs = figure('sarah', OUT.s1, false, { up: KNEEL, legs: 'kneel', eyes: 'happy', arms: function (F2, so, w) {
      var floorRow = F2.fy + F2.fh, tx = cp[0] - me[0] + F2.hx - 5 + (stroke ? 2 : 0), ty = cp[1] - me[1] + floorRow - KNEEL - 20 + 2 + (stroke ? 1 : 0);
      reach(F2.ra + 1, F2.ay + 1, tx, ty, so, false, w);
      R(F2.la, F2.ay, 2, F2.ah - 3, C.o); R(F2.la, F2.ay, 1, F2.ah - 4, C.sk[1]); R(F2.la, F2.ay, 1, 3, so.sl.p[0]); R(F2.la, F2.hand - 3, 2, 2, C.sk[1]);
    } });
    cat('louie', cp[0], cp[1], { happy: stroke, lean: stroke ? -1 : 0 }); if (stroke) purr(cp[0] + 9, cp[1] - 14, t);
    place(c, fs, me[0], me[1]);
    bar(me[0], me[1] - 38 + KNEEL - 1, ((t % 24) + 1) / 24);
    // Ralph dozing by the door
    cat('ralph', iso(1.2, 4.0)[0], iso(1.2, 4.0)[1], { happy: true });
  };
})();
