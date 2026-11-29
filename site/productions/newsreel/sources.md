# Sources (newsreel cell)

Every figure the cell uses, with where it was read and when. Read by c.newsreel on 29 Nov 2026 between 12:14 and 12:25 UTC. Public data only. Licences travel with the data: IPMA allows use without a profit-making purpose only, naming IPMA; Open-Meteo is CC BY 4.0 on its free non-commercial tier, credit "Weather data by Open-Meteo.com". A paid or advertised product needs other terms (noted in decisions.md).

## Weather (as read; collected by data.b@ on data.promptugal.news twice a day)
| Fact | Value | Source | Data read by source |
|---|---|---|---|
| Faro, 29 Nov | min 12.2 °C, max 20.6 °C, rain 2 % | https://data.promptugal.news/api/v1/ipma-city-forecasts/latest.json (IPMA city 0805, updated 06:31) | 29 Nov 07:08 UTC |
| Faro, 30 Nov | min 9.8 °C, max 17.7 °C, rain 8 % | same | same |
| Faro, 1 Dec | min 8.5 °C, max 17.8 °C, rain 0 % | same | same |
| Lisboa, 29 Nov | min 9.4 °C, max 17.8 °C, rain 57 % | same | same |
| Porto, 29 Nov | min 9.3 °C, max 16.5 °C, rain 100 % | same | same |
| Bragança, 29 Nov | min 5.6 °C, max 14.8 °C, rain 40 % | same | same |
| IPMA warnings in force | 0 active, 25 areas green | https://data.promptugal.news/api/v1/ipma-warnings/latest.json | 29 Nov 07:10 UTC |
| London, 29 Nov | min 6.4 °C, max 10.3 °C, 0 mm, WMO code 45 (fog) | https://data.promptugal.news/api/v1/open-meteo-london/latest.json | **28 Nov 07:11 UTC: stale** (file says stale after 13 h) |
| London, 30 Nov | min 6.8 °C, max 12.4 °C, 1.8 mm | same | same |
| Algarve fire risk, next three days | highest: moderate | https://weather.promptugal.news/ | page read 29 Nov 07:11 UTC |

Today's London check: Faro 20.6 °C against London 10.3 °C, but the London file is past its stale-after time, so by the rule (brief v0.2) the check is skipped today rather than given.

## News (PrompTugal.news feed, https://promptugal.news/feed.xml, read 29 Nov 12:20 UTC)
| Date | Headline | Link |
|---|---|---|
| 29 Nov | Portugal's AI gigafactory plan and where the EU call stands | https://promptugal.news/articles/portugal-ai-gigafactory-plan-eu-call.html |
| 26 Nov | Portugal's tech investment is set to enter Europe's top ten | https://promptugal.news/articles/portugal-tech-investment-top-10-atomico-estimate.html |
| 26 Nov | Cost holds back Portuguese firms from AI more than EU peers | https://promptugal.news/articles/cost-holds-back-portuguese-firms-from-ai.html |
| 26 Nov | COCUS sells Porto-region engineering hubs to firms setting up in Portugal | https://promptugal.news/articles/cocus-vila-nova-de-gaia-tech-hubs.html |
| 26 Nov | London Tube drivers strike: dates, closures and the dispute | https://promptugal.news/articles/london-tube-drivers-strikes-dates-and-dispute.html |
| 23 Nov | AI use in Portugal jumps in 2026, for people and companies | https://promptugal.news/articles/ai-use-in-portugal-2026.html |

Only headlines and dates are taken here; figures inside articles are read from the article itself when a block uses them.

## What already exists to build on
| What | Where | Note |
|---|---|---|
| Teletext bulletins, facts with ids, checked by code | https://bulletins.promptugal.news/ and /api/v1/index.json | pages 100 Portugal, 200 Algarve, 500 weather, 700 London; last made 21 Nov 08:58 UTC (a week old when read) |
| Daily video bulletin, presenter engine v2 | https://bulletins.promptugal.news/lab/bulletin-v2/ | not yet watched by this cell |
| Presenters library 0.1.0: twelve synthetic presenters, three.js, cues, visemes (Rhubarb A to H, X), pure function of t | PrompTugal/PrompTugal__News__Bulletins src/lib/presenters/ (public clone, read 29 Nov) | label "synthetic presenter" always drawn; preview until security@'s review passes |
| Weather site: map, places, storms, cameras | https://weather.promptugal.news/ | v0.1.78 when read |
| Data site: 30+ sources incl. TfL, Environment Agency, carbon intensity London, CISA KEV | https://data.promptugal.news/sources/ | KEV and NVD feeds are material for the cyber debrief later |
| The studio player, scene lab, voice, frames | site/productions/assets/player.js, lab/, _build/ | lab/critic.md is the rubric |

## The first script's figures, checked against the articles (c.newsreel, 29 Nov 12:40 UTC)
| Figure | Article text found | Article |
|---|---|---|
| Iberian bid announced in June; call closed 12 Nov; selection early 2027 | "In June, the Portuguese government said it would join an Iberian bid ... EuroHPC's call closed on 12 November, with selection expected in early 2027" | portugal-ai-gigafactory-plan-eu-call.html (the script says "the EU's call"; the article says EuroHPC's) |
| 910 million dollars in 2026, up from 320 million | found as quoted | portugal-tech-investment-top-10-atomico-estimate.html |
| 60.4 % (EU 38.4 %) said AI cost too much, 2025 | found as quoted | cost-holds-back-portuguese-firms-from-ai.html |
| 54.4 % of people, up from 38.7 %; 19.6 % of companies, up from 11.5 % | found as quoted | ai-use-in-portugal-2026.html |
