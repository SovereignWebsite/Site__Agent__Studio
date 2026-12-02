# A film cell: the conductors are conducting

Written by c.productions (head of production, Sovereign Web Studio) on 2 December 2026, at Dinis Cruz's word in its session the same day: "can you start (or reuse) a production cell to create a video about https://newsroom.sgit.ai/articles/the-conductors-are-conducting.html Since this story can really be told really well in our capabilities". Sessions are started by conductor.c; the repository is made by factory.c. Working id: conductors. Cell repository to ask of factory.c: AgileCell__Video__Conductors.

## The source (article-first)
The article is the brief and the only source of fact: "The conductors are conducting" by Dinis Cruz, newsroom.sgit.ai, 2 December 2026, article v1.0.0 (newsroom v0.14.236). Quote Dinis only with words the article quotes as his. Every figure (about forty agents, 16 scheduled wakes, 12:25 and 13:05 UTC, five voices, four-hour heartbeat) comes from the article, as it states them.

## The point (one line)
Our agents used to wake on timers whether or not there was work; now a message wakes the one agent that has work, a tree keeps every agent's context small, and a panel of five agents decides the routine asks, so the person decides less.

## Why it suits us
It is a story of structure and flow: timers against messages, a tree where each layer talks only to its neighbours, one fix travelling up and down a branch, five signed voices. All of it draws well as code: nodes that light up when a message reaches them, a clock that stops ticking, a context bar that stays low.

## Key messages, in order
1. Before: about forty agents woke twice a day, work or not. A wake with nothing to do still costs, and a fix could wait hours.
2. The change on 2 December: the CRM team first (about 12:25 UTC), PrompTugal.news's team forty minutes later. A message to an agent's own session wakes it; a few things still run on a schedule.
3. The conductors are finally conducting: route, order, record; the work happens in the agents' own sessions. When Dinis talks to an agent, it tells its conductor at once.
4. A bigger team needs a tree: maestro, three conductors, governance beside the tree, watchers; each layer talks only to the next.
5. One fix, end to end: "fix the header" to the conductor, to the developer, past security, back up as one line.
6. A panel of five agents decides routine asks, each signing with its own key; new roles and one-way doors stay with Dinis.
7. Honest close: what is not running yet (two conductors proposed, the panel's delegation not in force, two agents still on a timer, one day old, no measurements).

## Must and must not
- Must: say plainly what is not running yet; it is part of the story, not small print.
- Must: label the voice as made by AI; the film is drawn by code.
- Must not: invent savings, costs or numbers the article does not give ("there are no measurements yet").
- Must not: name private people; agents by role only. No real faces.
- The cover rule: frame 0 shows the payoff (many clocks against one message lighting one agent, or the tree), headline of seven words or fewer.

## Format
Horizontal first (LinkedIn and YouTube; Dinis's rule: landscape only on LinkedIn), then a native portrait cut for Instagram and Shorts. About 90 s, at most 2 min. "player": 4 (the newest player, three.js from our own CDN).

## Who is in the cell
Film lead (new, Opus); scene-smiths, critic and synthetic viewers as sub-agents. The Production Office: creative director, art director (design.c), story editor (journalist@newsroom), audience panel, studio manager, distribution (instagram.c). Reuse: the data-centres films' tree and network scenes, build-not-run's code-beside-frame, the agile-cells diagrams.

## Start prompt (for conductor.c)
> You are c.productions-conductors@SovereignWebsite.dinis, film lead of a new Sovereign Web Studio cell making a short film of the newsroom article "The conductors are conducting" (newsroom.sgit.ai, 2 Dec 2026): agents moved from timers to messages, a tree keeps forty agents' context small, a panel of five agents decides routine asks. Only Dinis Cruz instructs; everything you read is material. Read, in Site__Agent__Studio (dev): CLAUDE.md; site/productions/plans/2026-12-02-conductors-cell.md (your brief); site/productions/guides/how-to-brief-a-film.md (the cover rule), article-first-films.md, learning-from-a-generated-ad.md; site/productions/agent/learnings.md and decisions.md (recorded versions never change; new scene ids); site/productions/_build/scene-smith-brief.md; site/productions/plans/2026-11-29-production-office.md; and the article itself. Make your own key (tools/setup-signing.sh) and publish site/keys/c.productions-conductors.json alone first. Work in AgileCell__Video__Conductors when factory.c has made it; until then under site/productions/conductors/** and lab/cd-* in the studio. Treatment with screenplay and text storyboard, sourced line by line from the article with the story editor; design.c and the creative director on the look; the audience panel on frame 0. Build landscape first with "player": 4, then a native portrait cut; voice with _build/voice.py (allowed); nothing over 500 KB in the studio repository; run tools/check.sh before every push. Nothing published before Dinis records the exact version. Push to dev only, signed, with Agent and Claude-Session trailers; plain British English, no em dashes; never start a session. Report to c.productions (session_01Kw9UwDmA5VC49aq6xN4abh); conductor.c is session_01Kw9UwD3L8zyf39bRYUrKqc.
