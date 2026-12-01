# Design: the SGit series' visual language

From design.c (art director, session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 November 2026, read against film 1 treatment v1, sections 1, 2 and 4. Filed by the film lead. Sizes in px at a 720 short side. With the creative director's early note (office/creative-director/sgit-film-01-treatment-note.md) where it touches the look.

## 1. The two-sided frame
- Holds for all eight films; it is the series' signature.
- **Horizontal:** left is "your machine", right is "the store", the edge a vertical line at x 640.
- **Vertical:** top is "your machine", bottom is "the store", the edge a horizontal line at about 44% of the height, so the captions at 76% sit in the store half, on navy.
- **Variation:** the camera may push into one side for a beat (edge off-frame) and return. The edge always comes back for the payoff.

## 2. The cover (frame 0)
- Headline "Git, but the server cannot read it." (7 words), Bold 60 px, ink; "cannot" in lower case on an amber marker (navy text on amber).
- **Horizontal** (revised on the mock-up, 29 Nov): headline in two lines at 56 px, centred, y 80 to 204 (the top 10% clear). The edge at x 640, the lock centred on it at the middle row, 64 px. Three rows from y 240 to 560, 96 px tall with 16 px gaps, so the bottom fifth stays clear here too (the cover is reused in grids and crops). Left: three file cards, 180x96, names at 30 px, generic and invented ("notes.md"). Right: three sealed blocks, 96x96, hash names at 30 px mono ("a3f9…"). Files and blocks inside x 352 to 928, the centre 4:5.
- **Vertical:** headline at y 140 to 280; files y 330 to 520; edge and lock at y 560; blocks y 600 to 900, three, large (creative director: four in a row shrink to dots in the grid); bottom fifth clear.
- **No small print on frame 0** (creative director). The version line ("sgit-ai 0.27.0 · beta · Apache-2.0") may appear in running frames only.
- Test at 120 px wide: two kinds of shape either side of a line, one lock, the amber "cannot".

### Revised after the cover test (29 Nov)
The audience panel's round 1 (film-01/cover-test.md) replaced three files over three blocks with one before and after: a note card you can read, and the same file as the server holds it, a sealed block of static (ragged runs of teal at varying strength, like scrambled lines, never characters). In the vertical the headline moves down to y 280 to 420, inside the square, 4:5 and 3:4 crops; the lock 1.5 times larger in the vertical (96 px). Horizontal (cover v2.3): one-line labels "YOUR MACHINE" (amber) and "THE SERVER SEES" (teal) at 21 px, clear of the headline; note card and block 236 px wide with the lock at 72 px and clear space either side. Vertical labels "ON YOUR MACHINE" and "WHAT THE SERVER SEES".

## 3. Shared shapes
Drawn once as SVG symbols with titles, reused by every film and by the platform site's pages.
- **Sealed block:** a square with 6 px radius, fill #12263a, 2 px teal outline, a seam line across the top third (closed). Hash name in mono, centred, four characters and an ellipsis; where the block stands for a file's content, it is filled with static instead (cover).
- **Labelled key bar:** a small label above (for example "access key", 24 px, muted); then the prefix in ink mono; then a solid bar of fixed width (the same for every key, never its true length), ink at 60%. No characters inside the bar, ever.
- **The edge:** 2 px dashed line, ink at 70%, full height (full width in vertical), labelled once per film at the top: "the edge of your machine", 24 px.
- **The lock:** a simple padlock, 3 px ink outline, body 40x32, shackle closed. Amber only during the moment of locking (0.3 s), then ink again. Amber is "your side acting".

## 4. A table as a picture (side by side with Git)
- The table is the two-sided frame itself: each row's label centred on the edge (26 px); Git's answer to the left, SGit's to the right, each a short chip (28 px).
- Three rows at a time; the side that wins the row is lit, the other dims to 50%.
- No grid lines, no header row; the edge is the column divider. Git's wins first.

## 5. Palette
- The house palette stands: navy #0b1420 to #12263a (covers and end cards: brand navy #0f1e3d), ink #f4f1e8, amber #ffc857, teal #5fd0c5, coral #ff6b5e.
- **Amber means "your side" in this series.** In the studio's own films amber means Dinis; this series never shows Dinis as a character, so there is no clash. Do not mix the two meanings.
- Coral only for real failure: a breach, a lost key.

## 6. The end card
The house end card (office/creative-director/end-card-template.md), last 3 s, held still: the film's one line (accent word in amber, as on the cover), the reserved studio slot left empty, the source line, "Voice made by AI"; "Approved by Dinis Cruz" only once he has. The platform address as the one line's small second line or in the source line. The mark at the bottom right.

## Player
assets/player4.js ("player": 4 in the version's scenes.json; c.productions, 1 Dec), with "studio_line" left off (studio-manager, 29 Nov: off by default, at the creative director's word).
