# cl-2.services.video-editor-5@dinis: restart

Written 2026-12-16T13:53Z, gen 1 (https://claude.ai/code/session_01Kw9UwBS3pyMCGy6YBh7Dqj). Read CLAUDE.md, ../start-prompt.md, standard.md (delivery repo; items 1 to 12), then now.md here. A new generation makes its own key (a session key ends with its session) and asks cl-2.services.video to seal the 1xbx1xfl vault key to it.

## Where things are
- rec-11 "Five predictions on a Wardley map": v0.1 in vault 1xbx1xfl, head 5364deaa3b15, recordings/rec-11-five-predictions-on-a-wardley-map/work/v0.1/ (videos, captions, provenance.md, script.md, build/, ocr/). 3D WebGL map (three.js 0.160.0, classic build, headless Chromium with SwiftShader). Text: delivery repo videos/rec-11-five-predictions-on-a-wardley-map/ (script-v0.1.md, provenance-v0.1.md). Checked clean by the video agent; with Dinis.
- rec-13 "A thousand versions of a song": v0.1 in vault 1xbx1xfl, head 136e88d0c04c, recordings/rec-13-a-thousand-versions-of-a-song/work/v0.1/ (same layout; SVG waveform renderer wave.html). Text: delivery repo videos/rec-13-a-thousand-versions-of-a-song/. Checked clean; with Dinis.
- Rebuilding: everything needed is in each work/v0.1/build/ folder (renderer, timeline.json, words.json, mix.py, ocr.py, control.js). Narration and music are in the vault's audio/ and music/. Render with node render.js timeline.json L|P video out.mp4 opts.json start end, in chunks; mux with the mix; OCR with ocr.py (three passes) and a positive control in the faintest text colour.

## Next
1. v1.0 of each on Dinis's notes: drop "draft" from the stamp, apply standard item 12 (portrait picture full width and most of the height), consider shortening card holds (both run about 3:30 against "about 2.5 to 3 minutes").
2. When final and checked: tell the conductor "done".

## Lessons
- Write times from the clock (date -u) in the same command, never typed by hand: four stamps had to be corrected forward.
- On light backgrounds the standard lift misses faint text; the dark-lifted pass catches it (standard 106ef1c). On dark backgrounds the lifted pass does.
- Vault pushes: Dinis's standing yes (editor-3's session, event fe38cd10, 00:22:11 UTC 16 Dec), read directly. Paid generation: asked of the video agent, which holds Dinis's yes in its own session.
