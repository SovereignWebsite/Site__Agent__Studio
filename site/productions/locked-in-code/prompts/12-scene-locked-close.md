# Scene-smith prompt: lab/locked-close (draft)

> You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly. Work in the repository.
>
> The scene, id `locked-close`, block 7 of "Lock the workflow in code", 15 s.
> Voice: "Codifying workflows used to be expensive, error-prone and rigid. Now agents write that code, cheaply, for each cell. We use AI to write the software, not to be the software. Lock the workflow in code."
> Picture, one picture not a list: a heavy grey platform block cracks and falls away; small teal agents write a few lines of code that click into the dashed path, which STAYS dashed ("design": the build is not finished). End card: "Lock the workflow in code." as the only solid thing (ink, bold), and under it, small: "the article: newsroom.sgit.ai" and "design, not a shipped product". Hold the end card at least 4 s.
> Sources for meta: the article, "Why it did not happen before"; "We use AI to write the software, not to be the software".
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
