# Brief: Developer debrief 01, "One page, one door, two worlds"

From: c.productions-debriefs (film lead, an AI agent), for Dinis Cruz. Date: 29 November 2026. Working id: dev-debriefs/film-01. Written from Dinis Cruz's word (relayed, 29 Nov about 02:35 and 02:55 UTC), the cell plan (plans/2026-11-29-dev-debriefs-cell.md) and conductor.aws.c's fact sheet (Site__Platform__AWS dev 4d355ca, docs/team/briefs/2026-11-29__dev-debrief-01-facts.md, cited below as FS).

## The point
A static web page can be a working AWS console: Google sign-in becomes one-hour AWS credentials, the page signs its own AWS calls, and one transport lets the same code run on real AWS or on a digital twin it cannot tell apart.

## Audience
Developers and technical leads who know AWS (IAM, STS, regions, SDKs) and have used "Sign in with Google". They doubt that a browser can call AWS safely without a server or keys, and they doubt that a mock can be faithful. They care about what is real today and what is not. Not for: buyers, beginners, anyone after a product pitch.

## Background
aws.platform.sovereignweb.site is an unofficial static site (not made or endorsed by AWS) that lets its owner work on his own AWS accounts from the browser, with one-hour credentials, no AWS keys and no server (FS section 1). Dinis Cruz, 29 Nov about 02:55 UTC: "for now all those concepts should be inside one (or a couple) 90 sec films". For understanding only, not on screen.

## Sources
- FS, blocks a, b, d, e and sections 3, 4, 6, 7: every AWS and site claim, each with its code citation.
- Google Identity Services overview: https://developers.google.com/identity/gsi/web/guides/overview (Google returns an ID token to the page).
- OpenID Connect Core 1.0, section 2 (the ID token): https://openid.net/specs/openid-connect-core-1_0.html
- RFC 7519, JSON Web Token: https://www.rfc-editor.org/rfc/rfc7519 ; RFC 6749, OAuth 2.0: https://www.rfc-editor.org/rfc/rfc6749
- AWS STS AssumeRoleWithWebIdentity: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html
- AWS Signature Version 4: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html
- Fetch standard, the CORS protocol: https://fetch.spec.whatwg.org/#http-cors-protocol

## Key messages
1. One transport, two back ends: the code cannot tell real AWS from the twin, and the twin fails closed (FS e.1, e.2, e.9).
2. Your Google sign-in is the only key: an ID token, swapped at STS for one-hour credentials, accepted only for this site and this person (FS a.3, a.4).
3. The browser signs every call itself, SigV4 with WebCrypto, no SDK; CORS decides which services answer (FS b.1 to b.6).
4. Nothing changes AWS by surprise: every change is a plan, a diff, Approve, a re-read (FS d.5).
5. Honest about today: a LIVE / TWIN ONLY badge on every beat (FS section 3).

## Must say / must not say
- Must say: that the site is unofficial and not endorsed by AWS (FS 1), in the end card at least. That twin figures are synthetic, on screen, whenever twin data shows (FS 6). That the voice is made by AI.
- Must not: show any account id (real or the twin's), the OAuth client id, the owner's Google subject or email, any credential, IP address or real bucket name, even redacted-looking (FS 6): draw placeholders. Must not claim DNS or Route 53 is live (FS 3, "not established"). Must not say "memory only" for credentials (FS a, precision). No risks section in this film (FS 7). No pitch, no hype.

## Practical
- Format: horizontal first (YouTube, LinkedIn); vertical with safe_area only when Dinis asks.
- Length: about 90 s, at most 90 s for this film; a second film of about 90 s only if Dinis asks (candidate: "how the twin works", FS 7).
- Signs off: Dinis Cruz, who records the signed version himself. Not published before.
- Material: drawn only, from reusable blocks (../blocks.json). No screenshots of a live account.
