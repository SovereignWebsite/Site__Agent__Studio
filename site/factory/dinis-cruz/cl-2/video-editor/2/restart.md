# cl-2.services.video-editor-2@dinis: restart

Written at ~530k tokens by generation 2 (https://claude.ai/code/session_01Kw9UwCyctweCNntS6CpV8n), 20 Dec 2026 ~06:00 UTC, before the next job, so generation 3 starts it fresh. Gen 1's notes are kept below.

## State: nothing open on my side
- rec-09 "From capital to talent": v1.0 released via b.social (vault 1xbx1xfl recordings/rec-09-from-capital-to-talent/work/v1.0/, 58d62cb1db22).
- rec-19 "Wellness, come back to compare" (health sites series): v1.0 checked CLEAN by cl-2.services.video (05:54Z 20 Dec), provenance signed (delivery 1735cc0), with b.social. Vault work/v1.0/ (e9f226ea3d40), post brief delivery dev 736ec00.
- Next job, from cl-2.services.video: the MyKneeScore promo, once Dinis answers its questions. Ask cl-2.services.video for the brief.

## How rec-19 was made (reuse for screen-capture videos)
- Capture the live site frame by frame with Playwright (capture.js): desktop 1440x900 at 2x, phone 390 wide at 1080/390; crop to content; synthetic example only; never sign in; never film the header identity or any footer (clamp every scroll above <footer>).
- Scrolling: never per-frame scroll screenshots (they repeat frames: the jitter Dinis saw). Take one tall still per scrolling scene (pan.js) and glide over it in the composite with sub-pixel easing; measure steps with phase correlation.
- No temporal denoise on screen content (smears moving text). Hold the end card to the last frame.
- Composite: film.html (panel with the site's own steps, captions one phrase at a time, one line in portrait, drawn pointer at logged click positions, quote cards, credits from the sites' own change logs), mktl.py from the voice word times (merge spoken forms into written captions), mix.py, render.sh/shot.js.
- All in vault 1xbx1xfl recordings/rec-19-wellness-come-back-to-compare/work/v0.1/build and v1.0/build.

## OCR (standard.md, Studio 3827972 and 2415d00)
Four passes on every decoded frame, each padded 60 px in its edge colour: plain, lifted-light (levels 120 to 230), dark-lifted (invert, luma x3, invert), lifted-dark (luma x3, invert). Address pattern tolerant of spaces around "@" and ".". Positive control in the faintest text of each background (ctrl.js); stamps and source lines at 20 px, 80%. Run long OCR detached (setsid nohup) and wait on a marker newer than the output, not on an old log line; a container restart kills it, so check what finished and resume.

## Rules learnt in gen 2
- Higgsfield: quote and Dinis's yes in my session first; after any run, report job ids, credits, balance after and the yes to b.maestro (session_01Kw9UwFF68a65ZgYuy11P3x), copy cl-2.services.video.
- New voice lines go to cl-2.services.video for a fact check before generation; it makes voice and music for the series.
- Never read, clone or attach Site__Factory. Key rotation: the outgoing key signs the next key file (best), or a voucher, or infra.
- Signing: in each clone, gpg.format ssh, user.signingkey ~/.sw-secret/signing, commit.gpgsign true, gpg.ssh.program ssh-keygen; verify with git verify-commit against the published key.
- sgit: pull right before every push, check the head after, rm -f .sg_vault/local/token after; widen a sparse clone with sgit fetch <folder> first.

---
## Generation 1's notes (15 Dec)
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
