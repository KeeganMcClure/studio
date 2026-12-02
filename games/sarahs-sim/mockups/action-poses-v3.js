// Sarah's Sim: action poses v3 (Dec 2, 2026). Batch 3: fill the cats' bowl, scoop the litter, and Keegan's idle life:
// stirring at the stove, typing at the desk, gaming on the sofa with a controller and the TV on. (Reading at the shelf is
// the v2 read pose, which fits him too.) Built on action-poses-v1 and v2 (approved Dec 2): the same people, limbs, hands,
// kneel and sitting. Only the arms, props and piece animations below are new. Load after action-poses-v1.js.
(function () {
  var K = window.POSE_KIT, C = K.C, R = K.R, OUT = K.OUT, iso = K.iso, up = K.up, P = K.P, poly = K.poly, line = K.line, box = K.box, INK = K.INK;
  var c;
  function g() { var s = K.get(); c = s.c; return s; }
  function mid(F) { return F.tx + Math.floor(F.tw / 2); }
  function at0(f, q) { K.at(c, q[0], q[1], 1); }

  // ---------- the cats' bowl ----------
  // She kneels by the bowl with the kibble bag in both hands, tipped over it. Kibble falls in a short stream (2 frames) and
  // the bowl fills in 3 steps: empty, half, heaped. A cat comes and waits (here, Ralph), eyes on the bowl.
  function bowl(px, py, level) {
    K.eShadow(px, py + 1, 7);
    c.fillStyle = INK; c.beginPath(); c.ellipse(px, py - 1, 7, 3.5, 0, 0, 7); c.fill();
    P(px - 7, py - 1, 15, 2, INK); P(px - 6, py - 1, 13, 2, '#7fa7a0'); P(px - 6, py, 13, 1, '#5f8a83');
    c.fillStyle = '#b5d4ca'; c.beginPath(); c.ellipse(px, py - 2, 6, 2.6, 0, 0, 7); c.fill();
    c.fillStyle = '#4a3a34'; c.beginPath(); c.ellipse(px, py - 1.6, 4.5, 1.8, 0, 0, 7); c.fill();
    if (level >= 1) { c.fillStyle = '#b07a48'; c.beginPath(); c.ellipse(px, py - 2, 4.5, 1.8, 0, 0, 7); c.fill(); [[-3, -2], [1, -3], [3, -2], [-1, -1]].forEach(function (q) { P(px + q[0], py + q[1], 1, 1, '#d9a066'); }); }
    if (level >= 2) { P(px - 3, py - 4, 6, 2, '#b07a48'); P(px - 2, py - 5, 4, 1, '#c98d55'); [[-2, -4], [1, -5], [2, -4]].forEach(function (q) { P(px + q[0], py + q[1], 1, 1, '#e6b27a'); }); }
    P(px - 2, py, 4, 1, '#fff6ea');   // a little painted fish on the side
  }
  function kibbleBag(x, y, tip) {   // in sprite pixels: a kraft bag with a cat face, tipped toward the bowl
    R(x - 1, y - 1, 8, 9, C.o); R(x, y, 6, 7, '#d9b48c'); R(x, y, 6, 1, '#e8c9a2'); R(x + 1, y + 2, 4, 3, '#fff6ea'); R(x + 2, y + 3, 1, 1, C.o); R(x + 3, y + 3, 1, 1, C.o); R(x + 1, y + 1, 1, 1, '#e8c9a2'); R(x + 4, y + 1, 1, 1, '#e8c9a2');
    if (tip) { R(x + 6, y + 5, 2, 2, C.o); R(x + 6, y + 5, 1, 1, '#b07a48'); }   // the open corner, pouring
  }
  function bowlArms(t, tx, ty) {
    return function (F, so, who) {
      var m = mid(F);
      K.reach(F.la, F.ay, tx - 1, ty + 3, so, true, who, true); K.reach(F.ra + 1, F.ay, tx + 6, ty + 3, so, false, who, true);
      kibbleBag(tx, ty, true); K.hand(tx - 2, ty + 2, true, who); K.hand(tx + 6, ty + 3, false, who);
    };
  }
  function bowlArmsBack(t) {
    return function (F, so, who) {
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 4]], so, true);
      K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 1, F.ay + 4]], so, false);
      R(F.ra + 2, F.ay + 4, 3, 4, C.o); R(F.ra + 2, F.ay + 4, 2, 3, '#d9b48c');   // the bag's corner showing past her side
    };
  }
  function stream(x, y, t, len) { for (var i = 0; i < len; i += 2) P(x + ((i + t) % 2), y + i + (t % 2), 1, 1, i % 4 ? '#b07a48' : '#d9a066'); }

  // ---------- the litter box ----------
  // She kneels at the box with the scoop. The scoop dips into the litter (2 beats), lifts with a clump (2 beats) and drops it
  // in a little bag in her other hand. The clumps go one by one and the litter ends smooth, with a sparkle.
  function litterBox(px, py, clumps) {
    var A = [px, py - 6], B = [px + 12, py], Cc = [px, py + 6], D = [px - 12, py], h = 6;
    K.eShadow(px, py + 2, 13);
    poly([D, Cc, up(Cc, h), up(D, h)], '#8fa7c4', INK); poly([Cc, B, up(B, h), up(Cc, h)], '#6f88a8', INK);
    poly([up(A, h), up(B, h), up(Cc, h), up(D, h)], '#a9bfd8', INK);
    poly([up([px, py - 4], h - 1), up([px + 9, py], h - 1), up([px, py + 4], h - 1), up([px - 9, py], h - 1)], '#e8dccd');
    [[-4, -1], [2, -2], [4, 1], [-1, 1]].slice(0, clumps).forEach(function (q) { P(px + q[0], py - h + q[1], 2, 1, '#a89480'); P(px + q[0], py - h + q[1] - 1, 1, 1, '#c4ae96'); });
    if (!clumps) { P(px + 3, py - h - 3, 1, 3, '#fff6c8'); P(px + 2, py - h - 2, 3, 1, '#fff6c8'); }
  }
  function scoop(x, y, full) { R(x - 1, y - 6, 3, 6, C.o); R(x, y - 5, 1, 5, '#e46f8b'); R(x - 2, y - 1, 5, 3, C.o); R(x - 1, y, 3, 1, '#f9b3c4'); if (full) R(x, y - 1, 1, 1, '#a89480'); }
  function smallBag(x, y) { R(x - 1, y - 1, 5, 6, C.o); R(x, y, 3, 4, '#f6ead0'); R(x, y, 3, 1, '#fff'); }
  function litterArms(t, tx, ty) {
    return function (F, so, who) {
      var k = t % 4, lift = k >= 2, sy = ty - (lift ? 4 : 0);
      K.reach(F.ra + 1, F.ay, tx, sy - 2, so, false, who); scoop(tx + 1, sy + 1, lift);
      K.limb(K.line8(F.la, F.ay, F.la - 1, F.ay + 5), so, true); K.hand(F.la - 2, F.ay + 5, true, who); smallBag(F.la - 3, F.ay + 7);
    };
  }
  function litterArmsBack(t) {
    return function (F, so, who) {
      var lift = (t % 4) >= 2;
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 2, F.ay + 3], [F.la - 2, F.ay + 4]], so, true); smallBag(F.la - 4, F.ay + 5);
      K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2 - (lift ? 1 : 0)], [F.ra + 2, F.ay + 3 - (lift ? 2 : 0)]], so, false);
    };
  }

  // ---------- Keegan at the stove ----------
  // back: he faces the stove, the near hand stirs the pot in a little circle (4 beats round), the other rests on the counter
  // edge. Steam rises from the pot. front: the stove is behind him... so from the front he stands at an island hob: the pot
  // is in front of him and you see the spoon go round over it.
  function stove(x, y, on) {
    K.shadow(x, y, 1, .8);
    box(x, y, 1, .8, 20, ['#f4ede0', '#e6dccb', '#cbbda7'], 0);
    box(x - .02, y - .02, 1.04, .84, 2, ['#5a5056', '#4a4048', '#3a3238'], 20, null, true);
    [[.28, .25], [.72, .25], [.28, .6], [.72, .6]].forEach(function (b, i) { var q = up(iso(x + b[0], y + b[1]), 22); c.strokeStyle = on && i === 2 ? '#e46f6a' : '#8a7f75'; c.beginPath(); c.ellipse(q[0], q[1], 3.5, 1.7, 0, 0, 7); c.stroke(); });
    var a = iso(x, y + .8), b2 = iso(x + 1, y + .8); poly([up(a, 4), up(b2, 4), up(b2, 14), up(a, 14)], '#3b3236'); poly([up(a, 5), up(b2, 5), up(b2, 13), up(a, 13)], on ? '#5a3a30' : '#4a4048');   // oven door
    line(up(iso(x + .15, y + .8), 15), up(iso(x + .85, y + .8), 15), '#9d969a');
  }
  function pot(px, py, t) {
    P(px - 6, py - 7, 13, 8, INK); P(px - 5, py - 7, 11, 7, '#c9504c'); P(px - 5, py - 7, 3, 6, '#e46f6a'); P(px + 3, py - 6, 2, 6, '#a03c39');
    P(px - 8, py - 6, 2, 2, INK); P(px + 7, py - 6, 2, 2, INK);
    c.fillStyle = INK; c.beginPath(); c.ellipse(px + .5, py - 7, 6, 2, 0, 0, 7); c.fill(); c.fillStyle = '#e7b75f'; c.beginPath(); c.ellipse(px + .5, py - 7, 5, 1.4, 0, 0, 7); c.fill();   // soup
    for (var i = 0; i < 3; i++) { var k = (t + i * 3) % 8; P(px - 3 + i * 3 + (k % 2), py - 10 - k * 2, 1, 2, 'rgba(255,255,255,' + (0.7 - k * .08) + ')'); }   // steam
  }
  var CIRCLE = [[0, 0], [1, 1], [0, 2], [-1, 1]];
  function stirBack(t, tx, ty) {
    return function (F, so, who) {
      var d = CIRCLE[t % 4];
      K.reach(F.ra + 1, F.ay, tx + d[0], ty + d[1], so, false, who, true);
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 4], [F.la + 1, F.ay + 5]], so, true);
    };
  }
  function stirFront(t, tx, ty) {
    return function (F, so, who) {
      var d = CIRCLE[t % 4];
      K.reach(F.ra + 1, F.ay, tx + d[0], ty + d[1], so, false, who);
      R(tx + d[0] - 1, ty + d[1] - 4, 1, 4, '#c49a6c'); // the wooden spoon's handle above the hand
      K.R(F.la, F.ay, 2, F.ah, C.o); K.R(F.la, F.ay, 1, F.ah - 1, so.sl && so.longS ? so.sl.p[1] : C.sk[1]); if (so.sl && !so.longS) K.R(F.la, F.ay, 1, 3, so.sl.p[0]); K.R(F.la, F.hand, 2, 2, C.sk[1]);
    };
  }

  // ---------- Keegan at the desk ----------
  // back: the sit-v1 desk sit, elbows out; his forearms tap (1 px, every beat, out of step) and lines of text appear on the
  // screen. front: the monitor's back hides his chest; his face is lit blue and his eyes move along the lines.
  function desk(x, y, t, typing, back) {
    K.shadow(x, y, 1.6, .8);
    [[.06, .06], [1.44, .06], [.06, .64], [1.44, .64]].forEach(function (l) { box(x + l[0], y + l[1], .1, .1, 19, ['#e8c08e', '#cf9d68', '#a8774a'], 0, null, true); });
    box(x, y, 1.6, .8, 3, ['#e8c08e', '#cf9d68', '#a8774a'], 19, 'wood');
    var m = up(iso(x + .8, y + .4), 22);
    P(m[0] - 1, m[1] - 3, 3, 4, '#3b3236'); P(m[0] - 5, m[1] - 1, 10, 2, '#3b3236');
    P(m[0] - 9, m[1] - 15, 18, 12, '#3b3236');
    if (back) { P(m[0] - 8, m[1] - 14, 16, 10, '#8fd0ff'); P(m[0] - 7, m[1] - 13, 14, 1, '#d6f0ff'); var n = typing ? (t % 12) : 6; for (var r = 0; r < 4; r++) { var w = Math.min(12, Math.max(0, n * 3 - r * 12)); if (r * 2 < n) P(m[0] - 6, m[1] - 11 + r * 2, w || 12, 1, '#3d5480'); } P(m[0] - 6 + (typing ? (t * 3) % 12 : 0), m[1] - 11 + 2 * Math.min(3, Math.floor((t % 12) / 3)), 1, 1, '#e46f8b'); }
    else P(m[0] - 8, m[1] - 14, 16, 10, '#4a4048');
    // keyboard
    var kb = up(iso(x + .8, y + .65), 22); P(kb[0] - 6, kb[1] - 1, 12, 3, INK); P(kb[0] - 5, kb[1] - 1, 10, 2, '#e9e4dc'); if (typing && t % 2) P(kb[0] - 3 + (t % 5), kb[1] - 1, 1, 1, '#9d969a');
    return m;
  }
  function typeBack(t) {
    return function (F, so, who) {
      var a = t % 2, b = 1 - a;
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la - 1, F.ay + 4], [F.la, F.ay + 5 - a], [F.la + 1, F.ay + 5 - a]], so, true);
      K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 2, F.ay + 4], [F.ra + 1, F.ay + 5 - b], [F.ra, F.ay + 5 - b]], so, false);
    };
  }
  function screenFace(t) { return function () { K.R(5, 9, 11, 1, 'rgba(143,208,255,.35)'); var e = t % 6 < 3 ? 0 : 1; K.R(6 + e, 11, 1, 1, '#fff'); K.R(12 + e, 11, 1, 1, '#fff'); }; }

  // ---------- Keegan gaming on the sofa ----------
  // front: the sofa sit (sit-v1: short lap, shins down, feet side by side, never taller), forearms in to the lap holding a
  // controller; thumbs flick on alternate beats; the TV's light flickers on his face. back: over the sofa back you see his
  // head and shoulders, elbows in, and the TV is ON in front of him with the game playing. The TV turns on when he starts
  // and off when he stops (a piece animation, also used when anyone taps the TV).
  function controller(x, y, t) { R(x - 1, y - 1, 9, 5, C.o); R(x, y, 7, 3, '#5a5056'); R(x, y, 2, 2, '#7f787d'); R(x + 5, y, 2, 2, '#7f787d'); R(x + 1, y + 1, 1, 1, t % 2 ? '#e46f8b' : '#3b3236'); R(x + 5, y + 1, 1, 1, t % 2 ? '#3b3236' : '#7fa7a0'); }
  function gameArms(t) {
    return function (F, so, who) {
      var m = mid(F), y = F.ly - 3;
      K.limb(K.line8(F.la, F.ay, F.la, y - 1).concat(K.line8(F.la + 1, y, m - 4, y)), so, true);
      K.limb(K.line8(F.ra + 1, F.ay, F.ra + 1, y - 1).concat(K.line8(F.ra, y, m + 4, y)), so, false);
      controller(m - 3, y - 1, t); K.hand(m - 5, y - 1, true, who); K.hand(m + 4, y - 1, false, who);
    };
  }
  function gameBack(t) {
    return function (F, so, who) {
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4], [F.la + 2, F.ay + 5]], so, true);
      K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra + 1, F.ay + 3], [F.ra, F.ay + 4], [F.ra - 1, F.ay + 5]], so, false);
    };
  }
  // a front sit lap under a figure drawn with legs 'none', as sit-v1: lap band, knees, shins straight down, feet side by side
  function lap(who, o, origin, floorRow) {
    var F = K.FRAME[who], dr = K.worn(o.dress), b = K.worn(o.bottom), sh = K.worn(o.shoes);
    var w = dr || b, p = w ? w.p : ['#8e8792', '#6f6872', '#57515a', '#403b42'], jn = b && !dr && b.d.kind === 'jeans';
    K.at(c, origin[0], origin[1], 1);
    var h = F.ly, m = F.lx + Math.floor(F.lw / 2), L = F.lx, Rr = F.lx + F.lw - 1;
    R(L - 1, h - 1, Rr - L + 3, 5, C.o); R(L, h - 1, m - L, 3, p[0]); R(m + 1, h - 1, Rr - m, 3, p[1]); R(m, h, 1, 2, p[2]); R(L, h + 2, m - L, 1, p[1]); R(m + 1, h + 2, Rr - m, 1, p[2]);
    var top = h + 4, ft = floorRow - F.fh, n = ft - top;
    var s1 = jn ? p[1] : C.sk[1], s2 = jn ? p[2] : C.sk[2];
    if (n > 0) { R(L + 1, top, m - L - 1, n + 1, C.o); R(L + 2, top, m - L - 3, n + 1, s1); R(m + 1, top, Rr - m - 1, n + 1, C.o); R(m + 2, top, Rr - m - 3, n + 1, s2); }
    var shoe = function (x, k) { var s = sh; R(x, ft, F.fw, F.fh, C.o); if (!s) { R(x + 1, ft + 1, F.fw - 2, F.fh - 2, C.sk[1 + k]); return; } R(x + 1, ft, F.fw - 2, F.fh - 1, s.p[k + (s.d.kind === 'boots' ? 1 : 0)]); R(x + 1, ft + F.fh - 1, F.fw - 1, 1, s.p[3]); };
    shoe(F.fl, 0); shoe(F.fr, 1);
  }
  function sofa(x, y, w, facing) {   // facing: 'room' (back against the wall) or 'tv' (seen from behind, back toward you)
    var S = ['#b5d4ca', '#8fb3a9', '#5d8580'], CU = ['#f6ead0', '#e6d3b0', '#c4ab84'];
    K.shadow(x, y, w, 1);
    if (facing === 'room') {
      box(x, y, w, 1, 7, S, 2, 'fab'); box(x, y, w, .3, 22, S, 2, 'fab'); box(x, y, .22, 1, 14, S, 2, 'fab');
      box(x + .22, y + .3, w - .44, .7, 3, CU, 9, 'fab');
    } else {
      box(x, y, w, 1, 7, S, 2, 'fab'); box(x + .22, y, w - .44, .7, 3, CU, 9, 'fab'); box(x, y, .22, 1, 14, S, 2, 'fab'); box(x + w - .22, y, .22, 1, 14, S, 2, 'fab');
    }
  }
  function sofaFrontArm(x, y, w) { box(x + w - .22, y, .22, 1, 14, ['#b5d4ca', '#8fb3a9', '#5d8580'], 2, 'fab'); }
  function sofaBackRest(x, y, w) { box(x, y + .72, w, .28, 18, ['#b5d4ca', '#8fb3a9', '#5d8580'], 2, 'fab'); }   // seen from behind, it covers the lower back (like the desk chair, sit-v1)
  function tv(x, y, on, t) {
    box(x, y, 1.3, .5, 9, ['#c9a77c', '#a8774a', '#8e5a37'], 0, 'wood');
    var a = up(iso(x + .1, y + .4), 11), b = up(iso(x + 1.2, y + .4), 11);
    poly([a, b, up(b, 18), up(a, 18)], '#2a2428', INK);
    var a2 = [a[0] + 1, a[1] - 1], b2 = [b[0] - 1, b[1] - 1];
    if (!on) { poly([a2, b2, up(b2, 16), up(a2, 16)], '#3a3238'); line(up(a2, 14), up([a2[0] + 4, a2[1] - 2], 14), 'rgba(255,255,255,.15)'); return; }
    poly([a2, b2, up(b2, 16), up(a2, 16)], '#7fc0e8');
    c.save(); poly([a2, b2, up(b2, 16), up(a2, 16)]); c.clip();
    var bx = Math.min(a2[0], b2[0]), by = Math.min(a2[1], b2[1]) - 16;
    P(bx, by + 10, 30, 10, '#6fae6a'); P(bx + ((t * 2) % 14), by + 7, 3, 3, '#e46f8b'); P(bx + ((t * 2) % 14) + 1, by + 6, 1, 1, '#fff'); P(bx + 14 - (t % 7), by + 4, 2, 2, '#f3d38a'); P(bx + 3, by + 2, 4, 2, '#fff');
    c.restore();
    c.fillStyle = 'rgba(143,208,255,' + (t % 3 ? .14 : .2) + ')'; c.beginPath(); c.ellipse((a[0] + b[0]) / 2, a[1] + 14, 28, 12, 0, 0, 7); c.fill();   // its light on the floor
  }

  // ---------- cells ----------
  function cell(flip, fn, kitchen) { return function (t) { var s = g(); K.cellRoom(3.4, 46, kitchen); K.mirror(flip, function () { fn(t, s); }); }; }
  function barAt(flip, x, y, t) { if (!flip) K.bar(x, y, ((t % 24) + 1) / 24); }
  function origin(who, p, upBy) { var F = K.FRAME[who]; return [Math.round(p[0] - (F.hx + 1)), Math.round(p[1] - (F.fy + F.fh)) + (upBy || 0)]; }
  function bowlCell(back, flip, who, o) {
    return cell(flip, function (t) {
      var lvl = Math.min(2, Math.floor((t % 24) / 8)), F = K.FRAME[who];
      if (!back) {
        var p = iso(1.4, 1.4), b = [p[0] + 11, p[1] + 5], org = origin(who, p, K.KNEEL), tx = b[0] - 6 - org[0], ty = b[1] - 14 - org[1];
        K.cat('ralph', iso(.55, 1.3)[0], iso(.55, 1.3)[1], { lean: 1 });
        var f = K.figure(who, o, false, { up: K.KNEEL, legs: 'kneel', eyes: 'down', arms: bowlArms(t, tx, ty) }), q = K.place(c, f, p[0], p[1]);
        bowl(b[0] - 4, b[1] - 6, lvl); stream(b[0] - 4, b[1] - 11, t, 4);
        barAt(flip, p[0], q[1] + K.KNEEL - 1, t);
      } else {
        var b2 = iso(1.15, 1.15); bowl(b2[0] + 6, b2[1], lvl); stream(b2[0] + 5, b2[1] - 12, t, 8);
        K.cat('louie', iso(.8, 1.9)[0], iso(.8, 1.9)[1], {});
        var p2 = iso(1.7, 1.7), f2 = K.figure(who, o, true, { up: K.KNEEL, legs: 'kneel', hy: 1, arms: bowlArmsBack(t) }), q2 = K.place(c, f2, p2[0], p2[1]);
        barAt(flip, p2[0], q2[1] + K.KNEEL - 1, t);
      }
    }, true);
  }
  function litterCell(back, flip, who, o) {
    return cell(flip, function (t) {
      var cl = 4 - Math.min(4, Math.floor((t % 24) / 5));
      if (!back) {
        var p = iso(1.2, 1.2), b = [p[0] + 15, p[1] + 7], org = origin(who, p, K.KNEEL), tx = b[0] - 4 - org[0], ty = b[1] - 8 - org[1];
        var f = K.figure(who, o, false, { up: K.KNEEL, legs: 'kneel', eyes: 'down', arms: litterArms(t, tx, ty) }), q = K.place(c, f, p[0], p[1]);
        litterBox(b[0], b[1], cl);
        K.at(c, org[0], org[1], 1); var lift = (t % 4) >= 2; if (!lift) { K.reach(K.FRAME[who].ra + 1, K.FRAME[who].ay, tx, ty - 2, f.so, false, who); scoop(tx + 1, ty + 1, false); }
        barAt(flip, p[0], q[1] + K.KNEEL - 1, t);
      } else {
        var b2 = iso(1.1, 1.1); litterBox(b2[0] + 4, b2[1], cl);
        var p2 = iso(1.75, 1.75), f2 = K.figure(who, o, true, { up: K.KNEEL, legs: 'kneel', hy: 1, arms: litterArmsBack(t) }), q2 = K.place(c, f2, p2[0], p2[1]);
        barAt(flip, p2[0], q2[1] + K.KNEEL - 1, t);
      }
    });
  }
  function stirCell(back, flip, who, o) {
    return cell(flip, function (t) {
      if (back) {
        stove(.9, .2, true); var pp = up(iso(1.18, .8), 22); pot(pp[0], pp[1], t);
        var p = iso(1.3, 1.65), org = origin(who, p), f = K.figure(who, o, true, { arms: stirBack(t, pp[0] + 2 - org[0], pp[1] - 8 - org[1]) }), q = K.place(c, f, p[0], p[1]);
        barAt(flip, p[0], q[1] - 1, t);
      } else {
        var p2 = iso(1.3, 1.25), org2 = origin(who, p2);
        var pp2 = up(iso(2.3, 2.25), 22), f2 = K.figure(who, o, false, { eyes: 'down', arms: stirFront(t, pp2[0] - org2[0], pp2[1] - 9 - org2[1]) });
        var q2 = K.place(c, f2, p2[0], p2[1]);
        stove(1.8, 1.85, true); pot(pp2[0], pp2[1], t);
        K.at(c, org2[0], org2[1], 1); var d = CIRCLE[t % 4], F = K.FRAME[who]; K.hand(pp2[0] - org2[0] + d[0], pp2[1] - 9 - org2[1] + d[1] - 1, false, who); R(pp2[0] - org2[0] + d[0], pp2[1] - 9 - org2[1] + d[1] - 4, 1, 3, '#c49a6c');
        barAt(flip, p2[0], q2[1] - 1, t);
      }
    }, true);
  }
  function typeCell(back, flip, who, o) {
    return cell(flip, function (t) {
      if (back) {
        desk(.7, .35, t, true, true);
        K.box(1.8, 1.25, .5, .5, 3, ['#7d93c4', '#4f6a9e', '#3b507a'], 11, 'fab');
        var sp = up(iso(2.05, 1.5), 13), F = K.FRAME[who], f = K.figure(who, o, true, { legs: 'none', arms: typeBack(t) });
        var q = K.place(c, f, sp[0], sp[1] + F.fy + F.fh - F.ly - 1);
        K.box(1.82, 1.7, .46, .08, 9, ['#7d93c4', '#4f6a9e', '#3b507a'], 17, 'fab');   // the chair back over the lower back
        barAt(flip, sp[0], q[1] - 1, t);
      } else {
        K.box(.75, .25, .5, .5, 3, ['#7d93c4', '#4f6a9e', '#3b507a'], 11, 'fab'); K.box(.77, .2, .46, .08, 14, ['#7d93c4', '#4f6a9e', '#3b507a'], 13, 'fab');
        var sp2 = up(iso(1.0, .55), 13), F2 = K.FRAME[who], f2 = K.figure(who, o, false, { legs: 'none', arms: 'down', after: screenFace(t) });
        var q2 = K.place(c, f2, sp2[0], sp2[1] + F2.fy + F2.fh - F2.ly - 1);
        desk(1.0, .95, t, true, false);
        barAt(flip, sp2[0], q2[1] - 1, t);
      }
    });
  }
  function gameCell(back, flip, who, o) {
    return cell(flip, function (t) {
      var F = K.FRAME[who];
      if (!back) {
        sofa(.35, .3, 2.2, 'room');
        var sp = up(iso(1.45, .95), 10), oy = sp[1] + F.fy + F.fh - F.ly - 1, f = K.figure(who, o, false, { legs: 'none', arms: gameArms(t), after: function () { K.R(5, 9, 11, 1, t % 3 ? 'rgba(143,208,255,.3)' : 'rgba(143,208,255,.45)'); } });
        var q = K.place(c, f, sp[0], oy);
        lap(who, o, q, F.ly + 11);
        K.at(c, q[0], q[1], 1); gameArms(t)(F, f.so, who);   // hands and controller over the lap
        sofaFrontArm(.35, .3, 2.2);
        barAt(flip, sp[0], q[1] - 1, t);
      } else {
        tv(.7, .15, true, t);
        sofa(.6, 1.6, 2.2, 'tv');
        var sp2 = up(iso(1.7, 1.95), 10), f2 = K.figure(who, o, true, { legs: 'none', arms: gameBack(t) });
        var q2 = K.place(c, f2, sp2[0], sp2[1] + F.fy + F.fh - F.ly - 1);
        sofaBackRest(.6, 1.6, 2.2);
        barAt(flip, sp2[0], q2[1] - 1, t);
      }
    });
  }
  function tvCell(on) { return cell(false, function (t) { tv(1.0, .5, on, t); }); }

  var K1 = OUT.k1, S1 = OUT.s1, CELLS = [
    ['BOWL · FRONT', 'Bag tipped, kibble pours, bowl fills', bowlCell(false, false, 'sarah', S1)], ['BOWL · FRONT FLIPPED', '', bowlCell(false, true, 'sarah', S1)],
    ['BOWL · BACK', 'Louie waits; bag corner shows', bowlCell(true, false, 'sarah', S1)], ['BOWL · BACK FLIPPED', '', bowlCell(true, true, 'sarah', S1)],
    ['LITTER · FRONT', 'Scoop dips, lifts, into the bag', litterCell(false, false, 'sarah', S1)], ['LITTER · FRONT FLIPPED', '', litterCell(false, true, 'sarah', S1)],
    ['LITTER · BACK', 'Clumps go one by one', litterCell(true, false, 'sarah', S1)], ['LITTER · BACK FLIPPED', '', litterCell(true, true, 'sarah', S1)],
    ['KEEGAN STIRS · BACK', 'Spoon goes round; steam', stirCell(true, false, 'keegan', K1)], ['KEEGAN STIRS · BACK FLIPPED', '', stirCell(true, true, 'keegan', K1)],
    ['KEEGAN STIRS · FRONT', 'Stove in front of him', stirCell(false, false, 'keegan', K1)], ['KEEGAN STIRS · FRONT FLIPPED', '', stirCell(false, true, 'keegan', K1)],
    ['KEEGAN TYPES · BACK', 'Hands tap, text appears', typeCell(true, false, 'keegan', K1)], ['KEEGAN TYPES · BACK FLIPPED', '', typeCell(true, true, 'keegan', K1)],
    ['KEEGAN TYPES · FRONT', 'Lit face, eyes reading', typeCell(false, false, 'keegan', K1)], ['KEEGAN TYPES · FRONT FLIPPED', '', typeCell(false, true, 'keegan', K1)],
    ['KEEGAN GAMES · FRONT', 'Controller, thumbs flick', gameCell(false, false, 'keegan', K1)], ['KEEGAN GAMES · FRONT FLIPPED', '', gameCell(false, true, 'keegan', K1)],
    ['KEEGAN GAMES · BACK', 'The TV is on now', gameCell(true, false, 'keegan', K1)], ['KEEGAN GAMES · BACK FLIPPED', '', gameCell(true, true, 'keegan', K1)],
    ['TV · OFF', 'The piece, off', tvCell(false)], ['TV · ON', 'Same piece, on: picture and floor glow', tvCell(true)],
    ['ANY OUTFIT', 'Hoodie, crop, cap', typeCell(true, false, 'keegan', OUT.k3)], ['ANY OUTFIT', 'Bald, tee, shorts', gameCell(false, false, 'keegan', OUT.k2)]
  ];
  var CW = 112, CH = 100;
  window.POSE3_CELLS = CELLS.map(function (k) { return [k[0], k[1], CW, CH]; });
  window.drawPose3Cell = function (ctx2, i, t) { K.use(ctx2); ctx2.imageSmoothingEnabled = false; ctx2.fillStyle = '#2a1b24'; ctx2.fillRect(0, 0, CW, CH); CELLS[i][2](t || 0); };

  // ---------- an evening at game size: Keegan gaming with the TV on, Sarah filling the bowl, the cats waiting ----------
  window.drawPose3Scene = function (ctx2, W, H, t) {
    K.use(ctx2, W / 2, 62); g(); c.imageSmoothingEnabled = false; c.fillStyle = '#22171f'; c.fillRect(0, 0, W, H);
    K.room(5.2, 60, false);
    K.rug(1.4, 1.2, 2.6, 2.2);
    tv(1.8, .1, true, t);
    sofa(1.6, 2.6, 2.2, 'tv');
    var F = K.FRAME.keegan, sp = up(iso(2.7, 2.95), 10), fk = K.figure('keegan', OUT.k1, true, { legs: 'none', arms: gameBack(t) }), kq = K.place(c, fk, sp[0], sp[1] + F.fy + F.fh - F.ly - 1);
    sofaBackRest(1.6, 2.6, 2.2);
    K.bar(sp[0], kq[1] - 1, ((t % 24) + 1) / 24);
    var lvl = Math.min(2, Math.floor((t % 24) / 8)), p = iso(.6, 3.6), b = [p[0] + 13, p[1] + 6], org = origin('sarah', p, K.KNEEL);
    var fs = K.figure('sarah', OUT.s1, false, { up: K.KNEEL, legs: 'kneel', eyes: 'down', arms: bowlArms(t, b[0] - 6 - org[0], b[1] - 14 - org[1]) }), sq = K.place(c, fs, p[0], p[1]);
    bowl(b[0] - 4, b[1] - 6, lvl); stream(b[0] - 4, b[1] - 11, t, 4);
    K.bar(p[0], sq[1] + K.KNEEL - 1, ((t % 24) + 1) / 24);
    K.cat('louie', iso(4.4, 4.2)[0], iso(4.4, 4.2)[1], { happy: true });
  };
})();
