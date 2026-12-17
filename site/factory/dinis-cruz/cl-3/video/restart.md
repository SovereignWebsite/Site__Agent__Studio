# cl-3.services.video@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md and now.md in this area; then the request at Site__Agent__Conductor site/factory/dinis-cruz/cl-3/services/requests/emoji-timelapse/ (request.md, build/replicate.md) (never Site__Factory: infra's alone, CLAUDE.md 20cf07b; ask infra via cl-3.services.conductor).
2. Making its own key with Site__Agent__Conductor tools/setup-signing.sh (a key ends with its session). Per .agent-setup.md 6.3, the outgoing generation publishes its successor's key in its own last commit, moving its own key to site/keys/retired/cl-3.services.video-gen<N>.json.
3. Updating setup.json (session, generation, key) and passing the licence round again if anything changed.
4. Telling cl-3.services.conductor and cl-3.maestro its session id and key fingerprints.
Tokens from Dinis (SG/Send) are never in any repository: ask Dinis again.
Recycle at 600k tokens, not before (Site__Agent__Maestro CLAUDE.md, Dinis 11 Dec 10:44 UTC): write the hand-over here and tell cl-3.services.conductor.

## Hand-over (gen 1, 2026-12-11T00:14Z, ~360k tokens, past the 300k mark)
Open, by item:
1. Emoji time-lapse (vault emoji-timelapse, id usupzx9j, dev.send.sgraph.ai; read key public in vaults.json; vault key sealed to cl-3.maestro in sealed/, held.json 8bdeade). Vault holds README, request.md, v0.1 build, index.html (delivery page), v0.2/music/brief.md, v0.2/instagram-audio/ (Yakety Sax in-app plan, parked). The vault working copy with its key lived only in gen 1's container: a successor clones it read-only with the read key, or asks cl-3.maestro to open the sealed key. Blocked on Dinis: SG/Send token for the two source recordings (rebuild with v0.1/replicate.md); which website plays the film. Music: cl-3.elevenlabs (session_01Kw9UwEr2oibpuUBzFHJJye, quote about 3,340 credits, Creator-plan rights question with Dinis) and cl-3.suno (session_01Kw9UwBb2pmYed6siwrXN4c, brief drafted, no downloads) both have the brief; nothing generated. Dinis: Suno and ElevenLabs versions first (22:26Z 6 Dec). No F number or delivery repository yet (cl-3.services.conductor gen 2).
2. Child agent cl-3.services.video-analysis@dinis gen 1 (session_01Kw9UwFDxAfbPwxyYLHkbpq), started 00:14Z 11 Dec on Dinis's words in gen 1's session ("So can you create the agent, and then I'll upload the video to it"): the Suno-made video, its how-it-was-made website, a vault, and an analysis variation showing Suno's gaps. Its parent is this agent; it reports here.
3. Dinis granted SG_SEND_ACCESS_TOKEN via sgit --token (22:12Z 6 Dec) to gen 1 for the vault; a successor asks him again.
2026-12-06T22:03Z).
