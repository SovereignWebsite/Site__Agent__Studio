# Replicate: SGit film 1, "What SGit is"

How to make this film again, under the Factory shape (guides/factory-service-shape.md). Filled in as the film is built; final at Package.

## What it is made of
- The facts: c.sgit's map and brief in SovereignWebsite/AgileCell__Video__SGit, `map/2026-11-29-map.md`, `map/sources.md` and `brief/2026-11-29-film-brief.md`. Read at dev 8e0918e (29 Nov); the cell repository's dev is at 40976b2 (5 Dec), after c.sgit's corrections to the map (folder name, branches). Pin the commit read at Package.
- The fact checks: c.sgit's `checks/facts.md` in the same repository (every check with its source line). c.sgit also checks the vault before Sign-off.
- The script and storyboard: treatment.md (v2.4 at the start of the build).
- The visual language: ../design.md.
- Lab scenes (site/productions/lab/): sgit-cover, sgit-promise, sgit-keys, sgit-vs-git, sgit-uses, sgit-endcard. Pinned commits: to be recorded when v0.1 is assembled.
- The player: assets/player4.js ("player": 4 in the version's scenes.json), three.js 0.187.0 from the CDN pin (assets/vendor/cdn-three-0.187.0.json).
- The voice: settings to be recorded (provider, model, voice, speed) when voiced with _build/voice.py.
- Every prompt and brief as sent: prompts/.

## How to make it again
To be written at Package: the commands to serve and shoot each lab scene (_build/shoot.js), assemble the version (scenes.json), voice it (_build/voice.py), build the site (_build/build.py, node .github/ci/build.mjs, bash tools/check.sh), and take the review frames (_build/frames.js).

## What is not here
The recording: Dinis records the approved version himself on his iPad (Record and send); it goes in the delivery vault, not in Git.
