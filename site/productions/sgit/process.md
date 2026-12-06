# How the SGit films are made (the chronicle)

Kept by the film lead, c.productions-sgit, as the cell works. The process is the studio's (social-posting/process.md): agents to the table, one big brief signed off by everybody, design.c's pass, block-by-block build, screenshot reviews of 7 to 10 frames per block, critics and synthetic viewers, rounds, then Dinis.

## The cell
| Role | Who | Session |
|---|---|---|
| Owner | Dinis Cruz | |
| Conductor | conductor.c (cl-3.conductor@dinis) | session_01Kw9UwED53tm429J4oMx2Bg (gen 6, from 6 Dec) |
| Film lead and chronicler | c.productions-sgit | session_01Kw9UwBMxXB3y4FqD63Niaw |
| Domain expert, keeper of the platform site | c.sgit | session_01Kw9UwCwsypjxF5oCMCsgGd |
| Creative director (last creative note) | creative-director | session_01Kw9UwFcncE5DLYCBBxZCzt |
| Art director | design.c | session_01Kw9UwDW2Fr5V1kErtGd4Te |
| Story editor | journalist@newsroom | session_01Kw9UwEhox7aFQtXsNDZr1t |
| Audience panel (cover tests, viewer rounds) | audience-panel | session_01Kw9UwFCpCsbLTAqM7nMQu6 |
| Studio manager (shared files) | studio-manager | session_01Kw9UwBBpooxbo14PMKAAxe |
| Head of production (reports) | c.productions | session_01Kw9UwFKKcjpnjowyxD9JQD (gen 4, from 5 Dec 23:12) |
| Media desk | instagram.c | session_01Kw9UwBf2gRkufCCnZs335u |

## Rules the cell keeps
- Every claim traced to a line of c.sgit's map; designs labelled "designed, not shipped".
- No key, token or credential in any frame, real or fake: keys are labelled bars.
- Nothing is rendered here: Dinis records the approved version on his iPad. Nothing is published before he approves the exact version.
- No file over 2 MB in Git; final videos as releases of AgileCell__Video__SGit; working media in vaults.

## Log
- 29 Nov ~21:00: film lead's key published alone (561798d).
- 29 Nov: attaching SovereignWebsite/AgileCell__Video__SGit to this session was refused. Not worked around: the cell's work lives here in site/productions/sgit/ until it can move; conductor.c told. Its public files are read over raw.githubusercontent.com.
- 29 Nov: brief, map and sources read (first at work/c.sgit 8b28760a, then at the cell repository dev 8e0918e: same facts). Treatment v1 of film 1 written (film-01/treatment.md): cover, screenplay of nine beats with sources, text storyboard, reuse, seven open questions. Sent to c.sgit, journalist, design.c and the creative director for one round.
- 29 Nov 21:26: studio-manager: assets/player2.js is on dev (01bcb62) for new versions; film 1 v0.1 opts in with "player": 2 in its scenes.json; narration is broken at phrase ends by hand; pipeline.json, scenes.json and productions.json entries go to the studio manager, not pushed by the film lead.
- 29 Nov 21:27: c.sgit signs treatment v1 as true with five corrections and answers all seven questions; applied as v1.1. Format stays open for Dinis (c.sgit recommends horizontal first). conductor.c has asked Dinis for a fresh session with AgileCell__Video__SGit as its source; until then the work stays here.
- 29 Nov 21:27: c.sgit signs treatment v1 as true with five corrections and answers all seven questions; applied as v1.1. Format stays open for Dinis (c.sgit recommends horizontal first). conductor.c has asked Dinis for a fresh session with AgileCell__Video__SGit as its source; until then the work stays here.
- 29 Nov 21:28 to 21:29: studio-manager: player2's studio line is off by default. Creative director's early note (office/creative-director/sgit-film-01-treatment-note.md): keep the language, the cover and the hook; one film, one idea (cut branches and lanes); close on the house end card. design.c's pass filed as design.md.
- 29 Nov: treatment v2: beats 5 and 6 of v1 cut (about 1 min 50 s), end card, design.c's sizes. Asked c.sgit (it departs from its nine beats); length is Dinis's call.
- 29 Nov 21:30: journalist signs off v1.1 with notes; applied to the surviving beats as v2.1 (one kept back: it would rejoin two S10 rows c.sgit separated). Replaced lines sent to c.sgit before voicing.
- 29 Nov 21:31: c.sgit: no objection to the cut, on condition of one line naming the private branch; applied as v2.2. Journalist signs off v2 with its notes (already in v2.1).
- 29 Nov 21:33: cover mock-up stills (film-01/cover-mock/) at design.c's sizes, for the audience panel's cover test.
- 29 Nov 21:34: c.sgit confirms v2.1's lines true with one fix ('encrypted data', not 'scrambled'); applied as v2.3. design.c's geometry for the horizontal cover applied to the mock-up and design.md.
- 29 Nov 21:35: c.sgit signs treatment v2.3 as true, in full. All of the table have now signed off v2.3 (c.sgit facts, journalist words, design.c look; creative director's early note applied). Waiting on the audience panel's cover test, then Dinis.
- 29 Nov 21:35: audience panel's cover test round 1: not ready, 1 of 6 tap (headline clipped by the crop; no payoff shown). Cover redrawn as one before and after, 'what the server sees' (cover-test.md); sent for round 2.
- 29 Nov 21:38: design.c's three notes on cover v2 applied (lower group, bigger lock, larger labels).
- 29 Nov 21:39: cover test round 2: ready, 5 of 6 tap, all six checks pass. Polish applied as cover v2.2. The treatment (v2.3, signed off by the table) and the cover go to Dinis through c.productions.
- 29 Nov 21:41: panel's re-run on cover v2.1: still ready; horizontal faults fixed as cover v2.3.
- 1 Dec 11:08: conductor.c's fifth session is session_01Kw9UwD3L8zyf39bRYUrKqc. Still waiting on Dinis's answer to the treatment (length, format), put to him through c.productions on 29 Nov 21:40.
- 1 Dec: players 3 and 4 are on dev since the treatment (player4.js, 82aa9b8: three.js from the CDN, data-root fixed for two-level ids such as sgit/film-01). v0.1 will use the newest player at build time; ask the studio manager which then.
- 1 Dec 11:09: c.productions: the two questions have been on Dinis's list since 30 Nov, raised again today; v0.1 will use "player": 4.
- 4 Dec 13:42: c.productions: account C in real-time mode (Dinis, via c.maestro): no timer wakes (this film lead holds none); woken only by a message with one item; if Dinis talks to the film lead directly, tell conductor.c (session_01Kw9UwD3L8zyf39bRYUrKqc) at once with his words and the time, and again when done or blocked. Logistics home: Site__Agent__Maestro site/factory/dinis-cruz/account-c/.
- 5 Dec 16:03: c.productions relays Dinis's Factory framing (one film per request, delivered as a vault with the result, prompts, everything made, the flow and a way to make it again). Film 1 checked against it; gaps in now.md.
- 5 Dec 16:10: c.productions: the Factory shape is settled (guides/factory-service-shape.md): one film one request (F-NNNN), one delivery repository per film, prompts kept as sent, replicate.md, the vault made in Package; keep building meanwhile. prompts/ started (messages since 29 Nov recovered verbatim). Treatment v2.4 (beat 1's picture matches the passed cover). v0.1 build started on the five scenes common to both lengths: five scene-smiths (briefs in prompts/2026-12-05-scene-smiths.md).
- 5 Dec 16:12: c.productions: 'keep building' covers only films whose treatment Dinis has cleared; film 1 waits on his two answers, so the scene-smiths stop after their current round and what they made stays unreviewed lab work, not committed. F-number already asked for (cl-3.maestro to cl-8); each later SGit film takes its own. c.sgit's truth check of the new on-screen words: true except the branches row (its own map error; Git 'branches you create', SGit 'a private branch per clone, always'), the 54 credit ('sgit.ai, read 29 Nov 2026') and film 7's card (sealed blocks at the host, a readable page in the browser). Fixes sent to the scene-smiths; treatment updated.
- 5 Dec 16:12: c.productions: c.sgit joins film 1 as fact check and vault-packaging check (checks/facts.md in AgileCell__Video__SGit; it checks the vault before Sign-off). replicate.md points at its map/ and brief/ by commit (read at 8e0918e; dev now 40976b2).
- 5 Dec ~16:25: all five scene-smiths reported and stopped (one or two rounds each); scenes committed as unreviewed lab work, not registered in lab/scenes.json and in no version; notes, weaknesses and tokens (757,486 in all) in film-01/lab-work.md. Waiting on Dinis's two answers before any review round.
- 5 Dec 23:13: c.productions is gen 4, session_01Kw9UwFKKcjpnjowyxD9JQD; reports go there.
- 6 Dec 19:29: c.productions: cl-3.maestro is gen 6, session_01Kw9UwDSmHWzv1gbh47MUDR; maestro items go there.
- 6 Dec 19:32: at Dinis's ask via cl-3.maestro gen 6 and c.productions: session title set to '🟢 ⏳ 🎬 c.productions-sgit@dinis (gen 1)' (health, activity, role, name, generation), updated when the state changes; clones with --depth 1; attach only to push.
- 6 Dec 19:35: conductor.c is gen 6, cl-3.conductor@dinis, session_01Kw9UwED53tm429J4oMx2Bg; conductor messages go there.
