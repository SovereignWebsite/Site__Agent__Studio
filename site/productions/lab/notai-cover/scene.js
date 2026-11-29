// The cover and the turn of not-an-ai-video. Frame 0 (held 0.6 s) is the whole claim: the headline, and one small
// picture (a cell of ink lights round one amber light) with the four real lines of this file that draw it down its left
// edge, the amber line being the one that draws the amber light. From 0.6 s the picture rewinds to the empty grid, the
// code strip widens, and line by line each line lights and draws its part again (guide lines, then ink, then fills, a
// cursor at the tip, stepping at 12 frames a second), and a tablet closes round picture and code. The code lines shown
// are read from the function that draws the picture (Function.prototype.toString), so they cannot drift from it.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT, MONO } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-cover',
  title: 'Cover: not one frame is an AI image',
  beat: 'The cover and the turn: a small picture with the four lines of code that draw it; it rewinds to an empty grid and draws itself again, line by line, inside a tablet.',
  seconds: 12,
  sources: [{ title: 'This scene\'s own code', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/notai-cover/scene.js' }],
};

// headlines: the default, and the panel's alternatives (?h=2, ?h=3); [line, word] is the accent on the amber marker
const HEADS = {
  1: { lines: ['Not one frame', 'is an AI image.'], accent: [0, 'Not'] },
  2: { lines: ['Every pixel', 'here is code.'], accent: [1, 'code'] },
  3: { lines: ['Not one frame', 'was generated.'], accent: [0, 'Not'] },
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * v * (v * (v * 6 - 15) + 10); };
const step = (t) => Math.floor(t * 12 + 1e-6) / 12; // drawn strokes advance at 12 frames a second
const TAU = Math.PI * 2;

// the picture, in its own coordinates round the cell's centre
const R = 118, DOT = 22, LAMP = 44, N = 6;
const arc = (r, a0, a1, n = 64) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [r * Math.cos(a), r * Math.sin(a)]; });
const ray = (a, r0, r1) => [[r0 * Math.cos(a), r0 * Math.sin(a)], [r1 * Math.cos(a), r1 * Math.sin(a)]];
const ang = (i, off = 0) => -Math.PI / 2 + (i + off) * TAU / N;
const at = (i, r) => [r * Math.cos(ang(i)), r * Math.sin(ang(i))];
const circleAt = ([x, y], r, n = 40) => arc(r, -Math.PI / 2, -Math.PI / 2 + TAU, n).map(([a, b]) => [a + x, b + y]);
const PARTS = {
  ring: [{ guide: arc(R, -Math.PI / 2, 1.5 * Math.PI, 72), ink: arc(R, -Math.PI / 2, 1.5 * Math.PI, 72) }],
  wires: Array.from({ length: N }, (_, i) => ({ guide: ray(ang(i), 0, R), ink: ray(ang(i), LAMP, R - DOT) })),
  dots: Array.from({ length: N }, (_, i) => ({ guide: circleAt(at(i, R), DOT + 6, 24), ink: circleAt(at(i, R), DOT, 24), fill: 'ink' })),
  lamp: [{ guide: arc(LAMP + 6, -Math.PI / 2, 1.5 * Math.PI, 48), ink: arc(LAMP, -Math.PI / 2, 1.5 * Math.PI, 48), fill: 'amber' },
    ...Array.from({ length: N }, (_, i) => ({ ink: ray(ang(i, 0.5), LAMP + 14, LAMP + 34) }))],
};

const plen = (p) => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
// stroke the first k (0 to 1) of a list of polylines, one after another; returns the tip, or null when done or not begun
function trace(x, polys, k) {
  const lens = polys.map(plen), total = lens.reduce((a, b) => a + b, 0); let left = k * total, tip = null;
  polys.forEach((p, j) => {
    if (left <= 0) return; const all = left >= lens[j]; x.beginPath(); x.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < p.length; i++) {
      const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (left >= d) { x.lineTo(p[i][0], p[i][1]); left -= d; tip = p[i]; }
      else { const f = left / d; tip = [lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]; x.lineTo(tip[0], tip[1]); left = 0; break; }
    }
    x.stroke(); if (all && j === polys.length - 1) tip = null;
  });
  return k >= 1 ? null : tip;
}
// one part of the picture at progress p: guide lines (0 to 0.35), ink (0.35 to 0.9), fills as each ink outline closes
function part(g, items, p) {
  const x = g.x; if (p <= 0) return;
  const kg = win(p, 0, 0.35), ki = win(p, 0.35, 0.9), guides = items.filter((it) => it.guide).map((it) => it.guide);
  x.save(); x.translate(g.cx, g.cy); x.lineCap = 'round'; x.lineJoin = 'round';
  if (p < 0.95 && guides.length) { x.strokeStyle = C.slate; x.lineWidth = 1.5; x.setLineDash([6, 6]); const tp = trace(x, guides, kg); if (tp && ki <= 0) g.tip = [tp[0] + g.cx, tp[1] + g.cy]; x.setLineDash([]); }
  const lens = items.map((it) => plen(it.ink)), total = lens.reduce((a, b) => a + b, 0); let done = 0;
  items.forEach((it, j) => {
    const k0 = clamp((ki * total - done) / lens[j]), k = k0 > 0.9995 ? 1 : k0; done += lens[j]; if (k <= 0) return;
    if (it.fill && k >= 1) { x.fillStyle = C[it.fill]; x.beginPath(); it.ink.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); }
    x.strokeStyle = C.ink; x.lineWidth = 3; const tp = trace(x, [it.ink], k); if (tp) g.tip = [tp[0] + g.cx, tp[1] + g.cy];
  });
  x.restore();
}
const ring = (g, p) => part(g, PARTS.ring, p), wires = (g, p) => part(g, PARTS.wires, p);
const dots = (g, p) => part(g, PARTS.dots, p), lamp = (g, p) => part(g, PARTS.lamp, p);

const HERE = +((new Error().stack || '').match(/scene\.js:(\d+):\d+/) || [])[1] || 0; // this line's number in the file
function cell(g, p) {
  ring(g, p[0]);
  wires(g, p[1]);
  dots(g, p[2]);
  lamp(g, p[3]);
}
const CODE = cell.toString().split('\n').slice(1, 5).map((s) => s.trim()); // the four lines above, as written
const LIT = 3; // the line that draws the amber light

// layouts in frame px at the primary sizes (720x1280, 1280x720); everything is scaled to the canvas
const LAYOUT = {
  P: { W: 720, H: 1280, head: { x: 80, base: 368, lh: 80, size: 64, maxW: 560 }, panel: { x: 80, y: 520, w: 560, h: 440 }, wide: { x: 56, w: 608 },
    focus: 1.12, end: 0.98 },
  L: { W: 1280, H: 720, head: { x: 88, base: 318, lh: 96, size: 84, maxW: 500 }, panel: { x: 640, y: 140, w: 560, h: 440 }, wide: { x: 616, w: 608 },
    focus: 1.2, end: 1.12 },
};
const STRIP = 252, GUT = 60, LH = 48, WIDE_LH = 58, TAB = 30;
const T = { go: 0.6, rewind: 1.8, widen: [1.7, 2.4], build: 2.4, each: 1.5, tablet: [8.5, 9.7] };

export async function create({ canvas, THREE, reduced }) {
  const hk = new URLSearchParams(location.search).get('h'), HEAD = HEADS[hk] || HEADS[1];
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.setPixelRatio(1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pane = document.createElement('canvas'), x = pane.getContext('2d');
  const mat = new THREE.MeshBasicMaterial({ toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2); scene.add(new THREE.Mesh(geo, mat));
  let tex = null, size = '';

  const rrect = (x0, y0, w, h, r) => { x.beginPath(); x.roundRect(x0, y0, w, h, r); };
  // the rounded rectangle's outline as a polyline from top centre, clockwise
  const rrPoly = (x0, y0, w, h, r) => {
    const p = [[x0 + w / 2, y0]], c = (cx, cy, a0) => { for (let i = 0; i <= 12; i++) { const a = a0 + i / 12 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    c(x0 + w - r, y0 + r, -Math.PI / 2); c(x0 + w - r, y0 + h - r, 0); p.push([x0 + w / 2, y0 + h]); c(x0 + r, y0 + h - r, Math.PI / 2); c(x0 + r, y0 + r, Math.PI); p.push([x0 + w / 2, y0]); return p;
  };
  const cursor = (px, py, s) => { // a small pointer at the stroke tip, flat ink with a paper rim
    x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 24); x.lineTo(6, 18.5); x.lineTo(10.5, 27); x.lineTo(14, 25.5); x.lineTo(9.8, 17.2); x.lineTo(17.5, 17); x.closePath();
    x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = C.ground; x.stroke(); x.fillStyle = C.ink; x.fill(); x.restore();
  };

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), tq = reduced ? 0 : step(t), P = h > w, Lo = P ? LAYOUT.P : LAYOUT.L, S = w / Lo.W;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; pane.width = w; pane.height = h; renderer.setSize(w, h, false);
      if (tex) tex.dispose(); tex = new THREE.CanvasTexture(pane); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false;
      tex.minFilter = tex.magFilter = THREE.NearestFilter; mat.map = tex; mat.needsUpdate = true;
    }
    // layout: the strip widens (smooth, like the camera)
    const wd = ease(win(t, ...T.widen)), px = lerp(Lo.panel.x, Lo.wide.x, wd), pw = lerp(Lo.panel.w, Lo.wide.w, wd), py = Lo.panel.y, ph = Lo.panel.h;
    const sw = lerp(STRIP, STRIP + GUT, wd), lh = lerp(LH, WIDE_LH, wd), ccx = px + pw - 150, ccy = py + ph / 2;
    // camera: from the cover, onto the picture, a slow push while it draws, back out as the tablet closes
    const a = ease(win(t, T.go, 2.2)), b = ease(win(t, 2.2, 8.4)), c = ease(win(t, 7.9, 9.4)), wcx = Lo.wide.x + Lo.wide.w / 2, wcy = py + ph / 2;
    const z = lerp(lerp(lerp(1, Lo.focus, a), Lo.focus * 1.03, b), Lo.end, c) * S;
    const cx = lerp(Lo.W / 2, wcx, a), cy = lerp(Lo.H / 2, wcy, a);
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = C.ground; x.fillRect(0, 0, w, h);
    x.setTransform(z, 0, 0, z, w / 2 - cx * z, h / 2 - cy * z);
    // the faint 8 px grid, over all that is visible
    const vx0 = cx - w / 2 / z, vx1 = cx + w / 2 / z, vy0 = cy - h / 2 / z, vy1 = cy + h / 2 / z;
    x.lineWidth = 1 / z; x.strokeStyle = C.grid;
    for (const major of [false, true]) {
      x.globalAlpha = major ? 0.55 : 0.28; x.beginPath(); const s = major ? 64 : 8;
      for (let gx = Math.floor(vx0 / s) * s; gx <= vx1; gx += s) if (major || gx % 64) { x.moveTo(gx, vy0); x.lineTo(gx, vy1); }
      for (let gy = Math.floor(vy0 / s) * s; gy <= vy1; gy += s) if (major || gy % 64) { x.moveTo(vx0, gy); x.lineTo(vx1, gy); }
      x.stroke();
    }
    x.globalAlpha = 1;
    // the headline, with its one accent on the amber marker; it leaves as the camera turns to the picture
    const ha = 1 - ease(win(t, T.go, 1.5));
    if (ha > 0.001) {
      const H = Lo.head; let fs = H.size; x.font = `700 ${fs}px ${FONT}`; const widest = Math.max(...HEAD.lines.map((l) => x.measureText(l).width)); if (widest > H.maxW) fs *= H.maxW / widest;
      x.save(); x.globalAlpha = ha; x.translate(0, -60 * (1 - ha)); x.font = `700 ${fs}px ${FONT}`; x.textBaseline = 'alphabetic';
      HEAD.lines.forEach((l, i) => {
        const yb = H.base + i * H.lh * fs / H.size;
        if (HEAD.accent[0] === i) { const k = l.indexOf(HEAD.accent[1]), x0 = H.x + x.measureText(l.slice(0, k)).width, aw = x.measureText(HEAD.accent[1]).width;
          x.fillStyle = C.amber; x.fillRect(x0 - fs * 0.1, yb - fs * 0.82, aw + fs * 0.2, fs * 1.02); }
        x.fillStyle = C.ink; x.fillText(l, H.x, yb);
      });
      x.restore();
    }
    // picture progress: complete on the cover; rewinds 0.6 to 1.8 s (last part first); draws again from 2.4 s
    const pr = [0, 1, 2, 3].map((i) => {
      if (tq < T.go) return 1;
      if (tq < T.build) return 1 - clamp(win(tq, T.go, T.rewind) * 4 - (3 - i));
      return win(tq, T.build + i * T.each, T.build + (i + 1) * T.each);
    });
    // the tablet, closing round picture and code from top centre to bottom centre on both sides
    const tp = win(tq, ...T.tablet), tx = px - TAB, ty = py - TAB, tw = pw + TAB * 2, th = ph + TAB * 2; let ttips = [];
    if (tp > 0) {
      const poly = rrPoly(tx, ty, tw, th, 46), mid = 2 * 13 + 1, right = poly.slice(0, mid + 1), left = poly.slice(mid).reverse();
      x.strokeStyle = C.ink; x.lineWidth = 3; x.lineCap = 'round';
      for (const half of [right, left]) { const tip = trace(x, [half], tp); if (tip) ttips.push(tip); }
      if (tp >= 1) { x.fillStyle = C.ink; x.beginPath(); x.arc(tx + tw / 2, ty + TAB / 2, 5, 0, TAU); x.fill(); }
    }
    // the frame: the picture's edge (the tablet's screen, later)
    x.lineWidth = 3; x.strokeStyle = C.ink; rrect(px, py, pw, ph, 14); x.stroke();
    // the code strip down the left edge
    x.save(); rrect(px, py, pw, ph, 14); x.clip(); x.fillStyle = C.ground; x.fillRect(px, py, sw, ph); x.restore();
    x.beginPath(); x.moveTo(px + sw, py); x.lineTo(px + sw, py + ph); x.stroke();
    const top = py + ph / 2 - lh * CODE.length / 2, tx0 = px + 18 + GUT * wd;
    x.font = `500 24px ${MONO}`; x.textBaseline = 'middle';
    CODE.forEach((line, i) => {
      const y = top + lh * (i + 0.5), p = pr[i], on = p >= 1, active = p > 0 && p < 1 && tq >= T.build;
      if (i === LIT && pr[i] >= 0.9) { x.fillStyle = C.amber; x.fillRect(tx0 - 8, y - 18, x.measureText(line).width + 16, 36); }
      x.fillStyle = i === LIT && pr[i] >= 0.9 ? C.fillText : on || active ? C.ink : C.slate; x.fillText(line, tx0, y + 1);
      if (wd > 0.01 && HERE) { x.globalAlpha = win(wd, 0.6, 1); x.fillStyle = C.slate; x.textAlign = 'right'; x.fillText(String(HERE + 2 + i), tx0 - 14, y + 1); x.textAlign = 'left'; x.globalAlpha = 1; }
      if (active) { x.fillStyle = C.ink; x.fillRect(tx0, y + 17, x.measureText(line).width * p, 3); // the line underlines itself as its part is drawn
        x.beginPath(); x.moveTo(px + 6, y - 9); x.lineTo(px + 16, y); x.lineTo(px + 6, y + 9); x.closePath(); x.fill(); }
    });
    // the picture, drawn by the four lines
    const g = { x, cx: ccx, cy: ccy, tip: null }; cell(g, pr);
    if (g.tip) cursor(g.tip[0], g.tip[1], 1);
    for (const tip of ttips) cursor(tip[0], tip[1], 1);
    tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { if (tex) tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
