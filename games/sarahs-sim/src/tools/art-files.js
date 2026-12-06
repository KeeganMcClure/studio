// Which files an art list entry stands for (spec 012, part A, as the art threads deliver it), shared by tools/build.js and
// tools/art-check.js. Returns [{ key, file }]: key is how the game asks for the picture (<id>.<view>), file the PNG's name.
//   file      an entry may borrow another id's pictures ("file": "rose"); the key still uses its own id
//   bodies    clothes drawn per body: <id>.<body>.style.<view>.png, key <id>.<body>.style.<view>
//   people    body, head, hair and cloth pictures carry their size in the file name: <id>.style.<view>.png ("sizes" can list
//             others, such as map); the key is <id>.style.<view>
//   frames    moves that animate: <id>.<view>.f0.png to .f<n-1>.png, keys <id>.<view>.f0 and so on
// Each picture's part map is the same name with .parts before .png.
const PEOPLE = ['body', 'head', 'hair', 'cloth', 'pose'];
function artFiles(id, e) {
  const fid = e.file || id, out = [];
  const sizes = PEOPLE.indexOf(e.kind) >= 0 ? (e.sizes || ['style']) : [null];
  const bodies = e.bodies && e.bodies.length ? e.bodies : [null];
  (e.views || []).forEach(v => bodies.forEach(b => sizes.forEach(s => {
    const mid = (b ? b + '.' : '') + (s && v.indexOf(s + '.') !== 0 ? s + '.' : '') + v;
    const frames = e.frames ? Array.from({ length: e.frames }, (_, i) => '.f' + i) : [''];
    frames.forEach(f => out.push({ key: id + '.' + mid + f, file: fid + '.' + mid + f + '.png', parts: fid + '.' + mid + f + '.parts.png', view: v }));
  })));
  return out;
}
module.exports = { artFiles };
