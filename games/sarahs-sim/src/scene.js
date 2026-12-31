// Sarah's Sim scene: draws one home in the diagonal view (bible, Art; mockups/look-iso-v1 for the room, mockups/build-v1 for
// walls, floors, doors, windows and stairs). The world is drawn at 1x into its own canvas; the camera then zooms and slides
// it onto the screen with crisp pixels.
//   floors: planks, checker and bath tile by room; walls: striped wallpaper with a wainscot, trim and baseboard inside,
//   red brick outside; walls up, cut away (back walls up, the rest low) or down (bible, Building, View); the floor below
//   shows dimmed (bible, Building, Floors).
(function () {
  var I = SS.I, FH = SS.FH, poly = StudioIso.poly, line = SS.line;
  var INK = 'rgba(59,36,48,.85)';
  var OFF = SS.OFF = [210, 300], WORLD = SS.WORLD = [420, 520];   // the world canvas: lot tile 0,0 at OFF
  // the world canvas grows with the lot (spec 004, part A: small 16, medium 24, large 32 tiles); the arrays change in place, so
  // everything holding them sees the new size. 16 tiles gives the sizes above.
  SS.setLot = function (n) { OFF[0] = n * 11 + 34; OFF[1] = 300; WORLD[0] = OFF[0] * 2; WORLD[1] = 300 + n * 11 + 44; };
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  // P: a lot point on the screen, through the view's turn (view.js). Q: a point already turned into the view, for the walls
  // and stairs, which are turned as a whole first so their visible faces and far sides follow the view
  function P(x, y, h) { return SS.vp(x, y, h); }
  function Q(x, y, h) { return I.p(x, y, h); }

  // ---------- floors ----------
  var FLOORS = {
    planks: function (c, x, y, Z) { // honey planks in rows along x, staggered ends (look-iso-v1)
      var k = (y * 3 + (x >> 1) + (y % 2)) % 4, cols = ['#d39a66', '#c88d5a', '#bb8150', '#c88d5a'];
      poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], cols[k]);
      line(c, P(x, y + 1, Z), P(x + 1, y + 1, Z), 'rgba(147,96,60,.85)');
      line(c, P(x, y + .5, Z), P(x + 1, y + .5, Z), 'rgba(147,96,60,.35)');
      if ((x + y * 2) % 3 === 0) line(c, P(x, y, Z), P(x, y + 1, Z), 'rgba(147,96,60,.7)');
      if ((x * 7 + y * 3) % 5 === 0) { var g = P(x + .4, y + .3, Z); R(c, g[0], g[1], 2, 1, 'rgba(255,225,180,.25)'); }
    },
    check: function (c, x, y, Z) { // kitchen checker, two to a tile (mockups/cooking-v1)
      for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) poly(c, [P(x + i / 2, y + j / 2, Z), P(x + i / 2 + .5, y + j / 2, Z), P(x + i / 2 + .5, y + j / 2 + .5, Z), P(x + i / 2, y + j / 2 + .5, Z)], (i + j) % 2 ? '#bcd6c6' : '#eef3ea');
    },
    oak: function (c, x, y, Z) { plankRow(c, x, y, Z, ['#e6c08e', '#dcb27e', '#d2a672', '#dcb27e'], 'rgba(160,120,80,.7)'); },
    walnut: function (c, x, y, Z) { plankRow(c, x, y, Z, ['#8a5a3c', '#7d5034', '#6f452c', '#7d5034'], 'rgba(60,34,22,.8)'); },
    herringbone: function (c, x, y, Z) { // short planks in a zigzag
      poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], '#c88d5a');
      for (var i = 0; i < 4; i++) { var u = i / 4; line(c, P(x + u, y, Z), P(x + u + .25, y + .5, Z), 'rgba(147,96,60,.8)'); line(c, P(x + u + .25, y + .5, Z), P(x + u, y + 1, Z), 'rgba(147,96,60,.8)'); }
      if ((x + y) % 2) poly(c, [P(x, y, Z), P(x + .25, y, Z), P(x + .5, y + .5, Z), P(x + .25, y + .5, Z)], '#d39a66');
    },
    hex: function (c, x, y, Z) { // hexagon tiles, white with grout
      poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], '#f2efe8');
      [[.25, .25], [.75, .25], [.5, .75], [0, .75], [1, .75]].forEach(function (h) { var q = P(x + h[0], y + h[1], Z); R(c, q[0] - 2, q[1], 1, 1, '#cfd6d8'); R(c, q[0] + 2, q[1], 1, 1, '#cfd6d8'); R(c, q[0] - 1, q[1] - 1, 3, 1, '#cfd6d8'); R(c, q[0] - 1, q[1] + 1, 3, 1, '#cfd6d8'); });
    },
    carpet: function (c, x, y, Z) { poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], '#c9b8d6'); for (var i = 0; i < 3; i++) { var q = P(x + .2 + i * .3, y + .3 + (i % 2) * .4, Z); R(c, q[0], q[1], 1, 1, 'rgba(255,255,255,.35)'); } },
    cork: function (c, x, y, Z) { poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], '#c9a06a'); for (var i = 0; i < 6; i++) { var q = P(x + ((i * 37) % 10) / 10, y + ((i * 53) % 10) / 10, Z); R(c, q[0], q[1], 1, 1, i % 2 ? '#a87d4a' : '#e0bd8a'); } line(c, P(x, y + 1, Z), P(x + 1, y + 1, Z), 'rgba(120,80,40,.4)'); },
    stone: function (c, x, y, Z) { var k = (x * 3 + y * 5) % 3; poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], ['#b9b4ac', '#aaa59d', '#c4bfb6'][k]); line(c, P(x, y + 1, Z), P(x + 1, y + 1, Z), '#8e8981'); line(c, P(x + 1, y, Z), P(x + 1, y + 1, Z), '#8e8981'); },
    tile: function (c, x, y, Z) { // small bath tiles with grout
      poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], '#e9eef0');
      [.33, .66, 1].forEach(function (k) { line(c, P(x, y + k, Z), P(x + 1, y + k, Z), '#c9d6dc'); line(c, P(x + k, y, Z), P(x + k, y + 1, Z), '#c9d6dc'); });
    }
  };
  function plankRow(c, x, y, Z, cols, ln) { // planks in another wood (the floor tool)
    var k = (y * 3 + (x >> 1) + (y % 2)) % 4;
    poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], cols[k]);
    line(c, P(x, y + 1, Z), P(x + 1, y + 1, Z), ln); line(c, P(x, y + .5, Z), P(x + 1, y + .5, Z), ln.replace(/[\d.]+\)$/, '.3)'));
    if ((x + y * 2) % 3 === 0) line(c, P(x, y, Z), P(x, y + 1, Z), ln);
  }
  SS.FLOOR_KINDS = ['planks', 'oak', 'walnut', 'herringbone', 'check', 'hex', 'tile', 'carpet', 'cork', 'stone'];
  function drawLawn(c, W, look) { // the lot's grass, in the colors of the ground around it (spec 019); on its own layer, kept out of the light's tint (Job 4)
    var n = W.lot;
    // in winter the grass is snow in the ground's colors, its tufts in the line color (spec 001 part B; Dec 10 Job 9)
    var SG = look && look.snowGround, g0 = SG ? SG[0] : '#8bbd73', g1 = SG ? SG[3] || SG[0] : '#86b86e', tuft = SG ? SG[1] : '#79a964', tuftHi = SG ? SG[2] || SG[1] : '#b9e0a2';
    poly(c, [P(0, 0), P(n, 0), P(n, n), P(0, n)], g0);
    for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      if ((i + j) % 2) poly(c, [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], g1);
      if ((i * 7 + j * 3) % 5 === 0) { var p = P(i + .5, j + .5); R(c, p[0], p[1], 2, 1, tuft); R(c, p[0] + 1, p[1] - 1, 1, 1, tuftHi); }
      if (!SG && look && look.snow && (i * 5 + j * 11) % 4 === 0) { var s = P(i + .3, j + .6); R(c, s[0], s[1], 3, 1, 'rgba(244,241,251,.8)'); }
    }
  }
  function drawGround(c, W, look, ground, lawnApart) { // the lot: grass (unless it has its own layer), the path to the front, the yard behind
    var n = W.lot; if (!lawnApart) drawLawn(c, W, look);
    if (ground && SS.drawYardGround) SS.drawYardGround(c, W, ground, P, poly, look);   // the yard's soil, paths and patio (spec 005, part A)
    // the front path from the door to the street
    var ax = W.ax, ay = W.ay;
    for (var y = ay + W.home.d; y < n; y++) poly(c, [P(ax + 1, y), P(ax + 2, y), P(ax + 2, y + 1), P(ax + 1, y + 1)], y % 2 ? '#e3d3bf' : '#d6c3ab');
    var e1 = Q(0, n), e2 = Q(n, n), e3 = Q(n, 0); poly(c, [e1, e2, [e2[0], e2[1] + 5], [e1[0], e1[1] + 5]], '#8e6a4a'); poly(c, [e2, e3, [e3[0], e3[1] + 5], [e2[0], e2[1] + 5]], '#6f5038');
  }
  // oak and walnut borrow the planks picture (the art list's file field), recolored to their own wood when no palette color is set
  var FLOOR_TONE = { oak: '#dcb27e', walnut: '#7d5034' };
  function drawFloorTiles(c, W, f, Z) {
    var ax = W.ax, ay = W.ay;
    for (var x = ax; x < ax + W.home.w; x++) for (var y = ay; y < ay + W.home.d; y++) {
      var r = W.room(f, x, y); if (!r || W.wellAt(f, x, y)) continue;
      if (SS.artFloor(r.floor || 'planks')) { SS.artTile(c, r.floor || 'planks', r.floorCol || FLOOR_TONE[r.floor], P(x, y, Z), P(x + 1, y, Z), P(x, y + 1, Z), undefined, [x, y]); continue; }   // a PixelLab floor, recolored (spec 012)
      (FLOORS[r.floor] || FLOORS.planks)(c, x, y, Z);
      if (r.floorCol) { c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .55; poly(c, [P(x, y, Z), P(x + 1, y, Z), P(x + 1, y + 1, Z), P(x, y + 1, Z)], r.floorCol); c.restore(); }   // the palette over it (spec 004, part D)
    }
    // the slab edge (upper floors read as floors, mockups/build-v1) runs along this floor's own tiles, wherever the next tile
    // toward the viewer has no floor, not round the whole home's box: a room joined to the house makes an L, and an upper floor
    // can be smaller than the one below (Keegan's bug, Dec 22). Each straight stretch is one strip, so a plain rectangle draws as
    // it always did; where a stretch ends at a nearer tile, its end follows that tile's edge instead of lying over it.
    var vr = SS.vrect(ax, ay, ax + W.home.w, ay + W.home.d), x0 = vr[0], y0 = vr[1], x1 = vr[2], y1 = vr[3], E = 5 / I.TH;
    var has = function (vx, vy) { var q = SS.vinv(vx + .5, vy + .5); return !!W.room(f, Math.floor(q[0]), Math.floor(q[1])); };
    slabRuns(x0, y0, x1, y1, has).forEach(function (r) {
      if (r.axis === 'x') poly(c, [Q(r.a, r.at, Z), Q(r.b, r.at, Z), r.tuck ? Q(r.b, r.at + E, Z) : Q(r.b, r.at, Z - 5), Q(r.a, r.at, Z - 5)], f ? '#c9a58a' : '#7d4c30');
      else poly(c, [Q(r.at, r.a, Z), Q(r.at, r.b, Z), r.tuck ? Q(r.at + E, r.b, Z) : Q(r.at, r.b, Z - 5), Q(r.at, r.a, Z - 5)], f ? '#a9866d' : '#5e3822');
    });
  }
  // the straight stretches of a floor's front edge, as the view sees it: axis 'x' faces left-front (+y), 'y' right-front (+x);
  // tuck: a nearer tile starts right at the stretch's end
  function slabRuns(x0, y0, x1, y1, has) {
    var out = [], r, x, y;
    for (y = y0; y < y1; y++) for (x = x0, r = null; x <= x1; x++) {
      if (x < x1 && has(x, y) && !has(x, y + 1)) { if (!r) r = { axis: 'x', at: y + 1, a: x }; } else if (r) { r.b = x; r.tuck = has(x, y + 1); out.push(r); r = null; }
    }
    for (x = x0; x < x1; x++) for (y = y0, r = null; y <= y1; y++) {
      if (y < y1 && has(x, y) && !has(x + 1, y)) { if (!r) r = { axis: 'y', at: x + 1, a: y }; } else if (r) { r.b = y; r.tuck = has(x + 1, y); out.push(r); r = null; }
    }
    return out;
  }
  SS._slabRuns = slabRuns;   // for the checks

  // ---------- walls ----------
  function wallHeight(s, mode) {
    if (mode === 'up') return SS.WALL_UP;
    if (mode === 'cut') return s.back ? SS.WALL_UP : 8;
    return 4;
  }
  function brick(c, pts, lit) {
    poly(c, pts, '#b9584a');
    SS.clip(c, pts, function () {
      var b = SS.bounds(pts);
      for (var y = Math.floor(b[1]); y < b[3]; y += 4) R(c, b[0], y, b[2] - b[0], 1, '#9c463b');
      for (var y2 = Math.floor(b[1]), r = 0; y2 < b[3]; y2 += 4, r++) for (var x = Math.floor(b[0]) + (r % 2 ? 3 : 7); x < b[2]; x += 8) R(c, x, y2 + 1, 1, 3, '#9c463b');
    });
  }
  // draws one wall segment as a box; its visible face carries paper or brick, with any window or door on it
  function drawWall(c, W, s, Z, mode, look, t) {
    var H = wallHeight(s, mode), th = .07, lo = 0, hi = H;
    var x0 = s.axis === 'x' ? s.x : s.x - th, x1 = s.axis === 'x' ? s.x + 1 : s.x + th, y0 = s.axis === 'x' ? s.y - th : s.y, y1 = s.axis === 'x' ? s.y + th : s.y + 1;
    var opening = s.op === 'door' || s.op === 'arch', DOORH = 34;
    if (opening && s.op === 'arch' || (opening && s.op === 'door' && !s.ext)) { if (H <= DOORH) return; lo = DOORH; }
    var paper = s.b ? SS.paperOf(s.b) : null;
    var A = Q(x0, y0, Z + lo), B = Q(x1, y0, Z + lo), C = Q(x1, y1, Z + lo), D = Q(x0, y1, Z + lo), h = hi - lo;
    var up = function (q) { return [q[0], q[1] - h]; };
    // the visible face: +y for walls along x, +x for walls along y
    var face = s.axis === 'x' ? [D, C, up(C), up(D)] : [B, C, up(C), up(B)];
    var endFace = s.axis === 'x' ? [B, C, up(C), up(B)] : [D, C, up(C), up(D)];
    var fa = function (u, hh) { return s.axis === 'x' ? Q(s.x + u, s.y + th, Z + hh) : Q(s.x + th, s.y + u, Z + hh); };
    var faceAt = function (u0, u1, h0, h1) { return [fa(u0, h0), fa(u1, h0), fa(u1, h1), fa(u0, h1)]; };
    if (paper && paper.texture) { // a paper with its own texture (Nina's): drawn along the wall's slant at 1 px a game pixel,
      // continuing from one tile of wall to the next, with the top cut where a wall is cut down
      var tex = SS.paperTexture(paper.texture, 11 * 32, SS.WALL_UP), O = fa(0, hi), U1 = fa(1, hi), along = (s.axis === 'x' ? s.x : s.y) % 32;
      c.save(); poly(c, face, paper.base); c.clip();
      c.transform((U1[0] - O[0]) / 11, (U1[1] - O[1]) / 11, 0, 1, O[0], O[1]);
      var th2 = SS.smoothHi(), tk = th2 ? SS.smoothScale() : 1, tx = th2 ? th2(tex) : tex;   // at zoom, the smoothed strip (spec 015 part E4)
      c.imageSmoothingEnabled = false; c.drawImage(tx, along * 11 * tk, (SS.WALL_UP - hi) * tk, 11 * tk, (hi - lo) * tk, 0, 0, 11, hi - lo);
      c.restore();
    } else if (paper) {
      poly(c, face, paper.base);
      for (var u = 0; u < 1; u += .5) poly(c, faceAt(u, u + .25, Math.max(lo, 0), hi), paper.stripe);
      if (hi > 20) for (var k = .25; k < 1; k += .5) for (var hh = 22; hh < hi - 4; hh += 14) { if (hh < lo) continue; var q = fa(k, hh + ((s.x + s.y) % 2 ? 7 : 0)); if (hh + 7 < hi - 2) R(c, q[0] - 1, q[1] - 1, 2, 2, paper.dot); }
      if (lo < 16) { poly(c, faceAt(0, 1, lo, Math.min(hi, 14)), paper.low); if (hi > 15) poly(c, faceAt(0, 1, 14, 16), '#fff1e2'); poly(c, faceAt(0, 1, lo, Math.min(hi, 3)), '#b9837f'); }
    } else brick(c, face);
    poly(c, endFace, paper ? paper.low : '#7d3530');
    // the cap along the top (the cut-away edge), in trim
    poly(c, [up(A), up(B), up(C), up(D)], '#fff1e2');
    line(c, up(s.axis === 'x' ? D : B), up(C), INK); line(c, up(A), up(s.axis === 'x' ? B : D), 'rgba(59,36,48,.5)');
    // December's string lights along the top of the walls that stay up (look-iso-v1; bible, Title and cover: December lights)
    if (look.december && s.back && hi >= SS.WALL_UP) {
      wallLights(s, Z, hi, function (lx, ly, beat, k2) {
        var lp = [lx, ly], on = (Math.floor(t / 2) + beat) % 5 !== 0;
        if (on) { c.fillStyle = 'rgba(255,225,150,.35)'; c.beginPath(); c.arc(lp[0], lp[1], 2.5, 0, 7); c.fill(); }
        R(c, lp[0] - .5, lp[1] - .5, 2, 2, on ? ((s.x + k2 * 10) % 2 < 1 ? '#ffd56b' : '#fff3a8') : '#a08880');
      });
    }
    if (hi >= SS.WALL_UP && lo === 0) {
      // a window: glass with the sky of this time of day (spec 006, part A: the light looks), snowy rooftops, a sill
      if (s.win) drawWindow(c, s, fa, faceAt, !!paper, look, t);
      if (s.op === 'door') drawDoor(c, s, fa, faceAt, !!paper);
    }
    return true;
  }
  function drawWindow(c, s, fa, faceAt, inside, look, t) {
    var w = s.win, st = w.style || 'sash', frame = w.col || '#fff1e2', u0 = w.start ? .12 : 0, u1 = w.end ? .88 : 1, b0 = st === 'tall' ? 6 : st === 'seat' ? 18 : 14, b1 = st === 'tall' ? 42 : 38;
    if (st === 'round') { u0 = .24; u1 = .76; b0 = 20; b1 = 36; }   // a round window, one tile (spec 004, part C)
    var art = SS.ART.has(SS.artWindowId(s), 'front');   // a PixelLab window: the code draws only the glass and its light, the picture the rest
    if (!art) poly(c, faceAt(u0 - (w.start ? .05 : 0), u1 + (w.end ? .05 : 0), b0 - 2, b1 + 2), frame);
    if (st === 'bay' && !art) poly(c, faceAt(u0 - .08, u1 + .08, b0 - 5, b0 - 2), frame);   // a bay window's deep sill
    if (st === 'seat' && inside) { poly(c, faceAt(u0 - .05, u1 + .05, 8, 14), '#e46f8b'); poly(c, faceAt(u0 - .05, u1 + .05, 12, 14), '#f39bb0'); }   // a window seat's cushion under it
    var gl = faceAt(u0 + .04, u1 - .04, b0, b1);
    if (inside) {
      var g = c.createLinearGradient(0, gl[3][1] - 4, 0, gl[0][1]); g.addColorStop(0, look.sky[0]); g.addColorStop(1, look.sky[1]);
      poly(c, gl, g);
      SS.clip(c, gl, function () {
        // rooftops across the street, with lit windows at night
        for (var k = 0; k < 3; k++) { var a = fa(u0 + k * .3, b0), top = 10 + ((s.x * 3 + s.y + k) % 3) * 3; R(c, a[0], a[1] - top - 6, 8, top + 6, ['#b46a5a', '#9e5a4e', '#b9786a'][k]); R(c, a[0], a[1] - top - 8, 8, 2, look.snow ? '#f7fbff' : '#8e5a4e'); if (look.dark > .3) { R(c, a[0] + 2, a[1] - top, 2, 2, '#ffd98a'); R(c, a[0] + 5, a[1] - top + 4, 2, 2, '#ffd98a'); } }
        if (look.fireworks && look.dark > .3) for (var fw = 0; fw < 2; fw++) { // the Fourth of July: fireworks over the street after dark (spec 009, part B)
          var ph = (t + fw * 5 + s.x) % 12, fc = fa(u0 + .3 + fw * .35, b1 - 6 - fw * 4), col = ['#ffd56b', '#e46f8b', '#8fd0ff'][(Math.floor((t + fw * 5) / 12) + fw) % 3];
          if (ph < 8) for (var ray = 0; ray < 8; ray++) { var an = ray * Math.PI / 4, rr = 1 + ph * .7; R(c, fc[0] + Math.cos(an) * rr, fc[1] + Math.sin(an) * rr * .8, 1, 1, ph > 5 ? 'rgba(255,240,200,.6)' : col); }
        }
        if (look.stars) for (var i = 0; i < 4; i++) { var sp = fa(u0 + .1 + i * .2, b1 - 3 - (i % 2) * 4); R(c, sp[0], sp[1], 1, 1, '#fff'); }
        if (look.falls && look.falls !== 'snow') {   // what falls outside, past the glass too (spec 019, part D2)
          if (!SS.still()) for (var fj = 0, fs = performance.now() / 1000, wet = look.falls === 'rain', FC = SS.SEASON_DROP[look.falls === 'petals' ? 'spring' : 'fall']; fj < (wet ? 7 : 4); fj++) { var fq = fa(u0 + ((fj * .23 + (wet ? 0 : fs * .05 * (1 + fj % 2))) % 1) * (u1 - u0), b1 - ((fj * 7 + fs * (wet ? 60 : 5)) % 24)); R(c, fq[0], fq[1], wet ? 1 : 2, wet ? 4 : 1, wet ? 'rgba(236,243,250,.7)' : FC[fj % FC.length]); }
        } else if (look.snow && !(SS.SEASONS_OUT && SS.still())) for (var j = 0; j < 5; j++) { var sx = fa(u0 + ((j * .23 + t * .013 * (1 + j % 2)) % 1) * (u1 - u0), b1 - ((j * 7 + t * 1.3) % 24)); R(c, sx[0], sx[1], 1, 1, 'rgba(255,255,255,.9)'); }
      });
    } else {
      var lit = look.dark > .2;
      var g2 = c.createLinearGradient(0, gl[3][1], 0, gl[0][1]); g2.addColorStop(0, lit ? '#ffe3a0' : '#bcd3e6'); g2.addColorStop(1, lit ? '#f0a95a' : '#8fb0cc');
      poly(c, gl, g2);
    }
    if (art) { SS.artOnWall(c, SS.artWindowId(s), s.axis, fa, { frame: frame }, [0, b0 - 3]); return; }   // the frame and sill, one tile at a time
    if (st !== 'round') { var m1 = faceAt(.5, .5, b0, b1); line(c, m1[0], m1[3], frame); var m2 = faceAt(u0, u1, (b0 + b1) / 2, (b0 + b1) / 2); line(c, m2[0], m2[1], frame); }
    else { var cc = faceAt(.5, .5, 28, 28); c.strokeStyle = frame; c.lineWidth = 2; c.beginPath(); c.ellipse(cc[0][0], cc[0][1], 5, 6, 0, 0, 7); c.stroke(); c.lineWidth = 1; }
    poly(c, faceAt(u0 - (w.start ? .08 : 0), u1 + (w.end ? .08 : 0), b0 - 3, b0 - 1), inside ? '#f1dcc8' : '#f4f1fb');
  }
  function drawDoor(c, s, fa, faceAt, inside) {
    var D = s.door || {}, st = D.style || 'wood', col = D.col || (s.ext ? '#3d6b5c' : '#b9804f'), lite = SS.rampOf ? SS.rampOf(col)[0] : '#dca474', glass = '#bcd3e6';
    poly(c, faceAt(.12, .88, 0, st === 'arched' ? 36 : 34), '#fff1e2');
    // a PixelLab door (spec 012): the picture is the leaf, in the door's color; the cream frame and the wreath stay code
    if (SS.artDoor(c, s, fa, col)) { if (s.ext && !inside) wreath(); return; }
    var leaf = faceAt(.18, .82, 0, 32);
    poly(c, leaf, col, INK);
    if (st === 'glass' || st === 'french' || st === 'sliding') { // glass panes (French doors and sliding doors, two tiles wide, each tile a leaf)
      poly(c, faceAt(.24, .76, st === 'glass' ? 16 : 4, 29), glass); if (st !== 'sliding') { var mm = faceAt(.5, .5, st === 'glass' ? 16 : 4, 29); line(c, mm[0], mm[3], col); var mh = faceAt(.24, .76, 17, 17); line(c, mh[0], mh[1], col); }
      if (st === 'glass') [[.24, .76, 3, 13]].forEach(function (q) { poly(c, faceAt(q[0], q[1], q[2], q[3]), lite); });
    } else if (st === 'dutch') { [[.24, .76, 18, 29], [.24, .76, 3, 15]].forEach(function (q) { poly(c, faceAt(q[0], q[1], q[2], q[3]), lite); }); var dl = faceAt(.18, .82, 16, 16); line(c, dl[0], dl[1], INK); }
    else { [[.24, .48, 18, 29], [.52, .76, 18, 29], [.24, .48, 3, 15], [.52, .76, 3, 15]].forEach(function (q) { poly(c, faceAt(q[0], q[1], q[2], q[3]), lite); }); }
    if (st === 'arched') { poly(c, faceAt(.24, .76, 29, 32), glass); poly(c, faceAt(.3, .7, 32, 34), '#fff1e2'); }
    var k = fa(.72, 16); R(c, k[0], k[1], 2, 2, '#ffd56b');
    if (s.ext && !inside) wreath();
    function wreath() { var wr = fa(.5, 25); c.strokeStyle = '#3f6e4a'; c.lineWidth = 2; c.beginPath(); c.arc(wr[0], wr[1], 3.5, 0, 7); c.stroke(); c.lineWidth = 1; R(c, wr[0] - 1, wr[1] + 3, 3, 2, '#e46f8b'); }
  }

  // this floor's walls as the view sees them (view.js), made once per turn
  function viewWalls(W, f) {
    var C = W._vw || (W._vw = {});
    if (C.k !== SS.view.k || C.walls !== W.walls) { C.k = SS.view.k; C.walls = W.walls; C.f = {}; }
    if (!C.f[f]) { var segs = (W.walls[f] || []).map(SS.vseg); segs.key = {}; segs.forEach(function (q) { segs.key[q.x + ',' + q.y + q.axis] = q; }); C.f[f] = segs; }
    return C.f[f];
  }
  SS.viewWalls = viewWalls;
  // ---------- stairs and banisters ----------
  function stairItems(W, s, Z, items) { // a straight flight of steps rising toward its top, two steps a tile
    // Like build-v1: each step is a box with a light nosing on its front edge, and one solid stringer runs along the open
    // side (the +x side of a flight along y, the +y side of a flight along x), so the run reads as one flight, not a stack.
    if (s.tiles.length === 1) return ladderItems(s, Z, items);
    if (artStairItems(s, Z, items)) return;   // a PixelLab flight (spec 012): one picture for the whole flight
    var n = s.tiles.length * 2, L = s.tiles.length, dirs = s.tiles.map(function (q, i) { var nx = s.tiles[i + 1] || s.to; return [Math.sign(nx[0] - q[0]), Math.sign(nx[1] - q[1])]; }), dx, dy;   // each tile rises toward the next (L-turns and spirals)
    var rise = function (t) { return FH * ((t / L) * (n / (n + 1)) + 1 / (n + 1)); };   // the stringer's top, t tiles up the flight
    for (var k = 0; k < n; k++) {
      var tl = s.tiles[Math.floor(k / 2)], half = k % 2; dx = dirs[Math.floor(k / 2)][0]; dy = dirs[Math.floor(k / 2)][1];
      var x0 = tl[0] + (dx > 0 ? half * .5 : dx < 0 ? (1 - half) * .5 : 0), y0 = tl[1] + (dy > 0 ? half * .5 : dy < 0 ? (1 - half) * .5 : 0);
      var w = dx ? .5 : 1, d = dy ? .5 : 1;
      var h = FH * (k + 1) / (n + 1);
      (function (x0, y0, w, d, h, k, dx, dy) {
        items.push({ kind: 'step', x0: x0, x1: x0 + w, y0: y0, y1: y0 + d, z0: Z, z1: Z + h, draw: function (c) {
          I.box(c, x0, y0, w, d, h, Z, ['#ecbd8a', '#c48a58', '#a06a40']);
          // the step's top in the planks picture (stair-treads, spec 012), tinted the stair wood, the grain running on across steps
          if (SS.artFloor && SS.artFloor('stair-treads')) {
            var t0 = Q(x0, y0, Z + h), t1 = Q(x0 + w, y0, Z + h), t2 = Q(x0 + w, y0 + d, Z + h), t3 = Q(x0, y0 + d, Z + h);
            c.save(); c.beginPath(); c.moveTo(t0[0], t0[1]); c.lineTo(t1[0], t1[1]); c.lineTo(t2[0], t2[1]); c.lineTo(t3[0], t3[1]); c.closePath(); c.clip();
            SS.artTile(c, 'stair-treads', '#ecbd8a', t0, Q(x0 + 1, y0, Z + h), Q(x0, y0 + 1, Z + h), undefined, [x0, y0]);
            c.restore(); poly(c, [t0, t1, t2, t3], null, 'rgba(59,36,48,.5)');
          }
          // the nosing: the step's front edge, toward the bottom of the flight
          if (dy) { var ny = dy < 0 ? y0 + d : y0; line(c, Q(x0, ny, Z + h), Q(x0 + w, ny, Z + h), '#fbe0bd'); }
          else { var nx = dx < 0 ? x0 + w : x0; line(c, Q(nx, y0, Z + h), Q(nx, y0 + d, Z + h), '#fbe0bd'); }
          // this step's slice of the stringer: no seams between slices, so the side is one solid board
          var tA = k * .5, tB = (k + 1) * .5, a, b;   // a: the slice's lower end, b: its upper end
          if (dy) { var xs = x0 + w; a = dy < 0 ? [xs, y0 + d] : [xs, y0]; b = dy < 0 ? [xs, y0] : [xs, y0 + d]; }
          else { var ys = y0 + d; a = dx < 0 ? [x0 + w, ys] : [x0, ys]; b = dx < 0 ? [x0, ys] : [x0 + w, ys]; }
          var zA = Z + rise(tA), zB = Z + rise(tB);
          poly(c, [Q(a[0], a[1], Z), Q(a[0], a[1], zA), Q(b[0], b[1], zB), Q(b[0], b[1], Z)], '#8e5a37');
          poly(c, [Q(a[0], a[1], zA - 3), Q(a[0], a[1], zA), Q(b[0], b[1], zB), Q(b[0], b[1], zB - 3)], '#b9804f');
          line(c, Q(a[0], a[1], zA), Q(b[0], b[1], zB), '#55311d');
          if (k === 0) line(c, Q(a[0], a[1], Z), Q(a[0], a[1], zA), '#55311d');
        } });
      })(x0, y0, w, d, h, k, dx, dy);
    }
  }
  // a flight from its picture: drawn at its bottom tile's corner, turned like a piece (front and back, flipped for the others)
  function artStairItems(s, Z, items) {
    var id = SS.artStairs(s); if (!id) return false;
    var xs = s.tiles.map(function (q) { return q[0]; }), ys = s.tiles.map(function (q) { return q[1]; });
    var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs) + 1, y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys) + 1;
    var dx = Math.sign(s.to[0] - s.tiles[0][0]), dy = Math.sign(s.to[1] - s.tiles[0][1]), rot = dy < 0 ? 0 : dx < 0 ? 1 : dy > 0 ? 2 : 3, tv = SS.artTurn(SS.ART.entry(id), rot);
    items.push({ kind: 'step', x0: x0, x1: x1, y0: y0, y1: y1, z0: Z, z1: Z + FH, draw: function (c) { var o = Q(x0, y0, Z); SS.artDrawSmooth(c, id, tv.view, o[0], o[1], { flip: tv.flip }); } });
    return true;
  }
  // a ladder (spec 004, part D): two rails leaning up to the floor above, with rungs, over its one tile
  function ladderItems(s, Z, items) {
    var t = s.tiles[0], dx = s.to[0] - t[0], dy = s.to[1] - t[1], bx = t[0] + .5 - dx * .35, by = t[1] + .5 - dy * .35, tx = t[0] + .5 + dx * .45, ty = t[1] + .5 + dy * .45;
    var px = dy ? .3 : 0, py = dx ? .3 : 0;
    items.push({ kind: 'step', x0: t[0], x1: t[0] + 1, y0: t[1], y1: t[1] + 1, z0: Z, z1: Z + FH, draw: function (c) {
      [-1, 1].forEach(function (sd) { line(c, Q(bx + px * sd, by + py * sd, Z), Q(tx + px * sd, ty + py * sd, Z + FH), '#8e5a37', 2); });
      for (var k = 1; k < 8; k++) { var u = k / 8, ax = bx + (tx - bx) * u, ay = by + (ty - by) * u, az = Z + FH * u; line(c, Q(ax - px, ay - py, az), Q(ax + px, ay + py, az), '#c48a58', 2); }
    } });
  }
  function railItems(W, f, Z, items) { // banisters on the open sides of each stairwell on this floor
    var VS = viewWalls(W, f);
    W.stairs.map(SS.vstair).forEach(function (s) {
      if (s.floor + 1 !== f) return;
      var xs = s.tiles.map(function (q) { return q[0]; }), ys = s.tiles.map(function (q) { return q[1]; });
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs) + 1, y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys) + 1;
      var sides = [];
      if (!VS.key[x1 + ',' + y0 + 'y']) sides.push([[x1, y0], [x1, y1]]);
      if (!VS.key[x0 + ',' + y1 + 'x']) sides.push([[x0, y1], [x1, y1]]);
      if (!VS.key[x0 + ',' + y0 + 'x'] && !(s.to[1] < y0)) sides.push([[x0, y0], [x1, y0]]);
      sides.forEach(function (sd) {
        var a = sd[0], b = sd[1];
        var ex = a[0] === b[0] ? .05 : -.1, ey = a[1] === b[1] ? .05 : -.1;   // thin across, kept short of its ends so it never reaches into a wall's line
        items.push({ kind: 'rail', x0: Math.min(a[0], b[0]) - ex, x1: Math.max(a[0], b[0]) + ex, y0: Math.min(a[1], b[1]) - ey, y1: Math.max(a[1], b[1]) + ey, z0: Z, z1: Z + 14, draw: function (c) {
          var n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 3));
          for (var q = 1; q < n; q++) { var pt = Q(a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n, Z); R(c, pt[0], pt[1] - 11, 1, 11, '#8e5a37'); }
          var t1 = Q(a[0], a[1], Z + 12), t2 = Q(b[0], b[1], Z + 12); line(c, t1, t2, '#55311d', 2); line(c, [t1[0], t1[1] - 1], [t2[0], t2[1] - 1], '#dca474');
          [a, b].forEach(function (q) { I.box(c, q[0] - .06, q[1] - .06, .12, .12, 14, Z, ['#dca474', '#b9804f', '#8e5a37']); });
        } });
      });
    });
  }

  // ---------- pieces (each drawn once into its own small canvas, then reused) ----------
  // one canvas per placed piece, kept while it looks the same; capped by pixels (engine/cache.js) so a long session of browsing
  // the catalog and Storage can't grow it without end on an iPhone (Job 2, Dec 8)
  var SPR = window.StudioCache ? StudioCache.make('ss.pieces', 8e6) : { o: {}, get: function (k) { return this.o[k]; }, set: function (k, v) { this.o[k] = v; return v; }, del: function (k) { delete this.o[k]; } };
  SS.spriteKey = function (p, d, W, t) {
    var anim = d.anim ? t % d.anim : 0;
    if (d.moves === 'tick') anim = new Date().getMinutes();
    if (d.use === 'tv' && p.lit) anim = Math.floor(t / 2) % 4 + 10;
    if (d.use === 'bowl') anim = SS.G && SS.G.catFull ? 1 : 0;
    if (d.use === 'litter') anim = SS.G && SS.G.litterLow ? 1 : 0;
    var free = W ? d.spots.map(function (_, i) { return W.spotFree(p, i) ? 1 : 0; }).join('') : '';
    var grow = d.plant && SS.plantKey ? SS.plantKey(p) : (d.yard === 'out' || d.seasonal || d.garden) && SS.gardenSeason ? SS.gardenSeason() + SS.outSeason() + (d.garden && W && SS.shelteredPiece && SS.shelteredPiece(W, p) ? 'u' : '') : '';   // a plant's stage, thirst and snow; winter on yard pieces (spec 005)
    return [SS.artVersion(), grow, p.eaten || 0, p.id, p.r || 0, p.wall ? p.wall[2] : '', p.sw || 0, JSON.stringify(p.colors || 0), JSON.stringify(p.pats || 0), p.props === false ? 0 : 1, p.lit ? 1 : 0, (p.work === true ? 3 : p.work || 0) + (p.out ? 'o' : '') + (p.open ? 'O' : '') + (p.opened || '') + (p.craftPic ? 'c' : '') + (p.level !== undefined ? 'l' + p.level : '') + (p.clumps !== undefined ? 'k' + p.clumps : '') + (p.messy ? 'm' : ''), free, anim].join('|');
  };
  // snow on a picture's soil (minigames prompt Dec 11, Job 4). The top is the picture's outline less its sides (each column's
  // lowest pixel, up by the sides' height in pixels); the soil is the patch of the top around its middle in one brightness band
  // (pictures differ in how dark their soil and wood are, so a few bands are tried and the biggest that stays on the top wins).
  // With no clean patch, the top drawn in a little from the rim is used. The outline's black lines stay.
  function snowSoil(c, w, h, sx, sy, sidePx, rim) {
    var img = c.getImageData(0, 0, w, h), a = img.data, at = function (x, y) { return (y * w + x) * 4; };
    var lum = function (i) { return (a[i] * 3 + a[i + 1] * 6 + a[i + 2]) / 10; }, ink = function (i) { return Math.max(a[i], a[i + 1], a[i + 2]) < 22; };
    var yb = new Int16Array(w).fill(-1), top = new Uint8Array(w * h), x, y;
    for (x = 0; x < w; x++) for (y = h - 1; y >= 0; y--) if (a[at(x, y) + 3] > 200) { yb[x] = y; break; }
    // 1: the top; 2: the sides' upper half, where a patch of soil may still reach when a picture's sides are shorter than the code's
    for (x = 0; x < w; x++) for (y = 0; y < h; y++) if (yb[x] >= 0 && a[at(x, y) + 3] > 200) top[y * w + x] = y <= yb[x] - sidePx ? 1 : y <= yb[x] - sidePx / 2 ? 2 : 0;
    var onTop = function (x, y) { return x >= 0 && y >= 0 && x < w && y < h && top[y * w + x] === 1; };
    var nearTop = function (x, y) { return x >= 0 && y >= 0 && x < w && y < h && top[y * w + x] > 0; };
    var fill = function (lo, hi) {   // the biggest patch in the band that starts near the top's middle and stays on the top
      var soil = function (x, y) { var i = at(x, y); return !ink(i) && lum(i) >= lo && lum(i) <= hi && a[i] + 12 >= a[i + 2]; };   // browns and the dark grey of a pot's mouth
      var tried = new Uint8Array(w * h), best = null;
      for (var dy = -9; dy <= 9; dy++) for (var dx = -9; dx <= 9; dx++) {
        var x0 = sx + dx, y0 = sy + dy;
        if (!onTop(x0, y0) || tried[y0 * w + x0] || !soil(x0, y0)) continue;
        var seen = new Uint8Array(w * h), st = [[x0, y0]], n = 0, off = false; seen[y0 * w + x0] = 1;
        while (st.length) {
          var q = st.pop(); n++; tried[q[1] * w + q[0]] = 1;
          for (var k = 0; k < 4; k++) {
            var x1 = q[0] + (k === 0 ? 1 : k === 1 ? -1 : 0), y1 = q[1] + (k === 2 ? 1 : k === 3 ? -1 : 0);
            if (!nearTop(x1, y1)) { if (x1 >= 0 && y1 >= 0 && x1 < w && y1 < h && a[at(x1, y1) + 3] > 200 && ink(at(x1, y1))) continue; off = true; continue; }   // ran off the top
            if (seen[y1 * w + x1] || !soil(x1, y1)) continue;
            seen[y1 * w + x1] = 1; st.push([x1, y1]);
          }
        }
        if (!off && n >= 6 && (!best || n > best.n)) best = { seen: seen, n: n };
      }
      if (!best) return null;
      // close the specks inside the patch (the soil's darker and lighter crumbs)
      for (var pass = 0; pass < 3; pass++) for (var yy = 1; yy < h - 1; yy++) for (var xx = 1; xx < w - 1; xx++) {
        var ii = yy * w + xx; if (best.seen[ii] || !onTop(xx, yy) || ink(at(xx, yy))) continue;
        var nb = best.seen[ii - 1] + best.seen[ii + 1] + best.seen[ii - w] + best.seen[ii + w]; if (nb >= 3) { best.seen[ii] = 1; best.n++; }
      }
      return best;
    };
    var got = null;
    [[28, 105], [45, 105], [40, 95], [55, 100], [28, 75], [0, 60], [0, 45]].forEach(function (b) { var f = fill(b[0], b[1]); if (f && (!got || f.n > got.n)) got = f; });
    var mark;
    if (got) mark = got.seen;
    else {
      mark = new Uint8Array(w * h);
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
        if (!onTop(x, y) || ink(at(x, y))) continue;
        var keep = true; for (var ey = -rim; ey <= rim && keep; ey++) for (var ex = -rim * 2; ex <= rim * 2 && keep; ex++) if (!onTop(x + ex, y + ey)) keep = false;
        if (keep) mark[y * w + x] = 1;
      }
    }
    var n = 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      if (!mark[y * w + x]) continue; n++;
      var j = at(x, y), edge = !mark[Math.max(0, y - 1) * w + x] || !mark[y * w + Math.max(0, x - 1)];
      var c0 = edge ? [214, 214, 230] : (x * 7 + y * 3) % 23 === 0 ? [226, 226, 240] : [244, 241, 251];
      a[j] = c0[0]; a[j + 1] = c0[1]; a[j + 2] = c0[2];
    }
    c.putImageData(img, 0, 0);
    return n;
  }
  SS.pieceSprite = function (p, W, t, place) {
    var d = SS.DEF[p.id], key = SS.spriteKey(p, d, W, t) + '|' + (place.rot || 0);
    var cache = SPR.get(p.uid) || {};
    if (cache.key === key) return cache;
    // draw the piece at the origin (turn and wall side from its place) and keep its bounds
    var rot = place.rot || 0, sz = rot % 2 ? [d.d, d.w] : [d.w, d.d];
    var pts = [I.p(-.8, -.8, 0), I.p(sz[0] + .8, -.8, 0), I.p(sz[0] + .8, sz[1] + .8, 0), I.p(-.8, sz[1] + .8, 0)];
    var bb = SS.bounds(pts), top = bb[1] - (d.h || 40) - 16 - (place.zl || 0);
    // a PixelLab picture (spec 012): the canvas also holds the picture's own box, which may be a little bigger than the code's
    var art = SS.artPieceReady(d), ab = art ? SS.artPieceBox(d, p, rot, place.zl) : null;
    if (ab) { bb = [Math.min(bb[0], ab[0]), bb[1], Math.max(bb[2], ab[2]), Math.max(bb[3], ab[3])]; top = Math.min(top, ab[1] - 2); }
    var wpx = Math.ceil(bb[2] - bb[0]) + 8, hpx = Math.ceil(bb[3] - top) + 4;
    var cv = cache.cv && cache.cv.width === wpx && cache.cv.height === hpx ? cache.cv : document.createElement('canvas');
    cv.width = wpx; cv.height = hpx;
    var c = cv.getContext('2d'); c.clearRect(0, 0, wpx, hpx);
    var ox = Math.round(-bb[0] + 4), oy = Math.round(-top);
    c.save(); c.translate(ox, oy);
    var free = function (i) { return W ? W.spotFree(p, i) : true; };
    var drewArt = !!(art && SS.artPiece(c, d, p, rot, place.zl || 0, t, free));
    if (!drewArt) {   // the picture, or today's code drawing
      var M = SS.Model(c, d, p, { x: 0, y: 0, z: place.zl || 0, rot: rot }, t);
      d.draw(M, t, free);
      M.draw();
    }
    // a pictured outdoor bed or planter gets a snow cap in winter (its picture shows bare soil; minigames prompt Dec 11, Job 4):
    // the picture's own soil, found by filling out from the middle of its top, turns to snow, so it fits every picture and turn
    if (drewArt && d.garden && W && SS.outSeason() === 'winter' && !SS.shelteredPiece(W, p)) {
      var Ms = SS.Model(null, d, p, { x: 0, y: 0, z: 0, rot: rot }), sideU = Ms.p(0, 0, 0)[1] - Ms.p(0, 0, 1)[1];
      // the sides' height in the picture: the code's height scaled by how much wider the picture is than the code's footprint
      var fx = [Ms.p(0, 0, 0)[0], Ms.p(d.w, 0, 0)[0], Ms.p(d.w, d.d, 0)[0], Ms.p(0, d.d, 0)[0]], cw = Math.max.apply(null, fx) - Math.min.apply(null, fx);
      var abx = SS.artPieceBox(d, p, rot, place.zl), k = abx && cw > 0 ? (abx[2] - abx[0]) / cw : 1;
      var mid = Ms.p(d.w / 2, d.d / 2, (place.zl || 0) + (d.top || 9));
      snowSoil(c, wpx, hpx, Math.round(mid[0] + ox), Math.round(mid[1] + oy), Math.round((d.top || d.h || 9) * sideU * k), d.w * d.d > 1 ? 2 : 1);
    }
    if (p.messy && SS.TG && !(drewArt && /\.messy$/.test(SS.artPieceView(d, p, rot).view))) SS.TG.rumple(c, d, p, rot, place.zl || 0);   // an unmade bed: its picture's own state, or the code rumple over any bed
    c.restore();
    return SPR.set(p.uid, { key: key, cv: cv, ox: ox, oy: oy }, wpx * hpx);
  };
  SS.forgetSprite = function (uid) { SPR.del(uid); };

  // ---------- the whole scene ----------
  // o = {floor, walls: 'up'|'cut'|'down', t, look, agents: [...], ghost, glows: [{f, tiles, ok}], sel, hidden (uid), mode}
  // a piece's picture: at 2x and 3x zoom the smoothed copy (spec 015 part E), in the same box; its taps stay on the 1x picture
  function drawSp(c, sp, x, y) {
    var hi = SS.smoothHi(), big = hi && hi(sp.cv, sp.key);
    if (big) { c.imageSmoothingEnabled = false; c.drawImage(big, x, y, sp.cv.width, sp.cv.height); } else c.drawImage(sp.cv, x, y);
  }
  // Sharp at zoom (spec 015 part A): with o.zoom = { z, sx, sy } (the zoom, 2 or 3, and the world canvas point at the view's top
  // left), the room is drawn into c, a canvas the size of the view in screen game pixels, at the zoom's own resolution: every
  // world point lands where the 1x world canvas scaled by the camera would put it (rounded to a whole screen pixel), so depth
  // order, taps, bubbles and effects don't move. Only what's on screen is drawn. The floors below and the ground are kept in
  // their own layer at the zoom (the world's size times the zoom: at most about 2300 x 2100 on the largest lot at 3x, under
  // the iPhone's canvas limit), and given back at 1x. ZM holds the zoom while drawing; set() puts a world-canvas transform on.
  var BASE = {}, BASEZ = {}, ZM = null;
  function set(c, x, y) { if (ZM) c.setTransform(ZM.z, 0, 0, ZM.z, ZM.tx + x * ZM.z, ZM.ty + y * ZM.z); else c.setTransform(1, 0, 0, 1, x, y); }
  SS.drawScene = function (c, W, o) {
    var F = o.floor, t = o.t, look = o.look, Zo = o.zoom && o.zoom.z > 1 ? o.zoom : null;
    SS.setLot(W.lot);
    if (!Zo && (c.canvas.width !== WORLD[0] || c.canvas.height !== WORLD[1])) { c.canvas.width = WORLD[0]; c.canvas.height = WORLD[1]; }
    if (!Zo && BASEZ.cv && BASEZ.cv.width > 1) { BASEZ.cv.width = BASEZ.cv.height = 1; if (BASEZ.lawn) BASEZ.lawn.width = BASEZ.lawn.height = 1; BASEZ.key = BASEZ.lawnKey = null; }   // back at 1x: free the zoom layer
    ZM = Zo ? { z: Zo.z, tx: -Math.round(Zo.sx * Zo.z), ty: -Math.round(Zo.sy * Zo.z) } : null;
    SS.ZOOM = Zo ? Zo.z : 1;
    try { return drawSceneAt(c, W, o, F, t, look); } finally { ZM = null; SS.ZOOM = 1; c.setTransform(1, 0, 0, 1, 0, 0); }
  };
  function lawnLayer(L, W, look, F, zk) {
    var key = [look.snowGround.join(), WORLD.join(), OFF.join(), W.lot, SS.view.k, F > 0 ? 1 : 0, zk].join('|'); if (L.lawnKey === key) return;
    var b = L.lawn || (L.lawn = document.createElement('canvas')); b.width = WORLD[0] * zk; b.height = WORLD[1] * zk;
    var c = b.getContext('2d'); c.imageSmoothingEnabled = false; c.setTransform(zk, 0, 0, zk, OFF[0] * zk, OFF[1] * zk); drawLawn(c, W, look);
    if (F > 0) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(34,23,31,.55)'; c.fillRect(0, 0, b.width, b.height); }   // dimmed with the floors below
    L.lawnKey = key;
  }
  function drawSceneAt(c, W, o, F, t, look) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    set(c, OFF[0], OFF[1]);
    var hits = [];
    // the ground, the floor below (dimmed) and this floor's tiles only change when something is placed or the view
    // changes, so they're drawn once into a layer and reused (o.version counts changes to the home)
    var key = [F, o.version, look.snow ? 1 : 0, look.snowGround ? 1 : 0, W.pieces.length, SS.view.k, o.walls, o.ground ? JSON.stringify(o.ground).length : 0].join('|');
    var L = ZM ? BASEZ : BASE, zk = ZM ? ZM.z : 1; if (ZM) key += '|' + zk + (SS.SMOOTH_ON ? '' : 'p') + '|' + SS.artVersion();
    if (L.key !== key) {
      var b = L.cv || (L.cv = document.createElement('canvas')); b.width = WORLD[0] * zk; b.height = WORLD[1] * zk;
      var bc = b.getContext('2d'); bc.imageSmoothingEnabled = false; bc.setTransform(zk, 0, 0, zk, OFF[0] * zk, OFF[1] * zk);
      // in winter the lawn's snow is drawn on its own layer and put behind the home after the light, so it's the same color
      // as the street's snow at every hour (the light's tint made it sand; minigames prompt Dec 11, Job 4)
      // (spec 019: in every season; it has its own key, so a blend's steps redraw the lawn and not the home)
      L.snowLawn = !!look.snowGround;
      drawGround(bc, W, look, o.ground, L.snowLawn);
      if (F > 0) {
        // every floor below, with its walls always up, so the home reads as one solid building under the floor she's on, and
        // nothing of the rooms below shows through, whatever the walls button says for this floor (Keegan, Nov 29; Nov 26: an
        // upper floor over lower walls cut down looked like it floated)
        var below = {}; for (var kk in o) below[kk] = o[kk]; below.walls = 'up';
        for (var fb = 0; fb < F; fb++) drawFloorLayer(bc, W, fb, below, null, true);
        // dim everything drawn so far (the floors below and the ground)
        bc.save(); bc.setTransform(1, 0, 0, 1, 0, 0); bc.globalCompositeOperation = 'source-atop'; bc.fillStyle = 'rgba(34,23,31,.55)'; bc.fillRect(0, 0, b.width, b.height); bc.restore();
      }
      drawFloorTiles(bc, W, F, F * FH);
      L.key = key;
    }
    c.setTransform(1, 0, 0, 1, ZM ? ZM.tx : 0, ZM ? ZM.ty : 0); c.drawImage(L.cv, 0, 0); set(c, OFF[0], OFF[1]);
    // light: the time-of-day tint over the home, lifted by the lamps (spec 006 part A; spec 017, glow.js), or, with SS.LIGHTS off,
    // the old tint with the glow added on top
    var S = SS.LIGHTS ? lightScene(W, o) : null, dyn = [], z1 = ZM ? ZM.z : 1, view = { x: ZM ? -ZM.tx / z1 : 0, y: ZM ? -ZM.ty / z1 : 0, z: z1, w: c.canvas.width / z1, h: c.canvas.height / z1 };
    drawFloorLayer(c, W, F, S ? Object.assign({}, o, { shade: S.shade, view: view, dyn: dyn }) : o, hits, false, true);
    if (S) SS.lightDraw(c, W, o, S, dyn, view);
    else applyLight(c, W, F, o);
    if (L.snowLawn) { lawnLayer(L, W, look, F, zk); c.save(); c.setTransform(1, 0, 0, 1, ZM ? ZM.tx : 0, ZM ? ZM.ty : 0); c.globalCompositeOperation = 'destination-over'; c.drawImage(L.lawn, 0, 0); c.restore(); set(c, OFF[0], OFF[1]); }
    if (S) SS.lightOver(c, o, S, view);   // halos round what shines, and the front windows' warm patches over the snow
    if (SS.TG && !o.camera) { SS.TG.drawLight(c, W, F, F * FH); SS.TG.drawTop(c, W, F, F * FH); }   // a room's warm light, then hearts and props (together.js)
    c.setTransform(1, 0, 0, 1, 0, 0);
    return hits;
  }

  // what glow.js works a home's light out from: its things without people, drawn at 1x whatever the zoom
  function lightScene(W, o) {
    var zm = ZM, z = SS.ZOOM; ZM = null; SS.ZOOM = 1;
    try { return SS.lightScene(W, o, KIT); } finally { ZM = zm; SS.ZOOM = z; }
  }
  var KIT = { viewWalls: viewWalls, clipFront: clipFront, lightAt: lightAt, layer: drawFloorLayer,
    items: function (W, f, o) { var q = { floor: f, walls: o.walls, t: 0, look: Object.assign({}, o.look, { december: false }), hidden: o.hidden, only: [] }; drawFloorLayer(null, W, f, q, null, false, true); return q.only; },
    wallBulbs: function (s, Z, mode, look) { var out = []; if (look.december && s.back && wallHeight(s, mode) >= SS.WALL_UP) wallLights(s, Z, wallHeight(s, mode), function (x, y, i) { out.push({ x: Math.round(x - .5), y: Math.round(y - .5), i: i }); }); return out; } };
  // where December's lights hang along the top of a back wall, and each one's own beat
  function wallLights(s, Z, hi, fn) {
    for (var k2 = .15; k2 < 1; k2 += .3) {
      var dip = Math.abs(Math.sin((k2 + s.x + s.y) * 2.2)) * 4, h = Z + hi - 4 - dip, lp = s.axis === 'x' ? Q(s.x + k2, s.y + .07, h) : Q(s.x + .07, s.y + k2, h);
      fn(lp[0], lp[1], Math.round(k2 * 10) + s.x + s.y, k2);
    }
  }
  function drawFloorLayer(c, W, f, o, hits, dimmed, tilesDone) {
    var Z = f * FH, t = o.t, look = o.look, mode = o.walls;
    if (!tilesDone) drawFloorTiles(c, W, f, Z);
    // tile glows under a piece being placed (green fits, rose doesn't; a check or a cross too, so color isn't the only sign)
    if (!dimmed && o.glows) o.glows.forEach(function (g) {
      if (g.col) return;   // a glow of its own color goes on top of the rugs, below
      g.tiles.forEach(function (q) { poly(c, [P(q[0], q[1], Z), P(q[0] + 1, q[1], Z), P(q[0] + 1, q[1] + 1, Z), P(q[0], q[1] + 1, Z)], g.sel ? 'rgba(228,111,139,.25)' : g.ok ? 'rgba(143,208,140,.5)' : 'rgba(228,111,139,.45)', g.sel ? null : 'rgba(255,255,255,.85)'); });
    });
    var items = [];
    if (!o.only) {
    if (!dimmed && SS.TG) SS.TG.drawFloor(c, W, f, Z);   // small heaps on the floor (together.js)
    // rugs lie flat under everything
    W.pieces.forEach(function (p) {
      var d = W.def(p); if (p.f !== f || d.kind !== 'rug' || p.uid === o.hidden) return;
      var vq = SS.vplace(p.x, p.y, p.r || 0, d.w, d.d), sp = SS.pieceSprite(p, W, t, { rot: vq.rot }), q = Q(vq.x, vq.y, Z);
      drawSp(c, sp, Math.round(q[0] - sp.ox), Math.round(q[1] - sp.oy));
      if (hits) hits.push({ p: p, sp: sp, x: Math.round(q[0] - sp.ox), y: Math.round(q[1] - sp.oy), rug: true });
    });
    if (o.shade) StudioLightmap.lay(c, o.shade, o.view);   // every floor piece's soft shadow, over the rugs (spec 017, glow.js)
    // a ready chore's floor square (chores.js, SS.choreGlows): over the rugs, under people and furniture
    if (!dimmed && o.glows) o.glows.forEach(function (g) { if (g.col) g.tiles.forEach(function (q) { poly(c, [P(q[0], q[1], Z), P(q[0] + 1, q[1], Z), P(q[0] + 1, q[1] + 1, Z), P(q[0], q[1] + 1, Z)], g.col, g.edge || null); }); });
    }
    // walls
    // walls go in back to front, since the sort keeps the given order for walls side by side (engine/iso.js): by depth,
    // and at the same depth the far outside walls, the inside walls, then the near outside walls, so a near wall covers the end
    // of an inside wall in every turn.
    // Depth comes first because a room joined to the house has a far wall that stands nearer than the house's near wall (Dec 22)
    var rank = function (s) { return s.back ? 0 : s.ext ? 2 : 1; };
    viewWalls(W, f).slice().sort(function (a, b) { return (a.x + a.y) - (b.x + b.y) || rank(a) - rank(b); }).forEach(function (s) {
      var th = .07, H = wallHeight(s, mode);
      items.push({ kind: 'wall', s: s, plane: { axis: s.axis, at: s.axis === 'x' ? s.y : s.x }, x0: s.axis === 'x' ? s.x : s.x - th, x1: s.axis === 'x' ? s.x + 1 : s.x + th, y0: s.axis === 'x' ? s.y - th : s.y, y1: s.axis === 'x' ? s.y + th : s.y + 1, z0: Z, z1: Z + H,
        draw: function (c) { drawWall(c, W, s, Z, mode, look, t); } });
    });
    W.stairs.forEach(function (s) { if (s.floor === f) stairItems(W, SS.vstair(s), Z, items); });
    railItems(W, f, Z, items);
    // pieces
    var byUid = {};
    W.pieces.forEach(function (p) {
      var d = W.def(p); if (d.kind === 'rug' || W.floorOf(p) !== f || p.uid === o.hidden) return;
      if (p.host && o.hidden && isUnder(W, p, o.hidden)) return;
      var it = pieceItem(W, p, d, Z, t, mode);
      if (!it) return;
      byUid[p.uid] = it; items.push(it);
    });
    items.forEach(function (it) { if (it.p && it.p.host && byUid[it.p.host]) it.after = byUid[it.p.host]; });
    // people and cats. Their sort box is nearly a point where they stand (FB): what's drawn decides which other items they're
    // compared with (figure, below), the box only which is in front. A box .2 wide each side reached into the stairs beside
    // a cat walking along the flight, so the step nearer the foot counted as in front and its stringer cut the cat in half
    // (Keegan's bug, Dec 13, floor 2)
    var FB = .04, still = items.length;
    if (!dimmed && o.agents) o.agents.forEach(function (a) {
      if (a.hidden || (a.f !== f && !(a.climb && a.climb.floor + 1 === f))) return;   // hidden: behind a shut door (together.js)
      var at = a.at || { x: a.x, y: a.y };
      var vc = SS.vxy(at.x, at.y);
      var it = { kind: 'agent', a: a, x0: vc[0] - FB, x1: vc[0] + FB, y0: vc[1] - FB, y1: vc[1] + FB, z0: Z + (a.z || 0), z1: Z + (a.z || 0) + 30, draw: function (c) { a.draw(c, P(at.x, at.y, Z + (a.z || 0))); } };
      if (a.on && byUid[a.on]) it.after = byUid[a.on];
      // a person's or a cat's picture is far wider than its box: what's drawn sorts it against everything (engine/iso.js figure),
      // so two people side by side on a sofa draw nearest last (Keegan's bug, Dec 13: he drew over Sarah, who sat in front)
      var fp = P(at.x, at.y, Z + (a.z || 0)), cat = a.kind === 'cat';
      it.figure = true; it.drawn = [fp[0] - (cat ? 10 : 11), fp[1] - (cat ? 18 : 44), fp[0] + (cat ? 10 : 11), fp[1] + (a.z || 0) + 3];
      // taps keep the box .2 wide each side and 30 px tall they always had (SS.pick)
      var hz0 = Z + (a.z || 0), hb = SS.bounds([Q(vc[0] - .2, vc[1] - .2, hz0 + 30), Q(vc[0] + .2, vc[1] - .2, hz0 + 30), Q(vc[0] + .2, vc[1] + .2, hz0), Q(vc[0] - .2, vc[1] + .2, hz0), Q(vc[0] + .2, vc[1] + .2, hz0 + 30), Q(vc[0] - .2, vc[1] + .2, hz0 + 30), Q(vc[0] + .2, vc[1] - .2, hz0)]);
      it.hit = hb;
      items.push(it);
    });
    if (!dimmed && o.ghost && o.ghost.f === f) items.push(o.ghost.item(Z));
    if (!dimmed && SS.TG && !o.only) SS.TG.items(W, f, Z, items, byUid);   // a pair picture in bed, a smoke (together.js)
    // project and sort
    items.forEach(function (it, n) {
      it.moving = n >= still;
      var pts = [Q(it.x0, it.y0, it.z1), Q(it.x1, it.y0, it.z1), Q(it.x1, it.y1, it.z0), Q(it.x0, it.y1, it.z0), Q(it.x1, it.y1, it.z1), Q(it.x0, it.y1, it.z1), Q(it.x1, it.y0, it.z0)];   // the boxes are already in the view
      var bb = SS.bounds(pts); it.l = bb[0]; it.t = bb[1]; it.r = bb[2]; it.b = bb[3];
      // a piece's drawing can spill past its box (a plant's leaves, a lamp's shade, an easel's legs): against walls, sort by
      // what's drawn
      if (it.kind === 'piece') it.drawn = [Math.min(it.l, it.dx), Math.min(it.t, it.dy), Math.max(it.r, it.dx + it.sp.cv.width), Math.max(it.b, it.dy + it.sp.cv.height)];
    });
    if (o.only) { StudioIso.sort(items).forEach(function (it) { o.only.push(it); }); return; }
    StudioIso.sort(items).forEach(function (it) {
      if (o.dyn && it.moving) o.dyn.push({ draw: function (x) { if (it.kind === 'piece') x.drawImage(it.sp.cv, it.dx, it.dy); else it.draw(x); }, box: it.drawn || [it.l, it.t, it.r, it.b], in: insideHome(W, f, it) });
      else if (o.dyn && it.kind === 'piece' && SS.glowsOf(W.def(it.p), it.p)) o.dyn.push({ em: it });
      if (it.kind === 'piece') {
        var sp = it.sp;
        if (it.clip) { c.save(); clipFront(c, it.clip); drawSp(c, sp, it.dx, it.dy); c.restore(); } else drawSp(c, sp, it.dx, it.dy);
        if (o.sel === it.p.uid) { c.save(); c.globalCompositeOperation = 'source-atop'; c.restore(); }
        if (hits) hits.push({ p: it.p, sp: sp, x: it.dx, y: it.dy });
      } else it.draw(c);
      if (it.kind === 'agent' && hits) { if (it.a.lieHits) it.a.lieHits.forEach(function (b) { hits.push({ agent: it.a, box: b, lie: true }); }); else hits.push({ agent: it.a, box: it.hit || [it.l, it.t, it.r, it.b] }); }   // in bed: the head and the covers (bednight.js)
    });
  }
  // the front walls (as the view sees them) a floor piece stands against: its picture is clipped at each one's outer face along
  // the floor, so a picture a little bigger than its tiles never hangs out over the wall (minigames prompt Dec 11, Job 6: the
  // bath tub's feet over the bricks). Nothing inside the room reaches below that line on screen, so only what pokes out goes
  function frontWalls(W, p, ft, Z) {
    var f = W.floorOf(p) || 0, k = SS.view.k, vf = SS.vrect(ft[0], ft[1], ft[2], ft[3]), out = null;
    var roomAt = function (vx, vy) { var w = SS.vxy(vx, vy, (4 - k) % 4); return W.room(f, Math.floor(w[0]), Math.floor(w[1])) || null; };
    for (var vy = vf[1] + .5; vy < vf[3]; vy++) if (roomAt(vf[2] - .5, vy) !== roomAt(vf[2] + .5, vy)) { (out = out || { Z: Z }).x = vf[2] + .07; break; }
    for (var vx = vf[0] + .5; vx < vf[2]; vx++) if (roomAt(vx, vf[3] - .5) !== roomAt(vx, vf[3] + .5)) { (out = out || { Z: Z }).y = vf[3] + .07; break; }
    return out;
  }
  function clipFront(c, cl) {   // keep what's above each front wall's floor line on screen
    var half = function (a, b) { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(b[0], b[1] - 4000); c.lineTo(a[0], a[1] - 4000); c.closePath(); c.clip(); };
    if (cl.x !== undefined) half(Q(cl.x, -200, cl.Z), Q(cl.x, 200, cl.Z));
    if (cl.y !== undefined) half(Q(-200, cl.y, cl.Z), Q(200, cl.y, cl.Z));
  }
  function insideHome(W, f, it) { var q = SS.vinv((it.x0 + it.x1) / 2, (it.y0 + it.y1) / 2); return !!W.room(f, Math.floor(q[0]), Math.floor(q[1])); }
  SS.clipFront = clipFront;   // someone in bed is clipped with the bed (bednight.js)
  function isUnder(W, p, uid) { var h = W.hostOf(p); return !!h && (h.uid === uid || isUnder(W, h, uid)); }
  function pieceItem(W, p, d, Z, t, mode) {
    // every piece is drawn at its own turn plus the view's, from its footprint's corner as the view sees it (view.js)
    if (p.wall) {
      var s = W.seg(p.f, p.wall[0], p.wall[1], p.wall[2]);
      if (!s || wallHeight(SS.vseg(s), mode) < SS.WALL_UP) return null;   // wall pieces go with their wall when it's cut down
      var wp = W.wallPlace(p), vw = SS.vplace(wp.x, wp.y, wp.rot, d.w, d.d);
      var sp0 = SS.pieceSprite(p, W, t, { rot: vw.rot }), q0 = Q(vw.x, vw.y, Z + wp.z);
      // for sorting, a wall piece lies flat against its own side of its wall, so anything standing in the room in front of it
      // (a counter under a window, a fridge beside it) always draws over it. Curtains hang a little past the window each side.
      var ax = p.wall[2] === 'x', wl = ax ? p.wall[1] : p.wall[0], along = ax ? p.wall[0] : p.wall[1], pad = d.window ? .2 : 0;
      var nb = (p.side || 1) < 0 ? [wl - .06, wl] : [wl, wl + .06], a0 = along - pad, a1 = along + d.w + pad;
      var vb = ax ? SS.vrect(a0, nb[0], a1, nb[1]) : SS.vrect(nb[0], a0, nb[1], a1);
      return { kind: 'piece', p: p, rot: vw.rot, sp: sp0, dx: Math.round(q0[0] - sp0.ox), dy: Math.round(q0[1] - sp0.oy), x0: vb[0], x1: vb[2], y0: vb[1], y1: vb[3], z0: Z + wp.z, z1: Z + wp.z + d.h };
    }
    if (p.host) {
      var host = W.hostOf(p), pos = W.spotPos(host, p.spot), vh = SS.vplace(pos.x - .5, pos.y - .5, p.r || 0, d.w, d.d), vc = SS.vxy(pos.x, pos.y);
      var sp1 = SS.pieceSprite(p, W, t, { rot: vh.rot }), q1 = Q(vh.x, vh.y, Z + pos.z);
      return { kind: 'piece', p: p, rot: vh.rot, sp: sp1, dx: Math.round(q1[0] - sp1.ox), dy: Math.round(q1[1] - sp1.oy), x0: vc[0] - .15, x1: vc[0] + .15, y0: vc[1] - .15, y1: vc[1] + .15, z0: Z + pos.z, z1: Z + pos.z + d.h };
    }
    var vq = SS.vplace(p.x, p.y, p.r || 0, d.w, d.d), sp = SS.pieceSprite(p, W, t, { rot: vq.rot }), q = Q(vq.x, vq.y, Z), ft = W.foot(p);
    // the sort box sits inside the walls' thickness (.07 each side), so a piece pushed against a wall never overlaps it and
    // always sorts on the right side of it (Keegan's playtest, Nov 26: pieces by the front walls drew over them with walls up)
    var ins = d.kind === 'small' ? .3 : .1, vb2 = SS.vrect(ft[0] + ins, ft[1] + ins, ft[2] - ins, ft[3] - ins);
    return { kind: 'piece', p: p, rot: vq.rot, sp: sp, dx: Math.round(q[0] - sp.ox), dy: Math.round(q[1] - sp.oy), x0: vb2[0], x1: vb2[2], y0: vb2[1], y1: vb2[3], z0: Z, z1: Z + (d.h || 20), clip: frontWalls(W, p, ft, Z) };
  }

  // ---------- light ----------
  var MASK = null;
  function maskCanvas(w, h) { if (!MASK || MASK.width !== w || MASK.height !== h) { MASK = document.createElement('canvas'); MASK.width = w; MASK.height = h; } return MASK; }
  function applyLight(c, W, F, o) {
    var L = o.look;
    if (L.tint) { // multiply the light's color over what's drawn (masked, so empty parts of the world canvas stay empty)
      var m = maskCanvas(c.canvas.width, c.canvas.height), mc = m.getContext('2d');
      mc.globalCompositeOperation = 'copy'; mc.fillStyle = L.tint; mc.fillRect(0, 0, m.width, m.height);
      mc.globalCompositeOperation = 'destination-in'; mc.drawImage(c.canvas, 0, 0);
      c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.drawImage(m, 0, 0); c.restore();
    }
    // lamp glow: soft warm pools, much stronger in the dark (look-iso-v1's lamp glow)
    var k = L.glow;
    if (k <= 0) return;
    c.save(); c.globalCompositeOperation = 'lighter';
    W.pieces.forEach(function (p) {
      var d = W.def(p); if (!d.light || !p.lit || W.floorOf(p) !== F) return;
      var pos = lightAt(W, p, d, d.light, F * FH);
      var a = (.2 + .03 * Math.sin(o.t / 3 + p.uid)) * k, r = d.light.r * (.8 + .5 * Math.min(1.2, k));
      var g = c.createRadialGradient(pos[0], pos[1], 2, pos[0], pos[1] + 10, r); g.addColorStop(0, 'rgba(255,200,120,' + a + ')'); g.addColorStop(1, 'rgba(255,200,120,0)');
      c.fillStyle = g; c.fillRect(pos[0] - r, pos[1] - r, r * 2, r * 2 + 10);
    });
    c.restore();
  }
  // where a piece's light is on the world canvas: L its light (u, v, h in the piece)
  function lightAt(W, p, d, L, Z) {
    var pos;
      if (p.host) { var sp = W.spotPos(W.hostOf(p), p.spot); pos = P(sp.x, sp.y, Z + sp.z + L.h); }
      else if (p.wall) { var wp = W.wallPlace(p), Mw = SS.Model(null, d, p, { x: wp.x, y: wp.y, rot: wp.rot }), qw = Mw.wp(L.u, L.v); pos = P(qw[0], qw[1], Z + wp.z + L.h); }
      else { var M = SS.Model(null, d, p, { x: p.x, y: p.y, rot: p.r || 0 }); var q = M.wp(L.u, L.v); pos = P(q[0], q[1], Z + L.h); }
    return pos;
  }

  // ---------- picking ----------
  // what's under a world point: a person or cat, then a piece (by its drawn pixels, front first), else nothing
  SS.pick = function (hits, wx, wy, opts) {
    opts = opts || {};
    // a person or a cat is small and drawn in front: with opts.near (a finger's tap) its box reaches about 4 points further
    // all round, ahead of the piece behind it (post-switch sweep F 89)
    var px = opts.near ? Math.max(2, opts.near * .9) : 2, py = opts.near ? opts.near * .9 : 0;
    for (var i = hits.length - 1; i >= 0; i--) {
      var h = hits[i];
      if (h.agent) { if (opts.noAgents) continue; var b = h.box; if (wx >= b[0] - px && wx <= b[2] + px && wy >= b[1] - py && wy <= b[3] + py) return { agent: h.lie ? nearestLying(hits, wx, wy) : h.agent }; continue; }
      // a gift is small: its tap area is at least 16 x 16 round its foot, wherever nothing in front of it was hit (first-20-minutes Job 2)
      if (h.p && h.p.id === 'christmas-gift' && h.sp.ox !== undefined && Math.abs(wx - (h.x + h.sp.ox)) <= 8 && wy >= h.y + h.sp.oy - 14 && wy <= h.y + h.sp.oy + 2) return { piece: h.p };
      var lx = Math.floor(wx - h.x), ly = Math.floor(wy - h.y);
      if (lx < 0 || ly < 0 || lx >= h.sp.cv.width || ly >= h.sp.cv.height) continue;
      if (!h.sp.alpha) { h.sp.alpha = h.sp.cv.getContext('2d').getImageData(0, 0, h.sp.cv.width, h.sp.cv.height).data; h.sp.aw = h.sp.cv.width; }
      var hit = false;
      for (var dx = -1; dx <= 1 && !hit; dx++) for (var dy = -1; dy <= 1 && !hit; dy++) { var X = lx + dx, Y = ly + dy; if (X >= 0 && Y >= 0 && X < h.sp.aw && Y < h.sp.cv.height && h.sp.alpha[(Y * h.sp.aw + X) * 4 + 3] > 60) hit = true; }
      if (hit) return { piece: h.p };
    }
    return opts.near ? nearest(hits, wx, wy, opts) : null;
  };
  // side by side in bed, a finger's wider reach covers both of them: the one whose head or covers are nearest
  function nearestLying(hits, wx, wy) {
    var best = null, bd = 1e9;
    for (var i = hits.length - 1; i >= 0; i--) { var h = hits[i]; if (!h.lie) continue; var b = h.box, d = Math.hypot(Math.max(b[0] - wx, 0, wx - b[2]), Math.max(b[1] - wy, 0, wy - b[3])); if (d < bd) { bd = d; best = h.agent; } }
    return best;
  }
  // a tap that lands on nothing, just beside a cat, a person or a piece, picks the nearest of them, never the floor beside it:
  // a person or a cat within opts.near world pixels (about 8 points on her phone) first, then the closest piece within 3/5 of
  // that (about 5 points), so a tap on the open floor next to furniture still walks her there (spec 014 phone test, check 8;
  // post-switch sweep F 89, Dec 9)
  function nearest(hits, wx, wy, opts) {
    var r = opts.near, best = null, bd = 1e9;
    if (!opts.noAgents) for (var i = hits.length - 1; i >= 0; i--) {
      var h = hits[i]; if (!h.agent) continue; var b = h.box;
      var dx = Math.max(b[0] - 2 - wx, 0, wx - b[2] - 2), dy = Math.max(b[1] - wy, 0, wy - b[3]), d = Math.max(dx, dy);
      if (d <= r * 1.25 && d < bd) { bd = d; best = { agent: h.agent }; }
    }
    if (best) return best;
    r = r * .6; var R = Math.ceil(r);
    for (var j = hits.length - 1; j >= 0; j--) {
      var q = hits[j]; if (q.agent || !q.sp || !q.sp.cv) continue;
      var lx = Math.floor(wx - q.x), ly = Math.floor(wy - q.y), cw = q.sp.cv.width, chh = q.sp.cv.height;
      if (lx < -R || ly < -R || lx >= cw + R || ly >= chh + R) continue;
      if (!q.sp.alpha) { q.sp.alpha = q.sp.cv.getContext('2d').getImageData(0, 0, cw, chh).data; q.sp.aw = cw; }
      for (var yy = Math.max(0, ly - R); yy <= Math.min(chh - 1, ly + R); yy++) for (var xx = Math.max(0, lx - R); xx <= Math.min(cw - 1, lx + R); xx++) {
        if (q.sp.alpha[(yy * q.sp.aw + xx) * 4 + 3] <= 60) continue;
        var dd = Math.hypot(xx - lx, yy - ly); if (dd <= r && dd < bd - .01) { bd = dd; best = { piece: q.p }; }
      }
    }
    return best;
  }
})();
