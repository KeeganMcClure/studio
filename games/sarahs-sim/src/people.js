// Sarah's Sim: real friends and family, and people she makes, as visitors (spec 008, part D).
// Real people are rows in the private data (SS_PRIVATE.people; the repo only has placeholders, spec 007 Privacy):
//   { id, name, rel, look, outfit, pool: [chat lines], gift }   look and outfit in the Creator's shape (spec 003)
// They visit in Life like anyone else: a knock, a short chat from their own pool and a small gig, with no four-part story
// (Claude default; a story can be added once Keegan writes one). People she makes in the Creator visit too, once they live
// in a home she built (spec 003, part E), with chats from a general pool. Both are drawn as their full Style figure in the
// front hall. They join the visitor cast as 'rp-<id>' and 'mp-<id>'; their small gigs come from a general pool.
(function () {
  var GENERAL_POOL = ['I was just passing by!', 'Your home looks amazing.', 'Is that a new plant?', 'I brought snacks. Obviously.', 'The cats remember me, I think.', 'I love what you did with the lamps.', 'It\'s so cozy in here.', 'I needed a little visit.'];
  var GENERAL_GIGS = [
    { ask: 'A cozy spot to read on weekends', where: 'Their living room corner', w: 4, d: 4, floor: 'planks', paper: 'cream', likes: ['seating', 'books', 'lights'] },
    { ask: 'A little guest corner for visitors', where: 'Their spare room', w: 4, d: 4, floor: 'planks', paper: 'sage', likes: ['bed', 'soft', 'plants'] },
    { ask: 'A bright breakfast nook', where: 'By their kitchen window', w: 4, d: 3, floor: 'planks', paper: 'honey', likes: ['table', 'warm', 'plants'] }
  ];
  SS.realPeople = function () { var pv = window.SS_PRIVATE || {}; return (pv.people || []).filter(function (p) { return p && p.id && p.name; }); };
  // a visitor drawn from a Creator look: their Style figure (style.js)
  function figureFor(V, t) { var H = (SS.HAIR_SHADES || [])[V.outfit && V.outfit.shade || 0] || SS.HAIR_SHADES[0]; return SS.figureRaw(V.look, V.outfit, H, 0, t || 0); }
  SS.visitorFigure = figureFor;
  function register(key, V) {
    SS.VISITORS[key] = V;
    if (SS.addGigWho) SS.addGigWho(key, { name: V.name, she: 'THEY', rel: V.rel });
    if (!V.gigs) { V.gigs = true; GENERAL_GIGS.forEach(function (g) { var o = JSON.parse(JSON.stringify(g)); o.who = key; SS.GIGS.push(o); }); }
  }
  // real people from the private data, once, at load
  SS.realPeople().forEach(function (p) {
    register('rp-' + p.id, { name: p.name.toUpperCase(), rel: p.rel || 'A friend', short: p.name.charAt(0) + p.name.slice(1).toLowerCase(), real: true, story: [], pool: (p.pool && p.pool.length ? p.pool : GENERAL_POOL).slice(), gift: p.gift || null, look: p.look || { face: 'oval', eyes: 'round', skin: 2 }, outfit: p.outfit || { hair: 'straight', shade: 0, top: { id: 'plain-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 0 } } });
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
  SS.extraVisitors = function (G) { return SS.realPeople().map(function (p) { return 'rp-' + p.id; }).concat(SS.madeVisitors(G)); };
  // hall drawing and the knock's face for them
  SS.drawFigureVisitor = function (c, key, feet, t) {
    var V = SS.VISITORS[key]; if (!V || !V.look) return false;
    var img = figureFor(V, t); c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(160, feet, 22, 7, 0, 0, 7); c.fill();
    c.imageSmoothingEnabled = false; c.drawImage(img, Math.round(160 - img.width / 2), Math.round(feet - img.height + 4)); return true;
  };
  SS.drawFigureFace = function (c, key, x, y, sz, t) {
    var V = SS.VISITORS[key]; if (!V || !V.look) return false;
    var img = figureFor(V, t), cw = Math.min(img.width, 30), ch = cw;
    c.fillStyle = '#e6efdf'; c.fillRect(x, y, sz, sz); c.imageSmoothingEnabled = false;
    c.drawImage(img, Math.round((img.width - cw) / 2), 2, cw, ch, x, y, sz, sz);
    c.strokeStyle = SS.P.rose; c.strokeRect(x + .5, y + .5, sz - 1, sz - 1); return true;
  };
})();
