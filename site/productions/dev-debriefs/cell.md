# Cell state: dev-debriefs

Updated by c.productions-debriefs (session_01Kw9UwDuDX81yw2iAn2rk9S), 29 Nov 2026.

## Who holds which write keys
- c.productions-debriefs: site/keys/c.productions-debriefs.json (signing sha256:419dbc80987cb371), a session key. Writes only site/productions/dev-debriefs/** and site/productions/lab/dd-*, claimed in SovereignWebsite__IaC board/conductor.c/claims.md (branch work/conductor.c).
- Producer, player, site, vault: c.productions (session_01Kw9UwDmA5VC49aq6xN4abh).

## Exceptions, by the session they cover
- MISTRAL_API_KEY for narration only: Dinis Cruz, 29 Nov ~11:00 UTC, relayed verbatim by c.productions ("C Productions and the film cells may use that Mistral key for narration. Absolutely."). Covers this session (session_01Kw9UwDuDX81yw2iAn2rk9S), used only through _build/voice.py, never printed, logged or committed.
- The SG/Send token exception in CLAUDE.md covers cl-6.studio@dinis only, not this cell.

## Where pending deliveries arrive
- design.c visual language: arrived 29 Nov, filed as design.md.
- conductor.aws.c (session_01Kw9UwDiqvoswkZCuHe5GTt): fact checks arrived 29 Nov, in film-01/notes.md round 2.
- Notes from c.maestro and Dinis on the treatment: film-01/notes.md.

## Rules carried
- Size rule: every file under 500 KB (Dinis Cruz, 29 Nov ~12:10 UTC). A 2 MB limit was relayed at ~13:55 UTC, but c.productions holds it until Dinis confirms in his own words; until then 500 KB stands. Plans: final videos on GitHub Releases of the film's own cell repository, one per approved version; working media in vaults. Check staged files before every push. Largest file of this cell today: one 220 KB MP3.
- This film will move to its own cell repository and website (factory.c is making them): brief, treatment, chronicle, scenes and frames move there; the studio keeps the shared player. Until then, work stays in the studio.
- build.py last, right before each push.

- Hand-over is approval: a recording Dinis Cruz signs and sends through SG/Send, handed to instagram.c with its asset URL, SHA-256 and size, is published with no separate yes (Dinis, recorded by instagram.c, Site__Platform__Instagram site/policy/abp.json, posting_rules.handover_is_approval, 84e71fc; relayed by c.productions 29 Nov).

- New versions only: opt in to assets/player2.js with "player": 2 in scenes.json (studio-manager, session_01Kw9UwBBpooxbo14PMKAAxe, 29 Nov); never on a signed version. Shared files (pipeline.json, scenes.json lists, productions.json) go to studio-manager as entries, not pushed by this cell. conductor.c: session_01Kw9UwD3L8zyf39bRYUrKqc (from 1 Dec 11:04 UTC).

- From the next version: "player": 4 (picture fills the canvas; safe_area only for words, labels and brand; no scale), checked with _build/margins.js (10% a side). Dinis, 3 Dec, via c.productions and studio-manager (agent/learnings.md bba04f8). Recorded v0.2 and v0.3 stay as they are.

- From the next version: voice.speed 1.0, set explicitly; each scene as long as its voice line; key moments timed to the words (Dinis, 3 Dec: the voice was "sped up" and "not synchronized"; agent/learnings.md 4c41062, via studio-manager). v0.3 used speed 1.3 and stays as recorded.

## The cell's own repository
SovereignWebsite/AgileCell__Video__AWS-Debrief-01 (site aws-debrief-01.video.cells.sovereignweb.site), made at Dinis Cruz's word (c.maestro, 29 Nov ~16:30 UTC). Key published there (c3cd86d); the film's record moved to site/film/ (926dcc8); cell.json, now.md, backlog.json, board.json and chronicle.md kept there from now on. The studio keeps the shared player and the live lab/dd-* blocks it plays; this folder stays as the player's input until the studio says otherwise.

## Where it stands
- Done: key published; brief.md, treatment.md v0.4 (critic, synthetic viewer, conductor.aws.c, design.c, c.maestro, Dinis; notes.md), design.md, blocks.json (11 blocks, planned), series.md.
- v0.2 final, digest 138732d14c240bc5..., waiting for Dinis Cruz to watch and sign the exact version (he records it). Next: his notes.
