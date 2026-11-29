// Making, then playing. Part one (0 to 14 s): five amber lights, each a job the models do (research, script, scene code,
// critique, review), work round a block of code that grows line by line; then they dim and step out of the frame. Part
// two (14 to 24 s): the block alone sends out play after play, its counter running from 1 to 1,000, while a graph of the
// AI cost, which rose all through the making, runs flat through every play. The graph has no numbers: it shows a shape,
// not a measurement. render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0.
// By c.productions-build.
import { ctx2d, backdrop, text, glow, rrect, win, clamp, lerp, prng, fmt, INK, DIM, AMBER, TEAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-split',
  title: 'Made once, played free',
  beat: 'The models research, write, code and critique round a growing block of code, then step out; the code alone plays a thousand times while the AI cost stays flat.',
  seconds: 24,
  sources: [{ title: 'The draft article this film is from (not published)', url: 'https://studio.agents.sovereignweb.site/productions/build-not-run/document/article-draft.md' }],
};
const JOBS = ['Research', 'Script', 'Scene code', 'Critique', 'Review'], PLAY = 14, OUT = [11, 13.2], LINES = 22;
const R = prng(20261128), ROWS = Array.from({ length: LINES }, (_, i) => ({ ind: Math.floor(R() * 3), len: 0.35 + R() * 0.6, hot: R() < 0.18, job: i % JOBS.length }));
const STEPS = Array.from({ length: 40 }, () => 0.4 + R()); // the cost graph's steps while making
const STEP_SUM = STEPS.reduce((a, b) => a + b, 0);
const cost = (t) => { const k = clamp(t / 13.2) * STEPS.length, n = Math.floor(k); let s = 0; for (let i = 0; i < n && i < STEPS.length; i++) s += STEPS[i]; if (n < STEPS.length) s += STEPS[n] * sstepLocal(k - n); return s / STEP_SUM; };
function sstepLocal(x) { x = clamp(x); return x * x * (3 - 2 * x); }

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 20 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100), v = t - PLAY;
    backdrop(x, w, h, P ? w * 0.5 : w * 0.3, h * 0.35);
    // the block of code
    const bw = P ? w * 0.46 : w * 0.22, bx = P ? w * 0.17 : w * 0.2, by = P ? h * 0.1 : h * 0.16, lh = P ? U * 1.85 : U * 1.75;
    const n = t >= PLAY ? LINES : Math.floor(LINES * win(t, 1.2, 10.6)), bh = U * 4 + Math.max(4, n) * lh, play = win(v, 0, 0.8);
    x.save(); x.fillStyle = 'rgba(8,16,25,0.88)'; rrect(x, bx, by, bw, bh, U); x.fill(); x.lineWidth = 2;
    x.strokeStyle = play > 0 ? `rgba(${TEA},${0.4 + 0.5 * play})` : `rgba(${AMB},0.55)`; x.stroke(); x.restore();
    ROWS.slice(0, n).forEach((r, i) => {
      const y = by + U * 2.6 + i * lh, fresh = t < PLAY ? clamp(1 - (LINES * win(t, 1.2, 10.6) - i) / 2) : 0;
      x.strokeStyle = r.hot ? AMBER : fresh > 0 ? `rgba(255,236,200,${0.5 + fresh * 0.5})` : `rgba(${TEA},0.7)`; x.lineWidth = lh * 0.42; x.lineCap = 'round';
      x.beginPath(); x.moveTo(bx + U * 1.6 + r.ind * U * 1.6, y); x.lineTo(bx + U * 1.6 + r.ind * U * 1.6 + (bw - U * 6) * r.len, y); x.stroke();
    });
    text(x, 'scene.js', bx + U * 1.2, by - U * 1.2, { size: U * 2.1, mono: true, color: DIM, weight: 500 });
    // the jobs, round the block
    const cx = bx + bw / 2, cy = by + bh / 2, rx = P ? w * 0.25 : w * 0.18, ry = P ? U * 24 : U * 24;
    JOBS.forEach((j, i) => {
      const ang = -Math.PI / 2 + (i / JOBS.length) * Math.PI * 2 + t * 0.12, out = win(t, OUT[0] + i * 0.25, OUT[1] + i * 0.2), a = win(t, 0.2 + i * 0.2, 0.9 + i * 0.2) * (1 - out);
      const k = 1 + out * 1.4, px = cx + Math.cos(ang) * rx * k, py = cy + Math.sin(ang) * ry * k;
      if (a <= 0.01) return;
      const ph = ((t * 0.9 + i * 0.37) % 1.3) / 1.3; // a streak into the block, once in each cycle, while making
      if (t > 1.2 && t < OUT[0]) { const q = clamp(ph * 2.2), sx = lerp(px, cx, q), sy = lerp(py, cy, q); x.strokeStyle = `rgba(${AMB},${0.5 * a * (1 - q)})`; x.lineWidth = U * 0.35; x.beginPath(); x.moveTo(lerp(px, cx, Math.max(0, q - 0.25)), lerp(py, cy, Math.max(0, q - 0.25))); x.lineTo(sx, sy); x.stroke(); }
      glow(x, px, py, AMB, 0.9 * a, U * (1.1 + 0.25 * Math.sin(t * 3 + i)));
      text(x, j, px, py + U * 4.6, { size: U * 2.3, align: 'center', a, weight: 600 });
    });
    text(x, 'Made once', cx, by + bh + U * 6, { size: U * 3.4, align: 'center', color: AMBER, weight: 800, a: win(t, 12.2, 13) * (1 - play) });
    // part two: plays leave the block
    if (v > 0) {
      const plays = Math.round(Math.pow(10, 3 * win(v, 0.6, 7.6))), rate = 1.2 + 6 * win(v, 0.6, 7.6);
      for (let k = 0; k < 18; k++) {
        const s = v * rate - k * 0.55; if (s < 0) continue; const q = (s % 4) / 4; if (Math.floor(s / 4) > 0 && v < 1) continue;
        const px = bx + bw + U + q * (P ? w * 0.3 : w * 0.4), py = cy + Math.sin(k * 1.7) * U * (P ? 5 : 8) * q - q * U * 4, fw = U * 6.5, fh = fw * 9 / 16, a = play * Math.sin(Math.PI * q) * 0.9;
        x.save(); x.globalAlpha = a; x.fillStyle = '#12263a'; rrect(x, px, py - fh / 2, fw, fh, U * 0.4); x.fill(); x.strokeStyle = `rgba(${TEA},0.9)`; x.lineWidth = 1.2; x.stroke();
        x.fillStyle = 'rgba(255,236,190,0.95)'; x.fillRect(px + fw * 0.4, py - fh * 0.32, fw * 0.22, fh * 0.5); x.restore();
      }
      text(x, 'Plays', cx, by + bh + U * 4.4, { size: U * 2.4, align: 'center', color: DIM, a: play, weight: 500 });
      text(x, fmt(plays), cx, by + bh + U * 11, { size: U * 6, align: 'center', color: TEAL, a: play, weight: 800 });
    }
    // the cost graph: rises while making, flat while playing
    const gx = P ? w * 0.1 : w * 0.56, gw = P ? w * 0.8 : w * 0.38, gy = P ? h * 0.66 : h * 0.72, gh = P ? h * 0.13 : h * 0.17, ga = win(t, 0.8, 1.6);
    const mid = gx + gw * 0.45, gt = (tt) => tt <= OUT[1] ? 0.45 * tt / OUT[1] : 0.45 + 0.55 * (tt - OUT[1]) / (meta.seconds - OUT[1]);
    x.save(); x.globalAlpha = ga; x.fillStyle = `rgba(${AMB},0.07)`; x.fillRect(gx, gy - gh, mid - gx, gh); x.fillStyle = `rgba(${TEA},0.07)`; x.fillRect(mid, gy - gh, gx + gw - mid, gh);
    x.strokeStyle = 'rgba(244,241,232,0.4)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(gx, gy - gh); x.lineTo(gx, gy); x.lineTo(gx + gw, gy); x.stroke(); x.restore();
    text(x, 'AI cost', gx, gy - gh - U * 1.4, { size: U * 2.2, color: DIM, a: ga, weight: 600 });
    text(x, 'an illustration, not data', gx + gw, gy - gh - U * 1.4, { size: U * 1.8, align: 'right', color: DIM, a: ga, weight: 500 });
    text(x, 'making', (gx + mid) / 2, gy + U * 3.4, { size: U * 2.1, align: 'center', color: AMBER, a: ga, weight: 600 });
    text(x, 'every play after', (mid + gx + gw) / 2, gy + U * 3.4, { size: U * 2.1, align: 'center', color: TEAL, a: ga * win(t, PLAY - 0.5, PLAY + 0.5), weight: 600 });
    x.save(); x.globalAlpha = ga; x.strokeStyle = AMBER; x.lineWidth = U * 0.45; x.lineJoin = 'round'; x.beginPath();
    for (let i = 0; i <= 120; i++) { const tt = (i / 120) * meta.seconds; if (tt > t) break; const px = gx + gw * gt(tt), py = gy - gh * 0.9 * cost(tt); i ? x.lineTo(px, py) : x.moveTo(px, py); }
    x.stroke(); x.restore();
    if (v > 0) { // inline, for contrast: a model on every play, its cost rising with the plays
      const k = win(v, 0.6, 7.6); x.save(); x.globalAlpha = ga * win(v, 0.3, 1); x.strokeStyle = 'rgba(255,107,94,0.9)'; x.setLineDash([U * 0.8, U * 0.6]); x.lineWidth = U * 0.4; x.beginPath();
      // the plays grow exponentially (1 to 1,000), so a cost paid on every play climbs the same way
      const y0 = gy - gh * 0.9 * cost(OUT[1]), top = gy - gh * (P ? 1.75 : 2.3), E = Math.exp(4) - 1;
      for (let i = 0; i <= 48; i++) { const q = (i / 48) * k, px = mid + (gx + gw - mid) * q, py = y0 - (y0 - top) * (Math.exp(4 * q) - 1) / E; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.stroke(); x.restore();
      text(x, 'inline: a model on every play', gx + gw - U * 3, top + U * 2, { size: U * (P ? 1.8 : 2.1), align: 'right', color: '#ff6b5e', a: win(v, 2, 3), weight: 700 }); }
    if (v > 0) text(x, 'built once: tokens per play 0', gx + gw, gy - gh * 0.9 + U * 4.2, { size: U * 2.3, align: 'right', color: TEAL, a: win(v, 1, 2), weight: 700 });
  }
  return { render, dispose() {} };
}
