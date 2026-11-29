// Sarah's Sim: the neighbors, reference v1 (Nov 28, 2026), for spec 008 parts A to C and spec 009 part C. All art drawn in code.
// Marco and Jules, Theo, and Priya with Biscuit, drawn like Dot in visitor-v1: one front drawing per person on the same frame as
// people-v1 (about 20 x 40, light from the upper left, dark outline on the shadow side), which is
//   - the hall size at 3x in the Visitor chat, holding their prop (Dot's flowers, Marco's box, Theo's plant, Priya's leash),
//   - the knock bubble face at 1.25x (the head only, as Dot's),
//   - the small figure at 1x that walks around the home, with a back view and two walk frames built the same way as
//     Sarah's and Keegan's in src/sprites.js (split at the hip, lift one leg, bob the body a pixel).
// Needs people-v1.js, louie-v1.js and visitor-v1.js loaded first (Sarah, Keegan, Louie and Dot).
//   SS_NEIGHBORS[who].draw(ctx, X, Y, S, t, {back, prop})   who: 'dot' 'marco' 'jules' 'theo' 'priya'
//   SS_NEIGHBORS.biscuit.draw(ctx, X, Y, S, t, {frame: 0 | 1 | 2, flip})   side view, facing left
(function () {
  var c, X0, Y0, S;
  var O = '#3b2430';
  function r(x, y, w, h, col) { c.fillStyle = col; c.fillRect(X0 + x * S, Y0 + y * S, w * S, h * S); }
  function e(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); r(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
  function at(ctx, x, y, s) { c = ctx; X0 = x; Y0 = y; S = s; }
  function eyes(ex, ey, look) { // 2 x 2 dark eyes with a glint; look shifts the glint (Theo glances away)
    ex.forEach(function (x) { r(x, ey, 2, 2, O); r(x + (look || 0), ey, 1, 1, '#fff'); });
  }

  // ---------- Marco: late 20s, warm brown skin, short curly top with a fade, tidy mustache, olive chore jacket, khakis ----------
  var M = { sk: ['#c08a63', '#9e6a47', '#80523a', '#643d2a'], hair: ['#5a4648', '#3a2c2e', '#271d1f'],
    jk: ['#a3a86a', '#83884d', '#666b3a', '#4b4f2a'], tee: '#f7f3ec', teeSh: '#dcd5cb', kh: ['#e6cfa4', '#d1b585', '#b39668'],
    box: ['#f0cd93', '#d9a86a', '#b5844a'], tape: '#e8dcbf' };
  function marco(t, o) {
    var back = o.back;
    e(10, 10, 8, 9, O);
    e(10, 12, 7, 7, M.sk[1]); if (!back) e(8, 11, 4, 4, M.sk[0]);
    r(2, 10, 2, 3, M.sk[2]); r(16, 10, 2, 3, M.sk[2]); r(2, 10, 1, 1, O); r(17, 12, 1, 1, O);
    // curly top: a row of tight curls over a short fade at the sides
    e(10, 5, 7, 4, O); e(10, 5, 6, 3, M.hair[1]);
    [[5, 3], [8, 2], [11, 2], [14, 3], [6, 5], [10, 4], [13, 5]].forEach(function (p, i) { r(p[0], p[1], 2, 1, i < 4 ? M.hair[0] : M.hair[2]); });
    r(3, 6, 2, 4, M.hair[2]); r(15, 6, 2, 4, M.hair[2]); r(4, 8, 1, 2, M.sk[2]); r(15, 8, 1, 2, M.sk[3]);
    if (back) { // the back of the head: curls down to a clean nape
      e(10, 11, 7, 6, O); e(10, 11, 6, 5, M.hair[1]); e(8, 9, 3, 2, M.hair[0]); [[6, 12], [10, 13], [13, 11]].forEach(function (p) { r(p[0], p[1], 2, 1, M.hair[2]); });
      r(5, 16, 10, 3, M.sk[2]); r(5, 16, 10, 1, M.hair[2]);
    } else {
      r(5, 8, 3, 1, M.hair[2]); r(12, 8, 3, 1, M.hair[2]);
      eyes([6, 12], 10);
      r(10, 12, 1, 2, M.sk[2]); r(9, 14, 3, 1, M.sk[2]);
      r(7, 15, 6, 1, M.hair[1]); r(8, 16, 4, 1, '#fff6ea'); r(7, 16, 1, 1, M.sk[3]); r(12, 16, 1, 1, M.sk[3]); // mustache and a big grin
      r(5, 17, 1, 1, M.sk[2]); r(14, 17, 1, 1, M.sk[2]); r(9, 18, 2, 1, M.sk[2]);
    }
    r(8, 18, 4, 2, M.sk[2]);
    // olive chore jacket over a white tee
    r(2, 19, 16, 13, O); r(3, 19, 14, 12, M.jk[1]); r(3, 19, 4, 11, M.jk[0]); r(14, 20, 3, 11, M.jk[2]);
    if (!back) {
      r(8, 19, 4, 11, M.tee); r(11, 20, 1, 10, M.teeSh); r(7, 19, 1, 12, M.jk[3]); r(12, 19, 1, 12, M.jk[3]);
      r(4, 22, 3, 3, M.jk[2]); r(4, 22, 3, 1, M.jk[3]); r(5, 21, 1, 2, '#e7bb4f'); // chest pocket with a carpenter's pencil
      r(13, 26, 3, 3, M.jk[2]); r(13, 26, 3, 1, M.jk[3]);
    } else { r(9, 20, 1, 10, M.jk[2]); r(3, 19, 14, 1, M.jk[3]); }
    r(0, 20, 2, 10, O); r(0, 20, 1, 9, M.jk[1]); r(18, 20, 2, 10, O); r(19, 20, 1, 9, M.jk[2]);
    r(0, 29, 2, 2, M.sk[1]); r(18, 29, 2, 2, M.sk[2]);
    r(3, 30, 14, 2, O); r(4, 30, 12, 1, '#5a3a2a'); r(9, 30, 2, 1, '#e7bb4f'); // belt
    // khakis and white sneakers
    r(4, 31, 12, 7, O); r(5, 31, 5, 6, M.kh[0]); r(10, 31, 5, 6, M.kh[1]); r(10, 32, 1, 5, M.kh[2]);
    r(4, 37, 6, 5, O); r(5, 37, 4, 3, '#f3efe8'); r(5, 38, 2, 1, '#fffaf3'); r(5, 41, 5, 1, '#8a7f75');
    r(10, 37, 6, 5, O); r(11, 37, 4, 3, '#cfc8bd'); r(10, 41, 5, 1, '#8a7f75');
    if (o.prop && !back) { // a moving box, held in front
      r(3, 22, 14, 11, O); r(4, 23, 12, 9, M.box[1]); r(4, 23, 12, 2, M.box[0]); r(13, 25, 3, 7, M.box[2]); r(9, 23, 2, 9, M.tape);
      r(5, 27, 3, 1, '#6b4250'); r(5, 29, 2, 1, '#6b4250'); r(4, 31, 12, 1, M.box[2]);
      r(2, 26, 2, 3, O); r(2, 26, 1, 2, M.sk[1]); r(16, 26, 2, 3, O); r(16, 26, 1, 2, M.sk[2]);
    }
  }

  // ---------- Jules: late 20s, olive skin, dark hair up in a bun with a coral headscarf, lavender sweater over the bump ----------
  var J = { sk: ['#f4d4b4', '#dfb28e', '#c3936e', '#a37656'], hair: ['#7a5444', '#583a2e', '#3d281f'], scarf: ['#f2958c', '#e46f6a', '#b84f4f'],
    sw: ['#e3d2f2', '#c9addf', '#a98ac6', '#83679f'], leg: ['#5a4f58', '#463d45', '#332c33'], shoe: ['#9cc1b6', '#7fa7a0', '#5d8580'] };
  function jules(t, o) {
    var back = o.back;
    // the bun, off to one side, and the hair
    e(14, 2, 3, 2, O); e(14, 2, 2, 1, J.hair[1]); r(13, 1, 2, 1, J.hair[0]);
    e(10, 10, 8, 8, O); e(10, 10, 7, 7, J.hair[1]); e(8, 7, 4, 3, J.hair[0]);
    if (back) {
      e(10, 11, 6, 6, O); e(10, 11, 5, 5, J.hair[1]); e(9, 9, 3, 2, J.hair[0]); r(8, 15, 4, 2, J.hair[2]); r(8, 17, 4, 1, J.sk[2]);
    } else {
      e(10, 12, 6, 6, O); e(10, 12, 5, 5, J.sk[1]); e(9, 11, 3, 3, J.sk[0]);
      r(4, 8, 3, 2, J.hair[1]); r(13, 8, 3, 2, J.hair[2]); r(9, 6, 3, 2, J.hair[1]); // soft part and wisps
      eyes([7, 12], 11); r(6, 10, 1, 1, O); r(14, 10, 1, 1, O);
      r(5, 14, 1, 1, '#eb9e98'); r(15, 14, 1, 1, '#eb9e98'); r(10, 13, 1, 1, J.sk[2]);
      r(9, 15, 3, 1, '#c8707c'); r(8, 14, 1, 1, '#a85a66'); r(12, 14, 1, 1, '#a85a66');
      r(4, 13, 1, 1, '#e7bb4f'); r(16, 13, 1, 1, '#e7bb4f');
    }
    r(3, 8, 2, 8, J.hair[2]); r(15, 8, 2, 8, J.hair[2]); r(3, 15, 1, 2, J.hair[2]); r(16, 15, 1, 2, J.hair[2]);
    // coral headscarf tied across the top, knot showing on the left
    r(3, 4, 14, 3, O); r(4, 4, 12, 2, J.scarf[1]); r(4, 4, 5, 1, J.scarf[0]); r(13, 5, 3, 1, J.scarf[2]);
    [[6, 5], [10, 4], [14, 5]].forEach(function (p) { r(p[0], p[1], 1, 1, '#fff6ea'); });
    r(2, 3, 2, 2, O); r(2, 3, 1, 1, J.scarf[0]); r(1, 5, 2, 2, O); r(1, 5, 1, 1, J.scarf[1]);
    r(8, 17, 4, 2, J.sk[2]);
    // an oversized lavender sweater, round over the baby bump
    r(3, 18, 14, 9, O); r(4, 18, 12, 9, J.sw[1]); r(4, 18, 5, 8, J.sw[0]); r(13, 19, 3, 8, J.sw[2]);
    if (!back) { r(8, 18, 4, 1, J.sw[3]); r(9, 19, 2, 1, J.sk[2]); }
    e(10, 28, 7, 5, O); e(10, 28, 6, 4, J.sw[1]);
    if (!back) { e(8, 27, 3, 2, J.sw[0]); r(14, 27, 2, 4, J.sw[2]); r(12, 31, 3, 1, J.sw[2]); }
    else { r(4, 27, 12, 5, J.sw[1]); r(13, 27, 3, 5, J.sw[2]); }
    r(4, 32, 12, 1, J.sw[3]);
    r(1, 19, 2, 11, O); r(1, 19, 1, 10, J.sw[0]); r(17, 19, 2, 11, O); r(18, 19, 1, 10, J.sw[2]);
    if (!back) { r(4, 27, 3, 2, O); r(5, 27, 3, 1, J.sk[1]); r(5, 28, 2, 1, J.sk[2]); } // her hand resting on the bump
    else r(1, 29, 2, 2, J.sk[1]);
    r(17, 29, 2, 2, J.sk[2]);
    // leggings and sage slip-ons
    r(5, 33, 10, 5, O); r(6, 33, 3, 5, J.leg[0]); r(11, 33, 3, 5, J.leg[1]); r(9, 33, 2, 4, J.leg[2]);
    r(4, 37, 6, 3, O); r(5, 37, 4, 2, J.shoe[0]); r(5, 39, 4, 1, J.shoe[2]);
    r(10, 37, 6, 3, O); r(11, 37, 4, 2, J.shoe[1]); r(11, 39, 4, 1, J.shoe[2]);
  }

  // ---------- Theo: shy painter. Mustard beanie, shaggy fringe, striped tee, paint-flecked denim overalls, a little plant ----------
  var T = { sk: ['#fde3d3', '#f2c8b3', '#dca792', '#c08b78'], hair: ['#e9d49a', '#cbb06c', '#a68b4b', '#7b6536'],
    hat: ['#f3d38a', '#e7b75f', '#c78f3e', '#9a6a2a'], tee: '#f3ead8', stripe: '#6b86a6', ov: ['#9dbbd8', '#7896bb', '#5c789c', '#435a78'],
    boot: ['#a8775a', '#8a5d44', '#6b4632'] };
  function theo(t, o) {
    var back = o.back;
    e(10, 11, 8, 8, O); e(10, 11, 7, 7, T.hair[2]);
    if (back) {
      e(10, 12, 6, 6, O); e(10, 12, 5, 5, T.hair[1]); e(8, 10, 3, 2, T.hair[0]); [[5, 15], [9, 17], [13, 15]].forEach(function (p) { r(p[0], p[1], 3, 2, O); r(p[0], p[1], 2, 1, T.hair[2]); });
      r(7, 18, 6, 1, T.sk[2]);
    } else {
      e(10, 13, 6, 6, O); e(10, 13, 5, 5, T.sk[1]); e(9, 12, 3, 3, T.sk[0]);
      eyes([7, 12], 12, 1); // glancing off to the side, a bit shy
      r(5, 15, 2, 1, '#f2a0a0'); r(14, 15, 2, 1, '#f2a0a0'); r(10, 14, 1, 1, T.sk[2]);
      r(9, 16, 2, 1, '#b86a62'); r(11, 15, 1, 1, '#b86a62');
      // the shaggy fringe, falling over one brow
      r(5, 8, 8, 3, T.hair[1]); r(6, 8, 3, 1, T.hair[0]); r(5, 11, 2, 1, T.hair[2]); r(9, 11, 3, 1, T.hair[2]); r(12, 9, 2, 2, T.hair[2]);
      r(4, 9, 1, 6, T.hair[2]); r(15, 9, 2, 6, T.hair[3]); r(3, 13, 2, 3, T.hair[2]); r(15, 14, 2, 2, T.hair[3]);
    }
    // mustard beanie with a folded cuff
    e(10, 4, 7, 4, O); e(10, 4, 6, 3, T.hat[1]); e(8, 3, 3, 1, T.hat[0]); r(13, 3, 3, 3, T.hat[2]);
    r(2, 6, 16, 3, O); r(3, 6, 14, 2, T.hat[2]); r(3, 6, 6, 1, T.hat[1]); [5, 8, 11, 14].forEach(function (x) { r(x, 6, 1, 2, T.hat[3]); });
    r(8, 19, 4, 1, T.sk[2]);
    // striped long-sleeve tee under denim overalls
    r(3, 20, 14, 11, O); r(4, 20, 12, 10, T.tee); for (var y = 21; y < 30; y += 2) r(4, y, 12, 1, T.stripe);
    r(1, 21, 2, 10, O); r(1, 21, 1, 9, T.tee); r(17, 21, 2, 10, O); r(18, 21, 1, 9, '#ddd0b8');
    for (var y2 = 22; y2 < 30; y2 += 2) { r(1, y2, 1, 1, T.stripe); r(18, y2, 1, 1, '#4f6680'); }
    r(1, 30, 2, 2, T.sk[1]); r(17, 30, 2, 2, T.sk[2]);
    if (!back) {
      r(5, 20, 2, 5, T.ov[2]); r(13, 20, 2, 5, T.ov[3]); r(5, 23, 1, 1, '#e7bb4f'); r(14, 23, 1, 1, '#e7bb4f');
      r(5, 24, 10, 6, O); r(6, 24, 8, 6, T.ov[1]); r(6, 24, 3, 6, T.ov[0]); r(12, 25, 2, 5, T.ov[2]); r(8, 25, 4, 2, T.ov[2]); // bib and pocket
    } else { r(5, 20, 2, 10, T.ov[2]); r(13, 20, 2, 10, T.ov[3]); r(7, 22, 6, 1, T.ov[2]); }
    r(4, 30, 12, 7, O); r(5, 30, 5, 6, T.ov[1]); r(5, 30, 2, 6, T.ov[0]); r(10, 30, 5, 6, T.ov[2]); r(10, 31, 1, 5, T.ov[3]);
    r(5, 35, 5, 1, T.ov[0]); r(10, 35, 5, 1, T.ov[1]); // rolled cuffs
    // paint flecks
    [[7, 26, '#e46f8b'], [11, 28, '#ffd56b'], [6, 32, '#7fa7a0'], [12, 33, '#e46f8b'], [8, 34, '#ffd56b'], [13, 21, '#e46f8b']].forEach(function (p) { if (!back || p[1] > 29) r(p[0], p[1], 1, 1, p[2]); });
    r(4, 36, 6, 5, O); r(5, 36, 4, 3, T.boot[0]); r(5, 36, 2, 1, '#c9997a'); r(5, 40, 5, 1, T.boot[2]);
    r(10, 36, 6, 5, O); r(11, 36, 4, 3, T.boot[1]); r(10, 40, 5, 1, T.boot[2]);
    if (o.prop && !back) { // a little potted plant, held close
      r(12, 22, 3, 3, '#437a47'); r(15, 21, 2, 3, '#6aa361'); r(13, 20, 2, 2, '#8fc47b'); r(16, 20, 1, 1, '#8fc47b');
      r(11, 25, 7, 6, O); r(12, 25, 5, 5, '#d98a6f'); r(12, 25, 5, 1, '#e8a28c'); r(15, 26, 2, 4, '#b86a55');
      r(10, 27, 2, 2, T.sk[1]); r(17, 27, 2, 2, T.sk[2]);
    }
  }

  // ---------- Priya: ER nurse. Long black side braid, teal scrubs with a badge, rose sneakers, Biscuit's leash ----------
  var Pr = { sk: ['#e4b48d', '#c99068', '#ab7451', '#8a5a3c'], hair: ['#5a4440', '#3a2a27', '#261b19'],
    sc: ['#9ad6cd', '#66b8ae', '#46958c', '#2f706a'], shoe: ['#f39bb0', '#e46f8b', '#b44f63'], leash: '#e46f6a' };
  function braid(x0) { // a slim three-strand braid, 3 px wide: crossing plaits that alternate light and dark, a rose tie, a small tuft
    for (var y = 16; y < 27; y++) { var k = (y - 16) % 3; r(x0 - 1, y, 3, 1, O); r(x0, y, 1, 1, k === 0 ? Pr.hair[0] : k === 1 ? Pr.hair[1] : Pr.hair[2]); if (k === 0) r(x0 - 1, y, 1, 1, Pr.hair[1]); }
    r(x0 - 1, 27, 3, 1, O); r(x0, 27, 1, 1, Pr.shoe[1]);
    r(x0 - 1, 28, 3, 2, O); r(x0, 28, 1, 1, Pr.hair[1]); r(x0 - 1, 30, 1, 1, O); r(x0 + 1, 30, 1, 1, O);
  }
  function priya(t, o) {
    var back = o.back;
    e(10, 10, 8, 8, O); e(10, 10, 7, 7, Pr.hair[1]); e(8, 6, 4, 2, Pr.hair[0]); r(10, 3, 1, 4, Pr.hair[2]);
    if (back) {
      e(10, 11, 6, 6, O); e(10, 11, 5, 5, Pr.hair[1]); e(8, 9, 3, 2, Pr.hair[0]); r(7, 15, 6, 3, Pr.hair[1]); r(7, 17, 6, 1, Pr.hair[2]);
    } else {
      e(10, 12, 6, 6, O); e(10, 12, 5, 5, Pr.sk[1]); e(9, 11, 3, 3, Pr.sk[0]);
      r(5, 7, 5, 2, Pr.hair[1]); r(11, 7, 5, 2, Pr.hair[2]); r(4, 9, 2, 5, Pr.hair[1]); r(15, 9, 2, 5, Pr.hair[2]);
      r(6, 9, 3, 1, Pr.hair[2]); r(12, 9, 3, 1, Pr.hair[2]);
      eyes([7, 12], 11); r(7, 13, 2, 1, Pr.sk[2]); r(12, 13, 2, 1, Pr.sk[2]); // a night shift shows under the eyes
      r(10, 13, 1, 1, Pr.sk[2]); r(8, 15, 4, 1, '#9c4f58'); r(9, 16, 2, 1, Pr.sk[2]);
      r(4, 13, 1, 1, '#e7bb4f'); r(16, 13, 1, 1, '#e7bb4f');
    }
    r(8, 17, 4, 2, Pr.sk[2]);
    // teal scrubs: V neck, chest pocket with a pen, a badge on a rose lanyard
    r(3, 19, 14, 12, O); r(4, 19, 12, 11, Pr.sc[1]); r(4, 19, 4, 10, Pr.sc[0]); r(13, 20, 3, 10, Pr.sc[2]);
    if (!back) {
      r(8, 19, 4, 1, Pr.sk[2]); r(9, 20, 2, 1, Pr.sk[2]); r(8, 20, 1, 1, Pr.sc[3]); r(11, 20, 1, 1, Pr.sc[3]); r(9, 21, 2, 1, Pr.sc[3]);
      r(5, 23, 3, 3, Pr.sc[2]); r(5, 23, 3, 1, Pr.sc[3]); r(6, 22, 1, 2, '#e46f8b');
      r(7, 19, 1, 4, Pr.shoe[1]); r(12, 19, 1, 4, Pr.shoe[1]); r(8, 23, 1, 1, Pr.shoe[1]); r(11, 23, 1, 1, Pr.shoe[1]); r(9, 24, 2, 1, Pr.shoe[1]);
      r(9, 25, 3, 3, '#fff6ea'); r(9, 25, 3, 1, '#9cc1b6'); r(10, 27, 1, 1, '#c9bfb2');
    } else r(4, 19, 12, 1, Pr.sc[2]);
    r(1, 20, 2, 4, O); r(1, 20, 1, 3, Pr.sc[0]); r(17, 20, 2, 4, O); r(18, 20, 1, 3, Pr.sc[2]);
    r(1, 24, 2, 6, O); r(1, 24, 1, 5, Pr.sk[1]); r(17, 24, 2, 6, O); r(18, 24, 1, 5, Pr.sk[2]);
    r(1, 29, 2, 2, Pr.sk[1]); r(17, 29, 2, 2, Pr.sk[2]);
    if (back) braid(5); else braid(15);
    // scrub pants and rose sneakers
    r(4, 30, 12, 6, O); r(5, 30, 5, 5, Pr.sc[1]); r(5, 30, 2, 5, Pr.sc[0]); r(10, 30, 5, 5, Pr.sc[2]); r(10, 31, 1, 4, Pr.sc[3]);
    if (!back) { r(9, 30, 1, 2, '#fff6ea'); r(11, 30, 1, 2, '#fff6ea'); }
    r(4, 35, 6, 4, O); r(5, 35, 4, 2, Pr.shoe[0]); r(5, 35, 2, 1, '#ffd0dc'); r(5, 38, 5, 1, '#fff6ea');
    r(10, 35, 6, 4, O); r(11, 35, 4, 2, Pr.shoe[1]); r(10, 38, 5, 1, '#e8dccd');
    if (o.prop && !back) { r(18, 28, 2, 1, Pr.leash); r(19, 29, 1, 3, Pr.leash); r(18, 31, 1, 1, Pr.leash); } // the leash loop in her hand
  }

  // ---------- Dot: her visitor-v1 drawing (SS_DOT), plus a back view for walking ----------
  var D = { hair: ['#f4f1f5', '#d9d3dc', '#b5adb9'], card: ['#9cc1a0', '#7fa784', '#5d8565'], sk: ['#f6d2b8', '#e8b898', '#cf9a7c'] };
  function dot(t, o) {
    window.SS_DOT(c, X0, Y0, S, o.back ? 0 : t, !o.prop);
    if (!o.back) return;
    e(10, 12, 6, 6, O); e(10, 12, 5, 5, D.hair[1]); e(9, 10, 3, 2, D.hair[0]); r(7, 15, 6, 2, D.hair[2]); r(8, 17, 4, 1, D.sk[2]);
    r(4, 20, 12, 11, D.card[1]); r(4, 20, 4, 10, D.card[0]); r(13, 21, 3, 10, D.card[2]); r(4, 20, 12, 1, D.card[2]); r(9, 21, 1, 9, D.card[2]);
    r(12, 20, 2, 3, '#f39bb0'); // the scarf's tail, at the back now
  }

  // ---------- Biscuit: Priya's goofy rescue dog. Side view facing left, 24 x 18. frame 0 stand, 1 and 2 walk ----------
  var B = { fur: ['#f6d7a4', '#e3ad66', '#c38845', '#96622c'], white: '#fff6ea', whiteSh: '#e8dccd', collar: '#e46f6a', tag: '#e7bb4f' };
  function biscuit(t, o) {
    var f = o.frame || 0, wag = (t % 2) ? 1 : 0, bob = f === 2 ? 1 : 0;
    function leg(x, lift, col) { r(x, 13 - lift, 3, 5, O); r(x + 1, 13 - lift, 1, 4, col); r(x, 17 - lift, 3, 1, O); r(x + 1, 16 - lift, 1, 1, B.white); }
    // far legs (darker), then body
    leg(10, f === 1 ? 1 : 0, B.fur[2]); leg(19, f === 2 ? 1 : 0, B.fur[2]);
    // tail, up and wagging
    var tx = 21 + wag; r(tx, 3 + bob, 2, 6, O); r(tx + 1, 4 + bob, 1, 4, B.fur[1]); r(tx + 1, 2 + bob, 2, 2, O); r(tx + 1, 3 + bob, 1, 1, B.white);
    e(15, 10 + bob, 8, 4, O); e(15, 10 + bob, 7, 3, B.fur[1]); e(14, 9 + bob, 5, 1, B.fur[0]); r(10, 12 + bob, 11, 1, B.fur[2]); r(19, 8 + bob, 3, 4, B.fur[2]);
    // near legs
    leg(8, f === 2 ? 1 : 0, B.fur[1]); leg(17, f === 1 ? 1 : 0, B.fur[1]);
    // head, one ear up and one flopped
    r(8, 0 + bob, 3, 4, O); r(9, 1 + bob, 1, 2, B.fur[2]);
    e(6, 7 + bob, 5, 5, O); e(6, 7 + bob, 4, 4, B.fur[1]); e(5, 5 + bob, 2, 2, B.fur[0]);
    r(9, 3 + bob, 4, 5, O); r(10, 4 + bob, 2, 3, B.fur[3]);
    r(0, 7 + bob, 5, 5, O); r(1, 7 + bob, 4, 4, B.white); r(1, 10 + bob, 4, 1, B.whiteSh); r(0, 7 + bob, 2, 2, O); r(1, 7 + bob, 1, 1, '#7a5a60');
    r(2, 11 + bob, 2, 2, '#e46f8b'); r(2, 12 + bob, 2, 1, '#b44f63'); // tongue out
    r(4, 5 + bob, 2, 2, O); r(4, 5 + bob, 1, 1, '#fff');
    r(5, 11 + bob, 4, 3, B.white); r(6, 13 + bob, 2, 1, B.whiteSh);
    r(6, 10 + bob, 5, 1, B.collar); r(7, 11 + bob, 1, 1, B.tag);
  }

  // ---------- frames: drawn once at 1x, then scaled up with crisp pixels ----------
  var PEOPLE = {
    dot: { fn: dot, w: 20, h: 40, hip: 34, name: 'DOT' },
    marco: { fn: marco, w: 20, h: 42, hip: 33, name: 'MARCO' },
    jules: { fn: jules, w: 20, h: 40, hip: 34, name: 'JULES' },
    theo: { fn: theo, w: 20, h: 41, hip: 33, name: 'THEO' },
    priya: { fn: priya, w: 20, h: 39, hip: 32, name: 'PRIYA' }
  };
  var CACHE = {};
  function cv(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function baseImg(who, back, prop, t) {
    var p = PEOPLE[who], k = cv(p.w + 2, p.h + 2), g = k.getContext('2d');
    at(g, 1, 1, 1); p.fn(t || 0, { back: back, prop: prop }); return k;
  }
  // a pose from the base drawing, the same way src/sprites.js builds Sarah's (walk: lift one leg, bob the body a pixel)
  function posed(who, pose, back) {
    var key = who + pose + (back ? 'B' : 'F'); if (CACHE[key]) return CACHE[key];
    var p = PEOPLE[who], b = baseImg(who, back, false, 0), W = b.width, H = b.height, hip = p.hip + 1, k = cv(W, H), g = k.getContext('2d'), mid = Math.floor(W / 2);
    if (pose === 'stand') g.drawImage(b, 0, 0);
    else {
      g.drawImage(b, 0, 0, W, hip, 0, 1, W, hip);
      var lift = pose === 'walk1' ? 0 : mid;
      g.drawImage(b, 0, hip, mid, H - hip, 0, hip - (lift === 0 ? 1 : 0), mid, H - hip);
      g.drawImage(b, mid, hip, W - mid, H - hip, mid, hip - (lift === mid ? 1 : 0), W - mid, H - hip);
    }
    return (CACHE[key] = k);
  }
  function blit(ctx, img, x, y, s, flip) {
    ctx.imageSmoothingEnabled = false;
    if (flip) { ctx.save(); ctx.translate(x + img.width * s, y); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0, img.width * s, img.height * s); ctx.restore(); }
    else ctx.drawImage(img, x, y, img.width * s, img.height * s);
  }
  function dogImg(frame, t) { var k = cv(26, 20), g = k.getContext('2d'); at(g, 1, 1, 1); biscuit(t || 0, { frame: frame }); return k; }

  window.SS_NEIGHBORS = {
    draw: function (ctx, who, X, Y, s, t, o) { o = o || {}; if (who === 'biscuit') { at(ctx, X, Y, s); biscuit(t || 0, o); return; } at(ctx, X, Y, s); PEOPLE[who].fn(t || 0, o); },
    posed: posed, dog: dogImg, info: PEOPLE
  };

  // ---------- the sheet ----------
  var INK = '#6b4250', SOFT = '#9b7b84', TRAY = '#fff6ea', EDGE = '#e8cdb4', ROSE = '#e46f8b';
  function shadow(ctx, x, y, w) { ctx.fillStyle = 'rgba(90,45,40,.25)'; ctx.beginPath(); ctx.ellipse(x, y, w / 2, w / 6, 0, 0, 7); ctx.fill(); }
  function label(ctx, s, x, y, size, col, align) { ctx.font = (size || 9) + 'px "Press Start 2P", monospace'; ctx.fillStyle = col || INK; ctx.textAlign = align || 'left'; ctx.textBaseline = 'top'; ctx.fillText(s, x, y); ctx.textAlign = 'left'; }
  function plank(ctx, x, y, w, h) {
    ctx.fillStyle = '#d39a66'; ctx.fillRect(x, y, w, h);
    for (var k = 0; k < h; k += 12) { ctx.fillStyle = (k / 12) % 2 ? '#c88d5a' : '#d39a66'; ctx.fillRect(x, y + k, w, 12); ctx.fillStyle = '#93603c'; ctx.fillRect(x, y + k + 11, w, 1); }
  }
  function hallWall(ctx, x, y, w, h) { // the visitor-v1 hall: sage stripes with little flowers, wainscot, planks
    var fl = y + h - 48;
    ctx.fillStyle = '#e6efdf'; ctx.fillRect(x, y, w, fl - y);
    for (var sx = x; sx < x + w; sx += 16) { ctx.fillStyle = '#dbe8d2'; ctx.fillRect(sx, y, 8, fl - y); }
    for (var yy = y + 10, row = 0; yy < fl - 50; yy += 18, row++) for (var xx = x + (row % 2) * 8 + 4; xx < x + w; xx += 16) { ctx.fillStyle = '#f0b3c4'; ctx.fillRect(xx, yy, 2, 2); ctx.fillStyle = '#9cc1a0'; ctx.fillRect(xx + 1, yy + 2, 1, 2); }
    ctx.fillStyle = '#fbf4ea'; ctx.fillRect(x, fl - 36, w, 36); ctx.fillStyle = '#fff8ee'; ctx.fillRect(x, fl - 38, w, 3);
    for (var p = x + 6; p < x + w - 20; p += 26) { ctx.fillStyle = '#f3e8d8'; ctx.fillRect(p, fl - 30, 20, 24); ctx.fillStyle = '#e2d4c0'; ctx.fillRect(p, fl - 30, 20, 1); }
    ctx.fillStyle = '#e2d4c0'; ctx.fillRect(x, fl - 5, w, 5);
    ctx.fillStyle = '#c88d5a'; ctx.fillRect(x, fl, w, y + h - fl);
    for (var fy = fl, k = 0; fy < y + h; fy += 9, k++) { ctx.fillStyle = '#93603c'; ctx.fillRect(x, fy, w, 1); for (var fx = x + (k * 37) % 60; fx < x + w; fx += 60) ctx.fillRect(fx, fy, 1, Math.min(9, y + h - fy)); }
    return fl;
  }
  function card(ctx, x, y, w, h) { ctx.fillStyle = 'rgba(34,23,31,.35)'; ctx.fillRect(x + 2, y + 3, w, h); ctx.fillStyle = TRAY; ctx.fillRect(x, y, w, h); ctx.fillStyle = EDGE; ctx.fillRect(x, y + h - 1, w, 1); ctx.strokeStyle = ROSE; ctx.lineWidth = 1; ctx.strokeRect(x + .5, y + .5, w - 1, h - 1); }
  // a knock bubble at its real size (as visitor-v1): one face box per visitor at the door, the head at 1.25x
  function bubble(ctx, x, y, faces, t) {
    var w = 8 + faces.length * 28 + 38;
    card(ctx, x, y, w, 34); ctx.fillStyle = TRAY; ctx.beginPath(); ctx.moveTo(x + 14, y + 33); ctx.lineTo(x + 26, y + 33); ctx.lineTo(x + 20, y + 42); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = ROSE; ctx.beginPath(); ctx.moveTo(x + 14, y + 33.5); ctx.lineTo(x + 20, y + 42); ctx.lineTo(x + 26, y + 33.5); ctx.stroke();
    faces.forEach(function (f, i) {
      var fx = x + 4 + i * 28; ctx.save(); ctx.beginPath(); ctx.rect(fx, y + 4, 26, 26); ctx.clip(); ctx.fillStyle = '#e6efdf'; ctx.fillRect(fx, y + 4, 26, 26);
      if (f === 'biscuit') { at(ctx, fx + 1, y + 5, 2); biscuit(t, { frame: 0 }); }
      else { at(ctx, fx - 2, y + 4 + (f === 'theo' ? -1 : 0), 1.25); PEOPLE[f].fn(t, { prop: false }); }
      ctx.restore();
    });
    var j = t % 2, tx = x + 8 + faces.length * 28; label(ctx, 'KNOCK', tx - 2, y + 8 + j, 6); label(ctx, 'KNOCK', tx, y + 19 - j, 6);
  }

  window.drawNeighborsSheet = function (ctx, W, H, t) {
    t = t || 0; ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = TRAY; ctx.fillRect(0, 0, W, H);
    label(ctx, 'THE NEIGHBORS', 24, 20, 16); label(ctx, "SARAH'S SIM · REFERENCE V1 · WITH DOT FROM VISITOR-V1", 24, 44, 9, SOFT);

    // 1. hall size, 3x, as they stand in the Visitor chat
    label(ctx, 'HALL SIZE (3x), AS IN THE VISITOR CHAT', 24, 72, 12);
    var hx = 20, hy = 96, hw = 860, hh = 220, fl = hallWall(ctx, hx, hy, hw, hh), feet = fl + 30;
    var cast = [['dot', 60], ['marco', 190], ['jules', 300], ['theo', 440], ['priya', 590]];
    cast.forEach(function (q) { var p = PEOPLE[q[0]]; shadow(ctx, hx + q[1] + 30, feet, 46); at(ctx, hx + q[1], feet - p.h * 3 + 3, 3); p.fn(t, { prop: true }); });
    // Biscuit beside Priya, on the leash
    var dx = hx + 690, dy = feet - 17 * 3; shadow(ctx, dx + 36, feet, 60); at(ctx, dx, dy, 3); biscuit(t, { frame: 0 });
    ctx.strokeStyle = '#e46f6a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx + 590 + 19 * 3 + 1, feet - 39 * 3 + 32 * 3); ctx.quadraticCurveTo(hx + 672, feet - 20, dx + 8 * 3, dy + 11 * 3); ctx.stroke(); ctx.lineWidth = 1;
    ['DOT', 'MARCO', 'JULES', 'THEO', 'PRIYA', 'BISCUIT'].forEach(function (n, i) { var x = i < 5 ? hx + cast[i][1] + 30 : dx + 36; ctx.fillStyle = 'rgba(255,246,234,.92)'; ctx.font = '7px "Press Start 2P", monospace'; var tw = ctx.measureText(n).width + 10; ctx.fillRect(x - tw / 2, hy + 8, tw, 14); label(ctx, n, x, hy + 12, 7, INK, 'center'); });
    label(ctx, 'Props for the hall only: Dot\'s flowers, Marco\'s moving box, Theo\'s plant, Priya\'s leash. Marco and Jules knock together.', 24, hy + hh + 10, 7, SOFT);

    // 2. knock bubbles at real size, then 2x
    var ky = 356; label(ctx, 'KNOCK BUBBLES (REAL SIZE, THEN 2x)', 24, ky, 12);
    var bubbles = [[['dot']], [['marco', 'jules']], [['theo']], [['priya', 'biscuit']]], bx = 24;
    bubbles.forEach(function (b) {
      var w = 8 + b[0].length * 28 + 38;
      bubble(ctx, bx, ky + 26, b[0], t);
      ctx.save(); ctx.translate(bx, ky + 82); ctx.scale(2, 2); bubble(ctx, 0, 0, b[0], t); ctx.restore();
      bx += w * 2 + 24;
    });
    label(ctx, 'One face box per visitor at the door. Biscuit is in Priya\'s bubble, since he\'s often the one who runs ahead.', 24, ky + 176, 7, SOFT);

    // 3. small walking figures, 4x: front, walk, walk, back
    var wy = 560; label(ctx, 'WALKING FIGURES (4x): FRONT · WALK · WALK · BACK', 24, wy, 12);
    label(ctx, 'Built like Sarah and Keegan in the game: one drawing, the walk lifts a leg and bobs a pixel. Flip for the other way.', 24, wy + 20, 7, SOFT);
    var Z = 4, poses = [['stand', false], ['walk1', false], ['walk2', false], ['stand', true]];
    ['dot', 'marco', 'jules', 'theo', 'priya'].forEach(function (who, i) {
      var col = i % 2, row = Math.floor(i / 2), gx = 24 + col * 440, gy = wy + 40 + row * 200;
      plank(ctx, gx, gy, 420, 184);
      label(ctx, PEOPLE[who].name, gx + 8, gy + 8, 8, '#fff6ea');
      poses.forEach(function (pz, k) { var img = posed(who, pz[0], pz[1]), x = gx + 14 + k * 102, base = gy + 176; shadow(ctx, x + img.width * Z / 2, base - 4, 56); blit(ctx, img, x, base - img.height * Z, Z); });
    });
    // Biscuit's walk
    var gx = 24 + 440, gy = wy + 40 + 2 * 200; plank(ctx, gx, gy, 420, 184); label(ctx, 'BISCUIT', gx + 8, gy + 8, 8, '#fff6ea');
    [0, 1, 2, 1].forEach(function (f, k) { var img = dogImg(f, k), x = gx + 10 + k * 102, base = gy + 170; shadow(ctx, x + 52, base - 2, 70); blit(ctx, img, x, base - img.height * Z, Z, k === 3); });

    // 4. actual size, a party mingling in the home, next to Sarah, Keegan and the cats
    var ay = 1224; label(ctx, 'ACTUAL SIZE (1x AND 2x): A PARTY IN THE HOME', 24, ay, 12);
    function crowd(ox, oy, s) {
      plank(ctx, ox, oy, 216 * s, 64 * s);
      var g = []; // [kind, x, foot y, extra]
      g.push(['sarah', 16, 50], ['keegan', 38, 46], ['dot', 70, 52], ['marco', 100, 46], ['jules', 122, 50], ['theo', 152, 44], ['priya', 176, 52], ['biscuit', 152, 60]);
      g.sort(function (a, b) { return a[2] - b[2]; });
      g.forEach(function (q) {
        var x = ox + q[1] * s, fy = oy + q[2] * s;
        ctx.save(); ctx.translate(x, fy); ctx.scale(s, s);
        ctx.fillStyle = 'rgba(90,45,40,.25)'; ctx.beginPath(); ctx.ellipse(8, 0, 8, 3, 0, 0, 7); ctx.fill();
        if (q[0] === 'sarah' && window.SS_SPRITES) window.SS_SPRITES.sarah(ctx, -1, -38, 1, t, false, 'orange');
        else if (q[0] === 'keegan' && window.SS_SPRITES) window.SS_SPRITES.keegan(ctx, -2, -42, 1, t, true);
        else if (q[0] === 'biscuit') blit(ctx, dogImg(t % 3 === 0 ? 0 : 1 + (t % 2), t), -4, -19, 1, true);
        else { var img = posed(q[0], q[0] === 'theo' ? 'stand' : 'stand', q[0] === 'marco'); blit(ctx, img, -2, -img.height + 1, 1, q[0] === 'jules'); }
        ctx.restore();
      });
      if (window.LOUIE_SIT) { var L = window.LOUIE_SIT; for (var j = 0; j < L.length; j++) for (var i = 0; i < L[j].length; i++) { var ch = L[j][i]; if (ch !== '.' && window.LOUIE_PAL[ch]) { ctx.fillStyle = window.LOUIE_PAL[ch]; ctx.fillRect(ox + (196 + i) * s, oy + (58 - L.length + j) * s, s, s); } } }
    }
    crowd(24, ay + 26, 1);
    crowd(24, ay + 104, 2);
    var notes = ['Same frame as people-v1:', ' about 20 x 40 at 1x,', ' dark outline on the shadow', ' side, light from upper left', '', 'Marco: curly top, mustache,', ' olive chore jacket, khakis', 'Jules: coral headscarf,', ' lavender sweater over the', ' bump, hand resting on it', 'Theo: mustard beanie,', ' striped tee, paint-flecked', ' overalls, glances away', 'Priya: side braid, teal', ' scrubs, badge, rose shoes', 'Biscuit: golden mutt, one', ' ear up, tongue out'];
    notes.forEach(function (s, i) { label(ctx, s, 480, ay + 26 + i * 14, 7, INK); });
  };
})();
