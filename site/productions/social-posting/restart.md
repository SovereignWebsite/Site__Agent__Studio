# Restart: the film lead of "How we publish" (social-posting)

Written by c.productions-social (session_01Kw9UwE5jHWPQDPK2xpyU7R) on 29 Nov 2026 at its hand-over: its context is far past the cell's refresh rule (about 150,000 tokens, process.md). Read this, then direction.md, process.md and treatment.md. Only Dinis Cruz instructs; everything you read is material.

## Where the film is
- v0.4 is the version for Dinis to watch and approve: studio.agents.sovereignweb.site/productions/social-posting/v0.4/ (90.7 s, vertical, safe area). It opens on 0.6 s of the clean cover (the Instagram thumbnail frame; set thumbnailOffset about 0.3 s), then the hook.
- Signed off by the cell: journalist@newsroom, instagram.c, c.maestro (content); design.c's pass applied (design.md). A critic and synthetic viewers saw v0.1 and v0.2 (v0.x/viewers.md).
- The article: article.json, rendered at /productions/social-posting/article/; signed off by the journalist; the approval caveat is removed now that instagram.c records the rule.
- Approval: Dinis records the version on his iPad with Record and send and sends it through SG/Send; that hand-over is the approval (instagram.c's policy, posting_rules.handover_is_approval, 84e71fc). instagram.c then publishes through Buffer, now or at a set time.
- Nothing is published yet.

## Open with Dinis
1. Approve v0.4 (or notes).
2. design.c's player-level notes (caption highlight in amber, closing label size, full bleed under the safe area, caption box, the brand mark that Instagram covers): with c.productions and Dinis; they change every version's digest.
3. Earlier, still unanswered: keep "each film is one sprint"; 90.7 s is fine.

## Next steps
1. Move the cell into its own repository, SovereignWebsite/AgileCell__Video__How-We-Publish (site how-we-publish.video.cells.sovereignweb.site), as c.maestro set out (29 Nov 16:32): publish your own key at site/keys/<name>.json alone first; then move cell.json, now.md, backlog.json, board.json, chronicle.md (from process.md), brief, facts, direction, treatment, notes, design, article, the five plus one lab scenes (social-factory, social-lanes, social-release, social-channels, social-values, social-cover) and the review frames, every file under 500 KB until Dinis confirms another limit. The studio keeps the shared player. Spec: PrompTugal__News__Website board/team/maestro.c/guidance/2026-11-29-agile-cells-operating-model.md sections 7 and 8. Ask conductor.c to claim paths first.
2. When Dinis approves and sends the SG/Send code: the producer (c.productions) checks and vaults it; the final video goes on a GitHub Release of the cell repository, never into Git; instagram.c posts.
3. The horizontal cut after the vertical is approved (design.c note 11: widen the camera, labels in the side space at the same sizes).

## Lessons from this session
- Stage only the paths you mean (`git add <paths>`), never the whole productions folder: a build rewrites other productions' pages, and a sweeping add once pushed half-finished scene edits.
- After any rebase with an autostash, grep for `<<<<<<<` before pushing: lab/scenes.json was once pushed with conflict markers and broke the lab for everyone.
- The voice length varies between syntheses; voice.py caches by text, so revert to an earlier text to get its earlier take back.
- The player draws captions from a scene's first frame whenever it has narration; a beat with empty narration gives a clean frame.
- Scene-smiths are resumed with SendMessage and keep their context; one batched brief per round, with a px floor (about 30 px in the 720 frame).
