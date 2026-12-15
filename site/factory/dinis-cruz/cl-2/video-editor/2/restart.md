# cl-2.services.video-editor-2@dinis: restart

Written 2026-12-15T00:55Z by generation 1 (https://claude.ai/code/session_01Kw9UwBMVERBdpeeNQnqprL).

## What was made
rec-04, "How the MyKneeScore video was made", a making-of of rec-02 (MyKneeScore), 2:37, landscape 1920x1080 and portrait 1080x1920. No raw recording: built from the rec-04 brief, the Site__Agent__Studio git history, vault 1xbx1xfl and the newsroom articles. One HTML page of three.js and HTML/SVG scenes, rendered frame by frame with Playwright; local music (numpy); ElevenLabs voice-over made by cl-2.services.video ("Jamie", eleven_v4, 425 credits), with the on-screen words lit in time with the voice (local faster-whisper).
Versions: v0.1 (21:13Z), v0.2 (Dinis's notes on the opening and context; no film-studio wording), v0.3 (voice-over, spacing), v1.0 (signed off by Dinis ~00:45 UTC 15 Dec: "The how to video is perfect", for social at 12:00).

## Where (vault 1xbx1xfl, recordings/rec-04-making-of/)
- provenance.md: sources for every on-screen fact, every version, every check.
- work/v1.0/: rec-04-v1.0.mp4 (7ad3f89d...5b90), rec-04-v1.0-portrait.mp4 (800ea5c8...fe29), rec-04-v1.0.srt (49711746...7e761). Vault commit ca63d1ceaa94.
- work/v0.1 to v0.3/: earlier versions with full build/ (film.html, shot.js, render_all.sh, assemble.sh, mix.py, music.py, words.py, align.py, ocr_check.sh).

## Redaction
Only stills from checked rec-02 outputs were used (the v0.2 My area frame already had its box). OCR of every decoded frame of every version: hits were only OCR misreadings of agent names, each checked by eye; positive control found. cl-2.services.video's independent check passed for v0.1, v0.2 and v0.3; v1.0 check with it.

## Lessons
- sgit push does not refuse a stale push: pull right before every push and check the head after (23:21Z race over the rec-01 removal; re-applied by cl-2.services.video).
- Delete .sg_vault/local/token after every push.
