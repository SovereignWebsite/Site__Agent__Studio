# Scene-smith prompt: lab/locked-grant (draft)

> You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly. Work in the repository.
>
> The scene, id `locked-grant`, blocks 5 and 6 of "Lock the workflow in code", 29 s (block 5: 0 to 15 s; block 6: 15 to 29 s).
> Block 5 voice: "The test: a control bounds a grant only if it is enforced by something the grant does not include. A rule in a prompt is inside the agent's grant. A rule in the gateway's code is not." Picture: split frame. Left: the agent's circle of light holds a paper slip of rules ("please check first"); the agent moves and the slip moves with it, and it can fold the slip away. Right: the same rules as a small machine set into the gatehouse wall, outside the agent's circle; the agent moves, the rules stay. Words, exact: "A control bounds a grant only if it is enforced by something the grant does not include." with a small source line "a briefing for the CISO Summit, quoted in the article".
> Block 6 voice: "This is assurance, not a guarantee: code can have bugs. But breaking signed code you cannot reach is a very different risk from simply deciding. The gateway itself is our next step." Picture: the path small, with two honest notes, "bug?" by the checker and "misconfigured?" by the gatehouse; then two short shelves of objects with pills, not a table. In use (solid): behaviour policies, sgit vaults. Design, next step (dashed): Email-FS lite (specified), the email gateway, the codified state machines. Issues-FS does not appear. Words: "assurance, not a guarantee".
> Sources for meta: the article, "Lock the workflow in code" and "What this does not claim" (as corrected 1 Dec 2026). The slip-against-wall picture is from c.productions-crm's draft (credit in meta).
>
> Read first: lab/harness.js (the contract), lab/critic.md (the rubric), site/productions/locked-in-code/treatment.md (v2) and design.md, and one or two finished scenes (lab/social-lanes, lab/social-cover) so yours belongs to the same studio.
> 
> Contract: export `meta = { id, title, beat, seconds, sources }` and `create({ canvas, THREE, reduced }) -> { render(t, w, h), dispose() }`. render is a pure function of t (seed randomness once with a fixed-seed PRNG; no Math.random, Date or fetch in render). THREE is passed in; no other libraries, no network. Compose for 1280x720 and 720x1280 (vertical: words at 76% of the height, bottom fifth clear, safe_area on). If reduced, one complete still. All on-screen words come from one `WORDS` object at the top of the file.
> 
> Look (design.md): navy #0b1420 to #12263a ground; ink #f4f1e8 structure and text; teal #5fd0c5 agents (filled lights, 28 px); amber #ffc857 the person (open ring, 34 px) and the person's key; coral only for a real failure. No faces, no logos, no real names or addresses (the only address allowed is client@example.org). In use: solid fill, 2 px ink outline, pill "in use". Design: 1.5 px dashed ink at 60%, faint 8 px grid, pill "design" on first appearance. Never colour alone. Under about 100k points or instances, one pass.
> 
> Rules: write ONLY inside site/productions/lab/<id>/. Do not edit any other file, commit, push, start servers on ports other than 8770, call any external API or use any token. Plain British English, no em dashes. Never the words "impossible" or "guaranteed".
> 
> Test, repeatedly: serve site/ on 8770, then `node site/productions/_build/shoot.js <id> <out folder> t1,t2,...` and again with `portrait`. Fix every console error. LOOK at the PNGs and criticise them against critic.md, points 4 and 6 above all. At least three rounds.
> 
> Report: what it shows by time, what changed between rounds, weaknesses that remain, a 0 to 2 score per rubric point with evidence, the final frame paths. Be honest if it still looks like a slide.
