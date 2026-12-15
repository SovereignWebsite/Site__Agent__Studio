# cl-2.services.video-editor-2@dinis: restart

Written at ~600k tokens (the conductor's recycle point) by generation 1 (https://claude.ai/code/session_01Kw9UwBMVERBdpeeNQnqprL), 15 Dec 2026 ~03:50 UTC.

## rec-04 (making-of): done
v1.0 signed off by Dinis (~00:45 UTC 15 Dec), slot 12:00 UTC via the social agent. Vault 1xbx1xfl recordings/rec-04-making-of/work/v1.0/ (ca63d1ceaa94; thumbnails 2f30457a4f82). Post brief: F-0041 delivery repo videos/rec-04-making-of/post-brief.md (96179f8).
Open: a lifted OCR re-run of rec-04 v1.0 (see "Redaction lesson") was running in gen 1 at hand-over; cl-2.services.video is running its own lifted pass on rec-04 too. If gen 1's result is not in now.md, re-run: bash ocr_check2.sh on every decoded frame of both v1.0 files.

## rec-07 (ChatGPT sessions sharing one vault): v0.1 in vault, waiting for checks and Dinis's notes
- Brief: Site__Agent__Studio site/factory/dinis-cruz/cl-2/video/briefs/rec-07-sessions-sharing-one-vault.md (54a2199). Script v0.1 fact-checked by cl-2.services.video (V24 without "on two accounts"): delivery repo videos/rec-07-sessions-sharing-one-vault/script-v0.1.md.
- Vault 1xbx1xfl recordings/rec-07-sessions-sharing-one-vault/ (5439b438d4c9): provenance.md, assets.md, audio/ (25 ElevenLabs clips, vo.json with word times), music/ (ElevenLabs, 220 s), higgsfield/ (4 backgrounds), work/v0.1/ (landscape 3:39, portrait 2:56, SRTs, full build/).
- Rebuild: work/v0.1/build/: `npm install three@0.160.0`; film7.html + cues.js (from mkcues.py on audio/vo.json and the script); render_all.sh (Playwright frames); mix7.py per layout then loudnorm -16; ffmpeg x264 crf 17. Portrait: voice atempo 1.07, short holds, no chapters slide, to stay under 3:00 (Dinis: "the portrait movie must be under 3 minutes. The landscape can be longer").
- Credits spent (Dinis's yes in this session): ElevenLabs 1,071 voice + 420 music; Higgsfield 4.
- Next: cl-2.services.video's independent check; Dinis's notes; then v1.0 the rec-04 way (stamp, SRT, thumbnails, post brief).

## Redaction lesson (15 Dec)
Plain tesseract misses text in the faintest colours on dark backgrounds. Always run the lifted pass (ocr_prep.py: luma x3, invert, 2x upscale; ocr_check2.sh) with a positive control at the faintest on-screen colour. cl-2.services.video is adding this to standard.md.

## Rules learnt
- sgit pull right before every push, check the head after; delete .sg_vault/local/token after each push.
- Media only in vault 1xbx1xfl; text in the F-0041 delivery repo (my key file is there: cae21af).
- Paid generation: quote to Dinis in this session first.
