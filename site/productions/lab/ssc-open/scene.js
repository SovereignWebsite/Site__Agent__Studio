// The frame of "One string, many fields": the cover at the start, then the workshop, the call to get involved and the
// credits at the end. One amber string runs through all of it. On the cover it trembles across the night sky above a
// river plain (a silver bend, rows of green fields, a thread of light sung across them). For the workshop seven points
// of light lift off the string in a loose arc and drift into one bright point, Guwahati, while the string is drawn down
// to it and the thread rises into it from the fields. To get involved the string straightens into a line, the seven
// points ride it as beads, and it leads to the address. The credits sit calmly between the string and the fields.
// Everything is laid out in pixels under an orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'ssc-open',
  title: 'One string, many fields: the frame',
  beat: 'The cover, then the frame closes: seven lights lift off the one string and gather at Guwahati, the string becomes the line to the address, and the credits rest between string and fields.',
  seconds: 29,
  sources: [
    { claim: 'The second Seven Sisters International Music Workshop, Guwahati, Monday 31 May to Saturday 5 June 2027; both 2027 events subject to suitable sponsorship; ways to help',
      url: 'https://sevensistersconservatoire.org/get-involved/', title: '2027 Events & Collaboration', publisher: 'Seven Sisters Conservatoire' },
  ],
};

// Inter, from the newsreel desk's fonts (not copied); system sans if it cannot load.
const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
// The designer's palette (29 Nov 2026): one indigo base, amber string, silver river, pale green song thread, paper words.
const C = { ink: '#f3ead8', dim: '#9aa3b8' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const V = { amber: hex('#f2b45a'), silver: hex('#c9d3d9'), green: hex('#b9d9a8'), ink: hex('#f3ead8'), base: hex('#12142e') };

// The words, exactly, in one place. A run is [text, colour, weight]; a paragraph is a list of runs.
const W = {
  head: [[['One string,', C.ink]], [['many fields', C.ink]]],
  sub: 'Two folk traditions from Assam',
  title: ['Seven Sisters', 'International Music Workshop'],
  young: 'for young musicians from across the North East',
  date: '31 May to 5 June 2027',
  venue: 'Guwahati or the Bodoland Territorial Region', // the venue is still open (decided end of February 2027)
  living: 'a place for the living folk traditions of Assam, presented with the communities that keep them',
  place: 'Assam',
  spons: 'Subject to suitable sponsorship',
  kick: 'From its page: share an idea or offer',
  addr: ['sevensistersconservatoire.org', '/get-involved'],
  roles: ['Ideas', 'Sponsors', 'Venues', 'Artists', 'Broadcasters', 'Educators', 'Volunteers'],
  credits: [
    [['Kushan Gaan:', C.ink, 600], [' Koch-Rajbongshi community, Goalpara and Dhubri (lower Assam)', C.ink, 400]],
    [['Oi Nitom:', C.ink, 600], [' Mising community, Dhemaji, Lakhimpur, Majuli (Assam)', C.ink, 400]],
    [['Sources:', C.ink, 600], [' Wikipedia · A.\u00a0Barua\u00a0(2015) · The\u00a0Sentinel\u00a0(2024) · sevensistersconservatoire.org', C.ink, 400]],
    [['A draft for review; not yet approved by the Seven Sisters Conservatoire', C.ink, 400]],
    [['Drawn in code · Voice made by AI', '#c3c9d6', 400]],
  ],
};

// When things happen (seconds from the scene's start).
const T = { cover: 6, rise: [6.3, 8.2], meet: [10.2, 13.2], workshopEnd: 16, involve: 16, credits: 24, end: 29 };

// Layouts in pixels. port keeps the bottom 26% clear of words and action until the credits; land keeps the bottom 20%.
const LAY = {
  port: { W: 720, H: 1280, hor: 742, f: 600, cx: 360,
    str: { y: 318, x0: -20, x1: 740 }, head: [[360, 476], [360, 560], 74], sub: [360, 640, 34],
    thread: [[34, 852], [360, 772], [690, 840]], answer: [[650, 858], [330, 806], [70, 856]], threadB: [[700, 850], [540, 708], [360, 690]],
    title: [[360, 130, 46], [360, 178, 34]], young: [360, 218, 26], date: [360, 264, 30], venue: [360, 302, 30], spons: [360, 340, 30], living: [360, 398, 26, 620],
    strW: 476, gw: [360, 690], place: [360, 750, 34],
    arc: { x0: 92, x1: 628, y: 600, lift: 76 },
    kick: [360, 560, 26], addr: [[360, 616], [360, 672], 46, 640], roles: [[360, 796], null, 26, 640],
    cred: { top: 300, w: 616, px: 29, gap: 30 }, credStr: 150 },
  land: { W: 1280, H: 720, hor: 412, f: 640, cx: 640,
    str: { y: 112, x0: -20, x1: 1300 }, head: [[640, 214], [640, 292], 70], sub: [640, 360, 32],
    thread: [[70, 472], [640, 410], [1210, 466]], answer: [[1100, 476], [700, 444], [230, 470]], threadB: [[1220, 474], [960, 456], [640, 450]],
    title: [[640, 82, 44], null], young: [640, 118, 26], date: [640, 156, 30], venue: [640, 192, 30], spons: [640, 228, 30], living: [640, 276, 26, 1000],
    strW: 326, gw: [640, 450], place: [640, 498, 30],
    arc: { x0: 250, x1: 1030, y: 404, lift: 48 },
    kick: [640, 290, 26], addr: [[640, 346], null, 50, 1120], roles: [[640, 446], null, 26, 1120],
    cred: { top: 112, w: 1080, px: 28, gap: 22 }, credStr: 70 },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const win = (t, a, b, fi = 0.6, fo = 0.5) => Math.min(sstep((t - a) / fi), 1 - sstep((t - (b - fo)) / fo)); // fade in at a, out by b
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const bez = (a, c, b, u) => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([400, 600].map(async (wt) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${wt}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(wt) }); await f.load(); document.fonts.add(f); })); } catch (e) { /* system sans */ }
  const rnd = prng(31052027);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));

  // ---- the backdrop: night sky, a low amber glow on the horizon, the river plain in perspective ----
  const bgU = { uRes: { value: new THREE.Vector2(720, 1280) }, uT: { value: 0 }, uHor: { value: 742 }, uF: { value: 600 }, uCx: { value: 360 },
    uPlain: { value: 1 }, uGlow: { value: 1 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uT, uHor, uF, uCx, uPlain, uGlow;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
      float riverW(float z){ return 0.22 + 0.08 * sin(0.47 * z + 2.0) + 0.04 * sin(1.3 * z); }
      float riverX(float z){ return 0.55 * sin(0.33 * z + 1.25) + 0.16 * sin(0.95 * z + 0.4) - 0.05; }
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
        vec3 ind0 = vec3(0.071, 0.078, 0.18) * 0.82, ind1 = vec3(0.071, 0.078, 0.18) * 1.45, rose = vec3(0.949, 0.706, 0.353);
        float k = clamp(p.y / uHor, 0.0, 1.0);
        vec3 col = mix(ind0, ind1, pow(k, 1.6));
        float gl = exp(-pow((uHor - p.y) / (uRes.y * 0.075), 2.0));
        col += rose * gl * 0.13 * uGlow;
        float dy = p.y - uHor;
        if (dy > 0.0) {
          float z0 = uF / dy, wx = (p.x - uCx) * z0 / uF, z = z0 + uT * 0.09; // the plain glides towards us, very slowly
          // fields: plots in rows, each its own green, crop rows across or along, dark bunds between
          float row = floor(z / 0.46), rh = h21(vec2(row, 3.1)), pw = 0.55 + 0.8 * rh;
          vec2 g = vec2(wx / pw + rh * 7.0, z / 0.46);
          vec2 id = floor(g), f = fract(g); float hsh = h21(id);
          vec3 green = mix(vec3(0.27, 0.47, 0.27), vec3(0.62, 0.78, 0.52), hsh * hsh) * (0.55 + 0.35 * h21(id + 5.0));
          float rowsA = sin(wx * 38.0) * 0.5 + 0.5, rowsB = sin(z * 30.0) * 0.5 + 0.5;
          float rows = mix(rowsA, rowsB, step(0.75, h21(id + 3.0)));
          float fw = mix(fwidth(wx * 38.0), fwidth(z * 30.0), step(0.75, h21(id + 3.0)));
          rows = mix(rows, 0.5, clamp(fw * 0.7, 0.0, 1.0));
          green *= 0.84 + 0.24 * rows;
          vec2 e = min(f, 1.0 - f); vec2 bw = vec2(fwidth(g.x), fwidth(g.y));
          float bund = max(smoothstep(bw.x * 1.2 + 0.01, 0.01, e.x), smoothstep(bw.y * 1.2 + 0.015, 0.015, e.y));
          green = mix(green, vec3(0.06, 0.09, 0.09), bund * 0.7 * (1.0 - clamp((bw.x + bw.y) * 1.6, 0.0, 1.0)));
          // the river: water, not a road. Width that breathes along its length, ragged soft banks, the sky's glow held in it,
          // a shimmer that drifts down its length and a few glints
          float rx = riverX(z), across = wx - rx, rw = riverW(z) + (vn(vec2(z * 1.7, 3.0)) - 0.5) * 0.05;
          float dr = abs(across) - rw, aw = fwidth(dr) * 1.2 + 1e-4;
          float water = smoothstep(aw, -aw, dr), bank = smoothstep(aw + 0.07, 0.0, abs(dr)) * (1.0 - water);
          // ripples as broken horizontal streaks (how water looks in perspective), drifting down the river
          float fd = clamp(fwidth(z * 16.0) * 0.8, 0.0, 1.0);
          float st1 = vn(vec2(wx * 2.6 + 1.7, z * 16.0 - uT * 1.1)), st2 = vn(vec2(wx * 6.0 - 3.1, z * 34.0 - uT * 1.7));
          float streak = pow(st1, 3.0) * 0.7 + pow(st2, 4.0) * 0.6;
          streak = mix(streak, 0.18, fd);
          float slow = vn(vec2(wx * 1.2, z * 1.4 - uT * 0.35));
          float refl = smoothstep(1.0, 12.0, z0);
          float mid = 1.0 - smoothstep(0.0, 1.0, abs(across) / max(rw, 1e-3));
          vec3 deep = mix(vec3(0.42, 0.46, 0.55), vec3(0.788, 0.827, 0.851) * 0.95, refl) + rose * 0.22 * refl * refl;
          vec3 silver = deep * (0.75 + 0.35 * slow * (0.5 + 0.5 * mid)) + vec3(0.85, 0.88, 0.9) * streak * (0.75 + 0.5 * mid);
          vec3 ground = mix(green, silver, water);
          ground = mix(ground, vec3(0.05, 0.07, 0.08), bank * 0.6);
          // haze toward the horizon, a little darkness close by
          float haze = 1.0 - exp(-z * 0.075);
          vec3 hz = mix(ind1, rose * 0.4 + ind1 * 0.6, 0.3 * uGlow);
          ground = mix(ground, hz, haze);
          ground *= mix(0.78, 1.0, smoothstep(1.0, 3.0, z));
          col = mix(col, mix(ind1 * 0.9, ground, uPlain), smoothstep(0.0, 1.5, dy));
        }
        vec2 c = (p / uRes - 0.5) * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.7;
        col *= 1.0 - 0.38 * smoothstep(0.35, 0.95, length(c));
        col += (h21(p + 0.37) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---- ribbons: the string and the threads, as soft lines drawn along a polyline ----
  const ribbon = (n, col, order) => {
    const pos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), idx = [];
    for (let i = 0; i < n; i++) { uv[i * 4] = i / (n - 1); uv[i * 4 + 1] = 0; uv[i * 4 + 2] = i / (n - 1); uv[i * 4 + 3] = 1; if (i < n - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
    const geo = keep(new THREE.BufferGeometry()); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
    const u = { uW: { value: 30 }, uCore: { value: 1.6 }, uCol: { value: new THREE.Vector3(...col) }, uI: { value: 1 }, uGlowI: { value: 0.5 }, uA: { value: 0 }, uB: { value: 1 }, uPulse: { value: -1 }, uL: { value: 100 }, uBlur: { value: 0 } };
    const m = new THREE.Mesh(geo, keep(new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec2 vUv; uniform float uW, uCore, uI, uGlowI, uA, uB, uPulse, uL, uBlur; uniform vec3 uCol;
        void main(){ float s = vUv.x, across = abs(vUv.y - 0.5) * 2.0 * uW;
          float env = sin(3.14159 * s); float core = uCore + uBlur * env;
          float cr = smoothstep(core + 1.0, core - 0.6, across) * (uCore + 0.6) / (core + 0.6);
          float sg = 4.5 + uBlur * env * 0.5;
          float glow = (exp(-across * across / (2.0 * sg * sg)) * 0.8 + exp(-across * across / 200.0) * 0.25) * uGlowI;
          float vis = smoothstep(uA - 0.004, uA + 0.004, s) * smoothstep(uB + 0.004, uB - 0.004, s);
          float head = uPulse < 0.0 ? 0.0 : exp(-abs(s - uPulse) * uL / 26.0);
          vec3 c = uCol * (cr + glow) * uI + vec3(1.0) * cr * 0.25 * uI + (uCol + 0.6) * head * (cr * 1.4 + glow * 1.6) * uI;
          gl_FragColor = vec4(c * vis, 1.0); }` })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m);
    return { m, u, set(P, wd) { // P: [[x, y], ...] in pixels, n of them
      u.uW.value = wd; let len = 0;
      for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
        const nx = -dy * wd, ny = dx * wd, o = i * 6; pos[o] = P[i][0] + nx; pos[o + 1] = -(P[i][1] + ny); pos[o + 3] = P[i][0] - nx; pos[o + 4] = -(P[i][1] - ny);
        if (i) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); }
      u.uL.value = len; geo.attributes.position.needsUpdate = true; } };
  };
  const NS = 140, NT = 72;
  const str = ribbon(NS, V.amber, 3), thrA = ribbon(NT, V.green, 2), thrB = ribbon(NT, V.green, 2), thrC = ribbon(NT, V.green, 2);

  // ---- points: stars, the seven lights, Guwahati, the ends of the threads ----
  const NSTAR = 90, NP = NSTAR + 7 + 1 + 6;
  const pPos = new Float32Array(NP * 3), pSize = new Float32Array(NP), pCol = new Float32Array(NP * 3), pI = new Float32Array(NP), pCore = new Float32Array(NP);
  const pGeo = keep(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1)); pGeo.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aI', new THREE.BufferAttribute(pI, 1)); pGeo.setAttribute('aCore', new THREE.BufferAttribute(pCore, 1));
  const pts = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSize, aI, aCore; attribute vec3 aCol; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vCol = aCol; vI = aI; vSize = aSize; vCore = aCore; gl_PointSize = aSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c) * vSize, d = r - vCore;
        float core = smoothstep(0.9, -0.9, d), halo = exp(-max(d, 0.0) / (vCore * 0.9 + 2.5)) * 0.55 + exp(-max(d, 0.0) / (vSize * 0.16)) * 0.18;
        float edge = 1.0 - smoothstep(0.38, 0.5, length(c));
        vec3 col = vCol * (core + halo) + vec3(1.0) * core * 0.45;
        gl_FragColor = vec4(col * vI * edge, 1.0); }` })));
  pts.frustumCulled = false; pts.renderOrder = 4; scene.add(pts);
  const setP = (i, x, y, size, core, col, I) => { pPos[i * 3] = x; pPos[i * 3 + 1] = -y; pSize[i] = size; pCore[i] = core; pCol[i * 3] = col[0]; pCol[i * 3 + 1] = col[1]; pCol[i * 3 + 2] = col[2]; pI[i] = I; };
  const stars = []; for (let i = 0; i < NSTAR; i++) stars.push({ u: rnd(), v: Math.pow(rnd(), 1.3), s: 0.6 + rnd() * 1.1, ph: rnd() * 6.28, sp: 0.4 + rnd() * 0.9, b: 0.12 + rnd() * 0.4 });
  const SEVEN_T = [V.ink, V.amber, V.silver, V.ink, V.green, V.silver, V.amber].map((c) => c.map((v, i) => lerp(v, V.ink[i], 0.45)));
  const seven = []; for (let i = 0; i < 7; i++) seven.push({ jx: (rnd() - 0.5) * 34, jy: (rnd() - 0.5) * 40, ph: rnd() * 6.28, delay: rnd() * 0.5 });

  // ---- words: canvas textures on planes, drawn at twice the size ----
  const meas = document.createElement('canvas').getContext('2d');
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  const flat = (tx, order) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const font = (px, wt) => `${wt} ${px * 2}px ${FONT}`;
  // lines: [[ [text, colour, weight?], ... ], ...]; drawn centred, with a soft dark shadow for contrast
  const block = (lines, px, wt = 400, lh = 1.28, align = 'center', pill = null, back = false) => {
    const widths = lines.map((runs) => runs.reduce((s, r) => { meas.font = font(px, r[2] || wt); return s + meas.measureText(r[0]).width; }, 0));
    const padX = pill ? px * 0.9 : px * 0.6, padY = pill ? px * 0.42 : px * 0.5;
    const cw = Math.ceil(Math.max(...widths) + padX * 4), ch = Math.ceil(lines.length * px * 2 * lh + padY * 4);
    const m = flat(tex(cw, ch, (g, w, h) => {
      if (back) { g.fillStyle = 'rgba(14, 16, 46, 0.78)'; g.beginPath(); g.roundRect(0, 0, w, h, px * 0.9); g.fill(); }
      if (pill) { g.fillStyle = 'rgba(14, 16, 48, 0.86)'; g.beginPath(); g.roundRect(3, 3, w - 6, h - 6, (h - 6) / 2); g.fill(); g.strokeStyle = pill; g.lineWidth = 3; g.stroke(); }
      g.textBaseline = 'middle';
      lines.forEach((runs, li) => { let x = align === 'center' ? (w - widths[li]) / 2 : padX * 2; const y = padY * 2 + (li + 0.5) * px * 2 * lh + px * 0.1;
        for (const r of runs) { g.font = font(px, r[2] || wt); g.shadowColor = 'rgba(6, 8, 26, 0.85)'; g.shadowBlur = pill || back ? 0 : px * 0.5; g.fillStyle = r[1]; g.fillText(r[0], x, y); x += g.measureText(r[0]).width; } });
    }), 9);
    m.scale.set(cw / 2, ch / 2, 1); m.userData = { w: cw / 2, h: ch / 2, tw: Math.max(...widths) / 2 }; return m;
  };
  // wrap a paragraph of runs into lines no wider than maxW (pixels at 1x)
  const wrap = (runs, px, maxW, wt = 400) => {
    const words = []; for (const r of runs) r[0].split(/(?<= )/).forEach((s) => s && words.push([s, r[1], r[2] || wt]));
    const lines = []; let cur = [], cw = 0;
    for (const wd of words) { meas.font = font(px, wd[2]); const ww = meas.measureText(wd[0]).width / 2, wtrim = meas.measureText(wd[0].trimEnd()).width / 2;
      if (cur.length && cw + wtrim > maxW) { lines.push(cur); cur = []; cw = 0; if (wd[0].trim() === '') continue; }
      if (!cur.length) wd[0] = wd[0].trimStart();
      cur.push(wd); meas.font = font(px, wd[2]); cw += meas.measureText(wd[0]).width / 2; }
    if (cur.length) lines.push(cur);
    return lines.map((ln) => { const last = ln[ln.length - 1]; last[0] = last[0].trimEnd(); return ln; });
  };
  const fit = (text, px, wt, maxW) => { meas.font = font(px, wt); const w = meas.measureText(text).width / 2; return w > maxW ? Math.floor(px * maxW / w) : px; };

  const words = {};
  for (const k of ['port', 'land']) {
    const L = LAY[k], o = {};
    o.head = W.head.map((runs) => block([runs.map((r) => [r[0], r[1], 600])], L.head[2], 600, 1.15));
    o.sub = block([[[W.sub, C.ink]]], L.sub[2], 400);
    o.title = L.title[1] ? [block([[[W.title[0], C.ink]]], L.title[0][2], 600, 1.15), block([[[W.title[1], C.ink]]], L.title[1][2], 400, 1.15)]
      : [block([[[W.title.join(' '), C.ink]]], L.title[0][2], 600, 1.15)];
    o.young = block([[[W.young, C.dim]]], L.young[2], 400);
    o.kick = block([[[W.kick, C.ink]]], L.kick[2], 400);
    o.date = block([[[W.date, C.ink, 600]]], L.date[2], 600);
    o.venue = block([[[W.venue, C.ink, 600]]], L.venue[2], 600);
    o.living = block(W.living.split(/(?<=,) /).map((ln) => [[ln, C.dim, 400]]), L.living[2], 400, 1.28); // broken after the comma, in both formats
    o.place = block([[[W.place, C.ink]]], L.place[2], 600);
    o.spons = block([[[W.spons, C.ink]]], L.spons[2], 600);
    if (L.addr[1]) { const px = Math.min(fit(W.addr[0], L.addr[2], 600, L.addr[3]), L.addr[2]); o.addr = [block([[[W.addr[0], C.ink]]], px, 600, 1.1), block([[[W.addr[1], C.ink]]], px, 600, 1.1)]; }
    else { const s = W.addr.join(''), px = fit(s, L.addr[2], 600, L.addr[3]); o.addr = [block([[[s, C.ink, 600]]], px, 600, 1.1)]; }
    const rolesRuns = (list) => [[list.join(' · '), C.dim, 400]];
    const rpx = k === 'port' ? L.roles[2] : fit(W.roles.join(' · '), L.roles[2], 400, L.roles[3]);
    o.roles = [k === 'port' ? block([rolesRuns(W.roles.slice(0, 4)), rolesRuns(W.roles.slice(4))], rpx, 400, 1.4, 'center', null, true)
      : block([rolesRuns(W.roles)], rpx, 400, 1.3, 'center', null, true)];
    o.cred = W.credits.map((runs) => { const lines = wrap(runs, L.cred.px, L.cred.w, 400); const m = block(lines, L.cred.px, 400, 1.3); m.userData.lines = lines.length; return m; });
    words[k] = o;
  }
  const allWords = (o) => [...o.head, o.sub, ...o.title, o.young, o.kick, o.date, o.venue, o.living, o.place, o.spons, ...o.addr, ...o.roles, ...o.cred];
  const show = (m, x, y, a, dy = 0) => { m.visible = a > 0.003; m.position.set(x, -(y + dy * (1 - a)), 0); m.material.opacity = a; };

  // ---- the frame at time t ----
  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), port = h >= w, key = port ? 'port' : 'land', L = LAY[key], O = words[key];
    camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix();
    const sx = w / L.W, sy = h / L.H, X = (p) => [p[0] * sx, p[1] * sy];
    for (const k of ['port', 'land']) if (k !== key) allWords(words[k]).forEach((m) => (m.visible = false));

    // phases
    const coverOut = sstep((t - 6.0) / 0.7);                 // cover words leave
    const pull = s5((t - 7.0) / 3.2) * (1 - s5((t - 16.0) / 1.4));  // the string drawn down to Guwahati
    const toLine = s5((t - 16.0) / 1.6);                      // the string becomes the line to the address
    const toCred = s5((t - 24.0) / 1.4);                      // the credits settle
    const plain = lerp(1, 0.42, sstep((t - 6.2) / 2.0)) * (1 - toLine * 0.25) + toCred * 0.12; // the plain steps back behind the words
    bgU.uRes.value.set(w, h); bgU.uT.value = t; bgU.uHor.value = L.hor * sy; bgU.uF.value = L.f * sy; bgU.uCx.value = L.cx * sx; bgU.uPlain.value = plain; bgU.uGlow.value = 1 - 0.3 * toLine + 0.2 * toCred;

    // words first, so the stars can keep out of their way
    const P = (p) => [p[0] * sx, p[1] * sy];
    const coverA = reduced ? 1 : 1 - coverOut;
    O.head.forEach((m, i) => show(m, ...P(L.head[i]), coverA));
    show(O.sub, ...P(L.sub), coverA);
    const wOut = 1 - sstep((t - 15.7) / 0.5);
    O.title.forEach((m, i) => show(m, ...P(L.title[i]), sstep((t - 6.6 - i * 0.25) / 0.6) * wOut, 14));
    show(O.young, ...P(L.young), sstep((t - 7.0) / 0.6) * wOut, 10);
    show(O.date, ...P(L.date), sstep((t - 7.3) / 0.6) * wOut, 10);
    show(O.venue, ...P(L.venue), sstep((t - 7.5) / 0.6) * wOut, 10);
    show(O.living, ...P(L.living), sstep((t - 9.0) / 0.7) * wOut, 8);
    show(O.spons, ...P(L.spons), sstep((t - 7.8) / 0.5) * wOut, 8);
    show(O.place, ...P(L.place), sstep((t - 10.9) / 0.6) * wOut, 8); // only once both threads have met at the point
    const iOut = 1 - sstep((t - 23.6) / 0.5);
    show(O.kick, ...P(L.kick), sstep((t - 16.8) / 0.6) * iOut, 8);
    O.addr.forEach((m, i) => show(m, ...P(L.addr[i]), sstep((t - 17.0 - i * 0.2) / 0.7) * iOut, 10));
    O.roles.forEach((m) => show(m, ...P(L.roles[0]), sstep((t - 18.6) / 0.7) * iOut, 8));
    let cy = L.cred.top * sy;
    const heights = O.cred.map((m) => m.userData.lines * L.cred.px * 1.3);
    const total = heights.reduce((q, v) => q + v, 0) + L.cred.gap * (O.cred.length - 1);
    if (port) cy = (L.H * 0.5 - total / 2 - 130) * sy;
    O.cred.forEach((m, i) => { show(m, w / 2, cy + heights[i] / 2, sstep((t - 24.2 - i * 0.12) / 0.5), 12); cy += (heights[i] + L.cred.gap) * sy; });
    const boxes = allWords(O).filter((m) => m.visible).map((m) => [m.position.x, -m.position.y, m.userData.tw + 16, m.userData.h * 0.5 + 12, m.material.opacity]);
    const clear = (x, y) => { let k = 1; for (const [bx, by, hw, hh, a] of boxes) if (Math.abs(x - bx) < hw && Math.abs(y - by) < hh) k *= 1 - a; return k; };

    // the underline the string lands as: under the address's last line, as wide as the address
    const am = O.addr[O.addr.length - 1];
    const tw = Math.max(...O.addr.map((m) => m.userData.tw));
    const ul = { y: (L.addr[O.addr.length - 1][1] * sy) + am.userData.h * 0.37, x0: L.addr[0][0] * sx - tw / 2, x1: L.addr[0][0] * sx + tw / 2 };

    // the string
    const gw = X(L.gw), lnY = ul.y, crY = L.credStr * sy;
    let sY = lerp(L.str.y, L.strW, sstep((t - 6.4) / 2.5)) * sy, x0 = L.str.x0 * sx, x1 = L.str.x1 * sx;
    sY = lerp(sY, lnY, toLine); x0 = lerp(x0, ul.x0, toLine); x1 = lerp(x1, ul.x1, toLine);
    sY = lerp(sY, crY, toCred); x0 = lerp(x0, L.str.x0 * sx, toCred); x1 = lerp(x1, L.str.x1 * sx, toCred);
    const amp = (port ? 7 : 6) * (1 - 0.65 * pull) * (1 - 0.85 * toLine) * (1 - 0.4 * toCred);
    const SP = [];
    for (let i = 0; i < NS; i++) { const u = i / (NS - 1), x = lerp(x0, x1, u);
      const k = x < gw[0] ? clamp((x - x0) / (gw[0] - x0)) : clamp((x1 - x) / (x1 - gw[0])), yv = sY + (gw[1] - sY) * (1 - (1 - k) * (1 - k));
      const env = Math.sin(Math.PI * u);
      const tr = amp * (env * Math.sin(t * 5.1) * 0.8 + Math.sin(Math.PI * 3 * u) * Math.sin(t * 7.3 + 1.1) * 0.35 + Math.sin(Math.PI * 2 * u) * Math.sin(t * 3.2 + 0.4) * 0.25);
      SP.push([x, lerp(sY, yv, pull) + tr]); }
    // while it becomes the underline, it is drawn from the left as it lands
    const land = sstep((t - 16.4) / 1.6);
    str.set(SP, 34); str.u.uI.value = 1.0 - 0.15 * toCred; str.u.uBlur.value = amp * 0.55; str.u.uCore.value = port ? 1.8 : 1.6; str.u.uGlowI.value = lerp(0.55, 0.4, toLine * (1 - toCred));
    str.u.uB.value = 1;
    const pluck = t < 6.5 ? ((t * 0.16 + 0.12) % 1) : (t > 16.4 && t < 24 ? (t < 18.0 ? land : 0.03 + 0.97 * (((t - 18.0) * 0.22) % 1)) : -1);
    str.u.uPulse.value = t < 6.5 ? pluck * (1 - coverOut) - coverOut : pluck;

    // the threads of light: on the cover one crosses the fields and a second answers it; for the workshop two rise into Guwahati, from the sides
    const ta = L.thread.map(X), tb = L.threadB.map(X), tc = L.answer.map(X), rise = s5((t - 7.2) / 3.0) * (1 - s5((t - 16.0) / 1.0));
    const shape = s5((t - 7.2) / 3.0), aEnd = L2(ta[2], gw, shape), aC = L2(ta[1], [lerp(ta[0][0], gw[0], 0.55), gw[1] + 6 * sy], shape);
    const PA = []; for (let i = 0; i < NT; i++) PA.push(bez(ta[0], aC, aEnd, i / (NT - 1)));
    thrA.set(PA, 26); const thrI = (1 - s5((t - 16.0) / 1.0)) * (1 - 0.35 * pull) + toCred * 0.5;
    thrA.u.uI.value = thrI; thrA.u.uCore.value = 1.4; thrA.u.uGlowI.value = 0.6;
    thrA.u.uPulse.value = t < 6.6 ? ((t * 0.21 + 0.55) % 1) * (1 - coverOut) - coverOut : (t < 16 && t > 7.5 ? 0.15 + 0.85 * (((t - 7.5) * 0.3) % 1) : -1);
    const PB = []; for (let i = 0; i < NT; i++) PB.push(bez(tb[0], tb[1], tb[2], i / (NT - 1)));
    thrB.set(PB, 26); thrB.u.uI.value = rise; thrB.u.uB.value = s5((t - 7.6) / 3.0); thrB.u.uCore.value = 1.3; thrB.u.uGlowI.value = 0.55;
    thrB.u.uPulse.value = t > 9 && t < 16 ? (((t - 9) * 0.3) % 1) : -1;
    const ans = reduced ? 0 : s5((t - 1.6) / 2.4), ansI = 1 - sstep((t - 6.0) / 0.8);
    const PCa = []; for (let i = 0; i < NT; i++) PCa.push(bez(tc[0], tc[1], tc[2], i / (NT - 1)));
    thrC.set(PCa, 24); thrC.u.uI.value = ansI * 0.85; thrC.u.uB.value = ans; thrC.u.uCore.value = 1.2; thrC.u.uGlowI.value = 0.5;
    thrC.u.uPulse.value = ans > 0.001 && ans < 0.999 ? ans : -1; thrC.m.visible = ans > 0.001 && ansI > 0.001;
    if (toCred > 0) { const PC = []; for (let i = 0; i < NT; i++) PC.push(bez(ta[0], ta[1], ta[2], i / (NT - 1))); thrA.set(PC, 26); thrA.u.uI.value = toCred * 0.75; thrA.u.uPulse.value = -1; }

    // points
    let pi = 0; const horY = L.hor * sy;
    for (const st of stars) { const x = st.u * w, y = st.v * (horY - 40 * sy); const tw2 = 0.75 + 0.25 * Math.sin(t * st.sp + st.ph);
      const nearPt = gOnAt(t) * clamp(Math.hypot(x - gw[0], y - gw[1]) / (90 * sy));
      setP(pi++, x, y, 9, st.s, V.silver, st.b * tw2 * (1 - 0.6 * smoothstepRange(y, sY - 30, sY + 30)) * (1 - 0.4 * toLine) * clear(x, y) * (gOnAt(t) > 0 ? nearPt : 1)); }
    // the seven: born on the string, lifted into a loose arc, drawn together into Guwahati; then beads that ride into the underline
    const A = L.arc;
    for (let i = 0; i < 7; i++) { const sv = seven[i], u = i / 6;
      const born = s5((t - T.rise[0] - sv.delay) / (T.rise[1] - T.rise[0]));
      const onStr = SP[Math.round(lerp(0.12, 0.88, u) * (NS - 1))];
      const arc = [lerp(A.x0, A.x1, u) * sx + sv.jx * sx, (A.y - A.lift * Math.sin(Math.PI * u)) * sy + sv.jy * sy];
      const drift = [Math.sin(t * 0.7 + sv.ph) * 6 * sx, Math.cos(t * 0.6 + sv.ph) * 5 * sy];
      let p = L2(onStr, [arc[0] + drift[0], arc[1] + drift[1]], born);
      const meet = s5((t - T.meet[0] - sv.delay * 0.4) / (T.meet[1] - T.meet[0]));
      p = L2(p, gw, meet);
      // on the line they ride from the left to the right end and go into it
      const ride = s5((t - 17.7 - (1 - u) * 0.25) / 1.3), fb = lerp(0.06 + 0.88 * u, 0.995, ride), bead = SP[Math.round(fb * (NS - 1))];
      const onLine = s5((t - 16.1) / 0.9);
      p = L2(p, bead, onLine);
      p = L2(p, [lerp(0.1, 0.9, u) * w, crY], toCred);
      const gone = t > 16 && t < 24 ? sstep((t - 18.5 - (1 - u) * 0.3) / 0.7) : 0;
      const I = born * (1 - 0.85 * meet * (1 - onLine)) * (1 - gone) + toCred * 0.65 * (t > 24 ? 1 : 0);
      const size = (t > 16 && t < 24.5 ? 36 : 46) * Math.min(sx, sy) * (port ? 1 : 1.05);
      setP(pi++, p[0], p[1], size * (1 + 0.08 * Math.sin(t * 1.3 + sv.ph)), 4.6, SEVEN_T[i], I); }
    // Guwahati
    const gOn = gOnAt(t), flare = sstep((t - 12.4) / 1.0), gpulse = 1 + 0.06 * Math.sin(t * 2.2);
    setP(pi++, gw[0], gw[1], lerp(54, 150, flare) * gpulse * Math.min(sx, sy) * 1.0, lerp(5, 11, flare), V.amber.map((v, j) => lerp(v, V.ink[j], 0.25 + 0.25 * flare)), gOn * lerp(0.9, 1.3, flare));
    // the ends of the threads glow where they touch the fields
    const endA = thrI * (t < 7.5 ? 1 : 1 - shape), ends = [[ta[0], thrI + toCred * 0.3], [toCred > 0 ? ta[2] : aEnd, toCred > 0 ? toCred * 0.6 : endA], [tb[0], rise], [ta[2], 0],
      [tc[0], ans > 0 ? ansI : 0], [bez(tc[0], tc[1], tc[2], ans), ans > 0.98 ? ansI : 0]];
    for (const [q, I] of ends) setP(pi++, q[0], q[1], 34, 3.2, V.green, clamp(I) * 0.9);
    for (const a of ['position', 'aSize', 'aCol', 'aI', 'aCore']) pGeo.attributes[a].needsUpdate = true;

    renderer.render(scene, camera);
  }
  function gOnAt(t) { return sstep((t - 7.0) / 0.8) * (1 - sstep((t - 16.0) / 0.8)); }
  function smoothstepRange(x, a, b) { return 1 - Math.abs(clamp((x - a) / (b - a)) * 2 - 1); }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
