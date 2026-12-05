# The prompts that made this film

Filed by c.productions-notai@SovereignWebsite.dinis on 5 December 2026, from its own session (https://claude.ai/code/session_01Kw9UwDfN5N9AfECzrHv18m), so the Factory vault holds the prompts as well as the result. The cell's own start prompt is in plans/2026-11-29-not-an-ai-video-cell.md; the house template for scene-smiths is _build/scene-smith-brief.md. Below: every brief this film lead gave its sub-agents, in order. Distinct briefs are given in full; follow-up rounds sent to the same sub-agent are given by their directives. Paths to the scratch folder are shortened to `<scratch>`.

Every scene-smith brief shared the same rules, written out each time and shortened here to **[smith rules]**: write ONLY inside your own lab/<id>/ folder; do not edit any other file (not lab/scenes.json, not tokens.js); do not commit or push; only port 8770 (a server for site/ is running; if dead, `python3 -m http.server 8770 -d site` from the repo root); no external API, no token. Read first lab/harness.js (the contract), lab/critic.md (the rubric) and site/productions/not-an-ai-video/design.md. Colours only from '../notai-style/tokens.js' (C, FONT, MONO), never hard-coded. Contract: export `meta = { id, title, beat, seconds, sources }` and `create({ canvas, THREE, reduced }) -> { render(t, w, h), dispose() }`; render a pure function of t (no Math.random, Date or fetch in render; seed once with a fixed-seed PRNG). Compose 720x1280 first, then 1280x720. If reduced, one complete still. Test with `node site/productions/_build/shoot.js <id> <out> <times> portrait` and landscape, out under `<scratch>/<id>/`; fix every console error; LOOK at the PNGs and criticise them against critic.md points 4 to 6; at least three rounds. Report what it shows by time, what changed between rounds, weaknesses, a 0 to 2 score per rubric point with evidence, and the final frame paths.

## 1. Six synthetic viewers on the script (29 Nov, treatment v1)

> You play six synthetic viewers reading a film script before it is built. Read site/productions/not-an-ai-video/treatment.md (sections 2 and 4 only matter; it is a ~77 s vertical social film). Do not edit any file, do not commit, do not call any external service.
>
> The six viewers, all young (18 to 26), not technical, sceptical of AI. Play each honestly and in character; do not be kind: 1. Comments "AI slop" on sight. 2. Cares most about the climate. 3. Worried about creative jobs (an illustrator). 4. Wants proof, not claims. 5. Watches with the sound off (only the PICTURE and ON SCREEN lines reach them). 6. Has never heard of this studio.
>
> For each viewer, in 4 to 6 short lines: where (beat and second) they would scroll away; what they did not believe; what felt like a pitch; whether the cover (frame 0, option A and B in section 4) would make them stop, at phone size in a feed; and their verdict in their own words: one of "fair enough", "not sure", or "no". Then, as a separate critic: the three changes that would most move "not sure"/"no" towards "fair enough", each tied to a beat, with exact replacement words where you can. Plain British English, no em dashes. Under 700 words total.

## 2. Scene-smith: notai-cover (29 Nov)

> You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly. [smith rules] Also read treatment.md beats 1, 2 and 9 and lab/build-code/scene.js.
>
> meta: id 'notai-cover', seconds 12. The film's COVER and opening, "You think this was made by AI. Not one frame of it was."
> - t = 0 to 0.6 s: a complete still, the cover. Headline in bold ink, about 64 px at 720 wide, at most three lines, in y 300 to 480; "Not" on an amber marker (the only accent). Below, y 520 to 960: one small picture drawn by this scene's own code (a lantern, or a small cell of lights: ink dots in a ring round one amber one; flat, 3 px ink outlines, no glow), about 560 px wide, with a 4-line code strip down its left edge, monospace 24 px. The 4 lines must be REAL lines of your own scene.js, and one is highlighted amber: the line that draws the lit part. A faint 8 px grid. Nothing that matters above y 128 or below y 1024; everything inside y 190 to 1090 (4:5 crop) and ideally y 280 to 1000 (square crop).
> - 0.6 to 12 s: the turn. The picture visibly builds itself from code: line by line each line lights and its part is drawn (construction lines with a small cursor, then flat fills), stepped at about 12 frames a second, camera smooth. A tablet outline closes round picture and code by about 9 s; by 12 s it holds, usable as the end card's picture.
> - Words allowed: the headline and the code lines only. No people, faces, logos, brand names, "AI" badges or mascots. meta.sources: this scene's own code. Landscape: headline left, picture and code right. Shoot 0,0.6,3,6,9,12; make a 120 px wide downscale of t=0 and check "Not" and the picture read at that size.

Follow-ups to the same smith:
- Headline changed (creative director): "Not one frame is an AI image."; a query switch ?h=2 "Every pixel here is code." and ?h=3 "Not one frame was generated."; marker or accentText on a frame, never both.
- **Round 2** (creative director: tidy, not striking; nobody would take a line icon for AI): the picture becomes the real Snowbird scene (import lab/snowbird-page and run its own create()/render(t) into an offscreen canvas, its glow kept as the bait), about 80% wide; a band peeled back to paper; the code a narrow strip of three or four REAL Snowbird lines read from toString(), the highlighted line readable at phone size; the peel spreads in the turn; report rather than fake if Snowbird cannot run offscreen. Panel additions: two or three large lines (28 to 32 px); use the bottom quarter.
- **Round 3** (creative director: no hand-placed drawing under the peel; the construction shown must be the real construction): with NO change to lab/snowbird-page, pass Snowbird's create() a wrapped copy of THREE whose Scene, PerspectiveCamera and WebGLRenderer subclasses record what it makes; render the captured scene again with overrideMaterial wireframe in ink on paper (Points and Sprites hidden for that pass, everything restored); anything that cannot be captured honestly is left out, never drawn by hand; the lights and trails from the captured objects only; drop the flap; no rewind to empty; the gloss returns at the end; report plainly how the wireframe was obtained. Panel additions: the group must end above y 875 (crop about 90 px of sky, move up about 50 px); drop the cursor and the yellow points.
- **v0.3** (through the real player the label pill covered the code): the group ends by scene y 820 without moving the headline or shrinking the 28 px code (crop more sky); every later time ends by 830; on the end state (t 9.6 to 12) a slate line "sources: studio.agents.sovereignweb.site/productions/not-an-ai-video", then two lines at 24 px.

## 3. Scene-smith: notai-making (29 Nov)

> [smith rules] Read design.md section 3 "Beat 4" and treatment.md beat 4. meta: id 'notai-making', seconds 22.
>
> The data: put it in notai-making/data.js, one entry per version { production, version, seconds }, read now from every site/productions/*/v*/scenes.json (sum of each scene's seconds), leaving out higgsfield-showreel (generated media) and, for now, newsreel, so the totals match the brief: 33 versions, 3,779 s, latest versions 653 s; write the read date 2026-11-29 and a comment that the count is redone on approval day with mock-ups included. The latest version of each production counts as "kept" (agile-history v0.6-vertical; build-not-run v0.4, its horizontal counted as made, not kept). Check the sums and say so. The scene computes what it shows from data.js, never hard-coding 33/63/11.
>
> Under the voice "But a film isn't made once. Our films went through 33 versions: 63 minutes of film, to keep 11. Made by a video model, that would be about 76 kilowatt-hours. The AI that wrote our code used energy too. We haven't measured that yet.": 0 to 11 s version cards drop into a grid of 3 rows by 11, each drawing itself, with a clock at about 120 px counting cumulative minutes to 63; 11 to 15 s the cards not kept turn to dashed outlines, the kept ones stay amber, "11 min kept", the line "33 versions · 63 min made · 11 kept" at 32 px; 15 to 19 s a coral meter fills, "If a video model made these: about 76 kWh (an estimate)"; 19 to 22 s full-size words "Not counted yet: the AI that wrote the code." in a dashed box. Sources: the repository and Hugging Face's measurements.

Follow-up **v0.3** (critic and viewers): new voice naming the code, the script and the reviews; the meter and 76 kWh removed (moved to beat 5); seconds 15; the counter counts up only to "63 min made", then a separate "11 min kept"; cards show version labels only (no insider film names); the box reads "Not counted yet: the AI that wrote the code, the script and the reviews."

## 4. Scene-smith: notai-batteries (29 Nov)

> [smith rules] Read design.md section 3 "Beat 5" and treatment.md beat 5. meta: id 'notai-batteries', seconds 10; use InstancedMesh or one geometry for the batteries.
>
> Compute in the file, with comments: generated = 3,779 s x (109 Wh / 5.4 s) ≈ 76 kWh; battery 28.93 Wh (iPad Air); charges rounded to the nearest hundred ≈ 2,600 (draw exactly 2,600, a block of 52 by 50). Drawn: 3,779 s x 14.5 W / 3600 ≈ 15.2 Wh ≈ half a charge.
>
> Under "That's about 2,600 charges of an iPad's battery. Drawn by code: about half a charge.": 0 to 2 s close on one half-full amber battery, about 300 px, labelled "½", drawing itself; 2 to 8 s the camera pulls back while 2,600 batteries at TRUE scale fill in, coral outlines, until the half battery is one tiny cell, ringed in amber; 8 to 10 s hold with the labels "Same films, generated: about 2,600 iPad charges" ("~2,600" big, coral) and "Drawn by code: about half a charge", small print "iPad Air battery, 28.93 Wh · an estimate · sources on the page". Sources: Hugging Face, Apple, the studio's scenes.json. Check at phone size that the block reads as many, many batteries and the half one is findable.

Follow-ups: round 4 (labels and block in separate zones; use the portrait frame; no blank opening; "½" close to its battery). **v0.3**: a second figure computed in the file, the mid-sized model (26 Wh for 6.1 s, ≈ 557, "about 560"), the first 560 batteries marked within the 2,600, the headline "560 to 2,600"; a dashed "?" battery "+ the AI that wrote the code: not measured yet"; the tablet bound added as a source; then two clear rows below the block, small print moved to the top. v0.5 edits were made by the film lead (no running count; the "?" line shown whole).

## 5. Scene-smiths: notai-ask, notai-fix, notai-same, notai-people (29 Nov)

Each: [smith rules], plus the scene it re-makes on paper (build-two-ways, build-fix, build-code, cells-grow) and lab/notai-making as the house example; flat, no glow, things draw themselves.

- **notai-ask** (beat 3, 8 s, "And you're right to be suspicious. AI video is made in data centres, frame by frame, and that takes a lot of energy."): a drawn wall of server racks, frames leaving it one by one as flat cards, a coral meter climbing a notch per frame; the tablet from beat 2 quiet in a corner; on screen exactly "AI video burns energy." then "You're right to ask." (accent on "right"); no numbers. Source: Hugging Face.
- **notai-fix** (beat 6, 7 s, "Want to change one word? We change one line, and record it again. A generated video starts again."): "about half a charge" on screen, one word swapped letter by letter ("about" to "roughly"), one illustrative code line lighting with it, nothing else moving; beside it a coral data-centre wall regenerating every frame from zero; "Fix one word: change one line". Source: commit d0dea64. Follow-up v0.3: "an example" label; voice "is usually generated again".
- **notai-same** (beat 7, 9 s): the same second of Snowbird drawn twice in create (two separate create()/render(t) runs), slid together and overlaid; the pixels that differ COUNTED on the device, never written in ("0 pixels different" only if 0); then the film's lab files fetched in create, each hashed with crypto.subtle SHA-256 (first 12 hex shown), one fingerprint over them; a failed fetch shows no hash, never an invented one; "Every file listed. Every fact sourced." Follow-up v0.3: "counted by the device that drew it"; all ten scene files listed.
- **notai-people** (beat 8, 8 s): the cell as ink dots round an amber owner; open amber rings (people) drift in and take seats with one word each ("ideas", "voice", "review"); a last seat opens EMPTY and UNLABELLED (no "you?": the creative director's call, not an offer of work); "Next: people on the team"; no silhouettes, faces, names. Follow-ups: "voice" to "judgement" (v0.3), "review" to "taste" (v0.4, by the film lead).

## 6. Layout passes (29 Nov, after frames through the real player)

> You fix layout in five finished lab scenes so their own words are not covered by the player's captions. Write ONLY inside the five scene folders. The problem, seen in frames from the real player (player 2, safe_area scale 0.82, top 0.04, captions 0.76): the label and one or two caption lines cover the lower part of the picture; in scene coordinates anything below about y 960 is covered. Fix: everything that matters between scene y 128 and 900 in portrait, above 520 in landscape; layout numbers only; do not change what any scene says. Check each scene with shoot.js and a red guide line drawn on your check images only (never in the scene). Report the lowest y per scene and a contact sheet.

Second pass: the limit tightened to scene y 830, adding notai-fix and notai-cover's end state; the cover still (t 0 to 0.6) must stay pixel-identical, checked against a frame shot before editing.

## 7. The critic and six viewers on the built film (three rounds)

> You are a critic and then six synthetic viewers judging a [71 / 77 / 83]-second vertical social film from its frames and words. [Round 2 and 3: read the previous round's notes first, then judge the NEW version fresh.] Do not edit any file, commit, or call any external service.
>
> Material: the frames through the real player, 3 per scene at 30%, 60% and 93% (not-an-ai-video/<version>/board/frames/*.jpg, in order); the words (<version>/scenes.json: narration is the AI voice and captions; on_screen; sources); the rubric lab/critic.md; the brief's must-say and must-not (brief.md).
>
> Part 1, the critic (fresh eyes; you did not make this): score critic.md points 1 to 8, 0 to 2 each with one sentence of evidence; check every must-say and must-not and list any breach; name any claim on screen or in the voice that is not true, not sourced, or would be caught by a sceptic [or is misleading in a recording]; name the single change that would help most.
>
> Part 2, the same six viewers as in the plan (young, not technical, sceptical of AI; honest, not kind): "AI slop" commenter; climate; illustrator worried about creative jobs; wants proof; sound off (only pictures, on-screen words and burned-in captions); never heard of the studio. For each: where they would scroll away, what they did not believe, what felt like a pitch, and a verdict in their own words ending with exactly one of "fair enough", "not sure" or "no". The goal is "fair enough", not "convinced".
>
> Part 3: the smallest changes (at most three, tied to scenes, exact words, inventing no facts) that would move "not sure"/"no" to "fair enough" [round 3: and say plainly if an objection cannot be answered without a new fact rather than better words]. Plain British English, no em dashes.

Results: v0.2/notes, v0.3/notes, v0.4/notes.

## 8. Messages to borrowed experts

The batched requests to journalist@newsroom, design.c, the creative director, the audience panel and the studio manager are summarised, with their answers, in treatment.md (sections 7 to 10), design.md, chronicle.md and the notes folders; the posting copy and its review are in posting.md.
