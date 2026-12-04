// Life After: the death screen and the best runs (spec 004, 9 and 10; mockup 13). A ruled notebook page taped to the
// cardboard, with the survivor's faded photo taped on: name, job, want, how long they lasted, how they died, the big
// moments with their days, the rank among the best runs, the seed, preset and season; then New world, Same seed and
// Best runs. Title → Best runs shows the three presets' lists, flipped with L and R. window.LADE.
//
//   var DE = LADE.make(C)   C: {U, store, newRecord, go, newWorld(o), portrait(sv)}
//   DE.story(run, cause, where)   what the page says, worked out before la.run is cleared
//   DE.record(story)              adds the run to la.record's list for its preset; returns its rank (1 to 5) or 0
(function () {
  var P = LA.P, R = LA.R, px = LA.px, K = P.kraft, INK = P.marker, RED = P.markR;
  var PAPER = '#ece6d8', PAPERD = '#d2ccbe', RULE = '#b8c4cc', MARGIN = '#d89a8a', GREY = '#6e6a62';
  var ORD = ['', 'Best', '2nd best', '3rd best', '4th best', '5th best'];
  var SKILL = { melee: 'Melee', guns: 'Guns', sneak: 'Sneak', medicine: 'Medicine', fixing: 'Fixing', outdoors: 'Outdoors', cooking: 'Cooking', talk: 'Talk' };

  function make(C) {
    var U = C.U, F8 = U.F8, F12 = U.F12, F16 = U.F16, DE = {}, st = { sel: 0 }, bst = { page: 1 };
    function lasted(r) {
      var mins = Math.max(0, (r.clock.day - 1) * 1440 + r.clock.min - 7 * 60), d = Math.floor(mins / 1440), h = Math.floor((mins % 1440) / 60);
      return { mins: mins, d: d, h: h, text: 'Lasted ' + (d ? d + ' day' + (d === 1 ? '' : 's') + ', ' : '') + h + ' hour' + (h === 1 ? '' : 's') + '.' };
    }
    // how they died, in two short lines (spec 004, 9)
    function how(cause, where, sv) {
      if (cause === 'starved') return ['Starved' + (where ? ',' : '.'), where ? where + '.' : ''];
      if (cause === 'turned') return ['Bitten, and turned', where ? where + '.' : 'in the end.'];
      if (cause === 'bled') return ['Bled out', where ? where + '.' : 'alone.'];
      if (cause === 'bite' || cause === 'scratch') return ['Killed by the dead', where ? where + '.' : 'out there.'];
      if (cause === 'fire') return ['Caught in the fire', where ? where + '.' : 'at home.'];
      var inf = sv && sv.wounds && sv.wounds.some(function (w) { return w.k === 'infected'; });
      return [inf ? 'An infected wound' : 'Worn down by wounds', where ? where + '.' : 'in the end.'];
    }
    DE.story = function (r, cause, where) {
      var sv = r.surv, L = lasted(r), pr = LAD.PRESETS.filter(function (p) { return p.id === r.preset; })[0];
      return { name: sv.name, job: sv.job, want: sv.want, looks: sv.looks, lasted: L, how: how(cause, where, sv), cause: cause, moments: (r.moments || []).slice(),
        seed: r.seed, preset: r.preset, presetName: pr ? pr.name : r.preset, season: r.startSeason, seasonPick: r.seasonPick, rank: 0, day: r.clock.day };
    };
    DE.record = function (s) {
      var rec = C.store.get('record', null) || C.newRecord(), list = rec[s.preset] = rec[s.preset] || [];
      var d = new Date(), e = { days: s.lasted.d, hours: s.lasted.h, mins: s.lasted.mins, name: s.name, job: s.job, cause: s.how[0], seed: s.seed, season: s.season, date: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) };
      list.push(e); list.sort(function (a, b) { return (b.mins != null ? b.mins : b.days * 1440) - (a.mins != null ? a.mins : a.days * 1440); });
      rec[s.preset] = list.slice(0, 5);
      C.store.set('record', rec);
      var i = rec[s.preset].indexOf(e); s.rank = i >= 0 ? i + 1 : 0;
      return s.rank;
    };
    DE.moment = function (r, text) { (r.moments = r.moments || []).push({ day: r.clock.day, text: text }); };
    DE.skillLine = function (skill, lv) { return (SKILL[skill] || skill) + ' reached ' + lv + '.'; };

    // ---------------- the page (mockup 13) ----------------
    function cardboard(g, x, y, w, h) {
      R(g, 'rgba(0,0,0,.4)', x + 2, y + 2, w, h); R(g, K[1], x, y, w, h);
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.fillStyle = K[0]; g.beginPath(); g.ellipse(x + w * 0.32, y + h * 0.3, w * 0.34, h * 0.32, 0, 0, 7); g.fill(); g.restore();
      R(g, K[2], x, y, w, 2); R(g, K[2], x, y, 2, h); R(g, K[3], x, y + h - 2, w, 2); R(g, K[3], x + w - 2, y, 2, h);
      for (var i = x + 3; i < x + w - 3; i += 4) { px(g, K[3], i, y + 1); px(g, K[0], i + 1, y); px(g, K[0], i + 2, y); }
    }
    function tape(g, x, y, w, h) { R(g, P.tape[1], x, y, w, h); R(g, P.tape[0], x, y, w, 1); R(g, P.tape[2], x, y + h - 1, w, 1); for (var i = x; i < x + w; i += 3) px(g, P.tape[2], i, y + h); }
    function sheet(g, x, y, w, h, lh) {
      R(g, 'rgba(30,20,10,.45)', x + 3, y + 3, w, h); R(g, PAPER, x, y, w, h); R(g, PAPERD, x, y + h - 1, w, 1); R(g, PAPERD, x + w - 1, y, 1, h);
      for (var ly = y + 20; ly < y + h - 4; ly += lh) R(g, RULE, x + 2, ly, w - 4, 1); R(g, MARGIN, x + 22, y + 2, 1, h - 4);
      for (var hx = x + 10; hx < x + w - 6; hx += 14) { R(g, K[1], hx, y, 5, 3); R(g, PAPERD, hx, y + 3, 5, 1); }
    }
    var photoC = {};
    function photo(g, x, y, s) {
      var k = JSON.stringify([s.looks, s.job]), j = LAD.job(s.job);
      var pt = photoC[k] || (photoC[k] = LA.portrait(Object.assign({ mood: 'ok' }, LA.dress(s.looks, j ? j.outfit : 'coverall'))));
      var w = 56, h = 64; R(g, 'rgba(30,20,10,.45)', x + 3, y + 3, w, h); R(g, '#f4f0e6', x, y, w, h); R(g, '#d8d2c4', x, y + h - 1, w, 1); R(g, '#d8d2c4', x + w - 1, y, 1, h);
      g.drawImage(pt, 8, 6, 48, 50, x + 4, y + 4, 48, 50);
      R(g, 'rgba(232,210,170,.22)', x + 4, y + 4, 48, 50);
      tape(g, x + 15, y - 3, 26, 6);
    }
    function button(g, x, y, w, t, on) {
      g.font = F16; R(g, 'rgba(60,40,20,.35)', x + 1, y + 1, w, 17); R(g, on ? '#e2c48e' : K[0], x, y, w, 17); R(g, K[3], x, y + 16, w, 1);
      if (on) { g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(x - 1, y - 1, w + 2, 19); }
      U.text(t, x + (w - U.width(t, F16)) / 2, y + 1, F16, INK);
    }
    function rows(s) {
      return [
        { t: 'New world', a: function () { C.store && (C.S().dead = null); C.newWorld(); } },
        { t: 'Same seed', a: function () { C.S().dead = null; C.newWorld({ seed: s.seed, preset: s.preset, season: s.seasonPick || s.season }); } },
        { t: 'Best runs', a: function () { bst.page = Math.max(0, LAD.PRESETS.map(function (p) { return p.id; }).indexOf(s.preset)); C.go('best', 'dead'); } }
      ];
    }
    DE.dead = {
      enter: function () { st.sel = 0; },
      draw: function () {
        var g = U.g, W = U.W, H = U.H, s = C.S().dead; if (!s) return;
        R(g, '#0c0e10', 0, 0, W, H);
        var lh = 14, bt = H - 13 - 24, top = 4; cardboard(g, 4, top, W - 8, bt - top - 4);
        var sx = 10, sy = top + 6, sw = W - 20, sh = bt - top - 36; sheet(g, sx, sy, sw, sh, lh); tape(g, sx + sw / 2 - 60, sy - 3, 22, 6);
        photo(g, sx + sw - 62, sy + 8, s);
        var tx = sx + 28, line = function (n) { return sy + 20 + n * lh - 13; };
        var nm = s.name.toUpperCase(); g.font = '16px "Press Start 2P"'; if (g.measureText(nm).width > sw - 100) U.text(nm, tx, sy + 10, F8, INK); else U.text(nm, tx, sy + 8, '16px "Press Start 2P"', INK);
        // on a short screen the two blank lines go, so the whole story still fits
        var gap = (sh - 24) / lh >= 15 ? 1 : 0, j = LAD.job(s.job), wt = LAD.want(s.want);
        U.text(j.name + '.', tx, line(2), F16, INK); U.text('Want: ' + wt.name + '.', tx, line(3), F16, INK);
        U.text(s.lasted.text, tx, line(4 + gap), F16, RED);
        s.how.forEach(function (t, i) { if (t) U.text(t, tx, line(5 + gap + i), F16, INK); });
        var my = line(7 + 2 * gap) + 3; U.text('BIG MOMENTS', tx, my, F8, RED);
        var room = Math.max(1, Math.floor((sy + sh - 4 - line(8 + 2 * gap)) / lh) - (s.rank ? 1 : 0)), ms = s.moments.length > room ? s.moments.slice(0, room - 1).concat([{ day: null, text: '…and ' + (s.moments.length - room + 1) + ' more.' }]) : s.moments;
        if (ms.length) ms.forEach(function (m, i) {
          var y = line(8 + 2 * gap + i); if (m.day != null) { R(g, INK, sx + 12, y + 6, 6, 2); U.text('DAY ' + m.day, tx, y + 2, F12, GREY); }
          var t = m.text; g.font = F16; while (g.measureText(t).width > sw - 70 && t.length > 4) t = t.slice(0, -2);
          U.text(t, tx + 34, y, F16, INK);
        });
        else U.text('None. It was a short one.', tx, line(8 + 2 * gap), F16, GREY);
        if (s.rank) { var by = line(8 + 2 * gap + Math.max(1, ms.length)); U.text(ORD[s.rank] + ' run on ' + s.presetName + '.', tx, by + 2, F12, RED); }
        var sd = 'Seed ' + s.seed + ' · ' + s.presetName + ' · ' + s.season; U.text(sd, (W - U.width(sd, F16)) / 2, sy + sh + 5, F16, INK);
        var bw = (W - 8 - 2 * 6) / 3 | 0, rs = rows(s);
        rs.forEach(function (r, i) { var x = 4 + i * (bw + 6); button(g, x, bt, bw, r.t, i === st.sel); (function (i) { U.hit(x, bt, bw, 17, function () { st.sel = i; rs[i].a(); }); })(i); });
        R(g, '#101416', 0, H - 13, W, 13); U.center('Left/Right pick   A go', H - 13, F12, '#c8ccc0');
      },
      press: function (k) {
        var s = C.S().dead; if (!s) return;
        if (k === 'left') st.sel = (st.sel + 2) % 3; else if (k === 'right') st.sel = (st.sel + 1) % 3;
        else if (k === 'a') rows(s)[st.sel].a();
      }
    };
    DE.st = st;

    // ---------------- best runs: one list per preset, flipped with L and R (spec 004, 10) ----------------
    var from = 'title';
    DE.best = {
      enter: function (arg) { from = arg === 'dead' ? 'dead' : 'title'; if (arg !== 'dead') bst.page = 1; },
      draw: function () {
        var g = U.g, W = U.W, H = U.H, rec = C.store.get('record', null) || C.newRecord(), pr = LAD.PRESETS[bst.page], list = rec[pr.id] || [];
        R(g, '#101416', 0, 0, W, H);
        LAS.tabs(C, LAD.PRESETS.map(function (p) { return p.name.toUpperCase(); }), bst.page, bst.page > 0 ? function () { bst.page--; } : null, bst.page < 2 ? function () { bst.page++; } : null);
        U.center('BEST RUNS', 25, F8, P.warm);
        var y = 40, ch = Math.min(52, Math.floor((H - 16 - y) / 5) - 4);
        if (!list.length) { LA.cardboard(g, 4, y, W - 8, 40); U.text('No runs yet on ' + pr.name + '.', 12, y + 12, F16, INK); }
        list.forEach(function (r, i) {
          LA.cardboard(g, 4, y, W - 8, ch);
          U.text((i + 1) + '.', 10, y + 4, F8, RED);
          var j = LAD.job(r.job), days = r.days != null ? r.days : 0, hours = r.hours || 0;
          U.text(r.name, 28, y + 1, F16, INK); var dl = days + 'd ' + hours + 'h'; U.text(dl, W - 12 - U.width(dl, '8px "Press Start 2P"'), y + 4, '8px "Press Start 2P"', RED);
          if (ch >= 30) U.text((j ? j.name : '') + ' · ' + (r.cause || ''), 28, y + 14, F12, INK);
          if (ch >= 42) U.text('Seed ' + r.seed + (r.date ? ' · ' + r.date : ''), 28, y + 26, F12, GREY);
          y += ch + 4;
        });
        U.help('L/R preset   B back');
      },
      press: function (k) {
        if (k === 'b' || k === 'start' || k === 'a') { C.go(from === 'dead' && C.S().dead ? 'dead' : 'title'); return; }
        if (k === 'l' || k === 'left') bst.page = Math.max(0, bst.page - 1); else if (k === 'r' || k === 'right') bst.page = Math.min(2, bst.page + 1);
      }
    };
    DE.bst = bst;
    return DE;
  }
  window.LADE = { make: make };
})();
