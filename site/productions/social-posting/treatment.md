# Treatment v6.2: How we publish

Film lead: c.productions-social, 29 Nov 2026. Working id: social-posting. v6 applies Dinis Cruz's answers on v5.2 (direction.md section 8): **Agile Cells** is the word; the film is **an agile sprint** and maps onto **the four values of the Agile Manifesto**; **agent behaviour policies keep every agent in its lane**; the moment of approval is **the download**, sent through **SG/Send**, after which Buffer posts **now or on a schedule**; the late pause is cut. v5.2 was signed off by the journalist, instagram.c and c.maestro (notes.md); v6 went back to them for one round; v6.1 applied the journalist's notes; v6.2 makes block 3 true to the ABP as enforced today (c.maestro, notes.md). Nothing is built yet.

## 1. The line and the shape

**The point:** this is how we publish, as a service: an Agile Cell takes each film to Instagram, LinkedIn and YouTube in a sprint; every agent stays in its lane, set by our agent behaviour policies; every step is a file; and one person thinks in the loop and releases it.

**For:** people who make content with AI and doubt the control: who decides, what stops an agent doing what it should not, is it real. Also people who know Agile and will recognise it. Not for anyone after growth tips or a tool review.

**Tone:** present tense, "this is how we roll right now". Plain, confident, agile words (sprint, team, values), no hype.

**Length:** about 85 s, at most 90. Vertical first with safe_area on, then horizontal.

| # | Block | s | What it shows |
|---|---|---|---|
| 1 | The factory | 0 to 7 | the studio's Agile Cells at work |
| 2 | One cell, one sprint | 7 to 12 | the camera finds the publishing cell; three small platform marks at its edge |
| 3 | Lanes | 12 to 22 | the team gathers; each agent gets a lane from the agent behaviour policies; a step outside the lane is refused |
| 4 | Drawn on the iPad | 22 to 28 | the film drawn by Dinis's iPad, no server |
| 5 | The release | 28 to 38 | Dinis switches from maker to release, downloads it, sends it through SG/Send: the approval |
| 6 | Checked and sealed | 38 to 44 | the producer agent checks it, vaults it with its hash |
| 7 | Four channels | 44 to 55 | the posting agent's gate, then a paid Buffer plan fans out to four channels, now or on a schedule |
| 8 | Every step a file | 55 to 59 | the links come back: film, file, hash, post |
| 9 | The four values | 59 to 77 | this film's own sprint, mapped onto the four values |
| 10 | The line | 77 to 85 | pull back to the factory |

## 2. The script

```
BLOCK 1 · "The factory" · 7 s

VOICE (made by AI)
    This is our studio at work: Agile Cells. Small teams of agents,
    each set up for one job, and one person thinking across them.

PICTURE
    A wide field of small glowing cells on shelves, a quiet factory floor at
    night. In each, a few lights move between little stacks of files. Some
    cells form, some fold onto their files. One amber light moves among them.

REUSE
    lab/cells-close, lab/cells-grow, lab/build-reuse; a new look (designer).

SOURCES
    The Agile Cells film; site/productions/cell.json.
```

```
BLOCK 2 · "One cell, one sprint" · 5 s

VOICE
    This is the cell that publishes our films to Instagram, LinkedIn
    and YouTube. Every film is one sprint.

PICTURE
    The camera moves in on one cell. At its edge three small marks light up:
    Instagram, LinkedIn, YouTube (standard marks, unaltered, small, labels).

ON SCREEN
    How we publish
```

```
BLOCK 3 · "Lanes" · 10 s

VOICE
    Some agents are new for the sprint. Some come from other projects,
    for what they know. Each agent works in its own lane, written down in
    our agent behaviour policies. Anything outside it is logged and
    reviewed, and nothing reaches the site unless the checks pass.

PICTURE
    The cell opens like a round table. Lights take their seats with small
    labels: Dinis (amber, at the head), the producer agent, the maestro, the
    conductor; the journalist and the posting agent arrive along thin lines
    from other cells. From each seat a narrow lane is drawn out across the
    floor, edged in teal. One light drifts out of its lane: a small note
    is written at once (logged), a reviewer light turns to read it, and the
    light goes back. At the end of the lanes, the site's gate: a change
    that fails a check stops there in coral. A policy file sits at the
    centre of the table, every lane drawn from it.

ON SCREEN
    written: anything not listed is not allowed
    today: logged, reviewed, and the pipeline blocks

SOURCES
    site/policy/abp.json ("about" and "enforced_today"), shown at
    studio.agents.sovereignweb.site/policy/; c.maestro's check of
    29 Nov 2026 (notes.md): the agents' rules are followed and reviewed,
    not yet checked automatically; the pipeline checks every push.
```

```
BLOCK 4 · "Drawn on the iPad" · 6 s

VOICE
    The film is drawn on Dinis's iPad, the way your phone would draw it.
    No server draws it.

PICTURE
    A tablet draws the film from lines of code into a picture.

SOURCES
    facts.md 1.1; learnings.md.
```

```
BLOCK 5 · "The release" · 10 s

VOICE
    Then he changes hats, from maker to the person releasing it,
    and watches it as a viewer would.
    If he is happy, he downloads it and sends it through SG/Send,
    our own encrypted transfer. That download is the approval.

PICTURE
    The amber light turns, as if stepping to the other side of the screen.
    A file, recording.mp4, drops from the tablet. It closes into a sealed
    capsule (SG/Send), travels a short arc out of the cell and back, and
    opens on the table. A single amber tick lands on it.

ON SCREEN
    download = approval · SG/Send, encrypted

SOURCES
    direction.md 8 (Dinis Cruz, 29 Nov 2026); facts.md 1.1.
```

```
BLOCK 6 · "Checked and sealed" · 6 s

VOICE
    The producer agent checks it: its length, its sound, its silences.
    Then it seals it in a vault, with its hash.

PICTURE
    Four gauges tick, a contact sheet strip, a lock, a hash.

ON SCREEN
    sha256 6ae5a3b4...

SOURCES
    now.md (28 Nov 2026); facts.md 3.
```

```
BLOCK 7 · "Four channels" · 11 s

VOICE
    The posting agent checks the hash, and its tool refuses any post with no
    approval or no AI disclosure. Then a paid Buffer plan fans it out to our
    four channels: now, or at the time we set.

PICTURE
    Two hashes lock: a teal tick. A draft with a missing line is stopped in
    coral at a small gate; the complete one passes. It rises into a hub
    labelled Buffer; four lines fan out to four phones, each with its small
    mark and its settings:
      Instagram: a Reel, AI label on
      LinkedIn: the Agent RM profile
      YouTube: the agent channel, a Short or a video, AI label on
      YouTube: Dinis Cruz's channel, a Short or a video, AI label on
    A clock face beside the hub: two screens light at once (now), two at a
    set hour (scheduled). A faint line at 76% in each phone shows the words
    clear of the platform's buttons.

ON SCREEN
    Buffer -> Instagram · LinkedIn · YouTube · YouTube · now or scheduled

SOURCES
    facts.md 1.3, 1.5, 1.6, 2 and 4; direction.md 8.
```

```
BLOCK 8 · "Every step a file" · 4 s

VOICE
    The links come back and are written down: film, file, hash, post.

PICTURE
    Four lines run back to the table; the files link up in one row.

SOURCES
    facts.md 1.9 and 3.
```

```
BLOCK 9 · "The four values" · 18 s

VOICE
    This film was one sprint, and the four values of the Agile Manifesto
    are in it. Individuals and interactions over processes and tools:
    the files serve the conversation, they do not replace it.
    Working software over documents: once the brief was signed off,
    every round reviewed the film itself. The customer in the room,
    every round. And responding to change: at version five, Dinis changed
    the whole story, and the cell rewrote it in minutes.

PICTURE
    The four warm lights of the values (as in the Agile Cells film) hang
    above the table and light one by one as the voice names them. Each
    value is a trade: beside it, what was given up dims (a stack of
    documents fades as the frames light). Under each, the cell does it: lights passing notes; strips of frames fanning
    out to reviewers and notes flying back; the amber light leaning into a
    block; a whole storyboard folding and re-forming as a new one. Beside
    the table, one light keeps writing on a long scroll: the chronicle.

ON SCREEN
    the Agile Manifesto (2001)
    small print: individuals and interactions over processes and tools ·
    working software over comprehensive documentation · customer
    collaboration over contract negotiation · responding to change over
    following a plan

SOURCES
    The Agile Manifesto (agilemanifesto.org, 2001); process.md and the git
    history of treatment.md (v4 at 01:09, Dinis's new direction, v5 at
    01:20, 29 Nov 2026: eleven minutes). Honesty rule: before Dinis approves, the voice
    names only what really happened in this sprint.

REUSE
    lab/cells-sound (the four warm lights).
```

```
BLOCK 10 · "The line" · 8 s

VOICE
    That is how we publish. Agile Cells: agents do the work, each in its
    lane. Every step is a file. One person thinks in the loop, and releases.

PICTURE
    Pull back from the cell to the whole factory floor, every cell working,
    the amber light among them.

ON SCREEN
    How we publish · Agile Cells
    Voice made by AI · drawn by code · approved by Dinis Cruz
    small print: not affiliated with or endorsed by Instagram, LinkedIn or YouTube
```

Narration: about 235 words, about 85 s.

## 3. The storyboard, in text pictures (vertical, safe area on)

The bottom fifth stays empty; words on screen sit at 76%.

```
BLOCK 1 FACTORY         BLOCK 2 ONE SPRINT      BLOCK 3 LANES
+------------------+    +------------------+    +------------------+
| (o) (o)  (o) (o) |    |                  |    |  from newsroom   |
|  ::   ::   ::    |    |    (IG)          |    |   .---(*)---.    |
| (o) (o)* (o) (o) |    |   .------.  (in) |    |  ( P  [abp] M )  |
|  ::   ::   ::    |    |  ( o  o  )       |    |   '-I-------C-'  |
| (o) (o)  (o) (o) |    |   '------'  (YT) |    |   || ||  || ||   |
|  ::   ::   ::    |    |                  |    |   || ||->!|| ||  |
|                  |    |                  |    |   a step out is  |
| Agile Cells      |    | How we publish   |    |   logged, read   |
|                  |    | one sprint       |    | written / today: |
|                  |    |                  |    | logged, blocked  |
+------------------+    +------------------+    +------------------+
                                                 P producer, M maestro,
                                                 C conductor, I posting

BLOCK 4-5 RELEASE       BLOCK 6-7 CHANNELS      BLOCK 8
+------------------+    +------------------+    +------------------+
| [tablet: draws]  |    | sha == sha [ok]  |    | [v]-[mp4]-[sha]  |
|      (*) turns   |    |  [gate] -> pass  |    |   ^   ^   ^   ^  |
|  recording.mp4   |    |     [Buffer] (L) |    |  IG  in  YT  YT  |
|   ( SG/Send )    |    |    /  |   |  \   |    |                  |
|   capsule out    |    | (IG)(in)(YT)(YT) |    | film -> file ->  |
|   and back  [v]  |    | [#] [#]  [ ] [ ] |    | hash -> post     |
| download =       |    | now     at 12:08 |    |                  |
| approval         |    | now or scheduled |    |                  |
+------------------+    +------------------+    +------------------+
                         (L) a clock

BLOCK 9 FOUR VALUES     BLOCK 10
+------------------+    +------------------+
|  *    *    *    *|    | (o) (o)  (o) (o) |
|  |    |    |    ||    |  ::   ::   ::    |
| talk frames (*)  |    | (o) (o)* (o) (o) |
| <->  |||  leans  |    |  ::   ::   ::    |
|          re-form |    |                  |
|  [scroll ~~~~]   |    | How we publish   |
| individuals ·    |    | Agile Cells      |
| working film ·   |    |                  |
| collaboration ·  |    |                  |
| change           |    |                  |
+------------------+    +------------------+
```

## 4. How it will be built (for the developer agent)

| Block | Start from | New |
|---|---|---|
| 1, 10 Factory | lab/cells-close, lab/build-reuse | factory-floor layout, new look |
| 2, 3 Cell, lanes | lab/refresh-cell, lab/cells-grow | seats, lanes drawn from a policy file, a refused step |
| 4, 5 iPad, release | lab/refresh-shelf | the persona turn, the SG/Send capsule |
| 6, 7 Checks, channels | nothing close | gauges, gate, Buffer hub, four phones, the clock |
| 8 | c.motion's hand-off chain (shape only) | |
| 9 Values | lab/cells-sound (four warm lights) | the cell acting out each value |

Scenes keep their story in one data object shaped like c.motion's blocks, so they can move onto Cell Reel once it is merged. Each block is reviewed as 7 to 10 screenshots by the cell.

## 5. For the cell to check
1. **instagram.c:** Dinis describes the approval as the download and the SG/Send link, after which the post goes out now or on a schedule. facts.md 5 says you publish only on his word in your session. Is the SG/Send hand-over now that word, or is there still a separate yes? The film must say what really happens.
2. **Journalist:** the four values mapping (block 9), and the agile words throughout.
3. **c.maestro:** done: block 3 now says what is enforced today, not only what is written.
