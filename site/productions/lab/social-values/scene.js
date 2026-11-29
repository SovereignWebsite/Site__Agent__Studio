// The four values, v0.2: this film was one sprint, and the four values of the Agile Manifesto are in it, shown as real
// moments from this film's own sprint. Four warm lights hang over the cell's table and light one by one; beside each, the
// value brightens and what it is preferred over dims. 1: the cell (Dinis, journalist, posting agent, maestro, film lead)
// pass the brief, facts, notes and sign-off across the table, while the files slide out of the middle and serve from
// beneath. 2: the review round: ten blocks each send a strip of eight frames to the reviewers (80 frames), notes come back,
// the document stack dims and sinks. 3: Dinis drops two notes onto the blocks in his own words, "rework it" and "up to 90
// secs". 4: the storyboard v4 folds away and a different v5 forms, the clock going from 01:09 to 01:20. Beside the table
// one small teal sphere keeps writing the chronicle on a growing scroll.
// Three-quarter orthographic camera over a clean floor; composed for 720x1280 first, 1280x720 second.
// A lab scene component (see ../harness.js for the contract). render(t) is a pure function of t. Apache-2.0. By c.productions.
export const meta = {
  id: 'social-values',
  title: 'The four values',
  beat: 'Four warm lights, the four values of the Agile Manifesto, light one by one over the cell, and under each a real moment of this sprint: the cell passing the brief and notes, a review round of 80 frames, Dinis asking for a rework, the storyboard rewritten from v4 to v5.',
  seconds: 22,
  sources: [
    { title: 'Manifesto for Agile Software Development (2001)', url: 'https://agilemanifesto.org/' },
    { title: 'How we publish: how this film is made', url: 'https://studio.agents.sovereignweb.site/productions/social-posting/process.md' },
  ],
};

// The story, in one place. Each value is preferred OVER what is given up (UNDER); the cell ACTS it out, FROM..TO seconds.
const STORY = {
  caption: 'the Agile Manifesto, 2001',
  cell: ['Dinis', 'journalist', 'posting agent', 'maestro', 'film lead'],
  values: [
    { over: 'individuals and interactions', tag: 'interactions', under: 'processes and tools', act: 'the cell passes the brief, facts, notes and sign-off; the files serve from beneath', from: 3.6, to: 8.6 },
    { over: 'working software', tag: 'working software', under: 'comprehensive documentation', act: 'ten blocks send a strip of eight frames each to the reviewers, 80 frames; notes come back; the documents sink', from: 8.6, to: 13.4 },
    { over: 'customer collaboration', tag: 'customer', under: 'contract negotiation', act: 'Dinis drops two notes onto the blocks: rework it, up to 90 secs', from: 13.4, to: 17.2 },
    { over: 'responding to change', tag: 'change', under: 'following a plan', act: 'storyboard v4 folds away and v5 forms; the clock goes from 01:09 to 01:20', from: 17.2, to: 22 },
  ],
  // who sends what to whom in the first beat (indices into cell)
  messages: [[0, 4, 'brief'], [4, 1, 'brief'], [1, 4, 'facts'], [1, 2, 'facts'], [3, 4, 'notes'], [2, 3, 'notes'], [4, 0, 'notes'], [0, 4, 'sign-off'], [0, 2, 'sign-off']],
  review: { blocks: 10, frames: 8, label: '80 frames' },
  dinis: ['rework it', 'up to 90 secs'],
  change: { from: 'v4', to: 'v5', clock: ['01:09', '01:20'] },
};
// the motion is timed on an 18 s draft timeline (OLD); the voice's timeline (STORY) is mapped onto it piecewise
const OLDK = [0, 3, 7, 11, 14, 18], NEWK = [0, ...STORY.values.map((v) => v.from), 22];
const warp = (T) => { for (let i = 0; i < 5; i++) if (T <= NEWK[i + 1]) return lerp(OLDK[i], OLDK[i + 1], (T - NEWK[i]) / (NEWK[i + 1] - NEWK[i])); return 18; };
const OLDB = [[3, 7], [7, 11], [11, 14], [14, 18]];

const AMBER = [1.0, 0.784, 0.341], TEAL = [0.373, 0.816, 0.773], INK = [0.957, 0.945, 0.91], LAMP = [1.0, 0.95, 0.86]; // amber is Dinis only
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const PI = Math.PI, D2R = PI / 180;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sstep = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const env = (t, a, b) => sstep((t - a) / (b - a));
const fract = (x) => x - Math.floor(x);
function prng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const split2 = (s) => { const w = s.split(' '); if (w.length < 2) return [s]; let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const d = Math.abs(w.slice(0, i).join(' ').length - w.slice(i).join(' ').length); if (d < bd) { bd = d; best = i; } } return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; };

// world: the cell sits at the origin. Platform (rounded hexagon) and the table on it.
const PLAT = { r: 3.1, k: 0.5, h: 0.3 }, TABLE = { r: 1.72, k: 0.38, h: 0.13 }, PT = PLAT.h, TT = PLAT.h + TABLE.h;
const SEAT_R = 2.58, AZ0 = 30 * D2R, EL = 34 * D2R;
const LAY = {
  port: { H: 11.8, f: 0.455, sp: 1.55, lampY: 3.05, stagger: 0.7 },
  land: { H: 8.9, f: 0.40, sp: 2.7, lampY: 2.5, stagger: 0.55 },
};

export async function create({ canvas, THREE, reduced }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(1); renderer.setClearColor(0x0b1420, 1);
  const scene = new THREE.Scene(), camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const disposables = [], keep = (x) => { disposables.push(x); return x; };
  const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
  const glsl = (a) => a.map((x) => x.toFixed(3)).join(', ');
  const HEX = `float sdHex(vec2 p, float r){ const vec3 k = vec3(-0.866025404, 0.5, 0.577350269); p = abs(p); p -= 2.0 * min(dot(k.xy, p), 0.0) * k.xy; p -= vec2(clamp(p.x, -k.z * r, k.z * r), r); return length(p) * sign(p.y); }
    float sdRHex(vec2 p, float r, float k){ return sdHex(p, r - k) - k; }`;
  const POOLS = `uniform vec4 uPool[4];
    vec3 pools(vec2 p){ vec3 c = vec3(0.0); for (int i = 0; i < 4; i++) { vec2 d = p - uPool[i].xy; c += vec3(${glsl(LAMP)}) * uPool[i].z * (0.55 * exp(-dot(d, d) / (uPool[i].w * uPool[i].w)) + 0.12 * exp(-length(d) / (2.2 * uPool[i].w))); } return c; }`;
  const poolU = { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] };

  // the floor: navy, a faint grid fading out, a teal breath round the platform, warm pools under the lit lamps, vignette
  const floorU = { uRes: { value: new THREE.Vector2(720, 1280) }, uPool: poolU, uT: { value: 0 } };
  const floor = new THREE.Mesh(keep(new THREE.PlaneGeometry(120, 120)), keep(new THREE.ShaderMaterial({ uniforms: floorU,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `precision highp float; varying vec3 vW; uniform vec2 uRes; uniform float uT; ${HEX} ${POOLS}
      void main(){ vec2 p = vW.xz; float r = length(p);
        vec3 col = mix(vec3(0.071, 0.149, 0.227), vec3(0.043, 0.078, 0.125), smoothstep(2.0, 16.0, r));
        vec2 g = abs(fract(p) - 0.5); float gw = fwidth(p.x) + fwidth(p.y); float gl = 1.0 - smoothstep(0.0, gw * 0.9, min(0.5 - g.x, 0.5 - g.y));
        col += vec3(0.55, 0.70, 0.85) * gl * 0.045 * (1.0 - smoothstep(4.0, 13.0, r));
        float d = sdRHex(p, ${PLAT.r.toFixed(2)}, ${PLAT.k.toFixed(2)});
        col *= 1.0 - 0.45 * exp(-max(d, 0.0) / 0.22) * step(0.0, d);
        col += vec3(${glsl(TEAL)}) * exp(-max(d, 0.0) / 0.9) * 0.07 * step(0.0, d);
        col += pools(p) * 0.55;
        vec2 uv = gl_FragCoord.xy / uRes; vec2 vc = (uv - 0.5) * vec2(uRes.x / max(uRes.x, uRes.y), uRes.y / max(uRes.x, uRes.y)) * 1.6;
        col *= 1.0 - 0.5 * smoothstep(0.35, 0.95, length(vc));
        gl_FragColor = vec4(col, 1.0); }` })));
  floor.rotation.x = -PI / 2; scene.add(floor);

  // the platform and the table: rounded hexagonal slabs with a thin glowing outline
  const roundedHex = (r, k, n = 6) => { const s = new THREE.Shape(), rc = (r - k) * 2 / Math.sqrt(3); let first = true;
    for (let i = 0; i < 6; i++) for (let j = 0; j <= n; j++) { const va = i * 60 * D2R, a = (i * 60 - 30 + 60 * j / n) * D2R, x = rc * Math.cos(va) + k * Math.cos(a), y = rc * Math.sin(va) + k * Math.sin(a); if (first) { s.moveTo(x, y); first = false; } else s.lineTo(x, y); }
    s.closePath(); return s; };
  const slab = (P, base, fill, side, edge, edgeI) => {
    const geo = keep(new THREE.ExtrudeGeometry(roundedHex(P.r, P.k), { depth: P.h, bevelEnabled: false, curveSegments: 1 })); geo.rotateX(-PI / 2); geo.translate(0, base, 0);
    const U = { uPool: poolU, uEdgeI: { value: edgeI }, uWarm: { value: 0 } };
    const m = new THREE.Mesh(geo, keep(new THREE.ShaderMaterial({ uniforms: U,
      vertexShader: 'varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `precision highp float; varying vec3 vW; varying vec3 vN; uniform float uEdgeI, uWarm; ${HEX} ${POOLS}
        void main(){ vec2 p = vW.xz; float d = sdRHex(p, ${P.r.toFixed(3)}, ${P.k.toFixed(3)}); vec3 col;
          if (vN.y > 0.5) {
            col = vec3(${glsl(fill)}) * (0.9 + 0.35 * exp(-length(p) / ${(P.r * 0.6).toFixed(2)}));
            float w = fwidth(d), l = 1.0 - smoothstep(0.0, w * 1.4, abs(d + 0.07));
            col += vec3(${glsl(edge)}) * (l * 0.85 + exp(-abs(d + 0.07) / 0.16) * 0.12) * uEdgeI;
            col += pools(p);
          } else {
            float y = clamp((vW.y - ${base.toFixed(3)}) / ${P.h.toFixed(3)}, 0.0, 1.0);
            col = vec3(${glsl(side)}) * (0.65 + 0.35 * y) * (0.85 + 0.25 * vN.x - 0.1 * vN.z);
            col += vec3(${glsl(edge)}) * exp(-(1.0 - y) * ${P.h.toFixed(3)} / 0.012) * 0.7 * uEdgeI;
            col += pools(p) * 0.25;
          }
          gl_FragColor = vec4(col, 1.0); }` })));
    scene.add(m); return U; };
  const platU = slab(PLAT, 0, [0.075, 0.155, 0.235], [0.05, 0.10, 0.155], TEAL, 1.0);
  const tableU = slab(TABLE, PT, [0.095, 0.19, 0.28], [0.06, 0.12, 0.18], INK, 0.55);

  // spheres: a soft lit ball plus an additive halo
  const haloC = document.createElement('canvas'); haloC.width = haloC.height = 128; { const g = haloC.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.18, 'rgba(255,255,255,0.45)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.10)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const haloT = keep(new THREE.CanvasTexture(haloC));
  const sphGeo = keep(new THREE.SphereGeometry(1, 28, 18));
  const SPH_VS = 'varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
  const SPH_FS = `precision highp float; varying vec3 vN; uniform vec3 uCol; uniform float uI;
    void main(){ float f = clamp(vN.z, 0.0, 1.0), top = clamp(vN.y * 0.5 + 0.5, 0.0, 1.0);
      vec3 c = uCol * (0.25 + 0.75 * pow(f, 0.7)) * (0.75 + 0.35 * top) * uI + vec3(1.0) * pow(f, 8.0) * 0.35 * uI + uCol * pow(1.0 - f, 2.0) * 0.6 * uI;
      gl_FragColor = vec4(c, 1.0); }`;
  const ball = (col, r) => { const U = { uCol: { value: new THREE.Vector3(...col) }, uI: { value: 1 } };
    const m = new THREE.Mesh(sphGeo, keep(new THREE.ShaderMaterial({ uniforms: U, vertexShader: SPH_VS, fragmentShader: SPH_FS }))); m.scale.setScalar(r); scene.add(m);
    const h = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: haloT, color: new THREE.Color(...col), blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, transparent: true, opacity: 0.8 }))); h.renderOrder = 13; scene.add(h);
    return { m, U, h, r }; };
  const seats = []; for (let i = 0; i < STORY.cell.length; i++) seats.push(i === 0 ? ball(AMBER, 0.27) : ball(TEAL, 0.17));
  const writer = ball(TEAL, 0.12);

  // the four lamps: a dark shade, a bulb, a cord, a soft beam of warm light down to the table
  const shadeGeo = keep(new THREE.CylinderGeometry(0.1, 0.3, 0.24, 28, 1, true));
  const shadeMat = keep(new THREE.MeshBasicMaterial({ color: 0x1c3047, side: THREE.DoubleSide }));
  const beamGeo = keep(new THREE.CylinderGeometry(0.14, 1.0, 1, 40, 1, true)); beamGeo.translate(0, -0.5, 0);
  const lamps = []; for (let i = 0; i < 4; i++) {
    const shade = new THREE.Mesh(shadeGeo, shadeMat); scene.add(shade);
    const bulb = ball(LAMP, 0.13);
    const BU = { uI: { value: 0 } };
    const beam = new THREE.Mesh(beamGeo, keep(new THREE.ShaderMaterial({ uniforms: BU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec2 vUv; varying vec3 vN; uniform float uI;
        void main(){ float f = abs(vN.z); float a = pow(f, 2.2) * (0.25 + 0.75 * vUv.y) * uI * 0.16; gl_FragColor = vec4(vec3(${glsl(LAMP)}) * a, 1.0); }` })));
    beam.renderOrder = 12; scene.add(beam); lamps.push({ shade, bulb, beam, BU });
  }

  // the film: three slices that stand together as one block, then part into three blocks the customer leans into
  const blockGeo = keep(new THREE.BoxGeometry(1, 1, 1));
  const blocks = []; for (let i = 0; i < STORY.review.blocks; i++) { const U = { uI: { value: 1 }, uWarm: { value: 0 } };
    const m = new THREE.Mesh(blockGeo, keep(new THREE.ShaderMaterial({ uniforms: U,
      vertexShader: 'varying vec2 vUv; varying vec3 vN; void main(){ vUv = uv; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `precision highp float; varying vec2 vUv; varying vec3 vN; uniform float uI, uWarm;
        void main(){ vec2 e2 = min(vUv, 1.0 - vUv) / fwidth(vUv); float e = min(e2.x, e2.y), l = 1.0 - smoothstep(0.6, 2.0, e);
          vec3 base = mix(vec3(0.16, 0.42, 0.46), vec3(0.42, 0.55, 0.58), uWarm) * (vN.y > 0.5 ? 1.35 : (abs(vN.x) > 0.5 ? 0.9 : 0.7));
          float frames = vN.y > 0.5 ? 0.0 : (1.0 - smoothstep(0.0, fwidth(vUv.y) * 1.2, abs(fract(vUv.y * 4.0) - 0.5) - 0.47)) * 0.25;
          vec3 c = base * uI + mix(vec3(${glsl(TEAL)}), vec3(${glsl(INK)}), uWarm) * (l * 0.95 + frames) * uI;
          gl_FragColor = vec4(c, 1.0); }` })));
    scene.add(m); blocks.push({ m, U }); }

  // the chronicle: a long pale scroll on the floor, lines of ink appearing behind the writer
  const scrollU = { uLen: { value: 1 }, uW: { value: 0.5 } };
  const scroll = new THREE.Mesh(keep(new THREE.PlaneGeometry(1, 1)), keep(new THREE.ShaderMaterial({ uniforms: scrollU, transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv; uniform float uLen, uW;
      float h(float n){ return fract(sin(n * 78.233) * 43758.5453); }
      void main(){ float s = vUv.x * uLen, y = vUv.y; vec2 e2 = min(vUv, 1.0 - vUv) / fwidth(vUv); float e = min(e2.x, e2.y), edge = 1.0 - smoothstep(0.6, 1.8, min(e2.y, e2.x));
        float ink = 0.0; for (int r = 0; r < 4; r++) { float yc = 0.2 + 0.2 * float(r), q = s / 0.16 + float(r) * 0.37, wd = floor(q);
          float on = step(0.22, h(wd * 3.1 + float(r) * 17.0)) * step(fract(q), 0.55 + 0.35 * h(wd + float(r) * 5.0));
          ink += (1.0 - smoothstep(0.0, fwidth(y) * 1.3, abs(y - yc) - 0.018)) * on; }
        float fresh = exp(-(uLen - s) / 0.35), wrote = step(s, uLen - 0.1 - 0.06 * float(0));
        vec3 c = vec3(${glsl(INK)}) * (0.2 + edge * 0.5) + mix(vec3(${glsl(INK)}) * 0.55, vec3(${glsl(TEAL)}), fresh) * ink * wrote * 0.85;
        gl_FragColor = vec4(c, 0.75); }` })));
  scroll.renderOrder = 5; scene.add(scroll);
  const roll = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.075, 0.075, 1, 20)), keep(new THREE.MeshBasicMaterial({ color: 0x8f8a7e }))); scene.add(roll);

  // cards: every file, note, film frame and storyboard panel is one instance of a thin card
  const MAXC = 600, cardGeo = keep(new THREE.PlaneGeometry(1, 1)), aCol = new Float32Array(MAXC * 4), aKind = new Float32Array(MAXC * 2);
  const cAttr = new THREE.InstancedBufferAttribute(aCol, 4), kAttr = new THREE.InstancedBufferAttribute(aKind, 2); cAttr.setUsage(THREE.DynamicDrawUsage); kAttr.setUsage(THREE.DynamicDrawUsage);
  cardGeo.setAttribute('aCol', cAttr); cardGeo.setAttribute('aKind', kAttr);
  const cards = new THREE.InstancedMesh(cardGeo, keep(new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'attribute vec4 aCol; attribute vec2 aKind; varying vec2 vUv; varying vec4 vC; varying vec2 vK; void main(){ vUv = uv; vC = aCol; vK = aKind; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }',
    fragmentShader: `precision highp float; varying vec2 vUv; varying vec4 vC; varying vec2 vK;
      float h(float n){ return fract(sin(n * 91.345) * 47453.21); }
      void main(){ vec2 fw = fwidth(vUv), e2 = min(vUv, 1.0 - vUv) / fw; float e = min(e2.x, e2.y), line = 1.0 - smoothstep(0.5, 1.7, e);
        float k = vK.x, v = vK.y; vec3 c; float a;
        if (k < 0.5) { // a document or file: pale card, text lines
          float r = floor(vUv.y * 7.0), fr = fract(vUv.y * 7.0); float tl = (1.0 - smoothstep(0.0, fw.y * 7.0 * 1.2, abs(fr - 0.5) - 0.06)) * step(1.0, r) * step(r, 5.0) * step(0.14, vUv.x) * step(vUv.x, 0.3 + 0.55 * h(r + v * 7.0));
          c = vC.rgb; a = 0.16 + line * 0.85 + tl * 0.5;
        } else if (k < 1.5) { // a film frame: dark cell, a picture, sprocket holes
          float m = step(vUv.y, 0.16) + step(0.84, vUv.y); float sp = m * step(abs(fract(vUv.x * 7.0) - 0.5), 0.2) * step(abs(fract(vUv.y * 6.25 + 0.5) - 0.5), 0.2);
          vec2 q = (vUv - vec2(0.5, 0.5)) * vec2(1.5, 1.0); float pic = (1.0 - m);
          vec3 img = mix(vec3(0.20, 0.52, 0.55), vec3(1.0, 0.70, 0.36), smoothstep(0.1, 0.9, vUv.x * 0.6 + h(v) * 0.6 + vUv.y * 0.3));
          img += vec3(1.0, 0.9, 0.75) * exp(-dot(q - vec2(h(v + 2.0) - 0.5, 0.0) * 0.6, q - vec2(h(v + 2.0) - 0.5, 0.0) * 0.6) * 30.0) * 0.8;
          c = mix(vec3(0.05, 0.08, 0.11), img, pic * 0.85) + vec3(0.9) * sp * 0.6 + vC.rgb * line; c *= vC.rgb * 0.6 + 0.4; a = 0.92;
        } else if (k < 2.5) { // a note: small, warm, solid
          float tl = (1.0 - smoothstep(0.0, fw.y * 4.0 * 1.4, abs(fract(vUv.y * 4.0) - 0.5) - 0.05)) * step(1.0, floor(vUv.y * 4.0)) * step(floor(vUv.y * 4.0), 2.0) * step(0.18, vUv.x) * step(vUv.x, 0.8);
          c = vC.rgb * (0.85 + 0.3 * line) - vec3(0.35) * tl; a = 0.95;
        } else if (k < 3.5) { // a storyboard panel: outline and a simple picture
          float hz = 0.3 + 0.35 * h(v), cx = 0.2 + 0.6 * h(v + 5.0), cy = hz + 0.12 + 0.25 * h(v + 8.0);
          float horizon = 1.0 - smoothstep(0.0, fw.y * 1.3, abs(vUv.y - hz));
          vec2 q = (vUv - vec2(cx, cy)) / fw * 0.5; float disc = 1.0 - smoothstep(-1.0, 1.0, length((vUv - vec2(cx, cy)) * vec2(1.6, 1.0)) - 0.12 - 0.08 * h(v + 11.0));
          float ground = step(vUv.y, hz) * 0.25;
          c = vC.rgb; a = 0.10 + line * 0.95 + horizon * 0.6 + disc * 0.75 + ground;
        } else { // the contract: a document with a signature line and a seal
          float sig = (1.0 - smoothstep(0.0, fw.y * 1.4, abs(vUv.y - 0.18 - 0.03 * sin(vUv.x * 40.0)))) * step(0.15, vUv.x) * step(vUv.x, 0.6);
          float r = floor(vUv.y * 9.0), fr = fract(vUv.y * 9.0); float tl = (1.0 - smoothstep(0.0, fw.y * 9.0 * 1.2, abs(fr - 0.5) - 0.06)) * step(3.0, r) * step(r, 7.0) * step(0.12, vUv.x) * step(vUv.x, 0.88);
          float seal = 1.0 - smoothstep(0.0, fw.x * 1.5, length((vUv - vec2(0.78, 0.17)) * vec2(1.0, 1.3)) - 0.08);
          c = vC.rgb; a = 0.18 + line * 0.9 + tl * 0.45 + sig * 0.8 + seal * 0.8;
        }
        gl_FragColor = vec4(c, clamp(a, 0.0, 1.0) * vC.a); }` })), MAXC);
  cards.instanceMatrix.setUsage(THREE.DynamicDrawUsage); cards.frustumCulled = false; cards.renderOrder = 10; scene.add(cards);

  // thin lines: cords, the serving lines, the builders' lines, the customer's call
  const MAXL = 1200, lPos = new Float32Array(MAXL * 6), lCol = new Float32Array(MAXL * 6), lGeo = keep(new THREE.BufferGeometry());
  lGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3).setUsage(THREE.DynamicDrawUsage)); lGeo.setAttribute('color', new THREE.BufferAttribute(lCol, 3).setUsage(THREE.DynamicDrawUsage));
  const lines = new THREE.LineSegments(lGeo, keep(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })));
  lines.frustumCulled = false; lines.renderOrder = 11; scene.add(lines);

  // small labels: the valued side and the side given up, beside each lamp; the caption at the top
  // labels: every label is a pill (navy fill, a 1 px outline in the speaker's colour, ink text); the value band is one navy panel
  const css = (c, a = 1) => `rgba(${c.map((x) => Math.round(x * 255)).join(',')},${a})`;
  const label = (rows, o = {}) => { const cv = document.createElement('canvas'), g = cv.getContext('2d'), S = 2;
    rows = rows.map((r) => ({ px: 30, weight: 600, a: 1, ...r })); const fnt = (r) => `${r.weight} ${r.px * S}px ${FONT}`;
    const tw = Math.max(...rows.map((r) => { g.font = fnt(r); return g.measureText(r.s).width; })), padX = (o.band ? 26 : 16) * S, padY = (o.band ? 12 : 4) * S;
    const lhs = rows.map((r) => Math.round(r.px * 1.22 * S)), w = Math.ceil(tw + 2 * padX), hh = lhs.reduce((x, y) => x + y, 0) + 2 * padY; cv.width = w; cv.height = hh;
    const rr = (o.band ? 14 : hh / 2 - S);
    if (o.pill || o.band) { g.beginPath(); g.roundRect(S, S, w - 2 * S, hh - 2 * S, rr); g.fillStyle = 'rgba(11,20,32,0.85)'; g.fill(); if (o.pill) { g.lineWidth = S; g.strokeStyle = css(o.pill); g.stroke(); } }
    else { g.shadowColor = 'rgba(4,9,16,0.95)'; g.shadowBlur = 5 * S; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; let y = padY; rows.forEach((r, i) => { g.font = fnt(r); g.fillStyle = css(INK, r.a); g.fillText(r.s, w / 2, y + lhs[i] / 2 + S); y += lhs[i]; });
    const tex = keep(new THREE.CanvasTexture(cv)); tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    const sp = new THREE.Sprite(keep(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false }))); sp.renderOrder = 20; scene.add(sp);
    return { sp, w: w / S, h: hh / S }; };
  const pill = (s, col, px = 30) => label([{ s, px }], { pill: col });
  // one value per screen: the value at 44 px and what it is preferred over at 32 px, ink at 75%, on a navy band
  const bands = STORY.values.map((v) => label([{ s: v.over, px: 44, weight: 700 }, { s: 'over ' + v.under, px: 32, weight: 450, a: 0.75 }], { band: 1 }));
  const cap = label([{ s: STORY.caption, px: 32, weight: 550, a: 0.9 }]), names = STORY.cell.map((n, i) => pill(n, i === 0 ? AMBER : TEAL));
  const msgPills = STORY.messages.map(([a, , word]) => pill(word, a === 0 ? AMBER : TEAL));
  const dLabs = STORY.dinis.map((x) => pill(x, AMBER, 32)), framesLab = pill(STORY.review.label, TEAL, 32);
  const vLabs = [pill(STORY.change.from, [0.55, 0.68, 0.76], 32), pill(STORY.change.to, TEAL, 32)], clkLabs = STORY.change.clock.map((x) => pill(x, INK));
  const allLabs = [cap, ...names, ...dLabs, framesLab, ...vLabs, ...clkLabs, ...msgPills, ...bands];

  // fixed-seed schedules, made once
  const rnd = prng(20261129), NS = STORY.cell.length;
  const notes1 = STORY.messages.map(([a, b, word], k) => ({ t0: 3.5 + k * 0.38, a, b, word, k, c: k % 6, dur: 0.95 }));
  for (let k = 0; k < 4; k++) { const a = 1 + Math.floor(rnd() * 4); let b = Math.floor(rnd() * 4); if (b >= a) b++; notes1.push({ t0: 16.3 + k * 0.42, a, b, c: Math.floor(rnd() * 6), dur: 1.1, calm: 1 }); }
  const notes2 = []; for (let s = 0; s < NS; s++) for (let j = 0; j < 2; j++) notes2.push({ s, b: Math.floor(rnd() * 10), t0: 8.7 + j * 0.9 + s * 0.2 + rnd() * 0.15, dur: 0.75 });
  const procAng = [], procTwist = []; for (let i = 0; i < 6; i++) { procAng.push((60 * i) * D2R); procTwist.push((rnd() - 0.5) * 0.6); }
  const docTwist = []; for (let i = 0; i < 26; i++) docTwist.push((rnd() - 0.5) * 0.18);
  const oldRow = [], newRow = []; for (let i = 0; i < 6; i++) oldRow.push({ w: 0.52, h: 0.4, v: 10 + i }); { const ws = [0.34, 0.58, 0.4, 0.7, 0.36, 0.52]; for (let i = 0; i < 6; i++) newRow.push({ w: ws[i] * 1.05, h: 0.4 + 0.22 * rnd(), v: 40 + i * 3, by: 1 + (i % 5) }); }

  const dummy = new THREE.Object3D(), tmpE = new THREE.Euler(), tmpV = V(), tmpQ = new THREE.Quaternion();
  let nc = 0, nl = 0, gk = 1;
  const card = (p, rot, sx, sy, col, a, kind, v = 0) => { if (nc >= MAXC || a <= 0.003 || sx <= 0 || sy <= 0) return; dummy.position.copy(p); if (rot.isQuaternion) dummy.quaternion.copy(rot); else dummy.rotation.copy(rot); dummy.scale.set(sx, sy, 1); dummy.updateMatrix(); cards.setMatrixAt(nc, dummy.matrix);
    aCol.set([col[0], col[1], col[2], clamp(a * gk)], nc * 4); aKind.set([kind, v], nc * 2); nc++; };
  const line = (a, b, col, k) => { k *= gk; if (nl >= MAXL || k <= 0.003) return; lPos.set([a.x, a.y, a.z, b.x, b.y, b.z], nl * 6); lCol.set([col[0] * k, col[1] * k, col[2] * k, col[0] * k, col[1] * k, col[2] * k], nl * 6); nl++; };
  const mixc = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
  const arc = (a, b, s, hgt) => V(lerp(a.x, b.x, s), lerp(a.y, b.y, s) + hgt * Math.sin(PI * s), lerp(a.z, b.z, s));
  const azv = (az, r, y = 0) => V(Math.sin(az) * r, y, Math.cos(az) * r);

  function render(tIn, w, h) {
    const t = warp(reduced ? meta.seconds : clamp(tIn, 0, meta.seconds)), L = h > w ? LAY.port : LAY.land;
    renderer.setSize(w, h, false); floorU.uRes.value.set(w, h);
    // camera: a slow settle in the intro, then a very slow drift
    const az = AZ0 + 0.05 * (t / 18 - 0.5), H = L.H * (1 + 0.07 * (1 - sstep(t / 3.2))), W = H * w / h;
    const dir = V(Math.sin(az) * Math.cos(EL), Math.sin(EL), Math.cos(az) * Math.cos(EL)), target = V(0, 0.4, 0);
    camera.position.copy(target).addScaledVector(dir, 60); camera.up.set(0, 1, 0); camera.lookAt(target);
    camera.left = -W / 2; camera.right = W / 2; camera.top = H * (1 - L.f); camera.bottom = -H * L.f; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    const R = V(Math.cos(az), 0, -Math.sin(az)), Dn = V(Math.sin(az), 0, Math.cos(az)), Up = V(-Math.sin(EL) * Math.sin(az), Math.cos(EL), -Math.sin(EL) * Math.cos(az)), ppx = H / h;
    const faceCam = camera.quaternion, upright = (fold = 0) => tmpE.set(-fold * PI / 2, az, 0, 'YXZ').clone(), flat = (tw = 0) => new THREE.Euler(-PI / 2, 0, tw + az, 'YXZ');
    nc = 0; nl = 0;

    for (const l of allLabs) l.sp.visible = false;
    const place = (lb, pos, op, col, dx = 0, dy = 0, sc = 1) => { if (op <= 0.01) return; col = [1, 1, 1]; lb.sp.visible = true;
      { const sx = pos.clone().sub(target).dot(R) / ppx + dx, mx = w / 2 - lb.w * sc / 2 - 6; if (sx > mx) dx -= sx - mx; if (sx < -mx) dx += -mx - sx; }
      lb.sp.position.copy(pos).addScaledVector(R, dx * ppx).addScaledVector(Up, dy * ppx);
      lb.sp.scale.set(lb.w * ppx * sc, lb.h * ppx * sc, 1); lb.sp.material.color.setRGB(col[0], col[1], col[2]); lb.sp.material.opacity = clamp(op); };
    const lit = OLDB.map((b) => env(t, b[0], b[0] + 0.45)), flash = OLDB.map((b) => Math.exp(-Math.pow((t - b[0] - 0.35) / 0.25, 2)));
    const focus = OLDB.map((b, i) => env(t, b[0], b[0] + 0.5) * (i === 3 ? 1 - 0.45 * env(t, 16.6, 17.6) : 1 - env(t, b[1], b[1] + 0.7)));
    const calm = env(t, 16.4, 17.6), intro = env(t, 0.6, 2.2);
    const anyF = Math.max(...focus), kc = (c) => 1 - 0.62 * clamp(anyF - focus[c]); // 0 messages, 1 frames, 2 Dinis, 3 the row

    // seats: Dinis (0, amber) and four agents. In Dinis's beat the agents lean in.
    const lean = env(t, 11.0, 11.6) * (1 - env(t, 13.7, 14.3));
    const seatPos = seats.map((s, i) => { const a = (30 + 72 * i) * D2R, r = SEAT_R - (i ? 0.35 * lean : 0); return azv(a, r, PT + s.r + 0.05 + 0.04 * Math.sin(t * 1.7 + i * 1.3)); });
    const pulse = new Array(NS).fill(0);

    // the film: ten blocks in two rows in the middle of the table
    const NB = STORY.review.blocks, bW = 0.28, bH = 0.32, bPulse = new Array(NB).fill(0), bWarm = new Array(NB).fill(0);
    const bIn = [], bPos = []; for (let i = 0; i < NB; i++) { const k = env(t, 7.2 + i * 0.05, 7.6 + i * 0.05); bIn.push(k);
      bPos.push(V().addScaledVector(R, (i % 5 - 2) * 0.43).addScaledVector(Dn, i < 5 ? -0.25 : 0.3).add(V(0, TT + bH / 2 * k, 0))); }
    const bTop = (i) => bPos[i].clone().add(V(0, bH / 2 + 0.03, 0));

    // Dinis in beat 3: over to block 6, drops "rework it"; over to block 8, drops "up to 90 secs"; back home
    const home = seatPos[0], DROP = [{ b: 6, td: 12.05 }, { b: 8, td: 13.1 }];
    const over = (i) => bTop(i).add(V(0, 0.55, 0)).addScaledVector(Dn, 0.12);
    const legs = [[11.25, 11.8, home, over(6)], [12.4, 12.85, over(6), over(8)], [13.55, 14.15, over(8), home]];
    let cp = home.clone();
    if (t >= legs[0][0] && t < legs[2][1]) { cp = legs[2][3].clone();
      for (let k = 0; k < 3; k++) { const [t0, t1, A, B] = legs[k]; if (t < t0) { cp = A.clone(); break; } if (t < t1) { cp = arc(A, B, sstep((t - t0) / (t1 - t0)), 0.45); break; } cp = B.clone(); }
      cp.y += 0.03 * Math.sin(t * 5); }
    seatPos[0] = cp;

    // lamps, and beside each the value brightening and what it is preferred over dimming
    const lampPos = [0, 1, 2, 3].map((i) => V().addScaledVector(R, (i - 1.5) * L.sp).addScaledVector(Dn, -0.35).add(V(0, L.lampY + (i % 2 ? L.stagger : 0) + 0.04 * Math.sin(t * 0.8 + i), 0)));
    lampPos.forEach((p, i) => { const lp = lamps[i], I = lit[i], fo = focus[i];
      lp.shade.position.copy(p).add(V(0, 0.16, 0)); lp.bulb.m.position.copy(p);
      lp.bulb.U.uI.value = 0.22 + 1.1 * I + 0.6 * flash[i]; lp.bulb.h.position.copy(p); lp.bulb.h.scale.setScalar(0.4 + 0.75 * I * (0.7 + 0.3 * fo) + 0.4 * flash[i]); lp.bulb.h.material.opacity = 0.12 + 0.6 * I;
      { const ly0 = p.clone().sub(target).dot(Up) / ppx, stop = H * (1 - L.f) / ppx - 236, len = Math.max(0.3, (stop - ly0) * ppx / Math.cos(EL)), a0 = p.clone().add(V(0, 0.28, 0));
        for (let j = 0; j < 6; j++) { const u0 = j / 6, u1 = (j + 1) / 6; line(a0.clone().add(V(0, len * u0, 0)), a0.clone().add(V(0, len * u1, 0)), INK, 0.22 * (1 - sstep((u0 - 0.45) / 0.55))); } }
      const pool = V(p.x * 0.62, TT, p.z * 0.62).addScaledVector(Dn, 0.3), dv = p.clone().sub(pool), len = dv.length();
      lp.beam.position.copy(p); lp.beam.quaternion.setFromUnitVectors(V(0, 1, 0), dv.normalize()); const rad = 0.62 + 0.15 * fo; lp.beam.scale.set(rad, len, rad);
      lp.BU.uI.value = I * (0.35 + 0.65 * fo + 0.6 * flash[i]) * (1 - 0.25 * calm) + 0.12 * calm;
      poolU.value[i].set(pool.x, pool.z, I * (0.25 + 0.45 * fo + 0.4 * flash[i]) * (1 - 0.2 * calm) + 0.1 * calm, 1.0 + 0.25 * fo);
      // the band: one value on screen at a time, held through its beat; earlier lamps stay lit, unlabelled
      const topPx = H * (1 - L.f) / ppx, bin = env(t, OLDB[i][0], OLDB[i][0] + 0.35), bout = i < 3 ? env(t, OLDB[i][1] - 0.1, OLDB[i][1] + 0.2) : 0;
      place(bands[i], target, bin * (1 - bout), INK, 0, topPx - 84 - bands[i].h / 2 + 10 * bout);
    });
    place(cap, target, 0.9 * env(t, 0.3, 1.5), [0.82, 0.86, 0.9], 0, H * (1 - L.f) / ppx - 46);

    gk = kc(0);
    // 1. individuals and interactions: the real messages of this cell cross the table; the files serve from beneath
    const spread = env(t, 3.2, 4.3), cardBright = new Array(6).fill(0), used = {};
    for (const n of notes1) { const s = (t - n.t0) / n.dur; if (s < 0 || s > 1.15) continue;
      const pa = seatPos[n.a], pb = seatPos[n.b], ss = sstep(s), p = arc(pa.clone().add(V(0, 0.1, 0)), pb.clone().add(V(0, 0.1, 0)), Math.min(ss, 1), 1.0);
      const a = (n.calm ? 0.55 : 1) * env(s, 0, 0.12) * (1 - env(s, 0.92, 1.05));
      card(p, faceCam, n.calm ? 0.22 : 0.3, n.calm ? 0.15 : 0.21, n.word === 'sign-off' ? [1.0, 0.86, 0.55] : [1.0, 0.93, 0.78], a, 2);
      if (n.word) place(msgPills[n.k], p, a * clamp((Math.sin(PI * clamp(s)) - 0.45) * 4), INK, 0, 34);
      if (s > 0.92) pulse[n.b] = Math.max(pulse[n.b], 1 - (s - 0.92) / 0.23);
      const fc = azv(procAng[n.c], 1.2, TT + 0.012), k = Math.sin(PI * clamp(s)) * (n.calm ? 0.25 : 0.55);
      line(p, fc, TEAL, k); cardBright[n.c] = Math.max(cardBright[n.c], Math.sin(PI * clamp(s)));
    }
    for (let i = 0; i < 6; i++) { const mid = V(0, TT + 0.015 + i * 0.045, 0), out = azv(procAng[i], 1.2, TT + 0.012), s = sstep(clamp((spread - i * 0.06) / 0.7));
      const p = V(lerp(mid.x, out.x, s), lerp(mid.y, out.y, s) + 0.25 * Math.sin(PI * s), lerp(mid.z, out.z, s)), dim = 0.55 + 0.2 * cardBright[i] - 0.15 * (1 - spread);
      card(p, flat(procTwist[i] * s), 0.5, 0.36, mixc([0.62, 0.70, 0.78], INK, cardBright[i]), dim + 0.25 * (1 - s), 0, i);
    }

    gk = kc(1);
    // 2. working software: the review round, ten blocks, a strip of eight frames each to the reviewers; the documents sink
    const sink = env(t, 7.3, 10.3), docA = 1 - 0.8 * env(t, 7.3, 9.8), docBase = azv(120 * D2R, 2.62, PT);
    for (let i = 0; i < 26; i++) { const y = docBase.y + 0.012 + i * 0.062 - sink * 1.95; if (y < PT - 0.02) continue;
      card(V(docBase.x, y, docBase.z), flat(docTwist[i]), 0.52, 0.4, [0.78, 0.82, 0.88], docA * (y < PT + 0.02 ? 0.4 : 1) * (0.7 + 0.3 * (i / 25)), 0, i + 20); }
    const strip = env(t, 7.6, 8.5) * (1 - env(t, 10.5, 11.05)), NF = STORY.review.frames;
    if (strip > 0) for (let b = 0; b < NB; b++) { const r = b % NS, to = seatPos[r].clone().add(V(0, 0.16, 0)), from = bTop(b), ph = t * 0.45 + b * 0.11, run = fract(ph), grow = clamp(strip * 1.3 - b * 0.03);
      for (let j = 0; j < NF; j++) { const u = (j + run) / NF; if (u > grow) continue; const p = arc(from, to, u, 0.6 + 0.04 * b), a = env(u, 0, 0.06) * (1 - env(u, 0.9, 1)) * strip;
        card(p, faceCam, 0.17, 0.12, r === 0 ? AMBER : INK, a, 1, b * 8 + ((j - Math.floor(ph)) % 8 + 8) % 8); }
      for (let j = 0; j < 12; j++) { const u0 = j / 12, u1 = (j + 1) / 12; if (u1 > grow) break; line(arc(from, to, u0, 0.6 + 0.04 * b), arc(from, to, u1, 0.6 + 0.04 * b), r === 0 ? AMBER : TEAL, 0.22 * strip); }
    }
    place(framesLab, azv(78 * D2R, 1.6, TT + 0.05), env(t, 7.9, 8.4) * (1 - env(t, 10.6, 11.0)) * kc(1), [1.0, 0.9, 0.7], 0, 0);
    for (const n of notes2) { const s = (t - n.t0) / n.dur; if (s < 0 || s > 1.1) continue; const p = arc(seatPos[n.s].clone().add(V(0, 0.15, 0)), bTop(n.b), sstep(Math.min(s, 1)), 0.55);
      card(p, faceCam, 0.2, 0.14, n.s === 0 ? [1.0, 0.86, 0.55] : [1.0, 0.93, 0.78], env(s, 0, 0.1) * (1 - env(s, 0.9, 1.0)), 2);
      if (s > 0.9) bPulse[n.b] = Math.max(bPulse[n.b], 0.7 * (1 - (s - 0.9) / 0.2)); }

    gk = kc(2);
    // 3. customer collaboration: Dinis drops his two notes, in his words, onto the blocks; the agents gather to them
    DROP.forEach((d, k) => { const held = env(t, d.td - 0.5, d.td - 0.25); if (held <= 0) return;
      const fall = sstep(clamp((t - d.td) / 0.45)), land = bTop(d.b).add(V(0, 0.01 + 0.012 * k, 0)), hold = cp.clone().add(V(0, -0.2, 0));
      const from = t < d.td ? hold : over(d.b).add(V(0, -0.2, 0)), p = V(lerp(from.x, land.x, fall), lerp(from.y, land.y, fall), lerp(from.z, land.z, fall));
      const rot = fall < 1 ? faceCam.clone().slerp(new THREE.Quaternion().setFromEuler(flat(0.25 - 0.5 * k)), fall) : flat(0.25 - 0.5 * k);
      card(p, rot, 0.58, 0.38, [1.0, 0.84, 0.5], held, 2);
      place(dLabs[k], p, held * (0.35 + 0.65 * kc(2)), [1.0, 0.86, 0.6], (k === 0 ? -62 : 78) * fall, -42 * fall);
      const landed = env(t, d.td + 0.4, d.td + 0.6); bWarm[d.b] = Math.max(bWarm[d.b], 0.6 * landed); bPulse[d.b] = Math.max(bPulse[d.b], Math.exp(-Math.pow((t - d.td - 0.5) / 0.25, 2)));
      const gather = landed * (1 - env(t, 13.7, 14.3)), near = k === 0 ? [4, 3] : [1, 2];
      for (const j of near) { line(seatPos[j], bTop(d.b), TEAL, 0.55 * gather); pulse[j] = Math.max(pulse[j], 0.5 * gather); } });
    blocks.forEach((b, i) => { const p = bPos[i]; b.m.position.copy(p); b.m.rotation.set(0, az, 0); b.m.scale.set(bW, Math.max(0.001, bH * bIn[i]), bW); b.m.visible = bIn[i] > 0.01;
      b.U.uI.value = (0.85 + 0.5 * bPulse[i]) * Math.max(kc(1), kc(2) * (bWarm[i] > 0 ? 1 : 0.75), 0.45); b.U.uWarm.value = Math.max(bWarm[i], 0.85 * bPulse[i] * (bWarm[i] > 0 ? 1 : 0.4)); });

    gk = kc(3);
    // 4. responding to change: storyboard v4 folds away; v5 forms; the clock goes from 01:09 to 01:20
    const rowBase = V(0, TT + 0.2, 0).addScaledVector(Dn, -1.3);
    const call = env(t, 14.2, 14.55) * (1 - env(t, 14.75, 15.0));
    if (call > 0) { const k = env(t, 14.2, 14.6); line(seatPos[0], arc(seatPos[0], rowBase.clone().add(V(0, 0.25, 0)), k, 0.6), AMBER, 0.9 * call); }
    const placeRow = (row, gap) => { const tot = row.reduce((s, c) => s + c.w, 0) + gap * (row.length - 1); let x = -tot / 2; return row.map((c) => { const cx = x + c.w / 2; x += c.w + gap; return cx; }); };
    const ox = placeRow(oldRow, 0.05), nx = placeRow(newRow, 0.05);
    const oldA = 1 - env(t, 15.0, 15.4), newA = env(t, 15.3, 15.8), clkC = rowBase.clone().add(V(0, 0.78, 0)).addScaledVector(R, -0.75);
    const vDx = 0.17 / ppx + 10 + clkLabs[0].w + 10 + vLabs[0].w / 2;
    place(vLabs[0], clkC, intro * oldA * (0.55 + 0.45 * env(t, 13.8, 14.2)), [0.7, 0.8, 0.86], vDx, 0);
    place(vLabs[1], clkC, newA, [1.0, 0.86, 0.6], vDx, 0);
    oldRow.forEach((c, i) => { const f = env(t, 14.55 + i * 0.06, 14.9 + i * 0.06), g = env(t, 14.85 + i * 0.06, 15.25 + i * 0.06), a = 0.8 * (1 - env(t, 15.1 + i * 0.05, 15.45 + i * 0.05)) * env(t, 0.2, 1.4); if (a <= 0) return;
      const e = upright(f), base = rowBase.clone().addScaledVector(R, ox[i] * (1 - 0.85 * g)); base.y = lerp(base.y, TT + 0.02, f) + i * 0.012 * g; tmpV.set(0, c.h / 2, 0).applyEuler(e);
      if (f < 0.05) line(base, V(base.x, TT, base.z), INK, 0.25 * a);
      card(base.add(tmpV), e, c.w * (1 - 0.3 * g), c.h * (1 - 0.3 * g), [0.55, 0.68, 0.76], a, 3, c.v); });
    newRow.forEach((c, i) => { const t0 = 15.15 + i * 0.09, s = sstep(clamp((t - t0) / 0.55)); if (t < t0) return;
      const slot = rowBase.clone().addScaledVector(R, nx[i]), from = seatPos[c.by % NS].clone().add(V(0, 0.15, 0)), e = upright(1 - s), q = arc(from, slot, s, 0.9);
      tmpV.set(0, c.h / 2 * s, 0).applyEuler(e); const p = q.clone().add(tmpV), k = 0.35 + 0.65 * s;
      card(p, s < 1 ? faceCam : e, c.w * k, c.h * k, mixc(INK, TEAL, 0.3), 0.95, 3, c.v);
      if (s >= 1) line(slot, V(slot.x, TT, slot.z), TEAL, 0.3);
      const build = Math.sin(PI * clamp((t - t0) / 0.75)); if (build > 0) { line(from, p, TEAL, 0.6 * build); pulse[c.by % NS] = Math.max(pulse[c.by % NS], build * 0.8); } });
    // the clock: a small dial over the storyboard; its hand runs while the story is rewritten
    const clkA = env(t, 13.9, 14.3);
    if (clkA > 0) { const cr = 0.17, turn = 0.15 + 1.6 * env(t, 15.1, 16.1);
      for (let j = 0; j < 32; j++) { const a0 = j / 32 * 2 * PI, a1 = (j + 1) / 32 * 2 * PI;
        line(clkC.clone().addScaledVector(R, cr * Math.cos(a0)).addScaledVector(Up, cr * Math.sin(a0)), clkC.clone().addScaledVector(R, cr * Math.cos(a1)).addScaledVector(Up, cr * Math.sin(a1)), INK, 0.7 * clkA); }
      const ha = PI / 2 - turn * 2 * PI; line(clkC, clkC.clone().addScaledVector(R, cr * 0.8 * Math.cos(ha)).addScaledVector(Up, cr * 0.8 * Math.sin(ha)), INK, 0.95 * clkA);
      const sw2 = env(t, 15.6, 15.95);
      const cdx = cr / ppx + 10 + clkLabs[0].w / 2; place(clkLabs[0], clkC, clkA * (1 - sw2) * kc(3), INK, cdx, 0); place(clkLabs[1], clkC, clkA * sw2 * kc(3), INK, cdx, 0); }

    gk = 1;
    // names on the spheres
    const away = env(t, 11.25, 11.6) * (1 - env(t, 13.9, 14.15));
    const inPlay = env(t, 2.6, 3.2) * (1 - env(t, 7.0, 7.4));
    seats.forEach((sp, i) => place(names[i], seatPos[i], 0.92 * (i === 0 ? intro * (1 - away) : inPlay), INK, ...(i === 2 || i === 3 ? [Math.sign(seatPos[i].clone().sub(target).dot(R)) * (sp.r / ppx + 8 + names[i].w / 2), 0] : [0, -(sp.r / ppx + 5 + names[i].h / 2)])));

    // the chronicle: the scroll grows; the writer works at its end
    const sDir = V(1, 0, 0), sOrig = V(-1.45, 0, 3.75), sLen = lerp(0.8, 3.6, t / 18), sw = scrollU.uW.value;
    const sMid = sOrig.clone().addScaledVector(sDir, sLen / 2).add(V(0, 0.01, 0)); scroll.position.copy(sMid); scrollU.uLen.value = sLen;
    scroll.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(sDir, V().crossVectors(V(0, 1, 0), sDir), V(0, 1, 0))); scroll.scale.set(sLen, sw, 1);
    const head = sOrig.clone().addScaledVector(sDir, sLen);
    roll.position.copy(head).add(V(0, 0.075, 0)); roll.quaternion.setFromUnitVectors(V(0, 1, 0), V().crossVectors(V(0, 1, 0), sDir).normalize()); roll.scale.set(1, sw * 1.02, 1);
    const wx = Math.sin(t * 1.9) * 0.6, wp = head.clone().addScaledVector(sDir, -0.14 + 0.05 * Math.sin(t * 9.0)).addScaledVector(V().crossVectors(V(0, 1, 0), sDir).normalize(), wx * sw * 0.42).add(V(0, 0.32 + 0.03 * Math.sin(t * 14), 0));
    writer.m.position.copy(wp); writer.h.position.copy(wp); writer.h.scale.setScalar(0.9); writer.U.uI.value = 1.0;
    line(wp, V(wp.x, 0.012, wp.z), TEAL, 0.5);

    // spheres last: pulses from what reached them
    seats.forEach((s, i) => { const p = seatPos[i], pu = pulse[i], sk = i === 0 ? Math.max(kc(2), 0.6) : Math.max(kc(0), kc(1) * 0.85, kc(3) * 0.75, 0.45); s.m.position.copy(p); s.h.position.copy(p); s.U.uI.value = (0.95 + 0.45 * pu) * sk;
      s.h.scale.setScalar(s.r * (i === 0 ? 4.6 : 4.2) * (1 + 0.25 * pu)); s.h.material.opacity = (0.5 + 0.3 * pu) * sk; });
    tableU.uEdgeI.value = 0.45 + 0.25 * calm; platU.uEdgeI.value = 0.9 + 0.1 * Math.sin(t * 0.9);

    cards.count = nc; cards.instanceMatrix.needsUpdate = true; cAttr.needsUpdate = true; kAttr.needsUpdate = true;
    lGeo.setDrawRange(0, nl * 2); lGeo.attributes.position.needsUpdate = true; lGeo.attributes.color.needsUpdate = true;
    renderer.render(scene, camera);
  }
  return { render, dispose() { for (const d of disposables) d.dispose(); renderer.dispose(); } };
}
