// SGit film 1, beats 3 and 4: the keys. 0 to 19 s, "one string, three jobs": the vault key lifts, three faint copies
// fan out and each does its job (address points to a slot in the store, credential opens a gate, encryption root turns
// the lock on the edge), then their labels fold back into one line; a "reset password" button is pressed, greys out and
// fades; "No reset. No recovery." 19 to 39 s, "two keys": the camera pushes into your machine; a one-way arrow (a small
// barrier where an arrow back would be) makes the teal read key; the read key opens sealed files and a stack of past
// versions; a pen is refused with a soft stop; then the three labelled key bars, prefix then a solid bar, and a counter
// that fills to 54 vaults.
// Background in a WebGL shader; the shapes and words drawn to a canvas texture each frame, in pixels, one layout per
// orientation. A lab scene component (see ../harness.js). render(t) is a pure function of t. Apache-2.0. By a scene-smith of c.productions-sgit.
export const meta = {
  id: 'sgit-keys',
  title: 'SGit: one string, two keys',
  beat: 'Beats 3 and 4: the vault key is address, credential and encryption root at once, with no reset; a one-way step makes a read key that reads everything and writes nothing; three labelled keys.',
  seconds: 39,
  sources: [
    { title: 'S3 What is SGit (sgit.ai)', url: 'https://sgit.ai/docs/what-is-sgit.md' },
    { title: 'S4 SGit for Git users (sgit.ai)', url: 'https://sgit.ai/docs/sgit-for-git-users.md' },
    { title: 'S6 Credentials (sgit.ai)', url: 'https://sgit.ai/docs/credentials.md' },
    { title: 'S10 Why SGit (sgit.ai)', url: 'https://sgit.ai/why/index.md' },
  ],
};

// Every word on screen, in one place.
const WORDS = {
  vault: 'vault key', roles: ['address', 'credential', 'encryption root'], reset: 'reset password', noReset: 'No reset. No recovery.',
  read: 'read key', oneWay: 'one way', reads: 'reads everything · writes nothing',
  rows: [['sgit_private_vault_', 'never publish'], ['sgit_private_read_', 'read only, kept secret'], ['sgit_public_read_', 'read only, published on purpose']],
  count: 54, vaults: 'vaults', credit: 'sgit.ai, read 29 Nov 2026',
};

const SANS = '"DejaVu Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const MONO = '"DejaVu Sans Mono", ui-monospace, Menlo, Consolas, monospace';
const C = { ink: '244, 241, 232', amber: '255, 200, 87', teal: '95, 208, 197', navy: '11, 20, 32', block: '#12263a', dark: '44, 52, 64' };
const rgba = (c, a) => `rgba(${c}, ${a})`;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (x) => { x = clamp(x); const c = 1.7, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
const fade = (t, a, b) => sstep((t - a) / (b - a));
const win = (t, a, b, c, d) => fade(t, a, b) * (1 - fade(t, c, d));
const bump = (t, at, w) => Math.exp(-Math.pow((t - at) / w, 2));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The clock of the scene (seconds).
const T = {
  lift: [0.6, 1.4], fan: [2.0, 3.4],
  addr: [4.4, 5.9], cred: [6.8, 8.0], gateUp: [8.0, 8.6], cred2: [8.6, 9.2], root: [9.8, 10.8], lockAt: 10.8,
  fold: [12.0, 13.2], eqIn: [12.9, 13.5], server: [13.4, 14.8],
  btnIn: [14.4, 14.8], press: 15.3, grey: [15.5, 16.1], btnOut: [16.5, 17.3], noIn: [16.9, 17.5], b3out: [18.5, 19.1],
  pan: [19.2, 20.6], arrow: [20.8, 21.8], readKey: [21.5, 22.3], back: [21.9, 22.4],
  blocksIn: [22.8, 23.6], opens: [24.4, 25.0, 26.4], stack: [25.2, 25.5, 25.8], readsIn: [26.8, 27.4],
  penIn: [27.6, 28.2], penDown: [28.2, 28.7], refuse: 28.7, penOut: [29.5, 30.1],
  b4bOut: [30.2, 30.9], toRow: [[30.5, 31.5], [30.9, 31.9], [31.3, 32.3]], count: [32.6, 35.0], credit: [34.6, 35.2], pulses: [35.6, 36.3, 37.0],
};

const BAR_W = 200, BAR_H = 28;
const LAY = {
  land: { W: 1280, H: 720, edge: { x: 640 }, panBy: [720, 0],
    hero: [380, 175], copies: [[380, 275], [380, 365], [380, 455]],
    slots: { y: 275, xs: [700, 752, 804, 856], s: 40, target: 2 }, gate: { posts: [690, 780], y: 365, h: 64 }, vblock: [810, 320, 90],
    lock: [640, 455], lockS: 1.25, server: [[1010, 290], [905, 350]],
    addrPath: [[582, 275], [716, 170], [824, 252]], credPath: [[582, 365], [735, 352]], credPath2: [[735, 352], [808, 362]], rootPath: [[582, 455], [612, 455]],
    eq: { lines: [[0, 6]], y: [106], cx: 640, px: 30 }, btn: [480, 375, 230, 56], btnFrom: [300, 470], noReset: [640, 540],
    v4: [360, 175], arrow: [[578, 175], [702, 175]], oneWay: [640, 148], back: [[700, 199], [668, 199]], r4: [720, 175],
    blocks: { xs: [460, 620, 780], y: 335, s: 110, stack: 1 }, readsLine: [640, 462], pen: 2,
    rows: { x: 250, ys: [190, 310, 430] }, grid: [820, 356], countAt: [820, 486], creditAt: [820, 522] },
  port: { W: 720, H: 1280, edge: { y: 563 }, panBy: [0, 820],
    hero: [260, 205], copies: [[60, 305], [60, 385], [60, 465]],
    slots: { y: 740, xs: [380, 432, 484, 536], s: 40, target: 1 }, gate: { posts: [300, 380], y: 860, h: 64 }, vblock: [410, 815, 90],
    lock: [560, 563], lockS: 1.4, server: [[690, 960], [502, 870]],
    addrPath: [[262, 305], [560, 400], [452, 718]], credPath: [[262, 385], [340, 846]], credPath2: [[340, 846], [408, 858]], rootPath: [[262, 465], [532, 560]],
    eq: { lines: [[0, 1], [2, 6]], y: [322, 364], cx: 360, px: 28 }, btn: [360, 445, 230, 56], btnFrom: [130, 520], noReset: [360, 650],
    v4: [260, 200], arrow: [[360, 232], [360, 332]], oneWay: [384, 288], back: [[330, 334], [330, 302]], r4: [260, 392],
    blocks: { xs: [150, 360, 570], y: 530, s: 110, stack: 1 }, readsLine: [360, 662], pen: 2,
    rows: { x: 86, ys: [250, 390, 530] }, grid: [86, 600], countAt: [252, 640], creditAt: [252, 684] },
};

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(5122026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };

  // backdrop: navy ground, warm on your side and cool on the store's, grain against banding, a soft vignette
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uEdge: { value: new THREE.Vector3(640, 0, 1) } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform vec3 uEdge;
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), uv = p / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.75 * exp(-pow((uv.y - 0.45) / 0.5, 2.0)));
        float s = uEdge.z > 0.5 ? (p.x - uEdge.x) : (p.y - uEdge.y);
        float mine = smoothstep(40.0, -260.0, s), store = smoothstep(-40.0, 260.0, s);
        col += vec3(0.07, 0.045, 0.0) * mine * 0.55 + vec3(0.0, 0.05, 0.05) * store * 0.6;
        vec2 c = (uv - 0.5) * 1.5; col *= 1.0 - 0.35 * smoothstep(0.35, 1.0, length(c));
        col += (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; scene.add(bg);

  // the drawing layer: one canvas, redrawn each frame from t
  const fg = document.createElement('canvas'); fg.width = 1280; fg.height = 720; const g = fg.getContext('2d');
  const fgTex = keep(new THREE.CanvasTexture(fg)); fgTex.colorSpace = THREE.SRGBColorSpace; fgTex.minFilter = THREE.LinearFilter; fgTex.generateMipmaps = false;
  const fgMesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.MeshBasicMaterial({ map: fgTex, transparent: true, depthTest: false, depthWrite: false })));
  fgMesh.frustumCulled = false; fgMesh.renderOrder = 2; scene.add(fgMesh);

  // static for sealed blocks: ragged runs of teal at varying strength, seeded once (never characters)
  const makeStatic = (rows) => Array.from({ length: rows }, () => { const runs = []; let x = rnd() * 0.04; while (x < 0.96) { const w = 0.04 + rnd() * 0.17; if (x + w > 1) break; runs.push([x, w, [0.22, 0.38, 0.6, 0.8, 0.95][Math.floor(rnd() * 5)]]); x += w + 0.02 + rnd() * 0.05; } return runs; });
  const STATIC = Array.from({ length: 12 }, () => makeStatic(7)), SMALL = Array.from({ length: 4 }, () => makeStatic(3));
  // readable lines for opened files: even dark lines, ragged right like text
  const LINES = Array.from({ length: 12 }, () => Array.from({ length: 5 }, (_, i) => (i === 0 ? 0.45 + rnd() * 0.2 : 0.62 + rnd() * 0.33)));

  const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const text = (s, x, y, px, { weight = 600, font = SANS, color = rgba(C.ink, 1), align = 'left', base = 'middle' } = {}) => {
    g.font = `${weight} ${px}px ${font}`; g.textAlign = align; g.textBaseline = base; g.fillStyle = color; g.fillText(s, x, y); };
  const tw = (s, px, weight = 600, font = SANS) => { g.font = `${weight} ${px}px ${font}`; return g.measureText(s).width; };
  const light = (x, y, r, c, a = 1) => { if (a <= 0.003) return; g.save(); g.globalCompositeOperation = 'lighter';
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 4); gr.addColorStop(0, rgba(c, 0.55 * a)); gr.addColorStop(0.25, rgba(c, 0.18 * a)); gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 4, 0, Math.PI * 2); g.fill();
    g.fillStyle = rgba('255, 252, 240', 0.95 * a); g.beginPath(); g.arc(x, y, r * 0.55, 0, Math.PI * 2); g.fill();
    g.fillStyle = rgba(c, 0.9 * a); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.restore(); };

  // a key bar: small muted label above, optional prefix in ink mono, then the solid bar of fixed width; returns the bar's end
  const keyBar = (x, y, { label, label2, mix = 0, prefix, prefixA = 0, col = C.amber, fill = 1, alpha = 1, glow = 0, cap, outline = false, labelA = 0.75, w = BAR_W }) => {
    if (alpha <= 0.003) return x; g.save(); g.globalAlpha = alpha;
    if (label && mix < 1) text(label, x, y - 34, 24, { weight: 500, color: rgba(C.ink, labelA * (1 - mix)) });
    if (label2 && mix > 0) text(label2, x, y - 34, 24, { weight: 500, color: rgba(C.ink, labelA * mix) });
    let bx = x; if (prefix && prefixA > 0) { const pw = tw(prefix, 26, 500, MONO); bx = x + (pw + 12) * prefixA; g.save(); g.beginPath(); g.rect(x - 2, y - 24, bx - x - 8, 48); g.clip(); text(prefix, x, y + 1, 26, { weight: 500, font: MONO, color: rgba(C.ink, 0.95 * prefixA) }); g.restore(); }
    if (glow > 0) { g.shadowColor = col.startsWith('rgb') ? col : rgba(col, 0.8 * glow); g.shadowBlur = 26 * glow; }
    rr(bx, y - BAR_H / 2, w * fill, BAR_H, 4); g.fillStyle = col.startsWith('rgb') ? col : rgba(col, outline ? 0.38 : 1); g.fill(); g.shadowBlur = 0;
    if (outline) { g.lineWidth = 1.5; g.strokeStyle = rgba(col, 0.85); g.stroke(); }
    if (cap) { rr(bx, y - BAR_H / 2, 7, BAR_H, [4, 0, 0, 4]); g.fillStyle = rgba(cap, 1); g.fill(); }
    g.restore(); return bx + w * fill; };
  // the sealed block: 6 px radius, block fill, 2 px teal outline, a seam across the top third, static inside
  const sealed = (x, y, s, { st = STATIC[0], a = 1, hot = 0, small = false } = {}) => { if (a <= 0.003) return; g.save(); g.globalAlpha = a;
    rr(x, y, s, s, 6); g.fillStyle = C.block; g.fill(); if (hot > 0) { g.shadowColor = rgba(C.teal, 0.9); g.shadowBlur = 22 * hot; }
    g.lineWidth = 2; g.strokeStyle = rgba(C.teal, 0.85 + 0.15 * hot); g.stroke(); g.shadowBlur = 0;
    g.beginPath(); g.moveTo(x + 4, y + s / 3); g.lineTo(x + s - 4, y + s / 3); g.strokeStyle = rgba(C.teal, 0.55); g.lineWidth = 1.5; g.stroke();
    const pad = small ? 7 : s * 0.11, top = y + s / 3 + (small ? 4 : 7), rows = st.length, rh = (y + s - pad - top) / rows;
    st.forEach((runs, i) => runs.forEach(([rx, rw, ra]) => { rr(x + pad + rx * (s - 2 * pad), top + i * rh + rh * 0.18, rw * (s - 2 * pad), rh * 0.64, 2); g.fillStyle = rgba(C.teal, ra); g.fill(); }));
    g.restore(); };
  // an opened file: a light card with even dark lines (readable), never letters
  const card = (x, y, s, { lines = LINES[0], a = 1 } = {}) => { if (a <= 0.003) return; g.save(); g.globalAlpha = a;
    g.shadowColor = rgba(C.amber, 0.25); g.shadowBlur = 16; rr(x, y, s, s, 8); g.fillStyle = '#f4f1e8'; g.fill(); g.shadowBlur = 0;
    const pad = s * 0.14, lh = (s - 2 * pad) / lines.length;
    lines.forEach((k, i) => { rr(x + pad, y + pad + i * lh + lh * 0.3, (s - 2 * pad) * k, Math.max(4, lh * 0.36), 2); g.fillStyle = rgba(C.dark, i === 0 ? 0.85 : 0.6); g.fill(); });
    g.restore(); };
  // the lock: a simple padlock, 3 px outline, body 40x32 (scaled), shackle closed; amber only while locking
  const lock = (cx, cy, s, amber, rot = 0, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate(rot); g.scale(s, s);
    const col = amber > 0 ? `rgb(${Math.round(lerp(244, 255, amber))}, ${Math.round(lerp(241, 200, amber))}, ${Math.round(lerp(232, 87, amber))})` : rgba(C.ink, 1);
    if (amber > 0) { g.shadowColor = rgba(C.amber, 0.9 * amber); g.shadowBlur = 24 * amber; }
    g.lineWidth = 3 / s; g.strokeStyle = col;
    g.beginPath(); g.moveTo(-11, -16); g.lineTo(-11, -24); g.arc(0, -24, 11, Math.PI, 0); g.lineTo(11, -16); g.stroke();
    rr(-20, -16, 40, 32, 5); g.fillStyle = rgba(C.navy, 1); g.fill(); g.stroke(); g.shadowBlur = 0;
    g.fillStyle = col; g.beginPath(); g.arc(0, -3, 3.6, 0, Math.PI * 2); g.fill(); g.fillRect(-1.6, -2, 3.2, 9); g.restore(); };
  const qb = (p, k) => { const [a, c, b] = p.length === 3 ? p : [p[0], [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2], p[1]]; const u = 1 - k;
    return [u * u * a[0] + 2 * u * k * c[0] + k * k * b[0], u * u * a[1] + 2 * u * k * c[1] + k * k * b[1]]; };
  // a pointer along a path, drawn to progress k, dashed amber, with its light at the head
  const pointer = (p, k, a = 1, headA = 1) => { if (k <= 0.001 || a <= 0.003) return; g.save(); g.globalAlpha = a; g.setLineDash([7, 6]); g.lineWidth = 2.2; g.strokeStyle = rgba(C.amber, 0.85);
    g.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const q = qb(p, (i / n) * k); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); g.setLineDash([]); g.restore();
    const h = qb(p, k); light(h[0], h[1], 6, C.amber, headA * a); };
  const arrowHead = (x, y, ang, s, col) => { g.save(); g.translate(x, y); g.rotate(ang); g.beginPath(); g.moveTo(0, 0); g.lineTo(-s, -s * 0.6); g.lineTo(-s, s * 0.6); g.closePath(); g.fillStyle = col; g.fill(); g.restore(); };

  // where the equation's words sit, per layout (measured once)
  const EQ = ['vault key', '=', 'address', '+', 'credential', '+', 'encryption root'];
  const eqPos = {}; for (const k of ['land', 'port']) { const L = LAY[k], px = L.eq.px, sp = tw(' ', px, 600); eqPos[k] = [];
    L.eq.lines.forEach(([a, b], li) => { const ws = EQ.slice(a, b + 1).map((s) => tw(s, px, 600)), tot = ws.reduce((x, y) => x + y, 0) + sp * (ws.length - 1); let x = L.eq.cx - tot / 2;
      ws.forEach((wd, j) => { eqPos[k][a + j] = [x, L.eq.y[li]]; x += wd + sp; }); }); }

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? 38 : clamp(time, 0, meta.seconds), port = h > w, K = port ? 'port' : 'land', L = LAY[K];
    if (fg.width !== w || fg.height !== h) { fg.width = w; fg.height = h; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.setTransform(w / L.W, 0, 0, h / L.H, 0, 0);

    // the push into your machine for beat 4: the edge and the store slide away
    const pan = s5((t - T.pan[0]) / (T.pan[1] - T.pan[0])), ox = L.panBy[0] * pan, oy = L.panBy[1] * pan;
    bgU.uRes.value.set(w, h); bgU.uEdge.value.set(((L.edge.x ?? 0) + ox) * w / L.W, ((L.edge.y ?? 0) + oy) * h / L.H, L.edge.x != null ? 1 : 0);
    const b3 = 1 - fade(t, T.b3out[0], T.b3out[1]);

    // ---- the store side and the edge (beat 3; slides off in beat 4) ----
    g.save(); g.translate(ox, oy);
    if (pan < 0.999) {
      g.setLineDash([8, 7]); g.lineWidth = 2; g.strokeStyle = rgba(C.ink, 0.7); g.beginPath();
      if (L.edge.x != null) { g.moveTo(L.edge.x, 0); g.lineTo(L.edge.x, L.H); } else { g.moveTo(0, L.edge.y); g.lineTo(L.W, L.edge.y); } g.stroke(); g.setLineDash([]);
      // the slots, one of them the vault's address
      const addrHit = fade(t, T.addr[1] - 0.15, T.addr[1] + 0.2) * (1 - fade(t, T.fold[0], T.fold[1]));
      L.slots.xs.forEach((x, i) => sealed(x, L.slots.y - L.slots.s / 2, L.slots.s, { st: SMALL[i], small: true, a: 0.8, hot: i === L.slots.target ? addrHit + 0.6 * bump(t, T.addr[1], 0.25) : 0 }));
      if (addrHit > 0) { const sx = L.slots.xs[L.slots.target] + L.slots.s / 2; g.save(); g.strokeStyle = rgba(C.amber, 0.9 * addrHit); g.lineWidth = 2; g.beginPath(); g.arc(sx, L.slots.y, 30 + 10 * bump(t, T.addr[1] + 0.1, 0.25), 0, Math.PI * 2); g.stroke(); g.restore(); }
      // the gate before the vault: two posts and an arm that lifts for the credential
      const [p0, p1] = L.gate.posts, gy = L.gate.y, gh = L.gate.h;
      const up = s5((t - T.gateUp[0]) / (T.gateUp[1] - T.gateUp[0])) * (1 - s5((t - T.fold[0] - 0.2) / 0.8));
      [p0, p1].forEach((px) => { rr(px - 4, gy - gh / 2, 8, gh, 3); g.fillStyle = rgba(C.teal, 0.75); g.fill(); });
      g.save(); g.translate(p0, gy - 14); g.rotate(-up * 1.25); rr(0, -5, p1 - p0 + 6, 10, 4); g.fillStyle = rgba(C.teal, 0.95); g.fill();
      for (let i = 1; i < 4; i++) { g.fillStyle = rgba(C.navy, 0.9); g.fillRect(i * (p1 - p0) / 4, -5, 8, 10); } g.restore();
      const [vx, vy, vs] = L.vblock, credHit = fade(t, T.cred2[1] - 0.1, T.cred2[1] + 0.2) * (1 - fade(t, T.fold[0], T.fold[1]));
      const serverBump = bump(t, (T.server[0] + T.server[1]) / 2, 0.18);
      sealed(vx, vy, vs, { st: STATIC[1], hot: credHit * 0.8 + serverBump * 0.5 });
      // the server's own light tries the vault and gets nothing back
      const sv = win(t, T.server[0], T.server[0] + 0.3, T.server[1] - 0.3, T.server[1]); if (sv > 0) { const k = Math.sin(clamp((t - T.server[0]) / (T.server[1] - T.server[0])) * Math.PI);
        light(lerp(L.server[0][0], L.server[1][0], k), lerp(L.server[0][1], L.server[1][1], k), 7, C.teal, sv); }
      // the lock on the edge: turned by the encryption root, amber for 0.3 s
      const lk = clamp((t - T.lockAt) / 0.3), amber = t >= T.lockAt && t < T.lockAt + 0.3 ? Math.sin(lk * Math.PI) * 0.6 + 0.4 : 0;
      const rot = (t > T.lockAt - 0.25 && t < T.lockAt + 0.35) ? Math.sin(clamp((t - T.lockAt + 0.25) / 0.6) * Math.PI) * -0.35 : 0;
      lock(L.lock[0], L.lock[1], L.lockS, amber, rot);
      if (t > T.lockAt && t < T.lockAt + 0.8) { const k = (t - T.lockAt) / 0.8; g.strokeStyle = rgba(C.amber, 0.6 * (1 - k)); g.lineWidth = 2; g.beginPath(); g.arc(L.lock[0], L.lock[1] - 6, 30 + 40 * k, 0, Math.PI * 2); g.stroke(); }
    }
    g.restore();

    // ---- beat 3 on your side ----
    if (t < T.b3out[1] + 0.01) {
      const fan = (i) => s5((t - T.fan[0] - i * 0.15) / (T.fan[1] - T.fan[0])), fold = s5((t - T.fold[0]) / (T.fold[1] - T.fold[0]));
      const paths = [[L.addrPath, T.addr], [L.credPath, T.cred], [L.rootPath, T.root]];
      // pointers out to their jobs, back in at the fold
      paths.forEach(([p, tt], i) => { const k = s5((t - tt[0]) / (tt[1] - tt[0])) * (1 - fold), head = 1 - fade(t, tt[1] + 0.3, tt[1] + 0.8);
        pointer(p, k, 1, Math.max(head, i === 1 ? 0 : 0)); });
      const k2 = s5((t - T.cred2[0]) / (T.cred2[1] - T.cred2[0])) * (1 - fold); pointer(L.credPath2, k2, 1, 1 - fade(t, T.cred2[1] + 0.3, T.cred2[1] + 0.8));
      // the three faint copies, and their labels flying into the equation
      L.copies.forEach(([cx, cy], i) => { const f = fan(i) * (1 - fold), x = lerp(L.hero[0], cx, f), y = lerp(L.hero[1], cy, f);
        if (f > 0.002) keyBar(x, y, { col: C.amber, outline: true, alpha: 0.75 * f });
        const busy = paths[i][1], act = bump(t, busy[1], 0.5);
        if (act > 0.01 && f > 0.5) { g.save(); g.globalCompositeOperation = 'lighter'; rr(x, y - BAR_H / 2, BAR_W, BAR_H, 4); g.fillStyle = rgba(C.amber, 0.35 * act); g.fill(); g.restore(); }
        const lf = s5((t - T.fold[0] - 0.2 - i * 0.08) / (T.fold[1] - T.fold[0])), dst = eqPos[K][2 + i * 2];
        const la = fan(i) * b3; if (la > 0.002) { const lx = lerp(cx, dst[0], lf), ly = lerp(cy - 34, dst[1], lf), px = lerp(24, L.eq.px, lf);
          text(WORDS.roles[i], lx, ly, px, { weight: lerp(500, 600, lf) > 550 ? 600 : 500, color: rgba(C.ink, lerp(0.85, 1, lf) * la) }); } });
      // the equation's other words
      const eq = fade(t, T.eqIn[0], T.eqIn[1]) * b3; [0, 1, 3, 5].forEach((j) => { if (eq > 0) text(EQ[j], eqPos[K][j][0], eqPos[K][j][1], L.eq.px, { color: rgba(j === 0 ? C.amber : C.ink, eq) }); });
      // the vault key itself: lifts, glows while it works
      const lift = s5((t - T.lift[0]) / (T.lift[1] - T.lift[0])) * (1 - fold * 0.6), working = clamp(win(t, T.fan[0], T.fan[1], T.fold[0], T.fold[1]));
      const hx = lerp(L.hero[0], L.v4[0], pan), hy = lerp(L.hero[1] - 10 * lift, L.v4[1], pan);
      if (t < T.pan[1]) keyBar(hx, hy, { label: WORDS.vault, col: C.amber, glow: 0.35 + 0.65 * Math.max(lift * 0.6, working), labelA: 0.8 * (1 - (port ? 0 : eq) * (1 - pan)) });
      // the reset button: pressed, nothing happens, it greys out and goes
      const bi = backOut((t - T.btnIn[0]) / (T.btnIn[1] - T.btnIn[0])) * (1 - fade(t, T.btnOut[0], T.btnOut[1]));
      if (bi > 0.003 && t < T.btnOut[1]) { const [bx, by, bw, bh] = L.btn, grey = fade(t, T.grey[0], T.grey[1]), press = 1 - 0.05 * bump(t, T.press, 0.08);
        g.save(); g.globalAlpha = clamp(bi); g.translate(bx, by); g.scale(press * (0.9 + 0.1 * clamp(bi)), press * (0.9 + 0.1 * clamp(bi)));
        rr(-bw / 2, -bh / 2, bw, bh, 12); g.fillStyle = grey > 0 ? `rgb(${Math.round(lerp(244, 92, grey))}, ${Math.round(lerp(241, 102, grey))}, ${Math.round(lerp(232, 114, grey))})` : '#f4f1e8'; g.fill();
        text(WORDS.reset, 0, 1, 26, { align: 'center', color: grey > 0 ? `rgb(${Math.round(lerp(18, 58, grey))}, ${Math.round(lerp(38, 67, grey))}, ${Math.round(lerp(58, 80, grey))})` : '#12263a' }); g.restore();
        const la = win(t, T.btnIn[1], T.btnIn[1] + 0.2, T.press + 0.4, T.press + 0.9), lk = s5((t - T.btnIn[1]) / (T.press - T.btnIn[1]));
        light(lerp(L.btnFrom[0], bx + bw * 0.28, lk), lerp(L.btnFrom[1], by + 6, lk), 7, C.amber, la); }
      const nr = fade(t, T.noIn[0], T.noIn[1]) * b3; if (nr > 0) text(WORDS.noReset, L.noReset[0], L.noReset[1] + 8 * (1 - nr), 44, { weight: 700, align: 'center', color: rgba(C.ink, nr) });
    }

    // ---- beat 4: two keys ----
    if (t >= T.pan[0]) {
      const outB = 1 - fade(t, T.b4bOut[0], T.b4bOut[1]), R = L.rows;
      const rowPos = (i) => [R.x, R.ys[i]];
      const m0 = s5((t - T.toRow[0][0]) / (T.toRow[0][1] - T.toRow[0][0])), m1 = s5((t - T.toRow[1][0]) / (T.toRow[1][1] - T.toRow[1][0])), m2 = s5((t - T.toRow[2][0]) / (T.toRow[2][1] - T.toRow[2][0]));
      // the arrow: one way, with a small barrier where an arrow back would be
      const ak = s5((t - T.arrow[0]) / (T.arrow[1] - T.arrow[0])) * outB, [a0, a1] = L.arrow;
      if (ak > 0.001) { const ex = lerp(a0[0], a1[0], ak), ey = lerp(a0[1], a1[1], ak); g.lineWidth = 4; g.strokeStyle = rgba(C.ink, 0.85 * outB); g.beginPath(); g.moveTo(a0[0], a0[1]); g.lineTo(ex, ey); g.stroke();
        arrowHead(ex + (a1[0] - a0[0] ? 6 : 0), ey + (a1[1] - a0[1] ? 6 : 0), Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), 16, rgba(C.ink, 0.9 * outB));
        if (ak < 0.99) light(ex, ey, 6, ak < 0.5 ? C.amber : C.teal, 1); }
      const ow = fade(t, T.arrow[0] + 0.6, T.arrow[1] + 0.1) * outB; if (ow > 0) text(WORDS.oneWay, L.oneWay[0], L.oneWay[1], 24, { weight: 600, align: port ? 'left' : 'center', color: rgba(C.ink, 0.9 * ow) });
      const bk = fade(t, T.back[0], T.back[1]) * outB; if (bk > 0) { const [b0, b1] = L.back; g.save(); g.globalAlpha = bk; g.setLineDash([5, 5]); g.lineWidth = 2; g.strokeStyle = rgba(C.ink, 0.5);
        g.beginPath(); g.moveTo(b0[0], b0[1]); g.lineTo(b1[0], b1[1]); g.stroke(); g.setLineDash([]); g.lineWidth = 4; g.strokeStyle = rgba(C.ink, 0.85 + 0.15 * bump(t, T.back[1], 0.2)); g.beginPath();
        if (b0[1] === b1[1]) { g.moveTo(b1[0] - 4, b1[1] - 12); g.lineTo(b1[0] - 4, b1[1] + 12); } else { g.moveTo(b1[0] - 12, b1[1] - 4); g.lineTo(b1[0] + 12, b1[1] - 4); } g.stroke(); g.restore(); }
      // the sealed files and the stack of past versions, opened by the read key
      const bl = L.blocks, bin = fade(t, T.blocksIn[0], T.blocksIn[1]) * outB;
      if (bin > 0.003) bl.xs.forEach((cx, i) => { const x = cx - bl.s / 2, y = bl.y - bl.s / 2 + 12 * (1 - bin), o = fade(t, T.opens[i] - 0.1, T.opens[i] + 0.25), pop = 1 + 0.04 * bump(t, T.opens[i] + 0.2, 0.15);
        if (i === bl.stack) for (let j = 3; j >= 1; j--) { const so = fade(t, T.stack[j - 1] - 0.1, T.stack[j - 1] + 0.25), d = j * 11; sealed(x - d, y - d, bl.s, { st: STATIC[6 + j], a: bin * (1 - so) * (1 - j * 0.12) }); card(x - d, y - d, bl.s, { lines: LINES[6 + j], a: bin * so * (1 - j * 0.15) }); }
        g.save(); g.translate(cx, bl.y); g.scale(pop, pop); g.translate(-cx, -bl.y); sealed(x, y, bl.s, { st: STATIC[3 + i], a: bin * (1 - o) }); card(x, y, bl.s, { lines: LINES[i], a: bin * o }); g.restore(); });
      // the read key's light visiting each file in turn
      const rk = [lerp(L.r4[0], L.v4[0], 0) + BAR_W / 2, L.r4[1]], stops = [rk, ...bl.xs.map((x) => [x, bl.y - bl.s / 2 - 4])];
      const legs = [[T.opens[0] - 0.6, T.opens[0]], [T.opens[0], T.opens[1]], [T.opens[2] - 0.5, T.opens[2]]];
      for (let i = 0; i < 3; i++) { const [a, b] = legs[i]; if (t >= a && t < b + 0.35) { const k = s5((t - a) / (b - a)), p = [stops[i === 2 ? 2 : i], stops[i + 1]];
        const mid = [(p[0][0] + p[1][0]) / 2, Math.min(p[0][1], p[1][1]) - 40]; const q = qb([p[0], mid, p[1]], k); light(q[0], q[1], 7, C.teal, 1 - fade(t, b, b + 0.35)); } }
      const rl = fade(t, T.readsIn[0], T.readsIn[1]) * outB; if (rl > 0) { const s = WORDS.reads, half = s.indexOf('·'), [lx, ly] = L.readsLine, full = tw(s, 30, 600), x0 = lx - full / 2;
        const a = s.slice(0, half), b = s.slice(half), wa = tw(a, 30, 600), hit = bump(t, T.refuse + 0.15, 0.35);
        text(a, x0, ly, 30, { color: rgba(C.ink, rl) }); text(b, x0 + wa, ly, 30, { color: rgba(C.ink, rl * (0.75 + 0.25 * hit)) }); }
      // the pen: hovers over a file, comes down, meets a soft stop and goes
      const pi = win(t, T.penIn[0], T.penIn[1], T.penOut[0], T.penOut[1]); if (pi > 0.003) { const cx = bl.xs[L.pen], top = bl.y - bl.s / 2;
        const down = s5((t - T.penDown[0]) / (T.penDown[1] - T.penDown[0])), back = backOut((t - T.refuse) / 0.45) * (t > T.refuse ? 1 : 0);
        const tipY = top - 70 + 58 * down - 30 * back + 18 * (1 - fade(t, T.penIn[0], T.penIn[1])), shake = t > T.refuse && t < T.refuse + 0.4 ? Math.sin((t - T.refuse) * 40) * 3 * (1 - (t - T.refuse) / 0.4) : 0;
        g.save(); g.globalAlpha = pi; g.translate(cx + 18 + shake, tipY); g.rotate(0.55);
        g.beginPath(); g.moveTo(0, 0); g.lineTo(-7, -16); g.lineTo(7, -16); g.closePath(); g.fillStyle = rgba(C.ink, 0.95); g.fill();
        rr(-7, -76, 14, 58, 4); g.fillStyle = rgba(C.ink, 0.85); g.fill(); rr(-7, -76, 14, 12, 4); g.fillStyle = rgba(C.ink, 0.55); g.fill(); g.restore();
        const st = bump(t, T.refuse + 0.1, 0.25); if (st > 0.01) { g.save(); g.strokeStyle = rgba(C.ink, 0.6 * st); g.lineWidth = 3; g.beginPath(); g.ellipse(cx + 18, top - 6, 46, 12, 0, Math.PI, Math.PI * 2); g.stroke();
          g.strokeStyle = rgba(C.ink, 0.25 * st); g.lineWidth = 2; g.beginPath(); g.ellipse(cx + 18, top - 6, 62, 18, 0, Math.PI, Math.PI * 2); g.stroke(); g.restore(); } }
      // the keys: the vault key and the read key, then the three labelled rows
      const v = [lerp(L.v4[0], rowPos(0)[0], m0), lerp(L.v4[1], rowPos(0)[1], m0)];
      const vaultCol = `rgb(${Math.round(lerp(255, 174, m0))}, ${Math.round(lerp(200, 172, m0))}, ${Math.round(lerp(87, 166, m0))})`;
      if (t >= T.pan[1] - 0.01) keyBar(v[0], v[1], { label: WORDS.vault, label2: WORDS.rows[0][1], mix: fade(t, T.toRow[0][0] + 0.3, T.toRow[0][1]), prefix: WORDS.rows[0][0], prefixA: m0, col: vaultCol, glow: 0.35 * (1 - m0), cap: m0 > 0.5 ? C.amber : null, labelA: 0.8 + 0.2 * bump(t, T.pulses[0], 0.3) });
      const grow = s5((t - T.readKey[0]) / (T.readKey[1] - T.readKey[0]));
      const readCol = `rgb(${Math.round(lerp(95, 174, m1))}, ${Math.round(lerp(208, 172, m1))}, ${Math.round(lerp(197, 166, m1))})`, readCol2 = `rgb(${Math.round(lerp(95, 174, m2))}, ${Math.round(lerp(208, 172, m2))}, ${Math.round(lerp(197, 166, m2))})`;
      if (grow > 0.001) {
        if (m2 > 0.001) { const p = [lerp(L.r4[0], rowPos(2)[0], m2), lerp(L.r4[1], rowPos(2)[1], m2)];
          keyBar(p[0], p[1], { label2: WORDS.rows[2][1], mix: fade(t, T.toRow[2][0] + 0.5, T.toRow[2][1]), prefix: WORDS.rows[2][0], prefixA: m2, col: readCol2, alpha: Math.max(m2 * 1.5, 0.0), cap: m2 > 0.5 ? C.teal : null, labelA: 0.8 + 0.2 * bump(t, T.pulses[2], 0.3) }); }
        const p = [lerp(L.r4[0], rowPos(1)[0], m1), lerp(L.r4[1], rowPos(1)[1], m1)];
        keyBar(p[0], p[1], { label: WORDS.read, label2: WORDS.rows[1][1], mix: fade(t, T.toRow[1][0] + 0.3, T.toRow[1][1]), prefix: WORDS.rows[1][0], prefixA: m1, col: readCol, fill: grow, glow: 0.3 * (1 - m1) * grow, cap: m1 > 0.5 ? C.teal : null, labelA: (0.8 + 0.2 * bump(t, T.pulses[1], 0.3)) * fade(t, T.readKey[0] + 0.4, T.readKey[1]) });
      }
      // a short underline sweeps under each label in turn: a label, not a lock
      T.pulses.forEach((pt, i) => { const k = s5((t - pt) / 0.5), a = 1 - fade(t, pt + 0.9, pt + 1.6); if (k > 0 && a > 0) { const lw = tw(WORDS.rows[i][1], 24, 500); g.fillStyle = rgba(C.ink, 0.6 * a); g.fillRect(R.x, R.ys[i] - 18, lw * k, 2); } });
      // the counter: 54 small sealed squares fill as the number climbs
      const cn = clamp((t - T.count[0]) / (T.count[1] - T.count[0])), n = Math.round(s5(cn) * WORDS.count), ga = fade(t, T.count[0] - 0.3, T.count[0]);
      if (ga > 0) { const [gx, gy] = L.grid; for (let i = 0; i < WORDS.count; i++) { const cx = gx + (i % 9) * 16, cy = gy + Math.floor(i / 9) * 16, on = i < n;
          rr(cx, cy, 12, 12, 2.5); g.fillStyle = on ? rgba(C.teal, 0.85) : rgba(C.teal, 0.08 * ga); g.fill(); if (!on) { g.strokeStyle = rgba(C.teal, 0.25 * ga); g.lineWidth = 1; g.stroke(); } }
        const [nx, ny] = L.countAt, nw = tw(String(WORDS.count), 52, 700); text(String(n), nx, ny, 52, { weight: 700, color: rgba(C.ink, ga) });
        const va = fade(t, T.credit[0] - 0.4, T.credit[0]); text(WORDS.vaults, nx + nw + 12, ny + 4, 32, { weight: 600, color: rgba(C.ink, va) });
        const ca = fade(t, T.credit[0], T.credit[1]); text(WORDS.credit, L.creditAt[0], L.creditAt[1], 24, { weight: 500, color: rgba(C.ink, 0.62 * ca) }); }
    }

    fgTex.needsUpdate = true; renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
