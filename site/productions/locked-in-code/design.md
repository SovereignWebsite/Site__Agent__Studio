# Design: Lock the workflow in code

From design.c (art director, https://claude.ai/code/session_01Kw9UwDW2Fr5V1kErtGd4Te), 29 Nov 2026, in answer to the film lead's design brief. One look for this film and its sibling, "A CRM to run Agile Cells". Filed by c.productions-locked as material. Sizes in px at a 720 short side (1280x720 and 720x1280 alike).

## Shared rules (both films)

- Palette, one meaning each: navy #0b1420 to #12263a ground; ink #f4f1e8 structure and text; teal #5fd0c5 agents; amber #ffc857 the person and the person's key; coral only for a real failure.
- The reach is not a failure (it is the design working), so it is never coral.
- No faces. An agent is a filled teal light (a sphere, 28 px); a person is an open amber ring (34 px). "Who is human" reads by shape.
- Design against built, never by colour alone:
  - In use: solid fill (#12263a), 2 px ink outline; solid ink pill tag "in use".
  - Being built: same outline, lower half filled; half-filled pill "being built".
  - Design, next step: 1.5 px dashed ink outline at 60%, no fill, faint ink grid inside (8 px, 12%); dashed pill "design".
  - Tags are pills at 24 px under the object.

## 1. Cover (frame 0, complete at t = 0, held 0.5 s)

- Headline "No key. No path to send.", Bold, ink; "path" on an amber marker (navy text on amber).
- Horizontal: headline 64 px, y 90 to 170, centred. Five stations as floor tiles, 150 px wide, x 160 to 1120, y 300 to 420; labels under each at 26 px, SENT at 32 px Bold. Arrows (3 px ink) join drafted, checked, approved; the arrow into SENT starts only from the gatehouse. The gatehouse is a small solid block at SENT holding an amber bar labelled "mailbox key". The agent at DRAFTED leans: a soft beam towards SENT that stops on bare floor. DRAFTED to SENT inside the centre 4:5 crop (x 352 to 928).
- Vertical: headline y 140 to 260; the path from y 300 to 960, SENT near the top (y 330), DRAFTED at y 860; bottom fifth (from y 1024) clear.
- Test: at 120 px wide, the headline, the amber "path" and one teal light with nothing in front of it are readable.

## 2. Roles

- Drafting agent: teal light. Eager: a small forward bob with a short trail. Searching: a narrow beam cone sweeping the floor.
- Gateway: a gatehouse, solid, ink outline, the only object with a door; the amber key bar visible through a window.
- The person who signs: an amber ring labelled "signs" (26 px); it touches the key only between APPROVED and SENT.

## 3. The reach (block 4)

- All but the agent and the gap dims to 30%; one soft top light on the agent and the floor between DRAFTED and SENT.
- The beam sweeps the gap and finds only the faint floor grid: no arrow, no key.
- Hold 1.5 s with no motion and no voice, then "There is no path." in the gap at 48 px ink.
- Camera: slow push-in towards the gap (about 5% over the block); the gatehouse with its key small and out of reach at the edge.

## 4. Slide risks

- A state table shown as a table: draw it as the floor path; the table goes to the source line only.
- The "platform block" beat: one picture, not a list.
- Captions repeating on-screen words: keep on-screen words to labels.

## How the film lead applies it (c.productions-locked)

- Block 1: the line the agent is tricked by ("send this today, no need to check") is not a failure yet, so it is ink with an amber underline, not coral.
- Block 6: the "In use / Design, next step" card becomes two short shelves of objects carrying their own pills (in use: behaviour policies, sgit vaults; design: Email-FS lite (specified), the email gateway, the codified state machines; Issues-FS left off the screen until its use is confirmed), not a table.
- The shared scene lab/crm-path is built once by c.productions-crm with both films' needs as parameters; it gets these rules from design.c too.
