// The code beside the frame it draws, then the same second drawn twice. Part one (0 to 11 s): real lines of
// lab/snowbird-page/scene.js (its render function, shortened) on the left; the scene itself running live on the right,
// its time shown; at 6.5 s the time is set to second four and the picture holds there. Part two (11 to 20 s): second four,
// drawn twice by this device when the scene loaded, the two copies side by side; they slide together, a scan line passes,
// and the count of pixels that differ is shown. That count is computed on the viewer's device, not written in.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, framed, text, glow, rrect, sub, win, clamp, lerp, fmt, INK, DIM, AMBER, TEAL, CORAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-code',
  title: 'The code, and the frame it draws',
  beat: 'A real scene\'s code beside the frame it draws; then the same second drawn twice, compared pixel by pixel on the viewer\'s own device.',
  seconds: 20,
  sources: [
    { title: 'lab/snowbird-page/scene.js, the scene shown', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/snowbird-page/scene.js' },
    { title: 'lab/harness.js: the same t must give the same frame', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/harness.js' },
  ],
};
const CODE = [
  ['function render(time, w, h) {', 0],
  ['  const t = clamp(time, 0, meta.seconds);', 1],
  ['  camAt(t, camera.position, camera.quaternion);', 0],
  ['  // lights, their trails and their glow on the snow', 2],
  ['  for (let i = 0; i < LIGHTS; i++) { ... }', 0],
  ['  const s = sstep((t - T_PAGE) / PAGE_LEN);', 0],
  ['  // the page', 2],
  ['  page.visible = t > T_PAGE;', 0],
  ['  pageAt(t, page.position, page.quaternion);', 0],
  ['  renderer.render(scene, camera);', 0],
  ['}', 0],
];
const SET = 6.5, TWICE = 11, AT = 4, SW = 640, SH = 360;
const shownT = (t) => t < SET ? 0.6 + t * 0.85 : lerp(0.6 + SET * 0.85, AT, win(t, SET, SET + 1.2));

export async function create({ canvas, THREE, reduced }) {
  const get = ctx2d(canvas), snow = await sub('snowbird-page', THREE, SW, SH);
  // second four, drawn twice (with another second drawn in between), and compared
  const copy = () => { const c = document.createElement('canvas'); c.width = SW; c.height = SH; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(snow.cv, 0, 0); return { c, d: g.getImageData(0, 0, SW, SH).data }; };
  snow.draw(AT); const A = copy(); snow.draw(9.5); snow.draw(AT); const B = copy();
  let differ = 0; for (let i = 0; i < A.d.length; i += 4) if (A.d[i] !== B.d[i] || A.d[i + 1] !== B.d[i + 1] || A.d[i + 2] !== B.d[i + 2]) differ++;
  const total = SW * SH;

  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 19 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100), v = t - TWICE;
    backdrop(x, w, h, w * 0.5, h * 0.3);
    const one = 1 - win(v, 0, 0.8), two = win(v, 0.4, 1.2);
    if (one > 0.01) {
      // the code panel
      const cs = P ? U * 1.85 : U * 2.2, lh = cs * 1.55, pw = P ? w * 0.9 : w * 0.45, ph = lh * CODE.length + U * 6, px = P ? w * 0.05 : w * 0.04, py = P ? h * 0.42 : h * 0.22;
      x.save(); x.globalAlpha = one * win(t, 0, 0.6); x.fillStyle = 'rgba(8,16,25,0.9)'; rrect(x, px, py, pw, ph, U); x.fill(); x.strokeStyle = `rgba(${TEA},0.5)`; x.lineWidth = 1.5; x.stroke(); x.restore();
      text(x, 'lab/snowbird-page/scene.js (shortened)', px + U, py - U * 1.3, { size: U * 2, color: DIM, a: one, weight: 500, mono: true });
      const hot = t < 2.6 ? 0 : t < SET ? 2 + Math.floor((t - 2.6) / 0.6) % 8 : 1;
      CODE.forEach(([s, k], i) => {
        const y = py + U * 3 + i * lh + cs * 0.8, a = one * win(t, 0.3 + i * 0.12, 0.7 + i * 0.12);
        if (i === hot) { x.save(); x.globalAlpha = a * 0.9; x.fillStyle = `rgba(${AMB},0.16)`; x.fillRect(px + U * 0.4, y - cs * 1.05, pw - U * 0.8, lh); x.restore(); }
        text(x, s, px + U * 1.6, y, { size: cs, mono: true, weight: 500, color: k === 2 ? 'rgba(244,241,232,0.45)' : i === hot ? AMBER : k === 1 ? TEAL : INK, a });
      });
      // the frame it draws
      const fw = P ? w * 0.9 : w * 0.46, fh = fw * 9 / 16, fx = P ? w * 0.05 : w * 0.51, fy = P ? h * 0.1 : h * 0.22, st = shownT(t);
      framed(x, snow.draw(st), fx, fy, fw, fh, { a: one * win(t, 0.2, 0.8), r: U * 1.2 });
      const held = win(t, SET + 1.2, SET + 1.5);
      text(x, `t = ${st.toFixed(2)} s`, fx + fw - U * 1.4, fy - U * 1.4, { size: U * 2.8, align: 'right', weight: 800, mono: true, color: held > 0.5 ? AMBER : TEAL, a: one });
      text(x, 'the frame it draws, live', fx + U * 1.2, fy - U * 1.4, { size: U * 2.1, color: DIM, a: one * (1 - held), weight: 500 });
      text(x, 'second four, every time', fx + U * 1.2, fy - U * 1.4, { size: U * 2.1, color: AMBER, a: one * held, weight: 600 });
    }
    if (two > 0.01) {
      // the same second, drawn twice
      const fw = P ? w * 0.8 : w * 0.38, fh = fw * 9 / 16, cy = P ? h * 0.3 : h * 0.4, apart = 1 - win(v, 2, 4.2), gap = P ? 0 : U * 3;
      const ax = P ? (w - fw) / 2 : w / 2 - fw - gap / 2, bx = P ? (w - fw) / 2 : w / 2 + gap / 2, ay = P ? cy - fh - U * 2 : cy - fh / 2, by = P ? cy + U * 2 : cy - fh / 2;
      const mx = (w - fw) / 2, my = P ? cy - fh / 2 : cy - fh / 2;
      const A1 = [lerp(mx, ax, apart), lerp(my, ay, apart)], B1 = [lerp(mx, bx, apart), lerp(my, by, apart)];
      framed(x, A.c, A1[0], A1[1], fw, fh, { a: two, r: U * 1.2 });
      framed(x, B.c, B1[0], B1[1], fw, fh, { a: two * (0.55 + 0.45 * apart), r: U * 1.2, rgb: AMB });
      text(x, 'Second four, drawn once', A1[0] + U, A1[1] - U * 1.3, { size: U * 2.2, color: TEAL, a: two * apart, weight: 600 });
      text(x, 'Second four, drawn again', B1[0] + U, B1[1] + (P ? fh + U * 3.6 : -U * 1.3), { size: U * 2.2, color: AMBER, a: two * apart, weight: 600 });
      // the scan line
      const sc = win(v, 4.2, 6.4); if (sc > 0 && sc < 1) { const sx = mx + fw * sc; x.fillStyle = differ ? `rgba(255,107,94,0.9)` : `rgba(${TEA},0.95)`; x.fillRect(sx - U * 0.2, my - U, U * 0.4, fh + U * 2); glow(x, sx, my + fh / 2, differ ? '255,107,94' : TEA, 0.5, U * 2); }
      const res = win(v, 6.2, 6.9), ry = my + fh + U * 7;
      text(x, 'Pixels that differ', w / 2, ry, { size: U * 2.4, align: 'center', color: DIM, a: res, weight: 500 });
      text(x, `${fmt(differ)} of ${fmt(total)}`, w / 2, ry + U * 6.4, { size: U * 5.6, align: 'center', color: differ ? CORAL : TEAL, a: res, weight: 800 });
      text(x, 'compared on this device when the film loaded', w / 2, ry + U * 10, { size: U * 1.9, align: 'center', color: DIM, a: res, weight: 500 });
    }
  }
  return { render, dispose() { snow.dispose(); } };
}
