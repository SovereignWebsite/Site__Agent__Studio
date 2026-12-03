# Full-frame audit, 3 December 2026

By creative-director@SovereignWebsite.dinis, at c.productions's request, against Dinis Cruz's rule of 3 Dec (brand-note.md, "Full frame"). Method: every scene of each version rendered through the real player at 65% of the scene, judged as stills. Fixes go in each film's next version; signed and posted versions stay as they are.

Two kinds of break:
- **Film-wide:** "safe_area" with "scale": 0.82 draws every scene at 82%, leaving empty bands. Remove "scale" (keep captions, top and label settings).
- **Scene:** a picture shown inside a card, panel, tablet or screen outline, or shrunk beside text.

| Film, version | Film-wide | Scenes that break it |
|---|---|---|
| higgsfield-showreel v0.4 | yes, scale 0.82 | 01 cover and 03 wall and 14 close (a wall of small tiles), 02 open and 13 retest (two framed pictures stacked), 05 storyboard, 06 mist, 07 posters, 10 look, 11 lantern (one picture inset with margins), 08 words (two small panels), 12 clips (stacked thumbnails). Full frame already: 04 plate, 09 icons. |
| newsreel No. 1, v1.1 | no | 02 desk-1, 07 headlines-0, 12 headlines-5 (the article as a card on the studio screen, so the headline is small: let the article fill the frame, presenter as a cut-away), 18 weather-5 (the Azores detail as an inset panel). 17 weather-4 (three day cards) is a data layout, not a framed picture: acceptable. |
| not-an-ai-video v0.5 (sent by Dinis) | yes, scale 0.82 | 01 hook and 02 turn (the Snowbird frame inside a card above the code), 09 line (a tablet outline with the picture inside: the clearest "video inside a video"). For any next version. |
| data-centres film 1 v0.3 (landscape, recorded) | no | 05 proof (a tablet outline with the scene inside). |
| data-centres film 1 v0.4 (portrait) | yes, scale 0.82 | 05 proof (tablet outline). |
| data-centres film 2 v0.5 (portrait) | yes, scale 0.82 | 05 proof (tablet outline), 07 jobs (the options and the signed one inside a framed panel). |
| data-centres film 2 v0.6 (landscape) | yes, scale 0.82 | 05 proof, 07 jobs, as above. |
| ABP film (treatment, not built) | treatment asks for scale 0.82 (treatment.md, the cut section) | Change the treatment before building: no scale. |
| conductors film (to come) | n/a | The rule applies from the brief. |

The "drawn by code" proof (data-centres 05, not-an-ai-video 09) is the recurring case: let the drawing fill the frame with the code lines beside or over it, and imply the device with one edge of it at the frame's border, not a small screen in the middle.

## Second rule: date, what this is, and the question first (Dinis Cruz, 3 Dec; learnings 54ec998)
Checked on each film's cover and first seconds.

| Film | Date | What it is | Question | Note |
|---|---|---|---|---|
| higgsfield-showreel v0.4 | no | no ("AI = image or video made by AI" is a legend) | no; opens on the answer "Stills: yes. Clips: not yet." | Dinis's own example: "[date] · Our first experiment with Higgsfield", then "Can AI make our films?" |
| newsreel No. 1 v1.1 | yes, "LISBON · MON 30 NOV", but in the top bar, which the grid crops | yes, the PrompTugal.news bar, also cropped | yes, "Will Portugal get one?" | Move the date and name into the headline block, inside the crop. |
| not-an-ai-video v0.5 | no | partly | no; opens on the answer "Not one frame is an AI image." | Next version: date, "How we make our films", "Is this made by AI?" |
| data-centres film 1 v0.3/v0.4 | no | no | no; the question "Does this need a model at all?" is the last line | Move the question to the cover and the first line. |
| data-centres film 2 v0.5/v0.6 | no | no | no | e.g. date, "Data centres and Scotland's homes", "How much power would one campus use?" |
| ABP film, conductors film | at the brief | | | |

This reverses my earlier note that put the answer on the cover and the question at the end (data-centres film 1, A1). Dinis's rule wins.
