#!/usr/bin/env python3
"""Three-pass OCR check of every unique frame of a video (house standard, padded 60 px: plain; lifted = luma x3, inverted, 2x; and the same lift for light backgrounds).
Usage: ocr.py <video> <workdir> [control.png ...]
Writes <workdir>/report.json and prints a summary. Never prints matched secrets in full (they are masked)."""
import json, os, re, subprocess, sys, glob
from multiprocessing import Pool
from PIL import Image, ImageOps

PATTERNS = {
    "email": r"[A-Za-z0-9._%+-]+ ?@ ?[A-Za-z0-9.-]+ ?\. ?[A-Za-z]{2,}",
    "aws_key": r"\b(AKIA|ASIA)[A-Z0-9]{16}\b",
    "account_id": r"\b\d{12}\b",
    "arn": r"arn:aws[a-z-]*:",
    "token_prefix": r"\b(ghp_|gho_|github_pat_|sk-|xox[bpa]-|eyJ[A-Za-z0-9_-]{10,})",
    "session_id": r"session_[0-9A-Za-z]{10,}",
    "private_key": r"private\.[A-Za-z0-9_-]{6,}|BEGIN [A-Z ]*PRIVATE",
    "long_secret": r"\b[A-Za-z0-9+/_-]{32,}\b",
    "vault_read_key": r"\b[a-z0-9]{8}:[a-z0-9]{6,}\b",
}
NAME_WATCH = []

def ocr(img):
    return subprocess.run(["tesseract", img, "-", "--psm", "11"], capture_output=True, text=True).stdout

def lifted(path, out):
    im = Image.open(path).convert("L")
    im = im.point(lambda v: min(255, v * 3))
    im = ImageOps.invert(im)
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im.save(out)

def lifted_light(path, out):
    # the same lift on the inverted frame, for light backgrounds: invert, luma x3, invert back, 2x upscale
    im = ImageOps.invert(Image.open(path).convert("L"))
    im = ImageOps.invert(im.point(lambda v: min(255, v * 3)))
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im.save(out)

def padded(path, out, pad=60):
    # house rule (editor-4, rec-18): pad every frame by 60 px before OCR, or text on the edge is missed
    im = Image.open(path).convert("RGB")
    corner = im.getpixel((0, 0))
    ImageOps.expand(im, border=pad, fill=corner).save(out)

def check(path):
    cache = path[:-4] + ".json"
    if os.path.exists(cache):
        return json.load(open(cache))
    r = _check(path); json.dump(r, open(cache, "w")); return r

def _check(path):
    pp = path[:-4] + "_pad.png"; padded(path, pp)
    lp = path[:-4] + "_lift.png"; lq = path[:-4] + "_liftl.png"
    lifted(pp, lp); lifted_light(pp, lq)
    res = {"frame": os.path.basename(path), "hits": [], "names": []}
    for kind, txt in (("plain", ocr(pp)), ("lifted", ocr(lp)), ("lifted_light", ocr(lq))):
        for k, pat in PATTERNS.items():
            for m in re.finditer(pat, txt):
                v = m.group(0)
                if k == "long_secret" and "send" in v and "sgit" in v:
                    continue
                res["hits"].append({"pass": kind, "kind": k, "masked": v[:3] + "..." + str(len(v)), "raw": v})
        for n in NAME_WATCH:
            if n in txt:
                res["names"].append({"pass": kind, "name": n})
        res[kind + "_chars"] = len(txt.strip())
        res[kind + "_control"] = [l for l in txt.splitlines() if "example" in l]
    os.remove(lp); os.remove(lq); os.remove(pp)
    return res

if __name__ == "__main__":
    video, wd = sys.argv[1], sys.argv[2]
    controls = sys.argv[3:]
    fr = os.path.join(wd, "frames"); os.makedirs(fr, exist_ok=True)
    if not glob.glob(fr + "/f*.png"):
      subprocess.run(["ffmpeg", "-loglevel", "error", "-i", video, "-vf", "mpdecimate=hi=64*12:lo=64*5:frac=0.33",
                    "-fps_mode", "vfr", fr + "/f%05d.png"], check=True)
    frames = sorted(f for f in glob.glob(fr + "/f*.png") if "_lift" not in f and "_pad" not in f)
    with Pool(4) as p:
        results = list(p.imap(check, frames, chunksize=4))
        ctrl = p.map(check, controls) if controls else []
    hits = [r for r in results if r["hits"]]
    raw = [{"frame": r["frame"], **h} for r in results for h in r["hits"]]
    json.dump(raw, open(os.path.join(wd, "raw.json"), "w"), indent=1)  # local only, never pushed
    for r in results:
        for h in r["hits"]: h.pop("raw", None)
    for c in ctrl:
        for h in c["hits"]: h.pop("raw", None)
    named = sorted({r["frame"] for r in results if r["names"]})
    rep = {"video": os.path.basename(video), "unique_frames": len(frames), "frames_with_hits": len(hits),
           "hits": hits, "frames_naming_watch": len(named), "controls": ctrl}
    json.dump(rep, open(os.path.join(wd, "report.json"), "w"), indent=1)
    print(f"{rep['video']}: {len(frames)} unique frames, {len(hits)} with hits, {len(named)} frames show a watched name")
    for c in ctrl:
        print("control", c["frame"], {k: c[k + "_control"] for k in ("plain", "lifted", "lifted_light")})
