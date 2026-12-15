// Sarah's Sim: Wind down together (bible, Winding down; spec 006, part D; Finish-art Job 3, Dec 8).
// In Keegan's bubble, WIND DOWN (a pot leaf icon) asks which: the joint, the bong or a brownie. They sit together on the couch
// (the bed when there's no couch) and share it, light and giggly. The joint is held and passed between them; the bong and the
// brownies sit on the nearest table, or one of them holds it. Smoke wisps are code, like the steam. It fills fun and makes them
// a little hungry (the munchies), and it never makes anything go wrong. No brands or strain names.
// The props are pictures (prop-joint, prop-bong, prop-brownies, prop-brownie-plate). prop-bong is a stand-in until Keegan's
// reference photo: the art thread swaps the picture under the same id.
(function () {
  var WD = SS.WD = {};
  WD.ITEMS = [
    { k: 'joint', name: 'JOINT', table: null, hand: 'prop-joint', smoke: true },
    { k: 'bong', name: 'BONG', table: 'prop-bong', hand: 'prop-bong', smoke: true },
    { k: 'brownie', name: 'BROWNIE', table: 'prop-brownies', hand: 'prop-brownie-plate', smoke: false }
  ];
  // the props are pictures with no code drawing: with the art off (?art=code) the button stays hidden, as before
  WD.ready = function () { var A = SS.ART; return !!(A && !A.code && A.entry && ['prop-joint', 'prop-bong', 'prop-brownies', 'prop-brownie-plate'].every(function (id) { return A.entry(id); })); };
  WD.item = function (k) { return WD.ITEMS.filter(function (it) { return it.k === k; })[0]; };
  // the action: on the couch, or lying on the bed with no couch in the home
  WD.act = function (G, k) {
    var sofa = G.W.pieces.some(function (p) { return G.W.def(p).use === 'sofa' && G.W.useTiles(p).length; });
    return { name: 'WIND DOWN', sub: 'TOGETHER', icon: 'leaf', dur: 16, how: sofa ? 'sit' : 'lie', together: true, with: sofa ? 'sofa' : 'bed', wind: k, fill: { fun: .4, hunger: -.12 } };
  };
  // the bubble's button: pick what they share
  WD.start = function (G, target) {
    if (SS.ART && SS.ART.warm) SS.ART.warm(['prop-joint', 'prop-bong', 'prop-brownies', 'prop-brownie-plate']);   // decoded before they sit down
    G.confirm = { title: 'WIND DOWN TOGETHER', text: 'Something to share on the couch?', options: ['NOT NOW'].concat(WD.ITEMS.map(function (it) { return it.name; })), cur: 1,
      pick: function (i) {
        if (!i) return;
        var r = SS.chooseAction(G, target, WD.act(G, WD.ITEMS[i - 1].k));
        if (r === 'busy') G.toast('KEEGAN IS ' + G.kday.text.toUpperCase(), 2000, 'It\'s lined up for when he\'s done.');
        if (r === 'queued') G.toast('LINED UP', 700); if (r === 'full') G.toast('3 THINGS ARE LINED UP ALREADY', 1200);
      } };
  };
  // the one winding down right now, or null
  function on(G) { var J = G && G.act; return J && J.started && J.job && J.job.act && J.job.act.wind ? J : null; }
  WD.on = function (G) { var J = on(G); return J ? J.job.act.wind : null; };
  // the nearest table to the couch they're on (same floor, within 3 tiles), for the bong and the brownies
  function tableNear(G, a) {
    var W = G.W, best = null, bd = 3.2;
    W.pieces.forEach(function (p) {
      var d = W.def(p); if (d.tab !== 'tables' || d.kind === 'wall' || W.floorOf(p) !== a.f) return;
      var k = Math.hypot(p.x + .5 - a.x, p.y + .5 - a.y); if (k < bd) { bd = k; best = p; }
    });
    return best;
  }
  WD.tableNear = function (G, a) { return tableNear(G, a); };
  function boxOf(G, p) { var h = (G.lastHits || []).filter(function (q) { return q.piece === p && q.box; })[0]; return h && h.box; }
  // whose turn it is: the joint and the bong pass between them every few seconds
  function turnOf(J) { return Math.floor((J.t || 0) / 4) % 2 ? 'keegan' : 'sarah'; }
  function wisps(c, x, y, t) {
    var k = Math.floor(t / 180) % 6;
    c.fillStyle = 'rgba(240,236,232,.7)'; c.fillRect(x, y - 2 - k, 1, 2);
    c.fillStyle = 'rgba(240,236,232,.45)'; c.fillRect(x + ((k >> 1) % 2 ? 1 : -1), y - 6 - ((k + 3) % 6), 1, 2);
  }
  function draw(c, id, x, y) { var A = SS.ART; if (!A || !A.has(id, 'one')) return false; A.draw(c, id, 'one', Math.round(x), Math.round(y), {}); return true; }
  // drawn over each of them as they're drawn (together.js TG.over): in a hand, or once (with Sarah) on the table
  WD.over = function (c, a, p, lieAt) {
    var G = SS.G, J = on(G); if (!J || (a.who !== 'sarah' && a.who !== 'keegan')) return;
    if (a.who === 'keegan' && J.waitK) return;
    if (a.sitMode === 'back') return;   // nothing in the hand drawn on a back view (Dec 15)
    var it = WD.item(J.job.act.wind); if (!it) return;
    var t = performance.now(), s = G.people.sarah, tbl = it.table && tableNear(G, s), bx = tbl && boxOf(G, tbl);
    if (bx) { // on the table: drawn once, with Sarah; the bong's smoke rises from it on its turns
      if (a.who !== 'sarah') return;
      var tx = (bx[0] + bx[2]) / 2, ty = bx[1] + 3;
      draw(c, it.table, tx, ty);
      if (it.smoke && Math.floor((J.t || 0) / 2) % 2) wisps(c, Math.round(tx + 1), Math.round(ty - 13), t);
      return;
    }
    if (it.k !== 'brownie' && turnOf(J) !== a.who) return;   // one joint, one bong: passed back and forth
    // in the hand on the outer side, away from the other one, so the one drawn in front never hides it
    var other = G.people[a.who === 'sarah' ? 'keegan' : 'sarah'], ox = other && other.lastP ? other.lastP[0] : null, bx0 = lieAt ? lieAt[0] : p[0];
    var side = ox === null || Math.abs(ox - bx0) < 1 ? (a.flip ? -1 : 1) : (bx0 < ox ? -1 : 1);
    var hx = bx0 + side * 6, hy = lieAt ? lieAt[1] + 6 : a.top !== undefined ? a.top + (a.pose === 'sit' ? 21 : 19) : p[1] - 18;   // at the lap, measured from the head as drawn
    if (draw(c, it.hand, hx, hy) && it.smoke) wisps(c, Math.round(hx + (it.k === 'joint' ? side * 2 : 1)), Math.round(hy - (it.k === 'joint' ? 2 : 12)), t);
  };
  // done: the memory book moment
  WD.done = function (G, a) { if (a && a.wind) SS.moment(G, 'wind-down'); };
})();
