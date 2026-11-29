// The page signs its own calls. 0 to 1.5 s: from the wide shot (browser window left, ring of AWS doors right) the camera
// lands on one request leaving the window, an envelope "GET" with a blank key clipped to it. 1.5 to 7 s: it passes four
// stamps, date, region, service, aws4_request; each strike cuts one tooth into the key and hands on to the next stamp (the
// signing key is derived step by step), then the key goes into the envelope and a seal forms, "Authorization". 7 to 9 s:
// the camera pulls back with the envelope to the ring. 9 to 14 s: the doors resolve, four lit (LIVE), four frosted glass
// (TWIN ONLY), and the envelope goes in through a lit door. No values anywhere: labels and shapes only.
// A lab scene (see ../harness.js for the contract). Every frame is a pure function of t; nothing random. Apache-2.0.
export const meta = {
  id: 'dd-signed-request',
  title: 'The page signs its own calls',
  beat: 'The page signs every AWS call itself with Signature Version 4 in WebCrypto, no SDK and no server in between; where a service answers a browser the call is live, the rest are read from the twin.',
  seconds: 18,
  sources: [
    { title: 'AWS Signature Version 4 for API requests', url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv.html' },
    { title: 'Fetch standard: the CORS protocol', url: 'https://fetch.spec.whatwg.org/#http-cors-protocol' },
    { title: 'Site__Platform__AWS fact sheet, block b and section 3 (sigv4.js:58-70; app.js:178-191; consoles.js:13-14)', url: 'https://github.com/SovereignWebsite/Site__Platform__AWS' },
  ],
};

// Everything a later film may change. Services sit round the ring in this order, clockwise from the door the call enters.
export const params = {
  badge: 'LIVE',
  method: 'GET',
  stamps: ['date', 'region', 'service', 'aws4_request'],
  seal: 'Authorization',
  sealGlyph: true, // the seal's name is drawn as a seal mark on its die, so the stamp names can be big
  labelEm: 0.5,
  caption: 'Signature Version 4 · WebCrypto · no SDK',
  credLine: 'came from these credentials · not changed',
  services: [
    { name: 'Cost Explorer', live: true }, { name: 'Route 53', live: false }, { name: 'IAM', live: true },
    { name: 'CloudTrail', live: false }, { name: 'CloudFormation', live: true },
  ],
  enter: 'Cost Explorer',
  liveLabel: 'LIVE', twinLabel: 'TWIN ONLY', synthetic: 'synthetic data', awsLabel: 'AWS',
  teeth: [0.24, 0.15, 0.28, 0.19], // tooth heights cut by each stamp (a drawing, not a key)
  // one stamp a second; caption and credLine are screen lines at the text floor, above the bottom 20%
  times: { emerge: [-0.4, 1.2], toTrack: 1.0, stamp: [2.4, 3.4, 4.4, 5.4], seal: 6.5, toRow: 7.0, caption: [2.0, 6.9], credLine: [7.4, 10.2],
    out: 10.4, fly: [10.4, 11.8], resolve: 12.2, resolveStep: 0.35, enter: [15.6, 16.4], still: 15.0 },
};

const INK = 0xf4f1e8, AMBER = 0xffc857, TEAL = 0x5fd0c5, NAVY = 0x0b1420;
const SANS = 'Inter, system-ui, -apple-system, "Segoe UI", sans-serif', MONO = '"JetBrains Mono", ui-monospace, "DejaVu Sans Mono", monospace';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k;
const span = (t, a, b) => clamp((t - a) / (b - a));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const outBack = (x) => { x = clamp(x); const c = 1.5; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const rgb = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const rrect = (cx, cy, w, h, r) => { const p = [], k = 6, x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  const arc = (ax, ay, a0) => { for (let i = 0; i <= k; i++) { const a = a0 + (i / k) * Math.PI / 2; p.push([ax + r * Math.cos(a), ay + r * Math.sin(a)]); } };
  arc(x1 - r, y1 - r, 0); arc(x0 + r, y1 - r, Math.PI / 2); arc(x0 + r, y0 + r, Math.PI); arc(x1 - r, y0 + r, 1.5 * Math.PI); return p; };
const circle = (cx, cy, r, n = 48) => { const p = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; p.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return p; };
const ellipse = (cx, cy, rx, ry, n = 96) => { const p = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; p.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]); } return p; };
const add = (a, b) => [a[0] + b[0], a[1] + b[1]], mixP = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];

// Where things stand. Landscape: window, stamp row, ring, left to right. Portrait: top to bottom, the stamps in a column.
// head: a stamp's offset from its station on the track; press: how far it strikes; label: where its name sits.
const doorSlotsL = (n) => Array.from({ length: n }, (_, i) => { const a = Math.PI - (i / n) * Math.PI * 2; return [4.8 * Math.cos(a), 2.3 * Math.sin(a)]; });
const doorSlotsP = (n) => { const r = Math.ceil(n / 2), y = (k) => (r - 1) - 2 * k, s = [[-1.9, y(0)]];
  for (let k = 0; k < r; k++) s.push([1.9, y(k)]); for (let k = r - 1; k >= 1; k--) s.push([-1.9, y(k)]); return s.slice(0, n); };
const LAYOUT = {
  L: { win: [-11, 0], from: [-9.0, -0.2], exit: [-6.9, 0], st: (i) => [-5.6 + 3.2 * i + (i >= params.stamps.length ? 0.55 : 0), 0], head: [0, 2.27], press: [0, -0.4], rot: 0,
    label: [0, 3.5], align: 'center', keyOff: [-0.3, 1.12], ring: [21, 0], slots: doorSlotsL, outline: () => ellipse(0, 0, 4.8, 2.3), nameEm: 0.42,
    door: [3.6, 1.6], hover: [12.95, 0], edge: [14.4, 0], wedge: { o: [14.4, 0], d: [-1, 0], len: 1.3, w0: 0.62, w1: 0.98 }, bump: [0, 0.55], aws: true,
    track: (x) => [x + 0.3, 1.4, 9.4, 5.2], shots: { wide: [5.6, 0.4, 41, 8], leave: [-7.6, 0.4, 9.6, 5.4], row: [1.0, 1.4, 15.0, 5.2], ring: [19.3, 0, 15.2, 6.4] } },
  P: { win: [0, 13], from: [0, 11.6], exit: [0, 9.6], st: (i) => [0, 6.9 - 2.3 * i], head: [2.66, 0], press: [-0.32, 0], rot: -Math.PI / 2,
    label: [3.7, 0], align: 'left', keyOff: [1.6, 0.3], ring: [0, -13], slots: doorSlotsP, outline: () => rrect(0, 0, 3.8, 4.0, 0.9), nameEm: 0.4,
    door: [3.4, 1.6], hover: [-1.9, -9.3], edge: [-1.9, -10.2], wedge: { o: [-1.9, -10.2], d: [0, 1], len: 1.3, w0: 1.05, w1: 1.45 }, bump: [-0.45, 0], aws: false,
    track: () => [2.95, 2.35, 8.8, 11.6], // portrait is width-bound: the whole column is already as big as it gets
    shots: { wide: [0, 0.3, 9, 31.2], leave: [0, 11.0, 8.4, 7.4], row: [2.95, 2.35, 8.8, 11.6], ring: [0, -12.2, 7.8, 7.6] } },
};
const FOCUS = { wide: { win: 1, env: 1, row: 1, ring: 1, path: 1 }, leave: { win: 1, env: 1 }, row: { env: 1, row: 1 }, ring: { ring: 1, env: 1, path: 1 } };
const TAGS = ['win', 'env', 'row', 'ring', 'path'];

export async function create({ canvas, THREE, reduced }) {
  const P = params, T = P.times, NS = P.stamps.length;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true }); renderer.setPixelRatio(1); renderer.autoClear = false; renderer.setClearColor(NAVY, 1);
  const world = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -50, 50); cam.position.z = 10;
  const ui = new THREE.Scene(), uiCam = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10); uiCam.position.z = 5;
  const trash = [], items = [], keep = (x) => { trash.push(x); return x; };
  const UW = { value: 0.02 }; let order = 0;

  // One stroke: a ribbon whose half-width is a uniform, so lines keep their weight on screen as the camera moves.
  // uDraw draws it on; uDash (world units, 0 = solid) dashes it, which in this series means the twin.
  const strokeMat = (color, k = 1, dash = 0) => keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uC: { value: new THREE.Vector3(...rgb(color)) }, uA: { value: 1 }, uW: UW, uK: { value: k }, uDraw: { value: 1 }, uDash: { value: dash }, uLen: { value: 1 } },
    vertexShader: 'attribute vec2 aN; attribute float aD; uniform float uW, uK; varying float vD; void main(){ vD = aD; vec3 p = position + vec3(aN * uW * uK, 0.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uA, uDraw, uDash, uLen; varying float vD; void main(){ if (vD > uDraw + 1e-4) discard; if (uDash > 0.0 && fract(vD * uLen / uDash) > 0.55) discard; gl_FragColor = vec4(uC, uA); }' }));
  const strokeGeo = (pts, closed) => { const n = pts.length, pos = [], nr = [], dd = [], idx = [], L = [0];
    for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = L[n - 1] + (closed ? Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) : 0) || 1;
    const nrm = (x, y) => { const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };
    const vert = (i, d) => { const p = pts[i], pr = closed ? pts[(i - 1 + n) % n] : (i > 0 ? pts[i - 1] : null), nx = closed ? pts[(i + 1) % n] : (i < n - 1 ? pts[i + 1] : null);
      const t1 = pr ? nrm(p[0] - pr[0], p[1] - pr[1]) : null, t2 = nx ? nrm(nx[0] - p[0], nx[1] - p[1]) : null;
      let tg = t1 && t2 ? nrm(t1[0] + t2[0], t1[1] + t2[1]) : (t1 || t2); if (t1 && t2 && Math.hypot(t1[0] + t2[0], t1[1] + t2[1]) < 1e-3) tg = t1;
      const base = t1 || t2, m = Math.min(3, 1 / Math.max(0.33, (-tg[1]) * (-base[1]) + tg[0] * base[0]));
      pos.push(p[0], p[1], 0, p[0], p[1], 0); nr.push(-tg[1] * m, tg[0] * m, tg[1] * m, -tg[0] * m); dd.push(d, d); };
    for (let i = 0; i < n; i++) vert(i, L[i] / total); if (closed) vert(0, 1);
    const m = closed ? n + 1 : n; for (let i = 0; i < m - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aN', new THREE.Float32BufferAttribute(nr, 2)); g.setAttribute('aD', new THREE.Float32BufferAttribute(dd, 1)); g.setIndex(idx); g.userData.len = total; return g; };
  const reg = (mesh, tag, a, layer, setter, orient) => { mesh.renderOrder = layer * 1000 + order++; mesh.frustumCulled = false; const it = { mesh, tag, a, g: null, orient, set: setter }; items.push(it); return it; };
  const stroke = (parent, pts, { closed = true, color = INK, tag, a = 1, layer = 1, k = 1, dash = 0, orient } = {}) => { const mat = strokeMat(color, k, dash), geo = strokeGeo(pts, closed), mesh = new THREE.Mesh(geo, mat); mat.uniforms.uLen.value = geo.userData.len; parent.add(mesh);
    const it = reg(mesh, tag, a, layer, (o) => { mat.uniforms.uA.value = o; }, orient); it.draw = (v) => { mat.uniforms.uDraw.value = v; }; return it; };
  const fillMat = (color) => keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uC: { value: new THREE.Vector3(...rgb(color)) }, uA: { value: 1 } },
    vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 uC; uniform float uA; void main(){ gl_FragColor = vec4(uC, uA); }' }));
  const fill = (parent, pts, { color = NAVY, tag, a = 1, layer = 1, orient } = {}) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), mat = fillMat(color), mesh = new THREE.Mesh(keep(new THREE.ShapeGeometry(s)), mat); parent.add(mesh);
    return reg(mesh, tag, a, layer, (o) => { mat.uniforms.uA.value = o; }, orient); };
  const hatchMat = () => keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { uC: { value: new THREE.Vector3(...rgb(INK)) }, uA: { value: 1 } },
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uC; uniform float uA; varying vec2 vP; void main(){ float d = fract((vP.x + vP.y) / 0.085); float l = 1.0 - smoothstep(0.22, 0.34, d); gl_FragColor = vec4(uC, uA * (0.06 + 0.2 * l)); }' }));
  const bar = (parent, x, y, w, h, opts) => { const mat = hatchMat(), mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h).translate(x + w / 2, y, 0)), mat); parent.add(mesh);
    const a = reg(mesh, opts.tag, 1, opts.layer || 1, (o) => { mat.uniforms.uA.value = o; }, opts.orient), b = stroke(parent, rrect(x + w / 2, y, w, h, 0.04), { ...opts, a: 0.35, k: 0.6 }); return [a, b]; };
  const measure = document.createElement('canvas').getContext('2d');
  const textWidth = (str, em, { mono = false, weight = 400 } = {}) => { measure.font = `${weight} 128px ${mono ? MONO : SANS}`; return measure.measureText(str).width / 128 * em; };
  const textTex = (str, { mono = false, weight = 400, color = '#f4f1e8' } = {}) => { const px = 128; measure.font = `${weight} ${px}px ${mono ? MONO : SANS}`;
    const tw = measure.measureText(str).width, c = document.createElement('canvas'); c.width = Math.ceil(tw + px * 0.3); c.height = Math.ceil(px * 1.4);
    const x = c.getContext('2d'); x.font = `${weight} ${px}px ${mono ? MONO : SANS}`; x.fillStyle = color; x.textBaseline = 'middle'; x.fillText(str, px * 0.15, c.height * 0.53);
    const tx = keep(new THREE.CanvasTexture(c)); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; tx.generateMipmaps = true; return { tx, c, tw }; };
  const text = (parent, str, em, x, y, { align = 'left', tag, a = 1, layer = 1, orient, ...o } = {}) => {
    const { tx, c, tw } = textTex(str, o), s = em / 128, w = c.width * s, h = c.height * s;
    const ox = align === 'left' ? w / 2 - 0.15 * em : align === 'right' ? -w / 2 + 0.15 * em : 0;
    const mat = keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
    const mesh = new THREE.Mesh(keep(new THREE.PlaneGeometry(w, h).translate(ox, 0, 0)), mat); mesh.position.set(x, y, 0); parent.add(mesh);
    const it = reg(mesh, tag, a, layer, (op) => { mat.opacity = op; }, orient); it.width = tw * s; return it; };
  const group = (parent = world) => { const g = new THREE.Group(); parent.add(g); return g; };
  const setG = (list, g) => { for (const it of [list].flat(4)) if (it) it.g = g; };

  // Ground: navy gradient and a faint dot grid that moves at 0.6 of the blocks (parallax), drawn in screen space.
  const bgU = { uRes: { value: new THREE.Vector2(1280, 720) }, uC: { value: new THREE.Vector2() }, uPPU: { value: 40 } };
  const bgScene = new THREE.Scene(), bgCam = new THREE.Camera();
  bgScene.add(new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `uniform vec2 uRes, uC; uniform float uPPU;
      void main(){ vec2 q = gl_FragCoord.xy / uRes - 0.5; q.x *= uRes.x / uRes.y; float r = length(q * vec2(0.8, 1.0));
        vec3 c = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(0.05, 0.85, r));
        vec2 g = (gl_FragCoord.xy - uRes * 0.5) / uPPU + uC; vec2 f = abs(fract(g) - 0.5) * uPPU; float d = length(f);
        float s = clamp(uRes.y / 720.0, 0.8, 2.0); c = mix(c, vec3(0.957, 0.945, 0.91), 0.13 * (1.0 - smoothstep(0.9 * s, 1.8 * s, d)));
        gl_FragColor = vec4(c, 1.0); }` }))));

  // The browser window (the same drawing as the scene before).
  const gWin = group(); const winO = { tag: 'win' };
  stroke(gWin, rrect(0, 0, 7, 5, 0.16), winO); stroke(gWin, [[-3.5, 1.9], [3.5, 1.9]], { ...winO, closed: false });
  for (let i = 0; i < 3; i++) stroke(gWin, circle(-3.1 + i * 0.32, 2.2, 0.085, 16), { ...winO, a: 0.7 });
  stroke(gWin, rrect(0.7, 2.2, 4.6, 0.34, 0.08), { ...winO, a: 0.5 }); bar(gWin, -1.3, 2.2, 2.2, 0.14, winO);
  for (const [y, w] of [[1.2, 3.2], [0.85, 2.0], [-1.2, 2.8], [-1.55, 1.6]]) stroke(gWin, [[-2.6, y], [-2.6 + w, y]], { ...winO, closed: false, a: 0.35 });

  // The envelope, with a blank key clipped to it and the seal it will carry.
  const gEnv = group(); const envO = { tag: 'env', layer: 3 }, EW = 2.6, EH = 1.7;
  fill(gEnv, rrect(0, 0, EW, EH, 0.1), { ...envO, color: NAVY }); stroke(gEnv, rrect(0, 0, EW, EH, 0.1), envO);
  stroke(gEnv, [[-EW / 2 + 0.07, EH / 2 - 0.04], [0, 0.2], [EW / 2 - 0.07, EH / 2 - 0.04]], { ...envO, closed: false });
  text(gEnv, P.method, 0.42, 0, -0.5, { ...envO, align: 'center', mono: true, weight: 600 });
  const gKey = group(gEnv); const keyO = { tag: 'env', layer: 3 }, TX = P.teeth.map((_, i, a) => -0.3 + (1.05 / Math.max(1, a.length - 1)) * i);
  const keyParts = [fill(gKey, circle(-0.85, 0, 0.24, 32), { ...keyO, color: NAVY }), stroke(gKey, circle(-0.85, 0, 0.24, 32), keyO), stroke(gKey, circle(-0.85, 0, 0.08, 16), keyO),
    fill(gKey, rrect(0.15, 0, 1.52, 0.18, 0.05), { ...keyO, color: NAVY }), stroke(gKey, rrect(0.15, 0, 1.52, 0.18, 0.05), keyO)];
  const teeth = P.teeth.map((h, i) => { const x = TX[i]; return stroke(gKey, [[x - 0.065, 0.09], [x - 0.065, 0.09 + h], [x + 0.065, 0.09 + h], [x + 0.065, 0.09]], { ...keyO, closed: false }); });
  const cuts = P.teeth.map((h, i) => { const x = TX[i]; return stroke(gKey, [[x - 0.065, 0.09], [x - 0.065, 0.09 + h], [x + 0.065, 0.09 + h], [x + 0.065, 0.09]], { ...keyO, closed: false, color: AMBER, k: 1.6 }); });
  const gSeal = group(gEnv); const sealO = { tag: 'env', layer: 4 };
  const sealParts = [fill(gSeal, circle(0, 0, 0.38, 40), { ...sealO, color: NAVY }), fill(gSeal, circle(0, 0, 0.38, 40), { ...sealO, color: AMBER, a: 0.14 }), stroke(gSeal, circle(0, 0, 0.38, 40), sealO),
    stroke(gSeal, [[-0.17, 0.0], [-0.04, -0.14], [0.2, 0.15]], { ...sealO, closed: false, k: 1.5 })];
  const GA = { env: { a: 0 } };
  setG(items.filter((it) => it.tag === 'env'), GA.env);
  const keyG = { a: 1 }, sealG = { a: 0 }; for (const it of [...keyParts, ...teeth, ...cuts]) it.g2 = keyG; for (const it of sealParts) it.g2 = sealG;

  // The stamp row, one per layout: stamps, the hand-on arrows between them, the seal die and the caption.
  const makeRow = (o) => { const Lo = LAYOUT[o], ro = { tag: 'row', orient: o };
    const stations = P.stamps.map((name, i) => { const s = Lo.st(i), hp = add(s, Lo.head), g = group(); g.position.set(hp[0], hp[1], 0); g.rotation.z = Lo.rot;
      const parts = [fill(g, rrect(0, 0, 1.4, 0.42, 0.08), { ...ro, color: NAVY, layer: 2 }), stroke(g, rrect(0, 0, 1.4, 0.42, 0.08), { ...ro, layer: 2 }),
        stroke(g, rrect(0, 0.36, 0.26, 0.3, 0.04), { ...ro, layer: 2 }), fill(g, rrect(0, 0.68, 0.75, 0.34, 0.15), { ...ro, color: NAVY, layer: 2 }), stroke(g, rrect(0, 0.68, 0.75, 0.34, 0.15), { ...ro, layer: 2 })];
      const lp = add(s, Lo.label); return { g, hp, parts, label: text(world, name, P.labelEm, lp[0], lp[1], { ...ro, align: Lo.align, mono: true }) }; });
    const ss = Lo.st(NS), sh = add(ss, Lo.head), slp = add(ss, Lo.label);
    const die = stroke(world, circle(sh[0], sh[1], 0.44, 48), { ...ro, a: 0.5 }), sealLabel = P.sealGlyph ? stroke(world, [[sh[0] - 0.2, sh[1]], [sh[0] - 0.05, sh[1] - 0.16], [sh[0] + 0.22, sh[1] + 0.17]], { ...ro, closed: false, k: 1.5 })
      : text(world, P.seal, P.labelEm, slp[0], slp[1], { ...ro, align: Lo.align, mono: true });
    const arrows = []; for (let i = 0; i < NS; i++) { const a = add(Lo.st(i), Lo.head), b = add(Lo.st(i + 1), Lo.head), horiz = o === 'L';
      const gap0 = 0.82, gap1 = i === NS - 1 ? 0.48 : 0.82, d = horiz ? [1, 0] : [0, -1], p0 = [a[0] + d[0] * gap0, a[1] + d[1] * gap0], p1 = [b[0] - d[0] * gap1, b[1] - d[1] * gap1];
      const n = [-d[1], d[0]], hb = [p1[0] - d[0] * 0.16, p1[1] - d[1] * 0.16];
      arrows.push([stroke(world, [p0, p1], { ...ro, closed: false, a: 0.8 }), stroke(world, [[hb[0] + n[0] * 0.12, hb[1] + n[1] * 0.12], p1, [hb[0] - n[0] * 0.12, hb[1] - n[1] * 0.12]], { ...ro, closed: false, a: 0.8 })]); }
    return { stations, die, sealLabel, sealHead: sh, arrows }; };
  const row = { L: makeRow('L'), P: makeRow('P') };

  // The ring of doors, one per layout. Each door starts as a plain outline and resolves to LIVE or TWIN ONLY.
  const n = P.services.length, enterIdx = Math.max(0, P.services.findIndex((s) => s.name === P.enter));
  const makeRing = (o) => { const Lo = LAYOUT[o], g = group(); g.position.set(...Lo.ring, 0); const rO = { tag: 'ring', orient: o }, slots = Lo.slots(n), [DW, DH] = Lo.door;
    stroke(g, Lo.outline(), { ...rO, a: 0.25, layer: 0 }); if (Lo.aws) text(g, P.awsLabel, 0.7, 0, 0, { ...rO, align: 'center', weight: 600, a: 0.8 });
    const doors = P.services.map((svc, i) => { const slot = (i - enterIdx + n) % n, [x, y] = slots[slot], dg = group(g); dg.position.set(x, y, 0); const col = svc.live ? AMBER : TEAL;
      const base = fill(dg, rrect(0, 0, DW, DH, 0.12), { ...rO, color: NAVY, layer: 1 }), tint = fill(dg, rrect(0, 0, DW, DH, 0.12), { ...rO, color: col, a: 0, layer: 1 });
      const plain = stroke(dg, rrect(0, 0, DW, DH, 0.12), { ...rO, layer: 2, a: 0.5 }), lit = stroke(dg, rrect(0, 0, DW, DH, 0.12), { ...rO, layer: 2, color: col, dash: svc.live ? 0 : 0.2, a: 0 });
      const name = text(dg, svc.name, Lo.nameEm, 0, 0.33, { ...rO, align: 'center', layer: 2 });
      const word = svc.live ? P.liveLabel : P.twinLabel, pw = textWidth(word, 0.38, { weight: 600 }) + 0.38, pg = group(dg); pg.position.set(0, -0.33, 0);
      const pill = svc.live ? [fill(pg, rrect(0, 0, pw, 0.52, 0.26), { ...rO, color: AMBER, layer: 2 }), text(pg, word, 0.38, 0, 0, { ...rO, align: 'center', weight: 600, color: '#0b1420', layer: 2 })]
        : [stroke(pg, rrect(0, 0, pw, 0.52, 0.26), { ...rO, color: TEAL, dash: 0.12, layer: 2 }), text(pg, word, 0.38, 0, 0, { ...rO, align: 'center', weight: 600, color: '#5fd0c5', layer: 2 })];
      const pa = { a: 0 }; setG(pill, pa); return { svc, slot, base, tint, plain, lit, name, pg, pa }; });
    const W = Lo.wedge, px = -W.d[1], py = W.d[0], e0 = W.o, e1 = [W.o[0] + W.d[0] * W.len, W.o[1] + W.d[1] * W.len];
    const wedge = fill(world, [[e0[0] + px * W.w0, e0[1] + py * W.w0], [e1[0] + px * W.w1, e1[1] + py * W.w1], [e1[0] - px * W.w1, e1[1] - py * W.w1], [e0[0] - px * W.w0, e0[1] - py * W.w0]], { ...rO, color: AMBER, a: 0, layer: 0 });
    return { doors, wedge }; };
  const ring = { L: makeRing('L'), P: makeRing('P') };
  const firstTwin = Math.min(...ring.L.doors.filter((d) => !d.svc.live).map((d) => d.slot));

  // The live path the call leaves: from the seal to the door it enters.
  const flight = (Lo, k) => { const s = Lo.st(NS), b = Math.sin(Math.PI * k); return [mix(s[0], Lo.hover[0], k) + Lo.bump[0] * b, mix(s[1], Lo.hover[1], k) + Lo.bump[1] * b]; };
  const path = {}; for (const o of ['L', 'P']) { const Lo = LAYOUT[o], pts = []; for (let i = 0; i <= 24; i++) pts.push(flight(Lo, i / 24)); pts.push(Lo.edge);
    let l1 = 0; for (let i = 1; i <= 24; i++) l1 += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); const l2 = Math.hypot(Lo.edge[0] - Lo.hover[0], Lo.edge[1] - Lo.hover[1]);
    path[o] = { it: stroke(world, pts, { tag: 'path', closed: false, color: AMBER, k: 1.1, layer: 0, orient: o }), split: l1 / (l1 + l2) }; }

  // The frame: LIVE badge top left; "synthetic data" top right once frosted doors show. Built in pixels at 720p.
  const gUi = group(ui); const uiO = { tag: 'ui', layer: 9 };
  const bw = textWidth(P.badge, 26, { weight: 600 }) + 34; fill(gUi, rrect(bw / 2, -21, bw, 42, 21), { ...uiO, color: AMBER }); text(gUi, P.badge, 26, bw / 2, -21, { ...uiO, align: 'center', weight: 600, color: '#0b1420' });
  const gCap = group(ui); const cap = text(gCap, P.caption, 26, 0, 0, { ...uiO, align: 'center', a: 0 }), cred = text(gCap, P.credLine, 26, 0, 0, { ...uiO, align: 'center', a: 0 });
  const gSyn = group(ui); const syn = text(gSyn, P.synthetic, 26, 0, -21, { ...uiO, align: 'right', color: '#5fd0c5', a: 0 });

  const fitPPU = (b, w, h) => Math.min((w * 0.9) / b[2], (h * 0.58) / b[3]);
  const MOVES = [[T.toTrack, T.toTrack + 0.8, 'leave', 'track', 0], [T.toRow, T.toRow + 0.8, 'track', 'row', 0], [T.out, T.out + 1.3, 'row', 'ring', 0.3]];
  // Where the envelope is: knots it rests at, eased between.
  const knots = (Lo) => { const k = [[T.emerge[1], Lo.exit]]; for (let i = 0; i < NS; i++) k.push([T.stamp[i] - 0.25, Lo.st(i)], [T.stamp[i] + 0.35, Lo.st(i)]); k.push([T.seal - 0.25, Lo.st(NS)]); return k; };
  const KN = { L: knots(LAYOUT.L), P: knots(LAYOUT.P) };
  let W = 0, H = 0;

  function render(t0, w, h) {
    const t = reduced ? T.still : t0, o = w >= h ? 'L' : 'P', Lo = LAYOUT[o], R = row[o], G = ring[o];
    if (w !== W || h !== H) { W = w; H = h; renderer.setSize(w, h, false); }
    // Camera: one continuous move at a time, cubic ease; the pull back to the ring dips wider on the way.
    let from = 'leave', to = 'leave', k = 0, dip = 0; for (const [a, b, f, g, d] of MOVES) { if (t >= a) { from = f; to = g; k = ease(span(t, a, b)); dip = d; } }
    // the tracking shot pans at an even pace along the row, from the first stamp to the seal
    const ax = o === 'L' ? 0 : 1, a0 = Lo.st(0)[ax], a1 = Lo.st(NS)[ax], along = mix(a0, a1, span(t, T.stamp[0] - 0.4, T.seal - 0.2)), shot = (nm) => nm === 'track' ? Lo.track(along) : Lo.shots[nm];
    const A = shot(from), B = shot(to), pa = fitPPU(A, w, h), pb = fitPPU(B, w, h), ppu = Math.exp(mix(Math.log(pa), Math.log(pb), k)) * (1 - dip * Math.sin(Math.PI * k));
    const cx = mix(A[0], B[0], k), cy = mix(A[1], B[1], k) - (0.11 * h) / ppu;
    cam.left = -w / 2 / ppu; cam.right = w / 2 / ppu; cam.top = h / 2 / ppu; cam.bottom = -h / 2 / ppu; cam.position.set(cx, cy, 10); cam.updateProjectionMatrix();
    UW.value = (Math.max(1.1, 1.25 * Math.min(w, h) / 720)) / ppu;
    const pWide = fitPPU(Lo.shots.wide, w, h); bgU.uRes.value.set(w, h); bgU.uPPU.value = 1.1 * pWide * Math.pow(ppu / pWide, 0.6); bgU.uC.value.set(cx * 0.6 / 1.1, cy * 0.6 / 1.1);
    const tagA = { ui: 1 }; for (const tg of TAGS) { const wv = mix((FOCUS[from] || FOCUS.row)[tg] || 0, (FOCUS[to] || FOCUS.row)[tg] || 0, k); tagA[tg] = 0.25 + 0.75 * wv; }
    gWin.position.set(...Lo.win, 0);

    // The envelope: out of the window, station to station, then the flight and the door.
    let pos = Lo.from, sc = 0.4, ea = 0;
    if (t < T.emerge[1]) { const ke = ease(span(t, T.emerge[0], T.emerge[1])); pos = mixP(Lo.from, Lo.exit, ke); sc = mix(0.75, 1, ke); ea = 1; }
    else { sc = 1; ea = 1; const K = KN[o]; pos = K[K.length - 1][1]; for (let i = 0; i < K.length - 1; i++) { if (t >= K[i][0] && t < K[i + 1][0]) { pos = mixP(K[i][1], K[i + 1][1], ease(span(t, K[i][0], K[i + 1][0]))); break; } } }
    const kf = ease(span(t, T.fly[0], T.fly[1])), kIn = ease(span(t, T.enter[0], T.enter[1]));
    if (t >= T.fly[0]) { pos = flight(Lo, kf); sc = mix(1, 0.8, kf); }
    if (t >= T.enter[0]) { const tgt = add(Lo.edge, [Lo.wedge.d[0] * -0.7, Lo.wedge.d[1] * -0.7]); pos = mixP(Lo.hover, tgt, kIn); sc = mix(0.8, 0.3, kIn); ea = 1 - span(t, mix(T.enter[0], T.enter[1], 0.55), T.enter[1]); }
    gEnv.position.set(pos[0], pos[1], 0); gEnv.scale.setScalar(sc); gEnv.rotation.z = (o === 'L' ? 0.05 : -0.05) * Math.sin(Math.PI * kf); GA.env.a = ea;

    // The key: rides beside the envelope, gains a tooth at every strike, then goes inside at the seal.
    const kk = ease(span(t, T.seal - 0.2, T.seal + 0.05)); gKey.position.set(Lo.keyOff[0] * (1 - 0.8 * kk), Lo.keyOff[1] * (1 - 0.8 * kk), 0); gKey.rotation.z = Lo.rot; gKey.scale.setScalar(1.35 * (1 - 0.4 * kk));
    keyG.a = 1 - span(t, T.seal - 0.05, T.seal + 0.1);

    // The stamps: strike, cut, hand on.
    R.stations.forEach((s, i) => { const f = T.stamp[i], p = ease(span(t, f - 0.14, f)) * (1 - ease(span(t, f + 0.12, f + 0.4)));
      s.g.position.set(s.hp[0] + Lo.press[0] * p, s.hp[1] + Lo.press[1] * p, 0); s.label.a = 0.6 + 0.4 * span(t, f - 0.1, f + 0.1);
      teeth[i].draw(span(t, f - 0.02, f + 0.14)); teeth[i].a = span(t, f - 0.02, f); cuts[i].draw(span(t, f - 0.02, f + 0.14)); cuts[i].a = span(t, f - 0.02, f) * (1 - span(t, f + 0.5, f + 0.9));
      const kA = ease(span(t, f + 0.12, f + 0.55)); for (const a of R.arrows[i]) a.draw(kA); R.arrows[i][0].a = 0.8 * (kA > 0 ? 1 : 0); R.arrows[i][1].a = 0.8 * span(t, f + 0.45, f + 0.55); });
    // The seal drops from its die onto the envelope's flap.
    const kS = span(t, T.seal, T.seal + 0.32), rel = [R.sealHead[0] - Lo.st(NS)[0], R.sealHead[1] - Lo.st(NS)[1]];
    gSeal.position.set(mix(rel[0], 0, ease(kS)), mix(rel[1], 0.2, ease(kS)), 0); gSeal.scale.setScalar(mix(1.8, 1, outBack(kS))); sealG.a = span(t, T.seal, T.seal + 0.08);
    R.die.a = 0.5 * (1 - 0.5 * span(t, T.seal, T.seal + 0.2)); R.sealLabel.a = 0.6 + 0.4 * span(t, T.seal + 0.2, T.seal + 0.4);

    // The path: drawn behind the envelope as it flies, finished as it goes in.
    for (const oo of ['L', 'P']) { const pp = path[oo]; pp.it.draw(t < T.enter[0] ? pp.split * kf : mix(pp.split, 1, kIn)); pp.it.a = kf > 0 ? 1 : 0; }

    // The doors resolve in turn, clockwise from the one the call enters.
    for (const d of G.doors) { const tr = T.resolve + d.slot * T.resolveStep, kr = ease(span(t, tr, tr + 0.35)), live = d.svc.live;
      d.plain.a = 0.5 * (1 - kr); d.lit.a = kr; d.tint.a = (live ? 0.12 : 0.08) * kr; d.name.a = 0.7 + 0.3 * kr; d.pa.a = span(t, tr + 0.1, tr + 0.3); d.pg.scale.setScalar(mix(0.6, 1, outBack(span(t, tr + 0.1, tr + 0.4))));
      if (d.slot === 0) d.tint.a += 0.1 * span(t, mix(T.enter[0], T.enter[1], 0.5), T.enter[1]) * (1 - 0.4 * span(t, T.enter[1], T.enter[1] + 0.6)); }
    G.wedge.a = 0.14 * span(t, mix(T.enter[0], T.enter[1], 0.4), T.enter[1]);

    // The frame.
    const s = Math.min(w, h) / 720; uiCam.right = w; uiCam.bottom = -h; uiCam.updateProjectionMatrix();
    gUi.position.set(Math.round(0.05 * w), -Math.round(0.05 * h), 0); gUi.scale.setScalar(s);
    gSyn.position.set(w - Math.round(0.05 * w), -Math.round(0.05 * h), 0); gSyn.scale.setScalar(s);
    gCap.position.set(w / 2, -Math.round(0.75 * h), 0); gCap.scale.setScalar(s);
    cap.a = 0.9 * span(t, T.caption[0], T.caption[0] + 0.4) * (1 - span(t, T.caption[1], T.caption[1] + 0.3));
    cred.a = span(t, T.credLine[0], T.credLine[0] + 0.4) * (1 - span(t, T.credLine[1], T.credLine[1] + 0.3));
    const ft = T.resolve + firstTwin * T.resolveStep; syn.a = span(t, ft + 0.1, ft + 0.4);

    for (const it of items) { const op = it.orient && it.orient !== o ? 0 : it.a * (it.g ? it.g.a : 1) * (it.g2 ? it.g2.a : 1) * (tagA[it.tag] ?? 1); it.mesh.visible = op > 0.003; it.set(op); }
    renderer.clear(); renderer.render(bgScene, bgCam); renderer.render(world, cam); renderer.render(ui, uiCam);
  }
  return { render, dispose() { for (const x of trash) x.dispose(); renderer.dispose(); } };
}
