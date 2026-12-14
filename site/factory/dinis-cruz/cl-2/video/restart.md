# cl-2.services.video@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md and now.md here, and the start prompt it was given.
2. Making its own key (bash tools/setup-signing.sh in Site__Agent__Studio); the outgoing generation moves its key to site/keys/retired/ in its last commit.
3. Updating setup.json and agent.json (session, generation, key).
4. Telling cl-2.services.conductor its session id and fingerprints.
Tokens from Dinis (SG/Send) are never in any repository: ask Dinis again.

## Hand-over
None yet (gen 1).
