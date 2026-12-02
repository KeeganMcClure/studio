// Sarah's Sim action poses (bible, Homes and people, Action poses; mockups/action-poses-v1, approved Dec 2, 2026).
// A Life action shows on the body, not only in a bubble. The people are the map sprites as sprites.js draws them, in whatever
// Style outfit they wear (spec 002, part F), with only what the action needs redrawn: arms that reach (1 px of sleeve or skin
// inside a dark outline, the sleeve color all the way down for long sleeves, hoodies and coats, 3 px for a tee, none for bare
// arms), hands (2 x 2 skin), a kneel (one knee down, 4 px lower than standing), closed or happy eyes, a stronger blush, a head
// that leans, and a foot that pops up behind for the kiss. Never taller: every pose stays inside the standing size.
// Each pose has a front and a back drawing; the other two views are those flipped, like walking. Beats are the game's 4 a second.
(function () {
  var KNEEL = 4, OX0 = 16, OY0 = 12, PW = 60, PH = 62;
  var C, GEO;
  function kit() { if (!C) { C = SS.SPR.C; GEO = SS.SPR.GEO; } }
  var ctx, X, Y;
  function at(c, x, y) { ctx = c; X = x; Y = y; }
  function R(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(X + x, Y + y, w, h); }
  function CLR(x, y, w, h) { ctx.clearRect(X + x, Y + y, w, h); }
  function cv(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function line8(x0, y0, x1, y1) { x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1); var p = [], dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx + dy; for (;;) { p.push([x0, y0]); if (x0 === x1 && y0 === y1) break; var e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; } } return p; }

  // the frame each person is drawn in, in their sprite's own pixels (sprites.js GEO), named as the mockup names them
  function frame(who) {
    var g = GEO[who];
    return { tx: g.tx, ty: g.ty, tw: g.tw, th: g.th, la: g.aL, ra: g.aR, ay: g.aY, ah: g.aH, hand: g.hY, lx: g.lX, ly: g.lY, lw: g.lW, fy: g.fY, fl: g.fX[0], fr: g.fX[1], fw: g.fW, fh: 4,
      cx: who === 'sarah' ? 9 : 10, foot: who === 'sarah' ? 36 : 40, H: who === 'sarah' ? 40 : 44 };
  }
  // what the arms and legs are painted in
  function sleeve(D) { var a = SS.SPR.armInfo(D); return { lit: a.lit, sh: a.sh, n: a.bare ? 0 : a.longS ? 99 : 3, longS: a.longS }; }
  function pantsOf(D) { return D.dressPants ? D.dress : !D.dress && D.bottom && D.bottom.kind !== 'skirt' && D.bottom.kind !== 'shorts' ? D.bottom.r : null; }
  // an arm along a path of pixels, shoulder first
  function limb(pts, so, lit) {
    pts.forEach(function (p) { R(p[0] - 1, p[1] - 1, 3, 3, C.o); });
    pts.forEach(function (p, i) { R(p[0], p[1], 1, 1, i < so.n ? (lit ? so.lit : so.sh) : C.sk[lit ? 1 : 2]); });
  }
  function hand(x, y, lit, who) { R(x - 1, y - 1, 4, 4, C.o); R(x, y, 2, 2, C.sk[lit ? 1 : 2]); R(x, y, 1, 1, lit ? C.sk[0] : C.sk[1]); if (who === 'sarah' && lit) R(x, y + 1, 1, 1, C.nail); }
  function reach(x0, y0, x1, y1, so, lit, who, noHand) { limb(line8(x0, y0, x1, y1), so, lit); if (!noHand) hand(x1 + (x1 >= x0 ? 0 : -1), y1 - 1, lit, who); }
  // one arm hanging as standing (len rows), as sprites.js draws it
  function armDown(F, so, side, len, who) {
    var x = side ? F.ra : F.la, col = side ? 1 : 0; len = len || F.ah;
    R(x, F.ay, 2, len, C.o);
    for (var i = 0; i < len - 1; i++) R(x + col, F.ay + i, 1, 1, i < so.n ? (side ? so.sh : so.lit) : C.sk[side ? 2 : 1]);
    R(x, F.ay + len - 2, 2, 2, C.sk[side ? 2 : 1]);
    if (len === F.ah && who === 'sarah' && !side) R(x, F.ay + len - 1, 1, 1, C.nail);
  }
  function eyes(who, mode, blush) {
    var E2 = who === 'sarah' ? [[6, 10], [11, 10]] : [[6, 10], [12, 10]];
    if (mode === 'closed') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, C.sk[i ? 1 : 0]); R(e[0], e[1] + 1, 2, 1, C.o); });
    if (mode === 'happy') E2.forEach(function (e, i) { R(e[0], e[1], 2, 2, C.sk[i ? 1 : 0]); R(e[0], e[1] + 1, 1, 1, C.o); R(e[0] + 1, e[1], 1, 1, C.o); });
    if (mode === 'down') E2.forEach(function (e, i) { R(e[0], e[1], 2, 1, C.sk[i ? 1 : 0]); });
    if (blush) { if (who === 'sarah') { R(4, 13, 2, 1, C.blush); R(13, 13, 2, 1, C.blush); } else { R(4, 11, 2, 1, C.blush); R(14, 11, 2, 1, C.blush); } }
  }
  // a shoe (or a bare foot) at x, y; k: 0 the lit one, 1 the shaded one
  function foot(F, D, x, y, k) {
    var Sh = D.shoes;
    if (!Sh) { R(x, y + 1, F.fw, 3, C.o); R(x + 1, y + 1, F.fw - 2, 2, C.sk[1 + k]); return; }
    var r = Sh.r; R(x, y, F.fw, 4, C.o);
    if (Sh.kind === 'boots') R(x + 1, y, F.fw - 2, 3, r[1 + k]);
    else { R(x + 1, y, F.fw - 2, 2, r[1 + k]); if (r[1] !== '#f3efe8') R(x + 1, y + 2, F.fw - 2, 1, '#f3efe8'); }
    R(x + (k ? 0 : 1), y + 3, F.fw - 1, 1, r[3]);
  }
  // the kneel: one knee down on the floor (the left), one knee up with the foot flat (the right). Knees take the bottoms;
  // a skirt or a dress drapes over them (drawn after, with the body), shorts cover the tops of the thighs.
  function kneelLegs(F, D, back) {
    var h = F.ly + KNEEL, B = F.fy + F.fh - 1, m = F.lx + Math.floor(F.lw / 2), P = pantsOf(D);
    var L = P ? P : [C.sk[0], C.sk[1], C.sk[2], C.sk[3]];
    R(F.lx, h, m - F.lx, B - h + 1, C.o); R(F.lx - 1, B - 2, m - F.lx + 1, 3, C.o);
    R(F.lx + 1, h, m - F.lx - 2, B - h - 1, L[1]); R(F.lx, B - 2, m - F.lx - 1, 2, L[1]); R(F.lx, B - 2, m - F.lx - 1, 1, L[0]);
    if (back) { var s = D.shoes; R(F.lx - 1, B - 2, m - F.lx + 1, 3, C.o); R(F.lx, B - 1, m - F.lx - 1, 1, s ? s.r[3] : C.sk[3]); R(F.lx, B - 2, m - F.lx - 1, 1, s ? s.r[2] : C.sk[2]); }   // from behind, the sole of the kneeling foot
    var rx = m + 1, rw = F.lx + F.lw - rx;
    R(rx - 1, h - 1, rw + 1, B - h + 2, C.o);
    R(rx, h - 1, rw - 1, B - h - 2, L[2]); if (!back) { R(rx, h - 1, rw - 1, 1, L[0]); R(rx + 1, h, rw - 3, 1, L[1]); }
    foot(F, D, F.fr, B - F.fh + 1, 1);
  }
  // the kiss: the far foot pops up behind, 3 px, so the leg looks bent at the knee. It only rises off the floor.
  function popFoot(F, D, back) {
    var m = F.lx + Math.floor(F.lw / 2);
    CLR(m + 1, F.fy - 1, F.lx + F.lw - m, F.fh + 1); CLR(F.fr, F.fy, F.fw, F.fh);
    var y = F.fy - 3; foot(F, D, F.fr, y, 1);
    if (back) { var s = D.shoes; R(F.fr + 1, y + F.fh - 2, F.fw - 2, 1, s ? s.r[3] : C.sk[3]); R(F.fr, y + F.fh - 1, F.fw, 1, C.o); }
  }

  // A person in a pose, drawn into their own canvas. pose: {up, hx, hy, eyes, blush, legs: 'stand' 'kneel' 'pop', arms: 'down' |
  // function(F, so, who) in the body's pixels, after: function(F, so, who) in the head's pixels}. Returns the canvas and where
  // their feet are in it (fx, fy) and where the top of their head is (top).
  var CACHE = {}, CN = 0;
  function figure(who, D, back, pose, key) {
    kit();
    var k0 = key ? who + (back ? 'B' : 'F') + D.k + '|' + key : null; if (k0 && CACHE[k0]) return CACHE[k0];
    if (++CN > 400) { CACHE = {}; CN = 0; }
    var F = frame(who), k = cv(PW, PH), c = k.getContext('2d'), up = pose.up || 0, hx = pose.hx || 0, hy = pose.hy || 0;
    var b = SS.SPR.base(who, back, D, 'none'), so = sleeve(D), legs = pose.legs || 'stand';
    var bx = OX0 - 1, by = OY0 - 2, headEnd = F.ty + 2;
    // what of the body rides with it when she kneels: the clothes over the hips (a skirt, a dress, shorts, a long coat)
    var drape = D.coat && !D.coatHip || (D.dress && !D.dressPants) || (D.bottom && (D.bottom.kind === 'skirt' || D.bottom.kind === 'shorts')) || (!D.dress && !D.bottom);
    var cut = Math.min(b.height, (legs === 'kneel' ? (drape ? F.ly + 5 : D.coat ? F.ly + 2 : F.ly) : F.H) + 2);
    at(c, OX0, OY0);
    if (legs === 'kneel') kneelLegs(F, D, back);
    c.drawImage(b, 0, headEnd, b.width, cut - headEnd, bx, by + headEnd + up, b.width, cut - headEnd);   // the body
    if (legs === 'pop') popFoot(F, D, back);
    c.drawImage(b, 0, 0, b.width, headEnd, bx + hx, by + hy + up, b.width, headEnd);                   // the head
    at(c, OX0 + hx, OY0 + hy + up); if (!back) eyes(who, pose.eyes, pose.blush);
    at(c, OX0, OY0 + up);
    var am = pose.arms || 'down';
    if (am === 'down') { armDown(F, so, 0, 0, who); armDown(F, so, 1, 0, who); } else am(F, so, who);
    if (pose.after) { at(c, OX0 + hx, OY0 + hy + up); pose.after(F, so, who); }
    var out = { cv: k, fx: OX0 + F.cx, fy: OY0 + F.foot, top: OY0 + up + Math.min(0, hy) + 2, so: so, F: F, ox: OX0, oy: OY0 + up };
    if (k0) CACHE[k0] = out;
    return out;
  }
  // draw a figure with its feet at (px, py), flipped or not; returns where its sprite origin landed (for overlays)
  function place(c, f, px, py, flip) {
    var x = Math.round(px - (flip ? PW - f.fx : f.fx)), y = Math.round(py - f.fy);
    if (flip) { c.save(); c.translate(x + PW, y); c.scale(-1, 1); c.drawImage(f.cv, 0, 0); c.restore(); } else c.drawImage(f.cv, x, y);
    return [x, y];
  }
  function bar(c, cx, headTop, k) {
    var w = 18; c.fillStyle = '#3b2430'; c.fillRect(Math.round(cx - w / 2 - 1), Math.round(headTop - 6), w + 2, 4);
    c.fillStyle = '#e8dccd'; c.fillRect(Math.round(cx - w / 2), Math.round(headTop - 5), w, 2);
    c.fillStyle = '#e46f8b'; c.fillRect(Math.round(cx - w / 2), Math.round(headTop - 5), Math.round(w * Math.min(1, k)), 2);
  }
  function heart(c, x, y, a) {
    var H = ['.oo.oo.', 'ohhohho', 'ohwhhho', 'ohhhhho', '.ohhho.', '..oho..', '...o...'], col = { o: '#3b2430', h: '#e46f8b', w: '#f9b3c4' };
    c.globalAlpha = a == null ? 1 : a;
    H.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.') { c.fillStyle = col[r[i]]; c.fillRect(Math.round(x - 3 + i), Math.round(y - 7 + j), 1, 1); } });
    c.globalAlpha = 1;
  }
  SS.poseHeart = heart;
  function purr(c, x, y, t) { if (t % 2) { c.fillStyle = '#fff1e2'; [[0, 0], [1, -1], [2, 0], [0, 3], [1, 2], [2, 3]].forEach(function (q) { c.fillRect(Math.round(x + q[0]), Math.round(y + q[1]), 1, 1); }); } }

  // ---------- HUG and KISS: one picture of the pair (action-poses-v1) ----------
  // The far one faces you and the near one's back is to you, a step closer down the floor. Their heads touch; the far one's
  // forearms come across the near one's back, hands meeting in the middle. The kiss is the hug closer: they lean in 2 px
  // (1 beat each), hold 6 beats while a heart pops and her foot kicks up behind her, then lean back out. Eyes shut, and a
  // stronger blush on whoever faces you. Tasteful, nothing more (bible, Romance).
  var PAIR = {   // per far person: how far the near one stands, and the row the forearms cross at (the far one's pixels)
    sarah: { dx: 11, kdx: 9, dy: 5, row: 26, from: 3, mid: 10, lit: [4, 16] },
    keegan: { dx: 12, kdx: 10, dy: 6, row: 28, from: 4, mid: 9, lit: [5, 14] }
  };
  function elbowsOut(F, so) {
    limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la - 1, F.ay + 4], [F.la, F.ay + 5], [F.la + 1, F.ay + 6]], so, true);
    limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 2, F.ay + 4], [F.ra + 1, F.ay + 5], [F.ra, F.ay + 5 + 1]], so, false);
  }
  function farArms(toX, row) { return function (F, so) { limb(line8(F.la, F.ay, F.la, row - 1), so, true); limb(line8(F.la + 1, row, toX, row), so, true); }; }
  // far: 'sarah' or 'keegan' (who faces you); x, y: where the far one stands; flip: the near one to the left on screen.
  // beat: the game's beat since the action began. Returns the pair's top and center, for the bar and the hearts.
  SS.drawPair = function (c, far, x, y, flip, kiss, beat, Dfar, Dnear) {
    kit();
    var near = far === 'sarah' ? 'keegan' : 'sarah', P = PAIR[far];
    var ph = kiss ? beat % 12 : 0, lean = kiss ? (ph < 2 ? ph : ph < 9 ? 2 : Math.max(0, 11 - ph)) : 0, pop = kiss && ph >= 3 && ph <= 8, sway = kiss ? 0 : (beat >> 1) % 2;
    var dx = (kiss ? P.kdx : P.dx) - lean, dy = P.dy, row = P.row;
    var ff = figure(far, Dfar, false, { eyes: 'closed', blush: kiss, hx: far === 'sarah' ? -1 - (kiss ? 0 : sway) : (kiss ? (lean ? 1 : 0) : sway), hy: far === 'keegan' && kiss && lean ? 1 : 0, legs: pop && far === 'sarah' ? 'pop' : 'stand', arms: farArms(dx + P.from, row) }, 'far' + dx + (kiss ? 'k' : '') + sway + lean + (pop ? 'p' : ''));
    var fn = figure(near, Dnear, true, { hx: kiss ? -lean : 0, hy: near === 'keegan' && kiss && lean ? 1 : 0, legs: pop && near === 'sarah' ? 'pop' : 'stand', arms: elbowsOut }, 'near' + lean + (pop ? 'p' : ''));
    // the whole picture in one canvas, then flipped as one
    var pc = cv(PW + 24, PH + 8), q = pc.getContext('2d'), fx = 4 + ff.fx, fy = ff.fy;
    var o0 = place(q, ff, fx, fy), o1 = place(q, fn, fx + dx, fy + dy);
    at(q, o0[0] + OX0, o0[1] + OY0); var so = ff.so, m = dx + P.mid;
    limb(line8(dx + P.lit[0], row, m - 2, row), so, true); limb(line8(dx + P.lit[1], row + 1, m + 2, row + 1), so, false);
    hand(m - 3, row - 1, true, far); hand(m + 1, row, false, far);
    var ax = Math.round(x - (flip ? pc.width - fx : fx)), ay = Math.round(y - fy);
    if (flip) { c.save(); c.translate(ax + pc.width, ay); c.scale(-1, 1); c.drawImage(pc, 0, 0); c.restore(); } else c.drawImage(pc, ax, ay);
    var top = ay + Math.min(o0[1] + ff.top - 0, o1[1] + fn.top), cx = x + (flip ? -1 : 1) * dx / 2;
    return { top: top, cx: Math.round(cx), dx: dx, dy: dy };
  };
  // the hearts over the pair: one small heart rising for the hug; for the kiss, one that pops and a second after it
  SS.pairHearts = function (c, x, top, beat, kiss) {
    var k = beat % 12;
    if (kiss) { if (k >= 3 && k <= 10) heart(c, x, top - 2 - (k - 3), k > 8 ? .5 : 1); if (k >= 5 && k <= 10) heart(c, x + 7, top + 2 - (k - 5), .7); }
    else { var r = beat % 8; heart(c, x + 2, top - r, r > 5 ? .45 : 1); }
  };

  // ---------- PET and TREAT a cat: the kneel (action-poses-v1) ----------
  // She kneels, one knee down, 4 px lower than standing, with the cat beside her on the side she faces. Pet: her hand strokes
  // from the top of the head down the neck, 2 beats each; the cat shuts its eyes, leans 1 px into the hand and shows purr lines
  // (the game has no sound). Treat: her hand lower with a fish treat; the cat leans in, the treat's gone, a lick, happy eyes.
  var CAT_DX = 17;
  SS.drawCatPose = function (c, who, D, catWho, x, y, back, flip, beat, treat) {
    kit();
    var stroke = (beat % 4) >= 2, tk = beat % 8, F = frame(who), catTop = catWho === 'ralph' ? 22 : 20;
    var cdx = CAT_DX, cdy = back ? -3 : 2, cx = x + (flip ? -cdx : cdx), cy = y + cdy;
    var happy = treat ? tk >= 4 : stroke, lean = treat ? (tk >= 2 && tk < 6 ? 1 : 0) : (stroke ? 1 : 0);
    // the hand's target in her own pixels (unflipped: the cat to her right)
    var floorRow = F.foot, tx, ty;
    if (!treat) { tx = F.cx + cdx - 5 + (stroke ? 2 : 0); ty = floorRow + cdy - KNEEL - catTop + 2 + (stroke ? 1 : 0); }
    else { tx = F.cx + cdx - 6; ty = floorRow + cdy - KNEEL - catTop + 10; }
    var showTreat = treat && tk < 2;
    var f = figure(who, D, back, { up: KNEEL, legs: 'kneel', eyes: back ? null : 'happy', arms: function (F2, so, w) {
      reach(F2.ra + 1, F2.ay + 1, tx, ty, so, false, w);
      if (showTreat) { R(tx + 2, ty - 1, 3, 2, C.o); R(tx + 2, ty - 1, 2, 1, '#d9a066'); R(tx + 4, ty - 1, 1, 1, '#b07a48'); }
      armDown(F2, so, 0, F2.ah - 2, w);   // the other hand rests on her knee
    } }, (treat ? 't' : 'p') + catWho + (stroke ? 1 : 0) + (showTreat ? 's' : ''));
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    SS.catPose(c, catWho, cx, cy, { happy: happy, lean: lean, lick: treat && tk >= 4 && tk < 6, flip: !flip });
    if (!treat && stroke) purr(c, cx + (flip ? -12 : 9), cy - catTop + 6, beat);
    place(c, f, x, y, flip);
    return { top: Math.round(y - f.fy + f.top) };
  };

  // ---------- EAT at the table: the table sit from sit-v1 (action-poses-v1) ----------
  // From the front (at the far side, facing you): the fork hand goes plate to mouth, 2 beats each, and a chew between bites.
  // From behind (at the near side): the fork elbow lifts on each bite and the head dips 1 px. Draws over the sitting person:
  // o: what SS.person was given; returns the head top.
  SS.drawEat = function (c, who, x, y, o, beat) {
    kit();
    var bite = (beat % 4) < 2, chew = beat % 4 >= 2, F = frame(who), b = SS.SIT_BODY[who], D = o.look, floorY = y + (o.seatH || 0);
    if (!D || !D.k) return SS.person(c, who, x, y, o);   // undressed people keep the plain sit
    var back = o.sit === 'back', so = sleeve(D), flip = !!o.flip;
    if (back) { // the sit from behind, with the fork elbow lifting and the head dipping
      var img = SS.sitImg(who, 'back', D), k = cv(img.width, img.height + 1), q = k.getContext('2d');
      q.drawImage(img, 0, 0, img.width, F.ty + 2, 0, bite ? 1 : 0, img.width, F.ty + 2);
      q.drawImage(img, 0, F.ty + 2, img.width, img.height - F.ty - 2, 0, F.ty + 2, img.width, img.height - F.ty - 2);
      if (bite) { at(q, 3, 2); var ex = F.tx - 2, ey = F.ty - 1 + 2; CLR(ex - 1, ey, 3, 8); limb([[F.la + 1, F.ay], [F.la, F.ay], [F.la - 1, F.ay], [F.la - 2, F.ay + 1], [F.la - 2, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 3]], so, true); }
      var sdy = Math.round(floorY + 2 - b.H), sdx = Math.round(x - img.width / 2);
      if (flip) { c.save(); c.translate(sdx + k.width, sdy); c.scale(-1, 1); c.drawImage(k, 0, 0); c.restore(); } else c.drawImage(k, sdx, sdy);
      return sdy + 2;
    }
    var key = 'eat' + who + D.k + (bite ? 1 : 0) + (chew ? 1 : 0), img2 = CACHE[key];
    if (!img2) {
      var st = SS.sitImg(who, 'front', D, 'none'); img2 = cv(st.width, st.height); var q2 = img2.getContext('2d'); q2.drawImage(st, 0, 0);
      at(q2, 1, 2); var dy0 = who === 'sarah' ? 0 : 1;
      if (bite) { reach(F.la, F.ay + 1, F.la, F.ay + 5, so, true, who, true); limb(line8(F.la + 1, F.ay + 5, F.la + 3, F.ay - 2 + dy0), so, true); hand(F.la + 3, F.ay - 4 + dy0, true, who); R(F.la + 5, F.ay - 6 + dy0, 1, 2, '#9d969a'); R(F.la + 5, F.ay - 7 + dy0, 1, 1, '#f3d38a'); }
      else { reach(F.la, F.ay + 1, F.la + 3, F.ay + 8, so, true, who); R(F.la + 5, F.ay + 6, 1, 2, '#9d969a'); }
      armDown(F, so, 1, F.ah - 2, who);
      if (chew) { if (who === 'sarah') { R(8, 14, 3, 1, C.sk[1]); R(9, 14, 1, 1, C.lip); } else { R(8, 15, 4, 1, C.beard[1]); R(9, 15, 2, 1, '#b86a62'); } }
      CACHE[key] = img2;
    }
    var sdy2 = Math.round(floorY + 2 - b.H), sdx2 = Math.round(x - img2.width / 2);
    if (flip) { c.save(); c.translate(sdx2 + img2.width, sdy2); c.scale(-1, 1); c.drawImage(img2, 0, 0); c.restore(); } else c.drawImage(img2, sdx2, sdy2);
    return sdy2 + 2;
  };
  // the plate on the table: full, half, then crumbs as the meal goes (the meal piece reads p.stage)
  SS.eatStage = function (k) { return k < 1 / 3 ? 0 : k < 2 / 3 ? 1 : 2; };

  // ---------- batch 2 (mockups/action-poses-v2): read, paint and seasonal craft, snack, open a gift ----------
  function mid(F) { return F.tx + Math.floor(F.tw / 2); }
  // READ. front: both hands hold the open book at the chest, eyes lowered, a page turning every 6 beats.
  // back: facing the shelf, head bowed; reaching to the shelf (never above the shoulder) when she takes it and puts it back.
  var BOOK = ['#7fa7a0', '#5f8a83', '#466b65'];
  function readFront(beat, cover) {
    return function (F, so, who) {
      var m = mid(F), by = F.ay + 2, cv0 = cover || BOOK, flick = beat % 6;
      limb(line8(F.la, F.ay, F.la, F.ay + 3).concat(line8(F.la + 1, F.ay + 4, m - 4, F.ay + 4)), so, true);
      limb(line8(F.ra + 1, F.ay, F.ra + 1, F.ay + 3).concat(line8(F.ra, F.ay + 4, m + 4, F.ay + 4)), so, false);
      R(m - 4, by - 1, 9, 7, C.o); R(m - 3, by, 7, 5, cv0[0]); R(m, by, 1, 5, cv0[2]); R(m - 3, by + 4, 3, 1, cv0[1]); R(m + 1, by + 4, 3, 1, cv0[2]);
      R(m - 2, by + 1, 2, 1, '#e7bb4f'); R(m + 2, by + 1, 1, 1, '#e7bb4f');
      R(m - 3, by - 1, 7, 1, '#fff6ea'); R(m - 3, by - 1, 1, 1, C.o); R(m + 3, by - 1, 1, 1, C.o);
      if (flick === 3) { R(m - 1, by - 3, 2, 2, C.o); R(m - 1, by - 3, 1, 2, '#fff6ea'); }
      if (flick === 4) { R(m + 1, by - 3, 2, 2, C.o); R(m + 2, by - 3, 1, 2, '#fff6ea'); }
      hand(m - 5, by + 1, true, who); hand(m + 4, by + 1, false, who);
    };
  }
  function readBack(reaching) {
    return function (F, so, who) {
      limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4], [F.la + 2, F.ay + 5]], so, true);
      if (reaching) reach(F.ra + 1, F.ay, F.ra + 4, F.ay - 3, so, false, who);
      else limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra + 1, F.ay + 3], [F.ra, F.ay + 4], [F.ra - 1, F.ay + 5]], so, false);
    };
  }
  // PAINT and SEASONAL CRAFT. front: behind the easel (its canvas covers her middle), the brush hand dabbing at the canvas
  // edge every 2 beats, the palette in the other hand. back: facing the easel, the brush arm up to the canvas.
  function palette(x, y) { R(x - 1, y - 1, 7, 5, C.o); R(x, y, 5, 3, '#e8c08e'); R(x + 1, y, 1, 1, '#e46f8b'); R(x + 3, y, 1, 1, '#7d93c4'); R(x + 2, y + 2, 1, 1, '#f3d38a'); R(x + 4, y + 1, 1, 1, '#7fa7a0'); R(x + 1, y + 2, 1, 1, C.o); }
  function paintFront(d) {
    return function (F, so, who) {
      limb(line8(F.la, F.ay, F.la, F.ay + 6), so, true); palette(F.la - 4, F.ay + 7); hand(F.la, F.ay + 7, true, who);
      limb(line8(F.ra + 1, F.ay, F.ra + 3, F.ay + 4).concat(line8(F.ra + 3, F.ay + 5, F.ra + 2, F.ay + 2 + d)), so, false);
      hand(F.ra + 1, F.ay + 1 + d, false, who); R(F.ra, F.ay - 2 + d, 1, 3, '#8a5c40'); R(F.ra, F.ay - 3 + d, 1, 1, '#e46f8b');
    };
  }
  function paintBack(d, toX, toY) {
    return function (F, so, who) {
      limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4], [F.la + 2, F.ay + 5]], so, true);
      reach(F.ra + 1, F.ay, toX + d, toY - d, so, false, who);
      R(toX + d + 2, toY - d - 3, 1, 3, '#8a5c40'); R(toX + d + 3, toY - d - 4, 1, 1, '#e46f8b');
    };
  }
  // SNACK. Reaching into the open fridge (seen from behind: elbow out, the hand inside), then eating an apple standing:
  // hand to mouth, the apple whole, bitten, then a core.
  function snackReach(F, so, who) {
    limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la, F.ay + 4], [F.la, F.ay + 5], [F.la, F.ay + 6]], so, true); hand(F.la, F.ay + 7, true, who);
    limb([[F.ra, F.ay], [F.ra + 1, F.ay], [F.ra + 2, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 1, F.ay + 3]], so, false);
  }
  function apple(x, y, st) {
    if (st === 0) { R(x - 1, y - 1, 5, 5, C.o); R(x, y, 3, 3, '#c9504c'); R(x, y, 1, 1, '#f39b8f'); R(x + 1, y - 2, 1, 1, '#5f9a5c'); }
    if (st === 1) { R(x - 1, y - 1, 5, 5, C.o); R(x, y, 3, 3, '#c9504c'); R(x + 2, y, 1, 2, '#fff1d6'); R(x + 1, y - 2, 1, 1, '#5f9a5c'); }
    if (st === 2) { R(x, y - 1, 3, 5, C.o); R(x + 1, y, 1, 3, '#fff1d6'); R(x + 1, y - 2, 1, 1, '#8a5c40'); }
  }
  function snackEat(bite, st) {
    return function (F, so, who) {
      if (bite) { limb(line8(F.la, F.ay, F.la, F.ay + 4).concat(line8(F.la + 1, F.ay + 4, F.la + 3, F.ay - 2)), so, true); hand(F.la + 3, F.ay - 3, true, who); apple(F.la + 5, F.ay - 5, st); }
      else { limb(line8(F.la, F.ay, F.la, F.ay + 4).concat(line8(F.la + 1, F.ay + 5, F.la + 2, F.ay + 6)), so, true); hand(F.la + 2, F.ay + 5, true, who); apple(F.la + 4, F.ay + 2, st); }
      armDown(F, so, 1, 0, who);
    };
  }
  // OPEN A GIFT. She kneels at the box: hands on the ribbon (beats 0-3), the lid pops off with a sparkle (4-5), then she holds
  // up what was inside at her chest with happy eyes and a heart.
  function sweater(x, y) { R(x - 1, y - 1, 9, 6, C.o); R(x, y, 7, 4, '#c9504c'); R(x, y, 7, 1, '#e46f6a'); R(x + 1, y + 2, 5, 1, '#fff6ea'); R(x + 2, y + 2, 1, 1, '#c9504c'); R(x + 4, y + 2, 1, 1, '#c9504c'); }
  function giftArms(k, boxRow) {
    return function (F, so, who) {
      var m = mid(F);
      if (k < 6) { reach(F.la, F.ay, m - 3, boxRow, so, true, who, true); reach(F.ra + 1, F.ay, m + 3, boxRow, so, false, who, true); hand(m - 4, boxRow, true, who); hand(m + 2, boxRow, false, who); }
      else { limb(line8(F.la, F.ay, F.la, F.ay + 3).concat(line8(F.la + 1, F.ay + 4, m - 4, F.ay + 3)), so, true); limb(line8(F.ra + 1, F.ay, F.ra + 1, F.ay + 3).concat(line8(F.ra, F.ay + 4, m + 4, F.ay + 3)), so, false);
        sweater(m - 3, F.ay + 1); hand(m - 5, F.ay + 2, true, who); hand(m + 4, F.ay + 2, false, who); }
    };
  }
  function giftArmsBack(k) {
    return function (F, so) {
      if (k < 6) { limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la, F.ay + 3], [F.la + 1, F.ay + 4]], so, true); limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra + 1, F.ay + 3], [F.ra, F.ay + 4]], so, false); }
      else { limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la, F.ay + 2], [F.la + 1, F.ay + 3], [F.la + 2, F.ay + 3]], so, true); limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 1, F.ay + 2], [F.ra, F.ay + 3], [F.ra - 1, F.ay + 3]], so, false);
        R(F.la - 1, F.ay + 1, 1, 3, '#c9504c'); R(F.ra + 2, F.ay + 1, 1, 3, '#c9504c'); }   // the sweater's sleeves peek out at her sides
    };
  }
  function sparkle(c, x, y, k) { var s = k % 2 ? 2 : 3; c.fillStyle = '#fff6c8'; c.fillRect(Math.round(x), Math.round(y - s), 1, s * 2 + 1); c.fillRect(Math.round(x - s), Math.round(y), s * 2 + 1, 1); c.fillStyle = '#fff'; c.fillRect(Math.round(x), Math.round(y), 1, 1); }
  // ---------- batch 3 (mockups/action-poses-v3): the cats' bowl, the litter box, Keegan's idle life ----------
  // BOWL: she kneels with the kibble bag in both hands, tipped over the bowl; kibble falls in a short stream.
  function kibbleBag(x, y, tip) {
    R(x - 1, y - 1, 8, 9, C.o); R(x, y, 6, 7, '#d9b48c'); R(x, y, 6, 1, '#e8c9a2'); R(x + 1, y + 2, 4, 3, '#fff6ea'); R(x + 2, y + 3, 1, 1, C.o); R(x + 3, y + 3, 1, 1, C.o); R(x + 1, y + 1, 1, 1, '#e8c9a2'); R(x + 4, y + 1, 1, 1, '#e8c9a2');
    if (tip) { R(x + 6, y + 5, 2, 2, C.o); R(x + 6, y + 5, 1, 1, '#b07a48'); }
  }
  function bowlArms(tx, ty) {
    return function (F, so, who) {
      reach(F.la, F.ay, tx - 1, ty + 3, so, true, who, true); reach(F.ra + 1, F.ay, tx + 6, ty + 3, so, false, who, true);
      kibbleBag(tx, ty, true); hand(tx - 2, ty + 2, true, who); hand(tx + 6, ty + 3, false, who);
    };
  }
  function bowlArmsBack(F, so) {
    limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 4]], so, true);
    limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 1, F.ay + 4]], so, false);
    R(F.ra + 2, F.ay + 4, 3, 4, C.o); R(F.ra + 2, F.ay + 4, 2, 3, '#d9b48c');   // the bag's corner past her side
  }
  function kibble(c, x, y, beat, len) { for (var i = 0; i < len; i += 2) { c.fillStyle = i % 4 ? '#b07a48' : '#d9a066'; c.fillRect(Math.round(x + ((i + beat) % 2)), Math.round(y + i + (beat % 2)), 1, 1); } }
  // LITTER: she kneels at the box; the scoop dips (2 beats), lifts a clump (2 beats) and drops it in a little bag.
  function scoop(x, y, full) { R(x - 1, y - 6, 3, 6, C.o); R(x, y - 5, 1, 5, '#e46f8b'); R(x - 2, y - 1, 5, 3, C.o); R(x - 1, y, 3, 1, '#f9b3c4'); if (full) R(x, y - 1, 1, 1, '#a89480'); }
  function smallBag(x, y) { R(x - 1, y - 1, 5, 6, C.o); R(x, y, 3, 4, '#f6ead0'); R(x, y, 3, 1, '#fff'); }
  function litterArms(lift, tx, ty) {
    return function (F, so, who) {
      var sy = ty - (lift ? 4 : 0);
      reach(F.ra + 1, F.ay, tx, sy - 2, so, false, who); scoop(tx + 1, sy + 1, lift);
      limb(line8(F.la, F.ay, F.la - 1, F.ay + 5), so, true); hand(F.la - 2, F.ay + 5, true, who); smallBag(F.la - 3, F.ay + 7);
    };
  }
  function litterArmsBack(lift) {
    return function (F, so) {
      limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 2, F.ay + 3], [F.la - 2, F.ay + 4]], so, true); smallBag(F.la - 4, F.ay + 5);
      limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2 - (lift ? 1 : 0)], [F.ra + 2, F.ay + 3 - (lift ? 2 : 0)]], so, false);
    };
  }
  // STIR (Keegan at the stove): the near hand turns the spoon round the pot, one circle every 4 beats.
  var CIRCLE = [[0, 0], [1, 1], [0, 2], [-1, 1]];
  function stirBack(d, tx, ty) {
    return function (F, so, who) {
      reach(F.ra + 1, F.ay, tx + d[0], ty + d[1], so, false, who, true);
      R(tx + d[0] - 1, ty + d[1] - 4, 1, 4, '#c49a6c');   // the wooden spoon's handle
      limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la, F.ay + 4], [F.la + 1, F.ay + 5]], so, true);
    };
  }
  function stirFront(d, tx, ty) {
    return function (F, so, who) {
      reach(F.ra + 1, F.ay, tx + d[0], ty + d[1], so, false, who);
      R(tx + d[0] - 1, ty + d[1] - 4, 1, 4, '#c49a6c');
      armDown(F, so, 0, 0, who);
    };
  }
  // TYPE (Keegan at the desk, from behind): forearms tapping out of step with each other
  function typeBack(a) {
    return function (F, so) {
      var b = 1 - a;
      limb([[F.la + 1, F.ay], [F.la, F.ay + 1], [F.la - 1, F.ay + 2], [F.la - 1, F.ay + 3], [F.la - 1, F.ay + 4], [F.la, F.ay + 5 - a], [F.la + 1, F.ay + 5 - a]], so, true);
      limb([[F.ra, F.ay], [F.ra + 1, F.ay + 1], [F.ra + 2, F.ay + 2], [F.ra + 2, F.ay + 3], [F.ra + 2, F.ay + 4], [F.ra + 1, F.ay + 5 - b], [F.ra, F.ay + 5 - b]], so, false);
    };
  }
  // GAME (Keegan on the sofa): forearms in to the lap with a controller, thumbs flicking on alternate beats
  function controller(x, y, beat) { R(x - 1, y - 1, 9, 5, C.o); R(x, y, 7, 3, '#5a5056'); R(x, y, 2, 2, '#7f787d'); R(x + 5, y, 2, 2, '#7f787d'); R(x + 1, y + 1, 1, 1, beat % 2 ? '#e46f8b' : '#3b3236'); R(x + 5, y + 1, 1, 1, beat % 2 ? '#3b3236' : '#7fa7a0'); }
  function gameArms(beat) {
    return function (F, so, who) {
      var m = mid(F), y = F.ly - 3;
      limb(line8(F.la, F.ay, F.la, y - 1).concat(line8(F.la + 1, y, m - 4, y)), so, true);
      limb(line8(F.ra + 1, F.ay, F.ra + 1, y - 1).concat(line8(F.ra, y, m + 4, y)), so, false);
      controller(m - 3, y - 1, beat); hand(m - 5, y - 1, true, who); hand(m + 4, y - 1, false, who);
    };
  }
  // the sit poses (eat is SS.drawEat): 'type' at the desk and 'game' on the sofa. o: what SS.person was given.
  SS.drawSitPose = function (c, who, x, y, o, kind, beat) {
    kit();
    var F = frame(who), b = SS.SIT_BODY[who], D = o.look, floorY = y + (o.seatH || 0), mode = o.sit || ((o.seatH || 0) < 9 ? 'low' : 'front');
    if (!D || !D.k || mode === 'low') return SS.person(c, who, x, y, o);
    var so = sleeve(D), flip = !!o.flip, img, key, sdy;
    if (mode === 'back') {
      var a = beat % 2; key = 'sitB' + kind + who + D.k + a; img = CACHE[key];
      if (!img) { var st = SS.sitImg(who, 'back', D); img = cv(st.width, st.height); var q = img.getContext('2d'); q.drawImage(st, 0, 0);
        if (kind === 'type') { at(q, 3, 2); CLR(F.tx - 3, F.ty, 3, 10); CLR(F.tx + F.tw, F.ty, 3, 10); R(F.tx - 1, F.ty, 1, 9, C.o); R(F.tx + F.tw, F.ty, 1, 9, C.o); typeBack(a)(F, so, who); }
        CACHE[key] = img; }
      sdy = Math.round(floorY + 2 - b.H);
    } else {
      var lit = beat % 3 ? 1 : 0, e = beat % 6 < 3 ? 0 : 1; key = 'sitF' + kind + who + D.k + (kind === 'game' ? beat % 2 + '' + lit : e); img = CACHE[key];
      if (!img) { var st2 = SS.sitImg(who, 'front', D, kind === 'game' ? 'none' : null); img = cv(st2.width, st2.height); var q2 = img.getContext('2d'); q2.drawImage(st2, 0, 0); at(q2, 1, 2);
        if (kind === 'game') { gameArms(beat)(F, so, who); R(5, 9, 11, 1, lit ? 'rgba(143,208,255,.3)' : 'rgba(143,208,255,.45)'); }   // the TV's light on his face
        else { R(5, 9, 11, 1, 'rgba(143,208,255,.35)'); R(6 + e, 11, 1, 1, '#fff'); R(12 + e, 11, 1, 1, '#fff'); }   // the screen's light, his eyes moving along the lines
        CACHE[key] = img; }
      sdy = Math.round(floorY + 2 - b.H);
    }
    var sdx = Math.round(x - img.width / 2);
    if (flip) { c.save(); c.translate(sdx + img.width, sdy); c.scale(-1, 1); c.drawImage(img, 0, 0); c.restore(); } else c.drawImage(img, sdx, sdy);
    return sdy + 2;
  };

  // phase of each action from its beat and how far along it is (k: 0 to 1)
  SS.posePhase = function (kind, beat, k) {
    if (kind === 'read') { var reach0 = beat < 2 || k > .96; return { reaching: reach0, gap: beat >= 1 && k <= .96 }; }
    if (kind === 'snack') { var b = Math.min(23, Math.floor(k * 24)); return { open: b >= 2 && b < 10, atFridge: b < 12, apple: b < 12 ? -1 : Math.min(2, Math.floor((b - 12) / 4)) }; }
    if (kind === 'gift') { var g = Math.min(15, Math.floor(k * 16)); return { k: g, tug: g < 4 ? 1 + (beat % 2) : 0, open: g >= 4 }; }
    if (kind === 'paint' || kind === 'craft') return { fill: Math.min(2, Math.floor(k * 3)) };
    if (kind === 'bowl') return { level: Math.min(2, Math.floor(k * 3)) };
    if (kind === 'litter') return { clumps: 4 - Math.min(4, Math.floor(k * 5)), lift: (beat % 4) >= 2 };
    return {};
  };
  // a standing (or kneeling) action pose for kind; back/flip: the view of her; returns {top}
  SS.drawStandPose = function (c, who, D, kind, x, y, back, flip, beat, k) {
    kit();
    var ph = SS.posePhase(kind, beat, k), F = frame(who), f, key;
    if (kind === 'read') {
      // she faces the shelf to take the book and put it back; in between she turns round to read
      var b = ph.reaching ? back : !back;
      if (!b) f = figure(who, D, false, { eyes: 'down', arms: readFront(beat) }, 'readF' + (beat % 6));
      else f = figure(who, D, true, { hy: ph.reaching ? 0 : 1, arms: readBack(ph.reaching) }, 'readB' + (ph.reaching ? 1 : 0));
    } else if (kind === 'paint' || kind === 'craft') {
      var d = (beat >> 1) % 2;
      f = back ? figure(who, D, true, { arms: paintBack(d, F.cx + 7, F.foot - 31) }, 'paintB' + d) : figure(who, D, false, { arms: paintFront(d) }, 'paintF' + d);
    } else if (kind === 'snack') {
      if (ph.atFridge) { f = figure(who, D, true, { hy: ph.open ? 1 : 0, hx: ph.open ? -1 : 0, arms: ph.open ? snackReach : 'down' }, 'snackB' + (ph.open ? 1 : 0)); }
      else { var bite = (beat % 4) < 2, chew = !bite; f = figure(who, D, false, { arms: snackEat(bite, ph.apple), after: function () { if (chew) { if (who === 'sarah') { R(8, 14, 3, 1, C.sk[1]); R(9, 14, 1, 1, C.lip); } else { R(8, 15, 4, 1, C.beard[1]); R(9, 15, 2, 1, '#b86a62'); } } } }, 'snackF' + (bite ? 1 : 0) + ph.apple); }
    } else if (kind === 'gift') {
      var g = ph.k;
      f = back ? figure(who, D, true, { up: KNEEL, legs: 'kneel', hy: g < 6 ? 1 : 0, arms: giftArmsBack(g) }, 'giftB' + (g < 6 ? 0 : 1))
        : figure(who, D, false, { up: KNEEL, legs: 'kneel', eyes: g >= 6 ? 'happy' : 'down', arms: giftArms(g, F.foot - 3) }, 'giftF' + (g < 6 ? 0 : 1));
    }
    else if (kind === 'bowl') {
      f = back ? figure(who, D, true, { up: KNEEL, legs: 'kneel', hy: 1, arms: bowlArmsBack }, 'bowlB')
        : figure(who, D, false, { up: KNEEL, legs: 'kneel', eyes: 'down', arms: bowlArms(F.cx + 5, F.foot - 13) }, 'bowlF');
    } else if (kind === 'litter') {
      f = back ? figure(who, D, true, { up: KNEEL, legs: 'kneel', hy: 1, arms: litterArmsBack(ph.lift) }, 'litB' + (ph.lift ? 1 : 0))
        : figure(who, D, false, { up: KNEEL, legs: 'kneel', eyes: 'down', arms: litterArms(ph.lift, F.cx + 11, F.foot - 5) }, 'litF' + (ph.lift ? 1 : 0));
    } else if (kind === 'stir') {
      var dd = CIRCLE[beat % 4];
      f = back ? figure(who, D, true, { arms: stirBack(dd, F.cx + 10, F.ay - 2) }, 'stirB' + (beat % 4)) : figure(who, D, false, { eyes: 'down', arms: stirFront(dd, F.cx, F.ay) }, 'stirF' + (beat % 4));
    }
    if (!f) return null;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    var o = place(c, f, x, y, flip), top = o[1] + f.top;
    if (kind === 'gift') { // the lid pops with sparkles; then a heart over her
      var g2 = ph.k, sx = x + (flip ? -1 : 1) * (back ? -2 : 3), sy = y + (back ? -9 : 9);
      if (g2 === 4 || g2 === 5) { sparkle(c, sx - 6, sy - 16, g2); sparkle(c, sx + 6, sy - 20, g2 + 1); }
      if (g2 >= 8) heart(c, x + (flip ? -8 : 8), top - 6 - (g2 - 8), g2 > 13 ? .5 : 1);
    }
    if (kind === 'bowl' && !back) kibble(c, x + (flip ? -1 : 1) * (F.cx + 5 + 7 - F.cx), y - F.foot + KNEEL + F.foot - 13 + 7, beat, 4);   // from the bag's open corner down to the bowl
    return { top: top, phase: ph };
  };

  SS.POSE = { KNEEL: KNEEL, figure: figure, place: place, frame: frame, limb: limb, hand: hand, reach: reach, line8: line8, armDown: armDown, eyes: eyes,
    at: function (c, x, y) { kit(); at(c, x, y); }, R: function (x, y, w, h, col) { R(x, y, w, h, col); }, bar: bar, heart: heart, purr: purr, sleeve: sleeve, kit: kit, C: function () { kit(); return C; } };
})();
