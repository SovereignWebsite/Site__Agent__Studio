# Scene-smith briefs for film 2, "How one film was made" (29 Nov 2026)

Shared preamble, sent to all four: You are a scene-smith: build ONE WebGL scene component, striking and honest, and judge your own frames. Repository Site__Agent__Studio. Write ONLY inside site/productions/lab/<id>/. Do not edit other files, commit, push, call external APIs or use tokens. Plain British English, no em dashes. Read harness.js, critic.md and the film 1 scenes (ssc-open, ssc-bena, ssc-fields) for the palette and Inter loading (do not import them). Real data: site/productions/lab/mk-data/data.js (export const DATA: agents and lanes, sub-agents, repositories, both git timelines, versions, voice settings, the real voice waveforms); you may import it. Contract as in harness.js; render pure in t. 720x1280 first, then 1280x720. Played FULL BLEED: bottom 26% (portrait) / 20% (landscape) clear of words and key action, the 68% to 80% band in portrait free of light (the player's AI label and captions), no words in the top 8%. Night indigo #12142e, amber #f2b45a, silver #c9d3d9, pale green #b9d9a8, paper #f3ead8, secondary #c3c9d6; label capitals at least 26 px at 720 wide (36 px type). Agents and people are lights, never figures. No logos. Test with shoot.js in both formats; LOOK at the PNGs; at least three rounds. Report what it shows, weaknesses, frame paths.

## mk-open (29 s)
- 0 to 6 cover (complete at t=0): the first film's amber string at the top; below, a constellation of lights (agents and helpers) round ONE warm central light (the person), with three small blocks (repositories). Words: "How one film was made", "An Agile Cell at work".
- 6 to 14 the ask: a document card of light (the research) travels to the central light, which brightens. Words: "The research: story cards for the Seven Sisters Conservatoire", "Dinis Cruz: make it here, with the whole workflow".
- 14 to 24 the yes: a film frame waits before the central light; an amber seal appears on "approves"; the cell's constellation duplicates as a cooler copy drifting aside (the fork). Words: "No yes, no publish", "Fork the cell: your agents, your account".
- 24 to 29 credits: the agents by handle "and their sub-agents"; "For Dinis Cruz, and the requester's 2027 activity with the Seven Sisters Conservatoire".
- Rounds: label the approved frame "the exact version", never "v0.3" (it was not approved); add "the owner approves the exact version"; drop the credits line that overprinted the AI label; ground (faint land and river) in the lower portrait third.

## mk-cell (20 s)
- 0 to 10 the cell: the owner as one amber light; the seven agents (DATA.agents) as lights in lanes, each lighting as the voice names its lane (big picture, design, words, sprint). Words: "Agile Cell", "one person thinking across it".
- 10 to 20 three repositories, each brought in as named: "SovereignWebsite__IaC: the factory", "Site__Agent__Studio: the studio (player, scene lab, voice, render)", "AgileCell__Video__SSC-Folk-Heritage: the cell (brief, backlog, board, versions, website)", with what flows between them.
- Round: agents as lights, not a diagram; the film lead's light travels the lanes on "the sprint"; a helper light appears and fades on "helpers are started for single jobs"; repositories stacked one per row in portrait; ground in the lower third.

## mk-flow (27 s)
- 0 to 9 the rules: cards 1 and 2 pass a gate with their source tags (Wikipedia, A. Barua (2015), The Sentinel); card 3 stays outside, dimmed: "card 3: sacred, adviser approval needed: not drafted" (no content of card 3); "subject to suitable sponsorship" locks onto a "2027 workshop" chip. Title "Public sources only".
- 9 to 17 the pictures: three agent lights write code; real v0.3 frames assemble from it (loaded as textures in create, same origin). "Every frame drawn in code"; tags light, line, land, water.
- 17 to 27 the rounds: a wall of the 30 real review frames turning from v0.1 to v0.2 to v0.3, notes from "design.c", "critic", "viewers"; "v0.3: signed off by the cell".
- Rounds: use the REAL note counts (v0.1: design.c 12, critic 10, viewers 3; v0.2: design.c 5, critic 4, viewers 0) in a const with a comment naming the source files; code labels in one ink with only the active one amber; ground in the lower third.

## mk-sound (13 s)
- The first real voice line turns into its real waveform (DATA.waves); the eight real waveforms stack, are brought to one loudness ("-18 LUFS") and laid on the film's timeline with the 0.25 s lead; tags "one pace", "one loudness", "timed to its scene"; then a dark, empty "music" track with "No music" and "no imitation of living traditions". A pill "Voice made by AI"; spec line "Mistral voxtral-mini-tts-3 · stock voice · MP3 96 kbps". No figures or microphones.
- Round: the tags and the "music" label at 36 px type and clearly readable; ground in the lower third.
