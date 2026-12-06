// Which files an art list entry stands for (spec 012, part A, as the art threads deliver it), shared by tools/build.js and
// tools/art-check.js. Returns [{ key, file }]: key is how the game asks for the picture (<id>.<view>), file the PNG's name.
//   file      an entry may borrow another id's pictures ("file": "rose"); the key still uses its own id
//   bodies    clothes drawn per body: <id>.<body>.style.<view>.png, key <id>.<body>.style.<view>
//   people    body, head, hair and cloth pictures carry their size in the file name: <id>.style.<view>.png ("sizes" can list
//             others, such as map); the key is <id>.style.<view>
//   stages    a piece that grows: "stages": 4 gives <id>.<view>.stage0.png to .stage3.png, keys <id>.<view>.stage0 and so on
//   frames    moves that animate: <id>.<view>.f0.png to .f<n-1>.png, keys <id>.<view>.f0 and so on
// Each picture's part map is the same name with .parts before .png.
//
// The art threads name a few things their own way; the game asks by its own names (pixart.js, the top of the file). ALIAS maps
// a delivered id to the game's id: readList() lists the entry under the game's id and borrows the delivered files with "file",
// so neither the PNGs nor the art list need renaming. home-<who> becomes street-<who> for any neighbor.
const ALIAS = {
  'sarah-body': 'body-sarah', 'keegan-body': 'body-keegan', 'sarah-head': 'head-sarah', 'keegan-head': 'head-keegan',
  'keegan-beard': 'beard-keegan', 'underlayer-top': 'under-top', 'underlayer-bottom': 'under-bottom',
  ponytail: 'pony', 'long-curls': 'curls'
};
function gameId(id) { return ALIAS[id] || (/^home-/.test(id) ? 'street-' + id.slice(5) : id); }
// the art list as the game reads it: { gameId: entry }. An entry already listed under the game's own id wins over an alias.
function readList(file) {
  const fs = require('fs'); if (!fs.existsSync(file)) return null;
  const raw = JSON.parse(fs.readFileSync(file, 'utf8')), out = {};
  Object.keys(raw).forEach(id => { const g = gameId(id); if (g === id) out[id] = raw[id]; });
  Object.keys(raw).forEach(id => { const g = gameId(id); if (g !== id && !out[g]) out[g] = Object.assign({}, raw[id], { file: raw[id].file || id, delivered: id }); });
  return out;
}
const PEOPLE = ['body', 'head', 'hair', 'cloth', 'pose'];
function artFiles(id, e) {
  const fid = e.file || id, out = [];
  const sizes = PEOPLE.indexOf(e.kind) >= 0 ? (e.sizes || ['style']) : [null];
  const bodies = e.bodies && e.bodies.length ? e.bodies : [null];
  const views = [].concat(...(e.views || []).map(v => e.stages ? Array.from({ length: e.stages }, (_, i) => v + '.stage' + i) : [v]));
  views.forEach(v => bodies.forEach(b => sizes.forEach(s => {
    const mid = (b ? b + '.' : '') + (s && v.indexOf(s + '.') !== 0 ? s + '.' : '') + v;
    const frames = e.frames ? Array.from({ length: e.frames }, (_, i) => '.f' + i) : [''];
    frames.forEach(f => out.push({ key: id + '.' + mid + f, file: fid + '.' + mid + f + '.png', parts: fid + '.' + mid + f + '.parts.png', view: v }));
  })));
  return out;
}
module.exports = { artFiles, gameId, readList, ALIAS };
