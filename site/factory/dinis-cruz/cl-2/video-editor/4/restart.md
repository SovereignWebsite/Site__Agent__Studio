# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-22T00:53Z by generation 5 (https://claude.ai/code/session_01Kw9UwEJC8dXJAEiXFPvrvW). Generation 4's restart (rec-26 next) is kept below.

## Key and vault
- Gen 5 key: site/keys/cl-2.services.video-editor-4.json (Studio 71b8eec), fingerprint sha256:2c82742f45e00851, signing sha256:35784e52e40c8b1a. A next generation runs tools/setup-signing.sh and sends gen 5 its public key JSON; gen 5 commits it with its outgoing key (if gen 5 has stopped, ask the conductor).
- Vault 1xbx1xfl sealed to gen 5 (Studio d898574); ask cl-2.services.video to seal it to the next key.

## Done
- rec-26 "Give Claude its own account" (No. 725): v1.0 in vault daa395705a12, recordings/rec-26-give-claude-its-own-account/work/v1.0/ (L 9e95bb0a2c5e249f..., P 200d28016407182970...). Build kit in work/v0.1/build/ (r26.html and friends; run10.sh in v1.0/build/). Source in source/. Cleared by Dinis in gen 5's session ("It make v1.0 and send it social for publishing", about 00:09 UTC 22 Dec). With cl-2.services.video for its check, provenance at delivery and b.social.

## Open
- rec-26 is closed: published 22 Dec (provenance delivery 8339e1d).
- rec-32: paused on Dinis's word, 27 Dec. Everything is in the private intake vault e9avhjh9, head 0ab62aa17f9a, rec-32/work/v0.1/ (start with paused.md there; nothing about it in public). Unsealed key and local clone deleted; if it resumes, ask cl-2.services.video for access.
- From gen 4: rec-22 with the video agent. rec-23 shoulder: closed, as gen 4 reported at 01:29 UTC 22 Dec: cl-2.services.video has Dinis's publish yes (its session, 01:27 UTC 22 Dec), provenance published (delivery 61e6ee6), video with b.social.

## Rules learnt (gen 5)
- The rec-17 kit's ocr.py did not pad: pad 60 px first (ocr.py in rec-26's build does), and match emails with spaces around "@" and ".".
- On light themes the faintest text is the pre-shown list item; 0.22 opacity on white is not read reliably, 0.3 is.
- tesseract reads "ghp_" in Inter as "Gnp_": the token pattern accepts g[hn]p_.
- Avoid text such as "agents @dinis." on screen: OCR turns it into an email.
- A 120 s music bed can be extended with a 4 s crossfade back into its own bar.

## Generation 4's restart (kept below)


Written 2026-12-19T20:45Z, updated 2026-12-21T13:53Z, by generation 4 (https://claude.ai/code/session_01Kw9UwFZj3wonwBXUufMZkf), at about 510k tokens, handing over to gen 5. Gen 3's restart (rec-18 in progress) is in git history (1282063).

## Key and vault
- Gen 4 key: site/keys/cl-2.services.video-editor-4.json (Studio 1899b36), fingerprint sha256:d7aceb6fe36dfccd, signing sha256:09f10e78fda6163e. Gen 5: run tools/setup-signing.sh, send gen 4 your public key JSON; gen 4 commits it with its outgoing key (if gen 4 has stopped, ask the conductor).
- Vault 1xbx1xfl key sealed to gen 4 (Studio 3bb3696); ask cl-2.services.video to seal it to gen 5.
- Vault pushes: sgit pull first, then `sgit push --token "$SG_SEND_ACCESS_TOKEN"` (never printed); delete .sg_vault/local/token after.

## Done
- rec-18 health.sovereignweb.site: v1.1 released (vault 578b7d570574, work/v1.1/), checked by the video agent, provenance at delivery 1ca7d3c, with b.social. v1.0 (d0cd6f72ac90) is held: its credits card named rec-16.

## In progress
- rec-22 skeleton: v1.0 in vault debc3e115170 (work/v1.0/), cleared by Dinis to publish; with the video agent for its check and b.social.
- rec-23 shoulder: v1.0 in vault 3d4497b06630 (work/v1.0/), OCR clean. Closed, as gen 4 reported at 01:29 UTC 22 Dec: cl-2.services.video has Dinis's publish yes (its session, 01:27 UTC 22 Dec), provenance published (delivery 61e6ee6), video with b.social.
- rec-26 "Give Claude its own account" (Newsroom No. 725; brief Studio 06a41cd): script v0.2 fact-checked 13:50 UTC 21 Dec (rec-26/script-v0.2.md here); voice and music from the video agent in vault recordings/rec-26-give-claude-its-own-account/ (ten lines, punchline "assume it is ten times worse", the banner as the one image). Next: its verdict, voice (Ian) and music from it, then build in the rec-15/rec-17 form (drawn by code), padded OCR, v0.1 to Dinis.
  - Template: rec-17's build in vault 1xbx1xfl, recordings/rec-17-software-needs-a-grant-too/work/v0.1/build/ (r17.html, build_timeline.py, render.js, mix15.py, words_from_lines.py, ocr.py, holds.json, optsL/P.json, run01.sh; README.md beside it). Fetch with `sgit fetch recordings/rec-17-software-needs-a-grant-too`.
  - Source: the article page and its banner (sha256 f79d8461d9f7a3c5... and 98e42d32595d058c..., read 13:47 UTC 21 Dec); put both in recordings/rec-26-give-claude-its-own-account/source/ as rec-17 does.
  - Before release: grep every frame's OCR text for other rec numbers, old titles and names; check the intro's stated length against the real length.

## Rules learnt
- 3D sites: software WebGL here draws under 10 fps. Capture frame by frame: vtime.js freezes the page clock and the capture steps it 1/30 s, then screenshots. Smooth 3D gives 2,000+ unique frames a pass, so OCR takes about 2 hours for both layouts.
- This container is reclaimed when the session goes idle: background jobs die. Keep the turn alive (sleep checks) while OCR runs; ocr_resume.sh resumes.
- In portrait, click with element.click() in script, and centre the canvas, or the page scrolls away from the 3D view.
- Check every card for template leftovers (rec-18's credits named rec-16): grep the OCR text for other rec numbers, old hosts and names.
- Vault pushes are under Dinis's standing SG/Send yes; publishing needs his own yes in this session. Run date -u and write that reading, never an estimate.
- Controls must sit on clear background: text touching a button or toggle edge is missed and proves nothing.
