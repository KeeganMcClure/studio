# Fixes a part map (<id>.<view>.parts.png) whose edge pixels disagree with its picture on transparency (spec 012, part H:
# "each part map matches its picture's size and transparency"). The picture is never touched. A map pixel that is see-through
# where the picture is drawn takes the part most of its drawn neighbors have; a map pixel that is drawn where the picture is
# see-through becomes see-through. The map keeps its own format: a palette PNG stays one with the same palette (PR #475); the
# older full-color maps stay full color.
# Usage: python3 tools/fix-part-map.py <path to .parts.png> [...]
import sys
from collections import Counter
from PIL import Image

def fix(path):
    pic = Image.open(path.replace('.parts.png', '.png')).convert('RGBA')
    pm = Image.open(path)
    if pm.mode == 'RGBA': return fix_rgba(path, pic, pm)
    if pm.mode != 'P': raise SystemExit(path + ': a ' + pm.mode + ' PNG, not palette or full color')
    W, H = pm.size
    if pic.size != pm.size: raise SystemExit(path + ': size differs from its picture')
    rgba = pm.convert('RGBA'); px = pm.load(); pa = pic.load(); ra = rgba.load()
    trans = pm.info.get('transparency')
    alphas = trans if isinstance(trans, (bytes, bytearray)) else None
    def is_clear(i): return (alphas is not None and i < len(alphas) and alphas[i] <= 127) or (isinstance(trans, int) and i == trans)
    clear = next(i for i in range(256) if is_clear(i)) if (alphas is not None or isinstance(trans, int)) else None
    if clear is None: raise SystemExit(path + ': the palette has no see-through color')
    drawn = lambda x, y: ra[x, y][3] > 127
    fixed = 0
    for _ in range(4):   # a few passes, so a run of missing edge pixels fills in from its neighbors inward
        todo = []
        for y in range(H):
            for x in range(W):
                want = pa[x, y][3] > 0
                if want and not drawn(x, y):
                    n = Counter(px[x + dx, y + dy] for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (dx or dy) and 0 <= x + dx < W and 0 <= y + dy < H and drawn(x + dx, y + dy))
                    if n: todo.append((x, y, n.most_common(1)[0][0]))
                elif not want and drawn(x, y): todo.append((x, y, clear))
        if not todo: break
        for x, y, i in todo: px[x, y] = i; fixed += 1
        rgba = pm.convert('RGBA'); ra = rgba.load()
    left = sum(1 for y in range(H) for x in range(W) if (pa[x, y][3] > 0) != drawn(x, y))
    pm.save(path, transparency=trans) if trans is not None else pm.save(path)
    print('%s: %d pixels fixed, %d left' % (path, fixed, left))
    return left

def fix_rgba(path, pic, pm):
    W, H = pm.size; px = pm.load(); pa = pic.load(); fixed = 0
    drawn = lambda x, y: px[x, y][3] > 127
    for _ in range(4):
        todo = []
        for y in range(H):
            for x in range(W):
                want = pa[x, y][3] > 0
                if want and not drawn(x, y):
                    n = Counter(px[x + dx, y + dy][:3] for dx in (-1, 0, 1) for dy in (-1, 0, 1) if (dx or dy) and 0 <= x + dx < W and 0 <= y + dy < H and drawn(x + dx, y + dy))
                    if n: todo.append((x, y, n.most_common(1)[0][0] + (255,)))
                elif not want and drawn(x, y): todo.append((x, y, (0, 0, 0, 0)))
        if not todo: break
        for x, y, c in todo: px[x, y] = c; fixed += 1
    left = sum(1 for y in range(H) for x in range(W) if (pa[x, y][3] > 0) != drawn(x, y))
    pm.save(path)
    print('%s: %d pixels fixed, %d left (full color)' % (path, fixed, left))
    return left

if __name__ == '__main__':
    sys.exit(1 if sum(fix(p) for p in sys.argv[1:]) else 0)
