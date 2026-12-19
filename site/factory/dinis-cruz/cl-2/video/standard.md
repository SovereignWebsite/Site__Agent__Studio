# Video standard for F-0041 (and Dinis's guided tours)

Basis: Dinis Cruz, cl-2.services.video's session, 14 Dec 2026 ~20:27 UTC, on rec-02 v0.2 (MyKneeScore): "This is exactly the standard that I would like all of our videos now to go through, and I'm going to record a whole bunch of others, and then they should kind of have different styles a little bit, not all should look the same, but the key patterns are brilliant."
Reference: rec-02 v1.0 in vault 1xbx1xfl, recordings/rec-02/work/ (build scripts, cards, provenance).

## Key patterns (every video)
1. Intro slide: who it is for and why watch, a short list of what it shows, and chapters with timestamps on the final timeline.
2. Screen: crop to the content; hide the browser address bar and tab list; show the URL as a clear "Try it now" panel.
3. Side panel (landscape) or lower panel (portrait): logos, "Now showing" section title, a "How it works" step list with the current step highlighted, captions, camera, Try it now.
4. Captions: local transcript (faster-whisper) with names fixed, built on the FINAL timeline, burned once on the joined video, word-by-word colour as each word is spoken (spoken word accent, past words white, future words dim). Check sync at several points against word times.
5. Explain, don't just show: cut loading waits, login screens and false starts; pause the screen where it helps with an animated callout quoting the product's own words.
6. Audio: voice levelled to -16 LUFS (Audo clean-up via cl-2.services.audo when available); music low under the voice (about 0.08 of full), rising in pauses and slides, fades in and out. Dinis likes the rises and dips.
7. Picture quality: light temporal denoise (hqdn3d 1.5:1.5:8:8), x264 crf 17, keyint 60; measure flicker before and after.
8. Facts: every on-screen claim from the product, the recording, a repository or an official source with URL; certifications are the platform's, never claimed for our product.
9. Stamp on every frame: "rec-NN vX.Y · date" (plus "draft" until Dinis approves); build time in the credits.
10. Credits graph: humans, agents and platforms behind the product (from git log trailers) and behind the video.
11. Landscape 1920x1080 and portrait 1080x1920.
12. In portrait, the main picture (screen capture, map, model or scene) fills the frame's full width, edge to edge or close to it, and takes most of the height; crop or zoom to the part that matters rather than shrinking the whole landscape screen. Panels, captions and text go above and below it, never beside it. (Dinis's note on rec-06's Instagram reel, 16 Dec 2026: "we don't need to make the main portrait video so small".)
13. Shape: say the arc and the punchline in the first 20 seconds or so (what the video will say, then the conclusion), then tell the narrative. Use the article's own images, and Higgsfield image-to-video clips as smooth transitions between chapters (as in Natal de Elvas), so the story comes alive; hold powerful lines at least 4 s, large. Both layouts under 3:00. (Dinis's notes on rec-12 and rec-13, 16 Dec 2026.)
14. Captions: the outgoing caption clears before the next one appears; never two caption lines on screen at once (editor-4's finding, rec-06 v1.0, 16 Dec 2026).

## Safety (every video, no exceptions)
- Raw recordings go to the private intake vault; only checked edits go to the public vault. Vault keys by PKI only.
- Redact every email, account id, ARN, key, token and private name; prove it with OCR on every output frame (and every image produced), plus a positive control on an unredacted frame. Two passes on every frame: plain, and lifted (luma x3, then inverted, 2x upscale), because plain OCR misses the faintest text on dark backgrounds; the positive control must include the video's faintest text colour (editor-2's finding, 15 Dec 2026). On light backgrounds add a third pass, dark-lifted (invert, luma x3, invert back, 2x upscale), because the lifted pass turns pale text and a light background both white (editor-5's finding on rec-11, 15 Dec 2026). A film that mixes light pages and dark panels needs every pass, including the original lifted pass above: the rec-09 levels-based lift (120 to 230) never reads faint text on dark. Match addresses with optional spaces around "@" and "." (tesseract often reads "name@example. com"), and put the positive control's fake address in the faintest text of each background, five places per layout. Stamps and source lines: at least 20 px and 80% opacity, or OCR cannot prove them (editor-2's finding on rec-19, 19 Dec 2026). Pad every frame by 60 px (in the source scale) before OCR: text on the very edge of a frame is missed by every pass otherwise (editor-4's finding on rec-18, 19 Dec 2026). The video agent checks independently before anything enters the public vault.
- Nothing public beyond the vault until Dinis clears it.

## Vary (so videos don't all look the same)
Colour palette and backgrounds (Higgsfield), card and callout style, music mood (ElevenLabs), typeface pairing, intro and credits layout, transitions. Keep the patterns above; change the look to fit the subject.
