// Sarah's Sim needs (spec 006, part C). People have three soft needs: energy (moon), hunger (bowl) and fun (star).
//   - Each goes down slowly only while the game is open: full to low in about 40 minutes of play (Claude default). Nothing
//     drains while she's away (bible, Away from the game).
//   - Actions fill them (spec 006, part B's table). Below a quarter Sarah yawns, sighs or her tummy rumbles, and actions take
//     a little longer. That's all: no need can hurt her, stop her or end anything (pillar 3).
//   - Tapping Sarah shows her three meters, each with its icon and word (studio-bible/ui.md, color is never the only label);
//     tapping Keegan shows his beside his bubble. Hidden the rest of the time. Keegan looks after his own (idle life).
//   - Sandbox has no needs (bible, Modes).
// Meters drawn as in the approved mockups/cooking-v1 ('bubble' state).
(function () {
  var LOW = .25, RATE = .75 / (40 * 60);   // from full to low in about 40 minutes of play
  var KEYS = ['energy', 'hunger', 'fun'];
  SS.NEED_KEYS = KEYS;
  SS.needsOf = function (G, who) {
    var S = G.save; if (!S.needs) S.needs = { sarah: { energy: .8, hunger: .7, fun: .75 }, keegan: { energy: .85, hunger: .75, fun: .8 } };
    return S.needs[who];
  };
  SS.lowNeed = function (G, who) { if (G.mode !== 'life') return null; var n = SS.needsOf(G, who); var low = KEYS.filter(function (k) { return n[k] < LOW; }); return low.length ? low.sort(function (a, b) { return n[a] - n[b]; })[0] : null; };
  SS.fillNeeds = function (G, who, fill, k) { if (G.mode !== 'life' || !fill) return; var n = SS.needsOf(G, who); KEYS.forEach(function (key) { if (fill[key]) n[key] = Math.max(0, Math.min(1, n[key] + fill[key] * k)); }); };
  var nudgeIn = 20, saveIn = 15;
  SS.tickNeeds = function (G, dt) {
    if (G.mode !== 'life') return;
    G.playT = (G.playT || 0) + dt;   // play time, for the mood (part C)
    var s = SS.needsOf(G, 'sarah'), kn = SS.needsOf(G, 'keegan');
    KEYS.forEach(function (k) { s[k] = Math.max(0, s[k] - RATE * dt); kn[k] = Math.max(0, kn[k] - RATE * dt); if (kn[k] < .45) kn[k] = Math.min(1, kn[k] + RATE * 4 * dt); });
    // a low need only shows: a yawn, a sigh or a rumbling tummy now and then while she's idle
    nudgeIn -= dt;
    var low = SS.lowNeed(G, 'sarah'), sa = G.people.sarah;
    if (low && nudgeIn <= 0 && !G.act && !sa.path.length) { sa.bubble = { icon: low === 'energy' ? 'yawn' : low === 'hunger' ? 'rumble' : 'dots', until: performance.now() + 2200 }; nudgeIn = 25 + Math.random() * 15; }
    SS.tickCats(G, dt);
    saveIn -= dt; if (saveIn <= 0) { saveIn = 15; G.changed(true); }
  };
  // ---------- the cats' needs (spec 006, part D): hunger, play and the litter box, in Life only ----------
  // They drain at the same rate as people's, only while she's playing. Never bad (bible, The cats): a cat only nudges.
  SS.catNeedsOf = function (G, who) {
    var S = G.save; if (!S.catNeeds) S.catNeeds = { louie: { hunger: .8, play: .7, litter: .9 }, ralph: { hunger: .75, play: .7, litter: .9 } };
    return S.catNeeds[who];
  };
  SS.catLow = function (G, who) { if (G.mode !== 'life') return null; var n = SS.catNeedsOf(G, who); return ['hunger', 'litter', 'play'].filter(function (k) { return n[k] < LOW; })[0] || null; };
  SS.tickCats = function (G, dt) {
    if (G.mode !== 'life') { G.catFull = true; G.litterLow = false; return; }
    ['louie', 'ralph'].forEach(function (w) { var n = SS.catNeedsOf(G, w); ['hunger', 'play', 'litter'].forEach(function (k) { n[k] = Math.max(0, n[k] - RATE * dt); }); });
    var L = SS.catNeedsOf(G, 'louie'), Rr = SS.catNeedsOf(G, 'ralph');
    var full = Math.min(L.hunger, Rr.hunger) > .5, low = Math.min(L.litter, Rr.litter) < LOW;
    if (full !== G.catFull || low !== G.litterLow) { G.catFull = full; G.litterLow = low; G.version = (G.version || 0) + 1; }
  };
  SS.fillCats = function (G, key, amount, who) { if (G.mode !== 'life') return; (who ? [who] : ['louie', 'ralph']).forEach(function (w) { var n = SS.catNeedsOf(G, w); n[key] = Math.min(1, n[key] + amount); }); };

  // ---------- a mood with a reason (spec 006 part C) ----------
  // One gentle line on the meters card: what they just finished (in the last 10 minutes of play), else the lowest need
  // under a quarter, else CONTENT. Words only: a mood changes nothing else (pillar 3). Not saved: it lives on G, so after a
  // reload the mood starts from the needs. Life only (Sandbox has no meters).
  var MOOD_FOR = 10 * 60;   // seconds of play
  var MOODS = {
    bath: ['COZY', 'fresh out of a bath'], cuddle: ['COZY', 'cuddled up with Keegan'], sleep: ['RESTED', 'a good sleep'],
    keegan: ['LOVED', 'time with Keegan'], note: ['LOVED', 'found a note'], made: ['INSPIRED', 'made something'],
    read: ['CONTENT', 'lost in a book'], show: ['HAPPY', 'a good show'], game: ['HAPPY', 'game night'],
    louie: ['HAPPY', 'Louie purred'], ralph: ['HAPPY', 'Ralph purred'], meal: ['FULL', 'Keegan\'s cooking'],
    cooked: ['FULL', 'cooked together'], snack: ['FULL', 'a little snack'], mom: ['CHEERFUL', 'talked to Mom'],
    gig: ['PROUD', 'a happy client'], chore: ['PROUD', 'got it done'], garden: ['PROUD', 'the garden\'s growing'],
    gift: ['HAPPY', 'a surprise'], wind: ['GIGGLY', 'winding down'],
    // Keegan's own idle life (part C, Keegan's card)
    dinner: ['PROUD', 'made dinner'], school: ['FOCUSED', 'school work']
  };
  // on Keegan's own card the rows about the two of them name Sarah instead (Claude default)
  var FOR_KEEGAN = { cuddle: ['COZY', 'cuddled up with Sarah'], keegan: ['LOVED', 'time with Sarah'] };
  var LOW_MOOD = { energy: ['SLEEPY', 'could use a nap'], hunger: ['PECKISH', 'something to eat?'], fun: ['RESTLESS', 'wants something fun'] };
  SS.MOODS = MOODS;
  // something finished: who is 'sarah', 'keegan' or 'both'; what is a key of MOODS, or [word, reason] (a together moment's
  // own line from the private file)
  SS.moodDid = function (G, who, what) {
    if (!G || G.mode !== 'life' || !what) return;
    if (typeof what !== 'string' && !(what.length === 2 && typeof what[0] === 'string' && typeof what[1] === 'string')) what = 'keegan';
    var m = G.moods || (G.moods = {});
    (who === 'both' ? ['sarah', 'keegan'] : [who]).forEach(function (w) { m[w] = { what: what, at: G.playT || 0 }; });
  };
  SS.moodOf = function (G, who) {
    if (G.mode !== 'life') return null;
    var last = G.moods && G.moods[who];
    if (last && (G.playT || 0) - last.at <= MOOD_FOR) {
      var row = typeof last.what === 'string' ? (who === 'keegan' && FOR_KEEGAN[last.what]) || MOODS[last.what] : last.what;
      if (row) return row;
    }
    var low = SS.lowNeed(G, who); if (low) return LOW_MOOD[low];
    return ['CONTENT', 'all\'s well'];
  };
  // a finished Life action (agents.js, where its fill is applied): which mood it leaves, for her, and for him when he joined in
  SS.moodAct = function (G, a, tg) {
    var k = a.fx === 'bath' ? 'bath' : a.name === 'CUDDLE UP' || a.name === 'LIE IN' ? 'cuddle' : a.sleep || a.name === 'NAP' ? 'sleep'
      : a.fx === 'hug' || a.fx === 'kiss' || a.fx === 'chat' ? 'keegan' : a.fx === 'paint' || a.fx === 'craft' ? 'made' : a.fx === 'read' ? 'read'
      : a.wind ? 'wind' : a.tv ? (a.together ? 'game' : 'show') : a.fx === 'pet' || a.fx === 'treat' || a.fx === 'play' ? (tg && tg.agent && tg.agent.who === 'ralph' ? 'ralph' : 'louie')
      : a.fx === 'eat' ? (tg && tg.piece && tg.piece.dish !== undefined ? 'cooked' : 'meal') : a.fx === 'snack' ? 'snack' : a.fx === 'call' ? 'mom' : a.fx === 'open' ? 'gift' : null;
    if (k) SS.moodDid(G, a.together || a.both || a.fx === 'eat' ? 'both' : 'sarah', k);   // a meal fills both of them (spec 006 part E)
  };
  // Keegan finished something in his idle life (agents.js, keeganDay)
  SS.moodKeegan = function (G, kd) {
    var t = kd.text || '', k = kd.at === 'stove' ? (/cook|dinner|breakfast|lunch/i.test(t) ? 'dinner' : null) : /crochet/i.test(t) ? 'made'
      : kd.at === 'desk' ? 'school' : kd.at === 'bookshelf' ? 'read' : kd.at === 'sofa' && /gam|play/i.test(t) ? 'game' : kd.at === 'bed' ? 'sleep' : null;
    if (k) SS.moodDid(G, 'keegan', k);
  };
  // the mood line, wrapped to the card's width (never cut): [lines, line height]
  function moodLines(G, who, maxw) {
    var m = SS.moodOf(G, who); if (!m) return [[], 0];
    var words = (m[0] + ' \u00b7 ' + m[1]).split(' '), out = [], cur = '';
    words.forEach(function (w) { var t = cur ? cur + ' ' + w : w; if (SS.vtw(t, 11) > maxw && cur && w !== '\u00b7') { out.push(cur); cur = w; } else cur = t; });
    if (cur) out.push(cur);
    return [out, SS.lh(9)];
  }
  SS.moodLines = moodLines;

  // the meters card (cooking-v1): name, then the mood line (part C), then each need with its icon, its word and a bar
  SS.drawMeters = function (G, x, y, who) {
    var c = G.c, P = SS.P, R = SS.R, n = SS.needsOf(G, who);
    var ml = moodLines(G, who, 76), mh = ml[0].length ? ml[0].length * ml[1] + 3 : 0, h = 62 + mh;
    if (G.viewBottom && y + h > G.viewBottom - 2) y = Math.max(24, G.viewBottom - 2 - h);   // a taller card stays above the tray
    G.metersBox = { x: x, y: y, w: 88, h: h };
    SS.card(x, y, 88, h, P.sage[1]);
    SS.txt(who.toUpperCase(), x + 6, y + 5, P.ink, 6);
    ml[0].forEach(function (l, i) { SS.vt(l, x + 6, y + 14 + i * ml[1], P.ink, 11); });
    y += mh;
    var icons = [
      function (ix, iy) { c.fillStyle = '#8fa6d8'; c.beginPath(); c.arc(ix + 4.5, iy + 4.5, 4.5, 0, 7); c.fill(); c.fillStyle = P.tray; c.beginPath(); c.arc(ix + 6.5, iy + 3, 3.8, 0, 7); c.fill(); },
      function (ix, iy) { R(ix, iy + 4, 9, 1, '#6b4250'); R(ix + 1, iy + 5, 7, 2, '#e46f6a'); R(ix + 2, iy + 7, 5, 1, '#b44f63'); R(ix + 2, iy + 2, 5, 2, '#f3d38a'); R(ix + 3, iy, 1, 2, 'rgba(160,140,140,.6)'); R(ix + 5, iy - 1, 1, 2, 'rgba(160,140,140,.6)'); },
      function (ix, iy) { var cx = ix + 4.5, cy = iy + 4.5; c.fillStyle = '#e7a43a'; c.beginPath(); for (var p = 0; p < 10; p++) { var r = p % 2 ? 2.2 : 5, a = -Math.PI / 2 + p * Math.PI / 5; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } c.closePath(); c.fill(); c.fillStyle = '#ffd56b'; c.beginPath(); c.arc(cx - .5, cy - .3, 2, 0, 7); c.fill(); }
    ];
    ['ENERGY', 'HUNGER', 'FUN'].forEach(function (word, i) {
      var yy = y + 17 + i * 14, v = n[KEYS[i]];
      icons[i](x + 6, yy);
      SS.vt(word, x + 18, yy - 2, P.ink, 11);
      R(x + 50, yy + 1, 33, 7, '#3b2430'); R(x + 51, yy + 2, 31, 5, '#e8dccd');
      R(x + 51, yy + 2, Math.round(31 * v), 5, v < LOW ? '#f2a65a' : '#8cc06a'); R(x + 51, yy + 2, Math.round(31 * v), 1, v < LOW ? '#ffd0a0' : '#c4e39a');
      if (v < LOW) SS.vt('LOW', x + 82, yy + 6, P.soft, 9, 'right');
    });
    SS.hit(G, x, y - mh, 88, h, function () { G.meters = null; });
  };
})();
