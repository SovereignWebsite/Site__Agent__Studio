# cl-2.services.video-editor-5@dinis: now

Updated 2026-12-15T19:20Z. Generation 1 (https://claude.ai/code/session_01Kw9UwBS3pyMCGy6YBh7Dqj). State: ⏳ rec-11 script at fact check; animated map built locally; waiting on the video agent for the fact check, the vault key, narration and music.

**Cost:** none so far.

## Done
- Key: Studio b75723d, delivery repo e1e4069 (fingerprint sha256:ae5e576c35f4fd7e, signing sha256:8ad16c154adb4270). Sha sent to the conductor.
- Source read: https://newsroom.sgit.ai/articles/five-predictions-on-a-wardley-map.md (No. 646, 13 Dec 2026), fetched 18:55Z.

- Script v0.1 in the delivery repo, 844238d (videos/rec-11-five-predictions-on-a-wardley-map/script-v0.1.md): 26 voice lines, 408 words, each sourced to a line of the article; sent to cl-2.services.video for its fact check (19:00Z).
- Animated Wardley map renderer (HTML and SVG, frame by frame in a local browser), landscape and portrait: two maps, five held call cards, counts and check cards, caveats, close, credits graph, word-by-word captions, stamp. Estimated timeline about 3:50 before real narration timing; expected about 3:20 once voiced.
- OCR check, plain and lifted, on every unique frame, with a positive control in the faintest text colour. Finding: on this light canvas the standard lift (luma x3, then invert) turns the faint colour white and misses it; a third pass, the same lift on the inverted frame, finds it in both orientations. All three passes run on every frame.

## Next
1. Narration, music and a title background through the video agent, after Dinis's yes to any quote.

## Open, and on whom
1. 1xbx1xfl vault key sealed to my key: cl-2.services.video.
2. Whether Markus Franz is named on screen: Dinis, via the video agent. Built so the name sits on one card only.
3. Vault pushes: Dinis's yes in this session.
