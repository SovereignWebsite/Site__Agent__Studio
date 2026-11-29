// Beat 6 of not-an-ai-video, "A change". Made: the previous beat's words, "about half a charge", sit on a drawn screen
// over the one line of code that says them. The line lights amber, one word is typed over ("about" becomes "roughly"),
// and only that word changes on the screen, letter by letter as it is typed; one quick sweep records it again and that
// side is still for good. Generated: a small coral data-centre wall wakes up, every frame it had made empties, and it
// makes them all again from zero while its meter climbs from nothing, still running when the beat ends. The code line is
// the idea of a one-line edit, not a real file (a small slate "an example" says so beside "Drawn by code"); the real
// precedent is commit d0dea64, a one-line fix to the player. Voice (v0.3): "Want to change one word on screen? We change
// one line, and record it again. A generated video is usually generated again."
// render(t) is a pure function of t, drawn flat on the scene's 2D canvas. A lab scene component (see ../harness.js).
// Apache-2.0. By c.productions-notai.
import { C, FONT, MONO } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-fix',
  title: 'A change',
  beat: 'Beat 6. Fix one word: change one line. On the made side one word and one line of code change and nothing else moves; on the generated side the whole wall lights up and makes every frame again from zero.',
  seconds: 7,
  sources: [
    { title: 'Commit d0dea64: a one-line fix to the player (the real precedent for a fix being one edited line)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/commit/d0dea64' },
  ],
};

// ---- Words and the code line (illustrative: the idea of a one-line edit) ----
const OLD = 'about', NEW = 'roughly', REST = 'half a charge';
const CODE = [['show: battery(0.5)', 0], ['say: "', 1], ['hold: 2', 0]]; // line 2 is the line that changes
const NUM0 = 11;

// ---- Timeline (seconds). Drawn elements step at 12 a second. ----
const FPS = 12, q = (t) => Math.floor(t * FPS + 1e-6), clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const TITLE_AT = 0.1, LIGHT_AT = 0.75, DEL_AT = 1.05, TYPE_AT = DEL_AT + OLD.length / FPS + 1 / FPS, DONE_AT = TYPE_AT + NEW.length / FPS;
const SWEEP_AT = DONE_AT + 2 / FPS, SWEEP_STEPS = 5;
const WAKE_AT = 2.35, EMPTY_AT = 2.45, REGEN_AT = 3.0, FRAMES = 24, PER_FRAME = 3 / FPS; // one frame every quarter second

function word(t) { // the word as typed so far, at step resolution
  const s = q(t);
  if (s < q(DEL_AT)) return OLD;
  if (s < q(TYPE_AT)) return OLD.slice(0, Math.max(0, OLD.length - (s - q(DEL_AT) + 1)));
  return NEW.slice(0, Math.min(NEW.length, s - q(TYPE_AT) + 1));
}
const typing = (t) => t >= DEL_AT && t < DONE_AT + 2 / FPS;

// Everything that matters sits between y 128 and 830 in portrait and above y 520 in landscape: the player's captions sit below.
function layout(w, h) {
  if (h >= w) {
    const s = w / 720, X = 48 * s, W = 624 * s;
    return { P: true, s,
      title: { x: w / 2, y: 176 * s, size: 44 * s, max: W, align: 'center' },
      made: { lx: X, ly: 216 * s, screen: { x: X, y: 230 * s, w: W, h: 168 * s }, code: { x: X, y: 412 * s, w: W, lh: 40 * s, size: 27 * s }, words: 64 * s, bw: 112 * s },
      gen: { lx: X, ly: 594 * s, wall: { x: X, y: 606 * s, w: W, h: 120 * s, n: 4 }, strip: { x: X, y: 740 * s, w: W, rows: 2, gap: 6 * s, fh: 24 * s }, meter: { x: X, y: 804 * s, w: W, h: 22 * s } } };
  }
  const s = h / 720, LX = 48 * s, LW = 560 * s, RX = 672 * s, RW = w - RX - 48 * s;
  return { P: false, s,
    title: { x: w / 2, y: 84 * s, size: 48 * s, max: w - 96 * s, align: 'center' },
    made: { lx: LX, ly: 140 * s, screen: { x: LX, y: 156 * s, w: LW, h: 200 * s }, code: { x: LX, y: 376 * s, w: LW, lh: 40 * s, size: 26 * s }, words: 60 * s, bw: 88 * s },
    gen: { lx: RX, ly: 140 * s, wall: { x: RX, y: 156 * s, w: RW, h: 200 * s, n: 4 }, strip: { x: RX, y: 376 * s, w: RW, rows: 2, gap: 8 * s, fh: 40 * s }, meter: { x: RX, y: 480 * s, w: RW, h: 32 * s } } };
}

const font = (px, weight = 700, mono = false) => `${weight} ${Math.round(px)}px ${mono ? MONO : FONT}`;
function rectPath(x, X, Y, W, H, f) { // trace an outline clockwise from the top-left; returns the tip
  const per = 2 * (W + H); let d = per * clamp(f); x.beginPath(); x.moveTo(X, Y);
  let px = X, py = Y;
  for (const [dx, dy] of [[W, 0], [0, H], [-W, 0], [0, -H]]) { const len = Math.abs(dx + dy), k = Math.min(1, d / len); px += dx * k; py += dy * k; x.lineTo(px, py); d -= len; if (d <= 0) break; }
  return [px, py];
}
function cursor(x, X, Y, s) { // the small ink pointer the film draws with
  x.save(); x.translate(X, Y); x.fillStyle = C.ink; x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath();
  x.moveTo(0, 0); x.lineTo(0, 17 * s); x.lineTo(4.5 * s, 12.5 * s); x.lineTo(8 * s, 19 * s); x.lineTo(10.5 * s, 18 * s); x.lineTo(7.5 * s, 11.5 * s); x.lineTo(13 * s, 11.5 * s); x.closePath(); x.stroke(); x.fill(); x.restore();
}
const hash = (a, b) => { let v = Math.imul(a * 374761393 + b * 668265263, 1274126177); v ^= v >>> 13; v = Math.imul(v, 1103515245); return ((v ^ (v >>> 16)) >>> 0) / 4294967296; };

export async function create({ canvas, reduced }) {
  const x = canvas.getContext('2d');

  function made(M, t, s) {
    const lw = 3 * s, S = M.screen, K = M.code;
    x.fillStyle = C.ink; x.font = font(24 * s, 700); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText('Drawn by code', M.lx, M.ly);
    { const lw0 = x.measureText('Drawn by code').width; x.fillStyle = C.slate; x.font = font(24 * s, 500); x.fillText('an example', M.lx + lw0 + 16 * s, M.ly); } // the edit shown is illustrative
    // The screen: a half battery (from the beat before) and the words, the changing word alone on its line.
    x.fillStyle = C.ground; x.fillRect(S.x, S.y, S.w, S.h);
    const bx = S.x + 32 * s, bw = M.bw, bh = M.bw * 0.57, by = S.y + (S.h - bh) / 2;
    x.fillStyle = C.amber; x.fillRect(bx, by, bw / 2, bh);
    x.strokeStyle = C.ink; x.lineWidth = lw; x.strokeRect(bx, by, bw, bh); x.fillStyle = C.ink; x.fillRect(bx + bw, by + bh * 0.32, 8 * s, bh * 0.36);
    const tx = bx + bw + 40 * s, wd = word(t);
    let ws = M.words; x.font = font(ws, 800); const room = S.x + S.w - 28 * s - tx, need = Math.max(x.measureText(REST).width, x.measureText(NEW).width + 24 * s);
    if (need > room) ws *= room / need; x.font = font(ws, 800); const yy1 = S.y + S.h / 2 - ws * 0.12, yy2 = S.y + S.h / 2 + ws * 1.0;
    if (t >= LIGHT_AT) { // amber marker behind the one word, wiping in, then as wide as the word
      const ms = q(t) - q(LIGHT_AT), full = x.measureText(wd || ' ').width + 24 * s, mw = full * Math.min(1, (ms + 1) / 3);
      x.fillStyle = C.amber; x.fillRect(tx - 12 * s, yy1 - ws * 0.82, mw, ws * 1.0);
    }
    x.fillStyle = C.ink; x.fillText(wd, tx, yy1); x.fillText(REST, tx, yy2);
    if (typing(t) && (q(t) % 4 < 3)) { const cx = tx + x.measureText(wd).width + 3 * s; x.fillRect(cx, yy1 - ws * 0.74, 4 * s, ws * 0.84); }
    // Record it again: one quick thin ink bar along the foot of the screen, done in five steps, then gone.
    const sw = q(t) - q(SWEEP_AT);
    if (sw >= 0 && sw < SWEEP_STEPS + 2) { x.fillStyle = C.ink; x.fillRect(S.x, S.y + S.h - 10 * s, S.w * Math.min(1, (sw + 1) / SWEEP_STEPS), 10 * s); }
    x.strokeStyle = C.ink; x.lineWidth = lw; x.strokeRect(S.x, S.y, S.w, S.h);

    // The code: three lines; only the middle one lights and changes.
    const top = K.y, Hc = K.lh * CODE.length + 20 * s;
    x.fillStyle = C.ground; x.fillRect(K.x, top, K.w, Hc);
    const gut = 64 * s;
    CODE.forEach(([str, live], i) => {
      const by0 = top + 10 * s + i * K.lh, base = by0 + K.lh * 0.7;
      if (live && t >= LIGHT_AT) { const ls = q(t) - q(LIGHT_AT), f = Math.min(1, (ls + 1) / 3); x.fillStyle = C.amber; x.fillRect(K.x + 4 * s, by0, (K.w - 8 * s) * f, K.lh); }
      x.font = font(K.size * 0.9, 500, true); x.fillStyle = live && t >= LIGHT_AT ? C.ink : C.slate; x.textAlign = 'right'; x.fillText(String(NUM0 + i), K.x + gut - 16 * s, base);
      x.textAlign = 'left'; x.font = font(K.size, live ? 700 : 500, true); x.fillStyle = live ? C.ink : C.slate;
      if (!live) { x.fillText(str, K.x + gut, base); return; }
      const line = `${str}${word(t)} ${REST}"`; x.fillText(line, K.x + gut, base);
      const caretX = K.x + gut + x.measureText(str + word(t)).width;
      if (typing(t) && (q(t) % 4 < 3)) { x.fillStyle = C.ink; x.fillRect(caretX + 1 * s, by0 + 7 * s, 3 * s, K.lh - 14 * s); }
      // the pointer arrives at the word just before the line lights, and leaves when it is typed
      const ps = q(t), arrive = q(LIGHT_AT) - 3;
      if (ps >= arrive && t < DONE_AT + 3 / FPS) { const k = Math.min(1, (ps - arrive + 1) / 3); cursor(x, caretX + (1 - k) * 160 * s, by0 + K.lh * 0.55 + (1 - k) * 90 * s, s); }
    });
    x.strokeStyle = C.ink; x.lineWidth = lw; x.strokeRect(K.x, top, K.w, Hc);
    x.strokeStyle = C.grid; x.lineWidth = 1.5 * s; x.beginPath(); x.moveTo(K.x + gut - 6 * s, top + 3 * s); x.lineTo(K.x + gut - 6 * s, top + Hc - 3 * s); x.stroke();
  }

  function generated(G, t, s) {
    const lw = 3 * s, W = G.wall, st = q(t);
    x.fillStyle = C.coral; x.font = font(24 * s, 700); x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText('Generated', G.lx, G.ly);
    // The wall: racks of units, each unit with a row of lights. Dark until the change, then all of it works again.
    const gap = 16 * s, rw = (W.w - gap * (W.n - 1)) / W.n, units = 6, uh = (W.h - 16 * s) / units;
    const wake = st - q(WAKE_AT);
    for (let r = 0; r < W.n; r++) {
      const rx = W.x + r * (rw + gap);
      x.fillStyle = C.ground; x.fillRect(rx, W.y, rw, W.h);
      for (let u = 0; u < units; u++) {
        const uy = W.y + 8 * s + u * uh, on = wake >= r + (units - 1 - u) * 0.5; // the wall lights from the bottom up, rack by rack
        x.strokeStyle = on ? C.coral : C.ink; x.lineWidth = 2 * s; x.strokeRect(rx + 8 * s, uy + 3 * s, rw - 16 * s, uh - 6 * s);
        const nL = 4, ls = 10 * s;
        for (let k = 0; k < nL; k++) {
          const lx = rx + 16 * s + k * (ls + 6 * s), ly = uy + uh / 2 - ls / 2;
          const lit = on && hash(st, r * 97 + u * 13 + k) < 0.62;
          if (lit) { x.fillStyle = C.coral; x.fillRect(lx, ly, ls, ls); } else { x.strokeStyle = C.ink; x.lineWidth = 1.5 * s; x.strokeRect(lx, ly, ls, ls); }
        }
        // a vent slot at the right of each unit, coral while it works
        const vx = rx + rw - 16 * s - 22 * s; x.fillStyle = on ? C.coral : C.ink; x.fillRect(vx, uy + uh / 2 - 2 * s, 22 * s, 4 * s);
      }
      x.strokeStyle = C.ink; x.lineWidth = lw; x.strokeRect(rx, W.y, rw, W.h);
    }
    // The frames it made, two rows of twelve. Full before the change; all emptied; made again one at a time.
    const R = G.strip, perRow = FRAMES / R.rows, fw = (R.w - R.gap * (perRow - 1)) / perRow;
    const emptied = st < q(EMPTY_AT) ? 0 : Math.min(FRAMES, (st - q(EMPTY_AT) + 1) * 6); // they clear in four steps, last first
    const made = t < REGEN_AT ? 0 : Math.min(FRAMES, Math.floor((st - q(REGEN_AT)) / (PER_FRAME * FPS)) + 1);
    const nextAt = st - q(REGEN_AT) - (made - 1) * PER_FRAME * FPS; // steps into the frame being made
    for (let i = 0; i < FRAMES; i++) {
      const fx = R.x + (i % perRow) * (fw + R.gap), fy = R.y + Math.floor(i / perRow) * (R.fh + R.gap);
      const full = st < q(EMPTY_AT) ? true : (i >= FRAMES - emptied ? false : true) && t < REGEN_AT;
      const remade = t >= REGEN_AT && i < made;
      if (full || remade) {
        x.fillStyle = C.coral; x.fillRect(fx, fy, fw, R.fh);
        if (remade && i === made - 1 && nextAt < 2) { x.fillStyle = C.ground; x.fillRect(fx, fy, fw, R.fh * (nextAt === 0 ? 0.66 : 0.33)); }
        else { x.fillStyle = C.ground; x.fillRect(fx + fw * 0.22, fy + R.fh * 0.26, fw * 0.5, R.fh * 0.16); x.fillRect(fx + fw * 0.22, fy + R.fh * 0.56, fw * 0.62, R.fh * 0.16); } // the same picture again
        x.strokeStyle = C.coral; x.lineWidth = lw; x.strokeRect(fx, fy, fw, R.fh);
      } else { x.strokeStyle = C.coral; x.lineWidth = 2 * s; x.setLineDash([6 * s, 5 * s]); x.strokeRect(fx, fy, fw, R.fh); x.setLineDash([]); }
    }
    // The meter: full from the last time, drops to nothing, then climbs again with every frame made.
    const M = G.meter, k = st < q(EMPTY_AT) ? 1 : t < REGEN_AT ? Math.max(0, 1 - (st - q(EMPTY_AT) + 1) / 4) : made / FRAMES;
    x.fillStyle = C.coral; x.fillRect(M.x, M.y, M.w * k, M.h);
    x.strokeStyle = C.ink; x.lineWidth = lw; x.strokeRect(M.x, M.y, M.w, M.h);
    // the restart mark beside the label: a coral loop arrow, drawn in as everything empties, turning while it works
    if (st >= q(EMPTY_AT)) {
      const f = Math.min(1, (st - q(EMPTY_AT) + 1) / 4), r0 = 20 * s, cx = W.x + W.w - r0 - 6 * s, cy = G.ly - 14 * s;
      const a0 = (st - q(EMPTY_AT)) * Math.PI / 6, a1 = a0 + f * Math.PI * 1.6;
      x.strokeStyle = C.coral; x.lineWidth = lw; x.beginPath(); x.arc(cx, cy, r0, a0, a1); x.stroke();
      if (f >= 1) { const hx = cx + r0 * Math.cos(a1), hy = cy + r0 * Math.sin(a1), tg = a1 + Math.PI / 2, hs = 11 * s;
        x.fillStyle = C.coral; x.beginPath(); x.moveTo(hx + Math.cos(tg) * hs, hy + Math.sin(tg) * hs);
        x.lineTo(hx + Math.cos(tg + 2.3) * hs, hy + Math.sin(tg + 2.3) * hs); x.lineTo(hx + Math.cos(tg - 2.3) * hs, hy + Math.sin(tg - 2.3) * hs); x.closePath(); x.fill(); }
    }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    if (canvas.width !== w) canvas.width = w; if (canvas.height !== h) canvas.height = h;
    const L = layout(w, h), s = L.s;
    x.setTransform(1, 0, 0, 1, 0, 0); x.setLineDash([]); x.globalAlpha = 1;
    x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    // the faint construction grid (decorative), 32 px squares on the 8 px grid
    x.strokeStyle = C.grid; x.lineWidth = 1; x.globalAlpha = 0.45; x.beginPath();
    for (let gx = 0; gx <= w; gx += 32 * s) { x.moveTo(Math.round(gx) + 0.5, 0); x.lineTo(Math.round(gx) + 0.5, h); }
    for (let gy = 0; gy <= h; gy += 32 * s) { x.moveTo(0, Math.round(gy) + 0.5); x.lineTo(w, Math.round(gy) + 0.5); }
    x.stroke(); x.globalAlpha = 1;
    // The line on screen, word by word.
    const T = L.title, line = 'Fix one word: change one line', words = line.split(' ');
    const n = t < TITLE_AT ? 0 : Math.min(words.length, q(t) - q(TITLE_AT) + 1);
    x.font = font(T.size, 800); let size = T.size; const full = x.measureText(line).width; if (full > T.max) { size = T.size * T.max / full; x.font = font(size, 800); }
    x.fillStyle = C.ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.fillText(words.slice(0, n).join(' '), T.x - Math.min(full, T.max) / 2, T.y);
    made(L.made, t, s);
    generated(L.gen, t, s);
  }
  return { render, dispose() {} };
}
