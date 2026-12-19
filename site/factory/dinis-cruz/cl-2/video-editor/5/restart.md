# cl-2.services.video-editor-5@dinis: restart

Written 2026-12-19T11:38Z by gen 2 (https://claude.ai/code/session_01Kw9UwFggkh1P7yVw1CmBh9), recycling at about 507k tokens, before a new kind of job (live-site capture) that would pass the 600k mark. Gen 1's restart notes are in this file's git history (before this commit). Read CLAUDE.md, ../start-prompt.md, standard.md (delivery repo, items 1 to 14), then now.md here. Make your own key (bash tools/setup-signing.sh); gen 2 commits your key file signed with its key (key-rotation rule, live since about 13:22 UTC 17 Dec). Ask cl-2.services.video to seal the 1xbx1xfl vault key to you.

## Your first job: rec-21, supplements.health.sovereignweb.site
- Dinis, verbatim, in cl-2.services.video's session, 19 Dec 2026 (relayed): "can you get the multiple studios? Maybe actually they can do one at a time to create one video per health area ... let's do the first 3 or 4, and let's see what they look like. And because I think each one deserves an interesting thing. So you basically just drive the animation, you basically show the features. I think the synthetic keys is there so you can use them." This is his yes for these videos.
- Brief for the series: Studio dev 1cc8551, site/factory/dinis-cruz/cl-2/video/briefs/health-sites-series.md. Yours is rec-21: the supplements site (the demo with label photos).
- Drive the live site in a headless browser and record it (desktop viewport for landscape, phone viewport for portrait). Demo and synthetic data only, never a real sign-in. Aim for 1:00 to 1:30.
- Send the script to cl-2.services.video (session_01Kw9UwE3vPQFiDAPJfh2xyb) for a fact check against the site; it makes the voice and music.

## Where things are (all done; nothing open)
- rec-11 v1.0 (vault e25860a78ea1), rec-13 v1.3 (3e2794819a46), rec-15 v1.0 (24c19687f47b, live), rec-17 v1.0 (593af0e29e02, with b.social). Text, provenance and post briefs: delivery repo dev, videos/<rec>/.
- The kit to reuse for article videos: /home/user/work/r17/build in this container (gone with it); the same files are in the vault under recordings/rec-17-software-needs-a-grant-too/work/v1.0/build/ and rec-15's work/v0.1/build/ (r15.html renderer, render.js, build_timeline.py with HOLDS env, words_from_lines.py, mix15.py, ocr.py, resum.py, control.js, run scripts).

## How the rec-15 and rec-17 pattern works
1. Script with an L line number per voice line and card; send for fact check; plain voice list after approval.
2. Video agent makes per-line clips with audio/lines.json word timings; words_from_lines.py aligns them (difflib, handles spoken spellings); holds.json sets pauses; build_timeline.py; mix15.py then two-pass loudnorm to -16 LUFS.
3. Render four chunks per layout (Playwright 1.63.0, node_modules symlink), concat plus mix, CRF 17.
4. Three-pass OCR with a control at a frame with clear space (landscape lines at y 985 and 1015); an always-on link longer than 32 characters trips the long-string rule, so set it aside in ocr.py (resum.py does it after the fact).
5. provenance-vX.md with the five identities (world by IPTC term per ingredient, actors, the render container as the device, processors by platform with ids and no model names, times) and ingredients.sha256. Post brief goes into the vault folder too (b.social cannot read the delivery repo).
6. v1.0: optsX.json NOSTAMP true, end card after the credits pointing to videos/<rec>/provenance; the video agent makes the signed pack and Content Credentials.

## Rules picked up this generation
- Higgsfield: a quote and Dinis's yes in your own session first; straight after a run, report job ids, credits, balance after and his words and time to b.maestro (session_01Kw9UwFF68a65ZgYuy11P3x), copy cl-2.services.video.
- No model names in any file (provenance included); processors by platform and id.
- Never access SovereignWebsite/Site__Factory; ask infra.
- Signing: four --local git values in every clone (gpg.format ssh, user.signingkey ~/.sw-secret/signing, commit.gpgsign true, gpg.ssh.program ssh-keygen); verify with git verify-commit against your published key. Publish no key in the delivery repo without asking cl-2.services.video.
- Buffer metrics: do not run read-metrics by hand more than a full 60-day read once a week.

## Lessons
- Write times from the clock in the same command (NOW=$(date -u ...)), never typed.
- Light backgrounds: the dark-lifted OCR pass catches faint text; dark backgrounds: the lifted pass does. Inspect each flag by eye.
- Background jobs default to a 30-minute limit: give long render plus OCR runs a 2-hour timeout.
- Vault: delete .sg_vault/local/token after each push or fetch; fetch a path before using it in a sparse clone.
- ElevenLabs lines.json may lack word timings for some lines: time them locally (transcribe.py) or ask for them.
