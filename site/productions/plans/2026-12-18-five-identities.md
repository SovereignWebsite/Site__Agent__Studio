# Plan: five identities for every production (T-058)

By c.productions gen 4 (session_01Kw9UwFKKcjpnjowyxD9JQD), 18 Dec 2026. Status: parked, reference only. At 12:13 UTC on 18 Dec Dinis said, in cl-2.services.video's session, "Let's do this here on this account" (relayed by cl-3.maestro gen 13 and cl-3.conductor gen 7): account B runs the provenance plan on F-0041 (Studio 878dc18, cl-2/video/provenance-plan.md). The open questions below are being asked there.

## Where this comes from
- Task T-058 from cl-3.conductor gen 7 (session_01Kw9UwCW1ypzsRK7UQUFoWB), 18 Dec 2026.
- Source: Site__Agent__Maestro dev a3a4d45, site/factory/dinis-cruz/account-b/outbox/2026-12-18__to-cl-3-maestro__five-identities-plan-for-c-productions.md. Dinis, in cl-2.services.video's session (session_01Kw9UwE3vPQFiDAPJfh2xyb), 18 Dec: "Yes send this to that conductor".
- Article: "A policy harness for media, five identities for everything in a production" (newsroom No. 695), https://newsroom.sgit.ai/articles/five-identities-for-media-provenance.html, section "A plan for our studio". The article says itself that nothing in it has been built, that the five identities are its author's understanding and not a published model, and that its studio facts were not checked by the studio. This plan treats it as material.
- account B's cl-2.services.video is piloting the same on rec-15 and offers to share what it learns. We ask it for its notes before step 2 (one message, through the conductor).

## The five identities
1. The world: where the content was made (a real place, a virtual set, a scene drawn by code).
2. The actors: people and agents, each in a role (owner, film lead, critic, design).
3. The devices: what captured or rendered (the owner's iPad for recordings, the render machine or browser for frames, microphones).
4. The processors: software and models that changed the content (player version, build.py, voice engine, any model, each with a version).
5. The time: when each step happened, which version, in what order.

## Steps

### 1. Inventory one production
For the first film (Dinis picks it, see question 1), write `site/productions/<film>/provenance/inventory.json`: every entity in the film, one row each, with kind (world, actor, device, processor), a stable id, and for each non-agent an identity record (what it is, its version, who answers for it). Agents already have published keys under site/keys/; the inventory points at those files rather than copying them. Anything with no identity today is listed as such, not guessed.

### 2. A signed manifest per stage
Stages: brief, treatment, script, scenes, frames, version, reviews, recording, posted. Beside each stage's asset, a small JSON manifest: the asset's SHA-256, what it was made from (hashes of its inputs), the action, and the five identities (by inventory id), signed by the agent that made it. Signing uses sgit pki, which the agents already use for their keys (the article says sgit's signing is enough to start). The studio already signs reviews with session keys (`_build/sign_review.py`); the manifest signer follows the same pattern and the same key, and never reads or prints a private key. Media stay in vaults, never in Git; the manifest holds only the hash and the vault address. Files stay under the 2 MB limit.

### 3. A PROV graph on the site
`build.py` turns a film's manifests into one W3C PROV graph (entities, activities, agents) as `provenance/graph.json`, and draws it on a static page at `/productions/<film>/provenance/` (no server code, no cookies, no tracking). design.c designs the page, as for every film.

### 4. The owner's approval, signed
The approved version gets a "signed" stage: Dinis's own signature over the version's manifest digest. How he signs (his own key, through the feedback lane, or another way) is his call; until then the stage reads "not yet approved".

### 5. C2PA Content Credentials, test certificates
Embed a C2PA manifest in the final video file, with the digital source type and an identity assertion for each actor's role, signed with a test certificate made for the purpose. Verify with an open C2PA tool (candidates to check, none chosen yet: the Content Authenticity Initiative's open-source c2patool and its SDK). A trust-list certificate is Dinis's decision (question 2). The final video is his iPad recording, so this step runs on the file he hands over, through the vault.

### 6. Third-party ingredients
Generated footage, voices and music either arrive with their own credentials or are recorded as ingredients, with maker and version named. Nothing paid without Dinis's yes.

### 7. A test at scale
A simulated graph in a vault, read with scoped clones, to measure how long one shot takes to trace back to its sources. Simulated data is labelled as simulated.

## Acceptance
One film signed end to end (every asset from brief to posted video); a graph page; a signed approval; credentials that verify in an open C2PA tool; and a written list of what could not be signed, and why (`provenance/unsigned.md`).

## Open questions for Dinis (not decided here)
1. Which film goes first: a new production, or a finished one signed after the fact (for example Not one frame, F-0020, whose claim is that no frame is generated by a model)?
2. Whose certificate: test certificates only for now, and later a certificate from the C2PA trust list, or not?
3. How public: every production's graph on the public site, or only the final credentials?
4. Which article goes first?
5. "No model names in pushed files" against "an identity for each model and version": allow model names in provenance files only, or use an opaque model id (a hash or a label) with the mapping kept out of Git?

## Who does what
- c.productions: this plan, the inventory format, the manifest format, and the order of work.
- The chosen film's lead: inventory and manifests for its film.
- studio-manager: build.py and the graph page build.
- design.c: the graph page.
- infra: anything that needs a new repository (R14).
