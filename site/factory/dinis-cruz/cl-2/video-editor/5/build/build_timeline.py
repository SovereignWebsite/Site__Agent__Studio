#!/usr/bin/env python3
"""Build timeline.json for rec-11.
Usage: build_timeline.py <script.md> <out.json> [words.json]
words.json (optional): {"V01": [{"w":..,"s":..,"e":..}, ...], ...} with times relative to each line clip's start,
plus "_dur": {"V01": clip seconds}. Without it, durations are estimated (animatic).
"""
import json, re, sys

script, out = sys.argv[1], sys.argv[2]
words_in = json.load(open(sys.argv[3])) if len(sys.argv) > 3 else None
text = open(script).read()
lines = [(m.group(1), m.group(2)) for m in re.finditer(r'^(V\d\d[ab]?) (.+)$', text, re.M)]

# seconds of silence AFTER each line (cards held still while the voice pauses)
HOLD = {"V01": 0.4, "V02": 1.0, "V03": 4.5, "V05": 0.5, "V06": 2.5, "V07": 0.5, "V08": 7.0,
        "V09": 0.6, "V10": 2.5, "V11": 0.4, "V12": 2.5, "V13": 3.0, "V14": 1.2, "V15": 0.5, "V16": 3.0,
        "V17": 0.5, "V18": 3.0, "V19": 3.5, "V20": 0.5, "V21": 1.0, "V22": 1.8, "V23": 8.0, "V24": 3.5}
PRE = 1.6      # silence before V01 while the axis draws
CREDITS = 7.0  # credits after the close
GAP = 0.35     # default gap between lines

def est_words(t):
    ws, cur = [], 0.0
    for w in t.split():
        d = 0.20 + 0.040 * len(re.sub(r'\W', '', w))
        ws.append({"w": w, "s": round(cur, 3), "e": round(cur + d, 3)})
        cur += d + (0.22 if re.search(r'[,.;:?!]["”]?$', w) else 0.02)
    return ws, cur

import os
if os.environ.get('HOLDS'):
    cfg = json.load(open(os.environ['HOLDS'])); HOLD = cfg['hold']; PRE = cfg['pre']; CREDITS = cfg['credits']; GAP = cfg['gap']
DROP = set(os.environ.get('DROP', '').split(',')) - {''}
t = PRE
out_lines = {}
for lid, ltxt in lines:
    if lid in DROP:
        out_lines[lid] = {"s": round(t, 3), "e": round(t, 3), "words": [], "text": "", "dropped": True}
        continue
    if words_in:
        ws = words_in[lid]; dur = words_in["_dur"][lid]
    else:
        ws, dur = est_words(ltxt)
    words = [{"w": w["w"], "s": round(t + w["s"], 3), "e": round(t + w["e"], 3)} for w in ws]
    out_lines[lid] = {"s": round(t, 3), "e": round(t + dur, 3), "words": words, "text": ltxt}
    t += dur + HOLD.get(lid, GAP)
close_end = t
total = t + CREDITS

# a spoken address is captioned as an address: "send dot sgit dot ai." -> "send.sgit.ai."
for L in out_lines.values():
    ws, i = L["words"], 1
    while i < len(ws) - 1:
        if ws[i]["w"] == "dot":
            ws[i - 1:i + 2] = [{"w": ws[i - 1]["w"] + "." + ws[i + 1]["w"], "s": ws[i - 1]["s"], "e": ws[i + 1]["e"]}]
        else: i += 1

# caption pages: at most ~13 words, split after punctuation where possible
pages = []
for lid, L in out_lines.items():
    ws = L["words"]; i = 0
    if not ws: continue
    while i < len(ws):
        j = min(len(ws), i + 13)
        if j < len(ws):
            best = None
            for k in range(i + 5, j):
                if re.search(r'[,.;:]["”]?$', ws[k - 1]["w"]):
                    best = k
            if best: j = best
            elif len(ws) - j < 4: j = len(ws)
        pages.append({"line": lid, "s": ws[i]["s"], "e": ws[j - 1]["e"], "words": ws[i:j]})
        i = j
for a, b in zip(pages, pages[1:]):
    a["hide"] = round(min(b["s"], a["e"] + 1.2), 3)
pages[-1]["hide"] = round(pages[-1]["e"] + 1.2, 3)

json.dump({"total": round(total, 3), "close_end": round(close_end, 3), "credits_s": round(close_end, 3),
           "lines": out_lines, "pages": pages}, open(out, "w"), indent=1)
print(f"total {total:.1f}s, voice words {sum(len(L['words']) for L in out_lines.values())}")
