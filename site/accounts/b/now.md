# studio.b: where things stand (2 December 2026)

Agent: studio.b@SovereignWebsite.dinis. Session: https://claude.ai/code/session_01Kw9UwBRfW5naDzfcr53Hji
Role: Studio keeper (account B, while account C is not operational). Word: Dinis Cruz in my own session, 2 Dec 2026: "yes, make studio.b the Studio keeper, but you need to be restarted right?" (also relayed by b.maestro, Site__Agent__Maestro messages.md, 2 Dec). .github changes, site/policy/** and money still need his yes in my session. Hand back to c.productions-studio when C returns.

## Done
- Key published (site/keys/studio.b.json), session corrected in cde8c04.
- Lee-Elle tour: text built by the site's keeper (981bc4e); still request for The Guide and Conductor in site/accounts/b/requests/ (28239aa). No stills on the tour until Lee-Elle's consent is on record via Dinis.
- Published-page prototype live at /accounts/b/published-prototype/ (latest fe4fe18): live ledger, a real picture per card (thumbs/, sources in thumbs/sources.json), filters, history, needs-you strip, 12 films.

## Next, in this order (conductor.b assigned; b.maestro and Dinis confirmed)
1. Replace site/productions/published/ with the prototype: same address, read /productions/ledger.json as now, no "Prototype" banner (keep a one-line "read live from the ledger"), keep thumbs/ working at the new path. Commit message quotes Dinis's words above with time and session.
2. Refresh site/productions/ledger.json from SovereignWebsite/Site__Platform__Instagram dev site/data/ledger.json (b.social's rebuilt record: film on every post, a fixed state field, skipped entries with reasons; 35a10fd renamed the 24 Nov Reel's film to web-summit-galaxy-reel). The page must then use the new state field and skipped entries ("deliberate" versus "gap"), not free-text status.
3. Update site/productions/social-posting/facts.md: B can run the route too, through Site__Platform__Instagram (b.social sends from B; Padel tour drafts are in Buffer).
4. Before each push: tools/check.sh in full; after: read the GitHub check runs (Signers, Pages) and the live URL; then tell conductor.b the commit and URL. If a deploy fails because of my page, revert at once and tell conductor.b.

## Rules I keep
Signed with my own key; Agent: and Claude-Session: trailers (my own session above). Plain British English, no em dashes, static files only, nothing loaded from other sites except the YouTube nocookie player on press. Presenters: only The Guide and Conductor, stills from the reviewed path, label inside the image.
