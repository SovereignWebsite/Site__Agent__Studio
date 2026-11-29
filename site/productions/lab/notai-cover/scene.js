// The cover and the turn of not-an-ai-video. Frame 0 (held 0.6 s) is the whole claim in one still: one of our most
// "AI-looking" frames (the real Snowbird scene, ../snowbird-page/scene.js, rendered by its own code into a canvas made
// here, at second 6.6) with a band of it peeled back to the paper, where the same picture is a drawing in progress: ink
// outlines, dashed guides, a cursor mid-stroke. Along its bottom edge, three real lines of Snowbird's code (read from
// its create function's source, so they cannot drift), the amber one being the loop that draws the lights.
// From 0.6 s the peel spreads across the whole picture; the drawing rewinds, then redraws stroke by stroke as each code
// line lights (stepping at 12 frames a second), and a tablet outline closes round picture and code.
// render(t) is a pure function of t. A lab scene component (see ../harness.js). Apache-2.0. By c.productions-notai.
import { C, FONT, MONO } from '../notai-style/tokens.js';

export const meta = {
  id: 'notai-cover',
  title: 'Cover: not one frame is an AI image',
  beat: 'The cover and the turn: a glossy night scene with a band peeled back to the paper drawing underneath and the code that draws it; the peel spreads, the drawing redraws itself line by line, inside a tablet.',
  seconds: 12,
  sources: [
    { title: 'This scene\'s own code', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/notai-cover/scene.js' },
    { title: 'The picture and its code: lab/snowbird-page/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/snowbird-page/scene.js' },
  ],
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

// ---- the Snowbird frame: which second, at what size, and its code lines ----
const SNOW_T = 6.6, IW = 1152, IH = 960; // second 6.6: the seventeen lights ring the lodge, no words on screen
const PICK = [/^for \(let i = 0; i < LIGHTS; i\+\+\) \{$/, /^for \(let k = 0; k < TRAIL; k\+\+\) \{$/, /^renderer\.render\(scene, camera\);$/];
const LIT = 0; // the amber line: the loop that draws the lights

// ---- the same frame as a drawing: its main shapes, in the frame's pixels (1152 x 960 at second 6.6) ----
const ell = (cx, cy, rx, ry, a0, a1, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const RING = [578, 590, 318, 58];
const tree = ([ax, ay, by, hw]) => [[ax, ay], [ax + hw, by], [ax - hw, by], [ax, ay]];
const box = (x0, y0, w, h, sk = 0) => [[x0, y0], [x0 + w, y0 + sk], [x0 + w, y0 + h + sk], [x0, y0 + h], [x0, y0]];
const DRAWING = {
  scene: [
    { guide: [[0, 402], [IW, 402]] }, { guide: [[455, 420], [460, 700]] }, { guide: [[738, 410], [736, 690]] }, { guide: [[300, 700], [1000, 520]] },
    { ink: [[0, 120], [70, 95], [150, 85], [230, 55], [300, 35], [370, 70], [440, 55], [510, 95], [560, 125], [610, 105], [655, 140], [700, 70], [735, 5], [785, 60], [835, 110], [885, 85], [925, 50], [975, 35], [1020, 95], [1085, 115], [1152, 135]] },
    { ink: [[470, 380], [540, 330], [600, 260], [650, 205], [700, 175], [760, 160], [830, 185], [880, 225], [950, 250], [1020, 265], [1090, 280], [1152, 290]] },
    { ink: [[0, 395], [120, 405], [260, 410], [380, 400], [470, 385]] }, { ink: [[900, 330], [1000, 352], [1152, 345]] },
    ...[[265, 320, 415, 20], [305, 300, 405, 18], [355, 330, 412, 18], [405, 300, 400, 18], [455, 280, 395, 18], [505, 335, 425, 18], [1040, 240, 345, 18], [1085, 265, 350, 16], [1130, 250, 345, 18],
      [110, 385, 520, 35], [160, 420, 560, 35], [70, 420, 600, 45], [15, 470, 700, 40], [175, 470, 790, 70], [225, 600, 860, 55], [40, 560, 950, 80], [120, 620, 960, 95]].map((t) => ({ ink: tree(t), fill: 'ink' })),
    { ink: [[403, 525], [420, 460], [722, 450], [758, 530], [438, 558], [403, 525]] }, { ink: [[420, 460], [438, 558]] },
    { ink: [[455, 557], [738, 538], [736, 632], [460, 657], [455, 557]] }, { ink: [[423, 543], [425, 617], [460, 657]] },
    { ink: box(626, 438, 34, 14), fill: 'ink' },
    ...[0, 1].flatMap((r) => [491, 537, 582, 626, 668, 710].map((cx) => ({ ink: box(cx - 11, 571 + r * 42 - (cx - 480) * 0.065, 22, 22, -1.5) }))),
  ],
  lights: [{ guide: ell(...RING, 0, TAU, 96) },
    ...Array.from({ length: 17 }, (_, i) => { const a = 1.6 - i * TAU / 17, cx = RING[0] + RING[2] * Math.cos(a), cy = RING[1] + RING[3] * Math.sin(a); return { ink: ell(cx, cy, 15, 15, -Math.PI / 2, 1.5 * Math.PI, 20), fill: 'amber' }; })],
  trails: Array.from({ length: 17 }, (_, i) => { const a = 1.6 - i * TAU / 17; return { ink: ell(RING[0], RING[1], RING[2], RING[3], a + 0.06, a + 0.34, 10) }; }),
};

const plen = (p) => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };
// stroke the first k (0 to 1) of a list of polylines, one after another; returns the tip, or null when done or not begun
function trace(x, polys, k) {
  const lens = polys.map(plen), total = lens.reduce((a, b) => a + b, 0); let left = k * total, tip = null;
  polys.forEach((p) => {
    if (left <= 0) return; x.beginPath(); x.moveTo(p[0][0], p[0][1]);
    for (let i = 1; i < p.length; i++) {
      const d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      if (left >= d) { x.lineTo(p[i][0], p[i][1]); left -= d; tip = p[i]; }
      else { const f = left / d; tip = [lerp(p[i - 1][0], p[i][0], f), lerp(p[i - 1][1], p[i][1], f)]; x.lineTo(tip[0], tip[1]); left = 0; break; }
    }
    x.stroke();
  });
  return k >= 0.9995 ? null : tip;
}
// one part of the drawing at progress p: dashed guides (0 to 0.3), ink (0.3 to 0.95), fills as each outline closes
function part(x, items, p, out, u = 1) {
  if (p <= 0) return;
  const kg = win(p, 0, 0.3), ki = win(p, 0.3, 0.95), guides = items.filter((it) => it.guide).map((it) => it.guide);
  x.lineCap = 'round'; x.lineJoin = 'round';
  if (p < 0.97 && guides.length) { x.strokeStyle = C.slate; x.lineWidth = 1.5 * u; x.setLineDash([6 * u, 6 * u]); const tp = trace(x, guides, kg); if (tp && ki <= 0) out.tip = tp; x.setLineDash([]); }
  const inks = items.filter((it) => it.ink), lens = inks.map((it) => plen(it.ink)), total = lens.reduce((a, b) => a + b, 0); let done = 0;
  inks.forEach((it, j) => {
    const k0 = clamp((ki * total - done) / lens[j]), k = k0 > 0.9995 ? 1 : k0; done += lens[j]; if (k <= 0) return;
    if (it.fill && k >= 1) { x.fillStyle = C[it.fill]; x.beginPath(); it.ink.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fill(); }
    x.strokeStyle = C.ink; x.lineWidth = 3 * u; const tp = trace(x, [it.ink], k); if (tp) out.tip = tp;
  });
}

// ---- layouts in frame px at the primary sizes (720x1280, 1280x720); everything is scaled to the canvas ----
// pic: the picture (aspect 1.2, the frame's own); code: the band along its bottom edge on the cover, a panel under it later
const LAYOUT = {
  P: { W: 720, H: 1280, head: { x: 60, base: 368, lh: 80, size: 64, maxW: 600 }, pic: { x: 60, y: 520, w: 600, h: 500 },
    build: 1.05, end: 0.95, side: false },
  L: { W: 1280, H: 720, head: { x: 72, base: 322, lh: 92, size: 80, maxW: 480 }, pic: { x: 620, y: 110, w: 600, h: 500 },
    build: 0.98, end: 0.93, side: true },
};
const FS = 28, BAND = [136, 40], PANEL = [196, 54], TAB = 30;
const T = { go: 0.6, peel: [0.6, 2.4], rewind: [2.4, 2.9], parts: [[2.9, 6.3], [6.3, 7.6], [7.6, 8.5]], tablet: [8.6, 9.8] };
const COVER = [1, 0.42, 0]; // the drawing on the cover: the scene done, the lights half drawn, the trails not begun
const ORDER = ['scene', 'lights', 'trails'], LINE_OF = { scene: 2, lights: 0, trails: 1 }; // which code line draws which part

export async function create({ canvas, THREE, reduced }) {
  const hk = new URLSearchParams(location.search).get('h'), HEAD = HEADS[hk] || HEADS[1];
  // the Snowbird frame, rendered once by its own module into a canvas made here, then kept as a still
  const snowMod = await import('../snowbird-page/scene.js'), sc = document.createElement('canvas'); sc.width = IW; sc.height = IH;
  const snow = await snowMod.create({ canvas: sc, THREE, reduced: false }); snow.render(SNOW_T, IW, IH);
  const still = document.createElement('canvas'); still.width = IW; still.height = IH; still.getContext('2d').drawImage(sc, 0, 0); snow.dispose();
  const src = snowMod.create.toString().split('\n').map((s) => s.trim()), CODE = PICK.map((re) => src.find((s) => re.test(s)) || '');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false }); renderer.setPixelRatio(1);
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const pane = document.createElement('canvas'), x = pane.getContext('2d');
  const mat = new THREE.MeshBasicMaterial({ toneMapped: false }), geo = new THREE.PlaneGeometry(2, 2); scene.add(new THREE.Mesh(geo, mat));
  let tex = null, size = '';

  const rrPoly = (x0, y0, w, h, r) => { // a rounded rectangle from top centre, clockwise, with the bottom centre at index 27
    const p = [[x0 + w / 2, y0]], c = (cx, cy, a0) => { for (let i = 0; i <= 12; i++) { const a = a0 + i / 12 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
    c(x0 + w - r, y0 + r, -Math.PI / 2); c(x0 + w - r, y0 + h - r, 0); p.push([x0 + w / 2, y0 + h]); c(x0 + r, y0 + h - r, Math.PI / 2); c(x0 + r, y0 + r, Math.PI); p.push([x0 + w / 2, y0]); return p;
  };
  const cursor = (px, py, s) => { // a small pointer at the stroke tip, flat ink with a paper rim
    x.save(); x.translate(px, py); x.scale(s, s); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 24); x.lineTo(6, 18.5); x.lineTo(10.5, 27); x.lineTo(14, 25.5); x.lineTo(9.8, 17.2); x.lineTo(17.5, 17); x.closePath();
    x.lineJoin = 'round'; x.lineWidth = 3; x.strokeStyle = C.ground; x.stroke(); x.fillStyle = C.ink; x.fill(); x.restore();
  };
  const poly = (pts) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); };

  function render(time, w, h) {
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), tq = reduced ? 0 : step(t), P = h > w, Lo = P ? LAYOUT.P : LAYOUT.L, S = w / Lo.W, pic = Lo.pic;
    if (`${w}x${h}` !== size) {
      size = `${w}x${h}`; pane.width = w; pane.height = h; renderer.setSize(w, h, false);
      if (tex) tex.dispose(); tex = new THREE.CanvasTexture(pane); tex.colorSpace = THREE.SRGBColorSpace; tex.generateMipmaps = false;
      tex.minFilter = tex.magFilter = THREE.NearestFilter; mat.map = tex; mat.needsUpdate = true;
    }
    // the code: a band inside the picture's bottom edge on the cover; it slides out under the picture as a panel
    const d = ease(win(t, 2.3, 3.1)), bandH = lerp(BAND[0], PANEL[0], d), lh = lerp(BAND[1], PANEL[1], d);
    const panel = Lo.side ? [pic.x - 14 - pic.w, pic.y + (pic.h - PANEL[0]) / 2] : [pic.x, pic.y + pic.h + 14]; // where the code goes: beside (landscape) or under (portrait)
    const codeX = lerp(pic.x, panel[0], d), codeY = lerp(pic.y + pic.h - BAND[0], panel[1], d);
    const bx0 = Math.min(pic.x, panel[0]), bx1 = pic.x + pic.w, by0 = pic.y, by1 = Math.max(pic.y + pic.h, panel[1] + PANEL[0]); // picture and code together
    // camera: from the cover onto picture and code, then out as the tablet closes
    const a = ease(win(t, T.go, 2.6)), c = ease(win(t, 8.2, 9.6)), contentCX = (bx0 + bx1) / 2, contentCY = (by0 + by1) / 2;
    const z = lerp(lerp(1, Lo.build, a), Lo.end, c) * S, cx = lerp(Lo.W / 2, contentCX, a), cy = lerp(Lo.H / 2, contentCY, a);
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
    // the headline, one accent on the amber marker; it leaves as the camera turns to the picture
    const ha = 1 - ease(win(t, T.go, 1.4));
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
    // the peel: a band between line A and hinge B is lifted to the paper; its flap folds over past B (flat, hard edged)
    const k = ease(win(t, ...T.peel)), slant = lerp(0.07, 0, k), uA = lerp(0.56, -0.02, k), uB = lerp(0.81, 1.02, k), f = lerp(0.5, 0, k);
    const X = (u, v) => [pic.x + (u - slant * v) * pic.w, pic.y + v * pic.h];
    const band = [X(uA, 0), X(uB, 0), X(uB, 1), X(uA, 1)], flap = [X(uB, 0), X(uB + f * (uB - uA), 0), X(uB + f * (uB - uA), 1), X(uB, 1)];
    const sx = pic.w / IW, sy = pic.h / IH;
    // the glossy frame, everywhere outside the band
    x.save(); x.beginPath(); x.roundRect(pic.x, pic.y, pic.w, pic.h, 12); x.clip();
    x.beginPath(); x.rect(pic.x - 10, pic.y - 10, pic.w + 20, pic.h + 20); band.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.clip('evenodd');
    x.drawImage(still, pic.x, pic.y, pic.w, pic.h); x.restore();
    // the drawing, inside the band: progress per part
    const pr = ORDER.map((name, i) => {
      if (tq < T.rewind[0]) return COVER[i];
      if (tq < T.rewind[1]) return COVER[i] * (1 - win(tq, ...T.rewind));
      return win(tq, ...T.parts[i]);
    });
    const out = { tip: null };
    x.save(); x.beginPath(); x.roundRect(pic.x, pic.y, pic.w, pic.h, 12); x.clip(); poly(band); x.clip();
    x.translate(pic.x, pic.y); x.scale(sx, sy);
    ORDER.forEach((name, i) => { x.save(); const o = {}; part(x, DRAWING[name], pr[i], o, 1 / sx); if (o.tip) out.tip = [pic.x + o.tip[0] * sx, pic.y + o.tip[1] * sy]; x.restore(); });
    x.restore();
    // the flap and the band's edges
    x.lineWidth = 3; x.strokeStyle = C.ink; x.lineJoin = 'round';
    if (f > 0.01) { poly(flap); x.fillStyle = C.ground; x.fill(); x.stroke(); }
    if (k < 0.999) { x.beginPath(); x.moveTo(...band[0]); x.lineTo(...band[3]); x.stroke(); }
    x.beginPath(); x.roundRect(pic.x, pic.y, pic.w, pic.h, 12); x.stroke();
    // the code band / panel
    x.save(); x.beginPath(); x.rect(codeX, codeY, pic.w, bandH); x.clip();
    x.fillStyle = C.ground; x.fillRect(codeX, codeY, pic.w, bandH);
    x.font = `500 ${FS}px ${MONO}`; x.textBaseline = 'middle'; const top = codeY + bandH / 2 - lh * CODE.length / 2;
    CODE.forEach((line, i) => {
      const y = top + lh * (i + 0.5), name = ORDER.find((n) => LINE_OF[n] === i), p = pr[ORDER.indexOf(name)];
      const cover = tq < T.rewind[0], active = !cover && p > 0 && p < 1, lit = i === LIT && (cover || p >= 0.6), tx0 = codeX + 16;
      if (lit) { x.fillStyle = C.amber; x.fillRect(tx0 - 8, y - lh * 0.4, x.measureText(line).width + 16, lh * 0.8); }
      x.fillStyle = lit ? C.fillText : cover || active || p >= 1 ? C.ink : C.slate; x.fillText(line, tx0, y + 1);
      if (active) { x.fillStyle = C.ink; x.fillRect(tx0, y + FS * 0.62, x.measureText(line).width * p, 3); } // the line underlines itself as its part is drawn
    });
    x.restore();
    x.lineWidth = 3; x.strokeStyle = C.ink;
    if (d < 0.5) { x.beginPath(); x.moveTo(codeX, codeY); x.lineTo(codeX + pic.w, codeY); x.stroke(); }
    else { x.beginPath(); x.roundRect(codeX, codeY, pic.w, bandH, 12); x.stroke(); }
    // the tablet, closing round picture and code from top centre to bottom centre on both sides
    const tp = win(tq, ...T.tablet), tx = bx0 - TAB, ty = by0 - TAB, tw = bx1 - bx0 + TAB * 2, th = by1 - by0 + TAB * 2; const tips = [];
    if (tp > 0) {
      const rp = rrPoly(tx, ty, tw, th, 46), right = rp.slice(0, 28), left = rp.slice(27).reverse();
      x.lineCap = 'round'; for (const half of [right, left]) { const tip = trace(x, [half], tp); if (tip) tips.push(tip); }
      if (tp >= 1) { x.fillStyle = C.ink; x.beginPath(); x.arc(tx + tw / 2, ty + TAB / 2, 5, 0, TAU); x.fill(); }
    }
    if (out.tip) cursor(out.tip[0], out.tip[1], 1);
    for (const tip of tips) cursor(tip[0], tip[1], 1);
    tex.needsUpdate = true; renderer.render(scene, cam);
  }
  return { render, dispose() { if (tex) tex.dispose(); mat.dispose(); geo.dispose(); renderer.dispose(); } };
}
