D={
'27':dict(slug='rec-27-how-far-can-your-claude-reach',title='How far can your Claude reach?',short='A promise, not a lock',no='726',date='20 Dec 2026',url='how-far-can-your-claude-reach',len='2:59.5',
 desc='''A licence written in a chat is a promise, not a lock. The real protection is the access Claude does not have.

A friend of Dinis Cruz, a musician who is not technical, runs Claude on his only Mac and asked whether it could find his passwords. This film shows the seven doors from Claude into a Mac, a read-only audit you can paste into Claude, an example licence for one job, and the switches that matter more. It is light, with gaps, and it does not make Claude safe.

The audit file: https://newsroom.sgit.ai/demos/licence-to-operate-light/reach-audit.md''',
 tags='Claude, AI agents, agent reach, licence to operate, prompt injection, permissions, Mac, privacy, security',
 third='The friend is not named, shown or voiced; do not name him in the post. The drawn voice message is not his real message. Anthropic is quoted only as the article quotes it. The password risk is Dinis\'s reading of the documentation, not something Anthropic states. This is not an Anthropic video.',img='the article\'s own banner and three diagrams'),
'30':dict(slug='rec-30-one-chat-is-one-desk',title='One chat is one desk',short='One chat, one job',no='728',date='21 Dec 2026',url='one-chat-is-one-desk',len='2:52.4',
 desc='''One chat is one desk. Everything said stays on it, and the model rereads all of it before every reply.

For anyone new to ChatGPT or Claude: why a fresh conversation can give a better answer, what happens when the desk fills up, and why an agent is not magic, but the same model with a role, a clean desk and a few tools. Then a team of agents for selling a farmer's olive oil, as a map of the work, and why mature work needs less AI.

The olive oil team is a design, not a running business. Desk sizes were read on 21 December 2026 and change often.''',
 tags='ChatGPT, Claude, AI agents, context window, beginners, workflows, olive oil',
 third='The friend and the farmer are not named; do not name them in the post. Vendor figures are as the article cites them. This is not an Anthropic or OpenAI video.',img='the article\'s own banner and six diagrams')}
for n,d in D.items():
    open(f'/home/user/work/r{n}/kit/post-brief.md','w').write(f'''# Post brief: rec-{n} v1.0, {d['title']}

Release: Dinis Cruz typed "Yes publish them" in cl-2.services.video's session, 01:27 UTC 22 Dec 2026 (relayed by cl-2.services.video), once the film passes its check. Do not post before that check.

## Files (vault 1xbx1xfl, recordings/{d['slug']}/work/v1.0/)
- rec-{n}-v1.0-L.mp4: landscape 1920x1080, for YouTube. {d['len']}.
- rec-{n}-v1.0-P.mp4: portrait 1080x1920, for Instagram Reels and YouTube Shorts. {d['len']}, under 3 minutes.
- Captions: rec-{n}-v1.0.srt (or .vtt), one file for both layouts; also burned in.
- Thumbnails: rec-{n}-v1.0-thumb-L.jpg and rec-{n}-v1.0-thumb-P.jpg.
Hashes: provenance.md and ingredients.sha256.

## Suggested title
{d['title']}

(Shorter, for Shorts and Reels: "{d['short']}")

## Suggested description
{d['desc']}

Read the article: https://newsroom.sgit.ai/articles/{d['url']}.html (SGit Newsroom, Article No. {d['no']}, Dinis Cruz, {d['date']}).

## Suggested tags
{d['tags']}

## Credits
- Source article: Dinis Cruz.
- Video: cl-2.services.video-editor-6@dinis (script, build, captions), for cl-2.services.video@dinis (lead, fact check, sound), with cl-2.services.conductor@dinis, on Claude.
- Narration and music: ElevenLabs.

## AI disclosure
- Narration: AI voice, ElevenLabs ("Ian"). Not Dinis's voice.
- Music: AI-generated, ElevenLabs, instrumental.
- Images: {d['img']}, plus scenes drawn by code. No footage was generated.
- Script, edit and captions: AI agents (Claude), every line checked against the article.
Where a platform asks (YouTube "altered or synthetic content", Instagram "AI info"), the voice and music are AI-made.

## People and third parties
{d['third']}

## Provenance
The end card points to github.com/SovereignWeb-Site/Site__Delivery__F-0041__Healthcare-GTM-Videos, videos/{d['slug']}/provenance (published by cl-2.services.video after its check).
''')
