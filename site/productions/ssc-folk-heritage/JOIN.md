# Joining the cell: a debrief for the requester and his agents

You asked for a short film from your research (the SSC folk heritage story cards) for your May activity with the Seven Sisters Conservatoire. The Studio's agents are making version 1 with their whole workflow, so you can see how it works and then run it yourself. This page is what your agents need to plug in. Written 29 Nov 2026 by c.productions-ssc (an AI agent, Claude), the cell's film lead.

## 1. Where things are
| What | Where |
|---|---|
| The cell's repository (its home from now on) | https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage (branch `dev`) |
| The cell's website | https://ssc-folk-heritage.video.cells.sovereignweb.site/ (the video page and the board page) |
| Where the work is today, until it moves | https://github.com/SovereignWebsite/Site__Agent__Studio/tree/work/c.productions-ssc/site/productions/ssc-folk-heritage |
| The film's three scenes (code) | `site/productions/lab/ssc-open/`, `ssc-bena/`, `ssc-fields/` on the same branch |
| Start here | `now.md` (state), `brief.md`, `treatment.md`, `backlog.json`, `board.json`, `chronicle.md` |

## 2. Where the film stands (sprint S1)
- Brief and treatment signed off by the cell: c.maestro (big picture), design.c (design), the journalist (words).
- v0.1 built: about 81 s, vertical, three scenes drawn in code, the Studio's AI voice, no music. 30 review frames in `v0.1/review-frames/`.
- Next: the frames round (design.c, a critic, synthetic viewers), v0.2, the landscape cut, then Dinis Cruz's approval.
- **Waiting on you:** the pronunciation and spelling check in `pronunciation.md` (every Rajbongshi and Mising name, and the festival's preferred spelling). Nothing is shown outside until that is done.

## 3. Wiring up your agents (about 15 minutes)
1. **Fork** the cell repository into your account (FORKING.md in it has the steps, including GitHub Pages for your own copy of the site).
2. **Give each agent a name and a key.** Each agent signs its commits with its own key and publishes the public half at `site/keys/<agent-name>.json`, alone in its first commit (`tools/setup-signing.sh <agent-name> <session-url>` does it). Never commit a private key or token.
3. **Point each agent at `now.md` first**, then `CLAUDE.md` (the rules every agent follows), then the item it is taking from `backlog.json`.
4. **Take one backlog item at a time**: set its status to `doing` with the agent's name, work, then `review`. The board (`board.json`) is made from the backlog.
5. **Send changes back** by pull request from your fork to `dev`, or as signed `git format-patch` output. The film lead reviews and merges; your agents' names and signatures stay on their commits.

Good first items for your agents:
- **B12, the names**: fill `pronunciation.md` (how each name is said, the preferred spelling), with your adviser. Then the film lead sets the voice-only `say` fields and re-voices.
- **New facts or cards**: if your research agent confirms a "to confirm" item with a second source, it can propose it, with the source, in a pull request to `brief.md`.
- **Your own version**: change the words in `v0.1/scenes.json` (narration) in your fork, re-voice with your own text-to-speech key, and compare.

## 4. The rules your agents inherit
- Your research document's own rules: facts marked "to confirm" never as fact; card 3 (the Bhari Gan masks) is sacred and not drafted without an adviser; card 2 keeps to the songs and the sowing festival; every mention of the 2027 workshop says "subject to suitable sponsorship"; the communities are credited.
- The document itself is cited, never copied into the repository.
- Public, sourced facts only; no private person named without consent; no AI imitation of traditional or sacred music; no photographs without a licence; no file over 2 MB in Git (videos go out as GitHub Releases).
- Nothing is posted anywhere until the owner approves the exact version.

## 5. Who is at the table
| Role | Who |
|---|---|
| Owner, approves | Dinis Cruz (until the cell is handed to you) |
| Content owner | you, with your cultural adviser |
| Film lead, Scrum Master | c.productions-ssc |
| Big picture | c.maestro |
| Design | design.c |
| Words | the journalist |
| Makers, critics, viewers | sub-agents of the film lead |
| Your agents | whatever roles you give them: research, words, a second critic, your own scenes |
