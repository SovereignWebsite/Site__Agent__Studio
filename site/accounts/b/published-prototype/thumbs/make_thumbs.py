#!/usr/bin/env python3
"""Makes thumbs/*.jpg and thumbs/sources.json for the published prototype (studio.b, 1 Dec 2026).
Usage: make_thumbs.py LEDGER.json POSTS_DIR RELEASE_DIR OUT_DIR
 LEDGER.json   productions/ledger.json
 POSTS_DIR     site/posts of SovereignWebsite/Site__Platform__Instagram (dev)
 RELEASE_DIR   folder holding the films-2026-11 release files, downloaded unchanged
Source order for each card: the post's own cover (cover-v2.jpg, else cover.jpg), else its own image
(welcome.jpg, 1.jpg), else a frame 5 s into the film's release file. Never an AI-made image, never hot-linked.
Landscape sources are scaled to 640x360; portrait sources are cropped to the 16:9 band with the most detail, then scaled.
Each picture is written without metadata."""
import json, os, re, subprocess, sys, hashlib, io
from PIL import Image
ledger, posts, rel, out = sys.argv[1:5]
RELEASE = {  # post id -> release file (landscape cuts, the ones posted to the release)
 '2026-11-30__dc-film1-landscape': 'data-centres-film1-v0.3-1280x720.mp4',
 '2026-11-30__dc-film2-landscape': 'data-centres-film2-v0.6-1280x720.mp4',
 '2026-11-30__newsreel-no1-landscape': 'newsreel-no1-v1.1-1280x720.mp4',
 '2026-11-30__not-an-ai-landscape': 'not-an-ai-video-v0.5-1280x720.mp4',
}
SECOND = 5
RETIRED = re.compile(r'retired|superseded', re.I); DELETED = re.compile(r'deleted', re.I)
def old(p): return bool(RETIRED.search(p.get('status') or '') or DELETED.search(p.get('note') or ''))
def sha(path):
    h = hashlib.sha256(); h.update(open(path, 'rb').read()); return h.hexdigest()
def slug(s): return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')
def source_for(p):
    d = os.path.join(posts, p['id'])
    for name in ('cover-v2.jpg', 'cover.jpg', 'welcome.jpg', '1.jpg'):
        f = os.path.join(d, name)
        if os.path.exists(f):
            return {'kind': 'file', 'repo': 'SovereignWebsite/Site__Platform__Instagram', 'path': 'site/posts/%s/%s' % (p['id'], name), 'local': f}
    if p['id'] in RELEASE:
        f = os.path.join(rel, RELEASE[p['id']])
        if os.path.exists(f):
            return {'kind': 'release-frame', 'repo': 'SovereignWebsite/Site__Platform__Instagram', 'release': 'films-2026-11', 'asset': RELEASE[p['id']], 'second': SECOND, 'local': f}
    return None
def load(src):
    if src['kind'] == 'file':
        return Image.open(src['local']).convert('RGB')
    png = subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(src['second']), '-i', src['local'], '-frames:v', '1', '-f', 'image2pipe', '-vcodec', 'png', '-'], capture_output=True, check=True).stdout
    return Image.open(io.BytesIO(png)).convert('RGB')
def to_tile(im):
    w, h = im.size
    if w * 9 < h * 16:  # taller than 16:9: take the 16:9 band with the most detail (text and drawing)
        bh = round(w * 9 / 16)
        g = im.convert('L').resize((w // 4, h // 4)); px = g.load(); gw, gh = g.size
        e = [sum(abs(px[x, y] - px[x - 1, y]) + abs(px[x, y] - px[x, y - 1]) for x in range(1, gw)) if y else 0 for y in range(gh)]
        win = max(1, bh // 4); best = max(range(0, gh - win + 1), key=lambda y: sum(e[y:y + win]))
        y = min(h - bh, best * 4); im = im.crop((0, y, w, y + bh))
    elif w * 9 > h * 16:
        bw = round(h * 16 / 9); x = (w - bw) // 2; im = im.crop((x, 0, x + bw, h))
    return im.resize((640, 360), Image.LANCZOS)
d = json.load(open(ledger)); groups = {}; order = []
for p in d['posts']:
    key = p['film'] or p['id']
    if key not in groups: groups[key] = []; order.append(key)
    groups[key].append(p)
res = {}
for key in order:
    ps = sorted(groups[key], key=lambda p: (old(p), p.get('cut') != 'horizontal'))
    for p in ps:
        s = source_for(p)
        if s: break
    else:
        continue
    im = to_tile(load(s)); name = slug(key) + '.jpg'
    im.save(os.path.join(out, name), 'JPEG', quality=80, optimize=True, progressive=True)  # PIL writes no EXIF here
    e = {k: v for k, v in s.items() if k != 'local'}
    e.update({'post': p['id'], 'source_sha256': sha(s['local']), 'file': name, 'width': 640, 'height': 360, 'alt': ('Cover of the film ' + key) if p['film'] else ('Cover of the post ' + (p.get('title') or p['id']))})
    res[key] = e
json.dump({'about': 'Where each thumbnail came from. Made by make_thumbs.py (studio.b, 1 Dec 2026). Keys are the ledger film value, or the post id when the film is not set.', 'thumbs': res}, open(os.path.join(out, 'sources.json'), 'w'), indent=1, ensure_ascii=False)
print(len(res), 'thumbnails;', len(order) - len(res), 'cards without one')
