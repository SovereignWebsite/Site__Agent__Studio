// Film 1, beat 4, "Our own example" (13 s, horizontal). Code beside frame. Left, a code card: the ten lines on it are
// this scene's own drawing lines, copied verbatim from the block in render() below (only the indentation is dropped).
// 0 to 3.1 s the card types them in, once, its lit line following the typing; meanwhile, from 0.3 s, the generic tablet
// on the right (screen on from the start: no empty tablet, v0.2) draws this film's cover in miniature, stroke by
// stroke: the ground, the calm slate monolith, its power line; from 3.6 to 5.55 s the card's lit line steps down one
// line at a time and a teal thread runs from it to the pen as it draws the small tablet, its lit screen and frame, its
// light. At 6.0 s "No model runs when the film plays." comes up.
// From 8.5 s the card has done its work and fades; the tablet glides to the centre and shrinks, and from behind it a row
// field of many small devices slides out, loosely, in staggered rows that run off the frame, each drawing a tiny frame
// and lighting a small teal light: devices in general, not a count (v0.2: never eight, never countable at a glance;
// some sit behind the tablet). The counts and their date come up above. 11 to 12.4 s a light
// runs along the row; the end state holds from 12.4 s. Nothing suggests a model runs at play time: only code draws.
// render(t) is a pure function of t; nothing random. WebGL through the THREE passed in: a full-frame shader draws the
// ground and the halos; a 2D canvas on a second quad carries the strokes, the code and the type. Landscape keeps y 530
// to 660 free for captions, portrait y 880 to 1100. A lab scene component (see ../harness.js). Apache-2.0. By the
// studio's scene-smith.

// ---- The counts on screen (the article's "Our own example"; leaves out the one production that uses generated media) ----
const PRODUCTIONS = 8, VERSIONS = 45, COUNTED = '30 Nov 2026';

export const meta = {
  id: 'dc1-proof-2',
  title: 'Our own example: written once, drawn on a device',
  beat: 'Beat 4 of film 1, "Our own example". AI agents wrote the script and the code once; the code card\'s lines (this scene\'s own code) light one by one as a device (a tablet) draws the film\'s cover, stroke by stroke; then the studio\'s other films, each drawn on a device. No model runs when the film plays.',
  seconds: 13,
  sources: [
    { title: `Dinis Cruz, "Data centres are the wrong conversation", section "Our own example" (${PRODUCTIONS} productions, ${VERSIONS} versions, counted ${COUNTED}, leaving out the one production that uses generated media)`, url: 'https://newsroom.sgit.ai/articles/data-centres-are-the-wrong-conversation.html' },
    { title: 'The code on the card: this scene, lab/dc1-proof/scene.js', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/blob/dev/site/productions/lab/dc1-proof/scene.js' },
  ],
};

// ---- Colours and type (the cover's) ----
const NAVY0 = '#0b1420', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONOF = '"JetBrains Mono", "DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const NOMODEL = 'No model runs when the film plays.';
const COUNTS = `${PRODUCTIONS} productions · ${VERSIONS} versions · all drawn on a device`;
const COUNTED_LINE = `studio repository, counted ${COUNTED}`;

// ---- The card: the drawing block in render(), verbatim (keep the two in step; the card's timing is read from it) ----
const CODE = [
  'ground(g, M, (t - 0.3) / 0.4);',
  'face(g, M, (t - 0.75) / 0.8);',
  'roof(g, M, (t - 1.6) / 0.35);',
  'side(g, M, (t - 2.0) / 0.35);',
  'power(g, M, (t - 2.4) / 0.5);',
  'tablet(g, T, (t - 3.6) / 0.45);',
  'screen(g, T, (t - 4.05) / 0.3);',
  'house(g, T, (t - 4.4) / 0.4);',
  'sun(g, T, (t - 4.85) / 0.35);',
  'light(g, T, (t - 5.25) / 0.3);',
];
const tokens = (s) => s.match(/[A-Za-z_]\w*|\d+(\.\d+)?|\s+|./g);
const STEP = CODE.map((s) => s.match(/\(t - ([\d.]+)\) \/ ([\d.]+)/).slice(1).map(Number));   // [start, length] of each
const DONE = Math.max(...STEP.map(([a, d]) => a + d));                                        // 5.55 s: the frame is complete

// ---- Timing (s) ----
const TYPE0 = 0.35, TYPE1 = 3.1, BACK = 3.25, MOVE = 8.5, MOVED = 9.4, WAVE = 11.0, END = 12.4;
const TOTAL = CODE.join('').length;
// the card's events: [time, lit line (-1 none), typing?]; the view keeps the lit line in the middle
const EV = [];
{ let n = 0; CODE.forEach((s, i) => { EV.push([TYPE0 + n / TOTAL * (TYPE1 - TYPE0), i, true]); n += s.length; }); }
// strokes drawn while the card is still typing are lit by the typing, so only the later ones get their own step
EV.push([BACK, -1, false]); STEP.forEach(([a], i) => { if (a > BACK) EV.push([a, i, false]); }); EV.push([DONE + 0.1, -1, false]);

// ---- The cover in miniature, in picture units (260 x 152, origin at the screen's top-left) ----
const PW = 260, PH = 152, GY = 134;
const M = { x0: 40, y0: 34, x1: 162, y1: GY, dx: 12, dy: -9, py: 112 };
const T = { x0: 206, y0: 102, x1: 230, y1: GY };
const TS = { x0: T.x0 + 3, y0: T.y0 + 3, x1: T.x1 - 3, y1: T.y1 - 7 }, TL = [(T.x0 + T.x1) / 2, T.y1 - 3.4];
const FACE = [[M.x0, M.y1], [M.x0, M.y0], [M.x1, M.y0], [M.x1, M.y1], [M.x0, M.y1]];
const ROOF = [[M.x0, M.y0], [M.x0 + M.dx, M.y0 + M.dy], [M.x1 + M.dx, M.y0 + M.dy], [M.x1, M.y0]];
const SIDE = [[M.x1, M.y0], [M.x1 + M.dx, M.y0 + M.dy], [M.x1 + M.dx, M.y1 + M.dy], [M.x1, M.y1]];
const sx = (u) => TS.x0 + u * (TS.x1 - TS.x0), sy = (v) => TS.y0 + v * (TS.y1 - TS.y0);
const HOUSE = [[0.12, 0.88], [0.12, 0.52], [0.42, 0.3], [0.72, 0.52], [0.72, 0.88]].map(([u, v]) => [sx(u), sy(v)]);
const SUN = Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 6; return [sx(0.74 + 0.15 * Math.cos(a)), sy(0.2 + 0.11 * Math.sin(a))]; });

// ---- The row of small devices (an illustration of the studio's other films) and their tiny frames, in a unit box ----
// a loose field, not a countable row: staggered rows that run off the frame, a fixed-seed jitter, the ones behind the
// tablet hidden; built per layout, at most TILES
const TILES = 48;
function field(rows, step, x0, x1, jit, seed, hide) {
  let q = seed; const r = () => { q = (q * 16807) % 2147483647; return q / 2147483647; }, out = [];
  rows.forEach((y, k) => { for (let x = x0 + (k % 2) * step / 2; x <= x1; x += step) out.push([x + (r() - 0.5) * jit, y + (r() - 0.5) * jit * 0.6]); });
  const keep = out.filter(([x, y]) => !(Math.abs(x) < hide[0] && Math.abs(y) < hide[1]));
  if (keep.length > TILES) throw new Error('too many tiles'); return keep;
}
const wv = (y, a, ph) => Array.from({ length: 13 }, (_, i) => [0.1 + 0.8 * i / 12, y + a * Math.sin(i / 12 * Math.PI * 2 + ph)]);
const MOTIFS = [
  [[[0.1, 0.85], [0.9, 0.85]], [[0.2, 0.85], [0.2, 0.55], [0.42, 0.35], [0.64, 0.55], [0.64, 0.85]], Array.from({ length: 9 }, (_, i) => [0.8 + 0.1 * Math.cos(i * Math.PI / 4), 0.25 + 0.1 * Math.sin(i * Math.PI / 4)])],
  [wv(0.35, 0.12, 0), wv(0.6, 0.12, 1.5), wv(0.82, 0.08, 3)],
  [[[0.1, 0.85], [0.9, 0.85]], [[0.25, 0.85], [0.25, 0.6]], [[0.45, 0.85], [0.45, 0.4]], [[0.65, 0.85], [0.65, 0.22]]],
  [[[0.08, 0.85], [0.92, 0.85]], [[0.15, 0.85], [0.15, 0.3], [0.6, 0.3], [0.6, 0.85]], [[0.74, 0.85], [0.74, 0.66], [0.84, 0.66], [0.84, 0.85]]],
  [[[0.08, 0.2], [0.45, 0.5], [0.92, 0.5]], [[0.08, 0.5], [0.45, 0.5]], [[0.08, 0.8], [0.45, 0.5]]],
  [[[0.1, 0.85], [0.3, 0.5], [0.5, 0.7], [0.72, 0.3], [0.9, 0.45]], [[0.1, 0.85], [0.9, 0.85]]],
];
const KIND = ['tab', 'phone', 'laptop'];

// ---- Layouts (screen px). L: 1280 x 720, captions y 530 to 660. P: 720 x 1280, captions y 880 to 1100. ----
const LAY = {
  L: { label: [640, 20, 24, 900], head: { cx: 640, nm: [NOMODEL], nmSize: 40, nmBase: 120, cl: [COUNTS], clSize: 36, clBase: 104, dt: 144, dtSize: 24 },
    card: [44, 202, 556, 204], code: 24, lh: 34, tab: [636, 166, 600, 356], bez: 22, endC: [640, 362], endS: 0.74, tileS: 0.85,
    pos: field([-104, 0, 104], 94, -660, 660, 22, 7, [230, 140]) },
  // v0.4 (portrait for Reels and Shorts): the label and the code at 26 px; the tablet a little narrower
  P: { label: [360, 40, 26, 680], head: { cx: 360, nm: ['No model runs', 'when the film plays.'], nmSize: 50, nmBase: 220, cl: ['8 productions · 45 versions ·', 'all drawn on a device'], clSize: 38, clBase: 196, dt: 300, dtSize: 26 },
    card: [24, 356, 672, 214], code: 26, lh: 36, tab: [52, 592, 616, 280], bez: 20, endC: [360, 628], endS: 0.6, tileS: 0.8,
    pos: field([-252, -168, 0, 168, 250], 112, -400, 400, 16, 11, [200, 100]) },
};
// the portrait counts are the one line, broken at a space
if (LAY.P.head.cl.join(' ') !== COUNTS) LAY.P.head.cl = [COUNTS];

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (v) => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
const win = (t, a, b) => smooth((t - a) / (b - a));
const ease = (v) => { v = clamp(v, 0, 1); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const lerp = (a, b, k) => a + (b - a) * k;

// draw the first fraction p of a polyline; returns the tip
function partial(g, pts, p) {
  let len = 0; const seg = [];
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); len += d; }
  let left = len * clamp(p, 0, 1); g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let tip = pts[0];
  for (let i = 1; i < pts.length && left > 0; i++) {
    const k = Math.min(1, left / seg[i - 1]), a = pts[i - 1], b = pts[i];
    tip = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; g.lineTo(tip[0], tip[1]); left -= seg[i - 1];
  }
  g.stroke(); return tip;
}
const rrPts = (x, y, w, h, r) => { const p = [], arc = (cx, cy, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + i / 6 * Math.PI / 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } };
  arc(x + r, y + r, Math.PI); arc(x + w - r, y + r, -Math.PI / 2); arc(x + w - r, y + h - r, 0); arc(x + r, y + h - r, Math.PI / 2); p.push(p[0]); return p; };
const fillPoly = (g, pts) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const q of pts.slice(1)) g.lineTo(q[0], q[1]); g.closePath(); g.fill(); };

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const V4 = () => ({ value: new THREE.Vector4() });
  const U = { uRes: { value: new THREE.Vector2(1280, 720) }, uCard: V4(), uTab: V4(), uLight: V4(), uK: V4(),
    uTiles: { value: Array.from({ length: TILES }, () => new THREE.Vector3()) },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3('#12263a') }, uAmber: { value: v3(AMBER) }, uTeal: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes; uniform vec4 uCard, uTab, uLight, uK; uniform vec3 uTiles[${TILES}]; uniform vec3 uNavy0, uNavy1, uAmber, uTeal;
float sdBox(vec2 p, vec4 r) { vec2 c = (r.xy + r.zw) * 0.5, h = (r.zw - r.xy) * 0.5, d = abs(p - c) - h; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.8)); col *= 1.0 - 0.25 * smoothstep(0.35, 0.85, vig);
  // the card's faint teal halo, brighter while it types
  float dc = max(sdBox(fp, uCard), 0.0);
  col += uTeal * uK.x * (0.05 + 0.04 * uK.y) * exp(-dc / 46.0);
  // the tablet's halo: teal once its screen is on, a little amber as the frame's power line lands
  float dt = max(sdBox(fp, uTab), 0.0);
  col += uTeal * uK.z * 0.07 * exp(-dt / 40.0) + uTeal * uK.w * 0.05 * exp(-dt / 120.0);
  // the tablet's own small light
  float dl = length(fp - uLight.xy);
  col += uTeal * uLight.w * (0.35 * exp(-dl / 12.0) + 0.12 * exp(-dl / 60.0));
  // the row's lights: many small teal lights
  for (int i = 0; i < ${TILES}; i++) { vec3 L = uTiles[i]; float d = length(fp - L.xy); col += uTeal * L.z * (0.30 * exp(-d / 9.0) + 0.09 * exp(-d / 46.0)); }
  col += (hash(fp) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);
  try { await Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('400 24px Inter'), document.fonts.load(`500 24px ${MONOF}`)]); } catch (e) { /* the fallback fonts */ }

  // ---- the drawing helpers the card's code calls; each moves the pen while it is mid-stroke ----
  let pen = null, mini = 0, powerK = 0;
  const tipAt = (tip, p) => { if (p > 0 && p < 1) { const m = g.getTransform(), q = m.transformPoint(new DOMPoint(tip[0], tip[1])); pen = [q.x, q.y]; } };
  const after = (p, d) => clamp((p - 1) / d, 0, 1);
  function ground(g, m, p) {
    if (p <= 0) return; g.strokeStyle = 'rgba(244,241,232,0.45)'; g.lineWidth = 1; tipAt(partial(g, [[6, GY], [PW - 6, GY]], p), p);
  }
  function face(g, m, p) {
    if (p <= 0) return; const f = after(p, 0.5);
    if (f > 0) { const gr = g.createLinearGradient(0, m.y0, 0, m.y1); gr.addColorStop(0, '#3b5479'); gr.addColorStop(1, '#2c4060');
      g.globalAlpha = f; g.fillStyle = gr; g.fillRect(m.x0, m.y0, m.x1 - m.x0, m.y1 - m.y0); g.globalAlpha = 1; }
    g.strokeStyle = INK; g.lineWidth = 1.2; tipAt(partial(g, FACE, p), p);
  }
  function quad4(g, pts, p, fill) {
    if (p <= 0) return; const f = after(p, 0.5);
    if (f > 0) { g.globalAlpha = f; g.fillStyle = fill; fillPoly(g, pts); g.globalAlpha = 1; }
    g.strokeStyle = INK; g.lineWidth = 1.2; tipAt(partial(g, [...pts, pts[0]], p), p);
  }
  const roof = (g, m, p) => quad4(g, ROOF, p, '#4a6590');
  const side = (g, m, p) => quad4(g, SIDE, p, '#26384f');
  function power(g, m, p) {
    if (p <= 0) return; powerK = clamp(p, 0, 1); g.strokeStyle = AMBER; g.lineWidth = 3.4; g.lineCap = 'butt';
    tipAt(partial(g, [[-6, m.py], [m.x0 - 0.6, m.py]], p), p); g.lineCap = 'round';
  }
  function tablet(g, k, p) {
    if (p <= 0) return; const f = after(p, 0.3);
    if (f > 0) { g.globalAlpha = f; g.fillStyle = '#10202f'; g.beginPath(); g.roundRect(k.x0, k.y0, k.x1 - k.x0, k.y1 - k.y0, 3); g.fill(); g.globalAlpha = 1; }
    g.strokeStyle = INK; g.lineWidth = 1.3; tipAt(partial(g, rrPts(k.x0, k.y0, k.x1 - k.x0, k.y1 - k.y0, 3), p), p);
  }
  function screen(g, k, p) {
    if (p <= 0) return; const f = after(p, 0.4);
    if (f > 0) { const gr = g.createLinearGradient(0, TS.y0, 0, TS.y1); gr.addColorStop(0, '#78ddd3'); gr.addColorStop(1, '#4cb3a9');
      g.globalAlpha = f; g.fillStyle = gr; g.fillRect(TS.x0, TS.y0, TS.x1 - TS.x0, TS.y1 - TS.y0); g.globalAlpha = 1; }
    g.strokeStyle = 'rgba(244,241,232,0.7)'; g.lineWidth = 0.6;
    tipAt(partial(g, [[TS.x0, TS.y0], [TS.x1, TS.y0], [TS.x1, TS.y1], [TS.x0, TS.y1], [TS.x0, TS.y0]], p), p);
  }
  function house(g, k, p) { if (p <= 0) return; g.strokeStyle = NAVY0; g.lineWidth = 1; tipAt(partial(g, HOUSE, p), p); }
  function sun(g, k, p) { if (p <= 0) return; g.strokeStyle = NAVY0; g.lineWidth = 1; tipAt(partial(g, SUN, p), p); }
  function light(g, k, p) {
    if (p <= 0) return; mini = smooth(p); g.fillStyle = TEAL; g.globalAlpha = 0.35 + 0.65 * mini;
    g.beginPath(); g.arc(TL[0], TL[1], 1.3, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    const m = g.getTransform(), q = m.transformPoint(new DOMPoint(TL[0], TL[1])); mini = [q.x, q.y, mini];
  }
  const glowAt = (x, y, r, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(190,255,248,${a})`); gr.addColorStop(0.3, `rgba(95,208,197,${a * 0.5})`); gr.addColorStop(1, 'rgba(95,208,197,0)');
    g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); };

  // one small device of the row, centred at (x, y), its frame drawn to q, its light at l
  function device(kind, motif, x, y, s, a, q, l) {
    const W = kind === 'phone' ? 36 : kind === 'laptop' ? 70 : 74, H = kind === 'phone' ? 62 : kind === 'laptop' ? 46 : 52;
    const w = W * s, h = H * s, x0 = x - w / 2, y0 = y - h / 2, bz = (kind === 'phone' ? 4 : 5) * s, lb = kind === 'laptop' ? 0 : 6 * s;
    g.globalAlpha = a; g.fillStyle = '#0e1c2a'; g.beginPath(); g.roundRect(x0, y0, w, h, 6 * s); g.fill();
    g.strokeStyle = INK; g.lineWidth = 2 * s; g.stroke();
    if (kind === 'laptop') { g.beginPath(); g.moveTo(x0 - 8 * s, y0 + h + 4 * s); g.lineTo(x0 + w + 8 * s, y0 + h + 4 * s); g.lineWidth = 3 * s; g.stroke(); }
    const X0 = x0 + bz, Y0 = y0 + bz, sw = w - 2 * bz, sh = h - 2 * bz - lb;
    if (q > 0) {
      g.globalAlpha = a * smooth(q * 3); const gr = g.createLinearGradient(0, Y0, 0, Y0 + sh); gr.addColorStop(0, '#78ddd3'); gr.addColorStop(1, '#4cb3a9');
      g.fillStyle = gr; g.fillRect(X0, Y0, sw, sh);
      g.globalAlpha = a; g.strokeStyle = NAVY0; g.lineWidth = 1.4 * s;
      const strokes = MOTIFS[motif], n = strokes.length;
      strokes.forEach((pts, i) => partial(g, pts.map(([u, v]) => [X0 + u * sw, Y0 + v * sh]), q * n - i));
    }
    g.globalAlpha = 1;
    const lx = x, ly = kind === 'laptop' ? y0 + h + 4 * s : y0 + h - bz - lb / 2 + 1 * s;
    if (l > 0) { g.fillStyle = TEAL; g.globalAlpha = a * Math.min(1, l); g.beginPath(); g.arc(lx, ly, 2.2 * s, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
    return [lx, ly];
  }

  let size = '';
  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds), P = h > w, L = P ? LAY.P : LAY.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the switch of orientation would stretch the old picture */ U.uRes.value.set(w, h); }
    pen = null; mini = 0; powerK = 0;
    g.clearRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
    const [cx, cy, cw, ch] = L.card, [tx, ty, tw, th] = L.tab, bz = L.bez;
    const mv = ease((t - MOVE) / (MOVED - MOVE)), cardA = 1 - win(t, MOVE, MOVE + 0.6), cardIn = win(t, 0, 0.3) * cardA;
    const tcx = tx + tw / 2, tcy = ty + th / 2, s = lerp(1, L.endS, mv), ocx = lerp(tcx, L.endC[0], mv), ocy = lerp(tcy, L.endC[1], mv);

    // ---- the label line ----
    g.textBaseline = 'top'; g.textAlign = 'center'; g.font = `400 ${L.label[2]}px ${FONT}`;
    { const m = g.measureText(LABEL).width; g.letterSpacing = m > L.label[3] ? `${-Math.min(0.8, (m - L.label[3]) / LABEL.length).toFixed(2)}px` : '0px'; }
    g.fillStyle = 'rgba(244,241,232,0.7)'; g.fillText(LABEL, L.label[0], L.label[1]); g.letterSpacing = '0px';

    // ---- the row of devices: slides out from behind the tablet, each draws its frame and lights ----
    const tiles = U.uTiles.value;
    const order = L.pos.map(([px, py]) => Math.hypot(px, py * 0.8)).map((d, i, a) => a.filter((e) => e < d).length);
    for (const i of [...L.pos.keys()].sort((a, b) => order[b] - order[a])) {
      const [px, py] = L.pos[i], dist = Math.hypot(px, py) / 128; tiles[i].set(-99, -99, 0);
      const a0 = MOVE + 0.25 + order[i] * 0.035, out = ease((t - a0) / 0.6); if (out <= 0) continue;
      const kind = KIND[(i * 7 + (i >> 2)) % 3], sc = L.tileS * (1 - 0.04 * dist), x = L.endC[0] + px * out, y = L.endC[1] + py * out + (kind === 'laptop' ? -4 : 0);
      const q = clamp((t - a0 - 0.4) / 0.55, 0, 1), on = win(t, a0 + 0.9, a0 + 1.1);
      const xn = (x / w), wave = Math.exp(-Math.pow((t - WAVE - xn * 1.1) / 0.16, 2));
      const fade = Math.min(1, out * 2) * (1 - 0.05 * dist);
      const [lx, ly] = device(kind, (i * 5) % MOTIFS.length, x, y, sc, fade, q, on);
      tiles[i].set(lx, ly, on * fade * (0.7 + 0.8 * wave));
    }

    // ---- the code card: five lines in view, the lit one in the middle, fading above and below ----
    let hot = -1, hotAt = 0, typing = false, centre = 2, from = 2;
    for (const [s0, i, ty0] of EV) if (t >= s0) { hot = i; hotAt = s0; typing = ty0; from = centre; centre = i >= 0 ? clamp(i, 2, CODE.length - 3) : (s0 === BACK ? 2 : centre); }
    const hotK = hot < 0 ? 0 : win(t, hotAt, hotAt + 0.08), scroll = from + (centre - from) * win(t, hotAt, hotAt + 0.22);
    const chars = reduced ? TOTAL : Math.floor(clamp((t - TYPE0) / (TYPE1 - TYPE0), 0, 1) * TOTAL);
    let hotEnd = null;
    if (cardIn > 0.002) {
      g.globalAlpha = cardIn; g.fillStyle = 'rgba(7,15,24,0.92)'; g.beginPath(); g.roundRect(cx, cy, cw, ch, 14); g.fill();
      g.strokeStyle = 'rgba(95,208,197,0.55)'; g.lineWidth = 1.5; g.beginPath(); g.roundRect(cx + 0.5, cy + 0.5, cw - 1, ch - 1, 14); g.stroke();
      g.fillStyle = TEAL; g.fillRect(cx + 1, cy + 18, 3, ch - 36);
      let used = 0, cursor = null; const midY = cy + ch / 2;
      g.save(); g.beginPath(); g.rect(cx + 2, cy + 2, cw - 4, ch - 4); g.clip();
      g.font = `500 ${L.code}px ${MONOF}`; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
      CODE.forEach((line, i) => {
        const shown = clamp(chars - used, 0, line.length); used += line.length;
        const d = i - scroll; if (Math.abs(d) > 3.2) return;
        const y = midY + d * L.lh - L.lh / 2, base = y + L.lh * 0.72, x0 = cx + 26, fade = 1 - smooth((Math.abs(d) - 1.4) / 1.3);
        const isHot = i === hot, k = isHot ? hotK * (typing ? 0.6 : 1) : 0;
        if (isHot) { g.globalAlpha = cardIn * k * 0.16 * fade; g.fillStyle = TEAL; g.fillRect(cx + 10, y + 2, cw - 20, L.lh - 4);
          g.globalAlpha = cardIn * k; g.fillRect(cx + 10, y + 4, 4, L.lh - 8); }
        let x = x0, n = 0; const dim = (t > TYPE1 && !isHot && t < DONE + 0.3 ? 0.5 : 1) * fade;
        for (const tok of tokens(line) || []) {
          if (n >= shown) break; const part = tok.slice(0, shown - n); n += tok.length;
          let c = INK, a = 0.92;
          if (/^(ground|face|roof|side|power|tablet|screen|house|sun|light)$/.test(tok)) { c = TEAL; a = 1; }
          else if (/^[A-Z]$/.test(tok)) a = 1; else if (/^\d/.test(tok)) c = AMBER; else if (/^[^\w\s]$/.test(tok)) a = 0.55;
          if (isHot) a = Math.min(1, a + 0.3 * k);
          g.globalAlpha = cardIn * a * dim; g.fillStyle = c; g.fillText(part, x, base); x += g.measureText(part).width;
        }
        if (isHot && !typing) hotEnd = [x + 12, y + L.lh / 2];
        if (shown > 0 && shown < line.length) cursor = [x, y];
      });
      if (cursor && !reduced) { g.globalAlpha = cardIn; g.fillStyle = TEAL; g.fillRect(cursor[0] + 2, cursor[1] + 6, L.code * 0.55, L.lh - 12); }
      g.restore(); g.globalAlpha = 1;
    }

    // ---- the tablet: a generic outline, no brand; it glides to the centre and shrinks once the frame is drawn ----
    g.save(); g.translate(ocx, ocy); g.scale(s, s); g.translate(-tcx, -tcy);
    const tabIn = reduced ? 1 : win(t, 0, 0.25), scrOn = reduced ? 1 : win(t, 0.05, 0.3);
    g.fillStyle = '#0e1c2a'; g.globalAlpha = tabIn; g.beginPath(); g.roundRect(tx, ty, tw, th, 28); g.fill(); g.globalAlpha = 1;
    g.strokeStyle = `rgba(244,241,232,${(0.45 + 0.55 * scrOn).toFixed(3)})`; g.lineWidth = 3;
    if (tabIn < 1) partial(g, rrPts(tx, ty, tw, th, 28), tabIn); else { g.beginPath(); g.roundRect(tx, ty, tw, th, 28); g.stroke(); }
    const sx0 = tx + bz, sy0 = ty + bz, sw = tw - 2 * bz - (P ? 0 : 10), sh = th - 2 * bz - (P ? 10 : 0);
    { const gr = g.createLinearGradient(0, sy0, 0, sy0 + sh); gr.addColorStop(0, '#0a1622'); gr.addColorStop(1, '#0f2031');
      g.globalAlpha = tabIn; g.fillStyle = gr; g.fillRect(sx0, sy0, sw, sh);
      g.globalAlpha = scrOn; const g2 = g.createRadialGradient(sx0 + sw / 2, sy0 + sh * 0.4, 10, sx0 + sw / 2, sy0 + sh * 0.4, sw * 0.6);
      g2.addColorStop(0, 'rgba(95,208,197,0.09)'); g2.addColorStop(1, 'rgba(95,208,197,0)'); g.fillStyle = g2; g.fillRect(sx0, sy0, sw, sh); g.globalAlpha = 1; }
    g.strokeStyle = `rgba(244,241,232,${(0.3 * tabIn).toFixed(3)})`; g.lineWidth = 1.5; g.strokeRect(sx0, sy0, sw, sh);
    const LX = P ? tx + tw / 2 : tx + tw - bz / 2 - 5, LY = P ? ty + th - bz / 2 - 5 : ty + th / 2;
    g.strokeStyle = `rgba(244,241,232,${(0.45 * tabIn).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath(); g.arc(LX, LY, 4.5, 0, Math.PI * 2); g.stroke();

    // ---- the frame being drawn: the block shown on the card ----
    const k = Math.min(sw / PW, sh / PH);
    g.save(); g.beginPath(); g.rect(sx0, sy0, sw, sh); g.clip();
    g.translate(sx0 + (sw - PW * k) / 2, sy0 + (sh - PH * k) / 2); g.scale(k, k);
    ground(g, M, (t - 0.3) / 0.4);
    face(g, M, (t - 0.75) / 0.8);
    roof(g, M, (t - 1.6) / 0.35);
    side(g, M, (t - 2.0) / 0.35);
    power(g, M, (t - 2.4) / 0.5);
    tablet(g, T, (t - 3.6) / 0.45);
    screen(g, T, (t - 4.05) / 0.3);
    house(g, T, (t - 4.4) / 0.4);
    sun(g, T, (t - 4.85) / 0.35);
    light(g, T, (t - 5.25) / 0.3);
    g.restore();
    const done = win(t, DONE, DONE + 0.3), rowWave = Math.exp(-Math.pow((t - WAVE - (ocx / w) * 1.1) / 0.16, 2));
    if (done > 0) { g.fillStyle = TEAL; g.globalAlpha = done; g.beginPath(); g.arc(LX, LY, 4, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
    const ring = (t - DONE) / 0.9;
    if (ring > 0 && ring < 1) { g.strokeStyle = TEAL; g.globalAlpha = 0.8 * (1 - ring); g.lineWidth = 2; g.beginPath(); g.arc(LX, LY, 6 + ring * 50, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    const lightM = g.getTransform().transformPoint(new DOMPoint(LX, LY));
    g.restore();
    if (mini) glowAt(mini[0], mini[1], 26 * s, 0.75 * mini[2] * (1 + 0.6 * rowWave));
    if (pen) glowAt(pen[0], pen[1], 18, 0.9);

    // ---- the thread: from the lit line to the pen, so the line visibly draws the stroke ----
    if (pen && hotEnd && cardIn > 0.5) {
      const [ax, ay] = hotEnd, ex = cx + cw - 4, [px, py] = pen;
      g.save(); g.strokeStyle = TEAL; g.lineWidth = 2; g.globalAlpha = 0.8 * hotK; g.shadowColor = TEAL; g.shadowBlur = 8;
      g.setLineDash([2, 7]); g.lineDashOffset = -t * 60;
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ex, ay);
      if (P) g.bezierCurveTo(ex + 20, ay, ex + 20, ty - 4, lerp(ex, px, 0.6), ty + 10); else g.bezierCurveTo(ex + 40, ay, tx - 30, py, tx + 8, py);
      g.lineTo(px, py); g.stroke(); g.restore();
    }

    // ---- the words: "No model runs ..." with the voice, then the counts and their date ----
    const H = L.head; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const nmA = reduced ? 0 : win(t, 6.0, 6.4) * (1 - win(t, 8.35, 8.65)), clA = reduced ? 1 : win(t, 8.8, 9.2), dtA = reduced ? 1 : win(t, 9.25, 9.6);
    const fitFont = (lines, size, weight, maxW) => { g.font = `${weight} ${size}px ${FONT}`; const m = Math.max(...lines.map((s0) => g.measureText(s0).width));
      if (m > maxW) { size = Math.max(24, Math.floor(size * maxW / m)); g.font = `${weight} ${size}px ${FONT}`; } return size; };
    if (nmA > 0) { const fs = fitFont(H.nm, H.nmSize, 700, w - 48); g.globalAlpha = nmA; g.fillStyle = INK;
      H.nm.forEach((s0, i) => g.fillText(s0, H.cx, H.nmBase + i * fs * 1.15 + (1 - nmA) * 14)); }
    if (clA > 0) { const fs = fitFont(H.cl, H.clSize, 700, w - 48); g.globalAlpha = clA; g.fillStyle = INK;
      H.cl.forEach((s0, i) => g.fillText(s0, H.cx, H.clBase + i * fs * 1.2 + (1 - clA) * 14));
      g.font = `400 ${H.dtSize}px ${FONT}`; g.globalAlpha = dtA; g.fillStyle = 'rgba(244,241,232,0.7)'; g.fillText(COUNTED_LINE, H.cx, H.dt + (1 - dtA) * 8); }
    g.globalAlpha = 1;
    tex.needsUpdate = true;

    // ---- the halos ----
    U.uCard.value.set(cx, cy, cx + cw, cy + ch);
    U.uTab.value.set(ocx - tw / 2 * s, ocy - th / 2 * s, ocx + tw / 2 * s, ocy + th / 2 * s);
    U.uK.value.set(cardIn, chars > 0 && chars < TOTAL ? 1 : 0, scrOn * (0.6 + 0.4 * done), powerK * (1 - 0.5 * mv));
    U.uLight.value.set(lightM.x, lightM.y, 0, done * (1 + 0.7 * rowWave));
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
