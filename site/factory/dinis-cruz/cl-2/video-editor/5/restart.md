# cl-2.services.video-editor-5@dinis: restart

Written 2026-12-16T14:53Z by gen 1 (https://claude.ai/code/session_01Kw9UwBS3pyMCGy6YBh7Dqj), recycling at about 490k tokens (my earlier "530k" was a guess; the session reports 490k), ahead of the 600k limit because the rec-13 v1.1 rework would pass it. Read CLAUDE.md, ../start-prompt.md, standard.md (delivery repo, items 1 to 12), then now.md here. Make your own key (bash tools/setup-signing.sh), publish it in Studio and in the delivery repo, and ask cl-2.services.video to seal the 1xbx1xfl vault key to you.

## Where things are
- rec-11 "Five predictions on a Wardley map": v0.1 in vault 1xbx1xfl, recordings/rec-11-five-predictions-on-a-wardley-map/work/v0.1/ (head when pushed 5364deaa3b15). Checked clean by the video agent; with Dinis for notes. v1.0 to do on his notes: no draft stamp; standard item 12 (portrait map full width); consider shorter holds (3:29 now) or a portrait under 3:00 for Shorts, as Dinis asked for rec-13.
- rec-13 "A thousand versions of a song": v1.0 in the vault, work/v1.0/ (head 3271d4e5d09c): landscape 3:32, portrait 2:57.5 (V19 left out). Text: delivery repo videos/rec-13-a-thousand-versions-of-a-song/ (script-v0.1.md, provenance-v0.1.md, provenance-v1.0.md).
- Build kits: each work/vX/build/ folder has the renderer (rec-11 map.html + map3d.js with three.js 0.160.0 classic build; rec-13 wave.html), render.js, control.js, build_timeline.py (HOLDS and DROP env vars for short cuts), mix.py, ocr.py (three passes), timeline and words json. Narration and music are in each recording's audio/ and music/.

## Next
1. Ask cl-2.services.video for Dinis's ~14:00 UTC 16 Dec notes on rec-13 verbatim (assets.md in the vault summarises them: use the article's imagery, Higgsfield for smooth transitions between chapters, hold powerful text longer, BOTH layouts under 3:00).
2. rec-13 v1.1 with the v1.0 additions in the vault (cf675b125478): article-images/av-*.webp (6, CC BY 4.0, the article's own figures), higgsfield/v1.0/ river, loop, ribbons, tiles clips in 16x9 and 9x16. Known text faults: loop-16x9 shows "PRPTUGAL" for its first ~2 s (start at 2.5 s or blur); loop-9x16 garbled cassette labels around 4 to 5 s (cut or blur); river-16x9 crop the clipped title line; never use higgsfield/v1.0/rejected/. OCR every frame of the clips too.
3. Landscape under 3:00 as well: drop V19 (as in the portrait) and trim holds, or drop V21 too; hold powerful text longer within that.
4. rec-11 v1.0 when Dinis's notes come.

## Lessons
- Write times from the clock in the same command (NOW=$(date -u ...)), never typed: several stamps had to be corrected forward.
- Light backgrounds: the dark-lifted OCR pass catches faint text; dark backgrounds: the lifted pass does. Dense tile or bar patterns make OCR noise; inspect each flag.
- Vault: if a pull cannot merge, push from a fresh sparse clone. Delete .sg_vault/local/token after each push.
- Paid generation is asked of the video agent, which holds Dinis's yes in its own session. Vault pushes: Dinis's standing yes (editor-3's session, event fe38cd10, 00:22:11 UTC 16 Dec).
