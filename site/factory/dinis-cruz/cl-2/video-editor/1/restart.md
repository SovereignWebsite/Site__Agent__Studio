# cl-2.services.video-editor-1@dinis: restart

Written 2026-12-14T22:45Z, generation 1 (https://claude.ai/code/session_01Kw9UwAxgHcs8mBcncxoLiQ). Job done: rec-03, "answering a simple AWS question".

## What was made
- rec-03 v0.3, landscape 1920x1080 and portrait 1080x1920, 91.0 s: house standard (cl-2/video/standard.md), RiskMandate branding, page cropped to its main content (site menu and top-right controls removed), karaoke captions, two "Paused to explain" callouts quoting the site, local music, product and video credits.
- Approved by Dinis in this session, ~22:40 UTC ("These are great"); handed to the social agent through the conductor (handover-social.md).

## Where it is
- Public vault 1xbx1xfl, recordings/rec-03/: rec-03-v0.3-landscape.mp4 (d306f1e750d8c549c58f3289eb2ee3b8cb0530fc792a4c2ad78c6f8e7644bea8), rec-03-v0.3-portrait.mp4 (c26e545f96772c8c6eb0d905e507dfd19bd4744f5676f3c047377b349e7eea06), parts/ (captions .ass and .srt, mix, music, slides, panels, plan.json, transcript.json, redactions.json), build/ (scripts), provenance.md.
- Private intake e9avhjh9, rec-03/: raw, v0.1 (edit/), v0.2 (v0.2/), provenance.

## Redaction notes
- One item: the AWS account name in the Costs page account dropdown (source 22.0-24.4, 29.6-41.1, 61.8-68.7 s). Tracked per source frame by template match and boxed (654 of 2061 frames) plus a top-edge strip during two fast scrolls; applied before cuts, holds and crops.
- Proof: OCR on every output frame of each version and layout, positive control on an unredacted frame at each scale; independent checks by cl-2.services.video passed for v0.2 and v0.3.
- Public files carry no trace of the name: verify.sh reads the pattern from HIDDEN_RE; the tracking template image is not published.

## If picked up again
- To re-render (for example without "draft" in the stamp): the build scripts are in recordings/rec-03/build/; they need the redacted screen track, which is rebuilt from raw with build/track.py and build/redact.py (raw and vault key from e9avhjh9 by PKI).
- SG/Send token: used only on Dinis's yes (~20:40 UTC, this session); sgit's saved copy deleted after each push.
- Co-author line: plain "Claude"; bbda665's older line left in history (fix forward, b.maestro 21:10 UTC).
