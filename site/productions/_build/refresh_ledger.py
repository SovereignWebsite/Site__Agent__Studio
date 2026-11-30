#!/usr/bin/env python3
# Copy instagram.c's publishing ledger (the source of truth for where every film is published) into productions/ledger.json,
# so the Published page builds without the network. Run, then build.py, then push:  python3 _build/refresh_ledger.py
import json, os, re, sys, urllib.request
# A recording share id (word-word-1234) lets anyone fetch that recording, so it never goes into this public copy or the Published page.
SHARE_ID = re.compile(r"\b[a-z]{3,8}-[a-z]{3,8}-\d{4}\b")
# the dev branch first: the deployed site can lag behind it (30 Nov: it served the older file for a while)
URLS = ["https://raw.githubusercontent.com/SovereignWebsite/Site__Platform__Instagram/dev/site/data/ledger.json",
        "https://instagram.platform.sovereignweb.site/data/ledger.json"]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "ledger.json")
for u in URLS:
    try:
        d = json.load(urllib.request.urlopen(u, timeout=30))
        assert isinstance(d, dict) and d.get("posts")
        text = SHARE_ID.sub("[share id withheld]", json.dumps(d, indent=1, ensure_ascii=False))
        open(out, "w", encoding="utf-8").write(text + "\n")
        print("ledger copied from", u, "read_at", d.get("read_at"), len(d["posts"]), "posts"); sys.exit(0)
    except Exception as ex:
        print("could not read", u, ex, file=sys.stderr)
sys.exit(1)
