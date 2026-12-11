// Sarah's Sim parties (spec 009, part C; mockups/party-v1, approved Nov 29; the guests from mockups/neighbors-v1).
//   The card: on a holiday day in Life, when she opens the game, a menu card over the dimmed home: the holiday in the header,
//     bunting, a face box for each neighbor she has met, "THROW A PARTY?", then Invite everyone and Not this time. The cursor
//     starts on Not this time, and B is Not this time too. Rows can be tapped. Once she's thrown one, it doesn't ask again that day.
//   Invite everyone: the neighbors she has met, and the friends, family and people she made whom she has let in (spec 008
//     part D; party-guests prompt, Dec 11): at most 8 at once, kids counted, the most hearts first, a group always whole
//     knock and come in through the front door one group at a time, over a few minutes. They walk in, mingle around the home,
//     chat from a holiday line pool and react to her design. Each guest who arrives brings a small holiday piece, once per
//     party day (saved). Parties never cost coins and can't go wrong (pillar 3). After a while everyone heads home.
//   Birthdays: on hers and his, the party is for that person: the guests gather round them and the lines are for them. His is
//     St. Patrick's green; on hers the cake comes out first.
//   Four or more guests in at once fires "A full house of visitors" (spec 008, part E).
//   Sandbox: a Throw a party row in the Start menu starts one any time; left and right on the card pick any holiday's
//     decorations. In Sandbox nobody knocks with a story, so the neighbors she has met in Life come (and Dot, if nobody yet).
//   Met: a neighbor is met once she has let them in (their visit record, spec 008). Only Dot's story is built so far, so today
//     that's just Dot; Marco and Jules, Theo and Priya (with Biscuit) join on their own once their stories let them in.
(function () {
  var P = SS.P, R = SS.R, txt = SS.txt;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(); }

  // ---------- the party days (spec 009, part A's days): day, the holiday whose pieces it uses, the card's header ----------
  var DAYS = [
    ['eve', 'christmas', 'CHRISTMAS EVE'], ['xmas', 'christmas', 'CHRISTMAS'], ['newyear', 'newyear', 'NEW YEAR\'S EVE'],
    ['valentines', 'valentines', 'VALENTINE\'S DAY'], ['keegan-bday', 'keegan-bday', 'KEEGAN\'S BIRTHDAY'], ['spring', 'spring', 'FIRST WARM DAY'],
    ['july4', 'july4', 'FOURTH OF JULY'], ['anniversary', 'anniversary', 'ANNIVERSARY'], ['sarah-bday', 'sarah-bday', 'SARAH\'S BIRTHDAY'],
    ['halloween', 'halloween', 'HALLOWEEN'], ['thanksgiving', 'thanksgiving', 'THANKSGIVING']
  ];
  var DAY = {}; DAYS.forEach(function (d) { DAY[d[0]] = { day: d[0], hol: d[1], name: d[2] }; });
  SS.PARTY_DAYS = DAYS.map(function (d) { return d[0]; });
  // today's party day, if it's one: Christmas Eve from the evening (as its day dressing), Christmas, or a holiday's day
  SS.partyDayFor = function (d) {
    var m = d.getMonth(), day = d.getDate();
    if (m === 11 && day === 24) return d.getHours() >= 17 ? DAY.eve : null;
    if (m === 11 && day === 25) return DAY.xmas;
    var k = SS.holidayToday(d); return k && DAY[k] ? DAY[k] : null;
  };
  function recKey() { return SS.now().toDateString(); }   // one party day per date: gifts once a day, whichever holiday
  function rec(G, day) { var S = G.save, all = S.party || (S.party = {}); return all[recKey(day)] || (all[recKey(day)] = { gave: [] }); }

  // ---------- who comes ----------
  // anyone else can add themselves here: { key, people: [...], faces: [...], met(G) }
  SS.PARTY_FRIENDS = SS.PARTY_FRIENDS || [];
  SS.PARTY_MAX = 8;   // guests at once, kids counted (Biscuit isn't): Claude default, Dec 8 bug round Job 7
  function metIn(save, key) { var v = save && (save.visit || {})[key]; return !!v && (v.step > 0 || v.pts > 0); }
  // friends and family (spec 008 part D) and people she made: everyone she has let in at least once (a group once she has let
  // in the group or one of its grown-ups), whose figure draws in pictures. A group comes whole, with its kids. From people.js,
  // so the private build's rows join with no extra step (party-guests prompt, Dec 11, Job 1)
  function friendGuests(G, saves) {
    if (!SS.VISITORS || !SS.realPeople) return [];
    var keys = SS.realPeople().map(function (p) { return 'rp-' + p.id; }).concat(SS.madeVisitors ? SS.madeVisitors(G) : []), out = [], taken = {};
    keys.forEach(function (k) {
      var V = SS.VISITORS[k]; if (!V || V.kid || V.inGroup) return;
      if (!saves.some(function (s) { return metIn(s, k) || (V.group || []).some(function (m) { return metIn(s, m); }); }) || !SS.figureReady(k)) return;
      var ppl = (V.group || [k]).slice();
      if (V.group && SS.kidsFor) SS.kidsFor(k).forEach(function (kid) { if (!taken[kid] && SS.figureReady(kid)) { taken[kid] = true; ppl.push(kid); } });
      out.push({ key: k, people: ppl, faces: ppl.slice(), friend: true });
    });
    return out;
  }
  // too many: the most hearts first, each group whole, up to SS.PARTY_MAX people; they come in the order they're listed
  function capped(G, list) {
    var left = SS.PARTY_MAX, keep = [];
    list.map(function (g, i) { return { g: g, i: i, h: SS.friendHearts ? SS.friendHearts(G, g.key) : 0 }; })
      .sort(function (a, b) { return b.h - a.h || a.i - b.i; })
      .forEach(function (o) { var n = o.g.people.length; if (n <= left) { keep.push(o); left -= n; } });
    return keep.sort(function (a, b) { return a.i - b.i; }).map(function (o) { return o.g; });
  }
  SS.partyGuests = function (G) {
    var saves = [G.save]; if (G.mode === 'sandbox') saves.push(SS.modeSave('life'));
    // a neighbor waiting for their pictures isn't invited (spec 008 part D, Neighbors wait for their pictures)
    var out = Object.keys(SS.NEIGHBORS).filter(function (k) { return SS.figureReady(k) && saves.some(function (s) { return metIn(s, k); }); }).map(function (k) { var N = SS.NEIGHBORS[k]; return { key: k, people: N.people, dog: N.dog, faces: N.faces }; });
    out = out.concat(friendGuests(G, saves));
    SS.PARTY_FRIENDS.forEach(function (f) { if (f.met(G)) out.push(f); });
    if (!out.length && G.mode === 'sandbox' && SS.figureReady('dot')) out.push({ key: 'dot', people: ['dot'], faces: ['dot'] });   // a Sandbox party is never empty, once Dot can come
    return capped(G, out);
  };
  function nameOf(who) { var V = SS.VISITORS && SS.VISITORS[who]; return (SS.NEIGHBOR_INFO[who] || {}).name || (V && (V.short || V.name)) || who.toUpperCase(); }
  function groupName(g) { var V = g.friend && SS.VISITORS[g.key]; if (V && V.group) return V.short || cap(V.name); return g.people.map(function (w) { return cap(nameOf(w)); }).join(' and '); }

  // ---------- the card (party-v1) ----------
  // Life: on a holiday day, when she opens the game (game.js, openMode), unless she's thrown one today or has met nobody yet
  SS.askParty = function (G) {
    if (G.mode !== 'life' || G.away || G.gig || G.party) return false;
    var pd = SS.partyDayFor(SS.now()); if (!pd) return false;
    if (((G.save.party || {})[recKey(pd.day)] || {}).thrown) return false;
    if (!SS.partyGuests(G).length) return false;
    G.menu = { kind: 'party', cur: 1, day: pd.day };
    return true;
  };
  // Sandbox: the Start menu's Throw a party row, any day, any holiday's decorations (today's if it's one, else Christmas Eve)
  SS.openPartyCard = function (G) {
    if (G.party) { G.menu = null; G.toast('THE PARTY IS ON', 1600, 'Everyone is already here.'); return; }
    // nobody to come: every neighbor is waiting for their pictures (spec 008 part D) and she's met nobody else who comes
    if (!SS.partyGuests(G).length) { G.menu = null; G.toast('NOBODY CAN COME YET', 1800, 'Let a visitor in first.'); return; }
    var pd = SS.partyDayFor(SS.now());
    G.menu = { kind: 'party', cur: 1, day: pd ? pd.day : 'eve', pick: true };
  };
  SS.partyPick = function (G, i) { var m = G.menu; G.menu = null; if (i === 0) SS.startParty(G, m.day); };
  SS.partyTurn = function (G, n) { var m = G.menu; if (!m.pick) return; var i = DAYS.findIndex(function (d) { return d[0] === m.day; }); m.day = DAYS[(i + n + DAYS.length) % DAYS.length][0]; };
  SS.partyPress = function (G, k) {
    var m = G.menu;
    if (k === 'up' || k === 'down') m.cur = 1 - m.cur;
    else if (k === 'left' || k === 'right') SS.partyTurn(G, k === 'left' ? -1 : 1);
    else if (k === 'a') SS.partyPick(G, m.cur);
    else if (k === 'b' || k === 'start') SS.partyPick(G, 1);
  };
  // bunting across the top of the card: the game's accents, or St. Patrick's green for his birthday
  function bunting(c, x, y, w, t, green) {
    var cols = green ? ['#4f9a5c', '#e7b75f', '#8fc47b', '#3f6e4a', '#a8d88a', '#f3d38a'] : ['#e46f8b', '#e7b75f', '#7fa7a0', '#f39bb0', '#9cc1b6', '#f3d38a'];
    c.strokeStyle = '#b38a8f'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + .5); c.quadraticCurveTo(x + w / 2, y + 7.5, x + w, y + .5); c.stroke();
    for (var i = 0, n = Math.floor(w / 13); i < n; i++) {
      var fx = x + 6 + i * 13, sag = Math.round(7 * (1 - Math.pow((fx - x - w / 2) / (w / 2), 2)) * .5), sw = (Math.floor(t / 2) + i) % 4 === 0 ? 1 : 0;
      c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(fx - 4, y + sag + 1); c.lineTo(fx + 4, y + sag + 1); c.lineTo(fx + sw, y + sag + 9); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(fx - 3, y + sag + 1, 3, 1);
    }
  }
  // 12 x 12 row icons (party-v1): two balloons for a party; a cozy mug for a quiet night in
  var BAL = ['..ooo..', '.obbbo.', 'obhbbbo', 'obhbbso', 'obbbbso', '.obbso.', '..oso..', '...o...', '..oko..'];
  SS.balloonsIcon = function (x, y, on, green) {
    function one(bx, by, base, shade) {
      BAL.forEach(function (row, j) { for (var i = 0; i < 7; i++) { var ch = row[i]; if (ch === '.') continue;
        R(bx + i, by + j, 1, 1, ch === 'o' ? '#3b2430' : ch === 'h' ? '#fff8ee' : ch === 's' || ch === 'k' ? shade : base); } });
    }
    var str = on ? '#fff' : '#6b4250';
    one(x - 1, y - 3, on ? '#f3d38a' : green ? '#4f9a5c' : '#e46f8b', on ? '#c78f3e' : green ? '#3f6e4a' : '#b44f63');
    one(x + 6, y - 1, on ? '#9cc1b6' : '#e7b75f', on ? '#5d8580' : '#c78f3e');
    R(x + 2, y + 6, 1, 2, str); R(x + 3, y + 8, 1, 2, str); R(x + 4, y + 10, 1, 2, str); R(x + 5, y + 12, 1, 1, str);
    R(x + 9, y + 8, 1, 2, str); R(x + 8, y + 10, 1, 2, str); R(x + 7, y + 12, 1, 1, str); R(x + 6, y + 13, 1, 1, str);
    R(x + 5, y + 13, 1, 1, '#e46f8b'); R(x + 7, y + 13, 1, 1, '#e46f8b'); R(x + 6, y + 14, 1, 1, str);
  };
  function mug(x, y, k, on) {
    var m = on ? '#fff' : '#7fa7a0';
    R(x + 3, y, 1, 2, on ? '#ffd0dc' : '#b38a8f'); R(x + 6, y + 1, 1, 2, on ? '#ffd0dc' : '#b38a8f');
    R(x + 1, y + 4, 8, 7, m); R(x + 1, y + 4, 8, 1, on ? '#ffd0dc' : '#a8cbc0'); R(x + 9, y + 5, 2, 1, m); R(x + 10, y + 6, 1, 3, m); R(x + 9, y + 8, 2, 1, m);
    R(x, y + 11, 11, 1, k);
  }
  function row(G, x, y, w, label, icon, on, green, fn) {
    var c = G.c, rh = 19;
    if (on) { R(x, y, w, rh, P.rose); R(x, y, w, 1, P.roseHi); R(x, y + rh - 1, w, 1, P.roseSh); }
    else { R(x, y, w, rh, P.cell); R(x, y + rh - 1, w, 1, P.trayEdge); }
    if (icon === 'balloons') SS.balloonsIcon(x + 6, y + 3, on, green); else mug(x + 6, y + 3, on ? '#fff' : P.ink, on);
    txt(label, x + 24, y + 6, on ? '#fff' : P.ink, 7);
    if (on) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x + w - 14, y + 5); c.lineTo(x + w - 9, y + 9.5); c.lineTo(x + w - 14, y + 14); c.closePath(); c.fill(); }
    SS.hit(G, x, y, w, rh, fn);
  }
  SS.drawPartyCard = function (G, W, H) {
    var c = G.c, m = G.menu, t = G.t, D = DAY[m.day], green = m.day === 'keegan-bday';
    R(0, 0, W, H, 'rgba(34,18,28,.62)');   // the home dims and holds still behind the card
    SS.hit(G, 0, 0, W, H, function () {});
    var n0 = G.hits.length; SS.drawTopBar(G, W); G.hits.length = n0;   // the top bar stays bright over the dim (party-v1), but takes no taps
    SS.use(c);
    var w = 208, h = m.pick ? 188 : 174, x = Math.round((W - w) / 2), y = Math.max(30, Math.round((H - h) / 2) - 6);
    SS.frame(x, y, w, h); SS.header(x, y, w, 'PARTY', m.pick ? null : D.name);
    if (m.pick) { // Sandbox: any holiday's decorations, with left and right
      var sw = SS.tw(D.name, 6), sx = x + w - 18;
      txt(D.name, sx, y + 8, P.soft, 6, 'right'); SS.chev(sx + 4, y + 7, P.rose);
      var lx = sx - sw - 9; R(lx + 3, y + 7, 1, 7, P.rose); R(lx + 2, y + 8, 1, 5, P.rose); R(lx + 1, y + 9, 1, 3, P.rose); R(lx, y + 10, 1, 1, P.rose);
      SS.hit(G, lx - 6, y + 2, 16, 16, function () { SS.partyTurn(G, -1); });
      SS.hit(G, sx - sw, y + 2, sw + 16, 16, function () { SS.partyTurn(G, 1); });
    }
    bunting(c, x + 8, y + 23, w - 16, t, green);
    var faces = []; SS.partyGuests(G).forEach(function (g) { (g.faces || g.people).forEach(function (f) { faces.push(f); }); });
    faces = faces.slice(0, 6);
    var gx = x + Math.round((w - faces.length * 30 + 4) / 2);
    faces.forEach(function (f, i) { var fx = gx + i * 30, fy = y + 40 + ((Math.floor(t / 3) + i) % 6 === 0 ? -1 : 0); R(fx - 1, fy - 1, 26, 26, P.trayEdge); SS.neighborFace(c, f, fx, fy, 24, t); });
    SS.use(c);
    txt(m.day === 'keegan-bday' ? 'THROW KEEGAN A PARTY?' : m.day === 'sarah-bday' ? 'A PARTY FOR YOU?' : 'THROW A PARTY?', x + w / 2, y + 74, P.ink, 8, 'center');
    var l1 = 'Everyone you\'ve met drops by over a', l2 = 'few minutes, each with a little gift.', ls = 13;
    while (ls > 9 && Math.max(SS.vtw(l1, ls), SS.vtw(l2, ls)) > w - 12) ls--;   // Bigger text: a step smaller so it stays in the card
    SS.vt(l1, x + w / 2, y + 88 + (13 - ls), P.soft, ls, 'center');
    SS.vt(l2, x + w / 2, y + 100, P.soft, ls, 'center');
    row(G, x + 8, y + 122, w - 16, 'INVITE EVERYONE', 'balloons', m.cur === 0, green, function () { m.cur = 0; SS.partyPick(G, 0); });
    row(G, x + 8, y + 145, w - 16, 'NOT THIS TIME', 'mug', m.cur === 1, green, function () { m.cur = 1; SS.partyPick(G, 1); });
    if (m.pick) txt('TAP ‹ › FOR ANOTHER HOLIDAY', x + w / 2, y + 176, P.soft, 5, 'center');   // the header's arrows (every-word pass, Dec 11)
  };

  // ---------- the chat: a holiday line pool, lines for a birthday, and reactions to her design (placeholders, Claude draft) ----------
  var LINES = {
    christmas: ['Merry Christmas, Sarah!', 'It smells like cookies in here.', 'I brought you a little something.', 'Your tree looks lovely.', 'Is it snowing? It feels like snow.', 'The cats look so festive.'],
    newyear: ['Almost a new year!', 'Who\'s staying up for midnight?', 'Cheers to this year!', 'Any resolutions, Sarah?'],
    valentines: ['Happy Valentine\'s Day!', 'Love is in the air in here.', 'You two are too cute.'],
    'keegan-bday': ['Happy birthday, Keegan!', 'Another year wiser, Keegan.', 'Green suits you, Keegan.', 'Make a wish, birthday boy!'],
    spring: ['It\'s finally warm out!', 'I can smell the flowers.', 'Spring at last.'],
    july4: ['Happy Fourth!', 'Are you watching the fireworks?', 'The grill smells great.'],
    anniversary: ['Happy anniversary, you two!', 'How many years now?', 'You two are the sweetest.'],
    'sarah-bday': ['Happy birthday, Sarah!', 'That cake looks amazing.', 'Make a wish, Sarah!', 'You only look a day older.'],
    halloween: ['Trick or treat!', 'Spooky in here. I love it.', 'Who are you dressing up as?'],
    thanksgiving: ['Happy Thanksgiving!', 'I\'m so thankful for this street.', 'Something smells wonderful.'],
    any: ['Thanks for having us!', 'It\'s so cozy in here.', 'Your home looks amazing.', 'What a lovely party.']
  };
  // a real person's lines are private (private.js): their row's own party pool, else their group's, else the general holiday
  // pool (party: { <holiday>: [...], any: [...] }); with none, the lines above
  function friendLines(who, hol) {
    var V = SS.VISITORS && SS.VISITORS[who]; if (!V || !V.real) return null;
    var pv = window.SS_PRIVATE || {}, rows = SS.realPeople ? SS.realPeople() : [], row = function (k) { return rows.filter(function (p) { return 'rp-' + p.id === k; })[0] || {}; };
    var own = [who, V.inGroup].concat(V.groups || []).map(function (k) { return k && row(k).party; }).filter(function (q) { return q && q.length; })[0]; if (own) return own.slice();
    var gen = pv.party || {}, pool = (gen[hol] || []).concat(gen.any || []);
    return pool.length ? pool : null;
  }
  var REACT = ['I love your {p}!', 'Where did you find that {p}?', 'That {p} is so you.', 'The {p} is perfect there.', 'Ooh, a {p}. Very nice.'];
  var MINE = { dot: 'Your plants look happy, dear.', marco: 'We\'re still unpacking boxes!', jules: 'The baby\'s kicking. It\'s the music!', theo: 'The light in here is nice to paint.', priya: 'Biscuit, no! Not the cats!' };
  function pickLine(G, a) {
    var Pt = G.party, pool;
    if (Math.random() < .4) { // react to something of hers nearby (spec 009, part C)
      var W = G.W, near = W.pieces.filter(function (p) { var d = W.def(p); if (p.dress || d.kind === 'wall' || d.tab === 'none' || W.floorOf(p) !== a.f) return false; var ft = W.foot(p.host ? W.hostOf(p) : p); return Math.abs((ft[0] + ft[2]) / 2 - a.x) < 3 && Math.abs((ft[1] + ft[3]) / 2 - a.y) < 3; });
      if (near.length) { var p = near[Math.floor(Math.random() * near.length)]; return REACT[Math.floor(Math.random() * REACT.length)].replace('{p}', SS.DEF[p.id].name.toLowerCase()); }
    }
    pool = friendLines(a.who, Pt.hol) || (LINES[Pt.hol] || []).concat(LINES.any); if (MINE[a.who]) pool.push(MINE[a.who]);
    var left = pool.filter(function (l) { return Pt.said.indexOf(l) < 0; }); if (!left.length) { Pt.said = []; left = pool.slice(); }   // no repeats until the pool runs out
    var l = left[Math.floor(Math.random() * left.length)]; Pt.said.push(l); return l;
  }
  function say(G, a, line) { var Pt = G.party; Pt.talk = { a: a, text: line || pickLine(G, a), until: Pt.t + 4 }; Pt.heard.push(Pt.talk.text); if (Pt.heard.length > 30) Pt.heard.shift(); }

  // ---------- the party ----------
  SS.startParty = function (G, day) {
    SS.guideDid(G, 'party');   // Try this next (guide.js)
    var D = DAY[day] || DAY.eve, r = rec(G, D.day);
    r.thrown = true;
    G.menu = null; G.bubble = null; G.knock = null;
    var n = SS.partyDressing(G, D.hol);   // that holiday's decorations, for today (holidays.js)
    G.party = { day: D.day, hol: D.hol, queue: SS.partyGuests(G), t: 0, next: 6, knock: null, said: [], talk: null, talkNext: 4, gifts: [], heard: [], honoree: day === 'keegan-bday' ? 'keegan' : day === 'sarah-bday' ? 'sarah' : null };
    // the party's start answers her pick, so it shows at once, in place of the day's greeting (the toast queue, first-20-minutes Job 8)
    G.toastT = null; G.toastQ.length = 0;
    if (day === 'sarah-bday') { // on her birthday the cake comes out first
      var cake = G.W.pieces.filter(function (p) { return p.id === 'birthday-cake'; })[0] || SS.placeDressing(G, 'birthday-cake', { table: true });
      G.party.next = 12; G.party.cake = cake ? cake.uid : null;
      G.toast('THE CAKE COMES FIRST', 3000, 'Candles lit, and your guests are on their way.');
    } else if (day === 'keegan-bday') G.toast('A PARTY FOR KEEGAN', 2600, 'Green for St. Patrick\'s Day. Your guests are on their way.');
    else G.toast('PARTY TIME', 2200, n ? 'Decorations are up, and your guests are on their way.' : 'Your guests are on their way.');
    G.changed(true);
  };
  // the front door, from inside and out (the knock bubble shows over it)
  function frontDoor(W) {
    var door = null, fr = W.home.front; W.walls[0].forEach(function (s) { if (s.op === 'door' && s.ext && (!door || s.y > door.y)) door = s; });
    if (fr) { var fs = W.seg(0, fr[0], fr[1], fr[2]); if (fs && fs.op === 'door') door = fs; }   // the front door she chose (spec 004, part C); a built home's data is in lot tiles already
    if (!door) return null;
    var lo = door.axis === 'x' ? [door.x, door.y - 1] : [door.x - 1, door.y], hi = [door.x, door.y];
    return { seg: door, inside: door.a ? lo : hi, outside: door.a ? hi : lo };
  }
  SS.frontDoor = function (G) { return frontDoor(G.W); };
  function arrive(G, g) {
    var W = G.W, Pt = G.party, door = frontDoor(W), r = rec(G, Pt.day);
    var start = door ? door.outside : StudioMove.nearestOpen(W.ax + 4, W.ay + 8, W.lot, W.lot, function (x, y) { return W.walkable(0, x, y); });
    var into = door ? door.inside : start, lead = null, got = [];
    g.people.forEach(function (who, i) {
      var a = SS.addAgent(G, who, 'guest', 0, start[0], start[1]);
      a.speed = who === 'dot' ? 2 : 2.7; a.delay = i * .9; a.into = into; a.guest = true; a.wait = 0;
      if (!lead) lead = a;
      // a small holiday gift from each guest, once per party day (saved)
      if (r.gave.indexOf(who) < 0) { var id = giftFor(G, Pt.hol); if (id) { r.gave.push(who); G.save.stored.push({ id: id, sw: 0, props: true }); SS.markNew(G, id); if (G.save.made.indexOf(id) < 0) G.save.made.push(id); got.push(SS.DEF[id].name.toLowerCase()); Pt.gifts.push({ who: who, id: id }); } }
    });
    if (g.dog) { var d = SS.addAgent(G, g.dog, 'dog', 0, start[0], start[1]); d.speed = 3.5; d.delay = .4; d.into = into; d.guest = true; d.follow = lead; d.wait = 0; }
    var they = g.people.length > 1;
    G.toast(groupName(g).toUpperCase() + (they ? ' ARE' : ' IS') + ' HERE', 2600, got.length ? (they ? 'They' : (g.key === 'dot' ? 'She' : 'They')) + ' brought you ' + got.map(function (s) { return 'a ' + s; }).join(' and ') + '. It\'s in your storage.' : 'Come on in!');
    G.changed(true);
  }
  function giftFor(G, hol) {
    var set = SS.CATALOG.filter(function (d) { return d.tab === 'holiday' && d.holiday === hol && d.id !== 'christmas-tree'; }).map(function (d) { return d.id; });
    if (!set.length) return null;
    var given = G.party.gifts.map(function (q) { return q.id; }), left = set.filter(function (id) { return given.indexOf(id) < 0; }); if (!left.length) left = set;
    return left[Math.floor(Math.random() * left.length)];
  }
  function guests(G) { return G.agents.filter(function (a) { return a.guest; }); }
  // somewhere to stand: near the birthday person half the time, else any open floor in the home
  function wander(G, a) {
    var W = G.W, Pt = G.party, hon = Pt.honoree && G.people[Pt.honoree], others = G.agents.filter(function (o) { return o !== a; });
    var free = function (f, x, y) { return !others.some(function (o) { return o.f === f && Math.floor(o.x) === x && Math.floor(o.y) === y; }); };
    if (hon && hon.f === 0 && Math.random() < .5) {
      var ht = hon.tile(); if (SS.walkAgent(G, a, function (f, x, y) { return f === 0 && Math.abs(x - ht.x) + Math.abs(y - ht.y) <= 2 && (x !== ht.x || y !== ht.y) && free(f, x, y); })) return;
    }
    for (var k = 0; k < 20; k++) {
      var gx = W.ax + Math.floor(Math.random() * W.home.w), gy = W.ay + Math.floor(Math.random() * W.home.d);
      if (!W.walkable(0, gx, gy) || !free(0, gx, gy)) continue;
      if (SS.walkAgent(G, a, function (f, x, y) { return f === 0 && x === gx && y === gy; })) return;
    }
  }
  SS.partyTick = function (G, dt) {
    var Pt = G.party; Pt.t += dt;
    // the next group knocks, then comes in a moment later
    if (Pt.queue.length && !Pt.knock && Pt.t >= Pt.next) Pt.knock = { g: Pt.queue.shift(), t: Pt.t };
    if (Pt.knock && Pt.t - Pt.knock.t >= 2.5) { arrive(G, Pt.knock.g); Pt.knock = null; Pt.next = Pt.t + rand(25, 40); if (!Pt.queue.length) Pt.lastAt = Pt.t; }
    var gs = guests(G);
    gs.forEach(function (a) {
      if (a.delay > 0) { a.delay -= dt; return; }
      if (!a.inside && !a.entered) { // in through the front door
        a.entered = true; a.path = [{ f: 0, x: a.into[0] + .5, y: a.into[1] + .5, z: 0 }];
        a.arrive = function () { a.inside = true; a.wait = rand(.5, 2); if (a.kind === 'guest') { a.bubble = { icon: 'heart', until: performance.now() + 1500 }; if (Pt.honoree) say(G, a, 'Happy birthday, ' + cap(Pt.honoree) + '!'); else if (!Pt.talk || Pt.t > Pt.talk.until) say(G, a, 'Hello! Thanks for having us!'); } };
        return;
      }
      if (!a.inside || a.path.length) return;
      if (a.leaving) return;
      if (a.kind === 'dog') { // Biscuit stays near Priya, tail going
        var o = a.follow; if (!o || G.agents.indexOf(o) < 0) return;
        a.wait -= dt; if (a.wait > 0) return; a.wait = .5;
        if (Math.hypot(o.x - a.x, o.y - a.y) > 1.6) { var ot = o.tile(); SS.walkAgent(G, a, function (f, x, y) { return f === o.f && Math.abs(x - ot.x) + Math.abs(y - ot.y) === 1; }); }
        return;
      }
      a.wait -= dt; if (a.wait > 0) return;
      a.wait = 2;   // (if there's nowhere to go just now, try again in a moment)
      wander(G, a); if (a.path.length) a.arrive = function () { a.wait = rand(6, 14); };
    });
    // A full house of visitors: four or more guests in at once (spec 008, part E)
    var inG = gs.filter(function (a) { return a.kind === 'guest' && a.inside; }); if (inG.length >= 4) SS.moment(G, 'full-house', null, inG.slice(0, 2).map(function (a) { return a.who; }));
    // someone says something every few seconds
    Pt.talkNext -= dt;
    if (Pt.talkNext <= 0) { var in2 = gs.filter(function (a) { return a.kind === 'guest' && a.inside && !a.leaving; }); if (in2.length) say(G, in2[Math.floor(Math.random() * in2.length)]); Pt.talkNext = rand(5, 9); }
    if (Pt.talk && Pt.t > Pt.talk.until) Pt.talk = null;
    // after a few minutes with everyone here, they say goodbye and head home
    if (Pt.lastAt !== undefined && !Pt.ending && Pt.t > Pt.lastAt + 240) SS.endParty(G);
    if (Pt.ending) {
      gs.forEach(function (a, i) {
        if (a.leaving || a.delay > 0 || !a.inside) return;
        if (a.kind === 'dog') { if (a.follow && a.follow.leaving) leave(G, a); return; }
        if (Pt.t > Pt.ending + i * 2) leave(G, a);
      });
      if (!guests(G).length) { G.party = null; G.toast('WHAT A PARTY', 2600, 'Everyone headed home happy.'); }
    }
  };
  function leave(G, a) {
    var door = frontDoor(G.W); a.leaving = true;
    var gone = function () { var i = G.agents.indexOf(a); if (i >= 0) G.agents.splice(i, 1); };
    if (!door) { gone(); return; }
    var out = door.outside;
    if (SS.walkAgent(G, a, function (f, x, y) { return f === 0 && x === door.inside[0] && y === door.inside[1]; })) a.arrive = function () { a.path = [{ f: 0, x: out[0] + .5, y: out[1] + .5, z: 0 }]; a.arrive = gone; };
    else gone();
  }
  SS.endParty = function (G) { var Pt = G.party; if (!Pt || Pt.ending) return; Pt.ending = Pt.t; Pt.queue = []; Pt.knock = null; say(G, guests(G).filter(function (a) { return a.kind === 'guest'; })[0] || null, 'Thanks for a lovely party!'); if (!Pt.talk.a) Pt.talk = null; };
  // a tap on a guest: they say something to her; Biscuit just wags
  SS.partyTap = function (G, a) {
    if (!G.party) return;
    if (a.kind === 'dog') { a.bubble = { icon: 'heart', until: performance.now() + 1500 }; return; }
    say(G, a); a.wait = Math.max(a.wait, 3);
  };

  // ---------- drawn over the home: the knock at the door, and who's talking ----------
  SS.drawPartyOver = function (G, W, H, toScreen) {
    var Pt = G.party, c = G.c, t = G.t; if (!Pt) return; SS.use(c);
    if (Pt.knock && G.floor === 0) {
      var door = frontDoor(G.W), bx = 100, by = 40, faces = Pt.knock.g.faces || Pt.knock.g.people, bw = 8 + faces.length * 28 + 38;
      if (door) { var q = SS.vp(door.seg.x + .5, door.seg.y, 50), sc = toScreen(q[0], q[1]); bx = Math.max(4, Math.min(W - bw - 4, Math.round(sc[0] - 20))); by = Math.max(26, Math.round(sc[1] - 42)); }
      SS.knockBubble(c, bx, by, faces, t);
    }
    var T = Pt.talk;
    if (T && T.a && T.a.f === G.floor && G.agents.indexOf(T.a) >= 0) {
      var a = T.a, hp = SS.vp(a.x, a.y, a.f * SS.FH + (a.z || 0) + 44), s = toScreen(hp[0], hp[1]);
      var name = nameOf(a.who), lines = wrap(T.text, 132), w = Math.max(SS.tw(name, 5) + 12, Math.max.apply(null, lines.map(function (l) { return SS.vtw(l, 11); })) + 12), h = 12 + lines.length * 10;
      var x = Math.round(Math.max(4, Math.min(W - w - 30, s[0] - w / 2)))   /* clear of the view buttons on the right */, y = Math.round(Math.max(26, s[1] - h - 6));
      SS.card(x, y, w, h);
      var tx = Math.max(x + 6, Math.min(x + w - 6, s[0])); if (s[1] - 6 > y + h) { c.fillStyle = P.tray; c.beginPath(); c.moveTo(tx - 4, y + h - 1); c.lineTo(tx + 4, y + h - 1); c.lineTo(tx, y + h + 4); c.closePath(); c.fill(); }
      txt(name, x + 6, y + 4, P.rose, 5);
      lines.forEach(function (l, i) { SS.vt(l, x + 6, y + 9 + i * 10, P.dark, 11); });
    }
  };
  function wrap(s, maxW) {
    var words = s.split(' '), out = [], cur = '';
    words.forEach(function (wd) { var tst = cur ? cur + ' ' + wd : wd; if (SS.vtw(tst, 11) > maxW && cur) { out.push(cur); cur = wd; } else cur = tst; });
    if (cur) out.push(cur); return out;
  }
})();
