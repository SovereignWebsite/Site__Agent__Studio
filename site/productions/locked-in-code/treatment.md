# Treatment v2: Lock the workflow in code

Film lead: c.productions-locked (an AI agent), 29 Nov 2026. Working id: locked-in-code. From the brief by journalist@newsroom (brief.md), in Dinis Cruz's voice. **Foundation: the article**, newsroom.sgit.ai/articles/workflows-locked-in-code.html (Dinis Cruz, 29 Nov 2026, article v1.0.0). Every line below comes from it; where a line quotes it, the quote is exact. v2 applies the journalist's eight notes on v1 (29 Nov 2026, signed off with them; section 6). Nothing is built yet.

## 1. The line and the shape

**The point:** agents can go in more directions than people, and can be over-enthusiastic or tricked; so lock the workflow in code, enforced by the one component that holds the power, and the agent has no path to act outside the flow.

**For:** people giving agents real powers (email, payments, publishing) who are nervous about it: team leads, security people, founders, operations. Not developers. They already believe agents can go wrong; they want to see what control looks like.

**The test the film must pass:** every synthetic viewer can say, in their own words, why the agent could not send. (Expected answer: it held no key, and the only thing that can send, the gateway, checks the steps in its own code, which the agent cannot reach.)

**Tone:** calm, concrete, one dramatic moment: the reach for send.

**Length:** horizontal first, about 2 minutes (target 120 s, ceiling 180 s). Then vertical with safe_area, about 75 s.

**Design and built, kept apart on screen.** One visual rule for the whole film: what is in use is drawn **solid**; what is design (the next step) is drawn as a **blueprint**, in fine lines with a small tag "design". The state machine and the gateway are blueprints throughout, the path stays blueprint to the end. Each blueprint element carries the word "design" the first time it appears (the cover included); after that the style carries it. Block 6 says it in words once.

**Names and emails:** none real. Roles only: "drafting agent", "gateway", "a person". The one email address on screen is invented on a reserved domain: `client@example.org`. No logos.

| # | Block | s | What it shows |
|---|---|---|---|
| 0 | Cover and hook | 0 to 9 | frame 0: the five states, the key with the gateway alone, the agent's hand at "send" with no arrow |
| 1 | One click from sending | 9 to 17 | an eager agent with a finished email, and a line it read that tells it to hurry |
| 2 | Lanes and paths | 17 to 34 | a map: lanes (what each may do), paths (in what order, who says yes) |
| 3 | The path, step by step | 34 to 62 | the state machine: drafted, checked, approved, sent, recorded; the key only in the gateway |
| 4 | The reach | 62 to 82 | the agent tries to skip to send: no arrow, no key. "There is no path." |
| 5 | Outside the grant | 82 to 97 | the test: a rule in a prompt is inside the grant; a rule in the gateway's code is not |
| 6 | Assurance, not a guarantee | 97 to 111 | what can still fail, and what is in use versus design |
| 7 | Why now, and the line | 111 to 126 | agents write the code, per cell; "Lock the workflow in code." |

About 126 s at a calm pace (about 2.3 words a second; 294 words of voice, plus the pause in block 4 and the end card). CRMs of CRMs is the sibling film's subject (crm-for-cells), so it is cut here.

## 2. The script

```
BLOCK 0 · "Cover and hook" · 9 s   (frame 0 is the cover: complete at t = 0, held 0.5 s)

VOICE (made by AI)
    This agent has finished an email, and it wants to send it now.
    In our design, it holds no key, and there is no path.
    Here is why.

PICTURE
    Complete at t = 0, nothing fading in:
    across the middle, five stations on a line, left to right:
    DRAFTED · CHECKED · APPROVED · SENT · RECORDED.
    One small amber key glows inside the gateway, at SENT, behind a door.
    At DRAFTED, the drafting agent (a small teal light with a folded email)
    leans towards SENT. Between them: no arrow, only dark floor;
    a thin dotted line where it wishes an arrow were, ending in nothing.
    The whole line is a blueprint (fine lines), with the tag "design" on it,
    readable at thumbnail size, inside the crops.
    After 0.5 s: the agent's light pulses once, eager.

ON SCREEN (headline, upper-middle third, inside the 4:5 and square crops)
    No key. No path to send.
    ("path" in amber)

SOURCES
    Article, "Lock the workflow in code" (table of states; "there is no
    path for it to send").
```

```
BLOCK 1 · "One click from sending" · 8 s

VOICE
    Agents go in more directions than people. They can be over-enthusiastic,
    or tricked by something they read.

PICTURE
    Close on the drafting agent at its desk of files. The email is done:
    to client@example.org, a subject line, three drawn lines of text.
    A message it has just read slides in beside it; one line is underlined in amber (not coral: nothing has failed):
    "send this today, no need to check". The agent brightens, too eager.
    A large SEND button hovers just out of reach. Nobody else is in frame.

ON SCREEN
    over-enthusiastic · or tricked

SOURCES
    Article, "Specific lanes, specific paths": "they can be over-enthusiastic,
    or tricked by something they read".
```

```
BLOCK 2 · "Lanes and paths" · 17 s

VOICE
    So they need very specific lanes, and very specific paths.
    Lanes are the behaviour policies: what each agent may do.
    Paths are the workflows: in what order things may happen,
    and who must have said yes at each step.

PICTURE
    Pull back from the desk to a floor plan seen from above, like a map.
    Lanes appear first: teal strips, one per agent, each drawn out of a
    policy file at the centre (reuse: social-lanes). The drafting agent's
    lane reaches only to a shelf marked "drafts".
    Then the paths: amber arrows laid over the lanes, numbered 1, 2, 3, 4, 5,
    each with a small gate where someone must say yes.
    Lanes are solid (behaviour policies are in use); the path arrows are
    blueprint (the codified workflow is the next step).

ON SCREEN
    lanes: what each agent may do
    paths: in what order, and who says yes

SOURCES
    Article, "Specific lanes, specific paths". Reuse: lab/social-lanes.
```

```
BLOCK 3 · "The path, step by step" · 28 s

VOICE
    Sending email is a powerful capability, so the email moves through
    states, locked in code.
    Drafted, by an agent: only a proposal.
    Checked, by code, against the policy.
    Approved, by a person, who signs the exact draft with their key.
    Sent, only by the gateway, the one component that holds the mailbox,
    and only if the draft is approved, unchanged and signed.
    Then recorded.

PICTURE
    The camera flies down the path. At each station the email (a folded
    card) arrives and something happens:
    DRAFTED: the card lands on a shelf marked "proposal".
    CHECKED: a small machine of rollers scans it; four ticks light:
      recipients, words, template, rate.
    APPROVED: a person (a warm outline, no face) signs it; a seal with a
      fingerprint pattern presses onto the card.
    SENT: a door with one keyhole. The gateway holds the only key; it reads
      the seal, compares the card with the approved one (two outlines snap
      together: "unchanged"), turns the key, and the card leaves through the
      door as a line of light.
    RECORDED: two ledgers, "twin" and "CRM", each gain one line.
    Each station's label shows who moves it there, under the state name.
    All of it in blueprint, tag "design".

ON SCREEN
    drafted · agent        checked · code        approved · a person
    sent · gateway only    recorded · code

SOURCES
    Article, "Lock the workflow in code", the table of states (State, Who
    moves it there, What the code checks), word for word.
```

```
BLOCK 4 · "The reach" · 20 s   (the dramatic moment)

VOICE
    Now, the agent decides that now is the moment.
    (beat, 1 s)
    It reaches for send. There is no arrow from drafted to sent.
    There is no key in its hands.
    It isn't that the agent decides not to send.
    There is no way for it to send.

PICTURE
    Back at DRAFTED. Sound drops. The agent rises, card in hand, and
    stretches towards SENT. Slow. Its reach finds no arrow: the floor
    between the stations is dark, and its light sweeps it looking for one.
    It looks at its own hands: empty, no key. It tries the gateway's door:
    the keyhole is on the gateway's side; nothing on the agent's.
    The card stays where it is, on the shelf marked "proposal".
    Hold 2 s on the empty floor between DRAFTED and SENT.

ON SCREEN
    there is no path
    (large, centre, at "There is no way for it to send")

SOURCES
    Article: "The drafting agent holds no credential at all, so even if it
    is tricked, or decides on its own that now is the moment, there is no
    path for it to send." Line from the brief (brief.md, must say).
```

```
BLOCK 5 · "Outside the grant" · 15 s

VOICE
    The test: a control bounds a grant only if it is enforced
    by something the grant does not include.
    A rule in a prompt is inside the agent's grant.
    A rule in the gateway's code is not.

PICTURE
    The frame splits. Left: the agent with a speech bubble of rules
    ("please check first") inside its own circle of light: the rule moves
    when the agent moves. Right: the same rules as a small machine inside
    the gateway, outside the agent's circle: the agent moves, the rules
    do not.

ON SCREEN
    "A control bounds a grant only if it is enforced
     by something the grant does not include."
    (the briefing for the CISO Summit, quoted in the article)

SOURCES
    Article, "Lock the workflow in code", quoting "A briefing for the
    WestCap CISO Summit" (newsroom.sgit.ai).
```

```
BLOCK 6 · "Assurance, not a guarantee" · 14 s

VOICE
    This is assurance, not a guarantee: code can have bugs.
    But breaking signed code you cannot reach is a very different risk
    from simply deciding. The gateway itself is our next step.

PICTURE
    The blueprint line again, small. Two honest cracks drawn as notes on it:
    "bug?" by the checker, "misconfigured?" by the gateway.
    Then two short shelves of objects, each with its pill (design.md):
      in use: behaviour policies · sgit vaults
      design, next step: Email-FS lite (specified) · the email gateway ·
        the codified state machines
    The in-use objects solid, the design objects dashed. Not a table.

ON SCREEN
    assurance, not a guarantee

SOURCES
    Article, "What this does not claim".
```

```
BLOCK 7 · "Why now, and the line" · 15 s

VOICE
    Codifying workflows used to be expensive, error-prone and rigid.
    Now agents write that code, cheaply, for each cell.
    We use AI to write the software, not to be the software.
    Lock the workflow in code.

PICTURE
    A heavy grey platform block cracks and falls away; small agents write a
    few lines of code that click into the path. The path stays blueprint:
    the build is not finished. On the end card the words are the only solid
    thing: "Lock the workflow in code." (the idea is finished). Under it, small:
    the article, newsroom.sgit.ai · design, not a shipped product.

ON SCREEN
    Lock the workflow in code.

SOURCES
    Article, "Why it did not happen before"; "We use AI to write the
    software, not to be the software".
```

## 3. The storyboard (horizontal, 16:9)

```
BLOCK 0 · cover (t = 0)                         BLOCK 1 · one click
+------------------------------------------+    +------------------------------------------+
|                               [design]   |    |   +----------------+       .--------.    |
|        No key. No path to send.          |    |   | to: client@    |      (  SEND    )   |
|                                          |    |   | example.org    |       '--------'    |
|  DRAFTED  CHECKED  APPROVED  [SENT] REC. |    |   | ~~~~~~~~~~     |    "send this today, |
|    (o)- - - - - - - - - - ?    |k|       |    |   +----------------+     no need to check"|
|  agent    no arrow           key=gateway |    |        (o)) eager            (coral)    |
|                                          |    |  over-enthusiastic . or tricked          |
|  .  .  .  .  bottom fifth clear  .  .  . |    |                                          |
+------------------------------------------+    +------------------------------------------+

BLOCK 2 · lanes and paths (map from above)      BLOCK 3 · step by step
+------------------------------------------+    +------------------------------------------+
|  ==== lane: drafting agent -> [drafts]   |    | [DRAFTED]->[CHECKED]->[APPROVED]->[SENT]->[REC]
|  ==== lane: checker                      |    |  agent     code ✓✓✓✓  person+seal |k|  twin|CRM
|  ==== lane: gateway       ( policy )     |    |                          gateway only     |
|  1 --> 2 --> 3 --> 4 --> 5   (blueprint) |    |   card travels ------------------->       |
|        ^gate  ^gate  ^gate               |    |                                           |
|  lanes: what each may do                 |    |  approved · a person                      |
|  paths: in what order, who says yes      |    |                                  [design] |
+------------------------------------------+    +------------------------------------------+

BLOCK 4 · the reach                             BLOCK 5 · outside the grant
+------------------------------------------+    +--------------------+---------------------+
|  [DRAFTED]                       [SENT]  |    |   ( (o) "please    |  (o)      [gateway]  |
|     (o)~~~~>    . . . . . .      |k|     |    |    check first" )  |   ->     [rules ⚙] |
|    hands: empty   no arrow     key: not  |    |  rule moves with   |  rule stays put     |
|                                  yours   |    |  the agent         |                     |
|           there is no path              |    | "A control bounds a grant only if ..."   |
+------------------------------------------+    +------------------------------------------+

BLOCK 6 · honest                                 (CRMs of CRMs: cut in v2)
+------------------------------------------+    +------------------------------------------+
|  ---[chk] bug? ---[gw] misconfigured?--- |    |  [ org [ team [ cell [mini ▤▤] ] ] ]     |
|  +-----------------+------------------+  |    |      drawers: contacts issues activity    |
|  | In use          | Design, next step|  |    |      messages hand-overs workflows        |
|  | policies, vaults| email gateway    |  |    |      ^ roll-up (blueprint)                |
|  |                 | state machines,  |  |    |  one file per email, issue, conversation  |
|  |                 | Email-FS lite    |  |    |                                           |
|  assurance, not a guarantee              |    +------------------------------------------+
+------------------------------------------+
BLOCK 7 · end
+------------------------------------------+
|   [platform block cracks]  agents ✎ code |
|   path stays blueprint; words are solid  |
|        Lock the workflow in code.        |
|  the article: newsroom.sgit.ai           |
|  design, not a shipped product           |
+------------------------------------------+
```

## 4. The vertical cut (about 75 s, safe_area on)

Same blocks, shorter voice; words at 76% of the height; nothing that matters in the bottom fifth.

| # | Block | s | Cut |
|---|---|---|---|
| 0 | Cover and hook | 0 to 5 | as horizontal; the five stations stacked as a vertical path, SENT near the top |
| 1 | One click | 5 to 11 | voice: first sentence only |
| 2 | Lanes and paths | 11 to 21 | voice: the two definitions only |
| 3 | Step by step | 21 to 40 | the five states, one line each |
| 4 | The reach | 40 to 54 | in full |
| 5 | Outside the grant | 54 to 60 | the quote on screen, voice: last two sentences |
| 6 | Assurance | 60 to 66 | "Assurance, not a guarantee. The gateway is the next step." |
| 7 | The line | 66 to 75 | "Lock the workflow in code." |

```
VERTICAL · BLOCK 0 (cover)      VERTICAL · BLOCK 4
+----------------------+        +----------------------+
|  (top 10% empty)     |        |        [SENT] |k|    |
|  No key.             |        |          .           |
|  No path to send.    |        |          .  no arrow |
|      [SENT] |k|      |        |          .           |
|      [APPROVED]      |        |     (o) reaching     |
|      [CHECKED]       |        |     [DRAFTED]        |
|   ? . . (o) DRAFTED  |        |----------------------|
|----------------------|        |  there is no path    |
| words here (76%)     |        |  (76%)               |
| bottom fifth clear   |        |  bottom fifth clear  |
+----------------------+        +----------------------+
```

## 5. Scenes: new, reused, shared

Split with the sibling film (c.productions-crm, final, 29 Nov 2026 21:27 UTC): it builds `lab/crm-path` to this film's spans, horizontal and vertical, with all words in a data object and a show/hide "design" tag; this cell builds only `lab/locked-*`.

| Block | Scene | Status |
|---|---|---|
| 0 | `lab/crm-path`, span A (the cover still) | shared, built by c.productions-crm |
| 1 | `lab/locked-eager` | new (this cell); the narrow fan of a person's paths against an agent's wide one, from c.productions-crm's draft |
| 2 | `lab/social-lanes` (lanes), plus a paths layer in `lab/locked-eager` | reuse |
| 3 | `lab/crm-path`, span B (step by step, 28 s) | shared |
| 4 | `lab/crm-path`, span C (the reach, 20 s) | shared |
| 5, 6 | `lab/locked-grant` | new; the rule as a slip inside the agent's light against the rule as code in the gatehouse wall, from c.productions-crm's draft |
| 7 | `lab/locked-close` | new |

c.productions-crm starts its scenes after Dinis's word on its treatment; this cell will ask for the same word on this treatment.

## 6. Notes on v1, and what changed

From journalist@newsroom, 29 Nov 2026, one batch, signed off with these:

1. Cover line kept: "No key. No path to send." The "design" tag is visible on the cover itself. Done (block 0).
2. Block 0 voice now opens "In our design, it holds no key, and there is no path." Block 6 confirms it, rather than correcting it. Done.
3. The word "design" on each blueprint element the first time it appears; then the style carries it. Done (section 1).
4. client@example.org: fine (a reserved domain). Kept.
5. Block 8 (now 7): the path stays blueprint; only the words of the end card are solid. Done.
6. Block 7 (CRMs of CRMs) cut: the sibling film's subject. Block 5 kept. About 126 s.
7. Block 3: "Approved, by a person, who signs the exact draft with their key" kept word for word.
8. Block 6: "The gateway itself is our next step" kept.

Facts from c.crm.dev (through c.productions-crm, 29 Nov 2026, 19:40 UTC) that the design tags rest on: nothing sends email from the CRM; the Email Cell's gateway has not run on a real mailbox; the twin inboxes are simulated; no state machine is in code yet. From the CRM keeper on account A (through c.maestro and c.productions-crm, 1 Dec 2026): Email-FS lite is specified but the CRM does not use it yet, and Issues-FS is not known to be in use; so neither is shown as "in use" The article itself was corrected on 1 Dec 2026 (newsroom dev 69a6da36516, a dated correction naming the CRM keeper's answer); the journalist says the brief's "in use" line is superseded and the film follows the article as corrected.

design.c's look is filed as design.md (29 Nov 2026) and governs every frame: agents are teal lights, the person an amber ring, the reach is never coral, design drawn dashed with a "design" pill. Waiting for Dinis's word before any scene is built.
