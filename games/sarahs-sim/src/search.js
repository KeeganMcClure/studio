// Sarah's Sim search (spec 014, part E; mockups/search-v2.png): a rose magnifier button at the far right of the tray's label line
// on the Home catalog, the yard catalog and the Style list. Tapping it dims the room and drops a card under the top bar with a real
// text box (the phone's own keyboard); matches show in the card as she types, up to 8 at a time. The keyboard's search key, or a tap
// outside the card, puts every match in the tray across its tabs under a pink "LAMP" · 7 FOUND chip; × clears it, and so does a tab.
// The search lives on the tray (G.tray.search) or the Style screen (G.menu.search) and is never saved.
(function () {
  var P = SS.P;

  // ---------- matching (part E4): every word she types must start a word of the piece's name, tab, use, holiday or Ours ----------
  function words(s) { return String(s || '').toLowerCase().replace(/'/g, '').split(/[^a-z0-9]+/).filter(Boolean); }
  SS.searchWords = words;
  SS.searchMatch = function (hay, q) {
    var hw = words(hay), qw = words(q);
    return qw.length > 0 && qw.every(function (w) { return hw.some(function (h) { return h.indexOf(w) === 0; }); });
  };
  // what each tab answers to, besides its own name ("chair" finds Seating)
  var TAB_WORDS = {
    seating: 'seating seat chair sofa couch armchair stool bench', tables: 'tables table desk', beds: 'beds bed',
    storage: 'storage shelf shelves cabinet cupboard dresser wardrobe', lights: 'lights light', plants: 'plants plant',
    rugs: 'rugs rug carpet', wall: 'wall art picture', decor: 'decor decoration', holiday: 'holiday holidays', ours: 'ours our',
    ybeds: 'yard beds bed garden', ypaths: 'paths path ground', yfences: 'fences fence gate', ydecor: 'yard decor decoration',
    ystruct: 'structures shed', yseeds: 'seeds seed', ypots: 'pots pot planter'
  };
  var USE_WORDS = { tv: 'tv television', litter: 'litter box', meal: 'meal food', bowl: 'bowl food', tub: 'tub bath bathtub' };
  function holidayWords(k) { var h = SS.HOLIDAYS && SS.HOLIDAYS[k]; return k ? k + ' ' + (h ? h.name : '') : ''; }
  function catalogHay(it) {
    if (it.ground) return (it.name || '') + ' ground path paint';
    var d = it.def;
    return [d.name, d.tab, TAB_WORDS[d.tab] || '', d.use || '', USE_WORDS[d.use] || '', d.plant || '', holidayWords(d.holiday),
      d.tab === 'ours' || d.real ? 'ours our' : ''].join(' ');
  }
  SS.catalogHay = catalogHay;
  var STYLE_WORDS = {
    hair: 'hair hairstyle', tops: 'tops top shirt', bottoms: 'bottoms bottom pants', dresses: 'dresses dress', shoes: 'shoes shoe',
    extras: 'extras extra accessories', ours: 'ours our', holiday: 'holiday holidays'
  };
  function styleHay(it) {
    if (it.hair) return it.name + ' ' + it.hair + ' hair hairstyle';
    if (it.shade !== undefined) return it.name + ' hair color colour';
    var d = it.piece;
    return [d.name, d.tab, STYLE_WORDS[d.tab] || '', d.kind || '', d.slot || '', holidayWords(d.holiday), d.ours ? 'ours our' : ''].join(' ');
  }
  SS.styleHay = styleHay;

  // ---------- the lists (part E5): Home and the yard search their own catalog, Style whoever she's dressing ----------
  SS.catalogSearch = function (G, q) {
    var out = [], seen = {};
    SS.catalogTabs(G).forEach(function (tab) {
      if (tab === 'recent' || tab === 'stored') return;
      G.catalogList(tab).items.forEach(function (it) {
        var k = it.ground ? 'g:' + it.ground : it.id;
        if (seen[k] || !SS.searchMatch(catalogHay(it), q)) return;
        seen[k] = 1; out.push(it);
      });
    });
    return out;
  };
  SS.styleSearch = function (G, who, q) {
    var out = [], seen = {};
    SS.STYLE_TABS.forEach(function (tab) {
      SS.styleCards(G, who, tab).forEach(function (it) {
        var k = it.piece ? 'p:' + it.piece.id : it.hair ? 'h:' + it.hair : 's:' + it.shade;
        if (seen[k] || !SS.searchMatch(styleHay(it), q)) return;
        seen[k] = 1; out.push(it);
      });
    });
    return out;
  };

  // ---------- whose search: the Style screen's, or the Home and yard catalog tray's ----------
  function holder(G) {
    if (G.screen !== 'home') return null;
    if (G.menu) return G.menu.kind === 'style' && !G.menu.edit && !G.menu.list && !G.menu.favs && !G.menu.shot ? G.menu : null;
    return G.trayState && G.trayState() === 'catalog' ? G.tray : null;
  }
  SS.searchHolder = holder;
  function results(G, h, q) { return h === G.menu ? SS.styleSearch(G, h.who, q) : SS.catalogSearch(G, q); }
  SS.searchResults = function (G) { var h = holder(G), s = h && h.search; return s && s.q ? results(G, h, s.q) : null; };
  // the search showing in the tray (typing done, words in): the tray lists these in place of a tab
  SS.searchShown = function (G, h) { var s = h && h.search; return s && !s.typing && s.q ? s : null; };

  // ---------- the text box: one real <input> over the card's field, so the phone's keyboard comes up ----------
  var box = null, boxFor = null, blurT = 0;
  function input() {
    if (box) return box;
    box = document.createElement('input');
    box.type = 'search'; box.setAttribute('enterkeyhint', 'search'); box.setAttribute('autocomplete', 'off'); box.setAttribute('autocapitalize', 'off');
    box.setAttribute('autocorrect', 'off'); box.spellcheck = false; box.setAttribute('aria-label', 'Search'); box.id = 'ssSearch';
    // 16 px type or bigger, or the iPhone zooms the page when the box takes focus
    box.style.cssText = 'position:fixed;display:none;z-index:20;margin:0;padding:0 2px;border:0;outline:0;background:transparent;color:#3b2430;' +
      'font:16px "VT323",monospace;-webkit-appearance:none;appearance:none;border-radius:0;caret-color:#e46f8b';
    box.addEventListener('input', function () { var s = boxFor && boxFor.search; if (s) { s.q = box.value; s.page = 0; } });
    box.addEventListener('keydown', function (e) { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); box.blur(); } if (e.key === 'Escape') box.blur(); });
    box.addEventListener('focus', function () { clearTimeout(blurT); });
    // the keyboard's search key, or the keyboard put away: show every match in the tray (a result tapped meanwhile still lands)
    box.addEventListener('blur', function () { var h = boxFor; clearTimeout(blurT); blurT = setTimeout(function () { if (h && h.search && h.search.typing && document.activeElement !== box) finish(h); }, 250); });
    document.body.appendChild(box);
    return box;
  }
  function finish(h) {
    var s = h.search; if (!s) return;
    if (!String(s.q || '').trim()) h.search = null; else { s.typing = false; s.page = 0; if (h.page !== undefined) h.page = 0; }
    if (box && document.activeElement === box) box.blur();
  }
  SS.searchFinish = function (G) { var h = holder(G); if (h && h.search) finish(h); };
  function clear(h) { h.search = null; if (h.page !== undefined) h.page = 0; if (box && document.activeElement === box) box.blur(); }
  SS.searchClear = function (G) { var h = holder(G); if (h) clear(h); };
  SS.searchOpen = function (G) {
    var h = holder(G); if (!h) return;
    var q = h.search ? h.search.q : '';
    h.search = { q: q, typing: true, page: 0 };
    var b = input(); b.value = q; boxFor = h; place(G);
    try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); }   // inside the tap, so the phone shows its keyboard
  };
  SS.searchType = function (G, q) { var h = holder(G); if (h && h.search) { h.search.q = q; h.search.page = 0; if (box) box.value = q; } };   // for the checks

  // the card's place, in canvas pixels
  function cardRect(G, W) { return { x: 2, y: 24, w: W - 4, h: 90 }; }
  SS.searchCardRect = function (G) { return cardRect(G, 240); };
  function place(G) {
    var h = holder(G), b = box;
    if (!b) return;
    var on = h && h.search && h.search.typing && h === boxFor;
    if (!on) { if (b.style.display !== 'none') { b.style.display = 'none'; if (document.activeElement === b) b.blur(); } return; }
    var cv = G.c.canvas, r = cv.getBoundingClientRect(), W = 240, k = r.width / W, cr = cardRect(G, W);
    var fx = cr.x + 14, fy = cr.y + 3, fw = cr.w - 32, fh = 13;
    b.style.left = (r.left + fx * k) + 'px'; b.style.top = (r.top + fy * k) + 'px'; b.style.width = (fw * k) + 'px'; b.style.height = (fh * k) + 'px';
    b.style.fontSize = Math.max(16, Math.round(fh * k * .95)) + 'px'; b.style.lineHeight = (fh * k) + 'px';
    if (b.style.display !== 'block') b.style.display = 'block';
  }
  // every frame: the box follows the card, and goes when the search does (part E6: leaving the tray clears it)
  SS.searchSync = function (G) {
    if (G.tray && G.tray.search && (G.screen !== 'home' || G.menu || G.trayState() !== 'catalog')) G.tray.search = null;
    var T = G.tray;
    if (T && T.search) { var tabs = SS.catalogTabs(G).join(); if (T.searchIn && T.searchIn !== tabs) T.search = null; else T.searchIn = tabs; }   // into the yard or back in: a new catalog
    if (T && !T.search) T.searchIn = null;
    if (box) place(G);
  };

  // ---------- drawing ----------
  function magnifier(x, y, col) { var R = SS.R; R(x + 1, y, 3, 1, col); R(x, y + 1, 1, 3, col); R(x + 4, y + 1, 1, 3, col); R(x + 1, y + 4, 3, 1, col); R(x + 4, y + 4, 1, 1, col); R(x + 5, y + 5, 1, 1, col); R(x + 6, y + 6, 1, 1, col); }
  SS.magnifier = magnifier;
  function cross(x, y, col) { var R = SS.R; for (var i = 0; i < 5; i++) { R(x + i, y + i, 1, 1, col); R(x + 4 - i, y + i, 1, 1, col); } }
  // the rose search button (part E1), at the far right of the label line
  SS.searchButton = function (G, x, y) {
    var R = SS.R, h = holder(G), on = h && h.search;
    R(x, y, 22, 13, P.rose); R(x, y + 12, 22, 1, P.roseSh); if (on) R(x, y, 22, 1, P.roseHi);
    magnifier(x + 8, y + 3, '#fff');
    return SS.hit(G, x - 1, y - 1, 25, 15, function () { SS.searchOpen(G); }, { tip: 'search' });   // a little past its drawing (Dec 10 Job 5)
  };
  // the pink chip in the label's place: "LAMP" · 7 FOUND, with × to clear it (part E3)
  SS.searchChip = function (G, x, y, w, s, n) {
    var R = SS.R, txt = SS.txt, h = holder(G);
    R(x, y, w, 11, '#fde3ea'); R(x, y + 10, w, 1, '#f3b6c4');
    magnifier(x + 3, y + 2, P.rose);
    var q = String(s.q).trim().toUpperCase(), label = '"' + q + '" · ' + n + ' FOUND';
    if (SS.tw(label, 6) > w - 26) label = '"' + q + '" · ' + n;   // a long word keeps itself and drops FOUND first
    while (SS.tw(label, 6) > w - 26 && q.length > 1) { q = q.slice(0, -1); label = '"' + q + '…" · ' + n; }
    txt(label, x + 12, y + 3, P.ink, 6);
    R(x + w - 11, y + 1, 9, 9, P.rose); cross(x + w - 9, y + 3, '#fff');
    SS.hit(G, x + 12, y, w - 24, 11, function () { SS.searchOpen(G); });   // the words: type again
    return SS.hit(G, x + w - 13, y - 1, 13, 13, function () { if (h) clear(h); }, { tip: 'search-clear' });
  };
  // the card while she types (part E2): drawn over the dimmed room, under the top bar, above the keyboard
  SS.drawSearchCard = function (G, W, H) {
    var h = holder(G), s = h && h.search;
    if (!s || !s.typing) return;
    var R = SS.R, txt = SS.txt, c = G.c, cr = cardRect(G, W), style = h === G.menu;
    R(0, 0, W, H, 'rgba(34,23,31,.45)');
    SS.hit(G, 0, 0, W, H, function () { finish(h); }, { block: true, tip: 'search-outside' });   // a tap outside the card: done typing
    R(cr.x, cr.y, cr.w, cr.h, '#fff6ea'); R(cr.x, cr.y + cr.h - 1, cr.w, 1, P.trayEdge);
    c.strokeStyle = P.rose; c.lineWidth = 1; c.strokeRect(cr.x + .5, cr.y + .5, cr.w - 1, cr.h - 1);
    SS.hit(G, cr.x, cr.y, cr.w, cr.h, function () {}, { block: true, tip: 'search-card' });
    // the field: the real text box sits on it
    var fx = cr.x + 3, fy = cr.y + 3, fw = cr.w - 6;
    R(fx, fy, fw, 13, '#fff'); c.strokeStyle = '#f3b6c4'; c.strokeRect(fx + .5, fy + .5, fw - 1, 12);
    magnifier(fx + 3, fy + 3, P.rose);
    if (!s.q && (!box || box.style.display === 'none')) txt('TYPE TO SEARCH', fx + 13, fy + 4, P.soft, 6);
    SS.hit(G, fx, fy, fw - 14, 13, function () { var b = input(); try { b.focus({ preventScroll: true }); } catch (e) { b.focus(); } });
    R(fx + fw - 12, fy + 2, 10, 9, P.trayEdge); cross(fx + fw - 10, fy + 4, P.ink);
    SS.hit(G, fx + fw - 14, fy - 2, 16, 17, function () { clear(h); }, { tip: 'search-cancel' });
    // the matches, 8 at a time
    var list = s.q ? results(G, h, s.q) : [], per = 8, pages = Math.max(1, Math.ceil(list.length / per));
    if (s.page >= pages) s.page = pages - 1;
    var where = style ? 'STYLE' : SS.catalogTabs(G)[0] && SS.YARD_TABS && SS.YARD_TABS.indexOf(SS.catalogTabs(G)[0]) >= 0 ? 'YARD' : 'HOME';
    txt(where + (s.q ? ' · ' + list.length + ' FOUND' : ''), fx + 2, cr.y + 19, P.soft, 5);
    if (pages > 1) {
      txt('‹', cr.x + cr.w - 46, cr.y + 17, s.page > 0 ? P.ink : P.trayEdge, 7); txt((s.page + 1) + '/' + pages, cr.x + cr.w - 26, cr.y + 18, P.soft, 6, 'center'); txt('›', cr.x + cr.w - 12, cr.y + 17, s.page < pages - 1 ? P.ink : P.trayEdge, 7);
      SS.hit(G, cr.x + cr.w - 52, cr.y + 15, 18, 12, function () { if (s.page > 0) s.page--; }); SS.hit(G, cr.x + cr.w - 18, cr.y + 15, 18, 12, function () { if (s.page < pages - 1) s.page++; });
    }
    if (s.q && !list.length) SS.vt('Nothing matches. Try another word.', fx + 4, cr.y + 34, P.soft, 12);
    list.slice(s.page * per, s.page * per + per).forEach(function (it, j) {
      var sx = cr.x + 3 + (j % 4) * 58, sy = cr.y + 28 + Math.floor(j / 4) * 30, n0 = G.hits.length;
      if (style) SS.drawStyleCard(G, it, sx, sy, -1); else SS.drawCatalogCard(G, it, sx, sy, 55, false);
      // a result is taken like a tray card; then the keyboard goes and the tray shows every match
      for (var k = n0; k < G.hits.length; k++) (function (e) { var fn = e.fn; e.fn = function () { var r = fn.apply(this, arguments); if (h.search) finish(h); return r; }; })(G.hits[k]);
    });
  };
})();
