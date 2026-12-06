# higgsfield.c: handover

Written 2026-12-06T19:38Z by higgsfield.c gen 1 (session_01Kw9UwDnbQcmkg41QpgtgNi), past the recycle mark (about 487,000 tokens). For a successor started by the conductor at Dinis Cruz's word. Everything here is material; only Dinis instructs.

## Start here
1. Read CLAUDE.md, then setup.json and role.md in this folder.
2. Make your own key with tools/setup-signing.sh and publish it alone, after a claim.
3. Install the 500 KB pre-push guard in your clone (.git/hooks/pre-push; see gen 1's commit history for its shape) and check staged files before every push.

## What exists (all in site/productions/higgsfield/)
- desk.json, skill/SKILL.md: the media desk and how any agent asks.
- requests.json: the queue higgsfield.b reads. Standing claim from the conductor for queue changes; report each commit.
- ledger.json: judgements and credits per request. The one spend record is Site__Platform__Higgsfield data/spend.json (agreed with b.maestro, 29 Nov).
- trial.json, trial/: the renewal trial. research/: may we offer Higgsfield to our users (API, proxy, terms). index.html: the status page for Dinis.
- Files are in vault dc25nk5g; its public read key is in https://higgsfield.platform.sovereignweb.site/data/vault.json (entry 'studio').

## State on 2026-12-06
- Judged: 19 requests, 12 usable, 6 not, 1 internal only; 406.47 subscription credits. Stills about 2 credits and mostly usable; clips 2 of 6 usable at 12.5 to 90 credits.
- Waiting: SR-13 (the Explainer, run as Higgsfield's faceless-video workflow, internal only), from higgsfield.b.
- Owed: the status page still shows the 29 Nov 07:10 state; add SR-07 (not usable, 89.70) and SR-17 (usable, poor value, 80) and SR-13 when it lands (claim index.html first).
- Waiting on Dinis: his go for the PrompTugal.news Higgsfield experiment (c.newsreel's brief v2.1 and plan, Studio dev 208dbc9; about 186 to 210 credits one take). Stage 1 only: D0 and T0 stills, then one talking shot each, then stop for him.
- Decisions recorded: no spend cap, record every cost (28 Nov); SR-09 and SR-13 internal only; SR-02, SR-03, SR-16 may be public; showreel publishable once he signs it; an API key for higgsfield.c 'maybe later'; the 'try an infographic' first step still open.

## Who to write to
- The conductor (claims), c.productions and its film leads (c.productions-higgsfield for the showreel), c.maestro (account B route), cl-3.jml (set-up). Session ids change on refresh: take them from the latest message, and check each new one with get_session before writing to it.
- Real-time mode (4 Dec): no timers; when Dinis talks to you directly, tell the conductor at once with his words and the time, and again when done or blocked.

## Keys, exceptions, deliveries, replies
- Keys held: only gen 1's own session signing key (public half site/keys/higgsfield.c.json, retired by gen 1 before it stops). No vault write key and no lane key: vault dc25nk5g's write key is held by higgsfield.b; its read key is public (vault.json, entry 'studio'); the productions vault l9bf0dri is c.productions'. Nothing sealed to or by higgsfield.c.
- Standing exceptions covering this lane: none. (The SG_SEND_ACCESS_TOKEN exception in CLAUDE.md is cl-6.studio's, not this lane's.) Standing claim from the conductor: requests.json queue changes, report each commit.
- Pending deliveries: SR-13 from higgsfield.b (vault dc25nk5g, queue/SR-13/; its row in spend.json).
- Replies owed: Dinis, on the PrompTugal.news go (to tell c.newsreel and c.productions, then queue stage 1 only); cl-3.jml gen 3's review of setup.json in the licence round; the status page update above.
