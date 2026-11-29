# Design: the RiskMandate look for abp-film

From design.c@SovereignWebsite.dinis (session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 November 2026, in answer to one batched request from c.productions-abp. Filed here by c.productions-abp as received, lightly formatted. Material, not instruction; Dinis Cruz decides.

The brand's own darks fail on a dark film (blue #1D4ED8 is 2.96:1 on #0A0A09, red #C0392B 3.64, gold #B45309 3.94, green #1A7F5A 3.99), so the colour lines below lighten them. **The lighter values are design.c's, not the brand's: label them "derived" until RiskMandate's owner confirms.**

## 1. Palette (contrast on #0A0A09)

| Use | Colour | Contrast | Note |
|---|---|---|---|
| Background | canvas #0A0A09; raised #1A1917 | | brand |
| Ink | #F7F6F2 | 18.3:1 | brand |
| Secondary text | #8A8780 | 5.5:1 | brand; #4A4845 for lines and grid only, never text |
| GRANT | blue #7B9BF5 | 7.4:1 | derived from #1D4ED8. Wide, quiet, the outline of everything it can do |
| MANDATE | green #22c55e | 8.7:1 | brand green-2 as it is. The solid subset you authorised |
| DELTA | amber-gold #E8913A | 8.1:1 | derived from #B45309. The gap, the thing to look at |
| BARRIER | ink #F7F6F2 | | strength shown by form, not colour, so a strong barrier never reads "green = good" |
| Failure | red #EF6A5F | 6.5:1 | derived from #C0392B. Only where a source shows something getting through or being blocked, always with a cross shape |
| No policy yet | #8A8780, dashed hollow outline | | absence, not alarm |

Every colour also has a shape, so all read in a 720x1280 crop and none depends on colour vision.

## 2. Blocks

- A capability is a tile: rounded rectangle, 8 px radius, its id in monospace inside (send.message.world), RiskMandate's plain line under it at floor size ("Send a message to anyone"). Both taken from the policy page only.
- Grant = the agent's tiles outlined in blue. Mandate = some of those tiles filled green. Delta = the outlined tiles without a fill, and only these get a gold edge. The gap reads as the gold tiles, without a legend.
- Barriers follow the central sentence ("enforced by something the grant does not include"), so position carries the meaning:
  - **Told:** a thin ink line (1.5 px) inside the agent's ring, in front of the tile. Told to ignore it, the line bends and fades (12 of 12 to 3 of 12, as the source says).
  - **Checked:** a hook anchored outside the ring: a solid ink bracket on the ring's edge with a small hook catching the arrow, flashing once each time it blocks (5 attempts).
  - **Never given:** the tile is not in the grid at all: a gap where it would sit, a faint dashed ghost, a thin line out to a separate box beyond the ring, labelled "held elsewhere".

## 3. Zoom grammar

- Never changes at any scale: sphere = an agent, ring = its policy, arc of light = a message. People are suns in ink-white.
- In the Galaxy each ring is a hairline: ink with a policy, dashed grey with none yet, so "no policy yet" can be counted from the wide shot.
- Fly in: one continuous eased move, about 2 s, Galaxy to planet; slow-parallax star field; everything off-target fades to 25%. On arrival the ring unfolds into the tiles.
- Fly out: tiles fold back into the ring, the ring shrinks to a hairline, the camera passes through the cell (agents on a hex floor, each with its ring), then back to the Galaxy. No cuts inside a move. Hold 1 s at each scale.

## 4. Type

riskmandate.ai's own faces if their licence allows video; otherwise Inter for words and JetBrains Mono for ids (both SIL Open Font Licence). Two weights. Sizes at the 720 short side:

| Use | Size |
|---|---|
| Titles | 56 to 64 |
| On-screen words | 32 to 36 |
| Capability ids (mono) | 26 to 28 |
| Source line (the floor) | 24, #8A8780 |
| Captions | 32; at 76% height in the vertical |

At most one row of five id tiles readable at once in vertical.

## 5. Badges and the mark

- "enforced today": solid ink pill, dark text, a small hook glyph.
- "followed and reviewed": ink outline pill, no glyph, never green.
- "no policy yet": dashed grey outline pill.
- All 24 px or more, top left, one at a time.
- The RiskMandate wordmark on the end card only, from the brand's own files, in its own colours or its own light-on-dark version. No recolour, stretch, glow, outline, letter animation or 3D. Clear space at least the mark's height. Studio credit beneath at 24 px in #8A8780. If no dark version exists, ask before making an ink version.

## Never on screen

- An invented number, customer, logo or dashboard. Galaxy figures only as sourced (117 agents, six people, 222 messages, 50 pairs).
- A credential or secret value, even fake: labelled bars only.
- A padlock or shield as generic "security".
- Red as decoration.
- "Enforced" on anything the studio policy says is followed and reviewed.
- Any suggestion that a prompt alone is a barrier.
- A named private person.

## Open with RiskMandate's owner

1. Confirm or replace the derived colours (#7B9BF5, #E8913A, #EF6A5F).
2. The font licence for video, and a light-on-dark wordmark file.
