// Sarah's Sim: the neighbors (bible, The block; spec 008; spec 009 part C), ported from mockups/neighbors-v1 (approved Nov 29).
//   Marco and Jules, Theo, Priya with Biscuit, and Dot's walking figure and back view. Each person is one drawing on the same
//   frame as Sarah and Keegan (about 20 x 40 at 1x, light from the upper left, dark outline on the shadow side), used at three
//   sizes:
//     - hall size, 3x, in the Visitor chat, holding their prop (Dot's flowers, Marco's box, Theo's plant, Priya's leash):
//         SS.drawNeighbor(c, who, X, Y, S, t, {prop, back})   (Biscuit: {frame, flip})
//     - the knock bubble and the party card: the head in a face box, 1.25x (Biscuit's at 2x): SS.neighborFace(c, who, x, y, size, t)
//     - the walking figure, 1x, in the home: SS.neighbor(c, who, x, y, {pose, back, flip, t}), built like SS.person: the walk
//       splits at the hip (the PEOPLE table), lifts one leg and bobs a pixel; flipped for the other way. Biscuit walks side-on
//       with frames 0, 1 and 2 and his tail wagging.
//   Dot's hall drawing stays as it was (SS.drawDot in sprites.js). The art stays in this game: no other game uses these people.
//   SS.NEIGHBORS: who comes to the door together, keyed like the visitor stories (spec 008): Marco and Jules knock as one, and
//   Biscuit comes with Priya.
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

  // ---------- Dot: her visitor-v1 drawing (SS.drawDot in sprites.js), plus a back view for walking ----------
  var D = { hair: ['#f4f1f5', '#d9d3dc', '#b5adb9'], card: ['#9cc1a0', '#7fa784', '#5d8565'], sk: ['#f6d2b8', '#e8b898', '#cf9a7c'] };
  function dot(t, o) {
    SS.drawDot(c, X0, Y0, S, o.back ? 1 : t, !o.prop);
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

  // ---------- the frames: drawn once at 1x, then posed the same way as SS.person in sprites.js ----------
  var PEOPLE = SS.NEIGHBOR_INFO = {
    dot: { fn: dot, w: 20, h: 40, hip: 34, name: 'DOT' },
    marco: { fn: marco, w: 20, h: 42, hip: 33, name: 'MARCO' },
    jules: { fn: jules, w: 20, h: 40, hip: 34, name: 'JULES' },
    theo: { fn: theo, w: 20, h: 41, hip: 33, name: 'THEO' },
    priya: { fn: priya, w: 20, h: 39, hip: 32, name: 'PRIYA' },
    biscuit: { dog: true, w: 24, h: 18, name: 'BISCUIT' }
  };
  // who comes to the door together, keyed like the visitor stories (spec 008): one knock bubble, a face box each
  SS.NEIGHBORS = {
    dot: { people: ['dot'], faces: ['dot'] },
    'marco-jules': { people: ['marco', 'jules'], faces: ['marco', 'jules'] },
    theo: { people: ['theo'], faces: ['theo'] },
    priya: { people: ['priya'], dog: 'biscuit', faces: ['priya', 'biscuit'] }
  };
  var CACHE = {};
  function cv(w, h) { var k = document.createElement('canvas'); k.width = w; k.height = h; return k; }
  function baseImg(who, back) {
    var key = who + (back ? 'B' : 'F'); if (CACHE[key]) return CACHE[key];
    var p = PEOPLE[who], k = cv(p.w + 2, p.h + 2), g = k.getContext('2d');
    at(g, 1, 1, 1); p.fn(1, { back: back, prop: false });   // (t 1: Dot's eyes open)
    return (CACHE[key] = k);
  }
  // a pose from the base drawing, as sprites.js builds Sarah's: the walk lifts one leg and bobs the body a pixel
  function posed(who, pose, back) {
    if (pose !== 'walk1' && pose !== 'walk2') pose = 'stand';
    var key = who + pose + (back ? 'B' : 'F'); if (CACHE[key]) return CACHE[key];
    var p = PEOPLE[who], b = baseImg(who, back), W = b.width, H = b.height, hip = p.hip + 1, k = cv(W, H), g = k.getContext('2d'), mid = Math.floor(W / 2);
    if (pose === 'stand') g.drawImage(b, 0, 0);
    else {
      g.drawImage(b, 0, 0, W, hip, 0, 1, W, hip);
      var lift = pose === 'walk1' ? 0 : mid;
      g.drawImage(b, 0, hip, mid, H - hip, 0, hip - (lift === 0 ? 1 : 0), mid, H - hip);
      g.drawImage(b, mid, hip, W - mid, H - hip, mid, hip - (lift === mid ? 1 : 0), W - mid, H - hip);
    }
    return (CACHE[key] = k);
  }
  function dogImg(frame, wag) {
    var key = 'dog' + frame + wag; if (CACHE[key]) return CACHE[key];
    var k = cv(26, 20), g = k.getContext('2d'); at(g, 1, 1, 1); biscuit(wag, { frame: frame }); return (CACHE[key] = k);
  }
  SS.neighborPosed = posed; SS.dogImg = dogImg;

  // the walking figure in the home, 1x: x, y is where the feet touch the floor (as SS.person)
  SS.neighbor = function (ctx, who, x, y, o) {
    o = o || {};
    if (SS.artNeighbor(ctx, who, x, y, o)) return;   // a PixelLab figure (spec 012), or the code drawing below
    var t = o.t !== undefined ? o.t : performance.now(), img, dx, dy;
    if (PEOPLE[who].dog) {
      var frame = o.pose === 'walk1' ? 1 : o.pose === 'walk2' ? 2 : 0;
      img = dogImg(frame, Math.floor(t / 200) % 2);
      ctx.fillStyle = 'rgba(90,45,40,.25)'; ctx.beginPath(); ctx.ellipse(x, y, 10, 3, 0, 0, 7); ctx.fill();
      dx = Math.round(x - img.width / 2); dy = Math.round(y - img.height + 2);
    } else {
      img = posed(who, o.pose, o.back);
      var bob = (o.pose || 'stand') === 'stand' && window.StudioRig && StudioRig.idle(t, who.length) ? 1 : 0;
      ctx.fillStyle = 'rgba(90,45,40,.25)'; ctx.beginPath(); ctx.ellipse(x, y, 8, 3, 0, 0, 7); ctx.fill();
      dx = Math.round(x - img.width / 2); dy = Math.round(y - img.height + 2 + bob);
    }
    if (o.flip) { ctx.save(); ctx.translate(dx + img.width, dy); ctx.scale(-1, 1); ctx.drawImage(img, 0, 0); ctx.restore(); }
    else ctx.drawImage(img, dx, dy);
  };
  // the hall size (3x in the Visitor chat), or any size: drawn straight from the drawing, with the prop
  SS.drawNeighbor = function (ctx, who, X, Y, s, t, o) {
    o = o || {};
    if (PEOPLE[who].dog) {
      if (o.flip) { ctx.save(); ctx.translate(X + 24 * s, Y); ctx.scale(-1, 1); at(ctx, 0, 0, s); biscuit(t || 0, o); ctx.restore(); }
      else { at(ctx, X, Y, s); biscuit(t || 0, o); }
      return;
    }
    at(ctx, X, Y, s); PEOPLE[who].fn(t || 0, o);
  };
  // a face box (the knock bubble's 26 px, the party card's 24 px): the head at 1.25x, Biscuit's at 2x, on a sage backing
  SS.neighborFace = function (ctx, who, x, y, size, t) {
    if (SS.drawFigureFace && SS.drawFigureFace(ctx, who, x, y, size, t)) return;   // a real person or one she made (people.js)
    size = size || 26;
    if (SS.ART.has(who + '-face', 'one')) { ctx.save(); ctx.beginPath(); ctx.rect(x, y, size, size); ctx.clip(); ctx.fillStyle = '#e6efdf'; ctx.fillRect(x, y, size, size); SS.artFace(ctx, who, x, y); ctx.restore(); return; }   // a PixelLab face box
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, size, size); ctx.clip();
    ctx.fillStyle = '#e6efdf'; ctx.fillRect(x, y, size, size);
    var ox = size >= 26 ? -2 : -1;
    if (who === 'biscuit') { at(ctx, x + (size >= 26 ? 1 : 0), y + 1, 2); biscuit(t || 0, { frame: 0 }); }
    else { at(ctx, x + ox, y + (who === 'theo' ? -1 : 0), 1.25); PEOPLE[who].fn(t || 1, { prop: false }); }
    ctx.restore();
  };
  // the knock bubble at the door (visitor-v1, neighbors-v1): one face box per visitor, then KNOCK KNOCK. Returns its size.
  SS.knockBubble = function (ctx, x, y, faces, t) {
    var P = SS.P, w = 8 + faces.length * 28 + 38;
    SS.card(x, y, w, 34);
    ctx.fillStyle = P.tray; ctx.beginPath(); ctx.moveTo(x + 14, y + 33); ctx.lineTo(x + 26, y + 33); ctx.lineTo(x + 20, y + 42); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = P.rose; ctx.beginPath(); ctx.moveTo(x + 14, y + 33.5); ctx.lineTo(x + 20, y + 42); ctx.lineTo(x + 26, y + 33.5); ctx.stroke();
    faces.forEach(function (f, i) { SS.neighborFace(ctx, f, x + 4 + i * 28, y + 4, 26, t); });
    var j = t % 2, tx = x + 8 + faces.length * 28;
    SS.txt('KNOCK', tx - 2, y + 8 + j, P.ink, 6); SS.txt('KNOCK', tx, y + 19 - j, P.ink, 6);
    return [w, 42];
  };
  // the hall in the Visitor chat: the visitor, or the two of them, holding their props; Biscuit beside Priya on the leash
  SS.drawHallVisitor = function (ctx, key, feet, t, along) {
    if (SS.drawFigureVisitor && SS.drawFigureVisitor(ctx, key, feet, t, along)) return;   // along: a group and its kids (people.js)   // their Style figure (people.js)
    var N = SS.NEIGHBORS[key] || { people: [key] }, sh = function (x, w) { ctx.fillStyle = 'rgba(90,45,40,.25)'; ctx.beginPath(); ctx.ellipse(x, feet, w / 2, w / 6, 0, 0, 7); ctx.fill(); };
    if (key === 'dot') { sh(160, 46); SS.drawDot(ctx, 130, feet - 120, 3, t); return; }
    if (N.people.length === 2) { // Marco and Jules, side by side
      N.people.forEach(function (who, i) { var x = 104 + i * 70; sh(x + 30, 46); SS.drawNeighbor(ctx, who, x, feet - PEOPLE[who].h * 3 + 3, 3, t, { prop: true }); });
      return;
    }
    var who = N.people[0], px = N.dog ? 98 : 130;
    sh(px + 30, 46); SS.drawNeighbor(ctx, who, px, feet - PEOPLE[who].h * 3 + 3, 3, t, { prop: true });
    if (N.dog) { // Biscuit at the same 3x, on the leash (neighbors-v1)
      var dx = 164, dy = feet - 17 * 3; sh(dx + 36, 60); SS.drawNeighbor(ctx, N.dog, dx, dy, 3, t, { frame: 0 });
      ctx.strokeStyle = '#e46f6a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px + 19 * 3 + 1, feet - 39 * 3 + 32 * 3); ctx.quadraticCurveTo(px + 66, feet - 10, dx + 8 * 3, dy + 11 * 3); ctx.stroke(); ctx.lineWidth = 1;
    }
  };
})();
