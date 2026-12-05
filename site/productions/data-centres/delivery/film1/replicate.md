# Replicate: how to make film 1 again

Paths are under site/productions/ unless they start with site/ or tools/. Commits read from git log on 5 Dec 2026.

## What each recorded version is made of

| | v0.3 (landscape, 1280 by 720) | v0.4 (portrait, 720 by 1280) |
|---|---|---|
| Version folder | data-centres/film1/v0.3/ | data-centres/film1/v0.4/ |
| Scene list | v0.3/scenes.json | v0.4/scenes.json |
| Last change to the folder (git log -1) | 28e153e (4 Dec; index.html only, dead links made plain text) | 28e153e (4 Dec; index.html only) |
| Last change to scenes.json and audio/ | c7e4db3 (30 Nov) | 6902838 (30 Nov) |
| Last change to manifest.json | c7e4db3 | 3389056 |
| manifest.json digest today | 801753dd... | 30784603... |
| Player | "player": 3, assets/player3.js (last change 8cd6c8f, 30 Nov) | "player": 3, same |
| Length by scenes.json | 107.62 s | 107.62 s |

## Lab scenes ("component" in each scenes.json), with each folder's last change

| Scene | v0.3 component | last change | v0.4 component | last change |
|---|---|---|---|---|
| hook | dc-cover-wide | f75540a | dc-cover-wide-2 | 3389056 |
| assumption | dc1-demand | f75540a | dc1-demand-2 | 6902838 |
| explore | dc1-loops | f75540a | dc1-loops-2 | 6902838 |
| path | dc1-path | f766bfa | dc1-path-2 | 6902838 |
| proof | dc1-proof | f75540a | dc1-proof-2 | 6902838 |
| pushback | dc1-map | fb2ff07 | dc1-map-2 | 3389056 |
| europe | dc1-europe | f75540a | dc1-europe-2 | 3389056 |
| share | dc1-share | bc7dacf | dc1-share-2 | 6902838 |
| end | dc1-end | f75540a | dc1-end-2 | 3389056 |

Each is lab/<id>/scene.js. Rule: never edit a lab scene a recorded or reviewed version uses; make a new id instead (restart.md). To pin exactly, check out the commits above (or the commit at the time of recording); whether each of these is the commit the recording was played from is not checked: to do.

## The voice settings

Mistral, voxtral-mini-tts-3, voice_3150 (James, a stock preset), speed 1.25 ("voice" in scenes.json). The voiced clips are already in Git in each version's audio/ folder, so a rebuild does not need to re-voice.

## Commands

1. Build the version pages (from the repository root):
   `python3 site/productions/_build/build.py`
   (restart.md: build.py rewrites shared files such as changes.json and productions/index.html, which belong to the studio manager.)
2. Only if words change, re-voice:
   `python3 site/productions/_build/voice.py <version folder> <work folder>`
   It calls accounts/c/update/mistral_tts.py, which needs the Mistral provider key from the environment. The key is never stored in the repository, never printed. Clips with unchanged words are reused; it sets each scene's "audio" and "seconds".
3. Serve and look at frames (optional): `python3 -m http.server 8770 -d site`, then `node site/productions/_build/frames.js data-centres/film1 <version> <out> 8770` (restart.md, "What worked").
4. Run the checks: `bash tools/check.sh --fast` (or without --fast for accessibility too).

## The recording

There is no export step: the film is drawn live in the browser. The recording is made by playing the version page (https://studio.agents.sovereignweb.site/productions/data-centres/film1/v0.3/ or .../v0.4/) and recording it on a device. The recorded files were made by Dinis Cruz on his iPad (now.md), and his recording is his approval. A recording made again will not have the same SHA-256 as the originals in result.md.

## Not yet in place

- make.py (one command from scenes.json and pinned sources to a version) does not exist yet for this film: to do (factory-service-shape.md; now.md, "A way to make it again").
- A recording needs a person and a device; no one-command remake.
