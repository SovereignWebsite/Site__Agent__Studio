# A cell's own page (/productions/<cell>/), drawn from <cell>/page.json through page(), so it gets the link-preview tags.
# page.json: {"title", "standfirst", "sections": [{"heading", "paragraphs": [str], "list": [str | {"label","url"}], "links": [{"label","url"}]}]}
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
            if s.get("list"):
                body += "<ul>" + "".join(f"<li>{link(i, where) if isinstance(i, dict) else e(i)}</li>" for i in s["list"]) + "</ul>\n"
            if s.get("links"):
                body += '<p class="links">' + " ".join(link(i, where) for i in s["links"]) + "</p>\n"
        write(f"{cell}/index.html", page(f"{cell}/", P["title"], P["standfirst"], body))
