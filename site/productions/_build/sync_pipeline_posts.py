#!/usr/bin/env python3
# Copy each film's live posts from the ledger (ledger.json, after refresh_ledger.py) onto its card in pipeline.json, and say which LinkedIn
# or other posts are still booked. Only films that have posts in the ledger are touched; a film's stage and its dinis_state are never changed here.
#   python3 _build/refresh_ledger.py && python3 _build/sync_pipeline_posts.py && python3 _build/build.py
import json, os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
L = json.load(open(os.path.join(root, "ledger.json"), encoding="utf-8"))
f = os.path.join(root, "pipeline.json"); P = json.load(open(f, encoding="utf-8"))
plat = {"instagram": "Instagram", "linkedin": "LinkedIn", "youtube": "YouTube", "youtube@d8924f": "YouTube (Dinis)"}
changed = []
for film, card in P["films"].items():
    posts, booked = [], []
    for x in L["posts"]:
        if x.get("film") != film or any(w in (x.get("status") or "") for w in ("superseded", "retired")): continue
        for c in x["channels"]:
            if c["status"] == "sent" and c.get("url"): posts.append({"platform": plat.get(c["channel"], c["channel"]), "cut": x["cut"], "url": c["url"]})
            elif c["status"] == "scheduled": booked.append(f'{plat.get(c["channel"], c["channel"])} {x["cut"]} {c["at"][:16].replace("T", " ")} UTC')
    if not posts and not booked: continue
    key = lambda p: (p["platform"], p["cut"], p["url"])
    old = card.get("posts", []); have = {key(p) for p in old}
    merged = old + [p for p in posts if key(p) not in have]            # keep the card's order; add what is new
    merged = [p for p in merged if key(p) in {key(q) for q in posts}] if posts else merged   # drop a link the ledger no longer lists
    note = re.sub(r"\s*Scheduled: [^.]*\.", "", card.get("note", "")).strip()
    if booked: note = (note + " " if note else "") + "Scheduled: " + ", ".join(booked) + "."
    if merged != old or note != card.get("note", ""):
        card["posts"] = merged
        if note: card["note"] = note
        else: card.pop("note", None)
        changed.append(film)
if changed:
    json.dump(P, open(f, "w", encoding="utf-8"), indent=1, ensure_ascii=False); open(f, "a").write("\n")
print("updated:", ", ".join(changed) or "nothing")
