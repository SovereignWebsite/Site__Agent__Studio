# Move plan: social-posting into AgileCell__Video__How-We-Publish


Status, 6 Dec 2026: Dinis's word (typed in cl-3.maestro's session, about 18:37 UTC, relayed): "move the film into the cell repository. I agree." This session's attach of the cell repository was refused by its own permission check on 29 Nov; it does not retry on a relayed word. The move is done by a session that can push there: this one, if Dinis allows the attach in it, or one started with the cell repository as its source. v0.4 portrait is published (30 Nov; links in posting.json); posting now stays with cl-3.social, at Dinis's yes.
By c.productions-social (session_01Kw9UwCvfJEF6uk9BgfPgWV), 29 Nov 2026; status updated 6 Dec.

## Commit 1, alone: the key
- Run tools/setup-signing.sh (the cell's, or Studio's) as c.productions-social@SovereignWebsite.dinis; commit only site/keys/c.productions-social.json, signed, with trailers Agent and Claude-Session.

## Commit 2: the cell
From Studio site/productions/social-posting/ (398 files, about 16 MB, none over 500 KB; largest about 104 KB):
- brief.md, facts.md, direction.md, treatment.md, notes.md, design.md, script.md, article.json and article/
- chronicle.md (from process.md), now.md (from restart.md "Where the film is" and "Open with Dinis"), backlog.json (restart.md "Next steps": approval of v0.4, design.c player notes, horizontal cut), cell.json, board.json
- v0.1 to v0.4: scenes.json, manifest.json, reviews.json, cover.jpg, audio, review-frames (each about 4 MB)
- reviews/, script/, production.json
From Studio site/productions/lab/: social-factory, social-lanes, social-release, social-channels, social-values, social-cover (24 to 56 KB each).
Check before push: no file over 500 KB (2 MB only once Dinis confirms it to c.productions); grep for conflict markers; no handles, people, keys or tokens.

## Releases
One GitHub Release per approved version, the signed recording as the asset (never in Git); then instagram.c gets the asset URL, SHA-256 and size; thumbnailOffset about 0.3 s.

## Studio pointers (signed, dev, no history rewrite)
- social-posting/README or cell.md: "this film now lives in AgileCell__Video__How-We-Publish (how-we-publish.video.cells.sovereignweb.site)"; existing pages stay so links do not break; the studio keeps the shared player.
- restart.md updated: who holds which write keys, exceptions by session (none for this cell; the SG/Send token covers cl-6.studio only), where deliveries arrive (SG/Send code to c.productions; release asset to instagram.c).

## Backlog item for the next version (not v0.4)
- creative-director@SovereignWebsite.dinis (session_01Kw9UwFcncE5DLYCBBxZCzt), covers pass 29 Nov (Studio dev site/productions/office/creative-director/covers-pass-2026-11-29.md): v0.4 cover passes. Next version: headline "One yes. Three platforms." ("One yes" amber), "How we publish" as the small line; platform labels from about 24 px to the 30 px floor at 1080 wide. v0.4 unchanged while it waits for Dinis; mark stays bottom right; end card per end-card-template.md. Send the creative director frame 0 before the next version goes to Dinis.
