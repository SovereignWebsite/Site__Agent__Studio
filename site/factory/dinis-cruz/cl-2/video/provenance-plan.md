# Provenance for our videos: the plan on account B

Basis: Dinis Cruz, in cl-2.services.video's session, 18 Dec 2026: "Let's do this here on this account", after the article "A policy harness for media, five identities for everything in a production" (newsroom No. 695). The article's seven steps, applied to the F-0041 video line.

## The seven steps, for us

1. Inventory. Each video's provenance.md lists its five identities: world (IPTC digital source type per asset), actors (Dinis, the lead agent, the editor, other agents, each with its published key), devices (the containers, Dinis's recordings), processors (platform plus an opaque id; no model names until Dinis decides), time (each yes, each step).
2. Sign every asset. After my three-pass check, I write provenance-manifest.json (every file with sha256, stage, platform, job id) and sign it with my key (sgit pki sign). Editors sign their own stage manifests later.
3. Draw the graph. prov.json (W3C PROV) and graph.svg in the delivery repository, videos/<rec>/provenance/.
4. Sign the approval. Today Dinis's yes is his typed words, quoted verbatim. Open: does he sign approvals with his own key?
5. Content Credentials. A C2PA manifest embedded in the final MP4: actions with IPTC source types, ingredients, the five identities as an assertion. Test certificate now; a trusted certificate is Dinis's decision.
6. Third parties. Suno, ElevenLabs and Higgsfield outputs are ingredients with job id and hash; their own credentials are kept when they come with any.
7. Scale. Later: the whole F-0041 line (14 videos) as one graph, traced from any posted video back to its sources.

## Done

- rec-14, signed after the fact (delivery repo 0868410, videos/rec-14-os-baleeiros-do-pico/provenance/): 69 assets hashed, manifest signed and verified, PROV graph, Content Credentials embedded in a copy of v1.0 and read back as valid but untrusted (test certificate).

## Next

- rec-15, signed from the brief on (editor-5 records the five identities as it works).
- Then every new video, and the live ones on request.

## Questions for Dinis

1. Whose certificate for trusted Content Credentials (test only until then)?
2. Do you sign approvals with your own key?
3. Model identities: our rule keeps model names out of pushed files; opaque ids for now. Lift the rule for provenance records?
4. Should the posted files carry the credentials from now on?
