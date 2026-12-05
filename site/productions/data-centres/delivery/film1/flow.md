# Flow: film 1, from request to posts

All dates 2026, times UTC and approximate where restart.md gives them as "about". Sources: data-centres/restart.md (log), film1/production.json ("versions"), git history, site/productions/ledger.json. Paths are under site/productions/.

## Asked
- 30 Nov, morning: Dinis Cruz's brief, dictated in c.productions's session; written up as plans/2026-11-30-data-centres-cell.md (two films).
- 30 Nov, about 11:00: Dinis Cruz's later words (dinis-words.md). He said yes to article first (restart.md, "State").

## Scope
- 30 Nov: the article, https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html, written by journalist@newsroom from his words.
- 30 Nov: treatment, data-centres/film1-treatment.md v1.3 (v1.1 story editor's notes; v1.2 creative director's; v1.3 section 8); words signed off by the story editor.
- 30 Nov, by about 11:55: frame 0, lab/dc-cover-wide round 7 (7bbc7ef), stills board/film1-frame0*.jpg; passed by design.c, the creative director and the audience panel (panel round 2: "target 4 of 4", restart.md).

## Make and Check, version by version
| When | Version | Commit | What (production.json notes, restart.md) | Checked by |
|---|---|---|---|---|
| 30 Nov, about 13:22 to 13:35 | v0.1 | a335c7c | First build: nine scenes, horizontal, voiced, 106.6 s, player 3. | Story editor (13:35), creative director (13:34), design.c and panel (13:36) |
| 30 Nov, about 13:37 | | | Word questions (1) to (9) sent to Dinis Cruz via c.productions. | |
| 30 Nov, about 13:55 | v0.2 | f75540a | All picture notes; beat 4 "a device" (story editor's ruling). 106.6 s. | design.c pass; creative director pass after one fix; panel 4 of 4 "fair enough" (14:00) |
| 30 Nov, 19:16 | | | Dinis Cruz on v0.2: "This video is perfect, just one little change on this slide, the voice said "build once" but missed the punchline of "used everywhere"" | |
| 30 Nov | v0.3 | c7e4db3 | Beat 7 ends "Open source means it's built once, and used everywhere."; only that line re-voiced; 107.6 s. | Story editor: no objection |
| 30 Nov, 19:28 | | | Dinis Cruz: landscape for LinkedIn; "we don't need to post portrait videos in LinkedIn, only landscape". | |
| 30 Nov, 20:45 to 20:52 | v0.4 | 6902838 (folder added), 3389056, 04e22fa | Native portrait cut of recorded v0.3 for Reels and Shorts; nine -2 scenes; end card "A Sovereign Web Studio film". | design.c, creative director, panel (20:52) |

## Reviews on file for this film
- data-centres/reviews/film1-cover-panel.md, film1-cover-panel-round2.md
- office/audience-panel/reports/2026-11-30-datacentres-film1-cover.md, -cover-round2.md, -v01-read.md, -v02-read.md, -v04-read.md, and the folders datacentres-film1-v01/, -v02/, -v04/
- data-centres/film1/reviews/index.html (built reviews page)
- design.c's, the creative director's and the story editor's notes: summarised in restart.md only (the creative director's v0.1 detail is in commit 9c2b4f0, per restart.md); most review frames and contact sheets were in a session scratchpad and are gone (now.md).

## Recordings
- 30 Nov, 19:45: v0.3 landscape recorded by Dinis Cruz, brook-maple-5214, 108.18 s (approval by his rule).
- 30 Nov, 21:37: v0.4 portrait recorded by Dinis Cruz, drift-cloud-0576.

## Posting copy and sources page
- 30 Nov: landscape posting copy signed off by the story editor (film1/posting-copy.md, 2c0cda2 per restart.md); portrait copy signed off (0f92e64, 21:34).
- 30 Nov, 19:58: sources page live, https://studio.agents.sovereignweb.site/productions/data-centres/ (data-centres/page.json, first 3eb7eb8).

## Posts (ledger.json)
- 30 Nov, 21:59: YouTube, v0.3. 22:02: Instagram, v0.4. 22:08: Shorts, v0.4.
- 1 Dec, 13:03: LinkedIn, v0.3. Links in result.md.

## After
- 3 Dec: Dinis Cruz's rules (full frame; context first; voice speed 1.0), for next versions only; recorded versions stay (restart.md, HAND-OVER of 1 Dec).
- 5 Dec: the Factory shape check, data-centres/now.md; this package begun.

## Factory phases
| Phase | State | Where |
|---|---|---|
| Asked | done, 30 Nov | the brief; dinis-words.md |
| Scope | done, 30 Nov | treatment v1.3, frame 0 (no scope.md; request number not yet assigned) |
| Make | done, 30 Nov | v0.1 to v0.4 |
| Check | done, 30 Nov | reviews above; checks.md |
| Package | in progress | this folder; the vault is to do |
| Sign-off | to do | Dinis Cruz's recordings were his approval; sign-off.json (his yes, read at source) is to do |
| Deliver | posted 30 Nov and 1 Dec; hand-over to do | posts in result.md; the delivery repository is not yet made |
| Wrap-up | to do | now.md is a first look at the gaps; no wrap-up.md yet |
