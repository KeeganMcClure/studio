// Sarah's Sim: Challenges (spec 010; mockups/challenges-v1). Client briefs with a twist (bible, Play, Challenges: the
// starting list of 14 is a Claude draft; Keegan's call, Dec 2: build it as drafted, and change rows later).
//   The board: from the title screen, a cork board with a pinned card per challenge; all 14 open from the start, the first
//   three pinned at the top. A card shows the client, the brief, the twist with a ribbon, the kind and her best stars.
//   Doing one: a room (or a yard) of its own, or the Style screen on a model, with the full catalog. A banner shows the brief,
//   the twist checked live (with a word, not only a color) and Hand in. B saves and leaves; her work waits for next time.
//   Stars: 1 the brief's basics, 2 with the twist met, 3 with 2 of the client's 3 hidden likes too. The client's line gives one
//   hint toward a missing star. Only the best counts. A challenge space never touches her homes or coins.
//   Rewards: the first finish gives a themed piece, the first 3 stars a framed ribbon, both into her Life catalog; all 14
//   finished hang a gold ribbon and give a design studio sign. Each row is one challenge, so a new one is a new row.
(function () {
  var P = SS.P, INK = 'rgba(59,36,48,.85)', C = SS.CATALOG;
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function E(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.5, rx), Math.max(.5, ry), 0, 0, 7); c.fill(); }
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; def.craft = true; def.price = def.price || 0; def.challenge = true; C.push(def); SS.DEF[def.id] = def; return def; }
  function legs(M, u0, v0, u1, v1, s, h, part) { [[u0, v0], [u1 - s, v0], [u0, v1 - s], [u1 - s, v1 - s]].forEach(function (q) { M.box(q[0], q[1], s, s, h, 0, part, { hi: false }); }); }

  // ---------- colors: a piece's main color, its hue family (for the color twists) ----------
  function hsl(hex) { var n = parseInt((hex || '#888888').slice(1), 16), r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0, l = (mx + mn) / 2; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return { h: h, s: d ? d / (1 - Math.abs(2 * l - 1) || 1) : 0, l: l }; }
  function pieceColor(p) { var d = SS.DEF[p.id], part = d.parts[0] && d.parts[0][0]; return (p.colors && p.colors[part]) || ((d.swatches[p.sw || 0] || d.swatches[0] || {})[part]) || null; }
  function wornColors(o) { return ['top', 'bottom', 'dress', 'coat', 'shoes', 'hat'].filter(function (k) { return o[k]; }).map(function (k) { var d = SS.CLOTHES.filter(function (q) { return q.id === o[k].id; })[0]; return d && d.sw[o[k].sw || 0] ? d.sw[o[k].sw || 0][1] : null; }).filter(Boolean); }
  function kindOf(o, k) { if (!o[k]) return ''; var d = SS.CLOTHES.filter(function (q) { return q.id === o[k].id; })[0]; return d ? d.kind : ''; }
  function hueDist(a, b) { var d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }
  function seasonOf(hex) { var c = hsl(hex); if (c.l > .82 || (c.h >= 185 && c.h <= 250 && c.s > .2)) return 'winter'; if (c.l > .62 && c.s < .7 && (c.h >= 300 || c.h < 15 || (c.h >= 70 && c.h <= 170))) return 'spring'; if (c.h >= 15 && c.h <= 45 && c.l < .62) return 'fall'; if (c.s > .45 && (c.h < 70 || c.h > 330)) return 'summer'; return 'none'; }

  // ---------- the twists: each says whether it's met and a word for the banner ----------
  var count = function (ps, re) { return ps.filter(function (p) { return re.test(p.id); }).length; };
  var TW = {
    fireplace: function (ps) { var f = count(ps, /fireplace/), t = count(ps, /knit-throw|cozy-throw|blanket|quilt/); return { ok: f >= 1 && t >= 3, rows: [[f >= 1, 'Fireplace'], [t >= 3, 'Throws ' + Math.min(t, 3) + ' of 3']] }; },
    studio: function (ps) { var bed = ps.some(function (p) { return SS.DEF[p.id].use === 'bed'; }), kit = ps.some(function (p) { var d = SS.DEF[p.id]; return d.row === 'kitchen' || d.use === 'stove' || d.use === 'fridge' || /kitchenette/.test(p.id); }), seat = ps.some(function (p) { var u = SS.DEF[p.id].use; return u === 'sofa' || u === 'chair'; }); return { ok: bed && kit && seat, rows: [[bed, 'A bed'], [kit && seat, 'Kitchen and a seat']] }; },
    budget: function (ps, c) { var n = ps.reduce(function (a, p) { return a + (SS.DEF[p.id].price || 0); }, 0); return { ok: ps.length > 0 && n <= c.value, rows: [[n <= c.value, 'Spent ' + n + ' of ' + c.value]] }; },
    oneColor: function (ps) { var cols = ps.map(pieceColor).filter(Boolean).map(hsl).filter(function (h) { return h.s > .2 && h.l > .12 && h.l < .9; }), off = cols.filter(function (h) { return hueDist(h.h, cols[0].h) > 40; }).length; return { ok: cols.length >= 3 && !off, rows: [[cols.length >= 3 && !off, off ? off + ' off-color' : 'One color family']] }; },
    plants: function (ps) { var n = ps.filter(function (p) { var d = SS.DEF[p.id]; return d.tab === 'plants' || d.plant || /plant|fern|monstera|succulent/.test(p.id); }).length; return { ok: n >= 12, rows: [[n >= 12, 'Plants ' + Math.min(n, 12) + ' of 12']] }; },
    cats: function (ps) { var nap = ps.filter(function (p) { return /cat-bed|cat-hammock/.test(p.id); }).length + count(ps, /cat-beds/), play = count(ps, /cat-tree|cat-toy|scratch/); return { ok: nap >= 2 && play >= 1, rows: [[nap >= 2, 'Nap spots ' + Math.min(nap, 2) + ' of 2'], [play >= 1, 'A play spot']] }; },
    keep: function (ps, c) { var n = c.start.filter(function (s) { return ps.some(function (p) { return p.id === s.id; }); }).length; return { ok: n === c.start.length, rows: [[n === c.start.length, 'Kept ' + n + ' of ' + c.start.length]] }; },
    party: function (ps) { var lights = ps.some(function (p) { var d = SS.DEF[p.id]; return d.lamp && d.yard; }), seats = ps.reduce(function (a, p) { var d = SS.DEF[p.id]; return a + (d.use === 'chair' || d.use === 'sofa' ? Math.max(1, Math.round(d.w)) : /bistro/.test(p.id) ? 2 : /bench/.test(p.id) ? 2 : 0); }, 0); return { ok: lights && seats >= 6, rows: [[lights, 'String lights'], [seats >= 6, 'Seats ' + Math.min(seats, 6) + ' of 6']] }; },
    pieces: function (ps, c) { return { ok: ps.length > 0 && ps.length <= c.value, rows: [[ps.length <= c.value, 'Pieces ' + ps.length + ' of ' + c.value]] }; },
    red: function (os) { var ok = os.some(function (o) { return wornColors(o).some(function (x) { var h = hsl(x); return h.s > .35 && (h.h < 15 || h.h > 340) && h.l > .2 && h.l < .75; }); }); return { ok: ok, rows: [[ok, 'Something red']] }; },
    rain: function (os) { var o = os[0], coat = !!o.coat, boots = /boots|rainboots/.test(kindOf(o, 'shoes')); return { ok: coat && boots, rows: [[coat, 'A coat'], [boots, 'Boots']] }; },
    season: function (os) { var cols = wornColors(os[0]), by = {}; cols.forEach(function (x) { var s = seasonOf(x); if (s !== 'none') by[s] = (by[s] || 0) + 1; }); var best = Object.keys(by).sort(function (a, b) { return by[b] - by[a]; })[0], ok = !!best && by[best] >= 3; return { ok: ok, rows: [[ok, ok ? 'Dressed as ' + best : 'Pick a season\'s colors']] }; },
    match: function (os) { var a = os[0], b = os[1] || {}, same = function (k) { return !a[k] && !b[k] || (a[k] && b[k] && a[k].id === b[k].id && (a[k].sw || 0) === (b[k].sw || 0)); }, ok = !!(a.dress || a.top) && ['dress', 'top', 'bottom'].every(same); return { ok: ok, rows: [[ok, ok ? 'They match' : 'Not matching yet']] }; },
    colors: function (os, c) { var hs = wornColors(os[0]).map(hsl), fam = []; hs.forEach(function (h) { var k = h.s < .15 ? (h.l > .7 ? 'light' : h.l < .3 ? 'dark' : 'grey') : Math.round(h.h / 30) % 12; if (fam.indexOf(k) < 0) fam.push(k); }); return { ok: hs.length >= 3 && fam.length <= c.value, rows: [[fam.length <= c.value, 'Colors ' + fam.length + ' of ' + c.value]] }; }
  };
  // the basics for 1 star
  function basicsRoom(ps) { var seat = ps.some(function (p) { var u = SS.DEF[p.id].use; return u === 'sofa' || u === 'chair' || u === 'bed'; }), light = ps.some(function (p) { var d = SS.DEF[p.id]; return d.lamp || d.light; }), decor = ps.some(function (p) { var d = SS.DEF[p.id]; return d.kind === 'wall' || d.kind === 'small' || d.tab === 'plants' || d.tab === 'decor'; }); return { ok: seat && light && decor, miss: !seat ? 'somewhere to sit' : !light ? 'some light' : 'a little decor' }; }
  function basicsYard(ps) { var seat = ps.some(function (p) { var d = SS.DEF[p.id]; return d.use === 'chair' || /bench|bistro/.test(p.id); }); return { ok: seat && ps.length >= 4, miss: !seat ? 'somewhere to sit' : 'a few more pieces' }; }
  function basicsOutfit(os) { var ok = os.every(function (o) { return (o.dress || (o.top && o.bottom)) && o.shoes; }); return { ok: ok, miss: 'a full outfit, shoes too' }; }

  // ---------- the 14 (bible, Play, Challenges; client looks, spaces, hidden likes and rewards are Claude drafts) ----------
  var L = function (skin, hair, shade, top, sw) { return { look: { face: 'oval', eyes: 'round', eye: skin % 4, nose: 'button', lips: 'smile', lip: 1, build: 'slim', skin: skin }, outfit: { hair: hair, shade: shade, top: { id: top || 'plain-tee', sw: sw || 0 }, bottom: { id: 'straight-jeans', sw: 0 } } }; };
  var CH = SS.CHALLENGES = [
    { id: 1, title: 'Winter cabin', brief: 'For a couple escaping the city', twist: 'Fireplace and 3 throws', type: 'fireplace', kind: 'room', w: 6, d: 5, floor: 'oak', paper: 'cream', likes: ['warm', 'rug', 'lights'], client: [L(1, 'buzz', 1, 'green-flannel'), L(2, 'bob', 3)], who: 'The couple', reward: 'stone-fireplace' },
    { id: 2, title: 'Tiny studio', brief: 'For a student, in one 6 × 6 room', twist: 'Bed, kitchen and seating', type: 'studio', kind: 'room', w: 6, d: 6, floor: 'planks', paper: 'sage', likes: ['plants', 'table', 'soft'], client: [L(4, 'curls', 1)], who: 'The student', reward: 'kitchenette' },
    { id: 3, title: 'First apartment', brief: 'A first living room', twist: 'Budget: 800 coins', type: 'budget', value: 800, kind: 'room', w: 6, d: 5, floor: 'planks', paper: 'cream', likes: ['seating', 'art', 'plants'], client: [L(0, 'straight', 0)], who: 'The new tenant', reward: 'thrift-armchair' },
    { id: 4, title: 'Calm bedroom', brief: 'Somewhere to really rest', twist: 'One color family', type: 'oneColor', kind: 'room', w: 6, d: 5, floor: 'carpet', paper: 'sage', likes: ['bed', 'soft', 'lights'], client: [L(5, 'topknot', 1)], who: 'The night owl', reward: 'macrame-hanging' },
    { id: 5, title: 'Plant sunroom', brief: 'For a plant collector', twist: '12 plants or more', type: 'plants', kind: 'room', w: 6, d: 6, floor: 'tile', paper: 'cream', likes: ['seating', 'warm', 'rug'], client: [L(3, 'waves', 2)], who: 'The plant collector', reward: 'plant-ladder' },
    { id: 6, title: 'Cat café corner', brief: 'For two very picky cats', twist: 'A nap and play spot for both', type: 'cats', kind: 'room', w: 6, d: 5, floor: 'planks', paper: 'rose', likes: ['soft', 'table', 'plants'], client: [L(1, 'bob', 0)], who: 'The café owner', reward: 'cat-hammock' },
    { id: 7, title: 'Grandma\'s kitchen', brief: 'A kitchen refresh', twist: 'Keep her three old pieces', type: 'keep', kind: 'room', w: 6, d: 5, floor: 'check', paper: 'rose', likes: ['warm', 'table', 'plants'], start: [{ id: 'sink-cabinet', sw: 1 }, { id: 'kitchen-stool', sw: 2 }, { id: 'low-cabinet', sw: 1 }], client: [L(0, 'bun', 6)], who: 'Grandma', reward: 'grandma-hutch' },
    { id: 8, title: 'Garden party', brief: 'A yard for a summer party', twist: 'String lights and seats for 6', type: 'party', kind: 'yard', w: 8, d: 7, likes: ['plants', 'warm', 'table'], client: [L(2, 'shag', 0, 'mauve-tee')], who: 'The host', reward: 'fire-pit' },
    { id: 9, title: 'Date night', brief: 'An outfit for a dinner out', twist: 'Something red', type: 'red', kind: 'outfit', likes: ['dressy', 'color', 'hat'], client: [L(1, 'pinned', 3)], who: 'Your friend', reward: 'date-candles' },
    { id: 10, title: 'Rainy day', brief: 'Out in the rain', twist: 'A coat and boots, still cute', type: 'rain', kind: 'outfit', likes: ['color', 'hat', 'comfy'], client: [L(3, 'curls', 0)], who: 'The commuter', reward: 'umbrella-stand' },
    { id: 11, title: 'Costume party', brief: 'A look for a costume party', twist: 'Dress as a season', type: 'season', kind: 'outfit', likes: ['color', 'hat', 'dressy'], client: [L(2, 'waves', 4)], who: 'The party host', reward: 'costume-trunk' },
    { id: 12, title: 'Matching pajamas', brief: 'For a cozy couple', twist: 'Both outfits match', type: 'match', kind: 'outfit', pair: true, likes: ['comfy', 'comfy-shoes', 'warm'], client: [L(1, 'buzz', 1, 'green-flannel'), L(1, 'pinned', 3)], who: 'The couple', reward: 'matching-mugs' },
    { id: 13, title: 'Interview day', brief: 'For a job at a design studio', twist: 'Three colors at most', type: 'colors', value: 3, kind: 'outfit', likes: ['dressy', 'dark', 'comfy-shoes'], client: [L(4, 'fade', 0)], who: 'The candidate', reward: 'portfolio-lamp' },
    { id: 14, title: 'Reading nook', brief: 'A little nook for books', twist: '8 pieces at most', type: 'pieces', value: 8, kind: 'room', w: 5, d: 4, floor: 'walnut', paper: 'nina', likes: ['books', 'seating', 'lights'], client: [L(0, 'shag', 2)], who: 'The reader', reward: 'nook-bench' }
  ];
  CH.forEach(function (c) { c.ribbon = 'ribbon-' + c.id; });

  // ---------- saved progress: one record per challenge, kept on its own (spec 010, Saves) ----------
  var REC = null;
  function load() { if (!REC) { try { REC = JSON.parse(SS.store.get('challenges') || '{}'); } catch (e) { REC = {}; } REC.c = REC.c || {}; REC.given = REC.given || []; } return REC; }
  function save() { SS.store.set('challenges', JSON.stringify(load())); }
  SS.challengeRec = function (id) { var r = load(); return r.c[id] || (r.c[id] = { best: 0, wip: null, design: null, rewarded: [] }); };
  SS.challengeOwns = function (id) { return load().given.indexOf(id) >= 0; };   // her Life catalog has it (game.js, catalogList)
  SS.forgetChallenges = function () { REC = null; };
  function give(id) { var r = load(); if (r.given.indexOf(id) < 0) r.given.push(id); }
  SS.challengesDone = function () { return CH.filter(function (c) { return SS.challengeRec(c.id).best > 0; }).length; };

  // ---------- the live check ----------
  function outfitsNow(G) { var g = G.styleGig; if (!g) return []; return (g.done || []).map(function (q) { return q.outfit; }).concat([g.outfit]); }
  SS.challengeCheck = function (G, c) {
    var room = c.kind !== 'outfit', ps = room ? G.W.pieces.filter(function (p) { return !p.host || true; }) : null, os = room ? null : outfitsNow(G);
    var tw = TW[c.type](room ? ps : os, c), base = c.kind === 'room' ? basicsRoom(ps) : c.kind === 'yard' ? basicsYard(ps) : basicsOutfit(os);
    var likes = c.likes.map(function (k) { return room ? (SS.GIG_LIKES[k] ? SS.GIG_LIKES[k].test(ps) : false) : os.some(function (o) { return SS.OUTFIT_LIKES[k].test(o); }); });
    var stars = 1; if (base.ok && tw.ok) stars = 2; if (stars === 2 && likes.filter(Boolean).length >= 2) stars = 3;
    return { tw: tw, base: base, likes: likes, stars: stars };
  };

  // ---------- doing one ----------
  SS.openChallenges = function (G) {
    G.openMode('sandbox');   // a challenge space never touches her homes or coins; it borrows Sandbox's full catalog
    G.knock = null; G.party = null;
    G.menu = { kind: 'board', cur: 0, page: 0 };
  };
  SS.startChallenge = function (G, id) {
    var c = CH.filter(function (q) { return q.id === id; })[0], rec = SS.challengeRec(id); if (!c) return;
    G.menu = null; G.chal = c;
    if (c.kind === 'outfit') {
      var M = function (who) { var o = JSON.parse(JSON.stringify(SS.outfitOf(G, who))); return { who: 'model-' + who, name: who.toUpperCase(), likes: [], look: JSON.parse(JSON.stringify(SS.RAW_LOOKS[who])), outfit: o }; };
      var guests = c.pair ? [M('keegan'), M('sarah')] : [M('sarah')];
      if (rec.wip && rec.wip.outfits) rec.wip.outfits.forEach(function (o, i) { if (guests[i]) guests[i].outfit = o; });
      SS.GUEST_LOOKS = SS.GUEST_LOOKS || {}; guests.forEach(function (g) { SS.GUEST_LOOKS[g.who] = { look: g.look, outfit: g.outfit }; });
      SS.startOutfitGig(G, { kind: 'outfit', ask: c.brief, challenge: id, guests: guests.map(function (g) { return { who: g.who, name: g.name, likes: [] }; }) });
      G.toastT = null; G.toast('#' + id + ' ' + c.title.toUpperCase(), 2000, c.twist + '. Hand it in from the banner.');
      return;
    }
    var o = { kind: 'room', ask: c.brief, where: c.title, w: c.w, d: c.d, floor: c.floor || 'planks', paper: c.paper || 'cream', likes: c.likes.slice(), who: 'challenge', challenge: id };
    if (rec.wip && rec.wip.pieces) o.keep = rec.wip.pieces;
    SS.startGig(G, o);
    if (c.kind === 'yard') { // an empty yard: no room, just the lot's open ground, with the yard tabs
      var home = { id: 'gig', name: 'YARD', lot: c.w + 4, lotName: '', at: [2, 2], w: c.w, d: c.d, floors: [{ rooms: [], openings: [], windows: [] }], stairs: [], pieces: [] };
      SS.HOMES.gig = home; G.W = SS.World(home, []); (o.keep || []).forEach(function (p) { G.W.add(JSON.parse(JSON.stringify(p))); });
      SS.view.L = G.W.lot; G.centerCam(true); G.tray.tab = 'ybeds'; G.changed(false);
    } else G.tray.tab = 'seating';
    if (c.start && !(rec.wip && rec.wip.pieces)) c.start.forEach(function (s, i) { var p = { id: s.id, sw: s.sw, f: 0, x: G.W.ax + 1 + i * 2, y: G.W.ay, r: 0 }; if (G.W.check(p).ok) G.W.add(p); else SS.placeNear(G, s.id, G.W.pieces[0] || p); });
    G.toastT = null; G.toast('#' + id + ' ' + c.title.toUpperCase(), 2000, c.twist + '. Pieces are free here.');
  };
  SS.challengeTabs = function (G) { return G.gig && G.chal && G.chal.kind === 'yard' ? SS.YARD_TABS : null; };
  function strip(ps) { return JSON.parse(JSON.stringify(ps.map(function (p) { var q = {}; for (var k in p) if (k !== 'work') q[k] = p[k]; return q; }))); }
  // Hand in: the result card (frame 3)
  SS.challengeHandIn = function (G) {
    var c = G.chal, ck = SS.challengeCheck(G, c), rec = SS.challengeRec(c.id), first = rec.best === 0, got = [];
    var pic = null, outfitImg = null;
    if (c.kind === 'outfit') outfitImg = SS.figure(G, 'guest', 0, 0);
    else pic = { home: 'gig', f: 0, x: G.W.ax + c.w / 2, y: G.W.ay + c.d / 2, k: SS.view.k, pieces: strip(G.W.pieces), agents: [], span: 22 * Math.max(c.w, c.d) + 30 };
    if (ck.stars > rec.best) rec.best = ck.stars;
    if (first && rec.rewarded.indexOf(c.reward) < 0) { rec.rewarded.push(c.reward); give(c.reward); got.push(c.reward); }
    if (ck.stars === 3 && rec.rewarded.indexOf(c.ribbon) < 0) { rec.rewarded.push(c.ribbon); give(c.ribbon); got.push(c.ribbon); }
    if (SS.challengesDone() === CH.length && load().given.indexOf('studio-sign') < 0) { give('studio-sign'); got.push('studio-sign'); }
    rec.design = c.kind === 'outfit' ? { outfits: outfitsNow(G) } : { pieces: strip(G.W.pieces) };
    rec.wip = rec.design;
    save();
    // the client's line: one hint toward a missing star
    var line = ck.stars === 3 ? 'It\'s perfect. I love every bit of it!' : !ck.base.ok ? 'Lovely start! It still needs ' + ck.base.miss + '.' : !ck.tw.ok ? 'So close. Remember: ' + c.twist.toLowerCase() + '.' : 'I love it! I was hoping for ' + (c.kind === 'outfit' ? SS.OUTFIT_LIKES : SS.GIG_LIKES)[c.likes[ck.likes.indexOf(false)]].label + ' too.';
    G.menu = { kind: 'chalres', stars: ck.stars, best: rec.best, got: got, line: line, pic: pic, outfitImg: outfitImg, img: null, t0: performance.now() };
  };
  function finish(G) { var g = G.gig; if (g && g.outfit) { G.gig = null; G.styleGig = null; G.menu = null; } else if (g) { G.menu = null; SS.leaveGig(G); } G.chal = null; G.menu = { kind: 'board', cur: 0, page: 0 }; }
  SS.challengeDone = function (G) { finish(G); };
  SS.challengeAgain = function (G) { var m = G.menu; G.menu = null; if (G.gig && G.gig.outfit) SS.openStyle(G, 'guest'); };
  // B: save and leave, her work waits (spec 010, part B, Leaving)
  SS.challengeSaveLeave = function (G) {
    var c = G.chal, rec = SS.challengeRec(c.id);
    rec.wip = c.kind === 'outfit' ? { outfits: outfitsNow(G) } : { pieces: strip(G.W.pieces) }; save();
    finish(G); G.toast('SAVED FOR LATER', 1400, 'Your design waits on the board.');
  };

  // ---------- drawing: client faces ----------
  function face(c, look, x, y, sz) {   // in pictures where the client has them (Keegan's pick Dec 10, Style sweep F 4): the same head crop
    var LF = SS.lookFigure(look.look, look.outfit, SS.HAIR_SHADES[look.outfit.shade || 0] || SS.HAIR_SHADES[0], 0), img = LF.img, cw = Math.min(img.width, 30), wn = LF.win(Math.round((52 - cw) / 2), 2, cw, cw), side = Math.max(wn[2], wn[3]);
    c.imageSmoothingEnabled = false; c.drawImage(img, wn[0] - Math.round((side - wn[2]) / 2), wn[1], side, side, x, y, sz, sz);
  }
  function clientFaces(c, ch, x, y, sz) { R(c, x, y, sz, sz, '#3b2430'); R(c, x + 1, y + 1, sz - 2, sz - 2, '#cfe3d3'); var n = ch.client.length, s = n > 1 ? Math.floor((sz - 2) / 2) : sz - 2; ch.client.forEach(function (l, i) { face(c, l, x + 1 + i * s, y + 1 + (n > 1 ? Math.floor(s / 2) : 0), s); }); }
  function star(c, x, y, on, s) { s = s || 1; var col = on ? '#f3c63e' : '#e8dccd', sh = on ? '#c78f3e' : '#d6c6b4'; c.fillStyle = sh; c.beginPath(); for (var p = 0; p < 10; p++) { var r = (p % 2 ? 2.4 : 5.5) * s, an = -Math.PI / 2 + p * Math.PI / 5; c.lineTo(x + Math.cos(an) * r, y + 1 + Math.sin(an) * r); } c.fill(); c.fillStyle = col; c.beginPath(); for (var q = 0; q < 10; q++) { var r2 = (q % 2 ? 2.4 : 5.5) * s, an2 = -Math.PI / 2 + q * Math.PI / 5; c.lineTo(x + Math.cos(an2) * r2, y + Math.sin(an2) * r2); } c.fill(); }
  function ribbon(c, x, y, col) { R(c, x, y, 5, 7, col); R(c, x, y + 7, 2, 2, col); R(c, x + 3, y + 7, 2, 2, col); R(c, x + 1, y + 1, 3, 2, 'rgba(255,255,255,.5)'); }
  SS.challengeStar = function (c, x, y, on, s) { star(c, x, y, on, s); };

  // ---------- the board (frame 1) ----------
  SS.drawBoard = function (G, W, H) {
    var c = G.c, m = G.menu, txt = SS.txt, hit = SS.hit;
    R(c, 0, 0, W, H, '#8e5a37'); R(c, 4, 4, W - 8, H - 8, '#c88d5a'); for (var i = 0; i < 90; i++) R(c, 6 + (i * 37) % (W - 12), 6 + (i * 53) % (H - 12), 1, 1, i % 2 ? '#b77d4c' : '#d9a06b');
    SS.hit(G, 0, 0, W, H, function () {}, { block: true });
    R(c, 10, 8, W - 20, 22, '#fff6ea'); R(c, 10, 29, W - 20, 1, P.trayEdge); R(c, 14, 7, 3, 4, P.rose); R(c, W - 17, 7, 3, 4, P.rose);
    txt('CHALLENGES', 16, 15, P.ink, 8);
    var done = SS.challengesDone(); var dn = done + ' OF ' + CH.length; ribbon(c, Math.min(W - 62, W - 24 - Math.ceil(SS.tw(dn, 6) * (SS.BIG ? 1.12 : 1))), 13, done === CH.length ? '#e7bb4f' : P.rose); txt(dn, W - 16, 15, P.soft, 6, 'right');
    var per = H < 300 ? 4 : 6, pages = Math.ceil(CH.length / per); if (m.page >= pages) m.page = pages - 1;
    var top = 36; if (m.page === 0) { SS.vt('Start here', 12, top - 3, '#fff6ea', 11); var shx = Math.max(64, 16 + SS.vtw('Start here', 11)); R(c, shx, top + 3, W - 12 - shx, 1, '#fff6ea');   // the line starts after the words, in Bigger text too
      top += 10; }
    var cw = (W - 24) / 2, ch = Math.floor((H - top - 34) / (per / 2)) - 4;
    CH.slice(m.page * per, m.page * per + per).forEach(function (q, j) {
      var idx = m.page * per + j, x = 8 + (j % 2) * (cw + 8), y = top + Math.floor(j / 2) * (ch + 4), on = m.cur === idx, rec = SS.challengeRec(q.id);
      R(c, x + 2, y + 3, cw, ch, 'rgba(34,23,31,.3)'); R(c, x, y, cw, ch, '#fff6ea'); if (on) { c.strokeStyle = P.rose; c.lineWidth = 2; c.strokeRect(x + 1, y + 1, cw - 2, ch - 2); c.lineWidth = 1; }
      R(c, x + cw / 2 - 1, y - 2, 3, 4, ['#e46f8b', '#e7bb4f', '#7fa7a0', '#8f7bc0'][idx % 4]);
      clientFaces(c, q, x + 4, y + 5, 22);
      txt(q.kind.toUpperCase(), x + 30, y + 6, q.kind === 'outfit' ? '#8f7bc0' : '#5d8580', 4); txt('#' + q.id, x + cw - 4, y + 6, P.soft, 4, 'right');
      SS.vtFit(q.title, x + 30, y + 11, P.ink, 11, cw - 33);   // inside the card in Bigger text (post-switch sweep F 90)
      R(c, x + 3, y + 30, cw - 6, Math.max(12, ch - 46), '#fde3ea'); ribbon(c, x + 5, y + 32, P.rose);
      var tw = q.twist, lines = []; tw.split(' ').forEach(function (w) { var l = lines[lines.length - 1]; if (l !== undefined && SS.vtw(l + ' ' + w, 10) < cw - 18) lines[lines.length - 1] = l + ' ' + w; else lines.push(w); });
      lines.slice(0, Math.max(1, Math.floor((ch - 46) / 9))).forEach(function (l, k) { SS.vt(l, x + 13, y + 30 + k * 9, P.roseSh, 10); });
      for (var s = 0; s < 3; s++) star(c, x + 8 + s * 11, y + ch - 9, s < rec.best, .8);
      txt(rec.best ? rec.best + '/3' : 'NEW', x + 42, y + ch - 12, rec.best ? P.ink : P.rose, 5);
      if (rec.best) ribbon(c, x + cw - 10, y + ch - 14, '#e7bb4f');
      hit(G, x, y, cw, ch, function () { if (m.cur === idx) SS.startChallenge(G, q.id); else m.cur = idx; }, j === 0 ? { tip: 'card0' } : null);
    });
    var by = H - 26; R(c, 6, by - 2, W - 12, 22, '#fff6ea');
    SS.btn(8, by + 1, 76, 'START #' + CH[m.cur].id, true, 16, 6); hit(G, 6, by - 1, 80, 20, function () { SS.startChallenge(G, CH[m.cur].id); });
    SS.btn(88, by + 1, 40, 'BACK', false, 16, 6); hit(G, 86, by - 1, 44, 20, function () { SS.leaveBoard(G); });
    // the Guide (spec 011; Keegan's pick A, Dec 4): Challenges has no Start menu, so the board has its own GUIDE button
    SS.btn(132, by + 1, 40, 'GUIDE', false, 16, 6); hit(G, 130, by - 1, 44, 20, function () { SS.openGuide(G); }, { boardGuide: true });
    if (pages > 1) { txt((m.page < pages - 1 ? (CH.length - (m.page + 1) * per) + ' MORE ›' : '‹ BACK'), W - 12, by + 6, P.soft, 5, 'right'); hit(G, 176, by - 1, W - 182, 20, function () { m.page = (m.page + 1) % pages; m.cur = m.page * per; }); }
  };
  SS.leaveBoard = function (G) { G.menu = null; G.changed(true); G.screen = 'title'; G.titleCur = 0; };
  SS.boardPress = function (G, k) {
    var m = G.menu, per = G.H < 300 ? 4 : 6;
    if (k === 'left') m.cur = Math.max(0, m.cur - 1); if (k === 'right') m.cur = Math.min(CH.length - 1, m.cur + 1);
    if (k === 'up') m.cur = Math.max(0, m.cur - 2); if (k === 'down') m.cur = Math.min(CH.length - 1, m.cur + 2);
    m.page = Math.floor(m.cur / per);
    if (k === 'a') SS.startChallenge(G, CH[m.cur].id); if (k === 'b' || k === 'start') SS.leaveBoard(G); if (k === 'select') SS.openGuide(G);   // Select: the Guide
  };

  // ---------- the banner (frame 2): the brief, the twist checked live, Hand in ----------
  SS.drawChallengeBanner = function (G, W, y0) {
    var c = G.c, ch = G.chal, ck = SS.challengeCheck(G, ch), x = 4, y = y0 || 4, w = W - (y0 ? 8 : 32), h = 44, txt = SS.txt;
    R(c, x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(c, x, y, w, h, '#fff6ea'); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    clientFaces(c, ch, x + 3, y + 3, 18);
    txt('#' + ch.id + ' ' + ch.title.toUpperCase(), x + 25, y + 4, P.ink, 5);
    SS.vtFit(ch.brief, x + 25, y + 9, P.soft, 10, w - 28);
    R(c, x + 3, y + 22, w - 56, 19, '#fde3ea'); ribbon(c, x + 5, y + 24, P.rose);
    ck.tw.rows.slice(0, 2).forEach(function (r, i) { var ry = y + 22 + i * 9; R(c, x + 13, ry + 2, 6, 6, r[0] ? '#8fd08c' : '#fff'); c.strokeStyle = r[0] ? '#437a47' : P.soft; c.strokeRect(x + 13.5, ry + 2.5, 5, 5); if (r[0]) SS.check(x + 13, ry + 2, '#437a47'); SS.vtFit(r[1], x + 22, ry, r[0] ? '#437a47' : P.roseSh, 10, w - 56 - 22); });
    R(c, x + w - 50, y + 22, 46, 19, P.rose); R(c, x + w - 50, y + 40, 46, 1, P.roseSh); txt('HAND', x + w - 27, y + 25, '#fff', 5, 'center'); txt('IN', x + w - 27, y + 33, '#fff', 5, 'center');
    SS.hit(G, x + w - 52, y + 20, 50, 23, function () { if (G.hold) return; SS.challengeHandIn(G); });
  };

  // ---------- the result card (frame 3) ----------
  SS.drawChallengeResult = function (G, W, H) {
    var c = G.c, r = G.menu, ch = G.chal, txt = SS.txt, hit = SS.hit, t = (performance.now() - r.t0) / 1000;
    R(c, 0, 0, W, H, 'rgba(34,18,28,.7)'); hit(G, 0, 0, W, H, function () {}, { block: true });
    var w = Math.min(224, W - 12), h = Math.min(H - 12, 300), x = (W - w) / 2, y = Math.max(6, (H - h) / 2);
    R(c, x, y, w, h, '#fff6ea'); c.setLineDash([2, 2]); c.strokeStyle = P.rose; c.strokeRect(x + 3.5, y + 3.5, w - 7, h - 7); c.setLineDash([]); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    txt('#' + ch.id + ' ' + ch.title.toUpperCase(), x + w / 2, y + 10, P.ink, 7, 'center');
    for (var s = 0; s < 3; s++) star(c, x + w / 2 - 26 + s * 26, y + 30, s < r.stars && t > .3 + s * .35, 1.6);   // they fill in one by one
    var ph = Math.min(90, h - 186), px = x + 12, py = y + 44;
    R(c, px - 2, py - 2, w - 20, ph + 4, '#fff'); R(c, px + (w - 24) / 2 - 1, py - 4, 3, 4, P.rose);
    if (r.outfitImg) { R(c, px, py, w - 24, ph, '#f3d2c4'); c.imageSmoothingEnabled = false; var k = Math.min(1, ph / r.outfitImg.height); c.drawImage(r.outfitImg, Math.round(px + (w - 24) / 2 - r.outfitImg.width * k / 2), py, r.outfitImg.width * k, r.outfitImg.height * k); }
    else { var shot = SS.keepArt(r, 'img', function () { return SS.drawRecipe(r.pic, w - 24, ph, SS.look(new Date(2026, 0, 1, 12), 'sandbox'), 'chal:' + ch.id + ':' + r.t0); }); c.imageSmoothingEnabled = false; c.drawImage(shot, px, py); }
    var ly = py + ph + 8;
    clientFaces(c, ch, x + 10, ly, 30);
    var words = ('"' + r.line + '"').split(' '), lines = ['']; words.forEach(function (wd) { var l = lines[lines.length - 1]; if (SS.vtw(l + ' ' + wd, 11) < w - 56) lines[lines.length - 1] = (l ? l + ' ' : '') + wd; else lines.push(wd); });
    lines.slice(0, 3).forEach(function (l, i) { SS.vt(l, x + 46, ly + i * 10, P.ink, 11); });
    SS.vt(ch.who, x + w - 10, ly + 30, P.soft, 10, 'right');
    var gy = ly + 44;
    if (r.got.length) { R(c, x + 8, gy, w - 16, 22, '#eef6e6'); R(c, x + 8, gy + 21, w - 16, 1, '#b9d8a0'); var nm = r.got.map(function (id) { return SS.DEF[id].name.toUpperCase(); }).join(', '); txt('NEW: ' + (nm.length > 26 ? nm.slice(0, 25) + '…' : nm), x + 12, gy + 4, '#437a47', 5); SS.vt('In your Life catalog', x + 12, gy + 10, '#437a47', 10); }
    SS.vtFit(r.stars < 3 ? 'Try again any time. Only your best counts.' : 'Your best: three stars!', x + w / 2, gy + 26, P.soft, 10, w - 12, 'center');
    var by = y + h - 24;
    SS.btn(x + 8, by, 92, 'TRY AGAIN', false, 16, 6); hit(G, x + 6, by - 2, 96, 20, function () { SS.challengeAgain(G); });
    SS.btn(x + w - 100, by, 92, 'DONE', true, 16, 6); hit(G, x + w - 102, by - 2, 96, 20, function () { SS.challengeDone(G); });
  };
  SS.resultPress = function (G, k) { if (k === 'a') SS.challengeDone(G); if (k === 'b') SS.challengeAgain(G); };

  // ---------- the reward pieces (Claude draft): a themed piece per challenge, a framed ribbon for 3 stars, the studio sign ----------
  add({ id: 'stone-fireplace', name: 'Stone fireplace', tab: 'decor', w: 2, d: 1, kind: 'floor', h: 44, lamp: true, use: 'lamp', moves: 'glow', light: { u: 1, v: .7, h: 10, r: 60 },
    parts: [['stone', 'metal'], ['mantel', 'wood']], swatches: [{ stone: '#c9b89c', mantel: '#8e5a37' }, { stone: '#b0aaa3', mantel: '#55311d' }, { stone: '#d9b48a', mantel: '#fff1e2' }, { stone: '#9e9aa5', mantel: '#cf9d68' }],
    draw: function (M) {
      M.shadow(0, .05, 2, .9);
      var b = M.box(.05, .1, 1.9, .75, 36, 0, 'stone');
      M.on(b, function (c) { var S = M.ramp('stone'); for (var k = 0; k < 14; k++) { var p = M.p(.15 + (k % 5) * .4, .85, 4 + Math.floor(k / 5) * 11 + (k % 2) * 4); R(c, p[0], p[1], 6, 4, k % 2 ? S[0] : S[2]); } if (M.vis('+v')) { var a = M.p(.6, .85, 2), e = M.p(1.4, .85, 20); R(c, a[0], e[1] + (a[0] - e[0]) / 2, e[0] - a[0], a[1] - e[1], '#2b2226'); var on = M.inst && M.inst.lit !== false, fx = (a[0] + e[0]) / 2, fy = a[1] - 2; if (on) { E(c, fx, fy - 3, 5, 4, '#e8862e'); E(c, fx, fy - 5, 3, 3, '#f7d24a'); E(c, fx, fy - 6, 1.5, 2, '#fff3c4'); } R(c, fx - 6, fy, 12, 2, '#6b452d'); } });
      M.box(0, .05, 2, .85, 3, 36, 'mantel');
      if (M.props()) M.spr(1, .4, 39, function (c, x, y) { R(c, x - 14, y - 6, 4, 6, '#fff1e2'); R(c, x - 13, y - 8, 2, 2, '#f7d24a'); R(c, x + 8, y - 8, 6, 8, '#7fa7a0'); R(c, x - 3, y - 5, 5, 5, '#e46f8b'); }, [.8, 8]);
    } });
  add({ id: 'kitchenette', name: 'Kitchenette', tab: 'storage', row: 'kitchen', w: 2, d: 1, kind: 'floor', h: 34, use: 'stove', top: 22,
    parts: [['cabinet', 'wood'], ['top', 'plain']], swatches: [{ cabinet: '#9cc1b6', top: '#fff1e2' }, { cabinet: '#fff1e2', top: '#cf9d68' }, { cabinet: '#e46f8b', top: '#fff6ea' }, { cabinet: '#3d4a6b', top: '#e6e1da' }],
    draw: function (M) {
      M.shadow(.05, .1, 1.9, .8);
      var b = M.box(.05, .12, 1.9, .76, 20, 0, 'cabinet');
      M.on(b, function (c) { if (!M.vis('+v')) return; [.5, 1.5].forEach(function (u) { var p = M.p(u, .88, 12); R(c, p[0] - 1, p[1], 3, 1, INK); }); SS.line(c, M.p(1, .88, 0), M.p(1, .88, 20), 'rgba(59,36,48,.4)'); });
      M.box(.03, .1, 1.94, .8, 2, 20, 'top');
      M.spr(.5, .5, 22, function (c, x, y) { E(c, x - 3, y, 3, 1.5, '#3b3236'); E(c, x + 4, y + 1, 3, 1.5, '#3b3236'); R(c, x + 2, y - 5, 5, 4, '#c78f3e'); }, [.3, 6]);
      M.spr(1.45, .45, 22, function (c, x, y) { R(c, x - 5, y - 2, 10, 3, '#bfe3ef'); R(c, x + 3, y - 8, 1, 6, '#e6e1da'); R(c, x + 1, y - 8, 3, 1, '#e6e1da'); }, [.3, 8]);
    } });
  add({ id: 'thrift-armchair', name: 'Thrifted armchair', tab: 'seating', w: 1, d: 1, kind: 'floor', h: 30, use: 'chair', seat: 13, nap: true,
    parts: [['fabric', 'fab'], ['legs', 'wood']], swatches: [{ fabric: '#c96f45', legs: '#55311d' }, { fabric: '#7fa7a0', legs: '#8e5a37' }, { fabric: '#e7b75f', legs: '#55311d' }, { fabric: '#c8a6d8', legs: '#cf9d68' }],
    draw: function (M) { M.shadow(.08, .08, .84, .84); legs(M, .14, .14, .86, .86, .06, 6, 'legs'); M.box(.1, .12, .8, .76, 8, 6, 'fabric'); M.box(.1, .1, .8, .18, 22, 6, 'fabric'); M.box(.1, .1, .16, .78, 14, 6, 'fabric'); M.box(.74, .1, .16, .78, 14, 6, 'fabric'); M.box(.28, .5, .3, .3, 1, 14, '#f3d38a', { tex: 'fab' }); } });
  add({ id: 'macrame-hanging', name: 'Macramé wall hanging', tab: 'wall', w: 1, d: .1, kind: 'wall', mount: 18, h: 32,
    parts: [['cord', 'fab']], swatches: [{ cord: '#f3e6d6' }, { cord: '#9cc1b6' }, { cord: '#e6d3b0' }, { cord: '#f3d2c4' }],
    draw: function (M) { M.box(.15, 0, .7, .05, 2, 30, '#8e5a37'); M.spr(.5, .06, 0, function (c) { var K = M.ramp('cord'); for (var k = 0; k < 8; k++) { var a = M.p(.2 + k * .085, .07, 30), b = M.p(.2 + k * .085, .07, 4 + (k % 3) * 3); SS.line(c, a, b, k % 2 ? K[1] : K[0]); } var m = M.p(.5, .07, 18); E(c, m[0], m[1], 5, 3, K[2]); }, [.4, 30]); } });
  add({ id: 'plant-ladder', name: 'Plant ladder', tab: 'plants', w: 1, d: 1, kind: 'floor', h: 50,
    parts: [['wood', 'wood']], swatches: [{ wood: '#cf9d68' }, { wood: '#fff1e2' }, { wood: '#55311d' }, { wood: '#7fa7a0' }],
    draw: function (M) { M.shadow(.1, .1, .8, .8); M.box(.1, .2, .06, .6, 48, 0, 'wood'); M.box(.84, .2, .06, .6, 48, 0, 'wood'); [10, 24, 38].forEach(function (z, i) { M.box(.1, .3 + i * .1, .8, .3, 2, z, 'wood'); M.spr(.5, .45 + i * .1, z + 2, function (c, x, y) { [-6, 0, 6].forEach(function (o, k) { R(c, x + o - 2, y - 4, 4, 4, '#c96f45'); E(c, x + o, y - 6, 3, 2.5, ['#6aa361', '#4f8a5c', '#8fc47b'][(k + i) % 3]); }); }, [.4, 10]); }); } });
  add({ id: 'cat-hammock', name: 'Cat hammock', tab: 'decor', w: 1, d: 1, kind: 'floor', h: 24, nap: true,
    parts: [['frame', 'wood'], ['sling', 'fab']], swatches: [{ frame: '#cf9d68', sling: '#e46f8b' }, { frame: '#55311d', sling: '#f3e6d6' }, { frame: '#fff1e2', sling: '#7fa7a0' }, { frame: '#8e5a37', sling: '#f3d38a' }],
    draw: function (M) { M.shadow(.1, .1, .8, .8); M.box(.12, .12, .08, .08, 22, 0, 'frame'); M.box(.8, .8, .08, .08, 22, 0, 'frame'); M.box(.12, .8, .08, .08, 22, 0, 'frame'); M.box(.8, .12, .08, .08, 22, 0, 'frame'); M.spr(.5, .5, 12, function (c, x, y) { var S = M.ramp('sling'); E(c, x, y + 1, 10, 5, S[2]); E(c, x, y, 10, 4.5, S[1]); }, [.4, 4]); } });
  add({ id: 'grandma-hutch', name: 'Grandma\'s hutch', tab: 'storage', w: 2, d: 1, kind: 'floor', h: 56,
    parts: [['wood', 'wood'], ['plates', 'plain']], swatches: [{ wood: '#8e5a37', plates: '#bfe3ef' }, { wood: '#fff1e2', plates: '#e46f8b' }, { wood: '#9cc1b6', plates: '#fff6ea' }, { wood: '#55311d', plates: '#f3d38a' }],
    draw: function (M) { M.shadow(.05, .1, 1.9, .8); M.box(.05, .1, 1.9, .8, 22, 0, 'wood'); M.box(.1, .1, 1.8, .3, 30, 22, 'wood'); M.box(.05, .08, 1.9, .36, 3, 52, 'wood'); M.spr(1, .42, 24, function (c) { var Pl = M.ramp('plates'); for (var k = 0; k < 5; k++) { var p = M.p(.3 + k * .35, .42, 26); E(c, p[0], p[1] - 6, 4, 5, Pl[1]); c.strokeStyle = Pl[2]; c.beginPath(); c.ellipse(p[0], p[1] - 6, 2.5, 3, 0, 0, 7); c.stroke(); } }, [1, 26]); } });
  add({ id: 'fire-pit', name: 'Fire pit', tab: 'ydecor', yard: 'out', w: 1, d: 1, kind: 'floor', h: 16, lamp: true, use: 'lamp', moves: 'glow', light: { u: .5, v: .5, h: 8, r: 50 },
    parts: [['stone', 'metal']], swatches: [{ stone: '#9e9aa5' }, { stone: '#c9b89c' }, { stone: '#7d7f86' }, { stone: '#b9584a' }],
    draw: function (M) { M.eshadow(.5, .55, 11); M.cyl(.5, .5, .4, 7, 0, 'stone'); M.spr(.5, .5, 7, function (c, x, y) { E(c, x, y, 7, 3, '#2b2226'); if (!M.inst || M.inst.lit !== false) { E(c, x, y - 3, 4, 4, '#e8862e'); E(c, x, y - 5, 2.5, 3, '#f7d24a'); } R(c, x - 5, y - 1, 10, 2, '#6b452d'); }, [.3, 8]); } });
  add({ id: 'date-candles', name: 'Candlelit table set', tab: 'decor', w: 1, d: 1, kind: 'small', h: 14, lamp: true, use: 'lamp', moves: 'glow', light: { u: .5, v: .5, h: 12, r: 30 },
    parts: [['candles', 'plain']], swatches: [{ candles: '#fff1e2' }, { candles: '#e46f8b' }, { candles: '#d2363c' }, { candles: '#f3d38a' }],
    draw: function (M) { M.eshadow(.5, .55, 5); M.spr(.5, .5, 0, function (c, x, y) { var K = M.ramp('candles'), on = !M.inst || M.inst.lit !== false; [-4, 0, 4].forEach(function (o, i) { var h = 8 + (i % 2) * 3; R(c, x + o - 1, y - h, 3, h, K[1]); R(c, x + o - 1, y - h, 1, h, K[0]); if (on) { R(c, x + o, y - h - 3, 1, 2, '#f7d24a'); R(c, x + o - 1, y - h - 4, 3, 5, 'rgba(255,214,140,.35)'); } }); R(c, x - 6, y - 1, 12, 2, '#c78f3e'); }, [.3, 14]); } });
  add({ id: 'umbrella-stand', name: 'Umbrella stand', tab: 'decor', w: 1, d: 1, kind: 'floor', h: 30,
    parts: [['stand', 'metal']], swatches: [{ stand: '#3d6b5c' }, { stand: '#e46f8b' }, { stand: '#fff1e2' }, { stand: '#3b3236' }],
    draw: function (M) { M.eshadow(.5, .55, 6); M.cyl(.5, .5, .2, 14, 0, 'stand'); M.spr(.5, .5, 14, function (c, x, y) { [['#e46f8b', -2], ['#4f6a9e', 1], ['#f3d38a', 3]].forEach(function (q, i) { R(c, x + q[1], y - 12 - i * 2, 2, 12 + i * 2, q[0]); R(c, x + q[1] - 1, y - 14 - i * 2, 3, 2, '#3b3236'); }); }, [.2, 16]); } });
  add({ id: 'costume-trunk', name: 'Costume trunk', tab: 'storage', w: 1, d: 1, kind: 'floor', h: 20,
    parts: [['trunk', 'wood'], ['bands', 'metal']], swatches: [{ trunk: '#8e5a37', bands: '#c78f3e' }, { trunk: '#4f6a9e', bands: '#e7bb4f' }, { trunk: '#e46f8b', bands: '#fff1e2' }, { trunk: '#3d6b5c', bands: '#c78f3e' }],
    draw: function (M) { M.shadow(.08, .15, .84, .7); var b = M.box(.08, .15, .84, .7, 14, 0, 'trunk'); M.on(b, function (c) { var B = M.ramp('bands'); if (M.vis('+v')) { [.25, .75].forEach(function (u) { SS.line(c, M.p(u, .85, 0), M.p(u, .85, 14), B[1]); }); } }); M.box(.08, .15, .84, .7, 3, 14, 'trunk'); if (M.props()) M.spr(.5, .5, 17, function (c, x, y) { R(c, x - 8, y - 3, 6, 4, '#d2363c'); R(c, x - 1, y - 6, 3, 6, '#f7d24a'); R(c, x + 3, y - 4, 5, 3, '#8fd08c'); }, [.3, 6]); } });
  add({ id: 'matching-mugs', name: 'Matching mugs', tab: 'decor', w: 1, d: 1, kind: 'small', h: 8,
    parts: [['mugs', 'plain']], swatches: [{ mugs: '#e46f8b' }, { mugs: '#7fa7a0' }, { mugs: '#fff1e2' }, { mugs: '#f3d38a' }],
    draw: function (M) { M.eshadow(.5, .55, 5); M.spr(.5, .5, 0, function (c, x, y) { var K = M.ramp('mugs'); [-4, 3].forEach(function (o) { R(c, x + o - 2, y - 6, 5, 6, K[1]); R(c, x + o - 2, y - 6, 2, 6, K[0]); R(c, x + o + 3, y - 4, 2, 3, K[2]); R(c, x + o - 1, y - 4, 2, 2, '#fff'); }); }, [.25, 8]); } });
  add({ id: 'portfolio-lamp', name: 'Drafting lamp', tab: 'lights', w: 1, d: 1, kind: 'small', h: 24, lamp: true, use: 'lamp', moves: 'glow', light: { u: .5, v: .5, h: 18, r: 34 },
    parts: [['lamp', 'metal']], swatches: [{ lamp: '#e46f8b' }, { lamp: '#3b3236' }, { lamp: '#7fa7a0' }, { lamp: '#f3d38a' }],
    draw: function (M) { M.eshadow(.5, .55, 4); M.spr(.5, .5, 0, function (c, x, y) { var K = M.ramp('lamp'); R(c, x - 4, y - 2, 8, 2, K[2]); SS.line(c, [x, y - 2], [x + 4, y - 14], K[2]); SS.line(c, [x + 4, y - 14], [x - 3, y - 20], K[2]); R(c, x - 7, y - 22, 7, 5, K[1]); if (M.inst && M.inst.lit) R(c, x - 6, y - 17, 5, 1, '#fff3c4'); }, [.2, 24]); } });
  add({ id: 'nook-bench', name: 'Reading nook bench', tab: 'seating', w: 2, d: 1, kind: 'floor', h: 26, use: 'sofa', seat: 11, nap: true,
    parts: [['wood', 'wood'], ['cushion', 'fab']], swatches: [{ wood: '#fff1e2', cushion: '#7fa7a0' }, { wood: '#8e5a37', cushion: '#e46f8b' }, { wood: '#cf9d68', cushion: '#f3d38a' }, { wood: '#9cc1b6', cushion: '#fff6ea' }],
    draw: function (M) { M.shadow(.05, .1, 1.9, .8); M.box(.05, .1, 1.9, .8, 9, 0, 'wood'); M.box(.08, .14, 1.84, .72, 3, 9, 'cushion'); M.box(.05, .08, 1.9, .14, 22, 0, 'wood'); [[.3, '#f3d38a'], [.8, '#e46f8b'], [1.4, '#c8a6d8']].forEach(function (q) { M.box(q[0], .2, .32, .16, 8, 12, q[1], { tex: 'fab' }); }); M.spr(1.8, .5, 12, function (c, x, y) { [['#4f6a9e', 0], ['#e46f8b', 3], ['#f3d38a', 6]].forEach(function (b) { R(c, x - 4 + b[1], y - 6, 3, 6, b[0]); }); }, [.1, 6]); } });
  // a framed ribbon for each challenge's 3 stars, in that challenge's color
  var RIB = ['#e46f8b', '#7fa7a0', '#e7bb4f', '#8f7bc0', '#6aa361', '#e88a3a', '#d2363c', '#4f6a9e', '#e46f8b', '#5d8580', '#c78f3e', '#c8a6d8', '#3b3236', '#8e5a37'];
  CH.forEach(function (ch, i) {
    add({ id: 'ribbon-' + ch.id, name: 'Ribbon: ' + ch.title, tab: 'wall', w: 1, d: .1, kind: 'wall', mount: 26, h: 20,
      parts: [['frame', 'wood']], swatches: [{ frame: '#e7bb4f' }, { frame: '#fff1e2' }, { frame: '#2f2228' }, { frame: '#8e5a37' }],
      draw: function (M) { M.box(.25, 0, .5, .05, 18, 0, 'frame'); M.spr(.5, .06, 2, function (c) { var a = M.p(.3, .06, 16), d = M.p(.7, .06, 2), m = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2]; R(c, m[0] - 3, m[1] - 5, 6, 6, RIB[i]); R(c, m[0] - 3, m[1] + 1, 2, 4, RIB[i]); R(c, m[0] + 1, m[1] + 1, 2, 4, RIB[i]); R(c, m[0] - 1, m[1] - 3, 2, 2, '#f7d24a'); }, [.25, 16]); } });
  });
  add({ id: 'studio-sign', name: 'Design studio sign', tab: 'wall', w: 2, d: .1, kind: 'wall', mount: 30, h: 14,
    parts: [['board', 'wood']], swatches: [{ board: '#2f2228' }, { board: '#fff1e2' }, { board: '#e46f8b' }, { board: '#3d6b5c' }],
    draw: function (M) { M.box(.1, 0, 1.8, .06, 13, 0, 'board'); M.spr(1, .07, 2, function (c) { var m = M.p(1, .07, 7); c.font = '5px "Press Start 2P", monospace'; c.fillStyle = '#e7bb4f'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('STUDIO', m[0], m[1]); c.textAlign = 'left'; }, [.8, 10]); } });
})();
