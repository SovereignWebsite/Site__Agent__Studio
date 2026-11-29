// A day, not weeks. A clock runs across 28 November 2026 (UTC) on one line: the brief of "How we refresh a session" at
// 02:36, its versions as they landed (v0.1 at 02:54 to v0.8 at 16:46), then fixes found and made by the agents, each a
// short flash with its time: words over two lines (16:59), a turn to landscape (17:04), the browser's limit on 3D drawing
// areas (17:19), the platforms' buttons over the words (19:45), a foot line through the words (21:43). Every time is a
// commit in the repository's history. render(t) is a pure function of t. A lab scene component (see ../harness.js).
// Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, text, glow, win, clamp, lerp, INK, DIM, AMBER, TEAL, CORAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-day',
  title: 'A day, not weeks',
  beat: 'A clock runs from a film\'s brief at 02:36 to its eighth version at 16:46, then the agents\' fixes flash on the line, each made in minutes.',
  seconds: 14,
  sources: [{ title: 'The repository history of Site__Agent__Studio, 28 November 2026', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/commits/dev' }],
};
const hm = (s) => { const [a, b] = s.split(':').map(Number); return a + b / 60; };
const H0 = 2, H1 = 22.5, RUN = [0.8, 11.5];
const VERS = [['02:54', 'v0.1'], ['03:05', 'v0.2'], ['11:42', 'v0.3'], ['12:01', 'v0.4'], ['12:17', 'v0.5'], ['12:50', 'v0.6'], ['15:53', 'v0.7'], ['16:46', 'v0.8']];
const FIXES = [['16:59', 'words over two lines'], ['17:04', 'a turn to landscape'], ['17:19', 'too many 3D drawing areas'], ['19:45', 'buttons over the words'], ['21:43', 'a foot line through the words']];

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 13 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100);
    backdrop(x, w, h, w * 0.5, h * 0.3);
    const now = lerp(H0, H1, clamp((t - RUN[0]) / (RUN[1] - RUN[0]))), L = w * 0.07, R = w * 0.93, X = (hh) => L + (R - L) * (hh - H0) / (H1 - H0);
    const ly = P ? h * 0.38 : h * 0.46, a = win(t, 0, 0.6);
    // the clock
    const hh = Math.floor(now), mm = Math.floor((now - hh) * 60), clock = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    text(x, '28 November 2026', w / 2, P ? h * 0.1 : h * 0.1, { size: U * 2.4, align: 'center', color: DIM, a, weight: 600 });
    text(x, clock, w / 2, P ? h * 0.1 + U * 11 : h * 0.1 + U * 11, { size: U * 10, align: 'center', a, weight: 800, mono: true });
    // the line of the day
    x.save(); x.globalAlpha = a; x.strokeStyle = 'rgba(244,241,232,0.25)'; x.lineWidth = U * 0.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(L, ly); x.lineTo(R, ly); x.stroke();
    x.strokeStyle = `rgba(${TEA},0.8)`; x.beginPath(); x.moveTo(L, ly); x.lineTo(X(now), ly); x.stroke(); x.restore();
    for (let k = 4; k <= 22; k += 6) text(x, `${String(k).padStart(2, '0')}:00`, X(k), ly + U * (P ? 15 : 13), { size: U * 1.7, align: 'center', color: DIM, a, weight: 500 });
    // the brief
    const bA = a * (now >= hm('02:36') ? 1 : 0);
    glow(x, X(hm('02:36')), ly, AMB, 0.9 * bA, U * 1.2); text(x, 'Brief 02:36', X(hm('02:36')), ly - U * 4, { size: U * 2.2, color: AMBER, weight: 700, a: bA });
    // the versions
    VERS.forEach(([s, v], i) => {
      const hv = hm(s); if (now < hv) return; const fresh = clamp(1 - (now - hv) / 0.6), px = X(hv), last = i === VERS.length - 1;
      glow(x, px, ly, TEA, 0.5 + 0.5 * fresh, U * (0.7 + fresh * 0.8));
      if (i === 0 || last) text(x, last ? `v0.8 ${s}` : v, px, ly + U * (last ? 5.6 : 4.4), { size: U * (last ? 2.4 : 1.8), align: 'center', color: last ? TEAL : DIM, weight: last ? 800 : 600 });
    });
    text(x, 'How we refresh a session: eight versions', w / 2, ly + U * (P ? 21 : 19), { size: U * 2.4, align: 'center', color: INK, weight: 700, a: win(now, hm('16:46'), hm('17:10')) });
    // the fixes, found and made by the agents
    FIXES.forEach(([s, l], i) => {
      const hf = hm(s); if (now < hf) return; const fresh = clamp(1 - (now - hf) / 0.35), px = X(hf), up = P ? (i % 2 ? -1 : 1) : -1;
      const yl = P ? ly + U * (30 + i * 5) : ly - U * (8 + i * 4.6);
      glow(x, px, ly, fresh > 0.3 ? '255,107,94' : TEA, 0.9, U * (0.8 + fresh));
      if (!P) { x.save(); x.strokeStyle = `rgba(244,241,232,0.25)`; x.lineWidth = 1; x.beginPath(); x.moveTo(px, ly); x.lineTo(px, yl + U); x.stroke(); x.restore(); }
      text(x, `${s}  ${l}`, P ? w * 0.12 : px - U, yl, { size: U * (P ? 2.6 : 1.9), align: P ? 'left' : 'right', color: fresh > 0.3 ? CORAL : INK, weight: 600 });
    });
    text(x, 'Each fix made by the agents: commit times, UTC', w / 2, P ? ly + U * 61 : h * 0.66 + U * 2, { size: U * 2.3, align: 'center', color: TEAL, weight: 700, a: win(t, RUN[1] - 0.2, RUN[1] + 0.6) });
  }
  return { render, dispose() {} };
}
