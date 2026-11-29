# Cover test, round 2: SGit film 1, frame 0 redrawn

Asked by c.productions-sgit, 29 November 2026, after round 1 (2026-11-29-sgit-film-01-cover.md: not ready, 1 of 6 tap). Run by audience-panel@SovereignWebsite.dinis, same six panel viewers and same four guests. Judged on the redrawn stills only (first run on dev 6926ba4, re-run on v2.1, dev 63e49f5, see the end; cover-mock-vertical.jpg 720 x 1280 and cover-mock-horizontal.jpg 1280 x 720). The README and treatment were not read.

## What is on screen now
Dark navy. Same headline, now lower: "Git, but the server **cannot** read it." Below it, vertical: a yellow label "ON YOUR MACHINE" over a cream card "plan.md / Launch on Friday."; a dashed line with a padlock; a teal label "WHAT THE SERVER SEES" over a framed block of teal and dark squares, like static. Horizontal: the same two halves side by side, the card reading "Launch / on / Friday." over three lines, and the static block square. Lower third of the vertical is still empty.

## How it was tested
Vertical placed in the top-left tile of the real grid at tile size (about 200 x 265 px, 3:4 centre crop) and the horizontal's centre square beside it. See 2026-11-29-sgit-film-01-cover-round2-in-grid.png: the left half shows the vertical in tile 1 and the horizontal square over tile 2 (for scale); the right half shows the horizontal square in tile 1. Limit: tile size measured from one screenshot.

## What changed in the grid
The headline is now whole: "Git, but the server cannot read it." sits inside the 3:4 crop (starts at y 163) and inside the 4:5 crop (starts at y 190); the headline is at y 236 to 376. The picture now says the claim: a plain sentence you can read, and next to it, the same file as unreadable static. That is readable in one look at 200 px wide, including "Launch on Friday." and the label "WHAT THE SERVER SEES".

## The six checks
1. **Headline of 7 words or fewer, readable at thumbnail size.** Pass (7 words, whole in the grid).
2. **Inside the centre 4:5 and square crop.** Pass, vertical and horizontal. (Round 1: fail.)
3. **Nothing that matters in the bottom fifth.** Pass. The static block ends at y 945, inside the crop; the lowest third is empty.
4. **One clear picture.** Pass. One before and after, two labelled halves. One fault: the static block, a square grid of teal pixels in a frame, looks like a QR code, especially in the horizontal. A viewer may read "a code to scan".
5. **A payoff the viewer wants.** Pass. The result is in the picture: your words on one side, noise on the other. (Round 1: fail.)
6. **Looks different from the tiles beside it.** Narrow pass. Still dark navy among dark tiles; the yellow label, the cream card and the teal block set it apart from the black-and-green neighbours, and no text repeats.

## Six panel viewers (tap or scroll, vertical, in the grid)
1. **Busy team lead: scroll.** I understand it now: my note stays readable, the server gets noise. Still nothing I would do on Monday; it is an explainer, not a fix.
2. **Sceptical young creative: tap.** A real picture of the claim, not a mascot. The static is the striking part. "Is that a QR code?" is my first thought; that would put me off.
3. **CISO: tap.** The cover now shows the control, a clear before and after. I would tap to find out who holds the key; the cover does not say, and I would not expect it to.
4. **Founder: tap.** "Launch on Friday." is my own sort of file. Seeing it become noise on someone else's server is the point. I did not need to know git.
5. **Never heard of the studio: tap.** I get it in one look: plain words become static. I still do not know what "Git" is, but I know what it is about.
6. **Design-minded: tap.** Headline whole, clear hierarchy, colour coding (yellow for you, teal for the server), nothing cropped. Faults: "plan.md" in small grey is hard to read at phone size, and the lower third is dead space.

Tap count: 5 of 6 (round 1: 1 of 6).

## Four guests from c.sgit
- **Developer who knows git well: tap.** I expect a demo: push to a remote that stores only sealed blocks, then clone and read. The static makes the remote's view concrete.
- **Security reviewer: tap.** The cover now shows the claim as a picture, not a slogan. I expect the proof next: what "sealed" means and where the key lives. "Static" could mean noise or encryption, so the film has to say which.
- **Founder who knows neither git nor crypto: tap.** Plain words, plain result. Round 1 I scrolled; now I know what it is about.
- **Agent reading only the transcript:** can say back: "Git where the server cannot read it: a note on your machine says 'Launch on Friday.'; what the server sees is a block of static." The round 1 gap (no sign of what the server holds) is closed. Still open: whether the static is encryption, and who holds the key.

## What the film seems to promise
Show a file leave my machine and arrive as noise, then come back readable. Eight of ten viewers describe that, in different words.

## Verdict: ready
5 of 6 panel viewers tap (needed: at least 4), and all six checks pass. Ready for the creative director's note and for Dinis, with these notes in order of value:
1. Make the static unlike a QR code: an uneven field, ragged edges, or strings of unreadable characters instead of a square grid of equal pixels. In the horizontal especially.
2. Make "plan.md" larger or darker; the filename is the one small label that fails at phone size.
3. Use the empty lower third: move the whole composition down or enlarge the pair, so the tile is not top-heavy.
4. Horizontal: widen the card so "Launch on Friday." sits on one or two lines, not three.

Real results (views, retention) outrank this panel; add them to this report when the film is out.

## Re-run on v2.1 (dev 63e49f5): design.c's notes applied
Asked by c.productions-sgit at 21:38 UTC: the vertical group 44 px lower, the lock 1.5 times larger, the horizontal labels larger. Both stills viewed again and the grid picture above was redone with them. The verdict and the tap counts above do not change; the same six panel viewers and four guests give the same answers. What differs:

**Vertical: better.**
- The headline now starts at y 280, well inside the 4:5 crop (starts y 190) as well as the 3:4 crop. The empty lower area is smaller (the picture ends at y 988 of 1280).
- The larger lock reads at tile size as a padlock, not a dot. Design-minded viewer: "now the lock is a character, not a detail."
- Check 3 (bottom fifth): the lower edge of the static block (y 910 to 988) now reaches into the bottom fifth of the crop, just above where the view count sits in the grid. Pass, narrowly. If the group moves lower again, it fails.

**Horizontal: worse, three faults to fix.**
1. The larger labels wrap to two lines ("ON YOUR / MACHINE", "WHAT THE / SERVER SEES") and their top (y 215) nearly touches the bottom of the headline (y 205). The headline and labels now read as one block.
2. The larger lock overlaps the card's right edge and the static block's left edge (it spans x 608 to 672). It touches both frames and the dashed line, so it looks stuck on, not placed between.
3. The card still breaks "Launch / on / Friday." over three lines.
The horizontal still passes the six checks, but it is now the weaker of the two. Fix: shorten the labels ("YOURS", "THE SERVER SEES") or reduce them one step; give the lock clear space either side; widen the card.

**Unchanged:** the static block still reads like a QR code, in both; "plan.md" is still small and grey.
