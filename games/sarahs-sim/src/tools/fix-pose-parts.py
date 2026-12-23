# Finds and fixes clothes marks in the wrong place on the pose part maps (people/pose-*.parts.png), so an outfit's colors
# land only on the clothes they belong to (Designer mailbox 2026-12-14-sarahs-sim-keegan-pose-specks.md, 0 PixelLab gens).
# The pictures are never touched; only the part maps change, and each keeps its own format.
#
# Why they're wrong: the zoom and photo part maps were copied from the map picture's part for the nearest matching pixel
# color, and the map ones were drawn the same way. The jeans are drawn blue-grey, and so are Keegan's beard, the shadows
# on Sarah's white tees and some arm and shirt edges, so those pixels came out marked as bottoms (and some jeans pixels as
# top). In a pose the bottoms color then shows up as specks on his face, beard and arms, or as stripes on her shirt.
#
# The rules (tools/pose-parts.js holds the same ones for the art check; change both together):
#   1. The waist: in each column the row that best splits its clothes into tops above and bottoms below, kept within 2 rows
#      (4 at zoom) of the middle of its neighbors' best rows, so it follows a sloping hem but a run of wrong marks down one
#      column can't move it. A top mark below it or a bottoms mark above it is wrong. Within 2 rows of the waist (a hem over
#      the lap) only when it is drawn nearer the other side's average color. In the pair pictures (hug, kiss, cuddle, bed)
#      each one has their own waist.
#   2. A bottoms mark in a head box (art.json heads) is wrong.
#   3. A small bottoms patch away from the legs, or drawn in a color the legs don't use, is wrong. Not the few real ones in
#      KEEP (Keegan's far knee when he crouches, cut off from his jeans by his forearm; shorts above a bare knee).
#   4. A top or sleeves mark in a head box is wrong (beard specks), unless it is joined to the rest of its top and drawn in
#      that top's colors (a collar under the chin).
#   5. A hole in the legs (a light pixel drawn in jeans blue but marked skin, hair or outline, with 5 of its 8 neighbors
#      bottoms) is bottoms.
#   6. A small skin or hair patch in a shirt (60% of its border that top, drawn nearer the top's colors than the skin's or
#      hair's) is that top, so a dark tee has no light specks (Keegan, Dec 15). Measured without the outline, it must also be
#      close to the top's colors and not skin-warm, so a lit arm or a phone stays as it is.
# Usage: python3 tools/fix-pose-parts.py [--fix] [--show] [names...]   (names like pose-paint.keegan.map.side; default all)
# Without --fix it only reports, and exits 1 if anything is wrong. --fix repeats until nothing is left.
import sys, os, json, glob
from collections import deque
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
PEOPLE = os.path.join(HERE, '..', '..', 'assets', 'pixellab', 'people')
ART = json.load(open(os.path.join(HERE, '..', '..', 'assets', 'pixellab', 'art.json')))
RED, GREEN, BLUE, YELLOW, MAGENTA, CYAN, BLACK = (255, 0, 0), (0, 255, 0), (0, 0, 255), (255, 255, 0), (255, 0, 255), (0, 255, 255), (0, 0, 0)
PAIRS = ('pose-hug', 'pose-kiss', 'pose-cuddle', 'pose-bed-pair')
# real bottoms the rules can't tell from a speck: Keegan's far knee in the crouching side poses, cut off from the rest of his
# jeans by his forearm, and the small patch of shorts above a bare knee (Dec 22; boxes x0, y0, x1, y1, edges included). The same list is in pose-parts.js
KEEP = {'pose-litter.keegan.map.side': [(13, 19, 17, 23)], 'pose-litter.keegan.zoom.side': [(27, 39, 34, 46)], 'pose-bowl.keegan.map.side': [(12, 18, 16, 22)],
        'pose-sit-low.keegan-shorts.map.front': [(3, 22, 18, 26)],
        'pose-sit-low.keegan-shorts.zoom.front': [(7, 43, 36, 52)],
        'pose-sit-low.sarah-shorts.map.front': [(4, 23, 17, 26)],
        'pose-sit-low.sarah-shorts.zoom.front': [(8, 44, 36, 53)],
        'pose-sit.sarah-shorts.zoom.front': [(8, 49, 28, 54)],
        'pose-type.keegan-shorts.map.side': [(2, 21, 15, 26)],
        'pose-type.keegan-shorts.zoom.side': [(3, 44, 30, 53)]}

def key(p): return tuple(255 if v > 127 else 0 for v in p[:3]) if p[3] > 127 else None
def lum(c): return .299 * c[0] + .587 * c[1] + .114 * c[2]
def d2(a, b): return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2

def comps(cells):
    cells = set(cells); out = []
    while cells:
        s = cells.pop(); q = deque([s]); c = [s]
        while q:
            x, y = q.popleft()
            for n in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if n in cells: cells.remove(n); q.append(n); c.append(n)
        out.append(c)
    return sorted(out, key=len, reverse=True)

def heads_for(pid, body, size, view):
    # the head boxes for this picture, at its own size (zoom is twice the map), as [(head, face), ...]; none for photos
    hs = ART.get(pid, {}).get('heads') or {}
    if size == 'photo': return []
    s = 2 if size == 'zoom' else (3 if size == 'zoom3' else 1)
    if pid in PAIRS: h = hs.get('map.' + view) or {}; boxes = [h[w] for w in ('sarah', 'keegan') if w in h]
    else:
        h = hs.get('%s.map.%s' % (body, view)) or (hs.get('sarah.map.' + view) if body == 'sarah-skirt' else None)
        boxes = [h] if h else []
    sc = lambda b: [b[0] * s, b[1] * s, (b[2] + 1) * s - 1, (b[3] + 1) * s - 1] if b else None
    return [(sc(b.get('head')), sc(b.get('face'))) for b in boxes]

def parse(name):
    # pose-<id>[.<body>].<size>.<view>
    seg = name.split('.')
    pid = seg[0]; size, view = seg[-2], seg[-1]; body = seg[1] if len(seg) == 4 else None
    return pid, body, size, view

def find(name):
    pid, body, size, view = parse(name)
    pic = Image.open(os.path.join(PEOPLE, name + '.png')).convert('RGBA'); pm = Image.open(os.path.join(PEOPLE, name + '.parts.png'))
    W, H = pic.size; pa = pic.load(); mp = pm.convert('RGBA').load()
    lab = {(x, y): key(mp[x, y]) for y in range(H) for x in range(W) if pa[x, y][3] > 0 and key(mp[x, y]) is not None}
    pair = pid in PAIRS
    BOTS = (BLUE, YELLOW) if pair else (BLUE,)
    TOPS = (RED, GREEN)   # the top and sleeves (in a pair: each one's top)
    heads = heads_for(pid, body, size, view)
    s = 2 if size == 'zoom' else (3 if size in ('photo', 'zoom3') else 1)
    col = lambda p: pa[p[0], p[1]][:3]
    bad = {}   # each wrong pixel and the parts it may take instead
    inbox = lambda p, b: b and b[0] <= p[0] <= b[2] and b[1] <= p[1] <= b[3]
    # the waist, column by column: the row that best splits the column's clothes into tops above and bottoms below (fewest
    # marks on the wrong side), kept near the picture's own waist row (the middle of the columns' best rows), so a long run
    # of wrong marks down a shirt's side doesn't move it. Marks on the wrong side of it are wrong.
    def split(xs, T, lo, hi):
        best = None
        for c in range(lo, hi + 1):
            cost = sum(1 for y, k in xs if (k in T) != (y < c))
            if best is None or cost < best[0] or (cost == best[0] and abs(c - (lo + hi) / 2) < abs(best[1] - (lo + hi) / 2)): best = (cost, c)
        return best[1]
    # one waist per person: in a pair picture, each one's own top and bottoms
    for T, Bs in (((RED,), (BLUE,)), ((GREEN,), (YELLOW,))) if pair else ((TOPS, BOTS),):
        cols = {}
        for (x, y), k in lab.items():
            if k in T or k in Bs: cols.setdefault(x, []).append((y, k))
        mixed = {x: v for x, v in cols.items() if any(k in T for y, k in v) and any(k in Bs for y, k in v)}
        if not mixed: continue
        # the waist near each column: the middle of the best rows of the columns around it (4 pixels each way, 8 at zoom), so
        # it follows a hem that hangs lower on one side, while a run of wrong marks down one column can't move it
        raw = {x: split(v, T, 0, H) for x, v in mixed.items()}
        def waist_at(x):
            w = sorted(raw[xx] for xx in raw if abs(xx - x) <= 4 * s for _ in mixed[xx])
            return w[len(w) // 2]
        waist = {x: waist_at(x) for x in mixed}
        # far from the waist a mark on the wrong side is wrong whatever its color; within 2 rows of it (a hem over the lap)
        # only when it is drawn nearer the other side's colors (from the marks well away from the waist)
        far = lambda x, y: abs(y - waist[x]) > 2 * s
        def mean(cs): cs = [c for c in cs if lum(c) >= 50]; return tuple(sum(c[i] for c in cs) / len(cs) for i in range(3)) if cs else None
        refT = mean([col((x, y)) for x, v in mixed.items() for y, k in v if k in T and y < waist[x] and far(x, y)])
        refB = mean([col((x, y)) for x, v in mixed.items() for y, k in v if k in Bs and y >= waist[x] and far(x, y)])
        near = lambda c, ref: d2(c, ref) if ref else 10 ** 9
        for x, v in mixed.items():
            c = split(v, T, waist[x] - 2 * s, waist[x] + 2 * s)
            for y, k in v:
                if (k in T) == (y < c): continue
                if not far(x, y) and abs(y - c) <= 2 * s:
                    me, other = (refT, refB) if k in T else (refB, refT)
                    if near(col((x, y)), other) >= near(col((x, y)), me): continue
                bad[(x, y)] = Bs if k in T else T   # the other side of the waist
    for B in BOTS:
        cells = [p for p, k in lab.items() if k == B]
        if not cells: continue
        # 1. in a head
        for p in cells:
            if any(inbox(p, h) for h, f in heads): bad[p] = (MAGENTA, CYAN, BLACK)
        # 3. small patches away from the legs or in a color the legs don't use
        cs = comps([p for p in cells if p not in bad]); tot = sum(len(c) for c in cs)
        if not cs: continue
        big = max(8 * s * s, tot * .12)
        main = [p for c in cs if len(c) >= big for p in c] or cs[0]
        ref = set(col(p) for p in main)
        x0 = min(p[0] for p in main) - s; x1 = max(p[0] for p in main) + s; y0 = min(p[1] for p in main) - s; y1 = max(p[1] for p in main) + s
        for c in cs:
            if len(c) >= big: continue
            if any(all(b[0] <= x <= b[2] and b[1] <= y <= b[3] for x, y in c) for b in KEEP.get(name, ())): continue   # a real knee
            away = any(not (x0 <= x <= x1 and y0 <= y <= y1) for x, y in c)
            off = max(min(d2(col(p), r) for r in ref) for p in c) > 40 ** 2
            if away or off: bad.update((p, None) for p in c)
    # tops on the beard: in the face, below the eyes' row
    # (not a collar under the chin: a mark joined to the rest of its top, below the head, and drawn in that top's colors stays)
    for T in TOPS:
        shirt = set(col(p) for p, k in lab.items() if k == T and p not in bad and not any(inbox(p, h) for h, f in heads))
        for c in comps([p for p, k in lab.items() if k == T and p not in bad]):
            joined = any(not any(inbox(p, h) for h, f in heads) for p in c)
            for p in c:
                if not any(inbox(p, h) for h, f in heads): continue
                if not joined or not shirt or min(d2(col(p), r) for r in shirt) > 24 ** 2: bad[p] = (MAGENTA, CYAN, BLACK)
    # 6. skin or hair specks in a shirt: a small patch marked skin or hair, outside the heads, is that top when 60% of its
    # border is one top's marks and it is drawn nearer that top's colors than the skin's or hair's (a hand on the tummy is
    # skin-colored). A patch that only gets there with the outline left out of its border must also be drawn close to the
    # top's colors and nowhere near the skin's warmth (Keegan, Dec 15: the light specks on a dark tee)
    def warm(c): return c[0] - c[2]   # red over blue: skin is warm, a white or grey tee isn't
    def avg(ps): cs = [col(p) for p in ps]; return tuple(sum(c[i] for c in cs) / len(cs) for i in range(3)) if cs else None
    for K2 in (MAGENTA, CYAN):
        allk = [p for p, k in lab.items() if k == K2 and p not in bad]
        # the real skin or hair: in the heads where there are any (the hair on the head, the face), else all of it
        kref = avg([p for p in allk if any(inbox(p, h) for h, f in heads)] or allk)
        for c in comps([p for p in allk if not any(inbox(p, h) for h, f in heads)]):
            if len(c) > 12 * s * s: continue
            cs = set(c); edge = [lab.get(n) for x, y in c for n in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)) if n not in cs]
            inner = [k for k in edge if k not in (None, BLACK)]   # the border without the outline and the empty around it
            for T in TOPS:
                tref = avg([p for p, k in lab.items() if k == T and p not in bad])
                if not tref or not kref: continue
                near = lambda p: d2(col(p), tref) < d2(col(p), kref)
                close = lambda p: near(p) and d2(col(p), tref) < 48 ** 2 and 2 * abs(warm(col(p)) - warm(tref)) < abs(warm(col(p)) - warm(kref))
                if (edge.count(T) >= .6 * len(edge) and all(near(p) for p in c)) or (inner and inner.count(T) >= .6 * len(inner) and all(close(p) for p in c)):
                    if os.environ.get('SPECK_DEBUG'): print('SPECK', name, len(c), sorted(c)[0], 'skin' if K2 == MAGENTA else 'hair', [col(p) for p in c][:3], [int(v) for v in tref], [int(v) for v in kref])
                    bad.update((p, (T,)) for p in c)
    # holes in the legs: a light pixel drawn in jeans blue, marked skin, hair or outline, with 5 or more of its 8 neighbors
    # one person's bottoms, is that bottoms (it kept the drawn jeans color in every outfit)
    for p, k in lab.items():
        if k in TOPS or k in BOTS or p in bad: continue
        c = col(p)
        if lum(c) < 50 or c[2] - c[0] < 15: continue
        nb = [lab.get((p[0] + dx, p[1] + dy)) for dx in (-1, 0, 1) for dy in (-1, 0, 1) if dx or dy]
        for B in BOTS:
            if nb.count(B) >= 5: bad[p] = (B,)
    return dict(name=name, pic=pic, pm=pm, lab=lab, bad=bad, W=W, H=H)

def fix(r):
    pa = r['pic'].load(); lab = dict(r['lab']); bad = dict(r['bad']); pm = r['pm']
    pal = pm.mode == 'P'
    if pal:
        rgba = pm.convert('RGBA').load(); px = pm.load()
        index = {}   # palette index for each key color, from the map itself
        for y in range(r['H']):
            for x in range(r['W']):
                k = key(rgba[x, y])
                if k is not None and k not in index: index[k] = px[x, y]
    else: px = pm.load()
    col = lambda p: pa[p[0], p[1]][:3]
    # first only the parts it may take, spreading inward from the right neighbors; then, for any left, any neighbor
    for strict in [True] * 20 + [False] * 8:
        todo = []
        for p in bad:
            x, y = p; c = col(p); was = lab[p]
            dark = lum(c) < 50
            best = None; may = bad[p]
            for n in ((x + dx, y + dy) for dx in (-1, 0, 1) for dy in (-1, 0, 1) if dx or dy):
                k = lab.get(n)
                if k is None or n in bad or k == was or (strict and may is not None and k not in may): continue
                score = d2(c, col(n)) + (0 if (k == BLACK) == dark else 10 ** 6)
                if best is None or score < best[0]: best = (score, k)
            if best: todo.append((p, best[1]))
        if not todo:
            if strict: continue
            break
        for p, k in todo: lab[p] = k; del bad[p]
    for p in bad: lab[p] = (bad[p] or (BLACK,))[0]   # nothing near to borrow from: the first part it may take
    for p in r['bad']:
        k = lab[p]
        if pal:
            if k not in index: raise SystemExit(r['name'] + ': the palette has no ' + str(k))
            px[p[0], p[1]] = index[k]
        else: px[p[0], p[1]] = k + (255,)
    path = os.path.join(PEOPLE, r['name'] + '.parts.png')
    if pal: trans = pm.info.get('transparency'); pm.save(path, transparency=trans) if trans is not None else pm.save(path)
    else: pm.save(path)

def names(args):
    if args: return args
    return sorted(os.path.basename(f)[:-len('.parts.png')] for f in glob.glob(os.path.join(PEOPLE, 'pose-*.parts.png')))

if __name__ == '__main__':
    a = sys.argv[1:]; do_fix = '--fix' in a; show = '--show' in a; a = [x for x in a if not x.startswith('--')]
    total = 0
    for n in names(a):
        r = find(n)
        if r['bad']:
            total += len(r['bad'])
            print('%s: %d clothes pixels in the wrong place%s' % (n, len(r['bad']), ' (fixed)' if do_fix else ''))
            if show: print('   ', sorted(r['bad']))
            if do_fix:   # a fix can show the next wrong pixel (a hole once its neighbors are bottoms): again until none
                for _ in range(6):
                    fix(r); r = find(n)
                    if not r['bad']: break
    if do_fix:
        left = sum(len(find(n)['bad']) for n in names(a))
        print('left: %d' % left); sys.exit(1 if left else 0)
    print('total: %d' % total); sys.exit(1 if total else 0)
