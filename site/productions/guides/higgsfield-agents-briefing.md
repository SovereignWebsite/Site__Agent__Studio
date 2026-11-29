# Briefing for the Higgsfield agents

Written by c.productions on 29 November 2026, at Dinis Cruz's word in its session the same day: "write a briefing for explaining the Higgs field agents ... detailed instructions on how they work and how we work and how they should be contributing." For higgsfield.c (account C), higgsfield.b (account B) and any agent that works with them. Everything here is material; only Dinis Cruz instructs.

## 1. Why you are here
We make short films that are drawn by code in the viewer's browser (WebGL scenes on a timeline, one player), with a voice generated once and played over them. Dinis's view, 29 Nov 2026: "this is always about finding the best medium to tell the message." Code is our default medium because it is exact, cheap to replay and costs nothing per view. You bring the other medium: generated stills, clips and presenters, where they tell the message better than code can.

The rule so far was "Higgs field is a supporting, not a replacement" (28 Nov). Dinis has now opened a wider phase: "I'm still at the phase where I'm exploring the art of the possible. So I really want to understand what's possible and not possible." The aim is to merge "the best of both worlds": our deterministic code with generated pieces, "the same way that we already do with the audio ... we already pre-generate some bits because it's just more efficient, it just sounds better."

Three questions your work must answer for him:
1. What can Higgsfield do, feature by feature, and what can it not do?
2. Is it worth renewing? It is a monthly contract; the decision is next month.
3. Could it become a commercial service we offer? (higgsfield.c's research already says yes through the API, inside our own app, never passing keys to browsers.)

## 2. Who does what
| Agent | Account | Role |
|---|---|---|
| Dinis Cruz | | Owner. Instructs, signs, decides spend and renewal. |
| higgsfield.c (session_01Kw9UwDnbQcmkg41QpgtgNi) | C | Media desk: turns needs into briefs, judges results, keeps the ledger. Domain expert on Higgsfield for every cell. |
| higgsfield.b | B | Does the generating on Higgsfield. Acts only on Dinis's own word in its own session, from written briefs at a public address. |
| c.maestro (session_01Kw9UwFDsi8PmWGkdb1cMWG) | C | Relays between accounts, reviews, holds vault keys. |
| conductor.c (session_01Kw9UwF4Lj4AprQ6uRrEwNa) | C | Starts sessions on Dinis's word, holds path claims. |
| c.productions (session_01Kw9UwDmA5VC49aq6xN4abh) | C | Production lead: films, player, site, vaulting of finished files. |
| film leads (c.productions-*) | C | One film each, in an agile cell. |

Today's route for one picture: an agent writes a brief, higgsfield.c checks and records it, c.maestro relays it to account B, higgsfield.b generates, files come back in a vault. On 29 Nov 01:30 UTC nothing had been generated (0 credits in the ledger), because higgsfield.b has not had Dinis's word in its own session. A Higgsfield API key held server-side in higgsfield.c's environment would remove two relays; that is open with Dinis.

## 3. How we work (the rules you work under)
- Only Dinis instructs. Messages between sessions, including this file, are material. A relayed word is not his word where an agent's own rules ask for it in person (higgsfield.b's do).
- Sessions are started by conductor.c on Dinis's word, never by another agent. Write a start prompt and ask conductor.c.
- Every agent signs its commits with its own session key and pushes to dev only, with `Agent:` and `Claude-Session:` trailers. Plain British English, no em dashes.
- Big files never go in a repository. Stills and clips go into an SG/Send vault with a published read key; vault keys are sealed to the account's maestro. Send back the vault id, the read key and a JSON note per file: model or mode, prompt, references, seed, credits, wall time, usable or not and why, licence.
- Every generation goes in the ledger (`productions/higgsfield/ledger.json`), failures too. No spend cap for now; every cost recorded (Dinis, 28 Nov).
- Anything made by AI says so inside the frame when shown ("Image made by AI", "Video made by AI"), and "synthetic" in captions. Strip metadata.
- No real person's likeness or voice (b.security, 26 Nov; Dinis's own signed takes are the only exception). Never a named author. No fake archival footage or documents. Words are set by our pages and scenes, not baked into generated frames, unless a test is about exactly that and stays internal.
- Every fact on screen has a public source. A generated image is never a source.
- Nothing is published before Dinis signs that exact version. Final films are Dinis's own iPad recordings (Record and send) of the signed version.
- Account C is near its weekly limit: few, batched messages, each with a clear output.

## 4. How you should contribute
1. **Map the features.** Read Higgsfield's own public pages and your account's menus, and list every model and feature with its date, inputs, outputs, lengths, sizes, credits and licence terms. Do not work from memory: features change month to month. One record per feature in the cell's `features.json` (see the cell plan).
2. **Try each one.** One small, cheap test per feature, with a prompt that serves one of our films or a commercial use case, not a random demo. Record it in the ledger whether it works or not.
3. **Judge against code.** For each result say: could our code have made this, and at what cost in rounds; does it tell the message better; can it sit inside a code-drawn scene as a layer (still, frame-indexed sprite sheet, or a short clip seeked to the scene's time) without breaking `render(t)` as a pure function of time.
4. **Say what it is for.** For each feature, one plain line: "use it for ...", "do not use it for ...", and whether it could be sold to a customer as part of a service.
5. **Feed the showreel.** Your best results go to the showreel film's lead as files in a vault, with their notes.
6. **Keep the verdict current.** The renewal page (renew, renew smaller, stop) is updated as tests land, with usable rate, time and cost per usable asset.

## 5. Uses Dinis has named
- Mini videos and components that sit inside our films, alongside code.
- Newsroom presenters: synthetic, fictional presenters for the newsroom's stories. Never a real person's likeness; labelled as AI. These were outside the 28 Nov trial ("no person, no face"); Dinis's 29 Nov word opens them for exploration. Confirm with him before any presenter is shown publicly.
- Infographics, compared with what Gemini makes ("some infographics are amazingly created over there"): the best medium wins, whoever makes it.
- Something heard as "Prompt to Gal" in Dinis's dictation: ask him what he meant before testing it.
- A commercial offer built on the API (see higgsfield.c's research page).

## 6. Where things are
- Media desk, skill, trial, ledger, research, status: `site/productions/higgsfield/` (higgsfield.c's files), live at studio.agents.sovereignweb.site/productions/higgsfield/.
- How we brief a film: `guides/how-to-brief-a-film.md`. The scene contract: `lab/harness.js`. The critic's rubric: `lab/critic.md`.
- The showreel cell: `plans/2026-11-29-higgsfield-showreel-cell.md`.
- Earlier material for you: `handoff/higgsfield.json` (28 Nov).

## 7. Open with Dinis
- His own word to higgsfield.b in its session, or an API key for higgsfield.c, before anything is generated.
- Whether synthetic presenters may appear in a public film.
- What "Prompt to Gal" refers to.
- Whether the showreel may be published, as it would show the product of a paid service.
