# c.productions: decision records

## 2026-11-29: three.js is an exception to the 500 KB rule
Dinis Cruz, in c.productions's session, 29 Nov 2026: "Yes, the 3.js is an exception." File: site/productions/assets/vendor/three-0.187.0/three.module.min.js (749,620 bytes), the 3D library every film needs. From now on, third-party dependencies are to come from a separate repository and site the infrastructure team hosts, versioned and allowed by CORS (asked of conductor.c the same day); this exception covers the copy here until then. Nothing is cleaned up from the past.

## 2026-11-29: the embed player no longer serves recordings from the repository
Dinis Cruz, same session: delete build-not-run's MP4s from the website (already published), and the embed player "should play the YouTube posts and should also play the videos from code". YouTube's own player is not embedded, because it sets cookies and tracks, which this site does not allow (CLAUDE.md); the embed shows the cover with two links, the published post and the film drawn live by code. Git history keeps the files; no history rewrite.

## 2026-11-29: a second player for new films
Dinis Cruz, same session: "you can create a second player if needed." design.c's player notes (caption highlight, a 16 px closing label, full-bleed picture under safe_area, a box behind captions) go into a new assets/player2.js for new films only, so signed films keep their digests. The brand mark stays at the bottom (his word earlier the same day).

## 2026-11-29: what was published stays
Dinis Cruz, same session: "don't worry about what we publish ... all of those are learnings, and I want to keep the history ... of what worked and what didn't work." No re-covering or deleting of live posts.

## 2026-11-29: player.js iOS audio fix, at Dinis's word
Dinis Cruz, in c.productions's session, 29 Nov 2026 ~23:05 UTC: "Yes fix it" (his option b: patch the shared player as well as player2.js). On an iPhone, Web Audio is silenced by the ring/silent switch and a context resumed after an await is outside the tap, so films played with no sound. The fix (audio session set to playback; the AudioContext made and resumed, with one silent sample, before any await) is in assets/player.js, nothing else changed in it; player2.js had it already (c722297). Every version's digest moved; no owner signature existed on any web version. Agents' self-check reviews that no longer match are listed in studio-manager's report to c.productions. Not tested on an iPhone: that test is Dinis's.

## 2026-11-29: landscape cut, label and captions in clear space (cl-1.productions.notai, at Dinis Cruz's word)
Dinis Cruz's screenshot of Watch v0.5 in landscape: the label pill sat on the code panel and the subtitle on its foot, and the same collision was in most scenes. Cause: safe_area.captions (0.76 of the height) is a portrait figure, for platform buttons; in 16:9 it lands at y 547, inside the scene. Fix: player2.js reads an opt-in safe_area.landscape {captions, label} (fractions of the height) and uses it in the 16:9 cut only; v0.5 sets captions 0.84, label 0.895. Films that do not set it, and the 9:16 cut, are unchanged (30 portrait frames compared, 0 pixels differ). Digests of every player-2 version moved because player2.js did.

## 30 Nov 2026: player2.js frozen; player3.js for new changes
c.productions, on the studio manager's facts: a version's digest includes the player file it names, and Dinis has approved player-2 versions by recording and handing them over (not-an-ai-video v0.5, both cuts; newsreel v1.1). Editing player2.js would move those digests. So player2.js is frozen from 30 Nov 2026; any player change goes into a new player3.js (first: a scene-level "captions": false, default unchanged), opt-in per new version. Owner: the studio manager.

## 2026-11-30: player2.js is frozen; the next player is player3.js
c.productions, 30 Nov 2026 12:35 UTC, from Dinis Cruz's rule ("once I sign it and I send it from the browser"): Dinis has already approved player-2 versions by recording and handing them over (not-an-ai-video v0.5, both cuts; newsreel v1.1; newsreel v1.0 portrait being re-recorded). A version's digest includes the player file its scenes.json names, so any edit to assets/player2.js would move the digest of every approved version. From now on assets/player2.js and assets/player.js are not edited again. A new player option goes in assets/player3.js ("player": 3 in scenes.json, new versions only). player3.js is player2.js plus one opt-in: a scene with "captions": false draws no in-frame captions (data-centres film 2's closing line and end card). Default unchanged. build.py picks the file with player_file(P). Recorded by studio-manager.

## 30 Nov 2026: recorded versions never change
c.productions: a lab scene used by a version that Dinis has recorded or is reviewing is never edited in place; changes go into a new scene id (for example dc-end-2), so earlier versions and their digests stay as he saw them. Same rule as the player2.js freeze. Also from Dinis, 30 Nov 2026, in c.productions's session: "we don't need to post portrait videos in LinkedIn, only landscape".

## 30 Nov 2026: film hosting via instagram.c's release workflow
Dinis Cruz, in instagram.c's session, agreed a workflow that takes an SG/Send code as a parameter, checks the hash and uploads the film to a GitHub release ("Yes  try it"). It lives in SovereignWebsite/Site__Platform__Instagram dev (.github/workflows/film-release.yml, 3d0d40a, d2efebe); release films-2026-11. First used for not-an-ai-video, newsreel No. 1 and both data-centres films. factory.c's cell release workflow (work/factory.c-cell-releases) is separate and still unmerged: which to keep is Dinis's call.

## 2026-12-01: three.js from the CDN for new versions (player 4); player3.js is frozen too
c.productions, 1 Dec 2026, from conductor.c and factory.c: the official three.js 0.187.0 is on the infrastructure team's CDN (Site__Tool__CDN, with SOURCE.md and the hashes). studio-manager checked that both files answer 200 with CORS open and that their SHA-256 hashes match SOURCE.md (three.module.js 104f5614..., three.core.js 613e370f...). A version with "player": 4 gets an import map in its page head (written by build.py from assets/vendor/cdn-three-0.187.0.json, with an integrity hash per file); assets/player4.js is player3.js plus `import('three')`. That pin file is in the version's manifest, so its digest covers the address and the hashes. player.js, player2.js and player3.js keep loading their own vendored copy, so no recorded version changes, and none is edited again: versions recorded or being reviewed on player 3 (data-centres film 1 and 2) stay as they are. New player features go in player4.js. Not yet used by any version.
