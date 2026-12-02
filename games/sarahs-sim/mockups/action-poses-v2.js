// Sarah's Sim: action poses v2 (Dec 2, 2026). Batch 2: Read at a bookshelf, Paint (and Seasonal craft) at the easel,
// Snack at the fridge, Open a gift. Built on action-poses-v1 (approved Dec 2): the same people, dressed by Style, the same
// limb and hand drawing, and the same kneel. Only the arms, props and piece animations below are new.
// Load after louie-v1.js, ralph-v1.js and action-poses-v1.js.
(function () {
  var K = window.POSE_KIT, C = K.C, R = K.R, OUT = K.OUT, iso = K.iso, up = K.up, P = K.P, poly = K.poly, line = K.line, box = K.box, INK = K.INK;
  var c;
  function g() { var s = K.get(); c = s.c; return s; }
  function mid(F) { return F.tx + Math.floor(F.tw / 2); }

  // ---------- READ ----------
  // front: both hands hold the open book at the chest, its cover toward you; eyes lowered; a page flicks over every 6 beats.
  // back: facing the shelf, elbows in, head bowed 1 px. The first and last beats reach to the shelf at shoulder height.
  var BOOK = ['#7fa7a0', '#5f8a83', '#466b65'];
  function readFront(t, cover) {
    return function (F, so, who) {
      var m = mid(F), by = F.ay + 2, cv = cover || BOOK, flick = t % 6;
      K.limb(K.line8(F.la, F.ay, F.la, F.ay + 3).concat(K.line8(F.la + 1, F.ay + 4, m - 4, F.ay + 4)), so, true);
      K.limb(K.line8(F.ra + 1, F.ay, F.ra + 1, F.ay + 3).concat(K.line8(F.ra, F.ay + 4, m + 4, F.ay + 4)), so, false);
      R(m - 4, by - 1, 9, 7, C.o); R(m - 3, by, 7, 5, cv[0]); R(m, by, 1, 5, cv[2]); R(m - 3, by + 4, 3, 1, cv[1]); R(m + 1, by + 4, 3, 1, cv[2]);   // the covers and the spine
      R(m - 2, by + 1, 2, 1, '#e7bb4f'); R(m + 2, by + 1, 1, 1, '#e7bb4f');                                                                     // gold title
      R(m - 3, by - 1, 7, 1, '#fff6ea'); R(m - 3, by - 1, 1, 1, C.o); R(m + 3, by - 1, 1, 1, C.o);                                               // page edges over the top
      if (flick === 3) { R(m - 1, by - 3, 2, 2, C.o); R(m - 1, by - 3, 1, 2, '#fff6ea'); }                                                     // a page turning
      if (flick === 4) { R(m + 1, by - 3, 2, 2, C.o); R(m + 2, by - 3, 1, 2, '#fff6ea'); }
      K.hand(m - 5, by + 1, true, who); K.hand(m + 4, by + 1, false, who);
    };
  }
  function readBack(t) {
    return function (F, so, who) {
      var k = t % 16, reaching = k < 2 || k >= 14;
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4], [F.la + 2, F.ay + 5]], so, true);
      if (reaching) K.reach(F.ra + 1, F.ay, F.ra + 4, F.ay - 3, so, false, who);   // to the shelf, never above the head
      else K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra + 1, F.ay + 3], [F.ra, F.ay + 4], [F.ra - 1, F.ay + 5]], so, false);
    };
  }
  // a bookshelf against the back wall, its books facing the room; gap: a book missing while she reads
  var SPINES = ['#e46f8b', '#f3d38a', '#7fa7a0', '#7d93c4', '#c9636b', '#e8c08e', '#8e7fb8', '#5d8580'];
  function shelf(x, y, gap) {
    K.shadow(x, y, 1.6, .5);
    var S = ['#e8c08e', '#cf9d68', '#a8774a'];
    box(x, y, 1.6, .5, 40, S, 0, 'wood');
    var a = iso(x + .06, y + .5), b = iso(x + 1.54, y + .5);
    [4, 15, 26].forEach(function (h, r) {
      poly([up(a, h), up(b, h), up(b, h + 10), up(a, h + 10)], '#6b4632');
      var n = 0;
      for (var k = 0; k < 9; k++) {
        if (gap && r === 1 && k === 4) { n++; continue; }
        var f = .1 + k * .16, q = iso(x + f, y + .5), q2 = iso(x + f + .14, y + .5), hh = 7 + ((k * 7 + r * 3) % 3);
        poly([up(q, h), up(q2, h), up(q2, h + hh), up(q, h + hh)], SPINES[(k + r * 3) % 8]);
        line(up(q, h + hh - 2), up(q2, h + hh - 2), 'rgba(255,255,255,.35)');
      }
    });
    poly([up(a, 36), up(b, 36), up(b, 39), up(a, 39)], '#f6ead0');
  }

  // ---------- PAINT and SEASONAL CRAFT at the easel ----------
  // front: she stands behind the easel; the canvas back covers her middle, her head shows over it. The brush hand dabs at the
  // canvas edge (up and down 1 px every 2 beats); the other hand holds the palette at her side.
  // back: she faces the easel, which stands a little to one side so the picture shows. The brush arm reaches up to the
  // canvas, and the picture fills in over the action: sky, then hills, then a sun and flowers. Seasonal craft is the same
  // pose with a holiday picture (here, a wreath).
  function palette(x, y) { R(x - 1, y - 1, 7, 5, C.o); R(x, y, 5, 3, '#e8c08e'); R(x + 1, y, 1, 1, '#e46f8b'); R(x + 3, y, 1, 1, '#7d93c4'); R(x + 2, y + 2, 1, 1, '#f3d38a'); R(x + 4, y + 1, 1, 1, '#7fa7a0'); R(x + 1, y + 2, 1, 1, C.o); }
  function paintFront(t) {
    return function (F, so, who) {
      var d = (t >> 1) % 2;
      K.limb(K.line8(F.la, F.ay, F.la, F.ay + 6), so, true); palette(F.la - 4, F.ay + 7); K.hand(F.la, F.ay + 7, true, who);
      K.limb(K.line8(F.ra + 1, F.ay, F.ra + 3, F.ay + 4).concat(K.line8(F.ra + 3, F.ay + 5, F.ra + 2, F.ay + 2 + d)), so, false);
      K.hand(F.ra + 1, F.ay + 1 + d, false, who); R(F.ra, F.ay - 2 + d, 1, 3, '#8a5c40'); R(F.ra, F.ay - 3 + d, 1, 1, '#e46f8b');   // brush, tip loaded
    };
  }
  function paintBack(t, toX, toY) {
    return function (F, so, who) {
      var d = (t >> 1) % 2;
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4], [F.la + 2, F.ay + 5]], so, true);   // palette hand, in front of her
      K.reach(F.ra + 1, F.ay, toX + d, toY - d, so, false, who);
      R(toX + d + 2, toY - d - 3, 1, 3, '#8a5c40'); R(toX + d + 3, toY - d - 4, 1, 1, '#e46f8b');
    };
  }
  // easel: three legs, a ledge, the canvas. face: true shows the picture (from the painter's side), false shows its back.
  function easel(px, py, face, stage, craft) {
    var x = px - 8, y = py - 34;
    line([px - 7, py], [px - 2, py - 36], '#8e5a37', 2); line([px + 7, py], [px + 2, py - 36], '#8e5a37', 2); line([px, py - 3], [px, py - 34], '#a8774a', 1);
    P(x - 1, y + 21, 18, 3, INK); P(x, y + 21, 16, 2, '#b9804f');
    P(x - 1, y - 1, 18, 22, INK);
    if (!face) { P(x, y, 16, 20, '#e6d3b0'); P(x + 1, y + 1, 14, 18, '#d4bd94'); line([x + 1, y + 1], [x + 15, y + 19], 'rgba(120,80,40,.4)'); line([x + 15, y + 1], [x + 1, y + 19], 'rgba(120,80,40,.4)'); return; }
    P(x, y, 16, 20, '#fffaf2');
    if (craft) {   // a wreath with a bow, filling in
      if (stage >= 0) for (var a = 0; a < 6.28; a += .35) { var q = [x + 8 + Math.cos(a) * 5, y + 9 + Math.sin(a) * 5]; P(q[0] - 1, q[1] - 1, 2, 2, stage >= 1 ? '#3f7a4a' : '#9cc1b6'); }
      if (stage >= 1) [[0, 1], [2, 4], [4, 1.5], [5.4, 3]].forEach(function (b) { P(x + 8 + Math.cos(b[0]) * 5, y + 9 + Math.sin(b[0]) * 5, 1, 1, '#e46f6a'); });
      if (stage >= 2) { P(x + 6, y + 13, 5, 2, '#c9504c'); P(x + 7, y + 15, 1, 2, '#c9504c'); P(x + 9, y + 15, 1, 2, '#c9504c'); }
      return;
    }
    if (stage >= 0) { P(x, y, 16, 9, '#bfe3f0'); P(x, y + 9, 16, 11, '#fffaf2'); }
    if (stage >= 1) { P(x, y + 10, 16, 10, '#8fc48a'); P(x + 2, y + 9, 8, 2, '#8fc48a'); P(x + 8, y + 12, 8, 8, '#6fae6a'); }
    if (stage >= 2) { P(x + 11, y + 2, 3, 3, '#f3d38a'); P(x + 3, y + 15, 1, 1, '#e46f8b'); P(x + 6, y + 16, 1, 1, '#fff'); P(x + 10, y + 17, 1, 1, '#e46f8b'); P(x + 13, y + 14, 1, 1, '#f3d38a'); }
  }

  // ---------- SNACK at the fridge ----------
  // The fridge door swings open (the panel turns out toward the room), the inside glows and spills light on the floor, she
  // leans in (head 1 px forward) and reaches in; the door shuts. Then she turns and eats an apple standing: hand to mouth,
  // the apple goes whole, bitten, core.
  function fridge(x, y, open) {
    K.shadow(x, y, 1, .8);
    var W = ['#fbf6ee', '#e9e1d6', '#cfc5b8'];
    var F = box(x, y, 1, .8, 44, W, 0);
    var a = iso(x, y + .8), b = iso(x + 1, y + .8);
    line(up(a, 30), up(b, 30), 'rgba(59,36,48,.45)');                                            // freezer line
    if (!open) { var hd = up(iso(x + .85, y + .8), 22); P(hd[0] - 1, hd[1] - 6, 1, 6, '#9d969a'); var hd2 = up(iso(x + .85, y + .8), 38); P(hd2[0] - 1, hd2[1] - 4, 1, 4, '#9d969a'); P(a[0] + 4, a[1] - 26, 3, 3, '#e46f8b'); return; }
    // inside: warm light, shelves, food
    poly([up(a, 2), up(b, 2), up(b, 29), up(a, 29)], '#fff3c8');
    [9, 17, 24].forEach(function (h) { line(up(a, h), up(b, h), 'rgba(170,140,90,.6)'); });
    var q = up(iso(x + .2, y + .8), 10); P(q[0] - 1, q[1] - 6, 3, 6, '#f7f3ec'); P(q[0] - 1, q[1] - 6, 3, 1, '#7d93c4');
    var q2 = up(iso(x + .5, y + .8), 18); P(q2[0], q2[1] - 3, 3, 3, '#c9504c'); P(q2[0] + 3, q2[1] - 3, 3, 3, '#e46f6a'); P(q2[0] + 1, q2[1] - 4, 1, 1, '#5f9a5c');
    var q3 = up(iso(x + .75, y + .8), 25); P(q3[0], q3[1] - 3, 4, 3, '#f9b3c4'); P(q3[0], q3[1] - 3, 4, 1, '#fff');
    // the light on the floor
    c.fillStyle = 'rgba(255,240,190,.35)'; poly([a, b, iso(x + 1.3, y + 1.9), iso(x - .2, y + 1.9)]); c.fillStyle = 'rgba(255,240,190,.35)'; c.fill();
    // the open door, turned out toward the room on its hinge
    box(x - .02, y + .8, .07, .75, 44, W, 0);
    var dd = up(iso(x + .02, y + 1.3), 30); P(dd[0] - 2, dd[1] - 8, 3, 2, '#f3d38a'); P(dd[0] - 2, dd[1] - 16, 3, 2, '#7fa7a0');   // door shelves
  }
  function snackReach(t) {
    return function (F, so, who) {
      K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la, F.ay + 4], [F.la, F.ay + 5], [F.la, F.ay + 6]], so, true); K.hand(F.la, F.ay + 7, true, who);
      K.limb([[F.ra, F.ay], [F.ra + 1, F.ay], [F.ra + 2, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 1, F.ay + 3]], so, false);   // elbow out, the hand inside the fridge
    };
  }
  function apple(x, y, stage) {
    if (stage === 0) { R(x - 1, y - 1, 5, 5, C.o); R(x, y, 3, 3, '#c9504c'); R(x, y, 1, 1, '#f39b8f'); R(x + 1, y - 2, 1, 1, '#5f9a5c'); }
    if (stage === 1) { R(x - 1, y - 1, 5, 5, C.o); R(x, y, 3, 3, '#c9504c'); R(x + 2, y, 1, 2, '#fff1d6'); R(x + 1, y - 2, 1, 1, '#5f9a5c'); }
    if (stage === 2) { R(x, y - 1, 3, 5, C.o); R(x + 1, y, 1, 3, '#fff1d6'); R(x + 1, y - 2, 1, 1, '#8a5c40'); }
  }
  function snackEat(t) {
    return function (F, so, who) {
      var bite = (t % 4) < 2, st = Math.min(2, Math.floor((t % 24) / 8));
      if (bite) { K.limb(K.line8(F.la, F.ay, F.la, F.ay + 4).concat(K.line8(F.la + 1, F.ay + 4, F.la + 3, F.ay - 2)), so, true); K.hand(F.la + 3, F.ay - 3, true, who); apple(F.la + 5, F.ay - 5, st); }
      else { K.limb(K.line8(F.la, F.ay, F.la, F.ay + 4).concat(K.line8(F.la + 1, F.ay + 5, F.la + 2, F.ay + 6)), so, true); K.hand(F.la + 2, F.ay + 5, true, who); apple(F.la + 4, F.ay + 2, st); }
      K.R(F.ra, F.ay, 2, F.ah, C.o); K.R(F.ra + 1, F.ay, 1, F.ah - 1, so.sl && so.longS ? so.sl.p[2] : C.sk[2]); if (so.sl && !so.longS) K.R(F.ra + 1, F.ay, 1, 3, so.sl.p[2]); K.R(F.ra, F.hand, 2, 2, C.sk[2]);
    };
  }

  // ---------- OPEN A GIFT ----------
  // She kneels at the box. Beats 0-3: both hands on the ribbon, its tails tug. 4-5: the lid pops off and lands beside the box,
  // with a sparkle. 6-15: she holds what was inside at her chest (a red knit sweater here), happy eyes, a heart.
  function giftBox(px, py, open, tug) {
    var W = ['#f39bb0', '#e46f8b', '#b44f63'];
    // a 16 x 8 px footprint, 7 px tall: about knee high on her
    var A = [px, py - 4], B = [px + 8, py], Cc = [px, py + 4], D = [px - 8, py];
    K.eShadow(px, py + 2, 9);
    poly([D, Cc, up(Cc, 7), up(D, 7)], W[1], INK); poly([Cc, B, up(B, 7), up(Cc, 7)], W[2], INK);
    line([px - 4, py + 2], up([px - 4, py + 2], 7), '#fff1d6', 2); line([px + 4, py + 2], up([px + 4, py + 2], 7), '#fff1d6', 2);   // ribbon down the sides
    if (!open) {
      poly([up(A, 7), up(B, 7), up(Cc, 7), up(D, 7)], W[0], INK);
      line(up([px - 4, py - 2], 7), up([px + 4, py + 2], 7), '#fff1d6', 2); line(up([px + 4, py - 2], 7), up([px - 4, py + 2], 7), '#fff1d6', 2);
      var b = up([px, py], 7), tg = tug ? 1 : 0; P(b[0] - 4 - tg, b[1] - 3, 3, 3, '#fff1d6'); P(b[0] + 1 + tg, b[1] - 3, 3, 3, '#fff1d6'); P(b[0] - 1, b[1] - 2, 2, 2, '#e7bb4f');
      P(b[0] - 3 - tg, b[1] + 1, 1, 3, '#fff1d6'); P(b[0] + 2 + tg, b[1] + 1, 1, 3, '#fff1d6');
    } else {
      poly([up(A, 7), up(B, 7), up(Cc, 7), up(D, 7)], '#8a2f45', INK);   // the inside
      var tp = up([px, py], 7); P(tp[0] - 4, tp[1] - 2, 3, 2, '#fff6ea'); P(tp[0] + 1, tp[1] - 1, 3, 2, '#f6ead0');   // tissue paper
    }
  }
  function lid(px, py, flying) {
    var W = ['#f39bb0', '#e46f8b', '#b44f63'], h = flying ? 12 : 0, x = flying ? px : px + 12, y = flying ? py : py + 4;
    var A = [x, y - 4 - h], B = [x + 8, y - h], Cc = [x, y + 4 - h], D = [x - 8, y - h];
    poly([D, Cc, up(Cc, 3), up(D, 3)], W[1], INK); poly([Cc, B, up(B, 3), up(Cc, 3)], W[2], INK); poly([up(A, 3), up(B, 3), up(Cc, 3), up(D, 3)], W[0], INK);
    line(up([x - 4, y - 2 - h], 3), up([x + 4, y + 2 - h], 3), '#fff1d6', 2);
  }
  function sparkle(x, y, k) { var s = k % 2 ? 2 : 3; P(x, y - s, 1, s * 2 + 1, '#fff6c8'); P(x - s, y, s * 2 + 1, 1, '#fff6c8'); P(x, y, 1, 1, '#fff'); }
  function sweater(x, y) { R(x - 1, y - 1, 9, 6, C.o); R(x, y, 7, 4, '#c9504c'); R(x, y, 7, 1, '#e46f6a'); R(x + 1, y + 2, 5, 1, '#fff6ea'); R(x + 2, y + 2, 1, 1, '#c9504c'); R(x + 4, y + 2, 1, 1, '#c9504c'); }
  function giftArms(t, boxRow) {
    return function (F, so, who) {
      var k = t % 16, m = mid(F);
      if (k < 6) { K.reach(F.la, F.ay, m - 3, boxRow, so, true, who); K.reach(F.ra + 1, F.ay, m + 3, boxRow, so, false, who); }
      else { K.limb(K.line8(F.la, F.ay, F.la, F.ay + 3).concat(K.line8(F.la + 1, F.ay + 4, m - 4, F.ay + 3)), so, true); K.limb(K.line8(F.ra + 1, F.ay, F.ra + 1, F.ay + 3).concat(K.line8(F.ra, F.ay + 4, m + 4, F.ay + 3)), so, false);
        sweater(m - 3, F.ay + 1); K.hand(m - 5, F.ay + 2, true, who); K.hand(m + 4, F.ay + 2, false, who); }
    };
  }
  function giftArmsBack(t) {
    return function (F, so, who) {
      var k = t % 16;
      if (k < 6) { K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4]], so, true); K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra + 1, F.ay + 3], [F.ra, F.ay + 4]], so, false); }
      else { K.limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la + 1, F.ay + 3], [F.la + 2, F.ay + 3]], so, true); K.limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra, F.ay + 3], [F.ra - 1, F.ay + 3]], so, false);
        K.R(F.la - 1, F.ay + 1, 1, 3, '#c9504c'); K.R(F.ra + 2, F.ay + 1, 1, 3, '#c9504c'); }   // the sweater's sleeves peek out at her sides
    };
  }

  // ---------- cells ----------
  function cell(flip, fn, kitchen) { return function (t) { var s = g(); K.cellRoom(3.4, 46, kitchen); K.mirror(flip, function () { fn(t, s); }); }; }
  function barAt(flip, x, y, t) { if (!flip) K.bar(x, y, ((t % 24) + 1) / 24); }
  function readCell(back, flip, who, o) {
    return cell(flip, function (t) {
      var k = t % 16;
      if (!back) { shelf(.25, .1, true); var p = iso(1.5, 1.6), f = K.figure(who, o, false, { eyes: 'down', arms: readFront(t) }); var q = K.place(c, f, p[0], p[1]); barAt(flip, p[0], q[1] - 1, t); }
      else { shelf(.6, .1, !(k < 2 || k >= 14)); var p2 = iso(1.6, 1.05), f2 = K.figure(who, o, true, { hy: (k < 2 || k >= 14) ? 0 : 1, arms: readBack(t) }); var q2 = K.place(c, f2, p2[0], p2[1]); barAt(flip, p2[0], q2[1] - 1, t); }
    });
  }
  function paintCell(back, flip, who, o, craft) {
    return cell(flip, function (t) {
      var stage = Math.min(2, Math.floor((t % 24) / 8)), F = K.FRAME[who];
      if (!back) {
        var p = iso(1.3, 1.3), f = K.figure(who, o, false, { arms: paintFront(t) }), q = K.place(c, f, p[0], p[1]);
        easel(p[0] - 2, p[1] + 10, false); barAt(flip, p[0], q[1] - 1, t);
      } else {
        var e = iso(1.0, 1.0); easel(e[0] + 9, e[1], true, stage, craft);
        var p2 = iso(1.75, 1.75), origin = [p2[0] - (F.hx + 1), p2[1] - (F.fy + F.fh)];
        var tx = (e[0] + 9 - 4) - origin[0], ty = (e[1] - 34 + 9) - origin[1];
        var f2 = K.figure(who, o, true, { arms: paintBack(t, tx, ty) }), q2 = K.place(c, f2, p2[0], p2[1]); barAt(flip, p2[0], q2[1] - 1, t);
      }
    });
  }
  function snackCell(back, flip, who, o) {
    return cell(flip, function (t) {
      if (back) {
        var k = t % 12, open = k >= 2 && k < 10;
        fridge(.9, .1, open);
        var p = iso(1.55, 1.45), f = K.figure(who, o, true, { hy: open ? 1 : 0, hx: open ? -1 : 0, arms: open ? snackReach(t) : 'down' }), q = K.place(c, f, p[0], p[1]); barAt(flip, p[0], q[1] - 1, t);
      } else {
        fridge(.9, .1, false);
        var p2 = iso(1.9, 1.9), f2 = K.figure(who, o, false, { arms: snackEat(t), after: function () { if ((t % 4) >= 2) { K.R(8, 14, 3, 1, C.sk[1]); K.R(9, 14, 1, 1, C.lip || '#c8707c'); } } }), q2 = K.place(c, f2, p2[0], p2[1]); barAt(flip, p2[0], q2[1] - 1, t);
      }
    }, true);
  }
  function giftCell(back, flip, who, o) {
    return cell(flip, function (t, s) {
      var k = t % 16, F = K.FRAME[who], open = k >= 4;
      if (!back) {
        var p = iso(1.3, 1.3), bx = [p[0] + 3, p[1] + 9];
        var origin = [p[0] - (F.hx + 1), p[1] - (F.fy + F.fh) + K.KNEEL], boxRow = (bx[1] - 7) - origin[1] - 1;
        var f = K.figure(who, o, false, { up: K.KNEEL, legs: 'kneel', eyes: k >= 6 ? 'happy' : 'down', arms: giftArms(t, boxRow) });
        var q = K.place(c, f, p[0], p[1]);
        giftBox(bx[0], bx[1], open, (t % 2) === 1 && k < 4);
        if (k < 4) { K.at(c, origin[0], origin[1], 1); var m = mid(F); K.hand(m - 4, boxRow, true, who); K.hand(m + 2, boxRow, false, who); }
        if (k === 4) lid(bx[0], bx[1], true); else if (open) lid(bx[0], bx[1], false);
        if (k === 4 || k === 5) { sparkle(bx[0] - 6, bx[1] - 16, k); sparkle(bx[0] + 6, bx[1] - 20, k + 1); }
        if (k >= 8) K.heart(p[0] + 8, q[1] - 6 - (k - 8), 1, k > 13 ? .5 : 1);
        barAt(flip, p[0], q[1] + K.KNEEL - 1, t);
      } else {
        var p2 = iso(1.75, 1.75), bx2 = [p2[0] - 2, p2[1] - 9];
        giftBox(bx2[0], bx2[1], open, (t % 2) === 1 && k < 4);
        if (k === 4) lid(bx2[0] - 4, bx2[1] - 6, true); else if (open) lid(bx2[0] - 26, bx2[1] - 2, false);
        var f2 = K.figure(who, o, true, { up: K.KNEEL, legs: 'kneel', hy: k < 6 ? 1 : 0, arms: giftArmsBack(t) }), q2 = K.place(c, f2, p2[0], p2[1]);
        if (k === 4 || k === 5) { sparkle(bx2[0] - 10, bx2[1] - 24, k); sparkle(bx2[0] + 10, bx2[1] - 26, k + 1); }
        if (k >= 8) K.heart(p2[0] + 8, q2[1] - 6 - (k - 8), 1, k > 13 ? .5 : 1);
        barAt(flip, p2[0], q2[1] + K.KNEEL - 1, t);
      }
    });
  }

  var S1 = OUT.s1, CELLS = [
    ['READ · FRONT', 'Book at the chest, a page turns', readCell(false, false, 'sarah', S1)], ['READ · FRONT FLIPPED', '', readCell(false, true, 'sarah', S1)],
    ['READ · BACK', 'At the shelf: takes a book, head bowed', readCell(true, false, 'sarah', S1)], ['READ · BACK FLIPPED', '', readCell(true, true, 'sarah', S1)],
    ['PAINT · FRONT', 'Behind the easel; brush dabs', paintCell(false, false, 'sarah', S1)], ['PAINT · FRONT FLIPPED', '', paintCell(false, true, 'sarah', S1)],
    ['PAINT · BACK', 'The picture fills in', paintCell(true, false, 'sarah', S1)], ['PAINT · BACK FLIPPED', '', paintCell(true, true, 'sarah', S1)],
    ['SNACK · BACK', 'Door opens, light spills, reaches in', snackCell(true, false, 'sarah', S1)], ['SNACK · BACK FLIPPED', '', snackCell(true, true, 'sarah', S1)],
    ['SNACK · FRONT', 'Then eats it: whole, bitten, core', snackCell(false, false, 'sarah', S1)], ['SNACK · FRONT FLIPPED', '', snackCell(false, true, 'sarah', S1)],
    ['GIFT · FRONT', 'Ribbon, lid pops, holds it up', giftCell(false, false, 'sarah', S1)], ['GIFT · FRONT FLIPPED', '', giftCell(false, true, 'sarah', S1)],
    ['GIFT · BACK', 'Lid flies, sparkles, sleeves peek', giftCell(true, false, 'sarah', S1)], ['GIFT · BACK FLIPPED', '', giftCell(true, true, 'sarah', S1)],
    ['SEASONAL CRAFT', 'Same pose; a holiday picture', paintCell(true, false, 'sarah', OUT.s5, true)], ['ANY OUTFIT', 'Keegan reads too (his idle life)', readCell(false, false, 'keegan', OUT.k3)],
    ['ANY OUTFIT', 'Slip dress, bare feet', giftCell(false, false, 'sarah', OUT.s4)], ['ANY OUTFIT', 'Coat, cap, pony', snackCell(true, false, 'sarah', OUT.s3)]
  ];
  var CW = 112, CH = 100;
  window.POSE2_CELLS = CELLS.map(function (k) { return [k[0], k[1], CW, CH]; });
  window.drawPose2Cell = function (ctx2, i, t) { K.use(ctx2); ctx2.imageSmoothingEnabled = false; ctx2.fillStyle = '#2a1b24'; ctx2.fillRect(0, 0, CW, CH); CELLS[i][2](t || 0); };

  // ---------- the living room on Christmas morning, at game size ----------
  function tree(px, py, t) {
    K.eShadow(px, py, 14);
    P(px - 2, py - 6, 4, 6, '#6b4632');
    [[0, 34, 14], [10, 26, 11], [20, 18, 8], [28, 10, 5]].forEach(function (l) { poly([[px - l[1] / 2 * .8, py - 6 - l[0]], [px + l[1] / 2 * .8, py - 6 - l[0]], [px, py - 6 - l[0] - l[2] - 6]], '#3f7a4a', INK); });
    [[-8, -12, '#e46f6a'], [6, -16, '#f3d38a'], [-3, -22, '#7d93c4'], [4, -28, '#e46f8b'], [-5, -32, '#f3d38a'], [8, -9, '#7d93c4']].forEach(function (o, i) { P(px + o[0], py + o[1], 2, 2, (i + (t >> 1)) % 3 ? o[2] : '#fff6c8'); });
    P(px - 2, py - 54, 4, 4, '#f3d38a'); P(px - 1, py - 55, 2, 6, '#f3d38a');
  }
  window.drawPose2Scene = function (ctx2, W, H, t) {
    K.use(ctx2, W / 2, 62); g(); c.imageSmoothingEnabled = false; c.fillStyle = '#22171f'; c.fillRect(0, 0, W, H);
    K.room(5.2, 60, false);
    K.rug(1.6, 1.8, 2.6, 2.4);
    shelf(2.6, .1, true);
    var kp = iso(3.4, 1.0), fk = K.figure('keegan', OUT.k1, false, { eyes: 'down', arms: readFront(t, ['#e46f8b', '#c55573', '#9c3f58']) }), kq = K.place(c, fk, kp[0], kp[1]);
    K.bar(kp[0], kq[1] - 1, ((t % 24) + 1) / 24);
    tree(iso(.7, 2.0)[0], iso(.7, 2.0)[1], t);
    var k = t % 16, p = iso(2.4, 3.2), F = K.FRAME.sarah, bx = [p[0] + 3, p[1] + 9], origin = [p[0] - (F.hx + 1), p[1] - (F.fy + F.fh) + K.KNEEL], boxRow = (bx[1] - 7) - origin[1] - 1;
    var fs = K.figure('sarah', OUT.s1, false, { up: K.KNEEL, legs: 'kneel', eyes: k >= 6 ? 'happy' : 'down', arms: giftArms(t, boxRow) }), sq = K.place(c, fs, p[0], p[1]);
    giftBox(bx[0], bx[1], k >= 4, (t % 2) === 1 && k < 4);
    if (k < 4) { K.at(c, origin[0], origin[1], 1); var m = mid(F); K.hand(m - 4, boxRow, true, 'sarah'); K.hand(m + 2, boxRow, false, 'sarah'); }
    if (k === 4) lid(bx[0], bx[1], true); else if (k > 4) lid(bx[0], bx[1], false);
    if (k === 4 || k === 5) { sparkle(bx[0] - 6, bx[1] - 16, k); sparkle(bx[0] + 6, bx[1] - 20, k + 1); }
    K.bar(p[0], sq[1] + K.KNEEL - 1, ((t % 24) + 1) / 24);
    giftBox(iso(1.4, 3.6)[0], iso(1.4, 3.6)[1], false, false);
    K.cat('louie', iso(4.4, 3.0)[0], iso(4.4, 3.0)[1], { happy: true });
  };
})();
