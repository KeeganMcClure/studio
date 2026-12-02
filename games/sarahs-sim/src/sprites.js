// Sarah's Sim people and cats on the map: Sarah and Keegan from mockups/people-v1, Louie from mockups/louie-v1 and Ralph
// from mockups/ralph-v1 (all approved Nov 25 as the reference sheet). The drawing code below is ported from those files
// unchanged; the poses around it (walk, back, sit, lie, the cats' walk) are built from the same drawings, so they stay on model
// (studio-bible/art-style.md, Animation: one body rig, poses move its parts).
//   SS.person(c, who, x, y, o)   who 'sarah' | 'keegan'; x, y = the point between the feet; o = {pose: 'stand' 'walk1' 'walk2'
//                                'sit' 'lie', back: true (seen from behind), flip: true (facing the other way), t}
//   SS.cat(c, who, x, y, o)      who 'louie' | 'ralph'; o = {pose: 'sit' 'loaf' 'curl' 'walk1' 'walk2', flip, t}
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

  function plaid(x0, y0, w, h, F, line) { // tartan with a bright line and cream lines (green with red by default)
    F = F || C.flannel; line = line || C.red;
    for (var yy = y0; yy < y0 + h; yy++) for (var xx = x0; xx < x0 + w; xx++) {
      var u = ((xx % 8) + 8) % 8, v = ((yy % 8) + 8) % 8, col = F[1];
      if (u < 2 || v < 2) col = F[2]; if (u < 2 && v < 2) col = F[3];
      if (u === 5 || v === 5) col = line; if ((xx + 4) % 16 === 0 || (yy + 4) % 16 === 0) col = C.cream;
      ctx.fillStyle = col; ctx.fillRect(X + xx * S, Y + yy * S, S, S);
    }
  }
  // plaid inside a clip box (cx, cy, cw, ch), in sprite pixels
  function clipPlaid(cx, cy, cw, ch, x0, y0, w, h, F, line) { ctx.save(); ctx.beginPath(); ctx.rect(X + cx * S, Y + cy * S, cw * S, ch * S); ctx.clip(); plaid(x0, y0, w, h, F, line); ctx.restore(); }
  function sarahSprite(c, x, y, s, t, glasses, outfit, style, arms) {
    at(c, x, y, s); var st = style || 'bun';
    sarahHead(st, glasses, arms);
    sarahBody(outfit, arms);
    if (st === 'long') sarahLongFront();
  }
  // her head: hair (bun, bob, pony, long, or none under a cap), face, freckle blush, gold hoops
  function sarahHead(st, glasses, arms) {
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
  }
  function sarahLongFront() { [[3, 19], [3, 23], [15, 19], [15, 23]].forEach(function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k < 2 ? C.sHair[1] : C.sHair[2]); }); }
  function sarahBody(outfit, arms) {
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
  function keeganSprite(c, x, y, s, t, capOn) {
    at(c, x, y, s);
    keeganHead(capOn ? 'cap' : 'buzz', C.kHair);
    if (capOn) { R(3, 1, 14, 6, C.o); R(4, 2, 12, 4, C.cap[1]); R(4, 2, 6, 2, C.cap[0]); R(1, 6, 17, 2, C.o); R(2, 6, 15, 1, C.brim); R(8, 2, 4, 3, '#2f4a63'); }
    keeganBody();
  }
  // his head: hair ('buzz', 'crop', 'bald', or 'cap' when a cap covers it) in the colors H, face and beard
  function keeganHead(hair, H) {
    var hidden = hair === 'cap' || hair === 'bald';
    if (hair === 'crop') { E(10, 8, 8, 7, C.o); E(10, 8, 7, 6, H[1]); }   // a short crop: a little more height on top
    E(10, 10, 8, 9, C.o);
    if (!hidden) { E(10, 10, 7, 8, H[1]); R(6, 3, 5, 1, H[0]); if (hair === 'crop') { R(5, 2, 7, 1, H[0]); R(12, 3, 3, 1, H[2]); } }
    else if (hair === 'bald') { E(10, 10, 7, 8, C.sk[1]); E(8, 6, 4, 3, C.sk[0]); R(7, 3, 2, 1, '#fff2e6'); }
    E(10, 12, 7, 7, C.sk[1]); E(8, 11, 4, 4, C.sk[0]); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]);
    if (!hidden) { R(4, 5, 12, 1, H[1]); R(4, 6, 3, 1, H[1]); R(13, 6, 3, 1, H[1]); R(3, 7, 2, 2, H[2]); R(15, 7, 2, 2, H[2]); } // buzz-cut hairline with temples, no band across the forehead
    if (hair === 'crop') { R(5, 6, 7, 1, H[1]); R(12, 6, 1, 1, H[2]); }   // a short fringe
    R(6, 10, 2, 2, C.o); R(12, 10, 2, 2, C.o); R(6, 10, 1, 1, '#fff'); R(12, 10, 1, 1, '#fff');
    // beard
    R(3, 12, 14, 6, C.o); R(4, 18, 12, 1, C.o); R(4, 12, 12, 6, C.beard[1]); R(4, 12, 4, 3, C.beard[0]); R(12, 15, 3, 3, C.beard[2]);
    R(8, 15, 4, 1, '#b86a62'); R(10, 13, 1, 1, C.sk[2]);
  }
  function keeganBody() {
    // flannel over a white tee
    R(2, 19, 16, 13, C.o);
    clipPlaid(3, 19, 14, 12, 0, 19, 20, 13);
    R(8, 19, 4, 11, C.tee); R(11, 20, 1, 10, C.teeSh); R(7, 19, 1, 11, C.flannel[3]); R(12, 19, 1, 11, C.flannel[3]);
    R(0, 20, 2, 10, C.o); R(0, 20, 1, 9, C.flannel[1]); R(18, 20, 2, 10, C.o); R(19, 20, 1, 9, C.flannel[2]);
    R(0, 29, 2, 2, C.sk[1]); R(18, 29, 2, 2, C.sk[2]); R(18, 30, 1, 1, C.kNail);
    // jean shorts, legs, Converse high-tops
    R(4, 31, 12, 5, C.o); R(5, 31, 5, 4, C.denim[0]); R(10, 31, 5, 4, C.denim[1]); R(10, 32, 1, 3, C.denim[2]);
    R(5, 36, 4, 3, C.sk[1]); R(11, 36, 4, 3, C.sk[2]);
    R(4, 38, 6, 4, C.o); R(5, 38, 4, 2, C.shoe); R(5, 41, 5, 1, C.sole); R(10, 38, 6, 4, C.o); R(11, 38, 4, 2, C.shoeSh); R(10, 41, 5, 1, C.sole);
  }

  // ---------- dressed (spec 002, part F): the map sprite wears what Style says, drawn small (people-v1) ----------
  // An outfit comes in as a look key 'o:{...}' (SS.wornKey), so every cache below stays keyed by a plain string, and a change in
  // Style is drawn fresh the very next frame. Pieces keep their swatch colors; paint and patterns come with parts C and D.
  var WORN = {};
  SS.wornKey = function (o) { return o ? 'o:' + JSON.stringify(o) : null; };
  function wornOf(look) {
    if (!look || look.slice(0, 2) !== 'o:') return null;
    if (!WORN[look]) { if (Object.keys(WORN).length > 60) WORN = {}; try { WORN[look] = JSON.parse(look.slice(2)); } catch (e) { return null; } }
    return WORN[look];
  }
  function worn(w) { // a worn slot {id, sw} -> {d: the piece, p: its 4 colors, light to dark}
    if (!w || !SS.CLOTHES) return null;
    var d = SS.CLOTHES.filter(function (q) { return q.id === w.id; })[0]; if (!d) return null;
    return { d: d, p: d.sw[w.sw || 0] || d.sw[0] };
  }
  SS.SARAH_HAIR_MAP = { pinned: 'bun', bob: 'bob', curls: 'long', pony: 'pony' };   // Style's hairstyles to the map sprite's
  // where each body part sits on the map sprite (Sarah 20 x 40, Keegan 22 x 44, as drawn in people-v1)
  var FRAME = {
    sarah: { tx: 3, ty: 17, tw: 13, th: 11, la: 2, ra: 15, ay: 18, ah: 9, hand: 26, lx: 4, ly: 27, lw: 11, lh: 8, fy: 34, fl: 4, fr: 10, fw: 5, fh: 4 },
    keegan: { tx: 2, ty: 19, tw: 16, th: 13, la: 0, ra: 18, ay: 20, ah: 10, hand: 29, lx: 4, ly: 31, lw: 12, lh: 8, fy: 38, fl: 4, fr: 10, fw: 6, fh: 4 }
  };
  var SHORTS = ['#8e8792', '#6f6872', '#57515a', '#403b42'];      // nothing on the bottom: plain grey shorts (Claude default)
  var UNDER = { d: { kind: 'tee' }, p: ['#fffaf2', C.tee, C.teeSh, '#b9b0a4'] };   // nothing on top: a plain white tee
  function bareLegs(F, y0) {
    var m = F.lx + Math.floor(F.lw / 2), w = m - F.lx - 1, h = F.fy - y0 + 1; if (h <= 0) return;
    R(F.lx + 1, y0, w, h, C.o); R(F.lx + 2, y0, w - 2, h, C.sk[1]); R(m + 1, y0, w, h, C.o); R(m + 2, y0, w - 2, h, C.sk[2]);
  }
  function jeans(F, p) {
    var m = F.lx + Math.floor(F.lw / 2);
    R(F.lx, F.ly, F.lw, F.lh, C.o); R(F.lx + 1, F.ly, m - F.lx - 1, F.lh - 1, p[1]); R(F.lx + 1, F.ly, 1, F.lh - 2, p[0]);
    R(m + 1, F.ly, F.lx + F.lw - m - 2, F.lh - 1, p[2]); R(m, F.ly + 1, 1, F.lh - 2, p[3]);
  }
  function skirt(F, p) {
    var y = F.ly - 1, h = 6;
    bareLegs(F, y + h - 1);
    R(F.lx - 1, y, F.lw + 2, h, C.o); R(F.lx, y, F.lw, h - 1, p[1]); R(F.lx, y, 2, h - 1, p[0]); R(F.lx + F.lw - 2, y, 2, h - 1, p[2]);
    for (var i = F.lx + 3; i < F.lx + F.lw - 2; i += 2) R(i, y + 2, 1, h - 3, p[2]);   // the pleats
  }
  function shorts(F, p) {
    bareLegs(F, F.ly + 3);
    R(F.lx, F.ly, F.lw, 4, C.o); R(F.lx + 1, F.ly, F.lw - 2, 3, p[1]); R(F.lx + Math.floor(F.lw / 2), F.ly + 1, 1, 2, p[3]);
  }
  function feet(F, s) {
    [F.fl, F.fr].forEach(function (x, k) {
      if (!s) { R(x, F.fy + 1, F.fw, F.fh - 1, C.o); R(x + 1, F.fy + 1, F.fw - 2, F.fh - 2, C.sk[1 + k]); return; }   // bare feet
      var p = s.p; R(x, F.fy, F.fw, F.fh, C.o);
      if (s.d.kind === 'boots') { R(x + 1, F.fy, F.fw - 2, F.fh - 1, p[1 + k]); R(x + 1, F.fy + F.fh - 1, F.fw - 1, 1, p[3]); }
      else { R(x + 1, F.fy, F.fw - 2, F.fh - 2, p[k]); R(x + 1, F.fy + F.fh - 2, F.fw - 2, 1, p[2]); R(x + 1, F.fy + F.fh - 1, F.fw - 1, 1, p[3]); R(x + 2, F.fy + 1, 1, 1, p[2]); }   // high-tops: the toe cap, the rubber sole
    });
  }
  function torso(F, top, dress, back) {
    var m = F.tx + Math.floor(F.tw / 2), x1 = F.tx + 1, w = F.tw - 2, y = F.ty, h = F.th - 1, p;
    if (dress) { // a slip dress: bare shoulders and thin straps, falling to the knee and flaring out a pixel
      p = dress.p; var yb = F.ly + 5;
      R(F.tx, y, F.tw, yb - y, C.o); R(x1, y, w, 2, C.sk[1]); R(x1, y, 3, 2, C.sk[0]);
      R(x1, y + 2, w, yb - y - 3, p[1]); R(x1, y + 2, 3, yb - y - 3, p[0]); R(F.tx + F.tw - 4, y + 2, 3, yb - y - 3, p[2]);
      R(F.tx - 1, F.ly, 1, 5, C.o); R(F.tx + F.tw, F.ly, 1, 5, C.o); R(F.tx, F.ly, 1, 4, p[0]); R(F.tx + F.tw - 1, F.ly, 1, 4, p[2]);
      R(F.tx + 3, y, 1, 2, p[2]); R(F.tx + F.tw - 4, y, 1, 2, p[2]);
      if (!back) R(x1 + 2, y + 2, w - 4, 1, p[3]);   // the neckline
      return;
    }
    var t = top || UNDER, k = t.d.kind; p = t.p;
    R(F.tx, y, F.tw, F.th, C.o);
    if (k === 'flannel') { // tartan in its own colors, open over a white tee
      clipPlaid(x1, y, w, h, 0, F.ty, 20, F.th, p, t.p === t.d.sw[0] ? C.red : p[0]);
      if (!back) { R(m - 2, y, 4, h - 1, C.tee); R(m + 1, y + 1, 1, h - 2, C.teeSh); R(m - 3, y, 1, h - 1, p[3]); R(m + 2, y, 1, h - 1, p[3]); }
      else R(x1 + 1, y, w - 2, 1, p[3]);
      return;
    }
    R(x1, y, w, h, p[1]); R(x1, y, 3, h - 1, p[0]); R(F.tx + F.tw - 4, y + 1, 3, h - 1, p[2]);
    if (k === 'hoodie') {
      if (back) { R(m - 4, y, 9, 4, C.o); R(m - 3, y, 7, 3, p[2]); R(m - 2, y + 1, 5, 1, p[3]); }   // the hood lying down the back
      else { R(x1 + 1, y, w - 2, 2, p[2]); R(m - 1, y, 3, 1, p[3]); R(m - 2, y + 2, 1, 3, '#fff8ee'); R(m + 2, y + 2, 1, 3, '#fff8ee'); R(x1 + 2, y + h - 4, w - 4, 1, p[3]); R(x1 + 2, y + h - 3, w - 4, 2, p[2]); }   // the hood round the neck, drawstrings, the front pocket
      R(x1, y + h - 1, w, 1, p[2]);   // the ribbed hem
      return;
    }
    if (back) R(m - 2, y, 5, 1, p[2]); else R(m - 1, y, 3, 1, p[3]);   // the neckline
    var pr = top && top.d.print;
    if (pr && (back ? pr.back : pr.front)) { R(m - 3, y + 3, 7, 1, pr.col); R(m - 3, y + 5, 7, 1, pr.col); R(m - 2, y + 4, 5, 1, p[2]); }   // a print: a small light patch (spec 002)
  }
  function coat(F, cp, back) { // a long coat over the top, down past the hips
    var p = cp.p, m = F.tx + Math.floor(F.tw / 2), x1 = F.tx + 1, y = F.ty, yb = F.ly + 5, r = F.tx + F.tw;
    if (back) {
      R(F.tx, y, F.tw, yb - y, C.o); R(x1, y, F.tw - 2, yb - y - 1, p[1]); R(x1, y, 2, yb - y - 2, p[0]); R(r - 3, y + 1, 2, yb - y - 2, p[2]);
      R(x1 + 1, y, F.tw - 4, 1, p[3]); R(m, F.ly, 1, 4, p[3]);   // the collar, the back vent
      return;
    }
    var lw = m - 1 - F.tx, rw = r - (m + 2);   // two front panels, open over what's under
    R(F.tx, y, lw + 1, yb - y, C.o); R(m + 1, y, r - m - 1, yb - y, C.o);
    R(x1, y, lw - 1, yb - y - 1, p[1]); R(x1, y, 2, yb - y - 2, p[0]); R(m + 2, y, rw - 1, yb - y - 1, p[2]);
    R(m - 2, y + 1, 1, 4, p[3]); R(m + 2, y + 1, 1, 4, p[3]);   // lapels
    R(m - 3, y + 6, 1, 1, p[3]); R(m - 3, y + 9, 1, 1, p[3]);   // buttons
  }
  function arms(F, sleeve, longS, who) {
    var n = sleeve ? (longS ? F.ah - 1 : 3) : 0;
    R(F.la, F.ay, 2, F.ah, C.o); R(F.ra, F.ay, 2, F.ah, C.o);
    R(F.la, F.ay, 1, F.ah - 1, C.sk[1]); R(F.ra + 1, F.ay, 1, F.ah - 1, C.sk[2]);
    if (n) { R(F.la, F.ay, 1, n, sleeve.p[longS ? 1 : 0]); R(F.ra + 1, F.ay, 1, n, sleeve.p[2]); }
    R(F.la, F.hand, 2, 2, C.sk[1]); R(F.ra, F.hand, 2, 2, C.sk[2]);
    if (who === 'sarah') R(F.la, F.hand + 1, 1, 1, C.nail); else R(F.ra, F.hand + 1, 1, 1, C.kNail);
  }
  function dressBody(who, o, back, armsMode) {
    var F = FRAME[who], top = worn(o.top), cot = worn(o.coat), dress = worn(o.dress), bot = worn(o.bottom), sh = worn(o.shoes);
    if (dress) bareLegs(F, F.ly + 4);
    else if (bot && bot.d.kind === 'skirt') skirt(F, bot.p);
    else if (bot) jeans(F, bot.p);
    else shorts(F, SHORTS);
    feet(F, sh);
    torso(F, top, dress, back);
    if (cot) coat(F, cot, back);
    var sleeve = cot || (dress ? null : top || UNDER), longS = !!cot || !!(sleeve && sleeve.d.kind !== 'tee');
    if (armsMode === 'phone' && who === 'sarah' && !back) {
      var p = sleeve && sleeve.p;
      if (!p) phoneArms(C.sk[1], C.sk[2], C.sk[1], C.sk[2]); else if (longS) phoneArms(p[0], p[2], p[0], p[2]); else phoneArms(p[0], p[2], C.sk[1], C.sk[2]);
    } else arms(F, sleeve, longS, who);
  }
  function cap(who, w, back) { // a cap sits over the hair (as on the Style figure): the brim at the front, a strap at the back
    var p = w.p, dx = who === 'sarah' ? -1 : 0, dy = who === 'sarah' ? 1 : 0, r = function (x, y, ww, hh, col) { R(x + dx, y + dy, ww, hh, col); };
    r(3, 1, 14, 6, C.o); r(4, 2, 12, 4, p[1]); r(4, 2, 6, 2, p[0]);
    if (back) { r(3, 6, 14, 2, C.o); r(4, 6, 12, 1, p[2]); r(8, 5, 4, 1, '#d9d2c6'); }
    else { r(1, 6, 17, 2, C.o); r(2, 6, 15, 1, p[3]); r(10, 3, 2, 1, p[2]); }
  }
  function sarahBack(st) { // the back of her head: the hair over the face, per hairstyle
    var H = C.sHair, curl = function (q, k) { E(q[0], q[1], 2, 2, C.o); E(q[0], q[1], 1, 1, k % 2 ? H[2] : H[1]); };
    if (st === 'long') { R(3, 14, 13, 10, C.o); R(4, 14, 11, 9, H[2]); R(4, 14, 4, 8, H[1]); [[5, 23], [9, 24], [13, 23]].forEach(curl); }
    E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, H[2]); E(7, 9, 4, 3, H[1]);
    if (st === 'bun' || st === 'none') [[4, 16], [9, 17], [14, 16]].forEach(curl);
    if (st === 'bob') [[4, 15], [9, 16], [14, 15]].forEach(curl);
    if (st === 'bun') { E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, H[1]); }
    if (st === 'pony') { R(8, 4, 3, 2, '#7fa7a0'); [[9, 8], [10, 12], [10, 16], [9, 20]].forEach(curl); }
  }
  function keeganBack(H) {
    E(10, 11, 8, 8, C.o); E(10, 11, 7, 7, H[1]); E(8, 8, 4, 3, H[0]); R(4, 17, 12, 2, C.sk[2]); R(4, 17, 12, 1, C.o); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]);
  }
  function keeganHair(o) {
    if (o.hair === 'bald') return [C.sk[0], C.sk[1], C.sk[2], C.sk[3]];
    return (SS.HAIR_SHADES && SS.HAIR_SHADES[o.shade || 0]) || C.kHair;
  }
  // the whole dressed map sprite, front or back (sides are the front, flipped, as before)
  function dressedBase(c, who, back, o, armsMode) {
    var hat = worn(o.hat);
    at(c, 1, 2, 1);
    if (who === 'sarah') {
      var st = SS.SARAH_HAIR_MAP[o.hair] || 'bun'; if (hat && st === 'bun') st = 'none';
      sarahHead(st, false, back ? null : armsMode);
      dressBody('sarah', o, back, armsMode);
      if (back) sarahBack(st); else if (st === 'long') sarahLongFront();
    } else {
      var H = keeganHair(o), hair = hat ? 'cap' : o.hair === 'crop' || o.hair === 'bald' ? o.hair : 'buzz';
      keeganHead(hair, H);
      dressBody('keegan', o, back, armsMode);
      if (back) keeganBack(H);
    }
    if (hat) cap(who, hat, back);
  }
  // the colors of the lap and the legs when sitting: {P: [lit, shade, dark], bare: legs bare below the knee, hi: the light}
  function lapOf(o) {
    var dr = worn(o.dress), b = worn(o.bottom), w = dr || b, p = w ? w.p : SHORTS;
    return { P: [p[1], p[2], p[3]], bare: !(b && !dr && b.d.kind === 'jeans'), hi: p[0] };
  }
  function shoeCols(o) {
    var s = worn(o.shoes); if (!s) return [C.sk[1], C.sk[2], C.sk[3]];
    return s.d.kind === 'boots' ? [s.p[1], s.p[2], s.p[3]] : [s.p[0], s.p[1], s.p[3]];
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
  var CACHE = {};
  function canvas(w, h) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  // the base drawing of each person, front and back, cached
  function base(who, back, look, arms) {
    var k = who + (back ? 'B' : 'F') + (look || '') + (arms || '');
    if (CACHE[k]) return CACHE[k];
    var W = who === 'sarah' ? 20 : 22, H = who === 'sarah' ? 40 : 44, cv = canvas(W, H), c = cv.getContext('2d'), o = wornOf(look);
    if (o) { // dressed from Style (part F); old outfit drawings are let go once many have been drawn
      if (Object.keys(CACHE).length > 400) Object.keys(CACHE).forEach(function (q) { if (q.indexOf('o:') >= 0) delete CACHE[q]; });
      dressedBase(c, who, back, o, arms); CACHE[k] = cv; return cv;
    }
    if (who === 'sarah') sarahSprite(c, 1, 2, 1, 0, false, look === 'orange' ? 'orange' : null, 'bun', arms);
    else keeganSprite(c, 1, 2, 1, 0, false);
    if (back) { // the back of the head: hair over the face, drawn with the sprite's own hair shapes
      at(c, 1, 2, 1);
      if (who === 'sarah') { E(9, 11, 6, 6, C.o); E(9, 11, 5, 5, C.sHair[2]); E(7, 9, 4, 3, C.sHair[1]); [[4, 16], [9, 17], [14, 16]].forEach(function (p, i) { E(p[0], p[1], 2, 2, C.o); E(p[0], p[1], 1, 1, i === 1 ? C.sHair[2] : C.sHair[1]); }); E(9, 3, 4, 2, C.o); E(9, 3, 3, 1, C.sHair[1]); }
      if (who === 'sarah' && arms === 'phone') { R(7, 19, 6, 7, '#b9505a'); R(7, 19, 3, 7, '#c9636b'); R(8, 23, 3, 1, '#e7a9c4'); }   // from behind, her back hides the phone
      else { E(10, 11, 8, 8, C.o); E(10, 11, 7, 7, C.kHair[1]); E(8, 8, 4, 3, C.kHair[0]); R(4, 17, 12, 2, C.sk[2]); R(4, 17, 12, 1, C.o); R(2, 10, 2, 3, C.sk[2]); R(16, 10, 2, 3, C.sk[2]); }
    }
    CACHE[k] = cv; return cv;
  }
  // a pose, built from the base drawing: walk frames lift one leg and bob the body a pixel (art-style.md, Animation: 4 beats)
  function posed(who, pose, back, look, arms) {
    var k = who + pose + (back ? 'B' : 'F') + (look || '') + (arms || '');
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
    var k0 = 'sitF' + who + (look || '') + (arms || ''); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], st = base(who, false, look, arms), w = wornOf(look), lap = w ? lapOf(w) : { P: b.pants, bare: b.bare, hi: b.bare ? '#d2e2f0' : '#8aa6c8' };
    var P = lap.P, feetH = b.H - b.feet, drop = b.drop;
    var k = canvas(b.W, b.hip + drop), c = k.getContext('2d');
    c.drawImage(st, 0, 0, b.W, b.hip, 0, 0, b.W, b.hip);            // head and body down to the hips, as drawn
    at(c, 0, 0, 1);
    var h = b.hip, L = b.x0, Rr = b.x1, m = b.mid;
    R(L - 1, h - 1, Rr - L + 2, 5, C.o);                                      // the lap: thighs coming toward you, a short band
    R(L, h - 1, m - L, 3, P[0]); R(m + 1, h - 1, Rr - m - 1, 3, P[1]);
    R(L, h - 1, m - L - 1, 1, lap.hi); R(m + 1, h - 1, Rr - m - 2, 1, P[0]);   // light along the thigh tops
    R(m, h, 1, 2, P[2]);
    R(L, h + 2, m - L, 1, P[1]); R(m + 1, h + 2, Rr - m - 1, 1, P[2]);
    var shinTop = h + 4, feetTop = h + drop - feetH, n = feetTop - shinTop;   // knees, shins straight down, the feet side by side
    for (var i = 0; i < n + 1; i++) c.drawImage(st, 0, b.shin, b.W, 1, 0, shinTop + i, b.W, 1);
    c.drawImage(st, 0, b.feet, b.W, feetH, 0, feetTop, b.W, feetH);
    if (lap.bare) { R(5, shinTop, 5, 2, C.o); R(6, shinTop, 3, 1, C.sk[0]); R(11, shinTop, 5, 2, C.o); R(12, shinTop, 3, 1, C.sk[1]); R(6, shinTop + 1, 3, 1, C.sk[1]); R(12, shinTop + 1, 3, 1, C.sk[2]); }
    else { R(6, shinTop, 3, 1, lap.hi); R(11, shinTop, 3, 1, P[0]); R(9, shinTop, 1, n, C.o); }   // knee highlights
    CACHE[k0] = k; return k;
  }
  function backSit(who, look) {
    var k0 = 'sitB' + who + (look || ''); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], k = canvas(b.W + 4, b.hip + 3), c = k.getContext('2d'), w = wornOf(look);
    at(c, 3, 2, 1);
    if (w) { backSitDressed(who, w); CACHE[k0] = k; return k; }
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
  // at a desk, seen from behind, dressed from Style (part F): the outermost piece's back, elbows out, the hair, a cap
  function backSitDressed(who, o) {
    var K = who === 'keegan', F = FRAME[who], dr = worn(o.dress), out = worn(o.coat) || dr || worn(o.top) || UNDER, p = out.p, lap = lapOf(o), hat = worn(o.hat);
    var bx = K ? 2 : 3, by = K ? 18 : 17, bw = K ? 16 : 13, bh = K ? 15 : 11, m = bx + Math.floor(bw / 2);
    var st = SS.SARAH_HAIR_MAP[o.hair] || 'bun', H = K ? keeganHair(o) : C.sHair;
    if (!K && hat && st === 'bun') st = 'none';
    if (K) keeganHead(hat ? 'cap' : o.hair === 'crop' || o.hair === 'bald' ? o.hair : 'buzz', H); else sarahHead(st, false, null);
    R(bx, by, bw, bh, C.o); R(bx + 1, by + 1, bw - 2, bh - 2, p[1]); R(bx + 1, by + 1, 4, bh - 3, p[0]);
    if (out.d.kind === 'flannel') clipPlaid(bx + 1, by + 1, bw - 2, bh - 2, 0, by, 20, bh, p, p === out.d.sw[0] ? C.red : p[0]);
    if (out.d.kind === 'hoodie') { R(m - 3, by + 1, 7, 3, p[2]); R(m - 2, by + 3, 5, 1, p[3]); }
    if (!dr) R(bx + 2, by + 1, bw - 4, 1, p[3]);   // the collar
    var arm = dr ? [C.sk[1], C.sk[2], C.sk[3]] : [p[1], p[2], p[3]], short = !dr && out.d.kind === 'tee';
    R(bx - 3, by + 2, 3, 8, C.o); R(bx - 2, by + 2, 1, 7, short ? C.sk[1] : arm[0]); R(bx - 3, by + 9, 3, 1, arm[1]);   // elbows out, forearms on the desk
    R(bx + bw, by + 2, 3, 8, C.o); R(bx + bw + 1, by + 2, 1, 7, short ? C.sk[2] : arm[1]); R(bx + bw, by + 9, 3, 1, arm[2]);
    if (short) { R(bx - 2, by + 2, 1, 2, p[0]); R(bx + bw + 1, by + 2, 1, 2, p[2]); }
    R(F.lx, F.ly, F.lw, 2, C.o); R(F.lx + 1, F.ly, F.lw - 2, 1, lap.P[0]);
    if (K) keeganBack(H); else { sarahBack(st); R(3, 14, 1, 2, C.gold); R(15, 14, 1, 2, C.gold); }
    if (hat) cap(who, hat, true);
  }
  var LOW = {
    keegan: ['......oooooooooooooooooooo......', '....ooaaaaaaaaaaobbbbbbbbboo....', '..oosaaaaaaaaaaaobbbbbbbbbbtoo..', '.osssssssssssssttttttttttttttto.', '.owwwyoootttttttttttttttooyxxxo.', '..ooooo..oooooooooooooooo.ooooo.'],
    sarah: ['......oooooooooooooooooo......', '....ooaaaaaaaaaoabbbbbbbboo...', '..ooaaaaaaaaaaaobbbbbbbbbboo..', '.oaaaaaabbbbbbbbbbbbbbbbbbbbo.', '.owwwyoocccccccccccccccoyxxxo.', '..ooooo.ooooooooooooooo.oooo..']
  };
  function lowSit(who, look, arms) {
    var k0 = 'sitL' + who + (look || '') + (arms || ''); if (CACHE[k0]) return CACHE[k0];
    var b = BODY[who], st = base(who, false, look, arms), map = LOW[who], k = canvas(map[0].length, b.hip + map.length - 1), c = k.getContext('2d'), o = (map[0].length - b.W) / 2;
    c.drawImage(st, 0, 0, b.W, b.hip, o, 0, b.W, b.hip);
    var K = who === 'keegan', w = wornOf(look), P = w ? lapOf(w).P : b.pants, sc = w ? shoeCols(w) : K ? [C.shoe, C.shoeSh, C.sole] : C.boot;
    var col = { o: C.o, a: P[0], b: P[1], c: P[2], s: C.sk[1], t: C.sk[2], w: sc[0], x: sc[1], y: sc[2] };
    map.forEach(function (row, j) { for (var i = 0; i < row.length; i++) { var ch = row[i]; if (ch !== '.') { c.fillStyle = col[ch]; c.fillRect(i, b.hip - 1 + j, 1, 1); } } });
    c.fillStyle = w ? lapOf(w).hi : K ? '#d2e2f0' : '#8aa6c8'; c.fillRect(7, b.hip, 6, 1);
    CACHE[k0] = k; return k;
  }
  SS.sitImg = function (who, mode, look, arms) { return mode === 'back' ? backSit(who, look) : mode === 'low' ? lowSit(who, look, arms) : frontSit(who, look, arms); };
  SS.person = function (c, who, x, y, o) {
    o = o || {};
    if (SS.NEIGHBOR_INFO && SS.NEIGHBOR_INFO[who]) { SS.neighbor(c, who, x, y, o); return; }   // the neighbors (neighbors.js)
    if (o.outfit && !o.look) o.look = SS.wornKey(o.outfit);   // what they wear in Style (spec 002, part F)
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
      img = SS.sitImg(who, mode, o.look, o.arms);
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
    // a few bubbles drifting up, and wisps of steam (not clipped: they rise above the rim)
    for (var k = 0; k < 3; k++) { var ph = (t * .35 + k / 3) % 1, bx2 = Math.round(x - 8 + k * 8 + Math.sin(t * 2 + k) * 2), by2 = Math.round(y - 4 - ph * 30);
      c.globalAlpha = 1 - ph; c.strokeStyle = '#ffffff'; c.beginPath(); c.arc(bx2, by2, 1.5, 0, 7); c.stroke(); c.globalAlpha = 1; }
    for (var w = 0; w < 2; w++) { var ph2 = (t * .25 + w / 2) % 1, sx = x + (w ? 9 : -10), sy = y - 26 - ph2 * 14;
      c.fillStyle = 'rgba(255,255,255,' + (.35 * (1 - ph2)).toFixed(2) + ')';
      for (var q = 0; q < 6; q++) c.fillRect(Math.round(sx + Math.sin(ph2 * 6 + q * .9) * 2), Math.round(sy - q * 2), 1, 2); }
  };
  // a head and the top of the shoulders, for lying in bed (agents.js draws the body as a bump under the covers)
  SS.headImg = function (who, back, look) {
    var k = 'head' + who + (back ? 'B' : 'F') + (look || ''); if (CACHE[k]) return CACHE[k];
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

  var CATS = {
    louie: { pal: LPAL, sit: LSIT, loaf: LLOAF, curl: LCURL },
    ralph: { pal: RPAL, sit: RSIT }
  };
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
    var pose = o.pose || 'sit', walk = pose === 'walk1' || pose === 'walk2', img = catImg(who, walk ? 'loaf' : pose, o.bow);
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
