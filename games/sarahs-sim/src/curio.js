// Sarah's Sim: the Curiosity cabinet set, a real friend's special set (spec 008 part D; bible, Who, Real friends with a story).
//   A curio cabinet of specimen jars and oddities · a reading table with a fringed star cloth and a deck of cards ·
//   a brass microscope (tabletop decor) · a moon-and-stars wall hanging.
// The pieces are ordinary catalog art, drawn in code like the neighbors' sets (sets.js). There's no mockup for this set yet
// (Claude draft in the sets-v1 style: detail level C, props that switch off, light from the upper left).
// Its set id is 'curio'. The friend whose story unlocks it is a private row (SS_PRIVATE.people, set: 'curio'), so the set's
// owner is only known at load (people.js, SS.SET_OWNER): one piece at visit 2, the rest at visit 4. In Sandbox every set is open.
(function () {
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; SS.CATALOG.push(def); SS.DEF[def.id] = def; return def; }
  function r(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function quad(c, M, u0, u1, v, z0, z1, col) { SS.poly(c, [M.p(u0, v, z0), M.p(u1, v, z0), M.p(u1, v, z1), M.p(u0, v, z1)], col); }
  function star(c, x, y, col, hi) { r(c, x, y - 1, 1, 3, col); r(c, x - 1, y, 3, 1, col); if (hi) r(c, x, y, 1, 1, hi); }

  // the cabinet: tall, glass-fronted, three shelves of specimen jars, a shell, a crystal and a little skull
  add({ id: 'curio-cabinet', name: 'Curio cabinet', tab: 'storage', set: 'curio', w: 1, d: 1, kind: 'floor', h: 52, price: 360,
    parts: [['wood', 'wood']],
    swatches: [{ wood: '#55311d' }, { wood: '#2f2228' }, { wood: '#7fa7a0' }, { wood: '#b9804f' }],
    draw: function (M) {
      M.shadow(.1, .2, .8, .6);
      [[.12, .22], [.8, .22], [.12, .7], [.8, .7]].forEach(function (q) { M.box(q[0], q[1], .08, .08, 4, 0, 'wood', { hi: false }); });
      var F = M.box(.1, .2, .8, .6, 46, 4, 'wood');
      M.box(.06, .16, .88, .68, 3, 50, 'wood');   // the crown on top
      M.on(F, function (c) {
        if (!M.vis('+v')) return;
        var W0 = M.ramp('wood'), v = .801;
        quad(c, M, .16, .84, v, 7, 47, '#3a2a33');                     // the dark inside, behind the glass
        [19, 33].forEach(function (z) { SS.line(c, M.p(.16, v, z), M.p(.84, v, z), W0[0], 1); });
        if (M.props()) {
          // specimen jars: glass with a tinted liquid and something floating, cork lids
          var jars = [[.24, 33, '#9cc1a0', 7], [.42, 33, '#f3d38a', 9], [.66, 33, '#c8a6d8', 6], [.28, 19, '#a9c9e8', 8], [.7, 19, '#e8a28c', 7], [.62, 7, '#9cc1a0', 10]];
          jars.forEach(function (j) {
            var q = M.p(j[0], v, j[1]), h = j[3];
            r(c, q[0] - 2, q[1] - h, 5, h, j[2]); r(c, q[0] - 2, q[1] - h, 1, h, 'rgba(255,255,255,.45)');
            r(c, q[0], q[1] - h + 3, 2, 2, 'rgba(59,36,48,.55)');   // the specimen
            r(c, q[0] - 2, q[1] - h - 1, 5, 1, '#c78f3e');
          });
          var sh = M.p(.52, v, 19); r(c, sh[0] - 3, sh[1] - 3, 6, 3, '#fbe3d6'); r(c, sh[0] - 2, sh[1] - 4, 4, 1, '#fbe3d6'); r(c, sh[0] - 1, sh[1] - 3, 1, 3, '#e8a28c'); r(c, sh[0] + 1, sh[1] - 3, 1, 3, '#e8a28c');   // a shell
          var cr = M.p(.3, v, 7); r(c, cr[0] - 1, cr[1] - 6, 2, 6, '#c8a6d8'); r(c, cr[0] + 1, cr[1] - 4, 2, 4, '#a58bc4'); r(c, cr[0] - 3, cr[1] - 3, 2, 3, '#e3d2f0');   // a crystal
          var sk = M.p(.46, v, 7); r(c, sk[0] - 2, sk[1] - 5, 5, 4, '#fff1e2'); r(c, sk[0] - 1, sk[1] - 1, 3, 1, '#fff1e2'); r(c, sk[0] - 1, sk[1] - 4, 1, 1, '#3b2430'); r(c, sk[0] + 1, sk[1] - 4, 1, 1, '#3b2430');   // a little skull
        }
        // the glass doors: a frame down the middle and a shine
        SS.line(c, M.p(.5, v, 6), M.p(.5, v, 48), W0[1], 1);
        SS.line(c, M.p(.2, v, 44), M.p(.32, v, 30), 'rgba(255,255,255,.35)', 1);
        SS.line(c, M.p(.56, v, 44), M.p(.66, v, 32), 'rgba(255,255,255,.25)', 1);
        var k = M.p(.5, v, 26); r(c, k[0] - 2, k[1], 1, 2, '#e7b75f'); r(c, k[0] + 1, k[1], 1, 2, '#e7b75f');   // the brass knobs
      });
    } });

  // the reading table: a round table under a dark cloth with gold stars and a fringe, a deck of cards spread for a reading
  add({ id: 'star-reading-table', name: 'Reading table', tab: 'tables', set: 'curio', w: 1, d: 1, kind: 'floor', h: 26, top: 22, price: 240,
    parts: [['cloth', 'fab'], ['wood', 'wood']], spots: [[.5, .5]],
    swatches: [{ cloth: '#3d3a6b', wood: '#55311d' }, { cloth: '#6b2f4a', wood: '#2f2228' }, { cloth: '#2f4a46', wood: '#8e5a37' }, { cloth: '#2f2228', wood: '#b9804f' }],
    draw: function (M, t) {
      M.eshadow(.5, .5, 9);
      M.cyl(.5, .5, .06, 10, 0, 'wood');
      M.cyl(.5, .5, .18, 2, 0, 'wood');
      M.spr(.5, .5, 8, function (c, x, y) {
        var Cl = M.ramp('cloth');
        // the cloth over the round top, falling to a fringed hem
        c.fillStyle = Cl[2]; c.beginPath(); c.ellipse(x, y - 6, 11, 5, 0, 0, 7); c.fill();
        r(c, x - 11, y - 14, 22, 8, Cl[1]); r(c, x - 11, y - 14, 3, 8, Cl[0]); r(c, x + 8, y - 14, 3, 8, Cl[2]);
        c.fillStyle = Cl[1]; c.beginPath(); c.ellipse(x, y - 14, 11, 5, 0, 0, 7); c.fill();
        c.fillStyle = Cl[0]; c.beginPath(); c.ellipse(x - 2, y - 15, 7, 3, 0, 0, 7); c.fill();
        for (var k = -10; k <= 10; k += 2) r(c, x + k, y - 6 + Math.round(Math.sqrt(Math.max(0, 1 - k * k / 121)) * 5), 1, 2, '#e7b75f');   // the fringe along the hem
        [[-7, -9], [5, -8], [-1, -6], [8, -12], [-8, -15], [6, -17], [-4, -18]].forEach(function (s, i) { star(c, x + s[0], y + s[1], '#e7b75f', i % 2 ? '#fff3c4' : null); });
        if (M.props()) {   // three cards laid out, and the deck
          [[-5, -15], [-1, -16], [3, -15]].forEach(function (q, i) { r(c, x + q[0] - 1, y + q[1] - 2, 3, 4, '#3b2430'); r(c, x + q[0], y + q[1] - 1, 1, 2, i === 1 ? '#f3d38a' : '#fff1e2'); });
          r(c, x + 5, y - 14, 4, 3, '#3b2430'); r(c, x + 5, y - 15, 4, 2, '#8e3b5c'); r(c, x + 6, y - 14, 2, 1, '#e7b75f');
        }
      }, [.4, 24]);
    } });

  // the microscope: brass, small enough for a shelf or a tabletop
  add({ id: 'brass-microscope', name: 'Brass microscope', tab: 'decor', set: 'curio', w: 1, d: 1, kind: 'small', h: 16, price: 150,
    parts: [['brass', 'plain']],
    swatches: [{ brass: '#c78f3e' }, { brass: '#b5b0a8' }, { brass: '#b56a43' }, { brass: '#3b3438' }],
    draw: function (M) {
      M.spr(.5, .5, 0, function (c, x, y) {
        var B = M.ramp('brass');
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x + 1, y, 6, 2, 0, 0, 7); c.fill();
        r(c, x - 5, y - 2, 9, 2, '#3b2430'); r(c, x - 4, y - 2, 7, 1, B[1]);          // the foot
        r(c, x + 1, y - 10, 2, 8, B[2]); r(c, x + 1, y - 10, 1, 8, B[1]);              // the arm
        r(c, x - 4, y - 6, 6, 1, B[2]); r(c, x - 3, y - 7, 4, 1, '#cfe3dc');            // the stage, a glass slide on it
        r(c, x - 3, y - 15, 3, 9, B[1]); r(c, x - 3, y - 15, 1, 9, B[0]); r(c, x - 1, y - 15, 1, 9, B[2]);   // the tube
        r(c, x - 4, y - 16, 5, 1, '#3b2430'); r(c, x - 3, y - 5, 3, 1, '#3b2430');     // the eyepiece and the lens
        r(c, x + 3, y - 9, 2, 2, B[0]);                                                  // the focus knob
      }, [.3, 18]);
    } });

  // the wall hanging: a dark cloth with a crescent moon and stars, on a rod, with a fringe
  add({ id: 'moon-hanging', name: 'Moon and stars hanging', tab: 'wall', set: 'curio', w: 1, d: .1, kind: 'wall', mount: 10, h: 40, price: 130,
    parts: [['cloth', 'fab']],
    swatches: [{ cloth: '#3d3a6b' }, { cloth: '#2f2228' }, { cloth: '#6b2f4a' }, { cloth: '#2f4a46' }, { cloth: '#fff1e2' }],
    draw: function (M) {
      M.spr(.5, .06, 0, function (c) {
        var Cl = M.ramp('cloth'), top = M.p(.5, .06, 38), x = top[0], y = top[1], light = Cl[1] === M.ramp('#fff1e2')[1];
        var gold = light ? '#c78f3e' : '#e7b75f';
        r(c, x - 12, y - 2, 24, 2, '#8e5a37'); r(c, x - 13, y - 2, 1, 2, '#3b2430'); r(c, x + 12, y - 2, 1, 2, '#3b2430');   // the rod
        r(c, x - 10, y, 20, 24, Cl[1]); r(c, x - 10, y, 2, 24, Cl[0]); r(c, x + 8, y, 2, 24, Cl[2]);
        for (var k = -10; k < 10; k += 2) r(c, x + k, y + 24, 1, 3, gold);              // the fringe
        // the crescent moon
        c.fillStyle = gold; c.beginPath(); c.arc(x - 1, y + 11, 6, 0, 7); c.fill();
        c.fillStyle = Cl[1]; c.beginPath(); c.arc(x + 2, y + 9, 5, 0, 7); c.fill();
        [[-6, 3], [6, 4], [5, 16], [-7, 19], [1, 21], [7, 11]].forEach(function (s, i) { star(c, x + s[0], y + s[1], gold, i % 3 ? null : '#fff3c4'); });
        r(c, x - 10, y + 24, 20, 1, 'rgba(59,36,48,.35)');
      }, [.3, 40]);
    } });
})();
