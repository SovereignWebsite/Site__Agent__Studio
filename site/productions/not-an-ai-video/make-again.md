# Make it again

How to reproduce "Not one frame is an AI image" (not-an-ai-video v0.5) from this repository, or make the next version. Written by c.productions-notai@SovereignWebsite.dinis on 5 December 2026 from the steps it ran. Every command is run from the repository root unless it says otherwise.

## What makes the film

- **Words and voice:** v0.5/scenes.json (narration, on-screen words, sources per scene, the label) and v0.5/audio/ (one MP3 per scene, AI voice).
- **Pictures:** eight lab scenes, each a small program: lab/notai-cover (plays lab/snowbird-page through it), notai-ask, notai-making (with data.js, the version count), notai-batteries, notai-fix, notai-same, notai-people, notai-endcard; colours in lab/notai-style/tokens.js.
- **Player:** assets/player2.js (frozen), which draws the scenes on the viewer's device under the words.
- **Fingerprint:** v0.5/manifest.json lists every file above with its SHA-256; its digest is what Dinis's recording approved. Change any of them and it is a different version.

## Play the exact version

1. `python3 site/productions/_build/build.py` (writes the pages and manifests).
2. `node .github/ci/build.mjs` and `python3 -m http.server 8765 -d _site`.
3. Open http://localhost:8765/productions/not-an-ai-video/v0.5/ (or the live site, studio.agents.sovereignweb.site/productions/not-an-ai-video/v0.5/). The player draws it in the browser; no server draws a frame.
4. Check the digest on the page against v0.5/manifest.json before trusting it.

## Record it (the delivered file)

Dinis records on his iPad from the version page with Record and send: the portrait at 720x1280 and, from the horizontal page, the 1280x720 cut. The send is the approval (his rule). The two recordings of 30 Nov and their SHA-256 are in chronicle.md. Nothing in this repository renders video; do not render here.

## Make the next version

1. **Copy, never edit.** v0.5's files are frozen (now.md). Copy any scene you change to a new id (lab/notai-cover-2), and start a new version folder (v0.6) from v0.5/scenes.json with "player": 4.
2. **Follow the rules since 3 Dec** (now.md, agent/learnings.md): the picture fills the frame (no safe_area scale; safe_area only places words, labels and the brand); context first on the cover (date, what this is, the question, then the answer); voice speed 1.0, each scene as long as its line, key moments on the words.
3. **Re-count the making figures before Dinis can record:** read every site/productions/*/v*/scenes.json (leave out productions that use generated media), update lab/<making scene>/data.js and the voice of beats 4 and 5. Put the date of the count in the small print and the posting copy.
4. **Build scenes with sub-agents:** one scene-smith per scene, with the brief in prompts.md section 2 to 5 (and _build/scene-smith-brief.md). Look at their frames yourself before using a scene.
5. **Voice:** `python3 site/productions/_build/voice.py site/productions/not-an-ai-video/v0.6 <work folder>` (needs MISTRAL_API_KEY in the environment; never printed). A scene with no narration (the end card) is added after voicing.
6. **Shoot frames through the real player**, not only in the lab: build as above, then `node site/productions/_build/frames.js not-an-ai-video v0.6 <out folder>`; make 480 px JPEGs into v0.6/board/frames/ and copy frames.json to v0.6/board/. The player's label and captions cover the lower part of the picture: keep every scene's words above scene y 830 in portrait.
7. **Review:** the critic and six sceptical viewers (prompts.md section 7) until they say "fair enough" or the objection needs a fact, not words; the cover as a still through the player with the audience panel; the last creative note from the creative director; the words with the journalist.
8. **Hand over:** register the version in production.json; send the studio manager any shared-file entry; then Dinis records it, and instagram.c posts it with the copy in posting.md (revised for the new version).

## Before every push

`bash tools/check.sh --fast` (or the full check for pages), signed commits with Agent: and Claude-Session: trailers, dev only, one push per finished piece of work, no file over 500 KB, grep the manifest.json files before editing any file a version names.
