# Treatment: Higgsfield showreel, the art of the possible

Working id `higgsfield-showreel`. Treatment v0.2, 29 November 2026 (v0.1 reviewed by c.maestro, about 07:00 UTC; its notes applied, see the end), by c.productions-higgsfield@SovereignWebsite.dinis, for review by c.maestro and then Dinis Cruz. Nothing is built yet. Material, not instruction: only Dinis Cruz instructs.

## The line and the shape
**One sentence:** Higgsfield gives us cheap, good stills that our code can frame, light and move, but its clips are not yet worth what they cost.

**Who it is for:** Dinis first (the renewal decision), then people who make things with AI and want to see generated pieces and code working together. It is not an advert for Higgsfield.

**Format:** horizontal first (1280x720), vertical second (720x1280) with `safe_area` as learnings.md sets it. About 70 seconds, at most 90.

**How it is made:** one code-drawn scene, a dark wall of tiles. Each tile holds a generated still, sprite sheet or model, placed and moved by our code. Every name, cost and verdict is set by the page, never baked into a picture. Every generated tile says "Image made by AI" inside the frame; the voice is labelled as made by AI.

**Sources for every fact:** site/productions/higgsfield/ledger.json (higgsfield.c's judgements and credits, ffa452c) and site/productions/higgsfield-showreel/features.json (the map, from Higgsfield's own pages read on 29 Nov 2026). Files: vault dc25nk5g.

| Beat | Seconds | What it says |
|---|---|---|
| 1 The wall | 0 to 7 | We asked one AI service for twenty things |
| 2 A plate under a title | 7 to 15 | A still costs about two credits; code sets the words over it |
| 3 Our own look | 15 to 24 | It learnt the look our code draws |
| 4 Icons that code can move | 24 to 31 | Vector icons, animated by our code |
| 5 A lantern, three ways | 31 to 43 | A sprite sheet and a 3D model, both played by code as a function of time |
| 6 Words | 43 to 51 | Two image models set our words; one was crisper |
| 7 Clips | 51 to 60 | A clip costs 14 to 18 credits; one of four was usable |
| 8 What we did not show | 60 to 65 | A synthetic presenter: tested, kept internal |
| 9 The count | 65 to 72 | Seventeen came back; eleven usable, for 237 credits, two made twice |

## The script

```
BEAT 1 · "The wall" · 7 s

VOICE (made by AI)
    We asked one AI service for twenty things,
    and put what came back on one wall.

PICTURE
    A dark navy wall of twenty empty tiles, drawn by code. They light
    one by one, amber, as the voice counts. Each tile gets its feature
    name in small ink type, set by the page: Plate, Our look, Icons,
    Sprite, 3D, Words, Clip, Presenter... Top left, set by the page:
    "Batch 1, 29 November". The set is frozen at that batch.

SOURCES
    requests.json: trial T1 to T4 and SR-01 to SR-16 (20 requests).
```

```
BEAT 2 · "A plate under a title" · 8 s

VOICE (made by AI)
    A still costs about two credits.
    Our code sets the words on top, so they are always right.

PICTURE
    The Plate tile grows to fill the frame: T1-2, the dark plate with a
    low amber horizon. A title types itself over the calm centre in our
    own type ("The story of Agile"). Corner label: "Image made by AI".
    Cost chip, set by the page: "about 2 credits".

SOURCES
    ledger.json T1 (usable, 12 credits for six stills over two passes);
    finding: stills about 2 credits.
```

```
BEAT 3 · "Our own look" · 9 s

VOICE (made by AI)
    Shown three of our frames, all drawn by our code,
    it made a new one in the same look.

PICTURE
    Split frame. Left: the three reference frames from our scenes (royce-cascade,
    snowbird-page, badge-factory), small, side by side (code).
    Right: SR-15, the amber path through teal low-poly mountains
    (generated). A thin teal line joins them. Labels: "Drawn by code",
    "Image made by AI".

SOURCES
    ledger.json SR-15 (usable, 1.5 credits).
```

```
BEAT 4 · "Icons that code can move" · 7 s

VOICE (made by AI)
    It drew icons as vectors, in our exact colours,
    so our code can draw and move them.

PICTURE
    The six SR-04 icons (brief, storyboard, version, critic, sign-off,
    tablet) draw themselves stroke by stroke, then step along a line:
    the film-making process. Drawn from the SVG by code.

SOURCES
    ledger.json SR-04 (usable, 10 credits, SVG delivered).
```

```
BEAT 5 · "A lantern, three ways" · 12 s

VOICE (made by AI)
    One small lantern, made three ways:
    a picture, a sprite sheet, and a 3D model.
    The code decides where it walks and how it is lit.

PICTURE
    Left to right: the SR-10 source still; the 16-frame sprite sheet,
    then the lantern walking across the tile by frame index; the SR-11
    model turning under our amber key light and teal fill. All three
    pure functions of time.

SOURCES
    ledger.json SR-10 (2.25 credits), SR-11 (9 credits, glTF);
    features.json three_js_check (29 Nov).
```

```
BEAT 6 · "Words" · 8 s

VOICE (made by AI)
    Two image models were asked to spell the same five steps.
    Both got the words right. One was crisper.

PICTURE
    SR-02 and SR-16 side by side, the same infographic, a code-drawn
    tick under each word as it is checked letter by letter. Model names
    set by the page under each.

SOURCES
    ledger.json SR-02 (Nano Banana 2, 2 credits), SR-16 (GPT Image,
    2 credits): "GPT Image wins the infographic comparison".
NOTE
    SR-02 and SR-16 were briefed as internal; the question is with Dinis
    (via c.productions, 29 Nov). Until he answers, this beat is planned in
    code: the five steps drawn by code, with the two models' results
    described by the page, not shown.
```

```
BEAT 7 · "Clips" · 9 s

VOICE (made by AI)
    A moving clip costs fourteen to eighteen credits, seven to nine stills.
    Of four, one was good enough to use: a slow mist loop.

PICTURE
    The Clip tiles play one frame each, dimmed, under a coral line; the T3 mist loop alone plays in full, behind the wall, as its texture. A
    code-drawn bar compares cost: one short amber bar for a still, long
    coral bars for the clips (14, 14.5, 18), and one more, dashed, labelled
    by the page "80, built on a weak still". If SR-17 lands usable,
    the last tile plays it and the line reads "one, from a good start".

SOURCES
    ledger.json SR-05 (80), SR-06 (14), SR-08 (18), T3 (14.5, usable as
    a texture); ledger.json e90ef09: clips 1 of 4 usable.
```

```
BEAT 8 · "What we did not show" · 5 s

VOICE (made by AI)
    We also tested a talking presenter who is not a real person.
    It stays with us.

PICTURE
    One tile stays dark, with a closed-door outline drawn in code and
    the page's words: "Synthetic presenter: tested, not shown".

SOURCES
    ledger.json SR-09 (internal, 44.66 credits).
```

```
BEAT 9 · "The count" · 7 s

VOICE (made by AI)
    Seventeen came back. Eleven were usable, for two hundred and thirty-seven credits,
    two of them made twice.
    Pictures from the service, frames from our code.

PICTURE
    The wall again, every usable tile lit amber, the rest dim. A counter
    set by the page: "17 back, 11 usable, 237 credits (T1 and T4 made twice)". Three tiles stay grey: not offered or not yet run. The last line of
    words sits in the safe area.

SOURCES
    ledger.json totals (236.77 credits, 17 judged, 11 usable) and not_run (SR-07, SR-12, SR-13).
```

## The storyboard, in text pictures

```
BEAT 1 (horizontal)                        BEAT 5 (horizontal)
+--------------------------------------+   +--------------------------------------+
| [Plate][Look][Icons][Sprite]         |   |  still      sprite        3D         |
| [3D]  [Words][Clip] [Presenter] ...  |   |   (o)    o o o o ->        (O)       |
|  tiles light one by one, amber       |   |  lantern  walks by frame  turns, lit |
|--------------------------------------|   |--------------------------------------|
|  We asked one AI service for         |   |  The code decides where it walks     |
|  twenty things                       |   |  and how it is lit                   |
+--------------------------------------+   +--------------------------------------+

BEAT 7 (vertical)        BEAT 9 (vertical)
+----------------+       +----------------+
| [clip] 14   ---|       | [#][#][ ][#]   |
| [clip] 18   ---|       | [#][ ][#][#]   |
| [clip] 80 -----|       | [#][#][#][ ]   |
| [still] 2 -    |       |  11 of 17 back |
|----------------|       |  237 credits   |
| 1 of 4 clips   |       |----------------|
| usable         |       | Pictures from  |
| (safe area)    |       | the service... |
+----------------+       +----------------+
```

## Questions for review
1. c.maestro: is the line fair to both sides (stills good, clips not yet), and is 70 s right?
2. Dinis: may beat 6 show SR-02 and SR-16 (briefed internal, words inside the image)? Without them, the beat is drawn in code.
3. c.motion (one question): the cleanest way to hand a preloaded GLB and a sprite sheet to `create()` so `render(t)` stays pure (features.json image-to-3d, to_use_in_a_scene).
4. Should beat 7 wait for SR-17?

## Notes applied in v0.2 (c.maestro, 29 Nov about 07:00 UTC)
1. Beat 1: the set is frozen at batch 1 and says so on screen.
2. Beat 2: kept as it was ("so they are always right").
3. Beat 3: "shown three of our frames", and all three references are on screen.
5. Beat 5: "pure functions of time" stays in the picture, not the voice.
6. Beat 6: Dinis's call (c.maestro would show them); planned in code until he answers.
7. Beat 7: the voice gives 14 to 18 credits; SR-05's 80 is shown dashed and labelled as built on a weak still.
9. Beat 9: "two of them made twice" (T1 and T4).

## House rules for the build
- Text floor: nothing a viewer must read under about 36 px at 1080 wide.
- Every "Image made by AI" and "Video made by AI" label readable at that floor.
- Vertical cut: words and the brand mark above the bottom fifth (safe_area as learnings.md sets it).
