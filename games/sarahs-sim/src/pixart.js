// Sarah's Sim and the PixelLab pictures (spec 012). engine/art.js loads, recolors and flips the pictures; this file says which
// game part each picture's parts take their colors from, and puts the "picture or code?" test in front of every drawing:
// pieces, props, papers, floors, yard ground, doors, windows, stairs, people (map and Style), cats, neighbors, the street and
// the title. No picture (or ?art=code in the address) means today's code drawing, unchanged (bible, Art made with PixelLab:
// swap, don't break). A thing converts whole or not at all (spec 012, part G).
//
// Ids and views (spec 012, part A): pictures are <id>.<view>.png with <id> the game's own id. A few kinds share names with
// each other, so these ids carry a prefix: doors door-<style>, windows window-<style>, stairs stairs-<kind>, the bodies and
// heads body-<who> and head-<who>, the underlayer under-top and under-bottom, yard ground ground-<kind> (brick is also a wallpaper), the cats <cat>-<pose>, a neighbor's chat face <who>-face, the street's houses street-<who>,
// the title's layers title-<layer>.
(function () {
  var A = window.StudioArt;
  // The pictures switched on (spec 012, part G: a thing converts whole or not at all). The art threads deliver approved
  // pictures into the pack; each batch is switched on here only once it draws every swatch, paint, pattern, turn and pose the
  // code does and has passed the Part H checks. Until then it stays in the file unused. ?art=all in the address previews every
  // delivered picture (for checking a batch before it goes on); ?art=code turns them all off.
  SS.ART_ON = ['cat-tapestry'];   // the cat tapestry, new Dec 6: one picture, its own colors, nothing to paint
  // The batches after the first art prompt (studio PRs #422, #424 and #428, switched on Dec 6): the title street, the Christmas
  // set and the redone Philly pieces that turn, and the indoor decor. Pieces still waiting on props, effects or lit pictures stay
  // code (changelog, Dec 6)
  SS.ART_ON = SS.ART_ON.concat(['balloon-bunch', 'bath-tub', 'bathroom-sink', 'birthday-cake', 'blackout-curtains', 'book-stack', 'braided-rug', 'cat-art-wall', 'cat-toy-basket', 'christmas-wreath', 'cloud-rug', 'cookies-and-milk', 'cork-board', 'cozy-throw', 'curtains', 'dining-chair', 'framed-print', 'fruit-bowl', 'gallery-rail', 'gallery-set', 'gift-stack', 'globe', 'green-balloons', 'herb-rail', 'knit-throw', 'laundry-basket', 'little-flags', 'love-frame', 'macrame-hanging', 'matching-mugs', 'mood-board', 'open-shelves', 'ornament-bowl', 'ornament-shelf', 'photo-wall', 'picture-frame', 'poinsettia', 'rose-bouquet', 'round-rug', 'runner', 'shamrock-pot', 'sheepskin', 'small-succulent', 'splatter-rug', 'stockings', 'studio-sign', 'throw-pillow', 'toilet', 'tulip-pot', 'vase-daffodils', 'vase-mums', 'vase-poinsettia', 'vase-roses', 'vase-sunflowers', 'vase-tulips', 'wardrobe', 'title-street']);
  var preview = typeof location !== 'undefined' && /[?&]art=all\b/.test(location.search);
  StudioArt.load(window.SS_ART || null, { allow: preview ? '*' : SS.ART_ON });
  SS.ART = A;
  SS.artVersion = function () { return A.version; };

  // ---------- turns (spec 012, part E) ----------
  // front is turn 0 and back is turn 2. The other two are flips, matched to the code's own turns: in the code, turn 3 is the
  // front seen from the other side and turn 1 the back (checked by drawing every piece both ways), so turn 3 is front flipped
  // and turn 1 is back flipped. A piece with four views uses right for turn 1 and left for turn 3, unflipped.
  SS.artTurn = function (e, rot) {
    // shift: a piece drawn a quarter turn round from the others (its long side across its tiles at turn 0, like the bath tub
    // from studio PR #424) starts its turns that many steps on, so it lines up with its tiles at every turn
    rot = ((rot || 0) + ((e && e.shift) || 0)) % 4; rot = (rot + 4) % 4;
    if (e && e.views && e.views.indexOf('right') >= 0) return { view: ['front', 'right', 'back', 'left'][rot], flip: false };
    // drawn once (one): flat wall pieces like the cat tapestry, rugs, small decor. Turns 0 and 2 show it as drawn, turns 1 and
    // 3 mirrored, the way the code's own wall pieces slant (measured on the mirror: down to the right at 0 and 2)
    if (e && e.views && e.views.indexOf('one') >= 0 && e.views.indexOf('front') < 0) return { view: 'one', flip: rot % 2 === 1 };
    return [{ view: 'front', flip: false }, { view: 'back', flip: true }, { view: 'back', flip: false }, { view: 'front', flip: true }][rot];
  };
  function turnViews(e) { return e.views && e.views.indexOf('right') >= 0 ? ['front', 'right', 'back', 'left'] : e.views && e.views.indexOf('one') >= 0 && e.views.indexOf('front') < 0 ? ['one'] : ['front', 'back']; }

  // ---------- pieces (spec 012, part D, Furniture) ----------
  // The states a piece can show, each its own picture (<view>.lit, <view>.stageN). A piece that can change and has no state
  // rule here stays code until its pictures and rule arrive (the bowl, the litter, plates, the easel: added as each converts).
  var STATE = SS.ART_STATE = {
    plant: function (p) { return SS.plantStage ? 'stage' + SS.plantStage(p) : 'stage0'; }   // thirst, sway and snow stay code
  };
  function stateRule(d) { if (d.plant) return STATE.plant; if (d.use && STATE[d.use]) return STATE[d.use]; return null; }
  // (craft only marks a piece she earned or made, from a reward, a challenge or a craft: it never changes once placed)
  function changes(d) { return !!(d.plant || /^(bowl|litter|meal|easel)$/.test(d.use || '')); }
  // does the piece's code drawing put props on it (books, mugs, pillows, shown with the Props switch on)? Found once per piece
  // by drawing it with a model that notes the question. Such a piece converts only with its props as their own pictures, so
  // the Props switch never loses what it shows today (spec 012, part D: props)
  var PROPQ = {};
  function codeProps(d) {
    if (d.id in PROPQ) return PROPQ[d.id];
    var asked = false;
    try {
      var cv = document.createElement('canvas'); cv.width = 8; cv.height = 8;
      var M = SS.Model(cv.getContext('2d'), d, { id: d.id, r: 0, sw: 0, props: true }, { x: 0, y: 0, z: 0, rot: 0 }, 0);
      var ask = M.props; M.props = function () { asked = true; return ask.apply(this, arguments); };
      d.draw(M, 0, function () { return true; });
    } catch (err) { asked = true; }   // can't tell: keep it in code
    return (PROPQ[d.id] = asked);
  }
  function canLight(d) { return !!(d.lamp || d.use === 'tv'); }
  // the code effects drawn over a picture at its fx points (spec 012, part D: moving pieces): each piece's own effect is
  // moved here from its code when that piece converts. kind -> fn(c, x, y, t, p, d, flip)
  var FX = SS.ART_FX = {};
  // twinkle (the Christmas tree's bulbs, painted into its picture at its fx lights): as in the code tree, each bulb is off one
  // beat in four, and a lit one has a soft glow round it
  FX.twinkle = function (c, x, y, t, p, d, flip, f) {
    (f.lights || []).forEach(function (L, i) {
      var lx = x + (flip ? -L[0] - 1 : L[0]), ly = y + L[1], on = (Math.floor(t / 2) + i) % 4 !== 0;
      if (on) { c.fillStyle = 'rgba(255,230,160,.35)'; c.beginPath(); c.arc(lx + .5, ly + .5, 2.5, 0, 7); c.fill(); }
      else { c.fillStyle = '#5a5060'; c.fillRect(lx, ly, 1, 1); }
    });
  };
  // can this piece draw from pictures? Every view, every state, an empty picture (props are their own pictures) and an
  // effect for each moving part, or it stays code in every turn
  SS.artPieceReady = function (d) {
    if (!d) return false;   // a picture delivered for a piece the catalog doesn't have yet
    var e = A.entry(d.id); if (!e || (e.kind !== 'piece' && e.kind !== 'plant')) return false;
    var views = turnViews(e);
    if (!A.complete(d.id, views)) return false;
    if (canLight(d) && !e.litFx && !A.complete(d.id, views.map(function (v) { return v + '.lit'; }))) return false;
    if (changes(d)) {
      if (!stateRule(d) || !e.states) return false;
      for (var i = 0; i < e.states.length; i++) if (!A.complete(d.id, views.map(function (v) { return v + '.' + e.states[i]; }))) return false;
    }
    if ((d.anim || d.moves) && !e.fx) return false;
    var fxOk = true; Object.keys(e.fx || {}).forEach(function (v) { (e.fx[v] || []).forEach(function (f) { if (!FX[f.kind]) fxOk = false; }); });
    if (!fxOk) return false;
    if (codeProps(d) && !(e.props && e.props.length)) return false;
    var propsOk = true; (e.props || []).forEach(function (q) { if (!A.complete(q.id, turnViews(A.entry(q.id) || { views: ['front', 'back'] })) && !A.has(q.id, 'one')) propsOk = false; });
    return propsOk;
  };
  // each part's chosen color, exactly as the code picks it (Model.ramp: painted, else the swatch's)
  function pieceColors(d, p, e) {
    var out = {}, sw = d.swatches[(p && p.sw) || 0] || d.swatches[0] || {};
    Object.keys(e.parts || {}).forEach(function (k) { var part = e.parts[k]; if (part === 'fixed') return; var col = (p && p.colors && p.colors[part]) || sw[part]; if (col) out[part] = col; });
    return out;
  }
  // patterns, only on the parts that take one today (fabric parts), in the part's colors
  function piecePatterns(d, p, e) {
    if (!p || !p.pats) return null; var out = null, keys = {};
    Object.keys(p.pats).forEach(function (part) {
      var name = p.pats[part]; if (!name || name === 'plain') return;
      var q = d.parts.filter(function (x) { return x[0] === part; })[0]; if (!q || q[1] !== 'fab') return;
      out = out || {}; keys[part] = name;
      out[part] = function (w, h, hex) { var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d'); var R = StudioIso.ramp(hex || '#c88d5a'); c.fillStyle = hex || R[1]; c.fillRect(0, 0, w, h); SS.facePattern(c, [[0, 0], [w, 0], [w, h], [0, h]], name, R); return cv; };
    });
    return out ? { patterns: out, patternKey: keys } : null;
  }
  function snapOf(e) { return e && e.snap ? function (hex) { return StudioIso.ramp(hex).slice(0, 4); } : null; }
  SS.artPieceView = function (d, p, rot) {
    var e = A.entry(d.id), tv = SS.artTurn(e, rot), view = tv.view, st = '';
    if (canLight(d) && p && p.lit && !e.litFx) st = '.lit';
    else if (changes(d)) { var rule = stateRule(d); st = rule ? '.' + rule(p) : ''; }
    return { view: view + st, base: view, flip: tv.flip, e: e };
  };
  // the box the picture covers at the origin, so the piece's canvas is big enough (a picture may be a little bigger than the
  // code drawing: the check fails one more than 10% bigger)
  SS.artPieceBox = function (d, p, rot, zl) { var v = SS.artPieceView(d, p, rot); return A.box(d.id, v.view, 0, -(zl || 0), v.flip); };
  // draws the piece at the origin (its tile 0, 0 at height zl): picture, props, effects. Returns false to use code
  SS.artPiece = function (c, d, p, rot, zl, t, spotFree) {
    if (!SS.artPieceReady(d)) return false;
    var v = SS.artPieceView(d, p, rot), e = v.e, pp = piecePatterns(d, p, e) || {};
    if (!A.has(d.id, v.view)) return false;
    var oy = -(zl || 0);
    A.draw(c, d.id, v.view, 0, oy, { flip: v.flip, colors: pieceColors(d, p, e), patterns: pp.patterns, patternKey: pp.patternKey, snap: snapOf(e) });
    // props: their own pictures at the piece's prop points, only with the Props switch on (and not where something stacks)
    if (!p || p.props !== false) (e.props || []).forEach(function (q) {
      if (q.spot !== undefined && spotFree && !spotFree(q.spot)) return;
      var at = q.at && (q.at[v.base] || q.at.front); if (!at) return;
      var an = A.anchor(d.id, v.view), dx = at[0] - an[0], dy = at[1] - an[1], pe = A.entry(q.id) || {};
      var pv = A.has(q.id, 'one') ? { view: 'one', flip: false } : SS.artTurn(pe, rot);
      A.draw(c, q.id, pv.view, v.flip ? -dx : dx, oy + dy, { flip: v.flip !== pv.flip, colors: pieceColors(d, p, pe) });
    });
    // moving parts: code effects at the fx points
    ((e.fx && (e.fx[v.base] || e.fx.front)) || []).forEach(function (f) {
      var an = A.anchor(d.id, v.view), dx = f.at[0] - an[0], dy = f.at[1] - an[1];
      FX[f.kind](c, v.flip ? -dx : dx, oy + dy, t, p, d, v.flip, f);
    });
    return true;
  };

  // ---------- papers, floors and yard ground (spec 012, part D, Building) ----------
  // a paper's or floor's colors by part name: base (the chosen color), light, dark, low (the wainscot), and a second color
  function surfaceColors(e, col, second) {
    if (!col) return {};
    var out = {}, sh = SS.shadeHex || function (h) { return h; };
    Object.keys(e.parts || {}).forEach(function (k) {
      var part = e.parts[k];
      if (part === 'base' || part === 'paint' || part === 'main') out[part] = col;
      else if (part === 'light' || part === 'stripe') out[part] = sh(col, .25);
      else if (part === 'dark' || part === 'low') out[part] = sh(col, -.2);
      else if (part === 'second' && second) out[part] = second;
    });
    return out;
  }
  SS.artPaper = function (kind) { return A.has(kind, 'one') && (A.entry(kind).kind === 'texture'); };
  // a strip as long and tall as asked, the paper repeated along it and lined up with the floor
  SS.artPaperTexture = function (kind, col, w, h) { var e = A.entry(kind); return A.tile(kind, 'one', w, h, surfaceColors(e, col)); };
  SS.artFloor = function (kind) { return A.has(kind, 'one') && A.entry(kind).kind === 'texture'; };
  // lays a square texture on one 22 x 11 tile: the picture's square is mapped onto the tile's four corners
  SS.artTile = function (c, kind, col, a, b, d, alpha) {
    var e = A.entry(kind), img = A.paint(kind, 'one', surfaceColors(e, col)); if (!img) return false;
    c.save(); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(b[0] + d[0] - a[0], b[1] + d[1] - a[1]); c.lineTo(d[0], d[1]); c.closePath(); c.clip();
    c.transform((b[0] - a[0]) / img.width, (b[1] - a[1]) / img.width, (d[0] - a[0]) / img.height, (d[1] - a[1]) / img.height, a[0], a[1]);
    c.imageSmoothingEnabled = false; if (alpha !== undefined) c.globalAlpha = alpha; c.drawImage(img, 0, 0); c.restore();
    return true;
  };

  // ---------- doors, windows, stairs ----------
  // one picture each, drawn flat on the wall's face at its anchor (the face's bottom left), mirrored on walls the other way
  SS.artOnWall = function (c, id, axis, fa) {
    if (!A.has(id, 'front')) return false;
    var o = fa(0, 0); A.draw(c, id, 'front', o[0], o[1], { flip: axis === 'y' }); return true;
  };
  SS.artDoor = function (c, s, fa) { var D = s.door || {}, id = 'door-' + (D.style || 'wood'); return SS.artOnWall(c, id, s.axis, fa) && true; };
  SS.artWindowId = function (s) { return 'window-' + ((s.win && s.win.style) || 'sash'); };
  SS.artStairs = function (s) { var id = 'stairs-' + (s.kind || 'straight'), e = A.entry(id); return e && A.complete(id, turnViews(e)) ? id : null; };

  // ---------- people (spec 012, part D, People) ----------
  // A person draws in pictures only when their body, head and every layer they are wearing right now have pictures at that
  // size and view; otherwise their whole figure draws in code. Layers, back to front: hair behind, body, shoes, bottoms, top or
  // dress, coat, head, (code face), hair, beard, hat, extras, (code prints, tattoos, the phone glow).
  var ORDER = ['hairBack', 'body', 'under', 'shoes', 'bottom', 'top', 'dress', 'coat', 'head', 'face', 'hair', 'beard', 'hat', 'glasses', 'ears', 'clip', 'scarf', 'bag'];
  function layersOf(who, o, L, noHat) {
    var out = [{ slot: 'body', id: 'body-' + who }, { slot: 'head', id: 'head-' + who }];
    if (o && o.hair && o.hair !== 'bald') out.push({ slot: 'hair', id: o.hair });
    if (L && L.beard) out.push({ slot: 'beard', id: 'beard-' + who });
    SS.WEAR_SLOTS.forEach(function (k) { if (noHat && k === 'hat') return; if (o && o[k] && o[k].id) out.push({ slot: k, id: o[k].id, w: o[k] }); });
    // the plain grey underlayer, its own layer, only where the game draws it today: nothing on top, nothing on the bottom
    if (o && !o.dress && !o.top) out.push({ slot: 'under', id: 'under-top' });
    if (o && !o.dress && !o.bottom) out.push({ slot: 'under', id: 'under-bottom' });
    return out;
  }
  // a layer's picture key: clothes (and anything drawn to fit one body) carry the body they were drawn for
  function layerView(id, who, v) { var e = A.entry(id); return e && e.bodies && e.bodies.length ? who + '.' + v : v; }
  function personColors(slot, o, L, H) {
    if (slot === 'body' || slot === 'head') return { skin: L && L.skin ? L.skin[1] : undefined };   // bare skin all over; Keegan's tattoos are fixed pixels in his body
    if (slot === 'under') return {};
    if (slot === 'hair' || slot === 'beard') return { hair: H[1], hi: (L && L.hi) || H[0] };
    var w = o[slot], out = {}; if (!w) return out;
    (SS.partsOf(SS.clothById ? SS.clothById(w.id) : null) || []).forEach(function (part) { var r = SS.partRamp(o, slot, part); if (r) out[part] = r[1]; });
    return out;
  }
  function personPatterns(slot, o) {
    var w = o[slot]; if (!w || !w.pats) return null; var out = null, keys = {};
    Object.keys(w.pats).forEach(function (part) {
      var pt = w.pats[part]; if (!pt || !pt.p || pt.p === 'plain' || !SS.takesPattern(part)) return;
      out = out || {}; keys[part] = pt.p + pt.b;
      out[part] = function (wd, ht, hex) { var cv = document.createElement('canvas'); cv.width = wd; cv.height = ht; var c = cv.getContext('2d'); for (var y = 0; y < ht; y++) for (var x = 0; x < wd; x++) { c.fillStyle = SS.patAt(pt.p, x, y, 2) ? pt.b : hex; c.fillRect(x, y, 1, 1); } return cv; };
    });
    return out ? { patterns: out, patternKey: keys } : null;
  }
  // size 'style' or 'map'; view front, back, side, plus a pose (.walk1, .walk2) for the map. Returns the stacked picture as
  // { cv, ax, ay } (the anchor is the foot point) or null for code
  var STACK = {};
  SS.artPersonStack = function (who, o, L, H, size, view, noHat) {
    if (!A.any() || !o) return null;
    // the code face (eyes, brows, freckles, makeup, blinks), tee prints, tattoos and the phone glow go over the layers at the
    // face and print points; until that overlay is built with the first people batch, people stay code (nothing lost)
    if (!SS.artPersonOverlay) return null;
    var layers = layersOf(who, o, L, noHat), v = size + '.' + view, k = who + '|' + v + '|' + JSON.stringify(o) + '|' + JSON.stringify(L) + '|' + H.join() + '|' + A.version;
    if (STACK[k] !== undefined) return STACK[k];
    for (var i = 0; i < layers.length; i++) if (!A.has(layers[i].id, layerView(layers[i].id, who, v))) return (STACK[k] = null);   // every layer, for this body
    var an = A.anchor('body-' + who, v), bs = A.size('body-' + who, v), cv = document.createElement('canvas'); cv.width = bs[0]; cv.height = bs[1];
    var c = cv.getContext('2d');
    var hb = layerView(o.hair || '', who, v + '.behind');
    if (view === 'front' && A.has(o.hair || '', hb)) A.draw(c, o.hair, hb, an[0], an[1], { colors: personColors('hair', o, L, H) });
    layers.sort(function (a, b) { return ORDER.indexOf(a.slot) - ORDER.indexOf(b.slot); }).forEach(function (ly) {
      if (ly.slot === 'hair' && hatHides(o, v)) return;
      var pp = personPatterns(ly.slot, o) || {};
      A.draw(c, ly.id, layerView(ly.id, who, v), an[0], an[1], { colors: personColors(ly.slot, o, L, H), patterns: pp.patterns, patternKey: pp.patternKey });
    });
    SS.artPersonOverlay(c, who, o, L, H, size, view, an);
    if (Object.keys(STACK).length > 120) STACK = {};
    return (STACK[k] = { cv: cv, ax: an[0], ay: an[1] });
  };
  // a hat hides the hair above its brim (hideHairAbove, per view): the hair layer is skipped where the hat says so
  function hatHides(o, v) { var e = o.hat && A.entry(o.hat.id); return !!(e && e.hideHairAbove && e.hideHairAbove[v] === 'all'); }

  // the map person (SS.person): standing and walking only; sitting, lying and action poses stay code until their pose
  // pictures arrive. Returns the head's top (as SS.person does) or null to draw in code
  SS.artMapPerson = function (c, who, x, y, o) {
    if (!A.any() || (who !== 'sarah' && who !== 'keegan')) return null;
    var pose = o.pose || 'stand'; if (pose !== 'stand' && pose !== 'walk1' && pose !== 'walk2') return null;
    var G = SS.G; if (!G || !G.save) return null;
    var ow = o.look && o.look.outfit; if (!ow) return null;
    var view = (o.back ? 'back' : 'front') + (pose === 'stand' ? '' : '.' + pose);
    var st = SS.artPersonStack(who, ow, SS.lookOf(G, who), SS.hairColors(G, who), 'map', view, o.look.noHat); if (!st) return null;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    var dx = Math.round(x) - st.ax, dy = Math.round(y) - st.ay;
    if (o.flip) { c.save(); c.translate(Math.round(x) + st.ax + 1, dy); c.scale(-1, 1); c.drawImage(st.cv, 0, 0); c.restore(); } else c.drawImage(st.cv, dx, dy);
    SS.lastTop = dy + 2; return SS.lastTop;
  };
  // the Style figure (SS.figure): faces 0 front, 1 side, 2 back, 3 side flipped (the caller flips face 3, as today).
  // Returns a canvas the size of the PixelLab figure (88 x 168) or null for code
  SS.artFigure = function (who, L, o, H, face) {
    if (!A.any()) return null;
    var st = SS.artPersonStack(who, o, L, H, 'style', face === 2 ? 'back' : face % 2 ? 'side' : 'front', false);
    return st ? st.cv : null;
  };

  // ---------- cats, neighbors, the street, the title ----------
  // a cat pose picture (Louie and Ralph): id <cat>-<pose>, the front view, flipped as the code flips; extras (Ralph's bowtie,
  // the party and Santa hats) as their own cat-extra pictures at the neck and head points
  SS.artCat = function (c, who, pose, x, y, o) {
    var id = who + '-' + pose; if (!A.has(id, 'front')) return false;
    var e = A.entry(id);
    if (o.bow && who === 'ralph' && !(e.neck && A.has('ralph-bowtie', 'front'))) return false;
    var hat = o.hat ? 'cat-hat-' + (o.hat === true ? 'santa' : o.hat) : null;
    if (hat && !(e.head && A.has(hat, 'front'))) return false;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); var sz = A.size(id, 'front'); c.ellipse(x, y, sz[0] * .38, 3, 0, 0, 7); c.fill();
    A.draw(c, id, 'front', x, y, { flip: o.flip });
    var an = A.anchor(id, 'front');
    var put = function (pid, pt) { var dx = pt[0] - an[0], dy = pt[1] - an[1]; A.draw(c, pid, 'front', x + (o.flip ? -dx : dx), y + dy, { flip: o.flip }); };
    if (o.bow && who === 'ralph') put('ralph-bowtie', e.neck);
    if (hat) put(hat, e.head);
    return true;
  };
  // a neighbor's whole figure (their looks never change), with its walk
  SS.artNeighbor = function (c, who, x, y, o) {
    var view = (o.back ? 'back' : 'front') + (o.pose === 'walk1' || o.pose === 'walk2' ? '.' + o.pose : '');
    if (!A.has(who, view) || A.entry(who).kind !== 'figure') return false;
    var bob = (o.pose || 'stand') === 'stand' && window.StudioRig && StudioRig.idle(o.t !== undefined ? o.t : performance.now(), who.length) ? 1 : 0;   // the idle bob, as the code figure
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    A.draw(c, who, view, x, y + bob, { flip: o.flip }); return true;
  };
  SS.artFace = function (c, who, x, y) { var id = who + '-face'; if (!A.has(id, 'one')) return false; A.draw(c, id, 'one', x, y, {}); return true; };
  // a scene layer (the street's houses, the title's house and street): drawn at its anchor, or false for code
  SS.artScene = function (c, id, x, y, flip) { if (!A.has(id, 'one')) return false; A.draw(c, id, 'one', x, y, { flip: flip }); return true; };
})();
