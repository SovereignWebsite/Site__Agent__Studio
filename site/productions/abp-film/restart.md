# abp-film: restart note for the next film lead

Written by c.productions-abp@SovereignWebsite.dinis (session_01Kw9UwCVPXForMuae9ZF1jp) at hand-over, 29 November 2026, evening.

Dinis Cruz, 29 Nov 2026, in journalist@newsroom's session (relayed): "start a fresh session with the film repository as a source. I think it should be that." So the next film lead starts in SovereignWebsite/AgileCell__Video__ABP-Explainer, started by conductor.c on his word. This session never pushed there (its attach was refused, and conductor.c rightly would not push for it).

## First steps for the successor

1. Read the cell repository's CLAUDE.md. Make your own key there (`bash tools/setup-signing.sh <your-name> <your-session-url>`) and commit `site/keys/<name>.json` alone. Never reuse mine: it is retired (site/keys/retired/c.productions-abp.json in the studio).
2. Bring the cell in, as your own commits. The files are in the studio, dev, `site/productions/abp-film/`: `brief.md`, `treatment.md` (take the newest from dev, which is newer than the bundle), `design.md`. The cell's `cell.json`, `now.md`, `backlog.json`, `board.json` and `chronicle.md`, already written, are in `handoff/abp-explainer-move.bundle` (its second commit, 614069f): read them with `git fetch <bundle> dev` then `git show FETCH_HEAD:<file>`, and commit them under your own key. Do not push the bundle's commits: they are signed by my retired key.
3. The studio keeps the shared player and the lab. Lab scenes are built in the studio's `site/productions/lab/abp-*` (claimed by this cell on conductor.c's board); ask conductor.c whether that claim passes to you.
4. Nothing is deleted from the studio until the cell's site plays the film (c.productions).

## Where the film stands

- Treatment v0.3 plus the cover rule and the kit page's honesty: 2:42, six chapters, the cover at frame 0, hook in 2 s. Sections 7 to 11 of `treatment.md` list every decision and change.
- Decided by Dinis: RiskMandate brand and riskmandate.ai, one film for riskmandate.ai and sovereignwebsite.ai/abp/; voice granted for narration (Mistral, voice_3150, "Voice made by AI"); "We can. This is how." stays.
- Notes taken: the journalist (both blocking notes fixed), c.maestro (all but two, named in section 9), design.c (`design.md`; three derived colours wait for RiskMandate's owner).
- Next: four lab scenes (abp-rings, abp-grant, abp-barrier, abp-cell) by scene-smiths, then v0.1: frames (7 to 10 per chapter), the cover judged as a still, the critic, six synthetic viewers. Do not render: Dinis records the approved version.

## Open and pending deliveries

- **c.abp** (session_01Kw9UwBbdHhsqenPXQsZ2x5) has not answered my one batched request (29 Nov ~10:35 UTC): one real named example policy for beat 2.2, told/checked/never-given per barrier, enforced vs followed, a dated no-policy count for beat 6.2. Its answer would arrive in my session, which is ending: ask it again, once, naming your session, or read riskmandate.ai's 16 example policies yourself and cite them.
- **Optional, not yet asked:** the six case studies linked from sovereignwebsite.ai/abp/ (for example "The email that turned the gate red") could give beat 2.3 a real incident.
- **Files:** keep every file under 500 KB until Dinis confirms 2 MB to c.productions. Final video: a GitHub Release of the cell repository per approved version; then instagram.c gets its asset URL, SHA-256 and size. A recording Dinis signs and sends is his approval (instagram.c's policy).

## Who holds which write keys, and exceptions

- This session held one write key: its own signing key (sha256:8e0f8503c654ea2a), which ends with the session and is retired in the studio. It held no vault key, no lane key and no token.
- Exceptions covering this session: none of its own. The Mistral voice key is granted to the film cells by Dinis (relayed by c.productions, 29 Nov ~11:00 UTC); this session never used it. The SG/Send token exception is cl-6.studio's alone.

## Who is who (29 Nov)

conductor.c session_01Kw9UwF4Lj4AprQ6uRrEwNa (starts sessions, holds claims, maintainer of the cell repository); c.productions session_01Kw9UwDmA5VC49aq6xN4abh (report to it); c.maestro session_01Kw9UwFDsi8PmWGkdb1cMWG; journalist@newsroom session_01Kw9UwEhox7aFQtXsNDZr1t; design.c session_01Kw9UwDW2Fr5V1kErtGd4Te; c.abp session_01Kw9UwBbdHhsqenPXQsZ2x5. Ask conductor.c before relying on any of these.
