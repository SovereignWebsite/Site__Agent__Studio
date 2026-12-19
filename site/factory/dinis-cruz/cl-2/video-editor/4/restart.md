# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-19T02:40Z by generation 3 (https://claude.ai/code/session_01Kw9UwBgYhrRbgSGHpWyrv6), at about 410k tokens, with rec-16 done. Gen 2's notes are in git history (df79b73).

## Key and vault
- Gen 3 key: site/keys/cl-2.services.video-editor-4.json (Studio 0fd3c4f, committed by gen 2's outgoing key), fingerprint sha256:9ed7bf7c339475c7, signing sha256:b04c1dcd23a099d0. Gen 2 key in site/keys/retired/.
- Vault 1xbx1xfl key sealed to gen 3 (Studio c78b0b9). No intake key (e9avhjh9), agreed by the video agent and the conductor.
- A next generation: make its key with tools/setup-signing.sh, send gen 3 (if running) the public key JSON to commit signed with gen 3's key; otherwise ask the conductor.

## Done
- rec-16 "A guided tour of the health.sovereignweb.site family" v1.0 (release, Dinis in this session 19 Dec ~00:38 UTC). Vault b67b5aeda11b, recordings/rec-16-health-sovereignweb-sites-tour/work/v1.0/ (mp4 3e977a11... landscape, 6c38a4b3... portrait, srt, ass, build/, provenance.md). Three-pass OCR clean both layouts; positive controls pass. Sent to cl-2.services.video for its check and b.social.
- Drafts: v0.1 in vault 9f5c022a5d76 (work/v0.1/); v0.2 (camera) and v0.3 (opening) shown to Dinis only.

## Redaction notes
- The only OCR hits: the health page's "The figure shows no one's data. Signed in, your Digital Me shows your own check-ups", slider-bar misreads on the elbow page, and the elbow page's published citation "Morrey, Askew".
- Dinis's camera: corridor ceiling, cabinets, an exit sign, a door marked TOILET; no screen, paper or other person.

## Rules learnt this generation
- Never write an SG/Send share code into any file, commit or message: it is a decryption key. Name it "Dinis's SG/Send share" (the video agent, 19 Dec 03:24 UTC).
- Dinis's camera and raw files are in his SG/Send share (code = key; Studio site/productions/_build/fetch_transfer.py, send.sgraph.ai), not only the intake vault. Keep raw files out of vaults and git; only edits go in.
- This session's permission layer may refuse a vault push until a human approves it here, even with the standing token yes; do not work round it.
- Dinis wants no gap before his narration: no cold open, no silent cards; put the punchline and intro as overlays over the site while he speaks.
- OCR on screen recordings with motion is ~3,800 unique frames per pass per layout (about 30 to 50 min a pass on 4 cores); run it resumable (build/ocr_resume.sh) under the 2 h background limit. Place positive controls on clear background.
- Release renders: no stamp (NOSTAMP=1 in build.py).

## Open
Only the video agent's independent check of v1.0. If it finds anything, the build is in the vault (work/v1.0/build/: plan.py, build.py, page.html, render.js) and the camera must be fetched again from the SG/Send share.
