// The frame of "How one film was made": the cover, the ask, the yes and the credits. The amber string of the first film
// runs across the top. Below it the cell is drawn as a constellation: one warm light in the middle (the person who
// instructs and approves), seven brighter lights on a ring (the agents), seven small lights (the helpers: six gathered
// round the film lead who started them, one round c.maestro, whose critic it was) and three small solid blocks (the three
// repositories). The counts come from the cell's own data (../mk-data/data.js). For the ask, a stack of story cards comes
// in from the edge to the middle light, which brightens, and its word runs out along the spokes and wakes the cell. For
// the yes, a film frame (the exact version) waits before the middle light; an amber seal lands on it when it is approved; then the
// whole cell is copied, cooler, and drifts aside: the fork. The credits rest under the string.
// Everything is laid out in pixels under an orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions-ssc's scene-smith.
import { DATA } from '../mk-data/data.js';

export const meta = {
  id: 'mk-open',
  title: 'How one film was made: the frame',
  beat: 'The cell as a constellation of lights round one person; the research arrives and the word wakes the cell; nothing is published without the yes; the cell is forked; the credits.',
  seconds: 29,
  sources: [
    { title: "The cell's repository", url: 'https://github.com/SovereignWebsite/AgileCell__Video__SSC-Folk-Heritage' },
    { title: "The studio's repository (branch work/c.productions-ssc)", url: 'https://github.com/SovereignWebsite/Site__Agent__Studio/tree/work/c.productions-ssc' },
  ],
};

const FONT = '"SSC Inter", Inter, system-ui, sans-serif';
const C = { ink: '#f3ead8', dim: '#c3c9d6', amber: '#f2b45a', green: '#b9d9a8' };
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const V = { amber: hex('#f2b45a'), silver: hex('#c9d3d9'), green: hex('#b9d9a8'), ink: hex('#f3ead8'), dim: hex('#c3c9d6'), cool: hex('#9fc4e0') };
const mix3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

// The words, exactly. A run is [text, colour, weight].
const W = {
  head: ['How one film', 'was made'],
  sub: 'An Agile Cell at work',
  ask1: [['The research: ', C.amber, 600], ['story cards for the Seven Sisters Conservatoire', C.ink, 600]],
  ask2: [['Dinis Cruz: ', C.amber, 600], ['make it here, with the whole workflow', C.ink, 600]],
  yes1: [['No yes, no publish', C.ink, 600]],
  yes2: [['Fork the cell: ', C.amber, 600], ['your agents, your account', C.ink, 600]],
  ver: 'the exact version',
  yesSub: 'the owner approves the exact version',
  credits: [
    [['Made by an Agile Cell: ', C.ink, 600], ['c.productions-ssc (film lead), c.maestro, design.c, journalist@newsroom, conductor.c, factory.c, c.productions, and their sub-agents', C.ink, 400]],
    [['For Dinis Cruz, and the requester’s 2027 activity with the Seven Sisters Conservatoire', C.ink, 400]],
  ],
};

// The cell, from its data: 7 agents, 7 helpers, 3 repositories. Helpers sit by the agent that started them.
const AG = DATA.agents.map((a) => a.id), NA = AG.length, NH = DATA.subagents.length, NR = DATA.repos.length;
const LEAD = Math.max(0, AG.indexOf('c.productions-ssc')), MAESTRO = Math.max(0, AG.indexOf('c.maestro'));
const helperOf = DATA.subagents.map((s) => (/c\.maestro/.test(s.id) ? MAESTRO : LEAD));

// Layouts in pixels at the design size. c: the constellation's centre, R its radius; txt: centre and width of the words.
const LAY = {
  port: { W: 720, H: 1280, str: 150, head: [[360, 222], [360, 304], 78], sub: [360, 380, 36],
    c: [360, 612], R: 172, txt: [360, 276, 620, 44], hor: 836, card0: [800, 590],
    forkA: [[206, 612], 0.6], forkB: [[520, 636], 0.6],
    cred: { c: [360, 270], s: 0.34, top: 400, w: 620, px: 32, gap: 34 } },
  land: { W: 1280, H: 720, str: 78, head: [[360, 262], [360, 346], 78], sub: [360, 424, 36],
    c: [900, 322], R: 172, txt: [360, 320, 540, 44], card0: [1360, 330],
    forkA: [[812, 322], 0.68], forkB: [[1110, 344], 0.68],
    cred: { c: [640, 180], s: 0.3, top: 300, w: 1140, px: 30, gap: 26 } },
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const L2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const win = (t, a, b, fi = 0.6, fo = 0.5) => Math.min(sstep((t - a) / fi), 1 - sstep((t - (b - fo)) / fo));
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const bez = (a, c, b, u) => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };

export async function create({ canvas, THREE, reduced }) {
  try { await Promise.all([400, 600].map(async (wt) => { const f = new FontFace('SSC Inter', `url(${new URL(`../newsreel-desk/fonts/inter-latin-${wt}.woff2`, import.meta.url)}) format("woff2")`, { weight: String(wt) }); await f.load(); document.fonts.add(f); })); } catch (e) { /* system sans */ }
  const rnd = prng(29112026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x12142e, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));

  // ---- backdrop: indigo night, deeper at the top, a faint warm glow low down (below the caption band), grain ----
  const bgU = { uRes: { value: new THREE.Vector2(720, 1280) }, uGlowY: { value: 1240 }, uGlow: { value: 1 }, uC: { value: new THREE.Vector2(360, 660) }, uHalo: { value: 1 }, uHor: { value: 830 }, uF: { value: 600 }, uCx: { value: 360 }, uT: { value: 0 }, uPlain: { value: 0 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes, uC; uniform float uGlowY, uGlow, uHalo, uHor, uF, uCx, uT, uPlain;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
      float riverW(float z){ return 0.22 + 0.08 * sin(0.47 * z + 2.0) + 0.04 * sin(1.3 * z); }
      float riverX(float z){ return 0.55 * sin(0.33 * z + 1.25) + 0.16 * sin(0.95 * z + 0.4) - 0.05; }
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
        vec3 base = vec3(0.071, 0.078, 0.18);
        vec3 col = mix(base * 0.78, base * 1.25, smoothstep(0.0, 1.0, p.y / uRes.y));
        float m = max(uRes.x, uRes.y);
        col += vec3(0.20, 0.17, 0.26) * 0.10 * uHalo * exp(-pow(length(p - uC) / (m * 0.26), 2.0));
        col += vec3(0.949, 0.706, 0.353) * 0.07 * uGlow * exp(-pow((p.y - uGlowY) / (uRes.y * 0.05), 2.0));
        // the ground of the first film (portrait only): its plain of fields and its river, faint, under the cell
        vec3 ind1 = base * 1.25, rose = vec3(0.949, 0.706, 0.353);
        if (uPlain > 0.0) { col += rose * 0.06 * uPlain * exp(-pow((uHor - p.y) / (uRes.y * 0.05), 2.0));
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
        }
        vec2 c = (p / uRes - 0.5) * vec2(uRes.x / m, uRes.y / m) * 1.7;
        col *= 1.0 - 0.36 * smoothstep(0.35, 0.95, length(c));
        col += (h21(p + 0.37) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // ---- the string: a soft ribbon along a polyline (as in the first film) ----
  const NS = 140;
  const sPos = new Float32Array(NS * 2 * 3), sUv = new Float32Array(NS * 2 * 2), sIdx = [];
  for (let i = 0; i < NS; i++) { sUv[i * 4] = i / (NS - 1); sUv[i * 4 + 1] = 0; sUv[i * 4 + 2] = i / (NS - 1); sUv[i * 4 + 3] = 1; if (i < NS - 1) { const a = i * 2; sIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const sGeo = keep(new THREE.BufferGeometry()); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3)); sGeo.setAttribute('uv', new THREE.BufferAttribute(sUv, 2)); sGeo.setIndex(sIdx);
  const sU = { uW: { value: 30 }, uCore: { value: 1.7 }, uCol: { value: new THREE.Vector3(...V.amber) }, uI: { value: 1 }, uPulse: { value: -1 }, uL: { value: 800 }, uBlur: { value: 0 } };
  const strM = new THREE.Mesh(sGeo, keep(new THREE.ShaderMaterial({ uniforms: sU, side: THREE.DoubleSide, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv; uniform float uW, uCore, uI, uPulse, uL, uBlur; uniform vec3 uCol;
      void main(){ float s = vUv.x, across = abs(vUv.y - 0.5) * 2.0 * uW;
        float env = sin(3.14159 * s); float core = uCore + uBlur * env;
        float cr = smoothstep(core + 1.0, core - 0.6, across) * (uCore + 0.6) / (core + 0.6);
        float sg = 4.5 + uBlur * env * 0.5;
        float glow = (exp(-across * across / (2.0 * sg * sg)) * 0.8 + exp(-across * across / 200.0) * 0.25) * 0.55;
        float head = uPulse < 0.0 ? 0.0 : exp(-abs(s - uPulse) * uL / 26.0);
        vec3 c = uCol * (cr + glow) * uI + vec3(1.0) * cr * 0.25 * uI + (uCol + 0.6) * head * (cr * 1.4 + glow * 1.6) * uI;
        gl_FragColor = vec4(c, 1.0); }` })));
  strM.frustumCulled = false; strM.renderOrder = 3; scene.add(strM);
  const setString = (P, wd) => { sU.uW.value = wd; let len = 0;
    for (let i = 0; i < NS; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(NS - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      const nx = -dy * wd, ny = dx * wd, o = i * 6; sPos[o] = P[i][0] + nx; sPos[o + 1] = -(P[i][1] + ny); sPos[o + 3] = P[i][0] - nx; sPos[o + 4] = -(P[i][1] - ny);
      if (i) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); }
    sU.uL.value = len; sGeo.attributes.position.needsUpdate = true; };

  // ---- lines: the spokes and ties of the constellation, one batch of soft quads, each with an optional travelling pulse ----
  const NL = 96;
  const lPos = new Float32Array(NL * 4 * 3), lA = new Float32Array(NL * 4 * 2), lCol = new Float32Array(NL * 4 * 3), lI = new Float32Array(NL * 4), lP = new Float32Array(NL * 4), lLen = new Float32Array(NL * 4), lIdx = [];
  for (let i = 0; i < NL; i++) { const o = i * 4; lIdx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); [[0, -1], [0, 1], [1, -1], [1, 1]].forEach(([u, v], j) => { lA[(o + j) * 2] = u; lA[(o + j) * 2 + 1] = v; }); }
  const lGeo = keep(new THREE.BufferGeometry());
  lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3)); lGeo.setAttribute('aA', new THREE.BufferAttribute(lA, 2)); lGeo.setAttribute('aCol', new THREE.BufferAttribute(lCol, 3));
  lGeo.setAttribute('aI', new THREE.BufferAttribute(lI, 1)); lGeo.setAttribute('aP', new THREE.BufferAttribute(lP, 1)); lGeo.setAttribute('aLen', new THREE.BufferAttribute(lLen, 1)); lGeo.setIndex(lIdx);
  const lines = new THREE.Mesh(lGeo, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec2 aA; attribute vec3 aCol; attribute float aI, aP, aLen; varying vec2 vA; varying vec3 vCol; varying float vI, vP, vLen;
      void main(){ vA = aA; vCol = aCol; vI = aI; vP = aP; vLen = aLen; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec2 vA; varying vec3 vCol; varying float vI, vP, vLen;
      void main(){ float a = abs(vA.y) * 9.0; // half width 9 px
        float core = smoothstep(1.6, 0.3, a), glow = exp(-a * a / 12.0) * 0.35;
        float head = vP < 0.0 ? 0.0 : exp(-abs(vA.x - vP) * vLen / 18.0);
        float ends = smoothstep(0.0, 0.08, vA.x) * smoothstep(1.0, 0.92, vA.x);
        vec3 c = vCol * (core * 0.55 + glow) * vI * mix(1.0, ends, 0.6) + (vCol + 0.5) * head * (core * 1.6 + glow * 2.2) * min(1.0, vI * 2.5 + 0.4) * step(0.001, vI);
        gl_FragColor = vec4(c, 1.0); }` })));
  lines.frustumCulled = false; lines.renderOrder = 4; scene.add(lines);
  let li = 0;
  const seg = (a, b, col, I, pulse = -1) => { if (li >= NL || I <= 0.002) return; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * 9, ny = dx / d * 9;
    const P = [[a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny], [b[0] - nx, b[1] - ny], [b[0] + nx, b[1] + ny]];
    for (let j = 0; j < 4; j++) { const o = li * 4 + j; lPos[o * 3] = P[j][0]; lPos[o * 3 + 1] = -P[j][1]; lPos[o * 3 + 2] = 0; lCol.set(col, o * 3); lI[o] = I; lP[o] = pulse; lLen[o] = d; }
    li++; };

  // ---- points: stars and every light of the cell ----
  const NSTAR = 80, NP = NSTAR + 2 * (1 + NA + NH) + 8;
  const pPos = new Float32Array(NP * 3), pSize = new Float32Array(NP), pCol = new Float32Array(NP * 3), pI = new Float32Array(NP), pCore = new Float32Array(NP);
  const pGeo = keep(new THREE.BufferGeometry());
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3)); pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1)); pGeo.setAttribute('aCol', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aI', new THREE.BufferAttribute(pI, 1)); pGeo.setAttribute('aCore', new THREE.BufferAttribute(pCore, 1));
  const pts = new THREE.Points(pGeo, keep(new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aSize, aI, aCore; attribute vec3 aCol; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vCol = aCol; vI = aI; vSize = aSize; vCore = aCore; gl_PointSize = aSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `precision highp float; varying vec3 vCol; varying float vI, vSize, vCore;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = length(c) * vSize, d = r - vCore;
        float core = smoothstep(0.9, -0.9, d), halo = exp(-max(d, 0.0) / (vCore * 0.9 + 2.5)) * 0.55 + exp(-max(d, 0.0) / (vSize * 0.16)) * 0.2;
        float edge = 1.0 - smoothstep(0.38, 0.5, length(c));
        vec3 col = vCol * (core + halo) + vec3(1.0) * core * 0.45;
        gl_FragColor = vec4(col * vI * edge, 1.0); }` })));
  pts.frustumCulled = false; pts.renderOrder = 6; scene.add(pts);
  let pi = 0;
  const pt = (x, y, size, core, col, I) => { if (pi >= NP) return; pPos[pi * 3] = x; pPos[pi * 3 + 1] = -y; pSize[pi] = size; pCore[pi] = core; pCol.set(col, pi * 3); pI[pi] = Math.max(0, I); pi++; };
  const stars = []; for (let i = 0; i < NSTAR; i++) stars.push({ u: rnd(), v: rnd(), s: 0.6 + rnd() * 1.0, ph: rnd() * 6.28, sp: 0.4 + rnd() * 0.9, b: 0.1 + rnd() * 0.32 });

  // ---- panels: the repositories (solid blocks), the story cards and the film frame, drawn as rounded rectangles of light ----
  const panel = (order) => { const u = { uSize: { value: new THREE.Vector2(40, 40) }, uPad: { value: 24 }, uRad: { value: 6 }, uFill: { value: 1 }, uEdge: { value: 0 }, uBars: { value: 0 }, uCol: { value: new THREE.Vector3(...V.green) }, uI: { value: 1 } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec2 vUv; uniform vec2 uSize; uniform float uPad, uRad, uFill, uEdge, uBars, uI; uniform vec3 uCol;
        float box(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
        void main(){ vec2 full = uSize + 2.0 * uPad, p = (vUv - 0.5) * full;
          float d = box(p, uSize * 0.5, uRad);
          float inside = smoothstep(0.8, -0.8, d), edge = smoothstep(1.6, 0.2, abs(d)), glow = exp(-max(d, 0.0) / (uPad * 0.32)) * 0.4;
          // bars: lines of writing on a card (a title, then three lines)
          vec2 q = p / uSize + 0.5; float bars = 0.0;
          for (int i = 0; i < 4; i++) { float y = 0.24 + float(i) * 0.17, w = i == 0 ? 0.5 : (i == 3 ? 0.42 : 0.68);
            bars += smoothstep(0.03, 0.012, abs(q.y - y)) * step(0.16, q.x) * step(q.x, 0.16 + w) * (i == 0 ? 1.0 : 0.6); }
          vec3 c = uCol * (inside * uFill * 0.85 + edge * uEdge + glow * (uFill * 0.9 + uEdge * 0.6)) + vec3(1.0) * inside * uFill * 0.05 + uCol * bars * inside * uBars;
          gl_FragColor = vec4(c * uI, 1.0); }` })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return { m, u }; };
  const setPanel = (pn, x, y, wd, ht, I, o = {}) => { pn.m.visible = I > 0.003; if (!pn.m.visible) return; const pad = o.pad ?? 22; pn.u.uPad.value = pad; pn.u.uSize.value.set(wd, ht);
    pn.m.scale.set(wd + 2 * pad, ht + 2 * pad, 1); pn.m.position.set(x, -y, 0); pn.m.rotation.z = -(o.rot || 0); pn.u.uI.value = I; pn.u.uRad.value = o.rad ?? 5;
    pn.u.uFill.value = o.fill ?? 1; pn.u.uEdge.value = o.edge ?? 0; pn.u.uBars.value = o.bars ?? 0; pn.u.uCol.value.set(...(o.col || V.green)); };
  const repoP = [0, 1].map(() => Array.from({ length: NR }, () => panel(5)));
  const cards = [0, 1, 2].map(() => panel(7)), frame = panel(7);

  // ---- the seal: an amber ring with a tick, drawn once ----
  const sealTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    g.shadowColor = 'rgba(242,180,90,0.9)'; g.shadowBlur = 22; g.strokeStyle = C.amber; g.lineCap = 'round'; g.lineJoin = 'round';
    g.lineWidth = 12; g.beginPath(); g.arc(128, 128, 84, 0, Math.PI * 2); g.stroke();
    g.lineWidth = 18; g.beginPath(); g.moveTo(88, 132); g.lineTo(117, 160); g.lineTo(170, 100); g.stroke();
    g.shadowBlur = 0; g.strokeStyle = '#fff3dc'; g.lineWidth = 5; g.beginPath(); g.moveTo(88, 132); g.lineTo(117, 160); g.lineTo(170, 100); g.stroke();
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const seal = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: sealTex, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending })));
  seal.frustumCulled = false; seal.renderOrder = 8; scene.add(seal);

  // ---- words: canvas textures on planes, drawn at twice the size ----
  const meas = document.createElement('canvas').getContext('2d');
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; };
  const flat = (tx, order) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const font = (px, wt) => `${wt} ${px * 2}px ${FONT}`;
  const block = (lines, px, wt = 400, lh = 1.28) => {
    const widths = lines.map((runs) => runs.reduce((s, r) => { meas.font = font(px, r[2] || wt); return s + meas.measureText(r[0]).width; }, 0));
    const padX = px * 0.6, padY = px * 0.5;
    const cw = Math.ceil(Math.max(...widths) + padX * 4), ch = Math.ceil(lines.length * px * 2 * lh + padY * 4);
    const m = flat(tex(cw, ch, (g, w) => { g.textBaseline = 'middle';
      lines.forEach((runs, li2) => { let x = (w - widths[li2]) / 2; const y = padY * 2 + (li2 + 0.5) * px * 2 * lh + px * 0.1;
        for (const r of runs) { g.font = font(px, r[2] || wt); g.shadowColor = 'rgba(6, 8, 26, 0.85)'; g.shadowBlur = px * 0.5; g.fillStyle = r[1]; g.fillText(r[0], x, y); x += g.measureText(r[0]).width; } });
    }), 9);
    m.scale.set(cw / 2, ch / 2, 1); m.userData = { w: cw / 2, h: ch / 2, tw: Math.max(...widths) / 2, lines: lines.length, px, lh }; return m;
  };
  const wrap = (runs, px, maxW, wt = 400) => {
    const words = []; for (const r of runs) r[0].split(/(?<= )/).forEach((s) => s && words.push([s, r[1], r[2] || wt]));
    const out = []; let cur = [], cw = 0;
    for (const wd of words) { meas.font = font(px, wd[2]); const wtrim = meas.measureText(wd[0].trimEnd()).width / 2;
      if (cur.length && cw + wtrim > maxW) { out.push(cur); cur = []; cw = 0; }
      cur.push([...wd]); cw += meas.measureText(wd[0]).width / 2; }
    if (cur.length) out.push(cur);
    return out.map((ln) => { const last = ln[ln.length - 1]; last[0] = last[0].trimEnd(); return ln; });
  };

  const words = {};
  for (const k of ['port', 'land']) {
    const L = LAY[k], o = {}, px = L.txt[3];
    o.head = W.head.map((s) => block([[[s, C.ink, 600]]], L.head[2], 600, 1.1));
    o.sub = block([[[W.sub, C.dim, 400]]], L.sub[2], 400);
    for (const key of ['ask1', 'ask2', 'yes1', 'yes2']) o[key] = block(wrap(W[key], px, L.txt[2], 600), px, 600, 1.22);
    o.ver = block([[['the exact', C.ink, 600]], [['version', C.ink, 600]]], 36, 600, 1.1);
    o.yesSub = block(wrap([[W.yesSub, C.dim, 400]], 34, L.txt[2]), 34, 400, 1.22);
    o.cred = W.credits.map((runs) => block(wrap(runs, L.cred.px, L.cred.w), L.cred.px, 400, 1.32));
    words[k] = o;
  }
  const allWords = (o) => [...o.head, o.sub, o.ask1, o.ask2, o.yes1, o.yesSub, o.yes2, o.ver, ...o.cred];
  const show = (m, x, y, a, dy = 0) => { m.visible = a > 0.003; m.position.set(x, -(y + dy * (1 - a)), 0); m.material.opacity = a; };

  // ---- the cell's shape, in units of R about the centre ----
  const A0 = Math.PI; // the film lead sits on the left, where its helpers have room
  const agents = AG.map((id, i) => { const ord = (i - LEAD + NA) % NA, a = A0 + ord * 2 * Math.PI / NA; const r = 1 + (rnd() - 0.5) * 0.1;
    return { id, a, x: Math.cos(a) * r, y: Math.sin(a) * r, ph: rnd() * 6.28, ord }; });
  const helpers = helperOf.map((ai, j) => { const ag = agents[ai], sib = helperOf.slice(0, j).filter((x) => x === ai).length, n = helperOf.filter((x) => x === ai).length;
    const spread = n > 1 ? lerp(-1.25, 1.25, sib / (n - 1)) : 0.35, a = ag.a + spread, r = 0.4 + (rnd() - 0.5) * 0.06;
    return { ai, x: ag.x + Math.cos(a) * r, y: ag.y + Math.sin(a) * r, ph: rnd() * 6.28 }; });
  const repos = Array.from({ length: NR }, (_, i) => { const a = Math.PI / 3 + i * 2 * Math.PI / NR; return { x: Math.cos(a) * 0.5, y: Math.sin(a) * 0.5 }; });
  // the film frame waits before the middle light, on its right, just outside the ring
  const FR = { x: 1.3, y: 0 };

  // ---- the frame at time t ----
  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? 0 : clamp(time, 0, meta.seconds), port = h >= w, key = port ? 'port' : 'land', L = LAY[key], O = words[key];
    camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix();
    const sx = w / L.W, sy = h / L.H, sc = Math.min(sx, sy), P = (p) => [p[0] * sx, p[1] * sy];
    for (const k of ['port', 'land']) if (k !== key) allWords(words[k]).forEach((m) => (m.visible = false));
    li = 0; pi = 0;
    bgU.uRes.value.set(w, h); bgU.uC.value.set(L.c[0] * sx, L.c[1] * sy); bgU.uGlowY.value = h * (port ? 0.985 : 0.99); bgU.uGlow.value = port ? 0 : 1; bgU.uT.value = t;
    bgU.uPlain.value = port ? 0.38 : 0; bgU.uHor.value = (L.hor || L.H) * sy; bgU.uF.value = 600 * sy; bgU.uCx.value = w / 2;

    // phases
    const coverOut = sstep((t - 6.0) / 0.7);
    const dimCell = sstep((t - 6.3) / 1.2) * (1 - sstep((t - 11.4) / 1.6));     // the cell rests while the request travels
    const cardGo = s5((t - 6.6) / 3.9);                                          // the cards come in from the edge
    const word = sstep((t - 10.4) / 0.6) * (1 - sstep((t - 13.6) / 1.0));         // the middle light brightens: the word
    const wake = (t - 11.2) / 2.2;                                               // the word runs out along the spokes
    const frIn = s5((t - 14.2) / 1.8), frOut = sstep((t - 18.6) / 0.8);
    const yes = sstep((t - 16.35) / 0.35);                                      // "approves"
    const fork = s5((t - 19.0) / 2.4);
    const toCred = s5((t - 24.0) / 1.3);

    // words
    const coverA = reduced ? 1 : 1 - coverOut;
    O.head.forEach((m, i) => show(m, ...P(L.head[i]), coverA));
    show(O.sub, ...P(L.sub), coverA);
    const tx = P(L.txt);
    show(O.ask1, tx[0], tx[1], win(t, 6.7, 10.6, 0.6, 0.45), 12);
    show(O.ask2, tx[0], tx[1], win(t, 10.75, 14.0, 0.55, 0.45), 12);
    show(O.yes1, tx[0], tx[1], win(t, 14.4, 18.9, 0.6, 0.45), 12);
    show(O.yesSub, tx[0], tx[1] + (O.yes1.userData.lines * L.txt[3] * 1.22 + O.yesSub.userData.lines * 34 * 1.22) / 2 + 8, win(t, 14.8, 18.9, 0.6, 0.45), 12);
    show(O.yes2, tx[0], tx[1], win(t, 19.1, 23.9, 0.6, 0.5), 12);

    // where the cell is: whole, then two cells side by side, then small above the credits
    const cA0 = P(L.c), R0 = L.R * sc;
    let cA = L2(cA0, P(L.forkA[0]), fork), sA = lerp(1, L.forkA[1], fork);
    const cB = L2(cA0, P(L.forkB[0]), fork), sB = lerp(1, L.forkB[1], fork);
    cA = L2(cA, P(L.cred.c), toCred); sA = lerp(sA, L.cred.s, toCred);
    const copyI = sstep((t - 19.0) / 0.6) * (1 - sstep((t - 23.8) / 0.8));

    // credits
    let cy = L.cred.top * sy;
    O.cred.forEach((m, i) => { const ht = m.userData.lines * L.cred.px * 1.32; show(m, w / 2, cy + ht / 2, sstep((t - 24.4 - i * 0.25) / 0.6), 12); cy += ht + L.cred.gap * sy; });

    // the string: trembles at the top throughout, a pluck runs along it on the cover and again at the yes
    const sY = L.str * sy, amp = 6 * sc * (1 - 0.5 * toCred), SP = [];
    for (let i = 0; i < NS; i++) { const u = i / (NS - 1), x = lerp(-20 * sx, w + 20 * sx, u), env = Math.sin(Math.PI * u);
      const tr = amp * (env * Math.sin(t * 5.1) * 0.8 + Math.sin(Math.PI * 3 * u) * Math.sin(t * 7.3 + 1.1) * 0.35 + Math.sin(Math.PI * 2 * u) * Math.sin(t * 3.2 + 0.4) * 0.25);
      SP.push([x, sY + tr]); }
    setString(SP, 34); sU.uBlur.value = amp * 0.5; sU.uI.value = 0.95;
    sU.uPulse.value = t < 6.4 ? ((t * 0.17 + 0.14) % 1) : (t > 16.35 && t < 18.2 ? (t - 16.35) / 1.85 : -1);

    // stars: above the cell's lights, never in the caption band (portrait 68% to 80%) or below it
    const starMax = port ? 0.64 : 0.78;
    for (const st of stars) { const x = st.u * w, y = (0.02 + st.v * (starMax - 0.02)) * h;
      const tw2 = 0.75 + 0.25 * Math.sin(t * st.sp + st.ph);
      const nearC = clamp((Math.hypot(x - cA0[0], y - cA0[1]) - R0 * 0.8) / (R0 * 0.9));
      const nearS = clamp(Math.abs(y - sY) / (26 * sy));
      pt(x, y, 9, st.s, V.silver, st.b * tw2 * nearC * nearS * (1 - 0.5 * toCred)); }

    // one cell: centre c, scale s, tint k (0 the original, 1 the cooler copy), brightness I
    const drawCell = (c, s, k, I, isCopy) => {
      if (I <= 0.003) return;
      const R = R0 * s, Q = (u) => [c[0] + u.x * R, c[1] + u.y * R], ps = Math.max(0.55, s);
      const tint = (col) => mix3(col, V.cool, k * 0.7);
      const dim = isCopy ? 1 : 1 - 0.62 * dimCell;
      const person = [c[0], c[1]];
      // spokes from the middle light to each agent; the word runs out along them
      agents.forEach((ag, i) => { const q = Q(ag), arrive = isCopy ? 1 : sstep((wake - ag.ord * 0.06) / 0.35);
        const lit = isCopy ? 1 : (t < 11.2 ? 1 : lerp(0.38, 1, arrive));
        const pulse = !isCopy && wake > ag.ord * 0.06 - 0.2 && wake < ag.ord * 0.06 + 0.9 ? clamp((wake - ag.ord * 0.06) / 0.8) : -1;
        seg(person, q, tint(mix3(V.amber, V.ink, 0.5)), 0.34 * I * (isCopy ? 1 : (t < 6.3 ? 1 : lit * lerp(1, 0.55, dimCell))), pulse);
        // a faint ring between neighbours
        const nb = agents.find((x) => x.ord === (ag.ord + 1) % NA); seg(q, Q(nb), tint(V.silver), 0.12 * I * dim);
        ag.lit = lit; });
      // ties from each helper to the agent that started it
      helpers.forEach((hp) => seg(Q(agents[hp.ai]), Q(hp), tint(V.silver), 0.22 * I * dim));
      // the repositories: three small solid blocks; agents tie to them faintly
      repos.forEach((rp, i) => { const q = Q(rp), pn = repoP[isCopy ? 1 : 0][i], bs = 22 * sc * ps;
        setPanel(pn, q[0], q[1], bs, bs, 0.8 * I * dim, { col: tint(V.green), rad: 4 * sc, pad: 18 * sc * ps, fill: 0.75, edge: 0.5 });
        seg(person, q, tint(V.green), 0.14 * I * dim); });
      // helpers
      helpers.forEach((hp) => { const q = Q(hp), ag = agents[hp.ai];
        pt(q[0], q[1] + Math.sin(t * 0.9 + hp.ph) * 2 * sc, 30 * sc * ps, 2.4 * ps, tint(V.silver), 0.8 * I * dim * (isCopy ? 1 : (ag.lit ?? 1))); });
      // agents
      agents.forEach((ag) => { const q = Q(ag), b = 1 + 0.06 * Math.sin(t * 1.3 + ag.ph);
        pt(q[0] + Math.sin(t * 0.6 + ag.ph) * 2.5 * sc, q[1] + Math.cos(t * 0.5 + ag.ph) * 2.5 * sc, 52 * sc * ps * b, 4.6 * ps, tint(mix3(V.ink, V.amber, 0.25)), 1.0 * I * dim * (isCopy ? 1 : ag.lit)); });
      // the person: one warm light; brighter when it gives the word and the yes
      const fl = isCopy ? 0 : Math.max(word, yes * (1 - sstep((t - 17.6) / 1.2)) * 0.8);
      const col = isCopy ? mix3(V.green, V.silver, 0.35) : mix3(V.amber, V.ink, 0.2 + 0.3 * fl);
      pt(person[0], person[1], lerp(80, 170, fl) * sc * ps * (1 + 0.05 * Math.sin(t * 2.0)), lerp(7, 12, fl) * ps, col, I * lerp(1.05, 1.4, fl) * (isCopy ? 0.95 : 1 - 0.25 * dimCell));
    };
    drawCell(cA, sA, 0, 1, false);
    // the fork: a thread from the original to the copy while it pulls away
    if (copyI > 0.003) seg(cA, cB, mix3(V.silver, V.cool, 0.5), 0.28 * copyI * (1 - 0.6 * fork) + 0.1 * copyI, t < 21.6 ? clamp((t - 19.0) / 2.6) : -1);
    drawCell(cB, sB, 1, copyI * lerp(0.3, 0.95, sstep((t - 19.0) / 1.4)), true);
    if (copyI <= 0.003) repoP[1].forEach((pn) => (pn.m.visible = false));

    // the story cards: a fanned stack of three, from the edge to the middle light, where they shrink into it
    const c0 = P(L.card0), cEnd = [cA0[0], cA0[1]], ctl = [lerp(c0[0], cEnd[0], 0.45), Math.min(c0[1], cEnd[1]) - 90 * sy];
    const cp = bez(c0, ctl, cEnd, cardGo), into = sstep((t - 10.0) / 0.6), cI = sstep((t - 6.5) / 0.4) * (1 - into);
    const cw0 = 92 * sc * (1 - 0.8 * into), ch0 = 118 * sc * (1 - 0.8 * into);
    cards.forEach((pn, i) => { const o = (1 - i) * (1 - into); setPanel(pn, cp[0] + o * 12 * sc, cp[1] - o * 6 * sc, cw0, ch0, cI * (i === 2 ? 1 : 0.5),
      { col: mix3(V.ink, V.amber, 0.25), rad: 7 * sc, pad: 26 * sc, fill: i === 2 ? 0.12 : 0.04, edge: 0.9, bars: i === 2 ? 0.9 : 0, rot: (i - 2) * 0.12 * (1 - into) + 0.04 }); });
    // a short trail behind the cards
    if (cI > 0.01) for (let k = 1; k <= 5; k++) { const q = bez(c0, ctl, cEnd, clamp(cardGo - k * 0.025)); pt(q[0], q[1], 22 * sc, 1.6, V.amber, cI * 0.3 * (1 - k / 6)); }

    // the film frame (the exact version): comes from the film lead, over the top, waits before the middle light; the yes seals it
    const lead = agents[LEAD], lq = [cA0[0] + lead.x * R0, cA0[1] + lead.y * R0], fq = [cA0[0] + FR.x * R0, cA0[1] + FR.y * R0];
    const fp = bez(lq, [cA0[0] - 0.1 * R0, cA0[1] - 1.45 * R0], fq, frIn), fI = sstep((t - 14.1) / 0.4) * (1 - frOut);
    const fw = 62 * sc, fh = 110 * sc, wait = frIn > 0.99 && yes < 0.5 ? 0.75 + 0.25 * Math.sin((t - 16) * 6.0) : 1;
    setPanel(frame, fp[0], fp[1], fw, fh, fI * wait, { col: mix3(V.ink, V.amber, lerp(0.1, 0.65, yes)), rad: 4 * sc, pad: 20 * sc, fill: lerp(0.1, 0.42, yes), edge: 1.0 });
    show(O.ver, fp[0], fp[1] + fh / 2 + 78 * sc, fI * sstep((t - 15.4) / 0.5));
    // the beam from the middle light to the frame, and the seal
    if (t > 16.1 && t < 17.4) seg(cA0, [fp[0] - fw / 2, fp[1]], V.amber, 0.6 * (1 - sstep((t - 16.9) / 0.5)), clamp((t - 16.1) / 0.35));
    const pop = sstep((t - 16.45) / 0.25), sealS = (52 + 18 * Math.exp(-Math.max(0, t - 16.45) * 5) * pop) * sc;
    seal.visible = pop > 0.003 && fI > 0.003; seal.position.set(fp[0], -fp[1], 0); seal.scale.set(sealS * 1.5, sealS * 1.5, 1); seal.material.opacity = pop * fI;

    pGeo.setDrawRange(0, pi);
    for (const a of ['position', 'aSize', 'aCol', 'aI', 'aCore']) pGeo.attributes[a].needsUpdate = true;
    lGeo.setDrawRange(0, li * 6);
    for (const a of ['position', 'aCol', 'aI', 'aP', 'aLen']) lGeo.attributes[a].needsUpdate = true;
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
