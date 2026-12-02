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
    function corners(g, x, y, col, a) {
      g.globalAlpha = a; var L = 4;
      [[0, 0, 1, 1], [T - 1, 0, -1, 1], [0, T - 1, 1, -1], [T - 1, T - 1, -1, -1]].forEach(function (c) { R(g, col, x + c[0] + (c[2] < 0 ? -L + 1 : 0), y + c[1], L, 1); R(g, col, x + c[0], y + c[1] + (c[3] < 0 ? -L + 1 : 0), 1, L); });
      g.globalAlpha = 1;
    }
    function chevron(g, x, y, dir, col, a) {
      g.globalAlpha = a; var d = DIRS[dir], p = [-d[1], d[0]], tx = x + 7 + d[0] * 2 + (d[0] > 0 ? 1 : 0), ty = y + 7 + d[1] * 2 + (d[1] > 0 ? 1 : 0);
      for (var k = 0; k < 4; k++) for (var s2 = -1; s2 <= 1; s2 += 2) { var ax = tx - d[0] * k + p[0] * k * s2, ay = ty - d[1] * k + p[1] * k * s2; R(g, col, ax, ay, 1, 1); R(g, col, ax - d[0], ay - d[1], 1, 1); }
      g.globalAlpha = 1;
    }
    function tag(g, x, y) { // the aware tag: a small red flag with a ! over the head
      R(g, 'rgba(0,0,0,.4)', x + 1, y + 1, 7, 9); R(g, RED, x, y, 7, 9); R(g, REDD, x, y + 8, 7, 1); R(g, '#fff4e0', x + 3, y + 2, 1, 4); R(g, '#fff4e0', x + 3, y + 7, 1, 1);
      px(g, RED, x + 3, y + 9); px(g, RED, x + 3, y + 10);
    }
    function dashes(g, x0, y0, x1, y1, col, a) {
      g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = 1; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
    }
    function cone(g, z, ox, oy) {
      var tiles = Z.cone(z); if (!tiles.length) return;
      var d = pos(z);
      g.save(); g.globalAlpha = C.dark() > 0.5 ? 0.2 : 0.13; g.fillStyle = RED;
      tiles.forEach(function (t) { g.fillRect(ox + t[0] * T, oy + t[1] * T, T, T); });
      g.restore();
      // the two dashed edges, out to where a wall cuts them
      var dd = DIRS[z.d], range = C.dark() > 0.5 ? 3 : 6, cx = ox + d.x + 8, cy = oy + d.y + 8;
      [-1, 1].forEach(function (s) {
        var ex = dd[0] - dd[1] * s, ey = dd[1] + dd[0] * s, n = Math.SQRT1_2, len = 0, blk = Z.blocker(z.sec, z.in);
        for (var k = 1; k <= range; k++) { var tx = z.x + Math.round(ex * n * k), ty = z.y + Math.round(ey * n * k); if (blk(tx, ty)) break; len = k; }
        if (len) dashes(g, cx, cy, cx + ex * n * len * T, cy + ey * n * len * T, RED, 0.55);
      });
    }
    function ring(g, r, x, y, ox, oy, a, fake) {
      var cx = ox + x * T + 8, cy = oy + y * T + 8, rad = r * T + 8;
      if (C.mixtape()) rad = Math.max(T, rad - T);
      g.save(); g.globalAlpha = a * 0.1; g.fillStyle = '#e8e4d8'; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.fill();
      g.globalAlpha = a * 0.75; g.strokeStyle = '#e8e4d8'; g.setLineDash([4, 4]); g.lineDashOffset = fake ? 2 : 0; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, rad, 0, 7); g.stroke();
      g.restore();
      g.globalAlpha = a * 0.85; U.text(String(r), cx + rad * 0.7 + 2, cy - rad * 0.7 - 6, F12, '#e8e4d8'); g.globalAlpha = 1;
    }
    function bracket(g, x, y, w, h, col) {
      var L = 4; R(g, 'rgba(0,0,0,.5)', x + 1, y + 1, L, 1);
      [[x, y, 1, 1], [x + w - 1, y, -1, 1], [x, y + h - 1, 1, -1], [x + w - 1, y + h - 1, -1, -1]].forEach(function (c) {
        R(g, col, c[2] > 0 ? c[0] : c[0] - L + 1, c[1], L, 2); R(g, col, c[0] - (c[2] > 0 ? 0 : 1), c[3] > 0 ? c[1] : c[1] - L + 1, 2, L);
      });
    }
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
      if (tg) { var d2 = pos(tg.z); bracket(g, ox + d2.x - 2, oy + d2.y - (tg.z.k === 'crawl' ? 2 : 16), 20, tg.z.k === 'crawl' ? 20 : 32, tg.sure ? WARM : RED); }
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
    function marks(g, x, y, it) {
      var w = it.w == null ? 100 : it.w, n = Math.ceil(w / 25), red = w <= 25;
      for (var k = 0; k < 4; k++) R(g, k < n ? (red ? RED : '#e8dcc0') : '#4e5854', x + k * 4, y, 3, 2);
    }
    D.weaponLine = function () {
      var w = Z.weapon();
      if (w.id === 'fists') return { id: null, name: w.arm ? 'Fists (arm)' : 'Fists' };
      var d = LAI.ITEMS[w.id];
      if (w.gun) return { id: w.id, name: d.short, gun: 1, ld: w.it.ld || 0, shots: w.gun[3], spare: C.count(d.ammo) };
      return { id: w.id, name: d.short, it: w.it, ring: w.m[3] };
    };
    D.tabs = function (y, x) {
      var g = U.g;
      if (Z.near(6).length || D.closeAny()) {
        var wl = D.weaponLine(), txt = wl.gun ? wl.name.toUpperCase() + ' ' + wl.ld + '/' + wl.shots : wl.name.toUpperCase();
        g.font = F12; var w = (wl.id ? 13 : 0) + Math.ceil(g.measureText(txt).width) + (wl.it ? 20 : 0) + 8;
        if (x + w > U.W - 3) txt = wl.gun ? wl.ld + '/' + wl.shots : txt;
        R(g, '#14181a', x, y, w, 12); R(g, REDD, x, y + 11, w, 1);
        if (wl.id) g.drawImage(smallIcon(wl.id), 0, 0, 20, 20, x + 2, y + 1, 10, 10);
        U.text(txt, x + (wl.id ? 14 : 4), y + 1, F12, '#e8dcc0');
        if (wl.it) marks(g, x + w - 19, y + 5, wl.it);
        x += w + 2;
      }
      if (C.held('b')) {
        var running = C.running();
        var st = running ? 'RUNNING' : 'SNEAKING'; g.font = F12; var w2 = Math.ceil(g.measureText(st).width) + 8;
        R(g, '#14181a', x, y, w2, 12); R(g, running ? RED : '#5a7472', x, y + 11, w2, 1); U.text(st, x + 4, y + 1, F12, running ? RED : '#9ac4c0');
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
      if (d === 1) return Z.unaware(z) ? 'next to you, hasn\'t seen you' : 'next to you';
      if (Z.unaware(z)) return 'hasn\'t seen you';
      return Math.round(Z.dist(z.x, z.y, C.me.x, C.me.y)) + ' tiles off';
    };
    D.buttons = function (s) {
      var out = [], wl = D.weaponLine();
      if (s && !s.out) {
        if (s.gun && !(Z.hand() && Z.hand().ld > 0)) out.push(['A', 'RELOAD', 'a']);
        else out.push(['A', s.gun ? 'SHOOT' : s.sure ? 'KILL' : 'SWING', 'a']);
        if (s.gun && C.V.can('Steady shot') && !s.aimed) out.push(['', 'AIM', 'aim']);
      } else out.push(['A', 'LOOK', 'a']);
      if (wl.gun && Z.hand() && (Z.hand().ld || 0) < wl.shots && wl.spare && !(s && !s.out && !(Z.hand().ld > 0))) out.push(['', 'RELOAD', 'reload']);
      out.push(['B', C.runOK() ? '+ DIR RUN' : 'HOLD SNEAK', null]);
      return out;
    };
    D.box = function () {
      var s = D.subject(); if (!s) return U.H;
      var g = U.g, W = U.W, h = 58, x = 4, y = U.H - h - 14, w = W - 8, z = s.z;
      R(g, 'rgba(0,0,0,.4)', x + 2, y + 2, w, h); R(g, P.card, x, y, w, h); R(g, P.line, x, y, w, 1); R(g, P.line, x, y, 1, h); R(g, '#4e5854', x, y + h - 1, w, 1); R(g, '#4e5854', x + w - 1, y, 1, h);
      U.hit(x, y, w, h, function () {});
      // the target in a small frame: its face, its kind, and who it was
      var fy = y + 5; R(g, s.out ? '#4e5854' : s.sure ? WARM : RED, x + 4, fy, 30, 30); R(g, '#2a3234', x + 5, fy + 1, 28, 28);
      g.drawImage(LAZA.portrait(z), 14, 8, 38, 38, x + 5, fy + 1, 28, 28);
      U.text(KIND[z.k], x + 38, y + 5, F8, s.out ? P.dim : RED);
      var sub = LAZA.ROLES[z.role].name + ' · ' + D.state(s);
      g.font = F12; while (g.measureText(sub).width > 112 && sub.indexOf(' ') > 0) sub = sub.replace(/,? [^ ]+$/, '');
      U.text(sub, x + 38, y + 14, F12, P.text);
      // your weapon: icon, name, wear marks and its ring
      var wl = D.weaponLine(), wy = y + 25;
      if (wl.id) g.drawImage(smallIcon(wl.id), 0, 0, 20, 20, x + 38, wy, 12, 12);
      var wn = wl.name + (wl.gun ? '  ' + wl.ld + '/' + wl.shots + (wl.spare ? ' +' + wl.spare : '') : '');
      U.text(wn, x + (wl.id ? 52 : 38), wy, F12, P.text);
      if (wl.it) marks(g, x + 52, wy + 11, wl.it);
      var rt = wl.gun ? 'ring 15' : 'ring ' + (s.sure ? 1 : wl.ring || 2);
      U.text(rt, x + (wl.it ? 72 : 52), wy + 7, F12, P.dim);
      // the chance, large on the right
      if (!s.out) {
        g.font = '16px "Press Start 2P"'; var ct = s.chance + '%', cw = g.measureText(ct).width;
        g.fillStyle = s.sure ? WARM : '#e8dcc0'; g.textBaseline = 'top'; g.fillText(ct, x + w - 8 - cw, y + 8);
        var lab = s.sure ? 'sure kill' : 'to hit'; U.text(lab, x + w - 8 - U.width(lab, F12), y + 26, F12, s.sure ? WARM : P.dim);
      } else { var nr = Z.inReach(z) ? 'in sight' : 'not in reach'; U.text(nr, x + w - 8 - U.width(nr, F12), y + 14, F12, P.dim); }
      // the buttons for the moment, along its foot
      var bx = x + 4, by = y + h - 15;
      D.buttons(s).forEach(function (b) {
        var t = (b[0] ? b[0] + ' ' : '') + b[1], bw = Math.ceil(U.width(t, F12)) + 8;
        R(g, b[2] ? '#2a3234' : P.card, bx, by, bw, 12); R(g, b[2] ? '#5e6a66' : '#3a4442', bx, by + 11, bw, 1);
        U.text(t, bx + 4, by, F12, b[2] ? '#e8dcc0' : P.dim);
        if (b[2]) (function (k) { U.hit(bx, by, bw, 12, function () { C.boxButton(k); }); })(b[2]);
        bx += bw + 3;
      });
      return y;
    };
    return D;
  }
  window.LAFD = { make: make };
})();
