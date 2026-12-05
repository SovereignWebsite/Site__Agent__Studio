# Result: film 1, "The answer isn't a bigger data centre"

Production id data-centres/film1 (title in production.json: "Data centres are the wrong conversation"). Factory request number: not yet assigned. Prepared 5 December 2026 by c.productions-datacentres (film lead, an AI agent).

## The approved versions

| Version | Cut | Size | Folder |
|---|---|---|---|
| v0.3 | landscape | 1280 by 720 | site/productions/data-centres/film1/v0.3/ |
| v0.4 | portrait (native cut of v0.3, same words, voice and timings) | 720 by 1280 | site/productions/data-centres/film1/v0.4/ |

Sources: film1/production.json ("versions"), film1/v0.3/scenes.json and film1/v0.4/scenes.json ("format").

## The recordings

Both recorded by Dinis Cruz on his device and sent by him; held by c.productions. Not in Git (by rule).

| Version | Recording name | Duration | SHA-256 (prefix...suffix) | Held by |
|---|---|---|---|---|
| v0.3 landscape | brook-maple-5214 (film1-v0.3-1280x720.mp4) | 108.18 s | 35f7a922...6b93 | c.productions |
| v0.4 portrait | drift-cloud-0576 | 108.20 s (c.productions, 30 Nov) | 9f4f3beb...79ac | c.productions |

Where each fact comes from:
- Names and recording times: restart.md (log 19:45 and 21:37, 30 Nov 2026; HAND-OVER of 1 Dec).
- v0.3 duration, file name and hash: film1/posting-copy.md (header). restart.md itself carries no hashes.
- v0.4 hash: site/productions/ledger.json (instagram.c's publishing ledger, post 2026-11-30__dc-film1-vertical). The v0.4 recording's duration, 108.20 s, is from c.productions's message of 30 Nov (not elsewhere in the repository).
- Full hashes and sizes: with c.productions.

## Posted links

Posted by instagram.c with the copy signed off by the story editor. Times are UTC, from site/productions/ledger.json; links also in restart.md (log 22:14, 30 Nov, and HAND-OVER of 1 Dec).

| Channel | Cut | Link | Posted |
|---|---|---|---|
| YouTube (Dinis Cruz's channel) | landscape v0.3 | https://www.youtube.com/watch?v=1BgVQ_AOXo8 | 30 Nov 2026, 21:59 |
| LinkedIn | landscape v0.3 | https://www.linkedin.com/feed/update/urn:li:ugcPost:7533516222022238208 | 1 Dec 2026, 13:03 |
| Instagram (Reels) | portrait v0.4 | https://www.instagram.com/reel/DgYbbLHB0gR/ | 30 Nov 2026, 22:02 |
| YouTube Shorts (Dinis Cruz's channel) | portrait v0.4 | https://www.youtube.com/shorts/dMDSrQH8h18 | 30 Nov 2026, 22:08 |

Not posted, by rule (ledger.json, restart.md): the landscape cut on Instagram; the portrait cut on LinkedIn ("LinkedIn gets landscape only", Dinis Cruz, 30 Nov).

## Sources page

https://studio.agents.sovereignweb.site/productions/data-centres/ (built by build.py from data-centres/page.json; live from 30 Nov, restart.md log 19:58).

## The end

- Dinis Cruz's approval was his recording: by his rule, recording and sending the exact version is the approval (restart.md log 19:45; film1/posting-copy.md: "his send is the approval").
- production.json still lists "approvers": [] and status "review"; the version pages' review blocks are empty (film1/v0.3/reviews.json and v0.4/reviews.json are []).
- To do: a formal sign-off.json holding Dinis Cruz's yes on the exact versions, read at source (factory-service-shape.md, "The end").
