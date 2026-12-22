#!/usr/bin/env python3
"""Explain every OCR hit in rec-27: re-run the pass that hit, record the matched strings (kept local, masked in the report),
and classify: the article or audit address misread; the drawn voice-message waveform (proved by masking its box and re-reading);
or 'review' (looked at by eye)."""
import json, glob, re, sys, os
sys.argv = ['x']; exec(open(os.path.join(os.path.dirname(__file__), 'ocr.py')).read().split('if __name__')[0])
from PIL import Image, ImageDraw
BOX = {'L': (0, 0, 1, 1), 'P': (0, 0, 1, 1)}  # rec-30 has no waveform; anything not an address goes to review
URLISH = re.compile(r'(one-chat|is-one|-desk|chat-is|arti|newsr|sgit|deliver|health|sovereign|provenance|videos/rec)', re.I)
tmp = '/tmp/claude-0/s/774457503938/scratchpad/cls' + os.environ.get('LAY', '') + os.path.basename(os.path.dirname(os.getcwd()))
os.makedirs(tmp, exist_ok=True)
def run(png, kind):
    pp = f'{tmp}/p.png'; padded(png, pp); src = pp
    if kind != 'plain':
        (lifted if kind == 'lifted' else lifted_light)(pp, f'{tmp}/q.png'); src = f'{tmp}/q.png'
    return ocr(src)
def matches(txt):
    out = []
    for k, pat in PATTERNS.items():
        out += [(k, m.group(0)) for m in re.finditer(pat, txt)
                if not (k == 'long_secret' and ('one-chat-is-one-desk' in m.group(0) or 'one-chat-is-one-desk' in m.group(0)))]
    return out
rep = {}
LAY = os.environ.get('LAY', 'LP')
for O in LAY:
    res = {'url': 0, 'waveform': 0, 'review': []}
    for f in sorted(glob.glob(f'ocr/{O}/frames/f*.json')):
        r = json.load(open(f))
        if not r['hits']: continue
        png = f[:-5] + '.png'; kinds = sorted({h['pass'] for h in r['hits']})
        left = []
        for kd in kinds:
            for k, v in matches(run(png, kd)):
                if k == 'long_secret' and URLISH.search(v): res['url'] += 1; continue
                left.append((kd, k, v))
        if left:
            im = Image.open(png).convert('RGB'); ImageDraw.Draw(im).rectangle(BOX[O], fill=im.getpixel((5, 5))); mp = f'{tmp}/m.png'; im.save(mp)
            still = [(kd, k, v) for kd in sorted({x[0] for x in left}) for k, v in matches(run(mp, kd)) if not (k == 'long_secret' and URLISH.search(v))]
            if still: res['review'].append({'frame': os.path.basename(png), 'hits': [(kd, k, v[:3] + '...' + str(len(v))) for kd, k, v in still]})
            else: res['waveform'] += len(left)
    rep[O] = res
    print(O, 'url', res['url'], 'waveform', res['waveform'], 'review', len(res['review']), res['review'][:10])
json.dump(rep, open('ocr/classified-' + LAY + '.json', 'w'), indent=1)
