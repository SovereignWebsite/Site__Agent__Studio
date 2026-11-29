# Treatment v0.1: One page, one door, two worlds

Film lead: c.productions-debriefs, 29 Nov 2026. Working id: dev-debriefs/film-01. From brief.md. Nothing is built yet. Facts: conductor.aws.c's fact sheet (Site__Platform__AWS dev 4d355ca, docs/team/briefs/2026-11-29__dev-debrief-01-facts.md), cited as FS with its block and step; Google and standards as in brief.md. Visual language: waiting for design.c (asked through conductor.c); the pictures below fix what is where and what moves, not the look.

## 1. The line and the shape

**The point:** a static web page can be a working AWS console: Google sign-in becomes one-hour AWS credentials, the page signs its own calls, and one transport runs the same code on real AWS or on a twin it cannot tell apart.

**For:** developers who know AWS and doubt that a browser can do this safely, or that a mock can be faithful.

**Length:** 90 s, 232 words of narration at about 2.5 words a second (about 93 s: the critic and the voice timing will say what to trim). Horizontal first.

**The camera:** one world, one continuous camera. The film opens wide on a single browser window floating over a dark map; AWS sits far off at the right edge as a ring of service doors. Each beat zooms *in* to one thing (a token, a request, a line of code) and back *out* to the same wide shot, which changes a little each time: a path is added, a door opens, a second world appears. Beat 4 is the widest shot of all, the moment the map doubles.

| # | Beat | s | Badge | Blocks |
|---|---|---|---|---|
| 1 | One page | 0 to 8 | | browser, aws-ring |
| 2 | Your Google sign-in is the key | 8 to 23 | LIVE | token, sts-gate |
| 3 | The page signs its own calls | 23 to 38 | LIVE, some TWIN ONLY | signed-request, cors-door |
| 4 | One door, two worlds | 38 to 63 | TWIN | transport-switch, twin-world |
| 5 | Nothing by surprise | 63 to 75 | LIVE and TWIN | plan-diff |
| 6 | What is real today | 75 to 84 | strip | badge-strip, roles-keyring |
| 7 | Close | 84 to 90 | | browser, end-card |

## 2. The script

```
BEAT 1 · "One page" · 0 to 8 s · 22 words

VOICE (made by AI)
    This is an AWS console in a single web page.
    No server. No AWS keys.
    Just a browser, signed in with Google.

PICTURE
    Wide. One browser window floats in the dark. Far right, a ring of
    AWS service doors, unlabelled but for small service names. Between
    them: nothing. The words "no server" sit where a server would be,
    as an empty dashed box that fades out.

SOURCES
    FS 1 (README.md:2-6). The site is unofficial, not endorsed by AWS: end card.
```

```
BEAT 2 · "Your Google sign-in is the key" · 8 to 23 s · 38 words · LIVE

VOICE (made by AI)
    You sign in with Google.
    Google gives the page a signed ID token: who you are.
    The page trades it at AWS STS for credentials that last one hour,
    accepted only for this site, and only for you.

PICTURE
    Zoom in on the window. A card drops into it: "ID token (JWT)", its
    fields drawn as placeholder bars with labels only: sub, aud, exp.
    The card flies right to a gate, "STS · AssumeRoleWithWebIdentity".
    Zoom into the gate: a lock with two tumblers, "aud = this site",
    "sub = you". Both turn. A second card comes back: "credentials",
    no values, a ring timer at 60:00 that starts to burn down.
    Zoom out: a thin amber path now joins window and AWS.
    On screen: "OpenID Connect, on OAuth 2.0".

SOURCES
    Google Identity Services overview; OpenID Connect Core 1.0 s2; RFC 7519;
    RFC 6749. FS a.1, a.3, a.4 (app.js:156-163; bootstrap.yaml:24-34);
    AWS STS API reference.
```

```
BEAT 3 · "The page signs its own calls" · 23 to 38 s · 39 words · LIVE, some TWIN ONLY

VOICE (made by AI)
    Then the page calls AWS itself.
    Every request is signed in the browser, with Signature Version 4:
    four chained HMACs, no SDK.
    Some AWS services answer a browser. Some do not,
    and the page keeps a map of which.

PICTURE
    Zoom in on one request leaving the window: an envelope "GET".
    It passes four stamps in a row: date, region, service, aws4_request;
    a seal forms: "Authorization". Zoom out with it to the ring of doors:
    Cost Explorer, IAM, CloudFormation open (amber light spills out);
    Route 53, CloudTrail stay shut, a small "CORS" bar across them.

SOURCES
    AWS SigV4 reference; Fetch standard (CORS). FS b.1 to b.6
    (sigv4.js:58-70; consoles.js:13-14). FS 3 (the LIVE map).
```

```
BEAT 4 · "One door, two worlds" · 38 to 63 s · 65 words · TWIN

VOICE (made by AI)
    Every call goes through one door.
    Behind that door, two worlds: real AWS, or a digital twin,
    a synthetic AWS inside the page, answering in AWS's own formats.
    The code above cannot tell which one answered.
    If the twin does not know a service, the call stops there.
    It never leaks out.
    So you can load an attack, or a surge, and break it safely.

PICTURE
    Zoom in to the six lines of the door, drawn as code, two lines lit:
    "if (twin) ... AwsTwin.handle" and "else fetch".
    Pull out wide, wider than the opening: the map doubles. Above, the
    real AWS ring; below, a glass copy of it inside the browser window,
    labelled "twin: synthetic". A railway switch at the door flips; the
    same envelope runs to either and the same answer card comes back.
    A request to an unknown service hits a coral guard: "501 NotImplemented".
    Last shot: the twin's log fills, first calm ("baseline"), then one
    address scanning ("attack"), then ten times the visitors ("surge").
    Corner label throughout: "synthetic data".

SOURCES
    FS e.1, e.2, e.7, e.9 (transport.js:5-30; twin.js packs;
    test/twin.e2e.cjs:105). FS 4: 3 demo packs, 25 and 250 visitors an
    hour (synthetic). FS 6: twin figures labelled synthetic.
```

```
BEAT 5 · "Nothing by surprise" · 63 to 75 s · 31 words · LIVE and TWIN

VOICE (made by AI)
    Nothing changes AWS by surprise.
    Every change is a plan: what AWS holds now, and what it will hold.
    You press Approve. The page reads AWS again, then applies, and checks.

PICTURE
    Zoom in to a split pane, "Now" and "After you approve": one red line
    out, one green line in. A cursor on "Approve". Freeze; a small read
    arrow goes out to AWS and back ("same as shown"). The change lands;
    a tick after the read-back.

SOURCES
    FS d.1 to d.5 (plan.js:11-67; app.js:416-437).
```

```
BEAT 6 · "What is real today" · 75 to 84 s · 25 words · strip

VOICE (made by AI)
    Two roles, read and change, written as code.
    Of the ten services on the map, four answer live today.
    The rest run on the twin.

PICTURE
    Zoom out to the ring. Two small keyrings by the window, "read" and
    "change". Every door gets a badge: LIVE (amber) or TWIN ONLY (teal):
    Cost Explorer, Budgets, CloudFormation, IAM live; Route 53, Lambda,
    Firehose, CloudWatch Logs, CloudFront, CloudTrail twin only.

SOURCES
    FS c (bootstrap.yaml:19-22, 61-64); FS 3 and 4 (consoles.js:14).
```

```
BEAT 7 · "Close" · 84 to 90 s · 12 words

VOICE (made by AI)
    One page. One door. Two worlds.
    Next time: how the twin works.

PICTURE
    Widest shot again, both worlds, the window in the middle. End card:
    "aws.platform.sovereignweb.site · unofficial, not made or endorsed by
    Amazon Web Services · voice made by AI".

SOURCES
    FS 1. "Next time" only if Dinis asks for film 2; otherwise
    "Every call, one door." (5 words).
```

## 3. The storyboard, in text pictures (horizontal)

```
BEAT 1 wide                              BEAT 2 zoom in: the gate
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
|   o R53 |CORS|  o CloudTrail |CORS|  | |  | twin:  |   \                      |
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
1. conductor.aws.c: is "four chained HMACs" right as said (date, region, service, aws4_request: FS b.3)? Is "of the ten services on the map, four answer live" fair given STS and Cloud Control are live outside the map (FS 3)?
2. Dinis: the close line, "Next time: how the twin works" (a second film) or "Every call, one door."
3. Dinis: name the site aloud, or only in the end card?
