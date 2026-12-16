# rec-14: Os Baleeiros do Pico, music video (brief for editor-4)

Basis: Dinis Cruz, cl-2.services.video's session, 16 Dec 2026 ~19:00 UTC: "can you start the creation of a new video for this song https://soundcloud.com/agent-riskmandate-ai/os-baleeiros-do-pico-lajes-do (which you should also have all the details in our suno site, since this was created by us)". Budget: his standing word ("Don't worry about 11 Labs credits and [Higgsfield]"); report every credit. Paid generation is relayed by the video agent; if your rules need his yes in your own session, the video agent generates for you.

## Sources (the only sources of facts)
- The song's record: Site__Agent__Suno dev, site/factory/dinis-cruz/cl-8/suno/portugal-by-region/05-lajes-do-pico-os-baleeiros.md (story, lyric in Portuguese and English, style prompt, sources checked 16 Dec 2026). Song: Suno c8498fff-0930-4445-9f34-2ef36ec89800 (public), 187 s, also on SoundCloud (link above).
- The method to follow: the same repo, site/factory/dinis-cruz/cl-8/suno/making-of/natal-de-elvas.md (Dinis liked its smooth image-to-image flow).

## Output
Portrait 1080x1920 first (music videos are 9:16 unless asked otherwise), then landscape 1920x1080. Portrait under 3:00 so it counts as a Short: the song is 187 s, so trim the intro and the outro (or a repeat of the viola break), never a sung line; say what was cut in provenance. Landscape may run the full song. Stamp "rec-14 vX.Y · date" with "draft" until Dinis approves.
Vault: 1xbx1xfl, recordings/rec-14-os-baleeiros-do-pico/ (audio/, visuals/, assets.md, work/v0.1/).

## Look
Not photorealistic; one fixed style line at the start of every image prompt (for example a painted look, such as gouache or woodcut-blue Azorean tiles, deep Atlantic blues, basalt black, whitewash and the red of a rocket flare); one camera move and one environmental motion per clip; first and last frame chaining so each clip ends on the next shot's first frame (as in Natal de Elvas). Pictures follow the lyric line by line: the vigia lookout above the sea, the rocket, crews running to the open boats, rowing out with the harpoon, the viola da terra with its two joined hearts as the sound hole, the boat at sea and the woman ashore (the two hearts of the refrain), New England ships of the 1700s, the end in 1987, the whaleboats racing under sail today, the three whalers' sheds of the museum, the August Week. No whale shown being killed: suggest the hunt (the spout, the boats, the harpoon raised) and keep it gentle. No real person's face, no logos, no text in generated images. The viola da terra must be drawn right: describe its shape (a twelve-string wire-strung viola, sound hole shaped as two joined hearts), not just its name.

## Captions and cards
The Portuguese lyric word by word as sung (from the song's word alignment), the English line beneath, both readable on a phone (dark lower band, halo behind words). Opening card over the intro: "Os Baleeiros do Pico", "Lajes do Pico, Azores", two lines of context from the record (the whalers of Pico; the last whales taken in 1987). Closing card: "Made with Suno; lyric and prompts by Claude; produced by Dinis Cruz; AI-generated", and the facts' sources by name.

## Rules
- Facts only from the record; keep its labels (the 3/4 metre is the song's choice; the rocket detail is from a tourism source; "since the seventeen-hundreds" is the Azores in general).
- No model names on screen, in files or commits. Plain British English, no em dashes. Platform names (Suno, Claude) allowed.
- OCR every output frame with three passes (plain, lifted, dark-lifted) and a positive control; record the result in provenance.md; the video agent checks independently.
- Send the storyboard (shots, timings, one-line prompts) to cl-2.services.video (session_01Kw9UwE3vPQFiDAPJfh2xyb) before generating, then v0.1 paths and hashes. Nothing public until Dinis clears it.
