# The Published page: every film by cut and channel, what is live, scheduled, drafted, refused or not yet, and what Dinis Cruz
# still has to record. Drawn from published.json (kept by studio-manager from instagram.c's ledger). Static, no script needed.
import html, json, os

def e(x): return html.escape(str(x), quote=True)

LABEL = {"live": "Live", "scheduled": "Scheduled", "drafted": "Drafted", "refused": "Refused", "not_yet": "Not yet", "unknown": "Not on record"}
CLS = {"live": "ok", "scheduled": "wait", "drafted": "wait", "refused": "bad", "not_yet": "meta", "unknown": "meta"}

def build(ROOT, prods, page, write):
    D = json.load(open(os.path.join(ROOT, "published.json"), encoding="utf-8"))
    title = {p["id"]: p["title"] for p, v in prods}
    chans = D["channels"]
    def cell(r, ch):
        c = r["cells"].get(ch["id"]) or {"state": r.get("default", "unknown")}
        st = c["state"]
        txt = f'<span class="{CLS[st]}">{e(LABEL[st])}</span>'
        if c.get("url"): txt = f'<a href="{e(c["url"])}">{txt}</a>'
        if c.get("detail"): txt += f'<br><span class="meta">{e(c["detail"])}</span>'
        if st == "live" and not c.get("date"): txt += '<br><span class="meta">date not on record</span>'
        elif c.get("date"): txt += f'<br><span class="meta">{e(c["date"])}</span>'
        return f'<td>{txt}</td>'
    head = "".join(f'<th scope="col">{e(c["label"])}</th>' for c in chans)
    body = ""
    for r in D["rows"]:
        name = e(title.get(r["film"], r["film"]))
        ver = f' {e(r["version"])}' if r.get("version") else ""
        note = f'<br><span class="meta">{e(r["note"])}</span>' if r.get("note") else ""
        body += f'<tr><th scope="row"><a href="../{e(r["film"])}/">{name}</a>{ver}, {e(r["cut"])}{note}</th>{"".join(cell(r, c) for c in chans)}</tr>'
    if D["to_record"]:
        rec = "<ul>" + "".join(f'<li><a href="../{e(t["link"])}">{e(t["what"])}</a></li>' for t in D["to_record"]) + "</ul>"
    else:
        rec = f'<p>{e(D["to_record_note"])}</p>'
    out = f"""<p class="meta"><a href="../">Productions</a> / Published</p>
<h1>Where every film is published</h1>
<p class="lede">Each film and cut against each channel. Updated {e(D["updated"])}.</p>
<h2 id="to-record">To record</h2>
{rec}
<h2>The map</h2>
<div class="table"><table><caption class="vh">Films by cut and channel</caption><thead><tr><th scope="col">Film and cut</th>{head}</tr></thead><tbody>{body}</tbody></table></div>
<p class="note">{e(D["about"])}</p>
<p class="meta">Source: {e(D["source"])}. Data: <a href="../published.json">published.json</a>. See also <a href="../pipeline/">the pipeline</a>.</p>
"""
    write("published/index.html", page("published/", "Where every film is published", "Every film and cut against Instagram, LinkedIn and YouTube: live, scheduled, drafted, refused or not yet, and what still needs recording.", out))
