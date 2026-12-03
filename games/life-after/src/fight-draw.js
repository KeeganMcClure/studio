// Life After: fights drawn on the map (spec 003; mockup 10-fights). The dead on the map, the next-step marks,
// the aware tag, sight cones, the noise ring, the picked target's bracket, the tabs under the top bar and the bottom
// box; and low SAN's grit, phantoms and fake marks (spec 003, 11). Red is for the dead; cyan stays for usable things.
// window.LAFD.
//
//   var D = LAFD.make(C, Z)   C: the game's helpers (U, run(), me, dark(), here(), sec(), V, held(), mixtape())
//   D.sprites(list, ox, oy, now)   adds each zombie you can see and each body to the map's back-to-front list
//   D.over(ox, oy, now)            cones, ring, marks, tags, brackets, phantoms (drawn over the dark at night)
//   D.grit()                       low SAN grit, under the top bar and the box
//   D.tabs(y, x)                   the weapon and SNEAKING tabs beside the place tab; returns the next x
//   D.box()                        the bottom box when the dead are close; returns its top, or the screen's height
//   D.turn()                       after each world turn: phantoms come and go, fake marks move
(function () {
  var P = LA.P, R = LA.R, px = LA.px, T = 16, DIRS = StudioMove.DIRS;
  var RED = '#e8483a', REDD = '#9a2a20', WARM = P.warm;
  function make(C, Z) {
    var D = {}, U = C.U, disp = {}, ph = null, fakes = [], fakeRing = null, iconC = {};
    var F8 = U.F8, F12 = U.F12, F16 = U.F16;
    function run() { return C.run(); }
    function san() { return run().surv.needs.san; }

    // ---- the dead on the map, gliding a tile per step like you do ----
    function pos(z) {
      var d = disp[z.id], tx = z.x * T, ty = z.y * T;
      if (!d || d.in !== z.in || Math.abs(d.x - tx) > 40 || Math.abs(d.y - ty) > 40) d = disp[z.id] = { x: tx, y: ty, in: z.in, f: 0 };
      var mv = d.x !== tx || d.y !== ty;
      if (mv) { d.x += Math.sign(tx - d.x) * Math.min(1.6, Math.abs(tx - d.x)); d.y += Math.sign(ty - d.y) * Math.min(1.6, Math.abs(ty - d.y)); d.f++; }
      d.mv = mv; return d;
    }
    D.sprites = function (list, ox, oy, now) {
      Z.bodies().forEach(function (b) {
        list.push({ y: b.y * T + 4, f: function () { LAZA.body(U.g, ox + b.x * T - 1, oy + b.y * T + 2, b); } });
      });
      Z.inSpace().forEach(function (z) {
        var d = pos(z);
        if (!Z.visible(z)) return;
        list.push({ y: d.y + T, f: function () {
          var g = U.g, step = d.mv ? (Math.floor(d.f / 5) % 2) + 1 : 0, sp = LAZA.sprite(z, z.d, z.k === 'crawl' ? 0 : step);
          if (z.k === 'crawl') { LA.shadow(g, ox + d.x + 8, oy + d.y + 14, 9, 0.32); g.drawImage(sp, ox + d.x - 7, oy + d.y - 2); return; }
          var bob = z.down > 0 ? 6 : 0;
          LA.shadow(g, ox + d.x + 8, oy + d.y + 14, 6, 0.38); g.drawImage(sp, ox + d.x - 1, oy + d.y - 14 + bob);
        } });
      });
    };
    D.disp = function (z) { return disp[z.id] || { x: z.x * T, y: z.y * T }; };

    // ---- the marks ----
    // tile corners: four small L shapes; a chevron in the middle pointing the way it comes
    // tile corners: four small L shapes with a shadow, as mockup 10 draws them
    function corners(g, x, y, col, a) {
      g.globalAlpha = a;
      [[0, 0, 1, 1], [T - 4, 0, -1, 1], [0, T - 4, 1, -1], [T - 4, T - 4, -1, -1]].forEach(function (c) {
        var X = x + c[0] + (c[2] < 0 ? 3 : 0), Y = y + c[1] + (c[3] < 0 ? 3 : 0);
        R(g, 'rgba(10,12,14,.55)', c[2] > 0 ? X + 1 : X - 2, Y + 1, 4, 1);
        R(g, col, c[2] > 0 ? X : X - 3, Y, 4, 1); R(g, col, X, c[3] > 0 ? Y : Y - 3, 1, 4);
      });
      g.globalAlpha = 1;
    }
    // a small chevron in the middle of the tile, pointing the way it comes (mockup 10)
    function chevron(g, x, y, dir, col, a) {
      g.globalAlpha = a; var d = DIRS[dir], mx = x + 8, my = y + 8;
      for (var i = 0; i < 3; i++) {
        var s2 = i - 1;
        if (d[1]) { var yy = my + (d[1] > 0 ? -s2 * s2 + 1 : s2 * s2 - 1) - 1; px(g, col, mx + s2 * 2, yy); px(g, col, mx + s2 * 2 + 1, yy); }
        else { var xx = mx + (d[0] > 0 ? -s2 * s2 + 1 : s2 * s2 - 1) - 1; px(g, col, xx, my + s2 * 2); px(g, col, xx, my + s2 * 2 + 1); }
      }
      g.globalAlpha = 1;
    }
    function tag(g, x, y) { // the aware tag: a small red flag with a ! over the head
      R(g, 'rgba(10,12,14,.5)', x + 1, y + 1, 7, 9); R(g, RED, x, y, 7, 9); R(g, REDD, x, y + 8, 7, 1); R(g, '#f4e8d0', x + 3, y + 2, 1, 4); R(g, '#f4e8d0', x + 3, y + 7, 1, 1);
      px(g, RED, x + 3, y + 9);
    }
    // the sight cone: a faint red wedge, 90 degrees, fading out to its range, with dashed edges (mockup 10). Walls and
    // closed doors cut it: the wedge is clipped to the tiles it can really see.
    var ANG = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 };
    function cone(g, z, ox, oy) {
      var tiles = Z.cone(z); if (!tiles.length) return;
      var d = pos(z), night = C.dark() > 0.5, a = night ? 1 : 0.8, range = night ? 3 : 6, r = range * T, cx = ox + d.x + 8, cy = oy + d.y + 8, ang = ANG[z.d];
      g.save();
      g.beginPath(); tiles.forEach(function (t) { g.rect(ox + t[0] * T, oy + t[1] * T, T, T); }); g.clip();
      var gr = g.createRadialGradient(cx, cy, 4, cx, cy, r); gr.addColorStop(0, 'rgba(224,80,58,' + (0.2 * a) + ')'); gr.addColorStop(1, 'rgba(224,80,58,' + (0.04 * a) + ')');
      g.fillStyle = gr; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, r + 8, ang - Math.PI / 4, ang + Math.PI / 4); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(224,80,58,' + (0.45 * a) + ')'; g.lineWidth = 1; g.setLineDash([2, 3]); g.beginPath();
      [-1, 1].forEach(function (s2) { g.moveTo(cx, cy); g.lineTo(cx + Math.cos(ang + s2 * Math.PI / 4) * r, cy + Math.sin(ang + s2 * Math.PI / 4) * r); });
      g.stroke(); g.restore();
    }
    // the noise ring: pale dashes at the ring's edge, in tiles, and a faint wash inside (mockup 10: the game has no sound)
    function ring(g, r, x, y, ox, oy, a, fake) {
      var cx = ox + x * T + 8, cy = oy + y * T + 8, rad = (r + 0.5) * T;
      if (C.mixtape()) rad = Math.max(T * 1.5, rad - T);
      g.save(); g.globalAlpha = a;
      g.fillStyle = 'rgba(232,220,192,.07)'; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill();
      var n = Math.max(12, Math.round(rad * 2 * Math.PI / 7)), off = fake ? 0.5 : 0;
      for (var i = 0; i < n; i++) { var t = (i + off) / n * Math.PI * 2, X = cx + Math.cos(t) * rad, Y = cy + Math.sin(t) * rad * 0.92; R(g, 'rgba(10,12,14,.45)', X, Y + 1, 3, 1); R(g, '#e8dcc0', X - 1, Y, 3, 1); }
      var r2 = rad - 5; for (var k = 0; k < n; k += 2) { var t2 = (k + 0.5) / n * Math.PI * 2; px(g, 'rgba(232,220,192,.55)', cx + Math.cos(t2) * r2, cy + Math.sin(t2) * r2 * 0.92); }
      g.restore();
    }
    // the picked target: a thin box round it, red when it can fight back, warm for a sure kill (cyan stays for usable things)
    function bracket(g, x, y, w, h, col) { g.strokeStyle = col; g.lineWidth = 1; g.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, w, h); }
    D.over = function (ox, oy, now) {
      var g = U.g, list = Z.inSpace(), seen = list.filter(Z.visible), t = C.run().town;
      // Tracker (Outdoors 3): their tracks on the ground
      if (C.V.can('Tracker')) list.forEach(function (z) { (z.tr || []).forEach(function (p, i) { if (p[2] !== z.in) return; g.globalAlpha = 0.25 + i * 0.08; R(g, '#3a2a1e', ox + p[0] * T + 5, oy + p[1] * T + 9, 2, 3); R(g, '#3a2a1e', ox + p[0] * T + 9, oy + p[1] * T + 6, 2, 3); g.globalAlpha = 1; }); });
      seen.forEach(function (z) { if (!Z.unaware(z) || z.k !== 'frozen') cone(g, z, ox, oy); });
      // the noise ring, for one turn
      var rg = Z.ring;
      if (rg && rg.sec === t.sec && rg.in === t.inside && C.run().zeds.turn - rg.turn <= 0) ring(g, rg.r, rg.x, rg.y, ox, oy, 1);
      if (fakeRing && fakeRing.in === t.inside) ring(g, fakeRing.r, fakeRing.x, fakeRing.y, ox, oy, 0.6, true);
      // next-step marks: red corners and a chevron the way it comes; fake ones a little fainter
      seen.forEach(function (z) {
        if (!z.plan) return;
        var x = ox + z.plan.x * T, y = oy + z.plan.y * T;
        corners(g, x, y, RED, 0.95);
        if (z.plan.atk) { var dx = C.me.x - z.x, dy = C.me.y - z.y; chevron(g, x, y, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'), RED, 0.95); }
        else chevron(g, x, y, z.plan.d, RED, 0.95);
      });
      fakes.forEach(function (f) { if (f.in !== t.inside) return; var x = ox + f.x * T, y = oy + f.y * T; corners(g, x, y, RED, 0.55); chevron(g, x, y, f.d, RED, 0.55); });
      // aware tags
      seen.forEach(function (z) { if (Z.unaware(z)) return; var d = pos(z); tag(g, ox + d.x + 4, oy + d.y - 26 + (z.k === 'crawl' ? 16 : 0)); });
      // the picked target
      var tg = Z.target();
      if (tg) { var d2 = pos(tg.z); if (tg.z.k === 'crawl') bracket(g, ox + d2.x - 8, oy + d2.y - 2, 31, 19, tg.sure ? WARM : RED); else bracket(g, ox + d2.x - 2, oy + d2.y - 15, 19, 30, tg.sure ? WARM : RED); }
      // a phantom, standing in a shadow at the edge of sight
      if (ph && ph.in === t.inside) LAZA.phantom(g, ox + ph.x * T, oy + ph.y * T - 14, 0.55 + 0.1 * Math.sin(now / 400));
    };
    // ---- low SAN grit: very light from 50, growing as SAN drops (bible, Art: Low SAN). Never over text or the HUD. ----
    D.grit = function (top, bottom) {
      var s = san(); if (s >= 50) return;
      var g = U.g, k = (50 - s) / 50, n = Math.round(30 + 260 * k), seed = Math.floor(performance.now() / 160);
      g.fillStyle = 'rgba(8,8,6,' + (0.25 + 0.35 * k).toFixed(2) + ')';
      for (var i = 0; i < n; i++) { var h = (seed * 9301 + i * 49297) % 233280, x = (h * 7) % U.W, y = top + (h * 13) % Math.max(1, bottom - top); g.fillRect(x, y, 1 + (i % 3 === 0 ? 1 : 0), 1); }
      // the edges darken a little, like tired eyes
      var gr = g.createRadialGradient(U.W / 2, (top + bottom) / 2, 60, U.W / 2, (top + bottom) / 2, 180);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,' + (0.35 * k).toFixed(2) + ')');
      g.fillStyle = gr; g.fillRect(0, top, U.W, bottom - top);
    };
    // ---- phantoms and fake marks come and go with each turn (spec 003, 11) ----
    var UNEASY = ['Something moved by the {x}.', 'Was that someone by the {x}?', 'I saw a shape near the {x}. Gone now.', 'Someone\'s standing by the {x}. No. Nobody.'];
    var NEAR = ['pump', 'fence', 'car', 'mailbox', 'corner', 'window', 'door', 'trees'];
    D.turn = function () {
      var s = san(), t = run().town, r = C.dice();
      fakes = []; fakeRing = null;
      if (ph) { ph.left--; var dd = Z.dist(ph.x, ph.y, C.me.x, C.me.y); if (ph.left <= 0 || dd < ph.d - 0.5 || ph.in !== t.inside) ph = null; else ph.d = dd; }
      if (s < 50 && !ph && r.next() < (s < 30 ? 0.06 : 0.03)) spawnPhantom(s, r);
      if (s < 30) {
        var n = r.int(3);
        for (var i = 0; i < n; i++) { var f = openNear(2, 5, r); if (f) fakes.push({ x: f[0], y: f[1], d: ['up', 'down', 'left', 'right'][r.int(4)], in: t.inside }); }
        if (r.int(8) === 0) { var c = openNear(3, 6, r); if (c) fakeRing = { x: c[0], y: c[1], r: 2 + r.int(3), in: t.inside }; }
      }
    };
    function openNear(a, b, r) {
      for (var tries = 0; tries < 20; tries++) {
        var ang = r.next() * 6.283, d = a + r.next() * (b - a), x = Math.round(C.me.x + Math.cos(ang) * d), y = Math.round(C.me.y + Math.sin(ang) * d);
        if (C.open(x, y) && !Z.at(x, y)) return [x, y];
      }
      return null;
    }
    function spawnPhantom(s, r) {
      var dark = C.dark() > 0.5, t = run().town;
      // in a shadow at the edge of sight; from 15, out in the street even by day
      var lo = dark ? C.lightR() + 0.5 : 5, hi = dark ? C.lightR() + 2.5 : 8;
      var spot = openNear(lo, hi, r); if (!spot) return;
      if (!dark && s >= 15 && t.inside < 0) { var B = C.shade; if (B && !B(spot[0], spot[1])) return; }
      ph = { x: spot[0], y: spot[1], in: t.inside, left: 4 + r.int(4), d: Z.dist(spot[0], spot[1], C.me.x, C.me.y) };
      C.note('phantom', 'There was someone standing there. Then there wasn\'t. I\'m so tired.');
      C.toast(UNEASY[r.int(UNEASY.length)].replace('{x}', NEAR[r.int(NEAR.length)]), 2600);
    };
    D.phantom = function () { return ph; };

    // ---- the tabs under the top bar: your weapon and its wear (or the gun and its rounds), and SNEAKING ----
    function smallIcon(id) {
      if (iconC[id]) return iconC[id];
      var c = document.createElement('canvas'); c.width = 20; c.height = 20; var g = c.getContext('2d'); g.imageSmoothingEnabled = false; LAIC.draw(g, id, 0, 0); return (iconC[id] = c);
    }
    // wear marks, as mockup 10: four small bars, warm, red at a quarter left (spec 003, 5)
    function marks(g, x, y, it, hgt) {
      var w = it.w == null ? 100 : it.w, n = Math.ceil(w / 25), low = n <= 1;
      for (var k = 0; k < 4; k++) { var on = k < n; R(g, on ? (low ? RED : WARM) : '#2a3234', x + k * 5, y, 3, hgt || 6); if (on) R(g, 'rgba(255,255,255,.3)', x + k * 5, y, 3, 1); }
    }
    D.weaponLine = function () {
      var w = Z.weapon();
      if (w.id === 'fists') return { id: null, name: w.arm ? 'Fists (arm)' : 'Fists' };
      var d = LAI.ITEMS[w.id];
      if (w.gun) return { id: w.id, name: d.short, gun: 1, ld: w.it.ld || 0, shots: w.gun[3], spare: C.count(d.ammo) };
      return { id: w.id, name: d.short, it: w.it, ring: w.m[3] };
    };
    // tabs under the top bar (mockup 10): the place (drawn by the game), then what's in your hand with its icon and wear
    // (or the gun and its rounds) once one of them is within 6 tiles, then SNEAKING (or RUNNING) while sneaking is on (tap B)
    D.tabs = function (y, x) {
      var g = U.g; g.font = F12;
      if (Z.near(6).length || D.closeAny()) {
        var wl = D.weaponLine(), txt = (wl.gun ? wl.name + ' ' + wl.ld + '/' + wl.shots : wl.name).toUpperCase();
        var w = Math.ceil(g.measureText(txt).width) + 8 + (wl.id ? 16 : 0) + (wl.it ? 22 : 0);
        R(g, '#14181a', x, y, w, 12); R(g, '#4e5854', x, y + 11, w, 1);
        var tx = x + 4;
        if (wl.id) { g.save(); g.beginPath(); g.rect(tx - 2, y, 16, 11); g.clip(); g.drawImage(smallIcon(wl.id), 0, 0, 20, 20, tx - 2, y, 14, 14); g.restore(); tx += 16; }
        U.text(txt, tx, y, F12, WARM); tx += Math.ceil(g.measureText(txt).width) + 4;
        if (wl.it) marks(g, tx, y + 3, wl.it, 4);
        x += w + 2;
      }
      if (C.running() || C.sneaking()) {
        var running = C.running(), st = running ? 'RUNNING' : 'SNEAKING', w2 = Math.ceil(g.measureText(st).width) + 8;
        R(g, '#14181a', x, y, w2, 12); R(g, running ? RED : '#9aa094', x, y + 11, w2, 1); U.text(st, x + 4, y, F12, running ? RED : P.text);
        x += w2 + 2;
      }
      return x;
    };
    D.closeAny = function () { return Z.inSpace().some(function (z) { return Z.visible(z) && Z.dist(z.x, z.y, C.me.x, C.me.y) <= 6.5; }); };

    // ---- the bottom box (bible, Combat: the target, your weapon, its wear and your chance before you swing) ----
    var KIND = { sham: 'SHAMBLER', fresh: 'FRESH TURN', crawl: 'CRAWLER', frozen: 'FROZEN' };
    D.subject = function () {
      var tg = Z.target();
      if (tg) return tg;
      var near = Z.near(6).sort(function (a, b) { return Z.dist(a.x, a.y, C.me.x, C.me.y) - Z.dist(b.x, b.y, C.me.x, C.me.y); })[0];
      return near ? { z: near, out: true, aware: !Z.unaware(near) } : null;
    };
    D.state = function (s) {
      var z = s.z, d = Z.man(z.x, z.y, C.me.x, C.me.y);
      if (z.k === 'frozen') return 'frozen still';
      if (Z.grabber() === z) return 'has hold of you';
      if (Z.unaware(z)) return 'hasn\'t seen you';
      if (d === 1) return 'next to you';
      if (Z.unaware(z)) return 'hasn\'t seen you';
      return Math.round(Z.dist(z.x, z.y, C.me.x, C.me.y)) + ' tiles off';
    };
    // the keys for this moment, along the box's foot (mockup 10: "A swing    B+dir run    L bag"); each is tappable
    D.buttons = function (s) {
      var out = [], wl = D.weaponLine(), hand = Z.hand();
      if (s && !s.out) {
        if (s.gun && !(hand && hand.ld > 0)) out.push(['A reload', 'a']);
        else out.push([s.gun ? 'A shoot' : s.sure ? 'A strike' : 'A swing', 'a']);
        if (s.gun && C.V.can('Steady shot') && !s.aimed) out.push(['Aim', 'aim']);
        if (s.next && !s.gun && !s.sure && C.V.can('Shove')) out.push(['Shove', 'shove']);
      }
      if (wl.gun && hand && (hand.ld || 0) < wl.shots && wl.spare && !(s && !s.out && !(hand.ld > 0))) out.push(['Reload', 'reload']);
      out.push([C.runOK() ? 'B+dir run' : C.sneaking() ? 'B walk' : 'B sneak', null]);
      if (out.length < 4) out.push(['L bag', 'bag']);
      return out;
    };
    // the bottom box (mockup 10; bible, Combat): the target in a frame with its kind and who it was, your weapon's icon,
    // name, wear and ring, the chance large on the right, and the keys along its foot
    D.box = function () {
      var s = D.subject(); if (!s) return U.H;
      var g = U.g, W = U.W, h = 62, x = 3, y = U.H - h - 3, w = W - 6, z = s.z, warm = s.sure && !s.out;
      R(g, 'rgba(0,0,0,.4)', x + 2, y + 2, w, h); R(g, P.card, x, y, w, h); R(g, P.line, x, y, w, 1); R(g, P.line, x, y, 1, h); R(g, '#4e5854', x, y + h - 1, w, 1); R(g, '#4e5854', x + w - 1, y, 1, h);
      U.hit(x, y, w, h, function () {});
      // the target, standing in a small frame
      R(g, '#4e5854', x + 4, y + 4, 26, 34); R(g, '#22302e', x + 5, y + 5, 24, 32); R(g, '#2e3e3c', x + 5, y + 27, 24, 10);
      var sp = LAZA.sprite(z, z.k === 'crawl' ? 'right' : 'down', 0);
      if (z.k === 'crawl') g.drawImage(sp, 0, 0, 30, 18, x + 5, y + 18, 24, 14); else { g.save(); g.beginPath(); g.rect(x + 5, y + 5, 24, 32); g.clip(); g.drawImage(sp, x + 8, y + 5); g.restore(); }
      U.text(KIND[z.k], x + 36, y + 6, F8, s.out ? P.dim : warm ? WARM : RED);
      var sub = LAZA.ROLES[z.role].name + ' · ' + D.state(s), cx = x + w - 62;
      g.font = F12; while (g.measureText(sub).width > cx - x - 42 && sub.indexOf(' ') > 0) sub = sub.replace(/,? [^ ]+$/, '');
      U.text(sub, x + 36, y + 14, F12, P.dim);
      // your weapon: its icon, name and wear, and its ring
      var wl = D.weaponLine(), wy = y + 28;
      R(g, '#22302e', x + 35, wy - 1, 22, 22);
      if (wl.id) g.drawImage(smallIcon(wl.id), x + 36, wy); else { R(g, '#c8a888', x + 42, wy + 7, 8, 6); R(g, '#a8886a', x + 42, wy + 12, 8, 1); }
      var wn = wl.name + (wl.gun ? '  ' + wl.ld + '/' + wl.shots + (wl.spare ? ' +' + wl.spare : '') : '');
      g.font = F12; while (g.measureText(wn).width > cx - x - 68 && wn.length > 3) wn = wn.slice(0, -1);
      U.text(wn, x + 61, wy, F12, P.text);
      var rt = '· ring ' + (wl.gun ? 15 : s.sure && !s.out ? 2 : wl.ring || 2), rx = x + 61;
      if (wl.it) { marks(g, rx, wy + 13, wl.it); rx += 23; }
      U.text(rt, rx, wy + 10, F12, P.dim);
      // the chance, big, in its own panel on the right
      R(g, '#4e5854', cx - 4, y + 5, 1, 42);
      if (!s.out) {
        g.font = '14px "Press Start 2P"'; g.textBaseline = 'top'; var ct = s.chance + '%', cw = g.measureText(ct).width;
        g.fillStyle = warm ? WARM : P.text; g.fillText(ct, cx + (60 - cw) / 2, y + 12);
        var lab = warm ? 'sure kill' : 'to hit'; U.text(lab, cx + (60 - U.width(lab, F12)) / 2, y + 30, F12, P.dim);
      } else { var nr = 'not in reach'; U.text(nr, cx + (60 - U.width(nr, F12)) / 2, y + 20, F12, P.dim); }
      // the keys for this moment, centred along the foot; a tap on one does it
      R(g, '#1c2224', x + 1, y + h - 12, w - 2, 11);
      var keys = D.buttons(s), gap = 16, tw = keys.reduce(function (n, k) { return n + U.width(k[0], F12); }, 0) + gap * (keys.length - 1), kx = x + Math.round((w - tw) / 2);
      keys.forEach(function (k) {
        var kw = Math.ceil(U.width(k[0], F12));
        U.text(k[0], kx, y + h - 12, F12, k[1] ? P.text : P.dim);
        if (k[1]) (function (b) { U.hit(kx - 4, y + h - 13, kw + 8, 13, function () { C.boxButton(b); }); })(k[1]);
        kx += kw + gap;
      });
      return y;
    };
    return D;
  }
  window.LAFD = { make: make };
})();
