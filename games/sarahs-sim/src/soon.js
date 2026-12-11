// Sarah's Sim: the Coming soon board (spec 016; mockups/coming-soon-v4).
//   A COMING SOON row in the Start menu, after MEMORY BOOK, opens a corkboard over the dimmed home: a paper tab per month
//   (JAN, FEB, MAR), that month's polaroid cards two across, a sticky note in the next free spot, CLOSE and the heart count.
//   Tap a card to open it big with its note and I WANT THIS; tap a heart (or I WANT THIS) to want it. A rose dot on the row
//   and the menu button says there's a card she hasn't seen.
//   Her hearts are kept under ss.soon, shared by every mode and in backups. Her private copy alone (SS_PRIVATE.soonSend, in
//   private.js) sends them quietly to its own address (POST /hearts, only the card ids and a time), where the private build's
//   _worker.js keeps them for Keegan (part D). It never shows an error, waits or blocks.
(function () {
  var P = SS.P, c = null;
  var R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  var txt = function () { return SS.txt.apply(null, arguments); }, vt = function () { return SS.vt.apply(null, arguments); };
  var C = { photo: '#f7efe3', edge: '#e8cdb4', cream: '#fbf3e6', tab: '#e7d6bf', pin: '#d9506a', pinHi: '#f6a3b3', tapeB: 'rgba(160,205,196,.85)',
    corkSh: '#9c7244', wood: '#8a5a36', note: '#fff0a8', noteTop: '#f7e27e', noteInk: '#6b5230', spark: '#ffd56b' };

  // ---------- the cards (part C): one data list. The Developer adds, moves and removes cards only from a Designer prompt.
  // month: 0 January, 1 February, 2 March. pic: the drawing below. peek: a SNEAK PEEK tag. here: a HERE NOW! stamp (for the
  // update that ships it, then the card goes)
  var MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH'];
  var CARDS = SS.SOON_CARDS = [
    { id: 'neighbors', month: 0, title: ['The neighbors', 'move in'], pic: 'neighbors', peek: true,
      note: 'Dot, Marco and Jules, Theo and Priya move in on the block, and Priya brings Biscuit the dog. They knock, chat, ask for gigs and come to your parties.' },
    { id: 'sharper', month: 0, title: ['Sharper up', 'close'], pic: 'sharper',
      note: 'Furniture, walls and floors redrawn twice as big, so they stay crisp when you zoom in on a room.' },
    { id: 'creator', month: 0, title: ['More faces', 'and hair'], pic: 'creator',
      note: 'New faces and hairstyles for you first, then for everyone you make in the Creator.' },
    { id: 'walls', month: 0, title: ['New walls', 'and floors'], pic: 'walls',
      note: 'More wallpapers, floors, doors and stairs to build with.' },
    { id: 'mailbox', month: 0, title: ['A mailbox', ''], pic: 'mailbox',
      note: 'Letters, postcards and little packages from neighbors, friends and Keegan show up in a mailbox by the door.' },
    { id: 'valentine', month: 1, title: ['Valentine\'s', 'Day'], pic: 'valentine',
      note: 'Valentine\'s pieces redrawn, ready for Feb 14.' },
    { id: 'garden', month: 1, title: ['Garden to', 'kitchen'], pic: 'garden',
      note: 'What you grow in the yard goes into the meals you cook with Keegan, and a recipe book fills in as you cook.' },
    { id: 'hobbies', month: 1, title: ['Hobbies get', 'better'], pic: 'hobbies',
      note: 'Your paintings and crafts, and Keegan\'s crochet, get better the more you make.' },
    { id: 'cats', month: 1, title: ['Louie and', 'Ralph learn'], pic: 'cats',
      note: 'Louie and Ralph learn new tricks, find new favorite spots and get new toys as you play with them.' },
    { id: 'seasons', month: 2, title: ['Spring and', 'rain outside'], pic: 'seasons',
      note: 'Spring blossoms, summer green and fall leaves outside the windows, and rainy days now and then.' },
    { id: 'out', month: 2, title: ['Going out', 'together'], pic: 'out',
      note: 'Walk down the street with Keegan to a café, the park or the farmers market. Dress up, and it goes in the memory book.' },
    { id: 'homes', month: 2, title: ['A new home', ''], pic: 'homes',
      note: 'Move to a new place or keep a second home, with a moving day.' }
  ];
  var BYID = {}; CARDS.forEach(function (cd) { BYID[cd.id] = cd; });
  // every picture a card draws (the 16 Coming soon props and Biscuit are listed in art.json as props, for these cards only)
  var PICS_USED = ['biscuit-stand', 'three-seat-sofa', 'cork', 'floral', 'stripes', 'door-arched', 'vase-roses', 'painting-hearts', 'bistro-set',
    'louie-play', 'title-street', 'street-sarah', 'mailbox-flag-up', 'envelope-heart', 'postcard', 'package-ribbon', 'recipe-book-open', 'seed-packet',
    'harvest-basket', 'cat-feather-wand', 'cat-tunnel', 'paint-palette', 'yarn-basket', 'moving-box', 'house-key', 'cafe-chalkboard', 'umbrella-open'];

  // ---------- her hearts (part D1): ss.soon = { v: 1, hearts: { id: time }, seen: [ids], sentHash: '' } ----------
  function load() { var s = null; try { s = JSON.parse(SS.store.get('soon') || 'null'); } catch (e) { s = null; } s = s && typeof s === 'object' ? s : {}; return { v: 1, hearts: s.hearts || {}, seen: s.seen || [], sentHash: s.sentHash || '' }; }
  function save(s) { SS.store.set('soon', JSON.stringify(s)); }
  SS.soonSave = load;
  SS.soonHearted = function (id) { return !!load().hearts[id]; };
  SS.soonCount = function () { var h = load().hearts; return CARDS.filter(function (cd) { return h[cd.id]; }).length; };
  SS.soonHasNew = function () { var seen = load().seen; return CARDS.some(function (cd) { return seen.indexOf(cd.id) < 0; }); };
  function heartsHash(h) { return CARDS.filter(function (cd) { return h[cd.id]; }).map(function (cd) { return cd.id; }).join(','); }
  SS.soonToggle = function (G, id) {
    var s = load(); if (!BYID[id]) return;
    if (s.hearts[id]) delete s.hearts[id]; else s.hearts[id] = Date.now();
    save(s);
    if (G && G.menu && G.menu.kind === 'soon') G.menu.pop = { id: id, t: performance.now() };
    if (SS.snd) SS.snd.fx(s.hearts[id] ? 'pop' : 'tap');
    SS.soonSend();
  };

  // ---------- sending them quietly (part D2, D3): her private copy only, same address, only the ids and a time ----------
  var sending = false;
  SS.soonSendOn = function () { return !!(window.SS_PRIVATE && window.SS_PRIVATE.soonSend === true); };
  SS.soonSend = function () {
    if (!SS.soonSendOn() || sending || typeof fetch !== 'function') return false;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return false;   // offline: the next open tries again
    var s = load(), hash = heartsHash(s.hearts); if (hash === s.sentHash) return false;
    sending = true;
    var body = JSON.stringify({ hearts: hash ? hash.split(',') : [], at: new Date().toISOString() });
    try {
      fetch('/hearts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true, credentials: 'omit' }).then(function (r) {
        sending = false; if (!r || !r.ok) return;
        var now = load(); now.sentHash = hash; save(now);
        if (heartsHash(now.hearts) !== hash) SS.soonSend();   // she changed them again while it was on its way
      }, function () { sending = false; });
    } catch (e) { sending = false; }
    return true;
  };

  // ---------- opening and closing ----------
  function monthNow() { var d = SS.now(), mo = d.getMonth(), y = d.getFullYear(); if (y > 2027 || (y === 2027 && mo >= 2)) return 2; if (y === 2027 && mo === 1) return 1; return 0; }
  SS.openSoon = function (G) {
    G.bubble = null; G.toastT = null;
    G.menu = { kind: 'soon', month: monthNow(), scroll: 0, open: null, pop: null, back: G.menu };
    var s = load(); s.seen = CARDS.map(function (cd) { return cd.id; }); save(s);
    if (window.StudioArt && StudioArt.any()) StudioArt.warm(PICS_USED);
  };
  SS.closeSoon = function (G) { var m = G.menu; if (m && m.open) { m.open = null; return; } G.menu = m && m.back && m.back.kind === 'start' ? m.back : null; };
  SS.soonPress = function (G, k) {
    var m = G.menu; if (!m) return;
    if (k === 'b') return SS.closeSoon(G);
    if (k === 'start') { G.menu = null; return; }
    if (m.open) { if (k === 'a') SS.soonToggle(G, m.open); return; }
    if (k === 'left') { m.month = Math.max(0, m.month - 1); m.scroll = 0; }
    if (k === 'right') { m.month = Math.min(2, m.month + 1); m.scroll = 0; }
    if (k === 'up') m.scroll = Math.max(0, m.scroll - 24);
    if (k === 'down') m.scroll = Math.min(m.maxScroll || 0, m.scroll + 24);
  };
  // the cork scrolls by drag when the cards don't fit (part A8)
  SS.soonDrag = function (G, dy) { var m = G.menu; if (!m || m.kind !== 'soon' || m.open) return; m.scroll = Math.max(0, Math.min(m.maxScroll || 0, m.scroll - dy)); };

  // ---------- drawing helpers ----------
  function art(id, view) {
    if (!window.StudioArt || !StudioArt.any()) return null;
    var im = StudioArt.imgOf(id + '.' + view); return im && im.width ? im : null;
  }
  // a picture already in the game, or a piece in code when the pictures are off
  function pic(id, view, x, y, s, codeId) {
    var im = art(id, view);
    if (!im && !(window.StudioArt && StudioArt.any()) && codeId !== false && SS.DEF[codeId || id]) im = SS.thumb(codeId || id);
    if (!im) return null;
    c.imageSmoothingEnabled = false; c.drawImage(im, Math.round(x), Math.round(y), im.width * s, im.height * s); return im;
  }
  function picSize(id, view, s) { var im = art(id, view); return im ? [im.width * s, im.height * s] : null; }
  function heartOutline(x, y, col) { [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [3, 1], [6, 1], [0, 2], [6, 2], [1, 3], [5, 3], [2, 4], [4, 4], [3, 5]].forEach(function (p) { R(x + p[0], y + p[1], 1, 1, col); }); }
  function spark(x, y) { R(x, y - 2, 1, 5, C.spark); R(x - 2, y, 5, 1, C.spark); }
  function pin(x, y) { R(x - 2, y - 2, 5, 5, C.pin); R(x - 1, y - 2, 2, 1, C.pinHi); R(x - 2, y - 1, 1, 1, C.pinHi); R(x + 1, y + 3, 1, 2, 'rgba(60,30,20,.4)'); }
  function tape(x, y, w, col, tilt) { c.save(); c.translate(x, y); c.rotate(tilt || 0); c.fillStyle = col; c.fillRect(-w / 2, -3, w, 6); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-w / 2, -3, w, 1); c.restore(); }
  function ground(x, y, w, h, sky, gnd, line, gh) { R(x, y, w, h, sky); R(x, y + h - gh, w, gh, gnd); if (line) R(x, y + h - gh, w, 1, line); }
  function stub(x, y, w, h, col, hi) { R(x, y, w, h, col); R(x, y, w, 1, hi || 'rgba(255,255,255,.35)'); R(x, y + h - 1, w, 1, 'rgba(0,0,0,.15)'); }

  // ---------- each card's picture (part C), drawn in a w x h photo at (x, y); s: 1 on the board, 2 opened ----------
  var PICS = {
    neighbors: function (x, y, w, h) { // Biscuit (Keegan's pick, try 4) at 2x on blush, three rowhouse doors behind him
      R(x, y, w, h, '#f6e6e9'); R(x, y + h - 12, w, 12, '#e9d3cf'); R(x, y + h - 12, w, 1, '#dcbfba');
      [[6, '#7fa7a0'], [32, '#e46f8b'], [58, '#8e6fb0']].forEach(function (d) { var dx = x + d[0] * w / 88; R(dx, y + 8, 16, h - 20, '#c98276'); R(dx + 5, y + 16, 6, h - 28, d[1]); R(dx + 2, y + 10, 4, 4, '#fbeedd'); R(dx + 10, y + 10, 4, 4, '#fbeedd'); });
      c.fillStyle = 'rgba(40,30,30,.22)'; c.beginPath(); c.ellipse(x + w / 2 + 2, y + h - 6, 22, 3, 0, 0, 7); c.fill();
      var im = art('biscuit-stand', 'side');
      if (im) { c.imageSmoothingEnabled = false; c.drawImage(im, Math.round(x + (w - im.width * 2) / 2 + 2), Math.round(y + h - im.height * 2 - 2), im.width * 2, im.height * 2); }
      else if (SS.dogImg) { var dg = SS.dogImg(0, 0); c.imageSmoothingEnabled = false; c.drawImage(dg, Math.round(x + (w - dg.width * 2) / 2), Math.round(y + h - dg.height * 2 - 2), dg.width * 2, dg.height * 2); }
    },
    sharper: function (x, y, w, h) { // the three-seat sofa at 2x, cropped, with three sparkles
      ground(x, y, w, h, '#eaf1ee', '#dbe7e2', null, 10);
      var sz = picSize('three-seat-sofa', 'front', 2);
      if (sz) pic('three-seat-sofa', 'front', x + (w - sz[0]) / 2, y + h - sz[1] + 6, 2);
      else { var th = SS.DEF['three-seat-sofa'] ? SS.thumb('three-seat-sofa') : null; if (th && !(window.StudioArt && StudioArt.any())) { c.imageSmoothingEnabled = false; c.drawImage(th, Math.round(x + (w - th.width * 2) / 2), Math.round(y + h - th.height * 2 + 4), th.width * 2, th.height * 2); } }
      spark(x + 8, y + 8); spark(x + w - 12, y + 12); spark(x + w - 20, y + h - 22);
    },
    creator: function (x, y, w, h) { // Sarah in the Style mirror, head and shoulders (her own Style picture), four hair chips
      R(x, y, w, h, '#e9eef6'); c.strokeStyle = '#c9a77d'; c.lineWidth = 3; c.beginPath(); c.ellipse(x + w / 2, y + h + 6, w / 2 - 4, h, 0, Math.PI, 0); c.stroke();
      var fig = sarahFig();
      if (fig) { var sc = Math.min(1, (w - 10) / fig.sw); c.imageSmoothingEnabled = false; c.drawImage(fig.cv, fig.sx, fig.sy, fig.sw, fig.sh, Math.round(x + (w - fig.sw * sc) / 2), y + 2, Math.round(fig.sw * sc), Math.round(fig.sh * sc)); }
      else { // in code: her ginger hair and face
        var cx = x + w / 2, cy = y + 6; R(cx - 15, cy, 30, 34, '#c4612f'); R(cx - 11, cy + 8, 22, 22, '#f4d2bd'); R(cx - 6, cy + 16, 3, 3, '#4a3328'); R(cx + 3, cy + 16, 3, 3, '#4a3328'); R(cx - 3, cy + 24, 6, 1, '#c56b74');
        R(cx - 17, cy + 34, 34, h - 40, '#f39bb0');
      }
      for (var i = 0; i < 4; i++) { R(x + 4 + i * 11, y + h - 11, 9, 9, P.tray); R(x + 5 + i * 11, y + h - 10, 7, 7, ['#c4612f', '#8c3f24', '#e2a35e', '#4a3328'][i]); }
    },
    walls: function (x, y, w, h) { // two wallpapers side by side (floral, stripes) over planks, with the arched door
      var half = Math.floor(w / 2), fl = art('floral', 'one'), st = art('stripes', 'one');
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.imageSmoothingEnabled = false;
      if (fl) for (var tx = 0; tx < half; tx += fl.width) for (var ty = 0; ty < h; ty += fl.height) c.drawImage(fl, x + tx, y + ty);
      else { R(x, y, half, h, '#f6e1e4'); for (var k = 0; k < 12; k++) R(x + 3 + (k * 17) % (half - 4), y + 3 + (k * 11) % (h - 14), 2, 2, '#e9a2b4'); }
      if (st) for (var sx = half; sx < w; sx += st.width) for (var sy = 0; sy < h; sy += st.height) c.drawImage(st, x + sx, y + sy);
      else { R(x + half, y, w - half, h, '#fbe7d9'); for (var j = half; j < w; j += 6) R(x + j, y, 2, h, '#f1c9b6'); }
      R(x, y + h - 10, w, 10, '#c79b6d'); for (var p = 0; p < w; p += 9) R(x + p, y + h - 10, 1, 10, '#a97f55');
      c.restore();
      var dr = art('door-arched', 'front');
      if (dr) { c.drawImage(dr, Math.round(x + (w - dr.width) / 2), Math.round(y + h - dr.height - 4)); }
      else { var dx = x + w / 2 - 8; R(dx, y + h - 40, 16, 36, '#b98a5e'); R(dx + 2, y + h - 38, 12, 32, '#d3a676'); R(dx + 4, y + h - 42, 8, 2, '#b98a5e'); }
    },
    mailbox: function (x, y, w, h) { // mailbox-flag-up at 2x, postcard and envelope-heart at 1x, package-ribbon at 2x
      ground(x, y, w, h, '#e8f0f4', '#cfd9c4', '#b9c8ab', 10);
      if (!pic('mailbox-flag-up', 'one', x + 8, y + h - 44, 2)) { stub(x + 12, y + h - 40, 22, 14, '#d24b4b'); R(x + 21, y + h - 26, 4, 20, '#7a5236'); R(x + 34, y + h - 42, 2, 10, '#e46f8b'); }
      if (!pic('envelope-heart', 'one', x + w - 34, y + 3, 1)) { stub(x + w - 34, y + 4, 14, 10, '#fff6ea'); SS.heart(x + w - 30, y + 6, P.rose); }
      if (!pic('postcard', 'one', x + w - 52, y + 6, 1)) stub(x + w - 52, y + 7, 14, 9, '#f3d38a');
      if (!pic('package-ribbon', 'one', x + w - 40, y + h - 34, 2)) { stub(x + w - 38, y + h - 30, 24, 22, '#c98a5a'); R(x + w - 27, y + h - 30, 3, 22, P.rose); }
    },
    valentine: function (x, y, w, h) { // the vase of roses and the hearts painting on blush pink, three hearts
      ground(x, y, w, h, '#fbe4ea', '#f3cdd7', null, 12);
      var v = picSize('vase-roses', 'one', 2), pt = picSize('painting-hearts', 'one', 2);
      if (v) pic('vase-roses', 'one', x + 12, y + h - 12 - v[1] + 4, 2); else pic('vase-roses', 'one', x + 12, y + h - 40, 2);
      if (pt) pic('painting-hearts', 'one', x + w - pt[0] - 6, y + h - 12 - pt[1] + 2, 2); else pic('painting-hearts', 'one', x + w - 40, y + 10, 2);
      SS.heart(x + w / 2 - 3, y + 6, P.rose); SS.heart(x + 10, y + 10, P.roseHi); SS.heart(x + w - 16, y + 8, P.roseHi);
    },
    garden: function (x, y, w, h) { // harvest-basket and recipe-book-open at 2x, seed-packet at 1x
      ground(x, y, w, h, '#eef3e6', '#d9e4c8', '#c3d2ad', 10);
      if (!pic('harvest-basket', 'one', x + 4, y + h - 36, 2)) { stub(x + 6, y + h - 26, 28, 18, '#b98a5e'); R(x + 10, y + h - 30, 6, 6, '#d24b4b'); R(x + 18, y + h - 31, 6, 6, '#6aa361'); }
      if (!pic('recipe-book-open', 'one', x + w - 42, y + h - 28, 2)) stub(x + w - 40, y + h - 24, 34, 16, '#fff6ea');
      if (!pic('seed-packet', 'one', x + w - 36, y + 2, 1)) stub(x + w - 34, y + 4, 10, 12, '#f3d38a');
    },
    hobbies: function (x, y, w, h) { // paint-palette and yarn-basket at 2x, a small sparkle
      ground(x, y, w, h, '#f3ece4', '#e2d3c2', '#d2bea8', 10);
      if (!pic('paint-palette', 'one', x + 6, y + h - 34, 2)) { stub(x + 8, y + h - 26, 26, 16, '#e6c79a'); R(x + 12, y + h - 22, 4, 4, P.rose); R(x + 20, y + h - 22, 4, 4, '#7d93c4'); }
      if (!pic('yarn-basket', 'one', x + w - 40, y + h - 36, 2)) { stub(x + w - 38, y + h - 24, 28, 16, '#b98a5e'); R(x + w - 34, y + h - 30, 8, 8, '#9a7bb4'); }
      spark(x + w / 2 - 6, y + 10);
    },
    cats: function (x, y, w, h) { // cat-tunnel at 2x, Louie playing at 1x, cat-feather-wand at 2x
      ground(x, y, w, h, '#f6eee2', '#e6d6c0', '#d6c2a6', 10);
      if (!pic('cat-tunnel', 'one', x + 4, y + h - 38, 2)) stub(x + 6, y + h - 28, 30, 20, '#7fa7a0');
      if (!pic('louie-play', 'side.f2', x + w / 2 - 12, y + h - 32, 1)) { stub(x + w / 2 - 8, y + h - 22, 16, 10, '#e2a35e'); R(x + w / 2 + 6, y + h - 26, 6, 6, '#e2a35e'); }
      if (!pic('cat-feather-wand', 'one', x + w - 40, y + 2, 2)) { R(x + w - 30, y + 6, 1, 26, '#8e5a37'); R(x + w - 34, y + 4, 8, 6, '#e46f8b'); }
    },
    seasons: function (x, y, w, h) { // a crop of the spring title street (puddles), code rain and a few petals, umbrella-open at 2x
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      var st = art('title-street', 'spring');
      if (st) { c.imageSmoothingEnabled = false; c.fillStyle = '#bcd6e8'; c.fillRect(x, y, w, h); c.drawImage(st, 62, 150, w * 2, h * 2, x, y, w, h); }
      else { R(x, y, w, h, '#bcd6e8'); R(x, y + 8, w, h - 20, '#c98276'); for (var k = 0; k < 4; k++) R(x + 6 + k * 22, y + 16, 10, 12, '#fbeedd'); R(x, y + h - 12, w, 12, '#9aa6ad'); R(x + 20, y + h - 8, 18, 2, '#c8dcea'); }
      for (var r = 0; r < 14; r++) R(x + (r * 37 % w), y + (r * 23 % h), 1, 3, 'rgba(200,220,240,.8)');
      R(x + 10, y + 8, 2, 2, '#f6b9c8'); R(x + 30, y + 20, 2, 2, '#f6b9c8');
      if (!pic('umbrella-open', 'one', x + w - 40, y + h - 36, 2)) { R(x + w - 34, y + h - 34, 26, 8, '#e46f8b'); R(x + w - 22, y + h - 26, 1, 16, '#6b4250'); }
      c.restore();
    },
    out: function (x, y, w, h) { // cafe-chalkboard at 2x and the bistro set on grass
      ground(x, y, w, h, '#e6f0f3', '#bcd2a8', '#a6c08e', 12);
      if (!pic('cafe-chalkboard', 'one', x + 6, y + h - 44, 2)) { stub(x + 8, y + h - 40, 22, 26, '#3b2f2f'); R(x + 10, y + h - 14, 2, 8, '#8e5a37'); R(x + 26, y + h - 14, 2, 8, '#8e5a37'); }
      var b = picSize('bistro-set', 'front', 1);
      if (b) pic('bistro-set', 'front', x + w - b[0] - 4, y + h - 12 - b[1] + 6, 1); else pic('bistro-set', 'front', x + w - 46, y + h - 40, 1);
    },
    homes: function (x, y, w, h) { // Sarah's rowhouse, moving-box and house-key at 2x
      ground(x, y, w, h, '#eef0f6', '#d9dbe6', null, 8);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      if (!pic('street-sarah', 'one', x + 4, y - 4, 1, false)) { R(x + 6, y + 4, 40, h - 12, '#c9a27a'); R(x + 16, y + h - 28, 10, 20, '#fbf3e6'); R(x + 10, y + 10, 10, 10, '#cfe0ea'); R(x + 30, y + 10, 10, 10, '#cfe0ea'); }
      c.restore();
      if (!pic('moving-box', 'one', x + w - 40, y + h - 30, 2)) { stub(x + w - 36, y + h - 26, 24, 20, '#c98a5a'); R(x + w - 36, y + h - 18, 24, 2, '#e8cdb4'); }
      if (!pic('house-key', 'one', x + w - 32, y + 2, 2)) { R(x + w - 26, y + 6, 8, 8, '#e7b75f'); R(x + w - 18, y + 9, 10, 2, '#e7b75f'); }
    }
  };
  // Sarah's own Style picture, head and shoulders (the Creator card)
  function sarahFig() {
    var G = SS.G; if (!G || !G.save || !SS.artPersonStack || !(window.StudioArt && StudioArt.any())) return null;
    var D = SS.mapWear ? SS.mapWear(G, 'sarah') : null; if (!D || !D.outfit) return null;
    var st = SS.artPersonStack('sarah', D.outfit, SS.lookOf(G, 'sarah'), SS.hairColors(G, 'sarah'), 'style', 'front', true); if (!st || !st.cv || st.waiting) return null;
    var cv = st.cv, k = cv.width + 'x' + cv.height, top = TOP[k];
    if (top === undefined) { var d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; top = 0; for (var i = 3; i < d.length; i += 4) if (d[i] > 20) { top = Math.floor((i >> 2) / cv.width); break; } TOP[k] = top; }
    var sw = 66, sh = 56; return { cv: cv, sx: Math.round((cv.width - sw) / 2), sy: Math.max(0, top - 4), sw: sw, sh: sh };
  }
  var TOP = {};

  // a polaroid: the picture on top, two title lines in VT323, a heart at the bottom right (outlined, or filled rose)
  function polaroid(G, cd, x, y, w, h, tilt, m) {
    var hearted = SS.soonHearted(cd.id), pw = w - 8, ph = h - 32;
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(tilt || 0); c.translate(-w / 2, -h / 2);
    R(2, 3, w, h, 'rgba(40,20,10,.35)'); R(0, 0, w, h, C.photo); R(0, h - 1, w, 1, C.edge);
    c.save(); c.beginPath(); c.rect(4, 4, pw, ph); c.clip(); PICS[cd.pic](4, 4, pw, ph); c.restore();
    R(4, 4 + ph, pw, 1, 'rgba(0,0,0,.08)');
    if (cd.peek) { R(4, 4, 49, 9, P.rose); txt('SNEAK PEEK', 6, 6, '#fff', 5); }
    if (cd.here) { R(pw - 44, 6, 46, 10, '#6aa361'); txt('HERE NOW!', pw - 21, 8, '#fff', 5, 'center'); }
    SS.vtFit(cd.title[0], 5, ph + 6, P.ink, 12, w - 20); if (cd.title[1]) SS.vtFit(cd.title[1], 5, ph + 15, P.ink, 12, w - 20);
    var pop = m && m.pop && m.pop.id === cd.id ? Math.max(0, 1 - (performance.now() - m.pop.t) / 260) : 0;
    if (hearted) SS.heart(w - 12 - (pop ? 1 : 0), h - 11 - (pop ? 1 : 0), P.rose, pop > .3 ? 1 : 1); else heartOutline(w - 12, h - 11, P.soft);
    if (pop) { c.globalAlpha = pop; c.strokeStyle = P.roseHi; c.lineWidth = 1; c.beginPath(); c.arc(w - 8.5, h - 8, 6 + (1 - pop) * 6, 0, 7); c.stroke(); c.globalAlpha = 1; }
    c.restore();
  }
  function wrap(s, maxW, size) {
    var words = s.split(' '), rows = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (SS.vtw(t, size) > maxW && cur) { rows.push(cur); cur = w; } else cur = t; });
    if (cur) rows.push(cur); return rows;
  }
  function season() { var mo = SS.now().getMonth(); return mo === 11 || mo < 2 ? 'WINTER' : mo < 5 ? 'SPRING' : mo < 8 ? 'SUMMER' : 'FALL'; }

  // ---------- the board (part A) ----------
  SS.drawSoon = function (G, W, H) {
    c = G.c; var m = G.menu, hit = SS.hit;
    R(0, 0, W, H, 'rgba(34,18,28,.45)');   // the home behind, dimmed
    var fx = 8, fy = 24, fw = W - 16, fh = H - 34;
    hit(G, 0, 0, W, H, function () { SS.closeSoon(G); }, { block: true });   // a tap outside closes (nothing under the board answers)
    SS.frame(fx, fy, fw, fh); hit(G, fx, fy, fw, fh, function () {}, { block: true });
    SS.header(fx, fy, fw, 'COMING SOON', season());
    vt('Heart what you want most', fx + fw / 2, fy + 22, P.soft, 10, 'center');
    var cx = fx + 7, cy = fy + 36, cw = fw - 14, ch = fh - 36 - 24;
    // the cork in a thin wood frame
    var cork = art('cork', 'one');
    if (cork) { c.save(); c.translate(cx, cy); c.fillStyle = c.createPattern(cork, 'repeat'); c.fillRect(0, 0, cw, ch); c.restore(); }
    else { R(cx, cy, cw, ch, '#c99a62'); for (var k = 0; k < 90; k++) R(cx + SS.rnd(k) * cw, cy + SS.rnd(k + 300) * ch, 1, 1, k % 2 ? '#b0814c' : '#dcb27e'); }
    R(cx, cy, cw, 1, C.corkSh); R(cx, cy, 1, ch, C.corkSh); R(cx, cy + ch - 1, cw, 1, 'rgba(255,255,255,.35)');
    c.strokeStyle = C.wood; c.lineWidth = 2; c.strokeRect(cx - 1, cy - 1, cw + 2, ch + 2);
    // a paper tab per month: the open one cream with a rose underline, a small heart on a tab with a hearted card
    var tabW = Math.floor((cw - 20) / 3), hs = load().hearts;
    MONTHS.forEach(function (name, i) {
      var tx = cx + 6 + i * (tabW + 4), on = i === m.month;
      R(tx + 1, cy + 6, tabW, 15, 'rgba(40,20,10,.3)'); R(tx, cy + 5, tabW, 15, on ? C.cream : C.tab);
      if (on) R(tx, cy + 19, tabW, 1, P.rose);
      txt(name.slice(0, 3), tx + tabW / 2, cy + 9, on ? P.ink : P.soft, 7, 'center');
      if (CARDS.some(function (cd) { return cd.month === i && hs[cd.id]; })) SS.heart(tx + tabW - 9, cy + 1, P.rose);
      hit(G, tx, cy + 3, tabW, 19, function () { m.month = i; m.scroll = 0; m.open = null; }, { soonTab: i });
    });
    // that month's cards, two across, each a little tilted, held by a pin or a strip of tape
    var list = CARDS.filter(function (cd) { return cd.month === m.month; });
    var gap = 10, colW = Math.min(96, Math.floor((cw - 14 - gap) / 2)), left = cx + Math.round((cw - colW * 2 - gap) / 2), cardH = 86, step = cardH + 8, top0 = cy + 28;
    var rows = Math.ceil((list.length + 1) / 2), contentH = 28 + rows * step + 4;
    m.maxScroll = Math.max(0, contentH - ch); m.scroll = Math.max(0, Math.min(m.maxScroll, m.scroll || 0));
    var clipTop = cy + 23, tilts = [-0.03, 0.025, 0.02, -0.025, -0.02, 0.03];
    c.save(); c.beginPath(); c.rect(cx, clipTop, cw, cy + ch - clipTop); c.clip();
    list.forEach(function (cd, i) {
      var x = left + (i % 2) * (colW + gap), y = top0 + Math.floor(i / 2) * step - m.scroll;
      polaroid(G, cd, x, y, colW, cardH, tilts[i % tilts.length], m);
      if (i % 2) tape(x + colW / 2, y + 1, 18, C.tapeB, 0.1); else pin(x + colW / 2, y + 2);
      var vis = Math.max(y, clipTop), vb = Math.min(y + cardH, cy + ch);
      if (vb - vis > 6) {
        hit(G, x, vis, colW, vb - vis, function () { m.open = cd.id; }, { soonCard: cd.id });
        if (y + cardH - 18 >= clipTop && y + cardH <= cy + ch + 2) hit(G, x + colW - 20, y + cardH - 18, 20, 18, function () { SS.soonToggle(G, cd.id); }, { soonHeart: cd.id });
      }
    });
    // the sticky note in the next free spot
    var n = list.length, nx = left + (n % 2) * (colW + gap) + 6, ny = top0 + Math.floor(n / 2) * step + 6 - m.scroll, nw = colW - 12, nh = 70;
    c.save(); c.translate(nx + nw / 2, ny + nh / 2); c.rotate(0.04); c.translate(-nw / 2, -nh / 2);
    R(2, 3, nw, nh, 'rgba(40,20,10,.3)'); R(0, 0, nw, nh, C.note); R(0, 0, nw, 8, C.noteTop);
    var noteLines = m.month === 2 ? 'All by the end of March! Tap a card to read about it. Tap the heart to tell Keegan.' : 'More on the way! Tap a card to read about it. Tap the heart to tell Keegan you want it soonest.';
    var nl = wrap(noteLines, nw - 8, 10), nsz = 10; while (nl.length * SS.lh(9) > nh - 12 && nsz > 8) { nsz--; nl = wrap(noteLines, nw - 8, nsz); }
    nl.forEach(function (s, k) { vt(s, 4, 10 + k * SS.lh(nsz - 1), C.noteInk, nsz); });
    c.restore(); pin(nx + nw / 2, ny + 3);
    c.restore();
    // a scroll bar when the cork scrolls
    if (m.maxScroll > 0) { var bh = Math.max(16, Math.round((ch - 30) * ch / contentH)), by = clipTop + 2 + Math.round((ch - 30 - bh) * m.scroll / m.maxScroll); R(cx + cw - 4, by, 2, bh, 'rgba(80,50,30,.45)'); }
    G.soonCork = { x: cx, y: clipTop, w: cw, h: cy + ch - clipTop };
    // the bottom line: CLOSE, and the heart count
    var y2 = fy + fh - 18;
    R(fx + 6, y2 - 3, fw - 12, 1, P.trayEdge);
    R(fx + 8, y2, 12, 12, P.sage[1]); R(fx + 8, y2 + 11, 12, 1, P.sage[2]); SS.backArrow(fx + 8, y2, '#fff'); txt('CLOSE', fx + 24, y2 + 3, P.soft, 6);
    hit(G, fx + 4, y2 - 2, 62, 16, function () { SS.closeSoon(G); }, { back: true });
    var cnt = SS.soonCount() + ' OF ' + CARDS.length, cntW = SS.tw(cnt, 6);
    SS.heart(fx + fw - 8 - cntW - 11, y2 + 2, P.rose); txt(cnt, fx + fw - 8, y2 + 3, P.soft, 6, 'right');
    if (m.open) drawOpen(G, W, H, m);
  };
  // ---------- an opened card (part B): twice the size, the month, the title, the note, I WANT THIS / WANTED ----------
  function drawOpen(G, W, H, m) {
    var cd = BYID[m.open]; if (!cd) { m.open = null; return; }
    var hit = SS.hit, hearted = SS.soonHearted(cd.id);
    R(0, 0, W, H, 'rgba(34,18,28,.55)');
    hit(G, 0, 0, W, H, function () { m.open = null; }, { block: true });   // tap outside closes
    var bw = Math.min(W - 40, 192), pw = bw - 8, ph = Math.round(pw * 54 / 88), size = 12, maxW = bw - 12;
    var lines = wrap(cd.note, maxW, size); while (lines.length > 5 && size > 9) { size--; lines = wrap(cd.note, maxW, size); }
    var lh = SS.lh(size - 1), title = (cd.title[0] + ' ' + cd.title[1]).trim().toUpperCase();
    var bh = 4 + ph + 8 + SS.lh(10) + 12 + lines.length * lh + 8 + 24 + 6, bx = Math.round((W - bw) / 2), by = Math.max(30, Math.round((H - bh) / 2) - 10), tilt = -0.015;
    hit(G, bx, by, bw, bh, function () {}, { block: true });
    c.save(); c.translate(bx + bw / 2, by + bh / 2); c.rotate(tilt); c.translate(-bw / 2, -bh / 2);
    R(2, 3, bw, bh, 'rgba(40,20,10,.35)'); R(0, 0, bw, bh, C.photo); R(0, bh - 1, bw, 1, C.edge);
    c.save(); c.beginPath(); c.rect(4, 4, pw, ph); c.clip(); c.translate(4, 4); c.scale(2, 2); PICS[cd.pic](0, 0, pw / 2, ph / 2); c.restore();
    if (cd.peek) { R(4, 4, 49, 9, P.rose); txt('SNEAK PEEK', 6, 6, '#fff', 5); }
    var ty = 4 + ph + 6;
    vt(MONTHS[cd.month], 6, ty, P.soft, 10); ty += SS.lh(10);
    txt(title, 6, ty, P.ink, 6, 'left', bw - 12); ty += 12;
    lines.forEach(function (s, k) { vt(s, 6, ty + k * lh, P.ink, size); });
    var btnY = bh - 30;
    R(6, btnY, bw - 12, 22, P.rose); R(6, btnY, bw - 12, 1, P.roseHi); R(6, btnY + 21, bw - 12, 1, P.roseSh);
    if (hearted) SS.heart(14, btnY + 8, '#fff'); else heartOutline(14, btnY + 8, '#fff');
    txt(hearted ? 'WANTED' : 'I WANT THIS', 26, btnY + 8, '#fff', 7);
    c.restore();
    pin(bx + bw / 2, by + 2);
    hit(G, bx + 6, by + btnY - 2, bw - 12, 26, function () { SS.soonToggle(G, cd.id); }, { soonWant: cd.id });
    var hy = Math.min(H - 16, by + bh + 10);
    R(W / 2 - 60, hy, 120, 12, 'rgba(34,18,28,.8)'); txt('TAP OUTSIDE TO CLOSE', W / 2, hy + 3, '#fbeedd', 5, 'center');
  }
  SS.soonCards = function () { return CARDS.slice(); };
})();
