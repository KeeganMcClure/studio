// Which files an art list entry stands for (spec 012, part A, as the art threads deliver it), shared by tools/build.js and
// tools/art-check.js. Returns [{ key, file }]: key is how the game asks for the picture (<id>.<view>), file the PNG's name.
//   file      an entry may borrow another id's pictures ("file": "rose"); the key still uses its own id
//   bodies    clothes drawn per body: <id>.<body>.style.<view>.png, key <id>.<body>.style.<view>
//   people    body, head, hair and cloth pictures carry their size in the file name: <id>.style.<view>.png ("sizes" can list
//             others, such as map); the key is <id>.style.<view>
//   <size>    a size listed in "sizes" can name its own views and bodies ("photo": { "views": [...], "bodies": [...] })
//   map       the map-size pictures and walk steps of a person layer: "map": { "views": ["front", "front.walk1", ...] } gives
//             <id>.<body>.map.<view>.png, key <id>.<body>.map.<view>
//   states    a piece that changes: "states": ["open"] gives <id>.<view>.open.png beside each view's plain picture
//   stages    a piece that grows: "stages": { "0": "plant-seed", ..., "3": "<its own id>" } borrows a shared picture per stage
//             (no files of its own but its ready picture); "stages": 4 gives <id>.<view>.stage0.png to .stage3.png, keys <id>.<view>.stage0 and so on
//   frames    moves that animate: <id>.<view>.f0.png to .f<n-1>.png, keys <id>.<view>.f0 and so on
//   zoom      the zoom pictures (spec 015): a pose lists "zoom" in its sizes (<id>.<body>.zoom.<view>.png); a cat has "zoom": true
//             (<id>.zoom.<view>[.fN].png). Each is twice its map picture's canvas, anchor x 2 (the game works the anchor out)
// Each picture's part map is the same name with .parts before .png.
//
// The art threads name a few things their own way; the game asks by its own names (pixart.js, the top of the file). ALIAS maps
// a delivered id to the game's id: readList() lists the entry under the game's id and borrows the delivered files with "file",
// so neither the PNGs nor the art list need renaming. home-<who> becomes street-<who> for any neighbor's house (scene pictures
// only: home-sign is the game's own wall sign, Job 5, Dec 8).
const ALIAS = {
  'sarah-body': 'body-sarah', 'keegan-body': 'body-keegan', 'sarah-head': 'head-sarah', 'keegan-head': 'head-keegan',
  'keegan-beard': 'beard-keegan', 'underlayer-top': 'under-top', 'underlayer-bottom': 'under-bottom',
  ponytail: 'pony', 'long-curls': 'curls',
  // clothes the art thread named from the bible's wording, which the game already had under shorter ids
  'rose-crochet-cardigan': 'rose-flower-cardigan', 'burgundy-mini-dress': 'burgundy-mini', 'camp-shirt-red-floral': 'camp-shirt-floral',
  'camp-shirt-white-blue': 'camp-shirt-white', 'white-shirt-navy-tie': 'white-button-down', 'light-jean-shorts': 'jean-shorts', 'blue-chino-shorts': 'chino-shorts',
  // hairstyles the art thread named in words (Keegan, Dec 6)
  'two-braids': 'braids', 'high-bun': 'bun', 'wavy-bob': 'wavybob', 'space-buns': 'spacebuns', 'half-up': 'halfup', 'top-knot': 'topknot', 'curls-headband': 'headband',
  // the photo people (#444): the plain man body, and photo hair that is also a game hairstyle for everyone (Keegan, Dec 6)
  // and the man body with arm tattoo sleeves (#483; Job 6)
  'man-body': 'body-man', 'man-body-sleeves': 'body-man-sleeves', 'short-dark-neat': 'crop', 'long-brown-highlights': 'straight', 'auburn-pixie': 'pixie', 'short-brown-tousled': 'shag',
  'dark-swept-back': 'sidepart', 'white-short-curls': 'curlytop', 'long-blonde-waves': 'waves'
};
function gameId(id, e) { return ALIAS[id] || (/^home-/.test(id) && (!e || e.kind === 'scene') ? 'street-' + id.slice(5) : id); }
// the art list as the game reads it: { gameId: entry }. An entry already listed under the game's own id wins over an alias.
function readList(file) {
  const fs = require('fs'); if (!fs.existsSync(file)) return null;
  const text = fs.readFileSync(file, 'utf8'), raw = JSON.parse(text), out = {}, seen = {};
  // JSON.parse keeps only the last of two entries with the same id, so a repeat would hide a picture without a word
  (text.match(/^  "[^"]+": /gm) || []).forEach(k => { if (seen[k]) throw new Error(file + ' lists ' + k.trim().slice(0, -1) + ' twice'); seen[k] = 1; });
  Object.keys(raw).forEach(id => { const g = gameId(id, raw[id]); if (g === id) out[id] = raw[id]; });
  Object.keys(raw).forEach(id => { const g = gameId(id, raw[id]); if (g !== id && !out[g]) out[g] = Object.assign({}, raw[id], { file: raw[id].file || id, delivered: id }); });
  return out;
}
const PEOPLE = ['body', 'head', 'face', 'hair', 'cloth', 'pose'];   // face: a drawn face over the head it fits (Job 6)
function artFiles(id, e) {
  const fid = e.file || id, out = [];
  const sizes = PEOPLE.indexOf(e.kind) >= 0 ? (e.sizes || ['style']) : [null];
  const bodies = e.bodies && e.bodies.length ? e.bodies : [null];
  // states (a piece that changes: "states": ["open"] adds <id>.<view>.open.png beside the plain <id>.<view>.png, for each view)
  const states = PEOPLE.indexOf(e.kind) < 0 && e.states ? e.states : [];
  const views = [].concat(...(e.views || []).map(v => typeof e.stages === 'number' ? Array.from({ length: e.stages }, (_, i) => v + '.stage' + i) : [v].concat(/\./.test(v) ? [] : states.map(s => v + '.' + s))));
  // a size can carry its own views and bodies ("photo": { "views": ["front"], "bodies": ["keegan"] }: the memory book's
  // photo-size poses, spec 007 part A, Portrait photos), drawn for fewer of them than the map size
  const own = s => s && s !== 'map' && e[s] && typeof e[s] === 'object' && !Array.isArray(e[s]) && e[s].views ? e[s] : null;
  sizes.forEach(s => (own(s) ? own(s).views : views).forEach(v => (own(s) && own(s).bodies ? own(s).bodies : bodies).forEach(b => {
    const mid = (b ? b + '.' : '') + (s && v.indexOf(s + '.') !== 0 ? s + '.' : '') + v;
    const frames = e.frames ? Array.from({ length: e.frames }, (_, i) => '.f' + i) : [''];
    frames.forEach(f => out.push({ key: id + '.' + mid + f, file: fid + '.' + mid + f + '.png', parts: fid + '.' + mid + f + '.parts.png', view: v }));
  })));
  // "zoom": true on a thing with no sizes (the cats, spec 015 part D): <id>.zoom.<view>[.fN].png, twice its picture's size
  if (e.zoom === true && PEOPLE.indexOf(e.kind) < 0) (e.views || []).forEach(v => (e.frames ? Array.from({ length: e.frames }, (_, i) => '.f' + i) : ['']).forEach(f =>
    out.push({ key: id + '.zoom.' + v + f, file: fid + '.zoom.' + v + f + '.png', parts: fid + '.zoom.' + v + f + '.parts.png', view: 'zoom.' + v })));
  // the map size and its walk steps, listed apart (a people layer's "map" field)
  if (e.map && PEOPLE.indexOf(e.kind) >= 0) (e.map.views || []).forEach(v => bodies.forEach(b => {
    const mid = (b ? b + '.' : '') + 'map.' + v;
    out.push({ key: id + '.' + mid, file: fid + '.' + mid + '.png', parts: fid + '.' + mid + '.parts.png', view: 'map.' + v });
  }));
  return out;
}
module.exports = { artFiles, gameId, readList, ALIAS };
