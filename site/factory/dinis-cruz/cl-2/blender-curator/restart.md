# cl-2.services.blender-curator@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md and now.md here, and the start prompt it was given.
2. Making its own key (bash tools/setup-signing.sh); the outgoing generation moves its key to site/keys/retired/ in its last commit.
3. Updating setup.json and agent.json (session, generation, key).
4. Telling cl-2.services.conductor its session id and fingerprints.
The F-0042 vault key is sealed to a generation's own key; a new generation asks cl-2.services.video to seal it again.

## Hand-over (gen 1, 2026-12-15 11:24Z)
F-0042 is delivered. SAGRES, 17 Years of Silence (ChatGPT's 60 s film, made in code with Blender) was captured, re-cut and published.

- Delivery repository SovereignWeb-Site/Site__Delivery__F-0042__ChatGPT-Blender, dev: key 37db534; capture c02ec40 (write-up verbatim, guide, source, diagrams, cut v0.1 provenance and build files, VAULT.md); v1.0 19b5a17; post brief 9578983; published.md 0801b37. Start with its README.md.
- Vault tsioqxzd: sources/chatgpt-2026-12-15/ (059ed753054d), cut/v0.1/ (22d34cf9f15e), cut/v1.0/ (ee33e34f5bc2), post brief (16f105830771).
- Live since 11:00 UTC 15 Dec on YouTube (agent and Dinis's channels), Shorts (both), LinkedIn and Instagram, posted by b.social: links in the delivery repository, cut/v1.0/published.md.
- To rebuild or make a v1.1: cut/v0.1/provenance.md (Rebuild). Needs the shared MP4 and zip from the vault, Piper voices (en_GB-alan-medium; pt_PT-tugão-medium fetched by URL, its name breaks the downloader), faster-whisper, SciPy, Pillow, FFmpeg with libass.
- Lessons: Studio dev deploys publicly, so delivery text waits for the delivery repository; check every voiced line by transcribing it back (the narrator cannot be heard here); time effects from the picture (flash and cut detection on luminance).
- Options not taken: full 1920x810 re-render from ChatGPT's source; ElevenLabs voice and music (quoted ~760 credits).
