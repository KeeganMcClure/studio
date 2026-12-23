// Sarah's Sim people and cats in the home.
//   Sandbox (spec 001, part B): Louie and Ralph wander, nap on furniture she places and react to new pieces (bible, The cats);
//   Keegan and Sarah stand or sit somewhere fitting.
//   Life (spec 006, part B): she taps the floor to walk Sarah there, around furniture and up the stairs (the D-pad walks her
//   too), and taps a piece, a cat or Keegan for an action bubble. Sarah walks over and does it with a short animation; a slim
//   bar over her head shows how long is left. One action at a time, up to 3 lined up. Tapping anywhere else stops it.
(function () {
  var FH = SS.FH;
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  var SETTLE_MS = 250;
  // a cat's slow blink (free animation fixes, Job 7): while the slow-blink bubble shows (2.6 s, together.js), its eyes shut for
  // about 600 ms near the middle, at the sit picture's eye points (Job 2). Sitting front-on only; with no picture, as before
  var BLINK_SHUT = [900, 1500];
  function catBlinking(a, walking) { var b = a.bubble; if (walking || !b || b.icon !== 'blink' || !b.until || a.pose !== 'sit' || a.side) return false; var shown = 2600 - (b.until - performance.now()); return shown >= BLINK_SHUT[0] && shown < BLINK_SHUT[1]; }
  SS.catBlinking = catBlinking;   // the soft settle's dip: one beat of the game's four a second (Job 6)
  function rand(a, b) { return a + Math.random() * (b - a); }

  function Agent(who, kind, f, x, y) {
    // speed in tiles a second, about a third faster than at first (Keegan, Dec 10: walking felt slow); the legs step by distance
    var a = { who: who, kind: kind, f: f, x: x + .5, y: y + .5, z: 0, path: [], speed: kind === 'cat' ? (who === 'ralph' ? 1.35 : 1.9) : 3.0,
      pose: kind === 'cat' ? 'sit' : 'stand', flip: false, back: false, walked: 0, on: null, bubble: null, bar: null, wait: rand(1, 4), react: null };
    a.tile = function () { return { f: a.f, x: Math.floor(a.x), y: Math.floor(a.y) }; };
    a.draw = function (c, p) {
      if (a.hidden) return;
      if (a.hop && performance.now() < a.hop) p = [p[0], p[1] - 2];   // a little hop (together.js)
      if (a.sway) p = [p[0] + Math.floor(performance.now() / 500) % 2, p[1]];   // a 1 px sway side to side
      var walking = a.path.length > 0, beat = Math.floor(a.walked * 4) % 4;
      if (a.pose !== a.poseWas) {   // when this pose began: a flop plays once from it
        // sitting down, lying down or getting up: a soft settle, one beat dipped 1 px, then the pose (free animation fixes, Job 6)
        if (a.kind === 'person' && a.poseWas && (/^(sit|lie)$/.test(a.pose) || /^(sit|lie)$/.test(a.poseWas))) a.settleAt = performance.now();
        a.poseWas = a.pose; a.poseAt = performance.now();
      }
      var settle = a.settleAt && performance.now() - a.settleAt < SETTLE_MS ? 1 : 0;   // nothing waits on it: taps work as now
      if (settle) { c.save(); c.translate(0, 1); }
      var pose = walking ? (beat === 0 ? 'walk1' : beat === 2 ? 'walk2' : (a.kind === 'cat' ? 'walk2' : 'stand')) : a.pose;
      // facings are kept in the home's own directions; the view turns them (view.js). People face the way they really face,
      // walking, standing or sitting: turned away, they show their backs; nothing turns them round just to show a face
      // (bible, Homes and people, Facing, Keegan Dec 15). Only a glance, a chat, a hug or an action pose's own view turns them
      var fc = SS.vface(a.flip, a.back);
      var lieAt = null, bathAt = null, catOn = a.kind === 'cat' && !walking && SS.G && SS.catBed ? SS.catBed(SS.G.W, a, a.pose) : null;
      if (catOn) p = SS.catPoint(SS.G.W, a, catOn, p);   // lying on a piece: its spot on the picture (seats.js, CAT_SPOTS)
      if (a.inPic) lieAt = a.inPic;   // drawn in a pair picture with the other (together.js)
      else if (a.kind === 'person' && pose === 'lie' && a.on && SS.G && SS.G.W.byUid[a.on] && SS.G.W.def(SS.G.W.byUid[a.on]).use === 'bed') lieAt = drawLie(c, a, SS.G.W.byUid[a.on], fc.flip);
      else if (a.kind === 'person' && pose === 'bath') bathAt = drawBath(c, SS.G && SS.G.W, a, p, fc.flip, performance.now());
      else if (a.kind === 'dog') SS.neighbor(c, a.who, p[0], p[1], { pose: walking ? (beat === 0 ? 'walk1' : beat === 2 ? 'walk2' : 'stand') : 'stand', flip: !SS.vface(a.flip, a.back).flip });   // Biscuit is drawn facing left, the cats right
      else if (a.kind !== 'cat') {   // Sarah, Keegan, and party guests (party.js)
        var sitMode = null, chairBack = null, look = SS.mapWear ? SS.mapWear(SS.G, a.who) : null;
        // on a real seat, in pictures: their spot on its cushion, facing the way it faces (seats.js; On the cushion, Dec 22)
        var seat = pose === 'sit' && a.on && (a.z || 0) >= 9 && SS.G ? SS.G.W.byUid[a.on] : null; if (seat && !(SS.artSits && SS.artSits(a.who, look))) seat = null;
        if (seat && !a.face) fc = SS.seatFace(seat);
        if (pose === 'sit' && a.face && SS.G) { // at a desk or table: facing it, seen from behind when it's on the far side (sit-v1)
          var vd = SS.vdir(a.face[0], a.face[1]), away = vd[0] < 0 || vd[1] < 0;
          sitMode = away ? 'back' : 'front';
          fc = { flip: vd[0] < 0 || vd[1] > 0, back: away };
          var ch = SS.G.W.byUid[a.on]; if (away && ch && /desk-chair/.test(ch.id)) chairBack = ch;
        } else if (pose === 'sit' && fc.back && SS.G) { // a sofa, armchair or window seat turned away: sat on from behind, its back over the lower back (Turned away, Dec 15)
          var st = SS.G.W.byUid[a.on]; if (st && seatAway(SS.G.W, st)) { sitMode = 'back'; if (!/stool/.test(st.id)) chairBack = st; }
        }
        // an action pose keeps its own view (poses.js), but not sitting from behind: there only the typing, gaming and eating
        // motions are drawn on the back picture, never a prop or a side picture (Dec 15)
        var act = walking ? null : a.act;
        if (act && sitMode === 'back' && !/^(eat|type|game)$/.test(act.kind)) act = null;
        if (act && !seat && !/^(eat|type|game)$/.test(act.kind)) fc = { flip: !!act.flip, back: !!act.back };
        var gl = a.glance; if (gl && !walking && !act && !sitMode && !seat && performance.now() < gl.until && gl.at.f === a.f) { var gq = SS.vp(gl.at.x, gl.at.y, 0), mq = SS.vp(a.x, a.y, 0); if (gq[0] !== mq[0]) fc = { flip: gq[0] < mq[0], back: false }; }   // a glance at the other, or a cat going by (free animation fixes, Job 7)
        var wink = a.wink && a.wink - performance.now() > 600 ? 1 : 0;   // the wink touch (touches.js): one eye shut for its first 300 ms
        // from behind: the back picture. Eating at a table seen from behind keeps the side snack picture (Keegan, Dec 15), so it sits like one
        var behind = sitMode === 'back' && !(act && act.kind === 'eat'); if (seat) p = SS.seatPoint(SS.G.W, seat, p, fc.flip, behind);
        var figure = function () { return SS.person(c, a.who, p[0], p[1], { pose: pose, back: fc.back, flip: fc.flip, t: performance.now(), wink: wink, arms: walking || sitMode === 'back' ? null : a.arms, seatH: a.z || 0, sit: sitMode, look: look, act: act }); };
        a.top = seat && behind ? SS.hideLegs(c, seat, p, figure) : figure();
        a.lastP = p;   // in their Style outfit (spec 002, part F)
        a.sitMode = pose === 'sit' ? (sitMode || ((a.z || 0) < 9 ? 'low' : 'front')) : null;
        a.drawnFace = { flip: fc.flip, back: fc.back }; a.drawnCover = !!(chairBack && a.top !== undefined);   // as drawn (the memory book's snapshot, the checks)
        if (chairBack && a.top !== undefined) SS.drawSeatBack(c, SS.G.W, chairBack, a.top + (SS.SIT_BODY[a.who] || SS.SIT_BODY.sarah).hip - 12, p[0]);   // the seat's back over the lower back
        if (seat && sitMode !== 'back') SS.drawSeatArm(c, SS.G.W, seat);   // its near arm in front of them
      }
      else if (a.petFx && !walking && SS.catPose) { var pf = { flip: SS.vface(a.flip, a.back).flip, happy: a.petFx.happy, lean: a.petFx.lean, lick: a.petFx.lick, hat: SS.G && (SS.G.xmasDay || SS.G.partyHat), bow: a.who === 'ralph' && SS.G && SS.G.save && !!SS.G.save.ralphBow };   // petted: eyes shut, leaning in (action-poses-v1)
        if (!(SS.artCatPet && SS.artCatPet(c, a.who, p[0], p[1], pf))) SS.catPose(c, a.who, p[0], p[1], pf); }   // its sit picture, hat and bow kept (free animation fixes, Job 2); the code cat with no picture
      else if (catBlinking(a, walking) && SS.artCatPet && SS.artCatPet(c, a.who, p[0], p[1], { flip: SS.vface(a.flip, a.back).flip, happy: true, hat: SS.G && (SS.G.xmasDay || SS.G.partyHat), bow: a.who === 'ralph' && SS.G && SS.G.save && !!SS.G.save.ralphBow })) {}   // the slow blink: its sit picture, eyes shut (Job 7)
      else SS.cat(c, a.who, p[0], p[1], { pose: walking ? (beat < 2 ? 'walk1' : 'walk2') : a.pose === 'sit' && a.side ? 'sitside' : a.pose, step: walking ? beat : undefined, since: a.poseAt, flip: SS.vface(a.flip, a.back).flip, hat: SS.G && (SS.G.xmasDay || SS.G.partyHat), bow: a.who === 'ralph' && SS.G && SS.G.save && !!SS.G.save.ralphBow });
      if (catOn) SS.drawCatCover(c, SS.G.W, catOn, p);   // its near arm, or its back from behind, in front of the cat
      if (settle) c.restore();
      // Ralph in his red bowtie, seen on the map for the first time: the memory book moment (bug round Job 4, Dec 8)
      if (a.who === 'ralph' && SS.G && SS.G.save && SS.G.save.ralphBow && !SS.G.menu && SS.G.screen === 'home' && SS.moment) SS.moment(SS.G, 'ralph-bow', { f: a.f, x: a.x, y: a.y });
      var headY = p[1] - (a.kind === 'cat' || a.kind === 'dog' ? 22 : a.pose === 'lie' ? 16 : 42);
      if (bathAt) { p = [bathAt[0], bathAt[1] + 7]; headY = bathAt[1] - 27; }   // over her head where she sits in the water
      if (a.kind === 'person' && a.top !== undefined && (pose === 'sit' || pose === 'stand' || walking)) headY = a.top;   // over the head as it's drawn (sitting is no taller than standing)
      a.lieHead = lieAt;   // where her head rests on screen (the checks read it)
      if (SS.TG && a.kind !== 'dog' && !a.inPic) SS.TG.over(c, a, p, headY, lieAt);   // small props, a mug, a tail flick (together.js)
      if (lieAt) { p = [lieAt[0], p[1]]; headY = lieAt[1]; }   // in bed: bubbles and the bar sit over the head on the pillow
      if (a.bar && a.barPos && a.act && /^hug/.test(a.act.kind)) { p = [a.barPos.x, p[1]]; headY = a.barPos.y; }   // a hug or a kiss: over the pair
      if (a.bar) { // the slim progress bar over her head
        var w = 18, k = Math.min(1, a.bar.k);
        c.fillStyle = '#3b2430'; c.fillRect(Math.round(p[0] - w / 2 - 1), Math.round(headY - 6), w + 2, 4);
        c.fillStyle = '#e8dccd'; c.fillRect(Math.round(p[0] - w / 2), Math.round(headY - 5), w, 2);
        c.fillStyle = '#e46f8b'; c.fillRect(Math.round(p[0] - w / 2), Math.round(headY - 5), Math.round(w * k), 2);
        headY -= 7;
      }
      if (a.bubble) drawBubble(c, p[0], headY, a.bubble);
      if (a.extra) a.extra(c, p);
    };
    return a;
  }
  // a seat sat on from behind when it's turned away from the camera: a sofa, an armchair, a window seat, a chair (not a bed,
  // a rug or a floor cushion: those sit cross-legged or lie). Turned away: its front faces away in the current view
  function seatAway(W, p) {
    var d = W.def(p); if (!d || d.use === 'bed' || d.kind === 'rug' || (d.use !== 'chair' && d.use !== 'sofa') || (d.seat || 12) < 9) return false;
    var r = p.r || 0; return SS.vface(r === 0 || r === 1, r === 1 || r === 2).back;
  }
  SS.seatAway = seatAway;
  // lying in bed (Keegan, Nov 26: lying on her side across the screen hung off the bed). The head rests on the pillow and the body is
  // a bump under the covers, both laid along the bed in its own direction, so it reads in every turn of the bed and the home.
  // The far one of the two is drawn first; when the headboard is nearer her than the pillow, it hides the back of the head.
  function drawLie(c, a, bed, flip) {
    var W = SS.G.W, d = W.def(bed), M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 }), Z = W.floorOf(bed) * FH;
    // which lane of the bed: the spot nearest where she is (two lanes on a double bed)
    var lanes = d.w >= 2 ? [d.w * .3, d.w * .7] : [d.w / 2], u = lanes[0], best = 1e9;
    lanes.forEach(function (l) { var q = M.wp(l, d.d * .5), dd = Math.hypot(q[0] - a.x, q[1] - a.y); if (dd < best) { best = dd; u = l; } });
    var vHead = Math.min(.5, d.d * .25), top = (d.seat || 13) + 2, half = Math.min(.24, d.w / 4 - .04);
    // asleep alone in pictures (pose-bed-solo; the art request's For the Developer): the pillow at the bed's head end in her
    // lane, the anchor at the foot of the covers, with a slow breath. Scrolling in bed stays code (free animation fixes, Job 5)
    // The picture is seen from above with the pillow at its top, so it fits a bed whose head end is up the screen; a bed turned
    // with its head end toward you keeps the code head and covers
    var sh = M.wp(u, .12), sf = M.wp(u, d.d - .08), shq = SS.vp(sh[0], sh[1], Z + top), sfq = SS.vp(sf[0], sf[1], Z + top);
    var solo = a.arms !== 'phone' && shq[1] < sfq[1] - 4 && SS.artBedSolo && SS.artBedSolo(a.who);
    if (solo) {
      var sx = Math.round((shq[0] + sfq[0]) / 2), sy = Math.round(sfq[1]);
      var sim = SS.bedBreathing(performance.now()) ? SS.bedBreath(solo.im, 1) : solo.im; c.imageSmoothingEnabled = false; c.drawImage(sim, sx - solo.an[0], sy - solo.an[1]);
      return [sx, sy - solo.an[1] + 2];
    }
    var hw = M.wp(u, vHead), hv = SS.vxy(hw[0], hw[1]);
    var f0 = M.wp(u - half, vHead + .24), f1 = M.wp(u + half, d.d - .12), vr = SS.vrect(Math.min(f0[0], f1[0]), Math.min(f0[1], f1[1]), Math.max(f0[0], f1[0]), Math.max(f0[1], f1[1]));
    var feet = M.wp(u, d.d - .2), fv = SS.vxy(feet[0], feet[1]), headNear = hv[0] + hv[1] > fv[0] + fv[1];
    var ramp = d.parts.some(function (q) { return q[0] === 'quilt'; }) ? M.ramp('quilt') : StudioIso.ramp(a.who === 'sarah' ? '#c9636b' : '#3c6a55');
    var mound = function () { SS.I.box(c, vr[0], vr[1], vr[2] - vr[0], vr[3] - vr[1], 4, Z + top, [ramp[0], ramp[1], ramp[2]], { hi: false }); };
    var hp = SS.vp(hw[0], hw[1], Z + top + 1); if (a.lieToward) { var tq = SS.vp(a.lieToward.x, a.lieToward.y, Z); var sh = a.lieShift || 3; hp = [hp[0] + (tq[0] > hp[0] ? sh : -sh), hp[1]]; }   // lying toward the other (together.js)
    var img = SS.headImg(a.who, headNear, SS.mapWear ? SS.mapWear(SS.G, a.who, true) : null), dx = Math.round(hp[0] - img.width / 2), dy = Math.round(hp[1] - img.height + 4);   // sunk into the pillow, the covers up to the chin
    var head = function () {
      c.save();
      if (headNear) { // the headboard stands between her and the pillow: show only what rises over it
        var e0 = M.wp(0, .1), e1 = M.wp(d.w, .1), q0 = SS.vp(e0[0], e0[1], Z + (d.h || 28) - 2), q1 = SS.vp(e1[0], e1[1], Z + (d.h || 28) - 2), L = q0[0] < q1[0] ? q0 : q1, R2 = q0[0] < q1[0] ? q1 : q0;
        c.beginPath(); c.moveTo(L[0], L[1]); c.lineTo(R2[0], R2[1]); c.lineTo(R2[0], R2[1] - 200); c.lineTo(L[0], L[1] - 200); c.closePath(); c.clip();
      }
      if (flip) { c.translate(dx + img.width, dy); c.scale(-1, 1); c.drawImage(img, 0, 0); } else c.drawImage(img, dx, dy);
      c.restore();
      if (!headNear && a.arms === 'phone') { // scrolling in bed: the phone held up over her face, its glow on her
        var px = Math.round(hp[0] + (flip ? -2 : -1)), py = Math.round(hp[1] - img.height + 3);
        c.fillStyle = 'rgba(190,225,255,.25)'; c.fillRect(px - 4, py + 7, 10, 8);
        c.fillStyle = '#3b2430'; c.fillRect(px, py + 3, 4, 6); c.fillStyle = '#5a4650'; c.fillRect(px + 1, py + 4, 2, 4);
      }
    };
    if (headNear) { mound(); head(); } else { head(); mound(); }
    return [hp[0], dy - 2];
  }
  // the feather wand (PLAY with a cat): held out from her hand toward the cat, the stick swishing side to side and the
  // feather on its string dancing just over the cat's head (Keegan, Dec 11: it always pointed up and right, away from the cat)
  function wandToward(c, p, s, cat, t) {
    var q0 = SS.vp(s.x, s.y, s.z || 0), q1 = SS.vp(cat.x, cat.y, cat.z || 0), cx = p[0] + q1[0] - q0[0], cy = p[1] + q1[1] - q0[1];
    var dir = cx >= p[0] ? 1 : -1, hx = p[0] + dir * 5, hy = p[1] - 20, tx = cx, ty = cy - 14;   // her hand; just over the cat's head
    var vx = tx - hx, vy = ty - hy, d = Math.max(1, Math.hypot(vx, vy)), L = Math.min(18, d), ux = vx / d, uy = vy / d;
    var k = Math.sin(t * 5), ex = hx + ux * L - uy * k * 3, ey = hy + uy * L + ux * k * 3;   // the tip swings across the line
    c.strokeStyle = '#8e5a37'; c.lineWidth = 1; c.beginPath(); c.moveTo(Math.round(hx) + .5, Math.round(hy) + .5); c.lineTo(Math.round(ex) + .5, Math.round(ey) + .5); c.stroke();
    var fx = ex + Math.sin(t * 7) * 2, fy = ey + 5 + Math.abs(Math.cos(t * 5)) * 2;   // the string, and the feather bobbing on it
    c.strokeStyle = 'rgba(255,246,234,.8)'; c.beginPath(); c.moveTo(Math.round(ex) + .5, Math.round(ey) + .5); c.lineTo(Math.round(fx) + .5, Math.round(fy) + .5); c.stroke();
    c.fillStyle = '#e46f8b'; c.fillRect(Math.round(fx) - 1, Math.round(fy), 3, 4); c.fillStyle = '#f7a8bd'; c.fillRect(Math.round(fx) - 1, Math.round(fy), 1, 3);
  }
  SS.wandToward = wandToward;   // for the checks
  // Sarah in the bath: drawn from her water line, clipped at the tub's front rim (its basin's lower edges on screen)
  function drawBath(c, W, a, p, flip, t) {
    var tub = W && a.on && W.byUid[a.on], clip = null, over = null, water = [p[0], p[1] - 7];
    if (tub) {
      var d = W.def(tub), M = SS.Model(null, d, tub, { x: tub.x, y: tub.y, rot: tub.r || 0 }), Z = W.floorOf(tub) * FH + 19;
      var pts = [[.18, .22], [1.82, .22], [1.82, .78], [.18, .78]].map(function (q) { var w = M.wp(q[0], q[1]); return SS.vp(w[0], w[1], Z); });
      var L = pts.reduce(function (m, q) { return q[0] < m[0] ? q : m; }), R = pts.reduce(function (m, q) { return q[0] > m[0] ? q : m; }), B = pts.reduce(function (m, q) { return q[1] > m[1] ? q : m; });
      clip = [L, B, R, [R[0], R[1] - 120], [L[0], L[1] - 120]];
      // the tub's picture (Designer mailbox, Dec 22, broken art 4): she sits at its middle, not at the end she climbed in, and
      // 9 px lower, in the water; its front rim still covers her, and her bubbles stay on the picture (over: is this point of
      // the screen on it?). The code tub keeps the code's place
      var pic = SS.artPieceReady && SS.artPieceReady(d), at = pic ? M.wp(d.w / 2, d.d / 2) : [a.x, a.y], wq = SS.vp(at[0], at[1], Z - 2);
      water = [wq[0], wq[1] + (pic ? 9 : 0)];
      if (pic) {
        var v = SS.vplace(tub.x, tub.y, tub.r || 0, d.w, d.d), sp = SS.pieceSprite(tub, W, 0, { rot: v.rot }), o = SS.I.p(v.x, v.y, 0), ox = Math.round(o[0] - sp.ox), oy = Math.round(o[1] - sp.oy) - W.floorOf(tub) * FH, px = null;
        over = function (x, y) { px = px || sp.cv.getContext('2d').getImageData(0, 0, sp.cv.width, sp.cv.height).data; x = Math.floor(x - ox); y = Math.floor(y - oy); return x >= 0 && y >= 0 && x < sp.cv.width && y < sp.cv.height && px[(y * sp.cv.width + x) * 4 + 3] > 127; };
        over.key = [sp.key, v.rot, Math.round(water[0]) - ox, Math.round(water[1]) - oy].join('|');
      }
    }
    SS.bathPerson(c, water[0], water[1], { who: a.who, flip: flip, t: t, clip: clip, over: over });
    return water;
  }
  SS.drawBath = drawBath;
  // a small thought bubble over a head: a heart, '!', 'z', '...', a note, a treat
  function drawBubble(c, x, y, b) {
    var t = performance.now(), bob = Math.round(Math.sin(t / 300));
    x = Math.round(x); y = Math.round(y - 10 + bob);
    if (b.text) { // a few words (together.js): the same bubble, as wide as they are
      c.font = '6px "Press Start 2P", monospace'; var tw = Math.ceil(c.measureText(b.text).width), hw = Math.ceil(tw / 2) + 3;
      c.fillStyle = '#3b2430'; c.fillRect(x - hw - 1, y - 6, hw * 2 + 2, 11); c.fillStyle = '#fff6ea'; c.fillRect(x - hw, y - 5, hw * 2, 9); c.fillRect(x - 1, y + 4, 2, 2);
      c.fillStyle = '#6b4250'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(b.text, x, y); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; return;
    }
    c.fillStyle = '#3b2430'; c.fillRect(x - 6, y - 6, 13, 11); c.fillStyle = '#fff6ea'; c.fillRect(x - 5, y - 5, 11, 9); c.fillRect(x - 1, y + 4, 2, 2);
    var col = '#e46f8b';
    if (b.icon === 'heart') { c.fillStyle = col; [[1, 0, 2], [4, 0, 2], [0, 1, 7], [0, 2, 7], [1, 3, 5], [2, 4, 3], [3, 5, 1]].forEach(function (r) { c.fillRect(x - 3 + r[0], y - 3 + r[1], r[2], 1); }); }
    else if (b.icon === '!') { c.fillStyle = '#b44f63'; c.fillRect(x, y - 3, 1, 4); c.fillRect(x, y + 2, 1, 1); }
    else if (b.icon === 'z') { c.font = '6px "Press Start 2P", monospace'; c.fillStyle = '#6b4250'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('z', x + 1, y); }
    else if (b.icon === 'dots') { c.fillStyle = '#6b4250'; [-3, 0, 3].forEach(function (d, i) { if (Math.floor(t / 250) % 4 > i) c.fillRect(x + d, y, 2, 2); }); }
    else if (b.icon === 'note') { c.fillStyle = '#7fa7a0'; c.fillRect(x, y - 3, 1, 5); c.fillRect(x - 2, y + 1, 3, 2); c.fillRect(x + 1, y - 3, 2, 1); }
    else if (b.icon === 'treat') { c.fillStyle = '#c96f45'; c.fillRect(x - 2, y - 1, 4, 3); c.fillStyle = '#f3d38a'; c.fillRect(x - 1, y - 1, 1, 1); }
    else if (b.icon === 'yawn') { c.fillStyle = '#6b4250'; c.beginPath(); c.ellipse(x, y, 2.5, 3, 0, 0, 7); c.fill(); c.fillStyle = '#e46f8b'; c.fillRect(x - 1, y + 1, 2, 1); }
    else if (b.icon === 'rumble') { c.fillStyle = '#e46f6a'; c.fillRect(x - 3, y, 7, 2); c.fillStyle = '#6b4250'; c.fillRect(x - 4, y - 1, 9, 1); c.fillStyle = '#b38a8f'; c.fillRect(x - 1, y - 4, 1, 2); c.fillRect(x + 1, y - 3, 1, 2); }
    else if (b.icon === 'grumpy') { c.fillStyle = '#6b4250'; c.fillRect(x - 3, y - 2, 2, 1); c.fillRect(x + 2, y - 2, 2, 1); c.fillRect(x - 2, y + 2, 5, 1); c.fillRect(x - 3, y + 1, 1, 1); c.fillRect(x + 3, y + 1, 1, 1); }
    else if (b.icon === 'rock' || b.icon === 'paper' || b.icon === 'scissors') { c.fillStyle = '#6b4250'; if (b.icon === 'rock') { c.fillRect(x - 3, y - 2, 6, 5); c.fillRect(x - 2, y - 3, 4, 7); } else if (b.icon === 'paper') { c.fillRect(x - 3, y - 3, 6, 7); c.fillStyle = '#fff6ea'; c.fillRect(x - 2, y - 1, 4, 1); c.fillRect(x - 2, y + 1, 4, 1); } else { for (var q = 0; q < 6; q++) { c.fillRect(x - 3 + q, y - 3 + q, 1, 1); c.fillRect(x + 2 - q, y - 3 + q, 1, 1); } c.fillRect(x - 3, y + 2, 2, 2); c.fillRect(x + 1, y + 2, 2, 2); } }   // a hand game: rock, paper, scissors
    else if (b.icon === 'blink') { c.fillStyle = '#6b4250'; var op = Math.floor(t / 700) % 3 === 0; c.fillRect(x - 3, y, 2, op ? 2 : 1); c.fillRect(x + 2, y, 2, op ? 2 : 1); }   // a slow blink
    else if (b.icon === 'call') { c.fillStyle = '#3b2430'; c.fillRect(x - 3, y - 4, 6, 8); c.fillStyle = '#a9c9e8'; c.fillRect(x - 2, y - 3, 4, 5); c.fillStyle = '#f3d2c4'; c.fillRect(x - 1, y - 2, 2, 2); c.fillStyle = '#6b4250'; c.fillRect(x - 1, y - 3, 2, 1); if (Math.floor(t / 400) % 2) { c.fillStyle = '#e46f8b'; c.fillRect(x + 3, y - 5, 1, 1); c.fillRect(x + 5, y - 5, 1, 1); c.fillRect(x + 3, y - 4, 3, 1); c.fillRect(x + 4, y - 3, 1, 1); } }   // Mom on the phone, a heart beside her
    else if (b.icon === 'star') { c.fillStyle = '#e7b75f'; c.fillRect(x - 1, y - 3, 2, 6); c.fillRect(x - 3, y - 1, 6, 2); }
  }
  SS.drawBubble = drawBubble;
  SS.walkNodes = function (a, nodes) { a.path = waypoints(nodes); a.arrive = null; };

  // turn a walk from W.path into points to follow, climbing the stairs step by step
  function waypoints(nodes) {
    var out = [];
    for (var i = 1; i < nodes.length; i++) {
      var n = nodes[i], prev = nodes[i - 1];
      if (n.stair) {
        var s = n.stair, tiles = s.tiles.slice(), N = tiles.length;
        if (n.up) { tiles.forEach(function (q, k) { out.push({ f: s.floor, x: q[0] + .5, y: q[1] + .5, z: FH * (k + 1) / (N + 1) }); }); out.push({ f: s.floor, x: s.to[0] + .5, y: s.to[1] + .5, z: FH, land: n.f }); }
        else { out.push({ f: s.floor, x: prev.x + .5, y: prev.y + .5, z: FH, lift: true }); tiles.slice().reverse().forEach(function (q, k) { out.push({ f: s.floor, x: q[0] + .5, y: q[1] + .5, z: FH * (N - k) / (N + 1) }); }); out.push({ f: n.f, x: n.x + .5, y: n.y + .5, z: 0 }); }
      } else out.push({ f: n.f, x: n.x + .5, y: n.y + .5, z: 0 });
    }
    return out;
  }
  // walk an agent to the nearest tile that passes goal(f, x, y); returns false when there's no way
  function walkTo(W, a, goal) {
    getUp(W, a);
    var st = a.tile();
    if (!W.walkable(st.f, st.x, st.y)) { var q = StudioMove.nearestOpen(st.x, st.y, W.lot, W.lot, function (x, y) { return W.walkable(st.f, x, y); }); if (q) { a.x = q[0] + .5; a.y = q[1] + .5; a.z = 0; st = a.tile(); } }
    var nodes = W.path({ f: st.f, x: st.x, y: st.y }, goal);
    if (!nodes) return false;
    a.path = waypoints(nodes); a.side = false;
    return true;
  }
  function getUp(W, a) { if (a.on || a.pose === 'bath' || a.pose === 'sit' || a.pose === 'lie' || a.pose === 'loaf' || a.pose === 'curl' || a.pose === 'eat' || a.pose === 'lick' || a.pose === 'play') { var u = a.onTile; a.on = null; a.z = 0; a.pose = a.kind === 'cat' ? 'sit' : 'stand'; if (u) { a.x = u[0] + .5; a.y = u[1] + .5; } a.onTile = null; } a.face = null; a.table = null; }
  function step(a, dt) {
    if (!a.path.length) { if (a.arrive) { var done = a.arrive; a.arrive = null; done(); } return; }   // already there
    var wp = a.path[0];
    if (wp.lift) { a.z = wp.z; a.f = wp.f; a.path.shift(); return; }
    var dx = wp.x - a.x, dy = wp.y - a.y, d = Math.hypot(dx, dy), mv = a.speed * dt * (a.slow || 1);
    if (d > .001) { a.flip = (dx - dy) < -0.01; a.back = (dx + dy) < -0.01; }
    if (d <= mv) {
      a.x = wp.x; a.y = wp.y; a.walked += d; a.z = wp.z || 0;
      if (wp.land !== undefined) { a.f = wp.land; a.z = 0; } else a.f = wp.f;
      a.path.shift();
      if (!a.path.length && a.arrive) { var fn = a.arrive; a.arrive = null; fn(); }
    } else {
      var z0 = a.z; a.x += dx / d * mv; a.y += dy / d * mv; a.walked += mv;
      if (wp.z !== undefined) a.z = z0 + (wp.z - z0) * Math.min(1, mv / d);
      a.f = wp.f;
    }
  }
  // sit (or lie, or loaf) on a piece: the seat spot nearest the tile she came from
  function seatOn(W, a, p, pose) {
    var d = W.def(p), ft = W.foot(p), from = a.tile();
    var M = SS.Model(null, d, p, { x: p.x, y: p.y, rot: p.r || 0 });
    var spots = [];
    if (d.use === 'bed' && d.w >= 2) spots = [[d.w * .3, d.d * .5], [d.w * .7, d.d * .5]];
    else if (d.use === 'bed' || p.id === 'cat-bed') spots = [[d.w / 2, d.d * .55]];
    else if (d.kind === 'rug') spots = [[d.w / 2, d.d / 2]];
    else { var n = Math.max(1, Math.round(d.w)); for (var k = 0; k < n; k++) spots.push([(k + .5) * d.w / n, d.use === 'tub' ? .5 : .62]); }
    var best = null;
    var others = (SS.G && SS.G.agents || []).filter(function (o) { return o !== a && o.on === p.uid; });
    spots.forEach(function (sp) { var q = M.wp(sp[0], sp[1]); if (others.some(function (o) { return Math.hypot(o.x - q[0], o.y - q[1]) < .3; })) return; var dd = Math.hypot(q[0] - from.x - .5, q[1] - from.y - .5); if (!best || dd < best.d) best = { q: q, d: dd }; });
    if (!best) { var q0 = M.wp(spots[0][0], spots[0][1]); best = { q: [q0[0] + .2, q0[1] + .2] }; }
    a.onTile = [from.x, from.y]; a.on = p.uid; a.x = best.q[0]; a.y = best.q[1]; a.z = d.kind === 'rug' ? 0 : (d.seat || 12);
    a.pose = pose;
    var r = p.r || 0; a.flip = r === 0 || r === 1; a.back = r === 1 || r === 2;   // face the way the piece faces
    // a chair pulled up to a desk or table turns to face it, and so does the person (bible, Homes and people, Sitting)
    a.face = null; a.table = null;
    var tb = pose === 'sit' ? tableFor(W, p) : null;
    if (tb) {
      var want = tb.dir[1] > 0 ? 0 : tb.dir[0] < 0 ? 1 : tb.dir[1] < 0 ? 2 : 3;
      if ((p.r || 0) !== want) { p.r = want; if (SS.forgetSprite) SS.forgetSprite(p.uid); if (SS.G) SS.G.version = (SS.G.version || 0) + 1; }
      a.face = tb.dir; a.table = tb.p.uid;
    }
  }
  // the desk or table a chair is pulled up to: a table touching the chair's tile, and which way it lies
  var TABLES = /^(desk|round-dining-table|long-dining-table|kitchen-island|bistro-table|vanity)/;
  function tableFor(W, p) {
    var d = W.def(p); if (d.use !== 'chair' || d.w > 1 || d.d > 1 || p.host || p.wall) return null;
    var cx = p.x + .5, cy = p.y + .5, f = W.floorOf(p), best = null;
    W.pieces.forEach(function (q) {
      if (q === p || q.host || q.wall || W.floorOf(q) !== f || !TABLES.test(q.id)) return;
      var ft = W.foot(q), nx = Math.max(ft[0], Math.min(ft[2], cx)), ny = Math.max(ft[1], Math.min(ft[3], cy)), dx = nx - cx, dy = ny - cy, dd = Math.hypot(dx, dy);
      if (dd > .55 || dd < .01) return;   // touching the chair's tile on a side
      if (!best || dd < best.d) best = { d: dd, p: q, dir: Math.abs(dx) >= Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)] };
    });
    return best;
  }
  SS.tableFor = tableFor;

  // ---------- the cats ----------
  function catThink(G, a, dt) {
    var W = G.W;
    if (a.held) return;   // a Life action has the cat
    if (a.react && a.path.length === 0 && !a.react.going) {
      var p = W.byUid[a.react.uid]; a.react.going = true;
      if (!p) { a.react = null; return; }
      if (walkTo(W, a, function (f, x, y) { return f === W.floorOf(p) && W.useTiles(p).some(function (q) { return q[0] === x && q[1] === y; }); })) {
        a.arrive = function () { a.bubble = { icon: a.who === 'louie' ? '!' : 'heart', until: performance.now() + 1600 }; a.wait = 1.6; a.next = p.uid; };
      } else a.react = null;
      return;
    }
    if (a.path.length) return;
    a.wait -= dt;
    if (a.wait <= 0 && catNudge(G, a)) return;
    if (a.wait > 0) return;
    if (a.next) { var np = W.byUid[a.next]; a.next = null; a.react = null; if (np && (SS.catNaps(W.def(np)) || W.def(np).kind === 'rug')) { seatOn(W, a, np, a.who === 'louie' ? 'curl' : 'loaf'); if (a.who === 'louie') SS.moment(G, 'louie-nap', { f: a.f, x: a.x, y: a.y }); a.bubble = { icon: 'z', until: performance.now() + 9000 }; a.wait = rand(14, 30); return; } }
    // a cat sitting a while grooms now and then, about one time in four, for 3 to 5 seconds (free animation fixes, Job 1)
    if (a.pose === 'sit' && !a.side && !a.on && Math.random() < .25) { a.pose = 'lick'; a.wait = rand(3, 5); return; }
    getUp(W, a); a.bubble = null; a.side = false;
    var roll = Math.random();
    // Louie naps most of the day in the coziest spot; Ralph flops in the middle of the floor and lies on rugs
    var naps = W.pieces.filter(function (p) { var d = W.def(p); return !p.host && !p.wall && (SS.catNaps(d) || (a.who === 'ralph' && d.kind === 'rug')); });
    if (roll < (a.who === 'louie' ? .45 : .3) && naps.length) {
      var pref = naps.filter(function (p) { var d = W.def(p); return a.who === 'louie' ? (d.use === 'bed' || p.id === 'cat-bed' || d.use === 'sofa') : (d.kind === 'rug' || d.use === 'sofa'); });
      var target = (pref.length ? pref : naps)[Math.floor(Math.random() * (pref.length || naps.length))];
      if (walkTo(W, a, function (f, x, y) { return f === W.floorOf(target) && W.useTiles(target).some(function (q) { return q[0] === x && q[1] === y; }); })) {
        a.arrive = function () { if (W.byUid[target.uid]) { seatOn(W, a, target, a.who === 'louie' ? (Math.random() < .5 ? 'curl' : 'loaf') : 'loaf'); a.bubble = { icon: 'z', until: performance.now() + 8000 }; } a.wait = rand(15, 35); };
        return;
      }
    }
    // wander: mostly on this floor, now and then up or down the stairs
    var f = roll > .92 ? Math.floor(Math.random() * W.floors) : a.f, tries = 0, gx, gy;
    do { gx = W.ax + Math.floor(Math.random() * W.home.w); gy = W.ay + Math.floor(Math.random() * W.home.d); tries++; } while (!W.walkable(f, gx, gy) && tries < 30);
    if (tries < 30 && walkTo(W, a, function (ff, x, y) { return ff === f && x === gx && y === gy; })) a.arrive = function () { a.pose = 'sit'; a.side = Math.random() < .5; a.wait = rand(3, 9); };   // half the time it sits side-on, the way it walked
    else a.wait = rand(2, 5);
  }
  // after FILL, each hungry cat walks to the bowl and eats for about 6 seconds, its eat picture facing the bowl (free animation
  // fixes, Job 1). Two cats take two sides of the bowl when it has them
  var EAT_HUNGRY = .6;
  function catsEat(G, bowl) {
    var W = G.W; if (!bowl || !W.byUid[bowl.uid] || G.mode !== 'life') return;
    var tiles = W.useTiles(bowl), n = 0, ft = W.foot(bowl), bx = (ft[0] + ft[2]) / 2, by = (ft[1] + ft[3]) / 2;
    [G.cats.louie, G.cats.ralph].forEach(function (cat) {
      if (!cat || cat.held || cat.hidden || SS.catNeedsOf(G, cat.who).hunger >= EAT_HUNGRY) return;
      var ut = tiles[Math.min(n, tiles.length - 1)]; if (!ut) return;
      getUp(W, cat); cat.arrive = null; cat.react = null;
      if (!walkTo(W, cat, function (f, x, y) { return f === W.floorOf(bowl) && x === ut[0] && y === ut[1]; })) return;
      n++;
      cat.arrive = function () { if (!W.byUid[bowl.uid]) return; var dx = bx - cat.x, dy = by - cat.y; cat.flip = (dx - dy) < 0; cat.back = (dx + dy) < 0; cat.pose = 'eat'; cat.wait = 6; };
    });
  }
  SS.catsEat = catsEat;
  // a cat with a low need nudges her (spec 006, part D): hungry, Louie sits by the bowl and chats and Ralph flops by the
  // fridge; bored, a cat knocks a small thing off a table (it can always be picked back up); a dirty box, a grumpy face by it
  function catNudge(G, a) {
    var W = G.W, low = SS.catLow(G, a.who);
    if (!low || Math.random() < .35) return false;
    var spot = low === 'hunger' ? W.pieces.find(function (p) { return p.id === (a.who === 'ralph' ? 'fridge' : 'cat-bowls'); }) || W.pieces.find(function (p) { return p.id === 'cat-bowls'; })
      : low === 'litter' ? W.pieces.find(function (p) { return p.id === 'litter-box'; }) : null;
    if (low === 'play') {
      var smalls = W.pieces.filter(function (p) { return p.host && W.floorOf(p) === a.f && W.def(p).kind === 'small' && !W.def(p).lamp; });
      var thing = smalls[Math.floor(Math.random() * smalls.length)];
      if (!thing) return false;
      var hostP = W.hostOf(thing);
      if (!walkTo(W, a, function (f, x, y) { return f === W.floorOf(hostP) && W.useTiles(hostP).some(function (q) { return q[0] === x && q[1] === y; }); })) return false;
      a.arrive = function () {
        if (!W.byUid[thing.uid] || !thing.host) return;
        var t0 = a.tile(), q = StudioMove.nearestOpen(t0.x, t0.y, W.lot, W.lot, function (x, y) { return W.check({ id: thing.id, f: t0.f, x: x, y: y, r: 0 }, thing).ok; });
        if (!q) return;
        thing.knocked = { host: thing.host, spot: thing.spot };   // where it came from: it goes back by itself next time, or by PUT IT BACK (gentler, Job 1)
        delete thing.host; delete thing.spot; thing.f = t0.f; thing.x = q[0]; thing.y = q[1]; thing.r = 0; SS.forgetSprite(thing.uid);
        a.bubble = { icon: '!', until: performance.now() + 1800 }; a.wait = 4; G.changed(true);
      };
      return true;
    }
    if (!spot) return false;
    if (!walkTo(W, a, function (f, x, y) { return f === W.floorOf(spot) && W.useTiles(spot).some(function (q) { return q[0] === x && q[1] === y; }); })) return false;
    a.arrive = function () {
      a.pose = low === 'hunger' && a.who === 'ralph' ? 'loaf' : 'sit';
      a.bubble = { icon: low === 'litter' ? 'grumpy' : a.who === 'louie' ? 'dots' : 'treat', until: performance.now() + 6000 };
      a.wait = 8 + Math.random() * 6;
    };
    return true;
  }

  // a knocked-off piece back on its table: its old spot, or the nearest free one on that table; false when the table is gone
  // or full (the piece stays where it is and forgets the table). Gentler moments, Job 1
  SS.putBack = function (G, p) {
    var W = G.W, k = p.knocked; if (!k) return false;
    var host = W.byUid[k.host]; delete p.knocked;
    if (!host) return false;
    var spots = (W.def(host).spots || []).map(function (s, i) { return i; }).filter(function (i) { return W.check({ id: p.id, host: host.uid, spot: i }, p).ok; });
    if (!spots.length) return false;
    var i = spots.indexOf(k.spot) >= 0 ? k.spot : spots.sort(function (a, b) { return Math.abs(a - k.spot) - Math.abs(b - k.spot); })[0];
    delete p.x; delete p.y; delete p.r; p.host = host.uid; p.spot = i; p.f = W.floorOf(host);
    if (SS.forgetSprite) SS.forgetSprite(p.uid);
    return true;
  };
  // a new piece: the nearest cat on the same floor walks over to see it, and naps on it if it's cozy (bible, The cats)
  SS.catsNotice = function (G, p) {
    var f = G.W.floorOf(p), cats = [G.cats.louie, G.cats.ralph].filter(function (a) { return a.f === f && !a.held; });
    if (!cats.length) cats = [G.cats.louie, G.cats.ralph].filter(function (a) { return !a.held; });
    if (!cats.length) return;
    var ft = G.W.foot(p.host ? G.W.hostOf(p) : p);
    cats.sort(function (a, b) { return Math.hypot(a.x - ft[0], a.y - ft[1]) - Math.hypot(b.x - ft[0], b.y - ft[1]); });
    var cat = cats[0]; getUp(G.W, cat); cat.path = []; cat.arrive = null; cat.react = { uid: (p.host ? G.W.hostOf(p) : p).uid };
  };

  // ---------- setting up ----------
  function seatFor(G, a, id, n) { var ps = G.W.pieces.filter(function (p) { return p.id === id; }); var p = ps[n || 0]; if (!p) return false; var ut = G.W.useTiles(p)[0]; if (!ut) return false; a.f = p.f; a.x = ut[0] + .5; a.y = ut[1] + .5; seatOn(G.W, a, p, 'sit'); return true; }
  function standAt(G, a, f, x, y) { var q = StudioMove.nearestOpen(x, y, G.W.lot, G.W.lot, function (xx, yy) { return G.W.walkable(f, xx, yy); }); if (q) { a.f = f; a.x = q[0] + .5; a.y = q[1] + .5; } }
  SS.makeAgents = function (G) {
    var W = G.W, ax = W.ax, ay = W.ay;
    var sarah = Agent('sarah', 'person', 0, ax + 4, ay + 8), keegan = Agent('keegan', 'person', 1, ax + 6, ay + 6);
    var louie = Agent('louie', 'cat', 0, ax + 5, ay + 7), ralph = Agent('ralph', 'cat', 0, ax + 3, ay + 2);
    // Keegan at his desk in the study; Sarah on the living-room sofa in Sandbox, up and about in Life
    if (!seatFor(G, keegan, 'desk-chair')) standAt(G, keegan, 1, ax + 4, ay + 6);
    if (G.mode === 'life') { standAt(G, sarah, 0, ax + 4, ay + 7); sarah.flip = true; }
    else if (!seatFor(G, sarah, 'three-seat-sofa')) standAt(G, sarah, 0, ax + 4, ay + 8);
    standAt(G, louie, 0, ax + 6, ay + 10); standAt(G, ralph, 0, ax + 3, ay + 1);
    G.people = { sarah: sarah, keegan: keegan }; G.cats = { louie: louie, ralph: ralph };
    G.agents = [sarah, keegan, louie, ralph];
    G.queue = []; G.act = null;
  };
  // ---------- Keegan's day (spec 006, part D, Idle life) ----------
  // When she opens Life he's already busy with something from the current time of day's pool; he moves on every 5 to 15
  // minutes of play, cooks near mealtimes, and a meal he finishes goes on the table with a sparkle. Picks don't repeat until
  // the pool runs out (studio-bible/play.md); the shown list is saved. The pools are private data (placeholder in the repo).
  function partOfDay(d) { var h = d.getHours(); return h >= 6 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'daytime' : h >= 17 && h < 22 ? 'evening' : 'lateNight'; }
  function mealtime(d) { var h = d.getHours(); return (h >= 7 && h < 9) || (h >= 12 && h < 13) || (h >= 18 && h < 20); }
  function pickActivity(G) {
    var pool = ((window.SS_PRIVATE || {}).idleLife || {})[partOfDay(SS.now())] || [];
    if (!pool.length) return null;
    if (mealtime(SS.now())) { var cook = pool.filter(function (x) { return x.at === 'stove'; })[0]; if (cook && (!G.kday || G.kday.at !== 'stove')) return cook; }
    var S = G.save; S.shown = S.shown || {}; var key = 'idle.' + partOfDay(SS.now()), sh = S.shown[key] || (S.shown[key] = []);
    var left = pool.filter(function (x) { return sh.indexOf(x.text) < 0; }); if (!left.length) { sh.length = 0; left = pool.slice(); }
    var a = left[Math.floor(Math.random() * left.length)]; sh.push(a.text); return a;
  }
  function startActivity(G, first) {
    var K = G.people.keegan, W = G.W, act = pickActivity(G);
    if (!act) return;
    var spots = W.pieces.filter(function (p) { var u = W.def(p).use; return (u === act.at || (act.at === 'desk' && u === 'desk')) && W.useTiles(p).length; });
    if (act.at === 'desk') { var chair = W.pieces.filter(function (p) { return p.id === 'desk-chair'; })[0]; if (chair) spots = [chair]; }
    var p = spots[Math.floor(Math.random() * spots.length)];
    G.kday = { text: act.text, at: act.at, busy: !!act.busy, left: (5 + Math.random() * 10) * 60, piece: p ? p.uid : null };
    if (!p) return;
    var settle = function () { var d = W.def(p); if (d.seat && act.at !== 'stove' && act.at !== 'bookshelf') seatOn(W, K, p, d.use === 'bed' ? 'lie' : 'sit'); K.bubble = act.at === 'bed' ? { icon: 'z' } : null; if (act.at === 'stove') callRalph(G, p); };
    getUp(W, K);
    if (first) { var ut = W.useTiles(p)[0]; if (ut) { K.f = W.floorOf(p); K.x = ut[0] + .5; K.y = ut[1] + .5; K.path = []; settle(); } }
    else if (walkTo(W, K, function (f, x, y) { return f === W.floorOf(p) && W.useTiles(p).some(function (q) { return q[0] === x && q[1] === y; }); })) K.arrive = settle;
  }
  function callRalph(G, stove) { // Ralph turns up whenever Keegan cooks (bible, Ralph)
    var Rl = G.cats.ralph, W = G.W; if (Rl.held || Rl.on) return;
    if (walkTo(W, Rl, function (f, x, y) { return f === W.floorOf(stove) && Math.abs(x - stove.x) + Math.abs(y - stove.y) <= 3; })) Rl.arrive = function () { Rl.pose = 'sit'; Rl.bubble = { icon: 'heart', until: performance.now() + 3000 }; Rl.wait = 20; };
  }
  function serveMeal(G, quiet) { // a finished meal on the table, with a sparkle (bible, Cooking); any table with a free spot will do
    var W = G.W, best = null;
    W.pieces.forEach(function (h) { var d = W.def(h); if (!d.spots.length || !/dining|bistro|island/.test(h.id)) return; d.spots.forEach(function (sp, i) { if (!best && W.check({ id: 'plated-meal', host: h.uid, spot: i }).ok) best = { host: h.uid, spot: i }; }); });
    if (!best) W.pieces.forEach(function (h) { var d = W.def(h); if (!d.spots.length || /counter|shelf|stand|dresser|nightstand/.test(h.id) || W.floorOf(h) !== 0) return; d.spots.forEach(function (sp, i) { if (!best && W.check({ id: 'plated-meal', host: h.uid, spot: i }).ok) best = { host: h.uid, spot: i }; }); });
    if (!best) return null;
    var p = W.add({ id: 'plated-meal', host: best.host, spot: best.spot, sw: 0, props: true }); p.f = W.floorOf(p);
    G.changed(true); if (!quiet) G.toast('KEEGAN MADE DINNER', 2200, 'It\'s on the table. Tap it to eat.');
    return p;
  }
  SS.serveMeal = serveMeal;
  SS.callRalph = function (G, near) { callRalph(G, near); };
  SS.keeganBack = function (G) { if (G.mode === 'life' && G.kday && G.kday.piece && G.W.byUid[G.kday.piece]) { getUp(G.W, G.people.keegan); startActivityBack(G); } };   // back to what he was doing (together.js)
  function startActivityBack(G) { var K = G.people.keegan, W = G.W, p = W.byUid[G.kday.piece]; if (walkTo(W, K, function (f, x, y) { return f === W.floorOf(p) && W.useTiles(p).some(function (q) { return q[0] === x && q[1] === y; }); })) K.arrive = function () { var d = W.def(p); if (d.seat && G.kday.at !== 'stove' && G.kday.at !== 'bookshelf') seatOn(W, K, p, d.use === 'bed' ? 'lie' : 'sit'); }; }
  SS.keeganNext = function (G) { if (G.mode === 'life') { G.people.keegan.act = null; startActivity(G, false); } };   // back to his day after a together moment
  SS.startKeeganDay = function (G) { if (G.mode === 'life') { G.kday = null; startActivity(G, true); } };
  // Keegan's idle life as poses: stirring at the stove, typing at the desk, gaming on the sofa (the TV on), reading at the shelf
  function keeganPose(G, K, kd) {
    var W = G.W, p = kd.piece && W.byUid[kd.piece], beat = Math.floor(performance.now() / 250);
    if (G.typingDesk && !(kd.at === 'desk' && K.pose === 'sit' && !K.path.length)) { var dk0 = W.byUid[G.typingDesk]; if (dk0) { dk0.typing = 0; SS.forgetSprite(dk0.uid); G.version++; } G.typingDesk = null; }   // the screen goes back when he stops
    var tvOff = function () { if (kd.tv && W.byUid[kd.tv]) { W.byUid[kd.tv].lit = false; G.version++; } kd.tv = null; };
    if (!p || K.path.length || (kd.at !== 'stove' && kd.at !== 'bookshelf' && K.on !== p.uid && kd.at !== 'desk')) { K.act = null; if (kd.tv && kd.at !== 'sofa') tvOff(); return; }
    var q = SS.vp(p.x + .5, p.y + .5, 0), me = SS.vp(K.x, K.y, 0), flip = q[0] < me[0], behind = q[1] < me[1];
    if (kd.at === 'stove') K.act = { kind: 'arms', name: behind ? 'stirBack' : 'stir', back: behind, flip: flip, t: beat % 4 };
    else if (kd.at === 'bookshelf') K.act = { kind: 'arms', name: behind ? 'readBack' : 'read', back: behind, flip: flip, t: beat % 16 };
    else if (kd.at === 'desk' && K.pose === 'sit') { K.act = { kind: 'type', t: beat % 6 }; var tb = SS.tableFor(W, p), dk = tb && tb.p; if (dk && !G.tgKeys) { var ty = 1 + beat % 12; if (dk.typing !== ty) { dk.typing = ty; G.typingDesk = dk.uid; SS.forgetSprite(dk.uid); G.version++; } } }   // lines of text fill the screen
    else if (kd.at === 'sofa' && K.pose === 'sit') {
      K.act = /gam|play/i.test(kd.text) ? { kind: 'game', t: beat % 6 } : null;
      if (K.act && !kd.tv) { var tv = W.pieces.filter(function (x) { return W.def(x).use === 'tv' && W.floorOf(x) === K.f; })[0]; if (tv) { tv.lit = true; kd.tv = tv.uid; G.version++; } }   // the TV on while he plays
    } else K.act = null;
  }
  function keeganDay(G, dt) {
    var K = G.people.keegan, kd = G.kday;
    if (!kd) return;
    if (G.act && (G.act.job.act.together || G.act.job.act.both)) return;   // he's with her
    if (G.scene || G.tgRest || (G.tgLight && G.tgLight.movedK)) return;   // a together moment (together.js)
    keeganPose(G, K, kd);   // his idle life on his body (action-poses-v3)
    kd.left -= dt;
    if (kd.left > 0) return;
    if (kd.at === 'stove' && /cook|dinner|breakfast|lunch/i.test(kd.text)) serveMeal(G);
    if (SS.moodKeegan) SS.moodKeegan(G, kd);   // the mood it leaves him (needs.js; spec 006 part C)
    if (kd.tv && G.W.byUid[kd.tv]) G.W.byUid[kd.tv].lit = false; K.act = null;   // the TV goes off when he stops
    startActivity(G, false);
    if (G.waitK0) { var job = G.waitK0; G.waitK0 = null; SS.chooseAction(G, job.target, job.act); }
  }

  // small cute touches (free animation fixes, Job 7): both idle within 4 tiles, now and then one turns to face the other for
  // a few seconds, then back to what they were doing; a cat walking by within 2 tiles can get the same glance. Only the
  // facing they're drawn with changes (the draw above), so nothing they're doing waits on it, and nothing is saved
  var GLANCE_NEAR = 4, GLANCE_CAT = 2, GLANCE_EVERY = 12;   // tiles; about once in this many seconds while they're close
  function idleNow(G, a) { return !a.hidden && !a.inPic && !a.path.length && !a.act && !a.face && (a.pose === 'stand' || a.pose === 'sit') && !(a === G.people.sarah && G.act); }
  function glances(G, dt, now) {
    if (G.scene || G.tgRest) return;
    var S = G.people.sarah, K = G.people.keegan; if (!S || !K) return;
    var near = function (a, b, r) { return a.f === b.f && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) <= r; }, busy = function (a) { return a.glance && now < a.glance.until; };
    [S, K].forEach(function (a) { if (a.glance && (now >= a.glance.until || !idleNow(G, a))) a.glance = null; });
    if (!busy(S) && !busy(K) && idleNow(G, S) && idleNow(G, K) && near(S, K, GLANCE_NEAR) && Math.random() < dt / GLANCE_EVERY) { var by = Math.random() < .5 ? S : K; by.glance = { at: by === S ? K : S, until: now + rand(2, 4) * 1000 }; }
    [G.cats && G.cats.louie, G.cats && G.cats.ralph].forEach(function (cat) {
      if (!cat || !cat.path.length || cat.glanced) { if (cat && !cat.path.length) cat.glanced = false; return; }
      [S, K].forEach(function (a) { if (!cat.glanced && !busy(a) && idleNow(G, a) && near(a, cat, GLANCE_CAT)) { cat.glanced = true; if (Math.random() < .5) a.glance = { at: cat, until: now + 2000 }; } });   // one chance a walk
    });
  }
  SS.glances = glances;
  SS.updateAgents = function (G, dt) {
    var now = performance.now();
    G.agents.forEach(function (a) {
      step(a, dt);
      if (a.bubble && a.bubble.until && now > a.bubble.until) a.bubble = null;
      if (a.kind === 'cat') catThink(G, a, dt);
      if (a.on && !G.W.byUid[a.on]) getUp(G.W, a);   // her seat was moved or put away
    });
    if (G.mode === 'life') glances(G, dt, now);
    if (G.mode === 'life') { runActions(G, dt); SS.tickNeeds(G, dt); keeganDay(G, dt); SS.tickPhone(G, dt); if (SS.TG) SS.TG.update(G, dt); }
    if (G.party) SS.partyTick(G, dt);   // guests arriving and mingling (party.js)
  };
  SS.agentGetUp = function (G, a) { getUp(G.W, a); };
  // party guests (party.js): a new walking figure in the home, and walking one to the nearest tile that passes goal(f, x, y)
  SS.addAgent = function (G, who, kind, f, x, y) { var a = Agent(who, kind, f, x, y); G.agents.push(a); return a; };
  SS.walkAgent = function (G, a, goal) { return walkTo(G.W, a, goal); };
  SS.seatSarah = function (G, p, pose) { seatOn(G.W, G.people.sarah, p, pose); };
  SS.seatPerson = function (G, a, p, pose) { seatOn(G.W, a, p, pose); };   // for the checks

  // ---------- Sarah's actions (spec 006, part B, Starter actions) ----------
  // dur in seconds. how: 'sit' | 'lie' | 'stand' | 'tub'
  // fill: how much each need fills over the whole action (spec 006, part B's Fills column; part C). together: Keegan joins
  // (spec 006, part D); with: the piece the two of them go to when she asks Keegan
  var ACTIONS = {
    bed: [{ name: 'SLEEP', icon: 'z', dur: 30, how: 'lie', sleep: true, fill: { energy: 1 } }, { name: 'NAP', icon: 'z', dur: 15, how: 'lie', fill: { energy: .4 } }, { name: 'LIE IN', sub: 'WITH KEEGAN', icon: 'heart', dur: 20, how: 'lie', together: true, fill: { energy: .3, fun: .2 } }],
    sofa: [{ name: 'SIT', icon: 'seat', dur: 10, how: 'sit', fill: { energy: .08, fun: .05 } }, { name: 'WATCH', sub: 'A SHOW', icon: 'tv', dur: 20, how: 'sit', tv: true, fill: { fun: .3, energy: .08 } }, { name: 'CUDDLE UP', sub: 'WITH KEEGAN', icon: 'heart', dur: 18, how: 'sit', together: true, fill: { fun: .3, energy: .1 } }],
    chair: [{ name: 'SIT', icon: 'seat', dur: 10, how: 'sit', fill: { energy: .08, fun: .05 } }],
    fridge: [{ name: 'SNACK', icon: 'snack', dur: 6, how: 'stand', fx: 'snack', fill: { hunger: .35 } }, { name: 'COOK', icon: 'pan', fx: 'cook', instant: true }],
    stove: [{ name: 'COOK', icon: 'pan', fx: 'cook', instant: true }],
    easel: [{ name: 'PAINT', icon: 'brush', dur: 20, how: 'stand', fx: 'paint', fill: { fun: .35 } }, { name: 'SEASONAL', sub: 'CRAFT', icon: 'star', dur: 20, how: 'stand', fx: 'craft', fill: { fun: .35 } }],
    tub: [{ name: 'BATH', icon: 'bath', dur: 25, how: 'tub', fx: 'bath', fill: { energy: .25, fun: .2 } }],
    bookshelf: [{ name: 'READ', icon: 'book', dur: 15, how: 'stand', fx: 'read', fill: { fun: .25 } }, { name: 'MEMORY', sub: 'BOOK', icon: 'book', fx: 'book', instant: true }],
    desk: [{ name: 'FIND A GIG', icon: 'star', fx: 'gig', instant: true }, { name: 'VIDEO-CALL', sub: 'MOM', icon: 'chat', dur: 20, how: 'stand', fx: 'call', fill: { fun: .3 } }],   // hers alone: Keegan's busy-or-not doesn't apply (bug round Job 3, Dec 8)
    wardrobe: [{ name: 'CHANGE', sub: 'OUTFIT', icon: 'heart', fx: 'style', instant: true }],   // the Style screen (spec 002; style.js)
    lamp: [{ name: 'LIGHT', sub: 'ON / OFF', icon: 'lamp', dur: 1, how: 'stand', fx: 'lamp' }],
    tv: [{ name: 'WATCH', sub: 'A SHOW', icon: 'tv', dur: 20, how: 'stand', tv: true, fill: { fun: .3 } }],
    cat: [{ name: 'PET', icon: 'heart', dur: 4, how: 'stand', fx: 'pet', fill: { fun: .1 } }, { name: 'TREAT', icon: 'treat', dur: 5, how: 'stand', fx: 'treat', fill: { fun: .08 } }, { name: 'PLAY', icon: 'star', dur: 10, how: 'stand', fx: 'play', fill: { fun: .25 } }],
    keegan: [{ name: 'CHAT', icon: 'chat', dur: 10, how: 'stand', fx: 'chat', fill: { fun: .2 }, both: true }, { name: 'HUG', icon: 'heart', dur: 3, how: 'stand', fx: 'hug', fill: { fun: .12, energy: .1 }, both: true, pool: 'hugs' },
      { name: 'KISS', icon: 'heart', dur: 2.5, how: 'stand', fx: 'kiss', fill: { fun: .3 }, both: true, pool: 'kisses' }, { name: 'CUDDLE UP', icon: 'seat', dur: 18, how: 'sit', together: true, with: 'sofa', fill: { fun: .3, energy: .1 } },
      { name: 'PLAY', sub: 'A GAME', icon: 'tv', dur: 20, how: 'sit', together: true, with: 'sofa', tv: true, fill: { fun: .4 } }, { name: 'GO TO BED', icon: 'z', dur: 30, how: 'lie', together: true, with: 'bed', sleep: true, fill: { energy: 1 } },
      { name: 'COOK', sub: 'TOGETHER', icon: 'pan', fx: 'cook', instant: true, both: true },
      // Wind down together (bible, Winding down; spec 006 part D): the joint, the bong or a brownie, now that they have pictures
      // (Finish-art Job 3, Dec 8; winddown.js). Its icon is a pot leaf (Keegan, Dec 8)
      { name: 'WIND DOWN', sub: 'TOGETHER', icon: 'leaf', fx: 'winddown', instant: true, both: true }],
    bowl: [{ name: 'FILL', sub: 'THE BOWL', icon: 'treat', dur: 4, how: 'stand', fx: 'fill' }],
    litter: [{ name: 'SCOOP', icon: 'star', dur: 6, how: 'stand', fx: 'scoop' }],
    sarah: [{ name: 'CHARGE', sub: 'HER PHONE', icon: 'lamp', fx: 'charge', instant: true }],
    gift: [{ name: 'OPEN', sub: 'THE GIFT', icon: 'heart', dur: 3, how: 'stand', fx: 'open', fill: { fun: .2 } }],
    meal: [{ name: 'EAT', icon: 'snack', dur: 8, how: 'stand', fx: 'eat', fill: { hunger: .6, fun: .05 } }],
    backdoor: [{ name: 'GO TO', sub: 'THE YARD', icon: 'star', fx: 'yard', instant: true }]
  };
  SS.ACTIONS = ACTIONS;
  // what each action reads as at the top of Sarah's bubble while she does it (spec 006, part C, What she's doing)
  var DOING = { SLEEP: 'Sleeping', NAP: 'Napping', 'LIE IN': 'Lying in', SIT: 'Sitting down', WATCH: 'Watching a show',
    'CUDDLE UP': 'Cuddling up', SNACK: 'Having a snack', PAINT: 'Painting', SEASONAL: 'Making a craft', BATH: 'Taking a bath',
    READ: 'Reading', LIGHT: 'Switching a light', CHAT: 'Chatting', HUG: 'Hugging Keegan', KISS: 'Kissing Keegan',
    'GO TO BED': 'Going to bed', 'VIDEO-CALL': 'Calling Mom', FILL: 'Filling the bowl', SCOOP: 'Scooping the litter', OPEN: 'Opening a gift', EAT: 'Eating dinner' };
  SS.sarahDoing = function (G) {
    if (G.hunt) return 'Finding the charger';
    if (G.act) {
      var a = G.act.job.act, tg = G.act.job.target, cat = tg.agent && tg.agent.kind === 'cat' ? tg.agent.who.charAt(0).toUpperCase() + tg.agent.who.slice(1) : '';
      if (a.fx === 'pet') return 'Petting ' + cat;
      if (a.fx === 'treat') return 'Treating ' + cat;
      if (a.fx === 'play') return 'Playing with ' + cat;
      if (a.name === 'PLAY') return 'Gaming with Keegan';
      return DOING[a.name] || null;
    }
    if (G.idle) return G.idle.text;
    if (G.charging) return 'Charging her phone';
    return null;
  };
  SS.actionsFor = function (G, target) {
    // Style for either of them, and Ralph's bowtie (spec 002, parts A and B)
    if (target.agent) {
      if (target.agent.kind === 'cat') return target.agent.who === 'ralph' ? ACTIONS.cat.concat([{ name: 'BOWTIE', sub: 'ON / OFF', icon: 'heart', fx: 'bow', instant: true }]) : ACTIONS.cat;
      if (target.agent.who === 'keegan') return ACTIONS.keegan.filter(function (a) { return a.fx !== 'winddown' || (SS.WD && SS.WD.ready()); }).concat(SS.TG ? SS.TG.keeganActions(G) : [], [{ name: 'STYLE', sub: 'HIS OUTFIT', icon: 'heart', fx: 'style', who: 'keegan', instant: true }]);
      return (SS.phoneOf(G) < .99 && !G.charging && !G.hunt ? ACTIONS.sarah : []).concat([{ name: 'STYLE', sub: 'HER OUTFIT', icon: 'heart', fx: 'style', who: 'sarah', instant: true }]);
    }
    if (target.door) return target.door.front ? [{ name: 'GO', sub: 'OUTSIDE', icon: 'star', fx: 'outside', instant: true }] : ACTIONS.backdoor;   // the street, or the yard
    var d = G.W.def(target.piece), own = d.use ? ACTIONS[d.use] : null;
    if (SS.noteOn && SS.noteOn(G, target.piece)) return [{ name: 'LOOK', icon: 'heart', fx: 'look', instant: true }].concat(own || []);   // a note from Keegan hides here (spec 007, part C)
    if (target.piece.knocked) return [{ name: 'PUT IT BACK', icon: 'heart', fx: 'putback', instant: true }].concat(own || []);   // a cat knocked it off its table (gentler, Job 1)
    if (target.piece.dress && d.use !== 'gift') return [{ name: 'KEEP IT', icon: 'heart', fx: 'keep', instant: true }].concat(own || []);   // day dressing she can keep (spec 009)
    return own;
  };
  // she picked an action: do it now, or line it up (up to 3)
  SS.chooseAction = function (G, target, act) {
    if (!act.dur) return 'none';
    SS.stopSarahIdle(G);   // she taps anything: Sarah stops and is hers to play
    if (G.kday && G.kday.busy && (act.together || act.both)) { G.waitK0 = { target: target, act: act }; return 'busy'; }
    if (act.with) {
      var W = G.W, s = G.people.sarah, f = s.f;
      var ps = W.pieces.filter(function (p) { return W.def(p).use === act.with && W.useTiles(p).length; });
      ps.sort(function (a, b) { return (W.floorOf(a) === f ? 0 : 100) + Math.hypot(a.x - s.x, a.y - s.y) - (W.floorOf(b) === f ? 0 : 100) - Math.hypot(b.x - s.x, b.y - s.y); });
      if (!ps.length) { G.toast('THERE\'S NO ' + act.with.toUpperCase() + ' YET', 1400); return 'none'; }
      target = { piece: ps[0] };
    }
    var job = { target: target, act: act };
    if (G.act || G.people.sarah.path.length) { if (G.queue.length < 3) { G.queue.push(job); return 'queued'; } return 'full'; }
    startJob(G, job); return 'now';
  };
  SS.stopActions = function (G) { // tapping anywhere else stops the action; nothing is lost
    SS.stopSarahIdle(G);
    var s = G.people.sarah; if (G.act) finishJob(G, true); G.queue = []; s.path = []; s.arrive = null; getUp(G.W, s);
  };
  function targetTiles(G, tg) {
    var W = G.W;
    if (tg.agent) { var t = tg.agent.tile(); return [[t.x + 1, t.y], [t.x, t.y + 1], [t.x - 1, t.y], [t.x, t.y - 1]].filter(function (q) { return W.walkable(t.f, q[0], q[1]) && !W.wallBetween(t.f, t.x, t.y, q[0], q[1]); }).map(function (q) { return [t.f, q[0], q[1]]; }); }
    if (tg.door) return [[tg.door.f, tg.door.x, tg.door.y]];
    var p = tg.piece, f = W.floorOf(p); return W.useTiles(p).map(function (q) { return [f, q[0], q[1]]; });
  }
  function startJob(G, job) {
    var s = G.people.sarah, W = G.W;
    var goals = targetTiles(G, job.target);
    if (job.target.agent && job.target.agent.kind === 'cat') { job.target.agent.held = true; job.target.agent.path = []; job.target.agent.arrive = null; }
    var here = s.tile();
    var at = goals.some(function (g) { return g[0] === here.f && g[1] === here.x && g[2] === here.y; }) && !s.on;
    G.act = { job: job, t: 0, started: false };
    if (job.act.together && job.target.piece) keeganComes(G, G.act);
    if (at) { begin(G); return; }
    if (job.act.both && job.target.agent && job.target.agent.who === 'keegan' && meetHalfway(G, G.act)) return;
    if (!goals.length || !walkTo(W, s, function (f, x, y) { return goals.some(function (g) { return g[0] === f && g[1] === x && g[2] === y; }); })) { G.toast('SARAH CAN\'T GET THERE', 1400); finishJob(G, true); return; }
    s.arrive = function () { begin(G); };
  }
  // together actions: Keegan sets off for the piece the moment she does, not when she gets there (Keegan, Nov 26)
  function keeganComes(G, A) {
    var W = G.W, a = A.job.act, K0 = G.people.keegan, piece = A.job.target.piece; A.kComing = true;
    A.keegan = A.keegan || { seat: K0.on, tile: K0.onTile }; getUp(W, K0); A.waitK = true;
    if (walkTo(W, K0, function (f, x, y) { return f === W.floorOf(piece) && W.useTiles(piece).some(function (q) { return q[0] === x && q[1] === y; }); })) K0.arrive = function () { if (G.act === A) { seatOn(W, K0, piece, a.how === 'lie' ? 'lie' : 'sit'); K0.bubble = { icon: 'heart', until: performance.now() + 2000 }; } A.waitK = false; };
    else A.waitK = false;
  }
  // chat, hug and kiss: Keegan gets up and meets her halfway, so a hug doesn't wait on her crossing the house (Keegan, Nov 26)
  function meetHalfway(G, A) {
    var W = G.W, s = G.people.sarah, K = G.people.keegan;
    getUp(W, s); var st = s.tile();
    if (!W.walkable(st.f, st.x, st.y)) { var q0 = StudioMove.nearestOpen(st.x, st.y, W.lot, W.lot, function (x, y) { return W.walkable(st.f, x, y); }); if (!q0) return false; s.x = q0[0] + .5; s.y = q0[1] + .5; s.z = 0; st = s.tile(); }
    var goals = targetTiles(G, A.job.target);
    var nodes = W.path({ f: st.f, x: st.x, y: st.y }, function (f, x, y) { return goals.some(function (g) { return g[0] === f && g[1] === x && g[2] === y; }); });
    if (!nodes || nodes.length < 4) return false;   // close by: she just walks over
    var mid = Math.floor((nodes.length - 1) / 2), m = -1;
    for (var k = 0; k < nodes.length && m < 0; k++) [mid - k, mid + k].forEach(function (i) { if (m < 0 && i >= 1 && i + 1 < nodes.length && !nodes[i].stair && !nodes[i + 1].stair && nodes[i].f === nodes[i + 1].f) m = i; });
    if (m < 0) return false;
    var meS = nodes[m], meK = nodes[m + 1];
    A.keegan = { seat: K.on, tile: K.onTile }; getUp(W, K);
    if (!walkTo(W, K, function (f, x, y) { return f === meK.f && x === meK.x && y === meK.y; })) { A.keegan = null; return false; }
    SS.walkNodes(s, nodes.slice(0, m + 1));
    var here = 0, both = function () { if (++here === 2 && G.act === A) begin(G); };
    s.arrive = both; K.arrive = both;
    return true;
  }
  function begin(G) {
    var s = G.people.sarah, A = G.act; if (!A) return;
    var a = A.job.act, tg = A.job.target, W = G.W;
    A.started = true; A.t = 0;
    A.dur = a.dur * (SS.lowNeed(G, 'sarah') ? 1.25 : 1);   // a low need only slows her a little (spec 006, part C)
    if (a.pool) { // hugs and kisses each pick from their own pool, no repeats until it runs out (private data; placeholder here)
      var pool = (window.SS_PRIVATE && window.SS_PRIVATE[a.pool]) || [], S = G.save; S.shown = S.shown || {}; var sh = S.shown[a.pool] || (S.shown[a.pool] = []);
      if (pool.length) { var left = pool.filter(function (x, i) { return sh.indexOf(i) < 0; }); if (!left.length) { sh.length = 0; left = pool.slice(); } var pick = left[Math.floor(Math.random() * left.length)]; sh.push(pool.indexOf(pick)); G.toast(a.name, Math.min(2600, a.dur * 1000), pick); }
    }
    if (a.together && !A.kComing) keeganComes(G, A);
    // face the target
    var tp = tg.agent ? { x: tg.agent.x, y: tg.agent.y } : tg.piece ? (function () { if (tg.piece.wall) return { x: tg.piece.wall[0] + .5, y: tg.piece.wall[1] };   /* a wall piece (the string lights): its wall spot; W.foot has no floor tiles for it, and threw (pre-install sweep, Dec 22) */ var hp = tg.piece.host ? W.hostOf(tg.piece) : tg.piece, ft = (hp && W.foot(hp)) || [0, 0, 0, 0]; return tg.piece.wall ? { x: tg.piece.wall[0] + .5, y: tg.piece.wall[1] } : { x: (ft[0] + ft[2]) / 2, y: (ft[1] + ft[3]) / 2 }; })() : { x: s.x, y: s.y - 1 };
    var dx = tp.x - s.x, dy = tp.y - s.y; s.flip = (dx - dy) < 0; s.back = (dx + dy) < 0;
    if (a.how === 'sit') seatOn(W, s, tg.piece, 'sit');
    if (a.fx === 'eat' && tg.piece && tg.piece.host) { // eat sitting at the table, on its nearest free chair (action-poses-v1)
      var tbl = W.byUid[tg.piece.host], chr = null, cd = 1e9;
      W.pieces.forEach(function (q) { var t = tableFor(W, q); if (!t || t.p !== tbl || (SS.G.agents || []).some(function (o) { return o !== s && o.on === q.uid; })) return; var dd = Math.hypot(q.x + .5 - s.x, q.y + .5 - s.y); if (dd < cd) { cd = dd; chr = q; } });
      if (chr && cd < 3) seatOn(W, s, chr, 'sit');
    }
    if (a.how === 'tub') seatOn(W, s, tg.piece, 'bath');   // she sits down in the water (art: sprites.js, the bath)
    if (a.how === 'lie') seatOn(W, s, tg.piece, 'lie');
    if (a.tv) { var tv = W.pieces.filter(function (p) { return W.def(p).use === 'tv' && W.floorOf(p) === s.f; })[0]; if (tv) { tv.lit = true; A.tv = tv; } }
    if (a.fx === 'paint' || a.fx === 'craft') { tg.piece.work = 1; tg.piece.craftPic = a.fx === 'craft'; }
    if (a.fx === 'bath') { // Louie may hop up on the tub edge (bible, Louie)
      var L = G.cats.louie; if (L.f === s.f && Math.random() < .7) { getUp(W, L); L.held = true; var ut = W.useTiles(tg.piece); if (ut[1]) walkTo(W, L, function (f, x, y) { return f === s.f && x === ut[1][0] && y === ut[1][1]; }); L.arrive = function () { L.pose = 'sit'; L.z = 14; SS.moment(G, 'louie-tub', { f: L.f, x: L.x, y: L.y }); L.bubble = { icon: 'heart', until: performance.now() + 2500 }; }; A.louie = L; }
    }
    if (a.fx === 'chat' || a.fx === 'hug' || a.fx === 'kiss') { var K = G.people.keegan; A.keegan = A.keegan || { seat: K.on, tile: K.onTile }; getUp(W, K); var kx = s.x - K.x, ky = s.y - K.y; if (Math.abs(kx) + Math.abs(ky) > .01) { K.flip = (kx - ky) < 0; K.back = (kx + ky) < 0; } else { K.flip = !s.flip; K.back = !s.back; } }
    if (a.fx === 'pet' || a.fx === 'treat' || a.fx === 'play') { var cat = tg.agent; getUp(W, cat); cat.flip = !s.flip; }
    s.bar = { k: 0 };
  }
  function finishJob(G, cancelled) {
    var s = G.people.sarah, A = G.act, W = G.W; if (!A) return;
    var a = A.job.act, tg = A.job.target;
    if (SS.TG && SS.TG.actEnd) SS.TG.actEnd(G, A, cancelled);   // kisses and cuddles (cuddles.js)
    if (a.fx === 'call' && A.started && G.mode === 'life' && G.save.phone !== undefined && G.save.phone <= .0101) { G.save.phone = 0; G.toast('JUST MADE IT', 2200, 'Her phone died right after. Charge it: tap Sarah, then Charge.'); }   // the call finished on 1% (gentler, Job 4)
    s.bar = null; s.bubble = null; s.extra = null; s.act = null; s.barPos = null; if (tg.agent) tg.agent.petFx = null; if (tg.piece && tg.piece.canvasBack) { tg.piece.canvasBack = false; SS.forgetSprite(tg.piece.uid); } if (G.people.keegan) { G.people.keegan.act = null; G.people.keegan.extra = null; } if (tg.agent) { tg.agent.extra = null; }
    if (A.tv) A.tv.lit = false;
    if (tg.piece && tg.piece.work) { tg.piece.work = false; }
    if (tg.piece && (tg.piece.level !== undefined || tg.piece.clumps !== undefined)) { delete tg.piece.level; delete tg.piece.clumps; SS.forgetSprite(tg.piece.uid); }   // the bowl and the litter box follow the cats' needs again
    if (tg.piece && (tg.piece.out || tg.piece.open)) { tg.piece.out = false; tg.piece.open = false; SS.forgetSprite(tg.piece.uid); }   // the book goes back, the fridge door shuts
    if (A.louie) { A.louie.held = false; A.louie.z = 0; A.louie.wait = 2; }
    if (tg.agent && tg.agent.kind === 'cat') { tg.agent.held = false; tg.agent.wait = 3; if (tg.agent.pose === 'play') tg.agent.pose = 'sit'; }
    if (A.keegan) { var K = G.people.keegan; K.bubble = null; K.extra = null; K.path = []; K.arrive = null; getUp(W, K); var seat = A.keegan.seat && W.byUid[A.keegan.seat]; if (G.kday && G.kday.piece && W.byUid[G.kday.piece]) { G.kday.left = Math.max(G.kday.left, 60); startActivityBack(G); seat = null; } if (seat && !seat.host) { var ut = W.useTiles(seat)[0]; if (ut) { K.f = W.floorOf(seat); K.x = ut[0] + .5; K.y = ut[1] + .5; } seatOn(W, K, seat, 'sit'); } }
    if (!cancelled && A.started) effect(G, a, tg);
    if (a.how === 'sit' || a.how === 'lie' || a.how === 'tub' || (a.fx === 'eat' && s.on)) getUp(W, s);
    G.act = null;
    if (G.sleeping) G.sleeping = false;
  }
  // the kneel by a cat: her near hand reaches the cat's head (pet: strokes, 2 beats each) or its mouth with a fish treat
  function kneelPose(G, s, cat, treat, beat) {
    if (!cat) return; s.bubble = null;
    var a = SS.vp(s.x, s.y, 0), b = SS.vp(cat.x, cat.y, 0), ddx = b[0] - a[0], ddy = b[1] - a[1], g = SS.SPR && SS.SPR.GEO[s.who]; if (!g) return;
    var W = s.who === 'sarah' ? 20 : 22, floor = g.fY + 4, catX = W / 2 - 1 + Math.abs(ddx), catY = floor + ddy, top = cat.who === 'ralph' ? 22 : 20, stroke = beat % 4 >= 2;
    var tx = treat ? catX - 6 : catX - 5 + (stroke ? 2 : 0), ty = treat ? catY - top + 10 : catY - top + 2 + (stroke ? 1 : 0);
    tx = Math.max(W / 2 + 2, Math.min(W / 2 + 16, tx)); ty = Math.max(g.aY + 2, Math.min(floor - 2, ty));   // a cat still on its way never stretches the arm
    s.act = { kind: 'kneel', flip: ddx < 0, back: ddy < -2, tx: Math.round(tx), ty: Math.round(ty), treat: treat && beat % 8 < 2 };
    cat.flip = ddx > 0;   // facing her
    var tk = beat % 8; cat.petFx = treat ? { happy: tk >= 4, lean: tk >= 2 && tk < 6 ? 1 : 0, lick: tk >= 4 && tk < 6 } : { happy: stroke, lean: stroke ? 1 : 0 };   // eyes shut and leaning into her hand
    cat.extra = !treat && stroke ? function (c, p) { SS.purr(c, p[0] + (ddx > 0 ? -12 : 9), p[1] - top + 6, beat); } : null;
  }
  // the hug and the kiss: the far one faces you, the near one's back is to you; the kiss leans in, a heart pops and her foot kicks up
  SS.hugPose = function (G, s, k, kiss, beat) { hugPose(G, s, k, kiss, beat); };   // for together moments (together.js)
  function hugPose(G, s, k, kiss, beat) {
    s.bubble = null; k.bubble = null;
    var vs = SS.vxy(s.x, s.y), vk = SS.vxy(k.x, k.y), sNear = (vs[0] + vs[1]) >= (vk[0] + vk[1]), near = sNear ? s : k, far = sNear ? k : s;
    var vn = sNear ? vs : vk, vf = sNear ? vk : vs, flip = (vn[0] - vn[1]) - (vf[0] - vf[1]) < 0;
    var ph = kiss ? beat % 12 : 0, lean = kiss ? (ph < 2 ? ph : ph < 9 ? 2 : 11 - ph) : 0, pop = kiss && ph >= 3 && ph <= 8;
    var pf = SS.vp(far.x, far.y, 0), pn = SS.vp(near.x, near.y, 0), dist = Math.round(Math.abs(pn[0] - pf[0])), shift = Math.max(0, dist - (far.who === 'sarah' ? 9 : 10)) + lean, dx = dist - shift;
    far.act = { kind: 'hugFar', flip: flip, toX: dx + (far.who === 'sarah' ? 3 : 4), row: far.who === 'sarah' ? 26 : 28, blush: kiss, pop: pop && far.who === 'sarah' };
    near.act = { kind: 'hugNear', back: true, flip: flip, pop: pop && near.who === 'sarah', sx: flip ? shift : -shift };
    near.extra = function (c) {
      var fp = far.lastP; if (!fp) return;
      var Wf = far.who === 'sarah' ? 20 : 22, Hf = far.who === 'sarah' ? 40 : 44, ox = Math.round(fp[0] - (Wf + 28) / 2) + 14 + 1, oy = Math.round(fp[1] - Hf + 2) + 2;
      SS.hugHands(c, far.who, SS.mapWear(G, far.who), ox, oy, dx, flip, fp[0]);
      var hx = fp[0] + (flip ? -dx / 2 : dx / 2), top = Math.min(fp[1] - Hf, (near.lastP || fp)[1] - (near.who === 'sarah' ? 40 : 44));
      s.barPos = { x: hx, y: top + 2 }; top -= 7;   // the bar sits centered over the pair (action-poses-v1); the hearts rise above it
      if (kiss) { var k2 = beat % 12; if (k2 >= 3 && k2 <= 10) SS.poseHeart(c, hx, top - 2 - (k2 - 3), 1, k2 > 8 ? .5 : 1); if (k2 >= 5 && k2 <= 10) SS.poseHeart(c, hx + 7, top + 2 - (k2 - 5), 1, .7); }
      else { var r = beat % 8; SS.poseHeart(c, hx + 2, top - r, 1, r > 5 ? .45 : 1); }
    };
    far.extra = null;
  }
  // batch 2 (action-poses-v2): read, paint and seasonal craft, a snack from the fridge, opening a gift
  function armsPose(G, s, A, a, beat) {
    var tg = A.job.target.piece, W = G.W; s.bubble = null; s.extra = null; if (!tg) return;
    var ft = W.foot(tg.host ? W.hostOf(tg) : tg) || [tg.x, tg.y, tg.x + 1, tg.y + 1], q = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, 0), me = SS.vp(s.x, s.y, 0), ddx = q[0] - me[0], ddy = q[1] - me[1];
    var flip = ddx < 0, behind = ddy < 0, k = Math.min(1, A.t / (A.dur || a.dur));
    if (a.fx === 'read') { s.act = { kind: 'arms', name: behind ? 'readBack' : 'read', back: behind, flip: flip, t: beat % 16 }; var out = beat >= 1 && k < .95; if (!!tg.out !== out) { tg.out = out; SS.forgetSprite(tg.uid); G.version++; } }
    if (a.fx === 'paint' || a.fx === 'craft') { s.act = { kind: 'arms', name: behind ? 'paintBack' : 'paint', back: behind, flip: flip, t: beat % 4 }; var st = 1 + Math.min(2, Math.floor(k * 3)); if (tg.work !== st || !!tg.canvasBack !== !behind) { tg.work = st; tg.canvasBack = !behind; SS.forgetSprite(tg.uid); G.version++; } }
    if (a.fx === 'snack') { var reaching = k < .4, open = reaching && k > .05; s.act = reaching ? { kind: 'arms', name: 'snackReach', back: true, flip: flip } : { kind: 'arms', name: 'snackEat', back: false, flip: flip, t: beat % 4, stage: Math.min(2, Math.floor((k - .4) / .6 * 3)) }; if (!!tg.open !== open) { tg.open = open; SS.forgetSprite(tg.uid); G.version++; } }
    if (a.fx === 'fill' || a.fx === 'scoop') { // kneeling at the bowl (the kibble bag tipped over it) or at the litter box (the scoop)
      var g = SS.SPR.GEO[s.who], Wd = s.who === 'sarah' ? 20 : 22, floor = g.fY + 4, ax = Wd / 2 - 1 + Math.min(16, Math.abs(ddx)), ay = floor + Math.max(-6, Math.min(6, ddy));
      var fill = a.fx === 'fill'; s.act = { kind: 'arms', kneel: true, name: (fill ? 'bowl' : 'litter') + (behind ? 'Back' : ''), back: behind, flip: flip, t: beat % 4, tx: Math.round(fill ? ax - 8 : ax - 2), ty: Math.round(fill ? ay - 14 : ay - 4) };
      if (fill) { var lv = Math.min(2, Math.floor(k * 3)); if (tg.level !== lv) { tg.level = lv; SS.forgetSprite(tg.uid); G.version++; } }
      else { var cl = Math.max(0, 3 - Math.floor(k * 4)); if (tg.clumps !== cl) { tg.clumps = cl; SS.forgetSprite(tg.uid); G.version++; } }
    }
    if (a.fx === 'open') { var kk = beat % 16, holding = beat >= 6; s.act = { kind: 'arms', name: behind ? 'giftBack' : 'gift', kneel: true, back: behind, flip: flip, t: holding ? 8 : beat % 6, eyes: holding ? 'happy' : null }; var op = beat < 4 ? 1 : 2; if (tg.opened !== op) { tg.opened = op; SS.forgetSprite(tg.uid); G.version++; } if (holding) s.bubble = { icon: 'heart' }; void kk; }
  }
  function runActions(G, dt) {
    var s = G.people.sarah;
    if (!G.act && G.queue.length && !s.path.length) startJob(G, G.queue.shift());
    var A = G.act; if (!A || !A.started) return;
    var a = A.job.act;
    if (A.waitK && A.t < 1) { A.wk = (A.wk || 0) + dt; if (A.wk < 25) return; A.waitK = false; }
    var dur = A.dur || a.dur, step = Math.min(dt, Math.max(0, dur - A.t));
    A.t += dt; s.bar.k = A.t / dur;
    SS.fillNeeds(G, 'sarah', a.fill, step / dur);
    if (a.together || a.both) SS.fillNeeds(G, 'keegan', a.fill, step / dur);
    var now = performance.now();
    // the short animations, made from the sprites (plain stand-ins until each gets its own frames)
    var beat = Math.floor(A.t * 4);   // the game's beat: 4 a second (action-poses-v1)
    if (a.fx === 'pet' || a.fx === 'treat') kneelPose(G, s, A.job.target.agent, a.fx === 'treat', beat);   // kneeling by the cat (poses.js)
    if (a.fx === 'treat' && A.t > 2) A.job.target.agent.bubble = { icon: 'heart', until: now + 1500 };
    if (a.fx === 'play') { var tgt = A.job.target.agent; tgt.pose = 'play'; tgt.side = false; s.extra = function (c, p) { wandToward(c, p, s, tgt, A.t); }; }   // the cat's play picture, facing the wand (in code: the sit and the loaf by turns)
    if (a.fx === 'chat') { var K = G.people.keegan; var talk = Math.floor(A.t / 1.4) % 2; s.bubble = talk ? { icon: 'dots' } : null; K.bubble = talk ? null : { icon: Math.floor(A.t / 2.8) % 2 ? 'heart' : 'dots' }; }
    if (a.fx === 'hug' || a.fx === 'kiss') hugPose(G, s, G.people.keegan, a.fx === 'kiss', beat);   // one picture of the pair (poses.js)
    if (a.fx === 'call') { // Video-call Mom: her phone up (the phone arms), the call bubble, hearts rising; a dead phone ends the call
      // her phone holds at 1% while she talks (phone.js), so the call always plays to the end (gentler, Job 4)
      s.arms = 'phone'; s.bubble = { icon: 'call' }; s.extra = function (c, p) { var r = beat % 8, hx = Math.round(p[0] + (s.flip ? -9 : 9)), hy = Math.round((s.top !== undefined ? s.top : p[1] - 42) - 12); SS.poseHeart(c, hx, hy - r, 1, r > 5 ? .45 : 1); };
    }
    if (a.fx === 'eat') { s.act = { kind: 'eat', bite: beat % 4 >= 2, chew: beat % 4 === 1 }; var ml = A.job.target.piece, st = Math.min(2, Math.floor(A.t / (A.dur || a.dur) * 3)); if (ml && ml.eaten !== st) { ml.eaten = st; SS.forgetSprite(ml.uid); G.version = (G.version || 0) + 1; } }   // fork to mouth; the plate empties
    if (a.together) { var K3 = G.people.keegan; if (!A.waitK && Math.floor(A.t / 3) % 2) K3.bubble = { icon: 'heart' }; else K3.bubble = null; }
    if (a.fx === 'read' || a.fx === 'paint' || a.fx === 'craft' || a.fx === 'snack' || a.fx === 'open' || a.fx === 'fill' || a.fx === 'scoop') { armsPose(G, s, A, a, beat); }
    else if (a.fx === 'read') s.extra = function (c, p) { c.fillStyle = '#7fa7a0'; c.fillRect(Math.round(p[0] - 4), Math.round(p[1] - 24), 8, 5); c.fillStyle = '#fff6ea'; c.fillRect(Math.round(p[0] - 3), Math.round(p[1] - 23), 6, 3); };
    if (false) s.extra = function (c, p) { var k = Math.floor(A.t * 3) % 2; c.fillStyle = '#8e5a37'; c.fillRect(Math.round(p[0] + (s.flip ? -8 : 6)), Math.round(p[1] - 22 - k), 1, 5); c.fillStyle = '#e46f8b'; c.fillRect(Math.round(p[0] + (s.flip ? -8 : 6)), Math.round(p[1] - 23 - k), 1, 1); };
    if (a.how === 'lie') s.bubble = { icon: 'z' };
    if (a.sleep) G.sleeping = true;
    if (SS.TG && SS.TG.actTick) SS.TG.actTick(G, A, a, dt, beat);   // kisses and cuddles (cuddles.js)
    if (A.t >= (A.dur || a.dur)) finishJob(G, false);
  }
  function effect(G, a, tg) {
    var W = G.W, s = G.people.sarah;
    if (SS.moodAct) SS.moodAct(G, a, tg);   // the mood it leaves (needs.js; spec 006 part C)
    if (a.fx === 'lamp') { SS.snd.fx('lamp'); tg.piece.lit = !tg.piece.lit; tg.piece.manual = SS.dayText(SS.now()); G.changed(true); }
    if (a.fx === 'paint') makeCraft(G, 'painting', tg.piece);
    if (a.fx === 'craft') makeCraft(G, SS.season(SS.now()), tg.piece);
    if (a.fx === 'pet') tg.agent.bubble = { icon: 'heart', until: performance.now() + 2000 };
    if (a.fx === 'play') SS.fillCats(G, 'play', tg.agent.who === 'ralph' ? 1 : .5, tg.agent.who);   // the feather wand: Ralph's favorite, double
    if (a.fx === 'treat') SS.fillCats(G, 'hunger', .2, tg.agent.who);
    if (a.fx === 'fill') catsEat(G, tg.piece);   // the hungry cats come and eat (before the bowl fills their need)
    if (a.fx === 'fill') { SS.guideDid(G, 'bowl'); SS.fillCats(G, 'hunger', 1); [G.cats.louie, G.cats.ralph].forEach(function (cat) { cat.bubble = { icon: 'heart', until: performance.now() + 2500 }; cat.wait = Math.min(cat.wait, .5); }); G.catFull = true; G.version++; }
    if (a.fx === 'open') SS.openGift(G, tg.piece);
    if (a.fx === 'eat') { W.remove(tg.piece); SS.fillNeeds(G, 'keegan', { hunger: .6 }, 1); G.changed(true); }   // a meal fills hunger for both of them (spec 006, part E)
    // memory book moments (spec 007, part A; the chapters The cats and The two of us)
    var h = SS.now().getHours(), cat = tg.agent && tg.agent.kind === 'cat' ? tg.agent.who : null;
    if (a.fx === 'kiss') SS.moment(G, 'kiss');
    if (a.wind && SS.WD) SS.WD.done(G, a);   // Winding down together (winddown.js)
    if (a.fx === 'call') SS.moment(G, 'video-call');
    if (a.name === 'CUDDLE UP') SS.moment(G, 'cuddle');
    if (a.together && a.name === 'PLAY') SS.moment(G, 'game-night');
    if (a.together && (a.name === 'CUDDLE UP' || a.name === 'PLAY' || a.tv) && (h >= 18 || h < 3)) SS.moment(G, 'cozy-night');
    if (a.name === 'LIE IN' && h >= 6 && h < 11) SS.moment(G, 'slow-morning');
    if (a.fx === 'play' && cat === 'ralph') SS.moment(G, 'wand');
    if (a.fx === 'treat' && cat === 'louie') SS.moment(G, 'louie-chats');
    if (a.fx === 'scoop') { SS.fillCats(G, 'litter', 1); G.litterLow = false; G.version++; }
  }
  // a finished painting or craft: from a pool that doesn't repeat until each has been made (studio-bible/play.md); it goes in
  // her Ours tab, and the first copy appears near where she made it
  function makeCraft(G, pool, near) {
    var S = G.save, ids = pool === 'painting' ? SS.PAINTING_POOL : SS.CRAFT_POOLS[pool];
    S.shown = S.shown || {}; var shown = S.shown[pool] || (S.shown[pool] = []);
    var left = ids.filter(function (id) { return shown.indexOf(id) < 0; });
    if (!left.length) { shown.length = 0; left = ids.slice(); }
    var id = left[Math.floor(Math.random() * left.length)]; shown.push(id);
    if (S.made.indexOf(id) < 0) { S.made.push(id); SS.markNew(G, id); }
    var placed = SS.placeNear(G, id, near);
    G.changed(true, true);
    G.toast((SS.DEF[id].name).toUpperCase() + '!', 2200, placed ? 'IT\'S UP NEARBY, AND IN YOUR OURS TAB.' : 'IT\'S IN YOUR OURS TAB.');
  }
})();
