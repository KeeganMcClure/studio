// Studio sight: who can see what on a grid of tiles, through walls and doors, for any game with sneaking
// (first built for Life After spec 003, 7: zombies see in a cone; walls and closed doors block sight).
// Knows nothing about any game: the game says which tiles block sight.
//
//   StudioSight.clear(x0, y0, x1, y1, blocks)   true when no tile between the two (ends left out) blocks sight.
//                                               blocks(x, y) -> true for a wall, a closed door, anything opaque.
//                                               The line is walked both ways, and either way being clear counts,
//                                               so A sees B exactly when B sees A.
//   StudioSight.inCone(o, tx, ty)               true when the tile is inside o's cone, ignoring walls:
//                                               o = {x, y, dir, range, deg}; dir 'up' 'down' 'left' 'right' or [dx, dy];
//                                               range in tiles (straight line); deg the cone's full width (90 = 45 each side).
//                                               The tile o stands on is never in its own cone.
//   StudioSight.sees(o, tx, ty, blocks)         inCone and clear
//   StudioSight.cone(o, blocks)                 every tile o can see, as [[x, y], ...] (for drawing a cone)
(function () {
  var DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  function line(x0, y0, x1, y1, blocks) {
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, err = dx - dy, x = x0, y = y0;
    while (true) {
      if (x === x1 && y === y1) return true;
      var e2 = 2 * err;
      if (e2 > -dy) { err -= dy; x += sx; }
      if (e2 < dx) { err += dx; y += sy; }
      if (x === x1 && y === y1) return true;
      if (blocks(x, y)) return false;
    }
  }
  function clear(x0, y0, x1, y1, blocks) { return line(x0, y0, x1, y1, blocks) || line(x1, y1, x0, y0, blocks); }
  function inCone(o, tx, ty) {
    var dx = tx - o.x, dy = ty - o.y;
    if (!dx && !dy) return false;
    if (dx * dx + dy * dy > o.range * o.range + 0.5) return false;
    var d = typeof o.dir === 'string' ? DIRS[o.dir] : o.dir, len = Math.sqrt(dx * dx + dy * dy);
    var cos = (dx * d[0] + dy * d[1]) / len;
    return cos >= Math.cos((o.deg || 90) / 2 * Math.PI / 180) - 1e-9;
  }
  function sees(o, tx, ty, blocks) { return inCone(o, tx, ty) && clear(o.x, o.y, tx, ty, blocks); }
  function cone(o, blocks) {
    var out = [], r = Math.ceil(o.range);
    for (var y = o.y - r; y <= o.y + r; y++) for (var x = o.x - r; x <= o.x + r; x++) if (sees(o, x, y, blocks)) out.push([x, y]);
    return out;
  }
  window.StudioSight = { clear: clear, inCone: inCone, sees: sees, cone: cone, DIRS: DIRS };
})();
