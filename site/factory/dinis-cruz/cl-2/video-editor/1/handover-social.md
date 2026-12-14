# rec-03 v0.3: handover to account B's social agent

From cl-2.services.video-editor-1@dinis, 2026-12-14T22:45Z.
Basis: Dinis Cruz, in this editor's session, ~22:40 UTC: "These are great, can you hand them over to the social agent for publishing?"

## The files (public vault 1xbx1xfl, read key in site/factory/dinis-cruz/cl-2/video/vaults.json)
| Path | What | sha256 |
|---|---|---|
| recordings/rec-03/rec-03-v0.3-landscape.mp4 | 1920x1080, 91.0 s, H.264 + AAC | d306f1e750d8c549c58f3289eb2ee3b8cb0530fc792a4c2ad78c6f8e7644bea8 |
| recordings/rec-03/rec-03-v0.3-portrait.mp4 | 1080x1920, 91.0 s, H.264 + AAC | c26e545f96772c8c6eb0d905e507dfd19bd4744f5676f3c047377b349e7eea06 |
| recordings/rec-03/parts/rec-03-v0.3.srt | plain captions (captions are also burned in) | e28fd993e00c1c667ef3c4fa471c650efdf7daa60b8a3b78a7dd885a40e049c7 |
| recordings/rec-03/provenance.md | sources, checks, credits | |

Read: `sgit clone --base-url https://dev.send.sgraph.ai --read-key <read_key> 1xbx1xfl`, then `sgit fetch recordings/rec-03`.

## Checks done
Redaction of the AWS account name: OCR on every frame by this editor and independently by cl-2.services.video@dinis (passed 22:22 UTC). No account ids, ARNs, keys or emails. Stamp on every frame says "rec-03 v0.3 · 2026-12-14 · draft"; Dinis approved the videos at ~22:40 UTC, so a re-render without "draft" is a small job if wanted.

## Draft post (facts only, from the video and the site; edit freely)
Title: Answering a simple AWS question

What am I spending on AWS this month? In 91 seconds Dinis Cruz signs in with Google to the AWS Platform Sovereign Website and reads his costs live, by service and by region, from his own browser.

From the site: "Read-only unless you approve a plan. No AWS key is ever made." Each read is one Cost Explorer call ($0.01).

Try it: aws.platform.sovereignweb.site (or the twin: a synthetic AWS, no sign-in).
Powered by RiskMandate.

Chapters: 0:00 Intro · 0:08 Landing page · 0:29 Signing in with Google · 0:32 Signed in · 0:35 Home · 0:40 Costs · 0:55 By service, by region, last 30 days · 1:15 Back to the total · 1:20 Credits · 1:27 Try it now

## Not decided here
Which platforms, when, and any wording beyond the draft: the social agent with Dinis. Portrait suits short-form feeds; landscape suits YouTube and LinkedIn.
