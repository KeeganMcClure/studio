// Writes the shelf cover's PixelLab pictures (assets/pixellab/scenes/cover.<season>.png, spec 012) into assets/cover.js
// as data addresses, between its ART BEGIN and ART END lines. The launcher copies cover.js as it is and runs it on its own,
// so the pictures travel inside it. Run after a cover picture changes: node tools/cover-art.js (check.js fails if it's stale)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..'), COVER = path.join(ROOT, 'assets', 'cover.js'), DIR = path.join(ROOT, 'assets', 'pixellab', 'scenes');
function block() {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'pixellab', 'art.json'), 'utf8')), e = list.cover;
  const seasons = e && e.approved ? e.views : [];
  return '  // ART BEGIN (written by tools/cover-art.js from assets/pixellab/scenes/cover.<season>.png; do not edit by hand)\n  var ART = {' +
    seasons.map(s => '\n    ' + s + ": 'data:image/png;base64," + fs.readFileSync(path.join(DIR, 'cover.' + s + '.png')).toString('base64') + "'").join(',') + '\n  };\n  // ART END';
}
function apply(src) { return src.replace(/  \/\/ ART BEGIN[\s\S]*?\/\/ ART END/, block()); }
module.exports = { block, apply, COVER };
if (require.main === module) { const src = fs.readFileSync(COVER, 'utf8'), out = apply(src); if (out === src && !/ART BEGIN/.test(src)) throw new Error('cover.js has no ART BEGIN line'); fs.writeFileSync(COVER, out); console.log('cover.js: ' + (out === src ? 'already up to date' : 'pictures written')); }
