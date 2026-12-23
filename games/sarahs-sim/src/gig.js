// Sarah's Sim: design gigs (spec 006, part F; bible, Play, Job: design gigs; mockups/gig-v1).
//   Find a gig at the desk offers 2 or 3 small room jobs from the neighbors (bible, Visitors: Dot, Marco and Jules, Theo, Priya).
//   The card (gig-v1, left) shows who asked, what they want in one line, where, what they like (3 tags), the pay and Accept / Not now.
//   Accepting opens the gig's space: a small room of theirs, empty, to decorate with the normal catalog. Every piece is lent free
//   and goes back when she hands it in, so her own coins and her own home are never touched. A banner shows the ask, the tags
//   ticking off as the design matches them, and Hand in.
//   Judging: 1 to 3 hearts, one per tag matched (at least one, there's no wrong answer); 100, 150 or 200 coins; +1 friendship.
//   Room to breathe (spec 006 part F; Keegan, Dec 13: "comfy, not a storage simulator"): a room gig's space is 6 x 6. A smaller
//   row (4 x 4, 5 x 5, a story's 4 x 3) opens at 6 x 6, the private rows too, by the rule in SS.gigSize; bigger spaces stay.
//   The comfy rule: from the open edge, the game's path-finder must reach a free tile beside every seat, bed and table and
//   cross the room. If not, one heart less (never below 1) and a crowded line. The banner's "room to walk" tick shows it live.
//   Try again goes back into the room to change it; Done pays, and she's home.
//   Outfit gigs come with Style (spec 002); a visitor at the door bringing a gig comes with Visitors (spec 008).
(function () {
  var WHO = {
    dot: { name: 'DOT', she: 'SHE', rel: 'Your neighbor two doors up' },
    mj: { name: 'MARCO & JULES', she: 'THEY', rel: 'The couple next door' },
    theo: { name: 'THEO', she: 'HE', rel: 'The painter on the corner' },
    priya: { name: 'PRIYA', she: 'SHE', rel: 'The nurse with Biscuit' }
  };
  WHO['marco-jules'] = WHO.mj;
  SS.addGigWho = function (k, o) { WHO[k] = o; };
  WHO.challenge = { name: 'CHALLENGE', she: 'THEY', rel: 'A client' };   // challenges (challenges.js)   // real people and people she made (people.js)   // their story's gigs use the visitor key (spec 008, part B)
  // ordinary room gigs (a Claude default pool): who, the ask, where, the room's size, floor and paper, and three likes
  var POOL = [
    { who: 'dot', ask: 'A reading corner that feels like fall', where: 'Her sunroom, by the big windows', w: 6, d: 6, floor: 'planks', paper: 'honey', likes: ['plants', 'warm', 'books'] },
    { who: 'dot', ask: 'A sitting spot for her afternoon tea', where: 'The corner of her front room', w: 6, d: 6, floor: 'planks', paper: 'rose', likes: ['seating', 'table', 'plants'] },
    { who: 'mj', ask: 'A cozy corner to sit in, finally', where: 'Behind the wall of boxes', w: 6, d: 6, floor: 'planks', paper: 'cream', likes: ['seating', 'rug', 'lights'] },
    { who: 'mj', ask: 'Somewhere soft to put their feet up', where: 'Their half-unpacked den', w: 6, d: 6, floor: 'planks', paper: 'sage', likes: ['soft', 'rug', 'cool'] },
    { who: 'theo', ask: 'A spot by the window to paint in', where: 'His tiny studio', w: 6, d: 6, floor: 'planks', paper: 'cream', likes: ['art', 'lights', 'plants'] },
    { who: 'theo', ask: 'A wall of art he\'s proud of', where: 'The studio\'s back room', w: 6, d: 6, floor: 'planks', paper: 'lilac', likes: ['art', 'seating', 'warm'] },
    { who: 'priya', ask: 'A calm corner for after night shifts', where: 'Her bedroom window', w: 6, d: 6, floor: 'planks', paper: 'sage', likes: ['cool', 'soft', 'lights'] },
    { who: 'priya', ask: 'A dog-proof place to curl up', where: 'Her living room, Biscuit\'s favorite', w: 6, d: 6, floor: 'planks', paper: 'honey', likes: ['rug', 'seating', 'books'] }
  ];
  SS.GIGS = POOL;
  // the likes, and how a design matches each one
  function hue(hex) { var n = parseInt((hex || '#888888').slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0; if (!d) return { h: 0, s: 0 }; h = mx === r ? (g - b) / d % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; return { h: h, s: d / (1 - Math.abs(mx + mn - 1)) }; }
  function mainColor(p) { var d = SS.DEF[p.id], part = d.parts[0] && d.parts[0][0]; return (p.colors && p.colors[part]) || ((d.swatches[p.sw || 0] || d.swatches[0] || {})[part]); }
  // a short per-piece list, checked before each like's rule (Keegan, Dec 13, room likes job): pieces the rule got wrong.
  // not: never counts for that like; add: always counts. Challenges use the same tests (SS.GIG_LIKES), so they get it too
  var LIKE_FIX = {
    soft: { not: ['floor-lamp', 'table-lamp', 'ring-lamp', 'kitchen-stool', 'desk-chair', 'dining-chair', 'mood-board', 'pet-stairs', 'cat-tree', 'cat-tree-big', 'dress-form', 'family-christmas-tree', 'baby-swing'],
      add: ['sheepskin', 'braided-rug', 'cat-tapestry', 'blanket-basket', 'felt-ornaments', 'crochet-bouquet', 'cloud-mobile'] },
    art: { not: ['mirror', 'silver-mirror', 'gothic-mirror', 'wall-clock', 'kitchen-clock', 'curtains', 'blackout-curtains', 'mounted-tv', 'floating-shelf', 'open-shelves', 'mug-shelf', 'ornament-shelf', 'window-plants-shelf', 'string-lights', 'party-lights', 'star-lights', 'holiday-garland', 'pothos-shelf', 'hanging-plant', 'kitchen-hanging-planter', 'herb-rail'],
      add: ['easel', 'studio-easel', 'picture-frame'] },
    plants: { not: [], add: ['vase-of-flowers', 'vase-tulips', 'vase-daffodils', 'vase-sunflowers', 'vase-roses', 'vase-mums', 'vase-poinsettia', 'poinsettia', 'shamrock-pot', 'tulip-pot', 'window-plants-shelf', 'flower-cart', 'rose-bouquet', 'herb-rail'] },
    seating: { not: ['kitchen-stool', 'dining-chair', 'desk-chair', 'sewing-table', 'drafting-table'], add: [] }
  };
  SS.LIKE_FIX = LIKE_FIX;
  // one piece and one like: the list first, then the like's own rule
  function counts(k, rule) { var fx = LIKE_FIX[k]; return function (p) { if (fx && fx.add.indexOf(p.id) >= 0) return true; if (fx && fx.not.indexOf(p.id) >= 0) return false; return rule(p); }; }
  function some(k, rule) { var f = counts(k, rule); return function (ps) { return ps.some(f); }; }
  var isSoft = counts('soft', function (p) { return SS.DEF[p.id].parts.some(function (q) { return q[1] === 'fab'; }); });
  var LIKES = {
    plants: { label: 'plants', test: some('plants', function (p) { return SS.DEF[p.id].tab === 'plants'; }) },
    books: { label: 'books', test: function (ps) { return ps.some(function (p) { return /book/.test(p.id); }); } },
    seating: { label: 'a comfy seat', test: some('seating', function (p) { var u = SS.DEF[p.id].use; return u === 'sofa' || u === 'chair'; }) },
    table: { label: 'a little table', test: function (ps) { return ps.some(function (p) { return SS.DEF[p.id].tab === 'tables'; }); } },
    bed: { label: 'a bed to sleep in', test: function (ps) { return ps.some(function (p) { return SS.DEF[p.id].use === 'bed'; }); } },
    rug: { label: 'a rug', test: function (ps) { return ps.some(function (p) { return SS.DEF[p.id].kind === 'rug'; }); } },
    lights: { label: 'soft light', test: function (ps) { return ps.some(function (p) { var d = SS.DEF[p.id]; return d.lamp || d.light; }); } },
    art: { label: 'art', test: some('art', function (p) { var d = SS.DEF[p.id]; return d.kind === 'wall' && !d.window; }) },
    // two soft pieces (Keegan, Dec 13: keep two, and the tag says so); with one in the room the chip shows 1/2
    soft: { label: '2 soft things', need: 2, half: 'soft things', count: function (ps) { return ps.filter(isSoft).length; }, test: function (ps) { return ps.filter(isSoft).length >= 2; } },
    warm: { label: 'warm colors', test: function (ps) { var c = ps.map(mainColor).map(hue).filter(function (h) { return h.s > .25; }); return c.length >= 2 && c.filter(function (h) { return h.h < 60 || h.h > 330; }).length * 2 >= c.length; } },
    cool: { label: 'cool colors', test: function (ps) { var c = ps.map(mainColor).map(hue).filter(function (h) { return h.s > .2; }); return c.length >= 2 && c.filter(function (h) { return h.h >= 150 && h.h <= 270; }).length * 2 >= c.length; } }
  };
  // a like's chip in the banner: "soft things 1/2" while she's halfway, its own label otherwise
  SS.likeChip = function (k, ps) { var L = LIKES[k], n = L.count ? L.count(ps) : 0; return L.need && n > 0 && n < L.need ? L.half + ' ' + n + '/' + L.need : L.label; };
  SS.GIG_LIKES = LIKES;
  SS.gigMatches = function (G) { var g = G.gig, ps = G.W.pieces; return g.offer.likes.map(function (k) { return LIKES[k].test(ps); }); };

  // ---------- offers: Find a gig at the desk ----------
  SS.findGigs = function (G, who) {   // who: only that visitor's gigs (an ordinary visit, spec 008)
    // no ask twice in 7 days, at the desk or on a visit (repeats prompt Dec 11, Job 1): every offer's ask is kept with the
    // time it was shown, and an ask shown in the last 7 days is skipped. When nothing else is left, the oldest shown comes back
    var S = G.save; S.shown = S.shown || {}; var asks = S.shown.asks || (S.shown.asks = {}), now = SS.now().getTime(), WEEK = 7 * 864e5;
    var mine = POOL.map(function (g, i) { return i; }).filter(function (i) { return !who || POOL[i].who === who; });
    var fresh = mine.filter(function (i) { var t = asks[POOL[i].ask]; return !(t && now - t < WEEK); });
    var old = mine.filter(function (i) { return fresh.indexOf(i) < 0; }).sort(function (a, b) { return asks[POOL[a].ask] - asks[POOL[b].ask]; });
    var picks = [], whos = {}, said = {}, need = who ? 1 : 3;
    function take(list, rnd) {
      list = list.slice();
      while (picks.length < need && list.length) { var k = list.splice(rnd ? Math.floor(Math.random() * list.length) : 0, 1)[0]; if (whos[POOL[k].who] || said[POOL[k].ask]) continue; whos[POOL[k].who] = 1; said[POOL[k].ask] = 1; picks.push(k); }
    }
    take(fresh, true); take(old, false);
    picks.forEach(function (k) { asks[POOL[k].ask] = now; });
    for (var a in asks) if (now - asks[a] > 30 * 864e5) delete asks[a];   // a month on, forgotten
    G.bubble = null; G.meters = null; G.toastT = null;
    G.menu = { kind: 'gig', offers: picks, cur: 0 };
  };
  SS.acceptGig = function (G, k) {
    SS.startGig(G, POOL[k], k);
  };
  // any room gig: an ordinary one, or a visitor's story gig (spec 008, part B), with its own pay and size
  // the space's size (Room to breathe, spec 006 part F): anything with both sides 5 or less opens at 6 x 6; bigger spaces,
  // challenges (their own rows), and a saved design reopened in its space (an old save's work in progress) keep their size
  SS.gigSize = function (o) { if (o.challenge || o.keep || o.w > 5 || o.d > 5) return { w: o.w, d: o.d }; return { w: 6, d: 6 }; };
  SS.startGig = function (G, o, k) {
    var sz = SS.gigSize(o); if (sz.w !== o.w || sz.d !== o.d) { o = Object.assign({}, o); o.w = sz.w; o.d = sz.d; }   // a copy: the row itself stays as written
    var lot = Math.max(o.w, o.d) + 4;
    // the gig's space: one small empty room of theirs, with windows, on its own little lot
    var home = { id: 'gig', name: WHO[o.who].name, lot: lot, lotName: '', at: [2, 2], w: o.w, d: o.d,
      floors: [{ rooms: [{ id: 'gig', name: 'Room', r: [0, 0, o.w, o.d], floor: o.floor, paper: o.paper }], openings: [], windows: [[1, 0, 'x', 2], [0, 1, 'y', 2]] }], stairs: [], pieces: [] };
    if (!SS.PAPERS[o.paper]) home.floors[0].rooms[0].paper = 'cream';
    SS.HOMES.gig = home;
    G.gig = { k: k, offer: o, home: { W: G.W, agents: G.agents, floor: G.floor, view: SS.view.k, undo: G.undo, cam: { x: G.cam.x, y: G.cam.y, zoom: G.cam.zoom }, walls: G.walls, tray: G.tray.open }, start: Date.now() };
    G.menu = null; G.sel = null; G.hold = null; G.paint = null;
    G.W = SS.World(home, []); (o.keep || []).forEach(function (p) { G.W.add(JSON.parse(JSON.stringify(p))); }); G.agents = []; G.floor = 0;   // a home redo opens with her design kept (spec 008, part C)
    // it opens with the catalog tray up and the room centred above it (first-20-minutes Job 5: these were lost inside the
    // comment above, so a gig opened turned as her home was, with the tray closed and the room off to the side)
    SS.view.k = 0; G.undo = []; G.walls = 'cut'; G.tray.open = true; G.tray.tab = 'seating'; G.tray.page = 0;
    SS.view.L = G.W.lot; G.centerCam(true); G.changed(false);
  };
  // ---------- the comfy rule (spec 006 part F): room to walk ----------
  // From where the space opens (a gig room has no door: its two open front edges, the far x and far y sides), the game's own
  // walking path-finder (W.path) must reach a free tile beside every seat, bed and table, and reach the back half of the
  // room ("across the space"). Kept until a piece moves, so the banner can ask every frame
  var walkMemo = { key: null, ok: true };
  SS.gigRoomToWalk = function (G) {
    var W = G.W, f = 0, o = G.gig.offer, key = (G.gig.start || 0) + '|' + W.pieces.map(function (p) { return p.id + ':' + p.x + ',' + p.y + ',' + (p.r || 0) + (p.wall ? 'w' + p.wall.join() : '') + (p.host ? 'h' : ''); }).join('|');
    if (walkMemo.key === key) return walkMemo.ok;
    var w = o.w, d = o.d, x0 = W.ax, y0 = W.ay, starts = [], goals = [];
    for (var x = x0; x < x0 + w; x++) for (var y = y0; y < y0 + d; y++) if ((x === x0 + w - 1 || y === y0 + d - 1) && W.walkable(f, x, y)) starts.push({ f: f, x: x, y: y });
    W.pieces.forEach(function (p) {
      var dd = SS.DEF[p.id]; if (!dd || p.wall || p.host) return;
      if (dd.use === 'sofa' || dd.use === 'chair' || dd.use === 'bed' || dd.tab === 'tables') { var t = {}; W.useTiles(p).forEach(function (q) { t[q[0] + ',' + q[1]] = 1; }); goals.push(t); }
    });
    // across: any tile in the back half (nearer the two walls than the open edges)
    goals.push({ back: true });
    var reach = function (s, g) { return !!W.path(s, function (ff, xx, yy) { return g.back ? (xx - x0) / Math.max(1, w - 1) + (yy - y0) / Math.max(1, d - 1) < 1 : !!g[xx + ',' + yy]; }); };
    var ok = starts.some(function (s) { return goals.every(function (g) { return reach(s, g); }); });
    walkMemo = { key: key, ok: ok };
    return ok;
  };
  function leave(G) {
    var h = G.gig.home; G.W = h.W; G.agents = h.agents; G.floor = h.floor; SS.view.k = h.view; SS.view.L = G.W.lot; G.undo = h.undo; G.walls = h.walls; G.tray.open = h.tray;
    G.cam.x = h.cam.x; G.cam.y = h.cam.y; G.cam.zoom = h.cam.zoom; G.gig = null; G.sel = null; G.hold = null; G.paint = null; G.changed(true);
  }
  SS.handIn = function (G) {
    if (G.gig && G.gig.offer.challenge) { if (!G.hold) SS.challengeHandIn(G); return; }   // a challenge's result card (challenges.js)
    if (G.hold) return;
    var m = SS.gigMatches(G), n = m.filter(Boolean).length, o = G.gig.offer;
    var crowded = !G.gig.outfit && !SS.gigRoomToWalk(G), hearts = Math.max(1, n - (crowded ? 1 : 0));   // the comfy rule: one heart less, never below 1
    var pic = { home: 'gig', f: 0, x: G.W.ax + o.w / 2, y: G.W.ay + o.d / 2, k: SS.view.k, pieces: JSON.parse(JSON.stringify(G.W.pieces)), agents: [], span: 22 * Math.max(o.w, o.d) + 30 };
    var missed = o.likes.filter(function (k, i) { return !m[i]; });
    var pay = o.free ? 0 : o.story !== undefined ? (G.mode === 'life' ? (o.pay || 250) : 0) : [100, 150, 200][hearts - 1];   // story gigs pay 250 (a home 600); Sandbox's story pays none
    G.menu = { kind: 'gigdone', hearts: hearts, pay: pay, missed: missed, pic: pic, img: null, crowded: crowded };
  };
  SS.gigDone = function (G) {
    var r = G.menu, o = G.gig.offer, S = G.save; G.menu = null;
    S.coins = (S.coins || 0) + r.pay; S.friends = S.friends || {};
    if (o.story === undefined) S.friends[o.who] = (S.friends[o.who] || 0) + r.hearts;   // more hearts, more friendship (spec 008, part A)
    if ((o.home || o.free) && SS.visitOf) SS.visitOf(G, o.who).design = JSON.parse(JSON.stringify(G.W.pieces.map(function (p) { var q = {}; for (var k in p) if (k !== 'work') q[k] = p[k]; return q; })));   // their home keeps her design
    if (G.gig.outfit) { G.gig = null; G.styleGig = null; } else leave(G);
    SS.moment(G, 'gig');
    if (SS.moodDid) SS.moodDid(G, 'sarah', 'gig');   // PROUD (spec 006 part C)
    if (o.story !== undefined) SS.storyGigDone(G, o, r.hearts);
    G.toast(r.pay ? '+' + r.pay + ' COINS' : 'THANK YOU', 2200, WHO[o.who].name.charAt(0) + WHO[o.who].name.slice(1).toLowerCase() + ' will remember this. Friendship grew.');
  };
  SS.leaveGig = function (G) { leave(G); };
  SS.gigQuit = function (G) { if (G.gig && G.gig.offer.challenge) { G.confirm = null; SS.challengeSaveLeave(G); return; } if (G.gig.outfit) { G.gig = null; G.styleGig = null; G.menu = null; } else leave(G); G.toast('GIG LEFT FOR NOW', 1600, 'Find another at the desk any time.'); };

  // ---------- drawing ----------
  var P = SS.P, R = SS.R, txt = SS.txt;
  function hit(G, x, y, w, h, fn) { G.hits.push({ x: x, y: y, w: w, h: h, fn: fn }); }
  function heart(c, x, y, on) { var col = on ? P.rose : '#e8dccd'; R(x + 1, y, 2, 1, col); R(x + 4, y, 2, 1, col); R(x, y + 1, 7, 2, col); R(x + 1, y + 3, 5, 1, col); R(x + 2, y + 4, 3, 1, col); R(x + 3, y + 5, 1, 1, col); }
  function bigHeart(c, x, y, on) { var col = on ? P.rose : '#e8dccd', s = 3; [[1, 0, 2, 1], [4, 0, 2, 1], [0, 1, 7, 2], [1, 3, 5, 1], [2, 4, 3, 1], [3, 5, 1, 1]].forEach(function (q) { R(x + q[0] * s, y + q[1] * s, q[2] * s, q[3] * s, col); }); }
  // a neighbor's picture: Dot as drawn (visitor-v1); the others from neighbors-v1 (neighbors.js)
  function portrait(G, who, x, y, w, h) {
    var c = G.c; R(x, y, w, h, '#3b2430'); R(x + 1, y + 1, w - 2, h - 2, '#cfe3d3');
    if (who === 'dot') { c.save(); c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip(); var S = Math.max(1, Math.floor((w - 4) / 20)); SS.drawDot(c, x + Math.round((w - 20 * S) / 2), y + 3, S, G.t, true); c.restore(); return; }
    // the others' faces from neighbors-v1: Marco and Jules side by side
    if (SS.drawFigureFace && SS.drawFigureFace(c, who, x, y, w, G.t || 0)) return;   // real people and people she made (people.js)
    var faces = { mj: ['marco', 'jules'], 'marco-jules': ['marco', 'jules'], theo: ['theo'], priya: ['priya'] }[who] || []; c.save(); c.beginPath(); c.rect(x + 1, y + 1, w - 2, h - 2); c.clip();
    faces.forEach(function (f, i) { var S = Math.max(1, Math.floor((w - 4) / 20 / faces.length * 2) / 2); SS.drawNeighbor(c, f, x + Math.round((w - 20 * S * faces.length) / 2) + i * 20 * S, y + 3, S, G.t, {}); });
    c.restore();
  }
  SS.drawGigOffer = function (G, W, H) {
    var c = G.c, m = G.menu, o = POOL[m.offers[m.cur]], wh = WHO[o.who];
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); hit(G, 0, 0, W, H, function () {});
    var w = Math.min(220, W - 12), h = 262, x = (W - w) / 2, y = Math.max(6, Math.round((H - h) / 2));
    R(x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(x, y, w, h, P.tray); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    R(x, y, w, 18, P.rose); txt('A GIG FOR YOU', x + w / 2, y + 6, '#fff', 6, 'center');
    portrait(G, o.who, x + 8, y + 24, 48, 50);
    txt(wh.name, x + 62, y + 28, P.ink, 7, 'left', w - 68); SS.vtFit(wh.rel, x + 62, y + 40, P.soft, 11, w - 68);
    var fh = SS.friendHearts(G, o.who); for (var i = 0; i < 5; i++) heart(c, x + 62 + i * 10, y + 56, i < fh); SS.vt('Friends', x + 116, y + 53, P.soft, 11);
    R(x + 8, y + 80, w - 16, 1, P.trayEdge);
    txt('WHAT ' + wh.she + ' WANT' + (wh.she === 'THEY' ? '' : 'S'), x + 8, y + 86, P.soft, 5);
    SS.hand(c, '"' + o.ask + '."', x + 8, y + 106, 13, P.ink, 'left', w - 16);
    txt('WHERE', x + 8, y + 116, P.soft, 5); SS.vtFit(o.where, x + 8, y + 123, P.ink, 12, w - 16);
    txt(wh.she + ' LIKE' + (wh.she === 'THEY' ? '' : 'S'), x + 8, y + 142, P.soft, 5);
    // the likes' chips, the pay line and the small print stay inside the card in Bigger text (post-switch sweep F 90, Dec 9)
    var tx = x + 8, lw = SS.chipWidths(o.likes.map(function (k) { return LIKES[k].label; }), 11, 8, 4, w - 16); o.likes.forEach(function (k, i) { var tw = lw[i]; R(tx, y + 150, tw, SS.BIG ? 15 : 13, P.cell); SS.vtFit(LIKES[k].label, tx + 4, y + 150, P.ink, 11, tw - 6); tx += tw + 4; });
    txt('PAY', x + 8, y + 172, P.soft, 5); R(x + 8, y + 181, 7, 7, '#e7bb4f'); R(x + 9, y + 182, 5, 5, '#ffd56b'); txt('100 TO 200', x + 18, y + 181, P.ink, 7);
    var payR = x + 18 + Math.ceil(SS.tw('100 TO 200', 7) * (SS.BIG ? 1.12 : 1)) + 6; SS.vtFit('More if ' + wh.she.toLowerCase() + ' love' + (wh.she === 'THEY' ? '' : 's') + ' it', x + w - 8, y + 178, P.soft, 11, x + w - 8 - payR, 'right');
    SS.vtFit('Pieces are lent free. Your coins stay yours.', x + w / 2, y + 196, P.soft, 11, w - 12, 'center');
    m.offers.forEach(function (k, i) { R(x + w / 2 - m.offers.length * 5 + i * 10, y + 214, 6, 6, i === m.cur ? P.rose : P.trayEdge); });
    hit(G, x, y + 80, 40, 130, function () { m.cur = (m.cur + m.offers.length - 1) % m.offers.length; }); hit(G, x + w - 40, y + 80, 40, 130, function () { m.cur = (m.cur + 1) % m.offers.length; });
    var bw = (w - 20) / 2;
    SS.btn(x + 6, y + h - 26, bw, 'NOT NOW', false); hit(G, x + 6, y + h - 28, bw, 20, function () { G.menu = null; });
    SS.btn(x + 14 + bw, y + h - 26, bw, 'ACCEPT', true); hit(G, x + 14 + bw, y + h - 28, bw, 20, function () { SS.acceptGig(G, m.offers[m.cur]); });
  };
  SS.gigOfferPress = function (G, k) { var m = G.menu; if (k === 'left') m.cur = (m.cur + m.offers.length - 1) % m.offers.length; if (k === 'right') m.cur = (m.cur + 1) % m.offers.length; if (k === 'a') SS.acceptGig(G, m.offers[m.cur]); if (k === 'b') G.menu = null; };
  // the banner while she designs (gig-v1, middle): who it's for, the ask, the likes ticking off, Hand in
  SS.drawGigBanner = function (G, W) {
    if (G.gig.outfit) return;   // an outfit gig has its own banner on the Style screen
    if (G.gig.offer.challenge) return SS.drawChallengeBanner(G, W);   // a challenge's banner (challenges.js)
    var c = G.c, g = G.gig, o = g.offer, m = SS.gigMatches(G), x = 4, y = 4, w = W - 32, h = 50;
    R(x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(x, y, w, h, P.tray); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    hit(G, x, y, w, h, function () {});   // taps on the banner stay off the room; set first, so Hand in sits on top of it (fix, Dec 8)
    portrait(G, o.who, x + 4, y + 4, 26, 26);
    txt('FOR ' + WHO[o.who].name, x + 34, y + 5, P.soft, 4);
    // the comfy rule's "room to walk" tick (spec 006 part F), top right, on and off as she places pieces
    var walk = SS.gigRoomToWalk(G), ww = 62; R(x + w - ww - 4, y + 2, ww, 9, walk ? '#e8f3dd' : P.cell); if (walk) SS.check(x + w - ww - 3, y + 3, '#437a47');
    SS.vtFit('room to walk', x + w - ww + 6, y + 1, walk ? '#437a47' : P.soft, 10, ww - 11);
    SS.vtFit(o.ask.length > 34 ? o.ask.slice(0, 33) + '…' : o.ask, x + 34, y + 10, P.ink, 11, w - 38);   // inside the banner in Bigger text (sweep F 90)
    var chips = o.likes.map(function (k) { return SS.likeChip(k, G.W.pieces); }), tx = x + 34, lw = SS.chipWidths(chips, 10, 12, 3, w - 38); o.likes.forEach(function (k, i) { var tw = lw[i]; R(tx, y + 24, tw, 10, m[i] ? '#e8f3dd' : P.cell); if (m[i]) SS.check(tx + 1, y + 25, '#437a47'); SS.vtFit(chips[i], tx + 9, y + 23, m[i] ? '#437a47' : P.soft, 10, tw - 10); tx += tw + 3; });
    var n = m.filter(Boolean).length; SS.vtFit(n + ' of 3 likes matched', x + 34, y + 36, '#437a47', 11, w - 34 - 60);
    R(x + w - 54, y + 35, 50, 12, P.rose); R(x + w - 54, y + 46, 50, 1, P.roseSh); txt('HAND IN', x + w - 29, y + 38, '#fff', 5, 'center');
    hit(G, x + w - 56, y + 33, 54, 16, function () { SS.handIn(G); });
  };
  // the verdict (gig-v1, right): the design, hearts, what they say, the pay, +1 friends, a hint for what they missed
  var SAYS = {
    1: ['"It\'s a start, and I\'m grateful.', 'Maybe next time a little more me?"'],
    2: ['"Oh, it\'s lovely! It\'s nearly just', 'what I pictured."'],
    3: ['"It\'s perfect. I could live in this', 'corner forever. Thank you!"']
  };
  var CROWDED = '"It feels a bit crowded, though."';
  SS.GIG_CROWDED = CROWDED;
  SS.drawGigDone = function (G, W, H) {
    var c = G.c, r = G.menu, o = G.gig.offer, wh = WHO[o.who];
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); hit(G, 0, 0, W, H, function () {});
    var w = Math.min(224, W - 12), h = 282, x = (W - w) / 2, y = Math.max(6, Math.round((H - h) / 2));
    R(x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(x, y, w, h, P.tray); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    R(x, y, w, 18, P.rose); txt(wh.name + (r.hearts === 3 ? ' LOVES IT' : r.hearts === 2 ? ' IS HAPPY' : ' SAYS THANKS'), x + w / 2, y + 6, '#fff', 5, 'center');
    if (r.outfitImg) { R(x + 20, y + 24, w - 40, 70, '#f3d2c4'); c.imageSmoothingEnabled = false; c.drawImage(r.outfitImg, 0, 0, 52, 70, x + w / 2 - 26, y + 24, 52, 70); }
    else { var shot = SS.keepArt(r, 'img', function () { return SS.drawRecipe(r.pic, w - 40, 70, SS.look(new Date(2026, 0, 1, 12), 'sandbox'), 'gig:' + G.gig.start); });
      c.imageSmoothingEnabled = false; c.drawImage(shot, x + 20, y + 24); }
    for (var i = 0; i < 3; i++) bigHeart(c, x + w / 2 - 40 + i * 30, y + 102, i < r.hearts);
    portrait(G, o.who, x + 8, y + 128, 34, 34);
    SAYS[r.hearts].forEach(function (l, i) { SS.vtFit(l, x + 48, y + 128 + i * 12, P.ink, 12, w - 54); });
    if (r.crowded) SS.vtFit(CROWDED, x + 48, y + 152, P.soft, 12, w - 54);   // the comfy rule (placeholder wording; in their voice later)
    R(x + 8, y + 170, w - 16, 1, P.trayEdge);
    var bw = (w - 24) / 2;
    R(x + 8, y + 178, bw, 18, '#fbeedd'); R(x + 12, y + 183, 7, 7, '#e7bb4f'); R(x + 13, y + 184, 5, 5, '#ffd56b'); txt('+' + r.pay, x + 24, y + 183, P.ink, 7);
    R(x + 16 + bw, y + 178, bw, 18, '#fde3ea'); heart(c, x + 20 + bw, y + 184, true); SS.vt('+1 Friends', x + 31 + bw, y + 180, P.roseSh, 12);
    if (r.missed.length) SS.vtFit('Hint: ' + wh.she.toLowerCase() + ' like' + (wh.she === 'THEY' ? '' : 's') + ' ' + (LIKES[r.missed[0]] || SS.OUTFIT_LIKES[r.missed[0]]).label + '. Try again any time.', x + w / 2, y + 204, P.soft, 11, w - 12, 'center');
    SS.btn(x + 6, y + h - 26, bw + 2, 'TRY AGAIN', false); hit(G, x + 6, y + h - 28, bw + 2, 20, function () { G.menu = G.gig && G.gig.outfit ? { kind: 'style', who: 'guest', face: 0, tab: 'tops', page: 0, cur: 0 } : null; });
    SS.btn(x + 14 + bw, y + h - 26, bw + 2, 'DONE', true); hit(G, x + 14 + bw, y + h - 28, bw + 2, 20, function () { SS.gigDone(G); });
  };
  SS.gigDonePress = function (G, k) { if (k === 'a') SS.gigDone(G); if (k === 'b') G.menu = G.gig && G.gig.outfit ? { kind: 'style', who: 'guest', face: 0, tab: 'tops', page: 0, cur: 0 } : null; };
  SS.GIG_WHO = WHO;
})();
