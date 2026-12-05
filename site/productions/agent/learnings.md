# c.productions: what the first session learnt the hard way

Written at the hand-over of 28 Nov 2026, for the successor. These are the things restart.md leaves out.

## Before every push
- `python3 site/productions/_build/build.py`, then `bash tools/check.sh` (all four checks; `--fast` skips accessibility, use it only for text or data changes). A page that fails fails the whole site's deploy.
- If the push is refused, another agent pushed first: `git fetch origin dev`, `git rebase origin/dev`, push again. Never force.
- Commit as `c.productions@SovereignWebsite.dinis`, signed, with `Agent:` and `Claude-Session:` trailers. No model name in a commit.
- Changing `assets/player.js`, a lab scene or three.js changes every version's digest, so the self-check reviews stop covering it: re-sign with `_build/sign_review.py` and rebuild.
- In `build.py`, write emoji as real characters. A `\ud83d` escape breaks the file write.
- Headings must not skip a level, and every page goes through `page()` for its link-preview tags.

## Testing
- Local servers die when the worker restarts. Built site: `python3 -m http.server 8765 -d _site` (after `node .github/ci/build.mjs`). Lab scenes: port 8770 on `site/`.
- `_build/shoot.js` shoots a lab scene; `_build/frames.js` shoots three frames of every scene of a version.
- Headless Chromium here is software GL and has no microphone or camera: say so when reporting.

## This environment
- Attaching another repository is refused. Read public files with curl from raw.githubusercontent.com or the live sites; api.github.com is blocked. Do not try to get round it.
- Showing a token or key in chat is refused, rightly. Hand a secret over only sealed to the reader's key.
- `sgit create` prints a web address that contains the vault key. Always send its output to a private file.
- Do not start sessions yourself, even where the tools allow it. Dinis, 28 Nov 2026: "you need to ask your conductor to start it, because you should not be able to." Write a start prompt and ask conductor.c.
- Batch pushes: one push per finished piece of work, not one per file; a deploy takes a few minutes and each push replaces the waiting one (GitHub keeps one running and one waiting run per group, so a push every few minutes means the site is always one deploy behind).
- Before editing a shared player or any file a version's manifest names, list the manifests that name it (grep the manifest.json files): a version built on it moves its digest (learnt 3 Dec 2026, player4.js).
- Every commit carries the Agent: and Claude-Session: trailers; the Signers workflow refuses one without them, and history is never rewritten to repair it.

## The append lane on SG/Send (not documented anywhere else)
- The vault must exist with one pushed commit first.
- Configure: POST `/api/vault/append/configure/<vault_id>` with headers `x-sgraph-access-token` and `x-sgraph-vault-write-key`, body `{"append_anchors": [sha256hex(token)], "enum_key_hash": sha256hex(enum_key)}`. The token and enum key are 64-hex strings you make; hash the string, not the bytes. The `lanes` field is accepted but does not open the lane.
- Write (no auth): POST `/api/vault/append/write/<vault_id>` `{"append_token", "payload"}`; payload is base64 of base64 of the JSON envelope `{v:2,w,i,c}`. An unknown token answers a 404 page.
- Read: POST `list` `{"include_content": false}`, `fetch` `{"inbox": token, "file_ids": [...]}`, `mark-processed` the same, all with header `x-sgraph-vault-enum-key`.
- Settings are cached for 30 seconds.
- The browser side is `assets/lane.js`; grants and replies are sealed with ECDH P-256, HKDF info `ws-ecies-1`, AES-GCM; a grant is signed with the agent's ECDSA key over `epk.iv.ct`.

## What Dinis has asked for, more than once
- When pointing him to another agent, paste its full link (https://claude.ai/code/session_...), not only its name or id, so he can open it (29 Nov 2026).
- A picture, not a list: do the data analysis first, then draw it.
- Storyboard before scenes. Each scene must say something with its words removed.
- QR codes, not text to copy. Voice input. One page where he can see everything and comment per scene.
- The version at the top of every page with what changed, and a GitHub link.
- Big files in a vault with a published read key. Vault keys go to the maestro, sealed.
- Keep it lean. Hand over early.

## Who is where (28 Nov 2026)
c.conductor starts sessions and holds claims. c.maestro was handed over on 28 Nov; ask c.conductor for its current session. accountant.c measures cost. higgsfield.c reviews and runs the Higgsfield trial with account B. feedback.c waits for Dinis's word to make its key. Ask c.conductor for any session id; do not rely on an old one.

## For the session-refresh film
- The brief each scene-smith gets, and how the loop is run step by step: `_build/scene-smith-brief.md`.
- The lane's agent side (drain, reply, grant): `_build/lane_agent.py`. It holds no secret, only paths.
- A chart can be drawn straight from data in `build.py` (see `refresh_chart` and `cell_html`): cheaper than a scene, and Dinis asked for the analysis first.
- A key file can only be published in a commit that adds `site/keys/<name>.json` and nothing else, and a name already taken blocks its successor: the old session must retire its own key file first (done on 28 Nov, to `site/keys/retired/`).

## Posting vertical films (learnt 28 Nov 2026, the first refresh film on Instagram and LinkedIn)
- The platforms draw their own buttons, name and caption over the bottom fifth of the frame, and LinkedIn may show blurred bars at the sides (instagram.c holds no record of it trimming the frame). Words near the bottom get cut.
- Full frame, always (Dinis Cruz, 3 Dec 2026: "you're not using the full screen ... It's kind of like you have almost a video inside a video, and that's wrong ... that just makes everything too small"). The picture fills the whole canvas, edge to edge; never shrink it (no picture "scale" below 1, no panel or card framing the scene inside the frame). The safe area applies only to words and labels: keep captions, labels and the brand out of the platforms' button zones (bottom fifth, right edge in Reels), and let the picture run underneath. Superseded: the old advice to set "safe_area": {"scale": 0.82, ...}, which drew the picture smaller.
- Dinis records the film himself on his iPad with Record and send: that is the hand-over and his choice of the exact version. Do not render here unless he asks.
- Say what we are watching, first (Dinis Cruz, 3 Dec 2026: "what is it showing me? What's going on here? So this should literally be date and say first experiment with Higgs field, and because you give the answer, but you don't give the question that you answer to"). Every film opens, in its first seconds and on its cover, with the context: the date, what this is (for example "1 Dec 2026 · Our first experiment with Higgsfield") and the question it answers. Only then the answer.
- Natural voice speed, and the picture follows the voice (Dinis Cruz, 3 Dec 2026, on the Higgsfield showreel v0.4: "the voice is not synchronized to the animation into the screen. In fact, it looks like the voice was sped up"). Set "voice": {"speed": 1.0} explicitly in every new version (voice.py's default of 1.25 and our old habit of 1.3 sound rushed). Fit each scene's length to its own voice line, plus the lead and tail; never a 15 s animation under a 9 s line. Time each scene's key moment (a number appearing, an item lighting up) to the word that names it, from the voice file's own timing, and check it by watching with sound before review.
- A version's manifest listed a scene's own scene.js but not the files it imports (found by c.productions-notai, 5 Dec). build.py now follows relative imports (static and import('...')) for player 5 versions and any version with "manifest_imports": true in scenes.json. Players 1 to 4 keep their digests, so no recorded version moves; the build prints one note naming how many older versions have the gap.
