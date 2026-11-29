"""Storyboards v0.1 for the newsreel cell: writes index.html next to this file.

Every figure here is from ../sources.md (read 29 Nov 2026). Run: python3 make.py
Panels are drawn as inline SVG, 16:9, in the studio's house look (navy, ink, amber, teal; coral only for failure).
"""
import html, pathlib

NAVY, NAVY2, INK, AMBER, TEAL, CORAL, DIM = "#0b1420", "#12263a", "#f4f1e8", "#ffc857", "#5fd0c5", "#ff6b5e", "#8aa0b6"
E = html.escape

# A rough outline of mainland Portugal in a 60x120 box (schematic, not a survey map).
PT = "M12,0 L34,2 L50,8 L46,22 L40,34 L48,46 L42,60 L46,74 L44,90 L50,104 L50,114 L6,114 L4,104 L10,92 L4,80 L2,70 L8,62 L10,46 L14,28 Z"


def presenter(x, y, s=1.0, kind="anchor"):
    """A placeholder figure: shapes only, never a face. The real one comes from the presenters library."""
    if kind == "teletext":
        cells = "".join(f'<rect x="{x+ (i%4)*6*s}" y="{y+(i//4)*6*s}" width="{5*s}" height="{5*s}" fill="{TEAL if (i*7)%3 else AMBER}"/>' for i in range(20))
        return cells
    op = ' opacity="0.75"' if kind == "holo" else ""
    col = TEAL if kind == "holo" else INK
    return (f'<g{op}><circle cx="{x}" cy="{y}" r="{9*s}" fill="none" stroke="{col}" stroke-width="2"/>'
            f'<path d="M{x-20*s},{y+44*s} Q{x-20*s},{y+14*s} {x},{y+13*s} Q{x+20*s},{y+14*s} {x+20*s},{y+44*s} Z" fill="{NAVY2}" stroke="{col}" stroke-width="2"/>'
            + (f'<path d="M{x},{y+14*s} L{x-3*s},{y+30*s} L{x},{y+34*s} L{x+3*s},{y+30*s} Z" fill="{AMBER}"/>' if kind == "anchor" else "")
            + "</g>")


def label_ai(w=320):
    return f'<text x="{w-6}" y="12" font-size="7" fill="{DIM}" text-anchor="end">synthetic presenter · voice made by AI</text>'


def lower_third(title, sub):
    return (f'<rect x="12" y="118" width="210" height="22" fill="{AMBER}"/><text x="18" y="133" font-size="11" font-weight="700" fill="{NAVY}">{E(title)}</text>'
            f'<rect x="12" y="140" width="210" height="12" fill="{NAVY2}"/><text x="18" y="149" font-size="7.5" fill="{INK}">{E(sub)}</text>')


def ticker(text):
    return (f'<rect x="0" y="160" width="320" height="20" fill="#000"/><rect x="0" y="160" width="58" height="20" fill="{CORAL if False else TEAL}"/>'
            f'<text x="6" y="174" font-size="8" font-weight="700" fill="{NAVY}">PrompTugal</text>'
            f'<text x="64" y="174" font-size="8" fill="{INK}">{E(text)}</text>')


def clock():
    return f'<text x="8" y="14" font-size="8" fill="{INK}" font-weight="700">LISBON 13:00 · LONDON 13:00</text>'


def screenshot(x, y, w, h, url, head):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{INK}"/><rect x="{x}" y="{y}" width="{w}" height="9" rx="3" fill="#cfd6dc"/>'
            f'<text x="{x+4}" y="{y+7}" font-size="5.5" fill="#33475b">{E(url)}</text>'
            f'<text x="{x+6}" y="{y+22}" font-size="8" font-weight="700" fill="{NAVY}">{E(head[:34])}</text>'
            f'<text x="{x+6}" y="{y+32}" font-size="8" font-weight="700" fill="{NAVY}">{E(head[34:68])}</text>'
            + "".join(f'<rect x="{x+6}" y="{y+40+i*7}" width="{w-12-(i%3)*14}" height="3" fill="#b9c2ca"/>' for i in range(int((h-46)/7))))


def portugal(x, y, s=1.0, dots=()):
    g = f'<g transform="translate({x},{y}) scale({s})"><path d="{PT}" fill="{NAVY2}" stroke="{TEAL}" stroke-width="1.5" stroke-linejoin="round"/>'
    for (dx, dy, c, t) in dots:
        g += f'<circle cx="{dx}" cy="{dy}" r="3" fill="{c}"/><text x="{dx+5}" y="{dy+3}" font-size="7" fill="{INK}">{E(t)}</text>'
    return g + "</g>"


def bars(x, y, items, vmax=25, w=120):
    out = ""
    for i, (name, v, col) in enumerate(items):
        yy = y + i * 26
        bw = w * v / vmax
        out += (f'<text x="{x}" y="{yy+9}" font-size="8" fill="{INK}">{E(name)}</text>'
                f'<rect x="{x+44}" y="{yy}" width="{bw:.1f}" height="14" rx="3" fill="{col}"/>'
                f'<text x="{x+48+bw:.1f}" y="{yy+11}" font-size="9" font-weight="700" fill="{INK}">{v} °C</text>')
    return out


def teletext(lines, page):
    out = f'<rect width="320" height="180" fill="#000"/><text x="8" y="14" font-family="monospace" font-size="9" fill="{AMBER}">P{page} PrompTugal 29 Nov 2026</text>'
    for i, (t, c) in enumerate(lines):
        out += f'<text x="8" y="{32+i*15}" font-family="monospace" font-size="9" fill="{c}">{E(t)}</text>'
    return out


def frame(body, bg=NAVY):
    return (f'<svg viewBox="0 0 320 180" role="img" xmlns="http://www.w3.org/2000/svg">'
            f'<rect width="320" height="180" fill="{bg}"/>{body}</svg>')


H1 = "Portugal's AI gigafactory plan and where the EU call stands"
STORIES = [
    ("1 · The daily newsreel, working title “PrompTugal.news, the latest”", "Setting A, the desk. About 70 s. Duarte (anchor) reads the journalist's first script (script.md): five stories, each with its date on the lower-third; every claim on screen carries its source.", [
        ("0:00 to 0:05", "Cold open: the ticker runs real headlines; the clock shows Lisbon and London; the PrompTugal mark lands.", "PrompTugal.news · the latest · 29 Nov", "promptugal.news/feed.xml",
         frame(clock() + f'<text x="160" y="88" font-size="22" font-weight="700" fill="{INK}" text-anchor="middle">PrompTugal<tspan fill="{AMBER}">.news</tspan></text>'
               f'<text x="160" y="104" font-size="9" fill="{DIM}" text-anchor="middle">The latest · Sunday 29 November 2026</text>' + ticker("Portugal's AI gigafactory plan · tech investment set for Europe's top ten · Tube strike dates"))),
        ("0:05 to 0:20", "The desk. The anchor, the video wall shows a real screenshot of today's lead article.", H1, "promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html (29 Nov)",
         frame(label_ai() + clock() + f'<rect x="20" y="96" width="140" height="18" fill="{NAVY2}"/>' + presenter(90, 52, 1.0) + screenshot(176, 24, 128, 84, "promptugal.news/articles/…", H1) + lower_third("Portugal's AI gigafactory bid", "29 Nov · PrompTugal.news") + ticker("Lead story · read the article at promptugal.news"))),
        ("0:20 to 0:35", "Data panel, story 2 (26 Nov): venture capital, 320 to 910 million dollars, from the article's standfirst; the bar chart is drawn from the article at build time.", "Portugal's tech investment is set to enter Europe's top ten · 26 Nov", "…/portugal-tech-investment-top-10-atomico-estimate.html (26 Nov)",
         frame(label_ai() + f'<text x="16" y="34" font-size="11" font-weight="700" fill="{INK}">Europe’s top ten, tech investment</text>'
               + "".join(f'<rect x="{24+i*26}" y="60" width="18" height="90" rx="3" fill="none" stroke="{DIM}" stroke-dasharray="3 2"/>' for i in range(10))
               + f'<text x="160" y="52" font-size="8" fill="{DIM}" text-anchor="middle">placeholder: bars drawn from the article’s own figures at build time</text>' + ticker("Story 2 of 5 · source: Atomico estimate, via PrompTugal.news"))),
        ("0:35 to 0:55", "Stories 3 to 5: one line each, the date and source bar under each; exact figures on screen, rounded in speech.", "Cost holds firms back (26 Nov) · AI use rises (23 Nov) · COCUS in Gaia (26 Nov)", "three articles, 23 and 26 Nov",
         frame(label_ai() + "".join(f'<rect x="16" y="{26+i*38}" width="288" height="32" rx="3" fill="{NAVY2}"/><text x="24" y="{46+i*38}" font-size="9" fill="{INK}">{E(t)}</text>' for i, t in enumerate(["26 Nov · Cost held back 60.4% of firms (EU 38.4%)", "23 Nov · AI use: 54.4% of people, up from 38.7%", "26 Nov · COCUS builds hubs in Vila Nova de Gaia"])) + ticker("Stories 3 to 5"))),
        ("0:55 to 1:05", "Hand-off to the weather: the anchor turns, the floor becomes the map (setting B).", "Now the weather, and the London check", "",
         frame(label_ai() + presenter(70, 60, 1.0) + portugal(190, 30, 1.0) + lower_third("Weather next", "London, the Algarve, Portugal"))),
        ("1:05 to 1:15", "End card: the sources page, the labels, and PrompTugal.news's own disclosure.", "PrompTugal.news · powered by RiskMandate, and not independent of it", "promptugal.news/about/",
         frame(f'<text x="160" y="80" font-size="13" font-weight="700" fill="{INK}" text-anchor="middle">Every line has a source</text><text x="160" y="98" font-size="9" fill="{AMBER}" text-anchor="middle">promptugal.news</text><text x="160" y="150" font-size="7.5" fill="{DIM}" text-anchor="middle">Synthetic presenter, voice made by AI, drawn by code. No real person.</text><text x="160" y="122" font-size="8" fill="{INK}" text-anchor="middle">Powered by RiskMandate, and not independent of it</text>')),
    ]),
    ("2 · The weather report: London, the Algarve, Portugal", "Setting B, the data wall. 45 to 60 s. Tejo (hologram) beside a 3D Portugal. Data: IPMA and Open-Meteo through data.promptugal.news.", [
        ("0:00 to 0:08", "The map rises from the floor; districts take their IPMA warning colour. Today: all green.", "No IPMA warning above green", "ipma-warnings, read 29 Nov 07:10 UTC",
         frame(label_ai() + presenter(60, 60, 1.0, "holo") + portugal(236, 22, 1.15, [(14, 22, TEAL, "Porto"), (6, 76, TEAL, "Lisboa"), (30, 110, TEAL, "Faro")]) + lower_third("All 25 areas green", "IPMA, read 29 Nov 07:10 UTC"))),
        ("0:08 to 0:20", "Portugal today: maximum temperature by city, as bars growing from the map.", "Faro 20.6 · Lisboa 17.8 · Porto 16.5 · Bragança 14.8 °C", "ipma-city-forecasts, read 29 Nov 07:08 UTC",
         frame(label_ai() + f'<text x="16" y="28" font-size="11" font-weight="700" fill="{INK}">Today’s highs</text>' + bars(24, 40, [("Faro", 20.6, AMBER), ("Lisboa", 17.8, TEAL), ("Porto", 16.5, TEAL), ("Bragança", 14.8, TEAL)], 22, 160))),
        ("0:20 to 0:32", "The Algarve: three days, sun and rain chance; fire risk moderate at most.", "Faro: 20.6, 17.7, 17.8 °C; rain 2, 8, 0 %", "ipma-city-forecasts; weather.promptugal.news",
         frame(label_ai() + "".join(f'<rect x="{20+i*98}" y="34" width="88" height="110" rx="4" fill="{NAVY2}"/><text x="{64+i*98}" y="54" font-size="9" fill="{DIM}" text-anchor="middle">{d}</text><circle cx="{64+i*98}" cy="82" r="14" fill="{AMBER}"/><text x="{64+i*98}" y="120" font-size="16" font-weight="700" fill="{INK}" text-anchor="middle">{t}°</text><text x="{64+i*98}" y="136" font-size="8" fill="{DIM}" text-anchor="middle">rain {r}%</text>' for i, (d, t, r) in enumerate([("Sun 29", "20.6", 2), ("Mon 30", "17.7", 8), ("Tue 1", "17.8", 0)])))),
        ("0:32 to 0:45", "The London check: Faro against London, side by side, the verdict in one word. Today the London file is past its stale-after time, so by the rule the check is skipped and the screen says why.", "The London check: skipped today, London forecast from yesterday", "London: open-meteo-london, read 28 Nov 07:11 UTC (stale after 13 h)",
         frame(label_ai() + f'<text x="16" y="30" font-size="12" font-weight="700" fill="{INK}">The London check</text>' + bars(24, 50, [("Faro", 20.6, AMBER), ("London", 10.3, DIM)], 24, 170)
               + f'<text x="296" y="140" font-size="15" font-weight="700" fill="{AMBER}" text-anchor="end">Skipped today</text><text x="296" y="154" font-size="7.5" fill="{INK}" text-anchor="end">London forecast from yesterday: no verdict on stale data</text>')),
        ("0:45 to 0:55", "The rare day: if London wins, the set flips its colours and the presenter says so. Counted from history before we claim how rare.", "“London wins today”: how often? to be counted", "forecast_history in data.promptugal.news",
         frame(label_ai() + f'<text x="160" y="70" font-size="12" font-weight="700" fill="{INK}" text-anchor="middle">London wins on … days a year</text><text x="160" y="108" font-size="30" font-weight="700" fill="{TEAL}" text-anchor="middle">?</text><text x="160" y="132" font-size="8" fill="{DIM}" text-anchor="middle">not claimed until counted from the forecast history</text>')),
    ]),
    ("3 · Three newsroom settings, same facts", "One test each, same five facts, so Dinis compares the settings, not the stories.", [
        ("A · The desk", "24-hour news studio: desk, video wall, lower-third, ticker, clocks. For headlines.", "Duarte (anchor)", "presenters library 0.1.0",
         frame(label_ai() + clock() + presenter(110, 52, 1.0) + f'<rect x="40" y="100" width="150" height="16" fill="{NAVY2}"/>' + screenshot(200, 26, 104, 70, "promptugal.news", H1) + lower_third("PrompTugal.news · the latest", "the desk") + ticker("real headlines only"))),
        ("B · The data wall", "WebGL map and charts that grow from the floor. For weather and data stories.", "Tejo (hologram)", "presenters library 0.1.0",
         frame(label_ai() + presenter(56, 56, 1.0, "holo") + portugal(120, 30, 1.0) + bars(180, 60, [("Faro", 20.6, AMBER), ("London", 10.3, TEAL)], 24, 50))),
        ("C · The teletext room", "Retro and dense; every line shows its fact id. For the overnight brief and quick lists.", "Ceefax (teletext mosaic)", "bulletins.promptugal.news pages 100 to 800",
         frame(teletext([("100 PORTUGAL   No warning above green", TEAL), ("200 ALGARVE    Faro 20.6C, rain 2%", INK), ("500 WEATHER    25 areas green", INK), ("700 LONDON     10.3C (read 28 Nov)", INK), ("    THE LONDON CHECK:  NO", AMBER)], 100) + presenter(268, 120, 1.0, "teletext"))),
    ]),
    ("4 · The overnight brief for Dinis (experiment)", "Setting C. 60 s. What his agents did overnight, from public repositories and pages only; what needs him first.", [
        ("0:00 to 0:10", "What needs you: the approvals waiting, each with a link.", "Waiting for you: n items", "public now.md and decisions files",
         frame(teletext([("801 OVERNIGHT  22:00 to 07:00 UTC", AMBER), ("  NEEDS YOU      n approvals", CORAL), ("  SHIPPED        n versions", TEAL), ("  CELLS RUNNING  n", INK), ("  SPEND          from published costs", INK)], 801))),
        ("0:10 to 0:40", "Per cell: one line, one picture (its latest frame or screenshot), one link.", "Cell by cell", "changes.json, versions.json of each site",
         frame(label_ai() + "".join(f'<rect x="{14+i*100}" y="30" width="92" height="64" rx="3" fill="{NAVY2}" stroke="{TEAL}"/><text x="{60+i*100}" y="110" font-size="8" fill="{INK}" text-anchor="middle">cell {i+1}</text><text x="{60+i*100}" y="122" font-size="7" fill="{DIM}" text-anchor="middle">one line, one link</text>' for i in range(3)) + ticker("counts filled from public files at build time"))),
        ("0:40 to 0:60", "The timeline of the night: commits as ticks on a clock face, by account.", "The night in commits", "public git history",
         frame(label_ai() + f'<circle cx="160" cy="92" r="60" fill="none" stroke="{DIM}"/>' + "".join(f'<line x1="160" y1="92" x2="{160+55*__import__("math").sin(a/9)}" y2="{92-55*__import__("math").cos(a/9)}" stroke="{AMBER if a%3 else TEAL}" stroke-width="1.5"/>' for a in range(0, 30, 2)) + f'<text x="160" y="170" font-size="8" fill="{DIM}" text-anchor="middle">ticks are placeholders until read from git</text>')),
    ]),
    ("5 · How every piece is made", "The pipeline that makes the daily run possible: no hand edits between today's files and today's film.", [
        ("The pipeline", "Facts by code, script from those facts only, check by code, scenes by the player, voice by AI, frames, critics, Dinis, his recording through SG/Send.", "", "bulletins pipeline; studio process.md",
         frame("".join(f'<rect x="{6+i*39}" y="70" width="34" height="40" rx="4" fill="{AMBER if i in (2,7) else NAVY2}" stroke="{TEAL}"/><text x="{23+i*39}" y="93" font-size="6.5" fill="{NAVY if i in (2,7) else INK}" text-anchor="middle">{t}</text>' for i, t in enumerate(["facts", "script", "check", "scenes", "voice", "frames", "critics", "Dinis"]))
               + f'<text x="160" y="50" font-size="11" font-weight="700" fill="{INK}" text-anchor="middle">From today’s files to today’s film</text><text x="160" y="136" font-size="8" fill="{DIM}" text-anchor="middle">amber: the gates (every number checked; Dinis approves)</text>')),
    ]),
]


def page():
    blocks = []
    for title, intro, panels in STORIES:
        cards = []
        for (time, picture, words, src, svg) in panels:
            svg = svg.replace('<svg ', f'<svg aria-label="Storyboard frame, {E(time)}: {E(picture)}" ', 1)
            cards.append(f'<figure class="p">{svg}<figcaption><strong>{E(time)}</strong> {E(picture)}'
                         + (f'<br><span class="w">On screen: {E(words)}</span>' if words else "")
                         + (f'<br><span class="s">Source: {E(src)}</span>' if src else "") + "</figcaption></figure>")
        blocks.append(f'<section><h2>{E(title)}</h2><p>{E(intro)}</p><div class="g">{"".join(cards)}</div></section>')
    desc = "Storyboards v0.2 for the PrompTugal.news newsreel and weather report: infographics drawn from real public data, before any scene is built."
    url = "https://studio.agents.sovereignweb.site/productions/newsreel/storyboards/"
    card = "https://studio.agents.sovereignweb.site/assets/share/card-1200x630.jpg"
    head = f"""<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Newsreel storyboards</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Studio">
<meta property="og:locale" content="en_GB">
<meta property="og:url" content="{url}">
<meta property="og:title" content="Newsreel storyboards">
<meta property="og:description" content="{desc}">
<meta property="og:image" content="{card}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Studio: the Studio agents' own site.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Newsreel storyboards">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{card}">
<link rel="canonical" href="{url}">
<link rel="stylesheet" href="/productions/assets/productions.css">
<style>
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}}
.p{{margin:0}} .p svg{{width:100%;height:auto;display:block;border-radius:6px;font-family:system-ui,sans-serif}}
.p figcaption{{font-size:.9rem;margin-top:6px}} .w{{color:inherit}} .s{{opacity:.8;font-size:.82rem;word-break:break-word}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<main id="main">
<p class="meta"><a href="/productions/">Productions</a> / Newsreel / Storyboards</p>
<h1>Newsreel storyboards, v0.2</h1>
<p class="lede">{desc}</p>
<p><span class="status s-review">For review</span> Made by c.newsreel on 29 November 2026 for Dinis Cruz and the cell. Not approved; nothing published to any channel. The figures are placeholders drawn with shapes; the presenters will come from the PrompTugal.news presenters library (synthetic, labelled, no real person). Every figure is in <a href="../sources.md">sources.md</a>, with where and when it was read. The brief: <a href="../brief.md">brief.md</a>. v0.2: the journalist's notes applied (dates on every story, the open says "the latest", the disclosure on the end card, the stale London check skipped).</p>
"""
    return head + "\n".join(blocks) + "\n</main>\n</body>\n</html>\n"


pathlib.Path(__file__).with_name("index.html").write_text(page(), encoding="utf-8")
print("written index.html")
