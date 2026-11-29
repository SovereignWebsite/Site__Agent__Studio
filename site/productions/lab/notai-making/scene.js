// Beat 4 of not-an-ai-video, "The making". 0 to 8 s: one card per version draws itself into a grid of 3 rows by 11
// (outline traced by a small cursor, snapping down the 8 px grid, then filled), paced and accelerating, while the clock
// counts up the minutes of film made; it only ever counts up. 8 to 11 s: every version not kept empties to a dashed
// outline, and a second number, the minutes kept, appears beside the first. 11 to 15 s: the one thing not counted yet,
// in a dashed box like the empty cards. Each card shows only its version label. Every number is computed from ./data.js.
// render(t) is a pure function of t; the picture is drawn flat on a 2D canvas and shown through WebGL. A lab scene
// component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT } from '../notai-style/tokens.js';
import { VERSIONS } from './data.js';

export const meta = {
  id: 'notai-making',
  title: 'The making',
  beat: 'Beat 4: 33 versions draw themselves into a grid as the clock counts up to 63 minutes of film made; all but 11 minutes empty out, and 11 minutes kept appears beside it; the AI that wrote the code, the script and the reviews is not counted yet.',
  seconds: 15,
  sources: [
    { title: 'Site__Agent__Studio, site/productions/*/v*/scenes.json (read 29 November 2026)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions' },
  ],
};

// The numbers, all from data.js.
const N = VERSIONS.length, COLS = 11, ROWS = Math.ceil(N / COLS);
const MADE_S = VERSIONS.reduce((a, v) => a + v.seconds, 0), KEPT_S = VERSIONS.filter((v) => v.kept).reduce((a, v) => a + v.seconds, 0);
const MADE_MIN = Math.round(MADE_S / 60), KEPT_MIN = Math.round(KEPT_S / 60);
const LINE = `${N} versions · ${MADE_MIN} min made · ${KEPT_MIN} kept`;
const BOX_WORDS = 'Not counted yet: the AI that wrote the code, the script and the reviews.';
const BOX_LINES = ['Not counted yet:', 'the AI that wrote', 'the code, the script', 'and the reviews.']; // BOX_WORDS, broken to fit
if (BOX_LINES.join(' ') !== BOX_WORDS) throw new Error('the box lines do not spell BOX_WORDS');

// The timeline (seconds). Drawn elements step at 12 a second; FPS quantises them.
const ease = (u) => u * u * (3 - 2 * u), FPS = 12, q = (x) => Math.floor(x * FPS) / FPS, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const TRACE = 5 / FPS, FILL = 2 / FPS, LAND = TRACE + FILL;
const START = VERSIONS.map((_, i) => 0.15 + 7.25 * Math.pow(i / (N - 1), 0.6)); // accelerating, the last card landed by 8 s
const DROPPED = VERSIONS.map((v, i) => (v.kept ? null : i)).filter((i) => i !== null);
const EMPTY = new Array(N).fill(Infinity); DROPPED.forEach((i, j) => { EMPTY[i] = 8.1 + j * (1.6 / (DROPPED.length - 1)); });
const KEPT_AT = 9.9, LINE_AT = 10.2, VEIL_AT = 11.0, BOX_AT = 11.05;

function layout(w, h) {
  const P = h >= w;
  if (P) { // everything between y 128 and 830: the player's label sits above, its captions below
    const s = w / 720, gx = 24 * s, gw = 672 * s, gap = 6 * s, cw = (gw - gap * (COLS - 1)) / COLS, ch = 124 * s, rg = 10 * s, gy = 372 * s;
    return { P, s, gx, gy, cw, ch, gap, rg, made: { x: w / 2, y: 240 * s, big: 120 * s }, kept: { x: w / 2, y: 344 * s, big: 96 * s }, word: 'right', line: { x: w / 2, y: 812 * s },
      box: { x: gx - 8 * s, y: gy - 8 * s, w: gw + 16 * s, h: 3 * ch + 2 * rg + 16 * s, size: 76 * s, lines: BOX_LINES } };
  }
  const s = h / 720, gx = 504 * s, gw = w - gx - 40 * s, gap = 6 * s, cw = (gw - gap * (COLS - 1)) / COLS, ch = 128 * s, rg = 10 * s, gy = 64 * s; // everything above y 520
  return { P, s, gx, gy, cw, ch, gap, rg, made: { x: 48 * s, y: 168 * s, big: 120 * s }, kept: { x: 48 * s, y: 352 * s, big: 120 * s }, word: 'below', line: { x: gx + gw / 2, y: 508 * s },
    box: { x: gx - 8 * s, y: gy - 8 * s, w: gw + 16 * s, h: 3 * ch + 2 * rg + 16 * s, size: 76 * s, lines: BOX_LINES } };
}

// Flat drawing helpers.
function rectPath(x, X, Y, W, H, f) { // trace the outline clockwise from the top-left; returns the tip
  const per = 2 * (W + H); let d = per * clamp(f); x.beginPath(); x.moveTo(X, Y);
  const legs = [[W, 0], [0, H], [-W, 0], [0, -H]]; let px = X, py = Y;
  for (const [dx, dy] of legs) { const len = Math.abs(dx + dy), k = Math.min(1, d / len); px += dx * k; py += dy * k; x.lineTo(px, py); d -= len; if (d <= 0) break; }
  return [px, py];
}
function cursor(x, X, Y, s) { // a small ink pointer at the tip of the stroke
  x.save(); x.translate(X, Y); x.fillStyle = C.ink; x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath();
  x.moveTo(0, 0); x.lineTo(0, 17 * s); x.lineTo(4.5 * s, 12.5 * s); x.lineTo(8 * s, 19 * s); x.lineTo(10.5 * s, 18 * s); x.lineTo(7.5 * s, 11.5 * s); x.lineTo(13 * s, 11.5 * s); x.closePath(); x.stroke(); x.fill(); x.restore();
}
function font(px, weight = 700) { return `${weight} ${Math.round(px)}px ${FONT}`; }
function fitFont(x, str, px, max, weight) { x.font = font(px, weight); const w = x.measureText(str).width; if (w > max) x.font = font(px * max / w, weight); }

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.outputColorSpace = THREE.SRGBColorSpace;
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), geo = new THREE.PlaneGeometry(2, 2), mat = new THREE.MeshBasicMaterial({ map: tex });
  scene.add(new THREE.Mesh(geo, mat));

  function draw(t, w, h) {
    const L = layout(w, h), s = L.s;
    x.setTransform(1, 0, 0, 1, 0, 0); x.setLineDash([]); x.globalAlpha = 1;
    x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    // The faint construction grid under everything (decorative), 32 px squares on the 8 px grid.
    x.strokeStyle = C.grid; x.lineWidth = 1; x.globalAlpha = 0.45; x.beginPath();
    for (let gx = 0; gx <= w; gx += 32 * s) { x.moveTo(Math.round(gx) + 0.5, 0); x.lineTo(Math.round(gx) + 0.5, h); }
    for (let gy = 0; gy <= h; gy += 32 * s) { x.moveTo(0, Math.round(gy) + 0.5); x.lineTo(w, Math.round(gy) + 0.5); }
    x.stroke(); x.globalAlpha = 1;

    // Construction lines first: the 33 empty slots, so the count reads as a shape before a card lands.
    const tq = q(t), lw = 3 * s;
    x.strokeStyle = C.grid; x.lineWidth = 1.5 * s;
    for (let i = 0; i < N; i++) { const col = i % COLS, row = Math.floor(i / COLS); x.strokeRect(L.gx + col * (L.cw + L.gap), L.gy + row * (L.ch + L.rg), L.cw, L.ch); }
    // The cards.
    VERSIONS.forEach((v, i) => {
      const a = tq - START[i]; if (a < 0) return;
      const col = i % COLS, row = Math.floor(i / COLS), cx = L.gx + col * (L.cw + L.gap), cy0 = L.gy + row * (L.ch + L.rg);
      const step = Math.floor(a * FPS + 1e-6), drop = Math.max(0, 3 - step) * 8 * s, cy = cy0 - drop; // falls 24 px in three grid snaps
      const empty = tq >= EMPTY[i], emptyStep = Math.floor((tq - EMPTY[i]) * FPS + 1e-6);
      if (a < TRACE) { // outline being drawn
        x.strokeStyle = C.ink; x.lineWidth = lw; x.lineJoin = 'miter';
        const [px, py] = rectPath(x, cx, cy, L.cw, L.ch, (step + 1) / 5); x.stroke(); cursor(x, px, py, s); return;
      }
      const fillF = a < LAND ? (step - 4) / 2 : 1; // fills from the bottom up in two steps
      if (!empty || emptyStep < 2) { x.fillStyle = C.amber; const fh = L.ch * (empty ? (emptyStep === 0 ? 0.5 : 0) : fillF); x.fillRect(cx, cy + L.ch - fh, L.cw, fh); }
      x.strokeStyle = C.ink; x.lineWidth = empty && emptyStep >= 1 ? 2 * s : lw;
      if (empty && emptyStep >= 1) x.setLineDash([7 * s, 6 * s]);
      x.strokeRect(cx, cy, L.cw, L.ch); x.setLineDash([]);
      if (a >= LAND && !(empty && emptyStep >= 1)) { // the version label only, set like a book spine
        x.save(); x.translate(cx + L.cw / 2 + 9 * s, cy + L.ch - 10 * s); x.rotate(-Math.PI / 2); x.fillStyle = C.ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
        const [ver, kind] = v.version.split('-'); // "v0.5-vertical": the format on a second, lighter line
        fitFont(x, ver, 26 * s, L.ch - 20 * s, 800); x.fillText(ver, 0, kind ? -6 * s : 0);
        if (kind) { fitFont(x, kind, 18 * s, L.ch - 20 * s, 500); x.fillText(kind, 0, 14 * s); }
        x.restore();
      }
    });

    // A big number with its word: beside it (portrait) or under it (landscape); "kept" on an amber marker that wipes in.
    function figure(F, num, word, marker, wordStep) {
      x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = font(F.big, 800); const nw = x.measureText(num).width;
      x.font = font(52 * s, 800); const ww = x.measureText(word).width + (marker ? 28 * s : 0);
      let X = F.x, WX, WY;
      if (L.word === 'right') { X = F.x - (nw + 20 * s + ww) / 2; WX = X + nw + 20 * s; WY = F.y - 6 * s; }
      else { WX = X + 4 * s; WY = F.y + 72 * s; }
      x.fillStyle = C.ink; x.font = font(F.big, 800); x.fillText(num, X, F.y);
      if (marker) { x.fillStyle = C.amber; x.fillRect(WX, WY - 50 * s, ww * Math.min(1, (wordStep + 1) / 3), 66 * s); }
      if (wordStep >= (marker ? 3 : 0)) { x.fillStyle = C.ink; x.font = font(52 * s, 800); x.fillText(word, WX + (marker ? 14 * s : 0), WY); }
    }
    // The clock: minutes made, counted up as each card lands. It never counts down.
    let sec = 0; VERSIONS.forEach((v, i) => { if (tq >= START[i] + LAND) sec += v.seconds; });
    figure(L.made, `${Math.round(sec / 60)} min`, 'made', false, 0);
    // Once the dropped versions have emptied: the minutes kept, a separate number.
    if (tq >= KEPT_AT) figure(L.kept, `${KEPT_MIN} min`, 'kept', true, Math.floor((tq - KEPT_AT) * FPS + 1e-6));
    // At 11 s the cards and numbers step back so the box can be read.
    if (tq >= VEIL_AT) { x.globalAlpha = Math.min(1, (Math.floor((tq - VEIL_AT) * FPS) + 1) / 3) * 0.55; x.fillStyle = C.ground; x.fillRect(0, 0, w, h); x.globalAlpha = 1; }

    // The summary line, word by word; drawn over the veil so it stays with the box.
    if (tq >= LINE_AT) {
      const words = LINE.split(' '), n = Math.min(words.length, Math.floor((tq - LINE_AT) * FPS) + 1);
      x.font = font(32 * s, 700); const full = x.measureText(LINE).width; x.fillStyle = C.ink; x.textAlign = 'left';
      x.fillText(words.slice(0, n).join(' '), L.line.x - full / 2, L.line.y);
    }
    // The last line: what is not counted yet, in an empty dashed box like the versions that were dropped.
    if (tq >= BOX_AT) {
      const B = L.box, bs = Math.floor((tq - BOX_AT) * FPS + 1e-6), f = Math.min(1, (bs + 1) / 6);
      x.fillStyle = C.ground; x.fillRect(B.x, B.y, B.w, B.h);
      x.strokeStyle = C.ink; x.lineWidth = lw; x.setLineDash([14 * s, 10 * s]); const [px, py] = rectPath(x, B.x, B.y, B.w, B.h, f); x.stroke(); x.setLineDash([]);
      if (f < 1) cursor(x, px, py, s);
      const words = BOX_WORDS.split(' '), shown = bs >= 6 ? Math.min(words.length, (bs - 6) + 1) : 0;
      x.font = font(B.size, 800); const widest = Math.max(...B.lines.map((ln) => x.measureText(ln).width));
      const fs = Math.max(48 * s, Math.min(B.size, B.size * (B.w - 88 * s) / widest)); x.font = font(fs, 800); x.fillStyle = C.ink; x.textAlign = 'left';
      const lh = fs * 1.18, top = B.y + (B.h - lh * B.lines.length) / 2 + fs * 0.86; let used = 0;
      B.lines.forEach((ln, j) => {
        const ws = ln.split(' '), k = clamp(shown - used, 0, ws.length); used += ws.length; if (!k) return;
        x.fillText(ws.slice(0, k).join(' '), B.x + 44 * s, top + j * lh);
      });
    }
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; tex.dispose(); }
    renderer.setSize(w, h, false); draw(t, w, h); tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
