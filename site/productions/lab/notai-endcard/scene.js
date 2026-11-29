// The house end card for not-an-ai-video, held still for its last seconds. Follows end-card-template.md (design.c,
// adopted by the creative director, 29 Nov 2026), scaled from 1080x1920 to 720x1280 (x 0.667): brand navy ground; from
// y 347, the film's one line (bold, white, one accent word in amber as on the cover), a gap, the slot reserved for
// "Sovereign Web Studio" left EMPTY until Dinis Cruz answers, the source line and the AI disclosure at 75% white; no
// "Approved by" line until he has approved. The player draws the SWS mark at the bottom right. For this film the stack
// also ends by y 830, above the player's label. render(t) is a pure function of t. Apache-2.0. By c.productions-notai.
import { FONT } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-endcard',
  title: 'End card',
  beat: 'The house end card on brand navy: the film\'s one line, the source and the AI disclosure, held still.',
  seconds: 3,
  sources: [{ title: 'The end-card template (design.c, adopted by the creative director)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/office/creative-director/end-card-template.md' }],
};

const NAVY = '#0f1e3d', WHITE = '#ffffff', AMBER = '#ffc857', SOFT = 'rgba(255,255,255,0.75)';
const LINE = [['Not', true], [' one frame', false]], LINE2 = 'is an AI image.';
const SOURCE = ['Sources: studio.agents.sovereignweb.site/', 'productions/not-an-ai-video'];

export async function create({ canvas }) {
  const x = canvas.getContext('2d');
  function render(time, w, h) {
    if (canvas.width !== w) canvas.width = w; if (canvas.height !== h) canvas.height = h;
    const portrait = h > w, s = portrait ? w / 720 : h / 720; // scale from the 720-wide vertical layout
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = NAVY; x.fillRect(0, 0, w, h);
    x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    const cx = w / 2, big = 43 * s, small = 20 * s;
    let y = (portrait ? 347 : 150) * s + big;
    // the one line, two lines at most, "Not" in amber (the cover's accent word)
    x.font = `700 ${big}px ${FONT}`;
    const w1 = LINE.reduce((a, [t]) => a + x.measureText(t).width, 0); let lx = cx - w1 / 2;
    for (const [t, acc] of LINE) { x.fillStyle = acc ? AMBER : WHITE; x.fillText(t, lx, y); lx += x.measureText(t).width; }
    x.textAlign = 'center'; x.fillStyle = WHITE; y += big * 1.2; x.fillText(LINE2, cx, y);
    // gap 80, the empty 27 px slot reserved for the studio's name (no words until Dinis answers), gap 43
    y += 80 * s + 27 * s + 43 * s;
    x.font = `400 ${small}px ${FONT}`; x.fillStyle = SOFT;
    for (const l of SOURCE) { x.fillText(l, cx, y); y += small * 1.35; }
    // the AI disclosure is the player's label, on every frame including this one: not repeated here (creative director, 29 Nov)
  }
  return { render, dispose() {} };
}
