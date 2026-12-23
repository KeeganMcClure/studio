// Sarah's Sim: the Guide and first-time tips (spec 011; bible, Play, Guide; mockups/guide-v1).
//   Part A, the contents: Try this next (three things she hasn't done yet, for the mode she's in), the 16 topic tiles (they
//   scroll on a short screen) and the TIPS switch. Part B, a topic page: a picture of the real screen drawn live by the game's
//   own drawing code (G.renderShot, game.js) and cropped to what the page talks about, the steps, one tip, page arrows and
//   dots (swipe too), and TRY IT, hidden where that place isn't open. Part C, Try this next: memory book moments where one
//   already tracks an item; the rest are kept in ss.guide. Part D, first-time tips: one short card the first time she opens a
//   screen, pointing at the thing to touch. Any tap closes it and the screen under it keeps working.
//   ss.guide (kept once for the whole game, like favorites): { tips: true|false, seen: {screen: 1}, done: {mode: [item ids]} }
//   An older save with no ss.guide reads as tips on, none seen, nothing done (studio-bible/saves.md).
// The words are the spec's Claude draft, checked against the build: where a button's name or place differs, the page uses
// the build's words (changelog, Dec 4, 2026). No page, tip or Try line ever says where Keegan's notes are hidden.
(function () {
  var P = SS.P, R = function (x, y, w, h, c) { SS.R(x, y, w, h, c); }, txt = function () { SS.txt.apply(null, arguments); };

  // ---------- the save ----------
  var GS = null;
  SS.guideState = function () {
    if (GS) return GS;
    var s = SS.store.get('guide'); try { GS = s ? JSON.parse(s) : null; } catch (e) { GS = null; }
    GS = GS && typeof GS === 'object' ? GS : {};
    if (GS.tips === undefined) GS.tips = true; GS.seen = GS.seen || {}; GS.done = GS.done || {};
    return GS;
  };
  function save() { SS.store.set('guide', JSON.stringify(SS.guideState())); }
  SS.forgetGuide = function () { GS = null; if (SS.G) SS.G.tip = null; };   // after an import, read it again
  SS.setTips = function (on) { var g = SS.guideState(); g.tips = !!on; if (on) g.seen = {}; save(); };   // on again: every tip once more

  // ---------- the 16 topics (part B) ----------
  // shot: how the live screen is set up for the picture (G.renderShot); at: the spot the picture is centered on
  function homeShot(G) { G.menu = null; G.bubble = null; G.meters = null; G.tip = null; }
  var T = [
    { id: 'around', name: 'GETTING AROUND', icon: 'around', label: 'THE VIEW BUTTONS',
      steps: ['Pinch to zoom, and slide with two fingers.', 'The walls button switches UP, CUT and DOWN, and TURN spins the home.', 'The 1, 2 and 3 buttons switch floors.', 'The menu button in the corner opens the menu.', 'SETTINGS in the menu sets the music and sound volume, and bigger text.'],
      tip: 'Lost Sarah? Tap her face in the top bar.',
      shot: homeShot, at: function (G, H) { return [240, 0]; },
      can: function (G) { return true; }, go: function (G) { G.menu = null; } },
    { id: 'decor', name: 'DECORATING', icon: 'decor', label: 'DRAG TO PLACE',
      steps: ['Tap HOME in the tray to open the catalog, then pick a tab.', 'Drag a card into the room. Green means it fits there.', 'Tap a placed piece to turn, move or put it away.', 'Pick a swatch, or PAINT to color each part.'],
      tip: 'Press and hold a piece to grab it. Undo takes back your last 10 changes.',
      shot: function (G) { homeShot(G); G.build.on = false; G.sel = null; G.tray.open = true; G.yard = null; G.tray.page = 0; if (SS.TABS.indexOf(G.tray.tab) < 0 && G.tray.tab !== 'recent') G.tray.tab = 'seating'; },
      at: function (G, H) { return [120, H - 96]; },
      can: function (G) { return !G.styleGig; }, go: function (G) { G.menu = null; if (G.build.on) SS.leaveBuild(G); G.deselect(); G.tray.open = true; } },
    { id: 'style', name: 'OUTFITS', icon: 'style', label: 'TAP TO TRY ON',
      steps: ['Tap a person in the room, or open People in the menu.', 'Pick a tab, then a piece to try it on.', 'Tap a piece she\'s wearing for swatches, PAINT PARTS and patterns.', 'The arrows spin her round to see the back.'],
      tip: 'EDIT PRINT writes your own words on a plain tee, front and back.',
      shot: function (G) { homeShot(G); SS.openStyle(G, 'sarah'); }, at: function (G, H) { return [120, H * .4]; },
      can: function (G) { return !G.away && !busy(G); }, go: function (G) { G.menu = null; SS.openStyle(G, 'sarah'); } },
    { id: 'people', name: 'NEW PEOPLE', icon: 'people', label: 'THE CREATOR',
      steps: ['In the menu, open People, then New person.', 'Pick each part from the tabs, or tap Random.', 'Sliders on the AGE tab fine-tune things like eyes and height.', 'Tap DONE to name them and dress them in Style.'],
      tip: 'Every hairstyle, body and outfit works for anyone.',
      shot: function (G) { homeShot(G); SS.openCreator(G); }, at: function (G, H) { return [120, H * .45]; },
      can: function (G) { return !G.away && !busy(G); }, go: function (G) { G.menu = null; SS.openCreator(G); } },
    { id: 'build', name: 'BUILDING', icon: 'build', label: 'THE BUILD TOOLS',
      steps: ['Tap BUILD in the tray.', 'Pick ROOM and drag a box to make a room.', 'Pick DOOR or WINDOW, then tap a wall.', 'FLOOR and PAPER dress a room you tap, and STAIRS join the floors.'],
      tip: 'In Sandbox, Homes in the menu has New lot for a fresh start.',
      shot: function (G) { homeShot(G); G.yard = null; G.sel = null; G.build.on = true; G.build.tool = 'room'; G.build.drag = null; G.build.wall = null; G.walls = 'cut'; },
      at: function (G, H) { return [120, H]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; SS.enterBuild(G); } },
    { id: 'yard', name: 'YARD & GARDEN', icon: 'yard', label: 'THE YARD',
      steps: ['Tap the YARD button, or the back door.', 'Lay out beds, paths, fences and a patio from the yard tabs.', 'Plant seeds in a bed. In Life they grow over real days.', 'In Life, tap WATER IT for anything that droops.'],
      tip: 'Plants never die. A thirsty one perks right up.',
      shot: function (G) { homeShot(G); }, pic: yardPic, at: function (G, H) { return [120, H * .45]; },
      can: function (G) { return !busy(G) && !!(G.W && SS.yardTiles && SS.yardTiles(G.W).length); }, go: function (G) { G.menu = null; if (G.build.on) SS.leaveBuild(G); if (!G.yard) SS.enterYard(G); } },
    { id: 'life', name: 'LIFE MODE', icon: 'life', label: 'DAY · TIME · COINS', life: true,
      steps: ['Life runs on your phone\'s real time and date.', 'Tap Sarah or Keegan to see what they can do together.', 'ENERGY, HUNGER and FUN fill as you do things.', 'Coins buy new pieces from the catalog.'],
      tip: 'Everything waits while you\'re away. Nothing goes wrong.',
      shot: function (G) { homeShot(G); if (G.mode !== 'life') { var ls = SS.modeSave('life'); G.mode = 'life'; G.save = Object.create(G.save); G.save.coins = ls && ls.coins !== undefined ? ls.coins : 500; G.queue = G.queue || []; G.act = null; G.away = null; } G.tray.open = false; G.sel = null; G.build.on = false; G.yard = null; if (G.centerCam) { G.centerCam(true); G.clampCam(); } },
      // the top bar on top, then the home in the middle of the view below it, not the backdrop (first-20-minutes Job 8)
      strip: 22, at: function (G, H) { return [110, (22 + H - SS.TRAY_H.closed) / 2]; },   // left of the view buttons
      can: function (G) { return G.mode === 'life' && !busy(G); }, go: function (G) { G.menu = null; } },
    { id: 'gigs', name: 'GIGS & CHORES', icon: 'gigs', label: 'CHORES', life: true,
      steps: ['Tap the desk for FIND A GIG. When someone knocks, tap LET IN.', 'Design what they ask for, then tap HAND IN.', 'A sparkle marks a chore that\'s ready. Tap it, then DO IT.', 'Gigs and chores pay coins.'],
      tip: 'SELL gives back every coin you paid for a piece.',
      shot: function (G) { homeShot(G); G.menu = { kind: 'chores', cur: 0 }; }, at: function (G, H) { return [120, H / 2]; },
      can: function (G) { return G.mode === 'life' && !busy(G) && !G.away; }, go: function (G) { G.menu = null; SS.findGigs(G); } },
    { id: 'cats', name: 'THE CATS', icon: 'cats', label: 'LOUIE AND RALPH',
      steps: ['In Life, tap a cat to PET, give a TREAT or PLAY.', 'In Life, fill their bowl and scoop the litter.', 'They nap on cozy things you place.'],
      tip: 'They never get sick or run off. They just nudge you.',
      shot: function (G) { homeShot(G); }, pic: catPic, at: function (G, H) { return [120, H / 2]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; } },
    { id: 'cook', name: 'COOKING', icon: 'cook', label: 'THE RECIPE CARD',
      steps: ['Tap the stove or the fridge and pick COOK, or tap Keegan for COOK TOGETHER.', 'Pick one of his dishes.', 'Each step is a quick hold, stir, chop or stack.'],
      tip: 'Veggies from your garden can go in.',
      shot: function (G) { homeShot(G); SS.openCooking(G); }, at: function (G, H) { return [120, H * .45]; },
      can: function (G) { return !busy(G) && !G.away; }, go: function (G) { G.menu = null; SS.openCooking(G); } },
    { id: 'street', name: 'THE STREET', icon: 'street', label: 'THE BLOCK',
      steps: ['Tap the front door and pick GO OUTSIDE.', 'Tap a home to walk there.', 'KNOCK, INVITE OVER, or REDO HOME.', 'Empty lots are yours: tap BUILD HERE.'],
      tip: 'Visitors with a story come four times, with a set at the end.',
      shot: function (G) { homeShot(G); if (!G.yard && !G.build.on && !G.gig) SS.openStreet(G); }, at: function (G, H) { return [120, H * .4]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; if (G.build.on) SS.leaveBuild(G); SS.openStreet(G); } },
    { id: 'book', name: 'MEMORY BOOK', icon: 'book', label: 'A PAGE OF MOMENTS',
      steps: ['Open MEMORY BOOK in the menu.', 'Moments fill in as you play, each with its real date.', 'In Life, 3, 6 and 10 moments in a chapter unlock new pieces.'],
      tip: 'Keegan hid some notes around the home. Keep an eye out.',
      shot: function (G) { homeShot(G); G.menu = { kind: 'book', tab: 'home', page: 0, back: null }; }, at: function (G, H) { return [120, H * .4]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; SS.openBook(G, 'home'); } },
    { id: 'holiday', name: 'HOLIDAYS', icon: 'holiday', label: 'THE HOLIDAY TAB',
      steps: ['Holidays follow your phone\'s real date.', 'The HOLIDAY tab in the catalog has each holiday\'s pieces.', 'In Life, a holiday brings a THROW A PARTY? card for everyone you\'ve met.'],
      tip: 'In Sandbox, Throw a party in the menu works any day.',
      shot: function (G) { homeShot(G); G.build.on = false; G.sel = null; G.yard = null; G.tray.open = true; G.tray.tab = 'holiday'; G.tray.page = 0; }, at: function (G, H) { return [120, H - 96]; },
      can: function (G) { return !busy(G) && !G.yard; }, go: function (G) { G.menu = null; if (G.build.on) SS.leaveBuild(G); G.deselect(); G.tray.open = true; G.tray.tab = 'holiday'; G.tray.page = 0; G.tray.cur = 0; } },
    { id: 'fav', name: 'FAVES & PHOTOS', icon: 'fav', label: 'FAVORITES',
      steps: ['The heart in Style saves an outfit.', 'FAVORITES in the menu has SAVE THIS ROOM.', 'Use a favorite in any home or mode.', 'CAMERA in the menu: the big heart takes the picture.'],
      tip: 'Your photos go in the memory book too.',
      shot: function (G) { homeShot(G); SS.openFavorites(G); }, at: function (G, H) { return [120, H * .4]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; SS.openFavorites(G); } },
    { id: 'chall', name: 'CHALLENGES', icon: 'chall', label: 'THE BOARD',
      steps: ['Pick CHALLENGES on the title screen.', 'Pick a client\'s card and read the twist.', 'Design it, then HAND IN for 1 to 3 stars.'],
      tip: 'Try again as often as you like. Only your best counts.',
      shot: function (G) { homeShot(G); G.menu = { kind: 'board', cur: 0, page: 0 }; }, at: function (G, H) { return [120, 0]; },
      can: function (G) { return !busy(G) && !G.chal; }, go: function (G) { G.changed(true); G.menu = null; SS.openChallenges(G); } },
    { id: 'backup', name: 'BACKUPS', icon: 'backup', label: 'MAKE A BACKUP',
      steps: ['Saving happens on its own.', 'MAKE A BACKUP in the menu saves a file to your phone.', 'IMPORT A SAVE on the title screen brings one back.'],
      tip: 'Make one now and then, and before a big update.',
      shot: function (G) { homeShot(G); var rows = SS.menuRows(G), i = rows.map(function (r) { return r[1]; }).indexOf('backup'); G.menu = { kind: 'start', cur: i }; },
      at: function (G, H) { return [120, H * .7]; },
      can: function (G) { return !busy(G); }, go: function (G) { G.menu = null; if (G.backup) G.backup(); } }
  ];
  SS.GUIDE_TOPICS = T;
  var BYID = {}; T.forEach(function (t, i) { BYID[t.id] = i; });
  // during a gig or a challenge only the room itself is open (spec 011, part B: Try it is hidden where the place isn't open)
  function busy(G) { return !!(G.gig || G.styleGig); }
  function tryOpen(G, t) {
    var m = G.menu; if (m && m.kind === 'guide' && m.ctx === 'challenges' && !busy(G)) return false;   // from the board, the places are in Sandbox and Life
    if (busy(G)) return t.id === 'around' || (t.id === 'decor' && G.gig && !G.styleGig);
    try { return !!t.can(G); } catch (e) { return false; }
  }
  SS.guideCanTry = function (G, id) { return tryOpen(G, T[BYID[id]]); };

  // pictures drawn from a scene recipe (the memory book's own drawing, book.js): the yard, and the cats
  function liveRecipe(G, f, x, y, all) {
    var W = G.W, pieces = W.pieces.filter(function (p) { return all || W.floorOf(p) === f; }).map(function (p) { var q = {}; for (var k in p) if (k !== 'work') q[k] = p[k]; return JSON.parse(JSON.stringify(q)); });
    var agents = (G.agents || []).filter(function (a) { return a.f === f && (a.kind === 'cat' || a.kind === 'person') && !a.guest; }).map(function (a) { return { kind: a.kind, who: a.who, x: a.x, y: a.y, z: a.z || 0, pose: a.path && a.path.length ? (a.kind === 'cat' ? 'sit' : 'stand') : a.pose, flip: !!a.flip, on: a.on || null, arms: null }; });
    return { home: G.save.home, data: SS.builtData ? SS.builtData(G) : null, f: f, x: x, y: y, k: SS.view.k, pieces: pieces, agents: agents, looks: SS.curLooks ? SS.curLooks(G) : null };
  }
  function yardPic(G, w, h) {
    var tiles = SS.yardTiles(G.W); if (!tiles || !tiles.length) return null;
    var W = G.W, near = tiles.filter(function (t) { return t[1] < W.ay; }); if (!near.length) near = tiles;
    var cx = 0, cy = 0; near.forEach(function (t) { cx += t[0] + .5; cy += t[1] + .5; }); cx /= near.length; cy /= near.length;
    var r = liveRecipe(G, 0, cx, cy, false); r.span = Math.round(w * .9);
    return SS.drawRecipe(r, w, h, G.look, 'guide-yard-' + G.version);
  }
  function catPic(G, w, h) {
    var cat = G.cats && (G.cats.louie || G.cats.ralph); if (!cat) return null;
    var r = liveRecipe(G, cat.f, cat.x, cat.y, false); r.span = Math.round(w * .8);
    return SS.drawRecipe(r, w, h, G.look, 'guide-cats-' + G.version);
  }

  // ---------- Try this next (part C) ----------
  function m_(id) { return function () { return SS.hasMoment && SS.hasMoment(id); }; }
  var TRY = {
    sandbox: [['place', 'Place a piece from the catalog', 'decor'], ['colors', 'Change a piece\'s colors', 'decor'], ['outfit', 'Design an outfit in Style', 'style', m_('outfit')],
      ['person', 'Make a new person', 'people', m_('creator')], ['lot', 'Build on an empty lot', 'build', m_('first-wall')], ['seed', 'Plant something in the yard', 'yard', m_('seed')],
      ['favroom', 'Save a room as a favorite', 'fav', m_('favorite')], ['photo', 'Take a photo', 'fav', m_('photo')], ['party', 'Throw a party', 'holiday'], ['street', 'Visit the street', 'street']],
    life: [['bought', 'Buy your first piece', 'life', m_('bought')], ['cook', 'Cook with Keegan', 'cook', m_('cook-first')], ['gig', 'Do a gig', 'gigs', m_('gig')], ['chore', 'Do a chore', 'gigs'],
      ['bowl', 'Fill the cats\' bowl', 'cats'], ['seed', 'Plant a seed', 'yard', m_('seed')], ['visitor', 'Say hi to a visitor', 'gigs', m_('visitor')], ['street', 'Visit the street', 'street'],
      ['room', 'Finish a room', 'decor', m_('room-finished')], ['book', 'Look in the memory book', 'book']],
    challenges: [['c1', 'Do your first challenge', 'chall', function () { return SS.challengesDone && SS.challengesDone() >= 1; }],
      ['c3', 'Get 3 stars on one', 'chall', function () { return SS.CHALLENGES ? SS.CHALLENGES.some(function (q) { return SS.challengeRec(q.id).best >= 3; }) : false; }],
      ['c5', 'Finish 5 challenges', 'chall', function () { return SS.challengesDone && SS.challengesDone() >= 5; }]]
  };
  SS.GUIDE_TRY = TRY;
  function ctxMode(G) { return G.chal || (G.menu && (G.menu.kind === 'board' || G.menu.kind === 'chalres')) ? 'challenges' : G.mode === 'life' ? 'life' : 'sandbox'; }
  SS.guideMode = ctxMode;
  // something she did that no memory book moment tracks (placing a piece, a chore, the bowl ...), for the mode she's in
  SS.guideDid = function (G, id) {
    if (!G || !G.mode || G.gig || G.styleGig) return;
    var g = SS.guideState(), k = G.mode === 'life' ? 'life' : 'sandbox', d = g.done[k] || (g.done[k] = []);
    if (d.indexOf(id) < 0) { d.push(id); save(); }
  };
  // the next three not yet done; anything done is remembered, so it never comes back
  SS.guideTries = function (G, mode) {
    var g = SS.guideState(), d = g.done[mode] || (g.done[mode] = []), changed = false;
    var left = TRY[mode].filter(function (r) {
      if (d.indexOf(r[0]) >= 0) return false;
      var did = false; try { did = r[3] ? !!r[3]() : false; } catch (e) {}
      if (did) { d.push(r[0]); changed = true; return false; }
      return true;
    });
    if (changed) save();
    return left.slice(0, 3);
  };

  // ---------- icons (mockups/guide-v1) ----------
  SS.ICONS.guide = function (x, y, k, k2) {   // a speech bubble with a question mark
    R(x + 1, y, 10, 1, k); R(x, y + 1, 12, 7, k); R(x + 1, y + 8, 10, 1, k); R(x + 2, y + 9, 3, 1, k); R(x + 2, y + 10, 1, 1, k);
    R(x + 4, y + 2, 4, 1, k2); R(x + 7, y + 3, 1, 1, k2); R(x + 6, y + 4, 1, 1, k2); R(x + 5, y + 5, 1, 1, k2); R(x + 5, y + 7, 1, 1, k2); R(x + 4, y + 3, 1, 1, k2);
  };
  var ICON = {
    around: function (x, y, k, k2) { R(x + 4, y, 4, 12, k); R(x, y + 4, 12, 4, k); R(x + 5, y + 1, 2, 1, k2); R(x + 5, y + 10, 2, 1, k2); R(x + 1, y + 5, 1, 2, k2); R(x + 10, y + 5, 1, 2, k2); },
    decor: function (x, y, k, k2) { R(x + 1, y + 3, 3, 6, k); R(x + 8, y + 3, 3, 6, k); R(x + 2, y + 2, 8, 4, k); R(x + 3, y + 6, 6, 2, k2); R(x + 1, y + 8, 10, 2, k); R(x + 2, y + 10, 1, 2, k); R(x + 9, y + 10, 1, 2, k); R(x + 1, y + 2, 2, 1, k2); },
    style: function (x, y, k, k2) { R(x + 3, y + 1, 6, 1, k); R(x, y + 2, 12, 3, k); R(x + 2, y + 5, 8, 6, k); R(x + 4, y + 1, 4, 2, k2); R(x + 5, y + 6, 2, 2, k2); R(x, y + 5, 2, 1, k); R(x + 10, y + 5, 2, 1, k); },
    people: function (x, y, k, k2) { R(x + 3, y + 1, 5, 5, k); R(x + 1, y + 7, 9, 5, k); R(x + 4, y + 3, 1, 1, k2); R(x + 6, y + 3, 1, 1, k2); R(x + 9, y, 1, 3, k2); R(x + 8, y + 1, 3, 1, k2); },
    build: function (x, y, k, k2) { for (var r = 0; r < 4; r++) { R(x, y + 1 + r * 3, 12, 2, k); R(x + (r % 2 ? 2 : 5), y + 1 + r * 3, 1, 2, k2); R(x + (r % 2 ? 8 : 11), y + 1 + r * 3, 1, 2, k2); } },
    yard: function (x, y, k, k2) { R(x + 5, y + 3, 2, 6, k); R(x + 1, y + 2, 4, 3, k); R(x + 7, y + 1, 4, 3, k); R(x + 2, y + 3, 2, 1, k2); R(x + 8, y + 2, 2, 1, k2); R(x + 1, y + 9, 10, 3, k); R(x + 2, y + 10, 8, 1, k2); },
    life: function (x, y, k, k2) { R(x + 3, y + 1, 6, 10, k); R(x + 1, y + 3, 10, 6, k); R(x + 2, y + 2, 8, 8, k); R(x + 3, y + 3, 6, 6, k2); R(x + 5, y + 4, 2, 3, k); R(x + 6, y + 6, 2, 1, k); },
    gigs: function (x, y, k, k2) { R(x + 3, y + 1, 6, 10, k); R(x + 1, y + 3, 10, 6, k); R(x + 2, y + 2, 8, 8, k); R(x + 5, y + 3, 2, 6, k2); R(x + 4, y + 4, 4, 1, k2); R(x + 4, y + 7, 4, 1, k2); },
    cats: function (x, y, k, k2) { R(x + 1, y + 1, 2, 3, k); R(x + 9, y + 1, 2, 3, k); R(x + 1, y + 3, 10, 7, k); R(x + 2, y + 10, 8, 1, k); R(x + 3, y + 5, 2, 2, k2); R(x + 7, y + 5, 2, 2, k2); R(x + 5, y + 8, 2, 1, k2); },
    cook: function (x, y, k, k2) { R(x + 4, y, 1, 3, k2); R(x + 7, y + 1, 1, 2, k2); R(x + 1, y + 4, 10, 1, k); R(x + 2, y + 5, 8, 6, k); R(x, y + 6, 2, 1, k); R(x + 10, y + 6, 2, 1, k); R(x + 3, y + 7, 6, 1, k2); },
    street: function (x, y, k, k2) { R(x, y + 3, 5, 9, k); R(x + 6, y + 1, 6, 11, k); R(x + 1, y + 5, 1, 1, k2); R(x + 3, y + 5, 1, 1, k2); R(x + 7, y + 3, 1, 2, k2); R(x + 10, y + 3, 1, 2, k2); R(x + 8, y + 8, 2, 4, k2); R(x + 2, y + 9, 1, 3, k2); },
    book: function (x, y, k, k2) { R(x + 1, y + 1, 10, 10, k); R(x + 3, y + 2, 7, 8, k2); R(x + 2, y + 1, 1, 10, k2); R(x + 5, y + 4, 1, 1, k); R(x + 7, y + 4, 1, 1, k); R(x + 5, y + 5, 3, 1, k); R(x + 6, y + 6, 1, 1, k); },
    holiday: function (x, y, k, k2) { R(x + 1, y + 4, 10, 8, k); R(x, y + 3, 12, 2, k); R(x + 5, y + 3, 2, 9, k2); R(x + 3, y, 2, 3, k); R(x + 7, y, 2, 3, k); R(x + 5, y + 2, 2, 1, k); },
    fav: function (x, y, k, k2) { R(x + 1, y + 1, 3, 1, k); R(x + 6, y + 1, 3, 1, k); R(x, y + 2, 10, 3, k); R(x + 1, y + 5, 8, 1, k); R(x + 2, y + 6, 6, 1, k); R(x + 3, y + 7, 4, 1, k); R(x + 4, y + 8, 2, 1, k); R(x + 1, y + 2, 1, 1, k2); R(x + 7, y + 8, 5, 4, k); R(x + 8, y + 9, 3, 2, k2); },
    chall: function (x, y, k, k2) { R(x + 5, y, 2, 2, k); R(x + 4, y + 2, 4, 2, k); R(x, y + 4, 12, 2, k); R(x + 2, y + 6, 8, 2, k); R(x + 2, y + 8, 3, 2, k); R(x + 7, y + 8, 3, 2, k); R(x + 1, y + 10, 2, 2, k); R(x + 9, y + 10, 2, 2, k); R(x + 5, y + 4, 2, 2, k2); },
    backup: function (x, y, k, k2) { R(x + 1, y + 6, 10, 5, k); R(x + 2, y + 7, 8, 1, k2); R(x + 5, y, 2, 5, k); R(x + 3, y + 3, 6, 1, k); R(x + 4, y + 4, 4, 1, k); }
  };
  var TINT = [['#f9dfe5', P.roseSh], ['#e3efe9', P.sage[2]], ['#fbecc9', P.honey[2]]];
  // VT323 text shrunk until it fits (Bigger text never runs a line out of its row)
  function vtFit(s, x, y, col, size, maxw) {
    var sz = size; while (sz > 8 && SS.vtw(s, sz) > maxw) sz--;
    SS.vt(s, x, y, col, sz);
  }
  function lightbulb(x, y) { R(x, y + 1, 5, 5, P.honey[1]); R(x + 1, y, 3, 1, P.honey[1]); R(x + 1, y + 6, 3, 1, P.honey[1]); R(x + 2, y + 2, 1, 1, '#fff'); }
  function tickBox(x, y) { R(x, y, 9, 9, P.dark); R(x + 1, y + 1, 7, 7, '#fff'); }

  // ---------- opening and closing ----------
  SS.openGuide = function (G) {
    G.bubble = null; G.meters = null;
    var board = G.menu && G.menu.kind === 'board';   // the board's GUIDE button (Keegan's pick A, Dec 4): B goes back to the board
    G.menu = { kind: 'guide', view: 'contents', cur: 0, scroll: 0, ctx: ctxMode(G), from: board ? 'board' : 'menu', back: board ? G.menu : null };
  };
  // a page straight from a first-time tip: B comes back to the screen she was on (back: that screen's menu, or none)
  SS.openGuidePage = function (G, id, back) {
    var i = BYID[id] || 0;
    G.menu = { kind: 'guide', view: 'page', topic: i, scroll: 0, ctx: ctxMode(G), from: 'tip', back: back || null, cur: 0 };
  };
  function openPage(G, i) { var m = G.menu; m.view = 'page'; m.topic = i; m.scroll = 0; m.shot = null; }
  function back(G) {
    var m = G.menu;
    if (m.view === 'page' && m.from !== 'tip') { m.view = 'contents'; m.scroll = m.cscroll || 0; return; }
    if (m.from === 'tip' || m.from === 'board') { G.menu = m.back || null; return; }
    var rows = SS.menuRows(G); G.menu = { kind: 'start', cur: Math.max(0, rows.map(function (r) { return r[1]; }).indexOf('guide')) };
  }
  SS.guideBack = back;
  function tryIt(G) {
    var m = G.menu, t = T[m.topic]; if (!tryOpen(G, t)) return;
    G.menu = null; G.tip = null;
    t.go(G);
  }
  SS.guideTryIt = tryIt;
  function turn(G, d) { var m = G.menu; openPage(G, (m.topic + d + T.length) % T.length); }
  SS.guideTurn = turn;

  // ---------- the contents (part A) ----------
  function contentsLayout(G, W, H) {
    var x = 6, w = W - 12, y = 6, h = H - 12, m = G.menu;
    var tries = SS.guideTries(G, m.ctx), rh = SS.lh(16) + 2;
    var ty = y + 24, gy = tries.length ? ty + 11 + tries.length * rh + 6 : ty + 11 + rh + 2;
    var th = SS.BIG ? 23 : 19, top = gy + 13, bottom = y + h - 20, full = Math.ceil(T.length / 2) * (th + 2);
    return { x: x, w: w, y: y, h: h, tries: tries, rh: rh, ty: ty, gy: gy, th: th, top: top, bottom: bottom, max: Math.max(0, full - (bottom - top)) };
  }
  function drawContents(G, W, H) {
    var m = G.menu, c = G.c, L = contentsLayout(G, W, H), x = L.x, w = L.w, y = L.y, h = L.h, n = L.tries.length;
    m.scroll = Math.max(0, Math.min(L.max, m.scroll || 0)); m.max = L.max;
    SS.frame(x, y, w, h); SS.header(x, y, w, 'GUIDE', 'HOW IT ALL WORKS');
    SS.hit(G, x, y, w, h, function () {}, { block: true });
    lightbulb(x + 8, L.ty); txt('TRY THIS NEXT', x + 17, L.ty, P.roseSh, 6);
    if (!n) { SS.heart(x + 10, L.ty + 14, P.rose); vtFit('You\'ve tried everything. Enjoy!', x + 22, L.ty + 11, P.ink, 12, w - 30); }
    L.tries.forEach(function (r, i) {
      var ry = L.ty + 11 + i * L.rh, on = m.cur === i;
      R(x + 6, ry, w - 12, L.rh - 2, on ? P.blush : P.cell); R(x + 6, ry + L.rh - 3, w - 12, 1, P.trayEdge); if (on) R(x + 6, ry, 2, L.rh - 3, P.rose);
      tickBox(x + 11, ry + Math.round((L.rh - 11) / 2));
      vtFit(r[1], x + 25, ry + (SS.BIG ? 2 : 2), P.ink, 12, w - 50);
      SS.chev(x + w - 15, ry + Math.round((L.rh - 9) / 2), on ? P.rose : P.soft);
      SS.hit(G, x + 6, ry, w - 12, L.rh - 2, function () { m.cur = i; m.cscroll = m.scroll; openPage(G, BYID[r[2]]); });
    });
    R(x + 6, L.gy - 2, w - 12, 1, P.trayEdge); txt('ALL TOPICS', x + 8, L.gy + 3, P.soft, 6);
    // the tiles, two across, scrolling inside their own area on a short screen
    var tw = (w - 16) / 2;
    c.save(); c.beginPath(); c.rect(x + 3, L.top - 1, w - 6, L.bottom - L.top + 1); c.clip();
    T.forEach(function (tp, i) {
      var col = i % 2, row = Math.floor(i / 2), tx = x + 6 + col * (tw + 4), tyy = L.top + row * (L.th + 2) - m.scroll, on = m.cur === n + i;
      if (tyy + L.th < L.top || tyy > L.bottom) return;
      R(tx, tyy, tw, L.th, on ? P.blush : P.cell); R(tx, tyy + L.th - 1, tw, 1, P.trayEdge);
      if (on) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(tx + 1, tyy + 1, tw - 2, L.th - 2); c.lineWidth = 1; }
      var tn = TINT[i % 3], iy = tyy + Math.round((L.th - 13) / 2);
      R(tx + 3, iy, 14, 13, tn[0]); ICON[tp.icon](tx + 4, iy, tn[1], '#fff');
      txt(tp.name, tx + 21, tyy + Math.round((L.th - 5) / 2), P.ink, 5);
      var vy = Math.max(L.top, tyy), vh = Math.min(L.bottom, tyy + L.th) - vy;
      if (vh > 4) SS.hit(G, tx, vy, tw, vh, function () { m.cur = n + i; m.cscroll = m.scroll; openPage(G, i); }, { guideTile: tp.id });
    });
    c.restore();
    if (m.scroll < L.max) { var ax = x + w - 12, ay = L.bottom - 6; R(ax, ay, 7, 1, P.rose); R(ax + 1, ay + 1, 5, 1, P.rose); R(ax + 2, ay + 2, 3, 1, P.rose); R(ax + 3, ay + 3, 1, 1, P.rose); }
    if (m.scroll > 0) { var bx = x + w - 12, by0 = L.top + 2; R(bx + 3, by0, 1, 1, P.rose); R(bx + 2, by0 + 1, 3, 1, P.rose); R(bx + 1, by0 + 2, 5, 1, P.rose); R(bx, by0 + 3, 7, 1, P.rose); }
    // the bottom line: the back arrow, and the TIPS switch
    SS.backHint(x + 8, y + h - 16); SS.hit(G, x + 4, y + h - 18, 60, 16, function () { back(G); });
    var on2 = SS.guideState().tips, sel = m.cur === n + T.length, sx = x + w - 40, sy = y + h - 15;
    txt('TIPS', sx - 6, y + h - 13, sel ? P.rose : P.ink, 6, 'right');
    R(sx, sy, 30, 11, on2 ? P.rose : P.trayEdge); if (on2) { R(sx, sy, 30, 1, P.roseHi); R(sx, sy + 10, 30, 1, P.roseSh); }
    if (sel) { c.strokeStyle = P.rose; c.strokeRect(sx - 1.5, sy - 1.5, 33, 14); }
    txt(on2 ? 'ON' : 'OFF', sx + 15, sy + 3, on2 ? '#fff' : P.ink, 5, 'center', 26);
    SS.hit(G, sx - 40, sy - 4, 74, 18, function () { m.cur = n + T.length; toggleTips(G); }, { guideTips: true });
  }
  function toggleTips(G) {
    var on = !SS.guideState().tips; SS.setTips(on);
    G.toast(on ? 'TIPS ON' : 'TIPS OFF', 1500, on ? 'Each tip shows once more, the first time you open its screen.' : 'No more first-time tips. The Guide is always here.');
  }
  SS.guideToggleTips = toggleTips;
  function keepVisible(G, W, H) {
    var m = G.menu, L = contentsLayout(G, W, H), i = m.cur - L.tries.length; if (i < 0 || i >= T.length) return;
    var top = Math.floor(i / 2) * (L.th + 2), vis = L.bottom - L.top;
    if (top < m.scroll) m.scroll = top; if (top + L.th > m.scroll + vis) m.scroll = top + L.th - vis;
    m.scroll = Math.max(0, Math.min(L.max, m.scroll));
  }

  // ---------- a topic page (part B) ----------
  function textHeight(t, maxw) {
    var hgt = 0; t.steps.forEach(function (s) { hgt += Math.max(SS.lh(15), SS.wrap(s, maxw).length * SS.lh(10) + 5); });
    return hgt + 10 + SS.wrap(t.tip, maxw).length * SS.lh(10) + 8;
  }
  function shotFor(G, i, W, H) {
    var m = G.menu, t = T[i], key = i + '|' + H + '|' + (SS.BIG ? 1 : 0) + '|' + W;
    if (!m.shot || m.shot.key !== key) m.shot = { key: key, pics: {} };
    m.shot.cv = SS.keepArt(m.shot.pics, 'screen', function () { try { return G.renderShot ? G.renderShot(t.shot) : null; } catch (e) { return null; } });
    return m.shot;
  }
  function drawPage(G, W, H) {
    var m = G.menu, c = G.c, t = T[m.topic], x = 6, w = W - 12, y = 6, h = H - 12;
    SS.frame(x, y, w, h); SS.header(x, y, w, t.name, (m.topic + 1) + ' OF ' + T.length);
    SS.hit(G, x, y, w, h, function () {}, { block: true });
    var py = y + 25;
    if (t.life) { var lw = SS.tw('IN LIFE MODE', 5) + 10; R(x + 8, y + 23, lw, 9, P.honey[0]); R(x + 8, y + 31, lw, 1, P.honey[2]); txt('IN LIFE MODE', x + 13, y + 25, P.ink, 5); py += 11; }
    var by = y + h - 19, maxw = w - 40, need = textHeight(t, maxw);
    var px = x + 8, pw = w - 16, ph = Math.max(72, Math.min(Math.round(H * .45), by - 6 - py - need - 8));
    m.ph = ph;
    // the picture: the real screen, drawn live and cropped (or, for the yard and the cats, the scene drawn small)
    R(px - 2, py - 2, pw + 4, ph + 4, P.dark); R(px - 1, py - 1, pw + 2, ph + 2, '#fff1e2');
    var S = shotFor(G, m.topic, W, H), drew = false;
    if (t.pic) {
      var tp = SS.keepArt(S.pics, pw + 'x' + ph, function () { try { return t.pic(G, pw, ph); } catch (e) { return null; } });
      if (tp) { c.drawImage(tp, px, py); drew = true; }
    }
    if (!drew && S.cv) {
      var at = t.at(G, H), sx = Math.round(Math.max(0, Math.min(240 - pw, at[0] - pw / 2))), sy = Math.round(Math.max(0, Math.min(H - ph, at[1] - ph / 2)));
      c.imageSmoothingEnabled = false;
      if (t.strip) {   // a strip from the top of the screen (the top bar), then the rest of the picture around the spot
        var st = t.strip, rh = ph - st, sx2 = Math.round(Math.max(0, Math.min(240 - pw, at[0] - pw / 2))), sy2 = Math.round(Math.max(st, Math.min(H - rh, at[1] - rh / 2)));
        var rw = 56; c.drawImage(S.cv, 0, 0, pw - rw, st, px, py, pw - rw, st); c.drawImage(S.cv, 240 - rw, 0, rw, st, px + pw - rw, py, rw, st);   // both ends of the bar: the day and the coins
        c.drawImage(S.cv, sx2, sy2, pw, rh, px, py + st, pw, rh);
      } else c.drawImage(S.cv, sx, sy, pw, ph, px, py, pw, ph);
      drew = true;
    }
    if (!drew) { R(px, py, pw, ph, P.cell); ICON[t.icon](px + pw / 2 - 6, py + ph / 2 - 6, P.soft, '#fff'); }
    var lw2 = SS.tw(t.label, 5) + 8; R(px, py + ph - 12, lw2, 12, 'rgba(255,246,234,.92)'); txt(t.label, px + 4, py + ph - 9, P.ink, 5);
    // the steps and the tip, scrolling in their own area when Bigger text needs more room than the screen has
    var top = py + ph + 8, bottom = by - 3, vis = bottom - top;
    m.max = Math.max(0, need - vis); m.scroll = Math.max(0, Math.min(m.max, m.scroll || 0));
    c.save(); c.beginPath(); c.rect(x + 3, top - 2, w - 6, vis + 2); c.clip();
    var sy2 = top - m.scroll;
    t.steps.forEach(function (s, i) {
      var lines = SS.wrap(s, maxw);
      R(x + 10, sy2 + 1, 11, 11, P.rose); R(x + 10, sy2 + 1, 11, 1, P.roseHi); R(x + 10, sy2 + 11, 11, 1, P.roseSh);
      SS.txt(String(i + 1), x + 13, sy2 + 3, '#fff', 6);
      lines.forEach(function (l, j) { SS.vt(l, x + 27, sy2 + j * SS.lh(10), P.ink, 12); });
      sy2 += Math.max(SS.lh(15), lines.length * SS.lh(10) + 5);
    });
    var tl = SS.wrap(t.tip, maxw), tb = 8 + tl.length * SS.lh(10);
    R(x + 8, sy2 + 2, w - 16, tb, P.blush); R(x + 8, sy2 + 1 + tb, w - 16, 1, '#f2c3cf');
    SS.heart(x + 13, sy2 + 7, P.rose);
    tl.forEach(function (l, j) { SS.vt(l, x + 25, sy2 + 5 + j * SS.lh(10), P.ink, 12); });
    c.restore();
    if (m.scroll < m.max) { var ax = x + w - 14, ay = bottom - 5; R(ax, ay, 7, 1, P.rose); R(ax + 1, ay + 1, 5, 1, P.rose); R(ax + 2, ay + 2, 3, 1, P.rose); R(ax + 3, ay + 3, 1, 1, P.rose); }
    // page turning, the dots and Try it
    SS.backHint(x + 8, by + 3); SS.hit(G, x + 4, by, 60, 18, function () { back(G); });
    R(x + 74, by + 1, 16, 14, P.cell); R(x + 74, by + 14, 16, 1, P.trayEdge); R(x + 80, by + 4, 1, 7, P.ink); R(x + 79, by + 5, 1, 5, P.ink); R(x + 78, by + 6, 1, 3, P.ink); R(x + 77, by + 7, 1, 1, P.ink);
    SS.hit(G, x + 70, by - 2, 22, 20, function () { turn(G, -1); });
    R(x + 94, by + 1, 16, 14, P.cell); R(x + 94, by + 14, 16, 1, P.trayEdge); SS.chev(x + 100, by + 4, P.ink);
    SS.hit(G, x + 92, by - 2, 22, 20, function () { turn(G, 1); });
    for (var d = 0; d < T.length; d++) R(x + 116 + d * 3, by + 7, 2, 2, d === m.topic ? P.rose : P.trayEdge);
    if (tryOpen(G, t)) { SS.btn(x + w - 58, by + 1, 50, 'TRY IT', true, 14, 6); SS.hit(G, x + w - 60, by - 2, 54, 20, function () { tryIt(G); }, { guideTry: true }); }
  }

  SS.drawGuide = function (G, W, H) {
    var m = G.menu;
    R(0, 0, W, H, 'rgba(34,18,28,.62)');   // the home dims and holds still behind
    SS.hit(G, 0, 0, W, H, function () {}, { block: true });
    if (m.view === 'page') drawPage(G, W, H); else drawContents(G, W, H);
  };

  // ---------- buttons and drags ----------
  SS.guidePress = function (G, k) {
    var m = G.menu, W = 240, H = G.H;
    if (k === 'start') { G.menu = null; return; }
    if (k === 'b') { back(G); return; }
    if (m.view === 'page') {
      if (k === 'left') turn(G, -1); if (k === 'right') turn(G, 1);
      if (k === 'up') m.scroll = Math.max(0, (m.scroll || 0) - 12); if (k === 'down') m.scroll = Math.min(m.max || 0, (m.scroll || 0) + 12);
      if (k === 'a') tryIt(G);
      return;
    }
    var n = SS.guideTries(G, m.ctx).length, last = n + T.length;   // the Try rows, then the tiles, then the TIPS switch
    if (k === 'down') { if (m.cur < n) m.cur++; else if (m.cur < last) m.cur = m.cur + 2 < last ? m.cur + 2 : last; }
    if (k === 'up') { if (m.cur === last) m.cur = last - 1; else if (m.cur >= n + 2) m.cur -= 2; else if (m.cur >= n) m.cur = n ? n - 1 : m.cur; else m.cur = Math.max(0, m.cur - 1); }
    if (k === 'left' && m.cur >= n && m.cur < last && (m.cur - n) % 2 === 1) m.cur--;
    if (k === 'right' && m.cur >= n && m.cur < last && (m.cur - n) % 2 === 0) m.cur++;
    if (k === 'a') {
      if (m.cur < n) { m.cscroll = m.scroll; openPage(G, BYID[SS.guideTries(G, m.ctx)[m.cur][2]]); }
      else if (m.cur < last) { m.cscroll = m.scroll; openPage(G, m.cur - n); }
      else toggleTips(G);
      return;
    }
    keepVisible(G, W, H);
  };
  // a drag: on a page, a swipe across turns it and a drag up or down scrolls; on the contents it scrolls the tiles
  SS.guideDrag = function (G, d, p) { var m = G.menu; if (!m || m.kind !== 'guide') return; var dy = p.y - d.last.y; d.last = p; if (Math.abs(p.y - d.y0) > 6) { d.moved = true; m.scroll = Math.max(0, Math.min(m.max || 0, (m.scroll || 0) - dy)); } };
  SS.guideDragEnd = function (G, d, p) { var m = G.menu; if (!m || m.kind !== 'guide') return; var dx = p.x - d.x0; if (m.view === 'page' && Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(p.y - d.y0)) turn(G, dx < 0 ? 1 : -1); };

  // ---------- first-time tips (part D) ----------
  var TIPS = {
    home: ['THE HOME', 'around', 'tray', 'Drag furniture from the tray into the room. The menu button opens the menu, with a Guide.', ['menu', 'hint']],
    catalog: ['THE CATALOG', 'decor', 'card', 'Drag a card into the room to place it. Tap it after to turn it or change its colors.', ['tabs']],
    piece: ['A PIECE', 'decor', 'piece', 'Move it or put it away. Swatches and PAINT change its colors.', ['paint']],
    style: ['STYLE', 'style', 'style', 'Tap a piece to try it on. The arrows spin her round.', ['style2', 'figure']],
    creator: ['THE CREATOR', 'people', 'random', 'Pick each part from the tabs, or tap Random for a surprise.', ['creatortray', 'creatorhead']],
    build: ['BUILD', 'build', 'tool:room', 'Drag a box to make a room. Then pick DOOR or WINDOW and tap a wall.'],
    yard: ['THE YARD', 'yard', 'tab:ybeds', 'Lay out beds, then plant seeds. In Life they grow over real days.'],
    lifebar: ['LIFE', 'life', 'coins', 'Life runs on your real clock. Gigs and chores earn coins.'],
    bubble: ['THINGS TO DO', 'life', 'bubble', 'Pick something to do. It fills their ENERGY, HUNGER and FUN.', ['bubblecard']],
    street: ['THE STREET', 'street', 'strip', 'Tap a home to walk there.'],
    book: ['MEMORY BOOK', 'book', 'booktab', 'Moments fill in as you play, each with its date.', ['ribbon']],
    fav: ['FAVORITES', 'fav', 'saveroom', 'Save a whole room to use again in any home.'],
    board: ['CHALLENGES', 'chall', 'card0', 'Pick a client\'s card. There\'s no timer and no way to fail.']
  };
  SS.GUIDE_TIPS = TIPS;
  // [4]: the other things a tip's words name (or that sit right by its target, like the home's hint line): the card never
  // covers them (Dec 10 Job 4). Drawing code marks spots that aren't buttons with SS.tipAvoid
  SS.tipAvoid = function (G, name, x, y, w, h) { (G.tipAvoid || (G.tipAvoid = [])).push({ tip: name, x: x, y: y, w: w, h: h }); };
  function keepClear(G, key, tg) {
    var names = TIPS[key][4] || [], out = [tg];
    (G.hits || []).concat(G.tipAvoid || []).forEach(function (h) { if (names.indexOf(h.tip) >= 0) out.push(h); });
    return out;
  }
  // where the card goes: above its target if it fits there and covers nothing it must keep clear, else below, else the spot with
  // the fewest buttons under it, nearest the target (Dec 10 Job 4: the old way slid a card that didn't fit below back up over
  // the very arrows, hint line or reward strip its words were about)
  SS.tipKeepClear = keepClear;
  SS.tipPlace = function (G, key, tg, h, H) {
    // its 7 px pointer counts as part of the card beside anything but its target (pad)
    var clear = keepClear(G, key, tg), x = 8, w = 224;
    var hitsAt = function (y) { var n = 0; for (var i = 0; i < clear.length; i++) { var r = clear[i], pad = i ? 8 : 0; if (x < r.x + r.w + 1 && r.x - 1 < x + w && y - pad < r.y + r.h + 1 && r.y - 1 < y + h + pad) return -1; } (G.hits || []).forEach(function (q) { if (q.block || q.tipCard || q.w >= 200 && q.h >= 100) return; if (x < q.x + q.w && q.x < x + w && y < q.y + q.h && q.y < y + h) n++; }); return n; };
    var ok = function (y) { return y >= 2 && y + h <= H - 2 && hitsAt(y) >= 0; };
    var up = tg.y - h - 12, down = tg.y + tg.h + 12;
    if (ok(up)) return { y: up, above: true };
    if (ok(down)) return { y: down, above: false };
    var best = null, bn = 1e9, bd = 1e9;
    for (var y = 2; y + h <= H - 2; y++) {
      var n = hitsAt(y); if (n < 0) continue;
      var d = y + h <= tg.y ? tg.y - (y + h) : y - (tg.y + tg.h);
      if (n < bn || n === bn && d < bd) { best = y; bn = n; bd = d; }
    }
    // the Creator's tip on a short screen: no room above the head, so it may cover the head, never the cards (creator fixes, Job 4)
    if (best === null && clear.some(function (r) { return r.tip === 'creatorhead'; })) { clear = clear.filter(function (r) { return r.tip !== 'creatorhead'; }); for (y = 2; y + h <= H - 2; y++) { n = hitsAt(y); if (n >= 0 && n <= bn) { best = y; bn = n; } } }
    if (best === null) return { y: Math.max(2, Math.min(H - h - 2, up >= 2 ? up : down)), above: up >= 2 };   // nothing clears all: the old way
    return { y: best, above: best + h <= tg.y + tg.h / 2 };
  };
  // the screen she's on now, as a tip key, or null when no tip may show (spec 011, part D, Never)
  function screenKey(G) {
    if (G.screen !== 'home' || !G.W || G.confirm || G.camera || G.knock || G.hold || G.favUse || G.copy || G.group || G.sleeping || G.turnAnim || G.slideBack || G.toastT || (G.toastQ && G.toastQ.length) || G.pop) return null;
    var m = G.menu, seen = SS.guideState().seen;
    if (m) { var k = { style: 'style', creator: 'creator', street: 'street', book: 'book', fav: 'fav', board: 'board' }[m.kind]; return k && !(m.kind === 'creator' && m.naming) && !(m.kind === 'street' && m.card) ? (seen[k] ? null : k) : null; }
    if (G.bubble) return seen.bubble ? null : 'bubble';
    if (G.build.on) return seen.build ? null : 'build';
    if (G.yard) return seen.yard ? null : 'yard';
    var st = G.trayState(); if (st === 'piece') return seen.piece ? null : 'piece';
    if (st !== 'closed' && st !== 'catalog') return null;
    var list = ['home']; if (G.mode === 'life' && !G.away && !G.gig) list.push('lifebar'); if (st === 'catalog') list.push('catalog');
    for (var i = 0; i < list.length; i++) if (!seen[list[i]]) return list[i];
    return null;
  }
  SS.tipKeyNow = screenKey;
  function findTarget(G, key) {
    var tg = TIPS[key][2], hs = G.hits || [], hh = null;
    if (tg === 'coins') { var coins = String(G.save.coins || 0); SS.use(G.c); var cw = SS.tw(coins, 8) + 22; return { x: 240 - cw - 4, y: 4, w: cw, h: 15 }; }
    for (var i = 0; i < hs.length; i++) { var h = hs[i]; if (tg === 'card' ? h.card : h.tip === tg) { hh = h; break; } }
    if (!hh && key === 'yard') for (var j = 0; j < hs.length; j++) if (hs[j].tip === 'tray') { hh = hs[j]; break; }
    return hh ? { x: hh.x, y: hh.y, w: hh.w, h: hh.h } : null;
  }
  var wait = null, closedAt = -1e9;
  // each frame, after the screen is drawn: a tip shows once its screen has been open a moment (it has finished opening)
  SS.guideTick = function (G, now) {
    if (G.tip) { if (screenKey2(G) !== G.tip.key) G.tip = null; return; }
    if (window.SS_CHECK_NOTIPS || !SS.guideState().tips) { wait = null; return; }
    var k = screenKey(G);
    if (!k) { wait = null; return; }
    if (!wait || wait.key !== k) { wait = { key: k, since: now }; return; }
    if (now - wait.since < 700 || now - closedAt < 2500) return;
    var tgt = findTarget(G, k); if (!tgt) return;
    var g = SS.guideState(); g.seen[k] = 1; save();
    G.tip = { key: k, t0: now }; wait = null;
  };
  // the screen a tip was shown on is still open (any other change closes it quietly)
  function screenKey2(G) {
    if (G.screen !== 'home') return null;
    var m = G.menu, k = G.tip.key;
    if ({ style: 1, creator: 1, street: 1, book: 1, fav: 1, board: 1 }[k]) return m && m.kind === k ? k : null;
    if (m || G.confirm) return null;
    if (k === 'bubble') return G.bubble ? k : null;
    if (k === 'build') return G.build.on ? k : null;
    if (k === 'yard') return G.yard ? k : null;
    if (k === 'piece') return G.trayState() === 'piece' ? k : null;
    if (k === 'catalog') return G.trayState() === 'catalog' ? k : null;
    return G.build.on || G.yard ? null : k;
  }
  SS.closeTip = function (G) { if (G.tip) { G.tip = null; closedAt = performance.now(); } };
  SS.tipPress = function (G, k) { if (k === 'a' || k === 'b') { SS.closeTip(G); return true; } return false; };
  SS.drawTip = function (G, W, H, now) {
    var tp = G.tip, info = TIPS[tp.key], c = G.c, tg = findTarget(G, tp.key); SS.use(c);
    if (tp.key === 'home' && G.mode === 'life') info = info.slice(0, 3).concat(['Tap a person or a thing to see what you can do. + CATALOG opens the furniture.'], info.slice(4));   // Life has no tray up (first-20-minutes Job 5; a Designer draft)
    if (!tg) { G.tip = null; return; }
    // a soft ring pulses round the thing it means
    var pulse = (Math.sin(now / 375) + 1) / 2;
    c.strokeStyle = 'rgba(255,255,255,' + (.6 + pulse * .4).toFixed(2) + ')'; c.lineWidth = 2; c.strokeRect(tg.x - 1, tg.y - 1, tg.w + 2, tg.h + 2);
    c.strokeStyle = 'rgba(228,111,139,' + (.5 + pulse * .5).toFixed(2) + ')'; c.lineWidth = 1; c.strokeRect(tg.x - 3.5, tg.y - 3.5, tg.w + 7, tg.h + 7);
    var w = 224, lines = SS.wrap(info[3], w - 18), lh = SS.lh(10), h = 22 + lines.length * lh + 22, x = 8;
    var at = SS.tipPlace(G, tp.key, tg, h, H), above = at.above, y = at.y;
    G.tipAt = { x: x, y: y, w: w, h: h, above: above };   // for the checks
    SS.frame(x, y, w, h);
    SS.heart(x + 8, y + 7, P.rose); txt('TIP', x + 19, y + 7, P.ink, 7); txt(info[0], x + w - 8, y + 8, P.soft, 5, 'right');
    lines.forEach(function (l, j) { SS.vt(l, x + 9, y + 18 + j * lh, P.ink, 12); });
    SS.hit(G, x, y, w, h, function () { SS.closeTip(G); }, { tipCard: true });
    var b1x = x + w - 126, b2x = x + w - 50, bby = y + h - 19;
    R(b1x, bby, 72, 14, '#fff6ea'); R(b1x, bby + 13, 72, 1, P.trayEdge); c.strokeStyle = P.rose; c.strokeRect(b1x + .5, bby + .5, 71, 13); txt('IN THE GUIDE', b1x + 36, bby + 4, P.rose, 6, 'center', 66);
    SS.hit(G, b1x - 2, bby - 2, 76, 18, function () { var bk = G.menu; SS.closeTip(G); SS.openGuidePage(G, info[1], bk); }, { tipCard: true, tipGuide: true });
    SS.btn(b2x, bby, 42, 'GOT IT', true, 14, 6); SS.hit(G, b2x - 2, bby - 2, 46, 18, function () { SS.closeTip(G); }, { tipCard: true, tipGot: true });
    // its pointer, toward the thing it means
    var px = Math.round(Math.max(x + 14, Math.min(x + w - 14, tg.x + tg.w / 2)));
    for (var i = 0; i < 7; i++) {
      var yy = above ? y + h + i : y - 1 - i;
      R(px - 6 + i, yy, 13 - i * 2, 1, i === 0 ? P.rose : 'rgba(255,246,234,.97)');
      if (i > 0) { R(px - 7 + i, yy, 1, 1, P.rose); R(px + 7 - i, yy, 1, 1, P.rose); }
    }
  };
})();
