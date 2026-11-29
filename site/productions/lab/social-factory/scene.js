// The social factory: a quiet factory floor of Agile Cells at night, seen from a three-quarter isometric camera. Each cell
// is a rounded hexagonal platform with a thin glowing outline; teal spheres (agents) carry pale file cards from stack to
// stack, so every trip leaves one more file; cells form (the outline draws in, the platform rises) and fold (the agents
// sink, the stacks slide into one pile, the platform goes, only the files stay). One amber sphere (the one person) moves
// among them and each cell brightens as he passes. Then the camera moves in on one cell: a film card arrives, a ring runs
// round the cell for one sprint, and three pulses carry the work out to three small platform marks at its edge. Then the
// camera pulls back to the whole floor, every cell working, and the motion settles to a calm close.
// Composed for 720x1280 first; 1280x720 frames the same floor with a different camera distance.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-factory',
  title: 'The social factory',
  beat: 'A night floor of Agile Cells at work, agents carrying files, cells forming and folding, one person among them; the camera finds the cell that publishes our films, one sprint takes a film out to Instagram, LinkedIn and YouTube; then back to the whole floor, every cell working.',
  seconds: 17,
  sources: [
    { title: 'How we publish: treatment', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/treatment.md' },
    { title: 'Agile Cells', url: 'https://studio.agents.sovereignweb.site/productions/agile-cells/' },
  ],
};

// The story, in one place (shaped to move later onto c.motion's "cell" block).
const STORY = {
  lead: { label: 'Dinis', role: 'the one person, thinking across the cells' },
  members: ['producer agent', 'maestro', 'conductor', 'journalist', 'posting agent'], // the publishing cell's agents (not drawn as text)
  files: ['the film', 'the checks', 'the posts'], // the publishing cell's three stacks
  growth: { first: { open: 0.3, fold: 0.5 }, forming: [1.8, 3.2, 4.4], folding: [2.6, 4.0], formingLate: [11.4, 12.3, 13.2] }, // cells that form and fold while we watch (start times)
  words: { voice: 'Voice made by AI', title: 'How we publish', end: 'How we publish \u00b7 Agile Cells', disclaimer: ['Not affiliated with or endorsed by', 'Instagram, LinkedIn or YouTube'] },
  timing: { voice: [0, 3.5], title: [6.4, 10.9], end: [14.5, 17] },
  sprint: { label: 'one sprint', film: [6.2, 7.0], ring: [6.6, 9.4], marks: ['instagram', 'linkedin', 'youtube'], out: [8.7, 9.0, 9.3] },
  close: { pullBack: [11.0, 14.4], calmFrom: 14.0 },
  end: { t: 17, still: 16.4 },
};

const TEAL = 0x5fd0c5, AMBER = 0xffc857, INK = 0xf4f1e8;
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const R = 1.0, S = 1.34, H = 0.16, RC = 0.2, CARD_DY = 0.022, CARD_CAP = 12;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (x) => { x = clamp(x); const c = 1.6, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// time as the agents feel it: full speed, then slowing to a calm third over the last three seconds
const CALM = STORY.close.calmFrom, TEND = STORY.end.t;
const warp = (t) => { if (t <= CALM) return t; const u = Math.min(t, TEND) - CALM, L = TEND - CALM; return CALM + u - 0.65 * u * u / (2 * L); };

// the rounded hexagon outline (flat top), as points with outward normals, and the length along it
function hexOutline() {
  const pts = [], nrm = [], k = R - RC / Math.cos(Math.PI / 6);
  for (let i = 0; i < 6; i++) { const th = i * Math.PI / 3; for (let j = 0; j <= 6; j++) { const a = th - Math.PI / 6 + (j / 6) * Math.PI / 3;
    pts.push([k * Math.cos(th) + RC * Math.cos(a), k * Math.sin(th) + RC * Math.sin(a)]); nrm.push([Math.cos(a), Math.sin(a)]); } }
  pts.push(pts[0]); nrm.push(nrm[0]); return { pts, nrm };
}
function circleOutline(r, n = 96) { const pts = [], nrm = []; for (let i = 0; i <= n; i++) { const a = -Math.PI / 2 - (i / n) * Math.PI * 2; pts.push([r * Math.cos(a), r * Math.sin(a)]); nrm.push([Math.cos(a), Math.sin(a)]); } return { pts, nrm }; }

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(29112026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(28, 720 / 1280, 0.5, 200);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  scene.fog = new THREE.Fog(0x0b1420, 30, 80);
  scene.add(new THREE.AmbientLight(0xbcd3ea, 1.1));
  const sun = new THREE.DirectionalLight(0xfff3dc, 1.5); sun.position.set(-4, 10, 6); scene.add(sun);
  const FOG = { uFogA: { value: 30 }, uFogB: { value: 80 } };
  const FOG_GLSL = 'uniform float uFogA, uFogB; float fogK(float d){ return 1.0 - smoothstep(uFogA, uFogB, d); }';

  // ---- the floor: field of slots on a hex grid ---------------------------------------------------------------------
  const slots = [];
  for (let q = -5; q <= 5; q++) for (let r = -5; r <= 5; r++) { if (Math.abs(q + r) > 5) continue;
    const x = S * 1.5 * q, z = S * Math.sqrt(3) * (r + q / 2); slots.push({ q, r, x, z }); }
  const hero = slots.findIndex((s) => s.q === 0 && s.r === 0), WIDE_T = [0.4, -1.2];
  const near = (s) => Math.hypot(s.x - WIDE_T[0], s.z - WIDE_T[1]);
  // every slot: formed from the start, or forming, folding, or an empty place on the floor
  // the floor is not an even board: cells gather in a few clusters, in three sizes, on pedestals of gently varying height
  const CL = [[0, 0], ...Array.from({ length: 5 }, () => [(rnd() - 0.5) * 16, (rnd() - 0.5) * 16])];
  for (const s of slots) { s.form = -99; s.fold = 99; const dm = Math.min(...CL.map((c) => Math.hypot(s.x - c[0], s.z - c[1])));
    s.on = rnd() < 0.1 + 0.85 * Math.exp(-dm * dm / 9); s.sz = [0.72, 0.86, 1][Math.floor(rnd() * 3)];
    s.hk = 0.65 + 1.3 * (0.5 + 0.5 * Math.sin(s.x * 0.33 + 1.3) * Math.cos(s.z * 0.29 - 0.4)); }
  const pick = (pool, n) => { const out = []; while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]); return out; };
  const pool = slots.map((s, i) => i).filter((i) => i !== hero && Math.abs(slots[i].q) + Math.abs(slots[i].r) > 1 && near(slots[i]) < 7.5);
  // the first three seconds: one cell left of centre folds onto its files, one right of centre opens
  const cand = slots.map((s, i) => i).filter((i) => i !== hero), nearest = (x, z) => cand.reduce((b, i) => (Math.hypot(slots[i].x - x, slots[i].z - z) < Math.hypot(slots[b].x - x, slots[b].z - z) ? i : b), cand[0]);
  { const fi = nearest(-1.1, -0.6); if (pool.includes(fi)) pool.splice(pool.indexOf(fi), 1); Object.assign(slots[fi], { on: true, fold: STORY.growth.first.fold, sz: 1, hk: 1.2 });
    const oi = nearest(2.0, -2.2); if (pool.includes(oi)) pool.splice(pool.indexOf(oi), 1); Object.assign(slots[oi], { on: true, form: STORY.growth.first.open, sz: 1, hk: 1.2 }); }
  STORY.growth.forming.forEach((ft, j) => { const i = pick(pool, 1)[0]; slots[i].on = true; slots[i].form = ft; slots[i].sz = 1; });
  STORY.growth.folding.forEach((ft, j) => { const i = pick(pool, 1)[0]; slots[i].on = true; slots[i].fold = ft; slots[i].sz = 1; });
  STORY.growth.formingLate.forEach((ft, j) => { const i = pick(pool, 1)[0]; slots[i].on = true; slots[i].form = ft; });
  slots[hero].on = true; slots[hero].sz = 1; slots[hero].hk = 1;
  for (const [i, s] of slots.entries()) {
    const isHero = i === hero, nS = isHero ? 3 : 2 + (rnd() < 0.55 ? 1 : 0), rot = rnd() * Math.PI * 2;
    s.stacks = Array.from({ length: nS }, (_, k) => { const a = rot + (k / nS) * Math.PI * 2 + (rnd() - 0.5) * 0.4, rr = nS === 2 ? 0.42 : 0.46;
      return { x: Math.cos(a) * rr, z: Math.sin(a) * rr, n0: isHero ? [2, 1, 1][k] : 1 + Math.floor(rnd() * 3), ry: (rnd() - 0.5) * 0.6 }; });
    const nA = isHero ? 5 : 2 + Math.floor(rnd() * 3);
    s.agents = Array.from({ length: nA }, (_, j) => ({ P: 2.0 + rnd() * 1.1, ph: rnd() * 3, st: j % nS, dir: rnd() < 0.5 ? 1 : -1, bob: rnd() * 6.28, h: 0.24 + rnd() * 0.08 }));
    s.jit = Array.from({ length: CARD_CAP * 3 + 4 }, () => [(rnd() - 0.5) * 0.03, (rnd() - 0.5) * 0.03, (rnd() - 0.5) * 0.16]);
    s.start = s.form > -50 ? s.form + 1.7 : -20;
  }
  const HERO = slots[hero];

  // ---- the amber sphere's path: a visit to one cell after another, staying by the publishing cell through its sprint ---
  const byNear = slots.map((s, i) => i).filter((i) => slots[i].on && slots[i].fold > 50 && i !== hero);
  const cellAt = (x, z) => byNear.reduce((b, i) => (Math.hypot(slots[i].x - x, slots[i].z - z) < Math.hypot(slots[b].x - x, slots[b].z - z) ? i : b), byNear[0]);
  const visit = (i, dx = 0.0, dz = -0.0) => new THREE.Vector3(slots[i].x + dx, 0.62, slots[i].z + dz);
  const heroBack = new THREE.Vector3(HERO.x - 1.15, 0.66, HERO.z + 0.4);
  const DK = [[0, visit(cellAt(-1.6, 1.2))], [2.2, visit(cellAt(-1.8, -2.8))], [4.2, visit(cellAt(2.0, -3.6))], [6.2, visit(cellAt(2.3, -1.6))],
    [7.8, heroBack], [10.6, heroBack.clone().add(new THREE.Vector3(0.25, 0, 0.05))], [12.6, visit(cellAt(-2.6, 0.2))], [14.8, visit(cellAt(-1.6, -3.4))], [17, visit(cellAt(1.6, -3.0))]];
  const dCurve = new THREE.CatmullRomCurve3(DK.map((k) => k[1]), false, 'centripetal');
  const dinisAt = (t) => { t = clamp(t, 0, 17); let i = 0; while (i < DK.length - 2 && t > DK[i + 1][0]) i++;
    const u = (t - DK[i][0]) / (DK[i + 1][0] - DK[i][0]), e = lerp(u, sstep(u), 0.6); return dCurve.getPoint((i + e) / (DK.length - 1)); };

  // ---- geometry ----------------------------------------------------------------------------------------------------
  const HEX = hexOutline();
  const shape = new THREE.Shape(); HEX.pts.forEach((p, i) => (i ? shape.lineTo(p[0], p[1]) : shape.moveTo(p[0], p[1])));
  const platGeo = keep(new THREE.ExtrudeGeometry(shape, { depth: H, bevelEnabled: false, curveSegments: 4 })); platGeo.rotateX(-Math.PI / 2);
  const ribbonGeo = (O, w) => { const pos = [], aA = [], aS = [], idx = []; let L = 0; const len = [0];
    for (let i = 1; i < O.pts.length; i++) { L += Math.hypot(O.pts[i][0] - O.pts[i - 1][0], O.pts[i][1] - O.pts[i - 1][1]); len.push(L); }
    O.pts.forEach((p, i) => { for (const s of [-1, 1]) { pos.push(p[0] + O.nrm[i][0] * w * s, 0, -(p[1] + O.nrm[i][1] * w * s)); aA.push(len[i] / L); aS.push(s); } if (i) { const b = i * 2; idx.push(b - 2, b - 1, b, b - 1, b + 1, b); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(aA, 1));
    g.setAttribute('aS', new THREE.Float32BufferAttribute(aS, 1)); g.setIndex(idx); return keep(g); };
  const HL = [0]; for (let i = 1; i < HEX.pts.length; i++) HL.push(HL[i - 1] + Math.hypot(HEX.pts[i][0] - HEX.pts[i - 1][0], HEX.pts[i][1] - HEX.pts[i - 1][1]));
  const headAt = (k) => { const L = k * HL[HL.length - 1]; let i = 1; while (i < HL.length - 1 && HL[i] < L) i++; const u = (L - HL[i - 1]) / (HL[i] - HL[i - 1] || 1);
    return [lerp(HEX.pts[i - 1][0], HEX.pts[i][0], u), lerp(HEX.pts[i - 1][1], HEX.pts[i][1], u)]; };
  const RW = 0.17, hexRibbon = ribbonGeo(HEX, RW), ringRibbon = ribbonGeo(circleOutline(1.42), 0.12);

  // the floor itself: navy, a faint grid, a warm pool under the amber sphere, depth fading into the night
  const floorU = { ...FOG, uD: { value: new THREE.Vector3() }, uHero: { value: new THREE.Vector4() } };
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(240, 240).rotateX(-Math.PI / 2)), keep(new THREE.ShaderMaterial({ uniforms: floorU, depthWrite: true,
    vertexShader: 'varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `precision highp float; varying vec3 vW; varying float vD; uniform vec3 uD; uniform vec4 uHero; ${FOG_GLSL}
      void main(){ vec3 nearC = vec3(0.071, 0.149, 0.227), farC = vec3(0.043, 0.078, 0.125);
        float f = fogK(vD); vec3 col = mix(farC, nearC, f);
        vec2 g = abs(fract(vW.xz / 1.0 + 0.5) - 0.5); float line = smoothstep(0.012, 0.0, min(g.x, g.y)) * 0.022 * f;
        col += vec3(0.6, 0.8, 0.9) * line;
        float dd = length(vW.xz - uD.xz); 
        float hd = length(vW.xz - uHero.xy); col += vec3(0.37, 0.82, 0.77) * exp(-hd * hd / 5.0) * 0.06 * uHero.w;
        col += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.0 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  floor.renderOrder = -10; scene.add(floor);

  // soft pools of light: under every working cell (teal) and under every sphere (its own colour), flat on what is below
  const NP = slots.length + 400;
  const pools = new THREE.InstancedMesh(keep(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)), keep(new THREE.ShaderMaterial({ uniforms: FOG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; varying vec3 vC; varying float vD; void main(){ vUv = uv; vC = instanceColor; vec4 mv = viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `precision highp float; varying vec2 vUv; varying vec3 vC; varying float vD; ${FOG_GLSL}
      void main(){ float r = length(vUv - 0.5) * 2.0; if (r > 1.0) discard; float a = exp(-r * r * 4.0) * (1.0 - r); gl_FragColor = vec4(vC * a * fogK(vD), 1.0); }` })), NP);
  pools.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NP * 3), 3); pools.frustumCulled = false; pools.renderOrder = 1; scene.add(pools);

  // platforms: one instanced mesh, cap and side in two shades
  const plats = new THREE.InstancedMesh(platGeo, [keep(new THREE.MeshLambertMaterial({ color: 0x1d3c58 })), keep(new THREE.MeshLambertMaterial({ color: 0x0d1d2e }))], slots.length);
  plats.frustumCulled = false; scene.add(plats);

  // outlines: one ribbon per slot (drawn in, retracted, or a faint dashed place on the floor)
  const ribVert = 'attribute float aA, aS; varying float vA, vS, vD; void main(){ vA = aA; vS = aS; vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }';
  const ribFrag = `precision highp float; varying float vA, vS, vD; uniform float uProg, uI, uDash, uW, uHead; uniform vec3 uCol; ${FOG_GLSL}
    void main(){ if (vA > uProg) discard; float d = abs(vS) * uW, core = exp(-d / 0.011), glow = exp(-d / 0.055) * 0.42 + exp(-d / 0.16) * 0.12;
      float dash = mix(1.0, step(0.45, fract(vA * 54.0)) * (core + 0.15) / (core + glow + 1e-3), uDash), head = 1.0 + uHead * 5.0 * exp(-(uProg - vA) * 60.0);
      gl_FragColor = vec4(uCol * (core + glow) * uI * dash * head * fogK(vD), 1.0); }`;
  const ribbon = (geo, w) => { const u = { ...FOG, uProg: { value: 1 }, uI: { value: 1 }, uDash: { value: 0 }, uW: { value: w }, uHead: { value: 0 }, uCol: { value: new THREE.Color() } };
    const m = new THREE.Mesh(geo, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: ribVert, fragmentShader: ribFrag, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })));
    m.renderOrder = 3; m.frustumCulled = false; scene.add(m); return { m, u }; };
  const outlines = slots.map(() => ribbon(hexRibbon, RW));
  const ring = ribbon(ringRibbon, 0.12);

  // file cards: thin pale boxes, stacked; plus the cards the agents carry, and the film card
  const NC = slots.length * 3 * CARD_CAP + 600;
  const cards = new THREE.InstancedMesh(keep(new THREE.BoxGeometry(0.25, 0.009, 0.18)), keep(new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x2a2a26 })), NC);
  cards.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NC * 3), 3); cards.frustumCulled = false; scene.add(cards);

  // spheres: agents (teal) and the one person (amber), with halos drawn as points
  const NSPH = 420;
  const spheres = new THREE.InstancedMesh(keep(new THREE.SphereGeometry(1, 20, 14)), keep(new THREE.MeshBasicMaterial({ color: 0xffffff })), NSPH);
  spheres.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(NSPH * 3), 3); spheres.frustumCulled = false; spheres.renderOrder = 4; scene.add(spheres);
  const NH = 900, hPos = new Float32Array(NH * 3), hCol = new Float32Array(NH * 3), hSize = new Float32Array(NH);
  const hGeo = keep(new THREE.BufferGeometry()); hGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3)); hGeo.setAttribute('aCol', new THREE.BufferAttribute(hCol, 3)); hGeo.setAttribute('aSize', new THREE.BufferAttribute(hSize, 1));
  const hU = { ...FOG, uScale: { value: 1000 } };
  const halos = new THREE.Points(hGeo, keep(new THREE.ShaderMaterial({ uniforms: hU, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aCol; attribute float aSize; uniform float uScale; varying vec3 vC; varying float vD; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; gl_PointSize = aSize * uScale / vD; vC = aCol; }`,
    fragmentShader: `precision highp float; varying vec3 vC; varying float vD; ${FOG_GLSL} void main(){ vec2 d = gl_PointCoord * 2.0 - 1.0; float r2 = dot(d, d); if (r2 > 1.0) discard;
      float a = exp(-r2 * 7.0) * 0.55 + exp(-r2 * 40.0) * 0.5; gl_FragColor = vec4(vC * a * (1.0 - r2) * mix(0.35, 1.0, fogK(vD)), 1.0); }` })));
  halos.frustumCulled = false; halos.renderOrder = 6; scene.add(halos);

  // the three platform marks and the one label, as clean canvas textures on sprites (always facing us, never distorted)
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const markTex = {
    instagram: tex(256, 256, (g) => { g.strokeStyle = '#ffffff'; g.lineWidth = 20; rr(g, 26, 26, 204, 204, 60); g.stroke(); g.beginPath(); g.arc(128, 128, 48, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(182, 74, 13, 0, Math.PI * 2); g.fill(); }),
    linkedin: tex(256, 256, (g) => { g.fillStyle = '#0A66C2'; rr(g, 8, 8, 240, 240, 34); g.fill(); g.fillStyle = '#ffffff'; g.font = `700 160px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('in', 134, 196); }),
    youtube: tex(360, 256, (g) => { g.fillStyle = '#FF0000'; rr(g, 8, 8 + 0, 344, 240, 60); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(146, 76); g.lineTo(146, 180); g.lineTo(234, 128); g.closePath(); g.fill(); }),
  };
  const markAspect = { instagram: 1, linkedin: 1, youtube: 360 / 256 };
  const marks = STORY.sprint.marks.map((k) => { const m = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: markTex[k], transparent: true, depthTest: false, depthWrite: false, fog: false, opacity: 0 })));
    m.renderOrder = 9; scene.add(m); return { m, k }; });

  // the few words on screen: drawn in pixels over the frame by a second, flat camera
  const hud = new THREE.Scene(), hudCam = new THREE.OrthographicCamera(0, 720, 0, -1280, -1, 1);
  const plate = (text, px, weight, alpha) => { const f = `${weight} ${px * 2}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const cw = Math.ceil(c0.measureText(text).width) + px * 2, ch = Math.ceil(px * 2 * 1.6);
    const tx = tex(cw, ch, (g, w, hh) => { g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = 'rgba(5, 10, 18, 0.85)'; g.shadowBlur = px * 0.5;
      g.fillStyle = `rgba(244, 241, 232, ${alpha})`; g.fillText(text, w / 2, hh / 2 + px * 0.08); });
    const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, opacity: 0 })));
    m.scale.set(cw / 2, ch / 2, 1); m.frustumCulled = false; hud.add(m); return m; };
  // every label is a pill: navy at 85%, a 1 px outline in the speaker's colour, Semibold ink text
  const hudMesh = (tx, cw, ch) => { const m = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, opacity: 0 })));
    m.scale.set(cw / 2, ch / 2, 1); m.frustumCulled = false; hud.add(m); return m; };
  const pill = (text, px, outline, alpha = 1) => { const f = `600 ${px * 2}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const cw = Math.ceil(c0.measureText(text).width + px * 1.7) + 4, ch = Math.ceil(px * 2 * 1.7) + 4;
    const tx = tex(cw, ch, (g, w, hh) => { g.fillStyle = 'rgba(11, 20, 32, 0.85)'; rr(g, 2, 2, w - 4, hh - 4, (hh - 4) / 2); g.fill(); g.strokeStyle = outline; g.lineWidth = 2; g.stroke();
      g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = `rgba(244, 241, 232, ${alpha})`; g.fillText(text, w / 2, hh / 2 + px * 0.08); });
    const m = hudMesh(tx, cw, ch); m.userData.w = cw / 2; return m; };
  const OUT_TEAL = 'rgba(95, 208, 197, 0.95)', OUT_INK = 'rgba(244, 241, 232, 0.45)';
  const W = STORY.words, voiceP = pill(W.voice, 32, OUT_INK), titleP = pill(W.title, 44, OUT_INK), sprintP = pill(STORY.sprint.label, 30, OUT_TEAL);
  const endP = plate(W.end, 48, 600, 1), discP = W.disclaimer.map((l) => plate(l, 34, 500, 0.75));
  const band = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.MeshBasicMaterial({ color: 0x0b1420, transparent: true, opacity: 0, depthTest: false, depthWrite: false })));
  band.frustumCulled = false; band.renderOrder = -1; hud.add(band);
  // the platform marks, unaltered, each on its own small dark disc, named once under it
  const discTex = tex(256, 256, (g) => { g.fillStyle = 'rgba(11, 20, 32, 0.9)'; g.beginPath(); g.arc(128, 128, 124, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(244, 241, 232, 0.25)'; g.lineWidth = 3; g.stroke(); });
  const NAMES = { instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube' }, MARK_PX = 46;
  const tiles = STORY.sprint.marks.map((k) => ({ disc: hudMesh(discTex, MARK_PX * 1.8 * 2, MARK_PX * 1.8 * 2), glyph: hudMesh(markTex[k], MARK_PX * markAspect[k] * 2, MARK_PX * 2), name: pill(NAMES[k], 26, OUT_INK) }));
  const place = (m, w, h, yk, op) => { m.position.set(Math.round(w / 2), -Math.round(h * yk), 0); m.material.opacity = op; m.visible = op > 0.004; };
  const placeAt = (m, x, y, op) => { m.position.set(Math.round(x), -Math.round(y), 0); m.material.opacity = op; m.visible = op > 0.004; };
  const toScreen = (x, y, z, w, h) => { V.set(x, y, z).project(camera); return [(V.x + 1) / 2 * w, (1 - V.y) / 2 * h]; };

  // a final soft overlay: vignette, and in the vertical cut a darker band under the captions
  const ovU = { uPortrait: { value: 1 }, uTop: { value: 0 }, uDim: { value: 0 }, uCardY: { value: 0.7 } };
  const overlay = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: ovU, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv; uniform float uPortrait, uTop, uDim, uCardY; void main(){ vec2 c = vUv - 0.5; float v = smoothstep(0.35, 0.85, length(c * vec2(1.0, 1.25))) * 0.55;
      float band = uPortrait * smoothstep(0.30, 0.08, vUv.y) * 0.5, top = uTop * smoothstep(0.78, 0.95, vUv.y) * 0.45;
      float dim = uDim * (0.36 + 0.42 * exp(-pow((vUv.y - uCardY) / 0.09, 2.0)));
      gl_FragColor = vec4(0.027, 0.05, 0.08, clamp(v + band + top + dim, 0.0, 0.88)); }` })));
  overlay.frustumCulled = false; overlay.renderOrder = 20; scene.add(overlay);

  // ---- per-frame state ---------------------------------------------------------------------------------------------
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), SC = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color();
  const cTeal = new THREE.Color(TEAL), cAmber = new THREE.Color(AMBER), cInk = new THREE.Color(INK), cCore = new THREE.Color(TEAL).lerp(new THREE.Color(0xffffff), 0.35);
  const cCard = new THREE.Color(0xe8e2d2), cFilm = new THREE.Color(0xfff6e2);

  // where agent j of cell s is at warped time tau, and how many files it has delivered to each stack by then
  function agentState(s, a, tau, out) {
    const lt = tau - s.start + a.ph, nS = s.stacks.length, st = (l) => s.stacks[(((a.st + a.dir * l) % nS) + nS) % nS];
    if (lt < a.ph) { out.mode = 0; return out; }
    const l = Math.floor(lt / a.P), u = lt / a.P - l, A = st(l), B = st(l + 1);
    out.mode = 1; out.from = A; out.to = B;
    if (u < 0.32) { out.x = A.x; out.z = A.z; out.y = a.h + 0.03 * Math.sin(tau * 3 + a.bob); out.carry = -1; }
    else { const k = s5((u - 0.32) / 0.68); out.x = lerp(A.x, B.x, k); out.z = lerp(A.z, B.z, k); out.y = a.h + Math.sin(k * Math.PI) * 0.22; out.carry = u < 0.97 ? k : -1; }
    return out;
  }
  function deliveries(s, tau, tStop) {
    const n = s.stacks.map((k) => k.n0), tEnd = Math.min(tau, tStop), nS = s.stacks.length;
    for (const a of s.agents) { const L = Math.floor((tEnd - s.start + a.ph) / a.P - 0.97 + 1e-6);
      for (let l = 0; l <= L; l++) { const tl = s.start - a.ph + (l + 0.97) * a.P; if (tl < Math.max(0, s.start) || tl < a.ph + s.start - a.ph) continue; if (tl > tEnd) break;
        n[(((a.st + a.dir * (l + 1)) % nS) + nS) % nS]++; } }
    return n.map((x) => Math.min(x, CARD_CAP));
  }

  const camPose = (t, port) => {
    const Dw = port ? 34 : 19.5, Dh = port ? 10.5 : 7.4, ht = [HERO.x + 0.15, 0.25, HERO.z + (port ? 0.35 : 0.75)];
    const K = [ { t: 0, T: [WIDE_T[0], 0, WIDE_T[1]], D: Dw, yaw: 24, el: 41 }, { t: 6.0, T: [WIDE_T[0] - 0.3, 0, WIDE_T[1] + 0.4], D: Dw * 0.9, yaw: 31, el: 40 },
      { t: 8.6, T: ht, D: Dh, yaw: 38, el: 35 }, { t: 11.0, T: [ht[0] + 0.05, ht[1], ht[2]], D: Dh * 0.93, yaw: 44, el: 34 },
      { t: 14.4, T: [0.2, 0, -0.9], D: Dw * 1.1, yaw: 52, el: 42 }, { t: 17, T: [0.2, 0, -0.9], D: Dw * 1.13, yaw: 55, el: 42 } ];
    let i = 0; while (i < K.length - 2 && t > K[i + 1].t) i++;
    const a = K[i], b = K[i + 1], u = clamp((t - a.t) / (b.t - a.t)), drift = i === 0 || i === 2 || i === 4, e = drift ? lerp(u, sstep(u), 0.5) : s5(u);
    const T = a.T.map((v, j) => lerp(v, b.T[j], e)), D = Math.exp(lerp(Math.log(a.D), Math.log(b.D), e)), yaw = lerp(a.yaw, b.yaw, e) * Math.PI / 180, el = lerp(a.el, b.el, e) * Math.PI / 180;
    return { T, D, pos: [T[0] + D * Math.cos(el) * Math.sin(yaw), T[1] + D * Math.sin(el), T[2] + D * Math.cos(el) * Math.cos(yaw)], yaw };
  };

  let lastW = 0, lastH = 0;
  function render(time, w, h) {
    if (w !== lastW || h !== lastH) { renderer.setSize(w, h, false); lastW = w; lastH = h; }
    renderer.setViewport(0, 0, w, h);
    const t = reduced ? STORY.end.still : clamp(time, 0, meta.seconds), tau = warp(t), port = h > w;
    // camera
    const cp = camPose(t, port);
    camera.aspect = w / h; camera.position.set(...cp.pos); camera.lookAt(cp.T[0], cp.T[1], cp.T[2]);
    camera.setViewOffset(w, h, 0, h * (port ? 0.075 : 0.02), w, h); camera.updateProjectionMatrix();
    const fa = cp.D * 0.8, fb = cp.D * 1.7; FOG.uFogA.value = fa; FOG.uFogB.value = fb; scene.fog.near = fa; scene.fog.far = fb * 1.05;
    hU.uScale.value = h / (2 * Math.tan((camera.fov * Math.PI) / 360));
    ovU.uPortrait.value = port ? 1 : 0;
    const D = dinisAt(t); floorU.uD.value.copy(D);
    const zoom = sstep((t - 6.4) / 2) * (1 - sstep((t - 11.2) / 2.6));
    floorU.uHero.value.set(HERO.x, HERO.z, 0, 0.3 + 0.7 * zoom);

    let nc = 0, ns = 0, nh = 0, np = 0;
    const addCard = (x, y, z, ry, col) => { E.set(0, ry, 0); Q.setFromEuler(E); M.compose(V.set(x, y, z), Q, SC.set(1, 1, 1)); cards.setMatrixAt(nc, M); cards.setColorAt(nc, col); nc++; };
    const addSphere = (x, y, z, r, col) => { Q.identity(); M.compose(V.set(x, y, z), Q, SC.set(r, r, r)); spheres.setMatrixAt(ns, M); spheres.setColorAt(ns, col); ns++; };
    const addHalo = (x, y, z, size, col, k) => { hPos[nh * 3] = x; hPos[nh * 3 + 1] = y; hPos[nh * 3 + 2] = z; hCol[nh * 3] = col.r * k; hCol[nh * 3 + 1] = col.g * k; hCol[nh * 3 + 2] = col.b * k; hSize[nh] = size; nh++; };
    const addPool = (x, y, z, size, col, k) => { Q.identity(); M.compose(V.set(x, y, z), Q, SC.set(size, 1, size)); pools.setMatrixAt(np, M); C.copy(col).multiplyScalar(k); pools.setColorAt(np, C); np++; };
    const st = {};

    slots.forEach((s, i) => {
      const isHero = i === hero, o = outlines[i];
      o.m.position.set(s.x, 0, s.z);
      if (!s.on) { // an empty place on the floor
        o.u.uProg.value = 1; o.u.uDash.value = 1; o.u.uI.value = 0.12; o.u.uHead.value = 0; o.u.uCol.value.copy(cInk); o.m.position.y = 0.004;
        M.makeScale(0, 0, 0); plats.setMatrixAt(i, M); return; }
      const fk = sstep((t - s.form) / 1.6), dk = sstep((t - s.fold) / 2.0);   // formed, folded
      const sy = fk * (1 - sstep((t - s.fold - 0.6) / 1.2)), sxz = s.sz * lerp(0.55, 1, sstep((t - s.form) / 1.2)) * lerp(1, 0.7, dk), top = H * s.hk * sy;
      Q.identity(); M.compose(V.set(s.x, 0, s.z), Q, SC.set(sxz, Math.max(sy * s.hk, 0.0001), sxz)); plats.setMatrixAt(i, sy > 0.002 ? M : M.makeScale(0, 0, 0));
      // outline: draws in with a bright head as the cell forms; as it folds it closes in, bright, round the pile of files,
      // and stays there as a small faint ring; brightens as the amber sphere passes
      const dd = Math.hypot(D.x - s.x, D.z - s.z), touch = Math.exp(-dd * dd / 1.6);
      o.u.uDash.value = 0; o.u.uHead.value = 0;
      if (t < s.form) { o.u.uProg.value = 1; o.u.uDash.value = 1; o.u.uI.value = 0.14; o.u.uCol.value.copy(cInk); o.m.position.y = 0.004; o.m.scale.set(s.sz, 1, s.sz); }
      else if (t < s.fold) { const prog = clamp((t - s.form) / 1.5); o.u.uProg.value = prog; o.u.uHead.value = prog < 0.999 ? 1 : 0; o.m.position.y = top + 0.006; o.m.scale.set(sxz, 1, sxz);
        o.u.uCol.value.copy(cTeal).lerp(cInk, 0.45 + touch * 0.4); o.u.uI.value = (isHero ? 0.95 + 0.5 * zoom : 0.75) + touch * 0.9 + (prog < 0.999 ? 0.5 : 0);
        if (prog < 0.999) { const hp = headAt(prog); addHalo(s.x + hp[0] * sxz, top + 0.03, s.z - hp[1] * sxz, 0.9, cInk, 1.3); } }
      else { const oc = s5((t - s.fold) / 2.0), sc = s.sz * lerp(1, 0.3, oc); o.u.uProg.value = 1; o.m.position.y = top + 0.008; o.m.scale.set(sc, 1, sc);
        o.u.uCol.value.copy(cInk).lerp(cTeal, 0.3); o.u.uI.value = lerp(1.7, 0.45, sstep((t - s.fold - 1.6) / 1.0)); }
      const working = fk * (1 - dk);
      if (working > 0.01) addPool(s.x, 0.003, s.z, 3.6 * sxz, cTeal, 0.16 * working * (isHero ? 1 + zoom : 1));

      // stacks of files, merged into one pile as the cell folds
      const n = deliveries(s, tau, s.fold);
      if (isHero && t >= STORY.sprint.film[1]) n[0] = Math.min(CARD_CAP, n[0] + 1);
      const appear = s.form > -50 ? sstep((t - s.form - 0.7) / 0.6) : 1;
      let below = 0;
      s.stacks.forEach((k, ki) => { for (let c = 0; c < n[ki]; c++) {
        const jt = s.jit[(ki * CARD_CAP + c) % s.jit.length], fx = lerp(k.x, 0, dk) * sxz, fz = lerp(k.z, 0, dk) * sxz;
        const y = top + 0.012 + lerp(c, below + c, dk) * CARD_DY, lift = (1 - appear) * 0.3;
        if (appear <= 0.01) continue;
        const film = isHero && ki === 0 && c === n[0] - 1 && t >= STORY.sprint.film[1];
        addCard(s.x + fx + jt[0], y + lift, s.z - fz + jt[1], k.ry + jt[2], film ? cFilm : cCard); }
        below += n[ki]; });
      if (dk > 0.5) addPool(s.x, 0.004, s.z, 1.4, cInk, 0.10 * dk);  // the kept files glow faintly on the floor

      // agents
      s.agents.forEach((a) => {
        const sc = s.form > -50 ? sstep((t - s.form - 1.0) / 0.6) : 1, gone = 1 - sstep((t - s.fold) / 0.9); if (sc * gone <= 0.01) return;
        agentState(s, a, tau, st);
        let x, y, z;
        if (st.mode === 0) { x = 0; z = 0; y = a.h * sc; } else { x = st.x; z = st.z; y = st.y; }
        if (s.fold < 50) { const k = sstep((t - s.fold) / 0.9); x = lerp(x, 0, k); z = lerp(z, 0, k); y = lerp(y, 0.05, k); }
        const wx = s.x + x * sxz, wz = s.z - z * sxz, wy = top + y, r = 0.08 * sc * gone;
        addSphere(wx, wy, wz, r, cCore); addHalo(wx, wy, wz, 0.75 * sc * gone, cTeal, 0.9);
        addPool(wx, top + 0.008, wz, 0.9, cTeal, 0.55 * sc * gone * clamp(1.4 - (y - a.h) * 3));
        if (st.mode === 1 && st.carry >= 0 && gone > 0.99) addCard(wx, wy - 0.1, wz, st.carry * 1.2, cCard);
      });
    });

    // the film card: it arrives from beyond the cell and lands on the first stack
    const [f0, f1] = STORY.sprint.film;
    if (t > f0 && t < f1) { const k = s5((t - f0) / (f1 - f0)), A = HERO.stacks[0], tgt = [HERO.x + A.x, H + 0.012 + (deliveries(HERO, tau, 99)[0]) * CARD_DY, HERO.z - A.z];
      const x = lerp(HERO.x - 3.2, tgt[0], k), z = lerp(HERO.z - 2.4, tgt[2], k), y = lerp(1.2, tgt[1], k) + Math.sin(k * Math.PI) * 0.5;
      addCard(x, y, z, (1 - k) * 2, cFilm); addHalo(x, y, z, 0.5, cFilm, 0.5 * (1 - k * 0.6)); }

    // the sprint ring and its label
    const [r0, r1] = STORY.sprint.ring, rp = clamp((t - r0) / (r1 - r0)), ringA = sstep((t - r0) / 0.3) * (1 - sstep((t - 11.3) / 1.6));
    ring.m.position.set(HERO.x, 0.01, HERO.z); ring.u.uProg.value = rp; ring.u.uI.value = 0.55 * ringA + (rp >= 1 ? 0.5 * Math.exp(-(t - r1) * 3) : 0); ring.u.uHead.value = rp < 1 ? 1 : 0; ring.u.uCol.value.copy(cInk);
    ring.m.visible = ringA > 0.01;

    // three pulses out to the marks, then the marks light up at the cell's edge, on the side facing us
    const front = (41 * Math.PI) / 180 - Math.PI / 2; // toward the close-up camera, in the floor's angle space (x, -z)
    STORY.sprint.marks.forEach((k, j) => {
      const ang = front - 0.55 + j * 0.55 + 0.35, rx = Math.cos(ang), rz = Math.sin(ang);
      const foot = [HERO.x + rx * 1.18, H + 0.01, HERO.z - rz * 1.18], tOut = STORY.sprint.out[j];
      const pk = clamp((t - tOut + 0.6) / 0.6);
      if (pk > 0 && pk < 1) { const sx = HERO.x + HERO.stacks[0].x, sz = HERO.z - HERO.stacks[0].z, e = s5(pk);
        addHalo(lerp(sx, foot[0], e), H + 0.15 + Math.sin(e * Math.PI) * 0.25, lerp(sz, foot[2], e), 0.55, cInk, 1.0); }
      const on = sstep((t - tOut) / 0.35), mark = marks[j], depth = camera.position.distanceTo(V.set(foot[0], foot[1] + 0.3, foot[2]));
      const hgt = Math.min(0.3, ((port ? 31 : 26) * (h / (port ? 1280 : 720)) * depth) / hU.uScale.value) * lerp(0.6, 1, backOut((t - tOut) / 0.5)) * on;
      mark.m.position.set(foot[0], H + 0.12 + hgt * 0.5, foot[2]); mark.m.scale.set(Math.max(hgt, 1e-4) * markAspect[k], Math.max(hgt, 1e-4), 1);
      mark.m.material.opacity = on * sstep((t - 11.2) / 0.6) * 0.8;
      if (on > 0) { addPool(foot[0], H + 0.012, foot[2], 0.8, cInk, 0.35 * on); addHalo(foot[0], H + 0.04, foot[2], 0.3, cInk, 0.7 * on + Math.exp(-Math.max(0, t - tOut) * 4) * 1.2); }
    });

    // the one person: a larger amber sphere, a soft trail, a pool of light on the floor
    for (let j = 28; j >= 1; j--) { const p = dinisAt(t - j * 0.05), k = (1 - j / 29); addHalo(p.x, p.y, p.z, 0.6 * k, cAmber, 0.3 * k); }
    addSphere(D.x, D.y + 0.04 * Math.sin(t * 1.7), D.z, 0.19, new THREE.Color(AMBER).lerp(new THREE.Color(0xffffff), 0.25));
    addHalo(D.x, D.y, D.z, 1.5, cAmber, 0.9);

    cards.count = nc; spheres.count = ns; pools.count = np;
    cards.instanceMatrix.needsUpdate = true; cards.instanceColor.needsUpdate = true; spheres.instanceMatrix.needsUpdate = true; spheres.instanceColor.needsUpdate = true;
    pools.instanceMatrix.needsUpdate = true; pools.instanceColor.needsUpdate = true; plats.instanceMatrix.needsUpdate = true;
    hGeo.setDrawRange(0, nh); hGeo.attributes.position.needsUpdate = true; hGeo.attributes.aCol.needsUpdate = true; hGeo.attributes.aSize.needsUpdate = true;
    // words: the AI voice note at the start, the title over the close shot, the end card over a dimmed floor
    const TM = STORY.timing, endK = sstep((t - TM.end[0]) / 0.6), titleK = sstep((t - TM.title[0]) / 0.5) * (1 - sstep((t - TM.title[1] + 0.5) / 0.5));
    const voiceK = 1 - sstep((t - TM.voice[1] + 0.5) / 0.5);
    placeAt(voiceP, 40 + voiceP.userData.w / 2, h * (port ? 0.07 : 0.09), voiceK); place(titleP, w, h, port ? 0.115 : 0.09, titleK);
    // "one sprint": a teal-outlined pill on the far right of the ring, clear of the amber sphere waiting on the left
    const sp = toScreen(HERO.x + 0.75, 0.5, HERO.z - 1.45, w, h), spK = sstep((t - 8.5) / 0.3) * (1 - sstep((t - 10.6) / 0.4)); // only once the camera has settled and its spot is clear
    placeAt(sprintP, clamp(sp[0], sprintP.userData.w / 2 + 24, w - sprintP.userData.w / 2 - 24), Math.max(sp[1], h * (port ? 0.2 : 0.2)), spK);
    // the named marks: a row just under the cell's front edge, each mark lighting as its pulse arrives
    const fr = toScreen(HERO.x + Math.sin(0.72) * 1.45, 0, HERO.z + Math.cos(0.72) * 1.45, w, h), gap = 210, cx = clamp(fr[0], gap + 105, w - gap - 105), ry = fr[1] + 62;
    tiles.forEach((tl, j) => { const on = sstep((t - STORY.sprint.out[j]) / 0.35) * (1 - sstep((t - 11.0) / 0.5)), pop = lerp(0.7, 1, backOut((t - STORY.sprint.out[j]) / 0.5)), x = cx + (j - 1) * gap;
      placeAt(tl.disc, x, ry, on); placeAt(tl.glyph, x, ry, on); placeAt(tl.name, x, ry + MARK_PX * 0.9 + 30, on);
      tl.disc.scale.set(MARK_PX * 1.8 * pop, MARK_PX * 1.8 * pop, 1); tl.glyph.scale.set(MARK_PX * markAspect[STORY.sprint.marks[j]] * pop, MARK_PX * pop, 1); });
    // the end card on a navy band
    place(endP, w, h, 0.28, endK); discP.forEach((m, j) => place(m, w, h, 0.28 + (64 + j * 46) / h, endK));
    band.position.set(w / 2, -(h * 0.28 + 60), 0); band.scale.set(w, 200, 1); band.material.opacity = 0.85 * endK; band.visible = endK > 0.004;
    ovU.uTop.value = 0; ovU.uDim.value = endK * 0.6; ovU.uCardY.value = 1 - 0.28 - 55 / h;
    hudCam.right = w; hudCam.bottom = -h; hudCam.updateProjectionMatrix();
    renderer.autoClear = true; renderer.render(scene, camera); renderer.autoClear = false; renderer.render(hud, hudCam); renderer.autoClear = true;
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
