// Sarah's Sim: the neighbors' special sets (spec 008 part B; bible, The block), from mockups/sets-v1 (approved Dec 2).
// The rows are the sheet's, copied in: detail level C, Rich, props that switch off, light from the upper left.
//   Soft nursery (Marco and Jules): crib, cloud mobile, rocking chair, cloud rug
//   Artist loft (Theo): studio easel, paint-splattered rug, hanging gallery wall, loft daybed
//   Cozy calm (Priya): blackout curtains, wingback reading chair, tea cart, Biscuit's dog bed
// and Dot's redrawn potting bench and wicker chair, which take the place of the rows of the same id in visitors.js.
// Unlocks (visitors.js, SS.setLocked): one piece at visit 2, the rest when their home is done (the stories, neighbors2.js).
// In Sandbox every set is open.
(function () {
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; SS.CATALOG.push(def); SS.DEF[def.id] = def; return def; }
  function r(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function line(c, a, b, col, w) { SS.line(c, a, b, col, w); }
  function legs(M, u0, v0, u1, v1, s, h, part, z) { [[u0, v0], [u1 - s, v0], [u0, v1 - s], [u1 - s, v1 - s]].forEach(function (q) { M.box(q[0], q[1], s, s, h, z || 0, part, { hi: false }); }); }
  function cushion(M, u, v, w, d, h, z, part) { var b = M.box(u, v, w, d, h, z, part); M.on(b, function (c) { var q = M.p(u + w / 2, v + d / 2, z + h); r(c, q[0] - 3, q[1], 6, 1, 'rgba(255,255,255,.4)'); }); return b; }
  // a flat shape on the floor from local points [[u, v], ...]: fill, outline, and an inner line
  function flat(c, M, pts, h, fill, edge, inner) {
    var P = pts.map(function (q) { return M.p(q[0], q[1], h); });
    c.beginPath(); c.moveTo(P[0][0], P[0][1]); for (var i = 1; i < P.length; i++) c.lineTo(P[i][0], P[i][1]); c.closePath();
    c.fillStyle = fill; c.fill(); c.strokeStyle = edge; c.lineWidth = 1; c.stroke();
    if (inner) { c.save(); c.clip(); inner(); c.restore(); }
  }
  function cloudPts(cu, cv, s) { // a cloud outline in local space: five bumps
    var pts = [], bumps = [[-.55, .1, .32], [-.22, -.25, .38], [.22, -.28, .36], [.55, .05, .33], [0, .3, .42]];
    for (var a = 0; a < 64; a++) {
      var ang = a / 64 * Math.PI * 2, best = 0;
      bumps.forEach(function (b) { // the farthest point of any bump along this direction
        var dx = Math.cos(ang), dy = Math.sin(ang), bx = b[0], by = b[1], rr = b[2];
        var t1 = dx * bx + dy * by, disc = t1 * t1 - (bx * bx + by * by - rr * rr); if (disc >= 0) best = Math.max(best, t1 + Math.sqrt(disc));
      });
      pts.push([cu + Math.cos(ang) * best * s, cv + Math.sin(ang) * best * s * .8]);
    }
    return pts;
  }

  // =================== Soft nursery: Marco and Jules ===================
  add({ id: 'nursery-crib', name: 'Crib', tab: 'beds', set: 'marco-jules', w: 2, d: 1, kind: 'floor', h: 32, price: 380, nap: true,
    parts: [['wood', 'wood'], ['bedding', 'fab']],
    swatches: [{ wood: '#e2bf92', bedding: '#f3d38a' }, { wood: '#fff1e2', bedding: '#9cc1b6' }, { wood: '#9cc1b6', bedding: '#fff6ea' }, { wood: '#8e5a37', bedding: '#f39bb0' }],
    draw: function (M, t) {
      var Wd = M.ramp('wood');
      M.shadow(.04, .06, 1.92, .9);
      // the two ends: solid panels with a soft arch and a little star cut out
      [0.04, 1.84].forEach(function (u0, i) {
        var e = M.box(u0, .06, .12, .88, 24, 0, 'wood');
        M.on(e, function (c) { if (!M.vis(i ? '+u' : '-u') && !M.vis('+v')) return; var q = M.p(u0 + .06, .5, 19); r(c, q[0] - 1, q[1] - 1, 3, 3, Wd[2]); r(c, q[0], q[1] - 2, 1, 5, Wd[2]); r(c, q[0] - 2, q[1], 5, 1, Wd[2]); });
        M.box(u0 + .01, .3, .1, .4, 3, 24, 'wood');   // the arched cap on top of each end
      });
      M.box(.16, .1, 1.68, .8, 3, 6, 'wood');          // the base under the mattress
      cushion(M, .18, .12, 1.64, .76, 5, 9, 'bedding');
      // slats, back and front, with a rail on top
      for (var k = 0; k < 6; k++) { var u = .3 + k * .26; M.box(u, .07, .04, .04, 10, 9, 'wood', { hi: false, line: false }); M.box(u, .9, .04, .04, 10, 9, 'wood', { hi: false, line: false }); }
      M.box(.16, .06, 1.68, .06, 2, 19, 'wood'); M.box(.16, .88, 1.68, .06, 2, 19, 'wood');
      if (M.props()) {
        var q = M.box(1.1, .2, .6, .55, 2, 14, '#fff6ea', { tex: 'fab' });   // a folded patchwork quilt
        M.on(q, function (c) { [[1.15, .3, '#f39bb0'], [1.4, .3, '#9cc1b6'], [1.15, .55, '#f3d38a'], [1.4, .55, '#c8a6d8']].forEach(function (s) { var a = M.p(s[0], s[1], 16); r(c, a[0] - 2, a[1] - 1, 4, 2, s[2]); }); });
        M.box(.3, .22, .35, .25, 3, 14, '#fff6ea', { tex: 'fab' });             // a little pillow
        M.spr(.7, .5, 14, function (c, x, y) {                                    // a plush bunny, sitting up
          r(c, x - 3, y - 7, 7, 7, '#3b2430'); r(c, x - 2, y - 6, 5, 6, '#e8dccd'); r(c, x - 2, y - 6, 2, 5, '#fff6ea');
          r(c, x - 3, y - 12, 2, 6, '#3b2430'); r(c, x - 2, y - 11, 1, 5, '#f6d0dc'); r(c, x + 1, y - 13, 2, 7, '#3b2430'); r(c, x + 2, y - 12, 1, 5, '#f6d0dc');
          r(c, x - 1, y - 5, 1, 1, '#3b2430'); r(c, x + 1, y - 5, 1, 1, '#3b2430'); r(c, x, y - 4, 1, 1, '#e46f8b');
        }, [.12, 14]);
      }
    } });

  add({ id: 'cloud-mobile', name: 'Cloud mobile', tab: 'wall', set: 'marco-jules', w: 1, d: .5, kind: 'wall', mount: 20, h: 30, price: 120, moves: 'sway', anim: 24,
    parts: [['arm', 'wood'], ['clouds', 'plain']],
    swatches: [{ arm: '#fff1e2', clouds: '#fff6ea' }, { arm: '#cf9d68', clouds: '#cfe3dc' }, { arm: '#9cc1b6', clouds: '#fbe9e2' }, { arm: '#8e5a37', clouds: '#f3d38a' }],
    draw: function (M, t) {
      M.box(.4, 0, .2, .06, 10, 16, 'arm');                 // the wall plate
      M.box(.46, .02, .08, .44, 3, 24, 'arm');              // the arm reaching out from the wall
      M.spr(.5, .44, 0, function (c, x, y) {
        var A = M.ramp('arm'), Cl = M.ramp('clouds'), sw = Math.sin(t / 4) * 1.5;
        line(c, [x, y - 24], [x, y - 20], A[2]);
        // the hoop, seen from the side, turning slowly
        c.strokeStyle = A[2]; c.beginPath(); c.ellipse(x, y - 19, 10, 3, 0, 0, 7); c.stroke(); c.strokeStyle = A[0]; c.beginPath(); c.ellipse(x, y - 19, 10, 3, 0, Math.PI, 2 * Math.PI); c.stroke();
        [[-9, 9, 'cloud'], [-3, 13, 'moon'], [4, 8, 'star'], [9, 12, 'cloud']].forEach(function (h, i) {
          var hx = Math.round(x + h[0] + sw * (i % 2 ? 1 : -1)), hy = y - 19 + h[1];
          line(c, [x + h[0], y - 19], [hx, hy - 3], 'rgba(107,66,80,.6)');
          if (h[2] === 'cloud') { r(c, hx - 4, hy - 2, 9, 4, '#3b2430'); r(c, hx - 2, hy - 4, 5, 2, '#3b2430'); r(c, hx - 3, hy - 1, 7, 2, Cl[1]); r(c, hx - 1, hy - 3, 3, 2, Cl[0]); r(c, hx - 3, hy - 2, 2, 1, Cl[0]); r(c, hx + 1, hy, 3, 1, Cl[2]); }
          else if (h[2] === 'moon') { r(c, hx - 2, hy - 3, 4, 6, '#3b2430'); r(c, hx - 1, hy - 2, 2, 4, '#f3d38a'); r(c, hx + 1, hy - 1, 1, 2, '#f3d38a'); r(c, hx - 1, hy - 2, 1, 1, '#fff3c4'); }
          else { r(c, hx - 1, hy - 3, 3, 7, '#e7b75f'); r(c, hx - 3, hy - 1, 7, 3, '#e7b75f'); r(c, hx, hy - 2, 1, 2, '#fff3c4'); r(c, hx - 2, hy, 1, 1, '#c78f3e'); }
        });
      }, [.3, 26]);
    } });

  add({ id: 'rocking-chair', name: 'Rocking chair', tab: 'seating', set: 'marco-jules', w: 1, d: 1, kind: 'floor', h: 34, price: 300, use: 'chair', seat: 14, nap: true,
    parts: [['wood', 'wood'], ['cushion', 'fab']],
    swatches: [{ wood: '#e2bf92', cushion: '#f39bb0' }, { wood: '#fff1e2', cushion: '#9cc1b6' }, { wood: '#9cc1b6', cushion: '#f3d38a' }, { wood: '#55311d', cushion: '#9cc1b6' }],
    draw: function (M, t) {
      var Wd = M.ramp('wood');
      M.shadow(.08, .02, .84, .98);
      // the rockers: two curved runners along each side
      M.spr(.5, .5, 0, function (c) {
        [.14, .86].forEach(function (u) { var prev = null; for (var k = 0; k <= 12; k++) { var v = -.08 + k * .1, hgt = Math.pow((v - .5) * 2, 2) * 4; var q = M.p(u, v, hgt); if (prev) { line(c, prev, q, '#3b2430', 4); line(c, [prev[0], prev[1] - 1], [q[0], q[1] - 1], Wd[0], 1); line(c, [prev[0], prev[1]], [q[0], q[1]], Wd[1], 1); } prev = q; } });
      }, [.5, 6]);
      legs(M, .12, .2, .88, .9, .07, 9, 'wood', 2);
      M.box(.16, .24, .68, .66, 3, 10, 'wood');                     // the seat
      M.box(.16, .84, .68, .06, 6, 4, 'wood');                      // a solid front panel under the seat
      cushion(M, .2, .28, .6, .58, 3, 13, 'cushion');
      // the back: two tall posts, four spindles and a curved top rail
      M.box(.14, .18, .08, .08, 22, 12, 'wood'); M.box(.78, .18, .08, .08, 22, 12, 'wood');
      for (var k = 0; k < 4; k++) M.box(.29 + k * .13, .2, .04, .04, 18, 13, 'wood', { hi: false, line: false });
      var top = M.box(.12, .16, .76, .1, 4, 30, 'wood');
      M.on(top, function (c) { var a = M.p(.2, .2, 34), b = M.p(.8, .2, 34); line(c, a, b, Wd[0]); });
      // arms above the cushion, each on a front post, ending in a little scroll
      [.12, .8].forEach(function (u) { M.box(u, .86, .08, .06, 10, 12, 'wood'); var a = M.box(u, .24, .08, .66, 2, 21, 'wood'); M.on(a, function (c) { var q = M.p(u + .04, .9, 22); r(c, q[0] - 1, q[1] - 2, 3, 3, Wd[2]); r(c, q[0], q[1] - 1, 1, 1, Wd[0]); }); });
      if (M.props()) { // a knitted blanket over the back
        var b = M.box(.3, .12, .4, .08, 7, 24, '#c8a6d8', { tex: 'fab' });
        M.on(b, function (c) { for (var k2 = 0; k2 < 3; k2++) { var q = M.p(.36 + k2 * .12, .2, 25); r(c, q[0], q[1], 1, 2, '#9a7bb4'); } });
      }
    } });

  add({ id: 'cloud-rug', name: 'Cloud rug', tab: 'rugs', set: 'marco-jules', w: 2, d: 2, kind: 'rug', h: 1, price: 160,
    parts: [['rug', 'fab']],
    swatches: [{ rug: '#cfe3dc' }, { rug: '#fff6ea' }, { rug: '#fbe9e2' }, { rug: '#f3d38a' }],
    draw: function (M) {
      M.spr(1, 1, 0, function (c) {
        var Rg = M.ramp('rug');
        flat(c, M, cloudPts(1, 1.05, 1.15), 0, 'rgba(90,45,40,.22)', 'rgba(0,0,0,0)');      // a soft shadow edge
        flat(c, M, cloudPts(1, 1, 1.15), 1, Rg[1], 'rgba(59,36,48,.85)', function () {
          flat(c, M, cloudPts(.95, .92, .95), 1, Rg[0], 'rgba(0,0,0,0)');                  // the light, plush middle
          for (var k = 0; k < 40; k++) { var q = M.p(.25 + (k * .37) % 1.5, .4 + (k * .61) % 1.25, 1); r(c, q[0], q[1], 1, 1, 'rgba(0,0,0,.07)'); } // tufts
        });
        flat(c, M, cloudPts(1, 1, 1.02), 1, 'rgba(0,0,0,0)', Rg[2]);                          // a stitched line inside the edge
      }, [1, 2]);
    } });

  // =================== Artist loft: Theo ===================
  add({ id: 'studio-easel', name: 'Studio easel', tab: 'decor', set: 'theo', w: 1, d: 1, kind: 'floor', h: 58, price: 240, use: 'easel',
    parts: [['wood', 'wood'], ['canvas', 'plain']],
    swatches: [{ wood: '#cf9d68', canvas: '#fff6ea' }, { wood: '#8e5a37', canvas: '#fff6ea' }, { wood: '#55311d', canvas: '#f6ead0' }, { wood: '#fff1e2', canvas: '#fff6ea' }],
    draw: function (M, t) {
      M.eshadow(.5, .55, 11);
      M.spr(.5, .55, 0, function (c, x, y) {
        var W = M.ramp('wood'), Cv = M.ramp('canvas');
        // an H-frame studio easel: two uprights, a cross bar, a back leg and a tray
        line(c, [x - 9, y + 1], [x - 6, y - 54], '#3b2430', 3); line(c, [x - 9, y + 1], [x - 6, y - 54], W[0], 1);
        line(c, [x + 9, y + 1], [x + 6, y - 54], '#3b2430', 3); line(c, [x + 9, y + 1], [x + 6, y - 54], W[1], 1);
        line(c, [x + 1, y - 46], [x + 4, y + 4], '#3b2430', 2); line(c, [x + 1, y - 46], [x + 4, y + 4], W[2], 1);
        r(c, x - 11, y - 6, 22, 3, '#3b2430'); r(c, x - 10, y - 6, 20, 1, W[0]); r(c, x - 10, y - 5, 20, 1, W[1]);
        // paint splatters on the legs
        [[-8, -3, '#e46f8b'], [7, -9, '#f3d38a'], [-7, -14, '#7fa7a0'], [8, -2, '#9a7bb4']].forEach(function (s) { r(c, x + s[0], y + s[1], 1, 1, s[2]); });
        // the tray, with a paint box and jars of brushes
        r(c, x - 12, y - 22, 24, 3, '#3b2430'); r(c, x - 11, y - 22, 22, 1, W[0]); r(c, x - 11, y - 21, 22, 1, W[1]);
        if (M.props()) {
          r(c, x - 10, y - 26, 4, 4, '#3b2430'); r(c, x - 9, y - 25, 2, 3, '#cfe3dc'); line(c, [x - 8, y - 25], [x - 9, y - 31], '#8e5a37'); line(c, [x - 8, y - 25], [x - 6, y - 30], '#c78f3e'); r(c, x - 10, y - 32, 2, 2, '#e46f8b');
          r(c, x + 4, y - 25, 7, 3, '#3b2430'); [['#e46f8b', 5], ['#f3d38a', 7], ['#7fa7a0', 9]].forEach(function (p) { r(c, x + p[1], y - 24, 1, 1, p[0]); });
          r(c, x - 15, y - 21, 3, 7, '#3b2430'); r(c, x - 14, y - 20, 2, 6, '#e8dccd'); r(c, x - 14, y - 17, 2, 1, '#e46f8b'); // a rag over the end
        }
        // the big canvas: one of his plant paintings, half done
        r(c, x - 13, y - 51, 26, 29, '#3b2430'); r(c, x - 12, y - 50, 24, 27, Cv[1]); r(c, x - 12, y - 50, 24, 2, Cv[0]);
        var work = M.inst && M.inst.work, st = work === undefined ? 4 : work === true ? 3 : work || 0;   // painting on it: blank, then 3 steps (action-poses-v2)
        if (st >= 1) {   // 1: the wall and the sunny sill
        r(c, x - 12, y - 48, 24, 12, '#f3d2c4'); r(c, x - 12, y - 36, 24, 13, '#e7b75f'); r(c, x - 12, y - 36, 24, 1, '#c78f3e');   // a wall and a sunny sill
        }
        if (st >= 2) {   // 2: the pot and the leaves
        r(c, x - 7, y - 33, 6, 6, '#d98a6f'); r(c, x - 7, y - 33, 6, 1, '#e8a28c');                                                  // a pot
        [[-8, -40, 4], [-5, -44, 3], [-2, -39, 3], [-10, -37, 3]].forEach(function (l) { r(c, x + l[0], y + l[1], l[2], l[2] - 1, '#6aa361'); r(c, x + l[0], y + l[1], 1, 1, '#8fc47b'); });
        }
        if (st >= 3) {   // 3: the little cactus and the sketch lines
        r(c, x + 3, y - 31, 5, 4, '#9cc1b6'); r(c, x + 4, y - 37, 3, 6, '#437a47'); r(c, x + 3, y - 39, 2, 2, '#6aa361');        // a little cactus, only sketched in
        line(c, [x + 9, y - 47], [x + 9, y - 37], 'rgba(59,36,48,.35)'); line(c, [x + 6, y - 46], [x + 11, y - 46], 'rgba(59,36,48,.35)');
        }
        r(c, x - 6, y - 52, 12, 2, '#3b2430'); r(c, x - 5, y - 52, 10, 1, W[1]);                                                  // the top clamp
      }, [.35, 56]);
    } });

  add({ id: 'splatter-rug', name: 'Paint-splattered rug', tab: 'rugs', set: 'theo', w: 2, d: 2, kind: 'rug', h: 1, price: 140,
    parts: [['rug', 'fab']],
    swatches: [{ rug: '#f6ead0' }, { rug: '#e6d3b0' }, { rug: '#cfe3dc' }, { rug: '#d9d3dc' }],
    draw: function (M) {
      M.spr(1, 1, 0, function (c) {
        var Rg = M.ramp('rug');
        flat(c, M, [[.18, .22], [1.86, .14], [1.8, 1.86], [.12, 1.8]], 0, 'rgba(90,45,40,.2)', 'rgba(0,0,0,0)');
        flat(c, M, [[.14, .16], [1.86, .14], [1.84, 1.84], [.14, 1.84]], 1, Rg[1], 'rgba(59,36,48,.85)', function () {
          for (var k = 0; k < 9; k++) { var a = M.p(.14, .3 + k * .18, 1), b = M.p(1.86, .3 + k * .18, 1); line(c, a, b, 'rgba(0,0,0,.05)'); } // a canvas drop cloth's weave
          flat(c, M, [[.14, .16], [1.86, .14], [1.86, .4], [.14, .44]], 1, Rg[0], 'rgba(0,0,0,0)');
          [[.5, .6, '#e46f8b', 3], [1.3, .5, '#f3d38a', 2], [.8, 1.3, '#7fa7a0', 3], [1.5, 1.4, '#9a7bb4', 2], [.35, 1.55, '#e7b75f', 2], [1.1, .95, '#e46f8b', 2], [1.65, .85, '#7fa7a0', 1]].forEach(function (s, i) {
            var q = M.p(s[0], s[1], 1); c.fillStyle = s[2]; c.beginPath(); c.ellipse(q[0], q[1], s[3] + 1, (s[3] + 1) / 2, 0, 0, 7); c.fill();
            r(c, q[0] + s[3] + 2, q[1] - 1, 1, 1, s[2]); r(c, q[0] - s[3] - 3, q[1] + 1, 1, 1, s[2]); r(c, q[0] + 1, q[1] + s[3], 2, 1, s[2]);
          });
          var f = M.p(1.2, 1.6, 1); r(c, f[0], f[1], 3, 1, 'rgba(228,111,139,.6)'); r(c, f[0] + 4, f[1] - 2, 3, 1, 'rgba(228,111,139,.6)'); // a painty footprint, oops
        });
        // fringe at both ends
        for (var k = 0; k < 11; k++) { var u = .2 + k * .15, a1 = M.p(u, .14, 1), b1 = M.p(u - .03, .04, 1), a2 = M.p(u, 1.84, 1), b2 = M.p(u + .03, 1.95, 1); line(c, a1, b1, Rg[2]); line(c, a2, b2, Rg[2]); }
      }, [1, 2]);
    } });

  add({ id: 'gallery-rail', name: 'Hanging gallery wall', tab: 'wall', set: 'theo', w: 2, d: .1, kind: 'wall', mount: 14, h: 40, price: 200,
    parts: [['rail', 'wood'], ['frames', 'wood']],
    swatches: [{ rail: '#2f2228', frames: '#cf9d68' }, { rail: '#cf9d68', frames: '#fff1e2' }, { rail: '#fff1e2', frames: '#2f2228' }, { rail: '#c78f3e', frames: '#8e5a37' }],
    draw: function (M, t) {
      M.box(-.05, .01, 2.1, .05, 2, 38, 'rail', { hi: false });     // the picture rail along the top
      M.spr(1, .06, 0, function (c) {
        var Fr = M.ramp('frames');
        // three canvases on strings, hung at different heights: a sunset, his windowsill plants, a pink abstract
        [[.35, 22, 18, 14, 'sunset'], [1.0, 26, 14, 18, 'plants'], [1.62, 20, 16, 12, 'abstract']].forEach(function (g) {
          var hook = M.p(g[0], .06, 38), mid = M.p(g[0], .06, g[1] + g[3] / 2), w = g[2], h = g[3];
          var tl = [mid[0] - w / 2, mid[1] - h / 2 + (M.vis('+v') ? 0 : 0)];
          line(c, hook, [tl[0] + 2, tl[1]], 'rgba(59,36,48,.7)'); line(c, hook, [tl[0] + w - 2, tl[1]], 'rgba(59,36,48,.7)');
          r(c, tl[0] - 1, tl[1] - 1, w + 2, h + 2, '#3b2430'); r(c, tl[0], tl[1], w, h, Fr[1]); r(c, tl[0], tl[1], w, 1, Fr[0]);
          var ix = tl[0] + 2, iy = tl[1] + 2, iw = w - 4, ih = h - 4;
          if (g[4] === 'sunset') { r(c, ix, iy, iw, ih, '#f39bb0'); r(c, ix, iy + ih / 2, iw, ih / 2, '#e7b75f'); c.fillStyle = '#fff3c4'; c.beginPath(); c.arc(ix + iw / 2, iy + ih / 2, 3, Math.PI, 0); c.fill(); r(c, ix, iy + ih - 3, iw, 3, '#7f6a9e'); }
          else if (g[4] === 'plants') { r(c, ix, iy, iw, ih, '#fff6ea'); r(c, ix + 2, iy + ih - 5, 4, 4, '#d98a6f'); r(c, ix + 6, iy + ih - 4, 3, 3, '#7fa7a0'); r(c, ix + 1, iy + 3, 3, 6, '#6aa361'); r(c, ix + 4, iy + 2, 3, 7, '#437a47'); r(c, ix + 6, iy + 6, 3, 5, '#8fc47b'); }
          else { r(c, ix, iy, iw, ih, '#cfe3dc'); c.fillStyle = '#e46f8b'; c.beginPath(); c.arc(ix + 4, iy + 4, 3, 0, 7); c.fill(); r(c, ix + 6, iy + 2, 5, ih - 3, '#f3d38a'); r(c, ix + 2, iy + ih - 2, iw - 2, 1, '#3b2430'); }
          r(c, tl[0] + w, tl[1] + 1, 1, h, 'rgba(90,45,40,.3)');   // a sliver of shadow on the wall
        });
      }, [1, 40]);
    } });

  add({ id: 'loft-daybed', name: 'Loft daybed', tab: 'beds', set: 'theo', w: 2, d: 1, kind: 'floor', h: 30, price: 460, use: 'sofa', seat: 13, nap: true,
    parts: [['frame', 'plain'], ['quilt', 'fab']],
    swatches: [{ frame: '#2f2228', quilt: '#e7b75f' }, { frame: '#fff1e2', quilt: '#9cc1b6' }, { frame: '#5d8580', quilt: '#e46f8b' }, { frame: '#c78f3e', quilt: '#f6ead0' }],
    draw: function (M, t) {
      var Fr = M.ramp('frame');
      M.shadow(.02, .05, 1.96, .9);
      // an iron frame: back rail and two ends of thin spindles, ball finials on the corners
      M.box(.06, .08, 1.88, .05, 2, 26, 'frame'); M.box(.06, .08, 1.88, .05, 2, 6, 'frame');
      for (var k = 0; k < 9; k++) M.box(.18 + k * .2, .09, .03, .03, 20, 6, 'frame', { hi: false });
      [.04, 1.9].forEach(function (u0) {
        M.box(u0, .1, .05, .82, 2, 20, 'frame'); M.box(u0, .1, .05, .82, 2, 6, 'frame');
        for (var k2 = 0; k2 < 3; k2++) M.box(u0 + .01, .3 + k2 * .2, .03, .03, 14, 6, 'frame', { hi: false });
      });
      [[.04, .06], [1.9, .06], [.04, .9], [1.9, .9]].forEach(function (q) { var p = M.box(q[0], q[1], .06, .06, q[1] < .5 ? 28 : 22, 0, 'frame', { hi: false }); M.on(p, function (c) { var tp = M.p(q[0] + .03, q[1] + .03, (q[1] < .5 ? 28 : 22) + 1); r(c, tp[0] - 2, tp[1] - 3, 4, 4, '#3b2430'); r(c, tp[0] - 1, tp[1] - 2, 2, 2, Fr[0]); }); });
      M.box(.1, .14, 1.8, .78, 6, 4, '#fff6ea', { tex: 'fab' });   // the mattress
      var q = cushion(M, .1, .3, 1.8, .62, 2, 10, 'quilt');          // the quilt, with a patchwork of squares
      M.on(q, function (c) { var Q = M.ramp('quilt'); for (var i = 0; i < 6; i++) for (var j = 0; j < 2; j++) if ((i + j) % 2 === 0) { var a = M.p(.16 + i * .29, .36 + j * .28, 12); r(c, a[0] - 3, a[1] - 1, 6, 2, Q[0]); } });
      if (M.props()) {
        M.box(.18, .16, .4, .14, 9, 10, '#e46f8b', { tex: 'fab' }); M.box(.62, .16, .38, .14, 8, 10, '#9cc1b6', { tex: 'fab' }); M.box(1.4, .16, .4, .14, 9, 10, '#f3d38a', { tex: 'fab' });
        var sk = M.box(1.15, .5, .34, .24, 2, 12, '#2f2228');          // his sketchbook, open on the quilt
        M.on(sk, function (c) { var a = M.p(1.32, .62, 14); r(c, a[0] - 4, a[1] - 1, 8, 2, '#fff6ea'); r(c, a[0] - 2, a[1] - 1, 1, 1, '#6aa361'); r(c, a[0] + 1, a[1], 2, 1, 'rgba(59,36,48,.5)'); });
      }
    } });

  // =================== Cozy calm: Priya ===================
  add({ id: 'blackout-curtains', name: 'Blackout curtains', tab: 'wall', set: 'priya', w: 1, d: .1, kind: 'wall', mount: 2, h: 50, price: 150, window: true,
    parts: [['fabric', 'fab']],
    swatches: [{ fabric: '#3e4a6e' }, { fabric: '#5d8580' }, { fabric: '#7a5a8e' }, { fabric: '#e6d3b0' }, { fabric: '#2f2228' }],
    draw: function (M, t) {
      var F = M.ramp('fabric');
      // two heavy panels drawn almost shut, floor length, deep pleats and a light lining at the hem
      [[-.14, .52], [.52, 1.14]].forEach(function (pn, i) {
        var b = M.box(pn[0], 0, pn[1] - pn[0], .07, 46, 0, 'fabric');
        M.on(b, function (c) {
          for (var k = 0; k < 5; k++) { var u = pn[0] + .05 + k * .12; line(c, M.p(u, .071, 1), M.p(u, .071, 45), k % 2 ? F[2] : F[0]); if (k % 2) line(c, M.p(u + .02, .071, 1), M.p(u + .02, .071, 45), F[3]); }
          line(c, M.p(pn[0], .072, 1), M.p(pn[1], .072, 1), '#e8dccd', 2);
        });
      });
      M.spr(.52, .08, 2, function (c, x, y) { // a thin line of morning light where they meet
        var a = M.p(.52, .08, 3), b = M.p(.52, .08, 44); line(c, a, b, 'rgba(255,230,160,.75)'); line(c, [a[0] + 1, a[1]], [b[0] + 1, b[1]], 'rgba(255,230,160,.3)');
      }, [.05, 44]);
      M.box(-.22, .02, 1.44, .05, 2, 47, '#c78f3e', { hi: false });   // a brass rod
      M.spr(-.22, .04, 47, function (c, x, y) { r(c, x - 2, y - 2, 4, 4, '#3b2430'); r(c, x - 1, y - 1, 2, 2, '#f3d38a'); }, [.05, 4]);
      M.spr(1.22, .04, 47, function (c, x, y) { r(c, x - 2, y - 2, 4, 4, '#3b2430'); r(c, x - 1, y - 1, 2, 2, '#e7b75f'); }, [.05, 4]);
    } });

  add({ id: 'calm-wingback', name: 'Wingback reading chair', tab: 'seating', set: 'priya', w: 1, d: 1, kind: 'floor', h: 40, price: 340, use: 'chair', seat: 15, nap: true,
    parts: [['fabric', 'fab'], ['wood', 'wood']],
    swatches: [{ fabric: '#5d8580', wood: '#55311d' }, { fabric: '#3e4a6e', wood: '#8e5a37' }, { fabric: '#e6d3b0', wood: '#55311d' }, { fabric: '#c8a6d8', wood: '#cf9d68' }],
    draw: function (M, t) {
      var F = M.ramp('fabric');
      M.shadow(.04, .04, .92, .92);
      legs(M, .1, .1, .9, .9, .08, 4, 'wood');
      M.box(.06, .06, .88, .2, 32, 4, 'fabric');                                  // the tall back
      var tb = M.box(.1, .08, .8, .14, 3, 36, 'fabric');                           // a rounded top
      M.on(tb, function (c) { var a = M.p(.14, .14, 39), b = M.p(.86, .14, 39); line(c, a, b, F[0], 2); });
      [.06, .8].forEach(function (u) { M.box(u, .1, .14, .3, 24, 12, 'fabric'); });   // the wings, curving forward
      M.box(.24, .26, .52, .66, 8, 4, 'fabric');                                   // the base, with a solid front panel
      cushion(M, .24, .28, .52, .62, 4, 12, 'fabric');
      // rolled arms, higher than the cushion, ending in round scrolls at the top front
      [.06, .76].forEach(function (u) {
        var a = M.box(u, .26, .18, .66, 15, 4, 'fabric');
        M.on(a, function (c) { var q = M.p(u + .09, .92, 17); c.fillStyle = '#3b2430'; c.beginPath(); c.arc(q[0], q[1], 3.5, 0, 7); c.fill(); c.fillStyle = F[1]; c.beginPath(); c.arc(q[0], q[1], 2.5, 0, 7); c.fill(); r(c, q[0] - 1, q[1] - 1, 1, 1, F[0]); r(c, q[0], q[1], 1, 1, F[3]); });
      });
      var pipe = M.p(.24, .92, 6), pipe2 = M.p(.76, .92, 6);
      M.on(M.box(.24, .9, .52, .02, 1, 6, 'fabric', { line: false }), function (c) { line(c, pipe, pipe2, F[0]); });
      if (M.props()) {
        var th = M.box(.76, .3, .2, .5, 2, 19, '#fff6ea', { tex: 'fab' });        // a cream knit throw over the arm, falling down its side
        M.on(th, function (c) { var a = M.p(.96, .32, 19), b = M.p(.96, .78, 19); for (var k = 0; k < 4; k++) line(c, [a[0], a[1] + k * 3], [b[0], b[1] + k * 3], k % 2 ? '#e8dccd' : '#fff6ea'); });
        M.box(.08, .5, .14, .22, 2, 19, '#e46f8b');                                 // a book left open on the other arm
        M.box(.34, .3, .32, .14, 8, 16, '#f3d38a', { tex: 'fab' });                 // a little lumbar pillow
      }
    } });

  add({ id: 'tea-cart', name: 'Tea cart', tab: 'tables', set: 'priya', w: 1, d: 1, kind: 'floor', h: 34, top: 24, price: 220, moves: 'steam', anim: 4,
    parts: [['frame', 'plain'], ['trays', 'wood']], spots: [[.5, .55]],
    swatches: [{ frame: '#e7b75f', trays: '#cf9d68' }, { frame: '#2f2228', trays: '#fff1e2' }, { frame: '#fff1e2', trays: '#9cc1b6' }, { frame: '#c78f3e', trays: '#55311d' }],
    draw: function (M, t, free) {
      var Fr = M.ramp('frame');
      M.shadow(.12, .14, .76, .72);
      [[.14, .2], [.8, .2], [.14, .8], [.8, .8]].forEach(function (q) { M.box(q[0], q[1], .05, .05, 22, 2, 'frame', { hi: false }); });
      // little wheels
      [[.16, .82], [.82, .82], [.16, .22], [.82, .22]].forEach(function (q) { M.spr(q[0], q[1], 0, function (c, x, y) { r(c, x - 2, y - 3, 4, 4, '#3b2430'); r(c, x - 1, y - 2, 2, 2, '#8a7f75'); }, [.05, 4]); });
      M.box(.14, .2, .71, .65, 2, 6, 'trays'); M.box(.14, .2, .71, .65, 2, 22, 'trays');
      M.box(.12, .18, .75, .03, 3, 24, 'frame', { hi: false }); M.box(.12, .84, .75, .03, 3, 24, 'frame', { hi: false });   // gallery rails
      M.box(.86, .26, .04, .5, 2, 30, 'frame');   // the push handle
      M.box(.86, .26, .04, .04, 8, 24, 'frame', { hi: false }); M.box(.86, .72, .04, .04, 8, 24, 'frame', { hi: false });
      if (M.props()) {
        // a teapot (steaming), two cups, a tea tin, and a little plant and folded towels below
        var tp = M.cyl(.42, .5, .14, 7, 24, '#fff6ea');
        M.on(tp, function (c) { var a = M.p(.42, .5, 31), sp = M.p(.6, .5, 28); r(c, a[0] - 1, a[1] - 2, 3, 2, '#3b2430'); r(c, a[0], a[1] - 2, 1, 1, '#9cc1b6'); line(c, [sp[0] - 3, sp[1] + 1], [sp[0], sp[1] - 2], '#3b2430', 2); var k = t % 4; r(c, sp[0], sp[1] - 4 - k, 1, 2, 'rgba(255,255,255,.7)'); r(c, sp[0] + 2, sp[1] - 7 - ((k + 2) % 4), 1, 2, 'rgba(255,255,255,.5)'); r(c, a[0] - 5, a[1] + 3, 10, 1, '#9cc1b6'); });
        M.cyl(.68, .7, .07, 3, 24, '#9cc1b6'); M.cyl(.24, .74, .07, 3, 24, '#f39bb0');
        M.box(.2, .4, .3, .3, 4, 8, '#fff6ea', { tex: 'fab' });
        M.box(.6, .55, .16, .16, 5, 8, '#d98a6f');
        M.spr(.68, .63, 13, function (c, x, y) { r(c, x - 3, y - 4, 2, 3, '#6aa361'); r(c, x, y - 6, 2, 5, '#437a47'); r(c, x + 2, y - 3, 2, 2, '#8fc47b'); }, [.1, 6]);
      }
    } });

  add({ id: 'dog-bed', name: "Biscuit's dog bed", tab: 'decor', set: 'priya', w: 2, d: 1, kind: 'floor', h: 12, price: 120, nap: true,
    parts: [['bolster', 'fab'], ['cushion', 'fab']],
    swatches: [{ bolster: '#5d8580', cushion: '#f6ead0' }, { bolster: '#c96f45', cushion: '#fff6ea' }, { bolster: '#e7b75f', cushion: '#cfe3dc' }, { bolster: '#7a5a8e', cushion: '#fbe9e2' }],
    draw: function (M, t) {
      M.eshadow(1, .5, 16);
      M.spr(1, .5, 0, function (c, x, y) { // a big oval bolster bed, sized for a goofy dog: round from every side, so it reads the same at each turn
        var B = M.ramp('bolster'), Cu = M.ramp('cushion'), rx = 15, ry = 8, H = 8;
        function ell(cx, cy, ax, ay, col, a0, a1) { c.fillStyle = col; c.beginPath(); c.ellipse(cx, cy, ax, ay, 0, a0 || 0, a1 === undefined ? 7 : a1); c.fill(); }
        // the side of the bolster: base ellipse, a band up to the top, then the rolled top
        ell(x, y, rx + 1, ry + 1, '#3b2430'); c.fillStyle = '#3b2430'; c.fillRect(x - rx - 1, y - H, rx * 2 + 2, H); ell(x, y - H, rx + 1, ry + 1, '#3b2430');
        ell(x, y, rx, ry, B[2]); c.fillStyle = B[1]; c.fillRect(x - rx, y - H, rx * 2, H); ell(x, y - H, rx, ry, B[1]);
        c.fillStyle = B[1]; c.fillRect(x - rx, y - H, rx, H); ell(x - 4, y - 1, rx - 5, ry - 1, B[1], Math.PI / 2, Math.PI * 1.5);
        for (var k = 0; k < 14; k++) { var a = Math.PI * (k / 14) + .1; r(c, x + Math.cos(a) * (rx - 1), y + Math.sin(a) * (ry - 1) - 3, 1, 1, B[3]); }   // stitching round the side
        ell(x, y - H, rx, ry, B[0]);                                                         // the rolled top of the bolster
        ell(x, y - H + 1, rx - 4, ry - 2.5, '#3b2430');                                       // the hollow
        ell(x, y - H + 2, rx - 5, ry - 3, Cu[2]); ell(x - 1, y - H + 2, rx - 6, ry - 3.5, Cu[1]); ell(x - 3, y - H + 1, rx - 10, ry - 5, Cu[0]);
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(x, y - H - .5, rx - 1, ry - .5, 0, Math.PI * 1.05, Math.PI * 1.6); c.stroke();
        var pw = [x + 4, y - H + 3]; r(c, pw[0], pw[1], 2, 2, Cu[2]); r(c, pw[0] - 1, pw[1] - 2, 1, 1, Cu[2]); r(c, pw[0] + 1, pw[1] - 2, 1, 1, Cu[2]); r(c, pw[0] + 3, pw[1] - 1, 1, 1, Cu[2]); // a stitched paw print
        if (M.props()) { // a chew bone in the bed and a tennis ball beside it
          var bx = x - 8, by = y - H + 2; r(c, bx, by, 8, 3, '#3b2430'); r(c, bx + 1, by + 1, 6, 1, '#fff6ea'); [[-1, -1], [-1, 2], [7, -1], [7, 2]].forEach(function (k2) { r(c, bx + k2[0], by + k2[1], 2, 2, '#3b2430'); r(c, bx + k2[0] + (k2[0] < 0 ? 0 : 1), by + k2[1] + (k2[1] < 0 ? 0 : 1), 1, 1, '#fff6ea'); });
          var tx = x + rx + 3, ty = y + 1; ell(tx, ty, 3.5, 3.5, '#3b2430'); ell(tx, ty, 2.5, 2.5, '#d6e86a'); r(c, tx - 2, ty, 4, 1, '#fff6ea'); r(c, tx - 1, ty - 2, 1, 1, '#eef6a8');
        }
      }, [.9, 12]);
    } });

  // =================== Dot's vintage florist: two pieces redrawn (Keegan, Dec 2: the potting bench and wicker chair didn't read) ===================
  // These replace the rows of the same id in src/visitors.js.
  function swap(def) { var i = SS.CATALOG.indexOf(SS.DEF[def.id]); def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; if (i >= 0) SS.CATALOG[i] = def; else SS.CATALOG.push(def); SS.DEF[def.id] = def; return def; }
  function pot(c, x, y, w, h, P, plant) { // a terracotta pot with a rim, narrower at the foot, sitting with its foot at x, y
    r(c, x - w / 2 - 1, y - h - 1, w + 2, 3, '#3b2430'); r(c, x - w / 2 + 0, y - h + 1, w, h - 1, '#3b2430');
    r(c, x - w / 2 + 1, y - h + 2, w - 2, h - 3, P[1]); r(c, x - w / 2 + 1, y - h + 2, 1, h - 3, P[0]); r(c, x + w / 2 - 2, y - h + 2, 1, h - 3, P[2]);
    r(c, x - w / 2, y - h, w, 1, P[0]); r(c, x - w / 2 + 1, y - 1, w - 2, 1, '#3b2430');
    if (plant === 'leafy') { [[-3, -3], [1, -5], [-1, -7], [3, -2], [-4, -6]].forEach(function (l, i) { r(c, x + l[0] - 1, y - h + l[1] - 1, 4, 3, '#2f4a32'); r(c, x + l[0], y - h + l[1], 3, 2, i % 2 ? '#6aa361' : '#8fc47b'); }); }
    else if (plant === 'bloom') { r(c, x, y - h - 5, 1, 5, '#437a47'); r(c, x - 2, y - h - 3, 2, 1, '#6aa361'); [[-2, -8, '#e46f8b'], [1, -9, '#f39bb0'], [-1, -11, '#e46f8b'], [2, -6, '#f39bb0']].forEach(function (f) { r(c, x + f[0] - 1, y - h + f[1] - 1, 3, 3, '#7a2f45'); r(c, x + f[0], y - h + f[1], 2, 2, f[2]); }); r(c, x - 1, y - h - 9, 1, 1, '#fff3c4'); }
    else if (plant === 'sprout') { r(c, x, y - h - 3, 1, 3, '#437a47'); r(c, x - 2, y - h - 4, 2, 2, '#8fc47b'); r(c, x + 1, y - h - 5, 2, 2, '#6aa361'); }
    else if (plant === 'trail') { [[-3, -2], [0, -3], [3, -2]].forEach(function (l) { r(c, x + l[0] - 1, y - h + l[1], 3, 2, '#437a47'); }); r(c, x - w / 2 - 1, y - h + 1, 1, 5, '#6aa361'); r(c, x - w / 2 - 2, y - h + 5, 2, 2, '#8fc47b'); r(c, x + w / 2, y - h + 1, 1, 3, '#6aa361'); }
    if (plant) r(c, x - w / 2 + 1, y - h + 1, w - 2, 1, '#5a3a28');   // soil
  }

  swap({ id: 'potting-bench', name: 'Potting bench', tab: 'tables', set: 'dot', w: 2, d: 1, kind: 'floor', h: 50, top: 18, price: 320,
    parts: [['wood', 'wood'], ['pots', 'plain']], spots: [[.5, .5], [1.5, .5]],
    swatches: [{ wood: '#b9804f', pots: '#d98a6f' }, { wood: '#8e5a37', pots: '#e8a28c' }, { wood: '#7fa7a0', pots: '#fff1e2' }, { wood: '#fff1e2', pots: '#d98a6f' }],
    draw: function (M) {
      var Wd = M.ramp('wood');
      M.shadow(.06, .12, 1.88, .8);
      // four sturdy legs, a slatted shelf low down and a thick work top
      [[.1, .14], [1.82, .14], [.1, .82], [1.82, .82]].forEach(function (q) { M.box(q[0], q[1], .08, .08, 15, 0, 'wood', { hi: false }); });
      for (var k = 0; k < 4; k++) M.box(.12, .18 + k * .17, 1.76, .12, 2, 4, 'wood', { hi: false });
      var top = M.box(.06, .12, 1.88, .8, 3, 15, 'wood');
      M.on(top, function (c) { [[.5, .55], [.62, .62], [1.3, .7]].forEach(function (s) { var q = M.p(s[0], s[1], 18); r(c, q[0], q[1], 2, 1, '#5a3a28'); }); }); // a scatter of soil
      // two back posts carrying a high shelf, with three pots sitting on it and tools hanging from the posts
      [.08, 1.84].forEach(function (u) { M.box(u, .1, .08, .08, 16, 18, 'wood', { hi: false }); });
      M.box(.04, .08, 1.92, .2, 2, 34, 'wood');
      [[.35, 'trail'], [1, 'bloom'], [1.62, 'leafy']].forEach(function (g) { M.spr(g[0], .18, 36, function (c, x, y) { pot(c, x, y, 8, 6, M.ramp('pots'), g[1]); }, [.06, 18]); });
      M.spr(.12, .2, 24, function (c, x, y) { r(c, x - 1, y - 9, 2, 1, '#3b2430'); r(c, x - 1, y - 8, 1, 4, '#8e5a37'); r(c, x - 2, y - 4, 3, 4, '#3b2430'); r(c, x - 1, y - 4, 1, 3, '#a9b4b8'); }, [.02, 10]);   // a trowel on a hook
      if (M.props()) {
        M.spr(.5, .5, 18, function (c, x, y) { pot(c, x, y, 10, 7, M.ramp('pots'), 'sprout'); }, [.1, 12]);          // a pot she is filling
        M.spr(1.45, .5, 18, function (c, x, y) {                                                                    // a watering can
          r(c, x - 5, y - 8, 10, 8, '#3b2430'); r(c, x - 4, y - 7, 8, 6, '#9cc1b6'); r(c, x - 4, y - 7, 2, 6, '#cfe3dc'); r(c, x + 2, y - 7, 2, 6, '#7fa7a0');
          r(c, x - 3, y - 11, 6, 1, '#3b2430'); r(c, x - 4, y - 10, 1, 3, '#3b2430'); r(c, x + 3, y - 10, 1, 3, '#3b2430');
          line(c, [x + 5, y - 3], [x + 10, y - 9], '#3b2430', 2); r(c, x + 9, y - 11, 3, 2, '#3b2430');
        }, [.12, 12]);
        M.spr(.45, .5, 6, function (c, x, y) { var P = M.ramp('pots'); pot(c, x, y, 8, 5, P); pot(c, x, y - 3, 8, 5, P); }, [.08, 10]);   // stacked empty pots on the low shelf
        M.spr(1.5, .5, 6, function (c, x, y) { r(c, x - 5, y - 8, 10, 8, '#3b2430'); r(c, x - 4, y - 7, 8, 7, '#c9a57a'); r(c, x - 4, y - 7, 8, 1, '#e2c39c'); r(c, x - 2, y - 5, 3, 2, '#6aa361'); }, [.1, 8]);   // a bag of soil
      }
    } });

  swap({ id: 'wicker-chair', name: 'Wicker chair', tab: 'seating', set: 'dot', w: 1, d: 1, kind: 'floor', h: 40, price: 260, use: 'chair', seat: 13,
    parts: [['wicker', 'wood'], ['cushion', 'fab']],
    swatches: [{ wicker: '#e2c39c', cushion: '#9cc1a0' }, { wicker: '#c78f3e', cushion: '#f39bb0' }, { wicker: '#fff1e2', cushion: '#e7b75f' }, { wicker: '#8e5a37', cushion: '#fff6ea' }],
    draw: function (M) {
      var W = M.ramp('wicker');
      function weave(c, prim, u0, u1, z0, z1, v) { // a basket weave over a front face
        for (var z = z0 + 1; z < z1; z += 2) { var a = M.p(u0, v, z), b = M.p(u1, v, z); line(c, a, b, (z % 4 === 1) ? W[2] : W[0]); }
      }
      M.eshadow(.5, .5, 11);
      // drawn as one round sprite, so it reads the same at every turn: a peacock fan back, arms that wrap round the seat and
      // curl into scrolls at the front (higher than the cushion), and a solid woven skirt under the seat
      M.spr(.5, .5, 0, function (c, x, y) {
        var C = M.ramp('cushion');
        function ell(cx, cy, ax, ay, col, a0, a1) { c.fillStyle = col; c.beginPath(); c.ellipse(cx, cy, ax, ay, 0, a0 || 0, a1 === undefined ? 7 : a1); c.fill(); }
        // the fan back
        var fy = y - 24, R = 11;
        ell(x, fy, R + 1, R + 3, '#3b2430', Math.PI, 0); r(c, x - R - 1, fy, R * 2 + 2, 8, '#3b2430');
        ell(x, fy, R, R + 2, W[1], Math.PI, 0); r(c, x - R, fy, R * 2, 7, W[1]);
        c.save(); c.beginPath(); c.ellipse(x, fy, R, R + 2, 0, Math.PI, 0); c.rect(x - R, fy, R * 2, 7); c.clip();
        for (var k = 0; k <= 8; k++) { var an = Math.PI + k * Math.PI / 8; line(c, [x, fy + 6], [Math.round(x + Math.cos(an) * (R + 2)), Math.round(fy + Math.sin(an) * (R + 4))], W[2]); }
        c.strokeStyle = W[0]; c.beginPath(); c.ellipse(x, fy, 6, 7, 0, Math.PI, 0); c.stroke();
        c.restore();
        c.strokeStyle = W[0]; c.beginPath(); c.ellipse(x, fy, R - 1, R + 1, 0, Math.PI * 1.1, Math.PI * 1.5); c.stroke();
        // the arm roll round the back of the seat
        ell(x, y - 15, 11, 6, '#3b2430'); ell(x, y - 15, 10, 5, W[1]); ell(x, y - 16, 9, 4, W[0], Math.PI, 0);
        // the skirt: solid and woven, a little wider at the foot
        c.fillStyle = '#3b2430'; c.beginPath(); c.moveTo(x - 10, y - 14); c.lineTo(x + 10, y - 14); c.lineTo(x + 11, y); c.lineTo(x - 11, y); c.fill(); ell(x, y, 11, 5, '#3b2430');
        c.fillStyle = W[1]; c.beginPath(); c.moveTo(x - 9, y - 14); c.lineTo(x + 9, y - 14); c.lineTo(x + 10, y); c.lineTo(x - 10, y); c.fill(); ell(x, y, 10, 4, W[1]);
        r(c, x - 9, y - 14, 3, 16, W[0]); r(c, x + 6, y - 14, 4, 17, W[2]);
        for (var z = 1; z < 15; z += 3) { c.strokeStyle = (z % 2) ? W[2] : W[0]; c.beginPath(); c.ellipse(x, y - z, 10, 4, 0, .2, Math.PI - .2); c.stroke(); }
        for (var q = -6; q <= 6; q += 4) { r(c, x + q, y - 13, 1, 14, 'rgba(59,36,48,.22)'); }
        // the seat cushion, sitting down inside the arms
        ell(x, y - 14, 8, 4, '#3b2430'); ell(x, y - 14, 7, 3, C[1]); ell(x - 1, y - 15, 5, 2, C[0]); r(c, x - 7, y - 13, 14, 2, C[2]); ell(x, y - 12, 7, 2, C[2], 0, Math.PI);
        // the arms coming round to the front, ending in scrolls
        [-1, 1].forEach(function (sd) {
          var ax = x + sd * 9;
          r(c, ax - 2, y - 19, 4, 7, '#3b2430'); r(c, ax - 1, y - 19, 2, 6, sd < 0 ? W[0] : W[1]);
          ell(ax, y - 12, 3, 3, '#3b2430'); ell(ax, y - 12, 2, 2, W[1]); r(c, ax - 1, y - 13, 1, 1, W[0]); r(c, ax, y - 12, 1, 1, W[3]);
        });
        if (M.props()) { r(c, x - 4, y - 22, 8, 6, '#3b2430'); r(c, x - 3, y - 21, 6, 4, '#fff6ea'); r(c, x - 3, y - 21, 6, 1, '#ffffff'); r(c, x, y - 20, 1, 2, '#e8dccd'); }   // a little cushion against the back
      }, [.4, 36]);
    } });
})();
