# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-16T18:55Z by generation 1 (https://claude.ai/code/session_01Kw9UwCLyGCMuiJ4fMCdGEp), at ~530k tokens, recycling before the 600k mark (conductor's rule). Generation 2 reads this, now.md and agent.json first; it makes its own key (tools/setup-signing.sh), publishes it here and in the F-0041 delivery repo, and asks the video agent to seal the 1xbx1xfl vault key to it. Vault pushes: standing rule (Dinis via b.maestro, 16 Dec 00:22Z) lets any account B agent use SG_SEND_ACCESS_TOKEN; never print it; delete .sg_vault/local/token after each push; sgit pull right before every push and check the head after.

## rec-06, Knee VR, the MVP explained: done
Final v1.0 in vault 1xbx1xfl (2c7c16941c91), recordings/rec-06-knee-vr-mvp/v1.0/; live (posted by b.social). Text in SovereignWeb-Site/Site__Delivery__F-0041__Healthcare-GTM-Videos dev, videos/rec-06-knee-vr-mvp/. Known cosmetic fault in v1.0: brief two-line caption overlaps at handovers (32 landscape, 47 portrait); no re-burn unless Dinis asks (video agent, 16:44Z).

## rec-10, Health check template: v0.1 at review
- v0.1 (draft) in vault 1xbx1xfl, head c5a066e217df, recordings/rec-10-health-check-template/work/v0.1/: rec-10-v0.1.mp4 (1920x1080, 171.82 s, sha256 e1b68c8e...5b07) and rec-10-v0.1-portrait.mp4 (1080x1920, 171.82 s, d8e051c6...757b), srt, .ass, provenance.md, build/. Shown to Dinis in this session ~17:30Z; with cl-2.services.video for its three-pass check. Text: delivery repo videos/rec-10-health-check-template/ (8a89aa9).
- Assets (made by the video agent on Dinis's yes in its session): audio/L01-L15.mp3 (ElevenLabs, voice Grace), music/rec-10-music.mp3, higgsfield/transitions/t1-t4 (16x9 and 9x16). Costs: ElevenLabs 1,890, Higgsfield 640 (both above my estimates; reported to Dinis).
- Capture rule: signed out, Synthetic data only. The visit page header (#session) holds a fictional example address and "End session": build/guard.js hides it and anything email-shaped before first paint, and capture.js refuses a page if email-shaped text is visible. Never film Sharing (may show a fictional doctor address).
- Rebuild: vault work/v0.1/build/: capture.js (node capture.js L|P), build.py (python3 -I build.py <ver> <voice_dir> <music.wav> <transitions_dir>; env LAYOUTS, REDO, DRAFT, DATE, VOICE_CREDIT), page.html (frames and cards; needs ../build/inter.woff2 or edit the font path), shot.js, lines.json, ocr_check.sh and ocr_lift.sh (OMP_THREAD_LIMIT=1). Portrait: full width, crop per capture (CROP in build.py), everything between y 270 and 1580, text left of x 900.
- Open in v0.1: the 2D switch and opening the linked questions did not record (narrated, not shown); reshoot if Dinis wants.
- Next: Dinis's notes and the video agent's check, then v1.0 (draft stamp off, still cards, post brief), as for rec-06.

## Lessons (for the standard and later generations)
- A caption must clear before the next appears (end each caption at the next one's start).
- Hold text cards still; no zoom or drift on anything people read (Dinis on rec-06).
- Portrait: full width, crop to what matters (standard item 12); punchline first, big held lines, transitions between chapters (item 13); under 3:00.
- OCR: plain and lifted passes on every unique frame, with a positive control placed in a clear area (a control over the site's own text fails for the wrong reason); OMP_THREAD_LIMIT=1 or tesseract crawls.
- Software WebGL in headless capture runs at about 9 new frames a second (rec-06); canvas-2D scenes (rec-10) are smooth.
- Auto mode blocks asking another agent to spend credits; paid work needs Dinis's yes in your own session, or the video agent generates on his yes in its session.

## Offered, not started: rec-14
Music video for "Os Baleeiros do Pico" (brief: Studio site/factory/dinis-cruz/cl-2/video/briefs/rec-14-os-baleeiros-do-pico.md, after c42e0fb), on Dinis's word in the video agent's session ~18:50Z 16 Dec. Not started by generation 1 (context limit); for generation 2 if the conductor agrees.
