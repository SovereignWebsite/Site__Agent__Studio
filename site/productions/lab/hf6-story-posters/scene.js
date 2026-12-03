// hf6-story-posters, v0.5 of the Higgsfield showreel, vertical first and full frame (Dinis Cruz, 3 Dec 2026: "you're not
// using the full screen"). One 24 second component, played as two spans; each reads on its own. The canvas is the frame:
// every picture runs edge to edge, cover-fit, or the canvas is split edge to edge with gutters of 4 px.
// [0, 12] "storyboard": the six storyboard frames of T2 (about two credits each) fill the whole canvas in turn, each
// pushing in slowly, its idea line large at the top on a dark gradient. Frame 4 is judged where it stands: it drains to
// grey, a coral stroke cuts its corner, "not usable". At 8.4 s the last frame shrinks into a full-bleed grid of all six,
// numbered, verdicts marked; then frame 3, the waterfall, grows back to fill the frame and our code draws its brief over
// it in teal, at full width: steps, and dots of work that only ever fall one way.
// [12, 24] "posters": three posters of T4 and SR-03 fill the canvas in turn. On the first two our code types the title;
// on the third the model painted it, and the camera pushes in on its letters until they go soft, because they are
// pixels. Then the canvas splits into three bands, edge to edge, each still labelled, to compare the two ways.
// Words never go in the band from 70% to 100% of the height (the player's captions), nor in the right-hand 12% of the
// vertical cut. Verdicts and words follow ledger.json (higgsfield.c, 29 Nov 2026) and hf4-storyboard / hf4-mist-posters;
// the look follows design.md (design.c). A lab scene component (see ../harness.js): render(t) is a pure function of t.
// Apache-2.0.

export const meta = {
  id: 'hf6-story-posters',
  title: 'Higgsfield v0.5: storyboard frames, then posters, full frame',
  beat: 'Six storyboard frames, one by one and full frame; five of six worked; gathered into a storyboard, frame 3 briefs a sketch drawn by code. Then three posters full frame, two titled by our code and one with the title painted by the model, split side by side.',
  seconds: 17.7,
  sources: [
    { title: 'Higgsfield ledger (higgsfield.c): T2, T4, SR-03', url: 'https://studio.agents.sovereignweb.site/productions/higgsfield/ledger.json' },
  ],
};

const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const INK = '#f4f1e8', AMBER = '#ffc857', CORAL = '#ff6b5e', NAVY = '#0b1420', TEAL = '#5fd0c5';
const W_IMG = 'Image made by AI', W_CODE = 'Drawn by code', W_CODE_T = 'Drawn by code: the title';
const W_PAINT = 'Image made by AI: title painted by the model';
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
// the posters. title: set by code; lines: its two lines in the vertical cut; ty: where its baseline sits (fraction of h)
const POSTERS = [
  { file: 't4-poster.webp', ia: 640 / 333, title: 'The story of Agile', lines: ['The story', 'of Agile'], ty: 0.2, fp: [0.5, 0.5] },
  { file: 't4-poster-galaxy.webp', ia: 1200 / 624, title: 'A galaxy of agents', lines: ['A galaxy', 'of agents'], ty: 0.46, fp: [0.33, 0.47] },
  { file: 'sr03-poster-title.webp', ia: 1200 / 624, title: null, fp: [0.2, 0.11] },
];

// storyboard timings (s): each frame's arrival, the slide, the judgement of frame 4, the gather, the grid, the brief
const DUR = [0.7, 0.7, 0.7, 0.9, 0.7, 0.7], ARR = DUR.map((_, i) => DUR.slice(0, i).reduce((a, b) => a + b, 0));
const SL = 0.3, T_JUDGE = ARR[I_BAD] + 0.3, JUDGE = 0.3;
const T_GATHER = 4.4, GATHER = 0.65, T_GRIDW = 4.8, T_GROW = 7.2, GROW = 0.6, T_STEPS = 7.7, STEPS = 1.0, T_DOTS = 8.3;
// poster timings, from the start of the span
// the reel plays them galaxy, Agile, SR-03 (the bands keep the order of POSTERS); only Agile's title is typed in the reel
const P_ARR = [1.7, 0, 4.1], P_NEXT = [4.1, 1.7, 1e9], T_TYPE = [2.5, 1e9], DT = 0.04, T_ZOOM = 4.45, ZOOM = 1.0, T_SPLIT = 5.55, SPLIT_D = 0.6;

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;
const lerpR = (a, b, k) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k) });

// the cover window of a picture of aspect ia in a rect of aspect ra, centred near (fx, fy), pushed in by z.
// Returned as [x0, y0, w, h] in top-down fractions of the picture.
const cover = (ia, ra, fx, fy, z) => {
  let w = 1, h = 1; if (ra < ia) w = ra / ia; else h = ia / ra; w /= z; h /= z;
  return [clamp(fx - w / 2, 0, 1 - w), clamp(fy - h / 2, 0, 1 - h), w, h];
};

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
// one picture, edge to edge in its rect: rect = the window in the picture (bottom-up); it can drain to grey and darken
const FS = `precision highp float;
uniform sampler2D map; uniform vec4 rect; uniform float sat, bright;
varying vec2 vUv;
void main(){
  vec3 col = texture2D(map, rect.xy + vUv * rect.zw).rgb;
  float g = dot(col, vec3(0.299, 0.587, 0.114));
  gl_FragColor = vec4(mix(vec3(g), col, sat) * bright, 1.0);
}`;

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 1280, 0, -720, -10, 10);
  const trash = [], keep = (x) => { trash.push(x); return x; };
  const loader = new THREE.TextureLoader();
  const fix = (t) => { t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.colorSpace = THREE.NoColorSpace; return keep(t); };
  const files = [...FRAMES.map((f) => f.file), ...POSTERS.map((p) => p.file)];
  const texs = await Promise.all(files.map((f) => loader.loadAsync(new URL(`../hf-assets/${f}`, import.meta.url).href).then(fix)));

  // the dots of the brief, seeded once (mulberry32, fixed seed)
  let seed = 0x5eed6f;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const DOTS = Array.from({ length: 72 }, () => ({ ph: rnd(), sp: 0.17 + rnd() * 0.08, dy: rnd() * 2 - 1, r: 6 + rnd() * 4 }));

  const unit = keep(new THREE.PlaneGeometry(1, 1)), quad = keep(new THREE.PlaneGeometry(2, 2));
  const pics = texs.map((tx) => {
    const u = { map: { value: tx }, rect: { value: new THREE.Vector4(0, 0, 1, 1) }, sat: { value: 1 }, bright: { value: 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.visible = false; scene.add(m); return { m, u };
  });

  // every word, mark, gradient and line: one canvas over the pictures, redrawn each frame
  const hudCv = document.createElement('canvas'), hud = hudCv.getContext('2d'), hudTex = keep(new THREE.CanvasTexture(hudCv));
  hudTex.minFilter = THREE.LinearFilter; hudTex.generateMipmaps = false; hudTex.colorSpace = THREE.NoColorSpace;
  const hudMesh = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: hudTex } },
    vertexShader: 'varying vec2 v; void main(){ v = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 v; void main(){ gl_FragColor = texture2D(map, v); }' })));
  hudMesh.frustumCulled = false; hudMesh.renderOrder = 50; scene.add(hudMesh);

  // layout: the words' safe box (above 70% of the height; left of 88% of the width in the vertical cut) and the
  // full-bleed grid. Rows share out the visible part above the caption band; the last row runs on under it to the edge.
  let W = 0, H = 0, L = null;
  const G = 4;
  const layout = (w, h) => {
    const port = h > w, s = Math.min(w, h) / 720, safeY = h * 0.7, safeX = port ? w * 0.88 : w, pad = 24 * s;
    const rowH = (safeY - 2 * G) / 3, rows = [[0, rowH], [rowH + G, rowH], [2 * (rowH + G), h - 2 * (rowH + G)]];
    let grid;
    if (port) grid = FRAMES.map((_, i) => { const c = i % 2, r = Math.floor(i / 2), cw = (w - G) / 2; return { x: c * (cw + G), y: rows[r][0], w: cw, h: rows[r][1] }; });
    else {
      const cw = (w - 2 * G) / 3, rh = (safeY - G) / 2;
      grid = FRAMES.map((_, i) => { const c = i % 3, r = Math.floor(i / 3); return { x: c * (cw + G), y: r ? rh + G : 0, w: cw, h: r ? h - rh - G : rh }; });
    }
    // the posters split the canvas: three bands down the vertical cut, three columns across the landscape one
    const bands = port ? rows.map(([y, bh]) => ({ x: 0, y, w, h: bh })) : [0, 1, 2].map((i) => { const cw = (w - 2 * G) / 3; return { x: i * (cw + G), y: 0, w: cw, h }; });
    L = { port, s, safeY, safeX, pad, grid, bands, full: { x: 0, y: 0, w, h } };
  };

  // drawing helpers ------------------------------------------------------------------------------------------------
  const font = (px, wt = 600) => `${wt} ${px}px ${FONT}`;
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  // words that fit maxW at fs, broken into lines
  const wrap = (c, text, fs, maxW, wt = 600) => {
    c.font = font(fs, wt); const out = []; let cur = '';
    for (const wd of text.split(' ')) { const t = cur ? `${cur} ${wd}` : wd; if (cur && c.measureText(t).width > maxW) { out.push(cur); cur = wd; } else cur = t; }
    if (cur) out.push(cur); return out;
  };
  // design.md section 3: "made by AI" a solid ink pill, navy words; "Drawn by code" a teal outline pill, teal words.
  // (x, y) is the top-left corner; if the words do not fit maxW the pill takes two lines, broken after the colon.
  // Returns [width, height].
  const pill = (c, text, x, y, fs, kind, a, maxW = 1e9) => {
    c.save(); c.font = font(fs); c.textBaseline = 'middle';
    let lines = [text]; if (c.measureText(text).width + fs * 1.1 > maxW && text.includes(': ')) { const k = text.indexOf(': '); lines = [text.slice(0, k + 1), text.slice(k + 2)]; }
    const tw = Math.max(...lines.map((l) => c.measureText(l).width)), lh = fs * 1.2, ph = Math.round(fs * 0.4 + lh * lines.length), pw = tw + fs * 1.1;
    if (a > 0.001) {
      c.globalAlpha = a; rr(c, x, y, pw, ph, Math.min(ph / 2, fs * 0.75));
      if (kind === 'ai') { c.fillStyle = INK; c.fill(); c.fillStyle = NAVY; }
      else { c.fillStyle = 'rgba(11,20,32,0.8)'; c.fill(); c.strokeStyle = TEAL; c.lineWidth = 2; c.stroke(); c.fillStyle = TEAL; }
      lines.forEach((l, i) => c.fillText(l, x + fs * 0.55, y + fs * 0.2 + lh * (i + 0.5) + fs * 0.04));
    }
    c.restore(); return [pw, ph];
  };
  // a dark gradient over the top of a rect, for words set on a picture
  const topShade = (c, r, depth, a, k = 0.85) => {
    if (a <= 0.001) return; const g = c.createLinearGradient(0, r.y, 0, r.y + depth);
    g.addColorStop(0, `rgba(11,20,32,${k})`); g.addColorStop(0.55, `rgba(11,20,32,${k * 0.55})`); g.addColorStop(1, 'rgba(11,20,32,0)');
    c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(r.x, r.y, r.w, depth); c.restore();
  };
  // a dark band behind words in the middle of a picture
  const midShade = (c, y0, y1, a) => {
    if (a <= 0.001) return; const m = (y1 - y0) * 0.6, g = c.createLinearGradient(0, y0 - m, 0, y1 + m);
    g.addColorStop(0, 'rgba(11,20,32,0)'); g.addColorStop(0.3, 'rgba(11,20,32,0.62)'); g.addColorStop(0.7, 'rgba(11,20,32,0.62)'); g.addColorStop(1, 'rgba(11,20,32,0)');
    c.save(); c.globalAlpha = a; c.fillStyle = g; c.fillRect(0, y0 - m, W, y1 - y0 + 2 * m); c.restore();
  };
  const tick = (c, x, y, sz, a) => { // an amber check mark in a small navy disc
    c.save(); c.globalAlpha = a; c.fillStyle = NAVY; c.beginPath(); c.arc(x, y, sz, 0, Math.PI * 2); c.fill();
    c.strokeStyle = AMBER; c.lineWidth = 3.5; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - sz * 0.48, y + sz * 0.02); c.lineTo(x - sz * 0.12, y + sz * 0.38); c.lineTo(x + sz * 0.5, y - sz * 0.36); c.stroke(); c.restore();
  };
  // the coral stroke across a rect's top-right corner; k draws it in
  const strike = (c, r, len, lw, k, a) => {
    if (k <= 0 || a <= 0) return; c.save(); c.globalAlpha = a; c.strokeStyle = CORAL; c.lineWidth = lw; c.lineCap = 'round';
    const x0 = r.x + r.w - len, y0 = r.y + lw; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + (len - lw) * k, y0 + (len - lw) * k); c.stroke(); c.restore();
  };

  // set one picture mesh: rect in top-down px, window [x0, y0, w, h] in top-down fractions
  const place = (k, r, win, o = {}) => {
    const { m, u } = pics[k]; m.visible = true;
    m.position.set(r.x + r.w / 2, -(r.y + r.h / 2), 0); m.scale.set(r.w, r.h, 1);
    u.rect.value.set(win[0], 1 - win[1] - win[3], win[2], win[3]); u.sat.value = o.sat ?? 1; u.bright.value = o.bright ?? 1; m.renderOrder = o.order ?? 1;
  };
  const focusOf = (fp) => (L.port ? fp : [0.5, 0.5]);

  // span "storyboard" --------------------------------------------------------------------------------------------
  // how far frame i has slid in (1: in place). Frame 0 is there from the start.
  const slide = (i, t) => (i === 0 ? 1 : ease((t - ARR[i]) / SL));
  const judgeK = (t) => sstep((t - T_JUDGE) / JUDGE);
  const story = (t, w, h) => {
    const { s, port, pad, safeY, safeX, grid, full } = L, c = hud;
    const gk = ease((t - T_GATHER) / GATHER), wk = ease((t - T_GROW) / GROW), jk = judgeK(t);
    const frame = []; // what each frame is doing now
    for (let i = 0; i < N; i++) {
      const k = slide(i, t), kn = i < N - 1 ? slide(i + 1, t) : 0, d = FRAMES[i];
      const inReel = t >= ARR[i] && kn < 1 && t < T_GATHER + GATHER;
      const push = sstep((t - ARR[i]) / (DUR[i] + SL)); // the slow push, while the frame has its turn
      let r = null, z = 1 + 0.1 * push, order = 2 + i;
      if (t < T_GATHER) { if (inReel) r = { x: (1 - k) * w - kn * w * 0.3, y: 0, w, h }; }
      else if (i === N - 1) { r = lerpR(full, grid[i], gk); z = lerp(1.1, 1, gk); order = 20; }
      else { r = grid[i]; z = lerp(1.06, 1, gk); }
      if (i === I_WATER && wk > 0) { r = lerpR(grid[i], full, wk); z = lerp(1, 1.04, wk) + 0.03 * sstep((t - T_GROW - GROW) / 1.5); order = 30; }
      frame.push({ r, z, order, k, kn });
      if (!r) continue;
      const fp = focusOf(d.fp), win = cover(IA_T2, r.w / r.h, fp[0], fp[1], z);
      const bad = !d.ok ? jk : 0, brief = i === I_WATER ? sstep((t - T_GROW - GROW * 0.6) / 0.6) : 0;
      place(i, r, win, { order, sat: lerp(lerp(1, 0.25, bad), 0.75, brief), bright: lerp(lerp(1, 0.42, bad), 0.5, brief) });
    }

    // the reel's words: the idea line of the frame in view, large at the top on a dark gradient; its one label
    const reelA = 1 - sstep((t - T_GATHER) / 0.3);
    const ideaAt = (i, r, a, pa, clipR) => {
      // pa: the label stays as long as its picture is on screen
      c.save(); c.beginPath(); c.rect(r.x, 0, clipR - r.x, h); c.clip();
      pill(c, W_IMG, r.x + pad, safeY - pad - 40 * s, Math.round(28 * s), 'ai', pa); c.restore();
      if (a <= 0.01) return; const d = FRAMES[i], fs = Math.round((port ? 72 : 64) * s), maxW = safeX - 2 * pad - 8 * s;
      topShade(c, { x: r.x, y: 0, w: r.w, h }, h * (port ? 0.34 : 0.42), a);
      c.save(); c.globalAlpha = a * 0.6; c.font = font(Math.round(40 * s)); c.fillStyle = INK; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
      const x = r.x + pad + 8 * s; let y = pad + 40 * s + 8 * s; c.fillText(`${i + 1} of 6`, x, y);
      c.globalAlpha = a; c.font = font(fs);
      const lines = wrap(c, d.line, fs, maxW); y += fs * 0.25;
      lines.forEach((l) => { y += fs * 1.08; c.fillText(l, x, y); });
      c.restore();
    };
    for (let i = 0; i < N; i++) {
      const f = frame[i]; if (!f.r || t >= T_GATHER + 0.3 || (i === I_WATER && wk > 0)) continue;
      // words ride with their picture as it slides in, and fade as the next one covers it
      ideaAt(i, f.r, reelA * (1 - sstep(f.kn / 0.5)) * (i === 0 ? 1 : sstep((f.k - 0.4) / 0.6)), reelA, (1 - f.kn) * w);
    }
    // frame 4, judged where it stands, full frame
    const bf = frame[I_BAD];
    if (bf.r && t < T_GATHER && jk > 0) {
      const a = (1 - sstep(bf.kn / 0.5)), cx = Math.min(w / 2, safeX / 2 + pad / 2), cy = h * 0.5;
      strike(c, bf.r, Math.min(w, h) * 0.2, 12 * s, jk, a);
      midShade(c, cy - 70 * s, cy + 50 * s, a * jk);
      c.save(); c.globalAlpha = a * jk; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
      c.font = font(Math.round(96 * s)); c.fillStyle = CORAL; c.fillText('not usable', bf.r.x + cx, cy);
      c.font = font(Math.round(36 * s), 400); c.fillStyle = INK; c.fillText(FRAMES[I_BAD].why, bf.r.x + cx, cy + 56 * s);
      c.restore();
    }

    // the storyboard: each cell numbered, its idea line, its label at the top (out of the caption band); verdicts
    const ga = sstep((t - T_GRIDW) / 0.35) * (1 - sstep((t - T_GROW) / 0.25));
    const ma = sstep((t - T_GRIDW) / 0.35) * (1 - sstep((t - T_GROW - 0.2) / 0.3)); // marks stay a little longer
    if (t >= T_GATHER) for (let i = 0; i < N; i++) {
      const r = grid[i], d = FRAMES[i];
      if (i === N - 1 && gk < 1) continue;
      if (d.ok) {
        c.save(); c.globalAlpha = ma; c.strokeStyle = AMBER; c.lineWidth = 2.5; c.strokeRect(r.x + 1.25, r.y + 1.25, r.w - 2.5, r.h - 2.5); c.restore();
        tick(c, r.x + r.w - 26 * s, r.y + 26 * s, 16 * s, ma);
      } else {
        strike(c, r, Math.min(r.w, r.h) * 0.36, 7 * s, 1, ma);
      }
      if (ga <= 0.01) continue;
      topShade(c, r, Math.min(r.h, 200 * s), ga);
      const nb = 44 * s, x = r.x + 12 * s, y = r.y + 12 * s;
      c.save(); c.globalAlpha = ga; c.fillStyle = 'rgba(11,20,32,0.88)'; rr(c, x, y, nb, nb, 6 * s); c.fill();
      c.font = font(Math.round(30 * s)); c.fillStyle = INK; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(String(i + 1), x + nb / 2, y + nb * 0.74);
      const fs = Math.round(26 * s), lx = x + nb + 12 * s, maxW = Math.min(r.x + r.w, safeX) - lx - (d.ok ? 52 * s : 12 * s);
      c.textAlign = 'left'; const lines = wrap(c, d.line, fs, maxW); let ly = y + fs * 1.05;
      lines.forEach((l) => { c.fillText(l, lx, ly); ly += fs * 1.15; });
      c.restore();
      const py = Math.max(y + nb + 10 * s, ly - fs * 0.55);
      pill(c, W_IMG, x, py, Math.round(24 * s), 'ai', ga);
      if (!d.ok) {
        c.save(); c.globalAlpha = ga; c.font = font(Math.round(30 * s)); c.fillStyle = CORAL; c.textAlign = 'left';
        c.shadowColor = 'rgba(11,20,32,0.95)'; c.shadowBlur = 8 * s; c.fillText('not usable', x, py + 34 * s + 44 * s); c.restore();
      }
    }

    // the brief: frame 3 back at full frame, darkened; our code draws its steps over it in teal, at full width,
    // and dots of work ride them, only ever falling one way
    if (wk > 0) {
      const a = sstep((t - T_GROW - GROW * 0.5) / 0.5);
      // the idea line returns on its picture
      topShade(c, full, h * (port ? 0.3 : 0.36), a);
      c.save(); c.globalAlpha = a * 0.6; c.font = font(Math.round(40 * s)); c.fillStyle = INK; c.textAlign = 'left';
      const x = pad + 8 * s; let y = pad + 48 * s; c.fillText('3 of 6', x, y);
      const fs = Math.round((port ? 72 : 64) * s); c.globalAlpha = a; c.font = font(fs);
      const lines = wrap(c, FRAMES[I_WATER].line, fs, safeX - 2 * pad - 8 * s); y += fs * 0.25;
      lines.forEach((l) => { y += fs * 1.08; c.fillText(l, x, y); });
      c.restore();
      pill(c, W_IMG, pad, safeY - pad - 40 * s, Math.round(28 * s), 'ai', a);
      const topY = y + 46 * s;
      sketch(c, t, topY, a);
    }
  };

  // the steps: four treads across the full width, each a drop lower, then a last fall. A dot at phase p is at that
  // fraction of the way along the path; a fall is quicker than a run, as water is.
  const sketch = (c, t, topY, a0) => {
    const { s, port, pad, safeY, safeX } = L, w = W;
    const nS = 4, x0 = 0.05 * w, x1 = 0.95 * w, top = topY + 70 * s, bot = safeY - (port ? 150 : 70) * s;
    const sw = (x1 - x0) / nS, sh = (bot - top) / nS, pts = [];
    for (let j = 0; j < nS; j++) { const y = top + j * sh, xa = x0 + j * sw; pts.push([xa, y], [xa + sw, y]); }
    pts.push([x1, safeY - (port ? 30 : 10) * s]);
    const seg = []; let tot = 0;
    for (let j = 1; j < pts.length; j++) { const l = Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]); seg.push(l); tot += l; }
    const kd = ease((t - T_STEPS) / STEPS) * tot;
    c.save(); c.globalAlpha = a0; c.strokeStyle = TEAL; c.lineWidth = 6 * s; c.lineJoin = 'round'; c.lineCap = 'round';
    c.shadowColor = 'rgba(11,20,32,0.9)'; c.shadowBlur = 10 * s;
    c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); let acc = 0;
    for (let j = 1; j < pts.length && acc < kd; j++) { const k = clamp((kd - acc) / seg[j - 1]); c.lineTo(lerp(pts[j - 1][0], pts[j][0], k), lerp(pts[j - 1][1], pts[j][1], k)); acc += seg[j - 1]; }
    c.stroke(); c.restore();
    // its label, inside the sketch it names, just above the first tread
    pill(c, W_CODE, pts[0][0], top - 62 * s, Math.round(28 * s), 'code', a0 * sstep((t - T_STEPS - 0.2) / 0.4));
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
  const typeTitle = (c, p, i, t, x, y, fs, lines, a, align = 'left') => {
    // the title, typed letter by letter by our code, a teal caret at its end; returns the bottom of the last line
    const n = clamp(Math.floor((t - T_TYPE[i]) / DT) + 1, 0, p.title.length), done = T_TYPE[i] + p.title.length * DT;
    c.save(); c.font = font(fs); c.fillStyle = INK; c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.globalAlpha = a;
    c.shadowColor = 'rgba(5,10,18,0.8)'; c.shadowBlur = 16 * L.s;
    let left = n, yy = y, xe = x, ye = y;
    lines.forEach((l, li) => {
      const lw = c.measureText(l).width, lx = align === 'center' ? x - lw / 2 : x, shown = l.slice(0, Math.max(0, left));
      c.fillText(shown, lx, yy); if (left > 0) { xe = lx + c.measureText(shown).width; ye = yy; }
      left -= l.length + 1; if (li < lines.length - 1) yy += fs * 1.08;
    });
    c.shadowBlur = 0;
    const caret = sstep((t - T_TYPE[i] + 0.3) / 0.3) * (1 - sstep((t - done - 0.3) / 0.2));
    if (caret > 0) { c.globalAlpha = a * caret; c.fillStyle = TEAL; c.fillRect(xe + 4 * L.s, ye - fs * 0.78, 4 * L.s, fs * 0.98); }
    c.restore(); return { bottom: yy, done };
  };
  const posters = (T) => {
    const t = T - SPLIT, { s, port, pad, safeY, safeX, bands, full } = L, c = hud, w = W, h = H;
    const sk = ease((t - T_SPLIT) / SPLIT_D);
    const zk = sstep((t - T_ZOOM) / ZOOM);
    POSTERS.forEach((p, i) => {
      const k = P_ARR[i] === 0 ? 1 : ease((t - P_ARR[i]) / SL), kn = ease((t - P_NEXT[i]) / SL);
      const fp = focusOf(p.fp), idx = N + i;
      let r, win;
      if (sk <= 0) {
        if (t < P_ARR[i] || kn >= 1) { pics[idx].m.visible = false; return; }
        r = { x: (1 - k) * w - kn * w * 0.3, y: 0, w, h };
        // a slow push on the first two; on SR-03 a hard push onto its painted title until the letters go soft
        const z = i < 2 ? 1 + 0.06 * sstep((t - P_ARR[i]) / 2.6) : lerp(1.02, (port ? 1.9 : 2.1), zk);
        win = i < 2 ? cover(p.ia, w / h, fp[0], fp[1], z) : cover(p.ia, w / h, lerp(port ? 0.2 : 0.46, 0.2, zk), lerp(0.4, 0.11, zk), z);
      } else {
        // the split: the first two bands open from nothing as SR-03 gives up the canvas to its own band
        const b = bands[i], from = i === 2 ? full : (port ? { x: 0, y: 0, w, h: 0 } : { x: 0, y: 0, w: 0, h });
        r = lerpR(from, b, sk);
        if (r.w < 1 || r.h < 1) { pics[idx].m.visible = false; return; }
        const bfp = i === 2 ? [0.2, 0.0] : (i === 0 ? [0.5, 0.55] : [0.3, 0.5]);
        if (i === 2) {
          const za = lerp(1.02, (port ? 1.9 : 2.1), zk), wa = cover(p.ia, w / h, 0.2, 0.11, za), wb = cover(p.ia, b.w / b.h, bfp[0], bfp[1], 1);
          win = [0, 1, 2, 3].map((j) => lerp(wa[j], wb[j], sk));
        } else win = cover(p.ia, r.w / r.h, bfp[0], bfp[1], 1.04);
      }
      place(idx, r, win, { order: 2 + [1, 0, 2][i] });
    });

    // the reel's words
    const reelA = 1 - sstep((t - T_SPLIT) / 0.25);
    if (reelA > 0) POSTERS.forEach((p, i) => {
      const k = P_ARR[i] === 0 ? 1 : ease((t - P_ARR[i]) / SL), kn = ease((t - P_NEXT[i]) / SL);
      if (t < P_ARR[i] || kn >= 1) return;
      const ox = (1 - k) * w - kn * w * 0.3, a = reelA * (1 - sstep(kn / 0.5)) * (P_ARR[i] === 0 ? sstep(t / 0.3) : sstep((k - 0.4) / 0.6));
      const pa = reelA;
      c.save(); c.beginPath(); c.rect(ox, 0, (1 - kn) * w - ox, h); c.clip();
      if (p.title && i === 1) {
        pill(c, W_IMG, ox + pad, safeY - pad - 40 * s, Math.round(28 * s), 'ai', pa);
      } else if (p.title) {
        const lines = port ? p.lines : [p.title], fs0 = Math.round((port ? 104 : 92) * s);
        c.save(); c.font = font(fs0); const widest = Math.max(...lines.map((l) => c.measureText(l).width)); c.restore();
        const fs = Math.min(fs0, Math.floor(fs0 * (safeX - 2 * pad - 30 * s) / widest)), x = ox + pad + 8 * s, y = h * p.ty;
        const blockH = fs * 1.08 * (lines.length - 1);
        if (i === 0) topShade(c, { x: ox, y: 0, w, h }, y + blockH + 150 * s, a, 0.75); else midShade(c, y - fs, y + blockH + 70 * s, a);
        const { bottom, done } = typeTitle(c, p, i, t, x, y, fs, lines, a);
        pill(c, W_CODE_T, ox + pad, bottom + 26 * s, Math.round(28 * s), 'code', a * sstep((t - done - 0.2) / 0.35));
        pill(c, W_IMG, ox + pad, safeY - pad - 40 * s, Math.round(28 * s), 'ai', pa);
      } else {
        const fs = Math.round(28 * s), [, ph] = pill(c, W_PAINT, 0, 0, fs, 'ai', 0, safeX - 2 * pad);
        pill(c, W_PAINT, ox + pad, safeY - pad - ph, fs, 'ai', pa, safeX - 2 * pad);
      }
      c.restore();
    });

    // the split: each band labelled at its top, out of the caption band
    const ba = sstep((t - T_SPLIT - SPLIT_D * 0.7) / 0.4);
    if (ba > 0) POSTERS.forEach((p, i) => {
      const b = bands[i], maxW = Math.min(b.x + b.w, safeX) - b.x - 2 * pad, fsP = Math.round(24 * s);
      const x = b.x + pad;
      if (p.title) {
        topShade(c, b, Math.min(b.h, 220 * s), ba);
        let fs = Math.round((port ? 56 : 44) * s); c.save(); c.font = font(fs); const tw = c.measureText(p.title).width; c.restore();
        if (tw > maxW) fs = Math.floor(fs * maxW / tw);
        c.save(); c.globalAlpha = ba; c.font = font(fs); c.fillStyle = INK; c.textBaseline = 'alphabetic'; c.shadowColor = 'rgba(5,10,18,0.8)'; c.shadowBlur = 12 * s;
        const y = b.y + pad + fs * 0.9; c.fillText(p.title, x, y); c.restore();
        const [pw, ph] = pill(c, W_IMG, x, y + 18 * s, fsP, 'ai', ba);
        // the code pill beside the AI pill if both fit, else under it
        const [cw] = pill(c, W_CODE_T, 0, 0, fsP, 'code', 0);
        if (pw + 10 * s + cw <= maxW) pill(c, W_CODE_T, x + pw + 10 * s, y + 18 * s, fsP, 'code', ba);
        else pill(c, W_CODE_T, x, y + 18 * s + ph + 8 * s, fsP, 'code', ba, maxW);
      } else {
        // SR-03's own painted title sits at the top of its picture; its label goes under it
        const win = cover(p.ia, b.w / b.h, 0.2, 0, 1), ty = b.y + ((0.2 - win[1]) / win[3]) * b.h;
        pill(c, W_PAINT, x, Math.min(ty + 10 * s, safeY - 90 * s), fsP, 'ai', ba, maxW);
      }
    });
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
    if (t < SPLIT) story(t, w, h); else posters(t);
    hudTex.needsUpdate = true;
    renderer.render(scene, camera);
  };
  const dispose = () => { for (const x of trash) x.dispose(); renderer.dispose(); };
  return { render, dispose };
}
