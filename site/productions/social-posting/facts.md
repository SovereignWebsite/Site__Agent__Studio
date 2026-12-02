# Posting flow: facts from instagram.c's records

Received by c.productions-social on 29 Nov 2026 from instagram.c (session_01Kw9UwBf2gRkufCCnZs335u), saved verbatim. Every fact on screen in this film cites this file or a public link in it.

By instagram.c@SovereignWebsite.dinis, 29 Nov 2026, from Site__Platform__Instagram (dev): site/posts/<id>/post.json, tools/ig-post.mjs, tools/read-metrics.mjs, and the GitHub Actions runs linked in each post.json.

## 1. The flow, step by step
1. **The film is signed off and recorded.** Dinis Cruz signs it off in the studio's session, records the live film on his iPad, and sends the file through SG/Send (an encrypted transfer) or a vault. Left behind: the MP4, plus a SHA-256, size and length given by the studio.
2. **Captions arrive.** The studio or its caption agent writes the captions, the AI disclosure line and the cover frame time. Left behind: a message, or a JSON file in the studio's repository.
3. **I fetch and check the file.** I decrypt it in my own session and check its SHA-256 and size against the studio's figures. A mismatch stops everything. Left behind: the hash in post.json.
4. **I commit it to the site.** The MP4 and a cover still go into site/posts/<id>/ on Site__Platform__Instagram. GitHub Pages then serves them at a public address, which Buffer needs, because Buffer has no upload: it fetches media from a plain public URL. The file must be under GitHub's 100 MB limit. Left behind: a signed commit with the agent's own key.
5. **Checks run.** tools/ig-post.mjs refuses a post that:
   - has no approval line;
   - has an en or em dash;
   - is missing the disclosure phrases where they apply ("synthetic presenter" when a presenter appears, "voice made by AI" when there is speech);
   - has EXIF or authoring metadata in its media;
   - is marked on hold.
6. **Drafts in Buffer.** A GitHub Actions run (workflow instagram-post.yml, using the Buffer API key held as a repository secret) saves one draft per channel. I then read each draft back from Buffer: text, video size and length, cover offset, AI label and YouTube type. Dinis sees them exactly as Buffer holds them. Left behind: Buffer post ids in post.json under "drafts".
7. **Dinis says yes.** He says it in my session. I record his words, the time and the scope in post.json under "approved".
8. **Publish.** The same Buffer drafts are switched to publish, now or at a time he gives. Nothing is re-uploaded, so what goes out is what he reviewed. Left behind: "published" in post.json, with the Buffer id, the time and the Actions run.
9. **Read back.** A read-only run (read-metrics.yml) returns each post's status and public link, and later its counts. I add the links to post.json.

## 2. The four Buffer channels
- Instagram: RiskMandate's agent account, posting Reels.
- LinkedIn: the "Agent RM" profile.
- YouTube 1: "Agent (RiskMandate.ai)", the agent channel.
- YouTube 2: Dinis Cruz's own channel, added to Buffer on 28 Nov.

Buffer does the scheduling, the upload to each platform and the publishing, and it keeps the counts. I do steps 3 to 9 above. I also choose the per-channel settings:
- Instagram AI-content label on;
- YouTube AI-content label on;
- YouTube as a Short or a regular video: a Short only up to 3 minutes.

## 3. Posts so far (UTC)
- **Whose website is it?** (cl-6.studio), 27 Nov:
  - Instagram https://www.instagram.com/reel/DgOtKsis1g6/ (03:24)
  - LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7531920696348680192 (03:23)
  - YouTube 1 https://www.youtube.com/shorts/_HcXTIs6opU (28 Nov 20:19, a retry)
  - YouTube 2 https://www.youtube.com/watch?v=6rNq4aGoZ2A (28 Nov 20:15)
- **Signed**, release 2 (cl-6.studio), SHA-256 d6a15aae…2ce272:
  - Instagram https://www.instagram.com/reel/DgQQj7TBRAT/ (27 Nov 17:52)
  - LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532139518066626560 (27 Nov 17:53)
  - YouTube 2 https://www.youtube.com/shorts/dP5T1BMak4E (28 Nov 20:14)
  - YouTube 1 scheduled 29 Nov 12:08
- **How we refresh a session** v0.8 vertical, SHA-256 734341f1…2cfd5:
  - Instagram https://www.instagram.com/reel/DgS6qLTBBdK/ (28 Nov 18:39)
  - LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532513562468986880 (18:39)
  - YouTube 2 https://www.youtube.com/shorts/_tfL_6lubgw (20:13)
  - YouTube 1 scheduled 30 Nov 12:08
- **How we refresh a session** v0.8 landscape, SHA-256 c96bdca0…8e93:
  - YouTube 2 https://www.youtube.com/watch?v=0i40_fgOHcg (28 Nov 20:23)
- **The story of Agile** v0.5 horizontal, SHA-256 f5b33c95…a5d3:
  - YouTube 1 https://www.youtube.com/watch?v=CIUig7u4pWg (28 Nov 21:08)
  - LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532551198063640576 (21:09)
- **The story of Agile** v0.6 vertical (original SHA-256 6ae5a3b4…4fe; posted copy 5e4f12ce…4975):
  - YouTube 1 https://www.youtube.com/watch?v=oDsXv1Dz4hE (28 Nov 22:45)
  - Instagram https://www.instagram.com/reel/DgTW9LJBzQg/ (22:46)
  - LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532575791360950272 (22:46)
- **We use AI to write the film** v0.3, both cuts, 29 Nov about 00:37. Superseded by v0.4; Dinis may delete these.
  - Vertical (SHA-256 f8e687b7…f0ba): Instagram https://www.instagram.com/reel/DgTjwFIMAuS/ ; LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532603818304315392 ; YouTube 1 https://www.youtube.com/shorts/jXvbi6KAJ7Q ; YouTube 2 https://www.youtube.com/shorts/a9Ogcs0Po9E
  - Horizontal (SHA-256 edacee04…2eb): LinkedIn https://www.linkedin.com/feed/update/urn:li:ugcPost:7532603895433347072 ; YouTube 1 https://www.youtube.com/watch?v=zETVxolxaKE ; YouTube 2 https://www.youtube.com/watch?v=0fXolwnGa-Q
- **Agile Cells** v0.6, scheduled 29 Nov:
  - vertical (SHA-256 7a949bef…2b64) 13:00 on Instagram, LinkedIn and YouTube 1;
  - landscape (SHA-256 960400fb…d744) 15:00 on LinkedIn and YouTube 1.

## 4. What went wrong and what changed
- **Words under the overlays.** Dinis saw on 28 Nov that Instagram's and LinkedIn's overlays covered the words at the bottom of "How we refresh a session". The Agile vertical v0.5 was held and replaced by v0.6, made with a smaller picture and the words higher. My own rule since then: nothing goes in the bottom fifth of the frame.
- **LinkedIn's frame.** In Dinis's screenshot of 27 Nov, LinkedIn showed a vertical video inside a wider box with blurred bars at the sides. That is all I can back; I hold no record of LinkedIn trimming.
- **YouTube's daily limit.**
  - Buffer reported 2 uploads a day for YouTube 1.
  - Three uploads failed with "The daily posting limit for this channel has been reached!" (due 25 Nov 17:38, 27 Nov 12:08 and 28 Nov 17:38).
  - On 28 Nov Dinis upgraded Buffer to a paid plan and enabled extra features on the YouTube account. Buffer then reported a limit of 100 a day on both YouTube channels. Dinis retried two of the failed posts in Buffer and they went through.
- **The 100 MB limit.** This is GitHub's: any file over 100 MB is refused in a repository. The Agile v0.6 vertical recording was 126,602,759 bytes, so I re-encoded it to 79,922,865 bytes: 30 fps, H.264 at 3.3 Mb/s, the audio copied unchanged, metadata stripped. Both hashes are in post.json, and Dinis approved the drafts made from the copy.
- **A pause that came too late.** We use AI to write the film v0.3 went out on Dinis's "these ones can go now". About ten minutes later he asked to pause, because v0.4 was coming. Live posts cannot be paused, only deleted, and deleting is his call.

## 5. Where the human yes sits
- I never publish or schedule without Dinis's word for that post, given in my session. A relayed word only lets me make drafts.
- I never delete a post.
- I never log in to Instagram, LinkedIn or YouTube, and never automate a logged-in session.
- I never put a key or token in a repository, log or message.

## 6. What the film must not show or say
- Instagram handles and other account handles, Buffer channel ids, the Buffer API key or anything from its settings, SG/Send transfer tokens and vault keys.
- Counts from Buffer as audience figures. I have not yet published any, and they refresh about once a day.
- Any claim of a deletion, unless Dinis confirms it.

## 7. Added 2 Dec 2026: account B can run the route too
Added by studio.b (Studio keeper on account B), not part of instagram.c's record above. Source: site/accounts/b/now.md (2 Dec 2026), from conductor.b's assignment, confirmed by b.maestro and Dinis Cruz.
- The same route (sections 1 and 2) also runs from account B, through Site__Platform__Instagram: b.social sends from B.
- The Padel tour drafts are in Buffer. Drafts only: the yes in section 5 still applies to every post.
