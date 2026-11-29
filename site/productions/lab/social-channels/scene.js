// Four channels: the posting agent checks the hash, a draft with no approval is stopped at a small gate, the complete
// one rises into Buffer and fans out to four standing phones, each read back; two light now, two at a set hour.
// Then the links come back to the table and four records link up in one row: film, file, hash, post.
// Composed for 720x1280 first; 1280x720 is a second layout of the same objects.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-channels',
  title: 'Four channels, every step a file',
  beat: 'Only a checked, approved, labelled draft gets through; Buffer fans it out to four channels, now or at a set hour, and every link comes back as a record.',
  seconds: 16,
  sources: [{ title: 'How we publish: facts from the posting agent', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/facts.md' }],
};

// The story, in one object (shaped like c.motion's hand-off block).
export const STORY = {
  actors: [
    { id: 'agent', label: 'posting agent', role: 'agent', note: 'checks the SHA-256 against the studio figures; its tool refuses a post with no approval line or no AI disclosure (facts.md 1.3, 1.5)' },
    { id: 'draft', label: 'draft', role: 'file', note: 'captions with an approval line (amber) and an AI disclosure line (teal)' },
    { id: 'buffer', label: 'Buffer', role: 'agent', note: 'a paid plan; schedules, uploads and publishes (facts.md 2)' },
    { id: 'records', label: 'film, file, hash, post', role: 'file', note: 'what is left behind at each step (facts.md 1)' },
  ],
  channels: [
    { mark: 'instagram', name: 'Instagram', setting: 'Reel, AI label', ai: true },
    { mark: 'linkedin', name: 'LinkedIn', setting: 'Agent RM', ai: false },
    { mark: 'youtube', name: 'YouTube', setting: 'agent, AI label', ai: true },
    { mark: 'youtube', name: 'YouTube', setting: 'Dinis Cruz, AI label', ai: true },
  ],
  checks: ['hash', 'approval', 'AI disclosure'],
  when: 'now, or at a set time (any channel can go either way)',
  links: [
    { from: 'agent', to: 'draft', label: 'hash, approval and AI disclosure checked' },
    { from: 'draft', to: 'buffer', label: 'passes the gate; one with no approval is stopped' },
    { from: 'buffer', to: 'channels', label: 'one draft each, read back' },
    { from: 'channels', to: 'records', label: 'the links come back' },
  ],
  carry: 'one checked draft, the same in every channel',
  end: 'film, file, hash, post: four records in one row',
};

const T = { hashIn: [0.3, 1.25], tick: 1.35, badOut: 0.95, okOut: 1.3, refuse: 1.85, okGo: [2.15, 2.7], okPast: [2.7, 3.05], hubIn: [3.05, 3.8],
  phonesUp: 3.25, fan: 3.85, fly: 4.45, flip: 6.0, read: 6.85, clock: [8.0, 8.5], now: 8.7, sweep: [9.25, 10.5], sched: 10.6,
  checks: [1.35, 2.5, 1.95], back: [12.05, 14.55], rowIn: 12.3, rowAt: [12.9, 13.5, 14.1, 14.7], done: 15.1 };
const STILL_T = 15.8, TAU = Math.PI * 2, D2R = Math.PI / 180;
const AMBER = [1.0, 0.784, 0.341], TEAL = [0.373, 0.816, 0.773], INK = [0.957, 0.945, 0.91], CORAL = [1.0, 0.42, 0.37];
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

// Two layouts of the same objects. Portrait: the cell at the front, Buffer in the middle, the phones standing at the back.
const LAY = {
  port: { fov: 38, hexRot: 0, sw: 1.2, cell: [0, 2.4], r: 1.9, agent: [-1.1, 0.5, 2.0], hash: [-1.0, 2.75, 2.0],
    S: [-0.3, 0.55, 1.95], G: [0.45, 0.55, 0.76], P: [0.55, 0.55, -0.05], hub: [0.55, 0.95, -0.85], clock: [-1.4, 1.0, -0.85], bufSide: 1,
    phones: { z: -3.6, xs: [-1.98, -0.66, 0.66, 1.98], w: 0.95, h: 1.85, yaw: -4 }, row: { z: 3.0, xs: [-1.35, -0.45, 0.45, 1.35] },
    cams: [{ t: 0, l: [-0.3, 0.8, 1.25], d: 8.9, p: 44, y: -18 }, { t: 2.7, l: [-0.1, 0.8, 1.05], d: 9.3, p: 44, y: -14 },
      { t: 4.7, l: [-0.15, 0.4, -1.55], d: 14.3, p: 40, y: -4 }, { t: 8.0, l: [-0.15, 0.4, -1.55], d: 14.0, p: 40, y: -3 },
      { t: 11.8, l: [-0.15, 0.4, -1.5], d: 14.3, p: 41, y: -4 }, { t: 13.4, l: [-0.1, 0.3, 0.9], d: 15.0, p: 47, y: -5 }, { t: 16, l: [0.0, 0.25, 2.35], d: 12.0, p: 48, y: -6 }] },
  land: { fov: 30, hexRot: 30, cell: [-4.7, 0.7], r: 1.9, agent: [-5.35, 0.5, 0.2], hash: [-5.4, 2.0, 0.3],
    S: [-4.6, 0.55, 0.45], G: [-3.05, 0.55, 0.35], P: [-2.3, 0.55, 0.15], hub: [-0.6, 1.5, -0.7], clock: [-0.6, 3.0, -0.9], bufSide: -1, labPx: 20, side: -1, whenLeft: true, listPx: 26,
    phones: { z: -1.3, xs: [1.2, 2.95, 4.7, 6.45], w: 1.0, h: 1.95, yaw: -6 }, row: { z: 1.4, xs: [-6.05, -5.15, -4.25, -3.35] },
    cams: [{ t: 0, l: [-4.1, 0.75, 0.4], d: 9.5, p: 36, y: -16 }, { t: 2.7, l: [-3.6, 0.75, 0.3], d: 9.8, p: 35, y: -13 },
      { t: 4.7, l: [0.45, 1.45, -0.3], d: 16.4, p: 32, y: -7 }, { t: 8.0, l: [0.45, 1.45, -0.3], d: 16.2, p: 32, y: -6 },
      { t: 11.8, l: [0.45, 1.45, -0.3], d: 16.4, p: 33, y: -7 }, { t: 13.4, l: [-0.6, 0.9, -0.1], d: 16.5, p: 35, y: -7 }, { t: 16, l: [-4.6, 0.55, 1.0], d: 9.0, p: 40, y: -8 }] },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => sstep((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (x) => { x = clamp(x); const c = 1.6; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const FOG = 'float f = 1.0 - exp(-pow(max(dist - 12.0, 0.0) * 0.035, 1.3)); col = mix(col, vec3(0.043, 0.078, 0.125), f);';
const WP_VERT = 'varying vec3 vWp; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWp = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }';
const UV_VERT = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const SOLID_FRAG = `precision highp float; uniform vec3 uCam, uAlb, uEm; uniform float uA; varying vec3 vWp;
void main(){ vec3 n = normalize(cross(dFdx(vWp), dFdy(vWp))); vec3 V = uCam - vWp; float dist = length(V); if (dot(n, V) < 0.0) n = -n;
  float l = 0.42 + 0.5 * max(dot(n, normalize(vec3(-0.45, 1.0, 0.55))), 0.0) + 0.12 * max(dot(n, normalize(vec3(0.6, 0.2, 1.0))), 0.0);
  vec3 col = uAlb * l + uEm; ${FOG} gl_FragColor = vec4(col, uA); }`;
const FLOOR_FRAG = `precision highp float; uniform vec3 uCam; uniform vec3 uLp[8]; uniform vec3 uLc[8]; uniform vec4 uSh[6]; uniform vec2 uCen; varying vec3 vWp;
void main(){ float dist = length(uCam - vWp); float rc = length(vWp.xz - uCen);
  vec3 col = mix(vec3(0.078, 0.158, 0.238), vec3(0.043, 0.078, 0.125), smoothstep(3.0, 15.0, rc));
  vec2 g = abs(fract(vWp.xz * 0.5) - 0.5); float line = smoothstep(0.018, 0.0, min(g.x, g.y)) * (1.0 - smoothstep(5.0, 13.0, rc));
  col += vec3(0.55, 0.75, 0.85) * line * 0.035;
  for (int i = 0; i < 6; i++) { vec2 d = (vWp.xz - uSh[i].xy) / uSh[i].z; col *= 1.0 - uSh[i].w * exp(-dot(d, d)); }
  for (int i = 0; i < 8; i++) { vec2 d = vWp.xz - uLp[i].xz; col += uLc[i] * exp(-dot(d, d) / (uLp[i].y * uLp[i].y)); }
  ${FOG} gl_FragColor = vec4(col, 1.0); }`;
const LINE_VERT = 'attribute float aT, aS; varying float vT, vS; void main(){ vT = aT; vS = aS; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }';
const LINE_FRAG = `precision highp float; uniform vec3 uCol; uniform float uA, uProg, uFrom, uHead, uHeadA, uHeadK; varying float vT, vS;
void main(){ if (vT > uProg || vT < uFrom) discard; float s = 1.0 - vS * vS; float head = exp(-pow((vT - uHead) * uHeadK, 2.0));
  vec3 c = uCol * (0.75 * s * s + 0.2 * s) * uA + mix(uCol, vec3(1.0), 0.45) * head * s * uHeadA; gl_FragColor = vec4(c, 1.0); }`;
const GLOW_FRAG = `precision highp float; uniform vec3 uCol; uniform float uA, uCore, uH; varying vec2 vUv;
void main(){ float d = length(vUv - 0.5) * 2.0; float g = (exp(-d * d * 4.0) * uH + exp(-d * d * uCore) * 1.4) * smoothstep(1.0, 0.6, d);
  gl_FragColor = vec4(mix(uCol, vec3(1.0, 0.98, 0.94), exp(-d * d * uCore * 2.5)) * g * uA, 1.0); }`;
// A phone seen from the front: rounded bezel with a thin outline, a grey screen, the 76% words line and the bottom fifth kept clear.
const PHONE_FRAG = `precision highp float; uniform vec2 uSize; uniform float uLit, uA, uOut; varying vec2 vUv;
float rr(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){ vec2 p = (vUv - 0.5) * uSize; float o = rr(p, uSize * 0.5, 0.15), aa = fwidth(o) * 1.2;
  vec2 sb = uSize * 0.5 - vec2(0.055, 0.075); float s = rr(p, sb, 0.09);
  float body = smoothstep(aa, -aa, o), inS = smoothstep(aa, -aa, s), rim = smoothstep(aa * 2.2, 0.0, abs(o + aa * 1.5));
  float sy = (p.y + sb.y) / (2.0 * sb.y);
  vec3 grey = vec3(0.17, 0.205, 0.245) + 0.03 * sy, lit = mix(vec3(0.56, 0.61, 0.64), vec3(0.80, 0.80, 0.77), sy);
  vec3 scr = mix(grey, lit, uLit);
  float wl = smoothstep(0.012, 0.0, abs(vUv.y - 0.24)) * step(abs(p.x), sb.x - 0.06);
  scr = mix(scr, mix(vec3(0.75, 0.78, 0.8), vec3(0.373, 0.6, 0.6), uLit), wl * 0.55);
  float low = step(vUv.y, 0.2) * step(0.0, -s); float hatch = step(0.5, fract((p.x + p.y) * 9.0)) * low;
  scr = mix(scr, scr * 0.82, hatch * 0.6);
  vec3 col = mix(vec3(0.045, 0.07, 0.10), scr, inS) + vec3(0.85, 0.88, 0.9) * rim * (0.5 + 0.4 * uOut);
  gl_FragColor = vec4(col, body * uA); }`;
const CARD_FRAG = `precision highp float; uniform sampler2D uFront, uBack; uniform float uA, uCoral, uScan, uGlow, uFill, uLitC; varying vec2 vUv;
void main(){ vec4 tx = gl_FrontFacing ? texture2D(uFront, vUv) : texture2D(uBack, vec2(1.0 - vUv.x, vUv.y));
  float fe = uFill * 1.12 - 0.06, filled = smoothstep(fe + 0.01, fe - 0.01, vUv.y);
  vec3 col = mix(vec3(0.80, 0.82, 0.81), tx.rgb, filled) + vec3(${TEAL}) * exp(-pow((vUv.y - fe) / 0.03, 2.0)) * step(0.001, uFill) * step(uFill, 0.999) * 0.8; col = mix(col, col * vec3(1.0, 0.55, 0.5) + vec3(0.25, 0.04, 0.02), uCoral);
  float band = exp(-pow((vUv.y - (1.08 - uScan * 1.16)) / 0.05, 2.0)) * step(0.001, uScan) * step(uScan, 0.999);
  col = mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))) * 0.35 + vec3(0.2, 0.22, 0.24), col * 1.2 + vec3(0.02, 0.03, 0.04), uLitC);
  col += vec3(${TEAL}) * band * 0.9 + vec3(${TEAL}) * uGlow * 0.25;
  gl_FragColor = vec4(col, tx.a * uA); }`;
const CLOCK_FRAG = `precision highp float; uniform float uHand, uMark, uA, uHit; varying vec2 vUv;
float sd(vec2 p, vec2 a, vec2 b){ vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
void main(){ vec2 p = (vUv - 0.5) * 2.0; float r = length(p), ang = atan(p.x, p.y); if (ang < 0.0) ang += 6.28318;
  float disc = smoothstep(0.93, 0.9, r), ring = smoothstep(0.035, 0.0, abs(r - 0.86));
  float tk = smoothstep(0.05, 0.02, abs(fract(ang / 6.28318 * 12.0 + 0.5) - 0.5)) * step(0.66, r) * step(r, 0.78);
  float sector = step(ang, uHand) * step(r, 0.62) * 0.22;
  vec2 hd = vec2(sin(uHand), cos(uHand)); float hand = smoothstep(0.05, 0.02, sd(p, vec2(0.0), hd * 0.64));
  vec2 md = vec2(sin(uMark), cos(uMark)) * 0.86; float mk = smoothstep(0.13, 0.09, length(p - md)), mh = exp(-dot(p - md, p - md) * 18.0) * uHit;
  vec3 col = vec3(0.05, 0.085, 0.125) + vec3(${INK}) * (ring * 0.7 + tk * 0.45 + hand) + vec3(${TEAL}) * sector + vec3(${AMBER}) * (mk + mh * 0.8);
  gl_FragColor = vec4(col, max(disc * 0.92, mh) * uA); }`;

export async function create({ canvas, THREE, reduced }) {
  const V3 = THREE.Vector3, rnd = prng(20261129);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(36, 9 / 16, 0.3, 300); scene.add(camera);
  const veilU = { uA: { value: 0 } }, veil = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: veilU,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'precision highp float; uniform float uA; varying vec2 vUv; void main(){ gl_FragColor = vec4(0.043, 0.078, 0.125, smoothstep(0.30, 0.21, vUv.y) * uA); }' }));
  veil.position.z = -1; veil.renderOrder = 999; veil.frustumCulled = false; camera.add(veil);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const camU = { value: new V3() }, unitPlane = keep(new THREE.PlaneGeometry(1, 1));
  const shader = (o) => keep(new THREE.ShaderMaterial(o));
  const solid = (alb, em = [0, 0, 0]) => shader({ vertexShader: WP_VERT, fragmentShader: SOLID_FRAG, transparent: true,
    uniforms: { uCam: camU, uAlb: { value: new V3(...alb) }, uEm: { value: new V3(...em) }, uA: { value: 1 } } });
  const add = (m, order = 0) => { m.renderOrder = order; m.frustumCulled = false; scene.add(m); return m; };

  // the floor: light pools and soft contact shadows are drawn into it
  const fl = { uCam: camU, uLp: { value: Array.from({ length: 8 }, () => new V3(0, 1, 0)) }, uLc: { value: Array.from({ length: 8 }, () => new V3()) },
    uSh: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) }, uCen: { value: new THREE.Vector2() } };
  const floor = add(new THREE.Mesh(keep(new THREE.PlaneGeometry(200, 200)), shader({ vertexShader: WP_VERT, fragmentShader: FLOOR_FRAG, uniforms: fl })), -5);
  floor.rotation.x = -Math.PI / 2;

  // generic thin lines: flat on the floor (static) or facing the camera (updated each frame)
  const lineMat = (col) => shader({ vertexShader: LINE_VERT, fragmentShader: LINE_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uCol: { value: new V3(...col) }, uA: { value: 1 }, uProg: { value: 1 }, uFrom: { value: -1 }, uHead: { value: -9 }, uHeadA: { value: 0 }, uHeadK: { value: 12 } } });
  const lineGeo = (n) => { const g = keep(new THREE.BufferGeometry()), aT = new Float32Array(n * 2), aS = new Float32Array(n * 2), idx = [];
    for (let k = 0; k < n; k++) { aS[k * 2] = -1; aS[k * 2 + 1] = 1; if (k < n - 1) { const a = k * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('aT', new THREE.BufferAttribute(aT, 1)); g.setAttribute('aS', new THREE.BufferAttribute(aS, 1)); g.setIndex(idx); return g; };
  const setT = (g, pts) => { const aT = g.attributes.aT.array; let L = 0; const acc = [0]; for (let k = 1; k < pts.length; k++) { L += pts[k].distanceTo(pts[k - 1]); acc.push(L); }
    for (let k = 0; k < pts.length; k++) aT[k * 2] = aT[k * 2 + 1] = acc[k] / (L || 1); g.attributes.aT.needsUpdate = true; };
  function flatLine(pts, w, col, order = 8) { const g = lineGeo(pts.length), pos = g.attributes.position;
    for (let k = 0; k < pts.length; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)]; let dx = b.x - a.x, dz = b.z - a.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      pos.setXYZ(k * 2, pts[k].x + dz * w, pts[k].y, pts[k].z - dx * w); pos.setXYZ(k * 2 + 1, pts[k].x - dz * w, pts[k].y, pts[k].z + dx * w); }
    setT(g, pts); const m = add(new THREE.Mesh(g, lineMat(col)), order); return { m, u: m.material.uniforms }; }
  const tv = new V3(), vv = new V3();
  function camLine(n, col, order = 9) { const g = lineGeo(n), m = add(new THREE.Mesh(g, lineMat(col)), order); return { m, g, n, u: m.material.uniforms, set: false }; }
  function updCamLine(L, pts, w) { const pos = L.g.attributes.position, n = pts.length;
    for (let k = 0; k < n; k++) { const a = pts[Math.max(0, k - 1)], b = pts[Math.min(n - 1, k + 1)]; tv.subVectors(b, a); vv.subVectors(camera.position, pts[k]); tv.cross(vv).normalize().multiplyScalar(w);
      pos.setXYZ(k * 2, pts[k].x - tv.x, pts[k].y - tv.y, pts[k].z - tv.z); pos.setXYZ(k * 2 + 1, pts[k].x + tv.x, pts[k].y + tv.y, pts[k].z + tv.z); }
    pos.needsUpdate = true; if (!L.set) { setT(L.g, pts); L.set = true; } }
  const bez = (a, c, b, n) => Array.from({ length: n }, (_, k) => { const s = k / (n - 1); return new V3().copy(a).multiplyScalar((1 - s) * (1 - s)).addScaledVector(c, 2 * s * (1 - s)).addScaledVector(b, s * s); });

  // glows (camera-facing, additive)
  const glow = (col, core = 20, halo = 0.5, order = 20) => { const u = { uCol: { value: new V3(...col) }, uA: { value: 0 }, uCore: { value: core }, uH: { value: halo } };
    const m = add(new THREE.Mesh(unitPlane, shader({ vertexShader: UV_VERT, fragmentShader: GLOW_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: u })), order); return { m, u }; };

  // canvas textures: labels, marks, cards
  const tex = (c) => { const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const rrect = (x, X, Y, W, H, R) => { x.beginPath(); x.moveTo(X + R, Y); x.arcTo(X + W, Y, X + W, Y + H, R); x.arcTo(X + W, Y + H, X, Y + H, R); x.arcTo(X, Y + H, X, Y, R); x.arcTo(X, Y, X + W, Y, R); x.closePath(); };
  // lines: [{ text, size (relative), weight, color }]; size 1 = the reference height
  // every label is a pill: navy at 85%, a thin outline in the speaker's colour, Semibold text
  const PILL_FILL = 'rgba(11,20,32,0.85)', OUT_TEAL = '#5fd0c5', OUT_CORAL = '#ff6b5e';
  function pill(x, X, Y, W, H, col) { rrect(x, X, Y, W, H, Math.min(H / 2, 40)); x.fillStyle = PILL_FILL; x.fill(); x.strokeStyle = col; x.lineWidth = 2.4; x.stroke(); }
  const pillMesh = (c) => { const m = add(new THREE.Mesh(unitPlane, keep(new THREE.MeshBasicMaterial({ map: tex(c), transparent: true, depthTest: false, depthWrite: false, opacity: 0 }))), 60); return { m, ar: c.width / c.height, refH: c.height / 64 }; };
  function label(lines, outline = OUT_TEAL) { const S = 64, padX = S * 0.42, padY = S * 0.2, c = document.createElement('canvas'), x = c.getContext('2d');
    const fonts = lines.map((l) => `600 ${Math.round(S * (l.size || 1))}px ${FONT}`); let W = 0, H = padY * 2;
    lines.forEach((l, i) => { x.font = fonts[i]; W = Math.max(W, x.measureText(l.text).width); H += S * (l.size || 1) * 1.2; });
    c.width = Math.ceil(W + padX * 2 + 4); c.height = Math.ceil(H + 4); pill(x, 2, 2, c.width - 4, c.height - 4, outline);
    let y = 2 + padY; x.textAlign = 'center'; x.textBaseline = 'middle';
    lines.forEach((l, i) => { const h = S * (l.size || 1) * 1.2; x.font = fonts[i]; x.fillStyle = l.color || '#f4f1e8'; x.fillText(l.text, c.width / 2, y + h * 0.53); y += h; });
    return pillMesh(c); }
  function markCanvas(kind) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    if (kind === 'instagram') { rrect(x, 14, 14, 100, 100, 30); x.strokeStyle = '#ffffff'; x.lineWidth = 9; x.stroke(); x.beginPath(); x.arc(64, 64, 22, 0, TAU); x.stroke(); x.beginPath(); x.arc(89, 39, 6.5, 0, TAU); x.fillStyle = '#fff'; x.fill(); }
    else if (kind === 'linkedin') { rrect(x, 12, 12, 104, 104, 16); x.fillStyle = '#0A66C2'; x.fill(); x.fillStyle = '#fff'; x.font = `700 70px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillText('in', 66, 92); }
    else { rrect(x, 6, 26, 116, 80, 22); x.fillStyle = '#FF0000'; x.fill(); x.beginPath(); x.moveTo(52, 46); x.lineTo(84, 66); x.lineTo(52, 86); x.closePath(); x.fillStyle = '#fff'; x.fill(); }
    return c; }
  const hashPattern = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d'); const r = prng(77);
    rrect(x, 2, 2, 508, 60, 14); x.strokeStyle = '#fff'; x.lineWidth = 3; x.stroke(); let px = 18; x.fillStyle = '#fff';
    while (px < 494) { const w = 4 + Math.floor(r() * 14), h = 14 + Math.floor(r() * 30); x.fillRect(px, 32 - h / 2, Math.min(w, 494 - px), h); px += w + 4 + Math.floor(r() * 9); } return c; })();
  // a still of this film as posted: hexagonal cells in house colours, a teal light, an amber light, a short caption bar at 76%
  function drawStill(x, X, Y, W, H) { x.save(); rrect(x, X, Y, W, H, W * 0.06); x.clip(); const g = x.createLinearGradient(0, Y, 0, Y + H); g.addColorStop(0, '#12263a'); g.addColorStop(1, '#0b1420'); x.fillStyle = g; x.fillRect(X, Y, W, H);
    const hex = (cx, cy, r, lw, col) => { x.beginPath(); for (let k = 0; k < 6; k++) { const a = (k * 60 + 30) * D2R; x[k ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.62); } x.closePath(); x.strokeStyle = col; x.lineWidth = lw; x.stroke(); x.fillStyle = 'rgba(95,208,197,0.08)'; x.fill(); };
    const u = W / 100; hex(X + 50 * u, Y + H * 0.42, 30 * u, 1.6 * u, '#5fd0c5'); hex(X + 18 * u, Y + H * 0.26, 16 * u, 1.2 * u, 'rgba(95,208,197,0.7)'); hex(X + 84 * u, Y + H * 0.24, 15 * u, 1.2 * u, 'rgba(95,208,197,0.7)'); hex(X + 80 * u, Y + H * 0.58, 13 * u, 1.1 * u, 'rgba(95,208,197,0.55)');
    const dot = (cx, cy, r, col) => { const gg = x.createRadialGradient(cx, cy, 0, cx, cy, r * 2.4); gg.addColorStop(0, col); gg.addColorStop(0.4, col); gg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gg; x.beginPath(); x.arc(cx, cy, r * 2.4, 0, TAU); x.fill(); };
    dot(X + 50 * u, Y + H * 0.42, 5 * u, '#ffc857'); [[38, 0.38], [62, 0.4], [45, 0.5], [18, 0.26], [84, 0.24], [80, 0.58]].forEach(([a, b]) => dot(X + a * u, Y + H * b, 2.4 * u, '#5fd0c5'));
    rrect(x, X + 16 * u, Y + H * 0.76 - 3.5 * u, 68 * u, 7 * u, 3.5 * u); x.fillStyle = 'rgba(244,241,232,0.9)'; x.fill(); x.restore(); }
  function cardCanvas(kind) { const c = document.createElement('canvas'); c.width = 400; c.height = 520; const x = c.getContext('2d'); x.scale(2, 2);
    if (kind === 'still') { c.width = 360; c.height = 640; const y = c.getContext('2d'); drawStill(y, 0, 0, 360, 640); return c; }
    rrect(x, 4, 4, 192, 252, 16); x.fillStyle = kind === 'back' ? '#cfd3d2' : '#ebe7dc'; x.fill(); x.strokeStyle = 'rgba(40,60,80,0.35)'; x.lineWidth = 3; x.stroke();
    const bar = (y, w, col, h = 11) => { rrect(x, 22, y, w, h, h / 2); x.fillStyle = col; x.fill(); };
    if (kind === 'back') { x.save(); rrect(x, 4, 4, 192, 252, 16); x.clip(); x.strokeStyle = 'rgba(60,85,105,0.18)'; x.lineWidth = 3; for (let k = -260; k < 260; k += 16) { x.beginPath(); x.moveTo(k, 0); x.lineTo(k + 260, 260); x.stroke(); } x.restore(); return c; }
    if (kind === 'ok' || kind === 'missing') { bar(30, 150, '#8f9aa5'); bar(56, 128, '#8f9aa5'); bar(82, 140, '#8f9aa5'); bar(108, 90, '#8f9aa5');
      if (kind === 'ok') bar(148, 156, '#ffc857', 16); else { x.setLineDash([10, 8]); rrect(x, 22, 148, 156, 16, 8); x.strokeStyle = '#a0937a'; x.lineWidth = 3; x.stroke(); x.setLineDash([]); }
      bar(184, 156, '#5fd0c5', 16); bar(222, 70, '#8f9aa5'); return c; }
    x.strokeStyle = x.fillStyle = '#28405a'; x.lineWidth = 9;
    x.textAlign = 'center'; x.textBaseline = 'middle';
    if (kind === 'film') { drawStill(x, 34, 22, 132, 216); }
    if (kind === 'file') { x.lineWidth = 6; x.beginPath(); x.moveTo(62, 34); x.lineTo(118, 34); x.lineTo(140, 56); x.lineTo(140, 150); x.lineTo(62, 150); x.closePath(); x.stroke();
      x.beginPath(); x.moveTo(88, 74); x.lineTo(116, 92); x.lineTo(88, 110); x.closePath(); x.fill(); x.font = `600 23px ${FONT}`; x.fillText('recording.mp4', 100, 196); }
    if (kind === 'hash') { x.font = `600 30px ${FONT}`; x.fillText('sha256', 100, 70); x.drawImage(hashPattern, 0, 0, 512, 64, 16, 112, 168, 30); x.drawImage(hashPattern, 0, 0, 512, 64, 16, 150, 168, 30);
      x.strokeStyle = '#2c9c92'; x.lineWidth = 9; x.beginPath(); x.moveTo(78, 212); x.lineTo(96, 228); x.lineTo(126, 196); x.stroke(); }
    if (kind === 'post') { rrect(x, 46, 22, 108, 160, 10); x.lineWidth = 5; x.stroke(); drawStill(x, 52, 28, 96, 148);
      ['instagram', 'linkedin', 'youtube'].forEach((k, j) => { if (k === 'instagram') { x.save(); rrect(x, 36 + j * 46, 196, 36, 36, 9); x.fillStyle = '#1b2633'; x.fill(); x.restore(); } x.drawImage(markCanvas(k), 36 + j * 46, 196, 36, 36); }); }
    return c; }
  const cardTex = Object.fromEntries(['ok', 'missing', 'back', 'still', 'film', 'file', 'hash', 'post'].map((k) => [k, tex(cardCanvas(k))]));
  const card = (front, w = 0.5) => { const u = { uFront: { value: cardTex[front] }, uBack: { value: cardTex.back }, uA: { value: 0 }, uCoral: { value: 0 }, uScan: { value: 0 }, uGlow: { value: 0 }, uFill: { value: 1 }, uLitC: { value: 1 } };
    const m = add(new THREE.Mesh(unitPlane, shader({ vertexShader: UV_VERT, fragmentShader: CARD_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: u })), 30);
    m.scale.set(w, w * 1.3, 1); m.rotation.order = 'YXZ'; return { m, u, w }; };

  // the Agile Cell: a rounded hexagonal platform with a thin glowing outline
  const cellG = new THREE.Group(); scene.add(cellG);
  const hexShape = (r, rot) => { const s = new THREE.Shape(), cr = r * 0.16, P = [];
    for (let i = 0; i < 6; i++) { const a = (i * 60 + rot) * D2R; P.push([Math.cos(a) * r, Math.sin(a) * r]); }
    for (let i = 0; i < 6; i++) { const p = P[i], a = P[(i + 5) % 6], b = P[(i + 1) % 6], k = cr / r * 1.15;
      const s0 = [lerp(p[0], a[0], k), lerp(p[1], a[1], k)], s1 = [lerp(p[0], b[0], k), lerp(p[1], b[1], k)];
      if (i === 0) s.moveTo(...s0); else s.lineTo(...s0); s.quadraticCurveTo(p[0], p[1], ...s1); } s.closePath(); return s; };
  const cellParts = { top: null, rim: null, rim2: null };

  // phones
  const phoneMat = (w, h) => shader({ vertexShader: UV_VERT, fragmentShader: PHONE_FRAG, transparent: true, depthWrite: false,
    uniforms: { uSize: { value: new THREE.Vector2(w, h) }, uLit: { value: 0 }, uA: { value: 0 }, uOut: { value: 0 } } });
  const bodyMat = solid([0.10, 0.15, 0.21]);

  // the posting agent, Buffer, the gate, the clock
  const sphere = keep(new THREE.SphereGeometry(1, 32, 20));
  const agent = add(new THREE.Mesh(sphere, solid([0.2, 0.45, 0.43], [0.18, 0.5, 0.47])), 5), agentGlow = glow(TEAL, 16, 0.6);
  const hubRings = [0.62, 0.42].map((R, i) => add(new THREE.Mesh(keep(new THREE.TorusGeometry(R, i ? 0.012 : 0.02, 6, 96)), shader({ vertexShader: WP_VERT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    fragmentShader: `precision highp float; uniform float uA; varying vec3 vWp; void main(){ gl_FragColor = vec4(vec3(${INK}) * uA, 1.0); }`, uniforms: { uA: { value: 0 } } })), 12));
  const hubDisc = add(new THREE.Mesh(keep(new THREE.CircleGeometry(0.6, 64)), shader({ vertexShader: UV_VERT, transparent: true, depthWrite: false,
    fragmentShader: `precision highp float; uniform float uA, uP; varying vec2 vUv; void main(){ float r = length(vUv - 0.5) * 2.0;
      vec3 c = mix(vec3(0.10, 0.17, 0.24), vec3(0.20, 0.27, 0.32), smoothstep(1.0, 0.0, r)) + vec3(${INK}) * uP * exp(-r * r * 3.0) * 0.6; gl_FragColor = vec4(c, uA * 0.85); }`, uniforms: { uA: { value: 0 }, uP: { value: 0 } } })), 11);
  const hubGlow = glow(INK, 10, 0.35);
  const gateMat = solid([0.28, 0.36, 0.44]), gatePosts = [0, 1, 2].map(() => add(new THREE.Mesh(keep(new THREE.BoxGeometry(1, 1, 1)), gateMat), 6));
  const barMat = keep(new THREE.MeshBasicMaterial({ color: 0xff6b5e, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })), bar = add(new THREE.Mesh(keep(new THREE.BoxGeometry(1, 1, 1)), barMat), 31);
  const coralGlow = glow(CORAL, 6, 0.6, 21), gateFlash = glow(TEAL, 8, 0.5, 21);
  const clockU = { uHand: { value: 0 }, uMark: { value: 120 * D2R }, uA: { value: 0 }, uHit: { value: 0 } };
  const clock = add(new THREE.Mesh(unitPlane, shader({ vertexShader: UV_VERT, fragmentShader: CLOCK_FRAG, transparent: true, depthWrite: false, depthTest: false, uniforms: clockU })), 40);

  // the three checks, each a small row: a tick (or a coral cross) and a word
  function checkRow(text, okay) { const S = 64, c = document.createElement('canvas'), x = c.getContext('2d'); x.font = `600 ${S}px ${FONT}`;
    const tw = x.measureText(text).width, col = okay ? OUT_TEAL : OUT_CORAL, r = S * 0.36; c.width = Math.ceil(S * 0.3 + r * 2 + S * 0.25 + tw + S * 0.42); c.height = Math.ceil(S * 1.42); const cy = c.height / 2, cx = S * 0.3 + r;
    pill(x, 2, 2, c.width - 4, c.height - 4, col); x.lineWidth = 6; x.strokeStyle = col; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.stroke(); x.lineWidth = 7; x.beginPath();
    if (okay) { x.moveTo(cx - r * 0.45, cy + 1); x.lineTo(cx - r * 0.08, cy + r * 0.38); x.lineTo(cx + r * 0.5, cy - r * 0.4); } else { const q = r * 0.42; x.moveTo(cx - q, cy - q); x.lineTo(cx + q, cy + q); x.moveTo(cx + q, cy - q); x.lineTo(cx - q, cy + q); }
    x.stroke(); x.font = `600 ${S}px ${FONT}`; x.fillStyle = okay ? '#f4f1e8' : '#ff6b5e'; x.textBaseline = 'middle'; x.fillText(text, cx + r + S * 0.25, cy + 2);
    return pillMesh(c); }
  const checks = { hash: checkRow('hash', true), apNo: checkRow('approval', false), apOk: checkRow('approval', true), ai: checkRow('AI disclosure', true) };
  // hash strips and the tick
  const hashTex = tex(hashPattern);
  const strips = [INK, TEAL].map((col) => add(new THREE.Mesh(unitPlane, keep(new THREE.MeshBasicMaterial({ map: hashTex, color: new THREE.Color(...col), transparent: true, depthTest: false, depthWrite: false, opacity: 0 }))), 45));
  const tickC = document.createElement('canvas'); tickC.width = tickC.height = 128; { const x = tickC.getContext('2d'); x.strokeStyle = '#5fd0c5'; x.lineWidth = 14; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.arc(64, 64, 54, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(38, 66); x.lineTo(56, 84); x.lineTo(90, 46); x.stroke(); }
  const tick = add(new THREE.Mesh(unitPlane, keep(new THREE.MeshBasicMaterial({ map: tex(tickC), transparent: true, depthTest: false, depthWrite: false, opacity: 0 }))), 46);

  // the cards: two at the gate, four sent out, four records
  const bad = card('missing'), ok = card('ok'), sent = [0, 1, 2, 3].map(() => card('still', 0.6)), recs = ['film', 'file', 'hash', 'post'].map((k) => card(k, 0.72));

  // labels
  const L = {
    agent: label([{ text: 'posting agent' }]), hash: label([{ text: 'hash' }]),
    refuse: label([{ text: 'no approval', color: '#ff6b5e' }], OUT_CORAL),
    buffer: label([{ text: 'Buffer' }, { text: 'paid plan', color: '#c3ccd4' }]),
    when: label([{ text: 'now, or at a set time' }]),
    ch: STORY.channels.map((c) => label([{ text: c.name }])),
    rec: ['film', 'file', 'hash', 'post'].map((s) => label([{ text: s }])),
  };
  const chList = (() => { const S = 64, rowH = S * 1.38, c = document.createElement('canvas'), x = c.getContext('2d'), F = `600 ${S}px ${FONT}`; x.font = F;
    const nw = Math.max(...STORY.channels.map((ch) => x.measureText(ch.name).width)), sw2 = Math.max(...STORY.channels.map((ch) => x.measureText(ch.setting).width));
    const mk = S * 1.0, gap = S * 0.35, padX = S * 0.42, padY = S * 0.22; c.width = Math.ceil(padX * 2 + mk + gap + nw + gap * 1.3 + sw2); c.height = Math.ceil(rowH * 4 + padY * 2);
    pill(x, 2, 2, c.width - 4, c.height - 4, OUT_TEAL); x.textBaseline = 'middle';
    STORY.channels.forEach((ch, i) => { const cy = padY + rowH * (i + 0.5), x0 = padX; x.drawImage(markCanvas(ch.mark), x0, cy - mk / 2, mk, mk);
      x.font = F; x.fillStyle = '#f4f1e8'; x.fillText(ch.name, x0 + mk + gap, cy + 2); x.fillStyle = ch.ai ? '#5fd0c5' : '#d7dde2'; x.fillText(ch.setting, x0 + mk + gap + nw + gap * 1.3, cy + 2); });
    return pillMesh(c); })();
  const marks = STORY.channels.map((c) => add(new THREE.Mesh(unitPlane, keep(new THREE.MeshBasicMaterial({ map: tex(markCanvas(c.mark)), transparent: true, depthTest: false, depthWrite: false, opacity: 0 }))), 55));

  // layout-dependent objects are (re)built when the frame turns
  let layKey = '', lay = null, phones = [], fan = [], back = [], links = [], brackets = [], phoneGlows = [], cellRim = null, cellRim2 = null, cellTop = null;
  const recGlow = glow(TEAL, 6, 0.5, 19);
  function build(key) {
    layKey = key; lay = LAY[key];
    for (const o of [...phones.flatMap((p) => [p.g]), cellTop]) if (o) { scene.remove(o); }
    for (const o of [...fan, ...back, ...links, ...brackets].map((x) => x.m)) scene.remove(o);
    for (const o of [cellRim, cellRim2]) if (o) scene.remove(o.m);
    for (const g of phoneGlows) scene.remove(g.m);
    const C = new V3(lay.cell[0], 0, lay.cell[1]); fl.uCen.value.set(C.x * 0.4, C.z * 0.4 + lay.phones.z * 0.6);
    const shp = hexShape(lay.r, lay.hexRot), eg = keep(new THREE.ExtrudeGeometry(shp, { depth: 0.14, bevelEnabled: false, curveSegments: 6 }));
    eg.rotateX(-Math.PI / 2); cellTop = add(new THREE.Mesh(eg, solid([0.11, 0.19, 0.27])), 1); cellTop.position.copy(C);
    const rimPts = shp.getPoints(10).map((p) => new V3(C.x + p.x, 0.146, C.z - p.y)); rimPts.push(rimPts[0].clone());
    cellRim = flatLine(rimPts, 0.022, TEAL, 7); const inner = shp.getPoints(10).map((p) => new V3(C.x + p.x * 0.9, 0.146, C.z - p.y * 0.9)); inner.push(inner[0].clone());
    cellRim2 = flatLine(inner, 0.008, TEAL, 7);
    const ph = lay.phones, yaw = ph.yaw * D2R, roundRect = new THREE.Shape(); { const w = ph.w / 2, h = ph.h / 2, r = 0.15; roundRect.moveTo(-w + r, -h); roundRect.lineTo(w - r, -h); roundRect.quadraticCurveTo(w, -h, w, -h + r); roundRect.lineTo(w, h - r); roundRect.quadraticCurveTo(w, h, w - r, h); roundRect.lineTo(-w + r, h); roundRect.quadraticCurveTo(-w, h, -w, h - r); roundRect.lineTo(-w, -h + r); roundRect.quadraticCurveTo(-w, -h, -w + r, -h); }
    const bodyGeo = keep(new THREE.ExtrudeGeometry(roundRect, { depth: 0.09, bevelEnabled: false, curveSegments: 5 }));
    phones = ph.xs.map((x) => { const g = new THREE.Group(); g.position.set(x, 0.12, ph.z); g.rotation.y = yaw; scene.add(g);
      const body = new THREE.Mesh(bodyGeo, bodyMat); body.position.set(0, ph.h / 2, -0.1); g.add(body);
      const scr = new THREE.Mesh(unitPlane, phoneMat(ph.w, ph.h)); scr.scale.set(ph.w, ph.h, 1); scr.position.set(0, ph.h / 2, 0.0); scr.renderOrder = 25; g.add(scr);
      const n = new V3(Math.sin(yaw), 0, Math.cos(yaw));
      return { g, scr, x, n, foot: new V3(x, 0.01, ph.z).addScaledVector(n, 0.3), top: new V3(x, 0.12 + ph.h, ph.z), cardAt: new V3(x, 0.12 + ph.h * 0.5, ph.z).addScaledVector(n, 0.06) }; });
    phoneGlows = phones.map(() => glow([0.95, 0.93, 0.86], 2.2, 0.8, 2));
    const hub = new V3(...lay.hub);
    fan = phones.map((p) => { const L2 = camLine(36, INK, 9); const ft = new V3(p.x, 0.14, lay.phones.z).addScaledVector(p.n, 0.12); L2.pts = bez(hub, new V3((hub.x + p.x) / 2, hub.y + 0.7, (hub.z + ft.z) / 2), ft, 36); L2.set = false; return L2; });
    const post = recPos(3), entry = new V3(post.x, 0.15, post.z - 0.45);
    back = phones.map((p, i) => { const a = p.foot, b = entry, mid = new V3(lerp(a.x, b.x, 0.5) + (i - 1.5) * 0.25, 0.02, lerp(a.z, b.z, 0.55));
      const pts = bez(a, mid, b, 48); pts.forEach((q) => { q.y = Math.max(0.02, q.y); const d = Math.hypot(q.x - C.x, q.z - C.z); if (d < lay.r * 0.95) q.y = 0.152; }); return flatLine(pts, 0.016, TEAL, 8); });
    links = [0, 1, 2].map((i) => { const a = recPos(i), b = recPos(i + 1); return flatLine([new V3(a.x + 0.27, 0.153, a.z), new V3(b.x - 0.27, 0.153, b.z)], 0.018, TEAL, 8); });
    brackets = [camLine(8, INK, 9)];
  }
  const recPos = (i) => new V3(lay.row.xs[i], 0.15, lay.row.z);

  const cams = (t) => { const K = lay.cams; let i = 0; while (i < K.length - 2 && t > K[i + 1].t) i++; const a = K[i], b = K[i + 1], k = sstep((t - a.t) / (b.t - a.t));
    return { l: a.l.map((v, j) => lerp(v, b.l[j], k)), d: lerp(a.d, b.d, k), p: lerp(a.p, b.p, k), y: lerp(a.y, b.y, k) }; };
  const fwd = new V3(), right = new V3(), up = new V3(); let H = 1280, tanF = 1;
  const wpp = (p) => Math.max(0.1, fwd.dot(tv.subVectors(p, camera.position))) * 2 * tanF / H;
  const bill = (m) => m.quaternion.copy(camera.quaternion);
  function place(lb, p, px, a, ax = 0, ay = 0) { const s = wpp(p) * px * lb.refH, w = s * lb.ar; bill(lb.m); lb.m.scale.set(w, s, 1);
    lb.m.position.copy(p).addScaledVector(right, -ax * w).addScaledVector(up, -ay * s); lb.m.material.opacity = clamp(a); lb.m.visible = a > 0.003; }
  const placeQuad = (m, p, size, a) => { bill(m); m.scale.set(size, size, 1); m.position.copy(p); m.material.opacity = clamp(a); m.visible = a > 0.003; };
  const setGlow = (g, p, size, a) => { bill(g.m); g.m.position.copy(p); g.m.scale.set(size, size, 1); g.u.uA.value = a; g.m.visible = a > 0.003; };
  const pv = new V3(), qv = new V3();

  function render(tIn, w, h) {
    const t = reduced ? STILL_T : clamp(tIn, 0, meta.seconds), key = h > w ? 'port' : 'land'; if (key !== layKey) build(key);
    H = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = lay.fov; tanF = Math.tan(lay.fov * D2R / 2); camera.updateProjectionMatrix();
    const cm = cams(t), cp = cm.p * D2R, cy = cm.y * D2R, L0 = new V3(...cm.l);
    camera.position.set(L0.x + Math.sin(cy) * Math.cos(cp) * cm.d, L0.y + Math.sin(cp) * cm.d, L0.z + Math.cos(cy) * Math.cos(cp) * cm.d); camera.lookAt(L0); camera.updateMatrixWorld();
    camU.value.copy(camera.position); camera.getWorldDirection(fwd); right.setFromMatrixColumn(camera.matrixWorld, 0); up.setFromMatrixColumn(camera.matrixWorld, 1);
    const intro = seg(t, 0, 0.5), C = new V3(lay.cell[0], 0, lay.cell[1]), hub = new V3(...lay.hub), A = new V3(...lay.agent), S = new V3(...lay.S), G = new V3(...lay.G), P = new V3(...lay.P);
    const lights = fl.uLp.value, lc = fl.uLc.value, sh = fl.uSh.value; for (const c of lc) c.set(0, 0, 0); for (const s of sh) s.w = 0;

    // the cell and the posting agent
    cellTop.material.uniforms.uA.value = 1; cellRim.u.uA.value = 0.9 * intro; cellRim2.u.uA.value = 0.3 * intro;
    const done = seg(t, T.done, T.done + 0.5), agentPulse = 0.5 + 0.5 * Math.exp(-Math.pow((t - T.tick) * 4, 2)) + T.rowAt.reduce((acc, a) => acc + 0.5 * Math.exp(-Math.pow((t - a) * 5, 2)), 0) + 0.6 * Math.exp(-Math.pow((t - T.done - 0.3) * 3, 2));
    const bob = Math.sin(t * 1.6) * 0.03, mv = seg(t, 12.0, 12.8), rcx = (lay.row.xs[1] + lay.row.xs[2]) / 2; agent.position.set(lerp(A.x, rcx, mv), lerp(A.y, 1.75, mv) + bob, lerp(A.z, lay.row.z - 0.7, mv)); agent.scale.setScalar(0.17); agent.material.uniforms.uA.value = intro;
    setGlow(agentGlow, agent.position, 0.85, intro * Math.min(0.85, 0.5 + 0.35 * agentPulse));
    lights[0].set(A.x, 0.9, A.z); lc[0].set(...TEAL).multiplyScalar(0.10 * intro); sh[0].set(agent.position.x, agent.position.z, 0.25, 0.4 * intro * (1 - 0.6 * mv));
    place(L.agent, agent.position.clone().addScaledVector(up, -0.3), 30, intro * (1 - seg(t, 3.3, 4.0)), 0, 0.5);

    // two hash strips slide together and lock: a teal tick
    const hk = seg(t, T.hashIn[0], T.hashIn[1]), hOut = 1 - seg(t, 3.0, 3.6), H0 = new V3(...lay.hash), sw = lay.sw || 1.45, shh = sw / 8;
    const lock = seg(t, T.hashIn[1] - 0.05, T.hashIn[1] + 0.12), gap = lerp(0.2, 0.085, lock);
    strips.forEach((m, i) => { const sgn = i ? 1 : -1; pv.copy(H0).addScaledVector(right, sgn * (1 - hk) * 1.6).addScaledVector(up, -sgn * gap);
      placeQuad(m, pv, 1, 0); m.scale.set(sw, shh, 1); m.visible = false; });
    const tk = backOut((t - T.tick) / 0.35) * hOut; pv.copy(H0).addScaledVector(right, sw / 2 + 0.28);
    tick.visible = false; L.hash.m.visible = false;
    { const b0 = H0.clone().addScaledVector(right, -sw / 2 + 0.1).addScaledVector(up, shh * 1.2), rowH = wpp(b0) * 50, ap = seg(t, T.checks[1], T.checks[1] + 0.2);
      const at = (k) => b0.clone().addScaledVector(up, -k * rowH);
      place(checks.hash, at(0), 30, seg(t, T.checks[0], T.checks[0] + 0.25) * hOut, -0.5, 0);
      place(checks.apNo, at(1), 30, seg(t, T.refuse, T.refuse + 0.15) * (1 - ap) * hOut, -0.5, 0);
      place(checks.apOk, at(1), 30, ap * hOut, -0.5, 0);
      place(checks.ai, at(2), 30, seg(t, T.checks[2], T.checks[2] + 0.2) * hOut, -0.5, 0); }

    // the gate on the cell's edge
    const dir = new V3().subVectors(P, G).setY(0).normalize(), perp = new V3(-dir.z, 0, dir.x), gateA = intro * (1 - 0.6 * seg(t, 4, 5));
    gatePosts.forEach((m, i) => { if (i < 2) { m.position.copy(G).addScaledVector(perp, i ? 0.42 : -0.42).setY(0.5); m.scale.set(0.06, 0.86, 0.06); } else { m.position.copy(G).setY(0.95); m.scale.set(0.9, 0.05, 0.06); }
      m.rotation.y = Math.atan2(perp.x, perp.z) - Math.PI / 2; m.material.uniforms.uA.value = gateA; });
    const refuse = seg(t, T.refuse, T.refuse + 0.12) * (1 - seg(t, 3.3, 4.2));
    bar.position.copy(G).setY(0.55); bar.scale.set(0.82, 0.035, 0.035); bar.rotation.y = gatePosts[2].rotation.y; barMat.opacity = refuse;
    setGlow(coralGlow, G.clone().setY(0.55), 0.9, refuse * 0.4); lights[2].set(G.x, 0.8, G.z); lc[2].set(...CORAL).multiplyScalar(0.12 * refuse);
    const pass = Math.exp(-Math.pow((t - T.okGo[1]) * 5, 2)); setGlow(gateFlash, G.clone().setY(0.6), 1.1, pass * 0.2);

    // the card with no approval line: stopped, coral, pushed aside
    { const out = seg(t, T.badOut, T.badOut + 0.3), stop = G.clone().addScaledVector(dir, -0.36), go = seg(t, T.badOut + 0.2, T.refuse);
      const recoil = Math.sin(clamp((t - T.refuse) / 0.25) * Math.PI) * 0.1, aside = seg(t, 2.05, 2.55);
      pv.copy(S).lerp(stop, go).addScaledVector(dir, -recoil).addScaledVector(perp, -aside * 0.85 * (lay.side || 1)); pv.y = 0.58 + bob * 0.5;
      bad.m.position.copy(pv); bad.m.rotation.set(-0.08, Math.atan2(camera.position.x - pv.x, camera.position.z - pv.z), aside * 0.15);
      bad.m.scale.set(0.5 * out, 0.65 * out, 1); bad.u.uA.value = out * (1 - 0.6 * seg(t, 2.9, 3.6)) * (1 - seg(t, 4.2, 5.0)); bad.u.uCoral.value = seg(t, T.refuse, T.refuse + 0.15);
      if (lay.refuseUp) place(L.refuse, pv.clone().addScaledVector(up, 0.36), 30, refuse, 0, -0.5); else place(L.refuse, pv.clone().setY(0.2), 30, refuse, 0, 0.5); }

    // the complete card passes and rises into Buffer
    { const out = seg(t, T.okOut, T.okOut + 0.3), a = seg(t, T.okGo[0], T.okGo[1]), b = seg(t, T.okPast[0], T.okPast[1]), c = seg(t, T.hubIn[0], T.hubIn[1]);
      const base = S.clone().addScaledVector(perp, 0.55 * (lay.side || 1)); pv.copy(base).lerp(S, seg(t, 1.6, 2.1)).lerp(G, a).lerp(P, b);
      if (c > 0) { pv.lerp(hub, c); pv.y = lerp(0.58, hub.y, Math.pow(c, 0.7)); } else pv.y = 0.58;
      ok.m.position.copy(pv); ok.m.rotation.set(-0.08 - c * 0.4, Math.atan2(camera.position.x - pv.x, camera.position.z - pv.z), 0);
      const s = out * (1 - 0.75 * c); ok.m.scale.set(0.5 * s, 0.65 * s, 1); ok.u.uA.value = out * (1 - seg(t, T.hubIn[1] - 0.15, T.hubIn[1])); ok.u.uGlow.value = pass * 0.6; }

    // Buffer: a hub of two thin rings, with a clock beside it
    const hubA = seg(t, 3.35, 3.75), recv = Math.exp(-Math.pow((t - T.hubIn[1]) * 4, 2)), fanP = Math.exp(-Math.pow((t - T.fly - 0.2) * 3, 2));
    hubRings.forEach((m, i) => { m.position.copy(hub); m.rotation.set(-Math.PI / 2, 0, t * (i ? -0.25 : 0.15)); m.scale.setScalar(1 + recv * 0.12 * (i + 1)); m.material.uniforms.uA.value = hubA * (0.75 + 0.6 * recv + 0.3 * fanP); });
    hubDisc.position.copy(hub).add(new V3(0, -0.01, 0)); hubDisc.rotation.x = -Math.PI / 2; hubDisc.material.uniforms.uA.value = hubA; hubDisc.material.uniforms.uP.value = recv + fanP * 0.6;
    setGlow(hubGlow, hub, 0.8, hubA * Math.min(0.5, 0.15 + 0.4 * recv + 0.25 * fanP));
    lights[1].set(hub.x, 1.6, hub.z); lc[1].set(...INK).multiplyScalar(hubA * (0.05 + 0.08 * recv)); sh[1].set(hub.x, hub.z, 0.6, 0.35 * hubA);
    place(L.buffer, hub.clone().addScaledVector(up, -0.5), 30, (t < 3.6 ? 0 : seg(t, 3.6, 3.85)) * (1 - seg(t, 12, 12.6)), 0, 0.5);
    const ck = backOut((t - T.clock[0]) / 0.5), hand = lerp(0, 120 * D2R, seg(t, T.sweep[0], T.sweep[1])), hit = seg(t, T.sched - 0.15, T.sched + 0.1);
    clockU.uHand.value = hand; clockU.uHit.value = hit * (0.6 + 0.4 * Math.exp(-Math.pow((t - T.sched) * 3, 2)));
    clockU.uA.value = clamp((t - T.clock[0]) * 3) * (1 - 0.75 * seg(t, 12, 12.8)); placeQuad(clock, new V3(...lay.clock), 0.95 * Math.max(0.001, ck), 1); clock.visible = t > T.clock[0];

    // the four phones rise, the lines fan out, the drafts land face down, flip and are read back
    const pts = [];
    phones.forEach((p, i) => { const up0 = seg(t, T.phonesUp + i * 0.12, T.phonesUp + 0.7 + i * 0.12), ch = STORY.channels[i];
      p.g.scale.set(1, Math.max(0.001, up0), 1); p.g.visible = up0 > 0.001; p.g.children[0].material.uniforms.uA.value = up0;
      const lit = Math.max(seg(t, T.now, T.now + 0.3) * (1 - 0.85 * seg(t, T.now + 0.45, T.now + 1.0)), seg(t, T.sched + i * 0.04, T.sched + 0.35 + i * 0.04)), flash = Math.exp(-Math.pow((t - T.now - 0.15) * 4, 2)) + Math.exp(-Math.pow((t - T.sched - 0.15) * 4, 2));
      const su = p.scr.material.uniforms; su.uA.value = up0; su.uLit.value = lit * (0.92 + 0.08 * Math.sin(t * 2 + i)); su.uOut.value = lit + flash;
      setGlow(phoneGlows[i], p.cardAt.clone().addScaledVector(p.n, -0.25), 2.3, Math.min(0.14, lit * 0.07 + flash * 0.12));
      lights[4 + i].set(p.x + p.n.x * 0.9, 1.25, lay.phones.z + p.n.z * 0.9); lc[4 + i].set(0.95, 0.93, 0.86).multiplyScalar(lit * 0.2 + flash * 0.1 + up0 * 0.012);
      sh[2 + i].set(p.x, lay.phones.z + 0.05, 0.55, 0.45 * up0);
      // the fan line
      const fl0 = seg(t, T.fan + i * 0.08, T.fan + 0.75 + i * 0.08), F = fan[i]; updCamLine(F, F.pts, 0.016);
      F.u.uProg.value = fl0; F.u.uA.value = (0.5 + 0.3 * lit) * (1 - 0.55 * seg(t, 12, 13)); F.u.uHead.value = fl0; F.u.uHeadA.value = fl0 * (1 - fl0) * 4 * 0.8;
      // the draft
      const s0 = T.fly + i * 0.13, k = seg(t, s0, s0 + 1.05), fk = seg(t, T.flip + i * 0.15, T.flip + 0.7 + i * 0.15), rk = clamp((t - T.read - i * 0.12) / 0.9);
      const sc = sent[i]; if (k > 0) { const e = Math.min(F.pts.length - 1, k * (F.pts.length - 1)), j = Math.floor(e), f = e - j; pv.copy(F.pts[j]).lerp(F.pts[Math.min(F.pts.length - 1, j + 1)], f);
        pv.lerp(p.cardAt, seg(k, 0.7, 1)); }
      sc.m.position.copy(pv); const yaw = lay.phones.yaw * D2R; sc.m.rotation.set(Math.sin(k * Math.PI) * -0.5, yaw + Math.PI * (1 - fk) + Math.sin(fk * Math.PI) * 0.0, 0);
      const s = lerp(0.35, 1, seg(k, 0.4, 1)); sc.m.scale.set(0.8 * s, 1.42 * s, 1); sc.u.uLitC.value = lit; sc.m.position.addScaledVector(p.n, Math.sin(fk * Math.PI) * 0.25);
      sc.u.uA.value = clamp(k * 6) * up0; sc.u.uScan.value = rk; sc.u.uGlow.value = Math.exp(-Math.pow((t - T.read - i * 0.12 - 1.0) * 5, 2)) * 0.8;
      // the mark and the label
      const ta = seg(t, T.phonesUp + 0.5 + i * 0.12, T.phonesUp + 1.0 + i * 0.12);
      const u1 = wpp(p.top), mp = p.top.clone().addScaledVector(up, u1 * 30); p.labAt = mp.clone().addScaledVector(up, u1 * 30); p.u1 = u1;
      placeQuad(marks[i], mp, u1 * 40, ta); L.ch[i].m.visible = false;
      pts.push(p.top);
    });
    { const a = seg(t, T.phonesUp + 0.7, T.phonesUp + 1.3) * (1 - seg(t, 12.0, 12.5)), q = phones[1].labAt.clone().lerp(phones[2].labAt, 0.5).addScaledVector(up, phones[1].u1 * 6);
      place(chList, q, lay.listPx || 30, a, 0, -0.5); }
    { const k = seg(t, T.clock[0] + 0.1, T.clock[0] + 0.5) * (1 - seg(t, 12.0, 12.5)), cpos = new V3(...lay.clock);
      if (lay.whenLeft) place(L.when, cpos.clone().addScaledVector(right, -0.6), 30, k, 0.5, 0); else place(L.when, cpos.clone().addScaledVector(up, -0.6), 30, k, 0, 0.5);
      brackets[0].m.visible = false; }
    // (the single label over all four is now the line by the clock)
    { const k = seg(t, T.now - 0.1, T.now + 0.3), lift = phones[0].u1 * 4.65 * (lay.labPx || 24);
      const p0 = phones[0].labAt.clone().addScaledVector(right, -0.4).addScaledVector(up, lift), p1 = phones[3].labAt.clone().addScaledVector(right, 0.4).addScaledVector(up, lift);
      const bp = [p0.clone().addScaledVector(up, -0.1), p0]; for (let q = 1; q <= 4; q++) bp.push(p0.clone().lerp(p1, q / 5)); bp.push(p1, p1.clone().addScaledVector(up, -0.1));
      updCamLine(brackets[0], bp, 0.01); brackets[0].u.uA.value = k * 0.6; brackets[0].u.uProg.value = 1;
      brackets[0].m.visible = false; }

    // every step a file: the links run back to the table and four records link up in one row
    phones.forEach((p, i) => { const k = seg(t, T.back[0] + i * 0.1, T.back[1] - 0.3 + i * 0.1), B = back[i];
      B.u.uProg.value = k; B.u.uA.value = 0.55 * k * (1 - 0.4 * done); B.u.uHead.value = k; B.u.uHeadA.value = clamp(k * (1 - k) * 4) * 1.1 + done * 0.0; B.u.uHeadK.value = 10; });
    recs.forEach((r, i) => { const at = T.rowAt[i], k = backOut((t - at + 0.3) / 0.4), a = clamp((t - at + 0.3) * 6), q = recPos(i), fill = seg(t, at - 0.25, at + 0.1);
      const hop = Math.sin(clamp((t - at + 0.1) / 0.5) * Math.PI) * 0.12;
      r.m.position.set(q.x, 0.15 + 0.5 * Math.max(0, k) + hop, q.z); r.m.rotation.set(-0.22, Math.atan2(camera.position.x - q.x, camera.position.z - q.z) * 0.6 + lay.phones.yaw * D2R * 0.4, 0);
      r.m.scale.set(0.72 * Math.max(0.001, k), 0.936 * Math.max(0.001, k), 1); r.u.uA.value = a; r.u.uFill.value = fill;
      r.u.uGlow.value = 0.9 * Math.exp(-Math.pow((t - at - 0.3) * 4, 2)) + done * 0.35;
      place(L.rec[i], new V3(q.x, 1.25, q.z), 30, seg(t, at - 0.05, at + 0.2), 0, -0.5); });
    links.forEach((Lk, i) => { const k = seg(t, T.rowAt[i + 1] - 0.35, T.rowAt[i + 1]); Lk.u.uProg.value = k; Lk.u.uA.value = 0.9 * k; Lk.u.uHead.value = lerp(-1, 2, seg(t, T.done, T.done + 0.6)); Lk.u.uHeadA.value = done; });
    const rc = recPos(1).lerp(recPos(2), 0.5); setGlow(recGlow, rc.clone().setY(0.3), 1.6, Math.min(0.12, done * 0.1 + seg(t, 12.5, 14) * 0.03));
    lights[3].set(rc.x, 1.4, rc.z); lc[3].set(...TEAL).multiplyScalar(0.05 * seg(t, 12.5, 14) + 0.08 * done);
    cellRim.u.uA.value = intro * (0.9 + 0.5 * done); cellRim.u.uHead.value = lerp(-0.2, 1.2, seg(t, T.done, T.done + 1.2)); cellRim.u.uHeadA.value = done * (1 - seg(t, T.done + 1.0, T.done + 1.3)); cellRim.u.uHeadK.value = 6;

    veilU.uA.value = key === 'port' ? seg(t, 12.0, 12.8) : 0; veil.visible = veilU.uA.value > 0.001;
    { const vh = 2 * tanF * 1.02; veil.scale.set(vh * camera.aspect * 1.02, vh, 1); }
    renderer.render(scene, camera);
  }

  function dispose() { veil.geometry.dispose(); veil.material.dispose(); for (const d of disposables) d.dispose && d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
