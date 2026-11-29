// Sarah's Sim: sitting v1 (Nov 29, 2026). All art drawn in code, at game pixels (1 px = 1 game pixel), shown scaled.
// Keegan and Sarah are drawn exactly as on the approved people sheet (mockups/people-v1) down to the hips; only the legs
// and, from behind, the back and arms are new. Light from the upper left. Furniture follows furniture-sheet-v1.
// The four poses:
//   front: on a sofa or armchair facing the room. A short lap (thighs coming toward you), two knees, shins straight down,
//          feet flat on the floor side by side, hands resting on the seat beside the lap.
//   back:  at a desk or table, facing it. Back of the head, back of the shirt, elbows out and forearms forward onto the
//          desk (hands hidden), the chair back in front of the lower back, legs hidden under the desk.
//   low:   cross-legged on a floor cushion: knees out wide, shins crossed in front, a shoe tucked at each knee.
//   front at a table: the table top in front hides the lap, only the chest up shows over it.
(function () {
  var C = {
    o: '#3b2430',
    sk: ['#fbdcc6', '#f2c3a6', '#dfa184', '#c27f66'],
    sHair: ['#f0b878', '#d9904f', '#b56a34', '#87471f'],
    kHair: ['#5e4030', '#4a3226', '#38251c', '#271912'],
    beard: ['#8a5c40', '#6b4632', '#503425', '#382419'],
    lip: '#c8707c', blush: '#f2aaa2', gold: '#e7bb4f',
    flannel: ['#3c6a55', '#2f5646', '#234236', '#1a3128'], red: '#b8434a', cream: '#e9e4dc', tee: '#f7f3ec', teeSh: '#dcd5cb',
    denim: ['#b3cbe2', '#91afcc', '#7493b3'], jeans: ['#6a89b0', '#55739a', '#425a7c'],
    shoe: '#f3efe8', shoeSh: '#cfc8bd', sole: '#8a7f75', boot: ['#e2c39c', '#cfa97d', '#b08a5f'],
    nail: '#e46f8b', kNail: '#2a2327'
  };
  var ctx, X, Y, S;
  function R(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(X + x * S, Y + y * S, w * S, h * S); }
  function E(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
  function at(c, x, y, s) { ctx = c; X = x; Y = y; S = s; }
  function cv(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function plaid(x0, y0, w, h) {
    for (var yy = y0; yy < y0 + h; yy++) for (var xx = x0; xx < x0 + w; xx++) {
      var u = ((xx % 8) + 8) % 8, v = ((yy % 8) + 8) % 8, col = C.flannel[1];
      if (u < 2 || v < 2) col = C.flannel[2]; if (u < 2 && v < 2) col = C.flannel[3];
      if (u === 5 || v === 5) col = C.red; if ((xx + 4) % 16 === 0 || (yy + 4) % 16 === 0) col = C.cream;
      ctx.fillStyle = col; ctx.fillRect(X + xx * S, Y + yy * S, S, S);
    }
  }

  // ---------- the approved map sprites (people-v1, unchanged) ----------
  function sarahSprite(c, x, y) {
    at(c, x, y, 1);
    E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]);
    E(9, 10, 8, 8, C.o); E(9, 10, 7, 7, C.sHair[2]); E(7, 8, 5, 4, C.sHair[1]);
    [[2, 15], [5, 17], [13, 17], [16, 15]].forEach(function (p, k) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); });
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, C.sk[1]); E(8, 10, 3, 3, C.sk[0]);
    R(4, 5, 11, 3, C.sHair[2]); R(5, 5, 4, 1, C.sHair[1]); R(9, 5, 1, 2, C.sk[1]); R(3, 7, 2, 7, C.sHair[2]); R(14, 7, 2, 7, C.sHair[3]);
    R(6, 10, 2, 2, C.o); R(11, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(11, 10, 1, 1, '#fff');
    R(5, 13, 1, 1, C.blush); R(13, 13, 1, 1, C.blush); R(8, 14, 3, 1, C.lip); R(4, 14, 1, 2, C.gold); R(14, 14, 1, 2, C.gold);
    R(3, 17, 13, 11, C.o); R(4, 17, 11, 10, '#b9505a'); R(4, 17, 5, 9, '#c9636b'); R(8, 17, 3, 6, '#f3ead8');
    R(5, 20, 2, 2, '#e7a9c4'); R(12, 19, 2, 2, '#c8a6d8'); R(11, 24, 2, 2, '#f0b3c4'); R(5, 24, 1, 1, '#e8b85a');
    R(2, 18, 2, 9, C.o); R(2, 18, 1, 8, '#c9636b'); R(15, 18, 2, 9, C.o); R(16, 18, 1, 8, '#9e4049');
    R(2, 26, 2, 2, C.sk[1]); R(15, 26, 2, 2, C.sk[2]); R(2, 27, 1, 1, C.nail);
    R(4, 27, 11, 8, C.o); R(5, 27, 4, 7, C.jeans[0]); R(10, 27, 4, 7, C.jeans[1]); R(9, 28, 1, 6, C.jeans[2]);
    R(4, 34, 5, 4, C.o); R(5, 34, 3, 3, C.boot[0]); R(5, 37, 4, 1, C.boot[2]); R(10, 34, 5, 4, C.o); R(10, 34, 3, 3, C.boot[1]); R(10, 37, 4, 1, C.boot[2]);
  }
  function keeganSprite(c, x, y) {
    at(c, x, y, 1);
    E(10, 10, 8, 9, C.o); E(10, 10, 7, 8, C.kHair[1]); R(6, 3, 5, 1, C.kHair[0]);
    E(10, 12, 7, 7, C.sk[1]); E(8, 11, 4, 4, C.sk[0]); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]);
    R(4, 5, 12, 1, C.kHair[1]); R(4, 6, 3, 1, C.kHair[1]); R(13, 6, 3, 1, C.kHair[1]); R(3, 7, 2, 2, C.kHair[2]); R(15, 7, 2, 2, C.kHair[2]);
    R(6, 10, 2, 2, C.o); R(12, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(12, 10, 1, 1, '#fff');
    R(3, 12, 14, 6, C.o); R(4, 18, 12, 1, C.o); R(4, 12, 12, 6, C.beard[1]); R(4, 12, 4, 3, C.beard[0]); R(12, 15, 3, 3, C.beard[2]);
    R(8, 15, 4, 1, '#b86a62'); R(10, 13, 1, 1, C.sk[2]);
    R(2, 19, 16, 13, C.o);
    c.save(); c.beginPath(); c.rect(x + 3, y + 19, 14, 12); c.clip(); plaid(0, 19, 20, 13); c.restore();
    R(8, 19, 4, 11, C.tee); R(11, 20, 1, 10, C.teeSh); R(7, 19, 1, 11, C.flannel[3]); R(12, 19, 1, 11, C.flannel[3]);
    R(0, 20, 2, 10, C.o); R(0, 20, 1, 9, C.flannel[1]); R(18, 20, 2, 10, C.o); R(19, 20, 1, 9, C.flannel[2]);
    R(0, 29, 2, 2, C.sk[1]); R(18, 29, 2, 2, C.sk[2]); R(18, 30, 1, 1, C.kNail);
    R(4, 31, 12, 5, C.o); R(5, 31, 5, 4, C.denim[0]); R(10, 31, 5, 4, C.denim[1]); R(10, 32, 1, 3, C.denim[2]);
    R(5, 36, 4, 3, C.sk[1]); R(11, 36, 4, 3, C.sk[2]);
    R(4, 38, 6, 4, C.o); R(5, 38, 4, 2, C.shoe); R(5, 41, 5, 1, C.sole); R(10, 38, 6, 4, C.o); R(11, 38, 4, 2, C.shoeSh); R(10, 41, 5, 1, C.sole);
  }
  // per person, in the standing canvas (sprite drawn 1 right, 2 down): where the lap starts, the shin and feet rows
  var BODY = {
    keegan: { W: 22, H: 44, hip: 33, x0: 5, x1: 17, mid: 11, pants: C.denim, bare: true, feet: 40, shin: 39 },
    sarah: { W: 20, H: 40, hip: 29, x0: 5, x1: 16, mid: 10, pants: C.jeans, bare: false, feet: 36, shin: 34 }
  };
  function standing(who) { var b = BODY[who], k = cv(b.W, b.H), c = k.getContext('2d'); (who === 'sarah' ? sarahSprite : keeganSprite)(c, 1, 2); return k; }

  // ---------- FRONT: facing the room on a sofa or chair. drop = rows from the hips to the floor ----------
  function frontSit(who, drop) {
    var b = BODY[who], st = standing(who), P = b.pants, feetH = b.H - b.feet;
    var k = cv(b.W, b.hip + drop), c = k.getContext('2d');
    c.drawImage(st, 0, 0, b.W, b.hip, 0, 0, b.W, b.hip);            // head and body down to the hips, as drawn
    at(c, 0, 0, 1);
    var h = b.hip, L = b.x0, Rr = b.x1, m = b.mid;
    // the lap: thighs coming toward you, so a short band. Their tops face up and catch the light.
    R(L - 1, h - 1, Rr - L + 2, 5, C.o);
    R(L, h - 1, m - L, 3, P[0]); R(m + 1, h - 1, Rr - m - 1, 3, P[1]);
    R(L, h - 1, m - L - 1, 1, b.bare ? '#d2e2f0' : '#8aa6c8'); R(m + 1, h - 1, Rr - m - 2, 1, P[0]);   // light along the thigh tops
    R(m, h, 1, 2, P[2]);                                                    // the crease between the thighs
    R(L, h + 2, m - L, 1, P[1]); R(m + 1, h + 2, Rr - m - 1, 1, P[2]);      // the front of the lap, a step darker
    // knees and shins, straight down to the floor, feet side by side
    var shinTop = h + 4, feetTop = h + drop - feetH, n = feetTop - shinTop;
    for (var i = 0; i < n + 1; i++) c.drawImage(st, 0, b.shin, b.W, 1, 0, shinTop + i, b.W, 1);
    c.drawImage(st, 0, b.feet, b.W, feetH, 0, feetTop, b.W, feetH);
    if (b.bare) { R(5, shinTop, 5, 2, C.o); R(6, shinTop, 3, 1, C.sk[0]); R(11, shinTop, 5, 2, C.o); R(12, shinTop, 3, 1, C.sk[1]); R(6, shinTop + 1, 3, 1, C.sk[1]); R(12, shinTop + 1, 3, 1, C.sk[2]); R(10, shinTop, 1, n, 'rgba(0,0,0,0)'); }
    else { R(6, shinTop, 3, 1, '#8aa6c8'); R(11, shinTop, 3, 1, P[0]); R(9, shinTop, 1, n, C.o); }   // knee highlights
    // arms stay as drawn: hands rest on the seat beside the lap
    return k;
  }

  // ---------- BACK: at a desk or table, facing it ----------
  function backSit(who) {
    var b = BODY[who], k = cv(b.W + 4, b.hip + 3), c = k.getContext('2d');
    at(c, 3, 2, 1);
    if (who === 'keegan') {
      // shoulders and back of the flannel, the collar of the tee showing at the neck
      R(2, 18, 16, 15, C.o);
      c.save(); c.beginPath(); c.rect(5, 21, 14, 13); c.clip(); plaid(0, 19, 20, 14); c.restore();
      R(3, 19, 14, 1, C.flannel[3]); R(7, 18, 6, 1, C.tee);
      R(3, 19, 2, 10, 'rgba(255,255,255,.10)');                              // light on the near shoulder blade
      // elbows out, forearms forward onto the desk, so the sleeves stop short and the hands are hidden
      R(-1, 20, 3, 8, C.o); R(0, 20, 1, 7, C.flannel[1]); R(-1, 27, 3, 1, C.flannel[2]);
      R(18, 20, 3, 8, C.o); R(19, 20, 1, 7, C.flannel[2]); R(18, 27, 3, 1, C.flannel[3]);
      // the back of the head: buzz cut, ears, the neck
      E(10, 10, 8, 9, C.o); E(10, 10, 7, 8, C.kHair[1]); E(8, 7, 4, 3, C.kHair[0]); R(13, 13, 2, 3, C.kHair[2]);
      R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); R(1, 10, 1, 3, C.o); R(18, 10, 1, 3, C.o);
      R(5, 17, 10, 1, C.sk[2]); R(6, 16, 8, 1, C.kHair[2]);
      // the seat of his shorts on the chair
      R(4, 31, 12, 2, C.o); R(5, 31, 10, 1, C.denim[1]); R(10, 31, 5, 1, C.denim[2]);
    } else {
      // the back of her cardigan, with its crochet flowers
      R(3, 17, 13, 11, C.o); R(4, 17, 11, 10, '#b9505a'); R(4, 17, 5, 9, '#c9636b');
      R(6, 21, 2, 2, '#e7a9c4'); R(11, 20, 2, 2, '#c8a6d8'); R(10, 24, 2, 2, '#f0b3c4');
      R(1, 18, 3, 7, C.o); R(2, 18, 1, 6, '#c9636b'); R(1, 24, 3, 1, '#9e4049');
      R(15, 18, 3, 7, C.o); R(16, 18, 1, 6, '#9e4049'); R(15, 24, 3, 1, '#7e3039');
      // the back of her head: curls pinned up in a bun, loose curls at the nape
      E(9, 11, 7, 7, C.o); E(9, 11, 6, 6, C.sHair[2]); E(7, 9, 4, 3, C.sHair[1]);
      [[4, 16], [9, 17], [14, 16]].forEach(function (p, i) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, i === 1 ? C.sHair[2] : C.sHair[1]); });
      E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]); R(7, 5, 5, 1, '#7fa7a0');   // the bun and its sage clip
      R(3, 14, 1, 2, C.gold); R(15, 14, 1, 2, C.gold);
      R(4, 27, 11, 2, C.o); R(5, 27, 9, 1, C.jeans[1]);
    }
    return k;
  }

  // ---------- LOW: cross-legged on a floor cushion ----------
  var LOW = {
    keegan: ['......oooooooooooooooooooo......',
      '....ooaaaaaaaaaaobbbbbbbbboo....',
      '..oosaaaaaaaaaaaobbbbbbbbbbtoo..',
      '.osssssssssssssttttttttttttttto.',
      '.owwwyoootttttttttttttttooyxxxo.',
      '..ooooo..oooooooooooooooo.ooooo.'],
    sarah: ['......oooooooooooooooooo......',
      '....ooaaaaaaaaaoabbbbbbbboo...',
      '..ooaaaaaaaaaaaobbbbbbbbbboo..',
      '.oaaaaaabbbbbbbbbbbbbbbbbbbbo.',
      '.owwwyoocccccccccccccccoyxxxo.',
      '..ooooo.ooooooooooooooo.oooo..']
  };
  function lowSit(who) {
    var b = BODY[who], st = standing(who), map = LOW[who], k = cv(map[0].length, b.hip + map.length - 1), c = k.getContext('2d'), o = (map[0].length - b.W) / 2;
    c.drawImage(st, 0, 0, b.W, b.hip, o, 0, b.W, b.hip);              // head and body down to the hips, as drawn
    var K = who === 'keegan', P = b.pants;
    var col = { o: C.o, a: P[0], b: P[1], c: P[2], s: C.sk[1], t: C.sk[2], w: K ? C.shoe : C.boot[0], x: K ? C.shoeSh : C.boot[1], y: K ? C.sole : C.boot[2] };
    // thighs out to each side, knees low and wide, shins crossed in front, a shoe tucked under each knee
    map.forEach(function (row, j) { for (var i = 0; i < row.length; i++) { var ch = row[i]; if (ch !== '.') { c.fillStyle = col[ch]; c.fillRect(i, b.hip - 1 + j, 1, 1); } } });
    c.fillStyle = K ? '#d2e2f0' : '#8aa6c8'; c.fillRect(7, b.hip, 6, 1);   // light along the near thigh
    return k;
  }

  // ---------- iso furniture (as furniture-sheet-v1) ----------
  var c, TW = 22, TH = 11, OX = 0, OY = 0, INK = 'rgba(59,36,48,.85)';
  function iso(x, y) { return [OX + (x - y) * TW / 2, OY + (x + y) * TH / 2]; }
  function up(p, h) { return [p[0], p[1] - h]; }
  function poly(pts, fill, stroke) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); } }
  function P(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function line(a, b, col, w) { c.strokeStyle = col; c.lineWidth = w || 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 1; }
  function clipTo(pts, fn) { c.save(); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.clip(); fn(); c.restore(); }
  function weave(pts) { clipTo(pts, function () { var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; }); for (var x = Math.floor(Math.min.apply(0, xs)); x < Math.max.apply(0, xs); x += 2) for (var y = Math.floor(Math.min.apply(0, ys)); y < Math.max.apply(0, ys); y += 2) if (((x >> 1) + (y >> 1)) % 2 === 0) P(x, y, 1, 1, 'rgba(0,0,0,.08)'); }); }
  function box(x, y, w, d, h, cols, z, kind, noLine) {
    z = z || 0;
    var A = up(iso(x, y), z), B = up(iso(x + w, y), z), Cc = up(iso(x + w, y + d), z), D = up(iso(x, y + d), z);
    var F = { top: [up(A, h), up(B, h), up(Cc, h), up(D, h)], left: [D, Cc, up(Cc, h), up(D, h)], right: [B, Cc, up(Cc, h), up(B, h)] };
    poly(F.left, cols[1]); poly(F.right, cols[2]); poly(F.top, cols[0]);
    if (kind === 'fab') { weave(F.top); weave(F.left); weave(F.right); }
    if (kind === 'wood') {
      clipTo(F.top, function () { for (var k = .12; k < (w > d ? d : w); k += .16) { if (w > d) line(up(iso(x, y + k), z + h), up(iso(x + w, y + k), z + h), 'rgba(110,60,30,.22)'); else line(up(iso(x + k, y), z + h), up(iso(x + k, y + d), z + h), 'rgba(110,60,30,.22)'); } });
      clipTo(F.left, function () { for (var k2 = 3; k2 < h; k2 += 4) line(up(D, k2), up(Cc, k2 - 1), 'rgba(110,60,30,.18)'); });
    }
    if (!noLine) { poly([up(A, h), up(B, h), B, Cc, D, up(D, h)], null, INK); line([up(D, h)[0], up(D, h)[1] + .5], [up(Cc, h)[0], up(Cc, h)[1] + .5], 'rgba(255,255,255,.4)'); }
    return F;
  }
  function shadow(x, y, w, d) { poly([iso(x + .1, y + .1), iso(x + w + .25, y + .1), iso(x + w + .25, y + d + .25), iso(x + .1, y + d + .25)], 'rgba(90,45,40,.22)'); }
  function eShadow(px, py, rx) { c.fillStyle = 'rgba(90,45,40,.28)'; c.beginPath(); c.ellipse(px, py, rx, rx / 2, 0, 0, 7); c.fill(); }
  var WOOD = ['#dca474', '#b9804f', '#8e5a37'], DARK = ['#9b6a48', '#7a4e33', '#5a3622'], OAK = ['#e8c08e', '#cf9d68', '#a8774a'];
  var SAGE = ['#b5d4ca', '#8fb3a9', '#5d8580'], ROSE = ['#f39bb0', '#e46f8b', '#b44f63'], CREAMW = ['#fff3e6', '#f1dcc8', '#d9bfa6'];
  var MUST = ['#f3d38a', '#e7b75f', '#c78f3e'], NAVY = ['#7d93c4', '#4f6a9e', '#3b507a'], CU = ['#f6ead0', '#e6d3b0', '#c4ab84'];

  function room(n, m, wallH) {
    poly([iso(0, 0), up(iso(0, 0), wallH), up(iso(n, 0), wallH), iso(n, 0)], '#f3d2c4');
    poly([iso(0, 0), up(iso(0, 0), wallH), up(iso(0, m), wallH), iso(0, m)], '#ecc1b2');
    // dots on the paper, a chair rail and a skirting board
    for (var i = .3; i < n - .35; i += .6) for (var z = 10; z < wallH - 4; z += 9) { var q = up(iso(i + ((z / 9) % 2) * .3, 0), z); P(q[0], q[1], 2, 2, 'rgba(228,111,139,.28)'); }
    for (var j = .3; j < m - .35; j += .6) for (var z2 = 10; z2 < wallH - 4; z2 += 9) { var q2 = up(iso(0, j + ((z2 / 9) % 2) * .3), z2); P(q2[0], q2[1], 2, 2, 'rgba(228,111,139,.22)'); }
    line(up(iso(0, m), 4), up(iso(0, 0), 4), '#fff1e2', 2); line(up(iso(0, 0), 4), up(iso(n, 0), 4), '#fff1e2', 2);
    line(iso(0, 0), up(iso(0, 0), wallH), 'rgba(160,90,80,.25)');
    poly([iso(0, 0), iso(n, 0), iso(n, m), iso(0, m)], '#d39a66');
    for (var k = 1; k < m * 2; k++) line(iso(0, k / 2), iso(n, k / 2), 'rgba(147,96,60,.45)');
    for (var g = 0; g < 30; g++) { var p = iso((g * 1.37) % n, (g * .71) % m); P(p[0], p[1], 2, 1, 'rgba(255,225,180,.25)'); }
    var e1 = iso(0, m), e2 = iso(n, m), e3 = iso(n, 0); poly([e1, e2, up(e2, -3), up(e1, -3)], '#a8774a'); poly([e2, e3, up(e3, -3), up(e2, -3)], '#8e5a37');
  }
  function rug(x, y, w, d) {
    var A = iso(x, y), B = iso(x + w, y), Cc = iso(x + w, y + d), D = iso(x, y + d);
    poly([A, B, Cc, D], '#e7a9a0'); poly([iso(x + .15, y + .15), iso(x + w - .15, y + .15), iso(x + w - .15, y + d - .15), iso(x + .15, y + d - .15)], '#f6d8cc');
    poly([iso(x + .3, y + .3), iso(x + w - .3, y + .3), iso(x + w - .3, y + d - .3), iso(x + .3, y + d - .3)], '#c9636b');
    poly([iso(x + .45, y + .45), iso(x + w - .45, y + .45), iso(x + w - .45, y + d - .45), iso(x + .45, y + d - .45)], '#f6d8cc');
  }
  // armchair: back on the far side (low y), seat opens toward the front-left. Split so a person can sit between its parts.
  function armchairBack(x, y, w) {
    var d = 1.2, aw = .26, AH = 18;
    shadow(x, y, w, d);
    [[.1, .1], [w - .2, .1], [.1, d - .2], [w - .2, d - .2]].forEach(function (l) { box(x + l[0], y + l[1], .1, .1, 4, DARK, 0, null, true); });
    box(x, y, w, d, 8, SAGE, 4, 'fab');
    box(x, y, w, .32, 24, SAGE, 4, 'fab');
    var b1 = up(iso(x + .03, y + .16), 29), b2 = up(iso(x + w - .03, y + .16), 29); line(b1, b2, SAGE[0], 3); line([b1[0], b1[1] - 1], [b2[0], b2[1] - 1], '#e0efe9');
    arm(x, y, aw, d, AH);
    box(x + aw, y + .32, w - 2 * aw, .22, 12, CU, 12, 'fab');
    box(x + aw, y + .32, w - 2 * aw, d - .32, 5, CU, 12, 'fab');
    line(up(iso(x + aw, y + d), 14), up(iso(x + w - aw, y + d), 14), '#fffaf0');
    var p1 = up(iso(x + aw, y + d), 4), p2 = up(iso(x + w - aw, y + d), 4);
    poly([p1, p2, up(p2, 8), up(p1, 8)], SAGE[1], INK); weave([p1, p2, up(p2, 8), up(p1, 8)]);
    line([p1[0], p1[1] - 1], [p2[0], p2[1] - 1], '#e0efe9');
  }
  function arm(ax, y, aw, d, AH) {
    box(ax, y + .02, aw, d - .02, AH, SAGE, 4, 'fab');
    var r1 = up(iso(ax + aw / 2, y + .04), AH + 5), r2 = up(iso(ax + aw / 2, y + d), AH + 5); line(r1, r2, SAGE[0], 3); line([r1[0], r1[1] - 1], [r2[0], r2[1] - 1], '#e0efe9');
    var fr = up(iso(ax + aw / 2, y + d), AH + 1);
    c.fillStyle = SAGE[1]; c.beginPath(); c.ellipse(fr[0], fr[1], 3, 3.5, 0, 0, 7); c.fill(); c.strokeStyle = INK; c.stroke();
    c.strokeStyle = '#e0efe9'; c.beginPath(); c.ellipse(fr[0], fr[1], 1.6, 2, 0, 0, 7); c.stroke();
  }
  function armchairFront(x, y, w) { arm(x + w - .26, y, .26, 1.2, 18); }
  // desk against the back wall, open toward the front-left, with a monitor facing the room
  function desk(x, y, t, glow) {
    shadow(x + .05, y + .1, 1.9, .85);
    box(x + 1.3, y + .15, .6, .75, 19, CREAMW, 0, 'wood');
    [5, 11, 16].forEach(function (h) { line(up(iso(x + 1.3, y + .9), h), up(iso(x + 1.9, y + .9), h), 'rgba(59,36,48,.35)'); var k = up(iso(x + 1.6, y + .9), h - 3); P(k[0], k[1], 2, 1, '#e7bb4f'); });
    box(x + .1, y + .15, .08, .75, 19, OAK, 0, 'wood');
    box(x + .05, y + .1, 1.9, .85, 3, OAK, 19, 'wood');
    // monitor
    var m = up(iso(x + .85, y + .35), 22);
    P(m[0] - 1, m[1] - 3, 3, 4, '#3b3236'); P(m[0] - 5, m[1] - 1, 10, 2, '#3b3236');
    P(m[0] - 9, m[1] - 15, 18, 12, '#3b3236'); P(m[0] - 8, m[1] - 14, 16, 10, glow ? '#8fd0ff' : '#7d93c4');
    if (glow) { P(m[0] - 7, m[1] - 13, 6, 3, '#d6f0ff'); P(m[0] - 7, m[1] - 8, 14, 3, '#5fa36a'); P(m[0] + 2 - (t % 4), m[1] - 10, 2, 2, '#e46f8b'); }
    // a mug and a book stack
    var g = up(iso(x + 1.55, y + .45), 22); P(g[0] - 2, g[1] - 5, 4, 5, INK); P(g[0] - 1, g[1] - 5, 3, 4, '#7fa7a0'); P(g[0] + 2, g[1] - 4, 1, 2, '#5d8580');
    var s = t % 4; P(g[0], g[1] - 8 - s, 1, 2, 'rgba(255,255,255,.6)');
    var bk = up(iso(x + .25, y + .45), 22); P(bk[0] - 5, bk[1] - 2, 9, 3, INK); P(bk[0] - 4, bk[1] - 2, 7, 2, '#e46f8b'); P(bk[0] - 4, bk[1] - 4, 7, 2, '#f3d38a');
    return m;
  }
  // desk chair, turned to face the desk: its back on the near side, toward the room
  function deskChairSeat(x, y, col) {
    var b = iso(x + .5, y + .5); eShadow(b[0], b[1], 8);
    P(b[0] - 7, b[1] - 1, 14, 2, '#3b3236'); P(b[0] - 8, b[1], 2, 2, '#2f2228'); P(b[0] + 6, b[1], 2, 2, '#2f2228'); P(b[0] - 1, b[1] + 2, 2, 2, '#2f2228');
    P(b[0] - 1, b[1] - 12, 2, 11, '#5a5056');
    box(x + .22, y + .22, .56, .52, 4, col, 11, 'fab');
  }
  function deskChairBack(x, y, col) {
    P(iso(x + .5, y + .8)[0] - 1, iso(x + .5, y + .8)[1] - 16, 2, 4, '#5a5056');
    box(x + .24, y + .74, .52, .1, 9, col, 17, 'fab');
  }
  function floorCushion(x, y, col) {
    shadow(x, y, .9, .9);
    var F = box(x, y, .9, .9, 5, col, 0, 'fab');
    var t = up(iso(x + .45, y + .45), 5); P(t[0], t[1], 2, 1, col[2]);
    return F;
  }
  function diningTable(x, y) {
    shadow(x, y, 1.6, 1);
    [[.08, .08], [1.42, .08], [.08, .82], [1.42, .82]].forEach(function (l) { box(x + l[0], y + l[1], .1, .1, 17, DARK, 0, null, true); });
    box(x, y, 1.6, 1, 3, WOOD, 17, 'wood');
    var pl = up(iso(x + .45, y + .3), 20); c.fillStyle = INK; c.beginPath(); c.ellipse(pl[0], pl[1], 6, 3, 0, 0, 7); c.fill(); c.fillStyle = '#fff6ea'; c.beginPath(); c.ellipse(pl[0], pl[1], 5, 2, 0, 0, 7); c.fill(); P(pl[0] - 2, pl[1] - 1, 3, 2, '#e7b75f'); P(pl[0] + 1, pl[1], 2, 1, '#7fa7a0');
    var v = up(iso(x + 1.2, y + .55), 20); P(v[0] - 2, v[1] - 6, 4, 6, INK); P(v[0] - 1, v[1] - 6, 2, 5, '#fff1e2'); P(v[0] - 3, v[1] - 10, 3, 3, '#e46f8b'); P(v[0], v[1] - 11, 3, 3, '#f3d38a');
  }
  function diningChair(x, y, backNear) { // a spindle chair; backNear: its back toward the room
    box(x + .1, y + .1, .06, .06, 11, DARK, 0, null, true); box(x + .74, y + .1, .06, .06, 11, DARK, 0, null, true);
    box(x + .1, y + .74, .06, .06, 11, DARK, 0, null, true); box(x + .74, y + .74, .06, .06, 11, DARK, 0, null, true);
    box(x + .08, y + .08, .74, .74, 2, WOOD, 11, 'wood');
  }
  function diningChairBack(x, y) { box(x + .1, y + .02, .7, .08, 14, WOOD, 13, 'wood'); }
  // Louie, from louie-v1
  function louie(px, py) {
    var rows = window.LOUIE_SIT, pal = window.LOUIE_PAL; if (!rows) return; var w = rows[0].length;
    eShadow(px, py, 7);
    for (var j = 0; j < rows.length; j++) for (var i = 0; i < w; i++) { var ch = rows[j][i]; if (ch !== '.' && pal[ch]) P(px - Math.floor(w / 2) + i, py - rows.length + 1 + j, 1, 1, pal[ch]); }
  }
  function person(img, px, py) { c.drawImage(img, Math.round(px - img.width / 2), Math.round(py)); }
  // the person's spot: a tile point at seat height z; the image's hip row lands on it (sink = how far they settle in)
  function seatFront(who, x, y, z, sink) {
    var p = up(iso(x, y), z), b = BODY[who], drop = who === 'sarah' ? 11 : 12, img = frontSit(who, drop);
    person(img, p[0], p[1] - b.hip + sink);
  }
  function seatBack(who, x, y, z) { var p = up(iso(x, y), z), b = BODY[who], img = backSit(who); person(img, p[0], p[1] - b.hip - 2 + 1); }
  function seatLow(who, x, y, z) { var p = up(iso(x, y), z), b = BODY[who], img = lowSit(who); person(img, p[0], p[1] - b.hip + 1); }

  // ---------- cells (drawn at 1x, shown scaled) ----------
  var CELLS = [
    ['FRONT, ON A CHAIR', 'Keegan facing the room', 96, 92, function (t) {
      OX = 48; OY = 58; room(2.6, 2.4, 50); armchairBack(.3, .25, 2.0); armchairFront(.3, .25, 2.0); seatFront('keegan', 1.3, 1.0, 16, 2);
    }],
    ['FRONT, ON A CHAIR', 'Sarah, same pose', 96, 92, function (t) {
      OX = 48; OY = 58; room(2.6, 2.4, 50); armchairBack(.3, .25, 2.0); armchairFront(.3, .25, 2.0); seatFront('sarah', 1.3, 1.0, 16, 2);
    }],
    ['BACK, AT A DESK', 'Faces the desk; chair back in front', 104, 92, function (t) {
      OX = 50; OY = 58; room(2.8, 2.4, 56); desk(.3, .05, t, true); deskChairSeat(.7, .8, NAVY); seatBack('keegan', 1.2, 1.22, 15); deskChairBack(.7, .8, NAVY);
    }],
    ['LOW, FLOOR CUSHION', 'Cross-legged, knees out', 96, 92, function (t) {
      OX = 48; OY = 58; room(2.4, 2.4, 44); rug(.2, .3, 2, 1.9); floorCushion(.6, .6, ROSE); seatLow('sarah', 1.05, 1.05, 5); louie(iso(.35, 2.05)[0], iso(.35, 2.05)[1]);
    }],
    ['FRONT, AT A TABLE', 'Table in front hides the lap', 96, 92, function (t) {
      OX = 48; OY = 58; room(3, 2.6, 52); diningChair(.75, .1); diningChairBack(.75, .1); seatFront('sarah', 1.2, .55, 13, 1); diningTable(1.15, .95);
    }]
  ];
  window.SIT_CELLS = CELLS.map(function (k) { return [k[0], k[1], k[2], k[3]]; });
  window.drawSitCell = function (ctx2, i, t) { c = ctx2; c.imageSmoothingEnabled = false; c.fillStyle = '#2a1b24'; c.fillRect(0, 0, CELLS[i][2], CELLS[i][3]); CELLS[i][4](t || 0); };

  // ---------- the study, at game scale ----------
  window.drawSitScene = function (ctx2, W, H, t) {
    c = ctx2; c.imageSmoothingEnabled = false; c.fillStyle = '#22171f'; c.fillRect(0, 0, W, H);
    OX = W / 2 + 4; OY = 46; room(5, 4.4, 62);
    // window on the left wall
    var w1 = up(iso(0, 1.2), 22), w2 = up(iso(0, 2.6), 22), w3 = up(iso(0, 2.6), 50), w4 = up(iso(0, 1.2), 50);
    poly([w1, w2, w3, w4], '#a9d2e6', INK); poly([up(w1, -1), up(w2, -1), up(w2, 3), up(w1, 3)], '#fff1e2'); line(up(iso(0, 1.9), 22), up(iso(0, 1.9), 50), '#fff1e2', 2);
    rug(1.0, 1.6, 3.2, 2.3);
    // back to front: desk, Keegan in the desk chair, the floor lamp, Sarah's armchair, Louie
    desk(1.6, .05, t, true);
    deskChairSeat(2.0, .8, NAVY); seatBack('keegan', 2.5, 1.22, 15); deskChairBack(2.0, .8, NAVY);
    // floor lamp in the corner
    var L = iso(.45, .45); eShadow(L[0], L[1], 5); P(L[0] - 3, L[1] - 1, 6, 2, '#3b3236'); P(L[0] - 1, L[1] - 44, 2, 44, '#3b3236');
    var flick = (t % 7) === 0 ? .12 : .2; c.fillStyle = 'rgba(255,214,140,' + flick + ')'; c.beginPath(); c.arc(L[0], L[1] - 44, 22, 0, 7); c.fill();
    poly([[L[0] - 7, L[1] - 42], [L[0] + 7, L[1] - 42], [L[0] + 4, L[1] - 52], [L[0] - 4, L[1] - 52]], MUST[0], INK);
    // armchair turned to face the room, against the left wall
    armchairBack(.2, 2.0, 2.0); armchairFront(.2, 2.0, 2.0); seatFront('sarah', 1.2, 2.75, 16, 2);
    floorCushion(3.4, 3.2, ROSE);
    var lp = iso(3.85, 3.65); louie(lp[0], lp[1] - 4);
  };
})();
