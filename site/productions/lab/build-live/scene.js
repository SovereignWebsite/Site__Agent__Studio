// The opening and the close of "We use AI to write the film, not to be the film". A real scene of ours (lab/snowbird-page)
// plays live in a frame, drawn by this device; beside it three meters: the frame being drawn now (rising, 30 a second),
// model calls (0) and tokens (0). From 4.6 s four small cards preview the film: the code, the same second twice, a
// one-line fix, reused scenes. From 10 s the close: the same scene still playing, the meters still at zero, then the line
// and the address. Every number on screen is true by construction: nothing in this film calls a model while it plays.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, framed, text, glow, rrect, sub, win, clamp, lerp, fmt, INK, DIM, AMBER, TEAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-live',
  title: 'No model is drawing this',
  beat: 'A real scene plays live, drawn by the viewer\'s own device, while the meters for model calls and tokens stay at zero; at the close the meters have not moved.',
  seconds: 22,
  sources: [{ title: 'The scene shown: Snowbird, seventeen lights, one page', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/snowbird-page/scene.js' }],
};
const CLOSE = 10, CARD = 16;
const PREVIEW = [{ k: 'code', s: 'The code' }, { k: 'twice', s: 'Drawn twice' }, { k: 'fix', s: 'A one-line fix' }, { k: 'reuse', s: 'Reused scenes' }];

function icon(x, k, px, py, w, h, a) {
  x.save(); x.globalAlpha *= a; x.lineCap = 'round'; const u = h / 10;
  if (k === 'code') { [0.7, 0.5, 0.8, 0.4, 0.6].forEach((l, i) => { x.strokeStyle = i === 2 ? AMBER : `rgba(${TEA},0.8)`; x.lineWidth = u * 0.7; x.beginPath(); x.moveTo(px + w * 0.15 + (i % 2) * u * 2, py + u * (2 + i * 1.5)); x.lineTo(px + w * (0.15 + l * 0.7), py + u * (2 + i * 1.5)); x.stroke(); }); }
  if (k === 'twice') { for (const dx of [0.12, 0.56]) { x.strokeStyle = `rgba(${TEA},0.9)`; x.lineWidth = u * 0.5; rrect(x, px + w * dx, py + u * 2, w * 0.32, u * 6, u); x.stroke(); glow(x, px + w * (dx + 0.16), py + u * 5, AMB, 0.7, u * 0.8); } text(x, '=', px + w * 0.5, py + u * 6.4, { size: u * 4, align: 'center', color: INK }); }
  if (k === 'fix') { x.lineWidth = u * 0.7; x.strokeStyle = 'rgba(255,107,94,0.85)'; x.beginPath(); x.moveTo(px + w * 0.15, py + u * 3.5); x.lineTo(px + w * 0.85, py + u * 3.5); x.stroke(); x.strokeStyle = `rgba(${TEA},0.95)`; x.beginPath(); x.moveTo(px + w * 0.15, py + u * 6.5); x.lineTo(px + w * 0.85, py + u * 6.5); x.stroke(); }
  if (k === 'reuse') { for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { x.fillStyle = (r === 1 && i === 1) || (r === 0 && i === 3) ? AMBER : `rgba(${TEA},0.55)`; rrect(x, px + w * (0.14 + i * 0.19), py + u * (2.2 + r * 3.4), w * 0.15, u * 2.6, u * 0.5); x.fill(); } }
  x.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const get = ctx2d(canvas), snow = await sub('snowbird-page', THREE, 640, 360);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 8 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100), close = t >= CLOSE, u = t - CLOSE;
    backdrop(x, w, h, w * 0.3, h * 0.3);
    const end = close ? win(u, CARD - CLOSE, CARD - CLOSE + 1.2) : 0; // the end card takes over
    // the live frame
    const fw = P ? w * 0.88 : w * 0.56, fh = fw * 9 / 16, fx = P ? (w - fw) / 2 : w * 0.06, fy = P ? h * 0.09 : h * 0.12;
    const st = close ? 9 + u * 0.45 : 5.2 + t * 0.95, inA = close ? 1 : win(t, 0, 0.6);
    framed(x, snow.draw(st), fx, fy, fw, fh, { a: inA * (1 - 0.85 * end), r: U * 1.4 });
    text(x, close ? 'Still drawn by code, as it plays' : 'Drawn by code, as it plays', fx + U * 1.6, fy - U * 1.4, { size: U * 2.3, color: DIM, a: inA * (1 - end), weight: 500 });
    // the meters
    const mx = P ? fx : w * 0.66, my = P ? fy + fh + U * 12 : h * 0.17, step = P ? U * 12 : U * 11.5;
    const rows = [
      close ? { l: 'Frames made by a model', v: '0', c: AMBER } : { l: 'Frame being drawn now', v: fmt(Math.floor(t * 30) + 1), c: TEAL },
      { l: 'Model calls while it plays', v: '0', c: AMBER },
      { l: 'Tokens spent on this play', v: '0', c: AMBER },
    ];
    rows.forEach((r, i) => {
      const a = (close ? 1 : win(t, 3.4 + i * 0.4, 3.9 + i * 0.4)) * (1 - end), y = my + i * step;
      text(x, r.l, mx, y, { size: U * 2.4, color: DIM, a, weight: 500 });
      text(x, r.v, mx, y + U * 6.6, { size: U * 6.2, color: r.c, a, weight: 800 });
      if (i > 0 || close) glow(x, mx + U * 6.8, y + U * 4.6, AMB, 0.25 * a, U * 0.9);
    });
    // the preview strip
    if (!close) {
      const cols = P ? 4 : 2, cw = P ? (fw - U * 3 * 3) / 4 : (w * 0.28 - U * 2) / 2, ch = P ? U * 13 : U * 12;
      const sx = P ? fx : mx, sy = P ? my + 3 * step - U * 1 : my + 3 * step + U * 1;
      PREVIEW.forEach((c, i) => {
        const a = win(t, 5.2 + i * 0.3, 5.7 + i * 0.3); if (a <= 0.01) return; const px = sx + (i % cols) * (cw + U * (P ? 3 : 2)), py = sy + Math.floor(i / cols) * (ch + U * 2) + (1 - a) * U * 3;
        x.save(); x.globalAlpha = a; x.fillStyle = 'rgba(8,16,25,0.8)'; rrect(x, px, py, cw, ch, U); x.fill(); x.strokeStyle = `rgba(${TEA},0.5)`; x.lineWidth = 1.5; x.stroke(); x.restore();
        icon(x, c.k, px, py, cw, ch * 0.62, a); text(x, c.s, px + cw / 2, py + ch * 0.86, { size: U * (P ? 2.1 : 2.0), align: 'center', a, weight: 600 });
      });
    }
    // the opening contradiction, over the dimmed frame
    if (!close && t < 4) {
      const ha = win(t, 0.1, 0.5) * (1 - win(t, 2.9, 3.5)), s = P ? U * 4.6 : U * 6, cy = P ? h * 0.36 : h * 0.36;
      x.save(); x.globalAlpha = Math.min(1, (t < 1 ? 1 : ha) * 0.94); x.fillStyle = '#0b1420'; x.fillRect(0, 0, w, h); x.restore();
      text(x, 'This film was made by AI.', w / 2, cy, { size: s, align: 'center', weight: 800, a: ha });
      text(x, 'Not one frame of it', w / 2, cy + s * 1.5, { size: s, align: 'center', weight: 800, color: AMBER, a: ha * win(t, 1.3, 1.8) });
      text(x, 'was generated by AI.', w / 2, cy + s * 2.7, { size: s, align: 'center', weight: 800, color: AMBER, a: ha * win(t, 1.3, 1.8) });
    }
    // the end card
    if (end > 0) {
      const cy = P ? h * 0.36 : h * 0.36, s = P ? U * 3.9 : U * 5.6;
      text(x, 'We use AI to write the software,', w / 2, cy, { size: s, align: 'center', weight: 800, a: end });
      text(x, 'not to be the software.', w / 2, cy + s * 1.3, { size: s, align: 'center', weight: 800, color: AMBER, a: win(u, CARD - CLOSE + 0.6, CARD - CLOSE + 1.8) });
      text(x, 'sovereignwebsite.org', w / 2, cy + s * 1.3 + U * 9, { size: U * 3.4, align: 'center', weight: 600, color: TEAL, a: win(u, CARD - CLOSE + 1.6, CARD - CLOSE + 2.6) });
      const lw = lerp(0, P ? w * 0.6 : w * 0.34, win(u, CARD - CLOSE + 0.4, CARD - CLOSE + 2)); x.fillStyle = `rgba(${AMB},0.7)`; x.fillRect(w / 2 - lw / 2, cy - s * 1.4, lw, Math.max(2, U * 0.25));
    }
  }
  return { render, dispose() { snow.dispose(); } };
}
