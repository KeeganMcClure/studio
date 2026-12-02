// Life After: the dead, drawn from the same body rig as people (assets/look.js, person and portrait), with gore on top
// (bible, Art: Gore; Zombies show who they were; spec 003, 2). No twins: each one differs by parts (art-style.md).
// Also bodies left on the ground, and the low SAN phantoms (spec 003, 11). window.LAZA.
//
//   LAZA.ROLES                       the eight who-they-were, with a short name for the bottom box ("Mail carrier")
//   LAZA.opts(z)                     drawing options for LA.person / LA.portrait from a zombie {k, role, v}
//   LAZA.sprite(z, face, step)       an 18 x 30 map sprite (cached), or 30 x 18 for a crawler
//   LAZA.portrait(z)                 the 64 x 64 face, for the bottom box's frame (cached)
//   LAZA.body(g, x, y, z)            a killed one lying on its tile, x, y the tile's top left
//   LAZA.phantom(g, x, y, a)         a figure that isn't there: a dark shape standing in a shadow
(function () {
  var P = LA.P, R = LA.R, px = LA.px, mix = LA.mix, ramp = LA.ramp;
  var C4 = function (c) { return ramp(c); };
  // who they were: their clothes hint at their loot (spec 003, 2)
  var ROLES = {
    mail: { name: 'Mail carrier', o: { top: P.mail, legs: P.navy, shorts: 1, bag: 1 } },
    nurse: { name: 'Nurse', o: { top: C4('#c8ccc4'), legs: C4('#c8ccc4'), hairStyle: 'long' } },
    farmer: { name: 'Farmer', o: { top: P.red, overalls: 1, legs: P.over, cap: P.cap } },
    cook: { name: 'Cook', o: { top: C4('#e0dccc'), apron: C4('#c8c4b4'), legs: C4('#3e3e44'), hairStyle: 'buzz' } },
    kid: { name: 'Kid in a team jersey', o: { top: C4('#e8d070'), number: '#3a2a10', shorts: 1, legs: C4('#4a4a50'), short: 1 } },
    business: { name: 'Businessman', o: { top: C4('#3e4250'), tag: 1, legs: C4('#3e4250'), hairStyle: 'part' } },
    trucker: { name: 'Trucker', o: { top: C4('#a83e2e'), cap: C4('#3e5a8a'), legs: P.jeans, patch: 1 } },
    church: { name: 'Churchgoer', o: { top: C4('#6e5a7e'), legs: C4('#6e5a7e'), hairStyle: 'pony' } }
  };
  var HAIRS = [P.hairD, C4('#2a2624'), C4('#6a4a30'), C4('#9a4a2a'), C4('#c8a860'), P.hairG];
  // dead skin: the grey-green of the reference sheet (mockup 06), leaning a little toward the living tone they had
  var LIVE = ['#ecc4a4', '#d8a880', '#c8926a', '#b08a60', '#8e5e44', '#6a4430'];
  function skin(z) {
    // the DEAD ramp of the sprite reference (#a8aa88), with a trace of the living tone; a fresh turn keeps more of it
    var base = LIVE[z.v % 6], s = ramp(z.k === 'fresh' ? mix(base, '#a8aa88', 0.62) : mix('#a8aa88', base, 0.14));
    if (z.k === 'frozen') s = s.map(function (c) { return mix(c, '#c8dce8', 0.35); });
    return s;
  }
  function opts(z) {
    var r = ROLES[z.role] || ROLES.mail, o = Object.assign({ kind: 'zom' }, r.o), v = z.v;
    o.skin = skin(z);
    o.hair = HAIRS[(v >> 3) % HAIRS.length];
    if (!o.hairStyle && !o.cap) o.hairStyle = ['short', 'curly', 'bald', 'mullet'][(v >> 5) % 4];
    o.lean = [1, 0, -1][(v >> 7) % 3];
    o.gore = z.k === 'fresh' ? 'light' : (v >> 9) % 3 === 0 ? 'heavy' : 'light';
    if (z.k !== 'fresh' && z.role !== 'kid' && (v >> 11) % 6 === 0) o.arm = 'noR';
    if (z.k === 'frozen') o.top = o.top.map(function (c) { return mix(c, '#c8dce8', 0.3); });
    // clothes darken and stain with time; a fresh turn's are clean (spec 003, 2: cleaner clothes)
    if (z.k !== 'fresh') o.top = o.top.map(function (c, i) { return mix(c, '#3a3628', 0.12 + (v >> 13) % 3 * 0.05); });
    return o;
  }
  var cache = {};
  function key(z, extra) { return z.role + ':' + z.v + ':' + z.k + ':' + extra; }
  function flip(c) { var m = document.createElement('canvas'); m.width = c.width; m.height = c.height; var mg = m.getContext('2d'); mg.translate(c.width, 0); mg.scale(-1, 1); mg.drawImage(c, 0, 0); return m; }
  function sprite(z, face, step) {
    var k = key(z, face + step);
    if (cache[k]) return cache[k];
    var o = Object.assign(opts(z), { face: face === 'left' ? 'right' : face, step: step });
    var c = LA.person(o);
    if (z.k === 'crawl') c = crawler(c, z);
    else if (z.k !== 'frozen') gore(c, z);
    else frost(c);
    if (face === 'left') c = flip(c);
    return (cache[k] = c);
  }
  // more gore on top of the rig's: a torn hem, a dark stain down the front, exposed bone at the jaw (bible, Art: Gore)
  function gore(c, z) {
    var g = c.getContext('2d'), v = z.v, X = 2, Y = 2 + (z.role === 'kid' ? 3 : 0);
    if (z.k === 'fresh') { px(g, P.blood, X + 8, Y + 9); return; }
    if ((v >> 2) % 2) { R(g, P.bloodD, X + 9, Y + 14, 1, 4); px(g, P.blood, X + 9, Y + 13); }
    if ((v >> 4) % 3 === 0) { px(g, P.out, X + 4, Y + 18); px(g, P.out, X + 6, Y + 18); }
    if ((v >> 6) % 4 === 0) { px(g, P.bone, X + 6, Y + 9); px(g, P.bone, X + 7, Y + 9); }
  }
  function frost(c) {
    var g = c.getContext('2d'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = 'rgba(200,224,240,.18)'; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-over';
    px(g, '#f0f8ff', 8, 4); px(g, '#f0f8ff', 5, 12); px(g, '#f0f8ff', 11, 16);
  }
  // a crawler: the same body on its belly, reaching ahead, legs trailing; a smear behind it (30 x 18)
  function crawler(src, z) {
    var c = document.createElement('canvas'); c.width = 30; c.height = 18; var g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    R(g, 'rgba(74,18,16,.5)', 0, 13, 9, 2);
    g.save(); g.translate(15, 9); g.rotate(Math.PI / 2); g.drawImage(src, 0, 0, 18, 22, -9, -13, 18, 22); g.restore();
    R(g, P.bloodD, 6, 12, 3, 1); px(g, P.bone, 24, 7);
    return c;
  }
  function portrait(z) {
    var k = key(z, 'por'); if (cache[k]) return cache[k];
    var o = opts(z);
    var c = LA.portrait({ zom: 1, skin: o.skin, top: o.top, hair: o.hair, hairStyle: o.hairStyle, cap: o.cap, apron: o.apron, tag: o.tag, number: o.number, overalls: o.overalls, back: ['#46605e', '#34484a', '#22302e'] });
    if (z.k !== 'fresh') { var g = c.getContext('2d'); R(g, P.bloodD, 38, 36, 2, 5); px(g, P.blood, 38, 35); R(g, P.bone, 24, 24, 2, 1); }
    return (cache[k] = c);
  }
  // a killed one: lying on its side across the tile, a dark pool under it
  function body(g, x, y, z) {
    var c = sprite({ k: 'sham', role: z.role, v: z.v }, 'right', 0);
    g.fillStyle = 'rgba(74,18,16,.55)'; g.beginPath(); g.ellipse(x + 9, y + 11, 9, 3.5, 0, 0, 7); g.fill();
    g.save(); g.translate(x + 9, y + 8); g.rotate(-Math.PI / 2); g.drawImage(c, 0, 4, 18, 24, -9, -12, 18, 24); g.restore();
  }
  // a phantom: a dark, faceless figure, a little see-through so a careful eye can tell (spec 003, 11)
  function phantom(g, x, y, a) {
    g.save(); g.globalAlpha = a;
    g.fillStyle = '#0a0c0e';
    g.beginPath(); g.ellipse(x + 8, y + 6, 4.5, 5, 0, 0, 7); g.fill();
    R(g, '#0a0c0e', x + 3, y + 10, 10, 10); R(g, '#0a0c0e', x + 4, y + 20, 3, 8); R(g, '#0a0c0e', x + 9, y + 20, 3, 8);
    R(g, '#0a0c0e', x + 1, y + 11, 2, 8); R(g, '#0a0c0e', x + 13, y + 11, 2, 8);
    g.globalAlpha = a * 0.8; px(g, '#c8c4aa', x + 6, y + 6); px(g, '#c8c4aa', x + 9, y + 6);
    g.restore();
  }
  window.LAZA = { ROLES: ROLES, opts: opts, sprite: sprite, portrait: portrait, body: body, phantom: phantom };
})();
