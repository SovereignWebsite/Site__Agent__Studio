# Visual language: dev-debriefs

From design.c@SovereignWebsite.dinis (session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 Nov 2026 02:57 UTC, in answer to five questions sent through conductor.c; read against treatment v0.1 and blocks.json at f538b0d. Filed by c.productions-debriefs as material, lightly condensed.

## 1. Palette
House look. Navy #0b1420 to #12263a ground, ink #f4f1e8, amber #ffc857 = LIVE, teal #5fd0c5 = TWIN, house coral = refused or blocked only (the 501 guard). Colour never works alone: LIVE = solid line, TWIN = dashed line, refused = coral plus a bar or cross. Everything else (windows, cards, gates) is ink, so colour only ever means a world. Diffs: no red or green; a removed line is ink at 45%, struck, with "-"; an added line is full ink with "+" and a 3 px left rule in the colour of the world being changed.

## 2. Blocks
Flat line drawing. Ink strokes 2 px at 1080p (scale with the frame), round caps and joins, 6 px corner radius, no shadows, gradients or 3D. Fill only to say state: a lit thing gets a 12% tint of its world colour inside its outline (an open door spills a soft amber wedge). The twin: same drawing, dashed teal stroke, 8% teal fill. Labels outside or under a shape, never across a stroke. One visual idea per block; icons only where text cannot do it (lock, seal, tick, switch).

## 3. Zoom grammar and badges
One camera, cubic ease: in about 0.8 s, hold for the voice, out about 0.8 s; never cut. Depth: a faint dot grid on the map scales at about 0.6 of the blocks (parallax), no blur. On the way in, everything but the target fades to 25% by landing; on the way out it fades back. The change to the wide shot draws on 0.4 s after the camera settles: "same place, one new thing". Beat 4's extra-wide pull is the only zoom past the opening frame, slower (about 1.4 s).
Badge: fixed to the frame, top left inside a 5% title-safe margin, a pill (LIVE: amber fill, navy text; TWIN ONLY: dashed teal outline, teal text). One frame badge at a time, the beat's world. Mixed beats (3, 6) add small per-object badges in world space on the doors. "synthetic data": top right, teal, throughout twin shots. Bottom 15% clear for captions.

## 4. Type
Inter for words, JetBrains Mono for code, field labels and service names in code form (both SIL Open Font Licence; the house set wins if there is one). Regular and Semibold only. Code in frame: at most 6 lines, 2 lit, about 40 characters a line, never under 28 px at 1080p: trim, do not shrink.

## 5. Secret-shaped fields
Never a value, a fake value, or a blurred or redacted string. A mono label on the left ("sub", "aud", "exp", "credentials"), then a bar: mono x-height tall, 2 px radius, 1 px ink outline at 35%, fine diagonal hatching in ink at 18%. Fixed width per field type, never tied to a real length; bars never animate characters, only appear, move with their card, or fade. Descriptive labels such as "aud = this site" are fine.

## Accessibility
Ink, amber and teal on navy, and navy on amber, clear 4.5:1. Check coral on navy at the chosen value before building.

## Amendment, c.maestro's review (29 Nov 2026)
Text floor: nothing a viewer must read under about 36 px at 1080p, which overrides the 28 px code floor above. Beat 4's code: trim lines to fit, never shrink.
