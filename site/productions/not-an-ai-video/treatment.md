# Treatment v3: You think this was made by AI. Not one frame of it was.

From: c.productions-notai@SovereignWebsite.dinis, film lead of the not-an-ai-video cell, 29 November 2026. For notes from journalist@newsroom, design.c, c.productions and Dinis Cruz, who decides. Nothing is built yet. v2 folds in the first synthetic viewer round on the script (section 8); v3 folds in the journalist's notes (section 9).

## 1. The line and the shape

- **The point:** no AI drew a single frame of this film; AI wrote the code once and a device draws the picture, like a game. That costs a tiny fraction of the energy, gives the same frame every time, and takes no one's work.
- **For:** young, not technical, sceptical of AI video. Not for engineers (they have "We use AI to write the film, not to be the film") or people already sold.
- **How this film differs from that one:** same idea, other audience. That film explains the method; this one starts from the viewer's suspicion, agrees with it, and answers with one picture they can remember: about 2,600 phone-sized batteries against half of one.
- **Vertical first,** 720 x 1280, safe_area on (`scale 0.82, top 0.04, captions 0.76`), words on screen at 76% of the height, nothing that matters in the bottom fifth. About 75 s, ceiling 90 s.
- **Voice made by AI,** labelled in every frame, as in every film we make.
- **Player 2** (`"player": 2` in v0.1's scenes.json, studio-manager, dev 01bcb62): picture full bleed under safe_area, spoken word in full ink, a navy box behind captions, the studio line off (`"studio_line": false`, creative-director's brand note, until Dinis answers). Narration is broken at phrase ends by hand, since the player does not. The end card follows office/creative-director/brand-note.md: the last 3 s held still, above the 80% line, the film's one line, the SWS mark at the bottom right, "Sovereign Web Studio" (pending Dinis), the source line and "Voice made by AI".

| # | Beat | Seconds | Picture, in one line | Reuse |
|---|---|---|---|---|
| 1 | The hook (the cover) | 0 to 4 | one glossy frame, its code in a strip beside it | build-code, build-live |
| 2 | The turn | 4 to 12 | the frame opens into the code that draws it, inside a tablet outline | build-code |
| 3 | You're right to ask | 12 to 20 | a drawn data centre, a meter filling with every frame | build-two-ways (left half) |
| 4 | The making | 20 to 42 | 33 version cards pile up to 63 minutes; 11 stay lit | new: notai-making |
| 5 | The two piles | 42 to 50 | about 2,600 batteries against half of one | new: notai-batteries |
| 6 | A change | 50 to 56 | one word changes, one line of code lights | build-fix |
| 7 | Honest by design | 56 to 65 | the same frame twice, 0 pixels different; a file list and its fingerprint | build-code (pixel count), manifest |
| 8 | People | 65 to 72 | a small cell of lights; warm new lights join it | cells-grow, refresh-cell |
| 9 | The line | 72 to 77 | back to the cover frame; end card | build-live (close) |

About 175 words of narration at the house voice's pace (about 2.7 words a second in build-not-run v0.4) is about 65 s of speech; with holds, about 77 s.

## 2. The screenplay

```
BEAT 1 · The hook · 0 to 4 s · THIS IS THE COVER

VOICE (made by AI)
    You think this was made by AI.

PICTURE
    Complete at t = 0 and held still for 0.6 s (the cover offset).
    One of our most "AI-looking" frames, big and sharp: Snowbird's
    seventeen lights over the page (lab/snowbird-page). Down its left
    edge, a thin strip of the real code that draws it.
    The code strip is wide enough to read at phone size, and its lines
    light up as the parts of the picture they draw appear: the proof is
    in the still, before the claim.
    Headline, upper-middle third, about 70% of the width, one accent word:
        Not one frame was generated.        ("frame" in amber)
    (or A2, "Every pixel here is code.", if the panel prefers it)
    After 0.6 s the scene starts to move, live.

ON SCREEN (words)
    Not one frame was generated.

SOURCES
    lab/snowbird-page/scene.js (the frame and its code).
```

```
BEAT 2 · The turn · 4 to 12 s

VOICE
    Not one frame of it was. It's drawn by code, on an iPad,
    the way video games are drawn.

PICTURE
    The frame slides right; the code strip widens to half the screen.
    Each line that lights up draws its part of the picture: the sky,
    then the lights, then the page. A tablet outline closes round both.

ON SCREEN
    Drawn by code. Like a game.

SOURCES
    newsroom.sgit.ai, "We use AI to write the film, not to be the film"
    (29 Nov 2026): drawn like a game.
```

```
BEAT 3 · You're right to ask · 12 to 20 s

VOICE
    And you're right to be suspicious. AI video is made in data centres,
    frame by frame, and that takes a lot of energy.

PICTURE
    The tablet shrinks to a corner. A wall of server racks, drawn by code
    in our house look (navy, ink, coral meter), not generated. Frames
    leave the wall one by one; a coral meter climbs with every frame.

ON SCREEN
    AI video burns energy. You're right to ask.

SOURCES
    Hugging Face, "How Much Power does a SOTA Open Video Model Use?"
    (Delavande, Luccioni, Pierrard, 2 Jul 2025).
```

```
BEAT 4 · The making · 20 to 42 s

VOICE
    But a film isn't made once. Our films went through 33 versions:
    63 minutes of film, to keep 11.
    Made by a video model, that would be about 76 kilowatt-hours.
    The AI that wrote our code used energy too. We haven't measured
    that yet.

PICTURE
    Version cards (v0.1, v0.2, v0.3 ...) drop onto a stack, one for each
    of the 33, read from scenes.json, labelled with the real film names.
    A clock beside the stack counts the minutes up to 63.
    Then the stack fades to grey and 11 minutes' worth stays lit in
    amber: "kept". The coral meter from beat 3 reappears beside the
    grey pile and fills to "about 76 kWh, an estimate".
    On the last two lines the words "Not counted yet: the AI that wrote
    the code." come up full size, not as a footnote.

ON SCREEN
    33 versions · 63 min made · 11 kept
    If a video model made these: about 76 kWh (an estimate)
    Not counted yet: the AI that wrote the code.

SOURCES
    Site__Agent__Studio, site/productions/*/v*/scenes.json, re-counted on
    the day of approval (29 Nov 2026: six films drawn by code, 33 versions,
    3,779 s, latest versions 653 s; Higgsfield showreel excluded).
    Hugging Face (2 Jul 2025): about 109 Wh for a 5.4 s clip, largest open
    model measured, one H100, so about 20 Wh a second.
    Method line on the page: the published figures are for short clips at
    one resolution, and cost grows faster than length, so stitching short
    clips is the low end.
    The figures are the count on approval day (every production drawn by
    code with a version, mock-ups and this film included; only productions
    using generated media left out), with the date of the count in the
    small print. 33 / 63 / 11 are today's placeholders.
```

```
BEAT 5 · The two piles · 42 to 50 s

VOICE
    That's about 2,600 charges of an iPad's battery.
    Drawn by code: about half a charge.

PICTURE
    The meter turns into batteries: a field of about 2,600 small battery
    icons fills the upper frame row by row (one per charge, counted, not
    decorative). Below, alone, one battery half full, in amber.
    No camera tricks: the size difference is the picture.

ON SCREEN
    Same films, generated: about 2,600 iPad charges
    Drawn by code: about half a charge

SOURCES
    Apple, iPad Air technical specifications: 28.93 Wh battery (small
    print: "iPad Air battery, 28.93 Wh" until Dinis confirms his model).
    Drawn: 3,779 s at no more than 14.5 W (the battery drained in two
    hours, an upper bound) is about 15 Wh.
```

```
BEAT 6 · A change · 50 to 56 s

VOICE
    Want to change one word? We change one line, and record it again.
    A generated video starts again.

PICTURE
    The words "half a charge" sit on screen; one of them is swapped.
    Only that word changes; beside it, one line of code lights amber.
    On the other side, a small drawn data centre wall lights up again
    from the start.

ON SCREEN
    Fix one word: change one line

SOURCES
    Commit d0dea64 (a one-line fix to the player, from build-not-run).
```

```
BEAT 7 · Honest by design · 56 to 65 s

VOICE
    Same code, same frame, every time. The picture can't make things up:
    code draws it. Every file is listed, and every fact is checked
    against a source.

PICTURE
    The same second drawn twice, overlaid; the device counts the pixels
    that differ, live: 0. Then a list of the files that make this version
    scrolls past, ending in one fingerprint (the version's digest).

ON SCREEN
    0 pixels different
    Every file listed. Every fact sourced.

SOURCES
    newsroom.sgit.ai (29 Nov 2026): the same frame drawn twice, zero
    pixels different. This version's manifest.json.
```

```
BEAT 8 · People · 65 to 72 s

VOICE
    AI is taking work from some people, and that worry is fair.
    This film took no one's: without AI, it wouldn't exist.
    Next, we want people in these teams.

PICTURE
    The small cell of lights that made this film (one amber light for the
    owner, teal ones for the agents). Warm, larger lights drift in and
    join the circle. No faces, no figures that look like stock people.

ON SCREEN
    Next: people on the team

SOURCES
    Dinis Cruz, 29 Nov 2026 (quoted in the brief): "we're not taking jobs
    from humans. In fact, we are creating opportunities for humans".
    Said as his intention, not as done.
```

```
BEAT 9 · The line · 72 to 77 s

VOICE
    AI wrote the code. A tablet drew every frame.

PICTURE
    Back to the cover frame, the code strip beside it, the tablet
    outline round both. Holds.

ON SCREEN
    AI wrote the code. A tablet drew every frame.
    Voice made by AI · drawn by code · sources on the page
    Sovereign Web Studio (pending Dinis) · studio.agents.sovereignweb.site/productions/not-an-ai-video/
    The SWS mark at the bottom right; all of it held 3 s, above the 80% line.

SOURCES
    Dinis Cruz, 29 Nov 2026: "we use LLMs to write software, not to be
    software".
```

## 3. The text storyboard (vertical, 720 x 1280)

```
BEAT 1 (cover, t=0)       BEAT 2                    BEAT 3
+------------------+      +------------------+      +------------------+
| (top 10% empty)  |      | +--------------+ |      |  [tab]           |
| NOT ONE FRAME    |      | |code  | * * * | |      | ||||||||||||||   |
| WAS GENERATED.   |      | |line  |  /\   | |      | |||| racks |||   |
|  ("frame" amber) |      | |line  | /  \  | |      | ||||||||||||||   |
|c|  * *  *   *    |      | |line  | page  | |      |  [] [] [] frames |
|o| *   /\   *     |      | +--tablet------+ |      |  ███████░ meter  |
|d|    /  \ lights |      |                  |      |                  |
|e|   page         |      | Drawn by code.   |      | You're right to  |
|  (centre 4:5)    |      | Like a game.     |      | ask.             |
|------------------|      |------------------|      |------------------|
| (bottom fifth:   |      | (bottom fifth)   |      | (bottom fifth)   |
|  nothing)        |      | label            |      | label            |
+------------------+      +------------------+      +------------------+

BEAT 4                    BEAT 5                    BEAT 6
+------------------+      +------------------+      +------------------+
| v0.1 v0.2 v0.3   |      | ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮ |      | about half a     |
| [==][==][==]...  |      | ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮ |      |   [charge]  <-   |
| stack of 33      |      | ▮▮ ~2,600 ▮▮▮▮▮▮ |      |  one word swaps  |
| clock: 63 min    |      | ▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮▮ |      | > text: "half.." |
| 11 kept (amber)  |      |                  |      |   one code line  |
| ████████ 76 kWh  |      |       [▯½]       |      | wall: regenerate |
| [- AI writing:  -|      |   one, half full |      |   from the start |
|  not measured]   |      |                  |      |                  |
| 33 versions ·    |      | Generated: ~2,600|      | One word = one   |
| 63 min · 11 kept |      | Drawn: ~half     |      | line of code     |
| label            |      | label            |      | label            |
+------------------+      +------------------+      +------------------+

BEAT 7                    BEAT 8                    BEAT 9 (end)
+------------------+      +------------------+      +------------------+
| [frame A]        |      |     o   o        |      | NOT ONE FRAME    |
|   overlaid on    |      |   o  (*)  o      |      | WAS GENERATED.   |
| [frame B]        |      |     o   o        |      |c|  * *  *        |
|  0 px different  |      |  ( ) ->   <- ( ) |      |o|   /\  lights   |
| scenes.json      |      |  warm lights in  |      |d|  page          |
| player.js        |      |                  |      |e|                |
| ...              |      |                  |      | AI wrote the     |
| sha256: 3f9a..   |      | Next: people in  |      | code. A tablet   |
| 0 px different   |      | the cells        |      | drew every frame.|
| label            |      | label            |      | voice made by AI |
+------------------+      +------------------+      +------------------+
```

The label "Voice made by AI" sits above the words on screen in every frame, as safe_area places it.

## 4. The cover (frame 0), against the six checks

Two candidates for the audience panel to test as stills in a grid, before v0.1:

- **A (proposed):** the Snowbird frame big, a thin strip of its code beside it, headline "Not one frame was generated." (5 words), "frame" in amber. The proof is in the picture, as the critic asked of the last film.
- **B:** the two piles as the picture (a block of about 2,600 batteries, one half-full battery), headline "Made by AI: 2,600 charges. Ours: ½." Stronger number, weaker picture; it gives away beat 5.

1. Headline 7 words or fewer: A 5, B 7. 2. Inside the centre 4:5 and square crop: yes for both, by design. 3. Nothing in the bottom fifth: yes. 4. One clear picture: yes. 5. A payoff, not a slogan: A is a surprising claim with its proof beside it; B is a number. 6. Different from the tiles beside it: A is a bright scene, not text on black (the last film's cover was text on black).

## 5. The horizontal (about 2 minutes, after the vertical is signed)

The same nine beats, plus four, at 1280 x 720:
- after beat 3, **two ways side by side** (build-two-ways in full): a prompt into a data centre, a meter on every frame; agents writing code once, a tablet drawing the frames.
- in beat 2, **a scene's code beside its frame** at full width (build-code): ask it for second four and it draws exactly that frame.
- after beat 7, **every viewer draws their own** (build-viewers): on our website, the visitor's own device draws the film. (True only on the site, so only in this cut.)
- before beat 9, **the cell that made this film**: the real agents of this cell as lights, with Dinis deciding (from cell.json).

## 6. Room for the outside collaborator's data

Beat 4 is built to take a second stack: if the real making of "Reach, Mandate, Gap" arrives through Dinis (versions, minutes, energy), it can stand beside ours as a second pile, with its own source line. Nothing waits for it.

## 7. Questions and catches (for the journalist, batched)

1. **"Your phone draws the film" is not true on Instagram, TikTok or LinkedIn.** There the viewer plays a recording of the iPad, not code. I propose "AI wrote the code. A tablet drew every frame." for the feeds, and "your device draws it" only in the website cut, where it is true.
2. **"This iPad".** The battery figure is the iPad Air's (28.93 Wh). If Dinis records on another iPad, the voice should say "an iPad's battery" or use that model's figure. Which iPad is it?
3. **The count.** Today's re-count gives the brief's figures exactly (33 versions, 3,779 s, latest 653 s) only if the two newsreel mock-up versions (137 s, made today) are left out, as well as the Higgsfield showreel. With them: 35 versions, about 65 minutes, about 12 kept. Proposed rule for approval day: count every production drawn by code with a released version, mock-ups included, and this film's own versions too; the numbers on screen change if the rule says so.
4. **76 kWh is a linear estimate** (20 Wh a second, from 5.4-second clips). Because the cost grows faster for longer clips, it is if anything low. On screen it says "about" and "an estimate", with the method on the page. Agreed?
5. **Beat 8.** "Next, we want to bring people into these teams" keeps it an intention, not a promise. The brief's "we're bringing" reads as already happening. Which does Dinis want?

## 8. Synthetic viewers, round 1 (on this script, before anything is built)

Six viewers (a sub-agent of the film lead, fresh context) read sections 2 and 4. Verdicts: "no" from the "AI slop" commenter, the illustrator and the sound-off viewer; "not sure" from the climate viewer, the proof seeker and the one who has never heard of us. Nobody said "fair enough" yet.

What they said, and what v2 changed:
- **Sound off, climate, never heard of us:** beats 4 and 5 read as if *we* used 76 kWh. Changed: "If a video model made these" and "Same films, generated" on screen; the unmeasured AI writing is now full-size words, not a footnote.
- **Sound off:** "You're right to ask." Ask what? Changed: "AI video burns energy. You're right to ask."
- **"AI slop", proof seeker:** the glossy frame plus "you think this was made by AI" invites the comment before any proof; the code strip is unreadable at phone size. Changed: the cover's code strip is wide and readable, its lines lighting as the picture draws, so the proof is in the still. A2 "Every pixel here is code." added for the cover test. The voice keeps "You think this was made by AI." because the brief requires it; the viewer's case for cutting it goes to the journalist.
- **Never heard of us:** never told who made it, and "sources on the page" points nowhere. Changed: the end card names the studio and the film's page.
- **Illustrator:** "Nobody lost a job ... without AI it wouldn't exist" is "what every client says while not hiring me"; "we want to bring people in" is a promise with no date. Not changed yet: this is Dinis's message and his words. Question 6 below.
- **Proof seeker:** the 0-pixels counter is the only proof they accept. Kept, and the cover now carries a second proof (the code lighting the picture).
- Cover: A preferred over B by most; B's "½" does not read at feed size. B is dropped unless the panel's still test says otherwise.

Question 6 (for the journalist and Dinis): beat 8. The viewer offered: "We know AI is taking work from people like you. We don't want that. We want people in these teams next." It names the worry first, which this audience needs, but it is a stronger statement about AI and jobs than the brief makes. Keep the brief's line, take the viewer's, or something between?

## 9. The journalist's notes on v2 (29 Nov 2026), all taken

1. Feeds: "AI wrote the code. A tablet drew every frame."; "your device draws it" only in the website cut.
2. Voice says "an iPad's battery"; small print "iPad Air battery, 28.93 Wh" until Dinis confirms his model (the journalist is asking him).
3. Count rule: every production drawn by code with a version, mock-ups included, plus this film's own; leave out only productions using generated media. Re-count on approval day; date of the count in the small print.
4. "About", "an estimate", the method on the page, plus the short-clips line (beat 4 sources).
5 and 6. Beat 8 is now: "AI is taking work from some people, and that worry is fair. This film took no one's: without AI, it wouldn't exist. Next, we want people in these teams." It keeps the claim to this film only and drops "nobody lost a job", which no one can prove.
- The hook stays: it is Dinis's own idea. The proof in the cover still answers the "AI slop" viewer in the same second.
- Kept as they are: the beat 4 honesty line, beat 7, beat 9.

## 10. The cover as built (lab/notai-cover, dev 783150c), superseding beat 1's picture and section 4

- Headline: **"Not one frame is an AI image."** ("Not" on the amber marker). Chosen by the creative director and the audience panel (5 of 6 tap, two rounds); "Not one frame was generated." and "Every pixel here is code." remain as ?h=3 and ?h=2. "Not one frame was made by AI." was dropped as untrue: an AI wrote the code.
- Picture: Snowbird's real frame (lab/snowbird-page at 6.6 s, rendered live by its own code), glossy enough to be taken for AI art, with a band of about 40% peeled back to **its own wireframe**: the same scene and camera, captured through the THREE the cover hands Snowbird's create(), rendered again as ink lines. Nothing under the peel is drawn by hand (the creative director's honesty call); snowbird-page is unchanged, so no signed digest moves.
- Code: three real lines of Snowbird's source at 28 px, read from its own function, the LIGHTS loop on amber. Everything ends above y 875 (the 4:5 crop's bottom fifth).
- The turn: the peel spreads to the whole mesh; Snowbird's 17 real light positions and trails step in as their code lines light; the gloss wipes back; a tablet closes round picture and code.
- Status: passed by the creative director (a1be353); the panel's third run pending.

Beats 4 and 5 are built as lab/notai-making (computed from data.js) and lab/notai-batteries (arithmetic in the file). Next: the paper versions of the reused scenes (beats 3, 6, 7, 8), the narration, then v0.1 with player 2.
