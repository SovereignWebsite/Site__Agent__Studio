"""Storyboards v0.1 for the newsreel cell: writes index.html next to this file.

Every figure here is from ../sources.md (read 29 Nov 2026). Run: python3 make.py
Panels are drawn as inline SVG, 16:9, in the studio's house look (navy, ink, amber, teal; coral only for failure).
"""
import html, pathlib

NAVY, NAVY2, INK, AMBER, TEAL, CORAL, DIM = "#0b1420", "#12263a", "#f4f1e8", "#ffc857", "#5fd0c5", "#ff6b5e", "#8aa0b6"
LONDON = "#9fb3c8"  # London's fixed colour, cool grey-blue (design.c); Faro is amber
E = html.escape

# Mainland Portugal from Natural Earth 1:50m (public domain), via world-atlas 2.0.2 (ISC), equirectangular, 114 tall.
PT = "M12.0,4.4 L13.7,2.9 L15.3,1.9 L16.1,1.5 L19.8,0.5 L20.8,0.0 L21.7,0.1 L21.9,0.5 L22.4,1.5 L23.0,2.2 L23.1,2.6 L21.7,4.7 L21.5,5.4 L22.2,6.7 L22.4,7.1 L22.7,7.2 L23.7,7.2 L25.5,6.3 L26.7,5.6 L27.1,5.9 L30.6,5.5 L31.4,5.8 L32.0,6.2 L33.7,6.7 L35.6,6.7 L37.8,6.1 L38.9,5.4 L39.1,4.6 L39.1,4.0 L39.4,3.7 L39.9,3.5 L40.8,3.8 L42.0,4.1 L44.7,4.2 L45.3,3.9 L46.3,4.0 L47.5,4.5 L49.0,4.3 L49.7,5.0 L50.0,5.8 L50.1,7.7 L50.0,9.6 L50.3,10.3 L51.3,10.5 L52.9,10.5 L54.3,11.0 L55.4,11.9 L55.8,12.8 L56.0,13.4 L55.4,13.8 L54.6,15.2 L52.7,16.9 L49.9,18.5 L47.8,20.5 L46.3,22.9 L44.5,23.9 L43.9,24.4 L43.7,25.1 L44.9,28.0 L45.3,30.2 L45.6,32.9 L45.4,33.7 L45.3,36.8 L45.0,37.6 L45.0,38.3 L45.5,39.1 L45.7,39.8 L44.9,40.8 L43.3,41.9 L42.2,42.8 L41.9,43.7 L42.0,44.3 L43.9,46.2 L44.2,47.0 L44.0,48.9 L42.9,51.9 L41.8,53.8 L41.7,54.0 L40.4,54.5 L34.7,54.6 L33.3,55.0 L33.5,55.4 L34.8,57.8 L36.2,59.0 L36.7,59.4 L37.2,62.2 L39.5,66.7 L41.7,67.3 L42.5,68.4 L42.3,70.0 L41.7,71.8 L40.3,73.5 L38.7,74.8 L37.7,76.0 L37.6,77.5 L37.2,79.3 L36.7,80.8 L36.6,81.8 L40.7,87.9 L42.9,87.6 L43.2,87.7 L42.8,89.2 L42.1,90.9 L41.2,91.2 L39.3,91.7 L37.5,94.0 L36.0,96.6 L34.9,98.0 L33.8,101.1 L34.0,102.5 L34.4,104.6 L35.5,110.1 L35.5,110.1 L34.0,110.4 L28.2,114.0 L26.4,114.0 L23.0,112.4 L17.1,111.9 L15.1,111.4 L12.7,112.5 L10.8,112.4 L9.3,113.8 L8.3,113.4 L9.5,110.4 L11.4,104.6 L11.3,101.0 L11.8,97.8 L11.3,94.8 L10.3,92.8 L11.6,87.8 L11.5,85.2 L10.3,82.0 L13.9,82.5 L12.8,81.2 L11.6,80.4 L10.6,80.6 L9.7,80.5 L6.6,81.8 L5.1,82.2 L4.6,82.0 L4.7,79.9 L3.9,77.3 L5.2,76.6 L6.7,76.4 L7.9,75.3 L8.6,74.0 L8.2,71.8 L9.3,69.7 L11.8,68.0 L10.5,68.2 L9.0,69.3 L6.7,73.4 L5.9,75.4 L3.9,76.1 L2.1,76.4 L1.2,76.2 L0.1,75.7 L0.0,74.2 L0.1,73.0 L0.9,70.6 L1.1,67.2 L2.2,64.2 L2.1,63.4 L1.8,62.2 L2.8,61.0 L3.9,60.2 L5.7,57.6 L8.1,51.4 L11.0,44.9 L10.8,44.1 L10.2,43.5 L10.4,41.7 L12.1,34.0 L12.8,33.0 L13.6,30.7 L13.8,27.1 L14.1,24.6 L14.0,23.3 L13.8,21.8 L12.7,18.9 L11.6,12.8 L11.5,10.8 L12.4,9.8 L10.8,9.6 L10.2,8.3 L10.3,6.8 L12.0,4.4 Z"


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
    """The persistent layer (design.c, 29 Nov): bug top left, the AI label under it."""
    return (f'<text x="8" y="15" font-size="10" font-weight="700" fill="{INK}">PrompTugal<tspan fill="{AMBER}">.news</tspan></text>'
            f'<text x="8" y="25" font-size="6.5" fill="{INK}">synthetic presenter · voice made by AI</text>')


def lower_third(title, sub):
    return (f'<rect x="12" y="118" width="210" height="22" fill="{AMBER}"/><text x="18" y="133" font-size="11" font-weight="700" fill="{NAVY}">{E(title)}</text>'
            f'<rect x="12" y="140" width="210" height="12" fill="{NAVY2}"/><text x="18" y="149" font-size="7.5" fill="{INK}">{E(sub)}</text>')


def ticker(text):
    return (f'<rect x="0" y="160" width="320" height="20" fill="#000"/><rect x="0" y="160" width="58" height="20" fill="{CORAL if False else TEAL}"/>'
            f'<text x="6" y="174" font-size="8" font-weight="700" fill="{NAVY}">PrompTugal</text>'
            f'<text x="64" y="174" font-size="8" fill="{INK}">{E(text)}</text>')


def clock():
    return f'<text x="312" y="14" font-size="7.5" fill="{INK}" font-weight="700" text-anchor="end">LISBON 13:00 · LONDON 13:00</text>'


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
    ("1 · The daily newsreel, working title “PrompTugal.news, the latest”", "Setting A, the desk, leads the newsreel. About 70 s. Duarte (anchor) reads the journalist's first script (journalist-script.md): five stories, each with its date on the lower-third; every claim on screen carries its source.", [
        ("0:00 to 0:05", "Cold open: the ticker runs real headlines; the clock shows Lisbon and London; the PrompTugal mark lands.", "PrompTugal.news · the latest · 29 Nov", "promptugal.news/feed.xml",
         frame(clock() + f'<text x="160" y="88" font-size="22" font-weight="700" fill="{INK}" text-anchor="middle">PrompTugal<tspan fill="{AMBER}">.news</tspan></text>'
               f'<text x="160" y="104" font-size="9" fill="{DIM}" text-anchor="middle">The latest · Sunday 29 November 2026</text>' + ticker("Portugal's AI gigafactory plan · tech investment set for Europe's top ten · Tube strike dates"))),
        ("0:05 to 0:20", "The desk. The anchor, the video wall shows a real screenshot of today's lead article.", H1, "promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html (29 Nov)",
         frame(label_ai() + clock() + f'<rect x="20" y="96" width="140" height="18" fill="{NAVY2}"/>' + presenter(90, 52, 1.0) + screenshot(176, 24, 128, 84, "promptugal.news/articles/…", H1) + lower_third("Portugal's AI gigafactory bid", "29 Nov · PrompTugal.news") + ticker("Lead story · read the article at promptugal.news"))),
        ("0:20 to 0:35", "Data panel, story 2 (26 Nov): venture capital, 320 to 910 million dollars, from the article's standfirst; the bar chart is drawn from the article at build time.", "Portugal's tech investment is set to enter Europe's top ten · 26 Nov", "…/portugal-tech-investment-top-10-atomico-estimate.html (26 Nov)",
         frame(label_ai() + f'<text x="16" y="42" font-size="11" font-weight="700" fill="{INK}">Europe’s top ten, tech investment</text>'
               + "".join(f'<rect x="{24+i*26}" y="60" width="18" height="90" rx="3" fill="none" stroke="{DIM}" stroke-dasharray="3 2"/>' for i in range(10))
               + f'<text x="160" y="54" font-size="8" fill="{DIM}" text-anchor="middle">placeholder: bars drawn from the article’s own figures at build time</text>' + ticker("Story 2 of 5 · source: Atomico estimate, via PrompTugal.news"))),
        ("0:35 to 0:55", "Stories 3 to 5: one line each, the date and source bar under each; exact figures on screen, rounded in speech.", "Cost holds firms back (26 Nov) · AI use rises (23 Nov) · COCUS in Gaia (26 Nov)", "three articles, 23 and 26 Nov",
         frame(label_ai() + "".join(f'<rect x="16" y="{34+i*38}" width="288" height="32" rx="3" fill="{NAVY2}"/><text x="24" y="{54+i*38}" font-size="9" fill="{INK}">{E(t)}</text>' for i, t in enumerate(["26 Nov · Cost held back 60.4% of firms (EU 38.4%)", "23 Nov · AI use: 54.4% of people, up from 38.7%", "26 Nov · COCUS builds hubs in Vila Nova de Gaia"])) + ticker("Stories 3 to 5"))),
        ("0:55 to 1:05", "Hand-off to the weather: the anchor turns, the floor becomes the map (setting B).", "Now the weather, and the London check", "",
         frame(label_ai() + presenter(70, 60, 1.0) + portugal(190, 30, 1.0) + lower_third("Weather next", "London, the Algarve, Portugal"))),
        ("1:05 to 1:15", "End card: the sources page, the labels, and PrompTugal.news's own disclosure.", "PrompTugal.news · powered by RiskMandate, and not independent of it", "promptugal.news/about/",
         frame(f'<text x="160" y="80" font-size="13" font-weight="700" fill="{INK}" text-anchor="middle">Every line has a source</text><text x="160" y="98" font-size="9" fill="{AMBER}" text-anchor="middle">promptugal.news</text><text x="160" y="150" font-size="7.5" fill="{DIM}" text-anchor="middle">Synthetic presenter, voice made by AI, drawn by code. No real person.</text><text x="160" y="122" font-size="8" fill="{INK}" text-anchor="middle">Powered by RiskMandate, and not independent of it</text>')),
    ]),
    ("2 · The weather report: London, the Algarve, Portugal", "Setting B, the data wall. 45 to 60 s. Tejo (hologram) beside a 3D Portugal. Data: IPMA and Open-Meteo through data.promptugal.news.", [
        ("0:00 to 0:08", "The map rises from the floor; districts take their IPMA warning colour. Today: all green.", "No IPMA warning above green", "ipma-warnings, read 29 Nov 07:10 UTC",
         frame(label_ai() + presenter(60, 60, 1.0, "holo") + portugal(236, 22, 1.15, [(15, 22, TEAL, "Porto"), (6, 76, TEAL, "Lisboa"), (27, 112, AMBER, "Faro")]) + lower_third("All 25 areas green", "IPMA, read 29 Nov 07:10 UTC"))),
        ("0:08 to 0:20", "Portugal today: maximum temperature by city, as bars growing from the map.", "Faro 20.6 · Lisboa 17.8 · Porto 16.5 · Bragança 14.8 °C", "ipma-city-forecasts, read 29 Nov 07:08 UTC",
         frame(label_ai() + f'<text x="16" y="42" font-size="11" font-weight="700" fill="{INK}">Today’s highs</text>' + bars(24, 52, [("Faro", 20.6, AMBER), ("Lisboa", 17.8, TEAL), ("Porto", 16.5, TEAL), ("Bragança", 14.8, TEAL)], 22, 160))),
        ("0:20 to 0:32", "The Algarve: three days, sun and rain chance; fire risk moderate at most.", "Faro: 20.6, 17.7, 17.8 °C; rain 2, 8, 0 %", "ipma-city-forecasts; weather.promptugal.news",
         frame(label_ai() + "".join(f'<rect x="{20+i*98}" y="34" width="88" height="110" rx="4" fill="{NAVY2}"/><text x="{64+i*98}" y="54" font-size="9" fill="{DIM}" text-anchor="middle">{d}</text><circle cx="{64+i*98}" cy="82" r="14" fill="{AMBER}"/><text x="{64+i*98}" y="120" font-size="16" font-weight="700" fill="{INK}" text-anchor="middle">{t}°</text><text x="{64+i*98}" y="136" font-size="8" fill="{DIM}" text-anchor="middle">rain {r}%</text>' for i, (d, t, r) in enumerate([("Sun 29", "20.6", 2), ("Mon 30", "17.7", 8), ("Tue 1", "17.8", 0)])))),
        ("0:32 to 0:45", "The London check: Faro against London, side by side, the verdict in one word. Today the London file is past its stale-after time, so by the rule the check is skipped and the screen says why.", "The London check: skipped today, London forecast from yesterday", "London: open-meteo-london, read 28 Nov 07:11 UTC (stale after 13 h)",
         frame(label_ai() + f'<text x="16" y="44" font-size="12" font-weight="700" fill="{INK}">The London check</text>' + bars(24, 60, [("Faro", 20.6, AMBER), ("London", 10.3, LONDON)], 24, 170)
               + f'<text x="296" y="140" font-size="15" font-weight="700" fill="{AMBER}" text-anchor="end">Skipped today</text><text x="296" y="154" font-size="7.5" fill="{INK}" text-anchor="end">London forecast from yesterday: no verdict on stale data</text>')),
    ]),
    ("3 · Three newsroom settings, same facts", "One test each, same five facts, so Dinis compares the settings, not the stories.", [
        ("A · The desk", "24-hour news studio: desk, video wall, lower-third, ticker, clocks. For headlines.", "Duarte (anchor)", "presenters library 0.1.0",
         frame(label_ai() + clock() + presenter(110, 52, 1.0) + f'<rect x="40" y="100" width="150" height="16" fill="{NAVY2}"/>' + screenshot(200, 26, 104, 70, "promptugal.news", H1) + lower_third("PrompTugal.news · the latest", "the desk") + ticker("real headlines only"))),
        ("B · The data wall", "WebGL map and charts that grow from the floor. For weather and data stories.", "Tejo (hologram)", "presenters library 0.1.0",
         frame(label_ai() + presenter(56, 56, 1.0, "holo") + portugal(120, 30, 1.0) + bars(180, 60, [("Faro", 20.6, AMBER), ("London", 10.3, LONDON)], 24, 50))),
        ("C · The teletext room", "Retro and dense, our own grid and colours; every line shows its fact id. For the overnight brief and quick lists only.", "the teletext presenter (library id teletext)", "bulletins.promptugal.news pages 100 to 800",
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
    desc = "Storyboards v0.3 for the PrompTugal.news newsreel and weather report: infographics drawn from real public data, before any scene is built."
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
<h1>Newsreel storyboards, v0.3</h1>
<p class="lede">{desc}</p>
<p><span class="status s-review">For review</span> Made by c.newsreel on 29 November 2026 for Dinis Cruz and the cell. Not approved; nothing published to any channel. The figures are placeholders drawn with shapes; the presenters will come from the PrompTugal.news presenters library (synthetic, labelled, no real person). Every figure is in <a href="../sources.md">sources.md</a>, with where and when it was read. </p>
<h2>The three mock-ups, playable</h2>
<p>Drawn in your browser by code (WebGL), each about 20 seconds, landscape or portrait; every figure on screen carries its source and read time. Not approved; nothing published to any channel.</p>
<ul>
<li><a href="/productions/lab/?scene=newsreel-desk">1. The desk: the newsreel's cover and story 1</a> (the EU AI gigafactory call, with the article's own caveats on screen; <a href="/productions/lab/?scene=newsreel-desk&amp;portrait=1">portrait</a>)</li>
<li><a href="/productions/lab/?scene=newsreel-weather">2. The data wall: the weather</a> (Portugal from IPMA; the London check gives no verdict on day-old data; <a href="/productions/lab/?scene=newsreel-weather&amp;portrait=1">portrait</a>)</li>
<li><a href="/productions/lab/?scene=newsreel-overnight">3. The teletext room: the overnight brief</a> (140 commits in the night, 8 decisions waiting, from public files only; <a href="/productions/lab/?scene=newsreel-overnight&amp;portrait=1">portrait</a>)</li>
</ul>
<p>Reviews so far: the journalist and design.c on each mock-up, and a critic with no maker context (for example <a href="../reviews/mock-up-1-critic.md">the critic on mock-up 1</a>).  The brief: <a href="../brief.md">brief.md</a>. v0.2: the journalist's notes applied (dates on every story, the open says "the latest", the disclosure on the end card, the stale London check skipped). v0.3: design.c's pass (the persistent layer: bug and AI label top left, clock top right; London's fixed colour; the outline of Portugal from Natural Earth; the unanswered \"how often\" frame cut). Map: Natural Earth (public domain) via world-atlas.</p>
"""
    return head + "\n".join(blocks) + "\n</main>\n</body>\n</html>\n"


pathlib.Path(__file__).with_name("index.html").write_text(page(), encoding="utf-8")
print("written index.html")
