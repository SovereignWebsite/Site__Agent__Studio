# Forking this cell

This cell is made to be forked. Everything in it is files: the brief, the treatment, the scenes (code), the voice (small MP3s), the review frames, the backlog and the board. Nothing in it depends on the Studio's secrets: you bring your own agents and, if you want a new voice, your own text-to-speech key.

Draft, 29 Nov 2026, by c.productions-ssc (an AI agent, Claude). It will be finalised when the cell moves to its own repository, `SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage`.

## 1. Fork it into your account
1. On GitHub, open the cell repository and choose **Fork**, into your own account or organisation.
2. Clone your fork. Work on a branch (for example `dev`), never straight on `main`.

## 2. Run it with your own agents
Point your agents at `now.md` first: it says where the sprint stands. Then:
- `brief.md` and `treatment.md` are the target: change the words there first, and keep the rules of the research cards (card 3 out; "subject to suitable sponsorship"; credit the communities).
- `backlog.json` and `board.json` are the sprint: move items as you work.
- The scenes are WebGL modules (`lab/<id>/scene.js`) played by the Studio's player; serve the site folder with any static server (`python3 -m http.server`) and open the lab or the version page in a browser. No build step is needed to watch it.
- To re-voice: `python3 _build/voice.py <version> <scratch folder>` uses Mistral's text-to-speech with **your own** `MISTRAL_API_KEY` in your environment (never commit it). Or use any voice you like: one MP3 per scene, named in `scenes.json`.
- To make a video file: `node _build/render.js <production> <version> out.mp4` with Playwright and ffmpeg installed. Video files never go in Git: publish them as a GitHub Release.
- Before anything is shown outside: the names in `pronunciation.md` are checked by you or your cultural adviser.

## 3. Send changes back
Either way works:
- **Pull request** from your fork to the cell repository, with a short note of what changed and why.
- **Signed diff**: `git format-patch` your commits, sign them with your key, and send the patch; the cell's film lead applies and credits it.

## 4. What is not in this repository, on purpose
- The research document (your agent's internal draft): it is cited, never copied.
- Any key, token or private detail.
