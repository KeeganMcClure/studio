// Life After: the hideout drawn on the map, and its cards (spec 004; mockups 11 and 12). The builds in the walls and
// on the floor, the yard and the dead at the door in an attack, the health tags, count badges and red corners, the
// tabs under the top bar; the Build list, the Sleep card, the Woken card, the attack's choice box with its ALERT strip,
// the report after, and the crate screen (mockup 11, crate). window.LAHD.
//
//   var D = LAHD.make(C, H)   C: the game's helpers; H: the hideout's rules (src/hideout.js)
(function () {
  var P = LA.P, R = LA.R, px = LA.px, T = 16, IT = LAI.ITEMS;
  var K = P.kraft, INK = P.marker, RED = P.markR, PAPER = '#ece6d8', PAPERD = '#d2ccbe', THREAT = '#e0503a';
  var ROLE = ['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'];
  var CHIP = { wood: 'Scrap wood', nails: 'Nails', hammer: 'Hammer', cans: 'Tin cans', rope: 'Rope', canalarm: 'Can alarm', rags: 'Rags', firebomb: 'Firebomb', mattress: 'Mattress', metal: 'Metal scrap', pipe: 'Lead pipe', radio: 'Radio', batteriesD: 'D batteries' };

  function make(C, H) {
    var U = C.U, F8 = U.F8, F12 = U.F12, F16 = U.F16, HB = LA.hb, D = { ui: null };
    function run() { return C.run(); }
    function hide() { return run().hide; }
    function g() { return U.g; }
    function A() { var h = hide(); return h && h.attack; }

    // ---------------- on the map ----------------
    // the builds in the walls: boards, covers and alarms on the windows; the door's board, alarm and traps
    D.walls = function (ox, oy, p, now) {
      var t = run().town, sec = t.sec, pi = t.inside, rec = H.rec(sec, pi); if (!rec || !rec.builds.length && !(A() && H.isHide(sec, pi))) return;
      var gg = g(), at = A() && H.isHide(sec, pi) ? A() : null;
      H.opens(sec, pi).forEach(function (o) {
        var bs = H.buildsAt(sec, pi, o.id), has = function (k) { return bs.filter(function (b) { return b.k === k; })[0]; };
        var b = has('board') || has('block'), n = at ? at.out.filter(function (a) { return a.op === o.id; }).length : 0;
        gg.save(); gg.translate(ox, oy);
        if (o.kind === 'win') {
          if (b && b.hp > 0) HB.boardUp(gg, o.wx, b.hp);
          else if (b) HB.brokenBoard(gg, o.wx, n ? Math.min(2, n) : 0);
          else if (n) HB.brokenBoard(gg, o.wx, Math.min(2, n), true);
          if (has('covers') && !(b && b.hp <= 0)) HB.blackout(gg, o.wx);
          if (has('alarm')) { if (n && (now >> 7) % 2) HB.rattle(gg, o.wx + 6, 16); else HB.canAlarm(gg, o.wx + 6, 16); }
          if (has('fire')) HB.firetrap(gg, o.x * T, o.y * T + 2);
          if (has('spikes')) HB.spikes(gg, o.x * T, o.y * T + 4, has('spikes').used);
        } else {
          var ex = o.ex;
          if (has('spikes')) HB.spikes(gg, o.x * T, o.y * T + 2, has('spikes').used);
          if (has('fire')) HB.firetrap(gg, o.x * T, o.y * T + 4);
          if (b) HB.doorBoard(gg, ex.x * T, ex.y * T, b.hp);
          if (has('alarm')) { if (n && (now >> 7) % 2) HB.rattle(gg, ex.x * T, (ex.y - 1) * T + 10); else HB.canAlarm(gg, ex.x * T, (ex.y - 1) * T + 10); }
        }
        if (at && at.fire && at.fire.op === o.id) HB.fire(gg, o.x * T, o.y * T, (now >> 7) % 3);
        gg.restore();
      });
    };
    // the floor builds, back to front with you and the dead
    D.sprites = function (list, ox, oy, now) {
      var t = run().town, rec = H.rec(t.sec, t.inside); if (!rec) return;
      rec.builds.forEach(function (b) {
        if (b.op) return; var X = ox + b.x * T, Y = oy + b.y * T, gg = g();
        var f = { workbench: function () { HB.workbench(gg, X, Y); }, crate: function () { HB.crate(gg, X, Y); }, stove: function () { HB.stove(gg, X, Y, b.lit > 0); }, bed: function () { HB.bed(gg, X, Y); }, radio: function () { HB.radio(gg, X, Y, b.on); } }[b.k];
        if (f) list.push({ y: (b.y + (b.k === 'bed' ? 1 : 0)) * T + T - 1, f: f });
      });
    };
    // in an attack: the yard under the front wall, and the dead there at the door, dim in the dark
    D.yard = function (ox, oy, p, now) {
      var at = A(), t = run().town; if (!at || !H.isHide(t.sec, t.inside)) return;
      var ins = p.inside, y0 = oy + ins.H * T, ex = ins.exit, gg = g();
      HB.yard(gg, ox - 40, y0, ins.W * T + 80, 44, ox + ex.x * T, C.dark() < 0.5);
      var at0 = at.out.filter(function (a) { return a.op === 'door'; }).slice(0, 3);
      gg.globalAlpha = 0.8;
      at0.forEach(function (a, i) { var z = { role: ROLE[a.role] || 'mail', v: a.v, k: a.k }, sp = LAZA.sprite(z, 'up', (now >> 8) % 2 ? 1 : 0), x = ox + (ex.x + [0, 1, -1][i]) * T - 1, y = y0 + 6 + (i ? 10 : 0); LA.shadow(gg, x + 9, y + 14, 6, 0.38); gg.drawImage(sp, x, y - 14 + 14); });
      gg.globalAlpha = 1;
    };
    // the warm glow of a lit stove, for the night's light
    D.pools = function (ox, oy) {
      var t = run().town, rec = H.rec(t.sec, t.inside), out = []; if (!rec) return out;
      rec.builds.forEach(function (b) { if (b.k === 'stove' && b.lit > 0) out.push([ox + b.x * T + 8, oy + b.y * T + 6, 2.4 * T]); });
      return out;
    };
    // over the dark: each board's health, the count at each way in, red corners where they push; a cyan edge where you can build
    D.over = function (ox, oy, now) {
      var t = run().town, sec = t.sec, pi = t.inside, gg = g();
      if (!H.isHide(sec, pi)) return;
      var at = A();
      if (at) {
        H.opens(sec, pi).forEach(function (o) {
          var b = H.board(sec, pi, o.id), n = at.out.filter(function (a) { return a.op === o.id; }).length, X = ox + o.x * T, Y = oy + o.y * T;
          if (o.kind === 'win') {
            if (b) HB.tag(gg, Math.max(1, Math.min(U.W - 36, ox + o.wx - 6)), oy + 1, b.hp);
            if (n) { HB.marks(gg, ox + o.wx + 5, oy + 6); HB.count(gg, Math.max(1, ox + o.wx - 16), oy + 15, n); }
          } else {
            var EX = ox + o.ex.x * T, EY = oy + o.ex.y * T;
            if (b) HB.tag(gg, Math.min(U.W - 36, EX + 18), EY - T + 2, b.hp);
            if (n) { HB.marks(gg, EX, EY - T); HB.count(gg, EX - 15, EY - T + 2, n); }
          }
        });
        return;
      }
      if (D.ui || S0().ask) return;
      var sp = H.spot(), a = 0.55 + 0.25 * Math.sin(now / 300);
      if (sp && sp.op) { if (sp.op.kind === 'win') HB.usable(gg, ox + sp.op.wx - 3, oy + 2, 32, 22, a); else HB.usable(gg, ox + sp.op.ex.x * T, oy + sp.op.ex.y * T, T, T, a); }
      else if (sp && sp.x != null) HB.usable(gg, ox + sp.x * T, oy + sp.y * T, T, T, a * 0.7);
      else if (sp && sp.build) { var d = LAHO.BY[sp.build.k]; HB.usable(gg, ox + sp.build.x * T, oy + sp.build.y * T - 2, (d.w || 1) * T, (d.h || 1) * T + 2, a); }
    };
    function S0() { return C.S(); }
    // the tabs under the top bar: the hideout's name with the home mark; in an attack, the turn, how many left, your weapon
    D.tabs = function (y) {
      var t = run().town, at = A(), gg = g();
      if (!H.isHide(t.sec, t.inside) && !at) return 0;
      var list;
      if (at && at.phase === 'woken') { var w = H.woken(); list = [{ text: 'WOKEN', col: THREAT, edge: THREAT }, { text: w.n + ' at the ' + (w.first === 'door' ? 'door' : H.opens(run().hide.sec, run().hide.pi).filter(function (o) { return o.id === w.first; })[0].name.toLowerCase().replace(', far', '')) }]; }
      else if (at) { var wp = C.Z.hand(); list = [{ text: 'ATTACK · TURN ' + Math.max(1, at.turn), col: THREAT, edge: THREAT }, { text: H.left() + ' left' }]; list.push({ text: wp ? IT[wp.id].short.replace(/^Slugger /, '').toUpperCase() : 'FISTS', col: P.warm }); }
      else {
        var name = C.here().name.toUpperCase(); gg.font = F12; var tw = gg.measureText(name).width + 20;
        R(gg, '#14181a', 3, y, tw, 12); R(gg, P.warm, 3, y + 11, tw, 1); HB.homeMark(gg, 7, y + 2, P.warm); U.text(name, 19, y, F12, P.warm);
        R(gg, '#14181a', tw + 5, y, 44, 12); R(gg, '#4e5854', tw + 5, y + 11, 44, 1); U.text('HIDEOUT', tw + 9, y, F12, P.text);
        return tw + 51;
      }
      var x = 3; gg.font = F12;
      list.forEach(function (q) { var tw2 = gg.measureText(q.text).width + 8; R(gg, '#14181a', x, y, tw2, 12); R(gg, q.edge || '#4e5854', x, y + 11, tw2, 1); U.text(q.text, x + 4, y, F12, q.col || P.text); x += tw2 + 2; });
      return x;
    };

    // ---------------- cards ----------------
    function card(ph) { var W = U.W, H0 = U.H, py = H0 - 13 - ph - 2; LA.cardboard(g(), 4, py, W - 8, ph); LA.tape(g(), W - 30, py - 2, 20, 5); return py; }
    function button(x, y, t, on) {
      var gg = g(); gg.font = F8; var w = Math.round(gg.measureText(t).width) + 14;
      R(gg, 'rgba(60,40,20,.35)', x + 1, y + 1, w, 15); R(gg, '#e2c48e', x, y, w, 15); R(gg, K[3], x, y + 14, w, 1);
      if (on) { gg.strokeStyle = P.cyan; gg.lineWidth = 2; gg.strokeRect(x - 1, y - 1, w + 2, 17); }
      U.text(t, x + 7, y + 4, F8, INK); return w;
    }
    D.button = button;
    function chips(x, y, list, maxX) {
      var cx = x, gg = g();
      list.forEach(function (p) {
        var have = p.tool ? p.have > 0 : p.have >= p.need, t = (CHIP[p.id] || IT[p.id].short) + (p.tool ? '' : ' ' + Math.min(p.have, p.need) + '/' + p.need);
        gg.font = F12; var cw = Math.round(gg.measureText(t).width) + 14; if (cx + cw > maxX) return;
        R(gg, have ? '#e2c48e' : '#e8cfc4', cx, y, cw, 13); R(gg, have ? K[2] : RED, cx, y + 12, cw, 1);
        if (have) { R(gg, INK, cx + 3, y + 7, 2, 1); R(gg, INK, cx + 4, y + 8, 1, 1); R(gg, INK, cx + 5, y + 4, 1, 4); R(gg, INK, cx + 6, y + 3, 1, 2); }
        else { gg.strokeStyle = RED; gg.lineWidth = 1; gg.beginPath(); gg.moveTo(cx + 2.5, y + 3.5); gg.lineTo(cx + 7.5, y + 8.5); gg.moveTo(cx + 7.5, y + 3.5); gg.lineTo(cx + 2.5, y + 8.5); gg.stroke(); }
        U.text(t, cx + 10, y, F12, have ? INK : RED); cx += cw + 4;
      });
    }
    function paper(x, y, w, h, white) {
      var gg = g(); R(gg, 'rgba(60,40,20,.35)', x + 2, y + 2, w, h);
      if (white) { R(gg, PAPER, x, y, w, h); R(gg, PAPERD, x, y + h - 1, w, 1); R(gg, PAPERD, x + w - 1, y, 1, h); }
      else { R(gg, K[0], x, y, w, h); R(gg, K[2], x, y + h - 1, w, 1); }
    }
    function timeText(m) { return m >= 60 ? (m % 60 ? (m / 60).toFixed(1).replace('.0', '') + ' h' : m / 60 + (m === 60 ? ' hour' : ' hours')) : m + ' min'; }
    // the Build list (Start → Build, or A at a window, door or floor in your hideout): a white card you can make with
    // its parts and Make; a kraft card for what you can't make yet, with what's missing in red (mockup 11, build)
    D.openBuild = function (sp) { var list = H.options(sp); if (!list.length) { C.toast('Nothing more to build here.'); return false; } D.ui = { k: 'build', sp: sp, sel: 0 }; return true; };
    function drawBuild() {
      var W = U.W, gg = g(), ui = D.ui, list = H.options(ui.sp); if (!list.length) { D.ui = null; return; }
      if (ui.sel >= list.length) ui.sel = list.length - 1;
      var ph = 112, py = card(ph);
      U.text('BUILD HERE', 12, py + 7, F8, RED); U.text(ui.sp.name, W - 12 - U.width(ui.sp.name, F16), py + 3, F16, INK);
      var x = 10, y = py + 20, w = W - 20, bottom = py + ph - 3;
      for (var i = ui.sel; i < list.length && y < bottom - 12; i++) {
        var o = list[i], on = i === ui.sel, d = o.d, h = on ? Math.min(64, bottom - y) : Math.min(28, bottom - y);
        paper(x, y, w, h, on && o.can);
        if (on) { gg.strokeStyle = P.cyan; gg.lineWidth = 2; gg.strokeRect(x - 1, y - 1, w + 2, h + 2); R(gg, P.cyan, x - 6, y + 5, 3, 7); px(gg, P.cyan, x - 3, y + 8); }
        U.text(d.name.toUpperCase(), x + 6, y + (on ? 5 : 4), F8, RED);
        var k1 = timeText(o.min) + (o.bench ? ' · workbench' : ''); U.text(k1, x + w - 6 - U.width(k1, F12), y + (on ? 3 : 2), F12, INK);
        if (h > 24) chips(x + 6, y + (on ? 16 : 15), o.chips, x + w - 4);
        if (on && h >= 60) {
          if (o.can) {
            U.text(d.text.replace('{w}', ui.sp.op && ui.sp.op.kind === 'door' ? 'door' : 'window'), x + 6, y + 28, F16, INK);
            var bw = button(x + 6, y + h - 19, 'MAKE', true), uses = H.partsOf(d).map(function (p) { return p[1] + ' ' + (CHIP[p[0]] || IT[p[0]].short).toLowerCase(); }).join(', ');
            gg.font = F12; while (gg.measureText('Uses ' + uses).width > w - bw - 20 && uses.length > 6) uses = uses.slice(0, -2);
            U.text('Uses ' + uses, x + 6 + bw + 8, y + h - 17, F12, INK);
            U.hit(x + 6, y + h - 19, bw, 15, function () { D.press('a'); });
          } else {
            var ln = LA.wrap(gg, 'Needs ' + o.miss.join(', ') + '.', w - 12);
            gg.font = F16; ln.slice(0, 2).forEach(function (l, k) { U.text(l, x + 6, y + 29 + k * 13, F16, RED); });
          }
        }
        (function (i) { U.hit(x, y, w, h, function () { if (ui.sel === i) D.press('a'); else ui.sel = i; }); })(i);
        y += h + 6;
      }
      U.help('Up/Down pick   A make   B back');
    }
    // the Sleep card (Start → Sleep): 1 to 10 hours, 8 marked as a full rest, the wake time, the can alarm
    D.openSleep = function () { D.ui = { k: 'sleep', h: 8 }; };
    function drawSleep() {
      var W = U.W, gg = g(), ui = D.ui, sp = H.sleepPlace(), ph = 112, py = card(ph);
      U.text('SLEEP', 12, py + 7, F8, RED); var wh = sp.home ? 'In your hideout' : 'Sleeping rough'; U.text(wh, W - 12 - U.width(wh, F16), py + 2, F16, INK);
      var hrs = ui.h, cy = py + 23, t = hrs + (hrs === 1 ? ' HOUR' : ' HOURS'); gg.font = '16px "Press Start 2P"'; var tw = gg.measureText(t).width;
      U.text(t, (W - tw) / 2, cy, '16px "Press Start 2P"', INK); U.text('◀', (W - tw) / 2 - 18, cy + 4, F8, RED); U.text('▶', (W + tw) / 2 + 10, cy + 4, F8, RED);
      U.hit(0, cy - 4, W / 2 - 20, 30, function () { D.press('left'); }); U.hit(W / 2 + 20, cy - 4, W / 2 - 20, 30, function () { D.press('right'); });
      var pw = 17, px0 = (W - 10 * pw) / 2; for (var i = 0; i < 10; i++) { R(gg, i < hrs ? INK : K[2], px0 + i * pw, cy + 21, pw - 4, 5); if (i === 7) R(gg, RED, px0 + i * pw, cy + 27, pw - 4, 2); }
      var wake = C.clockText((run().clock.min + hrs * 60) % 1440), l1 = (hrs >= 8 ? 'Full rest. ' : '') + 'Wake at ' + wake + '.';
      U.center(l1, cy + 31, F16, INK);
      var al = sp.alarm ? H.opens(run().hide.sec, run().hide.pi).filter(function (o) { return o.id === sp.alarmAt; })[0] : null;
      var l2 = sp.rough ? (run().surv.job === 'homeless' ? 'Rough. You\'re used to it.' : 'Rough: half the healing, SAN -5.') : al ? 'Can alarm on the ' + al.name.toLowerCase().replace(', far', '') + '.' : sp.bed ? 'Your own bed. No alarm.' : 'No can alarm. Nothing to wake you.';
      U.center(l2, cy + 47, F16, sp.rough ? RED : INK);
      var bx = W / 2 - 60, w1 = button(bx, py + ph - 20, 'SLEEP', true); button(bx + w1 + 12, py + ph - 20, 'NOT YET', false);
      U.hit(bx, py + ph - 20, w1, 15, function () { D.press('a'); }); U.hit(bx + w1 + 12, py + ph - 20, 70, 15, function () { D.press('b'); });
      U.help('Left/Right hours   A sleep   B back');
    }
    // the Woken card: what woke you, how many at the boards, one free set-up turn (mockup 12, woken)
    function drawWoken() {
      var W = U.W, at = A(), w = H.woken(), ph = 86, py = card(ph), gg = g(), set = H.setup();
      U.text('WOKEN', 12, py + 7, F8, RED); var t = C.clockText(run().clock.min); U.text(t, W - 12 - U.width(t, F16), py + 3, F16, INK);
      U.text(w.what, 12, py + 17, F16, INK); U.text(w.at, 12, py + 31, F16, INK);
      R(gg, K[2], 12, py + 46, W - 24, 1);
      U.text('SET UP', 12, py + 52, F8, RED); U.text('One free turn first.', 64, py + 47, F16, INK);
      if (at.setSel >= set.length) at.setSel = 0;
      var bx = 12, by = py + ph - 19;
      set.forEach(function (s, i) { var bw = button(bx, by, s.a, at.setSel === i); (function (i) { U.hit(bx, by, bw, 15, function () { at.setSel = i; D.press('a'); }); })(i); bx += bw + 10; });
      U.help('Left/Right pick   A do it');
    }
    // the choice box, 2 by 2 so the house stays in view; a choice you can't take is grey with the reason (mockup 12, fight)
    D.boxH = 62;
    function drawBox() {
      var W = U.W, Hh = U.H, gg = g(), at = A(), list = H.choices(), h = D.boxH, x0 = 3, y0 = Hh - h - 3, w = W - 6;
      if (at.sel >= list.length) at.sel = 0;
      R(gg, 'rgba(0,0,0,.4)', x0 + 2, y0 + 2, w, h); R(gg, P.card, x0, y0, w, h); R(gg, P.line, x0, y0, w, 1); R(gg, P.line, x0, y0, 1, h); R(gg, '#4e5854', x0, y0 + h - 1, w, 1); R(gg, '#4e5854', x0 + w - 1, y0, 1, h);
      var cw = (w - 9) / 2;
      list.forEach(function (c, i) {
        var x = x0 + 3 + (i % 2) * (cw + 3), y = y0 + 3 + ((i / 2) | 0) * 24, on = i === at.sel;
        R(gg, on ? '#22302e' : '#1a2022', x, y, cw, 22); if (on) { gg.strokeStyle = P.cyan; gg.lineWidth = 2; gg.strokeRect(x, y, cw, 22); }
        U.text(c.a, x + 4, y + 3, F8, c.ok ? (on ? P.warm : P.text) : '#5e6662');
        var b = c.b; gg.font = F12; while (gg.measureText(b).width > cw - (c.c ? 34 : 8) && b.length > 4) b = b.slice(0, -2);
        U.text(b, x + 4, y + 10, F12, c.ok ? '#c8ccc0' : '#5e6662');
        if (c.c) U.text(c.c, x + cw - 4 - U.width(c.c, F8), y + 12, F8, P.warm);
        (function (i) { U.hit(x, y, cw, 22, function () { if (at.sel === i) D.press('a'); else at.sel = i; }); })(i);
      });
      R(gg, '#1c2224', x0 + 1, y0 + h - 12, w - 2, 11); var kh = 'D-pad pick   A do it   B look around'; U.text(kh, x0 + (w - U.width(kh, F12)) / 2, y0 + h - 12, F12, '#c8ccc0');
    }
    // the twist, labeled ALERT on screen (Keegan, Dec 3), across the house for the turn it happens
    function drawAlert(y) {
      var at = A(); if (!at || !at.alert || at.turn - at.alert.turn > 1) return;
      var W = U.W, gg = g(); R(gg, 'rgba(60,12,10,.94)', 0, y, W, 16); R(gg, THREAT, 0, y, W, 1); R(gg, THREAT, 0, y + 15, W, 1);
      U.text('ALERT', 6, y + 5, F8, THREAT); var t = at.alert.text; gg.font = F16; var f = gg.measureText(t).width > W - 56 ? F12 : F16; gg.font = f; while (gg.measureText(t).width > W - 56 && t.length > 4) t = t.slice(0, -2);
      U.text(t, 50, y + (f === F16 ? 1 : 3), f, '#f4e8d0');
    }
    // after: HELD, the damage only for what changed, and the big moment it adds (mockup 12, morning)
    function drawReport() {
      var W = U.W, gg = g(), r = run().hide.report, rows = r.rows.slice(0, 3), ph = Math.max(60, 36 + r.lines.length * 14 + rows.length * 14 + (r.moment ? 18 : 0)), py = card(ph);
      if (U.width(r.title, '16px "Press Start 2P"') < W - 120) U.text(r.title, 12, py + 6, '16px "Press Start 2P"', INK); else U.text(r.title, 12, py + 8, F8, INK);
      var c = run().clock, t = 'Day ' + c.day + ' · ' + C.clockText(c.min); U.text(t, W - 12 - U.width(t, F16), py + 4, F16, INK);
      var y = py + 22;
      r.lines.forEach(function (l) { var ln = LA.wrap(gg, l, W - 24); ln.forEach(function (s) { U.text(s, 12, y, F16, INK); y += 14; }); });
      rows.forEach(function (q) { U.text(q[0], 12, y + 1, F16, INK); R(gg, K[2], 116, y + 8, 40, 4); R(gg, INK, 116, y + 8, Math.round(40 * Math.max(0, q[1]) / 40), 4); var s = q[1] <= 0 ? 'broken' : Math.round(q[1]) + ' of 40'; U.text(s, 162, y + 1, F16, q[1] <= 0 ? RED : INK); y += 14; });
      if (r.moment) { R(gg, '#e2c48e', 10, py + ph - 17, W - 20, 14); R(gg, K[3], 10, py + ph - 4, W - 20, 1); U.text('NEW', 16, py + ph - 13, F8, RED); U.text(r.moment, 46, py + ph - 18, F16, INK); }
      var broke = r.rows.filter(function (q) { return q[1] <= 0; })[0];
      U.help('A okay' + (broke ? '   then fix the ' + broke[0].toLowerCase().replace(', far', '') : ''));
    }
    // what's on screen at the bottom, and how tall it is (the camera keeps the house above it)
    D.bottom = function () {
      var at = A(), t = run().town;
      if (D.ui) return D.ui.k === 'build' || D.ui.k === 'sleep' ? 127 : 0;
      if (at && H.isHide(t.sec, t.inside)) return at.phase === 'woken' ? 101 : at.look ? 0 : D.boxH + 3;
      if (run().hide && run().hide.report && H.isHide(t.sec, t.inside)) return 101;
      return 0;
    };
    D.showing = function () { return D.bottom() > 0; };
    D.draw = function () {
      var at = A(), t = run().town;
      if (at && H.isHide(t.sec, t.inside)) {
        if (at.phase === 'woken') { drawWoken(); return true; }
        drawAlert(Math.min(58 + 5 * T, U.H - D.boxH - 26));
        if (!at.look) { drawBox(); return true; }
        return false;
      }
      if (D.ui && D.ui.k === 'build') { drawBuild(); return true; }
      if (D.ui && D.ui.k === 'sleep') { drawSleep(); return true; }
      if (run().hide && run().hide.report && H.isHide(t.sec, t.inside)) { drawReport(); return true; }
      return false;
    };
    // keys for whatever card is up; true when it took the key
    D.press = function (k) {
      var at = A(), t = run().town;
      if (at && H.isHide(t.sec, t.inside)) {
        if (at.phase === 'woken') {
          var set = H.setup();
          if (k === 'left' || k === 'up') at.setSel = (at.setSel + set.length - 1) % set.length;
          else if (k === 'right' || k === 'down') at.setSel = (at.setSel + 1) % set.length;
          else if (k === 'a') H.doSetup(set[at.setSel]);
          return true;
        }
        if (at.look) { if (k === 'b') { at.look = 0; return true; } return false; }
        var list = H.choices();
        if (k === 'left' || k === 'right') at.sel = (at.sel % 2 ? at.sel - 1 : at.sel + 1) % list.length;
        else if (k === 'up' || k === 'down') at.sel = (at.sel + 2) % list.length;
        else if (k === 'b') at.look = 1;
        else if (k === 'a') { H.choose(list[at.sel]); C.save(); }
        else if (k === 'l') { C.mv(); C.go('bag', 'bag'); }
        return true;
      }
      if (D.ui && D.ui.k === 'build') {
        var ops = H.options(D.ui.sp);
        if (k === 'up') D.ui.sel = (D.ui.sel + ops.length - 1) % ops.length;
        else if (k === 'down') D.ui.sel = (D.ui.sel + 1) % ops.length;
        else if (k === 'b' || k === 'start') D.ui = null;
        else if (k === 'a') { var o = ops[D.ui.sel]; if (!o.can) { C.toast('You need ' + o.miss[0] + '.'); return true; } var sp = D.ui.sp; D.ui = null; H.make(o.d, sp); }
        return true;
      }
      if (D.ui && D.ui.k === 'sleep') {
        if (k === 'left') D.ui.h = Math.max(1, D.ui.h - 1); else if (k === 'right') D.ui.h = Math.min(10, D.ui.h + 1);
        else if (k === 'b' || k === 'start') D.ui = null;
        else if (k === 'a') { var h = D.ui.h; D.ui = null; C.sleep(h); }
        return true;
      }
      if (run().hide && run().hide.report && H.isHide(t.sec, t.inside)) { if (k === 'a' || k === 'b' || k === 'start') { run().hide.report = null; C.save(); } return true; }
      return false;
    };

    // ---------------- the crate screen: the crate and your bag as pages, L/R between them (mockup 11, crate) ----------------
    var cst = { page: 'crate', cur: 0, b: null };
    D.openCrate = function (b) { cst.b = b; cst.page = 'crate'; cst.cur = 0; C.go('crate'); };
    function listOf() { return cst.page === 'crate' ? cst.b.items : C.bag().items; }
    function slot(x, y, s, it, on) {
      var gg = g(); R(gg, 'rgba(60,40,20,.35)', x + 1, y + 1, s, s); R(gg, it ? '#e2c48e' : K[2], x, y, s, s); R(gg, K[3], x, y + s - 1, s, 1); R(gg, K[3], x + s - 1, y, 1, s); R(gg, K[0], x, y, s, 1); R(gg, K[0], x, y, 1, s);
      if (!it) { for (var k = x + 3; k < x + s - 3; k += 3) { px(gg, K[3], k, y + 3); px(gg, K[3], k, y + s - 4); } }
      else { LAIC.draw(gg, it.id, x + ((s - 20) >> 1), y + Math.max(1, (s - 20) >> 1) - (s >= 26 ? 2 : 0)); if (it.n > 1) { var t = 'x' + it.n; U.text(t, x + s - U.width(t, F12) - 2, y + s - 11, F12, INK); } }
      if (on) { gg.strokeStyle = P.cyan; gg.lineWidth = 2; gg.strokeRect(x - 1, y - 1, s + 2, s + 2); }
    }
    D.crate = {
      draw: function () {
        var W = U.W, Hh = U.H, gg = g(); R(gg, '#101416', 0, 0, W, Hh);
        LAS.tabs(C, ['CRATE', 'BAG'], cst.page === 'crate' ? 0 : 1, cst.page === 'bag' ? function () { cst.page = 'crate'; cst.cur = 0; } : null, cst.page === 'crate' ? function () { cst.page = 'bag'; cst.cur = 0; } : null);
        var c = run().clock, cl = 'Clock stopped · Day ' + c.day + ' · ' + C.clockText(c.min); U.text(cl, (W - U.width(cl, F12)) / 2, 23, F12, '#c8ccc0');
        var list = listOf(), n = cst.page === 'crate' ? LAHO.CRATE_SLOTS : Math.max(C.cap(), list.length), rows = Math.ceil(n / 4);
        var s = 30, gap = 4; while (39 + 20 + rows * (s + gap) + 6 + 70 > Hh && s > 20) { s -= 2; gap = s > 24 ? 4 : 3; }
        var py = 39, gx = 10, ph = 20 + rows * (s + gap) + 6;
        LA.cardboard(gg, 4, py, W - 8, ph); LA.tape(gg, W - 30, py - 2, 20, 5);
        U.text(cst.page === 'crate' ? 'STORAGE CRATE' : 'YOUR BAG', gx, py + 8, F8, RED);
        if (cst.cur >= Math.max(1, list.length)) cst.cur = Math.max(0, list.length - 1);
        for (var i = 0; i < n; i++) { var x = gx + (i % 4) * (s + gap), y = py + 22 + ((i / 4) | 0) * (s + gap); slot(x, y, s, list[i], i === cst.cur); (function (i) { U.hit(x, y, s, s, function () { cst.cur = i; }); })(i); }
        var rx = gx + 4 * (s + gap) + 6; U.text('ROOM', rx, py + 8, F8, RED);
        [['Crate', (LAHO.CRATE_SLOTS - H.crateRoom(cst.b)) + ' of ' + LAHO.CRATE_SLOTS], ['Your bag', C.used() + ' of ' + C.cap()]].forEach(function (q, k) { U.text(q[0], rx, py + 20 + k * 34, F16, INK); U.text(q[1], rx, py + 33 + k * 34, F16, INK); });
        var it = list[cst.cur], cy = py + ph + 6, ch = Hh - 16 - cy; LA.cardboard(gg, 4, cy, W - 8, ch);
        if (!it) { U.text(cst.page === 'crate' ? 'An empty crate slot.' : 'Nothing picked.', 12, cy + 8, F16, INK); U.help('B back   L/R page'); return; }
        var d = IT[it.id]; LAIC.draw(gg, it.id, 10, cy + 4); U.text(d.short.toUpperCase().slice(0, 22), 32, cy + 7, F8, RED);
        U.text((d.kind === 'part' ? 'Part' : d.kind === 'food' ? 'Food' : d.kind === 'weapon' ? 'Weapon' : d.kind === 'med' ? 'Medicine' : 'Item') + ' · ' + d.slots + ' slot' + (d.slots > 1 ? 's' : '') + ' · ' + it.n + ' here', 32, cy + 15, F16, INK);
        var by = cy + ch - 22, lines = Math.max(0, Math.floor((by - cy - 30) / 13));
        LA.wrap(gg, d.text || '', W - 28).slice(0, lines).forEach(function (t, k) { U.text(t, 12, cy + 28 + k * 13, F16, INK); });
        var bx = 12, labels = cst.page === 'crate' ? ['TO BAG', 'DROP'] : ['TO CRATE', 'ALL'];
        labels.forEach(function (l, i) { var bw = button(bx, by, l, i === 0); (function (i) { U.hit(bx, by, bw, 15, function () { D.crate.press(i ? 'select' : 'a'); }); })(i); bx += bw + 10; });
        U.help(cst.page === 'crate' ? 'A to bag   B back   L/R page' : 'A to crate   B back   L/R page');
      },
      press: function (k) {
        var list = listOf();
        if (k === 'b' || k === 'start') { C.go('map'); return; }
        if (k === 'l' || k === 'r') { cst.page = cst.page === 'crate' ? 'bag' : 'crate'; cst.cur = 0; return; }
        var n = cst.page === 'crate' ? LAHO.CRATE_SLOTS : Math.max(C.cap(), list.length);
        if (k === 'left') cst.cur = Math.max(0, cst.cur - 1); else if (k === 'right') cst.cur = Math.min(n - 1, cst.cur + 1);
        else if (k === 'up') cst.cur = Math.max(0, cst.cur - 4); else if (k === 'down') cst.cur = Math.min(n - 1, cst.cur + 4);
        else if (k === 'a' || k === 'select') {
          var it = list[cst.cur]; if (!it) return;
          if (cst.page === 'crate') { if (k === 'a') H.toBag(cst.b, it); else { cst.b.items.splice(cst.cur, 1); C.drop(it); C.save(); } }
          else H.toCrate(cst.b, it, k === 'select' || IT[it.id].stack > 1);
        }
      }
    };
    D.cst = cst;
    return D;
  }
  window.LAHD = { make: make };
})();
