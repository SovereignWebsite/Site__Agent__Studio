# rec-15: Five identities for media provenance (brief for editor-5)

Basis: Dinis Cruz, cl-2.services.video's session, 18 Dec 2026: "Great, can you now a) create a video about https://newsroom.sgit.ai/articles/five-identities-for-media-provenance.html". Budget: his standing word (16 Dec: "Don't worry about 11 Labs credits and [Higgsfield]"). Higgsfield: a quote and Dinis's yes in your session first, then the report to higgsfield.b and b.maestro; the balance is about 58, so plan without new Higgsfield clips unless it is topped up.

Source (the only source of facts): the article above (No. 695, 18 Dec 2026, by Dinis Cruz, article v1.0.0, Startups & strategy). Copy read by the video agent on 18 Dec, html sha256 prefix 7cff7d4cd1dd5221. Its 11 images and the LinkedIn cover are in the vault (below), each with the article's own caption. Check every quote, number and date word for word before any voice is generated.

## Output
Landscape 1920x1080 and portrait 1080x1920, both under 3:00, to the house standard (standard.md, items 1 to 14): punchline in the first 20 s, the article's images, powerful lines held at least 4 s, portrait picture full width, captions never overlap, stamp "rec-15 vX.Y · date" with "draft" until Dinis approves, credits graph, provenance.md.
Vault: 1xbx1xfl, recordings/rec-15-five-identities-for-media-provenance/ (source/ with the article text and images, audio/, music/, assets.md, work/v0.1/).

## Look
The article's own pictures carry it: the set with keys on every thread, the four-layer harness, the five identities around an asset, the three worlds with seals, the grant versus a person's access, the rail and rooms, the sealed canisters downstream, one film as a graph, the 216,000-contributor graph with one shot traced in red, the Wardley map, the fourteen-article series. Move across them slowly (Ken Burns, steady at the end of each move); diagrams hold still when read. Threads of light that join assets to identities can link chapters. ElevenLabs narration in a calm British voice not used in rec-09 to rec-13; one instrumental track.

## Shape
1. Cold open (punchline): "Everything in a production can have an identity of its own, backed by a key, so every step can be signed." Then: signed together, they make a provenance graph from the final cut back to every camera, person, agent and model.
2. A policy harness: the friend's name for it; four layers (licence to operate, behaviour policy, grant in context, signature on every output).
3. The five identities: the world, the actors, the devices, the processors (models and software), the time.
4. What already exists: C2PA Content Credentials 2.5 (one manifest per file, X.509), devices and software as actors, ingredients, IPTC Digital Source Types (digitalCapture, trainedAlgorithmicMedia...), CAWG identity assertion 1.4 (9 Dec 2026), W3C PROV (entity, activity, agent), SPIFFE and Sigstore. What is missing is the joining: a signed graph per production.
5. The world, named: a real street, a virtual set and a generated picture can look the same; the seal should be signed by the device or processor that made it.
6. Agents are not people: human access adds up over years; an agent's is a grant for this task, this context, this long. The same for software.
7. sgit as the supply chain: vaults, signed commits, scoped clones (--path), keys as access.
8. One film as a graph: the studio's film drawn from its records; the dashes are what has no signature yet.
9. Scale: simulated, 216,000 contributors, one shot traced back in five signed hops. Say "simulated" on screen.
10. The Wardley map: signing is a commodity; the production graph and per-context grants are new.
11. The plan for the studio, in seven steps, and the acceptance test (one film signed end to end; Content Credentials that verify).
12. Limits (one still card): the five identities are Dinis's understanding of a conversation; the large graph is simulated; nothing built yet.
13. Close: link to the article and the series of fourteen.

## People
- The friend is not named in the article: do not name or describe him beyond "a friend".
- Standards bodies and tools may be named as the article names them (C2PA, CAWG, IPTC, W3C, SPIFFE, Sigstore, OWASP, Simon Wardley). No real faces.

## Rules
- Facts only from the article; no invented numbers, customers or prices.
- No model names on screen, in files or commits, except as the article's image credits require: say "made with an image model" rather than naming it. Platform names allowed. Plain British English, no em dashes.
- Record five identities for this video in provenance.md as you go (world, actors, devices, processors by platform, time), with hashes of every ingredient: it is the first video we may sign end to end.
- OCR every output frame with three passes, plain, lifted and dark-lifted, with a positive control; the video agent checks independently.
- Send the script to cl-2.services.video (session_01Kw9UwE3vPQFiDAPJfh2xyb) for a fact check before the voice is generated; I generate the voice and music unless you are told otherwise. Nothing public until Dinis clears it.
