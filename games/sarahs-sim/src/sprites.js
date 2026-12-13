// Sarah's Sim people and cats on the map: Sarah and Keegan from mockups/people-v1, Louie from mockups/louie-v1 and Ralph
// from mockups/ralph-v1 (all approved Nov 25 as the reference sheet). The drawing code below is ported from those files
// unchanged; the poses around it (walk, back, sit, lie, the cats' walk) are built from the same drawings, so they stay on model
// (studio-bible/art-style.md, Animation: one body rig, poses move its parts).
//   SS.person(c, who, x, y, o)   who 'sarah' | 'keegan'; x, y = the point between the feet; o = {pose: 'stand' 'walk1' 'walk2'
//                                'sit' 'lie', back: true (seen from behind), flip: true (facing the other way), t}
//   SS.cat(c, who, x, y, o)      who 'louie' | 'ralph'; o = {pose: 'sit' 'loaf' 'curl' 'walk1' 'walk2' (step: the walk beat)
//                                'eat' 'lick' 'play' 'sitside' 'flop' (since: when the pose began), flip, t}
(function () {
  var C = {
    o: '#3b2430',
    sk: ['#fbdcc6', '#f2c3a6', '#dfa184', '#c27f66'],
    sHair: ['#f0b878', '#d9904f', '#b56a34', '#87471f'],
    kHair: ['#5e4030', '#4a3226', '#38251c', '#271912'],
    beard: ['#8a5c40', '#6b4632', '#503425', '#382419'],
    sEye: '#7f9fae', sEyeSh: '#5d7c8a', kEye: '#4d3a2e', teeth: '#fffaf2', lip: '#c8707c', lipSh: '#a85a66', blush: '#f2aaa2', freckle: '#dc9a7c',
    gold: '#e7bb4f', goldSh: '#b98a2a', stud: '#eef1f3', glass: '#d6d0d4', glassHi: 'rgba(255,255,255,.55)',
    leo: ['#3a3236', '#2a2327', '#1d181b'], leoTan: '#d9b48c',
    flannel: ['#3c6a55', '#2f5646', '#234236', '#1a3128'], red: '#b8434a', cream: '#e9e4dc', tee: '#f7f3ec', teeSh: '#dcd5cb',
    denim: ['#b3cbe2', '#91afcc', '#7493b3'], jeans: ['#6a89b0', '#55739a', '#425a7c'],
    shoe: '#f3efe8', shoeSh: '#cfc8bd', sole: '#8a7f75', boot: ['#e2c39c', '#cfa97d', '#b08a5f'],
    orange: ['#ffb760', '#f7922e', '#d8731d', '#a9541a'],
    cap: ['#f4ede0', '#e6dccb', '#cbbda7'], brim: '#8a5a32', nail: '#e46f8b', kNail: '#2a2327'
  };
  var ctx, X, Y, S;
  function R(x, y, w, h, col) { ctx.fillStyle = col; ctx.fillRect(X + x * S, Y + y * S, w * S, h * S); }
  function E(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
  function at(c, x, y, s) { ctx = c; X = x; Y = y; S = s; }
  function clipBox(c, x, y, s) { c.save(); c.beginPath(); c.rect(x, y, 64 * s, 64 * s); c.clip(); }

  function plaid(x0, y0, w, h, F) { // green tartan with red and cream lines (F: another flannel color, from Style)
    F = F || C.flannel;
    for (var yy = y0; yy < y0 + h; yy++) for (var xx = x0; xx < x0 + w; xx++) {
      var u = ((xx % 8) + 8) % 8, v = ((yy % 8) + 8) % 8, col = F[1];
      if (u < 2 || v < 2) col = F[2]; if (u < 2 && v < 2) col = F[3];
      if (u === 5 || v === 5) col = C.red; if ((xx + 4) % 16 === 0 || (yy + 4) % 16 === 0) col = C.cream;
      ctx.fillStyle = col; ctx.fillRect(X + xx * S, Y + yy * S, S, S);
    }
  }
  // ---------- dressed from Style (spec 002, part F: what a person wears in Style is what they wear on the map) ----------
  // D is a small description of the outfit (style.js, SS.wearDesc): hair, the hair colors H, and for each slot its kind and
  // its 4-step color ramp (light to dark, the swatch Style uses). The clothes keep the people-v1 shapes: the same torso,
  // sleeves, legs and shoes, painted in the outfit's colors, so the default outfit looks as approved.
  var SARAH_HAIR = { pinned: 'bun', bob: 'bob', curls: 'long', pony: 'pony', 'messy-updo': 'bun', 'sarah-curls': 'bun' };
  var GEO = {
    sarah: { tx: 3, ty: 17, tw: 13, th: 11, aL: 2, aR: 15, aY: 18, aH: 9, hY: 26, lY: 27, lX: 4, lW: 11, L: [5, 4], Rt: [10, 4], seam: 9, legs: [5, 10], fY: 34, fX: [4, 10], fW: 5, nail: [2, 27, '#e46f8b'] },
    keegan: { tx: 2, ty: 19, tw: 16, th: 13, aL: 0, aR: 18, aY: 20, aH: 10, hY: 29, lY: 31, lX: 4, lW: 12, L: [5, 5], Rt: [10, 5], seam: 10, legs: [5, 11], fY: 38, fX: [4, 10], fW: 6, nail: [18, 30, '#2a2327'] }
  };
  var UNDER = ['#fff8ee', '#f7f3ec', '#e9e2d8', '#cfc6b8'], SOFT = ['#fbeedd', '#f3e3d0', '#e3cfb8', '#c9b49a'];   // nothing on top, nothing on the bottom (as in Style)
  // the colors of what covers the legs: pants, or a skirt or dress over bare knees, or soft shorts (for sitting)
  function legWear(D) {
    if (D.dress) return { r: D.dress, bare: !D.dressPants };
    if (D.bottom) return { r: D.bottom.r, bare: D.bottom.kind === 'skirt' || D.bottom.kind === 'shorts' };
    return { r: SOFT, bare: true };
  }
  function topRamp(D) { return D.coat || D.dress || (D.top ? D.top.r : UNDER); }
  function dressBody(who, D, arms) {
    var g = GEO[who], sk = C.sk, fx = g.tx + 1, fw = g.tw - 2, fy = g.ty, fh = g.th - 1;
    var T = D.top, Dr = D.dress, B = D.bottom, Cc = D.coat, tk = Dr ? 'dress' : T ? T.kind : 'tee', topR = Dr || (T ? T.r : UNDER);
    var cw = fw % 2 ? 3 : 4, c0 = fx + Math.floor((fw - cw) / 2);
    // the top: a tee (with its print as two light lines), a flannel over a white tee, a hoodie, or a dress with thin straps
    R(g.tx, g.ty, g.tw, g.th, C.o);
    if (tk === 'flannel') {
      ctx.save(); ctx.beginPath(); ctx.rect(X + fx * S, Y + fy * S, fw * S, fh * S); ctx.clip(); plaid(0, fy, g.tw + 4, fh + 1, T.p); ctx.restore();
      R(c0, fy, cw, fh - 1, C.tee); R(c0 + cw - 1, fy + 1, 1, fh - 2, C.teeSh); R(c0 - 1, fy, 1, fh - 1, T.p[3]); R(c0 + cw, fy, 1, fh - 1, T.p[3]);
    } else {
      R(fx, fy, fw, fh, topR[1]); R(fx, fy, 3, fh - 1, topR[0]); R(fx + fw - 3, fy + 1, 3, fh - 1, topR[2]);
      if ((tk === 'dress' && D.dressSleeve === 'none' && !D.dressCrew) || (T && T.sleeve === 'none' && !Dr)) { R(fx, fy, fw, 2, sk[1]); R(fx + 1, fy, 1, 2, topR[2]); R(fx + fw - 2, fy, 1, 2, topR[2]); R(fx + 2, fy + 2, fw - 4, 1, topR[0]); }
      else R(c0, fy, cw, 1, topR[3]);   // the collar
      if (tk === 'hoodie') { R(c0 - 1, fy + 1, 1, 3, '#fff8ee'); R(c0 + cw, fy + 1, 1, 3, '#fff8ee'); R(fx + 2, fy + fh - 4, fw - 4, 3, topR[2]); R(fx + 2, fy + fh - 4, fw - 4, 1, topR[3]); }
      if (T && T.print && !Dr) { R(fx + 2, fy + 3, fw - 4, 1, T.print); R(fx + 2, fy + 5, fw - 4, 1, T.print); R(fx + 3, fy + 4, fw - 6, 1, topR[2]); }   // too small to read: a light patch (spec 002, part D)
    }
    // legs, and what's on them
    var skirtR = (Dr && !D.dressPants) ? Dr : (B && B.kind === 'skirt' ? B.r : null), pants = D.dressPants ? Dr : !Dr && B && B.kind !== 'skirt' && B.kind !== 'shorts' ? B.r : null, shortsR = !Dr && B && B.kind === 'shorts' ? B.r : SOFT;
    var bare = function (y0) { R(g.legs[0], y0, 4, g.fY - y0 + 1, sk[1]); R(g.legs[1], y0, 4, g.fY - y0 + 1, sk[2]); };
    if (pants) { R(g.lX, g.lY, g.lW, g.fY - g.lY + 1, C.o); R(g.L[0], g.lY, g.L[1], g.fY - g.lY, pants[1]); R(g.Rt[0], g.lY, g.Rt[1], g.fY - g.lY, pants[2]); R(g.seam, g.lY + 1, 1, g.fY - g.lY - 1, pants[3]); }
    else if (skirtR) { // a skirt, or a dress's skirt, flaring a little over bare legs
      bare(g.lY + 4);
      R(g.lX, g.lY, g.lW, 3, C.o); R(g.lX - 1, g.lY + 2, g.lW + 2, 3, C.o);
      R(g.lX + 1, g.lY, g.lW - 2, 2, skirtR[1]); R(g.lX, g.lY + 2, g.lW, 2, skirtR[1]);
      R(g.lX + 1, g.lY, 2, 2, skirtR[0]); R(g.lX, g.lY + 2, 2, 2, skirtR[0]); R(g.lX + g.lW - 3, g.lY, 2, 4, skirtR[2]);
      if (!Dr) for (var px = g.lX + 3; px < g.lX + g.lW - 3; px += 3) R(px, g.lY + 1, 1, 3, skirtR[2]);   // the pleats
    } else { // nothing on the bottom: soft shorts
      bare(g.lY + 4);
      R(g.lX, g.lY, g.lW, 5, C.o); R(g.L[0], g.lY, g.L[1], 4, shortsR[1]); R(g.Rt[0], g.lY, g.Rt[1], 4, shortsR[2]); R(g.seam, g.lY + 1, 1, 3, shortsR[3]);
    }
    // shoes (boots, high-tops), or bare feet
    var Sh = D.shoes;
    g.fX.forEach(function (x, i) {
      var inX = i && who === 'sarah' ? x : x + 1, soleX = i ? x : x + 1;
      if (!Sh) { R(x, g.fY + 1, g.fW, 3, C.o); R(inX, g.fY + 1, g.fW - 2, 2, sk[i ? 2 : 1]); return; }
      var r = Sh.r; R(x, g.fY, g.fW, 4, C.o);
      if (Sh.kind === 'boots') R(inX, g.fY, g.fW - 2, 3, r[i ? 2 : 1]);
      else { R(inX, g.fY, g.fW - 2, 2, r[i ? 2 : 1]); if (r[1] !== '#f3efe8') R(inX, g.fY + 2, g.fW - 2, 1, '#f3efe8'); }   // a dark high-top keeps its white toe
      R(soleX, g.fY + 3, g.fW - 1, 1, r[3]);
    });
    if (B && B.kind === 'overalls' && !Dr) { R(c0 - 1, fy + 4, cw + 2, fh - 4, C.o); R(c0, fy + 5, cw, fh - 5, B.r[1]); R(fx + 1, fy, 1, 5, B.r[2]); R(fx + fw - 2, fy, 1, 5, B.r[2]); }   // the overalls' bib and straps
    // a coat over it, open down the front, to the top of the knee (or the hip)
    if (Cc) {
      var cb = D.coatHip ? g.lY + 1 : g.lY + 4;
      R(g.tx, g.ty, g.tw, cb - g.ty + 1, C.o);
      R(fx, fy, fw, cb - fy, Cc[1]); R(fx, fy, 2, cb - fy, Cc[0]); R(fx + fw - 2, fy + 1, 2, cb - fy - 1, Cc[2]);
      R(c0, fy, cw, g.lY - fy - 2, tk === 'flannel' ? C.tee : topR[1]); R(c0 - 1, fy, 1, cb - fy, Cc[3]); R(c0 + cw, fy, 1, cb - fy, Cc[3]);
      R(fx, cb - 1, fw, 1, Cc[3]);
    }
    // arms: long sleeves (a flannel, a hoodie, a coat), short sleeves, or bare arms under a dress
    var coatArms = !!Cc && D.coatArms !== false, longS = coatArms || (Dr ? D.dressSleeve === 'long' : (T ? T.sleeve === 'long' : false) || tk === 'flannel' || tk === 'hoodie');
    var bareArm = !coatArms && (Dr ? D.dressSleeve === 'none' : !!(T && T.sleeve === 'none'));
    var sl = coatArms ? Cc : (tk === 'flannel' ? [T.p[1], T.p[1], T.p[2]] : !Dr && T && T.s ? T.s : topR), aLit = bareArm ? sk[1] : sl[0], aSh = bareArm ? sk[2] : sl[2];
    if (tk === 'flannel' && !Cc) aLit = T.p[1];
    if (who === 'sarah' && arms === 'phone') { phoneArms(aLit, aSh, longS ? aLit : sk[1], longS ? aSh : sk[2]); return; }
    if (arms === 'none') { mapExtras(who, D); return; }   // an action pose draws its own arms (poses.js)
    var n = g.aH - 1, sn = longS ? n : bareArm ? 0 : 3;
    R(g.aL, g.aY, 2, g.aH, C.o); R(g.aR, g.aY, 2, g.aH, C.o);
    if (sn) { R(g.aL, g.aY, 1, sn, aLit); R(g.aR + 1, g.aY, 1, sn, aSh); }
    if (sn < n) { R(g.aL, g.aY + sn, 1, n - sn, sk[1]); R(g.aR + 1, g.aY + sn, 1, n - sn, sk[2]); }
    R(g.aL, g.hY, 2, 2, sk[1]); R(g.aR, g.hY, 2, 2, sk[2]); R(g.nail[0], g.nail[1], 1, 1, g.nail[2]);
    mapExtras(who, D);
  }
  // glasses over the eyes, a scarf at the neck, a tote at her side (spec 002's extras, drawn small)
  function mapExtras(who, D) {
    var g = GEO[who], ex = who === 'sarah' ? [6, 11] : [6, 12], ey = who === 'sarah' ? 10 : 10;
    if (D.glasses) { var fr = D.glasses.r[2]; ex.forEach(function (x) { if (D.glasses.sun) R(x - 1, ey, 4, 2, D.glasses.r[3]); R(x - 1, ey - 1, 4, 1, fr); R(x - 1, ey + 2, 4, 1, fr); }); R(ex[0] + 3, ey, ex[1] - ex[0] - 3, 1, fr); }
    if (D.scarf) { R(g.tx, g.ty - 1, g.tw, 3, C.o); R(g.tx + 1, g.ty - 1, g.tw - 2, 2, D.scarf[1]); R(g.tx + g.tw - 5, g.ty + 1, 3, 6, C.o); R(g.tx + g.tw - 4, g.ty + 1, 1, 5, D.scarf[1]); }
    if (D.bag) { R(g.aR + 2, g.ty + 4, 5, 6, C.o); R(g.aR + 3, g.ty + 5, 3, 4, D.bag[1]); R(g.aR + 1, g.ty, 1, 5, D.bag[2]); }
  }
  // a hat on the map: a cap, a beanie, a Santa hat or a witch hat (dx: Keegan's head sits a pixel to the right)
  function mapHat(D, dx) {
    var h = D.hat, k = D.hatKind;
    if (k === 'beanie') { E(9 + dx, 5, 7, 4, C.o); E(9 + dx, 5, 6, 3, h[1]); R(2 + dx, 6, 15, 3, C.o); R(3 + dx, 6, 13, 2, h[2]); return; }
    if (k === 'santa') { E(9 + dx, 5, 7, 4, C.o); E(9 + dx, 5, 6, 3, h[1]); R(13 + dx, 1, 4, 3, h[1]); E(17 + dx, 3, 2, 2, '#fff6ea'); R(2 + dx, 6, 15, 3, C.o); R(3 + dx, 6, 13, 2, '#fff6ea'); return; }
    if (k === 'bucket') { E(9 + dx, 4, 6, 4, C.o); E(9 + dx, 4, 5, 3, h[1]); R(1 + dx, 6, 17, 3, C.o); R(2 + dx, 7, 15, 1, h[2]); return; }
    if (k === 'witch') { for (var yy = 0; yy < 7; yy++) { R(9 + dx - Math.floor(yy / 2) - 1, -1 + yy, Math.floor(yy / 2) * 2 + 3, 1, C.o); R(9 + dx - Math.floor(yy / 2), -1 + yy, Math.floor(yy / 2) * 2 + 1, 1, h[1]); } R(0 + dx, 6, 19, 2, C.o); R(1 + dx, 6, 17, 1, h[2]); return; }
    if (dx) { R(3, 1, 14, 6, C.o); R(4, 2, 12, 4, h[1]); R(4, 2, 6, 2, h[0]); R(9, 2, 2, 1, h[2]); R(1, 6, 17, 2, C.o); R(2, 6, 15, 1, h[3]); return; }
    R(3, 1, 13, 6, C.o); R(4, 2, 11, 4, h[1]); R(4, 2, 5, 2, h[0]); R(9, 2, 2, 1, h[2]); R(2, 6, 15, 2, C.o); R(3, 6, 13, 1, h[3]);
  }
  // the back of the head, for each hairstyle (and a cap's crown from behind)
  function sarahBack(D) {
    var st = D ? SARAH_HAIR[D.hair] || 'bun' : 'bun', H = C.sHair;
    if (st === 'long') { R(3, 13, 13, 12, C.o); R(4, 13, 11, 11, H[2]); R(4, 13, 4, 10, H[1]); }
    if (st === 'pony') { R(8, 12, 3, 11, C.o); R(9, 12, 1, 10, H[1]); }
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, H[2]); E(7, 9, 4, 3, H[1]);
    if (st === 'bob') { R(3, 13, 13, 4, C.o); R(4, 13, 11, 3, H[2]); R(4, 13, 4, 3, H[1]); }
    else if (st !== 'long') [[4, 16], [9, 17], [14, 16]].forEach(function (p, i) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, i === 1 ? H[2] : H[1]); });
    if (st === 'pony') { R(8, 14, 3, 1, '#7fa7a0'); R(8, 15, 3, 8, C.o); R(9, 15, 1, 7, H[1]); }
    if (st === 'bun' && !(D && D.hat)) { E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, H[1]); }
    if (D && D.hat) { var h = D.hat; R(3, 1, 13, 7, C.o); R(4, 2, 11, 5, h[1]); R(4, 2, 4, 2, h[0]); R(7, 6, 5, 1, '#d9d2c6'); }
  }
  function keeganBack(D) {
    var KH = D ? D.H : C.kHair, bald = D && D.hair === 'bald';
    E(10, 11, 8, 8, C.o); E(10, 11, 7, 7, bald ? C.sk[1] : KH[1]); E(8, 8, 4, 3, bald ? C.sk[0] : KH[0]);
    if (D && D.hat) { var h = D.hat; R(3, 1, 14, 8, C.o); R(4, 2, 12, 6, h[1]); R(4, 2, 5, 2, h[0]); R(7, 7, 6, 1, '#d9d2c6'); }
  }
  function sarahSprite(c, x, y, s, t, glasses, outfit, style, arms, D) {
    at(c, x, y, s); var st = D ? SARAH_HAIR[D.hair] || 'bun' : style || 'bun';
    if (st === 'bun') { E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]); }   // pinned-up curls
    if (st === 'bob') { E(4, 4, 2, 2, C.o); E(9, 2, 3, 2, C.o); E(14, 4, 2, 2, C.o); E(4, 4, 1, 1, C.sHair[1]); E(9, 2, 2, 1, C.sHair[1]); E(14, 4, 1, 1, C.sHair[2]); }
    if (st === 'pony') { [[15, 5], [17, 9], [17, 13], [16, 17]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k % 2 ? C.sHair[2] : C.sHair[1]); }); R(15, 3, 2, 2, '#7fa7a0'); }
    if (st === 'long') { R(1, 8, 17, 19, C.o); R(2, 8, 15, 18, C.sHair[2]); R(2, 9, 5, 16, C.sHair[1]); }
    E(9, 10, 8, 8, C.o); E(9, 10, 7, 7, C.sHair[2]); E(7, 8, 5, 4, C.sHair[1]);
    if (st !== 'pony') [[2, 15], [5, 17], [13, 17], [16, 15]].forEach(function (p, k) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); });
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, C.sk[1]); E(8, 10, 3, 3, C.sk[0]);
    R(4, 5, 11, 3, C.sHair[2]); R(5, 5, 4, 1, C.sHair[1]); R(9, 5, 1, 2, C.sk[1]); R(3, 7, 2, 7, C.sHair[2]); R(14, 7, 2, 7, C.sHair[3]);
    if (arms === 'phone') { R(6, 11, 2, 1, C.o); R(11, 11, 2, 1, C.o); R(6, 10, 2, 1, C.sk[2]); R(11, 10, 2, 1, C.sk[2]); }   // eyes lowered to the screen
    else { R(6, 10, 2, 2, C.o); R(11, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(11, 10, 1, 1, '#fff'); }
    if (glasses) { R(5, 9, 4, 1, C.glass); R(10, 9, 4, 1, C.glass); R(5, 12, 4, 1, C.glass); R(10, 12, 4, 1, C.glass); }
    R(5, 13, 1, 1, C.blush); R(13, 13, 1, 1, C.blush); R(8, 14, 3, 1, C.lip); R(4, 14, 1, 2, C.gold); R(14, 14, 1, 2, C.gold);
    if (D) { // dressed from her Style outfit (spec 002, part F)
      dressBody('sarah', D, arms);
      if (st === 'long') { [[3, 19], [3, 23], [15, 19], [15, 23]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); }); }
      if (D.hat) mapHat(D, 0);
      return;
    }
    if (outfit === 'orange') { // ORANGE ROCKS tee
      R(3, 17, 13, 11, C.o); R(4, 17, 11, 10, C.orange[1]); R(4, 17, 3, 9, C.orange[0]); R(12, 18, 3, 9, C.orange[2]); R(8, 17, 3, 1, C.orange[3]);
      R(6, 20, 7, 1, '#fff8ee'); R(6, 22, 7, 1, '#fff8ee'); R(7, 21, 5, 1, C.orange[2]);
      if (arms === 'phone') phoneArms(C.orange[0], C.orange[2], C.sk[1], C.sk[2]);
      else { R(2, 18, 2, 9, C.o); R(2, 18, 1, 3, C.orange[0]); R(2, 21, 1, 5, C.sk[1]); R(15, 18, 2, 9, C.o); R(16, 18, 1, 3, C.orange[2]); R(16, 21, 1, 5, C.sk[2]); }
    } else {
    // rose flower cardigan over cream
    R(3, 17, 13, 11, C.o); R(4, 17, 11, 10, '#b9505a'); R(4, 17, 5, 9, '#c9636b'); R(8, 17, 3, 6, '#f3ead8');
    R(5, 20, 2, 2, '#e7a9c4'); R(12, 19, 2, 2, '#c8a6d8'); R(11, 24, 2, 2, '#f0b3c4'); R(5, 24, 1, 1, '#e8b85a');
    if (arms === 'phone') phoneArms('#c9636b', '#9e4049', '#c9636b', '#9e4049');
    else { R(2, 18, 2, 9, C.o); R(2, 18, 1, 8, '#c9636b'); R(15, 18, 2, 9, C.o); R(16, 18, 1, 8, '#9e4049'); }
    }
    if (arms !== 'phone') { R(2, 26, 2, 2, C.sk[1]); R(15, 26, 2, 2, C.sk[2]); R(2, 27, 1, 1, C.nail); }
    // straight jeans and tan boots
    R(4, 27, 11, 8, C.o); R(5, 27, 4, 7, C.jeans[0]); R(10, 27, 4, 7, C.jeans[1]); R(9, 28, 1, 6, C.jeans[2]);
    R(4, 34, 5, 4, C.o); R(5, 34, 3, 3, C.boot[0]); R(5, 37, 4, 1, C.boot[2]); R(10, 34, 5, 4, C.o); R(10, 34, 3, 3, C.boot[1]); R(10, 37, 4, 1, C.boot[2]);
    if (st === 'long') { [[3, 19], [3, 23], [15, 19], [15, 23]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); }); }
  }
  // doomscrolling (spec 006, idle Sarah and her phone): elbows in at her sides, forearms up, both hands holding the phone at
  // chest height with its screen toward her, so from the front you see the back of the phone between her hands
  function phoneArms(lit, shade, lit2, shade2) {
    R(2, 18, 2, 6, C.o); R(2, 18, 1, 5, lit); R(15, 18, 2, 6, C.o); R(16, 18, 1, 5, shade);          // upper arms, elbows at the waist
    R(3, 22, 5, 3, C.o); R(3, 23, 4, 1, lit2); R(12, 22, 5, 3, C.o); R(13, 23, 4, 1, shade2);        // forearms coming in to the chest
    R(7, 21, 2, 3, C.o); R(7, 22, 2, 1, C.sk[1]); R(11, 21, 2, 3, C.o); R(11, 22, 2, 1, C.sk[2]);    // her two hands
    R(8, 19, 4, 6, C.o); R(9, 20, 2, 4, '#5a4650'); R(9, 20, 2, 1, '#7a6670');                      // the phone's back, held upright
    R(8, 22, 1, 1, C.sk[1]); R(11, 22, 1, 1, C.sk[2]);                                             // fingers round its edges
  }
  function keeganSprite(c, x, y, s, t, capOn, D) {
    at(c, x, y, s);
    var KH = D ? D.H : C.kHair, bald = D && D.hair === 'bald', hat = D ? D.hat : null; if (D) capOn = !!hat;
    if (D && D.hair === 'crop' && !capOn) { E(10, 7, 8, 6, C.o); E(10, 7, 7, 5, KH[1]); }   // a short crop: a little more on top
    E(10, 10, 8, 9, C.o);
    if (!capOn) { E(10, 10, 7, 8, bald ? C.sk[1] : KH[1]); R(6, 3, 5, 1, bald ? C.sk[0] : KH[0]); }
    E(10, 12, 7, 7, C.sk[1]); E(8, 11, 4, 4, C.sk[0]); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]);
    if (capOn && hat) mapHat(D, 1);
    else if (capOn) { R(3, 1, 14, 6, C.o); R(4, 2, 12, 4, C.cap[1]); R(4, 2, 6, 2, C.cap[0]); R(1, 6, 17, 2, C.o); R(2, 6, 15, 1, C.brim); R(8, 2, 4, 3, '#2f4a63'); }
    else if (!bald) { R(4, 5, 12, 1, KH[1]); R(4, 6, 3, 1, KH[1]); R(13, 6, 3, 1, KH[1]); R(3, 7, 2, 2, KH[2]); R(15, 7, 2, 2, KH[2]); } // buzz-cut hairline with temples, no band across the forehead
    else { R(6, 4, 3, 1, '#fff1e2'); R(3, 7, 2, 2, C.sk[2]); R(15, 7, 2, 2, C.sk[2]); }   // bald: a little shine
    R(6, 10, 2, 2, C.o); R(12, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(12, 10, 1, 1, '#fff');
    // beard
    R(3, 12, 14, 6, C.o); R(4, 18, 12, 1, C.o); R(4, 12, 12, 6, C.beard[1]); R(4, 12, 4, 3, C.beard[0]); R(12, 15, 3, 3, C.beard[2]);
    R(8, 15, 4, 1, '#b86a62'); R(10, 13, 1, 1, C.sk[2]);
    if (D) { dressBody('keegan', D, null); return; }   // dressed from his Style outfit (spec 002, part F)
    // flannel over a white tee
    R(2, 19, 16, 13, C.o);
    at(c, x, y, s); c.save(); c.beginPath(); c.rect(x + 3 * s, y + 19 * s, 14 * s, 12 * s); c.clip(); plaid(0, 19, 20, 13); c.restore();
    R(8, 19, 4, 11, C.tee); R(11, 20, 1, 10, C.teeSh); R(7, 19, 1, 11, C.flannel[3]); R(12, 19, 1, 11, C.flannel[3]);
    R(0, 20, 2, 10, C.o); R(0, 20, 1, 9, C.flannel[1]); R(18, 20, 2, 10, C.o); R(19, 20, 1, 9, C.flannel[2]);
    R(0, 29, 2, 2, C.sk[1]); R(18, 29, 2, 2, C.sk[2]); R(18, 30, 1, 1, C.kNail);
    // jean shorts, legs, Converse high-tops
    R(4, 31, 12, 5, C.o); R(5, 31, 5, 4, C.denim[0]); R(10, 31, 5, 4, C.denim[1]); R(10, 32, 1, 3, C.denim[2]);
    R(5, 36, 4, 3, C.sk[1]); R(11, 36, 4, 3, C.sk[2]);
    R(4, 38, 6, 4, C.o); R(5, 38, 4, 2, C.shoe); R(5, 41, 5, 1, C.sole); R(10, 38, 6, 4, C.o); R(11, 38, 4, 2, C.shoeSh); R(10, 41, 5, 1, C.sole);
  }
  var LPAL = {
    o: '#3b2f33', D: '#4d474d', d: '#625b61', g: '#7f787d', G: '#9d969a', H: '#b5aeb1',
    w: '#f6f2ee', W: '#ddd5d2', V: '#c4bab8', p: '#eea2ab', n: '#e2828f', e: '#b8c24a', E: '#7d8a2a', k: '#2b2226'
  };
  // Map sprites, 1 char = 1 px. '.' is clear.
  var LSIT = [
    '...o.........o...',
    '..oGo.......odo..',
    '..oGpo.....opdo..',
    '.oGgpooooooopgdo.',
    '.oGGgggggwgggggo.',
    '.oGggggwwwgggggo.',
    '.oGgkeggwwwggekgo',
    '.ogggggwwwwgggddo',
    '.owwgggwwnwwgggwo',
    '..owwwwwwowwwwwo.',
    '...oowwwwwwwwoo..',
    '..odgwwwwwwwwgdo.',
    '.oGggwwwwwwwwggdo',
    '.oGggwwwwwwwwgdo.',
    '.oGgwwwWwwWwwgddo',
    '.oggwwwWwwWwwgddoo',
    '.oggwwwWwwWwwgddogo',
    '.odgwwWWwwWWwddoddo',
    '..odwwwwowwwwdoooo.',
    '...ooooo.ooooo.....'
  ];
  var LLOAF = [
    '..............o.......o.',
    '.............oGo.....odo',
    '.............oGpooooopdo',
    '....oooooooooGggggwggggo',
    '...oGGGGgggggGggggwwgggo',
    '..oGgGggggdggGgkegwwgekd',
    '.oGggggdggggddggggwwwggo',
    '.oGgggggggggggdgwwwnwwwo',
    'oodggggggggggdddowwowwo.',
    'ogodgggggggggdddwwwwwwo.',
    'oddogwwgggggdddwwwWwwwo.',
    '.ooodwwWdddddddWwwwWwwo.',
    '....ooooooooooooooooooo.'
  ];
  var LCURL = [ // asleep, paws over his face
    '.......ooooooooo.......',
    '.....ooGGGggggggoo.....',
    '....oGGgggggggggddo....',
    '...oGggggdgggggggdo.o..',
    '..oGgggggggggggggddoGo.',
    '..oGggggggggwwwgggdopo.',
    '.oGgggggggwwwwwwwggggo.',
    '.oGggggggwwwWwwwwwgggo.',
    '.ogggggggwwwwwwnwwgggo.',
    '.odggddddwwWwwwwwggddo.',
    'oddddgggddwwwwwwwddddo.',
    'oDdddgggggdddddddddddo.',
    '.oDDddddddddddddddddo..',
    '..ooooooooooooooooo....'
  ];
  var RPAL = {
    o: '#4a2a1e', D: '#8f4a1f', d: '#b8642a', g: '#d9853f', G: '#eaa35e', H: '#f4c088',
    w: '#fbf6ef', W: '#e6dbd0', V: '#cfc1b4', p: '#eea2ab', n: '#d98a8a', e: '#c9dba0', E: '#94a96a', k: '#2b2226',
    r: '#d2363c', R: '#9e2128', q: '#ec6a6e', s: '#dfe4e8', S: '#9aa3ab'
  };
  var RSIT = [
    '....o...........o....',
    '...oGo.........odo...',
    '...oGpo.......opdo...',
    '..oGgpoooooooooopgdo.',
    '.oGGgdggggwggdggggdo.',
    '.oGggggggggwgggggggdo',
    '.oGgkeggggwggggekgdo.',
    '.oGggggggwwwwwgggggdo',
    '.oggggwwwwnwwwwggddo.',
    '..oggwwwwwowwwwwggo..',
    '...ooggwwwwwwwggoo...',
    '..oGgggwwwwwwwgggdo..',
    '.oGggdgwwwwwwwgdggdo.',
    '.oGgggdwwwwwwwdgggdo.',
    'oGgdgggwwwwwwwgggdgdo',
    'oGgggdgwwwwwwwgdgggdo',
    'oGggggg' + 'wwWwwWww' + 'gggddo',
    'ogggggd' + 'wwWwwWww' + 'dgggdo',
    'odggggd' + 'wwWwwWww' + 'dggddo',
    'oddgggd' + 'wwwwowww' + 'dddo..',
    '.oDdGgdddooodddgGdDo.',
    '..ooooooo...ooooooo..'
  ];
  // fix row 5 and 7 to 21 wide
  RSIT[5] = '.oGggggggg' + 'w' + 'gggggggdo' + '.';
  RSIT[7] = '.oGggggg' + 'wwwww' + 'gggggdo' + '.';
  function bowSprite(c, x, y, s, cx, cy) { // bowtie on a sprite, centered on pixel cx, cy
    var B = ['rr.....rr', 'qrrr.rrrR', 'rrRRrRRrR', 'rrrr.rrrR', 'RR.....RR'];
    var Bf = ['RR', 'q'];
    for (var j = 0; j < 3; j++) for (var i = 0; i < 9; i++) {
      var ch = ['rrr.r.rrr', 'qrRrrrRrR', 'rRR.r.RRR'][j][i]; if (ch === '.') continue;
      c.fillStyle = RPAL[ch]; c.fillRect(x + (cx - 4 + i) * s, y + (cy - 1 + j) * s, s, s);
    }
    c.fillStyle = RPAL.s; c.fillRect(x + cx * s, y + (cy + 2) * s, s, s);
  }
  function ralphLoaf(c, X, Y, S, bow) {
    function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(X + x * S, Y + y * S, w * S, h * S); }
    function E(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); R(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
    E(17, 10, 10, 7, RPAL.o); E(17, 10, 9, 6, RPAL.g); E(15, 7, 7, 3, RPAL.G); E(17, 14, 8, 2, RPAL.d);
    for (var i = 10; i < 24; i += 4) { R(i, 5, 1, 3, RPAL.d); R(i + 1, 9, 1, 3, RPAL.d); }
    R(6, 14, 6, 2, RPAL.o); R(7, 14, 4, 1, RPAL.g); R(8, 14, 1, 1, RPAL.D); R(10, 14, 1, 1, RPAL.D); // ringed tail curled in front
    // head
    E(26, 7, 7, 6, RPAL.o); E(26, 7, 6, 5, RPAL.g); E(25, 5, 4, 3, RPAL.G);
    R(21, 0, 1, 1, RPAL.o); R(20, 1, 3, 1, RPAL.o); R(21, 1, 1, 1, RPAL.G); R(20, 2, 3, 1, RPAL.o); R(21, 2, 1, 1, RPAL.p);
    R(30, 0, 1, 1, RPAL.o); R(29, 1, 3, 1, RPAL.o); R(30, 1, 1, 1, RPAL.d); R(29, 2, 3, 1, RPAL.o); R(30, 2, 1, 1, RPAL.p);
    R(26, 3, 1, 5, RPAL.w); E(26, 9, 3, 2, RPAL.w); R(26, 8, 1, 1, RPAL.n);
    R(23, 6, 1, 1, RPAL.k); R(24, 6, 1, 1, RPAL.e); R(28, 6, 1, 1, RPAL.e); R(29, 6, 1, 1, RPAL.k);
    E(23, 13, 4, 3, RPAL.w); E(22, 15, 3, 1, RPAL.o); R(20, 15, 3, 1, RPAL.w); R(24, 15, 3, 1, RPAL.w); // bib and white paws
    if (bow) bowSprite(c, X, Y, S, 25, 12);
  }


  function sprite(c, rows, x, y, s, pal) {
    for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) {
      var ch = rows[j][i]; if (ch === '.' || !pal[ch]) continue;
      c.fillStyle = pal[ch]; c.fillRect(x + i * s, y + j * s, s, s);
    }
  }
  var CACHE = {}, CACHED = 0;
  function canvas(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  // the base drawing of each person, front and back, cached
  // look: a dressed outfit (SS.wearDesc), or nothing for the people-v1 drawing as approved
  function lk(look) { return look ? look.k || look : ''; }
  function base(who, back, look, arms) {
    var k = who + (back ? 'B' : 'F') + lk(look) + (arms || ''), D = look && typeof look === 'object' ? look : null;
    if (CACHE[k]) return CACHE[k];
    if (++CACHED > 600) { CACHE = {}; CACHED = 0; }   // a long session of restyling never grows without end
    var W = who === 'sarah' ? 20 : 22, H = who === 'sarah' ? 40 : 44, cv = canvas(W, H), c = cv.getContext('2d');
    var drawIt = function (cc, DD) { if (who === 'sarah') sarahSprite(cc, 1, 2, 1, 0, false, look === 'orange' ? 'orange' : null, 'bun', arms, DD); else keeganSprite(cc, 1, 2, 1, 0, false, DD); };
    drawIt(c, D);
    // patterns (spec 002, part C): the outfit again with the patterned part in key colors, then the pattern over its pixels
    if (D && D.pats) D.pats.forEach(function (pt) { var kc = canvas(W, H); drawIt(kc.getContext('2d'), pt.D); SS.patternize(cv, kc, pt.name, pt.a, pt.b, 1); });
    at(c, 1, 2, 1);
    if (back) { // the back of the head: hair over the face, drawn with the sprite's own hair shapes
      at(c, 1, 2, 1);
      if (who === 'sarah') {
        sarahBack(D);
        if (arms === 'phone') { var tr = D ? topRamp(D) : ['#c9636b', '#b9505a']; R(7, 19, 6, 7, tr[1]); R(7, 19, 3, 7, tr[0]); if (!D) R(8, 23, 3, 1, '#e7a9c4'); }   // from behind, her back hides the phone
      } else { keeganBack(D); R(4, 17, 12, 2, C.sk[2]); R(4, 17, 12, 1, C.o); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); }
    }
    CACHE[k] = cv; return cv;
  }
  // a pose, built from the base drawing: walk frames lift one leg and bob the body a pixel (art-style.md, Animation: 4 beats)
  function posed(who, pose, back, look, arms) {
    var k = who + pose + (back ? 'B' : 'F') + lk(look) + (arms || '');
    if (CACHE[k]) return CACHE[k];
    var b = base(who, back, look, arms), W = b.width, H = b.height, hip = who === 'sarah' ? 29 : 33, cv = canvas(W, H), c = cv.getContext('2d'), mid = Math.floor(W / 2);
    if (pose === 'walk1' || pose === 'walk2') {
      c.drawImage(b, 0, 0, W, hip, 0, 1, W, hip);
      var lift = pose === 'walk1' ? 0 : mid;
      c.drawImage(b, 0, hip, mid, H - hip, 0, hip - (lift === 0 ? 1 : 0), mid, H - hip);
      c.drawImage(b, mid, hip, W - mid, H - hip, mid, hip - (lift === mid ? 1 : 0), W - mid, H - hip);
    } else if (pose === 'sit') { // lowered onto a seat: the legs fold forward under the body
      c.drawImage(b, 0, 0, W, hip, 0, 6, W, hip);
      c.drawImage(b, 0, H - 5, W, 5, 0, H - 5, W, 5);
      c.drawImage(b, 0, hip, W, 3, 0, hip + 5, W, 2);
    } else c.drawImage(b, 0, 0);
    CACHE[k] = cv; return cv;
  }
  // ---------- sitting (Keegan, Nov 29; mockups/sit-v1; bible, Homes and people, Sitting) ----------
  // Sitting people stay the size they stand: the body down to the hips exactly as drawn, then for each seat its own legs.
  //   front: a short lap with the thigh tops lit, two knees, short shins straight down, the standing feet under them. The
  //          legs drop a fixed 12 rows (Keegan) or 11 (Sarah), whatever the seat's height.
  //   back:  at a desk or table, facing it: the back of the head and shirt, elbows out, hands hidden on the desk, no legs.
  //   low:   on a floor cushion or rug: cross-legged, knees out wide, a shoe at each knee.
  var HIP = { sarah: 29, keegan: 33 };
  var BODY = SS.SIT_BODY = {
    keegan: { W: 22, H: 44, hip: 33, x0: 5, x1: 17, mid: 11, pants: C.denim, bare: true, feet: 40, shin: 39, drop: 12 },
    sarah: { W: 20, H: 40, hip: 29, x0: 5, x1: 16, mid: 10, pants: C.jeans, bare: false, feet: 36, shin: 34, drop: 11 }
  };
  function frontSit(who, look, arms) {
    var k0 = 'sitF' + who + lk(look) + (arms || ''); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], st = base(who, false, look, arms), P = b.pants, feetH = b.H - b.feet, drop = b.drop, bare = b.bare, hi = b.bare ? '#d2e2f0' : '#8aa6c8';
    if (look && look.k) { var lw = legWear(look); P = lw.r.slice(1); bare = lw.bare; hi = lw.r[0]; }   // dressed from Style (part F)
    var k = canvas(b.W, b.hip + drop), c = k.getContext('2d');
    c.drawImage(st, 0, 0, b.W, b.hip, 0, 0, b.W, b.hip);            // head and body down to the hips, as drawn
    at(c, 0, 0, 1);
    var h = b.hip, L = b.x0, Rr = b.x1, m = b.mid;
    R(L - 1, h - 1, Rr - L + 2, 5, C.o);                                      // the lap: thighs coming toward you, a short band
    R(L, h - 1, m - L, 3, P[0]); R(m + 1, h - 1, Rr - m - 1, 3, P[1]);
    R(L, h - 1, m - L - 1, 1, hi); R(m + 1, h - 1, Rr - m - 2, 1, P[0]);   // light along the thigh tops
    R(m, h, 1, 2, P[2]);
    R(L, h + 2, m - L, 1, P[1]); R(m + 1, h + 2, Rr - m - 1, 1, P[2]);
    var shinTop = h + 4, feetTop = h + drop - feetH, n = feetTop - shinTop;   // knees, shins straight down, the feet side by side
    for (var i = 0; i < n + 1; i++) c.drawImage(st, 0, b.shin, b.W, 1, 0, shinTop + i, b.W, 1);
    c.drawImage(st, 0, b.feet, b.W, feetH, 0, feetTop, b.W, feetH);
    if (bare) { R(5, shinTop, 5, 2, C.o); R(6, shinTop, 3, 1, C.sk[0]); R(11, shinTop, 5, 2, C.o); R(12, shinTop, 3, 1, C.sk[1]); R(6, shinTop + 1, 3, 1, C.sk[1]); R(12, shinTop + 1, 3, 1, C.sk[2]); }
    else { R(6, shinTop, 3, 1, hi); R(11, shinTop, 3, 1, P[0]); R(m - 1, shinTop, 1, n, C.o); }   // knee highlights
    CACHE[k0] = k; return k;
  }
  function backSit(who, look) {
    var k0 = 'sitB' + who + lk(look); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], k = canvas(b.W + 4, b.hip + 3), c = k.getContext('2d'), D = look && look.k ? look : null;
    at(c, 3, 2, 1);
    if (D) { // dressed from Style (part F): the back of the top (or coat or dress), elbows out, the back of the hair
      var g = GEO[who], tr = topRamp(D), Lw = legWear(D).r, flan = !D.coat && !D.dress && D.top && D.top.kind === 'flannel', sx = g.tx, sw2 = g.tw, y0 = g.ty - 1;
      R(sx, y0, sw2, g.lY - y0 + 2, C.o);
      if (flan) { c.save(); c.beginPath(); c.rect(3 + sx + 1, 2 + y0 + 1, sw2 - 2, g.lY - y0); c.clip(); plaid(0, y0, 22, g.lY - y0 + 1, D.top.p); c.restore(); }
      else { R(sx + 1, y0 + 1, sw2 - 2, g.lY - y0, tr[1]); R(sx + 1, y0 + 1, 3, g.lY - y0 - 1, tr[0]); R(sx + sw2 - 4, y0 + 2, 3, g.lY - y0 - 1, tr[2]); }
      if (D.dress && !D.coat) { R(sx + 1, y0 + 1, sw2 - 2, 2, C.sk[1]); R(sx + 2, y0 + 1, 1, 2, tr[2]); R(sx + sw2 - 3, y0 + 1, 1, 2, tr[2]); }
      var arm = D.coat ? D.coat : flan ? D.top.p : D.dress ? [C.sk[1], C.sk[1], C.sk[2], C.sk[3]] : tr;
      R(sx - 2, y0 + 2, 3, 7, C.o); R(sx - 1, y0 + 2, 1, 6, arm[1]); R(sx - 2, y0 + 8, 3, 1, arm[2]);   // elbows out, forearms forward onto the desk
      R(sx + sw2 - 1, y0 + 2, 3, 7, C.o); R(sx + sw2, y0 + 2, 1, 6, arm[2]); R(sx + sw2 - 1, y0 + 8, 3, 1, arm[3] || arm[2]);
      if (who === 'keegan') { keeganBack(D); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); R(1, 10, 1, 3, C.o); R(18, 10, 1, 3, C.o); R(5, 17, 10, 1, C.sk[2]); }
      else { sarahBack(D); R(3, 14, 1, 2, C.gold); R(15, 14, 1, 2, C.gold); }
      R(g.lX, g.lY, g.lW, 2, C.o); R(g.lX + 1, g.lY, g.lW - 2, 1, Lw[2]);
      CACHE[k0] = k; return k;
    }
    if (who === 'keegan') {
      R(2, 18, 16, 15, C.o);                                                 // the back of the flannel, the tee's collar at the neck
      c.save(); c.beginPath(); c.rect(5, 21, 14, 13); c.clip(); plaid(0, 19, 20, 14); c.restore();
      R(3, 19, 14, 1, C.flannel[3]); R(7, 18, 6, 1, C.tee);
      R(3, 19, 2, 10, 'rgba(255,255,255,.10)');
      R(-1, 20, 3, 8, C.o); R(0, 20, 1, 7, C.flannel[1]); R(-1, 27, 3, 1, C.flannel[2]);   // elbows out, forearms forward onto the desk
      R(18, 20, 3, 8, C.o); R(19, 20, 1, 7, C.flannel[2]); R(18, 27, 3, 1, C.flannel[3]);
      E(10, 10, 8, 9, C.o); E(10, 10, 7, 8, C.kHair[1]); E(8, 7, 4, 3, C.kHair[0]); R(13, 13, 2, 3, C.kHair[2]);   // the back of his head
      R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); R(1, 10, 1, 3, C.o); R(18, 10, 1, 3, C.o);
      R(5, 17, 10, 1, C.sk[2]); R(6, 16, 8, 1, C.kHair[2]);
      R(4, 31, 12, 2, C.o); R(5, 31, 10, 1, C.denim[1]); R(10, 31, 5, 1, C.denim[2]);
    } else {
      var top = look === 'orange' ? [C.orange[1], C.orange[0], C.orange[2], C.orange[3]] : ['#b9505a', '#c9636b', '#9e4049', '#7e3039'];
      R(3, 17, 13, 11, C.o); R(4, 17, 11, 10, top[0]); R(4, 17, 5, 9, top[1]);   // the back of her top (the cardigan's crochet flowers)
      if (look !== 'orange') { R(6, 21, 2, 2, '#e7a9c4'); R(11, 20, 2, 2, '#c8a6d8'); R(10, 24, 2, 2, '#f0b3c4'); }
      R(1, 18, 3, 7, C.o); R(2, 18, 1, 6, top[1]); R(1, 24, 3, 1, top[2]);
      R(15, 18, 3, 7, C.o); R(16, 18, 1, 6, top[2]); R(15, 24, 3, 1, top[3]);
      E(9, 11, 7, 7, C.o); E(9, 11, 6, 6, C.sHair[2]); E(7, 9, 4, 3, C.sHair[1]);   // her curls pinned up in a bun, loose curls at the nape
      [[4, 16], [9, 17], [14, 16]].forEach(function (p, i) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, i === 1 ? C.sHair[2] : C.sHair[1]); });
      E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]); R(7, 5, 5, 1, '#7fa7a0');
      R(3, 14, 1, 2, C.gold); R(15, 14, 1, 2, C.gold);
      R(4, 27, 11, 2, C.o); R(5, 27, 9, 1, C.jeans[1]);
    }
    CACHE[k0] = k; return k;
  }
  var LOW = {
    keegan: ['......oooooooooooooooooooo......', '....ooaaaaaaaaaaobbbbbbbbboo....', '..oosaaaaaaaaaaaobbbbbbbbbbtoo..', '.osssssssssssssttttttttttttttto.', '.owwwyoootttttttttttttttooyxxxo.', '..ooooo..oooooooooooooooo.ooooo.'],
    sarah: ['......oooooooooooooooooo......', '....ooaaaaaaaaaoabbbbbbbboo...', '..ooaaaaaaaaaaaobbbbbbbbbboo..', '.oaaaaaabbbbbbbbbbbbbbbbbbbbo.', '.owwwyoocccccccccccccccoyxxxo.', '..ooooo.ooooooooooooooo.oooo..']
  };
  function lowSit(who, look, arms) {
    var k0 = 'sitL' + who + lk(look) + (arms || ''); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], st = base(who, false, look, arms), map = LOW[who], k = canvas(map[0].length, b.hip + map.length - 1), c = k.getContext('2d'), o = (map[0].length - b.W) / 2;
    c.drawImage(st, 0, 0, b.W, b.hip, o, 0, b.W, b.hip);
    var K = who === 'keegan', P = b.pants;
    var col = { o: C.o, a: P[0], b: P[1], c: P[2], s: C.sk[1], t: C.sk[2], w: K ? C.shoe : C.boot[0], x: K ? C.shoeSh : C.boot[1], y: K ? C.sole : C.boot[2] };
    if (look && look.k) { // dressed from Style (part F): the pants (or a skirt over bare shins) and the shoes
      var lw = legWear(look), sh = look.shoes ? look.shoes.r : [C.sk[0], C.sk[1], C.sk[2], C.sk[3]];
      col.a = lw.r[1]; col.b = lw.r[2]; col.c = lw.r[3]; if (!lw.bare) { col.s = lw.r[1]; col.t = lw.r[2]; } col.w = sh[1]; col.x = sh[2]; col.y = sh[3];
    }
    map.forEach(function (row, j) { for (var i = 0; i < row.length; i++) { var ch = row[i]; if (ch !== '.') { c.fillStyle = col[ch]; c.fillRect(i, b.hip - 1 + j, 1, 1); } } });
    c.fillStyle = look && look.k ? legWear(look).r[0] : K ? '#d2e2f0' : '#8aa6c8'; c.fillRect(7, b.hip, 6, 1);
    CACHE[k0] = k; return k;
  }
  // what an action pose needs from the map drawing (poses.js): the dressed figure, the parts' places and colors
  SS.SPR = { base: function (who, back, look, arms) { return base(who, back, look, arms); }, GEO: GEO, C: C, BODY: BODY, legWear: function (D) { return legWear(D); }, topRamp: function (D) { return topRamp(D); },
    sleeve: function (D) { var T = D.top, Dr = D.dress, Cc = D.coat, tk = Dr ? 'dress' : T ? T.kind : 'tee', topR = Dr || (T ? T.r : UNDER), coatArms = !!Cc && D.coatArms !== false;
      var longS = coatArms || (Dr ? D.dressSleeve === 'long' : (T ? T.sleeve === 'long' : false) || tk === 'flannel' || tk === 'hoodie'), bare = !coatArms && (Dr ? D.dressSleeve === 'none' : !!(T && T.sleeve === 'none'));
      var sl = coatArms ? Cc : (tk === 'flannel' ? [T.p[1], T.p[1], T.p[2]] : !Dr && T && T.s ? T.s : topR); return { longS: longS, bare: bare, lit: bare ? C.sk[1] : sl[0], sh: bare ? C.sk[2] : sl[2], mid: bare ? C.sk[1] : sl[1] }; },
    frontSit: function (who, look, arms) { return frontSit(who, look, arms); }, backSit: function (who, look) { return backSit(who, look); }, canvas: function (w, h) { return canvas(w, h); } };
  SS.sitImg = function (who, mode, look, arms) { return mode === 'back' ? backSit(who, look) : mode === 'low' ? lowSit(who, look, arms) : frontSit(who, look, arms); };
  SS.person = function (c, who, x, y, o) {
    o = o || {};
    if (SS.NEIGHBOR_INFO && SS.NEIGHBOR_INFO[who]) { SS.neighbor(c, who, x, y, o); return; }   // the neighbors (neighbors.js)
    if (SS.VISITORS && SS.VISITORS[who] && SS.drawVisitorMap) { var vm = SS.drawVisitorMap(c, who, x, y, o); if (vm !== null) return vm; }   // a real person or one she made, at a party (people.js)
    if (!o.act || o.act.kind === 'eat') { var at = SS.artMapPerson(c, who, x, y, o); if (at !== null) return at; }   // PixelLab layers (spec 012), when every layer has a picture
    if (SS.artMapPose) { var pa = SS.artMapPose(c, who, x, y, o); if (pa !== null) return pa; }   // an action pose picture (B with recolor), when it has one
    if (SS.zseen) SS.zseen('code-person');
    if (o.act && o.act.kind !== 'eat' && SS.poseImg) { // an action pose (poses.js): kneel, or one of the hugging pair
      var pi = SS.poseImg(who, o.look, o.act);
      if (pi) {
        var pdx = Math.round(x - pi.width / 2 + (o.act.sx || 0)), pdy = Math.round(y - pi.height + 2);
        c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
        if (o.flip) { c.save(); c.translate(pdx + pi.width, pdy); c.scale(-1, 1); c.drawImage(pi, 0, 0); c.restore(); } else c.drawImage(pi, pdx, pdy);
        SS.lastTop = pdy + 2 + (o.act.kind === 'kneel' ? SS.POSE_KNEEL : 0); return SS.lastTop;
      }
    }
    var pose = o.pose || 'stand', img;
    if (pose === 'lie') { // lying down: the drawing turned on its side, head toward the pillow
      img = posed(who, 'stand', false, o.look, o.arms);
      c.save(); c.translate(Math.round(x), Math.round(y)); c.rotate(-Math.PI / 2 * (o.flip ? -1 : 1)); c.drawImage(img, -img.width / 2, -img.height + 4);
      if (o.arms === 'phone') phoneLight(c, -img.width / 2, -img.height + 4, false, 0, o.t, img.width);
      c.restore(); return;
    }
    var sit = pose === 'sit';
    if (sit) { // x, y is the seat point; the floor under it is seatH lower on the screen (spec: sitting never taller than standing)
      var mode = o.sit || ((o.seatH || 0) < 9 ? 'low' : 'front'), b = BODY[who], floorY = y + (o.seatH || 0);
      img = (o.act && /^(eat|type|game)$/.test(o.act.kind) && SS.poseSit && SS.poseSit(who, mode, o.look, o.act)) || SS.sitImg(who, mode, o.look, o.arms);   // eating at the table (poses.js)
      // the hips at standing hip height over the floor, so the head is where it is when standing (never higher)
      var sdy = mode === 'low' ? Math.round(floorY - b.hip + 1) : Math.round(floorY + 2 - b.H + (mode === 'back' ? 0 : 0));
      var sdx = Math.round(x - img.width / 2);
      if (o.flip) { c.save(); c.translate(sdx + img.width, sdy); c.scale(-1, 1); c.drawImage(img, 0, 0); if (o.arms === 'phone' && mode !== 'back') phoneLight(c, mode === 'low' ? (img.width - b.W) / 2 : 0, 0, false, 0, o.t, b.W); c.restore(); }
      else { c.drawImage(img, sdx, sdy); if (o.arms === 'phone' && mode !== 'back') phoneLight(c, sdx + (mode === 'low' ? (img.width - b.W) / 2 : 0), sdy, false, 0, o.t, b.W); }
      if (mode !== 'back' && o.t !== undefined && o.arms !== 'phone' && StudioRig.blink(o.t, who === 'sarah' ? 3 : 7)) {
        var bo = mode === 'low' ? (img.width - b.W) / 2 : 0;
        (who === 'sarah' ? [7, 12] : [7, 13]).forEach(function (e) { var px = o.flip ? sdx + img.width - bo - e - 2 : sdx + bo + e; c.fillStyle = C.sk[1]; c.fillRect(px, sdy + 12, 2, 2); c.fillStyle = C.o; c.fillRect(px, sdy + 13, 2, 1); });
      }
      SS.lastTop = sdy + 2; return sdy + 2;   // where the head starts (for bubbles and the checks)
    }
    img = posed(who, pose, o.back, o.look, o.arms);
    var bob = pose === 'stand' && o.t !== undefined && StudioRig.idle(o.t, who === 'sarah' ? 1 : 2) ? 1 : 0;
    var dx = Math.round(x - img.width / 2), dy = Math.round(y - img.height + 2 + bob), sx0 = 0;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    if (o.flip) { c.save(); c.translate(dx + img.width, dy); c.scale(-1, 1); c.drawImage(img, 0, 0); if (o.arms === 'phone') phoneLight(c, sx0, 0, o.back, 0, o.t, img.width - sx0 * 2); c.restore(); }
    else { c.drawImage(img, dx, dy); if (o.arms === 'phone') phoneLight(c, dx + sx0, dy, o.back, 0, o.t, img.width - sx0 * 2); }
    // blink (art-style.md, Animation: 150 ms every few seconds)
    if (!o.back && o.arms !== 'phone' && o.t !== undefined && StudioRig.blink(o.t, who === 'sarah' ? 3 : 7)) {
      var ex = who === 'sarah' ? [7, 12] : [7, 13], ey = 12 + (pose.indexOf('walk') === 0 ? 1 : 0);
      ex.forEach(function (e) { e += sx0; var px = o.flip ? dx + img.width - e - 2 : dx + e; c.fillStyle = who === 'sarah' ? C.sk[1] : C.sk[1]; c.fillRect(px, dy + ey, 2, 2); c.fillStyle = C.o; c.fillRect(px, dy + ey + 1, 2, 1); });
    }
    SS.lastTop = dy + 2; return dy + 2;
  };
  // the screen's soft glow on her face and the thumb flicking up the screen about once a second (from behind: a glow around her)
  function phoneLight(c, dx, dy, back, sy, t, w) {
    var P = function (x, y, ww, hh, col) { c.fillStyle = col; c.fillRect(dx + x, dy + y + sy, ww, hh); };
    // (canvas pixels: the sprite sits 1 right and 2 down in its canvas)
    if (back) { P(2, 20, 1, 3, 'rgba(190,225,255,.55)'); P(w - 3, 20, 1, 3, 'rgba(190,225,255,.55)'); P(7, 20, 6, 1, 'rgba(190,225,255,.4)'); return; }
    P(7, 15, 6, 2, 'rgba(190,225,255,.16)'); P(8, 17, 4, 1, 'rgba(190,225,255,.3)');   // her face lit from below
    P(9, 20, 4, 1, 'rgba(200,235,255,.75)');                                             // light spilling over the phone's top
    var flick = t !== undefined && (t % 1100) < 180;
    P(11, flick ? 20 : 21, 1, 1, C.sk[1]);                                               // her thumb, flicking up
  }
  // in the bath (spec 006, Bath action): sitting down in the water, so only her head, bare shoulders and arms show, her hair
  // up in a towel. (x, y) is the water line under her chin; clip is the tub's front rim as a screen polygon: nothing of her
  // is drawn below it, so the rim always stays in front of her, in every turn.
  function bathImg() {
    if (CACHE.bath) return CACHE.bath;
    var b = base('sarah', false), cv = canvas(28, 26), c = cv.getContext('2d');
    c.drawImage(b, 0, 0, 20, 20, 4, 1, 20, 20);   // her head, from the top of the bun to the chin
    at(c, 4, 1, 1);
    // a towel wrapped up over her hair
    E(10, 6, 8, 4, C.o); E(10, 6, 7, 3, '#fff6ea'); R(4, 7, 13, 1, '#e8dccd'); R(6, 5, 4, 1, '#e8dccd'); E(13, 2, 3, 2, C.o); E(13, 2, 2, 1, '#fff6ea'); R(12, 3, 2, 1, '#e8dccd');
    // bare shoulders, and her arms resting out at her sides
    R(2, 18, 15, 6, C.o); R(3, 18, 13, 6, C.sk[1]); R(3, 18, 13, 1, C.sk[2]); R(4, 19, 4, 2, C.sk[0]); R(9, 18, 1, 1, C.sk[2]);
    R(-3, 20, 6, 3, C.o); R(-2, 21, 5, 1, C.sk[1]); R(16, 20, 6, 3, C.o); R(16, 21, 5, 1, C.sk[2]);
    CACHE.bath = cv; return cv;
  }
  SS.bathPerson = function (c, x, y, o) {
    o = o || {}; var img = bathImg(), t = (o.t || 0) / 1000;
    // the bath picture (pose-bath, Dec 8): its own bubbles, on the water line, behind the rim; the code steam still rises
    if (SS.artBath && SS.artBath(c, o.who || 'sarah', x, y, o)) { bathSteam(c, x, y, t); return; }
    c.save();
    if (o.clip) { c.beginPath(); c.moveTo(o.clip[0][0], o.clip[0][1]); for (var i = 1; i < o.clip.length; i++) c.lineTo(o.clip[i][0], o.clip[i][1]); c.closePath(); c.clip(); }
    var dx = Math.round(x - 14), dy = Math.round(y - 22);
    if (o.flip) { c.save(); c.translate(dx + 28, dy); c.scale(-1, 1); c.drawImage(img, 0, 0); c.restore(); } else c.drawImage(img, dx, dy);
    // bubbles piled around her, in front of her shoulders
    [[-11, 0, 3], [-7, -1, 3], [-3, 1, 2], [2, 0, 3], [6, -1, 3], [10, 1, 2], [-9, 3, 3], [-1, 3, 3], [5, 3, 3], [12, 3, 2], [-14, 3, 2]].forEach(function (q, k) {
      var r = q[2] + (Math.sin(t * 1.3 + k) > .6 ? 1 : 0), bx = Math.round(x + q[0]), by = Math.round(y + q[1]);
      c.fillStyle = '#d9e6ee'; c.beginPath(); c.arc(bx, by + 1, r, 0, 7); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(bx, by, r, 0, 7); c.fill();
      c.fillStyle = '#cfe3f2'; c.fillRect(bx - 1, by - r + 1, 1, 1);
    });
    c.restore();
    bathSteam(c, x, y, t);
  };
  // a few bubbles drifting up, and wisps of steam (not clipped: they rise above the rim)
  function bathSteam(c, x, y, t) {
    for (var k = 0; k < 3; k++) { var ph = (t * .35 + k / 3) % 1, bx2 = Math.round(x - 8 + k * 8 + Math.sin(t * 2 + k) * 2), by2 = Math.round(y - 4 - ph * 30);
      c.globalAlpha = 1 - ph; c.strokeStyle = '#ffffff'; c.beginPath(); c.arc(bx2, by2, 1.5, 0, 7); c.stroke(); c.globalAlpha = 1; }
    for (var w = 0; w < 2; w++) { var ph2 = (t * .25 + w / 2) % 1, sx = x + (w ? 9 : -10), sy = y - 26 - ph2 * 14;
      c.fillStyle = 'rgba(255,255,255,' + (.35 * (1 - ph2)).toFixed(2) + ')';
      for (var q = 0; q < 6; q++) c.fillRect(Math.round(sx + Math.sin(ph2 * 6 + q * .9) * 2), Math.round(sy - q * 2), 1, 2); }
  }
  // a head and the top of the shoulders, for lying in bed (agents.js draws the body as a bump under the covers)
  SS.headImg = function (who, back, look) {
    var k = 'head' + who + (back ? 'B' : 'F') + lk(look); if (CACHE[k]) return CACHE[k];
    var b = base(who, back, look), h = who === 'sarah' ? 21 : 23, cv = canvas(b.width, h);
    cv.getContext('2d').drawImage(b, 0, 0, b.width, h, 0, 0, b.width, h);
    CACHE[k] = cv; return cv;
  };
  // ---------- Dot, the retired florist two doors up (bible, Visitors; drawn in mockups/visitor-v1, approved Nov 25) ----------
  var c;
  var D = { o: '#3b2430', hair: ['#f4f1f5', '#d9d3dc', '#b5adb9'], sk: ['#f6d2b8', '#e8b898', '#cf9a7c'], glass: '#a88a5a',
    card: ['#9cc1a0', '#7fa784', '#5d8565'], blouse: '#fbf4ea', skirt: ['#a8708a', '#8f5d73', '#6f4558'], shoe: '#6b4a30', scarf: ['#f39bb0', '#ffd56b'] };
  function dotSprite(X, Y, S, t, noFlowers) {
    function r(x, y, w, h, col) { c.fillStyle = col; c.fillRect(X + x * S, Y + y * S, w * S, h * S); }
    function e(cx, cy, rx, ry, col) { for (var yy = -ry; yy <= ry; yy++) { var hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (yy * yy) / (ry * ry)))); r(cx - hw, cy + yy, hw * 2 + 1, 1, col); } }
    // bun on top
    e(10, 2, 4, 2, D.o); e(10, 2, 3, 1, D.hair[1]); r(9, 1, 2, 1, D.hair[0]);
    // hair and face
    e(10, 10, 8, 8, D.o); e(10, 10, 7, 7, D.hair[1]); e(8, 8, 5, 4, D.hair[0]);
    e(10, 12, 6, 6, D.o); e(10, 12, 5, 5, D.sk[1]); e(9, 11, 3, 3, D.sk[0]);
    r(4, 6, 12, 3, D.hair[1]); r(5, 6, 5, 1, D.hair[0]); r(3, 8, 2, 6, D.hair[2]); r(15, 8, 2, 6, D.hair[2]);
    // round glasses and a kind smile
    var blink = t % 9 === 0;
    [[6, 10], [11, 10]].forEach(function (g) { r(g[0], g[1], 4, 1, D.glass); r(g[0], g[1] + 3, 4, 1, D.glass); r(g[0] - 1, g[1] + 1, 1, 2, D.glass); r(g[0] + 4, g[1] + 1, 1, 2, D.glass); r(g[0] + 1, g[1] + 1, 2, blink ? 1 : 2, D.o); if (!blink) r(g[0] + 1, g[1] + 1, 1, 1, '#fff'); });
    r(10, 11, 1, 1, D.glass); r(5, 15, 1, 1, '#f2aaa2'); r(15, 15, 1, 1, '#f2aaa2'); r(8, 16, 4, 1, '#b86a62'); r(7, 15, 1, 1, '#b86a62'); r(12, 15, 1, 1, '#b86a62');
    r(9, 14, 2, 1, D.sk[2]);
    // neck scarf with little flowers
    r(5, 18, 10, 3, D.o); r(6, 18, 8, 2, D.scarf[0]); r(7, 18, 1, 1, D.scarf[1]); r(11, 19, 1, 1, D.scarf[1]); r(12, 20, 2, 3, D.scarf[0]);
    // cardigan over a cream blouse
    r(3, 20, 14, 12, D.o); r(4, 20, 12, 11, D.card[1]); r(4, 20, 4, 10, D.card[0]); r(13, 21, 3, 10, D.card[2]); r(8, 20, 4, 10, D.blouse); r(9, 22, 1, 1, D.card[2]); r(9, 25, 1, 1, D.card[2]); r(9, 28, 1, 1, D.card[2]);
    r(5, 26, 3, 2, D.card[2]); // pocket with garden shears peeking out
    r(6, 25, 1, 1, '#d6dde2');
    r(1, 21, 2, 10, D.o); r(1, 21, 1, 9, D.card[0]); r(17, 21, 2, 10, D.o); r(18, 21, 1, 9, D.card[2]);
    r(1, 30, 2, 2, D.sk[1]); r(17, 30, 2, 2, D.sk[2]);
    // long plum skirt, sensible shoes
    r(3, 31, 14, 7, D.o); r(4, 31, 12, 6, D.skirt[1]); r(4, 31, 4, 6, D.skirt[0]); r(13, 31, 3, 6, D.skirt[2]);
    r(5, 37, 4, 1, D.sk[1]); r(11, 37, 4, 1, D.sk[2]);
    r(4, 38, 6, 2, D.o); r(5, 38, 4, 1, D.shoe); r(10, 38, 6, 2, D.o); r(11, 38, 4, 1, D.shoe);
    if (noFlowers) return;
    // a bunch of flowers from her garden, held in front
    r(14, 24, 2, 8, '#437a47'); r(16, 23, 1, 7, '#6aa361'); r(13, 25, 1, 6, '#6aa361');
    r(12, 29, 6, 2, '#fbf4ea'); r(12, 30, 6, 1, '#e8dccd');
    var sw = Math.round(Math.sin(t / 2) * .6);
    [[12 + sw, 20, '#e46f8b'], [15 + sw, 19, '#ffd56b'], [17 + sw, 21, '#c8a6d8'], [13 + sw, 23, '#f39bb0'], [16 + sw, 22, '#e46f6a']].forEach(function (f) { r(f[0], f[1], 2, 2, f[2]); r(f[0], f[1], 1, 1, 'rgba(255,255,255,.6)'); });
    r(18, 24, 1, 2, '#a8d88a'); r(11, 22, 1, 2, '#a8d88a');
  }
  function dotHead(X, Y, S, t) { // just the face, for the knock bubble
    c.save(); c.beginPath(); c.rect(X, Y, 20 * S, 19 * S); c.clip(); dotSprite(X, Y, S, t, true); c.restore();
  }

  SS.drawDot = function (ctx, X, Y, S, t, noFlowers) { c = ctx; dotSprite(X, Y, S, t || 0, noFlowers); };
  SS.drawDotHead = function (ctx, X, Y, S, t) { c = ctx; dotHead(X, Y, S, t || 0); };
  SS.personSize = function (who) { var b = base(who, false); return [b.width, b.height]; };

  // a cat in an action pose (action-poses-v1): eyes shut (happy), the head leaning a pixel toward a hand, a lick
  SS.catPose = function (c, who, x, y, o) {
    o = o || {};
    var K = CATS[who], rows = K.sit, pal = K.pal, w = rows[0].length, h = rows.length, lean = o.lean || 0, fl = o.flip ? -1 : 1, x0 = Math.round(x - w / 2);
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, w * .38, 3, 0, 0, 7); c.fill();
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
      var ch = rows[j][i]; if (ch === '.' || !pal[ch]) continue;
      if (o.happy && (ch === 'k' || ch === 'e' || ch === 'E')) ch = 'o';
      var px = o.flip ? w - 1 - i : i, dx = j < 11 ? lean * fl : 0;   // the head leans; the body stays put
      c.fillStyle = pal[ch]; c.fillRect(x0 + px + dx, Math.round(y - h + 1 + j), 1, 1);
    }
    if (o.lick) { c.fillStyle = '#e2828f'; c.fillRect(Math.round(x + lean * fl - 1), Math.round(y - h + 11), 2, 1); }
  };
  var CATS = {
    louie: { pal: LPAL, sit: LSIT, loaf: LLOAF, curl: LCURL },
    ralph: { pal: RPAL, sit: RSIT }
  };
  // a cat sitting in a small cardboard box (code): the sit, cut off at the box's rim
  function catBox(c, x, y, who, o) {
    var img = catImg(who, 'sit', o.bow), dx = Math.round(x - img.width / 2), dy = Math.round(y - img.height + 1), bw = 16, bh = 7, bx = Math.round(x - bw / 2), by = Math.round(y - bh + 1);
    c.save(); c.beginPath(); c.rect(dx - 2, dy - 2, img.width + 4, by - dy + 3); c.clip(); c.drawImage(img, dx, dy + 3); c.restore();
    c.fillStyle = '#3b2430'; c.fillRect(bx - 1, by - 1, bw + 2, bh + 2); c.fillStyle = '#c99a6a'; c.fillRect(bx, by, bw, bh); c.fillStyle = '#e2b88a'; c.fillRect(bx, by, bw, 1); c.fillStyle = '#a77a4f'; c.fillRect(bx + Math.round(bw / 2), by + 1, 1, bh - 1);
  }
  function catImg(who, pose, bow) {
    var k = 'cat' + who + pose + (bow ? 'b' : '');
    if (CACHE[k]) return CACHE[k];
    var K = CATS[who], cv, c;
    if (pose === 'sit') { cv = canvas(K.sit[0].length + 2, K.sit.length); c = cv.getContext('2d'); sprite(c, K.sit, 0, 0, 1, K.pal); if (bow && who === 'ralph') bowSprite(c, 0, 0, 1, 10, 10); }
    else if (who === 'louie') { var rows = pose === 'curl' ? K.curl : K.loaf; cv = canvas(rows[0].length, rows.length); c = cv.getContext('2d'); sprite(c, rows, 0, 0, 1, K.pal); }
    else { cv = canvas(34, pose === 'curl' ? 18 : 18); c = cv.getContext('2d'); ralphLoaf(c, 0, 1, 1, bow); }
    CACHE[k] = cv; return cv;
  }
  SS.cat = function (c, who, x, y, o) {
    o = o || {};
    var pose = o.pose || 'sit', walk = pose === 'walk1' || pose === 'walk2';
    if (SS.artCat(c, who, pose, x, y, o)) return;   // a PixelLab cat pose (spec 012), or the code drawing below
    if (SS.zseen) SS.zseen('code-cat');
    // the moves drawn only as pictures (free animation fixes, Job 1) are what they were in code: eating, grooming and the side
    // sit are the sit; playing with the wand swaps the sit and the loaf every half second
    if (pose === 'play') pose = Math.floor((o.t !== undefined ? o.t : performance.now()) / 500) % 2 ? 'sit' : 'loaf';
    else if (pose === 'eat' || pose === 'lick' || pose === 'sitside') pose = 'sit';
    if (pose === 'box') { catBox(c, x, y, who, o); return; }   // in a box: the box's code version (the picture is box above)
    var img = catImg(who, walk || pose === 'flop' ? 'loaf' : pose, o.bow);   // flopped: the loaf in code
    var bob = walk && pose === 'walk2' ? 1 : 0;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, img.width * .38, 3, 0, 0, 7); c.fill();
    var dx = Math.round(x - img.width / 2), dy = Math.round(y - img.height + 1 - bob);
    if (o.flip) { c.save(); c.translate(dx + img.width, dy); c.scale(-1, 1); c.drawImage(img, 0, 0); if (o.arms === 'phone') phoneLight(c, sx0, 0, o.back, 0, o.t, img.width - sx0 * 2); c.restore(); }
    else { c.drawImage(img, dx, dy); if (o.arms === 'phone') phoneLight(c, dx + sx0, dy, o.back, 0, o.t, img.width - sx0 * 2); }
    if (o.hat) { // a tiny Santa hat on Christmas (spec 009): on the head, which sits at the front of the loaf and the top of the sit
      var hx = pose === 'sit' ? dx + img.width / 2 : (o.flip ? dx + 6 : dx + img.width - 7), hy = pose === 'sit' ? dy : dy - 1;
      var party = o.hat === 'pink' || o.hat === 'green';   // a party hat on the birthdays (bible, Birthdays)
      c.fillStyle = party ? (o.hat === 'green' ? '#4f9a5c' : '#e46f8b') : '#d2363c'; c.beginPath(); c.moveTo(hx - 4, hy + 2); c.lineTo(hx + 4, hy + 2); c.lineTo(hx + (party ? (o.flip ? -1 : 1) : (o.flip ? -3 : 3)), hy - (party ? 7 : 5)); c.closePath(); c.fill();
      if (party) { c.fillStyle = '#ffd56b'; c.fillRect(Math.round(hx - 2), Math.round(hy - 2), 2, 1); c.fillRect(Math.round(hx + 1), Math.round(hy - 4), 1, 1); c.fillRect(Math.round(hx + (o.flip ? -2 : 0)), Math.round(hy - 9), 2, 2); }
      else c.fillStyle = '#fff6ea';
      if (!party) { c.fillRect(Math.round(hx - 4), Math.round(hy + 1), 8, 2); c.fillRect(Math.round(hx + (o.flip ? -4 : 3)), Math.round(hy - 6), 2, 2); }
    }
    if (walk) { c.fillStyle = CATS[who].pal.o || '#3b2f33'; var f = pose === 'walk1' ? 0 : 2; c.fillRect(dx + 4 + f, y, 2, 1); c.fillRect(dx + img.width - 8 - f, y, 2, 1); }
  };
  SS.catSize = function (who, pose) { var i = catImg(who, pose || 'sit'); return [i.width, i.height]; };
  SS.drawSarahSprite = sarahSprite; SS.drawKeeganSprite = keeganSprite;
})();
