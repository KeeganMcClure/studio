// The Coming soon board (spec 016; mockups/coming-soon-v4; Dev prompt Dec 11, coming soon). A COMING SOON row in the Start menu,
// after MEMORY BOOK in every mode, opens a corkboard: a paper tab per month (January to March), that month's cards two across as
// tilted polaroids held by a pin or tape, a yellow sticky note in the next free spot, CLOSE and the heart count. A card's heart
// toggles with a small pop; a tap anywhere else on a card opens it big over the dimmed board with its note and I WANT THIS
// (WANTED once hearted). The cork scrolls by drag when the cards don't fit.
//
// Saved under ss.soon, shared by every mode and kept in backups: { v: 1, hearts: { <cardId>: <time> }, seen: [<cardIds>],
// sentHash: '' }. A card she hasn't seen lights a rose dot on the row and the menu button; opening the board clears it.
// Her hearts are sent quietly (part D) only when the private file switches it on (SS_PRIVATE.soonSend): one same-origin
// POST /hearts with { hearts: [<cardIds>], at: <ISO time> } and nothing else, when they change and on the next open if a send
// didn't land. It never waits, never shows an error and never blocks play. The receiver is dist-private/_worker.js (build.js).
//
// The cards are one data list (spec 016 part C). The Developer adds, moves and removes cards only from a Designer prompt.
// Each card's picture is a data field: a function drawing it from pictures already in the game, or simple code.
(function () {
  var P = SS.P, A = window.StudioArt, c;
  var PAL = { photo: '#f7efe3', cream: '#fbf3e6', pin: '#d9506a', pinHi: '#f6a3b3', tapeA: 'rgba(240,196,140,.85)', tapeB: 'rgba(160,205,196,.85)', cork: '#c99a62', corkSh: '#9c7244', note: '#fff0a8', noteTop: '#f7e27e', noteInk: '#6b5230', wood: '#8a5a36' };
  function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function img(key) { return A && A.imgOf ? A.imgOf(key) : null; }
  // a picture at s times its size (crisp), bottom-left at its place; nothing while it decodes
  function pic(key, x, y, s, flip) { var im = img(key); if (!im) return; c.imageSmoothingEnabled = false; if (flip) { c.save(); c.translate(Math.round(x) + im.width * s, Math.round(y)); c.scale(-1, 1); c.drawImage(im, 0, 0, im.width * s, im.height * s); c.restore(); } else c.drawImage(im, Math.round(x), Math.round(y), im.width * s, im.height * s); }
  function heartOutline(x, y, col) { [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [3, 1], [6, 1], [0, 2], [6, 2], [1, 3], [5, 3], [2, 4], [4, 4], [3, 5]].forEach(function (p) { R(x + p[0], y + p[1], 1, 1, col); }); }
  function spark(x, y, col) { R(x, y - 2, 1, 5, col || '#ffd56b'); R(x - 2, y, 5, 1, col || '#ffd56b'); }
  function clip(x, y, w, h, fn) { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); fn(); c.restore(); }

  // ---------- the cards' pictures (part C), in a w x h photo area ----------
  var PICS = {
    neighbors: function (x, y, w, h, t) {   // Biscuit (PixelLab, studio PR 557) at 2x on blush, three rowhouse doors behind him
      R(x, y, w, h, '#f6e6e9'); R(x, y + h - 12, w, 12, '#e9d3cf'); R(x, y + h - 12, w, 1, '#dcbfba');
      [[6, '#7fa7a0'], [30, '#e46f8b'], [54, '#8e6fb0']].forEach(function (d) { R(x + d[0], y + 10, 16, 22, '#c98276'); R(x + d[0] + 5, y + 18, 6, 14, d[1]); R(x + d[0] + 2, y + 12, 4, 4, '#fbeedd'); R(x + d[0] + 10, y + 12, 4, 4, '#fbeedd'); });
      c.fillStyle = 'rgba(40,30,30,.22)'; c.beginPath(); c.ellipse(x + w / 2 + 2, y + h - 6, 22, 3, 0, 0, 7); c.fill();
      if (img('biscuit-stand.side')) clip(x, y, w, h, function () { pic('biscuit-stand.side', x + (w - 58) / 2 + 2, y + h - 51, 2); });
      else neighborsStandIn(x, y, w, h, t);
    },
    sharper: function (x, y, w, h) {   // the three-seat sofa at 2x, cropped, with three sparkles
      R(x, y, w, h, '#eaf1ee'); R(x, y + h - 10, w, 10, '#dbe7e2');
      clip(x, y, w, h, function () { pic('three-seat-sofa.front', x + (w - 84) / 2, y + h - 70, 2); });
      spark(x + 8, y + 8); spark(x + w - 12, y + 12); spark(x + w - 20, y + h - 22);
    },
    creator: function (x, y, w, h) {   // Sarah in the Style mirror, head and shoulders, with four hair color chips
      R(x, y, w, h, '#e8eef6');
      var mx = x + w / 2, mw = Math.min(w - 20, 50), G = SS.G, fig = G && G.save ? SS.figure(G, 'sarah', 0, 0) : null;
      clip(x, y, w, h, function () {
        // the mirror: a wood oval, its glass, and her in it from the shoulders up
        c.fillStyle = '#b88a5c'; c.beginPath(); c.ellipse(mx, y + h / 2 + 4, mw / 2 + 3, h / 2 + 2, 0, 0, 7); c.fill();
        c.fillStyle = '#dfeaf2'; c.beginPath(); c.ellipse(mx, y + h / 2 + 4, mw / 2, h / 2 - 1, 0, 0, 7); c.fill();
        if (!fig) return;
        c.save(); c.beginPath(); c.ellipse(mx, y + h / 2 + 4, mw / 2, h / 2 - 1, 0, 0, 7); c.clip();
        // the head and shoulders: the top of the figure (pictures: 88 x 168; code: 52 x 124)
        var big = fig.width >= 80, sw = big ? 76 : 46, sx = (fig.width - sw) / 2, sy = big ? 2 : 6, k = (h + 4) / sw;   // her head sits at the top of both, so a fixed square from the top, centered, is head and shoulders
        c.imageSmoothingEnabled = false; c.drawImage(fig, sx, sy, sw, sw, mx - sw * k / 2, y + 2, sw * k, sw * k);
        c.restore();
      });
      ['#c4612f', '#8c3f24', '#e2a35e', '#4a3328'].forEach(function (col, i) { R(x + 4 + i * 11, y + h - 11, 9, 9, P.card); R(x + 5 + i * 11, y + h - 10, 7, 7, col); });
    },
    walls: function (x, y, w, h) {   // two wallpapers side by side over planks, with the arched door
      var half = Math.floor(w / 2), fl = img('floral.one'), st = img('stripes.one');
      clip(x, y, w, h, function () {
        c.imageSmoothingEnabled = false;
        if (fl) c.drawImage(fl, 0, 0, 44, 46, x, y, half, h); else R(x, y, half, h, '#f3d9d9');
        if (st) c.drawImage(st, 0, 0, 44, 46, x + half, y, w - half, h); else R(x + half, y, w - half, h, '#e9dcc6');
        R(x, y + h - 10, w, 10, '#c79b6d'); for (var k = 0; k < w; k += 9) R(x + k, y + h - 10, 1, 10, '#a97f55');
      });
      var d = img('door-arched.front'); if (d) pic('door-arched.front', x + (w - d.width) / 2, y + h - d.height - 4, 1);
    },
    mailbox: function (x, y, w, h) {
      R(x, y, w, h, '#e8f0f4'); R(x, y + h - 10, w, 10, '#cfd9c4'); R(x, y + h - 10, w, 1, '#b9c8ab');
      pic('mailbox-flag-up.one', x + 8, y + h - 44, 2); pic('envelope-heart.one', x + 52, y + 3, 1); pic('postcard.one', x + 34, y + 6, 1); pic('package-ribbon.one', x + 46, y + h - 34, 2);
    },
    valentine: function (x, y, w, h) {   // the vase of roses and the hearts painting on blush pink, three hearts
      R(x, y, w, h, '#fbe4ea'); R(x, y + h - 12, w, 12, '#f3cdd7');
      var v = img('vase-roses.one'), p = img('painting-hearts.one');
      if (v) pic('vase-roses.one', x + 12, y + h - 12 - v.height * 2 + 4, 2);
      if (p) pic('painting-hearts.one', x + w - 34, y + h - 12 - p.height * 2 + 2, 2);
      SS.heart(x + w / 2 - 3, y + 6, P.rose); SS.heart(x + 10, y + 10, P.roseHi); SS.heart(x + w - 16, y + 8, P.roseHi);
    },
    garden: function (x, y, w, h) {
      R(x, y, w, h, '#eef3e6'); R(x, y + h - 10, w, 10, '#d9e4c8'); R(x, y + h - 10, w, 1, '#c3d2ad');
      pic('harvest-basket.one', x + 4, y + h - 36, 2); pic('recipe-book-open.one', x + 40, y + h - 28, 2); pic('seed-packet.one', x + 46, y + 2, 1);
    },
    hobbies: function (x, y, w, h) {
      R(x, y, w, h, '#f3ece4'); R(x, y + h - 10, w, 10, '#e2d3c2'); R(x, y + h - 10, w, 1, '#d2bea8');
      pic('paint-palette.one', x + 6, y + h - 34, 2); pic('yarn-basket.one', x + 42, y + h - 36, 2); spark(x + 36, y + 10);
    },
    cats: function (x, y, w, h) {
      R(x, y, w, h, '#f6eee2'); R(x, y + h - 10, w, 10, '#e6d6c0'); R(x, y + h - 10, w, 1, '#d6c2a6');
      pic('cat-tunnel.one', x + 4, y + h - 38, 2); pic('louie-play.side.f2', x + 30, y + h - 32, 1); pic('cat-feather-wand.one', x + 42, y + 2, 2);
    },
    seasons: function (x, y, w, h) {   // a crop of the spring title street, code rain and a few petals, the umbrella
      clip(x, y, w, h, function () {
        var sp = img('title-street.spring'); R(x, y, w, h, '#cfe0e8');
        if (sp) { c.imageSmoothingEnabled = false; c.drawImage(sp, 62, 150, w * 2, h * 2, x, y, w, h); }
        for (var k = 0; k < 14; k++) R(x + (k * 37 % w), y + (k * 23 % h), 1, 3, 'rgba(200,220,240,.8)');
        R(x + 10, y + 8, 2, 2, '#f6b9c8'); R(x + 30, y + 20, 2, 2, '#f6b9c8');
        pic('umbrella-open.one', x + w - 40, y + h - 36, 2);
      });
    },
    out: function (x, y, w, h) {
      R(x, y, w, h, '#e6f0f3'); R(x, y + h - 12, w, 12, '#bcd2a8'); R(x, y + h - 12, w, 1, '#a6c08e');
      pic('cafe-chalkboard.one', x + 6, y + h - 44, 2); pic('bistro-set.front', x + 40, y + h - 38, 1);
    },
    homes: function (x, y, w, h) {   // Sarah's rowhouse, the moving box and the house key
      R(x, y, w, h, '#eef0f6'); R(x, y + h - 8, w, 8, '#d9dbe6');
      clip(x, y, w, h, function () { pic('street-sarah.one', x + 4, y - 4, 1); });
      pic('moving-box.one', x + 42, y + h - 30, 2); pic('house-key.one', x + 50, y + 2, 2);
    }
  };
  // the neighbors card's stand-in while Biscuit's picture isn't in (coming-soon-v2): a sheet with a question mark
  function neighborsStandIn(x, y, w, h) {
    var sx = x + w / 2 - 14, sy = y + h - 40;
    R(sx, sy, 28, 32, '#fff'); R(sx, sy + 31, 28, 1, '#d8c9bf'); R(sx + 4, sy + 6, 20, 2, '#e0d2c8');
    SS.txt('?', x + w / 2, sy + 12, P.soft, 8, 'center');
  }

  // ---------- the cards (spec 016 part C): one data list ----------
  var MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH'];
  var CARDS = SS.SOON_CARDS = [
    { id: 'neighbors', m: 0, title: ['The neighbors', 'move in'], note: 'Dot, Marco and Jules, Theo and Priya move in on the block, and Priya brings Biscuit the dog. They knock, chat, ask for gigs and come to your parties.', pic: PICS.neighbors, peek: 'SNEAK PEEK' },
    { id: 'sharper', m: 0, title: ['Sharper up', 'close'], note: 'Furniture, walls and floors redrawn twice as big, so they stay crisp when you zoom in on a room.', pic: PICS.sharper },
    { id: 'creator', m: 0, title: ['More faces', 'and hair'], note: 'New faces and hairstyles for you first, then for everyone you make in the Creator.', pic: PICS.creator },
    { id: 'walls', m: 0, title: ['New walls', 'and floors'], note: 'More wallpapers, floors, doors and stairs to build with.', pic: PICS.walls },
    { id: 'mailbox', m: 0, title: ['A mailbox', ''], note: 'Letters, postcards and little packages from neighbors, friends and Keegan show up in a mailbox by the door.', pic: PICS.mailbox },
    { id: 'valentine', m: 1, title: ['Valentine\'s', 'Day'], note: 'Valentine\'s pieces redrawn, ready for Feb 14.', pic: PICS.valentine },
    { id: 'garden', m: 1, title: ['Garden to', 'kitchen'], note: 'What you grow in the yard goes into the meals you cook with Keegan, and a recipe book fills in as you cook.', pic: PICS.garden },
    { id: 'hobbies', m: 1, title: ['Hobbies get', 'better'], note: 'Your paintings and crafts, and Keegan\'s crochet, get better the more you make.', pic: PICS.hobbies },
    { id: 'cats', m: 1, title: ['Louie and', 'Ralph learn'], note: 'Louie and Ralph learn new tricks, find new favorite spots and get new toys as you play with them.', pic: PICS.cats },
    { id: 'seasons', m: 2, title: ['Spring and', 'rain outside'], note: 'Spring blossoms, summer green and fall leaves outside the windows, and rainy days now and then.', pic: PICS.seasons },
    { id: 'out', m: 2, title: ['Going out', 'together'], note: 'Walk down the street with Keegan to a café, the park or the farmers market. Dress up, and it goes in the memory book.', pic: PICS.out },
    { id: 'homes', m: 2, title: ['A new home', ''], note: 'Move to a new place or keep a second home, with a moving day.', pic: PICS.homes }
  ];
  var PICTURES = ['biscuit-stand', 'three-seat-sofa', 'floral', 'stripes', 'door-arched', 'mailbox-flag-up', 'envelope-heart', 'postcard', 'package-ribbon', 'vase-roses', 'painting-hearts', 'harvest-basket', 'recipe-book-open', 'seed-packet', 'paint-palette', 'yarn-basket', 'cat-tunnel', 'louie-play', 'cat-feather-wand', 'title-street', 'umbrella-open', 'cafe-chalkboard', 'bistro-set', 'street-sarah', 'moving-box', 'house-key', 'cork'];

  // ---------- the save (part D1) ----------
  var S = null;
  function load() {
    if (S) return S;
    try { S = JSON.parse(SS.store.get('soon') || 'null'); } catch (e) { S = null; }
    if (!S || typeof S !== 'object') S = {};
    S.v = 1; S.hearts = S.hearts && typeof S.hearts === 'object' ? S.hearts : {}; S.seen = Array.isArray(S.seen) ? S.seen : []; S.sentHash = S.sentHash || '';
    return S;
  }
  function save() { SS.store.set('soon', JSON.stringify(load()), true); }
  SS.soonState = load;
  SS.forgetSoon = function () { S = null; };   // read again from what's stored (an imported save, the checks)
  SS.soonHasNew = function () { var s = load(); return CARDS.some(function (cd) { return s.seen.indexOf(cd.id) < 0; }); };
  SS.soonHearted = function (id) { return !!load().hearts[id]; };
  SS.soonCount = function () { var s = load(); return CARDS.filter(function (cd) { return s.hearts[cd.id]; }).length; };
  SS.soonToggle = function (G, id) {
    var s = load(); if (s.hearts[id]) delete s.hearts[id]; else s.hearts[id] = Date.now();
    if (G && G.menu && G.menu.kind === 'soon') G.menu.pop = { id: id, t: performance.now() };
    save(); SS.soonSend();
  };

  // ---------- sending the hearts (part D2, D3): only from her private copy ----------
  function heartIds() { var s = load(); return CARDS.map(function (cd) { return cd.id; }).filter(function (id) { return s.hearts[id]; }); }
  SS.soonSendOn = function () { var pv = window.SS_PRIVATE; return !!(pv && pv.soonSend === true); };
  var sending = false;
  SS.soonSend = function () {
    if (!SS.soonSendOn() || sending || typeof fetch !== 'function') return;
    var ids = heartIds(), hash = ids.join(',') || '-', s = load();
    if (hash === s.sentHash) return;
    sending = true;
    try {
      fetch('/hearts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ hearts: ids, at: new Date().toISOString() }), keepalive: true })
        .then(function (r) { sending = false; if (r && r.ok) { load().sentHash = hash; save(); if (heartIds().join(',') !== ids.join(',')) SS.soonSend(); } }, function () { sending = false; });
    } catch (e) { sending = false; }
  };

  // ---------- the board ----------
  SS.openSoon = function (G) {
    var s = load(), mo = SS.now().getMonth();
    G.bubble = null; G.toastT = null;
    G.menu = { kind: 'soon', month: mo === 1 ? 1 : mo === 2 || (mo >= 3 && mo <= 10) ? 2 : 0, cur: 0, scroll: 0, open: null, back: G.menu && G.menu.kind === 'start' ? G.menu : null };
    CARDS.forEach(function (cd) { if (s.seen.indexOf(cd.id) < 0) s.seen.push(cd.id); }); save();   // opening the board clears the dot
    if (A && A.warm) A.warm(PICTURES);
  };
  SS.closeSoon = function (G) { var m = G.menu; if (m && m.open) { m.open = null; return; } G.menu = m && m.back ? m.back : null; };
  function monthCards(k) { return CARDS.filter(function (cd) { return cd.m === k; }); }

  function tape(x, y, w, col, tilt) { c.save(); c.translate(x, y); c.rotate(tilt || 0); c.fillStyle = col; c.fillRect(-w / 2, -3, w, 6); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-w / 2, -3, w, 1); c.restore(); }
  function pin(x, y) { R(x - 2, y - 2, 5, 5, PAL.pin); R(x - 1, y - 2, 2, 1, PAL.pinHi); R(x - 2, y - 1, 1, 1, PAL.pinHi); R(x + 1, y + 3, 1, 2, 'rgba(60,30,20,.4)'); }
  // a polaroid: its picture, the two-line title and the heart (small), or the picture at twice the size (big)
  function polaroid(G, card, x, y, w, h, tilt, big, t) {
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(tilt || 0); c.translate(-w / 2, -h / 2);
    R(2, 3, w, h, 'rgba(40,20,10,.35)'); R(0, 0, w, h, PAL.photo); R(0, h - 1, w, 1, P.trayEdge);
    var pw = w - 8, ph = big ? 104 : 52;
    if (big) { c.save(); c.translate(4, 4); c.scale(2, 2); card.pic(0, 0, pw / 2, ph / 2, t); c.restore(); } else card.pic(4, 4, pw, ph, t);
    R(4, 4 + ph, pw, 1, 'rgba(0,0,0,.08)');
    if (card.peek) { R(4, 4, 49, 9, P.rose); SS.txt(card.peek, 6, 6, '#fff', 5, 'left', 45); }
    if (!big) {
      SS.vt(card.title[0], 5, ph + 6, P.ink, 12); SS.vt(card.title[1], 5, ph + 15, P.ink, 12);
      var pop = G.menu.pop && G.menu.pop.id === card.id ? performance.now() - G.menu.pop.t : 1e9, s2 = pop < 260 ? 2 : 1;
      if (SS.soonHearted(card.id)) SS.heart(w - 12 - (s2 - 1) * 3, h - 11 - (s2 - 1) * 3, P.rose, s2); else heartOutline(w - 12, h - 11, P.soft);
    }
    c.restore();
  }

  SS.drawSoon = function (G, W, H) {
    c = G.c; var m = G.menu, t = G.t, s = load();
    R(0, 0, W, H, 'rgba(34,18,28,.62)');
    G.hits.push({ x: 0, y: 0, w: W, h: H, fn: function () { SS.closeSoon(G); } });   // a tap outside closes
    var fx = 10, fy = 26, fw = W - 20, fh = H - fy - 8;
    SS.frame(fx, fy, fw, fh);
    G.hits.push({ x: fx, y: fy, w: fw, h: fh, fn: function () {}, block: true });
    SS.heart(fx + 8, fy + 8, P.rose); SS.txt('COMING SOON', fx + 19, fy + 8, P.ink, 8);
    SS.txt('WINTER', fx + fw - 8, fy + 9, P.soft, 6, 'right');
    R(fx + 6, fy + 20, fw - 12, 1, P.trayEdge);
    SS.vt('Heart what you want most', fx + fw / 2, fy + 23, P.soft, 10, 'center');
    // the cork in a thin wood frame
    var cx = fx + 7, cy = fy + SS.lh(36), cw = fw - 14, ch = fh - (cy - fy) - 24;
    var cork = img('cork.one');
    if (cork) { var pat = c.createPattern(cork, 'repeat'); c.save(); c.translate(cx, cy); c.fillStyle = pat; c.fillRect(0, 0, cw, ch); c.restore(); } else R(cx, cy, cw, ch, PAL.cork);
    R(cx, cy, cw, 1, PAL.corkSh); R(cx, cy, 1, ch, PAL.corkSh); R(cx, cy + ch - 1, cw, 1, 'rgba(255,255,255,.35)');
    c.strokeStyle = PAL.wood; c.lineWidth = 2; c.strokeRect(cx - 1, cy - 1, cw + 2, ch + 2); c.lineWidth = 1;
    // the month tabs
    var tabW = Math.floor((cw - 20) / 3);
    MONTHS.forEach(function (name, k) {
      var tx = cx + 6 + k * (tabW + 4), on = k === m.month;
      R(tx + 1, cy + 6, tabW, 15, 'rgba(40,20,10,.3)'); R(tx, cy + 5, tabW, 15, on ? PAL.cream : '#e7d6bf');
      if (on) R(tx, cy + 19, tabW, 1, P.rose);
      SS.txt(name.slice(0, 3), tx + tabW / 2, cy + 9, on ? P.ink : P.soft, 7, 'center');
      if (monthCards(k).some(function (cd) { return s.hearts[cd.id]; })) SS.heart(tx + tabW - 9, cy + 1, P.rose);
      G.hits.push({ x: tx, y: cy + 2, w: tabW, h: 20, fn: function () { m.month = k; m.cur = 0; m.scroll = 0; }, soonTab: k });
    });
    // the cards, two across, scrolled by drag when they don't fit
    var list = monthCards(m.month), colW = Math.min(86, Math.floor((cw - 23) / 2)), gapX = 9, left = cx + Math.round((cw - colW * 2 - gapX) / 2), cardH = 84;
    var top = cy + 28, viewH = ch - 28, rows = Math.ceil((list.length + 1) / 2), need = rows * (cardH + 10) + 6;
    m.maxScroll = Math.max(0, need - viewH); m.scroll = Math.max(0, Math.min(m.scroll || 0, m.maxScroll));
    c.save(); c.beginPath(); c.rect(cx, top - 4, cw, viewH + 2); c.clip();
    var tilts = [-0.03, 0.025, 0.02, -0.025, -0.02, 0.03];
    list.forEach(function (cd, i) {
      var col = i % 2, row = Math.floor(i / 2), x = left + col * (colW + gapX), y = top + 2 + row * (cardH + 10) - m.scroll;
      polaroid(G, cd, x, y, colW, cardH, tilts[i % tilts.length], false, t);
      if (i % 2) tape(x + colW / 2, y + 1, 18, PAL.tapeB, 0.1); else pin(x + colW / 2, y + 2);
      if (m.cur === i && m.keys) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(x - 2, y - 2, colW + 4, cardH + 4); c.lineWidth = 1; }
      var vy0 = Math.max(y, top - 4), vy1 = Math.min(y + cardH, top + viewH - 2);
      if (vy1 > vy0) {
        G.hits.push({ x: x, y: vy0, w: colW, h: vy1 - vy0, fn: function () { m.cur = i; m.open = cd.id; }, soonCard: cd.id });
        if (y + cardH - 16 >= vy0 && y + cardH <= vy1 + 2) G.hits.push({ x: x + colW - 20, y: y + cardH - 18, w: 20, h: 18, fn: function () { m.cur = i; SS.soonToggle(G, cd.id); }, soonHeart: cd.id });
      }
    });
    // the sticky note in the next free spot
    var slot = list.length, nx = left + (slot % 2) * (colW + gapX) + 4, ny = top + 10 + Math.floor(slot / 2) * (cardH + 10) - m.scroll, nw = colW - 10, nh = 66;
    var lines = m.month === 2 ? ['All by the end', 'of March!', 'Tap a card to', 'read about it.', 'Tap the heart to', 'tell Keegan.'] : ['More on the way!', 'Tap a card to', 'read about it.', 'Tap the heart to', 'tell Keegan you', 'want it soonest.'];
    c.save(); c.translate(nx + nw / 2, ny + nh / 2); c.rotate(0.04); c.translate(-nw / 2, -nh / 2);
    R(2, 3, nw, nh, 'rgba(40,20,10,.3)'); R(0, 0, nw, nh, PAL.note); R(0, 0, nw, 8, PAL.noteTop);
    lines.forEach(function (l, k) { SS.vtFit(l, 5, 10 + k * 9, PAL.noteInk, 10, nw - 8); });
    c.restore(); pin(nx + nw / 2, ny + 3);
    c.restore();
    if (m.maxScroll > 0) { var bh = Math.max(16, viewH * viewH / need), by = top + (viewH - bh) * (m.scroll / m.maxScroll); R(cx + cw - 4, top, 2, viewH - 2, 'rgba(60,30,20,.25)'); R(cx + cw - 4, by, 2, bh, P.rose); }
    // the bottom line: CLOSE and the heart count
    var fyb = fy + fh - 20;
    R(fx + 6, fyb, fw - 12, 1, P.trayEdge);
    R(fx + 8, fyb + 5, 9, 9, P.sage[1]); R(fx + 11, fyb + 7, 1, 5, '#fff'); R(fx + 10, fyb + 8, 1, 3, '#fff'); R(fx + 12, fyb + 8, 1, 3, '#fff');
    SS.txt('CLOSE', fx + 21, fyb + 6, P.soft, 6);
    G.hits.push({ x: fx + 4, y: fyb + 1, w: 56, h: 18, fn: function () { m.open = null; SS.closeSoon(G); }, soonClose: true });
    var cnt = SS.soonCount() + ' OF ' + CARDS.length; SS.txt(cnt, fx + fw - 8, fyb + 6, P.soft, 6, 'right'); SS.heart(fx + fw - 19 - SS.tw(cnt, 6), fyb + 6, P.rose);
    if (m.open) drawOpen(G, W, H, m, t);
  };

  // an opened card (part B): the card grows to the middle over the dimmed board
  function drawOpen(G, W, H, m, t) {
    var card = CARDS.filter(function (cd) { return cd.id === m.open; })[0]; if (!card) { m.open = null; return; }
    R(0, 0, W, H, 'rgba(34,18,28,.55)');
    G.hits.push({ x: 0, y: 0, w: W, h: H, fn: function () { m.open = null; } });   // tap outside closes it
    var bw = Math.min(W - 30, 186), mw = bw - 12, note = SS.wrap(card.note, mw).slice(0, 5), lh = SS.lh(11);
    var bh = 4 + 104 + 8 + SS.lh(10) + SS.lh(10) + note.length * lh + 8 + 22 + 8, bx = Math.round((W - bw) / 2), by = Math.max(30, Math.round((H - bh) / 2) - 10);
    polaroid(G, card, bx, by, bw, bh, 0, true, t);
    pin(bx + bw / 2, by + 2);
    var y = by + 4 + 104 + 6;
    SS.vt(MONTHS[card.m], bx + 6, y, P.soft, 10); y += SS.lh(10);
    SS.txt((card.title[0] + ' ' + card.title[1]).trim().toUpperCase(), bx + 6, y, P.ink, 6, 'left', bw - 12); y += SS.lh(10) + 1;
    note.forEach(function (l) { SS.vt(l, bx + 6, y, P.ink, 12); y += lh; });
    G.hits.push({ x: bx, y: by, w: bw, h: bh, fn: function () {}, block: true });
    var on = SS.soonHearted(card.id), btY = by + bh - 30, pop = m.pop && m.pop.id === card.id && performance.now() - m.pop.t < 260;
    R(bx + 6, btY, bw - 12, 22, P.rose); R(bx + 6, btY + 21, bw - 12, 1, P.roseSh); R(bx + 6, btY, bw - 12, 1, P.roseHi);
    if (on) SS.heart(bx + 14 - (pop ? 3 : 0), btY + 8 - (pop ? 3 : 0), '#fff', pop ? 2 : 1); else heartOutline(bx + 14, btY + 8, '#fff');
    SS.txt(on ? 'WANTED' : 'I WANT THIS', bx + 26, btY + 8, '#fff', 7);
    G.hits.push({ x: bx + 6, y: btY, w: bw - 12, h: 22, fn: function () { SS.soonToggle(G, card.id); }, soonWant: card.id });
    var ty = Math.min(H - 14, by + bh + 8);
    R(W / 2 - 58, ty, 116, 12, 'rgba(34,18,28,.8)'); SS.txt('TAP OUTSIDE TO CLOSE', W / 2, ty + 3, '#fbeedd', 5, 'center');
  }

  // drag to scroll the cork (game.js)
  SS.soonDrag = function (G, d, p) { var m = G.menu; if (!m || m.kind !== 'soon' || m.open) return; m.scroll = Math.max(0, Math.min(m.maxScroll || 0, (d.s0 || 0) - (p.y - d.y0))); };
  // the buttons (the checks' random presses; no handheld since spec 014, but the keys still work): left and right change month,
  // up and down move between cards, A opens a card (and hearts it when open), B closes
  SS.soonPress = function (G, k) {
    var m = G.menu, n = monthCards(m.month).length; m.keys = true;
    if (m.open) { if (k === 'a') SS.soonToggle(G, m.open); if (k === 'b' || k === 'start') m.open = null; return; }
    if (k === 'left') { m.month = (m.month + 2) % 3; m.cur = 0; m.scroll = 0; }
    if (k === 'right') { m.month = (m.month + 1) % 3; m.cur = 0; m.scroll = 0; }
    if (k === 'up') m.cur = (m.cur + n - 1) % n; if (k === 'down') m.cur = (m.cur + 1) % n;
    if (k === 'up' || k === 'down') m.scroll = Math.max(0, Math.floor(m.cur / 2) * 94 - 40);
    if (k === 'a') m.open = monthCards(m.month)[m.cur].id;
    if (k === 'b') SS.closeSoon(G); else if (k === 'start') G.menu = null;
  };
  // the Start menu's pushpin
  SS.ICONS.soon = function (x, y, k, k2) { var R = SS.R; R(x + 3, y, 7, 2, k); R(x + 4, y + 2, 5, 4, k); R(x + 5, y + 3, 3, 2, k2); R(x + 2, y + 6, 9, 2, k); R(x + 6, y + 8, 1, 4, k); };
})();
