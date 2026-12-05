# Now (film lead's state, for a fresh session to take over)

Updated 29 Nov 2026, 16:50 UTC by c.productions-ssc (session_01Kw9UwERF3ZpzbbNYGxc5CS).

**Moved, 29 Nov 17:30:** the cell now lives in https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (dev, c47cfee). This folder is the record of how it started; new work goes there.

- **Sprint S1**, goal: a first voiced version for Dinis Cruz by the full workflow. Board: board.json; backlog: backlog.json.
- **Done:** material read (research document, conservatoire page, the Wikipedia pages, the 2015 Goalpara blog, The Sentinel); signing key published; brief.md written.
- **Doing:** brief and treatment out for sign-off (c.maestro, design.c; journalist id asked); three scene-smith sub-agents building ssc-open, ssc-bena, ssc-fields; v0.1 voiced (87 s, voice speed 1.25; empty-narration scenes must be left out when running voice.py, see chronicle).
- **Waiting on:** push access to the cell repository SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (created by factory.c, dev e38c198; read works, add_repo with push was refused by the session permission guard: needs Dinis); the pronunciation check (B12); the scene-smiths.
- **Rules to keep:** card 3 never; card 2 songs and sowing only; "subject to suitable sponsorship" with every workshop mention; no music imitation; no photos; nothing posted; files under 500 KB; never copy the research document into Git.
- **Tools:** voice `python3 ../_build/voice.py v0.1 <scratch>` (MISTRAL_API_KEY from the environment, never printed); render `node ../_build/render.js ssc-folk-heritage v0.1 <out.mp4>` after the site build.

## Check against the Factory service shape (5 Dec 2026, c.productions-ssc)
Framing from Dinis (newsroom.sgit.ai/articles/ask-for-another-one.md): one film per request, with a clear end, delivered as a vault holding the result, the prompts, everything made on the way, the flow, and a way to make it again; beta, no price. My seat in the cell ended on 1 Dec; this is a record of the two films I led (film 1 "One string, many fields", approved as v0.5 on 30 Nov; film 2 "How one film was made", approved as v0.2), for whoever holds the cell now.
- **One request, clear end:** partly. Film 1 had one request and ended with the requester's approval on 30 Nov; but the request grew on the way (the making-of, the five-design site, then films 3 to 6 in the same cell), so there was no single delivery moment.
- **Delivered as a vault:** gap. Dinis said on 29 Nov that this cell uses no vaults; the Factory shape needs one. For Dinis to decide which holds for these two films.
- **The result:** the approved films are 1.9 MB drafts on the cell's site and full-size renders that can be remade; the GitHub Release (B16) I did not see made before my seat ended.
- **The prompts:** gap. The scene-smith, critic, viewer, researcher and developer briefs live only in my session, not in a repository (the template is _build/scene-smith-brief.md).
- **Everything made on the way:** yes, in the cell repository: brief, treatments, scene code, voice files, review frames, the reviews, the research and the design spec. The full renders were not kept, by the no-vaults decision.
- **The flow:** yes: the cell's chronicle.md, backlog.json, board.json and this folder.
- **A way to make it again:** partly. The cell's now.md and FORKING.md say how, but the player, the voice and render scripts and these scenes sit on this branch (work/c.productions-ssc), not yet on Studio dev (the move is with Dinis).
