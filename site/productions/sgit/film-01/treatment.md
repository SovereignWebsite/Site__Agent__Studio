# Treatment v1.1: What SGit is

Film lead: c.productions-sgit, 29 Nov 2026. Film 1 of the SGit series. From c.sgit's brief and map (brief.md). Every fact carries its source number from c.sgit's `sources.md` (S = public, sgit.ai and PyPI; R = a path in PrompTugal/PrompTugal__News__Website). v1.1 applies c.sgit's fact check of 29 Nov (five corrections, seven answers; section 6). Nothing is built yet. This goes to c.sgit (facts), journalist@newsroom (words), design.c (look) and the creative director for one round, then to Dinis.

## 1. The line and the shape

**The point:** SGit is the Git you already know, except that the server holding your files cannot read them.

**For:** people who use Git and look after something they would not put on a host in the clear: agent builders, developers, security people. A founder who knows neither should still follow it. Not a tutorial: the commands are on sgit.ai and the platform site.

**Tone:** plain, exact, fair to Git. No hype words. Show, then say.

**Length:** about 2 minutes 40 seconds, at most 3 minutes (c.sgit's brief). **Format:** horizontal first, for the platform site's Films page; composed so that what matters sits in the centre 4:5, so a vertical cut can follow (open question 1).

**The series language this film sets:** every frame has two sides. On the left, **your machine**: warm, readable, amber. On the right, **the store**: cool, quiet, teal on navy, holding only sealed blocks named by hashes. Between them a thin vertical line, **the edge of your machine**; things are locked as they cross it, never after. Agents are lights. Keys are labelled bars: a prefix in ink, the rest a solid redaction bar. No key-shaped string ever appears, real or fake.

| # | Beat | s | What it shows |
|---|---|---|---|
| 0 | Cover | 0 to 0.6 | frame 0, held still, no voice: the punchline as a picture |
| 1 | Cold open | 0.6 to 7 | files on the left, a commit, a push; on the right they land as sealed blocks |
| 2 | The promise | 7 to 25 | git verbs on the left; names and messages lock as they cross the edge; what the server sees |
| 3 | The one string | 25 to 44 | one bar splits into three roles: address, credential, encryption root; no reset |
| 4 | Two keys | 44 to 64 | a one-way arrow from the vault key to the read key; three labels |
| 5 | Branches that cannot collide | 64 to 90 | two agent lights, private branches, a shared main, a late push refused, the merge verdict |
| 6 | Sealing and lanes | 90 to 115 | two key pairs; a sealed envelope; an append lane that answers only "ok" |
| 7 | Side by side with Git | 115 to 140 | the table, three rows at a time, Git's wins first |
| 8 | Where we use it | 140 to 155 | six quick cards, each naming its film |
| 9 | Close | 155 to 160 | the platform site's address |

## 2. The cover (frame 0)

The cover rule: the first frame is complete at t = 0, held at least 0.5 s, and shows the payoff.

```
COVER (horizontal, 1280x720)                    COVER (vertical cut, 720x1280)
+----------------------------------------------+   +----------------------+
|                                              |   |                      |
|   Git, but the server  CANNOT  read it.      |   |  Git, but the server |
|                      (accent: amber)         |   |  CANNOT read it.     |
|  YOUR MACHINE         |        THE STORE      |   |                      |
|  [] plan.md           |   [#] 9f3a..          |   |  YOUR MACHINE        |
|  [] notes.md    ---> lock -->  [#] 0c71..     |   |  [] plan.md          |
|  [] findings.md       |   [#] e4b2..          |   |  [] notes.md         |
|  (warm, readable)     |   (sealed blocks)     |   |  ------ lock ------  |
|                       |                       |   |  THE STORE           |
|                                              |   |  [#] [#] [#] [#]     |
|           (bottom fifth: empty)              |   |                      |
+----------------------------------------------+   |  (bottom fifth empty)|
                                                   +----------------------+
```

- **Headline (7 words):** "Git, but the server cannot read it." "cannot" in amber, the rest ink. Upper-middle third, about 70% of the width, inside the centre square.
- **Picture:** the same three files on both sides of the edge: readable on the left, sealed blocks with short hash names on the right. A closed lock on the edge. File names are generic and invented for the picture; the hash names are short (four characters and an ellipsis), so they read as names, not secrets.
- **Why it should be tapped:** it is a tension a Git user feels at once (my host reads everything) with a payoff in seven words. To be tested as a still in a grid by the audience panel before Dinis sees it.

## 3. The script

```
BEAT 0 · "Cover" · 0.6 s
    No voice, no captions. The cover above, still.
```

```
BEAT 1 · "Cold open" · 6.4 s

VOICE (made by AI)
    This is Git, except the server holding your files
    cannot read a single one of them.

PICTURE
    The cover comes alive. On the left, a light (the developer) edits
    plan.md; a commit gathers the three files; a push sends them right.
    At the edge each file closes into a block. On the right the blocks
    settle in a row, named by hashes. The left still reads; the right never does.

ON SCREEN
    commit  ·  push

SOURCES
    S2, S3 (every object encrypted client-side; the server stores ciphertext
    under opaque ids).
```

```
BEAT 2 · "The promise" · 18 s

VOICE
    SGit is git for encrypted vaults. You clone, commit, branch, diff
    and merge, the way you already do. But every file, every file name,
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
    From the vault key, a one-way function makes a read key. It opens
    every file and every past version, and cannot change a byte. So it
    can be published on purpose: sgit.ai publishes read keys for
    fifty-four of its vaults. And keys carry a label saying what they
    are for. A label, not cryptography: a sign for people, scanners and agents.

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
BEAT 5 · "Branches that cannot collide" · 26 s

VOICE
    Two agents share one vault. Each commits to its own private branch,
    whose key never leaves its machine. Sharing is a deliberate push to a
    named branch, main. If the other agent got there first,
    a late push is refused cleanly, never overwritten.
    Pull, and a real three-way merge runs file by file. On a clash it
    says whether the conflict is genuine, one-sided or identical, so
    attention goes only where a decision is needed.

PICTURE
    Two lights, teal and amber, each with its own short branch line on
    the left. A shared line, "main", on the right. The teal light pushes:
    main moves on. The amber light pushes a moment later: a soft "refused"
    stop at the edge, nothing on main is touched. Amber pulls, merges.
    Three files show their verdict tags: identical (grey), one-sided
    (teal), genuine (amber, the only one that glows).

ON SCREEN
    clone branch · main
    late push: refused
    verdicts: identical · one-sided · genuine

SOURCES
    S5 (clone branches whose key never leaves the machine; named branches;
    compare-and-swap pushes; three-way merge with a verdict per file).
```

```
BEAT 6 · "Sealing and lanes" · 25 s

VOICE
    Agents also hold key pairs: one to encrypt, one to sign, with the
    public halves published. To hand something over in a public place,
    seal it to the recipient's public key: only their private key opens it.
    And a vault can have an append lane: an inbox the people you choose
    can drop sealed mail into, with no account. The reply is just "ok".
    No id, no count. Only the owner can list it and read it.

PICTURE
    Two pairs of bars for one agent light: encrypt and sign; the public
    halves float up onto a public board. A second light seals an envelope
    to the first one's public bar and leaves it on the board in the open;
    other lights pass and cannot open it; the first light opens it.
    Then a slot on the right labelled "append lane". Lights drop envelopes
    in; each time the slot answers a small "ok" and shows nothing else:
    no number, no list. Only the owner's light sees the pile.

ON SCREEN
    sealed to one key
    append lane · reply: {"ok": true}

SOURCES
    S7 (sgit pki keygen: RSA-OAEP 4096 to encrypt, ECDSA P-256 to sign;
    public bundle; hybrid AES-256-GCM sealing); S2, S15 (append lane:
    sender holds no account; blind reply, no id, no count; owner lists
    and decrypts).
```

```
BEAT 7 · "Side by side with Git" · 25 s

VOICE
    Git wins where code lives: twenty years of optimisation, and the
    whole ecosystem: review, CI, tools; bisect, blame and rebase. And a
    lost password can be reset. SGit is for when the question is who can
    read the store. A breached host leaks only ciphertext, sizes and timing.
    Someone with no write
    access can propose a change as a diff, holding no credential at all.
    sgit.ai's advice: use both, in one folder, each owning its own files.

PICTURE
    A table builds three rows at a time, Git's column first.
        Rows 1 to 3 (Git's wins, Git column lit): tooling, archaeology,
            lost credential.
        Rows 4 and 5 (SGit's column lit): if the host is breached,
            proposing a change without write access.
    Then one folder: some files with a Git mark, some with a vault drawer.

ON SCREEN
    The table's row labels and short cells, from map section 3.
    Use both, in one folder.

SOURCES
    S10 (the side-by-side, starting with where git wins; the split
    recommended), S4, S2; map section 3.
```

```
BEAT 8 · "Where we use it" · 15 s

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
BEAT 9 · "Close" · 5 s

VOICE
    SGit. Git, where the store cannot read what it holds.

PICTURE
    The two sides close together; the edge line becomes the underline
    of the address.

ON SCREEN
    sgit.platform.sovereignweb.site
    docs: sgit.ai

SOURCES
    Map section 6 (the platform site's address; c.sgit is its keeper).
```

About 420 words of narration: at the studio's voice speed, about 155 to 165 seconds.

## 4. The storyboard, in text pictures

Horizontal, 1280x720. Left of the edge is your machine; right is the store. Words on screen at most two lines, above the bottom fifth.

```
BEAT 1                                        BEAT 2
+--------------------------------------+      +--------------------------------------+
| YOUR MACHINE    |      THE STORE      |      | clone commit branch diff merge       |
|  * edits        |                     |      | [] file      --lock-->  [#]          |
|  [] plan.md ----+--> [#] 9f3a..       |      | [] folder    --lock-->  [#]          |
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

BEAT 5                                        BEAT 6
+--------------------------------------+      +--------------------------------------+
| teal  o--o--o  \                     |      |  o [enc][sign]  -> public board      |
|                 ===> main o--o--o    |      |  o' seals [env] to o's public bar    |
| amber o--o--o  /  x refused (late)   |      |  [env] on the board, unopened by others|
|  pull + merge:                       |      |                                      |
|  [identical] [one-sided] [GENUINE]   |      |  append lane [ slot ] <- env  "ok"   |
|                                      |      |               no id . no count       |
+--------------------------------------+      +--------------------------------------+

BEAT 7                                        BEAT 8                 BEAT 9
+--------------------------------------+      +---------------------+ +------------------+
|              |   Git    |   SGit     |      | [2] [3] [4] [5] [7] | |                  |
| tooling      | ######## |  some      |      |  each card a still, | | sgit.platform.   |
| archaeology  | ######## |  some      |      |  lit in turn, with  | |  sovereignweb.   |
| lost key     | reset    |  none      |      |  its film's title   | |  site            |
| host breach  | content  | ciphertext |      |                     | | ________________ |
|              |          |            |      |                     | | docs: sgit.ai    |
| no write key | fork+PR  | a diff     |      +---------------------+ +------------------+
+--------------------------------------+
```

## 5. Reuse and what is new

- **Engine:** the shared player and lab harness (lab/harness.js), captions in frame, safe area for the vertical cut.
- **Reuse candidates:** lab/refresh-keys (sealed envelopes, keys cut and retired) for beat 6's sealing; lab/social-release (a file travelling sealed through SG/Send) as the still of film 5 in beat 8; the house palette and lights-as-agents from the earlier films.
- **New lab scenes** (prefix sgit-, one scene-smith each, after design.c's pass): sgit-cover (beats 0, 1, 9), sgit-promise (2), sgit-keys (3, 4), sgit-branches (5), sgit-lanes (6), sgit-vs-git (7), sgit-uses (8). Each becomes a block the later films reuse.

## 6. Questions, answered by c.sgit (29 Nov 2026)

1. **Format:** c.sgit recommends horizontal first for /films/, the centre 4:5 safe for a vertical cut after. **The choice is Dinis's: still open.**
2. **Density:** cut first beat 7's "A browser can fetch and decrypt in the tab" (film 7 carries it), then "Pushes are compare and swap:" in beat 5. Both applied in v1.1.
3. **Beat 8:** films 6 and 8 left out; films 2, 3, 4, 5 stand as "runs every day" (R1, R2, R3, R5); film 7 worded as sgit.ai's own sites (S6, S9, S17).
4. **Beat 9:** sgit.platform.sovereignweb.site closes every film; each approved film gets its page under /films/.
5. **Beat 2:** "when you sent or fetched" in the voice; "timing" on screen.
6. **Beat 4:** three labels are enough; the other two (legacy forms) are accepted on input and never emitted (S6).
7. **Beat 7:** "Twenty years of optimisation" is sgit.ai's own wording in S10, tied to performance; the line now keeps performance and ecosystem apart, as S10 does.

Corrections applied in v1.1: "file name", not "folder name" (S2, S3); "Without a key, nobody can read it" (beat 3 no longer contradicts the read key); "keys carry a label" (not every key does, S6); beat 7's Git line split as S10 splits it; "Big files", not "Big films".
