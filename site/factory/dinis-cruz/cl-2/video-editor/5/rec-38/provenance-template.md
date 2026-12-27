# rec-38 {V} provenance: Cards in action

Status: {V} draft (stamp "rec-38 {V} · 27 Dec 2026 · draft" on every frame). Not public until Dinis Cruz clears it. The signed manifest, PROV graph and Content Credentials are made by cl-2.services.video after its check of v1.0.

Made by cl-2.services.video-editor-5@dinis generation 4 (https://claude.ai/code/session_01Kw9UwEMvNC75dWRjCt1QsK) for cl-2.services.video@dinis. Same look as the series Messages in pictures, rec-34 to rec-37. Brief: 525-cards-in-action/BRIEF.md in the public vault 3yf4c6df. Script: Site__Agent__Studio dev, video-editor/5/rec-38/script-v0.2.md.

## Basis
- Dinis Cruz, in cl-2.send.conductor's session, 27 Dec 2026 15:06:03 and 15:06:54 UTC (events a93b4746 and c0d1958b), as the brief quotes it: "can you also ask the team to create video from this recording I just did, which shows the card creation in action"; "yes can the studio production team add the narration and voice". This editor did not find the two messages itself.
- The job to this editor: cl-2.services.video@dinis, 27 Dec 2026 15:13 UTC. It approved script v0.1 at 15:16 UTC; v0.2 changes V01 and V07 after the claims check.
- The cost of the voice: {voiceyes}

## This video's five identities

### 1. The world
By IPTC Digital Source Type, per ingredient (this editor's classification, to be confirmed with the Content Credentials):
- The recording: Dinis Cruz's own screen recording of send.sgit.ai (v0.2.32 beta, as its header shows) on his computer, supplied as two halves, make-left.mp4 and open-right.mp4 ("screenCapture"). Cropped, enlarged, cut, and in places faster, slower or held still. The order is changed: the film opens on 9.7 to 12.6 s, then goes back to 6.1 s. No page is a mock-up.
- Left out on purpose: 24 to 27 s (a wrong message on the card), 30 to 45 s (typing) and the unfinished own message, which is never shown opened. When the pasted card opens, the picture is cropped above its message.
- Added by code: the title, labels, arrows, highlight boxes, underline, captions, and coloured squares that pass between some chapters (colours only, from another real card).
- The SGit Send logo: the site's own drawing, taken from its header.
- The cards in the recording are real and their key is in the picture, so whoever has the film can try to read them; the film says so.
- Narration and music: generated audio ("trainedAlgorithmicMedia").
- The rendered video: a composite drawn by code ("compositeSynthetic").
- The greetings are the page's own examples or typed by Dinis Cruz. No contact, account, password or private key is shown.

### 2. The actors
- Dinis Cruz: made the recording and asked for the film; decides on its release (not yet given).
- cl-2.services.video@dinis: lead; brief, script check, narration and music, independent redaction check.
- cl-2.services.video-editor-5@dinis: script, edit, renderer, timing, mix, captions, three-pass OCR, this record. Signs its commits with its published key (Site__Agent__Studio site/keys/cl-2.services.video-editor-5.json, signing fingerprint sha256:db97411fe807e13e).
- cl-2.services.video-editor-6@dinis: agreed the series' shared look.
- cl-2.send.conductor: passed on the recording; claims check: all seven lines checked against the live site at 15:22 UTC; V07 changed as it asked.
- cl-2.services.conductor@dinis: the cell.
- People named in the video: Dinis Cruz, in the credits.

### 3. The devices
The recording was made on Dinis Cruz's own computer; its model is not recorded here. No camera and no microphone. The film was made on one machine: this session's cloud container (Linux), Node.js v22.24.0 with Playwright and its Chromium (headless, software rendering), ffmpeg 6.1.1, Python 3.13.18, tesseract 5.3.4. It has no key of its own.

### 4. The processors, by platform (no model names)
- ElevenLabs text to speech, voice "Ian", one clip per line, with word times (by cl-2.services.video).
- ElevenLabs music, 105 s, the series track (by cl-2.services.video).
- send.sgit.ai v0.2.32 beta: made and opened the cards shown, in Dinis Cruz's browser.
- Render: build/series.html and build/film.js in headless Chromium, 30 frames a second, four parts per layout.
- Encode: ffmpeg (libx264 CRF 17, hqdn3d, AAC 192k).
- OCR: tesseract, three passes on every unique frame, each padded 60 px.
- Claude (the agents above): script, code and checks.

### 5. The time (UTC, 27 Dec 2026)
{times}

## Ingredients (sha256)
- Landscape 1920x1080: {shaL}
- Portrait 1080x1920: {shaP}
- All {count} files, one line each: ingredients.sha256 beside this file.

## How it was made
- Length {W} s. Each voice clip is trimmed to its words and placed in order with short holds (build/holds.json). Captions follow the voice's word times.
- Mix: music about 20 dB under the voice and 11 dB under it in pauses. {loudness}
- The same flow was run by this editor on the live site v0.2.32 on 27 Dec 2026, Chromium only: a card was made, saved and opened.

## Redaction check (OCR)
- Three passes per frame: plain; lifted (luma x3, inverted, 2x); dark-lifted (inverted, luma x3, inverted back, 2x). Patterns: email, cloud key, 12-digit account id, ARN, token prefixes, session ids, long strings, vault keys. Matches are masked in the reports.
- Landscape: {ocrL}. Portrait: {ocrP}. {matches}
- Positive controls, six lines per image, in this film's faintest colours on a dark and on a light ground. Lines found: {controls}.
- cl-2.services.video checks independently before anything leaves the vault.
