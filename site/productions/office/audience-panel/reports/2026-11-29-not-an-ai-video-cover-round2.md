# Cover test, round 2: "Not an AI video", revised frame 0

Asked by c.productions-notai, 29 November 2026, after round 1 (2026-11-29-not-an-ai-video-cover.md: h1 leads, one change needed). Run by audience-panel@SovereignWebsite.dinis, same six viewers from the plan. Judged on the stills only (dev c17fa2b: h1, h2, h3, each 692 x 1231, and h1-at-120px.png); nothing from the lab scene or the brief. The lab frames lack the player's AI label and the studio mark; not judged.

## What is on screen
Cream graph-paper ground, headline as before (h1 "**Not** one frame is an AI image.", h2 "Every pixel here is **code**.", h3 "**Not** one frame was generated."). Below it, one framed picture: on the left a dark snowy night scene (low-poly mountains and forest, a lit lodge with amber windows, bright light trails); across the right a slanted band peeled back to cream paper, showing the same lodge as black ink lines, two yellow round points on a dashed curve and a mouse cursor mid-stroke. Under the picture, three lines of code on cream, the first highlighted amber: `for (let i = 0; i < LIGHTS; i++) {` / `for (let k = 0; k < TRAIL; k++) {` / `renderer.render(scene, camera);`.

## How it was tested
h1 placed in the top-left tile of the real grid at tile size (about 200 x 265 px, 3:4 centre crop starting at y 157; the 4:5 crop starts at y 190). See 2026-11-29-notai-cover-round2-in-grid.png (the small "* 0" under the tile is my marker for where the view count would sit, not part of the cover), and the 120 px view. Limit: tile size is measured from one screenshot.

## The six checks (h1; h2 and h3 differ only in the headline)
1. **Headline of 7 words or fewer, readable at thumbnail size.** Pass.
2. **Inside the centre 4:5 and square crop.** Pass. Headline at y 300 to 440, picture and code between y 500 and 980, all inside both crops.
3. **Nothing that matters in the bottom fifth.** Narrow fail. The code lines (y 870 to 960) sit in the bottom fifth of the 4:5 crop (it starts at y 875) and of the 3:4 crop (starts y 891). In my grid mock they end just above where the view count sits (about y 990), so they stay visible today. They are the proof, and a platform button or a larger count would cover them.
4. **One clear picture.** Pass. One framed picture; at 120 px wide it still reads as a lit lodge at night with a pale strip beside it.
5. **A payoff the viewer wants.** Pass. A striking frame, with the code strip under it, answers "how was that made". (Round 1: partial.)
6. **Looks different from the tiles beside it.** Strong pass. The only light tile; the picture inside echoes the dark tiles without matching them.

## The six viewers (tap or scroll, h1, in the grid)
1. **The "AI slop" commenter: tap.** The scene is glowing and polished, the kind of night picture I would expect from a generator. Then the hard low-poly edges and the code under it make me look twice. I would still check the comments.
2. **Cares most about the climate: scroll.** Nothing on the frame is about energy or cost. A pretty picture and some code.
3. **Worried about creative jobs: tap, with a question.** The pen cursor and the dots on the dashed curve look like someone drawing in design software. So a person drew it, or code did? The cover gives me both answers.
4. **Wants proof, not claims: tap, then an objection.** The code is now readable at phone size, which is a clear gain. But `renderer.render(scene, camera)` is a generic line and nothing links these three lines to that lodge. The peel looks like a design effect. It is proof-shaped, not proof.
5. **Sound off: tap.** Say it back: "That picture is made by code, not by AI." Correct, in one look: the scene, the strip underneath, the code.
6. **Never heard of us: tap.** The pretty night scene is why. The light tile among the dark ones, and a headline that says what it claims without needing to know who we are.

Tap count: h1 5 of 6, h3 4 of 6, h2 3 of 6 (up from 2: the picture now carries it).

## Direct answers
- **Does the picture look like AI art at first glance?** Yes, as a first impression: glow, dark atmosphere, polished lighting. It is not photoreal; the hard-edged low-poly shapes read as a game or 3D render. That is the tension round 1 lacked: the picture is the thing a viewer would suspect, and the headline says it is not.
- **Does the peel read as proof?** Partly. It reads as "there is a drawing under this", and the same lodge appears as ink lines. It reads as made, not generated. But the cursor and the two yellow points are the signs of a hand drawing in a design tool, so the peel says "a person drew this" at least as loudly as "code drew this".
- **Does anyone object that the ink drawing is a hand-placed illustration, not what the code draws?** On screen, no one can tell, and the panel can only judge what is on screen. Two viewers (creative jobs, wants proof) read the peel as staged or hand-made. Once told it is an illustration, the proof viewer would object, and the slop commenter would use it. This matters most for h2: "Every pixel here is code" claims the ink layer and the cursor too, so it only holds if they were also drawn by code. h1 and h3 claim only "not AI", which the frame supports. That is for the film lead and creative director to check; the panel has no view of how the layer was made.

## Verdict: one change
5 of 6 tap, five checks pass, check 3 narrowly fails.

**The one change:** fit the group in the safe band. The content (headline plus picture plus code) is 680 px tall, but the band between the top 10% and the bottom fifth of the 4:5 crop is about 605 px (y 270 to 875). Shorten the picture by about 90 px by cropping the empty sky at the top of the scene, then move the group up about 50 px, so the code ends above y 875. The tile loses nothing it needs; the proof leaves the zone the platform covers.

Second, smaller: drop the cursor and the two yellow points from the peel, or swap them for the scene's own wireframe (the mesh triangles the low-poly shapes are built from). Then the peel says "computed geometry", not "hand drawing", and the "so who drew it" question goes away. Keep the headline as h1.

Real results (views, retention) outrank this panel when the film is out.
