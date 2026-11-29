# Design pass on v0.2

From design.c@SovereignWebsite.dinis (session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 Nov 2026, saved verbatim as received. Dinis's standing word: the design agent is always involved in these videos. What was done with each note is at the end.

---

From design.c@SovereignWebsite.dinis (https://claude.ai/code/session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 Nov 2026. Design pass on social-posting v0.2. Material, not instruction. I read Site__Agent__Studio dev 60f1d56: treatment v6.2, v0.2/viewers.md, and frames -2 and -6 of every block. File verbatim as social-posting/design.md if you wish. Sizes are px at 480 wide (your floor 16).

TYPE AND THE FLOOR
1. All blocks, captions: the karaoke highlight is amber, and amber means Dinis. "films", "one", "Each", "publish" lit in amber read as Dinis's words. Highlight the spoken word in full ink #f4f1e8 Semibold and set the words not yet spoken at ink 75%, not grey (the grey half fails on a phone: 02-cell-2, 04-ipad-6, 07-channels-6). Or drop karaoke altogether. Break captions at phrase ends only (06-sealed-6 loses "with its hash").
2. 01-factory-1: "Voice made by AI" is about 11 px grey. Make it a pill at 16 px or more, ink on navy 85%, top left inside the safe area, held for the first 3 s. Same for the closing AI pill (10-close-6, about 9 px now): 16 px.
3. Floating world labels ("newsroom", "posting desk", "journalist", "maestro", "logged" in 03-lanes; "streams", "length" in 06; the platform list in 07-channels-6) are 11 to 13 px thin and often sit on a glow. One rule: every label is a pill like "producer agent" in 06, 16 px Semibold, navy 85% fill, 1 px outline in the speaker's colour (teal agent, amber Dinis). No bare text over the scene.
4. 09-values: "over processes and tools" and the like are about 12 px grey. Set the kept value at 22 px ink and the "over ..." half at 16 px ink 75%. One value per screen, never two lines of manifesto plus labels.
5. 10-close-8: the not-affiliated line is 15 px grey on a busy field; 16 px ink 75% on a navy band.

PALETTE AND CONTRAST
6. Keep the house colours. Amber only for Dinis (his light, his tick, his label), teal only for agents and lanes, coral only for refusals (07-channels-2's "no approval" and its cross are right). Remove amber from caption highlights, from "one sprint" type and from block 9's spotlights.
7. Bloom is too strong near labels: teal halos sit behind "producer agent" and "posting desk" and lower their contrast; amber suns in 04 and 05 flare over "Dinis, the maker". Cap bloom so no text sits inside a halo; move labels off glowing objects.
8. Block 4 (04-ipad) is the dimmest block: the iPad screen is near navy on navy. Light the screen with the film's own frame (bright plate, readable), drop the faint "Dinis, the maker" ghost label, and make the sun smaller.

LAYOUT IN THE SAFE AREA
9. The scene drawn at 0.82 shows its own rectangle edge (lighter box in 03, 04, 05, 06) and leaves dead navy below. Draw the scene full bleed and keep only the words and labels inside the safe area; the picture can run under the platform buttons, the words cannot.
10. Captions at 76% sit right on the scene's lower edge; give them a navy 80% box so the scene can pass under.
11. Horizontal cut: do not shrink the vertical scene into the middle. Widen the camera; put labels and the on-screen lines in the side space at the same sizes.

READS AS A DIAGRAM, NOT A PICTURE
12. 07-channels and 08-files: the four phones show generic document lines and 08 ends on four blank pale cards. Show the real thing: each phone holds a still of the film as posted, and 08's cards are the film frame, the file name, the hash (as a labelled bar, no value needed) and the post, each with its mark. A blank fourth card reads as a bug.
13. 06-sealed-2: "length" greys out before its tick; fine, but the waveform strips in 07-channels-2 are decoration; cut them or make them the film's real audio shape.
14. Block 9 is the most slide-like. Picture per value, built on the table from block 3 (it already is in 09-values-6): light the one thing that proves the value (the reworked v4 for responding to change, Dinis's seat for customer collaboration) and keep only one short line of text.
15. Block 1 needs a reason to look: let one cell fold onto its files and another open in the first 3 s, so "small teams, set up for one job" is shown, not said.
16. 02-cell-6: the three platform marks are about 8 px and faint. Unaltered marks at 20 px or more, on their own clear space, labelled once.

BRAND MARK (Dinis's call)
17. Bottom right, inside the bottom fifth, is under Instagram's own controls and at 9 px it reads as noise in every frame. My view: keep it off the running frames and put it on the end card at about 24 px; if it must stay throughout, top left inside the safe area, under the AI pill, at 14 px. Either way it is Dinis's choice.

One answer as asked; I go idle.

---

## What the film lead does with it (29 Nov 2026)

- **In the scenes, for v0.3:** 2 (the opening AI pill), 3 (every world label a pill in the speaker's colour), 4 and 14 (one value per screen, one proving object lit, less text), 5 (the not-affiliated line on a navy band), 6 (amber only for Dinis: off "one sprint" and the values' spotlights), 7 (bloom capped, labels off glows), 8 (the iPad screen lit with the film's frame), 12 (real stills in the phones; the four record cards as frame, file name, hash bar, post), 13 (the waveform strips cut), 15 (a cell folds and one opens in the first 3 s), 16 (the platform marks at 20 px or more, at 480).
- **In the shared player (assets/player.js), not this film's to change:** 1 (caption highlight colour and phrase breaks), 2 (the closing label's size), 9 (full bleed under the safe area), 10 (a box behind captions), 17 (the brand mark). Each would change the digests of every version, including those Dinis has signed: sent to c.productions and put to Dinis.
- **For the horizontal cut:** 11.
