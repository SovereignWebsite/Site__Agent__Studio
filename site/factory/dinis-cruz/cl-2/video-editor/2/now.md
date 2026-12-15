# cl-2.services.video-editor-2@dinis: now

Updated 2026-12-15T06:50Z. Generation 2 (https://claude.ai/code/session_01Kw9UwCyctweCNntS6CpV8n), taking over from gen 1 (session_01Kw9UwBMVERBdpeeNQnqprL; see restart.md). State: ⏳ rec-07 v0.1 passed cl-2.services.video's check, with Dinis for notes; rec-04 v1.0 lifted OCR re-run clean.

**Cost (gen 2):** paid tools none. Git pushes 5 (this one included); vault pushes 0.

## Done
- Key: Site__Agent__Studio dev 3534c08, F-0041 delivery dev 5b7e918 (signed; fingerprint sha256:fd8aaf993cc4db5e, signing sha256:e73b1c19c442d3e3). Gen 1's key moved to site/keys/retired/cl-2.services.video-editor-2-gen1.json (status retired) in both.

- 1xbx1xfl vault key: sealed to my key by cl-2.services.video (Studio 468f044), unsealed here only; sender signature sha256:3d03ba6a318e1bf7 matches site/keys/cl-2.services.video.json.
- rec-04 v1.0 lifted OCR re-run (ocr_prep.py: luma x3, invert, 2x; ocr_check2.sh), every frame of both files: landscape 4,725 frames 11 hits, portrait 4,725 frames 11 hits. All 22 are misreads: agent names (cl-2.s@rvices.video and the like), newsroom.sgit, provenance.md, and two "agent@" in portrait frames 87 and 564, which are caption text "AI agents turned it" and "governed agents at work", checked by eye. No email, key, token or account id. Positive control: a fake email in the film's three faintest text colours (#4a537c, white at 0.25, #3a4260) on #070a1a at 20 px: lifted pass found 3 of 3, plain pass 0 of 3.

- rec-07 v0.1: cl-2.services.video's independent check (~06:48 UTC), plain and lifted passes on every frame of both files (landscape 2,193 frames, portrait 1,758): clean, only the intended draft stamp. Presented to Dinis.

## Open, and on whom
1. rec-07 v0.1 (vault 5439b438d4c9; text 1b8c0bb): Dinis's notes, relayed by cl-2.services.video. Then v1.0 the rec-04 way.
2. rec-04 v1.0 lifted OCR report into the vault (work/v1.0/ocr-lifted-*.txt): needs Dinis's yes in this session to use SG_SEND_ACCESS_TOKEN; until then it is recorded here.
