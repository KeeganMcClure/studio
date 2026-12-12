// Sarah's Sim: the memory book's reward pieces (spec 007, part D; bible, Memory book: the rewards table, a Claude draft).
// Each chapter has three steps, at 3, 6 and 10 moments. When Life reaches a step, its pieces join her catalog free (they're
// `craft` pieces: hidden in Life until they're hers, YOURS on the card, no price), with a ribbon on their cards, and a small
// card says "New in your catalog" with a button to place one now. Sandbox already has every piece. Moments from Sandbox count
// toward Life's steps, since it's one book.
(function () {
  var C = SS.CATALOG, INK = 'rgba(59,36,48,.85)', P = SS.P;
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function E(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.5, rx), Math.max(.5, ry), 0, 0, 7); c.fill(); }
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; def.craft = true; def.price = 0; C.push(def); SS.DEF[def.id] = def; return def; }
  function legs(M, u0, v0, u1, v1, s, h, part) { [[u0, v0], [u1 - s, v0], [u0, v1 - s], [u1 - s, v1 - s]].forEach(function (q) { M.box(q[0], q[1], s, s, h, 0, part, { hi: false }); }); }
  function wallFace(M, u0, u1, h0, h1, fn) { M.spr((u0 + u1) / 2, .05, h0, function (c) { fn(c, M.p(u0, .06, h1), M.p(u1, .06, h1), M.p(u1, .06, h0), M.p(u0, .06, h0)); }, [(u1 - u0) / 2, h1 - h0]); }
  // a little picture inside a frame on a wall piece: a = top-left, b = top-right, d = bottom-left (screen points)
  function at(a, b, d, s, t) { return [a[0] + (b[0] - a[0]) * s + (d[0] - a[0]) * t, a[1] + (b[1] - a[1]) * s + (d[1] - a[1]) * t]; }
  function quad(c, a, b, e, d, col) { c.fillStyle = col; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(e[0], e[1]); c.lineTo(d[0], d[1]); c.closePath(); c.fill(); }
  function cat(c, x, y, col, s) { s = s || 1; E(c, x, y, 3 * s, 2.4 * s, col); R(c, x - 2.5 * s, y - 3.5 * s, 1.4 * s, 1.6 * s, col); R(c, x + 1.2 * s, y - 3.5 * s, 1.4 * s, 1.6 * s, col); R(c, x - 1, y - .5, 1, 1, INK); R(c, x + 1, y - .5, 1, 1, INK); }

  // ---------- the pieces, chapter by chapter ----------
  // the cats
  add({ id: 'cat-beds', name: 'A pair of cat beds', tab: 'decor', w: 2, d: 1, kind: 'floor', h: 12, reward: 'cats',
    parts: [['bed', 'fab'], ['cushion', 'fab']], swatches: [{ bed: '#e46f8b', cushion: '#fff1e2' }, { bed: '#7fa7a0', cushion: '#f3d38a' }, { bed: '#c8a6d8', cushion: '#fff6ea' }, { bed: '#e99a70', cushion: '#fde3ea' }],
    draw: function (M) { [.5, 1.5].forEach(function (u) { M.eshadow(u, .55, 10); M.cyl(u, .5, .36, 6, 0, 'bed'); M.cyl(u, .5, .26, 3, 3, 'cushion'); }); } });
  add({ id: 'cat-art-wall', name: 'A gallery wall of cat art', tab: 'wall', w: 2, d: .15, kind: 'wall', mount: 22, h: 30, reward: 'cats',
    parts: [['frames', 'wood']], swatches: [{ frames: '#2f2228' }, { frames: '#e7bb4f' }, { frames: '#fff1e2' }, { frames: '#e46f8b' }],
    draw: function (M) {
      var F = M.ramp('frames');
      [[.1, .7, 12, 28, '#f3d38a', '#e2873a'], [.8, 1.3, 16, 30, '#cfe1ec', '#5d5560'], [1.4, 1.9, 8, 24, '#fde3ea', '#e2873a'], [.2, .6, 0, 9, '#e8f3dd', '#5d5560'], [.85, 1.25, 2, 13, '#fff6ea', '#e2873a']].forEach(function (q) {
        M.box(q[0], 0, q[1] - q[0], .06, q[3] - q[2], q[2], 'frames');
        wallFace(M, q[0] + .04, q[1] - .04, q[2] + 2, q[3] - 2, function (c, a, b, e, d) { quad(c, a, b, e, d, q[4]); var m = at(a, b, d, .5, .6); cat(c, m[0], m[1], q[5], (q[1] - q[0]) > .45 ? 1.2 : .8); });
      });
      void F;
    } });
  add({ id: 'cat-tree-big', name: 'A big cat tree', tab: 'decor', w: 1, d: 1, kind: 'floor', h: 74, reward: 'cats',
    parts: [['carpet', 'fab'], ['post', 'fab']], swatches: [{ carpet: '#c8a6d8', post: '#e6d3b0' }, { carpet: '#7fa7a0', post: '#d9b48a' }, { carpet: '#e46f8b', post: '#e6d3b0' }, { carpet: '#f3e6d6', post: '#c9a27a' }],
    draw: function (M) {
      M.shadow(.05, .05, .9, .9);
      M.box(.05, .05, .9, .9, 4, 0, 'carpet');
      M.cyl(.3, .3, .11, 60, 4, 'post'); M.cyl(.7, .7, .11, 26, 4, 'post');
      M.box(.35, .35, .62, .62, 4, 30, 'carpet');
      M.box(.05, .05, .6, .6, 14, 46, 'carpet');
      M.box(.0, .0, .7, .7, 4, 64, 'carpet');
      M.spr(.65, .9, 52, function (c, x, y) { E(c, x, y, 3, 3, '#1f1519'); }, [.05, 6]);
      if (M.props()) M.spr(.35, .35, 68, function (c, x, y) { R(c, x - 1, y - 2, 1, 6, '#e46f8b'); E(c, x - 1, y + 5, 2, 2, '#f3d38a'); }, [.05, 8]);
    } });
  // the garden (yard pieces)
  add({ id: 'tiered-birdbath', name: 'A birdbath', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 34, reward: 'garden',
    parts: [['stone', 'metal']], swatches: [{ stone: '#e6e1da' }, { stone: '#9cc1b6' }, { stone: '#c9b89c' }, { stone: '#f3d2c4' }],
    draw: function (M) {
      M.eshadow(.5, .55, 9);
      M.cyl(.5, .5, .22, 3, 0, 'stone'); M.cyl(.5, .5, .07, 14, 3, 'stone'); M.cyl(.5, .5, .38, 3, 17, 'stone'); M.cyl(.5, .5, .05, 8, 20, 'stone'); M.cyl(.5, .5, .2, 2, 28, 'stone');
      M.spr(.5, .5, 30, function (c, x, y) { E(c, x, y, 4, 1.6, '#7fc4dc'); R(c, x - 1, y - 4, 1, 3, '#bfe3ef'); if (M.props()) { R(c, x + 4, y - 4, 3, 3, '#4f6a9e'); R(c, x + 6, y - 4, 1, 1, '#f3d38a'); } }, [.2, 6]);
      M.spr(.5, .5, 20, function (c, x, y) { E(c, x, y, 7, 2.8, '#7fc4dc'); R(c, x - 4, y - 1, 3, 1, '#d6f1fa'); }, [.35, 3]);
    } });
  add({ id: 'lights-bench', name: 'A garden bench and string lights', tab: 'ydecor', yard: 'out', w: 2, d: 1, kind: 'floor', h: 50, reward: 'garden', lamp: true, use: 'lamp', moves: 'glow', light: { u: 1, v: .5, h: 42, r: 60 },
    parts: [['wood', 'wood'], ['iron', 'metal']], swatches: [{ wood: '#cf9d68', iron: '#3b3236' }, { wood: '#fff1e2', iron: '#3d6b5c' }, { wood: '#a8683f', iron: '#3b3236' }, { wood: '#7fa7a0', iron: '#55311d' }],
    draw: function (M) {
      M.shadow(.08, .2, 1.84, .6);
      [[.15, .3], [1.78, .3], [.15, .66], [1.78, .66]].forEach(function (q) { M.box(q[0], q[1], .07, .07, 10, 0, 'iron', { hi: false }); });
      M.box(.12, .3, 1.76, .44, 2, 10, 'wood'); M.box(.12, .26, 1.76, .06, 9, 14, 'wood');
      M.box(.02, .2, .06, .06, 46, 0, 'iron', { hi: false }); M.box(1.92, .2, .06, .06, 46, 0, 'iron', { hi: false });
      M.spr(1, .23, 44, function (c) {
        var a = M.p(.05, .23, 44), b = M.p(1.95, .23, 44), on = M.inst && M.inst.lit;
        c.strokeStyle = INK; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 8, b[0], b[1]); c.stroke();
        for (var k = 1; k < 8; k++) { var s = k / 8, x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s + 8 * 4 * s * (1 - s); R(c, x - 1, y, 2, 3, on ? '#fff3c4' : '#f3d38a'); if (on) R(c, x - 2, y - 1, 4, 5, 'rgba(255,214,140,.35)'); }
      }, [1, 10]);
    } });
  add({ id: 'rose-arbor', name: 'A rose arbor', tab: 'ystruct', yard: 'out', w: 2, d: 1, kind: 'floor', h: 58, reward: 'garden',
    parts: [['wood', 'wood'], ['rose', 'fab']], swatches: [{ wood: '#fff1e2', rose: '#d2363c' }, { wood: '#fff1e2', rose: '#f39bb0' }, { wood: '#a8683f', rose: '#d2363c' }, { wood: '#3d6b5c', rose: '#f7d24a' }],
    draw: function (M) {
      M.shadow(.05, .3, 1.9, .4);
      [[.1, .35], [.1, .6], [1.8, .35], [1.8, .6]].forEach(function (q) { M.box(q[0], q[1], .08, .08, 46, 0, 'wood'); });
      for (var k = 0; k < 6; k++) M.box(.05 + k * .36, .3, .06, .45, 3, 46, 'wood', { hi: false });
      M.box(.05, .33, 1.9, .05, 3, 49, 'wood'); M.box(.05, .67, 1.9, .05, 3, 49, 'wood');
      M.spr(1, .7, 0, function (c) {
        var Rr = M.ramp('rose');
        [[.14, 0, 46], [1.84, 0, 46]].forEach(function (s) { for (var h = 4; h < 48; h += 4) { var p = M.p(s[0], .72, h); E(c, p[0] + (h % 8 ? 2 : -2), p[1], 3, 2.2, '#4f8a5c'); if (h % 12 === 0) { R(c, p[0] - 1, p[1] - 1, 3, 3, Rr[1]); R(c, p[0], p[1] - 1, 1, 1, Rr[0]); } } });
        for (var u = .1; u < 1.9; u += .16) { var q = M.p(u, .72, 50); E(c, q[0], q[1] - 1, 3, 2, '#4f8a5c'); if (Math.round(u * 10) % 3 === 0) { R(c, q[0] - 1, q[1] - 3, 3, 3, Rr[1]); R(c, q[0], q[1] - 3, 1, 1, Rr[0]); } }
      }, [1, 54]);
    } });
  // the kitchen
  add({ id: 'herb-rail', name: 'A herb rail', tab: 'wall', w: 1, d: .25, kind: 'wall', mount: 26, h: 16, reward: 'kitchen',
    parts: [['rail', 'metal'], ['pots', 'metal']], swatches: [{ rail: '#c78f3e', pots: '#fff1e2' }, { rail: '#3b3236', pots: '#7fa7a0' }, { rail: '#7d7f86', pots: '#e46f8b' }, { rail: '#c78f3e', pots: '#c96f45' }],
    draw: function (M) {
      M.box(.05, 0, .9, .05, 1, 4, 'rail');
      [.22, .5, .78].forEach(function (u, i) { M.box(u - .08, .04, .16, .14, 6, 0, 'pots'); M.spr(u, .1, 6, function (c, x, y) { var L = ['#6cc35a', '#4f9a5c', '#6a9a7a'][i]; for (var k = -2; k <= 2; k++) R(c, x + k * 1.5, y - 5 - Math.abs(k % 2), 1, 5, L); E(c, x, y - 6, 3, 2, L); }, [.08, 8]); });
    } });
  add({ id: 'open-shelves', name: 'Open shelves', tab: 'wall', w: 2, d: .3, kind: 'wall', mount: 22, h: 30, reward: 'kitchen',
    parts: [['wood', 'wood'], ['dishes', 'plain']], swatches: [{ wood: '#cf9d68', dishes: '#fff6ea' }, { wood: '#55311d', dishes: '#bfe3ef' }, { wood: '#fff1e2', dishes: '#e46f8b' }, { wood: '#8e5a37', dishes: '#f3d38a' }],
    draw: function (M) {
      [0, 14].forEach(function (z) { M.box(.05, 0, 1.9, .3, 2, z, 'wood'); });
      M.spr(1, .15, 2, function (c) {
        var D = M.ramp('dishes');
        for (var k = 0; k < 4; k++) { var p = M.p(.25 + k * .1, .15, 2); E(c, p[0], p[1] - 5, 4, 5, D[1]); c.strokeStyle = D[2]; c.beginPath(); c.ellipse(p[0], p[1] - 5, 4, 5, 0, 0, 7); c.stroke(); }
        [.95, 1.15, 1.35].forEach(function (u) { var p = M.p(u, .15, 2); R(c, p[0] - 2, p[1] - 6, 5, 6, D[0]); R(c, p[0] + 3, p[1] - 5, 2, 3, D[2]); });
        for (var j = 0; j < 3; j++) { var q = M.p(.4 + j * .5, .15, 16); R(c, q[0] - 3, q[1] - 8, 6, 8, ['#e46f8b', '#7fa7a0', '#f3d38a'][j]); R(c, q[0] - 3, q[1] - 8, 6, 2, '#fff6ea'); }
        var g = M.p(1.7, .15, 16); E(c, g[0], g[1] - 3, 4, 3, '#6cc35a'); R(c, g[0] - 3, g[1] - 1, 6, 3, '#c96f45');
      }, [1, 28]);
    } });
  add({ id: 'breakfast-nook', name: 'A breakfast nook', tab: 'tables', w: 2, d: 2, kind: 'floor', h: 30, reward: 'kitchen', use: 'chair', seat: 13,
    parts: [['wood', 'wood'], ['cushion', 'fab']], swatches: [{ wood: '#fff1e2', cushion: '#e46f8b' }, { wood: '#cf9d68', cushion: '#7fa7a0' }, { wood: '#8e5a37', cushion: '#f3d38a' }, { wood: '#7fa7a0', cushion: '#fff6ea' }],
    draw: function (M) {
      M.shadow(0, 0, 2, 2);
      M.box(0, 0, 2, .5, 12, 0, 'wood'); M.box(0, .5, .5, 1.5, 12, 0, 'wood');
      M.box(0, 0, 2, .14, 26, 0, 'wood'); M.box(0, .14, .14, 1.86, 26, 0, 'wood');
      M.box(.14, .14, 1.86, .36, 3, 12, 'cushion'); M.box(.14, .5, .36, 1.5, 3, 12, 'cushion');
      M.cyl(1.2, 1.2, .06, 16, 0, 'wood'); M.cyl(1.2, 1.2, .45, 2, 16, 'wood');
      if (M.props()) M.spr(1.2, 1.2, 18, function (c, x, y) { E(c, x - 4, y, 4, 2, '#fff6ea'); E(c, x - 4, y - 1, 2, 1, '#f3d38a'); R(c, x + 3, y - 5, 3, 5, '#fff1e2'); R(c, x + 3, y - 5, 3, 1, '#8e5a37'); }, [.3, 8]);
    } });
  add({ id: 'retro-fridge', name: 'A retro fridge', tab: 'storage', row: 'kitchen', w: 1, d: 1, kind: 'floor', h: 56, reward: 'kitchen', use: 'fridge',
    parts: [['body', 'plain'], ['handle', 'metal']], swatches: [{ body: '#9cc1b6', handle: '#e6e1da' }, { body: '#f39bb0', handle: '#e6e1da' }, { body: '#f3d38a', handle: '#e6e1da' }, { body: '#fff1e2', handle: '#c78f3e' }],
    draw: function (M) {
      M.shadow(.08, .08, .84, .84);
      var b = M.box(.1, .12, .8, .8, 50, 2, 'body');
      M.box(.14, .16, .72, .72, 4, 52, 'body');
      M.on(b, function (c) { var H = M.ramp('handle'), a = M.p(.1, .92, 34), e = M.p(.9, .92, 34); SS.line(c, a, e, 'rgba(59,36,48,.5)'); var h1 = M.p(.78, .92, 40); R(c, h1[0] - 1, h1[1] - 8, 2, 9, H[1]); var h2 = M.p(.78, .92, 22); R(c, h2[0] - 1, h2[1] - 9, 2, 10, H[1]); var lg = M.p(.5, .92, 46); R(c, lg[0] - 4, lg[1], 8, 2, H[0]); });
      [[.15, .85], [.75, .85]].forEach(function (q) { M.box(q[0], q[1], .08, .08, 2, 0, 'handle', { hi: false }); });
    } });
  // holidays
  var SEASON_COLS = { spring: ['#f39bb0', '#fff1e2', '#8fd08c'], summer: ['#f7d24a', '#e46f8b', '#6cc35a'], fall: ['#e8862e', '#d2363c', '#c9a27a'], winter: ['#2f6b45', '#d2363c', '#f7d24a'] };
  add({ id: 'season-garland', name: 'A garland for every season', tab: 'wall', w: 2, d: .15, kind: 'wall', mount: 40, h: 10, reward: 'holidays', seasonal: true,
    parts: [['cord', 'fab']], swatches: [{ cord: '#55311d' }, { cord: '#fff1e2' }, { cord: '#e46f8b' }, { cord: '#3d6b5c' }],
    draw: function (M) {
      var S = SEASON_COLS[SS.gardenSeason ? SS.gardenSeason() : 'winter'];
      M.spr(1, .05, 0, function (c) {
        var a = M.p(.02, .08, 8), b = M.p(1.98, .08, 8), K = M.ramp('cord');
        c.strokeStyle = K[1]; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 6, b[0], b[1]); c.stroke();
        for (var k = 1; k < 12; k++) { var s = k / 12, x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s + 6 * 4 * s * (1 - s); E(c, x, y + 1, 2.4, 2, S[k % 3]); R(c, x - 1, y, 1, 1, '#fff'); }
      }, [1, 10]);
    } });
  add({ id: 'ornament-shelf', name: 'An ornament shelf', tab: 'wall', w: 1, d: .3, kind: 'wall', mount: 20, h: 30, reward: 'holidays',
    parts: [['wood', 'wood']], swatches: [{ wood: '#fff1e2' }, { wood: '#8e5a37' }, { wood: '#3d6b5c' }, { wood: '#d2363c' }],
    draw: function (M) {
      M.box(.05, 0, .06, .3, 28, 0, 'wood'); M.box(.89, 0, .06, .3, 28, 0, 'wood');
      [0, 9, 18, 27].forEach(function (z) { M.box(.05, 0, .9, .3, 2, z, 'wood'); });
      M.spr(.5, .15, 2, function (c) { var cols = ['#d2363c', '#f7d24a', '#4f8a5c', '#bfe3ef', '#e46f8b', '#c78f3e']; for (var r = 0; r < 3; r++) for (var k = 0; k < 3; k++) { var p = M.p(.25 + k * .25, .15, 2 + r * 9); E(c, p[0], p[1] - 3, 2.5, 2.5, cols[(r * 3 + k) % 6]); R(c, p[0] - 1, p[1] - 5, 1, 1, '#fff'); R(c, p[0], p[1] - 6, 1, 1, '#c78f3e'); } }, [.5, 28]);
    } });
  add({ id: 'holiday-village', name: 'A lit-up holiday village', tab: 'decor', w: 2, d: 1, kind: 'floor', h: 24, reward: 'holidays', lamp: true, use: 'lamp', moves: 'glow', light: { u: 1, v: .5, h: 12, r: 40 },
    parts: [['base', 'wood']], swatches: [{ base: '#fff1e2' }, { base: '#8e5a37' }, { base: '#3d6b5c' }, { base: '#7fa7a0' }],
    draw: function (M) {
      M.shadow(.05, .1, 1.9, .8);
      M.box(.05, .1, 1.9, .8, 4, 0, 'base');
      M.box(.1, .15, 1.8, .7, 1, 4, '#f4f1fb', { line: false });
      [[.2, .3, '#d2363c'], [.75, .25, '#4f6a9e'], [1.3, .35, '#e8862e']].forEach(function (q, i) {
        M.box(q[0], q[1], .4, .35, 10 + i * 2, 5, q[2]);
        M.spr(q[0] + .2, q[1] + .175, 15 + i * 2, function (c, x, y) { c.fillStyle = '#f4f1fb'; c.beginPath(); c.moveTo(x - 8, y + 2); c.lineTo(x, y - 5); c.lineTo(x + 8, y + 2); c.closePath(); c.fill(); }, [.2, 7]);
        M.spr(q[0] + .2, q[1] + .35, 7, function (c, x, y) { var on = M.inst && M.inst.lit; R(c, x - 2, y - 6, 3, 3, on ? '#fff3c4' : '#8fb3cc'); R(c, x + 2, y - 7, 2, 3, on ? '#ffd56b' : '#8fb3cc'); }, [.05, 6]);
      });
      M.spr(1.75, .7, 5, function (c, x, y) { R(c, x, y - 10, 1, 10, '#55311d'); c.fillStyle = '#2f6b45'; c.beginPath(); c.moveTo(x - 4, y - 2); c.lineTo(x + .5, y - 14); c.lineTo(x + 5, y - 2); c.closePath(); c.fill(); R(c, x, y - 15, 1, 1, '#f7d24a'); }, [.1, 16]);
    } });
  // home
  add({ id: 'mood-board', name: 'A mood board', tab: 'wall', w: 1, d: .1, kind: 'wall', mount: 24, h: 26, reward: 'home',
    parts: [['cork', 'fab'], ['frame', 'wood']], swatches: [{ cork: '#d9b48a', frame: '#fff1e2' }, { cork: '#c9a27a', frame: '#2f2228' }, { cork: '#e6d3b0', frame: '#e46f8b' }, { cork: '#d9b48a', frame: '#7fa7a0' }],
    draw: function (M) {
      M.box(.08, 0, .84, .06, 24, 0, 'frame');
      wallFace(M, .12, .88, 2, 22, function (c, a, b, e, d) {
        quad(c, a, b, e, d, M.ramp('cork')[1]);
        [[.1, .1, '#fff6ea', .35, .35], [.5, .05, '#9cc1b6', .4, .3], [.15, .55, '#e46f8b', .3, .35], [.55, .45, '#f3d38a', .35, .45]].forEach(function (q) { var p0 = at(a, b, d, q[0], q[1]), p1 = at(a, b, d, q[0] + q[3], q[1]), p3 = at(a, b, d, q[0], q[1] + q[4]), p2 = at(a, b, d, q[0] + q[3], q[1] + q[4]); quad(c, p0, p1, p2, p3, q[2]); R(c, (p0[0] + p1[0]) / 2, p0[1] + 1, 1, 1, '#d2363c'); });
      });
    } });
  add({ id: 'sewing-table', name: 'A sewing corner', tab: 'tables', w: 2, d: 1, kind: 'floor', h: 34, reward: 'home', use: 'chair', seat: 15,
    parts: [['wood', 'wood'], ['machine', 'plain']], swatches: [{ wood: '#fff1e2', machine: '#9cc1b6' }, { wood: '#cf9d68', machine: '#f39bb0' }, { wood: '#8e5a37', machine: '#fff6ea' }, { wood: '#7fa7a0', machine: '#f3d38a' }],
    draw: function (M) {
      M.shadow(.05, .05, 1.9, .9);
      legs(M, .05, .05, 1.95, .6, .06, 22, 'wood'); M.box(.03, .03, 1.94, .6, 3, 22, 'wood');
      M.box(.5, .15, .6, .3, 10, 25, 'machine'); M.box(.5, .15, .12, .3, 4, 35, 'machine'); M.box(.5, .15, .45, .12, 6, 33, 'machine');
      M.spr(1.5, .3, 25, function (c, x, y) { [['#e46f8b', 0], ['#4f6a9e', 4], ['#f3d38a', 8]].forEach(function (q) { R(c, x - 6 + q[1], y - 4, 3, 4, q[0]); R(c, x - 6 + q[1], y - 5, 3, 1, '#fff1e2'); }); }, [.2, 6]);
      M.cyl(1.2, .8, .16, 2, 14, '#e46f8b'); [[1.08, .68], [1.28, .68], [1.08, .88], [1.28, .88]].forEach(function (q) { M.box(q[0], q[1], .04, .04, 14, 0, 'wood', { hi: false }); });
    } });
  add({ id: 'dress-form', name: 'A dress form', tab: 'decor', w: 1, d: 1, kind: 'floor', h: 52, reward: 'home',
    parts: [['form', 'fab'], ['stand', 'wood']], swatches: [{ form: '#f3e6d6', stand: '#55311d' }, { form: '#e46f8b', stand: '#c78f3e' }, { form: '#2f2228', stand: '#c78f3e' }, { form: '#9cc1b6', stand: '#fff1e2' }],
    draw: function (M) {
      M.eshadow(.5, .5, 7);
      M.spr(.5, .5, 0, function (c, x, y) {
        var F = M.ramp('form'), S = M.ramp('stand');
        [[-6, 0], [6, 0], [0, 2]].forEach(function (q) { SS.line(c, [x, y - 12], [x + q[0], y + q[1]], S[1]); });
        R(c, x - 1, y - 26, 2, 14, S[1]);
        c.fillStyle = F[1]; c.beginPath(); c.moveTo(x - 7, y - 47); c.quadraticCurveTo(x - 10, y - 40, x - 5, y - 34); c.quadraticCurveTo(x - 8, y - 28, x - 7, y - 25); c.lineTo(x + 7, y - 25); c.quadraticCurveTo(x + 8, y - 28, x + 5, y - 34); c.quadraticCurveTo(x + 10, y - 40, x + 7, y - 47); c.closePath(); c.fill();
        c.strokeStyle = INK; c.stroke(); R(c, x - 6, y - 46, 4, 10, F[0]); R(c, x - 2, y - 50, 4, 3, S[1]);
        R(c, x - 7, y - 33, 14, 1, '#e46f8b');
      }, [.2, 52]);
    } });
  add({ id: 'drafting-table', name: 'A drafting table studio', tab: 'tables', w: 2, d: 1, kind: 'floor', h: 44, reward: 'home', use: 'chair', seat: 18,
    parts: [['wood', 'wood'], ['lamp', 'metal']], swatches: [{ wood: '#cf9d68', lamp: '#e46f8b' }, { wood: '#fff1e2', lamp: '#3b3236' }, { wood: '#8e5a37', lamp: '#7fa7a0' }, { wood: '#d9b48a', lamp: '#f3d38a' }],
    draw: function (M) {
      M.shadow(.05, .05, 1.9, .9);
      legs(M, .1, .1, 1.3, .8, .07, 26, 'wood');
      M.spr(.7, .45, 26, function (c) { var a = M.p(.05, .1, 34), b = M.p(1.35, .1, 34), e = M.p(1.35, .85, 26), d = M.p(.05, .85, 26); quad(c, a, b, e, d, M.ramp('wood')[0]); var i0 = at(a, b, d, .15, .15), i1 = at(a, b, d, .85, .15), i2 = at(a, b, d, .85, .85), i3 = at(a, b, d, .15, .85); quad(c, i0, i1, i2, i3, '#fff6ea'); SS.line(c, at(a, b, d, .25, .4), at(a, b, d, .7, .4), '#4f6a9e'); SS.line(c, at(a, b, d, .25, .6), at(a, b, d, .55, .6), '#e46f8b'); SS.line(c, at(a, b, d, .45, .3), at(a, b, d, .45, .75), '#4f6a9e'); }, [.7, 10]);
      M.cyl(1.7, .5, .18, 2, 18, '#55311d'); M.cyl(1.7, .5, .04, 18, 0, '#3b3236');
      M.spr(1.2, .15, 34, function (c, x, y) { var L = M.ramp('lamp'); SS.line(c, [x, y], [x + 4, y - 12], L[2]); SS.line(c, [x + 4, y - 12], [x - 4, y - 16], L[2]); R(c, x - 8, y - 18, 7, 4, L[1]); }, [.1, 20]);
    } });
  // friends
  add({ id: 'cushion-pile', name: 'Floor cushions', tab: 'seating', w: 2, d: 1, kind: 'floor', h: 12, reward: 'friends', use: 'chair', seat: 6, nap: true,
    parts: [['a', 'fab'], ['b', 'fab']], swatches: [{ a: '#e46f8b', b: '#f3d38a' }, { a: '#7fa7a0', b: '#c8a6d8' }, { a: '#e99a70', b: '#9cc1b6' }, { a: '#4f6a9e', b: '#fff1e2' }],
    draw: function (M) {
      M.shadow(.05, .1, 1.9, .8);
      M.box(.1, .15, .8, .7, 5, 0, 'a'); M.box(1.1, .15, .8, .7, 5, 0, 'b'); M.box(.6, .3, .75, .6, 5, 5, 'b');
      M.spr(.5, .5, 5, function (c, x, y) { R(c, x - 1, y - 1, 2, 2, 'rgba(59,36,48,.3)'); }, [.05, 2]);
    } });
  add({ id: 'snack-table', name: 'A snack table', tab: 'tables', w: 1, d: 1, kind: 'floor', h: 30, reward: 'friends',
    parts: [['wood', 'wood']], swatches: [{ wood: '#fff1e2' }, { wood: '#cf9d68' }, { wood: '#e46f8b' }, { wood: '#7fa7a0' }],
    draw: function (M) {
      M.shadow(.08, .08, .84, .84);
      legs(M, .12, .12, .88, .88, .06, 20, 'wood'); M.box(.08, .08, .84, .84, 3, 20, 'wood');
      if (M.props()) M.spr(.5, .5, 23, function (c, x, y) { E(c, x - 4, y, 5, 2.2, '#fff6ea'); for (var k = 0; k < 5; k++) R(c, x - 7 + k * 2, y - 2, 2, 2, ['#f3d38a', '#e8862e'][k % 2]); E(c, x + 5, y - 1, 3, 1.6, '#e2453c'); R(c, x + 2, y - 7, 3, 6, '#bfe3ef'); R(c, x + 2, y - 7, 3, 2, '#e46f8b'); }, [.3, 8]);
    } });
  add({ id: 'party-lights', name: 'String lights', tab: 'lights', w: 2, d: .1, kind: 'wall', mount: 44, h: 8, reward: 'friends', lamp: true, use: 'lamp', moves: 'glow', light: { u: 1, v: .1, h: 0, r: 50 },
    parts: [['bulbs', 'plain']], swatches: [{ bulbs: '#fff3c4' }, { bulbs: '#f39bb0' }, { bulbs: '#bfe3ef' }, { bulbs: '#f3d38a' }],
    draw: function (M) {
      M.spr(1, .05, 0, function (c) {
        var a = M.p(.02, .08, 6), b = M.p(1.98, .08, 6), on = M.inst && M.inst.lit, B = M.ramp('bulbs');
        c.strokeStyle = INK; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5, b[0], b[1]); c.stroke();
        for (var k = 1; k < 10; k++) { var s = k / 10, x = a[0] + (b[0] - a[0]) * s, y = a[1] + (b[1] - a[1]) * s + 5 * 4 * s * (1 - s); R(c, x - 1, y + 1, 2, 3, on ? B[0] : B[1]); if (on) R(c, x - 2, y, 4, 5, 'rgba(255,214,140,.3)'); }
      }, [1, 8]);
    } });
  add({ id: 'record-console', name: 'A record player console', tab: 'decor', w: 1, d: 1, kind: 'floor', h: 30, reward: 'friends',
    parts: [['wood', 'wood'], ['lid', 'plain']], swatches: [{ wood: '#8e5a37', lid: '#e46f8b' }, { wood: '#cf9d68', lid: '#7fa7a0' }, { wood: '#55311d', lid: '#f3d38a' }, { wood: '#fff1e2', lid: '#3b3236' }],
    draw: function (M, t) {
      M.shadow(.05, .1, .9, .8);
      legs(M, .1, .15, .9, .85, .06, 8, 'wood'); M.box(.06, .12, .88, .76, 14, 8, 'wood');
      M.box(.1, .16, .8, .68, 3, 22, 'lid');
      M.spr(.5, .5, 25, function (c, x, y) { E(c, x - 1, y, 7, 3.5, '#1f1519'); E(c, x - 1, y, 2, 1, '#e46f8b'); R(c, x - 3 + ((t || 0) % 2), y - 1, 1, 1, '#5d5560'); SS.line(c, [x + 7, y - 3], [x + 2, y + 1], '#e6e1da'); }, [.4, 4]);
      if (M.props()) M.spr(.5, .9, 8, function (c, x, y) { [['#e46f8b', 0], ['#4f6a9e', 3], ['#f3d38a', 6]].forEach(function (q) { R(c, x - 6 + q[1], y - 12, 3, 12, q[0]); }); }, [.2, 12]);
    } });
  // the two of us
  add({ id: 'cozy-throw', name: 'A cozy throw', tab: 'decor', w: 1, d: 1, kind: 'small', h: 8, reward: 'us',
    parts: [['throw', 'fab']], swatches: [{ throw: '#e46f8b' }, { throw: '#f3e6d6' }, { throw: '#7fa7a0' }, { throw: '#c8a6d8' }],
    draw: function (M) {
      M.eshadow(.5, .55, 6);
      M.spr(.5, .5, 0, function (c, x, y) { var T = M.ramp('throw'); for (var k = 0; k < 3; k++) { R(c, x - 7, y - 3 - k * 3, 14, 3, k % 2 ? T[1] : T[0]); R(c, x - 7, y - 1 - k * 3, 14, 1, T[2]); } for (var f = -6; f < 7; f += 2) R(c, x + f, y, 1, 2, T[1]); R(c, x - 7, y - 10, 14, 1, 'rgba(255,255,255,.4)'); }, [.3, 10]);
    } });
  add({ id: 'home-sign', name: 'A "home" sign', tab: 'wall', w: 1, d: .1, kind: 'wall', mount: 30, h: 12, reward: 'us',
    parts: [['board', 'wood'], ['letters', 'plain']], swatches: [{ board: '#fff1e2', letters: '#e46f8b' }, { board: '#8e5a37', letters: '#fff6ea' }, { board: '#2f2228', letters: '#f3d38a' }, { board: '#9cc1b6', letters: '#fff6ea' }],
    draw: function (M) {
      M.box(.06, 0, .88, .06, 11, 0, 'board');
      wallFace(M, .1, .9, 2, 10, function (c, a, b, e, d) {
        var L = M.ramp('letters')[1], m = at(a, b, d, .5, .5);
        c.font = '5px "Press Start 2P", monospace'; c.fillStyle = L; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('home', m[0], m[1] + 1); c.textAlign = 'left';
      });
    } });
  add({ id: 'photo-wall', name: 'A wall of pictures of you two', tab: 'wall', w: 2, d: .12, kind: 'wall', mount: 18, h: 34, reward: 'us',
    parts: [['frames', 'wood']], swatches: [{ frames: '#fff1e2' }, { frames: '#2f2228' }, { frames: '#e7bb4f' }, { frames: '#e46f8b' }],
    draw: function (M) {
      [[.1, .6, 18, 32], [.7, 1.1, 20, 34], [1.2, 1.9, 16, 30], [.15, .55, 2, 14], [.65, 1.25, 4, 16], [1.35, 1.75, 0, 12]].forEach(function (q, i) {
        M.box(q[0], 0, q[1] - q[0], .06, q[3] - q[2], q[2], 'frames');
        wallFace(M, q[0] + .04, q[1] - .04, q[2] + 2, q[3] - 2, function (c, a, b, e, d) {
          quad(c, a, b, e, d, ['#cfe1ec', '#fde3ea', '#e8f3dd', '#fff3c4', '#f3d2c4', '#d6e4f3'][i]);
          // the two of them, tiny: his dark hair, her ginger
          var m1 = at(a, b, d, .38, .55), m2 = at(a, b, d, .64, .55);
          E(c, m1[0], m1[1], 1.6, 1.6, '#f1c7a5'); R(c, m1[0] - 2, m1[1] - 2, 4, 1, '#4a3226'); R(c, m1[0] - 2, m1[1] + 2, 4, 3, '#4f6a9e');
          E(c, m2[0], m2[1], 1.6, 1.6, '#f6d3b7'); R(c, m2[0] - 2, m2[1] - 2, 4, 2, '#c8642e'); R(c, m2[0] - 2, m2[1] + 2, 4, 3, '#e46f8b');
        });
      });
    } });

  // ---------- the steps ----------
  var STEPS = SS.REWARD_PIECES = {
    cats: [['cat-beds'], ['cat-art-wall'], ['cat-tree-big']],
    garden: [['tiered-birdbath'], ['lights-bench'], ['rose-arbor']],
    kitchen: [['herb-rail'], ['open-shelves', 'breakfast-nook'], ['retro-fridge']],
    holidays: [['season-garland'], ['ornament-shelf'], ['holiday-village']],
    home: [['mood-board'], ['sewing-table', 'dress-form'], ['drafting-table']],
    friends: [['cushion-pile'], ['snack-table', 'party-lights'], ['record-console']],
    us: [['cozy-throw'], ['home-sign'], ['photo-wall']]
  };
  Object.keys(STEPS).forEach(function (k) { STEPS[k].forEach(function (ids, i) { ids.forEach(function (id) { SS.DEF[id].step = i; }); }); });
  SS.rewardSteps = function (k) { var n = SS.chapterCount ? SS.chapterCount(k) : 0; return n >= 10 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0; };
  // Life: unlock what the book has earned (once a second from game.js); the newest step gets its card
  SS.rewardsCheck = function (G) {
    if (G.mode !== 'life' || G.gig || G.menu || G.confirm) return false;
    // New Year's midnight: the card waits while the fireworks go (12:00 to 12:29 AM), then comes (Keegan, Dec 12)
    if (SS.newYearMidnight && SS.newYearMidnight(SS.now())) return false;
    var S = G.save, fresh = [];
    Object.keys(STEPS).forEach(function (k) {
      var n = SS.rewardSteps(k);
      for (var i = 0; i < n; i++) STEPS[k][i].forEach(function (id) { if (S.made.indexOf(id) < 0) { S.made.push(id); if (SS.markNew) SS.markNew(G, id); fresh.push(id); } });
    });
    if (!fresh.length) return false;
    G.menu = { kind: 'reward', ids: fresh, cur: 1 };
    G.changed(true);
    return true;
  };
  SS.drawRewardCard = function (G, W, H) {
    var m = G.menu, c = G.c, w = 200, rows = Math.min(3, m.ids.length), h = 52 + rows * 26 + (m.ids.length > 3 ? 10 : 0), x = (W - w) / 2, y = Math.max(8, (H - h) / 2);
    SS.R(0, 0, W, H, 'rgba(34,18,28,.62)'); SS.hit(G, 0, 0, W, H, function () {}, { block: true });
    SS.frame(x, y, w, h); SS.header(x, y, w, 'NEW IN YOUR CATALOG', '');
    m.ids.slice(0, 3).forEach(function (id, i) {
      var d = SS.DEF[id], ry = y + 24 + i * 26;
      SS.R(x + 6, ry, w - 12, 23, P.cell); SS.R(x + 6, ry + 22, w - 12, 1, P.trayEdge);
      var th = SS.thumb(id, 0); var k = Math.min(30 / th.width, 20 / th.height, 1); c.drawImage(th, x + 9, ry + 2 + (20 - th.height * k) / 2, th.width * k, th.height * k);
      SS.vt(d.name, x + 44, ry + 6, P.ink, 11);
    });
    if (m.ids.length > 3) SS.vt('and ' + (m.ids.length - 3) + ' more', x + 44, y + 24 + 3 * 26, P.soft, 10);
    var by = y + h - 24;
    SS.btn(x + 8, by, 88, 'LATER', m.cur === 0, 16, 6); SS.btn(x + w - 96, by, 88, 'PLACE IT', m.cur === 1, 16, 6);
    SS.hit(G, x + 6, by - 2, 92, 20, function () { G.menu = null; });
    SS.hit(G, x + w - 98, by - 2, 92, 20, function () { SS.placeReward(G); });
  };
  SS.rewardRibbon = function (c, x, y) { R(c, x, y, 7, 9, '#e46f8b'); R(c, x + 1, y + 9, 2, 2, '#e46f8b'); R(c, x + 4, y + 9, 2, 2, '#e46f8b'); R(c, x + 2, y + 2, 3, 3, '#ffd56b'); };
  SS.placeReward = function (G) {
    var m = G.menu, id = m.ids[0]; G.menu = null;
    var d = SS.DEF[id]; if (d.yard && !G.yard && SS.enterYard) SS.enterYard(G);
    G.tray.open = true; G.tray.tab = d.tab; G.tray.page = 0;
    G.takeCard({ id: id, def: d, sw: 0, stored: 0 });
  };
  SS.rewardPress = function (G, k) {
    var m = G.menu; if (k === 'left' || k === 'right') m.cur = 1 - m.cur;
    if (k === 'a') { if (m.cur) SS.placeReward(G); else G.menu = null; }
    if (k === 'b' || k === 'start') G.menu = null;
  };
})();
