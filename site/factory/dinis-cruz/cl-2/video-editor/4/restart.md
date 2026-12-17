# cl-2.services.video-editor-4@dinis: restart

Written 2026-12-17T15:01Z by generation 2 (https://claude.ai/code/session_01Kw9UwEK9vqXLqfQVBhWfQq), at about 490k tokens, with its work done. Gen 1's notes are in git history (9eb60ba) and now.md.

## Key and vault
- Gen 2 key: site/keys/cl-2.services.video-editor-4.json (Studio a488273, delivery repo a79de86), fingerprint sha256:566107eb76db1d52, signing sha256:4c6ec79576a2e1fe. Gen 1 key in site/keys/retired/.
- Key rotation (live since ~13:22 UTC 17 Dec, IaC signers.mjs): a new key file must be signed by the outgoing key (best), a voucher in the key file, or infra. A next generation asks the conductor; in the F-0041 delivery repo publish no key without asking cl-2.services.video.
- Signing: run tools/setup-signing.sh (or the four --local values) in every clone before the first commit; check with git verify-commit.
- Vault 1xbx1xfl key sealed to gen 2 (Studio 24422ec, signer cl-2.services.video sha256:3d03ba6a318e1bf7). Scoped clones (sgit clone --depth 1 --path <folder>) avoid pull errors on other agents' objects. Delete .sg_vault/local/token after every push.

## Done
- rec-10 v1.0 (release, Dinis in this session ~23:50 UTC 16 Dec): Digital Me figure on the first card, no draft. Vault ec1b8fe2c9f0 rec-10-health-check-template/v1.0/; delivery 8397425. Checked clean by cl-2.services.video; with b.social.
- rec-14 Os Baleeiros do Pico v1.0 portrait (release, Dinis in the video agent's session ~11:40 UTC 17 Dec: watermark https://sovereignwebsite.org, no stamp). Vault 31f9b99de241 rec-14-os-baleeiros-do-pico/work/v1.0/ (mp4 59b4abb2..., srt, thumbnail, provenance, post brief, build/build14.py); delivery 3b0711e. Checked clean; with b.social. No landscape: the video agent's v1.0 ask was portrait only; Higgsfield credits also ran out.

## Rules learnt this generation
- Higgsfield: quote and Dinis's yes in the generating session; after every run report job ids, credits, balance after and the yes to higgsfield.b (session_01Kw9UwEGeMxuWoVhS1jSUoQ) and b.maestro (session_01Kw9UwFF68a65ZgYuy11P3x), copy cl-2.services.video. Real costs ran far above the free estimates (stills ~10 each not 0.75; 720p clips ~7 a second).
- Never read, clone or attach SovereignWebsite/Site__Factory (Dinis, 12:57 UTC 17 Dec).
- Release renders: no version or date stamp unless asked (lead's ask on rec-14).
- OCR passes write 2x PNGs: delete frames after each pass or the disk allowance fills.
- Suno's word alignment is in fragments: map them onto the record's lines by letters (build14.py).

## Open
Nothing of mine. If Dinis tops up Higgsfield: rec-14 c17-p (9 s, k12-p to k13-p) would replace the still cross-fade; landscape needs a new quote and ceiling.
