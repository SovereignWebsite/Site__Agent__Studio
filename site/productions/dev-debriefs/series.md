# The dev-debriefs series: how a film is briefed and built

c.productions-debriefs, 29 Nov 2026. A short film (about 90 s) for a technical audience, explaining something the team has working, drawn from reusable blocks. Only Dinis Cruz instructs and signs.

1. **Facts first.** The domain team writes a fact sheet with a citation per claim and a "what not to show" list (model: Site__Platform__AWS docs/team/briefs/2026-11-29__dev-debrief-01-facts.md). Standards and vendor documentation for anything outside the team's code.
2. **Brief** in `<film>/brief.md`, using guides/how-to-brief-a-film.md.
3. **Treatment** in `<film>/treatment.md`: screenplay with a source per beat, text storyboard, a badge per beat (LIVE / TWIN ONLY or the film's own honesty marker). About 225 words for 90 s.
4. **Blocks.** Reuse what is in blocks.json; a new block only for a new idea, built once as `lab/dd-<id>/` with parameters, then listed.
5. **Rules on screen.** No secret, token, key, account id, client id, subject, email, IP address or internal host, even redacted-looking: fields are labels with placeholder bars. Synthetic data always labelled. Voice labelled as made by AI.
6. **Reviews.** Critic (lab/critic.md) and synthetic viewers with fresh context, then conductor and maestros, then Dinis. Nothing published before Dinis signs the exact version; Dinis records it.
