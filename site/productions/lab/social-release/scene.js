// The release: a tablet on the cell's table draws the film from code into a picture, with no server anywhere. Dinis
// (the amber light) steps round to the viewer's side, watches it through, and the download leaves as a sealed SG/Send
// capsule that arcs out of the cell and back; an amber tick lands on it. The producer agent (teal) then checks it with
// four gauges, lays out a contact sheet, seals it in a vault and prints its hash.
// Composed for 720x1280 first; 1280x720 frames the same cell wider. Three blocks of the social-posting film use it by
// time span: 0 to 6 s, 6 to 15 s, 15 to 21 s. A lab scene component (see ../harness.js). render(t) is a pure function
// of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-release',
  title: 'Drawn, released, sealed',
  beat: 'The film is drawn on the iPad, the download is the approval and travels through SG/Send, and the producer agent checks it and seals it with its hash.',
  seconds: 21,
  sources: [
    { title: 'How we publish: facts from the posting agent', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/facts.md' },
    { title: 'How we publish: direction', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/direction.md' },
  ],
};

// The story, in one object shaped like c.motion's "handoff" block.
export const STORY = {
  actors: [
    { id: 'dinis', label: 'Dinis', role: 'person', note: 'maker, then the person releasing it, watching as a viewer would' },
    { id: 'ipad', label: "Dinis's iPad", role: 'file', note: 'draws the film from code, frame by frame; no server' },
    { id: 'mp4', label: 'recording.mp4', role: 'file', note: 'the finished film, downloaded' },
    { id: 'sgsend', label: 'SG/Send, encrypted', role: 'file', note: 'our own encrypted transfer' },
    { id: 'producer', label: 'producer agent', role: 'agent', note: 'checks its streams, length, sound and silences; seals it' },
  ],
  links: [
    { from: 'ipad', to: 'mp4', label: 'drawn on the device' },
    { from: 'dinis', to: 'mp4', label: 'download = approval' },
    { from: 'mp4', to: 'sgsend', label: 'sent, encrypted' },
    { from: 'producer', to: 'mp4', label: 'checked, then sealed in a vault' },
  ],
  carry: 'recording.mp4',
  checks: ['streams', 'length', 'sound', 'silences'],
  hash: 'sha256 6ae5a3b4...',
  end: 'sealed in the vault, with its hash',
};

const TAU = Math.PI * 2, FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', MONO = 'ui-monospace, Menlo, Consolas, monospace';
const AMBER = [1.0, 0.784, 0.341], VIEWER = [1.0, 0.88, 0.6], TEAL = [0.373, 0.816, 0.773], INK = [0.957, 0.945, 0.91];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const win = (t, a, b) => sstep((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const css = (c, a = 1) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Times (seconds from the scene's start).
const T = {
  viewer: 6.0, walk: [6.2, 8.0], flip: [7.1, 8.1], watch: [8.0, 9.4], slide: [9.4, 10.1], fold: [10.1, 10.6], fly: [10.6, 12.4], open: [12.4, 12.85], tick: 12.6,
  agent: [15.0, 15.9], gauges: [15.8, 16.3, 16.8, 17.3], sheet: [17.9, 18.8], vault: [18.8, 19.7], hash: [19.8, 20.6],
};
// Places in the cell (y up; the camera looks from +x, +y, +z).
const TOP = 0.3, TABLE = 0.4, PAD = [0, -0.4], CARD = [0.15, 1.08], ORBIT = 1.8, HOVER = 1.0, SEATS = [[-3.3, 1.0], [-1.6, -3.0], [2.9, -2.3], [3.1, 1.7]];
const CODE = ['function frame(t) {', '  floor(grid);', '  cell(hexagon);', '  agents(teal, 3);', '  light(amber);', '  glow(t);', '  return picture;', '}'];
const SHAPE_OF = [-1, 0, 1, 2, 3, 4, -1, -1], LINE_AT = (i) => 0.3 + i * 0.52;

// Camera keys: target, radius that must fit, azimuth in degrees.
const CAM = [
  { t: 0, p: [-0.55, 0.65, 0.05], r: 1.85, az: 36 },
  { t: 4.6, p: [-0.4, 0.65, 0.0], r: 2.2, az: 40 },
  { t: 7.6, p: [0.25, 0.65, -0.55], r: 2.9, az: 46 },
  { t: 10.0, p: [0.1, 0.6, 0.4], r: 3.0, az: 46 },
  { t: 11.2, p: [-1.3, 1.2, -1.2], r: 5.0, az: 44 },
  { t: 12.3, p: [-0.6, 0.9, -0.3], r: 4.2, az: 44 },
  { t: 13.2, p: [0.15, 0.6, 0.7], r: 2.6, az: 46 },
  { t: 16.0, p: [0.0, 0.75, 0.95], r: 2.4, az: 48 },
  { t: 21, p: [-0.3, 0.75, 1.0], r: 2.6, az: 52 },
];
function camAt(t) {
  let i = 0; while (i < CAM.length - 2 && t > CAM[i + 1].t) i++;
  const a = CAM[i], b = CAM[i + 1], k = sstep((t - a.t) / (b.t - a.t));
  return { p: mix3(a.p, b.p, k), r: lerp(a.r, b.r, k), az: lerp(a.az, b.az, k) };
}

// The capsule's loop: out of the cell over the far edge and back by another way.
function flyAt(s) {
  const e = Math.sin(Math.PI * s), out = e * e, side = Math.sin(TAU * s) * 0.5;
  return [CARD[0] - 5.4 * out + 4.2 * side, TABLE + 0.35 + 2.2 * e, CARD[1] - 6.2 * out - 4.0 * side];
}

// The little picture the tablet draws (the cell itself, drawn small). el[i] = [wire, fill], k animates.
function drawPic(g, x, y, w, h, el, k) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const sky = g.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, '#22476b'); sky.addColorStop(1, '#2d5a82'); g.fillStyle = sky; g.fillRect(x, y, w, h);
  const hz = y + h * 0.36, cx = x + w * 0.5, cy = y + h * 0.66, rx = w * 0.33, ry = h * 0.2;
  // floor grid
  const [gw, gf] = el[0];
  if (gf > 0) { g.fillStyle = `rgba(40,78,112,${gf})`; g.fillRect(x, hz, w, h); }
  g.strokeStyle = `rgba(95,208,197,${0.6 * gw})`; g.lineWidth = Math.max(1, w / 400);
  for (let i = -8; i <= 8; i++) { const q = clamp(gw * 1.6 - Math.abs(i) / 10); if (q <= 0) continue; g.beginPath(); g.moveTo(cx + i * w * 0.02, hz); g.lineTo(cx + i * w * 0.02 + (i * w * 0.14 - i * w * 0.02) * q, hz + (h - (hz - y)) * q); g.stroke(); }
  for (let j = 1; j < 6; j++) { const yy = hz + (h - (hz - y)) * Math.pow(j / 6, 1.8); g.globalAlpha = clamp(gw * 2 - j * 0.25); g.beginPath(); g.moveTo(x, yy); g.lineTo(x + w, yy); g.stroke(); }
  g.globalAlpha = 1;
  // the hexagon
  const [hw, hf] = el[1], hx = (a) => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  if (hw > 0) {
    g.beginPath(); for (let i = 0; i <= 6; i++) { const [px, py] = hx(i * TAU / 6); i ? g.lineTo(px, py) : g.moveTo(px, py); }
    if (hf > 0) { g.fillStyle = `rgba(62,112,150,${hf})`; g.fill(); }
    const per = 6 * rx * 1.1; g.setLineDash([per * hw, per]); g.strokeStyle = css(TEAL, 0.9); g.lineWidth = Math.max(1.5, w / 220); g.stroke(); g.setLineDash([]);
  }
  // three teal agents and the amber light
  const dots = [[-0.45, -0.1, 0.045, TEAL, 2], [0.42, -0.25, 0.045, TEAL, 2], [0.1, 0.45, 0.045, TEAL, 2], [-0.05, -0.05, 0.075, AMBER, 3]];
  dots.forEach(([dx, dy, r, c, e], i) => {
    const [dw, df] = el[e], px = cx + dx * rx, py = cy + dy * ry - h * 0.05 - Math.sin(k * 2 + i * 1.7) * h * 0.012, R = r * w;
    if (dw <= 0) return;
    if (el[4][1] > 0) { const gr = g.createRadialGradient(px, py, 0, px, py, R * 4); gr.addColorStop(0, css(c, 0.5 * el[4][1])); gr.addColorStop(1, css(c, 0)); g.fillStyle = gr; g.fillRect(px - R * 4, py - R * 4, R * 8, R * 8); }
    g.beginPath(); g.arc(px, py, R, -Math.PI / 2, -Math.PI / 2 + TAU * dw); g.strokeStyle = css(c, 0.95); g.lineWidth = Math.max(1.2, w / 300); g.stroke();
    if (df > 0) { g.beginPath(); g.arc(px, py, R, 0, TAU); g.fillStyle = css(c, df); g.fill(); }
  });
  g.restore();
}

export async function create({ canvas, THREE, reduced }) {
  const V3 = THREE.Vector3, rnd = prng(20261129);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 9 / 16, 0.3, 200); scene.add(camera);
  const bin = [], keep = (x) => { bin.push(x); return x; };
  const tex = (c) => { const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const cnv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };

  // ---- light: every surface is lit by the lights themselves (Dinis, the agents, the capsule) ----
  const NL = 7, shared = { uLp: { value: Array.from({ length: NL }, () => new V3()) }, uLc: { value: Array.from({ length: NL }, () => new V3()) }, uCam: { value: new V3() }, uHit: { value: new THREE.Vector3() } };
  const LIT_V = 'varying vec3 vWp; void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vWp = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }';
  const LIGHTS = `vec3 lightAt(vec3 p, vec3 n){ vec3 lit = vec3(0.0); for (int i = 0; i < ${NL}; i++) { vec3 d = uLp[i] - p; float a = 1.0 / (1.0 + dot(d, d) * 0.55); lit += uLc[i] * a * (0.35 + 0.65 * max(dot(n, normalize(d)), 0.0)); } return lit; }`;
  const FOG = 'float fd = length(vWp.xz - vec2(0.0, -0.3)); col = mix(col, vec3(0.043, 0.078, 0.125), smoothstep(7.0, 20.0, fd));';
  const litMat = (alb, opts = {}) => keep(new THREE.ShaderMaterial({ vertexShader: LIT_V, uniforms: { ...shared, uAlb: { value: new V3(...alb) }, uRim: { value: opts.rim || 0 } },
    fragmentShader: `precision highp float; uniform vec3 uLp[${NL}]; uniform vec3 uLc[${NL}]; uniform vec3 uCam; uniform vec3 uAlb; uniform float uRim; varying vec3 vWp; ${LIGHTS}
      void main(){ vec3 n = normalize(cross(dFdx(vWp), dFdy(vWp))); vec3 V = normalize(uCam - vWp); if (dot(n, V) < 0.0) n = -n;
        vec3 col = uAlb * (vec3(0.30, 0.36, 0.45) * (0.55 + 0.45 * n.y) + lightAt(vWp, n) * 1.1);
        col += uRim * vec3(0.55, 0.62, 0.66) * pow(1.0 - abs(n.y), 3.0) * 0.25; ${FOG} col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0; gl_FragColor = vec4(col, 1.0); }` }));

  // the floor: deep navy, a faint grid that fades away from the cell, pools of light
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(120, 120)), keep(new THREE.ShaderMaterial({ vertexShader: LIT_V, uniforms: shared,
    fragmentShader: `precision highp float; uniform vec3 uLp[${NL}]; uniform vec3 uLc[${NL}]; varying vec3 vWp; ${LIGHTS}
      void main(){ float r = length(vWp.xz); vec3 col = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(3.0, 16.0, r));
        vec2 g = abs(fract(vWp.xz * 0.5) - 0.5); float line = smoothstep(0.02, 0.0, min(g.x, g.y)) * (1.0 - smoothstep(5.0, 14.0, r));
        col += vec3(0.37, 0.82, 0.77) * line * 0.05; col += lightAt(vWp, vec3(0.0, 1.0, 0.0)) * 0.12; ${FOG} col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 160.0; gl_FragColor = vec4(col, 1.0); }` })));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);

  // the Agile Cell: a rounded hexagonal platform with a thin glowing outline
  const roundPoly = (pts, f) => { const s = new THREE.Shape(), n = pts.length, L = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], c = pts[(i + 2) % n], p0 = L(a, b, f), p1 = L(b, a, f), p2 = L(b, c, f);
      if (!i) s.moveTo(...p0); s.lineTo(...p1); s.quadraticCurveTo(b[0], b[1], ...p2); } return s; };
  const HEX_R = 5.0, hexPts = Array.from({ length: 6 }, (_, i) => [HEX_R * Math.cos(i * TAU / 6 + TAU / 12), HEX_R * Math.sin(i * TAU / 6 + TAU / 12)]);
  const hexShape = roundPoly(hexPts, 0.16);
  const flat = (shape, depth, y, mat) => { const g = keep(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 10 })); g.rotateX(-Math.PI / 2); g.translate(0, y, 0); const m = new THREE.Mesh(g, mat); scene.add(m); return m; };
  flat(hexShape, TOP, 0, litMat([0.16, 0.25, 0.35]));
  // the outline: a ribbon on the rim, a narrow bright core and a wide faint glow; it brightens where the capsule crosses
  const rim = hexShape.getSpacedPoints(240), rimPos = [], rimV = [], rimIdx = [];
  rim.forEach((p, i) => { const q = rim[(i + 1) % rim.length], o = rim[(i + rim.length - 1) % rim.length], tx = q.x - o.x, ty = q.y - o.y, l = Math.hypot(tx, ty) || 1, nx = ty / l, ny = -tx / l;
    for (const s of [-1, 1]) { rimPos.push(p.x + nx * 0.22 * s, TOP + 0.004, -(p.y + ny * 0.22 * s)); rimV.push(s); }
    if (i < rim.length - 1) { const a = i * 2; rimIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } });
  const rimG = keep(new THREE.BufferGeometry()); rimG.setAttribute('position', new THREE.Float32BufferAttribute(rimPos, 3)); rimG.setAttribute('aV', new THREE.Float32BufferAttribute(rimV, 1)); rimG.setIndex(rimIdx);
  const rimMesh = new THREE.Mesh(rimG, keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: shared,
    vertexShader: 'attribute float aV; varying float vV; varying vec3 vWp; void main(){ vV = aV; vWp = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; uniform vec3 uHit; varying float vV; varying vec3 vWp;
      void main(){ float hit = uHit.z * exp(-dot(vWp.xz - uHit.xy, vWp.xz - uHit.xy) * 0.35);
        float a = exp(-vV * vV * 60.0) * (0.9 + 1.4 * hit) + exp(-vV * vV * 4.0) * (0.18 + 0.7 * hit);
        gl_FragColor = vec4(mix(vec3(0.373, 0.816, 0.773), vec3(1.0, 0.92, 0.7), hit * 0.6) * a, 1.0); }` })));
  rimMesh.renderOrder = 2; scene.add(rimMesh);

  // the table and the tablet on it
  const rrect = (w, d, r) => { const s = new THREE.Shape(), x = -w / 2, y = -d / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
    s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const table = flat(rrect(5.0, 3.5, 0.35), TABLE - TOP, TOP, litMat([0.22, 0.29, 0.37])); table.position.z = 0.25;
  const PW = 2.3, PD = 1.56, padTop = TABLE + 0.06;
  const padG = new THREE.Group(); padG.position.set(PAD[0], 0, PAD[1]); scene.add(padG);
  const pad = flat(rrect(PW, PD, 0.14), 0.06, TABLE, litMat([0.09, 0.11, 0.14], { rim: 1 })); scene.remove(pad); padG.add(pad);
  const [scC, scG] = cnv(768, 500), screenTex = tex(scC);
  const screen = new THREE.Mesh(keep(new THREE.PlaneGeometry(PW - 0.14, PD - 0.14)), keep(new THREE.MeshBasicMaterial({ map: screenTex, color: 0xffffff })));
  screen.rotation.x = -Math.PI / 2; screen.position.set(0, padTop + 0.002, 0); padG.add(screen);

  // glows (sprites) and soft shadows
  const [gc, gg] = cnv(128, 128); { const r = gg.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.18, 'rgba(255,255,255,0.45)'); r.addColorStop(0.5, 'rgba(255,255,255,0.1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); gg.fillStyle = r; gg.fillRect(0, 0, 128, 128); }
  const glowTex = tex(gc);
  const glow = (c, s) => { const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(...c), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    m.scale.setScalar(s); m.renderOrder = 10; scene.add(m); return m; };
  const [sc, sg] = cnv(128, 128); { const r = sg.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); sg.fillStyle = r; sg.fillRect(0, 0, 128, 128); }
  const shadowMat = keep(new THREE.MeshBasicMaterial({ map: tex(sc), transparent: true, depthWrite: false })), unitPlane = keep(new THREE.PlaneGeometry(1, 1));
  const shadow = (w, d, x, y, z) => { const m = new THREE.Mesh(unitPlane, shadowMat); m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.set(x, y, z); scene.add(m); return m; };
  shadow(PW * 1.5, PD * 1.6, PAD[0], TABLE + 0.003, PAD[1] + 0.05);

  // the lights: Dinis (larger, amber) and the agents (small, teal)
  const orbGeo = keep(new THREE.SphereGeometry(1, 32, 20));
  const orb = (c, r) => { const u = { uCol: { value: new V3(...c) } };
    const m = new THREE.Mesh(orbGeo, keep(new THREE.ShaderMaterial({ uniforms: u,
      vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'precision highp float; uniform vec3 uCol; varying vec3 vN; varying vec3 vV; void main(){ float f = max(dot(normalize(vN), normalize(vV)), 0.0); vec3 col = mix(uCol * 0.85, vec3(1.0, 0.98, 0.94), pow(f, 3.0) * 0.75) + uCol * pow(1.0 - f, 2.0) * 0.4; gl_FragColor = vec4(col, 1.0); }' })));
    m.scale.setScalar(r); scene.add(m); return { m, u, g: glow(c, r * 7) }; };
  const dinis = orb(AMBER, 0.22), agents = SEATS.map(() => orb(TEAL, 0.15)), producer = agents[3];

  // the file card, the capsule, the tick
  const [cardC, cg] = cnv(256, 352);
  cg.fillStyle = '#ebe7dc'; cg.beginPath(); cg.roundRect(4, 4, 248, 344, 18); cg.fill();
  cg.fillStyle = '#1b2c3e'; cg.beginPath(); cg.roundRect(28, 30, 200, 128, 8); cg.fill();
  cg.fillStyle = '#ebe7dc'; for (let i = 0; i < 9; i++) { cg.fillRect(36 + i * 21.5, 36, 10, 10); cg.fillRect(36 + i * 21.5, 142, 10, 10); }
  cg.fillStyle = css(INK); cg.beginPath(); cg.moveTo(112, 72); cg.lineTo(150, 94); cg.lineTo(112, 116); cg.fill();
  cg.fillStyle = '#9aa3ab'; [0.85, 0.6, 0.72, 0.4].forEach((k, i) => cg.fillRect(28, 192 + i * 34, 200 * k, 12));
  const CW = 0.62, CD = 0.86, card = new THREE.Mesh(unitPlane, keep(new THREE.MeshBasicMaterial({ map: tex(cardC), transparent: true, color: 0xe8e8e8 })));
  card.rotation.x = -Math.PI / 2; card.scale.set(CW, CD, 1); scene.add(card);
  const cardShadow = shadow(CW * 1.6, CD * 1.5, 0, TABLE + 0.002, 0);
  const capsule = new THREE.Mesh(keep(new THREE.CapsuleGeometry(0.27, 0.58, 8, 20)), litMat([0.9, 0.88, 0.82]));
  capsule.rotation.z = Math.PI / 2; scene.add(capsule);
  const capBand = new THREE.Mesh(keep(new THREE.TorusGeometry(0.276, 0.03, 8, 40)), keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...TEAL) })));
  capBand.rotation.y = Math.PI / 2; capsule.add(capBand); capBand.rotation.set(0, Math.PI / 2, 0); capBand.position.set(0, 0, 0);
  const capGlow = glow(INK, 1.4);
  const tickShape = new THREE.Shape(); tickShape.moveTo(-0.22, 0.02); tickShape.lineTo(-0.07, -0.13); tickShape.lineTo(0.24, 0.18); tickShape.lineTo(0.19, 0.23); tickShape.lineTo(-0.07, -0.03); tickShape.lineTo(-0.17, 0.07); tickShape.closePath();
  const tickGeo = keep(new THREE.ExtrudeGeometry(tickShape, { depth: 0.03, bevelEnabled: false })); tickGeo.rotateX(-Math.PI / 2);
  const tick = new THREE.Mesh(tickGeo, keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...AMBER) }))); scene.add(tick);
  const ringMat = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...AMBER), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  const ring = new THREE.Mesh(keep(new THREE.RingGeometry(0.92, 1, 64)), ringMat); ring.rotation.x = -Math.PI / 2; scene.add(ring);

  // the trail of the capsule
  const TN = 120, trailPos = new Float32Array(TN * 3), trailCol = new Float32Array(TN * 3);
  const trailG = keep(new THREE.BufferGeometry()); trailG.setAttribute('position', new THREE.BufferAttribute(trailPos, 3)); trailG.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
  const trail = new THREE.Line(trailG, keep(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  trail.frustumCulled = false; scene.add(trail);
  const beads = new THREE.Points(trailG, keep(new THREE.PointsMaterial({ map: glowTex, size: 0.32, sizeAttenuation: true, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
  beads.frustumCulled = false; beads.renderOrder = 11; scene.add(beads);
  const dropG = keep(new THREE.BufferGeometry()); dropG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  const drop = new THREE.LineSegments(dropG, keep(new THREE.LineDashedMaterial({ color: 0x5fd0c5, dashSize: 0.06, gapSize: 0.06, transparent: true, opacity: 0.5 }))); drop.frustumCulled = false; scene.add(drop);

  // Dinis's gaze on the screen: as the maker, then as a viewer
  const gazeG = keep(new THREE.BufferGeometry()); gazeG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
  const gaze = new THREE.LineSegments(gazeG, keep(new THREE.LineDashedMaterial({ color: 0xffc857, dashSize: 0.05, gapSize: 0.05, transparent: true, depthWrite: false }))); gaze.frustumCulled = false; scene.add(gaze);

  // the contact sheet: five frames of the film on small cards
  const [shC, shG] = cnv(5 * 160, 104);
  for (let i = 0; i < 5; i++) { shG.fillStyle = '#ebe7dc'; shG.fillRect(i * 160, 0, 160, 104); drawPic(shG, i * 160 + 6, 6, 148, 92, [[1, 1], [1, 1], [1, 1], [1, 1], [1, 1]], i * 1.3); }
  const sheetTex = tex(shC), thumbs = [];
  for (let i = 0; i < 5; i++) { const g = keep(new THREE.PlaneGeometry(0.4, 0.26)), uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 5);
    const m = new THREE.Mesh(g, keep(new THREE.MeshBasicMaterial({ map: sheetTex, transparent: true, color: 0xdddddd }))); m.rotation.x = -Math.PI / 2; scene.add(m); thumbs.push(m); }

  // the vault: a glass hexagon rising round the card, a lid closing on it
  const VR = 0.62, VH = 0.4, vaultMat = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(...TEAL), transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false }));
  const vault = new THREE.Group(); scene.add(vault);
  const wallGeo = keep(new THREE.CylinderGeometry(VR, VR, 1, 6, 1, true)); wallGeo.translate(0, 0.5, 0);
  const walls = new THREE.Mesh(wallGeo, vaultMat); vault.add(walls);
  const wallEdges = new THREE.LineSegments(keep(new THREE.EdgesGeometry(wallGeo)), keep(new THREE.LineBasicMaterial({ color: new THREE.Color(...TEAL), transparent: true }))); vault.add(wallEdges);
  const lidGeo = keep(new THREE.CylinderGeometry(VR, VR, 0.03, 6)), lid = new THREE.Mesh(lidGeo, keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.42, 0.45), transparent: true, opacity: 0.55, depthWrite: false })));
  const lidEdges = new THREE.LineSegments(keep(new THREE.EdgesGeometry(lidGeo)), wallEdges.material); lid.add(lidEdges); scene.add(lid);

  // labels and glyphs: sprites drawn on canvases, kept at a fixed size on screen
  const sprites = [];
  const label = (w, h, px, draw, anchor = [0.5, 0]) => { const [c, g] = cnv(w, h), t = tex(c), m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false })));
    m.center.set(...anchor); m.renderOrder = 60; scene.add(m); const L = { m, c, g, t, px, anchor, key: null, set(k, ...a) { if (k === L.key) return; L.key = k; g.clearRect(0, 0, w, h); draw(g, w, h, ...a); t.needsUpdate = true; } };
    sprites.push(L); return L; };
  const pill = (g, w, h, s, col, opts = {}) => { g.font = `${opts.weight || 600} ${opts.size || 30}px ${opts.mono ? MONO : FONT}`; const tw = g.measureText(s).width + (opts.icon ? 44 : 0), pw = tw + 32, x = (w - pw) / 2;
    g.fillStyle = 'rgba(11,20,32,0.85)'; g.beginPath(); g.roundRect(x, 4, pw, h - 8, (h - 8) / 2); g.fill(); g.strokeStyle = css(opts.edge || col, 0.95); g.lineWidth = 1.5; g.stroke();
    if (opts.icon) opts.icon(g, x + 22, h / 2, col);
    g.fillStyle = css(col); g.textBaseline = 'middle'; g.fillText(s, x + 16 + (opts.icon ? 44 : 0), h / 2 + 1); };
  const lockIcon = (closed) => (g, x, y, col) => { g.strokeStyle = css(col); g.lineWidth = 3.5; g.beginPath(); g.arc(x + 10, y - 4 - (closed ? 0 : 5), 7, Math.PI, 0); g.lineTo(x + 17, y - 2 - (closed ? 0 : 5)); g.stroke();
    g.fillStyle = css(col); g.beginPath(); g.roundRect(x, y - 3, 20, 15, 3); g.fill(); };
  const lbl = {
    pad: label(420, 52, 54, (g, w, h) => pill(g, w, h, "Dinis's iPad", INK, { edge: AMBER })),
    dinis: label(420, 52, 54, (g, w, h, s, c) => pill(g, w, h, s, c)),
    mp4: label(420, 52, 54, (g, w, h) => pill(g, w, h, 'recording.mp4', INK, { mono: true, edge: [0.6, 0.66, 0.72] })),
    send: label(520, 52, 54, (g, w, h) => pill(g, w, h, 'SG/Send, encrypted', INK, { icon: lockIcon(true), edge: [0.6, 0.66, 0.72] })),
    ok: label(520, 52, 54, (g, w, h) => pill(g, w, h, 'download = approval', AMBER)),
    agent: label(420, 52, 54, (g, w, h) => pill(g, w, h, 'producer agent', TEAL), [0.5, 1]),
    vault: label(320, 52, 54, (g, w, h, closed) => pill(g, w, h, closed ? 'sealed' : 'vault', TEAL, { icon: lockIcon(closed) })),
    hash: label(600, 112, 112, (g, w, h, n, sealed) => { if (n <= 0 && !sealed) return; g.font = `600 30px ${MONO}`; const tw = Math.max(g.measureText(STORY.hash + '_').width, 200) + 36, x0 = (w - tw) / 2;
      g.fillStyle = 'rgba(11,20,32,0.85)'; g.beginPath(); g.roundRect(x0, 4, tw, h - 8, 18); g.fill(); g.strokeStyle = css(TEAL, 0.95); g.lineWidth = 1.5; g.stroke();
      g.textBaseline = 'middle'; if (sealed) { lockIcon(true)(g, x0 + 18, 32, TEAL); g.font = `600 30px ${FONT}`; g.fillStyle = css(TEAL); g.fillText('sealed', x0 + 50, 33); }
      g.font = `600 30px ${MONO}`; g.fillStyle = css(INK); g.fillText(STORY.hash.slice(0, n) + (n > 0 && n < STORY.hash.length ? '_' : ''), x0 + 18, 80); }, [0.5, 0.5]),
  };
  const gauges = STORY.checks.map((name) => label(180, 160, 160, (g, w, h, p) => {
    const cx = w / 2, cy = 58, R = 40; g.lineCap = 'round';
    g.fillStyle = 'rgba(8,16,26,0.75)'; g.beginPath(); g.arc(cx, cy, R + 12, 0, TAU); g.fill();
    g.strokeStyle = 'rgba(244,241,232,0.18)'; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy, R, 0.75 * Math.PI, 2.25 * Math.PI); g.stroke();
    g.strokeStyle = css(TEAL); g.beginPath(); g.arc(cx, cy, R, 0.75 * Math.PI, 0.75 * Math.PI + 1.5 * Math.PI * Math.min(p, 1)); g.stroke();
    const na = 0.75 * Math.PI + 1.5 * Math.PI * Math.min(p, 1); if (p < 1) g.strokeStyle = css(INK, 0.8); if (p < 1) { g.lineWidth = 3; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(na) * (R - 12), cy + Math.sin(na) * (R - 12)); g.stroke(); }
    if (p >= 1) { g.strokeStyle = css(TEAL); g.lineWidth = 8; g.beginPath(); g.moveTo(cx - 17, cy + 1); g.lineTo(cx - 5, cy + 13); g.lineTo(cx + 18, cy - 12); g.stroke(); }
    g.font = `600 30px ${FONT}`; const lw = g.measureText(name).width + 24; g.fillStyle = 'rgba(11,20,32,0.85)'; g.beginPath(); g.roundRect(cx - lw / 2, 118, lw, 38, 19); g.fill(); g.strokeStyle = css(TEAL, 0.95); g.lineWidth = 1.5; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = css(p >= 1 ? INK : [0.7, 0.72, 0.74]); g.fillText(name, cx, 138);
  }, [0.5, 0]));

  // ---- the tablet's screen: code, then the picture it draws; later the viewer's player ----
  function drawScreen(t) {
    const g = scG, W = 768, H = 500, mk = 1 - win(t, T.viewer, T.viewer + 0.8);
    g.fillStyle = '#1a3956'; g.fillRect(0, 0, W, H);
    const px = lerp(16, W * 0.43, mk), py = 16, pw = lerp(W - 32, W * 0.57 - 18, mk), ph = lerp(H - 70, H - 32, mk);
    const el = [0, 1, 2, 3, 4].map((e) => { const i = SHAPE_OF.indexOf(e), s = LINE_AT(i); return [win(t, s + 0.35, s + 1.1), win(t, s + 1.3, s + 2.1)]; });
    drawPic(g, px, py, pw, ph, el, t);
    if (mk > 0.01) {
      g.save(); g.globalAlpha = mk; g.translate(-(1 - mk) * 200, 0); g.font = `500 21px ${MONO}`; g.textBaseline = 'middle';
      CODE.forEach((s, i) => { const at = LINE_AT(i), n = Math.floor(clamp((t - at) / 0.4) * s.length), y = 46 + i * 52;
        if (n <= 0) return; const hot = t > at && t < at + 1.1 && SHAPE_OF[i] >= 0;
        if (hot) { g.fillStyle = 'rgba(95,208,197,0.16)'; g.fillRect(12, y - 20, W * 0.42 - 16, 40); }
        g.fillStyle = SHAPE_OF[i] >= 0 ? (hot ? css(INK) : css(TEAL)) : css(INK, 0.75); g.fillText(s.slice(0, n), 22, y);
        // marks flowing from the line into the picture as it is drawn
        const f = (t - at - 0.35) / 0.8; if (SHAPE_OF[i] >= 0 && f > 0 && f < 1) {
          const tx = px + pw * (0.3 + 0.1 * i), ty = py + ph * (0.45 + 0.08 * i), sx = 22 + g.measureText(s).width + 8;
          for (let k = 0; k < 7; k++) { const q = clamp(f * 1.6 - k * 0.09); if (q <= 0 || q >= 1) continue; const xx = lerp(sx, tx, q), yy = lerp(y, ty, q) - Math.sin(q * Math.PI) * 40;
            g.fillStyle = css(TEAL, Math.sin(q * Math.PI)); g.beginPath(); g.arc(xx, yy, 4, 0, TAU); g.fill(); }
        }
      });
      g.restore();
      g.globalAlpha = mk; g.font = `500 18px ${MONO}`; g.fillStyle = css(INK, 0.7); g.textAlign = 'right'; g.fillText(`frame ${String(Math.floor(clamp(t, 0, 6) * 25)).padStart(3, '0')}`, px + pw - 12, py + ph - 16); g.textAlign = 'left'; g.globalAlpha = 1;
    }
    if (mk < 0.99) { // the viewer's player
      const a = 1 - mk, p = clamp((t - T.watch[0]) / (T.watch[1] - T.watch[0])), by = H - 30;
      g.globalAlpha = a; g.fillStyle = css(INK, 0.9);
      if (p > 0 && p < 1) { g.fillRect(28, by - 10, 6, 20); g.fillRect(40, by - 10, 6, 20); } else { g.beginPath(); g.moveTo(28, by - 11); g.lineTo(46, by); g.lineTo(28, by + 11); g.fill(); }
      g.fillStyle = 'rgba(244,241,232,0.2)'; g.fillRect(64, by - 3, W - 100, 6); g.fillStyle = css(INK); g.fillRect(64, by - 3, (W - 100) * p, 6);
      g.beginPath(); g.arc(64 + (W - 100) * p, by, 8, 0, TAU); g.fill(); g.globalAlpha = 1;
    }
    const dim = win(t, 15.0, 16.0); if (dim > 0) { g.fillStyle = `rgba(6,13,22,${0.72 * dim})`; g.fillRect(0, 0, W, H); }
    screenTex.needsUpdate = true;
  }

  // ---- render ----
  const tmp = new V3(), cd = new V3();
  function setLight(i, p, c, k) { shared.uLp.value[i].set(...p); shared.uLc.value[i].set(c[0] * k, c[1] * k, c[2] * k); }
  function place(m, p) { m.position.set(p[0], p[1], p[2]); }

  function render(time, w, h) {
    const t = reduced ? meta.seconds : clamp(time, 0, meta.seconds);
    renderer.setSize(w, h, false);
    // camera: three-quarter view from above; the radius that must fit is fitted to the narrower side
    const cam = camAt(t), asp = w / h, vf = 30 * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * asp), fit = Math.min(vf, hf);
    const dist = cam.r * (h > w ? 0.82 : 1) / Math.tan(fit / 2), az = cam.az * Math.PI / 180, el = (h > w ? 46 : 36) * Math.PI / 180;
    camera.aspect = asp; camera.position.set(cam.p[0] + dist * Math.sin(az) * Math.cos(el), cam.p[1] + dist * Math.sin(el), cam.p[2] + dist * Math.cos(az) * Math.cos(el));
    camera.lookAt(cam.p[0], cam.p[1], cam.p[2]);
    if (h > w) camera.setViewOffset(w, h, 0, h * 0.04, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix(); camera.updateMatrixWorld(); shared.uCam.value.copy(camera.position);

    // Dinis: the maker's side, round the back of the tablet to the viewer's side; the glow shifts a little
    const walk = win(t, ...T.walk), ang = 0.75 * Math.PI + 0.9 * Math.PI * walk, look = win(t, T.walk[1], T.walk[1] + 0.6);
    const back = 0, ang2 = ang; padG.rotation.y = Math.PI * win(t, ...T.flip);
    const dp = [PAD[0] + Math.cos(ang2) * ORBIT * (1 + 0.15 * back), HOVER + 0.05 * Math.sin(t * 1.4) + 0.25 * Math.sin(Math.PI * walk), PAD[1] + Math.sin(ang2) * ORBIT * (1 + 0.15 * back)];
    const dcol = mix3(AMBER, VIEWER, walk), dk = 1 + 0.25 * Math.sin(Math.PI * walk);
    place(dinis.m, dp); dinis.u.uCol.value.set(...dcol); place(dinis.g, dp); dinis.g.material.color.setRGB(...dcol); dinis.g.scale.setScalar(1.45 * dk * (1 - 0.15 * win(t, 15, 16)));
    setLight(0, dp, dcol, 1.1 * dk * (1 - 0.3 * win(t, 15, 16)));
    const ga = win(t, 0.8, 1.4) * (1 - win(t, 5.6, 6.2)) + win(t, 8.4, 8.9) * (1 - win(t, 9.6, 10.0));
    gaze.visible = ga > 0.01; if (gaze.visible) { gazeG.attributes.position.array.set([dp[0], dp[1] - 0.2, dp[2], PAD[0], padTop + 0.01, PAD[1]]); gazeG.attributes.position.needsUpdate = true; gaze.computeLineDistances(); gaze.material.opacity = 0.7 * ga; gaze.material.color.setRGB(...dcol); }
    setLight(6, [PAD[0], padTop + 0.5, PAD[1]], [0.55, 0.75, 0.95], 0.9 * (1 - win(t, 15.0, 16.0)));
    // the agents at their seats; the producer comes to the card
    const go = win(t, ...T.agent), ap = [CARD[0] + 1.05, HOVER - 0.2, CARD[1] - 0.3];
    agents.forEach((a, i) => { const s = SEATS[i], bob = 0.05 * Math.sin(t * 1.3 + i * 2.1); let p = [s[0], HOVER - 0.2 + bob, s[1]];
      if (a === producer) p = [lerp(s[0], ap[0], go), lerp(HOVER - 0.2, ap[1], go) + bob + 0.3 * Math.sin(Math.PI * go), lerp(s[1], ap[2], go)];
      place(a.m, p); place(a.g, p); const k = a === producer ? 1 + 0.6 * go : 0.7; a.g.scale.setScalar(1.05 * k); setLight(1 + i, p, TEAL, 0.45 * k); });

    // the card: slides out of the tablet, folds into the capsule, flies, opens on the table
    const slide = win(t, ...T.slide), fold = win(t, ...T.fold), cap = win(t, T.fold[0] + 0.2, T.fold[1]), fu = clamp((t - T.fly[0]) / (T.fly[1] - T.fly[0])), opened = win(t, ...T.open);
    const flying = t >= T.fly[0] && t < T.fly[1], fp = flyAt(sstep(fu));
    const cz = lerp(PAD[1], CARD[1], slide), cScale = t < T.fly[0] ? 1 - fold : opened;
    card.visible = slide > 0 && cScale > 0.01; card.scale.set(CW * Math.max(cScale, 0.001), CD * (0.4 + 0.6 * Math.max(cScale, 0)), 1); card.position.set(CARD[0], TABLE + 0.006, cz);
    cardShadow.visible = card.visible; cardShadow.position.set(CARD[0], TABLE + 0.003, cz); cardShadow.scale.set(CW * 1.6 * cScale, CD * 1.5, 1);
    const capS = t < T.fly[0] ? cap : 1 - opened, capP = t < T.fly[0] ? [CARD[0], TABLE + 0.4 * cap, CARD[1]] : t < T.fly[1] ? fp : [CARD[0], TABLE + 0.4 * (1 - opened), CARD[1]];
    capsule.visible = capS > 0.01; capsule.scale.setScalar(Math.max(capS, 0.001) * (1 + 0.8 * Math.sin(Math.PI * fu))); place(capsule, capP); capsule.rotation.set(0, flying ? -fu * TAU * 0.5 : 0, Math.PI / 2);
    capGlow.visible = capsule.visible; place(capGlow, capP); capGlow.scale.setScalar((2.4 + 1.6 * Math.sin(Math.PI * fu)) * capS); capGlow.material.color.setRGB(...INK);
    setLight(5, capP, [0.9, 0.85, 0.7], 0.6 * capS);
    // crossing the rim
    const cross = (s) => { const p = flyAt(s); return Math.hypot(p[0], p[2]); };
    let hitA = 0, hx = 0, hz = 0; if (flying) { const r = Math.hypot(fp[0], fp[2]), k = Math.exp(-Math.pow((r - HEX_R * 0.92) / 0.6, 2)); hitA = k; hx = fp[0]; hz = fp[2]; }
    shared.uHit.value.set(hx, hz, hitA); void cross;
    // trail and the dashed line to the floor while it is out
    const tA = flying ? 1 : 1 - win(t, T.fly[1], T.fly[1] + 0.6), head = sstep(fu);
    for (let i = 0; i < TN; i++) { const s = head * i / (TN - 1), p = flyAt(s), k = Math.pow(i / (TN - 1), 1.4) * tA * (t >= T.fly[0] ? 1 : 0);
      trailPos.set(p, i * 3); trailCol.set([k * 0.85, k * 0.95, k], i * 3); }
    trailG.attributes.position.needsUpdate = true; trailG.attributes.color.needsUpdate = true;
    drop.visible = flying && fp[1] > 0.8; if (drop.visible) { dropG.attributes.position.array.set([fp[0], fp[1] - 0.22, fp[2], fp[0], 0.01, fp[2]]); dropG.attributes.position.needsUpdate = true; drop.computeLineDistances(); }

    // the tick lands
    const td = clamp((t - T.tick) / 0.4), bounce = td < 1 ? Math.pow(1 - td, 2) * 1.6 + Math.abs(Math.sin(td * Math.PI * 2)) * 0.06 * (1 - td) : 0;
    tick.visible = td > 0; tick.position.set(CARD[0] + 0.12, TABLE + 0.02 + bounce, CARD[1] + 0.18); tick.scale.setScalar(1.25);
    const rf = clamp((t - T.tick - 0.4) / 0.7); ring.visible = rf > 0 && rf < 1; ring.position.set(CARD[0], TABLE + 0.01, CARD[1]); ring.scale.setScalar(0.4 + 1.2 * rf); ringMat.opacity = (1 - rf) * 0.8;
    const tickGlow = rf > 0 ? 1 - rf : 0; void tickGlow;

    // contact sheet, vault, hash
    const sh = win(t, ...T.sheet);
    thumbs.forEach((m, i) => { const k = win(t, T.sheet[0] + i * 0.12, T.sheet[0] + 0.5 + i * 0.12); m.visible = k > 0.01;
      m.position.set(lerp(CARD[0], CARD[0] - 1.2, k), TABLE + 0.004, lerp(CARD[1], CARD[1] - 0.55 + i * 0.32, k)); m.material.opacity = k; });
    void sh;
    const rise = win(t, T.vault[0], T.vault[0] + 0.5), shut = win(t, T.vault[0] + 0.4, T.vault[1]);
    vault.visible = rise > 0.01; vault.position.set(CARD[0], TABLE, CARD[1]); vault.scale.set(1, Math.max(rise, 0.001) * VH, 1); wallEdges.material.opacity = 0.9 * rise; vaultMat.opacity = 0.13 * rise;
    lid.visible = shut > 0.01; lid.position.set(CARD[0], TABLE + VH + 0.6 * (1 - shut), CARD[1]); lid.material.opacity = 0.55 * shut;

    // labels (pixel sizes scale with the frame)
    const U = Math.min(w, h) / 720;
    const show = (L, a, p, key, ...args) => { L.m.visible = a > 0.01; if (!L.m.visible) return; L.set(key, ...args); L.m.material.opacity = a; place(L.m, p);
      const d = cd.copy(L.m.position).sub(camera.position).length(), wpp = 2 * d * Math.tan(vf / 2) / h, sz = L.px * U * wpp; L.m.scale.set(sz * L.c.width / L.c.height, sz, 1);
      // keep the label inside the frame: slide its anchor rather than let it crop
      const sx = (cd.copy(L.m.position).project(camera).x * 0.5 + 0.5) * w, wpx = L.px * U * L.c.width / L.c.height, m = 6 * U, ax = L.anchor[0];
      L.m.center.x = Math.max(Math.min(ax, (sx - m) / wpx), 1 - (w - m - sx) / wpx); };
    show(lbl.pad, win(t, 0.6, 1.2) * (1 - win(t, 5.4, 6.0)), [PAD[0] - 0.3, padTop + 0.05, PAD[1] + PD / 2 + 0.25], 1);
    const role = walk < 0.5 ? 0 : 1;
    show(lbl.dinis, win(t, 0.5, 0.8) * (1 - win(t, 6.4, 6.9)) + win(t, 7.9, 8.4) * (1 - win(t, 9.5, 9.9)), [dp[0], dp[1] + 0.62, dp[2]], role, role ? 'Dinis, as a viewer' : 'Dinis, the maker', role ? VIEWER : AMBER);
    show(lbl.mp4, win(t, 9.6, 9.9) * (1 - win(t, 10.2, 10.5)) + win(t, 12.5, 12.8) * (1 - win(t, 12.9, 13.1)), [CARD[0], TABLE + 0.2, (t < 11.5 ? cz : CARD[1]) - CD / 2 - 0.05], 1);
    show(lbl.send, win(t, 10.4, 10.8) * (1 - win(t, 12.2, 12.5)), [capP[0], capP[1] + 0.3, capP[2]], 1);
    show(lbl.ok, win(t, 13.0, 13.35) * (1 - win(t, 15.4, 15.8)), [CARD[0], TABLE + 0.85, CARD[1]], 1);
    const pp = producer.m.position; show(lbl.agent, win(t, 15.0, 15.5) * (1 - win(t, 20.0, 20.5)), [pp.x, pp.y - 0.3, pp.z], 1);
    STORY.checks.forEach((_, i) => { const s = T.gauges[i], p = clamp((t - s) / 0.42), a = win(t, s - 0.3, s) * (1 - 0.35 * win(t, T.vault[0], T.vault[1]));
      show(gauges[i], a, [CARD[0] + (h > w ? -1.6 + i * 1.08 : -2.3 + i * 1.5), TABLE + (h > w ? 1.35 : 0.95), CARD[1] - (h > w ? 0.3 : 0.6)], Math.round(p * 40), p); });
    lbl.vault.m.visible = false;
    const n = Math.floor(clamp((t - T.hash[0]) / (T.hash[1] - T.hash[0])) * STORY.hash.length);
    show(lbl.hash, n > 0 || shut >= 1 ? 1 : 0, [CARD[0] + 0.45, TABLE, CARD[1] + 1.45], n * 2 + (shut >= 1 ? 1 : 0), n, shut >= 1);

    drawScreen(t);
    renderer.render(scene, camera);
  }
  return { render, dispose() { for (const x of bin) x.dispose && x.dispose(); renderer.dispose(); } };
}
