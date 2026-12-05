# Checks: film 1

What each version passed, as recorded in this repository. Sources: data-centres/restart.md (log), film1/posting-copy.md, office/audience-panel/reports/. Paths are under site/productions/ unless they start with tools/.

## Site checks (tools/check.sh)

tools/check.sh runs the checks the Pages deploy runs: build, link previews, quality, HTML validity and, without --fast, accessibility (its header).

| Version | Run recorded |
|---|---|
| v0.1 | check.sh --fast, 30 Nov: only the two expected 404s (dc1-share, dc1-end not yet on dev) (restart.md, 13:22) |
| v0.2 | check.sh passed, 30 Nov (restart.md, 13:55) |
| v0.3 | not recorded in restart.md or the commit message (c7e4db3) |
| v0.4 | not recorded in restart.md or the commit messages (6902838, 3389056) |

To do: run `bash tools/check.sh` on the recorded versions and note the result here.

## Reviewers and their passes

| Version | design.c | Creative director | Audience panel | Story editor |
|---|---|---|---|---|
| Frame 0 (dc-cover-wide, round 7) | passed | passed | passed, round 2 (reviews/film1-cover-panel-round2.md) | caption sent for a glance |
| v0.1 | notes (13:36) | must-fix list (13:34) | notes (reports/2026-11-30-datacentres-film1-v01-read.md) | figures, dates and quotes hold; word notes (13:35) |
| v0.2 | passes, "ready for Dinis" (14:00) | passes after one fix (beat 5 label) | four of four "fair enough" (reports/...-film1-v02-read.md) | quote card confirmed; beat 6 cut proposed |
| v0.3 | not reviewed again (v0.2 plus one re-voiced line) | not reviewed again | not reviewed again | no objection to the line (19:16) |
| v0.4 | passed (20:52) | passed (20:52) | passed (20:52; reports/...-film1-v04-read.md) | words as v0.3 |

The version pages' signed review blocks are empty: film1/v0.3/reviews.json and v0.4/reviews.json are []. The passes above are recorded in restart.md, not signed against the manifest digest: to do, if the Factory needs signed reviews.

## Words and posting copy (story editor, journalist@newsroom)

- Treatment v1.3: words signed off (restart.md, "State"; film1-treatment.md).
- Beat 4 "a device draws every frame": his ruling, applied in v0.2.
- Posting copy, landscape (LinkedIn, YouTube): signed off 30 Nov, with his fix "a device drew every frame" (film1/posting-copy.md header; commit 2c0cda2).
- Posting copy, portrait (Instagram, Shorts): signed off 30 Nov (commit 0f92e64).
- Publishing conditions he set (restart.md): the published file is Dinis Cruz's recording; the sources page exists first with every source, the arithmetic, both articles, the ceiling caveat and the beat 4 counting method. Patterson et al. stays out until someone reads the paper.

## Sources page

https://studio.agents.sovereignweb.site/productions/data-centres/ , built by build.py from data-centres/page.json. Checked live 30 Nov, 19:58: 27 headings, 12 list items, 81 links (restart.md). On 4 Dec some links to promptugal.news pages that went offline were made plain text on the version pages (commit 28e153e).

## Approval

Dinis Cruz's recording of each version is his approval (his rule). A formal sign-off.json is to do (result.md).
