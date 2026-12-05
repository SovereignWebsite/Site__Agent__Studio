# Checks: film 2

What each version passed, as recorded in this repository. Sources: data-centres/restart.md (log), data-centres/fact-check.md, film2/posting-copy.md, office/audience-panel/reports/. Paths are under site/productions/ unless they start with tools/.

## Site checks (tools/check.sh)

tools/check.sh runs the checks the Pages deploy runs: build, link previews, quality, HTML validity and, without --fast, accessibility (its header).

| Version | Run recorded |
|---|---|
| v0.1 | failed on dev, 30 Nov: a hand-written v0.1/index.html had no link-preview tags; fixed in 83f7e93 (page deleted, film registered the build.py way). Rule since: run check.sh before every push (restart.md) |
| v0.2 to v0.4 | not recorded per version in restart.md |
| v0.5, v0.6 | not recorded in restart.md or the commit messages (65d6b06, c115154) |

To do: run `bash tools/check.sh` on the recorded versions and note the result here.

## Fact check

data-centres/fact-check.md: sources read 30 Nov 2026, before any script; checked by the story editor (journalist@newsroom), 30 Nov 2026, with the agreed line in his wording.

## Reviewers and their passes

| Version | design.c | Creative director | Audience panel | Story editor |
|---|---|---|---|---|
| Frame 0 (dc-cover v8) | passed | passed | passed, six checks, Gen Z 3 of 4 (reviews/film2-cover-panel*.md) | |
| Scenes and v0.1 | notes | notes | notes (reports/2026-11-30-datacentres-film2-scenes-read.md) | rulings: no house count; "flat out" |
| v0.2 | keep every scene; player fixes | keep every scene; player fixes | second read with voice (reports/...-film2-v02-read.md) | beat 5 must not read as code powering the town |
| v0.3 | passed | passed on player 3, frame 0 clean | 3 of 4 "fair enough" | passed, his words apart |
| v0.4 | passed (19:58) | passed (19:58) | notes applied (reports/...-film2-v04-read.md) | |
| v0.5, v0.6 | passed (20:45) | passed (20:45) | passed (20:45; reports/...-film2-v05-read.md) | words signed off (20:45) |

The version pages' signed review blocks are empty: film2/v0.5/reviews.json and v0.6/reviews.json are []. The passes above are recorded in restart.md, not signed against the manifest digest: to do, if the Factory needs signed reviews.

## Words and posting copy (story editor, journalist@newsroom)

- Treatment v2.2: words signed off; ruling that the picture is a comparison, never a transfer (restart.md, "State").
- Word rulings sent to Dinis Cruz: beat 2 and beat 6 lines; (b) untrue of chatbots, (c2) recommended. Dinis Cruz chose (c2) (20:45).
- Posting copy (Instagram, Shorts from v0.5; LinkedIn from v0.6): signed off 30 Nov (film2/posting-copy.md header; commit 375bc51).
- Publishing conditions he set (restart.md): the published file is Dinis Cruz's recording; the sources page exists first with every source, the arithmetic, both articles and the ceiling caveat (an interruptible connection, so "flat out" is a ceiling). Patterson et al. stays out until someone reads the paper.

## Sources page

https://studio.agents.sovereignweb.site/productions/data-centres/ , built by build.py from data-centres/page.json. Checked live 30 Nov, 19:58: 27 headings, 12 list items, 81 links; updated for v0.5 and v0.6 the same evening (restart.md; page.json, 59557c2).

## Approval

Dinis Cruz's recording of each version is his approval (his rule). A formal sign-off.json is to do (result.md).
