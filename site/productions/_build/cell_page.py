# A cell's own page (/productions/<cell>/), drawn from <cell>/page.json through page(), so it gets the link-preview tags.
# page.json: {"title", "standfirst", "sections": [{"heading", "paragraphs": [str], "lists": [[str | {"label","url"}]], "links": [{"label","url"}]}]}
# ("list": [..] is a short form of one entry in "lists"). Order drawn: heading, paragraphs, lists (a <ul> each), links (one <ul>). An unknown key stops the build, so nothing is dropped.
# Every text is escaped. A link is https://, a root path (/...) or a relative path; anything else (javascript:, data:, http:) stops the build.
# A cell folder with no page.json is left alone (dev-debriefs/index.html is hand-written).
import html, json, os, re

def e(x): return html.escape(str(x), quote=True)

OK_URL = re.compile(r"^(https://[^\s\"'<>]+|/[^\s\"'<>]*|[A-Za-z0-9._~%-][^\s\"'<>:]*)$")

def link(x, where):
    u = x["url"]
    assert OK_URL.match(u), f"{where}: not an allowed link: {u!r}"
    return f'<a href="{e(u)}">{e(x["label"])}</a>'

def cells(ROOT):
    return sorted(d for d in os.listdir(ROOT) if os.path.isfile(os.path.join(ROOT, d, "page.json")))

def build(ROOT, page, write):
    for cell in cells(ROOT):
        P = json.load(open(os.path.join(ROOT, cell, "page.json"), encoding="utf-8"))
        where = f"{cell}/page.json"
        assert P.get("title") and P.get("standfirst"), f"{where}: a title and a standfirst are needed"
        body = f'<p class="meta"><a href="../">Productions</a> / {e(P["title"])}</p>\n<h1>{e(P["title"])}</h1>\n<p class="lede">{e(P["standfirst"])}</p>\n'
        for s in P.get("sections", []):
            assert s.get("heading"), f"{where}: every section needs a heading"
            body += f'<h2>{e(s["heading"])}</h2>\n'
            for p in s.get("paragraphs", []): body += f"<p>{e(p)}</p>\n"
            # order: heading, paragraphs, lists (each a <ul>), links (one <ul>); "list" (one list) is kept as a short form of "lists"
            for lst in ([s["list"]] if s.get("list") else []) + list(s.get("lists", [])):
                body += "<ul>" + "".join(f"<li>{link(i, where) if isinstance(i, dict) else e(i)}</li>" for i in lst) + "</ul>\n"
            if s.get("links"):
                body += "<ul>" + "".join(f"<li>{link(i, where)}</li>" for i in s["links"]) + "</ul>\n"
            unknown = set(s) - {"heading", "paragraphs", "list", "lists", "links"}
            assert not unknown, f"{where}: section keys not understood (they would be dropped): {sorted(unknown)}"
        write(f"{cell}/index.html", page(f"{cell}/", P["title"], P["standfirst"], body))
