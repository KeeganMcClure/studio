// Sarah's Sim: action poses, batch 1 (bible, Homes and people, Action poses; mockups/action-poses-v1, approved Dec 2).
// A Life action shows on the body, not only in a bubble. Each pose starts from the map figure as the game draws it, in
// whatever Style outfit they wear (sprites.js: the same figure with no arms), and redraws only what the action needs: arms
// that reach (the sleeve color running down the arm, all of it for long sleeves, 3 px for a tee, none for bare arms), the
// kneel, the eyes, a foot that pops. Never taller than standing. Each pose has a front and a back drawing; the other two
// views are those flipped. The arm paths, the kneel and the hug's arms are ported from the mockup's drawing code.
//   kneel (pet and treat a cat): one knee down, 4 px lower, the near hand reaching to the cat beside her
//   hug and kiss: one picture of the pair: the far one faces you with closed eyes, the near one's back is to you, elbows out;
//     the far one's forearms cross the near one's back, hands meeting in the middle (drawn over the near one: SS.hugHands)
//   eat: the table sit with a fork going to the mouth, a chew between bites (SS.poseSit)
(function () {
  var MX = 14, K = 4, CACHE = {}, N = 0;
  var X0 = 0, Y0 = 0, cx = null;
  function at(c, x, y) { cx = c; X0 = x; Y0 = y; }
  function R(x, y, w, h, col) { cx.fillStyle = col; cx.fillRect(X0 + x, Y0 + y, w, h); }
  function line8(x0, y0, x1, y1) { if (!isFinite(x0 + y0 + x1 + y1)) return [];   // a missing target draws no arm, never loops
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); var p = [], dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy; for (;;) { p.push([x0, y0]); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; } } return p; }
  function C() { return SS.SPR.C; }
  // an arm along a path, shoulder first
  function limb(pts, sl, lit) {
    var n = sl.bare ? 0 : sl.longS ? pts.length : 3, sk = C().sk, o = C().o;
    pts.forEach(function (p) { R(p[0] - 1, p[1] - 1, 3, 3, o); });
    pts.forEach(function (p, i) { R(p[0], p[1], 1, 1, i < n ? (lit ? sl.lit : sl.sh) : sk[lit ? 1 : 2]); });
  }
  function hand(x, y, lit, who) { var sk = C().sk; R(x - 1, y - 1, 4, 4, C().o); R(x, y, 2, 2, sk[lit ? 1 : 2]); R(x, y, 1, 1, lit ? sk[0] : sk[1]); if (who === 'sarah' && lit) R(x, y + 1, 1, 1, '#e46f8b'); }
  function reach(x0, y0, x1, y1, sl, lit, who, noHand) { limb(line8(x0, y0, x1, y1), sl, lit); if (!noHand) hand(x1 + (x1 >= x0 ? 0 : -1), y1 - 1, lit, who); }
  function eyes(who, mode, blush) {
    var sk = C().sk, o = C().o, E2 = who === 'sarah' ? [[6, 10], [11, 10]] : [[6, 10], [12, 10]];
    if (mode === 'closed') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, sk[i ? 1 : 0]); R(e[0], e[1] + 1, 2, 1, o); });
    if (mode === 'happy') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, sk[i ? 1 : 0]); R(e[0], e[1] + 1, 1, 1, o); R(e[0] + 1, e[1], 1, 1, o); });
    if (blush) { var b = '#f2aaa2'; if (who === 'sarah') { R(4, 13, 2, 1, b); R(13, 13, 2, 1, b); } else { R(4, 11, 2, 1, b); R(14, 11, 2, 1, b); } }
  }
  function F(who) { var g = SS.SPR.GEO[who]; return { la: g.aL, ra: g.aR, ay: g.aY, ah: g.aH, hand: g.hY, lx: g.lX, ly: g.lY, lw: g.lW, fy: g.fY, fh: 4, fl: g.fX[0], fr: g.fX[1], fw: g.fW, hx: who === 'sarah' ? 9 : 10 }; }
  function cvs(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function key(who, D, o) { return who + '|' + (D && D.k) + '|' + JSON.stringify(o); }
  function keep(k, v) { if (++N > 300) { CACHE = {}; N = 0; } CACHE[k] = v; return v; }
  // the kneel's legs (the mockup's kneelLegs), in the figure's own pixels
  function kneelLegs(who, D, f, back, baseImg) {
    var h = f.ly + K, B = f.fy + f.fh - 1, m = f.lx + Math.floor(f.lw / 2), lw = SS.SPR.legWear(D), sk = C().sk, o = C().o;
    var L = lw.bare ? sk : lw.r;
    R(f.lx, h, m - f.lx, B - h + 1, o); R(f.lx - 1, B - 2, m - f.lx + 1, 3, o);
    R(f.lx + 1, h, m - f.lx - 2, B - h - 1, L[1]); R(f.lx, B - 2, m - f.lx - 1, 2, L[1]); R(f.lx, B - 2, m - f.lx - 1, 1, L[0]);
    if (back) { var s = D.shoes ? D.shoes.r : sk; R(f.lx - 1, B - 2, m - f.lx + 1, 3, o); R(f.lx, B - 1, m - f.lx - 1, 1, s[3]); R(f.lx, B - 2, m - f.lx - 1, 1, s[2]); }   // from behind, the sole of the kneeling foot
    var rx = m + 1, rw = f.lx + f.lw - rx;
    R(rx - 1, h - 1, rw + 1, B - h + 2, o);
    R(rx, h - 1, rw - 1, B - h - 2, L[2]); if (!back) { R(rx, h - 1, rw - 1, 1, L[0]); R(rx + 1, h, rw - 3, 1, L[1]); }
    // the right foot, flat on the floor where it stands, taken from the figure itself
    cx.drawImage(baseImg, f.fr + 1 - 1, f.fy + 2, f.fw + 2, f.fh, X0 + f.fr - 1, Y0 + f.fy, f.fw + 2, f.fh);
    // a skirt or dress drapes over both knees
    if (lw.bare && (D.dress || (D.bottom && D.bottom.kind === 'skirt'))) { var r = D.dress || D.bottom.r, y = f.ly - 1 + K; R(f.lx - 1, y, f.lw + 2, 6, o); R(f.lx, y, f.lw, 5, r[1]); R(f.lx, y, 2, 5, r[0]); }
  }
  // the foot popping up behind for the kiss: the right foot 3 px higher
  function popFoot(D, f, back, baseImg) {
    var m = f.lx + Math.floor(f.lw / 2);
    cx.clearRect(X0 + m + 1, Y0 + f.fy - 1, f.lx + f.lw - m, f.fh + 1);
    cx.drawImage(baseImg, f.fr + 1 - 1, f.fy + 2, f.fw + 2, f.fh, X0 + f.fr - 1, Y0 + f.fy - 3, f.fw + 2, f.fh);
    if (back) { var s = D.shoes ? D.shoes.r : C().sk; R(f.fr + 1, f.fy - 3 + f.fh - 2, f.fw - 2, 1, s[3]); }
  }
  // the near one's arms around the far one: elbows out, forearms going away from you
  function elbowsOut(f, sl) {
    limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la - 1, f.ay + 2], [f.la - 1, f.ay + 3], [f.la - 1, f.ay + 4], [f.la, f.ay + 5], [f.la + 1, f.ay + 6]], sl, true);
    limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 2, f.ay + 2], [f.ra + 2, f.ay + 3], [f.ra + 2, f.ay + 4], [f.ra + 1, f.ay + 5], [f.ra, f.ay + 6]], sl, false);
  }
  // one hanging arm (the other one is busy)
  function hang(f, sl, side, short) { var x = side ? f.ra : f.la, n = f.ah - (short || 0), sk = C().sk; R(x, f.ay, 2, n, C().o); var lit = side ? sl.sh : sl.lit; R(x + (side ? 1 : 0), f.ay, 1, n - 1, sl.bare ? sk[side ? 2 : 1] : sl.longS ? lit : sk[side ? 2 : 1]); if (!sl.bare && !sl.longS) R(x + (side ? 1 : 0), f.ay, 1, 3, lit); R(x, f.ay + n - 2, 2, 2, sk[side ? 2 : 1]); }

  // ---------- a standing-sized pose picture (kneel, hug far, hug near) ----------
  // o: { kind, back, tx, ty (the kneel's hand, in the standing figure's pixels), treat, stroke, toX, row, blush, pop }
  SS.poseImg = function (who, look, o) {
    if (!look || !look.k || (who !== 'sarah' && who !== 'keegan')) return null;
    var k = key(who, look, o); if (CACHE[k]) return CACHE[k];
    var S = SS.SPR, D = look, f = F(who), back = !!o.back, nb = S.base(who, back, D, 'none'), full = S.base(who, back, D), sl = S.sleeve(D), g = S.GEO[who];
    var W = nb.width, H = nb.height, cv = cvs(W + MX * 2, H), c = cv.getContext('2d');
    if (o.kind === 'kneel') {
      c.drawImage(nb, 0, 0, W, g.lY + 2, MX, K, W, g.lY + 2);   // head and body down to the hips, 4 px lower
      at(c, MX + 1, 2); kneelLegs(who, D, f, back, full);
      at(c, MX + 1, 2 + K);
      if (!back) eyes(who, 'happy');
      hang(f, sl, 0, 3);
      var tx = o.tx, ty = o.ty - K;
      reach(f.ra + 1, f.ay + 1, tx, ty, sl, false, who);
      if (o.treat) { R(tx + 2, ty - 1, 3, 2, C().o); R(tx + 2, ty - 1, 2, 1, '#d9a066'); R(tx + 4, ty - 1, 1, 1, '#b07a48'); }   // a fish treat
    } else if (o.kind === 'hugFar') {
      c.drawImage(nb, MX, 0);
      at(c, MX + 1, 2);
      if (o.pop) popFoot(D, f, false, full);
      eyes(who, 'closed', o.blush);
      limb(line8(f.la, f.ay, f.la, o.row - 1), sl, true); limb(line8(f.la + 1, o.row, o.toX, o.row), sl, true);
    } else if (o.kind === 'hugNear') {
      c.drawImage(nb, MX, 0);
      at(c, MX + 1, 2);
      if (o.pop) popFoot(D, f, true, full);
      elbowsOut(f, sl);
    } else if (o.kind === 'arms') { // batch 2 (action-poses-v2): read, paint, snack and the gift, on the figure as it stands (or kneels)
      if (o.kneel) { c.drawImage(nb, 0, 0, W, g.lY + 2, MX, K, W, g.lY + 2); at(c, MX + 1, 2); kneelLegs(who, D, f, back, full); at(c, MX + 1, 2 + K); }
      else { c.drawImage(nb, MX, 0); at(c, MX + 1, 2); }
      ARMS[o.name](f, sl, who, o.t || 0, o, g);
      if (!back && o.eyes) eyes(who, o.eyes);
    } else return null;
    return keep(k, cv);
  };
  // ---------- batch 2's arms and props (the mockup's readFront, paintFront, snackEat, giftArms and their backs) ----------
  function mid(g) { return g.tx + Math.floor(g.tw / 2); }
  var BOOK = ['#7fa7a0', '#5f8a83', '#466b65'];
  function palette(x, y) { var o = C().o; R(x - 1, y - 1, 7, 5, o); R(x, y, 5, 3, '#e8c08e'); R(x + 1, y, 1, 1, '#e46f8b'); R(x + 3, y, 1, 1, '#7d93c4'); R(x + 2, y + 2, 1, 1, '#f3d38a'); R(x + 4, y + 1, 1, 1, '#7fa7a0'); R(x + 1, y + 2, 1, 1, o); }
  function apple(x, y, st) { var o = C().o; if (st === 2) { R(x, y - 1, 3, 5, o); R(x + 1, y, 1, 3, '#fff1d6'); R(x + 1, y - 2, 1, 1, '#8a5c40'); return; } R(x - 1, y - 1, 5, 5, o); R(x, y, 3, 3, '#c9504c'); if (st === 1) R(x + 2, y, 1, 2, '#fff1d6'); else R(x, y, 1, 1, '#f39b8f'); R(x + 1, y - 2, 1, 1, '#5f9a5c'); }
  function sweater(x, y) { R(x - 1, y - 1, 9, 6, C().o); R(x, y, 7, 4, '#c9504c'); R(x, y, 7, 1, '#e46f6a'); R(x + 1, y + 2, 5, 1, '#fff6ea'); }
  function hangR(f, sl) { var sk = C().sk; R(f.ra, f.ay, 2, f.ah, C().o); R(f.ra + 1, f.ay, 1, f.ah - 1, !sl.bare && sl.longS ? sl.sh : sk[2]); if (!sl.bare && !sl.longS) R(f.ra + 1, f.ay, 1, 3, sl.sh); R(f.ra, f.hand, 2, 2, sk[2]); }
  var ARMS = {
    read: function (f, sl, who, t, o, g) { var m = mid(g), by = f.ay + 2, cv = BOOK, fl = t % 6, oo = C().o;
      limb(line8(f.la, f.ay, f.la, f.ay + 3).concat(line8(f.la + 1, f.ay + 4, m - 4, f.ay + 4)), sl, true);
      limb(line8(f.ra + 1, f.ay, f.ra + 1, f.ay + 3).concat(line8(f.ra, f.ay + 4, m + 4, f.ay + 4)), sl, false);
      R(m - 4, by - 1, 9, 7, oo); R(m - 3, by, 7, 5, cv[0]); R(m, by, 1, 5, cv[2]); R(m - 3, by + 4, 3, 1, cv[1]); R(m + 1, by + 4, 3, 1, cv[2]);
      R(m - 2, by + 1, 2, 1, '#e7bb4f'); R(m + 2, by + 1, 1, 1, '#e7bb4f'); R(m - 3, by - 1, 7, 1, '#fff6ea'); R(m - 3, by - 1, 1, 1, oo); R(m + 3, by - 1, 1, 1, oo);
      if (fl === 3) { R(m - 1, by - 3, 2, 2, oo); R(m - 1, by - 3, 1, 2, '#fff6ea'); } if (fl === 4) { R(m + 1, by - 3, 2, 2, oo); R(m + 2, by - 3, 1, 2, '#fff6ea'); }
      hand(m - 5, by + 1, true, who); hand(m + 4, by + 1, false, who);
      var sk = C().sk, E2 = who === 'sarah' ? [[6, 10], [11, 10]] : [[6, 10], [12, 10]]; E2.forEach(function (e, i) { R(e[0], e[1], 2, 1, sk[i ? 1 : 0]); });   // eyes lowered to the page
    },
    readBack: function (f, sl, who, t, o) { var k = t % 16;
      limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la, f.ay + 2], [f.la, f.ay + 3], [f.la + 1, f.ay + 4], [f.la + 2, f.ay + 5]], sl, true);
      if (k < 2 || k >= 14) reach(f.ra + 1, f.ay, f.ra + 4, f.ay - 3, sl, false, who);   // to the shelf, never above the head
      else limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 1, f.ay + 2], [f.ra + 1, f.ay + 3], [f.ra, f.ay + 4], [f.ra - 1, f.ay + 5]], sl, false);
    },
    paint: function (f, sl, who, t) { var d = (t >> 1) % 2;
      limb(line8(f.la, f.ay, f.la, f.ay + 6), sl, true); palette(f.la - 4, f.ay + 7); hand(f.la, f.ay + 7, true, who);
      limb(line8(f.ra + 1, f.ay, f.ra + 3, f.ay + 4).concat(line8(f.ra + 3, f.ay + 5, f.ra + 2, f.ay + 2 + d)), sl, false);
      hand(f.ra + 1, f.ay + 1 + d, false, who); R(f.ra, f.ay - 2 + d, 1, 3, '#8a5c40'); R(f.ra, f.ay - 3 + d, 1, 1, '#e46f8b');
    },
    paintBack: function (f, sl, who, t) { var d = (t >> 1) % 2, tx = f.ra + 5, ty = f.ay - 1;
      limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la, f.ay + 2], [f.la, f.ay + 3], [f.la + 1, f.ay + 4], [f.la + 2, f.ay + 5]], sl, true);
      reach(f.ra + 1, f.ay, tx + d, ty - d, sl, false, who); R(tx + d + 2, ty - d - 3, 1, 3, '#8a5c40'); R(tx + d + 3, ty - d - 4, 1, 1, '#e46f8b');
    },
    snackReach: function (f, sl, who) {
      limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la, f.ay + 2], [f.la, f.ay + 3], [f.la, f.ay + 4], [f.la, f.ay + 5], [f.la, f.ay + 6]], sl, true); hand(f.la, f.ay + 7, true, who);
      limb([[f.ra, f.ay], [f.ra + 1, f.ay], [f.ra + 2, f.ay + 1], [f.ra + 2, f.ay + 2], [f.ra + 1, f.ay + 3]], sl, false);   // elbow out, the hand inside the fridge
    },
    snackEat: function (f, sl, who, t, o) { var bite = (t % 4) < 2, st = o.stage || 0;
      if (bite) { limb(line8(f.la, f.ay, f.la, f.ay + 4).concat(line8(f.la + 1, f.ay + 4, f.la + 3, f.ay - 2)), sl, true); hand(f.la + 3, f.ay - 3, true, who); apple(f.la + 5, f.ay - 5, st); }
      else { limb(line8(f.la, f.ay, f.la, f.ay + 4).concat(line8(f.la + 1, f.ay + 5, f.la + 2, f.ay + 6)), sl, true); hand(f.la + 2, f.ay + 5, true, who); apple(f.la + 4, f.ay + 2, st); }
      hangR(f, sl);
    },
    gift: function (f, sl, who, t, o, g) { var k = t % 16, m = mid(g), row = f.ay + 8;
      if (k < 6) { reach(f.la, f.ay, m - 3, row, sl, true, who); reach(f.ra + 1, f.ay, m + 3, row, sl, false, who); }
      else { limb(line8(f.la, f.ay, f.la, f.ay + 3).concat(line8(f.la + 1, f.ay + 4, m - 4, f.ay + 3)), sl, true); limb(line8(f.ra + 1, f.ay, f.ra + 1, f.ay + 3).concat(line8(f.ra, f.ay + 4, m + 4, f.ay + 3)), sl, false);
        sweater(m - 3, f.ay + 1); hand(m - 5, f.ay + 2, true, who); hand(m + 4, f.ay + 2, false, who); }
    },
    giftBack: function (f, sl, who, t) { var k = t % 16;
      if (k < 6) { limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la, f.ay + 2], [f.la, f.ay + 3], [f.la + 1, f.ay + 4]], sl, true); limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 1, f.ay + 2], [f.ra + 1, f.ay + 3], [f.ra, f.ay + 4]], sl, false); }
      else { limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la, f.ay + 2], [f.la + 1, f.ay + 3], [f.la + 2, f.ay + 3]], sl, true); limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 1, f.ay + 2], [f.ra, f.ay + 3], [f.ra - 1, f.ay + 3]], sl, false); R(f.la - 1, f.ay + 1, 1, 3, '#c9504c'); R(f.ra + 2, f.ay + 1, 1, 3, '#c9504c'); }
    }
  };
  // ---------- batch 3 (action-poses-v3): the cats' bowl, the litter, Keegan at the stove ----------
  function kibbleBag(x, y) { var o = C().o; R(x - 1, y - 1, 8, 9, o); R(x, y, 6, 7, '#d9b48c'); R(x, y, 6, 1, '#e8c9a2'); R(x + 1, y + 2, 4, 3, '#fff6ea'); R(x + 2, y + 3, 1, 1, o); R(x + 3, y + 3, 1, 1, o); R(x + 6, y + 5, 2, 2, o); R(x + 6, y + 5, 1, 1, '#b07a48'); }
  function scoopTool(x, y, full) { var o = C().o; R(x - 1, y - 6, 3, 6, o); R(x, y - 5, 1, 5, '#e46f8b'); R(x - 2, y - 1, 5, 3, o); R(x - 1, y, 3, 1, '#f9b3c4'); if (full) R(x, y - 1, 1, 1, '#a89480'); }
  function smallBag(x, y) { R(x - 1, y - 1, 5, 6, C().o); R(x, y, 3, 4, '#f6ead0'); R(x, y, 3, 1, '#fff'); }
  var CIRCLE = [[0, 0], [1, 0], [1, 1], [0, 1]];
  // tx, ty: where the bowl or the clumps are on the pose canvas (agents.js); without them, just in front of her knees
  function target(f, o) { return [isFinite(o.tx) ? o.tx : f.ra + 3, isFinite(o.ty) ? o.ty : f.ay + 10 + K]; }
  ARMS.bowl = function (f, sl, who, t, o) { var q = target(f, o), tx = q[0], ty = q[1] - K;
    reach(f.la, f.ay, tx - 1, ty + 3, sl, true, who, true); reach(f.ra + 1, f.ay, tx + 6, ty + 3, sl, false, who, true);
    kibbleBag(tx, ty); hand(tx - 2, ty + 2, true, who); hand(tx + 6, ty + 3, false, who);
    for (var i = 0; i < 6; i += 2) R(tx + 7 + ((i + t) % 2), ty + 7 + i + (t % 2), 1, 1, i % 4 ? '#b07a48' : '#d9a066');   // the kibble falling
  };
  ARMS.bowlBack = function (f, sl) {
    limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la - 1, f.ay + 2], [f.la - 1, f.ay + 3], [f.la, f.ay + 4]], sl, true);
    limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 2, f.ay + 2], [f.ra + 2, f.ay + 3], [f.ra + 1, f.ay + 4]], sl, false);
    R(f.ra + 2, f.ay + 4, 3, 4, C().o); R(f.ra + 2, f.ay + 4, 2, 3, '#d9b48c');
  };
  ARMS.litter = function (f, sl, who, t, o) { var q = target(f, o), lift = t % 4 >= 2, tx = q[0], sy = q[1] - K - (lift ? 4 : 0);
    reach(f.ra + 1, f.ay, tx, sy - 2, sl, false, who); scoopTool(tx + 1, sy + 1, lift);
    limb(line8(f.la, f.ay, f.la - 1, f.ay + 5), sl, true); hand(f.la - 2, f.ay + 5, true, who); smallBag(f.la - 3, f.ay + 7);
  };
  ARMS.litterBack = function (f, sl, who, t) { var lift = t % 4 >= 2;
    limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la - 1, f.ay + 2], [f.la - 2, f.ay + 3], [f.la - 2, f.ay + 4]], sl, true); smallBag(f.la - 4, f.ay + 5);
    limb([[f.ra, f.ay], [f.ra + 1, f.ay + 1], [f.ra + 2, f.ay + 2 - (lift ? 1 : 0)], [f.ra + 2, f.ay + 3 - (lift ? 2 : 0)]], sl, false);
  };
  ARMS.stirBack = function (f, sl, who, t) { var d = CIRCLE[t % 4], tx = f.ra + 4, ty = f.ay + 2;
    reach(f.ra + 1, f.ay, tx + d[0], ty + d[1], sl, false, who, true);
    limb([[f.la + 1, f.ay], [f.la, f.ay + 1], [f.la - 1, f.ay + 2], [f.la - 1, f.ay + 3], [f.la, f.ay + 4], [f.la + 1, f.ay + 5]], sl, true);
  };
  ARMS.stir = function (f, sl, who, t) { var d = CIRCLE[t % 4], tx = f.ra + 4, ty = f.ay + 4;
    reach(f.ra + 1, f.ay, tx + d[0], ty + d[1], sl, false, who); R(tx + d[0] - 1, ty + d[1] - 4, 1, 4, '#c49a6c');   // the wooden spoon
    hang(f, sl, 0);
  };
  SS.POSE_ARMS = Object.keys(ARMS);
  // the far one's hands on the near one's back, drawn over the near one (the mockup's pair): sprite origin ox, oy on screen
  SS.hugHands = function (c, who, look, ox, oy, dx, flip, cxs) {
    if (SS.artPairOn && SS.artPairOn()) return;   // the pair picture has their arms in it (pixart.js)
    if (!look || !look.k) return;
    var sl = SS.SPR.sleeve(look), row = who === 'sarah' ? 26 : 28, a = who === 'sarah' ? 4 : 5, b = who === 'sarah' ? 16 : 14, mid = dx + (who === 'sarah' ? 10 : 9);
    c.save(); if (flip) { c.translate(cxs * 2, 0); c.scale(-1, 1); }
    at(c, ox, oy);
    limb(line8(dx + a, row, mid - 2, row), sl, true); limb(line8(dx + b, row + 1, mid + 2, row + 1), sl, false);
    hand(mid - 3, row - 1, true, who); hand(mid + 1, row, false, who);
    c.restore();
  };
  // a small heart, rising (hug: one; kiss: two)
  SS.poseHeart = function (c, x, y, s, a) {
    var H = ['.oo.oo.', 'orroRro', 'orrrrro', '.orrro.', '..oro..', '...o...'], col = { o: '#3b2430', r: '#e46f8b', R: '#ffd0dc' };
    c.save(); c.globalAlpha = a == null ? 1 : a; H.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') { c.fillStyle = col[r[i]]; c.fillRect(Math.round(x - 3 * s + i * s), Math.round(y - 7 * s + j * s), s, s); } }); c.restore();
  };
  // purr lines by a petted cat (the game has no sound)
  SS.purr = function (c, x, y, t) { if (t % 2) { c.fillStyle = '#fff1e2'; [[0, 0], [1, -1], [2, 0], [0, 3], [1, 2], [2, 3]].forEach(function (q) { c.fillRect(Math.round(x + q[0]), Math.round(y + q[1]), 1, 1); }); } };

  // ---------- the table sit, eating (the mockup's eatFront and eatBack) ----------
  SS.poseSit = function (who, mode, look, o) {
    if (!o || !/^(eat|type|game)$/.test(o.kind) || !look || !look.k || (who !== 'sarah' && who !== 'keegan')) return null;
    var k = key(who, look, o) + mode; if (CACHE[k]) return CACHE[k];
    var S = SS.SPR, f = F(who), sl = S.sleeve(look), sk = C().sk;
    if (o.kind === 'type' || o.kind === 'game') { // Keegan's idle life (action-poses-v3): typing at the desk, gaming on the sofa
      var t = o.t || 0;
      if (mode === 'back') { var bb = S.backSit(who, look), cb = cvs(bb.width, bb.height), cc = cb.getContext('2d'); cc.drawImage(bb, 0, 0); at(cc, 3, 2);
        if (o.kind === 'type') { var a1 = t % 2; R(f.la - 1, f.ay + 5 - a1, 3, 1, sl.lit); R(f.ra + 1, f.ay + 4 + a1, 3, 1, sl.sh); }   // forearms tapping, out of step
        return keep(k, cb); }
      var fs0 = S.frontSit(who, look, o.kind === 'game' ? 'none' : null), cf = cvs(fs0.width, fs0.height), c3 = cf.getContext('2d'); c3.drawImage(fs0, 0, 0); at(c3, 1, 2);
      if (o.kind === 'game') { var g0 = S.GEO[who], m0 = mid(g0), y0 = f.ly - 3;
        limb(line8(f.la, f.ay, f.la, y0 - 1).concat(line8(f.la + 1, y0, m0 - 4, y0)), sl, true); limb(line8(f.ra + 1, f.ay, f.ra + 1, y0 - 1).concat(line8(f.ra, y0, m0 + 4, y0)), sl, false);
        var oc = C().o; R(m0 - 4, y0 - 2, 9, 5, oc); R(m0 - 3, y0 - 1, 7, 3, '#5a5056'); R(m0 - 2, y0, 1, 1, t % 2 ? '#e46f8b' : '#3b3236'); R(m0 + 2, y0, 1, 1, t % 2 ? '#3b3236' : '#7fa7a0');
        hand(m0 - 5, y0 - 1, true, who); hand(m0 + 4, y0 - 1, false, who); }
      R(5, 9, 11, 1, t % 3 ? 'rgba(143,208,255,.35)' : 'rgba(255,214,140,.3)');   // the screen's light on his face
      var e = t % 6 < 3 ? 0 : 1; R(6 + e, 11, 1, 1, '#fff'); R(12 + e, 11, 1, 1, '#fff');
      return keep(k, cf);
    }
    if (mode === 'back') { // from behind: the fork elbow lifts on each bite, and the head dips a pixel
      var bs = S.backSit(who, look), cv = cvs(bs.width, bs.height), c = cv.getContext('2d');
      c.drawImage(bs, 0, o.bite ? 1 : 0, bs.width, bs.height - 1, 0, o.bite ? 1 : 0, bs.width, bs.height - 1);
      if (o.bite) { c.drawImage(bs, 0, 0, bs.width, 18, 0, 1, bs.width, 18); at(c, 3, 2); limb([[f.la + 1, f.ay], [f.la, f.ay], [f.la - 1, f.ay], [f.la - 2, f.ay + 1], [f.la - 2, f.ay + 2]], sl, true); }
      return keep(k, cv);
    }
    var fs = S.frontSit(who, look, 'none'), cv2 = cvs(fs.width, fs.height), c2 = cv2.getContext('2d');
    c2.drawImage(fs, 0, 0); at(c2, 1, 2);
    var up = who === 'sarah' ? 0 : 1;
    if (o.bite) { reach(f.la, f.ay + 1, f.la, f.ay + 5, sl, true, who, true); limb(line8(f.la + 1, f.ay + 5, f.la + 3, f.ay - 2 + up), sl, true); hand(f.la + 3, f.ay - 4 + up, true, who); R(f.la + 5, f.ay - 6 + up, 1, 2, '#9d969a'); R(f.la + 5, f.ay - 7 + up, 1, 1, '#f3d38a'); }
    else { reach(f.la, f.ay + 1, f.la + 3, f.ay + 8, sl, true, who); R(f.la + 5, f.ay + 6, 1, 2, '#9d969a'); }
    R(f.ra, f.ay, 2, f.ah - 2, C().o); R(f.ra + 1, f.ay, 1, f.ah - 2, !sl.bare && sl.longS ? sl.sh : sk[2]); if (!sl.bare && !sl.longS) R(f.ra + 1, f.ay, 1, 3, sl.sh);
    if (o.chew) { if (who === 'sarah') { R(8, 14, 3, 1, sk[1]); R(9, 14, 1, 1, '#c8707c'); } else { R(8, 15, 4, 1, '#6b4632'); R(9, 15, 2, 1, '#b86a62'); } }
    return keep(k, cv2);
  };
  SS.POSE_KNEEL = K; SS.POSE_MX = MX;
})();
