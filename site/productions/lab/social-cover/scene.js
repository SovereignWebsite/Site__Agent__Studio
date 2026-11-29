// The cover: the film's first frame, which is also the post's thumbnail, and its hook. One path, top to bottom in the
// vertical cut (left to right in the horizontal one), with five stations: Dinis (the amber sphere, the one person),
// Claude, the Agile Cells (three small hexagonal cells with teal agents), Buffer (a hub ring), then the three places we
// publish. Thin bright links join them; from Buffer the link forks into three. The frame at t = 0 is already the whole
// picture. Then one light leaves Dinis and travels the path, each station brightening as it passes; at Buffer it splits
// into three and the three marks light together at about 4.5 s; then it holds.
// Everything is laid out in pixels under an orthographic camera, one layout per orientation.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-cover',
  title: 'How we publish: the cover',
  beat: 'The whole path on one frame: Dinis, Claude, the Agile Cells, Buffer, then Instagram, LinkedIn and YouTube; one light runs it and the three places light together.',
  seconds: 6,
  sources: [
    { title: 'How we publish: treatment', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/treatment.md' },
    { title: 'Agile Cells', url: 'https://studio.agents.sovereignweb.site/productions/agile-cells/' },
  ],
};

// The story, in one place.
const STORY = {
  headline: 'How we publish',
  sub: ['One yes, then three platforms,', 'automatically'], // the yes comes first, as it does in the flow // two lines in the vertical cut, one in the horizontal
  stations: [
    { id: 'dinis', label: 'Dinis', who: 'amber' },
    { id: 'claude', label: 'Claude', who: 'teal' },
    { id: 'cells', label: 'Agile Cells', who: 'teal' },
    { id: 'buffer', label: 'Buffer', who: 'ink' },
  ],
  marks: [{ id: 'instagram', label: 'Instagram' }, { id: 'linkedin', label: 'LinkedIn' }, { id: 'youtube', label: 'YouTube' }],
  pass: [0.35, 1.15, 2.05, 3.35], // when the light reaches each station
  cellsLeave: 2.6, // the light rests a moment in the cells, then goes on
  land: 4.5, // the three marks light together
  still: 6,
};

const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const AMBER = [1.0, 0.784, 0.341], TEAL = [0.373, 0.816, 0.773], INK = [0.957, 0.945, 0.91];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const s5 = (x) => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (x) => { x = clamp(x); const c = 1.7, u = x - 1; return 1 + (c + 1) * u * u * u + c * u * u; };
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// Layouts in pixels: station centres, where each pill sits, the marks, the headline band.
const LAY = {
  // the vertical cut keeps headline, path and marks inside the centre square (y 280 to 1000), so a square crop or a
  // small thumbnail still shows the whole idea
  port: { W: 720, H: 1280, band: [180, 352], head: [360, 316, 72], sub: [[360, 214], [360, 252]], // the subline sits above, outside the square
    st: [[300, 424], [300, 540], [300, 668], [300, 792]], pill: [[358, 424, 'l'], [358, 540, 'l'], [380, 668, 'l'], [358, 792, 'l']],
    marks: [[140, 892], [360, 892], [580, 892]], names: 968, glyph: 54 },
  land: { W: 1280, H: 720, band: [0, 160], head: [640, 62, 64], sub: [[640, 124]],
    st: [[140, 400], [355, 400], [585, 400], [805, 400]], pill: [[140, 478, 'c'], [355, 478, 'c'], [585, 498, 'c'], [805, 478, 'c']],
    marks: [[1010, 254], [1010, 400], [1010, 546]], names: null, glyph: 54 },
};

export async function create({ canvas, THREE, reduced }) {
  const rnd = prng(29112026);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(0, 720, 0, -1280, -10, 10);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const unit = keep(new THREE.PlaneGeometry(1, 1));

  // backdrop: house navy, a faint hexagonal floor, a vignette, grain against banding
  const bgU = { uRes: { value: new THREE.Vector2(720, 1280) }, uT: { value: 0 } };
  const bg = new THREE.Mesh(keep(new THREE.PlaneGeometry(2, 2)), keep(new THREE.ShaderMaterial({ uniforms: bgU, depthTest: false, depthWrite: false,
    vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: `precision highp float; uniform vec2 uRes; uniform float uT;
      float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.8660254, 0.5)), p.y); }
      void main(){ vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), uv = p / uRes;
        vec3 col = mix(vec3(0.043, 0.078, 0.125), vec3(0.071, 0.149, 0.227), 0.8 * exp(-pow((uv.y - 0.5) / 0.45, 2.0)));
        vec2 q = p / 46.0, a = vec2(1.0, 1.7320508), h = a * 0.5;
        vec2 g1 = mod(q, a) - h, g2 = mod(q - h, a) - h, g = dot(g1, g1) < dot(g2, g2) ? g1 : g2;
        float e = abs(hexD(g) - 0.5); col += vec3(0.55, 0.75, 0.85) * smoothstep(0.03, 0.0, e) * 0.035;
        vec2 c = (uv - 0.5) * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.6;
        col *= 1.0 - 0.45 * smoothstep(0.3, 0.9, length(c));
        col += (fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) * 2.5 / 255.0;
        gl_FragColor = vec4(col, 1.0); }` })));
  bg.frustumCulled = false; bg.renderOrder = -10; scene.add(bg);

  // a shape: disc, ring or hexagonal ring, with a capped soft halo, additive, in pixels
  const shapeFrag = `precision highp float; varying vec2 vUv; uniform float uKind, uR, uW, uI, uHalo, uSize; uniform vec3 uCol;
    float hexD(vec2 p){ p = abs(p); return max(dot(p, vec2(0.8660254, 0.5)), p.y); }
    void main(){ vec2 p = (vUv - 0.5) * uSize; float d;
      if (uKind < 0.5) d = length(p) - uR; else if (uKind < 1.5) d = abs(length(p) - uR) - uW; else d = abs(hexD(p.yx) - uR) - uW;
      float core = smoothstep(1.0, -1.0, d), halo = exp(-max(d, 0.0) / (uR * 0.35 + 3.0)) * uHalo;
      float fill = uKind > 0.5 ? smoothstep(1.0, -1.0, (uKind < 1.5 ? length(p) : hexD(p.yx)) - uR) * 0.06 : 0.0;
      float shade = uKind < 0.5 ? 0.72 + 0.5 * clamp(1.0 - length(p - vec2(-0.38, 0.38) * uR) / (uR * 1.3), 0.0, 1.0) : 1.0;
      vec3 c = uCol * (core * (0.2 + 0.8 * uI) * shade + halo * uI + fill * uI) + vec3(1.0) * core * 0.2 * (uKind < 0.5 ? 1.0 : 0.0) * shade * shade;
      float edge = 1.0 - smoothstep(0.42, 0.5, max(abs(vUv.x - 0.5), abs(vUv.y - 0.5)));
      gl_FragColor = vec4(c * edge, 1.0); }`;
  const shapes = [];
  const shape = (kind, r, w, col, order = 2) => { const u = { uKind: { value: kind }, uR: { value: r }, uW: { value: w }, uI: { value: 1 }, uHalo: { value: 0.35 }, uSize: { value: r * 4 + 40 }, uCol: { value: new THREE.Vector3(...col) } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: shapeFrag })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); const o = { m, u, at(x, y, s = 1) { m.position.set(x, -y, 0); const z = u.uSize.value * s; m.scale.set(z, z, 1); } }; shapes.push(o); return o; };

  // a link: a thin line from A to B, lit behind the light, with a bright head
  const linkFrag = `precision highp float; varying vec2 vUv; uniform float uProg, uBase, uL; uniform vec3 uCol;
    void main(){ float across = abs(vUv.y - 0.5) * 22.0, along = vUv.x * uL, lit = step(vUv.x, uProg);
      float core = smoothstep(3.9, 2.9, across), glow = exp(-max(across - 4.0, 0.0) / 2.5) * 0.15, head = exp(-abs(along - uProg * uL) / 18.0) * step(0.001, uProg) * step(uProg, 0.999);
      float i = uBase + lit * (1.0 - uBase);
      gl_FragColor = vec4(uCol * (core + glow) * i + vec3(1.0) * core * head * 1.2, 1.0); }`;
  const link = (col) => { const u = { uProg: { value: 0 }, uBase: { value: 0.7 }, uL: { value: 100 }, uCol: { value: new THREE.Vector3(...col) } };
    const m = new THREE.Mesh(unit, keep(new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: linkFrag })));
    m.frustumCulled = false; m.renderOrder = 1; scene.add(m);
    return { m, u, set(a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); m.position.set((a[0] + b[0]) / 2, -(a[1] + b[1]) / 2, 0); m.rotation.z = -Math.atan2(dy, dx); m.scale.set(L, 22, 1); u.uL.value = L; } }; };

  // textures: platform marks (standard, unaltered), dark discs, pills, headline lines
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
    const t = keep(new THREE.CanvasTexture(c)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const markTex = {
    instagram: tex(256, 256, (g) => { g.strokeStyle = '#ffffff'; g.lineWidth = 20; rr(g, 26, 26, 204, 204, 60); g.stroke(); g.beginPath(); g.arc(128, 128, 48, 0, Math.PI * 2); g.stroke(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(182, 74, 13, 0, Math.PI * 2); g.fill(); }),
    linkedin: tex(256, 256, (g) => { g.fillStyle = '#0A66C2'; rr(g, 8, 8, 240, 240, 34); g.fill(); g.fillStyle = '#ffffff'; g.font = `700 160px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillText('in', 134, 196); }),
    youtube: tex(360, 256, (g) => { g.fillStyle = '#FF0000'; rr(g, 8, 8, 344, 240, 60); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.moveTo(146, 76); g.lineTo(146, 180); g.lineTo(234, 128); g.closePath(); g.fill(); }),
  };
  const ASPECT = { instagram: 1, linkedin: 1, youtube: 360 / 256 };
  const discTex = tex(256, 256, (g) => { g.fillStyle = 'rgba(11, 20, 32, 0.92)'; g.beginPath(); g.arc(128, 128, 122, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(244, 241, 232, 0.3)'; g.lineWidth = 3; g.stroke(); });
  const flat = (tx, order = 5) => { const m = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })));
    m.frustumCulled = false; m.renderOrder = order; scene.add(m); return m; };
  const OUT = { amber: 'rgba(255, 200, 87, 1)', teal: 'rgba(95, 208, 197, 0.95)', ink: 'rgba(244, 241, 232, 0.5)' };
  // every label a pill: navy at 85%, a 1 px outline in the speaker's colour, Semibold ink
  const pill = (text, px, outline) => { const f = `600 ${px * 2}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const cw = Math.ceil(c0.measureText(text).width + px * 1.7) + 4, ch = Math.ceil(px * 2 * 1.7) + 4;
    const m = flat(tex(cw, ch, (g, w, h) => { g.fillStyle = 'rgba(11, 20, 32, 0.85)'; rr(g, 2, 2, w - 4, h - 4, (h - 4) / 2); g.fill(); g.strokeStyle = outline; g.lineWidth = 2; g.stroke();
      g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#f4f1e8'; g.fillText(text, w / 2, h / 2 + px * 0.08); }), 7);
    m.scale.set(cw / 2, ch / 2, 1); m.userData.w = cw / 2; return m; };
  const line = (text, px, weight, alpha) => { const f = `${weight} ${px * 2}px ${FONT}`, c0 = document.createElement('canvas').getContext('2d'); c0.font = f;
    const cw = Math.ceil(c0.measureText(text).width + px), ch = Math.ceil(px * 2 * 1.4);
    const m = flat(tex(cw, ch, (g, w, h) => { g.font = f; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = `rgba(244, 241, 232, ${alpha})`; g.fillText(text, w / 2, h / 2 + px * 0.08); }), 9);
    m.scale.set(cw / 2, ch / 2, 1); return m; };
  const band = new THREE.Mesh(unit, keep(new THREE.MeshBasicMaterial({ color: 0x0b1420, transparent: true, opacity: 0.85, depthTest: false, depthWrite: false })));
  band.frustumCulled = false; band.renderOrder = 8; scene.add(band);
  const headP = { port: line(STORY.headline, 72, 600, 1), land: line(STORY.headline, 64, 600, 1) };
  const subP = { port: STORY.sub.map((s) => line(s, 36, 500, 0.88)), land: [line(STORY.sub.join(' '), 36, 500, 0.88)] };

  // the stations
  const dinis = shape(0, 37, 0, AMBER, 3), claude = shape(0, 36, 0, TEAL, 3), hub = shape(1, 34, 4.5, INK, 3), hubCore = shape(0, 9, 0, INK, 3);
  const CELL_R = 28, cellOff = [[0, -31], [-28, 17], [28, 17]], cells = cellOff.map(() => shape(2, CELL_R, 2.6, TEAL.map((v, i) => lerp(v, INK[i], 0.35)), 2));
  const agents = []; cellOff.forEach((_, c) => { for (let j = 0; j < 3; j++) agents.push({ c, ph: rnd() * 6.28, sp: 0.7 + rnd() * 0.6, r: 8 + rnd() * 7, m: shape(0, 4.6, 0, TEAL, 4) }); });
  const pulse = shape(0, 11, 0, INK, 6), forks = [0, 1, 2].map(() => shape(0, 10, 0, INK, 6));
  const pills = STORY.stations.map((s) => pill(s.label, 30, OUT[s.who]));
  // the path's colour reads down it: amber from Dinis to Claude (his yes), teal after
  const links = [AMBER, TEAL, TEAL].map((c) => link(c)), forkLinks = [0, 1, 2].map(() => link(TEAL));
  const marks = STORY.marks.map((k) => ({ disc: flat(discTex, 5), glyph: flat(markTex[k.id], 6), glow: shape(1, 58, 3.6, INK, 4), name: pill(k.label, 28, OUT.ink) }));

  // the light's place on the path at time t: [x, y] or null
  const pathAt = (L, t) => { const P = STORY.pass, S = L.st;
    if (t < P[0]) return null;
    if (t < P[1]) { const k = s5((t - P[0]) / (P[1] - P[0])); return [lerp(S[0][0], S[1][0], k), lerp(S[0][1], S[1][1], k)]; }
    if (t < P[2]) { const k = s5((t - P[1]) / (P[2] - P[1])); return [lerp(S[1][0], S[2][0], k), lerp(S[1][1], S[2][1], k)]; }
    if (t < STORY.cellsLeave) return [S[2][0], S[2][1]];
    if (t < P[3]) { const k = s5((t - STORY.cellsLeave) / (P[3] - STORY.cellsLeave)); return [lerp(S[2][0], S[3][0], k), lerp(S[2][1], S[3][1], k)]; }
    return null; };
  const segProg = (t, a, b) => clamp((t - a) / (b - a));

  function render(time, w, h) {
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false); renderer.setViewport(0, 0, w, h);
    const t = reduced ? STORY.still : clamp(time, 0, meta.seconds), port = h >= w, L = port ? LAY.port : LAY.land, P = STORY.pass;
    camera.left = 0; camera.right = w; camera.top = 0; camera.bottom = -h; camera.updateProjectionMatrix(); bgU.uRes.value.set(w, h); bgU.uT.value = t;
    const sx = w / L.W, sy = h / L.H, X = (p) => [p[0] * sx, p[1] * sy];
    const S = L.st.map(X);
    // how lit each station is: calm and complete at t = 0, a lift as the light passes, a little brighter after
    const lift = (tp) => 0.7 + 0.3 * sstep((t - tp) / 0.3) + 0.9 * Math.exp(-Math.pow((t - tp) / 0.35, 2));
    const breathe = (k) => 1 + 0.04 * Math.sin(t * 1.6 + k);
    dinis.at(...S[0], breathe(0)); dinis.u.uI.value = lift(P[0] - 0.1); dinis.u.uHalo.value = 0.16;
    claude.at(...S[1], breathe(1)); claude.u.uI.value = lift(P[1]); claude.u.uHalo.value = 0.14;
    const cellI = 0.7 + 0.3 * sstep((t - P[2]) / 0.3) + 0.8 * clamp(Math.min((t - P[2] + 0.2) / 0.2, (STORY.cellsLeave + 0.3 - t) / 0.3));
    cells.forEach((c, i) => { c.at(S[2][0] + cellOff[i][0] * sx, S[2][1] + cellOff[i][1] * sy); c.u.uI.value = cellI; c.u.uHalo.value = 0.08; });
    // agents move inside their cells; faster while the light rests there
    const busy = 1 + 1.2 * clamp(Math.min((t - P[2]) / 0.3, (STORY.cellsLeave + 0.4 - t) / 0.4));
    agents.forEach((a) => { const ang = a.ph + t * a.sp * busy * 1.4, cx = S[2][0] + cellOff[a.c][0] * sx, cy = S[2][1] + cellOff[a.c][1] * sy;
      a.m.at(cx + Math.cos(ang) * a.r * 0.9, cy + Math.sin(ang * 1.3) * a.r * 0.7); a.m.u.uI.value = cellI; a.m.u.uHalo.value = 0.25; });
    hub.at(...S[3]); hub.u.uI.value = lift(P[3]); hub.u.uHalo.value = 0.1; hubCore.at(...S[3]); hubCore.u.uI.value = lift(P[3]);
    // links between stations, lit behind the light
    const edge = (a, b, ra, rb) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); return [[a[0] + dx / d * ra, a[1] + dy / d * ra], [b[0] - dx / d * rb, b[1] - dy / d * rb]]; };
    const R = [42, 41, 62, 42];
    [[0, 1, P[0], P[1], 42, 41], [1, 2, P[1], P[2] - 0.25, 41, 62], [2, 3, STORY.cellsLeave, P[3], 50, 42]].forEach(([i, j, a, b, ra, rb], k) => { const [A, B] = edge(S[i], S[j], ra, rb); links[k].set(A, B); links[k].u.uProg.value = s5(segProg(t, a, b)); });
    // the marks and the three-way fork from Buffer
    const M = L.marks.map(X), land = STORY.land, fk = s5(segProg(t, P[3] + 0.05, land)), gpx = L.glyph, rDisc = gpx * 0.92;
    marks.forEach((m, j) => { const [x, y] = M[j], pop = 1 + 0.05 * Math.sin(clamp((t - land) / 0.5) * Math.PI);
      m.disc.position.set(x, -y, 0); m.disc.scale.set(rDisc * 2 * pop, rDisc * 2 * pop, 1);
      m.glyph.position.set(x, -y, 0); m.glyph.scale.set(gpx * ASPECT[STORY.marks[j].id] * pop, gpx * pop, 1);
      m.glow.u.uR.value = rDisc + 3; m.glow.u.uSize.value = (rDisc + 3) * 4 + 40; m.glow.at(x, y, pop); m.glow.u.uI.value = 1.0 + 0.45 * Math.exp(-Math.pow((t - land - 0.15) / 0.35, 2)); m.glow.u.uHalo.value = 0.12;
      const [A, B] = edge(S[3], [x, y], 42, rDisc + 6); forkLinks[j].set(A, B); forkLinks[j].u.uProg.value = fk;
      const f = forks[j]; if (fk > 0.001 && fk < 0.999) { f.m.visible = true; f.at(lerp(A[0], B[0], fk), lerp(A[1], B[1], fk)); f.u.uI.value = 1.2; f.u.uHalo.value = 0.3; } else f.m.visible = false;
      if (port) m.name.position.set(x, -L.names * sy, 0); else m.name.position.set(x + rDisc + 22 + m.name.userData.w / 2, -y, 0); });
    // the light itself
    const pp = pathAt({ st: S }, t); if (pp) { pulse.m.visible = true; pulse.at(pp[0], pp[1]); pulse.u.uI.value = 1.2; pulse.u.uHalo.value = 0.3; } else pulse.m.visible = false;
    // pills beside (vertical cut) or under (horizontal cut) the stations
    pills.forEach((p, i) => { const [px, py, al] = L.pill[i], x = px * sx, y = py * sy; p.position.set(al === 'l' ? x + p.userData.w / 2 : x, -y, 0); });
    // the headline on its band
    band.position.set(w / 2, -((L.band[0] + L.band[1]) / 2) * sy, 0); band.scale.set(w, (L.band[1] - L.band[0]) * sy, 1);
    for (const k of ['port', 'land']) { const on = (k === 'port') === port; headP[k].visible = on; subP[k].forEach((m) => (m.visible = on)); }
    const hd = port ? headP.port : headP.land; hd.position.set(L.head[0] * sx, -L.head[1] * sy, 0);
    (port ? subP.port : subP.land).forEach((m, i) => m.position.set(L.sub[i][0] * sx, -L.sub[i][1] * sy, 0));
    renderer.render(scene, camera);
  }
  function dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); }
  return { render, dispose };
}
