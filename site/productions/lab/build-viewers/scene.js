// Every viewer draws their own. A row of phones, each playing Dinis Cruz's own iPad recording (Record and send) of one of our published films (three
// seconds cut from the MP4s in the video vault 5q2erx8p, kept here as small sheets of frames at 10 a second, so the scene
// stays a pure function of t), each labelled with the film it shows. Above them a server, dark: nothing renders the film
// for anyone. Shown as what they are: recordings, labelled as such.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-build.
import { ctx2d, backdrop, text, glow, rrect, win, clamp, INK, DIM, AMBER, TEAL, AMB, TEA } from '../build-kit/kit.js';

export const meta = {
  id: 'build-viewers',
  title: 'Every viewer draws their own',
  beat: 'Phones each play our real films, drawn on the device; the server above them stays dark.',
  seconds: 10,
  sources: [
    { title: 'The story of Agile (recording of v0.6-vertical)', url: 'https://studio.agents.sovereignweb.site/productions/agile-history/' },
    { title: 'How we refresh a session (recording of v0.8)', url: 'https://studio.agents.sovereignweb.site/productions/session-refresh/' },
  ],
};
const CLIPS = [
  { file: 'agile-page', film: 'The story of Agile' },
  { file: 'refresh-files', film: 'How we refresh a session' },
  { file: 'refresh-library', film: 'How we refresh a session' },
];
const FPS = 10, N = 30, COLS = 6, FW = 144, FH = 256;

export async function create({ canvas, reduced }) {
  const get = ctx2d(canvas);
  const sheets = await Promise.all(CLIPS.map((c) => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('clip ' + c.file)); im.src = new URL(`./clips/${c.file}.jpg`, import.meta.url).href; })));
  function render(time, w, h) {
    const x = get(w, h), t = reduced ? 8 : clamp(time, 0, meta.seconds), P = h > w, U = Math.min(w, h) / (P ? 80 : 100);
    backdrop(x, w, h, w * 0.5, h * 0.2);
    // the server, dark
    const sw = P ? w * 0.34 : w * 0.16, sh = sw * 0.42, sx = (w - sw) / 2, sy = P ? h * 0.07 : h * 0.08, sa = win(t, 0.2, 0.8);
    x.save(); x.globalAlpha = sa; x.fillStyle = '#0a121c'; rrect(x, sx, sy, sw, sh, U * 0.6); x.fill(); x.strokeStyle = 'rgba(244,241,232,0.25)'; x.lineWidth = 1.5; x.stroke();
    for (let r = 0; r < 3; r++) { x.fillStyle = 'rgba(244,241,232,0.08)'; x.fillRect(sx + sw * 0.06, sy + sh * (0.12 + r * 0.29), sw * 0.88, sh * 0.2); x.fillStyle = 'rgba(244,241,232,0.18)'; x.beginPath(); x.arc(sx + sw * 0.86, sy + sh * (0.22 + r * 0.29), U * 0.45, 0, 7); x.fill(); }
    x.restore();
    text(x, 'Server drawing the film: none', w / 2, sy + sh + U * 4, { size: U * 2.4, align: 'center', color: DIM, a: sa, weight: 600 });
    // the phones
    const n = P ? 3 : 5, rows = P ? 2 : 1, ph = P ? h * 0.25 : h * 0.44, pw = ph * 9 / 16, gap = P ? (w - 3 * pw) / 4 : (w - n * pw) / (n + 1), top = P ? h * 0.24 : h * 0.3;
    let k = 0;
    for (let r = 0; r < rows; r++) for (let i = 0; i < n; i++, k++) {
      const px = gap + i * (pw + gap), py = top + r * (ph + U * 9), a = win(t, 0.6 + k * 0.18, 1.2 + k * 0.18), c = k % CLIPS.length;
      if (a <= 0.01) continue;
      const f = Math.floor((t * FPS + k * 7) % N), im = sheets[c];
      x.save(); x.globalAlpha = a; x.fillStyle = '#05090f'; rrect(x, px - U * 0.7, py - U * 0.7, pw + U * 1.4, ph + U * 1.4, pw * 0.12); x.fill();
      rrect(x, px, py, pw, ph, pw * 0.09); x.clip(); x.drawImage(im, (f % COLS) * FW, Math.floor(f / COLS) * FH, FW, FH, px, py, pw, ph); x.restore();
      glow(x, px + pw / 2, py + ph + U * 0.6, TEA, 0.25 * a, U * 1.2);
      text(x, CLIPS[c].film, px + pw / 2, py + ph + U * 3.6, { size: U * 1.7, align: 'center', color: INK, a, weight: 600 });
    }
    const cy2 = P ? top + 2 * ph + U * 17.5 : top + ph + U * 10, ca = win(t, 2.5, 3.2);
    text(x, 'Recorded on an iPad by Dinis Cruz.', w / 2, cy2, { size: U * 2.1, align: 'center', color: TEAL, a: ca, weight: 600 });
    text(x, 'On the site, each device draws the film itself.', w / 2, cy2 + U * 3.2, { size: U * 2.1, align: 'center', color: TEAL, a: ca, weight: 600 });
  }
  return { render, dispose() {} };
}
