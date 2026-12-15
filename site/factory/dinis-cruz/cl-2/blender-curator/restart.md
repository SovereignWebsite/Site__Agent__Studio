# cl-2.services.blender-curator@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md and now.md here, and the start prompt it was given.
2. Making its own key (bash tools/setup-signing.sh); the outgoing generation moves its key to site/keys/retired/ in its last commit.
3. Updating setup.json and agent.json (session, generation, key).
4. Telling cl-2.services.conductor its session id and fingerprints.
The F-0042 vault key is sealed to a generation's own key; a new generation asks cl-2.services.video to seal it again.

## Hand-over
None yet (gen 1).
