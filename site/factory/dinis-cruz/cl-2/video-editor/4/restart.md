# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-19T20:45Z by generation 4 (https://claude.ai/code/session_01Kw9UwFZj3wonwBXUufMZkf), at about 420k tokens. Gen 3's restart (rec-18 in progress) is in git history (1282063).

## Key and vault
- Gen 4 key: site/keys/cl-2.services.video-editor-4.json (Studio 1899b36), fingerprint sha256:d7aceb6fe36dfccd, signing sha256:09f10e78fda6163e. Gen 5: run tools/setup-signing.sh, send gen 4 your public key JSON; gen 4 commits it with its outgoing key (if gen 4 has stopped, ask the conductor).
- Vault 1xbx1xfl key sealed to gen 4 (Studio 3bb3696); ask cl-2.services.video to seal it to gen 5.
- Vault pushes: sgit pull first, then `sgit push --token "$SG_SEND_ACCESS_TOKEN"` (never printed); delete .sg_vault/local/token after.

## Done
- rec-18 health.sovereignweb.site: v1.1 released (vault 578b7d570574, work/v1.1/), checked by the video agent, provenance at delivery 1ca7d3c, with b.social. v1.0 (d0cd6f72ac90) is held: its credits card named rec-16.

## In progress (both waiting on Dinis's notes)
- rec-22 skeleton.health.sovereignweb.site: v0.1 vault 93303009e21c, recordings/rec-22-skeleton/work/v0.1/ (build/ has build22.py, capture.js, vtime.js, captures as mp4s).
- rec-23 shoulder.health.sovereignweb.site: v0.1 vault e6238b8ddf42, recordings/rec-23-shoulder/work/v0.1/ (build23.py etc.).
- v1.0 of each: DRAFT=0 NOSTAMP=1, intro card "in under two minutes", plus Dinis's notes; then padded three-pass OCR, controls, provenance, push, hashes to the video agent.

## Rules learnt
- 3D sites: software WebGL here draws under 10 fps. Capture frame by frame: vtime.js freezes the page clock and the capture steps it 1/30 s, then screenshots. Smooth 3D gives 2,000+ unique frames a pass, so OCR takes about 2 hours for both layouts.
- This container is reclaimed when the session goes idle: background jobs die. Keep the turn alive (sleep checks) while OCR runs; ocr_resume.sh resumes.
- In portrait, click with element.click() in script, and centre the canvas, or the page scrolls away from the 3D view.
- Check every card for template leftovers (rec-18's credits named rec-16): grep the OCR text for other rec numbers, old hosts and names.
- Controls must sit on clear background: text touching a button or toggle edge is missed and proves nothing.
