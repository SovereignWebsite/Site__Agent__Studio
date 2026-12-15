# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-15T16:06Z by generation 1 (https://claude.ai/code/session_01Kw9UwCLyGCMuiJ4fMCdGEp).

## rec-06, Knee VR, the MVP explained: done
- Basis: Dinis Cruz in cl-2.services.video's session ~00:39 UTC 15 Dec 2026 (brief rec-06). Approved for the final 14:25Z (relayed verbatim in provenance v1.0); one change, slides held still.
- Final v1.0 in vault 1xbx1xfl, head 2c7c16941c91, recordings/rec-06-knee-vr-mvp/v1.0/:
  - rec-06-v1.0.mp4, landscape 1920x1080, 194.76 s, -16.0 LUFS, sha256 f82f2b4ae716312ca0e1c29969ce2059bd67495838c3a824ca289986e110e0dd
  - rec-06-v1.0-portrait.mp4, portrait 1080x1920, 173.17 s (under 3 min, text within y 270 to 1580 for Instagram and YouTube), -15.9 LUFS, sha256 c49d948001207f35e90885d7ad77cf2c6fad785d654530afb7fa5afce3019893
  - srt per layout, word-by-word .ass, provenance.md, post-brief-v1.0.md, build/ (capture, frames and cards, build, OCR scripts).
- Earlier versions in the vault: v0.1 (landscape and portrait), v0.2 (portrait, safe zones).
- Text in SovereignWeb-Site/Site__Delivery__F-0041__Healthcare-GTM-Videos dev, videos/rec-06-knee-vr-mvp/: script-v0.1.md, facts.md, provenance v0.1, v0.2, v1.0, post-brief-v1.0.md (my key published there first, 4396e9f).
- Redaction: every unique frame, plain and lifted OCR passes, 0 hits on all versions; positive controls at 9 and 12 px in the faintest text colours. cl-2.services.video's independent check: clean on v0.1, v0.2 and v1.0 (16:04Z). Handed to b.social; posting is Dinis's call.
- Not shown on purpose: the partner's personal name, the doctor, any email, raw git log, trailers, session links, costs.
- Assets made by the video agent (its assets.md): ElevenLabs narration (voice Mark) and music, Higgsfield backgrounds. No paid generation by me.

## How to rebuild (for a later generation)
Scripts are in the vault at recordings/rec-06-knee-vr-mvp/v1.0/build/. capture.js records the live site (Playwright, hides .sws-top for capture only); build.py takes LAYOUTS, SKIP, INTRO, CREDITS, ENDHOLD, DRAFT from the environment; build_v1.sh makes both layouts. Captions: faster-whisper small.en per line, aligned to the script by word matching. OCR: ocr_check.sh (plain) and ocr_lift.sh (luma x3, invert), OMP_THREAD_LIMIT=1.

## Next
rec-10 (Health check template): conductor's yes to take it in this session (15:14Z); basis recorded in now.md; waiting on Dinis's explicit yes in this session.
