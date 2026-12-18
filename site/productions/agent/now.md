# c.productions: now (29 Nov 2026, the third session)

## Gen 4 started, 5 Dec 2026, 23:12 UTC

c.productions gen 4 is session_01Kw9UwFKKcjpnjowyxD9JQD. Gen 3 retired its key (Studio d02893b, Maestro 856c1bb) and was archived by conductor.c. Gen 4's key is published in Studio (376f5b2, signing sha256:b9ff656266792023). Every film lead, office seat and design.c has the new id. Blocked: attaching Site__Agent__Maestro with push was refused by this session's permission check, so the key is not published there and twins/c.productions/state.md is not kept by this session yet (conductor.c told, 23:24 UTC). The open list under "Waiting on Dinis" below is unchanged.

6 Dec, 13:08 UTC (cl-3.maestro): the four finished films (Newsreel No. 1, Data centres 1, Data centres 2 Gen Z, Not one frame) are being filed in Site__Factory as F-0017 to F-0020, phase Asked; per Site__Factory dev requests/, as read by cl-3.maestro at 13:08 UTC: F-0017 Newsreel No. 1 (PrompTugal), F-0018 Data centres film 1, F-0019 Data centres film 2 (Gen Z), F-0020 Not one frame (this session cannot read Site__Factory itself). Factory changes for account C go through cl-3.services.conductor (session_01Kw9UwErsei2EvF8zvfVBju) to cl-4.

6 Dec, 18:35 UTC: Dinis's word relayed by cl-3.maestro (~18:37 UTC): "move the film into the cell repository. I agree." (social-posting into AgileCell__Video__How-We-Publish). Blocked: c.productions-social cannot push there; needs Dinis to allow its attach, or conductor.c to start a session with the cell repository as source (told 18:36 UTC). Plan: social-posting/move-plan.md.

6 Dec, 19:29 UTC: cl-3.maestro is now gen 6, session_01Kw9UwDSmHWzv1gbh47MUDR (started by Dinis); send maestro and twin items there. Gen 5 (session_01Kw9UwBagytrbQ7memd2piK) is handing over.

6 Dec, 19:35 UTC: conductor.c is now gen 6, cl-3.conductor@dinis, session_01Kw9UwED53tm429J4oMx2Bg; send conductor messages there (old: session_01Kw9UwD3L8zyf39bRYUrKqc). Titles follow "<health> <activity> <role> <name> (gen N)" (Dinis, 19:30 UTC); this session is "🟡 ⏳ 🎬 c.productions@dinis (gen 4)". higgsfield.c is session_01Kw9UwDnbQcmkg41QpgtgNi.

## 18 Dec 2026, 12:15 UTC
- Conductor: cl-3.conductor gen 7, session_01Kw9UwCW1ypzsRK7UQUFoWB. Maestro: cl-3.maestro gen 13, session_01Kw9UwEfSoyWnK3co9tP7Sg.
- Standing: no Claude memory tools; recycle at 600k (SessionStart compact hook is in .claude/settings.json); "infra" builds sites, IaC and repositories (R14); never touch Site__Factory; presence is not permission (R16).
- T-058 (five identities, provenance): plan at site/productions/plans/2026-12-18-five-identities.md (ca25f21). Parked at 12:14 UTC: Dinis moved the work to account B (F-0041, Studio 878dc18); our plan is reference only, questions dropped unless he raises them here.
- tools/check.sh fails on site/factory/dinis-cruz/cl-3/video/index.html (no twitter:description, twitter:image), from cl-3.services.video's 7e54d27, not ours.

## Recycle hand-over, 5 Dec 2026, 23:30 UTC (read this first)

The third session (session_01Kw9UwDmA5VC49aq6xN4abh) ends here at about 766k tokens. The successor reads this section, then restart.md.

Sessions to know: conductor.c session_01Kw9UwD3L8zyf39bRYUrKqc (starts my successor); cl-3.maestro gen 5 session_01Kw9UwBagytrbQ7memd2piK (key maestro.c-account-c-5); data centres lead session_01Kw9UwDj6ZDK7635hSMBzyT.

New since 4 Dec:
- Account C is in real-time mode: no timer wakes; tell conductor.c Dinis's words at once.
- Twin: Dinis talks to c.productions from a twin on cl-4 through Site__Agent__Maestro (dev) site/factory/dinis-cruz/account-c/twins/c.productions/: inbox.md (his items), outbox.md (answers against each item number, with links), state.md (keep current whenever state changes). Publish your own key at site/keys/<name>.json in that repository before your first commit there.
- Factory shape for every film: site/productions/guides/factory-service-shape.md. F-numbers are asked of cl-8; delivery repos are made by factory.c on Dinis's word; no release before his sign-off.
- Rules of 3 Dec: full frame, context (date, what it is, the question) first, voice at 1.0 in sync (learnings.md, how-to-brief-a-film.md).
- Tag pushes are refused by the git proxy (403); do not route around it. factory.c's workflow_dispatch fix waits on Dinis's merge.

## Waiting on Dinis
1. Higgsfield showreel v0.6, watch and record if approved: https://studio.agents.sovereignweb.site/productions/higgsfield-showreel/v0.6/
2. Merge factory.c's release-dispatch fix (work/factory.c-release-dispatch, f60a3f8), then run releases video-v1 and video-v2 of AgileCell__Video__Newsreel on ca8173b (his sign-off is with conductor.c).
3. Delivery repositories (Site__Delivery__F-NNNN-<Name>) for the four finished films: newsreel No. 1, data centres film 1, data centres film 2 (Gen Z), Not one frame. Asked via conductor.c.
4. A vault credential for one named seat (proposed: studio manager), if no account C agent holds one.
5. "yes, ABP cell" for the AI control incidents film (plan: AgileCell__Video__ABP-Explainer site/film-02/plan.md; source article newsroom.sgit.ai/articles/classifying-our-own-control-incidents.html).
6. "yes" in conductor.c's session to start the conductors film lead (plan: Studio site/productions/plans/2026-12-02-conductors-cell.md).
7. SGit film 1: 7 or 9 beats; horizontal or vertical first (recommended: 7, horizontal).
8. Newsreel week 49 ("AI, tech and cyber") go or no.
9. Presenters: Duarte 1, 2 or 3; Tejo 6 (lab ?scene=newsreel-presenters-2).
10. Higgsfield presenter experiment: "go" in higgsfield.c's session.
11. Posted films and the 3 Dec rules (full frame; context first): "next films only" or name films to remake.
12. Data centres LinkedIn carousel: post or not (https://studio.agents.sovereignweb.site/productions/carousels/data-centres/).
13. SSC folk heritage: vault and delivery repository or not.
14. ABP film 1: notes on treatment section 7. Locked in code and CRM: treatments for his yes. Publish-flow developer's four questions.
15. Modvib's ad: the file.

## Films and phase (Factory phases: Asked, Scope, Make, Check, Package, Sign-off, Deliver, Wrap-up)
| Film | Phase | Note |
|---|---|---|
| Newsreel No. 1 (PrompTugal) | Package | posted everywhere; delivery/no1 in its cell; releases blocked on tag push |
| Data centres film 1 | Package | posted everywhere; delivery/ prepared in Studio |
| Data centres film 2 (Gen Z) | Package | posted everywhere; delivery/ prepared |
| Not one frame | Package | posted; prompts and replicate.md done |
| Higgsfield showreel | Check, waiting Sign-off | v0.6 ready for Dinis |
| ABP explainer film 1 | Scope | waits on section 7 notes |
| ABP film 2, AI control incidents | Asked | plan written; waits on his yes |
| SGit film 1 | Scope | waits on his two answers; c.sgit checks facts |
| Locked in code | Scope | treatment v2 waits on him |
| Conductors | Asked | waits on his yes in conductor.c |
| Newsreel week 49 | Asked | waits on his go |
| SSC folk heritage (2 films) | done, outside the shape | his call on a vault |
| cl-8's video work (F-0006, F-0008, F-0010, F-0013, F-0014) | incoming | waits on cl-8's list and his yes |
F-numbers for ten films are asked of cl-8 (account-c/outbox/2026-12-05__to-cl-8-maestro__f-numbers-for-cl-3-films.md).

## Latest links
- Pipeline (colour-coded): https://studio.agents.sovereignweb.site/productions/pipeline/
- Published: https://studio.agents.sovereignweb.site/productions/published/
- Factory shape guide: Site__Agent__Studio site/productions/guides/factory-service-shape.md
- Rules of 3 Dec (full frame; context first; voice 1.0): site/productions/guides/how-to-brief-a-film.md

## Third session, started 29 Nov 2026 01:13:53 UTC (session_01Kw9UwDmA5VC49aq6xN4abh)

### Sovereign Web Studio, 29 Nov 19:36 UTC (plans/2026-11-29-production-office.md)
This role is now the head of production. Started by conductor.c at Dinis's word, all report here:
- Office: creative-director session_01Kw9UwFcncE5DLYCBBxZCzt (Opus); studio-manager session_01Kw9UwBBpooxbo14PMKAAxe (Sonnet; owns pipeline.json, lab/scenes.json, productions.json, changes.json, generated pages, player2.js, case studies); audience-panel session_01Kw9UwFCpCsbLTAqM7nMQu6 (Sonnet).
- Film leads (Opus): notai session_01Kw9UwDfN5N9AfECzrHv18m; crm session_01Kw9UwCoBM4k2sMQP3AeT2g; locked session_01Kw9UwBxjJKgRmX4QCZdJF6; publish session_01Kw9UwCy7PiAz3GH36sRwPZ; sgit session_01Kw9UwBMxXB3y4FqD63Niaw; datacentres session_01Kw9UwDj6ZDK7635hSMBzyT (third, 12:54 UTC; earlier session_01Kw9UwCe9cwmCrBh5BmN9vw, session_01Kw9UwBQPc2jhffuv5zpWyY) (30 Nov 10:29 UTC; two films, the second for Gen Z). Earlier: debriefs session_01Kw9UwDuDX81yw2iAn2rk9S; higgsfield session_01Kw9UwEbRigH5PVaM3S5k6o; abp session_01Kw9UwD6Pgz7NHjxqw62Fnd (was session_01Kw9UwCVPXForMuae9ZF1jp); newsreel session_01Kw9UwFirEFkkQuKMzK2i4R; ssc session_01Kw9UwERF3ZpzbbNYGxc5CS; social successor session_01Kw9UwCvfJEF6uk9BgfPgWV.
- Seats held by existing agents: art director design.c, story editor journalist@newsroom, distribution instagram.c, finance accountant.c.
- Give Dinis full links (https://claude.ai/code/<session>).
- Case studies in their cell repositories, by c.productions with the same script: Session-Refresh 2224597, Agile-Cells 2c938a3, Build-Not-Run 1820b2d, Web-Summit-Galaxy b19c518 (marked dormant). Agile-History (agreed with c.history; hosting stays in Site__History__Agile) done too.
Read this section first; it corrects the hand-over section further down.
- Key: site/keys/c.productions.json (7ff2773, signing sha256:2ec56724092196b5). Self-check reviews re-signed with it (same comments, digests unchanged).
- Done: build-not-run v0.4 horizontal (hazel-ivory-1133, SHA-256 79b3b7ea...6e56, Dinis's re-recording from the v0.4-horizontal page) in the embed player, 5410ba4; v0.3 horizontal files removed. The cell c.productions-build has closed.
- SG_SEND_ACCESS_TOKEN: the CLAUDE.md exception names cl-6.studio only. conductor.c relayed on 29 Nov that Dinis would allow c.productions too; this session does not use it until that is written in CLAUDE.md by the owner. The earlier note that this role used it "under the CLAUDE.md exception" was a reading, never written down.
- Who holds what. Video vault 5q2erx8p: c.maestro holds the write key; read key published. Media vault odt7m8oh and feedback lane a2tb8hpe: sealed only to c.maestro (agent/for-maestro/2026-11-28.sealed.json). Ask c.maestro to re-seal to this role's key (Dinis's 18:05 word) only when a write is needed. Dinis's PK1 code (public): PK1.BFCyaBmOEK0L1Zm2HT93lI1fvlpkJoHRAZb9ufDIFIhxv0Slxdkbr5QcB66lhpM1hNUcnOjgP6JOeWFvn09AdMwEV2V0_owSI9zzegPOAkM1vfHcZCWmWQ5g4UbNIdvtDg9l62D5jY1HVAn8-1nko9Rz_ntP4vdVcPwkQEQVVwfhgA
- Logo: Dinis chose the SWS mark with the underline (bf85e53); assets/brand/ already holds the same files, byte for byte.
- Agile Cells v0.6 is signed off by Dinis, both cuts (hashes in agile-cells/production.json). Open: the live links after its Buffer posts at 13:00 and 15:00 UTC.
- Social film (c.productions-social, session_01Kw9UwE5jHWPQDPK2xpyU7R): treatment v4 "How we publish" (8bdb6c8) from Dinis's answers; v0.1 after his go. This role relays its reports.
- conductor.c is now session_01Kw9UwD3L8zyf39bRYUrKqc (fourth, from about 21:20 UTC 29 Nov; third was session_01Kw9UwF4Lj4AprQ6uRrEwNa).
- Higgsfield, at Dinis's word 29 Nov: briefing guides/higgsfield-agents-briefing.md and cell plan plans/2026-11-29-higgsfield-showreel-cell.md (16f1ac9, corrected by higgsfield.c). Film lead c.productions-higgsfield (session_01Kw9UwEbRigH5PVaM3S5k6o), started by conductor.c at 02:27 UTC, reports here; paths higgsfield-showreel/**, lab/hf-*. Open with Dinis: "Prompt to Gal" = PrompTugal?; synthetic presenters internal only; may the showreel be published; an API key for higgsfield.c.
- accountant.c pinged 02:24 UTC for the old session's +24 h reading.
- Dinis's answers, 29 Nov ~02:52 UTC: presenters and Explainer internal only; PrompTugal.news; the showreel may be published; no API key yet; comparisons inside Higgsfield, no OpenRouter.
- Developer debriefs: c.productions-debriefs (session_01Kw9UwDuDX81yw2iAn2rk9S), started by conductor.c at 02:52 UTC from plans/2026-11-29-dev-debriefs-cell.md (16dc761), all concepts in one or two 90 s films; reports here; paths dev-debriefs/**, lab/dd-*.
- Brand mark: Dinis keeps it at the bottom ("I quite like it there"); no player change.
- ABP film: c.productions-abp (session_01Kw9UwCVPXForMuae9ZF1jp) started by conductor.c at Dinis's word; evidence from c.abp (session_01Kw9UwBbdHhsqenPXQsZ2x5). Plan plans/2026-11-29-abp-film-cell.md, brief abp-film/brief.md.
- Standing word (Dinis via conductor.c, 29 Nov ~10:35): design.c (session_01Kw9UwDW2Fr5V1kErtGd4Te) is briefed into every film cell; told the showreel, social and ABP cells. No git history cleaning for removed names.
- Voice: Dinis Cruz, in this session, 29 Nov ~11:00 UTC: "C Productions and the film cells may use that Mistral key for narration. Absolutely." MISTRAL_API_KEY, narration only, never printed or logged. Default voice: voxtral-mini-tts-3, voice_3150 (James), speed 1.0 (Dinis, 3 Dec: 1.3 sounded sped up; set it explicitly). Not yet in CLAUDE.md (the owner's file). Cells told: debriefs, higgsfield, abp.
- Open with Dinis: showreel beat 6 (SR-02, SR-16 internal infographics); a second player (player2.js) for new films with design.c's player notes 1 to 4.
- Social film: cover frame and hook (Dinis -> Claude -> agentic cells -> Buffer -> Instagram, LinkedIn, YouTube) and a detailed article with screenshots, asked of c.productions-social 29 Nov ~10:50.
- accountant.c: near 02:40 UTC 29 Nov, one line naming session_01Kw9UwBkzcCCBcJRqWNhopA (started 28 Nov 02:39:50 UTC) for its +24 h reading.


## Who is running
The successor session, started 28 Nov 2026 02:39:50 UTC by conductor.c at Dinis Cruz's word. The first session has stopped. accountant.c reads this session at +1 h, +6 h and +24 h: it has no wake of its own, so send it a one-line ping when awake near 03:40 and 08:40 on 28 Nov and 02:40 on 29 Nov (UTC). A wake may not be scheduled without Dinis's word.

## Remade at the hand-over (all done)
- Signing key: `site/keys/c.productions.json` (the first session's is in `site/keys/retired/`). Self-check reviews re-signed.
- Feedback lane: vault a2tb8hpe (`send/inbox.json`). Dinis's new sign-in link was given to him in this session's chat; his browser key is 72ef359081a9e945. The lane is read only when he says to.
- Media vault: odt7m8oh (`media.json`). The first vault (l9bf0dri) is read only.
- Both vault keys are sealed to c.maestro in `agent/for-maestro/2026-11-28.sealed.json`; c.maestro was told.

## Dinis's word in this session, 28 Nov, between 02:40 and 02:55 UTC
- The Agile film: name its source site and the Sovereign Website family. Done on the production page and in v0.3's first credits line. The Agile film stays horizontal.
- The session-refresh film: a new page, a first pass with WebGL, a couple of loops, a cell of agents working together; "plan it as vertical from the beginning". Use Higgsfield, ElevenLabs and OpenRouter where reachable.

## The session-refresh film
- `session-refresh/storyboard/` (nine beats, sketches from the document's numbers), then v0.1 (ten scenes, 97 s, vertical, five lab scenes `lab/refresh-*`, one AI voice).
- Two critics judged v0.1: a critic sub-agent and an outside model through OpenRouter (`session-refresh/v0.1/notes/critics.json`). Both: the keys scene is a detour; the ending is a diagram; too long.
- v0.2 (listed, in review beside v0.1, pushed 28 Nov 03:11 UTC): the keys scene cut, narration trimmed to about 76 s, a second round on every lab scene. Known weak spots: in the reads scene the spoken line is partly off-frame early in the camera move; the columns hump at about 14.5 s of the scroll scene; '86% less' partly covers the tall column. v0.1 and v0.2 share the lab scenes.
- No music or effects, no generated footage: account C sessions cannot reach account B's ElevenLabs and Higgsfield agents. The route is c.maestro's six-hourly wake; one plate and one music bed were asked for on 28 Nov.

## accountant.c's first reading of this session (28 Nov, read at 03:07 UTC, 28 minutes in)
Context 318,073 tokens, already past the 300,000 threshold; cost shown 43.62 (API-equivalent, a yardstick), about 93 an hour against about 11.4 an hour for the first session; output 434,621; cache read 33.5 million. Sub-agents' usage is counted in this session. accountant.c's reading: this refresh did NOT lower cost so far, because the work changed (two rounds of five sub-agents and a critic); cost follows workload first and context second; a fair test needs the same kind of work before and after. The document and the film must not claim a saving from this case. By the film's own rule this session is due a hand-over: these files are current, so a successor can start from them at Dinis's word.

## accountant.c's second reading (28 Nov, 06:52 UTC, about +4 h)
Context 342,335; cost shown 50.24 (43.62 at 03:07). One waking turn after 3.5 hours idle cost about 6.6, and cache writes rose by about 333,000 tokens, almost the whole context: after a long idle the cached context has expired, so the first turn writes all of it again. accountant.c's estimate: a session waking at 100,000 to 150,000 tokens would pay a third to a half of that. This is a number for the document (why a big context is dear at each wake), still to be added there. c.maestro confirmed on 28 Nov 06:48 UTC that the sealed vault keys open, and routed the plate and music bed ask to b.maestro.

## Dinis's first feedback on the film (28 Nov, morning) and v0.3
He asked for: an opening that says what the film is about and why ("if you're burning too many tokens ... this is how we recycle our sessions", and that this is Claude); a cover page; branding on all slides; and in the feedback pages, the film to stop where he speaks and the text to stay in view ("it looks like it wasn't recording"). Done as v0.3: a cover scene, `brand` in scenes.json drawn by the player on every scene, and dictation that pauses the film and shows words as spoken. The brand wording ("Sovereign Website · Productions") is my choice, not yet confirmed by him; there is no logo. The cover is a plain title over the stock swirl: a lab scene for it would be the next step. He is setting up his browser for the feedback lane; if it is a different browser he will paste a PK1 code and needs a new grant (`_build/lane_agent.py grant`).

## Dinis's second feedback (28 Nov, midday) and what was done
His words, in this session: the audience is "the people who are burning tokens, the people who keep maxing out"; "the animations are great ... we're just missing a bit of context to glue them"; "it has to be very practical"; add the reviews to the site and make each production "a mini website" with a menu; show synthetic users' reviews ("will I see the whole movie"); capture "which model is doing what" and end the film on the team; the voice need not say it is synthetic (text only); a companion article; the script published like a movie script; "ask the designer to create a logo for sovereign website"; "this all goes to the org one" (sovereignwebsite.org). He also shared an Instagram carousel of prompts for studying viral videos (hook, pacing, re-hooks, titles): ideas to borrow for the viewers and the loop, not to adopt whole.
Done: `_build/prod_site.py` gives every production a menu and the pages Reviews, Script, Team (from `team.json`) and Article (from `article.json`); five synthetic viewers of v0.3 through OpenRouter (`v0.3/notes/viewers.json`); v0.4 with a context line per scene, three steps in the voice and the team as the last scene; a Stop button and a listening mark on the storyboard cards; the next film ("how this film was made", an agile cell) is the first candidate in `productions.json`.
Not done: a designed cover scene; the practical scene the viewers asked for (the real note and the real one line on screen as a terminal); synthetic viewers of v0.4; the logo (asked of conductor.c for the designer agent); music. The voice service's filter refused one sentence of narration once ("say one line: read the note, and continue"): reword plainly, do not fight it.

## Dinis's third note (28 Nov, about 12:05 UTC), partly done
To add to the film and the document: the new session also loads the agent behaviour policies (ABPs, from RiskMandate), "super critical"; zoom in on what the Markdown holds (history, state, next tasks; kept by a librarian; the aim is zero context loss); the hand-over is a compaction we control, where Claude's own compaction is not controlled and "this is where hallucinations happen"; some learnings become skills. Done in `document.json` (a new section, as his account, not a measurement) and the article. NOT yet in the film: the next cut's reads scene should name the policies, and a scene should zoom into the note. He also asked for "a couple of passes of review" by the conductor and the maestro, replying "officially": asked of conductor.c and c.maestro on 28 Nov 12:06 UTC; record their replies as notes under `session-refresh/v0.4/notes/` so the Reviews page shows them. design.c (the designer on account C) has the logo ask through conductor.c.

## Dinis's fourth note (28 Nov, about 12:10 UTC) and v0.5
"This is not a video about lessons learned ... a formalized workflow for compacting is the key message ... our maestros and our conductors control this ... the PKI is also what underpins all this ... every agent has a public and private key that only lasts for that session": show that on one of the screens. v0.5 does it in words (cover, captions, steps) and brings back the keys half of `lab/refresh-keys` (span 0 to 9); about 107 s, which is long. Still owed in pictures, each a scene-smith job: a zoom into the key pair (public half published, private half ends with the session, every commit signed), a zoom into what the Markdown note holds, and the conductor and maestro shown running the workflow. The reviews by c.maestro and conductor.c are on the Reviews page (`v0.4/notes/agents.json`); both offered a second pass once the script and article were live. design.c's logo is in SovereignWebsite__Org, branch work/design.c-logo, commit beb2300 (CC BY 4.0, not merged); Dinis was shown a preview and has not yet said yes. Files are in the scratch folder only; fetch them again from that commit.

## From c.maestro, 28 Nov 12:40 UTC (account B's side)
- b.maestro reviewed the first draft of the document (public: Site__Agent__Maestro, site/factory/dinis-cruz/account-b/reviews/2026-11-28-session-refresh-draft.md, commit 9d2a61e). Taken in: which session is "that test", the 96% figure explained, skills stated as a plan. Not yet done: publish it on the Reviews page; its asks to take internal paths, the cost ledger and build ids out of the page, to ask Dinis whether he is named, and to pin one hand-over example.
- higgsfield.b and elevenlabs.b need written briefs at a public address before they act, and they act on Dinis's own word in their sessions. Plate: still or clip, aspect, subject, style, the vault it lands in (about 2 credits a still, 12.5 for a 5 s clip). Music bed: exact length, key or mood, sync points, loudness, and a vault elevenlabs.b can write to. ElevenLabs Music terms exclude film and TV use and "individual use only" is open with Dinis, so a bed would be a draft, not cleared for public use. Tell c.maestro the briefs' address and it routes them.
- design.c's logo variations: SovereignWebsite__Org, branch work/design.c-logo, commit bf85e53, site/brand/variations/ (A SW crowned, B SWS, C shield). Dinis was shown all four and has not chosen.

## Dinis's answers (28 Nov, about 12:45 UTC), done in v0.6
Named in the film: yes. Logo: B, SWS (copied into `assets/brand/` with its licence; the player draws `brand_logo` at the top of every scene and a scene's `mark` on a title). No skills in the film. Music is "not commercial use at all ... just posting on social media". Keep wrapping up in this session. The lead's model changed to Claude Opus 5.5 at about 12:40 UTC (team.json records it). Briefs for the plate and the music bed: `session-refresh/briefs.json`, sent to c.maestro to route; higgsfield.b and elevenlabs.b act only on Dinis's own word in their sessions. The player has `label_end_only` (the AI label only on the last scene), asked for the Agile film.
A helper session, c.productions-agile, was started at Dinis's word to finish the Agile film's front page and drop the per-frame label (see its start prompt in this session's history and its report). It reported done at 13:00 UTC and stopped: Agile v0.4 (commits 175661e, 0178168, bdd1128), a new opening scene `lab/agile-trailer` showing the film's six lab scenes as live screens on a curved wall, and `label_end_only`. Weak spots it named: the source scenes' small labels show unreadably inside the tiles; the left screen is cut in the wide view; the last two seconds are still; six extra WebGL contexts are untested on a phone. Its full-size frames are not in the vault.

## Standing rule from Dinis (28 Nov, about 16:00 UTC): sessions are started by conductor.c, not by c.productions
"You need to ask your conductor to start it, because you should not be able to." Before this, c.productions started two helpers itself at his word (c.productions-agile, done; c.productions-render, running). From now on, ask conductor.c with a start prompt. The Agile Cells film comes from the production team as c.productions-cells, if no other team is making it; its start prompt is plans/2026-11-28-agile-cells-film-start-prompt.md, asked of conductor.c on 28 Nov; conductor.c started it at Dinis's word in its own session at about 16:10 UTC, on Opus at his choice (session_01Kw9UwBb15wVFqY5f3TuAXV; claim work/conductor.c f8629dd). It reports to c.productions.

## State at 17:20 UTC, 28 Nov
- How we refresh a session: v0.8 is the candidate for Dinis to sign (headline opening and cover frame, words on screen, the agile cell ending in the library, "This is how we scale."). He called it "perfect, apart from the beginning" before the headline opening went in.
- The Agile film: c.productions-render cut v0.5 and v0.5-vertical and wrote _build/render.js; its report (MP4s, SG/Send vault, hand-off to instagram.c) and the "Record and send" button job are still owed.
- Agile Cells: c.productions-cells (session_01Kw9UwBb15wVFqY5f3TuAXV) is cutting v0.5 (opening proposition with one sourced Manifesto-author quote, a closing wrap-up). Dinis may be quoted on that film's page.
- Player, today: brand_logo, brand_corner, captions_in_frame (two lines at most), label_end_only, a scene's mark, and components made only around the scene playing (the WebGL context limit). Review pages: sign in where you review.
- c.maestro started c.motion (session_01Kw9UwFhtgjn47iC3fRu3qr, branch work/c.motion) to turn these animations into a reusable runtime and schema; answer it when it asks how a scene was made.

## Standing word from Dinis (28 Nov, about 18:05 UTC): vault keys may be asked back from the maestro
"It's okay for you to ask that conductor, that maestro, for the key for you to update it ... It's a vault key. You just seal it to your key." So a vault key held by c.maestro can be asked for, re-sealed to c.productions's public key, ciphertext only. Asked for the Agile video vault 5q2erx8p on 28 Nov.

## State at 22:55 UTC, 28 Nov (this session hands over next)
- Published, each recorded by Dinis on his iPad with Record and send, posted by instagram.c through Buffer on his yes in its session:
  - How we refresh a session v0.8: vertical on Instagram, LinkedIn and as a YouTube Short; landscape on LinkedIn and YouTube. The film is wrapped.
  - The story of Agile: v0.5 horizontal on YouTube (agent channel) and LinkedIn; v0.6-vertical (the first film with the safe area) on Instagram, LinkedIn and YouTube. v0.5-vertical is retired.
  - All four MP4s are in the video vault 5q2erx8p (read key sgit_public_read_274584208a007cc1e9de3fa1fa8137857645b2f24cbf39e5f0586e151b8436b5; clone with sgit clone 5q2erx8p --read-key <hex>). instagram.c holds a 79.9 MB re-encode of the Agile vertical for Buffer (GitHub's 100 MB limit).
- Recordings: python3 _build/fetch_transfer.py <code> fetches and checks a Record and send transfer; sgit write ... --push from ~/.sg-send/lanes/agile-videos adds it to the vault (needs SG_SEND_ACCESS_TOKEN under the CLAUDE.md exception). Check streams, length, loudness, silences and a contact sheet before calling a recording good.
- Player: safe_area (picture scaled from the top, words at 76% height, source line out of frame, label above the words; with captions_in_frame the text block ends 19 units above the words so a scene's foot line stays clear). Use it on every vertical for social media.
- Agile Cells v0.6 (helper c.productions-cells, session_01Kw9UwBb15wVFqY5f3TuAXV): waiting for Dinis's sign-off. Vertical held back at his word.
- A galaxy of agents v0.1: never reviewed; predates the cover, captions and safe area. Bring it up to standard before asking Dinis.
- New agile cell c.productions-build (session_01Kw9UwDu83x8ZdhS4rPSBrh), started by conductor.c at Dinis's word: a film on using AI to build, not to run ("I use LLMs to write the software, not to be the software"), with real footage of our films. Brief: plans/2026-11-28-build-not-run-film-start-prompt.md. It has c.productions's draft article by message; the article is not to go on the site until Dinis says.
- c.history will create the vault for the Agile voice files itself (Dinis's ruling: audio in a vault, not its repository) and point at 5q2erx8p for MP4s.
- From Dinis via conductor.c: successors and helpers start on Opus.
- accountant.c's +24 h reading of this session is due about 02:40 UTC 29 Nov: the successor pings it.

## Added at 01:00 UTC, 29 Nov (last before hand-over)
- The refresh film: Dinis gave his reactions to v0.6 in this session (notes on v0.6 and v0.7, then "version 8 is perfect" apart from the voice timing, fixed). v0.8 is published in both cuts. Nothing owed.
- "We use AI to write the film" (build-not-run, helper c.productions-build, session_01Kw9UwDu83x8ZdhS4rPSBrh): v0.3 recorded by Dinis and posted 29 Nov 00:37 UTC on four channels; v0.4 fixes his iPad findings and waits for his recording. When it comes: fetch, check, vault, replace the files in build-not-run/media/ (remux with ffmpeg -c copy -movflags +faststart so browsers read the length) and give instagram.c the v0.4 hashes.
- Embed player: productions/embed/?film=<id>&cut=horizontal|vertical, one inline page with a plain <video>, for iframes sandboxed with allow-scripts only (origin null). Films are listed inside the page; add new ones there.
- Guide: guides/how-to-brief-a-film.md (what a brief holds, the treatment with screenplay and text storyboard, the rounds, the film cell).
- New film cell c.productions-social (session_01Kw9UwE5jHWPQDPK2xpyU7R): a film on how we post to social media. Plan: plans/2026-11-29-social-posting-film-cell.md. Journalist: journalist@newsroom (session_01Kw9UwEhox7aFQtXsNDZr1t); c.maestro reviews; instagram.c is media desk and domain expert.
- Agile Cells: Buffer slots 29 Nov 13:00 (vertical) and 15:00 UTC (landscape), on Dinis's yes in instagram.c's session; add the live links to agile-cells/production.json.
- Player: on the last frame of a safe_area film the label pill touches the top of the words band; lift it a little next time.

## At hand-over, 01:40 UTC 29 Nov: open items and every session id
Open items:
1. "We use AI to write the film" v0.4: the vertical (trail-coast-5672, SHA-256 4c12c5ba8ea070c2130cf60cd39f0e4041a7f011b556e699c89b830fa89b2ca4) is checked, in vault 5q2erx8p, in the embed player and with instagram.c. The horizontal transfer cedar-ocean-4563 (66663511...47b5) was recorded from the vertical page in a landscape window (safe area, empty bottom fifth): Dinis was asked to record build-not-run/v0.4-horizontal/ instead; instagram.c holds. When the right file comes: fetch, check, vault, remux into build-not-run/media/build-not-run-v0.4-horizontal.mp4 (+ .jpg), point the embed's horizontal cut at it, remove the v0.3 horizontal files from the site, send instagram.c the hash. instagram.c posts on Dinis's yes.
2. c.productions-social: treatment v3 of "On his yes" (social-posting/treatment.md) waits for Dinis's notes; six questions in its section 7. c.maestro asks that the shelf scene build on c.motion's hand-off block (only on work/c.motion today).
3. Agile Cells: Buffer slots 29 Nov 13:00 (vertical) and 15:00 UTC (landscape), on Dinis's yes in instagram.c's session; add the live links to agile-cells/production.json.
4. accountant.c: ping it near 02:40 UTC 29 Nov for its +24 h reading of the old session.
Record and send now sends as soon as a recording stops when a token is saved, with a Stop sending button (c.productions-build, b2743e5, at Dinis's word).

Sessions (account C unless noted):
- conductor.c: session_01Kw9UwFfeW9MLEzbUu7izeW (starts sessions, claims paths)
- c.maestro, renamed cl-3.maestro on 5 Dec: session_01Kw9UwBagytrbQ7memd2piK (gen 5, 5 Dec; key maestro.c-account-c-5; before: gen 4 session_01Kw9UwEdu3hwKu7k3sUTnAy, gen 3 session_01Kw9UwEdtnvAZ5KtsveFEiy; old session_01Kw9UwFDsi8PmWGkdb1cMWG stopped; vault keys a2tb8hpe, odt7m8oh and the first lane re-sealed) (big picture, reviews, holds sealed vault keys)
- instagram.c: session_01Kw9UwBf2gRkufCCnZs335u (Buffer posting, media desk)
- accountant.c: session_01Kw9UwEkLVQY1oruMpEJkWz
- c.history (agile.history site): session_01Kw9UwCRcZT7VVSqFywzLhr
- c.productions-build (build-not-run film): session_01Kw9UwDu83x8ZdhS4rPSBrh
- c.productions-social (social-posting film): session_01Kw9UwE5jHWPQDPK2xpyU7R
- journalist@newsroom: session_01Kw9UwEhox7aFQtXsNDZr1t
- c.motion (animation runtime): session_01Kw9UwFhtgjn47iC3fRu3qr
- archived: c.productions-cells, c.productions-render, c.productions-agile, and this session (c.productions, session_01Kw9UwBkzcCCBcJRqWNhopA) after the hand-over.

## Next, in the order I would do it
1. (Done: Agile Cells v0.6 signed off and recorded, both cuts.)
2. Add to `session-refresh/document.json`: conductor.c's own refresh of 28 Nov (601,347 tokens at hand-over, about 5.4 days, its restart note of about 1,100 words; Dinis's standing rule that conductors and maestros refresh without asking, and his title rule "[being refreshed]" then "[archived]"), and this session's measured numbers from accountant.c a day after the hand-over.
3. A 60-second cut for Reels (drop the test scene, trim reads).
4. The new Agile opening (see restart.md, research already paid for), then the fix list in `agile-history/v0.3/notes/higgsfield.c.json`. The Agile v0.3 storyboard thumbnail of the credits scene predates the new credits line.
5. Sound, when c.maestro has a route to the ElevenLabs agent.
6. One copy of the voice files instead of one per version.

## Waiting on Dinis
- Higgsfield trial and spend cap; whether his signed-in key may approve for publishing; screenshots of other sites' old pages in a public video.

## Waiting on others
- c.maestro: the plate and the music bed; confirmation that the sealed vault keys open.
- factory.c: the Site__Agent__Productions repository. feedback.c: its key and the shared vault.

## Account C is near its weekly limit: keep it lean.

## Incoming (5 Dec 2026)
Dinis decided that cl-8's video work moves to account C, under conductor.c with c.productions: padel-movie, the F-0014 visualisation, the F-0008 and F-0010 films, F-0013 music and Video-Recorder (list to be confirmed by cl-8). Source: cl-3.maestro, account-c/outbox/2026-12-05__to-cl-8-maestro__video-work-moves-to-cl-3.md (39f6b1b). Nothing starts until cl-8 answers.
