// A fix is an edit. A vertical frame, as a phone shows it: a scene's own foot line crowds the words on screen (a coral ring
// marks the clash). Beside it, the one line of the player that changed in commit d0dea64 (28 November 2026): the old line,
// then the new one typed over it, where 6 becomes (P.captions_in_frame ? 19 : 6). The foot line lifts clear and the ring
// turns teal: the next play has the fix, and nothing is regenerated. The lines are shortened (h * 0.76 stands for the
// safe area's captions height, 0.76 in our vertical films). render(t) is a pure function of t. A lab scene component
// (see ../harness.js). Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, text, glow, rrect, win, clamp, lerp, INK, DIM, AMBER, TEAL, CORAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-fix',
  title: 'A fix is an edit',
  beat: 'One changed line of the player lifts a scene\'s foot line clear of the words on screen; the next play has it, and nothing is regenerated.',
  seconds: 13,
  sources: [{ title: 'Commit d0dea64: Player: under the safe area, a scene\'s foot line sits above the words on screen', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/commit/d0dea64' }],
};
const OLD = '- L.yB = Math.min(L.yB, h * 0.76 - 6 * L.U);';
const NEW = '+ L.yB = Math.min(L.yB, h * 0.76 - (P.captions_in_frame ? 19 : 6) * L.U);';
const T_OLD = 3.6, T_NEW = [5.6, 8.2], T_LIFT = [8.4, 9.6];

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 12 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100);
    backdrop(x, w, h, P ? w * 0.5 : w * 0.25, h * 0.4);
    // the phone
    const ph = P ? h * 0.44 : h * 0.66, pw = ph * 9 / 16, px = P ? (w - pw) / 2 : w * 0.1, py = P ? h * 0.06 : h * 0.12, pa = win(t, 0, 0.8), r = pw * 0.07;
    x.save(); x.globalAlpha = pa; x.fillStyle = '#05090f'; rrect(x, px - U, py - U, pw + 2 * U, ph + 2 * U, r + U); x.fill();
    const g = x.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#0b1420'); g.addColorStop(1, '#12263a'); x.fillStyle = g; rrect(x, px, py, pw, ph, r); x.fill(); x.restore();
    if (pa > 0.01) {
      x.save(); x.globalAlpha = pa; rrect(x, px, py, pw, ph, r); x.clip();
      // a picture: a glowing page over hills
      x.fillStyle = 'rgba(95,208,197,0.18)'; x.beginPath(); x.moveTo(px, py + ph * 0.5); x.lineTo(px + pw * 0.3, py + ph * 0.36); x.lineTo(px + pw * 0.6, py + ph * 0.47); x.lineTo(px + pw, py + ph * 0.33); x.lineTo(px + pw, py + ph * 0.62); x.lineTo(px, py + ph * 0.62); x.fill();
      glow(x, px + pw * 0.5, py + ph * 0.3, AMB, 0.5, pw * 0.08); x.fillStyle = 'rgba(255,236,190,0.92)'; x.fillRect(px + pw * 0.36, py + ph * 0.18, pw * 0.28, ph * 0.22);
      // the words on screen at 76%, two lines
      const wy = py + ph * 0.76, ws = pw * 0.058;
      text(x, 'the words on screen,', px + pw / 2, wy - ws * 1.3, { size: ws, align: 'center', weight: 700 });
      text(x, 'as they are spoken', px + pw / 2, wy, { size: ws, align: 'center', weight: 700 });
      // the scene's foot line: crowding the words, then lifted clear
      const lift = win(t, T_LIFT[0], T_LIFT[1]), fy = lerp(wy - ws * 2.1, wy - ws * 4.4, lift);
      text(x, 'Snowbird, Utah, February 2001', px + pw / 2, fy, { size: ws * 0.78, align: 'center', color: AMBER, weight: 600 });
      // the platform's own buttons, over the bottom fifth
      x.fillStyle = 'rgba(244,241,232,0.18)'; for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(px + pw * 0.88, py + ph * (0.62 + k * 0.08) + ph * 0.2, pw * 0.035, 0, Math.PI * 2); x.fill(); }
      x.restore();
      // the clash ring
      const ra = win(t, 1.2, 1.8), ok = win(t, T_LIFT[1] - 0.2, T_LIFT[1] + 0.4), cy = wy - ws * 1.75;
      x.save(); x.globalAlpha = ra * (1 - ok); x.strokeStyle = ok > 0.5 ? TEAL : CORAL; x.lineWidth = U * 0.4; x.beginPath(); x.ellipse(px + pw / 2, cy, pw * 0.52, ws * (1.5 + 0.15 * Math.sin(t * 5) * (1 - ok)), 0, 0, Math.PI * 2); x.stroke(); x.restore();
      text(x, 'the clash', px + pw + U * 2.2, cy + U, { size: U * 2.3, color: CORAL, weight: 700, a: ra * (1 - ok) * (P ? 0 : 1) });
      text(x, 'clear', px + pw + U * 2.2, fy + U * 0.6, { size: U * 2.3, color: TEAL, weight: 700, a: ok * (P ? 0 : 1) });
    }
    // the diff
    const dx = P ? w * 0.04 : w * 0.38, dy = P ? h * 0.58 : h * 0.26, dw = P ? w * 0.92 : w * 0.58, cs = P ? U * 1.3 : U * 1.95, lh = cs * 2.4, da = win(t, T_OLD - 1, T_OLD);
    x.save(); x.globalAlpha = da; x.fillStyle = 'rgba(8,16,25,0.9)'; rrect(x, dx, dy, dw, lh * 2 + U * 4, U); x.fill(); x.strokeStyle = `rgba(${TEA},0.5)`; x.lineWidth = 1.5; x.stroke(); x.restore();
    text(x, 'assets/player.js, commit d0dea64, 28 Nov 2026 (shortened)', dx + U, dy - U * 1.4, { size: U * 2, color: DIM, mono: true, weight: 500, a: da });
    const oy = dy + U * 2 + lh * 0.7, struck = win(t, T_NEW[0] - 0.6, T_NEW[0]);
    x.save(); x.globalAlpha = da; x.fillStyle = 'rgba(255,107,94,0.14)'; x.fillRect(dx + U * 0.5, oy - lh * 0.62, dw - U, lh * 0.9); x.restore();
    text(x, OLD, dx + U * 1.5, oy, { size: cs, mono: true, color: CORAL, weight: 500, a: da * (1 - 0.35 * struck) });
    const n = Math.floor(NEW.length * win(t, T_NEW[0], T_NEW[1]));
    if (n > 0) {
      const ny = oy + lh; x.save(); x.fillStyle = `rgba(${TEA},0.14)`; x.fillRect(dx + U * 0.5, ny - lh * 0.62, dw - U, lh * 0.9); x.restore();
      text(x, NEW.slice(0, n), dx + U * 1.5, ny, { size: cs, mono: true, color: TEAL, weight: 600 });
    }
    // the outcome
    const oa = win(t, 10, 10.8), ty = dy + lh * 2 + U * 11;
    text(x, 'The next play has it.', P ? w / 2 : dx, ty, { size: U * 4, weight: 800, align: P ? 'center' : 'left', a: oa });
    text(x, 'Generated video: generate it again.', P ? w / 2 : dx, ty + U * 10.8, { size: U * 2.6, weight: 700, color: CORAL, align: P ? 'center' : 'left', a: win(t, 11.2, 11.9) });
    text(x, 'Nothing was regenerated.', P ? w / 2 : dx, ty + U * 5.4, { size: U * 4, weight: 800, color: AMBER, align: P ? 'center' : 'left', a: win(t, 10.6, 11.4) });
  }
  return { render, dispose() {} };
}
