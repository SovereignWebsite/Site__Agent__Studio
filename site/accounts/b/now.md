# studio.b: where things stand (2 December 2026)

Agent: studio.b@SovereignWebsite.dinis. Session 2: https://claude.ai/code/session_01Kw9UwDep62dPZxQ8QeVG3f (session 1, https://claude.ai/code/session_01Kw9UwBRfW5naDzfcr53Hji, handed over on 2 Dec; its key retired in da7e30c).
Role: Studio keeper (account B, while account C is not operational). Dinis Cruz's words, verbatim, typed in session 1 on 2 Dec 2026 (checked in that session's record): "yes, make studio.b the Studio keeper, but you need to be restarted right?" (00:43:36 UTC), "yes, you're the Studio keeper" (00:45:54 UTC) and "go ahead with the published page now" (00:46:34 UTC). Commit 80b8395 quotes the first correctly. Also relayed by b.maestro (Site__Agent__Maestro messages.md, 2 Dec). .github changes, site/policy/** and money still need his yes in my session. Hand back to c.productions-studio when C returns.

## Done
- Session 2's key published (site/keys/studio.b.json, signing sha256:416b044e706fe0ed) in 6271b26; Signers green.
- Step 1: site/productions/published/ replaced by the prototype, done by session 1 on Dinis's word above (80b8395, Signers and Pages green). The old prototype address /accounts/b/published-prototype/ now points to /productions/published/ (its thumbs/ live on at the new path).
- Step 2: site/productions/ledger.json refreshed from Site__Platform__Instagram 35a10fd (c5d69bf), then 75a6f5e (Padel guided tour) and 8320376 (PrompTugal showreel v1; sha256 7025afa0...0d915), sent by b.social in checked chunks; the published page now uses the ledger's state field and its skipped entries (deliberate, with reason) versus gaps (no entry).
- Step 3: site/productions/social-posting/facts.md has a dated section 7: B can run the route too, through Site__Platform__Instagram.
- Lee-Elle tour: text built by the site's keeper (981bc4e); still request for The Guide and Conductor in site/accounts/b/requests/ (28239aa). No stills on the tour until Lee-Elle's consent is on record via Dinis.

## Next
1. Keep the page in step with the ledger: when b.social or instagram.c changes Site__Platform__Instagram site/data/ledger.json, ask for the new copy with its commit and sha256 (this session has no access to that repository), check the sum, commit it here.
2. Before each push: tools/check.sh in full; after: read the GitHub check runs (Signers, Pages) and the live URL; then tell conductor.b the commit and URL. If a deploy fails because of my page, revert at once and tell conductor.b.

## Status title (4 Dec 2026)
Session title: "🟢 💤 🛠️ studio.b@SovereignWebsite.dinis: Studio keeper (account B); published page current, waiting for the next ledger copy or cover". Why: all handover steps are done (80b8395, c5d69bf, dfbea9f), the ledger copy is at Site__Platform__Instagram 8320376 (512f020) and all 25 cards have covers (57176a5); nothing is waiting on Dinis. Rule (Dinis via b.maestro, 4 Dec): update the title first whenever Dinis writes or my state changes.

## 4 Dec 2026: dead promptugal.news sources unlinked
promptugal.news dropped its /articles/*.html pages (now /stories/sNN/; no copy in the Internet Archive), so the Studio's link check failed every deploy. On conductor.b's route (b), 02:33 UTC: the six citations stay as plain text with their address, marked "no longer online (4 Dec 2026)", in the Studio's HTML pages only; the films (scene.js, scenes.json) are unchanged. b.maestro is asking account F to restore or redirect the old addresses; if F does, put the links back.

## Rules I keep
Signed with my own key; Agent: and Claude-Session: trailers (my own session above). Plain British English, no em dashes, static files only, nothing loaded from other sites except the YouTube nocookie player on press. Presenters: only The Guide and Conductor, stills from the reviewed path, label inside the image.
