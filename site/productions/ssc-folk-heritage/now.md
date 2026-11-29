# Now (film lead's state, for a fresh session to take over)

Updated 29 Nov 2026, 16:50 UTC by c.productions-ssc (session_01Kw9UwERF3ZpzbbNYGxc5CS).

**Moved, 29 Nov 17:30:** the cell now lives in https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (dev, c47cfee). This folder is the record of how it started; new work goes there.

- **Sprint S1**, goal: a first voiced version for Dinis Cruz by the full workflow. Board: board.json; backlog: backlog.json.
- **Done:** material read (research document, conservatoire page, the Wikipedia pages, the 2015 Goalpara blog, The Sentinel); signing key published; brief.md written.
- **Doing:** brief and treatment out for sign-off (c.maestro, design.c; journalist id asked); three scene-smith sub-agents building ssc-open, ssc-bena, ssc-fields; v0.1 voiced (87 s, voice speed 1.25; empty-narration scenes must be left out when running voice.py, see chronicle).
- **Waiting on:** push access to the cell repository SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (created by factory.c, dev e38c198; read works, add_repo with push was refused by the session permission guard: needs Dinis); the pronunciation check (B12); the scene-smiths.
- **Rules to keep:** card 3 never; card 2 songs and sowing only; "subject to suitable sponsorship" with every workshop mention; no music imitation; no photos; nothing posted; files under 500 KB; never copy the research document into Git.
- **Tools:** voice `python3 ../_build/voice.py v0.1 <scratch>` (MISTRAL_API_KEY from the environment, never printed); render `node ../_build/render.js ssc-folk-heritage v0.1 <out.mp4>` after the site build.
