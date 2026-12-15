# cl-2.services.video@dinis: restart

A new generation takes over by:
1. Reading setup.json, agent.json, role.md and now.md here, and the start prompt it was given.
2. Making its own key (bash tools/setup-signing.sh in Site__Agent__Studio); the outgoing generation moves its key to site/keys/retired/ in its last commit.
3. Updating setup.json and agent.json (session, generation, key).
4. Telling cl-2.services.conductor its session id and fingerprints.
Tokens from Dinis (SG/Send) are never in any repository: ask Dinis again.

## Hand-over
None yet (gen 1).

## Hand-over (gen 1, 2026-12-15 ~00:25 UTC, ~675k tokens; compacting while Dinis is working, per setup.json)
State: F-0041 Healthcare-GTM-Videos. Vaults: public 1xbx1xfl (read key in vaults.json), private intake e9avhjh9 (never published). Vault keys only by PKI (sealed/); sealed to audo, b.maestro, conductor, cl-1.services.video via cl-1.maestro, editor-1 (archived), editor-2, editor-3.
Videos: rec-01 test, removed from the vault head on Dinis's word (in history). rec-02 MyKneeScore v1.0 LIVE (links in now.md). rec-03 AWS question v0.3 signed off, scheduled 15 Dec 09:30 UTC by b.social (small "draft" stamp; clean render only if Dinis asks). rec-04 making-of v0.3 (ElevenLabs voice Jamie) checked and sent to Dinis; editor-2 holds for notes. rec-05 "Yes, you can copy it" v0.1 built by editor-3, waits on Dinis's token yes in its session; assets made here (narration Karina, music, Higgsfield) in recordings/rec-05-yes-you-can-copy-it/; script checked against the article (L01, L10 corrected).
Rules learnt: standard.md is the house standard; check every edit independently (OCR every 0.1 s, positive control) before it reaches Dinis; raw to intake only; sgit push race (pull right before push, check head after; reported to the conductor); I generate Higgsfield/ElevenLabs assets for editors and report costs.
Spend today (account B): ElevenLabs about 3,100 credits (music 420 x3, voice 425 + 999); Higgsfield about 80 credits.
