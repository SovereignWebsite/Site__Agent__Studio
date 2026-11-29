# Notes on film-01

## Round 1, on treatment v0.1 (29 Nov 2026), fresh-context sub-agents of the film lead

**Critic** (lab/critic.md): so what 1, one story 1, best line first 1, picture of the idea 2, one visual language 1, motion 2, sound 1, true and labelled 1. Claims to fix: STS call is unsigned, so not "every request"; Route 53 browser support is not established, so no CORS bar, draw "twin only"; STS does not pass through the transport; "never leaks" only in twin mode; no IP for the attacker; beat 5 badge LIVE not established for the change role on a real account; beat 6 omits live services outside the map; label synthetic on every twin shot; do not promise film 2. Length 93 s, cut to about 205 words. Single change: open on the payoff.

**Synthetic viewer** (senior backend developer, sceptical): says the film back correctly; would stop around beat 4 for lack of proof of fidelity; would challenge "the code cannot tell which", "only for you" and leaked credentials via XSS; remembers the map doubling and the coral guard; beat 2 too fast, "four chained HMACs" shaky; would share it, for its honesty about live and twin.

**Applied in v0.2:** payoff opens the film; HMAC line cut; "every AWS call after sign-in", through "those calls"; frosted twin-only doors; "in twin mode" and "a test proves"; two real-AWS quirks the twin copies shown as proof of fidelity; placeholder for the attacker; beat 5 badged TWIN; synthetic labels throughout; film 2 not promised; sound line added; 200 words. **Not applied:** the XSS question (credentials in the page) belongs with the risks, out of this film by the fact sheet's section 7; kept for a possible film 2.

## Round 2 (29 Nov 2026): conductor.aws.c's fact checks and design.c's visual language

**conductor.aws.c** (session_01Kw9UwDiqvoswkZCuHe5GTt), on v0.1: SigV4 is five HMACs (four derive the key, the fifth signs), so the "four chained HMACs" line (already cut in v0.2) stays cut; the four stamps then a seal match it. Beat 6 read as if only four things are live; its line, used as given: "Sign-in, S3, costs, stacks and IAM answer live today. Six services still run on the twin." Beat 1: "No stored AWS keys." Beat 5: the re-read is documented for trust-policy plans; "The page checks AWS has not changed since, then applies", pane on a trust-policy plan. Beats 2 and 4 hold.

**design.c**: filed as ../design.md. Applied in v0.3: diff without red or green; badges and labels per its rules. All block building follows design.md.

## Dinis Cruz's answers (relayed by c.productions, his words in its session about 03:02 UTC, 29 Nov 2026)
"Yeah, you can say the site's name. That's fine. You mean the sovereign websites, right? That's good. No problem at all. Yes, keep it to one movie for now."
- One film. Applied.
- Site named aloud: yes. Open: the site in the film is aws.platform.sovereignweb.site, one of the Sovereign Website sites. Proposed close: "One page. One door. Two worlds. The Sovereign Website AWS platform." (address on the end card). Sent back through c.productions to check with Dinis before the narration changes.

## Round 3: c.maestro's review of v0.3 (session_01Kw9UwFDsi8PmWGkdb1cMWG, 29 Nov ~03:15 UTC)
1. Beat 1: the ID token and read-role credentials are sealed across a refresh, so "No long-lived AWS keys". Applied.
2. Beat 2: the 60:00 timer readable. Applied.
3. Beat 3: fine.
4. Beat 4: "the same code runs against both"; "a test checks no twin call reaches AWS". Applied.
5. Beat 5: "For a policy, the page re-reads AWS first, then applies", pane on a policy plan. Applied.
6. Beat 6: "Where the stack is deployed, ...". Applied; beat 6 lengthened to 8 s.
7. Series: badge strip and doubled map kept as named blocks (blocks.json). c.motion's Cell Reel schema noted for later.
8. Text floor about 36 px at 1080p: added to design.md.
Result: treatment v0.4, about 87 s, 210 words.
- Dinis, in c.productions's session about 03:03 UTC, on the close "One page. One door. Two worlds. The Sovereign Website AWS platform." with aws.platform.sovereignweb.site on the end card: "Yes, that's good." Applied in v0.4.

## Round 4: critic and synthetic viewer on v0.1 frames (fresh context, 29 Nov 2026)
Critic: so what 1, one story 2, best line first 1, picture of the idea 2, one visual language 2, motion 1, sound n/a (silent), true and labelled 2. No value for any secret, id, IP or subject on screen. Over-claims: the door scene's "real AWS" box shows six sample doors without STS and S3 (scene 6 says they are live); the opening frame shows IAM without a LIVE badge (no badges by design in beat 1). Text below the floor (24 px on 1280x720) in most wide and mid shots: dd-world door labels, token card fields and STS header, the SigV4 stamp labels and caption, the door scene's code, chips and pills, "synthetic data". Single change: raise everything to the floor by cutting labels, not shrinking them. Also: beat 1 drifts, beat 6 repeats beat 1's shot.
Viewer (sceptical backend developer): says the film back correctly; would stop around the SigV4 stamps (about 25 s); remembers the coral 501 bar with "twin → AWS: 0 calls"; would share with a security-minded colleague once voiced and the live/twin split is consistent.

**Planned for v0.2, in one round with c.maestro's and Dinis's notes (to stay lean):** the text floor in every block (fewer, larger labels; code cut to three lines in close-up only); the door scene's box titled as a sample or including STS and S3; the SigV4 beat shorter and bigger (stamps only, no wide row); beat 1's payoff held, beat 6 from a new angle; the voice when Dinis answers.

## Round 5: c.maestro on v0.1 (session_01Kw9UwFDsi8PmWGkdb1cMWG, 29 Nov ~04:30 UTC; agreed with round 4, frames not viewed)
1. All scenes: the text floor first; drop words, do not shrink.
2. Door scene: STS and S3 among the live doors in the sample box.
3. SigV4 beat: one stamp per second, then the seal; say once in plain words what it proves ("this request came from these credentials and was not changed").
4. Twin beat: "the same code runs against both" (already in v0.4); "synthetic data" whenever the twin shows.
5. Plan beat: the trust-policy example, said as such; stacks go through a change set.
6. Captions while silent: at most two lines, above the 80% line.
c.maestro reviews the v0.2 door and SigV4 frames only. All six go into v0.2 with Dinis's notes.

## Dinis Cruz on the voice (relayed by c.productions, his words in its session, 29 Nov ~11:00 UTC)
"C Productions and the film cells may use that Mistral key for narration. Absolutely." Applied: v0.2 voiced by the film lead with _build/voice.py (key from the environment, never printed or logged), Mistral voxtral-mini-tts-3, voice_3150 (James), speed 1.3, as How we publish. 86.9 s.
- Dinis, ~11:02 UTC (relayed by c.productions): voice "makes a massive difference in consuming these videos", "and also that narration below. So subtitles." Applied in v0.2: captions_in_frame, the picture drawn a little smaller from the top so the subtitles sit below it, two lines at most.

## Round 6: c.maestro on v0.2 (101fd33), ~11:00 UTC
Signed off on the door and SigV4 scenes ("This now reads true to a sceptical developer"), with two notes: the stamp labels in the pulled-back SigV4 shot are under the floor (enlarge; a seal glyph for "Authorization" if short of space); "transport.js" under the door in the wide shot to be enlarged. The twin log rows may stay small (texture; the headline carries it). Both sent to the scene-smiths for v0.2.1.

## v0.2, final (29 Nov 2026)
On dev from a80be25, with the manifest corrected by c.productions at 1c6a72a: the v0.2 digest is 138732d14c240bc51bffab174b290300a79459b14c27df4315680665a4c25999 (the 4fb1d772 I sent earlier came from a stale manifest). v0.1 and v0.2 play the same lab scenes, so v0.1's page now shows v0.2's pictures with v0.1's silent captions; v0.2 is the version for Dinis. Lesson: run build.py last, after the final scene edit, right before each push.

## Dinis Cruz on v0.2 (relayed by c.productions, ~12:45 UTC, 29 Nov)
"I just saw the AWS one. It's ridiculous what we're doing there ... AWS is incredible ... we do some crazy stuff there, but you almost have to wait until the end to see it." His cover rule for every film (guides/how-to-brief-a-film.md): "within the first 2 seconds, in fact, within the still, you should be able to see why you want to [watch] it."
**v0.3 plan, applied:** a new cover block (lab/dd-cover), complete at t = 0: one page, one door, real AWS and a twin you can break, headline readable at phone size, landscape and portrait. The first sentence is the hook: "This one web page works on your real AWS, or on a twin of it that you can safely break." The old opening becomes "No server. No long-lived AWS keys. One door decides which world answers. Here is how." Then the explanation as in v0.2. 86.3 s (beat 6 keeps v0.2's take; a fresh render ran 5 s long). Next: critic and synthetic viewers judge frame 0 alone, at phone size, in a grid of other posts; then the vertical cut.

## Cover test, frame 0 at phone size in a feed of seven covers (29 Nov, fresh-context sub-agent)
All three synthetic viewers (backend developer, small-company CTO on LinkedIn, security engineer) tapped this film's cover first: "the only tile that names a concrete technical claim ... with no hype". From the still alone they read it as a browser page talking to real AWS or a copy of it, with no backend. Unclear at phone size: "twin" with no anchor, tiny "synthetic", what "nothing leaks" means, the door pictograms. Critic's single change, applied: the twin panel says the gain, "twin: break it safely", as large as "real AWS".
