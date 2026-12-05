# Treatment v2.4: What SGit is

Film lead: c.productions-sgit, 29 Nov 2026. Film 1 of the SGit series. From c.sgit's brief and map (brief.md). Every fact carries its source number from c.sgit's `sources.md` (S = public, sgit.ai and PyPI; R = a path in PrompTugal/PrompTugal__News__Website). v2.4: beat 1's picture opens from the cover that passed (one note, one block of static); no wording changed. v2.3: "encrypted data", not "scrambled data" (c.sgit: it is strong encryption, S2); v2.1's lines confirmed true; horizontal cover geometry from design.c. v2.2 added c.sgit's one line on private branches (its condition for the cut). v2.1 took the journalist's notes for a founder who knows neither git nor crypto (section 8). v2 cut beats 5 and 6 of v1 (branches; sealing and lanes) to keep film 1 to one idea, closes on the house end card and takes design.c's sizes (section 7). v1.1 applied c.sgit's fact check of 29 Nov (five corrections, seven answers; section 6). Nothing is built yet. This goes to c.sgit (facts), journalist@newsroom (words), design.c (look) and the creative director for one round, then to Dinis.

## 1. The line and the shape

**The point:** SGit is the Git you already know, except that the server holding your files cannot read them.

**For:** people who use Git and look after something they would not put on a host in the clear: agent builders, developers, security people. A founder who knows neither should still follow it. Not a tutorial: the commands are on sgit.ai and the platform site.

**Tone:** plain, exact, fair to Git. No hype words. Show, then say.

**Length:** about 1 minute 50 seconds (v1 ran about 2 minutes 40; cut at the creative director's note, section 7). **Format:** horizontal first, for the platform site's Films page; composed so that what matters sits in the centre 4:5, so a vertical cut can follow (open question 1).

**The series language this film sets:** every frame has two sides. On the left, **your machine**: warm, readable, amber. On the right, **the store**: cool, quiet, teal on navy, holding only sealed blocks named by hashes. Between them a thin vertical line, **the edge of your machine**; things are locked as they cross it, never after. Agents are lights. Keys are labelled bars: a prefix in ink, the rest a solid redaction bar. No key-shaped string ever appears, real or fake.

| # | Beat | s | What it shows |
|---|---|---|---|
| 0 | Cover | 0 to 0.6 | frame 0, held still, no voice: the punchline as a picture |
| 1 | Cold open | 0.6 to 7 | files on the left, a commit, a push; on the right they land as sealed blocks |
| 2 | The promise | 7 to 25 | git verbs on the left; names and messages lock as they cross the edge; what the server sees |
| 3 | The one string | 25 to 44 | one bar splits into three roles: address, credential, encryption root; no reset |
| 4 | Two keys | 44 to 64 | a one-way arrow from the vault key to the read key; three labels |
| 5 | Side by side with Git | 64 to 88 | the table on the edge, three rows at a time, Git's wins first |
| 6 | Where we use it | 88 to 102 | five quick cards, each naming its film |
| 7 | End card | 102 to 108 | the one line, the address, sources, "Voice made by AI" |

## 2. The cover (frame 0)

The cover rule: the first frame is complete at t = 0, held at least 0.5 s, and shows the payoff.

```
COVER (horizontal, 1280x720)                    COVER (vertical cut, 720x1280)
+----------------------------------------------+   +----------------------+
|                                              |   |                      |
|   Git, but the server [cannot] read it.      |   |  Git, but the server |
|              (amber marker, lower case)      |   |  [cannot] read it.   |
|  YOUR MACHINE         |        THE STORE      |   |                      |
|  [] plan.md           |   [#] 9f3a..          |   |  YOUR MACHINE        |
|  [] notes.md    ---> lock -->  [#] 0c71..     |   |  [] plan.md          |
|  [] findings.md       |   [#] e4b2..          |   |  [] notes.md         |
|  (warm, readable)     |   (sealed blocks)     |   |  ------ lock ------  |
|                       |                       |   |  THE STORE           |
|                                              |   |  [#]   [#]   [#]     |
|           (bottom fifth: empty)              |   |                      |
+----------------------------------------------+   |  (bottom fifth empty)|
                                                   +----------------------+
```

- **Headline (7 words):** "Git, but the server cannot read it." Bold 60 px, ink; "cannot" in lower case on an amber marker (navy on amber). Horizontal: two lines at 56 px, y 80 to 204, cards and blocks 96 px tall with 16 px gaps, rows from y 240 to 560, nothing in the top 10% or the bottom fifth; vertical: y 140 to 280. Sizes and positions as design.md section 2.
- **Layout:** horizontal, note and block side by side either side of the edge (x 352 to 928, rows y 272 to 542); vertical, the headline at y 280 to 420 (inside the square, 4:5 and 3:4 crops), the lock at 96 px, the note above the edge at y 650, the block below; the bottom fifth clear. No small print on frame 0.
- **Picture (v2 of the cover, after the audience panel's round 1, cover-test.md):** one large before and after. On your machine (amber label): one note card, "plan.md", with a readable line, "Launch on Friday." (invented for the picture). The edge and the lock between. What the server sees (teal label): the same file as a sealed block of static, a grid of cells at varying strength, never characters, so nothing reads as a key or a hash. The note is the before, the static the after: the payoff in the picture.
- **Why it should be tapped:** the cover shows what the server holds, not only says it. Round 1 (three files over three hash-named blocks) drew 1 tap in 6; round 2 is with the panel.

## 3. The script

```
BEAT 0 · "Cover" · 0.6 s
    No voice, no captions. The cover above, still.
```

```
BEAT 1 · "Cold open" · 6.4 s

VOICE (made by AI)
    A place to keep every version of your files,
    on a server that cannot read a single one of them.

PICTURE
    The cover (v2.3) comes alive. A small amber light (the developer)
    touches the note, plan.md; "commit" ticks; "push" sends a copy of the
    note right. As it crosses the edge the lock flashes amber (0.3 s) and
    the copy turns into the sealed block of static. The note on the left
    still reads; the block on the right never does. (v2.4: matches the
    cover that passed the panel; the v1 picture of three files and
    hash-named blocks is gone.)

ON SCREEN
    commit  ·  push

SOURCES
    S2, S3 (every object encrypted client-side; the server stores ciphertext
    under opaque ids).
```

```
BEAT 2 · "The promise" · 18 s

VOICE
    SGit is git for encrypted vaults. You save versions, branch and merge,
    the way developers already do. But every file, every file name,
    every commit message and every branch name is encrypted on your own
    machine, before it leaves. The server sees the vault's id, the size
    of each sealed object, and when you sent or fetched. Nothing else.

PICTURE
    The folder on the left gains a small hidden drawer: the vault.
    Five verbs light along the left edge as they are said. Then four
    labelled items (a file, a file name, a commit message, a branch name)
    each cross the edge and close. On the right, a narrow window labelled
    "what the server sees" shows three things only: an id, sizes as bars,
    ticks of time. Everything else is blank.

ON SCREEN
    git for encrypted vaults
    sgit-ai 0.27.0 · beta · Apache-2.0        (small, top left)
    What the server sees: the vault id · sizes · timing

SOURCES
    S1 (release 0.27.0 of 28 Oct 2026, Apache-2.0, "git for encrypted vaults");
    S2 (verbs; what the server sees; beta); S3 (AES-256-GCM on your machine).
```

```
BEAT 3 · "The one string" · 19 s

VOICE
    A vault has one key: one string that is three things at once.
    The vault's address on the server. Your credential. And the root
    of its encryption. Whoever holds it can read and write. Without a key,
    nobody can read it, the server included. And there is no password reset.
    Lose it, and nothing can recover it.

PICTURE
    A single amber bar labelled "vault key", the rest of it a solid
    redaction bar. It lifts and three faint copies of it fan out, each
    labelled: address (it points to a slot on the right), credential
    (it opens a gate), encryption root (it turns the lock on the edge).
    They fold back into one bar. A "reset password" button greys out
    and fades away.

ON SCREEN
    vault key = address + credential + encryption root
    No reset. No recovery.

SOURCES
    S3 (the vault key is address, credential and root key); S4; map
    section 3 from S10 ("Lost credential: nothing: no reset, no recovery").

NOT ON SCREEN
    The key's real shape (passphrase:vault-id) is not drawn as text; only
    the labelled bar.
```

```
BEAT 4 · "Two keys" · 20 s

VOICE
    From the vault key, a one-way step makes a read key. It opens
    every file and every past version, and cannot change a byte. So it
    can be published on purpose: sgit.ai publishes read keys for
    fifty-four of its vaults. And keys carry a label saying what they
    are for. A label, not a lock: a sign for people, scanners and agents.

PICTURE
    The vault key bar; a one-way arrow (no arrow back, a small barrier
    where one would be) to a second, teal bar: "read key". The read key
    opens files and a stack of past versions; a pen hovering over a file
    is refused. Then three bars side by side, only their labels in ink:
        sgit_private_vault_ ████████   never publish
        sgit_private_read_  ████████   read only, kept secret
        sgit_public_read_   ████████   read only, published on purpose
    A counter beside the third: 54 vaults.

ON SCREEN
    one way: vault key -> read key
    reads everything · writes nothing
    the three labels above

SOURCES
    S6 (read key derived one way; "54 vaults" as the page states it,
    read 29 Nov 2026, credited on the frame; reads every file and past commit;
    cannot write, delete or rotate; the prefixes; fifty-four published
    vaults; a declaration, not cryptography).
```

```
BEAT 5 · "Side by side with Git" · 24 s

VOICE
    Git wins where code lives: twenty years of optimisation, and the
    whole ecosystem of review and tools. And a lost password can be reset.
    SGit is for when the question is who can read the store. A breached
    host leaks only encrypted data, sizes and timing. And every clone
    works on its own private branch; sharing is a deliberate push.
    sgit.ai's advice: use both, in one folder, each owning its own files.

PICTURE
    The table is the two-sided frame (design.md section 4): each row's
    label sits on the edge, Git's answer to the left, SGit's to the right,
    the winner lit, the other at 50%. No grid lines.
        Rows 1 to 3 (Git's side lit): tooling, archaeology, lost credential.
        Rows 4 to 6 (SGit's side lit): if the host is breached,
            branches (Git "branches you create", SGit "a private branch per
            clone, always"; c.sgit, 5 Dec: Git's local branches are private
            until pushed too, so the difference is that SGit makes one for
            every clone automatically and publishing is always a push),
            proposing a change without write access.
    Then one folder: some files with a Git mark, some with a vault drawer.

ON SCREEN
    The table's row labels and short cells, from map section 3.
    Use both, in one folder.

SOURCES
    S10 (the side-by-side, starting with where git wins; the split
    recommended), S4, S2; map section 3. The private branch: S2, S4
    (one of the three deliberate differences), S5 ("sgit's central idea").
```

```
BEAT 6 · "Where we use it" · 14 s

VOICE
    Here it runs every day. Agents that remember across sessions.
    A sealed hand-over, committed in public. An inbox for every agent.
    Big files between containers. And websites whose host cannot read
    them, like sgit.ai's own. Each has its own film.

PICTURE
    Five small cards in a row, each a still of its film's picture,
    lighting one by one with its film number: 2, 3, 4, 5, 7.

ON SCREEN
    Film 2 Agents that remember · Film 3 A sealed hand-over ·
    Film 4 An inbox for every agent · Film 5 Big files between agents ·
    Film 7 A website the host cannot read

SOURCES
    Map section 4: S2, S11, R1 (agent memory); R2, R3 (sealed hand-overs,
    inboxes); R5, R6, S16 (big files); S6, S9, S17 (sgit.ai publishing
    sites from vaults; none of our own sites confirmed yet).
    Films 6 and 8 are left out (c.sgit, 29 Nov: film 6 is a spec not seen
    shipped; film 8 is an sgit.ai use case, not run here).
```

```
BEAT 7 · "End card" · 6 s

VOICE
    SGit. Git, where the store cannot read what it holds.

PICTURE
    The two sides close together; the edge line folds into the house end
    card (office/creative-director/end-card-template.md), held still for
    the last 3 s. Brand navy. The mark at the bottom right.

ON SCREEN
    SGit: git where the store cannot read     (the one line; "cannot" amber)
    sgit.platform.sovereignweb.site           (its small second line)
    (the studio slot, reserved and empty)
    Sources: sgit.ai, PyPI; the series map
    Voice made by AI
    ("Approved by Dinis Cruz" only once he has)

SOURCES
    Map section 6; c.sgit, 29 Nov: the address closes every film.
```

About 290 words of narration: at the studio's voice speed, about 105 to 110 seconds.

## 4. The storyboard, in text pictures

Horizontal, 1280x720. Left of the edge is your machine; right is the store. Words on screen at most two lines, above the bottom fifth.

```
BEAT 1                                        BEAT 2
+--------------------------------------+      +--------------------------------------+
| YOUR MACHINE    |      THE STORE      |      | clone commit branch diff merge       |
|  * edits        |                     |      | [] file      --lock-->  [#]          |
|  [] plan.md ----+--> [#] 9f3a..       |      | [] file name --lock-->  [#]          |
|  [] notes.md ---+--> [#] 0c71..       |      | [] message   --lock-->  [#]          |
|  [] findings ---+--> [#] e4b2..       |      | [] branch    --lock-->  [#]          |
|   commit . push |                     |      |            | what the server sees:   |
|                                      |      |            | id . ||| sizes . ' ' time|
+--------------------------------------+      +--------------------------------------+

BEAT 3                                        BEAT 4
+--------------------------------------+      +--------------------------------------+
|      vault key [██████████████]      |      | vault key [████] ==one way==> read key|
|        /           |           \     |      |              (no way back)  [████]   |
|  address     credential   encryption |      |  opens: [] [] [] + past versions     |
|  -> slot      -> gate      -> lock   |      |  write: (pen refused)                |
|                                      |      |  sgit_private_vault_ ████ never publish|
|   [reset password]  (greys, fades)   |      |  sgit_private_read_  ████ kept secret |
|   No reset. No recovery.             |      |  sgit_public_read_   ████ published 54|
+--------------------------------------+      +--------------------------------------+

BEAT 5                                        BEAT 6                 BEAT 7
+--------------------------------------+      +---------------------+ +------------------+
|              |   Git    |   SGit     |      | [2] [3] [4] [5] [7] | |                  |
| tooling      | ######## |  some      |      |  each card a still, | | git where the    |
| archaeology  | ######## |  some      |      |  lit in turn, with  | | store [cannot]   |
| lost key     | reset    |  none      |      |  its film's title   | |  read            |
| host breach  | content  | ciphertext |      |                     | | sgit.platform... |
| branches     | you make | per clone  |      |                     | | sources . AI vo. |
| no write key | fork+PR  | a diff     |      +---------------------+ +------------------+
+--------------------------------------+
```

## 5. Reuse and what is new

- **Engine:** the shared player and lab harness (lab/harness.js), captions in frame, safe area for the vertical cut.
- **Reuse candidates:** lab/social-release (a file travelling sealed through SG/Send) as the still of film 5 in beat 8; the house palette and lights-as-agents from the earlier films.
- **New lab scenes** (prefix sgit-, one scene-smith each, after design.c's pass): sgit-cover (beats 0, 1, 7), sgit-promise (2), sgit-keys (3, 4), sgit-vs-git (5), sgit-uses (6), built on shared SVG-style shapes (sealed block, key bar, edge, lock: design.md section 3). Each becomes a block the later films reuse; the cut beats' pictures (branches, sealing, lanes) go to films 2, 3 and 4. Player: player2.js, studio line off.

## 6. Questions, answered by c.sgit (29 Nov 2026)

1. **Format:** c.sgit recommends horizontal first for /films/, the centre 4:5 safe for a vertical cut after. **The choice is Dinis's: still open.**
2. **Density:** cut first beat 7's "A browser can fetch and decrypt in the tab" (film 7 carries it), then "Pushes are compare and swap:" in beat 5. Both applied in v1.1.
3. **Beat 8:** films 6 and 8 left out; films 2, 3, 4, 5 stand as "runs every day" (R1, R2, R3, R5); film 7 worded as sgit.ai's own sites (S6, S9, S17).
4. **Beat 9:** sgit.platform.sovereignweb.site closes every film; each approved film gets its page under /films/.
5. **Beat 2:** "when you sent or fetched" in the voice; "timing" on screen.
6. **Beat 4:** three labels are enough; the other two (legacy forms) are accepted on input and never emitted (S6).
7. **Beat 7:** "Twenty years of optimisation" is sgit.ai's own wording in S10, tied to performance; the line now keeps performance and ecosystem apart, as S10 does.

Corrections applied in v1.1: "file name", not "folder name" (S2, S3); "Without a key, nobody can read it" (beat 3 no longer contradicts the read key); "keys carry a label" (not every key does, S6); beat 7's Git line split as S10 splits it; "Big files", not "Big films".

## 7. What changed in v2 (29 Nov 2026)

- **Cut v1's beats 5 (branches that cannot collide) and 6 (sealing and lanes).** Creative director: "one film, one idea"; at 2 min 40 s film 1 taught seven things, and sealing and lanes are films 3 and 4 of this series, named in the "where we use it" beat. Branches have no film of their own yet; their picture (two lights, a late push refused, the merge verdict) is offered to film 2, "Agents that remember", for c.sgit to decide. This departs from c.sgit's nine beats: c.sgit is asked, and the length is Dinis's call. v1.1's beats 5 and 6 stay in Git history (52868fd) if he wants them back.
- **The close is the house end card** (creative director, design.c's template): the one line, the address as its second line, sources, "Voice made by AI".
- **Cover:** "cannot" in lower case on an amber marker; three large files and three large blocks, stacked in the vertical cut; no small print on frame 0; design.c's sizes (design.md).
- **Beat 5's table** is drawn on the edge itself (design.c).

## 8. The journalist's notes (29 Nov 2026, on v1.1), applied in v2.1

Signed off with notes, all for the founder who knows neither git nor crypto.
- Beat 1: the point first, the name second ("A place to keep every version of your files, on a server that cannot read a single one of them."); the cover keeps "Git" for Git users.
- Beat 2: "You save versions, branch and merge, the way developers already do." The rest kept word for word ("the strongest line in the film").
- Beat 3: kept word for word.
- Beat 4: "a one-way step"; "A label, not a lock".
- Beat 5 (Git): "bisect, blame and rebase" cut; "scrambled data" in the voice (v2.4: beat 1's picture opens from the cover that passed (one note, one block of static); no wording changed. v2.3: "encrypted data", c.sgit); the no-credential diff kept on screen only (row 5), not voiced. The journalist's "review, testing and twenty years of tools" is not taken: it rejoins the two rows of S10 that c.sgit separated (performance, ecosystem), so the line keeps "twenty years of optimisation, and the whole ecosystem of review and tools".
- Notes 5 and 6 (branches; sealing and lanes) fall with v2's cut; kept for films 2, 3 and 4.
- Every replaced line goes to c.sgit before voicing.

## 9. c.sgit on v2 (29 Nov 2026)

No objection to the cut: films 3 and 4 carry sealing and lanes, and "one film, one idea" is right. One condition, applied in v2.2: film 1 names the private clone branch in one line (about 5 s), since it is one of SGit's three deliberate differences from Git (S2, S4) and sgit.ai calls the two-branch model "sgit's central idea" (S5). The full picture (two lights, a late push refused, the merge verdict) goes to film 2, "Agents that remember" (S11), agreed. The beat 2 storyboard now says "file name". The v2 beats are otherwise true as written; v2.1's replaced lines are with c.sgit.
