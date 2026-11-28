// The energy, as an estimate with its sources. Part one (0 to 9 s): three bars on a log scale for the picture of a
// three-minute film: generated video with the largest open model measured (about 109 Wh per 5.4-second clip, so about
// 33 clips, about 3.6 kWh), with a mid-sized model (about 25.9 Wh per 6.1-second clip, about 29 clips, about 0.8 kWh),
// and our film drawn and recorded by an iPad (under 1 Wh: a 28.93 Wh battery drained in two hours would give 0.72 Wh in
// three minutes, an upper bound). Part two (9 to 14 s): the cost of generated video grows quadratically with length:
// double it, about four times. Part three (14 to 18 s): the honest limit. The totals are arithmetic on published
// measurements, not a measurement of ours. render(t) is a pure function of t. A lab scene component (see ../harness.js).
// Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, text, glow, rrect, win, clamp, lerp, INK, DIM, AMBER, TEAL, CORAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-energy',
  title: 'The energy, estimated',
  beat: 'On a log scale, the picture of a three-minute film: about 3.6 kWh and 0.8 kWh generated, under 1 Wh drawn by a tablet; generated video grows with the square of its length; the writing is still to be measured.',
  seconds: 18,
  sources: [
    { title: 'Hugging Face, How Much Power does a SOTA Open Video Model Use? (2 July 2025)', url: 'https://huggingface.co/blog/jdelavande/text-to-video-energy-cost' },
    { title: 'Video Killed the Energy Budget, arXiv 2509.19222 (23 September 2025)', url: 'https://arxiv.org/abs/2509.19222' },
    { title: 'Apple, iPad Air 11-inch (M2) technical specifications: 28.93 Wh battery', url: 'https://support.apple.com/en-gb/119894' },
  ],
};
const BARS = [
  { wh: 3600, v: 'about 3.6 kWh', l: 'Generated video, largest open model measured', rgb: '255,107,94' },
  { wh: 760, v: 'about 0.8 kWh', l: 'Generated video, a mid-sized open model', rgb: '255,107,94' },
  { wh: 0.72, v: 'under 1 Wh', l: 'Our film, drawn by a tablet (upper bound)', rgb: TEA },
  { wh: 0, v: 'not yet measured', l: 'Our film: the agents\' writing', rgb: AMB },
];
const LO = -1, HI = 4; // log10 Wh: 0.1 Wh to 10 kWh
const TICKS = [[0.1, '0.1 Wh'], [1, '1 Wh'], [10, '10 Wh'], [100, '100 Wh'], [1000, '1 kWh'], [10000, '10 kWh']];
const CURVE = 9, LIMIT = 14;

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 7 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100);
    backdrop(x, w, h, w * 0.5, h * 0.3);
    const p1 = win(t, 0, 0.6) * (1 - win(t, CURVE - 0.6, CURVE)), p2 = win(t, CURVE, CURVE + 0.6) * (1 - win(t, LIMIT - 0.6, LIMIT)), p3 = win(t, LIMIT, LIMIT + 0.7);
    if (p1 > 0.01) {
      const L = P ? w * 0.08 : w * 0.1, R = P ? w * 0.92 : w * 0.9, top = P ? h * 0.12 : h * 0.12, bh = P ? U * 7 : U * 6.2, gap = P ? U * 12 : U * 10;
      const X = (wh) => L + (R - L) * (Math.log10(wh) - LO) / (HI - LO);
      text(x, 'Energy for the picture of a three-minute film', L, top, { size: U * 3, weight: 800, a: p1 });
      text(x, 'An estimate: arithmetic on published measurements, log scale', L, top + U * 4, { size: U * 2.1, color: AMBER, weight: 600, a: p1 });
      const y0 = top + U * 10, axisY = y0 + 4 * gap + U * 1;
      TICKS.forEach(([v, s]) => { const tx = X(v); x.save(); x.globalAlpha = p1 * 0.5; x.strokeStyle = 'rgba(244,241,232,0.3)'; x.lineWidth = 1; x.beginPath(); x.moveTo(tx, y0 - U); x.lineTo(tx, axisY); x.stroke(); x.restore(); text(x, s, tx, axisY + U * 3, { size: U * 1.8, align: 'center', color: DIM, a: p1, weight: 500 }); });
      BARS.forEach((b, i) => {
        const y = y0 + i * gap, g = win(t, 0.8 + i * 1.6, 2.2 + i * 1.6), end = lerp(X(0.1), X(b.wh), g);
        text(x, b.l, L, y + U * 0.4, { size: U * 2.1, color: INK, a: p1 * win(t, 0.6 + i * 1.6, 1.2 + i * 1.6), weight: 600 });
        if (b.wh) { x.save(); x.globalAlpha = p1; x.fillStyle = `rgba(${b.rgb},0.85)`; rrect(x, X(0.1), y + U * 1.4, Math.max(2, end - X(0.1)), bh * 0.6, U * 0.5); x.fill(); x.restore(); }
        else { x.save(); x.globalAlpha = p1 * g; x.setLineDash([U * 0.8, U * 0.6]); x.strokeStyle = AMBER; x.lineWidth = 1.5; rrect(x, X(0.1), y + U * 1.4, R - X(0.1), bh * 0.6, U * 0.5); x.stroke(); x.restore(); }
        text(x, b.v, R, y + U * 0.4, { size: U * 2.6, align: 'right', color: i === 3 ? AMBER : i === 2 ? TEAL : CORAL, weight: 800, a: p1 * win(t, 2 + i * 1.6, 2.5 + i * 1.6) });
      });
      text(x, 'Source: Hugging Face, July 2025, one data-centre GPU.', L, axisY + U * 7, { size: U * (P ? 1.6 : 1.8), color: INK, a: p1 * win(t, 5.5, 6.2), weight: 500 });
      text(x, 'Tablet: Apple, 28.93 Wh battery, assumed drained in two hours.', L, axisY + U * 9.6, { size: U * (P ? 1.6 : 1.8), color: INK, a: p1 * win(t, 5.5, 6.2), weight: 500 });
      text(x, 'Every change: generate again, or edit a file and record again.', L, axisY + U * 14, { size: U * 2.2, color: INK, a: p1 * win(t, 6.4, 7.1), weight: 700 });
    }
    if (p2 > 0.01) {
      const L = P ? w * 0.14 : w * 0.3, R = P ? w * 0.9 : w * 0.72, B = P ? h * 0.56 : h * 0.68, T = P ? h * 0.2 : h * 0.2, v = t - CURVE;
      text(x, 'Generated video: longer costs far more', w / 2, T - U * 6, { size: U * 3, weight: 800, align: 'center', a: p2 });
      x.save(); x.globalAlpha = p2; x.strokeStyle = 'rgba(244,241,232,0.45)'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(L, T); x.lineTo(L, B); x.lineTo(R, B); x.stroke();
      const k = win(v, 0.3, 2.6); x.strokeStyle = CORAL; x.lineWidth = U * 0.5; x.beginPath();
      for (let i = 0; i <= 60; i++) { const q = (i / 60) * k, px = L + (R - L) * q, py = B - (B - T) * q * q; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.restore();
      text(x, 'length of the video', (L + R) / 2, B + U * 4, { size: U * 2, align: 'center', color: DIM, a: p2, weight: 500 });
      text(x, 'energy', L - U * 1.2, T + U * 1, { size: U * 2, align: 'right', color: DIM, a: p2 * (P ? 0 : 1), weight: 500 });
      for (const [q, s] of [[0.5, 'x1'], [1, 'about x4']]) { const a = p2 * win(v, 1 + q * 1.6, 1.5 + q * 1.6), px = L + (R - L) * q, py = B - (B - T) * q * q; glow(x, px, py, '255,107,94', 0.8 * a, U * 0.9); text(x, s, px - U * 1.5, py - U * 2, { size: U * 3, align: 'right', color: CORAL, weight: 800, a }); }
      text(x, 'Double the length: about four times the energy (estimate)', w / 2, B + U * 10, { size: U * 2.6, align: 'center', weight: 700, color: INK, a: p2 * win(v, 3, 3.6) });
      text(x, 'Source: Video Killed the Energy Budget, arXiv 2509.19222, September 2025', w / 2, B + U * 14, { size: U * 1.7, align: 'center', color: DIM, a: p2 * win(v, 3, 3.6), weight: 500 });
    }
    if (p3 > 0.01) {
      const cy = P ? h * 0.36 : h * 0.4;
      text(x, 'The writing still costs.', w / 2, cy, { size: U * 5.2, align: 'center', weight: 800, a: p3 });
      text(x, 'We will measure it.', w / 2, cy + U * 7, { size: U * 5.2, align: 'center', weight: 800, color: AMBER, a: win(t, LIMIT + 0.8, LIMIT + 1.5) });
    }
  }
  return { render, dispose() {} };
}
