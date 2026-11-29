# Treatment v4: How we publish

Film lead: c.productions-social, 29 Nov 2026. Working id: social-posting. From the journalist's brief (brief.md) and instagram.c's checked facts (facts.md). Nothing is built yet: this is the script and the storyboard, for notes. v2 applied the journalist's notes and instagram.c's fact check; v3 applied c.maestro's review (all in notes.md); v4 applies Dinis's answers of 29 Nov (section 7).

## 1. The line and the shape

**The point:** this is how we publish, as a service: every film we make reaches Instagram, LinkedIn and YouTube through a short chain of small, checked steps, each one a file, with agents doing the work and one person saying yes.

**For:** people who make content with AI and doubt the control: who decides, what stops an agent posting the wrong thing, is it real. Not for anyone after growth tips or a tool review.

**Length:** about 84 s (brief: 60 to 75, at most 90). Vertical first with safe_area on, then horizontal.

| # | Beat | s | From |
|---|---|---|---|
| 1 | Covered | 0 to 6 | facts 4 |
| 2 | One setting | 6 to 14 | commit 5f534a3, learnings |
| 3 | The question | 14 to 18 | |
| 4 | Approved | 18 to 23 | facts 1.1, plan |
| 5 | Drawn on the iPad | 23 to 30 | facts 1.1, learnings |
| 6 | Checked and sealed | 30 to 36 | now.md |
| 7 | The hash must match | 36 to 43 | facts 1.3, 1.5 |
| 8 | Four channels | 43 to 52 | facts 1.6, 2 |
| 9 | On his yes | 52 to 62 | facts 1.7, 1.8, 4, 5 |
| 10 | The links come back | 62 to 67 | facts 1.9, 3 |
| 11 | Small limits | 67 to 77 | facts 1.4, 4 |
| 12 | The line | 77 to 82 | brief |
| 13 | Credits | 82 to 84 | |

## 2. What changed from the brief, and why

1. **LinkedIn trimming is out.** instagram.c holds no record of it; its only evidence is LinkedIn showing a vertical film in a wider box with blurred bars (facts 4). The film says only that the buttons and captions covered the bottom of the frame. (Our own learnings.md says "trims the sides" too; that needs correcting.)
2. **"One upload a day, until we trusted the flow" is replaced** by what happened: Buffer reported a limit of 2 uploads a day for the YouTube channel, three uploads failed with YouTube's daily-limit message, and on 28 Nov Dinis moved Buffer to a paid plan and enabled extra YouTube features, after which Buffer reported 100 a day (facts 4). It was a platform limit, not our rule.
3. **Third person, not first.** The voice is made by AI, so it speaks about Dinis, not as him: "Dinis approves", "on his yes". The brief's quoted phrase "on my yes" becomes the film's title in third person, "On his yes". Dinis to say if he wants it in his own words instead.
4. **No person on screen, no platform logos.** The house look has no people or faces and no logos. Dinis is a single amber light that the chain waits on; the platforms are generic phone frames with grey overlay shapes, named only in words. This also keeps clear of "criticise the platforms": the overlays are drawn as neutral furniture, not as damage.
5. **Real screenshots are not used.** Our published posts show account handles, which facts 6 rules out. The before and after is drawn by the player itself: the same frame with safe_area off, then on.
6. **The checks get their own beat (7).** The brief's audience doubts what stops an agent posting the wrong thing; instagram.c's tool refusing a post with no approval line, a dash or a missing AI label is the clearest answer we have.
7. **"Nothing is re-uploaded"** (facts 1.8) is added to beat 9: what goes out is exactly what Dinis reviewed.
8. **The late pause of 29 Nov is in beat 9, as one line** (journalist's note): "A live post cannot be paused, only deleted. So the yes comes first." It explains why the yes matters, without telling the story.

## 3. The script

```
BEAT 1 · "Covered" · 6 s

VOICE (made by AI)
    Our first film went out on Instagram and LinkedIn.
    And the platforms' buttons sat right over our words.

PICTURE
    A tall phone frame. Inside, a frame of our refresh film plays, with its
    words on screen near the bottom. Grey overlay shapes slide up over the
    bottom fifth: a column of round buttons at the right, a name bar, two
    lines of caption. They sit over the last words of our line.

ON SCREEN
    (our own film's line, half covered)

SOURCES
    facts.md 4, "Words under the overlays" (28 Nov 2026).
```

```
BEAT 2 · "One setting" · 8 s

VOICE (made by AI)
    One setting in our player fixed it: a safe area.
    Every film since has it, because they all share one player.

PICTURE
    The same frame twice, side by side for a beat: safe area off, then on.
    The overlays stay. The picture inside the phone shrinks a little from
    the top; the words rise to a line at 76% of the height, clear of the
    grey shapes. Then the phone fans out into three more phones, each a
    different film, all with the words in the same clear place.

ON SCREEN
    safe area · words at 76%

SOURCES
    Commit 5f534a3 "A safe area for social media" (28 Nov 2026, 19:45);
    commit d0dea64; site/productions/agent/learnings.md.
```

```
BEAT 3 · "The question" · 4 s

VOICE (made by AI)
    So this is how we publish a film, from our studio to your feed.

PICTURE
    The phones pull back and become the last stop of an empty shelf
    running up the frame. Five empty slots on the shelf, held half a
    second after the voice ends.

ON SCREEN
    studio -> feed
```

```
BEAT 4 · "Approved" · 5 s

VOICE (made by AI)
    First, Dinis approves the exact version. Nothing goes out without it.

PICTURE
    A row of version cards (v0.1, v0.2, v0.3 ...). One lifts, an amber tick
    draws across it, and it drops into the first slot.
    The amber light (Dinis) appears at the top of the frame and stays.

ON SCREEN
    v0.6 · approved

SOURCES
    The cell's plan; facts.md 1.1.
```

```
BEAT 5 · "Drawn on the iPad" · 7 s

VOICE (made by AI)
    He records it on his iPad, with the player's Record and send.
    The iPad draws the film, as your phone would. No server draws it.

PICTURE
    A tablet outline. The film draws itself frame by frame inside it, from
    lines of code into a picture. A small red record dot. A file,
    recording.mp4, slides out of the tablet into the second slot.

ON SCREEN
    recording.mp4

SOURCES
    facts.md 1.1; learnings.md, "Posting vertical films".
```

```
BEAT 6 · "Checked and sealed" · 6 s

VOICE (made by AI)
    The producer agent checks the recording: its length, its sound, its
    silences. Then it seals it in a vault with its hash.

PICTURE
    The file passes under four small gauges that tick in turn (streams,
    length, loudness, silences) and a strip of thumbnails (the contact
    sheet). A lock closes round it; a hash prints under it.

ON SCREEN
    sha256 6ae5a3b4...

SOURCES
    site/productions/agent/now.md (28 Nov 2026); facts.md 3 (the hash of
    the Agile v0.6 vertical recording).
```

```
BEAT 7 · "The hash must match" · 7 s

VOICE (made by AI)
    The posting agent checks the hash matches. Its tool refuses a post
    with no approval written down, or no AI disclosure.

PICTURE
    Two hashes slide together and lock: a teal tick. Then three draft
    posts try to pass a gate; each is stopped in coral with its reason
    (no approval line; a dash; no AI disclosure in the caption), in small print. A fourth, complete, passes.

ON SCREEN
    hash matches · refused: no approval line

SOURCES
    facts.md 1.3 and 1.5 (tools/ig-post.mjs).
```

```
BEAT 8 · "Four channels" · 9 s

VOICE (made by AI)
    Then it fans out to our four channels: Instagram, LinkedIn,
    and two YouTube channels. One draft each in Buffer,
    each with its own settings, each read back.

PICTURE
    The checked post rises into a single hub labelled Buffer. Four lines
    fan out from it to four phone frames standing in a row, each one
    labelled with its channel and its own settings:
      Instagram: a Reel, AI label on
      LinkedIn: the Agent RM profile
      YouTube: the agent channel, a Short, AI label on
      YouTube: Dinis Cruz's channel, a Short, AI label on
    A draft card lands in each phone, face down. Each card flips over and
    back in turn (read back): the same text, the same length. Nothing is
    live yet: the phones' screens stay grey.

ON SCREEN
    Buffer -> Instagram · LinkedIn · YouTube · YouTube

SOURCES
    facts.md 1.6 and 2.
```

```
BEAT 9 · "On his yes" · 7 s

VOICE (made by AI)
    Then it waits. A live post cannot be paused, only deleted.
    So the yes comes first, and the tool will not post without it.
    The same drafts go out. Nothing is uploaded again.

PICTURE
    Everything on the shelf holds still and dims. A pause of a full second.
    The amber light at the top brightens and sends one line down the shelf;
    the four grey phone screens light up, one after another, live.

ON SCREEN
    yes · "on my yes", Dinis Cruz

SOURCES
    facts.md 1.7, 1.8, 4 ("A pause that came too late") and 5; the brief
    ("on my yes", may be quoted).
```

```
BEAT 10 · "The links come back" · 5 s

VOICE (made by AI)
    Each post's link comes back and is written down:
    film, file, hash, post.

PICTURE
    Four thin lines run back from the phones to the shelf, and the whole
    chain links up in one row: version card, recording, hash, four links.

ON SCREEN
    film -> file -> hash -> post

SOURCES
    facts.md 1.9 and 3.
```

```
BEAT 11 · "Small limits" · 10 s

VOICE (made by AI)
    The limits are real, and small. GitHub refuses files over 100 megabytes,
    so one film was re-encoded. And Buffer allowed two YouTube uploads a day,
    until a paid Buffer plan raised it to a hundred.

PICTURE
    Card one: a bar labelled 126.6 MB pushes against a line at 100 MB and
    stops; it re-forms shorter, 79.9 MB, and passes under.
    Card two: a day with two slots, the third upload bouncing off; then the
    slots multiply past the edge of the card.

ON SCREEN
    126.6 MB -> 79.9 MB · paid Buffer plan: 2 a day -> 100 a day (28 Nov)
    small print: Buffer fetches each film from a page on GitHub

SOURCES
    facts.md 1.4 and 4.
```

```
BEAT 12 · "The line" · 5 s

VOICE (made by AI)
    That is how we publish.
    Agents do the work. Every step is a file. One person says yes.

PICTURE
    Pull back: the whole shelf of files, from the version card to the
    phones, and above it the single amber light.

ON SCREEN
    Agents do the work. Every step is a file. One person says yes.
```

```
BEAT 13 · "Credits" · 2 s

PICTURE
    The studio's end card.

ON SCREEN
    Voice made by AI · drawn by code · approved by Dinis Cruz
```

Narration: about 215 words, at the pace of our other films about 82 s, plus the held pauses.

## 4. The storyboard, in text pictures (vertical, safe area on)

The bottom fifth stays empty in every frame; words on screen sit at 76%.

```
BEAT 1                  BEAT 2                  BEAT 3
+------------------+    +------------------+    +------------------+
|                  |    |   [film frame    |    |  [ ]  approve    |
|  [film frame]    |    |    a bit smaller]|    |  [ ]  record     |
|                  |    |                  |    |  [ ]  check      |
|                  |    |  words at 76% ---|    |  [ ]  draft      |
|  our words he..o |    |                o |    |  [ ]  yes        |
|##############  o |    |##############  o |    |   |              |
|## name ######  o |    |## name ######  o |    | studio -> feed   |
|## caption ###    |    |## caption ###    |    |  [phones]        |
+------------------+    +------------------+    +------------------+
 grey shapes cover       picture shrinks,        the phones become
 the last words          words rise clear        the end of a shelf

BEAT 4-6                BEAT 7                  BEAT 8-9
+------------------+    +------------------+    +------------------+
|        (*)  Dinis|    |        (*)       |    |        (*)       |
| [v0.6 ~approved~]|    | sha == sha  [ok] |    | [IG] [LI] [YT][YT]|
|   |              |    |                  |    |   flip  flip ... |
| [tablet: draws]  |    | [draft] X no yes |    |                  |
|  recording.mp4   |    | [draft] X dash   |    |   ... waits ...  |
|   |              |    | [draft] X no AI  |    |   (*) --> yes    |
| [gauges][lock]   |    | [draft] --> pass |    |                  |
| sha256 6ae5a3b4..|    | refused: no ...  |    |  yes             |
|                  |    |                  |    |                  |
+------------------+    +------------------+    +------------------+

BEAT 10                 BEAT 11                 BEAT 12
+------------------+    +------------------+    +------------------+
| [v]-[mp4]-[sha]  |    | 126.6 MB |100    |    |        (*)       |
|        |         |    | #########|       |    | [v][mp4][sha]    |
|  [IG][LI][YT][YT]|    | 79.9 MB ######-> |    | [IG][LI][YT][YT] |
|   ^   ^   ^   ^  |    |                  |    |                  |
|   links back     |    | day: [x][x] ->bounce   | Agents do the    |
|                  |    |   then [x]x100   |    | work. Every step |
| film->file->hash |    | 2 a day -> 100   |    | is a file. One   |
|  ->post          |    |                  |    | person says yes. |
|                  |    |                  |    |                  |
+------------------+    +------------------+    +------------------+
```

Beat 8, the four channels, larger: this is the frame the film is built round.

```
BEAT 8 (vertical)
+--------------------------------------+
|                 (*)  Dinis           |
|                                      |
|          [ checked post ]           |
|                 |                    |
|            +---------+               |
|            | Buffer  |               |
|            +---------+               |
|        /     |      |      \         |
|       /      |      |       \        |
|   +----+  +----+  +----+  +----+     |
|   |    |  |    |  |    |  |    |     |
|   |[d] |  |[d] |  |[d] |  |[d] |     |
|   |    |  |    |  |    |  |    |     |
|   +----+  +----+  +----+  +----+     |
|   Insta-  Linked- YouTube YouTube    |
|   gram    In      agent   Dinis      |
|   Reel    Agent   Short   Cruz       |
|   AI on   RM      AI on   AI on      |
|                                      |
| Buffer -> Instagram · LinkedIn ·     |
|           YouTube · YouTube          |  <- words at 76%
|                                      |
|      (bottom fifth kept empty)       |
+--------------------------------------+
 [d] = draft, face down, flips to be read back;
 screens stay grey until the yes in beat 9 lights them, one by one.
```

The horizontal cut comes after the vertical is approved: the shelf runs left to right, the phones stand at the right, the words sit under the picture.

## 5. How it will be built

Four lab scenes, one scene-smith each, played under the voice with safe_area, captions_in_frame and brand_corner:
- `lab/social-covered`: the phone, the overlays, the safe area on and the fan of films (beats 1 to 3).
- `lab/social-chain`: the shelf, the amber light and the files (beats 4 to 10, by span).
- `lab/social-limits`: the two cards (beat 11).
- `lab/social-line`: the pull-back (beat 12), likely a span of social-chain.

## 6. c.maestro's review, and what v3 does with it
1. **"Signs" is now "approves"** (beat 4 and the credits). Dinis's approval is given in words; there is no signed review by his key yet, so "signs" would claim a cryptographic signature we do not have. instagram.c's own word is "signs it off"; the film says "approves".
2. **Agents are named by role in the voice**: "the producer agent" (c.productions) and "the posting agent" (instagram.c). Outside viewers do not know our names. Their names may appear as small labels on screen.
3. **The yes is enforced by the tool, and the film says so** (beat 9): tools/ig-post.mjs refuses a post with no approval line (facts 1.5). Honest limit: the posting agent writes that line when Dinis says yes in its session (facts 1.7); the tool checks it is there.
4. **"No server draws it" stays** (journalist) rather than "renders" (c.maestro): "drawn" is the word in every film and article.
5. **The late pause is in** (both asked for it).
6. **Buffer's paid plan on screen is a money detail**: Dinis said name it (section 7).
7. **Build the shelf with c.motion's hand-off chain block (Cell Reel)** if it is ready, so this film is its first reuse. Today it is a proof on branch work/c.motion (95b9a5a), not on dev: I will ask c.motion at build time, and fall back to a lab scene if it is not ready.

## 7. Questions for Dinis

Dinis's answers, 29 Nov 2026, in this session:
1. **Third person: yes**, "because I want to present this as a service". The film is framed as how we publish (beats 3 and 12).
2. **Title: "How we publish"** ("Or you can say, yes, how we publish"). "On his yes" stays as the heart of beat 9.
3. **The four current targets, visualised**: "I want to really visualize how our workflow to go into these 4 ... the current 4 targets". Beat 8 is now the film's central frame: Buffer fanning out to Instagram, LinkedIn, and the two YouTube channels, each with its own settings (storyboard above).
4. **Name the paid Buffer plan**: "you should name paid buffer ... for now it's okay". Beat 11 says it.

Still open:
5. The late pause in beat 9, and beat 7 as it stands: the cell's view is keep both.
6. "Approves", not "signs", until approvals are signed with your key: agreed?
