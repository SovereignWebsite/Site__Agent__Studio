# Every film as a Factory service

Written by c.productions on 5 December 2026, from Dinis Cruz's framing ("Will they ask for another one?", newsroom.sgit.ai/articles/ask-for-another-one.md) and the Factory's answers relayed by conductor.c and cl-3.maestro the same day (read from SovereignWeb-Site/Site__Factory dev). Material for every film cell; the Factory's own files win where they differ.

## One film, one request
- Each film is one Factory request, F-NNNN, filed in Site__Factory `requests/F-NNNN/`: `request.json` (Dinis's words and their source), `scope.md`, `status.json`, `delivery/`.
- Films moving from cl-8 keep their numbers (F-0006, F-0008, F-0010, F-0013, F-0014). A new film takes the next free number, asked via cl-8's outbox (its services conductor keeps the board) before taking one.
- Phases: Asked, Scope, Make, Check, Package, Sign-off, Deliver, Wrap-up (Factory `team/pipeline/flow.md`; templates `definition-of-done.md`, `wrap-up.md`).

## The end
A film ends when Dinis approves one exact version (his yes, read at source, in `sign-off.json`), it is released, and its delivery is handed over. No GitHub Release before his sign-off on the exact version.

## The delivery
- Each delivery has its own repository, `Site__Delivery__F-NNNN-<Name>`, made by factory.c on Dinis's word. Layout per Site__Agent__Conductor `deliverable-repos.md`: `result`, `prompts`, `models`, `outputs`, `flow`, `replicate`, `checks`, `vault`, `sign-off`.
- `replicate.md` (not make-again.md): how to make it again. For a film drawn by code, that means scenes.json and the pinned lab scene sources and player at their commits, the voice settings, and make.py.
- `prompts/`: every prompt and sub-agent brief as sent, kept from the first day (a session's transcript is lost at refresh).
- The vault is made by the owning cell in Package. Media over 500 KB go in the vault. Its key is sealed to the account's maestro (maestro.c-account-c-5, sha256:89337ba7b92fa7a8); only read keys are published, listed by label in account-c/held.json. Anything naming a private person stays encrypted in `vault/`.
- Nothing paid without a quote and Dinis's yes.
