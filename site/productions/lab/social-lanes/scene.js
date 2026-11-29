// Lanes: the hexagonal cell opens like a round table and the team takes its seats; two agents arrive from other cells for
// what they know. A policy file rises at the centre and every agent's lane is drawn out of it, across the floor, to the
// site's gate. One agent drifts out of its lane: a note is written at once (logged), the maestro turns to read it
// (reviewed) and the agent goes back; nothing walls it in. At the gate a change that fails a check stops in coral, and a
// good one passes and the gate glows teal.
// Composed for 720x1280 first, then 1280x720: one floor in world units, two camera framings.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-lanes',
  title: 'Lanes',
  beat: 'Some agents are new for the sprint, some come from other projects for what they know; each works in its own lane, written down in our agent behaviour policies; anything outside it is logged and reviewed, and nothing reaches the site unless the checks pass.',
  seconds: 10,
  sources: [
    { title: 'Agent Behaviour Policy for Studio', url: 'https://studio.agents.sovereignweb.site/policy/' },
    { title: 'How we publish: treatment', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/treatment.md' },
  ],
};

// The story, in one place, shaped like c.motion's handoff block. seat: the table edge, in degrees (90 faces the gate).
// at: when the light takes its seat. from: the cell it comes from. lane: whether the policy gives it a lane.
export const STORY = {
  actors: [
    { id: 'dinis', label: 'Dinis', role: 'person', note: 'the owner, at the head of the table', seat: 270, at: 1.55 },
    { id: 'journalist', label: 'journalist', role: 'agent', note: 'comes from another project for what it knows', seat: 210, at: 2.45, from: 'newsroom', lane: 1 },
    { id: 'conductor', label: 'conductor', role: 'agent', note: 'new for the sprint', seat: 150, at: 2.05, lane: 1 },
    { id: 'maestro', label: 'maestro', role: 'agent', note: 'reads what is logged', seat: 90, at: 1.9, lane: 1 },
    { id: 'producer', label: 'producer agent', role: 'agent', note: 'new for the sprint; drifts out of its lane once', seat: 30, at: 1.75, lane: 1 },
    { id: 'posting', label: 'posting agent', role: 'agent', note: 'comes from another project for what it knows', seat: 330, at: 3.15, from: 'instagram', lane: 1 },
    { id: 'policy', label: 'agent behaviour policy', role: 'file', note: 'written: anything not listed is not allowed; today: logged, reviewed, and the pipeline blocks' },
    { id: 'note', label: 'logged', role: 'file', note: 'written the moment an agent steps outside its lane' },
    { id: 'bad', label: 'check failed', role: 'file', note: 'a change that fails a check' },
    { id: 'good', label: 'checks pass', role: 'file', note: 'a change that passes' },
  ],
  cells: [{ id: 'newsroom', label: 'newsroom' }, { id: 'instagram', label: 'posting desk' }],
  links: [
    { from: 'newsroom', to: 'journalist', label: 'from another project' },
    { from: 'instagram', to: 'posting', label: 'from another project' },
    { from: 'policy', to: 'lanes', label: 'each lane written down' },
    { from: 'producer', to: 'note', label: 'logged' },
    { from: 'maestro', to: 'note', label: 'reviewed' },
    { from: 'conductor', to: 'gate', label: 'check failed' },
    { from: 'maestro', to: 'gate', label: 'checks pass: goes out' },
  ],
  drift: { who: 'producer', reviewer: 'maestro' },
  carry: { bad: 'conductor', good: 'maestro' },
  end: 'the gate glows teal; the failed change waits in coral; every agent in its lane',
};

const NAVY0 = 0x0b1420, AMBER = [1.0, 0.784, 0.341], TEAL = [0.373, 0.816, 0.773], INK = [0.957, 0.945, 0.91], CORAL = [1.0, 0.42, 0.369];
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const STILL_T = 9.9;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const win = (t, a, b) => sstep((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const D2R = Math.PI / 180;
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// The floor, in units: the table at the origin, the gate straight ahead (+u), the two other cells off to the sides.
const R = 2.25, RC = 0.38, AP = R * Math.cos(30 * D2R), TOP = 0.22, GATE_U = 9.2, SLOT = 0.5, LANE_W = 0.44;
const LAY = {
  port: { cells: { newsroom: [4.6, -4.1], instagram: [7.6, 4.0] }, cam: { az: 6, el: 52, fov: 30, dist: 29, tu: 3.6, tv: 0.0, sy: -0.065 } },
  land: { cells: { newsroom: [5.2, -4.3], instagram: [-1.0, 3.4] }, cam: { az: 80, el: 52, fov: 30, dist: 19, tu: 3.7, tv: 0.3, sy: 0.0 } },
};

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(20261129);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(NAVY0, 1); renderer.autoClear = false;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 720 / 1280, 1, 120);
  const overlay = new THREE.Scene(), ocam = new THREE.OrthographicCamera(0, 720, 1280, 0, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const V3 = (x, y, z) => new THREE.Vector3(x, y, z), W = (u, v, y = 0) => V3(v, y, -u);
  const v3 = (c) => new THREE.Vector3(...c);

  // the floor: navy, a fine grid that fades with distance, a soft light under the table and before the gate
  const floorU = { uGlowA: { value: 0 }, uGateA: { value: 0 }, uGate: { value: W(GATE_U, 0) } };
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(160, 160)), keep(new THREE.ShaderMaterial({ uniforms: floorU, depthWrite: true,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 vW; uniform float uGlowA, uGateA; uniform vec3 uGate;
      void main(){ vec2 p = vW.xz; float d = length(p - vec2(0.0, -4.5));
        vec3 col = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(3.0, 17.0, d));
        vec2 g = abs(fract(p * 0.5) - 0.5) / fwidth(p * 0.5); float line = 1.0 - min(min(g.x, g.y), 1.0);
        col += vec3(0.25, 0.38, 0.48) * line * 0.10 * (1.0 - smoothstep(4.0, 16.0, d));
        col += vec3(0.30, 0.46, 0.56) * exp(-dot(p, p) / 9.0) * 0.10 * uGlowA;
        vec2 q = p - uGate.xz; col += vec3(${TEAL}) * exp(-dot(q, q) / 3.0) * 0.10 * uGateA;
        gl_FragColor = vec4(col, 1.0); }` })));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);

  // ribbons: thin glowing strips along a polyline, drawn on from one end, with a bright head and a travelling pulse
  const RIB_V = `attribute float aS; attribute float aV; varying float vS; varying float vV;
    void main(){ vS = aS; vV = aV; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
  const RIB_F = `precision highp float; varying float vS; varying float vV; uniform vec3 uCol; uniform float uA, uDraw, uHead, uPulse, uLen, uFlat, uFlow, uT;
    void main(){ float e = 1.0 - abs(vV); float a = mix(smoothstep(0.0, 0.7, e) * 0.6 + pow(e, 6.0) * 0.6, smoothstep(0.0, 0.2, e), uFlat);
      float vis = smoothstep(uDraw + 0.002, uDraw - 0.002, vS);
      float head = exp(-pow((vS - uDraw) * uLen / 0.18, 2.0)) * uHead * step(uDraw, 0.999);
      float pulse = exp(-pow((vS - uPulse) * uLen / 0.3, 2.0));
      float flow = uFlow > 0.0 ? 0.6 + 0.4 * sin((vS * uLen - uT * 1.2) * 4.0) : 1.0;
      vec3 c = uCol * (a * uA * vis * flow + (head + pulse * 1.4) * e * 1.6) + vec3(1.0) * (head + pulse) * pow(e, 4.0) * 0.5;
      gl_FragColor = vec4(c, 1.0); }`;
  function ribbon(pts, width, col, o = {}) {
    const n = pts.length, pos = new Float32Array(n * 6), aS = new Float32Array(n * 2), aV = new Float32Array(n * 2), idx = [];
    const cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    const L = cum[n - 1] || 1, up = V3(0, 1, 0);
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], tg = b.clone().sub(a); tg.y = 0; if (tg.lengthSq() < 1e-8) tg.set(1, 0, 0);
      const side = tg.normalize().cross(up).multiplyScalar(width / 2);
      pos.set([pts[i].x + side.x, pts[i].y, pts[i].z + side.z, pts[i].x - side.x, pts[i].y, pts[i].z - side.z], i * 6);
      aS[i * 2] = aS[i * 2 + 1] = cum[i] / L; aV[i * 2] = 1; aV[i * 2 + 1] = -1;
      if (i < n - 1) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aS', new THREE.BufferAttribute(aS, 1));
    g.setAttribute('aV', new THREE.BufferAttribute(aV, 1)); g.setIndex(idx);
    const u = { uCol: { value: v3(col) }, uA: { value: 0 }, uDraw: { value: 0 }, uHead: { value: 0 }, uPulse: { value: -9 }, uLen: { value: L }, uFlat: { value: o.flat ? 1 : 0 }, uFlow: { value: o.flow ? 1 : 0 }, uT: { value: 0 } };
    const m = new THREE.Mesh(g, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: RIB_V, fragmentShader: RIB_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })));
    m.renderOrder = o.order ?? 2; scene.add(m); return { m, u, L };
  }
  const setRib = (r, a, draw = 1, head = 0, pulse = -9, t = 0) => { r.m.visible = a > 0.002; r.u.uA.value = a; r.u.uDraw.value = draw; r.u.uHead.value = head; r.u.uPulse.value = pulse; r.u.uT.value = t; };

  // glows: camera-facing soft discs; pools: flat soft discs lying on a surface
  const glowGeo = keep(new THREE.PlaneGeometry(1, 1));
  const GLOW_V = `uniform float uSize; varying vec2 vP; void main(){ vP = position.xy * 2.0; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * uSize; gl_Position = projectionMatrix * mv; }`;
  const GLOW_F = `precision highp float; varying vec2 vP; uniform vec3 uCol; uniform float uA; void main(){ float r = length(vP); float g = exp(-r * r * 5.0) * 0.8 + exp(-r * 3.0) * 0.25; g *= smoothstep(1.0, 0.8, r); gl_FragColor = vec4(uCol * g * uA, 1.0); }`;
  function glow(col, size) { const u = { uCol: { value: v3(col) }, uA: { value: 0 }, uSize: { value: size } };
    const m = new THREE.Mesh(glowGeo, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: GLOW_V, fragmentShader: GLOW_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    m.frustumCulled = false; m.renderOrder = 5; scene.add(m); return { m, u }; }
  const POOL_F = `precision highp float; varying vec2 vP; uniform vec3 uCol; uniform float uA; void main(){ float r = length(vP); float g = exp(-r * r * 4.0) * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(uCol * g * uA, 1.0); }`;
  function pool(col, size) { const u = { uCol: { value: v3(col) }, uA: { value: 0 } };
    const m = new THREE.Mesh(glowGeo, keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vP; void main(){ vP = position.xy * 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: POOL_F, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })));
    m.rotation.x = -Math.PI / 2; m.scale.setScalar(size); m.renderOrder = 1; scene.add(m); return { m, u }; }

  // the table: six leaves of a rounded hexagon, each hinged on its outer edge; closed they make a tent, open a table
  const corner = (k) => { const a = k * 60 * D2R, d = R - RC / Math.sin(60 * D2R); return [Math.cos(a) * d, Math.sin(a) * d]; }; // shape coords: x = v, y = u
  const leafMat = keep(new THREE.ShaderMaterial({ uniforms: { uLit: { value: 0 }, uOpen: { value: 0 } },
    vertexShader: 'varying vec3 vN; varying vec3 vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 vN; varying vec3 vW; uniform float uLit;
      uniform float uOpen; void main(){ float up = clamp(vN.y, 0.0, 1.0); float r = length(vW.xz); vec3 V = normalize(cameraPosition - vW); float rim = pow(1.0 - abs(dot(normalize(vN), V)), 2.0);
        vec3 top = vec3(0.12, 0.22, 0.31) + vec3(0.05, 0.08, 0.09) * exp(-r * r / 3.0) * uLit;
        vec3 side = vec3(0.07, 0.13, 0.19) + vec3(0.03, 0.05, 0.06) * max(dot(vN, normalize(vec3(0.3, 0.2, 1.0))), 0.0);
        vec3 c = mix(side, top, up) + vec3(0.06, 0.1, 0.12) * (1.0 - uOpen) * (0.5 + 0.5 * vW.y / 2.0) + vec3(${TEAL}) * rim * (0.12 + 0.25 * (1.0 - uOpen)); gl_FragColor = vec4(c, 1.0); }` }));
  const leaves = [];
  for (let k = 0; k < 6; k++) {
    const s = new THREE.Shape(), c0 = corner(k), c1 = corner(k + 1), a0 = k * 60 * D2R, a1 = (k + 1) * 60 * D2R;
    s.moveTo(0, 0); s.lineTo(c0[0] + Math.cos(a0) * RC, c0[1] + Math.sin(a0) * RC);
    s.absarc(c0[0], c0[1], RC, a0, a0 + 30 * D2R, false); s.lineTo(c1[0] + Math.cos(a1 - 30 * D2R) * RC, c1[1] + Math.sin(a1 - 30 * D2R) * RC);
    s.absarc(c1[0], c1[1], RC, a1 - 30 * D2R, a1, false); s.lineTo(0, 0);
    const g = keep(new THREE.ExtrudeGeometry(s, { depth: TOP, bevelEnabled: false, curveSegments: 6 })); g.rotateX(-Math.PI / 2);
    const nA = (k * 60 + 30) * D2R, hv = Math.cos(nA) * AP, hu = Math.sin(nA) * AP; // the hinge: middle of the outer edge, in (v, u)
    const hinge = V3(hv, 0, -hu); g.translate(-hinge.x, 0, -hinge.z);
    const inward = V3(-hv, 0, hu).normalize(), axis = inward.clone().cross(V3(0, 1, 0)).normalize();
    const grp = new THREE.Group(); grp.position.copy(hinge); const mesh = new THREE.Mesh(g, leafMat); grp.add(mesh); scene.add(grp);
    leaves.push({ grp, axis, k });
  }
  // the outline of the open table, and a ring round the centre where the policy file stands
  const hexPts = []; for (let k = 0; k <= 6; k++) { const c = corner(k % 6), a = k * 60 * D2R; for (let j = 0; j <= 6; j++) { const b = a - 30 * D2R + (j / 6) * 60 * D2R; hexPts.push(V3(c[0] + Math.cos(b) * RC, TOP + 0.005, -(c[1] + Math.sin(b) * RC))); } }
  const outline = ribbon(hexPts, 0.045, INK, { order: 3 });
  const outGlow = ribbon(hexPts, 0.28, TEAL, { order: 3 });
  const ringPts = []; for (let j = 0; j <= 48; j++) { const b = (j / 48) * Math.PI * 2 + Math.PI / 2; ringPts.push(V3(Math.cos(b) * 0.62, TOP + 0.005, -Math.sin(b) * 0.62)); }
  const ring = ribbon(ringPts, 0.025, TEAL, { order: 3 });
  const tablePool = pool([0.55, 0.75, 0.85], 7.5); tablePool.m.position.set(0, TOP + 0.004, 0);

  // two other cells at the edge of the floor, each with a few dim lights still at work
  const L = { port: LAY.port, land: LAY.land };
  const smallHex = (cu, cv, r) => { const p = []; for (let j = 0; j <= 36; j++) { const b = (j / 36) * Math.PI * 2; const k = Math.floor(((b / D2R) + 30) / 60) % 6; void k; const hr = r / Math.cos((((b / D2R) % 60) - 30) * D2R); p.push(W(cu + Math.sin(b) * hr, cv + Math.cos(b) * hr, 0.02)); } return p; };
  const cells = {};
  for (const lay of ['port', 'land']) for (const c of STORY.cells) {
    const [cu, cv] = L[lay].cells[c.id], o = ribbon(smallHex(cu, cv, 1.25), 0.05, TEAL, { order: 2 }), pl = pool(TEAL, 3.4); pl.m.position.copy(W(cu, cv, 0.01));
    const members = []; for (let j = 0; j < 3; j++) { const g = glow(TEAL, 0.5), a = rnd() * 6.28, r = 0.35 + rnd() * 0.45; members.push({ g, a, r, ph: rnd() * 6.28 }); }
    cells[lay + c.id] = { o, pl, members, cu, cv };
  }

  // the lights: a sphere, a glow round it and a pool of light below it
  const sphGeo = keep(new THREE.SphereGeometry(1, 28, 18));
  const SPH_F = `precision highp float; varying vec3 vN; uniform vec3 uCol; void main(){ float f = 1.0 - max(vN.z, 0.0); vec3 c = mix(uCol * 1.05, vec3(1.0), 0.45 * pow(max(vN.z, 0.0), 4.0)) + uCol * f * f * 0.5; gl_FragColor = vec4(c, 1.0); }`;
  const actors = {};
  const seatOf = (deg, r) => [Math.sin(deg * D2R) * r, Math.cos(deg * D2R) * r]; // (u, v)
  for (const a of STORY.actors.filter((x) => x.role !== 'file')) {
    const person = a.role === 'person', col = person ? AMBER : TEAL, rad = person ? 0.27 : 0.16;
    const mesh = new THREE.Mesh(sphGeo, keep(new THREE.ShaderMaterial({ uniforms: { uCol: { value: v3(col) } }, vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: SPH_F })));
    scene.add(mesh);
    actors[a.id] = { ...a, col, rad, mesh, g: glow(col, person ? 2.4 : 1.4), pl: pool(col, person ? 2.6 : 1.5), seat: seatOf(a.seat, AP * 0.74), edge: seatOf(a.seat, AP + 0.32), out: [Math.sin(a.seat * D2R), Math.cos(a.seat * D2R)] };
  }

  // lanes: from each agent's edge of the table, out across the floor, bending to its slot at the gate
  const laneIds = ['journalist', 'conductor', 'maestro', 'producer', 'posting']; // left to right across the gate
  const bez = (p0, p1, p2, p3, s) => { const m = 1 - s; return [0, 1].map((i) => m * m * m * p0[i] + 3 * m * m * s * p1[i] + 3 * m * s * s * p2[i] + s * s * s * p3[i]); };
  const lanes = {};
  laneIds.forEach((id, i) => {
    const a = actors[id], slotV = (i - 2) * SLOT, p0 = a.edge, back = a.out[0] < 0, mid = Math.abs(a.out[1]) < 0.2;
    // back seats swing wide round the outside, front seats bend in; the maestro's lane runs straight ahead
    const p1 = back ? [p0[0] + 1.1, p0[1] + Math.sign(a.out[1]) * 2.6] : mid ? [p0[0] + 2, p0[1]] : [p0[0] + a.out[0] * 1.2, p0[1] + a.out[1] * 0.9];
    const p3 = [GATE_U - 0.15, slotV], p2 = [GATE_U - (back ? 3.4 : 3.0), slotV * (back ? 1.5 : 1.2)];
    const raw = []; for (let j = 0; j <= 90; j++) raw.push(bez(p0, p1, p2, p3, j / 90));
    const cum = [0]; for (let j = 1; j < raw.length; j++) cum.push(cum[j - 1] + Math.hypot(raw[j][0] - raw[j - 1][0], raw[j][1] - raw[j - 1][1]));
    const len = cum[cum.length - 1];
    const at = (s) => { const d = clamp(s) * len; let j = 1; while (j < cum.length - 1 && cum[j] < d) j++; const k = (d - cum[j - 1]) / ((cum[j] - cum[j - 1]) || 1);
      const p = [lerp(raw[j - 1][0], raw[j][0], k), lerp(raw[j - 1][1], raw[j][1], k)], tg = [raw[j][0] - raw[j - 1][0], raw[j][1] - raw[j - 1][1]], tl = Math.hypot(tg[0], tg[1]) || 1;
      return { u: p[0], v: p[1], tu: tg[0] / tl, tv: tg[1] / tl, nu: -tg[1] / tl, nv: tg[0] / tl }; };
    const edgePts = (off) => raw.map((_, j) => { const q = at(j / 90); return W(q.u + q.nu * off, q.v + q.nv * off, 0.015); });
    lanes[id] = { i, at, len, l: ribbon(edgePts(LANE_W / 2), 0.035, TEAL), r: ribbon(edgePts(-LANE_W / 2), 0.035, TEAL), fill: ribbon(edgePts(0), LANE_W, TEAL, { flat: 1, flow: 1, order: 1 }) };
    // the thread from the policy file to the start of this lane
    const q0 = at(0.0), tp = []; for (let j = 0; j <= 40; j++) { const s = j / 40, y = lerp(0.95, 0.03, s) + Math.sin(Math.PI * s) * 1.05; tp.push(W(lerp(0, q0.u, s), lerp(0, q0.v, s), y)); }
    lanes[id].thread = ribbon(tp, 0.03, TEAL, { order: 4 });
  });

  // files: thin pale cards with a few faint lines of writing; tint turns them coral or teal
  const CARD_F = `precision highp float; varying vec2 vUv; varying vec3 vN; uniform vec3 uTint; uniform float uTintA, uA;
    float h(float n){ return fract(sin(n * 91.7) * 4375.5); }
    void main(){ vec3 c = vec3(0.86, 0.85, 0.80); if (abs(vN.z) > 0.5) { float row = floor(vUv.y * 8.0), fy = fract(vUv.y * 8.0);
        float on = step(0.4, fy) * step(fy, 0.62) * step(0.14, vUv.x) * step(vUv.x, 0.86 - 0.35 * h(row)) * step(0.5, row) * step(row, 6.5);
        c = mix(c, vec3(0.42, 0.48, 0.55), on * 0.75); if (row > 6.5) c = mix(c, vec3(0.25, 0.4, 0.5), step(0.4, fy) * step(fy, 0.75) * step(0.14, vUv.x) * step(vUv.x, 0.6)); }
      else c *= 0.7; c = mix(c, uTint, uTintA); gl_FragColor = vec4(c * uA, 1.0); }`;
  function card(w, h) { const u = { uTint: { value: v3(INK) }, uTintA: { value: 0 }, uA: { value: 1 } };
    const m = new THREE.Mesh(keep(new THREE.BoxGeometry(w, h, 0.02)), keep(new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: CARD_F })));
    scene.add(m); return { m, u, g: glow(INK, 1.2) }; }
  const policy = card(0.62, 0.84), note = card(0.42, 0.54), bad = card(0.4, 0.52), good = card(0.4, 0.52);

  // the reviewer's gaze (a faint fan on the floor) and the line from the maestro to the note
  const gazeGeo = keep(new THREE.CircleGeometry(1.6, 24, -0.3, 0.6));
  const gaze = new THREE.Mesh(gazeGeo, keep(new THREE.ShaderMaterial({ uniforms: { uA: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vP; uniform float uA; void main(){ float r = length(vP); gl_FragColor = vec4(vec3(${TEAL}) * uA * (1.0 - r / 1.6) * 0.35, 1.0); }` })));
  gaze.rotation.x = -Math.PI / 2; gaze.renderOrder = 2; const gazeGrp = new THREE.Group(); gazeGrp.add(gaze); scene.add(gazeGrp);

  // the drift: where the producer goes, where the note is written, the line that reads it
  const pr = lanes.producer, ma = lanes.maestro, S_WORK = 0.2;
  const prQ = pr.at(S_WORK), DRIFT = 1.25, outP = [prQ.u + prQ.nu * DRIFT, prQ.v + prQ.nv * DRIFT];
  const notePos = [outP[0] + 0.8, outP[1] + 0.25];
  const maQ = ma.at(S_WORK);
  const rv = []; for (let j = 0; j <= 30; j++) { const s = j / 30; rv.push(W(lerp(maQ.u, notePos[0], s), lerp(maQ.v, notePos[1], s), 0.36 + Math.sin(Math.PI * s) * 0.45)); }
  const review = ribbon(rv, 0.028, TEAL, { order: 4 });

  // the gate to the site: two posts and a lintel, a threshold, and the site beyond it, a pale panel that lights when a change lands
  const GW = SLOT * 5 + 0.2, gateU = { uCol: { value: v3(INK) }, uA: { value: 0 } };
  const gateMat = keep(new THREE.ShaderMaterial({ uniforms: gateU, vertexShader: 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'precision highp float; varying vec3 vN; uniform vec3 uCol; uniform float uA; void main(){ gl_FragColor = vec4(uCol * (0.55 + 0.45 * max(vN.z, 0.0)) * uA, 1.0); }' }));
  const gate = new THREE.Group(); scene.add(gate);
  const postGeo = keep(new THREE.BoxGeometry(0.1, 1.6, 0.1)), lintelGeo = keep(new THREE.BoxGeometry(GW + 0.1, 0.1, 0.1));
  for (const s of [-1, 1]) { const p = new THREE.Mesh(postGeo, gateMat); p.position.set(s * GW / 2, 0.8, 0); gate.add(p); }
  const lintel = new THREE.Mesh(lintelGeo, gateMat); lintel.position.set(0, 1.6, 0); gate.add(lintel); gate.position.copy(W(GATE_U, 0));
  const threshold = ribbon([W(GATE_U, -GW / 2, 0.02), W(GATE_U, GW / 2, 0.02)], 0.07, INK, { order: 3 });
  const gateGlowT = glow(TEAL, 4.2), gateGlowC = glow(CORAL, 1.6);
  const sitePts = []; { const u0 = GATE_U + 0.8, u1 = GATE_U + 2.6, h = GW / 2 + 0.1; for (const [u, v] of [[u0, -h], [u1, -h], [u1, h], [u0, h], [u0, -h]]) sitePts.push(W(u, v, 0.02)); }
  const siteEdge = ribbon(sitePts, 0.04, INK, { order: 2 }); const sitePool = pool(TEAL, 4.0); sitePool.m.position.copy(W(GATE_U + 1.7, 0, 0.015));

  // labels: text drawn once to a canvas, then placed in pixels over the projected point each frame
  const labels = [];
  function label(text, o = {}) {
    const fs = o.fs || 24, s = 2, cv = document.createElement('canvas'), cx = cv.getContext('2d'), font = `${o.weight || 600} ${fs * s}px ${FONT}`;
    cx.font = font; const tw = Math.ceil(cx.measureText(text).width) + 16 * s, pad = 10 * s; cv.width = tw + pad * 2; cv.height = Math.ceil(fs * s * 1.5) + pad;
    // every label is a pill: navy at 85%, a 1 px outline in the speaker's colour
    cx.fillStyle = 'rgba(11,20,32,0.85)'; cx.beginPath(); cx.roundRect(pad * 0.3, pad * 0.3, cv.width - pad * 0.6, cv.height - pad * 0.6, cv.height / 2); cx.fill();
    cx.strokeStyle = o.edge || '#5fd0c5'; cx.lineWidth = s; cx.stroke();
    cx.font = font; cx.textBaseline = 'middle'; cx.textAlign = 'center'; 
    cx.fillStyle = o.color || '#f4f1e8'; cx.fillText(text, cv.width / 2, cv.height / 2);
    const tex = keep(new THREE.CanvasTexture(cv)); tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    const u = { uMap: { value: tex }, uA: { value: 0 } };
    const m = new THREE.Mesh(glowGeo, keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'precision highp float; varying vec2 vUv; uniform sampler2D uMap; uniform float uA; void main(){ vec4 c = texture2D(uMap, vUv); gl_FragColor = vec4(c.rgb, c.a * uA); }' })));
    m.scale.set(cv.width / s, cv.height / s, 1); overlay.add(m); const l = { m, u, w: cv.width / s, h: cv.height / s, ...o }; labels.push(l); return l;
  }
  for (const id in actors) actors[id].lab = label(STORY.actors.find((a) => a.id === id).label, { color: id === 'dinis' ? '#ffc857' : '#f4f1e8', edge: id === 'dinis' ? '#ffc857' : '#5fd0c5', fs: id === 'dinis' ? 32 : 30 });
  const cellLab = { newsroom: label('newsroom', { fs: 30, color: '#9fd8d2' }), instagram: label('posting desk', { fs: 30, color: '#9fd8d2' }) };
  const polLab = label('agent behaviour policy', { fs: 30, weight: 600, pill: 1 }), polSub = label('written: nothing unlisted', { fs: 30, color: '#e6ebee', pill: 1 }), polSub2 = label('today: logged and reviewed', { fs: 30, color: '#9fd8d2', pill: 1 });
  const noteLab = label('logged', { fs: 30, weight: 600, pill: 1 }), revLab = label('reviewed', { fs: 30, weight: 600, color: '#9fd8d2', pill: 1 });
  const siteLab = label('goes out', { fs: 32, weight: 600, pill: 1 }), badLab = label('check failed', { fs: 30, color: '#ff6b5e', edge: '#ff6b5e' }), goodLab = label('checks pass', { fs: 30, weight: 600, color: '#9fe6dd', pill: 1 });

  const tmp = new THREE.Vector3();
  let PX = 1;
  function place(l, wp, a, dx = 0, dy = 0, anchor = 'c') {
    l.m.visible = a > 0.01; if (!l.m.visible) return; tmp.copy(wp).project(camera);
    let x = (tmp.x + 1) / 2 * l.W + dx * PX, y = (tmp.y + 1) / 2 * l.H + dy * PX;
    if (anchor === 'r') x += l.w / 2; if (anchor === 'l') x -= l.w / 2;
    x = clamp(x, l.w * PX / 2 + 10, l.W - l.w * PX / 2 - 10);
    l.m.position.set(Math.round(x), Math.round(y), 0); l.m.scale.set(l.w * PX, l.h * PX, 1); l.u.uA.value = a;
  }

  function showSphere(a, u, v, y, k, glowA = 1) {
    const vis = k > 0.01; a.mesh.visible = a.g.m.visible = a.pl.m.visible = vis; if (!vis) return;
    const p = W(u, v, y); a.mesh.position.copy(p); a.mesh.scale.setScalar(a.rad * k);
    a.g.m.position.copy(p); a.g.u.uA.value = 0.85 * k * glowA; a.pl.m.position.copy(W(u, v, (y > TOP + 0.05 ? TOP : 0) + 0.008)); a.pl.u.uA.value = 0.55 * k * glowA;
  }

  function frame(t, w, h) {
    const land = w > h, lay = land ? LAY.land : LAY.port, still = reduced;
    PX = land ? 0.92 : 1.0;
    // camera: three-quarter, looking down on the floor
    const c = lay.cam, push = still ? 0 : win(t, 5.75, 6.35) * (1 - win(t, 8.0, 8.6));
    const fu = (2 * maQ.u + outP[0] + notePos[0]) / 4 - 0.3, fv = (2 * maQ.v + outP[1] + notePos[1]) / 4;
    const pp = land ? push : 0; // landscape moves the camera in; portrait zooms the frame about a point low in it (below)
    const tgt = W(lerp(c.tu, fu, pp), lerp(c.tv, fv, pp), 0), az = c.az * D2R, el = c.el * D2R, dist = c.dist * lerp(1, 0.7, pp);
    camera.fov = c.fov; camera.aspect = w / h; camera.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, Math.sin(el) * dist, tgt.z + Math.cos(az) * Math.cos(el) * dist);
    camera.lookAt(tgt); const z = land ? 1 : 1 + 0.4 * push, px = 0.9 * w, py = 0.76 * h; // zooming about (px, py) keeps the table out of the bottom fifth
    camera.setViewOffset(w, h, px * (1 - 1 / z), -c.sy * h + py * (1 - 1 / z), w / z, h / z); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    ocam.left = 0; ocam.right = w; ocam.top = h; ocam.bottom = 0; ocam.updateProjectionMatrix();
    for (const l of labels) { l.W = w; l.H = h; }

    // 0 to 1.6 s: the table opens, leaf by leaf, then its outline is traced
    floorU.uGlowA.value = 0.6 + 0.4 * win(t, 0.2, 1.6); leafMat.uniforms.uOpen.value = win(t, 0.1, 1.3);
    for (const lf of leaves) { const k = win(t, 0.05 + lf.k * 0.08, 0.7 + lf.k * 0.08); lf.grp.quaternion.setFromAxisAngle(lf.axis, (1 - k) * 62 * D2R); }
    leafMat.uniforms.uLit.value = win(t, 1.0, 2.0);
    const ot = win(t, 0.75, 1.5); setRib(outline, 0.9 * win(t, 0.75, 0.85) * (1 - 0.6 * push), ot, ot < 1 ? 2 : 0); setRib(outGlow, 0.22 * Math.max(ot, 0.8 * win(t, 0.0, 0.3)) * (1 - 0.7 * push), 1);
    tablePool.u.uA.value = 0.14 + 0.11 * win(t, 1.0, 2.0); setRib(ring, 0.45 * win(t, 1.6, 2.4), win(t, 1.6, 2.4));

    // the other cells, already at work, and the thin lines from them to the table
    for (const lay2 of ['port', 'land']) for (const cd of STORY.cells) {
      const cc = cells[lay2 + cd.id], on = (lay2 === 'land') === land, a = on ? win(t, 0.0, 0.6) : 0;
      setRib(cc.o, 0.75 * a, 1); cc.pl.u.uA.value = 0.18 * a; cc.pl.m.visible = a > 0;
      cc.members.forEach((m, j) => { m.g.m.visible = a > 0; const ang = m.a + t * 0.35 * (j % 2 ? 1 : -1); m.g.m.position.copy(W(cc.cu + Math.sin(ang) * m.r, cc.cv + Math.cos(ang) * m.r, 0.25)); m.g.u.uA.value = 0.5 * a; });
      if (on) place(cellLab[cd.id], W(cc.cu, cc.cv, 0), a * (1 - win(t, cd.id === 'newsroom' ? 2.5 : 3.2, cd.id === 'newsroom' ? 2.9 : 3.6)), 0, land ? -70 : 104); // each layout places only its own cells
    }

    // seats: Dinis comes down to the head; the three who are here rise from the centre and glide out; two arrive from other cells
    const arrivals = {};
    for (const id in actors) {
      const a = actors[id];
      if (a.from) {
        const cc = cells[(land ? 'land' : 'port') + a.from], st = a.at - 1.6, k = win(t, st, a.at);
        const p0 = [cc.cu, cc.cv], p2 = a.edge, mid = [lerp(p0[0], p2[0], 0.5) + (land ? 0.6 : 0.8), lerp(p0[1], p2[1], 0.5)];
        if (!arrivals[id]) { const pts = []; for (let j = 0; j <= 50; j++) { const s = j / 50, m = 1 - s; pts.push(W(m * m * p0[0] + 2 * m * s * mid[0] + s * s * p2[0], m * m * p0[1] + 2 * m * s * mid[1] + s * s * p2[1], 0.03)); }
          a.links = a.links || {}; const key = land ? 'land' : 'port'; if (!a.links[key]) a.links[key] = ribbon(pts, 0.03, TEAL, { order: 3 });
          for (const kk in a.links) if (kk !== key) a.links[kk].m.visible = false; arrivals[id] = a.links[key]; }
        const lk = arrivals[id], drawK = win(t, st - 0.9, st + 0.1), fadeL = 1 - 0.65 * win(t, a.at + 0.6, a.at + 1.6);
        setRib(lk, 0.5 * drawK * fadeL, drawK, drawK < 1 ? 1.5 : 0);
        const sOn = k < 0.86 ? k / 0.86 : 1, hop = k < 0.86 ? 0 : (k - 0.86) / 0.14, m = 1 - sOn;
        let u = m * m * p0[0] + 2 * m * sOn * mid[0] + sOn * sOn * p2[0], v = m * m * p0[1] + 2 * m * sOn * mid[1] + sOn * sOn * p2[1], y = 0.32;
        if (hop > 0) { u = lerp(p2[0], a.seat[0], hop); v = lerp(p2[1], a.seat[1], hop); y = 0.32 + TOP * hop + Math.sin(Math.PI * hop) * 0.35; }
        a.pos = [u, v, y]; a.k = win(t, st - 0.2, st + 0.25);
      } else if (a.role === 'person') {
        const k = win(t, a.at - 0.6, a.at); a.pos = [a.seat[0], a.seat[1], TOP + 0.38 + (1 - k) * 2.2]; a.k = k;
      } else {
        const k = win(t, a.at - 0.55, a.at); a.pos = [lerp(0, a.seat[0], k), lerp(0, a.seat[1], k), TOP + 0.3 + Math.sin(Math.PI * k) * 0.25]; a.k = win(t, a.at - 0.6, a.at - 0.35);
      }
    }

    // 3 to 5.6 s: the policy file rises at the centre; a thread runs from it to each lane, and the lane is drawn from there to the gate
    const pk = win(t, 3.0, 3.45), bob = Math.sin(t * 1.4) * 0.03;
    policy.m.visible = pk > 0.01; policy.m.position.copy(W(0, 0, TOP + 0.15 + pk * 0.8 + bob)); policy.m.scale.setScalar(Math.max(pk, 0.01));
    policy.m.rotation.set(-0.45, (land ? 74 : 14) * D2R, 0, 'YXZ'); policy.g.m.position.copy(policy.m.position); policy.g.u.uA.value = 0.35 * pk;
    laneIds.forEach((id) => {
      const ln = lanes[id], order = [2, 1, 3, 0, 4][ln.i], t0 = 3.35 + order * 0.2, tk = win(t, t0, t0 + 0.45), lk = win(t, t0 + 0.4, t0 + 1.35);
      const pulse = t > t0 + 1.4 && t < 6.2 ? ((t - t0 - 1.4) * 0.8) % 1 : -9;
      setRib(ln.thread, (0.75 - 0.4 * win(t, 5.8, 6.6)) * (tk > 0 ? 1 : 0), tk, tk < 1 ? 2.2 : 0, still ? -9 : pulse);
      setRib(ln.l, 0.9 * (lk > 0 ? 1 : 0), lk, lk < 1 ? 1.8 : 0); setRib(ln.r, 0.9 * (lk > 0 ? 1 : 0), lk, lk < 1 ? 1.8 : 0);
      setRib(ln.fill, 0.11 * lk, lk, 0, -9, t);
      ln.drawn = lk;
    });

    // 5.4 to 6 s: each agent steps off the table into its own lane and starts along it
    for (const id of laneIds) {
      const a = actors[id], ln = lanes[id], k = win(t, 5.35 + ln.i * 0.06, 5.95 + ln.i * 0.06);
      if (k > 0) { const q = ln.at(S_WORK * Math.max(0, (k - 0.35) / 0.65)), hop = Math.min(1, k / 0.35);
        const su = a.seat[0], sv = a.seat[1], s0 = ln.at(0); let u, v, y;
        if (k < 0.35) { u = lerp(su, s0.u, hop); v = lerp(sv, s0.v, hop); y = lerp(TOP + 0.3, 0.3, hop) + Math.sin(Math.PI * hop) * 0.3; } else { u = q.u; v = q.v; y = 0.3; }
        a.pos = [u, v, y]; }
    }
    // 6 to 8 s: the producer drifts out; a note is written at once; the maestro turns, reads it, and the producer goes back
    const dOut = win(t, 6.0, 6.6), dBack = win(t, 7.45, 8.05), dk = still ? 0 : dOut * (1 - dBack);
    if (t > 5.95) { const q = pr.at(S_WORK), wob = Math.sin(dk * Math.PI) * 0.25; actors.producer.pos = [lerp(q.u, outP[0], dk) + wob * q.tu, lerp(q.v, outP[1], dk) + wob * q.tv, 0.3]; }
    const nk = still ? 1 : win(t, 6.45, 6.65);
    note.m.visible = nk > 0.01; note.m.position.copy(W(notePos[0], notePos[1], 0.32 + 0.1 * nk)); note.m.scale.setScalar(Math.max(0.01, nk * (1 + 0.25 * Math.sin(Math.PI * win(t, 6.4, 6.75)))));
    note.m.rotation.set(-0.5, (land ? 74 : 14) * D2R, 0, 'YXZ'); note.g.m.position.copy(note.m.position); note.g.u.uA.value = 0.6 * nk * (1 - 0.6 * win(t, 7.6, 8.4)) + (still ? 0 : 0.8 * Math.exp(-Math.pow((t - 6.5) / 0.12, 2)));
    const gk = still ? 0 : win(t, 6.55, 6.85) * (1 - win(t, 8.1, 8.5));
    const mp = actors.maestro.pos; gazeGrp.position.copy(W(mp ? mp[0] : maQ.u, mp ? mp[1] : maQ.v, 0.02));
    const toNote = Math.atan2(notePos[0] - maQ.u, notePos[1] - maQ.v), ahead = Math.atan2(maQ.tu, maQ.tv); // turns +x (v) towards (u, v)
    gazeGrp.rotation.set(0, lerp(ahead, toNote, win(t, 6.5, 6.85)), 0); gaze.material.uniforms.uA.value = gk;
    const rk = still ? 1 : win(t, 6.7, 6.95), rFade = still ? 0.45 : 1 - 0.7 * win(t, 8.3, 8.8);
    setRib(review, 0.85 * (rk > 0 ? 1 : 0) * rFade, rk, rk < 1 ? 2 : 0, !still && t > 6.95 && t < 7.55 ? (t - 6.95) / 0.6 : -9);

    // 8 to 10 s: two changes travel to the gate; the conductor's fails a check and stops in coral; the maestro's passes and the gate glows teal
    const bk = win(t, 7.95, 8.85), gk2 = win(t, 8.25, 9.25), through = win(t, 9.2, 9.7);
    const cs = lanes.conductor.at(lerp(S_WORK, 0.955, bk)), shake = (t > 8.85 && t < 9.25 && !still) ? Math.sin((t - 8.85) * 60) * 0.03 * (1 - (t - 8.85) / 0.4) : 0;
    const bOn = still ? 1 : win(t, 7.9, 8.1);
    bad.m.visible = bOn > 0.01; bad.m.position.copy(W(cs.u, cs.v + shake, 0.42)); bad.m.scale.setScalar(Math.max(0.01, bOn)); bad.m.rotation.set(-0.5, (land ? 74 : 14) * D2R, 0, 'YXZ');
    const failK = still ? 1 : win(t, 8.8, 9.0); bad.u.uTint.value.set(...CORAL); bad.u.uTintA.value = 0.55 * failK; bad.g.u.uCol.value.set(...(failK > 0 ? CORAL : INK)); bad.g.m.position.copy(bad.m.position); bad.g.u.uA.value = bOn * (0.3 + 0.9 * failK);
    const gOn = still ? 1 : win(t, 8.2, 8.4), gq = gk2 < 1 ? ma.at(lerp(S_WORK, 1, gk2)) : null;
    const gpos = gq ? [gq.u, gq.v] : [lerp(GATE_U - 0.15, GATE_U + 1.7, through), 0];
    good.m.visible = gOn > 0.01; good.m.position.copy(W(gpos[0], gpos[1], 0.42 - 0.38 * through)); good.m.scale.setScalar(Math.max(0.01, gOn));
    good.m.rotation.set(-0.5 - through * 1.07, (land ? 74 : 14) * D2R, 0, 'YXZ'); good.u.uTint.value.set(...TEAL); good.u.uTintA.value = 0.4 * win(t, 9.15, 9.4);
    good.g.u.uCol.value.set(...TEAL); good.g.m.position.copy(good.m.position); good.g.u.uA.value = gOn * (0.25 + 0.6 * win(t, 9.15, 9.4));
    // the carriers hold still while their changes go
    const gateA = win(t, 4.6, 5.4), passK = still ? 1 : win(t, 9.15, 9.45), failFlash = still ? 0.5 : win(t, 8.8, 8.95) * (1 - 0.5 * win(t, 9.2, 9.8));
    gate.visible = gateA > 0.01; gateU.uA.value = gateA * (0.75 + 0.25 * passK); gateU.uCol.value.set(lerp(INK[0], TEAL[0], passK), lerp(INK[1], TEAL[1], passK), lerp(INK[2], TEAL[2], passK));
    setRib(threshold, 0.7 * gateA, 1); floorU.uGateA.value = gateA * (0.4 + passK);
    gateGlowT.m.position.copy(W(GATE_U, 0, 0.6)); gateGlowT.u.uA.value = passK * 0.55 + (still ? 0 : 0.6 * Math.exp(-Math.pow((t - 9.3) / 0.15, 2))); gateGlowT.m.visible = gateGlowT.u.uA.value > 0.01;
    const bSlot = lanes.conductor.at(0.99); gateGlowC.m.position.copy(W(bSlot.u, bSlot.v, 0.5)); gateGlowC.u.uA.value = failFlash * 0.7; gateGlowC.m.visible = failFlash > 0.01;
    setRib(siteEdge, gateA * (0.35 + 0.55 * passK), 1); sitePool.u.uA.value = 0.06 * gateA + 0.3 * passK; sitePool.m.visible = sitePool.u.uA.value > 0.01;

    // spheres and their labels
    for (const id in actors) {
      const a = actors[id]; if (!a.pos) { showSphere(a, 0, 0, 0, 0); a.lab.m.visible = false; continue; }
      showSphere(a, a.pos[0], a.pos[1], a.pos[2], a.k ?? 1, id === 'producer' && dk > 0.5 ? 1.25 : id === 'dinis' ? 1 - 0.75 * push : 1);
      const inPlay = (id === 'producer' || id === 'maestro') ? win(t, 5.9, 6.2) * (1 - win(t, 8.3, 8.7)) : 0;
      const la0 = a.from ? win(t, a.at - 1.0, a.at - 0.6) : win(t, a.at - 0.2, a.at + 0.2), la = id === 'dinis' ? la0 * (still ? 1 : 1 - win(t, 3.5, 3.8) * (1 - win(t, 8.6, 9.0))) : still ? 0 : Math.max(la0 * (1 - win(t, 3.6, 4.0)), inPlay), lp = W(a.pos[0], a.pos[1], a.pos[2]);
      const side = { journalist: 'l', conductor: 'l', producer: 'r', posting: 'r' }[id], seated = !lanes[id] || t < 5.6;
      if (id === 'dinis') { if (land) place(a.lab, lp, la * (a.k ?? 1), 0, -66); else place(a.lab, lp, la * (a.k ?? 1), 86, -4, 'r'); }
      else if (id === 'producer' && t > 5.95 && t < 8.7) if (land) place(a.lab, lp, la * (a.k ?? 1), -44, -6, 'l'); else place(a.lab, lp, la * (a.k ?? 1), 0, -72);
      else if (side && seated) place(a.lab, lp, la * (a.k ?? 1), side === 'l' ? -54 : 54, 0, side); else place(a.lab, lp, la * (a.k ?? 1), 0, 60);
    }
    // file labels
    const pl1 = win(t, 3.25, 3.6) * (1 - push), pl2 = still ? 1 : win(t, 3.6, 3.8) * (1 - win(t, 4.85, 5.0)), pl3 = still ? 1 : win(t, 4.95, 5.15) * (1 - win(t, 6.15, 6.35)), d3 = still ? 36 : 0;
    if (land) { place(polLab, policy.m.position, pl1, 0, 116); place(polSub, policy.m.position, pl2, 0, 60 + d3 * 1.4); place(polSub2, policy.m.position, pl3, 0, 60); }
    else { place(polLab, policy.m.position, pl1, 0, -46); place(polSub, policy.m.position, pl2, 0, -100); place(polSub2, policy.m.position, pl3, 0, -100 - d3 * 1.4); }
    place(noteLab, note.m.position, nk * (still ? 1 : 1 - 0.5 * win(t, 8.4, 8.9)), 0, 50);
    place(revLab, rv[15], still ? 0.85 : win(t, 6.8, 7.0) * (1 - win(t, 8.4, 8.7)), 0, 34);
    place(siteLab, W(GATE_U, GW / 2, 1.6), gateA * (1 - push), 16, 6, 'r');
    place(badLab, bad.m.position, failK, -44, land ? 0 : -6, 'l'); if (land) place(goodLab, W(GATE_U + 1.7, 0, 0.05), passK, 0, -70); else place(goodLab, W(GATE_U + 1.7, 0, 0.05), passK, -128, 6, 'l');
    for (const pr2 of [policy, note, bad, good]) pr2.g.m.visible = pr2.m.visible;
  }

  return {
    render(t, w, h) {
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      renderer.setSize(w, h, false); frame(reduced ? STILL_T : t, w, h);
      renderer.clear(); renderer.render(scene, camera); renderer.clearDepth(); renderer.render(overlay, ocam);
    },
    dispose() { for (const d of disposables) d.dispose?.(); renderer.dispose(); },
  };
}
