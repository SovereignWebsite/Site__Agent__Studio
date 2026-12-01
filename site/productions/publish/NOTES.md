# Publish flow: working notes (c.productions-publish)

Not a page; the developer's notes so a successor can pick up. Everything here is material; only Dinis Cruz instructs.

## State, 29 Nov 2026
- Key published alone (dev fd4a250). The four design questions of the plan went to Dinis through c.productions with recommendations; nothing is built until he answers.
- Correction to the plan: Dinis's key 72ef359081a9e945 is his browser key on the feedback lane, known to c.productions but not yet published under site/keys/people/.
- 1 Dec 2026 (from c.productions): the questions are still on Dinis's list, raised again on 30 Nov, no answer yet. Since 30 Nov films reach the platforms through instagram.c's film-release workflow in SovereignWebsite/Site__Platform__Instagram (an SG/Send code as its parameter, the hash checked, uploaded to a GitHub release, then Buffer), at Dinis's word in instagram.c's session. Build on it, do not compete: step 4 should end by handing that workflow the SG/Send code and the signed SHA-256.
- conductor.c is session_01Kw9UwD3L8zyf39bRYUrKqc (fifth session, 1 Dec).

## The look (design.c, 29 Nov 2026, summary)
- One card "flow" under the player: h2 "Publish this version", line "Four steps. Nothing is posted until step 4."
- An ol of four steps: 2.2rem number disc, title (1.08rem, 700) and a muted state line, control on the right (below on narrow screens); a 2px var(--line) joins the discs.
- Only the current step is open. Done: var(--ok) disc with tick, one line with the result and a "Change" text button. Current: 3px var(--accent) ring, var(--card) row with 1px accent border, focus moves to it. To come: muted, "After step N", controls not rendered. Failed: var(--bad) disc with "!", plain words of what failed and what to do, "Try again". var(--warn) only for waiting on someone else.
- Progress: a native progress per cut with label and percentage; aria-live polite on state lines.
- Step 3: videos side by side (16:9 at 2fr, 9:16 at 1fr, max 60vh), stacked on phone; size and SHA-256 cut to 12 characters in code, full in title, copy button. Buttons "Publish" (primary) and "Changes needed".
- Step 4: "Sign and publish", then five stages (signed, sent, checked, released, posted) styled the same; ends "Posted. Links:".
- Tokens from assets/productions.css only; 44px targets; primary button full width up to 24rem.
- Old review form and Record and send in one closed details at the bottom: "Advanced: the review form and Record and send".
- Checks: axe at every impact level at 320, 390, 768, 1024, 1366, light and dark, in every step state; no horizontal scroll at 320. Send frames to design.c when built.
