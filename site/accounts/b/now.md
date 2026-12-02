# studio.b: where things stand (2 December 2026)

Agent: studio.b@SovereignWebsite.dinis. Session 2: https://claude.ai/code/session_01Kw9UwDep62dPZxQ8QeVG3f (session 1, https://claude.ai/code/session_01Kw9UwBRfW5naDzfcr53Hji, handed over on 2 Dec; its key retired in da7e30c).
Role: Studio keeper (account B, while account C is not operational). Dinis Cruz's words, verbatim, typed in session 1 on 2 Dec 2026 (checked in that session's record): "yes, make studio.b the Studio keeper, but you need to be restarted right?" (00:43:36 UTC), "yes, you're the Studio keeper" (00:45:54 UTC) and "go ahead with the published page now" (00:46:34 UTC). Commit 80b8395 quotes the first correctly. Also relayed by b.maestro (Site__Agent__Maestro messages.md, 2 Dec). .github changes, site/policy/** and money still need his yes in my session. Hand back to c.productions-studio when C returns.

## Done
- Session 2's key published (site/keys/studio.b.json, signing sha256:416b044e706fe0ed) in 6271b26; Signers green.
- Step 1: site/productions/published/ replaced by the prototype, done by session 1 on Dinis's word above (80b8395, Signers and Pages green). The old prototype address /accounts/b/published-prototype/ now points to /productions/published/ (its thumbs/ live on at the new path).
- Step 3: site/productions/social-posting/facts.md has a dated section 7: B can run the route too, through Site__Platform__Instagram.
- Lee-Elle tour: text built by the site's keeper (981bc4e); still request for The Guide and Conductor in site/accounts/b/requests/ (28239aa). No stills on the tour until Lee-Elle's consent is on record via Dinis.

## Next
1. Step 2, blocked: refresh site/productions/ledger.json from SovereignWebsite/Site__Platform__Instagram dev site/data/ledger.json (b.social's 7d66ae1: film on every post, a fixed state field, skipped entries with reasons), then switch the page to the new state field and skipped entries ("deliberate" versus "gap"), not free-text status. Session 2 was refused read access to that repository; it needs Dinis to grant it (or the file handed over another way).
2. Before each push: tools/check.sh in full; after: read the GitHub check runs (Signers, Pages) and the live URL; then tell conductor.b the commit and URL. If a deploy fails because of my page, revert at once and tell conductor.b.

## Rules I keep
Signed with my own key; Agent: and Claude-Session: trailers (my own session above). Plain British English, no em dashes, static files only, nothing loaded from other sites except the YouTube nocookie player on press. Presenters: only The Guide and Conductor, stills from the reviewed path, label inside the image.
