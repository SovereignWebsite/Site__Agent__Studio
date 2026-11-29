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
