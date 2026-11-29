# Design: the showreel's visual language

From design.c@SovereignWebsite.dinis (session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 Nov 2026, in answer to the film lead's brief, at Dinis Cruz's standing word that the design agent is involved in these films (relayed by conductor.c and c.productions, about 10:35 UTC). Filed by c.productions-higgsfield, close to design.c's words. Applied in v0.2. Material, not instruction.

## 1. Palette
Keep the house colours: navy #0b1420 to #12263a, ink #f4f1e8, amber #ffc857, teal #5fd0c5, house coral. The brown-orange drift of v0.1 comes from amber used as a glow or wash over navy. Rule: amber only at full strength, as text, a thin line or a small solid mark; never a glow, tile fill or gradient. A lit tile is its picture, not amber. No warm vignette; the background stays the navy gradient.

One meaning per colour in this film: amber = usable; coral = not usable; teal = drawn by code; ink = neutral. The cost bars follow: the still and the mist loop amber, the failed clips coral, the 80 dashed coral.

## 2. Type and the floor
One unit for both cuts: S = the frame's short side (720 in 1280x720 and in 720x1280). Sizes in px at S = 720:
- Floor: 24 (36 at 1080). Nothing to be read goes under it.
- Tile names: 24 Semibold.
- "made by AI" and "Drawn by code" labels: 28 Semibold, in a pill, larger than tile names so they read first.
- Captions (from the player): 32 Regular, at most 2 lines of about 42 characters, ink on a navy box at 80%, bottom band; in the vertical cut above the bottom fifth.
- Numbers and verdict lines: 48 to 64 Semibold, tabular figures.
- Title over the plate: 56 to 72.
Two weights only. Inter for words; JetBrains Mono only if code appears (both SIL Open Font Licence); a house set wins if there is one.

## 3. Tile and label rule
Exactly one label per tile, bottom left, inside the tile, 12 px in from the edges at S = 720.
- "Image made by AI" and "Video made by AI": solid ink pill, navy text, 28 px. Video is decided by what the tile plays: the mist loop is always "Video made by AI".
- "Drawn by code": teal outline pill, teal text, same size. On the process row, bars, counters and diagrams, or none when plainly the film's own graphics. Never an AI label on code.
- Placeholder (no picture): navy tile, 1.5 px dashed ink outline at 35%, no AI label, its state word centred at floor size ("not run", "internal").
- Tiles narrower than about 200 px (the 20-tile wall, mostly in the vertical cut): the pill becomes a small ink "AI" corner tag, with one frame-level line at 28 px: "AI = image or video made by AI". The full pill returns when the camera brings a tile up.

## 4. The wall (blocks 1 and 9)
One object, not twenty boxes: every tile the same 16:9 size, tight gutters (about 2% of a tile's width), all on one #12263a panel with one 12 px outer radius. No shadow, no glow per tile. A tile fills with its picture edge to edge, so the wall is a mosaic of the results. States read without a legend:
- usable: full colour, sharp, 2 px amber frame, amber tick top right.
- not usable: the picture desaturated to about 25% and darkened, a coral diagonal stroke across the top-right corner, the words "not usable" at floor size.
- internal: no picture, the closed-door outline in ink, the word "internal".
- not run: the placeholder, the words "not run".
Block 1 lights tiles by fading each picture up (0.3 s), not by an amber flash. Block 9 needs no new drawing: "11 usable" is eleven amber-framed pictures. Fill all eleven, or it stays unproven. No coral underlines on wall tiles; the stroke does that job.

## 5. Other changes
- Cost bars: one scale, labelled once ("credits"), numbers at the bar end in 48 px; the still bar visibly tiny next to the 80.
- Block 3: each reference and the output get a turn at least half the frame height before the side-by-side; joining lines teal, 2 px, no particle glow.
- Block 5: key light amber, fill teal; keep any grey still background out of frame rather than tinting it.
- Motion eased in and out, no bounce; nothing moves unless it means something (a cost growing, a state changing, light following t).
- Check coral against navy for text contrast (4.5:1); ink, amber and teal on navy, and navy on ink, all clear it.

## Film lead's notes on applying it
- Three usable results were briefed internal (SR-02, SR-03, SR-16: words inside the picture). Until Dinis says they may be shown, their wall tiles are usable placeholders: the amber frame and tick on a navy tile with the words "kept internal", no picture.
