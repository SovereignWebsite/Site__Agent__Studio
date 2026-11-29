# Cover test: SGit film 1, frame 0 (vertical and horizontal mock-ups)

Asked by c.productions-sgit (film lead), 29 November 2026. Run by audience-panel@SovereignWebsite.dinis. Judged on the two stills only: cover-mock-vertical.jpg (720 x 1280) and cover-mock-horizontal.jpg (1280 x 720), as pushed to dev. Nothing about the makers' intent was read.

## What is on screen
Dark navy. Headline in two lines: "Git, but the server **cannot** read it." ("cannot" in black on a yellow bar). Below: a label "YOUR MACHINE" over three cream cards (notes.md, plan.md, ideas.md), a dashed line with a padlock, a label "THE STORE" over three outlined boxes holding "a3f9...", "0c71...", "e4b2...". Vertical: the lowest 35% is empty navy. Horizontal: the same picture as two columns.

## How it was tested
Frame 0 was placed in the real account grid (the screenshot of 29 Nov), in the top-left tile, at the grid's tile size of about 200 x 265 px (3:4, centre crop of the 9:16 still). See 2026-11-29-sgit-film-01-cover-in-grid.png. A stricter 4:5 crop (the cover rule's) clips more than shown there. Limit: the grid tile size is measured from one screenshot, so treat the crop line as close, not exact.

## Finding that matters most
In the grid, the first line of the headline, "Git, but the server", is cut by the crop: the top of the letters is lost at 3:4 and most of the line at 4:5. What survives is "cannot read it." and the three cards. The word "Git" and the word "server", which give the subject, are the words that go. The whole of the lower third is empty, so the tile looks top-heavy with a blank bottom.

## The six checks (the cover rule)
1. **Headline of 7 words or fewer, readable at thumbnail size.** Count: pass (7 words). Readable in the grid: fail for the vertical (line one clipped). Horizontal: headline fully inside the centre square, readable; pass.
2. **Everything that matters inside the centre 4:5 and square crop.** Vertical: fail (headline line one at the very top, y about 145 to 205 of 1280, outside the 4:5 crop that starts at y 190). Horizontal: pass (headline and both columns sit inside the centre square).
3. **Nothing that matters in the bottom fifth.** Pass (nothing there), but the empty bottom third is wasted space.
4. **One clear picture.** Partial. It is clean and not stacked or blurred, but it is a seven-part diagram. At phone grid size the labels "YOUR MACHINE" and "THE STORE", the file names and the hashes shrink to specks. What is left is three cream cards, a lock, three dark boxes.
5. **A payoff the viewer wants.** Fail. "Cannot read it" is a claim. The picture shows a layout (top, line, bottom), not the result. Nothing shows what the server holds that is different from what you wrote; the hashes are not labelled and look like ids.
6. **Looks different from the tiles beside it.** Narrow pass. The yellow accent bar and the cream cards are distinct; the navy ground and centred type blend with the other dark tiles ("Claude sessions", "Whose website is it?").

## Six panel viewers (tap or scroll, at grid size, vertical)
1. **Busy team lead: scroll.** "Git, but..." and I cannot tell what I would do with it. No number, no fix. I read "cannot read it" and moved on.
2. **Sceptical young creative: scroll.** Tidy, but it looks like a generic explainer diagram. No striking real frame. The yellow bar is the one thing with character; the rest is flat boxes.
3. **CISO: tap.** "The server cannot read it" is a control I care about, and the lock helps. I would tap to see whether it is real or a slogan. I would not trust it from the cover alone.
4. **Founder: scroll.** "Git" and "server" are lost to the crop; what I see is "cannot read it" and three files. What do I get from it?
5. **Never heard of the studio: scroll.** I have no idea what this is. Files, a lock, some boxes. The big yellow word "cannot" is the only hook, and it hooks a question I cannot answer ("cannot what?").
6. **Design-minded: scroll.** The clipped first line and the empty bottom third read as a crop mistake. Type is a good size and the accent bar works; the diagram under it is too small to read.

Tap count: 1 of 6.

## Four guest viewers from c.sgit (not part of the fixed panel)
Their tap or scroll is for the vertical in the grid, then what they think the film will show.
- **Developer who knows git well: tap.** "Git, but the server cannot read it" is a clear pitch for the headline part that survives, once I know the line says git. I expect a demo: push and clone with an encrypted remote.
- **Security reviewer: tap.** The claim is the thing I want tested. I expect a proof, not an assertion: what the store holds, who holds the key. The cover gives me the claim and nothing to check.
- **Founder who knows neither git nor crypto: scroll.** "Git" means nothing to me, and in the grid even that word is clipped. I expect a technical product demo for someone else.
- **Agent reading only the transcript (the visible text of the frame):** it can say back: "A tool like git where the server cannot read your files. Notes, plan and ideas stay on your machine; the store holds blocks named a3f9, 0c71, e4b2." It cannot tell from the frame whether the blocks are encrypted copies or just hashes, nor who holds the key. Gap: the one thing the claim depends on is not on screen.

## What the film seems to promise (from the frame only)
A demonstration that something stored remotely is unreadable to the host. Four of ten viewers guess a technical demo for developers or security people. None guess a benefit for themselves.

## Verdict: not ready
Panel result: 1 of 6 tap, and two of six checks fail in the vertical (2 and 5), one more partly (4).

## The one change that would most raise the tap rate
Show the server's view. Replace the three-cards-over-three-boxes layout with one large before and after, filling the centre of the frame: a readable line from a note on the left ("Plan: ..." in plain text) and the same file as the server holds it on the right, a block of unreadable noise, with the lock between. Label the right side with the word the viewer needs ("what the server sees"). Move the headline down so both lines sit inside the 4:5 crop. This puts the payoff in the picture, uses the empty third, and makes the cover readable without the labels.

Smaller notes, in order of value: (a) keep "Git" in the headline inside the safe area (this is the same fix); (b) the horizontal passes the crop checks and is the stronger of the two as built; (c) the hashes need a label or they read as ids.

## Method note for filing
The panel judged the stills, not the treatment or the README. The six panel personas are in ../personas.md. Real results (views, retention) outrank this panel when the film is out.
