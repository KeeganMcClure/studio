// Studio marks: what one finished job leaves behind for later ones (a case closed, a contract done, a run ended), for
// every game. Set Dec 2, 2026 from Black Lantern spec 025 (cases that leave marks on each other). Knows nothing about
// any game: a mark is a short id plus who set it, and the game decides what each one means.
//
//   StudioMarks.add(list, id, by)          adds the mark id, set by `by`, unless it's already there; returns list
//   StudioMarks.has(list, id)              true when the mark is set
//   StudioMarks.by(list, id)               who set it, or null
//   StudioMarks.clearBy(list, by)          a new list without the marks `by` set (a job started over)
//   StudioMarks.ties(list, reads, ok)      who set any of the marks in `reads`, each once, in the order they were set;
//                                          ok(by) can leave some out (only finished jobs, say)
//   StudioMarks.check(jobs, all)           problems with a set of jobs, as plain sentences ([] when fine):
//     jobs: [{id, regular, sets:[ids], reads:[ids]}]   all: every mark the set may use (optional)
//     a job that reads a mark nobody sets, a regular job that reads fewer than 2 marks or from fewer than 2 other jobs,
//     a job reading its own mark, a mark set twice, and (with all) a mark missing from the list or listed but never set
//   StudioMarks.string(ctx, x1, y1, x2, y2, col, dark, qx, qy)   a red string pinned at both ends, in whole pixels so
//                                                        it stays crisp when scaled; it sags a little, or bends
//                                                        toward qx, qy when given (to come into a pin from above)
(function () {
  function ok(l) { return Array.isArray(l) ? l : []; }
  function add(list, id, by) { list = ok(list); if (id && !list.some(function (m) { return m && m.id === id; })) list.push({ id: id, by: by || null }); return list; }
  function find(list, id) { var l = ok(list); for (var i = 0; i < l.length; i++) if (l[i] && l[i].id === id) return l[i]; return null; }
  function has(list, id) { return !!find(list, id); }
  function by(list, id) { var m = find(list, id); return m ? m.by : null; }
  function clearBy(list, who) { return ok(list).filter(function (m) { return m && m.by !== who; }); }
  function ties(list, reads, keep) {
    var out = [], want = ok(reads);
    ok(list).forEach(function (m) { if (m && want.indexOf(m.id) >= 0 && m.by && out.indexOf(m.by) < 0 && (!keep || keep(m.by))) out.push(m.by); });
    return out;
  }
  function check(jobs, all) {
    var bad = [], setBy = {};
    jobs.forEach(function (j) { ok(j.sets).forEach(function (id) { if (setBy[id] && setBy[id] !== j.id) bad.push('mark ' + id + ' is set by both ' + setBy[id] + ' and ' + j.id); setBy[id] = j.id; }); });
    jobs.forEach(function (j) {
      var from = [];
      ok(j.reads).forEach(function (id) {
        if (!setBy[id]) bad.push(j.id + ' reads ' + id + ', which no case sets');
        else if (setBy[id] === j.id) bad.push(j.id + ' reads its own mark ' + id);
        else if (from.indexOf(setBy[id]) < 0) from.push(setBy[id]);
      });
      if (j.regular && (ok(j.reads).length < 2 || from.length < 2)) bad.push(j.id + ' reads ' + ok(j.reads).length + ' marks from ' + from.length + ' other cases; a regular case reads at least 2, from at least 2');
    });
    if (all) {
      Object.keys(setBy).forEach(function (id) { if (all.indexOf(id) < 0) bad.push('mark ' + id + ' is set but missing from the season\'s list'); });
      all.forEach(function (id) { if (!setBy[id]) bad.push('mark ' + id + ' is on the season\'s list but no case sets it'); });
    }
    return bad;
  }
  function string(ctx, x1, y1, x2, y2, col, dark, qx, qy) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy), sag = Math.min(8, len / 10);
    if (qx === undefined || qy === undefined) { qx = x1 + dx / 2; qy = y1 + dy / 2 + sag * 2; }
    var n = Math.max(2, Math.ceil(len * 1.6)), lx = null, ly = null;
    for (var i = 0; i <= n; i++) {
      var t = i / n, u = 1 - t, x = Math.round(u * u * x1 + 2 * u * t * qx + t * t * x2), y = Math.round(u * u * y1 + 2 * u * t * qy + t * t * y2);
      if (x === lx && y === ly) continue;
      if (dark) { ctx.fillStyle = dark; ctx.fillRect(x, y + 1, 1, 1); }
      ctx.fillStyle = col; ctx.fillRect(x, y, 1, 1); lx = x; ly = y;
    }
  }
  window.StudioMarks = { add: add, has: has, by: by, clearBy: clearBy, ties: ties, check: check, string: string };
})();
