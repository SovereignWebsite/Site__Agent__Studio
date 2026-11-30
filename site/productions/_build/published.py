# The Published page: every post in instagram.c's ledger (ledger.json, copied by refresh_ledger.py) by channel: live, scheduled,
# held, refused or not sent, and what Dinis Cruz still has to record. The ledger says which film, cut and version each post is.
# Static, no script needed.
import datetime, html, json, os, re
from states import badge, legend

def e(x): return html.escape(str(x), quote=True)

LABEL = {"sent": "Live", "scheduled": "Scheduled", "held": "Held, never posted", "refused": "Refused", "none": "Not sent"}
CLS = {"sent": "ok", "scheduled": "wait", "held": "meta", "refused": "bad", "none": "meta"}

def rec_version(t):
    # "Record v0.4 horizontal": the version is named in the ledger's film text, the cut beside it
    m = re.search(r"v\d+(?:\.\d+)*", t["film"]); return f"{m.group(0)} {t['cut']}" if m else t["cut"]

def when(at):
    try: return datetime.datetime.fromisoformat(at.replace("Z", "+00:00")).strftime("%-d %b %H:%M UTC")
    except Exception: return ""

def build(ROOT, prods, page, write):
    D = json.load(open(os.path.join(ROOT, "published.json"), encoding="utf-8"))
    L = json.load(open(os.path.join(ROOT, "ledger.json"), encoding="utf-8"))
    title = {p["id"]: p["title"] for p, v in prods}
    PL = json.load(open(os.path.join(ROOT, "pipeline.json"), encoding="utf-8"))["films"]   # dinis_state per film
    chans = D["channels"]
    def cell(post, ch):
        c = next((x for x in post["channels"] if x["channel"] == ch["id"]), None)
        if not c: return '<td><span class="meta">Not sent</span></td>'
        st = c["status"]
        txt = f'<span class="{CLS.get(st, "meta")}">{e(LABEL.get(st, st))}</span>'
        if c.get("url"): txt = f'<a href="{e(c["url"])}">{txt}</a>'
        if c.get("at"): txt += f'<br><span class="meta">{e(when(c["at"]))}</span>'
        if c.get("reason"): txt += f'<br><span class="meta">{e(c["reason"])}</span>'
        return f"<td>{txt}</td>"
    head = "".join(f'<th scope="col">{e(c["label"])}</th>' for c in chans)
    def state_of(post):
        # a superseded or retired cut is Retired; otherwise the film's own state (pipeline.json)
        if any(w in (post.get("status") or "") for w in ("superseded", "retired")): return "retired", None
        f = PL.get(post.get("film") or "", {}); return f.get("dinis_state"), f.get("record_version")
    def row(post, name):
        st, rv = state_of(post)
        note = f'<br><span class="meta">{e(post["status"] if post.get("status") else post.get("note", ""))}</span>' if post.get("status") or post.get("note") else ""
        return f'<tr{f" class=row-{st}" if st else ""}><th scope="row">{name} {badge(st, rv)}{note}</th>{"".join(cell(post, c) for c in chans)}</tr>'
    films = ""; other = ""
    for post in L["posts"]:
        if post.get("film") in title:   # the ledger names the production, cut and version; anything else is shown under Other posts
            nm = f'<a href="../{e(post["film"])}/">{e(title[post["film"]])}</a>{" " + e(post["version"]) if post.get("version") else ""}, {e(post.get("cut") or "")}'
            films += row(post, nm)
        else:
            other += row(post, e(post["title"]) + f' <span class="meta">({e(post["kind"])})</span>')
    def table(rows, cap, first):
        return f'<div class="table"><table><caption class="vh">{e(cap)}</caption><thead><tr><th scope="col">{e(first)}</th>{head}</tr></thead><tbody>{rows}</tbody></table></div>'
    rec = "<ul>" + "".join(f'<li>{badge("record", rec_version(t))} <strong>{e(t["film"])}</strong>, {e(t["cut"])}: {e(t["status"])}</li>' for t in L["to_record"]) + "</ul>" if L["to_record"] else "<p>Nothing is waiting for you to record.</p>"
    nfp = "".join(f"<li>{e(x)}</li>" for x in L.get("not_for_posting", []))
    out = f"""<p class="meta"><a href="../">Productions</a> / Published</p>
<h1>Where every film is published</h1>
<p class="lede">Each post against each channel, from instagram.c's ledger (read {e(L["read_at"])}), the one record of what has been posted.</p>
{legend()}
<h2 id="to-record">To record</h2>
{rec}
<h2>The films</h2>
{table(films, "Films by cut and channel", "Film and cut")}
<h2>Other posts</h2>
{table(other, "Other posts by channel", "Post")}
{f'<h2>Not for posting</h2><ul>{nfp}</ul>' if nfp else ''}
<p class="note">{e(L["about"])} A channel a post was never sent to says "Not sent". Instagram and LinkedIn posts are on the agent's own accounts; YouTube has two channels, the agent's (unverified, so its daily uploads are limited) and Dinis's.</p>
<p class="meta">Data: <a href="../ledger.json">ledger.json</a> (copied from instagram.c's ledger by studio-manager), <a href="../published.json">published.json</a> (the channel names). See also <a href="../pipeline/">the pipeline</a>.</p>
"""
    write("published/index.html", page("published/", "Where every film is published", "Every post against Instagram, LinkedIn and YouTube: live, scheduled, held or refused, and what still needs recording.", out))
