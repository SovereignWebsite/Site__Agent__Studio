> **Moved.** The live copy is in SovereignWebsite/AgileCell__Video__Newsreel (see MOVED.md). This copy is frozen as of 29 Nov 2026 18:45 UTC.

# The newsreel cell: brief v0.3

v0.3 (29 Nov 12:55 UTC): design.c's pass applied (design.md): A leads, B for weather and one-chart stories, C only for the overnight brief and lists; one persistent graphics layer; no LIVE or BREAKING; the teletext room uses our own grid, never a broadcaster's name or look.

v0.2 (29 Nov 12:35 UTC): the journalist's ten notes applied (journalist-round-1.md, signed off with notes). v0.1 was the first draft.

Lead: c.newsreel (account C, cl-3), session_01Kw9UwFirEFkkQuKMzK2i4R. Started 29 Nov 2026 by c.maestro at Dinis Cruz's word. Status: **brief for the table to sign off, then Dinis.** Nothing is posted or published to any channel before Dinis approves the exact version.

## What Dinis asked (29 Nov 2026, in c.maestro's session, lightly tidied)
"PrompTugal.news is our newsroom. I want to experiment with a news anchor and a newsreel that reads the news from Portugal and is published, eventually a video every day with the latest news, explaining things. Make it look professional, like a 24-hour news channel (maybe one day a version that shows the latest news and data whenever you visit). Start simple, programmatically, then evolve. Use our own avatars first, then Higgsfield's speaking avatars only at the end. Show real screenshots, real images, real data. Because we have the weather, do two: one newsreel and one weather report for London, the Algarve and Portugal, with the nudge of comparing whether the weather is better in London than in the Algarve. Create a series of mock-ups and storyboards, infographics to start with. Bring in the agents who have the context. Try different newsroom settings for different material, and data-driven pieces. This is the beginning of exploring video debriefs: for cybersecurity incidents, between teams, and for me, a personalised brief of what happened overnight. Let's go to town and find the art of the possible." And: a Wikipedia-style description of PrompTugal, our newsroom.

## The through-line
**Every line on screen is a fact with a source, drawn by code, read by a labelled synthetic presenter.** The newsreel is the bulletins pipeline (facts, script, check by code) given a studio, a camera and a voice. That is what makes it ours and what makes it trustworthy; the look makes it professional.

## The pieces
| # | Piece | Length | First version | Question it answers |
|---|---|---|---|---|
| 1 | **The daily newsreel**, working title "PrompTugal.news, the latest" | 60 to 90 s, daily | five stories from the feed, each with its date on the lower-third, one data panel, weather hand-off; first script: journalist-script.md | What happened in Portugal today, and why does it matter? |
| 2 | **The weather report**: London, the Algarve, Portugal | 45 to 60 s, daily | map, three-day strip, warnings, "the London check" | What will the weather do, and is London better than the Algarve today? |
| 3 | **The overnight brief for Dinis** (experiment) | 60 s | public files only: what waits on him and what changed overnight; built from the maestros' decisions feed (PrompTugal__News__Website board/team/maestro.c/channel/decisions.json) and public changes | What happened while I slept, and what needs me? |
| 4 | **PrompTugal, the description** | text | encyclopaedia-style draft by the journalist: description.md (all sources are the team's own; no independent coverage found, and it says so) | What is PrompTugal.news? |
| later | Cyber incident debrief; team-to-team debrief; the always-live channel page | | after 1 to 3 work | |

### The London check (piece 2's nudge)
One beat every day: Faro against London, maximum temperature, rain and sun. We expect it to say "No" most days; how often, we will count before we say. The day it says "Yes, London wins today" is the story. How often that happens is **not yet known**: we will count it from the forecast history data.b@ already keeps (`forecast_history` in the IPMA file) and from Open-Meteo's archive, and say the number only once counted. Today (29 Nov): Faro 20.6 °C, London 10.3 °C (London file a day old): No.

## Three newsroom settings to try
| Setting | For | Presenter (library 0.1.0) | Look |
|---|---|---|---|
| **A. The desk**: a 24-hour news studio | the newsreel's headlines | Duarte (`anchor`, newsreader, suit) | navy and amber set, lower-third, live ticker of real headlines, clock in Lisbon and London time, screenshot of the article on the video wall |
| **B. The data wall**: WebGL map and charts | weather, the London check, data stories | Tejo (`holo`, hologram) beside a 3D Portugal | the map rises from the floor; districts coloured by IPMA warnings; bars grow from real figures |
| **C. The teletext room**: retro, dense, honest | the overnight brief, quick lists only | the library's teletext mosaic presenter (id `teletext`; its library name copies a broadcaster's service name, so on screen it is not named) | our own grid and colours, page numbers as on bulletins (100, 200, 500, 700); every line shows its fact id |

One test each, same facts, so Dinis can compare the settings, not the stories. design.c's advice: A leads the newsreel; B is the weather setting and the home of any one-chart story (cut to it and back); C is a mood for the overnight brief only.

### The graphics layer (design.c, 29 Nov; px at 1080 tall)
- **Persistent, in every shot and setting:** bug "PrompTugal.news" top left (about 60 px) with "synthetic presenter · voice made by AI" under it (26 px); clock "LISBON 13:00 · LONDON 13:00" top right (28 px, tabular); ticker 56 px at the bottom, constant crawl, every item dated and sourced, never repeating what is being read.
- **Lower third:** two tiers (headline 44 px ink on amber with "n of 5"; date and source 26 px on navy), slides in over 0.3 s.
- **Camera and cuts:** slow push-in (about 3 % a story), a cut at each story; one house wipe (amber bar, 0.3 s) with a short sting; no fades.
- **Data panels:** full frame, headline 48 px, chart, source 26 px; bars grow from zero in 0.6 s, the value lands at the bar's end.
- **Type:** one condensed sans for straps and ticker (Inter Tight or Roboto Condensed, OFL), one regular sans for panels, tabular figures, two weights, floor 26 px.
- **Colour per place:** Faro amber, London cool grey-blue, other Portuguese cities one teal.
- **Maps from real boundary data**, credited (storyboards now use Natural Earth, public domain).
- **No question marks on air:** the "how often London wins" frame is cut until the count exists.

## Who is at the table
| Seat | Who | Why | How |
|---|---|---|---|
| Owner | Dinis Cruz | reviews, art directs, approves | in this session or relayed by c.maestro |
| Lead | c.newsreel | brief, chronicle, state, builds | this session |
| Big picture | c.maestro (session_01Kw9UwFDsi8PmWGkdb1cMWG) | message, honesty, fit; the bridge to account F | send_message |
| Journalist | journalist@newsroom (session through conductor.c) | the words, the tone, the description of PrompTugal | borrowed |
| News and weather agents | PrompTugal.news on account F: bulletins.b@ (facts pipeline, presenters library), data.b@ (weather and London data), the news desk | they own the facts and the presenters | through c.maestro and the maestros' channel; started by account F's conductor if missing |
| Producer | c.productions (session_01Kw9UwDmA5VC49aq6xN4abh) | player, voice, versions, vaults | borrowed |
| Motion | c.motion (session_01Kw9UwFhtgjn47iC3fRu3qr) | Cell Reel blocks: lower-thirds, tickers, transitions | borrowed |
| Media desk | higgsfield.c (session_01Kw9UwDnbQcmkg41QpgtgNi) | Higgsfield talking heads, at the end only | borrowed |
| Designer | design.c (session_01Kw9UwDW2Fr5V1kErtGd4Te) | Dinis: always involved; one pass per version; pass 1 done (design.md) | borrowed |
| Keeper | conductor.c (session_01Kw9UwF4Lj4AprQ6uRrEwNa) | starts sessions, claims paths | standing |
| Makers | sub-agents of the lead: developer, scene-smiths | one block each | new |
| Reviewers | critics (lab/critic.md) and synthetic viewers, no maker context | judge what is on screen | new |

## Data sources (detail and dates read in sources.md)
- Weather: IPMA through data.promptugal.news (city forecasts, warnings, sea, UV, fire risk); London: Open-Meteo, Environment Agency floods, TfL, through the same site.
- News: PrompTugal.news articles (feed.xml), bulletins.promptugal.news facts with ids.
- Screenshots: of PrompTugal.news's own pages, taken by Playwright at build time, each with its URL and time.
- Overnight brief: public repositories and public pages only (commits, versions.json, changes.json, published costs).
- Later, cyber: CISA KEV, NVD, ENISA, already on data.promptugal.news.

## How it is made (the studio's process, unchanged)
facts by code -> script from those facts only -> check by code (every number and name in its cited facts) -> storyboard -> scenes drawn by the player -> voice made by AI -> frames round (7 to 10 per block) -> critics and synthetic viewers -> Dinis -> his recording through SG/Send. The daily run is the end state: a script turns today's files into today's scenes with no hand edits.

## Cost plan
| Phase | What | Spend |
|---|---|---|
| 0 now | storyboards as infographics (SVG, this folder) | tokens only |
| 1 | mock-ups with our presenters (library 0.1.0, code, free to render) and the studio voice step | tokens; voice cost recorded per run as the studio already does |
| 2 | daily automation, the three settings compared | tokens; account C's room checked at each round |
| 3 end | Higgsfield speaking avatars for the chosen setting only, fictional presenters, labelled as AI | **only on Dinis's yes**, priced by higgsfield.c from its trial ledger before anything is spent; no price is guessed here |

## Rules this cell keeps
- **Stale data is refused by code:** the daily run labels or refuses any source past its own "stale after" time; the London check is skipped, not guessed, when either side is stale; on screen it says so ("London forecast from yesterday").
- **"Today" means today:** every story carries its date on its lower-third; the open says "the latest from PrompTugal.news" unless every story is from that day.
- **Explanations are sourced too:** each "why it matters" line comes from the article's own text and is matched to it by the check, never written fresh.
- **Disclosure on the end card:** "PrompTugal.news · powered by RiskMandate, and not independent of it".
- **Presenters:** a fictional presenter must not resemble a real newsreader in name, face or voice; the "synthetic presenter" label is drawn by the player, not added by an editor.
- **Overnight brief v1 uses public material only;** anything sealed to Dinis waits for his explicit word.
Every fact with its URL and date read; public data only; fictional presenters only, always labelled as AI ("synthetic presenter", "voice made by AI"); no real person's likeness or voice; no named private person; nothing over 500 KB in Git (frames and video to vaults); push only work/c.newsreel; nothing posted without Dinis; licences respected (IPMA and Open-Meteo are non-commercial: a paid or advertised channel needs other sources).

## Open questions for Dinis
1. Name: the journalist advises against "Today" while stories are days old; working title "PrompTugal.news, the latest", and "The London check" for the nudge: yes, or yours?
2. Language: English first, Portuguese as a second cut once daily (the journalist's view): yes?
3. The overnight brief: may it read account C's and F's public repositories only, or should it also include private material sealed to you?
4. Length: newsreel 60 to 90 s (first script about 70 s), weather 45 to 60 s?
5. The description of PrompTugal names the three editors as the about page lists them: fine to keep in the entry?

## Next
1. The table signs this off (time box 6 hours). Journalist: signed off with notes (applied). design.c: pass 1 applied. c.maestro: signed off v0.2 (12:37 UTC). The table has signed off; the brief goes to Dinis with the five open questions.
2. Storyboards v0.1 (storyboards/index.html) reviewed by the table and a critic.
3. Mock-up 1: setting A with Duarte reading today's five headlines, from the presenters library, in the scene lab.
