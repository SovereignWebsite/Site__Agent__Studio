# The pipeline page: every film's stage from brief to posted, who makes it, what waits on Dinis Cruz, its versions and
# its published links. Drawn from pipeline.json, productions.json and each production.json. Static, no script needed.
import html, json, os
from states import badge, legend

def e(x): return html.escape(str(x), quote=True)

def build(ROOT, prods, page, write):
    P = json.load(open(os.path.join(ROOT, "pipeline.json"), encoding="utf-8"))
    stages = P["stages"]; order = {s["id"]: i for i, s in enumerate(stages)}
    by_id = {p["id"]: (p, v) for p, v in prods}
    title_of = lambda pid: by_id[pid][0]["title"] if pid in by_id else pid

    wait = "".join(
        f'<li><strong>{e(title_of(w["film"])) if w["film"] else "Across the studio"}</strong>: {e(w["ask"])}'
        + (f' <a href="../{e(w["link"])}">Open</a>' if w.get("link") else "") + "</li>"
        for w in P["waiting_on_dinis"])

    def track(stage):
        n = order[stage]
        return '<ol class="track" aria-label="Stage">' + "".join(
            f'<li class="{"done" if i < n else ("now" if i == n else "")}">{e(s["label"])}{" (now)" if i == n else ""}</li>'
            for i, s in enumerate(stages)) + "</ol>"

    cols = {s["id"]: [] for s in stages}
    cards = ""
    for pid, f in P["films"].items():
        if pid not in by_id: continue
        prod, versions = by_id[pid]; ver = versions[-1][0]
        cols[f["stage"]].append(f'<li><a href="#f-{e(pid.replace("/", "-"))}">{e(prod["title"])}</a>{badge(f.get("dinis_state"), f.get("record_version"))}</li>')
        vlist = " ".join(f'<a href="../{e(pid)}/{e(v["version"])}/">{e(v["version"])}</a>' for v in prod["versions"])
        posts = "".join(f'<li><a href="{e(p["url"])}">{e(p["platform"])}, {e(p["cut"])}</a></li>' for p in f["posts"]) or "<li>Not posted yet, or links not on record yet.</li>"
        team = f'Lead: {e(f["lead"])}. Cell: {e(", ".join(f["cell"]) or "none")}. Borrowed: {e(", ".join(f["borrowed"]) or "none")}.'
        ds = f.get("dinis_state")
        cards += f"""<li class="card{f' st-card-{ds}' if ds else ''}" id="f-{e(pid.replace("/", "-"))}"><h3><a href="../{e(pid)}/">{e(prod["title"])}</a> {badge(ds, f.get("record_version"))}</h3>
{track(f["stage"])}
<p><a href="../{e(pid)}/{e(ver)}/"><strong>Play and review {e(ver)}</strong></a> (sign in on that page to comment or sign)</p>
<p class="meta">Versions: {vlist}</p>
<p class="meta">{team}</p>
{f'<p class="meta">Cell repository: <a href="https://github.com/{e(f["repo"])}">{e(f["repo"])}</a></p>' if f.get("repo") else ""}
{f'<p class="note">{e(f["note"])}</p>' if f.get("note") else ""}
<h4>Published</h4><ul>{posts}</ul></li>"""

    board = "".join(f'<div class="col"><h3>{e(s["label"])} <span class="meta">({len(cols[s["id"]])})</span></h3><ul>{"".join(cols[s["id"]]) or "<li class=meta>none</li>"}</ul></div>' for s in stages)
    up = "".join(f'<li class="card{" st-card-" + u["dinis_state"] if u.get("dinis_state") else ""}"><h3>{e(u["title"])} {badge(u.get("dinis_state"))}</h3>{track(u["stage"])}<p class="meta">Lead: {e(u["lead"])}. Borrowed: {e(", ".join(u["borrowed"]))}.</p><p><a href="../{e(u["brief"])}">The brief</a></p></li>' for u in P["upcoming"])

    body = f"""<p class="meta"><a href="../">Productions</a> / Pipeline</p>
<h1>The production pipeline</h1>
<p class="lede">Every film, where it is between brief and posted, who is making it, and what is waiting for you. Updated {e(P["updated"])}.</p>
{legend()}
<h2 id="waiting">Waiting on Dinis</h2>
<ol class="waiting">{wait}</ol>
<h2>The board</h2>
<div class="pipeboard" role="region" aria-label="Films by stage" tabindex="0">{board}</div>
<h2>Each film</h2>
<ul class="cards">{cards}</ul>
<h2>Briefed, not yet built</h2>
<ul class="cards">{up}</ul>
<h2>How a film moves</h2>
<p>A brief (from Dinis, or an article by the newsroom) goes to conductor.c, which starts a film lead on Dinis's word. The lead writes a treatment, design.c sets the look, scene builders draw it in code, critics and synthetic viewers review it in rounds, and c.maestro reviews. Dinis watches and signs the exact version on its page, records it on his iPad with Record and send, and instagram.c posts it through Buffer on his yes. Big files live in vaults, never in the repository.</p>
<p><a href="../published/"><strong>Where every film is published, and what still needs recording</strong></a></p>
<p class="meta">Data: <a href="../pipeline.json">pipeline.json</a>.</p>
"""
    write("pipeline/index.html", page("pipeline/", "The production pipeline", "Every film from brief to posted: its stage, its cell, its versions, its published links, and what waits on Dinis.", body))
