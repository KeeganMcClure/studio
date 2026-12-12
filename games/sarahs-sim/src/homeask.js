// The Home Screen card (January safety, Job 1, Dec 11). On an iPhone, a page opened in Safari and the same page opened from
// a Home Screen icon keep separate saves (WebKit bug 181849), and Safari on its own wipes a site's saves after 7 days without
// a visit. So on an iPhone or iPad in Safari (not from the icon), before the first-open gift, a card asks her to add the game
// to her Home Screen and open it from there:
//   ADD ME TO YOUR HOME SCREEN, the three steps with a small Share icon, and PLAY HERE ANYWAY (it sets a session flag and
//   goes on to the gift).
// In Safari with a save already here (she played here before), the card shows once a day before the title, its second line
// says the two games are kept apart, and its button reads KEEP PLAYING HERE.
// From the icon (navigator.standalone === true) it never shows; nor on other devices, nor in the checks (?test, or
// window.SS_CHECK_NOHOME, set by tools/check.js except in the card's own check).
(function () {
  var P = SS.P, R = SS.R;
  SS.homeAskKind = function () {
    var nav = window.navigator || {}, ua = nav.userAgent || '';
    var apple = /iPhone|iPad/.test(ua) || (/Macintosh/.test(ua) && (nav.maxTouchPoints || 0) > 1);
    if (!apple || nav.standalone === true || window.SS_CHECK_NOHOME || /[?&]test\b/.test(location.search)) return null;
    if (!SS.giftOpened()) { try { if (sessionStorage.getItem('ss.homeAsk')) return null; } catch (e) {} return 'first'; }
    if (!SS.hasAnySave()) return null;
    return SS.store.get('homeAskDay') === SS.now().toDateString() ? null : 'again';
  };
  SS.homeAskDone = function (kind) {
    if (kind === 'first') { try { sessionStorage.setItem('ss.homeAsk', '1'); } catch (e) {} }
    else SS.store.set('homeAskDay', SS.now().toDateString(), true);
  };
  // Safari's Share icon: a square tray with an arrow up out of it
  function share(x, y, col) { R(x, y + 4, 1, 7, col); R(x + 8, y + 4, 1, 7, col); R(x, y + 10, 9, 1, col); R(x, y + 4, 2, 1, col); R(x + 7, y + 4, 2, 1, col); R(x + 4, y, 1, 8, col); R(x + 3, y + 1, 3, 1, col); R(x + 2, y + 2, 1, 1, col); R(x + 6, y + 2, 1, 1, col); }
  SS.drawHomeAsk = function (G, W, H, kind, pick) {
    R(0, 0, W, H, 'rgba(34,18,28,.62)');
    var again = kind === 'again', x = 10, w = W - 20, mw = w - 20, lh = SS.lh(11);
    var intro = SS.wrap(again ? 'Your game here and on the icon are kept apart. Make a backup in the menu to move it.' : 'So your game is always saved, open it from an icon:', mw);
    var steps = ['1. Tap Share (the square with the arrow)', '2. Tap Add to Home Screen', '3. Open Sarah\'s Sim from the new icon'].map(function (s, i) { return SS.wrap(s, mw - (i ? 0 : 14)); });
    var n = intro.length + steps.reduce(function (a, s) { return a + s.length; }, 0);
    var h = 24 + n * lh + 8 + 6 + 26, y = Math.max(8, Math.round((H - h) / 2));
    SS.frame(x, y, w, h);
    SS.heart(x + 8, y + 7, P.rose); SS.txt('ADD ME TO YOUR HOME SCREEN', x + 19, y + 7, P.ink, 7, 'left', w - 27);
    R(x + 6, y + 19, w - 12, 1, P.trayEdge);
    var ty = y + 24;
    intro.forEach(function (l) { SS.vt(l, x + 10, ty, P.ink, 12); ty += lh; });
    ty += 4;
    steps.forEach(function (ls, i) { ls.forEach(function (l, j) { SS.vt(l, x + 10, ty, P.ink, 12); if (!i && j === ls.length - 1) share(x + 13 + SS.vtw(l, 12), ty + 1, P.rose); ty += lh; }); });
    // one button, smaller and in soft ink
    var label = again ? 'KEEP PLAYING HERE' : 'PLAY HERE ANYWAY', bw = Math.min(w - 40, SS.tw(label, 6) + 24), bx = Math.round(W / 2 - bw / 2), by = y + h - 22;
    R(bx, by, bw, 14, P.cell); R(bx, by + 13, bw, 1, P.trayEdge); SS.txt(label, W / 2, by + 4, P.soft, 6, 'center', bw - 4);
    SS.hit(G, 0, 0, W, H, function () {}, { block: true });
    SS.hit(G, bx, by - 2, bw, 18, pick);
  };
})();
