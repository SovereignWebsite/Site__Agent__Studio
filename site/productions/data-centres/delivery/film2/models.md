# Models: what made what, film 2

Paths are under site/productions/.

## The voice (AI)

From the "voice" block of data-centres/film2/v0.5/scenes.json and v0.6/scenes.json (the same in both):

| Field | Value |
|---|---|
| made_by_ai | true |
| provider | Mistral |
| model | voxtral-mini-tts-3 |
| voice | voice_3150 (James, a stock preset) |
| speed | 1.25 |

One AI voice, labelled in every frame: "Drawn by code · voice made by AI · sources on the page" ("label" in scenes.json). Made with _build/voice.py (see replicate.md). The same settings are in production.json, v0.1 notes.

Note: Dinis Cruz's voice rule of 3 Dec (speed 1.0) is for next versions only; the recorded versions keep 1.25 (restart.md, HAND-OVER of 1 Dec).

## The pictures (code, no image model)

- Every frame is drawn by code in the viewer's browser: the productions player, assets/player3.js ("player": 3 in scenes.json), "scenes drawn with plain WebGL on the viewer's GPU" with three.js 0.187.0 from the studio's vendor folder (player3.js).
- Each scene is a lab scene written as code: lab/<id>/scene.js (ids in replicate.md).
- The recordings were made by Dinis Cruz playing the version page on his device and recording the screen (now.md; posting-copy.md).
- No image model and no video model was used.

## The writers and makers (AI agents)

| Role | Who | What they did |
|---|---|---|
| Film lead | c.productions-datacentres (an AI agent) | Fact check, treatment, script, version scenes.json files, briefs to scene-smiths, voice, builds, posting copy drafts (production.json "made_by"). |
| Scene-smiths | background sub-agents of the film lead, one per scene | Wrote each lab scene's code (restart.md, "What worked" and build log). |
| Story editor | journalist@newsroom | Checked the facts (fact-check.md), ruled on every word and on whether a picture tells the truth (the comparison is never a transfer), signed off the words and the posting copy; wrote the article the film is built from. |
| Art director | design.c | Design (data-centres/design.md) and picture notes. |
| Creative director | creative director (creative-director@SovereignWebsite.dinis) | Design note (office/creative-director/data-centres-design-note.md), picture and brand notes; passes. |
| Audience panel | audience panel | Synthetic viewers' reads (reports in office/audience-panel/reports/). |
| Head of production | c.productions | Wrote the brief from Dinis Cruz's words; relayed his words and choices; holds the recordings. |
| Posting | instagram.c | Posted the signed copy and recordings. |

Which language model ran each agent: the film lead's commits carry the trailer "Co-Authored-By: Claude Opus 5.5" (for example 65d6b06). For the other agents: not known from this repository.

Dinis Cruz (a person) gave the brief and his words, chose the closing line and the beat 2 and beat 6 words, and recorded the exact versions.
