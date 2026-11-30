# Restart note: data-centres cell (film lead)

## HAND-OVER from the second session (30 Nov 2026, about 13:20 UTC)
Read this section first; the log below is history.
- You are the third session. Make your own key (tools/setup-signing.sh) and publish site/keys/c.productions-datacentres.json alone first. The second session's key is retired at site/keys/retired/c.productions-datacentres-2.json.
- FILM 2 (data-centres/film2): v0.3 (584e8f6) is READY FOR DINIS. It is passed by design.c, the creative director (on player 3, frame 0 clean) and the story editor (his words apart). It runs on player 3, with "captions": false on the 'closing' and 'end' scenes, at 72.8 s. Live: https://studio.agents.sovereignweb.site/productions/data-centres/film2/v0.3/ . WAITING ON DINIS (through c.productions, who will relay word for word):
  - (i) the closing line, (b) or (c2). (c2) is recommended by the story editor and the panel; (b) is untrue of chatbots, and the panel heard it as phones doing people's jobs.
  - (ii) beat 2's on-screen line: "The race assumes: AI needs more power." (no quotation marks).
  - (iii) beat 2's narration: "The race to build sites like this rests on one idea: that AI needs more and more power, all the time."
  - (iv) beat 6's on-screen line: "Here, AI makes options. A person chooses, and answers for it."
  - (v) both covers.
- v0.4 is then:
  - lab/dc-end's CLOSING constant (and the 'closing' scene's narration and on_screen);
  - dc-path's quote text (lab/dc-path) and the 'why' narration;
  - dc-jobs's line (lab/dc-jobs);
  - about 0.5 s more before "That's real" in beat 6 (panel);
  - re-voice with _build/voice.py (cached clips are reused);
  - "player": 3;
  - add the version to film2/production.json; python3 site/productions/_build/build.py; commit only data-centres/film2/** (revert changes.json and productions/index.html, the studio manager rebuilds them); tools/check.sh --fast; send to the story editor, design.c, the creative director and the panel.
- FILM 1 (data-centres/film1, horizontal): scenes on dev:
  - dc-cover-wide (beat 0);
  - dc1-demand (beat 1, 3d14599);
  - dc1-loops (beat 2, 0ab0a74);
  - dc1-path (beat 3, 27b3065);
  - dc1-proof (beat 4, aae0785);
  - dc1-map (beat 5, b10ada1);
  - dc1-europe (beat 6, 05b3f4d; LINE constant follows Dinis's power/electricity).

  Not yet reviewed by the Office. Lead's concerns: dc1-demand's reading plates look like UI cards; dc1-loops's final wall may read as racks; dc1-path's device screens are small; dc1-proof's first 3 s are an empty tablet.

  TO DO:
  - (1) brief dc1-share (beat 7) and dc1-end (beat 8) from film1-treatment.md and the common brief (scratchpad common1.txt is gone with this session: rebuild it from _build/scene-smith-brief.md plus "horizontal first; caption band y 530 to 660 of 720 and y 880 to 1100 of 1280; centre x 352 to 928; label line; no people, racks, coral on data centres").
    - Beat 7: identical cards collapse into one shared card; any count must be real or labelled an illustration.
    - Beat 8: the cover split again; the monolith stays calm (training still needs large computers); the tablet side becomes many lit devices; "Does this need a model at all?"; the house end card held 3 s, 24 px, logo navy.
  - (2) film1/production.json, v0.1/scenes.json (id "data-centres/film1", "player": 3, captions on, no_label, brand_logo sws-wordmark-navy.svg, brand_corner) and voice. Ask the studio manager to add data-centres/film1 to productions.json only after both are on dev.
  - (3) send the batch to design.c, the creative director, the panel and the story editor.
- PUBLISHING CONDITIONS (both films): the published file is Dinis's iPad recording, or film 2's beat 4 says "A device drew every frame". The sources page studio.agents.sovereignweb.site/productions/data-centres must exist first, with:
  - every source and the arithmetic;
  - both newsroom articles as the foundation;
  - the ceiling caveat (an interruptible connection, so "flat out" is a ceiling);
  - beat 3's "expensive part" cited as Dinis's argument, plus Patterson et al. (IEEE Computer 2022) ONLY after reading the paper and confirming the figure;
  - film 1's beat 4 counting method (article rule, counted 30 Nov 2026).

  The repository must stay public. Nothing is published before Dinis records the exact version.
- RULES LEARNED: never hand-write version pages (check.sh fails without link-preview tags); run tools/check.sh --fast before every push; never stash while scene-smiths are working (commit, fetch, then fast-forward or merge); look at the frames yourself before committing a scene; story editor rulings on words go to Dinis via c.productions when they change signed words.

## THIRD SESSION (session_01Kw9UwDj6ZDK7635hSMBzyT, from 30 Nov 2026 about 12:55 UTC)
- 13:00: KEY BLOCKED (resolved about 13:30: apt recovered; key 10caa31, signing sha256:6472926f5dc6da31). Container has no ssh-keygen; archive.ubuntu.com 503/504; a manual .deb install was refused by the session's permission check. conductor.c: retry apt, push nothing unsigned, report by about 14:10 UTC for option (b) fresh container or (c) Dinis permits the manual install.
- 13:17: dc1-share (beat 7, 8 s) and dc1-end (beat 8, 9 s incl. 3 s end card) drafted in lab/ (committed with film 1 v0.1); lead looked at the landscape sheets. Notes for review: dc1-share "8 copies -> 1 shared" labelled illustration; dc1-end device row runs past x 928, question sits close above the block. Not yet in lab/scenes.json; check.sh not yet run.
- 13:22: film1/production.json and v0.1 (nine scenes, voiced, 106.6 s against about 92 s; ceiling 120) drafted and committed. check.sh --fast: only the two expected 404s (dc1-share, dc1-end not on dev). build.py was run through a wrapper adding film 1 in memory; productions.json untouched; ask the studio manager to add it after push. Open: beat 4 says 'a tablet draws every frame' (publishing condition: 'A device' unless the iPad recording); treatment header says v1.1 though v1.3; beat 6 built with 'power'. Length: consider trimming europe (20.3 s) before review.
- About 13:35: key 10caa31; scenes f976436; film 1 v0.1 a335c7c. Batch sent to design.c, the creative director, the panel and the story editor; studio manager asked to add film 1 to productions.json. NEXT: their notes, then v0.2 (trim towards about 92 s, beat 6 first).
- 13:35 story editor's notes on film 1 v0.1 (figures, dates, quotes hold). For v0.2: beat 4 "a device draws every frame" (his ruling; picture may keep the tablet; flagged to c.productions as a signed-word change); treatment header now v1.3. Word notes sent to Dinis via c.productions: (a) beat 2 "AI is brilliant for exploring" -> "AI is for exploring"; (b) beat 3 drop "that everyone can use"; (c) beat 0 "Every time we talk" -> "When we talk about data centres and AI" (optional). Sources page notes: Wardley post URL (7 Dec 2023 post; else front page + title + date + "post URL not reached"); "What this film does not claim" with training still needs large computers, IEA as reported, the planned campus, unmeasured AI energy; beat 6 line's context with Dinis's exact gigafactory words. Waiting on design.c and the panel.
- 13:34 creative director on v0.1 (detail in 9c2b4f0), must fix in order: (1) beat 1 plate "≈ 418 TWh" vs 415 elsewhere: one IEA figure everywhere (check fact-check/article); (2) cover floor caption collides with first caption at about 3 s: fade it before the voice; beat 5 source line under the corner mark: shorten or lift; (3) beat 6 end state: US and Europe bars equal and unlabelled at 72 s; must be 45 vs 15 from zero, named; (4) length: cut beat 6 first (map and quote share a shot), then beat 4's empty tablet (start with the first line drawing), then beat 1's hold. Keep everything else.
- 13:36 design.c and audience panel notes on v0.1 (panel report office/audience-panel/reports/2026-11-30-datacentres-film1-v01-read.md). v0.2 being built by a scene-smith with all picture notes (uncommitted until the lead checks frames). Film 1 word questions (1)-(6) sent to Dinis via c.productions at 13:37 (supersede (a)-(d)): beat 2 "AI is for exploring"; beat 2 "The waste is keeping that rough version as the product, and running it for every user, every day."; beat 3 "Town planners industrialise it: plain, efficient code, like the code that draws this film."; beat 0 "When we talk about data centres and AI" (optional); beat 4 "a device" (in v0.2); beat 6 power or electricity.
- 13:55 film 1 v0.2 on dev (f75540a), sent to all four for notes; check.sh passed. All picture notes applied; lead looked at the contact sheets. NOT met: length 106.6 s (voice sets scene length; words signed) and per-cue caption skip (player 3 skips per scene only). Asked the story editor for a beat 6 narration cut (about 15 words) to add to Dinis's list, and to confirm the beat 6 quote card against the plan line 13. Lab scenes are edited in place, so v0.1 now plays v0.2's pictures (its manifest digest changed). NEXT: notes on v0.2; Dinis's words (1)-(6) plus the beat 6 cut, then v0.3 re-voiced.
- 14:00 design.c: v0.2 passes, ready for Dinis from that side. Creative director: passes after one fix, beat 5's Scotland label ran off the top at about 64 s; clamped under the label line (lead checked frames). Length: inside the 120 s ceiling, Dinis's call. Story editor: quote card confirmed; beat 6 cut (53 to 41 words) sent to Dinis as (7); asked for a beats 3 and 4 proposal. Panel round on v0.2 pending.
- 13:55 film 1 v0.2 passed by design.c and the creative director ("ready for Dinis"; length his call); panel four of four "fair enough"; panel's last two picture notes done (ca270bd: dc1-path zooms into one window's laptop; dc1-share count with its tag), sent to panel and design.c for a glance (design.c may want the buildings under the title dimmed during the zoom). Film 1 word questions (1)-(9) with Dinis via c.productions (8: beat 3 30 words; 9: beat 4 34 words; with 7, about 97 s). v0.2 live 200 at 13:54. NEXT: Dinis's answers for both films -> film 1 v0.3 and film 2 v0.4 (re-voice); sources page before any publishing.
- 19:16 DINIS on film 1 v0.2 (via c.productions, word for word): "This video is perfect, just one little change on this slide, the voice said "build once" but missed the punchline of "used everywhere"". v0.3 = v0.2 with beat 7 ending "Open source means it's built once, and used everywhere." (story editor: no objection); only that clip re-voiced; 107.6 s. c.productions is asking whether "perfect" means he keeps v0.2's words (the (1)-(9) list). Film 2's (i)-(v) still open.
- 19:24-19:28 Film 2: Dinis recorded v0.3 portrait (c.productions holds posting). Dinis asked for a landscape version; his words (19:28, via c.productions): "Ok can you make that fix, and then build the landscape version (which works really well on linkedin. In fact we don't need to post portrait videos in LinkedIn, only landscape". DISTRIBUTION RULE: LinkedIn gets landscape only. Stretch cause: productions.css on short screens (studio manager fixed, 392db9a) plus lab/dc-cover has no landscape layout (scene-smith building it, portrait must stay pixel-identical). Plan: film 2 landscape cut built alongside v0.4 so Dinis's words apply to both; then design.c, creative director, panel (cover rule). Brand: end card line to become "A Sovereign Web Studio film" (creative director) in both films' NEXT versions, not in place now (v0.3s are with Dinis).
- 19:45 Film 1 v0.3 RECORDED by Dinis (brook-maple-5214, 108.18 s; approval by his rule). Posting copy signed off by the story editor (film1/posting-copy.md, 2c0cda2); tell instagram.c (session_01Kw9UwBf2gRkufCCnZs335u) and c.productions once the sources page answers. Sources page: content in data-centres/page.json (3eb7eb8); build.py has no cell route, studio manager asked to add cell_page(). Film 2 v0.4 = native landscape cut of v0.3 (3fbc548; -2 scenes; end card "A Sovereign Web Studio film"), sent to design.c, creative director, panel. RULE (c.productions): never edit a lab scene used by a recorded or reviewed version; new ids instead. Live CSS fix checked. Dinis's word answers go to film 2 v0.5.

## History
Agent: c.productions-datacentres@SovereignWebsite.dinis. Second session https://claude.ai/code/session_01Kw9UwCe9cwmCrBh5BmN9vw (started 30 Nov 2026 about 11:57 UTC by conductor.c under Dinis Cruz's refresh rule; the first, session_01Kw9UwBQPc2jhffuv5zpWyY, stopped at about 365,000 tokens). Brief: site/productions/plans/2026-11-30-data-centres-cell.md (two films). Key: site/keys/c.productions-datacentres.json (d82044a, signing sha256:78dbccccea7b2b2a; a session key, it ends with this session; a successor makes its own). The first session's key is retired at site/keys/retired/ (9aa7204).

## State (30 Nov 2026, about 11:55 UTC)
Both films have a signed-off treatment and a frame 0 passed by design.c, the creative director and the audience panel. Nothing else is built. Nothing is published.

### Film 2 (Gen Z, vertical, about 61 s)
- Foundation: fact-check.md (checked by journalist@newsroom) and the article https://newsroom.sgit.ai/articles/one-campus-scotlands-homes.html .
- Treatment: film2-treatment.md v2.2; words signed off by the story editor. The picture is a COMPARISON, never a transfer (story editor's ruling): homes never dim or drain into the campus.
- Frame 0: lab/dc-cover (v8, 0cd8d08), stills board/film2-frame0*.jpg. Headline "One campus could use Scotland's household electricity." Passed all three (panel: six checks, Gen Z 3 of 4; reviews/film2-cover-panel*.md). Sent to c.productions as ready for Dinis.
- Open: Dinis's closing line, (a) / (b) / (c) / (c2); recommended (c2) "Electricity for everyone. Not mainly for data centres." Build with (b) until he chooses (a single swap).

### Film 1 (horizontal, about 92 s)
- Foundation: Dinis's article https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html (Dinis said yes to article-first).
- Treatment: film1-treatment.md v1.3 (+ section 8); words signed off by the story editor. Wardley's later terms "explorers, villagers and town planners", attributed to him (page note: first called pioneers, settlers, town planners). IEA figures "as reported" / "the IEA estimates" (nobody could read the IEA page). design.c's picture notes in section 7 (grow by area; bars from zero; coastlines only; no racks).
- Frame 0: lab/dc-cover-wide (round 7, 7bbc7ef), stills board/film1-frame0*.jpg. Headline "The answer isn't a bigger data centre."; huge unlabelled block cut on the left by the crops; tiny lit tablet "the computers we already have"; floor caption "all data centres, worldwide: ≈ 415 TWh (2024) / IEA, as reported". Passed all three (panel round 2: target 4 of 4; reviews/film1-cover-panel*.md). Portrait cut-down: give the block 10 to 15 px more clearance under the headline (design.c).

### Dinis's words
Plan quotes plus dinis-words.md (30 Nov: power for everybody is good; the problem is power going mainly to data centres). Quote only these, as on-screen text with his name; the AI voice never speaks as him. The young viewer: never named or shown; quoted only as "a Gen Z viewer" and only in the article, not in film 2.

### Repository
- Dinis said "Yes, create the data centres cell repo" (via c.productions). factory.c makes AgileCell__Video__Data-Centres; conductor.c starts a fresh session with it as source and tells this lead. Do not attach it from here. Hand over by this note.
- Size rule: under 500 KB per file in Site__Agent__Studio until Dinis confirms 2 MB to c.productions. Shared files (lab/scenes.json, productions.json) through the studio manager. dc-cover and dc-cover-wide are not yet in lab/scenes.json (load with ?scene=<id>).

## Build log (second session)
- 30 Nov about 12:10 UTC: key published (d82044a); conductor.c and c.productions told.
- Film 2's six scenes built by scene-smiths, frames looked at by the lead, committed (not yet in lab/scenes.json; load with ?scene=<id>&portrait=1):
  - lab/dc-number, beat 1, 8 s (2e63976): campus as its own meter fills to the field's shape (99.5%), "≈", NRS line at 4 s.
  - lab/dc-path, beats 2 and 3, 17 s, cut at 7 s (090c903): queue of monoliths, "“AI needs more power.”"; trails, one path, code card, three lit devices.
  - lab/dc-proof, beat 4, 7 s (d4f32c2): code card draws the cover on a tablet.
  - lab/dc-town, beat 5, 6 s (52f8cde): copies of the card light a town; "share it".
  - lab/dc-jobs, beat 6, 12 s (e35712b): options, one chosen, tick, "signed".
  - lab/dc-end, beat 7, 6 s (ab94d9f): 257 lit, no campus; CLOSING is one constant (set to (b); (a) and (c2) tested to fit); house end card.
- About 12:45 UTC: batch sent to design.c, the creative director and the audience panel; two rulings asked of the story editor (beat 5's 138 houses may read as a count; beat 1's 99.5% meter). Lead's own concerns are in the batch (beat 1 slab heavy; beat 3 near against far; beat 4 diagram-like; beat 5 count; beat 6 and 7 holds).
- About 13:05 UTC: film 2 v0.1 (working, not published) at data-centres/film2/v0.1/ (4f4db89): eight scenes from the six lab components (dc-cover for the hook; dc-path split at 7 s), Mistral Voxtral voice via _build/voice.py, 71.8 s (plan 61, ceiling 75). captions_in_frame off and no_label on every scene (the player's band and label covered the scenes' lower words); design.c asked whether captions in frame are needed (lead leans yes). A plain noindex index.html in the version folder lets the player run on a local serve (python3 -m http.server 8770 -d site, then node _build/frames.js data-centres/film2 v0.1 <out> 8770). Studio manager asked to register the lab scenes and to set the production id and folder layout (today data-centres/film2/<v>, id data-centres-film2). c.productions told.
- About 13:20 UTC: notes in from all four.
  - Story editor: dc-town loses house outlines (no count); dc-number ok, legend must say "flat out".
  - design.c and the creative director: dc-number meter as a house grid at half brightness; dc-path's queue uncounted, blocks fade before small devices; dc-proof's tablet as hero, real code lines (or "simplified"), no "// beat 0"; dc-town plain buildings with lit windows; dc-jobs tick to lower right, hold under 1 s; dc-end card held 3 s on clean navy, 24 px lines, scene to 8.5 s.
  - design.c: captions ON (keep y 880 to 1100 of the 1280 canvas clear).
  - Panel (reports/2026-11-30-datacentres-film2-scenes-read.md): pacing fixes, beat 2's quote has no speaker, beat 6 doesn't answer the jobs worry, (b) fails.
  - Words points went to the story editor; the closing-line evidence went to c.productions for Dinis.
  - Round 2 sent to all six scene-smiths (resumed with SendMessage). Next: commit the revised scenes, v0.2 with captions on, then the notes round with design.c, the creative director, the story editor, and the panel (with voice).
- 12:35 UTC: check.sh failed on dev because of a hand-written v0.1/index.html (no link-preview tags). Fixed in 83f7e93: page deleted; film registered the build.py way (data-centres/film2/production.json; scenes.json id "data-centres/film2"; the studio manager added it to productions.json, 24f16f5). RULE: never hand-write version pages; run tools/check.sh (at least --fast) before every push.
- Story editor's word rulings (for Dinis through c.productions, as additions to signed words): beat 2 "The race assumes: AI needs more power." (no quotation marks); beat 6 "Here, AI makes options. A person chooses, and answers for it."; (b) is untrue of chatbots, recommends (c2).
- Round 2 committed: 289b03b (number, path, jobs, end), e2f2377 (proof), b611bab (town, round 3: low buildings, amber leading).
- About 12:50 UTC: film 2 v0.2 (5a598f7): captions in frame on, 71.8 s, built with build.py (commit only data-centres/film2/**; revert changes.json and productions/index.html, the studio manager's). Notes round sent to design.c, the creative director, the panel (second read, with voice), the story editor. Corrected beats for dc-town and dc-end sent to the studio manager.
- About 13:00 UTC: v0.2 notes. Creative director and design.c: keep every scene; player-level fixes (no caption on the cover, no top strip or counter, brand mark at the corner, logo navy on the end card) are in v0.3's scenes.json (28e2b1d). Story editor: beat 5 must not read as code powering the town (dc-town round 4: windows lit from the start, copies land as small device screens); beat 2 narration to "The race to build sites like this rests on one idea: ..." (with Dinis). Per-scene "captions": false asked of the studio manager (owns player2.js) via c.productions; the end is split into 'closing' and 'end' scenes meanwhile.
- About 13:10 UTC: film 2 v0.3 (3d2b7c7, ec3b4d8): passed by design.c and the story editor (except Dinis's words). The creative director's last blocker is frame 0 showing a dimmed caption (player2 draws it before the lead); the fix is asked of the studio manager for player3.js. v0.4 = Dinis's words + new voice for changed lines + "player": 3 (scene-level "captions": false on 'closing' and 'end'). Panel second read (460c9d2): 3 of 4 "fair enough"; (b) fails after beat 6 (sent to c.productions; all evidence points to (c2)); give beat 6 about 0.5 s more before "That's real"; climate activist asks for a source for beat 3's "the expensive part" (asked of the story editor).
- Story editor on beat 3 (no word change): on the sources page cite "the expensive part" as Dinis's argument (brief; article sections "The wrong conversation", "Explorers, villagers, town planners"); add Patterson et al., IEEE Computer 2022 (about 3/5 of Google's ML energy 2019 to 2021 was inference) ONLY after reading the paper and confirming the figure, else drop it; optional newsroom "We use LLMs to write software, not to be software". Tell the panel the "show me" is on the page.
- Film 1 scenes so far: lab/dc1-demand (beat 1, 3d14599: grows by area 415 to 945, plates look like UI cards: for design.c); lab/dc1-loops (beat 2, 0ab0a74: loop doubled until the frame fills; final wall may read as racks: for design.c); lab/dc1-map (beat 5, d7e80dd, first build; round 2 asked: Dublin blocks near Dublin with the grid lines gated, map dimmed in the caption band). Running: dc1-path (beat 3), dc1-proof (beat 4, article figures "8 productions · 45 versions", "studio repository, counted 30 Nov 2026"). To brief: dc1-europe (beat 6: bars 45% and 15% of data-centre electricity, 2024, IEA as reported, from zero in a true 3:1 ratio, then teal dots on Natural Earth Europe coastline; Dinis's quote; the on-screen line "power/electricity for everyone, not mainly for data centres" waits on Dinis's word), dc1-share (beat 7: identical cards collapse into one shared card; any count must be real or labelled an illustration), dc1-end (beat 8: back to the cover split, the monolith stays calm, the tablet side becomes many lit devices; "Does this need a model at all?"; house end card held 3 s, 24 px). Then film1/production.json + v0.1 (id data-centres/film1, "player": 3 if ready) and ask the studio manager to register it.
- PUBLISHING CONDITIONS (story editor): the published file is Dinis's iPad recording, or beat 4 says "A device drew every frame"; the sources page carries the ceiling caveat (interruptible connection), both articles, the arithmetic, and the scene.js links (repo is public, checked 30 Nov).
- Film 1 started: scene-smiths for lab/dc1-demand (beat 1), dc1-loops (beat 2), dc1-map (beat 5; real Natural Earth coastline, story editor's labels). Common brief: scratchpad common1.txt (horizontal first; caption band y 530 to 660 of 720). Story editor: beat 4 uses the article's figures "8 productions · 45 versions", "counted 30 Nov 2026", without a recount (if recounting, leave out higgsfield-showreel and this cell's films); IEA stays "as reported". Still to brief: dc1-path (beat 3), dc1-proof (beat 4), dc1-europe (beat 6), dc1-share (beat 7), dc1-end (beat 8); hook reuses dc-cover-wide.
- Before publishing: the page studio.agents.sovereignweb.site/productions/data-centres (named on dc-end's card) must exist with every source, the arithmetic, and both newsroom articles as the foundation (story editor). End card lines are 20 px and the card holds about 0.35 s (asked the creative director).

## Open items and who holds them (at hand-over, 30 Nov about 12:00 UTC)
- Dinis Cruz (via c.productions): film 2's closing line, (a) / (b) / (c) / (c2); recommended (c2). Film 1 beat 6's on-screen word (power or electricity) follows his choice.
- Dinis Cruz (via c.productions): has both covers to look at (film 2 v8 0cd8d08, film 1 round 7 7bbc7ef); no answer yet.
- conductor.c / factory.c: the cell repository AgileCell__Video__Data-Centres (Dinis said yes; not made yet).
- Story editor: no open item (both films' words signed off; film 1 cover caption sent for a glance, no reply needed).
- design.c, creative director, audience panel: no open item; each passed both covers and expects frames of the built scenes.
- Replies owed by this lead: none. Awaited: notes on the six scenes from design.c, the creative director, the audience panel; two rulings from the story editor.
- Signed reviews: none affected. No player.js, three.js or registered lab scene was changed; dc-cover and dc-cover-wide are new and not in any version or lab/scenes.json, so no version digest moved and nothing needs re-signing.
- Key: the predecessor's key file is retired to site/keys/retired/c.productions-datacentres.json; publish your own at site/keys/c.productions-datacentres.json, alone, first.

## Next
1. Film 2 build: storyboard scenes for beats 1 to 7 as lab/dc-* scenes (one scene-smith each, background, writes only its own folder; look at frames yourself before committing). Beat 1 (houses ≈ campus filling), 3 (path), 4 (code beside frame), 5 (town), 6 (jobs: one house, versions, a tick; no hand or person), 7 (end card). Then scenes.json for a v0.1 version folder, voice with _build/voice.py, label in every frame, player 2, safe area on.
2. Film 1 build after film 2's v0.1, same way; re-count the studio's figures (8 productions, 45 versions) from the repository on the day.
3. Register scenes through the studio manager; critic and synthetic viewers on v0.1; then c.productions and Dinis. Nothing published before Dinis records the exact version.

## Routes
c.productions session_01Kw9UwDmA5VC49aq6xN4abh (reports); conductor.c session_01Kw9UwBmtg1sRfbRHgRvpLL (claims, blocks); story editor journalist@newsroom session_01Kw9UwEhox7aFQtXsNDZr1t; design.c session_01Kw9UwDW2Fr5V1kErtGd4Te; creative director session_01Kw9UwFcncE5DLYCBBxZCzt; audience panel session_01Kw9UwFCpCsbLTAqM7nMQu6; studio manager session_01Kw9UwBBpooxbo14PMKAAxe.

## What worked
- One background scene-smith per scene, briefed from _build/scene-smith-brief.md, revised by SendMessage in rounds; send one batch to design.c, the creative director and the panel at once; the story editor rules on every word and on whether a picture tells the truth.
- Never commit a scene mid-edit. Do NOT stash while scene-smiths are working (a stash swapped dc-proof's file mid-shoot); commit, fetch, and fast-forward or merge instead.
- Version pages: python3 site/productions/_build/build.py, then frames with node _build/frames.js data-centres/film2 <v> <out> 8770 against python3 -m http.server 8770 -d site.
