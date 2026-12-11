// Sarah's Sim: the game. Screens (spec 001, part A): the first-open gift (once only), the title in winter, and the home.
// The home screen (part B) shows the home in the diagonal view with the top bar, the view controls and the tray; decorating
// (parts C and D) and, in Life mode, playing as Sarah on the real clock (spec 006, parts A and B).
// Controls (bible, Controls and screen; spec 014): touch only, with no handheld. Pinch zooms, two fingers (or one on empty floor)
// slide; drag a card into the room to place it; every screen closes by tap. The keyboard still works for testing on a computer
// (arrows, Z, X, Enter, Backspace): the arrows move a held piece a tile at a time, Z places, X cancels, Backspace turns it,
// Enter opens the menu. No L or R.
(function () {
  var W0 = 240, I = SS.I, FH = SS.FH;
  var cv = document.getElementById('cv'), c = cv.getContext('2d');
  var world = document.createElement('canvas'); world.width = SS.WORLD[0]; world.height = SS.WORLD[1];
  var wc = world.getContext('2d');
  // Sharp at zoom (spec 015): settled at 2x or 3x (not while a pinch moves or the zoom eases to its step, not in the room camera,
  // whose photo is cut from the 1x world), the room is drawn at the zoom's own resolution into this view-sized canvas
  // (scene.js); otherwise the 1x world, scaled with crisp pixels as before. ?zoomart=off keeps the old way at every zoom
  var zoomView = document.createElement('canvas'), zvc = zoomView.getContext('2d');
  function zoomArt() { var z = G.cam.zoom; return SS.ZOOMART_ON && !G.zoomTo && !(G.pinchAt && performance.now() - G.pinchAt < 250) && !G.camera && (z === 2 || z === 3) ? z : 0; }
  var G = SS.G = { c: c, W0: W0, H: 320, screen: 'title', hits: [], t: 0, mode: null, save: null, W: null, floor: 0, walls: 'cut',
    cam: StudioIso.camera({ zoom: 1 }), tray: { open: true, tab: 'seating', page: 0, cur: 0 }, sel: null, paint: null, hold: null, menu: null, confirm: null,
    toastT: null, bubble: null, undo: [], focus: null, build: { on: false, tool: 'room', paper: 'cream', drag: null, wall: null }, away: null, titleCur: null, look: SS.look(new Date(), 'sandbox'), viewBottom: 200, agents: [] };
  window.SSG = G;   // for the checks

  // ---------- sizing: 240 px wide and as tall as the screen allows, crisp pixels ----------
  // Sarah's Sim lifts the studio's 320 px cap (Keegan, Nov 26: the shell-space question): on a tall phone the room view grows to
  // fill the screen between the title bar and the controls, with the tray kept at the bottom, instead of dark bands
  var screenEl = document.getElementById('screen'), MAX_H = 560;
  // Sharp pixels (spec 014, part B): every game pixel is a whole number of phone pixels, the largest that fits the width (5 on
  // her iPhone 15 Pro Max, 3 on an iPhone SE), centered with plain side edges; if that would leave more than about 10% of the
  // width empty, the game fills the width instead, as before. The height still fills the screen (up to MAX_H). Taps read the
  // canvas's real size and place, so they land where she taps
  SS.fitScale = function (boxW, dpr) {
    var n = Math.floor(boxW * dpr / W0 + 1e-6), w = n * W0 / dpr;
    return n >= 1 && (boxW - w) / boxW <= .1 ? w : boxW;
  };
  // Sharp words (spec 014, part F; Dec 10 Job 10): one switch. On, the screen canvas is the phone's real size (the game's size
  // times K, the whole number of phone pixels per game pixel) and every frame draws through setTransform(K), so words come out
  // at the phone's full sharpness while pictures, furniture and people still land on whole game pixels, in the same order as
  // before (a word stays under whatever covers it). Off, the canvas is game size and CSS scales it up, as before.
  // ?sharp=1 or ?sharp=0 in the address tries it either way (kept on this phone until changed).
  var SHARP_ON = false;   // the switch (Claude default: off until it's solid on her phone; spec 014 part F, 4)
  SS.sharp = function () {
    if (window.SS_SHARP !== undefined) return !!window.SS_SHARP;   // the checks
    var q = /[?&]sharp=([01])/.exec(location.search || ''); try { if (q) localStorage.setItem('ss-sharp', q[1]); var v = localStorage.getItem('ss-sharp'); if (v === '1' || v === '0') return v === '1'; } catch (e) {}
    return SHARP_ON;
  };
  G.K = 1;
  function fit() {
    var f = StudioMove.fit(screenEl, cv, MAX_H); if (!f) return;
    var dpr = window.devicePixelRatio || 1, cw = SS.fitScale(f.boxW, dpr), k = cw / W0;
    var h = Math.max(130, Math.min(MAX_H, Math.floor(f.boxH / k + 1e-6)));   // as tall as fits at this scale (StudioMove's floor of 130)
    var K = SS.sharp() ? Math.max(1, Math.round(cw * dpr / W0)) : 1;
    if (cv.width !== W0 * K || cv.height !== h * K) { cv.width = W0 * K; cv.height = h * K; }
    G.H = h; G.K = K; SS.setRoomy(G.H);
    var px = function (v) { return Math.round(v * dpr) / dpr; };   // edges on whole phone pixels
    cv.style.width = px(cw) + 'px'; cv.style.height = px(G.H * k) + 'px';
    cv.style.left = px(Math.max(0, (f.boxW - cw) / 2)) + 'px';
    cv.style.top = px(Math.max(0, (f.boxH - G.H * k) / 2)) + 'px';
    c.imageSmoothingEnabled = false;
  }
  window.addEventListener('resize', fit);
  // with sharp words on, a picture or block drawn at a part of a game pixel snaps to the whole game pixel, as it did on the game
  // size canvas, so pictures stay whole game pixels (spec 014 part F, 2). Only on the screen canvas; words are left alone.
  (function () {
    var DI = c.drawImage, FR = c.fillRect;
    function snap(v, K) { return Math.round(v / K) * K; }
    // a picture drawn at a scale that isn't whole game pixels, or from part of a picture pixel (a thumbnail on a card, a pinch
    // mid-way, the room under a camera between pixels) is first drawn at game
    // size on a scratch canvas, then blown up K times, so it looks exactly as it did on the game-size canvas
    var SCR = document.createElement('canvas'), sc = SCR.getContext('2d');
    c.drawImage = function (im) {
      var K = G.K, n = arguments.length; if (K === 1 || (n !== 3 && n !== 5 && n !== 9)) return DI.apply(this, arguments);
      var T = this.getTransform(); if (T.b || T.c || !T.a || !T.d) return DI.apply(this, arguments);
      var a = arguments, iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
      var sx = n === 9 ? a[1] : 0, sy = n === 9 ? a[2] : 0, sw = n === 9 ? a[3] : iw, sh = n === 9 ? a[4] : ih;
      var dx = n === 9 ? a[5] : a[1], dy = n === 9 ? a[6] : a[2], dw = n === 9 ? a[7] : n === 5 ? a[3] : iw, dh = n === 9 ? a[8] : n === 5 ? a[4] : ih;
      if (!sw || !sh || !dw || !dh) return;
      var X0 = snap(T.a * dx + T.e, K), Y0 = snap(T.d * dy + T.f, K), X1 = snap(T.a * (dx + dw) + T.e, K), Y1 = snap(T.d * (dy + dh) + T.f, K);
      if (X0 === X1 || Y0 === Y1) return;
      var ux = (X0 - T.e) / T.a, uy = (Y0 - T.f) / T.d, uw = (X1 - X0) / T.a, uh = (Y1 - Y0) / T.d;
      var kx = Math.abs(X1 - X0) / K / Math.abs(sw), ky = Math.abs(Y1 - Y0) / K / Math.abs(sh);   // game pixels per picture pixel
      if (Math.abs(kx - Math.round(kx)) < 1e-6 && Math.abs(ky - Math.round(ky)) < 1e-6 && kx >= 1 && ky >= 1 && sx === Math.round(sx) && sy === Math.round(sy)) return DI.call(this, im, sx, sy, sw, sh, ux, uy, uw, uh);
      var gw = Math.abs(X1 - X0) / K, gh = Math.abs(Y1 - Y0) / K;
      if (SCR.width < gw || SCR.height < gh) { SCR.width = Math.max(SCR.width, gw); SCR.height = Math.max(SCR.height, gh); }
      sc.setTransform(1, 0, 0, 1, 0, 0); sc.globalAlpha = 1; sc.globalCompositeOperation = 'source-over'; sc.imageSmoothingEnabled = this.imageSmoothingEnabled; sc.imageSmoothingQuality = this.imageSmoothingQuality;
      sc.clearRect(0, 0, gw, gh); DI.call(sc, im, sx, sy, sw, sh, 0, 0, gw, gh);
      return DI.call(this, SCR, 0, 0, gw, gh, ux, uy, uw, uh);
    };
    c.fillRect = function (x, y, w, h) {
      var K = G.K; if (K === 1) return FR.call(this, x, y, w, h);
      var T = this.getTransform(); if (T.b || T.c || !T.a || !T.d) return FR.call(this, x, y, w, h);
      var X0 = snap(T.a * x + T.e, K), X1 = snap(T.a * (x + w) + T.e, K), Y0 = snap(T.d * y + T.f, K), Y1 = snap(T.d * (y + h) + T.f, K);
      if (X0 === X1 && Math.abs(T.a * w) >= K / 2) X1 = X0 + (w * T.a > 0 ? K : -K);   // a thin line keeps one game pixel
      if (Y0 === Y1 && Math.abs(T.d * h) >= K / 2) Y1 = Y0 + (h * T.d > 0 ? K : -K);
      if (X0 === X1 || Y0 === Y1) return;
      return FR.call(this, (X0 - T.e) / T.a, (Y0 - T.f) / T.d, (X1 - X0) / T.a, (Y1 - Y0) / T.d);
    };
  })();
  // the screen read back at game size, one sample from the middle of each game pixel (for the checks, with or without sharp words)
  SS.screenPx = function (x, y, w, h) {
    var K = G.K; if (K === 1) return c.getImageData(x, y, w, h);
    var big = c.getImageData(x * K, y * K, w * K, h * K).data, out = new ImageData(w, h), d = out.data, o = Math.floor(K / 2);
    for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) { var s0 = ((j * K + o) * w * K + i * K + o) * 4, t0 = (j * w + i) * 4; d[t0] = big[s0]; d[t0 + 1] = big[s0 + 1]; d[t0 + 2] = big[s0 + 2]; d[t0 + 3] = big[s0 + 3]; }
    return out;
  };
  // and whenever the screen's own box changes size (bug round J, Dec 8): on a notched iPhone the safe area can settle after the
  // first fit, with no resize event, which left the bottom of the game (the tray, the HOME bar, a card's buttons) under the edge
  var lastBox = '';
  if (window.ResizeObserver) new ResizeObserver(function () { var r = screenEl.getBoundingClientRect(), k = Math.round(r.width) + 'x' + Math.round(r.height); if (k !== lastBox) { lastBox = k; fit(); } }).observe(screenEl);

  // ---------- toasts and helpers ----------
  // toasts take turns (first-20-minutes Job 4): one that comes while another shows waits in a short line, unless the one
  // showing is a plain note that has had a second and a half (then the new one replaces it, so a tap's answer is never late).
  // opts.top: a holiday toast that tells her to do something; it sits in the clear band under the top bar, stays at least
  // 6 seconds, and a tap closes it
  G.toastQ = [];
  G.toast = function (text, ms, line, opts) {
    var now = performance.now(), T = { text: text, line: line || '', ms: ms || 1600, top: !!(opts && opts.top), t0: now };
    T.until = now + T.ms;
    var cur = G.toastT;
    if (opts && opts.now) {   // an answer to what she just did: shown at once, never queued (first-20-minutes Job 8)
      if (cur && now < cur.until && cur.top) G.toastNow = T; else G.toastT = T;
      return;
    }
    if (cur && now < cur.until && (cur.top || now - cur.t0 < 1500)) {
      if (cur.text === text || G.toastQ.some(function (q) { return q.text === text; })) return;
      if (G.toastQ.length >= 3) G.toastQ.shift();
      G.toastQ.push(T); return;
    }
    G.toastT = T;
  };
  // the next waiting toast, when the one showing is done or was closed
  function nextToast(now) { var T = G.toastQ.shift(); if (T) { T.t0 = now; T.until = now + T.ms; G.toastT = T; } }
  G.hasProps = function (d) { // does the Props switch change anything? (drawn both ways once, then remembered)
    if (d._props === undefined) {
      var a = SS.pieceSprite({ uid: 'pa', id: d.id, r: 0, sw: 0, props: true }, null, 0, { rot: 0 }).cv.toDataURL();
      var b = SS.pieceSprite({ uid: 'pb', id: d.id, r: 0, sw: 0, props: false }, null, 0, { rot: 0 }).cv.toDataURL();
      SS.forgetSprite('pa'); SS.forgetSprite('pb'); d._props = a !== b;
    }
    return d._props;
  };

  // ---------- modes and saves ----------
  function openMode(mode) {
    // toasts left from before belong to the last visit: the home opens with none waiting, so what opening it says comes first
    G.toastT = null; G.toastNow = null; G.toastQ.length = 0;
    var s = SS.modeSave(mode) || SS.newSave(mode);
    var lost = SS.rescueLost(s);   // a piece this build doesn't know waits in Storage; one it knows again comes back (January safety, Job 2)
    // the Philly home is where everyone lives; if she left off on another lot, it opens there after (build.js)
    var cur = s.home || 'philly'; s.home = 'philly'; s.homes = s.homes || {};
    G.mode = mode; G.save = s; G.away = null; G.build.on = false; G.build.drag = null; G.build.wall = null;
    G.W = SS.World(SS.homeData(s, 'philly'), s.pieces, s.roomLook); SS.setLot(G.W.lot);
    s.stored = s.stored || []; s.made = s.made || [];
    G.W.pieces.filter(function (p) { return p.knocked; }).forEach(function (p) { SS.putBack(G, p); });   // knocked off by a cat last time: back on its table, quietly (gentler, Job 1)
    if (SS.tryOnRestore) SS.tryOnRestore(G);   // closed mid try-on: back in what they wore before (spec 002 part B; Dec 10 Job 1)
    G.undo = []; G.redo = []; G.sel = null; G.paint = null; G.hold = null; G.bubble = null; G.menu = null; G.focus = null; G.copy = null; G.group = null;
    if (lost.found) G.toast('FOUND IN STORAGE', 2400, lost.found > 1 ? 'Some pieces are back in Storage.' : 'A piece is back in Storage.');
    G.look = SS.look(SS.now(), mode);
    if (mode === 'sandbox' && !s.savedAt) G.W.pieces.forEach(function (p) { if (SS.DEF[p.id].lamp) p.lit = true; });
    if (mode === 'life') lampPhase(true);
    G.tray.open = mode === 'sandbox'; G.tray.tab = (s.recent || []).length ? 'recent' : 'seating'; G.tray.page = 0;   // the catalog opens on Recent (spec 001, part G)
    G.floor = 0; G.walls = 'cut';
    // the view she left this home in (bible, Building, Turning the home); older saves have none and open from the front
    SS.view.L = G.W.lot; SS.view.k = (s.view || 0) % 4; G.turnAnim = null;
    G.party = null; SS.makeAgents(G); G.sarahF = undefined; G.idle = null; G.hunt = null; G.charging = false; SS.startKeeganDay(G);
    G.sel = null; centerCam(true); G.restoreCam(s.cam); SS.startSarahIdle(G); SS.applyHolidays(G); G.pop = null; G._bookDay = null;
    G.screen = 'home';
    G.changed(true);
    if (cur !== 'philly' && s.homes[cur]) SS.goHome(G, cur);
    G.styleGig = null; SS.scheduleKnock(G);   // a visitor may knock after a few minutes (spec 008, part A)
    SS.askParty(G);   // on a holiday day, the Party card (spec 009, part C; party.js)
    // a holiday's things out, or Christmas gifts waiting: the first open that day is on their floor, centred on the tree or the
    // dressing (first-20-minutes Job 4, dates Job 2)
    var tr = mode === 'life' && SS.holidayFocus(G);
    G.holFocus = tr || null; if (tr) { G.cam.zoom = 1; G.centerOn(tr.f, tr.x, tr.y); G.changed(true); }   // kept: once a day
    // Sandbox on Dec 25 to Jan 6 while Keegan's note is still under the tree in Life: one toast, once (first-20-minutes Job 3)
    var dn = SS.now(), xmas = (dn.getMonth() === 11 && dn.getDate() >= 25) || (dn.getMonth() === 0 && dn.getDate() <= 6);
    if (mode === 'sandbox' && xmas && !SS.book().notes.tree && !localStorage.getItem('ss.giftHint')) { localStorage.setItem('ss.giftHint', '1'); G.toast('MERRY CHRISTMAS', 6500, 'Your Christmas gifts are waiting in Life.', { top: true }); }
  }
  G.changed = function (save, keepSel) {
    G.version = (G.version || 0) + 1;
    if (save) {
      // a piece lifted to move is out of the home until it's set down; a save meanwhile (the app closing mid-move) keeps it, and
      // what was stacked on it, where they were, so nothing is ever lost
      // during a gig her own home is what's saved; on another lot (build.js) both the Philly home and that lot are
      var homeW = G.gig ? G.gig.home.W : G.away ? G.away.W : G.W;
      var withHold = function (W) { var H = G.hold, all = W.pieces; if (W === G.W && !G.gig && H && H.from === 'move' && H.orig && !W.byUid[H.orig.uid]) all = all.concat([H.orig]).concat(H.stack || []); return all; };
      var strip = function (all) { return all.map(function (p) { var q = {}; for (var k in p) if (k !== 'work') q[k] = p[k]; return q; }); };
      G.save.pieces = strip(withHold(homeW));
      if (G.away && !G.gig) SS.homeRec(G.save, G.save.home, true).pieces = strip(withHold(G.W));
      if (G.away && !G.gig && SS.checkNewHome) SS.checkNewHome(G);   // furniture in every room can finish a new home (spec 004, part E)
      // where she was looking (zoom, slide, floor and walls), per home, so it opens just as she left it (Dec 1 sweep; the floor
      // and walls: Keegan, Dec 2)
      var here = G.yard ? camRec(G.yard.cam, G.yard.floor, G.yard.walls) : camRec(G.cam, G.floor, G.walls);   // in the yard, the view she'll go back to
      if (!G.gig) { if (G.away) { G.save.cam = camRec(G.away.cam, G.away.floor, G.away.walls); SS.homeRec(G.save, G.save.home, true).cam = here; } else G.save.cam = here; }
      SS.writeMode(G.mode, G.save);
    }
  };
  // an undo step: the pieces and storage, plus (outside a gig) the home's walls and rooms and her coins (spec 004, part B)
  G.stateNow = function () {
    var o = { pieces: G.W.pieces, stored: G.save.stored };
    if (!G.gig) { var rec = (G.save.homes || {})[G.save.home]; o.data = rec && rec.data ? rec.data : null; o.coins = G.save.coins; o.ground = rec && rec.ground || null; }
    return JSON.stringify(o);
  };
  G.snapshot = function () { G.undo.push(G.stateNow()); if (G.undo.length > 10) G.undo.shift(); G.redo = []; };   // a new change ends Redo
  function restore(s) {
    if (s.data !== undefined && !G.gig) {
      var rec = SS.homeRec(G.save, G.save.home, true);
      if (JSON.stringify(s.data) !== JSON.stringify(rec.data || null)) { if (s.data) rec.data = s.data; else delete rec.data; G.W = SS.World(SS.homeData(G.save, G.save.home), [], SS.curLooks(G)); G.build.wall = null; }
      if (s.coins !== undefined) G.save.coins = s.coins;
      if (s.ground !== undefined) { if (s.ground) rec.ground = s.ground; else delete rec.ground; }   // the yard's ground (spec 005, part A)
    }
    G.W.pieces = []; G.W.byUid = {}; s.pieces.forEach(function (p) { SS.forgetSprite(p.uid); G.W.add(p); }); G.save.stored = s.stored;
    G.sel = null; G.paint = null; G.hold = null; G.group = null; G.changed(true);
  }
  G.doUndo = function () {
    if (!G.undo.length) { G.toast('NOTHING TO UNDO', 1000); return; }
    (G.redo = G.redo || []).push(G.stateNow());
    restore(JSON.parse(G.undo.pop())); G.toast('UNDONE', 800);
  };
  // Redo steps forward again through what Undo took back, until she makes a new change (spec 001, part G)
  G.doRedo = function () {
    if (!G.redo || !G.redo.length) { G.toast('NOTHING TO REDO', 1000); return; }
    G.undo.push(G.stateNow()); if (G.undo.length > 10) G.undo.shift();
    restore(JSON.parse(G.redo.pop())); G.toast('REDONE', 800);
  };
  // lamps come on on their own in the evening and go off in the morning; a tap turns one on or off any time (spec 006, part A)
  function lampPhase(force) {
    var h = SS.now().getHours(), want = h >= 17 || h < 6 ? 'on' : 'off';
    if (G.save.lampPhase !== want) { G.save.lampPhase = want; G.W.pieces.forEach(function (p) { if (SS.DEF[p.id].lamp) p.lit = want === 'on'; }); if (!force) G.changed(true); }
  }

  // ---------- the camera ----------
  function houseCenter(f) { var W = G.W; return SS.vp(W.ax + W.home.w / 2, W.ay + W.home.d / 2, f * FH + 18); }
  // the view's spot and zoom, kept as seen from the first floor (each floor up slides the view one storey)
  function camRec(cam, f, walls) { return { x: Math.round(cam.x), y: Math.round(cam.y + (f || 0) * FH), z: Math.round(cam.zoom * 1000) / 1000, f: f || 0, w: walls }; }
  G.restoreCam = function (r) {
    if (!r || !(r.z > 0)) return;
    if (r.f > 0 && r.f < G.W.floors) G.floor = r.f;
    if (r.w === 'up' || r.w === 'cut' || r.w === 'down') G.walls = r.w;
    G.cam.zoom = r.z; G.cam.x = r.x; G.cam.y = r.y - G.floor * FH; G.zoomTo = null; clampCam();
    // at 1x the lit floor opens in the middle of the space between the top bar and the tray, wherever an older screen size or
    // an open tray left the stored spot (Dec 10 Job 6: it opened low, with the top 40% of the screen empty). Zoomed in, the
    // spot she chose stays
    if (G.cam.zoom === 1) { centerCam(false); clampCam(); }
  };
  function centerCam(reset) {
    var q = houseCenter(G.floor);
    if (reset) G.cam.zoom = 1;   // the whole floor at the approved look's own scale (look-iso-v1: 22 px tiles); pinch in for a corner
    // the middle of the space between the top bar and the tray
    var vc = (22 + G.H - SS.TRAY_H[G.trayState()]) / 2;
    G.cam.x = q[0] + SS.OFF[0] - 10; G.cam.y = q[1] + SS.OFF[1] + (G.H / 2 - vc) / G.cam.zoom;
  }
  function clampCam() { var W = G.W, l = I.p(0, W.lot)[0] + SS.OFF[0] + 40, r = I.p(W.lot, 0)[0] + SS.OFF[0] - 40, t = I.p(0, 0, (G.floor + 1) * FH + 20)[1] + SS.OFF[1], b = I.p(W.lot, W.lot)[1] + SS.OFF[1] - 30; G.cam.clamp(l, t, r, b); }
  G.centerCam = centerCam; G.clampCam = clampCam;
  // the camera on a lot point (x, y) of floor f, in the middle of the space between the top bar and the tray
  G.centerOn = function (f, x, y) { G.floor = f; var q = SS.vp(x, y, f * FH), vc = (22 + G.H - SS.TRAY_H[G.trayState()]) / 2; G.cam.x = q[0] + SS.OFF[0] - 10; G.cam.y = q[1] + SS.OFF[1] + (G.H / 2 - vc) / G.cam.zoom; clampCam(); };
  // building, there's one empty floor above to build on (spec 004, part D)
  G.setFloor = function (f) { if (G.yard || f === G.floor || f >= (G.build.on ? Math.min(3, G.W.floors + 1) : G.W.floors)) return; G.build.wall = null; G.cam.y -= (f - G.floor) * FH; G.floor = f; G.bubble = null; if (G.cam.zoom === 1 && !G.zoomTo) centerCam(false); clampCam(); };   // at 1x the new floor in the middle (Dec 10 Job 6)
  // turning the home a quarter turn clockwise (bible, Building, Turning the home): the same spot stays in the middle of the
  // screen at the same zoom, the walls nearest her follow the view, and the home remembers it (spec 001, part B)
  G.turnHome = function () {
    if (!G.W || G.screen !== 'home') return;
    // the spot in the middle of the space between the top bar and the tray (not the camera's own point, which sits off it)
    var vc = (22 + G.H - SS.TRAY_H[G.trayState()]) / 2, mid = toWorld({ x: W0 / 2, y: vc });
    var Z = G.floor * FH, v = I.tile(mid[0], mid[1], Z), w = SS.vinv(v[0], v[1]);
    var snap = document.createElement('canvas'); snap.width = W0; snap.height = G.H; var sx2 = snap.getContext('2d'); sx2.imageSmoothingEnabled = false; sx2.drawImage(cv, 0, 0, cv.width, cv.height, 0, 0, W0, G.H);
    SS.view.k = (SS.view.k + 1) % 4; if (G.yard) { /* the yard's own turn; the home's comes back on leaving */ } else if (G.away) SS.homeRec(G.save, G.save.home, true).view = SS.view.k; else G.save.view = SS.view.k;
    // at 1x the whole home is in view, so it's centred again after every turn; zoomed in, the spot that was in the middle stays
    // there (first-20-minutes Job 6: the turn kept the camera's own point, off the middle, so the home drifted off the screen)
    if (G.cam.zoom <= 1.001 && !G.yard && !G.zoomTo) centerCam(false);
    else { var v2 = SS.vxy(w[0], w[1]), q = I.p(v2[0], v2[1], Z); G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1]; var a2 = toWorld({ x: W0 / 2, y: vc }); G.cam.x += q[0] - a2[0]; G.cam.y += q[1] - a2[1]; }
    clampCam();
    G.turnAnim = { t0: performance.now(), img: snap };
    G.changed(true, true);
  };
  function turnAnim(now, h) { // the old view squeezes away to the left as the new one comes in, under half a second
    var A = G.turnAnim; if (!A) return; var k = (now - A.t0) / 300; if (k >= 1) { G.turnAnim = null; return; }
    var e = k * k * (3 - 2 * k), sx = 1 - .75 * e;
    c.save(); c.beginPath(); c.rect(0, 0, W0, h); c.clip();
    c.fillStyle = 'rgba(34,23,31,' + (.5 * (1 - e)).toFixed(2) + ')'; c.fillRect(0, 0, W0, h);
    c.globalAlpha = 1 - e; c.translate(W0 / 2 - 60 * e, 0); c.scale(sx, 1); c.drawImage(A.img, 0, 0, W0, h, -W0 / 2, 0, W0, h);
    c.restore(); c.globalAlpha = 1;
  }
  G.cycleWalls = function () { G.walls = { up: 'cut', cut: 'down', down: 'up' }[G.walls]; G.toast('WALLS ' + { up: 'UP', cut: 'CUT AWAY', down: 'DOWN' }[G.walls], 700); };
  function zoomAt(k, mid) {
    var before = G.cam.toWorld(mid.x, mid.y);
    G.cam.zoom = Math.max(1, Math.min(3, G.cam.zoom * k));
    var after = G.cam.toWorld(mid.x, mid.y);
    G.cam.x += before[0] - after[0]; G.cam.y += before[1] - after[1]; clampCam();
  }
  // pinch zooms freely; on release it settles at 1x, 2x or 3x, so zoomed art stays as sharp as the rest (spec 014, part D1)
  function snapZoom() { var z = G.cam.zoom, s = Math.max(1, Math.min(3, Math.round(z))); G.zoomTo = s; }
  SS.snapZoomOf = function (z) { return Math.max(1, Math.min(3, Math.round(z))); };   // for the checks
  // screen point -> world point (lot px, without the world canvas offset)
  function toWorld(p) { var q = G.cam.toWorld(p.x, p.y); return [q[0] - SS.OFF[0], q[1] - SS.OFF[1]]; }
  function toScreen(wx, wy) { return G.cam.toView(wx + SS.OFF[0], wy + SS.OFF[1]); }
  G.toScreen = function (x, y) { return toScreen(x, y); };   // for the checks: where a world point shows on the screen
  function tileAt(p, f) { var w = toWorld(p), v = I.tile(w[0], w[1], (f === undefined ? G.floor : f) * FH), q = SS.vinv(v[0], v[1]); return [Math.floor(q[0]), Math.floor(q[1]), q[0], q[1]]; }
  G.tileAt = tileAt;
  // keep a piece clear of the tray and the top bar (spec 001, part B: the tray never sits over a selected piece)
  function showPiece(p) {
    var W = G.W, ft = p.wall ? [p.wall[0], p.wall[1], p.wall[0] + 1, p.wall[1] + 1] : W.foot(p.host ? W.hostOf(p) : p);
    var q = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, W.floorOf(p) * FH + 10), s = toScreen(q[0], q[1]);
    var bottom = G.H - SS.TRAY_H[G.trayState()] - 16, top = 50;
    if (s[1] > bottom) G.cam.y += (s[1] - bottom) / G.cam.zoom; if (s[1] < top) G.cam.y -= (top - s[1]) / G.cam.zoom;
    if (s[0] < 20) G.cam.x -= (20 - s[0]) / G.cam.zoom; if (s[0] > W0 - 40) G.cam.x += (s[0] - (W0 - 40)) / G.cam.zoom;
  }

  // ---------- the tray ----------
  G.trayState = function () {
    if (G.build.on) return 'build';   // the Build tab (build.js)
    if (G.sel && G.W.byUid[G.sel]) return G.paint ? 'paint' : 'piece';
    return G.tray.open ? 'catalog' : 'closed';
  };
  G.toggleTray = function () { G.tray.open = !G.tray.open; G.focus = null; G.bubble = null; };
  G.catalogList = function (tab) {
    var now0 = SS.now(), itemFor = function (d) {
      var it = { id: d.id, def: d, sw: 0, stored: G.save.stored.filter(function (s) { return s.id === d.id; }).length };
      if (d.holiday && G.mode === 'life') { if (SS.inSeason(d.holiday, now0)) it.season = 'THIS SEASON'; else if (G.save.made.indexOf(d.id) < 0 && !it.stored) it.away = SS.backIn(d.holiday); }
      return it;
    };
    if (tab === 'recent' || tab === 'stored') return { items: SS.qolList(G, tab, itemFor), total: SS.CATALOG.filter(function (d) { return !d.craft; }).length };   // spec 001, part G (qol.js)
    var defs = SS.CATALOG.filter(function (d) { return d.tab === tab && (!d.craft || G.mode === 'sandbox' || G.save.made.indexOf(d.id) >= 0 || (SS.challengeOwns && SS.challengeOwns(d.id))) && !SS.setLocked(G, d); });   // a neighbor's set waits for their story (spec 008)
    if (tab === 'storage') defs.sort(function (a, b) { return (a.row ? (a.row === 'kitchen' ? 1 : 2) : 0) - (b.row ? (b.row === 'kitchen' ? 1 : 2) : 0); });
    var now = SS.now();
    var items = defs.map(function (d) {
      var it = { id: d.id, def: d, sw: 0, stored: G.save.stored.filter(function (s) { return s.id === d.id; }).length };
      // holiday pieces in Life: "This season" in season, "Back in December" out of it, unless they're already hers (spec 009)
      if (d.holiday && G.mode === 'life') { if (SS.inSeason(d.holiday, now)) it.season = 'THIS SEASON'; else if (G.save.made.indexOf(d.id) < 0 && !it.stored) it.away = SS.backIn(d.holiday); }
      return it;
    });
    if (tab === 'ypaths') items = SS.yardGroundCards().concat(items);
    // seeds and pots out of season wait, "Back in June" (spec 005, part B, Seasons; mockups/yard-v1 frame 3)
    if (G.mode === 'life') items.forEach(function (it) { var row = it.def && it.def.plant && SS.PLANTS.filter(function (q) { return q.id === it.def.plant; })[0]; if (!row) return; var s = SS.gardenSeason(); if (row.seasons.indexOf(s) < 0 && row.seasons.indexOf('all') < 0) it.away = 'BACK IN ' + { spring: 'MARCH', summer: 'JUNE', fall: 'SEPTEMBER', winter: 'DECEMBER' }[row.seasons[0]]; });
    // all-year seeds in winter: GREENHOUSE OR POT in place of the price, after the winter seeds (minigames Job 2)
    if (tab === 'yseeds') items.forEach(function (it) { if (!it.away && SS.needsShelter(it.def)) it.shelter = 'GREENHOUSE OR POT'; });
    if (tab === 'yseeds' || tab === 'ypots') items.sort(function (a, b) { return (a.away ? 2 : a.shelter ? 1 : 0) - (b.away ? 2 : b.shelter ? 1 : 0); });   // this season's first   // ground to paint comes first (spec 005, part A)
    return { items: items, total: SS.CATALOG.filter(function (d) { return !d.craft; }).length };
  };
  // taking a card: the piece comes up held in the middle of the view (buttons) or under the finger (a drag)
  G.takeCard = function (it, p) {
    if (it.ground) { SS.pickGround(G, it.ground); return; }
    if (it.away) { G.toast(it.away, 1600, it.def && it.def.plant ? 'Seeds go in during their own season.' : 'Holiday pieces are in the shop during their holiday\'s season.'); return; }
    var d = it.def, st = G.gig ? null : it.entry || G.save.stored.filter(function (s) { return s.id === d.id; })[0];   // a Storage card brings its own colors
    if (!st && !SS.canBuy(G, it)) return;   // the shop is the catalog (spec 006, part F)
    G.deselect(); G.bubble = null;
    var inst = { id: d.id, sw: st ? st.sw : 0, props: st ? st.props !== false : true };
    if (st) { if (st.colors) inst.colors = st.colors; if (st.pats) inst.pats = st.pats; if (st.paid) inst.paid = st.paid; }
    if (d.lamp) inst.lit = G.mode === 'sandbox' || G.save.lampPhase === 'on';
    G.hold = { inst: inst, from: 'new', stored: st || null, r: 0, f: G.floor, price: st ? 0 : SS.priceOf(G, it) };
    var at = p || { x: W0 / 2, y: G.viewBottom / 2 + 10 };
    aimHold(at, !p);
  };
  G.startMove = function (p) { // pick a placed piece back up (Move): it lifts off, and goes back if she cancels
    G.snapshot(); G.undo.pop();
    var orig = JSON.parse(JSON.stringify(p));
    var stack = G.W.stacked(p).map(function (q) { return JSON.parse(JSON.stringify(q)); });
    G.W.remove(p);
    var inst = JSON.parse(JSON.stringify(orig)); delete inst.x; delete inst.y; delete inst.wall; delete inst.host; delete inst.spot;
    G.hold = { inst: inst, from: 'move', orig: orig, stack: stack, r: orig.r || 0, f: G.W.floorOf(orig) === undefined ? G.floor : (orig.host ? G.floor : orig.f) };
    G.sel = null; G.paint = null;
    var cand = orig.wall ? { wall: orig.wall, side: orig.side || 1 } : orig.host ? { host: orig.host, spot: orig.spot } : { x: orig.x, y: orig.y };
    G.hold.cand = cand; G.hold.f = orig.f !== undefined ? orig.f : G.floor; checkHold();
  };
  // where a held piece would go for a screen point
  function aimHold(p, center) {
    var H = G.hold, d = SS.DEF[H.inst.id], f = G.floor, W = G.W;
    H.f = f;
    if (d.kind === 'wall') { H.cand = nearestWall(p, f, d); checkHold(); return; }
    if (d.plant) { var gs = nearestGardenSpot(p, H, center); H.cand = gs ? { host: gs.p.uid, spot: gs.spot } : { x: -9, y: -9 }; checkHold(); return; }   // plants find the nearest free bed spot (spec 005, part B)
    if (d.kind === 'small' && !center) { // over a table, counter, dresser or shelf with a free spot: it stacks there
      var host = hostUnder(p, H);
      if (host) { H.cand = { host: host.p.uid, spot: host.spot }; checkHold(); return; }
    }
    var tl = tileAt(p, f), sz = W.size(d, H.r);
    var x = Math.round(tl[2] - sz[0] / 2), y = Math.round(tl[3] - sz[1] / 2);
    if (d.kind === 'small') { x = tl[0]; y = tl[1]; }
    if (center) { // with buttons: start on the nearest spot that fits
      var best = null;
      for (var dx = -6; dx <= 6; dx++) for (var dy = -6; dy <= 6; dy++) { var cc = { id: d.id, f: f, x: x + dx, y: y + dy, r: H.r }; if (W.check(cc).ok) { var dd = Math.abs(dx) + Math.abs(dy); if (!best || dd < best.d) best = { d: dd, x: cc.x, y: cc.y }; } }
      if (best) { x = best.x; y = best.y; }
    }
    H.cand = { x: x, y: y }; checkHold();
  }
  function nearestGardenSpot(p, H, center) {
    var W = G.W, w = center ? toWorld({ x: W0 / 2, y: G.viewBottom / 2 + 10 }) : toWorld(p), best = null;
    W.pieces.forEach(function (host) {
      var hd = W.def(host); if (!hd.garden || W.floorOf(host) !== G.floor) return;
      hd.spots.forEach(function (sp, i) {
        if (!W.spotFree(host, i)) return;
        var pos = W.spotPos(host, i), q = SS.vp(pos.x, pos.y, W.floorOf(host) * FH + pos.z), dd = Math.hypot(q[0] - w[0], q[1] - w[1]);
        if (!W.check({ id: H.inst.id, host: host.uid, spot: i }).ok) dd += 400;   // out of season there: only if nothing else is free
        if (!best || dd < best.d) best = { d: dd, p: host, spot: i };
      });
    });
    return best;
  }
  function hostUnder(p, H) {
    var w = toWorld(p), pick = SS.pick(G.lastHits || [], w[0], w[1], { noAgents: true }), W = G.W;
    if (!pick || !pick.piece) return null;
    var host = pick.piece, hd = W.def(host); if (!hd.spots.length || host.uid === (H.orig && H.orig.uid)) return null;
    var best = null;
    hd.spots.forEach(function (sp, i) {
      if (!W.spotFree(host, i)) return;
      var pos = W.spotPos(host, i), q = SS.vp(pos.x, pos.y, W.floorOf(host) * FH + pos.z), dd = Math.hypot(q[0] - w[0], q[1] - w[1]);
      if (!best || dd < best.d) best = { d: dd, spot: i };
    });
    return best ? { p: host, spot: best.spot } : null;
  }
  function nearestWall(p, f, d) { // wall pieces snap flat to the nearest wall she can see, at eye height, on the side facing her
    var w = toWorld(p), W = G.W, best = null;
    W.walls[f].forEach(function (s) {
      var side = SS.vfacing(s.axis);   // either side of a wall can take a piece; she hangs it on the side she's looking at
      if (!W.roomOn(s, side) || s.op) return;
      var mid = s.axis === 'x' ? SS.vp(s.x + .5, s.y + side * .1, f * FH + 30) : SS.vp(s.x + side * .1, s.y + .5, f * FH + 30);
      var dd = Math.hypot(mid[0] - w[0], mid[1] - w[1]);
      if (d.window && !s.win) dd += 1000; if (!d.window && s.win) dd += 60;
      if (!best || dd < best.d) best = { d: dd, s: s, side: side };
    });
    return best ? { wall: [best.s.x, best.s.y, best.s.axis], side: best.side } : { wall: null };
  }
  function candOf(H) { var c0 = H.cand || {}, o = { id: H.inst.id, f: H.f, r: H.r }; for (var k in c0) o[k] = c0[k]; return o; }
  function checkHold() { var H = G.hold; if (!H) return; var r = G.W.check(candOf(H)); H.ok = r.ok; H.why = r.why; }
  function placeHold() {
    var H = G.hold, W = G.W;
    checkHold();
    if (!H.ok) {   // "Can't go there", at once, and the card stays in the tray (first-20-minutes Job 8)
      var why = H.why === 'DOORWAY' ? 'Keep doorways clear.' : H.why === 'STAIRS' ? 'Keep the stairs clear.' : H.why === 'OUTDOORS' ? 'It goes outside.' : H.why === 'NEEDS A BED' ? 'Plant it in a bed or a pot.' : H.why === 'SEASON' ? (SS.needsShelter && SS.needsShelter(SS.DEF[H.inst.id]) ? 'That one needs the greenhouse or a pot in winter.' : 'Not its season out here.') : 'It doesn\'t fit there.';
      G.toast('CAN\'T GO THERE', 1600, why, { now: true }); SS.snd.fx('bump'); return false;
    }
    if (H.from === 'new') G.snapshot(); else { G.undo.push(JSON.stringify({ pieces: W.pieces.concat([H.orig]).concat(H.stack), stored: G.save.stored })); G.redo = []; }
    var p = H.inst, cd = candOf(H);
    delete p.x; delete p.y; delete p.wall; delete p.host; delete p.spot; delete p.knocked;   // placed by her: no longer knocked off (gentler, Job 1)
    p.f = cd.f; p.r = SS.DEF[p.id].kind === 'wall' ? 0 : H.r;
    delete p.side; if (cd.wall) { p.wall = cd.wall; if ((cd.side || 1) < 0) p.side = -1; } else if (cd.host) { p.host = cd.host; p.spot = cd.spot; delete p.f; } else { p.x = cd.x; p.y = cd.y; }
    if (H.from === 'move') { W.add(p); H.stack.forEach(function (q) { W.add(q); }); }
    else { W.add(p); if (H.stored) G.save.stored.splice(G.save.stored.indexOf(H.stored), 1); if (H.price) SS.payFor(G, p, H.price); SS.noteRecent(G, p.id); if (SS.DEF[p.id].plant && p.g === undefined && !G.gig) SS.plantPlaced(G, p); }
    if (p.host) p.f = W.floorOf(p);
    SS.forgetSprite(p.uid);
    G.hold = null; G.changed(true); SS.snd.fx('place');
    if (G.gig) return true;   // designing a gig: her own home's moments and cats stay out of it
    if (H.from === 'new') { SS.catsNotice(G, p); SS.guideDid(G, 'place'); }   // Try this next (guide.js)
    SS.roomEdit(G, p); SS.bookRooms(G); SS.bookTree(G);   // memory book moments (spec 007, part A)
    return true;
  }
  function cancelHold(slide) {
    var H = G.hold; if (!H) return;
    if (H.from === 'move') { G.W.add(H.orig); H.stack.forEach(function (q) { G.W.add(q); }); G.undo.pop(); }
    if (slide) G.slideBack = { inst: H.inst, from: toScreen.apply(null, ghostScreen(H)), t0: performance.now() };
    G.hold = null; if (H.from === 'move') SS.snd.fx('place');
  }
  function ghostScreen(H) {
    var W = G.W, cd = candOf(H), Z = H.f * FH;
    if (cd.wall) return SS.vp(cd.wall[0] + .5, cd.wall[1] + .5, Z + 30);
    if (cd.host) { var pos = W.spotPos(W.byUid[cd.host], cd.spot); return SS.vp(pos.x, pos.y, Z + pos.z + 10); }
    var sz = W.size(SS.DEF[H.inst.id], H.r); return SS.vp(cd.x + sz[0] / 2, cd.y + sz[1] / 2, Z + 10);
  }
  function turnHold() { var H = G.hold, d = SS.DEF[H.inst.id]; if (d.kind === 'wall') return; H.r = (H.r + 1) % 4; SS.forgetSprite('ghost'); checkHold(); }
  function moveHold(dir) {
    var H = G.hold, d = SS.DEF[H.inst.id], W = G.W, cd = H.cand || {};
    var D0 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], D = SS.vdirInv(D0[0], D0[1]);
    if (d.kind === 'wall' && cd.wall) { // slide along the wall
      var s = cd.wall, k = s[2] === 'x' ? D[0] || D[1] : D[1] || D[0], nx = s[2] === 'x' ? s[0] + k : s[0], ny = s[2] === 'y' ? s[1] + k : s[1];
      if (W.seg(H.f, nx, ny, s[2])) H.cand = { wall: [nx, ny, s[2]], side: cd.side };
    } else if (cd.host) { var pos = W.spotPos(W.byUid[cd.host], cd.spot); H.cand = { x: Math.floor(pos.x) + D[0], y: Math.floor(pos.y) + D[1] }; }
    else H.cand = { x: (cd.x || 0) + D[0], y: (cd.y || 0) + D[1] };
    checkHold();
  }

  // ---------- selecting placed pieces ----------
  G.select = function (p) { G.sel = p.uid; G.paint = null; G.bubble = null; showPiece(p); };
  G.deselect = function () { G.sel = null; G.paint = null; };
  G.putAway = function (p) { // Put away sends it back to her storage, never lost (spec 001, part C)
    G.snapshot();
    var all = [p].concat(G.W.stacked(p));
    if (G.gig) { G.W.remove(p); G.sel = null; G.paint = null; G.changed(true); return; }   // a gig's pieces are lent: they just go back
    SS.roomEdit(G, p);
    all.forEach(function (q) { G.save.stored.push({ id: q.id, sw: q.sw || 0, colors: q.colors, pats: q.pats, props: q.props, paid: q.paid }); });
    G.W.remove(p); G.sel = null; G.paint = null; G.changed(true);
    G.toast('PUT AWAY', 1300, 'It waits in Storage, the last catalog tab, and in its own tab with a count.');
  };
  function turnPiece(p) {
    var d = G.W.def(p); if (d.kind === 'wall') return;
    G.snapshot();
    var r0 = p.r || 0; p.r = (r0 + 1) % 4;
    if (!p.host) { var ok = G.W.check({ id: p.id, f: p.f, x: p.x, y: p.y, r: p.r }, p).ok; if (!ok) { p.r = r0; G.undo.pop(); G.toast('NO ROOM TO TURN IT HERE', 1200); return; } }
    G.changed(true);
  }
  // a craft she made: placed near where she made it if there's room (spec 006, part B, Crafts)
  SS.placeNear = function (G, id, near) {
    var W = G.W, d = SS.DEF[id], f = W.floorOf(near), ft = W.foot(near.host ? W.hostOf(near) : near);
    var cx = (ft[0] + ft[2]) / 2, cy = (ft[1] + ft[3]) / 2, best = null;
    function tryC(cd, dd) { cd.id = id; cd.f = f; if (W.check(cd).ok && (!best || dd < best.d)) best = { d: dd, cd: cd }; }
    if (d.kind === 'wall') W.walls[f].forEach(function (s) { if (s.b && !s.op) tryC({ wall: [s.x, s.y, s.axis] }, Math.hypot(s.x - cx, s.y - cy)); });
    else {
      W.pieces.forEach(function (h) { var hd = W.def(h); if (W.floorOf(h) !== f || !hd.spots.length) return; hd.spots.forEach(function (sp, i) { var pos = W.spotPos(h, i); tryC({ host: h.uid, spot: i }, Math.hypot(pos.x - cx, pos.y - cy)); }); });
      if (!best) for (var x = W.ax; x < W.ax + W.home.w; x++) for (var y = W.ay; y < W.ay + W.home.d; y++) tryC({ x: x, y: y, r: 0 }, Math.hypot(x - cx, y - cy) + 2);
    }
    if (!best) return false;
    var p = { id: id, sw: 0, props: true }; for (var k in best.cd) if (k !== 'id') p[k] = best.cd[k];
    if (p.host) delete p.f; W.add(p); if (p.host) p.f = W.floorOf(p);
    SS.catsNotice(G, p);
    return true;
  };

  // ---------- the Start menu ----------
  G.openMenu = function () {
    cancelHold(false); G.bubble = null;
    if (G.gig && G.gig.offer.challenge) { G.confirm = { title: 'SAVE AND LEAVE?', text: 'Your work waits on the board for next time.', options: ['KEEP GOING', 'SAVE AND LEAVE'], cur: 0, pick: function (i) { if (i === 1) SS.challengeSaveLeave(G); } }; return; }
    if (G.gig) { G.confirm = { title: 'LEAVE THIS GIG?', text: 'You can hand it in from the banner. Leaving now pays nothing, and you can find another gig at the desk.', options: ['KEEP GOING', 'LEAVE'], cur: 0, pick: function (i) { if (i === 1) SS.gigQuit(G); } }; return; }
    G.menu = { kind: 'start', cur: 0 };
  };
  G.closeMenu = function () { G.menu = null; };
  // Homes: go to a home (or an empty lot), or start a New lot in Sandbox (spec 004, part A; build.js)
  G.homePick = function (i) {
    var list = SS.homeList(G), m = G.menu;
    if (i >= list.length) { if (G.mode === 'sandbox') { m.newLot = true; m.lotCur = 0; } return; }
    var h = list[i]; G.menu = null;
    if (h.id === G.save.home) return;
    SS.goHome(G, h.id);
    if (h.id !== 'philly' && !h.rooms) { SS.enterBuild(G); G.toast(h.lotName + ' · ' + h.lot + ' × ' + h.lot, 1800, 'An empty lot. Drag a box to make a room.'); }
    else G.toast(h.name, 1200);
  };
  G.menuPick = function (i) {
    var r = SS.MENU_ROWS[i][1];
    if (r === 'home') G.closeMenu();
    else if (r === 'party') SS.openPartyCard(G);
    else if (r === 'chores') SS.openChoreList(G);   // Sandbox: every chore, for fun (spec 005, part D)   // Sandbox: a party any time, any holiday's decorations (spec 009, part C)
    else if (r === 'homes') G.menu = { kind: 'homes', cur: Math.max(0, SS.homeList(G).map(function (h) { return h.id; }).indexOf(G.save.home)), lotCur: 0 };
    else if (r === 'backup') backup();
    else if (r === 'restore') G.confirm = { title: 'RESTORE', text: 'Go back to how the game was before the last update?', options: ['NOT NOW', 'GO BACK'], cur: 0,
      pick: function (i) { if (i !== 1) return; G.menu = null; if (SS.restoreBefore()) { G.mode = null; G.save = null; G.screen = 'title'; G.titleCur = 0; G.toast('RESTORED', 2200, 'Back to how it was before the last update.'); } } };   // January safety, Job 5
    else if (r === 'title') { G.changed(true); G.menu = null; G.screen = 'title'; G.titleCur = null; }
    else if (r === 'book') SS.openBook(G);
    else if (r === 'soon') SS.openSoon(G);   // the Coming soon board (spec 016)
    else if (r === 'guide') SS.openGuide(G);   // the Guide (spec 011; guide.js)
    else if (r === 'fav') SS.openFavorites(G);
    else if (r === 'camera') SS.openCamera(G);
    else if (r === 'people') SS.openPeople(G);
    else if (r === 'settings') G.menu = { kind: 'settings', cur: 0 };   // Music, Sounds and Bigger text (spec 013, part F; ui.js)   // the people in this save, and New person (spec 002 part A, spec 003 part A)
    // every Start menu row is handled above (both modes; check.js 6an picks each), so there is no
    // Coming soon fallback any more (bug round Job 3, Dec 8)
  };
  function backup() {
    G.changed(true);
    SS.makeBackup().then(function (how) { G.toast(how === 'cancelled' ? 'NO BACKUP MADE' : 'BACKUP MADE', 2200, how === 'cancelled' ? '' : 'Keep the file somewhere safe, like Files. IMPORT A SAVE on the title screen brings it back.'); });
  }
  function importSave() {
    StudioBackup.pick().then(function (text) {
      if (text === null) return;
      var obj = SS.readBackup(text);
      if (!obj) { G.toast('THAT FILE ISN\'T A BACKUP', 2000, 'Pick a file made with Make a backup.'); return; }
      G.confirm = { title: 'IMPORT A SAVE', text: 'Replace everything on this phone with this backup? Every mode, the favorites and the gift come from the file.', options: ['NOT YET', 'REPLACE'], cur: 0,
        pick: function (i) { if (i === 1) { SS.restoreBackup(obj); G.toast('BACKUP IMPORTED', 1800); G.titleCur = 0; } } };
    });
  }
  G.confirmPick = function (i) { var q = G.confirm; G.confirm = null; if (q && q.pick) q.pick(i); };

  // ---------- Life: the action bubble ----------
  function openBubble(target, tip) {
    var acts = SS.actionsFor(G, target), isSarah = target.agent && target.agent.who === 'sarah';
    if (!acts && !isSarah) { G.toast('IT\'S JUST FOR LOOKS', 1000); return; }
    // Sarah's bubble: her name and what she's doing, with her phone battery under it (spec 006, part C, What she's doing)
    var doing = isSarah && SS.sarahDoing(G);
    var title = isSarah ? 'SARAH' + (doing ? ' · ' + doing.toUpperCase() : '') : target.agent ? (target.agent.who.toUpperCase() + (target.agent.who === 'keegan' ? ' · AT HIS DESK' : '')) : target.door ? (target.door.front ? 'FRONT DOOR' : 'BACK DOOR') : SS.DEF[target.piece.id].name.toUpperCase();
    if (target.agent && target.agent.who === 'keegan') title = 'KEEGAN' + (G.kday ? ' · ' + G.kday.text.toUpperCase() : '');
    G.bubble = { target: target, actions: acts || [], cur: 0, tip: tip, title: title, sub: isSarah ? 'PHONE ' + Math.round(SS.phoneOf(G) * 100) + '% BATTERY' : null };
  }
  G.openBubble = openBubble;
  G.doBubble = function (i) {
    var b = G.bubble; if (!b) return; var a = b.actions[i]; if (!a) { G.bubble = null; return; } G.bubble = null;
    if (a.fx === 'call' && SS.phoneDead(G)) { G.toast('HER PHONE IS DEAD', 1800, 'No calls until it\'s charged. Tap Sarah, then Charge.'); return; }   // spec 006, Always about to die
    if (a.fx === 'charge') { G.meters = null; SS.startHunt(G); return; }
    if (a.fx === 'book') { G.meters = null; SS.openBook(G); return; }
    if (a.fx === 'cook') { G.meters = null; SS.openCooking(G); return; }   // the Cooking screen (spec 006, part E)
    if (a.fx === 'gig') { SS.findGigs(G); return; }
    if (a.fx === 'look') { G.meters = null; SS.lookNote(G, b.target.piece); return; }   // Keegan's note (spec 007, part C)
    if (a.fx === 'outside') { G.meters = null; SS.openStreet(G); return; }   // the street (spec 008, part C)
    if (a.fx === 'yard') { G.meters = null; SS.enterYard(G); return; }   // out the back door (spec 005, part A)   // gigs at the desk (spec 006, part F)
    if (a.fx === 'style') { G.meters = null; SS.openStyle(G, a.who || 'sarah'); return; }   // the Style screen (spec 002)
    if (a.fx === 'bow') { G.meters = null; SS.ralphBow(G); return; }
    if (a.fx === 'winddown') { G.meters = null; SS.WD.start(G, b.target); return; }   // Wind down together: pick what they share (winddown.js)
    if (a.fx === 'putback') { if (!SS.putBack(G, b.target.piece)) G.toast('ITS TABLE IS GONE', 1400, 'It stays where it is.'); G.changed(true); return; }   // a cat knocked it off (gentler, Job 1)
    if (a.fx === 'keep') { SS.keepDressing(G, b.target.piece); G.toast('IT\'S YOURS TO KEEP', 1500); return; }
    G.meters = null;
    if (a.run) { a.run(); return; }   // a together moment plays as a scene (together.js)
    var r = SS.chooseAction(G, b.target, a);
    if (r === 'busy') G.toast('KEEGAN IS ' + G.kday.text.toUpperCase(), 2000, 'It\'s lined up for when he\'s done.');
    if (r === 'queued') G.toast('LINED UP', 700); if (r === 'full') G.toast('3 THINGS ARE LINED UP ALREADY', 1200);
  };

  // ---------- input: taps ----------
  // the button under a tap; one that misses every button (or lands only on a screen-wide catcher) goes to the nearest small
  // button whose tap area, padded out to 24 x 24 game px (about 40 points on her phone; Dec 10 Job 5, was 32 screen px), holds
  // it (Job 8: small buttons and card rows are easy to hit on a phone, however small they draw)
  function uiHit(p) {
    var ex = null, i, h;
    for (i = G.hits.length - 1; i >= 0; i--) { h = G.hits[i]; if (p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h) { ex = h; break; } }
    if (ex && !ex.block && ex.w * ex.h < W0 * G.H / 4) return ex;
    // never past a card's cover (a hit with block) under the tap: a near miss by a card's button can't reach what's under the card
    var lim = -1; for (i = G.hits.length - 1; i >= 0; i--) { h = G.hits[i]; if (h.block && p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h) { lim = i; break; } }
    var m = 24, best = null, bd = 1e9;
    for (i = G.hits.length - 1; i > lim; i--) {
      h = G.hits[i]; if (h.block || h.w * h.h >= W0 * G.H / 4) continue;   // a button already 24 wide and tall gets no padding, but a tap inside it still finds it under a screen-wide catcher
      var px = Math.max(0, (m - h.w) / 2), py = Math.max(0, (m - h.h) / 2);
      if (p.x < h.x - px || p.x >= h.x + h.w + px || p.y < h.y - py || p.y >= h.y + h.h + py) continue;
      var dx = Math.max(h.x - p.x, 0, p.x - (h.x + h.w)), dy = Math.max(h.y - p.y, 0, p.y - (h.y + h.h)), dd = dx * dx + dy * dy;
      if (dd < bd) { bd = dd; best = h; }
    }
    return best || ex;
  }
  SS.uiHit = uiHit;
  function onTap(p) {
    if (G.grabbed) { G.grabbed = false; if (G.hold) placeHold(); return; }   // held and let go without moving: it goes back down
    if (G.longPressed) { G.longPressed = false; return; }
    if (G.screen === 'gift') { openGift(); return; }
    if (G.screen === 'open') { G.screen = 'title'; return; }
    if (G.screen === 'home-card') { var hc = uiHit(p); if (hc) hc.fn(p); return; }
    var h = uiHit(p);
    if (G.tip && !(h && h.tipCard)) { SS.closeTip(G); h = uiHit(p); if (h && h.tipCard) h = null; }   // a tap anywhere else closes a tip, and still does what it would
    if (h) { SS.snd.tap(); h.fn(p); return; }
    if (G.screen !== 'home') return;
    worldTap(p);
  }
  function worldTap(p) {
    var W = G.W, w = toWorld(p);
    if (G.camera) return;   // the camera only frames; taps do nothing
    if (G.build.on) { SS.buildTap(G, w, tileAt(p)); return; }   // building (build.js)
    if (G.brush) { var bt = tileAt(p, 0); G.snapshot(); if (!SS.paintGround(G, bt[0], bt[1])) { G.undo.pop(); G.toast('PAINT THE OPEN GROUND', 1000, 'Ground goes outside the house.'); } return; }   // ground in the yard (yard.js)
    if (G.copy) { var cp = SS.pick(G.lastHits || [], w[0], w[1], { noAgents: true, near: 5 / G.cam.zoom }); if (cp && cp.piece) SS.copyPaste(G, cp.piece); else G.toast('TAP A PIECE', 900, 'Or Done to stop copying colors.'); return; }   // Copy colors (qol.js)
    if (G.group) { if (G.group.stage === 'got') { var gt = tileAt(p); if (!SS.groupTiles(G).some(function (q) { return q[0] === gt[0] && q[1] === gt[1]; })) G.group = null; } return; }   // tapping empty floor ends a group
    if (G.favUse) { SS.favTap(G, tileAt(p)); return; }   // a picked favorite fills the room she taps
    if (G.hold) { // tap the held piece to turn it; tap elsewhere to move it there
      var g = ghostScreen(G.hold), gs = toScreen(g[0], g[1]);
      if (Math.hypot(gs[0] - p.x, gs[1] - p.y) < 14 * G.cam.zoom) turnHold(); else aimHold(p, false);
      return;
    }
    var pick = SS.pick(G.lastHits || [], w[0], w[1], { near: 5 / G.cam.zoom });   // a tap just beside a cat, a person or a piece picks it (sweep F 89)
    var playing = G.mode === 'life' && G.trayState() === 'closed' && !G.gig && !G.away;   // a gig's room is for decorating only
    if (playing) {
      if (G.scene) return;   // a together moment is playing: it runs on its own (together.js)
      G.bubble = null; G.meters = null;
      if (G.tgRest) SS.TG.tapped(G);   // resting together ends when she taps something else
      if (G.tgLight) SS.TG.endLight(G);   // so does a small touch
      // looking for the charger: a tap on a place it could hide (a sofa, a bed, a cat) is a guess; any other tap stops looking
      // and plays as usual, so walking and the action bubble always work (Sarah's playtest, Nov 26)
      if (G.hunt) { if (SS.huntSpot(G, pick)) { SS.huntTap(G, pick); return; } G.hunt = null; }
      if (pick && pick.agent && pick.agent.guest) { SS.partyTap(G, pick.agent); return; }   // a party guest says hello (party.js)
      if (pick && pick.agent) {
        if (pick.agent.kind === 'cat') SS.snd.cat(pick.agent.who, 'meow');   // she taps a cat (spec 013, part C)
        if (pick.agent.who === 'sarah') { // her three meters (spec 006, part C), and Charge when her phone needs it (part D)
          openBubble({ agent: pick.agent }, [p.x, p.y - 8]); G.meters = 'sarah';
          return;
        }
        openBubble({ agent: pick.agent }, [p.x, p.y - 8]); G.meters = pick.agent.who === 'keegan' ? 'keegan' : null; return;
      }
      var dr0 = backDoorAt(w); if (dr0) { openBubble({ door: dr0 }, [p.x, p.y]); return; }   // a door to outside wins over a piece in front of it
      if (pick && pick.piece && W.def(pick.piece).plant) { G.select(pick.piece); return; }   // a plant: its card (mockups/yard-v1 frame 2)
      if (pick && pick.piece && pick.piece.knocked) { openBubble({ piece: pick.piece }, [p.x, p.y - 8]); return; }   // PUT IT BACK (gentler, Job 1)
      if (pick && pick.piece && SS.noteOn(G, pick.piece)) { openBubble({ piece: pick.piece }, [p.x, p.y - 8]); return; }
      if (pick && pick.piece) { var d = W.def(pick.piece); if (d.use) { openBubble({ piece: pick.piece }, [p.x, p.y - 8]); return; } }
      var door = backDoorAt(w); if (door) { openBubble({ door: door }, [p.x, p.y]); return; }
      // tap the floor to walk Sarah there
      var tl = tileAt(p);
      var s = G.people.sarah; SS.stopActions(G);
      var target = W.walkable(G.floor, tl[0], tl[1]) ? [tl[0], tl[1]] : StudioMove.nearestOpen(tl[0], tl[1], W.lot, W.lot, function (x, y) { return W.walkable(G.floor, x, y); });
      if (!target) return;
      var ok = SS.walkSarah(G, G.floor, target[0], target[1]);
      if (ok) G.tap = { x: target[0], y: target[1], f: G.floor, t0: performance.now() }; else G.toast('SARAH CAN\'T GET THERE', 900);
      return;
    }
    // decorating
    if (pick && pick.agent && pick.agent.guest) { SS.partyTap(G, pick.agent); return; }
    if (pick && pick.agent) {
      if (pick.agent.kind === 'cat') { var a = pick.agent; SS.snd.cat(a.who, 'meow'); if (a.who === 'ralph') { SS.ralphBow(G); return; } a.bubble = { icon: '!', until: performance.now() + 1500 }; return; }
      SS.openStyle(G, pick.agent.who); return;   // tap a person to dress them (spec 002, part A)
    }
    var dr = !G.gig && backDoorAt(w); if (dr) { openBubble({ door: dr }, [p.x, p.y]); return; }   // a door to outside, in Sandbox too (spec 008 part C, spec 005 part A); its tap box is small, so it wins over a piece in front
    if (pick && pick.piece) { G.select(pick.piece); return; }
    G.deselect(); G.focus = null;
  }
  function backDoorAt(w) {
    var W = G.W, f = G.floor, hit = null;
    var fd = SS.frontDoor ? SS.frontDoor(G) : null;
    W.walls[f].forEach(function (s) { if (s.op !== 'door' || !s.ext || (!s.b && !(fd && fd.seg === s))) return; var q = SS.vp(s.x + .5, s.y, f * FH + 16); if (Math.abs(q[0] - w[0]) < 10 && Math.abs(q[1] - w[1]) < 18) hit = { f: f, x: s.x, y: s.y }; });
    if (hit && fd && fd.seg.x === hit.x && fd.seg.y === hit.y && fd.seg.f === hit.f) hit.front = true;
    return hit;
  }
  SS.walkSarah = function (G, f, x, y) {
    var s = G.people.sarah;
    SS.agentGetUp(G, s);
    var st = s.tile(), nodes = G.W.path({ f: st.f, x: st.x, y: st.y }, function (ff, xx, yy) { return ff === f && xx === x && yy === y; });
    if (!nodes) return false;
    SS.walkNodes(s, nodes); return true;
  };

  // ---------- input: drags and pinches ----------
  var drag = null;
  function onDragStart(p0, p) {
    if (G.tip) SS.closeTip(G);
    if (G.screen === 'home' && G.menu && G.menu.kind === 'guide' && !G.confirm) { drag = { kind: 'guide', x0: p0.x, y0: p0.y, last: p0 }; SS.guideDrag(G, drag, p); return; }
    if (G.screen === 'home' && G.menu && G.menu.kind === 'soon' && !G.confirm) { drag = { kind: 'soon', last: p0 }; SS.soonDrag(G, p.y - p0.y); drag.last = p; return; }   // the cork scrolls by drag (spec 016, part A8)
    if (G.screen === 'home' && G.menu && (G.menu.kind === 'book' || (G.menu.kind === 'cook' && G.menu.state === 'recipe'))) { drag = { kind: 'swipe', x0: p0.x }; return; }
    if (G.screen === 'home' && G.menu && G.menu.kind === 'creator' && !G.confirm) {
      var ch = uiHit(p0); if (ch && ch.slider) { drag = { kind: 'slider', h: ch }; return; }   // a tuning slider follows the thumb (spec 003, part C)
      if (SS.creatorDragMark && p0.y < G.H - SS.CREATOR_TRAY && SS.creatorDragMark(G, p0)) { drag = { kind: 'mark' }; return; }   // a birthmark moves with a drag (part D)
      drag = p0.y < G.H - SS.CREATOR_TRAY ? { kind: 'creatorspin', x0: p0.x } : { kind: 'none' }; return;
    }
    if (G.screen === 'home' && G.menu && G.menu.kind === 'style' && !G.confirm) { // Style: drag a card onto the person, or swipe across them to spin
      var sh = uiHit(p0); if (sh && sh.styleCard) { drag = { kind: 'stylecard', it: sh.styleCard, at: p }; return; }
      var F = G.menu.fig; if (F && p0.y < G.H - SS.STYLE_TRAY) { drag = { kind: 'stylespin', x0: p0.x }; return; }
      drag = { kind: 'none' }; return;
    }
    if (G.screen !== 'home' || G.menu || G.confirm) { drag = { kind: 'none' }; return; }
    var h = uiHit(p0);
    if (h && h.card) { G.takeCard(h.card, p); drag = { kind: 'hold', fromTray: true }; return; }
    if (h) { drag = { kind: 'none' }; return; }
    if (G.hold) { drag = { kind: 'hold' }; aimHold(p, false); return; }
    if (G.group && G.group.stage === 'box') { var gb = tileAt(p0); drag = { kind: 'groupbox', a: gb, b: gb }; G.group.box = [gb, gb]; return; }   // Move a group: the box
    if (G.group && G.group.stage === 'got') { var g0 = tileAt(p0); if (SS.groupTiles(G).some(function (q) { return q[0] === g0[0] && q[1] === g0[1]; })) { drag = { kind: 'groupmove', a: g0 }; G.group.off = [0, 0]; return; } }
    if (G.brush) { G.snapshot(); var b0 = tileAt(p0, 0); SS.paintGround(G, b0[0], b0[1]); drag = { kind: 'brush' }; return; }   // drag to paint the yard's ground
    if (G.build.on && SS.buildDragStart(G, tileAt(p0))) { SS.buildDrag(G, tileAt(p)); drag = { kind: 'build' }; return; }   // a room box or a wall line
    // drag a selected piece to move it straight away
    var w = toWorld(p0), pick = SS.pick(G.lastHits || [], w[0], w[1], { noAgents: true });
    if (pick && pick.piece && pick.piece.uid === G.sel) { G.startMove(pick.piece); drag = { kind: 'hold', moving: true }; aimHold(p, false); return; }
    drag = { kind: 'pan', last: p };
  }
  // a finger down on a Style card starts decoding that piece's pictures, before the tap ends (Dec 9 sweep A 3)
  function onDown(p) { var sh = G.menu && G.menu.kind === 'style' && uiHit(p); if (sh && sh.styleCard && sh.styleCard.piece && SS.artWarmPiece) SS.artWarmPiece(G.menu.who, sh.styleCard.piece.id); return false; }
  function onDrag(p) {
    if (!drag) return;
    if (drag.kind === 'guide') SS.guideDrag(G, drag, p);
    if (drag.kind === 'hold' && G.hold) aimHold(p, false);
    if (drag.kind === 'build') SS.buildDrag(G, tileAt(p));
    if (drag.kind === 'brush') { var bt2 = tileAt(p, 0); SS.paintGround(G, bt2[0], bt2[1]); }
    if (drag.kind === 'groupbox' && G.group) { drag.b = tileAt(p); G.group.box = [drag.a, drag.b]; }
    if (drag.kind === 'groupmove' && G.group) { var gm = tileAt(p); G.group.off = [gm[0] - drag.a[0], gm[1] - drag.a[1]]; }
    if (drag.kind === 'stylecard' && G.menu) G.menu.drag = { it: drag.it, at: p };
    if (drag.kind === 'mark' && G.menu && G.menu.kind === 'creator') SS.creatorDragMark(G, p);
    if (drag.kind === 'slider' && G.menu && G.menu.kind === 'creator') { var sh = drag.h, nv = Math.max(-3, Math.min(3, Math.round(((p.x - sh.tx) / sh.tw) * 6) - 3)); if (((G.menu.p.look.tune || {})[sh.slider] || 0) !== nv) SS.creatorTune(G, sh.slider, nv); }
    if (drag.kind === 'soon') { SS.soonDrag(G, p.y - drag.last.y); drag.last = p; }
    if (drag.kind === 'pan') { G.cam.x -= (p.x - drag.last.x) / G.cam.zoom; G.cam.y -= (p.y - drag.last.y) / G.cam.zoom; drag.last = p; clampCam(); }
  }
  function onDragEnd(p) {
    if (drag && drag.kind === 'soon') { drag = null; return; }
    if (drag && drag.kind === 'guide') { SS.guideDragEnd(G, drag, p); drag = null; return; }
    if (drag && drag.kind === 'swipe') {
      var dx = p.x - drag.x0;
      if (Math.abs(dx) > 24 && G.menu && G.menu.kind === 'book') SS.bookTurn(G, dx < 0 ? 1 : -1);
      if (Math.abs(dx) > 24 && G.menu && G.menu.kind === 'cook') SS.cookPress(G, dx < 0 ? 'right' : 'left');   // swipe for the other dishes
      drag = null; return;
    }
    if (drag && drag.kind === 'stylecard') { if (G.menu) G.menu.drag = null; var F2 = G.menu && G.menu.fig; if (F2 && p.x > F2.x - 10 && p.x < F2.x + F2.w + 10 && p.y > F2.y && p.y < F2.y + F2.h) SS.stylePick(G, drag.it); drag = null; return; }
    if (drag && (drag.kind === 'slider' || drag.kind === 'mark')) { drag = null; return; }
    if (drag && drag.kind === 'creatorspin') { if (Math.abs(p.x - drag.x0) > 16 && G.menu && G.menu.kind === 'creator') G.menu.face = (G.menu.face + (p.x < drag.x0 ? 1 : 3)) % 4; drag = null; return; }
    if (drag && drag.kind === 'stylespin') { if (Math.abs(p.x - drag.x0) > 16 && G.menu && G.menu.kind === 'style') SS.spinStyle(G, p.x < drag.x0 ? 1 : -1); drag = null; return; }
    if (drag && drag.kind === 'groupbox') { if (G.group) { G.group.box = null; SS.groupBox(G, drag.a, drag.b); } drag = null; return; }
    if (drag && drag.kind === 'groupmove') { if (G.group) { var go = G.group.off || [0, 0]; G.group.off = null; if (go[0] || go[1]) SS.groupMove(G, go[0], go[1]); } drag = null; return; }
    if (drag && drag.kind === 'build') { drag = null; if (p.y > G.H - SS.TRAY_H[G.trayState()]) SS.buildCancel(G); else SS.buildDragEnd(G); return; }
    G.grabbed = false;
    if (drag && drag.kind === 'hold' && G.hold) {
      // let go to place it; if it doesn't fit, it slides back to the tray (or back where it was)
      if (p.y > G.H - SS.TRAY_H[G.trayState()]) cancelHold(true);
      else if (!placeHold()) cancelHold(true);
    }
    drag = null;
  }
  function onCancel() { if (drag && drag.kind === 'hold') cancelHold(true); if (drag && drag.kind === 'build') SS.buildCancel(G); drag = null; }
  function onPinch(g) { if (G.screen !== 'home' || G.menu) return; G.pinchAt = performance.now(); zoomAt(g.scale, g.mid); G.cam.x -= g.dx / G.cam.zoom; G.cam.y -= g.dy / G.cam.zoom; clampCam(); }
  // Hold to grab (spec 001, part G): press and hold a placed piece about half a second and it lifts, ready to drag; a long press
  // on empty floor offers Clear room. A quick tap still opens the piece's buttons, and a drag on the floor still slides the view.
  var press0 = null;
  function canGrab() { return G.screen === 'home' && !G.menu && !G.confirm && !G.hold && !G.build.on && !G.camera && !G.favUse && !G.copy && !G.group && !(G.mode === 'life' && G.trayState() === 'closed' && !G.gig && !G.away); }
  ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(function (ev) {
    cv.addEventListener(ev, function (e) {
      var r = cv.getBoundingClientRect(), p = { x: (e.clientX - r.left) * W0 / r.width, y: (e.clientY - r.top) * G.H / r.height };
      if (ev === 'pointerdown') {
        if (!canGrab() || uiHit(p) || p.y > G.viewBottom) { press0 = null; return; }
        var w = toWorld(p), pk = SS.pick(G.lastHits || [], w[0], w[1], { noAgents: true });
        press0 = { p: p, at: p, piece: pk && pk.piece, t0: performance.now(), id: e.pointerId };
        var mine = press0;
        setTimeout(function () {
          if (press0 !== mine || Math.hypot(mine.at.x - mine.p.x, mine.at.y - mine.p.y) > 5 || !canGrab()) return;
          if (mine.piece && G.W.byUid[mine.piece.uid]) { G.startMove(mine.piece); G.grabbed = true; aimHold(mine.at, false); }
          else if (!mine.piece) { var tl = tileAt(mine.p); G.longPressed = true; SS.clearRoom(G, G.floor, tl[0], tl[1]); }
        }, mine.piece ? 450 : 650);
      } else if (press0 && ev === 'pointermove') press0.at = p;
      else if (ev === 'pointerup' || ev === 'pointercancel') press0 = null;
    });
  });
  // raw touches for the cooking step games (hold, stir, chop), in canvas pixels
  ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach(function (ev) {
    cv.addEventListener(ev, function (e) {
      if (G.menu && G.menu.kind === 'creator' && ev === 'pointerdown') G.menu.downAt = performance.now();   // holding Random (creator.js)
      if (!G.menu || (G.menu.kind !== 'cook' && G.menu.kind !== 'chore')) return;
      var r = cv.getBoundingClientRect(), p = { x: (e.clientX - r.left) * W0 / r.width, y: (e.clientY - r.top) * G.H / r.height };
      if (G.menu.kind === 'chore') { SS.chorePointer(G, ev === 'pointerdown' ? 'down' : ev === 'pointermove' ? 'move' : 'up', p); return; }   // chores (chores.js)
      SS.cookPointer(G, ev === 'pointerdown' ? 'down' : ev === 'pointermove' ? 'move' : 'up', p);
    });
  });
  StudioGesture.attach(cv, { space: function () { return { w: W0, h: G.H }; }, down: onDown, tap: onTap, dragStart: onDragStart, drag: onDrag, dragEnd: onDragEnd, cancel: onCancel, pinch: onPinch, pinchEnd: snapZoom });

  // ---------- input: buttons ----------
  function press(k) {
    SS.snd.press(k, G);   // a soft tap (spec 013, part D)
    if (G.screen === 'gift') { if (k === 'a') openGift(); return; }
    if (G.screen === 'open') { if (k === 'a' || k === 'b') G.screen = 'title'; return; }
    if (G.screen === 'home-card') { if (k === 'a') homeCardGo(); return; }
    if (G.confirm) { var q = G.confirm, qn = q.options.length; if (k === 'left' || k === 'right') q.cur = qn > 2 ? (q.cur + (k === 'right' ? 1 : qn - 1)) % qn : 1 - q.cur; if (k === 'a') G.confirmPick(q.cur); if (k === 'b') G.confirmPick(0); return; }
    if (G.screen === 'title') { titlePress(k); return; }
    if (G.tip && SS.tipPress(G, k)) return;   // a first-time tip: A or B closes it; anything else works the screen under it (spec 011, part D)
    if (G.menu && G.menu.kind === 'guide') { SS.guidePress(G, k); return; }   // the Guide (guide.js)
    if (G.menu && G.menu.kind === 'settings') { SS.settingsPress(G, k); return; }   // Settings (ui.js)
    if (G.menu && G.menu.kind === 'book') { // pages with left and right, chapters with up and down, B closes (spec 007, part B)
      if (k === 'left') SS.bookTurn(G, -1); if (k === 'right') SS.bookTurn(G, 1); if (k === 'up') SS.bookTab(G, -1); if (k === 'down') SS.bookTab(G, 1);
      if (k === 'b') SS.closeBook(G); else if (k === 'start') G.menu = null; return;
    }
    if (G.menu && G.menu.kind === 'note') { if (k === 'a' || k === 'b') SS.closeNote(G); return; }
    if (G.menu && G.menu.kind === 'soon') { SS.soonPress(G, k); return; }   // the Coming soon board (spec 016)
    if (G.menu && G.menu.kind === 'fav') { SS.favPress(G, k); return; }
    if (G.menu && G.menu.kind === 'cook') { SS.cookPress(G, k); return; }
    if (G.menu && G.menu.kind === 'chore') { SS.chorePress(G, k); return; }
    if (G.menu && G.menu.kind === 'chores') { SS.choreListPress(G, k); return; }
    if (G.menu && G.menu.kind === 'reward') { SS.rewardPress(G, k); return; }
    if (G.menu && G.menu.kind === 'street') { SS.streetPress(G, k); return; }
    if (G.menu && G.menu.kind === 'board') { SS.boardPress(G, k); return; }
    if (G.menu && G.menu.kind === 'chalres') { SS.resultPress(G, k); return; }
    if (G.menu && G.menu.kind === 'gig') { SS.gigOfferPress(G, k); return; }
    if (G.menu && G.menu.kind === 'gigdone') { SS.gigDonePress(G, k); return; }
    if (G.menu && G.menu.kind === 'style') { SS.stylePress(G, k); return; }
    if (G.menu && G.menu.kind === 'creator') { SS.creatorPress(G, k); return; }
    if (G.menu && G.menu.kind === 'visit') { SS.visitPress(G, k); return; }
    if (G.menu && G.menu.kind === 'party') { SS.partyPress(G, k); return; }
    if (G.knock && !G.menu && SS.knockPress(G, k)) return;
    if (G.menu && G.menu.kind === 'people') { SS.peoplePress(G, k); return; }
    if (G.menu && G.menu.kind === 'movein') { SS.moveInPress(G, k); return; }
    if (G.camera && !G.menu && !G.confirm) { // the camera: A takes the picture, B closes, the D-pad slides the view
      if (G.camera.shot) { if (k === 'a' || k === 'b') G.camera = null; return; }
      if (k === 'a') SS.snap(G); else if (k === 'b' || k === 'start') G.camera = null; else if (k === 'select') G.cycleWalls(); else if (DIRS[k]) pan(k); return;
    }
    if (G.favUse && !G.menu && !G.confirm) { // a favorite picked: A fills (or saves) the room in the middle of the view, B cancels
      if (k === 'b') { SS.favCancel(G); return; } if (k === 'a') { SS.favTap(G, tileAt({ x: W0 / 2, y: (24 + G.viewBottom) / 2 })); return; } if (DIRS[k]) { pan(k); return; }
    }
    if (G.menu) {
      var m = G.menu;
      if (m.kind === 'start') { var nr = SS.MENU_ROWS.length; if (k === 'up') m.cur = (m.cur + nr - 1) % nr; if (k === 'down') m.cur = (m.cur + 1) % nr; if (k === 'a') G.menuPick(m.cur); if (k === 'b' || k === 'start') G.closeMenu(); }
      else if (m.kind === 'homes' && m.newLot) { if (k === 'up') m.lotCur = (m.lotCur + 2) % 3; if (k === 'down') m.lotCur = (m.lotCur + 1) % 3; if (k === 'a') { G.menu = null; SS.newLot(G, [16, 24, 32][m.lotCur]); } if (k === 'b') m.newLot = false; }
      else if (m.kind === 'homes') { var nh = SS.homeList(G).length + (G.mode === 'sandbox' ? 1 : 0); if (k === 'up') m.cur = (m.cur + nh - 1) % nh; if (k === 'down') m.cur = (m.cur + 1) % nh; if (k === 'a') G.homePick(m.cur); if (k === 'b') G.menu = { kind: 'start', cur: 2 }; if (k === 'start') G.closeMenu(); }
      else if (k === 'b' || k === 'a') G.menu = { kind: 'start', cur: 2 };
      return;
    }
    if (G.toastT && k === 'a' && !G.hold && !G.bubble) { G.toastT = null; return; }
    if (k === 'start') { G.openMenu(); return; }
    if (G.meters && k === 'b' && !G.bubble) { G.meters = null; return; }
    if (G.hunt && k === 'b') { G.hunt = null; G.toast('MAYBE LATER', 800); return; }
    if (G.bubble) { var b = G.bubble, nb = Math.max(1, b.actions.length); if (k === 'b') G.meters = null; if (k === 'left' || k === 'up') b.cur = (b.cur + nb - 1) % nb; if (k === 'right' || k === 'down') b.cur = (b.cur + 1) % nb; if (k === 'a') G.doBubble(b.cur); if (k === 'b') G.bubble = null; return; }
    if (G.build.on) { buildPress(k); return; }
    if (G.copy) { if (k === 'b' || k === 'start') { G.copy = null; return; } if (k === 'a') { var cm = toWorld({ x: W0 / 2, y: (24 + G.viewBottom) / 2 }), cpk = SS.pick(G.lastHits || [], cm[0], cm[1], { noAgents: true }); if (cpk && cpk.piece) SS.copyPaste(G, cpk.piece); return; } if (DIRS[k]) { pan(k); return; } }   // A pastes onto the piece in the middle of the view
    if (G.group) { // a group: the D-pad moves it a tile, Select turns it, A or B is done
      if (G.group.stage === 'got' && DIRS[k]) { var D1 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k], dv = SS.vdirInv(D1[0], D1[1]); SS.groupMove(G, dv[0], dv[1]); return; }
      if (k === 'select' && G.group.stage === 'got') { SS.groupMove(G, 0, 0, true); return; }
      if (k === 'a' || k === 'b') { G.group = null; return; } if (DIRS[k]) { pan(k); return; }
    }
    if (G.hold) { if (k === 'a') placeHold(); else if (k === 'b') cancelHold(false); else if (k === 'select') turnHold(); else if (DIRS[k]) moveHold(k); return; }
    if (G.focus === 'cards') {
      var T = G.tray, list = G.catalogList(T.tab).items;
      if (k === 'left') T.cur = Math.max(0, T.cur - 1); if (k === 'right') T.cur = Math.min(list.length - 1, T.cur + 1);
      if (k === 'up' || k === 'down') { var TB = SS.catalogTabs(G), ti = TB.indexOf(T.tab); T.tab = TB[(ti + (k === 'down' ? 1 : TB.length - 1)) % TB.length]; T.cur = 0; }
      T.page = Math.floor(T.cur / SS.catalogPer(T.tab));
      if (k === 'a' && list[T.cur]) { G.focus = null; G.takeCard(list[T.cur]); }
      if (k === 'b') G.focus = null;
      return;
    }
    var sel = G.sel && G.W.byUid[G.sel];
    if (sel) { if (k === 'select') turnPiece(sel); if (k === 'b') { if (G.paint) G.paint = null; else G.deselect(); } if (k === 'a') G.deselect(); if (DIRS[k]) pan(k); return; }
    if (k === 'select') { G.turnHome(); return; }   // nothing picked: Select turns the home (spec 001, part B)
    var playing = G.mode === 'life' && G.trayState() === 'closed' && !G.gig && !G.away;
    if (playing && DIRS[k]) { stepSarah(k); return; }
    if (playing && k === 'a') { nearbyBubble(); return; }
    if (k === 'a' && G.trayState() === 'catalog') { G.focus = 'cards'; G.tray.cur = G.tray.page * (G.tray.tab === 'yseeds' || G.tray.tab === 'ypots' ? 6 : 8); return; }
    if (k === 'b' && G.mode === 'life' && G.tray.open) { G.toggleTray(); return; }
    if (DIRS[k]) pan(k);
  }
  var DIRS = { up: 1, down: 1, left: 1, right: 1 };
  // buttons while building: A starts a room box (or a wall line) on the tile in the middle of the view, the D-pad stretches it
  // and A builds it, B cancels. A picked wall moves with the D-pad; B lets it go. Select turns the home, B leaves Build.
  function buildPress(k) {
    var B = G.build, mid = { x: W0 / 2, y: (24 + G.viewBottom) / 2 };
    if (B.drag) {
      if (k === 'a') SS.buildDragEnd(G); else if (k === 'b') SS.buildCancel(G);
      else if (DIRS[k]) { var D0 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k], d = SS.vdirInv(D0[0], D0[1]), dr = B.drag;
        dr.b = [dr.b[0] + d[0], dr.b[1] + d[1]]; dr.cb = [dr.cb[0] + d[0], dr.cb[1] + d[1]]; SS.buildDrag(G, [dr.b[0], dr.b[1], dr.cb[0], dr.cb[1]]); }
      return;
    }
    if (B.wall) { if (DIRS[k]) { SS.wallPress(G, k); return; } if (k === 'b') { B.wall = null; return; } if (k === 'a') { SS.eraseWall(G); return; } }
    if (k === 'select') { G.turnHome(); return; }
    if (k === 'a' && (B.tool === 'room' || B.tool === 'wall')) { SS.buildDragStart(G, tileAt(mid)); return; }
    if (k === 'a' && B.tool === 'erase') { var w = toWorld(mid); SS.buildTap(G, w, tileAt(mid)); return; }
    if (k === 'b') { SS.leaveBuild(G); return; }
    if (DIRS[k]) pan(k);
  }
  function pan(k) { var D = { up: [0, -12], down: [0, 12], left: [-12, 0], right: [12, 0] }[k]; G.cam.x += D[0] / G.cam.zoom; G.cam.y += D[1] / G.cam.zoom; clampCam(); }
  function stepSarah(k) { // the D-pad walks her a tile at a time (up is toward the back, down toward the front)
    var s = G.people.sarah; if (s.path.length > 1) return;
    SS.stopActions(G);
    var D0 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k], D = SS.vdirInv(D0[0], D0[1]), st = s.tile(), nx = st.x + D[0], ny = st.y + D[1];
    if (!G.W.walkable(st.f, nx, ny) || G.W.wallBetween(st.f, st.x, st.y, nx, ny)) {
      // the stairs: step onto them from their foot or head
      var up = G.W.stairs.filter(function (q) { return q.floor === st.f && q.from[0] === st.x && q.from[1] === st.y && q.tiles[0][0] === nx && q.tiles[0][1] === ny; })[0];
      var dn = G.W.stairs.filter(function (q) { return q.floor + 1 === st.f && q.to[0] === st.x && q.to[1] === st.y; })[0];
      if (up) SS.walkSarah(G, st.f + 1, up.to[0], up.to[1]); else if (dn && G.W.wellAt(st.f, nx, ny)) SS.walkSarah(G, st.f - 1, dn.from[0], dn.from[1]);
      else { s.flip = (D[0] - D[1]) < 0; s.back = (D[0] + D[1]) < 0; }
      return;
    }
    SS.walkSarah(G, st.f, nx, ny);
  }
  function nearbyBubble() {
    var s = G.people.sarah, st = s.tile(), W = G.W;
    var p = W.pieces.filter(function (q) { return W.def(q).use && W.floorOf(q) === st.f && W.useTiles(q).some(function (u) { return u[0] === st.x && u[1] === st.y; }); })[0];
    if (p) { var q = SS.vp(st.x + .5, st.y + .5, st.f * FH + 30), sc = toScreen(q[0], q[1]); openBubble({ piece: p }, sc); }
  }
  StudioInput.start({ press: press });

  // ---------- the title ----------
  function openGift() { if (G.giftAnim) return; G.giftAnim = performance.now(); SS.snd.fx('gift', true); }
  function titleRows() {
    var rows = [];
    var last = SS.lastMode(); if (last) rows.push({ k: 'continue', label: 'CONTINUE', right: last === 'life' ? 'LIFE · ' + SS.weekday(new Date()) : 'SANDBOX' });
    // a short grey line under each mode (first-20-minutes Job 3; Designer drafts Keegan can change)
    rows.push({ k: 'sandbox', label: 'SANDBOX', sub: 'Design anything. Everything\'s free.' }, { k: 'life', label: 'LIFE', sub: 'Your days together, on the real clock.' }, { k: 'challenges', label: 'CHALLENGES', sub: 'Design jobs for a small reward.' });
    return rows;
  }
  // where the title's cursor starts: on the very first open (no save yet) on LIFE, where Christmas morning happens; after
  // that on Continue (first-20-minutes Job 3)
  function titleStart(rows) { if (SS.lastMode()) return 0; for (var i = 0; i < rows.length; i++) if (rows[i].k === 'life') return i; return 0; }
  SS.titleStart = function () { var rows = titleRows(); return rows[titleStart(rows)].k; };   // for the checks: the row the cursor starts on
  function titlePick(r) {
    if (r.k === 'continue') openMode(SS.lastMode());
    else if (r.k === 'challenges') SS.openChallenges(G);   // spec 010 (challenges.js)
    else openMode(r.k);
  }
  function titlePress(k) {
    var rows = titleRows(); if (G.titleCur === null) G.titleCur = titleStart(rows);
    if (G.reminder) { if (k === 'left' || k === 'right') G.reminder.cur = 1 - G.reminder.cur; if (k === 'a') reminderPick(G.reminder.cur); if (k === 'b') reminderPick(1); return; }
    if (k === 'up') G.titleCur = (G.titleCur + rows.length) % (rows.length + 1);
    if (k === 'down') G.titleCur = (G.titleCur + 1) % (rows.length + 1);
    if (G.titleCur > rows.length) G.titleCur = 0;
    if (k === 'a') { if (G.titleCur === rows.length) importSave(); else titlePick(rows[G.titleCur]); }
  }
  function reminderPick(i) { if (i === 0) backup(); else SS.notNow(); G.reminder = null; }
  // ---------- add me to your Home Screen (January safety, Job 1) ----------
  // On an iPhone or iPad, Safari keeps a page's save apart from the same page opened from a Home Screen icon (WebKit bug
  // 181849), and wipes it after 7 days without a visit. So in Safari, before the first-open gift, a card asks her to add the
  // game to her Home Screen and open it from the icon. With a save here already it asks once a day, and says the two are kept
  // apart. Its one button goes on and doesn't ask again this visit. Never from the icon, off Apple devices, or in the checks.
  function homeCardWanted() {
    if (window.SS_CHECK_NOHOME || /[?&]test\b/.test(location.search)) return null;
    var ua = navigator.userAgent || '', apple = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    if (!apple || navigator.standalone === true) return null;
    try { if (sessionStorage.getItem(SS.PRE + 'here') === '1') return null; } catch (e) {}
    if (!SS.hasAnySave() && !SS.giftOpened()) return 'fresh';
    return SS.store.get('homeAsk') === SS.now().toDateString() ? null : 'again';
  }
  function homeCardGo() {
    try { sessionStorage.setItem(SS.PRE + 'here', '1'); } catch (e) {}
    G.screen = G.homeNext || (SS.giftOpened() ? 'title' : 'gift'); G.homeCard = null;
    if (G.screen === 'title' && SS.wantsBackup()) G.reminder = { cur: 0 };
  }
  SS.homeCardGo = homeCardGo;   // for the checks
  function wrapVt(s, maxW, size) { var out = [], cur = ''; s.split(' ').forEach(function (w) { var t2 = cur ? cur + ' ' + w : w; if (cur && SS.vtw(t2, size) > maxW) { out.push(cur); cur = w; } else cur = t2; }); if (cur) out.push(cur); return out; }
  function shareIcon(x, y, col) {   // the Share button's square with the arrow, drawn in code
    var R = SS.R; R(x, y + 4, 1, 7, col); R(x + 8, y + 4, 1, 7, col); R(x, y + 10, 9, 1, col); R(x, y + 4, 3, 1, col); R(x + 6, y + 4, 3, 1, col);
    R(x + 4, y, 1, 8, col); R(x + 3, y + 1, 3, 1, col); R(x + 2, y + 2, 1, 1, col); R(x + 6, y + 2, 1, 1, col);
  }
  function drawHomeCard(H, t) {
    var A = SS.titleArt; A.use(c); SS.use(c);
    var W = W0; A.setSeason(SS.now()); A.sky(W, H, t, 1); A.moon(W - 34, 62, 9); A.street(W, H, t, H - 100, H - 250); A.titleText(W, 14);
    SS.use(c);
    var again = G.homeCard === 'again', w = 224, x = 8, P = SS.P, tx = x + 12, tw = w - 24;
    var intro = wrapVt(again ? 'Your game here and on the icon are kept apart. Make a backup in the menu to move it.' : 'So your game is always saved, open it from an icon:', tw, 12);
    var steps = [wrapVt('1. Tap Share (the square with the arrow)', tw - 14, 12), wrapVt('2. Tap Add to Home Screen', tw, 12), wrapVt('3. Open Sarah\'s Sim from the new icon', tw, 12)];
    var lh = SS.BIG ? 14 : 11, n = intro.length + steps.reduce(function (a, q) { return a + q.length; }, 0);
    var h = 34 + intro.length * lh + 6 + (n - intro.length) * lh + 4 * 3 + 34, y = Math.max(74, Math.round((H - h) / 2) + 20);
    SS.frame(x, y, w, h);
    SS.txt('ADD ME TO YOUR', x + w / 2, y + 8, P.ink, 7, 'center'); SS.txt('HOME SCREEN', x + w / 2, y + 18, P.rose, 7, 'center');
    SS.R(x + 6, y + 29, w - 12, 1, P.trayEdge);
    var yy = y + 34;
    intro.forEach(function (l) { SS.vt(l, tx, yy, P.ink, 12); yy += lh; }); yy += 6;
    steps.forEach(function (st, i) { st.forEach(function (l, j) { SS.vt(l, tx, yy, P.soft, 12); if (i === 0 && j === 0) shareIcon(tx + SS.vtw(l, 12) + 4, yy, P.rose); yy += lh; }); yy += 4; });
    var label = again ? 'KEEP PLAYING HERE' : 'PLAY HERE ANYWAY', bw = SS.tw(label, 5) + 16, bx = Math.round(x + (w - bw) / 2), by = y + h - 24;
    SS.R(bx, by, bw, 15, P.cell); SS.R(bx, by + 14, bw, 1, P.trayEdge); SS.txt(label, x + w / 2, by + 5, P.soft, 5, 'center');
    SS.hit(G, bx - 6, by - 3, bw + 12, 21, homeCardGo);
  }
  function drawTitle(H, t) {
    var A = SS.titleArt; A.use(c); SS.use(c);
    var W = W0;
    A.setSeason(SS.now());   // the scene follows the real date (bible, Title and cover)
    A.sky(W, H, t, 1); A.moon(W - 34, 62, 9);
    var gy = G.screen === 'open' ? H - 70 : H - 100;
    A.street(W, H, t, gy, gy - 150); A.weather(W, H, t, 80, true);
    A.titleText(W, 14);
    if (G.screen === 'open') {
      for (var i = 0; i < 16; i++) { var x = (A.rnd(i + 200) * W), y = (A.rnd(i + 300) * H * .6 + t * 3) % (H * .7); A.R(x, y, 2, 3, i % 3 ? A.P.gold : A.P.rose); }
      var X = window.SS_PRIVATE.christmas, bx = 12, by = H - 62, bw = W - 24, bh = 52;
      A.R(bx, by, bw, bh, 'rgba(255,246,234,.97)'); A.R(bx, by + bh - 1, bw, 1, A.P.trayEdge); c.strokeStyle = A.P.rose; c.strokeRect(bx + .5, by + .5, bw - 1, bh - 1);
      X.lines.slice(0, 2).forEach(function (l, k) { A.txt(l.toUpperCase(), bx + 10, by + 9 + k * 11, A.P.ink, 7); });
      A.heart(bx + 12 + SS.tw(X.lines[X.lines.length - 1].toUpperCase(), 7), by + 9 + (Math.min(2, X.lines.length) - 1) * 11, A.P.rose);
      A.txt('LOVE, ' + X.sign.toUpperCase(), bx + bw - 10, by + 33, A.P.soft, 6, 'right');
      A.txt('TAP TO GO IN', bx + bw / 2, by + bh - 9, A.P.roseSh, 5, 'center');
      return;
    }
    // the menu card: Continue (when there's a save), Sandbox, Life, Challenges and the small Import a save link
    var rows = titleRows(); if (G.titleCur === null) G.titleCur = titleStart(rows);
    // each mode's line shows under it; on a short screen (320 x 480) only the line of the row under the cursor
    var all = H >= 360, subOn = function (r, i) { return r.sub && (all || i === G.titleCur); };
    var mw = 196, mx = (W - mw) / 2, rh = 15, sh = 10, rowY = [], tot = 0;
    rows.forEach(function (r, i) { rowY.push(tot); tot += rh + (subOn(r, i) ? sh : 0); });
    var my = H - 8 - tot - 20;
    A.R(mx, my, mw, tot + 20, 'rgba(255,246,234,.96)'); A.R(mx, my + tot + 19, mw, 1, A.P.trayEdge); c.strokeStyle = A.P.rose; c.strokeRect(mx + .5, my + .5, mw - 1, tot + 19);
    rows.forEach(function (r, i) {
      var y = my + 4 + rowY[i], on = i === G.titleCur && !G.reminder, ex = subOn(r, i) ? sh : 0;
      if (ex) SS.vt(r.sub, mx + 20, y + rh - 3, A.P.soft, 10);
      if (on) { A.R(mx + 4, y, mw - 8, rh - 2, A.P.rose); A.R(mx + 4, y + rh - 3, mw - 8, 1, A.P.roseSh); A.heart(mx + 9, y + 4, '#fff'); }
      A.txt(r.label, mx + 20, y + 4, on ? '#fff' : A.P.ink, 7);
      if (r.right) A.txt(r.right, mx + mw - 9, y + 5, on ? '#ffe0e8' : A.P.soft, 5, 'right');
      SS.hit(G, mx + 4, y - 1, mw - 8, rh + ex, function () { G.titleCur = i; titlePick(r); });
    });
    var iy = my + tot + 8, on2 = G.titleCur === rows.length;
    A.txt('IMPORT A SAVE', W / 2, iy, on2 ? A.P.rose : A.P.soft, 5, 'center'); A.R(W / 2 - 32, iy + 6, 64, 1, on2 ? A.P.rose : A.P.soft);
    SS.hit(G, W / 2 - 40, iy - 4, 80, 13, function () { G.titleCur = rows.length; importSave(); });
    // the small speaker in the corner: all sound off or on (spec 013, part F)
    var off = SS.snd.off(), spx = W - 19, spy = 4;
    A.R(spx, spy, 15, 13, 'rgba(255,246,234,.92)'); c.strokeStyle = A.P.rose; c.strokeRect(spx + .5, spy + .5, 14, 12);
    SS.speaker(c, spx + 3, spy + 2, off ? A.P.soft : A.P.ink, off);
    SS.hit(G, spx - 6, 0, 25, 22, function () { SS.snd.toggleAll(); });
    // the backup reminder: a small card, one tap makes the file, Not now waits a month (bible, Saves, Reminders)
    if (G.reminder) {
      var rw = 200, rx = (W - rw) / 2, ry = 52, rh2 = 50;
      SS.frame(rx, ry, rw, rh2); SS.heart(rx + 8, ry + 7, A.P.rose); A.txt('MAKE A BACKUP?', rx + 19, ry + 7, A.P.ink, 7);
      SS.vt('Saves live on this phone. A file keeps them safe.', rx + 8, ry + 18, A.P.ink, 11);
      ['MAKE IT', 'NOT NOW'].forEach(function (o, i) { var bx = rx + 8 + i * 96; SS.btn(bx, ry + 32, 88, o, G.reminder.cur === i, 13); SS.hit(G, bx, ry + 30, 88, 17, function () { reminderPick(i); }); });
    }
  }

  // ---------- the home screen ----------
  function drawHome(H, t, now) {
    var W = G.W, trayH = SS.TRAY_H[G.trayState()];
    G.viewBottom = H - trayH;
    // outside the room: the sky by the clock, with the snowy ground, streets and rowhouses around the lot (spec 001 part B; sky.js;
    // Dec 10 Job 9), and gentle snow (look-iso-v1). At night it's the old warm dark backdrop
    G.cam.fit(W0, H); SS.drawSky(c, G, W0, H);
    if (G.look.snow) for (var i = 0; i < 26; i++) { var sx = (i * 37 + t * (i % 3 + 1)) % W0, sy = (i * 53 + t * 2 * (1 + i % 2)) % (H - trayH); c.fillStyle = 'rgba(255,255,255,' + (.25 + (i % 3) * .15) + ')'; c.fillRect(sx, sy, 1 + (i % 4 === 0), 1 + (i % 4 === 0)); }
    // the world, drawn at 1x then zoomed with crisp pixels
    var glows = [], ghost = null;
    if (G.hold) {
      var Hd = G.hold, cd = candOf(Hd), d = SS.DEF[Hd.inst.id];
      if (cd.x !== undefined && d.kind !== 'wall' && !cd.host) { var sz = W.size(d, Hd.r), tl = []; var n0 = d.kind === 'small' ? 1 : Math.ceil(sz[0] - 1e-6), n1 = d.kind === 'small' ? 1 : Math.ceil(sz[1] - 1e-6); for (var x = 0; x < n0; x++) for (var y = 0; y < n1; y++) tl.push([cd.x + x, cd.y + y]); glows.push({ tiles: tl, ok: Hd.ok }); }
      ghost = ghostItem(Hd, t);
    }
    G.cam.fit(W0, H); G.worldCanvas = world;
    // the room a favorite will fill (or be saved from) glows: the one in the middle of the view (spec 001, part E)
    if (G.favUse) { var mt = tileAt({ x: W0 / 2, y: (24 + G.viewBottom) / 2 }), RM = SS.roomAt(G, G.floor, mt[0], mt[1]); if (RM) glows.push({ tiles: RM.tiles.map(function (k) { return k.split(',').map(Number); }), ok: true }); }
    if (G.group) { // Move a group: the box she's dragging, then the group's tiles (shifted while she drags them)
      if (G.group.box) { var gb = G.group.box, gt = []; for (var gx = Math.min(gb[0][0], gb[1][0]); gx <= Math.max(gb[0][0], gb[1][0]); gx++) for (var gy = Math.min(gb[0][1], gb[1][1]); gy <= Math.max(gb[0][1], gb[1][1]); gy++) gt.push([gx, gy]); glows.push({ tiles: gt, ok: true }); }
      if (G.group.stage === 'got') { var go = G.group.off || [0, 0]; glows.push({ tiles: SS.groupTiles(G).map(function (q) { return [q[0] + go[0], q[1] + go[1]]; }), ok: true }); }
    }
    var selP = G.sel && W.byUid[G.sel];
    if (selP && !selP.wall && W.floorOf(selP) === G.floor) { var fs = W.foot(selP.host ? W.hostOf(selP) : selP), st = []; for (var sx2 = fs[0]; sx2 < fs[2]; sx2++) for (var sy2 = fs[1]; sy2 < fs[3]; sy2++) st.push([sx2, sy2]); glows.push({ tiles: st, sel: true }); }
    var src = G.cam.src(), zk = zoomArt(), so = { version: G.version + ':' + (G.hold ? G.hold.from : ''), floor: G.floor, walls: G.walls, t: t, look: G.look, agents: G.agents, glows: glows, ghost: ghost, sel: G.sel, ground: SS.groundOf(G) };
    // settled at 2x or 3x: the room at the zoom's own resolution, drawn straight into a view-sized canvas (spec 015 part A)
    if (zk) { if (zoomView.width !== W0 || zoomView.height !== H) { zoomView.width = W0; zoomView.height = H; } so.zoom = { z: zk, sx: src[0], sy: src[1] }; }
    var hits = SS.drawScene(zk ? zvc : wc, W, so);
    G.lastHits = hits; G.zoomArt = zk;
    c.imageSmoothingEnabled = false;
    if (zk) c.drawImage(zoomView, 0, 0); else c.drawImage(world, src[0], src[1], src[2], src[3], 0, 0, W0, H);
    if (G.turnAnim) turnAnim(now, H - trayH);
    if (G.camera) { SS.drawCamera(G, W0, H); return; }   // the camera: just the room, framed (spec 001, part E)
    // a soft ring where she tapped to walk
    if (G.tap && now - G.tap.t0 < 600 && G.tap.f === G.floor) { var tq = SS.vp(G.tap.x + .5, G.tap.y + .5, G.floor * FH), ts = toScreen(tq[0], tq[1]), k = (now - G.tap.t0) / 600; c.strokeStyle = 'rgba(255,255,255,' + (1 - k) + ')'; c.beginPath(); c.ellipse(ts[0], ts[1], (6 + k * 6) * G.cam.zoom, (3 + k * 3) * G.cam.zoom, 0, 0, 7); c.stroke(); }
    // chips over the held or selected piece
    if (G.hold && !(drag && drag.kind === 'hold')) {
      var gq = ghostScreen(G.hold), gs = toScreen(gq[0], gq[1] - 30);
      var sym = G.hold.ok ? '✓' : '✕';
      SS.drawChips(G, gs[0], Math.max(24, gs[1] - 10), [{ icon: 'turn', fn: turnHold }, { icon: 'OK', on: G.hold.ok, fn: function () { placeHold(); } }, { icon: 'away', fn: function () { cancelHold(false); } }]);
      markFit(gs[0] + 30, Math.max(24, gs[1] - 10), G.hold.ok);
    } else if (G.hold) { var gq2 = ghostScreen(G.hold), gs2 = toScreen(gq2[0], gq2[1] - 26); markFit(gs2[0], gs2[1], G.hold.ok); }
    var sel = G.sel && W.byUid[G.sel];
    if (sel && !G.paint) {
      var sw = selTop(sel), ss = toScreen(sw[0], sw[1]);
      var chips = []; if (W.def(sel).kind !== 'wall') chips.push({ icon: 'turn', fn: function () { turnPiece(sel); } });
      chips.push({ icon: 'move', fn: function () { G.startMove(sel); } }, { icon: 'away', fn: function () { G.putAway(sel); } });
      SS.drawChips(G, ss[0], Math.max(24, ss[1] - 18), chips);
    }
    // the hint line
    var hint = G.build.on ? '' : G.hold ? (G.hold.ok ? 'DRAG TO MOVE · TAP IT TO TURN · OK PLACES' : (G.hold.why === 'DOORWAY' ? 'KEEP DOORWAYS CLEAR' : G.hold.why === 'NEEDS A WINDOW' ? 'CURTAINS GO ON A WINDOW' : G.hold.why === 'STAIRS' ? 'KEEP THE STAIRS CLEAR' : G.hold.why === 'OUTDOORS' ? 'IT GOES OUTSIDE, IN THE YARD' : G.hold.why === 'NEEDS A BED' ? 'PLANT IT IN A BED OR A POT' : G.hold.why === 'SEASON' ? 'NOT ITS SEASON OUT HERE' : 'IT DOESN\'T FIT HERE'))
      : G.trayState() === 'catalog' ? (G.brush ? 'TAP OR DRAG TO PAINT THE GROUND' : G.yard ? 'DRAG A PIECE INTO THE YARD' : 'DRAG A PIECE INTO THE ROOM') : G.trayState() === 'closed' && G.mode === 'life' && !G.away && !G.gig ? 'TAP THE FLOOR TO WALK · TAP THINGS TO DO' : G.trayState() === 'closed' && G.gig ? 'DRAG A PIECE INTO THE ROOM' : G.sel ? (G.W.byUid[G.sel] && SS.DEF[G.W.byUid[G.sel].id].plant ? (G.mode === 'life' ? 'WATER IT · PICK OR CUT IT WHEN IT\'S READY' : 'TAP A STAGE TO GROW IT') : 'TAP A SWATCH · PAINT ANY PART') : '';
    if (hint && !G.menu) { SS.txt(hint, W0 / 2, H - trayH - 12, SS.backdropInk(), 5, 'center'); SS.tipAvoid(G, 'hint', 0, H - trayH - 15, W0, 12); }
    // the charger hunt's hint: a bouncing marker over the spot, the first time (spec 006, part D)
    SS.huntMarks(G).forEach(function (hm, i) {
      if (hm.f !== G.floor) return;
      var hp = hm.agent ? SS.vp(hm.agent.x, hm.agent.y, hm.f * FH + (hm.agent.z || 0) + 26) : selTop(hm.piece), hs = toScreen(hp[0], hp[1]), bob = Math.round(Math.sin(now / 200 + i * 1.7) * 2);
      var mx = Math.round(hs[0]), my = Math.round(hs[1] - 6 + bob);
      SS.R(mx - 5, my - 11, 11, 10, '#3b2430'); SS.R(mx - 4, my - 10, 9, 8, SS.P.rose); SS.txt('?', mx + 1, my - 9, '#fff', 6, 'center');
      SS.R(mx - 1, my - 2, 3, 2, SS.P.rose); SS.R(mx, my, 1, 2, SS.P.rose);
    });
    SS.drawChoreSparkles(G, toScreen);
    if (!G.build.on && !G.gig) SS.drawNoteGlows(G, toScreen, selTop);   // a note from Keegan, glowing softly (spec 007, part C)   // a chore ready on its spot (spec 005, part D)
    if (G.build.on) { SS.drawBuildOver(G, toScreen); if (!G.build.drag && !G.build.wall && !G.menu) SS.txt(G.build.tool === 'room' ? 'DRAG A BOX TO MAKE A ROOM' : G.build.tool === 'wall' ? 'DRAG A LINE TO BUILD A WALL' : G.build.tool === 'erase' ? 'TAP WHAT TO ERASE' : '', W0 / 2, H - trayH - 12, SS.backdropInk(), 5, 'center'); }
    if (G.sleeping) sleepScene(H - trayH, now);
    if (G.gig) SS.drawGigBanner(G, W0); else if (G.copy) SS.drawCopyBanner(G, W0); else if (G.group) SS.drawGroupBanner(G, W0); else SS.drawTopBar(G, W0);   // a gig's banner takes the top bar's place (gig-v1)
    if (G.favUse) SS.drawFavBanner(G, W0, H);
    if (G.build.on && !G.gig) SS.drawBuildLabel(G);
    if (G.knock && !G.menu) SS.drawKnock(G, W0, H, toScreen);   // a visitor at the door
    if (G.party && !G.menu) SS.drawPartyOver(G, W0, H, toScreen);   // party guests knocking and chatting (party.js)
    SS.drawViewControls(G, W0, 24, H - trayH - 16);   // one place always: her action icons sit at the left (first-20-minutes Job 8)
    SS.drawTray(G, W0, H);
    SS.drawSearchCard(G, W0, H);   // the search card while she types (spec 014, part E; search.js)
    if (G.slideBack) slideBackAnim(now, H);
    if (G.bubble) SS.drawBubble2(G, W0, G.bubble);
    if (G.meters && G.mode === 'life') SS.drawMeters(G, G.bubble ? Math.max(G.bubbleRight || 0, W0 - 92) : 4, G.bubble ? G.bubbleTop + 2 : 40, G.meters);   // beside the bubble, as in cooking-v1
  }
  function markFit(x, y, ok) { if (ok) SS.check(x - 4, y + 2, '#8fd08c'); else SS.cross(x - 3, y + 2, '#e46f8b'); }
  function selTop(p) { var W = G.W, d = W.def(p), f = W.floorOf(p), Z = f * FH; if (p.wall) { var wp = W.wallPlace(p); return SS.vp(wp.x + (p.wall[2] === 'x' ? d.w / 2 : 0), wp.y + (p.wall[2] === 'y' ? d.w / 2 : 0), Z + wp.z + d.h); } if (p.host) { var pos = W.spotPos(W.hostOf(p), p.spot); return SS.vp(pos.x, pos.y, Z + pos.z + d.h + 6); } var ft = W.foot(p); return SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, Z + Math.min(60, d.h + 8)); }
  function ghostItem(Hd, t) {
    var W = G.W, cd = candOf(Hd), d = SS.DEF[Hd.inst.id], inst = Hd.inst, lift = 6 + Math.round(Math.sin(t / 2));
    var tmp = { uid: 'ghost', id: inst.id, r: Hd.r, sw: inst.sw, colors: inst.colors, pats: inst.pats, props: inst.props, lit: inst.lit };
    var place, wx, wy, wz;
    if (cd.wall) { var wp = W.wallPlace({ id: inst.id, wall: cd.wall, side: cd.side }); place = { rot: wp.rot }; wx = wp.x; wy = wp.y; wz = wp.z; tmp.wall = cd.wall; tmp.side = cd.side; }
    else if (cd.host) { var pos = W.spotPos(W.byUid[cd.host], cd.spot); place = { rot: Hd.r }; wx = pos.x - .5; wy = pos.y - .5; wz = pos.z + 3; }
    else if (cd.x !== undefined) { place = { rot: Hd.r }; wx = cd.x; wy = cd.y; wz = lift; if (d.kind === 'rug') wz = 2; }
    else return null;
    var vq = SS.vplace(wx, wy, place.rot, d.w, d.d), sz = W.size(d, place.rot);   // drawn in the view's turn (view.js)
    var sp = SS.pieceSprite(tmp, null, t, { rot: vq.rot }), vb = SS.vrect(wx, wy, wx + (cd.wall ? .2 : sz[0]), wy + (cd.wall ? .2 : sz[1]));
    return { f: Hd.f, item: function (Z) {
      var q = I.p(vq.x, vq.y, Z + wz);
      return { kind: 'ghost', x0: vb[0], x1: vb[2], y0: vb[1], y1: vb[3], z0: Z + wz, z1: Z + wz + d.h, draw: function (cc) { cc.globalAlpha = Hd.ok ? .92 : .6; cc.drawImage(sp.cv, Math.round(q[0] - sp.ox), Math.round(q[1] - sp.oy)); cc.globalAlpha = 1; } };
    } };
  }
  function slideBackAnim(now, H) { // a piece that didn't fit slides back to the tray
    var S = G.slideBack, k = (now - S.t0) / 300; if (k >= 1) { G.slideBack = null; return; }
    var th = SS.thumb(S.inst.id, S.inst.sw), x = S.from[0] + (W0 / 2 - S.from[0]) * k, y = S.from[1] + (H - 30 - S.from[1]) * k;
    c.globalAlpha = 1 - k * .6; c.drawImage(th, Math.round(x - th.width / 2), Math.round(y - th.height / 2)); c.globalAlpha = 1;
  }
  function sleepScene(h, now) { // Sleep: the screen fades to a cozy sleeping scene (spec 006, part B, Sleep)
    var k = Math.min(1, ((G.act && G.act.t) || 0) / 2);
    c.fillStyle = 'rgba(28,22,48,' + (.65 * k) + ')'; c.fillRect(0, 0, W0, h);
    c.globalAlpha = k;
    c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(W0 / 2 + 50, 60, 8, 0, 7); c.fill(); c.fillStyle = 'rgba(28,22,48,1)'; c.beginPath(); c.arc(W0 / 2 + 54, 57, 7, 0, 7); c.fill();
    for (var i = 0; i < 14; i++) { var tw = (Math.floor(now / 400) + i) % 5 === 0; c.fillStyle = tw ? '#fff' : 'rgba(255,241,226,.6)'; c.fillRect(Math.round(SS.rnd(i) * W0), Math.round(30 + SS.rnd(i + 9) * (h - 80)), 1, 1); }
    SS.txt('SWEET DREAMS', W0 / 2, h / 2 - 4, '#fff1e2', 8, 'center');
    var zz = Math.floor(now / 500) % 3; SS.txt('z z z'.slice(0, 1 + zz * 2), W0 / 2, h / 2 + 10, 'rgba(255,241,226,.8)', 6, 'center');
    c.globalAlpha = 1;
  }

  // ---------- the loop ----------
  var clock = StudioClock.make(), lastT = performance.now(), lastSecond = 0, lastDraw = 0;
  // one frame; any error in it is caught by loop(), so the next frame always comes (Keegan, Dec 11: the game froze for good
  // after leaving Style on his phone; a single error in a frame used to stop every frame after it)
  var lastErrAt = -1e9;
  function loop(now) {
    try { frame(now); } catch (e) {
      try { if (G.c && G.c.setTransform) G.c.setTransform(1, 0, 0, 1, 0, 0); } catch (e2) {}
      var msg = String((e && e.message) || e).slice(0, 90), where = String((e && e.stack) || '').split('\n').slice(0, 3).join(' | ').slice(0, 300);
      try { localStorage.setItem('ss.lastError', JSON.stringify({ at: new Date().toISOString(), msg: msg, where: where, screen: G.screen, menu: G.menu && G.menu.kind })); } catch (e3) {}
      if (now - lastErrAt > 8000) { lastErrAt = now; try { G.toast('SOMETHING WENT WRONG', 6000, msg + ' (send Keegan a screenshot)'); } catch (e4) {} }
      if (window.console) console.error(e);
    }
    requestAnimationFrame(loop);
  }
  function frame(now) {
    var n = clock.ticks(now);
    var dt = Math.min(.1, (now - lastT) / 1000); lastT = now;
    if (n && now - lastDraw >= 30) {
      lastDraw = now;
      var t = G.t = Math.floor(now / 250);
      G.hits = []; G.tipAvoid = [];
      SS.use(c); c.setTransform(G.K, 0, 0, G.K, 0, 0); c.imageSmoothingEnabled = false;
      var H = G.H;
      if (G.screen === 'gift') {
        var k = G.giftAnim ? Math.min(1, (now - G.giftAnim) / 1100) : 0;
        SS.titleArt.use(c); SS.titleArt.gift(W0, H, t, k);
        if (k > .55) { c.fillStyle = 'rgba(255,246,234,' + Math.min(1, (k - .55) * 2.2) + ')'; c.fillRect(0, 0, W0, H); }
        if (k >= 1) { SS.markGift(); G.screen = 'open'; G.giftAnim = null; }
      } else if (G.screen === 'home-card') drawHomeCard(H, t);
      else if (G.screen === 'open' || G.screen === 'title') drawTitle(H, t);
      else {
        if (now - lastSecond > 1000) {
          lastSecond = now; G.look = SS.look(SS.now(), G.mode); if (G.mode === 'life') lampPhase(false);
          var today = SS.now().toDateString() + SS.now().getHours(); if (G._bookDay !== today) { var opened = G._bookDay === null; G._bookDay = today; if (!opened && !G.gig && !G.away) SS.applyHolidays(G); SS.bookDay(G); }   // dated moments (spec 007)
          // the holidays' day follows the clock while she plays, not only when the home opens: past midnight into Christmas the
          // gifts and the note come, and 5 PM on Christmas Eve hangs the stockings (bug round A2, Dec 8). Each day's dressing
          // still comes once (its key in the save)
          if (!G.gig && !G.away) { SS.bookTick(G); SS.treeNoteWaits(G); SS.newYearTick(G); }   // midnight on New Year's Eve (dates Job 3)
          SS.rewardsCheck(G);   // the memory book's rewards (spec 007, part D)
          if (!G.gig) { SS.gardenTick(G); SS.gardenRain(G); }   // plants grow, thirst and rest; rain some spring and summer days (spec 005)
          SS.knockTick(G);
        }
        if (G.zoomTo) { G.cam.zoom += (G.zoomTo - G.cam.zoom) * .3; if (Math.abs(G.zoomTo - G.cam.zoom) < .01) { G.cam.zoom = G.zoomTo; G.zoomTo = null; } }
        if (!G.gig && !G.away) SS.updateAgents(G, dt);   // during a gig she's in their room; her home waits as it was
        if (G.menu && G.menu.kind === 'cook') SS.cookTick(G, dt);
        var sf = G.away ? G.sarahF : G.people.sarah.f; if (G.mode === 'life' && G.sarahF !== undefined && sf !== G.sarahF && sf !== G.floor && !(G.scene && G.scene.holdF !== undefined)) G.setFloor(sf); G.sarahF = sf;   // follow her up and down the stairs
        drawHome(H, t, now);
        if (SS.TG) SS.TG.drawScreen(G, c, W0, H);   // a together moment's fade to black, a text from him (together.js, moments.js)
        if (!G.menu && !(G.camera && G.camera.shot)) SS.drawPop(G, W0);   // a new memory book moment slides in at the top (spec 007, part A)
        if (G.rain && !G.menu) SS.drawRain(G, c, W0, H - SS.TRAY_H[G.trayState()], now);   // the soft shower (spec 005, part B)
        if (G.menu) SS.drawMenu(G, W0, H);
      }
      if (G.toastT && now > G.toastT.until) G.toastT = null;
      if (!G.toastT && G.toastQ.length) nextToast(now);
      if (G.toastT) SS.drawToast(G, W0, H, G.toastT);
      if (G.toastNow) { if (performance.now() < G.toastNow.until) SS.drawToast(G, W0, H, G.toastNow); else G.toastNow = null; }
      if (G.screen === 'home') { SS.guideTick(G, now); if (G.tip) SS.drawTip(G, W0, H, now); } else G.tip = null;   // first-time tips (guide.js)
      if (G.confirm) SS.drawConfirm(G, W0, H, G.confirm);
      SS.searchSync(G);   // the search box follows its card, and goes with it (search.js)
      try { SS.snd.tick(G); } catch (e) {}   // music and sounds (spec 013; music.js): never in the way of the game
    }
  }

  // a save that didn't fit (the phone's space for the page is full): the last copy that did is kept, and she's told gently,
  // at most once a minute (Dec 1 sweep; SS.store.set, save.js)
  var warnedAt = -1e9;
  SS.saveFailed = function () {
    if (performance.now() - warnedAt < 60000) return; warnedAt = performance.now();
    G.toast('NO ROOM TO SAVE', 4200, 'The phone is out of space for the game, so this last change isn\'t kept yet. Everything saved before it is safe.');
  };
  // save on close (studio-bible/saves.md)
  window.addEventListener('pagehide', function () { if (G.screen === 'home' && G.save) G.changed(true); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && G.screen === 'home' && G.save) G.changed(true); });

  // ---------- start ----------
  // the PixelLab pictures decode first (spec 012, part B): the gift and the title wait for them; with no pictures this is at once
  SS.beforeUpdate();   // a new build copies her save first, before anything changes (January safety, Job 5)
  setTimeout(function () { if (SS.soonSend) SS.soonSend(); }, 0);   // her private copy sends hearts that didn't go last time (spec 016, part D2)
  SS.loadAll(); SS.BIG = SS.bigText();   // Bigger text is kept for the whole game
  fit();
  if (!SS.giftOpened()) G.screen = 'gift';
  else G.screen = 'title';
  G.homeCard = homeCardWanted(); if (G.homeCard) { G.homeNext = G.screen; G.screen = 'home-card'; if (G.homeCard === 'again') SS.store.set('homeAsk', SS.now().toDateString(), true); }
  StudioArt.ready.then(function () {
    if (G.screen === 'title' && !G.mode) { if (SS.wantsBackup()) G.reminder = { cur: 0 }; if (window.Studio && Studio.continued && SS.lastMode()) openMode(SS.lastMode()); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { SS.forgetAll && SS.forgetAll(); });
    requestAnimationFrame(loop);
  });
  G.openMode = openMode;   // for the checks
  G.backup = backup;   // the Guide's Try it on Backups
  // the Guide's pictures (spec 011, part B): the screen drawn live by the game's own drawing code onto a canvas of its own,
  // with setup(G) changing what's shown for this one picture; every field it touches is put back after, so nothing she sees,
  // and nothing saved, changes. Returns the canvas (240 x G.H).
  G.renderShot = function (setup) {
    var oc = document.createElement('canvas'); oc.width = W0; oc.height = G.H; var oc2 = oc.getContext('2d');
    var keep = {}, k; for (k in G) keep[k] = G[k];
    var tray = JSON.stringify(G.tray), build = JSON.stringify(G.build), cam = { x: G.cam.x, y: G.cam.y, zoom: G.cam.zoom }, vk = SS.view.k;
    var c0 = c, seeNew = SS.seeNew, store = SS.store.set, saveMode = SS.writeMode, ok = true;
    c = oc2; G.c = oc2; G.hits = []; SS.seeNew = function () {}; SS.store.set = function () { return true; }; SS.writeMode = function () {};
    try { SS.use(oc2); oc2.imageSmoothingEnabled = false; if (setup) setup(G); drawHome(G.H, G.t, performance.now()); if (G.menu) SS.drawMenu(G, W0, G.H); }
    catch (e) { ok = false; }
    finally {
      c = c0; SS.seeNew = seeNew; SS.store.set = store; SS.writeMode = saveMode; SS.view.k = vk;
      for (k in G) if (!(k in keep)) delete G[k];
      for (k in keep) G[k] = keep[k];
      var t0 = JSON.parse(tray), b0 = JSON.parse(build); for (k in G.tray) delete G.tray[k]; for (k in t0) G.tray[k] = t0[k]; for (k in G.build) delete G.build[k]; for (k in b0) G.build[k] = b0[k];
      G.cam.x = cam.x; G.cam.y = cam.y; G.cam.zoom = cam.zoom; G.version = (G.version || 0) + 1;
      SS.use(c);
    }
    return ok ? oc : null;
  };
  G.cancelHold = function (back) { if (G.hold) cancelHold(back); };
})();
