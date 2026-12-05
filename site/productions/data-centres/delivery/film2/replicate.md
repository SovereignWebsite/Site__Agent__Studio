# Replicate: how to make film 2 again

Paths are under site/productions/ unless they start with site/ or tools/. Commits read from git log on 5 Dec 2026.

## What each recorded version is made of

| | v0.5 (portrait, 720 by 1280) | v0.6 (landscape, 1280 by 720) |
|---|---|---|
| Version folder | data-centres/film2/v0.5/ | data-centres/film2/v0.6/ |
| Scene list | v0.5/scenes.json | v0.6/scenes.json |
| Last change to the folder (git log -1) | 82aa9b8 (1 Dec; index.html only, the review block's root path) | 82aa9b8 (1 Dec; index.html only) |
| Last change to scenes.json and audio/ | 65d6b06 (30 Nov) | 65d6b06 (30 Nov) |
| Last change to manifest.json | c115154 (rebuilt after merge; digest follows dc-path-3) | c115154 |
| manifest.json digest today | ae5079a2... | 17a6ecf5... |
| Player | "player": 3, assets/player3.js (last change 8cd6c8f, 30 Nov) | "player": 3, same |
| Length by scenes.json | 74.91 s | 74.91 s |

## Lab scenes ("component" in each scenes.json), with each folder's last change

Both versions name the same components; the format ("format" in scenes.json) sets the orientation.

| Scene | component | last change |
|---|---|---|
| hook | dc-cover-2 | 9ca6db2 |
| number | dc-number-2 | 5948e63 |
| why | dc-path-3 | cf3e2f4 |
| turn | dc-path-2 | 9ca6db2 |
| proof | dc-proof-2 | 5948e63 |
| share | dc-town-2 | 5948e63 |
| jobs | dc-jobs-3 | 65d6b06 |
| closing | dc-end-3 | 65d6b06 |
| end | dc-end-2 | 9ca6db2 |

Each is lab/<id>/scene.js. Rule: never edit a lab scene a recorded or reviewed version uses; make a new id instead (restart.md: -2 = film 2 v0.4; -3 = film 2 v0.5 and v0.6). To pin exactly, check out the commits above (or the commit at the time of recording); whether each of these is the commit the recording was played from is not checked: to do.

## The voice settings

Mistral, voxtral-mini-tts-3, voice_3150 (James, a stock preset), speed 1.25 ("voice" in scenes.json). The voiced clips are already in Git in each version's audio/ folder, so a rebuild does not need to re-voice.

## Commands

1. Build the version pages (from the repository root):
   `python3 site/productions/_build/build.py`
   (restart.md: build.py rewrites shared files such as changes.json and productions/index.html, which belong to the studio manager.)
2. Only if words change, re-voice:
   `python3 site/productions/_build/voice.py <version folder> <work folder>`
   It calls accounts/c/update/mistral_tts.py, which needs the Mistral provider key from the environment. The key is never stored in the repository, never printed. Clips with unchanged words are reused; it sets each scene's "audio" and "seconds".
3. Serve and look at frames (optional): `python3 -m http.server 8770 -d site`, then `node site/productions/_build/frames.js data-centres/film2 <version> <out> 8770` (restart.md, "What worked").
4. Run the checks: `bash tools/check.sh --fast` (or without --fast for accessibility too).

## The recording

There is no export step: the film is drawn live in the browser. The recording is made by playing the version page (https://studio.agents.sovereignweb.site/productions/data-centres/film2/v0.5/ or .../v0.6/) and recording it on a device. The recorded files were made by Dinis Cruz on his iPad (now.md), and his recording is his approval. A recording made again will not have the same SHA-256 as the originals in result.md.

## Not yet in place

- make.py (one command from scenes.json and pinned sources to a version) does not exist yet for this film: to do (factory-service-shape.md; now.md, "A way to make it again").
- A recording needs a person and a device; no one-command remake.
