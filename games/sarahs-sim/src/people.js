// Sarah's Sim: real friends and family, and people she makes, as visitors (spec 008, part D).
// Real people are rows in the private data (SS_PRIVATE.people; the repo only has placeholders, spec 007 Privacy):
//   { id, name, rel, look, outfit, pool: [chat lines], gift }   look and outfit in the Creator's shape (spec 003)
//   art: an optional block of picture layers (Job 6; pixart.js, SS.artRowFigure): drawn in pictures when every layer has one
// They visit in Life like anyone else: a knock, a short chat from their own pool and a small gig. A row can also carry a
// four-visit story and a set (Keegan, Dec 6; spec 008 part D, A real friend's story):
//   story: [4 x { lines, ask, gig: { ask, where, w, d, floor, paper, likes } }], set: 'curio', thanks: 'the thank-you line'
// It plays like a neighbor's: every story gig is a room gig at 250 (visit 4 is a bigger room at their place across town, not
// a home on the block); the set's first piece unlocks at visit 2's gig and the rest at visit 4's, with a thank-you. Their first
// knock comes on day 8 of Life, once all four neighbors have met her, and shares the one-story-visit-a-day rule (Claude
// default). After the story they drop by like any real person. People she makes in the Creator visit too, once they live
// in a home she built (spec 003, part E), with chats from a general pool. Both are drawn as their full Style figure in the
// front hall. They join the visitor cast as 'rp-<id>' and 'mp-<id>'; their small gigs come from a general pool.
// Groups (spec 008 part D, Group visits and more stories; Keegan, Dec 7-8): a row with members: [2 to 4 grown-up row ids] is a
// group. It knocks as one visit with every face on the card, shares one chat and gives one gig; each line of its pool or story
// says who's talking ({ who: '<member id>', line }). Now and then (1 visit in 4, Claude default) one grown-up comes alone with
// their own pool. A row with kid: true and groups: ['<group id>', ...] never knocks alone: it tags along on a visit by one of
// those groups, at random. Any row can carry a story and a set; day: n is the day of Life its story starts (the first story
// friend's is day 8; the six new stories' days are in the private rows).
(function () {
  var GENERAL_POOL = ['I was just passing by!', 'Your home looks amazing.', 'Is that a new plant?', 'I brought snacks. Obviously.', 'The cats remember me, I think.', 'I love what you did with the lamps.', 'It\'s so cozy in here.', 'I needed a little visit.'];
  // the 18 general briefs (repeats prompt Dec 11, Job 1: the 3 from before plus 15 Claude drafts). Each person asks for 3 of
  // them, chosen from their id alone, so the same person always asks for the same things, in the private build too
  var GENERAL_GIGS = [
    { ask: 'A cozy spot to read on weekends', where: 'Their living room corner', w: 4, d: 4, floor: 'planks', paper: 'cream', likes: ['seating', 'books', 'lights'] },
    { ask: 'A little guest corner for visitors', where: 'Their spare room', w: 4, d: 4, floor: 'planks', paper: 'sage', likes: ['bed', 'soft', 'plants'] },
    { ask: 'A bright breakfast nook', where: 'By their kitchen window', w: 4, d: 3, floor: 'planks', paper: 'honey', likes: ['table', 'warm', 'plants'] },
    { ask: 'A desk corner that makes work feel less like work', where: 'Their spare bedroom', w: 4, d: 4, floor: 'planks', paper: 'blue', likes: ['table', 'lights', 'plants'] },
    { ask: 'A plant shelf corner that gets the morning sun', where: 'Their front window', w: 4, d: 3, floor: 'planks', paper: 'cream', likes: ['plants', 'art', 'warm'] },
    { ask: 'Somewhere to watch movies all curled up', where: 'Their den', w: 5, d: 4, floor: 'planks', paper: 'lilac', likes: ['seating', 'soft', 'rug'] },
    { ask: 'A little game night table for four', where: 'Their dining room', w: 5, d: 5, floor: 'planks', paper: 'honey', likes: ['table', 'seating', 'lights'] },
    { ask: 'A nursery corner that\'s calm and soft', where: 'The baby\'s room', w: 4, d: 4, floor: 'planks', paper: 'rose', likes: ['soft', 'rug', 'cool'] },
    { ask: 'A kid\'s reading nook with a fun rug', where: 'Their kid\'s room', w: 4, d: 4, floor: 'planks', paper: 'sage', likes: ['rug', 'books', 'soft'] },
    { ask: 'An entryway that says welcome home', where: 'Just inside their front door', w: 3, d: 3, floor: 'check', paper: 'cream', likes: ['art', 'plants', 'lights'] },
    { ask: 'A coffee bar corner for slow mornings', where: 'Their kitchen corner', w: 3, d: 3, floor: 'check', paper: 'honey', likes: ['table', 'warm', 'lights'] },
    { ask: 'A crafting corner with room to spread out', where: 'Their sunroom', w: 5, d: 4, floor: 'planks', paper: 'cream', likes: ['table', 'art', 'lights'] },
    { ask: 'A bedroom that feels like a hotel', where: 'Their bedroom', w: 5, d: 5, floor: 'planks', paper: 'blue', likes: ['bed', 'soft', 'cool'] },
    { ask: 'A gallery wall and a bench to sit by it', where: 'Their hallway', w: 4, d: 3, floor: 'planks', paper: 'cream', likes: ['art', 'seating', 'warm'] },
    { ask: 'A winter corner for hot cocoa nights', where: 'By their fireplace', w: 4, d: 4, floor: 'planks', paper: 'rose', likes: ['seating', 'soft', 'warm'] },
    { ask: 'A tiny music corner with a comfy chair', where: 'A corner of their living room', w: 4, d: 3, floor: 'planks', paper: 'lilac', likes: ['seating', 'art', 'lights'] },
    { ask: 'A pet corner their dog won\'t leave', where: 'Their living room', w: 4, d: 4, floor: 'planks', paper: 'honey', likes: ['rug', 'soft', 'plants'] },
    { ask: 'A calm corner to stretch and breathe', where: 'Their bedroom window', w: 4, d: 4, floor: 'planks', paper: 'sage', likes: ['rug', 'plants', 'cool'] }
  ];
  // their 3: the 18 fall into 6 sets of 3 with nothing in common ([n, n+6, n+12]); a stable hash of the id picks the set.
  // Two people share a brief only when they share the whole set (1 in 6), and no two in a set ask for the same kind of room
  function hashId(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function gigsFor(key) { var n = hashId(String(key)) % 6; return [n, n + 6, n + 12].map(function (i) { return GENERAL_GIGS[i]; }); }
  SS.GENERAL_GIGS = GENERAL_GIGS; SS.gigsFor = gigsFor;
  SS.realPeople = function () { var pv = window.SS_PRIVATE || {}; return (pv.people || []).filter(function (p) { return p && p.id && p.name; }); };
  // a visitor drawn from a Creator look: their Style figure (style.js)
  // a real person whose row has an art block (Job 6) draws as a picture figure when every layer has a picture (pixart.js)
  function figureFor(V, t) { var art = V.art || (V.made && SS.madeArt ? SS.madeArt(V.look, V.outfit) : null), pic = art && SS.artRowFigure && SS.artRowFigure(art, 0, V.look); if (pic) return pic; var H = (SS.HAIR_SHADES || [])[V.outfit && V.outfit.shade || 0] || SS.HAIR_SHADES[0]; return SS.figureRaw(V.look, V.outfit, H, 0, t || 0); }
  SS.visitorFigure = figureFor;
  // ---------- a real person (or one she made) walking in the home: a party guest (party-guests prompt, Dec 11, Job 1) ----------
  // Their own front-hall figure (the picture figure, or the code one while theirs isn't drawn), shrunk to the map's size by
  // the same filter that shrinks Sarah and Keegan's Style stacks at zoom (spec 015 part B), at 1x, 2x or 3x. Seen from the
  // front, or the back walking away; the walk splits the legs at the hip like the zoomed people. Nothing new is drawn.
  var MAPFIG = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  function footOf(cv) {   // the lowest painted row, and the middle of what's painted in the rows just above it
    var W = cv.width, H = cv.height, d = cv.getContext('2d').getImageData(0, 0, W, H).data, top = -1, bot = -1;
    for (var i = 3; i < d.length; i += 4) if (d[i] > 128) { var y = Math.floor(i / 4 / W); if (top < 0) top = y; bot = y; }
    if (bot < 0) return null;
    var l = W, r = -1; for (var yy = Math.max(0, bot - 8); yy <= bot; yy++) for (var x = 0; x < W; x++) if (d[(yy * W + x) * 4 + 3] > 128) { if (x < l) l = x; if (x > r) r = x; }
    return { ax: Math.round((l + r) / 2), ay: bot, top: top };
  }
  function mapFig(src, s, z, pose) {
    var all = MAPFIG && MAPFIG.get(src); if (!all) { all = {}; if (MAPFIG) MAPFIG.set(src, all); }
    var k = s + '|' + z, f = all[k];
    if (!f) { var ft = footOf(src); if (!ft) return null; f = all[k] = SS.artShrink(src, ft.ax, ft.ay, s * z); f.top = f.ay - Math.round((ft.ay - ft.top) * s * z); }
    if (pose !== 'walk1' && pose !== 'walk2') return f;
    if (!f[pose]) { // the legs (the bottom quarter) step: one side lifted a row, the body bobs a row down
      var cv = document.createElement('canvas'); cv.width = f.cv.width; cv.height = f.cv.height;
      var c = cv.getContext('2d'), W = cv.width, H = cv.height, hip = f.ay - Math.round((f.ay - f.top) / 4), mid = f.ax;
      c.drawImage(f.cv, 0, 0, W, hip, 0, z, W, hip);
      c.drawImage(f.cv, 0, hip, mid, H - hip, 0, hip - (pose === 'walk1' ? z : 0), mid, H - hip);
      c.drawImage(f.cv, mid, hip, W - mid, H - hip, mid, hip - (pose === 'walk2' ? z : 0), W - mid, H - hip);
      f[pose] = cv;
    }
    return { cv: f[pose], ax: f.ax, ay: f.ay, top: f.top };
  }
  SS.drawVisitorMap = function (c, key, x, y, o) {
    var V = SS.VISITORS[key]; if (!V || !V.look) return null;
    o = o || {};
    var art = V.art || (V.made && SS.madeArt ? SS.madeArt(V.look, V.outfit) : null), face = o.back ? 2 : 0;
    var pic = art && SS.artRowFigure ? SS.artRowFigure(art, face, V.look) : null, src = pic, s;
    // a picture figure: the scale from Sarah's Style picture to her map picture (0.284 once measured); the code figure is a
    // little shorter in its canvas
    if (pic) { var Z = SS.artZoomScale && SS.artZoomScale('sarah'); s = Z ? Z.s : .284; }
    else { var H = (SS.HAIR_SHADES || [])[V.outfit && V.outfit.shade || 0] || SS.HAIR_SHADES[0]; src = SS.figureRaw(V.look, V.outfit, H, face, 0); s = .336; }
    var z = SS.zoomZ ? SS.zoomZ() || 1 : 1, X = Math.round(x), Y = Math.round(y);
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(X, Y, 8, 3, 0, 0, 7); c.fill();
    if (src.waiting) return (SS.lastTop = Y - 40);   // their picture is still decoding: a moment of nothing, never code
    var f = mapFig(src, s, z, o.pose); if (!f) return (SS.lastTop = Y - 40);
    SS.drawZoomPic(c, f.cv, z, [f.ax / z, f.ay / z], X, Y, o.flip);
    return (SS.lastTop = Y - Math.round((f.ay - f.top) / z) + 2);
  };
  function register(key, V) {
    SS.VISITORS[key] = V;
    if (SS.addGigWho) SS.addGigWho(key, { name: V.name, she: 'THEY', rel: V.rel });
    if (!V.gigs) { V.gigs = true; gigsFor(key).forEach(function (g) { var o = JSON.parse(JSON.stringify(g)); o.who = key; SS.GIGS.push(o); }); }
  }
  // a story row's four steps, with the set's two unlocks put in by the code (the pieces are public; the words are private)
  SS.SET_OWNER = SS.SET_OWNER || {};
  function storyOf(p, key) {
    if (!p.story || p.story.length !== 4 || !p.set) return [];
    var set = SS.CATALOG.filter(function (d) { return d.set === p.set; }).map(function (d) { return d.id; });
    if (!set.length) return [];
    SS.SET_OWNER[p.set] = key;
    return p.story.map(function (st, i) {
      var g = st.gig || {}, gig = { kind: 'room', ask: g.ask || 'A room of their own', where: g.where || 'Their place across town', w: g.w || (i === 3 ? 7 : 4), d: g.d || (i === 3 ? 6 : 3), floor: g.floor || 'planks', paper: g.paper || 'cream', likes: (g.likes || ['seating', 'lights']).slice() };
      var out = { lines: (st.lines || []).slice(), ask: (st.ask || []).slice(), gig: gig };
      if (i === 1) out.unlock = set.slice(0, 1);
      if (i === 3) { out.unlock = set.slice(1); out.thanks = p.thanks || null; }
      return out;
    });
  }
  // real people from the private data, once, at load
  var ROWS = {}; SS.realPeople().forEach(function (p) { ROWS[p.id] = p; });
  var IN_GROUP = {}; SS.realPeople().forEach(function (p) { (p.members || []).forEach(function (id) { if (ROWS[id]) IN_GROUP[id] = p.id; }); });
  SS.realPeople().forEach(function (p) {
    var key = 'rp-' + p.id, story = storyOf(p, key), grp = p.members ? p.members.filter(function (id) { return ROWS[id]; }).map(function (id) { return 'rp-' + id; }) : null;
    if (grp && !grp.length) grp = null;
    register(key, { group: grp, inGroup: IN_GROUP[p.id] ? 'rp-' + IN_GROUP[p.id] : null, kid: !!p.kid, groups: (p.groups || []).map(function (id) { return 'rp-' + id; }), day: p.day || null, name: p.name.toUpperCase(), rel: p.rel || 'A friend', short: p.name.charAt(0) + p.name.slice(1).toLowerCase(), real: true, story: story, storyFriend: story.length > 0, they: true, pool: (p.pool && p.pool.length ? p.pool : GENERAL_POOL).slice(), gift: p.gift || null, art: p.art || null, look: grp ? null : p.look || { face: 'oval', eyes: 'round', skin: 2 }, outfit: p.outfit || { hair: 'straight', shade: 0, top: { id: 'plain-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 0 } } });
  });
  // people she made who live in a home she built: refreshed from the save when visits are decided
  SS.madeVisitors = function (G) {
    var out = [];
    (SS.madePeople ? SS.madePeople(G) : []).forEach(function (p) {
      if (!p.home) return;
      var key = 'mp-' + p.id, V = SS.VISITORS[key] || { story: [], pool: GENERAL_POOL.slice(), made: true };
      V.name = (p.name || 'FRIEND').toUpperCase(); V.short = p.name || 'Your friend'; V.rel = 'Lives in a home you built'; V.look = p.look; V.outfit = p.outfit || SS.outfitOf(G, p.id);
      register(key, V); out.push(key);
    });
    return out;
  };
  // a story friend drops by like this only once their story is done (visitors.js plays the story); a group's grown-ups and its
  // kids come with the group, not on their own (one grown-up alone is decided at the knock, visitors.js)
  SS.extraVisitors = function (G) {
    return SS.realPeople().map(function (p) { return 'rp-' + p.id; }).filter(function (k) { var V = SS.VISITORS[k]; return !V.kid && !V.inGroup && (!V.storyFriend || SS.visitOf(G, k).step >= V.story.length); }).concat(SS.madeVisitors(G));
  };
  // the kids who can tag along with this group
  SS.kidsFor = function (key) { return SS.realPeople().map(function (p) { return 'rp-' + p.id; }).filter(function (k) { var V = SS.VISITORS[k]; return V.kid && V.groups.indexOf(key) >= 0; }); };
  // who's talking: a member's row id to their name
  SS.speakerName = function (id) { var V = SS.VISITORS['rp-' + id]; return V ? V.name : null; };
  SS.storyFriends = function () { return SS.realPeople().map(function (p) { return 'rp-' + p.id; }).filter(function (k) { return SS.VISITORS[k] && SS.VISITORS[k].storyFriend; }); };
  // hall drawing and the knock's face for them
  SS.drawFigureVisitor = function (c, key, feet, t, along) {
    var V = SS.VISITORS[key]; if (!V) return false;
    if (V.group) {   // a group side by side across the hall, grown-ups then kids, from the back of the line to the front
      var who = (along && along.length ? along : V.group).filter(function (k) { return SS.VISITORS[k] && SS.VISITORS[k].look; }), n = who.length; if (!n) return false;
      var span = Math.min(140, 46 * n), x0 = 162 - span / 2 + span / n / 2;
      c.imageSmoothingEnabled = false;
      who.forEach(function (k, i) { var im = figureFor(SS.VISITORS[k], t), x = Math.round(x0 + i * span / n); c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, feet, 16, 5, 0, 0, 7); c.fill(); c.drawImage(im, Math.round(x - im.width / 2), Math.round(feet - im.height + 4)); });
      return true;
    }
    if (!V.look) return false;
    var img = figureFor(V, t); c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(160, feet, 22, 7, 0, 0, 7); c.fill();
    c.imageSmoothingEnabled = false; c.drawImage(img, Math.round(160 - img.width / 2), Math.round(feet - img.height + 4)); return true;
  };
  // decode a visitor's pictures ahead of their knock (first-20-minutes Job 1): head, body, face, hair, beard and clothes, and
  // Sarah's or Keegan's head, which places a code face on a head with none drawn
  SS.warmVisitor = function (key) {
    var A = window.StudioArt, V = SS.VISITORS[key]; if (!A || !A.warm || !V) return;
    if (V.group) { V.group.forEach(SS.warmVisitor); return; }
    var art = V.art || (V.made && SS.madeArt && V.look ? SS.madeArt(V.look, V.outfit) : null); if (!art) return;
    var ids = [art.head, 'body-' + art.body, art.face, art.beard, art.hair && art.hair.id, 'head-sarah', 'head-keegan'];
    Object.keys(art.clothes || {}).forEach(function (k) { var w = art.clothes[k]; ids.push(w && w.id || w); });
    A.warm(ids.filter(function (id) { return typeof id === 'string' && id; }));
  };
  SS.drawFigureFace = function (c, key, x, y, sz, t) {
    var V = SS.VISITORS[key]; if (V && V.group) return SS.drawFigureFace(c, V.group[0], x, y, sz, t);   // a group's one face box: its first grown-up
    if (!V || !V.look) return false;
    var img = figureFor(V, t), cw = Math.min(img.width, 30), ch = cw, cx = Math.round((img.width - cw) / 2), cy = 2;
    var art = V.art || (V.made && SS.madeArt ? SS.madeArt(V.look, V.outfit) : null);
    if (art && img.width === SS.ART_FIG_SIZE[0] && SS.artHeadBox) {
      var hb = SS.artHeadBox(art.head, 'style.front');
      if (!hb) { c.fillStyle = '#e6efdf'; c.fillRect(x, y, sz, sz); c.strokeStyle = SS.P.rose; c.strokeRect(x + .5, y + .5, sz - 1, sz - 1); return true; }   // the head still decoding: the empty box this frame, never a code face
      cw = ch = Math.max(30, hb[2] - hb[0] + 8); cx = Math.round((hb[0] + hb[2] - cw) / 2); cy = hb[1] - 3; }   // a picture figure: round its own head
    c.fillStyle = '#e6efdf'; c.fillRect(x, y, sz, sz); c.imageSmoothingEnabled = false;
    c.drawImage(img, cx, cy, cw, ch, x, y, sz, sz);
    c.strokeStyle = SS.P.rose; c.strokeRect(x + .5, y + .5, sz - 1, sz - 1); return true;
  };
})();
