// SGit film 1, beat 2, "The promise". Everything that could tell the server something is sealed on your machine before it
// leaves, and the server is left with three facts. Your folder gains a small hidden drawer (the vault); an amber light (your
// side acting) draws a little history of versions, a branch and a merge; then four labelled things come out of the drawer and
// each is pushed through the lock at the edge, turning into a sealed block of static the moment it crosses; on the store side a
// narrow window opens on what the server sees: an id bar, size bars (each block folds into its bar) and ticks of time. Nothing
// else. Your side, meanwhile, comes back whole and readable.
// The whole frame is drawn in pixels to one 2D canvas each frame, shown on a plane over a navy WebGL ground, one layout per
// orientation. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith
// for c.productions-sgit.
export const meta = {
  id: 'sgit-promise',
  title: 'SGit: the promise',
  beat: 'Git verbs on your side; a file, a file name, a commit message and a branch name each lock as they cross the edge; the server sees only an id, sizes and timing.',
  seconds: 18,
  sources: [
    { title: 'S1: sgit-ai on PyPI (0.27.0, Apache-2.0, "git for encrypted vaults")', url: 'https://pypi.org/pypi/sgit-ai/json' },
    { title: 'S2: sgit.ai llms.txt (verbs; what the server sees; beta)', url: 'https://sgit.ai/llms.txt' },
    { title: 'S3: What is SGit (encrypted on your machine)', url: 'https://sgit.ai/docs/what-is-sgit.md' },
  ],
};

const WORDS = {
  small: 'sgit-ai 0.27.0 · beta · Apache-2.0',
  head: 'git for encrypted vaults',
  vault: '.sg_vault',
  verbs: ['save versions', 'branch', 'merge'],
  window: 'what the server sees',
  rows: ['vault id', 'sizes', 'timing'],
};
// the four things that cross; size is the sealed block's side, bar its share of the largest size
const ITEMS = [
  { label: 'a file', size: 64, bar: 1.0 },
  { label: 'a file name', size: 32, bar: 0.2 },
  { label: 'a commit message', size: 46, bar: 0.48 },
  { label: 'a branch name', size: 32, bar: 0.15 },
];
const TIME = { light: 1.0, touch: 1.6, drawer: [1.6, 2.3], compact: [7.8, 8.4], chipsOut: 8.0, cross0: 8.7, crossStep: 1.05, travel: 0.72, morph: 0.42,
  window: 13.0, back: [13.0, 13.8], vault: 13.4, fold0: 13.9, foldStep: 0.28, fold: 0.55, still: 15.6 };

const SANS = '"DejaVu Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', MONO = '"DejaVu Sans Mono", ui-monospace, monospace';
const C = { ink: '#f4f1e8', amber: '#ffc857', teal: '#5fd0c5', block: '#12263a', navy: '#0b1420', paper: '#f4f1e8' };
const ink = (a) => `rgba(244, 241, 232, ${a})`, teal = (a) => `rgba(95, 208, 197, ${a})`, amber = (a) => `rgba(255, 200, 87, ${a})`;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const backOut = (x) => { x = clamp(x); const c = 1.6, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Layouts in pixels. Horizontal: your machine left of x 640, the store right. Vertical: your machine above y 563, the store below.
const LAY = {
  land: { W: 1280, H: 720, dir: 'x', small: [40, 44], head: [640, 104], headPx: 44,
    edge: { at: 640, from: 150, to: 600 }, lock: [640, 372], lockS: 1.2,
    folder: { x: 400, y: 186, w: 180, h: 124 }, compact: { x: 372, y: 166, k: 0.55 },
    gx: 0, // graph shift from the horizontal reference
    chips: { rows: [300, 368, 436, 504], right: 612 },
    land: (i) => [866, [300, 368, 436, 504][i]],
    win: { x: 656, y: 160, w: 292, h: 392, title: [802, 192],
      vault: { label: [690, 238], bar: [690, 256, 120, 16] }, sizes: { label: [690, 306], bar: [690, 326, 18, 12, 224] },
      timing: { label: [690, 420], line: [690, 486, 224] } } },
  port: { W: 720, H: 1280, dir: 'y', small: [32, 44], head: [360, 118], headPx: 44,
    edge: { at: 563, from: 24, to: 696 }, lock: [360, 563], lockS: 1.5,
    folder: { x: 270, y: 190, w: 180, h: 124 }, compact: { x: 311, y: 160, k: 0.55 },
    gx: -130,
    chips: { rows: [500, 440, 380, 320], cx: 360 }, // a file nearest the edge: it goes first
    land: (i) => [[180, 300, 420, 540][i], 612],
    win: { x: 110, y: 680, w: 500, h: 338, title: [360, 714],
      vault: { label: [134, 774], bar: [310, 766, 140, 16] }, sizes: { label: [134, 854], bar: [310, 826, 18, 12, 270] },
      timing: { label: [134, 958], line: [310, 970, 270] } } },
};

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(5122026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -1, 1);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const quad = keep(new THREE.PlaneGeometry(2, 2));

  // the ground: navy, a little warmer on your side and cooler on the store's, a vignette, grain against banding
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uPort: { value: 0 } };
  const bg = new THREE.Mesh(quad, keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uPort;
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), uv = p / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.85 * exp(-pow((uv.y - 0.5) / 0.5, 2.0)));
        float side = uPort > 0.5 ? (0.44 - uv.y) / 0.44 : (0.5 - uv.x) / 0.5; // >0 your machine, <0 the store
        col += vec3(0.05, 0.035, 0.0) * smoothstep(0.0, 1.0, side) * 0.6;
        col += vec3(0.0, 0.03, 0.035) * smoothstep(0.0, 1.0, -side) * 0.6;
        vec2 c = (uv - 0.5) * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.7;
        col *= 1.0 - 0.4 * smoothstep(0.35, 0.95, length(c));
        col += (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  // the picture: one 2D canvas redrawn each frame
  const pic = document.createElement('canvas'); pic.width = 1280; pic.height = 720; const g = pic.getContext('2d');
  const picTex = keep(new THREE.CanvasTexture(pic)); picTex.colorSpace = THREE.SRGBColorSpace; picTex.minFilter = THREE.LinearFilter; picTex.generateMipmaps = false;
  const plane = new THREE.Mesh(quad, keep(new THREE.MeshBasicMaterial({ map: picTex, transparent: true, depthTest: false, depthWrite: false, premultipliedAlpha: false })));
  plane.frustumCulled = false; plane.renderOrder = 1; scene.add(plane);

  // static for each sealed thing: ragged runs of teal at varying strength, scrambled lines, never characters
  const STATIC = ITEMS.map(() => { const rows = []; for (let r = 0; r < 14; r++) { const runs = []; let u = rnd() * 0.06;
    while (u < 0.94) { const len = 0.05 + rnd() * 0.2, a = [0.25, 0.4, 0.6, 0.8, 0.95][Math.floor(rnd() * 5)]; if (u + len > 0.98) break; runs.push([u, u + len, a]); u += len + 0.025 + rnd() * 0.05; }
    rows.push({ runs, end: 0.55 + rnd() * 0.45 }); } return rows; });
  // measure the chips once
  g.font = `600 26px ${SANS}`; const chipW = ITEMS.map((it) => Math.ceil(g.measureText(it.label).width) + 40), CHIP_H = 48;

  // ---- drawing helpers (all in layout pixels) ----
  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
  const text = (s, x, y, px, { weight = 500, col = C.ink, align = 'left', font = SANS, base = 'middle' } = {}) => { g.font = `${weight} ${px}px ${font}`; g.fillStyle = col; g.textAlign = align; g.textBaseline = base; g.fillText(s, x, y); };
  const light = (x, y, a = 1, r = 7) => { if (a <= 0) return; g.save(); g.globalAlpha = a;
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 4.2); gr.addColorStop(0, amber(0.55)); gr.addColorStop(1, amber(0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 4.2, 0, 7); g.fill();
    g.fillStyle = C.amber; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.beginPath(); g.arc(x - r * 0.3, y - r * 0.3, r * 0.35, 0, 7); g.fill(); g.restore(); };
  const sealed = (x, y, w, h, st, { a = 1, sa = 1, seam = true } = {}) => { if (a <= 0) return; g.save(); g.globalAlpha = a;
    rr(x, y, w, h, 6); g.fillStyle = C.block; g.fill(); g.save(); g.clip();
    const pad = Math.max(3, Math.min(8, h * 0.12)), ih = h - pad * 2, n = clamp(Math.floor(ih / 9), 2, 14), rh = ih / n;
    if (sa > 0) for (let r = 0; r < n; r++) { const row = st[r]; for (const [u0, u1, al] of row.runs) { if (u0 > row.end) continue;
      g.fillStyle = teal(al * sa); rr(x + pad + u0 * (w - pad * 2), y + pad + r * rh + rh * 0.18, (Math.min(u1, row.end) - u0) * (w - pad * 2), rh * 0.64, 1.5); g.fill(); } }
    g.restore();
    if (seam) { const sy = y + h / 3; g.strokeStyle = C.block; g.lineWidth = 4; g.beginPath(); g.moveTo(x + 2, sy); g.lineTo(x + w - 2, sy); g.stroke();
      g.strokeStyle = teal(0.85); g.lineWidth = 1.5; g.beginPath(); g.moveTo(x + 2, sy); g.lineTo(x + w - 2, sy); g.stroke(); }
    rr(x, y, w, h, 6); g.strokeStyle = C.teal; g.lineWidth = 2; g.stroke(); g.restore(); };
  const chip = (x, y, w, h, label, a = 1, glow = 0.35) => { if (a <= 0) return; g.save(); g.globalAlpha = a;
    g.shadowColor = amber(glow); g.shadowBlur = 18; rr(x, y, w, h, 10); g.fillStyle = C.paper; g.fill(); g.shadowBlur = 0;
    if (w > 40) { g.save(); rr(x, y, w, h, 10); g.clip(); text(label, x + w / 2, y + h / 2 + 1, 26, { weight: 600, col: '#1b2533', align: 'center' }); g.restore(); }
    g.restore(); };
  const lock = (x, y, s, flash) => { g.save(); g.translate(x, y); g.scale(s, s);
    const col = flash > 0 ? C.amber : C.ink;
    if (flash > 0) { const gr = g.createRadialGradient(0, 4, 0, 0, 4, 46); gr.addColorStop(0, amber(0.45 * flash)); gr.addColorStop(1, amber(0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 4, 46, 0, 7); g.fill(); }
    g.lineWidth = 3 / s * 1.0 + 0.5; g.strokeStyle = col; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-10, -4); g.lineTo(-10, -12); g.arc(0, -12, 10, Math.PI, 0); g.lineTo(10, -4); g.stroke();
    rr(-20, -4, 40, 32, 4); g.fillStyle = '#0d1a2a'; g.fill(); g.strokeStyle = col; g.stroke();
    g.fillStyle = col; g.beginPath(); g.arc(0, 9, 3, 0, 7); g.fill(); g.restore(); };
  // a polyline drawn up to a fraction of its length
  const polyLen = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
  const polyAt = (pts, f) => { const L = polyLen(pts) * clamp(f); let acc = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    if (acc + d >= L) { const k = d ? (L - acc) / d : 0; return [lerp(pts[i - 1][0], pts[i][0], k), lerp(pts[i - 1][1], pts[i][1], k), i]; } acc += d; } const e = pts[pts.length - 1]; return [e[0], e[1], pts.length]; };
  const drawPoly = (pts, f, col, w) => { if (f <= 0) return; const [ex, ey, n] = polyAt(pts, f); g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]); g.lineTo(ex, ey); g.stroke(); };
  const curve = (a, b, n = 14) => { const out = []; for (let i = 0; i <= n; i++) { const k = i / n, e = k * k * (3 - 2 * k); out.push([lerp(a[0], b[0], k), lerp(a[1], b[1], e)]); } return out; };

  // the little history, in horizontal reference coordinates (shifted by L.gx)
  const G = { y: 470, by: 426, x0: 360, dots: [380, 420, 460], b: [505, 545], m: 584 };
  const mainA = [[G.x0, G.y], [G.dots[2], G.y]], mainB = [[G.dots[2], G.y], [G.m, G.y]];
  const branchUp = [...curve([G.dots[2], G.y], [G.b[0] - 4, G.by]), [G.b[1], G.by]], branchDown = curve([G.b[1], G.by], [G.m, G.y]);
  const GT = { a: [4.1, 5.2], dots: [4.35, 4.75, 5.15], up: [5.55, 6.3], bdots: [5.95, 6.28], down: [6.6, 7.15], merge: 7.15 };

  // the crossings: when each thing starts, touches the edge (lock flash) and is fully across
  const geo = (L, i) => { // start rect, travel vector, landing
    const w = chipW[i], h = CHIP_H;
    if (L.dir === 'x') { const y = L.chips.rows[i] - h / 2, x0 = L.chips.right - w, x1 = L.edge.at + 10; return { w, h, x0, y0: y, x1, y1: y }; }
    const x = L.chips.cx - w / 2, y0 = L.chips.rows[i] - h / 2, y1 = L.edge.at + 10; return { w, h, x0: x, y0, x1: x, y1 };
  };
  const crossT = (i) => TIME.cross0 + TIME.crossStep * i;
  const travelE = (p) => sstep(p) * 0.35 + p * 0.65;
  const touchT = (L, i) => { const q = geo(L, i), T = crossT(i); for (let k = 0; k <= 200; k++) { const p = k / 200, e = travelE(p);
    const lead = L.dir === 'x' ? lerp(q.x0, q.x1, e) + q.w : lerp(q.y0, q.y1, e) + q.h; if (lead >= L.edge.at) return T + p * TIME.travel; } return T + TIME.travel; };
  const TOUCH = { land: ITEMS.map((_, i) => touchT(LAY.land, i)), port: ITEMS.map((_, i) => touchT(LAY.port, i)) };

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const port = h > w, L = port ? LAY.port : LAY.land, key = port ? 'port' : 'land';
    const t = reduced ? 17.5 : clamp(time, 0, meta.seconds);
    if (pic.width !== w || pic.height !== h) { pic.width = w; pic.height = h; }
    bgU.uRes.value.set(w, h); bgU.uPort.value = port ? 1 : 0;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(w / L.W, 0, 0, h / L.H, 0, 0);
    const gx = L.gx, P = (p) => [p[0] + gx, p[1]], Ps = (pts) => pts.map(P);

    // small print and the line
    text(WORDS.small, L.small[0], L.small[1], 24, { col: ink(0.55), weight: 400 });
    const hk = 1; // the promise is on screen from the first frame
    g.save(); g.globalAlpha = hk; text(WORDS.head, L.head[0], L.head[1] + (1 - hk) * 10, L.headPx, { weight: 700, align: 'center' }); g.restore();

    // the edge
    g.save(); g.setLineDash([8, 8]); g.strokeStyle = ink(0.7); g.lineWidth = 2; g.beginPath();
    if (L.dir === 'x') { g.moveTo(L.edge.at, L.edge.from); g.lineTo(L.edge.at, L.edge.to); } else { g.moveTo(L.edge.from, L.edge.at); g.lineTo(L.edge.to, L.edge.at); }
    g.stroke(); g.restore();

    // compaction of your folder while the four things leave, and its return for the payoff
    const kc = s5(seg(t, ...TIME.compact)) * (1 - s5(seg(t, ...TIME.back))), F = L.folder;
    const gk = lerp(1, L.compact.k, kc), gox = lerp(F.x, L.compact.x, kc), goy = lerp(F.y, L.compact.y, kc);
    const toG = (x, y) => [gox + (x - F.x) * gk, goy + (y - F.y) * gk]; // folder-local to screen
    const graphA = 1 - sstep(kc * 1.6);

    // the folder: versions peek behind it as they are saved
    const drawerOut = s5(seg(t, ...TIME.drawer)), versions = GT.dots.map((d) => s5(seg(t, d, d + 0.35)));
    g.save(); g.translate(gox, goy); g.scale(gk, gk); g.translate(-F.x, -F.y);
    for (let v = 2; v >= 0; v--) { if (versions[v] <= 0) continue; const o = 9 * (v + 1) * versions[v];
      g.globalAlpha = 0.5 * versions[v] + 0.1; rr(F.x + o, F.y - o, F.w, F.h, 8); g.fillStyle = '#132538'; g.fill(); g.strokeStyle = ink(0.55); g.lineWidth = 2; g.stroke(); }
    g.globalAlpha = 1;
    // the drawer, behind the folder's front, slides down out of it
    const dw = 164, dh = 44, dx = F.x + (F.w - dw) / 2, dy = F.y + F.h - dh + drawerOut * (dh + 4);
    if (drawerOut > 0) { const flash = Math.exp(-Math.pow((t - TIME.drawer[1]) / 0.35, 2));
      g.save(); g.shadowColor = amber(0.7 * flash); g.shadowBlur = 24 * flash; rr(dx, dy, dw, dh, 6); g.fillStyle = C.block; g.fill(); g.restore();
      rr(dx, dy, dw, dh, 6); g.strokeStyle = flash > 0.05 ? `rgba(${Math.round(lerp(244, 255, flash))}, ${Math.round(lerp(241, 200, flash))}, ${Math.round(lerp(232, 87, flash))}, 0.9)` : ink(0.85); g.lineWidth = 2.5; g.stroke();
      g.save(); rr(dx, dy, dw, dh, 6); g.clip(); text(WORDS.vault, dx + dw / 2, dy + dh / 2 + 1, 24, { font: MONO, col: ink(0.8 * drawerOut), align: 'center', weight: 400 }); g.restore(); }
    // folder front
    g.beginPath(); g.moveTo(F.x, F.y + 8); g.lineTo(F.x, F.y + F.h - 8); g.quadraticCurveTo(F.x, F.y + F.h, F.x + 8, F.y + F.h); g.lineTo(F.x + F.w - 8, F.y + F.h);
    g.quadraticCurveTo(F.x + F.w, F.y + F.h, F.x + F.w, F.y + F.h - 8); g.lineTo(F.x + F.w, F.y + 22); g.quadraticCurveTo(F.x + F.w, F.y + 14, F.x + F.w - 8, F.y + 14);
    g.lineTo(F.x + 78, F.y + 14); g.lineTo(F.x + 66, F.y); g.lineTo(F.x + 8, F.y); g.quadraticCurveTo(F.x, F.y, F.x, F.y + 8); g.closePath();
    g.fillStyle = '#1a2d42'; g.fill(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke();
    // a few readable lines on the folder: your side reads
    g.strokeStyle = ink(0.35); g.lineWidth = 6; g.lineCap = 'round'; [[0.62], [0.45], [0.54]].forEach(([f], r) => { g.beginPath(); g.moveTo(F.x + 22, F.y + 44 + r * 22); g.lineTo(F.x + 22 + (F.w - 44) * f, F.y + 44 + r * 22); g.stroke(); });
    g.restore();

    // the little history: versions, a branch, a merge
    if (graphA > 0) { g.save(); g.globalAlpha = graphA; const lc = ink(0.75);
      drawPoly(Ps(mainA), seg(t, ...GT.a), lc, 3); drawPoly(Ps(branchUp), seg(t, ...GT.up), lc, 3); drawPoly(Ps(mainB), seg(t, ...GT.down), lc, 3); drawPoly(Ps(branchDown), seg(t, ...GT.down), lc, 3);
      const dot = (x, y, tp, r = 7) => { const k = backOut(seg(t, tp, tp + 0.3)); if (k <= 0) return; const fl = Math.exp(-Math.pow((t - tp - 0.1) / 0.3, 2));
        g.fillStyle = fl > 0.02 ? amber(1) : C.ink; g.beginPath(); g.arc(x + gx, y, r * k, 0, 7); g.fill(); if (fl > 0.02) { g.fillStyle = ink(1 - fl); g.beginPath(); g.arc(x + gx, y, r * k, 0, 7); g.fill(); } };
      GT.dots.forEach((x, i) => dot(x, G.y, GT.dots[i])); G.b.forEach((x, i) => dot(x, G.by, GT.bdots[i]));
      const mk = backOut(seg(t, GT.merge, GT.merge + 0.35)); if (mk > 0) { g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(G.m + gx, G.y, 10 * mk, 0, 7); g.stroke(); g.fillStyle = C.ink; g.beginPath(); g.arc(G.m + gx, G.y, 4.5 * mk, 0, 7); g.fill(); }
      const lab = (s, x, y, tp, align) => { const k = sstep(seg(t, tp, tp + 0.4)); if (k <= 0) return; g.save(); g.globalAlpha *= k; text(s, x + gx, y + (1 - k) * 6, 24, { weight: 600, align, col: ink(0.92) }); g.restore(); };
      lab(WORDS.verbs[0], 420, 516, 4.25, 'center'); lab(WORDS.verbs[1], 525, 398, 5.6, 'center'); lab(WORDS.verbs[2], 588, 516, 6.75, 'center');
      g.restore(); }

    // the four things: out of the drawer, then each pushed across the edge, sealed as it crosses
    const touch = TOUCH[key], horiz = L.dir === 'x', E = L.edge.at;
    const drawerScreen = toG(F.x + F.w / 2, F.y + F.h + 24);
    const lockAt = [...L.lock]; let lockFlash = 0;
    ITEMS.forEach((it, i) => {
      const q = geo(L, i), tOut = TIME.chipsOut + 0.13 * i, T = crossT(i), Tend = T + TIME.travel, ko = s5(seg(t, tOut, tOut + 0.45));
      if (t < tOut) return;
      const fold = seg(t, TIME.fold0 + TIME.foldStep * i, TIME.fold0 + TIME.foldStep * i + TIME.fold);
      if (fold >= 1) return; // folded into its size bar (drawn with the window)
      const fl = t - touch[i]; if (fl >= 0 && fl < 0.3) lockFlash = Math.max(lockFlash, Math.sin(Math.PI * fl / 0.3) * 0.6 + 0.4);
      if (t < T) { // coming out of the drawer to its place
        const cx = lerp(drawerScreen[0], q.x0 + q.w / 2, ko), cy = lerp(drawerScreen[1], q.y0 + q.h / 2, ko), s = lerp(0.3, 1, ko);
        chip(cx - q.w * s / 2, cy - q.h * s / 2, q.w * s, q.h * s, it.label, sstep(ko * 2), 0.3); return; }
      const p = seg(t, T, Tend), e = travelE(p), x = lerp(q.x0, q.x1, e), y = lerp(q.y0, q.y1, e);
      if (t < Tend) { // crossing: what is past the edge is already sealed
        g.save(); g.beginPath(); if (horiz) g.rect(0, 0, E, L.H); else g.rect(0, 0, L.W, E); g.clip(); chip(x, y, q.w, q.h, it.label, 1, 0.45); g.restore();
        g.save(); g.beginPath(); if (horiz) g.rect(E, 0, L.W - E, L.H); else g.rect(0, E, L.W, L.H - E); g.clip(); sealed(x, y, q.w, q.h, STATIC[i], { seam: false }); g.restore();
        // your light pushes from behind and stops at the edge
        const lx = horiz ? Math.min(x - 12, E - 14) : x + q.w / 2, ly = horiz ? y + q.h / 2 : Math.min(y - 12, E - 14);
        light(lx, ly, 1 - sstep(seg(t, Tend - 0.15, Tend + 0.1)));
        return; }
      // landed in the store as a block of its own size; later it folds into its bar in the window
      const m = s5(seg(t, Tend, Tend + TIME.morph)), [lx, ly] = L.land(i), s = it.size;
      let bx = lerp(q.x1, lx - s / 2, m), by = lerp(q.y1, ly - s / 2, m), bw = lerp(q.w, s, m), bh = lerp(q.h, s, m), sa = 1;
      if (fold > 0) { const W = L.win.sizes.bar, f = s5(fold), tx = W[0], ty = W[1] + W[2] * i, tw = W[4] * it.bar, th = W[3];
        bx = lerp(bx, tx, f); by = lerp(by, ty, f); bw = lerp(bw, tw, f); bh = lerp(bh, th, f); sa = 1 - f; }
      sealed(bx, by, bw, bh, STATIC[i], { seam: m > 0.6 && fold < 0.3, sa });
    });
    // the lock: glides along the edge to meet each thing in the horizontal; one place in the vertical
    if (horiz) { let ly = L.lock[1]; ITEMS.forEach((_, i) => { const row = L.chips.rows[i], T = crossT(i); ly = lerp(ly, row, s5(seg(t, T - 0.45, T - 0.05))); });
      ly = lerp(ly, L.lock[1], s5(seg(t, TIME.window, TIME.window + 0.6))); lockAt[1] = ly; }
    lock(lockAt[0], lockAt[1], L.lockS, lockFlash);

    // the server's window: three facts, nothing else
    const Wn = L.win, wk = s5(seg(t, TIME.window, TIME.window + 0.6));
    if (wk > 0) { g.save();
      const per = 2 * (Wn.w + Wn.h); rr(Wn.x, Wn.y, Wn.w, Wn.h, 10); g.fillStyle = `rgba(9, 18, 30, ${0.55 * wk})`; g.fill();
      g.setLineDash([per * wk, per]); rr(Wn.x, Wn.y, Wn.w, Wn.h, 10); g.strokeStyle = teal(0.8); g.lineWidth = 2; g.stroke(); g.setLineDash([]);
      const fade = (tp) => sstep(seg(t, tp, tp + 0.4));
      g.globalAlpha = fade(TIME.window + 0.25); text(WORDS.window, Wn.title[0], Wn.title[1], 24, { weight: 600, col: C.teal, align: 'center' });
      g.globalAlpha = fade(TIME.vault); text(WORDS.rows[0], Wn.vault.label[0], Wn.vault.label[1], 24, { col: ink(0.7) });
      g.globalAlpha = 1; const vb = Wn.vault.bar, vk = s5(seg(t, TIME.vault + 0.15, TIME.vault + 0.6)); if (vk > 0) { rr(vb[0], vb[1], vb[2] * vk, vb[3], 3); g.fillStyle = C.teal; g.fill(); }
      g.globalAlpha = fade(TIME.fold0 - 0.2); text(WORDS.rows[1], Wn.sizes.label[0], Wn.sizes.label[1], 24, { col: ink(0.7) });
      g.globalAlpha = fade(TIME.fold0); text(WORDS.rows[2], Wn.timing.label[0], Wn.timing.label[1], 24, { col: ink(0.7) });
      const tl = Wn.timing.line; g.globalAlpha = fade(TIME.fold0); g.strokeStyle = ink(0.35); g.lineWidth = 2; g.beginPath(); g.moveTo(tl[0], tl[1]); g.lineTo(tl[0] + tl[2], tl[1]); g.stroke();
      g.globalAlpha = 1;
      ITEMS.forEach((it, i) => { const t0 = TIME.fold0 + TIME.foldStep * i, done = seg(t, t0 + TIME.fold - 0.05, t0 + TIME.fold);
        if (done > 0) { const b = Wn.sizes.bar; rr(b[0], b[1] + b[2] * i, b[4] * it.bar, b[3], 3); g.fillStyle = teal(0.9); g.fill(); }
        // the tick for when it was sent, dropped as its bar lands
        const tk = backOut(seg(t, t0 + TIME.fold - 0.1, t0 + TIME.fold + 0.25)); if (tk > 0) { const sent = crossT(i) + TIME.travel, fx = (sent - 8.6) / (13.0 - 8.6);
          const x = tl[0] + 12 + fx * (tl[2] - 24); g.strokeStyle = C.teal; g.lineWidth = 3; g.beginPath(); g.moveTo(x, tl[1] - 22 * tk); g.lineTo(x, tl[1]); g.stroke(); } });
      g.restore(); }

    // your light: arrives, opens the drawer, draws the history, sends things out, then rests by your folder
    const lp = lightAt(t, L, gx, toG);
    if (lp) light(lp[0], lp[1], lp[2]);

    picTex.needsUpdate = true; renderer.render(scene, camera);
  }

  // where the amber light is (null while it is pushing a crossing thing, which draws its own)
  function lightAt(t, L, gx, toG) {
    const F = L.folder, drawer = [F.x + F.w / 2, F.y + F.h + 26], start = [F.x - 40, F.y + F.h + 40];
    if (t < TIME.light) return null;
    const a = sstep(seg(t, TIME.light, TIME.light + 0.3));
    if (t < TIME.touch) { const k = s5(seg(t, TIME.light, TIME.touch)); return [lerp(start[0], drawer[0] - 92, k), lerp(start[1], drawer[1], k), a]; }
    const rest = [drawer[0] - 96, drawer[1]];
    if (t < 3.7) return [rest[0], rest[1] + Math.sin((t - TIME.touch) * 2.2) * 1.5, 1];
    const gp = (pts, f) => { const [x, y] = polyAt(pts.map((p) => [p[0] + gx, p[1]]), f); return [x, y, 1]; };
    if (t < GT.a[0]) { const k = s5(seg(t, 3.7, GT.a[0])); return [lerp(rest[0], G.x0 + gx, k), lerp(rest[1], G.y, k), 1]; }
    if (t < GT.a[1]) return gp(mainA, seg(t, ...GT.a));
    if (t < GT.up[0]) return [G.dots[2] + gx, G.y, 1];
    if (t < GT.up[1]) return gp(branchUp, seg(t, ...GT.up));
    if (t < GT.down[0]) return [G.b[1] + gx, G.by, 1];
    if (t < GT.down[1]) return gp(branchDown, seg(t, ...GT.down));
    const dScr = toG(F.x + F.w / 2, F.y + F.h + 26), side = [dScr[0] - 70, dScr[1]];
    if (t < TIME.chipsOut) { const k = s5(seg(t, GT.down[1] + 0.2, TIME.chipsOut)); return [lerp(G.m + gx, side[0], k), lerp(G.y, side[1], k), 1]; }
    // between crossings it waits behind the next thing; during a crossing the crossing draws it
    for (let i = 0; i < ITEMS.length; i++) { const T = crossT(i), q = geo(L, i), behind = L.dir === 'x' ? [q.x0 - 12, q.y0 + q.h / 2] : [q.x0 + q.w / 2, q.y0 - 12];
      if (t < T) { const from = i === 0 ? side : (L.dir === 'x' ? [L.edge.at - 14, geo(L, i - 1).y0 + q.h / 2] : [geo(L, i - 1).x0 + geo(L, i - 1).w / 2, L.edge.at - 14]);
        const k = s5(seg(t, i === 0 ? T - 0.5 : crossT(i - 1) + TIME.travel + 0.05, T)), fa = i === 0 ? 1 : sstep(seg(t, crossT(i - 1) + TIME.travel, crossT(i - 1) + TIME.travel + 0.25));
        return [lerp(from[0], behind[0], k), lerp(from[1], behind[1], k), fa]; }
      if (t < T + TIME.travel) return null; }
    // back to your folder for the payoff
    const last = geo(L, ITEMS.length - 1), from = L.dir === 'x' ? [L.edge.at - 14, last.y0 + last.h / 2] : [last.x0 + last.w / 2, L.edge.at - 14];
    const home = [drawer[0] - 96, drawer[1]], k = s5(seg(t, 12.7, 13.6)), fa = sstep(seg(t, crossT(3) + TIME.travel, crossT(3) + TIME.travel + 0.3));
    return [lerp(from[0], home[0], k), lerp(from[1], home[1], k) + (t > 13.6 ? Math.sin((t - 13.6) * 2.0) * 1.5 : 0), fa];
  }

  if (reduced) render(17.5, canvas.width, canvas.height);
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
