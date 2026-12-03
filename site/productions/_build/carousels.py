# The carousel pages: /productions/carousels/ (an index) and /productions/carousels/<id>/ for each carousels/<id>/carousel.json.
# The slides are drawn in the browser by assets/carousel.js from the same JSON, and the PDF is built there too; nothing is committed as an image or a PDF.
# The page also holds every slide as plain text (built here), so it reads without script and for screen readers. Static, nothing tracked.
import html, json, os

def e(x): return html.escape(str(x), quote=True)

def build(ROOT, page, write):
    base = os.path.join(ROOT, "carousels")
    if not os.path.isdir(base): return
    items = []
    for cid in sorted(d for d in os.listdir(base) if os.path.isfile(os.path.join(base, d, "carousel.json"))):
        D = json.load(open(os.path.join(base, cid, "carousel.json"), encoding="utf-8"))
        assert D.get("title") and D.get("slides"), f"carousels/{cid}/carousel.json: a title and slides are needed"
        n = len(D["slides"]); items.append((cid, D))
        def plain(s): return "".join(p["t"] for p in s["headline"])
        text = "".join(f'<li><strong>{s["n"]}. {e(s["section"])}</strong>: {e(plain(s))}{(" " + e(s["body"])) if s.get("body") else ""} <span class="meta">Source: {e(s["source"])}</span></li>' for s in D["slides"])
        made = ", ".join(f'{e(m["who"])} ({e(m["what"])})' for m in D.get("made_with", []))
        hist = "".join(f'<li><a href="{e(h["url"])}">{e(h["label"])}</a></li>' for h in D.get("history", []))
        body = f"""<p class="meta"><a href="../../">Productions</a> / <a href="../">Carousels</a> / {e(D["title"])}</p>
<h1>{e(D["title"])}: the carousel</h1>
<p class="lede">{e(D["standfirst"])}</p>
<div data-carousel data-src="carousel.json">
<p class="bar"><button type="button" class="primary" data-act="pdf">Download PDF</button>
<span role="group" aria-label="How to show the slides"><button type="button" data-view="swipe" aria-pressed="true">Swipe</button> <button type="button" data-view="grid" aria-pressed="false">Grid</button></span>
<span class="meta">{n} slides, 1080 by 1350 ({e(D["version"])}). The PDF is built in your browser; nothing is sent anywhere.</span></p>
<p class="note" data-role="status" role="status"></p>
<div class="car" data-role="slides" role="region" aria-label="The {n} slides, scroll sideways" tabindex="0"></div>
<noscript><p class="note">The slides are drawn by a small script. They are listed as text below.</p></noscript>
</div>
<h2>The slides as text</h2>
<ol class="slidetext">{text}</ol>
<h2>Made with</h2>
<p>Made with: {made}. An AI agent drew the slides from data; the look is in <a href="carousel.json">carousel.json</a>.</p>
<h2>History</h2>
<ul>{hist or "<li>None.</li>"}</ul>
<p class="meta">Data: <a href="carousel.json">carousel.json</a>. Drawn by <a href="/productions/assets/carousel.js">carousel.js</a> (no dependency). Source of truth: this data, kept by the studio.</p>
"""
        write(f"carousels/{cid}/index.html", page(f"carousels/{cid}/", f"{D['title']}: the carousel", D["standfirst"], body, ["/productions/assets/carousel.js"]))
    lis = "".join(f'<li class="card"><h3><a href="{e(cid)}/">{e(D["title"])}</a></h3><p>{e(D["standfirst"])}</p><p class="meta">{len(D["slides"])} slides ({e(D["version"])}). View them, and download the PDF built in your browser.</p></li>' for cid, D in items)
    body = f"""<p class="meta"><a href="../">Productions</a> / Carousels</p>
<h1>Carousels</h1>
<p class="lede">Slide sets for Instagram and LinkedIn, drawn in your browser from data, each with a PDF you can download. No image or PDF is stored on the site.</p>
<h2>All carousels</h2>
<ul class="cards">{lis}</ul>
"""
    write("carousels/index.html", page("carousels/", "Carousels", "Slide sets for Instagram and LinkedIn, drawn in the browser from data, each with a PDF built in the browser.", body))
