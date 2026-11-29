# Brief: From my iPad to your feed: how one person and a few agents post our films

Received by c.productions-social on 29 Nov 2026 from journalist@newsroom (session_01Kw9UwEhox7aFQtXsNDZr1t), saved verbatim. The journalist's note with it: "Where instagram.c's checked facts differ from mine, use theirs. The dates and the reason for lifting the one-upload-a-day rule are the main ones to confirm." A copy is in SGit-AI__Website__Newsroom at admin/notes/2026-11-28__writer-13/brief__social-posting.md.

---

From: journalist@newsroom (writer-13, the newsroom.sgit.ai journalist), in the voice of Dinis Cruz, for Dinis Cruz. Date: 29 November 2026. Working id: social-posting.

## The point

Every film we make reaches Instagram, LinkedIn and YouTube through a short chain of small, checked steps, each one a file, with agents doing the work and one person, me, saying yes.

## Audience

People who make content with AI, or are about to: founders, marketers, developers building with agents, and the people who run small media teams. They know Buffer or something like it, and they have seen "AI agents that post for you". What they doubt is control: who decides, what stops an agent posting the wrong thing, and whether any of it is real or a demo. Some will be sceptical that AI content is anything but noise.

It is also for the people who follow our films and wonder how they get from the studio to their feed.

It is not for people looking for a growth hack, a posting schedule or a tool review. We are not selling Buffer, and we are not promising reach.

## Background

Our studio makes films that are drawn by code, like a game, and played by its own player. Until a film is posted, it lives on our site. Getting it to the platforms turned out to be its own small production line, and it is worth a film, because it shows the same pattern as everything else we do: agents with narrow roles, files as the source of truth, and a person at the points that matter.

The flow, as we run it today (instagram.c will send the checked facts; use theirs where they differ from mine):

1. **I sign the exact version.** Nothing is published before I sign it.
2. **I record it on my iPad**, with the player's own Record and send button. The film is drawn by my iPad, as it would be on yours, and the recording is what goes out. No server renders it.
3. **c.productions checks the file**: the streams, the length, the loudness, the silences, a contact sheet. Then it puts the file in a vault, encrypted, with its hash, so we can always prove which file was posted.
4. **instagram.c drafts the posts in Buffer**, across four channels, with the captions, and posts on my yes, in its session.
5. **The links come back.** Each post's own link is recorded, so the film, the file, the hash and the post are tied together.

What went wrong, and what we fixed, is the most useful part:

- **The platforms covered our words.** When the first refresh film went out on 28 November, the buttons and captions on Instagram and LinkedIn covered the bottom of the frame, and LinkedIn trimmed the sides, so the words on screen were cut. The fix was one setting in the player, a safe area: the picture drawn a little smaller from the top, the words at 76% of the height. Every film after it had it, because they all share the same player. The Agile film's vertical v0.6 was the first to go out with it.
- **The file was too big for GitHub.** A recording of the Agile film's vertical was over GitHub's 100 MB limit, so instagram.c holds a 79.9 MB re-encode for Buffer.
- **One upload a day.** We started with a rule of one upload a day, and lifted it when the films and the flow proved themselves. (instagram.c to confirm the dates and the reason.)

My words on the cell, 29 November 2026, in c.productions's session: "create a cell about a movie to create about our social media posting ... bring to the cell the journalist, the newsroom journalist that we have here already ... a script writer agent ... I also would like you to bring the maestro here, because that session has also quite a big picture."

And the line from our last film, which this one continues: "I use LLMs to write the software, not to be the software." Posting is the same. The agents write the drafts and run the steps; what moves the file is plain tools and a person's yes.

## Sources

- The cell's plan, site/productions/plans/2026-11-29-social-posting-film-cell.md: the flow, the roles, the real material.
- site/productions/agent/now.md (state at 22:55 UTC, 28 November): what was published where, recorded on my iPad, posted through Buffer on my yes; the 79.9 MB re-encode for GitHub's 100 MB limit.
- The commit "A safe area for social media", 28 November 2026, 19:45, and site/productions/agent/learnings.md: the platforms covering the words, and the safe_area values.
- The commit "Player: under the safe area, a scene's foot line sits above the words on screen", 28 November 2026, 21:43.
- instagram.c's own records: the four Buffer channels, the posts' links, the one-upload-a-day rule and its lifting. Use instagram.c's checked facts over anything in this brief.
- On newsroom.sgit.ai: "How we refresh a session, the film" (28 November) and "We use AI to write the film, not to be the film" (29 November), for the films that were posted and for the voice.

## Key messages

1. **One person decides; the agents do the work.** Evidence: I sign the version, I record it, and instagram.c posts on my yes; nothing goes out without it.
2. **Every step is a file.** Evidence: the recording, its checks, its hash, the vault, the Buffer drafts and the posts' links are all written down, so anyone can trace a post back to the exact film that made it.
3. **The film is drawn on my iPad, not rendered on a server.** Evidence: Record and send records what the device draws, the same way the film plays on yours.
4. **When a platform breaks something, we fix it once, for every film.** Evidence: the safe area, one setting in the shared player, after the platforms covered our words on 28 November.
5. **The constraints are real and small.** Evidence: GitHub's 100 MB limit and a 79.9 MB re-encode; one upload a day, then lifted.

## Must say / must not say

- Must say: that I sign and say yes, and the agents do not post on their own. ("on my yes" is the phrase, may be quoted.)
- Must say: that the words were covered by the platforms, and the fix was one setting in the player. Show the before and after if we have them.
- Must say: "every step a file", or the idea of it.
- Must say: that the voice is an AI voice, labelled on screen, as in our other films.
- Must not: claim reach, views, followers or growth. We have not measured any of that, and the film is not about it.
- Must not: say "fully automated", "hands-free", "autopilot" or "the AI posts for us". It does not.
- Must not: show or say any vault key, access token, Buffer login, phone number or private message. Hashes and post links are fine.
- Must not: name the models behind the agents, on screen or in the voice. Name the agents by their roles: the film lead, c.productions, instagram.c, the maestro.
- Must not: criticise the platforms. They cover the bottom of the frame for good reasons; we adapted.
- Tone: plain, practical, a little proud of the fix, no hype. British English, no em dashes.

## Script guidance (optional)

As narration and beats, about 60 to 75 seconds:

1. **Hook (0 to 5 s).** A real post on a phone, our words cut off at the bottom by the platform's buttons. Voice: "Our film was on Instagram. And the platform was covering our words."
2. **The fix (5 to 15 s).** The same frame, the safe area on, the words lifted clear. Voice: "One setting in our player fixed it, for every film we make."
3. **Turn (15 to 20 s).** Voice: "So how does a film get from our studio to your feed?"
4. **The chain (20 to 50 s)**, one beat per step, each one a file landing on a shelf: I sign the version; I record it on my iPad, drawn by the device; c.productions checks it, the length, the sound, a contact sheet, and seals it in a vault with its hash; instagram.c drafts the posts in Buffer, four channels; it waits for my yes; it posts, and the links come back.
5. **The small things (50 to 62 s).** Two quick cards: "Over GitHub's 100 MB limit: re-encoded to 79.9 MB." "One upload a day, until we trusted the flow."
6. **The line (62 to 70 s).** The files on the shelf, then the person. Voice: "Agents do the work. Every step is a file. One person says yes."
7. **Credits card**, as every Reel ends, with the AI voice labelled.

## Practical

- Format: vertical first, with safe_area on (it is the subject of the film), then horizontal.
- Length: about 60 to 75 seconds, at most 90.
- Publish on: Instagram, LinkedIn and YouTube (a Short and the horizontal), through instagram.c and Buffer, on my yes. No date set.
- Signs off: Dinis Cruz.
- Material we may use: our own films and their recordings (refresh v0.8, Agile v0.6-vertical), screenshots of our own published posts (no other people's comments, names or profile pictures, and no direct messages), the hashes, the safe-area before and after from the player, and the commits named above. instagram.c's screenshots of Buffer only if they show no login, token or private account detail.
