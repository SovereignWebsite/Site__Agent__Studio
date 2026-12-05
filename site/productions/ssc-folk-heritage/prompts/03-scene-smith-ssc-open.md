# Scene-smith brief: ssc-open (film 1, 29 Nov 2026)

You are a scene-smith: build ONE WebGL scene component, make it genuinely striking, and judge your own frames honestly. Work in /home/user/Site__Agent__Studio. Write ONLY inside site/productions/lab/ssc-open/. Do not edit any other file, commit, push or start servers (one serves site/ on 8770; start `python3 -m http.server 8770 -d site` only if it is down), no external APIs or tokens. Plain British English, no em dashes.

Read first: site/productions/lab/harness.js, site/productions/lab/critic.md, site/productions/lab/index.html, and finished scenes, especially site/productions/lab/social-cover/scene.js (a cover that is also a thumbnail) and site/productions/guides/cover-review-2026-11-29.md (the designer's thumbnail rules).

Contract: as in harness.js; render pure in t; THREE passed in; 720x1280 first, then 1280x720; if reduced, one complete still (the cover).

THE FILM: "One string, many fields", a 75 s explainer about two folk traditions of Assam: the bena (a bowed instrument with ONE string) that leads the Ramayana in Kushan Gaan, the night folk drama of the Koch-Rajbongshi people; and Oi Nitom, the love songs the Mising people sing across the fields along the Brahmaputra. It ends on the Seven Sisters Conservatoire's 2027 workshop. Motifs to reuse: one amber string; a silver river with green field rows; threads of light.

Scene id: ssc-open. Total seconds: 30. Four segments:
- 0 to 6, "cover". Voice: "One string that carries an epic. Love songs sung across the fields. Two folk traditions from Assam, in one minute." FULLY LIT AND COMPLETE AT t = 0 (the thumbnail). Upper part: one amber string across the frame, trembling; lower part: a silver river bend with rows of green fields and a thread of light crossing them. Words, exactly: "One string, many fields" (headline, about 72 px at 720 wide, in the centre square) and "Two folk traditions of Assam".
- 6 to 16, "the 2027 workshop". Voice: "The Seven Sisters Conservatoire is planning its second International Music Workshop, in Guwahati, from the thirty-first of May to the fifth of June 2027, subject to suitable sponsorship." Seven points of light in a loose arc (NOT a map, no borders) drift together towards one bright point labelled "Guwahati". Words, exactly: "Seven Sisters International Music Workshop", "Guwahati · 31 May to 5 June 2027", "Subject to suitable sponsorship" (at least 34 px, from about 8 s to 16 s, never small print).
- 16 to 24, "get involved". Voice: "It welcomes ideas, sponsors, artists and volunteers. To get involved, visit seven sisters conservatoire dot org." The points become a line leading to the address. Words, exactly: "sevensistersconservatoire.org/get-involved" (large; break after ".org" in vertical), and smaller: "Sponsors · Venues · Artists · Broadcasters · Educators · Volunteers".
- 24 to 30, "credits" (no voice): "Kushan Gaan: Koch-Rajbongshi community, Goalpara and Dhubri (lower Assam)"; "Oi Nitom: Mising community, Dhemaji, Lakhimpur, Majuli (Assam)"; "Sources: Wikipedia · A. Barua (2015) · The Sentinel (2024) · sevensistersconservatoire.org"; "Drawn in code · Voice made by AI · Not an official conservatoire film". At least 28 px.

Must NOT appear: any human figure; any logo (not the conservatoire's, not any brand); any map outline or border; any religious symbol; any musical notation; any other words. No "exotic" or "ancient" decoration.

Palette (provisional): night indigo #0e1030 to #1a1f4a, lamp amber #ffc857, river silver #cfd8e3, field green #8fcf7a, soft rose #f2a07b, warm ink #f6efe0. Labels at least 30 px at 720 wide unless stated. Bottom 26% clear in vertical (except the credits), bottom 20% in landscape.

Sources for meta: sevensistersconservatoire.org/get-involved/ (the second workshop, Guwahati, 31 May to 5 June 2027; subject to suitable sponsorship; ways to help).

Test: `node site/productions/_build/shoot.js ssc-open <out>/ssc-open 0,3,5.8,7,10,14,17,20,23.5,25,28 portrait` and without portrait; check the t=0 frame as a thumbnail including a centre-square crop; at least three rounds.

Report: what it shows by time, rounds, weaknesses, rubric scores, the scenes.json entry, final frame paths.
