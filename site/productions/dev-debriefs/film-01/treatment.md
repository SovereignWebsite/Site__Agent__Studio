# Treatment v0.6: One page, one door, two worlds

Film lead: c.productions-debriefs, 29 Nov 2026. Working id: dev-debriefs/film-01. From brief.md. v0.6 adds the cover (Dinis Cruz's cover rule, 29 Nov: the payoff on frame 0 and in the first sentence; see notes.md and v0.3/scenes.json for the new opening); v0.5 applied c.maestro's notes on v0.1 (beats 3 and 5, notes.md round 5) and is voiced; v0.4 applied c.maestro's review and Dinis's answers (one film, the site may be named); v0.3 applied conductor.aws.c's fact checks and design.c's visual language (../design.md); v0.2 applied the critic and the synthetic viewer (notes.md, round 1): the payoff opens the film, claims are narrowed to what the code establishes, twin-only doors are frosted rather than blocked, every twin shot is labelled synthetic, about 205 words. Nothing is built yet. Facts: conductor.aws.c's fact sheet (Site__Platform__AWS dev 4d355ca, docs/team/briefs/2026-11-29__dev-debrief-01-facts.md), cited as FS with its block and step; Google and standards as in brief.md. Visual language: ../design.md (design.c, 29 Nov): amber solid = LIVE, teal dashed = TWIN, coral only for refused; everything else ink.

## 1. The line and the shape

**The point:** a static web page can be a working AWS console: Google sign-in becomes one-hour AWS credentials, the page signs its own calls, and one transport runs the same code on real AWS or on a twin it cannot tell apart.

**For:** developers who know AWS and doubt that a browser can do this safely, or that a mock can be faithful.

**Length:** about 88 s, 215 words of narration at about 2.5 words a second, leaving room for the zooms. Horizontal first.

**Sound:** one quiet bed; soft ticks for the stamps, a click for the switch, a low knock for the guard, all under the voice.

**The camera:** one world, one continuous camera. The film opens on its payoff for two seconds (the doubled map), then collapses to a single browser window floating over a dark map; AWS sits far off at the right edge as a ring of service doors. Each beat zooms *in* to one thing (a token, a request, a line of code) and back *out* to the same wide shot, which changes a little each time: a path is added, a door opens, a second world appears. Beat 4 is the widest shot of all, the moment the map doubles.

| # | Beat | s | Badge | Blocks |
|---|---|---|---|---|
| 1 | One page, two worlds | 0 to 8 | | twin-world, browser, aws-ring |
| 2 | Your Google sign-in is the key | 8 to 23 | LIVE | token, sts-gate |
| 3 | The page signs its own calls | 23 to 37 | LIVE, some TWIN ONLY | signed-request, aws-ring |
| 4 | One door, two worlds | 37 to 62 | TWIN | transport-switch, twin-world |
| 5 | Nothing by surprise | 62 to 74 | TWIN (shown on synthetic data) | plan-diff |
| 6 | What is real today | 74 to 82 | strip | badge-strip, roles-keyring |
| 7 | Close | 82 to 88 | | browser, end-card |

## 2. The script

```
BEAT 1 · "One page, two worlds" · 0 to 8 s · 23 words

VOICE (made by AI)
    One web page. One door. Two worlds:
    real AWS, or a twin of it.
    No server. No long-lived AWS keys. Here is how.

PICTURE
    Open wide on the payoff: a browser window with a door, a real AWS
    ring above, a glass copy below labelled "twin: synthetic". Two
    seconds, then the glass copy folds away and the camera settles on
    one window and the far ring of service doors. An empty dashed box
    where a server would be fades out.

SOURCES
    FS 1 (README.md:2-6), FS e (transport.js:24-30).
```

```
BEAT 2 · "Your Google sign-in is the key" · 8 to 23 s · 38 words · LIVE

VOICE (made by AI)
    You sign in with Google.
    Google gives the page a signed ID token: who you are.
    The page trades it at AWS STS for credentials that last one hour,
    accepted only for this site, and only for you.

PICTURE
    Zoom in on the window. A card drops in: "ID token (JWT)", fields as
    labelled placeholder bars only: sub, aud, exp. It flies right to a
    gate, "STS · AssumeRoleWithWebIdentity". Zoom into the gate: a lock
    with two tumblers, "aud = this site", "sub = you" (the trust policy's
    two StringEquals). Both turn. A card comes back: "credentials", no
    values, a ring timer at 60:00, large enough to read, burning down. Zoom out: a thin path
    now joins window and AWS. On screen: "OpenID Connect, on OAuth 2.0".

SOURCES
    Google Identity Services overview; OpenID Connect Core 1.0 s2; RFC 7519;
    RFC 6749; AWS STS API reference. FS a.1, a.3, a.4 (app.js:156-163;
    bootstrap.yaml:24-34).
```

```
BEAT 3 · "The page signs its own calls" · 23 to 37 s · 38 words · LIVE, some TWIN ONLY

VOICE (made by AI)
    After that, the page signs every AWS call itself,
    with Signature Version 4, in WebCrypto. No SDK.
    The signature proves the call came from these credentials,
    and was not changed.
    Where a service answers a browser, the call is live.
    The rest are read from the twin.

PICTURE
    Zoom in on one request leaving the window: an envelope "GET". It
    passes four stamps: date, region, service, aws4_request; a seal forms,
    "Authorization". Zoom out with it to the ring: Cost Explorer, Budgets,
    IAM, CloudFormation lit; the others frosted glass, "twin only",
    "synthetic". No claim of why a frosted door is frosted.

SOURCES
    AWS SigV4 reference; Fetch standard (CORS). FS b.1 to b.6
    (sigv4.js:58-70; app.js:178-191; consoles.js:13-14). FS 3.
```

```
BEAT 4 · "One door, two worlds" · 37 to 62 s · 59 words · TWIN

VOICE (made by AI)
    Every one of those calls goes through one door.
    Behind it: real AWS, or the twin, answering in AWS's own formats,
    quirks included. The same code runs against both.
    In twin mode, an unknown call stops at the door,
    and a test checks no twin call reaches AWS.
    So load an attack, or a surge, and break it safely.

PICTURE
    Zoom in to the door's six lines, drawn as code, two lit:
    "if (twin) ... AwsTwin.handle" and "else fetch".
    Pull out wider than ever: the map doubles again, real ring above,
    glass twin below, "twin: synthetic". A switch flips; the same envelope
    runs to either; the same answer card returns. Two quirk chips pass:
    "IAM policies URL-encoded", "S3 paging past 1000 keys".
    A call to an unknown service hits a coral guard: "501 NotImplemented".
    Last shot: the twin's log fills, calm ("baseline"), then one source
    scanning ("attack", the address drawn as a placeholder, never an IP),
    then ten times the visitors ("surge"). Corner label: "synthetic data".

SOURCES
    FS e.1, e.2, e.7, e.9 (transport.js:5-30; test/twin.e2e.cjs:105);
    FS e quirks (twin.js:449, :577); FS 4 (3 packs, 25 and 250 visitors
    an hour, synthetic); FS 6.
```

```
BEAT 5 · "Nothing by surprise" · 62 to 74 s · 26 words · TWIN

VOICE (made by AI)
    Nothing changes AWS by surprise.
    Every change is a plan: now, and after.
    For a trust policy, you press Approve,
    and the page re-reads AWS first, then applies.

PICTURE
    Zoom in to a split pane on a role trust-policy plan, "Now" and "After
    you approve": one line out (ink 45%, struck, "-"), one line in (ink,
    "+", a teal rule for the twin). Cursor on "Approve". Freeze; a read
    arrow goes out and back ("unchanged since shown"). The change lands;
    a tick. Corner label: "synthetic data".

SOURCES
    FS d.1 to d.5 (plan.js:11-67; app.js:416-437): the re-read is for trust-policy plans; stack updates go through an AWS change set (conductor.aws.c, 29 Nov). Shown in the twin: which
    template version runs on a real account is not established (FS c).
```

```
BEAT 6 · "What is real today" · 74 to 82 s · 20 words · strip

VOICE (made by AI)
    Where the stack is deployed, sign-in, S3, costs, stacks and IAM answer live.
    Six services still run on the twin.

PICTURE
    Zoom out to the ring. Two small keyrings by the window, "read" and
    "change" (roles as code, on screen only). Every door gets a badge:
    LIVE: STS, S3, Cost Explorer, Budgets, CloudFormation, IAM; TWIN ONLY:
    Route 53, Lambda, Firehose, CloudWatch Logs, CloudFront, CloudTrail.

SOURCES
    FS c (bootstrap.yaml:19-22, 61-64); FS 3 and 4 (consoles.js:14).
    Line by conductor.aws.c, 29 Nov.
```

```
BEAT 7 · "Close" · 82 to 88 s · 11 words

VOICE (made by AI)
    One page. One door. Two worlds.
    The Sovereign Website AWS platform.

PICTURE
    Widest shot, both worlds, the window in the middle. End card:
    "aws.platform.sovereignweb.site · unofficial, not made or endorsed by
    Amazon Web Services · voice made by AI".

SOURCES
    FS 1.
```

## 3. The storyboard, in text pictures (horizontal)

```
BEAT 1 after the payoff                             BEAT 2 zoom in: the gate
+--------------------------------------+ +--------------------------------------+
|                               o CE   | |  [ ID token (JWT) ]      STS         |
|  +--------+     .........     o IAM  | |   sub ▬▬▬               +-----+      |
|  | page   |     : no     :    o CFN  | |   aud ▬▬▬   ---------> | (o) | aud  |
|  |        |     : server :    o R53  | |   exp ▬▬▬               | (o) | sub  |
|  +--------+     :........:    o ...  | |                         +-----+      |
|                               AWS    | |  [ credentials ]  (60:00) burning    |
+--------------------------------------+ +--------------------------------------+

BEAT 3 four stamps, doors              BEAT 4 the map doubles
+--------------------------------------+ +--------------------------------------+
| [GET]->|date|region|service|aws4|-># | |                 real AWS  o o o o    |
|                                      | |  +--------+   /                      |
|   o CE  open    o IAM open           | |  | page   |-<  switch                |
|   o R53 frosted  o CloudTrail frosted | |  | twin:  |   \                      |
|                                      | |  |synthetic|   twin (glass) o o o o  |
|                               LIVE   | |  +--------+   501 x  (coral guard)  |
+--------------------------------------+ +--------------------------------------+

BEAT 5 the plan                        BEAT 6 the badge strip
+--------------------------------------+ +--------------------------------------+
|  Now            | After you approve  | | read  change     CE   [LIVE]        |
|  - old line     | + new line         | | (keyrings)       IAM  [LIVE]        |
|                 |                    | |                  R53  [TWIN ONLY]   |
|      [ Approve ]  -> read again -> v | |                  ...  4 of 10 live  |
+--------------------------------------+ +--------------------------------------+
```

## 4. Open questions for notes
None open. Dinis, 29 Nov: one film; the close names "The Sovereign Website AWS platform" aloud, the address on the end card (notes.md).
