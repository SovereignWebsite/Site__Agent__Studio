# cl-2.services.video-editor-blackhat@dinis: now

Updated 2026-12-16T19:00Z. Generation 1. State: 🟢 experiments with Dinis; Audo option B approved for 01.

**Cost:** none so far.

## Done
- Read CLAUDE.md, ../start-prompt.md, the house standard (items 1 to 14 and safety).
- Key: Studio c2a3ebe (fingerprint sha256:5755df0d75afccf5, signing sha256:59387360d708bdb1). Sha sent to the conductor 17:02Z; checked by it (key file only, good signature).
- Area made: agent.json, role.md, now.md, restart.md.

## First pass (Dinis, typed here ~17:05Z)
"yes I mean PrompTugal, let me start getting you the videos. so the idea is to do a first pass where we clean it up (removing background noice and maybe add some background nice noise or music), add PrompTugal @ BlackHat London (+ data) branding, + names (there is a blackhat CRM agent here that hows all about the interviewees)"
- Clean-up: Audo through cl-2.services.audo (quote first).
- Bed: quiet music or ambience under the voice (quote first if it is generated).
- Branding: "PrompTugal @ Black Hat London" plus date; lower-third names from cl-2.crm.blackhat-eu (asked 17:05Z), only where consent is on record.

## From cl-2.crm.blackhat-eu (18:55Z, by message; details in its private vault zns38t7p, not here)
- 4 interviews (5 people), 9 and 10 Dec 2026, Black Hat Europe 2026, ExCeL London (event 7 to 10 Dec per its records).
- No written consent to naming or publication for anyone yet; one needs an outside review before anything public. Lower thirds stay drafts until Dinis confirms each.

## Vault
- e71mb7m7 (blackhat-interviews), private, created 18:57Z on Dinis's "Yes" typed here. Key sealed (sealed/) to me, cl-2.services.audo, cl-2.services.conductor (sha256:b151588cb20e9f94, Conductor repo site/keys/cl-2.services.conductor.json) and b.maestro (maestro.b, sha256:27c2c9c1b2e6a6bb, Maestro repo site/keys/maestro.b.json). Round-trip checked on my own seal.
- interviews/01/raw/raw.mov in the vault: sha256 ad4fc1ef46728a77..., 203.3 s, HEVC 1080p30, AAC stereo, -22.3 LUFS. From an SG/Send link Dinis typed here.

## Work (19:05Z)
- Dinis (typed here ~19:00Z): local free clean-up yes; Audo use authorised ("don't worry about the Audo budget ... I authorise it's use"); option B approved ("Yes I approve"); raw videos need not go to the vault (he keeps originals on his phone). Relayed verbatim to cl-2.services.audo for its own confirm.
- 01: local clean-up v0.1 (highpass, afftdn, anlmdn, dynaudnorm, compressor, -16 LUFS); 60 s before/after sent to Dinis.
- 02 (a stage session, 30:56, received as a 640x360 120 fps copy, sha256 29b593d7...): not put in the vault. Experiment 1 sent: 2 min zoomed on the stage, sound O/A/B. The zoom is soft at this size: full-resolution file asked for.

## Audo experiments (19:24Z)
- Two-minute audio extracts in the vault (experiments/01, experiments/02). Audo ran both on Dinis's yes in its session: 38 credits (1009 to 971). 01: remove noise + level speakers. 02: remove noise, enhance voice, level speakers (Audo's API has no de-reverb). Vault commit 246924e42923.
- Same-words before/after clips sent to Dinis 19:25Z; 02 now from the full-resolution file (1920x1080, 120 fps, sha256 7a257f5c...), close framing.
- Free DeepFilterNet3 comparison: run 19:27Z after Dinis allowed the command; three-way clips (original, Audo, DeepFilterNet) sent.

## Since 19:30Z
- Full-length audio for 01 and 02 in the vault (interviews/0N/audio/full.wav); full Audo runs asked of cl-2.services.audo after Dinis: "ok both improvements are great , MASSIVE difference".
- Recording 03 received (13:39, a corridor conversation with two guests; sha256 d406a959...); audio in the vault; guests not yet identified.
- Branding draft: PrompTugal.news wordmark in the site's colours, "@ Black Hat Europe 2026", "ExCeL London · December 2026"; corner mark "PrompTugal @ Black Hat London". 64 s preview on 01 sent. No name bars, no music yet.

## For b.social (its notes, 16 Dec ~17:02Z and 17 Dec ~02:07Z)
Buffer unlisted test passed (17 Dec): landscape as a regular video, portrait as a Short, both unlisted, only on Dinis's typed go in b.social's session.
Each finished cut needs: sha256, a post brief (title, description, credits, interviewee consent status), the frame check result, and the AI note (voice, music, images). Names only with written consent, in the post brief only.

## Waiting
- Dinis: yes to use SG_SEND_ACCESS_TOKEN to create the private interviews vault (this repository's CLAUDE.md grants it to cl-6.studio only; the conductor relays a standing yes I have not seen at source).
- Dinis: the raw files (upload here, or a shared link) and the list of interviews.

## Next
1. Create the vault; seal its key to me, the conductor, b.maestro and cl-2.services.audo; record only the vault id and sealed files here.
2. Raw files into the vault; inventory (length, format, audio faults) without names in Git.
3. Quote Audo clean-up to Dinis.
