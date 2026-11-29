// Beat 4 of not-an-ai-video, "The making". 0 to 11 s: one card per version draws itself into a grid of 3 rows by 11
// (outline traced by a small cursor, snapping down the 8 px grid, then filled), paced and accelerating, while the clock
// counts the minutes of film made. 11 to 15 s: every version not kept empties to a dashed outline and the clock counts
// back down to the minutes kept. 15 to 19 s: a coral meter fills one segment per version (width = that version's
// seconds) to the energy a video model would have used for all of it. 19 to 22 s: the one thing not counted, in a dashed
// box like the empty cards. Every number is computed from ./data.js. render(t) is a pure function of t; the picture is
// drawn flat on a 2D canvas and shown through WebGL. A lab scene component (see ../harness.js). Apache-2.0.
// By c.productions-notai.
import { C, FONT } from '../notai-style/tokens.js';
import { VERSIONS, WH_PER_CLIP, CLIP_SECONDS } from './data.js';

export const meta = {
  id: 'notai-making',
  title: 'The making',
  beat: 'Beat 4: 33 versions draw themselves into a grid as the clock counts 63 minutes of film; all but 11 minutes empty out; a video model would have used about 76 kWh; the AI that wrote the code is not counted yet.',
  seconds: 22,
  sources: [
    { title: 'Site__Agent__Studio, site/productions/*/v*/scenes.json (read 29 November 2026)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions' },
    { title: 'Hugging Face, How Much Power does a SOTA Open Video Model Use?', url: 'https://huggingface.co/blog/jdelavande/text-to-video-energy-cost' },
  ],
};

// The numbers, all from data.js.
const N = VERSIONS.length, COLS = 11, ROWS = Math.ceil(N / COLS);
const MADE_S = VERSIONS.reduce((a, v) => a + v.seconds, 0), KEPT_S = VERSIONS.filter((v) => v.kept).reduce((a, v) => a + v.seconds, 0);
const MADE_MIN = Math.round(MADE_S / 60), KEPT_MIN = Math.round(KEPT_S / 60), WH_PER_S = WH_PER_CLIP / CLIP_SECONDS;
const KWH = Math.round(MADE_S * WH_PER_S / 1000);
const LINE = `${N} versions · ${MADE_MIN} min made · ${KEPT_MIN} kept`;

// The timeline (seconds). Drawn elements step at 12 a second; FPS quantises them.
const ease = (u) => u * u * (3 - 2 * u), FPS = 12, q = (x) => Math.floor(x * FPS) / FPS, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const TRACE = 5 / FPS, FILL = 2 / FPS, LAND = TRACE + FILL;
const START = VERSIONS.map((_, i) => 0.15 + 9.75 * Math.pow(i / (N - 1), 0.6)); // accelerating: 1.2 s apart at first, 0.2 s at the end
const DROPPED = VERSIONS.map((v, i) => (v.kept ? null : i)).filter((i) => i !== null);
const EMPTY = new Array(N).fill(Infinity); DROPPED.forEach((i, j) => { EMPTY[i] = 11.2 + j * (2.1 / (DROPPED.length - 1)); });
const KEPT_AT = 13.55, LINE_AT = 13.9, METER_AT = 15.0, SEG_AT = 15.5, SEG = (k) => SEG_AT + k / FPS, SEG_END = SEG(N - 1) + 1 / FPS;
const VEIL_AT = 19.0, BOX_AT = 19.1;
const CUM = []; VERSIONS.reduce((a, v, i) => (CUM[i] = a + v.seconds), 0);

function layout(w, h) {
  const P = h >= w;
  if (P) {
    const s = w / 720, gx = 24 * s, gw = 672 * s, gap = 6 * s, cw = (gw - gap * (COLS - 1)) / COLS, ch = 140 * s, rg = 10 * s, gy = 244 * s; // everything above y 900: the player's captions sit below
    return { P, s, gx, gy, cw, ch, gap, rg, lift: 96 * s, clock: { x: w / 2, y: 224 * s, align: 'center' }, line: { x: w / 2, y: 722 * s },
      meter: { x: 24 * s, y: 744 * s, w: 672 * s, h: 44 * s }, label: { x: 24 * s, y: 818 * s, lines: ['If a video model made these:'], gap: 0, est: 46 * s },
      box: { x: gx - 8 * s, y: gy - 8 * s, w: gw + 16 * s, h: 3 * ch + 2 * rg + 16 * s, size: 76 * s, lines: ['Not counted yet:', 'the AI that', 'wrote the code.'] } };
  }
  const s = h / 720, gx = 504 * s, gw = w - gx - 40 * s, gap = 6 * s, cw = (gw - gap * (COLS - 1)) / COLS, ch = 128 * s, rg = 10 * s, gy = 64 * s; // everything above y 520
  return { P, s, gx, gy, cw, ch, gap, rg, lift: 0, clock: { x: 48 * s, y: 176 * s, align: 'left' }, line: { x: gx + gw / 2, y: 508 * s },
    meter: { x: 48 * s, y: 288 * s, w: 400 * s, h: 44 * s }, label: { x: 48 * s, y: 368 * s, lines: ['If a video model', 'made these:'], gap: 36 * s, est: 40 * s },
    box: { x: gx - 8 * s, y: gy - 8 * s, w: gw + 16 * s, h: 3 * ch + 2 * rg + 16 * s, size: 76 * s, lines: ['Not counted yet:', 'the AI that', 'wrote the code.'] } };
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

    // In portrait the clock and the pile sit low while they grow, then the camera lifts them (smoothly, not stepped)
    // to make room for what they cost.
    const lift = L.lift * (1 - ease(clamp((t - 14.0) / 0.9)));
    x.save(); x.translate(0, lift);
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
      const flash = tq >= SEG(i) && tq < SEG(i) + 3 / FPS;
      if (a < TRACE) { // outline being drawn
        x.strokeStyle = C.ink; x.lineWidth = lw; x.lineJoin = 'miter';
        const [px, py] = rectPath(x, cx, cy, L.cw, L.ch, (step + 1) / 5); x.stroke(); cursor(x, px, py, s); return;
      }
      const fillF = a < LAND ? (step - 4) / 2 : 1; // fills from the bottom up in two steps
      const fillOn = !empty || emptyStep < 2;
      if (flash) { x.fillStyle = C.coral; x.fillRect(cx, cy, L.cw, L.ch); }
      else if (fillOn) { x.fillStyle = C.amber; const fh = L.ch * (empty ? (emptyStep === 0 ? 0.5 : 0) : fillF); x.fillRect(cx, cy + L.ch - fh, L.cw, fh); }
      x.strokeStyle = C.ink; x.lineWidth = empty && emptyStep >= 1 ? 2 * s : lw;
      if (empty && emptyStep >= 1) x.setLineDash([7 * s, 6 * s]);
      x.strokeRect(cx, cy, L.cw, L.ch); x.setLineDash([]);
      if (a >= LAND && !(empty && emptyStep >= 1)) { // labels, set like book spines
        x.save(); x.translate(cx + L.cw / 2, cy + L.ch - 10 * s); x.rotate(-Math.PI / 2); x.fillStyle = flash ? C.ground : C.ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
        const room = L.ch - 20 * s; fitFont(x, v.version, 24 * s, room, 800); x.fillText(v.version, 0, -2 * s);
        fitFont(x, v.short, 20 * s, room, 500); x.fillText(v.short, 0, 20 * s); x.restore();
      }
    });

    // The clock: minutes made, counted as each card lands; then counted back down as the dropped versions empty.
    let sec = 0; VERSIONS.forEach((v, i) => { if (tq >= START[i] + LAND) sec += v.seconds; if (tq >= EMPTY[i] + 1 / FPS) sec -= v.seconds; });
    const anyCard = true;
    if (anyCard) {
      const num = `${Math.round(sec / 60)} min`, keptOn = tq >= KEPT_AT, kStep = Math.floor((tq - KEPT_AT) * FPS + 1e-6);
      x.font = font(120 * s, 800); const nw = x.measureText(num).width; x.font = font(52 * s, 800); const kw = x.measureText('kept').width + 28 * s;
      let X = L.clock.x, Y = L.clock.y, KX, KY;
      if (L.P) { const total = nw + (keptOn ? 20 * s + kw : 0); X = L.clock.x - total / 2; KX = X + nw + 20 * s; KY = Y - 6 * s; }
      else { KX = X + 4 * s; KY = Y + 76 * s; }
      x.fillStyle = C.ink; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.font = font(120 * s, 800); x.fillText(num, X, Y);
      if (keptOn) { // amber marker wipes in, then the ink word
        const mw = kw * Math.min(1, (kStep + 1) / 3); x.fillStyle = C.amber; x.fillRect(KX, KY - 50 * s, mw, 66 * s);
        if (kStep >= 3) { x.fillStyle = C.ink; x.font = font(52 * s, 800); x.fillText('kept', KX + 14 * s, KY); }
      }
    }
    // The summary line, word by word.
    if (tq >= LINE_AT) {
      const words = LINE.split(' '), n = Math.min(words.length, Math.floor((tq - LINE_AT) * FPS) + 1);
      x.font = font(32 * s, 700); const full = x.measureText(LINE).width; x.fillStyle = C.ink; x.textAlign = 'left';
      x.fillText(words.slice(0, n).join(' '), L.line.x - full / 2, L.line.y);
    }
    x.restore();
    // After 19 s the pile steps back so the last line can be read.
    if (tq >= VEIL_AT) { x.globalAlpha = Math.min(1, (Math.floor((tq - VEIL_AT) * FPS) + 1) / 3) * 0.8; x.fillStyle = C.ground; x.fillRect(0, 0, w, h); x.globalAlpha = 1; }

    // The coral meter: one segment per version, as wide as its seconds.
    if (tq >= METER_AT) {
      const M = L.meter, fs = Math.floor((tq - METER_AT) * FPS + 1e-6), frame = Math.min(1, (fs + 1) / 5);
      let filled = 0; for (let k = 0; k < N; k++) if (tq >= SEG(k)) filled = CUM[k];
      const fw = M.w * filled / MADE_S;
      x.fillStyle = C.coral; x.fillRect(M.x, M.y, fw, M.h);
      x.strokeStyle = C.ground; x.lineWidth = 1.5 * s; x.beginPath(); // thin seams between versions
      for (let k = 0; k < N - 1; k++) if (tq >= SEG(k + 1)) { const sx = Math.round(M.x + M.w * CUM[k] / MADE_S) + 0.5; x.moveTo(sx, M.y + 3 * s); x.lineTo(sx, M.y + M.h - 3 * s); }
      x.stroke();
      x.strokeStyle = C.ink; x.lineWidth = lw; const [px, py] = rectPath(x, M.x, M.y, M.w, M.h, frame); x.stroke();
      if (frame < 1) cursor(x, px, py, s);
      // The label: the words come with the frame, the number counts with the meter.
      x.textAlign = 'left'; x.fillStyle = C.ink; x.font = font(32 * s, 600);
      L.label.lines.forEach((ln, j) => x.fillText(ln, L.label.x, L.label.y + j * L.label.gap));
      const ny = L.label.y + (L.label.lines.length - 1) * L.label.gap + 64 * s, kwh = Math.round(filled * WH_PER_S / 1000), numStr = `about ${kwh} kWh`;
      x.font = font(56 * s, 800); x.fillStyle = C.coral; if (tq >= SEG(0)) x.fillText(numStr, L.label.x, ny);
      if (tq >= SEG_END + 0.2) {
        x.font = font(32 * s, 500); x.fillStyle = C.slate;
        if (L.P) { x.font = font(56 * s, 800); const nw = x.measureText(numStr).width; x.font = font(32 * s, 500); x.fillText('(an estimate)', L.label.x + nw + 16 * s, ny); }
        else x.fillText('(an estimate)', L.label.x, ny + L.label.est);
      }
    }

    // The last line: what is not counted yet, in an empty dashed box like the versions that were dropped.
    if (tq >= BOX_AT) {
      const B = L.box, bs = Math.floor((tq - BOX_AT) * FPS + 1e-6), f = Math.min(1, (bs + 1) / 6);
      x.fillStyle = C.ground; x.fillRect(B.x, B.y, B.w, B.h);
      x.strokeStyle = C.ink; x.lineWidth = lw; x.setLineDash([14 * s, 10 * s]); const [px, py] = rectPath(x, B.x, B.y, B.w, B.h, f); x.stroke(); x.setLineDash([]);
      if (f < 1) cursor(x, px, py, s);
      const words = B.lines.join(' ').split(' '), shown = bs >= 6 ? Math.min(words.length, Math.floor((bs - 6) / 2) + 1) : 0;
      fitFont(x, B.lines.reduce((a, b) => (b.length > a.length ? b : a)), B.size, B.w - 88 * s, 800); x.fillStyle = C.ink; x.textAlign = 'left';
      const fs = parseFloat(/(\d+)px/.exec(x.font)[1]), lh = fs * 1.18, top = B.y + (B.h - lh * B.lines.length) / 2 + fs * 0.86; let used = 0;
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
