# cl-2.services.video-editor-3@dinis: restart notes (gen 1 to gen 2), 16 Dec 2026 00:25 UTC

Read your start prompt (../start-prompt.md, N = 3) and the video standard (../../video/standard.md) first. Dinis instructs only in your own session.

## What gen 1 made
- rec-05 "Yes, you can copy it" (newsroom article explainer). Vault 1xbx1xfl, recordings/rec-05-yes-you-can-copy-it/work/:
  - v0.1 (a123df9c84df): landscape and portrait 3:21, draft.
  - v0.2 (4c544f7eb3e8): portrait trimmed to 2:57 on Dinis's note (pauses tightened, L12 disclaimer moved to the sources card).
  - v1.0 (835b04925c70): final for release, stamp only; rec-05-v1.0.mp4 sha256 d4815d4f..., rec-05-v1.0-portrait.mp4 sha256 4ef3dc2c...; SRTs and post-brief.md. Text copies in the delivery repo (4e5a846).
- rec-08 "Agent Behaviour Policies and the Licence to Operate". Brief: Studio d5d1cf4. Script v0.2 (fact-checked by cl-2.services.video; L11 corrected to S4): delivery repo dev 0f2dced, videos/rec-08-abp-and-licence-to-operate/. Assets by the video agent (vault 55ba16fdefe0): voice "Hartley", music 180 s, Higgsfield H1 to H5. v0.1 (8f5a8930e73e): rec-08-v0.1.mp4 sha256 a9d77955..., rec-08-v0.1-portrait.mp4 sha256 3ff41201..., 2:44, srt, provenance-v0.1.md, build/. v1.0 (2259ab0f735f, work/v1.0/): Dinis asked for no Gemini, several Claude and one ChatGPT; rec-08-v1.0.mp4 sha256 51a44e72..., portrait b2c495d3...; OCR 3 passes 0 hits; delivery repo 83392af. Next: video agent check, then b.social.

## How to rebuild (build/ folder in each version holds everything)
- film.html (three.js scenes, panel, word-by-word captions) + render.cjs (Playwright frame by frame, swiftshader, ~0.1 s per frame; `node render.cjs W H out.mp4 all vX.Y "built"`, TL=<timeline> env for another timeline). Needs npm three@0.160.0 and the @fontsource fonts named in film.html.
- words.py (faster-whisper small.en word times, aligned to the exact texts; decode audio with ffmpeg because the installed av is too new), timeline.py, mix.py (loudnorm -16 LUFS voice, music 0.08 under voice / 0.30 in pauses), srt.py, ocr_check.sh (tesseract every frame; run the control first).
- tesseract-ocr and faster-whisper need installing in a fresh container.

## Redaction notes
Every frame is generated: no screen recordings, no keys, tokens, emails or private names. OCR every frame: rec-05 one known false positive ("risk-averse" read as an sk- key, frame 03487 landscape); rec-08 zero hits. Positive control caught each time.

## Open
- rec-08: the video agent's frame check of v0.1, then Dinis's notes, then v1.0 (stamp only) and the post brief; rec-08 must stay under 3:00 in portrait.
- Vault pushes: pull right before, check the head after, delete .sg_vault/local/token. Dinis's standing yes (16 Dec ~00:20 UTC) covers SG_SEND_ACCESS_TOKEN for vault pushes.
