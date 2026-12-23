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
  SS.ART_ON = [
    'cat-tapestry',   // the cat tapestry, new Dec 6: one picture, its own colors, nothing to paint
    // batch 1, the Philly home's furniture (Dec 6): the pieces in the home whose pictures pass the checks and match their
    // code drawing's design, size and seat. The rest wait: sofas, tables, beds and shelves for their props as pictures; lamps,
    // plants, the stove and the clock for their code effects; others go back to the art thread (see the changelog)
    // (the wool rug and framed print were on here until #431 redrew them from the couple's photos smaller than their spots,
    // the rug 39 px across a 51 px footprint and the print 20 px tall to the code's 28: off until the furniture thread fits them)
    'round-rug', 'sheepskin', 'bath-mat', 'sink-cabinet', 'vase-of-flowers', 'small-succulent',
    // batch 2, walls and floors (Dec 6): the seven papers in their own colors or her paint, the planks, check and tile floors
    // in any paint, the yard's lawn, stones, brick and deck, the wood door and the sash and seat windows (any frame color).
    // (the other papers, floors, doors and windows came Dec 6 and were switched on Dec 8: see the bug round, Job 1, below)
    'rose', 'sage', 'honey', 'cream', 'blue', 'lilac', 'nina', 'planks', 'oak', 'walnut', 'check', 'tile',
    'ground-lawn', 'ground-stones', 'ground-brick', 'ground-deck', 'door-wood', 'window-sash', 'window-seat'
  ];
  // The batches after the first art prompt (studio PRs #422, #424 and #428, switched on Dec 6): the title street, the Christmas
  // set and the redone Philly pieces that turn, and the indoor decor. Pieces still waiting on props, effects or lit pictures stay
  // code (changelog, Dec 6)
  SS.ART_ON = SS.ART_ON.concat(['balloon-bunch', 'bathroom-sink', 'birthday-cake', 'blackout-curtains', 'book-stack', 'braided-rug', 'cat-art-wall', 'christmas-wreath', 'cloud-rug', 'cookies-and-milk', 'cork-board', 'cozy-throw', 'curtains', 'dining-chair', 'fruit-bowl', 'gallery-rail', 'gallery-set', 'gift-stack', 'globe', 'green-balloons', 'herb-rail', 'knit-throw', 'little-flags', 'love-frame', 'macrame-hanging', 'matching-mugs', 'mood-board', 'open-shelves', 'ornament-bowl', 'ornament-shelf', 'photo-wall', 'picture-frame', 'poinsettia', 'rose-bouquet', 'runner', 'shamrock-pot', 'splatter-rug', 'stockings', 'studio-sign', 'throw-pillow', 'toilet', 'tulip-pot', 'vase-daffodils', 'vase-mums', 'vase-poinsettia', 'vase-roses', 'vase-sunflowers', 'vase-tulips', 'wardrobe', 'title-street']);
  // Dec 6, step 1: six of the seven pieces from the couple's photos (the ring lamp waits for the lamp glow) and
  // the holiday decor from studio PR #445, which shows with its holiday set (party streamers, paper bats and the gift stay code)
  SS.ART_ON = SS.ART_ON.concat(['crochet-bouquet', 'egg-chair', 'fairy-stump', 'garden-goose', 'gothic-mirror', 'pet-stairs', 'autumn-garland', 'harvest-centerpiece', 'heart-garland', 'sparkling-cider']);
  // Dec 6, step 7: the summer porch touches from studio PR #446, over the title street (and Sarah's house on the street, once
  // the street's houses switch on)
  SS.ART_ON = SS.ART_ON.concat(['porch-lemon-wreath', 'porch-sunflowers', 'street-porch-lemon-wreath', 'street-porch-sunflowers', 'wildflower', 'leaves']);
  // spec 012 step 6 (Dec 6): the lit and moving pieces, their light, screens, record, flames and bulbs drawn by SS.ART_FX
  SS.ART_ON = SS.ART_ON.concat(['ring-lamp', 'candle-cluster', 'candle-trio', 'candles', 'date-candles', 'fire-pit', 'floor-lamp', 'garden-lantern', 'holiday-garland', 'holiday-village', 'jack-o-lantern', 'light-post', 'lights-bench', 'mounted-tv', 'mushroom-lamp', 'party-lights', 'pendant-light', 'portfolio-lamp', 'record-player', 'salt-lamp', 'snow-globe', 'star-lights', 'string-lights', 'table-lamp', 'tv-stand']);
  // Job 3 (Dec 8, studio PR #480): Christmas morning. The pieces with state pictures, each drawn by its SS.ART_STATE rule (the
  // gifts, the easels, the fridge, the cat bowls and litter), every prop picture (mugs, books, pillows: drawn at their
  // pieces' prop points), the furniture whose props, states and effects are all pictures now (the refitted wool rug and framed
  // print, the herb pots and cat bed, the four winter crafts among them), and cooking, which switches over whole.
  // Dinner on its plate is on too: its picture is 16 px wide to the code's 13, past the 10% rule, and Keegan OK'd it (Dec 8).
  // The digital piano, round chair, floor mirror and garden gnome wait for no more: their part maps' edge pixels were fixed
  // (bug round Job 2, Dec 8, tools/fix-part-map.py), so they are on below with the moving pieces
  SS.ART_ON = SS.ART_ON.concat([
    'plated-meal', 'christmas-gift', 'easel', 'studio-easel', 'fridge', 'cat-bowls', 'litter-box'
  ]);
  SS.ART_ON = SS.ART_ON.concat([
    'bookshelf', 'cat-bed', 'cat-tree', 'desk-chair', 'double-bed', 'floating-shelf', 'herb-pots', 'kitchen-counter',
    'nightstand', 'round-dining-table', 'side-table', 'wool-rug', 'christmas-tree', 'family-christmas-tree', 'two-seat-sofa', 'coffee-table', 'dresser',
    'bath-tub', 'window-seat-cushion', 'three-seat-sofa', 'framed-print', 'mirror', 'club-armchair', 'desk', 'laundry-basket',
    'cat-toy-basket', 'loveseat', 'reading-chair', 'kitchen-stool', 'floor-cushion', 'long-dining-table', 'console-table',
    'kitchen-island', 'bistro-table', 'single-bed', 'daybed', 'bunk-bed', 'low-cabinet', 'corner-counter', 'cat-beds',
    'breakfast-nook', 'sewing-table', 'dress-form', 'drafting-table', 'cushion-pile', 'snack-table', 'record-console',
    'potting-bench', 'flower-cart', 'wicker-chair', 'nursery-crib', 'rocking-chair', 'loft-daybed', 'calm-wingback',
    'stone-fireplace', 'kitchenette', 'thrift-armchair', 'plant-ladder', 'cat-hammock', 'grandma-hutch', 'umbrella-stand',
    'costume-trunk', 'nook-bench', 'raised-bed', 'long-bed', 'clay-pot', 'half-barrel', 'patio-step', 'outdoor-rug',
    'bistro-set', 'greenhouse', 'garden-shed', 'planter-box', 'birdbath', 'tiered-birdbath', 'sundial', 'bird-feeder',
    'garden-bench', 'rose-arbor', 'retro-fridge', 'dog-bed', 'cat-tree-big',
    'felt-ornaments', 'paper-star-lantern', 'snowflake-garland', 'pinecone-wreath'
  ]);
  (function () { var L = (window.SS_ART && window.SS_ART.list) || {}; Object.keys(L).forEach(function (id) { if ((L[id].kind === 'prop' && /^prop-/.test(id)) || L[id].kind === 'minigame' || L[id].soon) SS.ART_ON.push(id); }); })();   // soon: the Coming soon card pictures (spec 016 part C), drawn only on the board
  // Job 5 (Dec 8): pictures that were drawn but stuck on a name. The step tops of all four stair kinds (stair-treads), and every
  // garden plant's stage pictures (the art list maps each stage to a shared picture; see stageMap). A packet card, a thirsty
  // droop and a plant resting under snow stay code
  SS.ART_ON.push('stair-treads', 'home-sign');
  // Dec 8 bug round, Job 1: pictures drawn and approved but never switched on. The first-open gift (box, lid and bow, all three
  // or none: title.js gift()), the shelf cover (drawn by assets/cover.js itself; listed here so the lists agree), the title's
  // holiday touches (artTouches, in their holiday's season days), the other eleven papers and floors, and the other doors
  // and windows (the frame color paints them; the window glow stays code)
  SS.ART_ON = SS.ART_ON.concat(['first-gift-box', 'first-gift-lid', 'first-gift-bow', 'cover',
    'holiday-streamers', 'holiday-heart-wreath', 'holiday-green-balloons', 'holiday-shamrock-pot', 'holiday-tulip-pot', 'holiday-flags', 'holiday-candles', 'holiday-balloons', 'holiday-jack-o-lanterns', 'holiday-harvest-wreath',
    'stripes', 'floral', 'dots', 'gingham', 'wainscot', 'brick', 'panel', 'herringbone', 'hex', 'carpet', 'cork', 'stone',
    'door-glass', 'door-dutch', 'door-arched', 'door-french', 'door-sliding', 'window-tall', 'window-wide', 'window-bay']);
  // the held moving pieces (bug round Job 2, Dec 8): sway, steam, tick and twinkle are picture effects now (ART_FX above), and
  // the four pieces whose part maps were fixed. The Kitchen set's hanging planter borrows the hanging plant's picture
  SS.ART_ON = SS.ART_ON.concat(['monstera', 'snake-plant', 'fiddle-leaf-fig', 'big-fern', 'pothos-shelf', 'hanging-plant', 'kitchen-hanging-planter',
    'window-plants-shelf', 'cloud-mobile', 'hedge', 'stove', 'mugs', 'tea-cart', 'wall-clock', 'sun-catcher',
    'digital-piano', 'round-chair', 'floor-mirror', 'garden-gnome']);
  // the street (spec 008 C): the five houses (delivered as home-<who>, listed as street-<who>), the trees, lamps, benches and lot fences
  SS.ART_ON = SS.ART_ON.concat(['street-priya', 'street-dot', 'street-sarah', 'street-mj', 'street-theo', 'street-tree', 'street-tree-bare', 'lamp-post', 'park-bench', 'lot-fence', 'lot-rail']);
  (function () { var L = (window.SS_ART && window.SS_ART.list) || {}; Object.keys(L).forEach(function (id) { if (/^plant-/.test(id) && L[id].stages && typeof L[id].stages === 'object') { SS.ART_ON.push(id); Object.keys(L[id].stages).forEach(function (k) { if (SS.ART_ON.indexOf(L[id].stages[k]) < 0) SS.ART_ON.push(L[id].stages[k]); }); } }); })();
  // Job 1 (Dec 8, spec 012 part G): Sarah and Keegan switch on (map, Style, walks and poses), now that their picture heads
  // (studio PR #471) are in and the people coverage check passes: their bodies and heads, his beard, the plain underlayer, their
  // hairstyles, every clothing picture and every pose picture. Made people, neighbors and real people stay code (they never
  // draw from these layers: only Sarah and Keegan have bodies switched on), until Jobs 5 to 7
  SS.ART_PEOPLE = ['body-sarah', 'body-keegan', 'head-sarah', 'head-keegan', 'beard-keegan', 'under-top', 'under-bottom',
    'sarah-curls', 'pinned', 'bob', 'curls', 'pony', 'messy-updo', 'buzz', 'crop'];
  (function () { var L = (window.SS_ART && window.SS_ART.list) || {}; Object.keys(L).forEach(function (id) { if (L[id].kind === 'cloth' || L[id].kind === 'pose') SS.ART_PEOPLE.push(id); }); })();
  // Held back: pictures that need a fix from the art thread (Job 5, Dec 8: the 24 pieces with no wardrobe entry now have one).
  // The sage bucket hat's front part map is nearly all fixed (3 paintable pixels), so its colors can't show from the front:
  // back to the people art thread for a fixed part map (Dec 8)
  SS.ART_PEOPLE_WAIT = ['sage-bucket-hat'];
  SS.ART_PEOPLE = SS.ART_PEOPLE.filter(function (id) { return SS.ART_PEOPLE_WAIT.indexOf(id) < 0; });
  SS.ART_ON = SS.ART_ON.concat(SS.ART_PEOPLE);
  // Job 6 (Dec 8): the layers real people can be drawn from (an art block on their private row, people.js): every body, head,
  // drawn face, hairstyle and beard. Only real people with an art block and Sarah and Keegan draw from pictures; made people
  // stay code until Job 7
  (function () { var L = (window.SS_ART && window.SS_ART.list) || {}; Object.keys(L).forEach(function (id) { if (/^(body|head|face|hair)$/.test(L[id].kind) && SS.ART_ON.indexOf(id) < 0) SS.ART_ON.push(id); }); })();
  // Finish-art Job 2 (Dec 8): the last 45 catalog pieces with pictures (studio PR #515): the Ours paintings and crafts, the 14
  // challenge ribbons (one drawing, each rosette baked in its challenge's color), the Curiosity cabinet set, four story set
  // pieces, the yard fences and gate, and two holiday pieces. Stay code on purpose: season-garland (its beads change color
  // every season), pride-flag (held by Keegan), the neighbors and Biscuit (January)
  SS.ART_ON = SS.ART_ON.concat(['painting-cats', 'painting-sunset', 'painting-tulips', 'painting-rowhouse', 'painting-sea', 'painting-hearts',
    'pressed-flowers', 'shell-frame', 'flower-crown', 'painted-eggs', 'paper-tulips', 'wind-chime', 'painted-pots', 'leaf-wreath', 'carved-pumpkin',
    'acorn-bowl', 'leaf-garland', 'curio-cabinet', 'star-reading-table', 'brass-microscope', 'moon-hanging', 'kitchen-clock', 'toddler-bed',
    'lava-lamp', 'baby-swing', 'picket-fence', 'board-fence', 'iron-railing', 'garden-gate', 'party-streamers', 'paper-bats'],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map(function (n) { return 'ribbon-' + n; }));
  // Finish-art Job 1 (Dec 8): the cats switch on, now that every pose has its picture in every hat and Ralph's bowtie
  // (SS.catArtMissing() is empty, studio PR #515). A hat on the curl and Ralph's hat with his bowtie: see SS.artCatKey
  (function () { var L = (window.SS_ART && window.SS_ART.list) || {}; Object.keys(L).forEach(function (id) { if (L[id].kind === 'cat' && SS.ART_ON.indexOf(id) < 0) SS.ART_ON.push(id); }); })();
  // ?art=+rose,planks adds those ids to the list, to look at one batch before it goes on
  var q = typeof location !== 'undefined' ? location.search : '', preview = /[?&]art=all\b/.test(q), plus = (q.match(/[?&]art=\+([^&]*)/) || [])[1];
  // Job 2 (Dec 8, iPhone memory): only the title's and the first-open gift's pictures decode before the title shows; the rest
  // decode the first time they're drawn (that thing draws in code for that frame). The checks set SS_ART_EAGER to decode all
  StudioArt.load(window.SS_ART || null, { allow: preview ? '*' : plus ? SS.ART_ON.concat(decodeURIComponent(plus).split(',')) : SS.ART_ON,
    boot: ['title-*', 'first-gift-*', 'porch-*', 'louie-*', 'ralph-*'], eager: !!window.SS_ART_EAGER });   // the cats at boot too: small, and never a code cat while they load
  SS.ART = A;
  SS.artVersion = function () { return A.version; };
  // a drawing kept so it isn't made again every frame (a catalog card, a memory book photo): cache[key], or make() it. One made while
  // pictures were still decoding is made again when they have (Designer mailbox, Dec 22: cards stuck on the code piece)
  SS.keepArt = function (cache, key, make) {
    var e = cache[key]; if (e && (e.done || e.v === A.version)) return e.im;
    var v = A.version, im = make(); cache[key] = { im: im, v: v, done: !(A.busy && A.busy()) }; return im;
  };

  // ---------- sharp at zoom (spec 015) ----------
  // SS.ZOOM is 2 or 3 while scene.js draws the room at the zoom's own resolution (part A), else 1. A zoom picture is drawn
  // into the box (in world pixels) its map picture fills, so at 2x one picture pixel is one screen pixel, at 3x 1.5 of them.
  // ?zoomart=off turns the whole spec off; ?smooth=off keeps the furniture's plain blocks at zoom (part E5); at 3x the
  // filter is Scale3x (cleaner than MMPX then 1.5 in the Dec 11 side by side); ?smooth=mmpx3 uses MMPX then 1.5 (part E2)
  var QS = typeof location !== 'undefined' ? location.search : '';
  SS.ZOOM = 1;
  SS.ZOOMART_ON = !/[?&]zoomart=off\b/.test(QS);
  SS.SMOOTH_ON = !/[?&]smooth=off\b/.test(QS);
  SS.SMOOTH_3X = !/[?&]smooth=mmpx3\b/.test(QS);
  SS.OUTLINE_ON = !/[?&]outline=off\b/.test(QS);   // the furniture's selective outline (art-style.md, Craft; see SS.artPiece)
  function zoomZ() { return SS.ZOOM > 1 ? SS.ZOOM : 0; }
  SS.zoomZ = zoomZ;
  // what drew how, per zoom (part F's check reads it): SS.ZSEEN['style@3'] counts people drawn from the Style stack at 3x, etc.
  SS.ZSEEN = {};
  function seen(k) { k += '@' + SS.ZOOM; SS.ZSEEN[k] = (SS.ZSEEN[k] || 0) + 1; }
  SS.zseen = seen;
  // pic is k times the map picture's size; an is the map anchor; X, Y whole world pixels; flipped like A.draw
  function drawZoomPic(c, pic, k, an, X, Y, flip) {
    var w = pic.width / k, h = pic.height / k; c.imageSmoothingEnabled = false;
    if (flip) { c.save(); c.translate(X + an[0] + 1, Y - an[1]); c.scale(-1, 1); c.drawImage(pic, 0, 0, w, h); c.restore(); }
    else c.drawImage(pic, X - an[0], Y - an[1], w, h);
  }
  SS.drawZoomPic = drawZoomPic;
  // the smoothing filter for a picture at zoom (part E): a function giving the filtered copy (twice the size; three times at
  // 3x with Scale3x), or null when there's no zoom or it's off. Filtered after recolor, turn and pattern: the copy is kept per
  // finished canvas (key: anything that redraws that canvas in place)
  SS.smoothHi = function () {
    if (!zoomZ() || !SS.SMOOTH_ON || !window.StudioSmooth) return null;
    var kind = SS.SMOOTH_3X && SS.ZOOM === 3 ? 'scale3x' : 'mmpx';
    return function (cv, key) { seen('smooth'); return StudioSmooth.cached(cv, kind, key); };
  };
  // a picture drawn at its anchor (A.draw), smoothed at zoom: the stairs
  SS.artDrawSmooth = function (c, id, view, x, y, opts) {
    var hi = SS.smoothHi(), cv = hi && A.paint(id, view, opts && opts.colors, opts);
    if (!cv) return A.draw(c, id, view, x, y, opts);
    drawZoomPic(c, hi(cv), SS.smoothScale(), A.anchor(id, view), Math.round(x), Math.round(y), opts && opts.flip); return true;
  };
  SS.smoothScale = function () { return SS.SMOOTH_3X && SS.ZOOM === 3 ? 3 : 2; };

  // people standing and walking at zoom (part B): the Style stack shrunk to the map figure's height x the zoom, with a box
  // filter on premultiplied color, alpha over .5 kept, colors snapped to the stack's own (up to 32), as the map pictures were
  // shrunk (README, people/). The scale matches the head's top to the feet: the map head picture's top row over the anchor,
  // against the Style head's. Kept per Style stack (a new look makes a new stack) and zoom. Returns { cv, ax, ay, z } (the
  // anchor in the canvas's own pixels) or null while the Style pictures decode (the map picture stands in)
  var ZSTACK = typeof WeakMap !== 'undefined' ? new WeakMap() : null, ZSCALE = {};
  function rows(id, v) {   // the first and last rows with paint in a picture
    var im = A.paint(id, v, {}); if (!im) return null;
    var d = im.getContext('2d').getImageData(0, 0, im.width, im.height).data, top = -1, bot = -1;
    for (var i = 3; i < d.length; i += 4) if (d[i] > 128) { var y = Math.floor(i / 4 / im.width); if (top < 0) top = y; bot = y; }
    return top < 0 ? null : [top, bot];
  }
  function zoomScale(who) {
    if (ZSCALE[who]) return ZSCALE[who];
    var h = 'head-' + who, b = 'body-' + who;
    if (!A.has(h, 'map.front') || !A.has(h, 'style.front') || !A.has(b, 'map.front') || !A.has(b, 'style.front')) return null;
    var mh = rows(h, 'map.front'), sh = rows(h, 'style.front'), mb = rows(b, 'map.front'), sb = rows(b, 'style.front');
    if (!mh || !sh || !mb || !sb) return null;
    // feet: the body's last row. The map stack's anchor (A.anchor) is where its feet stand
    return (ZSCALE[who] = { s: (mb[1] - mh[0] + 1) / (sb[1] - sh[0] + 1), map: A.anchor(b, 'map.front'), mapFeet: mb[1], feet: sb[1], hip: who === 'sarah' ? 29 : 33 });
  }
  SS.artZoomScale = zoomScale;
  SS.artShrink = function (src, ax, ay, s) { return shrink(src, ax, ay, s); };   // a real person on the map (people.js)
  function shrink(src, ax, ay, s) {
    var W = src.width, H = src.height, d = src.getContext('2d').getImageData(0, 0, W, H).data;
    var axo = Math.ceil((ax + .5) * s), ayo = Math.ceil((ay + .5) * s), w = axo + Math.ceil((W - ax - .5) * s) + 1, h = ayo + Math.ceil((H - ay - .5) * s) + 1;
    // the stack's own colors, the most used first (up to 32)
    var count = {};
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 127) { var k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; count[k] = (count[k] || 0) + 1; }
    var pal = Object.keys(count).sort(function (a, b) { return count[b] - count[a]; }).slice(0, 32).map(function (k) { k = +k; return [k >> 16 & 255, k >> 8 & 255, k & 255]; });
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var c = cv.getContext('2d'), out = c.createImageData(w, h), o = out.data, inv = 1 / s;
    for (var y = 0; y < h; y++) {
      var y0 = ay + .5 + (y - ayo - .5) * inv, y1 = y0 + inv;
      for (var x = 0; x < w; x++) {
        var x0 = ax + .5 + (x - axo - .5) * inv, x1 = x0 + inv, r = 0, g = 0, b = 0, a = 0, own = [];
        for (var sy = Math.max(0, Math.floor(y0)); sy < Math.min(H, Math.ceil(y1)); sy++) {
          var wy = Math.min(y1, sy + 1) - Math.max(y0, sy);
          for (var sx = Math.max(0, Math.floor(x0)); sx < Math.min(W, Math.ceil(x1)); sx++) {
            var q = (sy * W + sx) * 4, al = d[q + 3]; if (!al) continue;
            var wt = (Math.min(x1, sx + 1) - Math.max(x0, sx)) * wy * al; r += d[q] * wt; g += d[q + 1] * wt; b += d[q + 2] * wt; a += wt;
            if (al > 127) own.push([d[q], d[q + 1], d[q + 2]]);
          }
        }
        if (a / (255 * inv * inv) <= .5) continue;
        // snapped to the nearest of the pixels it was made from, or of the stack's 32 most used that is a mix of two of them
        // (a pale orange where a thin white letter meets an orange shirt): a small part's shades (his beard under a green
        // flannel, 2026-12-19 mailbox) fall out of the 32, and a blend of beard and skin then snapped to a far-away shirt green
        var cr = r / a, cg = g / a, cb = b / a, best = null, bd = 1e9, cand = own.length ? own.concat(pal.filter(function (e) { return mixOf(e, own); })) : pal;
        for (var p = 0; p < cand.length; p++) { var e = cand[p], dd = (e[0] - cr) * (e[0] - cr) + (e[1] - cg) * (e[1] - cg) + (e[2] - cb) * (e[2] - cb); if (dd < bd) { bd = dd; best = e; } }
        var t = (y * w + x) * 4; o[t] = best[0]; o[t + 1] = best[1]; o[t + 2] = best[2]; o[t + 3] = 255;
      }
    }
    c.putImageData(out, 0, 0);
    return { cv: cv, ax: axo, ay: ayo };
  }
  // is color e (within 24 of) a mix of two of these colors, or one of them?
  function mixOf(e, own) {
    for (var i = 0; i < own.length; i++) for (var j = i; j < own.length; j++) {
      var p = own[i], q = own[j], dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], L = dx * dx + dy * dy + dz * dz;
      var t = L ? Math.max(0, Math.min(1, ((e[0] - p[0]) * dx + (e[1] - p[1]) * dy + (e[2] - p[2]) * dz) / L)) : 0;
      var ex = p[0] + t * dx - e[0], ey = p[1] + t * dy - e[1], ez = p[2] + t * dz - e[2];
      if (ex * ex + ey * ey + ez * ez < 576) return true;
    }
    return false;
  }
  // the walk steps (part B4): the map's split scaled by the zoom, the body above the hip row down z pixels, one leg half up z
  function zoomWalk(f, pose, z, hipRow) {
    var cv = document.createElement('canvas'); cv.width = f.cv.width; cv.height = f.cv.height;
    var c = cv.getContext('2d'), W = cv.width, H = cv.height, hip = hipRow, mid = f.ax;
    c.drawImage(f.cv, 0, 0, W, hip, 0, z, W, hip);
    c.drawImage(f.cv, 0, hip, mid, H - hip, 0, hip - (pose === 'walk1' ? z : 0), mid, H - hip);
    c.drawImage(f.cv, mid, hip, W - mid, H - hip, mid, hip - (pose === 'walk2' ? z : 0), W - mid, H - hip);
    return cv;
  }
  // a blink (part B5): the eye pixels near the map face's eye points, scaled onto the shrunk figure, closed to skin
  function zoomBlink(who, f, z, back, one) {   // one: only that eye (a wink)
    if (back || !A.has('head-' + who, 'map.front')) return null;
    var Z = zoomScale(who), L = SS.lookOf(SS.G, who), skin = (L && L.skin || [])[1] || '#f2c3a6', sk = A.rgb(skin), sl = sk[0] * .299 + sk[1] * .587 + sk[2] * .114;
    var eyes = SS.artMapFace(who, 'map.front').eyes, W = f.cv.width, H = f.cv.height, d = f.cv.getContext('2d').getImageData(0, 0, W, H).data, px = [];
    eyes.forEach(function (e, i) {
      if (one !== undefined && i !== one) return;
      var cx = f.ax + (e[0] - Z.map[0]) * z + (z - 1) / 2, cy = f.ay + (e[1] - Z.map[1]) * z + (z - 1) / 2;
      for (var y = Math.round(cy - z); y <= Math.round(cy + z); y++) for (var x = Math.round(cx - z); x <= Math.round(cx + z); x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue; var q = (y * W + x) * 4;
        if (d[q + 3] && d[q] * .299 + d[q + 1] * .587 + d[q + 2] * .114 < sl * .6) px.push([x, y]);
      }
    });
    if (!px.length) return null;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d'); c.drawImage(f.cv, 0, 0);
    c.fillStyle = skin; px.forEach(function (p) { c.fillRect(p[0], p[1], 1, 1); });
    return cv;
  }
  function zoomPerson(who, outfit, noHat, base, pose, z, blink) {
    var Z = zoomScale(who); if (!Z) return null;
    var G = SS.G, st = SS.artPersonStack(who, outfit, SS.lookOf(G, who), SS.hairColors(G, who), 'style', base, noHat);
    if (!st || st.waiting) return null;
    var all = ZSTACK && ZSTACK.get(st.cv); if (!all) { all = {}; if (ZSTACK) ZSTACK.set(st.cv, all); }
    // shrunk about the Style feet row, which then stands where the map's feet do (the map anchor's row, less any gap)
    var f = all[z]; if (!f) { f = all[z] = shrink(st.cv, st.ax, Z.feet, Z.s * z); f.ay += (Z.map[1] - Z.mapFeet) * z; }
    var hipRow = f.ay - (Z.map[1] - Z.hip) * z, key = pose + (blink === 'wink' ? 'w' : blink ? 'b' : '');
    if (!f[key]) {
      var cv = pose === 'walk1' || pose === 'walk2' ? zoomWalk(f, pose, z, hipRow) : f.cv;
      if (blink) { var b = zoomBlink(who, { cv: cv, ax: f.ax, ay: f.ay }, z, base === 'back', blink === 'wink' ? 0 : undefined); if (b) cv = b; }
      f[key] = cv;
    }
    return { cv: f[key], ax: f.ax, ay: f.ay, z: z };
  }
  SS.artZoomPerson = zoomPerson;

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
  // A rule returns the state picture's name, or '' for the plain picture. rule(p, d): p the placed piece, d its catalog row
  var STATE = SS.ART_STATE = {
    plant: function (p) { return SS.plantStage ? 'stage' + SS.plantStage(p) : 'stage0'; },   // thirst, sway and snow stay code
    // the Christmas gifts: wrapped in the code's color for gift N, or opened (opened 2), lid off beside it
    gift: function (p) { return (p && p.opened === 2 ? 'open' : 'gift') + (((p && p.gift) || 0) % 4); },
    // dinner Keegan made: eaten 0, 1, 2
    meal: function (p) { return ['full', 'half', 'crumbs'][Math.min(2, (p && p.eaten) || 0)]; },
    // the easel fills in as she paints (work 1 to 3, true is 3); a craft canvas goes cream (craft3 looks like craft2); from
    // behind while she works, the back of the canvas. The studio easel: no work means a finished picture, as the code
    easel: function (p, d) {
      var work = p && p.work;
      if (d && d.id === 'studio-easel') { var s = work === undefined || work === 4 ? 3 : work === true ? 3 : work || 0; return s ? 'work' + Math.min(3, s) : ''; }
      var st = work === true ? 3 : work || 0;
      if (!st) return '';
      if (p.canvasBack) return 'back';
      if (p.craftPic) return 'craft' + Math.min(2, st);
      return 'work' + Math.min(3, st);
    },
    fridge: function (p) { return p && p.open ? 'open' : ''; },
    // the cat bowls: level 0 empty, 1 or 2 full; with no level, today's feeding
    bowl: function (p) { var lv = p && p.level; return (lv !== undefined ? lv >= 1 : SS.G && SS.G.catFull) ? 'full' : 'empty'; },
    // the litter box: the clumps go one by one while she scoops; with none set, three when it's due
    litter: function (p) { var cl = p && p.clumps; if (cl === undefined) return SS.G && SS.G.litterLow ? 'clumps3' : 'clean'; return cl ? 'clumps' + Math.min(3, cl) : 'clean'; }
  };
  // code drawn over a picture in the piece's own room coordinates (M.p, M.vis from the code model, so it sits where the code
  // drew it in every turn): the moving bits and the small changes that have no picture of their own. keys: what it reads
  // from the placed piece; moves: it is the piece's moving part (anim). Keyed by catalog id, else by use
  var OVER = SS.ART_OVER = {
    // the sparkle over an opened gift (holidays.js)
    gift: { keys: [], fn: function (M, p, t, d, c) {
      if (!(p && p.opened === 2)) return; var q = M.p(.5, .5, 12), x = q[0], y = q[1];
      c.fillStyle = '#fff6c8'; c.fillRect(x - 1, y - 6, 1, 4); c.fillRect(x - 3, y - 4, 5, 1); c.fillRect(x + 4, y - 9, 1, 1);
    } },
    // the twinkle over a full plate (catalog3.js)
    meal: { keys: [], moves: true, fn: function (M, p, t, d, c) {
      if ((p && p.eaten) || t % 8 >= 5) return; var q = M.p(.5, .5, 0), x = q[0] + [-6, 5, -2, 4, 0][t % 5], y = q[1] - 9 - (t % 3) * 2;
      c.fillStyle = '#fff3a8'; c.fillRect(x, y, 1, 3); c.fillRect(x - 1, y + 1, 3, 1);
    } },
    // a book out while she reads: the gap on a shelf (catalog.js), on the books' own picture (prop-shelf-books, redrawn Dec 13,
    // anchor [5, 29]: a book two pixels wide at 8 and 9 across, rows 27 and 28). The books show from the front only
    bookshelf: { keys: ['out'], fn: function (M, p, t, d, c, at) {
      var L = at && at['prop-shelf-books']; if (!(p && p.out) || !L || L.base !== 'front') return;
      c.fillStyle = '#3b2430'; [8, 9].forEach(function (a) { c.fillRect(L.x + (L.flip ? -(a - 5) - 1 : a - 5), L.y + 27 - 29, 1, 2); });
    } },
    // he types: lines of text fill the laptop's screen; 99 is a cat on the keyboard, one letter over and over (catalog.js). Drawn
    // on the laptop picture's own screen (prop-laptop, 9 x 9: the screen is its pixels 1 to 4 across, 1 to 5 down)
    desk: { keys: ['typing'], fn: function (M, p, t, d, c, at) {
      var ty = p && p.typing, L = at && at['prop-laptop']; if (!ty || !L) return;
      var R = function (a, b, w, h, col) { c.fillStyle = col; for (var i = 0; i < w; i++) c.fillRect(L.x + (L.flip ? -(a + i - 4) - 1 : a + i - 4), L.y + b - 8, 1, h); };
      R(1, 2, 4, 4, '#8fd0ff'); R(3, 1, 2, 1, '#8fd0ff');
      if (ty === 99) { R(1, 2, 1, 1, '#3d5480'); R(3, 2, 1, 1, '#3d5480'); R(2, 3, 1, 1, '#3d5480'); R(4, 3, 1, 1, '#3d5480'); R(1, 4, 1, 1, '#3d5480'); R(3, 4, 1, 1, '#3d5480'); R(2, 5, 1, 1, '#3d5480'); R(4, 5, 1, 1, '#3d5480'); return; }
      for (var r = 0; r < 2; r++) { var w = Math.min(3, Math.max(0, Math.ceil(((ty - 1) * 3 - r * 8) / 3))); if (w) R(1, 2 + r * 2, w, 1, '#3d5480'); }
      R(1 + (ty % 4), 2 + 2 * Math.min(1, Math.floor((ty - 1) / 4)), 1, 1, '#e46f8b');
    } }
  };
  function overOf(d) { return OVER[d.id] || (d.use && OVER[d.use]) || null; }
  // a prop that hides in some states, as the code hides it: the fridge's notes while its door is open
  var PROP_HIDE = { 'prop-fridge-notes': function (p) { return !!(p && p.open); } };
  // the state pictures an entry lists: its own states, or stage0 to stage<n-1> for one delivered with stages: n
  // a plant drawn from shared stage pictures ("stages": { "0": "plant-seed", "1": "plant-sprout", ..., "3": its own id }):
  // each stage is another entry's one picture, the last its own
  function stageMap(e) { return e && e.stages && typeof e.stages === 'object' ? e.stages : null; }
  function statesOf(e) { if (e.states) return e.states; if (!e.stages || stageMap(e)) return null; var out = []; for (var i = 0; i < e.stages; i++) out.push('stage' + i); return out; }
  function stateRule(d) { if (d.plant) return STATE.plant; if (d.use && STATE[d.use]) return STATE[d.use]; return null; }
  // what a piece's own drawing reads from the placed piece (M.inst.lit, M.inst.work...): read from its code once, so a piece
  // that lights up or changes is never drawn from a still picture by mistake
  var INST = {};
  function instOf(d) {
    if (INST[d.id]) return INST[d.id];
    var src = String(d.draw || ''), out = {}, m, re = /M\.inst\.(\w+)/g;
    while ((m = re.exec(src))) out[m[1]] = 1;
    return (INST[d.id] = out);
  }
  function changes(d) { var f = instOf(d), ov = overOf(d), own = ov ? ov.keys : []; return !!(d.plant || /^(bowl|litter|meal|easel)$/.test(d.use || '') || Object.keys(f).some(function (k) { return k !== 'lit' && own.indexOf(k) < 0; })); }
  function canLight(d) { return !!(d.lamp || d.use === 'tv' || instOf(d).lit); }
  // the code effects drawn over a picture at its fx points (spec 012, part D: moving pieces): each piece's own effect is
  // moved here from its code when that piece converts. kind -> fn(c, x, y, t, p, d, flip)
  var FX = SS.ART_FX = {};
  // twinkle (the Christmas tree's bulbs, painted into its picture at its fx lights): as in the code tree, each bulb is off one
  // beat in four, and a lit one has a soft glow round it
  // a lamp's bulbs follow its switch (off: every bulb dark, in the code's off color); bulbs on a piece that isn't a lamp
  // (the tree, the snow globe) always twinkle. every: one bulb in this many is off each beat (the code string lights: 5).
  // A light is [x, y] or a painted bulb [x, y, w, h], covered whole in the off color
  FX.twinkle = function (c, x, y, t, p, d, flip, f) {
    var lit = !d.lamp || (p && p.lit), every = f.every || 4;
    (f.lights || []).forEach(function (L, i) {
      var w = L[2] || 1, h = L[3] || 1, lx = x + (flip ? -L[0] - w : L[0]), ly = y + L[1], on = lit && (Math.floor(t / 2) + i) % every !== 0;
      if (on) { c.fillStyle = 'rgba(255,230,160,.35)'; c.beginPath(); c.arc(lx + w / 2, ly + h / 2, 2 + Math.max(w, h) / 2, 0, 7); c.fill(); }
      else { c.fillStyle = f.off || '#5a5060'; c.fillRect(lx, ly, w, h); }
    });
  };
  // the new effects take their fx point at [0, 0] and every point and rect in the picture's own pixels.
  // the shared helpers: a rect [x, y, w, h, color] given relative to the fx point, mirrored with the picture; color 'clear'
  // takes the painted pixels away (the piece has its own canvas), 'tint' warms what is painted there (a lit shade)
  function fxRect(c, x, y, r, flip) {
    var rx = x + (flip ? -r[0] - r[2] : r[0]), ry = y + r[1];
    if (r[4] === 'clear') { c.clearRect(rx, ry, r[2], r[3]); return; }
    if (r[4] === 'tint') { c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,214,120,.55)'; c.fillRect(rx, ry, r[2], r[3]); c.restore(); return; }
    c.fillStyle = r[4]; c.fillRect(rx, ry, r[2], r[3]);
  }
  function fxGlow(c, x, y, r, a) { var g = c.createRadialGradient(x, y, 1, x, y, r); g.addColorStop(0, 'rgba(255,214,140,' + a + ')'); g.addColorStop(1, 'rgba(255,214,140,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }
  // the color drawn at one canvas point (in the piece's own pixels), as rgba(), or null off the canvas or where nothing is drawn
  function fxPixel(c, x, y) {
    if (!c.getTransform || !c.getImageData) return null;
    var T = c.getTransform(), X = Math.floor(T.e + (x + .5) * T.a), Y = Math.floor(T.f + (y + .5) * T.d);
    if (X < 0 || Y < 0 || X >= c.canvas.width || Y >= c.canvas.height) return null;
    var a = c.getImageData(X, Y, 1, 1).data; return a[3] ? 'rgba(' + a[0] + ',' + a[1] + ',' + a[2] + ',' + (a[3] / 255) + ')' : null;
  }
  function isLit(p, d) { return !d.lamp || !!(p && p.lit); }
  // glow (lamps, lanterns, the lit village): on, the painted light is warmed (lit: tint and bright rects, as the code's
  // shade turns gold) with a soft glow of radius r round c; off, the painted light is covered (off rects: the
  // pictures show their light painted in, the way they were asked for)
  FX.glow = function (c, x, y, t, p, d, flip, f) {
    var C = f.c || [0, 0], gx = x + (flip ? -C[0] - 1 : C[0]), gy = y + C[1];
    if (isLit(p, d)) { (f.lit || []).forEach(function (r) { fxRect(c, x, y, r, flip); }); fxGlow(c, gx + .5, gy + .5, f.r || 6, f.a || .45); }
    else (f.off || []).forEach(function (r) { fxRect(c, x, y, r, flip); });
  };
  // flicker (candles): the painted flames are taken away (clear rects) and the code's flames drawn at the flames points
  // instead, each one pixel up every other beat as in the code; a lamp's candles show only a wick when off
  FX.flicker = function (c, x, y, t, p, d, flip, f) {
    (f.clear || []).forEach(function (r) { fxRect(c, x, y, r.concat('clear'), flip); });
    var lit = isLit(p, d);
    (f.flames || []).forEach(function (F, i) {
      var fx = x + (flip ? -F[0] - 1 : F[0]), fy = y + F[1];
      if (!lit) { c.fillStyle = '#3b2430'; c.fillRect(fx, fy + 1, 1, 1); return; }
      c.fillStyle = '#ffd56b'; c.fillRect(fx, fy - ((t + i) % 2), 1, 2);
    });
  };
  // tv: the screen face (q: four corners) in the code's colors, changing every other beat when on, dark when off, with the
  // code's glare stripe
  FX.tv = function (c, x, y, t, p, d, flip, f) {
    var q = f.q.map(function (P) { return [x + (flip ? -P[0] : P[0]), y + P[1]]; }), on = p && p.lit;
    SS.poly(c, q, on ? ['#7d93c4', '#a9c9e8', '#8fb3d4', '#c8a6d8'][Math.floor(t / 2) % 4] : '#46404a');
    SS.clip(c, q, function () { c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 3; c.beginPath(); var a = SS.lerp(q[0], q[3], .2), b = SS.lerp(q[1], q[2], .6); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 1; });
  };
  // spin (the record player): at c, the code's record, label and turning dot on the deck, and its rising note while Props is on
  FX.spin = function (c, x, y, t, p, d, flip, f) {
    var rx = f.rx || 6, ry = f.ry || 3, C = f.c || [0, 0]; x += flip ? -C[0] : C[0]; y += C[1];
    c.fillStyle = '#2f2430'; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill();
    c.fillStyle = '#e46f8b'; c.fillRect(x - 1, y, 2, 1);
    var an = (t % 8) * .8; c.fillStyle = '#6b5560'; c.fillRect(Math.round(x + Math.cos(an) * (rx - 2)), Math.round(y + Math.sin(an) * (ry - 1.4)), 1, 1);
    if (f.note && (!p || p.props !== false)) { c.font = '6px sans-serif'; c.fillStyle = 'rgba(255,241,226,.85)'; c.fillText('\u266a', x + (flip ? -f.note[0] - 4 : f.note[0]), y + f.note[1] - (t % 6)); }
  };
  // fire (the fireplace, the fire pit): when lit, flames dance in the w x h box whose bottom left is b, taller and shorter each beat; off, the off rects cover the painted fire with the cold hearth
  FX.fire = function (c, x, y, t, p, d, flip, f) {
    if (!isLit(p, d)) { (f.off || []).forEach(function (r) { fxRect(c, x, y, r, flip); }); return; }
    var w = f.w || 6, h = f.h || 6, cols = ['#e0603a', '#f39a4a', '#ffd56b'], B = f.b || [0, 0]; x += flip ? -B[0] : B[0]; y += B[1];
    fxGlow(c, x + (flip ? -w / 2 : w / 2), y - h / 2, Math.max(w, h), .4);
    for (var k = 0; k < w; k++) {
      var tall = Math.max(1, Math.round(h * (.45 + .55 * Math.abs(Math.sin((k * 1.7) + t * .9))))), fx = x + (flip ? -k - 1 : k);
      for (var j = 0; j < tall; j++) { c.fillStyle = cols[Math.min(2, Math.floor(j / tall * 3))]; c.fillRect(fx, y - j - 1, 1, 1); }
    }
  };
  // sway (the plants, the hedge, the cloud mobile; bug round Job 2, Dec 8): the code leans the leaves 1 px side to side above
  // the pot. Here the painted pixels in box [x, y, w, h] (picture pixels) slide sideways row by row: not at all on the fixed
  // line (at's row: the pot's rim, the mobile's hook), most at the far edge of the box (up: its top; down: its bottom, for
  // hanging pieces), by sin(t / slow) * amp as in the code. Pixels outside the box stay put
  FX.sway = function (c, x, y, t, p, d, flip, f) {
    var B = f.box, line = f.at[1], down = f.dir === 'down', s = Math.sin(t / (f.slow || 3.8)) * (f.amp || 1.2);
    if (flip) s = -s;
    if (!B || !c.getTransform || !c.getImageData) return;
    var T = c.getTransform(), sx = Math.abs(T.a) || 1, sy = Math.abs(T.d) || 1, m = Math.ceil(Math.abs(f.amp || 1.2)) + 1;
    var left = x + (flip ? -(B[0] - f.at[0]) - B[2] : B[0] - f.at[0]), top = y + B[1] - line;
    var X = Math.round(T.e + (left - m) * sx), Y = Math.round(T.f + top * sy), W = Math.round((B[2] + m * 2) * sx), H = Math.round(B[3] * sy);
    var cw = c.canvas.width, ch = c.canvas.height; if (X < 0) { W += X; X = 0; } if (Y < 0) { H += Y; Y = 0; } W = Math.min(W, cw - X); H = Math.min(H, ch - Y);
    if (W <= 0 || H <= 0) return;
    var img = c.getImageData(X, Y, W, H), a = img.data, out = new Uint8ClampedArray(a), x0 = Math.round(m * sx), x1 = W - Math.round(m * sx), far = down ? B[1] + B[3] - 1 - line : line - B[1];
    if (far <= 0) return;
    for (var j = 0; j < H; j++) {
      var row = Math.floor((Y + j - T.f) / sy) - top + B[1], k = down ? (row - line) / far : (line - row) / far;
      if (k <= 0) continue;
      var sh = Math.round(Math.round(s * Math.min(1, k)) * sx); if (!sh) continue;
      for (var i = x0; i < x1; i++) { var o = (j * W + i) * 4; out[o] = out[o + 1] = out[o + 2] = out[o + 3] = 0; }
      for (i = x0; i < x1; i++) {
        var q = (j * W + i) * 4, to = i + sh; if (!a[q + 3] || to < 0 || to >= W) continue;
        var r = (j * W + to) * 4; out[r] = a[q]; out[r + 1] = a[q + 1]; out[r + 2] = a[q + 2]; out[r + 3] = a[q + 3];
      }
    }
    img.data.set(out); c.putImageData(img, X, Y);
  };
  // lava (the lava lamp; Finish-art Job 2, Dec 8): as in the code, the blobs rise and fall slowly, one up while the other
  // comes down (a 24-beat cycle). Here the painted lava in box [x, y, w, h] (picture pixels, from at) rolls up in its left half
  // and down in its right half by sin(t / 24 turn) * amp rows, wrapping inside the box; the glass's shine (pixels lighter than
  // keep) stays put. Lit, a soft glow sits at c, as the code's lamp light
  FX.lava = function (c, x, y, t, p, d, flip, f) {
    var B = f.box; if (!B || !c.getTransform || !c.getImageData) return;
    if (isLit(p, d) && f.c) fxGlow(c, x + (flip ? -f.c[0] - .5 : f.c[0] + .5), y + f.c[1] + .5, f.r || 7, f.a || .35);
    var s = Math.round(Math.sin(((t || 0) % 24) / 24 * 6.283) * (f.amp || 2)); if (!s) return;
    var T = c.getTransform(), sx = Math.abs(T.a) || 1, sy = Math.abs(T.d) || 1, left = x + (flip ? -B[0] - B[2] : B[0]);
    var X = Math.round(T.e + left * sx), Y = Math.round(T.f + (y + B[1]) * sy), W = Math.round(B[2] * sx), H = Math.round(B[3] * sy);
    if (X < 0 || Y < 0 || X + W > c.canvas.width || Y + H > c.canvas.height || W <= 0 || H <= 0) return;
    var img = c.getImageData(X, Y, W, H), a = img.data, keep = f.keep || 225, half = Math.round(B[2] / 2) * sx;
    for (var i = 0; i < W; i++) {
      var dir = (i < half) !== !!flip ? -1 : 1, rows = [], px = [];
      for (var j = 0; j < H; j += sy) { var o = (j * W + i) * 4; if (a[o + 3] && (a[o] + a[o + 1] + a[o + 2]) / 3 < keep) { rows.push(j); px.push([a[o], a[o + 1], a[o + 2], a[o + 3]]); } }
      var n = rows.length; if (n < 2) continue;
      for (var k = 0; k < n; k++) { var from = px[((k - dir * s) % n + n) % n]; for (var q = 0; q < sy; q++) { var o2 = ((rows[k] + q) * W + i) * 4; a[o2] = from[0]; a[o2 + 1] = from[1]; a[o2 + 2] = from[2]; a[o2 + 3] = from[3]; } }
    }
    c.putImageData(img, X, Y);
  };
  // steam (the stove, the mugs, the tea cart): the code's wisps rising from each spot, a new step each beat (two wisps, or
  // one with one: true, as on the mugs). withProps: only while the Props switch is on (the steam comes off a prop)
  FX.steam = function (c, x, y, t, p, d, flip, f) {
    if (f.withProps && p && p.props === false) return;
    var k = t % 4;
    (f.spots || [[0, 0]]).forEach(function (S) {
      var px = x + (flip ? -S[0] - 1 : S[0]), py = y + S[1], dir = flip ? -1 : 1;
      c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(px - (f.one ? 0 : dir), py - 3 - k, 1, 2);
      if (!f.one) { c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(px + dir, py - 6 - ((k + 2) % 4), 1, 2); }
    });
  };
  // tick (the wall clock): the code's two hands from the face's center (at), at the real time, so the picture keeps showing
  // the time (the sprite is redrawn each minute, by the real clock as the code is). hands: [hour, minute] lengths in pixels. Never mirrored: the time reads true
  // cover: picture pixels [dx, dy] from at painted over in the face's own color first, read off the drawn face at sample (the
  // kitchen clock's picture came with hands painted at ten past ten, so it showed two times; Finish-art Job 2, Dec 8)
  FX.tick = function (c, x, y, t, p, d, flip, f) {
    var now = new Date(), L = f.hands || [1.5, 2.5], cx = flip ? x - 1 : x, col = f.color || '#3b2430';
    if (f.cover && f.sample) { var S = f.sample, fc = fxPixel(c, x + (flip ? -S[0] - 1 : S[0]), y + S[1]); if (fc) { c.fillStyle = fc; f.cover.forEach(function (P) { c.fillRect(x + (flip ? -P[0] - 1 : P[0]), y + P[1], 1, 1); }); } }
    var hr = (now.getHours() % 12 + now.getMinutes() / 60) / 12 * 6.283, mn = now.getMinutes() / 60 * 6.283;
    c.fillStyle = col; c.fillRect(cx, y, 1, 1);
    [[hr, L[0]], [mn, L[1]]].forEach(function (h) { for (var i = 1; i <= Math.floor(h[1] + .01); i++) c.fillRect(cx + Math.round(Math.sin(h[0]) * i), y - Math.round(Math.cos(h[0]) * i), 1, 1); });
  };
  // can this piece draw from pictures? Every view, every state, an empty picture (props are their own pictures) and an
  // effect for each moving part, or it stays code in every turn
  // does the code drawing dress this piece? Drawn once in code with props on and off (turn 0) and compared; kept per id
  var PROPS = {};
  function codeHasProps(d) {
    if (PROPS[d.id] !== undefined) return PROPS[d.id];
    var was = A.code; A.code = true; PROPS[d.id] = false;
    try {
      var a = SS.pieceSprite({ uid: 'props?' + d.id, id: d.id, sw: 0 }, null, 0, { rot: 0 }).cv, b = SS.pieceSprite({ uid: 'props!' + d.id, id: d.id, sw: 0, props: false }, null, 0, { rot: 0 }).cv;
      var x = a.getContext('2d').getImageData(0, 0, a.width, a.height).data, y = b.getContext('2d').getImageData(0, 0, b.width, b.height).data;
      if (x.length !== y.length) PROPS[d.id] = true; else for (var i = 0; i < x.length; i += 4) if (x[i + 3] !== y[i + 3] || x[i] !== y[i]) { PROPS[d.id] = true; break; }
    } catch (err) { PROPS[d.id] = false; }
    A.code = was;
    return PROPS[d.id];
  }
  SS.artPieceReady = function (d) {
    if (!d) return false;   // a picture delivered for a piece the catalog doesn't have yet
    var e = A.entry(d.id); if (!e || (e.kind !== 'piece' && e.kind !== 'plant')) return false;
    var views = turnViews(e), states = statesOf(e);
    var SM = stageMap(e);
    if (SM) { if (!Object.keys(SM).every(function (n) { return A.has(SM[n], 'one'); })) return false; }
    // a piece drawn only in stages (stages: n) has no plain picture: its first stage stands for it
    else if (!A.complete(d.id, e.stages ? views.map(function (v) { return v + '.stage0'; }) : views)) return false;
    if (canLight(d) && !e.litFx && !A.complete(d.id, views.map(function (v) { return v + '.lit'; }))) return false;
    if (changes(d) && !SM) {
      if (!stateRule(d) || !states) return false;
      for (var i = 0; i < states.length; i++) if (!A.complete(d.id, views.map(function (v) { return v + '.' + states[i]; }))) return false;
    }
    if ((d.anim || d.moves) && !e.fx && !(overOf(d) && overOf(d).moves)) return false;
    var fxOk = true; Object.keys(e.fx || {}).forEach(function (v) { (e.fx[v] || []).forEach(function (f) { if (!FX[f.kind]) fxOk = false; }); });
    if (!fxOk) return false;
    // the code dresses it (M.props(): mugs, pillows, books): the picture is empty, so its props must come as their own pictures,
    // or the props would vanish
    // (an effect that draws the code's own props, like the record player's note, says so with props: true, and stands for them)
    var fxProps = false; Object.keys(e.fx || {}).forEach(function (v) { (e.fx[v] || []).forEach(function (f) { if (f.props) fxProps = true; }); });
    if (!(e.props && e.props.length) && !fxProps && codeHasProps(d)) return false;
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
  // the parts she can paint: a part the picture doesn't have (the star reading table's wood, hidden under its long cloth) is
  // left out while the picture draws, as a part a view doesn't show (Finish-art Job 2, Dec 8)
  SS.artPaintParts = function (d) {
    if (!SS.artPieceReady(d)) return d.parts;
    var e = A.entry(d.id), names = {}; Object.keys(e.parts || {}).forEach(function (k) { names[e.parts[k]] = 1; });
    var out = d.parts.filter(function (pt) { return names[pt[0]]; });
    return out.length ? out : d.parts;
  };
  // a front picture drawn facing the other way from every other seat's, so it's mirrored (Designer mailbox, Dec 22)
  var FRONT_MIRRORED = { 'desk-chair': 1 };
  SS.artPieceView = function (d, p, rot) {
    var e = A.entry(d.id), tv = SS.artTurn(e, rot), view = tv.view, st = '', SM = stageMap(e);
    if (FRONT_MIRRORED[d.id] && view === 'front') tv = { view: view, flip: !tv.flip };
    if (SM && d.plant) { var sid = SM[SS.plantStage ? SS.plantStage(p) : 0] || d.id; return { view: 'one', base: 'one', flip: tv.flip, e: A.entry(sid) || e, id: sid }; }
    if (canLight(d) && p && p.lit && !e.litFx) st = '.lit';
    else if (changes(d)) { var rule = stateRule(d), sn = rule ? rule(p, d) : ''; st = sn ? '.' + sn : ''; }
    if (p && p.messy && A.has(d.id, view + '.messy')) st = '.messy';   // an unmade bed (together.js)
    return { view: view + st, base: view, flip: tv.flip, e: e };
  };
  // a plant's stage pictures are anchored at the foot of their soil, so they go down to the middle of the tile (every other small
  // piece's anchor is the tile's back corner); without it they floated above their bed or pot (Dec 22)
  function plantDown(d) { return d.plant && stageMap(A.entry(d.id)) ? 7 : 0; }
  // the box the picture covers at the origin, so the piece's canvas is big enough (a picture may be a little bigger than the
  // code drawing: the check fails one more than 10% bigger)
  SS.artPieceBox = function (d, p, rot, zl) { var v = SS.artPieceView(d, p, rot); return A.box(v.id || d.id, v.view, 0, -(zl || 0) + plantDown(d), v.flip); };
  // a piece's picture taken apart, for drawing something between its own parts (someone in bed under its quilt, bednight.js):
  // { cv: as painted, parts: its part map, names: the part each map color is, props: [{ cv, x, y }] in the picture's pixels,
  // an: its anchor, base: the view, flip, patterned: is its quilt patterned, key }. As drawn, before any turning over
  SS.artPieceLayers = function (d, p, rot) {
    var v = SS.artPieceView(d, p, rot), e = v.e, id = v.id || d.id, pp = piecePatterns(d, p, e) || {}, cols = pieceColors(d, p, e), o = { flip: v.flip, colors: cols, patterns: pp.patterns, patternKey: pp.patternKey, snap: snapOf(e), outline: SS.OUTLINE_ON && e.kind === 'piece' }, props = [];
    if (!p || p.props !== false) (e.props || []).forEach(function (q) {
      var at = q.at && (q.at[v.base] || q.at.front), pe = A.entry(q.id) || {}, pv = A.has(q.id, 'one') ? 'one' : SS.artTurn(pe, rot).view; if (!at || !A.has(q.id, pv)) return;
      var an = A.anchor(q.id, pv); props.push({ cv: A.paint(q.id, pv, pieceColors(d, p, pe)), x: at[0] - an[0], y: at[1] - an[1] });
    });
    var names = {}; Object.keys(e.parts || {}).forEach(function (k) { names[k.toLowerCase()] = e.parts[k]; });
    return { cv: A.paint(id, v.view, cols, o), parts: A.imgOf(id + '.' + v.view + '.parts'), names: names, props: props, an: A.anchor(id, v.view), base: v.base, flip: v.flip, patterned: !!(pp.patterns && pp.patterns.quilt),
      key: [id, v.view, v.flip, JSON.stringify(cols), JSON.stringify(pp.patternKey || 0), props.length, o.outline].join('|') };
  };
  // draws the piece at the origin (its tile 0, 0 at height zl): picture, props, effects. Returns false to use code
  SS.artPiece = function (c, d, p, rot, zl, t, spotFree) {
    if (!SS.artPieceReady(d)) return false;
    // a growing plant from its stage pictures: only once planted and well (the seed packet card, a thirsty droop and a plant
    // resting under snow have no pictures, so they stay code)
    if (d.plant && stageMap(A.entry(d.id)) && (!p || p.g === undefined || (p.w !== undefined && p.w <= 0) || (SS.G && SS.G.W && SS.plantResting && SS.plantResting(SS.G.W, p)))) return false;
    var v = SS.artPieceView(d, p, rot), e = v.e, pp = piecePatterns(d, p, e) || {}, pid = v.id || d.id;
    if (!A.has(pid, v.view)) return false;
    var oy = -(zl || 0) + plantDown(d);
    // the selective outline (Designer mailbox Dec 13): the lit side's black edge softened to the piece's own dark tone, done
    // once in the paint cache (engine/art.js), so the smoothed zoom copy takes it too; ?outline=off shows the old full outline
    A.draw(c, pid, v.view, 0, oy, { flip: v.flip, colors: pieceColors(d, p, e), patterns: pp.patterns, patternKey: pp.patternKey, snap: snapOf(e), outline: SS.OUTLINE_ON && (e.kind === 'piece' || e.kind === 'plant') });
    // props: their own pictures at the piece's prop points, only with the Props switch on (and not where something stacks)
    var placed = {};
    if (!p || p.props !== false) (e.props || []).forEach(function (q) {
      if (q.spot !== undefined && spotFree && !spotFree(q.spot)) return;
      if (PROP_HIDE[q.id] && PROP_HIDE[q.id](p)) return;
      var at = q.at && (q.at[v.base] || q.at.front); if (!at) return;
      var an = A.anchor(pid, v.view), dx = at[0] - an[0], dy = at[1] - an[1], pe = A.entry(q.id) || {};
      // a prop drawn once (one) mirrors with the piece; a prop with its own turning views takes its own turn's mirror, which
      // is the piece's (it was v.flip !== pv.flip, so a turning prop drew unmirrored at the mirrored point: the shelf's books
      // floated off its right side at turn 3, mailbox Dec 13)
      var pv = A.has(q.id, 'one') ? { view: 'one', flip: v.flip } : SS.artTurn(pe, rot);
      A.draw(c, q.id, pv.view, v.flip ? -dx : dx, oy + dy, { flip: pv.flip, colors: pieceColors(d, p, pe) });
      placed[q.id] = { x: v.flip ? -dx : dx, y: oy + dy, flip: pv.flip, base: v.base };
    });
    // moving parts: code effects at the fx points
    ((e.fx && (e.fx[v.base] || e.fx.front)) || []).forEach(function (f) {
      var an = A.anchor(pid, v.view), dx = f.at[0] - an[0], dy = f.at[1] - an[1];
      FX[f.kind](c, v.flip ? -dx : dx, oy + dy, t, p, d, v.flip, f);
    });
    var ov = overOf(d); if (ov && SS.Model) ov.fn(SS.Model(c, d, p, { x: 0, y: 0, z: zl || 0, rot: rot }, t), p, t || 0, d, c, placed);
    return true;
  };

  // ---------- papers, floors and yard ground (spec 012, part D, Building) ----------
  // a paper's or floor's colors by part name: base (the chosen color), light, dark, low (the wainscot), and a second color
  // preset: a named paper's own colors (SS.PAPERS: base, stripe, low, dot), used part by part when she hasn't picked a color.
  // floor: a floor's part, which takes the floor color she picked (none: drawn as delivered, like the code floors)
  function surfaceColors(e, col, second, preset) {
    var out = {}, sh = SS.shadeHex || function (h) { return h; };
    Object.keys(e.parts || {}).forEach(function (k) {
      var part = e.parts[k]; if (part === 'fixed') return;
      if (!col) { if (preset && preset[part]) out[part] = preset[part]; return; }
      if (part === 'base' || part === 'paint' || part === 'main' || part === 'floor') out[part] = col;
      else if (part === 'light' || part === 'stripe' || part === 'dot') out[part] = sh(col, part === 'dot' ? .3 : .25);
      else if (part === 'dark' || part === 'low') out[part] = sh(col, -.2);
      else if (part === 'second' && second) out[part] = second;
    });
    return out;
  }
  SS.artPaper = function (kind) { return A.has(kind, 'one') && (A.entry(kind).kind === 'texture'); };
  // a strip as long and tall as asked, the paper repeated along it and lined up with the floor
  SS.artPaperTexture = function (kind, col, w, h) { var e = A.entry(kind), pre = SS.PAPERS && SS.PAPERS[kind]; return A.tile(kind, 'one', w, h, surfaceColors(e, col, null, pre && !pre.texture ? pre : null)); };
  SS.artFloor = function (kind) { return A.has(kind, 'one') && A.entry(kind).kind === 'texture'; };
  // lays a floor or ground texture on one 22 x 11 tile. With texelsPerTile (the art threads' floors: 16), the picture is a
  // seamless repeat and each tile shows its own 16 x 16 window of it, offset by the tile's place (at: [x, y]), so the grain
  // runs on across tiles; without it, the whole picture is squeezed onto the tile
  var PAT = {};
  SS.artTile = function (c, kind, col, a, b, d, alpha, at) {
    var e = A.entry(kind), img = A.paint(kind, 'one', surfaceColors(e, col)); if (!img) return false;
    var n = e.texelsPerTile || 0, hi = SS.smoothHi();
    if (hi) { img = hi(img); n *= SS.smoothScale(); }   // at 2x and 3x zoom: the smoothed tile, twice the texels (spec 015 part E4)
    c.save(); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(b[0] + d[0] - a[0], b[1] + d[1] - a[1]); c.lineTo(d[0], d[1]); c.closePath();
    c.imageSmoothingEnabled = false; if (alpha !== undefined) c.globalAlpha = alpha;
    if (n && at) {
      var pk = kind + '|' + (col || '') + (hi ? '|hi' : ''), pat = PAT[pk] && PAT[pk].img === img ? PAT[pk].pat : null;
      if (!pat) { pat = c.createPattern(img, 'repeat'); PAT[pk] = { img: img, pat: pat }; }
      var ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n, vx = (d[0] - a[0]) / n, vy = (d[1] - a[1]) / n, ox = at[0] * n, oy = at[1] * n;
      pat.setTransform(new DOMMatrix([ux, uy, vx, vy, a[0] - ux * ox - vx * oy, a[1] - uy * ox - vy * oy]));
      c.fillStyle = pat; c.fill();
    } else {
      c.clip();
      c.transform((b[0] - a[0]) / img.width, (b[1] - a[1]) / img.width, (d[0] - a[0]) / img.height, (d[1] - a[1]) / img.height, a[0], a[1]);
      c.drawImage(img, 0, 0);
    }
    c.restore();
    return true;
  };

  // ---------- doors, windows, stairs ----------
  // one picture each, drawn upright as delivered and laid on the wall's face at its anchor, stepping down the wall's slope;
  // on walls that run the other way it runs the other way (engine/art.js drawOnFace)
  // at: where on the face the anchor goes, [along the tile, height] (the door leaf's edge, a window's sill); colors by part name
  SS.artOnWall = function (c, id, axis, fa, colors, at) {
    if (!A.has(id, 'front')) return false;
    var u = at ? at[0] : 0, h = at ? at[1] : 0, o = fa(u, h), o1 = fa(u + 1, h);
    A.drawOnFace(c, id, 'front', o[0], o[1], [o1[0] - o[0], o1[1] - o[1]], { colors: colors || {}, hi: SS.smoothHi() }); return true;
  };
  SS.artDoor = function (c, s, fa, col) { var D = s.door || {}, id = 'door-' + (D.style || 'wood'); return SS.artOnWall(c, id, s.axis, fa, { col: col }, [.18, 0]); };
  SS.artWindowId = function (s) { return 'window-' + ((s.win && s.win.style) || 'sash'); };
  SS.artStairs = function (s) { var id = 'stairs-' + (s.kind || 'straight'), e = A.entry(id); return e && A.complete(id, turnViews(e)) ? id : null; };

  // ---------- people (spec 012, part D, People) ----------
  // A person draws in pictures only when their body, head and every layer they are wearing right now have pictures at that
  // size and view; otherwise their whole figure draws in code. Layers, back to front: hair behind, body, shoes, bottoms, top or
  // dress, coat, head, (code face), hair, beard, hat, extras, (code prints, tattoos, the phone glow).
  // the scarf sits at the neck and the tote's strap over the coat, both under hair that falls in front (Dec 9 sweep C 5)
  var ORDER = ['hairBack', 'body', 'under', 'shoes', 'bottom', 'top', 'dress', 'coat', 'head', 'face', 'scarf', 'bag', 'hair', 'beard', 'hat', 'glasses', 'ears', 'clip'];
  // a layer's place in the stack: overalls go over the top, so the bib and straps show over a tee or a sweater (Dec 9 sweep
  // C 4); a coat still goes over them
  function rank(ly) { var i = ORDER.indexOf(ly.slot); if (ly.slot === 'bottom') { var d = SS.clothById && SS.clothById(ly.id); if (d && d.kind === 'overalls') return ORDER.indexOf('top') + .5; } return i; }
  function byRank(a, b) { return rank(a) - rank(b); }
  function layersOf(who, o, L, noHat) {
    var out = [{ slot: 'body', id: 'body-' + who }, { slot: 'head', id: 'head-' + who }];
    if (o && o.hair && o.hair !== 'bald') out.push({ slot: 'hair', id: o.hair });
    if (L && L.beard) out.push({ slot: 'beard', id: 'beard-' + who });
    // glasses, sunglasses, hoops and the claw clip are code extras over the stack (step 12), never picture layers
    SS.WEAR_SLOTS.forEach(function (k) { if (noHat && k === 'hat') return; if (SS.CODE_EXTRAS.indexOf(k) >= 0) return; if (o && o[k] && o[k].id) out.push({ slot: k, id: o[k].id, w: o[k] }); });
    // the plain grey underlayer, its own layer, only where the game draws it today: nothing on top, nothing on the bottom
    if (o && !o.dress && !o.top && who !== 'keegan') out.push({ slot: 'under', id: 'under-top' });   // Keegan with no top is bare-chested (Dec 9 sweep C 7)
    if (o && !o.dress && !o.bottom) out.push({ slot: 'under', id: 'under-bottom' });
    return out;
  }
  // a layer's picture key: clothes (and anything drawn to fit one body) carry the body they were drawn for
  function layerView(id, who, v) { var e = A.entry(id); return e && e.bodies && e.bodies.length ? who + '.' + v : v; }
  var GINGER_CODE = '#d9904f', GINGER_ART = { hair: '#a3441f', hi: '#d96a32' };
  function personColors(slot, o, L, H) {
    // bare skin all over; Keegan's tattoos are fixed pixels in his body, and his chest and arm hair (the body's hair part) and a
    // bearded head's beard take his hair shade
    if (slot === 'body' || slot === 'head') return { skin: L && L.skin ? L.skin[1] : undefined, hair: H && H[1], beard: H && H[1] };
    if (slot === 'under') return {};
    if (slot === 'hair' || slot === 'beard') {
      // Sarah's ginger: the code ramp's middle (#d9904f) is light for a whole picture and tints PixelLab hair blonde, so pictures
      // use the copper PixelLab drew her hair in (average of her drawn styles, hair and highlight parts)
      if (H[1] === GINGER_CODE) return { hair: GINGER_ART.hair, hi: (L && L.hi) || GINGER_ART.hi };
      return { hair: H[1], hi: (L && L.hi) || H[0] };
    }
    var w = o[slot], out = {}; if (!w) return out;
    (SS.partsOf(SS.clothById ? SS.clothById(w.id) : null) || []).forEach(function (part) { var r = SS.partRamp(o, slot, part); if (r) out[part] = r[1]; });
    var one = soleArtPart(w.id, SS.clothById ? SS.clothById(w.id) : null); if (one && out[one[1]]) out[one[0]] = out[one[1]];
    return out;
  }
  // a clothing picture drawn as one paintable part under its own name (knit, shell, cap, shirt, denim...; Job 5's list) takes
  // the piece's main part (style.js: the first of its parts) for its color and pattern. Returns [art name, game part] or null
  function soleArtPart(id, d) {
    var e = A.entry(id), main = d && (SS.partsOf(d) || [])[0]; if (!e || !main) return null;
    var names = Object.keys(e.parts || {}).map(function (k) { return e.parts[k]; }).filter(function (n) { return n !== 'fixed'; });
    if (names.length !== 1 || (SS.partsOf(d) || []).indexOf(names[0]) >= 0) return null;
    return [names[0], main];
  }
  SS.artSolePart = soleArtPart;
  // the clothing parts she can paint (Keegan, Dec 9): most clothing pictures have one paintable area where the code has several
  // (sleeves, collar, hood, brim, straps, hem, buttons, sole...). While she is in pictures, the paint tray offers only the
  // parts her piece's picture has in some Style view, the same rule as furniture (SS.artPaintParts), so she stays in her
  // picture. Paint saved on a part the picture lacks is kept, and shows again in code art (?art=code). In code, every part.
  SS.artClothParts = function (G, who, d) {
    var parts = SS.partsOf(d); if (!d || !A.any() || !SS.artPersonOverlay || !A.entry(d.id)) return parts;
    var o = SS.outfitOf ? SS.outfitOf(G, who) : null; if (!o) return parts;
    var layers = layersOf(who, o, SS.lookOf ? SS.lookOf(G, who) : null);
    for (var i = 0; i < layers.length; i++) if (!A.has(layers[i].id, layerView(layers[i].id, who, 'style.front'))) return parts;   // she draws in code
    var has = {};
    ['front', 'side', 'back'].forEach(function (v) { var P = A.parts(d.id, layerView(d.id, who, 'style.' + v)) || {}; Object.keys(P).forEach(function (k) { if (P[k]) has[k] = 1; }); });
    var one = soleArtPart(d.id, d); if (one) has[one[1]] = 1;
    return parts.filter(function (pt, i) { return i === 0 || has[pt]; });
  };
  function personPatterns(slot, o) {
    var w = o[slot]; if (!w || !w.pats) return null; var out = null, keys = {};
    Object.keys(w.pats).forEach(function (part) {
      var pt = w.pats[part]; if (!pt || !pt.p || pt.p === 'plain' || !SS.takesPattern(part)) return;
      out = out || {}; keys[part] = pt.p + pt.b;
      out[part] = function (wd, ht, hex) { var cv = document.createElement('canvas'); cv.width = wd; cv.height = ht; var c = cv.getContext('2d'); for (var y = 0; y < ht; y++) for (var x = 0; x < wd; x++) { c.fillStyle = SS.patAt(pt.p, x, y, 2) ? pt.b : hex; c.fillRect(x, y, 1, 1); } return cv; };
    });
    var one = out && soleArtPart(w.id, SS.clothById ? SS.clothById(w.id) : null); if (one && out[one[1]]) { out[one[0]] = out[one[1]]; keys[one[0]] = keys[one[1]]; }
    return out ? { patterns: out, patternKey: keys } : null;
  }
  // size 'style' or 'map'; view front, back, side, plus a pose (.walk1, .walk2) for the map. Returns the stacked picture as
  // { cv, ax, ay } (the anchor is the foot point) or null for code
  var STACK = {}, LAST = {}, BLANK = {};
  // while a look's pictures decode: the last picture figure of this person at this size and view, else an empty one the size
  // of the picture figure (its anchor from the art list, so it lands where the picture will); waiting: true marks it, so a
  // photo can wait for the real one. Map size has no empty one (null: the map's own rules, Dec 8 sweep C 48)
  SS.artWaitFig = function (who, size, view) {
    var l = LAST[who + '|' + size + '.' + view]; if (l) return { cv: l.cv, ax: l.ax, ay: l.ay, waiting: true };
    if (size !== 'style') return null;
    var an = A.anchor('body-' + who, 'style.' + view), k = who + view, b = BLANK[k];
    if (!b) { b = document.createElement('canvas'); b.width = SS.ART_FIG_SIZE[0]; b.height = SS.ART_FIG_SIZE[1]; BLANK[k] = b; }
    return { cv: b, ax: an[0], ay: an[1], waiting: true };
  };
  SS.artPersonStack = function (who, o, L, H, size, view, noHat) {
    if (!A.any() || !o) return null;
    // the code face (eyes, brows, freckles, makeup, blinks), tee prints, tattoos and the phone glow go over the layers at the
    // face and print points; until that overlay is built with the first people batch, people stay code (nothing lost)
    if (!SS.artPersonOverlay) return null;
    var layers = layersOf(who, o, L, noHat), v = size + '.' + view, k = who + '|' + v + '|' + JSON.stringify(o) + '|' + JSON.stringify(L) + '|' + H.join() + '|' + A.version;
    if (STACK[k] !== undefined) return STACK[k];
    // every layer, for this body: a layer with no picture is code (spec 012 part G); one still decoding keeps the last picture
    // figure drawn for this person at this size and view on screen, or an empty one, never a moment of code (Dec 9 sweep A)
    var wait = false;
    for (var i = 0; i < layers.length; i++) { var s = A.state(layers[i].id, layerView(layers[i].id, who, v)); if (s < 0) return (STACK[k] = null); if (!s) wait = true; }
    var hbw = layerView(o.hair || '', who, v + '.behind'); if (view === 'front' && A.entry(o.hair || '') && A.state(o.hair, hbw) === 0) wait = true;
    if (wait) return SS.artWaitFig(who, size, view);
    var an = A.anchor('body-' + who, v), bs = A.size('body-' + who, v), cv = document.createElement('canvas'); cv.width = bs[0]; cv.height = bs[1];
    var c = cv.getContext('2d');
    var hb = layerView(o.hair || '', who, v + '.behind');
    var brim = noHat ? null : brimRow(o, who, v, an[0], an[1]);
    if (view === 'front' && A.has(o.hair || '', hb)) drawHairUnder(c, o.hair, hb, an[0], an[1], { colors: personColors('hair', o, L, H) }, brim);
    var hood = null, botL = layers.filter(function (ly) { return ly.slot === 'bottom'; })[0];
    var bot = botL && { id: botL.id, v: layerView(botL.id, who, v), opts: { colors: personColors('bottom', o, L, H) } };
    layers.sort(byRank).forEach(function (ly) {
      if (ly.slot === 'hair' && hatHides(o, v)) return;
      var pp = personPatterns(ly.slot, o) || {};
      var off = ly.slot === 'hair' ? hairOffset(ly.id, who, size, view) : [0, 0];
      var lo = { colors: personColors(ly.slot, o, L, H), patterns: pp.patterns, patternKey: pp.patternKey };
      if (ly.slot === 'hair') drawHairUnder(c, ly.id, layerView(ly.id, who, v), an[0] + off[0], an[1] + off[1], lo, brim);
      else if (ly.slot === 'top') { hood = { id: ly.id, v: layerView(ly.id, who, v), x: an[0], y: an[1], opts: lo }; drawTopTrimmed(c, ly.id, hood.v, an[0], an[1], lo, coatTrim(o, who, v, an[0], an[1])); }
      else if (ly.slot === 'hat') drawHat(c, ly, layerView(ly.id, who, v), an[0], an[1], lo, hatSquash(ly.id, who, size, view));
      else if (ly.slot === 'shoes' && bot) drawShoesUnder(c, ly.id, layerView(ly.id, who, v), an[0], an[1], lo, bot, view);
      else A.draw(c, ly.id, layerView(ly.id, who, v), an[0] + off[0], an[1] + off[1], lo);
      if (ly.slot === 'coat') drawHoodOver(c, hood);
    });
    SS.artPersonOverlay(c, who, o, L, H, size, view, an);
    if (Object.keys(STACK).length > 120) STACK = {};
    return (LAST[who + '|' + v] = STACK[k] = { cv: cv, ax: an[0], ay: an[1] });
  };
  // shoes under trousers (Keegan's bug, Dec 11: the rain boots' shafts poked out beside his jeans): the shoe picture is cut
  // off above where the trouser leg ends: under a leg each column keeps its own hem (a slanted cuff opens no hole), and beside
  // the legs and between them the nearest leg column's hem. Sides are the two sides of the anchor (one side from the side
  // view). Shorts and skirts end above the shoes, so nothing is cut there
  function drawShoesUnder(c, id, view, x, y, opts, bot, face) {
    var W = c.canvas.width, Hh = c.canvas.height, sc = document.createElement('canvas'); sc.width = W; sc.height = Hh;
    var bc = document.createElement('canvas'); bc.width = W; bc.height = Hh;
    A.draw(sc.getContext('2d'), id, view, x, y, opts); A.draw(bc.getContext('2d'), bot.id, bot.v, x, y, bot.opts);
    var bd = bc.getContext('2d').getImageData(0, 0, W, Hh).data, hemCol = [], half = [-1, -1], side = String(face) === 'side';
    for (var cx = 0; cx < W; cx++) {
      // the bottom of the column's lowest run at least 8 px tall (a 1 px gap allowed): small bits lower down (the feet the
      // jeans picture has drawn under its hem from the front) aren't the hem, and see-through rows inside a leg don't end it
      var h = -1, r0 = -1, r1 = -1, gap = 0;
      for (var cy = 0; cy <= Hh; cy++) {
        if (cy < Hh && bd[(cy * W + cx) * 4 + 3] > 128) { if (r0 < 0) r0 = cy; r1 = cy; gap = 0; }
        else if (r0 >= 0 && (++gap > 1 || cy === Hh)) { if (r1 - r0 >= 7) h = r1; r0 = r1 = -1; gap = 0; }
      }
      hemCol[cx] = h; var k = side || cx < x ? 0 : 1; if (h > half[k]) half[k] = h;
    }
    var sctx = sc.getContext('2d'), im = sctx.getImageData(0, 0, W, Hh), d = im.data;
    // leg columns: the bottoms reach down near that leg's lowest row; beside the legs and in the gap between them (nothing,
    // or only the seat above), the shoe is cut at the nearest leg columns' hem on that side
    var leg = function (cx) { var hh = half[side || cx < x ? 0 : 1]; return hh >= 0 && hemCol[cx] >= hh - (side ? 15 : 6); };   // from the side the far leg ends a few rows higher
    for (cx = 0; cx < W; cx++) {
      var lim = -1, ka = side || cx < x ? 0 : 1, same = function (q) { return side || (q < x ? 0 : 1) === ka; };
      if (leg(cx)) lim = hemCol[cx];
      else {   // the nearest leg column on each hand, and the higher of their hems (cut less, so no bare heel shows)
        var la = -1, lb = -1;
        for (var a = cx - 1; a >= 0; a--) if (same(a) && leg(a)) { la = hemCol[a]; break; }
        for (var b2 = cx + 1; b2 < W; b2++) if (same(b2) && leg(b2)) { lb = hemCol[b2]; break; }
        lim = la >= 0 && lb >= 0 ? Math.min(la, lb) : Math.max(la, lb);
      }
      for (cy = 0; cy < lim; cy++) d[(cy * W + cx) * 4 + 3] = 0;
    }
    sctx.putImageData(im, 0, 0); c.drawImage(sc, 0, 0);
  }
  // photo hair drawn on the other body's head (drawnOn: man or woman, #444) moves onto this one: the man's head sits higher
  // than Sarah's by these, at Style size (Keegan, Dec 6); the map figure is about a quarter the size, so a quarter of it, rounded
  var MAN_TO_WOMAN = { style: { front: [2, 16], side: [0, 17], back: [0, 9] }, map: { front: [0, 4], side: [0, 4], back: [0, 2] } };
  function hairOffset(id, who, size, view, gender) {
    var e = A.entry(id), on = e && e.drawnOn, body = gender || (who === 'sarah' ? 'woman' : 'man');
    // a made or real person (gender given): hair with no drawnOn was drawn on Sarah, apart from Keegan's buzz (Job 7)
    // kid hair (kid-bowl, kid-bob) was drawn on the kid heads, which stand where a kid's head is: no move (Dec 8 groups, Job 2)
    if (!on && gender && e) { if (/^kid-/.test(id)) return [0, 0]; on = id === 'buzz' || id === 'high-tight' ? 'man' : 'woman'; }
    if (!on || on === body) return [0, 0];
    var o = (MAN_TO_WOMAN[size] || {})[String(view).split('.')[0]] || [0, 0];
    return on === 'man' ? o : [-o[0], -o[1]];
  }
  // the code face, prints and blink over the picture layers (spec 012, part D, People). Style size: today's face strokes
  // (SS.codeFace) moved from the code head onto the picture head, measured: the code face's middle at x 25, its head top at
  // y 11; the print letters move with the face. Map size: the code's own few face pixels (sprites.js: two eyes, a mouth,
  // Sarah's blush and hoops), placed on the head picture's own box, so walk frames carry them. Tattoos are the Creator's
  // (made people, who stay code) and Keegan's own are painted into his body picture; the phone pose stays code (artMapPerson)
  var FACE_AT = { sarah: { front: [19, 19], side: [16, 19] }, keegan: { front: [20, 3], side: [15, 2] } }, BOX = {};
  // the code glasses moved onto the picture heads' eyes at Style size, measured on the figures (Keegan's bug, Dec 11: on his
  // face they sat 4 px right and 2 low, on his cheeks; Sarah's sat 3 px high, over her brows)
  var GLASSES_AT = { sarah: { front: [0, 3], side: [0, 3] }, keegan: { front: [-4, -2], side: [-1, 0] } };
  function without(o, k) { var r = {}; for (var j in o) if (j !== k) r[j] = o[j]; return r; }
  function headBox(who, v) {
    var k = who + v + A.version; if (BOX[k]) return BOX[k];
    if (!A.has('head-' + who, v)) return null;   // still decoding (first-20-minutes Job 1)
    var id = 'head-' + who, sz = A.size(id, v), an = A.anchor(id, v), cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    var c = cv.getContext('2d'); A.draw(c, id, v, an[0], an[1], {});
    var d = c.getImageData(0, 0, sz[0], sz[1]).data, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { var x = (i / 4) % sz[0], y = Math.floor(i / 4 / sz[0]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return (BOX[k] = [x0, y0, x1, y1]);
  }
  // ---------- Style picker cards from the piece's own picture (Job 8, option B; mock style-cards-picture-options-v1) ----------
  // SS.artPieceIcon(d, who, sw): the piece's front Style picture (<piece>.<body>.style.front) in its swatch sw, cropped to its
  // drawn pixels and shrunk to fit the 26 x 22 icon spot keeping its shape (nearest pixel; never grown), with dot: the
  // picture's own main color in that swatch (the middle-bright drawn pixels' average) for the card's color dots. null when
  // people are code or the piece has no picture for that body, so the code icon and ramp dots stay. Cached per piece,
  // body and swatch (repainted only after a recolor, which changes the key)
  var ICON = {}, ICON_N = 0;
  function iconBody(G, who, d) {
    if (d.young) return d.young === 'm' ? 'kid-b' : 'kid-g';
    if (who === 'sarah' || who === 'keegan') return who;
    var raw = SS.rawLookOf && G ? SS.rawLookOf(G, who) : null; return raw && raw.gender === 'man' ? 'keegan' : 'sarah';
  }
  var WAIT_ICON = null;
  SS.artPieceIcon = function (d, who, sw, G) {
    if (!d || !A.any() || A.state('body-sarah', 'style.front') < 0) return null;
    // a picture still decoding shows an empty icon spot for that moment, never the code icon first (Dec 9 sweep A 7)
    var body = iconBody(G, who, d), v = body + '.style.front', st = A.state(d.id, v);
    if (st < 0) { body = body === 'sarah' ? 'keegan' : body === 'keegan' ? 'sarah' : body; v = body + '.style.front'; st = A.state(d.id, v); if (st < 0) return null; }
    if (!st) { if (!WAIT_ICON) { var wc = document.createElement('canvas'); wc.width = wc.height = 1; WAIT_ICON = { cv: wc, dot: null, waiting: true }; } return WAIT_ICON; }
    var k = d.id + '|' + body + '|' + (sw || 0) + '|' + A.version; if (ICON[k] !== undefined) return ICON[k];
    if (++ICON_N > 400) { ICON = {}; ICON_N = 1; }
    var o = {}; o[d.slot] = { id: d.id, sw: sw || 0 };
    var sz = A.size(d.id, v), an = A.anchor(d.id, v), cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    var c = cv.getContext('2d'); A.draw(c, d.id, v, an[0], an[1], { colors: personColors(d.slot, o) }); brimFix(c, d.id, o[d.slot]);
    var px = c.getImageData(0, 0, sz[0], sz[1]).data, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (var i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 128) continue; var x = (i / 4) % sz[0], y = Math.floor(i / 4 / sz[0]);
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    if (x1 < 0) return (ICON[k] = null);
    // the dot: the main part's own pixels, found by painting it again in a far-off color
    var cols = personColors(d.slot, o), main = (SS.partsOf(d) || [])[0], one = soleArtPart(d.id, d), alt = {};
    for (var ck in cols) alt[ck] = cols[ck];
    [main, one && one[0]].forEach(function (nm) { if (nm) alt[nm] = farFrom(cols[nm]); });
    var c2 = scratch(sz[0], sz[1]); A.draw(c2, d.id, v, an[0], an[1], { colors: alt });
    var dot = diffAvg(px, c2.getImageData(0, 0, sz[0], sz[1]).data);
    var w = x1 - x0 + 1, h = y1 - y0 + 1, f = Math.min(1, 26 / w, 22 / h), dw = Math.max(1, Math.round(w * f)), dh = Math.max(1, Math.round(h * f));
    var out = document.createElement('canvas'); out.width = dw; out.height = dh; var oc = out.getContext('2d'); oc.imageSmoothingEnabled = false;
    oc.drawImage(cv, x0, y0, w, h, 0, 0, dw, dh);
    return (ICON[k] = { cv: out, dot: dot });
  };
  // the average color of the pixels that differ between two paintings of one picture (the part painted differently)
  function diffAvg(a, b) {
    var sr = 0, sg = 0, sb = 0, n = 0;
    for (var i = 0; i < a.length; i += 4) if (a[i + 3] >= 128 && (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2])) { sr += a[i]; sg += a[i + 1]; sb += a[i + 2]; n++; }
    if (!n) return null; var hx = function (v) { v = Math.round(v / n); return (v < 16 ? '0' : '') + v.toString(16); };
    return '#' + hx(sr) + hx(sg) + hx(sb);
  }
  function farFrom(col) { var c3 = hex2rgb(col || '#808080'); return c3[1] > 128 && c3[0] < 160 ? '#ff00ff' : '#00ff00'; }
  var SCR = null;
  function scratch(w, h) { SCR = SCR || document.createElement('canvas'); SCR.width = w; SCR.height = h; return SCR.getContext('2d'); }
  // a catalog card's color dot for a piece in picture art (Job 8): its main part's real color in swatch k, or null (code dots)
  var DOT = {}, DOT_N = 0;
  SS.artPieceDot = function (d, k) {
    if (!d || !d.parts || !d.parts.length || !SS.artPieceReady || !SS.artPieceReady(d)) return null;
    var key = d.id + '|' + k + '|' + A.version; if (DOT[key] !== undefined) return DOT[key];
    if (++DOT_N > 600) { DOT = {}; DOT_N = 1; }
    var main = d.parts[0][0], base = (d.swatches[k] || {})[main], paint = function (cols) {
      var c4 = scratch(200, 200); c4.save(); c4.translate(100, 160);
      var ok = false; try { ok = SS.artPiece(c4, d, { sw: k, props: false, colors: cols }, 0, 0, 0); } catch (e) { ok = false; } c4.restore();
      return ok ? c4.getImageData(0, 0, 200, 200).data : null;
    };
    var a = paint(null); if (!a) return (DOT[key] = null);
    var alt = {}; alt[main] = farFrom(base); var b = paint(alt);
    return (DOT[key] = b ? diffAvg(a, b) : null);
  };
  // a head-and-shoulders crop of a Style figure for the people lists (creator.js, style.js): code figures crop at the code
  // head (x 13, its top at y 11); a PixelLab figure crops the same way round its own head picture
  SS.figCrop = function (img, who, sy) {
    if (!img || img.width === SS.FIG_SIZE[0]) return [13, sy];
    var hid = A.has('head-' + who, 'style.front') ? 'head-' + who : null;
    if (!hid && SS.G && SS.rawLookOf) { var raw = SS.rawLookOf(SS.G, who), ma = raw && SS.madeArt(raw, SS.outfitOf(SS.G, who)); if (ma) hid = ma.head; }   // a made person (Job 7)
    if (!hid) return [13, sy];
    var b = headBoxId(hid, 'style.front'); if (!b) return null;   // the head still decoding: the caller draws no face this frame
    return [Math.round((b[0] + b[2]) / 2) - 13, b[1] + sy - 11];
  };
  // the map face's points on the head box: eyes, mouth (and Sarah's blush and hoops), as the code sprite has them
  SS.artMapFace = function (who, v) {
    var b = headBox(who, v), K = who === 'keegan'; if (!b) return null;
    return { eyes: [[b[0] + 2, b[1] + (K ? 3 : 4)], [b[2] - 2, b[1] + (K ? 3 : 4)]], mouth: [b[0] + 3, b[1] + 6, b[2] - b[0] - 5], blush: K ? null : [[b[0] + 1, b[1] + 5], [b[2] - 1, b[1] + 5]], ears: [[b[0], b[1] + 7], [b[2], b[1] + 7]] };
  };
  // does this person's head picture have its face drawn in (art.json face: "drawn")? Then the code face (eyes, brows, nose,
  // mouth) isn't drawn over it at Style size. The map head pictures have no features drawn (measured: skin and outline only),
  // so the map keeps the code's few face pixels and its blink
  SS.artDrawnFace = function (who) { var e = A.entry('head-' + who); return !!(e && e.face === 'drawn'); };
  SS.artPersonOverlay = function (c, who, o, L, H, size, view, an) {
    var base = String(view).split('.')[0], face = base === 'back' ? 2 : base === 'side' ? 1 : 0;
    if (size === 'style') {
      var at = FACE_AT[who] && FACE_AT[who][base === 'side' ? 'side' : 'front']; if (!at) return;
      // a head with its face drawn in (face: drawn, PR #471: Sarah's and Keegan's own faces) skips the code face; extras and prints stay
      if (face !== 2 && SS.codeFace && !SS.artDrawnFace(who)) c.drawImage(SS.codeFace(L, o, H, face, 'face'), at[0], at[1]);
      // step 12: glasses, hoops, the claw clip. The glasses are nudged onto the picture head's own eyes (GLASSES_AT), the rest stay
      if (SS.codeFace && SS.CODE_EXTRAS.some(function (k) { return k !== 'glasses' && o[k]; })) c.drawImage(SS.codeFace(L, without(o, 'glasses'), H, face, 'extras'), at[0], at[1]);
      if (SS.codeFace && o.glasses && face !== 2) { var gn = (GLASSES_AT[who] || {})[base === 'side' ? 'side' : 'front'] || [0, 0]; c.drawImage(SS.codeFace(L, { glasses: o.glasses }, H, face, 'extras'), at[0] + gn[0], at[1] + gn[1]); }
      if (SS.codeFace && SS.printOf && SS.printOf(o)) c.drawImage(SS.codeFace(L, o, H, face, 'print'), at[0], at[1] + 1);
      return;
    }
    var hv = size + '.' + view;
    if (face === 0) {
      var F = SS.artMapFace(who, hv), R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); };
      F.eyes.forEach(function (e) { R(e[0], e[1], 1, 1, '#3b2430'); });
      R(F.mouth[0], F.mouth[1], F.mouth[2], 1, who === 'keegan' ? '#b86a62' : '#c8707c');
      if (F.blush) F.blush.forEach(function (e) { R(e[0], e[1], 1, 1, '#f2aaa2'); });
      if (L && L.hoops) F.ears.forEach(function (e) { R(e[0], e[1], 1, 2, '#e7bb4f'); });
      // step 12 at map size: glasses over the eyes, as the code sprite draws them (sprites.js, mapExtras)
      var gl = o.glasses && SS.clothById && SS.clothById(o.glasses.id);
      if (gl) { var gr = SS.partRamp(o, 'glasses', 'frame') || ['#c9c2c6', '#b0a8ad', '#8a8287', '#5a5058'], fr = gr[2]; F.eyes.forEach(function (e) { if (gl.kind === 'sunglasses') R(e[0] - 1, e[1], 3, 2, gr[3]); R(e[0] - 1, e[1] - 1, 3, 1, fr); R(e[0] - 1, e[1] + 2, 3, 1, fr); }); R(F.eyes[0][0] + 2, F.eyes[0][1], Math.max(0, F.eyes[1][0] - F.eyes[0][0] - 3), 1, fr); }
      if (o.ears) { var er = SS.partRamp(o, 'ears', 'gold'); if (er) F.ears.forEach(function (e) { R(e[0], e[1], 1, 2, er[1]); }); }
      // the print: too small to read, two light lines on the chest, as the code sprite (spec 002, part D)
      var pr = SS.printOf && SS.printOf(o), fb = headBox(who, hv);
      if (pr && ((pr.front || []).join('') || (pr.back || []).join(''))) { var px = fb[0] + 1, py = fb[3] + (who === 'keegan' ? 5 : 4), pw = fb[2] - fb[0] - 1; R(px, py, pw, 1, pr.col); R(px, py + 2, pw, 1, pr.col); }
    }
  };
  // Keegan's caps from the front at Style size (Keegan's bug, Dec 11: "hats are too big for my head"; his pick "Shrink to
  // fit"): those pictures are drawn taller than his picture head, so the brim sat over his eyes, where from the side and back
  // they fit. They're squashed to 80% of their height, top row kept, so the brim sits above his eyes (mock hat-fit, column 4)
  function hatSquash(id, who, size, view) {
    var d = SS.clothById && SS.clothById(id);
    return who === 'keegan' && size === 'style' && view === 'front' && d && d.kind === 'cap' ? .8 : 1;
  }
  // a picture squashed to k of its drawn height, nearest row, its top row where it was, in a canvas of the same size
  function squashed(pic, k) {
    var W = pic.width, Hh = pic.height, d = pic.getContext('2d').getImageData(0, 0, W, Hh).data, top = -1, bot = -1;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 0) { var y = Math.floor(i / 4 / W); if (top < 0) top = y; bot = y; }
    var cv = document.createElement('canvas'); cv.width = W; cv.height = Hh; if (top < 0) return cv;
    var c = cv.getContext('2d'), n = Math.max(1, Math.round((bot - top + 1) * k));
    for (var r = 0; r < n; r++) c.drawImage(pic, 0, top + Math.min(bot - top, Math.floor((r + .5) / k)), W, 1, 0, top + r, W, 1);
    return cv;
  }
  function drawHat(c, ly, view, x, y, opts, k) {
    var cv = document.createElement('canvas'); cv.width = c.canvas.width; cv.height = c.canvas.height;
    var hc = cv.getContext('2d'); A.draw(hc, ly.id, view, x, y, opts); brimFix(hc, ly.id, ly.w);
    c.drawImage(k !== 1 ? squashed(cv, k) : cv, 0, 0);
  }
  // the black cap's brim (Keegan's pick, Dec 11: "Recolor in code"): its Style pictures draw the brim in a bright green the
  // part map leaves fixed, so it never took a color. Those pixels take the swatch's fourth color (the code cap's brim: dark
  // green, dark pink or brown), keeping their light and shade
  var BRIM_FIX = { 'black-cap': true };
  function brimFix(c, id, w) {
    if (!BRIM_FIX[id]) return;
    var d = SS.clothById && SS.clothById(id), sw = d && d.sw && (d.sw[(w && w.sw) || 0] || d.sw[0]), hex = sw && sw[3]; if (!hex) return;
    var R0 = parseInt(hex.substr(1, 2), 16), G0 = parseInt(hex.substr(3, 2), 16), B0 = parseInt(hex.substr(5, 2), 16);
    var W = c.canvas.width, Hh = c.canvas.height, im = c.getImageData(0, 0, W, Hh), p = im.data, hit = false;
    for (var i = 0; i < p.length; i += 4) {
      if (p[i + 3] < 128 || p[i + 1] < p[i] + 60 || p[i + 1] < p[i + 2] + 60) continue;
      var f = Math.min(1.15, p[i + 1] / 240); p[i] = Math.min(255, R0 * f); p[i + 1] = Math.min(255, G0 * f); p[i + 2] = Math.min(255, B0 * f); hit = true;
    }
    if (hit) c.putImageData(im, 0, 0);
  }
  // a hat hides the hair above its brim (hideHairAbove, per view): the hair layer is skipped where the hat says so
  function hatHides(o, v) { var e = o.hat && A.entry(o.hat.id); return !!(e && e.hideHairAbove && e.hideHairAbove[v] === 'all'); }
  // where a worn hat's brim sits, column by column in the person canvas: in each column the hat covers, its lowest drawn row;
  // beside the hat, the row of its nearest edge column. Hair above that is hidden, so no curl, bun or ponytail pokes up through
  // or out around a crown (Dec 9 sweep D 2). No hat in the art list carries hideHairAbove rows yet, so they're measured from
  // the picture (spec 012 part B: the Developer measures a missing field). null: no hat, or its picture isn't ready
  var BRIM = {};
  function brimRow(o, who, v, ax, ay) {
    var w = o && o.hat; if (!w || !w.id) return null;
    var hv = who ? layerView(w.id, who, v) : v; if (!A.has(w.id, hv)) return null;
    var key = w.id + '|' + hv, b = BRIM[key];
    if (b === undefined) {
      var pic = A.paint(w.id, hv, {}), k = who ? hatSquash(w.id, who, v.split('.')[0], v.split('.')[1]) : 1; b = null;
      if (pic && k !== 1) pic = squashed(pic, k);
      if (pic) {
        var W = pic.width, Hh = pic.height, d = pic.getContext('2d').getImageData(0, 0, W, Hh).data, cols = [];
        for (var x = 0; x < W; x++) { cols[x] = -1; for (var y = Hh - 1; y >= 0; y--) if (d[(y * W + x) * 4 + 3] > 128) { cols[x] = y; break; } }
        var first = cols.findIndex(function (q) { return q >= 0; }), last = W - 1; while (last >= 0 && cols[last] < 0) last--;
        if (first >= 0) b = { cols: cols, first: first, last: last };
      }
      BRIM[key] = b;
    }
    if (!b) return null;
    var an = A.anchor(w.id, hv);
    return { x0: ax - an[0], y0: ay - an[1], b: b };
  }
  // a top under a long-sleeved coat keeps its sleeves inside the coat's own (Keegan's pick, Dec 10: "Trim the sleeves only"):
  // in the coat's rows, below its shoulders (the top fifth, where a hood sits at the back of the neck) and above its hem,
  // the top's pixels left or right of the coat's own are taken away. A hood and a hem below a short jacket stay. A vest or a
  // short-sleeved coat trims nothing: the top's sleeves are meant to show (Dec 9 sweep C 3)
  function coatTrim(o, who, v, ax, ay) {
    var w = o && o.coat, d = w && SS.clothById && SS.clothById(w.id); if (!d || d.sleeve === 'none' || d.sleeve === 'short' || /short-sleeve/i.test(d.name) || d.kind === 'vest') return null;
    var cv = who ? layerView(w.id, who, v) : v; if (!A.has(w.id, cv)) return null;
    var key = 'coat|' + w.id + '|' + cv, b = BRIM[key];
    if (b === undefined) {
      var pic = A.paint(w.id, cv, {}), W = pic.width, Hh = pic.height, dd = pic.getContext('2d').getImageData(0, 0, W, Hh).data, rows = [], top = -1, bot = -1;
      for (var y = 0; y < Hh; y++) { var l = -1, r = -1, m = new Uint8Array(W); for (var x = 0; x < W; x++) if (dd[(y * W + x) * 4 + 3] > 128) { m[x] = 1; if (l < 0) l = x; r = x; } rows[y] = [l, r, m]; if (l >= 0) { if (top < 0) top = y; bot = y; } }
      b = BRIM[key] = top < 0 ? null : { rows: rows, from: top + Math.round((bot - top) / 5), to: bot };
    }
    if (!b) return null;
    var an = A.anchor(w.id, cv); return { x0: ax - an[0], y0: ay - an[1], b: b };
  }
  // a hood lies over a coat's collar at the back (Keegan's bug, Dec 10: the hood didn't show over the coat's collar). The
  // hood's outline in the top's back picture is marked by hand in the art list ("hood": a polygon in the picture's pixels,
  // per view); after the coat, the top is drawn again clipped to it. A top with no hood marked draws nothing more
  function drawHoodOver(c, h) {
    var e = h && A.entry(h.id), poly = e && e.hood && e.hood[h.v]; if (!poly || !A.has(h.id, h.v)) return;
    var an = A.anchor(h.id, h.v), x0 = Math.round(h.x) - an[0], y0 = Math.round(h.y) - an[1];
    c.save(); c.beginPath(); poly.forEach(function (p, i) { if (i) c.lineTo(x0 + p[0], y0 + p[1]); else c.moveTo(x0 + p[0], y0 + p[1]); }); c.closePath(); c.clip();
    A.draw(c, h.id, h.v, h.x, h.y, h.opts); c.restore();
  }
  function drawTopTrimmed(c, id, v, x, y, opts, trim) {
    if (!trim) { A.draw(c, id, v, x, y, opts); return; }
    var t = document.createElement('canvas'); t.width = c.canvas.width; t.height = c.canvas.height;
    var tc = t.getContext('2d'); A.draw(tc, id, v, x, y, opts); var B = trim.b;
    for (var ry = B.from; ry <= B.to; ry++) {
      var row = B.rows[ry], cy = trim.y0 + ry; if (!row || row[0] < 0 || cy < 0 || cy >= t.height) continue;
      tc.clearRect(0, cy, Math.max(0, trim.x0 + row[0]), 1); tc.clearRect(trim.x0 + row[1] + 1, cy, t.width, 1);
      // and in the gaps inside the coat's own outline away from its middle: under the arms, between a sleeve and the coat's
      // side (Keegan's bug, Dec 10: the hoodie's color peeked under her arms). A gap near the middle (an open front) stays
      var mid = (row[0] + row[1]) / 2, q = (row[1] - row[0]) / 4;
      for (var gx = row[0] + 1; gx < row[1]; gx++) if (!row[2][gx] && Math.abs(gx - mid) > q) tc.clearRect(trim.x0 + gx, cy, 1, 1);
    }
    c.drawImage(t, 0, 0);
  }
  // a hair layer drawn with everything above the brim taken away
  function drawHairUnder(c, id, v, x, y, opts, brim) {
    if (!brim) { A.draw(c, id, v, x, y, opts); return; }
    var t = document.createElement('canvas'); t.width = c.canvas.width; t.height = c.canvas.height;
    var tc = t.getContext('2d'); A.draw(tc, id, v, x, y, opts);
    var B = brim.b;
    for (var cx = 0; cx < t.width; cx++) {
      var hx = cx - brim.x0, col = B.cols[Math.max(B.first, Math.min(B.last, hx))];
      if (hx >= B.first && hx <= B.last && col < 0) continue;   // a gap between a hat's parts: leave the hair
      var row = brim.y0 + col; if (row > 0) tc.clearRect(cx, 0, 1, row);
    }
    c.drawImage(t, 0, 0);
  }


  // the map person (SS.person): standing and walking only; sitting, lying and action poses stay code until their pose
  // pictures arrive. Returns the head's top (as SS.person does) or null to draw in code
  SS.artMapPerson = function (c, who, x, y, o) {
    if (!A.any() || (who !== 'sarah' && who !== 'keegan')) return null;
    var pose = o.pose || 'stand'; if (pose !== 'stand' && pose !== 'walk1' && pose !== 'walk2') return null;
    // holding the phone is its own pose (pose-phone, SS.artMapPose); seen from behind there's no phone picture, so she stays
    // the standing back picture (the last poses, Dec 8)
    if (o.arms && !(o.arms === 'phone' && (o.back || pose !== 'stand'))) return null;   // walking with it: the walking picture (Dec 22)
    var G = SS.G; if (!G || !G.save) return null;
    var ow = o.look && o.look.outfit; if (!ow) return null;
    var view = (o.back ? 'back' : 'front') + (pose === 'stand' ? '' : '.' + pose);
    var st = SS.artPersonStack(who, ow, SS.lookOf(G, who), SS.hairColors(G, who), 'map', view, o.look.noHat); if (!st) return null;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(x, y, 8, 3, 0, 0, 7); c.fill();
    // the idle breath, as the code figure (art-style.md, Animation: every 2 to 3 seconds): standing still, the whole stack dips
    // 1 px (1 px of the map at 2x and 3x too, so z screen pixels), the shadow staying put. Not while walking (free animation fixes, Job 3)
    var bob = pose === 'stand' && o.t !== undefined && StudioRig.idle(o.t, who === 'sarah' ? 1 : 2) ? 1 : 0; y = Math.round(y) + bob;
    var dx = Math.round(x) - st.ax, dy = Math.round(y) - st.ay;
    // at 2x and 3x zoom: the Style stack shrunk to the zoom (spec 015 part B); while it decodes, the map picture below
    var blinkNow = !o.back && o.t !== undefined && StudioRig.blink(o.t, who === 'sarah' ? 3 : 7), winkNow = !o.back && !blinkNow && !!o.wink;   // a wink (free animation fixes, Job 7): one eye
    var zs = zoomZ() && zoomPerson(who, ow, o.look.noHat, o.back ? 'back' : 'front', pose, zoomZ(), blinkNow || (winkNow && 'wink'));
    seen(zs ? 'style' : 'map-person'); if (zs) seen('style.' + who);
    if (zs) { drawZoomPic(c, zs.cv, zs.z, [zs.ax / zs.z, zs.ay / zs.z], Math.round(x), Math.round(y), o.flip); SS.lastTop = dy + 2; return SS.lastTop; }
    if (o.flip) { c.save(); c.translate(Math.round(x) + st.ax + 1, dy); c.scale(-1, 1); c.drawImage(st.cv, 0, 0); c.restore(); } else c.drawImage(st.cv, dx, dy);
    // blink, as the code figure does (art-style.md, Animation: 150 ms every few seconds): the eyes closed to a skin pixel
    if (blinkNow || winkNow) {
      var sk = (SS.lookOf(G, who).skin || [])[1] || '#f2c3a6';
      ((SS.artMapFace(who, 'map.' + view) || { eyes: [] }).eyes).forEach(function (e, i) { if (winkNow && i) return; c.fillStyle = sk; c.fillRect(o.flip ? Math.round(x) + st.ax - e[0] : dx + e[0], dy + e[1], 1, 1); });
    }
    SS.lastTop = dy + 2; return SS.lastTop;
  };
  // ---------- action poses in pictures (Keegan's pick "B with recolor", Dec 6; spec 012 part D, People) ----------
  // Each pose is one whole-figure picture per body (pose-<name>.<who>.map.<view>), recolored from what they wear by its part
  // map: red the top, green the sleeves (the top's sleeve color on long sleeves, else skin), blue the bottoms, yellow the
  // shoes (skin when barefoot), magenta the skin, cyan the hair; outlines and props stay as drawn. A dress is top and bottoms
  // in the dress color, a skirt the bottoms in the skirt color. The hug and the kiss are one picture of the pair, Sarah on the
  // left: each one's top and bottoms recolor (sarah-top, keegan-top, sarah-bottoms, keegan-bottoms); their skin, hair and
  // shoes stay as drawn. Side pictures face right and flip like the code poses. Anything without a picture stays code
  // (poses.js). The phone, the bath, cuddling up on the sofa and lying in together on a double bed have pictures since Dec 8
  // (the last poses). In a bed, the people are bednight.js (Dec 23): sleeping heads, and soft shapes under the bed's own quilt. Since Dec 22 (no more old code people): with their back to you, a book, a
  // snack, the stove or a gift is the standing picture from behind (BACK_STAND); facing you, Sarah reads and snacks standing in
  // her own pictures, and Keegan, who has none, in his phone picture with a book or an apple drawn over the phone (holds)
  var BACK_STAND = /^(readBack|snackReach|stirBack|giftBack)$/;
  function poseOf(o, who) {
    var a = o.act, pose = o.pose || 'stand';
    // standing with the phone (Video-call Mom): pose-phone, its glow code. Sitting with it (doomscrolling on the sofa): the sit
    // picture with the phone and its glow drawn in her hands (Keegan's pick, Dec 8)
    if (o.arms === 'phone') { if (o.back || (pose !== 'stand' && pose !== 'sit')) return null; if (pose === 'stand') return ['pose-phone', 'front']; }
    else if (o.arms) return null;
    // sitting from behind (at a desk or table on its far side, or on a seat turned away): the back-sit picture whatever she
    // does, never a side picture under a chair's back; typing moves the hands in code (Turned away, Dec 15)
    var backSit = pose === 'sit' && o.sit === 'back';
    if (a) {
      if (a.kind === 'kneel') return ['pose-kneel', 'side'];
      if (a.kind === 'type') return backSit ? ['pose-sit', 'back', 'type'] : ['pose-type', 'side'];
      if (backSit && a.kind !== 'eat') return ['pose-sit', 'back'];
      // gaming: on a seat he sits side-on like everyone (bible, Homes and people, Sitting, Dec 22), so pose-game's side picture;
      // low on a cushion or rug he faces you, the controller drawn in his lap in code (lapPad)
      if (a.kind === 'game') { if (pose !== 'sit') return ['pose-game', 'side']; var gm = o.sit || ((o.seatH || 0) < 9 ? 'low' : 'front'); return gm === 'back' ? ['pose-sit', 'back'] : gm === 'low' ? ['pose-sit-low', 'front', 'game'] : ['pose-game', 'side']; }
      if (a.kind === 'eat') return pose === 'sit' ? ['pose-snack', 'side'] : null;
      if (a.kind === 'hugFar' || a.kind === 'hugNear') return [a.blush ? 'pose-kiss' : 'pose-hug', 'side', 'pair'];
      if (a.kind !== 'arms') return null;
      var n = a.name || '';
      if (/^read/.test(n)) return pose === 'sit' ? ['pose-read', 'side'] : who === 'keegan' ? ['pose-phone', 'front', 'book'] : ['pose-read-stand', 'front'];
      if (n === 'snackEat') return pose === 'sit' ? ['pose-snack', 'side'] : who === 'keegan' ? ['pose-phone', 'front', 'apple'] : ['pose-snack-stand', 'front'];
      if (/^paint/.test(n)) return ['pose-paint', 'side'];
      if (n === 'stir') return ['pose-stir', 'front'];
      if (n === 'gift') return ['pose-gift', 'front'];
      if (/^bowl/.test(n)) return ['pose-bowl', 'side'];
      if (/^litter/.test(n)) return ['pose-litter', 'side'];
      return null;
    }
    if (pose === 'lie') return ['pose-sleep', 'side'];
    if (pose === 'sit') { var mode = o.sit || ((o.seatH || 0) < 9 ? 'low' : 'front'); return mode === 'low' ? ['pose-sit-low', 'front'] : mode === 'back' ? ['pose-sit', 'back'] : ['pose-lounge', 'side']; }   // on a seat: side-on, the way it faces (Dec 22)
    return null;
  }
  // a patterned piece (Keegan's plaid, a floral, the tartan pajamas) shows in a pose as the color you see most of: the
  // piece's own color, or the pattern's second color when the pattern covers more than half of it (Dec 7 pose check)
  function seenColor(D, slot, hex) {
    var w = D.outfit && D.outfit[slot], d = w && SS.clothById && SS.clothById(w.id), part = d && SS.partsOf(d)[0], pt = part && w.pats && w.pats[part];
    if (!pt || !pt.p || pt.p === 'plain' || !pt.b || !SS.patAt) return hex;
    var on = 0; for (var y = 0; y < 24; y++) for (var x = 0; x < 24; x++) if (SS.patAt(pt.p, x, y, 2)) on++;
    return on > 288 ? pt.b : hex;
  }
  // someone who sits in the pictures (Sarah or Keegan, dressed from Style), so the seats' cushion spots fit them (seats.js)
  SS.artSits = function (who, D) { return !!(A.any() && (who === 'sarah' || who === 'keegan') && SS.G && SS.G.save && D && D.k && A.has('pose-lounge', who + '.map.side')); };
  function mixHex(a, b, k) { return '#' + [1, 3, 5].map(function (i) { var x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16); return ('0' + Math.round(x + (y - x) * k).toString(16)).slice(-2); }).join(''); }
  function wearColors(G, who, D) {
    var S = SS.SPR, L = SS.lookOf(G, who), skin = L && L.skin ? L.skin[1] : undefined, sl = S.sleeve(D), lw = S.legWear(D);
    // a coat is the top in a pose (its sleeves too, unless it has none, like the puffer vest); then a dress; then the top
    var topSlot = D.coat ? 'coat' : D.dress ? 'dress' : 'top', top = seenColor(D, topSlot, S.topRamp(D)[1]);
    // Keegan with nothing on top is bare-chested in a pose too, as in Style (Dec 9 sweep C 7), not in the grey undershirt
    // (Keegan's bug, Dec 10: sitting at the computer put a shirt on him)
    if (who === 'keegan' && !D.coat && !D.dress && !D.top) top = skin;
    var slSlot = D.coat && D.coatArms !== false ? 'coat' : D.dress ? 'dress' : 'top', sleeves = sl.longS && !sl.bare ? seenColor(D, slSlot, sl.mid) : skin;
    var bottoms = lw.bare ? lw.r[1] : seenColor(D, D.dress && D.dressPants ? 'dress' : D.dress ? 'dress' : 'bottom', lw.r[1]);
    // the hair: her standing hair picture is part hair, part highlight; a pose picture has the one part, so it takes the two
    // mixed as they are in the picture of the style she wears, to match her standing
    var hair = personColors('hair', null, L, SS.hairColors(G, who)), hid = D.outfit && D.outfit.hair, hp = hid && A.has(hid, layerView(hid, who, 'style.front')) && A.parts(hid, layerView(hid, who, 'style.front'));
    if (hp && hp.hi && hair.hi) hair = { hair: mixHex(hair.hair, hair.hi, hp.hi / (hp.hi + (hp.hair || 0))), hi: hair.hi };
    return { top: top, sleeves: sleeves, bottoms: bottoms, shoes: D.shoes ? D.shoes.r[1] : skin, skin: skin, hair: hair.hair, hairHi: hair.hi };
  }
  // a pose picture painted in these colors (wearColors). Its hair's dark outline is part of the hair in the part map, which
  // washed the hair out to pink or grey: it's shaded without the outline, its light toward the hair's own highlight, never
  // white (Designer mailbox, Dec 22, broken art 5)
  function paintPose(id, view, cs) { return A.paint(id, view, cs, { tone: { hair: cs.hairHi } }); }
  SS.artPoseColors = wearColors;
  function wearsSkirt(D) { return !!((D.dress && !D.dressPants) || (D.bottom && D.bottom.kind === 'skirt')); }
  SS.artWearsSkirt = wearsSkirt;
  // shorts, or nothing on the bottom (soft shorts, as when standing): bare legs from right above the knee
  function wearsShorts(D) { return !D.dress && (!D.bottom || D.bottom.kind === 'shorts'); }
  SS.artWearsShorts = wearsShorts;
  function pairWear(G) { var s = SS.mapWear && SS.mapWear(G, 'sarah'), k = SS.mapWear && SS.mapWear(G, 'keegan'); return s && s.k && k && k.k ? { sarah: s, keegan: k } : null; }
  // the hug and the kiss draw as one picture: on when both pictures are there and both are dressed from Style
  SS.artPairOn = function () { var G = SS.G; return !!(A.any() && G && G.save && A.has('pose-hug', 'map.side') && A.has('pose-kiss', 'map.side') && pairWear(G)); };
  SS.artMapPose = function (c, who, x, y, o) {
    if (!A.any() || (who !== 'sarah' && who !== 'keegan')) return null;
    var G = SS.G, D = o.look; if (!G || !G.save || !D || !D.k) return null;
    // the standing picture instead: with their back to you at the shelf, the fridge, the stove or a gift
    var stand = function (back) { return SS.artMapPerson(c, who, x, y, { look: D, pose: 'stand', back: back, flip: o.flip, t: o.t, wink: o.wink }); };
    if (o.act && o.act.kind === 'arms' && BACK_STAND.test(o.act.name || '') && (o.pose || 'stand') === 'stand') return stand(true);
    var P = poseOf(o, who); if (!P) return null;
    var id = P[0], view, colors, flip = !!o.flip, ax = x, ay = y;
    if (P[2] === 'pair') {
      if (!SS.artPairOn()) return null;
      var a = o.act; if (a.kind === 'hugNear') { SS.lastTop = Math.round(y) - 40; return SS.lastTop; }   // drawn with the far one's picture
      var W2 = pairWear(G), cs = wearColors(G, 'sarah', W2.sarah), ck = wearColors(G, 'keegan', W2.keegan);
      var dx = (a.toX || 0) - (who === 'sarah' ? 3 : 4), nearX = x + (flip ? -dx : dx), sx = who === 'sarah' ? x : nearX, kx = who === 'sarah' ? nearX : x;
      view = 'map.side'; colors = { 'sarah-top': cs.top, 'keegan-top': ck.top, 'sarah-bottoms': cs.bottoms, 'keegan-bottoms': ck.bottoms };
      ax = (x + nearX) / 2; ay = y + 1; flip = sx > kx;
    } else {
      // Sarah in a dress or a skirt kneels and sits in a knee-length skirt over bare legs (sarah-skirt, studio PR #478); the
      // Christmas pajamas are a dress with trousers, so they keep the trousers picture
      var body = who === 'sarah' && wearsSkirt(D) && A.has(id, 'sarah-skirt.map.' + P[1]) ? 'sarah-skirt' : who;
      // either of them in shorts sits in the shorts picture, cut right above the knee (<who>-shorts; Designer mailbox, Dec 22).
      // A pose without one keeps the trousers picture
      if (body === who && wearsShorts(D) && A.has(id, who + '-shorts.map.' + P[1])) body = who + '-shorts';
      view = body + '.map.' + P[1];
      // the pose's picture still decoding (its first moment after a fresh start): the standing picture, never the old code figure
      if (!A.has(id, view)) return A.state(id, view) === 0 && (o.pose || 'stand') === 'stand' ? stand(!!(o.act && o.act.back)) : null;
      colors = wearColors(G, who, D);
      if (id === 'pose-sleep' && who === 'keegan') flip = !flip;   // his sleep picture lies head to the right; Sarah's, and the code's, head to the left
      if (o.pose === 'sit') ay = y + (o.seatH || 0);   // the seat point: the picture stands on the floor under it
    }
    if (!A.has(id, view)) return null;
    var an = A.anchor(id, view);
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); c.ellipse(ax, ay, P[1] === 'side' && id === 'pose-sleep' ? 16 : 8, 3, 0, 0, 7); c.fill();
    // the picture, then the face and the hat at its head points (art.json heads), then on screen, flipped like A.draw. At 2x and
    // 3x zoom the zoom picture (twice the map's canvas, spec 015 part C) goes under them, and what the code draws over the map
    // picture is drawn at map size on a clear layer and laid over it scaled up
    var pic = paintPose(id, view, colors), cv = document.createElement('canvas'); cv.width = pic.width; cv.height = pic.height;
    // at 3x a pose's zoom3 picture (three times the map's, Keegan's call Dec 18: sitting) is drawn 1:1 in place of the zoom one
    var zv = zoomZ() && view.replace(/(^|\.)map\./, '$1zoom.'), z3 = SS.ZOOM === 3 && view.replace(/(^|\.)map\./, '$1zoom3.');
    if (z3 && A.has(id, z3)) zv = z3;
    var zpic = zv && A.has(id, zv) ? paintPose(id, zv, colors) : null;
    var pc = cv.getContext('2d'); if (!zpic) pc.drawImage(pic, 0, 0);
    // the skirt pictures share the canvas and anchor of Sarah's (PR #478), so they borrow her head points where they have none
    var hp = (A.entry(id) || {}).heads, hd = hp && (hp[P[2] === 'pair' ? 'map.side' : view] || hp[view.replace(/^sarah-skirt\./, 'sarah.')]);
    if (hd && P[2] === 'pair') ['sarah', 'keegan'].forEach(function (w) { if (hd[w]) poseHat(pc, w, pairWear(G)[w], hd[w], 'side'); });   // eyes closed in a hug and a kiss: no face
    // the pose pictures have their own drawn faces since studio PR #473, so the code map face isn't added on them any more
    // (POSE_CODE_FACE turns it back on); asleep: the cap off in bed
    else if (hd && id !== 'pose-sleep') { if (POSE_CODE_FACE) poseFace(pc, who, G, o, hd, P[1], a0(o)); poseHat(pc, who, D, hd, P[1]); }
    var beard = hd && who === 'keegan' && P[2] !== 'pair' && id !== 'pose-sleep' && P[1] !== 'back' && (hd.face || hd.head);   // his beard (free animation fixes, Job 8)
    if (beard && !zpic) poseBeard(pc, pic, G, hd, 1, id + '.' + view, colors);
    if (id === 'pose-phone') { if (hd && !P[2]) phoneGlow(pc, hd, who === 'sarah' && (((A.entry(id) || {}).hands || {})[view] || [])[0]); }
    else if (o.arms === 'phone' && hd && P[1] !== 'back') lapPhone(pc, hd, P[1] === 'side');
    if (P[2] === 'game' && hd) lapPad(pc, hd, colors.skin, (o.act && o.act.t) || 0);
    var X = Math.round(ax), Y = Math.round(ay);
    if (zpic) { var zc = document.createElement('canvas'); zc.width = zpic.width; zc.height = zpic.height; var zx = zc.getContext('2d'); zx.imageSmoothingEnabled = false; zx.drawImage(zpic, 0, 0); if (beard) poseBeard(zx, zpic, G, hd, zpic.width / pic.width, id + '.' + zv, colors);   /* on zoom3 too: it marks most of his beard as hair, but its grey highlights, brows and hairline are fixed */ zx.drawImage(cv, 0, 0, zc.width, zc.height); cv = zc; }
    if (P[2] === 'book' || P[2] === 'apple') holds(cv.getContext('2d'), P[2], zpic ? zpic.width / pic.width : 1, colors, (o.act && o.act.stage) || 0);
    if (P[2] !== 'pair') { cv = poseMove(cv, id, zpic ? zv : view, o, hd, zpic ? zpic.width / pic.width : 1); posePage(cv.getContext('2d'), id, zpic ? zv : view, o, zpic ? zpic.width / pic.width : 1); }   // a pose that moves a little (Job 4)
    seen(zpic ? 'pose' : 'map-pose'); SS.lastPoseDrawn = id + '.' + view; SS.lastPoseZoom = zpic ? id + '.' + zv : null;   // (the checks: which picture was drawn last, and its zoom picture)
    if (zpic) drawZoomPic(c, cv, cv.width / pic.width, an, X, Y, flip);
    else if (flip) { c.save(); c.translate(X + an[0] + 1, Y - an[1]); c.scale(-1, 1); c.drawImage(cv, 0, 0); c.restore(); } else c.drawImage(cv, X - an[0], Y - an[1]);
    SS.lastTop = Math.round(ay) - an[1] + 2;
    return SS.lastTop;
  };
  var POSE_CODE_FACE = false;
  // poses that move a little (free animation fixes, Job 4): on the game's beat (o.act.t, 4 a second) a part of the finished
  // picture is cut out and laid back 1 px over (a pixel of the picture it's drawn at: the map's, or the zoom picture's at 2x
  // and 3x), never redrawn. The hand areas are kept per pose and view in art.json (hands: boxes [x0, y0, x1, y1], the right
  // and bottom edges included), measured from the pictures. A pose with no motion here, or no box, stays still
  //   stir: the stirring hand and spoon round a 1 px circle, one step a beat
  //   eat (sitting at the table, or a snack): the head (its heads box, with the hat and beard on it) dips 1 px on each bite
  var POSE_MOVES = {
    'pose-stir': function (o) { var t = o.act && o.act.t; return t === undefined ? null : { box: 'hands', d: [[1, 0], [0, 1], [-1, 0], [0, -1]][t % 4] }; },
    'pose-snack': function (o) { var a = o.act; if (!a) return null; var bite = a.kind === 'eat' ? a.bite : a.t !== undefined && (a.t % 4) < 2; return bite ? { box: 'head', d: [0, 1] } : null; },
    // type: both hands drop 1 px on alternate beats (his act's beat, 0 to 5)
    'pose-type': function (o) { var t = o.act && o.act.t; return t === undefined ? null : { box: 'hands', d: [0, t % 2], clean: true }; },
    // game (standing; on a sofa the controller is drawn in the lap and blinks, lapPad): the hands and controller dip 1 px now and then
    'pose-game': function (o) { var t = o.act && o.act.t; return t === undefined ? null : { box: 'hands', d: [0, t % 6 === 2 || t % 6 === 5 ? 1 : 0], clean: true }; },
    // paint and craft: the brush hand dabs 1 px toward the easel (the side pictures face it)
    'pose-paint': function (o) { var t = o.act && o.act.t; return t === undefined ? null : { box: 'hands', d: [t % 2, 0], clean: true }; },
    // the phone: her thumb hand flicks up the screen about once a second, as the code's thumb did (sprites.js phoneLight)
    // typing from behind (the back-sit picture at the desk, Dec 15): the forearms tap 1 px down on alternate beats
    'pose-sit': function (o) { var a = o.act; return a && a.kind === 'type' && a.t !== undefined ? { box: 'hands', d: [0, a.t % 2] } : null; },
    // standing with a book or a snack (Dec 22): the head nods 1 px, now and then over the page, on each bite of the apple
    'pose-read-stand': function (o) { return nod(o); }, 'pose-snack-stand': function (o) { return nod(o); },
    'pose-phone': function (o) { if (o.act && o.act.kind === 'arms') return nod(o); var t = o.t; return t === undefined ? null : { box: 'hands', d: [0, t % 1100 < 180 ? -1 : 0], clean: true }; }
  };
  function nod(o) { var a = o.act, t = a && a.t; return t === undefined ? null : (a.name === 'snackEat' ? t % 4 < 2 : t % 16 === 5 || t % 16 === 6 || t % 16 === 13) ? { box: 'head', d: [0, 1] } : null; }
  // Keegan standing with a book or a snack (Dec 22): his phone picture, the phone covered by a small open book, its covers to
  // you, or by an apple with its bites (stage 0 to 2), held in the same hands. In the picture's own pixels: s is 1 on the map
  // picture, 2 on the zoom one
  function holds(c, what, s, colors, st) {
    var R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }, O = '#3b2430', sk = colors.skin || '#f2c3a6';
    if (what === 'book') {
      if (s < 2) { R(3, 12, 12, 6, O); R(4, 12, 10, 1, '#fff6ea'); R(4, 13, 5, 4, '#7fa7a0'); R(9, 13, 5, 4, '#5f8a83'); R(8, 13, 2, 4, '#466b65'); R(2, 15, 2, 2, sk); R(14, 15, 2, 2, sk); return; }
      R(6, 24, 23, 12, O); R(16, 24, 3, 1, colors.top || '#f6f3ee');                                      // the covers' outline, dipped at the spine
      R(7, 25, 9, 2, '#fff6ea'); R(19, 25, 9, 2, '#fff6ea'); R(15, 26, 5, 1, '#e8dccd');                 // the pages over the top edge
      R(7, 27, 9, 8, '#7fa7a0'); R(19, 27, 9, 8, '#7fa7a0'); R(7, 33, 9, 2, '#5f8a83'); R(19, 33, 9, 2, '#5f8a83'); R(16, 27, 3, 8, '#466b65');
      R(21, 29, 5, 2, '#e7bb4f');                                                                         // the title
      [[5, 7], [26, 25]].forEach(function (q) { R(q[0] - 1, 30, 6, 6, O); R(q[0], 31, 4, 4, sk); R(q[1], 33, 2, 1, O); });   // a hand on each side
      return;
    }
    if (s < 2) {
      R(7, 13, 4, 4, colors.top || '#f6f3ee');
      if (st === 2) { R(7, 12, 4, 5, O); R(8, 13, 2, 3, '#fff1d6'); return; }
      R(6, 12, 6, 5, O); R(7, 13, 4, 3, '#c9504c'); R(7, 13, 1, 1, '#f39b8f'); R(8, 11, 1, 1, '#8a5c40'); if (st) R(9, 13, 2, 2, '#fff1d6'); return;
    }
    R(13, 27, 8, 8, colors.top || '#f6f3ee');
    if (st === 2) { R(14, 24, 7, 3, O); R(15, 27, 5, 5, O); R(14, 32, 7, 4, O); R(15, 25, 5, 1, '#c9504c'); R(16, 26, 3, 7, '#fff1d6'); R(17, 29, 1, 2, '#8a5c40'); R(15, 33, 5, 2, '#c9504c'); R(17, 22, 1, 2, '#8a5c40'); return; }
    R(13, 25, 9, 11, O); R(12, 27, 11, 7, O); R(14, 26, 7, 9, '#c9504c'); R(13, 28, 9, 5, '#c9504c'); R(14, 28, 2, 2, '#f39b8f'); R(20, 28, 2, 5, '#a83c3c'); R(17, 23, 1, 3, '#8a5c40'); R(18, 23, 3, 1, '#5f9a5c');
    if (st) { R(19, 25, 5, 6, colors.top || '#f6f3ee'); R(18, 25, 1, 6, O); R(19, 26, 1, 1, O); R(19, 30, 4, 1, O); R(17, 26, 2, 4, '#fff1d6'); R(19, 28, 1, 2, '#fff1d6'); R(18, 30, 3, 1, '#fff1d6'); }
  }
  // read: a page turned over in code at the book's top edge (art.json page: [x, y], the middle of the book's top), every 8
  // seconds, over two beats, as the code's read pose flicks it (poses.js)
  function posePage(c, id, view, o, s) {
    if (id !== 'pose-read' || o.t === undefined) return;
    var pg = ((A.entry(id) || {}).page || {})[view], k = Math.floor((o.t % 8000) / 250); if (!pg || k > 1) return;
    var x = pg[0] + k * s, y = pg[1] - 2 * s, R = function (a, b, w, h, col) { c.fillStyle = col; c.fillRect(a, b, w, h); };
    R(x - s, y, 2 * s, 2 * s, '#3b2430'); R(k ? x : x - s, y, s, 2 * s, '#fff6ea');
    seen('pose-move');
  }
  SS.POSE_MOVES = POSE_MOVES;
  function poseMove(cv, id, view, o, hd, s) {
    var mv = POSE_MOVES[id] && POSE_MOVES[id](o); if (!mv || (!mv.d[0] && !mv.d[1])) return cv;
    var boxes = mv.box === 'head' ? (hd && hd.head ? [hd.head.map(function (v) { return v * s; })].map(function (b) { return [b[0], b[1], b[2] + s - 1, b[3] + s - 1]; }) : null) : ((A.entry(id) || {}).hands || {})[view];
    if (!boxes || !boxes.length) return cv;
    var out = document.createElement('canvas'); out.width = cv.width; out.height = cv.height; var c = out.getContext('2d'); c.drawImage(cv, 0, 0);
    boxes.forEach(function (b) {
      var w = b[2] - b[0] + 1, h = b[3] - b[1] + 1;
      // clean: the part leaves its old place instead of smearing (a brush over the background, hands over the lap). The box is
      // cleared but for its back edge (the row or column it moves away from, where it joins the arm), so the arm stays joined
      // and what was under the part shows where the moved part doesn't cover it again
      if (mv.clean) { var dx = mv.d[0], dy = mv.d[1]; c.clearRect(b[0] + (dx > 0 ? 1 : 0), b[1] + (dy > 0 ? 1 : 0), w - (dx ? 1 : 0), h - (dy ? 1 : 0)); c.drawImage(cv, b[0], b[1], w, h, b[0] + dx, b[1] + dy, w, h); return; }
      c.drawImage(cv, b[0], b[1], w, h, b[0] + mv.d[0], b[1] + mv.d[1], w, h);
    });
    seen('pose-move');
    return out;
  }
  // Keegan's beard on a pose picture (free animation fixes, Job 8): the pose pictures drew his beard in a flat grey (they have
  // no beard part to recolor), so it read as a bare chin. In his head box, from the face's top down, the pixels of that grey
  // go to his beard color (his hair's, as his map beard), as the map face draws its eyes and mouth: the drawn beard's own
  // shape, sideburns to chin. His clothes stay (the part map), and skin, hair and outline aren't grey, so they stay too. At 2x
  // and 3x the zoom picture the same way, at its own size. Not from behind, not in the hug and the kiss (no face), not
  // asleep, and not when he has no beard (Style)
  // The grey is read off the picture painted without the hair tone (paintPose washes nothing out, Dec 22); with no beard those
  // pixels keep that grey, a bare chin, as before
  function poseBeard(c, pic, G, hd, s, k, cs) {
    var L = SS.lookOf(G, 'keegan'); if (!L) return; if (cs) pic = A.paint(k.split('.')[0], k.split('.').slice(1).join('.'), cs, {}) || pic; if (!L.beard && !cs) return;
    var f = hd.face || hd.head, h = hd.head, H = SS.hairColors(G, 'keegan') || [], col = H[1] || '#4a3226';
    var y0 = f[1] * s, y1 = (h[3] + 1) * s, x0 = h[0] * s, x1 = (h[2] + 1) * s, W = pic.width;
    if (y1 <= y0 || x1 <= x0) return;
    var memo = BEARD_AT && BEARD_AT.get(pic), key = f.join() + '/' + s, px = memo && memo[key];
    if (!px) {   // found once a picture (it is painted once a look)
      px = []; var d = pic.getContext('2d').getImageData(0, 0, W, pic.height).data, pm = A.imgOf(k + '.parts'), m = null;
      if (pm && pm.width === W) { var mc = document.createElement('canvas'); mc.width = W; mc.height = pic.height; mc.getContext('2d').drawImage(pm, 0, 0); m = mc.getContext('2d').getImageData(0, 0, W, pic.height).data; }
      for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) {
        var i = (y * W + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2]; if (d[i + 3] < 128) continue;
        var lo = Math.min(r, g, b), hi = Math.max(r, g, b);
        if (m && m[i + 3] > 127) { var rb = m[i] > 127, gb = m[i + 1] > 127, bb = m[i + 2] > 127; if (rb + gb + bb === 1 || (rb && gb && !bb)) continue; }   // his clothes (top, sleeves, bottoms, shoes: a grey or white tee at the neck) stay
        if (lo > 90 && hi - lo < 40) px.push(x, y);   // the grey his beard was drawn in
      }
      if (BEARD_AT) { if (!memo) BEARD_AT.set(pic, memo = {}); memo[key] = px; }
    }
    c.fillStyle = col; for (var j = 0; j < px.length; j += 2) { if (L.beard) c.fillRect(px[j], px[j + 1], 1, 1); else c.drawImage(pic, px[j], px[j + 1], 1, 1, px[j], px[j + 1], 1, 1); }
  }
  var BEARD_AT = typeof WeakMap === 'function' ? new WeakMap() : null;
  SS.artPoseBeard = poseBeard;
  // the phone's glow over pose-phone (code, spec 012 part D, People 13): the screen faces her, so its light spills up over the
  // phone's top edge between her hands (nothing on her chin: it read as a pale bar, Dec 22)
  function phoneGlow(c, hd, thumb) {   // thumb: her thumb hand's box (art.json hands); Sarah holds hers lower, 3 px over it
    var h = hd.head, mx = Math.round((h[0] + h[2]) / 2), at = thumb ? [thumb[0], thumb[1] - 3] : [mx - 2, h[3] + 2];
    c.fillStyle = 'rgba(200,235,255,.7)'; c.fillRect(at[0], at[1], 4, 1);
  }
  // sitting with the phone: a small phone held upright in her lap between her hands, its back to you, and its light on her
  // chin (from the head box: the hands sit about 8 rows under the chin on the sit pictures)
  // Side-on (pose-lounge): the phone on edge at her fingertips, its lit side toward her
  function lapPhone(c, hd, side) {
    var h = hd.head, mx = Math.round((h[0] + h[2]) / 2), y = h[3] + 8;
    if (side) { c.fillStyle = '#3b2430'; c.fillRect(h[2] + 2, y - 1, 3, 5); c.fillStyle = 'rgb(200,235,255)'; c.fillRect(h[2] + 2, y, 1, 3); c.fillStyle = '#7a6670'; c.fillRect(h[2] + 3, y, 1, 3); c.fillStyle = 'rgba(190,225,255,.18)'; c.fillRect(h[2] - 1, h[3] - 3, 2, 4); return; }
    c.fillStyle = '#3b2430'; c.fillRect(mx - 2, y, 4, 5); c.fillStyle = '#5a4650'; c.fillRect(mx - 1, y + 1, 2, 3); c.fillStyle = '#7a6670'; c.fillRect(mx - 1, y + 1, 2, 1);
    c.fillStyle = 'rgba(200,235,255,.7)'; c.fillRect(mx - 2, y - 1, 4, 1);
    c.fillStyle = 'rgba(190,225,255,.18)'; c.fillRect(mx - 3, h[3] - 2, 6, 2);
  }
  // gaming on the sofa (Keegan's bug, Dec 13): the controller held in the lap, 11 rows under the chin (the lap and the hands on
  // the sit pictures), a hand on each end and its two buttons blinking with his thumbs, as the code pose draws it (poses.js)
  function lapPad(c, hd, skin, t) {
    var h = hd.head, mx = Math.round((h[0] + h[2]) / 2), y = h[3] + 11, R = function (x, y2, w, hh, col) { c.fillStyle = col; c.fillRect(x, y2, w, hh); };
    R(mx - 3, y, 7, 3, '#3b2430'); R(mx - 2, y + 1, 5, 1, '#5a5056');
    R(mx - 1, y + 1, 1, 1, t % 2 ? '#e46f8b' : '#3b3236'); R(mx + 1, y + 1, 1, 1, t % 2 ? '#3b3236' : '#7fa7a0');
    R(mx - 5, y + 1, 2, 2, skin || '#f2c3a6'); R(mx + 4, y + 1, 2, 2, skin || '#f2c3a6');
  }
  // pose-bath's picture without the bubbles that fall where on(x, y) says no (in the picture's pixels). The bubbles are its
  // light, bluish pixels that aren't skin or hair in the part map. Kept per picture and place (key)
  var FOAM = typeof WeakMap === 'function' ? new WeakMap() : null;
  function foamIn(pic, v, on, key) {
    var W = pic.width, H = pic.height, pm = A.imgOf('pose-bath.' + v + '.parts'); if (!pm || pm.width !== W) return pic;
    var kept = FOAM && FOAM.get(pic); if (kept && kept.key === key) return kept.cv;
    var get = function (im) { var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var x = cv.getContext('2d'); x.drawImage(im, 0, 0); return [cv, x, x.getImageData(0, 0, W, H)]; };
    var a = get(pic), m = get(pm)[2].data, d = a[2].data;
    for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var i = (y * W + x) * 4; if (d[i + 3] && !(m[i] > 127 || m[i + 1] > 127 || m[i + 2] > 127) && d[i + 2] >= d[i] && d[i + 2] > 110 && !on(x + .5, y + .5)) d[i + 3] = 0; }
    a[1].putImageData(a[2], 0, 0); if (FOAM) FOAM.set(pic, { key: key, cv: a[0] }); return a[0];
  }
  // in the bath (pose-bath): the head and bare shoulders over the bubbles, only the skin and hair recolored. Feet of the
  // picture (its anchor) at the water line x, y; clip is the tub's front rim on screen. True when drawn, false for code
  SS.artBath = function (c, who, x, y, o) {
    if (!A.any() || (who !== 'sarah' && who !== 'keegan')) return false;
    var G = SS.G, D = G && G.save && SS.mapWear && SS.mapWear(G, who), v = who + '.map.front'; if (!D || !D.k || !A.has('pose-bath', v)) return false;
    var cs = wearColors(G, who, D), pic = paintPose('pose-bath', v, { skin: cs.skin, hair: cs.hair, hairHi: cs.hairHi }), an = A.anchor('pose-bath', v), X = Math.round(x), Y = Math.round(y);
    var zv = zoomZ() && who + '.zoom.front', zpic = zv && A.has('pose-bath', zv) ? paintPose('pose-bath', zv, { skin: cs.skin, hair: cs.hair, hairHi: cs.hairHi }) : null;
    // the picture's bubbles stay in the tub (Dec 22, broken art 4): any of them off the tub's own picture isn't drawn
    if (o && o.over) { var kz = zpic ? zpic.width / pic.width : 1, on = function (x, y) { x /= kz; y /= kz; return o.over(o.flip ? X + an[0] + 1 - x : X - an[0] + x, Y - an[1] + y); }, fk = o.over.key + '|' + !!o.flip; if (zpic) zpic = foamIn(zpic, zv, on, fk); else pic = foamIn(pic, v, on, fk); }
    c.save();
    if (o && o.clip) { c.beginPath(); c.moveTo(o.clip[0][0], o.clip[0][1]); for (var i = 1; i < o.clip.length; i++) c.lineTo(o.clip[i][0], o.clip[i][1]); c.closePath(); c.clip(); }
    seen(zpic ? 'pose' : 'map-pose');
    if (zpic) drawZoomPic(c, zpic, zpic.width / pic.width, an, X, Y, o && o.flip);   // at zoom (spec 015 part C)
    else if (o && o.flip) { c.translate(X + an[0] + 1, Y - an[1]); c.scale(-1, 1); c.drawImage(pic, 0, 0); } else c.drawImage(pic, X - an[0], Y - an[1]);
    c.restore(); return true;
  };
  // a pair picture (pose-cuddle, pose-bed-pair), each one's top and bottoms from what they wear now; null for code
  SS.artPairPic = function (id) {
    var G = SS.G; if (!A.any() || !G || !G.save || !A.has(id, 'map.front')) return null;
    var W2 = pairWear(G); if (!W2) return null;
    var cs = wearColors(G, 'sarah', W2.sarah), ck = wearColors(G, 'keegan', W2.keegan);
    var cols = { 'sarah-top': cs.top, 'keegan-top': ck.top, 'sarah-bottoms': cs.bottoms, 'keegan-bottoms': ck.bottoms };
    return { im: A.paint(id, 'map.front', cols, {}), an: A.anchor(id, 'map.front'), zim: zoomZ() && A.has(id, 'zoom.front') ? A.paint(id, 'zoom.front', cols, {}) : null };
  };
  // draws a pair picture (artPairPic) with its top left at x, y: its zoom picture at zoom (spec 015 part C), flipped or not
  SS.drawPairPic = function (c, P, x, y, flip, breath) {
    seen(P.zim ? 'pair' : 'map-pair'); var im = P.zim || P.im, w = P.im.width, h = P.im.height; c.imageSmoothingEnabled = false;
    if (breath) im = SS.bedBreath(im, im.width / w);   // asleep together: the slow breath (free animation fixes, Job 5)
    if (flip) { c.save(); c.translate(x + w, y); c.scale(-1, 1); c.drawImage(im, 0, 0, w, h); c.restore(); } else c.drawImage(im, x, y, w, h);
  };
  // a slow breath under the blanket (Job 5): about every 4 seconds the blanket's top rows rise 1 px (k pixels of a picture k
  // times the map's size) for a second and a half. The blanket is the light blue below the pillow; each column's top few blue
  // pixels move up. Kept per picture
  var BREATH = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  SS.bedBreathing = function (t) { return ((t || 0) % 4000) < 1500; };
  SS.bedBreath = function (cv, k) {
    k = Math.max(1, Math.round(k || 1)); var got = BREATH && BREATH.get(cv); if (got && got[k]) return got[k];
    var w = cv.width, h = cv.height, src = cv.getContext('2d').getImageData(0, 0, w, h), d = src.data, out = document.createElement('canvas'); out.width = w; out.height = h;
    var oc = out.getContext('2d'), od = oc.createImageData(w, h); od.data.set(d);
    var blue = function (i) { return d[i + 3] > 127 && d[i + 2] > 140 && d[i + 2] > d[i] + 25 && d[i + 2] >= d[i + 1]; };
    for (var x = 0; x < w; x++) for (var y = Math.floor(h * .4); y < h - 3 * k; y++) {
      if (!blue((y * w + x) * 4)) continue;
      for (var j = 0; j < 3 * k; j++) { var a = ((y + j) * w + x) * 4, b = ((y - k + j) * w + x) * 4; if (y - k + j < 0) continue; for (var q = 0; q < 4; q++) od.data[b + q] = d[a + q]; }
      break;
    }
    oc.putImageData(od, 0, 0); if (BREATH) { if (!got) BREATH.set(cv, got = {}); got[k] = out; }
    return out;
  };
  // ---------- the memory book's portraits (spec 007 part A, Portrait photos; mockups/memory-book-photos-v2, option B) ----------
  // The photo-size pose pictures (art.json "photo" size: the full drawings the map poses were shrunk from), 1:1, recolored like
  // the map poses from what each one wore that day (D: the recipe's saved wear). Their faces are drawn in, so no code face,
  // hat or phone glow goes over them. Only the book asks for the photo size; the map's lookups always ask for map.
  // Returns { im, an } (the anchor: the feet), null when there's no picture (the moment keeps its room shot), or false while
  // the picture is still decoding (try again)
  function photoPic(id, view, colors) {
    if (A.has(id, view)) return { im: paintPose(id, view, colors), an: A.anchor(id, view), view: view };
    return A.src[id + '.' + view] && A.failed.indexOf(id + '.' + view) < 0 ? false : null;
  }
  SS.artPhotoPose = function (id, who, D) {
    var G = SS.G; if (!A.any() || !G || !G.save || !D || (who !== 'sarah' && who !== 'keegan')) return null;
    if (id === 'pose-game' && who === 'sarah') return null;   // game night's controller picture is Keegan's alone
    // Sarah in a dress or a skirt: her skirt picture (Keegan's wear never holds her clothes: SS.herOnly, style.js)
    var body = who === 'sarah' && wearsSkirt(D) && A.list[id] && A.src[id + '.sarah-skirt.photo.front'] ? 'sarah-skirt' : who;
    return photoPic(id, body + '.photo.front', wearColors(G, who, D));
  };
  SS.artPhotoPair = function (id, Ds, Dk) {
    var G = SS.G; if (!A.any() || !G || !G.save || !Ds || !Dk) return null;
    var cs = wearColors(G, 'sarah', Ds), ck = wearColors(G, 'keegan', Dk);
    return photoPic(id, 'photo.front', { 'sarah-top': cs.top, 'keegan-top': ck.top, 'sarah-bottoms': cs.bottoms, 'keegan-bottoms': ck.bottoms });
  };
  // the Style-size figure of Sarah or Keegan in a saved wear (coats, patterns and hats included): { cv, ax, ay } or null
  SS.artStyleFig = function (who, D) {
    var G = SS.G; if (!A.any() || !G || !G.save || !D || !D.outfit) return null;
    var st = SS.artPersonStack(who, D.outfit, SS.lookOf(G, who), SS.hairColors(G, who), 'style', 'front', D.noHat);
    return st ? { cv: st.cv, ax: st.ax, ay: st.ay } : null;
  };
  // her head as she stands on the map, in what she wears, inside a small box (the Find Sarah button, qol.js): her chin sits one
  // row off the bottom, so her whole face always shows and only a tall hat or bun is cut. false when she's code
  SS.artHeadIn = function (c, who, D, x, y, w, h) {
    var G = SS.G; if (!A.any() || !G || !G.save || !D || !D.outfit) return false;
    var st = SS.artPersonStack(who, D.outfit, SS.lookOf(G, who), SS.hairColors(G, who), 'map', 'front', D.noHat); if (!st) return false;
    var b = !st.waiting && headBox(who, 'map.front'); if (!b) return true;   // still decoding: the button stays empty a moment, never code
    var an = A.anchor('head-' + who, 'map.front'), dx = st.ax - an[0], dy = st.ay - an[1];
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.drawImage(st.cv, x + Math.round((w - (b[0] + b[2] + 1)) / 2) - dx, y + h - 2 - b[3] - dy); c.restore(); return true;
  };
  function a0(o) { return o.act && o.act.kind === 'arms' && /^read/.test(o.act.name || '') ? 1 : 0; }   // reading: eyes lowered to the page
  // the map face on a pose picture (Dec 7 pose check): the standing figure's two eyes and mouth, placed on the pose's face
  // box (the skin under the hair); a side pose faces right, so one eye and the corner of the mouth near the front of the
  // face. It blinks like standing. Nothing from behind
  function poseFace(c, who, G, o, hd, side, low) {
    if (side === 'back' || !hd.face) return;
    var f = hd.face, K = who === 'keegan', ey = Math.max(f[1] + 1, f[3] - 4) + low, my = f[3] - 1, R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); };
    var blink = o.t !== undefined && window.StudioRig && StudioRig.blink(o.t, who === 'sarah' ? 3 : 7), eye = blink ? ((SS.lookOf(G, who).skin || [])[1] || '#f2c3a6') : '#3b2430', mouth = K ? '#b86a62' : '#c8707c';
    if (side === 'side') { R(f[2] - 2, ey, 1, 1, eye); if (my > ey + 1) R(f[2] - 1, my, 1, 1, mouth); return; }
    var x0 = f[0] + 2, x1 = f[2] - 2; R(x0, ey, 1, 1, !blink && o.wink ? ((SS.lookOf(G, who).skin || [])[1] || '#f2c3a6') : eye); R(x1, ey, 1, 1, eye);   // a wink: the first eye (Job 7)
    if (my > ey + 1) R(x0 + 1, my, Math.max(1, x1 - x0 - 1), 1, mouth);
    if (!K) { R(x0 - 1, ey + 1, 1, 1, '#f2aaa2'); R(x1 + 1, ey + 1, 1, 1, '#f2aaa2'); }
  }
  // the hat they wear, pasted from the standing map picture onto the pose's head: the standing head's middle (the head
  // picture's box) goes to the pose head's middle. Keegan: its crown to the pose head's top (his short hair hugs the head).
  // Sarah (Keegan's bug, Dec 13: the Santa hat sat over her eyes when she sat): by the top of her head too, the hat's brim (its
  // lowest row over the head's middle) on the pose face's top row, as it sits on her forehead standing, so her bun goes under
  // it; it used to go by the chin, and the pose heads are smaller than the standing one. From behind (no face), by the crown
  // like Keegan's. A side pose wears the front picture (the hats have no side map picture), from behind the back one
  var BRIM = {};
  function hatBrim(id, hv, sb) {   // the lowest drawn row of a hat picture over the standing head's middle three columns
    var k = id + hv + A.version; if (BRIM[k] !== undefined) return BRIM[k];
    var sz = A.size(id, hv), an = A.anchor(id, hv), cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    var c = cv.getContext('2d'); A.draw(c, id, hv, an[0], an[1], {}); var d = c.getImageData(0, 0, sz[0], sz[1]).data, mid = Math.round((sb[0] + sb[2]) / 2), lo = null;
    for (var y = 0; y < sz[1]; y++) for (var x = mid - 1; x <= mid + 1; x++) if (d[(y * sz[0] + x) * 4 + 3] > 128) lo = y;
    return (BRIM[k] = lo === null ? null : lo - an[1]);   // rows from the anchor
  }
  SS.artHatBrim = hatBrim;
  function poseHat(c, who, D, hd, side) {
    var w = D && !D.noHat && D.outfit && D.outfit.hat; if (!w || !w.id || !hd.head) return;
    var hv = layerView(w.id, who, side === 'back' ? 'map.back' : 'map.front'); if (!A.has(w.id, hv) || !A.has('head-' + who, 'map.front')) return;
    var sb = headBox(who, 'map.front'), anH = A.anchor('head-' + who, 'map.front'), h = hd.head;
    var x = Math.round((h[0] + h[2]) / 2 - (sb[0] + sb[2]) / 2) + anH[0], y = h[1] - sb[1] + anH[1];
    var brim = who !== 'keegan' && hd.face && side !== 'back' ? hatBrim(w.id, hv, sb) : null;
    if (brim !== null) y = hd.face[1] - brim;
    var G = SS.G, pp = personPatterns('hat', D.outfit) || {};
    A.draw(c, w.id, hv, x, y, { colors: personColors('hat', D.outfit, SS.lookOf(G, who), SS.hairColors(G, who)), patterns: pp.patterns, patternKey: pp.patternKey });
  }
  // ---------- screens that draw Sarah or Keegan outside the home (cooking, the street, the visitor chat) ----------
  // The same picture-or-code switch as the home: these return true when the picture person was drawn, false for code.
  // At map size, standing or walking, feet at x, y
  SS.artMapAt = function (c, who, x, y, o) {
    var G = SS.G; if (!G || !G.save || !SS.mapWear) return false;
    o = o || {}; var D = SS.mapWear(G, who); if (!D) return false;
    return SS.artMapPerson(c, who, x, y, { pose: o.pose || 'stand', flip: !!o.flip, back: !!o.back, t: o.t, look: D }) !== null;
  };
  // where the neck is on the map picture, for code touches drawn under the chin (the street's winter scarf): pixels above the feet
  SS.artMapNeck = function (who) { var v = 'map.front', b = A.has('head-' + who, v) ? headBox(who, v) : null; return b ? A.anchor('head-' + who, v)[1] - b[3] : null; };
  // the Style-size picture figure, 1:1, in what they wear on the map now (pajamas late at night), feet at x, y. top: place it
  // by the head's top instead (the head's first row at y); returns the box drawn [x, y, w, h] or null for code
  var TOPS = {};
  SS.artStyleAt = function (c, who, x, y, top) {
    var G = SS.G; if (!G || !G.save || !SS.mapWear || !A.any()) return null;
    var D = SS.mapWear(G, who); if (!D || !D.outfit) return null;
    var st = SS.artPersonStack(who, D.outfit, SS.lookOf(G, who), SS.hairColors(G, who), 'style', 'front', D.noHat); if (!st) return null;
    var X = Math.round(x) - st.ax, Y = Math.round(y) - st.ay;
    if (top) { var tp = TOPS[st.cv.width + 'x' + st.cv.height + who]; if (tp === undefined && st.waiting) tp = 0; if (tp === undefined) { tp = 0; var d = st.cv.getContext('2d').getImageData(0, 0, st.cv.width, st.cv.height).data; for (var i = 3; i < d.length; i += 4) if (d[i] > 128) { tp = Math.floor(i / 4 / st.cv.width); break; } TOPS[st.cv.width + 'x' + st.cv.height + who] = tp; } Y = Math.round(y) - tp; }
    c.drawImage(st.cv, X, Y); return [X, Y, st.cv.width, st.cv.height];
  };
  // the Style figure (SS.figure): faces 0 front, 1 side, 2 back, 3 side flipped (the caller flips face 3, as today).
  // Returns a canvas the size of the PixelLab figure (88 x 168) or null for code
  SS.artFigure = function (who, L, o, H, face) {
    SS.artFigWaiting = false; if (!A.any()) return null;
    var st = SS.artPersonStack(who, o, L, H, 'style', face === 2 ? 'back' : face % 2 ? 'side' : 'front', false);
    SS.artFigWaiting = !!(st && st.waiting);
    return st ? st.cv : null;
  };
  // which worn piece is under a tap on the Style picture figure (x, y in the figure's own pixels, face 3 already unflipped):
  // the topmost clothing layer with a drawn pixel there, within 2 px (Dec 9 sweep G 1: the code figure's heights don't fit the
  // 168 px picture). Code extras (glasses, hoops, the claw clip) are found by the face. '' for no piece; null when the
  // person isn't in pictures (the caller uses the code heights)
  SS.artSlotAt = function (who, o, L, face, x, y) {
    if (!A.any() || (who !== 'sarah' && who !== 'keegan') || !o) return null;
    var view = face === 2 ? 'back' : face % 2 ? 'side' : 'front', v = 'style.' + view, an = A.anchor('body-' + who, v);
    var layers = layersOf(who, o, L).filter(function (ly) { return ly.w; }).sort(byRank).reverse();
    for (var r = 0; r <= 2; r++) for (var i = 0; i < layers.length; i++) {
      var ly = layers[i], lv = layerView(ly.id, who, v); if (!A.has(ly.id, lv)) return null;
      var pic = A.paint(ly.id, lv, {}), la = A.anchor(ly.id, lv), px = x - (an[0] - la[0]), py = y - (an[1] - la[1]);
      if (!pic) continue;
      var d = pic.getContext('2d').getImageData(Math.max(0, px - r), Math.max(0, py - r), 2 * r + 1, 2 * r + 1).data;
      for (var k = 3; k < d.length; k += 4) if (d[k] > 128) return ly.slot;
    }
    var hb = A.has('head-' + who, v) ? headBox(who, v) : null;
    if (hb && y >= hb[1] && y <= hb[3] + 4) { var ex = ['glasses', 'ears', 'clip'].filter(function (k2) { return o[k2]; }); if (ex.length) return ex[0]; }
    return '';
  };
  // start decoding a look's pictures before they are drawn (Dec 9 sweep A): its body, head, hair (and hair behind), beard and
  // every worn layer, at these sizes and views (default Style front, side and back). Only these: never the whole wardrobe, so
  // the decode caches stay small (Dec 7 memory fix). Returns true when every one is ready now
  SS.artWarmLook = function (who, o, L, views) {
    if (!A.any() || !o) return true;
    var ready = true;
    (views || ['style.front', 'style.side', 'style.back']).forEach(function (v) {
      layersOf(who, o, L).forEach(function (ly) { if (A.state(ly.id, layerView(ly.id, who, v)) === 0) ready = false; });
      if (o.hair && /\.front$/.test(v) && A.entry(o.hair) && A.state(o.hair, layerView(o.hair, who, v + '.behind')) === 0) ready = false;
    });
    return ready;
  };
  // one piece's own pictures for this person, ahead of wearing it (a card touched in Style)
  SS.artWarmPiece = function (who, id, views) {
    if (!A.any() || !A.entry(id)) return;
    (views || ['style.front', 'style.side', 'style.back']).forEach(function (v) { A.state(id, layerView(id, who, v)); });
  };

  // ---------- real people in pictures (Job 6, Dec 8; PRs #482, #483) ----------
  // A real person's private row can carry an art block naming their picture layers (people.js):
  //   art: { body: 'sarah' | 'man' | 'man-sleeves' | 'slim-w' | 'kid-g' ..., skin: '#hex' (or a SS.SKINS index),
  //          head: 'head-round-w', face: 'face-bright-smile', hair: { id: 'pixie', tint: '#4a3a30', hi: '#9a9a9a' } or { cap: true, tint },
  //          beard: 'beard-short-round', beardTint: '#hex', clothes: { top: { id, sw } or { id, colors: { part: '#hex' } }, ... } }
  // Clothes are wardrobe ids in the outfit's shape; glasses, hoops and the claw clip in clothes stay code extras, as on Sarah.
  // When every layer has a Style picture for that view, they draw as a picture figure; otherwise their code look plays.
  // A face draws over the head it was drawn for (its fits field) in the face slot, instead of the code face; a back view has
  // none. At map size they stay code (the drawn features vanish when shrunk; real people only show at Style size today).
  // Kids: a kid's hair is a kid hairstyle picture (hair: { id: 'kid-bowl' or 'kid-bob', tint }; Dec 8 groups, Job 2), or a
  // short cap in code (hair: { cap: true, tint }): the top of their own head picture down to the brow, in the hair color,
  // with a lighter row for shine.
  var CLOTHES_ON = { sarah: 'sarah', man: 'keegan', 'man-sleeves': 'keegan' };   // the man body wears every keegan-body cloth (#444)
  // would this made person (or guest, or draft) still draw in pictures wearing piece d? true when they're in code anyway, so
  // nothing is hidden from someone the pictures don't cover (Keegan's pick Dec 10 for Style sweep F 1: hide the rest)
  SS.artMadeCanWear = function (G, who, d) {
    if (!A.any() || who === 'sarah' || who === 'keegan' || !SS.rawLookOf) return true;
    var raw = SS.rawLookOf(G, who), art = raw && SS.madeArt(raw, SS.outfitOf(G, who)); if (!art || SS.artRowMissing(art, 0, true)) return true;
    if (SS.CODE_EXTRAS.indexOf(d.slot) >= 0) return true;   // glasses, hoops and the clip are code over any picture
    return SS.fitCan ? SS.fitCan(d.id, CLOTHES_ON[art.body] || art.body) : !!A.entry(d.id);
  };
  function artGender(b) { return /^(sarah|.*-w|.*-g)$/.test(b) ? 'woman' : 'man'; }
  // hair that falls over the eyes on a head (Job 6 item 4: twists and Sarah's curls on the wide woman's head): that
  // combination isn't offered in pictures, so the person keeps their code look. Made people wear them: their eyes go back over
  // the hair (creator fixes, Job 2)
  SS.ART_BROW_CLASH = { 'head-wide-w': ['twists', 'sarah-curls'] };
  function hex2rgb(h) { var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function lighter(h, k) { var c = hex2rgb(h); return '#' + c.map(function (v) { v = Math.round(v + (255 - v) * k); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function artLayers(art, view) {
    var v = 'style.' + view, cb = CLOTHES_ON[art.body] || art.body, o = art.clothes || {}, out = [{ slot: 'body', id: 'body-' + art.body, v: v }];
    SS.WEAR_SLOTS.forEach(function (k) { if (SS.CODE_EXTRAS.indexOf(k) >= 0 || !o[k] || !o[k].id) return; out.push({ slot: k, id: o[k].id, v: cb + '.' + v }); });
    // the grey under-top is a women's and young people's picture: a man with no top goes bare-chested, as Keegan does
    if (!o.dress && !o.top && !/^((slim|sturdy|curvy)-m|man|keegan)/.test(cb)) out.push({ slot: 'under', id: 'under-top', v: cb + '.' + v });
    if (!o.dress && !o.bottom) out.push({ slot: 'under', id: 'under-bottom', v: cb + '.' + v });
    out.push({ slot: 'head', id: art.head, v: v });
    if (art.face && view !== 'back') out.push({ slot: 'face', id: art.face, v: v });
    var h = art.hair || {}; if (h.id && h.id !== 'bald') out.push({ slot: 'hair', id: h.id, v: v });
    if (art.beard) out.push({ slot: 'beard', id: art.beard, v: v });
    return out;
  }
  // why a row's art block can't draw in pictures for this view (or '' when it can): for the checks and the private build
  // listed: ask the art list instead (drawn and switched on, decoded or not, and whatever ?art= says): who waits for their
  // pictures (visitors.js, SS.figureReady) mustn't change with what happens to be decoded yet
  SS.artRowMissing = function (art, face, listed) {
    if (!art || !art.body || !art.head) return 'no body or head';
    var view = face === 2 ? 'back' : face % 2 ? 'side' : 'front', miss = [];
    artLayers(art, view).forEach(function (ly) { if (listed ? !A.list[ly.id] : !A.has(ly.id, ly.v)) miss.push(ly.id + ' ' + ly.v); });
    var fe = art.face && (listed ? A.list[art.face] : A.entry(art.face)); if (art.face && !fe) miss.push(art.face);
    if (fe && fe.fits && fe.fits !== art.head) miss.push(art.face + ' fits ' + fe.fits + ', not ' + art.head);
    var hid = !art.made && art.hair && art.hair.id; if (hid && (SS.ART_BROW_CLASH[art.head] || []).indexOf(hid) >= 0) miss.push(hid + ' covers the eyes on ' + art.head);
    return miss.join(', ');
  };
  var ROWFIG = {}, ROWLAST = {};
  // look: the row's code look (the Creator's shape), which the code extras are drawn from
  // where the code face's canvas (52 x 124) goes on a made person's picture head: [x, y], or null while a head decodes
  SS.artFaceAt = function (art, view) {
    if (view === 'back') return null;
    var ref = artGender(art.body) === 'woman' ? 'sarah' : 'keegan', b0 = headBoxId('head-' + ref, 'style.' + view), b1 = headBoxId(art.head, 'style.' + view), at = FACE_AT[ref][view]; if (!b0 || !b1) return null;
    // the men's made heads look a little further left than Keegan's own: from the front the face goes 5 px left, or the far
    // eye sat under the hair or on the ear (creator fixes, Job 2)
    return [(ref === 'keegan' && view === 'front' ? -5 : 0) + at[0] + Math.round((b1[0] + b1[2] - b0[0] - b0[2]) / 2), at[1] + Math.round((b1[1] + b1[3] - b0[1] - b0[3]) / 2)];
  };
  // ---------- hair never hides an eye (bible, Creator; creator fixes, Job 2) ----------
  // the pixels of a made person's eyes on the picture: the lash line, the white, the iris and the lashes, and 1 px round the
  // iris. They're drawn again over the hair from the face as it was before the hair. A Uint8Array the size of the figure, or null.
  // The ready-made faces' eye rows, measured with their feet line at row 163: [front first, front last, side first, side last]
  var EYE_ROWS = { 'bright-smile': [42, 45, 42, 45], 'big-grin': [24, 26, 25, 26], 'wide-grin': [24, 26, 25, 26], 'blue-eyed-grin': [42, 45, 42, 45], 'easy-smile': [25, 27, 25, 25], gran: [43, 45, 43, 45],
    'warm-smile': [41, 43, 42, 44], laughing: [41, 43, 42, 43], 'smile-lines': [42, 45, 42, 45], grandpa: [25, 26, 25, 26], mischief: [25, 27, 25, 26], 'kid-boy': [76, 78, 77, 78], 'kid-girl': [76, 79, 77, 80],
    'sunny-smile': [42, 45, 42, 45], joyful: [42, 45, 42, 45], 'soft-smile': [42, 45, 42, 45], beaming: [43, 45, 42, 43], dad: [25, 27, 25, 26], friendly: [25, 27, 25, 26], 'ginger-grin': [24, 26, 25, 25], 'kid-boy-2': [76, 78, 77, 78] };
  function eyeMask(art, view, CL, o, H, W, HT, an) {
    var out = new Uint8Array(W * HT), iris = [], x, y, i, n = 0, d, side = view === 'side';
    if (art.face) {   // a ready-made face: in its eye rows, what isn't skin (the dark lines, the white, a blue or green iris)
      var id = art.face, rows = EYE_ROWS[id.replace(/^face-/, '')], v = 'style.' + view;
      var cv = document.createElement('canvas'); cv.width = W; cv.height = HT; A.draw(cv.getContext('2d'), id, v, an[0], an[1], {}); d = cv.getContext('2d').getImageData(0, 0, W, HT).data;
      if (!rows) { var e = canvasEyes(cv); if (!e) return null; e = Math.round(e[1]) + 163 - an[1]; rows = [e - 1, e + 2, e - 1, e + 2]; }
      var y0 = rows[side ? 2 : 0] + an[1] - 163, y1 = rows[side ? 3 : 1] + an[1] - 163;
      for (y = y0; y <= y1; y++) for (x = side ? an[0] - 2 : 0; x < W; x++) {
        i = (y * W + x) * 4; if (d[i + 3] < 128) continue; var sum = d[i] + d[i + 1] + d[i + 2];
        if (sum < 330 || Math.min(d[i], d[i + 1], d[i + 2]) > 205 || d[i + 2] >= d[i] - 8) { out[y * W + x] = 1; n++; if (y > y0) iris.push([x, y]); }
      }
      iris.forEach(function (p) { for (var q = -1; q <= 1; q++) for (var r = -1; r <= 1; r++) if (p[1] + r >= y0 && p[1] + r <= y1) out[(p[1] + r) * W + p[0] + q] = 1; });
      return n ? out : null;
    }
    var at = SS.artFaceAt(art, view); if (!at) return null;
    var src = SS.codeFace(CL, o, H, side ? 1 : 0, 'eyes'), ec = CL.eye.map(hex2rgb); d = src.getContext('2d').getImageData(0, 0, src.width, src.height).data;
    for (y = 0; y < src.height; y++) for (x = 0; x < src.width; x++) {
      i = (y * src.width + x) * 4; if (d[i + 3] < 128) continue; var X = x + at[0], Y = y + at[1]; if (X < 1 || Y < 1 || X >= W - 1 || Y >= HT - 1) continue;
      out[Y * W + X] = 1; n++;
      if (ec.some(function (k) { return k[0] === d[i] && k[1] === d[i + 1] && k[2] === d[i + 2]; })) for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) out[(Y + b) * W + X + a] = 1;
    }
    return n ? out : null;
  }
  SS.artEyeMask = function (art, view, look) { var bid = 'body-' + art.body, sz = A.size(bid, 'style.' + view), h = art.hair || {}, t = h.tint || '#5e4030'; return eyeMask(art, view, codeLook(look, art, view), art.clothes || {}, [h.hi || lighter(t, .25), t], sz[0], sz[1], A.anchor(bid, 'style.' + view)); };   // for the checks
  // the curls and band sit wide of the near cheek, and the wall showed between them: that strip, row by row down the head, is
  // the hair's darkest shade, as if more curls hang behind (creator fixes, Job 2)
  // the long styles leave a thinner one, most of all on men; how many rows past the chin each is filled
  var CHEEK_GAP = SS.CHEEK_GAP = { headband: 9, waves: 1, straight: 1, locs: 1, halfup: 1 };
  function closeCheekGap(c, art, an, tint, more) {
    var b = headBoxId(art.head, 'style.front'); if (!b) return;
    var ha = A.anchor(art.head, 'style.front'), x0 = an[0] - ha[0], y0 = an[1] - ha[1], mid = x0 + ((b[0] + b[2]) >> 1), W = c.canvas.width, y = y0 + b[1], n = b[3] - b[1] + more;
    var im = c.getImageData(0, y, W, n), d = im.data, t = hex2rgb(tint).map(function (v) { return Math.round(v * .5); });
    for (var r = 0; r < n; r++) {
      var x = mid; while (x > 0 && d[(r * W + x) * 4 + 3] > 128) x--;   // left from the face to the first gap
      var e = x; while (e > 0 && d[(r * W + e) * 4 + 3] <= 128) e--;
      if (x <= 0 || e <= 0) continue;   // nothing beyond it: the outside of the hair
      for (; x > e; x--) { var i = (r * W + x) * 4; d[i] = t[0]; d[i + 1] = t[1]; d[i + 2] = t[2]; d[i + 3] = 255; }
    }
    c.putImageData(im, 0, y);
  }
  function keepEyes(c, was, mask) {
    var now = c.getImageData(0, 0, was.width, was.height), a = was.data, b = now.data;
    for (var i = 0; i < mask.length; i++) if (mask[i] && a[i * 4 + 3] > 128) { var j = i * 4; b[j] = a[j]; b[j + 1] = a[j + 1]; b[j + 2] = a[j + 2]; b[j + 3] = a[j + 3]; }
    c.putImageData(now, 0, 0);
  }
  SS.artRowFigure = function (art, face, look) {
    if (!A.any() || SS.artRowMissing(art, face, true)) return null;   // a layer with no picture listed: code
    var view = face === 2 ? 'back' : face % 2 ? 'side' : 'front', k = JSON.stringify(art) + '|' + view + '|' + JSON.stringify(look || null) + '|' + A.version;
    if (ROWFIG[k]) return ROWFIG[k];
    // listed but still decoding: their last picture figure at this view, or an empty one, never a moment of code (Dec 9 sweep A)
    var lk = art.body + '|' + art.head + '|' + view, wait = false, no = false;
    artLayers(art, view).forEach(function (ly) { var st = A.state(ly.id, ly.v); if (st < 0) no = true; else if (!st) wait = true; });
    if (no) return null;
    // a head with no drawn face places the code face by Sarah's or Keegan's head box: that head must have decoded too
    if (!art.face && view !== 'back' && look && !A.state('head-' + (artGender(art.body) === 'woman' ? 'sarah' : 'keegan'), 'style.' + view)) wait = true;
    // so do glasses and hoops, moved by the same head box (first-20-minutes Job 8)
    if (view !== 'back' && SS.CODE_EXTRAS.some(function (k2) { return (art.clothes || {})[k2]; }) && !A.state('head-' + (artGender(art.body) === 'woman' ? 'sarah' : 'keegan'), 'style.' + view)) wait = true;
    if (wait) { if (ROWLAST[lk]) return ROWLAST[lk]; var bl = document.createElement('canvas'); bl.width = SS.ART_FIG_SIZE[0]; bl.height = SS.ART_FIG_SIZE[1]; bl.waiting = true; return bl; }
    var skin = typeof art.skin === 'number' ? SS.SKINS[art.skin][1] : art.skin || SS.SKINS[2][1];
    var h = art.hair || {}, tint = h.tint || '#5e4030', H = [h.hi || lighter(tint, .25), tint], L = { skin: [null, skin], hi: h.hi || null };
    var o = art.clothes || {}, gender = artGender(art.body), bid = 'body-' + art.body, an = A.anchor(bid, 'style.' + view), bs = A.size(bid, 'style.' + view);
    var cv = document.createElement('canvas'); cv.width = bs[0]; cv.height = bs[1]; var c = cv.getContext('2d');
    var hb = 'style.' + view + '.behind', brim = brimRow(o, null, (CLOTHES_ON[art.body] || art.body) + '.style.' + view, an[0], an[1]);
    if (view === 'front' && h.id && A.has(h.id, hb)) drawHairUnder(c, h.id, hb, an[0], an[1], { colors: personColors('hair', o, L, H) }, brim);
    var hood = null;
    artLayers(art, view).sort(byRank).forEach(function (ly) {
      if (ly.slot === 'hair' && hatHides(o, ly.v)) return;
      var pp = personPatterns(ly.slot, o) || {}, cols;
      if (ly.slot === 'body' || ly.slot === 'face') cols = { skin: skin };
      // a bearded head's beard takes the row's own beard color, or stays as drawn (a ginger beard under brown hair): never the
      // hair color (Dec 8 groups prompt, Job 2)
      else if (ly.slot === 'head') { cols = { skin: skin, hair: tint }; if (art.beardTint) cols.beard = art.beardTint; }
      else if (ly.slot === 'beard') cols = { hair: art.beardTint || tint, hi: art.beardTint || H[0] };
      else cols = personColors(ly.slot, o, L, H);
      var off = ly.slot === 'hair' ? hairOffset(ly.id, null, 'style', view, gender) : [0, 0];
      // the eyes as they are before the hair, to go back over it (hats and glasses still go on after)
      var em = ly.slot === 'hair' && view !== 'back' && (art.face || look && (A.entry(art.head) || {}).face !== 'drawn') ? eyeMask(art, view, codeLook(look, art, view), o, H, cv.width, cv.height, an) : null, was = em && c.getImageData(0, 0, cv.width, cv.height);
      if (ly.slot === 'hair') drawHairUnder(c, ly.id, ly.v, an[0] + off[0], an[1] + off[1], { colors: cols, patterns: pp.patterns, patternKey: pp.patternKey }, brim);
      else if (ly.slot === 'top') { hood = { id: ly.id, v: ly.v, x: an[0], y: an[1], opts: { colors: cols, patterns: pp.patterns, patternKey: pp.patternKey } }; drawTopTrimmed(c, ly.id, ly.v, an[0], an[1], hood.opts, coatTrim(o, null, ly.v, an[0], an[1])); }
      else A.draw(c, ly.id, ly.v, an[0] + off[0], an[1] + off[1], { colors: cols, patterns: pp.patterns, patternKey: pp.patternKey });
      if (ly.slot === 'hair' && view === 'front' && CHEEK_GAP[h.id] !== undefined) closeCheekGap(c, art, an, tint, CHEEK_GAP[h.id]);
      if (em) keepEyes(c, was, em);
      if (ly.slot === 'coat') drawHoodOver(c, hood);
      if (ly.slot === 'head' && h.cap) hairCap(c, art, view, an, tint, h.hi);
      // no drawn face (and none in the head picture): the code face from their look, under the hair, placed by how far this
      // head sits from Sarah's (women) or Keegan's (men), whose face points are measured
      if (ly.slot === 'head' && !art.face && view !== 'back' && look && SS.codeFace && !((A.entry(art.head) || {}).face === 'drawn')) {
        var CL0 = codeLook(look, art, view), at0 = SS.artFaceAt(art, view);
        if (at0) c.drawImage(SS.codeFace(CL0, o, H, view === 'side' ? 1 : 0, 'face'), at0[0], at0[1]);
      }
      if (view !== 'back' && look && ly.slot === (art.face ? 'face' : 'head')) facialHair(c, look, art, view, an, H);
    });
    // the code extras (glasses, hoops, the claw clip) at the face point of the body they're nearest
    var ex = SS.CODE_EXTRAS.some(function (k2) { return o[k2]; }), at = FACE_AT[gender === 'woman' ? 'sarah' : 'keegan'][view === 'side' ? 'side' : 'front'];
    if (ex && SS.codeFace && view !== 'back') {
      // moved by how far this head sits from the measured one, and the glasses onto the eyes as on Sarah and Keegan
      // (first-20-minutes Job 8: the placeholder friend's sat on the brow)
      var refW = gender === 'woman' ? 'sarah' : 'keegan', hb0 = headBoxId('head-' + refW, 'style.' + view), hb1 = art.head && headBoxId(art.head, 'style.' + view);
      var off = hb0 && hb1 ? [Math.round((hb1[0] + hb1[2] - hb0[0] - hb0[2]) / 2), Math.round((hb1[1] + hb1[3] - hb0[1] - hb0[3]) / 2)] : [0, 0];
      var fv = view === 'side' ? 1 : 0, CLx = codeLook(look, art, view), fa = !art.face && look && (A.entry(art.head) || {}).face !== 'drawn' ? SS.artFaceAt(art, view) : null;
      if (SS.CODE_EXTRAS.some(function (k2) { return k2 !== 'glasses' && k2 !== 'ears' && o[k2]; })) c.drawImage(SS.codeFace(CLx, without(without(o, 'glasses'), 'ears'), H, fv, 'extras'), at[0] + off[0], at[1] + off[1]);
      if (o.ears) c.drawImage(SS.codeFace(CLx, { ears: o.ears }, H, fv, 'extras'), fa ? fa[0] : at[0] + off[0], fa ? fa[1] : at[1] + off[1]);   // hoops go with the face, the clip with the head
      if (o.glasses) {
        // with a drawn face, from the front, the lenses go on that face's own eyes: the middle of the two lenses on the middle
        // of the picture's eyes (Keegan's bug, Dec 13: on another Creator head the measured Sarah point put them 3 px right of
        // the eyes, across the hair). Otherwise as on Sarah and Keegan (GLASSES_AT)
        var gim = SS.codeFace(CLx, { glasses: o.glasses }, H, fv, 'extras'), pe = art.face && view === 'front' ? faceEyes(art.face, 'style.front') : null;
        var ce = pe ? lensMid(gim) : null;
        if (pe && ce) c.drawImage(gim, Math.round(pe[0] + an[0] - ce[0]), Math.round(pe[1] + an[1] - ce[1]));
        // the code face: the lenses on its own eyes, wherever that face went (creator fixes, Job 2)
        else if (fa) c.drawImage(gim, fa[0], fa[1]);
        else { var gn = GLASSES_AT[refW][view === 'side' ? 'side' : 'front']; c.drawImage(gim, at[0] + off[0] + gn[0], at[1] + off[1] + gn[1]); }
      }
    }
    skinDraw(c, look, art, view, an, skin);
    if (Object.keys(ROWFIG).length > 40) ROWFIG = {};
    return (ROWLAST[lk] = ROWFIG[k] = cv);
  };
  // the middle of the eyes in a drawing: its dark pixels (eyes, brows, a mouth) in bands of rows; the eyes are the bigger of the
  // first two bands (the brows are thinner), the mouth comes after. [x, y] in the drawing's own pixels, null with no dark pixels
  function canvasEyes(cv) {
    if (!cv || !cv.width) return null;
    var w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data, rows = [], bands = [], cur = null;
    for (var y = 0; y < h; y++) { var xs = []; for (var x = 0; x < w; x++) { var i = (y * w + x) * 4; if (d[i + 3] > 128 && d[i] + d[i + 1] + d[i + 2] < 200) xs.push(x); } rows.push(xs); }
    rows.forEach(function (xs, y) { if (xs.length) { if (!cur || cur.y1 !== y - 1) bands.push(cur = { y0: y, y1: y, px: [] }); cur.y1 = y; xs.forEach(function (x) { cur.px.push([x, y]); }); } });
    if (!bands.length) return null;
    var b = bands.length > 1 && bands[1].px.length > bands[0].px.length ? bands[1] : bands[0], sx = 0, sy = 0;
    b.px.forEach(function (q) { sx += q[0]; sy += q[1]; });
    return [sx / b.px.length, sy / b.px.length];
  }
  SS.artCanvasEyes = canvasEyes;
  function lensMid(cv) {   // the middle of what's drawn (the code glasses: two lenses and the bridge)
    var w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { var x = (i / 4) % w, y = Math.floor(i / 4 / w); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return x1 < 0 ? null : [(x0 + x1) / 2, (y0 + y1) / 2];
  }
  SS.artLensMid = lensMid;
  var EYES = {};
  function faceEyes(id, v) {   // a face picture's eyes, from its anchor ([x, y] - anchor), or null while it decodes
    var k = id + v + A.version; if (EYES[k] !== undefined) return EYES[k];
    if (!A.has(id, v)) return null;
    var sz = A.size(id, v), an = A.anchor(id, v), cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    A.draw(cv.getContext('2d'), id, v, an[0], an[1], {}); var e = canvasEyes(cv);
    return (EYES[k] = e ? [e[0] - an[0], e[1] - an[1]] : null);
  }
  SS.artFaceEyes = faceEyes;
  // ---------- facial hair, tattoos and birthmarks in code over a picture person (creator fixes, Job 3) ----------
  function layerData(id, v, x, y, W, HT) { var cv = document.createElement('canvas'); cv.width = W; cv.height = HT; A.draw(cv.getContext('2d'), id, v, x, y, {}); return cv.getContext('2d').getImageData(0, 0, W, HT).data; }
  // how far a ready-made face's mouth is from the custom face's, front [x, y] then side y: women's, men's, and the ones that differ
  var MOUTH_OFF = { w: [-3, 5, 5], m: [2, 2, 4], laughing: [-1, 1, 3], 'blue-eyed-grin': [-3, 3, 5], 'warm-smile': [-2, 4, 5], gran: [0, 5, 5], beaming: [1, 5, 5], 'easy-smile': [2, 3, 4] };
  // stubble, a mustache or a goatee (and any beard with no picture), in the beard's own color or the hair's, only on the head
  function facialHair(c, look, art, view, an, H) {
    var F = look.extras && look.extras.facial; if (!F || !F.s || art.beard) return;
    var at = SS.artFaceAt(art, view), v = 'style.' + view, b = headBoxId(art.head, v); if (!at || !b) return;
    if (art.face) { var mo = MOUTH_OFF[art.face.replace(/^face-/, '')] || MOUTH_OFF[artGender(art.body) === 'woman' ? 'w' : 'm']; at = view === 'side' ? [at[0], at[1] + mo[2]] : [at[0] + mo[0], at[1] + mo[1]]; }
    var W = c.canvas.width, HT = c.canvas.height, head = layerData(art.head, v, an[0], an[1], W, HT), col = F.col || (art.hair && art.hair.tint) || '#5e4030';
    var chin = b[3] + an[1] - A.anchor(art.head, v)[1] - at[1], im = c.getImageData(0, 0, W, HT), d = im.data, x, y, i, k;
    var onHead = function (i) { return head[i + 3] > 128 && head[i] + head[i + 1] + head[i + 2] > 260; };
    if (F.s === 'stubble') {   // soft dots along the jaw, round the chin and over the upper lip: half the skin shows through
      var t = hex2rgb(col), side = view === 'side';
      for (y = side ? 30 : 31; y < chin; y++) for (x = side ? 25 : 11; x < 40; x++) {
        if ((x + y) % 2) continue;
        var lip = side ? x > 30 && y < 32 : y > 31 && y < 34 && x > 19 && x < 31, mouth = side ? x > 30 && y < 35 : y < 37 && x > 18 && x < 32;
        var jaw = side ? y >= 30 + (x - 25) * .7 && y <= 33 + (x - 25) * 1.2 : y >= 33 - (Math.abs(x - 25) - 8) * .5;
        i = ((y + at[1]) * W + x + at[0]) * 4; if (!(lip || jaw && !mouth) || !onHead(i)) continue;
        for (k = 0; k < 3; k++) d[i + k] = Math.round(d[i + k] * .5 + t[k] * .5);
      }
      c.putImageData(im, 0, 0); return;
    }
    var CL = codeLook(look, art, view); CL.extras = { facial: { s: F.s, col: col } };
    var fd = SS.codeFace(CL, {}, H, view === 'side' ? 1 : 0, 'facial'), f = fd.getContext('2d').getImageData(0, 0, fd.width, fd.height).data;
    for (y = 0; y < fd.height; y++) for (x = 0; x < fd.width; x++) {
      var j = (y * fd.width + x) * 4; if (f[j + 3] < 128) continue;
      i = ((y + at[1]) * W + x + at[0]) * 4; if (onHead(i)) for (k = 0; k < 3; k++) d[i + k] = f[j + k];
    }
    c.putImageData(im, 0, 0);
  }
  // the six tattoo spots on each picture body, measured on its front, side and back: [x, y] of the design's top middle, in the
  // order arm, upper, wrist, ankle, neck, shoulder. The arm is the one nearer in the side view, so from behind it's on the right
  var SPOT = ['forearm', 'upper', 'wrist', 'ankle', 'neck', 'shoulder'], SPOTS = {
    'slim-w': { front: [[27, 88], [29, 74], [25, 95], [38, 143], [45, 63], [31, 68]],
      side: [[39, 86], [39, 77], [41, 95], [41, 143], [41, 62], [39, 70]],
      back: [[60, 86], [59, 76], [63, 95], [50, 143], [43, 62], [56, 69]] },
    'sturdy-w': { front: [[27, 88], [28, 73], [24, 95], [38, 143], [45, 63], [30, 68]],
      side: [[38, 86], [38, 77], [40, 95], [41, 143], [41, 62], [38, 70]],
      back: [[62, 86], [61, 76], [64, 95], [50, 143], [43, 62], [57, 69]] },
    'broad-w': { front: [[27, 88], [28, 73], [24, 95], [38, 143], [45, 63], [29, 68]],
      side: [[38, 86], [39, 77], [39, 95], [41, 143], [41, 62], [39, 70]],
      back: [[61, 86], [61, 76], [63, 95], [50, 143], [43, 62], [57, 69]] },
    'slim-m': { front: [[22, 77], [24, 63], [20, 87], [35, 142], [43, 47], [26, 53]],
      side: [[30, 76], [32, 62], [32, 85], [35, 142], [37, 41], [32, 52]],
      back: [[66, 76], [62, 63], [68, 87], [53, 142], [43, 44], [61, 53]] },
    'sturdy-m': { front: [[17, 77], [19, 63], [16, 86], [31, 142], [43, 47], [21, 53]],
      side: [[31, 76], [32, 62], [33, 85], [36, 142], [37, 41], [33, 52]],
      back: [[68, 76], [67, 63], [69, 87], [54, 142], [43, 44], [65, 53]] },
    'curvy-m': { front: [[20, 77], [22, 63], [19, 86], [35, 142], [43, 47], [24, 53]],
      side: [[32, 76], [32, 62], [34, 85], [35, 142], [37, 41], [33, 52]],
      back: [[66, 76], [64, 63], [68, 87], [52, 142], [43, 44], [63, 53]] },
    'kid-g': { front: [[33, 108], [36, 98], [31, 113], [42, 147], [45, 87], [39, 92]],
      side: [[39, 107], [40, 98], [40, 112], [42, 147], [42, 90], [41, 94]],
      back: [[58, 108], [56, 98], [60, 113], [51, 147], [45, 89], [53, 93]] },
    'kid-b': { front: [[33, 108], [35, 98], [31, 113], [42, 147], [45, 87], [39, 92]],
      side: [[41, 107], [41, 98], [41, 112], [42, 147], [43, 90], [41, 94]],
      back: [[58, 107], [56, 97], [60, 113], [50, 147], [45, 88], [53, 93]] },
    'teen-w': { front: [[27, 88], [31, 73], [25, 96], [38, 143], [43, 61], [33, 67]],
      side: [[35, 88], [36, 75], [35, 97], [39, 143], [42, 63], [38, 68]],
      back: [[60, 88], [57, 75], [62, 97], [50, 143], [43, 63], [53, 69]] },
    'teen-m': { front: [[27, 88], [30, 73], [25, 96], [37, 143], [46, 61], [33, 67]],
      side: [[41, 88], [40, 75], [42, 97], [43, 143], [43, 63], [40, 68]],
      back: [[61, 88], [58, 75], [63, 97], [51, 143], [43, 62], [54, 69]] }
  };
  SS.ART_SPOTS = SPOTS;
  // Birthmarks are saved on the code figure (52 x 124). On the face they sit where the code face goes; on the body, as far down and
  // across the picture body as they were on the code one
  function markMap(art) {
    var f = SS.artFaceAt(art, 'front'), b = headBoxId('body-' + art.body, 'style.front'), bk = headBoxId('body-' + art.body, 'style.back'), h = headBoxId(art.head, 'style.front'), hk = headBoxId(art.head, 'style.back'); if (!f || !b || !bk || !h || !hk) return null;
    var cx = (b[0] + b[2]) / 2, sx = (b[2] - b[0]) / 38, sy = (b[3] - b[1]) / 82, seam = f[1] + 38;
    return { to: function (x, y, back) { var p = y < 38 ? [f[0] + x, f[1] + y] : [Math.round(cx + (x - 25) * sx), Math.round(seam + (y - 38) * sy)]; if (back) p[0] = Math.round(y < 38 ? (h[0] + h[2] + hk[0] + hk[2]) / 2 - p[0] : cx + (bk[0] + bk[2]) / 2 - p[0]); return p; },
      from: function (x, y, back) { if (back) x = y < seam ? (h[0] + h[2] + hk[0] + hk[2]) / 2 - x : cx + (bk[0] + bk[2]) / 2 - x; return y < seam ? [Math.round(x - f[0]), Math.round(y - f[1])] : [Math.round(25 + (x - cx) / sx), Math.round(38 + (y - seam) / sy)]; } };
  }
  SS.artMarkMap = markMap;
  // only on skin the clothes, hair and hat leave bare: each pixel must still be the body's or head's own, and not an outline
  function skinDraw(c, look, art, view, an, skin) {
    var X = look && look.extras || {}, tats = X.tattoos || {}, marks = view === 'side' ? [] : X.marks || []; if (!Object.keys(tats).length && !marks.length) return;
    var v = 'style.' + view, W = c.canvas.width, HT = c.canvas.height, bid = 'body-' + art.body, cv = document.createElement('canvas'); cv.width = W; cv.height = HT; var q = cv.getContext('2d');
    A.draw(q, bid, v, an[0], an[1], { colors: { skin: skin } }); A.draw(q, art.head, v, an[0], an[1], { colors: { skin: skin } }); if (art.face && view !== 'back') A.draw(q, art.face, v, an[0], an[1], { colors: { skin: skin } });
    var bare = q.getImageData(0, 0, W, HT).data, rb = layerData(bid, v, an[0], an[1], W, HT), rh = layerData(art.head, v, an[0], an[1], W, HT), im = c.getImageData(0, 0, W, HT), d = im.data;
    var dot = function (x, y, col) {
      if (x < 0 || y < 0 || x >= W || y >= HT) return; var i = (y * W + x) * 4, r = rh[i + 3] > 128 ? rh : rb;
      if (r[i + 3] < 128 || r[i] + r[i + 1] + r[i + 2] < 260 || d[i + 3] < 128) return;
      for (var k = 0; k < 3; k++) if (Math.abs(d[i + k] - bare[i + k]) > 2) return;
      q.fillStyle = col; q.fillRect(x, y, 1, 1);
    };
    q.clearRect(0, 0, W, HT);
    var S = SPOTS[art.body];
    if (S) SPOT.forEach(function (name, n) { var t = tats[name], at = S[view][n]; if (!t) return; (SS.TATTOOS[t.d] || SS.TATTOOS.heart).forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === '#') dot(at[0] - (row.length >> 1) + i, at[1] + j, t.ink || '#3b4a6e'); }); });
    var M = marks.length && markMap(art);
    if (M) marks.forEach(function (mk) { var p = M.to(mk.x, mk.y, view === 'back'); (SS.MARKS[mk.s] || SS.MARKS.dot).forEach(function (row, j) { for (var i = 0; i < row.length; i++) if (row[i] === '#') dot(view === 'back' ? p[0] - i : p[0] + i, p[1] + j, mk.col || '#a8745a'); }); });
    c.drawImage(cv, 0, 0);
  }
  // how far each eye comes back so it stays on the face: [the left one right, the right one left] (the eye spacing slider's far
  // end on a head that looks a little to the side). Measured on the head picture, across the rows the eyes are on
  var HOLD = {};
  function eyeHold(CL, art, view) {
    if (view !== 'front') return null; var tu = CL.tune || {}; if (!(tu.eyeGap > 0)) return null;
    var at = SS.artFaceAt(art, view), v = 'style.front'; if (!at) return null;
    var g = Math.round(tu.eyeGap / 1.5), ey = 24 + Math.round((tu.eyeY || 0) / 1.5), k = art.head + '|' + art.body + '|' + g + '|' + ey + '|' + A.version; if (HOLD[k]) return HOLD[k];
    var W = SS.ART_FIG_SIZE[0], an = A.anchor('body-' + art.body, v), d = layerData(art.head, v, an[0], an[1], W, SS.ART_FIG_SIZE[1]), l = 0, r = 0, mid = at[0] + 25;
    for (var y = ey + at[1]; y < ey + at[1] + 5; y++) {
      var skinAt = function (x) { var i = (y * W + x) * 4; return d[i + 3] > 128 && d[i] + d[i + 1] + d[i + 2] > 260; }, a = mid, b = mid;
      while (skinAt(a - 1)) a--; while (skinAt(b + 1)) b++;
      l = Math.max(l, a + 1 - (at[0] + 17 - g)); r = Math.max(r, at[0] + 32 + g - (b - 1));
    }
    return (HOLD[k] = [Math.max(0, l), Math.max(0, r)]);
  }
  // a code look (the Creator's shape) ready for SS.codeFace; facial hair drawn by a picture beard comes out of it
  function codeLook(look, art, view) {
    var raw = look || {}, CL = {}; for (var lk in raw) CL[lk] = raw[lk];
    CL.skin = SS.SKINS[raw.skin || 0]; CL.eye = SS.EYE_COLORS[raw.eye || 0]; CL.lip = raw.lip !== undefined ? SS.LIP_COLORS[raw.lip] : null;
    if (art && CL.extras && CL.extras.facial) {
      CL.extras = Object.assign({}, CL.extras); delete CL.extras.facial;   // a picture beard, or facialHair above
    }
    if (CL.tune) { CL.tune = Object.assign({}, CL.tune); SS.HIDDEN_SLIDERS.forEach(function (k) { delete CL.tune[k]; }); }
    // a made person's brows: the color she picked, else the hair's dark shade (they were black from the front, whatever the hair;
    // creator fixes, Job 6). An elder looks it: theirs are a little lighter, and the code adds the lines (style.js, L.elder; creator fixes, Job 5)
    if (art && art.made) CL.brow = raw.brow || art.brow;
    if (art && art.made && raw.age === 'elder') { CL.elder = true; CL.brow = lighter(CL.brow, .3); }
    var eh = art && !art.face && eyeHold(CL, art, view); if (eh) CL.eyeHold = eh;
    return CL;
  }
  // ---------- made people in pictures (Job 7, Dec 8) ----------
  // A Creator look and outfit as picture layers (the art block above), or null for code, with SS.madeArtWhy saying why:
  //   body: body-<build>-<w|m> for adults and elders (women: slim, sturdy, broad; men: slim, sturdy, curvy), the young bodies
  //         for kids (kid-g, kid-b) and teens (teen-w, teen-m); the clothes are fitted onto the adult builds (fit.js)
  //   head: head-<shape>-<w|m>; young people head-<shape>-<age> (oval: head-<age>). An adult oval face stays code: its heads
  //         are Sarah's and Keegan's own, with their faces drawn in (a question for Keegan)
  //   face: a drawn face they picked in the Creator (look.drawnFace), else the code face over the blank head
  //   hair: their hairstyle in their shade; kids' and teens' hair is a code cap (no young hairstyles yet)
  //   beard: beard-<short|full|sideburns> on the oval man head, beard-<kind>-<shape> on the others
  // Code: a nonbinary kid or teen, and a young person without a drawn face. Every grown-up is a picture: stubble, a mustache, a
  // goatee, tattoos and birthmarks are drawn over it in code, and the jaw, cheeks, height and build sliders wait (Dec 22, Job 3).
  // the drawn faces (face-*) a look can pick in the Creator: their creator field matches its face shape, gender and age
  // (kids: g or b; elders take the adult faces; teens have none yet). A face that stops matching (a new shape, say) is
  // kept in the save but not drawn, so changing back brings it back
  SS.drawnFaces = function (look) {
    var L = look || {}, g = L.gender || 'woman', age = L.age || 'adult', want = age === 'kid' ? { woman: 'g', man: 'b' }[g] : { woman: 'w', man: 'm' }[g];
    var ag = age === 'kid' ? 'kid' : age === 'teen' ? 'teen' : 'adult', out = [];
    if (!want || !window.SS_ART) return out;
    for (var id in SS_ART.list) { var e = SS_ART.list[id], cr = e.kind === 'face' && e.creator; if (cr && cr.face === (L.face || 'oval') && cr.gender === want && cr.age === ag && SS.ART_ON.indexOf(id) >= 0 && A.has(id, 'style.front')) out.push(id); }
    return out;
  };
  SS.drawnFaceFits = function (look, id) { return !!id && SS.drawnFaces(look).indexOf(id) >= 0; };
  // Keegan, Dec 8: the builds with no body picture borrow the nearest drawn one for now, marked to get their own later
  // (STAND_IN): a curvy woman the broad woman's body, a broad man the sturdy man's, and nonbinary people the women's bodies
  // and heads (slim, sturdy; curvy and broad on the broad body), so every piece suits them
  var BUILD = { woman: { slim: 'slim-w', sturdy: 'sturdy-w', broad: 'broad-w', curvy: 'broad-w' }, man: { slim: 'slim-m', sturdy: 'sturdy-m', curvy: 'curvy-m', broad: 'sturdy-m' },
    nonbinary: { slim: 'slim-w', sturdy: 'sturdy-w', curvy: 'broad-w', broad: 'broad-w' } };
  SS.STAND_IN = { 'woman.curvy': 'broad-w', 'man.broad': 'sturdy-m', 'nonbinary.*': 'women\'s bodies', 'oval adult head': 'head-round-<w|m>' };
  var PIC_BEARDS = { short: 1, full: 1, sideburns: 1 };   // the beards with pictures; stubble, a mustache and a goatee are drawn in code
  SS.madeArt = function (look, o) {
    var L = look || {}, X = L.extras || {}, g = L.gender || 'woman', age = L.age || 'adult', why = '';
    var young = age === 'kid' || age === 'teen', gs = g === 'man' ? 'm' : 'w';
    if (young && g === 'nonbinary') why = 'a nonbinary kid or teen (no young stand-in yet)';
    else if (!young && !BUILD[g][L.build || 'slim']) why = 'build ' + L.build + ' for a ' + g;
    else if (young && !SS.drawnFaceFits(L, L.drawnFace)) why = 'a young face without a drawn face';
    SS.madeArtWhy = why; if (why) return null;
    var shape = L.face || 'oval', yk = age === 'kid' ? (gs === 'm' ? 'kid-b' : 'kid-g') : age === 'teen' ? 'teen-' + gs : null;
    // the oval adult heads are Sarah's and Keegan's own (their faces drawn in), so an oval-faced adult wears the round head
    // (Keegan, Dec 8); beards follow the head they're on
    var hs = !yk && shape === 'oval' ? 'round' : shape;
    var head = yk ? 'head-' + (shape === 'oval' ? '' : shape + '-') + yk : 'head-' + hs + '-' + gs;
    var H = SS.HAIR_SHADES[(o && o.shade) || 0] || SS.HAIR_SHADES[0], hid = o && o.hair;
    var art = { body: yk || BUILD[g][L.build || 'slim'], skin: SS.SKINS[L.skin || 0][1], head: head, face: SS.drawnFaceFits(L, L.drawnFace) ? L.drawnFace : null,
      hair: young ? (SS.KID_HAIR && SS.KID_HAIR[hid] && age === 'kid' ? { id: hid, tint: H[1], hi: H[0] } : { cap: true, tint: H[1] }) : hid && hid !== 'bald' ? { id: hid, tint: H[1], hi: H[0] } : {}, clothes: {}, made: true, brow: H[2] };
    var HL = L.hi !== undefined && L.hi !== null && SS.HAIR_SHADES[L.hi]; if (HL && (art.hair.id || art.hair.cap)) art.hair.hi = HL[1];   // highlights, in the hair pictures' own hi part (creator fixes, Job 6)
    SS.WEAR_SLOTS.forEach(function (k) { if (o && o[k]) art.clothes[k] = o[k]; });
    if (X.facial && PIC_BEARDS[X.facial.s] && g === 'man') { art.beard = 'beard-' + X.facial.s + (hs === 'oval' ? '' : '-' + hs); art.beardTint = X.facial.col || H[1]; }
    return art;
  };
  // a kid's short cap of hair: the head picture's own pixels from its top down to the brow (the face picture's first drawn
  // feature row, less 2; a third of the head without a face), recolored to the hair, outline kept dark
  function hairCap(c, art, view, an, tint, hi) {
    var b = headBoxId(art.head, 'style.' + view); if (!b) return;
    var brow = b[1] + Math.round((b[3] - b[1]) / 3);
    if (art.face && view !== 'back') { var fb = featureTop(art.face, 'style.' + view); if (fb !== null) brow = fb - 2; }
    if (view === 'back') brow = b[1] + Math.round((b[3] - b[1]) * .7);
    var x0 = an[0] - A.anchor(art.head, 'style.' + view)[0], y0 = an[1] - A.anchor(art.head, 'style.' + view)[1];
    var d = c.getImageData(x0 + b[0], y0 + b[1], b[2] - b[0] + 1, Math.max(1, brow - b[1])), px = d.data, w = d.width, hc = hex2rgb(tint), hl = hex2rgb(hi || lighter(tint, .3));
    for (var i = 0; i < px.length; i += 4) {
      if (px[i + 3] < 128 || px[i] + px[i + 1] + px[i + 2] < 150) continue;   // see-through, or the dark outline
      var row = Math.floor(i / 4 / w), cc = row === 1 ? hl : hc; px[i] = cc[0]; px[i + 1] = cc[1]; px[i + 2] = cc[2];
    }
    c.putImageData(d, x0 + b[0], y0 + b[1]);
  }
  var BOXI = {};
  // null while the head picture (or its part map) is still decoding: lazy decoding (engine/art.js) means a picture asked for
  // the first time isn't ready yet. Never cached then, so the box is measured once it has decoded (first-20-minutes Job 1)
  function headBoxId(id, v) {
    var k = id + v + A.version; if (BOXI[k]) return BOXI[k];
    if (!A.has(id, v)) return null;
    var sz = A.size(id, v), an = A.anchor(id, v), cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    var c = cv.getContext('2d'); A.draw(c, id, v, an[0], an[1], {});
    var d = c.getImageData(0, 0, sz[0], sz[1]).data, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128) { var x = (i / 4) % sz[0], y = Math.floor(i / 4 / sz[0]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return (BOXI[k] = [x0, y0, x1, y1]);
  }
  SS.artHeadBox = headBoxId;
  function featureTop(id, v) {   // the first row with a dark drawn pixel (brows, eyes) in a face picture
    var sz = A.size(id, v), an = A.anchor(id, v); if (!sz) return null; var cv = document.createElement('canvas'); cv.width = sz[0]; cv.height = sz[1];
    var c = cv.getContext('2d'); A.draw(c, id, v, an[0], an[1], {}); var d = c.getImageData(0, 0, sz[0], sz[1]).data;
    for (var i = 0; i < d.length; i += 4) if (d[i + 3] > 128 && d[i] + d[i + 1] + d[i + 2] < 300) return Math.floor(i / 4 / sz[0]);
    return null;
  }

  // ---------- cats, neighbors, the street, the title ----------
  // a cat pose picture (Louie and Ralph), as the art thread delivered them: each game pose has its own picture and view, and
  // the extras are drawn into the pose (<cat>-santa-<pose>, <cat>-party-<pose>, ralph-bow-<pose>). The side pictures face
  // right, as the code cats do, and flip the same way. Two things have no picture, so part of the outfit waits (Keegan, Dec 22):
  // curled up, a cat wears no hat, and Ralph in a hat has no bowtie. The party hats are drawn in one color each, Louie's pink (Sarah's birthday)
  // and Ralph's green (Keegan's), so a cat's party picture is used only on the birthday its hat matches.
  var CAT_POSE = { sit: ['sit', 'front'], loaf: ['loaf', 'side'], curl: ['curl', 'top'], flop: ['flop', 'side'], box: ['box', 'front'], walk1: ['walk', 'side', 1], walk2: ['walk', 'side', 3] };
  // a party hat in the other cat's color has its own pictures (<who>-party-<color>-<pose>: Louie's green, Ralph's pink; #479)
  var PARTY = { louie: 'pink', ralph: 'green' };
  // the cat moves already drawn (free animation fixes, Job 1): eating at the bowl and playing with the wand (side), grooming
  // (front), and sitting side-on. They play their loop frames one per beat (4 a second). Kept apart from CAT_POSE, whose every
  // pose has a picture for each hat: these have hats only on the side sit, so a hat is laid on from the sit (CAT_LAYON)
  var CAT_MORE = { eat: ['eat', 'side'], lick: ['lick', 'front'], play: ['play', 'side'], sitside: ['sitside', 'side'] };
  var CAT_LAYON = { side: 'sitside', front: 'sit' };
  function catTime(o) { return o.t !== undefined ? o.t : (typeof performance !== 'undefined' ? performance.now() : 0); }
  SS.artCatKey = function (who, pose, o) {
    var P = CAT_POSE[pose] || CAT_MORE[pose]; if (!P) return null; o = o || {};
    // no picture has a hat on a curled-up cat: the plain curl, or Ralph's bowtie curl (Keegan, Dec 22: never a code cat)
    if (o.hat && pose === 'curl') { var plain = {}; for (var q in o) if (q !== 'hat') plain[q] = o[q]; o = plain; }
    var extra = o.hat === true ? 'santa-' : o.hat && o.hat === PARTY[who] ? 'party-' : o.hat ? 'party-' + o.hat + '-' : '';
    if (o.bow && who === 'ralph' && extra === '') extra = 'bow-';   // no picture has both: the hat shows, and the bowtie is back when it comes off
    var id = who + '-' + extra + P[0], e = A.entry(id), lay = null;
    // a new move with no picture in this hat: the plain picture, with the hat (or bow) from the sit picture laid on its head
    if (!e && extra && CAT_MORE[pose]) { var ref = CAT_LAYON[P[1]], rid = who + '-' + extra + ref, pid = who + '-' + ref; id = who + '-' + P[0]; e = A.entry(id); if (!e || !A.has(rid, P[1]) || !A.has(pid, P[1])) return null; lay = { id: rid, pid: pid, view: P[1] }; }
    if (!e) return null;
    var f = P[2] || 0, t = catTime(o);
    // walking: the loop frames in order (f1, f2, f3, f4, then f1 again), one per walk beat (o.step, counted by distance in agents.js;
    // Keegan, Dec 12). Without a step, walk1 and walk2 are f1 and f3 as before
    if (P[0] === 'walk' && e.frames && e.loop && o.step !== undefined) { var wl = e.loop, wn = wl[1] - wl[0] + 1; f = wl[0] + ((Math.floor(o.step) % wn) + wn) % wn; }
    if (CAT_MORE[pose] && e.frames && e.loop) { var ml = e.loop; f = ml[0] + Math.floor(t / 250) % (ml[1] - ml[0] + 1); }   // eat, groom, play: round the loop, one frame a beat
    // Ralph's bare flop: with o.since (when he flopped) it plays its loop once and holds the last frame (free animation fixes,
    // Job 1); without, it wiggles round the loop as before. A dressed flop is one picture (Finish-art Job 1)
    if (pose === 'flop' && e.frames && e.loop) { var lp = e.loop; f = o.since !== undefined ? Math.min(lp[1], lp[0] + Math.max(0, Math.floor((t - o.since) / 250))) : lp[0] + Math.floor(t / 260) % (lp[1] - lp[0] + 1); }
    var view = P[1] + (e.frames ? '.f' + Math.min(f, e.frames - 1) : '');
    return A.has(id, view) ? (lay ? { id: id, view: view, lay: lay } : { id: id, view: view }) : null;
  };
  // what the game draws a cat in: every pose, bare, in the Santa hat, in either party hat, Ralph in his bowtie. Not drawn, so
  // never missing: a hat on the curl (the plain curl), and Ralph's hat and bowtie together (the hat). Returns the missing ids
  SS.CAT_HATS = [false, true, 'pink', 'green'];
  SS.catArtMissing = function (list) {
    var out = [], has = function (id) { return !!(list ? list[id] : A.entry(id)); };
    ['louie', 'ralph'].forEach(function (who) { Object.keys(CAT_POSE).forEach(function (pose) {
      var P = CAT_POSE[pose];
      SS.CAT_HATS.forEach(function (hat) { [false, true].forEach(function (bow) {
        if (bow && who !== 'ralph') return; if (hat && pose === 'curl') return; if (hat && bow) return;
        var extra = hat === true ? 'santa-' : hat === PARTY[who] ? 'party-' : hat ? 'party-' + hat + '-' : bow ? 'bow-' : '';
        var id = who + '-' + extra + P[0]; if (!has(id) && out.indexOf(id) < 0) out.push(id);
      }); });
    }); });
    return out;
  };
  // the top of a cat's head in a picture, from its anchor: the highest drawn pixel at the front (the right part of a side
  // picture, which faces right; the middle of a front one). A laid-on hat goes from one picture's head to the other's
  var HEADS = {};
  function catHead(id, view, side) {
    var key = id + '.' + view; if (HEADS[key]) return HEADS[key];
    var cv = A.paint(id, view, {}); if (!cv) return null;
    var w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data, an = A.anchor(id, view), x0 = Math.floor(w * (side ? .55 : .25)), x1 = Math.ceil(w * (side ? 1 : .75));
    for (var y = 0; y < h; y++) { var sx = 0, n = 0; for (var x = x0; x < x1; x++) if (d[(y * w + x) * 4 + 3] > 127) { sx += x; n++; } if (n) return (HEADS[key] = [Math.round(sx / n) - an[0], y - an[1]]); }
    return null;
  }
  // the hat (or bow) alone from a dressed sit picture, by its colors: the sit pictures were drawn one by one, so the plain and
  // the dressed fur don't match pixel for pixel. Hat colors are the saturated reds, pinks, greens and yellows (not the orange
  // and brown of fur); the white trim and the outline count where they touch the hat. On the dressed picture's own canvas
  var HATONLY = {};
  function hatOnly(id, view) {
    var key = id + '.' + view; if (HATONLY[key] !== undefined) return HATONLY[key];
    var src = A.paint(id, view, {}); if (!src) return null;
    var w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data, on = new Uint8Array(w * h), i, x, y;
    function hue(q) { var r = d[q], g = d[q + 1], b = d[q + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), c = mx - mn; if (c < 60) return -1; var hh = mx === r ? ((g - b) / c) % 6 : mx === g ? (b - r) / c + 2 : (r - g) / c + 4; hh *= 60; return hh < 0 ? hh + 360 : hh; }
    for (i = 0; i < w * h; i++) { var q = i * 4; if (d[q + 3] < 128) continue; var hh = hue(q); if (hh >= 0 && (hh < 14 || hh > 290 || (hh > 75 && hh < 175) || (hh > 46 && hh < 64 && d[q] > 200))) on[i] = 1; }
    // only the biggest patch of hat colors (8 neighbors): a few reddish fur pixels on Ralph are not the hat
    var lab = new Int32Array(w * h), best = 0, bestN = 0, nl = 0;
    for (i = 0; i < w * h; i++) if (on[i] && !lab[i]) { nl++; var st = [i], cnt = 0; lab[i] = nl;
      while (st.length) { var u = st.pop(), ux = u % w, uy = (u - ux) / w; cnt++;
        for (var oy = -1; oy <= 1; oy++) for (var ox = -1; ox <= 1; ox++) { var vx = ux + ox, vy = uy + oy, v = vy * w + vx; if (vx < 0 || vy < 0 || vx >= w || vy >= h || !on[v] || lab[v]) continue; lab[v] = nl; st.push(v); } }
      if (cnt > bestN) { bestN = cnt; best = nl; } }
    for (i = 0; i < w * h; i++) if (on[i] && lab[i] !== best) on[i] = 0;
    for (var pass = 0; pass < 2; pass++) {   // the white trim and the dark outline next to the hat, twice for a trim two pixels deep
      var add = [];
      for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; var q2 = i * 4; if (on[i] || d[q2 + 3] < 128) continue;
        var lum = d[q2] + d[q2 + 1] + d[q2 + 2], white = lum > 650, dark = lum < 200; if (!white && !dark) continue;
        var near = (x > 0 && on[i - 1] === 1) || (x < w - 1 && on[i + 1] === 1) || (y > 0 && on[i - w] === 1) || (y < h - 1 && on[i + w] === 1); if (near) add.push(i); }
      add.forEach(function (k) { on[k] = 1; });
    }
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d'), out = c.createImageData(w, h), n = 0;
    for (i = 0; i < w * h; i++) if (on[i]) { for (var k = 0; k < 4; k++) out.data[i * 4 + k] = d[i * 4 + k]; n++; }
    c.putImageData(out, 0, 0);
    return (HATONLY[key] = n ? cv : null);
  }
  // the hat laid on (k.lay): the hat alone from the dressed sit, moved from the sit's head to this picture's head. Returns
  // [canvas, anchor] for drawZoomPic at scale 1, or null
  function layHat(k) {
    var L = k.lay, hat = hatOnly(L.id, L.view); if (!hat) return null;
    var side = L.view === 'side', a = catHead(k.id, k.view, side), b = catHead(L.pid, L.view, side), da = A.anchor(L.id, L.view); if (!a || !b) return null;
    return [hat, [da[0] - (a[0] - b[0]), da[1] - (a[1] - b[1])]];
  }
  // the hat (or bow) alone from a dressed cat's map picture, on the plain picture's canvas at its anchor: the pixels that differ
  // from the plain picture where the two line up (the box, curl and flop: a few pixels each), else the pixels in colors the plain
  // picture never uses (the party walks, drawn on their own). Kept per pair of pictures
  var HATS = {};
  function catHat(k, pk) {
    var key = k.id + '.' + k.view + '|' + pk.view; if (HATS[key] !== undefined) return HATS[key];
    var hp = A.paint(k.id, k.view, {}), pp = A.paint(pk.id, pk.view, {}); if (!hp || !pp) return null;
    var ha = A.anchor(k.id, k.view), pa = A.anchor(pk.id, pk.view), hw = hp.width, hh = hp.height, pw = pp.width, ph = pp.height;
    var hd = hp.getContext('2d').getImageData(0, 0, hw, hh).data, pd = pp.getContext('2d').getImageData(0, 0, pw, ph).data;
    var same = hw === pw && hh === ph && ha[0] === pa[0] && ha[1] === pa[1], diff = 0, pal = {};
    for (var i = 0; i < pd.length; i += 4) if (pd[i + 3] > 127) pal[(pd[i] << 16) | (pd[i + 1] << 8) | pd[i + 2]] = 1;
    if (same) for (i = 0; i < hd.length; i += 4) if (hd[i] !== pd[i] || hd[i + 1] !== pd[i + 1] || hd[i + 2] !== pd[i + 2] || hd[i + 3] !== pd[i + 3]) diff++;
    var byDiff = same && diff <= 40, cv = document.createElement('canvas'); cv.width = pw; cv.height = ph;
    var c = cv.getContext('2d'), out = c.createImageData(pw, ph), o = out.data, n = 0;
    for (var y = 0; y < hh; y++) for (var x = 0; x < hw; x++) {
      var q = (y * hw + x) * 4; if (hd[q + 3] < 128) continue;
      var on = byDiff ? (hd[q] !== pd[q] || hd[q + 1] !== pd[q + 1] || hd[q + 2] !== pd[q + 2] || hd[q + 3] !== pd[q + 3]) : !pal[(hd[q] << 16) | (hd[q + 1] << 8) | hd[q + 2]];
      var X = x - ha[0] + pa[0], Y = y - ha[1] + pa[1]; if (!on || X < 0 || Y < 0 || X >= pw || Y >= ph) continue;
      var t = (Y * pw + X) * 4; o[t] = hd[q]; o[t + 1] = hd[q + 1]; o[t + 2] = hd[q + 2]; o[t + 3] = hd[q + 3]; n++;
    }
    c.putImageData(out, 0, 0);
    return (HATS[key] = n ? cv : null);
  }
  SS.artCat = function (c, who, pose, x, y, o) {
    var k = SS.artCatKey(who, pose, o); if (!k) return false;
    c.fillStyle = 'rgba(90,45,40,.25)'; c.beginPath(); var sz = A.size(k.id, k.view); c.ellipse(x, y, sz[0] * .38, 3, 0, 0, 7); c.fill();
    // at 2x and 3x zoom: the zoom picture from the 64 px drawing (spec 015 part D); a stamped hat or bow has none: the map picture
    var e = A.entry(k.id), zv = zoomZ() && e && e.zoom ? 'zoom.' + k.view : null;
    if (k.lay) {   // a new move with the hat laid on: the plain picture (its zoom one at 2x and 3x), then the hat over the head
      var lh = layHat(k), X = Math.round(x), Y = Math.round(y);
      if (zv && A.has(k.id, zv)) { seen('cat'); drawZoomPic(c, A.paint(k.id, zv, {}), 2, A.anchor(k.id, k.view), X, Y, o.flip); }
      else { seen('map-cat'); A.draw(c, k.id, k.view, x, y, { flip: o.flip }); }
      if (lh) { seen('cat-layhat'); drawZoomPic(c, lh[0], 1, lh[1], X, Y, o.flip); }
      return true;
    }
    if (zv && A.has(k.id, zv)) { seen('cat'); drawZoomPic(c, A.paint(k.id, zv, {}), 2, A.anchor(k.id, k.view), Math.round(x), Math.round(y), o.flip); return true; }
    // a stamped hat or bow (part D3, Claude default): the plain pose's zoom picture with the map hat laid on top, scaled up
    var pk = zoomZ() && k.id !== who + '-' + (CAT_POSE[pose] || CAT_MORE[pose] || [''])[0] ? SS.artCatKey(who, pose, { t: o.t, step: o.step, since: o.since }) : null, pe = pk && A.entry(pk.id), hat = pe && pe.zoom && A.has(pk.id, 'zoom.' + pk.view) && catHat(k, pk);
    if (hat) { seen('cat-hat'); var pa = A.anchor(pk.id, pk.view); drawZoomPic(c, A.paint(pk.id, 'zoom.' + pk.view, {}), 2, pa, Math.round(x), Math.round(y), o.flip); drawZoomPic(c, hat, 1, pa, Math.round(x), Math.round(y), o.flip); return true; }
    seen('map-cat'); A.draw(c, k.id, k.view, x, y, { flip: o.flip });
    return true;
  };
  // a petted cat (Pet and Treat; free animation fixes, Job 2): its sit picture, hat and bow kept, with the head rows moved a
  // pixel toward her hand (o.lean), the happy shut eyes (o.happy) and the lick (o.lick) drawn in code at the picture's eye and
  // mouth points (art.json face, measured once from each sit picture). A picture with no face points is drawn with no eye
  // change. False when there is no sit picture: the code cat (SS.catPose) then
  var PETCV = null;
  SS.artCatPet = function (c, who, x, y, o) {
    o = o || {}; var k = SS.artCatKey(who, 'sit', o); if (!k) return false;
    var sz = A.size(k.id, k.view), an = A.anchor(k.id, k.view), z = SS.ZOOM > 1 ? SS.ZOOM : 1, fl = o.flip ? -1 : 1;
    var ox = sz[0] + 4, oy = an[1] + 4, W = sz[0] * 2 + 8, H = sz[1] + 10;
    if (!PETCV) PETCV = document.createElement('canvas');
    var cv = PETCV; if (cv.width < W * z || cv.height < H * z) { cv.width = Math.max(cv.width, W * z); cv.height = Math.max(cv.height, H * z); }
    var q = cv.getContext('2d'); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, cv.width, cv.height); q.imageSmoothingEnabled = false; q.setTransform(z, 0, 0, z, 0, 0);
    SS.cat(q, who, ox, oy, { pose: 'sit', flip: o.flip, hat: o.hat, bow: o.bow, t: o.t });
    var face = ((A.entry(k.id) || {}).face || {})[k.view], X0 = ox - an[0], px = function (u, w) { return o.flip ? ox + an[0] - u - (w - 1) : X0 + u; };
    if (face && o.happy) {   // shut, happy eyes: the eye filled with the fur just above it, and a dark line along its bottom
      var e = A.entry(k.id), zv = z > 1 && e.zoom && A.has(k.id, 'zoom.' + k.view) ? 'zoom.' + k.view : null, pic = A.paint(k.id, zv || k.view, {}), m = zv ? 2 : 1, pd = pic && pic.getContext('2d');
      face.eyes.forEach(function (ey) {
        var fur = pd ? pd.getImageData(Math.round((ey[0] + ey[2] / 2) * m), Math.max(0, (ey[1] - 1) * m), 1, 1).data : null;
        q.fillStyle = fur && fur[3] > 127 ? 'rgb(' + fur[0] + ',' + fur[1] + ',' + fur[2] + ')' : '#8a7f86'; q.fillRect(px(ey[0], ey[2]), oy - an[1] + ey[1], ey[2], ey[3]);
        q.fillStyle = '#2d2326'; q.fillRect(px(ey[0], ey[2]), oy - an[1] + ey[1] + ey[3] - 1, ey[2], 1);
      });
    }
    if (face && o.lick) { q.fillStyle = '#e2828f'; q.fillRect(px(face.mouth[0], 2), oy - an[1] + face.mouth[1], 2, 1); }
    // the head rows (down to two rows under the mouth) lean toward her hand; the body stays put
    var neck = oy - an[1] + (face ? face.mouth[1] + 2 : Math.round(sz[1] * .45)), lean = Math.round(o.lean || 0) * fl, dx = Math.round(x) - ox, dy = Math.round(y) - oy;
    c.drawImage(cv, 0, 0, W * z, neck * z, dx + lean, dy, W, neck);
    c.drawImage(cv, 0, neck * z, W * z, (H - neck) * z, dx, dy + neck, W, H - neck);
    seen('cat-pet');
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
  // touches drawn over a scene picture in their season (studio PR #446: the lemon wreath and sunflowers from Sarah's real summer
  // porch). Each touch names where it goes: "title" (over the title street, its anchor on title.at in the picture's own pixels)
  // or "street" (over a house's picture, street.home, at street.at). The scene picture is drawn with its anchor at x, y.
  SS.artTouches = function (c, where, scene, view, x, y, season) {
    var an = A.has(scene, view) && A.anchor(scene, view); if (!an) return 0; var n = 0;
    A.ids('prop').forEach(function (id) {
      var e = A.entry(id), w = e && e[where]; if (!w || !w.at || w.season !== season || !A.has(id, 'one')) return;
      if (w.holiday && !(SS.inSeason && SS.inSeason(w.holiday, SS.now ? SS.now() : new Date()))) return;   // a title holiday touch: only in its holiday's season days (Dec 8 bug round, Job 1)
      if (where === 'street' && w.home !== scene && 'street-' + String(w.home).replace(/^home-/, '') !== scene) return;
      A.draw(c, id, 'one', x - an[0] + w.at[0], y - an[1] + w.at[1], {}); n++;
    });
    return n;
  };
  // a scene picture (a house, a street tree, a lamp, a bench, a lot fence) at its anchor; colors tints its named parts (glass,
  // leaves). Black in their part maps has no name, so it stays as drawn, like fixed (the engine keeps any unnamed color)
  SS.artScene = function (c, id, x, y, flip, colors) { if (!A.has(id, 'one')) return false; A.draw(c, id, 'one', x, y, { flip: flip, colors: colors || undefined }); return true; };
  SS.artHas = function (id) { return A.has(id, 'one'); };
  SS.artTop = function (id) { var an = A.anchor(id, 'one'); return an ? an[1] : 0; };
})();
