// hf7-story-posters, v0.6 of the Higgsfield showreel, vertical first and full frame. Copied from hf6-story-posters (v0.5)
// and changed for the v0.6 review: no grid of small panels, no stack of pictures, one picture full frame at a time,
// cut by a wipe, its words gone before the wipe starts so no pill is ever clipped at an edge.
// [0, 11.3] "storyboard": storyboard frames of T2, one at a time, edge to edge, each with its idea line large at the
// top. On "Five of six worked" frame 4, the one the ledger marks not usable, drains to grey under a big "5 of 6".
// On "The builder sees the idea" frame 3, the waterfall, comes in full frame; on "before any code is written" our
// code draws its brief over it in teal: steps, and dots of work that only ever fall one way.
// [11.3, 17.7] "posters": the T4 poster full frame, our code types its title on "The page can set the title"; then
// SR-03 on "or the model can paint it in". In the vertical cut it first fits the frame's width, so its whole painted
// title reads once (cut-off words read as misspellings), over a blurred, darkened copy of itself that fills the frame
// edge to edge; then the camera pushes in on the title, keeping all of it in view.
// Words and pills stay above 70% of the height (the player's captions sit below 74%) and below 10% from the top
// (the Reels and Shorts top bar, design.c, 3 Dec 2026), and
// out of the right-hand 12% of the vertical cut. Verdicts follow ledger.json (higgsfield.c, 29 Nov 2026) as v0.5 had
// them; the look follows design.md (design.c). A lab scene component (see ../harness.js): render(t) is a pure
// function of t. Apache-2.0.

export const meta = {
  id: 'hf7-story-posters',
  title: 'Higgsfield v0.6: storyboard frames, then posters, one picture at a time',
  beat: 'Storyboard frames for a scene of The story of Agile, one at a time and full frame; five of six worked; the waterfall frame briefs a sketch drawn by code. Then two posters full frame: the title set by our code, then the title painted by the model.',
  seconds: 17.7,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T2, T4, SR-03', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', TEAL = '#5fd0c5';
const W_IMG = 'Image made by AI', W_CODE = 'Drawn by code', W_CODE_T = 'Title drawn by code', W_PAINT = 'Image made by AI, title too';
const SPLIT = 11.3;

// the six frames of T2. ok: the verdict in ledger.json. fp: where the picture is held in the vertical cut (u, v from top).
const FRAMES = [
  { file: 't2-1-agile-spreads.webp', line: 'One method spreads', ok: true, fp: [0.5, 0.45] },
  { file: 't2-2-methodology.webp', line: 'A shape guides many', ok: true, fp: [0.42, 0.45] },
  { file: 't2-3-waterfall.webp', line: 'Work falls one way', ok: true, fp: [0.6, 0.5] },
  { file: 't2-4-twice-a-year.webp', line: 'Shipping twice a year', ok: false, why: 'the crates do not read', fp: [0.38, 0.5] },
  { file: 't2-5-solidifying.webp', line: 'The process sets hard', ok: true, fp: [0.62, 0.5] },
  { file: 't2-6-breaking-out.webp', line: 'Breaking back out', ok: true, fp: [0.4, 0.5] },
];
const N = 6, I_WATER = 2, I_BAD = 3, IA_T2 = 960 / 543;
const POSTERS = [
  { file: 't4-poster.webp', ia: 640 / 333, title: 'The story of Agile', lines: ['The story', 'of Agile'], ty: 0.17, fp: [0.5, 0.5] },
  { file: 'sr03-poster-title.webp', ia: 1200 / 624, title: null },
];

// the storyboard's turns (scene time = voice time). Each turn's wipe starts at `a` and lands SL later.
// Voice cues: "Storyboard frames," 0.25; "for a scene of The story of Agile." 2.13; "Five of six worked." 5.07;
// "The builder sees the idea" 7.20; "before any code is written." 8.05.
const SL = 0.3;
const SEQ = [
  { i: 0, a: 0 }, { i: 1, a: 1.3 }, { i: 4, a: 2.55 }, { i: 5, a: 3.8 },
  { i: I_BAD, a: 5.07 - SL }, { i: I_WATER, a: 7.2 - SL },
];
const T_STORY = 2.13, T_VERDICT = 5.07, T_DARK = 7.75, T_STEPS = 8.05, STEPS = 1.0, T_DOTS = 8.7;
// posters, from the start of the span. Cues: "Posters for our films." 0.25; "The page can set the title," 2.46;
// "or the model can paint it in." 4.35.
const T_TYPE = 2.46, DT = 0.04, P2 = 4.35 - SL, T_PAN = 5.0, PAN = 1.2;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;

// the cover window of a picture of aspect ia in a rect of aspect ra, centred near (fx, fy), pushed in by z.
// Returned as [x0, y0, w, h] in top-down fractions of the picture.
const cover = (ia, ra, fx, fy, z) => {
  let w = 1, h = 1; if (ra < ia) w = ra / ia; else h = ia / ra; w /= z; h /= z;
  return [clamp(fx - w / 2, 0, 1 - w), clamp(fy - h / 2, 0, 1 - h), w, h];
};

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture, edge to edge in its rect: rect = the window in the picture (bottom-up); it can drain to grey and darken
const FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform float sat, bright, blur; uniform vec2 feather;
varying vec2 vUv;
void main(){
  vec2 uv = rect.xy + vUv * rect.zw;
  vec3 col = texture2D(map, uv).rgb;
  if (blur > 0.0) {
    col *= 0.2;
    for (int i = 0; i < 8; i++) { float a = float(i) * 0.7854; vec2 d = vec2(cos(a), sin(a)) * blur;
      col += texture2D(map, clamp(uv + d, 0.0, 1.0)).rgb * 0.06 + texture2D(map, clamp(uv + d * 2.0, 0.0, 1.0)).rgb * 0.04; }
  }
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  // feather (top, bottom) > 0 fades those edges out over that fraction of the height, so no edge shows
  float a = feather.x > 0.0 ? smoothstep(0.0, feather.x, 1.0 - vUv.y) * smoothstep(0.0, feather.y, vUv.y) : 1.0;
  gl_FragColor = vec4(mix(vec3(g), col, sat) * bright, a);
}`;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const loader = new THREE.TextureLoader();
  const fix = (t) => { t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return keep(t); };
  const files = [...FRAMES.map((f) => f.file), ...POSTERS.map((p) => p.file), POSTERS[1].file]; // the last: SR-03's blurred backdrop
  const texs = await Promise.all(files.map((f) => loader.loadAsync(new URL(`../hf-assets/${f}`, import.meta.url).href).then(fix)));

  // the dots of the brief, seeded once (mulberry32, fixed seed)
  let seed = 0x5eed6f;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const DOTS = Array.from({ length: 72 }, () => ({ ph: rnd(), sp: 0.17 + rnd() * 0.08, dy: rnd() * 2 - 1, r: 6 + rnd() * 4 }));

  const unit = keep(new THREE.PlaneGeometry(1, 1)), quad = keep(new THREE.PlaneGeometry(2, 2));
  const pics = texs.map((tx) => {
    const u = { map: { value: tx }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, sat: { value: 1 }, bright: { value: 1 }, blur: { value: 0 }, feather: { value: new THREE.Vector2(0, 0) } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.visible = false; scene.add(m); return { m, u };
  });

  // every word, mark, gradient and line: one canvas over the pictures, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 50; scene.add(hudMesh);

  // layout: the words' safe box (above 70% of the height; below 4% from the top; left of 88% of the width in the
  // vertical cut)
  let W = 0, H = 0, L = null;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, safeY = h * 0.7, safeX = port ? w * 0.88 : w, pad = 24 * s, topY = Math.max(h * 0.1, pad);
    L = { port, s, safeY, safeX, pad, topY, full: { x: 0, y: 0, w, h } };
  };

  // drawing helpers ------------------------------------------------------------------------------------------------
  const font = (px, wt = 600) => `${wt} ${px}px ${FONT}`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  const wrap = (c, text, fs, maxW, wt = 600) => {
    c.font = font(fs, wt); const out = []; let cur = '';
    for (const wd of text.split(' ')) { const t = cur ? `${cur} ${wd}` : wd; if (cur && c.measureText(t).width > maxW) { out.push(cur); cur = wd; } else cur = t; }
    if (cur) out.push(cur); return out;
  };
  // design.md section 3: "made by AI" a solid ink pill, navy words; "Drawn by code" a teal outline pill, teal words.
  // (x, y) is the top-left corner. Returns [width, height].
  const pill = (c, text, x, y, fs, kind, a) => {
    c.save(); c.font = font(fs); c.textBaseline = 'middle';
    const tw = c.measureText(text).width, lh = fs * 1.2, ph = Math.round(fs * 0.4 + lh), pw = tw + fs * 1.1;
    if (a > 0.001) {
      c.globalAlpha = a; rr(c, x, y, pw, ph, Math.min(ph / 2, fs * 0.75));
      if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
      else { c.fillStyle = 'rgba(11,20,32,0.8)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
      c.fillText(text, x + fs * 0.55, y + fs * 0.2 + lh * 0.5 + fs * 0.04);
    }
    c.restore(); return [pw, ph];
  };
  // the picture's one AI label, bottom left of the safe box
  const aiLabel = (c, text, a) => { const { s, pad, safeY } = L, fs = Math.round(28 * s), [, ph] = pill(c, text, 0, 0, fs, 'ai', 0); pill(c, text, pad, safeY - pad - ph, fs, 'ai', a); };
  // a dark gradient over the top of the frame, for words set on a picture
  const topShade = (c, depth, a, k = 0.85) => {
    if (a <= 0.001) return; const g = c.createLinearGradient(0, 0, 0, depth);
    g.addColorStop(0, `rgba(11,20,32,${k})`); g.addColorStop(0.55, `rgba(11,20,32,${k * 0.55})`); g.addColorStop(1, 'rgba(11,20,32,0)');
    c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(0, 0, W, depth); c.restore();
  };
  // a dark band behind words in the middle of a picture
  const midShade = (c, y0, y1, a) => {
    if (a <= 0.001) return; const m = (y1 - y0) * 0.6, g = c.createLinearGradient(0, y0 - m, 0, y1 + m);
    g.addColorStop(0, 'rgba(11,20,32,0)'); g.addColorStop(0.3, 'rgba(11,20,32,0.7)'); g.addColorStop(0.7, 'rgba(11,20,32,0.7)'); g.addColorStop(1, 'rgba(11,20,32,0)');
    c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(0, y0 - m, W, y1 - y0 + 2 * m); c.restore();
  };
  // the coral stroke across the frame's top-right corner; k draws it in
  const strike = (c, len, lw, k, a) => {
    if (k <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = CORAL; c.lineWidth = lw; c.lineCap = 'round';
    const x0 = W - len, y0 = lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (len - lw) * k, y0 + (len - lw) * k); c.stroke(); c.restore();
  };

  // set one picture mesh: rect in top-down px, window [x0, y0, w, h] in top-down fractions
  const place = (k, r, win, o = {}) => {
    const { m, u } = pics[k]; m.visible = true;
    m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); m.scale.set(r.w, r.h, 1);
    u.rect.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]); u.sat.value = o.sat ?? 1; u.bright.value = o.bright ?? 1; u.blur.value = o.blur ?? 0; u.feather.value.set(...(o.feather ?? [0, 0])); m.renderOrder = o.order ?? 1;
  };
  const focusOf = (fp) => (L.port ? fp : [0.5, 0.5]);
  // the wipe: the incoming picture slides in from the right over the outgoing one, which moves a little left
  const wipeX = (a, next, t) => { const k = a === 0 ? 1 : ease((t - a) / SL), kn = next == null ? 0 : ease((t - next) / SL); return { k, kn, x: (1 - k) * W - kn * W * 0.3 }; };
  // words on a turn: in once its picture has landed, out before the next wipe starts (so nothing is clipped)
  // a picture's label: full strength the whole time its picture is in place, gone the instant the next wipe starts
  // (design.c: labels never dim with the picture, and never ride a wipe to be clipped)
  const labelA = (a, next, t) => (a === 0 ? sstep(t / 0.15) : sstep((t - a - SL) / 0.12)) * (next == null || t < next ? 1 : 0);
  const wordsA = (a, next, t) => (a === 0 ? sstep(t / 0.25) : sstep((t - a - SL) / 0.25)) * (next == null ? 1 : 1 - sstep((t - next + 0.22) / 0.2));

  // span "storyboard" --------------------------------------------------------------------------------------------
  const story = (t) => {
    const { s, port, pad, safeX, topY } = L, c = hud, w = W, h = H;
    SEQ.forEach((q, j) => {
      const next = SEQ[j + 1]?.a, { kn, x } = wipeX(q.a, next, t);
      if (t < q.a || kn >= 1) return;
      const d = FRAMES[q.i], fp = focusOf(d.fp), push = sstep((t - q.a) / 2.5);
      let sat = 1, bright = 1;
      if (q.i === I_BAD) { const jk = sstep((t - T_VERDICT) / 0.35); sat = lerp(1, 0.25, jk); bright = lerp(1, 0.5, jk); }
      if (q.i === I_WATER) { const dk = sstep((t - T_DARK) / 0.4); sat = lerp(1, 0.75, dk); bright = lerp(1, 0.5, dk); }
      place(q.i, { x, y: 0, w, h }, cover(IA_T2, w / h, fp[0], fp[1], 1 + 0.08 * push), { order: 2 + j, sat, bright });
    });

    // the words of the turn in view: its number, its idea line large at the top, its one label
    const cur = SEQ.reduce((m, q, j) => (t >= q.a ? j : m), 0), q = SEQ[cur], next = SEQ[cur + 1]?.a, d = FRAMES[q.i];
    const a = wordsA(q.a, next, t);
    if (a <= 0.001) return;
    const fs = Math.round((port ? 72 : 64) * s), x = pad + 8 * s, maxW = safeX - 2 * pad - 8 * s;
    // the story's name lands on "for a scene of The story of Agile"; it stays until the verdict
    const storyA = sstep((t - T_STORY) / 0.3) * (q.i === I_BAD || q.i === I_WATER ? 0 : 1);
    topShade(c, h * (port ? 0.36 : 0.46), a);
    c.save(); c.globalAlpha = a; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    let y = topY + 40 * s;
    if (q.i !== I_BAD) {
      c.font = font(Math.round(40 * s)); c.fillStyle = INK; c.globalAlpha = a * 0.75;
      c.fillText(`Frame ${q.i + 1}`, x, y);
      if (storyA > 0) {
        const nw = c.measureText(`Frame ${q.i + 1}`).width; c.globalAlpha = a * storyA; c.fillStyle = INK;
        c.font = font(Math.round(40 * s), 400); c.fillText('The story of Agile', x + nw + 24 * s, y);
      }
      c.globalAlpha = a; c.font = font(fs); c.fillStyle = INK; y += fs * 0.25;
      wrap(c, d.line, fs, maxW).forEach((l) => { y += fs * 1.08; c.fillText(l, x, y); });
    }
    c.restore();

    // the verdict, on "Five of six worked": 5 of 6 large in amber; this frame, the sixth, judged not usable
    if (q.i === I_BAD) {
      const jk = sstep((t - T_VERDICT) / 0.3) * a;
      c.save(); c.globalAlpha = jk; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.shadowColor = 'rgba(11,20,32,0.9)'; c.shadowBlur = 14 * s;
      const big = Math.round((port ? 180 : 150) * s); let yy = topY + big * 0.82;
      c.font = font(big); c.fillStyle = AMBER; c.fillText('5 of 6', x, yy);
      yy += 72 * s; c.font = font(Math.round(64 * s)); c.fillStyle = INK; c.fillText('worked', x, yy);
      c.restore();
      const cy = yy + (port ? 130 : 96) * s, ka = a * sstep((t - T_VERDICT - 0.35) / 0.3);
      midShade(c, cy - 70 * s, cy + 50 * s, ka);
      c.save(); c.globalAlpha = ka; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.font = font(Math.round(64 * s)); c.fillStyle = CORAL; c.fillText('Frame 4: not usable', x, cy);
      // the coral stroke through the words "Frame 4", drawn in left to right, inside the frame
      const fw = c.measureText('Frame 4').width, sk = sstep((t - T_VERDICT - 0.5) / 0.3);
      if (sk > 0) { c.shadowBlur = 0; c.strokeStyle = CORAL; c.lineWidth = 6 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 6 * s, cy - 22 * s); c.lineTo(x - 6 * s + (fw + 12 * s) * sk, cy - 22 * s); c.stroke(); }
      c.font = font(Math.round(36 * s), 400); c.fillStyle = INK; c.fillText(FRAMES[I_BAD].why, x, cy + 52 * s);
      c.restore();
    }
    // the brief, on "before any code is written": our code draws the waterfall's steps over the picture
    if (q.i === I_WATER) sketch(c, t, y + 30 * s, a);
    // the picture's one label, drawn last so no shade dims it: full strength whenever its picture is in place
    aiLabel(c, W_IMG, labelA(q.a, next, t));
  };

  // the steps: four treads across the full width, each a drop lower, then a last fall. A dot at phase p is at that
  // fraction of the way along the path; a fall is quicker than a run, as water is.
  const sketch = (c, t, topY, a0) => {
    const { s, port, safeY } = L, w = W;
    const nS = 4, x0 = 0.05 * w, x1 = 0.95 * w, top = topY + 90 * s, bot = safeY - (port ? 150 : 70) * s;
    const sw = (x1 - x0) / nS, sh = (bot - top) / nS, pts = [];
    for (let j = 0; j < nS; j++) { const y = top + j * sh, xa = x0 + j * sw; pts.push([xa, y], [xa + sw, y]); }
    pts.push([x1, safeY - (port ? 30 : 10) * s]);
    const seg = []; let tot = 0;
    for (let j = 1; j < pts.length; j++) { const l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); seg.push(l); tot += l; }
    const kd = ease((t - T_STEPS) / STEPS) * tot;
    if (kd > 0) {
      c.save(); c.globalAlpha = a0; c.strokeStyle = TEAL; c.lineWidth = 6 * s; c.lineJoin = 'round'; c.lineCap = 'round';
      c.shadowColor = 'rgba(11,20,32,0.9)'; c.shadowBlur = 10 * s;
      c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let acc = 0;
      for (let j = 1; j < pts.length && acc < kd; j++) { const k = clamp((kd - acc) / seg[j - 1]); c.lineTo(lerp(pts[j - 1][0], pts[j][0], k), lerp(pts[j - 1][1], pts[j][1], k)); acc += seg[j - 1]; }
      c.stroke(); c.restore();
    }
    // its label, inside the sketch it names, just above the first tread
    pill(c, W_CODE, pts[0][0], top - 76 * s, Math.round(28 * s), 'code', a0 * sstep((t - T_STEPS) / 0.3));
    const da = sstep((t - T_DOTS) / 0.5); if (da <= 0) return;
    const cost = seg.map((l, j) => (pts[j + 1][0] === pts[j][0] ? l * 0.4 : l)), cTot = cost.reduce((p, q) => p + q, 0);
    c.save(); c.fillStyle = TEAL;
    for (const d of DOTS) {
      const p = (d.ph + (t - T_DOTS) * d.sp) % 1; let cc = p * cTot, j = 0;
      while (j < cost.length - 1 && cc > cost[j]) { cc -= cost[j]; j++; }
      const k = clamp(cc / cost[j]), fall = pts[j + 1][0] === pts[j][0];
      const x = lerp(pts[j][0], pts[j + 1][0], k) + (fall ? 9 * s : 0), y = lerp(pts[j][1], pts[j + 1][1], k) - (fall ? 0 : 10 * s + d.dy * 3 * s);
      const fade = sstep(p / 0.05) * (1 - sstep((p - 0.92) / 0.08));
      c.globalAlpha = a0 * da * fade; c.beginPath(); c.arc(x, y, d.r * s, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  };

  // span "posters" -----------------------------------------------------------------------------------------------
  const posters = (T) => {
    const t = T - SPLIT, { s, port, pad, safeX } = L, c = hud, w = W, h = H;
    // the T4 poster, full frame from the first frame of the span; our code types its title, which rides out with it
    const p0 = POSTERS[0], w0 = wipeX(0, P2, t);
    if (w0.kn < 1) {
      const fp = focusOf(p0.fp);
      place(N, { x: w0.x, y: 0, w, h }, cover(p0.ia, w / h, fp[0], fp[1], 1 + 0.06 * sstep(t / 4.5)), { order: 2 });
      const lines = port ? p0.lines : [p0.title], fs0 = Math.round((port ? 104 : 92) * s);
      c.save(); c.font = font(fs0); const widest = Math.max(...lines.map((l) => c.measureText(l).width)); c.restore();
      const fs = Math.min(fs0, Math.floor(fs0 * (safeX - 2 * pad - 30 * s) / widest)), x = w0.x + pad + 8 * s, y = Math.max(h * p0.ty, L.topY + fs * 0.8);
      const blockH = fs * 1.08 * (lines.length - 1), ta = sstep((t - T_TYPE + 0.3) / 0.3);
      c.save(); c.beginPath(); c.rect(w0.x, 0, (1 - w0.kn) * w - w0.x, h); c.clip();
      topShade(c, y + blockH + 170 * s, ta, 0.75);
      // the title, typed letter by letter by our code, a teal caret at its end
      const n = clamp(Math.floor((t - T_TYPE) / DT) + 1, 0, p0.title.length), done = T_TYPE + p0.title.length * DT;
      c.font = font(fs); c.fillStyle = INK; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
      c.shadowColor = 'rgba(5,10,18,0.8)'; c.shadowBlur = 16 * s;
      let left = n, yy = y, xe = x, ye = y;
      lines.forEach((l, li) => {
        const shown = l.slice(0, Math.max(0, left)); c.fillText(shown, x, yy);
        if (left > 0) { xe = x + c.measureText(shown).width; ye = yy; }
        left -= l.length + 1; if (li < lines.length - 1) yy += fs * 1.08;
      });
      c.shadowBlur = 0;
      const caret = sstep((t - T_TYPE + 0.3) / 0.3) * (1 - sstep((t - done - 0.25) / 0.2));
      if (caret > 0) { c.globalAlpha = caret; c.fillStyle = TEAL; c.fillRect(xe + 4 * s, ye - fs * 0.78, 4 * s, fs * 0.98); }
      c.restore();
      // pills do not ride: they fade before the wipe starts
      const pa = labelA(0, P2, t);
      pill(c, W_CODE_T, pad, yy + 30 * s, Math.round(28 * s), 'code', pa * sstep((t - done) / 0.3));
      aiLabel(c, W_IMG, pa);
    }
    // SR-03 full frame: the model painted its title. In the vertical cut the camera reads the title from left to
    // right; in the landscape cut it pushes in on the letters until they go soft, because they are pixels.
    const w1 = wipeX(P2, null, t);
    if (t >= P2) {
      const p = POSTERS[1], pk = ease((t - T_PAN) / PAN), pa = labelA(P2, null, t);
      if (!port) {
        place(N + 1, { x: w1.x, y: 0, w, h }, cover(p.ia, w / h, lerp(0.5, 0.2, pk), lerp(0.5, 0.11, pk), lerp(1.02, 1.9, pk)), { order: 3 });
        aiLabel(c, W_PAINT, pa);
      } else {
        // the backdrop: the same poster, cover-fit, blurred and darkened, edge to edge
        place(N + 2, { x: w1.x, y: 0, w, h }, cover(p.ia, w / h, 0.5, 0.5, 1), { order: 3, blur: 0.012, bright: 0.5, sat: 0.85 });
        // the sharp copy at the frame's width; the push grows it from its left edge, which stays on the frame's
        // edge (so no side edge ever shows), while the title (0.03 to 0.36 of the picture's width) stays in view
        const z = lerp(1, 2.1, pk), rw = w * z, rh = rw / p.ia, hs = w / p.ia, y0 = h * 0.4 - hs / 2;
        const ay = lerp(y0 + 0.11 * hs, h * 0.3, pk);
        const r = { x: w1.x, y: ay - 0.11 * rh, w: rw, h: rh };
        place(N + 1, r, [0, 0, 1, 1], { order: 4, feather: [0.05, 0.22] });
        // its one label, on the sharp copy, bottom left inside it (above the caption band)
        const fs = Math.round(28 * s), [, ph] = pill(c, W_PAINT, 0, 0, fs, 'ai', 0);
        pill(c, W_PAINT, Math.max(r.x, 0) + pad, Math.min(r.y + r.h, L.safeY) - pad - ph, fs, 'ai', pa);
      }
    }
  };

  const render = (time, w, h) => {
    if (w !== W || h !== H) {
      W = w; H = h; layout(w, h); renderer.setSize(w, h, false); hudCv.width = w; hudCv.height = h;
      camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix();
    }
    let t = clamp(time, 0, meta.seconds);
    if (reduced) t = t < SPLIT ? 10.8 : 17.6;
    for (const p of pics) p.m.visible = false;
    const c = hud; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h); c.globalAlpha = 1;
    if (t < SPLIT) story(t); else posters(t);
    hudTex.needsUpdate = true;
    renderer.render(scene, camera);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
