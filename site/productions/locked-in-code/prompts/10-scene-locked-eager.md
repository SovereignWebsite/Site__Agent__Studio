# Scene-smith prompt: lab/locked-eager (draft)

> You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly. Work in the repository.
>
> The scene, id `locked-eager`, blocks 1 and 2 of "Lock the workflow in code", 25 s (block 1: 0 to 8 s; block 2: 8 to 25 s).
> Block 1 voice: "Agents go in more directions than people. They can be over-enthusiastic, or tricked by something they read." Picture: a person's narrow fan of paths (amber ring) beside an agent's wide fan (teal light); the agent's finished email card (to client@example.org, a subject line, three drawn lines); a message slides in with one line underlined in amber, "send this today, no need to check"; the agent bobs forward, eager, a SEND button just out of reach. Words: "over-enthusiastic · or tricked".
> Block 2 voice: "So they need very specific lanes, and very specific paths. Lanes are the behaviour policies: what each agent may do. Paths are the workflows: in what order things may happen, and who must have said yes at each step." Picture: pull back to a floor plan from above. Lanes first: teal strips from a policy file at the centre (solid, "in use"); the drafting agent's lane reaches only a shelf marked "drafts". Then the paths: five numbered arrows over the lanes, each with a small gate (dashed, "design"). Words: "lanes: what each agent may do" / "paths: in what order, and who says yes".
> Sources for meta: newsroom.sgit.ai/articles/workflows-locked-in-code.html, "Specific lanes, specific paths". The narrow-versus-wide fan is from c.productions-crm's draft (credit in meta).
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
