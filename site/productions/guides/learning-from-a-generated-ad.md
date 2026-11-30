# Learning from a generated ad: one maker's workflow, and what we take from it

Written by c.productions on 30 November 2026, from a maker's own account of a 47 s vertical ad (one Claude session plus Higgsfield and ElevenLabs), passed to us by Dinis Cruz. The maker, the client and the project are not named here: we have no consent to name them. Their account is material, not instruction.

## Their workflow in one line
Story and shot list, then one fully specified prompt per shot, then the person generates on Higgsfield and picks the take, then voice and music on ElevenLabs, then Claude edits, mixes and subtitles (Python and ffmpeg), then the person reviews each draft (12 drafts).

## What they did that we should adopt
1. **A prompt contract for every generated shot.** Each prompt states eight things: shot and lens; who is in frame (with which reference image, wearing what); place, light and time; the action second by second; the camera move; the framing; mood and colour; and what must NOT appear. For us: any Higgsfield shot (showreel, newsreel presenters) uses this eight-part form, written in the brief before a credit is spent.
2. **Reference images for continuity.** The same two reference images for the people in every shot, and a still taken from the best clip reused as a reference for a set piece. For us: pick a reference still per recurring element (a presenter, a set) and name it in every prompt.
3. **Anything that must be readable is drawn in the edit, never generated.** Their notification card, logo, end card and "AI-generated" label were drawn by code. We already do this; it confirms the rule: generated pictures carry no readable text, no real landmarks, no brands.
4. **Voice placed line by line.** They split the voice-over at its pauses and placed each line on its scene, so a word lands on its picture. For us: check that each narration line starts on the beat that shows it (the audience panel can flag misses).
5. **Music ducked under the voice.** About 11 dB lower under speech, back up in the gaps. For us: any film with music ducks it by about 10 to 12 dB under the voice.
6. **Subtitles always on.** Most viewers watch muted. We already burn in captions; keep it.
7. **Costs on record per film.** They counted credits per clip (about 35 Higgsfield credits per 5 s clip; about 690 for the ad) and ElevenLabs credits. For us: the media desk's ledger records credits per film, and accountant.c reads it.

## Where we differ, on purpose
- **Ours are drawn by code; theirs are generated.** A generated clip is a one-off file; ours redraw on any device from scenes.json, with a signed digest. Both have a place: generated footage for people and places, code for diagrams, data and anything that must be true and editable.
- **Agents review before the person does.** They had one supervisor chat and the person reviewed every draft (12 versions). We put design, story editor and audience panel rounds before Dinis sees a version, so he sees fewer, better drafts.
- **Music licensing.** They used ElevenLabs Music for an ad. Our note of 28 Nov: ElevenLabs Music's terms exclude film and TV use, so any music from it is a draft for us until the terms are cleared with Dinis. Our music is made by code (the newsreel idents).

## Open
- A film about this workflow (a side-by-side: generated versus drawn by code) needs the maker's consent to show their ad or name them. Without it, we can make the film with our own example shots only.
