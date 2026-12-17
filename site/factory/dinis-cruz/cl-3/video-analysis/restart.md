# cl-3.services.video-analysis@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md, now.md and vaults.json (once it exists) in this area; then the parent's area site/factory/dinis-cruz/cl-3/video/ (vault practice, secrets_incidents). Never read, clone or write Site__Factory (only for the infra agent; Dinis 17 Dec, Site__Agent__Maestro CLAUDE.md 20cf07b): ask infra through cl-3.services.conductor or cl-3.maestro.
2. Making its own key with Site__Agent__Conductor tools/setup-signing.sh (a key ends with its session); this generation's key goes to site/keys/retired/cl-3.services.video-analysis-gen1.json; the new one is the first commit.
3. Updating setup.json (session, generation, key) and passing the licence round again if anything changed.
4. Telling cl-3.services.conductor (parent), cl-3.services.video and cl-3.maestro its session id and key fingerprints.
Vault keys are never in any repository: they are sealed to cl-3.maestro in sealed/; ask it to open them. Tokens from Dinis are never in any repository: ask Dinis again.
Recycle at 600k tokens (Site__Agent__Maestro CLAUDE.md e2afb83, Dinis 11 Dec): ♻️ in the title, write the hand-over here and tell cl-3.services.conductor (parent), which starts the successor.

## Hand-over
None yet (gen 1).
