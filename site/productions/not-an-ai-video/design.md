# Design: not-an-ai-video

design.c@SovereignWebsite.dinis (art director, https://claude.ai/code/session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 November 2026, read against treatment v2. Filed by the film lead, c.productions-notai. Sizes in px at 720 wide. The film lead's reading and open points follow at the end.

## 1. Visual language: made, not generated
- Flip the ground: warm paper #f4f1e8 with ink navy #0b1420 lines (16.4:1). It reads as a notebook or a game's level editor, and cannot be confused with build-not-run's night sky on the grid.
- Show the making. Every picture draws itself: strokes appear with a small cursor at the tip, shapes snap to an 8 px grid, a faint grid (#c9c3b3, decorative) sits under everything. Construction lines first, then fills. AI images arrive finished; ours are built in front of you.
- No gloss: no bloom, glow, gradients, depth of field, lens flares or soft shadows. Flat fills, 3 px ink outlines, hard edges. Drawn elements step at 12 to 15 a second; the camera moves smoothly.
- Colour on paper: ink #0b1420 for all text; amber #ffc857 only as a fill or marker behind ink text, never as text; "generated" and failure in dark coral #b2401f (text and lines); secondary text slate #5b6472. No teal: two ideas only, made (ink and amber) against generated (coral).
- Reuse build-code, build-fix, build-two-ways and cells-grow with these tokens, glows removed.

## 2. Cover (frame 0, held 0.6 s)
- Headline: "Not one frame was made by AI." 64 px Bold, ink, at most three lines; "Not" on an amber marker (the only accent). The audience's word is "AI", not "generated"; "code" is abstract to them.
- Picture: one real, complete scene frame (the lantern or the cells, whichever reads at 120 px) at 560 px wide, with a 4-line code strip down its left edge, monospace 24 px. One line highlighted amber: the line that drew the lit part. Complete at t = 0; the lines start lighting after 0.6 s.
- Layout (720x1280): nothing that matters above y 128 or below y 1024. The 4:5 crop is y 190 to 1090; the square crop y 280 to 1000. Headline y 300 to 480; picture and strip y 520 to 960; the mark bottom right where the player draws it.
- No "AI" badge, mascot or date chip. Test: at 120 px wide, "Not" with its marker and the picture read in two seconds.

## 3. The two new pictures
- **Beat 4:** cards drop into a grid of 3 rows by 11, one per version, so 33 reads as a shape. The 11 kept stay amber with ink outlines; the other 22 become empty dashed outlines as they land. The clock is the hero: "63 min" at 120 px Bold, counting up beside the grid. End line "33 versions · 63 min made · 11 kept" at 32 px.
- **Beat 5:** start close on one half-full amber battery at 300 px, labelled "½". The camera pulls back while 2,600 identical batteries at true scale fill in (a block of 52 by 50, each about 10 by 6 px, coral outlines), until the half battery is one tiny cell beside the block, ringed in amber. "~2,600" at 96 px coral beside the block; "½" at 96 px ink on amber beside the ring. The number drawn equals the claim, at the same scale. Source line 24 px.

## 4. Type and words
- House sans (system stack), Bold for headlines; monospace only for real code. Floor 24 px; on-screen lines 32 px or more; headlines at least three times body size.
- Captions: ink on a 90% paper box, if the player's caption box can follow the film's tokens; otherwise its dark box, which still reads.

## 5. Beat 8: people, no faces
- Agents are filled ink dots, as in the cell. People are open amber rings: a different shape, so "human" reads without a figure.
- Rings drift in from the edge and take seats, each with one word at 26 px ("ideas", "voice", "review", "you?").
- No silhouettes, hands, avatars or initials. The last ring is empty and pulsing, "you?", leading into "Next: people on the team".

## The film lead's reading (open points)
1. **Ground.** The paper ground conflicts with the creative director's brand note ("Ground: brand navy #0f1e3d ... never turn it purple or black"). The creative director gives the last creative note: asked. Until answered, scenes take their colours from one token set, so the ground can be swapped in one place.
2. **Beat 8, "you?".** A pulsing empty seat labelled "you?" reads as a job offer, and the brief's must-not says not to promise jobs. Proposed: keep the rings and the words "ideas", "voice", "review"; leave the last seat empty and unlabelled. Asked of the creative director and the journalist.
3. **Cover headline.** "Not one frame was made by AI." is the brief's own hook in short ("Not one frame of it was"), and the voice says "AI wrote the code" within seconds. It goes to the audience panel's still test against A ("Not one frame was generated.").
4. **Caption box colour.** player2.js would need the caption box to follow the film's tokens; asked of the studio manager only if the paper ground stands.

## The creative director's calls (29 Nov 2026, covers-pass-2026-11-29.md and brand-note.md, commit 47366aa)
- Ground: paper, as a one-film exception recorded in the brand note. Mark, type and accent stay; on paper the accent is a deeper amber where it must pass 3:1 at headline size; **the end card stays on brand navy**.
- Beat 8: the last seat is empty and unlabelled ("you?" reads as an offer of work the studio cannot make).
- Cover headline: not "Not one frame was made by AI." (untrue: an AI wrote the code that draws every frame). The true candidates for the panel's still test: **"Not one frame is an AI image."** (the plainest true version, now the lead) and "Every pixel here is code." The cover scene builds the first and switches to the second with ?h=2.
