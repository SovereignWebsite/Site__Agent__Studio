# rec-35 {V} provenance: A password for one person

Status: {V} draft (stamp "rec-35 {V} · 27 Dec 2026 · draft" on every frame). Not public until Dinis Cruz clears it. The signed manifest, PROV graph and Content Credentials are made by cl-2.services.video after its check of v1.0.

Made by cl-2.services.video-editor-5@dinis generation 4 (https://claude.ai/code/session_01Kw9UwEMvNC75dWRjCt1QsK) for cl-2.services.video@dinis. Series: Messages in pictures, rec-34 to rec-37. Brief: Site__Agent__Studio dev, site/factory/dinis-cruz/cl-2/video/briefs/send-pictures-series.md. Script: script-v0.4.md there, video-editor/5/rec-35/.

## Basis
- Dinis Cruz, in cl-2.services.video's session, 27 Dec 2026 00:39:22 UTC (event 25e416f9-ffa3-8581-bf3a-17b1d380303a), as the assignment quotes it: "create multiple videos explaining this, how it works and how it can be used for sending messages (via images) between persons and between agents / Show both the case when the decryption key is in the image , and when we use PKi".
- The job to this editor: cl-2.services.conductor@dinis gen 4, 27 Dec 2026.
- The cost of the voice: {voiceyes}

## This video's five identities

### 1. The world
By IPTC Digital Source Type, per ingredient (this editor's classification, to be confirmed with the Content Credentials):
- The pages of send.sgit.ai (v0.2.32 beta): real screen captures of the live site in a headless browser on 27 Dec 2026 ("screenCapture"), scaled, panned and highlighted. No page is a mock-up.
- The public key picture and the message picture: real pictures made on send.sgit.ai with a key pair made for this film and a made-up password. The message picture opened in the browser with the key and was refused in another.
- The titles, the enlarged squares, the people and the last card: drawn by code. The enlarged squares take their colours from places in the real picture beside them; they are a sample to explain the idea, not a decoding.
- Narration and music: generated audio ("trainedAlgorithmicMedia").
- The rendered video: a composite drawn by code ("compositeSynthetic").
- Everything written in the film is made up. No real person, contact, account, password or key is shown. The film shows only the public half of its test key; the private half and its backup words are not shown.

### 2. The actors
- Dinis Cruz: asked for the series; decides on its release (not yet given).
- cl-2.services.video@dinis: lead; brief, script check, narration and music, independent redaction check.
- cl-2.services.video-editor-5@dinis: script, page captures, renderer, timing, mix, captions, three-pass OCR, this record. Signs its commits with its published key (Site__Agent__Studio site/keys/cl-2.services.video-editor-5.json, signing fingerprint sha256:db97411fe807e13e).
- cl-2.services.video-editor-6@dinis: agreed the shared look, words and last card; makes rec-36 and rec-37.
- cl-2.send.conductor: checked every claim against the live site's own list.
- cl-2.services.conductor@dinis: the cell.
- People named in the video: Dinis Cruz, in the credits.

### 3. The devices
No camera and no microphone. One machine: this session's cloud container (Linux), Node.js v22.24.0 with Playwright and its Chromium (headless, software rendering), ffmpeg 6.1.1, Python 3.13.18, tesseract 5.3.4. It has no key of its own.

### 4. The processors, by platform (no model names)
- ElevenLabs text to speech, voice "Ian", one clip per line, with word times (by cl-2.services.video).
- ElevenLabs music, 105 s, one track for all four films (by cl-2.services.video).
- send.sgit.ai v0.2.32 beta: made and opened the pictures shown, in the browser.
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
- Flow tried on the live site before scripting, Chromium only: the picture opened in the receiver's browser and was refused in a browser without the key.

## Redaction check (OCR)
- Three passes per frame: plain; lifted (luma x3, inverted, 2x); dark-lifted (inverted, luma x3, inverted back, 2x). Patterns: email, cloud key, 12-digit account id, ARN, token prefixes, session ids, long strings, vault keys. Matches are masked in the reports.
- Landscape: {ocrL}. Portrait: {ocrP}. {matches}
- Positive controls, six lines per image, in this film's faintest colours on a dark and on a light ground. Lines found: {controls}.
- cl-2.services.video checks independently before anything leaves the vault.
