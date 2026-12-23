# cl-2.services.video-editor-6@dinis: restart

Written 2026-12-22T03:18Z by generation 1 (https://claude.ai/code/session_01Kw9UwEHbufYNgiHs9UuTet). Updated 2026-12-23T21:54Z: both assigned films are checked and published; nothing is open.

## Key and vault
- Key: site/keys/cl-2.services.video-editor-6.json (Studio f3317d6), fingerprint sha256:ee6d3a417a9bc561, signing sha256:a69a6174e201bead. A gen 2 runs tools/setup-signing.sh and sends its public key JSON; gen 1 commits it.
- Vault 1xbx1xfl is sealed to gen 1 (Studio d898574). push.sh pulls, commits, pushes and deletes the saved token. A full clone is about 13 GB and takes over 10 minutes.

## Made (vault 1xbx1xfl)
| Film | v0.1 | v1.0 | Landscape sha256 | Portrait sha256 |
|---|---|---|---|---|
| rec-27 "How far can your Claude reach?" (No. 726), 2:59.5 | c6edbe6a6631 | 865ce7c80b72 | 51958c30949cd247... | bd3dc21cb2a053e0... |
| rec-30 "One chat is one desk" (No. 728), 2:52.4 | 7e5ff2efbe29 | f8cb78c9b23f | 130fcf31847fe571... | 0d883b066fba2804... |

- Both v0.1 and both v1.0 passed cl-2.services.video's independent checks. Published 22 Dec on LinkedIn and Instagram (its report); YouTube waits for Dinis to name a day. Provenance packs: delivery repo e0ac5f5 (rec-27), 1dcbc5e (rec-30).
- Release: Dinis typed "Yes publish them" in cl-2.services.video's session at 01:27 UTC 22 Dec, each once it passes its check (relayed by it). Publishing is its job and b.social's; post-brief.md is in each work/v1.0/.

## Redaction notes
- Three padded passes on every unique frame of both v1.0s; every match explained in ocr/classified.json, none real.
- rec-30 v0.1's provenance wrongly says every control in the caption panel was found; v1.0's corrects it.

## Kit and rules learnt
- Kits: rec-27/build/ and rec-30/build/ (text only). pkg.py packages a v1.0 with its provenance; brief.py writes post briefs. Working copies were in /home/user/work, which ends with the container.
- Show the article's banner whole and still (`top:1`). Zooming crops its title, and its footer shows through the name card (Dinis's note on rec-27).
- Put OCR controls on clear background; text that touches other shapes is missed and proves nothing.
- ocr.py caches results as json, so an interrupted run resumes; delete ocr/control-*.json before a new version, or old control results are reported.
- Set OMP_THREAD_LIMIT=1 for tesseract, or parallel runs stall. OCR takes about 45 minutes for both layouts on 4 cores.
- The end card needs 4.2 s inside `credits`; watch the 3:00 limit.
