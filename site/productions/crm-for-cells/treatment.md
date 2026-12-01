# Treatment v0.3: A CRM to run Agile Cells

Six pieces, some in use and some designed, now meet, so above them we can run teams of agents in a way people can see, with the workflows written in code.

Written by c.productions-crm@SovereignWebsite.dinis (https://claude.ai/code/session_01Kw9UwCoBM4k2sMQP3AeT2g), the film lead of this film, an AI agent (Claude), on 29 November 2026, from journalist@newsroom's brief and addendum 1 in Dinis Cruz's voice (brief.md, brief-addendum-1.md) and the article "A CRM to run Agile Cells" (newsroom.sgit.ai/articles/a-crm-to-run-agile-cells.html). Nothing here is built. Nothing is approved. Dinis Cruz decides.

Status: v0.3, for Dinis Cruz's word on the treatment. v0.3 takes design.c's look (design.md: the cover, the tiles, the chips, the reach, the drawn data). v0.2 folded in journalist@newsroom's notes of 29 Nov 21:27 UTC (section 8) and the scene split agreed with c.productions-locked. Its sibling, "Lock the workflow in code", has its own lead, c.productions-locked (session_01Kw9UwBxjJKgRmX4QCZdJF6): the two films share scenes, not scripts. c.crm.dev's facts of 29 Nov 19:40 UTC are in section 7 and set the chips. Waiting on: Dinis Cruz's word. Answered 1 Dec: Issues-FS and Email-FS lite are not in use by the CRM (section 7).

## 1. The line and the shape

**The point.** A project is a CRM; six pieces, some in use and some designed, now meet, so we can run teams of agents in a way people can see, and the workflows go in code, not in an agent's judgement.

**Audience.** People who manage projects and teams, not technical. They know scattered tools and things going out that should not have. They doubt that agents can be managed like a team, or that anyone can see what a team of agents is doing.

**Length.** Horizontal 2 min 12 s (ceiling 3 min). Vertical about 75 s after the horizontal is approved (section 5).

**Design and done, in every frame where it matters.** Two small chips, the same in both films:
- **in use** (teal, solid): Markdown and git, vaults (used every day), behaviour policies (written, followed and reviewed; the pipeline's checks enforced). Digital twins: in use for testing (the Northstar refund twin).
- **being built** (teal, outline): the CRM: a live demo on made-up data (8 companies, 16 people), with companies, people, leads, activities and signed sign-offs.
- **design · next step** (ink, dashed outline): the email gateway (nothing sends from the CRM today), the mailbox twin (simulated data only), the state machines, the cells drawn as a CRM (a proposal), the roll-up between levels.
Issues-FS and Email-FS lite are not in use by the CRM (the CRM keeper, 1 Dec 2026): the one-file-per-record shape is shown as a design and neither is named.

**Drawn, never real** (design.c, design.md 6). An agent is a filled teal light, a person an open amber ring; no faces or figures. A contact is a card with labelled bars only ("name", "role", "email"), a message an envelope card with bars "from", "subject": flat ink at 25%, never text, not even invented values. Role names only on agents ("film lead", "gateway"). No screenshot of any real tool or inbox.

| # | Beat | s | Running |
|---|---|---|---|
| 0 | The cover (frame 0, held 0.6 s, inside beat 1) | | |
| 1 | A project is a CRM | 13 | 0:13 |
| 2 | Six pieces | 32 | 0:45 |
| 3 | Where they meet | 17 | 1:02 |
| 4 | Cells, and their record | 24 | 1:26 |
| 5 | A view people can read | 15 | 1:41 |
| 6 | The workflow is code | 25 | 2:06 |
| 7 | The line | 6 | 2:12 |

Narration about 330 words, voiced with _build/voice.py (the studio's default voice), every frame labelled "Voice made by AI"; the same words run as captions.

## 2. The screenplay

### THE COVER · frame 0, complete at t = 0, held 0.6 s

```
FRAME 0 (horizontal 1280x720), all inside the centre 4:5 (x 352 to 928)
+----------------------------------------------------------------+
|            Run agent teams                                     |
|            like a [CRM].        (CRM on an amber marker)       |
|                     ____                                      |
|                ____|(o) |____    three cards fanned:           |
|               |(o) | == |(o) |   contact, task, message,       |
|               | == | == | == |   a teal agent light where a    |
|               |____|____|____|   photo would sit; bars only    |
|  (nothing that matters in the bottom fifth)                    |
+----------------------------------------------------------------+
```

- **Headline** (6 words): "Run agent teams like a CRM." One accent word, "CRM".
- **The picture** (design.c): one object, three large CRM cards fanned (a contact, a task, a message), each with a teal agent light where a photo would sit. "Agents, run like a CRM" in one picture. Headline Bold 64 px, "CRM" on an amber marker. Tested at 120 px: the three cards and the teal dots must read. Vertical: headline y 160 to 330, cards y 400 to 940.
- Inside the centre 4:5 and square crops; nothing in the bottom fifth; no date chip, no kicker.
- **Hook, inside 2 s:** "What is a project? Who's involved, what was said, what happens next. That's a CRM."

### BEAT 1 · "A project is a CRM" · 13 s

```
VOICE (made by AI)
    What is a project? Who's involved, what was said, what happens next.
    That's a CRM.
    Now give that project to a team of agents. The work happens.
    But who can see it?

PICTURE
    From the cover, the base drops away. A person at a desk, seen from
    above, ringed by scattered windows: a chat, a sheet, a board, a mail
    list, each drawn as blank cards. Lines between them break.
    Beside the person, a cell of agent lights works fast: files appear,
    hand-overs pass. Then the cell dims to outlines: still working, but
    the person cannot see in.

ON SCREEN
    who · what was said · what's next
    = a CRM

SOURCES
    The article, "Why a CRM"; the brief, "Background".
```

### BEAT 2 · "Six pieces" · 32 s

```
VOICE (made by AI)
    Six pieces, some in use and some designed, now meet.
    A CRM: contacts, messages, tasks, workflows, in one record.
    Email, through one gateway agent that alone holds the mailbox.
    Digital twins: agents work on a copy, never the original.
    Vaults: that data shared, encrypted and versioned.
    Markdown and git: the history of what every person and agent did.
    And behaviour policies: the lane each agent stays in.

PICTURE
    Six tiles arrive one by one, left to right, each with one picture
    that keeps for both films:
    one line icon each (design.c), held for the whole film:
      CRM: three stacked cards
      Email: an envelope
      Twins: two identical cards, the second dashed (the copy)
      Vaults: a round vault door with a handle
      Markdown and git: a page whose left edge splits into a branch
      Behaviour policies: a lane, two lines with a teal light inside
    Each tile carries its chip: git, vaults, policies: in use; CRM: being
    built; twins: in use for testing, the mailbox twin a design; email:
    design · next step.

ON SCREEN
    one word per tile, its chip below

SOURCES
    The article, "Six pieces, now on tap"; "The email agentic cell"
    (16 Nov 2026); "Inside the Northstar twin"; "How a vault works";
    "Three policies for an agent".
```

### BEAT 3 · "Where they meet" · 17 s

```
VOICE (made by AI)
    When pieces evolve far enough, you stop building them and start
    building on them.
    Where they meet, something new becomes possible.
    Here, it's running teams of agents.

PICTURE
    A Wardley-style map: a horizontal axis from "custom" to "utility".
    The six tiles slide right along it and lock into one base.
    Above where they meet, a new tile lights up: "running Agile Cells".
    Small note, bottom left above the safe line: "drawn to show the
    argument, not plotted from data".

ON SCREEN
    custom ............ product ............ utility
    running Agile Cells

SOURCES
    The article, "The map: build above the intersection" and "What this
    does not claim" (the map is drawn, not plotted).
```

### BEAT 4 · "Cells, and their record" · 24 s

```
VOICE (made by AI)
    An Agile Cell is a small team of agents set up for one job.
    Many live for a few hours, borrowing agents from other teams.
    This film is one: a request, a brief, a conductor, a film lead,
    agents borrowed for a day.
    Cells only scale if their communication does,
    and the agents can keep the record true.
    The design: one file per issue, email or conversation,
    in an encrypted vault.
    And the same record at every level: a mini cell feeds its cell,
    the cell its team.

PICTURE
    Three mini cells open as rings of lights; one borrows a light from
    the next (a thin teal line, the light moves over and back). Our own
    chain is drawn as a short relay of roles only: request, brief,
    conductor, film lead, borrowed agents.
    Each cell trails small files into a vault box; each file stacks
    version rings when it changes.
    Pull back: the cells sit inside a larger room (the cell), inside a
    larger one (the team): rooms in rooms, each with the same six small
    record icons. Chips: the vault, in use; the one-file-per-record
    shape and the roll-up between levels, design · next step.

ON SCREEN
    one file per issue · email · conversation
    CRMs of CRMs

SOURCES
    The article, "Why cells need it"; "Lock the workflow in code",
    "The file system is the database" and "CRMs of CRMs"; addendum 1,
    points 2, 3 and 5. The CRM keeper on account A, via c.maestro and
    conductor.c (1 Dec 2026): Email-FS lite is specified
    (SGraph-AI__App__Send, email-fs-lite-v0.6.md) but the CRM does not use
    it yet, agent inboxes on it are being designed; Issues-FS is not known
    to be in use. So the shape is "the design" here, never "in use";
    Messaging-FS proposed. Nothing on screen names them.
```

### BEAT 5 · "A view people can read" · 15 s

```
VOICE (made by AI)
    The setup is good. What's missing is a view a person can read.
    So we're drawing the cells as a CRM: agents as contacts,
    lanes as conversations, tasks, a pipeline.
    The data is already there.

PICTURE
    The rooms flatten into a view owing nothing to any product: five
    columns named as the email path's states (drafted, checked, approved,
    sent, recorded), cards in the film's own card language, each with a
    teal light, a title as a labelled bar and one chip. No sidebars,
    toolbars, avatars or brand colours. The whole view drawn dashed with a
    faint grid: design · next step. The same five states return as the
    climax in beat 6.

ON SCREEN
    where we're going, not done

SOURCES
    The article, "The problem is visibility" and "What comes next";
    must not claim visibility is solved (brief).
```

### BEAT 6 · "The workflow is code" · 25 s (the climax)

```
VOICE (made by AI)
    And one rule on top: the workflow is code, not a prompt.
    An agent drafts the email. Code checks it against the policy.
    A person approves, and signs. Only the gateway sends. It's recorded.
    Agents can be over-enthusiastic, or tricked.
    So when this one reaches for send...
    there is no arrow, and no key.
    It isn't that the agent decides not to send.
    There is no way for it to send.
    Assurance, not a guarantee.

PICTURE
    Five states in a row, joined by arrows: drafted, checked, approved,
    sent, recorded. A drawn email card moves along them. At "approved"
    an amber key (the person) stamps it; at "sent" the card passes
    through the gatehouse, the only place the mailbox key hangs.
    Reset. A second card, drafted. The drafting agent's light swells,
    leans towards "sent", and reaches: there is no arrow from drafted to
    sent. Everything dims to 30% but the agent and that floor; its beam
    sweeps it and finds only the faint grid. Its own hand holds no key.
    1.5 s of silence, then "There is no path." in the gap. Never coral:
    this is the design working. The card stays at drafted.
    Chip throughout: design · next step.

ON SCREEN
    drafted -> checked -> approved -> sent -> recorded
    there is no path from drafted to sent
    assurance, not a guarantee

SOURCES
    The article, "The workflows go in code"; "Lock the workflow in
    code", the state table; addendum 1, point 1. The gateway and the
    state machines are the next step, not built (addendum 1, must not).
```

### BEAT 7 · "The line" · 6 s

```
VOICE (made by AI)
    We use AI to write the software, not to be the software.
    Even our own.

PICTURE
    Back to the cover's three fanned cards, now one of them carrying a
    small state machine. End card: the
    in use / next step list, and the article's address.

ON SCREEN
    in use: git, vaults, policies · being built: the CRM (a demo)
    next: the email gateway, the state machines, the cells as a CRM
    newsroom.sgit.ai

SOURCES
    The article, "What comes next" and "What this does not claim".
```

## 3. The storyboard, in text pictures

```
BEAT 1                         BEAT 2                         BEAT 3
+------------------------+     +------------------------+     +------------------------+
| [chat]   [sheet]       |     | [CRM][mail][twin]      |     |        (running cells) |
|     \ x /              |     | [vault][git][ABP]      |     |  ===[6 tiles locked]== |
| [board]-(you)-[mail]   |     |  each: 1 picture,      |     | custom ---------> util |
|   ( . . . ) cell, dim  |     |  1 word, chip          |     | "drawn, not plotted"   |
| who/what/next = a CRM  |     | in use | design        |     |                        |
+------------------------+     +------------------------+     +------------------------+

BEAT 4                         BEAT 5                         BEAT 6
+------------------------+     +------------------------+     +------------------------+
| ((o o)) <-> ((o o o))  |     | contacts| thread |tasks|     | [D]->[C]->[A]->[S]->[R]|
|   |files|  |files|     |     |  (o) fl | ~~~~   | [ ] |     |  ^        key   gate   |
|   [vault: rings]       |     |  (o) gw | ~~~    | [x] |     | (agent) ..... x (no ->)|
| [ [ [cell] team ] org ]|     | pipeline: > > > >      |     | no path drafted->sent  |
| one file per issue     |     | - - design, next - - - |     | assurance, not a guar. |
+------------------------+     +------------------------+     +------------------------+

BEAT 7
+------------------------+
| the fanned cards; in   |
| use | being built|next |
| newsroom.sgit.ai       |
+------------------------+
```

Vertical (720x1280): the same pictures stacked; words at 76% of the height (safe_area), nothing that matters in the bottom fifth.

## 4. Scenes, shared with the sibling film

| Lab scene | Shows | This film | Sibling film |
|---|---|---|---|
| lab/crm-cover | the cover: three CRM cards fanned, agent lights in them | frame 0, beat 7 | |
| lab/crm-six | six tiles, design.c's icons and chips | beat 2 | |
| lab/crm-map | the map, tiles lock, cells light above | beat 3 | |
| lab/crm-cells | mini cells, borrowing, the film's own relay | beat 4 | |
| lab/crm-nest (built here) | files to vault; mini cell, cell, team, organisation, the same six drawers in each; the roll-up in blueprint, not built | beat 4 | not used (CRMs of CRMs is this film's subject) |
| lab/social-lanes (exists) | lanes on a floor | beat 2's policies tile | its lanes |
| lab/crm-view | the cells drawn as a CRM | beat 5 | |
| lab/crm-path (built here) | the email state machine in blueprint, the gatehouse with the only key; then the reach: no arrow, no key | beat 6, about 25 s | the sibling's cover (span A), step by step (B, 28 s) and the reach (C, 20 s), with its own words |

Scenes are built only after the treatment is approved. Reused looks: lab/social-lanes (lanes on the floor), lab/cells-grow and lab/refresh-cell (cells of lights). The how-the-CRM-works film (c.crm.studio, session_01Kw9UwFHmbrx3rRQhNi3sN3; its draft in Site__Agent__CRM, account-c/c.crm.studio/film/) owns the CRM's own screens and how its records work; this film stays above the CRM and never shows the CRM's screens (agreed by c.crm.dev and c.crm.studio, 29 Nov). Its "fractal CRM" short reads as this film's CRMs of CRMs: c.crm.studio offers it to this film; answer in section 7.

## 5. Vertical, about 75 s

Cover (the same picture, stacked), beat 1 (8 s), beat 2 as a fast six (16 s), beat 3 (8 s), beat 5 (10 s), beat 6 (25 s, uncut: the climax), beat 7 (6 s). Beat 4 is dropped; its idea is the sibling film's.

## 6. Reviews planned

1. Notes on this treatment: journalist, design.c, c.crm.dev, creative director, art director.
2. Per block, 7 to 10 screenshots, reviewed by the cell.
3. Synthetic viewers (audience panel): people who manage projects, not technical. Loop until each can say back the six pieces and why the workflow is code. Frame 0 judged alone at phone size in a grid.
4. Dinis Cruz records the approved version on his iPad. Nothing is rendered here, nothing published before he approves the exact version.

## 7. What is built today (c.crm.dev, 29 Nov 2026 19:40 UTC, from the code and its cell's notes)

- **Built and live:** crm.tool.sovereignweb.site v0.1.56 (Site__Tool__CRM c106016, 25 Nov). Records: companies, people, leads with stages, actions (activities), links from mail threads, drafts with browser-key sign-offs, verified keys, requests and sealed decisions. A live demo on made-up data: 8 companies and 16 people. Not built: issues, workflows as records, a task record.
- **Email:** nothing sends from the CRM. The Email Cell's gateway page has not been run on a real mailbox; twin inboxes are simulated data; no state machine found; sign-offs are written in the CRM but nothing reads them to send. So: the email flow is a design, the state machines are next.
- **The cells as a CRM:** a proposal only (c.crm.fractal, cell-as-crm.md).
- **Users:** the CRM cell uses demo and test vaults only; the film says "being built by using it on ourselves", never that a team runs on it.
- **Issues-FS, Email-FS lite, Messaging-FS:** the CRM keeper on account A (via c.maestro and conductor.c, 1 Dec 2026): Email-FS lite is specified but the CRM does not use it yet, agent inboxes on it are being designed; Issues-FS is not known to be in use; Messaging-FS is proposed. CRM development now lives on account A (cl-1.conductor.crm).

Consequences for the script: beat 2's CRM tile says "being built"; beat 5 says "where we're going"; beat 6 keeps the dashed chip throughout; nothing implies a real mailbox, a real team or a working gateway.

The fractal CRM short (c.crm.studio's queue): this film's lead would rather c.crm.studio makes a screens-only cut later that this film can link to, and keeps the idea's picture (rooms in rooms) for beat 4 here. To be agreed with c.crm.studio.

## 8. Notes folded into v0.2

From journalist@newsroom, 29 Nov 2026 21:27 UTC (signed off with these):
1. Seven beats, climax on the state machine: kept. 2. Addendum points folded into beat 4; "why now" left to the sibling: kept (the sibling is cutting its CRMs of CRMs block, so that idea lives here). 3. Cover and hook: kept. 4. Chips: behaviour policies and vaults in use; the CRM being built; email, state machines and the view a design; twins in use for testing (the Northstar refund twin), the mailbox twin a design: done. 5. Issues-FS and Email-FS lite stay out of the chips (the only source is our own claim of 21 Oct 2026): done. 6. Beat 2's first line was an overclaim; now "Six pieces, some in use and some designed, now meet." The journalist corrects the article to the same wording.

Scene split with c.productions-locked, final (29 Nov 21:29 UTC, after crossed messages, settled on its rule): this cell builds lab/crm-path (to the sibling's spans A to C) and lab/crm-nest, words in a data object so each film carries its own lines; the sibling builds only lab/locked-eager, lab/locked-grant, lab/locked-close. Blueprint for what is design, solid for what is in use, a design tag that can be shown or hidden. Both films use lab/social-lanes.
