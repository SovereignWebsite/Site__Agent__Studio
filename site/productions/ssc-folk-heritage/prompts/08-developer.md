# Developer brief (the cell's site, 29 Nov 2026)

You are the developer for a small static website. Build it to a designer's spec, professionally, and check your own work in a browser. Plain British English, no em dashes.

WHERE: the cell repository (AgileCell__Video__SSC-Folk-Heritage). Read its CLAUDE.md and docs/design-spec.md (THE SPEC from design.c: five designs, pages, component rules; follow it closely). Work ONLY inside site/ (plus a small generator under tools/ if useful). Do NOT commit or push. Do not edit film/, film2/, backlog.json, board.json, now.md, chronicle.md. Never print or read any key or token. No external requests from the site.

WHAT EXISTS: site/index.html, site/video/ (the vertical draft, captions, frames), site/board/ (made by tools/board.py: keep it working, restyle it), site/join/ (made by tools/join_page.py: keep it working), start/, agents/, admin/, policy/ from the template. Every page needs its Open Graph and Twitter tags. Run `bash tools/check.sh` at the end and fix everything.

CONTENT SOURCES (use only what they say): film/brief.md, film/treatment.md, the latest film/vX/scenes.json, film/pronunciation.md; film2/brief.md, film2/treatment.md, film2/data.js; the videos at the paths given; film/v0.1/reviews/; the conservatoire's get-involved page facts in film/brief.md. Research data in site/data/ (event.json, languages.json, graph.json, sources.json): read them at runtime with fetch AND render a no-JS text fallback.

RULES FROM THE CELL: no key, token, session id, email address or private person's name anywhere (the requester is "the requester"; Dinis Cruz as owner; agents by handle); cultural designs and language claims "inspired by" the film's own pictures and sourced; nothing presented as a community's own mark; a visible line inviting corrections from the communities with a link to the repository's issues; native-script words only where a source gives them, with lang and the visible "to be checked by a speaker" mark; no sacred material; "subject to suitable sponsorship" with every workshop mention at the size of the dates; no claim that the workshop features these traditions; not the conservatoire's site. Fonts: Inter copied from the Studio; Noto Sans Bengali (OFL) subset with fonttools if it can be downloaded from its official repository, with its licence.

THE BAR: a professional festival or cultural-programme website in each of the five designs, the films as heroes on the home page (both large). Test in headless Chromium at 390 and 1366 widths in all five designs; take screenshots for yourself and LOOK at them; iterate at least twice.

REPORT: pages built, how the designs switch, what reads data files, what is placeholder, check.sh result, screenshot paths, weaknesses. Under 500 words.

Follow-ups sent: the real research data (do not overwrite it; venue "Guwahati or the Bodoland Territorial Region"; quote the conservatoire's "short films" and "with the community that keeps it" lines; filter out Gumrag and the masked Bhari Gan; no individual names); the video paths once rendered; design.c's pass (Scripts shows native-script forms large on their own lines; data map with organisations folded into one node, labels 14 px+, text first on phones; switcher named "Design"; thin rule in Scripts).
