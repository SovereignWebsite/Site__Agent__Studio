// Beat 6 of the data-centres film 2, "Jobs" (12 s). Honest, not reassuring by decree: no promise of jobs.
// One lit house from the cover's field (the same pentagon, amber outline, one lit window), close up; the camera pushes in
// until its window becomes a frame. Inside it, many rough frames appear, quickly and plentifully: small sketches of this
// film's own pictures (the house field, the campus, the code card, the devices, the path, the cover), drawn as options.
// From 5.5 s they settle into a row of five, each with its other versions stacked behind; one, the cover sketch, is
// chosen: it comes forward and lights, the others step back, dimmer, still there. A hand-drawn tick draws itself on it
// and the word "signed" writes itself under it. End state: the chosen frame lit, ticked, "signed". The words (Dinis Cruz's,
// 30 Nov 2026): "Here, AI makes options." as the options pour in, then "A person chooses, and answers for it." as one is chosen.
// render(t) is a pure function of t: every random choice is made once, in create(), from a fixed-seed PRNG.
// WebGL through the THREE passed in: the picture and type are drawn flat on a 2D canvas each frame; one full-frame shader
// shows it with a soft bloom from its own mipmaps, so lit things glow. A lab scene component (see ../harness.js).
// Apache-2.0. By the studio's scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-jobs-3',
  title: 'Jobs: AI makes options, a person chooses and answers for it',
  beat: 'Beat 6 of film 2, "Jobs". AI can now do some of the work junior designers used to do; that is real. What it cannot do is answer for the work: in this studio a person chooses and signs off every film. Many rough options inside one lit house\'s window; one is chosen, ticked and "signed".',
  seconds: 12,
  sources: [
    { title: 'The studio\'s sign-off rule: Dinis Cruz signs the exact version of every film (site/productions/guides/how-to-brief-a-film.md)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/guides/how-to-brief-a-film.md' },
    { title: 'The same rule in the repository\'s rules for every agent (CLAUDE.md)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/CLAUDE.md' },
    { title: '"Some of the work junior designers used to do": the story editor\'s wording, no figure (site/productions/data-centres/film2-treatment.md)', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/data-centres/film2-treatment.md' },
  ],
};

// ---- Colours and type (as dc-cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', WIN = '#ffe08c';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
// the words, as lines of [text, colour] runs, broken per layout: P (portrait) and L (landscape side columns)
const WORDS = {
  P: { l1: [[['Here, AI makes options.', INK]]],
    l2: [[['A ', INK], ['person', AMBER], [' chooses,', INK]], [['and answers for it.', INK]]] },
  L: { l1: [[['Here, AI makes', INK]], [['options.', INK]]],
    l2: [[['A ', INK], ['person', AMBER], [' chooses,', INK]], [['and answers for it.', INK]]] },
};
const SIGNED = 'signed';   // drawn as a hand-written stroke below, not set in type

// ---- Timing (s) ----
const ZOOM = [0.25, 2.2], POP0 = 0.95, POP1 = 5.0, SETTLE = [5.5, 7.0], CHOOSE = [7.0, 8.2], TICK = [8.6, 9.4], SIGN = [9.5, 10.9];
const END = 11.0;   // the end state is complete here; it holds, still, to 12 s
const L1_AT = 3.0, L2_AT = 8.0;

// ---- The house (cover units: apex at the origin, 26 wide, 27 tall; one lit window 9 x 8.5) ----
const HOUSE = [[-13, 27], [13, 27], [13, 12], [0, 0], [-13, 12]];
const WX0 = -4.5, WX1 = 4.5, WY0 = 13.5, WY1 = 22, WW = WX1 - WX0, WH = WY1 - WY0;
const PITCH = [32, 31];

// ---- Layouts (screen px). win: the window's final top-left and width; s0: the opening scale (px per house unit) ----
const LAY = {
  // portrait: y 880 to 1100 is kept free for captions; every word and the whole window sit above y 880
  P: { label: [18, 200, 26, 24], win: { x: 120, y: 322, w: 480 }, s0: 3.3,
    l1: { x: 360, base: 292, size: 50, maxW: 660, align: 'center' }, l2: { x: 360, base: 856, size: 42, maxW: 660, align: 'center' } },
  L: { label: [40, 26, 22, 22], win: { x: 430, y: 168, w: 420 }, s0: 3.4,
    l1: { x: 400, base: 360, size: 40, maxW: 330, align: 'right' }, l2: { x: 880, base: 360, size: 40, maxW: 360, align: 'left' } },
};

// ---- Helpers ----
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const smooth = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const ease = (v) => { v = clamp(v); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const back = (v) => { v = clamp(v); const c = 1.9; return 1 + (c + 1) * Math.pow(v - 1, 3) + c * Math.pow(v - 1, 2); };
const span = (t, [a, b]) => clamp((t - a) / (b - a));
function prng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }

// Catmull-Rom through points, sampled: the shape of a hand-drawn stroke
function spline(P, n = 10) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const u = k / n, u2 = u * u, u3 = u2 * u;
      out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u3))); }
  }
  out.push(P[P.length - 1].slice()); return out;
}
const lengths = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return L; };

// ---- The sketches: rough versions of this film's own pictures, in card units (x 0..1, y 0..A, a 9:16 frame) ----
const A = 16 / 9;
function makeSketch(type, rnd) {
  const strokes = [], J = (v) => v + (rnd() - 0.5) * 0.03;
  // a rough line: the polyline subdivided, each point nudged a little, plus a lighter second pass beside it
  const rough = (pts, col, w, closed = false, alpha = 1) => {
    const P = closed ? [...pts, pts[0]] : pts, out = [];
    for (let i = 0; i < P.length - 1; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 0.05));
      for (let k = 0; k < n; k++) { const u = k / n; out.push([x0 + (x1 - x0) * u + (rnd() - 0.5) * 0.008, y0 + (y1 - y0) * u + (rnd() - 0.5) * 0.008]); } }
    out.push([P[P.length - 1][0] + (rnd() - 0.5) * 0.008, P[P.length - 1][1] + (rnd() - 0.5) * 0.008]);
    strokes.push({ pts: out, col, w, alpha });
    const dx = (rnd() - 0.5) * 0.012, dy = (rnd() - 0.5) * 0.012;
    strokes.push({ pts: out.map(([x, y], i) => [x + dx + Math.sin(i * 1.7) * 0.003, y + dy]), col, w: w * 0.6, alpha: alpha * 0.4, ghost: true });
  };
  const rect = (x0, y0, x1, y1, col, w, a) => rough([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], col, w, true, a);
  const house = (cx, top, s, col, w) => { rough(HOUSE.map(([x, y]) => [cx + x * s, top + y * s]), col, w, true); rough([[cx - 2 * s, top + 17.5 * s], [cx + 2 * s, top + 17.5 * s]], WIN, w * 2.2); };
  const head = () => { if (rnd() < 0.55) { rough([[0.12, J(0.2)], [0.12 + 0.45 + rnd() * 0.3, J(0.2)]], INK, 3.2, false, 0.7); rough([[0.12, J(0.31)], [0.12 + 0.3 + rnd() * 0.3, J(0.31)]], INK, 3.2, false, 0.7); } };
  const blocks = (x0, y0, x1, y1) => { const bw = (x1 - x0) / 4, bh = (y1 - y0) / 2; rect(x0, y0, x1, y1, INK, 1.4, 0.9);
    for (let c = 1; c < 4; c++) rough([[x0 + c * bw, y0], [x0 + c * bw, y1]], INK, 1.1, false, 0.8); rough([[x0, y0 + bh], [x1, y0 + bh]], INK, 1.1, false, 0.8); };
  head();
  if (type === 0) {             // the house field
    const cols = 4 + Math.floor(rnd() * 2), rows = 5 + Math.floor(rnd() * 2), s = 0.68 / (cols * 32), top = J(0.5);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) house(0.5 + (c - (cols - 1) / 2) * 32 * s * 1.15, top + r * 31 * s * 1.25, s, AMBER, 1.2);
  } else if (type === 1) {      // the campus and its line
    const y0 = J(0.75), w = 0.62 + rnd() * 0.12; rect(0.5 - w / 2 - 0.05, y0 - 0.06, 0.5 + w / 2 + 0.05, y0 + 0.42, INK, 1, 0.55);
    blocks(0.5 - w / 2, y0, 0.5 + w / 2, y0 + 0.36); rough([[0.5, y0 + 0.36], [J(0.5), y0 + 0.62], [0.5, 1.6]], AMBER, 3.4);
  } else if (type === 2) {      // the code card, copying to devices
    const y0 = J(0.58); rect(0.14, y0, 0.86, y0 + 0.46, INK, 1.4);
    for (let i = 0; i < 4; i++) rough([[0.22 + (i % 2) * 0.07, y0 + 0.1 + i * 0.09], [0.22 + (i % 2) * 0.07 + 0.2 + rnd() * 0.32, y0 + 0.1 + i * 0.09]], TEAL, 2.4);
    for (let i = 0; i < 3; i++) { const cx = 0.22 + i * 0.28, yy = y0 + 0.66; rect(cx - 0.08, yy, cx + 0.08, yy + 0.22, INK, 1.2); rough([[cx - 0.015, yy + 0.11], [cx + 0.015, yy + 0.11]], TEAL, 4.5); }
  } else if (type === 3) {      // the devices, each with its small teal light
    const y0 = J(0.68); rect(0.12, y0, 0.58, y0 + 0.3, INK, 1.4); rough([[0.05, y0 + 0.35], [0.65, y0 + 0.35]], INK, 1.6);
    rect(0.66, y0 + 0.02, 0.9, y0 + 0.36, INK, 1.4); rect(0.38, y0 + 0.5, 0.58, y0 + 0.86, INK, 1.4);
    for (const [x, y] of [[0.35, y0 + 0.15], [0.78, y0 + 0.19], [0.48, y0 + 0.68]]) rough([[x - 0.02, y], [x + 0.02, y]], TEAL, 5);
  } else if (type === 4) {      // the path: wandering trails into one line, then lit windows
    const ex = 0.6, ey = J(1.0);
    for (let i = 0; i < 5; i++) { const sy = 0.6 + i * 0.2 + (rnd() - 0.5) * 0.08, pts = [];
      for (let k = 0; k <= 8; k++) { const u = k / 8; pts.push([0.08 + (ex - 0.08) * u, lerp(sy, ey, u * u) + Math.sin(u * 9 + i * 2) * 0.05 * (1 - u)]); }
      rough(pts, TEAL, 1.4, false, 0.85); }
    rough([[ex, ey], [0.78, ey]], INK, 2.8);
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) rect(0.8 + c * 0.07, ey - 0.07 + r * 0.08, 0.85 + c * 0.07, ey - 0.02 + r * 0.08, AMBER, 1.6);
  } else {                      // the cover: the field of homes, the "≈", the campus with its glow
    const s = 0.11 / 32, top = J(0.38);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) house(0.5 + (c - 2.5) * 0.135, top + r * 0.13, s * 1.0, AMBER, 1.1);
    const ay = top + 0.47; for (const dy of [-0.025, 0.025]) { const pts = []; for (let k = 0; k <= 8; k++) pts.push([0.4 + k * 0.025, ay + dy + Math.sin(k / 8 * Math.PI * 2) * 0.018]); rough(pts, AMBER, 2.6); }
    blocks(0.28, ay + 0.12, 0.72, ay + 0.34); rough([[0.12, ay + 0.43], [0.88, ay + 0.43]], AMBER, 3.6, false, 0.9);
  }
  for (const s of strokes) { s.L = lengths(s.pts); s.len = s.L[s.L.length - 1]; }
  // the draw-in order: main strokes in order, each ghost alongside its main
  let acc = 0; const total = strokes.reduce((a, s) => a + (s.ghost ? 0 : s.len), 0);
  for (const s of strokes) { if (!s.ghost) { s.a = acc / total; acc += s.len; s.b = acc / total; } else { const m = strokes[strokes.indexOf(s) - 1]; s.a = m.a; s.b = m.b; } }
  return strokes;
}

// ---- The options: 30 cards, their scatter poses, row slots and stacks ----
const N = 30, SLOTS = 5, CHOSEN = 3, TYPES = [0, 1, 4, 5, 2, 3];
const SCAT = { w: 0.13 }, ROW = { w: 0.165, v: 0.44, pitch: 0.19 }, PICK = { u: 0.5, v: 0.39, w: 0.34 };
function makeCards() {
  const rnd = prng(0x6a0b5), cards = [], order = Array.from({ length: N }, (_, i) => i);
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  for (let i = 0; i < N; i++) {
    const col = i % 6, row = Math.floor(i / 6);
    const slot = i % SLOTS, depth = Math.floor(i / SLOTS);
    const type = depth === 0 ? TYPES[slot] : TYPES[(i * 7 + depth) % 6];
    cards.push({ i, slot, depth, type, sketch: makeSketch(i === CHOSEN ? 5 : type, prng(1000 + i * 97)),
      su: 0.095 + col * 0.162 + (rnd() - 0.5) * 0.035, sv: 0.14 + row * 0.168 + (rnd() - 0.5) * 0.035, rot: (rnd() - 0.5) * 0.16, rot2: (rnd() - 0.5) * 0.03 });
  }
  order.forEach((ci, k) => { cards[ci].at = POP0 + (POP1 - POP0) * Math.pow(k / (N - 1), 0.62); });
  return cards;
}

// ---- The tick and "signed": hand-drawn strokes (tick units: about -0.5..0.5; script units: x-height 1, baseline 0) ----
const TICK_P = spline([[-0.42, -0.06], [-0.3, 0.02], [-0.16, 0.2], [-0.08, 0.27], [0.06, 0.06], [0.24, -0.2], [0.5, -0.52]], 8);
const SCRIPT = [
  // s
  [[-0.15, 0.02], [0.12, -0.4], [0.35, -1.0], [0.46, -0.6], [0.55, -0.22], [0.36, 0.01], [0.16, -0.05], [0.36, -0.02], [0.62, -0.18],
  // i
   [0.82, -0.85], [0.84, -0.3], [0.92, -0.02], [1.1, -0.12],
  // g
   [1.42, -0.62], [1.62, -0.98], [1.42, -0.95], [1.27, -0.6], [1.33, -0.2], [1.55, -0.3], [1.72, -0.95], [1.66, -0.2], [1.6, 0.55], [1.44, 0.82], [1.3, 0.66], [1.48, 0.22], [1.8, -0.08], [2.0, -0.35],
  // n
   [2.12, -0.95], [2.1, -0.45], [2.06, 0.0], [2.14, -0.55], [2.36, -0.95], [2.54, -0.8], [2.54, -0.3], [2.6, -0.02], [2.8, -0.15],
  // e
   [3.1, -0.42], [3.22, -0.78], [3.06, -0.95], [2.92, -0.6], [2.98, -0.12], [3.2, -0.02], [3.42, -0.22],
  // d
   [3.7, -0.75], [3.88, -0.95], [3.66, -0.9], [3.52, -0.5], [3.6, -0.05], [3.82, -0.2], [3.98, -0.9], [4.16, -1.95], [4.08, -1.2], [3.98, -0.4], [4.04, -0.02], [4.3, -0.18]],
];
const SCRIPT_P = spline(SCRIPT[0], 6).map(([x, y]) => [x - y * 0.22, y]);   // a right slant
const DOT = [[0.86 + 1.2 * 0.22, -1.32], [0.9 + 1.25 * 0.22, -1.36]];
const TICK_L = lengths(TICK_P), SCRIPT_L = lengths(SCRIPT_P);

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const pic = document.createElement('canvas'), g = pic.getContext('2d'), tex = new THREE.CanvasTexture(pic);
  tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter;
  const U = { map: { value: tex }, uRes: { value: new THREE.Vector2(720, 1280) }, uGlow: { value: 1 } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform sampler2D map; uniform vec2 uRes; uniform float uGlow; varying vec2 vUv;
      vec3 bright(float lod) { vec3 c = textureLod(map, vUv, lod).rgb; float l = dot(c, vec3(0.3, 0.55, 0.15)); return c * smoothstep(0.32, 0.9, l); }
      void main() {
        vec3 col = texture2D(map, vUv).rgb;
        vec3 glow = bright(2.0) * 0.30 + bright(3.5) * 0.35 + bright(5.0) * 0.40;
        col += glow * vec3(1.0, 0.86, 0.62) * uGlow;
        vec2 fp = vUv * uRes; float n = fract(sin(dot(floor(fp), vec2(12.9898, 78.233))) * 43758.5453);
        col += (n - 0.5) * 0.014;                                   // a fixed, fine grain
        float vig = length((vUv - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.28 * smoothstep(0.35, 0.85, vig);
        gl_FragColor = vec4(col, 1.0); }` });
  const mesh = new THREE.Mesh(quad, mat); mesh.frustumCulled = false; scene.add(mesh);
  const cards = makeCards();

  // ---- drawing helpers on the 2D canvas ----
  const partial = (pts, L, f, widthAt) => {           // the first fraction f of a polyline; widthAt(u) for a tapered line
    const target = f * L[L.length - 1]; if (target <= 0) return;
    if (!widthAt) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) { if (L[i] >= target) { const k = (target - L[i - 1]) / (L[i] - L[i - 1] || 1); g.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); break; } g.lineTo(pts[i][0], pts[i][1]); }
      g.stroke(); return; }
    for (let i = 1; i < pts.length && L[i - 1] < target; i++) { const k = Math.min(1, (target - L[i - 1]) / (L[i] - L[i - 1] || 1));
      g.lineWidth = widthAt(L[i - 1] / L[L.length - 1]); g.beginPath(); g.moveTo(pts[i - 1][0], pts[i - 1][1]); g.lineTo(lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k)); g.stroke(); }
  };
  const taper = (pts, L, f, widthAt) => {             // a stroke as one filled shape whose width follows widthAt(u)
    const target = f * L[L.length - 1], tot = L[L.length - 1], P = [];
    for (let i = 0; i < pts.length; i++) { if (L[i] <= target) P.push([...pts[i], L[i]]); else { const k = (target - L[i - 1]) / (L[i] - L[i - 1] || 1); P.push([lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), target]); break; } }
    if (P.length < 2) return; const lft = [], rgt = [];
    P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1, hw = widthAt(p[2] / tot) / 2;
      lft.push([p[0] - dy / n * hw, p[1] + dx / n * hw]); rgt.push([p[0] + dy / n * hw, p[1] - dx / n * hw]); });
    g.beginPath(); lft.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); for (let i = rgt.length - 1; i >= 0; i--) g.lineTo(rgt[i][0], rgt[i][1]); g.closePath(); g.fill();
  };
  const words = (lines, x, base, size, align, alpha, maxW) => {
    // the lines are broken by hand per layout; the size only shrinks, if the widest line would not fit maxW
    g.font = `700 ${size}px ${FONT}`; const widest = Math.max(...lines.map((ln) => ln.reduce((a, [s]) => a + g.measureText(s).width, 0)));
    if (widest > maxW) { size = Math.floor(size * maxW / widest); g.font = `700 ${size}px ${FONT}`; }
    g.globalAlpha = alpha; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    lines.forEach((ln, li) => { const w = ln.reduce((a, [s]) => a + g.measureText(s).width, 0); let cx = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
      const by = base + (li - (lines.length - 1) / 2) * size * 1.12; for (const [s, c] of ln) { g.fillStyle = c; g.fillText(s, cx, by); cx += g.measureText(s).width; } });
    g.globalAlpha = 1;
  };

  // one option card at (u, v) in window units, width w (window units), rotation, opacity, draw-in progress, light
  function card(c, win, u, v, w, rot, alpha, p, lit, pop) {
    const W = win.w, cx = win.x + u * W, cy = win.y + v * W, pw = w * W * pop, ph = pw * A;
    if (alpha <= 0.01 || pw < 1) return;
    g.save(); g.translate(cx, cy); g.rotate(rot); g.globalAlpha = alpha;
    g.fillStyle = lit > 0 ? `rgb(${Math.round(lerp(14, 26, lit))},${Math.round(lerp(26, 34, lit))},${Math.round(lerp(42, 44, lit))})` : '#0e1a2a';
    g.beginPath(); g.roundRect(-pw / 2, -ph / 2, pw, ph, Math.max(2, pw * 0.04)); g.fill();
    g.lineWidth = lerp(1, Math.max(2.5, pw * 0.018), lit); g.strokeStyle = lit > 0 ? `rgba(255,200,87,${lerp(0.35, 1, lit)})` : 'rgba(244,241,232,0.35)'; g.stroke();
    const k = pw / 100; g.translate(-pw / 2, -ph / 2); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const s of c.sketch) { const f = clamp((p - s.a) / Math.max(0.001, s.b - s.a)); if (f <= 0) continue;
      g.strokeStyle = s.col; g.globalAlpha = alpha * s.alpha * (0.85 + 0.15 * lit); g.lineWidth = Math.max(0.6, s.w * k * 0.55);
      g.save(); g.scale(pw, pw); g.lineWidth /= pw; partial(s.pts, s.L, f); g.restore(); }
    g.restore();
  }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), L = h >= w ? LAY.P : LAY.L;
    if (pic.width !== w || pic.height !== h) { pic.width = w; pic.height = h; renderer.setSize(w, h, false); tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ }
    U.uRes.value.set(w, h);

    // ground
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, NAVY0); bg.addColorStop(1, NAVY1); g.fillStyle = bg; g.fillRect(0, 0, w, h);

    // the camera: from a close view of the field to the window as the frame, zooming about the window's centre
    const z = ease(span(t, ZOOM)), s1 = L.win.w / WW, s = L.s0 * Math.pow(s1 / L.s0, z);
    const drift = 1 + 0.02 * smooth((t - 9.0) / (END - 9.0));       // a slow push in while it is signed, still from END
    const tx = L.win.x + L.win.w / 2, ty = L.win.y + L.win.w * WH / WW / 2;
    const sc = s * drift, hx = tx, hy = ty - (WY0 + WH / 2) * sc;    // the house apex on screen
    const win = { x: hx + WX0 * sc, y: hy + WY0 * sc, w: WW * sc, h: WH * sc };
    const room = smooth((z - 0.12) / 0.38);                         // the window's light turns into a lit room

    // the one house's own warm halo, so it reads as the lit one before the camera moves
    { const hcx = hx, hcy = hy + 15 * sc, hr = 30 * sc, hg = g.createRadialGradient(hcx, hcy, 0, hcx, hcy, hr);
      hg.addColorStop(0, `rgba(255,200,87,${0.22 * (1 - z)})`); hg.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = hg; g.fillRect(hcx - hr, hcy - hr, 2 * hr, 2 * hr); }
    // the field, around the one house: neighbours fly out as the camera pushes in
    g.lineJoin = 'round'; g.lineCap = 'round';
    const lw = Math.min(6, 2 + (sc - 0.69) * 0.07), inside = 1 - smooth((z - 0.72) / 0.22);
    for (let r = -14; r <= 14; r++) for (let c = -8; c <= 8; c++) {
      const ox = hx + c * PITCH[0] * sc, oy = hy + r * PITCH[1] * sc;
      if (ox + 14 * sc < -20 || ox - 14 * sc > w + 20 || oy + 28 * sc < -20 || oy > h + 20) continue;
      const me = r === 0 && c === 0, near = Math.exp(-(c * c + r * r * 1.15) / 2.6), a = me ? inside : 0.62 * near * (1 - smooth((z - 0.05) / 0.4));
      if (a <= 0.03) continue;   // a composed opening: the lit house and a soft ring of neighbours, nothing cropped at the edges
      g.beginPath(); HOUSE.forEach(([x, y], i) => (i ? g.lineTo(ox + x * sc, oy + y * sc) : g.moveTo(ox + x * sc, oy + y * sc))); g.closePath();
      g.fillStyle = `rgba(255,200,87,${me ? 0.06 * inside + 0.02 : 0.06 * a})`; g.fill();
      g.strokeStyle = `rgba(255,200,87,${0.95 * a})`; g.lineWidth = lw; g.stroke();
      if (!me) { g.fillStyle = WIN; g.globalAlpha = Math.min(1, 0.3 + 0.75 * a); g.fillRect(ox + WX0 * sc, oy + WY0 * sc, WW * sc, WH * sc); g.globalAlpha = 1; }
    }

    // the window: lit, then a warm room seen through it, then the frame for the options
    const ww = { x: win.x, y: win.y, w: win.w };
    g.save(); g.beginPath(); g.rect(win.x, win.y, win.w, win.h); g.clip();
    g.fillStyle = WIN; g.fillRect(win.x, win.y, win.w, win.h);
    if (room > 0) {
      const rg = g.createRadialGradient(win.x + win.w / 2, win.y + win.h * 0.3, win.w * 0.05, win.x + win.w / 2, win.y + win.h * 0.5, win.w * 0.8);
      rg.addColorStop(0, '#3d3424'); rg.addColorStop(0.5, '#1d2533'); rg.addColorStop(1, '#0f1a28');
      g.globalAlpha = room; g.fillStyle = rg; g.fillRect(win.x, win.y, win.w, win.h); g.globalAlpha = 1;
      // the frame's own soft inner light along its edges
      const edge = g.createLinearGradient(0, win.y, 0, win.y + win.h * 0.25); edge.addColorStop(0, 'rgba(255,200,87,0.22)'); edge.addColorStop(1, 'rgba(255,200,87,0)');
      g.globalAlpha = room; g.fillStyle = edge; g.fillRect(win.x, win.y, win.w, win.h * 0.25); g.globalAlpha = 1;
    }

    // the options
    const kS = ease(span(t, SETTLE)), kC = ease(span(t, CHOOSE)), hold = smooth((t - 9.4) / (END - 9.4));
    const OTHER_U = [0.12, 0.29, 0.71, null, 0.88];
    const drawList = cards.map((c) => {
      const age = t - c.at; if (age < 0) return null;
      const pop = lerp(0.35, 1, back(age / 0.32)), p = clamp((age - 0.04) / 0.6);
      // scatter pose
      let u = c.su, v = c.sv, cw = SCAT.w, rot = c.rot, alpha = 1, lit = 0;
      // the row: five slots, each with its other versions stacked behind (staggered by depth)
      const ks = ease(clamp((t - SETTLE[0] - c.depth * 0.08) / (SETTLE[1] - SETTLE[0] - 0.32)));
      const ru = 0.5 + (c.slot - 2) * ROW.pitch + c.depth * 0.013, rv = ROW.v - c.depth * 0.02;
      u = lerp(u, ru, ks); v = lerp(v, rv, ks); cw = lerp(cw, ROW.w, ks); rot = lerp(rot, c.depth ? c.rot2 : 0, ks); alpha = lerp(1, 1 - c.depth * 0.17, ks);
      if (c.i === CHOSEN) {            // chosen: forward, larger, lit
        u = lerp(u, PICK.u, kC); v = lerp(v, PICK.v, kC); cw = lerp(cw, PICK.w, kC); lit = kC;
      } else if (kC > 0) {             // the others step back, dimmer, still there
        const ou = c.slot === CHOSEN ? 0.5 : OTHER_U[c.slot];
        u = lerp(u, ou + c.depth * 0.011, kC); v = lerp(v, rv + 0.05, kC); cw = lerp(cw, ROW.w * 0.8, kC);
        alpha *= lerp(1, c.slot === CHOSEN ? 0.22 : 0.45, kC) * (1 - 0.15 * hold);
      }
      const z0 = c.i === CHOSEN ? 1000 + kC : (kS > 0 ? (5 - c.depth) : c.at);   // draw order
      return { c, u, v, cw, rot, alpha, p, lit, pop, z0 };
    }).filter(Boolean).sort((a, b) => a.z0 - b.z0);
    // the room's light gathers behind the chosen frame
    if (kC > 0) { const gx = win.x + PICK.u * win.w, gy = win.y + PICK.v * win.w, gr = g.createRadialGradient(gx, gy, 0, gx, gy, win.w * 0.42);
      gr.addColorStop(0, `rgba(255,200,87,${0.22 * kC * (1 + 0.15 * hold)})`); gr.addColorStop(1, 'rgba(255,200,87,0)'); g.fillStyle = gr; g.fillRect(win.x, win.y, win.w, win.h); }
    for (const d of drawList) card(d.c, ww, d.u, d.v, d.cw, d.rot, d.alpha, d.p, d.lit, d.pop);

    // the tick, drawn by itself on the chosen frame; then "signed" written under it
    const fT = ease(span(t, TICK)), fS = span(t, SIGN);
    const cwp = PICK.w * win.w, ccx = win.x + PICK.u * win.w, ccy = win.y + PICK.v * win.w;
    const cardAt = (cu, cv) => [ccx + (cu - 0.5) * cwp, ccy + (cv - A / 2) * cwp];   // a point on the chosen card, card units
    // the tick sits in the card's lower right corner, clear of its sketch
    if (fT > 0) { g.save(); g.translate(...cardAt(0.7, 1.6)); const k = cwp * 0.52; g.strokeStyle = AMBER; g.lineCap = 'round';
      const pts = TICK_P.map(([x, y]) => [x * k, y * k]);
      g.shadowColor = 'rgba(11,20,32,0.9)'; g.shadowBlur = 12; g.fillStyle = AMBER;
      taper(pts, TICK_L.map((l) => l * k), fT, (u) => k * (0.03 + 0.06 * Math.sin(Math.PI * clamp(0.12 + u * 0.95))));
      g.restore(); }
    if (fS > 0) { const sk = cwp * 0.16, [sx, sy0] = cardAt(0.3, A + 0.33), sy = sy0;   // "signed" just under the card's lower right
      g.save(); g.translate(sx, sy); g.strokeStyle = AMBER; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = Math.max(2, sk * 0.15);
      partial(SCRIPT_P.map(([x, y]) => [x * sk, y * sk]), SCRIPT_L.map((l) => l * sk), clamp(fS / 0.9));
      if (fS > 0.92) { g.beginPath(); g.moveTo(DOT[0][0] * sk, DOT[0][1] * sk); g.lineTo(DOT[1][0] * sk, DOT[1][1] * sk); g.lineWidth = sk * 0.2; g.stroke(); }
      g.restore(); }
    g.restore();   // window clip

    // the window's frame: an amber edge, stronger once it holds the options
    g.strokeStyle = `rgba(255,200,87,${0.6 + 0.4 * room})`; g.lineWidth = lerp(0, Math.max(3, win.w * 0.007), room); if (room > 0) g.strokeRect(win.x, win.y, win.w, win.h);

    // type: a soft scrim under the label line so it reads over the field, then the label, then the two lines
    const ly = L.label[1], scr = g.createLinearGradient(0, 0, 0, ly + 70); scr.addColorStop(0, 'rgba(11,20,32,0.9)'); scr.addColorStop((ly + 30) / (ly + 70), 'rgba(11,20,32,0.82)'); scr.addColorStop(1, 'rgba(11,20,32,0)');
    g.fillStyle = scr; g.fillRect(0, 0, w, ly + 70);
    let lfs = L.label[2]; g.font = `400 ${lfs}px ${FONT}`; const lw0 = g.measureText(LABEL).width, lroom = (h >= w ? w : 576) - 2 * (h >= w ? L.label[0] : 0);
    if (lw0 > lroom) { lfs = Math.max(L.label[3] || 0, Math.floor(lfs * lroom / lw0 * 10) / 10); g.font = `400 ${lfs}px ${FONT}`; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, L.label[0], L.label[1]);
    const a1 = smooth((t - L1_AT) / 0.4), a2 = smooth((t - L2_AT) / 0.4);
    const WD = h >= w ? WORDS.P : WORDS.L;
    if (a1 > 0) words(WD.l1, L.l1.x, L.l1.base + 14 * (1 - a1), L.l1.size, L.l1.align, a1, L.l1.maxW);
    if (a2 > 0) words(WD.l2, L.l2.x, L.l2.base + 14 * (1 - a2), L.l2.size, L.l2.align, a2, L.l2.maxW);

    tex.needsUpdate = true; U.uGlow.value = 0.9 + 0.25 * kC;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); } };
}
