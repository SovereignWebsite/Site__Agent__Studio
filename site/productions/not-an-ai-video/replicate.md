# Replicate: Not one frame is an AI image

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
4. **Build scenes with sub-agents:** one scene-smith per scene, with the brief in prompts/README.md sections 2 to 5 (and _build/scene-smith-brief.md). Look at their frames yourself before using a scene.
5. **Voice:** `python3 site/productions/_build/voice.py site/productions/not-an-ai-video/v0.6 <work folder>` (needs MISTRAL_API_KEY in the environment; never printed). A scene with no narration (the end card) is added after voicing.
6. **Shoot frames through the real player**, not only in the lab: build as above, then `node site/productions/_build/frames.js not-an-ai-video v0.6 <out folder>`; make 480 px JPEGs into v0.6/board/frames/ and copy frames.json to v0.6/board/. The player's label and captions cover the lower part of the picture: keep every scene's words above scene y 830 in portrait.
7. **Review:** the critic and six sceptical viewers (prompts/README.md section 7) until they say "fair enough" or the objection needs a fact, not words; the cover as a still through the player with the audience panel; the last creative note from the creative director; the words with the journalist.
8. **Hand over:** register the version in production.json; send the studio manager any shared-file entry; then Dinis records it, and instagram.c posts it with the copy in posting.md (revised for the new version).

## Before every push

`bash tools/check.sh --fast` (or the full check for pages), signed commits with Agent: and Claude-Session: trailers, dev only, one push per finished piece of work, no file over 500 KB, grep the manifest.json files before editing any file a version names.

## Pinned sources (read 5 Dec 2026)

v0.5/manifest.json digest: `c45169d552f76ee2e756024607b67549d54df933717c377f10aa2516e7390da3` (22 files; every file's SHA-256 checked against the manifest on 5 Dec: none changed). Paths are under site/productions/. Commit is the last commit that touched the file.

| File | Commit | SHA-256 (first 16) | Note |
|---|---|---|---|
| assets/player2.js | 3d7ddd7 | 32cbfa603b51a52a | in the manifest |
| not-an-ai-video/v0.5/scenes.json | 3d7ddd7 | 05e63895d2a21deb | in the manifest |
| not-an-ai-video/v0.5/audio/01-hook.mp3 | 52efb65 | 2f03db004e5cb64a | in the manifest |
| not-an-ai-video/v0.5/audio/02-turn.mp3 | 52efb65 | 738b631d6fb9ac58 | in the manifest |
| not-an-ai-video/v0.5/audio/03-ask.mp3 | 52efb65 | bc32d13fccd2d4ea | in the manifest |
| not-an-ai-video/v0.5/audio/04-making.mp3 | 52efb65 | 4510bf28f4f68bba | in the manifest |
| not-an-ai-video/v0.5/audio/05-piles.mp3 | 52efb65 | f67fd6043c2fd688 | in the manifest |
| not-an-ai-video/v0.5/audio/06-change.mp3 | 52efb65 | c20dc0046227cc14 | in the manifest |
| not-an-ai-video/v0.5/audio/07-same.mp3 | 52efb65 | a493113974417801 | in the manifest |
| not-an-ai-video/v0.5/audio/08-people.mp3 | 52efb65 | 847f37139c5cd348 | in the manifest |
| not-an-ai-video/v0.5/audio/09-line.mp3 | 52efb65 | 84c2650bda485b33 | in the manifest |
| assets/brand/sws-wordmark.svg | 9b5c5e9 | ede7cfad399d7219 | in the manifest |
| assets/brand/sws-wordmark-navy.svg | 9b5c5e9 | 2e1c35a0e917d21f | in the manifest |
| lab/notai-ask/scene.js | 01df9d2 | 580dfdfa7c15b430 | in the manifest |
| lab/notai-batteries/scene.js | 52efb65 | 353cad5061ca7747 | in the manifest |
| lab/notai-cover/scene.js | af83ee9 | 5af600616173e913 | in the manifest |
| lab/notai-endcard/scene.js | 52efb65 | 6a3765f068a572bd | in the manifest |
| lab/notai-fix/scene.js | 902b06b | 0f3e48e3d87216de | in the manifest |
| lab/notai-making/scene.js | 456f570 | 8071ae59fb5f8bcc | in the manifest |
| lab/notai-people/scene.js | 0cfc6cb | fc9408f4ff6e1c2c | in the manifest |
| lab/notai-same/scene.js | 2b641fe | 6a5d6d2f17fca7df | in the manifest |
| assets/vendor/three-0.187.0/three.module.min.js | 9b5c5e9 | e0df03ddbddcf659 | in the manifest |
| lab/snowbird-page/scene.js | 9b5c5e9 | 727d49f1de872789 | **imported by a scene, not in the manifest** |
| lab/notai-making/data.js | 456f570 | 2eb112d676804b61 | **imported by a scene, not in the manifest** |
| lab/notai-style/tokens.js | 7056cba | f000a64c32da6719 | **imported by a scene, not in the manifest** |
| _build/voice.py | 9b5c5e9 | 1fe11662c0b58df3 | tooling, read 5 Dec |
| _build/build.py | f58b206 | 57b18dfbf122d916 | tooling, read 5 Dec |
| lab/harness.js | 9b5c5e9 | c8f46a2d4bf23a56 | tooling, read 5 Dec |

**A gap in the fingerprint:** three files the scenes import (lab/snowbird-page/scene.js, played inside the cover and beat 7; lab/notai-making/data.js, the version count; lab/notai-style/tokens.js, the colours) are not listed in v0.5's manifest, so its digest does not cover them. They are pinned above by hash; they are frozen like the rest. Fixed for new versions by the studio manager (5 Dec): build.py lists relative imports in the manifest for player 5, or any version whose scenes.json sets "manifest_imports": true; a next version of this film sets it. Recorded versions keep their digests, so these three files stay frozen by hand.

**Which digest Dinis recorded:** the recordings of 30 Nov (chronicle.md) were made from the version page; the digest shown at that moment is not in this folder. The manifest was rebuilt after 3d7ddd7 (landscape caption positions, 30 Nov) and when player2.js changed before its freeze. The digest above is the one on dev since; the recording's own digest, if the Record and send page kept it, is the one his sign-off approved.

**No make.py yet:** this film is built with the studio's shared tools (build.py, voice.py, frames.js), whose steps are above. make.py, a single script for this film, is still to be written.
