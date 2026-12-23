// Lists the shorts pictures in art.json: adds the two bodies, and copies each person's head, hand and page points to them.
// Data only. Run once: node entries.js games/sarahs-sim/assets/pixellab/art.json
const fs = require('fs'), f = process.argv[2]; let text = fs.readFileSync(f, 'utf8');
for (const id of ['pose-lounge', 'pose-read', 'pose-snack', 'pose-game', 'pose-type', 'pose-sit', 'pose-sit-low']) {
  const m = new RegExp('^  "' + id + '": ', 'm').exec(text), at = m.index + m[0].length, end = text.indexOf('\n  }', at) + 4, e = JSON.parse(text.slice(at, end));
  const add = l => ['sarah-shorts', 'keegan-shorts'].forEach(b => { if (!l.includes(b)) l.push(b); });
  add(e.bodies); if (id === 'pose-lounge') add(e.zoom3.bodies);
  for (const k of ['heads', 'hands', 'page']) for (const v of Object.keys(e[k] || {})) { const n = v.replace(/^(sarah|keegan)\./, '$1-shorts.'); if (n !== v && !/\.photo\./.test(v)) e[k][n] = e[k][v]; }
  text = text.slice(0, at) + JSON.stringify(e, null, 2).replace(/\n/g, '\n  ') + text.slice(end);
}
JSON.parse(text); fs.writeFileSync(f, text);
