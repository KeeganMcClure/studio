// Sarah's Sim: the other three neighbors' stories and sets (spec 008, part B; bible, Visitors, The block). Dot's is in
// visitors.js; this adds Marco and Jules, Priya (with Biscuit) and Theo to the same cast, with the same four beats:
// visits 1 to 3 are a chat and a story gig (250 coins), visit 2's gig unlocks the first piece of their set, visit 4 asks for
// their home (one big gig, 600), and when it's done the rest of the set unlocks. The chat lines are a Claude draft from the
// bible's beats. Outfit gigs dress them on the Style screen (visitors.js, SS.startOutfitGig).
(function () {
  var INK = 'rgba(59,36,48,.85)';
  function add(def) { def.parts = def.parts || []; def.swatches = def.swatches || [{}]; def.spots = def.spots || []; SS.CATALOG.push(def); SS.DEF[def.id] = def; return def; }
  function R(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function E(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, Math.max(.5, rx), Math.max(.5, ry), 0, 0, 7); c.fill(); }
  function legs(M, u0, v0, u1, v1, s, h, part) { [[u0, v0], [u1 - s, v0], [u0, v1 - s], [u1 - s, v1 - s]].forEach(function (q) { M.box(q[0], q[1], s, s, h, 0, part, { hi: false }); }); }

  // ---------- Marco and Jules: soft nursery ----------
  add({ id: 'crib', name: 'Crib', tab: 'beds', set: 'marco-jules', w: 2, d: 1, kind: 'floor', h: 30, price: 340,
    parts: [['wood', 'wood'], ['sheet', 'fab']], swatches: [{ wood: '#fff1e2', sheet: '#bfe3ef' }, { wood: '#cf9d68', sheet: '#fde3ea' }, { wood: '#9cc1b6', sheet: '#fff6ea' }, { wood: '#e6d3b0', sheet: '#f3d38a' }],
    draw: function (M) {
      M.shadow(.05, .1, 1.9, .8);
      legs(M, .08, .12, 1.92, .88, .07, 26, 'wood');
      M.box(.1, .14, 1.8, .72, 4, 8, 'wood'); M.box(.14, .18, 1.72, .64, 3, 12, 'sheet');
      M.box(.08, .12, 1.84, .05, 2, 26, 'wood'); M.box(.08, .83, 1.84, .05, 2, 24, 'wood');
      M.spr(1, .85, 12, function (c) { for (var u = .2; u < 1.85; u += .14) { var a = M.p(u, .86, 0), b = M.p(u, .86, 12); R(c, a[0], b[1], 1, a[1] - b[1], M.ramp('wood')[2]); } }, [1, 14]);
      if (M.props()) M.spr(1.5, .5, 15, function (c, x, y) { E(c, x, y - 3, 3, 3, '#c9a27a'); E(c, x - 2, y - 6, 1.5, 1.5, '#c9a27a'); E(c, x + 2, y - 6, 1.5, 1.5, '#c9a27a'); R(c, x - 1, y - 3, 1, 1, INK); R(c, x + 1, y - 3, 1, 1, INK); }, [.1, 8]);
    } });
  add({ id: 'baby-mobile', name: 'Mobile', tab: 'wall', set: 'marco-jules', w: 1, d: .3, kind: 'wall', mount: 30, h: 30, price: 120, moves: 'sway', anim: 24,
    parts: [['arm', 'wood']], swatches: [{ arm: '#fff1e2' }, { arm: '#cf9d68' }, { arm: '#9cc1b6' }, { arm: '#e46f8b' }],
    draw: function (M, t) {
      M.box(.45, 0, .1, .25, 2, 26, 'arm');
      M.spr(.5, .3, 26, function (c, x, y) {
        var sw = Math.sin((t || 0) / 4) * 2; R(c, x - 8, y, 16, 1, M.ramp('arm')[1]);
        [[-8, 10, '#f3d38a', 'star'], [0, 14, '#fff6ea', 'cloud'], [8, 9, '#bfe3ef', 'moon']].forEach(function (q) { var px = x + q[0] + sw * (q[0] ? 1 : -1) * .5; R(c, px, y, 1, q[1], 'rgba(59,36,48,.4)'); if (q[3] === 'cloud') { E(c, px, y + q[1] + 2, 4, 2, q[2]); E(c, px - 2, y + q[1] + 1, 2, 2, q[2]); } else { R(c, px - 2, y + q[1], 4, 4, q[2]); R(c, px - 1, y + q[1] - 1, 2, 6, q[2]); } });
      }, [.3, 20]);
    } });
  add({ id: 'rocking-chair', name: 'Rocking chair', tab: 'seating', set: 'marco-jules', w: 1, d: 1, kind: 'floor', h: 36, price: 260, use: 'chair', seat: 13, nap: true,
    parts: [['wood', 'wood'], ['cushion', 'fab']], swatches: [{ wood: '#fff1e2', cushion: '#bfe3ef' }, { wood: '#8e5a37', cushion: '#f39bb0' }, { wood: '#cf9d68', cushion: '#f3d38a' }, { wood: '#9cc1b6', cushion: '#fff6ea' }],
    draw: function (M) {
      M.shadow(.15, .1, .7, .8);
      [.18, .76].forEach(function (u) { M.spr(u + .03, .5, 0, function (c) { var a = M.p(u, .05, 2), b = M.p(u, .95, 2), m = M.p(u, .5, -2); c.strokeStyle = M.ramp('wood')[2]; c.lineWidth = 2; c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1] + 4, b[0], b[1]); c.stroke(); c.lineWidth = 1; }, [.5, 4]); });
      legs(M, .18, .2, .82, .8, .06, 12, 'wood');
      M.box(.16, .2, .68, .62, 3, 12, 'wood'); M.box(.2, .24, .6, .54, 2, 15, 'cushion');
      M.box(.16, .16, .68, .08, 22, 14, 'wood');
      M.spr(.5, .2, 18, function (c, x, y) { for (var k = -2; k <= 2; k++) R(c, x + k * 3, y - 14, 1, 14, M.ramp('wood')[2]); }, [.35, 16]);
    } });
  add({ id: 'cloud-rug', name: 'Cloud rug', tab: 'rugs', set: 'marco-jules', w: 2, d: 2, kind: 'rug', h: 1, price: 160,
    parts: [['rug', 'fab']], swatches: [{ rug: '#fff6ea' }, { rug: '#bfe3ef' }, { rug: '#fde3ea' }, { rug: '#f3e6d6' }],
    draw: function (M) {
      M.spr(1, 1, 0, function (c) {
        var Rr = M.ramp('rug');
        [[1, 1, 18, 9], [.55, .9, 10, 6], [1.45, 1.05, 11, 6], [1, .6, 10, 5], [1.05, 1.4, 11, 5]].forEach(function (q) { var p = M.p(q[0], q[1], 1); E(c, p[0], p[1] + 1, q[2], q[3], 'rgba(59,36,48,.18)'); });
        [[1, 1, 18, 9], [.55, .9, 10, 6], [1.45, 1.05, 11, 6], [1, .6, 10, 5], [1.05, 1.4, 11, 5]].forEach(function (q) { var p = M.p(q[0], q[1], 1); E(c, p[0], p[1], q[2], q[3], Rr[1]); });
        var t = M.p(.9, .8, 1); E(c, t[0], t[1], 6, 2, Rr[0]);
      }, [1, 2]);
    } });

  // ---------- Theo: artist loft ----------
  add({ id: 'loft-easel', name: 'Studio easel', tab: 'decor', set: 'theo', w: 1, d: 1, kind: 'floor', h: 58, price: 220,
    parts: [['wood', 'wood']], swatches: [{ wood: '#cf9d68' }, { wood: '#8e5a37' }, { wood: '#fff1e2' }, { wood: '#3b3236' }],
    draw: function (M) {
      M.eshadow(.5, .55, 9);
      M.spr(.5, .5, 0, function (c, x, y) {
        var W = M.ramp('wood');
        SS.line(c, [x - 8, y], [x - 1, y - 54], W[2]); SS.line(c, [x + 8, y], [x + 1, y - 54], W[2]); SS.line(c, [x, y + 2], [x, y - 50], W[1]);
        R(c, x - 11, y - 20, 22, 2, W[1]);
        R(c, x - 10, y - 46, 20, 26, '#fff6ea'); c.strokeStyle = INK; c.strokeRect(x - 10.5, y - 46.5, 21, 27);
        E(c, x - 3, y - 36, 5, 4, '#7fa7a0'); E(c, x + 4, y - 30, 4, 3, '#e46f8b'); R(c, x - 8, y - 26, 16, 3, '#f3d38a');
      }, [.3, 58]);
    } });
  add({ id: 'splatter-rug', name: 'Paint-splattered rug', tab: 'rugs', set: 'theo', w: 2, d: 2, kind: 'rug', h: 1, price: 130,
    parts: [['rug', 'fab']], swatches: [{ rug: '#f3e6d6' }, { rug: '#e6d3b0' }, { rug: '#d6e4f3' }, { rug: '#3b3236' }],
    draw: function (M) {
      var r = M.box(.1, .1, 1.8, 1.8, 1, 0, 'rug');
      M.on(r, function (c) { var cols = ['#e46f8b', '#7fa7a0', '#f3d38a', '#4f6a9e', '#e8862e']; for (var i = 0; i < 14; i++) { var p = M.p(.25 + ((i * 37) % 15) / 10, .25 + ((i * 53) % 15) / 10, 1); E(c, p[0], p[1], 1.5 + (i % 3), 1 + (i % 2), cols[i % 5]); } });
    } });
  add({ id: 'hanging-gallery', name: 'Hanging gallery wall', tab: 'wall', set: 'theo', w: 2, d: .12, kind: 'wall', mount: 20, h: 34, price: 240,
    parts: [['frames', 'wood']], swatches: [{ frames: '#2f2228' }, { frames: '#fff1e2' }, { frames: '#cf9d68' }, { frames: '#e7bb4f' }],
    draw: function (M) {
      M.box(.02, 0, 1.96, .04, 1, 32, 'frames');
      [[.1, .6, 14, 30, '#7fa7a0', '#f3d38a'], [.7, 1.3, 10, 30, '#e46f8b', '#4f6a9e'], [1.4, 1.9, 16, 30, '#f3d38a', '#e8862e'], [.25, .55, 0, 11, '#4f6a9e', '#fff6ea'], [1.45, 1.8, 2, 13, '#e8862e', '#7fa7a0']].forEach(function (q) {
        M.box(q[0], 0, q[1] - q[0], .06, q[3] - q[2], q[2], 'frames');
        M.spr((q[0] + q[1]) / 2, .07, q[2] + 2, function (c) { var a = M.p(q[0] + .05, .07, q[3] - 2), b = M.p(q[1] - .05, .07, q[3] - 2), d = M.p(q[0] + .05, .07, q[2] + 2), e = M.p(q[1] - .05, .07, q[2] + 2); c.fillStyle = q[4]; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(e[0], e[1]); c.lineTo(d[0], d[1]); c.fill(); E(c, (a[0] + e[0]) / 2, (a[1] + e[1]) / 2, 3, 2.4, q[5]); }, [(q[1] - q[0]) / 2, q[3] - q[2]]);
      });
      M.spr(1, .05, 32, function (c) { [.35, 1, 1.65].forEach(function (u) { var a = M.p(u, .05, 33), b = M.p(u, .05, 30); SS.line(c, a, b, INK); }); }, [1, 2]);
    } });
  add({ id: 'loft-daybed', name: 'Loft daybed', tab: 'beds', set: 'theo', w: 2, d: 1, kind: 'floor', h: 24, price: 420, use: 'bed', nap: true,
    parts: [['frame', 'metal'], ['bedding', 'fab']], swatches: [{ frame: '#3b3236', bedding: '#e8862e' }, { frame: '#fff1e2', bedding: '#7fa7a0' }, { frame: '#c78f3e', bedding: '#e46f8b' }, { frame: '#3b3236', bedding: '#f3e6d6' }],
    draw: function (M) {
      M.shadow(.05, .05, 1.9, .9);
      legs(M, .08, .1, 1.92, .9, .06, 8, 'frame');
      M.box(.06, .08, 1.88, .82, 6, 8, 'bedding');
      M.box(.06, .08, 1.88, .1, 22, 0, 'frame'); M.box(.06, .08, .08, .82, 18, 0, 'frame'); M.box(1.86, .08, .08, .82, 18, 0, 'frame');
      [[.3, '#f3d38a'], [.75, '#e46f8b'], [1.3, '#7fa7a0']].forEach(function (q) { M.box(q[0], .2, .36, .18, 8, 14, q[1], { tex: 'fab' }); });
    } });

  // ---------- Priya: cozy calm ----------
  add({ id: 'blackout-curtains', name: 'Blackout curtains', tab: 'wall', set: 'priya', w: 2, d: .2, kind: 'wall', mount: 4, h: 46, price: 180, window: true,
    parts: [['fabric', 'fab']], swatches: [{ fabric: '#3d4a6b' }, { fabric: '#3d6b5c' }, { fabric: '#5d4060' }, { fabric: '#2f2228' }],
    draw: function (M) {
      M.box(-.05, 0, 2.1, .1, 2, 44, '#3b3236');
      M.box(0, .05, .45, .1, 42, 2, 'fabric'); M.box(1.55, .05, .45, .1, 42, 2, 'fabric');
      M.spr(1, .1, 2, function (c) { var F = M.ramp('fabric'); [.12, .3, 1.68, 1.86].forEach(function (u) { SS.line(c, M.p(u, .15, 2), M.p(u, .15, 42), F[2]); }); }, [1, 42]);
    } });
  add({ id: 'calm-reading-chair', name: 'Calm reading chair', tab: 'seating', set: 'priya', w: 1, d: 1, kind: 'floor', h: 34, price: 300, use: 'chair', seat: 13, nap: true,
    parts: [['fabric', 'fab'], ['legs', 'wood']], swatches: [{ fabric: '#9cc1b6', legs: '#cf9d68' }, { fabric: '#c8a6d8', legs: '#fff1e2' }, { fabric: '#3d4a6b', legs: '#8e5a37' }, { fabric: '#f3e6d6', legs: '#55311d' }],
    draw: function (M) {
      M.shadow(.08, .08, .84, .84);
      legs(M, .14, .14, .86, .86, .06, 6, 'legs');
      M.box(.1, .12, .8, .76, 8, 6, 'fabric'); M.box(.14, .2, .72, .6, 4, 14, 'fabric');
      M.box(.1, .1, .8, .16, 26, 6, 'fabric'); M.box(.1, .1, .14, .78, 14, 6, 'fabric'); M.box(.76, .1, .14, .78, 14, 6, 'fabric');
      if (M.props()) M.box(.3, .35, .4, .3, 4, 18, '#fff6ea', { tex: 'fab' });
    } });
  add({ id: 'tea-cart', name: 'Tea cart', tab: 'tables', set: 'priya', w: 1, d: 1, kind: 'floor', h: 30, top: 24, price: 200, spots: [[.5, .5]],
    parts: [['frame', 'metal'], ['shelf', 'wood']], swatches: [{ frame: '#c78f3e', shelf: '#fff1e2' }, { frame: '#3b3236', shelf: '#cf9d68' }, { frame: '#9cc1b6', shelf: '#fff6ea' }, { frame: '#e46f8b', shelf: '#fff1e2' }],
    draw: function (M, t, free) {
      M.shadow(.1, .15, .8, .7);
      legs(M, .12, .18, .88, .82, .04, 24, 'frame');
      M.box(.1, .16, .8, .68, 2, 6, 'shelf'); M.box(.1, .16, .8, .68, 2, 22, 'shelf');
      M.spr(.12, .82, 0, function (c, x, y) { E(c, x, y - 2, 3, 3, '#3b2430'); E(c, x, y - 2, 1, 1, '#8e8a90'); }, [.1, 4]);
      if (M.props() && (!free || free(0))) M.spr(.5, .5, 24, function (c, x, y) { E(c, x - 2, y - 4, 5, 4, '#fff6ea'); R(c, x + 2, y - 6, 4, 2, '#fff6ea'); R(c, x - 3, y - 9, 3, 2, '#fff6ea'); R(c, x + 6, y - 2, 3, 2, '#e46f8b'); }, [.2, 10]);
      if (M.props()) M.spr(.5, .5, 8, function (c, x, y) { [['#9cc1b6', -6], ['#f3d38a', 0], ['#e46f8b', 5]].forEach(function (q) { R(c, x + q[1], y - 5, 4, 5, q[0]); R(c, x + q[1], y - 6, 4, 1, '#fff6ea'); }); }, [.3, 6]);
    } });
  add({ id: 'biscuit-bed', name: 'Dog bed for Biscuit', tab: 'decor', set: 'priya', w: 1, d: 1, kind: 'floor', h: 12, price: 90,
    parts: [['bed', 'fab'], ['cushion', 'fab']], swatches: [{ bed: '#c96f45', cushion: '#f3e6d6' }, { bed: '#4f6a9e', cushion: '#f3d38a' }, { bed: '#7fa7a0', cushion: '#fff6ea' }, { bed: '#e46f8b', cushion: '#fde3ea' }],
    draw: function (M) {
      M.eshadow(.5, .55, 11);
      M.box(.1, .15, .8, .7, 7, 0, 'bed'); M.box(.18, .23, .64, .54, 3, 4, 'cushion');
      if (M.props()) M.spr(.65, .45, 7, function (c, x, y) { R(c, x - 3, y - 2, 7, 2, '#f7f3ea'); R(c, x - 4, y - 3, 2, 4, '#f7f3ea'); R(c, x + 3, y - 3, 2, 4, '#f7f3ea'); }, [.1, 4]);
    } });

  // ---------- the stories (Claude draft lines from the bible's beats) ----------
  var V = SS.VISITORS;
  V['marco-jules'] = {
    name: 'MARCO & JULES', rel: 'The couple next door', short: 'Marco and Jules', they: true,
    story: [
      { lines: ['Hi! Sorry, we\'re behind the boxes. I\'m Marco,', 'this is Jules. We just moved in next door.', 'We\'ve been living out of boxes for a month.', 'We can\'t even find the couch.'],
        ask: ['Could you make us one cozy corner to sit in?', 'Just one spot that feels like home.'],
        gig: { kind: 'room', ask: 'One cozy corner to sit in, finally', where: 'Behind their wall of boxes', w: 5, d: 4, floor: 'planks', paper: 'cream', likes: ['seating', 'rug', 'lights'] } },
      { lines: ['We sat in that corner every night this week.', 'Jules says it\'s the first time it felt like', 'we live here now. So, about the rest of it.'],
        ask: ['Would you do the whole living room? A real', '"we live here now" room.'],
        gig: { kind: 'room', ask: 'A "we live here now" living room', where: 'Their front room', w: 6, d: 5, floor: 'planks', paper: 'sage', likes: ['seating', 'table', 'art'] },
        unlock: ['cloud-rug'] },
      { lines: ['Nothing fits Jules anymore, and Marco only', 'owns band shirts. The baby shower is soon.', 'We need to look like grown-ups. Ish.'],
        ask: ['Would you dress us both? Comfy for Jules,', 'and a dad look for Marco.'],
        gig: { kind: 'outfit', ask: 'Comfy for Jules, a dad look for Marco', where: 'For the baby shower',
          guests: [{ who: 'jules', name: 'JULES', likes: ['comfy', 'comfy-shoes', 'color'] }, { who: 'marco', name: 'MARCO', likes: ['warm', 'comfy-shoes', 'dark'] }] } },
      { lines: ['The baby\'s coming in a few weeks!', 'And the nursery is still a room full of boxes.', 'We\'re a little bit panicking.'],
        ask: ['Would you come over and make the nursery?', 'And maybe help us unpack the rest?'],
        gig: { kind: 'room', ask: 'The nursery, and the last boxes unpacked', where: 'Their nursery', w: 6, d: 5, floor: 'planks', paper: 'cream', likes: ['soft', 'rug', 'lights'], pay: 600, home: true },
        unlock: ['crib', 'baby-mobile', 'rocking-chair'] }
    ],
    pool: ['Jules found the couch. It was in the bathroom.', 'We painted the nursery door yellow.', 'Marco is learning lullabies on the guitar.', 'Your cats stared at us through the window. We waved.', 'We finally unpacked the last box. It was mugs.', 'The baby kicks whenever the music\'s on.', 'Marco built the crib backward. Twice.', 'We hung your picture over the couch.'],
    gift: 'Marco and Jules brought you a little plant.'
  };
  V.priya = {
    name: 'PRIYA', rel: 'The nurse with Biscuit', short: 'Priya',
    story: [
      { lines: ['BISCUIT! Oh no, I\'m so sorry. He got loose', 'and ran straight into your yard. I\'m Priya,', 'from down the street. He thinks your yard is his.', 'Louie grumbled at him. Ralph just... left.'],
        ask: ['He\'s never had a proper bed. Would you', 'make him a spot of his own?'],
        gig: { kind: 'room', ask: 'A spot for Biscuit to curl up', where: 'Her living room, Biscuit\'s favorite', w: 4, d: 4, floor: 'planks', paper: 'honey', likes: ['soft', 'rug', 'warm'] } },
      { lines: ['Biscuit sleeps in it every day now. Thank you.', 'I work nights in the ER, and I realized', 'I own scrubs and one sad sweatshirt.'],
        ask: ['Would you help me look like a person on my', 'days off? Anything that isn\'t scrubs.'],
        gig: { kind: 'outfit', ask: 'Off-duty clothes that aren\'t scrubs', where: 'For her days off', guests: [{ who: 'priya', name: 'PRIYA', likes: ['comfy', 'color', 'comfy-shoes'] }] },
        unlock: ['biscuit-bed'] },
      { lines: ['After a night shift my head is so loud.', 'I get home at seven in the morning and I', 'can\'t switch off. Biscuit tries his best.'],
        ask: ['Could you make me a calm corner for winding', 'down after work?'],
        gig: { kind: 'room', ask: 'A calm corner to wind down after a night shift', where: 'Her bedroom window', w: 5, d: 4, floor: 'planks', paper: 'sage', likes: ['cool', 'soft', 'lights'] } },
      { lines: ['I slept eight hours! In a row! It was that', 'corner. So I\'m going to be greedy.', 'The rest of my bedroom is a mess.'],
        ask: ['Would you do the whole bedroom, and a', 'little reading nook? I\'d owe you forever.'],
        gig: { kind: 'room', ask: 'A calm bedroom and a reading nook', where: 'Priya\'s bedroom', w: 6, d: 5, floor: 'planks', paper: 'sage', likes: ['bed', 'books', 'cool'], pay: 600, home: true },
        unlock: ['blackout-curtains', 'calm-reading-chair', 'tea-cart'] }
    ],
    pool: ['Biscuit learned to sit. Mostly.', 'Long shift. Very long shift. I\'m fine!', 'Biscuit says hi to Louie. Louie does not.', 'I made tea and actually drank it hot.', 'The ER had a cat in today. Not as cute as yours.', 'Biscuit ate a sock. He\'s fine. The sock is not.', 'I read a whole chapter before bed!', 'Your yard smells like flowers. Biscuit agrees.'],
    gift: 'Priya brought you flowers on her way home from work.'
  };
  V.theo = {
    name: 'THEO', rel: 'The painter on the corner', short: 'Theo',
    story: [
      { lines: ['Oh. Hi. I\'m Theo, I paint, on the corner.', 'Sorry. I practiced this. I\'m selling at the', 'market this weekend, my first time, and', 'I don\'t know what painters wear. To be seen.'],
        ask: ['Would you help me pick an outfit for the', 'market? Something that says "buy my art"?'],
        gig: { kind: 'outfit', ask: 'An outfit for selling paintings at the market', where: 'For the weekend market', guests: [{ who: 'theo', name: 'THEO', likes: ['color', 'comfy-shoes', 'hat'] }] } },
      { lines: ['I sold four paintings. Four! People talked', 'to me and I talked back. Mostly about my', 'plants, but still. Now I want to paint more.'],
        ask: ['Could you set me up a spot by the window to', 'paint in? The light there is perfect.'],
        gig: { kind: 'room', ask: 'A spot by the window to paint in', where: 'His tiny studio', w: 4, d: 4, floor: 'planks', paper: 'cream', likes: ['art', 'lights', 'plants'] },
        unlock: ['splatter-rug'] },
      { lines: ['I got into an art show. A real one, with', 'wine in little cups. Opening night is Friday.', 'I might actually faint.'],
        ask: ['Would you dress me for opening night?', 'Something sharp. I\'ll try not to faint in it.'],
        gig: { kind: 'outfit', ask: 'A sharp outfit for opening night', where: 'For his first art show', guests: [{ who: 'theo', name: 'THEO', likes: ['dark', 'dressy', 'warm'] }] } },
      { lines: ['The show went well. Someone wants to visit', 'my studio to see more work. My studio is', 'paint, plants and a mattress on the floor.'],
        ask: ['Would you turn it into a loft I could show', 'people? I\'ll paint you something, I promise.'],
        gig: { kind: 'room', ask: 'His studio into a gallery-ready loft', where: 'Theo\'s loft', w: 6, d: 6, floor: 'planks', paper: 'lilac', likes: ['art', 'seating', 'lights'], pay: 600, home: true },
        unlock: ['loft-easel', 'hanging-gallery', 'loft-daybed'] }
    ],
    pool: ['I talked to a stranger today. On purpose.', 'My fern has a name now. It\'s Gerald.', 'I painted your cats from memory. Badly.', 'Someone bought the blue one!', 'I\'m trying a new color. It\'s called "brave".', 'The light was perfect this morning.', 'I hung one of mine by the window. Like you said.', 'I bought a second plant. Gerald seems jealous.'],
    gift: 'Theo brought you a tiny painting of your home.'
  };
  SS.STORY_ORDER = ['dot', 'marco-jules', 'priya', 'theo'];

  // ---------- the looks of the people she dresses in outfit gigs ----------
  SS.GUEST_LOOKS = {
    jules: { look: { face: 'oval', eyes: 'lashes', eye: 3, nose: 'button', lips: 'smile', lip: 2, build: 'curvy', skin: 4, blush: true }, outfit: { hair: 'curls', shade: 1, top: { id: 'orange-rocks-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } } },
    marco: { look: { face: 'square', eyes: 'round', eye: 1, nose: 'straight', lips: 'smile', lip: 1, build: 'broad', skin: 3 }, outfit: { hair: 'fade', shade: 0, top: { id: 'orange-rocks-tee', sw: 1 }, bottom: { id: 'straight-jeans', sw: 1 } } },
    theo: { look: { face: 'long', eyes: 'round', eye: 2, nose: 'straight', lips: 'smile', lip: 3, build: 'slim', skin: 1, freckles: true }, outfit: { hair: 'shag', shade: 2, top: { id: 'orange-rocks-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 2 } } },
    priya: { look: { face: 'oval', eyes: 'lashes', eye: 4, nose: 'button', lips: 'smile', lip: 2, build: 'slim', skin: 5 }, outfit: { hair: 'topknot', shade: 0, top: { id: 'orange-rocks-tee', sw: 3 }, bottom: { id: 'straight-jeans', sw: 0 } } }
  };
})();
