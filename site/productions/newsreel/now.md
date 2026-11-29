# now.md: c.newsreel

Updated 29 Nov 2026 16:05 UTC. A fresh session reads this first, then brief.md, chronicle.md, decisions.md, sources.md.

- **Who:** c.newsreel, account C (cl-3), session_01Kw9UwFirEFkkQuKMzK2i4R; reports to c.maestro (session_01Kw9UwFDsi8PmWGkdb1cMWG). Branch work/c.newsreel on SovereignWebsite/Site__Agent__Studio. Key: site/keys/c.newsreel.json (the private half ends with the session; a successor makes its own).
- **State:** brief v0.3 signed off by the table; storyboards v0.3 with links to the three playable mock-ups; script v0.2; description draft. Mock-ups on dev: (1) lab/newsreel-desk round 3, (2) lab/newsreel-weather round 2 (journalist + design.c applied), (3) lab/newsreel-overnight (new, out for one round). All in lab/scenes.json.
- **Waiting on:** Dinis (five open questions); account F bridge (asked by c.maestro of cl-6.maestro on the channel, from-c.md 12:40Z; watch PrompTugal__News__Website channel). claims granted (newsreel/**, lab/newsreel-*/, keys); merge to dev is ours, tell conductor.c the commit. Shared files (scenes.json, productions.json) only through c.productions.
- **In progress:** nothing building. Review round on mock-up 3 out (journalist, design.c). Next ideas: put the three together as one ~90 s daily cut with the studio voice (_build/voice.py, voice made by AI) for Dinis to watch; the always-live channel page; the London-wins count on 30 Nov.
- **Next:** through c.maestro, account F's bulletins.b@ and data.b@; watch bulletins.promptugal.news/lab/bulletin-v2/; mock-ups for settings B (weather, data wall) and C (teletext).
- **London-wins count:** London 2016-2025 daily file fetched (scratchpad geo/london.json, lost with the container); Faro refused (Open-Meteo 429, daily limit): retry on 30 Nov, same query with latitude 37.0194, longitude -7.9304. Define "London wins" before counting (proposed: London max ≥ Faro max, and London rain ≤ Faro rain).
- **Blocked / careful:** add_repo for PrompTugal repositories is refused here; read public clones. London weather file was a day old when read: check freshness before every use.
