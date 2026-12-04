// Life After: the inside of every building, and the hideout's builds and attack marks (spec 004; mockups 11 and 12).
// LA.interior(S, place, phase) replaces LA.insideMap for every building (Keegan's brief for part D): back walls face on
// with paper, a rail and trim; inside walls as solid caps from above; floors by the floor code (and by room in homes);
// furniture with a lit top, a shaded front and a hard shadow; windows with the sky of the hour ('day', 'dusk', 'night').
// Homes and motel rooms get the finished furniture from mockup 11; shops, the school and the church keep their own
// furniture from assets/town-art.js (LA.inFurn).
//   LA.windows(place)      the windows in the top wall: [{i, wx}] in pixels, the same for the art and the rules
//   LA.hb                  the builds and the attack art: boards, covers, alarms, bench, crate, stove, bed, radio, traps,
//                          a door board, a broken window board with faces, the yard, count badges, health tags, red corners
(function () {
  var T = 16, P = LA.P, R = LA.R, px = LA.px, mk = LA.mk;
  var WOOD = ['#9a7448', '#84603a', '#6a4a2e', '#4e3622'], IRON = ['#5e605c', '#464844', '#34362f', '#22241f'], NAIL = '#d8dcd4';
  var THREAT = '#e0503a';
  function hsh(x, y, k) { return LA.hsh(x, y, k); }

  // ---------------- windows (the same rule as part B's inside maps) ----------------
  LA.windows = function (pl) {
    var ins = pl.inside, h0 = hsh(pl.door.x, pl.door.y, 11), out = [], n = Math.max(1, Math.floor(ins.W / 6));
    for (var i = 0; i < n; i++) { var wx = (2 + i * 6 + (h0 >> i) % 3) * T + 2; if (wx <= (ins.W - 2) * T) out.push({ i: i, wx: wx }); }
    return out;
  };

  // ---------------- the inside, finished (mockup 11) ----------------
  var IN = {
    plank: ['#b08a60', '#9a7650', '#82623f', '#634a30'], lino: ['#e0d8b8', '#c8c09e', '#a8b494', '#8a9878'],
    carpetA: ['#7e8e8c', '#6e7e7c', '#5e6c6a', '#4a5654'], carpetB: ['#9a7e86', '#866c74', '#725a62', '#5a4650'],
    tile: ['#e4e4dc', '#cfd0c8', '#b4b8b0', '#8e928a'], cap: ['#b8b0a0', '#a09888', '#847c6e', '#4a463e'],
    paper: { kitchen: ['#d8cca0', '#c4b88c', '#a89c74', '#7e745a'], living: ['#a8b094', '#949c80', '#7a826a', '#5c6450'],
      bedroom: ['#b4a4b0', '#9e8e9a', '#847480', '#625662'], bath: ['#a8c0c4', '#94acb0', '#7a9296', '#5c7074'],
      plain: ['#b8bcb4', '#a0a49c', '#86887e', '#686a62'], church: ['#e0dcd0', '#c8c4b8', '#a8a49a', '#86847a'], school: ['#8a9aa0', '#76868c', '#5e6e74', '#4a585e'] },
    white: ['#f0ece2', '#d8d4c8', '#b4b0a4', '#86847a'], wood: ['#a87c50', '#8e663e', '#724f30', '#523822'],
    dark: ['#5a4a3e', '#463a30', '#342a22', '#221a14'], fab: ['#7e9070', '#6a7c5e', '#56664c', '#3e4a38']
  };
  function rect3(g, x, y, w, h, r, front) { R(g, r[0], x, y, w, h - front); R(g, r[1], x, y + h - front, w, front); R(g, r[2], x, y + h - front, w, 1); R(g, r[3], x + w - 1, y, 1, h); R(g, r[3], x, y + h - 1, w, 1); R(g, 'rgba(255,255,255,.18)', x, y, w, 1); }
  function dropShadow(g, x, y, w, h) { R(g, 'rgba(20,14,10,.28)', x + 2, y + 2, w, h); }
  function homeish(pl) { return pl.kind === 'home' || pl.kind === 'motel'; }
  function typeOf(t) { return t === 'kitchen' ? 'kitchen' : t === 'bath' ? 'bath' : t === 'living' ? 'living' : t === 'bedroom' || t === 'room' ? 'bedroom' : 'plain'; }
  function sky(g, wx, phase) {
    var c = phase === 'night' ? ['#141a2a', '#1a2234', '#202a3c'] : phase === 'dusk' ? ['#e8a868', '#c88a78', '#8a7088'] : ['#a8c8d8', '#bcd4dc', '#d0dcd8'];
    for (var j = 0; j < 14; j++) R(g, j < 5 ? c[0] : j < 9 ? c[1] : c[2], wx + 2, 6 + j, 22, 1);
    // the houses across the street, dark against the sky
    R(g, phase === 'night' ? '#0c1018' : '#3e3a4a', wx + 2, 15, 22, 5); for (var k = 0; k < 22; k += 5) R(g, phase === 'night' ? '#080a10' : '#2e2a38', wx + 2 + k, 13 + (k % 3), 3, 7);
    if (phase === 'night') { px(g, '#e8e0c0', wx + 6, 8); px(g, '#c8c4b0', wx + 17, 10); }
  }

  LA.interior = function (S, pl, phase) {
    phase = phase || 'day';
    var ins = pl.inside, F = LAT.F, Wd = ins.W, Hd = ins.H, cg = mk(Wd * T, Hd * T), c = cg[0], g = cg[1], h0 = hsh(pl.door.x, pl.door.y, 11);
    var at = function (x, y) { return x < 0 || y < 0 || x >= Wd || y >= Hd ? -1 : ins.t[y * Wd + x]; };
    var roomAt = function (x, y) { for (var i = 0; i < ins.rooms.length; i++) { var r = ins.rooms[i]; if (x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h) return r; } return null; };
    var fine = homeish(pl);
    var plainP = pl.kind === 'church' ? IN.paper.church : pl.kind === 'school' ? IN.paper.school : IN.paper.plain;
    R(g, '#1e1c18', 0, 0, Wd * T, Hd * T);
    // floors, by the floor code
    for (var y = 0; y < Hd; y++) for (var x = 0; x < Wd; x++) {
      var X = x * T, Y = y * T, cd = at(x, y), h = hsh(x, y, 5);
      if (cd === F.WALL || cd === F.BACK) continue;
      if (cd === F.LINO) { for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) R(g, (a + b) % 2 ? IN.lino[2] : IN.lino[0], X + a * 8, Y + b * 8, 8, 8); R(g, IN.lino[1], X, Y + 15, T, 1); R(g, IN.lino[1], X + 15, Y, 1, T); if (h % 7 === 0) R(g, 'rgba(90,70,40,.18)', X + 3, Y + 5, 6, 3); }
      else if (cd === F.TILE) { R(g, IN.tile[0], X, Y, T, T); for (var i = 0; i < T; i += 5) { R(g, IN.tile[2], X + i, Y, 1, T); R(g, IN.tile[2], X, Y + i, T, 1); } R(g, IN.tile[1], X + 1, Y + 1, 3, 3); }
      else if (cd === F.CARPET) { var r0 = roomAt(x, y), C = r0 && hsh(r0.x, r0.y, h0) % 2 ? IN.carpetA : IN.carpetB; R(g, C[1], X, Y, T, T); if ((x + y) % 2 === 0) { px(g, C[0], X + 3, Y + 4); px(g, C[0], X + 11, Y + 12); } else px(g, C[2], X + 7, Y + 8); if (h % 9 === 0) R(g, C[0], X + 2, Y + 9, 7, 2); }
      else if (cd === F.WOOD || cd === F.IDOOR || cd === F.EXIT) { var P2 = IN.plank; R(g, P2[1], X, Y, T, T); for (var r2 = 0; r2 < T; r2 += 4) { R(g, P2[2], X, Y + r2 + 3, T, 1); var sx = (x * 7 + (y * 4 + r2) * 5) % 16; R(g, P2[3], X + sx, Y + r2, 1, 3); if (((x + r2) * 3 + y) % 5 === 0) R(g, P2[0], X + (sx + 4) % 12, Y + r2 + 1, 5, 1); } }
      else LA.inFloor(g, cd, X, Y, hsh(x, y, h0), x, y);
    }
    // back walls seen face on (rows 0 to 1 at the top, one row above each lower room)
    for (y = 0; y < Hd; y++) for (x = 0; x < Wd; x++) {
      if (at(x, y) !== F.BACK) continue; var two = y < 2; if (two && y === 1) continue;
      var below = roomAt(x, y + (two ? 2 : 1)), t = fine && below ? typeOf(below.type) : 'plain', pp = t === 'plain' ? plainP : IN.paper[t], X2 = x * T, fy = two ? 0 : y * T, fh = two ? 32 : 16;
      R(g, pp[1], X2, fy, T, fh);
      // paper: stripes in the living room and shops, diamonds in the kitchen, tile in the bath, sprigs in bedrooms
      if (t === 'living' || t === 'plain') for (var i2 = X2 + (x % 2) * 4; i2 < X2 + T; i2 += 8) R(g, pp[2], i2, fy + 3, t === 'plain' ? 1 : 2, fh - 8);
      else if (t === 'kitchen') for (var j = fy + 4; j < fy + fh - 8; j += 6) for (var i3 = X2 + ((j / 6) % 2) * 3; i3 < X2 + T; i3 += 6) px(g, pp[2], i3, j);
      else if (t === 'bath') { for (var j2 = fy + fh - 14; j2 < fy + fh - 3; j2 += 4) R(g, pp[0], X2, j2, T, 1); }
      else for (var j3 = fy + 5; j3 < fy + fh - 8; j3 += 7) for (var i4 = X2 + ((j3 / 7) % 2) * 4 + 1; i4 < X2 + T; i4 += 8) { px(g, pp[2], i4, j3); px(g, pp[2], i4 + 1, j3 + 1); }
      R(g, pp[0], X2, fy, T, 2); if (two) R(g, '#6a5a40', X2, fy + fh - 12, T, 2); R(g, IN.wood[2], X2, fy + fh - 4, T, 3); R(g, IN.wood[1], X2, fy + fh - 4, T, 1); R(g, 'rgba(20,14,10,.35)', X2, fy + fh, T, 2);
      if (!two) { R(g, IN.cap[3], X2, fy - 4, T, 4); R(g, IN.cap[1], X2, fy - 3, T, 2); R(g, IN.cap[0], X2, fy - 3, T, 1); }
    }
    // inside walls from above: solid caps with a lit edge; doorways; the way out
    for (y = 0; y < Hd; y++) for (x = 0; x < Wd; x++) {
      var cd2 = at(x, y), X3 = x * T, Y3 = y * T;
      if (cd2 === F.WALL) {
        if (x === 0 || x === Wd - 1 || y === Hd - 1) { R(g, '#2a2824', X3, Y3, T, T); R(g, IN.cap[3], X3 + (x === 0 ? T - 3 : 0), Y3, 3, T); continue; }
        R(g, IN.cap[3], X3 + 2, Y3, 12, T); R(g, IN.cap[1], X3 + 3, Y3, 10, T); R(g, IN.cap[0], X3 + 3, Y3, 3, T); R(g, IN.cap[2], X3 + 11, Y3, 2, T); R(g, 'rgba(20,14,10,.3)', X3 + 14, Y3, 2, T);
      }
      if (cd2 === F.IDOOR) {
        var vert = at(x, y - 1) === F.WALL || at(x, y + 1) === F.WALL || at(x, y - 1) === F.BACK;
        if (vert) { R(g, IN.plank[2], X3 + 3, Y3, 10, T); R(g, IN.cap[3], X3 + 2, Y3, 12, 2); R(g, IN.cap[0], X3 + 3, Y3, 10, 1); R(g, IN.cap[3], X3 + 2, Y3 + T - 2, 12, 2); R(g, IN.wood[2], X3 + 3, Y3 + 7, 10, 2); }
        else R(g, IN.wood[2], X3 + 2, Y3 + T - 3, 12, 2);
      }
      if (cd2 === F.EXIT) { R(g, '#2a2824', X3, Y3, T, T); R(g, IN.wood[1], X3 + 2, Y3, 12, 3); R(g, phase === 'night' ? '#3a4050' : '#e0c890', X3 + 3, Y3 + 3, 10, 13); if (phase !== 'night') R(g, 'rgba(232,200,140,.25)', X3 + 3, Y3 - 10, 10, 10); R(g, IN.wood[3], X3 + 2, Y3 + 3, 1, 13); R(g, IN.wood[3], X3 + 13, Y3 + 3, 1, 13); }
    }
    // windows: frame, the sky of the hour, curtains in homes, a sill; by day and dusk the sun falls through onto the floor
    LA.windows(pl).forEach(function (w) {
      var wx = w.wx;
      R(g, IN.wood[3], wx - 1, 3, 28, 20); R(g, IN.white[1], wx, 4, 26, 18); sky(g, wx, phase);
      R(g, IN.white[2], wx + 12, 6, 2, 14); R(g, IN.white[2], wx + 2, 12, 22, 1);
      R(g, IN.white[0], wx - 2, 21, 30, 2); R(g, IN.white[3], wx - 2, 23, 30, 1);
      if (fine) { var cu = w.i % 2 ? ['#c8a0a8', '#a88088', '#86646c'] : ['#d8c890', '#bca870', '#9a8a58']; R(g, cu[0], wx - 3, 2, 5, 19); R(g, cu[1], wx + 1, 3, 1, 18); R(g, cu[0], wx + 24, 2, 5, 17); R(g, cu[2], wx + 27, 3, 1, 16); R(g, IN.dark[1], wx - 4, 2, 36, 1); }
      if (phase !== 'night') { g.fillStyle = phase === 'dusk' ? 'rgba(255,200,130,.16)' : 'rgba(255,240,200,.10)'; g.beginPath(); g.moveTo(wx + 2, 33); g.lineTo(wx + 24, 33); g.lineTo(wx + 46, 76); g.lineTo(wx + 24, 76); g.fill(); }
    });
    // furniture: the finished pieces in homes and motel rooms, the shop and school pieces elsewhere
    var wp = plainP;
    ins.furn.forEach(function (f) { var fn = fine && FURN[f.k]; if (fn) fn(g, f.x * T, f.y * T, f.w, f.h, f, Wd); else LA.inFurn(g, f, f.x * T, f.y * T, wp, pl); });
    if (pl.kind === 'home') lived(g, ins, h0);
    // locked inside doors are drawn shut
    ins.doors.forEach(function (d) { if (d.lock >= 0) { var X4 = d.x * T, Y4 = d.y * T; rect3(g, X4 + 2, Y4, 12, T, IN.wood, 4); R(g, IN.wood[3], X4 + 4, Y4 + 3, 8, 4); px(g, '#e8d08a', X4 + 11, Y4 + 9); } });
    return c;
  };

  // the furniture of homes and motel rooms (mockup 11)
  var FURN = {
    fridge: function (g, X, Y) { dropShadow(g, X + 1, Y - 6, 14, 22); rect3(g, X + 1, Y - 8, 14, 23, IN.white, 15); R(g, IN.white[2], X + 1, Y + 1, 14, 1); R(g, IN.white[3], X + 12, Y - 4, 1, 4); R(g, IN.white[3], X + 12, Y + 4, 1, 6); R(g, '#e8e0c8', X + 3, Y + 3, 6, 7); R(g, '#c8503a', X + 4, Y + 5, 2, 2); R(g, '#4e7aa0', X + 6, Y + 6, 2, 3); R(g, '#e8c860', X + 4, Y - 5, 2, 2); R(g, '#4e9a6a', X + 7, Y - 4, 2, 2); },
    stove: function (g, X, Y) { dropShadow(g, X + 1, Y, 14, 15); rect3(g, X + 1, Y - 2, 14, 17, IN.white, 10); [[3, 0], [9, 0], [3, 4], [9, 4]].forEach(function (q) { R(g, '#3a3a38', X + q[0], Y - 1 + q[1], 4, 3); px(g, '#6a6a64', X + q[0] + 1, Y + q[1]); }); R(g, '#2a2a28', X + 3, Y + 8, 10, 5); R(g, '#5a5e60', X + 4, Y + 9, 4, 2); R(g, IN.white[3], X + 3, Y + 6, 10, 1); R(g, '#8a3a2a', X + 5, Y - 2, 6, 1); },
    counter: function (g, X, Y, w) { dropShadow(g, X, Y, w * T, 15); R(g, '#c8c4b4', X, Y - 1, w * T, 4); R(g, '#e0dccc', X, Y - 1, w * T, 1); rect3(g, X, Y + 3, w * T, 12, IN.wood, 12); for (var i = 0; i < w * 2; i++) { R(g, IN.wood[2], X + i * 8, Y + 3, 1, 11); R(g, '#d8c890', X + i * 8 + 5, Y + 6, 2, 1); } R(g, '#c8503a', X + 3, Y - 4, 4, 5); R(g, '#e8e0c8', X + 3, Y - 3, 4, 1); R(g, '#8a9a9a', X + 9, Y - 3, 3, 4); if (w > 1) { R(g, IN.wood[0], X + 16, Y - 2, 9, 3); R(g, IN.wood[2], X + 16, Y + 1, 9, 1); } },
    wallcab: function (g, X, Y, w) { rect3(g, X, Y + 3, w * T, 11, IN.wood, 11); for (var i = 0; i < w * 2; i++) { R(g, IN.wood[2], X + i * 8, Y + 3, 1, 10); R(g, '#d8c890', X + i * 8 + 5, Y + 9, 2, 1); } R(g, IN.dark[2], X + 8, Y + 4, 7, 9); R(g, IN.wood[1], X + 15, Y + 4, 2, 10); R(g, '#e8e0c8', X + 9, Y + 8, 2, 4); },
    pantry: function (g, X, Y) { dropShadow(g, X + 1, Y - 6, 14, 21); rect3(g, X + 1, Y - 8, 14, 23, IN.wood, 22); R(g, IN.dark[2], X + 3, Y - 6, 10, 19); for (var j = 0; j < 3; j++) R(g, IN.wood[0], X + 3, Y - 2 + j * 6, 10, 1); R(g, '#c8503a', X + 4, Y - 5, 2, 3); R(g, '#e8d070', X + 9, Y + 6, 2, 2); R(g, IN.wood[1], X + 13, Y - 6, 3, 19); },
    table: function (g, X, Y, w) { dropShadow(g, X + 1, Y + 1, w * T - 2, 12); rect3(g, X + 1, Y - 1, w * T - 2, 10, IN.wood, 3); R(g, IN.wood[3], X + 3, Y + 9, 2, 5); R(g, IN.wood[3], X + w * T - 5, Y + 9, 2, 5); R(g, '#e8e4d8', X + 6, Y + 1, 6, 4); R(g, '#c8c4b4', X + 6, Y + 5, 6, 1); if (w > 1) { R(g, '#f0ece2', X + 17, Y, 8, 6); R(g, '#6a6a64', X + 18, Y + 1, 6, 1); R(g, '#6a6a64', X + 18, Y + 3, 4, 1); } },
    bed: function (g, X, Y, w, h, f) {
      var W2 = w * T, H2 = h * T; dropShadow(g, X + 1, Y, W2 - 2, H2 - 2); rect3(g, X + 1, Y - 4, W2 - 2, 6, IN.wood, 3);
      var bl = hsh(f.x, f.y, 3) % 2 ? ['#7e9aa0', '#6a868c', '#567276', '#3e5458'] : ['#a87a8a', '#926676', '#7a5262', '#5a3a48'];
      R(g, '#e8e4d8', X + 2, Y + 2, W2 - 4, H2 - 3); R(g, '#f4f0e8', X + 4, Y + 3, W2 - 8, 6); R(g, '#c8c4b4', X + 4, Y + 8, W2 - 8, 1);
      if (f.bare) { R(g, '#c8b89a', X + 2, Y + 2, W2 - 4, H2 - 3); for (var k = Y + 4; k < Y + H2 - 2; k += 4) R(g, '#b0a080', X + 3, k, W2 - 6, 1); return; }
      R(g, bl[1], X + 2, Y + 11, W2 - 4, H2 - 12); R(g, bl[0], X + 2, Y + 11, W2 - 4, 3); R(g, bl[2], X + 2, Y + H2 - 3, W2 - 4, 2); R(g, bl[3], X + W2 - 3, Y + 11, 1, H2 - 12);
      for (var i = X + 6; i < X + W2 - 4; i += 7) R(g, bl[2], i, Y + 15, 1, H2 - 18); R(g, bl[0], X + 5, Y + 18, 9, 2); R(g, bl[0], X + W2 - 12, Y + 12, 8, 2);
    },
    stand: function (g, X, Y) { dropShadow(g, X + 2, Y + 2, 12, 12); rect3(g, X + 2, Y, 12, 13, IN.wood, 6); R(g, '#d8c890', X + 7, Y + 9, 2, 1); R(g, '#3a3a38', X + 4, Y + 1, 4, 3); R(g, '#e85a3a', X + 5, Y + 2, 2, 1); R(g, '#e8dcb0', X + 8, Y - 6, 6, 5); R(g, '#c8bc90', X + 8, Y - 2, 6, 1); R(g, '#9a8a6a', X + 10, Y - 1, 2, 2); },
    closet: function (g, X, Y, w) { rect3(g, X, Y + 1, w * T, 15, IN.wood, 15); R(g, IN.wood[2], X + w * T / 2, Y + 2, 1, 13); R(g, IN.dark[2], X + w * T / 2 + 1, Y + 2, w * T / 2 - 3, 13); R(g, '#5a7a9a', X + w * T / 2 + 2, Y + 3, 3, 9); R(g, '#c8503a', X + w * T / 2 + 6, Y + 3, 3, 8); if (w > 1) R(g, '#d8d4c8', X + w * T / 2 + 10, Y + 3, 3, 10); R(g, '#d8c890', X + w * T / 2 - 3, Y + 8, 1, 2); },
    dresser: function (g, X, Y) { rect3(g, X + 1, Y + 2, 14, 14, IN.wood, 14); for (var j = 0; j < 3; j++) { R(g, IN.wood[2], X + 1, Y + 6 + j * 4, 14, 1); R(g, '#d8c890', X + 7, Y + 4 + j * 4, 2, 1); } },
    lamp: function (g, X, Y) { LA.shadow(g, X + 9, Y + 14, 5, 0.25); R(g, '#4a4038', X + 7, Y + 2, 2, 12); R(g, '#3a322a', X + 5, Y + 13, 6, 2); R(g, '#e8dcb0', X + 4, Y - 4, 8, 6); R(g, '#c8bc90', X + 4, Y + 1, 8, 1); R(g, '#fff0c8', X + 5, Y - 3, 3, 1); },
    couch: function (g, X, Y, w) { var C = IN.fab, W2 = w * T; dropShadow(g, X + 1, Y + 2, W2 - 2, 13); R(g, C[2], X + 1, Y - 2, W2 - 2, 6); R(g, C[1], X + 1, Y - 2, W2 - 2, 2); rect3(g, X + 1, Y + 4, W2 - 2, 10, C, 4); for (var i = 1; i < 3; i++) R(g, C[2], X + i * W2 / 3, Y + 4, 1, 6); rect3(g, X, Y, 4, 14, C, 4); rect3(g, X + W2 - 4, Y, 4, 14, C, 4); R(g, '#c8a060', X + W2 - 16, Y + 3, 9, 6); R(g, '#a8803e', X + W2 - 16, Y + 8, 9, 1); R(g, '#e8d090', X + W2 - 15, Y + 4, 2, 4); },
    tv: function (g, X, Y) { dropShadow(g, X + 1, Y, 14, 15); rect3(g, X + 1, Y + 6, 14, 9, IN.wood, 5); rect3(g, X + 2, Y - 6, 12, 12, IN.dark, 3); R(g, '#2a3434', X + 3, Y - 5, 9, 7); R(g, '#4a5a5a', X + 4, Y - 4, 3, 2); R(g, '#8a8a84', X + 12, Y - 4, 1, 1); R(g, '#8a8a84', X + 12, Y - 2, 1, 1); R(g, '#6a6a64', X + 5, Y - 10, 1, 4); R(g, '#6a6a64', X + 10, Y - 11, 1, 5); },
    rug: function (g, X, Y, w, h) { var W2 = w * T, H2 = h * T; R(g, '#8a3a2a', X + 1, Y + 2, W2 - 2, H2 - 4); R(g, '#c89a50', X + 3, Y + 4, W2 - 6, H2 - 8); R(g, '#8a3a2a', X + 5, Y + 6, W2 - 10, H2 - 12); for (var i = X + 8; i < X + W2 - 8; i += 6) for (var j = Y + 9; j < Y + H2 - 8; j += 6) { R(g, '#c89a50', i, j, 2, 2); px(g, '#3e4a6a', i + 3, j + 3); } for (var k = X + 1; k < X + W2 - 1; k += 2) { px(g, '#e8d8b0', k, Y + 1); px(g, '#e8d8b0', k, Y + H2 - 2); } },
    medcab: function (g, X, Y) { R(g, IN.white[1], X + 3, Y + 2, 10, 11); R(g, '#a8c0c8', X + 4, Y + 3, 8, 8); R(g, '#e0eef0', X + 5, Y + 4, 2, 3); R(g, IN.white[3], X + 3, Y + 12, 10, 1); },
    toilet: function (g, X, Y) { dropShadow(g, X + 3, Y + 1, 10, 13); rect3(g, X + 4, Y - 2, 8, 6, IN.white, 2); g.fillStyle = IN.white[0]; g.beginPath(); g.ellipse(X + 8, Y + 9, 5, 5, 0, 0, 7); g.fill(); g.fillStyle = IN.white[2]; g.beginPath(); g.ellipse(X + 8, Y + 9, 3, 3, 0, 0, 7); g.fill(); R(g, '#9ab0b8', X + 7, Y + 9, 2, 2); }
  };
  // a home's life before: a bathtub, photos and a stopped clock, a calendar, mail by the door, shoes, a dead plant
  function lived(g, ins, h0) {
    var bath = ins.rooms.filter(function (r) { return r.type === 'bath'; })[0];
    if (bath && bath.h >= 3) { var X = (bath.x + bath.w - 1) * T, Y = (bath.y + 1) * T; dropShadow(g, X + 1, Y, 14, 30); rect3(g, X + 1, Y - 2, 14, 32, IN.white, 3); R(g, '#c8d8dc', X + 3, Y, 10, 27); R(g, '#a8bcc0', X + 3, Y, 10, 2); R(g, '#8a8a84', X + 7, Y, 2, 2); }
    var liv = ins.rooms.filter(function (r) { return r.type === 'living'; })[0];
    if (liv && liv.w >= 4) {
      var top = (liv.y - 1) * T + 2;
      [[liv.x * T + 20, top, 7, 8], [liv.x * T + 30, top + 1, 6, 6], [liv.x * T + 52, top + 1, 8, 6]].forEach(function (q) { R(g, IN.wood[3], q[0], q[1], q[2], q[3]); R(g, '#c8b89a', q[0] + 1, q[1] + 1, q[2] - 2, q[3] - 2); R(g, '#7a6a5a', q[0] + 2, q[1] + 2, q[2] - 4, q[3] - 4); });
      g.fillStyle = IN.white[0]; g.beginPath(); g.arc(liv.x * T + 44, top + 5, 4, 0, 7); g.fill(); R(g, '#2a2a28', liv.x * T + 44, top + 2, 1, 3); R(g, '#2a2a28', liv.x * T + 44, top + 5, 3, 1);
      var X2 = (liv.x + liv.w - 1) * T, Y2 = liv.y * T; R(g, '#8a6a48', X2 + 5, Y2 + 3, 8, 9); R(g, '#6a4e34', X2 + 5, Y2 + 11, 8, 1); R(g, '#5a4a2e', X2 + 8, Y2 - 1, 1, 4); R(g, '#7a6a3a', X2 + 6, Y2, 2, 1); R(g, '#7a6a3a', X2 + 9, Y2 - 2, 2, 1);
    }
    var kit = ins.rooms.filter(function (r) { return r.type === 'kitchen'; })[0];
    if (kit && kit.y === 2) { var x = kit.x * T + 2, y = 10; R(g, '#f0ece2', x, y, 8, 10); R(g, '#c8503a', x, y, 8, 3); for (var j = 0; j < 3; j++) for (var i = 0; i < 3; i++) px(g, '#8a8a84', x + 1 + i * 2, y + 4 + j * 2); R(g, '#c8503a', x + 5, y + 6, 2, 2); }
    var ex = ins.exit; if (ex) { var X3 = ex.x * T, Y3 = (ex.y - 1) * T; R(g, '#e8e4d8', X3 + 2, Y3 + 8, 6, 4); R(g, '#d8d0b8', X3 + 6, Y3 + 10, 6, 4); R(g, '#c8503a', X3 + 8, Y3 + 11, 2, 1); if (h0 % 2) { R(g, '#3a3a40', X3 + 14, Y3 + 10, 4, 2); R(g, '#3a3a40', X3 + 15, Y3 + 13, 4, 2); } }
  }

  // ================= the builds (mockup 11) =================
  function plank(g, x, y, w, tilt) {
    for (var i = 0; i < w; i++) { var yy = y + Math.round(i * tilt); R(g, WOOD[1], x + i, yy, 1, 4); px(g, WOOD[0], x + i, yy); px(g, WOOD[3], x + i, yy + 4); }
    for (var k = 4; k < w - 4; k += 7) px(g, WOOD[2], x + k, y + Math.round(k * tilt) + 2);
    px(g, NAIL, x + 2, y + Math.round(2 * tilt) + 1); px(g, NAIL, x + w - 3, y + Math.round((w - 3) * tilt) + 1);
  }
  function cracks(g, x, y, hp) {
    if (hp <= 20) { R(g, '#2a1e14', x + 6, y + 3, 1, 4); px(g, '#2a1e14', x + 7, y + 5); R(g, '#2a1e14', x + 19, y + 9, 1, 4); px(g, '#2a1e14', x + 18, y + 10); }
    if (hp <= 10) { R(g, '#1a120c', x + 5, y + 4, 3, 2); R(g, '#1a120c', x + 20, y + 10, 2, 2); }
  }
  // a boarded window: three planks; cracks at 20 health or less, holes at 10 or less
  function boardUp(g, wx, hp) { plank(g, wx - 3, 5, 32, 0.06); plank(g, wx - 3, 11, 32, -0.05); plank(g, wx - 3, 17, 32, 0.04); R(g, 'rgba(10,12,14,.25)', wx - 2, 22, 32, 2); if (hp != null) cracks(g, wx, 6, hp); }
  // a dark blanket nailed over the window, sagging between the nails
  function blackout(g, wx) {
    for (var x = 0; x < 30; x++) { var sag = Math.round(Math.sin(x / 29 * Math.PI) * 2); R(g, '#2e3446', wx - 2 + x, 3, 1, 20 + sag); px(g, '#3e4660', wx - 2 + x, 3); }
    for (var x2 = 2; x2 < 28; x2 += 6) R(g, '#262a3a', wx - 2 + x2, 6, 1, 16); R(g, '#4a5270', wx - 2, 3, 30, 1); [0, 14, 29].forEach(function (q) { px(g, NAIL, wx - 2 + q, 4); });
  }
  // a cord across the doorway with tin cans on it
  function canAlarm(g, X, Y) {
    g.strokeStyle = '#c8b890'; g.lineWidth = 1; g.beginPath(); g.moveTo(X + 1, Y + 3.5); g.quadraticCurveTo(X + 8, Y + 7, X + 15, Y + 3.5); g.stroke();
    [[3, 4], [7, 6], [11, 5]].forEach(function (q) { R(g, '#9aa0a0', X + q[0], Y + q[1], 3, 5); px(g, '#e0e4e0', X + q[0], Y + q[1]); R(g, '#5e6464', X + q[0] + 2, Y + q[1], 1, 5); R(g, '#c8503a', X + q[0], Y + q[1] + 2, 3, 1); });
  }
  // 2 tiles wide: a heavy top, a vise, tools hung behind, a shelf under
  function workbench(g, X, Y) {
    LA.shadow(g, X + 18, Y + 15, 15, 0.3); R(g, WOOD[0], X + 1, Y + 1, 30, 4); R(g, WOOD[1], X + 1, Y + 5, 30, 3); R(g, WOOD[3], X + 1, Y + 8, 30, 1);
    R(g, WOOD[2], X + 2, Y + 9, 3, 7); R(g, WOOD[2], X + 27, Y + 9, 3, 7); R(g, WOOD[3], X + 5, Y + 12, 22, 2); R(g, WOOD[2], X + 5, Y + 11, 22, 1);
    R(g, IRON[1], X + 24, Y - 2, 6, 4); R(g, IRON[0], X + 24, Y - 2, 6, 1); R(g, IRON[2], X + 26, Y + 2, 2, 3);
    R(g, '#8a6a48', X + 5, Y - 1, 8, 2); R(g, IRON[1], X + 12, Y - 2, 3, 4);
    for (var i = 0; i < 7; i++) px(g, '#b8bcb4', X + 16 + i, Y + i % 2); R(g, WOOD[1], X + 15, Y - 1, 2, 3);
    R(g, '#c8b070', X + 7, Y + 12, 5, 2); R(g, '#9a9e96', X + 15, Y + 12, 4, 2);
  }
  function crate(g, X, Y) {
    LA.shadow(g, X + 9, Y + 15, 8, 0.3);
    R(g, WOOD[0], X + 1, Y + 1, 14, 4); for (var i = 0; i < 14; i += 5) R(g, WOOD[1], X + 1 + i, Y + 1, 1, 4);
    R(g, WOOD[1], X + 1, Y + 5, 14, 10); R(g, WOOD[2], X + 1, Y + 9, 14, 1); R(g, WOOD[2], X + 1, Y + 13, 14, 1); R(g, WOOD[3], X + 1, Y + 14, 14, 1); R(g, WOOD[3], X + 14, Y + 5, 1, 10);
    R(g, WOOD[0], X + 1, Y + 5, 1, 10); px(g, NAIL, X + 2, Y + 6); px(g, NAIL, X + 13, Y + 6); px(g, NAIL, X + 2, Y + 11); px(g, NAIL, X + 13, Y + 11);
  }
  // a squat iron wood stove with a pipe to the ceiling
  function stove(g, X, Y, lit) {
    LA.shadow(g, X + 8, Y + 15, 7, 0.32); R(g, IRON[2], X + 7, Y - 26, 3, 26); R(g, IRON[1], X + 7, Y - 26, 1, 26); R(g, IRON[3], X + 6, Y - 12, 5, 2);
    R(g, IRON[1], X + 2, Y + 2, 12, 10); R(g, IRON[0], X + 2, Y + 2, 12, 2); R(g, IRON[3], X + 13, Y + 2, 1, 10); R(g, IRON[2], X + 3, Y + 12, 2, 3); R(g, IRON[2], X + 11, Y + 12, 2, 3);
    R(g, IRON[3], X + 4, Y + 5, 8, 5); if (lit) { R(g, '#e8803a', X + 5, Y + 6, 6, 1); R(g, '#ffb43a', X + 5, Y + 8, 6, 1); px(g, '#ffe080', X + 7, Y + 8); } else R(g, '#2a2824', X + 5, Y + 6, 6, 3);
  }
  // the real bed: a mattress on a frame of scrap wood, one tile wide and two long, a blanket thrown over
  function bed(g, X, Y) {
    LA.shadow(g, X + 9, Y + 30, 8, 0.3); R(g, WOOD[2], X + 1, Y + 1, 14, 30); R(g, WOOD[3], X + 1, Y + 30, 14, 1); for (var i = 4; i < 30; i += 7) R(g, WOOD[1], X + 1, Y + i, 14, 1);
    R(g, '#d8ccb0', X + 2, Y + 2, 12, 26); R(g, '#c0b090', X + 2, Y + 27, 12, 1); R(g, '#f4f0e8', X + 3, Y + 3, 10, 5); R(g, '#c8c4b4', X + 3, Y + 7, 10, 1);
    R(g, '#6a7e5a', X + 2, Y + 12, 12, 15); R(g, '#7e9270', X + 2, Y + 12, 12, 2); R(g, '#56664a', X + 13, Y + 12, 1, 15); for (var j = Y + 16; j < Y + 26; j += 4) R(g, '#56664a', X + 3, j, 10, 1);
  }
  // the radio corner: a crate on end with the radio on it, a cassette beside
  function radio(g, X, Y, on) {
    LA.shadow(g, X + 9, Y + 15, 7, 0.3); R(g, WOOD[1], X + 2, Y + 5, 12, 10); R(g, WOOD[3], X + 2, Y + 14, 12, 1); R(g, WOOD[0], X + 2, Y + 5, 12, 1);
    R(g, '#3a3a40', X + 3, Y, 10, 6); R(g, '#5a5a62', X + 3, Y, 10, 1); R(g, '#9aa0a0', X + 4, Y + 2, 4, 3); px(g, on ? '#e8c860' : '#5e5a54', X + 10, Y + 2); R(g, '#9aa0a0', X + 11, Y - 5, 1, 5);
    R(g, '#c8503a', X + 6, Y + 8, 5, 3); R(g, '#e8e4d8', X + 7, Y + 9, 3, 1);
  }
  // a spike trap: a board of nails points-up across the floor
  function spikes(g, X, Y, used) {
    R(g, WOOD[1], X + 1, Y + 6, 14, 6); R(g, WOOD[0], X + 1, Y + 6, 14, 1); R(g, WOOD[3], X + 1, Y + 11, 14, 1);
    for (var i = 2; i < 14; i += 3) { R(g, used ? '#7a2a20' : '#b8bcb4', X + i, Y + 3 + (i % 2), 1, 4); px(g, NAIL, X + i, Y + 3 + (i % 2)); }
  }
  // a fire trap: a firebomb by the doorway on a trip cord
  function firetrap(g, X, Y) {
    g.strokeStyle = '#c8b890'; g.lineWidth = 1; g.beginPath(); g.moveTo(X + 1, Y + 9.5); g.lineTo(X + 15, Y + 9.5); g.stroke();
    R(g, '#4e7a5a', X + 11, Y + 3, 4, 8); R(g, '#6a9a76', X + 11, Y + 3, 1, 8); R(g, '#e8e4d8', X + 12, Y + 1, 2, 2); px(g, '#c8503a', X + 12, Y);
  }
  // fire in a doorway, two frames
  function fire(g, X, Y, f) {
    var c = ['#ffe080', '#ffb43a', '#e8803a', '#c8503a'];
    for (var i = 0; i < 5; i++) { var h = 6 + ((i * 7 + f) % 5) * 2; R(g, c[(i + f) % 3 + 1], X + 1 + i * 3, Y + T - h, 3, h); px(g, c[0], X + 2 + i * 3, Y + T - h + 2); }
  }
  // a cyan edge: usable here (bible, Art)
  function usable(g, x, y, w, h, a) { g.strokeStyle = 'rgba(63,240,232,' + (a || 0.85) + ')'; g.lineWidth = 1; g.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1); }
  // the hideout's home mark, 9 x 9
  function homeMark(g, x, y, col) { R(g, col, x + 1, y + 4, 7, 5); for (var i = 0; i < 5; i++) R(g, col, x + 4 - i, y + i, 1 + i * 2, 1); R(g, '#14181a', x + 4, y + 6, 2, 3); }

  // ================= the attack (mockup 12) =================
  // the front door's board: two planks across the doorway. Health shows as cracks, then a split; at 0 it hangs.
  function doorBoard(g, X, Y, hp) {
    if (hp <= 0) { for (var i = 0; i < 14; i++) { R(g, WOOD[1], X + 1 + i, Y + 2 + Math.round(i * 0.6), 1, 3); px(g, WOOD[0], X + 1 + i, Y + 2 + Math.round(i * 0.6)); } px(g, NAIL, X + 2, Y + 2); R(g, WOOD[2], X - 2, Y - 6, 13, 3); R(g, WOOD[0], X - 2, Y - 6, 13, 1); return; }
    [3, 9].forEach(function (y) { R(g, WOOD[1], X - 2, Y + y, T + 4, 4); R(g, WOOD[0], X - 2, Y + y, T + 4, 1); R(g, WOOD[3], X - 2, Y + y + 3, T + 4, 1); px(g, NAIL, X - 1, Y + y + 1); px(g, NAIL, X + T, Y + y + 1); });
    if (hp <= 20) { R(g, '#2a1e14', X + 6, Y + 3, 1, 4); px(g, '#2a1e14', X + 7, Y + 5); R(g, '#2a1e14', X + 9, Y + 9, 1, 4); px(g, '#2a1e14', X + 8, Y + 10); }
    if (hp <= 10) { R(g, '#1a120c', X + 5, Y + 4, 3, 2); R(g, '#1a120c', X + 9, Y + 10, 2, 2); }
  }
  // rattling cans: the can alarm with motion ticks either side
  function rattle(g, X, Y) { canAlarm(g, X, Y); [[0, 4], [16, 4]].forEach(function (q) { R(g, P.warm, X + q[0] - 2, Y + q[1], 2, 1); R(g, P.warm, X + q[0] - 3, Y + q[1] + 3, 2, 1); }); R(g, P.warm, X + 18, Y + 4, 2, 1); R(g, P.warm, X + 19, Y + 7, 2, 1); }
  // the yard under the front wall: dark grass, a stone path to the door, a step
  function yard(g, x0, y, W, h, exX, lit) {
    R(g, lit ? '#3e4a36' : '#1a221c', x0, y, W, h);
    for (var i = 0; i < 60; i++) { var x = x0 + (i * 37) % W, yy = y + 3 + ((i * 13) % Math.max(4, h - 4)); px(g, lit ? '#56664a' : '#26302a', x, yy); px(g, lit ? '#56664a' : '#26302a', x + 1, yy - 1); }
    R(g, lit ? '#8a8478' : '#3a3a38', exX + 1, y, 14, 4); R(g, lit ? '#6a645a' : '#2a2a28', exX + 1, y + 3, 14, 1);
    for (var k = 0; k < 3; k++) R(g, lit ? '#7a766c' : '#2e2e2c', exX + 3 + (k % 2) * 4, y + 7 + k * 7, 8, 4);
  }
  function face(g, x, y, k) {
    var Z = P.zom; R(g, Z[2], x, y, 11, 10); R(g, Z[1], x + 1, y, 9, 9); R(g, Z[0], x + 2, y, 6, 2); R(g, '#2e2a26', x, y - 2, 11, 3);
    R(g, '#1a1412', x + 2, y + 3, 3, 2); R(g, '#1a1412', x + 6, y + 3, 3, 2); px(g, THREAT, x + 3, y + 3); px(g, THREAT, x + 7, y + 3);
    R(g, '#2a1210', x + 3, y + 7, 5, 2); px(g, '#d8d0b8', x + 4, y + 7); px(g, '#d8d0b8', x + 6, y + 7); R(g, '#7a1e1a', x + 1, y + 5, 1, 3); if (k) R(g, '#7a1e1a', x + 8, y + 1, 2, 2);
  }
  // a window whose board is broken: the middle plank hangs from one nail; at night faces fill the gap and an arm reaches in
  function brokenBoard(g, wx, faces, gone) {
    g.save(); g.beginPath(); g.rect(wx + 1, 4, 25, 18); g.clip(); R(g, '#141a26', wx, 3, 28, 20);
    if (faces) { face(g, wx + 5, 10, 1); if (faces > 1) face(g, wx + 15, 9, 0); } g.restore();
    if (gone) return;
    plank(g, wx - 3, 4, 32, 0.03); plank(g, wx - 3, 18, 32, -0.03);
    for (var i = 0; i < 20; i++) { var yy = 10 + Math.round(i * 0.55); R(g, '#84603a', wx - 3 + i, yy, 1, 4); px(g, '#9a7448', wx - 3 + i, yy); px(g, '#4e3622', wx - 3 + i, yy + 4); } px(g, NAIL, wx - 2, 11);
    if (!faces) return;
    var Z = P.zom; for (var j = 0; j < 9; j++) { R(g, Z[1], wx + 20 - j, 13 + j, 3, 2); px(g, Z[3], wx + 20 - j, 15 + j); }
    R(g, Z[0], wx + 10, 21, 4, 3); for (var f = 0; f < 3; f++) R(g, Z[2], wx + 10 + f + (f > 1 ? 1 : 0), 24, 1, 2); px(g, '#7a1e1a', wx + 15, 17);
  }
  // red count badge: how many are pushing at an opening
  function count(g, x, y, n) { R(g, 'rgba(8,10,12,.85)', x, y, 13, 11); R(g, THREAT, x, y + 10, 13, 1); g.font = '8px "Press Start 2P"'; g.textBaseline = 'top'; g.fillStyle = THREAT; g.fillText(String(n), x + 3, y + 2); }
  // a board's health tag: a short bar and the number, red at 10 or less
  function tag(g, x, y, hp) {
    var low = hp <= 10, w = hp >= 10 ? 34 : 28; R(g, 'rgba(8,10,12,.85)', x, y, w, 11); R(g, low ? THREAT : '#4e5854', x, y + 10, w, 1);
    R(g, '#2a3234', x + 3, y + 4, 14, 3); R(g, low ? THREAT : P.warm, x + 3, y + 4, Math.round(14 * Math.max(0, hp) / 40), 3);
    g.font = '8px "Press Start 2P"'; g.textBaseline = 'top'; g.fillStyle = low ? THREAT : P.text; g.fillText(String(Math.max(0, Math.round(hp))), x + 20, y + 2);
  }
  // red corners: something is pushing here
  function marks(g, x, y) {
    [[0, 0, 1, 1], [T - 4, 0, -1, 1], [0, T - 4, 1, -1], [T - 4, T - 4, -1, -1]].forEach(function (q) { var X = x + q[0] + (q[2] < 0 ? 3 : 0), Y = y + q[1] + (q[3] < 0 ? 3 : 0); R(g, THREAT, X, Y, q[2] > 0 ? 4 : -3, 1); R(g, THREAT, X, Y, 1, q[3] > 0 ? 4 : -3); });
  }

  LA.hb = { WOOD: WOOD, THREAT: THREAT, plank: plank, boardUp: boardUp, blackout: blackout, canAlarm: canAlarm, workbench: workbench, crate: crate, stove: stove, bed: bed, radio: radio,
    spikes: spikes, firetrap: firetrap, fire: fire, usable: usable, homeMark: homeMark, doorBoard: doorBoard, rattle: rattle, yard: yard, face: face, brokenBoard: brokenBoard,
    count: count, tag: tag, marks: marks, rect3: rect3 };
})();
