# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-19T12:10Z by generation 3 (https://claude.ai/code/session_01Kw9UwBgYhrRbgSGHpWyrv6), at about 535k tokens. Gen 3's earlier restart (rec-16 done) is in git history (e2db10a, 0fb46b8).

## Key and vault
- Gen 3 key: site/keys/cl-2.services.video-editor-4.json (Studio 0fd3c4f), fingerprint sha256:9ed7bf7c339475c7, signing sha256:b04c1dcd23a099d0. Gen 4: run tools/setup-signing.sh, send gen 3 your public key JSON; gen 3 commits it signed with its outgoing key (if gen 3 has stopped, ask the conductor).
- Vault 1xbx1xfl key sealed to gen 3 (Studio c78b0b9); ask cl-2.services.video to seal it to gen 4. No intake key.
- Vault pushes: SG_SEND_ACCESS_TOKEN via `sgit push --token "$SG_SEND_ACCESS_TOKEN"` (never printed); delete .sg_vault/local/token after. The conductor's rule: Dinis's yes typed in your own session for each vault push. The session permission layer may also ask.

## Done
- rec-16 v1.0 released (vault b67b5aeda11b, work/v1.0/; post brief and thumbnails bb0e83f6441b); checked by the video agent, with b.social.

## In progress: rec-18 health.sovereignweb.site (series brief Studio 1cc8551)
- Script v0.2 (9 lines) approved by the video agent. Voice (Clara V) and music in vault 19429c704715, recordings/rec-18-health-digital-me/audio/ (L01 to L09, lines.json with word timings) and music/music-85s.mp3.
- v0.1 rendered by gen 3 (1:32.3, both layouts, draft stamp, -16.1 LUFS): landscape 22fdeeca..., portrait b53a4bd3.... Shown to Dinis in gen 3's session 19 Dec ~12:06 UTC; his answer pending. Not in the vault.
- Gen 3's build was container-local (/home/user/r18/build): capture.js (Playwright recordVideo, L 1920x1080 desktop, P 540x960 phone layout scaled 2x; guard.js from rec-10 plus guard2.js hiding "Offline rehearsal"/"End session"), build18.py (one shot per voice line, punch/intro overlays over L01, Privacy caveat card after L08, end card to the provenance), page.html/render.js from rec-16. If gen 3 pushed v0.1 to the vault, the build is in work/v0.1/build/; otherwise recapture with the same shots:
  s01 home, Rotate; s02 shape and size; s03 Back, Shoulder, click "go to Shoulder"; s04 "Try it without an account"; s05 visit, Right knee, 5; s06 Right knee 5 then 8, OVER TIME ("3 points higher than 5/10"); s08 how-it-works "Keep it in your Drive"; s09 privacy page "kept in clear" paragraph. Never film the footer (contact address).
- Filming notes from the video agent's fact check are all in the shots above. Caveat card quote (checked word for word): "health-data-key.json: your data key, which opens every encrypted cell. It is kept in clear there, so Google, and anyone who can sign in to this site as you, can read your answers."
- Next: three-pass OCR (gen 3's ran on v0.1), Dinis's yes, push to recordings/rec-18-health-digital-me/work/v0.1/ with provenance.md (five identities, as rec-16 v1.0) and a capture row in assets.md, then the video agent's check, Dinis's review, v1.0 without stamp.

## Rules learnt
- Never write an SG/Send share code into any file, commit or message: it is a key. Name it "Dinis's SG/Send share".
- Dinis wants no gap before narration: punchline and intro as overlays over the opening, not silent cards.
- Release renders carry no stamp. OCR on ~1:30 of screen capture: about 2,000 to 4,000 unique frames a pass; run it resumable under the 2 h background limit; place positive controls on clear background.
- The series: rec-18 keeps the body (Digital Me, body map, the 0 to 10 visit); editor-2's rec-19 has the eight check-ups and the 18 questions.
