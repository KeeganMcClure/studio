// Life After: the Bag (L) with its items and the Recipes page (spec 002, 8, 9 and 10), drawn from mockup 07 bag v2
// (the bag) and mockup 09 notebook v1 (the Recipes page, which the Notebook shares). Both on the cardboard surface.
// The rules for what each item does live here too: eating, using, equipping, wearing a bag, reading, dropping, the
// lights and crafting. game.js hands in what they need (C) and gets back the two screens. window.LAS.
//
//   LAS.bag(C)       {screen, rules}: the Bag screen, and its rules for the checks
//   LAS.recipes(C)   the Recipes page: {draw(top, st), press(k, st), list(), ready(r), make(r)} (also the Notebook's)
//   LAS.tabs(C, names, on, l, r)   the header with the pages as tabs, and the clock line under it
(function () {
  var LAS = window.LAS = window.LAS || {};
  var P = LA.P, R = LA.R, px = LA.px, K = P.kraft, U = LAU, IT = LAI.ITEMS;
  var F8 = U.F8, F16 = U.F16, F12 = U.F12, PAPER = '#ece6d8', PAPERD = '#d2ccbe';
  function wrap(t, font, w) { U.g.font = font; return LA.wrap(U.g, t, w); }
  function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---- the header: <L, the pages as tabs, R>, and "Clock stopped · Day 3 · 7:40 AM" under it (mockups 07, 08, 09) ----
  LAS.tabs = function (C, names, on, l, r) {
    var g = U.g, W = U.W;
    R(g, P.card, 0, 0, W, 20); R(g, '#4e5854', 0, 20, W, 1);
    U.text('<L', 4, 6, F8, P.dim); U.text('R>', W - 20, 6, F8, P.dim);
    if (l) U.hit(0, 0, 30, 21, l); if (r) U.hit(W - 30, 0, 30, 21, r);
    g.font = F8; var tw = 0; names.forEach(function (t) { tw += g.measureText(t).width + 16; });
    var tx = Math.round((W - tw + 6) / 2);
    names.forEach(function (t, i) {
      var w = Math.round(g.measureText(t).width) + 10, o = i === on;
      R(g, o ? P.cardHi : P.card, tx, 3, w, 15); if (o) R(g, P.cyan, tx, 16, w, 2);
      U.text(t, tx + 5, 7, F8, o ? P.warm : P.dim);
      (function (i) { U.hit(tx, 0, w, 21, function () { if (i < on && l) l(); else if (i > on && r) r(); }); })(i);
      tx += w + 6;
    });
    if (!C.run) return;
    var run = C.run(), cl = 'Clock stopped · Day ' + run.clock.day + ' · ' + C.clockText(run.clock.min);
    U.center(cl, 23, F12, P.dim);
  };
  function button(g, x, y, t, on, dim) {
    g.font = F8; var w = Math.round(g.measureText(t).width) + 14;
    R(g, 'rgba(60,40,20,.35)', x + 1, y + 1, w, 15); R(g, on ? '#e2c48e' : K[0], x, y, w, 15); R(g, K[3], x, y + 14, w, 1);
    if (on) { g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(x - 1, y - 1, w + 2, 17); }
    U.text(t, x + 7, y + 4, F8, dim ? '#7a5a40' : P.marker);
    return w;
  }
  function tape(g, x, y, w, h) { LA.tape(g, x, y, w, h); }

  // ================= the Recipes page (shared by the Bag and the Notebook) =================
  LAS.recipes = function (C) {
    var RP = {};
    RP.list = function () { var known = C.run().surv.recipes; return LAI.RECIPES.filter(function (r) { return known.indexOf(r.id) >= 0; }); };
    // things a weapon fix can mend: worn weapons and tools that show a wear mark
    RP.worn = function () { return C.bag().items.filter(function (it) { return IT[it.id].wearMark && it.w != null && it.w < 100; }); };
    // each part as a chip: [label, have, need]; need 0 = a tool you keep
    RP.chips = function (r) {
      var plain = function (id) { return IT[id].name.replace(/ \(.*\)$/, ''); };
      var out = r.parts.map(function (p) { return { label: IT[p[0]].short, plain: plain(p[0]), have: C.count(p[0]), need: p[1] }; });
      r.tools.forEach(function (t) { out.push({ label: plain(t), plain: plain(t), have: C.has(t) ? 1 : 0, need: 0 }); });
      if (r.fix) out.push({ label: 'Something worn', plain: 'worn weapon or tool', have: RP.worn().length ? 1 : 0, need: 0 });
      return out;
    };
    RP.ready = function (r) { return !r.where && RP.chips(r).every(function (c) { return c.need ? c.have >= c.need : c.have > 0; }); };
    RP.missing = function (r) {
      if (r.where) return r.where;
      return 'Missing: ' + RP.chips(r).filter(function (c) { return c.need ? c.have < c.need : !c.have; }).map(function (c) {
        return c.need ? (c.need - c.have) + ' ' + c.plain.toLowerCase() : (/^[aeiou]/i.test(c.plain) ? 'an ' : 'a ') + c.plain.toLowerCase();
      }).join(', ');
    };
    RP.uses = function (r) {
      return 'Uses ' + r.parts.map(function (p) { return (p[1] === 1 && C.count(p[0]) === 1 ? 'your ' : '') + p[1] + ' ' + IT[p[0]].short.toLowerCase(); }).join(', ');
    };
    // make it: a small craft takes 15 minutes, half with Steady Hands (spec 002, 3 and 10)
    RP.make = function (r, target) {
      if (!RP.ready(r)) { U.toast(RP.missing(r) + '.'); return false; }
      if (r.fix && !target) {
        var worn = RP.worn();
        if (worn.length > 1) {
          var ch = worn.map(function (it) { return { label: IT[it.id].short + ' (' + Math.ceil(it.w / 25) + ' of 4)', run: function () { C.closeAsk(); RP.make(r, it); } }; });
          ch.push({ label: 'Not yet', no: true, run: function () { C.closeAsk(); } });
          C.choose('Fix which one?', ch, ch.length - 1);
          return false;
        }
        target = worn[0];
      }
      var min = C.halve(15, C.trait('steadyHands')), b = C.bag(), from = null;
      r.parts.forEach(function (p) {
        for (var k = 0; k < p[1]; k++) {
          for (var i = b.items.length - 1; i >= 0; i--) if (b.items[i].id === p[0]) {
            var it = b.items[i]; if (r.makes === 'nailbat' && p[0] === 'bat') from = it;
            if (--it.n <= 0) b.items.splice(i, 1); break;
          }
        }
      });
      C.pass(min);
      if (r.fix) { target.w = C.run().surv.skills.fixing >= 5 ? 100 : Math.min(100, target.w + r.fix); if (C.used0) C.used0('fixing'); U.toast('The ' + IT[target.id].short.toLowerCase() + ' is good for a while longer.'); }
      else {
        var made = { id: r.makes, n: 1 };
        if (from) { if (from.w != null) made.w = from.w; if (from.hand) made.hand = 1; }
        if (r.makes === 'torch') made.charge = IT.torch.burn;
        if (!C.give(made)) { C.dropItem(made); U.toast('You made a ' + IT[r.makes].short.toLowerCase() + '. No room, so it\'s at your feet.'); }
        else U.toast('You made a ' + IT[r.makes].short.toLowerCase() + '. (' + min + ' min)');
      }
      C.save(); return true;
    };
    function cardH(r, w) { var gl = wrap(r.text || '', F12, w - 16); return 12 + 11 + (r.where ? 0 : 16) + gl.length * 11 + (RP.ready(r) ? 20 : 14) + 4; }
    // the cards, as mockup 09's Recipes page: lit white with a Make button when you can, kraft with the missing parts in red when not
    RP.draw = function (top, st, bottom) {
      var g = U.g, W = U.W, list = RP.list(), INK = P.marker, RED = P.markR;
      bottom = bottom || U.H - 16;
      LA.cardboard(g, 4, top - 3, W - 8, bottom - top + 3);
      U.text('RECIPES I KNOW', 12, top + 5, F8, RED);
      var nr = list.filter(RP.ready).length, ct = list.length + ' known · ' + nr + ' ready';
      U.text(ct, W - 12 - U.width(ct, F12), top + 3, F12, INK);
      if (st.sel >= list.length) st.sel = Math.max(0, list.length - 1);
      var x = 10, w = W - 20, y0 = top + 18, room = bottom - 4 - y0, hs = list.map(function (r) { return cardH(r, w); }), ys = [], yy = 0;
      hs.forEach(function (h) { ys.push(yy); yy += h + 6; });
      st.off = st.off || 0;
      if (ys[st.sel] - st.off < 0) st.off = ys[st.sel];
      if (ys[st.sel] + hs[st.sel] - st.off > room) st.off = ys[st.sel] + hs[st.sel] - room;
      st.off = Math.max(0, Math.min(st.off, Math.max(0, yy - 6 - room)));
      if (!list.length) { U.text('No recipes yet.', 14, y0 + 4, F16, INK); return; }
      g.save(); g.beginPath(); g.rect(4, y0 - 3, W - 8, room + 6); g.clip();
      list.forEach(function (r, i) {
        var y = y0 + ys[i] - st.off, h = hs[i], ready = RP.ready(r), on = i === st.sel;
        if (y > bottom || y + h < y0 - 4) return;
        R(g, 'rgba(60,40,20,.35)', x + 2, y + 2, w, h); R(g, ready ? PAPER : K[0], x, y, w, h); R(g, ready ? PAPERD : K[2], x, y + h - 1, w, 1); R(g, ready ? PAPERD : K[2], x + w - 1, y, 1, h);
        if (on) { g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(x - 1, y - 1, w + 2, h + 2); R(g, P.cyan, x - 6, y + 5, 3, 7); px(g, P.cyan, x - 3, y + 8); }
        U.text(r.name.toUpperCase(), x + 6, y + 5, F8, RED);
        var kind = r.where ? 'Not in town' : 'Small craft · ' + C.halve(15, C.trait('steadyHands')) + ' min';
        U.text(kind, x + w - 6 - U.width(kind, F12), y + 3, F12, INK);
        var cy = y + 17;
        if (!r.where) {
          var cx = x + 6;
          RP.chips(r).forEach(function (c) {
            var have = c.need ? c.have >= c.need : c.have > 0, t = c.need ? c.label + ' ' + Math.min(c.have, c.need) + '/' + c.need : c.label, cw = Math.round(U.width(t, F12)) + 14;
            if (cx + cw > x + w - 4) { cx = x + 6; cy += 15; }
            R(g, have ? '#e2c48e' : '#e8cfc4', cx, cy, cw, 13); R(g, have ? K[2] : RED, cx, cy + 12, cw, 1);
            if (have) { R(g, INK, cx + 3, cy + 7, 2, 1); R(g, INK, cx + 4, cy + 8, 1, 1); R(g, INK, cx + 5, cy + 4, 1, 4); R(g, INK, cx + 6, cy + 3, 1, 2); }
            else { g.strokeStyle = RED; g.lineWidth = 1; g.beginPath(); g.moveTo(cx + 2.5, cy + 3.5); g.lineTo(cx + 7.5, cy + 8.5); g.moveTo(cx + 7.5, cy + 3.5); g.lineTo(cx + 2.5, cy + 8.5); g.stroke(); }
            U.text(t, cx + 10, cy, F12, have ? INK : RED); cx += cw + 4;
          });
          cy += 15;
        }
        wrap(r.text || '', F12, w - 16).forEach(function (t, k) { U.text(t, x + 6, cy + k * 11, F12, INK); });
        if (ready) {
          var by = y + h - 20, bw = button(g, x + 6, by, 'MAKE', on);
          U.text(RP.uses(r), x + 6 + bw + 8, by + 2, F12, INK);
          (function (r, i) { U.hit(x + 6, by, bw, 15, function () { if (st.sel === i) RP.make(r); else st.sel = i; }); })(r, i);
        } else { var miss = RP.missing(r); U.text(miss, x + w - 6 - U.width(miss, F12), y + h - 14, F12, RED); }
        (function (i) { U.hits.splice(ready ? U.hits.length - 1 : U.hits.length, 0, { x: x, y: Math.max(y, y0 - 3), w: w, h: h, fn: function () { st.sel = i; } }); })(i);
      });
      g.restore();
      if (st.off > 0) U.text('▲', W - 18, y0 - 2, F8, INK);
      if (st.off < yy - 6 - room) U.text('▼', W - 18, bottom - 10, F8, INK);
    };
    RP.press = function (k, st) {
      var list = RP.list(); if (!list.length) return false;
      if (k === 'up') { st.sel = (st.sel - 1 + list.length) % list.length; return true; }
      if (k === 'down') { st.sel = (st.sel + 1) % list.length; return true; }
      if (k === 'a') { RP.make(list[st.sel]); return true; }
      return false;
    };
    return RP;
  };

  // ================= the Bag =================
  LAS.bag = function (C) {
    var RP = LAS.recipes(C), st = { page: 'bag', cur: 0, focus: 'grid', btn: 0, rec: { sel: 0 } };
    var rules = {};

    // ---- what an item does (spec 002, 8 and 9) ----
    function canTool() { return C.has('canopener') ? 'canopener' : C.has('knife') ? 'knife' : null; }
    // eating takes 10 minutes; a can needs the can opener (10 minutes) or a knife (20 minutes, a noise ring of 3, part C)
    rules.eatTime = function (it) { var d = IT[it.id]; return d.can ? (canTool() === 'knife' ? 20 : 10) : 10; };
    rules.eat = function (it) {
      var d = IT[it.id], n = C.run().surv.needs;
      if (d.can && !canTool()) { U.toast('You need a can opener or a knife to open it.'); return false; }
      var min = rules.eatTime(it), knife = d.can && canTool() === 'knife';
      C.takeItem(it);
      n.hunger = Math.min(100, n.hunger + d.food);
      U.toast('You eat the ' + d.short.toLowerCase() + '. Hunger +' + d.food + '. (' + min + ' min)');
      if (C.ate) C.ate(it);
      C.pass(min, knife ? 3 : 0);
      if (C.run()) C.save(); return true;
    };
    // reading a how-to magazine or the field guide teaches its recipes: 30 minutes, 15 for the teacher (spec 002, 10)
    rules.read = function (it) {
      var d = IT[it.id], known = C.run().surv.recipes, fresh = (d.teaches || []).filter(function (r) { return known.indexOf(r) < 0; });
      if (!fresh.length) { U.toast('Nothing new in it.'); return false; }
      var min = C.run().surv.job === 'teacher' ? 15 : 30;
      C.pass(min);
      fresh.forEach(function (r) { known.push(r); });
      var names = fresh.map(function (id) { return LAI.RECIPES.filter(function (r) { return r.id === id; })[0].name.toLowerCase(); });
      U.toast('You learn the ' + names.join(' and the ') + '. (' + min + ' min)', 3000);
      C.save(); return true;
    };
    rules.equip = function (it) { C.bag().items.forEach(function (o) { delete o.hand; }); it.hand = 1; C.save(); };
    rules.unequip = function (it) { delete it.hand; C.save(); };
    // wearing a found bag: the old one comes off into your slots, if everything still fits
    rules.wear = function (it) {
      var b = C.bag(), old = b.worn, cap = b.pockets + IT[it.id].bag, after = C.used() - IT[it.id].slots + (old ? IT[old].slots : 0);
      if (after > cap) { U.toast('Not enough room to swap bags. Drop something first.'); return false; }
      b.items.splice(b.items.indexOf(it), 1); b.worn = it.id;
      if (old) b.items.push({ id: old, n: 1 });
      U.toast('You put on the ' + IT[it.id].short.toLowerCase() + '.'); C.save(); return true;
    };
    rules.drop = function (it) {
      var b = C.bag(), i = b.items.indexOf(it); if (i < 0) return false;
      b.items.splice(i, 1); delete it.hand;
      if (it.id === 'flashlight' && C.lights().flash) C.lights().set('flash', false);
      if (it.id === 'torch' && it.lit) { delete it.lit; C.lights().set('torch', false); }
      C.dropItem(it); U.toast('You leave the ' + IT[it.id].short.toLowerCase() + ' here.'); C.save(); return true;
    };
    // medicine, vices and the players: the rules live in src/survival.js (spec 003, 9 to 13)
    rules.use = function (it) { return C.useItem ? C.useItem(it) : false; };
    rules.reload = function (it) { return C.reload ? C.reload(it) : false; };
    rules.setDown = function (it) { return C.setDown ? C.setDown(it) : false; };
    // a torch burns 2 hours once lit and needs the lighter; only one light at a time
    rules.light = function (it) {
      var L = C.lights();
      if (it.id === 'flashlight') { L.toggleFlash(); return true; }
      if (it.lit) { delete it.lit; L.set('torch', false); U.toast('You put the torch out.'); C.save(); return true; }
      if (!C.has('lighter')) { U.toast('You need a lighter.'); return false; }
      C.bag().items.forEach(function (o) { delete o.lit; }); it.lit = 1; L.set('torch', true); U.toast('The torch catches.'); C.save(); return true;
    };
    rules.craftFor = function (it) {
      var list = RP.list(), i = list.findIndex(function (r) { return r.parts.some(function (p) { return p[0] === it.id; }) || r.tools.indexOf(it.id) >= 0 || r.fix && IT[it.id].wearMark; });
      if (i < 0) { U.toast('No recipe you know uses it.'); return false; }
      st.page = 'recipes'; st.rec.sel = i; st.rec.off = null; st.focus = 'grid'; return true;
    };
    // the buttons on an item's card, in the order the mockup shows them (the main action first, Drop last)
    rules.actions = function (it) {
      var d = IT[it.id], out = [];
      if (d.food) out.push(['EAT', rules.eat]);
      // a can eaten warm, on a stove, a lit torch for the line cook, or an open fire (spec 004, 3)
      if (d.can && C.cookHow && C.cookHow()) out.push(['COOK', function (it) { return C.cook(it); }]);
      var ut = C.useText ? C.useText(it) : d.kind === 'med' ? 'USE' : null;
      if (ut) out.push([ut, rules.use]);
      if (d.gun && C.count(d.ammo) && (it.ld || 0) < (C.shots ? C.shots(it.id) : 0)) out.push(['RELOAD', rules.reload]);
      if (it.id === 'boombox') out.push(['SET DOWN', rules.setDown]);
      if (d.kind === 'weapon') out.push(it.hand ? ['PUT AWAY', rules.unequip] : ['EQUIP', rules.equip]);
      if (it.id === 'flashlight') out.push([C.lights().flash ? 'TURN OFF' : 'TURN ON', rules.light]);
      if (it.id === 'torch') out.push([it.lit ? 'PUT OUT' : 'LIGHT', rules.light]);
      if (d.teaches) out.push(['READ', rules.read]);
      if (d.kind === 'bag') out.push(['WEAR', rules.wear]);
      if (d.kind === 'part' || it.id === 'bat' || (d.wearMark && it.w != null && it.w < 100)) out.push(['CRAFT', rules.craftFor]);
      out.push(['DROP', rules.drop]);
      return out;
    };
    function kindName(d) {
      return { food: 'Food', med: 'Medicine', weapon: 'Weapon', ammo: 'Ammo', tool: 'Tool', bag: 'Bag', part: 'Crafting part', keep: 'Keepsake', find: 'Find', key: 'Key' }[d.kind] ||
        (['cigarettes', 'whiskey', 'weed'].indexOf(d.id) >= 0 ? 'Vice' : 'Supplies');
    }
    rules.describe = function (it) {
      var d = IT[it.id], out = [];
      if (d.food) {
        out.push((d.id === 'spoiled' ? 'It smells off' : d.food >= 40 ? 'A solid meal' : d.food >= 20 ? 'A light meal' : 'A snack') + ': Hunger +' + d.food + '.');
        if (d.can) { var tl = canTool(); out.push(tl === 'canopener' ? 'Opening it takes 10 minutes with your can opener.' : tl === 'knife' ? 'Opening it with your knife takes 20 minutes, and it\'s noisy.' : 'You need a can opener or a knife to open it.'); }
        if (d.keeps && it.made != null) { var left = d.keeps - (C.run().clock.day - it.made); out.push('Goes stale in ' + left + ' day' + (left === 1 ? '' : 's') + '.'); }
      } else if (it.id === 'key') out.push('Opens ' + (it.name || 'a lock').replace(/^Key: /, '') + '.');
      else if (it.id === 'carkeys') out.push('For the ' + C.carLabel(it) + '.');
      else if (d.teaches) {
        var known = C.run().surv.recipes, fresh = d.teaches.filter(function (r) { return known.indexOf(r) < 0; });
        out.push(fresh.length ? 'Reading it takes ' + (C.run().surv.job === 'teacher' ? 15 : 30) + ' minutes and teaches you a recipe.' : 'You know everything in it.');
      } else if (d.text) out.push(d.text);
      if (d.cell === 'batteriesD' && it.id === 'flashlight') out.push('Batteries: ' + Math.ceil((it.charge || 0) / 60) + ' h left.' + (C.lights().flash ? ' It\'s on.' : ''));
      if (it.id === 'torch') out.push(Math.ceil((it.charge == null ? IT.torch.burn : it.charge) / 60 * 2) / 2 + ' h left to burn.' + (it.lit ? ' It\'s lit.' : ''));
      if (d.wearMark) out.push('Wear: ' + Math.ceil((it.w == null ? 100 : it.w) / 25) + ' of 4 marks left.');
      if (d.gun) out.push('Rounds carried: ' + C.count(d.ammo) + '.');
      if (it.hand) out.push('In your hand.');
      return out;
    };
    rules.kindLine = function (it) { var d = IT[it.id]; return kindName(d) + ' · ' + d.slots + ' slot' + (d.slots > 1 ? 's' : '') + (d.stack > 1 ? ' · stacks to ' + d.stack : ''); };

    // ---- the grid's layout: pockets in rows of 4, the worn bag's rows under them; squares shrink to fit the screen ----
    function lay() {
      var b = C.bag(), n = b.pockets, bn = b.worn ? IT[b.worn].bag : 0, pr = Math.ceil(n / 4), br = Math.ceil(bn / 4), H = U.H;
      var L = StudioSlots.layout(b.items.map(function (it) { return IT[it.id].slots; }), bn ? [n, bn] : [n], 4);
      var py = 35, sizes = [[30, 4], [28, 4], [26, 3], [24, 3], [22, 3], [20, 2]], s = 20, gap = 2, ph = 0, by = 0;
      for (var i = 0; i < sizes.length; i++) {
        s = sizes[i][0]; gap = sizes[i][1];
        by = py + 20 + pr * (s + gap) - gap + 8;
        ph = (br ? by + 14 + br * (s + gap) - gap : by - 8) + 8 - py;
        ph = Math.max(ph, (br ? by + 14 : py + 20 + s + 6) - py + 56);
        if (py + ph + 6 + 64 + 16 <= H) break;
      }
      var gx = 10, cells = L.cells.map(function (c, k) {
        var inBag = c.group === 1, row = inBag ? c.y - pr : c.y;
        return { x: gx + c.x * (s + gap), y: (inBag ? by + 14 : py + 20) + row * (s + gap) };
      });
      return { L: L, s: s, gap: gap, py: py, ph: ph, by: by, br: br, pr: pr, gx: gx, cells: cells, rx: gx + 4 * (s + gap) + 6 };
    }
    function picked(G) { var c = G.L.cells[st.cur]; return c && c.item >= 0 ? C.bag().items[c.item] : null; }
    function slot(g, x, y, w, s, it) {
      R(g, 'rgba(60,40,20,.35)', x + 1, y + 1, w, s); R(g, it ? '#e2c48e' : K[2], x, y, w, s);
      R(g, K[3], x, y + s - 1, w, 1); R(g, K[3], x + w - 1, y, 1, s); R(g, K[0], x, y, w, 1); R(g, K[0], x, y, 1, s);
      if (!it) { for (var i = x + 3; i < x + w - 3; i += 3) { px(g, K[3], i, y + 3); px(g, K[3], i, y + s - 4); } return; }
      var d = IT[it.id];
      LAIC.draw(g, it.id, x + ((w - 20) >> 1), y + Math.max(1, (s - 20) >> 1) - (s >= 26 ? 2 : 0));
      if (it.n > 1) { var t = 'x' + it.n; U.text(t, x + w - U.width(t, F12) - 2, y + s - 11, F12, P.marker); }
      var marks = d.wearMark ? Math.ceil((it.w == null ? 100 : it.w) / 25) : it.id === 'flashlight' ? Math.ceil((it.charge || 0) / 120) : -1;
      if (marks >= 0) for (var k = 0; k < 4; k++) R(g, k < marks ? P.marker : K[3], x + 3 + k * 4, y + s - 4, 3, 2);
      if (it.hand) { R(g, P.markR, x + w - 6, y + 2, 4, 4); }
      if (it.lit || it.id === 'flashlight' && C.lights().flash) { R(g, '#ffd070', x + 2, y + 2, 3, 3); }
    }
    function drawBagPage() {
      var g = U.g, W = U.W, H = U.H, G = lay(), b = C.bag(), s = G.s, INK = P.marker, RED = P.markR;
      if (st.cur >= G.L.cells.length) st.cur = Math.max(0, G.L.cells.length - 1);
      st.cur = StudioSlots.home(G.L, st.cur);
      LA.cardboard(g, 4, G.py, W - 8, G.ph); tape(g, W - 30, G.py - 2, 20, 5);
      U.text('POCKETS', G.gx, G.py + 8, F8, RED); if (G.gx + 62 + U.width(b.pockets + ' slots', F12) < G.rx - 4) U.text(b.pockets + ' slots', G.gx + 62, G.py + 6, F12, INK);
      if (G.br) { var bl = IT[b.worn].short.toUpperCase(); U.text(bl, G.gx, G.by + 2, F8, RED); U.text('+' + IT[b.worn].bag, G.gx + U.width(bl, F8) + 6, G.by, F12, INK); }
      // the squares: a two-square thing in one row is one wide square
      G.L.cells.forEach(function (c, k) {
        var p = G.cells[k], it = c.item >= 0 ? b.items[c.item] : null;
        if (it && !c.first) { var f = G.L.first[c.item]; if (G.L.cells[f].y === c.y) return; }
        var wide = it && c.first && IT[it.id].slots > 1 && G.L.cells[k + 1] && G.L.cells[k + 1].y === c.y;
        var w = wide ? s * 2 + G.gap : s;
        if (it && !c.first) { g.globalAlpha = 0.5; slot(g, p.x, p.y, w, s, it); g.globalAlpha = 1; }
        else slot(g, p.x, p.y, w, s, it);
        var on = st.page === 'bag' && StudioSlots.home(G.L, st.cur) === k;
        if (on) { g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(p.x - 1, p.y - 1, w + 2, s + 2); }
        U.hit(p.x, p.y, w, s, function () { if (st.cur === k && it) { st.focus = 'card'; st.btn = 0; } else { st.cur = k; st.focus = 'grid'; } });
      });
      // the right column: in hand, slots used, walk speed (mockup 07)
      var rx = G.rx, rw = W - 8 - rx, hand = b.items.filter(function (it) { return it.hand; })[0];
      U.text('IN HAND', rx, G.py + 8, F8, RED);
      R(g, 'rgba(60,40,20,.35)', rx + 1, G.py + 21, rw - 2, s); R(g, hand ? '#e2c48e' : K[2], rx, G.py + 20, rw - 4, s);
      if (hand) { LAIC.draw(g, hand.id, rx + 2, G.py + 20 + ((s - 20) >> 1)); var hl = wrap(IT[hand.id].short, F12, rw - 30); hl.slice(0, 2).forEach(function (t, k) { U.text(t, rx + 24, G.py + 20 + (hl.length > 1 ? 3 : 8) + k * 10, F12, INK); }); }
      else U.text('Nothing', rx + 6, G.py + 20 + (s >> 1) - 6, F12, INK);
      var ys = G.br ? G.by + 14 : G.py + 20 + s + 6;
      U.text('Slots', rx, ys, F12, INK); U.text(C.used() + ' of ' + C.cap(), rx, ys + 11, F12, INK);
      U.text('Walk', rx, ys + 28, F12, INK); U.text((C.slow() ? 2 : 1) + ' min', rx, ys + 39, F12, INK);
      // the picked item's card, with its actions as buttons
      var it = picked(G), cy = G.py + G.ph + 6, ch = H - 16 - cy;
      LA.cardboard(g, 4, cy, W - 8, ch);
      if (!it) { U.text('An empty slot.', 12, cy + 8, F16, INK); return; }
      var d = IT[it.id];
      LAIC.draw(g, it.id, 10, cy + 4);
      var title = d.short.toUpperCase(); if (U.width(title, F8) > W - 46) U.text(d.short, 32, cy + 3, F16, RED); else U.text(title, 32, cy + 7, F8, RED);
      U.text(rules.kindLine(it), 32, cy + 16, F12, INK);
      var body = []; rules.describe(it).forEach(function (l) { body = body.concat(wrap(l, F16, W - 28)); });
      var acts = rules.actions(it), btY = cy + ch - 22, maxL = Math.max(0, Math.floor((btY - 2 - (cy + 28)) / 13));
      body.slice(0, maxL).forEach(function (t, k) { U.text(t, 12, cy + 28 + k * 13, F16, INK); });
      if (st.btn >= acts.length) st.btn = acts.length - 1;
      var bx = 12;
      acts.forEach(function (a, i) {
        var on = st.focus === 'card' && st.btn === i, w = button(g, bx, btY, a[0], on);
        (function (i, x0) { U.hit(x0, btY, w, 15, function () { st.focus = 'card'; st.btn = i; runAct(); }); })(i, bx);
        bx += w + 10;
      });
    }
    function runAct() { var G = lay(), it = picked(G); if (!it) { st.focus = 'grid'; return; } var a = rules.actions(it)[st.btn]; if (!a) return; var keep = st.page; a[1](it); if (st.page === keep) st.focus = 'grid'; }
    function close() { st.focus = 'grid'; C.go('map'); }
    function toRecipes() { st.page = 'recipes'; st.focus = 'grid'; }
    function toBag() { st.page = 'bag'; }
    var screen = {
      enter: function (page) { st.page = page || 'bag'; st.focus = 'grid'; st.btn = 0; },
      draw: function () {
        var g = U.g; R(g, '#101416', 0, 0, U.W, U.H);
        // the pages in the bible's order (Bag): Recipes, your bag, then each companion's bag (none in this slice)
        LAS.tabs(C, ['RECIPES', 'BAG'], st.page === 'bag' ? 1 : 0, st.page === 'bag' ? toRecipes : null, st.page === 'recipes' ? toBag : null);
        if (st.page === 'bag') { drawBagPage(); U.help(st.focus === 'card' ? 'A pick   B back' : 'A use   B back   L/R page'); }
        else { RP.draw(39, st.rec); U.help('A make   B back   L/R page'); }
      },
      press: function (k) {
        if (k === 'start') { close(); return; }
        if (st.page === 'recipes') {
          if (k === 'b') close(); else if (k === 'r') toBag(); else RP.press(k, st.rec);
          return;
        }
        var G = lay();
        if (st.focus === 'card') {
          var it = picked(G), n = it ? rules.actions(it).length : 0;
          if (k === 'b' || k === 'up' || k === 'down') { st.focus = 'grid'; if (k !== 'b') st.cur = StudioSlots.move(G.L, st.cur, k); return; }
          if (k === 'left') st.btn = (st.btn - 1 + n) % n; else if (k === 'right') st.btn = (st.btn + 1) % n; else if (k === 'a') runAct();
          return;
        }
        if (k === 'b') close();
        else if (k === 'l') toRecipes();
        else if (k === 'a') { if (picked(G)) { st.focus = 'card'; st.btn = 0; } }
        else if (k === 'up' || k === 'down' || k === 'left' || k === 'right') st.cur = StudioSlots.move(G.L, st.cur, k);
      }
    };
    return { screen: screen, rules: rules, recipes: RP, st: st, lay: lay };
  };
})();
