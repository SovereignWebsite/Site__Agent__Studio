// Beats 2 and 3 of the data-centres film 2, in one component (17 s). Beat 2 (0 to 7 s), "Why it is built": close on the
// campus from the cover (eight low blocks, one site outline, one power line), the camera pulls back across a dark map and
// a quiet queue of plain monoliths fills in behind it, row after row to the horizon, each with its own thick power line
// down to the grid; the lines carry more and more as the idea is spoken: "The race assumes:", then, larger, "AI needs
// more power." (Dinis Cruz's words of 30 Nov 2026, no quotation marks).
// Beat 3 (7 to 17 s), "The turn": the queue recedes and dims, the map's contours give way to the path: faint teal trails
// wander (explore with AI), some stop, the ones that work converge into one solid ink path (turn it into code) that ends
// in one small code card, typed in; the card copies itself to plain outlines of a laptop, a tablet and a phone, and each
// lights a small teal light as it runs (run it on what we have). End state: three lit devices under the dim blocks.
// Nothing is attacked; the blocks only recede. The cut at 7 s works as a scene start: beat 3 opens on the full queue.
// render(t) is a pure function of t; randomness is a fixed-seed PRNG run once in create(). WebGL through the THREE passed
// in: one full-frame shader draws the ground, the map's contour lines and the device lights' glow; a 2D canvas on a
// second quad carries the drawing and the type. A lab scene component (see ../harness.js). Apache-2.0. By the studio's
// scene-smith for c.productions-datacentres.
export const meta = {
  id: 'dc-path-3',
  title: 'More power, or the path',
  beat: 'Beats 2 and 3 of film 2. The race to build sites like this rests on one idea, that AI needs more and more power: a queue of data centres, each with its own power line. The turn: explore with AI, turn what works into code, and run it on the laptops, tablets and phones we already have.',
  seconds: 17,
  sources: [
    { title: 'Dinis Cruz\'s brief for this film (an argument, no figure claimed): site/productions/plans/2026-11-30-data-centres-cell.md', url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/dev/site/productions/plans/2026-11-30-data-centres-cell.md' },
    { title: 'IEA, Energy and AI (2025)', url: 'https://www.iea.org/reports/energy-and-ai' },
    { title: 'newsroom.sgit.ai, One campus, Scotland\'s homes', url: 'https://newsroom.sgit.ai/articles/one-campus-scotlands-homes.html' },
  ],
};

// ---- Colours and type (the house look, as the cover) ----
const NAVY0 = '#0b1420', NAVY1 = '#12263a', INK = '#f4f1e8', AMBER = '#ffc857', TEAL = '#5fd0c5', SLATE = '#33496a';
const FONT = 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';
const MONO = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "DejaVu Sans Mono", monospace';
const LABEL = 'Drawn by code · voice made by AI · sources on the page';
const LEAD = 'The race assumes:', QUOTE = ['AI needs', 'more power.'];
const W_EXPLORE = 'explore with AI', W_CODE = 'turn it into code', W_RUN = 'run it on what we have';
// the card's own code: four lines of plain structure, no secrets; [text, colour] runs
const CODE = [
  [['for', 'k'], [' (', ''], ['const', 'k'], [' home ', ''], ['of', 'k'], [' homes) {', '']],
  [['  ', ''], ['const', 'k'], [' kwh = home.meter();', '']],
  [['  total += kwh;', '']],
  [['}', '']],
];
const CODE_LEN = CODE.reduce((a, l) => a + l.reduce((b, [s]) => b + s.length, 0), 0);

// ---- Timing (s) ----
const T = { lead: 0.6, quote: 3.4, cut: 7, recede: [7, 9], explore: 7.9, trails: [7.5, 12.4], path: [12.3, 13.3], codeW: 12.9,
  card: [13.3, 13.6], type: [13.6, 14.6], copy: 14.7, copyGap: 0.28, copyDur: 0.7, run: 15.7, end: 17 };

// ---- Layouts (screen px). b2: beat 2 camera (origin, scale); b3: where the queue recedes to; trails: start box and
// meeting point; e: the path's end (the card's top or left edge); card rect; devices (centre x, bottom y, scale). ----
const LAY = {
  // portrait: y 880 to 1100 is kept for captions, so nothing that matters is drawn below clipY (878)
  P: { W: 720, H: 1280, clipY: 878, label: [18, 200, 26, 24], quote: { x: 40, lead: [256, 30], base: [322, 384], size: 64, maxW: 640 },
    b2: { ox: 360, oy: 582, k: 1 }, b3: { ox: 360, oy: 540, k: 0.56 },
    trails: { box: [24, 696, 318, 494], starts: 'top', c: [360, 500] }, e: [360, 562], dir: 'down',
    explore: [36, 298, 'left', 34], code: [384, 546, 'left', 34],
    card: [130, 562, 460, 0], codeSize: 24, devices: { y: 834, xs: [214, 360, 500], s: 0.6 }, run: [360, 870, 'center', 34] },
  L: { W: 1280, H: 720, label: [40, 26, 22, 22], quote: { x: 64, lead: [182, 40], base: [262, 344], size: 76, maxW: 520 },
    clipY: 720, band: [505, 545], b2: { ox: 920, oy: 440, k: 0.72 }, b3: { ox: 920, oy: 410, k: 0.4 },
    trails: { box: [40, 520, 132, 610], starts: 'left', c: [540, 302] }, e: [640, 302], dir: 'right',
    explore: [44, 108, 'left', 32], code: [640, 212, 'left', 32],
    card: [640, 230, 460, 0], codeSize: 24, devices: { y: 566, xs: [770, 870, 960], s: 0.6 }, run: [870, 440, 'center', 32] },
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const win = (t, a, b) => clamp((t - a) / (b - a)), ease = (v) => { v = clamp(v); return v * v * (3 - 2 * v); };
const easeOut = (v) => 1 - Math.pow(1 - clamp(v), 3);
// a fixed-seed PRNG (mulberry32), run once in create()
const prng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };

// ---- Beat 2's world: the campus at the origin, rows of monoliths behind it, smaller with distance; the grid line below ----
const BUS = 236;                                     // world y of the grid line all the power lines run down to
const CAMPUS = { bw: 50, bh: 36, roof: 8 };          // eight low blocks, two rows of four (as the cover)
const ROWS = [ // base y, scale, count, first appear time, gap between appearances
  { y: 44, s: 1.0, n: 2, t0: 0.9, gap: 0.35, side: 250 },
  { y: -58, s: 0.8, n: 4, t0: 1.9, gap: 0.22 },
  { y: -132, s: 0.64, n: 5, t0: 2.8, gap: 0.17 },
  { y: -188, s: 0.512, n: 8, t0: 3.7, gap: 0.12 },
  { y: -230, s: 0.41, n: 11, t0: 4.7, gap: 0.08 },
  { y: -262, s: 0.328, n: 15, t0: 5.6, gap: 0.05 },
  // and on past counting: further rows, fainter and fainter, into the horizon
  { y: -288, s: 0.262, n: 21, t0: 6.0, gap: 0.03 },
  { y: -308, s: 0.21, n: 27, t0: 6.3, gap: 0.02 },
  { y: -324, s: 0.168, n: 35, t0: 6.5, gap: 0.012 },
  { y: -337, s: 0.134, n: 45, t0: 6.6, gap: 0.008 },
];
const blocks = [];
ROWS.forEach((r, k) => {
  const sp = 245 * r.s;
  for (let i = 0; i < r.n; i++) {
    let x = (i - (r.n - 1) / 2) * sp + (k % 2 ? 0 : sp * 0.0);
    if (k === 0) x = (i ? 1 : -1) * r.side;
    blocks.push({ k, x, y: r.y, s: r.s, t: r.t0 + r.gap * (k === 0 ? i : [2, 0, 3, 1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14][i] ?? i) });
  }
});
blocks.sort((a, b) => a.k === b.k ? 0 : b.k - a.k);  // back rows first

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(20261130);
  for (const b of blocks) { b.w = (96 + rnd() * 34) * b.s; b.h = (104 + rnd() * 30) * b.s; b.ph = rnd(); b.needle = 0.2 + rnd() * 0.25; }

  // the trails, per layout: points along a wandering line from a start to the meeting point (or stopping short)
  const trailsFor = (L) => {
    const r = prng(7 + L.W), T0 = L.trails, [x0, x1, y0, y1] = T0.box, [cx, cy] = T0.c, out = [];
    for (let i = 0; i < 30; i++) {
      const ok = i % 5 !== 1 && i % 7 !== 3;            // about two in three reach the meeting point
      let sx, sy; const u = (i + r() * 0.8) / 30;
      if (T0.starts === 'top') { sx = lerp(x0 + 6, x1 - 6, u); sy = y0 + 4 + r() * 46; if (u < 0.12 || u > 0.88) sy += r() * 70; }
      else { sx = x0 + r() * 60; sy = lerp(y0 + 10, y1 - 10, u); }
      const dx = cx - sx, dy = cy - sy, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
      const A = 18 + r() * 46, f1 = 5 + r() * 5, f2 = 11 + r() * 8, p1 = r() * 6.28, p2 = r() * 6.28, along = 0.06 + r() * 0.08;
      const pts = [];
      for (let j = 0; j <= 90; j++) {
        const v = j / 90, damp = Math.pow(1 - v, 0.9) * Math.min(1, v * 6);
        const off = A * damp * (Math.sin(f1 * v + p1) + 0.6 * Math.sin(f2 * v + p2));
        const al = along * len * damp * Math.sin(f2 * 0.5 * v + p2);
        pts.push([clamp(sx + dx * v + nx * off + dx / len * al, x0, x1), clamp(sy + dy * v + ny * off + dy / len * al, y0, y1 + 8)]);
      }
      const t0 = T.trails[0] + r() * (ok ? 1.9 : 2.8), stop = ok ? 1 : 0.3 + r() * 0.45;
      const t1 = ok ? lerp(10.6, T.trails[1], r()) : t0 + (1.6 + r()) * stop;
      out.push({ pts, ok, t0, t1, stop, a: 0.28 + r() * 0.22, w: 1.5 + r() * 1.2 });
    }
    return out;
  };
  const TR = { P: trailsFor(LAY.P), L: trailsFor(LAY.L) };
  for (const L of [LAY.P, LAY.L]) L.card[3] = Math.round(20 + L.codeSize * 0.95 + 3 * L.codeSize * 1.18 + 24);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), scene = new THREE.Scene(), quad = new THREE.PlaneGeometry(2, 2);
  const v3 = (hex) => new THREE.Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
  const U = { uRes: { value: new THREE.Vector2(720, 1280) }, uO: { value: new THREE.Vector2() }, uZ: { value: 1 }, uF: { value: new THREE.Vector2() },
    uMap: { value: 1 }, uLights: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] }, uPath: { value: new THREE.Vector4() },
    uNavy0: { value: v3(NAVY0) }, uNavy1: { value: v3(NAVY1) }, uSlate: { value: v3(SLATE) }, uTeal: { value: v3(TEAL) } };
  const mat = new THREE.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float;
uniform vec2 uRes, uO, uF; uniform float uZ, uMap; uniform vec4 uLights[3]; uniform vec4 uPath;
uniform vec3 uNavy0, uNavy1, uSlate, uTeal;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
void main() {
  vec2 fp = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec3 col = mix(uNavy0, uNavy1, smoothstep(0.0, 1.0, fp.y / uRes.y));
  // the dark map: contour lines in world space, so they move with the camera
  vec2 w = (fp - uO) / uZ + uF;
  float h = fbm(w * 0.0042 + 3.0) * 9.0, d = abs(fract(h + 0.5) - 0.5) / max(fwidth(h), 1e-4);
  float ln = 1.0 - clamp(d - 0.4, 0.0, 1.0);
  float major = step(0.5, fract(floor(h + 0.5) * 0.5));
  col += uSlate * ln * uMap * (0.22 + 0.16 * major);
  // the path's warmth: a faint teal haze along the converged path
  vec2 pa = uPath.xy, pb = uPath.zw; vec2 e = pb - pa; float k = clamp(dot(fp - pa, e) / max(dot(e, e), 1.0), 0.0, 1.0);
  // the device lights' glow
  for (int i = 0; i < 3; i++) { vec4 L = uLights[i]; float r = length(fp - L.xy);
    col += uTeal * L.w * (0.55 * exp(-r / (L.z * 0.35)) + 0.16 * exp(-r / (L.z * 1.6))); }
  float vig = length((fp / uRes - 0.5) * vec2(1.0, 0.85)); col *= 1.0 - 0.3 * smoothstep(0.3, 0.85, vig);
  gl_FragColor = vec4(col, 1.0);
}` });
  const bg = new THREE.Mesh(quad, mat); bg.frustumCulled = false; bg.renderOrder = 0; scene.add(bg);

  const hud = document.createElement('canvas'), g = hud.getContext('2d'), tex = new THREE.CanvasTexture(hud);
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
  const hudMat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D map; varying vec2 vUv; void main() { gl_FragColor = texture2D(map, vUv); }' });
  const hudMesh = new THREE.Mesh(quad, hudMat); hudMesh.frustumCulled = false; hudMesh.renderOrder = 1; scene.add(hudMesh);

  const rgba = (hex, a) => `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a})`;
  const text = (s, x, y, align, size, weight, color, a = 1) => {
    if (a <= 0) return; g.save(); g.globalAlpha = a; g.font = `${weight} ${size}px ${FONT}`; g.textAlign = align; g.textBaseline = 'alphabetic';
    g.shadowColor = 'rgba(11,20,32,0.95)'; g.shadowBlur = 14; g.fillStyle = color; g.fillText(s, x, y); g.shadowBlur = 0; g.fillText(s, x, y); g.restore();
  };

  // ---- the camera: beat 2 pulls back from the campus; beat 3 sends the whole queue up and away ----
  const cam = (t, L) => {
    const p = ease(win(t, 0, 3.2)), z2 = t < 3.2 ? lerp(2.3, 1.0, p) : lerp(1.0, 0.8, win(t, 3.2, 7));
    const f2 = lerp(8, -112, ease(win(t, 0.4, 6.8)));
    const B2 = L.b2, B3 = L.b3, r = ease(win(t, T.recede[0], T.recede[1])) * (t >= T.cut ? 1 : 0);
    return { ox: lerp(B2.ox, B3.ox, r), oy: lerp(B2.oy, B3.oy, r), z: lerp(z2 * B2.k, 0.8 * B3.k, r), fy: lerp(f2, -112, r), r };
  };

  const drawQueue = (t, L, C) => {
    const X = (x) => C.ox + x * C.z, Y = (y) => C.oy + (y - C.fy) * C.z, Z = C.z;
    // beat 3: the queue sinks back and fades, then is gone well before the devices arrive
    const dim = t < T.cut ? 1 : lerp(1, 0.2, ease(win(t, 7, 9))) * (1 - ease(win(t, 11.2, 12.4)));
    const FADE = [1, 1, 0.9, 0.72, 0.52, 0.36, 0.24, 0.15, 0.09, 0.05];
    // pulses: the power the lines carry, more and more as the idea is spoken; calm in beat 3, a brief return for
    // "running AI on every use"
    const pulse = t < T.cut ? lerp(0.5, 1, win(t, 3, 6.5)) : lerp(1, 0, win(t, 7, 7.8));
    const speed = t < T.cut ? lerp(90, 210, ease(win(t, 3, 6.8))) : 140;
    const thick = t < T.cut ? lerp(1, 1.45, ease(win(t, 4.5, 6.8))) : lerp(1.45, 1, win(t, 7, 8));
    // the grid line all the power lines run down to
    const busA = win(t, 0.6, 1.6) * dim * (1 - 0.6 * C.r);
    g.strokeStyle = rgba(INK, 0.38 * busA); g.lineWidth = Math.max(1.5, 3 * Z); g.beginPath(); g.moveTo(0, Y(BUS)); g.lineTo(L.W, Y(BUS)); g.stroke();
    const items = [...blocks, { k: 0, x: 0, y: 44, s: 1, t: -1, campus: true, w: 4 * CAMPUS.bw, h: 2 * CAMPUS.bh, ph: 0.3 }];
    items.sort((a, b) => b.k - a.k);
    for (const b of items) {
      const a = ease(win(t, b.t, b.t + 0.5)) * dim * FADE[b.k]; if (a <= 0.01) continue;
      const rise = (1 - easeOut(win(t, b.t, b.t + 0.6))) * 14;
      const bx = X(b.x), base = Y(b.y + rise), bw = b.w * Z, bh = b.h * Z;
      if (base - bh > L.H + 40 || bx + bw / 2 < -40 || bx - bw / 2 > L.W + 40) continue;
      // its own thick power line, growing down to the grid line
      const grow = b.campus ? win(t, -1, 0) : easeOut(win(t, b.t + 0.15, b.t + 0.75));
      const lw = Math.max(2, 7 * b.s * Z * thick);
      // it lies on the ground and runs towards the viewer, away from the horizon's vanishing point, so the lines fan out
      // as they come nearer, wider at the near end: cables across the map, not legs
      const exw = b.x + (BUS - b.y) * b.x / (b.y + 900), ex = lerp(bx, X(exw), grow), ey = lerp(base, Y(BUS), grow);
      const ddx = ex - bx, ddy = ey - base, dl = Math.hypot(ddx, ddy) || 1, nx = -ddy / dl, ny = ddx / dl;
      const w0 = lw * 0.45, w1 = lerp(w0, lw * 1.7, grow);
      g.fillStyle = rgba(INK, 0.8 * a * (1 - 0.4 * C.r)); g.beginPath(); g.moveTo(bx - nx * w0 / 2, base - ny * w0 / 2); g.lineTo(bx + nx * w0 / 2, base + ny * w0 / 2);
      g.lineTo(ex + nx * w1 / 2, ey + ny * w1 / 2); g.lineTo(ex - nx * w1 / 2, ey - ny * w1 / 2); g.fill();
      // the electricity it carries: amber dashes running up into the block
      if (pulse > 0.01 && grow > 0.99) {
        const gap = Math.max(26, 70 * b.s * Z), off = ((t * speed * Z * b.s + b.ph * gap) % gap + gap) % gap, ux = ddx / dl, uy = ddy / dl;
        g.strokeStyle = rgba(AMBER, 0.85 * a * pulse); g.lineWidth = Math.max(1.5, lw * 0.6); g.beginPath();
        for (let d = dl - off; d > 0; d -= gap) { const d2 = Math.max(0, d - gap * 0.32); g.moveTo(bx + ux * d, base + uy * d); g.lineTo(bx + ux * d2, base + uy * d2); }
        g.stroke();
      }
      g.lineWidth = Math.max(1, 2 * Math.min(1, Z * b.s * 1.4));
      if (b.campus) {
        // the campus, as the cover: one thin site outline, eight low slate blocks touching in two rows of four
        const cw = CAMPUS.bw * Z, ch = CAMPUS.bh * Z, x0 = bx - 2 * cw, y0 = base - 2 * ch;
        g.strokeStyle = rgba(INK, 0.5 * a); g.lineWidth = Math.max(1, 1.2 * Z); g.strokeRect(x0 - 12 * Z, y0 - 12 * Z, 4 * cw + 24 * Z, 2 * ch + 24 * Z);
        for (let rr = 0; rr < 2; rr++) for (let cc = 0; cc < 4; cc++) {
          const x = x0 + cc * cw, y = y0 + rr * ch;
          const gr = g.createLinearGradient(0, y, 0, y + ch); gr.addColorStop(0, rgba('#4a6488', a)); gr.addColorStop(0.22, rgba('#3d5578', a)); gr.addColorStop(0.23, rgba('#36507a', a)); gr.addColorStop(1, rgba('#2c4262', a));
          g.fillStyle = gr; g.fillRect(x, y, cw, ch);
          g.fillStyle = rgba(INK, 0.22 * a);
          for (let wr = 0; wr < 2; wr++) for (let wi = 0; wi < 5; wi++) g.fillRect(x + (7 + wi * 9) * Z, y + (13 + wr * 12) * Z, 5 * Z, 6 * Z);
          g.strokeStyle = rgba(INK, 0.9 * a); g.lineWidth = Math.max(1, 1.5 * Math.min(1.4, Z)); g.strokeRect(x, y, cw, ch);
        }
        continue;
      }
      // a monolith: one large plain block with some depth (a lit roof, a darker side), a soft footprint, an ink outline,
      // a small gauge on its face on the nearer ones
      const x0 = bx - bw / 2, y0 = base - bh, dp = 0.24 * bw, dq = dp * 0.55;
      g.fillStyle = rgba(NAVY0, 0.55 * a); g.beginPath(); g.moveTo(x0 - 4, base + 2); g.lineTo(x0 + bw + dp + 6, base - dq + 2); g.lineTo(x0 + bw + dp + 6, base + 4); g.lineTo(x0 - 4, base + 6); g.fill();
      const gr = g.createLinearGradient(0, y0, 0, base); gr.addColorStop(0, rgba('#435d82', a)); gr.addColorStop(1, rgba('#26394f', a));
      g.lineJoin = 'round';
      g.fillStyle = rgba('#1c2c42', a); g.beginPath(); g.moveTo(x0 + bw, y0); g.lineTo(x0 + bw + dp, y0 - dq); g.lineTo(x0 + bw + dp, base - dq); g.lineTo(x0 + bw, base); g.closePath(); g.fill();
      g.fillStyle = rgba('#6580a6', a); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + dp, y0 - dq); g.lineTo(x0 + bw + dp, y0 - dq); g.lineTo(x0 + bw, y0); g.closePath(); g.fill();
      g.fillStyle = gr; g.fillRect(x0, y0, bw, bh);
      g.strokeStyle = rgba(INK, 0.9 * a); g.beginPath(); g.moveTo(x0, base); g.lineTo(x0, y0); g.lineTo(x0 + dp, y0 - dq); g.lineTo(x0 + bw + dp, y0 - dq);
      g.lineTo(x0 + bw + dp, base - dq); g.lineTo(x0 + bw, base); g.closePath(); g.moveTo(x0, y0); g.lineTo(x0 + bw, y0); g.lineTo(x0 + bw + dp, y0 - dq); g.moveTo(x0 + bw, y0); g.lineTo(x0 + bw, base); g.stroke();
      if (bw > 62) {
        const gx = bx, gy = y0 + bh * 0.62, rr = Math.min(bw, bh) * 0.13, nd = b.needle + (t < T.cut ? 0.55 * ease(win(t, b.t + 0.6, 6.8)) : 0.55);
        g.strokeStyle = rgba(INK, 0.7 * a); g.lineWidth = Math.max(1, rr * 0.14); g.beginPath(); g.arc(gx, gy, rr, Math.PI, 2 * Math.PI); g.stroke();
        const ang = Math.PI + Math.PI * clamp(nd, 0, 0.97); g.strokeStyle = rgba(AMBER, 0.95 * a); g.lineWidth = Math.max(1.2, rr * 0.2);
        g.beginPath(); g.moveTo(gx, gy); g.lineTo(gx + Math.cos(ang) * rr * 0.9, gy + Math.sin(ang) * rr * 0.9); g.stroke();
      }
    }
  };

  // ---- beat 3: the trails, the path, the card, the devices ----
  const polyTo = (pts, n) => { const m = Math.floor(n), fr = n - m; g.moveTo(pts[0][0], pts[0][1]);
    for (let j = 1; j <= m && j < pts.length; j++) g.lineTo(pts[j][0], pts[j][1]);
    if (m + 1 < pts.length && fr > 0) { const a = pts[m], b = pts[m + 1]; g.lineTo(lerp(a[0], b[0], fr), lerp(a[1], b[1], fr)); }
    const j = Math.min(pts.length - 1, m), b = pts[Math.min(pts.length - 1, m + 1)]; return [lerp(pts[j][0], b[0], fr), lerp(pts[j][1], b[1], fr)]; };
  const drawTrails = (t, L, trails) => {
    const conv = ease(win(t, 11.8, 12.6)), settle = ease(win(t, 13.4, 14.4));
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const tr of trails) {
      const p = win(t, tr.t0, tr.t1); if (p <= 0) continue;
      // exploring is not free: a small, faint amber glow where each try starts (some power used), no number
      { const [sx, sy] = tr.pts[0], k = ease(win(t, tr.t0, tr.t0 + 0.4)) * lerp(1, 0.55, ease(win(t, tr.t1, tr.t1 + 1))), R = 11;
        const gl = g.createRadialGradient(sx, sy, 0, sx, sy, R); gl.addColorStop(0, rgba(AMBER, 0.42 * k)); gl.addColorStop(1, rgba(AMBER, 0));
        g.fillStyle = gl; g.fillRect(sx - R, sy - R, 2 * R, 2 * R); }
      const n = p * tr.stop * 90;
      let a = tr.a; if (!tr.ok) a *= lerp(1, 0.45, win(t, tr.t1, tr.t1 + 0.8)); else a = lerp(a, 0.85, conv) * lerp(1, 0.55, settle);
      g.strokeStyle = rgba(TEAL, a); g.lineWidth = tr.w * (tr.ok ? lerp(1, 1.5, conv) : 1); g.beginPath(); const h = polyTo(tr.pts, n); g.stroke();
      if (p < 1) { const gl = g.createRadialGradient(h[0], h[1], 0, h[0], h[1], 14); gl.addColorStop(0, rgba(TEAL, 0.55)); gl.addColorStop(1, rgba(TEAL, 0));
        g.fillStyle = gl; g.fillRect(h[0] - 14, h[1] - 14, 28, 28); g.fillStyle = rgba('#c9f4ef', 0.95); g.beginPath(); g.arc(h[0], h[1], 2.6, 0, 7); g.fill(); }
      else if (!tr.ok) { g.fillStyle = rgba(TEAL, a); g.beginPath(); g.arc(h[0], h[1], 2.2, 0, 7); g.fill(); }
    }
    // the meeting point
    const [cx, cy] = L.trails.c, mk = ease(win(t, 11.2, 12.2));
    if (mk > 0) { const gl = g.createRadialGradient(cx, cy, 0, cx, cy, 34); gl.addColorStop(0, rgba(TEAL, 0.45 * mk)); gl.addColorStop(1, rgba(TEAL, 0));
      g.fillStyle = gl; g.fillRect(cx - 34, cy - 34, 68, 68); }
  };
  const drawPath = (t, L) => {
    const p = easeOut(win(t, T.path[0], T.path[1])); if (p <= 0) return;
    const [cx, cy] = L.trails.c, [ex, ey] = L.e;
    g.strokeStyle = INK; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(cx, cy); g.lineTo(lerp(cx, ex, p), lerp(cy, ey, p)); g.stroke();
    g.fillStyle = INK; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill();
  };
  const drawCard = (g2, x, y, w, h, a, chars, size, lw, cursor) => {
    g2.save(); g2.globalAlpha = a;
    g2.fillStyle = 'rgba(11,20,32,0.96)'; g2.strokeStyle = INK; g2.lineWidth = lw; g2.beginPath(); g2.roundRect(x, y, w, h, 10); g2.fill(); g2.stroke();
    if (chars > 0) {
      g2.font = `500 ${size}px ${MONO}`; g2.textBaseline = 'alphabetic'; g2.textAlign = 'left';
      let left = chars, cxe = x, cye = y; const lh = size * 1.18, pad = 22;
      CODE.forEach((line, i) => { let cx = x + pad; const by = y + 20 + size * 0.95 + i * lh;
        for (const [s, k] of line) { if (left <= 0) break; const part = s.slice(0, left); left -= part.length;
          g2.fillStyle = k ? TEAL : INK; g2.fillText(part, cx, by); cx += g2.measureText(part).width; }
        if (left >= 0) { cxe = cx; cye = by; } });
      if (cursor) { g2.fillStyle = TEAL; g2.fillRect(cxe + 2, cye - size * 0.8, size * 0.5, size * 0.95); }
    }
    g2.restore();
  };
  // generic device outlines (no brands): screen rect in local units around (cx, bottom); returns the screen and light spots
  const device = (kind, cx, by, s) => {
    if (kind === 0) return { scr: [cx - 82 * s, by - 112 * s, 164 * s, 98 * s], light: [cx, by - 106 * s], base: true };
    if (kind === 1) return { scr: [cx - 50 * s, by - 136 * s, 100 * s, 136 * s], light: [cx, by - 128 * s], r: 12 * s };
    return { scr: [cx - 30 * s, by - 116 * s, 60 * s, 116 * s], light: [cx, by - 108 * s], r: 12 * s };
  };
  const drawDevices = (t, L) => {
    const D = L.devices, s = D.s, lights = [];
    const app = ease(win(t, 14.3, 14.9));
    D.xs.forEach((cx, i) => {
      const d = device(i, cx, D.y, s), [x, y, w, h] = d.scr, tOn = T.copy + T.copyGap * i + T.copyDur, on = ease(win(t, tOn, tOn + 0.3));
      const a = app; if (a <= 0) { lights.push(null); return; }
      g.save(); g.globalAlpha = a; g.strokeStyle = INK; g.lineWidth = 3; g.lineJoin = 'round';
      g.fillStyle = 'rgba(11,20,32,0.9)';
      if (d.base) { g.beginPath(); g.roundRect(x, y, w, h, 6); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(x - 16 * s, y + h + 4 * s); g.lineTo(x + w + 16 * s, y + h + 4 * s); g.lineTo(x + w + 8 * s, D.y); g.lineTo(x - 8 * s, D.y); g.closePath(); g.fill(); g.stroke(); }
      else { g.beginPath(); g.roundRect(x, y, w, h, d.r); g.fill(); g.stroke(); }
      // when it runs: the code's lines on its screen, in small, and its light
      if (on > 0) {
        const ix = x + (d.base ? 14 : 12) * s, iy = y + (d.base ? 20 : 26) * s, iw = w - (d.base ? 28 : 24) * s;
        const lens = [0.85, 0.7, 0.5, 0.12];
        lens.forEach((f, j) => { g.fillStyle = rgba(j === 0 || j === 1 ? TEAL : INK, 0.75 * on); g.fillRect(ix + (j === 1 || j === 2 ? 8 * s : 0), iy + j * 12 * s, iw * f * (j === 1 || j === 2 ? 0.88 : 1), 5 * s); });
      }
      const [lx, ly] = d.light, br = on * (0.85 + 0.15 * Math.sin((t - tOn) * 2.2 + i));
      g.fillStyle = on > 0 ? rgba(TEAL, 0.25 + 0.75 * on) : rgba(INK, 0.35); g.beginPath(); g.arc(lx, ly, 5.5 * s + 2 * on, 0, 7); g.fill();
      if (on > 0) { g.fillStyle = rgba('#e6fffb', on); g.beginPath(); g.arc(lx, ly, 2 * s, 0, 7); g.fill(); }
      g.restore();
      lights.push([lx, ly, 120 * s, br * 0.9]);
    });
    return lights;
  };
  const drawCopies = (t, L) => {
    const [x, y, w, h] = L.card, D = L.devices;
    D.xs.forEach((cx, i) => {
      const t0 = T.copy + T.copyGap * i, p = win(t, t0, t0 + T.copyDur); if (p <= 0 || p >= 1) return;
      const d = device(i, cx, D.y, D.s), [sx, sy, sw, sh] = d.scr, e = ease(p);
      const fx = x + w / 2, fy = y + h / 2, tx = sx + sw / 2, ty = sy + sh / 2;
      const mx = lerp(fx, tx, 0.5), my = Math.min(fy, ty) + (L.dir === 'down' ? 40 : -60);
      const qx = (1 - e) * (1 - e) * fx + 2 * (1 - e) * e * mx + e * e * tx, qy = (1 - e) * (1 - e) * fy + 2 * (1 - e) * e * my + e * e * ty;
      const cw = lerp(w, sw * 0.8, e), ch = lerp(h, sh * 0.6, e);
      g.save(); g.globalAlpha = 0.9 * (1 - 0.4 * e); g.strokeStyle = TEAL; g.lineWidth = 2; g.setLineDash([6, 5]);
      g.beginPath(); g.roundRect(qx - cw / 2, qy - ch / 2, cw, ch, 8); g.stroke(); g.restore();
    });
  };

  let size = '';
  function render(time, w, h) {
    const t = reduced ? T.end - 0.1 : clamp(time, 0, T.end), L = h >= w ? LAY.P : LAY.L, trails = h >= w ? TR.P : TR.L;
    if (`${w}x${h}` !== size) { size = `${w}x${h}`; renderer.setSize(w, h, false); hud.width = w; hud.height = h; tex.dispose(); /* a new size needs new texture storage: three keeps the first size otherwise, and the 16:9 switch would stretch the old picture */ }
    g.setTransform(w / L.W, 0, 0, h / L.H, 0, 0); g.clearRect(0, 0, L.W, L.H);
    const C = cam(t, L);
    U.uRes.value.set(w, h); U.uO.value.set(C.ox * w / L.W, C.oy * h / L.H); U.uZ.value = C.z * w / L.W; U.uF.value.set(0, C.fy);
    U.uMap.value = lerp(win(t, 0.2, 1.6) * 0.6 + 0.4, 0.18, ease(win(t, 7.6, 10)));

    g.save(); g.beginPath(); g.rect(0, 0, L.W, L.clipY); g.clip();
    drawQueue(t, L, C);
    // landscape: the power lines and blocks fade out above the captions' band (about y 530 to 660) and stay faint below it
    if (L.band) { const [b0, b1] = L.band, gr = g.createLinearGradient(0, b0, 0, b1); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.88)');
      g.globalCompositeOperation = 'destination-out'; g.fillStyle = gr; g.fillRect(0, b0, L.W, L.H - b0); g.globalCompositeOperation = 'source-over'; }
    g.restore();
    // the label line, as the cover
    { const [lx, ly, ls, lmin] = L.label; let fs = ls; g.font = `400 ${fs}px ${FONT}`; const lw = g.measureText(LABEL).width, room = L.W - 2 * lx;
      if (lw > room) fs = Math.max(lmin, Math.floor(fs * room / lw * 10) / 10);
      g.font = `400 ${fs}px ${FONT}`; g.fillStyle = 'rgba(244,241,232,0.7)'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(LABEL, lx, ly); }

    if (t < T.cut) {
      // beat 2's words: "The race assumes:" as the narration starts, then the idea itself, larger
      const Q = L.quote, a = ease(win(t, T.quote, T.quote + 0.45)), dy = (1 - easeOut(win(t, T.quote, T.quote + 0.6))) * 18;
      { const la = ease(win(t, T.lead, T.lead + 0.45)), ldy = (1 - easeOut(win(t, T.lead, T.lead + 0.6))) * 12;
        g.font = `600 ${Q.lead[1]}px ${FONT}`; const lw = g.measureText(LEAD).width, lfs = lw > Q.maxW ? Math.floor(Q.lead[1] * Q.maxW / lw) : Q.lead[1];
        text(LEAD, Q.x, Q.lead[0] + ldy, 'left', lfs, 600, INK, la); }
      g.font = `700 ${Q.size}px ${FONT}`; const wd = Math.max(...QUOTE.map((s) => g.measureText(s).width)), fs = wd > Q.maxW ? Math.floor(Q.size * Q.maxW / wd) : Q.size;
      QUOTE.forEach((s, i) => text(s, Q.x, Q.base[i] + dy, 'left', fs, 700, INK, a));
      U.uLights.value.forEach((v) => v.set(0, 0, 1, 0)); U.uPath.value.set(0, 0, 0, 0);
    } else {
      drawTrails(t, L, trails);
      drawPath(t, L);
      const [ex, ey, ea, es] = L.explore; text(W_EXPLORE, ex, ey, ea, es, 600, INK, ease(win(t, T.explore, T.explore + 0.4)));
      const [kx, ky, ka, ks] = L.code; text(W_CODE, kx, ky, ka, ks, 600, INK, ease(win(t, T.codeW, T.codeW + 0.4)));
      const lights = drawDevices(t, L);
      drawCopies(t, L);
      const ca = ease(win(t, T.card[0], T.card[1]));
      if (ca > 0) { const [x, y, cw, ch] = L.card, chars = Math.floor(win(t, T.type[0], T.type[1]) * CODE_LEN);
        const blink = t < T.type[1] + 0.6 && Math.floor(t * 4) % 2 === 0; drawCard(g, x, y, cw, ch, ca, chars, L.codeSize, 3, blink); }
      const [rx, ry, ra, rs] = L.run; text(W_RUN, rx, ry, ra, rs, 600, INK, ease(win(t, T.run, T.run + 0.4)));
      lights.forEach((l, i) => { const v = U.uLights.value[i]; if (l) v.set(l[0] * w / L.W, l[1] * h / L.H, l[2] * w / L.W, l[3]); else v.set(0, 0, 1, 0); });
    }
    tex.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, dispose() { quad.dispose(); mat.dispose(); hudMat.dispose(); tex.dispose(); renderer.dispose(); } };
}
