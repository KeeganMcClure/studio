// Sarah's Sim: the Creator (spec 003, parts A and B; bible, Creator; mockups/creator-v1).
//   The same mirror view as Style; the view zooms in on the head while she works on the face. Nine tabs: age, face, eyes,
//   nose, lips, hair, body, skin and more. Each tab has a row of shapes and a row of colors; Random rolls a whole new person
//   from hand-made sets that go together (or only the open tab, when she holds it), Undo steps back through the last 20
//   changes, and Done asks for a name and opens Style for the new person (bible, Creator).
//   The starting lists (spec 003 build order step 2): 8 faces, 10 eyes with 12 eye colors, 8 eyebrows in any hair shade, 8 noses, 8 lips with 10 lip colors,
//   24 hairstyles with 16 natural shades and highlights, 4 builds and 16 skin tones. The Age tab (part C and D): kid, teen, adult or elder, the
//   gender and pronouns, ten 7-step sliders and four switches. The More tab (part D): makeup, freckles, facial hair, glasses,
//   piercings, tattoos on six spots and birthmarks moved by a drag. Part E: after Style, where they live; edit them again from People.
//   Keegan and Sarah are never opened here: they're restyled in Style (spec 003, part E, Claude default).
(function () {
  var P = SS.P;
  var TABS = SS.CREATOR_TABS = ['age', 'face', 'eyes', 'nose', 'lips', 'hair', 'body', 'skin', 'more'];
  var LISTS = {
    face: { key: 'face', shapes: ['round', 'oval', 'heart', 'square', 'long', 'diamond', 'wide', 'soft'], names: ['ROUND', 'OVAL', 'HEART', 'SQUARE', 'LONG', 'DIAMOND', 'WIDE', 'SOFT'] },
    eyes: { key: 'eyes', shapes: ['almond', 'round', 'sleepy', 'lashes', 'small', 'hooded', 'upturned', 'downturned', 'wide', 'monolid'], names: ['ALMOND', 'ROUND', 'SLEEPY', 'LASHES', 'SMALL', 'HOODED', 'UPTURN', 'DOWNTURN', 'WIDE', 'MONOLID'], color: 'eye', colors: function () { return SS.EYE_COLORS.map(function (c) { return c[0]; }); } },
    nose: { key: 'nose', shapes: ['button', 'long', 'wide', 'pointed', 'snub', 'roman', 'flat', 'small'], names: ['BUTTON', 'LONG', 'WIDE', 'POINTED', 'SNUB', 'ROMAN', 'FLAT', 'SMALL'] },
    lips: { key: 'lips', shapes: ['smile', 'full', 'small', 'soft', 'heart', 'wide', 'pout', 'thin'], names: ['SMILE', 'FULL', 'SMALL', 'SOFT', 'HEART', 'WIDE', 'POUT', 'THIN'], color: 'lip', colors: function () { return SS.LIP_COLORS; } },
    hair: { key: 'hair', shapes: SS.MADE_HAIR || Object.keys(SS.HAIRSTYLES), color: 'shade', colors: function () { return SS.HAIR_SHADES.map(function (c) { return c[1]; }); } },
    // the Eyes tab's second page, and the Hair tab's second color row (spec 003 part B; creator fixes, Job 6)
    brows: { key: 'browShape', shapes: ['straight', 'soft', 'high', 'rounded', 'thick', 'thin', 'angled', 'short'], names: ['STRAIGHT', 'SOFT ARCH', 'HIGH ARCH', 'ROUNDED', 'THICK', 'THIN', 'ANGLED', 'SHORT'], color: 'brow', none: 'HAIR', colors: function () { return SS.HAIR_SHADES.map(function (c) { return c[2]; }); } },
    hilite: { key: 'hair', shapes: [], color: 'hi', none: 'NONE', colors: function () { return SS.HAIR_SHADES.map(function (c) { return c[1]; }); } },
    body: { key: 'build', shapes: ['slim', 'broad', 'curvy', 'sturdy'], names: ['SLIM', 'BROAD', 'CURVY', 'STURDY'] },
    skin: { key: null, shapes: [], color: 'skin', colors: function () { return SS.SKINS.map(function (c) { return c[1]; }); } }
  };
  // a tab's list: the Eyes tab shows the eyes or the brows, the Hair tab colors the hair or its highlights
  var PARTS = { eyes: [[null, 'EYES'], ['brows', 'BROWS']], hair: [[null, 'COLOR'], ['hilite', 'HIGHLIGHTS']] };
  function part(m) { return PARTS[m.tab] && m.part && m.part[m.tab] || null; }
  function listOf(m) { return part(m) === 'brows' ? LISTS.brows : LISTS[m.tab]; }
  // the hairstyles offered depend on the person being made: kid hair for kids, two more for grown-ups (style.js, madeHairFor)
  if (SS.madeHairFor) Object.defineProperty(LISTS.hair, 'shapes', { get: function () { var m = SS.G && SS.G.menu; return SS.madeHairFor(m && m.kind === 'creator' && m.p ? m.p.look : null); } });
  // Random picks from sets that go together: a skin tone with hair shades, eye colors and lip colors that suit it
  var SETS = [
    { skin: [0, 1, 2], shade: [7, 8, 9, 10, 4, 5], eye: [0, 6, 7, 4, 5], lip: [0, 2, 4, 8] },
    { skin: [3, 4, 5], shade: [0, 3, 4, 5, 6, 9, 11], eye: [1, 2, 3, 4, 0], lip: [0, 1, 6, 8] },
    { skin: [6, 7, 8, 9], shade: [0, 1, 2, 3, 4], eye: [1, 2, 3, 10, 11], lip: [1, 3, 5, 6] },
    { skin: [10, 11, 12, 13, 14, 15], shade: [1, 2, 0, 3, 12], eye: [1, 10, 2, 11], lip: [3, 5, 7, 9] }
  ];
  var GREY = [12, 13, 14];
  var NAMES = ['ROBIN', 'SAGE', 'JUNE', 'ELLIS', 'MAYA', 'NOAH', 'IVY', 'REMY', 'NORA', 'ALEX', 'LUCA', 'WREN', 'TESS', 'MILO', 'RUBY', 'SAM'];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  // the sliders a picture can't follow keep their saved values through Random and RESET, since she can't see them (style.js, SS.HIDDEN_SLIDERS)
  function hiddenTune(L) { var t = {}; if (SS.creatorSliders().length < SLIDERS.length) SS.HIDDEN_SLIDERS.forEach(function (k) { if ((L.tune || {})[k]) t[k] = L.tune[k]; }); return t; }
  // a whole roll keeps who they are (age, gender, pronouns, extras and the switches) and what they wear, and rolls the face, eyes,
  // nose, lips, hair, body and skin. The face it rolls is a new one, so a ready-made face and the face sliders are let go
  function randomPerson(only, p) {
    var set = pick(SETS), L = JSON.parse(JSON.stringify(p.look)), out = { look: L, outfit: JSON.parse(JSON.stringify(p.outfit)) };
    var all = !only;
    if (all) { delete L.drawnFace; L.tune = hiddenTune(L); }
    if (all || only === 'face') L.face = pick(LISTS.face.shapes);
    if (all || only === 'eyes') { L.eyes = pick(LISTS.eyes.shapes); L.eye = pick(set.eye); L.browShape = pick(LISTS.brows.shapes); delete L.brow; }   // brows in the hair's color
    if (all || only === 'nose') L.nose = pick(LISTS.nose.shapes);
    if (all || only === 'lips') { L.lips = pick(LISTS.lips.shapes); L.lip = pick(set.lip); }
    if (all || only === 'body') L.build = pick(LISTS.body.shapes);
    if (all || only === 'skin') L.skin = pick(set.skin);
    if (all) L.blush = true;
    if (all || only === 'hair') { delete L.hi; out.outfit.hair = pick(LISTS.hair.shapes); out.outfit.shade = Math.random() < .08 ? pick(GREY) : pick(set.shade); }
    return out;
  }
  SS.openCreator = function (G, editId) {
    if (G.away || G.gig) { G.toast('MAKE PEOPLE AT HOME', 1600, 'The Creator opens from People at home.'); return; }
    G.bubble = null; if (G.cancelHold) G.cancelHold(false); G.deselect();
    var rec = editId && SS.madePeople(G).filter(function (q) { return q.id === editId; })[0];
    if (editId && !rec) return;   // Keegan and Sarah are never opened here (spec 003, part E)
    var p = rec ? { look: JSON.parse(JSON.stringify(rec.look)), outfit: JSON.parse(JSON.stringify(SS.outfitOf(G, editId))) } : { look: { face: 'oval', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 8, blush: true },
      outfit: { hair: 'locs', shade: 1, top: { id: 'lilac-hoodie', sw: 1 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'tan-suede-boots', sw: 0 } } };
    if (!rec) { p.look.age = 'adult'; p.look.gender = 'woman'; p.look.pronouns = 'she/her'; }
    G.menu = { kind: 'creator', p: p, tab: 'face', page: 0, face: 0, undo: [], cur: 0, edit: rec ? rec.id : null, back: G.menu && G.menu.kind === 'people' ? { kind: 'people', cur: G.menu.cur } : null };
  };
  function remember(m) { m.undo.push(JSON.stringify(m.p)); if (m.undo.length > 20) m.undo.shift(); }
  // a ready-made face shows only its own features: changing one goes back to the custom face, in the same Undo step, and says so
  // (creator fixes, Job 1). A ready-made face kept from another face shape isn't showing, so it stays kept
  function customFace(G) {
    var L = G.menu.p.look; if (!L.drawnFace || !SS.drawnFaceFits(L, L.drawnFace)) return;
    L.drawnFace = null; G.toast('CUSTOM FACE', 1100, '', { now: true });
  }
  var FACE_KEYS = ['eyes', 'eye', 'brow', 'browShape', 'nose', 'lips', 'lip', 'freckles', 'sw.dimples', 'sw.lines', 'sw.gap', 'eyeGap', 'eyeSize', 'eyeY', 'browY', 'noseSize', 'lipFull', 'jaw', 'cheek'];
  SS.creatorSet = function (G, key, val) {
    var m = G.menu; remember(m);
    if (key === 'hair' || key === 'shade') m.p.outfit[key] = val; else m.p.look[key] = val;
    if (FACE_KEYS.indexOf(key) >= 0) customFace(G);
    m.happy = performance.now();
  };
  SS.creatorRandom = function (G, only) {
    var m = G.menu; remember(m);
    if (!LISTS[only]) only = null;   // Age and More have nothing to roll on their own: the whole person
    var r = randomPerson(only, m.p);
    m.p.look = r.look; m.p.outfit.hair = r.outfit.hair; m.p.outfit.shade = r.outfit.shade;
    if (FACE_KEYS.indexOf(only) >= 0) customFace(G);
    m.happy = performance.now();
  };
  SS.creatorUndo = function (G) { var m = G.menu; if (!m.undo.length) { G.toast('NOTHING TO UNDO', 900); return; } m.p = JSON.parse(m.undo.pop()); };
  // Done: a name, then Style for the new person (bible, Creator)
  SS.creatorDone = function (G, name) {
    var m = G.menu, list = SS.madePeople(G);
    if (m.edit) { // editing someone she made: the changes, a new name if she wants one, then Style, then where they live
      var rec = list.filter(function (q) { return q.id === m.edit; })[0]; if (!rec) return;
      if (name === undefined && !navigator.webdriver && window.prompt) { var t2 = window.prompt('Their name', rec.name.charAt(0) + rec.name.slice(1).toLowerCase()); if (t2 === null) return; name = t2; }
      if (name) rec.name = String(name).trim().slice(0, 12).toUpperCase() || rec.name;
      rec.look = m.p.look; (G.save.style || (G.save.style = {}))[rec.id] = m.p.outfit;
      G.changed(true); G.moveIn = rec.id; SS.openStyle(G, rec.id); G.toast('ALL SET, ' + rec.name, 1400);
      return rec.id;
    }
    if (name === undefined) {
      var used = list.map(function (q) { return q.name; }), def = NAMES.filter(function (n) { return used.indexOf(n) < 0; })[0] || 'FRIEND';
      name = def;
      if (!navigator.webdriver && window.prompt) { var typed = window.prompt('Name this person', def.charAt(0) + def.slice(1).toLowerCase()); if (typed === null) return; name = typed; }
    }
    name = String(name).trim().slice(0, 12).toUpperCase() || 'FRIEND';
    var k = 1; while (list.some(function (q) { return q.id === 'p' + k; })) k++;
    var id = 'p' + k;
    list.push({ id: id, name: name, look: m.p.look, home: null, made: Date.now() });
    SS.moment(G, 'creator', null, [id]);   // the memory book's Friends chapter: the first person made (spec 003, part E)
    G.moveIn = id;   // after Style, a card asks where they live
    var S = G.save; (S.style || (S.style = {}))[id] = m.p.outfit;
    G.changed(true);
    SS.openStyle(G, id);
    G.toast('HELLO, ' + name, 1600, 'Now pick what they wear.');
    return id;
  };

  // ---------- drawing ----------
  var TRAY = SS.CREATOR_TRAY = 132;   // (creator-v1)
  var ZOOM = { face: 1, eyes: 1, nose: 1, lips: 1 };
  // a card's picture: the person with that one choice, cropped to the part
  // the smaller windows (eyes, nose, lips) are measured on the code face, which sits on a picture head at its own size
  var WIN = { face: [9, 4, 34, 36], eyes: [12, 18, 26, 12], browShape: [12, 15, 26, 12], nose: [19, 22, 13, 11], lips: [15, 29, 20, 9], hair: [3, 0, 46, 58] };
  function crop(G, m, key, val, x, y, w, h) {
    var L = JSON.parse(JSON.stringify(m.p.look)), o = JSON.parse(JSON.stringify(m.p.outfit));
    if (key === 'hair') o.hair = val; else L[key] = val;
    if (FACE_KEYS.indexOf(key) >= 0) L.drawnFace = null;   // what the tap gives: the custom face
    // in pictures where this choice has them (Keegan's pick Dec 10, Style sweep F 4), the same part of the person cropped
    var H = SS.HAIR_SHADES[o.shade || 0], LF = SS.lookFigure(L, o, H, 0), img = LF.img;
    if (LF.waiting) return;   // the head still decoding: an empty card this frame
    var at = LF.art && key !== 'face' && key !== 'hair' && key !== 'build' && SS.artFaceAt(LF.art, 'front'), q = WIN[key];
    var win = key === 'build' ? SS.figBox(img) : at ? [at[0] + q[0], at[1] + q[1], q[2], q[3]] : LF.win.apply(null, q);
    var k = Math.min(w / win[2], h / win[3]); k = k >= 2 ? Math.floor(k) : k >= 1 ? 1 : k;
    var dw = Math.round(win[2] * k), dh = Math.round(win[3] * k);
    G.c.imageSmoothingEnabled = k < 1;
    G.c.drawImage(img, win[0], win[1], win[2], win[3], Math.round(x + (w - dw) / 2), Math.round(y + (h - dh) / 2), dw, dh);
    G.c.imageSmoothingEnabled = false;
  }
  SS.drawCreator = function (G, W, H) {
    var c = G.c, m = G.menu, R = SS.R, txt = SS.txt, hit = SS.hit, t = G.t, now = performance.now(), trayTop = H - TRAY;
    hit(G, 0, 0, W, H, function () {}, { block: true });
    // the person (zoomed in on the head for the face tabs). Twice the size where the screen has room, as in Style, with a mirror to match
    var name = m.edit ? SS.personName(G, m.edit) : 'NEW PERSON';
    var img = SS.figure(G, 'draft', m.face, t), F = [img.width, img.height], fl = trayTop - 34, big = SS.styleBig(img, fl), ay = trayTop - 70, hop = m.happy && now - m.happy < 380 ? Math.round(Math.sin((now - m.happy) / 380 * Math.PI) * 3) : 0;
    SS.styleBackdrop(c, W, 0, trayTop, t, big);
    if (ZOOM[m.tab] && m.face !== 2) {
      var z = 3, hx = Math.round(W / 2 - 26 * z), hy = Math.max(46, Math.round(trayTop - 20 - 46 * z));   // the window: 50 rows, the head's own (a kid's code head is lower)
      // a picture figure (a made person in PixelLab parts, Job 7) is bigger: zoom on its head picture, the code head's spot
      var zx = 0, zy = F[0] === SS.FIG_SIZE[0] ? SS.codeHeadDown(m.p.look) : 0, zw = F[0], ma = F[0] !== SS.FIG_SIZE[0] && SS.madeArt(m.p.look, m.p.outfit);
      var hb = ma && SS.artHeadBox(ma.head, 'style.' + (m.face % 2 ? 'side' : 'front'));
      if (ma && !hb) zw = 0;   // its head still decoding: no person this frame
      else if (ma) { zw = SS.FIG_SIZE[0]; zx = Math.round((hb[0] + hb[2]) / 2) - zw / 2; zy = hb[1] - 11; if (m.face === 3) zx = F[0] - zx - zw; }
      c.save(); c.beginPath(); c.rect(0, 40, W, trayTop - 40); c.clip();
      if (!zw) {} else if (m.face === 3) { c.translate(hx + zw * z, hy - hop); c.scale(-1, 1); c.drawImage(img, zx, zy, zw, 50, 0, 0, zw * z, 50 * z); }
      else c.drawImage(img, zx, zy, zw, 50, hx, hy - hop, zw * z, 50 * z);
      c.restore();
      m.fig = { x: hx, y: hy, w: zw * z, h: 50 * z }; SS.tipAvoid(G, 'creatorhead', hx, hy + 11 * z, 52 * z, trayTop - hy - 11 * z);   // the head itself starts 11 rows down the window
    } else {
      var k2 = big ? 2 : 1, DW = F[0] * k2, DH = F[1] * k2, fx = Math.round(W / 2 - DW / 2), fy = fl + 26 - DH - hop * k2;
      c.save(); c.imageSmoothingEnabled = false;
      if (m.face === 3) { c.translate(fx + DW, fy); c.scale(-1, 1); c.drawImage(img, 0, 0, DW, DH); } else c.drawImage(img, fx, fy, DW, DH);
      c.restore();
      m.fig = { x: fx, y: fy, w: DW, h: DH, art: F[0] !== SS.FIG_SIZE[0] }; SS.tipAvoid(G, 'creatorhead', fx, fy, DW, Math.round(DH * .4));
      if (big) ay = Math.min(ay, fy + Math.round(DH * .5));   // beside their middle
    }
    // the turn arrows: big white points on rose, easy to see on the wall
    [[6, -1, 3], [W - 32, 1, 1]].forEach(function (a) {
      R(a[0], ay - 6, 26, 26, P.ink); R(a[0] + 1, ay - 5, 24, 24, P.rose); R(a[0] + 1, ay + 17, 24, 2, P.roseSh);
      for (var i = 0; i < 7; i++) R(a[0] + 13 + a[1] * (3 - i) - (a[1] > 0 ? 3 : 0), ay + 6 - i, 4, i ? 1 : 2, '#fff'), R(a[0] + 13 + a[1] * (3 - i) - (a[1] > 0 ? 3 : 0), ay + 7 + i, 4, 1, '#fff');
      hit(G, a[0] - 5, ay - 9, 36, 32, function () { m.face = (m.face + a[2]) % 4; });
    });
    SS.drawTopBar(G, W);
    var nw = Math.max(84, SS.tw(name, 7) + 12); R(W / 2 - nw / 2, 26, nw, 15, '#fff6ea'); R(W / 2 - nw / 2, 40, nw, 1, P.trayEdge); txt(name, W / 2, 30, P.ink, 7, 'center', nw - 6);
    SS.backChip(G, 4, 26, function () { SS.creatorPress(G, 'b'); });   // the way out by tap: what B does
    // ---------- the tray ----------
    SS.tipAvoid(G, 'creatortray', 0, trayTop, W, TRAY);   // the first tip sits over the mirror, never on the cards
    var y = trayTop; R(0, y - 2, W, 2, 'rgba(59,36,48,.25)'); R(0, y, W, TRAY, P.tray); R(0, y, W, 1, '#fffaf3');
    var tw = (W - 8) / TABS.length;
    TABS.forEach(function (tb, i) {
      var tx = 4 + i * tw, on = tb === m.tab;
      R(tx + 1, y + 4, tw - 2, 12, on ? P.rose : '#fbeedd'); R(tx + 1, y + 15, tw - 2, 1, on ? P.roseSh : P.trayEdge);
      txt(tb.toUpperCase(), tx + tw / 2, y + 7, on ? '#fff' : P.ink, 4, 'center');
      hit(G, tx, y + 2, tw, 16, function () { m.tab = tb; m.page = 0; m.cur = 0; });
    });
    var L = listOf(m), cy = y + 20;
    if (m.tab === 'age') drawAge(G, W, cy);
    else if (m.tab === 'more') drawMore(G, W, cy);
    else {
      var cur = L.key ? (L.key === 'hair' ? m.p.outfit.hair : m.p.look[L.key]) : null;
      if (PARTS[m.tab]) chipRow(G, 5, cy - 2, PARTS[m.tab], function (k) { return part(m) === k; }, function (k) { (m.part = m.part || {})[m.tab] = k; m.page = 0; m.cur = 0; });
      else txt(m.tab === 'skin' ? 'SKIN' : m.tab.toUpperCase(), 6, cy + 1, P.ink, 6);
      if (m.tab === 'eyes' && !m.p.look.browShape && L === LISTS.brows) cur = 'straight';
      var count = L.shapes.length ? L.shapes.length + ' SHAPES' : SS.SKINS.length + ' TONES'; txt(count, W - 6, cy + 1, P.soft, 5, 'right');
      var pages = Math.max(1, Math.ceil(L.shapes.length / 8)); if (m.page >= pages) m.page = pages - 1;
      // the page arrows just left of the count, never over it (bug round J: "1/4 ›" ran into "26 SHAPES")
      var pcx = W - 6 - Math.ceil(SS.tw(count, 5) * (SS.BIG ? 1.12 : 1)) - 8 - Math.ceil(SS.tw('‹ ' + (m.page + 1) + '/' + pages + ' ›', 5) * (SS.BIG ? 1.12 : 1)) / 2;
      if (pages > 1) { txt('‹ ' + (m.page + 1) + '/' + pages + ' ›', pcx, cy + 1, P.ink, 5, 'center'); hit(G, pcx - 24, cy - 3, 48, 12, function () { m.page = (m.page + 1) % pages; }); }
      // the four bodies fit on one row, so their cards are two rows tall and show the whole person, the name underneath
      var tall = m.tab === 'body', ch = tall ? 58 : 26;
      L.shapes.slice(m.page * 8, m.page * 8 + 8).forEach(function (sh, j) {
        var sx = 4 + (j % 4) * 58.5, sy = cy + 10 + Math.floor(j / 4) * 28, on = sh === cur, idx = m.page * 8 + j;
        R(sx, sy, 55, ch, on ? '#fde3ea' : (m.focus && m.cur === idx ? P.blush : '#fbeedd')); R(sx, sy + ch - 1, 55, 1, P.trayEdge);
        c.save(); c.beginPath(); c.rect(sx + 1, sy + 1, 53, ch - 2); c.clip();
        if (tall) crop(G, m, L.key, sh, sx + 2, sy + 2, 51, 44); else crop(G, m, L.key, sh, sx + 2, sy + 1, 27, 24);
        c.restore();
        // between the picture and the card's edge, clear of the picked card's ring, at either text size (sweep F 90; creator fixes, Job 1)
        var nm = L.names ? L.names[L.shapes.indexOf(sh)] : SS.SHORT_HAIR[sh];
        if (tall) txt(nm, sx + 27.5, sy + 49, P.ink, 5, 'center', 49); else txt(nm, sx + 41, sy + 10, P.ink, 4, 'center', 22);
        if (on) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx + 1, sy + 1, 53, ch - 2); c.lineWidth = 1; }
        if (m.focus && m.cur === idx) { c.strokeStyle = P.ink; c.strokeRect(sx + .5, sy + .5, 54, ch - 1); }
        hit(G, sx, sy, 55, ch, function () { m.cur = idx; SS.creatorSet(G, L.key, sh); });
      });
      // the drawn faces (PixelLab, Job 7) for this face shape, gender and age, next to the code face
      var dfs = m.tab === 'face' && SS.drawnFaces ? SS.drawnFaces(m.p.look) : [];
      if (dfs.length) {
        txt('DRAWN', 6, cy + 71, P.soft, 5);
        chipRow(G, 40, cy + 68, [[null, 'CUSTOM FACE']].concat(dfs.map(function (id) { return [id, id.replace(/^face-/, '').replace(/-/g, ' ').toUpperCase()]; })),
          function (k) { return (SS.drawnFaceFits(m.p.look, m.p.look.drawnFace) ? m.p.look.drawnFace : null) === k; }, function (k) { SS.creatorSet(G, 'drawnFace', k); });
      }
      if (part(m) === 'hilite') L = LISTS.hilite;
      if (L.none) {   // brows and highlights: HAIR or NONE first, then the 16 hair shades. The brow's own color is what the drawing reads
        var lk = m.p.look, now2 = L.color === 'brow' ? L.colors().indexOf(lk.brow) : lk.hi === undefined || lk.hi === null ? -1 : lk.hi, cs = L.colors();
        chipRow(G, 5, cy + 68, [[null, L.none]], function () { return now2 < 0; }, function () { SS.creatorSet(G, L.color, null); }, 30);
        cs.forEach(function (col, i) {
          var sx = 40 + i * 12, sy = cy + 68; R(sx, sy, 10, 12, '#3b2430'); R(sx + 1, sy + 1, 8, 10, col);
          if (i === now2) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, 12, 14); c.lineWidth = 1; }
          hit(G, sx - 1, sy - 2, 12, 16, function () { SS.creatorSet(G, L.color, L.color === 'brow' ? col : i); });
        });
      } else if (L.colors) {
        var cols = L.colors(), big = m.tab === 'skin', rowY = big ? cy + 12 : cy + 68, per = big ? 8 : cols.length, sw = Math.min(big ? 27 : 24, Math.floor((W - (big ? 12 : 46)) / per));
        var val = L.color === 'shade' ? (m.p.outfit.shade || 0) : (m.p.look[L.color] || 0);
        if (!big) txt('COLOR', 6, rowY + 3, P.soft, 5);
        cols.forEach(function (col, i) {
          var sx = (big ? 6 : 40) + (i % per) * (sw + (big ? 2 : 0)), sy = rowY + Math.floor(i / per) * (big ? 26 : 0), sh2 = big ? 22 : 12;
          R(sx, sy, sw - 2, sh2, '#3b2430'); R(sx + 1, sy + 1, sw - 4, sh2 - 2, col);
          if (big) R(sx + 1, sy + sh2 - 6, sw - 4, 5, SS.SKINS[i][2]);
          if (i === val) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx - 1, sy - 1, sw, sh2 + 2); c.lineWidth = 1; }
          hit(G, sx - 1, sy - 2, sw, sh2 + 4, function () { SS.creatorSet(G, L.color, i); });
        });
        if (big) SS.vt('Each tone has its own warm shading and blush.', 8, cy + 66, P.soft, 11);
      }
    }
    // Random (hold it to roll just this tab), Undo, Done
    var by = y + TRAY - 20, bw = (W - 16) / 3;
    R(6, by, bw - 2, 14, '#fbeedd'); R(6, by + 13, bw - 2, 1, P.trayEdge); R(10, by + 4, 6, 6, P.ink); R(11, by + 5, 1, 1, '#fff'); R(14, by + 8, 1, 1, '#fff'); txt('RANDOM', 6 + bw / 2 + 5, by + 4, P.ink, 6, 'center');
    // Age and More have nothing to roll on their own, so there a hold is a tap
    hit(G, 6, by - 2, bw - 2, 18, function () { var held = LISTS[m.tab] && m.downAt && performance.now() - m.downAt > 450; SS.creatorRandom(G, held ? m.tab : null); if (held) G.toast('JUST THE ' + m.tab.toUpperCase(), 800); }, { tip: 'random' });
    SS.btn(8 + bw, by, bw - 2, 'UNDO', false); hit(G, 8 + bw, by - 2, bw - 2, 18, function () { SS.creatorUndo(G); });
    SS.btn(10 + bw * 2, by, bw - 2, 'DONE', true); hit(G, 10 + bw * 2, by - 2, bw - 2, 18, function () { SS.creatorDone(G); });
  };
  // ---------- part C and D trays (creator-v1 frames 2 and 3) ----------
  var AGES = ['kid', 'teen', 'adult', 'elder'], GENDERS = ['woman', 'man', 'nonbinary'], PRON = { woman: 'she/her', man: 'he/him', nonbinary: 'they/them' };
  var SLIDERS = SS.CREATOR_SLIDERS = [['eyeGap', 'EYE SPACING'], ['eyeSize', 'EYE SIZE'], ['eyeY', 'EYE HEIGHT'], ['browY', 'BROW HEIGHT'], ['noseSize', 'NOSE SIZE'], ['lipFull', 'LIP FULLNESS'], ['jaw', 'JAW WIDTH'], ['cheek', 'CHEEKS'], ['height', 'HEIGHT'], ['build', 'BUILD']];
  // the sliders on the Age tab: jaw, cheeks, height and build wait while the person is drawn in pictures (creator fixes, Job 3)
  SS.creatorSliders = function () {
    var m = SS.G && SS.G.menu, p = m && m.kind === 'creator' && m.p, pic = window.StudioArt && StudioArt.any() && (!p || SS.madeArt(p.look, p.outfit));
    return pic ? SLIDERS.filter(function (sl) { return SS.HIDDEN_SLIDERS.indexOf(sl[0]) < 0; }) : SLIDERS;
  };
  var SWITCHES = SS.CREATOR_SWITCHES = [['freckles', 'FRECKLES'], ['dimples', 'DIMPLES'], ['lines', 'SMILE LINES'], ['gap', 'TOOTH GAP']];
  var SUBS = SS.CREATOR_EXTRAS = ['makeup', 'freck', 'beard', 'glass', 'pierce', 'tattoo', 'marks'], SUBN = { makeup: 'MAKEUP', freck: 'FRECK', beard: 'BEARD', glass: 'GLASS', pierce: 'PIERCE', tattoo: 'TATTOO', marks: 'MARKS' };
  var INKS = ['#3b4a6e', '#3b3236', '#b8434a', '#3c6a55', '#7a5c92', '#c78f3e'], MAKEUP_COLS = ['#c8707c', '#b85a64', '#e07a8e', '#7a3a3e', '#9c7bb4', '#7fa7a0', '#d9904f', '#3b3236', '#f2aaa2', '#e8b85a'];
  // set a tuning slider, a switch, the age or gender, or an extra (all one Undo step each)
  SS.creatorTune = function (G, key, val) {
    var m = G.menu, L = m.p.look; remember(m);
    if (key === 'age') { L.age = val; if (val === 'elder' && !L.agedOnce) { L.agedOnce = 1; m.p.outfit.shade = 13; (L.switches = L.switches || {}).lines = true; } }   // elders start grey with smile lines (Claude default)
    else if (key === 'gender') { L.gender = val; L.pronouns = PRON[val]; }
    else if (key === 'pronouns') L.pronouns = String(val).toLowerCase().slice(0, 24);
    else if (key === 'freckles') L.freckles = !!val;
    else if (key.indexOf('sw.') === 0) (L.switches = L.switches || {})[key.slice(3)] = !!val;
    else (L.tune = L.tune || {})[key] = Math.max(-3, Math.min(3, val));
    if (FACE_KEYS.indexOf(key) >= 0) customFace(G);
    // a hairstyle that doesn't fit the new age or gender (kid hair on a grown-up, say) becomes the style it's drawn from
    if ((key === 'age' || key === 'gender') && SS.madeHairFor && SS.madeHairFor(L).indexOf(m.p.outfit.hair) < 0 && SS.HAIR_BASE[m.p.outfit.hair]) m.p.outfit.hair = SS.HAIR_BASE[m.p.outfit.hair];
    m.happy = performance.now();
  };
  SS.creatorExtra = function (G, fn) {
    var m = G.menu; remember(m);
    var X = m.p.look.extras = m.p.look.extras || {}, skinDeep = function () { return JSON.stringify([X.makeup, X.freckles, X.rosy]); }, was = skinDeep();
    fn(X); if (skinDeep() !== was) customFace(G);   // makeup and freckles go on the custom face
    m.happy = performance.now();
  };
  function slider(G, x, y, w, key, name) {
    var R = SS.R, m = G.menu, v = (m.p.look.tune || {})[key] || 0, k = (v + 3) / 6;
    SS.txt(name, x, y, P.ink, 4);
    R(x, y + 9, w, 3, '#f3d2c4'); R(x, y + 9, Math.round(w * k), 3, P.rose);
    for (var i = 0; i <= 6; i++) R(x + Math.round(w * i / 6), y + 13, 1, 2, P.trayEdge);
    var kx = Math.round(x + w * k - 4); R(kx, y + 6, 9, 9, P.ink); R(kx + 1, y + 7, 7, 7, '#fff'); R(kx + 3, y + 9, 3, 3, P.rose);
    SS.hit(G, x - 4, y + 2, w + 8, 16, function (p) { var nv = p ? Math.round(((p.x - x) / w) * 6) - 3 : v + 1; SS.creatorTune(G, key, Math.max(-3, Math.min(3, nv))); }, { slider: key, tx: x, tw: w });
  }
  function drawAge(G, W, cy) {
    var m = G.menu, L = m.p.look, R = SS.R, txt = SS.txt, hit = SS.hit, age = L.age || 'adult', gen = L.gender || 'woman';
    txt('AGE', 6, cy + 4, P.soft, 5);
    AGES.forEach(function (a, i) { var bx = 40 + i * 49; SS.btn(bx, cy, 46, a.toUpperCase(), a === age, 12, 5); hit(G, bx, cy - 2, 46, 16, function () { SS.creatorTune(G, 'age', a); }); });
    txt('GENDER', 6, cy + 18, P.soft, 5);
    GENDERS.forEach(function (g, i) { var bx = 40 + i * 65, bw = 62; SS.btn(bx, cy + 14, bw, g.toUpperCase(), g === gen, 12, 5); hit(G, bx, cy + 12, bw, 16, function () { SS.creatorTune(G, 'gender', g); }); });
    // two sliders at a time, paged (the mockup's tune row), then the switches and the pronouns
    var sls = SS.creatorSliders(), pages = Math.ceil(sls.length / 2), pg = Math.min(m.tunePage || 0, pages - 1);
    sls.slice(pg * 2, pg * 2 + 2).forEach(function (sl, i) { slider(G, 8 + i * 112, cy + 30, 96, sl[0], sl[1]); });
    txt('‹ ' + (pg + 1) + '/' + pages + ' ›', W - 6, cy + 30, P.soft, 4, 'right'); hit(G, W - 44, cy + 26, 42, 12, function () { m.tunePage = (pg + 1) % pages; });
    var sx = 6; SWITCHES.forEach(function (swc) {
      var on = swc[0] === 'freckles' ? !!L.freckles : !!(L.switches || {})[swc[0]], w = swc[1].length * 4 + 16;
      R(sx, cy + 52, w, 11, on ? P.rose : P.cell); R(sx + 2, cy + 55, 5, 5, on ? '#fff' : P.trayEdge); txt(swc[1], sx + 10, cy + 55, on ? '#fff' : P.ink, 4);
      hit(G, sx, cy + 50, w, 15, function () { SS.creatorTune(G, swc[0] === 'freckles' ? 'freckles' : 'sw.' + swc[0], !on); }); sx += w + 3;
    });
    var pr = (L.pronouns || PRON[gen]).toUpperCase();
    txt(pr, 6, cy + 71, P.ink, 5); hit(G, 4, cy + 67, pr.length * 5 + 6, 14, function () { var list = ['she/her', 'he/him', 'they/them'], i = list.indexOf(L.pronouns || PRON[gen]); SS.creatorTune(G, 'pronouns', list[(i + 1) % 3]); });
    txt('TAP TO CHANGE', 6 + pr.length * 5 + 6, cy + 72, P.soft, 4);
    txt('EDIT', W - 64, cy + 71, P.rose, 5); hit(G, W - 68, cy + 67, 30, 14, function () { var typed = null; try { if (!navigator.webdriver && window.prompt) typed = window.prompt('Pronouns (up to 3 short words, like ze/zir)', L.pronouns || PRON[gen]); } catch (e) {} if (typed && typed.trim()) SS.creatorTune(G, 'pronouns', typed.trim().split(/\s+/).slice(0, 3).join(' ')); });
    txt('RESET', W - 6, cy + 71, P.ink, 5, 'right'); hit(G, W - 26, cy + 67, 26, 14, function () { remember(m); L.tune = hiddenTune(L); m.happy = performance.now(); });
  }
  function chipRow(G, x, y, items, on, fn, w) {
    var hit = SS.hit, bx = x; items.forEach(function (it, i) { var bw = w || Math.max(24, it[1].length * 4 + 8); SS.btn(bx, y, bw, it[1], on(it[0]), 11, 4); var bx0 = bx; hit(G, bx0, y - 2, bw, 15, function () { fn(it[0]); }); bx += bw + 3; });
  }
  function colorRow(G, x, y, cols, cur, fn) {
    var R = SS.R, c = G.c; cols.forEach(function (col, i) { var sx = x + i * 17; R(sx, y, 15, 11, '#3b2430'); R(sx + 1, y + 1, 13, 9, col); if (col === cur) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(sx - 1, y - 1, 17, 13); c.lineWidth = 1; } SS.hit(G, sx - 1, y - 2, 17, 15, function () { fn(col); }); });
  }
  function drawMore(G, W, cy) {
    var m = G.menu, X = m.p.look.extras || {}, txt = SS.txt, sub = m.sub || 'makeup', tw = (W - 8) / SUBS.length;
    SUBS.forEach(function (sb, i) { var tx = 4 + i * tw; SS.btn(tx + 1, cy - 1, tw - 2, SUBN[sb], sb === sub, 11, 4); SS.hit(G, tx, cy - 3, tw, 15, function () { m.sub = sb; }); });
    var y = cy + 14, ex = function (fn) { SS.creatorExtra(G, fn); };
    if (sub === 'makeup') {
      var mk = X.makeup || {}, item = m.mkItem || 'lipstick';
      chipRow(G, 6, y, [['liner', 'EYELINER'], ['shadow', 'SHADOW'], ['mascara', 'MASCARA'], ['lipstick', 'LIPSTICK'], ['blush', 'BLUSH']], function (k) { return !!mk[k]; }, function (k) { m.mkItem = k; ex(function (X2) { var M = X2.makeup = X2.makeup || {}; M[k] = M[k] ? null : (k === 'liner' || k === 'mascara' ? true : MAKEUP_COLS[0]); }); });
      txt('COLOR FOR ' + item.toUpperCase(), 6, y + 18, P.soft, 4);
      colorRow(G, 6, y + 26, MAKEUP_COLS, mk[item], function (col) { if (item === 'liner' || item === 'mascara') return; ex(function (X2) { (X2.makeup = X2.makeup || {})[item] = col; }); });
    } else if (sub === 'freck') {
      txt('FRECKLES', 6, y + 2, P.soft, 4);
      chipRow(G, 50, y, [[0, 'NONE'], [1, 'LIGHT'], [2, 'SOME'], [3, 'LOTS']], function (k) { return (X.freckles || 0) === k; }, function (k) { ex(function (X2) { X2.freckles = k; }); }, 40);
      chipRow(G, 6, y + 18, [['rosy', 'ROSY CHEEKS']], function () { return !!X.rosy; }, function () { ex(function (X2) { X2.rosy = !X2.rosy; }); });
    } else if (sub === 'beard') {
      var fh = X.facial || {};
      chipRow(G, 6, y, [[null, 'NONE'], ['stubble', 'STUBBLE'], ['mustache', 'MUSTACHE'], ['goatee', 'GOATEE']], function (k) { return (fh.s || null) === k; }, function (k) { ex(function (X2) { X2.facial = { s: k, col: (X2.facial || {}).col }; }); });
      chipRow(G, 6, y + 15, [['short', 'SHORT BEARD'], ['full', 'FULL BEARD'], ['sideburns', 'SIDEBURNS']], function (k) { return fh.s === k; }, function (k) { ex(function (X2) { X2.facial = { s: k, col: (X2.facial || {}).col }; }); });
      txt('COLOR', 6, y + 33, P.soft, 4); chipRow(G, 36, y + 30, [[null, 'HAIR']], function () { return !fh.col; }, function () { ex(function (X2) { if (X2.facial) X2.facial.col = null; }); }, 28);
      colorRow(G, 70, y + 30, SS.HAIR_SHADES.slice(0, 9).map(function (h) { return h[2]; }), fh.col, function (col) { ex(function (X2) { X2.facial = X2.facial || { s: 'stubble' }; X2.facial.col = col; }); });
    } else if (sub === 'glass') {
      var gl = X.glasses || {};
      chipRow(G, 6, y, [[null, 'NONE'], ['round', 'ROUND'], ['square', 'SQUARE'], ['cat', 'CAT-EYE'], ['big', 'BIG'], ['thin', 'THIN'], ['half', 'HALF']], function (k) { return (gl.f || null) === k; }, function (k) { ex(function (X2) { X2.glasses = { f: k, col: (X2.glasses || {}).col || '#3b2430', tint: (X2.glasses || {}).tint }; }); }, 30);
      colorRow(G, 6, y + 18, ['#3b2430', '#a8743f', '#c9c2c6', '#e46f8b', '#4f6a9e', '#e7bb4f', '#3c6a55', '#9c7bb4'], gl.col, function (col) { ex(function (X2) { X2.glasses = X2.glasses || { f: 'round' }; X2.glasses.col = col; }); });
      chipRow(G, 150, y + 18, [['tint', 'TINTED LENSES']], function () { return !!gl.tint; }, function () { ex(function (X2) { X2.glasses = X2.glasses || { f: 'round', col: '#3b2430' }; X2.glasses.tint = !X2.glasses.tint; }); });
    } else if (sub === 'pierce') {
      var pc = X.pierce || {};
      chipRow(G, 6, y, [['studs', 'EAR STUDS'], ['hoops', 'EAR HOOPS']], function (k) { return pc.ears === k; }, function (k) { ex(function (X2) { var Q = X2.pierce = X2.pierce || {}; Q.ears = Q.ears === k ? null : k; }); });
      chipRow(G, 6, y + 15, [['stud', 'NOSE STUD'], ['ring', 'NOSE RING']], function (k) { return pc.nose === k; }, function (k) { ex(function (X2) { var Q = X2.pierce = X2.pierce || {}; Q.nose = Q.nose === k ? null : k; }); });
      chipRow(G, 120, y + 15, [['brow', 'BROW'], ['lip', 'LIP']], function (k) { return !!pc[k]; }, function (k) { ex(function (X2) { var Q = X2.pierce = X2.pierce || {}; Q[k] = !Q[k]; }); });
      chipRow(G, 6, y + 30, [['gold', 'GOLD'], ['silver', 'SILVER']], function (k) { return (pc.metal || 'gold') === k; }, function (k) { ex(function (X2) { (X2.pierce = X2.pierce || {}).metal = k; }); }, 44);
    } else if (sub === 'tattoo') {
      var spot = m.spot || 'forearm', tats = X.tattoos || {}, curT = tats[spot];
      var designs = Object.keys(SS.TATTOOS);
      designs.forEach(function (dn, i) {
        var bx = 6 + (i % 4) * 57, by = y + Math.floor(i / 4) * 14, on = curT && curT.d === dn;
        SS.btn(bx, by, 54, dn.toUpperCase(), on, 12, 4); SS.hit(G, bx, by - 1, 54, 14, function () { ex(function (X2) { var T = X2.tattoos = X2.tattoos || {}; T[spot] = { d: dn, ink: (T[spot] || {}).ink || INKS[0] }; }); });
      });
      txt('SPOT', 6, y + 33, P.soft, 4);
      chipRow(G, 26, y + 30, [['forearm', 'ARM'], ['upper', 'UPPER'], ['wrist', 'WRIST'], ['ankle', 'ANKLE'], ['neck', 'NECK'], ['shoulder', 'SHOULDR']], function (k) { return spot === k; }, function (k) { m.spot = k; }, 30);
      colorRow(G, 6, y + 45, INKS, curT && curT.ink, function (col) { ex(function (X2) { var T = X2.tattoos = X2.tattoos || {}; if (T[spot]) T[spot].ink = col; }); });
      SS.btn(112, y + 45, 46, 'NONE', false, 11, 4); SS.hit(G, 112, y + 43, 46, 15, function () { ex(function (X2) { if (X2.tattoos) delete X2.tattoos[spot]; }); });
      SS.vt('Clothes cover them.', 164, y + 42, P.soft, 10);
    } else {
      var mks = X.marks || [];
      chipRow(G, 6, y, [['dot', 'DOT'], ['oval', 'OVAL'], ['heart', 'HEART'], ['splash', 'SPLASH']], function (k) { return mks.length && mks[mks.length - 1].s === k; }, function (k) { ex(function (X2) { var Mk = X2.marks = X2.marks || []; if (Mk.length >= 3) Mk.shift(); Mk.push({ s: k, x: 31, y: 30 }); }); }, 40);
      SS.btn(178, y, 56, 'NONE', false, 11, 4); SS.hit(G, 178, y - 2, 56, 15, function () { ex(function (X2) { X2.marks = []; }); });
      SS.vt('Drag on the person to move the newest one.', 8, y + 16, P.soft, 11);
      if (mks.length) { var last = mks[mks.length - 1]; SS.txt('← ↑ ↓ → MOVE IT TOO', 8, y + 32, P.soft, 4); void last; }
    }
  }
  // a birthmark is moved with a drag on the person (game.js hands the drag over)
  SS.creatorDragMark = function (G, p) {
    var m = G.menu, X = m.p.look.extras, F = m.fig; if (!X || !X.marks || !X.marks.length || !F || m.tab !== 'more' || (m.sub || 'makeup') !== 'marks') return false;
    var k = F.w / 52, mk = X.marks[X.marks.length - 1], fx = Math.round((p.x - F.x) / k), fy = Math.round((p.y - F.y) / k);
    if (m.face === 3) fx = 51 - fx;
    // a picture person: the finger's place on the picture, turned back into the code figure's place, which is what's saved
    var art = m.fig.art && SS.madeArt(m.p.look, m.p.outfit), M = art && SS.artMarkMap(art);
    if (M) { k = F.w / SS.ART_FIG_SIZE[0]; var q = M.from(Math.round((p.x - F.x) / k), Math.round((p.y - F.y) / k), m.face === 2); fx = q[0]; fy = q[1]; }
    mk.x = Math.max(0, Math.min(50, fx)); mk.y = Math.max(0, Math.min(122, fy)); m.happy = 0; return true;
  };
  // buttons: up and down change the tab, left and right move along the shapes, A picks, Select spins, B goes back
  SS.creatorPress = function (G, k) {
    var m = G.menu, L = listOf(m);
    if (k === 'b' || k === 'start') { G.confirm = { title: 'LEAVE THE CREATOR?', text: m.edit ? 'Your changes aren\'t saved yet. Tap Done to keep them.' : 'This person isn\'t saved yet. Tap Done to keep them.', options: ['KEEP GOING', 'LEAVE'], cur: 0, pick: function (i) { if (i === 1) G.menu = k === 'b' && G.menu && G.menu.back || null; } }; return; }   // B: back to People
    if (k === 'select') { m.face = (m.face + 1) % 4; return; }
    if (k === 'up' || k === 'down') { var i = TABS.indexOf(m.tab); m.tab = TABS[(i + (k === 'down' ? 1 : TABS.length - 1)) % TABS.length]; m.cur = 0; m.page = 0; m.focus = true; return; }
    if (m.tab === 'age') { // left and right: the slider; A: the next slider
      var sls = SS.creatorSliders(), sl = sls[(m.tuneI || 0) % sls.length];
      if (k === 'left' || k === 'right') SS.creatorTune(G, sl[0], ((m.p.look.tune || {})[sl[0]] || 0) + (k === 'right' ? 1 : -1));
      if (k === 'a') { m.tuneI = ((m.tuneI || 0) + 1) % sls.length; m.tunePage = Math.floor(m.tuneI / 2); }
      return;
    }
    if (m.tab === 'more') { // left and right: the extras' sub-tabs; on Marks, A adds a dot and the D-pad... (moving it is by drag)
      var si = SUBS.indexOf(m.sub || 'makeup'); if (k === 'left' || k === 'right') m.sub = SUBS[(si + (k === 'right' ? 1 : SUBS.length - 1)) % SUBS.length];
      return;
    }
    var n = L ? (L.shapes.length || L.colors().length) : 0;
    if (k === 'left') { m.focus = true; m.cur = Math.max(0, m.cur - 1); }
    if (k === 'right') { m.focus = true; m.cur = Math.min(Math.max(0, n - 1), m.cur + 1); }
    if (L && L.shapes.length) m.page = Math.floor(m.cur / 8);
    if (k === 'a' && L) { if (L.shapes.length) SS.creatorSet(G, L.key, L.shapes[m.cur]); else SS.creatorSet(G, L.color, m.cur); }
  };
})();
// where a made person lives (spec 003, part E, Claude default): after Style, a card lists the built homes in this mode, or No home yet
(function () {
  var P = SS.P;
  SS.moveInHomes = function (G) { return SS.homeList(G).filter(function (h) { return h.id !== 'philly' && h.rooms > 0; }); };
  SS.openMoveIn = function (G, who) { var rec = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; if (!rec) return false; var homes = SS.moveInHomes(G); G.menu = { kind: 'movein', who: who, cur: Math.max(0, homes.map(function (h) { return h.id; }).indexOf(rec.home)) }; return true; };
  SS.moveIn = function (G, who, homeId) {
    var rec = SS.madePeople(G).filter(function (q) { return q.id === who; })[0]; if (!rec) return;
    rec.home = homeId || null; G.moveIn = null; G.menu = null; G.changed(true);
    var h = homeId && SS.moveInHomes(G).filter(function (q) { return q.id === homeId; })[0];
    G.toast(h ? rec.name + ' MOVES IN' : 'NO HOME YET', 1800, h ? 'They live at ' + h.name + ' now.' : 'They wait in People for a home.');
  };
  SS.drawMoveIn = function (G, W, H) {
    var m = G.menu, R = SS.R, txt = SS.txt, hit = SS.hit, homes = SS.moveInHomes(G).concat([{ id: null, name: 'No home yet' }]), rec = SS.madePeople(G).filter(function (q) { return q.id === m.who; })[0];
    // a tap outside the card does what B does: no home yet (Dec 10: the only tap way out was reaching past the card to the menu)
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); hit(G, 0, 0, W, H, function () { SS.moveIn(G, m.who, null); }, { block: true });
    // who it's about on its own line, so a name never runs over the title (creator fixes, Job 1)
    var who = rec ? 'For ' + String(rec.name).toLowerCase().replace(/(^|[\s-])\S/g, function (s) { return s.toUpperCase(); }) : '';
    SS.use(G.c); var w = 200, rh = 18, lh = SS.lh(10), lines = SS.wrap(homes.length > 1 ? 'Pick a home you\'ve built.' : 'This home is Sarah and Keegan\'s. Start a new lot in Build to move them in.', w - 18);
    var top = 22 + (lines.length + 1) * lh + 5, h = top + homes.length * rh + 6, x = (W - w) / 2, y = Math.max(8, Math.round((H - h) / 2));
    SS.frame(x, y, w, h); SS.header(x, y, w, 'WHERE DO THEY LIVE?', '');
    SS.vt(who, x + 9, y + 21, P.ink, 12);
    lines.forEach(function (l, j) { SS.vt(l, x + 9, y + 22 + (j + 1) * lh, P.soft, 12); });
    homes.forEach(function (hm, i) {
      var ry = y + top + i * rh, on = i === m.cur;
      if (on) { R(x + 4, ry, w - 8, rh - 2, P.rose); R(x + 4, ry, w - 8, 1, P.roseHi); }
      txt(String(hm.name).toUpperCase(), x + 12, ry + 5, on ? '#fff' : P.ink, 6);
      hit(G, x + 4, ry, w - 8, rh - 1, function () { SS.moveIn(G, m.who, hm.id); });
    });
  };
  SS.moveInPress = function (G, k) { var m = G.menu, homes = SS.moveInHomes(G).concat([{ id: null }]); if (k === 'up') m.cur = (m.cur + homes.length - 1) % homes.length; if (k === 'down') m.cur = (m.cur + 1) % homes.length; if (k === 'a') SS.moveIn(G, m.who, homes[m.cur].id); if (k === 'b' || k === 'start') SS.moveIn(G, m.who, null); };
})();
// the People list (Start menu): Sarah, Keegan and the people she's made, each opening Style, and New person (spec 003, part A)
(function () {
  var P = SS.P;
  function rows(G) { return SS.styleWho(G).concat(['new']); }
  SS.openPeople = function (G) { G.menu = { kind: 'people', cur: 0 }; };
  function pickRow(G, i) {
    var r = rows(G)[i], fav = G.menu && G.menu.outfit;   // an outfit favorite picked first: it goes on the person she picks (spec 002 E)
    if (r === 'new') { SS.openCreator(G); return; }
    SS.openStyle(G, r); if (fav !== undefined && SS.useOutfit) SS.useOutfit(G, r, fav);
  }
  SS.peoplePress = function (G, k) {
    var m = G.menu, n = rows(G).length;
    if (k === 'up') m.cur = (m.cur + n - 1) % n; if (k === 'down') m.cur = (m.cur + 1) % n;
    if (k === 'a') pickRow(G, m.cur); if (k === 'b') G.menu = m.outfit !== undefined ? { kind: 'fav', tab: 'outfits', page: 0, cur: 0 } : { kind: 'start', cur: 1 }; if (k === 'start') G.menu = null;
  };
  SS.drawPeople = function (G, W, H) {
    var c = G.c, m = G.menu, R = SS.R, txt = SS.txt, hit = SS.hit, list = rows(G);
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); hit(G, 0, 0, W, H, function () { G.menu = null; });
    var per = H < 300 ? 5 : 6, top = Math.floor(Math.min(m.cur, list.length - 2) / per) * per, shown = list.slice(top, top + per);
    var w = 204, rh = 28, h = 24 + shown.length * rh + 22, x = (W - w) / 2, y = Math.max(4, Math.round((H - h) / 2) - 6);
    SS.frame(x, y, w, h); SS.header(x, y, w, m.outfit !== undefined ? 'WHO WEARS IT?' : 'PEOPLE', G.mode === 'life' ? 'LIFE' : 'SANDBOX');
    hit(G, x, y, w, h, function () {}, { block: true });
    shown.forEach(function (who, j) {
      var i = top + j, cx = x + 6, cy = y + 23 + j * rh, on = m.cur === i;
      if (who === 'new') { SS.addButton(cx, cy + 3, w - 12, 'NEW PERSON'); hit(G, cx, cy, w - 12, rh - 3, function () { m.cur = i; pickRow(G, i); }); return; }
      R(cx, cy, w - 12, rh - 3, on ? P.blush : P.cell); R(cx, cy + rh - 4, w - 12, 1, P.trayEdge); if (on) R(cx, cy, 2, rh - 3, P.rose);
      // their face, from the mirror figure
      var img = SS.figure(G, who, 0, 0), cr = SS.figCrop ? SS.figCrop(img, who, 8) : [13, 8]; if (cr) c.drawImage(img, cr[0], cr[1], 26, 22, cx + 4, cy + 1, 26, 22);
      txt(SS.personName(G, who), cx + 36, cy + 5, P.ink, 7);
      var rec = SS.madePeople(G).filter(function (q) { return q.id === who; })[0], where = rec && rec.home && (SS.moveInHomes(G).filter(function (hm) { return hm.id === rec.home; })[0] || {}).name;
      txt(who === 'sarah' || who === 'keegan' ? 'LIVES HERE · STYLE' : (where ? 'LIVES AT ' + String(where).toUpperCase().slice(0, 14) : 'NO HOME YET') + ' · STYLE', cx + 36, cy + 15, P.soft, 5);
      hit(G, cx, cy, w - 12, rh - 3, function () { m.cur = i; pickRow(G, i); });
      if (rec && m.outfit === undefined) { SS.btn(cx + w - 46, cy + 6, 30, 'EDIT', false, 12, 5); hit(G, cx + w - 48, cy + 2, 36, 20, function () { m.cur = i; SS.openCreator(G, who); }); }   // open them in the Creator again (part E)
      else SS.chev(cx + w - 22, cy + 8, on ? P.rose : P.soft);
    });
    SS.backHint(x + 8, y + h - 16); hit(G, x + 4, y + h - 18, 60, 16, function () { G.menu = { kind: 'start', cur: 1 }; });
  };
})();
