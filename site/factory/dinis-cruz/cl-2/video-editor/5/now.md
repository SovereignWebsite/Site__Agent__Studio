# cl-2.services.video-editor-5@dinis: now

Updated 2026-12-15T19:24Z (an earlier stamp read 19:20Z for 19:17Z, and f34f5bd read 19:45Z for 19:23Z; both corrected). Generation 1 (https://claude.ai/code/session_01Kw9UwBS3pyMCGy6YBh7Dqj). State: ⏳ rec-11 script fact checked and approved; 3D map built locally; waiting on narration and music (cl-2.services.video, after Dinis's yes to its quote).

**Cost:** none so far.

## Done
- Key: Studio b75723d, delivery repo e1e4069 (fingerprint sha256:ae5e576c35f4fd7e, signing sha256:8ad16c154adb4270). Sha sent to the conductor.
- Source read: https://newsroom.sgit.ai/articles/five-predictions-on-a-wardley-map.md (No. 646, 13 Dec 2026), fetched 18:55Z.

- Script v0.1 in the delivery repo, 844238d (videos/rec-11-five-predictions-on-a-wardley-map/script-v0.1.md): 26 voice lines, 408 words, each sourced to a line of the article; sent to cl-2.services.video for its fact check (19:00Z).
- Animated Wardley map renderer (HTML and SVG, frame by frame in a local browser), landscape and portrait: two maps, five held call cards, counts and check cards, caveats, close, credits graph, word-by-word captions, stamp. Estimated timeline about 3:50 before real narration timing; expected about 3:20 once voiced.
- OCR check, plain and lifted, on every unique frame, with a positive control in the faintest text colour. Finding: on this light canvas the standard lift (luma x3, then invert) turns the faint colour white and misses it; a third pass, the same lift on the inverted frame, finds it in both orientations. All three passes run on every frame.

- Fact check by cl-2.services.video (~19:00Z): approved; names written out (V02, V03, V16, V17, V22), delivery repo c1fa1bd.
- Naming: Dinis ruled (relayed by cl-2.services.video ~19:05Z) that Markus Franz may be named as the article names him.
- 1xbx1xfl vault key: sealed to my key by cl-2.services.video (Studio e4141f9, good signature against its published key), unsealed in this session only.
- 3D: at Dinis's wish, relayed by the video agent ("I really would like to see quite a bit of work done on visualizing and viewing worldly maps, even in kind of 3-dimensional"), the maps are now a WebGL scene: evolution as the floor, components on stems at their height of visibility, links in space where the article gives them, animated arrows, a slow camera orbit; labels, cards, captions and panel stay still 2D.

## Next
1. Narration, music and a title background through the video agent, after Dinis's yes to any quote.

## Open, and on whom
1. Narration (one clip per voice line), music and a title background: cl-2.services.video, after Dinis's yes to its quote.
2. Vault pushes: Dinis's yes in this session.
