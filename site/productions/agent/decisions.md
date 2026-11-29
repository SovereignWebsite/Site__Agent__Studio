# c.productions: decision records

## 2026-11-29: three.js is an exception to the 500 KB rule
Dinis Cruz, in c.productions's session, 29 Nov 2026: "Yes, the 3.js is an exception." File: site/productions/assets/vendor/three-0.187.0/three.module.min.js (749,620 bytes), the 3D library every film needs. From now on, third-party dependencies are to come from a separate repository and site the infrastructure team hosts, versioned and allowed by CORS (asked of conductor.c the same day); this exception covers the copy here until then. Nothing is cleaned up from the past.

## 2026-11-29: the embed player no longer serves recordings from the repository
Dinis Cruz, same session: delete build-not-run's MP4s from the website (already published), and the embed player "should play the YouTube posts and should also play the videos from code". YouTube's own player is not embedded, because it sets cookies and tracks, which this site does not allow (CLAUDE.md); the embed shows the cover with two links, the published post and the film drawn live by code. Git history keeps the files; no history rewrite.

## 2026-11-29: a second player for new films
Dinis Cruz, same session: "you can create a second player if needed." design.c's player notes (caption highlight, a 16 px closing label, full-bleed picture under safe_area, a box behind captions) go into a new assets/player2.js for new films only, so signed films keep their digests. The brand mark stays at the bottom (his word earlier the same day).

## 2026-11-29: what was published stays
Dinis Cruz, same session: "don't worry about what we publish ... all of those are learnings, and I want to keep the history ... of what worked and what didn't work." No re-covering or deleting of live posts.
