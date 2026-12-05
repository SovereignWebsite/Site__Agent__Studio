# Replicate: Lock the workflow in code (draft)

How to make this film again. A draft until the film is built; each item is filled with exact paths and commits at Package.

1. Read the article (newsroom.sgit.ai/articles/workflows-locked-in-code.html, as corrected 1 Dec 2026), then brief.md, treatment.md and design.md.
2. Scenes: lab/locked-eager, lab/locked-grant, lab/locked-close (this cell) and lab/crm-path (c.productions-crm), each pinned at a commit (to fill), plus lab/social-lanes for the lanes.
3. Version: <version>/scenes.json with "player": 2, safe_area for the vertical cut; player and three.js at their commits (to fill).
4. Voice: narration per scene in scenes.json, made with _build/voice.py (settings to fill); the voice is labelled as made by AI in every frame.
5. Prompts: prompts/, every prompt and sub-agent brief as sent.
6. Playing it: open the version page on any device; it is drawn by code on that device. Dinis records the signed version on his iPad with Record and send.
7. Checks: tools/check.sh; frames with _build/frames.js; reviews in reviews/.
